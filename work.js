/* Careers, school and the playable work shifts. */

/* ---------- time helpers (shared with living.js) ---------- */
function dayState() { if (!S.today || S.today.d !== S.day) S.today = { d: S.day, work: 0, cls: 0, acts: {}, cooked: 0 }; return S.today; }
function passTime(m) { S.clock += m; while (S.clock >= 1440) { S.clock -= 1440; S.day = (S.day || 0) + 1; window.onNewDay?.(); } }
const hourNow = () => Math.floor(S.clock / 60);

window.MIGRATIONS = window.MIGRATIONS || [];
MIGRATIONS.push(() => {
  const e = S.edu; e.done ||= [];
  if (e.degree && !e.done.some(id => PROGRAMS[id]?.kind === 'uni')) e.done.push('general');
  if (e.med && !e.done.includes('med')) e.done.push('med');
  if (e.college) { e.cur = { id: 'general', yr: e.college }; e.college = 0; }
  if (e.medSchool) { e.cur = { id: 'med', yr: e.medSchool }; e.medSchool = 0; }
  if (S.job && !JOBS.find(j => j.id === S.job.id)) S.job = null;
  if (S.job) { S.job.shifts ||= 0; S.job.stars ||= 0; }
});

const jobOf = id => JOBS.find(j => j.id === id);
const hasUni = () => S.edu.done.some(id => PROGRAMS[id]?.kind === 'uni');
function eduOK(need) {
  if (!need) return true;
  if (need === 'uni') return hasUni();
  return (Array.isArray(need) ? need : [need]).some(id => S.edu.done.includes(id));
}
const eduName = need => need === 'uni' ? 'any degree' : (Array.isArray(need) ? need : [need]).map(id => PROGRAMS[id].e + ' ' + PROGRAMS[id].n).join(' or ');
function meets(j) {
  const r = j.req, miss = [];
  if (S.age < j.minAge) miss.push(`age ${j.minAge}+`);
  if (j.maxAge && S.age > j.maxAge) miss.push(`age ≤ ${j.maxAge}`);
  ['smarts', 'health', 'looks', 'happy'].forEach(k => { if (r[k] && S.stats[k] < r[k]) miss.push(`${STAT_ICON[k]} ${r[k]}`); });
  if (!eduOK(j.edu)) miss.push(eduName(j.edu));
  return miss;
}
function progMiss(id) {
  const p = PROGRAMS[id], miss = [];
  if (S.age < 18) miss.push('age 18+');
  Object.entries(p.req).forEach(([k, v]) => { if (S.stats[k] < v) miss.push(`${STAT_ICON[k]} ${v}`); });
  if (p.pre && !eduOK(p.pre)) miss.push('first: ' + eduName(p.pre));
  if (S.edu.done.includes(id)) miss.push('done ✅');
  return miss;
}
const unlocks = (id, specific) => { const own = JOBS.filter(j => j.edu === id || (Array.isArray(j.edu) && j.edu.includes(id))); return specific && own.length ? own : [...own, ...JOBS.filter(j => j.edu === 'uni' && PROGRAMS[id].kind === 'uni')]; };
const studying = () => !!S.edu.cur;
const SHIFT_NAME = { orders: 'Serve customers', cases: 'Handle cases', code: 'Fix bugs', register: 'Ring up customers', ledger: 'Audit the books', sort: 'Sort it out', rhythm: 'Perform', timing: 'Nail the timing', grade: 'Check answers', design: 'Design for clients' };
const shiftLabel = j => { const [eng, id] = j.game.split(':'); return ({ orders: ORDER_CFG[id]?.place, design: DESIGN[id]?.title, sort: SORT[id]?.title, timing: TIMING[id]?.title })[eng] || SHIFT_NAME[eng]; };

/* ---------- school ---------- */
function enroll(id) {
  const p = PROGRAMS[id];
  if (progMiss(id).length) return toast('🔒 Not eligible yet');
  S.edu.cur = { id, yr: 1 }; S.edu.offered = true;
  if (S.job && !jobOf(S.job.id).part) { toast(`You left your job to study full time.`); log(`🚪 Left job as ${jobTitle()} to study.`); S.job = null; }
  log(`${p.e} Enrolled in ${p.n}.`); sfx('win'); confetti(40);
  modal({ title: `${p.e} Welcome to ${p.n}!`, body: `<p>${p.yrs} year${p.yrs > 1 ? 's' : ''} · ${fmt(p.cost)} tuition per year (paid on each birthday).</p><p class="muted">Go to class from the Career or Day tab to boost 🧠 smarts. When you graduate, these careers unlock:</p><div class="unlock-row">${unlocks(id).map(j => `<span>${j.e} ${j.n}</span>`).join('')}</div>`, buttons: [{ t: 'Let\'s go! 📚', cls: 'pink' }] });
}
function programPicker(kinds, title = '🎓 Choose your path') {
  const ids = Object.keys(PROGRAMS).filter(id => !PROGRAMS[id].hidden && (!kinds || kinds.includes(PROGRAMS[id].kind)));
  modal({
    title, cls: 'wide',
    body: `<div class="prog-grid">${ids.map(id => progCard(id)).join('')}</div>`,
    buttons: [{ t: 'Not now', cls: 'soft' }],
    onOpen: (el, close) => el.querySelectorAll('[data-enroll]').forEach(b => b.onclick = () => { close(); setTimeout(() => enroll(b.dataset.enroll), 30); }),
  });
}
function progCard(id) {
  const p = PROGRAMS[id], miss = progMiss(id), cur = S.edu.cur?.id === id;
  const kind = { uni: 'University', trade: 'Trade school', academy: 'Academy', grad: 'Graduate school' }[p.kind];
  return `<div class="prog ${miss.length ? 'locked' : ''} k-${p.kind}"><div class="prog-h"><span class="pe">${p.e}</span><div><b>${p.n}</b><small>${kind} · ${p.yrs} yr · ${fmt(p.cost)}/yr</small></div></div>
    <div class="unlock-row">${unlocks(id, 1).slice(0, 6).map(j => `<span title="${j.n}">${j.e}</span>`).join('')}<em>Become: ${unlocks(id, 1).map(j => j.n).join(', ')}</em></div>
    ${miss.length ? `<small class="needs">Needs ${miss.join(', ')}</small>` : ''}
    <button class="btn sm ${miss.length || cur || studying() ? '' : 'pink'}" data-enroll="${id}" ${miss.length || cur || studying() ? 'disabled' : ''}>${cur ? 'Enrolled' : studying() ? 'Finish current first' : 'Enroll'}</button></div>`;
}
function eduYear(lines) {
  const c = S.edu.cur; if (!c) return;
  const p = PROGRAMS[c.id];
  addMoney(-p.cost);
  if (c.yr >= p.yrs) {
    S.edu.done.push(c.id); S.edu.cur = null; addStat('smarts', 6 + p.yrs);
    if (p.kind === 'uni') S.edu.degree = true; if (c.id === 'med') S.edu.med = true;
    lines.push(`${p.e} You <b>graduated from ${p.n}</b>! Unlocked: ${unlocks(c.id).map(j => j.e + ' ' + j.n).join(', ')}.`); confetti();
  } else { c.yr++; lines.push(`${p.e} ${p.n}: year ${c.yr} of ${p.yrs} (−${fmt(p.cost)} tuition).`); }
}
function attendClass(ev) {
  const t = dayState(); const p = PROGRAMS[S.edu.cur.id];
  if (t.cls) return toast('📚 You already went to class today.');
  if (hourNow() >= 20 || hourNow() < 6) return toast('🌙 Campus is closed. Try tomorrow!');
  t.cls = 1; passTime(180); addStat('smarts', rnd(1, 3), ev); sfx('pop'); markYear('school');
  const r = pick([`Took great notes in ${p.n}.`, 'Aced a pop quiz!', 'Group project went well.', 'Stayed after to ask questions.', 'The lecture was fascinating.']);
  toast(`${p.e} ${r}`); log(`${p.e} ${r}`); refresh();
}

