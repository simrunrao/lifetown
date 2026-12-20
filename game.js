/* ================= LIFETOWN GAME ================= */
const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
const rnd = (a, b) => Math.floor(Math.random() * (b - a + 1)) + a;
const pick = a => a[Math.floor(Math.random() * a.length)];
const clamp = (v, a = 0, b = 100) => Math.max(a, Math.min(b, v));
const fmt = n => (n < 0 ? '-$' : '$') + Math.abs(Math.round(n)).toLocaleString();
const shuffle = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const W = 10, H = 7, ROOM_W = 6, ROOM_H = 4, MAX_ENERGY = 4;
const STAT_ICON = { happy: '😊', health: '❤️', smarts: '🧠', looks: '✨' };

let S = null, USER = null, tab = 'life';

/* ================= SOUND ================= */
let AC = null, muted = localStorage.getItem('lifetown_muted') === '1';
function sfx(kind) {
  if (muted) return;
  try {
    AC = AC || new (window.AudioContext || window.webkitAudioContext)();
    const notes = { pop: [660], coin: [988, 1319], good: [523, 659, 784], bad: [330, 247], quiz: [784, 988, 784, 1175], tap: [520], win: [523, 659, 784, 1047] }[kind] || [600];
    notes.forEach((f, i) => {
      const o = AC.createOscillator(), g = AC.createGain();
      o.type = kind === 'bad' ? 'sawtooth' : 'triangle'; o.frequency.value = f;
      const t = AC.currentTime + i * 0.09;
      g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.12, t + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.18);
      o.connect(g).connect(AC.destination); o.start(t); o.stop(t + 0.2);
    });
  } catch (e) { }
}

/* ================= AUTH & SAVE ================= */
/* Two modes:
   - CLOUD: Supabase email/password accounts, saves stored in the `saves` table (works on any device).
   - LOCAL: fallback when config.js has no Supabase keys; accounts + saves live in this browser. */
const CFG = window.LIFETOWN_CONFIG || {};
const CLOUD = !!(CFG.SUPABASE_URL && CFG.SUPABASE_ANON_KEY && window.supabase?.createClient);
const sb = CLOUD ? window.supabase.createClient(CFG.SUPABASE_URL, CFG.SUPABASE_ANON_KEY) : null;
if ((CFG.SUPABASE_URL || CFG.SUPABASE_ANON_KEY) && !CLOUD) console.warn('Lifetown: Supabase keys set but supabase-js did not load; using browser-only saves.');

const USERS_KEY = 'lifetown_users', SESSION_KEY = 'lifetown_session';
const users = () => JSON.parse(localStorage.getItem(USERS_KEY) || '{}');
async function hashPw(pw, salt) {
  const data = new TextEncoder().encode(salt + '::' + pw);
  if (window.crypto?.subtle) {
    const h = await crypto.subtle.digest('SHA-256', data);
    return [...new Uint8Array(h)].map(b => b.toString(16).padStart(2, '0')).join('');
  }
  let h = 2166136261; for (const b of data) { h ^= b; h = Math.imul(h, 16777619); } return 'f' + (h >>> 0).toString(16);
}
const cacheKey = u => 'lifetown_save_' + u;
let saveTimer = null, cloudTimer = null, cloudDirty = false, cloudWarned = false;
function saveLocal() { if (USER && S) { S.savedAt = Date.now(); localStorage.setItem(cacheKey(USER), JSON.stringify(S)); } }
function save() {
  if (!USER || !S) return;
  clearTimeout(saveTimer);
  saveTimer = setTimeout(() => {
    saveLocal();
    if (CLOUD) { cloudDirty = true; clearTimeout(cloudTimer); cloudTimer = setTimeout(flushCloud, 1500); }
    else blinkSave();
  }, 250);
}
function blinkSave() { const d = $('#saveDot'); if (d) { d.classList.add('on'); setTimeout(() => d.classList.remove('on'), 600); } }
async function flushCloud() {
  if (!CLOUD || !USER || !S || !cloudDirty) return;
  cloudDirty = false; clearTimeout(cloudTimer);
  const { error } = await sb.from('saves').upsert({ user_id: USER, data: S, updated_at: new Date(S.savedAt || Date.now()).toISOString() });
  if (error) {
    cloudDirty = true; console.error('Cloud save failed', error);
    if (!cloudWarned) { cloudWarned = true; toast('☁️ Cloud save failed — your progress is kept on this device and will retry.'); }
    cloudTimer = setTimeout(flushCloud, 10000);
  } else { cloudWarned = false; blinkSave(); window.syncProfile?.(); }
}
function loadLocal(u) { try { return JSON.parse(localStorage.getItem(cacheKey(u))); } catch (e) { return null; } }
async function loadSave(u) {
  const local = loadLocal(u);
  if (!CLOUD) return local;
  const { data, error } = await sb.from('saves').select('data').eq('user_id', u).maybeSingle();
  if (error) { console.error(error); toast('☁️ Couldn\'t reach the cloud — using this device\'s copy.'); return local; }
  const remote = data?.data || null;
  // keep whichever copy is newer (e.g. progress made right before closing the tab)
  if (local && (!remote || (local.savedAt || 0) > (remote.savedAt || 0))) { cloudDirty = true; setTimeout(flushCloud, 500); return local; }
  return remote;
}

let authMode = 'login';
const fine = $('#authFine'), authUserEl = $('#authUser');
if (CLOUD) {
  authUserEl.type = 'email'; authUserEl.placeholder = 'Email'; authUserEl.removeAttribute('maxlength'); authUserEl.autocomplete = 'email';
  $('#authPass').minLength = 6; $('#forgotBtn').classList.remove('hidden');
  fine.textContent = '☁️ Your progress saves to your account — play on any device.';
}
$$('.auth-tab').forEach(b => b.onclick = () => {
  authMode = b.dataset.mode; $$('.auth-tab').forEach(x => x.classList.toggle('active', x === b));
  $('#authSubmit').textContent = authMode === 'login' ? 'Log in' : 'Create account';
  $('#authMsg').textContent = '';
});
function authMessage(t, ok) { const m = $('#authMsg'); m.textContent = t; m.className = 'auth-msg' + (ok ? ' ok' : ''); }
$('#authForm').onsubmit = async e => {
  e.preventDefault();
  const btn = $('#authSubmit');
  const u = authUserEl.value.trim().toLowerCase(), p = $('#authPass').value;
  authMessage('');
  if (CLOUD) {
    if (p.length < 6) return authMessage('Password must be at least 6 characters.');
    btn.disabled = true;
    try {
      const { data, error } = authMode === 'register'
        ? await sb.auth.signUp({ email: u, password: p, options: { emailRedirectTo: location.origin + location.pathname } })
        : await sb.auth.signInWithPassword({ email: u, password: p });
      if (error) { sfx('bad'); return authMessage(error.message === 'Invalid login credentials' ? 'Wrong email or password.' : error.message); }
      if (!data.session) { sfx('good'); return authMessage('📬 Almost there! Check your email to confirm your account, then log in.', true); }
      sfx('good'); await startSession(data.session.user.id);
    } finally { btn.disabled = false; }
    return;
  }
  if (!/^[a-z0-9_.-]{3,20}$/.test(u)) return authMessage('Username: 3–20 letters, numbers, _ . -');
  if (p.length < 4) return authMessage('Password must be at least 4 characters.');
  const all = users();
  if (authMode === 'register') {
    if (all[u]) return authMessage('That username is taken on this device.');
    const salt = Math.random().toString(36).slice(2) + Date.now().toString(36);
    all[u] = { salt, hash: await hashPw(p, salt), created: Date.now() };
    localStorage.setItem(USERS_KEY, JSON.stringify(all));
  } else {
    if (!all[u] || all[u].hash !== await hashPw(p, all[u].salt)) { sfx('bad'); return authMessage('Wrong username or password.'); }
  }
  sfx('good');
  await startSession(u);
};
$('#forgotBtn').onclick = async () => {
  const email = authUserEl.value.trim();
  if (!email.includes('@')) return authMessage('Type your email above first, then tap "Forgot password?".');
  const { error } = await sb.auth.resetPasswordForEmail(email, { redirectTo: location.origin + location.pathname });
  authMessage(error ? error.message : '📬 Password reset link sent — check your email.', !error);
};
let sessionStarting = false;
async function startSession(u) {
  if (sessionStarting || USER === u) return;
  sessionStarting = true;
  try {
    USER = u; if (!CLOUD) localStorage.setItem(SESSION_KEY, u);
    S = await loadSave(u);
    if (S && !S.v) S = null;
    if (!S) showCreate(); else { migrate(); enterGame(); }
  } finally { sessionStarting = false; }
}
async function logout() {
  if (S) { saveLocal(); cloudDirty = true; await flushCloud(); }
  if (CLOUD) await sb.auth.signOut(); else localStorage.removeItem(SESSION_KEY);
  window.stopMusic?.(); window.REAL_FRIENDS = [];
  USER = null; S = null;
  $('#modalRoot').innerHTML = ''; mq.length = 0; modalOpen = false;
  showScreen('auth');
}
function showScreen(id) { $$('.screen').forEach(s => s.classList.toggle('active', s.id === id)); }

/* ================= CHARACTER CREATION ================= */
let draft = null;
function showCreate(inherit) {
  draft = { name: '', town: inherit?.town || '', look: { skin: pick(SKINS), hairC: pick(HAIR_COLORS.slice(0, 6)), hair: pick(HAIR_STYLES), eyes: pick(EYE_COLORS) } };
  showScreen('create');
  $('#cTown').value = draft.town; $('#cTown').disabled = !!inherit; $('#cName').value = '';
  const swatch = (el, list, key) => {
    el.innerHTML = list.map(c => `<button class="sw" style="background:${c}" data-v="${c}"></button>`).join('');
    el.onclick = e => { const b = e.target.closest('.sw'); if (!b) return; draft.look[key] = b.dataset.v; sfx('tap'); upd(); };
  };
  swatch($('#cSkin'), SKINS, 'skin'); swatch($('#cHairC'), HAIR_COLORS, 'hairC'); swatch($('#cEyes'), EYE_COLORS, 'eyes');
  $('#cHairS').innerHTML = HAIR_STYLES.map(h => `<button class="chip" data-v="${h}">${h}</button>`).join('');
  $('#cHairS').onclick = e => { const b = e.target.closest('.chip'); if (!b) return; draft.look.hair = b.dataset.v; sfx('tap'); upd(); };
  function upd() {
    $('#createAvatar').innerHTML = avatarSVG({ look: draft.look, outfit: STARTER_OUTFIT, age: 20, happy: 90 }, { w: 190 }) + avatarSVG({ look: draft.look, age: 0, happy: 90 }, { w: 120, cls: 'baby-prev' });
    $$('#cSkin .sw').forEach(b => b.classList.toggle('sel', b.dataset.v === draft.look.skin));
    $$('#cHairC .sw').forEach(b => b.classList.toggle('sel', b.dataset.v === draft.look.hairC));
    $$('#cEyes .sw').forEach(b => b.classList.toggle('sel', b.dataset.v === draft.look.eyes));
    $$('#cHairS .chip').forEach(b => b.classList.toggle('sel', b.dataset.v === draft.look.hair));
  }
  upd();
  $('#cGo').onclick = () => {
    const name = $('#cName').value.trim() || pick(FIRST);
    const town = $('#cTown').value.trim() || 'Peachgrove';
    S = newLife(name, town, draft.look, inherit);
    save(); enterGame();
    confetti(); sfx('win');
    modal({ title: `👶 Welcome to the world, ${esc(name)}!`, body: `<p>You were born in <b>${esc(town)}</b> to ${esc(S.parents.mom)} and ${esc(S.parents.dad)}.</p><p class="muted">Tap <b>🎂 Age Up</b> to grow a year older. Explore the <b>Town</b>, decorate your <b>Home</b>, and watch out for <b>❓ Pop Quizzes</b> — answer right to win cash, rare outfits & exclusive buildings!</p>`, buttons: [{ t: "Let's go!" }] });
  };
}

