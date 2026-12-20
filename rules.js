/* ================= YEARLY REQUIREMENTS (16+) · new goals · legacy ribbons ================= */
/* From age 16, each year you must: cook a meal, go to work/school (or do something productive),
   and finish one rotating "yearly challenge" before you can Age Up. In jail: do one yard activity. */

const CHALLENGES = [
  { id: 'social', e: '📸', n: 'Post or like something on Lifegram', how: '📱 Phone → Lifegram', ok: () => S.age >= 13 },
  { id: 'play', e: '🎮', n: 'Play a mini-game', how: '📱 Phone → Games, or the Game Corner downtown' },
  { id: 'venue', e: '🏙️', n: 'Visit a place downtown', how: '🏙️ Town → Downtown' },
  { id: 'friend', e: '🤝', n: 'Hang out with a friend', how: '💞 People, or a social activity on the 🌞 Day tab', ok: () => S.friends.length > 0 },
  { id: 'love', e: '💘', n: 'Go on a date or have a deep talk', how: '💘 Love tab', ok: () => !!S.partner || S.love?.matches?.length > 0 },
  { id: 'pet', e: '🐾', n: 'Play with your pet', how: '💘 Love → Pets', ok: () => S.pets?.length > 0 },
  { id: 'fit', e: '🏃', n: 'Exercise (jog, swim, yoga, hike, bike…)', how: '🌞 Day tab, the park, or the pool downtown' },
  { id: 'garden', e: '🌱', n: 'Water or harvest your garden', how: '🌞 Day → Garden' },
  { id: 'learn', e: '📖', n: 'Read or learn something', how: '🌞 Day → 📚 Learn' },
  { id: 'groceries', e: '🛒', n: 'Buy groceries', how: '🌞 Day → Grocery store' },
];
function markYear(k) { if (!S) return; S.yr ||= {}; S.yr[k] = 1; }
function yearChallenge() {
  S.yr ||= {};
  if (!S.yr.ch || !CHALLENGES.find(c => c.id === S.yr.ch)) S.yr.ch = pick(CHALLENGES.filter(c => !c.ok || c.ok())).id;
  return CHALLENGES.find(c => c.id === S.yr.ch);
}
function yearReqs() {
  if (S.age < 16 && !S.jail) return [];
  const Y = S.yr ||= {};
  if (S.jail) return [{ e: '🔒', n: 'Do something in the yard', done: Y.jail, how: 'Pick any yard activity' }];
  const r = [{ e: '🍳', n: 'Cook a meal at home', done: Y.cook, how: '🌞 Day → Cook', go: 'day' }];
  const job = S.job && jobOf(S.job.id), prog = S.edu.cur;
  if (job) r.push({ e: job.e, n: 'Work at least one shift', done: Y.work, how: '💼 Career → Go to work', go: 'career' });
  else if (prog) r.push({ e: PROGRAMS[prog.id].e, n: 'Go to class', done: Y.school, how: '🌞 Day → Go to class', go: 'day' });
  else if (S.age < 18) r.push({ e: '🏫', n: 'Go to school', done: Y.school, how: '🌞 Day → Go to school', go: 'day' });
  else r.push({ e: '💪', n: S.retired ? 'Do something productive' : 'Work, study, or be productive', done: Y.work || Y.school || Y.productive, how: S.retired ? '🌞 Day → Learn, Chores or Side hustles' : 'Get a job (💼), or do a Learn/Chores/Side hustle activity', go: S.retired ? 'day' : 'career' });
  const c = yearChallenge();
  r.push({ e: c.e, n: c.n, done: Y[c.id], how: c.how, ch: 1 });
  return r;
}
window.ageGate = () => {
  const reqs = yearReqs(), miss = reqs.filter(r => !r.done);
  if (miss.length) {
    sfx('bad');
    modal({ title: '📋 Not so fast!', body: `<p>Before you turn ${S.age + 1}, finish this year's to-do list:</p><div class="yreq big">${reqs.map(r => `<div class="yr-i ${r.done ? 'ok' : ''}"><i>${r.done ? '✅' : r.e}</i><div><b>${r.n}</b><small>${r.done ? 'Done!' : r.how}</small></div></div>`).join('')}</div>`,
      buttons: [{ t: 'OK', cls: 'soft' }, ...(miss[0].go ? [{ t: `Go do it →`, cls: 'pink', fn: () => setTimeout(() => go(miss[0].go), 30) }] : [])] });
    return false;
  }
  S.yr = {}; return true;
};
window.renderYearReqs = el => {
  if (!el) return;
  const reqs = yearReqs(); const ab = $('#ageBtn');
  if (!reqs.length) { el.innerHTML = S.age >= 13 ? '<p class="muted small yr-note">📋 From age 16 you\'ll have a yearly to-do list before you can age up.</p>' : ''; return; }
  const done = reqs.filter(r => r.done).length;
  if (ab) { ab.classList.toggle('locked', done < reqs.length); ab.querySelector('small').textContent = done < reqs.length ? `${done}/${reqs.length} done this year` : `to ${S.age + 1}`; }
  el.innerHTML = `<div class="yreq"><div class="yr-h"><b>📋 This year</b><small>${done}/${reqs.length}</small></div>${reqs.map(r => `<div class="yr-i ${r.done ? 'ok' : ''}"><i>${r.done ? '✅' : r.e}</i><div><b>${r.n}</b><small>${r.done ? 'Done!' : r.how}</small></div>${r.ch && !r.done && S.yr.rr !== 1 ? '<button class="btn sm soft" id="reroll" title="Swap for a different challenge (once a year)">🎲</button>' : ''}</div>`).join('')}</div>`;
  const rr = el.querySelector('#reroll'); if (rr) rr.onclick = () => { const cur = S.yr.ch; S.yr.rr = 1; S.yr.ch = pick(CHALLENGES.filter(c => c.id !== cur && (!c.ok || c.ok()))).id; sfx('tap'); refresh(); };
};