/* ---------- year-end job processing + review ---------- */
let pendingReview = null;
function jobYear(lines) {
  const j = jobOf(S.job.id);
  const net = j.part ? S.job.salary : Math.round(S.job.salary * 0.35);
  S.job.years++;
  if (j.maxAge && S.age > j.maxAge) { lines.push(`👋 You aged out of your ${j.n} gig.`); S.job = null; return net; }
  if (studying() && !j.part) { S.job = null; return net; }
  pendingReview = { perf: S.job.perf, shifts: S.job.shifts, stars: S.job.stars };
  return net;
}
function afterBirthday() {
  if (!pendingReview || !S.job) return; const R = pendingReview; pendingReview = null;
  const j = jobOf(S.job.id), sal = S.job.salary, canPromo = S.job.lvl < TITLES.length - 1;
  const rating = R.perf >= 85 ? ['⭐⭐⭐', 'Outstanding', 'top'] : R.perf >= 65 ? ['⭐⭐', 'Strong', 'good'] : R.perf >= 40 ? ['⭐', 'Meets expectations', 'ok'] : ['⚠️', 'Needs improvement', 'low'];
  const done = (t) => { log(`${j.e} Annual review: ${rating[1]}. ${t.replace(/<[^>]+>/g, '')}`); S.job && (S.job.perf = Math.round(S.job.perf * .4 + 28), S.job.shifts = 0, S.job.stars = 0); setTimeout(() => toast(t), 60); };
  const opts = [];
  if (rating[2] === 'top') {
    S.flags.outstanding = 1;
    if (canPromo) opts.push({ t: `📈 Promotion (+25%)`, cls: 'pink', fn: () => { S.job.lvl++; S.job.salary = Math.round(sal * 1.25); confetti(); sfx('win'); done(`📈 Promoted to <b>${jobTitle()}</b>! ${fmt(S.job.salary)}/yr`); } });
    opts.push({ t: `💸 Raise +12%`, fn: () => { S.job.salary = Math.round(sal * 1.12); sfx('win'); done(`💸 Raise! Now ${fmt(S.job.salary)}/yr`); } });
    opts.push({ t: `🎁 Bonus ${fmt(sal * .2)}`, fn: () => { addMoney(Math.round(sal * .2)); done(`🎁 Bonus of ${fmt(sal * .2)} deposited!`); } });
  } else if (rating[2] === 'good') {
    opts.push({ t: `💸 Raise +6%`, cls: 'pink', fn: () => { S.job.salary = Math.round(sal * 1.06); sfx('win'); done(`💸 Raise! Now ${fmt(S.job.salary)}/yr`); } });
    opts.push({ t: `🎁 Bonus ${fmt(sal * .1)}`, fn: () => { addMoney(Math.round(sal * .1)); done(`🎁 Bonus of ${fmt(sal * .1)}!`); } });
    if (canPromo) opts.push({ t: '🎲 Push for promotion', fn: () => { if (Math.random() < .4) { S.job.lvl++; S.job.salary = Math.round(sal * 1.2); confetti(); done(`📈 Bold move paid off: promoted to <b>${jobTitle()}</b>!`); } else { S.job.perf = clamp(S.job.perf - 10); done('😬 "Not this year." No raise.'); } } });
  } else if (rating[2] === 'ok') {
    S.job.salary = Math.round(sal * 1.02); S.job.warn = false;
    opts.push({ t: 'Accept the 2% raise', cls: 'pink', fn: () => done(`💼 Small cost-of-living raise: ${fmt(S.job.salary)}/yr`) });
    opts.push({ t: '🎲 Ask for more', fn: () => { if (Math.random() < .3) { S.job.salary = Math.round(sal * 1.07); done('💸 They agreed to +7%!'); } else { S.job.perf = clamp(S.job.perf - 10); done('😬 "Let\'s revisit next year."'); } } });
  } else {
    if (S.job.warn || R.perf < 15) {
      modal({ title: `${j.e} Annual review`, body: `<div class="review low"><span class="rv-stars">📦</span><b>You've been let go.</b><p>Performance stayed too low after a warning. Time for a fresh start.</p></div>`, buttons: [{ t: 'Pack my desk 📦', fn: () => { log(`📦 Fired from ${j.n}.`); S.job = null; addStat('happy', -12); } }] });
      return;
    }
    S.job.warn = true;
    opts.push({ t: 'I\'ll do better 💪', cls: 'pink', fn: () => done('⚠️ You got a written warning. Work some shifts this year!') });
  }
  modal({
    title: `${j.e} Annual review`, cls: 'review-modal',
    body: `<div class="review ${rating[2]}"><span class="rv-stars">${rating[0]}</span><b>${rating[1]}</b>
      <div class="rv-stats"><span><i>📈</i>${Math.round(R.perf)}<small>performance</small></span><span><i>🏢</i>${R.shifts}<small>shifts worked</small></span><span><i>⭐</i>${R.stars}<small>stars earned</small></span></div>
      <p>${{ top: '"Honestly, you\'re carrying this team. Pick your reward."', good: '"Really solid year. We want to keep you happy."', ok: '"Steady work. Let\'s see more shifts next year."', low: '"We need to see real improvement."' }[rating[2]]}</p></div>`,
    buttons: opts,
  });
}

