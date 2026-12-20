/* ================= MONEY: housing · build a house · investing · landlord · moving cities ================= */

/* ---------- cities ---------- */
const CITIES = {
  home: { n: 'Hometown', country: 'Home', flag: '🏡', e: '🏡', cost: 1, pay: 1, d: 'Where it all began.', sky: ['#e8a7a0', '#d99a9f', '#f0b9a9', '#cf8f99'] },
  nyc: { n: 'New York', country: 'USA', flag: '🇺🇸', e: '🗽', cost: 1.8, pay: 1.45, d: 'Big dreams, bigger rent.', perk: 'Salaries 45% higher', sky: ['#9aa7c7', '#7c89ab', '#b5bfd6', '#6c7899'] },
  la: { n: 'Los Angeles', country: 'USA', flag: '🇺🇸', e: '🌴', cost: 1.6, pay: 1.3, d: 'Sunshine and auditions.', perk: 'Lifegram posts get extra likes', sky: ['#ffc7a8', '#ffb08f', '#ffd9b8', '#f59f86'] },
  austin: { n: 'Austin', country: 'USA', flag: '🇺🇸', e: '🎸', cost: 1.05, pay: 1.1, d: 'Live music on every corner.', perk: '+happiness every year', sky: ['#f2c38b', '#e3a96f', '#f7d6a6', '#d9955c'] },
  toronto: { n: 'Toronto', country: 'Canada', flag: '🇨🇦', e: '🍁', cost: 1.3, pay: 1.15, d: 'Friendly, snowy, lovely.', sky: ['#d9a3a3', '#c98c8c', '#e8bcbc', '#b97a7a'] },
  london: { n: 'London', country: 'UK', flag: '🇬🇧', e: '💂', cost: 1.7, pay: 1.35, d: 'Tea, rain and red buses.', sky: ['#b7b2c9', '#9c97b3', '#cfcadf', '#8a85a3'] },
  paris: { n: 'Paris', country: 'France', flag: '🇫🇷', e: '🗼', cost: 1.5, pay: 1.2, d: 'Croissants and couture.', perk: '+looks every year', sky: ['#f0d9c4', '#e3c3a7', '#f7e8da', '#d4b08f'] },
  rome: { n: 'Rome', country: 'Italy', flag: '🇮🇹', e: '🍝', cost: 1.1, pay: 1, d: 'Ancient streets, perfect pasta.', sky: ['#f2b98b', '#e3a06c', '#f7cfaa', '#d48b55'] },
  tokyo: { n: 'Tokyo', country: 'Japan', flag: '🇯🇵', e: '🗾', cost: 1.4, pay: 1.25, d: 'Neon nights and quiet shrines.', perk: '+smarts every year', sky: ['#c9a7e8', '#b08fd6', '#ddc4f2', '#9c7ac4'] },
  seoul: { n: 'Seoul', country: 'South Korea', flag: '🇰🇷', e: '🏯', cost: 1.2, pay: 1.1, d: 'Skincare capital of the world.', perk: '+looks every year', sky: ['#a8d0e8', '#8fbdd9', '#c4e0f2', '#79a9c9'] },
  sydney: { n: 'Sydney', country: 'Australia', flag: '🇦🇺', e: '🦘', cost: 1.5, pay: 1.3, d: 'Beaches and barbecues.', perk: '+health every year', sky: ['#9fd9d1', '#84c9bf', '#bde8e2', '#6fb8ad'] },
  mexico: { n: 'Mexico City', country: 'Mexico', flag: '🇲🇽', e: '🌮', cost: .6, pay: .6, d: 'Colorful, lively, delicious.', sky: ['#ffb3c7', '#ff9cb5', '#ffc9d7', '#f28aa5'] },
  rio: { n: 'Rio de Janeiro', country: 'Brazil', flag: '🇧🇷', e: '🏖️', cost: .7, pay: .65, d: 'Samba by the sea.', sky: ['#ffd98f', '#ffc96b', '#ffe6b0', '#f2b955'] },
  mumbai: { n: 'Mumbai', country: 'India', flag: '🇮🇳', e: '🛺', cost: .5, pay: .5, d: 'A city that never stops moving.', sky: ['#ffbf8f', '#ffa86b', '#ffd4b0', '#f29555'] },
  nairobi: { n: 'Nairobi', country: 'Kenya', flag: '🇰🇪', e: '🦒', cost: .5, pay: .5, d: 'Safari on the city\'s doorstep.', sky: ['#e8c98f', '#d9b56b', '#f2dcb0', '#c9a055'] },
  reykjavik: { n: 'Reykjavík', country: 'Iceland', flag: '🇮🇸', e: '🌋', cost: 1.4, pay: 1.2, d: 'Northern lights and hot springs.', sky: ['#8fd9c9', '#6fc9b5', '#b0e8dc', '#55b8a3'] },
  dubai: { n: 'Dubai', country: 'UAE', flag: '🇦🇪', e: '🏙️', cost: 1.4, pay: 1.5, d: 'Gold, glass and desert.', perk: 'No income tax: keep more salary', sky: ['#f2d9a8', '#e3c48b', '#f7e8c9', '#d4b06f'] },
  isla: { n: 'Isla Bonita', country: 'Isla Bonita', flag: '🏝️', e: '🏝️', cost: .7, pay: .7, d: 'A sleepy (fictional) island nation. No extradition treaties…', perk: 'Fugitives can\'t be caught here', sky: ['#8fe0c2', '#6fd1ad', '#b0eed8', '#55c29a'] },
};
const cityOf = (id = S.city) => CITIES[id] || CITIES.home;
const cityName = (id = S.city) => id === 'home' ? (S.flags.hometown || 'Hometown') : CITIES[id].n;
window.cityInfo = () => S ? cityOf() : CITIES.home;
const payOf = jb => Math.round(jb.pay * (S ? cityOf().pay : 1));