function defaultTown() {
  const tiles = [];
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) tiles.push({ t: (y === 3 || x === 5) ? 'road' : 'plaza', b: null });
  const put = (x, y, b) => tiles[y * W + x].b = b;
  put(2, 1, 'home'); put(7, 1, 'school'); put(1, 5, 'boutique'); put(3, 5, 'homestore'); put(8, 5, 'park');
  put(0, 0, 'tree'); put(9, 0, 'tree'); put(4, 1, 'lamp'); put(6, 5, 'lamp'); put(9, 4, 'tree'); put(0, 6, 'flowerbed');
  return tiles;
}
function newLife(name, town, look, inherit) {
  const fam = pick(LAST);
  const s = {
    v: 1, name, fam, townName: town, gen: inherit ? inherit.gen + 1 : 1,
    look, age: 0, stats: { happy: 80, health: rnd(70, 95), smarts: rnd(20, 60), looks: rnd(30, 70) },
    money: inherit ? inherit.money : 0, energy: MAX_ENERGY,
    outfit: { ...STARTER_OUTFIT },
    owned: { outfit: Object.keys(STARTER_OUTFIT).map(k => STARTER_OUTFIT[k]).filter(Boolean), furn: {}, decor: ['pinkstripe', 'cream', 'wood', 'tile'], bldg: {} },
    edu: { degree: false, med: false, college: 0, medSchool: 0 },
    job: null, partner: null, kids: [], friends: [],
    parents: { mom: pick(FIRST) + ' ' + fam, dad: pick(FIRST) + ' ' + fam },
    town: inherit ? inherit.town : defaultTown(),
    home: inherit ? inherit.home : {
      living: { wall: 'pinkstripe', floor: 'wood', items: [{ id: 'sofa', x: 1, y: 0 }, { id: 'plant', x: 4, y: 0 }, { id: 'tv', x: 2, y: 0 }, { id: 'teddy', x: 3, y: 2 }] },
      bedroom: { wall: 'cream', floor: 'wood', items: [{ id: 'bed', x: 1, y: 0 }, { id: 'lamp', x: 3, y: 0 }] },
      kitchen: { wall: 'cream', floor: 'tile', items: [{ id: 'fridge', x: 0, y: 0 }, { id: 'cooking', x: 1, y: 0 }, { id: 'chair', x: 3, y: 2 }] },
    },
    log: [], trivia: { right: 0, wrong: 0, streak: 0, best: 0 }, goals: {}, flags: {}, daily: inherit?.daily || { last: '', streak: 0 }, day: inherit?.day || 0, clock: 7 * 60, pos: { x: 2, y: 2 }, used: {}, retired: false,
  };
  if (inherit) { s.owned = inherit.owned; s.outfit = { ...STARTER_OUTFIT }; s.trivia = inherit.trivia; }
  s.log.push({ a: 0, t: `👶 Born in ${town}${inherit ? ` (generation ${s.gen})` : ''}.` });
  return s;
}
function migrate() { S.goals ||= {}; S.flags ||= {}; S.daily ||= { last: '', streak: 0 }; S.day ||= 0; S.owned.bldg ||= {}; S.used ||= {}; S.trivia ||= { right: 0, wrong: 0, streak: 0, best: 0 }; }

/* ================= HELPERS ================= */
const stage = () => stageOf(S.age).id;
const me = () => ({ look: S.look, outfit: S.outfit, age: S.age, happy: S.stats.happy });
function log(t) { S.log.unshift({ a: S.age, t }); if (S.log.length > 200) S.log.pop(); }
function addStat(k, d, at) {
  if (!d) return; S.stats[k] = clamp(S.stats[k] + d);
  if (at) floatText(at, `${d > 0 ? '+' : ''}${d} ${STAT_ICON[k]}`, d > 0 ? 'good' : 'bad');
}
function addMoney(d, at) { S.money += d; if (at && d) floatText(at, `${d > 0 ? '+' : ''}${fmt(d)}`, d > 0 ? 'money' : 'bad'); if (d > 0) sfx('coin'); }
function useEnergy(at) {
  if (S.energy <= 0) { toast('😴 Out of energy this year — Age Up to recharge!'); sfx('bad'); return false; }
  S.energy--; return true;
}
function townHas(id) { return S.town.some(t => t.b === id); }
function townStats() {
  let income = 0, charm = 0;
  S.town.forEach(t => { if (t.b) { income += BUILDINGS[t.b].income || 0; charm += BUILDINGS[t.b].charm || 0; } });
  return { income, charm, level: 1 + Math.floor(charm / 15) };
}
function npc(ageNear) {
  const age = Math.max(0, (ageNear ?? S.age) + rnd(-3, 3));
  const tops = Object.keys(OUTFITS).filter(k => OUTFITS[k].slot === 'top' && !OUTFITS[k].rare);
  const of = slot => pick(Object.keys(OUTFITS).filter(k => OUTFITS[k].slot === slot && !OUTFITS[k].rare));
  return {
    id: Math.random().toString(36).slice(2, 9), name: pick(FIRST) + ' ' + pick(LAST), ageOff: age - S.age, rel: 0,
    look: { skin: pick(SKINS), hairC: pick(HAIR_COLORS), hair: pick(HAIR_STYLES), eyes: pick(EYE_COLORS) },
    outfit: { top: pick(tops), bottom: of('bottom'), shoes: of('shoes'), hat: Math.random() < .3 ? of('hat') : null, acc: Math.random() < .3 ? of('acc') : null },
  };
}
const npcAge = n => Math.max(0, S.age + n.ageOff);
const npcView = n => ({ look: n.look, outfit: n.outfit, age: npcAge(n), happy: 80 });

/* ================= FX ================= */
function floatText(at, text, cls = '') {
  let x = innerWidth / 2, y = innerHeight / 2;
  if (at?.clientX) { x = at.clientX; y = at.clientY; }
  else if (at?.getBoundingClientRect) { const r = at.getBoundingClientRect(); x = r.left + r.width / 2; y = r.top; }
  const el = document.createElement('div'); el.className = 'float ' + cls; el.textContent = text;
  el.style.left = x + 'px'; el.style.top = y + 'px'; $('#fx').appendChild(el);
  setTimeout(() => el.remove(), 1400);
}
function toast(t) {
  const el = document.createElement('div'); el.className = 'toast'; el.innerHTML = t; $('#toasts').appendChild(el);
  setTimeout(() => el.classList.add('out'), 2800); setTimeout(() => el.remove(), 3300);
}
function confetti(n = 80) {
  const cols = ['#ff8fb7', '#ffd36e', '#9be38f', '#7ab8ff', '#c39bff', '#ff6f91'];
  for (let i = 0; i < n; i++) {
    const el = document.createElement('i'); el.className = 'confetti';
    el.style.left = Math.random() * 100 + 'vw'; el.style.background = pick(cols);
    el.style.animationDuration = (1.8 + Math.random() * 1.6) + 's'; el.style.animationDelay = Math.random() * .4 + 's';
    el.style.transform = `rotate(${rnd(0, 360)}deg)`;
    $('#fx').appendChild(el); setTimeout(() => el.remove(), 4000);
  }
}

/* ================= MODALS (queued) ================= */
const mq = []; let modalOpen = false;
function modal(cfg) { mq.push(cfg); if (!modalOpen) nextModal(); }
function nextModal() {
  const root = $('#modalRoot'); const cfg = mq.shift();
  if (!cfg) { modalOpen = false; root.innerHTML = ''; return; }
  modalOpen = true;
  root.innerHTML = `<div class="modal-back"><div class="modal ${cfg.cls || ''}">
    ${cfg.title ? `<h2>${cfg.title}</h2>` : ''}<div class="modal-body">${cfg.body || ''}</div>
    <div class="modal-btns">${(cfg.buttons || []).map((b, i) => `<button class="btn ${b.cls || ''}" data-i="${i}" ${b.disabled ? 'disabled' : ''}>${b.t}</button>`).join('')}</div></div></div>`;
  let closed = false;
  const close = () => { if (closed) return; closed = true; cfg.onClose?.(); refresh(); nextModal(); };
  root.querySelectorAll('.modal-btns .btn').forEach(btn => btn.onclick = ev => {
    const b = cfg.buttons[+btn.dataset.i]; sfx('tap');
    const r = b.fn ? b.fn(ev) : true; if (r !== false) close();
  });
  cfg.onOpen?.(root.querySelector('.modal'), close);
}