/* ---------- shift runner ---------- */
function goToWork() {
  const j = jobOf(S.job.id), t = dayState();
  if (t.work) return toast('🏠 You already worked today. Rest up!');
  const h = hourNow(); if (h < 6 || h >= 19) return toast(`🌙 ${j.n} shifts run 6:00–19:00. Come back in the morning!`);
  const [eng, id] = j.game.split(':');
  let finished = false;
  modal({
    cls: 'mg-modal',
    body: `<div class="mg mg-${eng}"><div class="mg-top"><span class="mg-title">${j.e} <b>${esc(shiftLabel(j))}</b></span><span class="mg-prog"></span><button class="mg-x" title="Leave shift early">Leave</button></div><div class="mg-body"></div></div>`,
    buttons: [],
    onOpen: (el, close) => {
      const body = el.querySelector('.mg-body'), prog = el.querySelector('.mg-prog');
      const timers = [];
      const api = {
        prog: t => prog.innerHTML = t,
        every: (fn, ms) => { const h = setInterval(fn, ms); timers.push(h); return h; },
        later: (fn, ms) => { const h = setTimeout(fn, ms); timers.push(h); return h; },
        stop: () => timers.forEach(h => { clearInterval(h); clearTimeout(h); }),
        done: (score, tips = 0) => { if (finished) return; finished = true; api.stop(); shiftResult(el, close, j, clamp(score, 0, 1), tips); },
      };
      el.querySelector('.mg-x').onclick = () => api.done(api.partial ? api.partial() : 0);
      ENGINES[eng](body, id, api);
    },
  });
}
function shiftResult(el, close, j, score, tips) {
  const t = dayState(); t.work = 1; passTime(480); markYear('work');
  const stars = score >= .85 ? 3 : score >= .6 ? 2 : score >= .3 ? 1 : 0;
  const perf = score < .3 ? -3 : Math.round(4 + score * 20);
  const bonus = Math.round(Math.max(15, S.job.salary / 300) * score) + Math.round(tips);
  S.job.perf = clamp(S.job.perf + perf); S.job.shifts++; S.job.stars += stars;
  S.flags.shifts = (S.flags.shifts || 0) + 1; if (stars === 3) S.flags.perfectShift = 1;
  addMoney(bonus); addStat('happy', stars >= 2 ? 2 : -1); addStat('health', -1);
  log(`${j.e} Worked a shift as ${jobTitle()} · ${'⭐'.repeat(stars) || 'rough day'} · +${fmt(bonus)}`);
  if (stars === 3) { confetti(70); sfx('win'); } else if (stars) sfx('good'); else sfx('bad');
  const boss = [['"Let\'s pretend today didn\'t happen."', '"We all have off days."'], ['"Decent work today."', '"Not bad, keep at it."'], ['"Great shift! Customers noticed."', '"That was really good work."'], ['"WOW. Employee of the month material!"', '"Flawless. I\'m telling corporate."']][stars];
  el.querySelector('.mg-body').innerHTML = `<div class="shift-done"><div class="sd-stars">${[0, 1, 2].map(i => `<span class="${i < stars ? 'on' : ''}" style="animation-delay:${i * .18}s">★</span>`).join('')}</div>
    <h3>Shift complete!</h3><p class="boss">${pick(boss)}</p>
    <div class="sd-grid"><span><i>📈</i><b class="${perf >= 0 ? 'pos' : 'neg'}">${perf >= 0 ? '+' : ''}${perf}</b><small>performance</small></span><span><i>💵</i><b class="pos">+${fmt(bonus)}</b><small>${tips ? 'tips + bonus' : 'shift bonus'}</small></span><span><i>🕔</i><b>${clockStr()}</b><small>clocked out</small></span></div>
    <div class="perf"><span>Year so far</span><div class="relbar"><i style="width:${S.job.perf}%"></i></div></div>
    <button class="btn pink big" id="sdOk">Clock out ✨</button></div>`;
  el.querySelector('.mg-x').remove(); el.querySelector('.mg-prog').textContent = '';
  el.querySelector('#sdOk').onclick = () => { sfx('tap'); close(); };
}

/* ---------- ENGINES ---------- */
const ENGINES = {};
const fill = (bar, p) => { bar.style.width = Math.max(0, p * 100) + '%'; bar.classList.toggle('low', p < .3); };

ENGINES.orders = (body, id, api) => {
  const C = ORDER_CFG[id], N = 5; let i = 0, total = 0, tips = 0;
  const custs = Array.from({ length: N }, () => npc(rnd(14, 70)));
  api.partial = () => total / N;
  const next = () => {
    if (i >= N) return api.done(total / N, tips);
    api.prog(`Customer <b>${i + 1}</b>/${N} · 💵 ${fmt(tips)} tips`);
    const base = pick(Object.keys(C.bases)), adds = shuffle(Object.keys(C.adds)).slice(0, rnd(1, C.max));
    const T = 26000 - i * 1500, t0 = Date.now(); let gotBase = null, got = [], over = false;
    const c = custs[i], E = k => (C.bases[k] || C.adds[k]);
    body.innerHTML = `<div class="ord-scene"><div class="ord-cust in">${avatarSVG(npcView(c), { w: 96 })}</div>
      <div class="bubble"><small>${esc(c.name.split(' ')[0])} would like…</small><div class="want">${[base, ...adds].map((k, n) => `<span class="${n ? '' : 'b'}"><i>${E(k)[0]}</i><em>${E(k)[1]}</em></span>`).join('<b>+</b>')}</div><div class="patience"><i></i></div></div>
      <div class="ord-queue">${custs.slice(i + 1).map(q => `<div class="q-av">${avatarSVG(npcView(q), { w: 34, face: true })}</div>`).join('')}</div></div>
      <div class="ord-station"><div class="ord-board board-${C.board}"><div class="built"><span class="hint">Start with a base ↓</span></div></div>
        <div class="bins"><div class="bin-row bases">${Object.entries(C.bases).map(([k, v]) => `<button class="ing base" data-b="${k}"><i>${v[0]}</i>${v[1]}</button>`).join('')}</div>
        <div class="bin-row adds">${Object.entries(C.adds).map(([k, v]) => `<button class="ing" data-a="${k}"><i>${v[0]}</i>${v[1]}</button>`).join('')}</div></div>
        <div class="ord-actions"><button class="btn soft" id="oClear">🗑️ Start over</button><button class="btn pink" id="oServe">${C.verb} ✨</button></div></div>`;
    const built = body.querySelector('.built'), bar = body.querySelector('.patience i');
    const draw = () => {
      built.innerHTML = gotBase ? `<span class="b-base pop">${C.bases[gotBase][0]}</span><span class="b-adds">${got.map(k => `<i class="pop">${C.adds[k][0]}</i>`).join('')}</span>` : '<span class="hint">Start with a base ↓</span>';
      body.querySelectorAll('[data-b]').forEach(b => b.classList.toggle('on', b.dataset.b === gotBase));
      body.querySelectorAll('[data-a]').forEach(b => b.classList.toggle('on', got.includes(b.dataset.a)));
    };
    body.querySelectorAll('[data-b]').forEach(b => b.onclick = () => { gotBase = b.dataset.b; sfx('pop'); draw(); });
    body.querySelectorAll('[data-a]').forEach(b => b.onclick = () => {
      if (!gotBase) { built.classList.remove('shake'); void built.offsetWidth; built.classList.add('shake'); return toast('Pick a base first!'); }
      const k = b.dataset.a; got = got.includes(k) ? got.filter(x => x !== k) : [...got, k]; sfx('tap'); draw();
    });
    body.querySelector('#oClear').onclick = () => { gotBase = null; got = []; draw(); };
    const end = (ok, left) => {
      if (over) return; over = true; clearInterval(tick);
      const match = adds.filter(a => got.includes(a)).length, extra = got.filter(a => !adds.includes(a)).length;
      const sc = ok ? .6 + .4 * left : left <= 0 ? 0 : (gotBase === base ? .15 : 0) + .25 * Math.max(0, match - extra) / adds.length;
      total += sc; const tip = ok ? Math.round(rnd(2, 5) + left * 10) : 0; tips += tip;
      const cu = body.querySelector('.ord-cust'); cu.insertAdjacentHTML('beforeend', `<div class="react">${ok ? (left > .6 ? '😍' : '😊') : left <= 0 ? '😤' : '😕'}</div>`);
      if (ok) { sfx('coin'); floatText(cu, `+${fmt(tip)} tip`, 'money'); } else sfx('bad');
      body.querySelector('.bubble').innerHTML = `<p class="say">${ok ? pick(['Perfect, thank you!', 'Exactly what I wanted!', 'Wow, that looks amazing!', 'You\'re the best!']) : left <= 0 ? pick(['I\'ve waited way too long…', 'Forget it!']) : pick(['Hmm, that\'s not what I ordered.', 'Close… but no.'])}</p>`;
      body.querySelectorAll('.ing, .ord-actions .btn').forEach(b => b.disabled = true);
      i++; api.later(next, 1200);
    };
    body.querySelector('#oServe').onclick = () => {
      if (!gotBase) return toast('Nothing to serve yet!');
      const left = 1 - (Date.now() - t0) / T;
      end(gotBase === base && got.length === adds.length && adds.every(a => got.includes(a)), left);
    };
    const tick = api.every(() => { const p = 1 - (Date.now() - t0) / T; fill(bar, p); if (p <= 0) end(false, 0); }, 100);
  };
  next();
};

