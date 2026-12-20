/* ================= AVATAR + BUILDING ART (pure SVG) ================= */
function stageOf(age) {
  let s = STAGES[0];
  for (const st of STAGES) if (age >= st.min) s = st;
  return s;
}
let _uid = 0;

/* p = {look:{skin,hair,hairC,eyes}, outfit:{top,bottom,shoes,hat,acc}, age, happy} */
function avatarSVG(p, opts = {}) {
  const look = p.look, st = stageOf(p.age ?? 25).id;
  const o = p.outfit || STARTER_OUTFIT;
  const skin = look.skin, hc = st === 'elder' ? '#dcdce4' : look.hairC;
  const isBaby = st === 'baby';
  const scale = { baby: .52, kid: .72, teen: .9, adult: 1, elder: .97 }[st];
  const hs = { baby: 1.5, kid: 1.22, teen: 1.06, adult: 1, elder: 1 }[st];
  const top = OUTFITS[o.top] || OUTFITS.tee_white, bot = OUTFITS[o.bottom] || OUTFITS.jeans;
  const shoe = OUTFITS[o.shoes] || OUTFITS.sneakers, hat = o.hat && OUTFITS[o.hat], acc = o.acc && OUTFITS[o.acc];
  const id = 'a' + (++_uid);
  const happy = p.happy ?? 70;
  let defs = '', back = '', body = '', head = '', front = '';

  const fillFor = (item, key) => {
    if (item.rainbow) {
      defs += `<linearGradient id="${id}${key}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ff7aa8"/><stop offset=".25" stop-color="#ffc75f"/><stop offset=".5" stop-color="#9be38f"/><stop offset=".75" stop-color="#7ab8ff"/><stop offset="1" stop-color="#c39bff"/></linearGradient>`;
      return `url(#${id}${key})`;
    }
    if (item.stripe) {
      defs += `<pattern id="${id}${key}" width="8" height="8" patternUnits="userSpaceOnUse"><rect width="8" height="8" fill="${item.c}"/><rect y="5" width="8" height="3" fill="${item.c2}"/></pattern>`;
      return `url(#${id}${key})`;
    }
    if (item.dots) {
      defs += `<pattern id="${id}${key}" width="9" height="9" patternUnits="userSpaceOnUse"><rect width="9" height="9" fill="${item.c}"/><circle cx="4.5" cy="4.5" r="1.6" fill="${item.c2}"/></pattern>`;
      return `url(#${id}${key})`;
    }
    if (item.style === 'gown' && item.c2) {
      defs += `<linearGradient id="${id}${key}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${item.c2}"/><stop offset="1" stop-color="${item.c}"/></linearGradient>`;
      return `url(#${id}${key})`;
    }
    return item.c;
  };

  // ---------- back layer (accessories behind body) ----------
  if (!isBaby && acc?.style === 'wings') back += `<g class="wing"><ellipse cx="28" cy="78" rx="20" ry="28" fill="${acc.c}" opacity=".75" stroke="#fff" stroke-width="2"/><ellipse cx="72" cy="78" rx="20" ry="28" fill="${acc.c}" opacity=".75" stroke="#fff" stroke-width="2"/></g>`;
  if (!isBaby && acc?.style === 'cape') back += `<path d="M34,62 L66,62 L80,148 Q50,156 20,148Z" fill="${acc.c}"/>`;

  // ---------- body ----------
  const shoeY = 147;
  if (isBaby) {
    const one = '#bfe3ff';
    body += `<rect x="36" y="100" width="12" height="44" rx="6" fill="${one}"/><rect x="52" y="100" width="12" height="44" rx="6" fill="${one}"/>`;
    body += `<ellipse cx="42" cy="146" rx="8" ry="6" fill="#fff"/><ellipse cx="58" cy="146" rx="8" ry="6" fill="#fff"/>`;
    body += `<path d="M32,66 Q32,60 40,60 L60,60 Q68,60 68,66 L68,108 Q50,116 32,108Z" fill="${one}"/>`;
    body += `<rect x="23" y="62" width="10" height="34" rx="5" fill="${one}"/><rect x="67" y="62" width="10" height="34" rx="5" fill="${one}"/>`;
    body += `<circle cx="28" cy="99" r="5" fill="${skin}"/><circle cx="72" cy="99" r="5" fill="${skin}"/>`;
    body += `<circle cx="50" cy="80" r="3" fill="#fff"/><circle cx="50" cy="90" r="3" fill="#fff"/>`;
  } else {
    const tf = fillFor(top, 't'), bf = fillFor(bot, 'b');
    const isDress = top.style === 'dress' || top.style === 'gown';
    // legs
    body += `<rect x="37" y="100" width="11" height="49" rx="5" fill="${skin}"/><rect x="52" y="100" width="11" height="49" rx="5" fill="${skin}"/>`;
    if (!isDress) {
      if (bot.style === 'pants') body += `<rect x="35" y="98" width="14" height="50" rx="5" fill="${bf}"/><rect x="51" y="98" width="14" height="50" rx="5" fill="${bf}"/><rect x="35" y="98" width="30" height="14" fill="${bf}"/>`;
      else if (bot.style === 'shorts') body += `<rect x="34" y="98" width="15" height="22" rx="4" fill="${bf}"/><rect x="51" y="98" width="15" height="22" rx="4" fill="${bf}"/><rect x="35" y="98" width="30" height="12" fill="${bf}"/>`;
      else if (bot.style === 'skirt') body += `<path d="M35,98 L65,98 L73,126 Q50,131 27,126Z" fill="${bf}"/>`;
    }
    // shoes
    const sh = shoe.c, glit = shoe.rare ? ' class="sparkle"' : '';
    body += `<g${glit}><rect x="33" y="${shoeY}" width="16" height="9" rx="4.5" fill="${sh}" stroke="#00000022"/><rect x="51" y="${shoeY}" width="16" height="9" rx="4.5" fill="${sh}" stroke="#00000022"/></g>`;
    // dress skirt
    if (top.style === 'dress') body += `<path d="M36,94 L64,94 L76,132 Q50,138 24,132Z" fill="${tf}"/>`;
    if (top.style === 'gown') body += `<path d="M36,94 L64,94 L80,154 Q50,160 20,154Z" fill="${tf}"/>`;
    // arms
    const longSleeve = ['hoodie', 'sweater', 'jacket', 'suit'].includes(top.style);
    body += `<rect x="22" y="62" width="10" height="38" rx="5" fill="${skin}" transform="rotate(8 27 62)"/><rect x="68" y="62" width="10" height="38" rx="5" fill="${skin}" transform="rotate(-8 73 62)"/>`;
    const sl = longSleeve ? 34 : 14;
    if (!['gown', 'dress'].includes(top.style) || true) body += `<rect x="22" y="61" width="11" height="${sl}" rx="5" fill="${tf}" transform="rotate(8 27 62)"/><rect x="67" y="61" width="11" height="${sl}" rx="5" fill="${tf}" transform="rotate(-8 73 62)"/>`;
    body += `<circle cx="22" cy="100" r="5" fill="${skin}"/><circle cx="78" cy="100" r="5" fill="${skin}"/>`;
    // torso
    body += `<path d="M32,67 Q32,59 40,59 L60,59 Q68,59 68,67 L66,102 L34,102Z" fill="${tf}"/>`;
    if (top.style === 'hoodie') body += `<path d="M38,59 Q50,70 62,59" fill="none" stroke="#00000030" stroke-width="3"/><rect x="40" y="84" width="20" height="10" rx="4" fill="#00000018"/>`;
    if (top.style === 'sweater') body += `<path d="M34,98 L66,98" stroke="#00000025" stroke-width="4"/><path d="M42,59 Q50,65 58,59" fill="none" stroke="#00000025" stroke-width="3"/>`;
    if (top.style === 'blouse') body += `<path d="M42,59 L50,68 L58,59" fill="${top.c2}"/><circle cx="50" cy="76" r="1.6" fill="${top.c2}"/><circle cx="50" cy="84" r="1.6" fill="${top.c2}"/>`;
    if (top.style === 'jacket') body += `<path d="M44,59 L50,100 L56,59Z" fill="${top.c2}"/><path d="M44,59 L40,74 L48,72Z M56,59 L60,74 L52,72Z" fill="#00000025"/>`;
    if (top.style === 'suit') body += `<path d="M44,59 L50,100 L56,59Z" fill="${top.c2}"/><path d="M46,63 L50,66 L54,63 L54,69 L50,66 L46,69Z" fill="${top.c === '#2c3e66' ? '#d7263d' : '#ffd36e'}"/>`;
    if (top.style === 'gown' || top.style === 'dress') body += `<rect x="35" y="90" width="30" height="5" fill="#ffffff60"/>`;
    if (top.rare) body += `<g class="sparkle"><text x="60" y="88" font-size="7">✦</text><text x="36" y="120" font-size="6">✦</text></g>`;
    if (acc?.style === 'necklace') body += `<path d="M40,60 Q50,74 60,60" fill="none" stroke="${acc.c}" stroke-width="2.5" stroke-dasharray="1 2.5" stroke-linecap="round"/><circle cx="50" cy="68" r="2.6" fill="${acc.c}" stroke="#ccc"/>`;
    if (acc?.style === 'scarf') body += `<rect x="38" y="55" width="24" height="9" rx="4" fill="${acc.c}"/><rect x="54" y="60" width="8" height="22" rx="3" fill="${acc.c}"/>`;
  }
  // neck
  body = `<rect x="45" y="52" width="10" height="10" fill="${skin}"/>` + body;

  // ---------- head ----------
  const hs_ = look.hair;
  let hairBack = '', hairFront = '';
  if (isBaby) hairFront = `<path d="M48,19 C44,9 56,7 53,15" fill="none" stroke="${hc}" stroke-width="3" stroke-linecap="round"/>`;
  else {
    if (hs_ === 'long') hairBack = `<path d="M28,34 C25,70 29,84 34,90 L66,90 C71,84 75,70 72,34Z" fill="${hc}"/>`;
    if (hs_ === 'bob') hairBack = `<path d="M27,36 C25,56 28,62 33,62 L67,62 C72,62 75,56 73,36Z" fill="${hc}"/>`;
    if (hs_ === 'bun') hairBack = `<circle cx="50" cy="14" r="10" fill="${hc}"/>`;
    if (hs_ === 'pigtails') hairBack = `<circle cx="24" cy="50" r="9" fill="${hc}"/><circle cx="76" cy="50" r="9" fill="${hc}"/>`;
    const cap = `<path d="M29,40 C26,12 74,12 71,40 C66,27 58,24 50,25 C42,24 34,27 29,40Z" fill="${hc}"/>`;
    if (hs_ === 'curly') { let c = ''; for (let a = 180; a <= 360; a += 22) { const r = a * Math.PI / 180; c += `<circle cx="${50 + 21 * Math.cos(r)}" cy="${37 + 21 * Math.sin(r)}" r="8" fill="${hc}"/>`; } hairFront = c + cap; }
    else if (hs_ === 'spiky') hairFront = `<path d="M28,40 L29,20 L37,26 L41,11 L50,21 L58,10 L62,24 L71,18 L72,40 C64,28 36,28 28,40Z" fill="${hc}"/>`;
    else if (hs_ === 'buzz') hairFront = `<path d="M30,34 C30,15 70,15 70,34 C62,25 38,25 30,34Z" fill="${hc}" opacity=".85"/>`;
    else if (hs_ === 'short') hairFront = `<path d="M29,40 C26,12 74,12 71,40 C68,30 64,26 56,24 C50,30 40,32 29,40Z" fill="${hc}"/>`;
    else hairFront = cap;
    if (hs_ === 'pigtails') hairFront += `<circle cx="31" cy="44" r="3" fill="#ff5c8a"/><circle cx="69" cy="44" r="3" fill="#ff5c8a"/>`;
  }
  const sad = happy < 30;
  head += `<circle cx="29" cy="40" r="4.5" fill="${skin}"/><circle cx="71" cy="40" r="4.5" fill="${skin}"/>`;
  head += `<circle cx="50" cy="38" r="21" fill="${skin}"/>`;
  head += `<g class="eyes"><ellipse cx="42" cy="40" rx="2.8" ry="3.6" fill="${look.eyes}"/><ellipse cx="58" cy="40" rx="2.8" ry="3.6" fill="${look.eyes}"/><circle cx="43" cy="38.6" r="1" fill="#fff"/><circle cx="59" cy="38.6" r="1" fill="#fff"/></g>`;
  head += `<ellipse cx="36" cy="47" rx="4" ry="2.4" fill="#ff7fa0" opacity=".45"/><ellipse cx="64" cy="47" rx="4" ry="2.4" fill="#ff7fa0" opacity=".45"/>`;
  head += sad ? `<path d="M45,52 Q50,48 55,52" stroke="#7a3b3b" stroke-width="1.8" fill="none" stroke-linecap="round"/>`
    : `<path d="M44.5,48.5 Q50,54.5 55.5,48.5" stroke="#7a3b3b" stroke-width="1.8" fill="${happy > 75 ? '#ff9aa8' : 'none'}" stroke-linecap="round"/>`;
  if (st === 'elder') head += `<path d="M37,33 Q42,31 46,33 M54,33 Q58,31 63,33" stroke="#00000030" fill="none"/>`;
  head += hairFront;
  if (isBaby) head += `<circle cx="50" cy="56" r="3.2" fill="#ffd6e0" stroke="#ff9ab4"/>`;

  // hats & face accessories
  if (!isBaby && hat) {
    const c = hat.c;
    if (hat.style === 'beanie') head += `<path d="M28,33 C28,8 72,8 72,33Z" fill="${c}"/><rect x="26" y="28" width="48" height="8" rx="4" fill="${c}" stroke="#00000020"/><circle cx="50" cy="9" r="5.5" fill="#fff"/>`;
    if (hat.style === 'cap') head += `<path d="M29,30 C29,10 71,10 71,30Z" fill="${c}"/><rect x="44" y="26" width="38" height="6" rx="3" fill="${c}" stroke="#00000020"/>`;
    if (hat.style === 'bow') head += `<path d="M66,18 L55,10 L55,26Z M66,18 L77,10 L77,26Z" fill="${c}"/><circle cx="66" cy="18" r="3.4" fill="${c}" stroke="#00000030"/>`;
    if (hat.style === 'flowers') { const cols = ['#ff8fb7', '#ffd36e', '#b9a3ec', '#9fe3c8', '#ff8fb7', '#ffd36e', '#b9a3ec']; cols.forEach((cc, i) => { const a = (200 + i * 23.3) * Math.PI / 180; head += `<circle cx="${50 + 22 * Math.cos(a)}" cy="${36 + 20 * Math.sin(a)}" r="4.5" fill="${cc}"/><circle cx="${50 + 22 * Math.cos(a)}" cy="${36 + 20 * Math.sin(a)}" r="1.5" fill="#fff"/>`; }); }
    if (hat.style === 'sunhat') head += `<ellipse cx="50" cy="25" rx="36" ry="7" fill="${c}"/><path d="M34,25 C34,6 66,6 66,25Z" fill="${c}"/><rect x="34" y="19" width="32" height="5" fill="${hat.c2}"/>`;
    if (hat.style === 'beret') head += `<ellipse cx="46" cy="20" rx="25" ry="9" fill="${c}" transform="rotate(-10 46 20)"/><rect x="48" y="7" width="3" height="5" fill="${c}"/>`;
    if (hat.style === 'crown') head += `<g class="sparkle"><path d="M34,22 L34,6 L42,14 L50,2 L58,14 L66,6 L66,22Z" fill="${c}" stroke="#c9952a"/><circle cx="50" cy="16" r="2.6" fill="#ff5c8a"/><circle cx="40" cy="18" r="2" fill="#5ac8fa"/><circle cx="60" cy="18" r="2" fill="#5ac8fa"/></g>`;
  }
  if (!isBaby && acc) {
    if (acc.style === 'glasses') head += `<g fill="none" stroke="${acc.c}" stroke-width="1.8"><circle cx="42" cy="40" r="6"/><circle cx="58" cy="40" r="6"/><path d="M48,40 L52,40"/></g>`;
    if (acc.style === 'shades') head += `<g class="${acc.rare ? 'sparkle' : ''}"><rect x="34" y="35" width="14" height="9" rx="4" fill="${acc.c}" opacity=".92"/><rect x="52" y="35" width="14" height="9" rx="4" fill="${acc.c}" opacity=".92"/><path d="M48,38 L52,38" stroke="${acc.c}" stroke-width="2"/><path d="M36,37 L40,37" stroke="#fff" stroke-width="1.4" opacity=".8"/></g>`;
    if (acc.style === 'headphones') head += `<path d="M27,40 C27,6 73,6 73,40" fill="none" stroke="${acc.c}" stroke-width="4"/><rect x="22" y="34" width="9" height="14" rx="4" fill="${acc.c}"/><rect x="69" y="34" width="9" height="14" rx="4" fill="${acc.c}"/>`;
  }

  const hT = `translate(50 60) scale(${hs}) translate(-50 -60)`;
  const headG = `<g transform="${hT}">${head}</g>`;
  back += `<g transform="${hT}">${hairBack}</g>`;
  const tx = 50 * (1 - scale), ty = 166 * (1 - scale);
  const w = opts.w || 100;
  let vb = '0 -8 100 174';
  if (opts.face) { const cy = ty + (60 - 22 * hs) * scale, r = 30 * hs * scale; vb = `${50 - r} ${cy - r} ${2 * r} ${2 * r}`; }
  return `<svg class="avatar ${opts.cls || ''}" viewBox="${vb}" width="${w}" xmlns="http://www.w3.org/2000/svg"><defs>${defs}</defs><ellipse cx="50" cy="160" rx="${24 * scale + 4}" ry="4" fill="#00000022"/><g transform="translate(${tx} ${ty}) scale(${scale})">${back}${body}${headG}${front}</g></svg>`;
}