/* ================= HUD ================= */
function clockStr() { const h = Math.floor(S.clock / 60) % 24, m = S.clock % 60; return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`; }
const isNight = () => { const h = Math.floor(S.clock / 60) % 24; return h < 6 || h >= 19; };
function renderHUD() {
  const st = stageOf(S.age);
  const bar = k => `<div class="stat" title="${k}"><span>${STAT_ICON[k]}</span><div class="bar"><i class="b-${k}" style="width:${S.stats[k]}%"></i></div></div>`;
  $('#hud').innerHTML = `
    <div class="hud-me"><div class="hud-av">${avatarSVG(me(), { w: 46, face: true })}</div>
      <div><b>${esc(S.name)} ${esc(S.fam)}</b><small>${st.e} ${st.n} · Age ${S.age}${S.gen > 1 ? ` · Gen ${S.gen}` : ''}</small></div></div>
    <div class="hud-money ${S.money < 0 ? 'neg' : ''}">💰 ${fmt(S.money)}</div>
    <div class="hud-stats">${bar('happy')}${bar('health')}${bar('smarts')}${bar('looks')}</div>
    <div class="hud-energy" title="Energy (actions left this year)">${'⚡'.repeat(S.energy)}<span class="spent">${'⚡'.repeat(MAX_ENERGY - S.energy)}</span></div>
    <div class="hud-clock" title="${window.seasonInfo?.().title || ''}">${window.seasonInfo?.().e || ''} ${isNight() ? '🌙' : '☀️'} <span id="clock">${clockStr()}</span></div>
    <div class="hud-btns"><span id="saveDot" title="Saved">💾</span>
      <button class="icon-btn" id="musicBtn" title="Music">🎵</button>
      <button class="icon-btn" id="muteBtn" title="Sound effects">${muted ? '🔇' : '🔊'}</button>
      <button class="icon-btn" id="logoutBtn" title="Log out">🚪</button></div>`;
  $('#musicBtn').onclick = () => window.openMusic?.();
  $('#muteBtn').onclick = () => { muted = !muted; localStorage.setItem('lifetown_muted', muted ? '1' : '0'); renderHUD(); };
  $('#logoutBtn').onclick = () => modal({ title: 'Log out?', body: '<p>Your progress is saved.</p>', buttons: [{ t: 'Stay' }, { t: 'Log out', cls: 'pink', fn: () => { setTimeout(logout, 0); } }] });
}

/* ================= NAV ================= */
$('#tabs').onclick = e => { const b = e.target.closest('button'); if (!b) return; go(b.dataset.tab); };
function go(t) {
  tab = t; sfx('tap');
  $$('#tabs button').forEach(b => b.classList.toggle('active', b.dataset.tab === t));
  renderView();
}
function enterGame() { showScreen('game'); renderHUD(); go('life'); scheduleQuiz(); window.onEnterGame?.(); }
function refresh() { if (!S) return; window.checkGoals?.(); renderHUD(); renderView(); save(); }
function renderView() {
  stopTownLoop();
  const v = $('#view'); v.className = 'view-' + tab;
  ({ life: renderLife, town: renderTown, home: renderHome, wardrobe: renderWardrobe, shop: renderShop, people: renderPeople, career: renderCareer, goals: v => window.renderGoals(v) })[tab](v);
}

/* ================= LIFE TAB ================= */
const ACTS = {
  baby: [
    { e: '🍼', n: 'Drink milk', f: at => { addStat('health', rnd(2, 5), at); return 'Glug glug glug.'; } },
    { e: '😴', n: 'Nap', f: at => { addStat('health', rnd(1, 3), at); addStat('happy', rnd(1, 3)); return 'Zzz… so cozy.'; } },
    { e: '🧸', n: 'Play blocks', f: at => { addStat('smarts', rnd(1, 4), at); return 'You built a tower and knocked it over. Genius.'; } },
    { e: '😭', n: 'Cry loudly', f: at => { addStat('happy', rnd(2, 6), at); return pick(['Mom came running.', 'You got a cookie out of it.', 'The neighbors heard. Everyone heard.']); } },
  ],
  kid: [
    { e: '📚', n: 'Study', f: at => { addStat('smarts', rnd(3, 6), at); return 'You read a whole chapter book!'; } },
    { e: '⚽', n: 'Play outside', f: at => { addStat('health', rnd(3, 6), at); addStat('happy', 2); return 'Tag, you\'re it!'; } },
    { e: '🎨', n: 'Draw', f: at => { addStat('happy', rnd(3, 6), at); return 'Your drawing went on the fridge.'; } },
    { e: '📺', n: 'Cartoons', f: at => { addStat('happy', rnd(2, 5), at); addStat('smarts', -1); return 'Ten episodes later…'; } },
  ],
  teen: [
    { e: '📚', n: 'Study hard', f: at => { addStat('smarts', rnd(3, 7), at); addStat('happy', -1); return 'Flashcards everywhere.'; } },
    { e: '🏃', n: 'Work out', f: at => { addStat('health', rnd(3, 6), at); addStat('looks', rnd(0, 2)); return 'Feeling strong!'; } },
    { e: '🧴', n: 'Skincare', f: at => { addStat('looks', rnd(2, 5), at); return 'Glowing ✨'; } },
    { e: '🎉', n: 'Go to a party', f: at => { addStat('happy', rnd(4, 8), at); if (Math.random() < .2) { addStat('health', -5); return 'Fun… but you stayed out WAY too late.'; } return 'Best. Night. Ever.'; } },
  ],
  adult: [
    { e: '🏋️', n: 'Gym', f: at => { addStat('health', rnd(3, 6), at); addStat('looks', rnd(1, 3)); return 'Gains!'; } },
    { e: '🧘', n: 'Meditate', f: at => { addStat('happy', rnd(3, 6), at); return 'Inner peace achieved (for now).'; } },
    { e: '💆', n: 'Spa day $150', f: at => { if (S.money < 150) return false; addMoney(-150, at); addStat('looks', rnd(3, 6)); addStat('happy', 4); return 'Cucumber slices and fluffy robes.'; } },
    { e: '✈️', n: 'Vacation $2k', f: at => { if (S.money < 2000) return false; addMoney(-2000, at); addStat('happy', rnd(10, 18)); addStat('health', 3); S.flags.vacation = 1; return pick(['You saw the northern lights!', 'Beach days and coconut drinks.', 'You ate your way through a new city.']); } },
  ],
  elder: [
    { e: '🌻', n: 'Garden', f: at => { addStat('happy', rnd(3, 6), at); addStat('health', 1); return 'Your tomatoes are the envy of the street.'; } },
    { e: '🧶', n: 'Knit', f: at => { addStat('happy', rnd(2, 5), at); return 'Another scarf for the grandkids.'; } },
    { e: '🚶', n: 'Morning walk', f: at => { addStat('health', rnd(3, 6), at); return 'Fresh air!'; } },
    { e: '🧩', n: 'Puzzles', f: at => { addStat('smarts', rnd(2, 5), at); return '1000 pieces, done.'; } },
  ],
};
function renderLife(v) {
  const st = stageOf(S.age);
  const acts = ACTS[st.id];
  const status = [];
  if (S.age >= 5 && S.age < 18) status.push(`🏫 ${S.age < 14 ? 'Elementary/Middle' : 'High'} school · grade ${gradeOf()}`);
  if (S.edu.college) status.push(`🎓 University year ${S.edu.college}/4`);
  if (S.edu.medSchool) status.push(`🩺 Med school year ${S.edu.medSchool}/4`);
  if (S.edu.degree) status.push('🎓 Degree' + (S.edu.med ? ' + MD' : ''));
  if (S.job) status.push(`${JOBS.find(j => j.id === S.job.id).e} ${jobTitle()} · ${fmt(S.job.salary)}/yr`);
  else if (S.retired) status.push('🏖️ Retired');
  if (S.partner) status.push(`💞 ${S.partner.status === 'married' ? 'Married to' : S.partner.status === 'engaged' ? 'Engaged to' : 'Dating'} ${esc(S.partner.name)}`);
  if (S.kids.length) status.push(`👶 ${S.kids.length} kid${S.kids.length > 1 ? 's' : ''}`);
  v.innerHTML = `
  <div class="life-grid">
    <div class="card me-card">
      <div class="spot ${isNight() ? 'night' : ''}"><div class="me-av bob">${avatarSVG(me(), { w: 200 })}</div><div class="pedestal"></div></div>
      <h2>${esc(S.name)} ${esc(S.fam)}</h2>
      <p class="muted">${st.e} ${st.n} · ${S.age} year${S.age === 1 ? '' : 's'} old · ${esc(S.townName)}</p>
      <div class="status">${status.map(s => `<span>${s}</span>`).join('') || '<span>🍼 Just vibing</span>'}</div>
    </div>
    <div class="card act-card">
      <button class="age-btn" id="ageBtn"><span class="cake">🎂</span><b>Age Up</b><small>to ${S.age + 1}</small></button>
      <h3>Things to do <small>${S.energy}/${MAX_ENERGY} ⚡ left this year</small></h3>
      <div class="acts">${acts.map((a, i) => `<button class="act" data-i="${i}" ${S.energy <= 0 ? 'disabled' : ''}><i>${a.e}</i>${a.n}</button>`).join('')}</div>
      <div class="quick">
        <button class="btn soft" data-go="town">🏙️ Walk around town</button>
        ${S.age >= 3 ? '<button class="btn soft" id="snackBtn">🍽️ Grab a meal</button>' : ''}
        ${townHas('arcade') ? '<button class="btn soft" id="arcBtn">🕹️ Trivia arcade ($20)</button>' : ''}
      </div>
      <div class="trivia-stats">❓ Trivia: <b>${S.trivia.right}</b> right · streak <b>${S.trivia.streak}</b>🔥 · best ${S.trivia.best}</div>
    </div>
    <div class="card log-card"><h3>📜 Life story</h3><div class="log">${S.log.slice(0, 60).map(l => `<p><b>${l.a}</b>${l.t}</p>`).join('')}</div></div>
  </div>`;
  $('#ageBtn').onclick = ageUp;
  v.querySelectorAll('.act').forEach(b => b.onclick = ev => {
    const a = acts[+b.dataset.i];
    if (S.energy <= 0) return useEnergy();
    const r = a.f(ev); if (r === false) { toast('💸 Not enough money!'); sfx('bad'); return; }
    S.energy--; sfx('pop'); log(`${a.e} ${r}`); toast(`${a.e} ${r}`);
    const av = $('.me-av'); av.classList.remove('jump'); void av.offsetWidth; av.classList.add('jump');
    setTimeout(refresh, 450);
  });
  v.querySelectorAll('[data-go]').forEach(b => b.onclick = () => go(b.dataset.go));
  $('#snackBtn') && ($('#snackBtn').onclick = () => mealModal(true));
  $('#arcBtn') && ($('#arcBtn').onclick = () => arcade());
}
function gradeOf() { const s = S.stats.smarts; return s >= 85 ? 'A+' : s >= 70 ? 'A' : s >= 55 ? 'B' : s >= 40 ? 'C' : s >= 25 ? 'D' : 'F'; }
function jobTitle() { if (!S.job) return ''; const j = JOBS.find(x => x.id === S.job.id); const t = TITLES[Math.min(S.job.lvl, TITLES.length - 1)]; return (t ? t + ' ' : '') + j.n; }

/* ================= AGE UP ================= */
const EVENTS = [
  { st: ['baby'], f: () => { addStat('happy', 5); return `🗣️ Your first word was "${pick(['cookie', 'doggy', 'NO', 'mama', 'dada', 'ball'])}"!`; } },
  { st: ['baby'], f: () => { addStat('health', 3); return '🚶 You took your first wobbly steps!'; } },
  { st: ['baby'], f: () => '🍝 You threw spaghetti at the wall. Art.' },
  { st: ['kid'], f: () => { addMoney(5); return '🦷 You lost a tooth — the tooth fairy left $5!'; } },
  { st: ['kid'], f: () => { addStat('smarts', 6); return '🐝 You won the class spelling bee!'; } },
  { st: ['kid'], f: () => { addStat('health', -6); return '🤧 You caught the chickenpox. Itchy!'; } },
  { st: ['kid', 'teen'], f: () => { addStat('happy', 5); return '🎪 The fair came to town and you rode everything.'; } },
  { st: ['teen'], f: () => { addStat('looks', -4); return '😩 A giant pimple appeared on picture day.'; } },
  { st: ['teen'], f: () => { addStat('smarts', 5); addStat('happy', 3); return '💯 You aced your hardest exam!'; } },
  { st: ['teen'], f: () => { addStat('happy', 6); return '🚗 You got your driver\'s license!'; } },
  { st: ['adult'], f: () => { addMoney(-800); return '🔧 Your car broke down. Repairs: $800.'; } },
  { st: ['adult', 'elder'], f: () => { const m = rnd(200, 1500); addMoney(m); return `🎟️ You won ${fmt(m)} in a raffle!`; } },
  { st: ['adult'], f: () => { addStat('happy', 4); return '🍖 Your neighbor threw a backyard BBQ.'; } },
  { st: ['adult'], f: () => { addStat('health', -8); return '🤒 You had a nasty flu for two weeks.'; } },
  { st: ['adult', 'teen', 'kid'], f: () => { addMoney(20); return '💵 You found $20 on the sidewalk!'; } },
  { st: ['elder'], f: () => { addStat('happy', 8); return '👵 Your family threw you a surprise party!'; } },
  { st: ['elder'], f: () => { addStat('health', -6); return '🦴 Your back is acting up.'; } },
];
const CHOICES = [
  { st: ['kid'], q: '🐱 You found a stray kitten outside!', opts: [{ l: 'Adopt it!', f: () => { S.owned.furn.cat = (S.owned.furn.cat || 0) + 1; addStat('happy', 8); return 'You adopted a kitten! (Find it in Home → inventory)'; } }, { l: 'Take it to the shelter', f: () => { addStat('happy', 2); return 'The shelter found it a loving home.'; } }] },
  { st: ['kid'], q: '🥪 A classmate wants to trade lunches — your sandwich for their cupcakes.', opts: [{ l: 'Deal!', f: () => { addStat('happy', 4); addStat('health', -2); return 'Sugar rush!'; } }, { l: 'No thanks', f: () => { addStat('health', 2); return 'You kept your healthy sandwich.'; } }] },
  { st: ['teen'], q: '💃 Someone cute asked you to the school dance!', opts: [{ l: 'Yes!', f: () => { addStat('happy', 8); return 'You danced all night!'; } }, { l: 'Politely decline', f: () => { addStat('happy', -2); return 'You stayed home and watched movies.'; } }] },
  { st: ['teen'], q: '📝 A friend offers you the answers to tomorrow\'s test.', opts: [{ l: 'Take them', f: () => { if (Math.random() < .4) { addStat('happy', -10); return 'You got caught! Detention for a month.'; } addStat('smarts', -2); return 'You passed… but learned nothing.'; } }, { l: 'Study for real', f: () => { addStat('smarts', 6); return 'You earned that grade yourself!'; } }] },
  { st: ['adult'], q: '🤝 An old friend asks to borrow $500.', opts: [{ l: 'Lend it', f: () => { addMoney(-500); if (Math.random() < .6) { addMoney(600); return 'They paid you back with interest!'; } return 'You never saw that money again…'; } }, { l: 'Say no', f: () => { addStat('happy', -2); return 'Awkward, but your wallet is safe.'; } }] },
  { st: ['adult'], q: '📈 A coworker pitches a "can\'t-miss" investment: $2,000.', opts: [{ l: 'Invest', f: () => { if (S.money < 2000) return 'You couldn\'t afford it anyway.'; addMoney(-2000); if (Math.random() < .45) { addMoney(6000); return 'It TRIPLED! +$6,000'; } return 'It went to zero. Ouch.'; } }, { l: 'Pass', f: () => 'Better safe than sorry.' }] },
  { st: ['adult', 'elder'], q: '🐶 A neighbor\'s dog had puppies — want one?', opts: [{ l: 'Adopt a puppy', f: () => { S.owned.furn.dog = (S.owned.furn.dog || 0) + 1; addStat('happy', 8); return 'A puppy joined the family! (Home → inventory)'; } }, { l: 'Not now', f: () => 'Maybe someday.' }] },
];

function ageUp() {
  if (modalOpen) return;
  sfx('good');
  const prev = stage(); S.age++; S.energy = MAX_ENERGY; S.used = {};
  const lines = [];
  const now = stage();
  if (now !== prev) { const st = stageOf(S.age); lines.push(`${st.e} You're now a <b>${st.n}</b>!`); confetti(50); }
  if (S.age === 5) lines.push('🏫 First day of school! You packed a tiny backpack.');
  if (S.age === 14) lines.push('🎒 You started high school.');
  if (S.age === 18) lines.push(`🎓 You graduated high school with a <b>${gradeOf()}</b> average!`);
  // stats drift
  if (now === 'elder') addStat('health', -rnd(2, 6));
  else if (now !== 'baby') addStat('health', rnd(-3, 1));
  addStat('happy', Math.sign(60 - S.stats.happy) * rnd(0, 3));
  if (now === 'teen') addStat('looks', rnd(-2, 3));
  // education
  if (S.edu.college) { S.edu.college++; addMoney(-8000); if (S.edu.college > 4) { S.edu.college = 0; S.edu.degree = true; addStat('smarts', 8); lines.push('🎓 You <b>graduated university</b>! Degree unlocked.'); confetti(); } else lines.push('📚 Another year of university (-$8,000 tuition).'); }
  if (S.edu.medSchool) { S.edu.medSchool++; addMoney(-15000); if (S.edu.medSchool > 4) { S.edu.medSchool = 0; S.edu.med = true; addStat('smarts', 10); lines.push('🩺 You graduated <b>medical school</b>! Doctor jobs unlocked.'); confetti(); } else lines.push('🩺 Another year of med school (-$15,000).'); }
  if (S.age >= 18 && S.age < 22 && !S.edu.degree && !S.edu.college && !S.edu.offered) { S.edu.offered = true; collegeOffer(); }
  // money
  let inc = 0;
  if (S.age >= 5 && S.age < 13) inc += 100;
  if (S.age >= 13 && S.age < 18) inc += 300;
  if (S.job) {
    const j = JOBS.find(x => x.id === S.job.id);
    const net = j.part ? S.job.salary : Math.round(S.job.salary * 0.35);
    inc += net; S.job.years++; S.job.perf = clamp(S.job.perf - rnd(5, 12));
    if (S.job.perf >= 75 && Math.random() < .55 && S.job.lvl < TITLES.length - 1) { S.job.lvl++; S.job.salary = Math.round(S.job.salary * 1.22); S.job.perf = 50; lines.push(`📈 <b>Promoted</b> to ${jobTitle()}! New salary ${fmt(S.job.salary)}.`); confetti(40); }
    else if (S.job.perf < 15 && Math.random() < .35) { lines.push(`📦 You were <b>fired</b> from your ${j.n} job. Oops.`); S.job = null; addStat('happy', -12); }
    if (j.part && S.job && j.maxAge && S.age > j.maxAge) { lines.push(`👋 You aged out of your ${j.n} gig.`); S.job = null; }
  } else if (S.age >= 22 && !S.edu.college && !S.edu.medSchool && !S.retired) { inc -= 4000; }
  if (S.retired) inc += S.pension || 9000;
  if (S.partner?.status === 'married') inc += 8000;
  S.kids.forEach(k => { if (S.age - k.born < 18) inc -= 2500; });
  const ts = townStats(); inc += ts.income;
  addMoney(inc);
  lines.push(`💰 Net this year: <b class="${inc >= 0 ? 'pos' : 'neg'}">${fmt(inc)}</b>${ts.income ? ` <small>(incl. ${fmt(ts.income)} from town businesses)</small>` : ''}`);
  // relationships drift
  S.friends.forEach(f => f.rel = clamp(f.rel - rnd(2, 8)));
  const lost = S.friends.filter(f => f.rel <= 0); if (lost.length) { lines.push(`💔 You drifted apart from ${lost.map(f => esc(f.name.split(' ')[0])).join(', ')}.`); S.friends = S.friends.filter(f => f.rel > 0); }
  if (S.partner) { S.partner.rel = clamp(S.partner.rel - rnd(2, 7)); if (S.partner.rel < 10 && Math.random() < .5) { lines.push(`💔 ${esc(S.partner.name)} ${S.partner.status === 'married' ? 'asked for a divorce' : 'broke up with you'}.`); S.partner = null; addStat('happy', -15); } }
  S.kids.forEach(k => { const ka = S.age - k.born; if (ka === 18) lines.push(`🎓 ${esc(k.name)} graduated high school!`); });
  // random event
  const pool = EVENTS.filter(e => e.st.includes(now));
  if (pool.length && Math.random() < .7) lines.push(pick(pool).f());
  lines.forEach(l => log(l.replace(/<[^>]+>/g, '')));
  // modal summary
  modal({ title: `🎂 Happy birthday! You're ${S.age}`, cls: 'bday', body: `<div class="bday-av">${avatarSVG(me(), { w: 110 })}</div><ul class="yr">${lines.map(l => `<li>${l}</li>`).join('')}</ul>`, buttons: [{ t: 'Continue ✨' }] });
  // choice event
  const cp = CHOICES.filter(c => c.st.includes(now));
  if (cp.length && Math.random() < .35) { const c = pick(cp); modal({ title: 'Decision time', body: `<p class="big-q">${c.q}</p>`, buttons: c.opts.map(o => ({ t: o.l, fn: () => { const r = o.f(); log(`${c.q.split(' ')[0]} ${r}`); setTimeout(() => toast(r), 50); } })) }); }
  if (S.age >= 3 && Math.random() < .4) mealModal();
  if (S.age >= 4 && Math.random() < .3) quiz('🎂 Birthday Pop Quiz!');
  // death
  const dChance = S.age >= 70 ? (S.age - 68) * .025 + (S.stats.health < 15 ? .25 : 0) : (S.stats.health <= 0 ? .5 : 0);
  if (S.age >= 105 || Math.random() < dChance) legacy();
  refresh();
}

