// V6: a háztartás-szinkron szervere (Supabase). A „publishable” / „anon” kulcs nyilvános kulcs,
// az appba szánták: a szerveren csak a supabase/schema.sql függvényei érhetők el vele.
// Ha üres, az app egyedül módban működik tovább, a Háztartás csak helyben állítható be.
window.App = window.App || {};
App.SYNC_CONFIG = {
  url: '',  // pl. https://abcdefgh.supabase.co
  key: ''   // Project Settings → API Keys → Publishable key (sb_publishable_...) vagy anon public
};