ENGINES.cases = (body, id, api) => {
  const C = CASES[id], items = shuffle(C.items).slice(0, 4); let i = 0, right = 0;
  api.partial = () => right / items.length;
  const next = () => {
    if (i >= items.length) return api.done(right / items.length);
    const it = items[i], ans = shuffle(it.a), em = /^\p{Extended_Pictographic}/u.test(it.who);
    api.prog(`${C.label} <b>${i + 1}</b>/${items.length} · ✅ ${right}`);
    body.innerHTML = `<div class="case room-${C.room}"><div class="case-who">${em ? `<span class="case-em">${[...it.who][0]}</span>` : avatarSVG(npcView(npc(rnd(8, 80))), { w: 84 })}
      <div><b>${esc(em ? it.who.replace(/^\S+\s/, '') : it.who)}</b><div class="monitor"><span class="blip"></span>${esc(it.vit)}</div></div></div>
      <p class="case-q">${esc(it.q)}</p><div class="case-ans">${ans.map(a => `<button class="ans" data-a="${esc(a)}">${esc(a)}</button>`).join('')}</div><div class="case-why"></div></div>`;
    body.querySelectorAll('.ans').forEach(b => b.onclick = () => {
      const ok = b.dataset.a === it.a[0]; if (ok) right++;
      body.querySelectorAll('.ans').forEach(x => { x.disabled = true; if (x.dataset.a === it.a[0]) x.classList.add('right'); });
      if (!ok) b.classList.add('wrong'); sfx(ok ? 'good' : 'bad');
      body.querySelector('.case-why').innerHTML = `<p>${ok ? '✅ <b>Nice call.</b>' : '❌ <b>Not quite.</b>'} ${esc(it.why)}</p><button class="btn pink" id="cNext">${i + 1 < items.length ? 'Next ' + C.label.toLowerCase() + ' →' : 'Finish shift'}</button>`;
      body.querySelector('#cNext').onclick = () => { i++; next(); };
      api.prog(`${C.label} <b>${i + 1}</b>/${items.length} · ✅ ${right}`);
    });
  };
  next();
};

ENGINES.code = (body, id, api) => {
  const items = shuffle(CODE[id]).slice(0, 3); let i = 0, score = 0;
  api.partial = () => score / items.length;
  const next = () => {
    if (i >= items.length) return api.done(score / items.length);
    const it = items[i]; let lineOK = null;
    api.prog(`Ticket <b>${i + 1}</b>/${items.length}`);
    body.innerHTML = `<div class="ticket"><span class="tk-id">BUG-${rnd(100, 999)}</span><b>${esc(it.t)}</b><code>❌ ${esc(it.test)}</code></div>
      <p class="code-step">Step 1 · Click the line with the bug</p>
      <div class="editor">${it.code.map((l, n) => `<div class="ln" data-n="${n}"><i>${n + 1}</i><pre>${esc(l) || ' '}</pre></div>`).join('')}</div><div class="fixes"></div>`;
    const lines = body.querySelectorAll('.ln');
    lines.forEach(ln => ln.onclick = () => {
      if (lineOK !== null) return;
      const n = +ln.dataset.n; lineOK = n === it.bug; if (lineOK) score += .4;
      lines.forEach(x => x.classList.add('done')); lines[it.bug].classList.add('bug'); if (!lineOK) { ln.classList.add('miss'); sfx('bad'); } else sfx('pop');
      body.querySelector('.code-step').innerHTML = (lineOK ? '🎯 Found it! ' : '🔎 The bug was on line ' + (it.bug + 1) + '. ') + 'Step 2 · Pick the fix';
      const fx = shuffle(it.fix);
      body.querySelector('.fixes').innerHTML = fx.map(f => `<button class="fix" data-f="${esc(f)}"><pre>${esc(f)}</pre></button>`).join('');
      body.querySelectorAll('.fix').forEach(b => b.onclick = () => {
        const ok = b.dataset.f === it.fix[0]; if (ok) score += .6;
        body.querySelectorAll('.fix').forEach(x => { x.disabled = true; if (x.dataset.f === it.fix[0]) x.classList.add('right'); }); if (!ok) b.classList.add('wrong');
        lines[it.bug].querySelector('pre').textContent = it.fix[0]; lines[it.bug].classList.add('fixed');
        sfx(ok ? 'win' : 'bad');
        body.querySelector('.fixes').insertAdjacentHTML('beforeend', `<div class="tests ${ok ? 'pass' : 'fail'}">${ok ? '✅ All tests passing. Merged!' : '❌ That broke something else. A teammate patched it.'}</div><button class="btn pink" id="kNext">${i + 1 < items.length ? 'Next ticket →' : 'Ship it 🚀'}</button>`);
        body.querySelector('#kNext').onclick = () => { i++; next(); };
      });
    });
  };
  next();
};

