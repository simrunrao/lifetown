/* ================= CRIME: mischief · heists · court · jail · breakouts · fugitives ================= */

Object.assign(OUTFITS, {
  jumpsuit: { n: 'Orange Jumpsuit', slot: 'top', style: 'hoodie', c: '#ff8a3d', p: 0 },
  jpants: { n: 'Orange Pants', slot: 'bottom', style: 'pants', c: '#f07a30', p: 0 },
});
const CRIMES = [
  { id: 'prank', e: '🥚', n: 'Egg a neighbor\'s house', age: [8, 50], risk: .2, fx: { happy: 4 }, minor: 1, fine: 150, d: 'Splat!' },
  { id: 'skip', e: '🏃', n: 'Skip school', age: [6, 17], risk: .35, fx: { happy: 3, smarts: -2 }, minor: 1, d: 'Arcade instead of algebra' },
  { id: 'sneak', e: '🌙', n: 'Sneak out at night', age: [12, 17], risk: .3, fx: { happy: 5 }, minor: 1, d: 'Out the window…' },
  { id: 'graffiti', e: '🎨', n: 'Spray-paint a mural', age: [12, 70], risk: .25, fx: { happy: 4 }, minor: 1, fine: 400, d: 'Art or vandalism?' },
  { id: 'shoplift', e: '🍫', n: 'Shoplift', age: [9, 90], risk: .3, pay: [15, 250], yrs: [1, 1], d: 'Into the pocket…' },
  { id: 'pickpocket', e: '👛', n: 'Pickpocket a tourist', age: [13, 90], game: 'pickpocket', pass: .6, pay: [40, 600], yrs: [1, 2], d: 'Timing game' },
  { id: 'car', e: '🚗', n: 'Steal a car', age: [16, 90], risk: .45, pay: [2000, 14000], yrs: [2, 5], d: 'Hotwire and go' },
  { id: 'burgle', e: '🏠', n: 'Burgle a mansion', age: [16, 90], game: 'safe', pay: [4000, 30000], yrs: [3, 7], d: 'Crack the safe' },
  { id: 'hack', e: '💻', n: 'Hack a bank', age: [16, 90], smarts: 65, game: 'scramble', pass: .6, pay: [10000, 90000], yrs: [4, 9], d: 'Guess the passwords' },
  { id: 'fraud', e: '🧾', n: 'Cook the books at work', age: [18, 90], job: 1, risk: .35, yrs: [1, 4], d: 'Skim 15% of your salary' },
  { id: 'heist', e: '🏦', n: 'Rob the bank vault', age: [18, 90], game: 'maze', pay: [20000, 20000], yrs: [8, 20], d: 'The big one' },
];
const NICK = ['Knuckles', 'Spoons', 'Tiny', 'Whisper', 'Doc', 'Lefty', 'Smiles', 'Brick', 'Noodle', 'Pockets', 'Ace', 'Buttons'];
const BLOCKED_WITH_RECORD = ['police', 'lawyer', 'teacher', 'nurse', 'doctor', 'sitter', 'advisor', 'pilot', 'astronaut', 'vet', 'accountant'];
MIGRATIONS.push(() => { S.record ||= []; S.crime ||= { count: 0, cred: 0, haul: 0 }; });

const felony = () => (S.record || []).some(r => !r.minor && S.age - r.age < 7);
window.recordBlock = jb => felony() && BLOCKED_WITH_RECORD.includes(jb.id) ? '🔎 Background check failed: your criminal record shows up.' : felony() && Math.random() < .35 ? '📭 They saw your record and went with someone else.' : '';

