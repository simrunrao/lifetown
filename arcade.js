/* ================= ARCADE: venue scenes + mini-games ================= */
/* scene(cfg) opens a "place" with clickable spots. runGame(id, opts) plays a mini-game in a modal.
   Both are used by downtown venues, the phone, love, crime and jail. */

/* ---------- scenes ---------- */
// cfg: { title, sub, bg:[c1,c2], art, spots:[{ e, n, d, tag, lock, once, fn(ev, close) }] }
function scene(cfg) {
  modal({
    cls: 'scene-modal',
    body: `<div class="scene"><div class="sc-head" style="background:linear-gradient(160deg,${cfg.bg[0]},${cfg.bg[1]})">
        <div class="sc-art">${[...cfg.art].filter(c => c.trim()).length ? cfg.art.split(' ').map((e, i) => `<span style="animation-delay:${i * .25}s">${e}</span>`).join('') : ''}</div>
        <div class="sc-me">${avatarSVG(me(), { w: 64 })}</div>
        <div class="sc-title"><h2>${cfg.title}</h2><small>${cfg.sub || ''}</small></div><button class="sc-x" title="Leave">✕</button></div>
      <div class="sc-spots"></div><p class="sc-foot muted small"></p></div>`,
    buttons: [],
    onOpen: (el, close) => {
      el.querySelector('.sc-x').onclick = () => close();
      const draw = () => {
        const t = dayState();
        el.querySelector('.sc-foot').innerHTML = `🕒 ${clockStr()} · 💰 ${fmt(S.money)}${S.tickets ? ` · 🎟️ ${S.tickets} tickets` : ''}`;
        el.querySelector('.sc-spots').innerHTML = cfg.spots.filter(s => !s.hide?.()).map((s, i) => {
          const lock = typeof s.lock === 'function' ? s.lock() : s.lock, done = s.once && t.acts['v:' + s.once];
          return `<button class="vspot ${lock ? 'locked' : ''} ${done ? 'done' : ''}" data-i="${i}"><i>${done ? '✅' : s.e}</i><b>${s.n}</b><small>${lock || (done ? 'Done today' : (typeof s.tag === 'function' ? s.tag() : s.tag) || '')}</small>${s.d ? `<em>${s.d}</em>` : ''}</button>`;
        }).join('');
        el.querySelectorAll('.vspot').forEach(b => b.onclick = ev => {
          const s = cfg.spots.filter(x => !x.hide?.())[+b.dataset.i], lock = typeof s.lock === 'function' ? s.lock() : s.lock;
          if (lock) { sfx('bad'); return toast('🔒 ' + lock); }
          if (s.once && dayState().acts['v:' + s.once]) return toast('✅ You already did that today.');
          if (late() && !s.night) { sfx('bad'); return toast('🌙 It\'s too late. Everything here is closed. Get some sleep!'); }
          sfx('tap');
          const r = s.fn(ev, close);
          if (r !== false && s.once) dayState().acts['v:' + s.once] = 1;
          if (el.isConnected) { draw(); renderHUD(); save(); }
        });
      };
      draw();
    },
  });
}
// a quick "do it" activity inside a scene: costs money/time, applies stats, toasts a line
function spotDo(ev, { cost = 0, hrs = 1, fx = {}, r = [], kidFree = true, mark } = {}) {
  const c = S.age < 18 && kidFree ? 0 : cost;
  if (c && S.money < c) { sfx('bad'); toast('💸 Not enough money!'); return false; }
  if (c) addMoney(-c, ev);
  passTime(hrs * 60); applyFx(fx, ev); sfx('pop');
  const line = typeof r === 'function' ? r() : pick(r); if (line) { toast(line); log(line); }
  if (mark) markYear(mark);
  return true;
}

/* ---------- game runner ---------- */
const GAMES = {};
// opts: { title, stake, tickets, practice, onEnd(score, info) -> [lines], again, back }
function runGame(id, opts = {}) {
  const G = GAMES[id]; if (!G) return;
  if (opts.stake) { if (S.money < opts.stake) { sfx('bad'); return toast(`💸 You need ${fmt(opts.stake)} to play.`); } addMoney(-opts.stake); }
  let finished = false;
  modal({
    cls: 'mg-modal',
    body: `<div class="mg mg-${id}"><div class="mg-top"><span class="mg-title">${G.e} <b>${opts.title || G.n}</b></span><span class="mg-prog"></span><button class="mg-x">Leave</button></div><div class="mg-body"></div></div>`,
    buttons: [],
    onOpen: (el, close) => {
      const body = el.querySelector('.mg-body'), prog = el.querySelector('.mg-prog'), timers = [];
      const api = {
        opts, prog: t => prog.innerHTML = t,
        every: (fn, ms) => { const h = setInterval(fn, ms); timers.push(h); return h; },
        later: (fn, ms) => { const h = setTimeout(fn, ms); timers.push(h); return h; },
        stop: () => timers.forEach(h => { clearInterval(h); clearTimeout(h); }),
        done: (score, info = {}) => {
          if (finished) return; finished = true; api.stop(); score = clamp(score, 0, 1);
          const stars = score >= .85 ? 3 : score >= .55 ? 2 : score >= .25 ? 1 : 0;
          const lines = [];
          if (opts.stake) { const pay = Math.round(opts.stake * (info.mult || 0)); if (pay) { addMoney(pay); lines.push(`<span class="pos">+${fmt(pay)}</span>`); } else lines.push(`<span class="neg">-${fmt(opts.stake)}</span>`); }
          if (opts.tickets) { const tk = Math.round(score * 50) + (stars === 3 ? 25 : 5); S.tickets = (S.tickets || 0) + tk; lines.push(`<span class="pos">+${tk} 🎟️</span>`); }
          if (!opts.practice && !opts.stake && stars) { addStat('happy', stars); }
          S.flags.games = (S.flags.games || 0) + 1; markYear('play');
          (opts.onEnd?.(score, info) || []).forEach(l => lines.push(l));
          if (id === 'match3' && stars === 3) S.flags.m3win = 1;
          save(); renderHUD();
          sfx(stars >= 2 || info.mult > 1 ? 'win' : stars ? 'good' : 'bad'); if (stars === 3 || info.mult >= 2) confetti(50);
          body.innerHTML = `<div class="shift-done"><div class="sd-stars">${[0, 1, 2].map(i => `<span class="${i < stars ? 'on' : ''}" style="animation-delay:${i * .18}s">★</span>`).join('')}</div>
            <h3>${info.title || ['Better luck next time', 'Not bad!', 'Great game!', 'Incredible!'][stars]}</h3><p class="boss">${info.label || ''}</p>
            <div class="fxrow">${lines.join('')}</div>
            <div class="pbtns center">${opts.again !== false ? `<button class="btn" id="gAgain">🔁 Play again${opts.stake ? ` (${fmt(opts.stake)})` : ''}</button>` : ''}<button class="btn pink" id="gOk">${opts.back ? '↩ Back' : 'Done ✨'}</button></div></div>`;
          el.querySelector('.mg-x')?.remove(); prog.textContent = '';
          body.querySelector('#gOk').onclick = () => { close(); opts.back && setTimeout(opts.back, 30); };
          const ag = body.querySelector('#gAgain'); if (ag) ag.onclick = () => { close(); setTimeout(() => runGame(id, opts), 30); };
        },
      };
      el.querySelector('.mg-x').onclick = () => api.done(api.partial ? api.partial() : 0, api.leaveInfo?.() || {});
      G.run(body, api, opts);
    },
  });
}
const cardHTML = c => `<div class="pc ${c.s === '♥' || c.s === '♦' ? 'red' : ''} ${c.hide ? 'back' : ''}">${c.hide ? '' : `<b>${c.r}</b><i>${c.s}</i>`}</div>`;
function newDeck() { const d = []; for (const s of ['♠', '♥', '♦', '♣']) ['A', '2', '3', '4', '5', '6', '7', '8', '9', '10', 'J', 'Q', 'K'].forEach((r, i) => d.push({ r, s, v: i + 1 })); return shuffle(d); }

