/* ================= PHONE TAB: Lifegram (scroll + post) · messages · app shortcuts ================= */

const CELEBS = [{ n: 'Nova Starr', h: 'novastarr', e: '🎤', v: 1 }, { n: 'Chef Remy Bloom', h: 'chefremy', e: '👨‍🍳', v: 1 }, { n: 'Sir Whiskers', h: 'sirwhiskers', e: '🐱', v: 1, pet: 1 }, { n: 'Jax Rivera', h: 'jaxplays', e: '🎮', v: 1 }, { n: 'Lifetown Daily', h: 'lifetowndaily', e: '📰', v: 1 }, { n: 'Mila Moon', h: 'milamoon', e: '💄', v: 1 }];
const POST_KINDS = {
  selfie: { e: '🤳', n: 'Selfie', bg: ['#ffc7dd', '#ffe9f2'], caps: ['Feeling cute, might delete later', 'New me, who dis', 'Main character energy ✨', 'Sunday glow'], tags: ['#selfie', '#glowup', '#nofilter', '#mood'] },
  food: { e: '🍳', n: 'Food pic', bg: ['#ffe29a', '#fff6dc'], caps: ['Made this from scratch 🥹', 'Chef\'s kiss', 'Rate my dinner 1–10', 'Grandma would be proud'], tags: ['#homecooking', '#foodie', '#yum'] },
  pet: { e: '🐾', n: 'Pet pic', bg: ['#c9f0e2', '#f0fff8'], caps: ['Look at this little face', 'The real boss of the house', 'Not pictured: the mess they made', 'Best friend ever'], tags: ['#petsoflifegram', '#cute', '#bestfriend'] },
  travel: { e: '✈️', n: 'Travel throwback', bg: ['#a9d8ff', '#e4f3ff'], caps: ['Take me back 🌴', 'Core memory unlocked', 'Wish you were here', 'Passport stamp collector'], tags: ['#travel', '#wanderlust', '#tbt'] },
  ootd: { e: '👗', n: 'Outfit of the day', bg: ['#d8c3ff', '#f4ecff'], caps: ['Fit check ✅', 'Dressed for the job I want', 'Thrifted? Maybe. Iconic? Definitely.', 'Closet said yes'], tags: ['#ootd', '#fashion', '#style'] },
  home: { e: '🏡', n: 'Home tour', bg: ['#ffd9c2', '#fff4ec'], caps: ['Home sweet home', 'Finally finished decorating!', 'Cozy corner reveal', 'Interior design era'], tags: ['#hometour', '#cozy', '#interiordesign'] },
  work: { e: '💼', n: 'Work life', bg: ['#cfd8e6', '#f0f4fa'], caps: ['Grind never stops', 'Another day, another dollar', 'Love what I do 💪', 'Office snacks were elite today'], tags: ['#worklife', '#hustle', '#career'] },
  thought: { e: '💭', n: 'Deep thought', bg: ['#fff', '#f6f0ff'], caps: ['Why do we park in driveways and drive on parkways?', 'Be the person your dog thinks you are.', 'Hot take: breakfast for dinner is elite.', 'Grateful for the little things today.'], tags: ['#thoughts', '#life', '#vibes'] },
};
const FILTERS = { none: ['Normal', ''], warm: ['Warm', 'sepia(.25) saturate(1.3)'], cool: ['Cool', 'hue-rotate(-15deg) saturate(1.1) brightness(1.05)'], retro: ['Retro', 'sepia(.6) contrast(1.1)'], dreamy: ['Dreamy', 'brightness(1.1) saturate(1.4) blur(.3px)'] };
const COMMENTS = ['obsessed 😍', 'stop this is so cute', 'ICONIC', 'need this energy', 'okay but where is this??', '🔥🔥🔥', 'love this for you', 'the vibes are immaculate', 'teach me your ways', 'saving this', 'LMAO', 'goals honestly'];
const HATERS = ['mid 😐', 'ratio', 'who asked', 'seen better tbh'];
MIGRATIONS.push(() => { S.social ||= { handle: (S.name + S.fam).toLowerCase().replace(/[^a-z0-9]/g, '') + rnd(1, 99), followers: rnd(3, 20), posts: [], day: -1, today: 0, ms: 0 }; });