function collegeOffer() {
  modal({ title: '🎓 What\'s next after high school?', body: `<p>University costs <b>$8,000/yr for 4 years</b> (you can go into debt). A degree unlocks Teacher, Nurse, Engineer and more. You can also enroll later from the Career tab.</p>`, buttons: [{ t: '🎓 Go to university', cls: 'pink', fn: () => { S.edu.college = 1; log('🎓 Enrolled in university.'); } }, { t: '💼 Start working', fn: () => { log('💼 Skipped college to start working.'); } }] });
}

/* ================= MEALS ================= */
function mealModal(manual) {
  const h = Math.floor(S.clock / 60) % 24;
  const label = manual ? (h < 11 ? 'Breakfast' : h < 16 ? 'Lunch' : 'Dinner') : pick(['Lunch', 'Dinner']);
  const opts = shuffle(FOODS).slice(0, 4), kid = S.age < 18;
  modal({
    title: `🍽️ ${label} time!`, cls: 'meal',
    body: `<p class="muted">${kid ? 'Your parents are paying — pick anything!' : 'What are you in the mood for?'}</p><div class="foods">${opts.map((f, i) => `<button class="food" data-i="${i}"><i>${f.e}</i><b>${f.n}</b><small>${kid ? 'Free' : fmt(f.c)} · ${f.h >= 0 ? '+' : ''}${f.h}❤️ ${f.j >= 0 ? '+' : ''}${f.j}😊</small></button>`).join('')}</div>`,
    buttons: [{ t: '🍳 Cook at home (free)', cls: 'soft', fn: () => { addStat('health', 2); addStat('happy', -1); log(`🍳 Cooked a simple ${label.toLowerCase()} at home.`); } }, { t: 'Skip', cls: 'soft', fn: () => { addStat('happy', -2); addStat('health', -1); } }],
    onOpen: (el, close) => el.querySelectorAll('.food').forEach(b => b.onclick = ev => {
      const f = opts[+b.dataset.i];
      if (!kid && S.money < f.c) { toast('💸 Can\'t afford that!'); sfx('bad'); return; }
      if (!kid) addMoney(-f.c);
      addStat('health', f.h, ev); addStat('happy', f.j); sfx('pop');
      b.classList.add('eaten'); log(`${f.e} Had ${f.n.toLowerCase()} for ${label.toLowerCase()}.`);
      setTimeout(close, 550);
    }),
  });
}

/* ================= TRIVIA ================= */
let nextQuizAt = 0;
function scheduleQuiz() { nextQuizAt = Date.now() + rnd(75, 150) * 1000; }
function pickReward() {
  const unowned = (obj, pred) => Object.keys(obj).filter(k => obj[k].rare && pred(k));
  const ro = unowned(OUTFITS, k => !S.owned.outfit.includes(k));
  const rf = unowned(FURNITURE, k => !S.owned.furn[k] && !Object.values(S.home).some(r => r.items.some(i => i.id === k)));
  const rb = unowned(BUILDINGS, k => !townHas(k) && !S.owned.bldg[k]);
  const rw = unowned(WALLS, k => !S.owned.decor.includes(k));
  const r = Math.random();
  const cash = S.age < 13 ? rnd(5, 20) * 10 : S.age < 18 ? rnd(20, 80) * 10 : rnd(10, 60) * 100;
  if (r < .2 && ro.length) { const k = pick(ro); return { kind: 'outfit', id: k, label: OUTFITS[k].n, icon: '👗' }; }
  if (r < .34 && rf.length) { const k = pick(rf); return { kind: 'furn', id: k, label: FURNITURE[k].n, icon: FURNITURE[k].e }; }
  if (r < .42 && rb.length) { const k = pick(rb); return { kind: 'bldg', id: k, label: BUILDINGS[k].n, icon: BUILDINGS[k].e }; }
  if (r < .47 && rw.length) { const k = pick(rw); return { kind: 'decor', id: k, label: WALLS[k].n + ' wallpaper', icon: '🖼️' }; }
  if (r < .55) return { kind: 'energy', label: 'Golden Ticket: +3 ⚡ energy', icon: '🎫' };
  if (r < .63) return { kind: 'stats', label: '+8 to every stat', icon: '🌟' };
  return { kind: 'cash', amt: cash, label: fmt(cash) + ' cash', icon: '💰' };
}
function grant(rw) {
  if (rw.kind === 'outfit') S.owned.outfit.push(rw.id);
  if (rw.kind === 'furn') S.owned.furn[rw.id] = (S.owned.furn[rw.id] || 0) + 1;
  if (rw.kind === 'bldg') S.owned.bldg[rw.id] = (S.owned.bldg[rw.id] || 0) + 1;
  if (rw.kind === 'decor') S.owned.decor.push(rw.id);
  if (rw.kind === 'energy') S.energy += 3;
  if (rw.kind === 'stats') Object.keys(S.stats).forEach(k => addStat(k, 8));
  if (rw.kind === 'cash') addMoney(rw.amt);
  log(`🏆 Trivia prize: ${rw.label}!`);
}
function quiz(title = '❓ Pop Quiz!', rewardOverride) {
  const q = pick(TRIVIA), answers = shuffle(q[1]);
  const rw = rewardOverride || pickReward();
  let timer = null, done = false;
  sfx('quiz');
  modal({
    title, cls: 'quiz',
    body: `<div class="prize"><span class="prize-ic">${rw.icon}</span><div><small>Answer right to win</small><b>${esc(rw.label)}</b>${rw.kind === 'bldg' ? '<small>an exclusive town building!</small>' : ''}</div></div>
      <div class="qcat">${q[2]}</div><p class="qtext">${esc(q[0])}</p>
      <div class="answers">${answers.map((a, i) => `<button class="ans" data-a="${esc(a)}"><b>${'ABCD'[i]}</b>${esc(a)}</button>`).join('')}</div>
      <div class="timer"><i></i></div><p class="qres"></p>`,
    buttons: [{ t: 'Close', cls: 'soft hidden qclose' }],
    onOpen: (el, close) => {
      const bar = el.querySelector('.timer i'); const T = 15000, t0 = Date.now();
      const finish = (ok, btn) => {
        if (done) return; done = true; clearInterval(timer);
        el.querySelectorAll('.ans').forEach(b => { b.disabled = true; if (b.dataset.a === q[1][0]) b.classList.add('right'); });
        const res = el.querySelector('.qres');
        if (ok) {
          S.trivia.right++; S.trivia.streak++; S.trivia.best = Math.max(S.trivia.best, S.trivia.streak);
          grant(rw); sfx('win'); confetti(100);
          res.innerHTML = `🎉 Correct! You won <b>${esc(rw.label)}</b>${S.trivia.streak > 1 ? ` · ${S.trivia.streak}🔥 streak` : ''}`;
          if (S.trivia.streak % 3 === 0) { const b = 500 * S.trivia.streak; addMoney(b); res.innerHTML += `<br>🔥 Streak bonus: +${fmt(b)}!`; }
        } else {
          S.trivia.wrong++; S.trivia.streak = 0; sfx('bad'); btn?.classList.add('wrong');
          res.innerHTML = btn ? `😅 Not quite! It was <b>${esc(q[1][0])}</b>.` : `⏰ Time's up! It was <b>${esc(q[1][0])}</b>.`;
        }
        el.querySelector('.qclose').classList.remove('hidden'); save(); renderHUD();
      };
      el.querySelectorAll('.ans').forEach(b => b.onclick = () => finish(b.dataset.a === q[1][0], b));
      timer = setInterval(() => { const p = 1 - (Date.now() - t0) / T; bar.style.width = Math.max(0, p * 100) + '%'; if (p <= 0) finish(false); }, 100);
    },
    onClose: () => { clearInterval(timer); scheduleQuiz(); },
  });
}
function arcade() {
  if (S.money < 20) { toast('💸 You need $20 to play!'); sfx('bad'); return; }
  addMoney(-20); const amt = rnd(4, 20) * 10;
  quiz('🕹️ Trivia Arcade', { kind: 'cash', amt, label: fmt(amt) + ' tickets cash-out', icon: '🎟️' });
}

/* ================= DEATH & LEGACY ================= */
function legacy() {
  const kid = S.kids.find(k => S.age - k.born >= 1);
  modal({
    title: '🕊️ A life well lived', cls: 'legacy',
    body: `<div class="bday-av ghost">${avatarSVG(me(), { w: 100 })}</div><p><b>${esc(S.name)} ${esc(S.fam)}</b> passed away peacefully at age ${S.age}.</p>
     <p class="muted">${S.friends.length} friends · ${S.kids.length} kids · ${S.trivia.right} trivia wins · net worth ${fmt(S.money)}</p>
     <p>${esc(S.townName)} lives on. Your town, home and closet pass to the next generation${kid ? `, along with ${fmt(Math.max(0, S.money))} to <b>${esc(kid.name)}</b>` : ', along with half your savings'}.</p>`,
    buttons: [{
      t: kid ? `Continue as ${esc(kid.name)} 👶➡️🧑` : 'Begin a new life 👶', cls: 'pink', fn: () => {
        const inherit = { town: S.town, home: S.home, owned: S.owned, trivia: S.trivia, gen: S.gen, daily: S.daily, day: S.day, money: kid ? Math.max(0, S.money) : Math.max(0, Math.round(S.money / 2)), townName: S.townName };
        if (kid) {
          const ns = newLife(kid.name, S.townName, kid.look, inherit);
          ns.fam = S.fam; ns.age = S.age - kid.born; ns.parents = { mom: S.name + ' ' + S.fam, dad: S.partner?.name || 'unknown' };
          ns.stats.smarts = rnd(30, 70); ns.log.unshift({ a: ns.age, t: `🕊️ Inherited ${S.townName} from ${S.name}.` });
          if (ns.age >= 18) ns.edu.offered = true;
          S = ns;
        } else { S = newLife(pick(FIRST), S.townName, { skin: pick(SKINS), hairC: pick(HAIR_COLORS), hair: pick(HAIR_STYLES), eyes: pick(EYE_COLORS) }, inherit); }
        save(); go('life'); confetti();
      }
    }],
  });
}