ENGINES.grade = (body, id, api) => {
  const N = 10, items = id === 'news' ? shuffle(NEWS).slice(0, N).map(([t, v]) => ({ t, v })) : Array.from({ length: N }, (_, n) => {
    if (n % 2) { const [good, bad] = pick(SPELL); const v = Math.random() < .5; return { t: `Spelling: “${v ? good : bad}”`, v }; }
    const a = rnd(2, 12), b = rnd(2, 12), op = pick(['+', '×', '−']); const real = op === '+' ? a + b : op === '×' ? a * b : Math.max(a, b) - Math.min(a, b);
    const v = Math.random() < .5, shown = v ? real : real + pick([-2, -1, 1, 2, 10]);
    return { t: `${op === '−' ? Math.max(a, b) : a} ${op} ${op === '−' ? Math.min(a, b) : b} = ${shown}`, v };
  });
  let i = 0, right = 0; const T = 50000, t0 = Date.now();
  const yes = id === 'news' ? '📰 Real' : '✓ Correct', no = id === 'news' ? '🚫 Fake' : '✗ Wrong';
  body.innerHTML = `<p class="muted">${id === 'news' ? 'Fact-check these before they go to print!' : 'Grade your students\' homework. Is each answer right?'}</p><div class="timer"><i></i></div>
    <div class="grade-card"><small class="g-who"></small><div class="g-t"></div></div><div class="grade-btns"><button class="btn big g-yes">${yes}</button><button class="btn big g-no">${no}</button></div>`;
  const card = body.querySelector('.grade-card'), bar = body.querySelector('.timer i');
  api.partial = () => right / N;
  const show = () => {
    if (i >= N) return api.done(right / N);
    api.prog(`<b>${i + 1}</b>/${N} · ✅ ${right}`);
    card.querySelector('.g-who').textContent = id === 'news' ? pick(['Wire story', 'Reader tip', 'Viral post', 'Press release']) : `${pick(FIRST)}'s homework`;
    card.querySelector('.g-t').textContent = items[i].t; card.className = 'grade-card in';
  };
  const ans = v => { const ok = v === items[i].v; if (ok) right++; card.className = 'grade-card ' + (ok ? 'ok' : 'no'); sfx(ok ? 'pop' : 'bad'); i++; setTimeout(show, 280); };
  body.querySelector('.g-yes').onclick = () => ans(true); body.querySelector('.g-no').onclick = () => ans(false);
  api.every(() => { const p = 1 - (Date.now() - t0) / T; fill(bar, p); if (p <= 0) api.done(right / N); }, 100);
  show();
};

ENGINES.design = (body, id, api) => {
  const C = DESIGN[id], briefs = shuffle(C.briefs).slice(0, 3); let i = 0, score = 0;
  api.partial = () => score / briefs.length;
  const next = () => {
    if (i >= briefs.length) return api.done(score / briefs.length);
    const [quote, tags] = briefs[i]; let sel = [];
    const opts = shuffle(C.items).slice(0, 8);
    if (opts.filter(o => o[2].some(t => tags.includes(t))).length < C.pick) opts.splice(0, C.pick, ...C.items.filter(o => o[2].some(t => tags.includes(t))).slice(0, C.pick)), opts.sort(() => Math.random() - .5);
    api.prog(`Client <b>${i + 1}</b>/${briefs.length}`);
    body.innerHTML = `<div class="brief">${avatarSVG(npcView(npc(rnd(20, 60))), { w: 70 })}<div class="bubble"><b>${esc(quote)}</b><small>Pick ${C.pick} that fit.</small></div></div>
      <div class="d-grid">${opts.map((o, n) => `<button class="d-item" data-n="${n}">${C.swatch ? `<i class="sw" style="background:${o[0]}"></i>` : `<i>${o[0]}</i>`}<span>${o[1]}</span></button>`).join('')}</div>
      <div class="moodboard">${Array.from({ length: C.pick }, () => '<span class="slot"></span>').join('')}</div><button class="btn pink" id="dGo" disabled>Present to client ✨</button>`;
    const draw = () => {
      body.querySelectorAll('.d-item').forEach(b => b.classList.toggle('on', sel.includes(+b.dataset.n)));
      body.querySelector('.moodboard').innerHTML = Array.from({ length: C.pick }, (_, n) => { const o = opts[sel[n]]; return o ? (C.swatch ? `<span class="slot full" style="background:${o[0]}"></span>` : `<span class="slot full">${o[0]}</span>`) : '<span class="slot"></span>'; }).join('');
      body.querySelector('#dGo').disabled = sel.length !== C.pick;
    };
    body.querySelectorAll('.d-item').forEach(b => b.onclick = () => { const n = +b.dataset.n; sel = sel.includes(n) ? sel.filter(x => x !== n) : sel.length < C.pick ? [...sel, n] : sel; sfx('tap'); draw(); });
    body.querySelector('#dGo').onclick = () => {
      const hits = sel.filter(n => opts[n][2].some(t => tags.includes(t))).length, sc = hits / C.pick; score += sc;
      body.querySelectorAll('.d-item').forEach(b => { b.disabled = true; const o = opts[+b.dataset.n]; if (o[2].some(t => tags.includes(t))) b.classList.add('fit'); b.insertAdjacentHTML('beforeend', `<small class="tags">${o[2].join(' · ')}</small>`); });
      sfx(sc === 1 ? 'win' : sc > .5 ? 'good' : 'bad');
      body.querySelector('#dGo').outerHTML = `<p class="d-res">${sc === 1 ? '😍 "It\'s PERFECT."' : sc > .5 ? '🙂 "I like most of it!"' : '😬 "Hmm… not really my vibe."'} <small>They wanted: ${tags.join(', ')}</small></p><button class="btn pink" id="dNext">${i + 1 < briefs.length ? 'Next client →' : 'Finish'}</button>`;
      body.querySelector('#dNext').onclick = () => { i++; next(); };
    };
  };
  next();
};

ENGINES.sort = (body, id, api) => {
  const C = SORT[id], N = 12, T = 45000, t0 = Date.now(); let i = 0, right = 0, cur = C.gen();
  api.partial = () => right / N;
  body.innerHTML = `<div class="timer"><i></i></div><div class="sort-item"></div><div class="sort-bins">${C.bins.map((b, n) => `<button class="sbin" data-n="${n}"><i>${b[0]}</i><b>${b[1]}</b>${b[2] ? `<small>${b[2]}</small>` : ''}</button>`).join('')}</div>`;
  const card = body.querySelector('.sort-item'), bar = body.querySelector('.timer i');
  const show = () => { if (i >= N) return api.done(right / N); api.prog(`<b>${i + 1}</b>/${N} · ✅ ${right}`); card.innerHTML = `<i>${cur.e}</i><b>${esc(cur.l)}</b><small>${esc(cur.s)}</small>`; card.className = 'sort-item in'; };
  body.querySelectorAll('.sbin').forEach(b => b.onclick = () => {
    const ok = +b.dataset.n === cur.bin; if (ok) right++;
    b.classList.remove('ok', 'no'); void b.offsetWidth; b.classList.add(ok ? 'ok' : 'no'); sfx(ok ? 'pop' : 'bad');
    i++; cur = C.gen(); show();
  });
  api.every(() => { const p = 1 - (Date.now() - t0) / T; fill(bar, p); if (p <= 0) api.done(right / N); }, 100);
  show();
};

