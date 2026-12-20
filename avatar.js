/* ================= AVATAR + BUILDING ART (pure SVG) ================= */
function stageOf(age) {
  let s = STAGES[0];
  for (const st of STAGES) if (age >= st.min) s = st;
  return s;
}
let _uid = 0;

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
