/* ================= LOVE TAB: dating app · dates · proposals · wedding planner · pets · adoption ================= */

const INTERESTS = { gaming: ['🎮', 'Gaming'], cooking: ['🍳', 'Cooking'], hiking: ['🥾', 'Hiking'], art: ['🎨', 'Art'], books: ['📚', 'Books'], music: ['🎵', 'Music'], sports: ['⚽', 'Sports'], travel: ['✈️', 'Travel'], dogs: ['🐶', 'Dogs'], movies: ['🎬', 'Movies'], yoga: ['🧘', 'Yoga'], dancing: ['💃', 'Dancing'], plants: ['🌱', 'Plants'], photo: ['📸', 'Photography'] };
const BIOS = ['Looking for someone to split dessert with 🍰', 'Will judge you by your playlist.', 'Professional napper, amateur chef.', 'My dog is cuter than me. Sorry.', 'Here for a good time AND a long time.', 'Swipe right if you can parallel park.', 'Plant parent of 23. Help.', 'I make a mean pancake.', 'Probably at a bookstore right now.', 'Looking for my player two 🎮', 'Spontaneous road trips? Yes please.', 'Will laugh at your jokes (if they\'re good).'];
const SIGNS = ['♈ Aries', '♉ Taurus', '♊ Gemini', '♋ Cancer', '♌ Leo', '♍ Virgo', '♎ Libra', '♏ Scorpio', '♐ Sagittarius', '♑ Capricorn', '♒ Aquarius', '♓ Pisces'];
const DATE_SPOTS = [
  { id: 'coffee', e: '☕', n: 'Coffee date', cost: 12, likes: ['books', 'art'], hrs: 1, bg: ['#d9b38c', '#fff1e0'] },
  { id: 'picnic', e: '🧺', n: 'Park picnic', cost: 20, likes: ['plants', 'photo', 'dogs'], hrs: 2, bg: ['#8fd18a', '#e9ffe0'] },
  { id: 'bowling', e: '🎳', n: 'Bowling', cost: 30, likes: ['sports', 'gaming'], hrs: 2, bg: ['#7a8fff', '#e4e8ff'] },
  { id: 'dinner', e: '🍝', n: 'Fancy dinner', cost: 150, likes: ['cooking', 'travel'], hrs: 3, bg: ['#8a3b5c', '#ffd1e0'] },
  { id: 'fair', e: '🎡', n: 'Night at the fair', cost: 45, likes: ['gaming', 'music'], hrs: 3, bg: ['#3a3567', '#ff9cc2'] },
  { id: 'karaoke', e: '🎤', n: 'Karaoke', cost: 35, likes: ['music', 'dancing'], hrs: 2, bg: ['#6a4cff', '#ffb3e6'] },
  { id: 'museum', e: '🏛️', n: 'Art museum', cost: 30, likes: ['art', 'photo', 'books'], hrs: 2, bg: ['#c9c3e0', '#fff'] },
  { id: 'hike', e: '🥾', n: 'Sunrise hike', cost: 0, likes: ['hiking', 'dogs', 'yoga'], hrs: 4, bg: ['#ffb38f', '#c9f0e2'] },
  { id: 'cook', e: '🍳', n: 'Cook together', cost: 25, likes: ['cooking'], hrs: 2, bg: ['#ffd36e', '#fff6dc'] },
  { id: 'movie', e: '🎬', n: 'Movie night', cost: 30, likes: ['movies'], hrs: 3, bg: ['#2b2463', '#7a6fd1'] },
];
const DATE_Q = [
  { q: 'So… what\'s your idea of a perfect weekend?', a: [['Somewhere I\'ve never been!', 'travel'], ['Couch, snacks and a great movie.', 'movies'], ['A long hike, then a big brunch.', 'hiking']] },
  { q: 'What\'s something you could talk about for hours?', a: [['Books that changed my life.', 'books'], ['The game I\'m obsessed with right now.', 'gaming'], ['My dream garden.', 'plants']] },
  { q: 'What would you cook to impress someone?', a: [['Homemade pasta from scratch.', 'cooking'], ['Reservations. I\'d book a reservation.', null], ['My famous 2am grilled cheese.', 'cooking']] },
  { q: 'What song gets you dancing every time?', a: [['Anything with a beat. I can\'t help it!', 'dancing'], ['I\'m more of a sing-in-the-shower type.', 'music'], ['I don\'t really dance…', null]] },
  { q: 'Cats or dogs?', a: [['Dogs! Obviously!', 'dogs'], ['Cats. They respect my space.', null], ['Both. All of them. Every animal.', 'dogs']] },
  { q: 'What\'s on your bucket list?', a: [['Seeing the northern lights.', 'travel'], ['Running a marathon.', 'sports'], ['Having a painting in a gallery.', 'art']] },
  { q: 'How do you unwind after a long day?', a: [['A yoga flow and tea.', 'yoga'], ['Gaming with friends.', 'gaming'], ['Taking photos on a sunset walk.', 'photo']] },
];
const DATE_MOMENTS = [
  { t: '😳 You knock your drink right into their lap!', o: [['😂 Laugh it off', 10, 'They laughed too. Ice broken!'], ['🙇 Apologize 50 times', 2, 'They said it\'s fine… five times.'], ['🫵 Blame the table', -10, 'They raised an eyebrow. Yikes.']] },
  { t: '🎶 Their favorite song comes on!', o: [['💃 Pull them up to dance', 12, 'Spontaneous! They loved it.'], ['🎤 Sing along loudly', 6, 'Off-key but charming.'], ['📱 Check your phone', -8, 'They noticed you checked out.']] },
  { t: '💸 The bill arrives.', o: [['💳 Treat them', 8, 'They promised to get the next one.'], ['🤝 Split it', 5, 'Fair and square.'], ['🫣 "Oh no, I forgot my wallet!"', -12, 'Classic. They are not amused.']] },
  { t: '🌧️ It suddenly starts pouring rain!', o: [['🌂 Share your umbrella', 10, 'Cozy and close. Very movie-like.'], ['🏃 Race for cover', 6, 'You both arrived soaked and giggling.'], ['😤 Complain about the weather', -4, 'Not your most charming moment.']] },
  { t: '🙈 Awkward silence…', o: [['❓ Ask about their family', 6, 'They lit up talking about their grandma.'], ['🤡 Tell a dad joke', 8, 'They groaned, then laughed.'], ['🫢 Overshare about your ex', -10, 'Way too much, way too soon.']] },
];
const GIFTS = [
  { id: 'flowers', e: '💐', n: 'Flowers', p: 30, g: 8, likes: ['plants', 'art'] }, { id: 'choc', e: '🍫', n: 'Chocolates', p: 20, g: 6, likes: ['cooking'] },
  { id: 'book', e: '📖', n: 'A book you picked', p: 25, g: 6, likes: ['books'] }, { id: 'game', e: '🎮', n: 'A new game', p: 60, g: 8, likes: ['gaming'] },
  { id: 'tickets', e: '🎟️', n: 'Concert tickets', p: 150, g: 12, likes: ['music', 'dancing'] }, { id: 'jewel', e: '💎', n: 'Jewelry', p: 400, g: 14, likes: [] },
  { id: 'trip', e: '🧳', n: 'Weekend getaway', p: 900, g: 20, likes: ['travel', 'hiking'] },
];
const RINGS = [{ id: 'silver', e: '💍', n: 'Silver band', p: 400, b: 0 }, { id: 'gold', e: '💍', n: 'Gold ring', p: 1500, b: .08 }, { id: 'diamond', e: '💎', n: 'Diamond ring', p: 6000, b: .15 }, { id: 'rose', e: '🌹', n: 'Rose-gold halo', p: 12000, b: .2 }];
const PROPOSE_SPOTS = [{ e: '🏠', n: 'At home, cozy and simple', b: 0, p: 0 }, { e: '🌳', n: 'At your favorite park', b: .05, p: 0 }, { e: '🌅', n: 'On the beach at sunset', b: .1, p: 200 }, { e: '🎡', n: 'At the top of the ferris wheel', b: .1, p: 50 }, { e: '💃', n: 'With a surprise flash mob', b: .03, p: 600, risky: true }];

Object.assign(OUTFITS, {
  tux_black: { n: 'Black Tux', slot: 'top', style: 'suit', c: '#1f1f26', c2: '#ffffff', p: 1100 },
  gown_lace: { n: 'Lace Wedding Gown', slot: 'top', style: 'gown', c: '#fffaf2', c2: '#f3e6d0', p: 1400 },
});