ENGINES.register = (body, id, api) => {
  const N = 4; let i = 0, score = 0;
  api.partial = () => score / N;
  const next = () => {
    if (i >= N) return api.done(score / N);
    api.prog(`Customer <b>${i + 1}</b>/${N}`);
    const items = shuffle(GROCERY).slice(0, rnd(3, 5)); let scanned = [];
    body.innerHTML = `<div class="reg"><div class="reg-cust">${avatarSVG(npcView(npc(rnd(18, 75))), { w: 70 })}<small>Tap each item to scan it</small></div>
      <div class="belt">${items.map((it, n) => `<button class="belt-item" data-n="${n}"><i>${it.e}</i><small>${fmt2(it.p)}</small></button>`).join('')}</div>
      <div class="receipt"><b>RECEIPT</b><div class="r-lines"></div><div class="r-total">Total <span>$0.00</span></div></div><div class="reg-pay"></div></div>`;
    const total = () => items.filter((_, n) => scanned.includes(n)).reduce((s, it) => s + it.p, 0);
    body.querySelectorAll('.belt-item').forEach(b => b.onclick = () => {
      const n = +b.dataset.n; if (scanned.includes(n)) return; scanned.push(n); b.classList.add('scanned'); sfx('pop');
      body.querySelector('.r-lines').insertAdjacentHTML('beforeend', `<p><span>${items[n].e} ${items[n].n}</span><span>${fmt2(items[n].p)}</span></p>`);
      body.querySelector('.r-total span').textContent = fmt2(total());
      if (scanned.length === items.length) pay();
    });
    const pay = () => {
      const tot = Math.round(total() * 100) / 100, paid = [10, 20, 50, 100].find(x => x > tot) || 100, change = Math.round((paid - tot) * 100) / 100;
      const wrongs = shuffle([change + 1, change - 1, change + .5, change + 10, change - .25].filter(x => x > 0 && Math.abs(x - change) > .01)).slice(0, 2);
      const opts = shuffle([change, ...wrongs]);
      body.querySelector('.reg-pay').innerHTML = `<p>They pay with a <b class="bill">${fmt(paid)}</b> bill. Their change is…</p><div class="chg">${opts.map(o => `<button class="btn" data-c="${o}">${fmt2(o)}</button>`).join('')}</div>`;
      body.querySelectorAll('[data-c]').forEach(b => b.onclick = () => {
        const ok = Math.abs(+b.dataset.c - change) < .01; score += ok ? 1 : .3; sfx(ok ? 'coin' : 'bad');
        body.querySelectorAll('[data-c]').forEach(x => { x.disabled = true; if (Math.abs(+x.dataset.c - change) < .01) x.classList.add('pink'); });
        body.querySelector('.reg-pay').insertAdjacentHTML('beforeend', `<p class="${ok ? 'pos' : 'neg'}">${ok ? '✅ "Thanks, have a great day!"' : `❌ Oops, it was ${fmt2(change)}.`}</p>`);
        i++; api.later(next, 1300);
      });
    };
  };
  next();
};
const fmt2 = n => '$' + n.toFixed(2);

ENGINES.ledger = (body, id, api) => {
  const N = 4; let i = 0, right = 0;
  api.partial = () => right / N;
  const next = () => {
    if (i >= N) return api.done(right / N);
    api.prog(`Page <b>${i + 1}</b>/${N} · ✅ ${right}`);
    let bal = rnd(20, 90) * 100; const rows = [], bad = rnd(1, 5), start = bal;
    const what = [['Client payment', 1], ['Office rent', -1], ['Supplies', -1], ['Consulting fee', 1], ['Payroll', -1], ['Product sales', 1], ['Electric bill', -1], ['Refund', -1], ['Grant', 1]];
    for (let r = 1; r <= 5; r++) { const w = pick(what), amt = rnd(2, 40) * 25 * w[1]; bal += amt; rows.push({ w: w[0], amt, bal: r === bad ? bal + pick([-1, 1]) * rnd(1, 9) * 10 : bal }); if (r === bad) bal = rows[r - 1].bal; }
    body.innerHTML = `<p class="muted">One running balance is wrong. Find it!</p><div class="ledger"><div class="lg-row head"><span>Item</span><span>Amount</span><span>Balance</span></div><div class="lg-row start"><span>Opening balance</span><span></span><span>${fmt(start)}</span></div>
      ${rows.map((r, n) => `<button class="lg-row" data-n="${n + 1}"><span>${r.w}</span><span class="${r.amt > 0 ? 'pos' : 'neg'}">${r.amt > 0 ? '+' : ''}${fmt(r.amt)}</span><span>${fmt(r.bal)}</span></button>`).join('')}</div>`;
    body.querySelectorAll('button.lg-row').forEach(b => b.onclick = () => {
      const ok = +b.dataset.n === bad; if (ok) right++; sfx(ok ? 'good' : 'bad');
      body.querySelectorAll('button.lg-row').forEach(x => { x.disabled = true; if (+x.dataset.n === bad) x.classList.add('found'); }); if (!ok) b.classList.add('miss');
      i++; api.later(next, 1300);
    });
  };
  next();
};