/* ---------- housing data ---------- */
const RENTALS = [
  { id: 'studio', n: 'Cozy studio', e: '🏢', rent: 7200, rooms: 3, d: 'Small, but all yours.' },
  { id: 'loft', n: 'City loft', e: '🌆', rent: 11000, rooms: 4, d: 'Exposed brick and huge windows.' },
  { id: 'family', n: 'Family apartment', e: '🏘️', rent: 16000, rooms: 5, d: 'A nursery and a home office.' },
  { id: 'penthouse', n: 'Penthouse', e: '🌃', rent: 48000, rooms: 6, d: 'Skyline views and a rooftop hot tub.', fx: { happy: 4, looks: 1 } },
];
const HOMES = [
  { id: 'cottage', n: 'Cottage', e: '🏡', price: 110000, rooms: 4, wall: '#ffd9c2', roof: '#e8604c', roofT: 'gable', floors: 1 },
  { id: 'suburb', n: 'Suburban house', e: '🏠', price: 210000, rooms: 5, wall: '#cfe8ff', roof: '#5a8fd8', roofT: 'gable', floors: 2 },
  { id: 'townhouse', n: 'Townhouse', e: '🏘️', price: 290000, rooms: 5, wall: '#f0c9a8', roof: '#8b5a3c', roofT: 'flat', floors: 3 },
  { id: 'villa', n: 'Beach villa', e: '🏖️', price: 650000, rooms: 6, wall: '#fff6e0', roof: '#3fbfbf', roofT: 'flat', floors: 2, fx: { happy: 3 } },
  { id: 'mansion', n: 'Mansion', e: '🏰', price: 1600000, rooms: 7, wall: '#f3e6ff', roof: '#a78bdb', roofT: 'castle', floors: 3, fx: { happy: 5, looks: 2 } },
];
const LOTS = [{ id: 'city', n: 'City lot', e: '🏙️', p: 45000 }, { id: 'hill', n: 'Hilltop', e: '⛰️', p: 90000, d: 'Amazing views' }, { id: 'lake', n: 'Lakeside', e: '🏞️', p: 130000, d: 'Morning mist' }, { id: 'beach', n: 'Beachfront', e: '🏖️', p: 220000, d: 'Waves at your door' }];
const STYLES = [
  { id: 'cottage', n: 'Storybook', wall: '#ffe0c7', roof: '#e8604c', roofT: 'gable', x: 1 }, { id: 'modern', n: 'Modern', wall: '#f4f4f6', roof: '#3b3b46', roofT: 'flat', x: 1.15 },
  { id: 'victorian', n: 'Victorian', wall: '#d8c3ff', roof: '#6b4fa8', roofT: 'gable', x: 1.25 }, { id: 'cabin', n: 'Log cabin', wall: '#c58b5a', roof: '#6b3f1f', roofT: 'gable', x: .9 },
  { id: 'pastel', n: 'Pastel dream', wall: '#ffc7dd', roof: '#ff6fa3', roofT: 'gable', x: 1.1 }, { id: 'castle', n: 'Castle', wall: '#f3e6ff', roof: '#a78bdb', roofT: 'castle', x: 2 },
];
const SIZES = [{ n: '2 bedrooms', rooms: 5, floors: 1, p: 120000 }, { n: '3 bedrooms', rooms: 6, floors: 2, p: 200000 }, { n: '5 bedrooms', rooms: 7, floors: 3, p: 380000 }];
const EXTRAS = { pool: { n: 'Pool', e: '🏊', p: 40000, d: '+😊 every year' }, garden: { n: 'Big garden', e: '🌻', p: 12000, d: '+3 garden plots' }, solar: { n: 'Solar panels', e: '☀️', p: 25000, d: 'Saves $1,500/yr' }, gym: { n: 'Home gym', e: '🏋️', p: 18000, d: '+❤️ every year' }, theater: { n: 'Home theater', e: '🎬', p: 30000, d: '+😊 every year' } };
const ROOM_ORDER = ['living', 'bedroom', 'kitchen', 'bath', 'nursery', 'office', 'game'];
Object.assign(ROOM_NAMES, { bath: '🛁 Bathroom', nursery: '🧸 Nursery', office: '💻 Office', game: '🎮 Game room' });

/* ---------- market ---------- */
const ASSETS = {
  index: { n: 'Lifetown 500 Index', e: '📊', vol: .012, drift: .0007, div: .02, p0: 100, d: 'Steady. The whole market in one fund.' },
  bonds: { n: 'Town Bonds', e: '🏛️', vol: .002, drift: .0003, div: .04, p0: 50, d: 'Boring, safe, pays interest.' },
  pixel: { n: 'Pixel Inc.', e: '💻', vol: .03, drift: .001, p0: 220, d: 'Tech giant. Big swings.' },
  bean: { n: 'Bean There Coffee', e: '☕', vol: .02, drift: .0006, div: .015, p0: 40, d: 'Coffee chain with dividends.' },
  gold: { n: 'Gold', e: '🥇', vol: .01, drift: .0003, p0: 1800, d: 'Shiny and calm.' },
  coin: { n: 'LifeCoin', e: '🪙', vol: .09, drift: .0012, p0: 12, d: 'Crypto. To the moon… or not.' },
};
const MNEWS = { up: ['launches a hit product', 'smashes earnings', 'gets a celebrity endorsement', 'goes viral on Lifegram'], down: ['recalls a product', 'misses earnings', 'faces a lawsuit', 'CEO tweets something weird'] };
const gauss = () => { let u = 0, v = 0; while (!u) u = Math.random(); while (!v) v = Math.random(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v); };
function initMarket() { const m = {}; Object.entries(ASSETS).forEach(([k, a]) => { let p = a.p0; m[k] = []; for (let i = 0; i < 40; i++) { p *= Math.exp(a.drift + a.vol * gauss()); m[k].push(+p.toFixed(2)); } }); return m; }
const price = k => S.market[k][S.market[k].length - 1];
function marketStep(n = 1) {
  for (let i = 0; i < n; i++) Object.entries(ASSETS).forEach(([k, a]) => {
    let p = price(k) * Math.exp(a.drift + a.vol * gauss());
    if (Math.random() < .015) { const up = Math.random() < .55, j = rnd(8, k === 'coin' ? 60 : 30) / 100; p *= up ? 1 + j : 1 - j; S.mnews.unshift(`${a.e} ${a.n} ${pick(MNEWS[up ? 'up' : 'down'])}: ${up ? '▲' : '▼'}${Math.round(j * 100)}%`); S.mnews.length = Math.min(S.mnews.length, 5); }
    S.market[k].push(+Math.max(.5, p).toFixed(2)); if (S.market[k].length > 60) S.market[k].shift();
  });
}
const invValue = () => Object.entries(S.inv).reduce((s, [k, h]) => s + h.sh * price(k), 0);

/* ---------- landlord ---------- */
const PROPS = [
  { id: 'condo', n: 'Condo', e: '🏢', price: 95000, units: 1, rent: 9000 },
  { id: 'duplex', n: 'Duplex', e: '🏘️', price: 180000, units: 2, rent: 8500 },
  { id: 'cabin', n: 'Lake cabin (holiday rental)', e: '🛖', price: 150000, units: 1, rent: 17000, d: 'Rent varies with tourist season' },
  { id: 'shop', n: 'Shopfront', e: '🏪', price: 240000, units: 1, rent: 26000 },
  { id: 'apts', n: 'Apartment building', e: '🏬', price: 520000, units: 4, rent: 11000 },
];
const TENANTS = [
  { id: 'steady', e: '💼', n: 'Steady professional', x: 1, risk: .04, wear: 2 }, { id: 'student', e: '🎓', n: 'Grad student', x: .85, risk: .14, wear: 3 },
  { id: 'family', e: '👨‍👩‍👧', n: 'Young family', x: 1, risk: .06, wear: 4 }, { id: 'party', e: '🎸', n: 'Party animal', x: 1.2, risk: .28, wear: 8 },
  { id: 'retiree', e: '🧓', n: 'Quiet retiree', x: .95, risk: .03, wear: 1 }, { id: 'pets', e: '🐶', n: 'Has three dogs', x: 1.08, risk: .1, wear: 6 },
  { id: 'artist', e: '🎨', n: 'Struggling artist', x: .9, risk: .2, wear: 3 },
];