/* ---------- new bucket-list goals ---------- */
GOALS.push(
  { id: 'swipe', e: '💞', n: 'Get a match on Sparkd', test: () => S.flags.matched },
  { id: 'magic', e: '💒', n: 'Throw a wedding with 70%+ magic', test: () => (S.flags.wedMagic || 0) >= 70 },
  { id: 'petpal', e: '🐾', n: 'Adopt a pet from the shelter', test: () => S.flags.petOwner },
  { id: 'ribbon', e: '🎀', n: 'Win a ribbon at the pet show', test: () => S.flags.petRibbon },
  { id: 'adopt', e: '💛', n: 'Adopt a child', test: () => S.flags.adopted },
  { id: 'nest', e: '🔑', n: 'Move out of your parents\' house', test: () => S.flags.movedOut },
  { id: 'dream', e: '🏗️', n: 'Build your dream house', test: () => S.flags.builtHouse },
  { id: 'land', e: '🏘️', n: 'Become a landlord', test: () => S.flags.landlord },
  { id: 'stonks', e: '📈', n: 'Make $10,000 profit on a stock sale', test: () => S.flags.bigGain },
  { id: 'abroad', e: '🌍', n: 'Move to another country', test: () => S.flags.abroad },
  { id: 'gram', e: '📸', n: 'Reach 1,000 Lifegram followers', test: () => (S.social?.followers || 0) >= 1000 },
  { id: 'viral', e: '🚀', n: 'Go viral', test: () => S.flags.viral },
  { id: 'sweet', e: '🍬', n: 'Get 3 stars in Sugar Swap', test: () => S.flags.m3win },
  { id: 'strike', e: '🎳', n: 'Bowl 80+ points', test: () => S.flags.bowl },
  { id: 'comedy', e: '🎤', n: 'Kill it at open mic', test: () => S.flags.comedy },
  { id: 'mayor', e: '🎖️', n: 'Get elected mayor', test: () => S.flags.mayor },
  { id: 'heist', e: '🏦', n: 'Pull off a bank heist', test: () => S.flags.heist },
  { id: 'escape', e: '🏃', n: 'Break out of prison', test: () => S.flags.escaped },
  { id: 'jackpot', e: '🎰', n: 'Win the Mega Lottery', test: () => S.flags.jackpot },
);
{ const g = GOALS.find(x => x.id === 'pet'); if (g) g.test = () => S.pets?.length > 0 || S.flags.petOwner; }

/* ---------- mayor salary ---------- */
YEAR_MONEY.push(lines => { if (!S.mayor || S.jail) return 0; lines.push(`🎖️ Mayor's salary: <b class="pos">+${fmt(70000)}</b>`); return 70000; });
YEAR_MONEY.push(lines => { const f = S.social?.followers || 0; if (f < 100000 || S.jail) return 0; const m = Math.round(f * .02); lines.push(`🌟 Influencer sponsorships: <b class="pos">+${fmt(m)}</b>`); return m; });

/* ---------- legacy ribbon (shown when a life ends) ---------- */
window.ribbonHTML = () => {
  const R = [
    [S.flags.heist || (S.crime?.count || 0) >= 8, '🦹', 'Mastermind'], [S.flags.escaped, '🏃', 'Escape Artist'], [(S.record || []).length >= 3, '⛓️', 'Rebel'],
    [S.flags.mayor, '🎖️', 'Leader'], [(S.social?.followers || 0) >= 100000, '🌟', 'Famous'], [S.money >= 1000000, '💰', 'Rich'],
    [S.kids.length >= 3, '👨‍👩‍👧‍👦', 'Family Person'], [S.pets?.length >= 3 || S.flags.petRibbon, '🐾', 'Animal Lover'], [Object.keys(S.flags.trips || {}).length >= 5 || S.flags.abroad, '🌍', 'Globetrotter'],
    [S.edu.done.length >= 2, '🎓', 'Scholar'], [S.trivia.right >= 40, '🧠', 'Genius'], [S.partner?.status === 'married' && S.partner.rel >= 80, '💞', 'Soulmate'],
    [S.flags.builtHouse || S.props?.length >= 3, '🏗️', 'Builder'], [true, '🌸', 'Content'],
  ];
  const [, e, n] = R.find(r => r[0]);
  return `<div class="ribbon"><span>${e}</span><b>${n}</b><small>Life ribbon</small></div>`;
};