/* ---------------- buildings ---------------- */
function buildingSVG(id) {
  const b = BUILDINGS[id];
  const k = b.kind;
  if (k === 'tree') return `<svg viewBox="0 0 100 130"><ellipse cx="50" cy="124" rx="26" ry="5" fill="#00000020"/><rect x="44" y="70" width="12" height="54" rx="4" fill="#8a5a3b"/><g class="sway"><circle cx="50" cy="48" r="30" fill="#ffb3cf"/><circle cx="28" cy="62" r="20" fill="#ff9ec4"/><circle cx="72" cy="62" r="20" fill="#ffa9cb"/><circle cx="50" cy="26" r="20" fill="#ffc7dd"/><circle cx="38" cy="40" r="3" fill="#fff"/><circle cx="64" cy="50" r="3" fill="#fff"/><circle cx="54" cy="30" r="2.4" fill="#fff"/></g></svg>`;
  if (k === 'flowerbed') return `<svg viewBox="0 0 100 60"><ellipse cx="50" cy="44" rx="42" ry="13" fill="#7a4e2d"/><ellipse cx="50" cy="40" rx="40" ry="11" fill="#6dbb5f"/>${[18, 32, 46, 60, 74, 84, 26, 54, 70].map((x, i) => `<circle cx="${x}" cy="${36 + (i % 3) * 4 - (i > 5 ? 6 : 0)}" r="5" fill="${['#ff8fb7', '#ffd36e', '#c39bff', '#ff6f91'][i % 4]}"/>`).join('')}</svg>`;
  if (k === 'lamp') return `<svg viewBox="0 0 40 140"><ellipse cx="20" cy="135" rx="10" ry="3" fill="#00000025"/><circle class="glow" cx="20" cy="18" r="18" fill="#ffe9a0" opacity="0"/><rect x="17" y="24" width="6" height="110" rx="3" fill="#2f6f5e"/><path d="M8,24 L32,24 L26,8 L14,8Z" fill="#2f6f5e"/><rect class="bulb" x="14" y="12" width="12" height="11" rx="2" fill="#fff6cf"/></svg>`;
  if (k === 'bench') return `<svg viewBox="0 0 100 60"><rect x="10" y="14" width="80" height="8" rx="3" fill="#d9534f"/><rect x="10" y="26" width="80" height="8" rx="3" fill="#d9534f"/><rect x="6" y="36" width="88" height="7" rx="3" fill="#c0392b"/><rect x="14" y="40" width="5" height="18" fill="#444"/><rect x="81" y="40" width="5" height="18" fill="#444"/></svg>`;
  if (k === 'fountain') {
    const st = b.gold ? '#f2c94c' : '#d9d4e8', st2 = b.gold ? '#d4a52c' : '#b9b3cc';
    return `<svg viewBox="0 0 100 100"><ellipse cx="50" cy="82" rx="44" ry="14" fill="${st2}"/><ellipse cx="50" cy="78" rx="44" ry="13" fill="${st}"/><ellipse cx="50" cy="77" rx="36" ry="9" fill="#7fd0ff"/><rect x="45" y="38" width="10" height="38" fill="${st}"/><ellipse cx="50" cy="40" rx="16" ry="5" fill="${st}"/><g class="water"><path d="M50,36 Q36,20 26,72" stroke="#bfe9ff" stroke-width="3" fill="none"/><path d="M50,36 Q64,20 74,72" stroke="#bfe9ff" stroke-width="3" fill="none"/><path d="M50,36 L50,18" stroke="#bfe9ff" stroke-width="4"/></g>${b.gold ? '<g class="sparkle"><text x="16" y="60" font-size="10">✦</text><text x="78" y="50" font-size="8">✦</text></g>' : ''}</svg>`;
  }
  if (k === 'park') return `<svg viewBox="0 0 100 110"><ellipse cx="50" cy="96" rx="48" ry="12" fill="#8fd18a"/><rect x="58" y="44" width="8" height="48" fill="#8a5a3b"/><g class="sway"><circle cx="62" cy="38" r="22" fill="#5cb85c"/><circle cx="48" cy="48" r="14" fill="#6cc76c"/><circle cx="76" cy="50" r="14" fill="#4fa94f"/></g><rect x="14" y="80" width="34" height="5" rx="2" fill="#d9534f"/><rect x="14" y="74" width="34" height="5" rx="2" fill="#d9534f"/><rect x="16" y="84" width="3" height="10" fill="#444"/><rect x="43" y="84" width="3" height="10" fill="#444"/><circle cx="26" cy="100" r="3" fill="#ff8fb7"/><circle cx="80" cy="98" r="3" fill="#ffd36e"/><circle cx="12" cy="94" r="3" fill="#c39bff"/></svg>`;
  if (k === 'ferris') return `<svg viewBox="0 0 120 150"><path d="M60,70 L30,146 M60,70 L90,146" stroke="#8a8fa8" stroke-width="5"/><g class="spin" style="transform-origin:60px 70px">${Array.from({ length: 8 }, (_, i) => { const a = i * Math.PI / 4; return `<path d="M60,70 L${60 + 52 * Math.cos(a)},${70 + 52 * Math.sin(a)}" stroke="#c9c3e0" stroke-width="2"/><circle cx="${60 + 52 * Math.cos(a)}" cy="${70 + 52 * Math.sin(a)}" r="8" fill="${['#ff8fb7', '#ffd36e', '#7ab8ff', '#9be38f'][i % 4]}" class="win2"/>`; }).join('')}<circle cx="60" cy="70" r="52" fill="none" stroke="#e8e3ff" stroke-width="4"/></g><circle cx="60" cy="70" r="7" fill="#8a8fa8"/></svg>`;

  // generic building
  const F = b.floors || 1, h = 34 + F * 30, y0 = 128 - h;
  let s = `<svg viewBox="0 0 100 132"><ellipse cx="50" cy="129" rx="48" ry="4" fill="#00000022"/>`;
  s += `<rect x="8" y="${y0}" width="84" height="${h}" fill="${b.wall}"/><rect x="8" y="${y0}" width="84" height="${h}" fill="url(#none)" stroke="#00000018"/>`;
  s += `<rect x="8" y="${y0}" width="6" height="${h}" fill="#00000010"/>`;
  for (let f = 0; f < F; f++) {
    const wy = y0 + 10 + f * 30;
    if (f === F - 1) { // ground floor
      s += `<rect class="win" x="15" y="${wy + 4}" width="22" height="18" rx="2" fill="#bfe1ff" stroke="#fff" stroke-width="2"/><rect class="win" x="63" y="${wy + 4}" width="22" height="18" rx="2" fill="#bfe1ff" stroke="#fff" stroke-width="2"/>`;
    } else {
      [16, 41, 66].forEach(x => s += `<rect class="win" x="${x}" y="${wy}" width="16" height="16" rx="2" fill="#bfe1ff" stroke="#fff" stroke-width="2"/>`);
    }
  }
  s += `<rect x="41" y="104" width="18" height="24" rx="3" fill="#8a5a3b"/><circle cx="55" cy="117" r="1.5" fill="#ffd36e"/>`;
  if (b.roofT === 'gable') s += `<path d="M2,${y0 + 4} L50,${y0 - 30} L98,${y0 + 4}Z" fill="${b.roof}"/><circle class="win" cx="50" cy="${y0 - 10}" r="7" fill="#bfe1ff" stroke="#fff" stroke-width="2"/>`;
  if (b.roofT === 'flat') s += `<rect x="4" y="${y0 - 8}" width="92" height="10" rx="2" fill="${b.roof}"/>`;
  if (b.roofT === 'awning') { s += `<rect x="4" y="${y0 - 6}" width="92" height="8" fill="${b.roof}"/>`; for (let i = 0; i < 8; i++) s += `<path d="M${6 + i * 11},${y0 + 2} h11 v10 q-5.5,6 -11,0Z" fill="${i % 2 ? '#fff' : b.roof}"/>`; }
  if (b.roofT === 'castle') { s += `<rect x="2" y="${y0 - 24}" width="20" height="${h + 24}" fill="${b.wall}" stroke="#00000015"/><rect x="78" y="${y0 - 24}" width="20" height="${h + 24}" fill="${b.wall}" stroke="#00000015"/><path d="M0,${y0 - 24} L12,${y0 - 50} L24,${y0 - 24}Z M76,${y0 - 24} L88,${y0 - 50} L100,${y0 - 24}Z" fill="${b.roof}"/><path d="M30,${y0} L50,${y0 - 34} L70,${y0}Z" fill="${b.roof}"/><text x="83" y="${y0 - 50}" font-size="10">🚩</text>`; }
  s += `<circle cx="50" cy="${y0 + (b.roofT === 'awning' ? 18 : 4)}" r="10" fill="#fff" stroke="${b.roof}" stroke-width="2"/><text x="50" y="${y0 + (b.roofT === 'awning' ? 22 : 8)}" text-anchor="middle" font-size="11">${b.e}</text>`;
  s += `</svg>`;
  return s;
}