ENGINES.rhythm = (body, id, api) => {
  const pads = [['#ff8fb7', 523], ['#8fd3ff', 659], ['#8fe0c2', 784], ['#ffd36e', 1047]], R = 5; let round = 0, seq = [], pos = 0, input = false;
  api.partial = () => round / R;
  body.innerHTML = `<p class="muted rh-msg">${id === 'pop' ? '🎤 Sing the melody back to the crowd!' : '🎧 Repeat the beat to keep the floor moving!'}</p><div class="crowd">${'🙌🕺💃🎉🙌💃🕺'.match(/\p{Extended_Pictographic}/gu).map(e => `<span>${e}</span>`).join('')}</div><div class="pads">${pads.map((p, n) => `<button class="pad" data-n="${n}" style="--c:${p[0]}"></button>`).join('')}</div>`;
  const padEls = body.querySelectorAll('.pad'), msg = body.querySelector('.rh-msg');
  const tone = (n, ms = 260) => {
    padEls[n].classList.add('lit'); setTimeout(() => padEls[n].classList.remove('lit'), ms - 40);
    if (muted) return; try { AC = AC || new (window.AudioContext || window.webkitAudioContext)(); const o = AC.createOscillator(), g = AC.createGain(); o.type = 'square'; o.frequency.value = pads[n][1]; const t = AC.currentTime; g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(.08, t + .02); g.gain.exponentialRampToValueAtTime(.0001, t + ms / 1000); o.connect(g).connect(AC.destination); o.start(t); o.stop(t + ms / 1000); } catch (e) { }
  };
  const play = () => {
    input = false; pos = 0; seq.push(rnd(0, 3)); if (seq.length < 3) return play();
    api.prog(`Round <b>${round + 1}</b>/${R}`); msg.textContent = '👂 Listen…';
    seq.forEach((n, k) => api.later(() => tone(n), 600 + k * 480));
    api.later(() => { input = true; msg.textContent = '🎵 Your turn!'; }, 600 + seq.length * 480);
  };
  padEls.forEach(p => p.onclick = () => {
    if (!input) return; const n = +p.dataset.n; tone(n, 200);
    if (n !== seq[pos]) { input = false; msg.textContent = '😵 Off beat!'; sfx('bad'); return api.later(() => api.done(round / R), 900); }
    pos++;
    if (pos === seq.length) { input = false; round++; body.querySelector('.crowd').classList.add('hype'); setTimeout(() => body.querySelector('.crowd')?.classList.remove('hype'), 700); if (round >= R) { msg.textContent = '🔥 Encore!!'; return api.later(() => api.done(1), 900); } msg.textContent = '✨ Nailed it!'; api.later(play, 900); }
  });
  api.later(play, 500);
};

ENGINES.timing = (body, id, api) => {
  const C = TIMING[id], N = 5; let i = 0, score = 0, x = 0, dir = 1, raf = 0, zone = null, locked = false;
  api.partial = () => score / N;
  body.innerHTML = `<div class="tm-subj"><span>${pick(C.subj)}</span></div><div class="track"><div class="zone"></div><div class="marker"></div></div><p class="tm-msg muted">Tap when the marker is in the green zone</p><button class="btn big pink tm-go">${C.verb}</button>`;
  const track = body.querySelector('.track'), mk = body.querySelector('.marker'), zn = body.querySelector('.zone'), msg = body.querySelector('.tm-msg');
  const setup = () => {
    if (i >= N) { cancelAnimationFrame(raf); return api.done(score / N); }
    api.prog(`Try <b>${i + 1}</b>/${N} · ⭐ ${score.toFixed(1).replace('.0', '')}`);
    const w = 26 - i * 3; zone = [rnd(10, 90 - w), 0]; zone[1] = zone[0] + w; zn.style.left = zone[0] + '%'; zn.style.width = w + '%';
    body.querySelector('.tm-subj span').textContent = pick(C.subj); locked = false;
  };
  const speed = () => .9 + i * .25;
  const loop = () => { if (!locked) { x += dir * speed(); if (x >= 100 || x <= 0) { dir *= -1; x = clamp(x, 0, 100); } mk.style.left = x + '%'; } raf = requestAnimationFrame(loop); };
  const hit = () => {
    if (locked) return; locked = true;
    const inZ = x >= zone[0] && x <= zone[1], near = x >= zone[0] - 6 && x <= zone[1] + 6, s = inZ ? 1 : near ? .5 : 0; score += s;
    msg.textContent = s === 1 ? '✨ ' + pick(C.hit) : s ? '👍 Close!' : '💨 ' + pick(C.miss); sfx(s === 1 ? 'good' : s ? 'pop' : 'bad');
    track.classList.remove('hit', 'miss'); void track.offsetWidth; track.classList.add(s ? 'hit' : 'miss');
    i++; api.later(setup, 900);
  };
  body.querySelector('.tm-go').onclick = hit;
  setup(); loop();
  const origStop = api.stop; api.stop = () => { cancelAnimationFrame(raf); origStop(); };
};