/* ---------- migration ---------- */
MIGRATIONS.push(() => {
  S.flags.hometown ||= S.townName; S.city ||= 'home'; S.towns ||= {};
  if (!S.house) S.house = S.age >= 18 ? { kind: 'own', id: 'cottage', n: 'Cottage', e: '🏡', value: 110000, rooms: 3 } : { kind: 'parents' };
  S.market ||= initMarket(); S.mnews ||= []; S.inv ||= {}; S.props ||= []; S.tickets ||= 0;
});

/* ---------- helpers ---------- */
function setRooms(n) {
  n = Math.max(3, Math.min(ROOM_ORDER.length, n));
  ROOM_ORDER.forEach((r, i) => {
    if (i < n && !S.home[r]) S.home[r] = { wall: 'cream', floor: r === 'bath' ? 'tile' : 'wood', items: r === 'bath' ? [{ id: 'bath', x: 1, y: 0 }, { id: 'mirror', x: 3, y: 0 }] : [] };
    if (i >= n && S.home[r]) { S.home[r].items.forEach(it => S.owned.furn[it.id] = (S.owned.furn[it.id] || 0) + 1); delete S.home[r]; }
  });
  if (!S.home[room]) room = 'living';
}
const houseName = () => ({ parents: '🏡 Living with your parents', rent: `${S.house.e} Renting: ${S.house.n}`, own: `${S.house.e} You own: ${S.house.n}`, jail: '🔒 A prison cell' })[S.house.kind];
function leaveHouse() { // returns html note; called before moving into somewhere new
  const h = S.house;
  if (h.kind === 'own') { const net = Math.round(h.value * .94 - (h.mort?.left || 0)); addMoney(net); log(`🏷️ Sold your ${h.n} for ${fmt(h.value)} (net ${fmt(net)}).`); return `Sold your ${h.n}: +${fmt(net)}`; }
  return '';
}
function moveInto(h) {
  S.house = h; setRooms(h.rooms || 3); S.flags.movedOut = 1;
  if (h.extras?.garden) { while (S.garden.plots.length < 9) S.garden.plots.push(null); }
  log(`📦 Moved into ${h.e} ${h.n}.`); confetti(50); sfx('win');
}
function houseSVG(h, w = 160) {
  BUILDINGS.__h = { n: '', kind: 'bldg', core: true, wall: h.wall || '#ffd9c2', roof: h.roof || '#e8604c', roofT: h.roofT || 'gable', floors: h.floors || 1 };
  return `<div class="house-svg" style="width:${w}px">${buildingSVG('__h')}</div>`;
}
function netWorth() {
  const home = S.house.kind === 'own' ? S.house.value - (S.house.mort?.left || 0) : 0;
  const props = S.props.reduce((s, p) => s + p.value, 0);
  return S.money + invValue() + home + props - (S.loan?.left || 0);
}

/* ---------- MONEY TAB ---------- */
let moneyTab = 'house';
function renderMoney(v) {
  if (S.age < 13) { v.innerHTML = `<div class="card center-card"><div style="font-size:70px">🐷</div><h2>Piggy bank: ${fmt(S.money)}</h2><p class="muted">Housing, investing and real estate open up when you're older. For now, save your allowance!</p></div>`; return; }
  const tabs = { house: '🏠 Housing', invest: '📈 Invest', land: '🏘️ Landlord', move: '🌍 Move' };
  const inv = invValue(), c = cityOf();
  v.innerHTML = `<div class="money">
    <div class="card nw-card"><div><small class="eyebrow">Net worth</small><h2>${fmt(netWorth())}</h2><p class="muted small">${c.flag} ${esc(cityName())} · ${houseName()}</p></div>
      <div class="nw-grid"><span><i>💵</i>${fmt(S.money)}<small>cash</small></span><span><i>📈</i>${fmt(inv)}<small>investments</small></span><span><i>🏘️</i>${fmt(S.props.reduce((s, p) => s + p.value, 0))}<small>${S.props.length} rental${S.props.length === 1 ? '' : 's'}</small></span>${S.loan ? `<span><i>🏦</i><b class="neg">-${fmt(S.loan.left)}</b><small>loan</small></span>` : ''}</div></div>
    <div class="chips money-tabs">${Object.entries(tabs).map(([k, n]) => `<button class="chip ${moneyTab === k ? 'sel' : ''}" data-mt="${k}">${n}</button>`).join('')}</div>
    <div class="money-body"></div></div>`;
  v.querySelectorAll('[data-mt]').forEach(b => b.onclick = () => { moneyTab = b.dataset.mt; sfx('tap'); renderMoney(v); });
  const body = v.querySelector('.money-body');
  ({ house: housingView, invest: investView, land: landlordView, move: moveView })[moneyTab](body);
}

