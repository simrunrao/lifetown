/* ================= EXTRAS: daily gifts · bucket list · seasons & weather · photo booth ================= */

/* ---------- Daily gift streak ---------- */
const DAILY = [
  { e: '💰', n: 'Coins', give: m => cashGift(100 * m) },
  { e: '💰', n: 'More coins', give: m => cashGift(200 * m) },
  { e: '⚡', n: '+2 energy', give: () => { S.energy += 2; return '+2 ⚡ energy'; } },
  { e: '💰', n: 'Coin pile', give: m => cashGift(400 * m) },
  { e: '👗', n: 'Surprise outfit', give: () => { const k = pick(Object.keys(OUTFITS).filter(k => !OUTFITS[k].rare && !S.owned.outfit.includes(k))); if (!k) return cashGift(500); S.owned.outfit.push(k); return `👗 ${OUTFITS[k].n}`; } },
  { e: '🌟', n: '+5 all stats', give: () => { Object.keys(S.stats).forEach(k => addStat(k, 5)); return '+5 to every stat'; } },
  { e: '🎁', n: 'Mystery prize', give: () => { const rw = pickReward(); grant(rw); return `${rw.icon} ${rw.label}`; } },
];
function cashGift(n) { addMoney(n); return fmt(n); }
const localDay = (d = new Date()) => d.toLocaleDateString('en-CA');
function dailyCheck() {
  const today = localDay(), y = new Date(); y.setDate(y.getDate() - 1);
  if (S.daily.last === today) return;
  const streak = S.daily.last === localDay(y) ? S.daily.streak + 1 : 1;
  const idx = (streak - 1) % 7, mult = S.age >= 18 ? 5 : 1;
  modal({
    title: '🎁 Daily gift!', cls: 'daily',
    body: `<p class="muted">Come back every day — day 7 is a mystery prize. ${streak > 1 ? `You're on a <b>${streak}-day</b> streak 🔥` : ''}</p>
      <div class="daily-row">${DAILY.map((d, i) => `<div class="dtile ${i < idx ? 'done' : i === idx ? 'today' : ''}"><small>Day ${i + 1}</small><i>${i < idx ? '✅' : d.e}</i><span>${d.n}</span></div>`).join('')}</div>`,
    buttons: [{ t: 'Claim! ✨', cls: 'pink', fn: ev => { const got = DAILY[idx].give(mult); S.daily = { last: today, streak }; confetti(50); sfx('win'); toast(`🎁 Daily gift: ${got}`); log(`🎁 Daily gift: ${got}`); } }],
  });
}

/* ---------- Bucket list ---------- */
const GOALS = [
  { id: 'steps', e: '👣', n: 'Take your first steps', test: () => S.age >= 1 },
  { id: 'school', e: '🎒', n: 'Start school', test: () => S.age >= 5 },
  { id: 'friends3', e: '🤝', n: 'Make 3 friends', test: () => S.friends.length >= 3 },
  { id: 'straightA', e: '💯', n: 'Get an A+ average in school', test: () => S.age >= 5 && S.age < 18 && S.stats.smarts >= 85 },
  { id: 'job', e: '💼', n: 'Land your first job', test: () => !!S.job },
  { id: 'degree', e: '🎓', n: 'Graduate university', test: () => S.edu.degree },
  { id: 'promo', e: '📈', n: 'Get promoted to Lead', test: () => (S.job?.lvl || 0) >= 3 },
  { id: 'love', e: '💘', n: 'Fall in love', test: () => !!S.partner },
  { id: 'married', e: '💒', n: 'Get married', test: () => S.partner?.status === 'married' },
  { id: 'parent', e: '👶', n: 'Become a parent', test: () => S.kids.length > 0 },
  { id: 'pet', e: '🐾', n: 'Adopt a pet', test: () => ['dog', 'cat', 'bunny'].some(k => S.owned.furn[k] || Object.values(S.home).some(r => r.items.some(i => i.id === k))) },
  { id: 'travel', e: '✈️', n: 'Go on a vacation', test: () => S.flags.vacation },
  { id: 'fashion', e: '👗', n: 'Own 20 clothing items', test: () => S.owned.outfit.length >= 20 },
  { id: 'rare', e: '✨', n: 'Wear a trivia-exclusive item', test: () => Object.values(S.outfit).some(k => k && OUTFITS[k]?.rare) },
  { id: 'quiz10', e: '🧠', n: 'Answer 10 trivia questions right', test: () => S.trivia.right >= 10 },
  { id: 'streak5', e: '🔥', n: 'Hit a 5-question trivia streak', test: () => S.trivia.best >= 5 },
  { id: 'builder', e: '🔨', n: 'Build 10 things in town', test: () => S.town.filter(t => t.b && !BUILDINGS[t.b].core).length >= 10 },
  { id: 'mayor', e: '🏙️', n: 'Reach town level 5', test: () => townStats().level >= 5 },
  { id: 'rich', e: '💰', n: 'Save up $100,000', test: () => S.money >= 100000 },
  { id: 'daily7', e: '📅', n: 'Keep a 7-day daily gift streak', test: () => S.daily.streak >= 7 },
  { id: 'real', e: '📱', n: 'Add a real-life friend', test: () => S.flags.realfriend },
  { id: 'gift', e: '💌', n: 'Send a gift to a real friend', test: () => S.flags.sentgift },
  { id: 'photo', e: '📸', n: 'Take a photo booth picture', test: () => S.flags.photo },
  { id: 'old', e: '🎂', n: 'Live to 90', test: () => S.age >= 90 },
];
function goalReward() { return S.age < 13 ? 100 : S.age < 18 ? 400 : 2500; }
function checkGoals() {
  if (!S) return;
  for (const gl of GOALS) {
    if (S.goals[gl.id] != null) continue;
    let ok = false; try { ok = !!gl.test(); } catch (e) { }
    if (!ok) continue;
    S.goals[gl.id] = S.age; const r = goalReward(); S.money += r;
    log(`⭐ Bucket list: ${gl.n}! (+${fmt(r)})`);
    setTimeout(() => { toast(`⭐ <b>Bucket list:</b> ${gl.e} ${gl.n} · +${fmt(r)}`); sfx('win'); confetti(40); }, 300);
  }
}
function renderGoals(v) {
  const done = GOALS.filter(g => S.goals[g.id] != null).length;
  v.innerHTML = `<div class="card goals-card"><div class="goals-head"><div><h2>⭐ ${esc(S.name)}'s bucket list</h2><p class="muted">Tick things off to earn stickers and cash (${fmt(goalReward())} each at your age).</p></div>
    <div class="goal-meter"><b>${done}/${GOALS.length}</b><div class="relbar"><i style="width:${done / GOALS.length * 100}%"></i></div></div></div>
    <div class="goal-grid">${GOALS.map(g => { const at = S.goals[g.id]; return `<div class="goal ${at != null ? 'got' : ''}"><span class="sticker">${g.e}</span><b>${g.n}</b><small>${at != null ? `✅ Done at age ${at}` : 'Not yet'}</small></div>`; }).join('')}</div></div>`;
}

/* ---------- Seasons & weather ---------- */
const SEASONS = [{ id: 'spring', e: '🌸', n: 'Spring' }, { id: 'summer', e: '☀️', n: 'Summer' }, { id: 'fall', e: '🍂', n: 'Fall' }, { id: 'winter', e: '❄️', n: 'Winter' }];
const seasonOf = d => SEASONS[Math.floor((d || 0) / 2) % 4];
function weatherOf(d) {
  const s = seasonOf(d).id, r = ((d * 9301 + 49297) % 233280) / 233280; // stable per day
  if (s === 'spring') return r < .5 ? 'petals' : r < .7 ? 'rain' : 'clear';
  if (s === 'summer') return r < .75 ? 'clear' : 'rain';
  if (s === 'fall') return r < .6 ? 'leaves' : r < .8 ? 'rain' : 'clear';
  return r < .7 ? 'snow' : 'clear';
}
const WEATHER_NAME = { petals: 'cherry petals', rain: 'rain', clear: 'clear skies', leaves: 'falling leaves', snow: 'snow' };
function seasonInfo() { if (!S) return {}; const s = seasonOf(S.day), w = weatherOf(S.day); return { e: s.e, title: `${s.n} · ${WEATHER_NAME[w]}` }; }
function weatherClass() { return `season-${seasonOf(S.day).id} weather-${weatherOf(S.day)}`; }
function weatherHTML() {
  const w = weatherOf(S.day); if (w === 'clear') return '';
  const n = w === 'rain' ? 60 : 34, sym = { petals: '🌸', leaves: '🍂', snow: '' }[w] ?? '';
  let h = '<div class="weather">';
  for (let i = 0; i < n; i++) h += `<i style="left:${Math.random() * 100}%;animation-delay:-${(Math.random() * 6).toFixed(2)}s;animation-duration:${(w === 'rain' ? .7 + Math.random() * .4 : 5 + Math.random() * 5).toFixed(2)}s">${sym}</i>`;
  return h + '</div>';
}
function onNewDay() {
  const prev = seasonOf(S.day - 1), now = seasonOf(S.day), w = weatherOf(S.day);
  if (prev.id !== now.id) toast(`${now.e} <b>${now.n}</b> has arrived in ${esc(S.townName)}!`);
  else toast(`📅 A new day · ${WEATHER_NAME[w]}`);
  if (w === 'rain') addStat('happy', -1); if (w === 'petals' || w === 'snow') addStat('happy', 1);
  renderHUD(); if (tab === 'town') renderView(); save();
}

/* ---------- Photo booth ---------- */
const BACKDROPS = [
  { id: 'park', n: '🌸 Cherry park', svg: `<rect width="240" height="300" fill="#bfe6ff"/><rect y="200" width="240" height="100" fill="#9fdc8f"/><rect y="200" width="240" height="6" fill="#7cc576"/>${[[30, 120], [200, 110]].map(([x, y]) => `<rect x="${x - 4}" y="${y + 20}" width="8" height="70" fill="#8a5a3b"/><rect x="${x - 30}" y="${y - 20}" width="60" height="44" fill="#ffb3cf"/><rect x="${x - 22}" y="${y - 34}" width="44" height="16" fill="#ffc7dd"/>`).join('')}<rect x="20" y="40" width="40" height="12" fill="#fff"/><rect x="28" y="32" width="24" height="10" fill="#fff"/><rect x="160" y="60" width="50" height="12" fill="#fff"/>` },
  { id: 'night', n: '🌙 Starry night', svg: `<rect width="240" height="300" fill="#2d2563"/><rect y="150" width="240" height="150" fill="#3b2f6b"/>${Array.from({ length: 30 }, (_, i) => `<rect x="${(i * 53) % 240}" y="${(i * 37) % 150}" width="3" height="3" fill="#fff6c9"/>`).join('')}<rect x="176" y="30" width="28" height="28" fill="#fff6c9"/><rect x="186" y="30" width="18" height="18" fill="#2d2563"/><rect y="230" width="240" height="70" fill="#4b3a7a"/>` },
  { id: 'room', n: '🛏️ Cozy room', svg: `<rect width="240" height="300" fill="#ffd9e6"/>${Array.from({ length: 12 }, (_, i) => `<rect x="${i * 20}" width="10" height="200" fill="#ffc6da"/>`).join('')}<rect y="200" width="240" height="100" fill="#d9a46a"/>${Array.from({ length: 6 }, (_, i) => `<rect x="${i * 40}" y="200" width="2" height="100" fill="#c98f55"/>`).join('')}<rect x="80" y="40" width="80" height="60" fill="#9fdcff" stroke="#fff" stroke-width="6"/><rect x="117" y="40" width="6" height="60" fill="#fff"/>` },
  { id: 'gold', n: '✨ Red carpet', svg: `<rect width="240" height="300" fill="#2b1d26"/>${Array.from({ length: 24 }, (_, i) => `<rect x="${(i * 41) % 240}" y="${(i * 67) % 200}" width="4" height="4" fill="#f5c84c"/>`).join('')}<rect x="60" y="200" width="120" height="100" fill="#c0392b"/><rect x="0" y="0" width="240" height="14" fill="#f5c84c"/>` },
];
let photoBg = 'park';
function photoSVG(caption) {
  const bd = BACKDROPS.find(b => b.id === photoBg);
  const av = avatarSVG(me(), { w: 140 }).replace('<svg ', '<svg x="50" y="60" height="236" ');
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 340" width="480" height="680" shape-rendering="crispEdges">
    <rect width="240" height="340" fill="#fff"/><g transform="translate(12 12)"><svg width="216" height="270" viewBox="0 0 240 300" preserveAspectRatio="xMidYMid slice">${bd.svg}${av}</svg></g>
    <text x="120" y="306" text-anchor="middle" font-family="Courier New, monospace" font-weight="bold" font-size="13" fill="#4a2f3f">${esc(caption)}</text>
    <text x="120" y="326" text-anchor="middle" font-family="Courier New, monospace" font-size="9" fill="#c07a99">LIFETOWN · ${esc(S.townName.toUpperCase())}</text></svg>`;
}
function photoBooth() {
  if (S.age < 1) return toast('📸 Too wiggly for photos yet — age up first!');
  let caption = `${S.name}, age ${S.age}`;
  modal({
    title: '📸 Photo booth', cls: 'photo',
    body: `<div class="photo-wrap" id="photoPrev">${photoSVG(caption)}</div>
      <div class="chips center">${BACKDROPS.map(b => `<button class="chip ${b.id === photoBg ? 'sel' : ''}" data-bg="${b.id}">${b.n}</button>`).join('')}</div>
      <label class="lbl">Caption<input id="photoCap" maxlength="28" value="${esc(caption)}"/></label>`,
    buttons: [{ t: 'Close', cls: 'soft' }, { t: '⬇️ Save photo', cls: 'pink', fn: () => { downloadPhoto(caption); return false; } }],
    onOpen: el => {
      const upd = () => { el.querySelector('#photoPrev').innerHTML = photoSVG(caption); };
      el.querySelectorAll('[data-bg]').forEach(b => b.onclick = () => { photoBg = b.dataset.bg; el.querySelectorAll('[data-bg]').forEach(x => x.classList.toggle('sel', x === b)); sfx('tap'); upd(); });
      el.querySelector('#photoCap').oninput = e => { caption = e.target.value; upd(); };
    },
  });
}
function downloadPhoto(caption) {
  const img = new Image();
  img.onload = () => {
    const c = document.createElement('canvas'); c.width = 960; c.height = 1360;
    const x = c.getContext('2d'); x.imageSmoothingEnabled = false; x.drawImage(img, 0, 0, 960, 1360);
    c.toBlob(async blob => {
      const file = new File([blob], 'lifetown-photo.png', { type: 'image/png' });
      if (navigator.canShare?.({ files: [file] }) && /Mobi|Android|iPhone/i.test(navigator.userAgent)) { try { await navigator.share({ files: [file], title: 'My Lifetown photo' }); } catch (e) { } }
      else { const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = 'lifetown-photo.png'; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 2000); }
      S.flags.photo = 1; sfx('coin'); toast('📸 Photo saved!'); checkGoals(); save();
    }, 'image/png');
  };
  img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(photoSVG(caption));
}

/* ---------- enter-game hook ---------- */
window.onEnterGame = () => {
  setTimeout(() => { if (S) { dailyCheck(); checkGoals(); } }, 600);
  window.socialInit?.();
  window.musicInit?.();
};