/* ---------- pets ---------- */
const PET_KINDS = {
  dog: { n: 'Dog', e: '🐶', life: 13, fee: 150 }, cat: { n: 'Cat', e: '🐱', life: 16, fee: 100 }, bunny: { n: 'Bunny', e: '🐰', life: 9, fee: 60 },
  hamster: { n: 'Hamster', e: '🐹', life: 3, fee: 25 }, parrot: { n: 'Parrot', e: '🦜', life: 40, fee: 300 }, turtle: { n: 'Turtle', e: '🐢', life: 60, fee: 80 },
  fishy: { n: 'Goldfish', e: '🐠', life: 6, fee: 20 }, lizard: { n: 'Lizard', e: '🦎', life: 12, fee: 90 }, pig: { n: 'Mini pig', e: '🐷', life: 15, fee: 220 },
  hedgehog: { n: 'Hedgehog', e: '🦔', life: 5, fee: 180 }, fox: { n: 'Fennec fox', e: '🦊', life: 12, fee: 900 }, horse: { n: 'Pony', e: '🐴', life: 28, fee: 2500, house: true },
};
const PET_NAMES = ['Biscuit', 'Mochi', 'Pickles', 'Luna', 'Waffles', 'Noodle', 'Pepper', 'Sprout', 'Bean', 'Ziggy', 'Pudding', 'Maple', 'Olive', 'Toast', 'Pumpkin', 'Kiwi', 'Clover', 'Nacho', 'Peanut', 'Sushi'];
const PET_PERS = ['Playful', 'Lazy', 'Cuddly', 'Chaotic', 'Shy', 'Brave', 'Dramatic', 'Snacky', 'Clever', 'Sassy'];
const PET_TRICKS = ['Sit', 'Spin', 'High five', 'Roll over', 'Play dead', 'Fetch your slippers', 'Dance', 'Sing'];
const PET_HATS = { bow: '🎀', crown: '👑', tophat: '🎩', shades: '🕶️', flower: '🌸' };
function addPet(kind, name, pers) {
  S.pets ||= []; const K = PET_KINDS[kind] || PET_KINDS.dog;
  const p = { uid: Math.random().toString(36).slice(2, 8), kind: PET_KINDS[kind] ? kind : 'dog', name: name || pick(PET_NAMES), age: 0, pers: pers || pick(PET_PERS), bond: 30, joy: 80, fed: S.day, tricks: [], hat: null };
  S.pets.push(p); S.flags.petOwner = 1; log(`🐾 Adopted ${p.name} the ${K.n.toLowerCase()}!`); return p;
}
window.addPet = addPet;

MIGRATIONS.push(() => {
  S.love ||= { likes: [], deck: [], deckDay: -1, matches: [], superDay: -1 };
  if (!S.pets) {
    S.pets = [];
    const own = k => S.owned.furn[k] || Object.values(S.home).some(r => r.items.some(i => i.id === k));
    [['dog', 'dog'], ['cat', 'cat'], ['bunny', 'bunny']].forEach(([f, k]) => { if (own(f)) addPet(k); });
  }
});

/* ---------- helpers ---------- */
const intChip = (id, hl) => `<span class="int ${hl ? 'hl' : ''}">${INTERESTS[id][0]} ${INTERESTS[id][1]}</span>`;
function giveInts(p) { if (!p.ints) p.ints = shuffle(Object.keys(INTERESTS)).slice(0, 3); return p.ints; }
const shared = p => giveInts(p).filter(i => S.love.likes.includes(i));
function candidate() {
  const c = npc(S.age); const min = S.age >= 18 ? 18 : 16, lo = Math.max(min, S.age - 6), hi = Math.max(lo, S.age + 6);
  c.ageOff = clamp(S.age + c.ageOff, lo, hi) - S.age;
  giveInts(c); c.bio = pick(BIOS); c.sign = pick(SIGNS); c.mi = rnd(1, 12);
  const jb = pick(JOBS.filter(j => j.minAge <= npcAge(c))); c.work = npcAge(c) < 18 ? 'Student' : jb ? jb.n : 'Student';
  c.compat = [rnd(38, 58), rnd(60, 76), rnd(77, 91), rnd(93, 99)][shared(c).length];
  return c;
}
const coupleArt = (P, bg, extra = '') => `<div class="couple" style="background:linear-gradient(160deg,${bg[0]},${bg[1]})">${avatarSVG(me(), { w: 90 })}<span class="ch">${extra || '💞'}</span>${avatarSVG(npcView(P), { w: 90 })}</div>`;

/* ---------- LOVE TAB ---------- */
let loveTab = 'dating';
function renderLove(v) {
  const tabs = { dating: '💘 Dating', wedding: '💒 Wedding', pets: '🐾 Pets', adopt: '👶 Adoption' };
  if (!(S.partner?.status === 'engaged')) delete tabs.wedding;
  if (!tabs[loveTab]) loveTab = 'dating';
  v.innerHTML = `<div class="love"><div class="chips love-tabs">${Object.entries(tabs).map(([k, n]) => `<button class="chip ${loveTab === k ? 'sel' : ''}" data-lt="${k}">${n}</button>`).join('')}</div><div class="love-body"></div></div>`;
  v.querySelectorAll('[data-lt]').forEach(b => b.onclick = () => { loveTab = b.dataset.lt; sfx('tap'); renderLove(v); });
  const body = v.querySelector('.love-body');
  ({ dating: datingView, wedding: weddingView, pets: petsView, adopt: adoptView })[loveTab](body);
}