/* ---------- Sugar Swap (match 3) ---------- */
GAMES.match3 = {
  n: 'Sugar Swap', e: '🍬', d: 'Swap sweets to match 3 or more',
  run(body, api) {
    const K = ['🍓', '🍋', '🫐', '🍬', '🧁', '🍩'], N = 7, GOAL = 2600; let moves = 18, score = 0, sel = null, busy = false, uid = 0;
    let g = []; const cell = () => ({ k: rnd(0, K.length - 1), id: uid++ });
    for (let i = 0; i < N * N; i++) { let c; do { c = cell(); } while ((i % N >= 2 && g[i - 1].k === c.k && g[i - 2].k === c.k) || (i >= 2 * N && g[i - N].k === c.k && g[i - 2 * N].k === c.k)); g.push(c); }
    api.partial = () => score / GOAL;
    body.innerHTML = `<div class="m3-hud"><span>🎯 Goal <b>${GOAL}</b></span><div class="relbar"><i class="m3-bar"></i></div><span class="m3-moves"></span></div><div class="m3" style="--n:${N}"></div><p class="muted small center">Tap a sweet, then a neighbor to swap. Or swipe!</p>`;
    const board = body.querySelector('.m3');
    const draw = (pop = new Set(), fresh = new Set()) => {
      board.innerHTML = g.map((c, i) => `<button class="m3c ${sel === i ? 'sel' : ''} ${pop.has(i) ? 'pop' : ''} ${fresh.has(c.id) ? 'drop' : ''}" data-i="${i}">${c ? K[c.k] : ''}</button>`).join('');
      body.querySelector('.m3-bar').style.width = Math.min(100, score / GOAL * 100) + '%';
      body.querySelector('.m3-moves').innerHTML = `<b>${moves}</b> moves`;
      api.prog(`⭐ ${score}`);
    };
    const matches = () => {
      const m = new Set();
      for (let r = 0; r < N; r++) for (let c = 0; c < N - 2; c++) { const k = g[r * N + c].k; let e = c; while (e < N && g[r * N + e].k === k) e++; if (e - c >= 3) for (let x = c; x < e; x++) m.add(r * N + x); c = e - 1; }
      for (let c = 0; c < N; c++) for (let r = 0; r < N - 2; r++) { const k = g[r * N + c].k; let e = r; while (e < N && g[e * N + c].k === k) e++; if (e - r >= 3) for (let y = r; y < e; y++) m.add(y * N + c); r = e - 1; }
      return m;
    };
    const resolve = chain => {
      const m = matches();
      if (!m.size) { busy = false; if (moves <= 0 || score >= GOAL * 1.6) api.later(() => api.done(score / GOAL, { label: `${score} points${score >= GOAL ? ' · goal smashed!' : ''}` }), 400); return; }
      score += m.size * 20 * chain + (m.size >= 5 ? 150 : m.size === 4 ? 60 : 0); sfx(chain > 1 ? 'good' : 'pop');
      if (chain > 1) floatText(board, `Combo ×${chain}!`, 'good');
      draw(m);
      api.later(() => {
        const fresh = new Set();
        for (let c = 0; c < N; c++) {
          const col = []; for (let r = N - 1; r >= 0; r--) if (!m.has(r * N + c)) col.push(g[r * N + c]);
          while (col.length < N) { const n = cell(); fresh.add(n.id); col.push(n); }
          for (let r = N - 1, k = 0; r >= 0; r--, k++) g[r * N + c] = col[k];
        }
        draw(new Set(), fresh); api.later(() => resolve(chain + 1), 280);
      }, 260);
    };
    const adj = (a, b) => (Math.abs(a - b) === 1 && Math.floor(a / N) === Math.floor(b / N)) || Math.abs(a - b) === N;
    const trySwap = (a, b) => {
      if (busy || moves <= 0) return; sel = null;
      [g[a], g[b]] = [g[b], g[a]];
      if (!matches().size) { [g[a], g[b]] = [g[b], g[a]]; draw(); board.querySelector(`[data-i="${a}"]`)?.classList.add('nope'); sfx('bad'); return; }
      moves--; busy = true; resolve(1);
    };
    let down = null;
    board.onpointerdown = e => { const b = e.target.closest('.m3c'); if (b) down = { i: +b.dataset.i, x: e.clientX, y: e.clientY }; };
    board.onpointerup = e => {
      if (!down) return; const dx = e.clientX - down.x, dy = e.clientY - down.y, i = down.i; down = null;
      if (Math.hypot(dx, dy) > 18) { const t = Math.abs(dx) > Math.abs(dy) ? i + Math.sign(dx) : i + Math.sign(dy) * N; if (t >= 0 && t < N * N && adj(i, t)) trySwap(i, t); return; }
      if (busy) return;
      if (sel === null) { sel = i; sfx('tap'); draw(); } else if (sel === i) { sel = null; draw(); } else if (adj(sel, i)) trySwap(sel, i); else { sel = i; draw(); }
    };
    draw();
  },
};