/* ----- housing ----- */
function housingView(el) {
  const h = S.house, cx = cityOf().cost, adult = S.age >= 18;
  const b = S.build;
  el.innerHTML = `
    <div class="card house-now"><div class="hn-art">${h.kind === 'own' || h.kind === 'rent' ? houseSVG(h.kind === 'own' ? h : { wall: '#e6ecf5', roof: '#7a8aa8', roofT: 'flat', floors: 3 }, 120) : '<span style="font-size:70px">🏡</span>'}</div>
      <div><small class="eyebrow">Where you live</small><h3>${houseName()}</h3>
      <p class="muted small">${h.kind === 'parents' ? (adult ? 'Free rent! But your parents keep "accidentally" leaving apartment listings on the table.' : 'Mom and Dad cover everything. Enjoy it!') : h.kind === 'rent' ? `Rent: <b>${fmt(h.rent)}/yr</b> · ${h.rooms} rooms` : `Worth <b>${fmt(h.value)}</b>${h.mort?.left ? ` · mortgage left ${fmt(h.mort.left)} (${fmt(h.mort.pay)}/yr)` : ' · paid off! 🎉'} · ${h.rooms} rooms${h.extras ? ' · ' + Object.keys(h.extras).map(k => EXTRAS[k].e).join('') : ''}`}</p>
      ${h.kind === 'own' ? '<button class="btn sm soft" id="sellHome">🏷️ Sell home</button>' : ''}${h.kind !== 'parents' && adult && S.age < 40 ? ' <button class="btn sm soft" id="backHome">🧳 Move back in with parents</button>' : ''}</div></div>
    ${b ? `<div class="card build-prog"><h3>🏗️ Your house is being built!</h3>${houseSVG(b, 110)}<p>${LOTS.find(l => l.id === b.lot).e} ${b.n} · ready on day ${b.done} (it's day ${S.day})</p><div class="relbar"><i style="width:${clamp((S.day - b.start) / (b.done - b.start) * 100)}%"></i></div><button class="btn sm" id="rush">⚡ Rush the builders (${fmt(b.cost * .1)})</button></div>` : ''}
    ${!adult ? '<p class="muted card">You can move out at 18.</p>' : `
    <div class="card"><h3>🔑 Rent a place <small>prices for ${esc(cityName())}</small></h3><div class="listing">${RENTALS.map(r => { const rent = Math.round(r.rent * cx); return `<div class="lst"><i>${r.e}</i><b>${r.n}</b><small>${r.d}</small><small>${r.rooms} rooms · <b>${fmt(rent)}/yr</b></small><button class="btn sm pink" data-rent="${r.id}" ${h.kind === 'rent' && h.id === r.id ? 'disabled' : ''}>${h.kind === 'rent' && h.id === r.id ? 'Home ✓' : 'Sign lease'}</button></div>`; }).join('')}</div></div>
    <div class="card"><h3>🏡 Buy a home <small>pay in full, or 20% down with a mortgage</small></h3><div class="listing">${HOMES.map(x => { const p = Math.round(x.price * cx); return `<div class="lst">${houseSVG(x, 70)}<b>${x.n}</b><small>${x.rooms} rooms${x.fx ? ' · perks!' : ''}</small><small><b>${fmt(p)}</b> · ${fmt(p * .2)} down</small><button class="btn sm pink" data-buy="${x.id}">View</button></div>`; }).join('')}</div></div>
    <div class="card build-card"><h3>🏗️ Build your dream house</h3><p class="muted small">Pick a lot, a style, a size and extras. It takes a few days to build.</p><button class="btn pink" id="buildHouse" ${b ? 'disabled' : ''}>📐 Open the architect</button></div>`}`;
  const on = (s, f) => { const e = el.querySelector(s); if (e) e.onclick = f; };
  on('#sellHome', () => modal({ title: `Sell your ${h.n}?`, body: `<p>You'd get about <b>${fmt(h.value * .94 - (h.mort?.left || 0))}</b> after fees${h.mort?.left ? ' and paying off the mortgage' : ''}. You'll move back in with your parents until you find somewhere new.</p>`, buttons: [{ t: 'Keep it' }, { t: '🏷️ Sell', cls: 'pink', fn: () => { const n = leaveHouse(); S.house = { kind: 'parents' }; setRooms(3); toast('🏷️ ' + n); } }] }));
  on('#backHome', () => modal({ title: '🧳 Move back home?', body: '<p>Free rent… and Mom\'s cooking. Your lease ends (or your home is sold).</p>', buttons: [{ t: 'Stay' }, { t: 'Move back', cls: 'pink', fn: () => { leaveHouse(); S.house = { kind: 'parents' }; setRooms(3); addStat('happy', -3); log('🧳 Moved back in with your parents.'); } }] }));
  on('#rush', () => { const c = Math.round(b.cost * .1); if (S.money < c) return toast('💸 Not enough money!'); addMoney(-c); b.done = S.day; checkBuild(); refresh(); });
  on('#buildHouse', architect);
  el.querySelectorAll('[data-rent]').forEach(x => x.onclick = () => {
    const r = RENTALS.find(q => q.id === x.dataset.rent), rent = Math.round(r.rent * cx);
    modal({ title: `${r.e} ${r.n}`, body: `<p>${r.d}</p><p>Rent is <b>${fmt(rent)}/yr</b>, paid on your birthday. First month's deposit: <b>${fmt(rent / 12)}</b>.</p>${h.kind === 'own' ? '<p class="muted small">Your current home will be sold.</p>' : ''}`, buttons: [{ t: 'Not yet', cls: 'soft' }, { t: '✍️ Sign the lease', cls: 'pink', fn: () => { if (S.money < rent / 12) { toast('💸 You need the deposit first!'); return false; } leaveHouse(); addMoney(-Math.round(rent / 12)); moveInto({ kind: 'rent', id: r.id, n: r.n, e: r.e, rent, rooms: r.rooms, fx: r.fx }); } }] });
  });
  el.querySelectorAll('[data-buy]').forEach(x => x.onclick = () => buyHome(HOMES.find(q => q.id === x.dataset.buy)));
}
function buyHome(x, custom) {
  const p = custom ? x.price : Math.round(x.price * cityOf().cost), down = Math.round(p * .2), loan = p - down, mort = { left: Math.round(loan * 1.35), pay: Math.round(loan * 1.35 / 15) };
  const own = (full) => {
    if (S.money < (full ? p : down)) { sfx('bad'); toast('💸 Not enough money!'); return false; }
    const note = leaveHouse(); addMoney(-(full ? p : down));
    const h = { kind: 'own', id: x.id, n: x.n, e: x.e || '🏡', value: p, rooms: x.rooms, wall: x.wall, roof: x.roof, roofT: x.roofT, floors: x.floors, fx: x.fx, extras: x.extras };
    if (!full) h.mort = mort;
    if (custom) { if (S.house.kind === 'own') S.house = { kind: 'parents' }; S.build = { ...h, lot: x.lot, cost: p, start: S.day, done: S.day + 3 }; log(`🏗️ Broke ground on your ${x.n}!`); toast('🏗️ Construction started! Check back in 3 days.'); return; }
    moveInto(h); S.flags.homeowner = 1;
    modal({ title: '🔑 Welcome home!', body: `${houseSVG(h, 150)}<p>You bought the <b>${x.n}</b>${note ? `<br><small class="muted">${note}</small>` : ''}. Head to the 🏠 Home tab to decorate your ${x.rooms} rooms!</p>`, buttons: [{ t: 'Decorate! 🛋️', cls: 'pink', fn: () => setTimeout(() => go('home'), 30) }] });
  };
  modal({
    title: `${x.e || '🏗️'} ${x.n}`, body: `${houseSVG(x, 150)}<p>${x.rooms} rooms · <b>${fmt(p)}</b></p><div class="mort"><div><b>Pay in full</b><small>${fmt(p)} now, no debt</small></div><div><b>Mortgage</b><small>${fmt(down)} down, then ${fmt(mort.pay)}/yr for 15 years</small></div></div>${custom ? '' : '<p class="muted small">Selling a home costs 6% in fees.</p>'}`,
    buttons: [{ t: 'Back', cls: 'soft' }, { t: `💳 Mortgage (${fmt(down)})`, fn: () => own(false) }, { t: `💰 Pay ${fmt(p)}`, cls: 'pink', fn: () => own(true) }],
  });
}
function architect() {
  const plan = { lot: 'city', style: 'cottage', size: 0, extras: {} };
  const cost = () => Math.round((LOTS.find(l => l.id === plan.lot).p + SIZES[plan.size].p * STYLES.find(s => s.id === plan.style).x + Object.keys(plan.extras).reduce((s, k) => s + EXTRAS[k].p, 0)) * cityOf().cost);
  const house = () => { const st = STYLES.find(s => s.id === plan.style), sz = SIZES[plan.size]; return { id: 'custom', n: `${st.n} house`, e: '🏡', wall: st.wall, roof: st.roof, roofT: st.roofT, floors: sz.floors, rooms: sz.rooms, extras: { ...plan.extras }, lot: plan.lot, price: cost() }; };
  modal({
    title: '📐 The Architect', cls: 'wide',
    body: `<div class="arch"><div class="arch-prev"></div><div class="arch-opts"></div></div>`,
    buttons: [{ t: 'Cancel', cls: 'soft' }, { t: '🏗️ Build it!', cls: 'pink', fn: () => { setTimeout(() => buyHome(house(), true), 30); } }],
    onOpen: el => {
      const draw = () => {
        const h = house();
        el.querySelector('.arch-prev').innerHTML = `<div class="lot lot-${plan.lot}">${houseSVG(h, 170)}${plan.extras.pool ? '<span class="xp pool">🏊</span>' : ''}${plan.extras.garden ? '<span class="xp gar">🌻🌷</span>' : ''}${plan.extras.solar ? '<span class="xp sol">☀️</span>' : ''}</div><h3>${fmt(cost())}</h3><small class="muted">${h.rooms} rooms · ${SIZES[plan.size].n}</small>`;
        const row = (k, list, lab) => `<h4>${lab}</h4><div class="chips">${list.map((o, i) => `<button class="chip ${plan[k] === (o.id ?? i) ? 'sel' : ''}" data-k="${k}" data-v="${o.id ?? i}">${o.e || ''} ${o.n}</button>`).join('')}</div>`;
        el.querySelector('.arch-opts').innerHTML = row('lot', LOTS, '📍 Lot') + row('style', STYLES, '🎨 Style') + row('size', SIZES, '📏 Size') +
          `<h4>✨ Extras</h4><div class="chips">${Object.entries(EXTRAS).map(([k, x]) => `<button class="chip ${plan.extras[k] ? 'sel' : ''}" data-x="${k}" title="${x.d}">${x.e} ${x.n} +${fmt(x.p / 1000)}k</button>`).join('')}</div>`;
        el.querySelectorAll('[data-k]').forEach(b => b.onclick = () => { const k = b.dataset.k; plan[k] = k === 'size' ? +b.dataset.v : b.dataset.v; sfx('tap'); draw(); });
        el.querySelectorAll('[data-x]').forEach(b => b.onclick = () => { const k = b.dataset.x; plan.extras[k] ? delete plan.extras[k] : plan.extras[k] = 1; sfx('tap'); draw(); });
      };
      draw();
    },
  });
}
function checkBuild() {
  const b = S.build; if (!b || S.day < b.done) return;
  const { lot, cost, start, done, ...h } = b; S.build = null;
  moveInto(h); S.flags.homeowner = 1; S.flags.builtHouse = 1;
  modal({ title: '🎉 Your dream house is ready!', body: `${houseSVG(h, 170)}<p>The builders handed you the keys to your <b>${h.n}</b>. ${h.rooms} rooms to decorate!</p>`, buttons: [{ t: 'Move in! 📦', cls: 'pink', fn: () => setTimeout(() => go('home'), 30) }] });
}

