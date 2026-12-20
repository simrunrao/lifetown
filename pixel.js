/* ================= COZY PIXEL CHARACTERS =================
   Characters are painted onto a 16×28 pixel grid, then auto-outlined and shaded.
   p = {look:{skin,hair,hairC,eyes}, outfit:{top,bottom,shoes,hat,acc}, age, happy}
   opts = {w, cls, face}  (face: crop to the head, used for small portraits) */
const PX_OUT = '#3a2530';
function pxShade(hex, p) {
  if (!hex || hex[0] !== '#') return hex;
  const n = parseInt(hex.slice(1), 16), r = n >> 16, g = n >> 8 & 255, b = n & 255;
  const f = v => Math.max(0, Math.min(255, Math.round(p < 0 ? v * (1 + p) : v + (255 - v) * p)));
  return '#' + ((1 << 24) | (f(r) << 16) | (f(g) << 8) | f(b)).toString(16).slice(1);
}
const RAINBOW = ['#ff7aa8', '#ffc75f', '#9be38f', '#7ab8ff', '#c39bff'];

function pixelPaint(p) {
  const st = stageOf(p.age ?? 25).id, baby = st === 'baby';
  const look = p.look, o = p.outfit || STARTER_OUTFIT;
  const skin = look.skin, hc = st === 'elder' ? '#d8d8e2' : look.hairC, hl = pxShade(hc, .35), eye = look.eyes;
  const W = 16, H = 28, g = Array.from({ length: H }, () => Array(W).fill(null));
  const set = (x, y, c) => { if (c && x >= 0 && x < W && y >= 0 && y < H) g[y][x] = c; };
  const rect = (x0, y0, x1, y1, c) => { for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) set(x, y, typeof c === 'function' ? c(x, y) : c); };
  const fill = (item, x, y) => {
    if (item.rainbow) return RAINBOW[((y % 5) + 5) % 5];
    if (item.stripe) return y % 2 ? item.c2 : item.c;
    if (item.dots) return (x + y * 2) % 4 === 0 ? item.c2 : item.c;
    if (item.rare && (x * 7 + y * 3) % 9 === 0) return pxShade(item.c, .55);
    return item.c;
  };
  const top = OUTFITS[o.top] || OUTFITS.tee_white, bot = OUTFITS[o.bottom] || OUTFITS.jeans;
  const shoe = OUTFITS[o.shoes] || OUTFITS.sneakers, hat = !baby && o.hat && OUTFITS[o.hat], acc = !baby && o.acc && OUTFITS[o.acc];
  const happy = p.happy ?? 70;

  // ---- body layout (bottom-aligned) ----
  const dims = { baby: [3, 1], kid: [4, 2], teen: [5, 3], adult: [5, 4], elder: [5, 4] }[st];
  const th = dims[0], lh = dims[1];
  const feet = 26, lT = feet - lh, hT = baby ? lT : lT - 2, tT = hT - th, chin = tT - 2, T = chin - 8;
  const L = { T, chin, tT, hT, lT, feet, scale: { baby: .8, kid: .92, teen: 1, adult: 1, elder: 1 }[st] };

  // ---- back layer ----
  if (acc?.style === 'wings') { rect(1, tT - 1, 3, tT + 5, (x, y) => (x + y) % 3 ? acc.c : '#ffffff'); rect(12, tT - 1, 14, tT + 5, (x, y) => (x + y) % 3 ? acc.c : '#ffffff'); }
  if (acc?.style === 'cape') rect(3, tT, 12, feet - 1, acc.c);
  if (!baby) {
    if (look.hair === 'long') { rect(3, T + 3, 12, T + 12, hc); rect(2, T + 5, 13, T + 12, hc); }
    if (look.hair === 'bob') { rect(3, T + 3, 12, T + 7, hc); rect(2, T + 4, 13, T + 7, hc); }
    if (look.hair === 'pigtails') { rect(1, T + 4, 2, T + 8, hc); rect(13, T + 4, 14, T + 8, hc); }
    if (look.hair === 'bun') { rect(7, T - 3, 8, T - 3, hc); rect(6, T - 2, 9, T - 2, hc); }
  }

  // ---- legs, shoes, bottoms ----
  if (baby) {
    const one = '#cfe8ff';
    rect(5, tT, 10, lT - 1, one); rect(4, tT, 4, tT + 2, one); rect(11, tT, 11, tT + 2, one);
    set(4, tT + 3, skin); set(11, tT + 3, skin);
    rect(5, lT, 6, feet - 1, one); rect(9, lT, 10, feet - 1, one);
    rect(5, feet, 6, feet, '#ffffff'); rect(9, feet, 10, feet, '#ffffff');
    set(7, tT + 1, '#ffffff'); set(8, tT + 1, '#ffffff');
  } else {
    const isDress = top.style === 'dress' || top.style === 'gown';
    rect(5, lT, 6, feet - 1, skin); rect(9, lT, 10, feet - 1, skin);
    if (isDress) {
      rect(5, hT, 10, hT + 1, (x, y) => fill(top, x, y)); rect(4, hT + 1, 11, hT + 1, (x, y) => fill(top, x, y));
      if (top.style === 'dress') rect(3, lT, 12, lT, (x, y) => fill(top, x, y));
      else for (let y = lT; y < feet; y++) { const k = y - lT; rect(3 - (k > 1 ? 1 : 0), y, 12 + (k > 1 ? 1 : 0), y, (x, yy) => fill(top, x, yy)); }
    } else if (bot.style === 'skirt') {
      rect(5, hT, 10, hT + 1, (x, y) => fill(bot, x, y)); rect(4, hT + 1, 11, hT + 1, (x, y) => fill(bot, x, y)); rect(3, lT, 12, lT, (x, y) => fill(bot, x, y));
    } else {
      rect(5, hT, 10, hT + 1, (x, y) => fill(bot, x, y));
      const pantRows = bot.style === 'shorts' ? 0 : lh - 1;
      rect(5, lT, 6, lT + pantRows, (x, y) => fill(bot, x, y)); rect(9, lT, 10, lT + pantRows, (x, y) => fill(bot, x, y));
    }
    rect(4, feet, 6, feet, shoe.c); rect(9, feet, 11, feet, shoe.c);
    if (shoe.rare) { set(5, feet, '#ffffff'); set(10, feet, '#ffffff'); }

    // ---- torso & arms ----
    const tf = (x, y) => fill(top, x, y);
    rect(5, tT, 10, tT + th - 1, tf);
    const longSleeve = ['hoodie', 'sweater', 'jacket', 'suit'].includes(top.style);
    for (const ax of [4, 11]) { rect(ax, tT, ax, tT + th - 1, (x, y) => (longSleeve || y < tT + 2) ? tf(x, y) : skin); set(ax, tT + th, skin); }
    if (top.style === 'hoodie') { set(5, tT - 1, tf(5, tT)); set(10, tT - 1, tf(10, tT)); rect(6, tT + th - 2, 9, tT + th - 2, pxShade(top.c, -.12)); }
    if (top.style === 'sweater') rect(5, tT + th - 1, 10, tT + th - 1, pxShade(top.c, -.15));
    if (top.style === 'blouse') { set(7, tT, top.c2); set(8, tT, top.c2); set(7, tT + 2, top.c2); }
    if (top.style === 'jacket' || top.style === 'suit') rect(7, tT, 8, tT + th - 1, top.c2);
    if (top.style === 'suit') { set(7, tT, top.c === '#2c3e66' ? '#d7263d' : '#ffd36e'); set(8, tT, top.c === '#2c3e66' ? '#d7263d' : '#ffd36e'); }
    if (top.style === 'dress' || top.style === 'gown') rect(5, tT + th - 1, 10, tT + th - 1, pxShade(top.c, .35));
    if (acc?.style === 'necklace') { rect(6, tT, 9, tT, acc.c); rect(7, tT + 1, 8, tT + 1, '#e8e0d0'); }
    if (acc?.style === 'scarf') { rect(5, tT - 1, 10, tT, acc.c); rect(9, tT + 1, 10, tT + 2, acc.c); }
  }
  // neck
  if (!baby) { set(7, tT - 1, skin); set(8, tT - 1, skin); }

  // ---- head ----
  rect(4, T, 11, chin, skin); [[4, T], [11, T], [4, chin], [11, chin]].forEach(([x, y]) => g[y][x] = null);
  set(3, T + 4, skin); set(12, T + 4, skin);
  if (baby) {
    set(7, T - 1, hc); set(8, T - 2, hc); set(8, T - 1, hc);
  } else if (look.hair === 'buzz') {
    rect(5, T, 10, T, pxShade(hc, -.1)); rect(4, T + 1, 11, T + 1, pxShade(hc, -.1));
  } else {
    rect(5, T - 1, 10, T - 1, hc); rect(4, T, 11, T, hc); rect(3, T + 1, 12, T + 2, hc);
    set(3, T + 3, hc); set(4, T + 3, hc); set(11, T + 3, hc); set(12, T + 3, hc);
    rect(3, T + 4, 3, T + 5, hc); rect(12, T + 4, 12, T + 5, hc);
    if (look.hair === 'short' || look.hair === 'spiky') { set(9, T + 2, skin); set(10, T + 2, skin); set(12, T + 5, skin); set(3, T + 5, skin); }
    if (look.hair === 'curly') { [5, 7, 9].forEach(x => set(x, T - 2, hc)); for (let y = T + 1; y <= T + 7; y += 2) { set(2, y, hc); set(13, y, hc); } rect(3, T + 6, 3, T + 7, hc); rect(12, T + 6, 12, T + 7, hc); }
    if (look.hair === 'spiky') { [4, 6, 8, 10].forEach(x => set(x, T - 2, hc)); set(6, T - 3, hc); set(9, T - 3, hc); }
    if (look.hair === 'pigtails') { set(3, T + 4, '#ff5c8a'); set(12, T + 4, '#ff5c8a'); }
    set(6, T, hl); set(7, T, hl); set(5, T + 1, hl);
  }
  // eyes / blush / mouth
  const eyesAt = [5, 9];
  eyesAt.forEach(x => { rect(x, T + 4, x + 1, T + 5, eye); set(x + 1, T + 4, '#ffffff'); });
  set(5, T + 6, '#ff9ab0'); set(10, T + 6, '#ff9ab0');
  if (baby) { set(7, T + 7, '#ffb3c7'); set(8, T + 7, '#ffb3c7'); }
  else if (happy < 30) { set(7, T + 7, '#a0405a'); set(8, T + 7, '#a0405a'); set(6, T + 8 > chin ? chin : T + 8, null); }
  else { set(7, T + 7, '#c4526a'); set(8, T + 7, '#c4526a'); if (happy > 75) set(7, T + 6, null) }
  if (st === 'elder') { set(5, T + 3, pxShade(skin, -.15)); set(10, T + 3, pxShade(skin, -.15)); }

  // ---- hats ----
  if (hat) {
    const c = hat.c, d = pxShade(c, -.15);
    if (hat.style === 'beanie') { rect(5, T - 2, 10, T - 2, c); rect(4, T - 1, 11, T, c); rect(3, T + 1, 12, T + 1, d); set(7, T - 3, '#ffffff'); set(8, T - 3, '#ffffff'); }
    if (hat.style === 'cap') { rect(5, T - 1, 10, T - 1, c); rect(4, T, 11, T + 1, c); rect(9, T + 1, 14, T + 1, d); }
    if (hat.style === 'bow') { set(10, T - 1, c); set(13, T - 1, c); rect(10, T, 13, T, c); set(11, T, d); set(12, T, d); set(10, T + 1, c); set(13, T + 1, c); }
    if (hat.style === 'flowers') { const fc = ['#ff8fb7', '#ffd36e', '#c39bff']; for (let x = 3; x <= 12; x++) set(x, T, x % 2 ? fc[(x >> 1) % 3] : '#7cc576'); }
    if (hat.style === 'sunhat') { rect(5, T - 2, 10, T - 2, c); rect(4, T - 1, 11, T, c); rect(4, T, 11, T, hat.c2); rect(1, T + 1, 14, T + 1, d); }
    if (hat.style === 'beret') { set(7, T - 3, c); rect(5, T - 2, 10, T - 2, c); rect(3, T - 1, 11, T, c); }
    if (hat.style === 'crown') { [4, 7, 8, 11].forEach(x => { set(x, T - 2, c); set(x, T - 1, c); }); rect(4, T - 1, 11, T, c); set(6, T, '#ff5c8a'); set(9, T, '#5ac8fa'); }
  }
  if (acc) {
    if (acc.style === 'glasses') { [4, 7, 8, 11].forEach(x => rect(x, T + 4, x, T + 5, acc.c)); rect(5, T + 6, 6, T + 6, acc.c); rect(9, T + 6, 10, T + 6, acc.c); rect(5, T + 3, 6, T + 3, acc.c); rect(9, T + 3, 10, T + 3, acc.c); }
    if (acc.style === 'shades') { rect(4, T + 4, 11, T + 5, acc.c); set(5, T + 4, '#ffffff'); set(9, T + 4, '#ffffff99'); }
    if (acc.style === 'headphones') { rect(4, T - 2, 11, T - 2, acc.c); rect(2, T + 3, 3, T + 5, acc.c); rect(12, T + 3, 13, T + 5, acc.c); }
  }
  return { g, L, eyesAt, skin };
}