/* ================= TOWN ================= */
let townNPCs = [], townLoop = null, buildSel = null, buildMode = false, sparkle = null, sparkleTimer = 0;
function stopTownLoop() { clearInterval(townLoop); townLoop = null; }
function walkable(x, y) { const t = S.town[y * W + x]; return t && !t.b; }
function randWalk() { for (let i = 0; i < 50; i++) { const x = rnd(0, W - 1), y = rnd(0, H - 1); if (walkable(x, y)) return { x, y }; } return { x: 5, y: 3 }; }
function ensureNPCs() {
  if (townNPCs.length && townNPCs.age === S.age) return;
  townNPCs = [];
  const n = 5;
  for (let i = 0; i < n; i++) { const p = npc(S.age < 5 ? rnd(20, 40) : undefined); Object.assign(p, randWalk()); townNPCs.push(p); }
  S.friends.slice(0, 3).forEach(f => townNPCs.push(Object.assign(f, randWalk(), { friend: true })));
  (window.REAL_FRIENDS || []).slice(0, 3).forEach(f => townNPCs.push(Object.assign({ id: 'rf-' + f.user_id, real: f, name: f.name, look: f.avatar.look, outfit: f.avatar.outfit, ageOff: (f.avatar.age ?? S.age) - S.age, rel: 100, friend: true }, randWalk())));
  townNPCs.age = S.age;
}
const pctX = x => ((x + .5) / W * 100) + '%', pctY = y => ((y + .78) / H * 100) + '%';
function skyFor(h) {
  const k = [[0, '#1d1b4a', '#3b2f6b'], [5, '#3b2f6b', '#ff9a8b'], [7, '#8fd3ff', '#ffd6e8'], [12, '#7cc8ff', '#d8f0ff'], [17, '#ff9fb8', '#ffd59a'], [19, '#6a4c93', '#ff8fa3'], [21, '#26215a', '#4b3a7a'], [24, '#1d1b4a', '#3b2f6b']];
  for (let i = 0; i < k.length - 1; i++) if (h >= k[i][0] && h < k[i + 1][0]) return `linear-gradient(${k[i][1]}, ${k[i][2]})`;
  return `linear-gradient(${k[0][1]},${k[0][2]})`;
}
let SKYLINE = null;
function skylineHTML() {
  if (!SKYLINE) {
    SKYLINE = ''; let x = 0;
    while (x < 100) {
      const w = rnd(4, 9), h = rnd(25, 70); let win = '';
      for (let r = 0; r < h / 9 - 1; r++) for (let c = 0; c < Math.floor(w / 2.2); c++) if (Math.random() < .55) win += `<i style="left:${18 + c * 26}%;top:${10 + r * 13}%"></i>`;
      SKYLINE += `<div class="sk" style="left:${x}%;width:${w}%;height:${h}%;background:${pick(['#e8a7a0', '#d99a9f', '#f0b9a9', '#cf8f99'])}">${win}</div>`;
      x += w - rnd(0, 1);
    }
  }
  return SKYLINE;
}
function renderTown(v) {
  ensureNPCs();
  const ts = townStats(), h = Math.floor(S.clock / 60) % 24;
  const palette = Object.keys(BUILDINGS).filter(k => !BUILDINGS[k].core && (!BUILDINGS[k].rare || S.owned.bldg[k]));
  v.innerHTML = `
  <div class="town-head">
    <div><h2>🏙️ ${esc(S.townName)}</h2><small>Town level ${ts.level} · 🌸 charm ${ts.charm} · 💰 ${fmt(ts.income)}/yr from businesses</small></div>
    <div class="th-btns"><button class="btn ${buildMode ? 'pink' : ''}" id="buildBtn">${buildMode ? '✅ Done building' : '🔨 Build mode'}</button></div>
  </div>
  <div class="town-stage ${isNight() ? 'night' : ''} ${buildMode ? 'building' : ''} ${window.weatherClass?.() || ''}" id="tstage">
    <div class="sky" style="background:${skyFor(h)}"></div>${window.weatherHTML?.() || ''}
    <div class="stars"></div>
    <div class="skyline">${skylineHTML()}</div>
    <div class="plane-wrap"><div class="plane" id="plane">
      <div class="tiles">${S.town.map((t, i) => `<div class="tile ${t.t} ${t.b ? 'has' : ''}" data-i="${i}"></div>`).join('')}</div>
      <div class="ents" id="ents"></div>
    </div></div>
    <div class="town-hint">${buildMode ? (buildSel ? `Tap an empty tile to place <b>${BUILDINGS[buildSel].n}</b>` : 'Pick something to build below · tap a building to sell it') : 'Tap the ground to walk · tap buildings to visit · tap people to chat'}</div>
  </div>
  ${buildMode ? `<div class="build-bar">${palette.map(k => { const b = BUILDINGS[k], own = S.owned.bldg[k]; return `<button class="bitem ${buildSel === k ? 'sel' : ''} ${!own && S.money < b.cost ? 'poor' : ''}" data-k="${k}"><span class="bicon">${b.e}</span><b>${b.n}</b><small>${own ? `Owned ×${own}` : fmt(b.cost)}</small><em>${b.desc}</em></button>`; }).join('')}</div>` : ''}`;
  fitPlane(); drawEnts();
  $('#buildBtn').onclick = () => { buildMode = !buildMode; buildSel = null; renderView(); };
  v.querySelectorAll('.bitem').forEach(b => b.onclick = () => { buildSel = buildSel === b.dataset.k ? null : b.dataset.k; sfx('tap'); renderView(); });
  $('#plane').addEventListener('click', onTownClick);
  townLoop = setInterval(townTick, 2200);
}
function fitPlane() {
  const st = $('#tstage'); if (!st) return;
  const s = innerWidth < 760 ? st.clientWidth / 1180 : Math.min(1.1, st.clientWidth / 1000, st.clientHeight / 640);
  st.style.setProperty('--s', s.toFixed(3));
  if (innerWidth < 760) st.style.height = Math.round(st.clientWidth * 0.98 + 40) + 'px'; else st.style.height = '';
}
addEventListener('resize', fitPlane);
function entHTML() {
  let h = '';
  S.town.forEach((t, i) => {
    if (!t.b) return; const x = i % W, y = Math.floor(i / W), b = BUILDINGS[t.b];
    const wide = { ferris: 16, lamp: 3.6, bench: 7, flowerbed: 8.5, fountain: 10, tree: 10, park: 10.5 }[b.kind] || 11;
    h += `<div class="bill bld k-${b.kind}" data-i="${i}" style="left:${pctX(x)};top:${pctY(y)};width:${wide}%;z-index:${y * 10 + 2}" title="${b.n}">${buildingSVG(t.b)}<span class="bname">${b.n}</span></div>`;
  });
  townNPCs.forEach(n => h += `<div class="bill person npc" data-id="${n.id}" style="left:${pctX(n.x)};top:${pctY(n.y)};z-index:${n.y * 10 + 5}">${n.real ? '<span class="heart">📱</span>' : n.friend ? '<span class="heart">💗</span>' : ''}${avatarSVG(npcView(n), { w: 100 })}<span class="pname">${esc(n.name.split(' ')[0])}</span></div>`);
  h += `<div class="bill person player" id="player" style="left:${pctX(S.pos.x)};top:${pctY(S.pos.y)};z-index:${S.pos.y * 10 + 6}"><span class="you">YOU</span>${avatarSVG(me(), { w: 100 })}</div>`;
  if (sparkle) h += `<div class="bill sparkle-ent" id="sparkle" style="left:${pctX(sparkle.x)};top:${pctY(sparkle.y)};z-index:${sparkle.y * 10 + 7}">✨<small>?</small></div>`;
  return h;
}
function drawEnts() { const e = $('#ents'); if (e) e.innerHTML = entHTML(); }
function townTick() {
  if (!$('#ents')) return stopTownLoop();
  townNPCs.forEach(n => {
    if (Math.random() < .45) {
      const nx = clamp(n.x + rnd(-2, 2), 0, W - 1), ny = clamp(n.y + rnd(-1, 1), 0, H - 1);
      if (walkable(nx, ny)) {
        n.x = nx; n.y = ny; const el = document.querySelector(`.npc[data-id="${n.id}"]`);
        if (el) { el.style.left = pctX(nx); el.style.top = pctY(ny); el.style.zIndex = ny * 10 + 5; el.classList.add('walking'); setTimeout(() => el.classList.remove('walking'), 1500); }
      }
    }
  });
  sparkleTimer++;
  if (!sparkle && sparkleTimer > 12 && Math.random() < .25) { sparkle = randWalk(); sparkleTimer = 0; drawEnts(); }
}
function walkTo(x, y, then) {
  S.pos = { x, y }; const p = $('#player');
  if (p) { p.style.left = pctX(x); p.style.top = pctY(y); p.style.zIndex = y * 10 + 6; p.classList.add('walking'); setTimeout(() => { p.classList.remove('walking'); then?.(); }, 900); }
  else then?.();
  save();
}
function nearest(x, y) { let best = null, bd = 99; for (let yy = 0; yy < H; yy++) for (let xx = 0; xx < W; xx++) if (walkable(xx, yy)) { const d = Math.abs(xx - x) + Math.abs(yy - y + .4); if (d < bd) { bd = d; best = { x: xx, y: yy }; } } return best || S.pos; }
function onTownClick(e) {
  if (modalOpen) return;
  const sp = e.target.closest('#sparkle');
  if (sp) { sparkle = null; sp.remove(); quiz('✨ Mystery Sparkle!'); return; }
  const np = e.target.closest('.npc');
  if (np && !buildMode) { const n = townNPCs.find(z => z.id === np.dataset.id); if (n) { const t = nearest(n.x, n.y + 1); walkTo(t.x, t.y, () => n.real ? window.realFriendModal(n.real) : chatNPC(n)); } return; }
  const bd = e.target.closest('.bld') || e.target.closest('.tile.has');
  if (bd) {
    const i = +bd.dataset.i, b = BUILDINGS[S.town[i].b]; if (!b) return;
    if (buildMode) {
      if (b.core) { toast('🏛️ Core buildings can\'t be removed.'); return; }
      const val = b.rare ? 0 : Math.round(b.cost / 2);
      modal({ title: `Remove ${b.e} ${b.n}?`, body: b.rare ? '<p>It goes back to your build inventory.</p>' : `<p>Sell it for <b>${fmt(val)}</b>?</p>`, buttons: [{ t: 'Keep' }, { t: b.rare ? 'Pack it up' : 'Sell', cls: 'pink', fn: () => { if (b.rare) S.owned.bldg[S.town[i].b] = (S.owned.bldg[S.town[i].b] || 0) + 1; else addMoney(val); S.town[i].b = null; } }] });
      return;
    }
    const x = i % W, y = Math.floor(i / W), t = nearest(x, y + 1);
    bd.classList.add('poke'); setTimeout(() => bd.classList.remove('poke'), 400);
    walkTo(t.x, t.y, () => visit(S.town[i].b, bd));
    return;
  }
  const tile = e.target.closest('.tile');
  if (tile) {
    const i = +tile.dataset.i, x = i % W, y = Math.floor(i / W);
    if (buildMode && buildSel) {
      const b = BUILDINGS[buildSel];
      if (S.town[i].t === 'road') { toast('🚗 Can\'t build on the road!'); return; }
      if (S.town[i].b) return;
      if (S.owned.bldg[buildSel]) { S.owned.bldg[buildSel]--; if (!S.owned.bldg[buildSel]) delete S.owned.bldg[buildSel]; }
      else { if (S.money < b.cost) { toast('💸 Not enough money!'); sfx('bad'); return; } addMoney(-b.cost); }
      S.town[i].b = buildSel; sfx('win'); log(`🔨 Built a ${b.n} in ${S.townName}.`);
      floatText(e, `${b.e} Built!`, 'good');
      if (!S.owned.bldg[buildSel] && b.rare) buildSel = null;
      // move anyone standing there
      townNPCs.forEach(n => { if (n.x === x && n.y === y) Object.assign(n, randWalk()); });
      if (S.pos.x === x && S.pos.y === y) S.pos = nearest(x, y + 1);
      refresh(); return;
    }
    if (!S.town[i].b) walkTo(x, y);
  }
}
function visit(id, el) {
  const b = BUILDINGS[id];
  const simple = (title, text, fx, cost = 0, energy = true) => modal({
    title: `${b.e} ${b.n}`, body: `<p>${text}</p>`,
    buttons: [{ t: 'Leave', cls: 'soft' }, {
      t: title + (cost ? ` (${fmt(cost)})` : '') + (energy ? ' ⚡' : ''), cls: 'pink', fn: ev => {
        if (cost && S.money < cost) { toast('💸 Not enough money!'); sfx('bad'); return false; }
        if (energy && !useEnergy()) return false;
        if (cost) addMoney(-cost); const r = fx(ev); sfx('good'); toast(r); log(`${b.e} ${r}`);
      }
    }],
  });
  switch (b.act) {
    case 'home': return go('home');
    case 'boutique': return go('shop'), shopCat = 'fashion', renderView();
    case 'homestore': return (shopCat = 'furniture', go('shop'));
    case 'office': return go('career');
    case 'school': return S.age < 5 ? toast('🧸 You\'re too little for school yet!') : simple('Study', S.age < 18 ? 'Hit the books in the school library.' : 'Take a night class.', ev => { addStat('smarts', rnd(4, 8), ev); return 'You learned something new!'; }, S.age >= 18 ? 100 : 0);
    case 'park': return parkVisit();
    case 'cafe': return S.age < 3 ? toast('🍼 Babies don\'t drink coffee!') : mealModal(true);
    case 'bakery': return simple('Buy a treat', 'Fresh croissants and pink macarons!', ev => { addStat('happy', rnd(4, 7), ev); return 'Mmm, buttery!'; }, 8, false);
    case 'gym': return S.age < 8 ? toast('Too young for the gym!') : simple('Work out', 'Lift, run, sweat.', ev => { addStat('health', rnd(4, 8), ev); addStat('looks', rnd(1, 3)); return 'Gains!'; }, S.age >= 18 ? 30 : 0);
    case 'library': return simple('Read', 'Quiet, cozy and full of books.', ev => { addStat('smarts', rnd(4, 8), ev); return 'You read a fascinating book.'; });
    case 'cinema': return simple('Watch a movie', 'Now showing: a rom-com, a space epic, and a cartoon.', ev => { addStat('happy', rnd(6, 10), ev); return pick(['You cried at the ending.', 'Popcorn everywhere!', 'What a twist!']); }, 15, false);
    case 'arcade': return arcade();
    case 'hospital': return simple('Get a check-up', 'The doctor will see you now.', ev => { addStat('health', rnd(10, 20), ev); return 'Clean bill of health!'; }, S.age < 18 ? 0 : 300, false);
    case 'chapel': return S.partner?.status === 'engaged' ? wedding(true) : toast('💒 Get engaged first, then hold your wedding here for a discount!');
    case 'flowers': return simple('Buy a bouquet', 'Tulips, peonies, roses…', ev => { addStat('happy', 4, ev); if (S.partner) S.partner.rel = clamp(S.partner.rel + 8); return S.partner ? `${S.partner.name} loved the flowers!` : 'Your home smells lovely.'; }, 25, false);
    case 'ferris': return simple('Ride the wheel', 'See the whole town from the top!', ev => { addStat('happy', rnd(8, 12), ev); return 'What a view!'; }, 10, false);
    case 'castle': return simple('Hold court', 'Your very own castle. Royalty vibes.', ev => { addStat('happy', 10, ev); addStat('looks', 4); return 'You felt like royalty 👑'; }, 0);
    default: el?.classList.add('poke'); addStat('happy', S.used['b' + id] ? 0 : 1); S.used['b' + id] = 1; toast(`${b.e} ${pick(['So pretty!', 'You admire the view.', 'Picture-perfect.'])}`);
  }
}
function parkVisit() {
  const p = npc(S.age < 5 ? undefined : S.age);
  if (S.age < 3) { addStat('happy', 4); toast('🦆 You watched the ducks from your stroller!'); return; }
  modal({
    title: '🌳 The Park', body: `<div class="meet">${avatarSVG(npcView(p), { w: 90 })}<p>You spot <b>${esc(p.name)}</b> (${npcAge(p)}) feeding the pigeons.</p></div>`,
    buttons: [{ t: 'Just relax', cls: 'soft', fn: () => { addStat('happy', 3); toast('🌤️ A peaceful afternoon.'); } }, { t: '👋 Go say hi', cls: 'pink', fn: () => { setTimeout(() => chatNPC(p), 10); } }],
  });
}
function chatNPC(n) {
  const fr = S.friends.find(f => f.id === n.id);
  const canDate = !S.partner && S.age >= 16 && npcAge(n) >= 16 && Math.abs(n.ageOff) <= 8;
  const body = () => `<div class="meet">${avatarSVG(npcView(n), { w: 100 })}<div><p><b>${esc(n.name)}</b> · age ${npcAge(n)}</p>
    <div class="relbar"><i style="width:${n.rel}%"></i></div><small>${fr ? '💗 Friend' : n.rel >= 25 ? 'Almost friends!' : 'Acquaintance'} · ${n.rel}/100</small></div></div><p class="chat-line">${pick(['"Hey there!"', '"Nice outfit!"', '"Beautiful day, huh?"', '"Have we met?"', '"Did you hear about the new café?"'])}</p>`;
  const interact = (gain, msg, energy) => ev => {
    if (energy && !useEnergy()) return false;
    n.rel = clamp(n.rel + gain); floatText(ev, `+${gain} 💗`, 'good'); sfx('pop');
    if (n.rel >= 25 && !S.friends.find(f => f.id === n.id)) { n.friend = true; S.friends.push(n); log(`🤝 Became friends with ${n.name}.`); setTimeout(() => { toast(`🤝 You and ${esc(n.name.split(' ')[0])} are now friends!`); confetti(30); }, 100); }
    else toast(msg);
    addStat('happy', 2);
  };
  modal({
    title: fr ? '💗 Your friend' : '👋 Say hello', body: body(),
    buttons: [
      { t: '👋 Chat', fn: interact(rnd(6, 12), 'Nice chat!') },
      { t: '😂 Tell a joke', fn: interact(Math.random() < .7 ? rnd(8, 16) : 1, pick(['They laughed so hard!', 'Crickets…'])) },
      { t: '🎉 Hang out ⚡', cls: 'pink', fn: interact(rnd(15, 25), 'You had the best time!', true) },
      ...(canDate ? [{ t: '💘 Ask out', cls: 'pink', fn: () => { if (n.rel >= 30 || Math.random() < .3) { S.partner = { ...n, rel: 40, status: 'dating' }; S.friends = S.friends.filter(f => f.id !== n.id); log(`💘 Started dating ${n.name}.`); confetti(40); sfx('win'); toast(`💘 ${esc(n.name.split(' ')[0])} said yes!`); } else { sfx('bad'); toast('💔 They said "let\'s just be friends."'); addStat('happy', -3); } } }] : []),
      { t: 'Bye', cls: 'soft' },
    ],
  });
}