/* ---------- Pair Up (memory) ---------- */
GAMES.memory = {
  n: 'Pair Up', e: '🃏', d: 'Flip cards and find all the pairs',
  run(body, api) {
    const pool = shuffle(['🐶', '🐱', '🦊', '🐼', '🐸', '🦄', '🐙', '🐝', '🦋', '🐢', '🍄', '🌈']).slice(0, 8);
    const cards = shuffle([...pool, ...pool]); let open = [], got = new Set(), moves = 0, lock = false; const T = 70000, t0 = Date.now();
    api.partial = () => got.size / 16 * .6;
    body.innerHTML = `<div class="timer"><i></i></div><div class="mem">${cards.map((c, i) => `<button class="memc" data-i="${i}"><span class="f">${c}</span><span class="b">✦</span></button>`).join('')}</div>`;
    const bar = body.querySelector('.timer i');
    api.every(() => { const p = 1 - (Date.now() - t0) / T; bar.style.width = Math.max(0, p * 100) + '%'; if (p <= 0) api.done(got.size / 16 * .6, { label: 'Time\'s up!' }); }, 200);
    const upd = () => api.prog(`🧩 ${got.size / 2}/8 · ${moves} flips`);
    body.querySelectorAll('.memc').forEach(b => b.onclick = () => {
      const i = +b.dataset.i; if (lock || got.has(i) || open.includes(i)) return;
      b.classList.add('up'); open.push(i); sfx('tap');
      if (open.length === 2) {
        moves++; const [a, c] = open;
        if (cards[a] === cards[c]) { got.add(a); got.add(c); open = []; sfx('good'); body.querySelectorAll(`[data-i="${a}"],[data-i="${c}"]`).forEach(x => x.classList.add('got')); if (got.size === 16) api.later(() => api.done(clamp(1.25 - (moves - 8) / 18, .4, 1), { label: `All pairs in ${moves} flips!` }), 500); }
        else { lock = true; api.later(() => { body.querySelectorAll(`[data-i="${a}"],[data-i="${c}"]`).forEach(x => x.classList.remove('up')); open = []; lock = false; }, 700); }
      }
      upd();
    });
    upd();
  },
};

/* ---------- 21 (blackjack) ---------- */
GAMES.blackjack = {
  n: '21', e: '🂡', d: 'Beat the dealer without going over 21',
  run(body, api, opts) {
    const deck = newDeck(), you = [deck.pop(), deck.pop()], dealer = [deck.pop(), { ...deck.pop(), hide: true }]; let dbl = false;
    const val = h => { let t = 0, a = 0; h.forEach(c => { if (c.hide) return; const v = Math.min(10, c.v); t += v === 1 ? 11 : v; if (v === 1) a++; }); while (t > 21 && a) { t -= 10; a--; } return t; };
    api.partial = () => 0; api.leaveInfo = () => ({ mult: 0, label: 'You folded.' });
    const draw = (msg = '') => {
      body.innerHTML = `<div class="felt"><small>Dealer · ${val(dealer)}</small><div class="hand">${dealer.map(cardHTML).join('')}</div>
        <p class="bj-msg">${msg || (opts.stake ? `Bet: <b>${fmt(opts.stake * (dbl ? 2 : 1))}</b>` : 'Practice hand')}</p>
        <div class="hand">${you.map(cardHTML).join('')}</div><small>You · ${val(you)}</small></div>
        <div class="pbtns center bj-btns"><button class="btn pink" data-a="hit">👆 Hit</button><button class="btn" data-a="stand">✋ Stand</button>${opts.stake && S.money >= opts.stake && you.length === 2 ? '<button class="btn soft" data-a="dbl">✌️ Double</button>' : ''}</div>`;
      body.querySelectorAll('[data-a]').forEach(b => b.onclick = () => act(b.dataset.a));
    };
    const end = () => {
      dealer[1].hide = false; while (val(dealer) < 17) dealer.push(deck.pop());
      const y = val(you), d = val(dealer), m = dbl ? 2 : 1;
      let mult = 0, label;
      if (y > 21) label = `Bust with ${y}!`; else if (d > 21) { mult = 2 * m; label = `Dealer busts with ${d}!`; } else if (y > d) { mult = 2 * m; label = `${y} beats ${d}!`; } else if (y === d) { mult = m; label = `Push at ${y}. Bet returned.`; } else label = `Dealer wins, ${d} to ${y}.`;
      if (y === 21 && you.length === 2 && d !== 21) { mult = 2.5; label = 'Blackjack! 🎉'; }
      draw(label); body.querySelector('.bj-btns').innerHTML = '';
      api.later(() => api.done(mult >= 2 ? 1 : mult ? .5 : 0, { mult, label, title: mult >= 2 ? 'You win!' : mult ? 'Push' : 'House wins' }), 1300);
    };
    const act = a => {
      sfx('tap');
      if (a === 'dbl') { addMoney(-opts.stake); dbl = true; you.push(deck.pop()); return end(); }
      if (a === 'hit') { you.push(deck.pop()); if (val(you) >= 21) return end(); return draw(); }
      end();
    };
    api.prog('Get close to 21'); draw();
    if (val(you) === 21) api.later(end, 600);
  },
};

