/* ================= MUSIC: built-in chiptunes + Spotify =================
   Spotify login uses the PKCE flow (no secret needed). Set SPOTIFY_CLIENT_ID in config.js.
   Playback uses Spotify's embed player: full songs when the player is logged in to Spotify
   in that browser, 30-second previews otherwise. */

// Grab Spotify's redirect (?code=…&state=lt-spotify…) before anything else reads the URL.
(function captureSpotifyCallback() {
  const q = new URLSearchParams(location.search);
  if ((q.get('state') || '').startsWith('lt-spotify')) {
    sessionStorage.setItem('lt_sp_cb', JSON.stringify({ code: q.get('code'), state: q.get('state'), error: q.get('error') }));
    history.replaceState(null, '', location.pathname + location.hash);
  }
})();

const MCFG = window.LIFETOWN_CONFIG || {};
const TUNES = [
  { n: 'Peach Morning', e: '🌸', bpm: 112, wave: 'square', mel: 'E5 G5 C6 G5 E5 G5 C6 - A5 - G5 E5 C5 D5 E5 - F5 A5 C6 A5 G5 F5 E5 D5 D5 E5 F5 G5 - - G4 -', bass: 'C3 A2 F2 G2' },
  { n: 'Starry Lullaby', e: '🌙', bpm: 76, wave: 'triangle', mel: 'A4 C5 E5 C5 A4 C5 E5 A5 F5 E5 C5 A4 F4 A4 C5 - E5 D5 C5 G4 E4 G4 C5 E5 D5 - B4 - G4 - - -', bass: 'A2 F2 C3 G2' },
  { n: 'Arcade Sprint', e: '🕹️', bpm: 140, wave: 'square', mel: 'C5 E5 G5 C6 G5 E5 C5 E5 D5 F5 A5 D6 A5 F5 D5 F5 E5 G5 B5 E6 B5 G5 E5 G5 F5 E5 D5 C5 B4 G4 - -', bass: 'C3 D3 E3 G2' },
  { n: 'Rainy Café', e: '☕', bpm: 88, wave: 'triangle', mel: 'D5 F5 A5 - G5 F5 E5 - C5 E5 G5 - F5 E5 D5 - A#4 D5 F5 A5 G5 F5 D5 - C5 E5 G5 E5 C5 - - -', bass: 'D3 C3 A#2 C3' },
];
let musicCfg = { src: 'chip', tune: 0, vol: .35, sp: null };
const musicKey = () => 'lt_music_' + (typeof USER !== 'undefined' && USER ? USER : 'guest');
function loadMusicCfg() { try { musicCfg = { ...musicCfg, ...JSON.parse(localStorage.getItem(musicKey()) || '{}') }; } catch (e) { } }
function saveMusicCfg() { localStorage.setItem(musicKey(), JSON.stringify(musicCfg)); }