/* ----- dating ----- */
function datingView(el) {
  if (S.age < 16) { el.innerHTML = `<div class="card center-card"><div style="font-size:64px">💌</div><h2>Dating unlocks at 16</h2><p class="muted">For now, focus on friends! (And maybe a pet? 🐾)</p></div>`; return; }
  if (S.partner) return partnerView(el);
  const L = S.love;
  if (L.likes.length < 3) return profileSetup(el);
  if (L.deckDay !== S.day) { L.deck = Array.from({ length: 8 }, candidate); L.deckDay = S.day; }
  const c = L.deck[0];
  el.innerHTML = `<div class="dating">
    <div class="card swipe-card"><div class="app-bar"><b>💘 Sparkd</b><small>${L.deck.length} profiles left today</small></div>
      ${c ? `<div class="profile" id="prof"><div class="pf-art">${avatarSVG(npcView(c), { w: 150 })}<span class="compat">${c.compat}% match</span></div>
        <h3>${esc(c.name.split(' ')[0])}, ${npcAge(c)}</h3><small class="muted">${esc(c.work)} · ${c.sign} · ${c.mi} mi away</small>
        <p class="pf-bio">"${esc(c.bio)}"</p><div class="ints">${c.ints.map(i => intChip(i, L.likes.includes(i))).join('')}</div></div>
        <div class="swipe-btns"><button class="sw-b no" data-s="no" title="Nope">✕</button><button class="sw-b star" data-s="super" title="Super like (1/day)" ${L.superDay === S.day ? 'disabled' : ''}>⭐</button><button class="sw-b yes" data-s="yes" title="Like">♥</button></div>`
      : `<div class="center-card"><div style="font-size:60px">😴</div><h3>You've seen everyone for today!</h3><p class="muted">New profiles tomorrow. Chat with your matches meanwhile.</p></div>`}
      <button class="link-btn" id="editProf">✏️ Edit my interests</button></div>
    <div class="card matches-card"><h3>💞 Matches <small>${L.matches.length}</small></h3>${L.matches.length ? `<div class="matches">${L.matches.map((m, i) => `<button class="match" data-m="${i}">${avatarSVG(npcView(m), { w: 56, face: true })}<div><b>${esc(m.name.split(' ')[0])}, ${npcAge(m)}</b><div class="relbar sm"><i style="width:${m.chem}%"></i></div><small>${m.chem >= 70 ? '🔥 Ready for something real' : m.chem >= 40 ? '😊 Ask them out!' : '💬 Keep chatting'}</small></div></button>`).join('')}</div>` : '<p class="muted small">Swipe right on people you like. If they like you back, it\'s a match!</p>'}
      <p class="muted small">Or meet people the old-fashioned way: in 🏙️ Town, the 🌳 park, or a 🪩 nightclub.</p></div></div>`;
  el.querySelector('#editProf').onclick = () => { S.love.likes = []; datingView(el); };
  el.querySelectorAll('[data-m]').forEach(b => b.onclick = () => chatMatch(+b.dataset.m));
  const prof = el.querySelector('#prof');
  const swipe = kind => {
    if (!c) return; sfx(kind === 'no' ? 'tap' : 'pop');
    prof.classList.add(kind === 'no' ? 'fly-l' : 'fly-r'); L.deck.shift();
    if (kind === 'super') L.superDay = S.day;
    if (kind !== 'no') {
      const chance = .22 + S.stats.looks / 260 + c.compat / 250 + (kind === 'super' ? .25 : 0);
      if (Math.random() < chance) {
        c.chem = kind === 'super' ? 30 : 15; c.msgDay = -1; c.msgs = 0; L.matches.unshift(c); L.matches.length = Math.min(L.matches.length, 8); S.flags.matched = 1;
        setTimeout(() => { confetti(40); sfx('win'); modal({ title: '💞 It\'s a match!', body: `${coupleArt(c, ['#ff9cc2', '#ffe1ee'])}<p>You and <b>${esc(c.name.split(' ')[0])}</b> liked each other!</p>`, buttons: [{ t: 'Keep swiping', cls: 'soft' }, { t: '💬 Say hi', cls: 'pink', fn: () => setTimeout(() => chatMatch(0), 30) }] }); }, 350);
      }
    }
    setTimeout(() => { refresh(); }, 330);
  };
  el.querySelectorAll('[data-s]').forEach(b => b.onclick = () => swipe(b.dataset.s));
  if (prof) { let x0 = null; prof.onpointerdown = e => x0 = e.clientX; prof.onpointerup = e => { if (x0 == null) return; const dx = e.clientX - x0; x0 = null; if (Math.abs(dx) > 60) swipe(dx > 0 ? 'yes' : 'no'); }; }
}
function profileSetup(el) {
  const pickd = new Set(S.love.likes);
  el.innerHTML = `<div class="card center-card"><div style="font-size:56px">💘</div><h2>Make your Sparkd profile</h2><p class="muted">Pick 3 things you love. Shared interests make matches (and dates) go better!</p>
    <div class="ints big">${Object.entries(INTERESTS).map(([k, [e, n]]) => `<button class="int pickable" data-k="${k}">${e} ${n}</button>`).join('')}</div><button class="btn pink" id="profGo" disabled>Start swiping 💘</button></div>`;
  const upd = () => { el.querySelectorAll('[data-k]').forEach(b => b.classList.toggle('hl', pickd.has(b.dataset.k))); el.querySelector('#profGo').disabled = pickd.size !== 3; };
  el.querySelectorAll('[data-k]').forEach(b => b.onclick = () => { const k = b.dataset.k; if (pickd.has(k)) pickd.delete(k); else if (pickd.size < 3) pickd.add(k); sfx('tap'); upd(); });
  el.querySelector('#profGo').onclick = () => { S.love.likes = [...pickd]; refresh(); };
  upd();
}
function chatMatch(i) {
  const m = S.love.matches[i]; if (!m) return;
  const lines = [`Hey! Love that you're into ${INTERESTS[S.love.likes[0]][1].toLowerCase()} 😊`, 'Hiii, how\'s your day going?', `So what's the best ${pick(['pizza topping', 'movie ever', 'vacation spot', 'snack'])}? Choose wisely.`];
  const opts = () => {
    const t = pick(m.ints);
    return shuffle([
      { t: `No way, ${INTERESTS[t][1].toLowerCase()}? Tell me everything! ${INTERESTS[t][0]}`, g: S.love.likes.includes(t) ? 14 : 9 },
      { t: pick(['Are you a parking ticket? Because you\'ve got FINE written all over you 😏', 'Do you believe in love at first swipe?', 'On a scale of 1–10 you\'re a 9, and I\'m the 1 you need 😌']), g: Math.random() < .5 ? 12 : -4 },
      { t: pick(['k', 'lol', 'wyd', 'u up?']), g: pick([1, -6]) },
    ]);
  };
  const today = m.msgDay === S.day ? m.msgs : 0;
  modal({
    cls: 'chat-modal', title: `💬 ${esc(m.name.split(' ')[0])}`,
    body: `<div class="chat-head">${avatarSVG(npcView(m), { w: 54, face: true })}<div><b>${esc(m.name)}</b><small>${m.ints.map(x => INTERESTS[x][0]).join(' ')} · chemistry</small><div class="relbar sm"><i class="chem" style="width:${m.chem}%"></i></div></div></div>
      <div class="bubbles"><p class="bub them">${esc(pick(lines))}</p></div><div class="replies"></div>`,
    buttons: [{ t: 'Close', cls: 'soft' }, { t: '🌹 Ask on a date', cls: 'pink', fn: () => { if (m.chem < 35) { toast('😅 Chat a bit more first! (chemistry 35+)'); return false; } setTimeout(() => planDate(m), 30); } }, { t: '🗑️ Unmatch', cls: 'soft', fn: () => { S.love.matches.splice(i, 1); } }],
    onOpen: el => {
      let n = today;
      const draw = () => {
        el.querySelector('.chem').style.width = m.chem + '%';
        if (n >= 3) { el.querySelector('.replies').innerHTML = '<p class="muted small">💤 They went to bed. Chat more tomorrow!</p>'; return; }
        const o = opts();
        el.querySelector('.replies').innerHTML = o.map((x, k) => `<button class="reply" data-k="${k}">${esc(x.t)}</button>`).join('');
        el.querySelectorAll('.reply').forEach(b => b.onclick = () => {
          const x = o[+b.dataset.k], bub = el.querySelector('.bubbles');
          bub.insertAdjacentHTML('beforeend', `<p class="bub me">${esc(x.t)}</p>`); m.chem = clamp(m.chem + x.g); n++; m.msgDay = S.day; m.msgs = n; sfx(x.g > 5 ? 'good' : x.g < 0 ? 'bad' : 'pop');
          el.querySelector('.replies').innerHTML = '<p class="typing">typing<span>.</span><span>.</span><span>.</span></p>';
          setTimeout(() => { if (!el.isConnected) return; bub.insertAdjacentHTML('beforeend', `<p class="bub them">${esc(x.g > 8 ? pick(['Haha okay I like you 😂', 'Omg same!!', 'Stoppp 🙈', 'You\'re fun. Keep going.']) : x.g > 0 ? pick(['Haha', 'Nice', 'Cool cool']) : pick(['…', 'um okay', 'that\'s a choice 😬']))}</p>`); bub.scrollTop = 1e9; draw(); save(); }, 800);
        });
      };
      draw();
    },
  });
}
function planDate(P, isPartner) {
  const t = dayState();
  if (isPartner && t.acts.date) return toast('💞 You already had a date today!');
  modal({
    title: `🌹 Where to, with ${esc(P.name.split(' ')[0])}?`, cls: 'wide', body: `<p class="muted small">Pick something they'd enjoy. ${giveInts(P).map(i => INTERESTS[i][0] + ' ' + INTERESTS[i][1]).join(' · ')}</p><div class="date-spots">${DATE_SPOTS.map((d, k) => `<button class="dspot" data-k="${k}" style="background:linear-gradient(160deg,${d.bg[0]}55,${d.bg[1]})"><i>${d.e}</i><b>${d.n}</b><small>${d.cost && S.age >= 18 ? fmt(d.cost) : 'Free'} · ${d.hrs}h</small>${d.likes.some(l => P.ints.includes(l)) ? '<em>💗 they\'d love this</em>' : ''}</button>`).join('')}</div>`,
    buttons: [{ t: 'Cancel', cls: 'soft' }],
    onOpen: (el, close) => el.querySelectorAll('.dspot').forEach(b => b.onclick = () => {
      const d = DATE_SPOTS[+b.dataset.k], c = S.age >= 18 ? d.cost : 0;
      if (late()) return toast('🌙 It\'s too late for a date. Tomorrow!');
      if (S.money < c) return toast('💸 Not enough money!');
      addMoney(-c); passTime(d.hrs * 60); if (isPartner) t.acts.date = 1; close(); setTimeout(() => dateScene(P, d, isPartner), 30);
    }),
  });
}
function dateScene(P, d, isPartner) {
  let chem = d.likes.some(l => P.ints.includes(l)) ? 12 : 3, step = 0;
  const qs = shuffle(DATE_Q).slice(0, 2), mom = pick(DATE_MOMENTS);
  modal({
    cls: 'ev-modal date-modal',
    body: `${coupleArt(P, d.bg, d.e)}<div class="ev-body"><small class="ev-kicker">${d.e} ${d.n} with ${esc(P.name.split(' ')[0])}</small><div class="date-meter"><span>💗</span><div class="relbar"><i class="dm"></i></div></div><div class="date-step"></div></div>`,
    buttons: [],
    onOpen: (el, close) => {
      const box = el.querySelector('.date-step'), meter = () => el.querySelector('.dm').style.width = clamp(chem * 2) + '%';
      const react = (g, txt, nx) => { chem += g; meter(); sfx(g > 6 ? 'good' : g < 0 ? 'bad' : 'pop'); box.innerHTML = `<p class="ev-text">${txt}</p><button class="btn pink" id="dn">Continue</button>`; box.querySelector('#dn').onclick = nx; };
      const ask = () => {
        if (step < 2) {
          const q = qs[step++];
          box.innerHTML = `<h3>"${q.q}"</h3><div class="ev-opts">${q.a.map((a, k) => `<button class="ev-opt" data-k="${k}"><span>${esc(a[0])}</span></button>`).join('')}</div>`;
          box.querySelectorAll('[data-k]').forEach(b => b.onclick = () => { const a = q.a[+b.dataset.k], hit = a[1] && P.ints.includes(a[1]); react(hit ? 15 : a[1] ? 6 : 2, hit ? `Their eyes light up. "Wait, me too!" ${INTERESTS[a[1]][0]}` : pick(['They nod and smile.', '"Interesting!" they say.', 'They laugh a little.']), step === 1 ? moment : finish); });
        }
      };
      const moment = () => {
        box.innerHTML = `<h3>${mom.t}</h3><div class="ev-opts">${mom.o.map((o, k) => `<button class="ev-opt" data-k="${k}"><span>${esc(o[0])}</span></button>`).join('')}</div>`;
        box.querySelectorAll('[data-k]').forEach(b => b.onclick = () => { const o = mom.o[+b.dataset.k]; react(o[1] + (S.stats.happy > 60 ? 2 : 0), o[2], ask2); });
      };
      const ask2 = () => { if (step < 2) return ask(); finish(); };
      const finish = () => {
        const great = chem >= 30, ok = chem >= 15;
        let html = `<h2>${great ? '💖 What a date!' : ok ? '🙂 That was nice' : '😬 That was… awkward'}</h2><p class="ev-text">${great ? pick(['You walked them home and they kissed you goodnight. 💋', 'You talked until the place closed.', 'They texted "home safe! when\'s round 2? 😊"']) : ok ? 'A pleasant time. Maybe a second date?' : 'They said they had an early morning. Hmm.'}</p>`;
        const btns = [];
        if (isPartner) { P.rel = clamp(P.rel + Math.round(chem / 2)); addStat('happy', great ? 6 : 2); html += `<div class="fxrow"><span class="pos">+${Math.round(chem / 2)} 💞</span></div>`; }
        else {
          P.chem = clamp(P.chem + chem); addStat('happy', great ? 5 : 1);
          html += `<div class="fxrow"><span class="${chem >= 15 ? 'pos' : 'neg'}">chemistry ${P.chem}</span></div>`;
          if (P.chem >= 70) btns.push(`<button class="btn pink big" id="official">💞 Ask them to be official</button>`);
        }
        log(`${d.e} ${d.n} with ${P.name}: ${great ? 'amazing' : ok ? 'nice' : 'awkward'}.`);
        box.innerHTML = html + btns.join('') + `<button class="btn ${btns.length ? 'soft' : 'pink'}" id="dEnd">Head home</button>`;
        box.querySelector('#dEnd').onclick = () => close();
        const of = box.querySelector('#official');
        if (of) of.onclick = () => {
          if (S.partner) return close();
          S.partner = { ...P, rel: 55, status: 'dating', since: S.age }; delete S.partner.chem; S.love.matches = S.love.matches.filter(m => m.id !== P.id);
          log(`💘 Started dating ${P.name}!`); confetti(80); sfx('win'); markYear('love');
          box.innerHTML = `<h2>💞 It's official!</h2><p class="ev-text">${esc(P.name.split(' ')[0])} said yes! You're now a couple.</p><button class="btn pink big" id="dEnd">Aww 🥰</button>`;
          box.querySelector('#dEnd').onclick = () => close();
        };
        markYear('love');
      };
      meter(); ask();
    },
  });
}
function partnerView(el) {
  const P = S.partner, st = P.status; giveInts(P);
  const stages = [['dating', '💘', 'Dating'], ['live', '🏠', 'Living together'], ['engaged', '💍', 'Engaged'], ['married', '💒', 'Married']];
  const cur = st === 'married' ? 3 : st === 'engaged' ? 2 : P.live ? 1 : 0;
  el.innerHTML = `<div class="card couple-card">${coupleArt(P, ['#ff9cc2', '#ffe1ee'], st === 'married' ? '💍' : '💞')}
    <h2>${esc(S.name)} & ${esc(P.name.split(' ')[0])}</h2><p class="muted">${st === 'married' ? 'Married' : st === 'engaged' ? 'Engaged' : 'Dating'}${P.since != null ? ` for ${S.age - P.since} year${S.age - P.since === 1 ? '' : 's'}` : ''} · ${P.ints.map(i => INTERESTS[i][0] + ' ' + INTERESTS[i][1]).join(' · ')}</p>
    <div class="rel-big"><span>💞</span><div class="relbar"><i style="width:${P.rel}%"></i></div><b>${Math.round(P.rel)}</b></div>
    <div class="stages">${stages.map((s, i) => `<span class="${i <= cur ? 'on' : ''}"><i>${s[1]}</i>${s[2]}</span>`).join('<b>›</b>')}</div>
    <div class="love-acts">
      <button class="lact" data-a="date"><i>🌹</i><b>Plan a date</b><small>${dayState().acts.date ? 'Done today' : 'Pick a place they love'}</small></button>
      <button class="lact" data-a="gift"><i>🎁</i><b>Give a gift</b><small>Surprise them</small></button>
      <button class="lact" data-a="talk"><i>💬</i><b>Deep talk</b><small>${dayState().acts.talk ? 'Done today' : 'Risky, but bonding'}</small></button>
      ${!P.live && st !== 'married' ? `<button class="lact" data-a="live"><i>🏠</i><b>Move in together</b><small>Needs 55+ 💞 and your own place</small></button>` : ''}
      ${st !== 'engaged' && st !== 'married' ? `<button class="lact pinkish" data-a="propose"><i>💍</i><b>Propose</b><small>Needs 60+ 💞</small></button>` : ''}
      ${st === 'engaged' ? `<button class="lact pinkish" data-a="plan"><i>💒</i><b>Plan the wedding</b><small>Venue, cake, music…</small></button>` : ''}
      ${st === 'married' && S.age <= 48 ? `<button class="lact" data-a="baby"><i>👶</i><b>Try for a baby</b><small>Uses ⚡</small></button>` : ''}
      <button class="lact" data-a="adopt"><i>🧸</i><b>Adopt a child</b><small>Grow your family</small></button>
      <button class="lact sad" data-a="split"><i>💔</i><b>${st === 'married' ? 'Divorce' : 'Break up'}</b><small>${st === 'married' ? 'Splits your cash 50/50' : 'End it'}</small></button>
    </div></div>`;
  el.querySelectorAll('[data-a]').forEach(b => b.onclick = ev => {
    const a = b.dataset.a, t = dayState();
    if (a === 'date') return planDate(P, true);
    if (a === 'gift') return giftPicker(P);
    if (a === 'talk') { if (t.acts.talk) return toast('💬 You already talked today.'); t.acts.talk = 1; passTime(60); const ok = Math.random() < .5 + P.rel / 200; P.rel = clamp(P.rel + (ok ? rnd(8, 14) : -rnd(4, 9))); sfx(ok ? 'good' : 'bad'); toast(ok ? pick(['💬 You talked about your dreams until 2am.', '💬 They opened up about their childhood. You feel closer.']) : pick(['💬 It turned into an argument about the dishes…', '💬 You disagreed about where to live someday.'])); markYear('love'); return refresh(); }
    if (a === 'live') { if (P.rel < 55) return toast('💞 Build a little more love first (55+).'); if (S.house.kind === 'parents') return toast('🏠 Get your own place first! (💰 Money → Housing)'); P.live = true; P.rel = clamp(P.rel + 10); addStat('happy', 6); log(`🏠 Moved in with ${P.name}.`); confetti(40); sfx('win'); toast(`🏠 ${esc(P.name.split(' ')[0])} moved in! They chip in on rent.`); return refresh(); }
    if (a === 'propose') return proposeFlow();
    if (a === 'plan') { loveTab = 'wedding'; return renderView(); }
    if (a === 'baby') { if (!useEnergy()) return; if (Math.random() < (S.age < 40 ? .55 : .25)) babyModal(); else toast('🍼 Not this time… try again!'); return refresh(); }
    if (a === 'adopt') { loveTab = 'adopt'; return renderView(); }
    if (a === 'split') return modal({ title: st === 'married' ? '💔 Get a divorce?' : '💔 Break up?', body: `<p>End things with ${esc(P.name)}?${st === 'married' ? ` The court splits your cash: you'd lose <b>${fmt(Math.max(0, S.money / 2))}</b>.` : ''}</p>`, buttons: [{ t: 'No, stay', cls: 'soft' }, { t: 'Yes', cls: 'pink', fn: () => { if (st === 'married' && S.money > 0) addMoney(-Math.round(S.money / 2)); log(`💔 ${st === 'married' ? 'Divorced' : 'Broke up with'} ${P.name}.`); S.partner = null; addStat('happy', -12); } }] });
  });
}
function giftPicker(P) {
  modal({
    title: `🎁 A gift for ${esc(P.name.split(' ')[0])}`, body: `<div class="gift-grid">${GIFTS.map((g, i) => `<button class="gft" data-i="${i}"><i>${g.e}</i><b>${g.n}</b><small>${fmt(g.p)}${g.likes.some(l => P.ints.includes(l)) ? ' · 💗' : ''}</small></button>`).join('')}</div>`, buttons: [{ t: 'Never mind', cls: 'soft' }],
    onOpen: (el, close) => el.querySelectorAll('.gft').forEach(b => b.onclick = ev => {
      const g = GIFTS[+b.dataset.i]; if (S.money < g.p) return toast('💸 Not enough money!');
      const love = g.likes.some(l => P.ints.includes(l)), gain = g.g + (love ? 8 : 0) - (dayState().acts['gift'] ? 6 : 0);
      addMoney(-g.p, ev); P.rel = clamp(P.rel + gain); dayState().acts.gift = 1; sfx('good'); floatText(ev, `+${gain} 💞`, 'good');
      toast(love ? `${g.e} ${esc(P.name.split(' ')[0])} LOVED it! "You know me so well!"` : `${g.e} "Aww, thank you!"`); log(`🎁 Gave ${P.name} ${g.n.toLowerCase()}.`); close();
    }),
  });
}
function proposeFlow() {
  const P = S.partner; if (!P) return;
  if (P.rel < 60) return toast('💞 Your relationship needs to be stronger first (60+).');
  let ring = 1, spot = 1;
  modal({
    title: '💍 Plan the proposal', cls: 'wide', body: `<h4>1. Pick a ring</h4><div class="chips" id="rings">${RINGS.map((r, i) => `<button class="chip" data-r="${i}">${r.e} ${r.n} · ${fmt(r.p)}</button>`).join('')}</div>
      <h4>2. Pick the moment</h4><div class="chips" id="spots">${PROPOSE_SPOTS.map((s, i) => `<button class="chip" data-s="${i}">${s.e} ${s.n}${s.p ? ` · ${fmt(s.p)}` : ''}</button>`).join('')}</div><p class="muted small" id="pTot"></p>`,
    buttons: [{ t: 'Not yet', cls: 'soft' }, { t: '💍 Pop the question', cls: 'pink', fn: () => {
      const R = RINGS[ring], Sp = PROPOSE_SPOTS[spot], cost = R.p + Sp.p; if (S.money < cost) { toast(`💸 You need ${fmt(cost)}.`); return false; }
      addMoney(-cost); const yes = Math.random() < clamp(P.rel / 100 * .75 + R.b + Sp.b + (P.live ? .08 : 0) - (Sp.risky && P.ints.includes('dancing') === false ? .1 : 0), .05, .97);
      setTimeout(() => {
        if (yes) { P.status = 'engaged'; P.rel = clamp(P.rel + 10); log(`💍 Got engaged to ${P.name} ${Sp.n.toLowerCase()}!`); confetti(140); sfx('win'); S.flags.engaged = 1; modal({ title: '💍 They said YES!', body: `${coupleArt(P, ['#ffd1e6', '#fff4f8'], R.e)}<p>${Sp.e} ${Sp.n}… and they said yes! Time to plan the wedding.</p>`, buttons: [{ t: '💒 Plan the wedding', cls: 'pink', fn: () => { loveTab = 'wedding'; setTimeout(() => go('love'), 30); } }] }); }
        else { P.rel = clamp(P.rel - 15); addMoney(Math.round(R.p / 2)); addStat('happy', -10); sfx('bad'); modal({ title: '😢 "I… I\'m not ready."', body: `<p>${esc(P.name.split(' ')[0])} said no, for now. You returned the ring for ${fmt(R.p / 2)}.</p>`, buttons: [{ t: 'Ouch' }] }); }
      }, 30);
    } }],
    onOpen: el => {
      const draw = () => { el.querySelectorAll('[data-r]').forEach(b => b.classList.toggle('sel', +b.dataset.r === ring)); el.querySelectorAll('[data-s]').forEach(b => b.classList.toggle('sel', +b.dataset.s === spot)); el.querySelector('#pTot').textContent = `Total: ${fmt(RINGS[ring].p + PROPOSE_SPOTS[spot].p)} · fancier rings and moments improve your odds`; };
      el.querySelectorAll('[data-r]').forEach(b => b.onclick = () => { ring = +b.dataset.r; sfx('tap'); draw(); });
      el.querySelectorAll('[data-s]').forEach(b => b.onclick = () => { spot = +b.dataset.s; sfx('tap'); draw(); });
      draw();
    },
  });
}

/* ----- wedding planner ----- */
const WED = {
  venue: [{ id: 'hall', e: '🏛️', n: 'City hall', p: 150, m: 1 }, { id: 'yard', e: '🌳', n: 'Backyard garden', p: 1500, m: 3, out: 1 }, { id: 'chapel', e: '💒', n: 'Chapel', p: 4000, m: 5 }, { id: 'beach', e: '🏖️', n: 'Beach at sunset', p: 8000, m: 7, out: 1 }, { id: 'roof', e: '🌃', n: 'Rooftop gala', p: 15000, m: 7 }, { id: 'castle', e: '🏰', n: 'Fairytale castle', p: 40000, m: 10 }],
  food: [{ e: '🍕', n: 'Pizza party', pp: 15, m: 1 }, { e: '🍖', n: 'BBQ buffet', pp: 35, m: 2 }, { e: '🍽️', n: 'Three-course dinner', pp: 80, m: 4 }, { e: '🦞', n: 'Chef\'s tasting menu', pp: 160, m: 6 }],
  cake: [{ e: '🧁', n: 'Cupcake tower', p: 300, m: 2 }, { e: '🎂', n: 'Classic 3-tier', p: 900, m: 4 }, { e: '🍰', n: 'Towering 6-tier', p: 3000, m: 6 }],
  music: [{ e: '📱', n: 'A playlist', p: 0, m: 0 }, { e: '🎧', n: 'DJ', p: 1200, m: 3 }, { e: '🎻', n: 'String quartet', p: 3000, m: 4 }, { e: '🎷', n: 'Live band', p: 4000, m: 5 }],
  flowers: [{ e: '🌼', n: 'Wildflowers', p: 200, m: 1 }, { e: '🌹', n: 'Rose arch', p: 1500, m: 3 }, { e: '🌸', n: 'Cherry blossom tunnel', p: 5000, m: 6 }],
  theme: [{ n: 'Blush', c: ['#ffb3cf', '#fff0f6'] }, { n: 'Lavender', c: ['#c9a7ff', '#f4ecff'] }, { n: 'Sage', c: ['#9fd1a8', '#effaf0'] }, { n: 'Gold', c: ['#f5c84c', '#fff8dc'] }, { n: 'Classic', c: ['#e8e2ea', '#ffffff'] }],
  extras: { photo: { e: '📸', n: 'Photographer', p: 1500, m: 2 }, tent: { e: '⛺', n: 'Rain tent', p: 800, m: 0 }, fireworks: { e: '🎆', n: 'Fireworks', p: 2500, m: 3 }, doves: { e: '🕊️', n: 'Dove release', p: 600, m: 1 } },
};
function wedPlan() { return S.wedPlan ||= { venue: 1, guests: 40, food: 1, cake: 1, music: 1, flowers: 1, theme: 0, extras: {} }; }
function wedCost(w = wedPlan()) {
  const ven = WED.venue[w.venue], venP = ven.id === 'chapel' && townHas('chapel') ? 1000 : ven.p;
  return venP + w.guests * WED.food[w.food].pp + WED.cake[w.cake].p + WED.music[w.music].p + WED.flowers[w.flowers].p + Object.keys(w.extras).reduce((s, k) => s + WED.extras[k].p, 0);
}
const wedMagic = (w = wedPlan()) => WED.venue[w.venue].m + WED.food[w.food].m + WED.cake[w.cake].m + WED.music[w.music].m + WED.flowers[w.flowers].m + Object.keys(w.extras).reduce((s, k) => s + WED.extras[k].m, 0) + Math.min(4, Math.floor(w.guests / 40)) + (S.pets?.length ? 1 : 0);
function weddingView(el) {
  const w = wedPlan(), P = S.partner, th = WED.theme[w.theme].c, cost = wedCost(), magic = wedMagic();
  const row = (k, lab) => `<div class="wrow"><h4>${lab}</h4><div class="wopts">${WED[k].map((o, i) => `<button class="wopt ${w[k] === i ? 'sel' : ''}" data-k="${k}" data-i="${i}"><i>${o.e || '🎨'}</i><b>${o.n}</b><small>${o.pp ? fmt(o.pp) + '/guest' : o.c ? '' : fmt(k === 'venue' && o.id === 'chapel' && townHas('chapel') ? 1000 : o.p)}</small>${o.c ? `<span class="swt" style="background:linear-gradient(90deg,${o.c[0]},${o.c[1]})"></span>` : ''}</button>`).join('')}</div></div>`;
  el.innerHTML = `<div class="wed-plan">
    <div class="card wed-hero" style="background:linear-gradient(160deg,${th[0]},${th[1]})"><div class="wh-art"><span>${WED.venue[w.venue].e}</span>${coupleArt(P, ['transparent', 'transparent'], WED.flowers[w.flowers].e)}<span>${WED.cake[w.cake].e}</span></div>
      <div class="wh-sum"><h2>${esc(S.name)} & ${esc(P.name.split(' ')[0])}'s wedding</h2><div class="wh-stats"><span>💰 <b>${fmt(cost)}</b><small>total</small></span><span>✨ <b>${magic}</b><small>magic</small></span><span>👥 <b>${w.guests}</b><small>guests</small></span></div>
      <button class="btn pink big" id="holdWed" ${S.money < cost ? 'disabled' : ''}>${S.money < cost ? `Need ${fmt(cost - S.money)} more` : '💒 Hold the wedding!'}</button></div></div>
    <div class="card">${row('venue', '📍 Venue')}<div class="wrow"><h4>👥 Guests: <b id="gN">${w.guests}</b></h4><input type="range" min="10" max="250" step="10" value="${w.guests}" id="gSl" class="slider"/></div>${row('food', '🍽️ Food')}${row('cake', '🎂 Cake')}${row('music', '🎵 Music')}${row('flowers', '💐 Flowers')}${row('theme', '🎨 Color theme')}
      <div class="wrow"><h4>✨ Extras</h4><div class="chips">${Object.entries(WED.extras).map(([k, x]) => `<button class="chip ${w.extras[k] ? 'sel' : ''}" data-x="${k}">${x.e} ${x.n} · ${fmt(x.p)}</button>`).join('')}</div></div>
      <p class="muted small">👗 Tip: buy a Lace Wedding Gown or Black Tux in the 🛍️ Shop to wear on the big day. More guests means more gifts!</p></div></div>`;
  el.querySelectorAll('[data-k]').forEach(b => b.onclick = () => { w[b.dataset.k] = +b.dataset.i; sfx('tap'); weddingView(el); save(); });
  el.querySelectorAll('[data-x]').forEach(b => b.onclick = () => { const k = b.dataset.x; w.extras[k] ? delete w.extras[k] : w.extras[k] = 1; sfx('tap'); weddingView(el); save(); });
  el.querySelector('#gSl').oninput = e => { w.guests = +e.target.value; el.querySelector('#gN').textContent = w.guests; };
  el.querySelector('#gSl').onchange = () => weddingView(el);
  el.querySelector('#holdWed').onclick = () => holdWedding();
}
// replaces the old one-click wedding: the People tab and the town chapel open the planner
function wedding() { loveTab = 'wedding'; go('love'); }
function holdWedding() {
  const w = wedPlan(), P = S.partner, cost = wedCost(), V = WED.venue[w.venue], th = WED.theme[w.theme].c;
  if (S.money < cost) return toast('💸 Not enough money!');
  addMoney(-cost); passTime(8 * 60); let magic = wedMagic();
  const fit = S.owned.outfit.includes('gown_lace') ? 'gown_lace' : S.owned.outfit.includes('suit_white') ? 'suit_white' : S.owned.outfit.includes('tux_black') ? 'tux_black' : S.outfit.top;
  const myV = { ...me(), outfit: { ...S.outfit, top: fit } }, pV = { ...npcView(P), outfit: { ...P.outfit, top: pick(['tux_black', 'gown_lace', 'suit_navy']) } };
  const art = (mid = '💕') => `<div class="couple wed" style="background:linear-gradient(160deg,${th[0]},${th[1]})"><span class="wv">${V.e}</span>${avatarSVG(myV, { w: 96 })}<span class="ch">${mid}</span>${avatarSVG(pV, { w: 96 })}<div class="guests">${'🧑‍🤝‍🧑'.repeat(Math.min(6, Math.ceil(w.guests / 40)))}</div></div>`;
  const EVENTS = [
    { t: '💍 The ring bearer can\'t find the rings!', o: [['🔎 Search calmly', 2, 'Found them in the flower girl\'s pocket. Everyone laughed.'], ['🧵 Use a ring pop instead', 3, 'Iconic. Guests are still talking about it.'], ['😱 Panic', -2, 'A little chaos, but the show went on.']] },
    { t: '😬 Your ex showed up uninvited!', o: [['🤝 Welcome them graciously', 3, 'Classy. Even your ex teared up.'], ['🚪 Have security escort them out', 1, 'Handled. Moving on.'], ['🎤 Call them out in your vows', -4, 'Dramatic… and a bit much.']] },
    { t: '🎂 The cake is leaning like the Tower of Pisa!', o: [['🍰 Embrace it', 2, '"It has character!"'], ['🔪 Cut it early', 1, 'Dessert first? Nobody complained.']] },
  ];
  const ev = V.out && !w.extras.tent && Math.random() < .4 ? { t: '🌧️ Oh no, it starts raining!', o: [['💃 Dance in the rain', S.stats.happy > 55 ? 4 : 1, 'Soaked, laughing, and the most magical photos ever.'], ['🏃 Move everyone inside', -1, 'A bit cramped, but cozy.']] } : Math.random() < .55 ? pick(EVENTS) : null;
  modal({
    cls: 'ev-modal wed-modal', body: `<div class="wed-art">${art()}</div><div class="ev-body wed-step"></div>`, buttons: [],
    onOpen: (el, close) => {
      const box = el.querySelector('.wed-step'), next = [];
      const say = (title, txt, then) => { box.innerHTML = `<h2>${title}</h2><p class="ev-text">${txt}</p><button class="btn pink big" id="wn">Continue</button>`; box.querySelector('#wn').onclick = then; };
      const choose = (title, opts, then) => { box.innerHTML = `<h2>${title}</h2><div class="ev-opts">${opts.map((o, k) => `<button class="ev-opt" data-k="${k}"><span>${esc(o[0])}</span></button>`).join('')}</div>`; box.querySelectorAll('[data-k]').forEach(b => b.onclick = () => { const o = opts[+b.dataset.k]; magic += o[1]; sfx(o[1] > 0 ? 'good' : 'bad'); say(o[1] >= 0 ? '✨' : '😅', o[2], then); }); };
      const s1 = () => say(`${V.e} The big day!`, `${w.guests} guests fill the ${V.n.toLowerCase()}. ${WED.flowers[w.flowers].e} ${WED.flowers[w.flowers].n} everywhere. ${esc(P.name.split(' ')[0])} looks stunning.`, ev ? () => choose(ev.t, ev.o, s2) : s2);
      const s2 = () => choose('💌 Your vows', [['Heartfelt: "You are my home."', 4, 'Not a dry eye in the house.'], ['Funny: "I promise to share my fries. Sometimes."', 3, 'The whole room burst out laughing.'], ['A poem you wrote yourself', rnd(1, 5), 'Your partner squeezed your hand the whole time.']], s3);
      const s3 = () => {
        box.innerHTML = '<h2>💃 First dance</h2><div class="wd-game mg-timing"></div>';
        const g = box.querySelector('.wd-game'), timers = [];
        const api = { prog: () => { }, every: (f, ms) => { const h = setInterval(f, ms); timers.push(h); return h; }, later: (f, ms) => { const h = setTimeout(f, ms); timers.push(h); return h; }, stop: () => timers.forEach(h => { clearInterval(h); clearTimeout(h); }), done: sc => { api.stop(); magic += Math.round(sc * 5); say(sc > .7 ? '🌟 Flawless!' : sc > .3 ? '💞 Sweet and wobbly' : '😂 Two left feet', sc > .7 ? 'You glided across the floor like pros.' : 'Nobody cared about the steps. They cared about the smiles.', s4); } };
        ENGINES.timing(g, 'dance', api);
      };
      const s4 = () => choose('🎂 Cutting the cake', [['🎂 Feed each other sweetly', 2, 'Adorable. The photographer got it.'], ['😈 Smash it in their face', Math.random() < .5 ? 4 : -3, pick(['They smashed you right back. Legendary.', 'They were NOT expecting that. Frosting in their hair…'])]], finish);
      const finish = () => {
        const max = 45, pct = clamp(magic / max * 100), gifts = Math.round(w.guests * rnd(40, 90) * (.6 + pct / 100));
        P.status = 'married'; P.live = true; P.rel = clamp(P.rel + 20 + Math.round(pct / 10)); addStat('happy', 12 + Math.round(pct / 10)); addMoney(gifts);
        S.flags.wedMagic = Math.max(S.flags.wedMagic || 0, pct); S.wedPlan = null; S.flags.wedding = 1;
        log(`💒 Married ${P.name} at the ${V.n.toLowerCase()}! Magic ${Math.round(pct)}%, gifts ${fmt(gifts)}.`); confetti(200); sfx('win');
        el.querySelector('.wed-art').innerHTML = art(w.extras.fireworks ? '🎆' : '💍');
        box.innerHTML = `<small class="ev-kicker">Just married!</small><h2>💒 ${esc(S.name)} & ${esc(P.name.split(' ')[0])}</h2><div class="magic"><span>✨ Wedding magic</span><div class="relbar"><i style="width:${pct}%"></i></div><b>${Math.round(pct)}%</b></div>
          <p class="ev-text">${pct >= 80 ? 'Guests are calling it the wedding of the century.' : pct >= 50 ? 'A beautiful day everyone will remember.' : 'Small, sweet and full of love.'}</p><div class="fxrow"><span class="pos">🎁 +${fmt(gifts)} in gifts</span><span class="pos">+💞</span><span class="pos">+$8,000/yr household</span></div>
          <div class="pbtns center"><button class="btn" id="honey">✈️ Plan a honeymoon</button><button class="btn pink" id="wEnd">🥂 Cheers!</button></div>`;
        box.querySelector('#wEnd').onclick = () => close();
        box.querySelector('#honey').onclick = () => { close(); setTimeout(() => { actCat = 'self'; go('day'); setTimeout(() => document.querySelector('.vac-card')?.scrollIntoView({ behavior: 'smooth' }), 100); toast('✈️ Pick your honeymoon destination below!'); }, 30); };
      };
      s1();
    },
  });
}

/* ----- pets ----- */
function shelterPets() {
  if (S.shelter?.day !== S.day) S.shelter = { day: S.day, pets: Array.from({ length: 4 }, () => { const k = pick(Object.keys(PET_KINDS).filter(k => k !== 'horse' || Math.random() < .3)); return { kind: k, name: pick(PET_NAMES), age: rnd(0, Math.min(6, PET_KINDS[k].life - 1)), pers: pick(PET_PERS) }; }) };
  return S.shelter.pets;
}
function petsView(el) {
  const pets = S.pets, sh = shelterPets(), t = dayState();
  el.innerHTML = `${pets.length ? `<div class="card"><h3>🐾 Your pets <small>${pets.length}/5</small></h3><div class="pets">${pets.map((p, i) => { const K = PET_KINDS[p.kind]; return `<div class="pet-card"><div class="pet-art"><span class="pet-e bob">${K.e}</span>${p.hat ? `<span class="pet-hat">${PET_HATS[p.hat]}</span>` : ''}</div>
      <b>${esc(p.name)}</b><small>${K.n} · ${p.age} yr${p.age === 1 ? '' : 's'} · ${p.pers}</small>
      <div class="perf"><span>😊</span><div class="relbar sm"><i style="width:${p.joy}%"></i></div></div><div class="perf"><span>💗</span><div class="relbar sm"><i style="width:${p.bond}%"></i></div></div>
      ${p.tricks.length ? `<small class="tricks">🎓 ${p.tricks.join(', ')}</small>` : ''}
      <div class="pet-acts"><button class="btn sm" data-p="feed:${i}" ${p.fed === S.day ? 'disabled' : ''}>🍖 ${p.fed === S.day ? 'Fed' : 'Feed'}</button><button class="btn sm" data-p="play:${i}" ${t.acts['pp' + p.uid] ? 'disabled' : ''}>🎾 Play</button><button class="btn sm" data-p="trick:${i}" ${t.acts['pt' + p.uid] ? 'disabled' : ''}>🎓 Train</button><button class="btn sm soft" data-p="hat:${i}">🎀</button><button class="btn sm soft" data-p="vet:${i}">🩺</button>${p.bond >= 60 ? `<button class="btn sm pink" data-p="show:${i}" ${S.flags.petShow === S.age ? 'disabled' : ''}>🏆 Show</button>` : ''}</div></div>`; }).join('')}</div></div>` : ''}
    <div class="card"><h3>🏠 Paws & Whiskers Shelter <small>new friends every day</small></h3><p class="muted small">${S.age < 18 ? 'You\'ll need to ask your parents first!' : 'Adoption fees help the shelter care for more animals.'}</p>
      <div class="shelter">${sh.map((p, i) => { const K = PET_KINDS[p.kind]; return `<div class="sh-pet"><span class="pet-e">${K.e}</span><b>${esc(p.name)}</b><small>${K.n} · ${p.age} yr · ${p.pers}</small><button class="btn sm pink" data-adopt="${i}" ${p.gone ? 'disabled' : ''}>${p.gone ? '🏡 Adopted' : `Adopt ${S.age < 18 ? '' : '· ' + fmt(K.fee)}`}</button></div>`; }).join('')}</div></div>`;
  el.querySelectorAll('[data-adopt]').forEach(b => b.onclick = () => {
    const sp = sh[+b.dataset.adopt], K = PET_KINDS[sp.kind];
    if (S.pets.length >= 5) return toast('🐾 Five pets is plenty!');
    if (K.house && S.house.kind !== 'own') return toast('🐴 A pony needs a home with a yard. Buy or build a house first!');
    if (S.age < 18) { if (t.acts.askPet) return toast('🙅 Your parents already said no today.'); t.acts.askPet = 1; if (S.age < 6 || Math.random() < .45) { sfx('bad'); toast(pick(['👩 "We\'ll talk about it when you\'re older."', '👨 "Who\'s going to walk it? You?"', '👩 "Maybe for your birthday…"'])); return refresh(); } }
    else { if (S.money < K.fee) return toast('💸 Not enough money!'); addMoney(-K.fee); }
    modal({
      title: `🐾 Adopting ${K.e}`, body: `<p>${S.age < 18 ? 'Your parents said YES! 🎉 ' : ''}What will you name your new ${K.n.toLowerCase()}?</p><label class="lbl">Name<input id="petName" maxlength="14" value="${esc(sp.name)}"/></label>`,
      buttons: [{ t: 'Welcome home! 🏡', cls: 'pink', fn: () => { const p = addPet(sp.kind, ($('#petName').value.trim() || sp.name).slice(0, 14), sp.pers); p.age = sp.age; sp.gone = 1; confetti(50); sfx('win'); } }],
    });
  });
  el.querySelectorAll('[data-p]').forEach(b => b.onclick = ev => {
    const [a, i] = b.dataset.p.split(':'), p = S.pets[+i], K = PET_KINDS[p.kind];
    if (a === 'feed') { p.fed = S.day; p.joy = clamp(p.joy + 15); sfx('pop'); floatText(ev, '🍖', 'good'); }
    if (a === 'play') { t.acts['pp' + p.uid] = 1; passTime(30); p.joy = clamp(p.joy + 12); p.bond = clamp(p.bond + rnd(4, 8)); addStat('happy', 2, ev); toast(`${K.e} ${pick([`${p.name} did zoomies around the room!`, `${p.name} brought you a toy.`, `You and ${p.name} played until you were both sleepy.`])}`); markYear('pet'); }
    if (a === 'trick') { t.acts['pt' + p.uid] = 1; passTime(30); const learn = Math.random() < .35 + p.bond / 200 && p.tricks.length < PET_TRICKS.length; p.bond = clamp(p.bond + 3); if (learn) { const tr = PET_TRICKS.find(x => !p.tricks.includes(x)); p.tricks.push(tr); sfx('win'); toast(`🎓 ${p.name} learned "${tr}"!`); } else toast(`🎓 ${p.name} ${pick(['is getting there…', 'tilted their head at you.', 'ate the treat and walked away.'])}`); }
    if (a === 'vet') { if (S.money < 80) return toast('💸 A vet visit costs $80.'); addMoney(-80, ev); p.joy = clamp(p.joy + 5); p.vet = S.age; toast(`🩺 ${p.name} got a clean bill of health!`); }
    if (a === 'hat') return modal({ title: `🎀 Dress up ${esc(p.name)}`, body: `<div class="chips center">${Object.entries(PET_HATS).map(([k, e]) => `<button class="chip" data-h="${k}">${e}</button>`).join('')}<button class="chip" data-h="">None</button></div><p class="muted small">Accessories are $20 each.</p>`, buttons: [{ t: 'Done', cls: 'soft' }], onOpen: (el2, close) => el2.querySelectorAll('[data-h]').forEach(x => x.onclick = () => { if (x.dataset.h && S.money < 20) return toast('💸 $20 please!'); if (x.dataset.h) addMoney(-20); p.hat = x.dataset.h || null; sfx('pop'); close(); }) });
    if (a === 'show') {
      S.flags.petShow = S.age; passTime(180); const sc = p.bond / 100 * .6 + p.tricks.length * .06 + (p.hat ? .05 : 0) + Math.random() * .3;
      const place = sc > .85 ? 1 : sc > .65 ? 2 : sc > .5 ? 3 : 0, prize = [0, 1500, 600, 250][place];
      if (prize) { addMoney(prize); confetti(60); sfx('win'); S.flags.petRibbon = 1; }
      modal({ title: '🏆 Pet show results', body: `<div style="font-size:70px">${K.e}${place ? ['', '🥇', '🥈', '🥉'][place] : ''}</div><p>${place ? `${esc(p.name)} took <b>${['', '1st', '2nd', '3rd'][place]} place</b> and won ${fmt(prize)}!` : `${esc(p.name)} sniffed the judge and wandered off. No ribbon this year.`}</p>`, buttons: [{ t: 'Good pet!' }] });
      log(`🏆 ${p.name} competed in the pet show${place ? ` and won ${['', '1st', '2nd', '3rd'][place]} place` : ''}.`);
    }
    refresh();
  });
}

/* ----- adoption ----- */
const ADOPT_Q = [
  { q: 'Your child has a fever at 2am. What do you do?', a: ['Check their temperature, give fluids and call the nurse line', 'Wait until morning and see', 'Google it and panic'] },
  { q: 'Your child yells "I hate you!" after you say no to candy.', a: ['Stay calm, keep the boundary, hug it out later', 'Give them the candy so they stop', 'Yell back louder'] },
  { q: 'How will you balance work and family?', a: ['Plan our schedule and ask family and friends for help', 'Work will always come first', 'Kids are pretty independent, right?'] },
  { q: 'Why do you want to adopt?', a: ['I have love and a stable home to share with a child', 'I need someone to help with chores', 'All my friends have kids now'] },
  { q: 'How will you talk about their birth family?', a: ['Honestly and kindly, when they\'re ready', 'Never bring it up', 'Make up a cool story'] },
  { q: 'Your teen wants to dye their hair blue.', a: ['Talk it through and help them do it safely', 'Absolutely not, ever', 'Secretly dye it green while they sleep'] },
];
function adoptReqs() {
  return [
    ['Age 21 or older', S.age >= 21], ['At least $5,000 saved', S.money >= 5000], ['Your own place (not with parents)', S.house?.kind !== 'parents'],
    ['No crimes in the last 5 years', !(S.record || []).some(r => S.age - r.age < 5)], ['Not in jail', !S.jail],
  ];
}
function adoptView(el) {
  const reqs = adoptReqs(), ok = reqs.every(r => r[1]), A = S.adopt;
  el.innerHTML = `<div class="card adopt-card"><div class="adopt-hero"><span>🏡</span><span>🧸</span><span>💛</span></div><h2>Lifetown Family Services</h2><p class="muted">Give a child a loving forever home. The application fee is $2,500.</p>
    <div class="reqs">${reqs.map(r => `<span class="${r[1] ? 'ok' : 'no'}">${r[1] ? '✅' : '❌'} ${r[0]}</span>`).join('')}${S.partner?.status === 'married' ? '<span class="ok">💞 Married couples get a boost</span>' : ''}</div>
    ${A?.status === 'pending' ? `<div class="pending"><b>📬 Application under review</b><small>A caseworker will call you on day ${A.due}. (Today is day ${S.day}.)</small></div>`
      : A?.status === 'denied' && A.age === S.age ? `<div class="pending no"><b>📭 Not approved this time</b><small>${A.why} You can reapply next year.</small></div>`
      : `<button class="btn pink big" id="applyBtn" ${ok ? '' : 'disabled'}>📝 Start an application</button>`}
    ${S.kids.filter(k => k.adopted).length ? `<p class="muted small">💛 Adopted: ${S.kids.filter(k => k.adopted).map(k => esc(k.name)).join(', ')}</p>` : ''}</div>`;
  const b = el.querySelector('#applyBtn'); if (b) b.onclick = adoptApply;
}
function adoptApply() {
  if (S.money < 2500) return toast('💸 The fee is $2,500.');
  const qs = shuffle(ADOPT_Q).slice(0, 3); let pref = 'kid', sib = false, good = 0, step = 0, tidy = 0;
  modal({
    cls: 'ev-modal', body: `<div class="ev-art" style="background:linear-gradient(160deg,#ffe29a,#fff6dc)"><span class="ev-e">📝</span><div class="ev-me">${avatarSVG(me(), { w: 70 })}</div></div><div class="ev-body ad-step"></div>`, buttons: [],
    onOpen: (el, close) => {
      const box = el.querySelector('.ad-step');
      const s1 = () => {
        box.innerHTML = `<small class="ev-kicker">Step 1 of 3 · Your family</small><h2>Who would you like to welcome?</h2><div class="chips">${[['baby', '👶 Baby (0–2)'], ['kid', '🧒 Child (3–9)'], ['teen', '🧑 Teen (10–15)']].map(([k, n]) => `<button class="chip ${pref === k ? 'sel' : ''}" data-p="${k}">${n}</button>`).join('')}</div><label class="tog"><input type="checkbox" id="sib" ${sib ? 'checked' : ''}/> Open to siblings 👫</label><button class="btn pink big" id="n1">Next</button>`;
        box.querySelectorAll('[data-p]').forEach(x => x.onclick = () => { pref = x.dataset.p; s1(); });
        box.querySelector('#sib').onchange = e => sib = e.target.checked;
        box.querySelector('#n1').onclick = s2;
      };
      const s2 = () => {
        if (step >= qs.length) return s3();
        const q = qs[step], order = shuffle([0, 1, 2]);
        box.innerHTML = `<small class="ev-kicker">Step 2 of 3 · Interview (${step + 1}/3)</small><h2>${q.q}</h2><div class="ev-opts">${order.map(k => `<button class="ev-opt" data-k="${k}"><span>${esc(q.a[k])}</span></button>`).join('')}</div>`;
        box.querySelectorAll('[data-k]').forEach(x => x.onclick = () => { if (x.dataset.k === '0') good++; step++; sfx('tap'); s2(); });
      };
      const s3 = () => {
        const mess = shuffle(['🧦', '🍕', '📦', '🥤', '🧸', '🗑️', '👟', '📚']).slice(0, 6);
        box.innerHTML = `<small class="ev-kicker">Step 3 of 3 · Home visit</small><h2>🔔 The caseworker is almost here! Tidy up!</h2><div class="timer"><i></i></div><div class="mess-room">${mess.map((m, i) => `<button class="mess" style="left:${rnd(4, 86)}%;top:${rnd(8, 78)}%" data-i="${i}">${m}</button>`).join('')}</div>`;
        const bar = box.querySelector('.timer i'), t0 = Date.now(); let done = false;
        const end = () => { if (done) return; done = true; clearInterval(h); submit(); };
        const h = setInterval(() => { if (!el.isConnected) return clearInterval(h); const p = 1 - (Date.now() - t0) / 7000; bar.style.width = Math.max(0, p * 100) + '%'; if (p <= 0) end(); }, 100);
        box.querySelectorAll('.mess').forEach(x => x.onclick = () => { x.remove(); tidy++; sfx('pop'); if (tidy >= mess.length) end(); });
      };
      const submit = () => {
        addMoney(-2500);
        const score = good + tidy / 6 + (S.partner?.status === 'married' ? 1 : 0) + (S.money > 20000 ? .5 : 0) + (S.house.kind === 'own' ? .5 : 0) + (S.kids.length ? .3 : 0);
        S.adopt = { status: 'pending', due: S.day + 2, chance: clamp(.15 + score * .19, .1, .95), pref, sib, age: S.age };
        log('📝 Applied to adopt a child.'); sfx('good');
        box.innerHTML = `<small class="ev-kicker">Submitted!</small><h2>📬 Application sent</h2><p class="ev-text">Interview: ${good}/3 great answers · Home: ${tidy}/6 tidied.<br>A caseworker will call you in about 2 days.</p><button class="btn pink big" id="adOk">Fingers crossed 🤞</button>`;
        box.querySelector('#adOk').onclick = () => close();
      };
      s1();
    },
  });
}
function adoptCheck() {
  const A = S.adopt; if (!A || A.status !== 'pending' || S.day < A.due || modalOpen) return;
  if (Math.random() > A.chance) { A.status = 'denied'; A.age = S.age; A.why = pick(['They want to see more stability first.', 'Another family was a better fit this time.', 'Your interview answers worried them a little.']); modal({ title: '📭 Adoption update', body: `<p>We're sorry. ${A.why}</p>`, buttons: [{ t: 'Okay' }] }); return; }
  const [lo, hi] = { baby: [0, 2], kid: [3, 9], teen: [10, 15] }[A.pref];
  const kid = () => { const look = { skin: pick(SKINS), hairC: pick(HAIR_COLORS.slice(0, 6)), hair: pick(HAIR_STYLES), eyes: pick(EYE_COLORS) }; return { name: pick(FIRST), look, outfit: { ...STARTER_OUTFIT }, age: rnd(lo, hi), likes: pick(['dinosaurs', 'drawing', 'soccer', 'space', 'music', 'baking', 'bugs', 'video games']), pers: pick(['shy at first', 'super chatty', 'a little troublemaker', 'gentle', 'very funny']) }; };
  const opts = [[kid()], [kid()], A.sib ? [kid(), kid()] : [kid()]];
  A.status = 'done';
  modal({
    title: '📞 You\'ve been approved!', cls: 'wide', body: `<p>The caseworker has some children who'd love to meet you.</p><div class="cands">${opts.map((g, i) => `<button class="cand" data-i="${i}">${g.map(k => avatarSVG({ look: k.look, outfit: k.outfit, age: k.age, happy: 85 }, { w: 70 })).join('')}<b>${g.map(k => esc(k.name)).join(' & ')}</b><small>${g.map(k => `age ${k.age}, ${k.pers}, loves ${k.likes}`).join('<br>')}</small></button>`).join('')}</div>`,
    buttons: [],
    onOpen: (el, close) => el.querySelectorAll('.cand').forEach(b => b.onclick = () => {
      const g = opts[+b.dataset.i];
      g.forEach(k => { S.kids.push({ name: k.name, look: k.look, outfit: k.outfit, born: S.age - k.age, adopted: true }); log(`💛 Adopted ${k.name} (age ${k.age})!`); });
      S.flags.adopted = 1; addStat('happy', 15); confetti(120); sfx('win'); close();
      setTimeout(() => modal({ title: '💛 Welcome to the family!', body: `<div class="meet">${g.map(k => avatarSVG({ look: k.look, outfit: k.outfit, age: k.age, happy: 95 }, { w: 90 })).join('')}${avatarSVG(me(), { w: 90 })}</div><p>${g.map(k => esc(k.name)).join(' and ')} ${g.length > 1 ? 'are' : 'is'} home!</p>`, buttons: [{ t: '🤗 Group hug' }] }), 30);
    }),
  });
}

/* ---------- daily + yearly hooks ---------- */
const _prevNewDay3 = window.onNewDay;
window.onNewDay = () => {
  _prevNewDay3?.(); if (!S) return;
  (S.pets || []).forEach(p => { if (p.fed < S.day - 1) p.joy = clamp(p.joy - 12); });
  const gone = (S.pets || []).filter(p => p.joy <= 0);
  if (gone.length) { S.pets = S.pets.filter(p => p.joy > 0); gone.forEach(p => log(`💔 ${p.name} ran away after being neglected.`)); setTimeout(() => modal({ title: '💔 A pet ran away', body: `<p>${gone.map(p => esc(p.name)).join(' and ')} ran off to find a family who'd feed them. Remember to feed your pets every day!</p>`, buttons: [{ t: 'I\'ll do better' }] }), 800); }
  setTimeout(adoptCheck, 1200);
};
YEAR_MONEY.push(lines => {
  let net = 0;
  (S.pets || []).forEach(p => { p.age++; if (p.joy > 60) addStat('happy', 2); });
  const died = (S.pets || []).filter(p => p.age > PET_KINDS[p.kind].life + rnd(-1, 1));
  if (died.length) { S.pets = S.pets.filter(p => !died.includes(p)); died.forEach(p => { lines.push(`🌈 ${esc(p.name)} crossed the rainbow bridge at ${p.age}. You'll always remember them.`); addStat('happy', -8); }); }
  if (S.pets?.length && S.age >= 18 && !S.jail) { const c = S.pets.length * 300; net -= c; lines.push(`🐾 Pet food & care: <b class="neg">-${fmt(c)}</b>`); }
  if (S.partner?.live && S.partner.status !== 'married' && S.house.kind === 'rent' && !S.jail) { const c = Math.round(S.house.rent / 2); net += c; lines.push(`🏠 ${esc(S.partner.name.split(' ')[0])} paid half the rent: <b class="pos">+${fmt(c)}</b>`); }
  return net;
});
window.renderLove = renderLove;