/* ---------- Higher or Lower ---------- */
GAMES.hilo = {
  n: 'Higher or Lower', e: '🔼', d: 'Guess the next card. Cash out any time',
  run(body, api, opts) {
    const deck = newDeck(); let cur = deck.pop(), streak = 0;
    const mult = () => +(1 + streak * .45).toFixed(2);
    api.partial = () => Math.min(1, streak / 6); api.leaveInfo = () => ({ mult: streak ? mult() : 0, label: `Cashed out at ×${mult()}` });
    const draw = (msg = 'Will the next card be higher or lower?') => {
      body.innerHTML = `<div class="felt"><div class="hand big">${cardHTML(cur)}</div><p class="bj-msg">${msg}</p><p><b class="hl-mult">×${mult()}</b> · streak ${streak}🔥</p></div>
        <div class="pbtns center"><button class="btn pink" data-g="hi">🔼 Higher</button><button class="btn pink" data-g="lo">🔽 Lower</button>${streak ? `<button class="btn" data-g="out">💰 ${opts.stake ? 'Cash out ' + fmt(opts.stake * mult()) : 'Stop'}</button>` : ''}</div>`;
      body.querySelectorAll('[data-g]').forEach(b => b.onclick = () => guess(b.dataset.g));
      api.prog(`Streak <b>${streak}</b>`);
    };
    const guess = gs => {
      if (gs === 'out') return api.done(Math.min(1, streak / 6), { mult: mult(), label: `Cashed out at ×${mult()} after ${streak} right!`, title: 'Smart move!' });
      const nx = deck.pop(), ok = nx.v === cur.v || (gs === 'hi' ? nx.v > cur.v : nx.v < cur.v); cur = nx;
      if (!ok) { draw('❌ Wrong!'); body.querySelector('.pbtns').innerHTML = ''; sfx('bad'); return api.later(() => api.done(Math.min(1, streak / 8), { mult: 0, label: `Streak ended at ${streak}.` }), 900); }
      streak++; sfx('good'); draw('✅ Correct!');
      if (streak >= 10) api.later(() => api.done(1, { mult: mult(), label: 'Ten in a row. Legendary.' }), 700);
    };
    draw();
  },
};

/* ---------- Bop-a-Mole ---------- */
GAMES.whack = {
  n: 'Bop-a-Mole', e: '🔨', d: 'Bop the moles, dodge the bombs',
  run(body, api) {
    let hits = 0, t = 25; const holes = Array(9).fill(null);
    api.partial = () => hits / 22;
    body.innerHTML = `<div class="whack">${holes.map((_, i) => `<button class="hole" data-i="${i}"><span></span></button>`).join('')}</div>`;
    const els = body.querySelectorAll('.hole');
    const show = () => {
      const free = holes.map((h, i) => h ? -1 : i).filter(i => i >= 0); if (!free.length) return;
      const i = pick(free), bomb = Math.random() < .17; holes[i] = bomb ? 'b' : 'm';
      els[i].querySelector('span').textContent = bomb ? '💣' : pick(['🐹', '🐹', '🐭', '🦫']); els[i].classList.add('up');
      api.later(() => { if (holes[i]) { holes[i] = null; els[i].classList.remove('up'); } }, Math.max(520, 950 - (25 - t) * 14));
    };
    els.forEach((b, i) => b.onclick = () => {
      if (!holes[i]) return; const was = holes[i]; holes[i] = null; b.classList.remove('up'); b.classList.add('bop'); setTimeout(() => b.classList.remove('bop'), 200);
      if (was === 'b') { hits = Math.max(0, hits - 2); sfx('bad'); floatText(b, '-2 💥', 'bad'); } else { hits++; sfx('pop'); floatText(b, '+1', 'good'); }
      api.prog(`🔨 ${hits} · ⏱ ${t}s`);
    });
    api.every(show, 560); api.every(() => { if (Math.random() < .4) show(); }, 900);
    api.every(() => { t--; api.prog(`🔨 ${hits} · ⏱ ${t}s`); if (t <= 0) api.done(hits / 22, { label: `${hits} moles bopped!` }); }, 1000);
    api.prog(`🔨 0 · ⏱ ${t}s`);
  },
};

/* ---------- Bowling ---------- */
GAMES.bowling = {
  n: 'Bowling', e: '🎳', d: 'Aim, then set your power. 5 frames',
  run(body, api, opts) {
    const F = 5; let frame = 0, roll = 0, standing = [], total = 0, phase = 'aim', x = 50, dir = 1, raf = 0, aim = 50, rolls = [];
    api.partial = () => total / (F * 20);
    body.innerHTML = `<div class="lane"><div class="pins"></div><div class="ball">🎱</div><div class="aimline"></div></div>
      <div class="track"><div class="zone" style="left:42%;width:16%"></div><div class="marker"></div></div><p class="tm-msg muted"></p><button class="btn big pink bw-go">🎯 Aim</button><div class="bw-card"></div>`;
    const lane = body.querySelector('.lane'), mk = body.querySelector('.marker'), zn = body.querySelector('.zone'), msg = body.querySelector('.tm-msg'), go = body.querySelector('.bw-go'), ball = body.querySelector('.ball');
    const PIN = [[50, 30], [44, 23], [56, 23], [38, 16], [50, 16], [62, 16], [32, 9], [44, 9], [56, 9], [68, 9]];
    const drawPins = () => body.querySelector('.pins').innerHTML = PIN.map((p, i) => `<span class="pin ${standing.includes(i) ? '' : 'down'}" style="left:${p[0]}%;top:${p[1]}%"></span>`).join('');
    const card = () => body.querySelector('.bw-card').innerHTML = Array.from({ length: F }, (_, i) => `<span class="${i === frame ? 'cur' : ''}"><small>${i + 1}</small>${rolls[i] || ''}</span>`).join('') + `<b>${total}</b>`;
    const newFrame = () => { standing = [...Array(10).keys()]; roll = 0; drawPins(); card(); };
    const loop = () => { if (phase !== 'wait') { x += dir * (phase === 'aim' ? 1.3 : 2); if (x >= 100 || x <= 0) { dir *= -1; x = clamp(x, 0, 100); } mk.style.left = x + '%'; if (phase === 'aim') body.querySelector('.aimline').style.left = x + '%'; } raf = requestAnimationFrame(loop); };
    const setPhase = p => { phase = p; zn.style.cssText = p === 'aim' ? 'left:42%;width:16%' : 'left:70%;width:22%'; go.textContent = p === 'aim' ? '🎯 Aim' : '💪 Power'; msg.textContent = p === 'aim' ? 'Lock your aim near the middle' : 'Now set your power in the green'; api.prog(`Frame <b>${frame + 1}</b>/${F} · roll ${roll + 1}`); };
    go.onclick = () => {
      if (phase === 'aim') { aim = x; return setPhase('power'); }
      if (phase !== 'power') return; phase = 'wait';
      const acc = 1 - Math.min(1, Math.abs(aim - 50) / 50), pw = x >= 70 && x <= 92 ? 1 : x >= 55 ? .75 : .45;
      const q = Math.pow(acc, 1.4) * pw, n = standing.length;
      let k = Math.round(n * q + rnd(-1, 1)); if (q > .9 && Math.random() < .55) k = n; k = clamp(k, 0, n);
      ball.style.left = aim + '%'; ball.classList.add('roll'); sfx('tap');
      setTimeout(() => {
        const hit = shuffle(standing).slice(0, k); standing = standing.filter(p => !hit.includes(p)); drawPins();
        ball.classList.remove('roll');
        if (roll === 0 && k === 10) { total += 20; rolls[frame] = 'X'; msg.textContent = '💥 STRIKE!'; sfx('win'); confetti(30); return next(); }
        if (roll === 1) { const spare = !standing.length; total += spare ? 15 : 10 - standing.length; rolls[frame] += spare ? '/' : String(k); msg.textContent = spare ? '✨ Spare!' : `${k} more down.`; sfx(spare ? 'good' : 'pop'); return next(); }
        rolls[frame] = String(k); roll = 1; msg.textContent = k ? `${k} pins! One more roll.` : 'Gutter ball… 😬'; sfx(k ? 'pop' : 'bad'); card(); setTimeout(() => setPhase('aim'), 700);
      }, 750);
    };
    const next = () => { frame++; card(); if (frame >= F) { cancelAnimationFrame(raf); return api.later(() => api.done(total / (F * 17), { label: `Final score: ${total}`, raw: total }), 900); } setTimeout(() => { newFrame(); setPhase('aim'); }, 900); };
    const origStop = api.stop; api.stop = () => { cancelAnimationFrame(raf); origStop(); };
    newFrame(); setPhase('aim'); loop();
  },
};