function crimeMenu() {
  if (S.jail) return toast('🔒 You\'re already in jail!');
  if (S.age < 6) return toast('😇 You\'re too little to be naughty. (So far.)');
  const list = CRIMES.filter(c => S.age >= c.age[0] && S.age <= c.age[1]);
  scene({
    title: '😈 Be naughty', sub: `Street cred ${S.crime.cred} · ${S.record.length ? `${S.record.length} thing${S.record.length > 1 ? 's' : ''} on your record` : 'clean record (for now)'}${S.fugitive ? ' · 🚨 WANTED' : ''}`, bg: ['#2b2540', '#6a4c93'], art: '🌙 🗑️ 🐈‍⬛ 🚨',
    spots: list.map(c => ({
      e: c.e, n: c.n, d: c.d, night: true,
      tag: c.minor ? 'Low stakes' : c.game ? `🎮 ${GAMES[c.game].n}` : `Risk ${c.risk >= .4 ? '🔴' : '🟡'}`,
      lock: () => c.job && !S.job ? 'You need a job' : c.smarts && S.stats.smarts < c.smarts ? `Needs 🧠${c.smarts}` : dayState().acts['crime'] ? 'Lie low until tomorrow' : '',
      fn: (ev, close) => { close(); dayState().acts.crime = 1; setTimeout(() => commit(c), 30); },
    })),
  });
}
function commit(c) {
  passTime(60);
  if (c.id === 'heist') return heistPlan(c);
  if (c.game) {
    let caught = false, haul = 0;
    return runGame(c.game, {
      title: c.n, practice: 1, again: false,
      onEnd: (score, info) => {
        const ok = c.game === 'safe' ? info.cracked : score >= (c.pass || .5);
        if (ok) { haul = rnd(...c.pay); success(c, haul); return [`<span class="pos">+${fmt(haul)}</span>`]; }
        caught = Math.random() < .75; return [caught ? '<span class="neg">🚨 Busted!</span>' : '<span>You got away… empty-handed.</span>'];
      },
      back: () => { if (caught) arrest(c); },
    });
  }
  const caught = Math.random() < c.risk * (1 - Math.min(.5, S.crime.cred / 200));
  if (!caught) {
    const haul = c.id === 'fraud' ? Math.round(S.job.salary * .15) : c.pay ? rnd(...c.pay) : 0;
    success(c, haul); applyFx(c.fx);
    return modal({ title: `${c.e} Got away with it!`, body: `<p>${c.id === 'skip' ? 'You spent the day at the arcade. Nobody noticed.' : c.id === 'sneak' ? 'You watched the sunrise from the water tower with friends.' : c.minor ? 'Nobody saw a thing. 😏' : `You pulled it off${haul ? ` and made <b>${fmt(haul)}</b>` : ''}.`}</p>`, buttons: [{ t: '😎 Nice' }] });
  }
  if (c.minor) {
    S.record.push({ c: c.id, age: S.age, minor: 1 });
    if (S.age < 18) { addStat('happy', -8); S.flags.grounded = S.day + 2; log(`🙅 Got caught (${c.n.toLowerCase()}). Grounded!`); return modal({ title: '🙅 GROUNDED!', body: `<div style="font-size:64px">😤</div><p>Your parents found out. No phone for 2 days, and a very long lecture.</p>`, buttons: [{ t: 'Ugh, fine' }] }); }
    const f = c.fine || 100; addMoney(-f); log(`👮 Caught ${c.n.toLowerCase()}. Fined ${fmt(f)}.`);
    return modal({ title: '👮 Caught!', body: `<p>A police officer saw everything. You paid a <b>${fmt(f)}</b> fine and did community service.</p>`, buttons: [{ t: 'Oops' }] });
  }
  arrest(c);
}
function success(c, haul) {
  S.crime.count++; S.crime.cred += c.minor ? 1 : 4 + Math.round(haul / 5000); S.crime.haul += haul; if (haul) addMoney(haul);
  S.flags.crimes = (S.flags.crimes || 0) + 1; if (c.id === 'heist') S.flags.heist = 1;
  log(`${c.e} ${c.n}${haul ? `: got away with ${fmt(haul)}` : ''}.`);
}
function heistPlan(c) {
  let crew = 0;
  const CREW = [{ e: '🕶️', n: 'Go solo', d: 'Keep everything. 4 guards.', p: 0 }, { e: '💻', n: 'Hire a hacker', d: 'Cuts the cameras: only 3 guards.', p: 5000 }, { e: '🚐', n: 'Getaway driver', d: 'If you\'re spotted, 50% chance they still get you out.', p: 8000 }];
  modal({
    title: '🏦 Plan the heist', body: `<p class="muted">Sneak through the bank, grab the 💰 bags and reach the exit 🚪. Don't get caught in a flashlight!</p><div class="cands">${CREW.map((x, i) => `<button class="cand" data-i="${i}"><span style="font-size:36px">${x.e}</span><b>${x.n}</b><small>${x.d}</small><small>${x.p ? fmt(x.p) : 'Free'}</small></button>`).join('')}</div>`,
    buttons: [{ t: 'Abort', cls: 'soft' }],
    onOpen: (el, close) => el.querySelectorAll('.cand').forEach(b => b.onclick = () => {
      crew = +b.dataset.i; const cr = CREW[crew]; if (S.money < cr.p) return toast('💸 You can\'t afford that crew.');
      addMoney(-cr.p); close(); let caught = false;
      setTimeout(() => runGame('maze', {
        title: 'Bank heist', practice: 1, again: false, guards: crew === 1 ? 3 : 4, loot: 4, time: 70, speed: 560,
        onEnd: (score, info) => {
          const haul = info.loot ? info.loot * rnd(25000, 60000) : 0;
          if (info.escaped || (crew === 2 && Math.random() < .5)) { if (haul) success(c, haul); else success(c, 0); return [info.escaped ? `<span class="pos">💰 ${info.loot} bags · +${fmt(haul)}</span>` : `<span class="pos">🚐 Your driver got you out! +${fmt(haul)}</span>`]; }
          caught = true; return ['<span class="neg">🚨 Surrounded by police!</span>'];
        },
        back: () => { if (caught) arrest(c); },
      }), 30);
    }),
  });
}