/* ----- investing ----- */
function spark(arr, w = 120, h = 34) {
  const lo = Math.min(...arr), hi = Math.max(...arr), up = arr[arr.length - 1] >= arr[0];
  const pts = arr.map((p, i) => `${(i / (arr.length - 1) * w).toFixed(1)},${(h - (p - lo) / ((hi - lo) || 1) * (h - 4) - 2).toFixed(1)}`).join(' ');
  return `<svg class="spark" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}"><polyline points="${pts}" fill="none" stroke="${up ? '#2c9c6a' : '#d64560'}" stroke-width="2" stroke-linejoin="round"/></svg>`;
}
let invAmt = 1000;
function investView(el) {
  if (S.age < 18) { el.innerHTML = '<div class="card"><p class="muted">🔞 You can open a brokerage account at 18. Until then, watch the market and dream.</p></div>'; return; }
  const v = invValue(), cost = Object.values(S.inv).reduce((s, h) => s + h.cost, 0);
  el.innerHTML = `<div class="card"><div class="kc-head"><h3>📈 Stonks <small>prices move every day</small></h3><div class="chips">${[100, 1000, 10000, 100000].map(a => `<button class="chip ${invAmt === a ? 'sel' : ''}" data-amt="${a}">${fmt(a)}</button>`).join('')}</div></div>
    ${v ? `<p>Portfolio: <b>${fmt(v)}</b> <span class="${v >= cost ? 'pos' : 'neg'}">${v >= cost ? '▲' : '▼'} ${fmt(v - cost)} (${cost ? ((v / cost - 1) * 100).toFixed(1) : 0}%)</span></p>` : '<p class="muted small">Pick an amount above, then tap Buy. Diversify! Bonds are calm, crypto is chaos.</p>'}
    <div class="assets">${Object.entries(ASSETS).map(([k, a]) => { const p = price(k), arr = S.market[k], ch = (p / arr[Math.max(0, arr.length - 8)] - 1) * 100, h = S.inv[k]; return `<div class="asset"><i>${a.e}</i><div class="as-n"><b>${a.n}</b><small>${a.d}${a.div ? ` · ${a.div * 100}% dividend` : ''}</small></div>${spark(arr.slice(-30))}<div class="as-p"><b>${fmt2(p)}</b><small class="${ch >= 0 ? 'pos' : 'neg'}">${ch >= 0 ? '▲' : '▼'}${Math.abs(ch).toFixed(1)}%</small></div>
      <div class="as-h">${h ? `<small>${+h.sh.toFixed(3)} sh · ${fmt(h.sh * p)}</small>` : ''}<div><button class="btn sm pink" data-b="${k}">Buy</button>${h ? `<button class="btn sm soft" data-s="${k}">Sell</button>` : ''}</div></div></div>`; }).join('')}</div>
    ${S.mnews.length ? `<div class="ticker">${S.mnews.map(n => `<span>📰 ${n}</span>`).join('')}</div>` : ''}</div>
    <div class="card"><h3>🏦 Bank</h3>${S.loan ? `<p>Loan balance: <b class="neg">${fmt(S.loan.left)}</b> · paying ${fmt(S.loan.pay)}/yr</p><button class="btn sm" id="payLoan">Pay it off</button>` : `<p class="muted small">Borrow money at 8% interest. Paid back over 8 years.</p><div class="pbtns"><button class="btn sm" data-loan="10000">Borrow $10,000</button><button class="btn sm" data-loan="50000">Borrow $50,000</button></div>`}</div>`;
  el.querySelectorAll('[data-amt]').forEach(b => b.onclick = () => { invAmt = +b.dataset.amt; sfx('tap'); investView(el); });
  el.querySelectorAll('[data-b]').forEach(b => b.onclick = ev => {
    const k = b.dataset.b, amt = Math.min(invAmt, Math.floor(S.money)); if (amt < 10) return toast('💸 Not enough cash!');
    addMoney(-amt, ev); const h = S.inv[k] ||= { sh: 0, cost: 0 }; h.sh += amt / price(k); h.cost += amt; S.flags.investor = 1; sfx('coin'); log(`📈 Bought ${fmt(amt)} of ${ASSETS[k].n}.`); refresh();
  });
  el.querySelectorAll('[data-s]').forEach(b => b.onclick = () => {
    const k = b.dataset.s, h = S.inv[k], val = h.sh * price(k);
    modal({ title: `Sell ${ASSETS[k].e} ${ASSETS[k].n}?`, body: `<p>Your shares are worth <b>${fmt(val)}</b> (you paid ${fmt(h.cost)}).</p>`, buttons: [{ t: 'Keep', cls: 'soft' }, { t: 'Sell half', fn: () => sell(k, .5) }, { t: 'Sell all', cls: 'pink', fn: () => sell(k, 1) }] });
  });
  el.querySelectorAll('[data-loan]').forEach(b => b.onclick = () => { const a = +b.dataset.loan; S.loan = { left: Math.round(a * 1.36), pay: Math.round(a * 1.36 / 8) }; addMoney(a); log(`🏦 Took out a ${fmt(a)} loan.`); refresh(); });
  const pl = el.querySelector('#payLoan'); if (pl) pl.onclick = () => { if (S.money < S.loan.left) return toast(`💸 You need ${fmt(S.loan.left)}.`); addMoney(-S.loan.left); S.loan = null; toast('🎉 Debt free!'); refresh(); };
}
function sell(k, frac) {
  const h = S.inv[k], sh = h.sh * frac, val = sh * price(k), gain = val - h.cost * frac;
  addMoney(Math.round(val)); h.sh -= sh; h.cost -= h.cost * frac; if (h.sh < 1e-6) delete S.inv[k];
  if (gain >= 10000) S.flags.bigGain = 1;
  toast(`${gain >= 0 ? '🤑' : '📉'} Sold for ${fmt(val)} (${gain >= 0 ? '+' : ''}${fmt(gain)})`); log(`📈 Sold ${ASSETS[k].n} for ${fmt(val)}.`);
}