/* ---------- Slots ---------- */
GAMES.slots = {
  n: 'Lucky Slots', e: '🎰', d: 'Three of a kind pays big',
  run(body, api, opts) {
    const SYM = ['🍒', '🍋', '🔔', '⭐', '💎', '7️⃣'], PAY = { '🍒': 5, '🍋': 8, '🔔': 10, '⭐': 15, '💎': 30, '7️⃣': 50 };
    api.leaveInfo = () => ({ mult: 0 });
    body.innerHTML = `<div class="slots"><div class="reels">${[0, 1, 2].map(() => '<span class="reel">❔</span>').join('')}</div><p class="bj-msg">Bet ${fmt(opts.stake || 0)} · 3 of a kind pays up to ×50, any pair gives your bet back</p>
      <button class="btn big pink sl-go">🎰 Pull the lever</button><div class="paytable">${SYM.map(s => `<span>${s}${s}${s} ×${PAY[s]}</span>`).join('')}</div></div>`;
    const reels = body.querySelectorAll('.reel');
    body.querySelector('.sl-go').onclick = e => {
      e.target.disabled = true; const res = [pick(SYM), pick(SYM), pick(SYM)];
      reels.forEach((r, i) => { r.classList.add('spin'); const h = api.every(() => r.textContent = pick(SYM), 70); api.later(() => { clearInterval(h); r.textContent = res[i]; r.classList.remove('spin'); sfx('tap'); }, 700 + i * 450); });
      api.later(() => {
        let mult = 0, label = 'No match.';
        if (res[0] === res[1] && res[1] === res[2]) { mult = PAY[res[0]]; label = `JACKPOT! ${res.join('')} pays ×${mult}`; }
        else if (res[0] === res[1] || res[1] === res[2] || res[0] === res[2]) { mult = 1; label = 'A pair! Bet returned.'; }
        api.done(mult > 1 ? 1 : mult ? .4 : 0, { mult, label, title: mult > 1 ? '💰 Winner!' : mult ? 'Phew' : 'So close…' });
      }, 2000);
    };
    api.prog('Good luck!');
  },
};

/* ---------- Ring Toss ---------- */
GAMES.ringtoss = {
  n: 'Ring Toss', e: '⭕', d: 'Land rings on bottles. The gold one counts double',
  run(body, api) {
    const N = 6; let i = 0, pts = 0, x = 0, dir = 1, raf = 0, lock = false; const B = [14, 32, 50, 68, 86], gold = rnd(0, 4);
    api.partial = () => pts / 8;
    body.innerHTML = `<div class="toss"><div class="bottles">${B.map((b, k) => `<span style="left:${b}%" class="${k === gold ? 'gold' : ''}">🍾</span>`).join('')}</div><div class="ring">⭕</div></div><p class="tm-msg muted">Tap when the ring is over a bottle</p><button class="btn big pink rt-go">⭕ Toss</button>`;
    const ring = body.querySelector('.ring'), msg = body.querySelector('.tm-msg');
    const loop = () => { if (!lock) { x += dir * (1.2 + i * .25); if (x >= 96 || x <= 4) dir *= -1; ring.style.left = x + '%'; } raf = requestAnimationFrame(loop); };
    body.querySelector('.rt-go').onclick = () => {
      if (lock) return; lock = true; ring.classList.add('fly');
      const k = B.findIndex(b => Math.abs(b - x) < 4.2), got = k >= 0 ? (k === gold ? 2 : 1) : 0; pts += got;
      setTimeout(() => {
        msg.textContent = got === 2 ? '🌟 GOLD BOTTLE!' : got ? '✨ Ringer!' : '💨 Clink… missed.'; sfx(got ? 'good' : 'bad'); ring.classList.remove('fly'); i++;
        api.prog(`Toss <b>${Math.min(i + 1, N)}</b>/${N} · ⭕ ${pts}`);
        if (i >= N) { cancelAnimationFrame(raf); return api.later(() => api.done(pts / 7, { label: `${pts} points` }), 600); }
        lock = false;
      }, 450);
    };
    const origStop = api.stop; api.stop = () => { cancelAnimationFrame(raf); origStop(); };
    api.prog(`Toss <b>1</b>/${N}`); loop();
  },
};