const phoneLocked = () => S.jail ? '🔒 Your phone was confiscated when you went to prison.' : (S.flags.grounded || -1) >= S.day ? '🙅 You\'re grounded. Your parents took your phone!' : S.age < 8 ? '🧸 You\'re too young for a phone. Ask again when you\'re 8!' : '';
let phoneApp = 'home', gramView = 'feed', feed = [], gramDraft = null;
const nf = n => n >= 1e6 ? (n / 1e6).toFixed(1).replace('.0', '') + 'M' : n >= 1e4 ? Math.round(n / 1000) + 'K' : n >= 1000 ? (n / 1000).toFixed(1).replace('.0', '') + 'K' : String(n);

function photoArt(kind, opts = {}) {
  const K = POST_KINDS[kind] || POST_KINDS.selfie, bg = opts.bg || K.bg;
  let inner = '';
  const who = opts.view || me();
  if (kind === 'selfie' || kind === 'ootd') inner = `<div class="ph-av">${avatarSVG(who, { w: kind === 'ootd' ? 130 : 160 })}</div>${kind === 'selfie' ? '<span class="ph-st" style="left:10%;top:12%">✨</span><span class="ph-st" style="right:12%;top:22%">💖</span>' : ''}`;
  else if (kind === 'food') inner = `<span class="ph-big">${opts.e || pick(['🍝', '🍜', '🥗', '🍰', '🍣', '🥞', '🌮'])}</span><span class="ph-st" style="left:14%;bottom:14%">🍴</span>`;
  else if (kind === 'pet') inner = `<span class="ph-big bob">${opts.e || pick(['🐶', '🐱', '🐰', '🐹'])}</span>${opts.hat ? `<span class="ph-hat">${opts.hat}</span>` : ''}`;
  else if (kind === 'travel') inner = `<span class="ph-big">${opts.e || pick(['🗼', '🏝️', '🗽', '🏔️', '🏯'])}</span><span class="ph-st" style="right:10%;top:12%">☀️</span>`;
  else if (kind === 'home') inner = `<span class="ph-big">${opts.e || '🛋️'}</span><span class="ph-st" style="left:12%;bottom:12%">🪴</span><span class="ph-st" style="right:12%;bottom:14%">💡</span>`;
  else if (kind === 'work') inner = `<span class="ph-big">${opts.e || '💼'}</span><span class="ph-st" style="right:12%;top:14%">☕</span>`;
  else inner = `<p class="ph-quote">"${esc(opts.cap || '')}"</p>`;
  return `<div class="photo" style="background:linear-gradient(160deg,${bg[0]},${bg[1]});${opts.filter ? `filter:${FILTERS[opts.filter][1]}` : ''}">${inner}</div>`;
}
function genPost() {
  const r = Math.random(), f = S.friends.length && r < .45 ? pick(S.friends) : null, P = S.partner && r > .9 ? S.partner : null;
  if (r > .82 && r < .9) return { ad: 1, id: Math.random() };
  if (f || P) {
    const p = f || P, kind = pick(['selfie', 'food', 'pet', 'travel', 'ootd', 'thought']), K = POST_KINDS[kind];
    return { id: Math.random(), who: p.name, handle: p.name.toLowerCase().replace(/[^a-z]/g, '').slice(0, 12), av: npcView(p), kind, cap: pick(K.caps), tag: pick(K.tags), likes: rnd(8, 400), friend: p.id, mine: P ? '💞' : '🤝' };
  }
  const c = pick(CELEBS), kind = c.pet ? 'pet' : c.h === 'chefremy' ? 'food' : c.h === 'lifetowndaily' ? 'thought' : pick(['selfie', 'ootd', 'travel']), K = POST_KINDS[kind];
  const cap = c.h === 'lifetowndaily' ? pick([`Breaking: ${esc(S.townName)} named "coziest town of the year" 🏆`, 'Local goose steals entire baguette. Police baffled.', 'Weather update: perfect day for a picnic ☀️', `New café opening downtown in ${esc(S.townName)}!`]) : pick(K.caps);
  const av = npc(rnd(20, 35)); av.ageOff = 25 - S.age;
  return { id: Math.random(), who: c.n, handle: c.h, verified: 1, celebE: c.e, av: npcView(av), kind, cap, tag: pick(K.tags), likes: rnd(20000, 900000), e: c.pet ? '🐱' : undefined, hat: c.pet ? '👑' : undefined };
}