/* ---------- chiptune synth ---------- */
let MAC = null, mGain = null, mTimer = null, mStep = 0, mNext = 0, mPlaying = false;
const noteHz = n => { const m = /^([A-G])(#?)(\d)$/.exec(n); if (!m) return 0; const i = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 }[m[1]] + (m[2] ? 1 : 0); return 440 * Math.pow(2, (i + (+m[3] + 1) * 12 - 69) / 12); };
function chipPlay(idx = musicCfg.tune) {
  chipStop();
  try { MAC = MAC || new (window.AudioContext || window.webkitAudioContext)(); } catch (e) { return; }
  if (!mGain) { mGain = MAC.createGain(); mGain.connect(MAC.destination); }
  mGain.gain.value = musicCfg.vol;
  const t = TUNES[idx], mel = t.mel.split(' '), bass = t.bass.split(' '), eighth = 60 / t.bpm / 2;
  mStep = 0; mNext = MAC.currentTime + .1; mPlaying = true;
  const tone = (hz, at, dur, type, vol) => {
    const o = MAC.createOscillator(), g = MAC.createGain(); o.type = type; o.frequency.value = hz;
    g.gain.setValueAtTime(.0001, at); g.gain.exponentialRampToValueAtTime(vol, at + .015); g.gain.exponentialRampToValueAtTime(.0001, at + dur);
    o.connect(g).connect(mGain); o.start(at); o.stop(at + dur + .02);
  };
  mTimer = setInterval(() => {
    if (MAC.state === 'suspended') return;
    while (mNext < MAC.currentTime + .25) {
      const i = mStep % mel.length, n = mel[i];
      if (n !== '-') { let len = 1; while (mel[(i + len) % mel.length] === '-' && len < 4) len++; tone(noteHz(n), mNext, eighth * len * .92, t.wave, t.wave === 'square' ? .05 : .09); }
      if (mStep % 2 === 0) { const b = bass[Math.floor(i / 8) % bass.length]; tone(noteHz(b) * (mStep % 4 === 2 ? 1.5 : 1), mNext, eighth * 1.8, 'triangle', .11); }
      if (mStep % 4 === 2) tone(2400, mNext, .03, 'square', .012);
      mNext += eighth; mStep++;
    }
  }, 50);
  if (MAC.state === 'suspended') document.addEventListener('pointerdown', () => MAC.resume(), { once: true });
}
function chipStop() { clearInterval(mTimer); mTimer = null; mPlaying = false; }

/* ---------- Spotify ---------- */
const SP_SCOPES = 'playlist-read-private playlist-read-collaborative user-read-private';
const spRedirect = () => location.origin + location.pathname;
const randStr = n => { const a = new Uint8Array(n); crypto.getRandomValues(a); return [...a].map(x => 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789'[x % 62]).join(''); };
const b64url = buf => btoa(String.fromCharCode(...new Uint8Array(buf))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
const spTokens = () => { try { return JSON.parse(localStorage.getItem('lt_sp_tok')); } catch (e) { return null; } };
async function spLogin() {
  if (!MCFG.SPOTIFY_CLIENT_ID) return toast('🎧 Spotify isn\'t set up for this game yet — you can still paste a Spotify link below.');
  const verifier = randStr(64), state = 'lt-spotify-' + randStr(10);
  const challenge = b64url(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(verifier)));
  localStorage.setItem('lt_sp_pkce', JSON.stringify({ verifier, state }));
  if (typeof saveLocal === 'function') saveLocal();
  location.href = 'https://accounts.spotify.com/authorize?' + new URLSearchParams({ client_id: MCFG.SPOTIFY_CLIENT_ID, response_type: 'code', redirect_uri: spRedirect(), code_challenge_method: 'S256', code_challenge: challenge, scope: SP_SCOPES, state });
}
async function spTokenRequest(params) {
  const r = await fetch('https://accounts.spotify.com/api/token', { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, body: new URLSearchParams({ client_id: MCFG.SPOTIFY_CLIENT_ID, ...params }) });
  const j = await r.json(); if (!r.ok) throw new Error(j.error_description || j.error || 'Spotify login failed');
  const old = spTokens() || {};
  localStorage.setItem('lt_sp_tok', JSON.stringify({ access: j.access_token, refresh: j.refresh_token || old.refresh, exp: Date.now() + (j.expires_in - 60) * 1000 }));
}
async function spHandleCallback() {
  const cb = JSON.parse(sessionStorage.getItem('lt_sp_cb') || 'null'); if (!cb) return false;
  sessionStorage.removeItem('lt_sp_cb');
  const pk = JSON.parse(localStorage.getItem('lt_sp_pkce') || 'null'); localStorage.removeItem('lt_sp_pkce');
  if (cb.error) { toast('🎧 Spotify connection was cancelled.'); return false; }
  if (!pk || pk.state !== cb.state) { toast('🎧 Spotify login expired — please try again.'); return false; }
  try { await spTokenRequest({ grant_type: 'authorization_code', code: cb.code, redirect_uri: spRedirect(), code_verifier: pk.verifier }); toast('🎧 Spotify connected!'); return true; }
  catch (e) { toast('🎧 ' + esc(e.message)); return false; }
}
async function spApi(path) {
  let t = spTokens(); if (!t) throw new Error('not connected');
  if (Date.now() > t.exp) { await spTokenRequest({ grant_type: 'refresh_token', refresh_token: t.refresh }); t = spTokens(); }
  const r = await fetch('https://api.spotify.com/v1' + path, { headers: { Authorization: 'Bearer ' + t.access } });
  if (r.status === 401) { localStorage.removeItem('lt_sp_tok'); throw new Error('Spotify session expired — connect again.'); }
  if (r.status === 403) throw new Error('Spotify says this account isn\'t allowed yet (the game owner must add you in their Spotify app\'s User Management).');
  if (!r.ok) throw new Error('Spotify error ' + r.status);
  return r.json();
}
function parseSpotify(link) {
  const m = /(?:open\.spotify\.com\/(?:intl-[a-z]+\/)?|spotify:)(playlist|album|track|artist|episode|show)[\/:]([A-Za-z0-9]{10,})/.exec(link || '');
  return m ? { type: m[1], id: m[2] } : null;
}
function playSpotify(sp) { musicCfg = { ...musicCfg, src: 'spotify', sp }; saveMusicCfg(); chipStop(); renderDock(true); }

/* ---------- dock ---------- */
let dockOpen = true;
function renderDock(open) {
  let d = document.getElementById('musicDock');
  if (!d) { d = document.createElement('div'); d.id = 'musicDock'; document.body.appendChild(d); }
  if (open != null) dockOpen = open;
  if (!S || musicCfg.src === 'off') { d.innerHTML = ''; d.className = ''; return; }
  if (musicCfg.src === 'chip') {
    const t = TUNES[musicCfg.tune];
    d.className = 'dock chip';
    d.innerHTML = `<button class="dock-pill" id="dockToggle" title="${mPlaying ? 'Pause' : 'Play'}">${mPlaying ? '⏸' : '▶️'}</button><span class="dock-name">${t.e} ${t.n}</span><button class="dock-pill" id="dockMore" title="Music settings">🎵</button>`;
    d.querySelector('#dockToggle').onclick = () => { mPlaying ? chipStop() : chipPlay(); renderDock(); };
    d.querySelector('#dockMore').onclick = openMusic;
  } else {
    const sp = musicCfg.sp, src = `https://open.spotify.com/embed/${sp.type}/${sp.id}?utm_source=generator&theme=0`;
    if (d.dataset.src !== src) {
      d.dataset.src = src;
      d.innerHTML = `<div class="dock-bar"><span>🎧 ${esc(sp.name || 'Spotify')}</span><button class="dock-pill" id="dockMin">▾</button><button class="dock-pill" id="dockMore">🎵</button></div><div class="dock-frame"><iframe src="${src}" width="100%" height="152" frameborder="0" allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture" loading="lazy" title="Spotify player"></iframe></div>`;
      d.querySelector('#dockMin').onclick = () => renderDock(!dockOpen);
      d.querySelector('#dockMore').onclick = openMusic;
    }
    d.className = 'dock spotify' + (dockOpen ? '' : ' min');
    d.querySelector('#dockMin').textContent = dockOpen ? '▾' : '▴';
  }
}

/* ---------- settings modal ---------- */
function openMusic() {
  const connected = !!spTokens(), hasId = !!MCFG.SPOTIFY_CLIENT_ID;
  modal({
    title: '🎵 Background music', cls: 'music',
    body: `<h4>🎮 Lifetown tunes</h4><div class="tunes">${TUNES.map((t, i) => `<button class="tune ${musicCfg.src === 'chip' && musicCfg.tune === i ? 'sel' : ''}" data-tune="${i}"><i>${t.e}</i>${t.n}</button>`).join('')}</div>
      <label class="vol">🔉 <input type="range" id="mVol" min="0" max="1" step=".05" value="${musicCfg.vol}"> 🔊</label>
      <h4>🎧 Spotify</h4>
      ${hasId ? (connected ? `<div class="pbtns center"><button class="btn pink" id="spLists">📚 Choose from my playlists</button><button class="btn soft" id="spOut">Disconnect</button></div>` : `<button class="btn spot" id="spIn">Connect Spotify</button>`) : ''}
      <form class="add-friend" id="spLinkForm"><input id="spLink" placeholder="…or paste any Spotify playlist / album / song link"/><button class="btn" type="submit">▶ Play</button></form>
      <p class="muted small">Spotify plays full songs if you're logged in to Spotify in this browser (30-second previews otherwise). Press play in the little player.</p>
      ${musicCfg.src === 'spotify' && musicCfg.sp ? `<p class="small">Now: 🎧 <b>${esc(musicCfg.sp.name || musicCfg.sp.type)}</b></p>` : ''}`,
    buttons: [{ t: '🔇 Music off', cls: 'soft', fn: () => { musicCfg.src = 'off'; saveMusicCfg(); chipStop(); renderDock(); } }, { t: 'Done', cls: 'pink' }],
    onOpen: (el, close) => {
      el.querySelectorAll('[data-tune]').forEach(b => b.onclick = () => { musicCfg.src = 'chip'; musicCfg.tune = +b.dataset.tune; saveMusicCfg(); chipPlay(); renderDock(); el.querySelectorAll('[data-tune]').forEach(x => x.classList.toggle('sel', x === b)); });
      el.querySelector('#mVol').oninput = e => { musicCfg.vol = +e.target.value; if (mGain) mGain.gain.value = musicCfg.vol; saveMusicCfg(); };
      el.querySelector('#spIn')?.addEventListener('click', spLogin);
      el.querySelector('#spOut')?.addEventListener('click', () => { localStorage.removeItem('lt_sp_tok'); toast('Spotify disconnected.'); close(); });
      el.querySelector('#spLists')?.addEventListener('click', () => { close(); setTimeout(pickPlaylist, 50); });
      el.querySelector('#spLinkForm').onsubmit = e => { e.preventDefault(); const sp = parseSpotify(el.querySelector('#spLink').value); if (!sp) return toast('That doesn\'t look like a Spotify link.'); playSpotify({ ...sp, name: 'Spotify ' + sp.type }); close(); };
    },
  });
}
async function pickPlaylist() {
  let lists;
  try { lists = (await spApi('/me/playlists?limit=50')).items.filter(Boolean); } catch (e) { return toast('🎧 ' + esc(e.message)); }
  modal({
    title: '📚 Your playlists', cls: 'music',
    body: lists.length ? `<div class="plgrid">${lists.map((p, i) => `<button class="pl" data-i="${i}">${p.images?.[0]?.url ? `<img src="${esc(p.images[0].url)}" alt="">` : '<span>🎵</span>'}<b>${esc(p.name)}</b><small>${p.tracks?.total ?? p.items?.total ?? ''} songs</small></button>`).join('')}</div>` : '<p class="muted">No playlists found on your Spotify account.</p>',
    buttons: [{ t: 'Back', cls: 'soft', fn: () => { setTimeout(openMusic, 0); } }],
    onOpen: (el, close) => el.querySelectorAll('.pl').forEach(b => b.onclick = () => { const p = lists[+b.dataset.i]; playSpotify({ type: 'playlist', id: p.id, name: p.name }); toast(`🎧 Now playing: ${esc(p.name)} — press ▶ in the player`); close(); }),
  });
}

/* ---------- lifecycle (called by the game) ---------- */
window.musicInit = async () => {
  loadMusicCfg();
  const justConnected = await spHandleCallback();
  if (musicCfg.src === 'chip') chipPlay();
  renderDock();
  if (justConnected) setTimeout(pickPlaylist, 900);
};
window.stopMusic = () => { chipStop(); const d = document.getElementById('musicDock'); if (d) { d.innerHTML = ''; d.className = ''; delete d.dataset.src; } };
window.openMusic = openMusic;