/* ---------- Career tab ---------- */
let jobFilter = 'open';
function renderCareer(v) {
  const j = S.job && jobOf(S.job.id), t = dayState(), cur = S.edu.cur && PROGRAMS[S.edu.cur.id];
  const rating = S.job ? (S.job.perf >= 85 ? '⭐⭐⭐ Outstanding' : S.job.perf >= 65 ? '⭐⭐ Strong' : S.job.perf >= 40 ? '⭐ Meets expectations' : '⚠️ Needs improvement') : '';
  const list = JOBS.filter(jb => jobFilter === 'all' || (jobFilter === 'part' ? jb.part : !meets(jb).length)).sort((a, b) => a.pay - b.pay);
  v.innerHTML = `<div class="career">
    <div class="card job-card">${j ? `
      <div class="job-now"><span class="je big">${j.e}</span><div><small class="eyebrow">Your job</small><b>${jobTitle()}</b><small>${fmt(S.job.salary)}/yr · ${S.job.years} yr${S.job.years === 1 ? '' : 's'}${S.job.warn ? ' · ⚠️ on warning' : ''}</small></div></div>
      <div class="perf"><span>Performance</span><div class="relbar"><i style="width:${S.job.perf}%"></i></div><b>${Math.round(S.job.perf)}</b></div>
      <div class="job-meta"><span>🏢 ${S.job.shifts} shift${S.job.shifts === 1 ? '' : 's'} this year</span><span>⭐ ${S.job.stars} stars</span><span>📋 On track: ${rating}</span></div>
      <button class="work-btn" id="workBtn" ${t.work ? 'disabled' : ''}><span>${t.work ? '✅' : '🏢'}</span><b>${t.work ? 'Done for today' : 'Go to work'}</b><small>${t.work ? 'Come back tomorrow' : esc(shiftLabel(j)) + ' · 8 hours'}</small></button>
      <div class="pbtns"><button class="btn" id="otBtn">⚡ Overtime</button><button class="btn soft" id="quitBtn">🚪 Quit</button>${S.age >= 60 ? '<button class="btn soft" id="retireBtn">🏖️ Retire</button>' : ''}</div>
      <p class="muted small">Your annual review happens on your birthday. Better shifts mean better raises, bonuses and promotions.</p>`
      : `<div class="job-now"><span class="je big">${S.retired ? '🏖️' : S.age < 10 ? '🧸' : '📋'}</span><div><small class="eyebrow">Your job</small><b>${S.retired ? 'Retired' : S.age < 10 ? 'Too young to work' : 'Looking for work'}</b><small>${S.retired ? 'Enjoy it!' : S.age < 10 ? 'Enjoy being a kid!' : 'Pick something from the job board.'}</small></div></div>
      ${S.age >= 60 && !S.retired ? '<button class="btn soft" id="retireBtn">🏖️ Retire</button>' : ''}`}
    </div>
    <div class="card school-card"><h3>🎓 School & training</h3>
      ${S.age < 5 ? '<p class="muted">School starts at age 5.</p>' : S.age < 18 ? `<p>Grade average: <b class="grade">${gradeOf()}</b></p><p class="muted small">Study to raise 🧠 smarts. University, trade school and academies open at 18.</p>` : ''}
      ${cur ? `<div class="enrolled"><span class="pe">${cur.e}</span><div><b>${cur.n}</b><small>Year ${S.edu.cur.yr} of ${cur.yrs} · ${fmt(cur.cost)}/yr</small><div class="relbar"><i style="width:${(S.edu.cur.yr - 1) / cur.yrs * 100}%"></i></div></div></div>
        <div class="pbtns"><button class="btn pink" id="classBtn" ${t.cls ? 'disabled' : ''}>${t.cls ? '✅ Went to class' : '📚 Go to class (3h)'}</button><button class="btn soft" id="dropBtn">Drop out</button></div>` : ''}
      ${S.edu.done.length ? `<div class="diplomas">${S.edu.done.map(id => `<span>${PROGRAMS[id].e} ${PROGRAMS[id].n}</span>`).join('')}</div>` : ''}
      ${S.age >= 18 && !cur ? `<button class="btn pink" id="progBtn">🎓 Browse programs</button>` : ''}
    </div>
    <div class="card jobs-card"><div class="jobs-head"><h3>📋 Job board</h3><div class="chips">${[['open', 'You qualify'], ['part', 'Part-time'], ['all', 'All careers']].map(([k, l]) => `<button class="chip ${jobFilter === k ? 'sel' : ''}" data-jf="${k}">${l}</button>`).join('')}</div></div>
      ${studying() ? '<p class="muted small">Students can only take part-time gigs.</p>' : ''}
      <div class="jobs">${list.length ? list.map(jb => { const miss = meets(jb), blocked = studying() && !jb.part; return `<div class="jcard ${miss.length || blocked ? 'locked' : ''}"><span class="je">${jb.e}</span><div><b>${jb.n}</b><small>${fmt(payOf(jb))}/yr${jb.part ? ' · part-time' : ''}${jb.luck ? ' · competitive!' : ''}</small><small class="shift">🎮 ${esc(shiftLabel(jb))}</small>${miss.length ? `<em>Needs ${miss.join(', ')}</em>` : ''}</div>
        <button class="btn sm ${miss.length || blocked ? '' : 'pink'}" data-apply="${jb.id}" ${miss.length || blocked || S.job?.id === jb.id ? 'disabled' : ''}>${S.job?.id === jb.id ? 'Current' : 'Apply'}</button></div>`; }).join('') : '<p class="muted">Nothing here yet. Try "All careers" to see what to work toward.</p>'}</div>
    </div></div>`;
  const on = (sel, fn) => { const e = v.querySelector(sel); if (e) e.onclick = fn; };
  on('#workBtn', () => goToWork());
  on('#otBtn', ev => { if (!useEnergy()) return; S.job.perf = clamp(S.job.perf + rnd(8, 14)); addStat('happy', -2); floatText(ev, '+📈', 'good'); sfx('pop'); toast('⚡ You stayed late. Your boss noticed!'); refresh(); });
  on('#quitBtn', () => modal({ title: 'Quit your job?', buttons: [{ t: 'Stay' }, { t: 'Quit', cls: 'pink', fn: () => { log(`🚪 Quit job as ${jobTitle()}.`); S.job = null; } }] }));
  on('#retireBtn', () => { S.pension = S.job ? Math.round(S.job.salary * .2) : 9000; S.job = null; S.retired = true; log('🏖️ Retired!'); confetti(); refresh(); });
  on('#classBtn', ev => attendClass(ev));
  on('#dropBtn', () => modal({ title: `Drop out of ${cur.n}?`, body: '<p>You won\'t get a refund for past years.</p>', buttons: [{ t: 'Keep studying' }, { t: 'Drop out', cls: 'pink', fn: () => { log(`🚪 Dropped out of ${cur.n}.`); S.edu.cur = null; } }] }));
  on('#progBtn', () => programPicker());
  v.querySelectorAll('[data-jf]').forEach(b => b.onclick = () => { jobFilter = b.dataset.jf; sfx('tap'); renderCareer(v); });
  v.querySelectorAll('[data-apply]').forEach(b => b.onclick = () => {
    const jb = jobOf(b.dataset.apply);
    const rb = window.recordBlock?.(jb); if (rb) { sfx('bad'); return modal({ title: '📋 Background check', body: `<p>${rb}</p>`, buttons: [{ t: 'Ugh, OK' }] }); }
    const ok = Math.random() < (jb.luck || .85);
    if (ok) {
      markYear('productive'); S.job = { id: jb.id, salary: payOf(jb), perf: 50, years: 0, lvl: jb.part ? 1 : 0, shifts: 0, stars: 0 }; S.retired = false; log(`💼 Hired as ${jb.n}!`); sfx('win'); confetti(50);
      modal({ title: `🎉 You're hired!`, body: `<p style="font-size:64px;text-align:center;margin:0">${jb.e}</p><p>Welcome aboard, <b>${jb.n}</b>! Salary: <b>${fmt(payOf(jb))}/yr</b>.</p><p class="muted">Every day you can <b>Go to work</b> and play a shift: <b>${esc(shiftLabel(jb))}</b>. Great shifts earn tips and set you up for a raise at your annual review.</p>`, buttons: [{ t: 'Maybe later', cls: 'soft' }, { t: 'Start my first shift!', cls: 'pink', fn: () => setTimeout(goToWork, 50) }] });
    } else { sfx('bad'); toast(`📭 ${jb.n}: "We went with another candidate."`); }
    refresh();
  });
}

/* high-school graduation choice */
function collegeOffer() {
  modal({
    title: '🎓 What\'s next after high school?', cls: 'wide',
    body: `<p class="muted">You can always go back to school later from the Career tab.</p><div class="path-grid">
      <button class="path" data-k="uni"><i>🏛️</i><b>University</b><small>4 years · Computer Science, Nursing, Business, Design and more</small></button>
      <button class="path" data-k="trade"><i>🔪</i><b>Trade school or academy</b><small>1–2 years · Culinary, Beauty, Flight, Police, Fire, Trades</small></button>
      <button class="path" data-k="work"><i>💼</i><b>Start working</b><small>Earn money now with entry-level jobs</small></button></div>`,
    buttons: [],
    onOpen: (el, close) => el.querySelectorAll('.path').forEach(b => b.onclick = () => {
      const k = b.dataset.k; close();
      if (k === 'work') { log('💼 Skipped school to start working.'); setTimeout(() => go('career'), 30); }
      else setTimeout(() => programPicker(k === 'uni' ? ['uni'] : ['trade', 'academy'], k === 'uni' ? '🏛️ Pick your major' : '🔧 Pick a program'), 30);
    }),
  });
}