/* ---------- PHONE TAB ---------- */
function renderPhone(v) {
  const lock = phoneLocked();
  v.innerHTML = `<div class="phone-wrap"><div class="phone"><div class="ph-status"><span>${clockStr()}</span><span class="notch"></span><span>📶 🔋</span></div><div class="ph-screen" id="phScreen"></div><button class="ph-home" id="phHome" title="Home"></button></div>
    <div class="phone-side card"><h3>📱 ${esc(S.name)}'s phone</h3>${S.age >= 13 ? `<p>📸 <b>@${esc(S.social.handle)}</b>${S.social.verified ? ' ✔️' : ''}</p><p class="big-num">${nf(S.social.followers)}<small> followers</small></p><p class="muted small">${S.social.posts.length} posts · ${S.social.followers >= 100000 ? '🌟 Influencer: brands pay you every year!' : `Next milestone: ${nf([100, 1000, 10000, 100000, 1000000].find(m => m > S.social.followers) || 1e7)}`}</p>` : '<p class="muted small">Lifegram unlocks at 13.</p>'}</div></div>`;
  $('#phHome').onclick = () => { phoneApp = 'home'; sfx('tap'); renderPhone(v); };
  const scr = $('#phScreen');
  if (lock) { scr.innerHTML = `<div class="ph-lock"><div>📵</div><p>${lock}</p></div>`; return; }
  ({ home: phoneHome, gram: gramApp, msgs: msgApp, games: gamesApp })[phoneApp](scr, v);
}
function phoneHome(scr, v) {
  const apps = [
    ['gram', '📸', 'Lifegram', S.age >= 13, '#ff8fb7,#ffb36b'], ['sparkd', '💘', 'Sparkd', S.age >= 16, '#ff6f91,#ff9cc2'], ['msgs', '💬', 'Messages', true, '#5ad17a,#8fe0a8'],
    ['games', '🎮', 'Games', true, '#7a6fff,#b3a6ff'], ['stonks', '📈', 'Stonks', S.age >= 18, '#2c9c6a,#8fe0c2'], ['maps', '🗺️', 'Maps', S.age >= 18, '#5aa0e6,#a9d8ff'],
    ['homes', '🏡', 'Homes', S.age >= 18, '#ffb38f,#ffd9c2'], ['music', '🎵', 'Music', true, '#ff5c8a,#c39bff'], ['camera', '📷', 'Camera', true, '#555,#999'],
    ['weather', '🌤️', 'Weather', true, '#8fd3ff,#d8f0ff'], ['bank', '🏦', 'Bank', S.age >= 18, '#c9a14c,#ffe29a'], ['pets', '🐾', 'Petz', true, '#8fe0c2,#d8f5d0'],
  ];
  const si = window.seasonInfo?.() || {};
  scr.innerHTML = `<div class="ph-homescr"><div class="ph-clock"><b>${clockStr()}</b><small>${si.e || ''} Day ${S.day} · ${si.title || ''}</small></div>
    <div class="ph-apps">${apps.map(([id, e, n, ok, g]) => `<button class="ph-app ${ok ? '' : 'off'}" data-app="${id}"><i style="background:linear-gradient(145deg,${g})">${e}</i><small>${n}</small></button>`).join('')}</div></div>`;
  scr.querySelectorAll('[data-app]').forEach(b => b.onclick = () => {
    const id = b.dataset.app; if (b.classList.contains('off')) return toast('🔞 Not old enough for that app yet!');
    sfx('tap');
    if (['gram', 'msgs', 'games'].includes(id)) { phoneApp = id; if (id === 'gram') gramView = 'feed'; return renderPhone(v); }
    if (id === 'sparkd') { loveTab = 'dating'; return go('love'); }
    if (id === 'pets') { loveTab = 'pets'; return go('love'); }
    if (id === 'stonks' || id === 'bank') { moneyTab = 'invest'; return go('money'); }
    if (id === 'maps') { moneyTab = 'move'; return go('money'); }
    if (id === 'homes') { moneyTab = 'house'; return go('money'); }
    if (id === 'music') return window.openMusic?.();
    if (id === 'camera') return window.photoBooth?.();
    if (id === 'weather') return modal({ title: '🌤️ Forecast', body: `<div class="forecast">${[0, 1, 2, 3, 4].map(i => { const d = S.day + i, w = weatherOf(d), s = seasonOf(d); return `<span><small>${i ? 'Day ' + d : 'Today'}</small><i>${{ petals: '🌸', rain: '🌧️', clear: '☀️', leaves: '🍂', snow: '❄️' }[w]}</i><small>${s.n}</small></span>`; }).join('')}</div><p class="muted small">Rain waters your garden for you!</p>`, buttons: [{ t: 'Nice' }] });
  });
}
function gramApp(scr, v) {
  const G = S.social;
  scr.innerHTML = `<div class="gram"><div class="gram-top"><b>Lifegram</b><span>${gramView === 'feed' ? '❤️ 💬' : ''}</span></div><div class="gram-body" id="gBody"></div>
    <div class="gram-nav"><button data-g="feed" class="${gramView === 'feed' ? 'on' : ''}">🏠</button><button data-g="post" class="${gramView === 'post' ? 'on' : ''}">➕</button><button data-g="me" class="${gramView === 'me' ? 'on' : ''}">👤</button></div></div>`;
  scr.querySelectorAll('[data-g]').forEach(b => b.onclick = () => { gramView = b.dataset.g; gramDraft = null; sfx('tap'); gramApp(scr, v); });
  const body = scr.querySelector('#gBody');
  if (gramView === 'feed') {
    if (!feed.length) feed = Array.from({ length: 6 }, genPost);
    const card = p => p.ad ? `<div class="gpost ad"><div class="gp-head"><span class="gp-av ad">🎁</span><b>Lifetown Rewards</b><small>Sponsored</small></div><div class="photo" style="background:linear-gradient(160deg,#6a4cff,#ff7fd1)"><span class="ph-big">❓</span></div><div class="gp-foot"><button class="btn sm pink" data-quiz="1">${dayState().acts.adQuiz ? '✅ Played today' : 'Tap to win a prize!'}</button></div></div>`
      : `<div class="gpost" data-id="${p.id}"><div class="gp-head"><span class="gp-av">${p.celebE ? p.celebE : avatarSVG(p.av, { w: 34, face: true })}</span><b>${esc(p.handle)}${p.verified ? ' <i class="ver">✔</i>' : ''}</b><small>${p.mine || ''}</small></div>
        <div class="gp-ph">${photoArt(p.kind, { view: p.av, cap: p.cap, e: p.e, hat: p.hat })}<span class="burst">❤️</span></div>
        <div class="gp-acts"><button class="heart ${p.liked ? 'on' : ''}">${p.liked ? '❤️' : '🤍'}</button><button class="cmt">💬</button><button class="shr">📤</button></div>
        <div class="gp-foot"><b>${nf(p.likes + (p.liked ? 1 : 0))} likes</b><p><b>${esc(p.handle)}</b> ${esc(p.cap)} <span class="tag">${p.tag}</span></p>${p.myC ? `<p><b>${esc(G.handle)}</b> ${p.myC}</p>` : ''}<div class="quick-c hidden">${['😍', '🔥', '😂', '👏', '💯'].map(e => `<button>${e}</button>`).join('')}</div></div></div>`;
    body.innerHTML = feed.map(card).join('') + '<p class="muted small center gram-more">Loading more…</p>';
    const wire = () => {
      body.querySelectorAll('.gpost[data-id]').forEach(el => {
        if (el.dataset.w) return; el.dataset.w = 1;
        const p = feed.find(x => String(x.id) === el.dataset.id);
        const like = () => {
          if (p.liked) return; p.liked = true; sfx('pop'); el.querySelector('.heart').textContent = '❤️'; el.querySelector('.heart').classList.add('on');
          el.querySelector('.gp-foot b').textContent = nf(p.likes + 1) + ' likes';
          const bu = el.querySelector('.burst'); bu.classList.remove('go'); void bu.offsetWidth; bu.classList.add('go');
          if (p.friend) { const f = S.friends.find(x => x.id === p.friend) || (S.partner?.id === p.friend ? S.partner : null); if (f) f.rel = clamp(f.rel + 1); }
          S.flags.likes = (S.flags.likes || 0) + 1; if (S.flags.likes % 5 === 0) addStat('happy', 1); markYear('social');
        };
        el.querySelector('.heart').onclick = like;
        el.querySelector('.gp-ph').ondblclick = like;
        let tap = 0; el.querySelector('.gp-ph').onclick = () => { const n = Date.now(); if (n - tap < 300) like(); tap = n; };
        el.querySelector('.cmt').onclick = () => el.querySelector('.quick-c').classList.toggle('hidden');
        el.querySelector('.shr').onclick = () => toast('📤 Sent to your friends!');
        el.querySelectorAll('.quick-c button').forEach(b => b.onclick = () => { p.myC = b.textContent; el.querySelector('.quick-c').insertAdjacentHTML('beforebegin', `<p><b>${esc(G.handle)}</b> ${b.textContent}</p>`); el.querySelector('.quick-c').classList.add('hidden'); sfx('pop'); if (p.friend) { const f = S.friends.find(x => x.id === p.friend); if (f) f.rel = clamp(f.rel + 2); } });
      });
      body.querySelectorAll('[data-quiz]').forEach(b => b.onclick = () => { if (dayState().acts.adQuiz) return toast('✅ Come back tomorrow for another!'); dayState().acts.adQuiz = 1; quiz('🎁 Lifegram Rewards'); });
    };
    wire();
    body.onscroll = () => {
      if (body.scrollTop + body.clientHeight < body.scrollHeight - 220) return;
      const more = Array.from({ length: 4 }, genPost); feed.push(...more); if (feed.length > 60) feed.splice(0, 4);
      body.querySelector('.gram-more').insertAdjacentHTML('beforebegin', more.map(card).join('')); wire();
      S.flags.scrolled = (S.flags.scrolled || 0) + 4;
    };
  } else if (gramView === 'me') {
    body.innerHTML = `<div class="gprof"><div class="gp-pic">${avatarSVG(me(), { w: 80, face: true })}</div><div class="gp-nums"><span><b>${G.posts.length}</b>posts</span><span><b>${nf(G.followers)}</b>followers</span><span><b>${nf(120 + S.friends.length * 3)}</b>following</span></div></div>
      <p class="gp-bio"><b>${esc(S.name)} ${esc(S.fam)}</b>${G.verified ? ' <i class="ver">✔</i>' : ''}<br>${cityOf().flag} ${esc(cityName())} · ${stageOf(S.age).e} ${S.age}${S.job ? ' · ' + jobOf(S.job.id).e + ' ' + esc(jobTitle()) : ''}</p>
      <div class="ggrid">${G.posts.length ? G.posts.map(p => `<div class="gcell">${photoArt(p.kind, { cap: p.cap, filter: p.filter, e: p.e, hat: p.hat })}<span>❤️ ${nf(p.likes)}</span></div>`).join('') : '<p class="muted small center">No posts yet. Tap ➕ to share your first!</p>'}</div>`;
  } else postView(body, scr, v);
}
function postView(body, scr, v) {
  const G = S.social, t = dayState();
  if (G.day !== S.day) { G.day = S.day; G.today = 0; }
  if (G.today >= 3) { body.innerHTML = '<div class="ph-lock"><div>🛑</div><p>You\'ve posted 3 times today. Don\'t want to spam your followers! Come back tomorrow.</p></div>'; return; }
  const opts = { selfie: true, ootd: S.age >= 2, food: !!t.cooked, pet: !!S.pets?.length, travel: !!Object.keys(S.flags.trips || {}).length, home: S.house?.kind === 'own', work: !!S.job, thought: true };
  if (!gramDraft) {
    body.innerHTML = `<div class="gpost-new"><h4>What are you sharing?</h4><div class="kinds">${Object.entries(POST_KINDS).map(([k, K]) => `<button class="kind ${opts[k] ? '' : 'off'}" data-k="${k}"><i>${K.e}</i><small>${K.n}</small>${opts[k] ? '' : `<em>${{ food: 'cook first', pet: 'need a pet', travel: 'take a trip', home: 'own a home', work: 'get a job' }[k]}</em>`}</button>`).join('')}</div></div>`;
    body.querySelectorAll('[data-k]').forEach(b => b.onclick = () => {
      const k = b.dataset.k; if (!opts[k]) return toast('🔒 Not yet! ' + b.querySelector('em').textContent);
      const K = POST_KINDS[k], pet = k === 'pet' ? pick(S.pets) : null;
      gramDraft = { kind: k, filter: 'none', caps: shuffle(K.caps).slice(0, 3).map(c => c + ' ' + shuffle(K.tags).slice(0, 2).join(' ')), cap: 0, e: k === 'food' ? (t.cooked || '').split(' ')[0] : pet ? PET_KINDS[pet.kind].e : k === 'travel' ? VACATIONS.find(d => S.flags.trips[d.id])?.art?.split(' ')[0] : k === 'work' ? jobOf(S.job.id).e : k === 'home' ? S.house.e : undefined, hat: pet?.hat ? PET_HATS[pet.hat] : undefined };
      sfx('tap'); postView(body, scr, v);
    });
    return;
  }
  const D = gramDraft;
  body.innerHTML = `<div class="gpost-new"><div class="gp-ph">${photoArt(D.kind, { filter: D.filter, cap: D.caps[D.cap].replace(/#\w+/g, '').trim(), e: D.e, hat: D.hat })}</div>
    <div class="chips filt">${Object.entries(FILTERS).map(([k, f]) => `<button class="chip ${D.filter === k ? 'sel' : ''}" data-f="${k}">${f[0]}</button>`).join('')}</div>
    <h4>Caption</h4><div class="caps">${D.caps.map((c, i) => `<button class="capt ${D.cap === i ? 'sel' : ''}" data-c="${i}">${esc(c)}</button>`).join('')}</div>
    <div class="pbtns center"><button class="btn soft" id="gBack">↩ Back</button><button class="btn pink" id="gShare">📤 Share</button></div></div>`;
  body.querySelectorAll('[data-f]').forEach(b => b.onclick = () => { D.filter = b.dataset.f; sfx('tap'); postView(body, scr, v); });
  body.querySelectorAll('[data-c]').forEach(b => b.onclick = () => { D.cap = +b.dataset.c; sfx('tap'); postView(body, scr, v); });
  body.querySelector('#gBack').onclick = () => { gramDraft = null; postView(body, scr, v); };
  body.querySelector('#gShare').onclick = () => sharePost(body, scr, v);
}
function sharePost(body, scr, v) {
  const G = S.social, D = gramDraft; gramDraft = null; G.today++; passTime(15);
  const kindX = { selfie: .7 + S.stats.looks / 100, ootd: .6 + S.stats.looks / 120 + S.owned.outfit.length / 100, food: 1.1, pet: 1.5, travel: 1.2, home: 1.1, work: .8, thought: .7 }[D.kind];
  let likes = Math.round((4 + G.followers * (rnd(6, 16) / 100) + S.friends.length * 2) * kindX * (D.filter === 'none' ? 1 : 1.08) * (S.city === 'la' ? 1.5 : 1));
  const viral = Math.random() < .05 + (G.followers < 500 ? .03 : 0); if (viral) likes = likes * rnd(8, 20) + 500;
  const gain = Math.max(1, Math.round(likes * (rnd(8, 25) / 100))), before = G.followers;
  G.followers += gain; S.flags.posts = (S.flags.posts || 0) + 1; markYear('social');
  const cap = D.caps[D.cap]; G.posts.unshift({ kind: D.kind, cap, likes, filter: D.filter, e: D.e, hat: D.hat, day: S.day }); G.posts.length = Math.min(G.posts.length, 30);
  if (viral) { S.flags.viral = 1; log(`🚀 Your Lifegram post went viral: ${nf(likes)} likes!`); }
  body.innerHTML = `<div class="gpost-new posted"><div class="gp-ph">${photoArt(D.kind, { filter: D.filter, cap: cap.replace(/#\w+/g, '').trim(), e: D.e, hat: D.hat })}<span class="burst go">❤️</span></div>
    <p class="like-count">❤️ <b id="lc">0</b> likes</p><div class="live-c"></div><p class="muted small center" id="gainTxt"></p><button class="btn pink" id="gDone" disabled>Nice!</button></div>`;
  const lc = body.querySelector('#lc'), t0 = Date.now(), cbox = body.querySelector('.live-c');
  const tick = setInterval(() => {
    if (!body.isConnected) return clearInterval(tick);
    const p = Math.min(1, (Date.now() - t0) / 2600); lc.textContent = nf(Math.round(likes * (1 - Math.pow(1 - p, 3))));
    if (Math.random() < .2 && cbox.children.length < 4) { const hater = Math.random() < .08; cbox.insertAdjacentHTML('beforeend', `<p class="${hater ? 'neg' : ''}"><b>${esc(pick(FIRST).toLowerCase())}${rnd(1, 99)}</b> ${hater ? pick(HATERS) : pick(COMMENTS)}</p>`); }
    if (p >= 1) {
      clearInterval(tick); sfx(viral ? 'win' : 'good'); if (viral) confetti(80);
      body.querySelector('#gainTxt').innerHTML = `${viral ? '🚀 <b>VIRAL!</b> ' : ''}+${nf(gain)} followers · now ${nf(G.followers)}`;
      body.querySelector('#gDone').disabled = false; addStat('happy', viral ? 6 : 2); save(); renderHUD();
      milestone(before, G.followers);
    }
  }, 80);
  body.querySelector('#gDone').onclick = () => { gramView = 'me'; gramApp(scr, v); };
}
function milestone(a, b) {
  const G = S.social, hit = m => a < m && b >= m;
  if (hit(100)) toast('🎉 100 followers on Lifegram!');
  if (hit(10000)) { G.verified = true; S.flags.verified = 1; modal({ title: '✔️ You\'re verified!', body: '<p>Lifegram gave you the blue check. You\'re officially a big deal.</p>', buttons: [{ t: '😎' }] }); }
  if (hit(1000) || hit(10000) || hit(100000) || hit(1000000)) {
    const big = b >= 100000 ? 20 : b >= 10000 ? 6 : 1, offers = [
      { e: '🥤', n: 'Glow Juice energy drink', p: 600 * big, fx: { happy: -3 }, d: 'Pays well… tastes like batteries.' },
      { e: '🥐', n: 'A cute local bakery', p: 200 * big, fx: { happy: 3 }, d: 'You actually love this place.' },
      { e: '👗', n: 'Pastel Closet fashion', p: 350 * big, outfit: 1, d: 'Free outfit + cash.' }];
    modal({
      title: '🤝 A brand wants to work with you!', body: `<p class="muted">You hit ${nf(b)} followers. Pick a sponsorship:</p><div class="cands">${offers.map((o, i) => `<button class="cand" data-i="${i}"><span style="font-size:38px">${o.e}</span><b>${o.n}</b><small>${o.d}</small><b class="pos">+${fmt(o.p)}</b></button>`).join('')}</div>`,
      buttons: [{ t: 'Stay authentic (+followers)', cls: 'soft', fn: () => { G.followers = Math.round(G.followers * 1.1); toast('🌱 Fans love that you said no. +10% followers'); } }],
      onOpen: (el, close) => el.querySelectorAll('.cand').forEach(x => x.onclick = () => { const o = offers[+x.dataset.i]; addMoney(o.p); applyFx(o.fx); if (o.outfit) { const k = pick(Object.keys(OUTFITS).filter(k => !OUTFITS[k].rare && OUTFITS[k].p > 0 && !S.owned.outfit.includes(k))); if (k) S.owned.outfit.push(k); } S.flags.sponsor = 1; log(`🤝 Sponsored post for ${o.n}: +${fmt(o.p)}.`); sfx('win'); close(); }),
    });
  }
}