/* ---------- arrest & court ---------- */
function arrest(c) {
  const yrs = rnd(...(c.yrs || [1, 2]));
  S.record.push({ c: c.id, age: S.age });
  log(`🚨 Arrested for ${c.n.toLowerCase()}.`); sfx('bad');
  if (S.age < 18) {
    const j = Math.max(1, Math.round(yrs / 2));
    return modal({ title: '🚨 Busted!', body: `<div class="ev-art" style="background:linear-gradient(160deg,#ff8a6b,#ffd2b5)"><span class="ev-e">🚓</span></div><p>Because you're under 18, the judge sends you to <b>juvenile detention for ${j} year${j > 1 ? 's' : ''}</b>.</p>`, buttons: [{ t: '😰 Okay…', fn: () => setTimeout(() => goToJail(j, c, true), 30) }] });
  }
  const lawyerCost = Math.max(3000, yrs * 3500), amLawyer = S.job?.id === 'lawyer';
  modal({
    cls: 'ev-modal', body: `<div class="ev-art" style="background:linear-gradient(160deg,#7f8fb8,#c4cde6)"><span class="ev-e">⚖️</span><div class="ev-me">${avatarSVG({ ...me(), outfit: { ...S.outfit, top: 'jumpsuit', bottom: 'jpants' } }, { w: 70 })}</div></div>
      <div class="ev-body court"><small class="ev-kicker">Lifetown Courthouse</small><h2>${c.e} You're on trial</h2><p class="ev-text">Charge: <b>${c.n.toLowerCase()}</b>. The prosecutor is asking for <b>${yrs} year${yrs > 1 ? 's' : ''}</b>.</p>
      <div class="ev-opts">
        <button class="ev-opt" data-o="pd"><i>🧑‍⚖️</i><span>Use a public defender (free)</span></button>
        <button class="ev-opt" data-o="law"><i>💼</i><span>${amLawyer ? 'Represent yourself (you\'re a lawyer!)' : `Hire a top lawyer (${fmt(lawyerCost)})`}</span></button>
        <button class="ev-opt" data-o="plea"><i>🙏</i><span>Plead guilty for a shorter sentence</span></button>
        <button class="ev-opt" data-o="run"><i>🏃</i><span>Make a run for it!</span></button></div></div>`,
    buttons: [],
    onOpen: (el, close) => el.querySelectorAll('[data-o]').forEach(b => b.onclick = () => {
      const o = b.dataset.o, box = el.querySelector('.court');
      if (o === 'law' && !amLawyer && S.money < lawyerCost) return toast('💸 You can\'t afford that lawyer.');
      if (o === 'law' && !amLawyer) addMoney(-lawyerCost);
      let free = false, sent = yrs, txt;
      if (o === 'pd') { free = Math.random() < .3; txt = free ? 'Your public defender found a loophole!' : 'Your public defender yawned through the whole trial.'; }
      if (o === 'law') { free = Math.random() < (amLawyer ? .7 : .6); txt = free ? 'Your lawyer tore the evidence apart.' : 'Even your fancy lawyer couldn\'t save you.'; if (!free) sent = Math.max(1, yrs - 1); }
      if (o === 'plea') { sent = Math.max(1, Math.ceil(yrs / 2)); txt = 'The judge appreciated your honesty.'; }
      if (o === 'run') {
        if (Math.random() < .3) { S.fugitive = { since: S.age }; S.flags.fugitive = 1; log('🏃 Escaped from the courthouse! Now a fugitive.'); sfx('win'); box.innerHTML = `<h2>🏃 You escaped!</h2><p class="ev-text">You bolted out the side door and vanished. You're a <b>fugitive</b> now. The police may catch up with you… unless you flee to Isla Bonita 🏝️.</p><button class="btn pink big" id="cOk">Lay low</button>`; box.querySelector('#cOk').onclick = () => close(); return; }
        sent = yrs + 2; txt = 'You got tackled by a bailiff before the door. The judge was NOT impressed.';
      }
      sfx('tap'); box.innerHTML = `<div class="gavel">🔨</div><h2>${free ? 'NOT GUILTY!' : `GUILTY: ${sent} year${sent > 1 ? 's' : ''}`}</h2><p class="ev-text">${txt}</p><button class="btn pink big" id="cOk">${free ? '🎉 Walk out free' : '🔒 Go to prison'}</button>`;
      if (free) { S.record.pop(); sfx('win'); confetti(60); log('⚖️ Found not guilty!'); } else sfx('bad');
      box.querySelector('#cOk').onclick = () => { close(); if (!free) setTimeout(() => goToJail(sent, c), 30); };
    }),
  });
}
function goToJail(years, c, juvie) {
  S.jail = { left: years, total: years, crime: c.n, behave: 50, tunnel: 0, juvie: !!juvie, id: rnd(10000, 99999), appealed: -1 };
  S.fugitive = null; S.flags.jailed = 1;
  if (S.job) { log(`📦 Lost your job as ${jobTitle()}.`); S.job = null; }
  if (S.edu.cur) { log('🎓 Dropped out of school.'); S.edu.cur = null; }
  if (S.house?.kind === 'rent') S.house = { kind: 'parents' };
  if (S.partner) { if (S.partner.status !== 'married' && Math.random() < .5) { log(`💔 ${S.partner.name} left you.`); S.partner = null; } else S.partner.rel = clamp(S.partner.rel - 20); }
  log(`🔒 Sent to ${juvie ? 'juvie' : 'prison'} for ${years} year${years > 1 ? 's' : ''}.`);
  go('life');
}

