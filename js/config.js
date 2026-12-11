// V6: a háztartás-szinkron szervere (Supabase). A „publishable” / „anon” kulcs nyilvános kulcs,
// az appba szánták: a szerveren csak a supabase/schema.sql függvényei érhetők el vele.
// Ha üres, az app egyedül módban működik tovább, a Háztartás csak helyben állítható be.
window.App = window.App || {};
App.SYNC_CONFIG = {
  url: 'https://uvikyoxztvvusgmxcmiw.supabase.co',
  key: 'sb_publishable_Gd5QOR8vHqeo7-6rsVbvYw_p2_uUTF0' // Project Settings → API Keys → Publishable key (sb_publishable_...) vagy anon public
};