/* ---------- messages ---------- */
function msgApp(scr, v) {
  const people = [];
  if (S.partner) people.push({ id: 'partner', n: S.partner.name, view: npcView(S.partner), sub: S.partner.status === 'married' ? '💍 Spouse' : '💞 Partner', p: S.partner });
  if (S.age < 40) { people.push({ id: 'mom', n: S.parents.mom, e: '👩', sub: 'Mom' }); people.push({ id: 'dad', n: S.parents.dad, e: '👨', sub: 'Dad' }); }
  S.kids.filter(k => S.age - k.born >= 10).forEach((k, i) => people.push({ id: 'kid' + i, n: k.name, view: { look: k.look, outfit: k.outfit, age: S.age - k.born, happy: 85 }, sub: 'Your kid' }));
  S.friends.slice(0, 10).forEach(f => people.push({ id: f.id, n: f.name, view: npcView(f), sub: '🤝 Friend', p: f }));
  const t = dayState();
  scr.innerHTML = `<div class="gram"><div class="gram-top"><b>💬 Messages</b></div><div class="gram-body msgs">${people.length ? people.map((p, i) => `<button class="thread" data-i="${i}"><span class="gp-av">${p.e || avatarSVG(p.view, { w: 40, face: true })}</span><div><b>${esc(p.n)}</b><small>${p.sub}${t.acts['tx' + p.id] ? ' · ✓ texted today' : ''}</small></div></button>`).join('') : '<p class="muted small center">No contacts yet. Make some friends!</p>'}</div></div>`;
  scr.querySelectorAll('[data-i]').forEach(b => b.onclick = () => {
    const p = people[+b.dataset.i], fam = ['mom', 'dad'].includes(p.id) || p.id.startsWith('kid');
    const sends = p.id === 'partner' ? ['Thinking about you ❤️', 'What do you want for dinner?', 'Look at this meme 😂'] : fam ? ['Love you! ❤️', 'Can I borrow $20? 😇', 'Call you later!'] : ['Wanna hang out this weekend?', 'Saw this and thought of you 😂', 'Happy ' + ['Monday', 'Friday', 'weekend'][rnd(0, 2)] + '!'];
    modal({
      cls: 'chat-modal', title: `💬 ${esc(p.n.split(' ')[0])}`, body: `<div class="bubbles"><p class="bub them">${esc(pick(['Heyyy', 'What\'s up?', 'Did you see the news?!', 'Miss you!']))}</p></div><div class="replies">${t.acts['tx' + p.id] ? '<p class="muted small">You already caught up today.</p>' : sends.map((s, k) => `<button class="reply" data-k="${k}">${esc(s)}</button>`).join('')}</div>`,
      buttons: [{ t: 'Close', cls: 'soft' }],
      onOpen: el => el.querySelectorAll('.reply').forEach(r => r.onclick = () => {
        const s = sends[+r.dataset.k], bub = el.querySelector('.bubbles'); t.acts['tx' + p.id] = 1; markYear('social');
        bub.insertAdjacentHTML('beforeend', `<p class="bub me">${esc(s)}</p>`); el.querySelector('.replies').innerHTML = '<p class="typing">typing<span>.</span><span>.</span><span>.</span></p>';
        let reply = pick(['Haha love it', 'YES 🙌', 'Aww ❤️', 'lol you\'re the best', 'Omg same']);
        if (s.includes('$20')) { if (S.age < 25 && Math.random() < .6) { addMoney(20); reply = 'Fine. Sent 💸 Don\'t tell your father.'; } else reply = 'Nice try 😂'; }
        if (p.p) p.p.rel = clamp(p.p.rel + 3); addStat('happy', 1); sfx('pop');
        setTimeout(() => { if (!el.isConnected) return; bub.insertAdjacentHTML('beforeend', `<p class="bub them">${esc(reply)}</p>`); el.querySelector('.replies').innerHTML = ''; save(); }, 900);
      }),
    });
  });
}
function gamesApp(scr) {
  const ids = ['match3', 'memory', 'whack', 'scramble', 'ringtoss', 'bowling', 'hilo', 'blackjack'];
  scr.innerHTML = `<div class="gram"><div class="gram-top"><b>🎮 Games</b><small>free play</small></div><div class="gram-body"><div class="glist">${ids.map(id => `<button class="gitem" data-g="${id}"><i>${GAMES[id].e}</i><div><b>${GAMES[id].n}</b><small>${GAMES[id].d}</small></div></button>`).join('')}</div><p class="muted small center">Want 🎟️ tickets and prizes? Play at the Game Corner downtown!</p></div></div>`;
  scr.querySelectorAll('[data-g]').forEach(b => b.onclick = () => runGame(b.dataset.g, {}));
}
window.renderPhone = renderPhone;