/* ---------- jail life ---------- */
const JAIL_ACTS = [
  { id: 'lift', e: '🏋️', n: 'Lift weights in the yard', fx: { health: 4, looks: 1 }, cred: 1, r: ['You can bench more than Knuckles now.', 'The yard regulars nodded at you. Respect.'] },
  { id: 'library', e: '📚', n: 'Prison library', fx: { smarts: 4 }, r: ['You read a whole law book. Interesting…', 'You started writing your memoir.'] },
  { id: 'kitchen', e: '🧑‍🍳', n: 'Kitchen duty', pay: 25, behave: 6, r: ['You served 400 trays of mystery meat.', 'You snuck extra pudding to your cellmate.'] },
  { id: 'class', e: '🧘', n: 'Good-behavior class', behave: 10, fx: { happy: 2 }, r: ['You learned breathing exercises.', 'The counselor said you\'re making progress.'] },
  { id: 'friend', e: '🤝', n: 'Befriend an inmate', cred: 3, special: 'friend', r: [] },
  { id: 'cards', e: '🃏', n: 'Card game in the yard', special: 'cards', r: [] },
  { id: 'fight', e: '🥊', n: 'Pick a fight', special: 'fight', r: [] },
  { id: 'call', e: '📞', n: 'Call home', fx: { happy: 4 }, r: ['Mom cried. You cried. It was nice.', 'Your friends caught you up on all the gossip.'] },
  { id: 'dig', e: '🥄', n: 'Dig a secret tunnel', special: 'dig', r: [] },
];
function renderJail(v) {
  const J = S.jail, t = dayState();
  v.innerHTML = `<div class="jail">
    <div class="card cell-card"><div class="cell"><div class="cell-av bob">${avatarSVG(me(), { w: 150 })}</div><div class="bars"></div><span class="cell-tag">#${J.id}</span></div>
      <h2>${J.juvie ? '🏫 Juvenile Hall' : '🔒 Lifetown State Prison'}</h2><p class="muted">Serving time for ${esc(J.crime.toLowerCase())}</p>
      <div class="sentence"><span><b>${J.left}</b><small>year${J.left === 1 ? '' : 's'} left</small></span><span><b>${J.total - J.left}</b><small>served</small></span><span><b>${S.crime.cred}</b><small>street cred</small></span></div>
      <div class="perf"><span>😇 Behavior</span><div class="relbar"><i style="width:${J.behave}%"></i></div><b>${J.behave}</b></div>
      ${J.tunnel ? `<div class="perf"><span>🥄 Tunnel</span><div class="relbar"><i style="width:${J.tunnel}%;background:#b98a5a"></i></div><b>${J.tunnel}%</b></div>` : ''}
      <p class="muted small">Good behavior (70+) after serving half your sentence gets you a parole hearing on your birthday.</p></div>
    <div class="card act-card"><button class="age-btn" id="ageBtn"><span class="cake">📅</span><b>Serve a year</b><small>to age ${S.age + 1}</small></button><div id="yearReqs"></div>
      <h3>Yard time <small>one of each per day</small></h3>
      <div class="jail-acts">${JAIL_ACTS.map(a => `<button class="dact ${t.acts['j' + a.id] ? 'done' : ''}" data-j="${a.id}" ${t.acts['j' + a.id] ? 'disabled' : ''}><i>${t.acts['j' + a.id] ? '✅' : a.e}</i><b>${a.n}</b><small>${a.special === 'dig' ? 'Shh… 10% chance a guard notices' : a.special === 'fight' ? 'Cred up, behavior down' : a.pay ? `+${fmt(a.pay)}` : ''}</small><span class="fx">${fxChips(a.fx)}</span></button>`).join('')}</div>
      <div class="pbtns"><button class="btn" id="appeal" ${J.appealed === S.age || J.juvie ? 'disabled' : ''}>📝 File an appeal ($2,000)</button><button class="btn pink" id="escape">🚨 Attempt a breakout</button></div>
      <button class="btn soft" id="sleepBtn">🛏️ Lights out (sleep)</button></div>
    <div class="card log-card"><h3>📜 Life story</h3><div class="log">${S.log.slice(0, 40).map(l => `<p><b>${l.a}</b>${l.t}</p>`).join('')}</div></div></div>`;
  $('#ageBtn').onclick = ageUp;
  window.renderYearReqs?.($('#yearReqs'));
  $('#sleepBtn').onclick = () => sleep();
  v.querySelectorAll('[data-j]').forEach(b => b.onclick = ev => jailAct(JAIL_ACTS.find(a => a.id === b.dataset.j), ev));
  $('#appeal').onclick = () => {
    if (S.money < 2000) return toast('💸 Appeals cost $2,000.');
    addMoney(-2000); J.appealed = S.age; const ok = Math.random() < .25 + J.behave / 400;
    if (ok) { const cut = Math.ceil(J.left / 2); J.left -= cut; sfx('win'); toast(`⚖️ Appeal granted! ${cut} year${cut > 1 ? 's' : ''} off your sentence.`); log('⚖️ Won an appeal.'); if (J.left <= 0) release('Your appeal freed you!'); }
    else { sfx('bad'); toast('⚖️ Appeal denied.'); }
    refresh();
  };
  $('#escape').onclick = breakout;
}
function jailAct(a, ev) {
  const J = S.jail, t = dayState(); if (t.acts['j' + a.id]) return;
  if (late()) return toast('🌙 Lights out! Get some sleep.');
  t.acts['j' + a.id] = 1; passTime(90); markYear('jail'); applyFx(a.fx, ev);
  if (a.cred) S.crime.cred += a.cred; if (a.behave) J.behave = clamp(J.behave + a.behave); if (a.pay) addMoney(a.pay, ev);
  let r = a.r.length ? pick(a.r) : '';
  if (a.special === 'friend') { const f = npc(S.age); f.name = `${f.name.split(' ')[0]} "${pick(NICK)}" ${f.name.split(' ')[1]}`; f.rel = 40; S.friends.push(f); r = `You and ${f.name} bonded over terrible prison food.`; }
  if (a.special === 'cards') { setTimeout(() => runGame('hilo', { title: 'Yard cards', practice: 1, again: false, onEnd: sc => { S.crime.cred += Math.round(sc * 4); return [`<span class="pos">+${Math.round(sc * 4)} cred</span>`]; } }), 30); return refresh(); }
  if (a.special === 'fight') { const win = Math.random() < .45 + S.stats.health / 300; if (win) { S.crime.cred += 10; J.behave = clamp(J.behave - 15); addStat('health', -4); r = 'You won the fight. Nobody messes with you now.'; } else { addStat('health', -14); J.behave = clamp(J.behave - 10); r = 'You lost. Badly. A week in the infirmary.'; } sfx(win ? 'good' : 'bad'); }
  if (a.special === 'dig') { if (Math.random() < .1) { J.tunnel = 0; J.behave = clamp(J.behave - 20); J.left++; J.total++; sfx('bad'); r = '🔦 A guard found your tunnel! +1 year.'; } else { J.tunnel = Math.min(100, J.tunnel + rnd(8, 16)); r = J.tunnel >= 100 ? 'The tunnel is finished. It leads under the wall… 👀' : `You scraped away with a spoon. Tunnel ${J.tunnel}% done.`; } }
  sfx('pop'); if (r) { toast(`${a.e} ${r}`); log(`${a.e} ${r}`); }
  refresh();
}
function breakout() {
  const J = S.jail;
  if (J.tunnel >= 100) return modal({ title: '🥄 Use the tunnel?', body: '<p>Your tunnel is done. Crawl out tonight?</p>', buttons: [{ t: 'Not yet', cls: 'soft' }, { t: '🕳️ Go!', cls: 'pink', fn: () => { setTimeout(() => escaped('You crawled through your tunnel and popped up outside the wall!'), 30); } }] });
  modal({
    title: '🚨 Break out of prison?', body: `<p>Sneak through the cell block and reach the exit 🚪 without getting caught in a guard's flashlight.</p><p class="muted small">Caught = +2 years and your behavior record is wiped. ${J.tunnel >= 50 ? 'Your half-dug tunnel gives you a head start (fewer guards).' : 'Tip: digging a tunnel makes it easier.'}</p>`,
    buttons: [{ t: 'Stay put', cls: 'soft' }, { t: '🏃 Make a break for it', cls: 'pink', fn: () => {
      let result = null;
      setTimeout(() => runGame('maze', { title: 'Prison break', practice: 1, again: false, guards: J.tunnel >= 50 ? 2 : 3 + (J.juvie ? -1 : 0), time: 60, speed: J.juvie ? 750 : 620, onEnd: (sc, info) => { result = !!info.escaped; return [result ? '<span class="pos">🏃 Over the wall!</span>' : '<span class="neg">🚨 Caught!</span>']; }, back: () => { if (result) escaped('You slipped past the guards and over the wall!'); else if (result === false) { J.left += 2; J.total += 2; J.behave = 0; J.tunnel = 0; log('🚨 Failed a prison break. +2 years.'); toast('🚨 Solitary confinement. +2 years.'); refresh(); } } }), 30);
    } }],
  });
}
function escaped(txt) {
  S.jail = null; S.fugitive = { since: S.age }; S.flags.escaped = 1; S.flags.fugitive = 1; log('🏃 Escaped from prison! Now a fugitive.'); confetti(100); sfx('win');
  modal({ title: '🏃 YOU ESCAPED!', body: `<div class="ev-art" style="background:linear-gradient(160deg,#3a3567,#8a6fc9)"><span class="ev-e">🌙</span><div class="ev-me">${avatarSVG(me(), { w: 70 })}</div></div><p>${txt}</p><p>You're a <b>fugitive</b>. Every year there's a chance the police find you… unless you move to 🏝️ <b>Isla Bonita</b> (💰 Money → 🌍 Move).</p>`, buttons: [{ t: '🕶️ Lay low', cls: 'pink' }] });
  go('life');
}
function release(txt) {
  S.jail = null; S.flags.exCon = 1; log('🔓 Released from prison.'); confetti(60); sfx('win');
  setTimeout(() => modal({ title: '🔓 You\'re free!', body: `<p>${txt}</p><p class="muted">Your record may make some jobs harder to get for a few years.</p>`, buttons: [{ t: '🌞 Freedom!', cls: 'pink' }] }), 30);
}
function jailBlock(v) {
  v.innerHTML = `<div class="card center-card"><div style="font-size:70px">🔒</div><h2>You're behind bars</h2><p class="muted">No ${({ day: 'day trips', town: 'town walks', shop: 'shopping', career: 'job hunting', money: 'banking', love: 'dates', phone: 'phone (it was confiscated)', home: 'going home' })[tab] || 'fun'} while you're serving time.</p><button class="btn pink" id="toYard">🔒 Back to the yard</button></div>`;
  $('#toYard').onclick = () => go('life');
}

