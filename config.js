/* ===== Lifetown cloud saves =====
   Paste your Supabase project's URL and anon (public) key below to turn on
   accounts that work on any device. Find them in Supabase → Project Settings → API.
   Leave them empty and the game falls back to saving in the player's browser only.
   The anon key is safe to publish: the row-level security in supabase.sql
   makes sure each player can only read and write their own save. */
window.LIFETOWN_CONFIG = {
  SUPABASE_URL: 'https://iyabgnawiszomdjxeofb.supabase.co',
  SUPABASE_ANON_KEY: 'sb_publishable_9Q18Ak1njh4M1DviwPeWiQ_KDOT3DS9',

  /* Spotify "Connect" button: create an app at developer.spotify.com/dashboard,
     add your site URL (e.g. https://lifetown.vercel.app/) as a Redirect URI,
     and paste the app's Client ID here. Leave empty to hide the button
     (players can still paste Spotify links). */
  SPOTIFY_CLIENT_ID: '',
};