/* ================= HOME ================= */
let room = 'living', homeSel = null, homeEdit = false;
const ROOM_NAMES = { living: '🛋️ Living room', bedroom: '🛏️ Bedroom', kitchen: '🍳 Kitchen' };
const FURN_FX = { bed: ['Zzz… a perfect nap.', 'health', 2], sofa: ['You sank into the cushions.', 'happy', 2], tv: ['Binge-watched a show.', 'happy', 2], books: ['Read a few chapters.', 'smarts', 2], pc: ['Learned to code a little.', 'smarts', 3], console: ['New high score!', 'happy', 3], guitar: ['🎶 Strummed a tune.', 'happy', 3], piano: ['🎶 A golden melody!', 'happy', 5], dog: ['Woof! Belly rubs.', 'happy', 4], cat: ['Purrrr…', 'happy', 4], bunny: ['Boop the nose!', 'happy', 3], bath: ['Bubble bath!', 'looks', 2], mirror: ['Looking good!', 'looks', 1], fridge: ['A midnight snack.', 'happy', 1], cooking: ['You cooked something tasty.', 'health', 2], drum: ['BA-DUM-TSS!', 'happy', 3], fish: ['The fish are mesmerizing.', 'happy', 4], teddy: ['A big hug.', 'happy', 2], bike: ['A quick ride around the block!', 'health', 3], unicorn: ['✨ Magic! ✨', 'happy', 5], castle: ['Royal pretend play!', 'happy', 4], carousel: ['Wheee!', 'happy', 4] };
function renderHome(v) {
  const R = S.home[room];
  const inv = Object.entries(S.owned.furn).filter(([, c]) => c > 0);
  const occupied = new Set(R.items.map(i => i.x + ',' + i.y));
  const fam = [];
  if (S.partner?.status === 'married') fam.push({ ...npcView(S.partner), name: S.partner.name });
  S.kids.forEach(k => fam.push({ look: k.look, outfit: k.outfit, age: S.age - k.born, happy: 85, name: k.name }));
  const spots = []; for (let y = ROOM_H - 1; y >= 0; y--) for (let x = 0; x < ROOM_W; x++) if (!occupied.has(x + ',' + y)) spots.push({ x, y });
  const meSpot = spots.find(s => s.x >= 2) || spots[0] || { x: 2, y: 3 };
  const famSpots = spots.filter(s => s !== meSpot).slice(0, fam.length);
  v.innerHTML = `
  <div class="home-head"><h2>🏠 Home sweet home</h2>
    <div class="room-tabs">${Object.keys(ROOM_NAMES).map(r => `<button class="chip ${r === room ? 'sel' : ''}" data-room="${r}">${ROOM_NAMES[r]}</button>`).join('')}</div>
    <button class="btn ${homeEdit ? 'pink' : ''}" id="editBtn">${homeEdit ? '✅ Done' : '✋ Rearrange'}</button></div>
  <div class="room-stage ${homeEdit || homeSel ? 'editing' : ''}">
    <div class="wall" style="background:${WALLS[R.wall].css}"><div class="window ${isNight() ? 'night' : ''}"></div><div class="skirting"></div></div>
    <div class="floor-wrap"><div class="floor" style="background:${FLOORS[R.floor].css}">
      <div class="ftiles">${Array.from({ length: ROOM_W * ROOM_H }, (_, i) => `<div class="ftile ${occupied.has((i % ROOM_W) + ',' + Math.floor(i / ROOM_W)) ? 'occ' : ''}" data-x="${i % ROOM_W}" data-y="${Math.floor(i / ROOM_W)}"></div>`).join('')}</div>
      <div class="fents">
        ${R.items.map((it, idx) => `<div class="bill furn" data-idx="${idx}" style="left:${(it.x + .5) / ROOM_W * 100}%;top:${(it.y + .85) / ROOM_H * 100}%;z-index:${it.y * 10 + 3}"><span>${FURNITURE[it.id].e}</span></div>`).join('')}
        <div class="bill person" style="left:${(meSpot.x + .5) / ROOM_W * 100}%;top:${(meSpot.y + .9) / ROOM_H * 100}%;z-index:${meSpot.y * 10 + 5}">${avatarSVG(me(), { w: 100 })}</div>
        ${fam.map((f, i) => famSpots[i] ? `<div class="bill person fam" style="left:${(famSpots[i].x + .5) / ROOM_W * 100}%;top:${(famSpots[i].y + .9) / ROOM_H * 100}%;z-index:${famSpots[i].y * 10 + 5}" title="${esc(f.name)}">${avatarSVG(f, { w: 100 })}</div>` : '').join('')}
      </div></div></div>
    <div class="room-hint">${homeSel ? `Tap an empty floor spot to place ${FURNITURE[homeSel].e} ${FURNITURE[homeSel].n}` : homeEdit ? 'Tap furniture to pick it up' : 'Tap furniture to use it'}</div>
  </div>
  <div class="home-tools">
    <div class="inv"><h3>📦 Inventory</h3><div class="inv-list">${inv.length ? inv.map(([k, c]) => `<button class="inv-item ${homeSel === k ? 'sel' : ''}" data-k="${k}"><span>${FURNITURE[k].e}</span><small>${FURNITURE[k].n} ×${c}</small></button>`).join('') : '<p class="muted">Empty — buy furniture in the Shop, or win rare pieces from trivia!</p>'}</div></div>
    <div class="decor"><h3>🎨 Walls</h3><div class="sw-list">${S.owned.decor.filter(d => WALLS[d]).map(d => `<button class="dsw ${R.wall === d ? 'sel' : ''}" data-wall="${d}" style="background:${WALLS[d].css}" title="${WALLS[d].n}"></button>`).join('')}</div>
      <h3>🪵 Floors</h3><div class="sw-list">${S.owned.decor.filter(d => FLOORS[d]).map(d => `<button class="dsw ${R.floor === d ? 'sel' : ''}" data-floor="${d}" style="background:${FLOORS[d].css}" title="${FLOORS[d].n}"></button>`).join('')}</div></div>
  </div>`;
  v.querySelectorAll('[data-room]').forEach(b => b.onclick = () => { room = b.dataset.room; homeSel = null; sfx('tap'); renderView(); });
  $('#editBtn').onclick = () => { homeEdit = !homeEdit; homeSel = null; renderView(); };
  v.querySelectorAll('.inv-item').forEach(b => b.onclick = () => { homeSel = homeSel === b.dataset.k ? null : b.dataset.k; sfx('tap'); renderView(); });
  v.querySelectorAll('[data-wall]').forEach(b => b.onclick = () => { R.wall = b.dataset.wall; refresh(); });
  v.querySelectorAll('[data-floor]').forEach(b => b.onclick = () => { R.floor = b.dataset.floor; refresh(); });
  v.querySelectorAll('.ftile').forEach(t => t.onclick = ev => {
    if (!homeSel) return; const x = +t.dataset.x, y = +t.dataset.y;
    if (R.items.some(i => i.x === x && i.y === y)) return;
    R.items.push({ id: homeSel, x, y }); S.owned.furn[homeSel]--; if (!S.owned.furn[homeSel]) { delete S.owned.furn[homeSel]; homeSel = null; }
    sfx('pop'); floatText(ev, '✨', 'good'); refresh();
  });
  v.querySelectorAll('.furn').forEach(f => f.onclick = ev => {
    const idx = +f.dataset.idx, it = R.items[idx];
    if (homeEdit) { R.items.splice(idx, 1); S.owned.furn[it.id] = (S.owned.furn[it.id] || 0) + 1; sfx('tap'); refresh(); return; }
    f.classList.remove('boing'); void f.offsetWidth; f.classList.add('boing'); sfx('pop');
    const fx = FURN_FX[it.id];
    if (fx) {
      const key = 'f' + it.id; let txt = fx[0];
      if (!S.used[key]) { S.used[key] = 1; addStat(fx[1], fx[2], ev); save(); renderHUD(); } else txt += ' (no more bonus this year)';
      const bub = document.createElement('div'); bub.className = 'bubble'; bub.textContent = txt; f.appendChild(bub); setTimeout(() => bub.remove(), 1800);
    }
  });
}

