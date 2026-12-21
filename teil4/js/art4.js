/* Teil 3: kleine Bilder: Gegenstände, Wort-Bilder, Symbole
   Gleicher Malstil wie art.js / art2.js – Licht von oben links. Wird nach art3.js geladen. */
(function () {
  const A = window.ART, I = A.I;

  /* ---------- Helfer ---------- */
  const shade = (hex, amt) => {
    if (!/^#[0-9a-f]{6}$/i.test(hex || '')) hex = '#888888';
    let n = parseInt(hex.slice(1), 16), r = n >> 16, g = (n >> 8) & 255, b = n & 255;
    const f = v => Math.max(0, Math.min(255, Math.round(amt < 0 ? v * (1 + amt) : v + (255 - v) * amt)));
    return '#' + ((1 << 24) + (f(r) << 16) + (f(g) << 8) + f(b)).toString(16).slice(1);
  };
  const lum = hex => {
    if (!/^#[0-9a-f]{6}$/i.test(hex || '')) return .5;
    const n = parseInt(hex.slice(1), 16);
    return ((n >> 16) * .299 + ((n >> 8) & 255) * .587 + (n & 255) * .114) / 255;
  };
  // unsichtbares Rechteck: hält den Filterbereich so groß wie das Bild (sonst werden runde Strich-Enden abgeschnitten)
  const box = vb => { const [x, y, w, h] = vb.split(' '); return `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#fff" fill-opacity="0"/>`; };
  const BOX = box('0 0 100 100');
  const wrap = (vb, inner) => `<svg viewBox="${vb}" aria-hidden="true"><g filter="url(#wc)">${box(vb)}${inner}</g></svg>`;
  const f1 = v => (+v).toFixed(1);
  const rad = a => a * Math.PI / 180;
  const starPath = (cx, cy, R, r, n = 5, rot = -90) => {
    let d = '';
    for (let i = 0; i < n * 2; i++) {
      const a = rad(rot + i * 180 / n), rr = i % 2 ? r : R;
      d += (i ? 'L' : 'M') + f1(cx + Math.cos(a) * rr) + ',' + f1(cy + Math.sin(a) * rr);
    }
    return d + 'Z';
  };
  const sh = (cx = 50, cy = 90, rx = 30, ry = 5) => `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="#000" opacity=".13"/>`;
  // Fächer-Muschel: Scharnier unten (cx,cy), Rand mit Bögen
  const scallop = (cx, cy, R, n = 7, a0 = -158, a1 = -22) => {
    const pt = (a, r) => f1(cx + Math.cos(rad(a)) * r) + ',' + f1(cy + Math.sin(rad(a)) * r);
    let d = `M${cx},${cy} L${pt(a0, R)}`; const ribs = [];
    for (let k = 1; k <= n; k++) {
      const a = a0 + (a1 - a0) * k / n, am = a0 + (a1 - a0) * (k - .5) / n;
      d += ` Q${pt(am, R * 1.2)} ${pt(a, R)}`;
      ribs.push(`M${cx},${cy} L${pt(am, R * 1.04)}`);
    }
    return { d: d + 'Z', ribs: ribs.join(' '), pt };
  };
  const sun = (x, y, r = 10, rays = 10) => `<g transform="translate(${x},${y})">${Array.from({ length: rays }, (_, i) => { const a = i / rays * Math.PI * 2; return `<path d="M${f1(Math.cos(a) * r * 1.25)},${f1(Math.sin(a) * r * 1.25)} L${f1(Math.cos(a) * r * 1.75)},${f1(Math.sin(a) * r * 1.75)}" stroke="#f7a823" stroke-width="${f1(Math.max(2.5, r * .28))}" stroke-linecap="round"/>`; }).join('')}<circle r="${r}" fill="#ffd23f"/><circle cx="${f1(-r * .3)}" cy="${f1(-r * .3)}" r="${f1(r * .35)}" fill="#fff6c8" opacity=".7"/></g>`;
  const flakePath = (cx, cy, R) => {
    let d = '';
    for (let i = 0; i < 6; i++) {
      const a = rad(i * 60 - 90), p = r => [cx + Math.cos(a) * r, cy + Math.sin(a) * r];
      const [x1, y1] = p(R); d += `M${cx},${cy} L${f1(x1)},${f1(y1)} `;
      for (const fr of [.48, .74]) {
        const [bx, by] = p(R * fr), bl = R * (fr < .6 ? .34 : .24);
        for (const sg of [-1, 1]) { const b = a + sg * Math.PI / 4; d += `M${f1(bx)},${f1(by)} l${f1(Math.cos(b) * bl)},${f1(Math.sin(b) * bl)} `; }
      }
    }
    return d;
  };
  const flake = (cx = 50, cy = 50, R = 36, w = 6) => { const d = flakePath(cx, cy, R); return `<path d="${d}" stroke="#4f8fd0" stroke-width="${w + 3}" stroke-linecap="round" fill="none"/><path d="${d}" stroke="#cdeafc" stroke-width="${Math.max(1.5, w - 2)}" stroke-linecap="round" fill="none"/><circle cx="${cx}" cy="${cy}" r="${f1(w * .9)}" fill="#e8f6ff" stroke="#4f8fd0" stroke-width="2"/>`; };

  /* ---------- zusätzliche Defs ---------- */
  const defs4 = `
    <radialGradient id="g4Pearl" cx=".36" cy=".32" r=".75"><stop offset="0" stop-color="#ffffff"/><stop offset=".45" stop-color="#f4eff9"/><stop offset="1" stop-color="#b9abd4"/></radialGradient>
    <radialGradient id="g4Snow" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#ffffff"/><stop offset=".6" stop-color="#eef6fc"/><stop offset="1" stop-color="#b8d2ea"/></radialGradient>
    <linearGradient id="g4Sea" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#a8dcf0"/><stop offset="1" stop-color="#58a4d8"/></linearGradient>
    <linearGradient id="g4Sand" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f8e6b0"/><stop offset="1" stop-color="#e4bf78"/></linearGradient>
    <linearGradient id="g4Sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8ec4ea"/><stop offset="1" stop-color="#e4f3fb"/></linearGradient>
    <linearGradient id="g4Soil" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9a6a40"/><stop offset="1" stop-color="#5e3c22"/></linearGradient>
    <linearGradient id="g4Rune" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f6f1e6"/><stop offset="1" stop-color="#c6baa4"/></linearGradient>
    <linearGradient id="g4Octo" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#c08ae6"/><stop offset=".6" stop-color="#9152c8"/><stop offset="1" stop-color="#5e2e8e"/></linearGradient>
    <clipPath id="g4Round"><circle cx="50" cy="50" r="38"/></clipPath>`;
  A.defs = A.defs.replace('</defs>', defs4 + '</defs>');

  /* =========================================================
     1. Zähl-Gegenstände (A.obj)
     ========================================================= */
  const viking = () => `${sh(50,95,26,4)}
    <path d="M18,98 Q20,76 50,74 Q80,76 82,98Z" fill="#8a5a34"/><path d="M18,98 Q20,80 32,77 L36,98Z M82,98 Q80,80 68,77 L64,98Z" fill="#d8c8a8"/>
    <circle cx="50" cy="52" r="22" fill="#f6c9a6"/>
    <path d="M27,52 C26,78 40,92 50,92 C60,92 74,78 73,52 C68,62 60,66 50,66 C40,66 32,62 27,52Z" fill="#e07a2a"/>
    <path d="M40,72 C40,80 42,86 44,90 M60,72 C60,80 58,86 56,90" stroke="#b85a14" stroke-width="3" fill="none" stroke-linecap="round"/>
    <path d="M37,63 Q44,56 50,60 Q56,56 63,63 Q56,67 50,64 Q44,67 37,63Z" fill="#c8601a"/>
    <circle cx="42" cy="51" r="3" fill="#2a1c10"/><circle cx="58" cy="51" r="3" fill="#2a1c10"/>
    <circle cx="33" cy="58" r="4" fill="#f28b82" opacity=".5"/><circle cx="67" cy="58" r="4" fill="#f28b82" opacity=".5"/>
    <path d="M28,38 C16,37 9,25 11,11 C17,21 24,26 33,29Z" fill="#fff6e0" stroke="#c8b48a" stroke-width="2.5" stroke-linejoin="round"/>
    <path d="M72,38 C84,37 91,25 89,11 C83,21 76,26 67,29Z" fill="#fff6e0" stroke="#c8b48a" stroke-width="2.5" stroke-linejoin="round"/>
    <path d="M26,46 C26,22 74,22 74,46Z" fill="url(#gSteel)" stroke="#5a6472" stroke-width="2.5"/>
    <path d="M36,32 C40,27 46,26 50,26" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round" opacity=".8"/>
    <rect x="24" y="41" width="52" height="7" rx="3" fill="#8a9aa8"/><rect x="47" y="44" width="6" height="13" rx="2" fill="#8a9aa8"/>`;

  const coin = () => `${sh(52,93,30,5)}<circle cx="50" cy="55" r="34" fill="#a86a0a"/><circle cx="50" cy="50" r="34" fill="url(#gGold)" stroke="#a86a0a" stroke-width="3"/>
    <circle cx="50" cy="50" r="25" fill="none" stroke="#c88a12" stroke-width="3"/><path d="${starPath(50, 51, 16, 7)}" fill="#e2a21c" stroke="#a86a0a" stroke-width="2.5" stroke-linejoin="round"/>
    <path d="M27,36 A26,26 0 0 1 42,23" stroke="#fff8d0" stroke-width="5" fill="none" stroke-linecap="round" opacity=".85"/>`;

  const shell = (o = {}) => {
    const c = o.color || '#f49ab0', d = shade(c, -.32), l = shade(c, .55);
    const s = scallop(50, 80, 44);
    return `${sh(50,92,28,4)}<path d="${s.d}" fill="${c}" stroke="${d}" stroke-width="3" stroke-linejoin="round"/>
      <path d="${s.ribs}" stroke="${d}" stroke-width="3" stroke-linecap="round" opacity=".65"/>
      <path d="M${s.pt(-142, 32)} Q${s.pt(-118, 40)} ${s.pt(-96, 36)}" stroke="${l}" stroke-width="5" fill="none" stroke-linecap="round"/>
      <path d="M34,76 L66,76 L61,90 L39,90Z" fill="${d}" stroke="${shade(c, -.45)}" stroke-width="2" stroke-linejoin="round"/>`;
  };

  const crate = () => `${sh(52,93,36,5)}
    <path d="M16,32 L30,20 H86 L72,32Z" fill="#dcaa70" stroke="#6b3f20" stroke-width="2.5" stroke-linejoin="round"/>
    <path d="M72,32 L86,20 V76 L72,88Z" fill="#8a5a30" stroke="#6b3f20" stroke-width="2.5" stroke-linejoin="round"/>
    <rect x="16" y="32" width="56" height="56" fill="#c48c52" stroke="#6b3f20" stroke-width="3"/>
    <path d="M16,46 H72 M16,60 H72 M16,74 H72" stroke="#9a6430" stroke-width="2" opacity=".7"/>
    <rect x="20" y="36" width="48" height="48" fill="none" stroke="#a06a34" stroke-width="7"/>
    <path d="M23,81 L65,39" stroke="#a06a34" stroke-width="7"/><path d="M23,81 L65,39" stroke="#dcaa70" stroke-width="2" transform="translate(-1.5,-1.5)"/>
    ${[[21, 37], [67, 37], [21, 83], [67, 83]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2" fill="#4a3020"/>`).join('')}`;

  const blanket = () => `${sh(50,90,40,5)}
    <path d="M10,72 Q10,62 20,62 H82 Q92,62 92,72 V78 Q92,88 82,88 H20 Q10,88 10,78Z" fill="#3a6cc0"/>
    <path d="M12,50 Q12,40 22,40 H80 Q90,40 90,50 V56 Q90,66 80,66 H22 Q12,66 12,56Z" fill="#4f86d6"/>
    <path d="M14,28 Q14,18 24,18 H78 Q88,18 88,28 V34 Q88,44 78,44 H24 Q14,44 14,34Z" fill="#6f9fe4"/>
    <path d="M36,18 V44 M64,18 V44 M34,40 V66 M62,40 V66 M32,62 V88 M60,62 V88" stroke="#ffd23f" stroke-width="5" opacity=".9"/>
    <path d="M14,31 H88 M12,53 H90 M10,75 H92" stroke="#fff6dc" stroke-width="3" opacity=".8"/>
    <path d="M18,24 Q22,20 30,20" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round" opacity=".6"/>
    <path d="M92,70 l6,2 M92,76 l6,1 M92,82 l6,-1" stroke="#ffd23f" stroke-width="3" stroke-linecap="round"/>
    <path d="M12,30 Q10,38 16,42 M10,52 Q8,60 14,64 M8,74 Q6,82 12,86" stroke="#2a4f96" stroke-width="2.5" fill="none" opacity=".6"/>`;

  const stick = () => `${sh(50,88,34,4)}<path d="M14,84 C34,64 56,40 86,16" stroke="#7a4a24" stroke-width="10" stroke-linecap="round" fill="none"/>
    <path d="M16,80 C34,62 56,40 84,16" stroke="#b07a4a" stroke-width="3" fill="none" opacity=".75" transform="translate(-2,-2)"/>
    <path d="M50,49 C50,40 46,32 40,28" stroke="#7a4a24" stroke-width="6" stroke-linecap="round" fill="none"/>
    <path d="M40,28 C29,25 25,16 29,8 C38,12 43,19 40,28Z" fill="#5cb85c"/><path d="M40,28 C36,20 33,15 30,10" stroke="#3f8a3e" stroke-width="1.5" fill="none"/>
    <path d="M66,34 l11,6" stroke="#7a4a24" stroke-width="5" stroke-linecap="round"/>
    <ellipse cx="30" cy="69" rx="3" ry="2" fill="#4a2a12"/><ellipse cx="70" cy="30" rx="2.5" ry="1.6" fill="#4a2a12"/>`;

  const OBJ = {
    perle: () => `${sh(52,88,24,5)}<circle cx="50" cy="52" r="31" fill="url(#g4Pearl)" stroke="#a294c2" stroke-width="3"/>
      <path d="M27,62 C34,77 58,85 75,70" stroke="#ddd3ee" stroke-width="5" fill="none" stroke-linecap="round" opacity=".9"/>
      <ellipse cx="39" cy="39" rx="10" ry="6" fill="#fff" transform="rotate(-35 39 39)"/><circle cx="61" cy="33" r="2.6" fill="#fff"/>`,
    muschel: shell,
    fass: () => `${sh(50,93,32,5)}<path d="M24,22 C14,40 14,72 24,88 H76 C86,72 86,40 76,22Z" fill="#b07440"/>
      <path d="M60,22 H76 C86,40 86,72 76,88 H62 C70,70 70,40 60,22Z" fill="#6b3f20" opacity=".45"/>
      <path d="M36,23 C30,44 30,68 36,88 M50,23 V88 M64,23 C70,44 70,68 64,88" stroke="#7a4a22" stroke-width="2.5" fill="none" opacity=".6"/>
      <path d="M19,36 Q50,43 81,36 M19,74 Q50,81 81,74" stroke="#5a5a66" stroke-width="6" fill="none"/>
      <path d="M22,35 Q34,38 44,39" stroke="#c8ccd6" stroke-width="2" fill="none"/>
      <ellipse cx="50" cy="22" rx="26" ry="8" fill="#d8a06a" stroke="#6b3f20" stroke-width="3"/>
      <path d="M31,22 h38 M35,18 h30 M35,26 h30" stroke="#a26a3c" stroke-width="1.5" opacity=".7"/>
      <path d="M27,42 C24,52 24,62 27,70" stroke="#fff" stroke-width="4" fill="none" opacity=".35" stroke-linecap="round"/>`,
    muenze: coin,
    boot: (o = {}) => {
      const c = o.color || '#c4372b';
      return `<path d="M48,12 V64" stroke="#6b3f20" stroke-width="4"/>
        <path d="M52,14 L82,58 H52Z" fill="#fffaf0" stroke="#c8bca8" stroke-width="2" stroke-linejoin="round"/>
        <path d="M45,22 L24,58 H45Z" fill="#f3e6cc" stroke="#c8bca8" stroke-width="2" stroke-linejoin="round"/>
        <path d="M48,8 l13,4 -13,4z" fill="#ffd23f"/>
        <path d="M8,60 H92 L79,82 H21Z" fill="${c}" stroke="${shade(c, -.38)}" stroke-width="3" stroke-linejoin="round"/>
        <path d="M13,66 H87" stroke="${shade(c, .5)}" stroke-width="3" opacity=".8"/>
        ${[30, 50, 70].map(x => `<circle cx="${x}" cy="73" r="3" fill="${shade(c, .6)}"/>`).join('')}
        <path d="M4,86 q12,-6 23,0 t23,0 t23,0 t23,0" stroke="#4f9ad6" stroke-width="5" fill="none" stroke-linecap="round"/>`;
    },
    fisch: (o = {}) => {
      const c = o.color || '#f7a823', d = shade(c, -.25);
      return `<path d="M72,50 L93,31 Q86,50 93,69Z" fill="${d}"/><path d="M32,32 Q46,14 60,32Z" fill="${d}"/><path d="M38,68 Q48,82 56,68Z" fill="${d}"/>
        <ellipse cx="44" cy="50" rx="32" ry="21" fill="${c}"/>
        <path d="M48,35 q8,15 0,30 M60,37 q7,13 0,26" stroke="${d}" stroke-width="3" fill="none"/>
        <circle cx="25" cy="45" r="6.5" fill="#fff"/><circle cx="24" cy="45" r="3.2" fill="#1a1a1a"/>
        <path d="M13,55 q5,3 9,0" stroke="${shade(c, -.55)}" stroke-width="2.5" fill="none" stroke-linecap="round"/>
        <ellipse cx="36" cy="37" rx="9" ry="4" fill="#fff" opacity=".4"/>`;
    },
    moewe: () => `${sh(52,90,24,4)}
      <path d="M45,72 L43,88 M57,72 L59,88 M37,89 h11 M54,89 h11" stroke="#f08a2a" stroke-width="4" stroke-linecap="round"/>
      <path d="M70,56 L94,48 L90,62 Z" fill="#e8ecf0" stroke="#a8b4c0" stroke-width="2.5" stroke-linejoin="round"/>
      <ellipse cx="56" cy="60" rx="28" ry="16" fill="#fbfbf8" stroke="#a8b4c0" stroke-width="2.5"/>
      <circle cx="38" cy="36" r="14" fill="#fbfbf8" stroke="#a8b4c0" stroke-width="2.5"/>
      <ellipse cx="43" cy="50" rx="11" ry="12" fill="#fbfbf8"/>
      <path d="M46,54 C60,46 80,50 92,58 C80,66 62,68 50,66 C44,62 43,57 46,54Z" fill="#9aa8b8"/>
      <path d="M78,57 L93,58 L82,65Z" fill="#2a2a32"/>
      <path d="M26,34 L8,39 L26,42Z" fill="#ffc22a" stroke="#d89a10" stroke-width="1.5" stroke-linejoin="round"/><circle cx="14" cy="39.5" r="1.8" fill="#e2433b"/>
      <circle cx="36" cy="33" r="3.2" fill="#1a1a1a"/><circle cx="35" cy="32" r="1" fill="#fff"/>`,
    brot: () => `${sh(50,86,40,5)}<path d="M10,66 C8,44 26,28 50,28 C74,28 92,44 90,66 C88,79 74,82 50,82 C26,82 12,79 10,66Z" fill="#c07a36"/>
      <path d="M14,60 C16,41 32,32 50,32 C68,32 84,41 86,60 C70,51 30,51 14,60Z" fill="#e2a660"/>
      <path d="M30,39 l8,15 M46,35 l8,16 M62,37 l8,15" stroke="#8a5224" stroke-width="6" stroke-linecap="round"/>
      <path d="M30,39 l8,15 M46,35 l8,16 M62,37 l8,15" stroke="#f8dca4" stroke-width="3" stroke-linecap="round"/>
      <ellipse cx="30" cy="44" rx="8" ry="3.5" fill="#fff" opacity=".3" transform="rotate(-20 30 44)"/>`,
    schneeflocke: () => flake(50, 50, 38, 6),
    wikinger: viking,
    stock: stick,
    kiste: crate,
    decke: blanket,
    sanduhr: () => `${sh(50,95,28,4)}
      <path d="M30,20 C30,40 46,44 46,50 C46,56 30,60 30,80 H70 C70,60 54,56 54,50 C54,44 70,40 70,20Z" fill="#e6f4fb" stroke="#7aaac8" stroke-width="2.5"/>
      <path d="M35,32 C39,41 46,45 48,50 H52 C54,45 61,41 65,32Z" fill="#f2c25a"/>
      <path d="M50,50 V76" stroke="#e8b040" stroke-width="3"/>
      <path d="M32,80 C33,70 44,65 50,63 C56,65 67,70 68,80Z" fill="#e8b040"/>
      <rect x="25" y="21" width="5" height="59" fill="#6b3f20"/><rect x="70" y="21" width="5" height="59" fill="#6b3f20"/>
      <rect x="20" y="12" width="60" height="10" rx="4" fill="#a26a3c" stroke="#6b3f20" stroke-width="2.5"/>
      <rect x="20" y="79" width="60" height="10" rx="4" fill="#a26a3c" stroke="#6b3f20" stroke-width="2.5"/>
      <path d="M36,25 C36,34 40,38 43,42" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round" opacity=".9"/>`,
    krone: () => `${sh(50,88,34,4)}${I.KRONE || ''}`,
    stern2: () => {
      const d = starPath(50, 52, 38, 17);
      let dots = '';
      for (let i = 0; i < 5; i++) { const a = rad(-90 + i * 72); for (const r of [12, 21, 29]) dots += `<circle cx="${f1(50 + Math.cos(a) * r)}" cy="${f1(52 + Math.sin(a) * r)}" r="${r > 25 ? 2 : 2.8}" fill="#ffe0b0"/>`; }
      return `${sh(50,92,30,4)}<path d="${d}" fill="#c8601a" stroke="#c8601a" stroke-width="14" stroke-linejoin="round"/>
        <path d="${d}" fill="#f5913c" stroke="#f5913c" stroke-width="9" stroke-linejoin="round"/>
        <path d="M34,40 Q42,32 50,30" stroke="#ffc890" stroke-width="4" fill="none" stroke-linecap="round" opacity=".8"/>${dots}
        <circle cx="50" cy="52" r="4" fill="#ffe0b0"/>`;
    }
  };

  const oldObj = A.obj;
  A.obj = (name, opt = {}) => {
    if (!OBJ[name]) return oldObj(name, opt);
    let inner = OBJ[name](opt);
    if (opt.gone) inner = `<g opacity=".3">${inner}</g><path d="M24,24 L76,76 M76,24 L24,76" stroke="#8a7a6a" stroke-width="7" stroke-linecap="round" opacity=".55"/>`;
    return wrap('0 0 100 100', inner);
  };

  /* =========================================================
     Krake Kunibert (für KRAKE und die Bildergeschichte)
     ========================================================= */
  const ARMS = {
    calm: [[-44, 30], [-38, 42], [-24, 50], [-8, 52], [8, 52], [24, 50], [38, 42], [44, 30]],
    up: [[-44, -34], [-52, -6], [-42, 26], [-14, 46], [14, 46], [42, 26], [52, -6], [44, -34]],
    droop: [[-40, 42], [-32, 48], [-20, 52], [-7, 54], [7, 54], [20, 52], [32, 48], [40, 42]],
    flat: [[-56, 12], [-48, 18], [-34, 22], [-14, 24], [14, 24], [34, 22], [48, 18], [56, 12]],
    build: [[-44, 30], [-38, 42], [-24, 50], [-8, 52], [8, 52], [20, 52], [30, 46], [54, -16]]
  };
  const octo = (o = {}) => {
    const pose = o.pose || 'calm', flat = pose === 'flat';
    const ends = ARMS[pose];
    const sy = flat ? 4 : 8;
    const arms = ends.map(([ex, ey], i) => {
      const sx = -15 + i * 30 / 7;
      const bend = (i % 2 ? 1 : -1) * (flat ? 4 : 9);
      const mx = (sx + ex) / 2 + bend, my = (sy + ey) / 2 + (pose === 'droop' ? 10 : pose === 'up' ? -2 : 6);
      const curl = ex < 0 ? -1 : 1;
      const d = `M${f1(sx)},${sy} Q${f1(mx)},${f1(my)} ${ex},${ey} q${f1(curl * 6)},${pose === 'up' && ey < 0 ? -2 : 4} ${f1(curl * 3)},${pose === 'up' && ey < 0 ? -8 : -3}`;
      return `<path d="${d}" stroke="#7a3fb0" stroke-width="10" fill="none" stroke-linecap="round"/><path d="${d}" stroke="#a468d8" stroke-width="6" fill="none" stroke-linecap="round"/>
        <circle cx="${f1((mx + ex) / 2)}" cy="${f1((my + ey) / 2)}" r="1.8" fill="#f0d8ff"/>`;
    }).join('');
    const hy = flat ? 0 : -10, hrx = flat ? 30 : 25, hry = flat ? 15 : 24;
    const ex = 10, ey = hy + (flat ? 0 : 2);
    const eyes = o.eyes === 'wide' ? `<circle cx="-${ex}" cy="${ey}" r="8" fill="#fff"/><circle cx="${ex}" cy="${ey}" r="8" fill="#fff"/><circle cx="-${ex - 2}" cy="${ey}" r="2.6" fill="#1a1030"/><circle cx="${ex + 2}" cy="${ey}" r="2.6" fill="#1a1030"/>
        <path d="M-17,${ey - 12} l9,-3 M17,${ey - 12} l-9,-3" stroke="#4a1a70" stroke-width="2.5" stroke-linecap="round"/>`
      : o.eyes === 'half' ? `<circle cx="-${ex}" cy="${ey}" r="7" fill="#fff"/><circle cx="${ex}" cy="${ey}" r="7" fill="#fff"/><circle cx="-${ex}" cy="${ey + 2}" r="3.4" fill="#1a1030"/><circle cx="${ex}" cy="${ey + 2}" r="3.4" fill="#1a1030"/>
        <path d="M-${ex + 8},${ey} a8,8 0 0 1 16,0z M${ex - 8},${ey} a8,8 0 0 1 16,0z" fill="#8a4ac0"/><path d="M-${ex + 8},${ey} h16 M${ex - 8},${ey} h16" stroke="#4a1a70" stroke-width="2.5" stroke-linecap="round"/>`
        : o.eyes === 'closed' ? `<path d="M-${ex + 6},${ey} q6,5 12,0 M${ex - 6},${ey} q6,5 12,0" stroke="#3a1060" stroke-width="3" fill="none" stroke-linecap="round"/>`
          : `<circle cx="-${ex}" cy="${ey}" r="7" fill="#fff"/><circle cx="${ex}" cy="${ey}" r="7" fill="#fff"/><circle cx="-${ex - 1}" cy="${ey + 1}" r="4" fill="#1a1030"/><circle cx="${ex + 1}" cy="${ey + 1}" r="4" fill="#1a1030"/><circle cx="-${ex - 2}" cy="${ey - 1}" r="1.4" fill="#fff"/><circle cx="${ex + 2}" cy="${ey - 1}" r="1.4" fill="#fff"/>`;
    const my = hy + (flat ? 9 : 13);
    const mouth = o.mouth === 'yawn' ? `<ellipse cx="0" cy="${my + 2}" rx="6" ry="8" fill="#5a1a3a"/><ellipse cx="0" cy="${my + 6}" rx="4" ry="3" fill="#e86a8a"/>`
      : o.mouth === 'wobble' ? `<path d="M-7,${my} l3.5,-3 l3.5,3 l3.5,-3 l3.5,3" stroke="#3a1060" stroke-width="2.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`
        : o.mouth === 'sleep' ? `<ellipse cx="0" cy="${my}" rx="2.5" ry="2" fill="#5a1a3a"/>`
          : `<path d="M-8,${my - 1} q8,9 16,0z" fill="#5a1a3a"/>`;
    return `<g transform="translate(${o.x || 0},${o.y || 0}) scale(${o.s || 1})">${arms}
      <ellipse cx="0" cy="${hy}" rx="${hrx}" ry="${hry}" fill="url(#g4Octo)"/>
      <ellipse cx="-9" cy="${hy - hry * .5}" rx="${f1(hrx * .38)}" ry="${f1(hry * .25)}" fill="#e2c4f6" opacity=".6"/>
      ${eyes}${mouth}<circle cx="-17" cy="${my - 3}" r="3.5" fill="#f28bb8" opacity=".6"/><circle cx="17" cy="${my - 3}" r="3.5" fill="#f28bb8" opacity=".6"/></g>`;
  };
  const miniShell = (x, y, c, s = .22, r = 0) => `<g transform="translate(${x},${y}) rotate(${r}) scale(${s}) translate(-50,-62)">${shell({ color: c })}</g>`;

  /* =========================================================
     2. Wort-Bilder (A.I)
     ========================================================= */
  const W = {};
  W.WAL = `<path d="M38,30 q-1,-9 0,-15 M38,16 q-8,-6 -15,-2 M38,16 q8,-6 15,-2" stroke="#7fc3e8" stroke-width="4.5" fill="none" stroke-linecap="round"/>
    <circle cx="22" cy="12" r="2.5" fill="#7fc3e8"/><circle cx="54" cy="12" r="2.5" fill="#7fc3e8"/>
    <path d="M8,58 C8,38 28,30 50,31 C70,32 80,43 84,52 L94,38 C97,48 95,57 90,62 L97,72 C89,73 85,69 82,66 C76,77 60,83 40,83 C20,83 8,74 8,58Z" fill="#4f86d6"/>
    <path d="M10,64 C20,79 52,83 72,73 C56,77 30,77 10,64Z" fill="#cfe6f6"/>
    <path d="M10,66 C24,74 40,76 54,76" stroke="#9cc4e4" stroke-width="2" fill="none"/>
    <path d="M24,40 C34,34 46,33 56,35" stroke="#a8ccf0" stroke-width="4" fill="none" stroke-linecap="round" opacity=".7"/>
    <circle cx="26" cy="53" r="3.6" fill="#1a1a2a"/><circle cx="25" cy="52" r="1.2" fill="#fff"/>
    <path d="M11,61 q8,6 18,4" stroke="#1f3f88" stroke-width="2.5" fill="none" stroke-linecap="round"/>
    <path d="M42,66 q8,10 18,6" stroke="#2f5fb3" stroke-width="5" fill="none" stroke-linecap="round"/>`;
  W.HAI = `<path d="M44,40 L56,12 L66,40Z" fill="#6f8090"/>
    <path d="M5,56 C14,42 36,36 58,38 C70,38 80,42 86,46 L96,28 L92,52 L97,74 L84,60 C76,67 60,71 40,71 C24,71 11,67 5,56Z" fill="#8a9aa8"/>
    <path d="M7,58 C20,67 40,71 62,66 C46,62 24,62 7,58Z" fill="#eef2f5"/>
    <path d="M46,63 L38,82 L58,66Z" fill="#6f8090"/>
    <path d="M28,48 C40,42 52,41 62,42" stroke="#b8c6d2" stroke-width="3" fill="none" stroke-linecap="round" opacity=".8"/>
    <path d="M36,50 q-2,5 0,10 M41,50 q-2,5 0,10 M46,50 q-2,5 0,10" stroke="#5a6a78" stroke-width="2" fill="none"/>
    <circle cx="20" cy="48" r="3.4" fill="#1a1a2a"/><circle cx="19" cy="47" r="1.1" fill="#fff"/>
    <path d="M8,58 Q16,64 28,60" stroke="#3a3a48" stroke-width="2.5" fill="none" stroke-linecap="round"/>
    <path d="M11,59.5 l2,3 l2,-2.5 l2,3 l2,-2.5 l2,3 l2,-2.5 l2,2.5" stroke="#fff" stroke-width="1.8" fill="none" stroke-linejoin="round"/>`;
  W.OHR = `<path d="M38,86 C28,86 24,76 29,68 C34,60 27,52 27,40 C27,20 41,9 56,9 C74,9 83,23 81,40 C79,57 66,59 62,69 C58,82 49,86 38,86Z" fill="#f6c9a6" stroke="#c88a6a" stroke-width="3"/>
    <path d="M42,42 C41,27 51,21 60,23 C70,25 73,36 68,45 C64,51 56,51 56,60 C56,66 52,70 47,68" stroke="#c88a6a" stroke-width="5" fill="none" stroke-linecap="round"/>
    <path d="M46,44 C50,38 56,38 58,44" stroke="#c88a6a" stroke-width="4" fill="none" stroke-linecap="round"/>
    <path d="M40,18 C48,13 58,13 66,16" stroke="#fff" stroke-width="3.5" fill="none" stroke-linecap="round" opacity=".55"/>`;
  W.ARM = `<path d="M5,52 L26,56 L26,92 L5,92Z" fill="#e2433b"/><path d="M5,52 L26,56 L26,62 L5,58Z" fill="#a82a24" opacity=".5"/>
    <path d="M24,60 C30,36 54,34 60,50 L57,34 L83,34 L85,70 C85,83 76,90 64,90 L24,90Z" fill="#f6c9a6" stroke="#c88a6a" stroke-width="2.5" stroke-linejoin="round"/>
    <rect x="51" y="8" width="35" height="30" rx="11" fill="#f6c9a6" stroke="#c88a6a" stroke-width="2.5"/>
    <path d="M60,14 V30 M68,13 V30 M76,14 V30" stroke="#c88a6a" stroke-width="2.5" stroke-linecap="round"/>
    <path d="M52,30 Q58,36 66,34" stroke="#c88a6a" stroke-width="2.5" fill="none" stroke-linecap="round"/>
    <path d="M32,50 C38,42 48,41 52,47" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round" opacity=".6"/>
    <path d="M30,30 l-5,-6 M40,26 l-1,-8 M50,28 l4,-6" stroke="#f0b429" stroke-width="3.5" stroke-linecap="round"/>`;
  W.ZUG = `<circle cx="20" cy="18" r="7" fill="#e6e8ee"/><circle cx="12" cy="9" r="5" fill="#eef0f4"/><circle cx="29" cy="12" r="5" fill="#dfe2ea"/>
    <path d="M22,42 L20,25 H34 L32,42Z" fill="#3a3a44"/><rect x="18" y="22" width="18" height="5" rx="2" fill="#2a2a30"/>
    <rect x="12" y="40" width="48" height="26" rx="7" fill="#2f5fb3"/><path d="M14,46 H58" stroke="#ffd23f" stroke-width="3"/><path d="M14,46 C26,42 40,41 56,42" stroke="#7fb0ff" stroke-width="3" fill="none" opacity=".6"/>
    <circle cx="12" cy="53" r="5" fill="#ffe27a" stroke="#c88a12" stroke-width="2"/>
    <rect x="56" y="26" width="32" height="40" rx="3" fill="#e2433b"/><rect x="52" y="19" width="40" height="9" rx="3" fill="#2a2a30"/>
    <rect x="62" y="32" width="20" height="15" rx="3" fill="#bfe4f6"/><path d="M64,35 l6,-1" stroke="#fff" stroke-width="2" stroke-linecap="round"/>
    <rect x="8" y="64" width="84" height="8" rx="2" fill="#3a3a44"/><path d="M8,66 L1,80 H12Z" fill="#ffd23f"/>
    <circle cx="74" cy="76" r="12" fill="#2a2a30"/><circle cx="74" cy="76" r="5" fill="#e2433b"/>
    <circle cx="26" cy="79" r="9" fill="#2a2a30"/><circle cx="26" cy="79" r="3.5" fill="#e2433b"/><circle cx="46" cy="79" r="9" fill="#2a2a30"/><circle cx="46" cy="79" r="3.5" fill="#e2433b"/>
    <path d="M26,79 H74" stroke="#9aa4b0" stroke-width="3"/><path d="M2,91 H98" stroke="#8a5a30" stroke-width="4"/>`;
  W.BOOT = `<path d="M18,26 L44,82" stroke="#8a5a30" stroke-width="5" stroke-linecap="round"/><path d="M82,26 L56,82" stroke="#8a5a30" stroke-width="5" stroke-linecap="round"/>
    <ellipse cx="16" cy="22" rx="5" ry="10" fill="#a26a3c" transform="rotate(-24 16 22)"/><ellipse cx="84" cy="22" rx="5" ry="10" fill="#a26a3c" transform="rotate(24 84 22)"/>
    <path d="M6,50 H94 C90,70 76,80 50,80 C24,80 10,70 6,50Z" fill="#b07440"/>
    <path d="M10,60 C30,64 70,64 90,60 M16,70 C36,74 64,74 84,70" stroke="#7a4a22" stroke-width="2.5" fill="none"/>
    <rect x="4" y="46" width="92" height="8" rx="4" fill="#6b3f20"/><path d="M10,48 H60" stroke="#a26a3c" stroke-width="2"/>
    <path d="M2,86 q12,-6 24,0 t24,0 t24,0 t24,0" stroke="#4f9ad6" stroke-width="5" fill="none" stroke-linecap="round"/>
    <path d="M14,94 q10,-4 20,0 t20,0 t20,0" stroke="#7fc3e8" stroke-width="3.5" fill="none" stroke-linecap="round"/>`;
  W.HELM = `${sh(50,92,30,4)}<path d="M58,18 C66,6 82,6 88,14 C80,12 72,16 66,24Z" fill="#e2433b"/><path d="M60,20 C70,10 80,12 84,16" stroke="#ff8a7a" stroke-width="2" fill="none"/>
    <path d="M18,86 V50 C18,26 32,14 50,14 C68,14 82,26 82,50 V86 Q50,92 18,86Z" fill="url(#gSteel)" stroke="#5a6472" stroke-width="3"/>
    <path d="M50,14 V88" stroke="#8a96a6" stroke-width="5"/>
    <rect x="24" y="44" width="52" height="9" rx="3" fill="#2a2f3a"/><path d="M48,53 V72 H52 V53Z" fill="#2a2f3a"/>
    ${[60, 66, 72].map(y => `<path d="M30,${y} h12 M58,${y} h12" stroke="#5a6472" stroke-width="2.5" stroke-linecap="round"/>`).join('')}
    <path d="M28,36 C30,26 38,20 46,18" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round" opacity=".8"/>`;
  W.KRAKE = octo({ x: 50, y: 46, s: .9, pose: 'calm' });
  W.PIZZA = `${sh(50,92,40,5)}<circle cx="50" cy="50" r="40" fill="#e0a85a"/><circle cx="50" cy="50" r="33" fill="#d84a2a"/>
    <path d="M24,38 C30,30 40,34 44,28 C52,24 60,30 68,28 C76,32 80,42 78,50 C82,60 74,68 70,74 C60,80 52,76 44,80 C34,78 28,72 22,64 C18,56 22,46 24,38Z" fill="#ffd56a"/>
    ${[[36, 40], [60, 36], [66, 58], [40, 64], [52, 52]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="6" fill="#b8282a"/><circle cx="${x - 1.5}" cy="${y - 1.5}" r="1.5" fill="#f08a7a"/>`).join('')}
    <path d="M46,30 q4,-4 8,0 q-4,4 -8,0z M28,54 q4,-4 8,0 q-4,4 -8,0z M66,46 q4,-4 8,0 q-4,4 -8,0z" fill="#3f9a3e"/>
    <path d="M50,10 V90 M15,30 L85,70 M15,70 L85,30" stroke="#c88a3a" stroke-width="1.5" opacity=".5"/>
    <path d="M18,32 A36,36 0 0 1 36,15" stroke="#f6c88a" stroke-width="4" fill="none" stroke-linecap="round"/>`;
  W.ANKER = `<path d="M50,26 V84" stroke="#3a4a5a" stroke-width="10" stroke-linecap="round"/><path d="M30,36 H70" stroke="#3a4a5a" stroke-width="9" stroke-linecap="round"/>
    <circle cx="50" cy="16" r="9" fill="none" stroke="#3a4a5a" stroke-width="7"/>
    <path d="M16,58 C18,78 34,88 50,88 C66,88 82,78 84,58" stroke="#3a4a5a" stroke-width="9" fill="none" stroke-linecap="round"/>
    <path d="M8,62 L16,50 L24,62Z M92,62 L84,50 L76,62Z" fill="#3a4a5a" stroke="#3a4a5a" stroke-width="3" stroke-linejoin="round"/>
    <path d="M48,30 V78 M32,34 H46" stroke="#8a9aaa" stroke-width="2.5" stroke-linecap="round"/><path d="M20,62 C24,76 36,83 48,84" stroke="#8a9aaa" stroke-width="2.5" fill="none" stroke-linecap="round"/>
    <path d="M58,16 C74,20 72,34 60,40 C50,46 62,56 72,50" stroke="#c89a5a" stroke-width="4" fill="none" stroke-linecap="round"/>`;
  W.ANGEL = `<path d="M10,92 L72,14" stroke="#8a4a24" stroke-width="5" stroke-linecap="round"/><path d="M10,92 L26,72" stroke="#2a2a30" stroke-width="8" stroke-linecap="round"/>
    <circle cx="30" cy="70" r="7" fill="#9aa4b0" stroke="#5a6472" stroke-width="2.5"/><path d="M30,70 l5,-4" stroke="#5a6472" stroke-width="2.5" stroke-linecap="round"/>
    <path d="M72,14 C80,26 82,40 82,52" stroke="#5a6472" stroke-width="2" fill="none"/>
    <circle cx="82" cy="54" r="5" fill="#e2433b"/><path d="M77,55 a5,5 0 0 0 10,0z" fill="#fff"/>
    <path d="M2,70 q12,-5 24,0" stroke="#7fc3e8" stroke-width="0" fill="none"/>
    <path d="M44,74 q10,-5 20,0 t20,0 t14,0" stroke="#4f9ad6" stroke-width="4.5" fill="none" stroke-linecap="round"/>
    <path d="M82,59 V82 q0,6 -5,6 q-5,0 -5,-5" stroke="#5a6472" stroke-width="2.5" fill="none" stroke-linecap="round"/>
    <path d="M54,88 L46,82 V94Z" fill="#f7a823"/><ellipse cx="62" cy="88" rx="10" ry="6" fill="#f7a823"/><circle cx="67" cy="87" r="1.6" fill="#1a1a1a"/>`;
  W.PINSEL = `<path d="M10,90 C24,76 40,84 54,74 C64,68 70,72 76,80" stroke="#4f86d6" stroke-width="7" fill="none" stroke-linecap="round" opacity=".85"/>
    <path d="M88,10 L50,48" stroke="#e2433b" stroke-width="9" stroke-linecap="round"/><path d="M86,10 L52,44" stroke="#ff8a7a" stroke-width="2.5" stroke-linecap="round" opacity=".8"/>
    <path d="M52,40 L60,48 L48,60 L40,52Z" fill="url(#gSteel)" stroke="#5a6472" stroke-width="2" stroke-linejoin="round"/>
    <path d="M40,52 L48,60 C42,68 34,72 24,74 C26,64 30,56 40,52Z" fill="#d8b070"/>
    <path d="M36,58 L44,66 C40,70 32,73 24,74 C26,68 30,62 36,58Z" fill="#4f86d6"/>`;
  W.SEGEL = `<path d="M50,6 V72" stroke="#6b3f20" stroke-width="4"/>
    <path d="M54,8 C74,24 86,48 88,68 H54Z" fill="#fffaf0" stroke="#c8bca8" stroke-width="2.5" stroke-linejoin="round"/>
    <path d="M54,30 C66,36 76,44 82,52 L84,60 H54Z" fill="#e2433b" opacity=".85"/>
    <path d="M46,14 C34,30 22,50 16,68 H46Z" fill="#fffaf0" stroke="#c8bca8" stroke-width="2.5" stroke-linejoin="round"/>
    <path d="M46,40 C38,48 32,56 28,62 L26,68 H46Z" fill="#e2433b" opacity=".85"/>
    <path d="M50,4 l13,4 -13,4z" fill="#ffd23f"/>
    <path d="M22,72 H78 L70,84 H30Z" fill="#2f5fb3"/>
    <path d="M4,88 q12,-6 23,0 t23,0 t23,0 t23,0" stroke="#4f9ad6" stroke-width="5" fill="none" stroke-linecap="round"/>`;
  W.SCHIFF = `<circle cx="58" cy="12" r="6" fill="#e6e8ee"/><circle cx="68" cy="8" r="4.5" fill="#eef0f4"/>
    <rect x="44" y="20" width="12" height="20" fill="#e2433b"/><rect x="44" y="18" width="12" height="5" fill="#2a2a30"/>
    <rect x="62" y="24" width="10" height="16" fill="#e2433b"/><rect x="62" y="22" width="10" height="4" fill="#2a2a30"/>
    <rect x="28" y="38" width="54" height="14" rx="2" fill="#fffaf0" stroke="#c8c4bc" stroke-width="2"/>
    ${[34, 44, 54, 64, 74].map(x => `<rect x="${x}" y="42" width="6" height="6" rx="1" fill="#7fc3e8"/>`).join('')}
    <path d="M4,52 H96 L86,76 H14Z" fill="#1f3f88"/><path d="M9,66 H91 L86,76 H14Z" fill="#c4372b"/>
    ${[22, 36, 50, 64, 78].map(x => `<circle cx="${x}" cy="59" r="3.2" fill="#fffaf0"/>`).join('')}
    <path d="M6,54 H94" stroke="#4f86d6" stroke-width="2"/>
    <path d="M2,82 q12,-6 24,0 t24,0 t24,0 t24,0" stroke="#4f9ad6" stroke-width="5" fill="none" stroke-linecap="round"/>
    <path d="M12,91 q10,-4 20,0 t20,0 t20,0 t20,0" stroke="#7fc3e8" stroke-width="3.5" fill="none" stroke-linecap="round"/>`;
  W.DELFIN = `<path d="M10,82 q10,-6 20,0 t20,0" stroke="#4f9ad6" stroke-width="4.5" fill="none" stroke-linecap="round"/>
    <circle cx="14" cy="70" r="2.5" fill="#7fc3e8"/><circle cx="22" cy="64" r="2" fill="#7fc3e8"/><circle cx="30" cy="70" r="2.5" fill="#7fc3e8"/>
    <path d="M22,76 C20,66 20,56 26,46 C36,30 54,22 72,24 C78,20 84,20 92,22 C86,25 84,28 84,31 C84,38 78,42 70,42 C56,42 44,50 38,62 C36,68 34,74 30,78 L36,90 L24,84 L14,90Z" fill="#5f8fc0"/>
    <path d="M30,72 C32,58 44,44 62,40 C70,40 76,40 80,37 C76,42 70,44 62,44 C48,48 38,58 34,72Z" fill="#d8eaf6"/>
    <path d="M48,30 L46,16 L60,26Z" fill="#4a78a8"/><path d="M52,46 L44,58 L58,48Z" fill="#4a78a8"/>
    <circle cx="74" cy="30" r="2.8" fill="#1a1a2a"/><circle cx="73" cy="29" r="1" fill="#fff"/>
    <path d="M82,33 q4,1 8,-2" stroke="#2a4a6a" stroke-width="2" fill="none" stroke-linecap="round"/>
    <path d="M36,40 C44,32 54,28 62,27" stroke="#a8c8e8" stroke-width="3" fill="none" stroke-linecap="round" opacity=".8"/>`;
  W.KAISER = `<path d="M14,98 Q16,70 50,68 Q84,70 86,98Z" fill="#8a2a8a"/><path d="M30,70 Q52,78 70,98 H58 Q46,80 26,74Z" fill="#f6efe0"/><path d="M30,70 Q52,78 70,98" stroke="#f0b429" stroke-width="3" fill="none"/>
    <circle cx="50" cy="66" r="5" fill="url(#gGold)"/>
    <circle cx="50" cy="44" r="22" fill="#f6c9a6"/>
    <path d="M28,40 C28,24 72,24 72,40 C66,32 58,30 50,30 C42,30 34,32 28,40Z" fill="#6a4a2a"/>
    <path d="M${f1(50 + Math.cos(rad(172)) * 23)},${f1(44 + Math.sin(rad(172)) * 23)} A23,23 0 0 1 ${f1(50 + Math.cos(rad(256)) * 23)},${f1(44 + Math.sin(rad(256)) * 23)} M${f1(50 + Math.cos(rad(8)) * 23)},${f1(44 + Math.sin(rad(8)) * 23)} A23,23 0 0 0 ${f1(50 + Math.cos(rad(284)) * 23)},${f1(44 + Math.sin(rad(284)) * 23)}" stroke="#2f6b3a" stroke-width="2.5" fill="none"/>
    ${[0, 1, 2, 3, 4, 5].flatMap(i => [[172 + i * 15, 1], [8 - i * 15, -1]]).map(([a, s], k) => { const r = 23 + (k % 4 < 2 ? 2.5 : -1.5), x = 50 + Math.cos(rad(a)) * r, y = 44 + Math.sin(rad(a)) * r; return `<ellipse cx="${f1(x)}" cy="${f1(y)}" rx="6.5" ry="3" fill="${k % 4 < 2 ? '#4f9a4a' : '#7cc15e'}" transform="rotate(${f1(a + 90 * s)} ${f1(x)} ${f1(y)})"/>`; }).join('')}
    <circle cx="50" cy="20" r="3" fill="#e2433b"/>
    <circle cx="42" cy="44" r="3" fill="#2a1c10"/><circle cx="58" cy="44" r="3" fill="#2a1c10"/>
    <path d="M47,48 q3,4 6,0" stroke="#c88a6a" stroke-width="2" fill="none"/>
    <path d="M42,55 q8,6 16,0" stroke="#7a2e1e" stroke-width="2.5" fill="none" stroke-linecap="round"/>
    <circle cx="34" cy="52" r="4.5" fill="#f28b82" opacity=".5"/><circle cx="66" cy="52" r="4.5" fill="#f28b82" opacity=".5"/>`;
  W.WIKINGER = viking();
  W.KREBS = `${sh(50,88,34,4)}
    ${[-1, 1].map(s => [0, 1, 2].map(i => `<path d="M${50 + s * 20},${62 + i * 6} q${s * 14},${2 + i * 3} ${s * 22},${12 + i * 3}" stroke="#c0302a" stroke-width="4.5" fill="none" stroke-linecap="round"/>`).join('')).join('')}
    <path d="M30,56 C24,46 20,38 20,30" stroke="#d8392b" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M70,56 C76,46 80,38 80,30" stroke="#d8392b" stroke-width="7" fill="none" stroke-linecap="round"/>
    <path d="M20,30 C8,28 6,14 16,10 C16,18 20,22 26,22 C30,14 26,8 22,6 C32,6 34,24 20,30Z" fill="#e2433b"/>
    <path d="M80,30 C92,28 94,14 84,10 C84,18 80,22 74,22 C70,14 74,8 78,6 C68,6 66,24 80,30Z" fill="#e2433b"/>
    <ellipse cx="50" cy="64" rx="26" ry="18" fill="#e2433b"/><path d="M28,70 C38,80 62,80 72,70 C62,76 38,76 28,70Z" fill="#a82a24" opacity=".6"/>
    <path d="M42,48 V38 M58,48 V38" stroke="#c0302a" stroke-width="3.5"/>
    <circle cx="42" cy="36" r="5" fill="#fff"/><circle cx="58" cy="36" r="5" fill="#fff"/><circle cx="43" cy="37" r="2.6" fill="#1a1a1a"/><circle cx="57" cy="37" r="2.6" fill="#1a1a1a"/>
    <path d="M42,66 q8,6 16,0" stroke="#6a1a1a" stroke-width="2.5" fill="none" stroke-linecap="round"/>
    <ellipse cx="40" cy="56" rx="7" ry="3.5" fill="#fff" opacity=".35"/>`;
  W.SCHNECKE = `${sh(50,86,40,4)}
    <path d="M8,84 C8,72 18,70 26,70 H70 C80,70 90,74 92,84Z" fill="#a8d478"/>
    <path d="M16,72 C12,60 12,48 18,40" stroke="#a8d478" stroke-width="9" fill="none" stroke-linecap="round"/>
    <path d="M18,40 L12,22 M20,40 L26,24" stroke="#8ac05a" stroke-width="3.5" stroke-linecap="round"/><circle cx="12" cy="21" r="3.6" fill="#2a3a1a"/><circle cx="26" cy="23" r="3.6" fill="#2a3a1a"/>
    <circle cx="15" cy="48" r="2.4" fill="#1a1a1a"/><path d="M12,56 q4,3 8,0" stroke="#4a6a2a" stroke-width="2" fill="none" stroke-linecap="round"/>
    <circle cx="58" cy="50" r="27" fill="#d8823a"/><path d="M80,40 C88,56 80,74 62,77 C76,70 82,56 80,40Z" fill="#a8582a" opacity=".6"/>
    <path d="M58,50 m0,0 c4,0 6,4 4,7 c-3,4 -10,3 -11,-3 c-2,-8 7,-13 14,-10 c9,4 9,17 1,22 c-10,6 -24,0 -24,-13 c0,-14 14,-23 27,-18" stroke="#8a4a1a" stroke-width="4" fill="none" stroke-linecap="round"/>
    <path d="M40,34 C46,28 54,26 60,26" stroke="#f6b878" stroke-width="4" fill="none" stroke-linecap="round" opacity=".8"/>`;
  W.FLUGZEUG = `<path d="M44,48 L28,22 H38 L62,48Z" fill="#2f5fb3"/>
    <path d="M8,52 C8,44 16,42 26,42 H78 C88,42 96,46 96,52 C96,58 88,62 78,62 H26 C16,62 8,60 8,52Z" fill="#f6f4ee" stroke="#a8b4c0" stroke-width="2.5"/>
    <path d="M14,44 L6,22 H16 L28,42Z" fill="#e2433b"/><path d="M10,52 L4,44 L12,46Z" fill="#e2433b" opacity="0"/>
    <path d="M78,44 C86,44 92,47 94,51 H80Z" fill="#7fc3e8"/>
    ${[32, 42, 52, 62, 70].map(x => `<circle cx="${x}" cy="50" r="3" fill="#7fc3e8"/>`).join('')}
    <path d="M10,56 H94" stroke="#2f5fb3" stroke-width="3"/>
    <path d="M42,56 L26,84 H38 L62,56Z" fill="#2f5fb3"/><path d="M40,60 L30,78" stroke="#7fb0ff" stroke-width="2" opacity=".6"/>`;
  W.PFUETZE = `${[[22, 10], [48, 4], [74, 12], [36, 30], [64, 28]].map(([x, y]) => `<path d="M${x},${y} q-5,9 0,12 q5,-3 0,-12z" fill="#5ab0f0" stroke="#2f7ac0" stroke-width="1.5"/>`).join('')}
    <path d="M8,70 C8,58 26,56 40,58 C52,54 70,54 82,58 C94,62 96,74 86,80 C74,88 50,86 34,86 C18,86 8,80 8,70Z" fill="#5ab0f0"/>
    <path d="M14,70 C14,64 26,62 38,64" stroke="#bfe4fb" stroke-width="3.5" fill="none" stroke-linecap="round"/>
    <ellipse cx="54" cy="72" rx="16" ry="5" fill="none" stroke="#2f7ac0" stroke-width="2.5"/><ellipse cx="54" cy="72" rx="7" ry="2.2" fill="none" stroke="#2f7ac0" stroke-width="2"/>
    <path d="M42,62 l-4,-7 M54,60 v-8 M66,62 l4,-7" stroke="#5ab0f0" stroke-width="3" stroke-linecap="round"/>`;
  const snowman = (o = {}) => `${o.noShadow ? '' : sh(50,93,30,4)}
    <path d="M30,54 L12,40 M14,42 l-6,-2 M14,42 l-2,-6 M70,54 L88,40 M86,42 l6,-2 M86,42 l2,-6" stroke="#6b3f20" stroke-width="3.5" stroke-linecap="round"/>
    <circle cx="50" cy="74" r="20" fill="url(#g4Snow)" stroke="#8ab0d4" stroke-width="2.5"/>
    <circle cx="50" cy="48" r="14" fill="url(#g4Snow)" stroke="#8ab0d4" stroke-width="2.5"/>
    <circle cx="50" cy="28" r="11" fill="url(#g4Snow)" stroke="#8ab0d4" stroke-width="2.5"/>
    <path d="M38,37 Q50,42 62,37 L62,41 Q50,46 38,41Z" fill="#e2433b"/><path d="M56,40 l4,12 l5,-2 l-3,-11z" fill="#c4372b"/>
    <path d="M40,20 H60 M43,20 V6 H57 V20" fill="#2a2a30" stroke="#2a2a30" stroke-width="3" stroke-linejoin="round"/><rect x="43" y="6" width="14" height="14" fill="#2a2a30"/><rect x="43" y="15" width="14" height="3" fill="#e2433b"/>
    <circle cx="46" cy="26" r="1.8" fill="#1a1a1a"/><circle cx="54" cy="26" r="1.8" fill="#1a1a1a"/>
    <path d="M50,29 L62,31 L50,32Z" fill="#f08a2a"/>
    <path d="M45,33 q5,3 10,0" stroke="#1a1a1a" stroke-width="1.6" fill="none" stroke-linecap="round"/>
    <circle cx="50" cy="50" r="2" fill="#2a2a30"/><circle cx="50" cy="57" r="2" fill="#2a2a30"/><circle cx="50" cy="70" r="2.2" fill="#2a2a30"/>`;
  W.SCHNEEMANN = snowman();
  W.EISBAER = `<path d="M4,84 C10,76 30,74 50,76 C70,74 90,76 96,84 C80,92 20,92 4,84Z" fill="#bfe4fb" stroke="#7aaad0" stroke-width="2"/>
    <path d="M26,62 L24,80 H34 L36,64Z M66,62 L68,80 H78 L76,62Z M42,64 L42,80 H50 L50,64Z M76,58 L84,78 H92 L86,56Z" fill="#eeeae0" stroke="#a8b4c0" stroke-width="2"/>
    <path d="M18,48 C20,36 36,32 56,34 C74,34 90,40 90,54 C90,64 80,68 66,68 H34 C22,68 16,60 18,48Z" fill="#f8f5ec" stroke="#a8b4c0" stroke-width="2.5"/>
    <circle cx="20" cy="31" r="4.5" fill="#f8f5ec" stroke="#a8b4c0" stroke-width="2"/><circle cx="31" cy="32" r="4.5" fill="#f8f5ec" stroke="#a8b4c0" stroke-width="2"/>
    <ellipse cx="24" cy="44" rx="15" ry="12" fill="#f8f5ec" stroke="#a8b4c0" stroke-width="2.5"/>
    <ellipse cx="11" cy="49" rx="9" ry="6.5" fill="#f8f5ec" stroke="#a8b4c0" stroke-width="2.5"/><ellipse cx="18" cy="48" rx="6" ry="6" fill="#f8f5ec"/>
    <circle cx="20" cy="41" r="2.6" fill="#1a1a1a"/><ellipse cx="4.5" cy="47.5" rx="3.2" ry="2.6" fill="#1a1a1a"/><path d="M5,52 q4,3 9,1" stroke="#5a6a78" stroke-width="1.8" fill="none" stroke-linecap="round"/>
    <path d="M30,40 C44,36 60,36 72,38" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round"/>
    <path d="M40,62 C54,66 70,64 84,58" stroke="#d6dde6" stroke-width="3" fill="none" opacity=".8"/>`;
  W.KAMEL = `${sh(50,93,36,4)}
    <path d="M30,62 L26,90 M38,62 L38,90 M62,62 L62,90 M70,62 L74,90" stroke="#b8864a" stroke-width="6" stroke-linecap="round"/>
    <path d="M24,62 C22,48 28,40 34,38 C38,22 52,22 54,38 C58,24 72,24 74,40 C80,44 82,54 78,62 Z" fill="#d8a45c"/>
    <path d="M76,46 C84,44 86,36 84,26 C84,20 88,14 94,16 L96,22 C92,24 91,28 91,32 C92,44 88,54 78,58Z" fill="#d8a45c"/>
    <ellipse cx="92" cy="19" rx="6" ry="5" fill="#d8a45c"/><circle cx="92" cy="17" r="1.8" fill="#1a1a1a"/><path d="M88,13 l-1,-3" stroke="#b8864a" stroke-width="2.5" stroke-linecap="round"/>
    <path d="M24,56 C16,58 12,64 14,72" stroke="#b8864a" stroke-width="3" fill="none" stroke-linecap="round"/>
    <path d="M36,32 C40,26 46,26 50,30 M58,32 C62,28 68,28 70,32" stroke="#f0c888" stroke-width="3" fill="none" stroke-linecap="round"/>
    <path d="M30,50 H72" stroke="#e2433b" stroke-width="5"/><path d="M30,50 H72" stroke="#ffd23f" stroke-width="1.5" stroke-dasharray="3 3"/>`;
  W.SUSHI = `${sh(50,88,40,5)}
    <path d="M10,26 L90,14 M12,34 L92,24" stroke="#c89a5a" stroke-width="4" stroke-linecap="round"/>
    ${[[30, 62], [70, 62]].map(([x, y]) => `<ellipse cx="${x}" cy="${y + 12}" rx="17" ry="7" fill="#1f3a2a"/><rect x="${x - 17}" y="${y}" width="34" height="12" fill="#1f3a2a"/>
      <ellipse cx="${x}" cy="${y}" rx="17" ry="7" fill="#2a4a36"/><ellipse cx="${x}" cy="${y}" rx="14" ry="5.5" fill="#fbfaf4"/>
      <ellipse cx="${x}" cy="${y}" rx="6" ry="2.6" fill="#f28a5a"/><path d="M${x - 10},${y - 2} q2,-2 4,0 M${x + 6},${y + 2} q2,-2 4,0" stroke="#e6e2d6" stroke-width="1.2" fill="none"/>`).join('')}
    <path d="M38,48 C38,40 62,40 62,48 C62,54 38,54 38,48Z" fill="#fbfaf4" stroke="#d8d4c8" stroke-width="1.5"/>
    <path d="M36,44 C38,34 62,34 64,44 C58,40 42,40 36,44Z" fill="#f2845a"/><path d="M42,40 l4,-3 M50,38 l4,-2 M56,40 l3,-2" stroke="#fff" stroke-width="1.5" opacity=".7"/>`;
  W.HUHN = `${sh(50,92,26,4)}
    <path d="M44,78 L42,90 M56,78 L58,90 M36,91 h10 M54,91 h10" stroke="#f0a020" stroke-width="3.5" stroke-linecap="round"/>
    <path d="M70,46 C80,30 92,32 92,44 C88,40 84,42 82,48Z" fill="#a8582a"/>
    <path d="M22,50 C22,34 36,30 44,40 C52,40 70,40 80,50 C88,62 78,82 54,82 C34,82 22,70 22,50Z" fill="#e8a060"/>
    <path d="M44,56 C54,50 68,54 72,64 C62,70 50,68 44,56Z" fill="#c87a3a"/>
    <path d="M22,36 q1,-9 6,-7 q2,-7 7,-3 q5,-4 7,5 Z" fill="#e2433b"/>
    <path d="M18,44 L8,48 L18,51Z" fill="#ffc22a"/><path d="M20,52 q-2,8 3,8 q3,-2 1,-8z" fill="#e2433b"/>
    <circle cx="28" cy="40" r="3" fill="#1a1a1a"/><circle cx="27" cy="39" r="1" fill="#fff"/>
    <path d="M34,62 C40,70 52,74 64,72" stroke="#f6c890" stroke-width="3" fill="none" opacity=".7"/>`;
  W.PFERD = `${sh(50,93,36,4)}
    <path d="M30,58 L26,88 M38,60 L36,88 M64,60 L66,88 M72,58 L76,88" stroke="#8a5224" stroke-width="7" stroke-linecap="round"/>
    ${[[26, 89], [36, 89], [66, 89], [76, 89]].map(([x, y]) => `<rect x="${x - 4}" y="${y - 3}" width="8" height="5" rx="1.5" fill="#3a2a1a"/>`).join('')}
    <path d="M22,48 C12,52 8,64 12,76 C16,70 18,60 24,56Z" fill="#4a2a14"/>
    <ellipse cx="50" cy="52" rx="30" ry="15" fill="#a8642a"/>
    <path d="M68,46 C72,34 76,26 82,20 L94,30 C92,36 84,38 80,44 C78,52 74,56 68,58Z" fill="#a8642a"/>
    <path d="M80,18 C84,14 92,18 96,30 C94,34 88,34 84,30Z" fill="#a8642a"/><path d="M82,18 l1,-8 l5,7z" fill="#8a5224"/>
    <path d="M80,20 C74,26 70,34 66,44 C70,36 74,30 80,26 C76,32 74,38 72,44" stroke="#4a2a14" stroke-width="5" fill="none" stroke-linecap="round"/>
    <circle cx="86" cy="23" r="2.2" fill="#1a1a1a"/><circle cx="93" cy="31" r="1.2" fill="#3a2a1a"/>
    <path d="M30,44 C40,40 56,40 66,42" stroke="#d08a4a" stroke-width="3.5" fill="none" stroke-linecap="round" opacity=".8"/>`;
  W.GIESSKANNE = `${sun(18, 16, 8, 9)}
    <path d="M64,44 L88,22" stroke="#3f9a50" stroke-width="7" stroke-linecap="round"/><path d="M84,16 L94,26 L90,30 L80,20Z" fill="#2f8a46"/>
    ${[[88, 38], [94, 44], [84, 48], [92, 56]].map(([x, y]) => `<path d="M${x},${y} q-3,5 0,7 q3,-2 0,-7z" fill="#5ab0f0"/>`).join('')}
    <path d="M24,44 H68 L64,84 H28Z" fill="#5cb85c"/><path d="M54,44 H68 L64,84 H52Z" fill="#2f8a46" opacity=".5"/>
    <ellipse cx="46" cy="44" rx="22" ry="5" fill="#3f9a50"/><ellipse cx="46" cy="44" rx="16" ry="3" fill="#1f5a30"/>
    <path d="M24,52 C10,50 8,74 26,72" stroke="#3f9a50" stroke-width="6" fill="none" stroke-linecap="round"/>
    <path d="M30,52 C30,62 31,70 32,78" stroke="#a6e08a" stroke-width="4" fill="none" stroke-linecap="round" opacity=".8"/>`;
  W.SCHOKOLADE = `${sh(50,92,34,4)}
    <path d="M22,16 H78 V58 L72,62 L66,56 L60,62 L54,56 L48,62 L42,56 L36,62 L30,56 L22,60Z" fill="#6b3a1e"/>
    ${[0, 1, 2].map(r => [0, 1, 2, 3].map(c => `<rect x="${25 + c * 13}" y="${19 + r * 12}" width="11" height="10" rx="1.5" fill="#7e4626"/><path d="M${26 + c * 13},${20 + r * 12} h9" stroke="#a8683e" stroke-width="1.6"/>`).join('')).join('')}
    <path d="M20,56 L30,52 L36,58 L42,52 L48,58 L54,52 L60,58 L66,52 L72,58 L80,54 V90 H20Z" fill="#c4372b"/>
    <path d="M20,64 H80 V78 H20Z" fill="url(#gGold)"/><path d="M28,71 H72" stroke="#a86a0a" stroke-width="2" stroke-dasharray="4 3"/>
    <path d="M24,84 H76" stroke="#e8746a" stroke-width="2"/>`;
  W.GUMMISTIEFEL = `${sh(50,92,40,4)}
    ${[[8, 0], [48, 2]].map(([x, dy]) => `<g transform="translate(${x},${dy})"><path d="M8,12 H32 V60 C32,64 34,66 38,66 C46,66 46,74 44,84 H4 V12Z" fill="#ffc22a" stroke="#c88a12" stroke-width="2.5" stroke-linejoin="round"/>
      <rect x="2" y="8" width="32" height="8" rx="3" fill="#f0a818" stroke="#c88a12" stroke-width="2"/><path d="M3,80 H45 V86 H3Z" fill="#5a4a3a"/>
      <path d="M10,20 V58" stroke="#fff3b0" stroke-width="4" stroke-linecap="round" opacity=".8"/></g>`).join('')}`;
  W.BADEHOSE = `<path d="M14,26 H86 L90,72 C78,76 66,74 58,70 L50,50 L42,70 C34,74 22,76 10,72Z" fill="#2f9ad6" stroke="#1f6a9a" stroke-width="2.5" stroke-linejoin="round"/>
    <path d="M14,26 H86 V36 H14Z" fill="#1f6a9a"/>
    <path d="M18,40 L14,70 M24,40 L20,72 M82,40 L86,70 M76,40 L80,72" stroke="#fff" stroke-width="3.5" stroke-linecap="round"/>
    <path d="M50,36 V48" stroke="#1f6a9a" stroke-width="2"/>
    <path d="M50,32 C44,40 40,42 38,46 M50,32 C56,40 60,42 62,46" stroke="#fff" stroke-width="2.5" fill="none" stroke-linecap="round"/>
    ${[[30, 52], [64, 50], [40, 60]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3.5" fill="#ffd23f"/>`).join('')}
    ${[[10, 14], [90, 12], [94, 84]].map(([x, y]) => `<path d="M${x},${y} q-3,5 0,7 q3,-2 0,-7z" fill="#5ab0f0"/>`).join('')}`;
  W.SALZ = `${[[30, 22], [36, 12], [26, 8], [40, 4]].map(([x, y]) => `<rect x="${x}" y="${y}" width="3" height="3" fill="#fff" stroke="#a8b4c0" stroke-width="1"/>`).join('')}
    <path d="M38,28 C38,20 62,20 62,28 L64,34 H36Z" fill="url(#gSteel)" stroke="#5a6472" stroke-width="2.5" stroke-linejoin="round"/>
    ${[[44, 25], [50, 24], [56, 25], [47, 29], [53, 29]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="1.4" fill="#2a2f3a"/>`).join('')}
    <path d="M36,34 H64 L68,84 C68,88 64,90 60,90 H40 C36,90 32,88 32,84Z" fill="#e6f4fb" stroke="#7aaac8" stroke-width="2.5"/>
    <path d="M34,58 C42,54 58,54 66,58 L68,84 C68,88 64,90 60,90 H40 C36,90 32,88 32,84Z" fill="#fff" stroke="#c8d4de" stroke-width="1.5"/>
    ${[[40, 64], [48, 70], [58, 66], [44, 80], [56, 78], [62, 72]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="1.3" fill="#c8d4de"/>`).join('')}
    <path d="M40,40 V54" stroke="#fff" stroke-width="4" stroke-linecap="round"/>`;
  W.BONBON = `<path d="M30,50 L8,34 L12,50 L6,66Z" fill="#f25c78" stroke="#c03a58" stroke-width="2.5" stroke-linejoin="round"/>
    <path d="M70,50 L92,34 L88,50 L94,66Z" fill="#f25c78" stroke="#c03a58" stroke-width="2.5" stroke-linejoin="round"/>
    <circle cx="50" cy="50" r="22" fill="#ff7a96" stroke="#c03a58" stroke-width="2.5"/>
    <path d="M34,36 L46,72 M46,29 L60,71 M58,29 L68,58" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".85"/>
    <ellipse cx="40" cy="40" rx="6" ry="4" fill="#fff" opacity=".6" transform="rotate(-30 40 40)"/>
    <path d="M14,44 L24,50 M14,58 L24,52 M86,44 L76,50 M86,58 L76,52" stroke="#c03a58" stroke-width="1.8"/>`;
  W.NOTE = `<path d="M44,76 V14 H50 C52,26 74,30 76,50 C76,56 74,60 72,62 C74,50 62,38 50,36 V76Z" fill="#2a2a4a"/>
    <ellipse cx="34" cy="76" rx="15" ry="11" fill="#2a2a4a" transform="rotate(-20 34 76)"/>
    <ellipse cx="29" cy="73" rx="5" ry="3" fill="#8a8ac0" opacity=".7" transform="rotate(-20 29 73)"/>
`;
  W.FENSTER = `<rect x="12" y="12" width="76" height="76" rx="3" fill="#8a5a30"/>
    <rect x="18" y="18" width="64" height="64" fill="#9fd0f0"/>
    <path d="M18,62 C34,52 52,54 82,58 V82 H18Z" fill="#7cc15e"/><path d="M18,70 C40,64 60,66 82,72 V82 H18Z" fill="#4f9a4a"/>
    ${sun(66, 32, 7, 8)}<circle cx="32" cy="32" r="5" fill="#fff" opacity=".9"/><circle cx="38" cy="30" r="6" fill="#fff" opacity=".9"/><circle cx="44" cy="33" r="4.5" fill="#fff" opacity=".9"/>
    <path d="M30,64 V56" stroke="#6b3f20" stroke-width="3"/><circle cx="30" cy="53" r="6" fill="#3f8a3e"/>
    <path d="M50,18 V82 M18,50 H82" stroke="#8a5a30" stroke-width="5"/>
    <path d="M8,10 H30 C26,30 26,60 22,92 H8Z" fill="#e2433b"/><path d="M92,10 H70 C74,30 74,60 78,92 H92Z" fill="#e2433b"/>
    <path d="M12,14 C14,40 14,66 12,88 M88,14 C86,40 86,66 88,88" stroke="#a82a24" stroke-width="2" fill="none"/>
    <rect x="4" y="6" width="92" height="6" rx="3" fill="#6b3f20"/><rect x="8" y="88" width="84" height="6" rx="2" fill="#a26a3c"/>`;
  W.STOCK = stick();
  W.KISTE = crate();
  W.DECKE = blanket();
  W.ZAUBERSTAB = `<path d="M16,88 L56,42" stroke="#3a2a5a" stroke-width="7" stroke-linecap="round"/><path d="M16,88 L24,79" stroke="#f6efe0" stroke-width="7" stroke-linecap="round"/>
    <path d="M20,82 L52,45" stroke="#7a6aa8" stroke-width="2" stroke-linecap="round" opacity=".7"/>
    <path d="${starPath(64, 32, 22, 9.5, 5, -80)}" fill="url(#gGold)" stroke="#c88a12" stroke-width="3" stroke-linejoin="round"/>
    <path d="M58,22 l4,-7" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".8"/>
    ${[[88, 12, 6], [90, 54, 5], [34, 18, 5], [80, 70, 4]].map(([x, y, r]) => `<path d="M${x},${y - r} L${x + r * .3},${y - r * .3} L${x + r},${y} L${x + r * .3},${y + r * .3} L${x},${y + r} L${x - r * .3},${y + r * .3} L${x - r},${y} L${x - r * .3},${y - r * .3}Z" fill="#ffd23f"/>`).join('')}`;
  W.HOEHLE = `${sh(50,92,44,5)}
    <path d="M50,10 L4,86 H96Z" fill="#4f86d6"/>
    <path d="M50,10 L4,86 H22 Q24,82 28,86 H40 Z" fill="#2f5fb3" opacity=".5"/>
    <path d="M50,10 L27,48 M50,10 L73,48 M50,10 L14,70 M50,10 L86,70" stroke="#ffd23f" stroke-width="4" opacity=".85"/>
    <path d="M18,62 H82 M10,76 H90" stroke="#ffd23f" stroke-width="3" opacity=".7"/>
    <path d="M4,86 q8,-5 13,0 t13,0 t13,0 t13,0 t13,0 t13,0 t13,0" fill="#2f5fb3" stroke="#2f5fb3" stroke-width="2"/>
    <path d="M50,30 L32,86 H68Z" fill="#2a1e3a"/>
    <circle cx="50" cy="72" r="14" fill="url(#gGlow)"/><rect x="46" y="68" width="8" height="12" rx="2" fill="#ffd23f" stroke="#8a5a10" stroke-width="1.5"/><path d="M47,67 h6" stroke="#8a5a10" stroke-width="2"/>
    <path d="M50,10 V2" stroke="#6b3f20" stroke-width="3"/><path d="M50,2 l12,4 -12,4z" fill="#e2433b"/>
    <ellipse cx="22" cy="86" rx="10" ry="5" fill="#f25c78"/><ellipse cx="80" cy="86" rx="10" ry="5" fill="#ffd23f"/>`;
  W.MUSCHEL = shell();
  W.AMPEL = `<path d="M50,78 V96" stroke="#5a6472" stroke-width="8"/><rect x="40" y="94" width="20" height="4" rx="2" fill="#3a3f48"/>
    <rect x="28" y="4" width="44" height="78" rx="12" fill="#3a3f48"/><rect x="32" y="8" width="8" height="70" rx="4" fill="#5a6070" opacity=".6"/>
    <circle cx="50" cy="24" r="17" fill="url(#gGlow)" opacity=".9"/>
    <circle cx="50" cy="24" r="11" fill="#ff3b2a" stroke="#ffd0c0" stroke-width="2"/><circle cx="46" cy="20" r="3.5" fill="#fff" opacity=".8"/>
    <circle cx="50" cy="44" r="10" fill="#6a5a2a"/><circle cx="50" cy="64" r="10" fill="#2a4a32"/>`;
  W.SCHNEEFLOCKE = flake(50, 50, 38, 6);
  W.SONNE2 = `${sun(66, 32, 20, 12)}
    <circle cx="60" cy="29" r="2.8" fill="#8a5a10"/><circle cx="72" cy="29" r="2.8" fill="#8a5a10"/><path d="M59,37 q7,6 14,0" stroke="#8a5a10" stroke-width="2.5" fill="none" stroke-linecap="round"/>
    <path d="M0,86 C30,80 70,80 100,86 V100 H0Z" fill="#f4dca0"/>
    <circle cx="28" cy="70" r="20" fill="#fff"/>
    <path d="M28,50 C20,58 20,82 28,90 C22,80 22,60 28,50Z M8,70 C16,62 40,62 48,70 C40,66 16,66 8,70Z" fill="#fff"/>
    <path d="M28,50 A20,20 0 0 0 9,64 Q20,62 28,70Z" fill="#e2433b"/><path d="M28,50 A20,20 0 0 1 47,64 Q36,62 28,70Z" fill="#ffd23f"/>
    <path d="M9,64 A20,20 0 0 0 20,88 Q22,76 28,70Z" fill="#2f8ad6"/><path d="M47,64 A20,20 0 0 1 36,88 Q34,76 28,70Z" fill="#5cb85c"/>
    <circle cx="28" cy="70" r="20" fill="none" stroke="#a8b4c0" stroke-width="2"/><circle cx="28" cy="70" r="4" fill="#fff"/>
    <ellipse cx="20" cy="58" rx="5" ry="3" fill="#fff" opacity=".7" transform="rotate(-30 20 58)"/>`;
  W.WINTER = `<path d="M0,80 C24,72 60,72 100,78 V100 H0Z" fill="#fbfdff" stroke="#9cc4e4" stroke-width="2.5"/>
    <rect x="62" y="72" width="8" height="12" fill="#6b3f20"/>
    <path d="M66,14 L42,74 H90Z" fill="#2f6b4a"/><path d="M66,14 L42,74 H66Z" fill="#3f8a5a"/>
    <path d="M66,14 L56,38 C60,42 64,36 66,40 C68,36 72,42 76,38Z" fill="#fff" stroke="#9cc4e4" stroke-width="1.5"/>
    <path d="M51,52 C56,56 60,50 64,54 C68,50 72,56 76,52 L81,54 C76,58 72,52 66,58 C60,52 56,58 49,56Z" fill="#fff" stroke="#9cc4e4" stroke-width="1.5"/>
    <path d="M44,70 C50,74 56,68 62,72 C68,68 76,74 84,70 L89,74 H43Z" fill="#fff" stroke="#9cc4e4" stroke-width="1.5"/>
    ${flake(24, 28, 18, 4)}
    ${[[10, 60], [40, 10], [92, 22], [30, 64], [92, 54]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2.6" fill="#fff" stroke="#9cc4e4" stroke-width="1.2"/>`).join('')}`;
  W.JA = `<path d="M18,54 L40,76 L84,26" stroke="#1f6a30" stroke-width="18" fill="none" stroke-linecap="round" stroke-linejoin="round" transform="translate(2,3)" opacity=".35"/>
    <path d="M18,54 L40,76 L84,26" stroke="#3fae4f" stroke-width="16" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M20,52 L40,72 L80,26" stroke="#9be08a" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round" opacity=".7"/>`;
  W.NEIN = `<path d="M24,24 L76,76 M76,24 L24,76" stroke="#8a1c18" stroke-width="18" stroke-linecap="round" transform="translate(2,3)" opacity=".35"/>
    <path d="M24,24 L76,76 M76,24 L24,76" stroke="#e2433b" stroke-width="16" stroke-linecap="round"/>
    <path d="M26,24 L74,72 M74,26 L28,72" stroke="#ff9a8a" stroke-width="4" stroke-linecap="round" opacity=".6"/>`;
  W.MUENZE = coin();
  Object.keys(W).forEach(k => { if (!I[k]) I[k] = BOX + W[k]; });

  /* =========================================================
     3. Bildergeschichten (A.story)
     ========================================================= */
  const beach = () => `<rect x="0" y="0" width="100" height="100" fill="url(#g4Sea)"/>
    <path d="M0,22 q10,-3 20,0 t20,0 t20,0 t20,0 t20,0" stroke="#d8f0fa" stroke-width="2" fill="none" opacity=".8"/>
    <path d="M0,56 C20,50 40,54 60,52 C76,50 90,54 100,52 V100 H0Z" fill="url(#g4Sand)"/>
    <path d="M0,57 C20,51 40,55 60,53 C76,51 90,55 100,53" stroke="#fff" stroke-width="2.5" fill="none" opacity=".7"/>`;
  const garden = () => `<rect x="0" y="0" width="100" height="100" fill="url(#g4Sky)"/>${sun(16, 16, 7, 9)}
    <rect x="0" y="64" width="100" height="36" fill="url(#g4Soil)"/><path d="M0,64 C20,61 40,66 60,63 C76,61 90,65 100,63 V67 H0Z" fill="#7a4a28"/>
    ${[[12, 80], [30, 92], [80, 78], [88, 94], [66, 90], [20, 70]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="2.5" ry="1.6" fill="#4a2e18" opacity=".7"/>`).join('')}`;
  const snowland = (sunBig) => `<rect x="0" y="0" width="100" height="100" fill="url(#g4Sky)"/>
    ${sunBig ? sun(82, 18, 11, 12) : [[14, 12], [36, 22], [62, 8], [88, 20], [76, 40], [24, 40]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2" fill="#fff"/>`).join('')}
    <path d="M0,64 C24,58 60,60 100,62 V100 H0Z" fill="#fbfdff"/><path d="M0,64 C24,58 60,60 100,62" stroke="#9cc4e4" stroke-width="2" fill="none"/>
    <path d="M10,84 q20,-4 40,0 M60,92 q16,-3 30,0" stroke="#cfe2f2" stroke-width="2.5" fill="none" stroke-linecap="round"/>`;
  const child = () => `
    <path d="M34,68 L24,88 M34,68 L42,88" stroke="#3a4a7a" stroke-width="6" stroke-linecap="round"/>
    <ellipse cx="22" cy="89" rx="5" ry="2.6" fill="#5a3a22"/><ellipse cx="44" cy="89" rx="5" ry="2.6" fill="#5a3a22"/>
    <path d="M34,68 L42,50" stroke="#e2604a" stroke-width="13" stroke-linecap="round"/>
    <path d="M42,52 L53,60" stroke="#e2604a" stroke-width="5.5" stroke-linecap="round"/><circle cx="54" cy="60" r="3.4" fill="#3f6fc6"/>
    <path d="M38,47 Q44,50 49,45" stroke="#ffd23f" stroke-width="4" fill="none" stroke-linecap="round"/>
    <circle cx="47" cy="39" r="7" fill="#f6c9a6"/><path d="M40,38 a7.5,7.5 0 0 1 15,-1 z" fill="#3f6fc6"/><circle cx="46" cy="29.5" r="2.8" fill="#fff"/>
    <circle cx="50" cy="40" r="1.3" fill="#1a1a1a"/><path d="M49,43 q2,1.5 4,0" stroke="#7a2e1e" stroke-width="1.3" fill="none"/><circle cx="46" cy="42" r="1.8" fill="#f28b82" opacity=".6"/>`;
  const sprout = (h, leaf) => `<path d="M50,64 V${64 - h}" stroke="#3f8a3e" stroke-width="3.5" stroke-linecap="round"/>
    <path d="M50,${64 - h * .45} C${50 - leaf * 1.4},${64 - h * .45 - leaf * .6} ${50 - leaf * 1.8},${64 - h * .45 + leaf * .2} ${50 - leaf * 2},${64 - h * .45 - leaf * .2} C${50 - leaf * 1.6},${64 - h * .45 + leaf * .6} ${50 - leaf * .6},${64 - h * .45 + leaf * .5} 50,${64 - h * .45}Z" fill="#5cb85c"/>
    <path d="M50,${64 - h * .62} C${50 + leaf * 1.4},${64 - h * .62 - leaf * .6} ${50 + leaf * 1.8},${64 - h * .62 + leaf * .2} ${50 + leaf * 2},${64 - h * .62 - leaf * .2} C${50 + leaf * 1.6},${64 - h * .62 + leaf * .6} ${50 + leaf * .6},${64 - h * .62 + leaf * .5} 50,${64 - h * .62}Z" fill="#6cc46a"/>`;
  const roots = (deep = 1) => `<path d="M50,63 V${70 + 6 * deep} M50,${70 + 6 * deep} q-6,4 -${8 + 4 * deep},${8 + 3 * deep} M50,${70 + 6 * deep} q1,6 0,${8 + 4 * deep} M50,${70 + 6 * deep} q6,3 ${8 + 4 * deep},${7 + 3 * deep} M50,72 q-4,2 -7,6 M50,74 q4,2 6,6" stroke="#ecdcbc" stroke-width="2.2" fill="none" stroke-linecap="round"/>`;
  const seed = (x = 50, y = 80) => `<ellipse cx="${x}" cy="${y}" rx="8" ry="5.5" fill="#c08a4a" stroke="#6b4420" stroke-width="2" transform="rotate(-20 ${x} ${y})"/><ellipse cx="${x - 2}" cy="${y - 2}" rx="3" ry="1.5" fill="#f0d0a0" transform="rotate(-20 ${x} ${y})"/>`;
  const puddle = (rx, ry, x = 50, y = 84) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="#7cc0ee" stroke="#4f9ad6" stroke-width="2"/><ellipse cx="${x - rx * .3}" cy="${y - ry * .3}" rx="${rx * .35}" ry="${ry * .25}" fill="#d8f0fc" opacity=".8"/>`;
  const hat = (x, y, r = 0) => `<g transform="translate(${x},${y}) rotate(${r})"><rect x="-7" y="-14" width="14" height="14" fill="#2a2a30"/><rect x="-11" y="-1.5" width="22" height="3.5" rx="1.5" fill="#2a2a30"/><rect x="-7" y="-5" width="14" height="3" fill="#e2433b"/></g>`;
  const carrot = (x, y, r = 0) => `<g transform="translate(${x},${y}) rotate(${r})"><path d="M0,-2.5 L14,0 L0,2.5Z" fill="#f08a2a" stroke="#c8601a" stroke-width="1"/><path d="M0,0 l-4,-3 M0,0 l-4,3" stroke="#3f8a3e" stroke-width="1.6" stroke-linecap="round"/></g>`;
  const zz = (x, y) => `<text x="${x}" y="${y}" font-family="Andika, sans-serif" font-size="13" font-weight="700" fill="#2f5fb3">Z</text><text x="${x + 10}" y="${y - 9}" font-family="Andika, sans-serif" font-size="10" font-weight="700" fill="#2f5fb3">z</text><text x="${x + 17}" y="${y - 16}" font-family="Andika, sans-serif" font-size="8" font-weight="700" fill="#2f5fb3">z</text>`;
  const puff = (x, y, s = 1) => `<g transform="translate(${x},${y}) scale(${s})" opacity=".85"><circle cx="0" cy="0" r="5" fill="#9a9aa8"/><circle cx="5" cy="-2" r="4" fill="#a8a8b6"/><circle cx="-4" cy="2" r="3.5" fill="#8a8a98"/></g>`;
  const sandCastle = (x, y) => `<g transform="translate(${x},${y})">
    <rect x="-16" y="-22" width="32" height="22" fill="#e8c27a"/><rect x="-22" y="-36" width="12" height="36" fill="#f0cf8a"/><rect x="10" y="-36" width="12" height="36" fill="#dcb46a"/>
    <rect x="-7" y="-44" width="14" height="22" fill="#f0cf8a"/>
    ${[-22, -16, 10, 16].map(px => `<rect x="${px}" y="-40" width="6" height="5" fill="${px < 0 ? '#f0cf8a' : '#dcb46a'}"/>`).join('')}<rect x="-7" y="-48" width="5" height="5" fill="#f0cf8a"/><rect x="2" y="-48" width="5" height="5" fill="#f0cf8a"/>
    <path d="M-5,0 v-9 a5,5 0 0 1 10,0 v9z" fill="#a8823a"/>
    <path d="M0,-48 v-12" stroke="#6b3f20" stroke-width="1.6"/><path d="M0,-60 l9,3 -9,3z" fill="#e2433b"/>
    ${miniShell(-16, -14, '#f49ab0', .12)}${miniShell(16, -12, '#7fc3e8', .12)}${miniShell(0, -30, '#ffd23f', .12)}${miniShell(-16, -40, '#b07ad8', .1)}</g>`;

  const STORY = {
    kunibert: [
      () => `${beach()}${octo({ x: 50, y: 62, s: .82, pose: 'up', eyes: 'wide', mouth: 'wobble' })}
        ${miniShell(18, 24, '#f49ab0', .18, -30)}${miniShell(38, 10, '#ffd23f', .18, 20)}${miniShell(62, 10, '#7fc3e8', .18, -15)}${miniShell(82, 24, '#5cb85c', .18, 30)}
        <path d="M22,16 Q30,4 36,6 M44,4 Q50,0 56,4 M66,6 Q74,6 80,16" stroke="#fff" stroke-width="2.5" fill="none" stroke-dasharray="3 3" stroke-linecap="round"/>
        <path d="M70,46 q4,6 0,8 q-4,-2 0,-8z M30,44 q4,6 0,8 q-4,-2 0,-8z" fill="#7fd0ff" stroke="#2f7ac0" stroke-width="1"/>
        <path d="M8,48 l-5,-3 M8,56 h-6 M92,48 l5,-3 M92,56 h6" stroke="#fff" stroke-width="2.5" stroke-linecap="round"/>`,
      () => `${beach()}${octo({ x: 48, y: 62, s: .82, pose: 'droop', eyes: 'half', mouth: 'yawn' })}
        ${puff(62, 72, .55)}${puff(72, 64, .75)}${puff(84, 54, 1)}
        ${miniShell(16, 84, '#f49ab0', .16, 70)}${miniShell(84, 86, '#ffd23f', .16, -60)}${miniShell(26, 28, '#7fc3e8', .16, 140)}`,
      () => `${beach()}${octo({ x: 48, y: 76, s: .82, pose: 'flat', eyes: 'closed', mouth: 'sleep' })}${zz(66, 52)}
        ${miniShell(12, 94, '#f49ab0', .14, 20)}${miniShell(88, 94, '#ffd23f', .14, -20)}${miniShell(80, 64, '#7fc3e8', .13, 10)}${miniShell(18, 64, '#5cb85c', .13, -10)}`,
      () => `${beach()}<g transform="translate(74,92) scale(1.05) translate(-74,-92)">${sandCastle(74, 92)}</g>${octo({ x: 30, y: 66, s: .7, pose: 'build', eyes: 'open', mouth: 'smile' })}
        ${miniShell(69, 49, '#f25c78', .13)}
        ${[[50, 18], [88, 22], [14, 30]].map(([x, y]) => `<path d="M${x},${y - 5} L${x + 1.5},${y - 1.5} L${x + 5},${y} L${x + 1.5},${y + 1.5} L${x},${y + 5} L${x - 1.5},${y + 1.5} L${x - 5},${y} L${x - 1.5},${y - 1.5}Z" fill="#ffe27a"/>`).join('')}`
    ],
    blume: [
      () => `${garden()}${seed()}<path d="M44,64 q6,-4 12,0" stroke="#5e3c22" stroke-width="3" fill="none"/>
        ${[[40, 44], [50, 38], [60, 46]].map(([x, y]) => `<path d="M${x},${y} q-3,5 0,7 q3,-2 0,-7z" fill="#5ab0f0"/>`).join('')}`,
      () => `${garden()}${roots(.3)}${seed(50, 80)}${sprout(14, 5)}`,
      () => `${garden()}${roots()}${sprout(36, 8)}
        <path d="M50,28 C42,20 46,10 50,6 C54,10 58,20 50,28Z" fill="#f25c78"/><path d="M50,28 C44,26 42,20 44,16 C46,22 48,24 50,28 C52,24 54,22 56,16 C58,20 56,26 50,28Z" fill="#4f9a4a"/>`,
      () => `${garden()}${roots()}${sprout(36, 9)}
        ${Array.from({ length: 6 }, (_, i) => { const a = i / 6 * Math.PI * 2; return `<ellipse cx="${f1(50 + Math.cos(a) * 11)}" cy="${f1(22 + Math.sin(a) * 11)}" rx="8.5" ry="8.5" fill="#f25c78"/>`; }).join('')}
        <circle cx="50" cy="22" r="7.5" fill="#ffd23f"/><circle cx="48" cy="20" r="2.5" fill="#fff6c8"/>
        <g transform="translate(78,40)"><ellipse cx="0" cy="0" rx="6" ry="4.5" fill="#ffd23f"/><path d="M-2,-4 v8 M2,-4 v8" stroke="#2a2a30" stroke-width="2"/><ellipse cx="-2" cy="-6" rx="4" ry="3" fill="#fff" opacity=".85"/><ellipse cx="3" cy="-6" rx="4" ry="3" fill="#fff" opacity=".85"/></g>`
    ],
    schneemann: [
      () => `${snowland(false)}<path d="M4,88 C20,84 40,86 56,86" stroke="#bcd6ec" stroke-width="7" fill="none" stroke-linecap="round"/>
        <circle cx="68" cy="72" r="15" fill="url(#g4Snow)" stroke="#8ab0d4" stroke-width="2.5"/>${child()}
        <path d="M80,64 q6,4 4,10 M84,58 q8,6 6,14" stroke="#4f86d6" stroke-width="2" fill="none" stroke-linecap="round" opacity=".7"/>`,
      () => `${snowland(false)}<g transform="translate(50,90) scale(.86) translate(-50,-93)">${snowman({ noShadow: true })}</g>`,
      () => `${snowland(true)}${puddle(26, 6, 50, 88)}
        <path d="M28,88 C26,72 36,64 50,64 C64,64 74,72 72,88Z" fill="url(#g4Snow)" stroke="#8ab0d4" stroke-width="2.5"/>
        <path d="M38,66 C36,56 42,50 50,50 C58,50 64,56 62,66Z" fill="url(#g4Snow)" stroke="#8ab0d4" stroke-width="2.5"/>
        <ellipse cx="53" cy="44" rx="10" ry="9" fill="url(#g4Snow)" stroke="#8ab0d4" stroke-width="2.5"/>
        ${hat(58, 36, 24)}${carrot(54, 46, 30)}<circle cx="49" cy="42" r="1.6" fill="#1a1a1a"/><circle cx="57" cy="43" r="1.6" fill="#1a1a1a"/>
        <path d="M48,50 q4,-2 7,0" stroke="#1a1a1a" stroke-width="1.4" fill="none"/>
        <path d="M36,60 L24,68 M64,60 L74,70" stroke="#6b3f20" stroke-width="3" stroke-linecap="round"/>
        ${[[34, 70], [66, 74], [44, 58]].map(([x, y]) => `<path d="M${x},${y} q-2.5,4 0,6 q2.5,-2 0,-6z" fill="#7cc0ee"/>`).join('')}`,
      () => `${snowland(true)}${puddle(38, 9, 50, 84)}
        <ellipse cx="50" cy="84" rx="20" ry="4" fill="none" stroke="#4f9ad6" stroke-width="1.5" opacity=".7"/>
        ${hat(62, 82, -12)}${carrot(30, 84, -10)}
        <circle cx="44" cy="88" r="2.2" fill="#2a2a30"/><circle cx="50" cy="80" r="2.2" fill="#2a2a30"/>
        <path d="M70,92 l10,-4 M74,96 l12,-4" stroke="#6b3f20" stroke-width="2.5" stroke-linecap="round"/>
        <path d="M14,78 q8,4 14,0" stroke="#e2433b" stroke-width="4" fill="none" stroke-linecap="round"/>`
    ]
  };
  A.story = (kind, step = 0) => {
    const s = STORY[kind] || STORY.blume;
    const f = s[Math.max(0, Math.min(s.length - 1, step | 0))];
    return wrap('0 0 100 100', `<g>${f()}</g>`);
  };

  /* =========================================================
     4. Gefühls-Gesichter (A.face)
     ========================================================= */
  const FACE = {
    muede: () => `<path d="M25,46 Q35,40 46,45 M54,45 Q65,40 75,46" stroke="#5a3a10" stroke-width="4.5" fill="none" stroke-linecap="round"/>
      <path d="M28,45 a7,6 0 0 0 16,0z" fill="#fff"/><path d="M56,45 a7,6 0 0 0 16,0z" fill="#fff"/>
      <path d="M32,45 a4,4 0 0 0 8,0z" fill="#3a2a10"/><path d="M60,45 a4,4 0 0 0 8,0z" fill="#3a2a10"/>
      <path d="M29,56 q7,3 14,0 M57,56 q7,3 14,0" stroke="#b8862a" stroke-width="2.2" fill="none" stroke-linecap="round" opacity=".6"/>
      <ellipse cx="52" cy="72" rx="7" ry="9" fill="#8a2a1a"/><ellipse cx="52" cy="76" rx="4.5" ry="3" fill="#e86a6a"/>
      <text x="70" y="28" font-family="Andika, sans-serif" font-size="15" font-weight="700" fill="#4f86d6">z</text><text x="80" y="17" font-family="Andika, sans-serif" font-size="11" font-weight="700" fill="#4f86d6">z</text>`,
    verlegen: () => `<path d="M28,31 q8,-5 16,-1 M56,30 q8,-4 16,1" stroke="#5a3a10" stroke-width="3.5" fill="none" stroke-linecap="round"/>
      <ellipse cx="36" cy="43" rx="7" ry="8" fill="#fff"/><ellipse cx="64" cy="43" rx="7" ry="8" fill="#fff"/>
      <circle cx="40" cy="45" r="4.2" fill="#3a2a10"/><circle cx="68" cy="45" r="4.2" fill="#3a2a10"/><circle cx="41" cy="43.5" r="1.3" fill="#fff"/><circle cx="69" cy="43.5" r="1.3" fill="#fff"/>
      <ellipse cx="24" cy="59" rx="10" ry="7" fill="#f2708a" opacity=".65"/><ellipse cx="76" cy="59" rx="10" ry="7" fill="#f2708a" opacity=".65"/>
      <path d="M18,57 l3,4 M23,56 l3,4 M28,57 l3,4 M70,57 l3,4 M75,56 l3,4 M80,57 l3,4" stroke="#d84a6a" stroke-width="1.8" stroke-linecap="round"/>
      <path d="M37,69 q4,4 8,1 q4,-3 8,1 q4,3 8,-1" stroke="#5a2a10" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`
  };
  const oldFace = A.face;
  A.face = mood => FACE[mood] ? wrap('0 0 100 100', `<circle cx="51" cy="53" r="42" fill="#000" opacity=".12"/><circle cx="50" cy="50" r="42" fill="url(#g2Face)" stroke="#c88a12" stroke-width="4"/>
      <ellipse cx="34" cy="28" rx="12" ry="7" fill="#fff" opacity=".35"/>${FACE[mood]()}`) : oldFace(mood);

  /* =========================================================
     5. Bewegungs-Bilder (A.move)
     ========================================================= */
  // wie kid() aus art2.js, aber mit optionalen Knien und Ellbogen
  const kid2 = (p) => {
    const seg = (pts, c, w) => `<path d="M${pts.map(q => q.join(',')).join(' L')}" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" fill="none"/>`;
    const L = (a, k, b) => k ? [a, k, b] : [a, b];
    return `${p.noShadow ? '' : `<ellipse cx="${p.shadow || 100}" cy="186" rx="40" ry="7" fill="#000" opacity=".18"/>`}
      ${seg(L(p.hip, p.kl, p.fl), '#b7c2cf', 15)}${seg(L(p.hip, p.kr, p.fr), '#d8dee6', 15)}
      <circle cx="${p.fl[0]}" cy="${p.fl[1]}" r="8" fill="#6b3f22"/><circle cx="${p.fr[0]}" cy="${p.fr[1]}" r="8" fill="#6b3f22"/>
      ${seg(L(p.neck, p.el, p.hl), '#b7c2cf', 12)}
      <path d="M${p.neck[0]},${p.neck[1]} L${p.hip[0]},${p.hip[1]}" stroke="url(#gBlue)" stroke-width="34" stroke-linecap="round"/>
      ${seg(L(p.neck, p.er, p.hr), '#d8dee6', 12)}
      <circle cx="${p.hl[0]}" cy="${p.hl[1]}" r="7" fill="#f6c9a6"/><circle cx="${p.hr[0]}" cy="${p.hr[1]}" r="7" fill="#f6c9a6"/>
      <circle cx="${p.head[0]}" cy="${p.head[1]}" r="22" fill="url(#gSteel)"/>
      <path d="M${p.head[0]},${p.head[1] - 20} c-10,-10 -14,-20 -6,-26 c4,8 10,12 14,18" fill="#d93a3a"/>
      <circle cx="${p.head[0] + 4}" cy="${p.head[1] + 2}" r="14" fill="#f6c9a6"/>
      <circle cx="${p.head[0] - 1}" cy="${p.head[1]}" r="2.4" fill="#2a1c10"/><circle cx="${p.head[0] + 9}" cy="${p.head[1]}" r="2.4" fill="#2a1c10"/>
      <path d="M${p.head[0]},${p.head[1] + 7} q5,5 10,0" stroke="#7a2e1e" stroke-width="2.5" fill="none" stroke-linecap="round"/>`;
  };
  const mlines = (pts, c = '#4f86d6') => pts.map(d => `<path d="${d}" stroke="${c}" stroke-width="5" fill="none" stroke-linecap="round" opacity=".7"/>`).join('');
  const waves = (y, c = '#4f9ad6') => `<path d="M0,${y} q12.5,-8 25,0 t25,0 t25,0 t25,0 t25,0 t25,0 t25,0 t25,0 V200 H0Z" fill="${c}" opacity=".78"/>
    <path d="M0,${y} q12.5,-8 25,0 t25,0 t25,0 t25,0 t25,0 t25,0 t25,0 t25,0" stroke="#d8f0fa" stroke-width="4" fill="none"/>`;
  const MOVE = {
    schwimmen: () => kid2({ head: [146, 92], neck: [124, 104], hip: [76, 116], er: [136, 58], hr: [176, 64], el: [104, 128], hl: [96, 148], kl: [48, 108], fl: [24, 96], kr: [48, 126], fr: [22, 132], noShadow: true })
      + waves(116)
      + `<path d="M126,100 L136,58 L176,64" stroke="#d8dee6" stroke-width="12" stroke-linecap="round" stroke-linejoin="round" fill="none"/><circle cx="178" cy="65" r="7" fill="#f6c9a6"/>`
      + mlines(['M146,34 C166,26 186,36 190,54', 'M184,48 l6,7 l3,-9'])
      + `${[[18, 92], [10, 104], [26, 112], [176, 92], [186, 84]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="4" fill="#bfe4fb"/>`).join('')}
        <path d="M60,170 q10,-4 20,0 M120,180 q10,-4 20,0" stroke="#d8f0fa" stroke-width="3" fill="none" stroke-linecap="round"/>`,
    rudern: () => kid2({ head: [92, 56], neck: [90, 82], hip: [92, 126], el: [112, 104], hl: [132, 100], er: [116, 96], hr: [138, 94], kl: [126, 110], fl: [146, 132], kr: [130, 106], fr: [150, 128], noShadow: true })
      + `<path d="M24,124 H176 C170,150 150,162 100,162 C50,162 30,150 24,124Z" fill="#b07440"/>
        <path d="M30,140 C60,146 140,146 170,140" stroke="#7a4a22" stroke-width="3" fill="none"/>
        <rect x="20" y="120" width="160" height="9" rx="4" fill="#6b3f20"/>
        <path d="M124,90 L186,182" stroke="#8a5a30" stroke-width="7" stroke-linecap="round"/>
        <ellipse cx="188" cy="186" rx="7" ry="15" fill="#a26a3c" transform="rotate(-34 188 186)"/>
        <circle cx="132" cy="100" r="7" fill="#f6c9a6"/><circle cx="138" cy="94" r="7" fill="#f6c9a6"/>
        <path d="M0,170 q12.5,-8 25,0 t25,0 t25,0 t25,0 t25,0 t25,0 t25,0 t25,0 V200 H0Z" fill="#4f9ad6" opacity=".8"/>
        <path d="M0,170 q12.5,-8 25,0 t25,0 t25,0 t25,0 t25,0 t25,0 t25,0 t25,0" stroke="#d8f0fa" stroke-width="4" fill="none"/>`
      + mlines(['M150,40 C170,44 182,60 180,78', 'M174,72 l6,8 l5,-9']),
    galoppieren: () => `<path d="M58,186 L150,82" stroke="#8a5a30" stroke-width="7" stroke-linecap="round"/>
        <path d="M144,92 C146,74 156,64 170,64 C180,64 188,72 190,80 C190,86 184,88 178,86 L170,84 C166,92 160,98 152,100Z" fill="#a8642a"/>
        <path d="M150,72 C146,62 152,56 160,58 C156,52 164,48 170,54" stroke="#4a2a14" stroke-width="7" fill="none" stroke-linecap="round"/>
        <path d="M164,64 l2,-12 l7,10z" fill="#8a5224"/><circle cx="174" cy="72" r="3" fill="#1a1a1a"/><circle cx="186" cy="82" r="1.6" fill="#3a2a1a"/>
        <path d="M140,90 L170,78" stroke="#e2433b" stroke-width="3" fill="none"/>`
      + kid2({ head: [100, 50], neck: [98, 76], hip: [94, 120], el: [120, 100], hl: [140, 90], er: [122, 94], hr: [144, 86], kl: [86, 152], fl: [70, 180], kr: [126, 128], fr: [120, 160], shadow: 96 })
      + mlines(['M20,80 h26', 'M12,100 h28', 'M20,120 h22'])
      + `<circle cx="60" cy="184" r="6" fill="#d8c8a8" opacity=".8"/><circle cx="48" cy="180" r="4.5" fill="#d8c8a8" opacity=".7"/><circle cx="40" cy="186" r="3.5" fill="#d8c8a8" opacity=".6"/>`
  };
  const oldMove = A.move;
  A.move = kind => MOVE[kind] ? wrap('0 0 200 200', MOVE[kind]()) : oldMove(kind);

  /* =========================================================
     6. Symbole (A.icon)
     ========================================================= */
  const icoStar = (cx, cy, R, r) => starPath(cx, cy, R, r);
  const sc = scallop(24, 40, 21, 6, -160, -20);
  Object.assign(A.icon, {
    coin: `<svg viewBox="0 0 48 48"><circle cx="24" cy="26.5" r="19" fill="#a86a0a"/><circle cx="24" cy="23.5" r="19" fill="#f0b429" stroke="#8a5a08" stroke-width="2.5"/><circle cx="24" cy="23.5" r="13" fill="none" stroke="#c88a12" stroke-width="2"/><path d="${icoStar(24, 24, 8.5, 3.6)}" fill="#c88a12"/><path d="M12 17a14 14 0 0 1 8-7" stroke="#fff6c8" stroke-width="3" fill="none" stroke-linecap="round"/></svg>`,
    hourglass: `<svg viewBox="0 0 48 48"><path d="M14 9c0 9 7 11 7 15s-7 6-7 15h20c0-9-7-11-7-15s7-6 7-15z" fill="#e6f4fb" stroke="#4a6a80" stroke-width="2"/><path d="M17 14h14c-1 3.5-4 5.5-6 7.5h-2c-2-2-5-4-6-7.5z" fill="#f0b429"/><path d="M24 22v12" stroke="#f0b429" stroke-width="1.8"/><path d="M16.5 38c1-4 4.5-6 7.5-6s6.5 2 7.5 6z" fill="#f0b429"/><rect x="9" y="4" width="30" height="6" rx="2.5" fill="#a8642a" stroke="#5a3210" stroke-width="2"/><rect x="9" y="38" width="30" height="6" rx="2.5" fill="#a8642a" stroke="#5a3210" stroke-width="2"/><path d="M17.5 12c0 4 2 6 4 8" stroke="#fff" stroke-width="2" fill="none" stroke-linecap="round"/></svg>`,
    anvil: `<svg viewBox="0 0 48 48"><path d="M2 16c6-1 8-3 12-3h29v8h-6c-3 0-5 2-5 5v4h6v7H10v-7h6v-4c0-3-2-5-6-5-4 0-6-2-8-5z" fill="#5a6472" stroke="#2a2f38" stroke-width="2.2" stroke-linejoin="round"/><path d="M15 15.5h26" stroke="#b7c2cf" stroke-width="2" stroke-linecap="round"/><path d="M36 4l1.5 4M42 6l-3 3M30 5l2 3.5" stroke="#ff9a2a" stroke-width="2.5" stroke-linecap="round"/></svg>`,
    bulb: `<svg viewBox="0 0 48 48"><path d="M3 18h4M41 18h4M8 5l3 3M40 5l-3 3M24 0v3" stroke="#f0b429" stroke-width="2.5" stroke-linecap="round"/><path d="M24 5a13 13 0 0 0-8 23.3c2 1.8 3 3.7 3 6.7h10c0-3 1-4.9 3-6.7A13 13 0 0 0 24 5z" fill="#ffd23f" stroke="#a86a0a" stroke-width="2.2"/><path d="M21 28c0-4 1-7 3-9 2 2 3 5 3 9" stroke="#e08a10" stroke-width="1.8" fill="none"/><path d="M16 15a9 9 0 0 1 5-5.5" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M19 35h10v3.5H19zM19.5 38.5h9V42h-9z" fill="#9aa4b0" stroke="#5a6472" stroke-width="1.6"/><path d="M22 45h4" stroke="#5a6472" stroke-width="2.5" stroke-linecap="round"/></svg>`,
    shell: `<svg viewBox="0 0 48 48"><path d="${sc.d}" fill="#f49ab0" stroke="#a8465e" stroke-width="2.2" stroke-linejoin="round"/><path d="${sc.ribs}" stroke="#c8607a" stroke-width="1.6" stroke-linecap="round"/><path d="M${sc.pt(-140, 15)} Q${sc.pt(-118, 19)} ${sc.pt(-98, 17)}" stroke="#fff" stroke-width="2.4" fill="none" stroke-linecap="round" opacity=".8"/><path d="M16 38h16l-2.5 7h-11z" fill="#d8708a" stroke="#a8465e" stroke-width="2" stroke-linejoin="round"/></svg>`
  });

  /* =========================================================
     7. Wikinger-Rundschilde (A.vshield) für das Memory
     ========================================================= */
  const spiral = () => { let d = ''; for (let t = 0; t <= 3.1 * Math.PI * 2; t += .2) { const r = 9 + t * 1.55; d += (d ? 'L' : 'M') + f1(50 + Math.cos(t) * r) + ',' + f1(50 + Math.sin(t) * r); } return d; };
  const VS = [
    { rim: '#8a5a30', d: () => `<rect width="100" height="100" fill="#f6efe0"/><rect width="50" height="100" fill="#d8392b"/>` },
    { rim: '#6a7484', d: () => `<rect width="100" height="100" fill="#f6efe0"/><rect width="50" height="50" fill="#2f5fb3"/><rect x="50" y="50" width="50" height="50" fill="#2f5fb3"/>` },
    { rim: '#8a5a30', d: () => `<rect width="100" height="100" fill="#3f9a50"/><path d="${spiral()}" stroke="#ffd23f" stroke-width="7" fill="none" stroke-linecap="round"/>` },
    { rim: '#6a7484', d: () => `<rect width="100" height="100" fill="#f7c22a"/><rect x="41" width="18" height="100" fill="#2a2a30"/><rect y="41" width="100" height="18" fill="#2a2a30"/>` },
    { rim: '#8a5a30', d: () => `<rect width="100" height="100" fill="#7a3fa0"/><circle cx="50" cy="50" r="31" fill="#eadcf6"/><circle cx="50" cy="50" r="24" fill="#7a3fa0"/><circle cx="50" cy="50" r="17" fill="#eadcf6"/>` },
    { rim: '#6a7484', d: () => `<rect width="100" height="100" fill="#2aa0a0"/><g transform="rotate(-40 50 50)">${[-30, -6, 18, 42, 66, 90].map(x => `<rect x="${x}" y="-20" width="11" height="140" fill="#f6efe0"/>`).join('')}</g>` },
    { rim: '#8a5a30', d: () => `<rect width="100" height="100" fill="#1f3f88"/>${Array.from({ length: 12 }, (_, i) => { const a = rad(i * 30), b = rad(i * 30 + 12), c = rad(i * 30 - 12); return `<path d="M${f1(50 + Math.cos(b) * 17)},${f1(50 + Math.sin(b) * 17)} L${f1(50 + Math.cos(a) * 35)},${f1(50 + Math.sin(a) * 35)} L${f1(50 + Math.cos(c) * 17)},${f1(50 + Math.sin(c) * 17)}Z" fill="#ffc22a"/>`; }).join('')}<circle cx="50" cy="50" r="18" fill="#f7a823"/>` },
    { rim: '#6a7484', d: () => `<rect width="100" height="100" fill="#8a2a2a"/>${[0, 120, 240].map(r => `<ellipse cx="50" cy="36" rx="9" ry="17" fill="none" stroke="#f0b429" stroke-width="5.5" transform="rotate(${r} 50 50)"/>`).join('')}<circle cx="50" cy="50" r="25" fill="none" stroke="#f0b429" stroke-width="4.5"/>` }
  ];
  A.vshield = (i = 0) => {
    const v = VS[((i | 0) % VS.length + VS.length) % VS.length];
    const rivets = Array.from({ length: 12 }, (_, k) => { const a = rad(k * 30 + 15); return `<circle cx="${f1(50 + Math.cos(a) * 41)}" cy="${f1(50 + Math.sin(a) * 41)}" r="1.8" fill="#e6eaf0"/>`; }).join('');
    return wrap('0 0 100 100', `<circle cx="52" cy="54" r="45" fill="#000" opacity=".15"/><circle cx="50" cy="50" r="45" fill="${v.rim}" stroke="${shade(v.rim, -.4)}" stroke-width="2.5"/>${rivets}
      <g clip-path="url(#g4Round)">${v.d()}<path d="M12,50 A38,38 0 0 1 50,12 L50,20 A30,30 0 0 0 20,50Z" fill="#fff" opacity=".14"/></g>
      <circle cx="50" cy="50" r="38" fill="none" stroke="${shade(v.rim, -.3)}" stroke-width="2"/>
      <circle cx="51" cy="52" r="9.5" fill="#000" opacity=".2"/><circle cx="50" cy="50" r="9" fill="url(#gGold)" stroke="#a86a0a" stroke-width="2"/><circle cx="47" cy="47" r="2.8" fill="#fff6c8" opacity=".85"/>`);
  };

  /* =========================================================
     8. Runen-Steine (A.rune)
     ========================================================= */
  const RUNES = [
    'M50,80 V20 M30,40 L50,20 L70,40',                      // Pfeil hoch
    'M50,80 V20 M50,48 L30,24 M50,48 L70,24',               // Gabel
    'M50,18 L76,50 L50,82 L24,50Z',                          // Raute
    'M26,22 L74,78 M74,22 L26,78',                           // Kreuz schräg
    'M38,80 V20 M38,22 L66,36 M38,44 L66,58',                // F
    'M64,20 L36,40 L64,60 L36,80',                           // Blitz
    'M28,24 L72,76 V24 L28,76Z',                             // Schleife
    'M38,80 V20 M38,30 L64,46 L38,62',                       // Fähnchen
    'M66,20 L32,50 L66,80',                                  // Winkel
    'M32,20 V80 M68,20 V80 M32,40 L68,60',                   // H schräg
    'M50,18 L72,40 L50,62 L28,40Z M38,52 L24,80 M62,52 L76,80', // Raute mit Beinen
    'M28,80 V20 L50,46 L72,20 V80'                           // M
  ];
  A.rune = (i = 0) => {
    const d = RUNES[((i | 0) % RUNES.length + RUNES.length) % RUNES.length];
    return wrap('0 0 100 100', `<rect x="9" y="11" width="84" height="84" rx="16" fill="#000" opacity=".15"/>
      <rect x="7" y="7" width="84" height="84" rx="16" fill="url(#g4Rune)" stroke="#9a8e78" stroke-width="3"/>
      <path d="M14,30 Q12,16 26,13" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round" opacity=".7"/>
      ${[[22, 76], [78, 24], [72, 82], [18, 50]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="1.6" fill="#a89c86"/>`).join('')}
      <path d="M80,60 l-6,6 l3,5" stroke="#b0a48e" stroke-width="1.5" fill="none"/>
      <g transform="translate(-1,-1)"><path d="${d}" stroke="#fffaf0" stroke-width="13" fill="none" stroke-linecap="round" stroke-linejoin="round" transform="translate(1.8,2)"/>
      <path d="${d}" stroke="#4a3626" stroke-width="11" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="${d}" stroke="#6e5440" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round" transform="translate(1.2,1.2)"/></g>`);
  };

  /* =========================================================
     9. Mosaik-Steine (A.mosaicTile)
     ========================================================= */
  const STONES = [
    'M9,12 L50,8 L91,11 L92,50 L89,90 L50,92 L11,89 L8,50Z',
    'M11,9 L52,11 L90,9 L91,52 L92,89 L48,91 L9,91 L10,48Z',
    'M10,10 L49,9 L92,12 L89,49 L91,91 L51,89 L8,90 L11,51Z'
  ];
  A.mosaicTile = (color = '#4f86d6', kind = 'plain') => {
    const h = [...(color + kind)].reduce((a, ch) => a + ch.charCodeAt(0), 0) % STONES.length;
    const st = STONES[h], light = lum(color) > .62;
    const pc = light ? shade(color, -.32) : shade(color, .45);
    const pat = kind === 'dot' ? `<circle cx="50" cy="50" r="17" fill="${pc}"/>`
      : kind === 'stripe' ? `<path d="M18,64 L64,18 L82,36 L36,82Z" fill="${pc}"/>`
        : kind === 'cross' ? `<path d="M41,20 H59 V41 H80 V59 H59 V80 H41 V59 H20 V41 H41Z" fill="${pc}"/>` : '';
    return wrap('0 0 100 100', `<rect width="100" height="100" fill="#d9cfbc"/><rect width="100" height="100" fill="#000" opacity=".04"/>
      <path d="${st}" fill="${shade(color, -.22)}" stroke="${shade(color, -.22)}" stroke-width="4" stroke-linejoin="round" transform="translate(1.5,2)"/>
      <path d="${st}" fill="${color}" stroke="${color}" stroke-width="4" stroke-linejoin="round"/>
      ${pat}
      <path d="M14,40 Q13,16 38,13" stroke="${shade(color, .45)}" stroke-width="4" fill="none" stroke-linecap="round" opacity=".45"/>
      <path d="M88,60 Q89,86 64,88" stroke="${shade(color, -.3)}" stroke-width="4" fill="none" stroke-linecap="round" opacity=".45"/>`);
  };
})();