/* ----- landlord ----- */
function landlordView(el) {
  if (S.age < 18) { el.innerHTML = '<div class="card"><p class="muted">🔞 You can buy rental property at 18.</p></div>'; return; }
  const cx = cityOf().cost;
  el.innerHTML = `${S.props.length ? `<div class="card"><h3>🏘️ Your properties</h3><div class="props">${S.props.map((p, i) => { const P = PROPS.find(x => x.id === p.id); return `<div class="prop"><div class="prop-h"><i>${P.e}</i><div><b>${esc(p.name)}</b><small>${cityOf(p.city).flag} ${esc(cityName(p.city))} · worth ${fmt(p.value)}</small></div></div>
      <div class="perf"><span>Condition</span><div class="relbar"><i style="width:${p.cond}%;${p.cond < 40 ? 'background:#ff8f8f' : ''}"></i></div><b>${Math.round(p.cond)}</b></div>
      <div class="units">${p.units.map((u, n) => u ? `<span class="unit"><i>${u.e}</i><small>${esc(u.name)}<br>${fmt(u.rent)}/yr</small><button class="btn sm soft" data-ev="${i}:${n}">Evict</button></span>` : `<span class="unit empty"><i>🚪</i><small>Vacant</small><button class="btn sm pink" data-ft="${i}:${n}">Find tenant</button></span>`).join('')}</div>
      <div class="pbtns"><button class="btn sm" data-fix="${i}">🔧 Repair ${fmt(p.value * (100 - p.cond) / 1000)}</button><button class="btn sm" data-reno="${i}">✨ Renovate ${fmt(p.value * .12)}</button><button class="btn sm soft" data-sell="${i}">🏷️ Sell</button></div></div>`; }).join('')}</div></div>` : ''}
    <div class="card"><h3>🔎 For sale <small>${esc(cityName())} prices</small></h3><p class="muted small">Buy a property, find tenants, collect rent every year. Keep it in good shape or tenants leave!</p>
    <div class="listing">${PROPS.map(P => { const p = Math.round(P.price * cx); return `<div class="lst"><i>${P.e}</i><b>${P.n}</b><small>${P.units} unit${P.units > 1 ? 's' : ''} · ~${fmt(P.rent * cx * P.units)}/yr rent</small>${P.d ? `<small>${P.d}</small>` : ''}<small><b>${fmt(p)}</b></small><button class="btn sm pink" data-bp="${P.id}" ${S.money < p ? 'disabled' : ''}>Buy</button></div>`; }).join('')}</div></div>`;
  el.querySelectorAll('[data-bp]').forEach(b => b.onclick = () => {
    const P = PROPS.find(x => x.id === b.dataset.bp), p = Math.round(P.price * cityOf().cost); if (S.money < p) return;
    addMoney(-p); S.props.push({ id: P.id, name: `${P.n} on ${pick(['Maple', 'Cherry', 'Ocean', 'Sunset', 'Willow', 'Hill', 'River', 'Peach'])} ${pick(['St', 'Ave', 'Lane', 'Rd'])}`, value: p, cond: rnd(70, 95), units: Array(P.units).fill(null), city: S.city, base: Math.round(P.rent * cityOf().cost) });
    S.flags.landlord = 1; confetti(40); sfx('win'); log(`🏘️ Bought a ${P.n}. You're a landlord!`); toast('🏘️ Purchased! Now find a tenant.'); refresh();
  });
  el.querySelectorAll('[data-ft]').forEach(b => b.onclick = () => { const [i, n] = b.dataset.ft.split(':').map(Number); findTenant(S.props[i], n); });
  el.querySelectorAll('[data-ev]').forEach(b => b.onclick = () => { const [i, n] = b.dataset.ev.split(':').map(Number); const u = S.props[i].units[n]; modal({ title: `Evict ${esc(u.name)}?`, body: '<p>The unit will be empty until you find someone new.</p>', buttons: [{ t: 'Keep them' }, { t: 'Evict', cls: 'pink', fn: () => { S.props[i].units[n] = null; addStat('happy', -2); log(`🚪 Evicted ${u.name}.`); } }] }); });
  el.querySelectorAll('[data-fix]').forEach(b => b.onclick = ev => { const p = S.props[+b.dataset.fix], c = Math.round(p.value * (100 - p.cond) / 1000); if (p.cond >= 99) return toast('✨ Already in perfect shape!'); if (S.money < c) return toast('💸 Not enough money!'); addMoney(-c, ev); p.cond = 100; toast('🔧 Good as new!'); refresh(); });
  el.querySelectorAll('[data-reno]').forEach(b => b.onclick = ev => { const p = S.props[+b.dataset.reno], c = Math.round(p.value * .12); if (S.money < c) return toast('💸 Not enough money!'); addMoney(-c, ev); p.value = Math.round(p.value * 1.18); p.base = Math.round(p.base * 1.12); p.cond = 100; p.units.forEach(u => u && (u.rent = Math.round(u.rent * 1.08))); sfx('win'); toast('✨ Renovated! Value and rent went up.'); refresh(); });
  el.querySelectorAll('[data-sell]').forEach(b => b.onclick = () => { const i = +b.dataset.sell, p = S.props[i], net = Math.round(p.value * .94); modal({ title: `Sell ${esc(p.name)}?`, body: `<p>You'd get <b>${fmt(net)}</b> after fees.</p>`, buttons: [{ t: 'Keep' }, { t: '🏷️ Sell', cls: 'pink', fn: () => { addMoney(net); S.props.splice(i, 1); log(`🏷️ Sold ${p.name} for ${fmt(net)}.`); } }] }); });
}
function findTenant(p, n) {
  const apps = shuffle(TENANTS).slice(0, 3).map(t => ({ ...t, name: pick(FIRST) + ' ' + pick(LAST)[0] + '.', rent: Math.round(p.base * t.x * (rnd(92, 108) / 100)) }));
  modal({
    title: '🔎 Rental applications', cls: 'wide', body: `<p class="muted small">Higher rent is nice, but risky tenants pay late and wear the place down.</p><div class="cands">${apps.map((a, i) => `<button class="cand ten" data-i="${i}"><span style="font-size:40px">${a.e}</span><b>${esc(a.name)}</b><small>${a.n}</small><b class="pos">${fmt(a.rent)}/yr</b><small>Risk: ${a.risk > .2 ? '🔴 high' : a.risk > .08 ? '🟡 medium' : '🟢 low'}</small></button>`).join('')}</div>`,
    buttons: [{ t: 'None of them', cls: 'soft' }],
    onOpen: (el, close) => el.querySelectorAll('.cand').forEach(b => b.onclick = () => { const a = apps[+b.dataset.i]; p.units[n] = { name: a.name, e: a.e, rent: a.rent, risk: a.risk, wear: a.wear, t: a.id }; sfx('good'); toast(`🔑 ${esc(a.name)} moved in!`); log(`🔑 Rented a unit to ${a.name} for ${fmt(a.rent)}/yr.`); close(); }),
  });
}