/* ================= WARDROBE ================= */
let wSlot = 'top';
const SLOTS = { top: '👚 Tops & dresses', bottom: '👖 Bottoms', shoes: '👟 Shoes', hat: '🎀 Hats', acc: '🕶️ Extras', hair: '💇 Salon' };
function renderWardrobe(v) {
  if (S.age < 2) { v.innerHTML = `<div class="card center-card"><div class="bob">${avatarSVG(me(), { w: 160 })}</div><h2>Babies wear onesies! 👶</h2><p class="muted">Age up a couple of times and you can start dressing yourself. Your closet already has a few things waiting.</p></div>`; return; }
  const owned = S.owned.outfit.filter(k => OUTFITS[k]?.slot === wSlot);
  let grid = '';
  if (wSlot === 'hair') {
    grid = `<h4>Style</h4><div class="chips">${HAIR_STYLES.map(h => `<button class="chip ${S.look.hair === h ? 'sel' : ''}" data-hair="${h}">${h}</button>`).join('')}</div>
      <h4>Color ${S.age >= 65 ? '<small>(silver fox era — dye shows on others!)</small>' : ''}</h4><div class="swatches">${HAIR_COLORS.map(c => `<button class="sw ${S.look.hairC === c ? 'sel' : ''}" data-hc="${c}" style="background:${c}"></button>`).join('')}</div>`;
  } else {
    const items = (wSlot === 'hat' || wSlot === 'acc') ? [null, ...owned] : owned;
    grid = `<div class="ward-grid">${items.map(k => {
      const on = S.outfit[wSlot] === k;
      const prev = { ...S.outfit, [wSlot]: k };
      return `<button class="wcard ${on ? 'on' : ''} ${k && OUTFITS[k].rare ? 'rare' : ''}" data-k="${k ?? ''}">${avatarSVG({ look: S.look, outfit: prev, age: Math.max(S.age, 13), happy: 80 }, { w: 80 })}<small>${k ? OUTFITS[k].n : 'None'}</small></button>`;
    }).join('')}</div>`;
  }
  v.innerHTML = `<div class="ward">
    <div class="card ward-left"><div class="mirror"><div class="bob">${avatarSVG(me(), { w: 220 })}</div></div><div class="pbtns center"><button class="btn soft" id="randFit">🎲 Surprise me</button><button class="btn pink" id="photoBtn">📸 Photo booth</button></div></div>
    <div class="card ward-right"><div class="slot-tabs">${Object.entries(SLOTS).map(([k, n]) => `<button class="chip ${wSlot === k ? 'sel' : ''}" data-slot="${k}">${n}</button>`).join('')}</div>${grid}
    <p class="muted small">Want more? Visit the 🛍️ Shop — and nail those ❓ trivia quizzes for ✨ exclusive pieces.</p></div></div>`;
  v.querySelectorAll('[data-slot]').forEach(b => b.onclick = () => { wSlot = b.dataset.slot; sfx('tap'); renderView(); });
  v.querySelectorAll('.wcard').forEach(b => b.onclick = () => { S.outfit[wSlot] = b.dataset.k || null; sfx('pop'); refresh(); });
  v.querySelectorAll('[data-hair]').forEach(b => b.onclick = () => { S.look.hair = b.dataset.hair; sfx('pop'); refresh(); });
  v.querySelectorAll('[data-hc]').forEach(b => b.onclick = () => { S.look.hairC = b.dataset.hc; sfx('pop'); refresh(); });
  $('#photoBtn').onclick = () => window.photoBooth?.();
  $('#randFit').onclick = () => { ['top', 'bottom', 'shoes', 'hat', 'acc'].forEach(sl => { const o = S.owned.outfit.filter(k => OUTFITS[k].slot === sl); if (sl === 'hat' || sl === 'acc') o.push(null); if (o.length) S.outfit[sl] = pick(o); }); sfx('good'); refresh(); };
}

/* ================= SHOP ================= */
let shopCat = 'fashion', tryOn = null;
function renderShop(v) {
  const cats = { fashion: '👗 Fashion', furniture: '🛋️ Furniture', decor: '🎨 Walls & floors' };
  let items = '';
  if (shopCat === 'fashion') {
    items = Object.entries(OUTFITS).filter(([, o]) => o.p > 0).map(([k, o]) => {
      const own = S.owned.outfit.includes(k);
      const prev = { ...S.outfit, [o.slot]: k };
      return `<div class="scard ${o.rare ? 'rare' : ''} ${tryOn === k ? 'sel' : ''}" data-try="${k}">${avatarSVG({ look: S.look, outfit: prev, age: Math.max(13, S.age), happy: 80 }, { w: 78 })}<b>${o.n}</b>
        ${own ? '<span class="owned">✓ Owned</span>' : o.rare ? '<span class="lock">🏆 Trivia prize</span>' : `<button class="btn buy" data-buy="o:${k}" ${S.money < o.p ? 'disabled' : ''}>${fmt(o.p)}</button>`}</div>`;
    }).join('');
  } else if (shopCat === 'furniture') {
    items = Object.entries(FURNITURE).map(([k, f]) => `<div class="scard furn-card ${f.rare ? 'rare' : ''}"><span class="fe">${f.e}</span><b>${f.n}</b>${S.owned.furn[k] ? `<small>Have ×${S.owned.furn[k]}</small>` : ''}
      ${f.rare ? '<span class="lock">🏆 Trivia prize</span>' : `<button class="btn buy" data-buy="f:${k}" ${S.money < f.p ? 'disabled' : ''}>${fmt(f.p)}</button>`}</div>`).join('');
  } else {
    const d = (obj, type) => Object.entries(obj).map(([k, w]) => `<div class="scard ${w.rare ? 'rare' : ''}"><div class="decor-sw ${type}" style="background:${w.css}"></div><b>${w.n}</b>
      ${S.owned.decor.includes(k) ? '<span class="owned">✓ Owned</span>' : w.rare ? '<span class="lock">🏆 Trivia prize</span>' : `<button class="btn buy" data-buy="d:${k}" ${S.money < w.p ? 'disabled' : ''}>${fmt(w.p)}</button>`}</div>`).join('');
    items = d(WALLS, 'wall') + d(FLOORS, 'floor');
  }
  const preview = tryOn ? { ...S.outfit, [OUTFITS[tryOn].slot]: tryOn } : S.outfit;
  v.innerHTML = `<div class="shop">
    <div class="card shop-left"><h3>🪞 Fitting room</h3><div class="mirror"><div class="bob">${avatarSVG({ look: S.look, outfit: preview, age: Math.max(S.age, 2), happy: 85 }, { w: 200 })}</div></div>
      <p class="muted small">${tryOn ? `Trying on: <b>${OUTFITS[tryOn].n}</b>` : 'Tap any outfit to try it on!'}</p><div class="wallet">💰 ${fmt(S.money)}</div></div>
    <div class="card shop-right"><div class="slot-tabs">${Object.entries(cats).map(([k, n]) => `<button class="chip ${shopCat === k ? 'sel' : ''}" data-cat="${k}">${n}</button>`).join('')}</div>
      <div class="shop-grid">${items}</div></div></div>`;
  v.querySelectorAll('[data-cat]').forEach(b => b.onclick = () => { shopCat = b.dataset.cat; sfx('tap'); renderView(); });
  v.querySelectorAll('[data-try]').forEach(c => c.onclick = e => { if (e.target.closest('.buy')) return; tryOn = c.dataset.try; sfx('tap'); renderView(); });
  v.querySelectorAll('[data-buy]').forEach(b => b.onclick = ev => {
    const [t, k] = b.dataset.buy.split(':');
    const price = t === 'o' ? OUTFITS[k].p : t === 'f' ? FURNITURE[k].p : (WALLS[k] || FLOORS[k]).p;
    if (S.money < price) return;
    addMoney(-price, ev); sfx('coin');
    if (t === 'o') { S.owned.outfit.push(k); if (S.age >= 2) S.outfit[OUTFITS[k].slot] = k; toast(`👗 Bought ${OUTFITS[k].n} — wearing it now!`); }
    if (t === 'f') { S.owned.furn[k] = (S.owned.furn[k] || 0) + 1; toast(`📦 ${FURNITURE[k].e} ${FURNITURE[k].n} added to your Home inventory.`); }
    if (t === 'd') { S.owned.decor.push(k); toast(`🎨 ${(WALLS[k] || FLOORS[k]).n} unlocked in Home!`); }
    log(`🛍️ Bought ${t === 'o' ? OUTFITS[k].n : t === 'f' ? FURNITURE[k].n : (WALLS[k] || FLOORS[k]).n}.`);
    refresh();
  });
}

/* ================= PEOPLE ================= */
function renderPeople(v) {
  const card = (p, sub, btns, rel) => `<div class="pcard">${avatarSVG(p, { w: 74 })}<div class="pinfo"><b>${esc(p.name)}</b><small>${sub}</small>${rel != null ? `<div class="relbar"><i style="width:${rel}%"></i></div>` : ''}<div class="pbtns">${btns}</div></div></div>`;
  let partner = '';
  if (S.partner) {
    const P = S.partner, st = P.status;
    partner = card({ ...npcView(P), name: P.name }, `${st === 'married' ? '💍 Spouse' : st === 'engaged' ? '💎 Fiancé(e)' : '💘 Dating'} · age ${npcAge(P)}`,
      `<button class="btn sm" data-p="date">🍝 Date night $100 ⚡</button>
       ${st === 'dating' ? '<button class="btn sm pink" data-p="propose">💍 Propose ($1,500 ring)</button>' : ''}
       ${st === 'engaged' ? `<button class="btn sm pink" data-p="wed">💒 Wedding ${townHas('chapel') ? '($2,000 at chapel)' : '($6,000)'}</button>` : ''}
       ${st === 'married' && S.age <= 48 ? '<button class="btn sm pink" data-p="baby">👶 Try for a baby ⚡</button>' : ''}
       <button class="btn sm soft" data-p="leave">💔 ${st === 'married' ? 'Divorce' : 'Break up'}</button>`, P.rel);
  }
  v.innerHTML = `<div class="people">
    <div class="card"><h3>👨‍👩‍👧 Family</h3>
      <div class="plist">
        ${S.age < 30 ? `<div class="pcard mini"><span class="pe">👩</span><div class="pinfo"><b>${esc(S.parents.mom)}</b><small>Mom</small></div></div><div class="pcard mini"><span class="pe">👨</span><div class="pinfo"><b>${esc(S.parents.dad)}</b><small>Dad</small></div></div>` : ''}
        ${partner}
        ${S.kids.map((k, i) => card({ look: k.look, outfit: k.outfit, age: S.age - k.born, happy: 85, name: k.name }, `Your kid · age ${S.age - k.born}`, `<button class="btn sm" data-kid="${i}">🤗 Play together ⚡</button>`)).join('')}
      </div>
      ${!S.partner && S.age >= 16 ? '<button class="btn pink" id="findDate">💘 Find a date</button>' : ''}
      ${!S.partner && S.age < 16 ? '<p class="muted small">Dating unlocks at 16.</p>' : ''}
    </div>
    <div class="card"><h3>🤝 Friends <small>${S.friends.length}</small></h3>
      <div class="plist">${S.friends.length ? S.friends.map((f, i) => card({ ...npcView(f), name: f.name }, `Friend · age ${npcAge(f)}`, `<button class="btn sm" data-f="hang:${i}">🎉 Hang out ⚡</button><button class="btn sm soft" data-f="gift:${i}">🎁 Gift $50</button>`, f.rel)).join('') : '<p class="muted">No friends yet! Walk around 🏙️ Town and tap people, or visit the 🌳 Park.</p>'}</div>
    </div>
    <div class="card real-card" id="realFriends"></div></div>`;
  window.renderRealFriends?.($('#realFriends'));
  v.querySelectorAll('[data-f]').forEach(b => b.onclick = ev => {
    const [a, i] = b.dataset.f.split(':'), f = S.friends[+i];
    if (a === 'hang') { if (!useEnergy()) return; f.rel = clamp(f.rel + rnd(12, 22)); addStat('happy', rnd(3, 6), ev); toast(`🎉 ${pick(['Karaoke night!', 'Mall trip!', 'Pizza & movies!', 'Beach day!'])} with ${esc(f.name.split(' ')[0])}`); }
    if (a === 'gift') { if (S.money < 50) return toast('💸 Not enough money!'); addMoney(-50, ev); f.rel = clamp(f.rel + 15); toast(`🎁 ${esc(f.name.split(' ')[0])} loved it!`); }
    sfx('pop'); refresh();
  });
  v.querySelectorAll('[data-kid]').forEach(b => b.onclick = ev => { if (!useEnergy()) return; addStat('happy', rnd(5, 9), ev); toast('🤗 Precious family time.'); refresh(); });
  $('#findDate') && ($('#findDate').onclick = findDate);
  v.querySelectorAll('[data-p]').forEach(b => b.onclick = ev => {
    const P = S.partner, a = b.dataset.p;
    if (a === 'date') { if (S.money < 100) return toast('💸 Not enough money!'); if (!useEnergy()) return; addMoney(-100, ev); P.rel = clamp(P.rel + rnd(10, 18)); addStat('happy', 5); toast(pick(['🍝 Candlelit dinner!', '🎡 Ferris wheel kiss!', '🎳 Bowling night!', '🌅 Sunset picnic!'])); }
    if (a === 'propose') {
      if (S.money < 1500) return toast('💸 You need $1,500 for a ring!');
      addMoney(-1500);
      if (P.rel >= 60 && Math.random() < .3 + P.rel / 120) { P.status = 'engaged'; log(`💍 Got engaged to ${P.name}!`); confetti(); sfx('win'); modal({ title: '💍 They said YES!', body: `<div class="meet">${avatarSVG(me(), { w: 90 })}<span style="font-size:40px">💞</span>${avatarSVG(npcView(P), { w: 90 })}</div><p>Plan the wedding from here or at the 💒 Chapel in town.</p>`, buttons: [{ t: 'Yay!' }] }); }
      else { P.rel = clamp(P.rel - 15); sfx('bad'); toast('😬 They said "not yet"… (ring refunded $750)'); addMoney(750); }
    }
    if (a === 'wed') wedding(townHas('chapel'));
    if (a === 'baby') {
      if (!useEnergy()) return;
      const chance = S.age < 40 ? .55 : .25;
      if (Math.random() < chance) { babyModal(); } else toast('🍼 Not this time… try again!');
    }
    if (a === 'leave') { modal({ title: 'Are you sure?', body: `<p>End things with ${esc(P.name)}?</p>`, buttons: [{ t: 'No' }, { t: 'Yes', cls: 'pink', fn: () => { log(`💔 Split from ${P.name}.`); S.partner = null; addStat('happy', -10); } }] }); }
    refresh();
  });
}
function findDate() {
  const cands = [npc(S.age), npc(S.age), npc(S.age)].map(c => (c.ageOff = clamp(c.ageOff, 16 - S.age, 99), c));
  modal({
    title: '💘 Who catches your eye?', body: `<div class="cands">${cands.map((c, i) => `<button class="cand" data-i="${i}">${avatarSVG(npcView(c), { w: 90 })}<b>${esc(c.name)}</b><small>age ${npcAge(c)}</small></button>`).join('')}</div>`,
    buttons: [{ t: 'Nobody', cls: 'soft' }],
    onOpen: (el, close) => el.querySelectorAll('.cand').forEach(b => b.onclick = () => {
      const c = cands[+b.dataset.i];
      if (Math.random() < .35 + S.stats.looks / 200) { S.partner = { ...c, rel: 35, status: 'dating' }; log(`💘 Started dating ${c.name}.`); confetti(40); sfx('win'); toast(`💘 ${esc(c.name.split(' ')[0])} said yes!`); }
      else { sfx('bad'); toast(`💔 ${esc(c.name.split(' ')[0])} wasn't interested.`); addStat('happy', -3); }
      close();
    }),
  });
}
function wedding(chapel) {
  const cost = chapel ? 2000 : 6000, P = S.partner;
  if (S.money < cost) return toast(`💸 The wedding costs ${fmt(cost)}!`);
  addMoney(-cost); P.status = 'married'; P.rel = clamp(P.rel + 20); addStat('happy', 15);
  log(`💒 Married ${P.name}!`); confetti(160); sfx('win');
  const myFit = { ...S.outfit, top: S.owned.outfit.includes('suit_white') ? 'suit_white' : S.outfit.top };
  modal({ title: '💒 Just married!', cls: 'wedding', body: `<div class="meet wed">${avatarSVG({ ...me(), outfit: myFit }, { w: 110 })}<span class="hearts">💕</span>${avatarSVG(npcView(P), { w: 110 })}</div><p>You and <b>${esc(P.name)}</b> tied the knot${chapel ? ' at the town chapel' : ''}! Your household gets +$8,000/yr and your spouse moves into your home.</p>`, buttons: [{ t: '🥂 Cheers!' }] });
}
function babyModal() {
  const look = { skin: pick([S.look.skin, S.partner.look.skin]), hairC: pick([S.look.hairC, S.partner.look.hairC]), hair: pick(HAIR_STYLES), eyes: pick([S.look.eyes, S.partner.look.eyes]) };
  const suggestion = pick(FIRST);
  modal({
    title: '👶 It\'s a baby!', body: `<div class="meet">${avatarSVG({ look, age: 0, happy: 90 }, { w: 100 })}</div><label class="lbl">Name your baby<input id="babyName" maxlength="14" value="${suggestion}"/></label>`,
    buttons: [{ t: 'Welcome home! 🍼', cls: 'pink', fn: () => { const n = ($('#babyName').value.trim() || suggestion); S.kids.push({ name: n, look, outfit: { ...STARTER_OUTFIT }, born: S.age }); log(`👶 Welcomed baby ${n}!`); addStat('happy', 15); confetti(); sfx('win'); } }],
  });
}