function avatarSVG(p, opts = {}) {
  const { g, L, eyesAt, skin } = pixelPaint(p);
  const W = 16, H = 28;
  // outline + right-edge shading
  const filled = (x, y) => y >= 0 && y < H && x >= 0 && x < W && g[y][x];
  const out = g.map((row, y) => row.map((c, x) => {
    if (c) return filled(x + 1, y) ? c : pxShade(c, -.13);
    return (filled(x - 1, y) || filled(x + 1, y) || filled(x, y - 1) || filled(x, y + 1)) ? PX_OUT : null;
  }));
  let rects = '';
  out.forEach((row, y) => { let x = 0; while (x < W) { const c = row[x]; if (!c) { x++; continue; } let e = x; while (e + 1 < W && row[e + 1] === c) e++; rects += `<rect x="${x}" y="${y}" width="${e - x + 1}.02" height="1.02" fill="${c}"/>`; x = e + 1; } });
  const bl = eyesAt.map(x => `<rect x="${x}" y="${L.T + 4}" width="2" height="1" fill="${skin}"/><rect x="${x}" y="${L.T + 5}" width="2" height="1" fill="${PX_OUT}"/>`).join('');
  const s = L.scale, tx = 8 * (1 - s), ty = 27 * (1 - s);
  let vb = `-1 -1 ${W + 2} ${H + 1}`;
  if (opts.face) { const cy = ty + (L.T + 4) * s, r = 7.5 * s; vb = `${8 - r} ${cy - r} ${2 * r} ${2 * r}`; }
  const w = opts.w || 100;
  return `<svg class="avatar px ${opts.cls || ''}"${opts.face ? ' style="overflow:hidden"' : ''} viewBox="${vb}" width="${w}" shape-rendering="crispEdges" xmlns="http://www.w3.org/2000/svg"><ellipse cx="8" cy="27.4" rx="${5 * s}" ry=".7" fill="#00000022" shape-rendering="auto"/><g transform="translate(${tx} ${ty}) scale(${s})"><g class="px-body">${rects}</g><g class="pblink" style="opacity:0">${bl}</g></g></svg>`;
}
