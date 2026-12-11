-- Hűtő app V6 – háztartás szinkron (Supabase, ingyenes csomag)
-- Futtatás: Supabase → SQL Editor → New query → ezt az egészet bemásolni → Run.
-- Többször is lefuttatható (create or replace).
--
-- Felépítés: egy háztartás = egy sor. A közös adat (hűtő, bevásárlólista, blokkok,
-- „mindig van otthon”, tanult árak, heti terv) egy JSON-ban van. A táblát kívülről
-- senki nem éri el közvetlenül, csak az alábbi függvényeken át, és azokhoz kell a
-- háztartás 8 jegyű meghívókódja.

create table if not exists public.households (
  code        text primary key,
  name        text not null default 'Háztartás',
  size        int  not null default 5 check (size between 2 and 5),
  members     jsonb not null default '[]'::jsonb,   -- [{ id, name, joinedAt }]
  doc         jsonb not null default '{}'::jsonb,   -- a közös adat
  version     bigint not null default 1,
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now()
);

alter table public.households enable row level security;
revoke all on public.households from anon, authenticated;

-- belső: a háztartás nyilvános nézete
create or replace function public.hh_view(h public.households)
returns jsonb language sql immutable as $$
  select jsonb_build_object('code', h.code, 'name', h.name, 'size', h.size,
    'members', h.members, 'doc', h.doc, 'version', h.version, 'updated_at', h.updated_at);
$$;

-- Új háztartás. Visszaadja a háztartást (benne a kódot).
create or replace function public.hh_create(p_name text, p_size int, p_member jsonb, p_doc jsonb)
returns jsonb language plpgsql security definer set search_path = public as $$
declare
  v_code text;
  v_alpha text := 'ABCDEFGHJKMNPQRSTUVWXYZ23456789';
  v_row public.households;
  i int;
begin
  if p_member is null or coalesce(p_member->>'id', '') = '' then raise exception 'member'; end if;
  if octet_length(coalesce(p_doc, '{}'::jsonb)::text) > 900000 then raise exception 'too_big'; end if;
  loop
    v_code := '';
    for i in 1..8 loop
      v_code := v_code || substr(v_alpha, 1 + floor(random() * length(v_alpha))::int, 1);
    end loop;
    exit when not exists (select 1 from public.households where code = v_code);
  end loop;
  insert into public.households (code, name, size, members, doc)
  values (v_code, left(coalesce(nullif(trim(p_name), ''), 'Háztartás'), 40),
          greatest(2, least(5, coalesce(p_size, 5))),
          jsonb_build_array(p_member || jsonb_build_object('joinedAt', now())),
          coalesce(p_doc, '{}'::jsonb))
  returning * into v_row;
  return public.hh_view(v_row);
end $$;

-- Csatlakozás kóddal. Hibák: not_found, full.
create or replace function public.hh_join(p_code text, p_member jsonb)
returns jsonb language plpgsql security definer set search_path = public as $$
declare v_row public.households;
begin
  select * into v_row from public.households where code = upper(trim(p_code)) for update;
  if not found then raise exception 'not_found'; end if;
  if exists (select 1 from jsonb_array_elements(v_row.members) m where m->>'id' = p_member->>'id') then
    update public.households set members = (
      select jsonb_agg(case when m->>'id' = p_member->>'id' then m || jsonb_build_object('name', p_member->>'name') else m end)
      from jsonb_array_elements(v_row.members) m)
    where code = v_row.code returning * into v_row;
    return public.hh_view(v_row);
  end if;
  if jsonb_array_length(v_row.members) >= v_row.size then raise exception 'full'; end if;
  update public.households
     set members = members || jsonb_build_array(p_member || jsonb_build_object('joinedAt', now())), updated_at = now()
   where code = v_row.code returning * into v_row;
  return public.hh_view(v_row);
end $$;

create or replace function public.hh_get(p_code text)
returns jsonb language plpgsql security definer set search_path = public as $$
declare v_row public.households;
begin
  select * into v_row from public.households where code = upper(trim(p_code));
  if not found then raise exception 'not_found'; end if;
  return public.hh_view(v_row);
end $$;

-- Mentés: csak akkor ír, ha közben más nem mentett (p_version = a jelenlegi). Ütközésnél null.
create or replace function public.hh_put(p_code text, p_member_id text, p_doc jsonb, p_version bigint)
returns bigint language plpgsql security definer set search_path = public as $$
declare v_ver bigint;
begin
  if octet_length(p_doc::text) > 900000 then raise exception 'too_big'; end if;
  update public.households
     set doc = p_doc, version = version + 1, updated_at = now()
   where code = upper(trim(p_code)) and version = p_version
     and exists (select 1 from jsonb_array_elements(members) m where m->>'id' = p_member_id)
  returning version into v_ver;
  return v_ver;
end $$;

-- Név és létszám módosítása (a létszám nem lehet kevesebb a tagoknál)
create or replace function public.hh_settings(p_code text, p_member_id text, p_name text, p_size int)
returns jsonb language plpgsql security definer set search_path = public as $$
declare v_row public.households;
begin
  select * into v_row from public.households where code = upper(trim(p_code)) for update;
  if not found then raise exception 'not_found'; end if;
  if not exists (select 1 from jsonb_array_elements(v_row.members) m where m->>'id' = p_member_id) then raise exception 'not_member'; end if;
  if p_size is not null and p_size < jsonb_array_length(v_row.members) then raise exception 'too_small'; end if;
  update public.households
     set name = left(coalesce(nullif(trim(p_name), ''), name), 40),
         size = greatest(2, least(5, coalesce(p_size, size))), updated_at = now()
   where code = v_row.code returning * into v_row;
  return public.hh_view(v_row);
end $$;

-- Kilépés. Ha az utolsó tag is kilép, a háztartás törlődik.
create or replace function public.hh_leave(p_code text, p_member_id text)
returns void language plpgsql security definer set search_path = public as $$
declare v_left jsonb;
begin
  select coalesce(jsonb_agg(m), '[]'::jsonb) into v_left
    from public.households h, jsonb_array_elements(h.members) m
   where h.code = upper(trim(p_code)) and m->>'id' <> p_member_id;
  if jsonb_array_length(v_left) = 0 then
    delete from public.households where code = upper(trim(p_code));
  else
    update public.households set members = v_left, updated_at = now() where code = upper(trim(p_code));
  end if;
end $$;

revoke all on function public.hh_view(public.households) from public, anon, authenticated;
grant execute on function public.hh_create(text, int, jsonb, jsonb) to anon, authenticated;
grant execute on function public.hh_join(text, jsonb) to anon, authenticated;
grant execute on function public.hh_get(text) to anon, authenticated;
grant execute on function public.hh_put(text, text, jsonb, bigint) to anon, authenticated;
grant execute on function public.hh_settings(text, text, text, int) to anon, authenticated;
grant execute on function public.hh_leave(text, text) to anon, authenticated;