/* ---------- yearly: sentences, parole, manhunts ---------- */
YEAR_MONEY.push(lines => {
  const J = S.jail;
  if (J) {
    J.left--; if (S.age >= 18 && J.juvie && J.left > 0) { J.juvie = false; lines.push('🎂 You turned 18 and were moved to adult prison.'); }
    if (J.left <= 0) { lines.push('🔓 Your sentence is complete!'); setTimeout(() => release('You served your full sentence. The gates open.'), 0); }
    else if (J.behave >= 70 && J.total - J.left >= J.total / 2) setTimeout(parole, 0);
    else lines.push(`🔒 ${J.left} year${J.left === 1 ? '' : 's'} left on your sentence.`);
  }
  if (S.fugitive && S.city !== 'isla' && Math.random() < .3) {
    lines.push('🚨 The police tracked you down!'); const extra = rnd(3, 6);
    setTimeout(() => modal({ title: '🚨 Caught!', body: `<p>After ${S.age - S.fugitive.since} year${S.age - S.fugitive.since === 1 ? '' : 's'} on the run, the police found you. ${extra} more years.</p>`, buttons: [{ t: '😩', fn: () => setTimeout(() => goToJail(extra, { n: 'Escaping custody' }), 30) }] }), 0);
  } else if (S.fugitive) lines.push(S.city === 'isla' ? '🏝️ Safe on Isla Bonita. Nobody\'s looking for you here.' : '🕶️ Another year on the run…');
  return 0;
});
function parole() {
  const J = S.jail; if (!J) return;
  modal({
    cls: 'ev-modal', body: `<div class="ev-art" style="background:linear-gradient(160deg,#a7c4e8,#e4eefb)"><span class="ev-e">🧑‍⚖️</span></div><div class="ev-body"><small class="ev-kicker">Parole hearing</small><h2>"Why should we let you out early?"</h2>
      <div class="ev-opts"><button class="ev-opt" data-k="0"><span>"I've changed. I want to make things right."</span></button><button class="ev-opt" data-k="1"><span>"I was framed!"</span></button><button class="ev-opt" data-k="2"><span>"The food here is terrible."</span></button></div></div>`,
    buttons: [],
    onOpen: (el, close) => el.querySelectorAll('[data-k]').forEach(b => b.onclick = () => {
      const ok = Math.random() < [.75, .25, .1][+b.dataset.k];
      close(); if (ok) release('The parole board believed you. Early release!'); else { toast('🧑‍⚖️ Parole denied. Try again next year.'); sfx('bad'); }
    }),
  });
}
window.renderJail = renderJail; window.crimeMenu = crimeMenu; window.jailBlock = jailBlock;