/* ---------- Word Scramble ---------- */
GAMES.scramble = {
  n: 'Word Jumble', e: '🔤', d: 'Unscramble the words before time runs out',
  run(body, api) {
    const WORDS = ['PIZZA', 'GARDEN', 'PUPPY', 'CASTLE', 'BUTTER', 'PLANET', 'COOKIE', 'RAINBOW', 'GUITAR', 'MONKEY', 'PENCIL', 'ROCKET', 'BANANA', 'SUNSET', 'DRAGON', 'WINTER', 'CANDLE', 'PARROT', 'TEACUP', 'BALLOON'];
    const list = shuffle(WORDS).slice(0, 5); let i = 0, got = 0, typed = [], t = 60;
    api.partial = () => got / 5;
    const draw = () => {
      const w = list[i]; let sc; do { sc = shuffle([...w]); } while (sc.join('') === w);
      typed = [];
      body.innerHTML = `<p class="muted center">Word ${i + 1} of 5</p><div class="wj-slots">${[...w].map(() => '<span></span>').join('')}</div><div class="wj-tiles">${sc.map((c, k) => `<button class="wj-t" data-k="${k}">${c}</button>`).join('')}</div><div class="pbtns center"><button class="btn soft" id="wjClr">↩ Clear</button><button class="btn soft" id="wjSkip">Skip ⏭</button></div>`;
      body.querySelectorAll('.wj-t').forEach(b => b.onclick = () => {
        if (b.disabled) return; b.disabled = true; typed.push(b.textContent); sfx('tap');
        body.querySelectorAll('.wj-slots span').forEach((s, k) => s.textContent = typed[k] || '');
        if (typed.length === w.length) {
          if (typed.join('') === w) { got++; sfx('good'); body.querySelector('.wj-slots').classList.add('ok'); api.later(nextW, 500); }
          else { sfx('bad'); body.querySelector('.wj-slots').classList.add('nope'); api.later(() => { body.querySelectorAll('.wj-t').forEach(x => x.disabled = false); typed = []; body.querySelectorAll('.wj-slots span').forEach(s => s.textContent = ''); body.querySelector('.wj-slots').classList.remove('nope'); }, 500); }
        }
      });
      body.querySelector('#wjClr').onclick = () => { body.querySelectorAll('.wj-t').forEach(x => x.disabled = false); typed = []; body.querySelectorAll('.wj-slots span').forEach(s => s.textContent = ''); };
      body.querySelector('#wjSkip').onclick = nextW;
    };
    const nextW = () => { i++; if (i >= 5) return api.done(got / 5, { label: `${got}/5 words` }); draw(); };
    api.every(() => { t--; api.prog(`✅ ${got} · ⏱ ${t}s`); if (t <= 0) api.done(got / 5, { label: `${got}/5 words, time's up!` }); }, 1000);
    api.prog(`✅ 0 · ⏱ ${t}s`); draw();
  },
};

/* ---------- Safe cracker (code breaking) ---------- */
GAMES.safe = {
  n: 'Crack the Safe', e: '🔐', d: 'Find the 3-digit code. 🟢 right spot, 🟡 wrong spot',
  run(body, api) {
    const digits = shuffle([...'0123456789']).slice(0, 3), MAX = 7; let tries = [], cur = '', t = 75;
    api.partial = () => 0;
    const draw = () => {
      body.innerHTML = `<div class="safe"><div class="safe-door">🔐<div class="safe-cur">${(cur + '___').slice(0, 3).split('').join(' ')}</div></div>
        <div class="safe-log">${tries.map(x => `<span><b>${x.g}</b> ${'🟢'.repeat(x.a)}${'🟡'.repeat(x.b)}${!x.a && !x.b ? '⚫' : ''}</span>`).join('')}</div>
        <div class="keypad">${[...'1234567890'].map(d => `<button data-d="${d}" ${cur.includes(d) ? 'disabled' : ''}>${d}</button>`).join('')}<button data-d="del">⌫</button></div></div>`;
      body.querySelectorAll('[data-d]').forEach(b => b.onclick = () => {
        const d = b.dataset.d; sfx('tap');
        if (d === 'del') { cur = cur.slice(0, -1); return draw(); }
        cur += d; if (cur.length < 3) return draw();
        const a = [...cur].filter((c, k) => c === digits[k]).length, bb = [...cur].filter(c => digits.includes(c)).length - a;
        tries.push({ g: cur, a, b: bb }); cur = '';
        if (a === 3) { draw(); sfx('win'); return api.later(() => api.done(clamp(1.2 - tries.length * .1, .5, 1), { label: `Cracked in ${tries.length} tries!`, cracked: true }), 600); }
        if (tries.length >= MAX) { draw(); return api.later(() => api.done(0, { label: `The code was ${digits.join('')}. Alarm!` }), 600); }
        draw();
      });
      api.prog(`Try <b>${Math.min(tries.length + 1, MAX)}</b>/${MAX} · ⏱ ${t}s`);
    };
    api.every(() => { t--; api.prog(`Try <b>${Math.min(tries.length + 1, MAX)}</b>/${MAX} · ⏱ ${t}s`); if (t <= 0) api.done(0, { label: 'Out of time! The alarm went off.' }); }, 1000);
    draw();
  },
};