/* ----- moving ----- */
const REMOTE = ['engineer', 'gamedev', 'datasci', 'ux', 'artist', 'accountant', 'marketing', 'journalist', 'photo'];
function moveView(el) {
  if (S.age < 18) { el.innerHTML = '<div class="card"><p class="muted">🧳 You can move to a new city when you turn 18.</p></div>'; return; }
  el.innerHTML = `<div class="card"><h3>🌍 Move somewhere new</h3><p class="muted small">Each city has its own town for you to build, its own prices and its own perks. Your buildings back home keep earning money.</p>
    <div class="cities">${Object.entries(CITIES).map(([k, c]) => `<button class="city ${S.city === k ? 'here' : ''}" data-c="${k}" style="--a:${c.sky[0]};--b:${c.sky[2]}"><span class="ce">${c.e}</span><b>${c.flag} ${esc(cityName(k))}</b><small>${k === 'home' ? 'Your hometown' : c.country}</small><small>💵 pay ×${c.pay} · 🏠 cost ×${c.cost}</small>${c.perk ? `<em>✨ ${c.perk}</em>` : ''}${S.city === k ? '<span class="here-tag">📍 You live here</span>' : S.towns[k] ? '<span class="here-tag">🏙️ Your town is waiting</span>' : ''}</button>`).join('')}</div></div>`;
  el.querySelectorAll('[data-c]').forEach(b => b.onclick = () => { if (b.dataset.c !== S.city) moveCity(b.dataset.c); });
}
function moveCity(to) {
  if (S.jail) return toast('🔒 You can\'t move while you\'re in jail!');
  const from = cityOf(), C = CITIES[to], intl = C.country !== from.country, cost = Math.round((intl ? 5000 : 2000) * Math.max(1, C.cost));
  const j = S.job && jobOf(S.job.id), keepJob = j && (!intl || REMOTE.includes(j.id));
  const notes = [];
  if (j) notes.push(keepJob ? `💼 Your ${j.n} job ${intl ? 'goes remote' : 'transfers'}: salary becomes ${fmt(S.job.salary * C.pay / from.pay)}` : `💼 You'll have to quit your ${j.n} job`);
  if (S.house.kind === 'own') notes.push(`🏡 Your ${S.house.n}: sell it, or rent it out and become a landlord`);
  if (S.partner) notes.push(S.partner.status === 'dating' ? `💘 ${esc(S.partner.name.split(' ')[0])} might not want to go long-distance` : `💞 ${esc(S.partner.name.split(' ')[0])} is coming with you`);
  if (S.fugitive) notes.push(C.n === 'Isla Bonita' ? '🏝️ No extradition here. You\'d be safe from the law!' : '🚨 Still a fugitive. The police can find you anywhere but Isla Bonita');
  modal({
    title: `✈️ Move to ${C.flag} ${esc(cityName(to))}?`, body: `<div class="move-art" style="background:linear-gradient(160deg,${C.sky[0]},${C.sky[2]})"><span>${from.e}</span><span class="plane-fly">✈️</span><span>${C.e}</span></div><p>${C.d}</p><ul class="yr">${notes.map(n => `<li>${n}</li>`).join('')}<li>🚚 Moving costs <b>${fmt(cost)}</b></li></ul>`,
    buttons: [{ t: 'Stay here', cls: 'soft' }, ...(S.house.kind === 'own' ? [{ t: '🏘️ Move & rent out home', fn: () => doMove(to, cost, keepJob, 'rentout') }] : []), { t: S.house.kind === 'own' ? '🏷️ Move & sell home' : '✈️ Move!', cls: 'pink', fn: () => doMove(to, cost, keepJob, 'sell') }],
  });
}
function doMove(to, cost, keepJob, homeChoice) {
  if (S.money < cost) { sfx('bad'); toast(`💸 You need ${fmt(cost)} to move.`); return false; }
  addMoney(-cost); const from = cityOf(), C = CITIES[to];
  if (S.job) { if (keepJob) S.job.salary = Math.round(S.job.salary * C.pay / from.pay); else { log(`🚪 Left your job to move abroad.`); S.job = null; } }
  if (S.house.kind === 'own') {
    if (homeChoice === 'rentout') { const h = S.house; S.props.push({ id: 'condo', name: `Your old ${h.n}`, value: h.value, cond: 90, units: [null], city: S.city, base: Math.round(h.value * .07) }); if (h.mort?.left) S.loan = { left: (S.loan?.left || 0) + h.mort.left, pay: (S.loan?.pay || 0) + h.mort.pay }; S.flags.landlord = 1; }
    else leaveHouse();
  }
  S.towns[S.city] = { tiles: S.town, name: S.townName };
  const t = S.towns[to]; S.town = t ? t.tiles : defaultTown(); S.townName = t ? t.name : cityName(to); delete S.towns[to];
  S.city = to; SKYLINE = null; townNPCs = []; S.pos = { x: 2, y: 2 };
  S.house = { kind: 'rent', id: 'studio', n: 'Furnished studio', e: '🏢', rent: Math.round(7200 * C.cost), rooms: 3 }; setRooms(3);
  if (S.partner?.status === 'dating' && Math.random() < .5) { log(`💔 ${S.partner.name} didn't want to move. You broke up.`); toast(`💔 ${esc(S.partner.name.split(' ')[0])} stayed behind…`); S.partner = null; addStat('happy', -8); }
  S.friends.forEach(f => f.rel = clamp(f.rel - 12));
  if (S.fugitive && to === 'isla') { S.fugitive = null; S.flags.safeHaven = 1; }
  if (C.country !== 'Home') S.flags.abroad = 1; S.flags.moves = (S.flags.moves || 0) + 1;
  log(`✈️ Moved to ${cityName(to)}, ${C.country}!`); confetti(80); sfx('win');
  setTimeout(() => modal({ title: `${C.flag} Welcome to ${esc(cityName(to))}!`, body: `<div class="move-art" style="background:linear-gradient(160deg,${C.sky[0]},${C.sky[2]})"><span class="big">${C.e}</span></div><p>You moved into a furnished studio. Explore your new town, find a nicer place in 💰 Money, and maybe build up this town too!</p>`, buttons: [{ t: '🏙️ Explore', cls: 'pink', fn: () => setTimeout(() => go('town'), 30) }] }), 30);
}