/* ================= CAREER ================= */
function meets(j) {
  const r = j.req, miss = [];
  if (S.age < j.minAge) miss.push(`age ${j.minAge}+`);
  if (j.maxAge && S.age > j.maxAge) miss.push(`age ≤ ${j.maxAge}`);
  ['smarts', 'health', 'looks', 'happy'].forEach(k => { if (r[k] && S.stats[k] < r[k]) miss.push(`${STAT_ICON[k]} ${r[k]}`); });
  if (r.degree && !S.edu.degree) miss.push('🎓 degree');
  if (r.med && !S.edu.med) miss.push('🩺 med school');
  if (j.bldg && !townHas(j.bldg)) miss.push(`build a ${BUILDINGS[j.bldg].n} ${BUILDINGS[j.bldg].e}`);
  return miss;
}
function renderCareer(v) {
  const j = S.job && JOBS.find(x => x.id === S.job.id);
  const studying = S.edu.college || S.edu.medSchool;
  v.innerHTML = `<div class="career">
    <div class="card"><h3>🎓 Education</h3>
      ${S.age < 5 ? '<p class="muted">School starts at age 5.</p>' : ''}
      ${S.age >= 5 && S.age < 18 ? `<p>Current grade average: <b class="grade">${gradeOf()}</b></p><p class="muted small">Study (Life tab, School or Library) to raise 🧠 smarts.</p>` : ''}
      ${S.edu.college ? `<p>🎓 University · year ${S.edu.college}/4</p>` : ''}${S.edu.medSchool ? `<p>🩺 Medical school · year ${S.edu.medSchool}/4</p>` : ''}
      <p>${S.edu.degree ? '✅ University degree' : '❌ No degree yet'}${S.edu.med ? ' · ✅ MD' : ''}</p>
      ${S.age >= 18 && !S.edu.degree && !S.edu.college ? '<button class="btn pink" id="uniBtn">🎓 Enroll in university ($8k/yr × 4)</button>' : ''}
      ${S.edu.degree && !S.edu.med && !S.edu.medSchool && S.age >= 21 ? `<button class="btn" id="medBtn" ${S.stats.smarts < 75 ? 'disabled' : ''}>🩺 Med school ($15k/yr × 4) ${S.stats.smarts < 75 ? '· needs 🧠75' : ''}</button>` : ''}
    </div>
    <div class="card"><h3>💼 Current job</h3>
      ${j ? `<div class="job-now"><span class="je">${j.e}</span><div><b>${jobTitle()}</b><small>${fmt(S.job.salary)}/yr · ${S.job.years} yr${S.job.years === 1 ? '' : 's'}</small>
        <div class="perf"><span>Performance</span><div class="relbar"><i style="width:${S.job.perf}%"></i></div></div></div></div>
        <div class="pbtns"><button class="btn pink" id="workBtn">💪 Work hard ⚡</button><button class="btn" id="raiseBtn">💸 Ask for a raise</button><button class="btn soft" id="quitBtn">🚪 Quit</button></div>`
      : `<p class="muted">${S.retired ? '🏖️ You\'re retired. Enjoy it!' : S.age < 10 ? 'Too young to work — enjoy being a kid!' : 'Unemployed. Pick something below!'}</p>`}
      ${S.age >= 60 && !S.retired ? '<button class="btn soft" id="retireBtn">🏖️ Retire</button>' : ''}
    </div>
    <div class="card jobs-card"><h3>📋 Job board ${studying ? '<small>(students can only take part-time gigs)</small>' : ''}</h3>
      <div class="jobs">${JOBS.map(jb => { const miss = meets(jb); const blocked = studying && !jb.part; return `<div class="jcard ${miss.length || blocked ? 'locked' : ''}"><span class="je">${jb.e}</span><div><b>${jb.n}</b><small>${fmt(jb.pay)}/yr${jb.part ? ' · part-time' : ''}${jb.luck ? ' · competitive!' : ''}</small>${miss.length ? `<em>Needs: ${miss.join(', ')}</em>` : ''}</div>
        <button class="btn sm ${miss.length || blocked ? '' : 'pink'}" data-apply="${jb.id}" ${miss.length || blocked || S.job?.id === jb.id ? 'disabled' : ''}>${S.job?.id === jb.id ? 'Current' : 'Apply'}</button></div>`; }).join('')}</div>
    </div></div>`;
  $('#uniBtn') && ($('#uniBtn').onclick = () => { S.edu.college = 1; if (S.job && !JOBS.find(x => x.id === S.job.id).part) { S.job = null; toast('You left your job to study full time.'); } log('🎓 Enrolled in university.'); sfx('good'); refresh(); });
  $('#medBtn') && ($('#medBtn').onclick = () => { S.edu.medSchool = 1; S.job = null; log('🩺 Started medical school.'); sfx('good'); refresh(); });
  $('#workBtn') && ($('#workBtn').onclick = ev => { if (!useEnergy()) return; S.job.perf = clamp(S.job.perf + rnd(12, 22)); addStat('happy', -1); floatText(ev, '+📈', 'good'); sfx('pop'); toast('💪 Your boss noticed!'); refresh(); });
  $('#raiseBtn') && ($('#raiseBtn').onclick = () => { if (S.used.raise) return toast('You already asked this year!'); S.used.raise = 1; if (S.job.perf >= 60 && Math.random() < .6) { const d = Math.round(S.job.salary * .08); S.job.salary += d; sfx('win'); toast(`🎉 Raise approved! +${fmt(d)}/yr`); } else { sfx('bad'); toast('😬 "Maybe next year."'); S.job.perf = clamp(S.job.perf - 5); } refresh(); });
  $('#quitBtn') && ($('#quitBtn').onclick = () => modal({ title: 'Quit your job?', buttons: [{ t: 'Stay' }, { t: 'Quit', cls: 'pink', fn: () => { log(`🚪 Quit job as ${jobTitle()}.`); S.job = null; } }] }));
  $('#retireBtn') && ($('#retireBtn').onclick = () => { S.pension = S.job ? Math.round(S.job.salary * .2) : 9000; S.job = null; S.retired = true; log('🏖️ Retired!'); confetti(); refresh(); });
  v.querySelectorAll('[data-apply]').forEach(b => b.onclick = () => {
    const jb = JOBS.find(x => x.id === b.dataset.apply);
    const ok = Math.random() < (jb.luck || .8);
    if (ok) { S.job = { id: jb.id, salary: jb.pay, perf: 50, years: 0, lvl: jb.part ? 1 : 0 }; S.retired = false; log(`💼 Hired as ${jb.n}!`); sfx('win'); confetti(50); modal({ title: `🎉 You're hired!`, body: `<p style="font-size:60px;text-align:center;margin:0">${jb.e}</p><p>Welcome aboard, ${jb.n}! Salary: <b>${fmt(jb.pay)}/yr</b>. Work hard to get promoted.</p>`, buttons: [{ t: 'Let\'s go!' }] }); }
    else { sfx('bad'); toast(`📭 ${jb.n}: "We went with another candidate."`); }
    refresh();
  });
}

/* ================= GAME LOOP ================= */
setInterval(() => {
  if (!S || !$('#game').classList.contains('active')) return;
  const wasNight = isNight();
  S.clock = (S.clock + 5) % 1440;
  if (S.clock === 0) { S.day = (S.day || 0) + 1; window.onNewDay?.(); }
  const c = $('#clock'); if (c) c.textContent = clockStr();
  if (wasNight !== isNight()) { renderHUD(); if (tab === 'town' || tab === 'life' || tab === 'home') renderView(); }
  else if (tab === 'town' && S.clock % 60 === 0) { const sky = $('.sky'); if (sky) sky.style.background = skyFor(Math.floor(S.clock / 60)); }
  if (!modalOpen && S.age >= 4 && Date.now() > nextQuizAt && document.visibilityState === 'visible') { quiz(pick(['❓ Pop Quiz!', '⚡ Lightning Trivia!', '🎁 Bonus Question!'])); nextQuizAt = Infinity; }
}, 1000);
addEventListener('beforeunload', () => { saveLocal(); if (CLOUD && USER && S) { cloudDirty = true; flushCloud(); } });
document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden' && USER && S) { saveLocal(); cloudDirty = true; flushCloud(); } });

/* auto-login */
if (CLOUD) {
  sb.auth.onAuthStateChange((event, session) => {
    if (event === 'PASSWORD_RECOVERY') {
      setTimeout(() => modal({
        title: '🔑 Choose a new password', body: '<label class="lbl">New password<input id="newPw" type="password" minlength="6"/></label>',
        buttons: [{ t: 'Save password', cls: 'pink', fn: () => {
          const pw = $('#newPw').value; if (pw.length < 6) { toast('At least 6 characters!'); return false; }
          sb.auth.updateUser({ password: pw }).then(({ error }) => toast(error ? error.message : '✅ Password updated!'));
        } }],
      }), 0);
    }
    if (session?.user && !USER && (event === 'SIGNED_IN' || event === 'INITIAL_SESSION')) setTimeout(() => startSession(session.user.id), 0);
  });
} else {
  addEventListener('DOMContentLoaded', () => { const sess = localStorage.getItem(SESSION_KEY); if (sess && users()[sess]) startSession(sess); });
}