/* ---------- Sneak (maze escape with patrolling guards) ---------- */
GAMES.maze = {
  n: 'Sneak Out', e: '🏃', d: 'Reach the exit. Stay out of the guards\' flashlights',
  run(body, api, opts) {
    const Wd = 13, Ht = 11, wall = Array(Wd * Ht).fill(1), I = (x, y) => y * Wd + x;
    const stack = [[1, 1]]; wall[I(1, 1)] = 0;
    while (stack.length) {
      const [cx, cy] = stack[stack.length - 1];
      const nb = shuffle([[2, 0], [-2, 0], [0, 2], [0, -2]]).map(([dx, dy]) => [cx + dx, cy + dy, dx, dy]).filter(([nx, ny]) => nx > 0 && ny > 0 && nx < Wd - 1 && ny < Ht - 1 && wall[I(nx, ny)]);
      if (!nb.length) { stack.pop(); continue; }
      const [nx, ny, dx, dy] = nb[0]; wall[I(cx + dx / 2, cy + dy / 2)] = 0; wall[I(nx, ny)] = 0; stack.push([nx, ny]);
    }
    for (let k = 0; k < 16; k++) { const x = rnd(1, Wd - 2), y = rnd(1, Ht - 2); if ((x + y) % 2 === 1) wall[I(x, y)] = 0; }
    const exit = [Wd - 2, Ht - 2], P = { x: 1, y: 1 }, D = [[1, 0], [-1, 0], [0, 1], [0, -1]], open = (x, y) => x >= 0 && y >= 0 && x < Wd && y < Ht && !wall[I(x, y)];
    const floor = []; for (let y = 1; y < Ht - 1; y++) for (let x = 1; x < Wd - 1; x++) if (!wall[I(x, y)] && x + y > 7 && Math.abs(x - exit[0]) + Math.abs(y - exit[1]) > 1) floor.push([x, y]);
    const guards = shuffle(floor).slice(0, opts.guards || 3).map(([x, y]) => ({ x, y, d: pick(D.filter(([dx, dy]) => open(x + dx, y + dy))) || D[0] }));
    const loot = opts.loot ? shuffle(floor).slice(0, opts.loot).map(([x, y]) => I(x, y)) : []; let got = 0, t = opts.time || 60, over = false;
    api.partial = () => 0; api.leaveInfo = () => ({ label: 'You lost your nerve.', loot: got });
    body.innerHTML = `<div class="maze" style="--w:${Wd}">${wall.map((w, i) => `<div class="mz ${w ? 'w' : ''}" data-i="${i}"></div>`).join('')}</div>
      <div class="dpad"><button data-m="0,-1">⬆️</button><button data-m="-1,0">⬅️</button><button data-m="0,1">⬇️</button><button data-m="1,0">➡️</button></div><p class="muted small center">Arrow keys, the pad, or tap a square next to you. ${opts.loot ? 'Grab the 💰 on the way!' : ''}</p>`;
    const cells = body.querySelectorAll('.mz');
    const sight = () => { const s = new Set(); guards.forEach(g => { s.add(I(g.x, g.y)); let x = g.x, y = g.y; for (let k = 0; k < 3; k++) { x += g.d[0]; y += g.d[1]; if (!open(x, y)) break; s.add(I(x, y)); } }); return s; };
    const draw = () => {
      const s = sight();
      cells.forEach((c, i) => { c.className = 'mz' + (wall[i] ? ' w' : '') + (s.has(i) ? ' lit' : ''); c.textContent = ''; });
      loot.forEach(i => cells[i].textContent = '💰');
      cells[I(...exit)].textContent = '🚪'; guards.forEach(g => cells[I(g.x, g.y)].textContent = opts.guardE || '👮'); cells[I(P.x, P.y)].textContent = '🏃';
      if (!over && s.has(I(P.x, P.y))) { over = true; cells[I(P.x, P.y)].classList.add('caught'); sfx('bad'); api.later(() => api.done(0, { label: '🔦 "HEY! Stop right there!"', loot: got }), 700); }
    };
    const move = (dx, dy) => {
      if (over || !open(P.x + dx, P.y + dy)) return; P.x += dx; P.y += dy; sfx('tap');
      const li = loot.indexOf(I(P.x, P.y)); if (li >= 0) { loot.splice(li, 1); got++; sfx('coin'); }
      if (P.x === exit[0] && P.y === exit[1]) { over = true; draw(); sfx('win'); return api.later(() => api.done(1, { label: 'You slipped out into the night!', loot: got, escaped: true }), 500); }
      draw();
    };
    api.every(() => {
      if (over) return;
      guards.forEach(g => {
        const opts2 = D.filter(([dx, dy]) => open(g.x + dx, g.y + dy) && !(dx === -g.d[0] && dy === -g.d[1]));
        if (!open(g.x + g.d[0], g.y + g.d[1]) || (opts2.length > 1 && Math.random() < .35)) g.d = opts2.length ? pick(opts2) : [-g.d[0], -g.d[1]];
        if (open(g.x + g.d[0], g.y + g.d[1])) { g.x += g.d[0]; g.y += g.d[1]; }
      });
      draw();
    }, opts.speed || 650);
    api.every(() => { if (over) return; t--; api.prog(`⏱ ${t}s${opts.loot ? ` · 💰 ${got}` : ''}`); if (t <= 0) { over = true; api.done(0, { label: '🚨 The alarm went off. Lockdown!', loot: got }); } }, 1000);
    body.querySelectorAll('[data-m]').forEach(b => b.onclick = () => move(...b.dataset.m.split(',').map(Number)));
    body.querySelector('.maze').onclick = e => { const c = e.target.closest('.mz'); if (!c) return; const i = +c.dataset.i, x = i % Wd, y = Math.floor(i / Wd); if (Math.abs(x - P.x) + Math.abs(y - P.y) === 1) move(x - P.x, y - P.y); };
    const key = e => { const m = { ArrowUp: [0, -1], ArrowDown: [0, 1], ArrowLeft: [-1, 0], ArrowRight: [1, 0], w: [0, -1], s: [0, 1], a: [-1, 0], d: [1, 0] }[e.key]; if (m && body.isConnected) { e.preventDefault(); move(...m); } };
    addEventListener('keydown', key); const origStop = api.stop; api.stop = () => { removeEventListener('keydown', key); origStop(); };
    api.prog(`⏱ ${t}s`); draw();
  },
};

/* reuse two career engines as party games */
TIMING.dance = { title: 'First dance', subj: ['💃', '🕺', '💞', '🌹'], verb: '💃 Step!', hit: ['Perfect twirl!', 'Smooth!', 'The crowd swoons!'], miss: ['Oops, toes!', 'Off beat…'] };
TIMING.pick = { title: 'Pickpocket', subj: ['👛', '💼', '👜', '📱'], verb: '🤏 Grab', hit: ['Clean lift.', 'Smooth hands.', 'They didn\'t feel a thing.'], miss: ['They felt that!', 'Fumbled it…'] };
GAMES.dance = { n: 'First Dance', e: '💃', d: 'Step in time', run: (b, api) => ENGINES.timing(b, 'dance', api) };
GAMES.club = { n: 'Dance Floor', e: '🪩', d: 'Repeat the beat', run: (b, api) => ENGINES.rhythm(b, 'dj', api) };
GAMES.pickpocket = { n: 'Pickpocket', e: '🤏', d: 'Time your grab', run: (b, api) => ENGINES.timing(b, 'pick', api) };