/* ---------- yearly money (called from ageUp) ---------- */
window.YEAR_MONEY = window.YEAR_MONEY || [];
YEAR_MONEY.push(lines => {
  let net = 0; const h = S.house, add = (amt, txt) => { net += amt; lines.push(txt); };
  marketStep(40);
  if (!S.jail) {
    if (h.kind === 'rent') add(-h.rent, `🔑 Rent: <b class="neg">-${fmt(h.rent)}</b>`);
    if (h.kind === 'own') {
      h.value = Math.round(h.value * (1 + rnd(-2, 7) / 100));
      let c = Math.round(h.value * .01); if (h.extras?.solar) c -= 1500;
      if (h.mort?.left) { const p = Math.min(h.mort.pay, h.mort.left); h.mort.left -= p; c += p; if (!h.mort.left) { delete h.mort; lines.push('🎉 Mortgage paid off!'); } }
      add(-c, `🏡 Home costs (tax${h.mort ? ', mortgage' : ''}): <b class="neg">-${fmt(c)}</b>`);
    }
    if (h.kind === 'parents' && S.age >= 25) { addStat('happy', -3); lines.push('🧳 Still living with your parents. Mom keeps leaving apartment listings around…'); }
    const fx = { ...(h.fx || {}) }; if (h.extras?.pool || h.extras?.theater) fx.happy = (fx.happy || 0) + 3; if (h.extras?.gym) fx.health = (fx.health || 0) + 3;
    Object.entries(fx).forEach(([k, v]) => addStat(k, v));
    const perks = { austin: ['happy', 3], paris: ['looks', 2], tokyo: ['smarts', 3], seoul: ['looks', 2], sydney: ['health', 3] }[S.city]; if (perks) addStat(...perks);
  }
  checkBuild();
  // dividends
  let div = 0; Object.entries(S.inv).forEach(([k, x]) => { if (ASSETS[k].div) div += x.sh * price(k) * ASSETS[k].div; });
  if (div >= 1) add(Math.round(div), `📈 Dividends: <b class="pos">+${fmt(div)}</b>`);
  // rentals
  if (S.props.length) {
    let rent = 0, upkeep = 0; const ev = [];
    S.props.forEach(p => {
      const P = PROPS.find(x => x.id === p.id);
      p.value = Math.round(p.value * (1 + rnd(-3, 7) / 100) * (p.cond < 40 ? .96 : 1)); upkeep += Math.round(p.value * .008);
      p.units.forEach((u, n) => {
        if (!u) return; p.cond = clamp(p.cond - (u.wear || 2) - rnd(0, 2));
        if (Math.random() < u.risk) ev.push(`${u.e} ${u.name} skipped rent`); else rent += P.id === 'cabin' ? Math.round(u.rent * rnd(60, 140) / 100) : u.rent;
        if (Math.random() < .08 + (p.cond < 50 ? .25 : 0)) { ev.push(`${u.e} ${u.name} moved out`); p.units[n] = null; }
      });
      if (Math.random() < .12) { const c = rnd(500, 4000); upkeep += c; ev.push(`🔧 ${P.e} ${pick(['the boiler broke', 'a pipe burst', 'the roof leaked', 'a window shattered'])} (${fmt(c)})`); p.cond = clamp(p.cond - 8); }
    });
    add(rent - upkeep, `🏘️ Rentals: <b class="${rent - upkeep >= 0 ? 'pos' : 'neg'}">${fmt(rent - upkeep)}</b> <small>(${fmt(rent)} rent, ${fmt(upkeep)} upkeep${ev.length ? ' · ' + ev.slice(0, 3).join(' · ') : ''})</small>`);
  }
  // businesses in your other towns
  let away = 0; Object.values(S.towns).forEach(t => t.tiles.forEach(x => { if (x.b) away += BUILDINGS[x.b]?.income || 0; }));
  if (away) add(away, `🏙️ Businesses in your other towns: <b class="pos">+${fmt(away)}</b>`);
  if (S.loan) { const p = Math.min(S.loan.pay, S.loan.left); S.loan.left -= p; if (!S.loan.left) { S.loan = null; lines.push('🏦 Loan paid off!'); } add(-p, `🏦 Loan payment: <b class="neg">-${fmt(p)}</b>`); }
  return net;
});

/* daily market + build check */
const _prevNewDay2 = window.onNewDay;
window.onNewDay = () => { _prevNewDay2?.(); if (!S) return; marketStep(1); checkBuild(); if (tab === 'money') renderView(); };
window.renderMoney = renderMoney;