/* ---------- arcade: game corner + prize counter ---------- */
const ARCADE_GAMES = ['match3', 'memory', 'whack', 'ringtoss', 'scramble', 'bowling'];
const PRIZES = [
  { id: 'charm', e: '🍀', n: 'Lucky charm (+5 😊)', t: 60, give: () => addStat('happy', 5) },
  { id: 'teddy', e: '🧸', n: 'Teddy bear', t: 90, give: () => S.owned.furn.teddy = (S.owned.furn.teddy || 0) + 1 },
  { id: 'bolt', e: '⚡', n: '+2 energy', t: 250, give: () => S.energy += 2 },
  { id: 'shades', e: '🕶️', n: 'Sunnies', t: 220, give: () => S.owned.outfit.includes('shades') ? addMoney(50) : S.owned.outfit.push('shades') },
  { id: 'console', e: '🎮', n: 'Game console', t: 600, give: () => S.owned.furn.console = (S.owned.furn.console || 0) + 1 },
  { id: 'hoodie', e: '🌈', n: '✨ Rainbow Hoodie', t: 1800, give: () => S.owned.outfit.includes('hoodie_rainbow') ? addMoney(1500) : S.owned.outfit.push('hoodie_rainbow') },
  { id: 'unicorn', e: '🦄', n: '✨ Unicorn plush', t: 2500, give: () => S.owned.furn.unicorn = (S.owned.furn.unicorn || 0) + 1 },
  { id: 'fish', e: '🐠', n: '✨ Aquarium', t: 3500, give: () => S.owned.furn.fish = (S.owned.furn.fish || 0) + 1 },
];
function gameCorner() {
  const back = () => gameCorner();
  scene({
    title: '🕹️ Game Corner', sub: S.age < 18 ? 'Free play for kids! Win tickets for prizes.' : '$5 a game · win tickets, trade them for prizes', bg: ['#6a4cff', '#ff7fd1'], art: '🕹️ 👾 🎟️ ⭐ 🎯',
    spots: [
      ...ARCADE_GAMES.map(id => ({ e: GAMES[id].e, n: GAMES[id].n, d: GAMES[id].d, tag: S.age < 18 ? 'Free' : '$5', fn: (ev, close) => { const c = S.age < 18 ? 0 : 5; if (S.money < c) { toast('💸 Not enough money!'); return false; } addMoney(-c); passTime(30); close(); setTimeout(() => runGame(id, { tickets: true, back }), 30); } })),
      { e: '❓', n: 'Trivia machine', d: 'Answer right to win cash', tag: '$20', lock: () => S.age < 6 ? 'Ages 6+' : '', fn: (ev, close) => { close(); setTimeout(arcade, 30); } },
      { e: '🎁', n: 'Prize counter', d: 'Trade in your tickets', tag: () => `🎟️ ${S.tickets || 0}`, fn: (ev, close) => { close(); setTimeout(prizeCounter, 30); } },
    ],
  });
}
function prizeCounter() {
  modal({
    title: '🎁 Prize counter', cls: 'wide', body: `<p class="muted">You have <b>🎟️ ${S.tickets || 0}</b> tickets.</p><div class="prize-grid">${PRIZES.map((p, i) => `<button class="prz" data-i="${i}" ${(S.tickets || 0) < p.t ? 'disabled' : ''}><i>${p.e}</i><b>${p.n}</b><small>🎟️ ${p.t}</small></button>`).join('')}</div>`,
    buttons: [{ t: '↩ Back to games', cls: 'soft', fn: () => { setTimeout(gameCorner, 30); } }],
    onOpen: (el, close) => el.querySelectorAll('.prz').forEach(b => b.onclick = ev => {
      const p = PRIZES[+b.dataset.i]; if ((S.tickets || 0) < p.t) return;
      S.tickets -= p.t; p.give(); sfx('win'); confetti(30); floatText(ev, p.e, 'good'); log(`🎁 Traded tickets for ${p.n}.`); toast(`🎁 You got: ${p.e} ${p.n}`); close(); setTimeout(prizeCounter, 30);
    }),
  });
}
function casino() {
  if (S.age < 18) return toast('🚫 You must be 18 to enter the casino.');
  const back = () => casino(), bet = () => S.flags.bet || 100;
  const chips = [25, 100, 500, 2000];
  scene({
    title: '🎰 Starlight Casino', sub: 'Pick your bet size, then play. The house always has an edge!', bg: ['#2b1d4f', '#c0306b'], art: '🎰 🃏 💎 🎲 ⭐', spots: [
      ...chips.map(c => ({ e: bet() === c ? '🔴' : '⚪', n: `Bet ${fmt(c)}`, tag: bet() === c ? 'Selected' : 'Tap to choose', fn: () => { S.flags.bet = c; } })),
      { e: '🎰', n: 'Slots', tag: () => fmt(bet()), night: true, fn: (ev, close) => { close(); setTimeout(() => runGame('slots', { stake: bet(), back }), 30); } },
      { e: '🂡', n: 'Blackjack', tag: () => fmt(bet()), night: true, fn: (ev, close) => { close(); setTimeout(() => runGame('blackjack', { stake: bet(), back }), 30); } },
      { e: '🔼', n: 'Higher or Lower', tag: () => fmt(bet()), night: true, fn: (ev, close) => { close(); setTimeout(() => runGame('hilo', { stake: bet(), back }), 30); } },
      { e: '🍸', n: 'Lounge bar', tag: '$15 · 1h', night: true, fn: ev => spotDo(ev, { cost: 15, fx: { happy: 2 }, r: ['🍸 A fancy mocktail with a little umbrella.', '🎹 The lounge pianist played your request.'] }) },
    ],
  });
}
