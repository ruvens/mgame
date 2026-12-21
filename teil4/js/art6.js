/* Teil 4 – Die Geister-Weihnacht: Hintergründe, Zähl-Gegenstände und Wort-Bilder.
   Gleicher Malstil wie art.js – Licht von oben links. Gruselig, aber immer gemütlich und süß.
   Wird nach art4.js (und art5.js) geladen. */
(function () {
  const A = window.ART, F = A.F, BG = A.BG, H = A.h, I = A.I;

  /* ---------- kleine Werkzeuge ---------- */
  const fx = v => (+v).toFixed(1);
  const rnd = seed => { let s = seed; return () => (s = (s * 9301 + 49297) % 233280) / 233280; };
  const snowfall = (n, seed, w = 1200, h = 640, x0 = 0, y0 = 0) => { const r = rnd(seed); let s = ''; for (let i = 0; i < n; i++) s += `<circle cx="${(x0 + r() * w) | 0}" cy="${(y0 + r() * h) | 0}" r="${fx(1.5 + r() * 3.5)}" fill="#fff" opacity="${fx(.55 + r() * .45)}"/>`; return s; };
  const starPts = (x, y, R, r = R * .45, n = 5, rot = -90) => { let d = ''; for (let i = 0; i < n * 2; i++) { const a = (rot + i * 180 / n) * Math.PI / 180, q = i % 2 ? r : R; d += (i ? 'L' : 'M') + fx(x + Math.cos(a) * q) + ',' + fx(y + Math.sin(a) * q); } return d + 'Z'; };
  const star5 = (x, y, r, c = 'url(#gGold)', extra = '') => `<path d="${starPts(x, y, r, r * .45)}" fill="${c}" ${extra}/>`;
  const sparkle = (x, y, r, c = '#fff', o = 1) => `<path d="M${x},${y - r} Q${fx(x + r * .18)},${fx(y - r * .18)} ${x + r},${y} Q${fx(x + r * .18)},${fx(y + r * .18)} ${x},${y + r} Q${fx(x - r * .18)},${fx(y + r * .18)} ${x - r},${y} Q${fx(x - r * .18)},${fx(y - r * .18)} ${x},${y - r}Z" fill="${c}" opacity="${o}"/>`;
  const twinkles = (n, seed, w, h, x0 = 0, y0 = 0) => { const r = rnd(seed); let s = ''; for (let i = 0; i < n; i++) s += sparkle((x0 + r() * w) | 0, (y0 + r() * h) | 0, +fx(4 + r() * 5), '#fff8d8', fx(.6 + r() * .4)); return s; };
  const box = vb => { const [x, y, w, h] = vb.split(' '); return `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#fff" fill-opacity="0"/>`; };
  const wrap = (vb, inner) => `<svg viewBox="${vb}" aria-hidden="true"><g filter="url(#wc)">${box(vb)}${inner}</g></svg>`;
  const sh = (cx = 50, cy = 90, rx = 30, ry = 5) => `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="#000" opacity=".13"/>`;

  /* ---------- zusätzliche Defs ---------- */
  const defs6 = `
    <linearGradient id="g6Night" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0e1638"/><stop offset=".6" stop-color="#26306a"/><stop offset="1" stop-color="#4a4f8e"/></linearGradient>
    <linearGradient id="g6Spook" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#171236"/><stop offset=".55" stop-color="#3a2c6a"/><stop offset="1" stop-color="#6c5c9c"/></linearGradient>
    <linearGradient id="g6Peak" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0f1a3c"/><stop offset=".55" stop-color="#26386c"/><stop offset="1" stop-color="#55679c"/></linearGradient>
    <linearGradient id="g6Fly" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0a1030"/><stop offset=".5" stop-color="#1c2a60"/><stop offset="1" stop-color="#3c4c88"/></linearGradient>
    <radialGradient id="g6MoonGlow" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#fffbe6" stop-opacity=".85"/><stop offset=".45" stop-color="#e8e0ff" stop-opacity=".3"/><stop offset="1" stop-color="#d8d0ff" stop-opacity="0"/></radialGradient>
    <radialGradient id="g6Moon" cx=".4" cy=".38" r=".7"><stop offset="0" stop-color="#fffef4"/><stop offset=".7" stop-color="#f8f0cc"/><stop offset="1" stop-color="#e6d8a8"/></radialGradient>
    <radialGradient id="g6Blue" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#c8ecff" stop-opacity=".8"/><stop offset=".5" stop-color="#8ad0ff" stop-opacity=".3"/><stop offset="1" stop-color="#8ad0ff" stop-opacity="0"/></radialGradient>
    <radialGradient id="g6Ember" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#ffb04a" stop-opacity=".9"/><stop offset=".6" stop-color="#e2542a" stop-opacity=".35"/><stop offset="1" stop-color="#e2542a" stop-opacity="0"/></radialGradient>
    <radialGradient id="g6Lamp" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#fff4c0" stop-opacity=".95"/><stop offset=".5" stop-color="#ffc85a" stop-opacity=".4"/><stop offset="1" stop-color="#ffc85a" stop-opacity="0"/></radialGradient>
    <linearGradient id="g6Ghost" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset=".6" stop-color="#f0ecfb"/><stop offset="1" stop-color="#c8bfe6"/></linearGradient>
    <linearGradient id="g6SpookStone" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#8a84a8"/><stop offset=".6" stop-color="#6a6488"/><stop offset="1" stop-color="#4a4466"/></linearGradient>
    <linearGradient id="g6HallWall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2a2442"/><stop offset=".7" stop-color="#4a4266"/><stop offset="1" stop-color="#5a5076"/></linearGradient>
    <linearGradient id="g6Throne" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1e1846"/><stop offset=".6" stop-color="#3e3478"/><stop offset="1" stop-color="#5a4c94"/></linearGradient>
    <linearGradient id="g6TempleIn" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#14203e"/><stop offset=".7" stop-color="#2a3a62"/><stop offset="1" stop-color="#3a4a72"/></linearGradient>
    <linearGradient id="g6Kitchen" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5a3e3a"/><stop offset=".6" stop-color="#8a6250"/><stop offset="1" stop-color="#a27458"/></linearGradient>
    <linearGradient id="g6Party" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f4d8a8"/><stop offset=".7" stop-color="#f8e4bc"/><stop offset="1" stop-color="#f0d0a0"/></linearGradient>
    <linearGradient id="g6Frost" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#eefaff"/><stop offset=".55" stop-color="#a8dcf6"/><stop offset="1" stop-color="#5a9ed6"/></linearGradient>
    <linearGradient id="g6Lilac" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset=".45" stop-color="#e4dcff"/><stop offset="1" stop-color="#a898e0"/></linearGradient>
    <linearGradient id="g6Punch" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e2543a"/><stop offset="1" stop-color="#9a2420"/></linearGradient>`;
  A.defs = A.defs.replace('</defs>', defs6 + '</defs>');

  /* =====================================================================
     BAUSTEINE
     ===================================================================== */
  // kleines, liebes Gespenst – Mitte unten bei (x,y), etwa 70 breit, 80 hoch
  const ghost = (x, y, s = 1, o = {}) => {
    const flip = o.flip ? -1 : 1, op = o.op ?? .95;
    const mouth = o.mouth === 'o' ? `<ellipse cx="2" cy="-30" rx="4" ry="5" fill="#5a3a5a"/>`
      : `<path d="M-5,-32 q7,8 14,0" stroke="#5a3a5a" stroke-width="3" fill="none" stroke-linecap="round"/>`;
    return `<g transform="translate(${x},${y}) scale(${s * flip},${s})" opacity="${op}">
      ${o.glow === false ? '' : `<circle cx="0" cy="-40" r="58" fill="url(#g6Blue)" opacity=".55"/>`}
      <path d="M-30,-4 C-34,-30 -32,-80 0,-80 C32,-80 34,-30 30,-4 Q24,4 18,-4 Q12,6 6,-4 Q0,4 -6,-4 Q-12,6 -18,-4 Q-24,4 -30,-4Z" fill="url(#g6Ghost)"/>
      <path d="M14,-74 C28,-64 32,-36 30,-4 Q24,4 18,-4 C22,-30 22,-56 14,-74Z" fill="#b8acdc" opacity=".45"/>
      <path d="M-30,-40 q-14,2 -16,-10 q10,0 16,-2z" fill="url(#g6Ghost)"/><path d="M30,-44 q14,-4 18,-16 q-12,2 -18,6z" fill="#e8e2f6"/>
      <ellipse cx="-9" cy="-50" rx="5.5" ry="7.5" fill="#2a1c3a"/><ellipse cx="11" cy="-50" rx="5.5" ry="7.5" fill="#2a1c3a"/>
      <circle cx="-7" cy="-53" r="2.2" fill="#fff"/><circle cx="13" cy="-53" r="2.2" fill="#fff"/>
      <ellipse cx="-19" cy="-38" rx="6" ry="4" fill="#f6a0c0" opacity=".7"/><ellipse cx="21" cy="-38" rx="6" ry="4" fill="#f6a0c0" opacity=".7"/>
      ${mouth}
      <path d="M-20,-68 q8,-8 18,-8" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round" opacity=".8"/></g>`;
  };
  // Kerze auf Halter, brennend oder ausgeblasen (mit Rauchkringel)
  const candle = (x, y, s = 1, lit = true, c = '#f6eedc', h = 46) => `<g transform="translate(${x},${y}) scale(${s})">
    ${lit ? `<circle cx="0" cy="${-h - 14}" r="40" fill="url(#g6Lamp)" opacity=".75"/>` : ''}
    <ellipse cx="0" cy="-2" rx="18" ry="6" fill="#b88a2a"/><path d="M-18,-2 q18,10 36,0 v4 q-18,10 -36,0z" fill="#8a5a14"/>
    <rect x="-9" y="${-h}" width="18" height="${h}" rx="3" fill="${c}"/><rect x="3" y="${-h}" width="6" height="${h}" rx="2" fill="#000" opacity=".1"/>
    <path d="M-9,${-h + 2} q4,10 2,16 q-3,0 -3,-10z" fill="${c}" stroke="#d8ccb4" stroke-width="1"/>
    <path d="M0,${-h} v-7" stroke="#3a2a1a" stroke-width="2"/>
    ${lit ? `<path d="M0,${-h - 26} q10,12 5,20 q-5,4 -10,0 q-5,-8 5,-20z" fill="#ffa83a"/><path d="M0,${-h - 18} q4,6 2,10 q-2,2 -4,0 q-2,-4 2,-10z" fill="#fff2a0"/>`
    : `<path d="M0,${-h - 8} q-8,-10 0,-18 q8,-8 0,-18 q-6,-6 -2,-14" stroke="#c8c4d8" stroke-width="3" fill="none" stroke-linecap="round" opacity=".7"/>`}</g>`;
  // Papierlaterne (rund), leuchtend oder dunkel
  const lantern = (x, y, s = 1, lit = true, c = '#e2433b', string = 0) => {
    const body = lit ? c : '#6a5a6a', rib = lit ? '#a8201c' : '#4a3e4a';
    return `<g transform="translate(${x},${y}) scale(${s})">
      ${string ? `<path d="M0,-30 V${-30 - string}" stroke="#3a2a2a" stroke-width="2"/>` : ''}
      ${lit ? `<circle cx="0" cy="0" r="62" fill="url(#g6Lamp)" opacity=".7"/>` : ''}
      <rect x="-10" y="-34" width="20" height="8" rx="2" fill="#3a2a2a"/><rect x="-10" y="26" width="20" height="8" rx="2" fill="#3a2a2a"/>
      <ellipse cx="0" cy="0" rx="30" ry="28" fill="${body}"/>
      ${lit ? `<ellipse cx="-4" cy="-2" rx="18" ry="16" fill="#ffd27a" opacity=".75"/>` : `<ellipse cx="-6" cy="-6" rx="12" ry="10" fill="#8a7a8a" opacity=".6"/>`}
      <path d="M-30,0 h60 M-27,-12 q27,-6 54,0 M-27,12 q27,6 54,0" stroke="${rib}" stroke-width="2" fill="none" opacity=".6"/>
      <path d="M0,-28 V28 M-16,-24 q-8,24 0,48 M16,-24 q8,24 0,48" stroke="${rib}" stroke-width="2" fill="none" opacity=".5"/>
      <path d="M-2,34 v14 M2,34 v12" stroke="${lit ? '#f0b429' : '#6a5a4a'}" stroke-width="3" stroke-linecap="round"/></g>`;
  };
  // Spinnennetz in einer Ecke (Ecke bei x,y; dir 1 = nach rechts unten, -1 = nach links unten)
  const cobweb = (x, y, s = 1, dir = 1, c = '#e8e4f4') => {
    let d = '';
    const ang = [0, 22, 45, 68, 90];
    ang.forEach(a => { const r = a * Math.PI / 180; d += `M0,0 L${fx(Math.cos(r) * 120)},${fx(Math.sin(r) * 120)} `; });
    [34, 64, 96].forEach(R => { for (let i = 0; i < ang.length - 1; i++) { const a0 = ang[i] * Math.PI / 180, a1 = ang[i + 1] * Math.PI / 180, am = (a0 + a1) / 2; d += `M${fx(Math.cos(a0) * R)},${fx(Math.sin(a0) * R)} Q${fx(Math.cos(am) * R * .8)},${fx(Math.sin(am) * R * .8)} ${fx(Math.cos(a1) * R)},${fx(Math.sin(a1) * R)} `; } });
    return `<g transform="translate(${x},${y}) scale(${s * dir},${s})"><path d="${d}" stroke="${c}" stroke-width="2.2" fill="none" opacity=".6"/></g>`;
  };
  // kleine, lachende Spinne an einem Faden
  const spider = (x, y, s = 1, len = 80) => `<g transform="translate(${x},${y}) scale(${s})">
    <path d="M0,${-len} V-12" stroke="#e8e4f4" stroke-width="2" opacity=".75"/>
    <path d="M-10,-2 q-16,-10 -22,0 M-10,4 q-18,-2 -22,10 M-9,9 q-12,6 -14,18 M10,-2 q16,-10 22,0 M10,4 q18,-2 22,10 M9,9 q12,6 14,18" stroke="#2a2232" stroke-width="3.5" fill="none" stroke-linecap="round"/>
    <circle cx="0" cy="4" r="15" fill="#3a3046"/><circle cx="-4" cy="-1" r="5" fill="#5a5068" opacity=".6"/>
    <circle cx="-5" cy="2" r="4.5" fill="#fff"/><circle cx="5" cy="2" r="4.5" fill="#fff"/><circle cx="-4" cy="3" r="2.2" fill="#1a1222"/><circle cx="6" cy="3" r="2.2" fill="#1a1222"/>
    <path d="M-5,10 q5,5 10,0" stroke="#fff" stroke-width="2" fill="none" stroke-linecap="round"/>
    <circle cx="-10" cy="9" r="2.5" fill="#f6a0c0" opacity=".8"/><circle cx="10" cy="9" r="2.5" fill="#f6a0c0" opacity=".8"/></g>`;
  // Adventskranz-artiger Türkranz
  const wreath = (x, y, r = 30) => {
    let leaves = '';
    for (let i = 0; i < 16; i++) { const a = i / 16 * Math.PI * 2; leaves += `<ellipse cx="${fx(Math.cos(a) * r)}" cy="${fx(Math.sin(a) * r)}" rx="${fx(r * .36)}" ry="${fx(r * .2)}" fill="${i % 2 ? '#2f7a44' : '#3f9a52'}" transform="rotate(${fx(a * 180 / Math.PI + 60)} ${fx(Math.cos(a) * r)} ${fx(Math.sin(a) * r)})"/>`; }
    const berries = [20, 95, 150, 230, 300].map(a => { const q = a * Math.PI / 180; return `<circle cx="${fx(Math.cos(q) * r * 1.05)}" cy="${fx(Math.sin(q) * r * 1.05)}" r="${fx(r * .12)}" fill="#e2433b"/>`; }).join('');
    return `<g transform="translate(${x},${y})"><circle r="${r}" fill="none" stroke="#1f5a34" stroke-width="${fx(r * .5)}"/>${leaves}${berries}
      <path d="M0,${fx(r * .8)} l${fx(-r * .5)},${fx(-r * .3)} v${fx(r * .6)}z M0,${fx(r * .8)} l${fx(r * .5)},${fx(-r * .3)} v${fx(r * .6)}z" fill="#e2433b"/>
      <path d="M0,${fx(r * .8)} l${fx(-r * .3)},${fx(r * .7)} M0,${fx(r * .8)} l${fx(r * .3)},${fx(r * .7)}" stroke="#c42a26" stroke-width="${fx(r * .18)}" stroke-linecap="round"/><circle cx="0" cy="${fx(r * .8)}" r="${fx(r * .16)}" fill="#a82024"/></g>`;
  };
  // Lichterkette: Punkte, dazwischen durchhängender Draht mit bunten Lämpchen
  const lights = (pts, sag = 40, n = 6, glow = true) => {
    const cols = ['#ff5a5a', '#ffd23f', '#6ad0ff', '#7ee07a', '#ff9ae0'];
    let wire = '', bulbs = '', k = 0;
    for (let i = 0; i < pts.length - 1; i++) {
      const [x0, y0] = pts[i], [x1, y1] = pts[i + 1], mx = (x0 + x1) / 2, my = (y0 + y1) / 2 + sag;
      wire += `M${x0},${y0} Q${mx},${my} ${x1},${y1} `;
      for (let j = 1; j < n; j++) {
        const t = j / n, u = 1 - t, bx = u * u * x0 + 2 * u * t * mx + t * t * x1, by = u * u * y0 + 2 * u * t * my + t * t * y1, c = cols[k++ % cols.length];
        bulbs += `${glow ? `<circle cx="${fx(bx)}" cy="${fx(by + 8)}" r="16" fill="${c}" opacity=".25"/>` : ''}<rect x="${fx(bx - 3)}" y="${fx(by - 1)}" width="6" height="5" fill="#3a3a3a"/><ellipse cx="${fx(bx)}" cy="${fx(by + 9)}" rx="5" ry="7.5" fill="${c}"/><circle cx="${fx(bx - 1.5)}" cy="${fx(by + 6)}" r="1.8" fill="#fff" opacity=".8"/>`;
      }
    }
    return `<path d="${wire}" stroke="#2a3a2a" stroke-width="2.5" fill="none"/>${bulbs}`;
  };
  const snowman = (x, y, s = 1) => `<g transform="translate(${x},${y}) scale(${s})">
    <ellipse cx="0" cy="2" rx="70" ry="12" fill="#000" opacity=".15"/>
    <circle cx="0" cy="-50" r="54" fill="#f4f8ff"/><circle cx="18" cy="-42" r="46" fill="#c8d8ec" opacity=".45"/>
    <circle cx="0" cy="-138" r="40" fill="#f8fbff"/><circle cx="14" cy="-132" r="32" fill="#c8d8ec" opacity=".4"/>
    <circle cx="0" cy="-206" r="30" fill="#fbfdff"/><circle cx="10" cy="-200" r="22" fill="#c8d8ec" opacity=".35"/>
    <path d="M-36,-140 L-92,-176 M-72,-164 l-6,-18 M-80,-168 l-18,2" stroke="#6b3f20" stroke-width="6" fill="none" stroke-linecap="round"/>
    <path d="M36,-140 L90,-186 M72,-170 l4,-20 M80,-178 l18,0" stroke="#6b3f20" stroke-width="6" fill="none" stroke-linecap="round"/>
    <path d="M-30,-176 Q0,-160 30,-176 L32,-164 Q0,-148 -32,-164Z" fill="#e2433b"/><path d="M14,-168 l8,40 l12,-2 l-6,-38z" fill="#c42a26"/>
    <path d="M18,-150 h12 M20,-140 h12" stroke="#ffd23f" stroke-width="3"/>
    ${[-118, -96, -64, -38].map(cy => `<circle cx="0" cy="${cy}" r="5" fill="#2a2a30"/>`).join('')}
    <circle cx="-10" cy="-212" r="4.5" fill="#1a1a22"/><circle cx="10" cy="-212" r="4.5" fill="#1a1a22"/>
    <path d="M0,-204 l26,6 l-26,4z" fill="#f08a2a"/>
    ${[-14, -7, 0, 7, 14].map((dx, i) => `<circle cx="${dx}" cy="${-190 + Math.abs(dx) * -.2 + (i === 2 ? 3 : 0)}" r="2.4" fill="#2a2a30"/>`).join('')}
    <circle cx="-18" cy="-200" r="5" fill="#f6a0c0" opacity=".6"/><circle cx="18" cy="-200" r="5" fill="#f6a0c0" opacity=".6"/>
    <rect x="-26" y="-236" width="52" height="8" rx="3" fill="#2a2a30"/><rect x="-18" y="-272" width="36" height="38" rx="3" fill="#2a2a30"/><rect x="-18" y="-246" width="36" height="7" fill="#e2433b"/>
    <path d="M10,-246 l8,-6 l4,8z" fill="#3f9a52"/><circle cx="12" cy="-244" r="3" fill="#e2433b"/></g>`;
  // geschmückter Tannenbaum – Fuß bei (x,y), Höhe ~ 300*s
  const xtree = (x, y, s = 1, o = {}) => {
    const deco = o.deco !== false, lit = o.lit !== false;
    const layers = [[-300, 70, -205], [-235, 105, -130], [-165, 140, -40]];
    let t = `<rect x="-14" y="-44" width="28" height="44" fill="#6b3f20"/>`;
    layers.slice().reverse().forEach(([top, w, bot]) => {
      t += `<path d="M0,${top} C${-w * .3},${top + 40} ${-w * .7},${bot - 30} ${-w},${bot} Q${-w * .5},${bot + 16} 0,${bot + 6} Q${w * .5},${bot + 16} ${w},${bot} C${w * .7},${bot - 30} ${w * .3},${top + 40} 0,${top}Z" fill="#1f6a3c"/>
        <path d="M0,${top} C${-w * .3},${top + 40} ${-w * .7},${bot - 30} ${-w},${bot} Q${-w * .5},${bot + 16} 0,${bot + 6} Q-6,${(top + bot) / 2} 0,${top}Z" fill="#3f9a52"/>`;
      if (o.snow) t += `<path d="M${-w},${bot} Q${-w * .5},${bot + 16} 0,${bot + 6} Q${w * .5},${bot + 16} ${w},${bot} Q${w * .5},${bot + 2} 0,${bot - 6} Q${-w * .5},${bot + 2} ${-w},${bot}Z" fill="#f4f8ff"/>`;
    });
    if (deco) {
      t += `<path d="M-52,-196 Q0,-170 56,-206 M-92,-120 Q0,-86 96,-130 M-126,-46 Q0,-4 132,-52" stroke="#ffd23f" stroke-width="5" fill="none" opacity=".9"/>`;
      const balls = [[-20, -250, '#e2433b'], [22, -232, '#4f86d6'], [-44, -180, '#ffd23f'], [36, -170, '#e2433b'], [-4, -150, '#b07ad8'], [-70, -110, '#4f86d6'], [64, -100, '#ffd23f'], [12, -96, '#e2433b'], [-100, -40, '#e2433b'], [-36, -60, '#ffd23f'], [44, -40, '#4f86d6'], [100, -36, '#b07ad8'], [-60, -10, '#7ee07a'], [80, -76, '#7ee07a']];
      t += balls.map(([bx, by, c]) => `<path d="M${bx},${by - 12} v-4" stroke="#c88a12" stroke-width="2"/><circle cx="${bx}" cy="${by}" r="10" fill="${c}"/><circle cx="${bx - 3}" cy="${by - 3}" r="3" fill="#fff" opacity=".7"/>`).join('');
      if (lit) t += [[-30, -214], [10, -190], [-56, -140], [40, -136], [-20, -112], [-110, -66], [90, -70], [0, -24], [120, -16], [-84, -84], [70, -150]].map(([lx, ly], i) => `<circle cx="${lx}" cy="${ly}" r="9" fill="#fff6c0" opacity=".35"/><circle cx="${lx}" cy="${ly}" r="3.5" fill="${['#fff6c0', '#ffd27a', '#fff'][i % 3]}"/>`).join('');
      t += `<circle cx="0" cy="-316" r="40" fill="url(#g6Lamp)"/>${star5(0, -316, 28, 'url(#gGold)', 'stroke="#c88a12" stroke-width="3" stroke-linejoin="round"')}<path d="M-8,-326 l6,-10" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".8"/>`;
    }
    return `<g transform="translate(${x},${y}) scale(${s})"><ellipse cx="0" cy="2" rx="${150}" ry="14" fill="#000" opacity=".16"/>${t}</g>`;
  };
  // Geschenk – Mitte unten bei (x,y)
  const present = (x, y, w, h, c = '#e2433b', rc = '#ffd23f') => `<g transform="translate(${x},${y})">
    <ellipse cx="4" cy="2" rx="${w * .62}" ry="6" fill="#000" opacity=".15"/>
    <rect x="${-w / 2}" y="${-h}" width="${w}" height="${h}" rx="3" fill="${c}"/><rect x="${w * .15}" y="${-h}" width="${w * .35}" height="${h}" fill="#000" opacity=".14"/>
    <rect x="${-w / 2 - 3}" y="${-h}" width="${w + 6}" height="${Math.min(14, h * .25)}" rx="3" fill="${c}"/><rect x="${-w / 2 - 3}" y="${-h}" width="${w + 6}" height="${Math.min(14, h * .25)}" rx="3" fill="#fff" opacity=".15"/>
    <rect x="-5" y="${-h}" width="10" height="${h}" fill="${rc}"/>
    <path d="M0,${-h} c-22,-20 -30,-4 -16,2 z M0,${-h} c22,-20 30,-4 16,2 z" fill="${rc}" stroke="#000" stroke-opacity=".15" stroke-width="2"/><circle cx="0" cy="${-h}" r="5" fill="${rc}"/></g>`;
  const snowPine = (x, y, s = 1) => `<g transform="translate(${x},${y}) scale(${s})">
    <rect x="-8" y="-30" width="16" height="32" fill="#5a3a22"/>
    <path d="M0,-210 L-66,-30 L66,-30Z" fill="#1f4a46"/><path d="M0,-210 L-66,-30 L0,-30Z" fill="#2c6058"/>
    <path d="M0,-210 L-48,-100 L48,-100Z" fill="#1f4a46"/><path d="M0,-210 L-48,-100 L0,-100Z" fill="#2c6058"/>
    <path d="M0,-210 L-22,-160 Q0,-150 22,-160Z M-48,-100 Q-24,-90 0,-104 Q24,-90 48,-100 L40,-118 Q20,-108 0,-120 Q-20,-108 -40,-118Z M-66,-30 Q-30,-20 0,-34 Q30,-20 66,-30 L56,-50 Q28,-40 0,-52 Q-28,-40 -56,-50Z" fill="#f4f8ff"/></g>`;
  // kahler, verdrehter Baum mit Schnee auf den Ästen
  const bareTree = (x, y, s = 1, flip = false, c = '#3a2e44') => `<g transform="translate(${x},${y}) scale(${flip ? -s : s},${s})">
    <ellipse cx="0" cy="2" rx="70" ry="10" fill="#000" opacity=".15"/>
    <path d="M-22,0 C-14,-60 -26,-120 -8,-180 C0,-210 -6,-240 -20,-270 L-8,-274 C8,-244 14,-214 8,-180 C2,-140 18,-80 24,0Z" fill="${c}"/>
    <path d="M-12,-150 C-50,-170 -80,-170 -110,-200 M-110,-200 q-10,-20 -4,-36 M-110,-200 q-24,-6 -36,4 M-60,-170 q-6,-24 6,-40
      M2,-200 C30,-230 70,-236 96,-270 M96,-270 q4,-22 20,-30 M96,-270 q-24,-8 -30,-26 M50,-228 q20,-6 32,4
      M-14,-240 C-30,-270 -24,-300 -40,-320 M-30,-290 q14,-10 26,-8 M4,-120 C40,-130 70,-120 92,-140 M70,-126 q10,-16 4,-30" stroke="${c}" stroke-width="9" fill="none" stroke-linecap="round"/>
    <path d="M-110,-200 C-80,-174 -50,-172 -14,-154" stroke="#f4f8ff" stroke-width="4" fill="none" stroke-linecap="round" opacity=".9" transform="translate(0,-5)"/>
    <path d="M2,-200 C30,-230 70,-236 96,-270" stroke="#f4f8ff" stroke-width="4" fill="none" stroke-linecap="round" opacity=".9" transform="translate(0,-5)"/>
    <path d="M4,-120 C40,-130 70,-120 92,-140" stroke="#f4f8ff" stroke-width="4" fill="none" stroke-linecap="round" opacity=".9" transform="translate(0,-5)"/></g>`;
  const moon = (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r * 2.4}" fill="url(#g6MoonGlow)"/><circle cx="${x}" cy="${y}" r="${r}" fill="url(#g6Moon)"/>
    <circle cx="${x - r * .3}" cy="${y + r * .2}" r="${r * .16}" fill="#e6d8a8" opacity=".55"/><circle cx="${x + r * .32}" cy="${y - r * .25}" r="${r * .11}" fill="#e6d8a8" opacity=".5"/><circle cx="${x + r * .2}" cy="${y + r * .45}" r="${r * .08}" fill="#e6d8a8" opacity=".5"/>`;
  // Fenster mit Bogen; lit = warmes Licht
  const archWin = (x, y, w, h, fill = '#ffd56b', frame = '#3a2a3a', bars = true) => `<g transform="translate(${x},${y})">
    <path d="M${-w / 2 - 6},0 V${-h + w / 2} a${w / 2 + 6},${w / 2 + 6} 0 0 1 ${w + 12},0 V0Z" fill="${frame}"/>
    <path d="M${-w / 2},0 V${-h + w / 2} a${w / 2},${w / 2} 0 0 1 ${w},0 V0Z" fill="${fill}"/>
    ${bars ? `<path d="M0,0 V${-h} M${-w / 2},${-h * .45} H${w / 2}" stroke="${frame}" stroke-width="4"/>` : ''}</g>`;
  const smoke = (x, y, s = 1, o = .55) => `<path d="M${x},${y} q${-14 * s},${-20 * s} 0,${-40 * s} q${14 * s},${-20 * s} 0,${-40 * s} q${-10 * s},${-14 * s} ${4 * s},${-30 * s}" stroke="#c8c4d8" stroke-width="${3 * s}" fill="none" stroke-linecap="round" opacity="${o}"/>`;

  /* =====================================================================
     HINTERGRÜNDE (viewBox 0 0 1200 675, Boden bei y≈600–640)
     ===================================================================== */

  /* ---------- 1. Maxis Burg am Weihnachtsabend ---------- */
  BG.winterburg = () => {
    const wallTop = 300;
    const sideWall = (x0, x1, flip) => `
      <rect x="${x0}" y="${wallTop}" width="${x1 - x0}" height="${520 - wallTop}" fill="#9aa0bc"/>
      <rect x="${flip ? x0 : x1 - 60}" y="${wallTop}" width="60" height="${520 - wallTop}" fill="#000" opacity=".12"/>
      ${Array.from({ length: Math.ceil((x1 - x0) / 44) }, (_, i) => `<rect x="${x0 + i * 44}" y="${wallTop - 22}" width="26" height="24" fill="#9aa0bc"/><path d="M${x0 + i * 44 - 2},${wallTop - 22} h30 v-6 q-15,-8 -30,0z" fill="#f4f8ff"/>`).join('')}
      <path d="M${x0},${wallTop + 2} H${x1}" stroke="#f4f8ff" stroke-width="8"/>
      ${Array.from({ length: 5 }, (_, r) => Array.from({ length: Math.ceil((x1 - x0) / 70) }, (_, c) => `<rect x="${x0 + c * 70 + (r % 2) * 35 - 20}" y="${wallTop + 14 + r * 42}" width="66" height="38" rx="4" fill="none" stroke="#6a7090" stroke-width="2" opacity=".35"/>`).join('')).join('')}`;
    return `
    <rect width="1200" height="675" fill="url(#g6Night)"/>
    ${H.stars(80, 1200, 300, 41)}${twinkles(8, 5, 1100, 220, 50, 20)}
    ${moon(1010, 120, 44)}
    <path d="M0,360 C200,320 380,340 600,320 S1000,310 1200,340 V520 H0Z" fill="#3c4678"/>
    ${H.castle(600, 470, .82, { wall: '#aeb4cc', dark: '#4c5274', roof: '#2a4a8a', win: '#ffd56b', flag: '#c4372b' })}
    <g transform="translate(600,470) scale(.82)">
      <path d="M-150,-150 H150 v-10 q-150,-14 -300,0z" fill="#f4f8ff"/>
      ${[[-200, -230, 70], [130, -230, 70], [-40, -300, 80]].map(([tx, ty, tw]) => `<path d="M${tx + tw / 2},${ty - tw * 1.1} L${tx + tw / 2 - tw * .32},${ty - tw * .62} q${tw * .32},10 ${tw * .64},0Z" fill="#f4f8ff"/><path d="M${tx - 10},${ty} q${tw / 2 + 10},-12 ${tw + 20},0 l-6,-8 q${-tw / 2 - 4},-10 ${-tw - 8},0z" fill="#f4f8ff"/>
        <circle cx="${tx + tw / 2}" cy="${ty + 41}" r="30" fill="url(#g6Lamp)" opacity=".7"/>`).join('')}
      ${[-100, 80].map(wx => `<circle cx="${wx + 9}" cy="-96" r="30" fill="url(#g6Lamp)" opacity=".7"/>`).join('')}
      <circle cx="0" cy="-40" r="70" fill="url(#g6Lamp)" opacity=".5"/>
      ${wreath(0, -84, 22)}
      ${lights([[-150, -150], [-40, -160], [40, -160], [150, -150]], 26, 5, true)}
    </g>
    ${sideWall(-20, 330, false)}${sideWall(870, 1220, true)}
    ${[[160, 470], [1040, 470]].map(([x, y]) => `<g transform="translate(${x},${y})"><circle cx="0" cy="-60" r="56" fill="url(#g6Lamp)" opacity=".8"/>${archWin(0, -30, 46, 84, '#ffd56b', '#3a3048')}<path d="M-30,-28 h60 v8 h-60z" fill="#f4f8ff"/></g>`).join('')}
    ${wreath(160, 404, 24)}${wreath(1040, 404, 24)}
    ${lights([[-10, 286], [170, 300], [330, 290]], 30, 5)}${lights([[870, 290], [1030, 300], [1210, 286]], 30, 5)}
    <path d="M0,500 C200,486 400,496 600,490 S1000,484 1200,496 V675 H0Z" fill="url(#g3Snow)"/>
    <path d="M0,560 C300,546 700,566 1200,552 V675 H0Z" fill="#f4f8ff"/>
    ${[[260, 600], [720, 640], [520, 590], [940, 612], [380, 650]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="60" ry="6" fill="#bcd0e6" opacity=".6"/>`).join('')}
    <path d="M560,500 C540,560 520,620 500,675 H700 C680,620 660,560 640,500Z" fill="#dfe8f4" opacity=".8"/>
    ${[[520, 640], [560, 600], [610, 560], [650, 620], [690, 660]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="6" ry="3" fill="#9ab0cc" opacity=".6"/>`).join('')}
    ${snowman(230, 610, .78)}
    ${xtree(990, 620, .62, { snow: true })}
    ${present(940, 624, 44, 36, '#e2433b', '#ffd23f')}${present(1050, 626, 38, 30, '#4f86d6', '#fff')}
    ${H.torch(380, 470)}${H.torch(820, 470)}
    ${snowfall(120, 77)}`;
  };

  /* ---------- 2. Die Geisterburg auf dem Hügel ---------- */
  const spookCastle = (x, y, s = 1) => {
    const tower = (tx, top, tw, rot, roofH, bend, wins) => `<g transform="rotate(${rot} ${tx + tw / 2} 0)">
      <rect x="${tx}" y="${top}" width="${tw}" height="${-top}" fill="url(#g6SpookStone)"/>
      ${Array.from({ length: Math.floor(-top / 34) }, (_, r) => `<path d="M${tx},${top + 30 + r * 34} h${tw}" stroke="#3a3452" stroke-width="2" opacity=".3"/>`).join('')}
      <path d="M${tx - 12},${top} Q${tx + tw / 2},${top - roofH * .5} ${tx + tw / 2 + bend},${top - roofH} Q${tx + tw / 2 + bend * .4},${top - roofH * .45} ${tx + tw + 12},${top}Z" fill="#3a2a5e"/>
      <path d="M${tx + tw / 2 + bend},${top - roofH} Q${tx + tw / 2 + bend * .4},${top - roofH * .45} ${tx + tw + 12},${top} L${tx + tw / 2 + 4},${top}Z" fill="#000" opacity=".2"/>
      <path d="M${tx - 12},${top} Q${tx + tw / 2},${top - 14} ${tx + tw + 12},${top} l-6,-12 Q${tx + tw / 2},${top - 26} ${tx - 6},${top - 12}Z" fill="#f4f8ff"/>
      <path d="M${tx + tw / 2 + bend},${top - roofH} Q${tx + tw / 2 + bend * .6},${top - roofH * .7} ${tx + tw / 2 + bend * .2},${top - roofH * .55} q${tw * .2},-4 ${tw * .32},6 Q${tx + tw / 2 + bend * .7},${top - roofH * .8} ${tx + tw / 2 + bend},${top - roofH}Z" fill="#f4f8ff"/>
      <circle cx="${tx + tw / 2 + bend}" cy="${top - roofH}" r="6" fill="#ffd23f"/>
      ${wins.map(([wy, g]) => `<circle cx="${tx + tw / 2}" cy="${wy - 18}" r="34" fill="url(#g6Lamp)" opacity=".55"/>${archWin(tx + tw / 2, wy, 26, 46, '#ffe7a0', '#2a2040', false)}${g ? ghost(tx + tw / 2, wy - 2, .3, { glow: false, op: 1, mouth: g === 2 ? 'o' : '' }) : ''}`).join('')}</g>`;
    return `<g transform="translate(${x},${y}) scale(${s})">
      ${tower(-60, -330, 110, 3, 150, -26, [[-250, 1], [-150, 0]])}
      ${tower(-230, -290, 84, -5, 130, -34, [[-210, 0], [-110, 2]])}
      ${tower(150, -250, 80, 6, 120, 30, [[-170, 2], [-80, 0]])}
      <rect x="-170" y="-170" width="340" height="170" fill="url(#g6SpookStone)"/>
      ${Array.from({ length: 4 }, (_, r) => `<path d="M-170,${-140 + r * 36} H170" stroke="#3a3452" stroke-width="2" opacity=".3"/>`).join('')}
      ${Array.from({ length: 9 }, (_, i) => `<rect x="${-170 + i * 39}" y="-188" width="24" height="20" fill="#7a7498" transform="rotate(${(i % 3 - 1) * 3} ${-158 + i * 39} -178)"/><path d="M${-172 + i * 39},-188 h28 v-6 q-14,-8 -28,0z" fill="#f4f8ff"/>`).join('')}
      <path d="M-170,-170 H170" stroke="#f4f8ff" stroke-width="8"/>
      <path d="M-40,0 V-70 a40,40 0 0 1 80,0 V0Z" fill="#2a2040"/><path d="M-34,0 V-68 a34,34 0 0 1 68,0 V0Z" fill="#6a4a3a"/>
      <path d="M-16,-100 V0 M0,-104 V0 M16,-100 V0" stroke="#4a3228" stroke-width="3"/><circle cx="20" cy="-40" r="4" fill="#ffd23f"/>
      ${[[-120, -96, 1], [100, -96, 0]].map(([wx, wy, g]) => `<circle cx="${wx}" cy="${wy - 18}" r="34" fill="url(#g6Lamp)" opacity=".55"/>${archWin(wx, wy, 28, 50, '#ffe7a0', '#2a2040', false)}${g ? ghost(wx, wy - 2, .32, { glow: false, op: 1 }) : ''}`).join('')}
      <path d="M-70,-160 q20,30 0,60 M70,-150 q-14,24 0,50" stroke="#4a6a4a" stroke-width="5" fill="none" opacity=".6"/>
    </g>`;
  };
  const gate = (x, y, s = 1) => `<g transform="translate(${x},${y}) scale(${s})">
    ${[-90, 90].map(px => `<rect x="${px - 18}" y="-170" width="36" height="170" fill="#6a6488"/><rect x="${px + 2}" y="-170" width="16" height="170" fill="#000" opacity=".2"/>
      <rect x="${px - 24}" y="-182" width="48" height="16" rx="3" fill="#7a7498"/><path d="M${px - 26},-182 q26,-16 52,0z" fill="#f4f8ff"/>
      <circle cx="${px}" cy="-206" r="30" fill="url(#g6Lamp)" opacity=".7"/><rect x="${px - 8}" y="-212" width="16" height="22" rx="3" fill="#ffe7a0" stroke="#2a2232" stroke-width="3"/><path d="M${px - 10},-212 l10,-10 l10,10z" fill="#2a2232"/>`).join('')}
    <path d="M-72,-150 Q0,-200 72,-150" stroke="#2a2232" stroke-width="6" fill="none"/>
    <path d="M-40,-170 q-10,-16 4,-22 q10,4 2,12 M40,-170 q10,-16 -4,-22 q-10,4 -2,12" stroke="#2a2232" stroke-width="4" fill="none" stroke-linecap="round"/>
    <g>${Array.from({ length: 6 }, (_, i) => `<path d="M${-70 + i * 12},0 V-136 l${4},-10 l4,10" stroke="#2a2232" stroke-width="4" fill="none"/>`).join('')}
      <path d="M-72,-110 H-2 M-72,-30 H-2" stroke="#2a2232" stroke-width="5"/><path d="M-40,-70 m-14,0 a14,14 0 1 0 28,0 a14,14 0 1 0 -28,0" stroke="#2a2232" stroke-width="4" fill="none"/></g>
    <g transform="translate(72,0) skewY(-14) scale(.55,1)">${Array.from({ length: 6 }, (_, i) => `<path d="M${i * 12 + 4},0 V-136 l4,-10 l4,10" stroke="#2a2232" stroke-width="5" fill="none"/>`).join('')}
      <path d="M0,-110 H72 M0,-30 H72" stroke="#2a2232" stroke-width="6"/></g>
    <path d="M130,-60 q10,-6 16,-2 M132,-48 q12,-4 18,2" stroke="#c8c4d8" stroke-width="3" fill="none" stroke-linecap="round" opacity=".8"/>
    ${[-230, -170, -130, 120, 160, 220].map(px => `<path d="M${px},0 V-90 l5,-10 l5,10 V0" stroke="#2a2232" stroke-width="4" fill="none"/>`).join('')}
    <path d="M-250,-70 H-108 M108,-70 H240 M-250,-20 H-108 M108,-20 H240" stroke="#2a2232" stroke-width="4"/></g>`;
  BG.geisterburg = () => `
    <rect width="1200" height="675" fill="url(#g6Spook)"/>
    ${H.stars(70, 1200, 320, 17)}${twinkles(6, 9, 1000, 200, 100, 30)}
    ${moon(770, 200, 120)}
    ${H.cloud(250, 150, .9, '#5a4a88', .5)}${H.cloud(1080, 110, .7, '#5a4a88', .45)}
    <path d="M0,470 C180,450 330,420 470,380 C560,350 640,340 780,340 C900,340 1000,360 1080,400 C1140,430 1180,450 1200,456 V675 H0Z" fill="#8c90b8"/>
    <path d="M470,380 C560,350 640,340 780,340 C900,340 1000,360 1080,400 L1000,420 C900,380 800,372 700,380 C620,386 540,400 470,380Z" fill="#c8ccea" opacity=".7"/>
    ${spookCastle(770, 360, .7)}
    ${ghost(1010, 150, .55, { mouth: 'o' })}${ghost(560, 120, .42, { flip: true })}
    <path d="M0,520 C200,500 400,522 600,510 S1000,500 1200,516 V675 H0Z" fill="url(#g3Snow)"/>
    <path d="M600,512 C640,470 690,430 740,380 L790,380 C760,430 720,480 700,515Z" fill="#dfe6f4"/>
    <path d="M0,560 C300,546 700,566 1200,552 V675 H0Z" fill="#eef2fb"/>
    ${[[640, 600], [880, 640], [760, 590], [1000, 612]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="60" ry="6" fill="#aab4d6" opacity=".6"/>`).join('')}
    ${gate(300, 560, .95)}
    ${bareTree(90, 600, 1.15)}${bareTree(1120, 610, 1.05, true)}
    ${[[470, 600], [1000, 590]].map(([x, y]) => `<g transform="translate(${x},${y})"><path d="M-22,0 v-44 a22,22 0 0 1 44,0 V0Z" fill="#8a84a8"/><path d="M-26,-44 a26,22 0 0 1 52,0 q-26,-10 -52,0z" fill="#f4f8ff"/><path d="M0,-22 c-10,-8 -12,-16 -6,-18 c3,-1 5,1 6,3 c1,-2 3,-4 6,-3 c6,2 4,10 -6,18z" fill="#c8a0d8"/></g>`).join('')}
    ${snowfall(70, 33)}`;

  /* ---------- 3. In der Spukhalle ---------- */
  const portrait = (x, y, w, h, kind, look = 1) => {
    const eyes = (ex, ey, r = 6) => `<circle cx="${ex}" cy="${ey}" r="${r}" fill="#fff"/><circle cx="${ex + look * r * .5}" cy="${ey}" r="${r * .5}" fill="#1a1222"/>`;
    let face = '';
    if (kind === 'lady') face = `<rect x="${-w / 2 + 8}" y="${-h / 2 + 8}" width="${w - 16}" height="${h - 16}" fill="#3a5a6a"/>
      <path d="M-30,${h / 2 - 8} q30,-40 60,0z" fill="#8a3a5a"/><ellipse cx="0" cy="-8" rx="20" ry="24" fill="#f2d2b8"/>
      <path d="M-24,-10 C-30,-60 30,-60 24,-10 C20,-34 -20,-34 -24,-10Z" fill="#6a4a2a"/><ellipse cx="0" cy="-46" rx="14" ry="12" fill="#6a4a2a"/>
      ${eyes(-8, -8, 5)}${eyes(8, -8, 5)}<path d="M-6,6 q6,4 12,0" stroke="#8a3a3a" stroke-width="2.5" fill="none"/><circle cx="0" cy="${h / 2 - 22}" r="4" fill="#fff"/>`;
    if (kind === 'lord') face = `<rect x="${-w / 2 + 8}" y="${-h / 2 + 8}" width="${w - 16}" height="${h - 16}" fill="#5a3a3a"/>
      <path d="M-34,${h / 2 - 8} q34,-44 68,0z" fill="#2a3a5a"/><path d="M-10,${h / 2 - 30} l10,10 l10,-10z" fill="#fff"/>
      <ellipse cx="0" cy="-8" rx="21" ry="24" fill="#f0c8a8"/><path d="M-22,-16 q22,-30 44,0 q-4,-26 -22,-26 q-18,0 -22,26z" fill="#d8d8e0"/>
      ${eyes(-8, -10, 5)}${eyes(8, -10, 5)}<path d="M-16,4 q8,-8 16,0 q8,-8 16,0 q-8,6 -16,2 q-8,4 -16,-2z" fill="#d8d8e0"/><circle cx="0" cy="-1" r="3" fill="#e8a088"/>`;
    if (kind === 'cat') face = `<rect x="${-w / 2 + 8}" y="${-h / 2 + 8}" width="${w - 16}" height="${h - 16}" fill="#4a5a3a"/>
      <path d="M-28,${h / 2 - 8} q28,-40 56,0z" fill="#f0a040"/><path d="M-22,-24 l-4,-22 l16,12z M22,-24 l4,-22 l-16,12z" fill="#f0a040"/>
      <ellipse cx="0" cy="-6" rx="24" ry="20" fill="#f0a040"/>${eyes(-9, -9, 6)}${eyes(9, -9, 6)}<path d="M-3,0 h6 l-3,3z" fill="#e86a7a"/><path d="M-4,5 q4,4 8,0 M-14,0 h-12 M14,0 h12" stroke="#7a4a1a" stroke-width="1.8" fill="none"/>
      <path d="M-10,-30 q10,6 20,0" stroke="#c8781a" stroke-width="3" fill="none"/><path d="M-20,${h / 2 - 22} l6,-6 l6,6 l6,-6" stroke="#e2433b" stroke-width="3" fill="none"/>`;
    return `<g transform="translate(${x},${y})"><rect x="${-w / 2 - 4}" y="${-h / 2 + 6}" width="${w + 8}" height="${h + 4}" fill="#000" opacity=".25"/>
      <rect x="${-w / 2}" y="${-h / 2}" width="${w}" height="${h}" rx="4" fill="url(#gGold)"/><rect x="${-w / 2 + 4}" y="${-h / 2 + 4}" width="${w - 8}" height="${h - 8}" fill="none" stroke="#a86a0a" stroke-width="2"/>
      <svg x="${-w / 2}" y="${-h / 2}" width="${w}" height="${h}" viewBox="${-w / 2} ${-h / 2} ${w} ${h}" overflow="hidden">${face}</svg>
      <circle cx="${-w / 2 + 6}" cy="${-h / 2 + 6}" r="5" fill="#fff2a0"/><circle cx="${w / 2 - 6}" cy="${-h / 2 + 6}" r="5" fill="#fff2a0"/></g>`;
  };
  const armor = (x, y, s = 1) => `<g transform="translate(${x},${y}) scale(${s})">
    <ellipse cx="0" cy="2" rx="60" ry="10" fill="#000" opacity=".2"/>
    <path d="M58,-300 V0" stroke="#6b3f20" stroke-width="7"/><path d="M58,-300 q-26,10 -26,34 q14,-8 26,-6 q12,-2 26,6 q0,-24 -26,-34z" fill="url(#g2Iron)"/><path d="M58,-310 l-6,14 h12z" fill="#b7c2cf"/>
    <rect x="-24" y="-80" width="20" height="74" rx="6" fill="url(#g2Iron)"/><rect x="4" y="-80" width="20" height="74" rx="6" fill="url(#g2Iron)"/>
    <path d="M-30,-8 h28 v8 h-30z M2,-8 h30 l4,8 h-34z" fill="#55606e"/>
    <path d="M-38,-180 Q-44,-130 -34,-78 L34,-78 Q44,-130 38,-180 Q0,-194 -38,-180Z" fill="url(#g2Iron)"/>
    <path d="M-34,-78 h68 l6,20 h-80z" fill="#8a94a2"/><path d="M0,-176 V-80" stroke="#55606e" stroke-width="2" opacity=".5"/>
    <ellipse cx="-44" cy="-170" rx="16" ry="12" fill="url(#g2Iron)"/><ellipse cx="44" cy="-170" rx="16" ry="12" fill="url(#g2Iron)"/>
    <path d="M-48,-160 q-12,40 -4,74" stroke="#8a94a2" stroke-width="16" fill="none" stroke-linecap="round"/><path d="M48,-160 q14,30 10,60" stroke="#8a94a2" stroke-width="16" fill="none" stroke-linecap="round"/>
    <circle cx="58" cy="-98" r="9" fill="#9aa4b2"/>
    <path d="M-28,-196 C-30,-250 30,-250 28,-196 Q0,-186 -28,-196Z" fill="url(#g2Iron)"/>
    <path d="M-22,-222 h44" stroke="#2a2232" stroke-width="6" stroke-linecap="round"/><circle cx="-8" cy="-222" r="2.5" fill="#ffe7a0"/><circle cx="10" cy="-222" r="2.5" fill="#ffe7a0"/>
    <path d="M-10,-208 h20 M-10,-202 h20" stroke="#55606e" stroke-width="2"/>
    <path d="M0,-244 C-20,-264 -24,-286 -10,-296 C-6,-280 6,-270 12,-256" fill="#7a5aa8"/>
    <path d="M-30,-196 l-14,-20 M-36,-184 l-20,4" stroke="#e8e4f4" stroke-width="1.5" opacity=".6"/></g>`;
  const chandelier = (x, y, s = 1, len = 60) => `<g transform="translate(${x},${y}) scale(${s})">
    <path d="M0,${-len} V0" stroke="#2a2232" stroke-width="4"/>
    <path d="M-90,30 Q0,70 90,30" stroke="#5a4a3a" stroke-width="8" fill="none"/><path d="M-90,30 Q-50,0 0,10 Q50,0 90,30" stroke="#5a4a3a" stroke-width="5" fill="none"/>
    <path d="M0,0 V50" stroke="#5a4a3a" stroke-width="6"/><circle cx="0" cy="54" r="8" fill="#8a6a3a"/>
    ${[-90, -45, 0, 45, 90].map((cx, i) => candle(cx, cx === 0 ? 50 : Math.abs(cx) === 45 ? 48 : 30, .6, i !== 1)).join('')}
    ${cobweb(-90, 30, .3, 1)}</g>`;
  BG.spukhalle = () => `
    <rect width="1200" height="675" fill="url(#g6HallWall)"/>
    ${Array.from({ length: 11 }, (_, r) => Array.from({ length: 14 }, (_, c) => `<rect x="${c * 92 + (r % 2) * 46 - 30}" y="${r * 48 + 4}" width="86" height="42" rx="6" fill="#5a5078" opacity="${fx(.12 + ((r * 7 + c * 3) % 5) * .04)}" stroke="#1e1a30" stroke-width="2" stroke-opacity=".35"/>`).join('')).join('')}
    <path d="M0,0 H1200 V40 H0Z" fill="#1e1a30" opacity=".6"/>
    ${[120, 500, 880].map(x => `<path d="M${x},40 V0 M${x + 200},40 V0" stroke="#1e1a30" stroke-width="10" opacity=".5"/>`).join('')}
    <path d="M0,520 H1200 V675 H0Z" fill="#3e3650"/>
    ${Array.from({ length: 4 }, (_, r) => Array.from({ length: 13 }, (_, c) => `<path d="M${c * 100 + (r % 2) * 50 - 20},${528 + r * 38} h92" stroke="#2a2438" stroke-width="2.5" opacity=".5"/>`).join('')).join('')}
    <path d="M0,520 H1200 V532 H0Z" fill="#000" opacity=".25"/>
    <path d="M470,675 L540,520 H700 L770,675Z" fill="#6a2a4a"/><path d="M490,675 L552,526 H688 L750,675" stroke="#d8a03a" stroke-width="4" fill="none" opacity=".7"/>
    <g transform="translate(1000,0)">
      <path d="M0,520 L200,250 V675 H0Z" fill="#3a3250"/>
      ${Array.from({ length: 9 }, (_, i) => `<path d="M${i * 22},${520 - i * 30} h${200 - i * 22} v30 h${-(200 - i * 22)}z" fill="${i % 2 ? '#4a4262' : '#544a6e'}"/><path d="M${i * 22},${520 - i * 30} h${200 - i * 22}" stroke="#7a7098" stroke-width="3"/>`).join('')}
      ${Array.from({ length: 8 }, (_, i) => `<path d="M${10 + i * 24},${470 - i * 32} V${520 - i * 30}" stroke="#6b3f20" stroke-width="5"/>`).join('')}
      <path d="M-10,470 L200,186" stroke="#7a4a24" stroke-width="12" stroke-linecap="round"/><circle cx="-10" cy="470" r="12" fill="#8a5a30"/>
    </g>
    <g transform="translate(300,520)">
      <rect x="-150" y="-230" width="300" height="230" fill="#6a6280"/><rect x="60" y="-230" width="90" height="230" fill="#000" opacity=".15"/>
      <rect x="-170" y="-250" width="340" height="26" rx="4" fill="#7a7290"/><rect x="-170" y="-250" width="340" height="8" rx="4" fill="#9a92b0"/>
      <path d="M-100,0 V-140 Q0,-200 100,-140 V0Z" fill="#1a1224"/>
      <circle cx="0" cy="-30" r="90" fill="url(#g6Ember)" opacity=".8"/>
      <path d="M-70,-6 l60,-20 l10,10 l-60,20z M70,-6 l-60,-20 l-10,10 l60,20z" fill="#5a3418"/>
      ${[[-40, -18], [-10, -24], [20, -16], [44, -22], [0, -10]].map(([ex, ey], i) => `<circle cx="${ex}" cy="${ey}" r="${7 - i % 2 * 2}" fill="${i % 2 ? '#ff8a2a' : '#e2542a'}"/>`).join('')}
      <path d="M-20,-30 q6,-14 0,-24 q10,8 8,22z M14,-32 q4,-10 0,-18 q8,6 6,16z" fill="#ffa83a" opacity=".8"/>
      ${smoke(10, -60, .8, .35)}
      ${candle(-120, -250, .9, true)}${candle(-80, -250, .7, false)}${candle(120, -250, .9, true)}
      ${cobweb(-150, -224, .45, 1)}
    </g>
    ${portrait(300, 160, 120, 150, 'lord', 1)}${portrait(600, 190, 110, 140, 'lady', -1)}${portrait(810, 180, 100, 120, 'cat', 1)}
    ${cobweb(862, 122, .55, -1)}${spider(840, 300, .9, 120)}
    ${[[455, 300], [700, 330]].map(([x, y]) => `<g transform="translate(${x},${y})"><path d="M-14,0 h28 l-6,16 h-16z" fill="#5a4a3a"/>${candle(0, 0, .8, true)}</g>`).join('')}
    ${chandelier(600, 60, .9, 80)}
    ${armor(925, 520, .95)}
    ${cobweb(-10, -10, .9, 1)}${cobweb(1210, -10, .9, -1)}
    ${spider(140, 160, .75, 160)}`;

  /* ---------- 4. Der Geistertempel auf dem Schneeberg ---------- */
  const pagodaRoof = (cx, y, w, h, c = '#3a3466') => `
    <path d="M${cx - w},${y} Q${cx - w * .7},${y - h * .25} ${cx - w * .55},${y - h * .55} L${cx - w * .3},${y - h} H${cx + w * .3} L${cx + w * .55},${y - h * .55} Q${cx + w * .7},${y - h * .25} ${cx + w},${y} Q${cx + w * .6},${y - h * .3} ${cx},${y - h * .28} Q${cx - w * .6},${y - h * .3} ${cx - w},${y}Z" fill="${c}"/>
    <path d="M${cx + w * .1},${y - h * .28} Q${cx + w * .6},${y - h * .3} ${cx + w},${y} Q${cx + w * .7},${y - h * .25} ${cx + w * .55},${y - h * .55} L${cx + w * .3},${y - h}Z" fill="#000" opacity=".18"/>
    <path d="M${cx - w * .55},${y - h * .55} L${cx - w * .3},${y - h} H${cx + w * .3} L${cx + w * .55},${y - h * .55} Q${cx},${y - h * .62} ${cx - w * .55},${y - h * .55}Z" fill="#f4f8ff"/>
    <path d="M${cx - w},${y} Q${cx - w * .6},${y - h * .3} ${cx},${y - h * .28} Q${cx + w * .6},${y - h * .3} ${cx + w},${y} Q${cx + w * .62},${y - h * .4} ${cx},${y - h * .4} Q${cx - w * .62},${y - h * .4} ${cx - w},${y}Z" fill="#f4f8ff" opacity=".9"/>
    <path d="M${cx - w * .3},${y - h} H${cx + w * .3}" stroke="#2a2450" stroke-width="8" stroke-linecap="round"/>
    <circle cx="${cx - w}" cy="${y}" r="6" fill="#ffd23f"/><circle cx="${cx + w}" cy="${y}" r="6" fill="#ffd23f"/>`;
  const stoneLantern = (x, y, s = 1, lit = true) => `<g transform="translate(${x},${y}) scale(${s})">
    <ellipse cx="0" cy="2" rx="34" ry="7" fill="#000" opacity=".15"/>
    <rect x="-22" y="-14" width="44" height="14" rx="3" fill="#8a88a8"/><rect x="-8" y="-70" width="16" height="58" fill="#9a98b8"/>
    <rect x="-24" y="-80" width="48" height="12" rx="3" fill="#8a88a8"/>
    ${lit ? `<circle cx="0" cy="-98" r="44" fill="url(#g6Lamp)" opacity=".8"/>` : ''}
    <rect x="-18" y="-116" width="36" height="36" fill="#7a7898"/><rect x="-11" y="-110" width="22" height="24" rx="3" fill="${lit ? '#ffe7a0' : '#3a3652'}"/>
    <path d="M-34,-116 Q0,-140 34,-116 Q0,-124 -34,-116Z" fill="#6a6888"/><path d="M-32,-118 Q0,-140 32,-118 Q0,-132 -32,-118Z" fill="#f4f8ff"/>
    <circle cx="0" cy="-136" r="6" fill="#8a88a8"/></g>`;
  BG.tempel = () => {
    const ropeL = [[260, 330], [140, 470]], ropeR = [[940, 330], [1060, 470]];
    const ropeLan = ([[x0, y0], [x1, y1]], lits) => { let s = `<path d="M${x0},${y0} Q${(x0 + x1) / 2},${(y0 + y1) / 2 + 40} ${x1},${y1}" stroke="#2a2232" stroke-width="3" fill="none"/>`; lits.forEach((l, i) => { const t = (i + 1) / (lits.length + 1), u = 1 - t, mx = (x0 + x1) / 2, my = (y0 + y1) / 2 + 40; s += lantern(+fx(u * u * x0 + 2 * u * t * mx + t * t * x1), +fx(u * u * y0 + 2 * u * t * my + t * t * y1 + 28), .5, l, ['#e2433b', '#f7a823', '#e2433b'][i % 3]); }); return s; };
    return `
    <rect width="1200" height="675" fill="url(#g6Peak)"/>
    ${H.stars(80, 1200, 300, 23)}${twinkles(7, 15, 1000, 200, 100, 30)}
    ${moon(230, 120, 40)}
    <path d="M0,420 L150,250 L240,320 L380,170 L520,330 L600,280 L700,340 L840,180 L960,300 L1060,230 L1200,360 V560 H0Z" fill="#5a6c9c"/>
    <path d="M150,250 L184,292 L164,288 L150,304 L132,286Z M380,170 L426,226 L398,218 L380,238 L356,214Z M840,180 L884,232 L858,226 L840,246 L818,224Z M1060,230 L1092,268 L1070,262 L1056,278 L1040,262Z" fill="#f4f8ff"/>
    <path d="M380,170 L520,330 L460,560 L330,560Z" fill="#fff" opacity=".08"/>
    <circle cx="600" cy="300" r="300" fill="url(#g6Blue)" opacity=".55"/>
    <path d="M200,470 C300,440 420,430 600,428 C780,430 900,440 1000,470 V560 H200Z" fill="#c8d4ee"/>
    <g>
      <rect x="330" y="400" width="540" height="34" fill="#8a88a8"/><rect x="330" y="400" width="540" height="8" fill="#f4f8ff"/>
      ${[380, 470, 560, 640, 730, 820].map((cx, i) => `<rect x="${cx - 13}" y="250" width="26" height="152" fill="${i === 2 || i === 3 ? '#8a3a4a' : '#7a2e40'}"/><rect x="${cx + 4}" y="250" width="9" height="152" fill="#000" opacity=".2"/><rect x="${cx - 17}" y="390" width="34" height="12" rx="2" fill="#5a5878"/>`).join('')}
      <rect x="350" y="250" width="500" height="150" fill="#2a2a50" opacity=".55"/>
      <circle cx="600" cy="340" r="90" fill="url(#g6Blue)"/>
      <path d="M560,400 V320 a40,40 0 0 1 80,0 V400Z" fill="#a8d8ff" opacity=".55"/><path d="M570,400 V322 a30,30 0 0 1 60,0 V400Z" fill="#e6f6ff" opacity=".6"/>
      ${ghost(600, 396, .55, { glow: false, op: .85 })}
      <path d="M350,250 H850" stroke="#5a2232" stroke-width="12"/>
      ${pagodaRoof(600, 252, 330, 110)}
      <rect x="440" y="140" width="320" height="44" fill="#6a2a3a"/><rect x="440" y="140" width="320" height="10" fill="#3a1a2a" opacity=".5"/>
      ${[470, 530, 590, 650, 710].map(x => `<rect x="${x}" y="152" width="22" height="24" rx="3" fill="#ffe7a0" opacity=".85"/>`).join('')}
      ${pagodaRoof(600, 146, 200, 80)}
      <path d="M600,66 V30" stroke="#d8a03a" stroke-width="6"/><circle cx="600" cy="26" r="9" fill="url(#gGold)"/><circle cx="600" cy="48" r="7" fill="url(#gGold)"/>
      ${[[410, 266, true], [520, 268, false], [680, 268, true], [790, 266, false]].map(([x, y, l]) => lantern(x, y + 30, .48, l, '#e2433b', 20)).join('')}
    </g>
    ${ropeLan(ropeL, [true, false, true])}${ropeLan(ropeR, [false, true, true])}
    <path d="M330,434 H870 L940,600 H260Z" fill="#9a98b8"/>
    ${Array.from({ length: 8 }, (_, i) => { const t = i / 8, y = 434 + t * 166, xl = 330 - t * 70, xr = 870 + t * 70; return `<path d="M${fx(xl)},${fx(y)} H${fx(xr)}" stroke="#6a6888" stroke-width="4"/><path d="M${fx(xl + 4)},${fx(y + 4)} H${fx(xr - 4)}" stroke="#f4f8ff" stroke-width="5" opacity=".8"/>`; }).join('')}
    <path d="M330,434 L260,600 M870,434 L940,600" stroke="#6a6888" stroke-width="6"/>
    ${stoneLantern(270, 520, .9, true)}${stoneLantern(930, 520, .9, false)}
    <path d="M0,560 C200,548 400,600 600,598 S1000,548 1200,556 V675 H0Z" fill="url(#g3Snow)"/>
    <path d="M0,610 C300,596 700,616 1200,602 V675 H0Z" fill="#f4f8ff"/>
    ${[[300, 640], [760, 650], [980, 630]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="60" ry="6" fill="#bcd0e6" opacity=".6"/>`).join('')}
    ${snowPine(90, 600, 1.15)}${snowPine(180, 560, .75)}${snowPine(1110, 610, 1.1)}${snowPine(1030, 565, .7)}
    ${stoneLantern(180, 640, 1.05, false)}${stoneLantern(1020, 640, 1.05, true)}
    ${ghost(1000, 210, .45, { mouth: 'o' })}${ghost(190, 330, .38, { flip: true })}
    ${snowfall(80, 61)}`;
  };

  /* ---------- 5. Die Laternenhalle im Tempel ---------- */
  const altar = (x, y, w, lits) => {
    const n = lits.length, step = (w - 40) / (n - 1);
    return `<g transform="translate(${x},${y})">
      <rect x="0" y="0" width="${w}" height="90" fill="#7a7898"/><rect x="${w - 50}" y="0" width="50" height="90" fill="#000" opacity=".15"/>
      <rect x="-10" y="-14" width="${w + 20}" height="18" rx="4" fill="#9a98b8"/><rect x="-10" y="-14" width="${w + 20}" height="5" rx="3" fill="#c8c6e0"/>
      <path d="M20,30 h${w - 40} M20,60 h${w - 40}" stroke="#5a5878" stroke-width="3" opacity=".5"/>
      ${lits.map((l, i) => candle(20 + i * step, -12, .62 + (i % 2) * .12, l, '#f6eedc', 40 + (i % 3) * 10)).join('')}
    </g>`;
  };
  BG.laternenhalle = () => `
    <rect width="1200" height="675" fill="url(#g6TempleIn)"/>
    ${Array.from({ length: 24 }, (_, i) => `<path d="M${i * 52},90 V520" stroke="#0e1630" stroke-width="3" opacity=".35"/>`).join('')}
    <g transform="translate(600,250)">
      <circle r="150" fill="#3a2232"/><circle r="136" fill="#1c2a5c"/>
      ${H.stars(18, 260, 260, 7).replace(/cx="(\d+)" cy="(\d+)"/g, (m, a, b) => `cx="${a - 130}" cy="${b - 130}"`)}
      ${moon(-30, -30, 52)}
      ${H.cloud(40, 60, .5, '#5a6a9a', .6)}
      <path d="M-136,0 H136 M0,-136 V136" stroke="#3a2232" stroke-width="8"/>
      <circle r="136" fill="none" stroke="#3a2232" stroke-width="10"/><circle r="70" fill="none" stroke="#3a2232" stroke-width="6"/>
      ${[45, 135, 225, 315].map(a => `<path d="M${fx(Math.cos(a * Math.PI / 180) * 70)},${fx(Math.sin(a * Math.PI / 180) * 70)} L${fx(Math.cos(a * Math.PI / 180) * 136)},${fx(Math.sin(a * Math.PI / 180) * 136)}" stroke="#3a2232" stroke-width="5"/>`).join('')}
      <circle r="160" fill="none" stroke="#d8a03a" stroke-width="6"/>
    </g>
    <path d="M520,400 L420,675 H780 L680,400Z" fill="#c8e6ff" opacity=".08"/>
    <path d="M0,0 H1200 V90 H0Z" fill="#3a1a2a"/><path d="M0,80 H1200 V100 H0Z" fill="#5a2232"/>
    ${[200, 600, 1000].map(x => `<path d="M${x - 200},40 H${x + 200}" stroke="#2a1220" stroke-width="10"/>`).join('')}
    ${[[260, 140, true, 50], [420, 120, false, 30], [780, 120, true, 30], [940, 140, false, 50], [1080, 130, true, 40], [120, 130, false, 40], [600, 450, false, 0]].filter(l => l[3]).map(([x, y, l, len]) => lantern(x, y, .7, l, '#e2433b', len + 10)).join('')}
    ${[[140, 0], [1060, 0], [360, 0], [840, 0]].map(([x]) => `<g transform="translate(${x},0)"><rect x="-26" y="90" width="52" height="440" fill="#7a2e40"/><rect x="8" y="90" width="18" height="440" fill="#000" opacity=".22"/><rect x="-34" y="90" width="68" height="20" fill="#5a2232"/><rect x="-34" y="510" width="68" height="20" fill="#4a3a5a"/><path d="M-26,200 h52 M-26,420 h52" stroke="#d8a03a" stroke-width="5"/></g>`).join('')}
    <path d="M0,520 H1200 V675 H0Z" fill="#5a4a5a"/>
    ${Array.from({ length: 7 }, (_, i) => `<path d="M0,${530 + i * 22} H1200" stroke="#3a2e3a" stroke-width="2.5" opacity=".55"/>`).join('')}
    <path d="M0,520 H1200 V534 H0Z" fill="#000" opacity=".25"/>
    <path d="M500,675 L540,520 H660 L700,675Z" fill="#c8e6ff" opacity=".1"/>
    ${altar(170, 430, 190, [false, true, false, false, true, false])}${altar(840, 430, 190, [false, false, true, false, false, false])}
    ${altar(30, 470, 120, [false, false, true])}${altar(1050, 470, 120, [true, false, false])}
    ${ghost(600, 470, .5, { mouth: 'o' })}`;

  /* ---------- 6. Thronsaal des Geisterkönigs ---------- */
  const ghostBanner = (x, y, h = 220) => `<g transform="translate(${x},${y})">
    <path d="M-60,0 H60" stroke="#5a4a3a" stroke-width="8" stroke-linecap="round"/><circle cx="-62" cy="0" r="7" fill="url(#gGold)"/><circle cx="62" cy="0" r="7" fill="url(#gGold)"/>
    <path d="M-50,0 H50 V${h} Q42,${h + 18} 30,${h} Q20,${h + 18} 10,${h} Q0,${h + 18} -10,${h} Q-20,${h + 18} -30,${h} Q-42,${h + 18} -50,${h}Z" fill="url(#g6Ghost)" opacity=".85"/>
    <path d="M22,0 H50 V${h} Q42,${h + 18} 30,${h}Z" fill="#a898d8" opacity=".35"/>
    <path d="M-30,${h * .3} L-22,${h * .3 - 40} L-8,${h * .3 - 18} L0,${h * .3 - 48} L8,${h * .3 - 18} L22,${h * .3 - 40} L30,${h * .3}Z" fill="url(#g6Lilac)" stroke="#8a78c8" stroke-width="3" stroke-linejoin="round"/>
    <rect x="-30" y="${h * .3 - 2}" width="60" height="10" rx="3" fill="#b8a8e8"/><circle cx="0" cy="${h * .3 - 50}" r="4" fill="#fff"/>
    <ellipse cx="-10" cy="${h * .6}" rx="4" ry="5.5" fill="#6a5a9a"/><ellipse cx="10" cy="${h * .6}" rx="4" ry="5.5" fill="#6a5a9a"/><path d="M-6,${h * .6 + 12} q6,6 12,0" stroke="#6a5a9a" stroke-width="2.5" fill="none" stroke-linecap="round"/></g>`;
  const floatCandle = (x, y, s = 1) => `<g transform="translate(${x},${y}) scale(${s})"><circle cx="0" cy="-58" r="34" fill="url(#g6Lamp)" opacity=".8"/>
    <rect x="-9" y="-46" width="18" height="46" rx="3" fill="#f6eedc"/><rect x="3" y="-46" width="6" height="46" rx="2" fill="#000" opacity=".1"/>
    <path d="M-9,-44 q4,10 2,16 q-3,0 -3,-10z" fill="#fff" stroke="#d8ccb4" stroke-width="1"/><path d="M0,-46 v-6" stroke="#3a2a1a" stroke-width="2"/>
    <path d="M0,-72 q10,12 5,20 q-5,4 -10,0 q-5,-8 5,-20z" fill="#ffa83a"/><path d="M0,-64 q4,6 2,10 q-2,2 -4,0 q-2,-4 2,-10z" fill="#fff2a0"/>
    <path d="M-6,8 q6,6 12,0" stroke="#c8c4f0" stroke-width="2" fill="none" opacity=".6"/></g>`;
  const frostWin = (x, y, w, h) => {
    let frost = '';
    const r = rnd(5);
    for (let i = 0; i < 9; i++) { const fx0 = -w / 2 + r() * w, fy0 = -h * .2 - r() * h * .7; frost += `<path d="M${fx(fx0)},${fx(fy0)} l${fx(-8 - r() * 8)},${fx(-6 - r() * 6)} M${fx(fx0)},${fx(fy0)} l${fx(8 + r() * 8)},${fx(-6 - r() * 6)} M${fx(fx0)},${fx(fy0)} v${fx(10 + r() * 6)}" stroke="#fff" stroke-width="2.5" stroke-linecap="round" opacity=".75"/>`; }
    return `<g transform="translate(${x},${y})">
      <path d="M${-w / 2 - 16},0 V${-h + w * .6} Q${-w / 2 - 16},${-h - 30} 0,${-h - 46} Q${w / 2 + 16},${-h - 30} ${w / 2 + 16},${-h + w * .6} V0Z" fill="#2a2252"/>
      <path d="M${-w / 2},0 V${-h + w * .6} Q${-w / 2},${-h - 16} 0,${-h - 30} Q${w / 2},${-h - 16} ${w / 2},${-h + w * .6} V0Z" fill="url(#g6Frost)"/>
      ${moon(w * .18, -h * .62, w * .14)}
      ${snowfall(14, 3, w - 20, h - 20, -w / 2 + 10, -h + 10)}
      <path d="M${-w / 2},0 Q${-w / 4},${-h * .14} 0,${-h * .06} Q${w / 4},${-h * .16} ${w / 2},${-h * .02} V0Z" fill="#f4fbff" opacity=".9"/>
      <path d="M${-w / 2},${-h * .3} Q${-w / 2 + 40},${-h * .45} ${-w / 2},${-h * .62} Z M${w / 2},${-h * .2} Q${w / 2 - 34},${-h * .36} ${w / 2},${-h * .5}Z" fill="#fff" opacity=".5"/>
      ${frost}
      <path d="M0,0 V${-h - 30} M${-w / 2},${-h * .5} H${w / 2}" stroke="#2a2252" stroke-width="7"/></g>`;
  };
  const crookedThrone = (x, y, s = 1) => `<g transform="translate(${x},${y}) scale(${s})">
    <ellipse cx="0" cy="4" rx="150" ry="16" fill="#000" opacity=".25"/>
    <circle cx="0" cy="-200" r="170" fill="url(#g6Blue)" opacity=".5"/>
    <g transform="rotate(-4 0 -80)">
      <path d="M-90,-60 C-100,-200 -90,-300 -60,-350 L-40,-320 L-24,-380 L0,-336 L22,-396 L40,-330 L62,-360 C88,-300 100,-200 90,-60Z" fill="#4a3c7a" stroke="#c8b8f8" stroke-width="5" stroke-linejoin="round"/>
      <path d="M-70,-80 C-76,-200 -66,-280 -46,-318 L-30,-296 L-18,-344 L0,-306 L20,-356 L34,-300 L50,-324 C68,-270 76,-200 70,-80Z" fill="#7a5aa8"/>
      <path d="M-50,-90 C-54,-190 -46,-250 -32,-280 M0,-90 V-290 M50,-90 C54,-190 46,-250 34,-280" stroke="#5a4488" stroke-width="5" fill="none" opacity=".6"/>
      <path d="M-24,-380 L-18,-396 L-12,-382 M22,-396 L28,-412 L34,-398" stroke="#c8c0e8" stroke-width="4" fill="none"/>
      <circle cx="-24" cy="-380" r="8" fill="#c8b8f8"/><circle cx="22" cy="-398" r="9" fill="#ffd23f"/><circle cx="62" cy="-360" r="7" fill="#c8b8f8"/><circle cx="-60" cy="-350" r="6" fill="#c8b8f8"/>
      <path d="M-34,-250 L-24,-292 L-8,-264 L2,-300 L12,-264 L28,-292 L36,-250Z" fill="url(#g6Lilac)" stroke="#8a78c8" stroke-width="3" stroke-linejoin="round"/>
      <rect x="-34" y="-254" width="70" height="12" rx="3" fill="#b8a8e8"/><circle cx="2" cy="-248" r="4" fill="#e2433b"/>
    </g>
    <path d="M-120,-60 Q-130,-110 -96,-120 L-80,-40 Z" fill="#4a3c7a"/><path d="M120,-50 Q134,-104 100,-118 L82,-40Z" fill="#4a3c7a"/>
    <circle cx="-110" cy="-118" r="14" fill="#5a4a8a"/><circle cx="112" cy="-116" r="14" fill="#5a4a8a"/><circle cx="-114" cy="-122" r="5" fill="#c8b8f8"/><circle cx="108" cy="-120" r="5" fill="#c8b8f8"/>
    <path d="M-100,-70 Q0,-96 100,-66 L96,-30 Q0,-50 -96,-34Z" fill="#8a3a6a"/><path d="M-100,-70 Q0,-96 100,-66 L98,-56 Q0,-84 -98,-60Z" fill="#b85a8a"/>
    <path d="M-96,-34 Q0,-50 96,-30 L100,0 H-100Z" fill="#4a3c7a"/><path d="M-96,-34 Q0,-50 96,-30" stroke="#d8a03a" stroke-width="4" fill="none"/>
    ${[-70, -20, 30, 76].map(dx => `<circle cx="${dx}" cy="-14" r="5" fill="#d8a03a"/>`).join('')}
    <path d="M-80,0 l-10,10 M80,0 l10,10" stroke="#3a2c66" stroke-width="10" stroke-linecap="round"/></g>`;
  BG.thronsaal = () => `
    <rect width="1200" height="675" fill="url(#g6Throne)"/>
    ${[140, 420, 780, 1060].map(x => `<path d="M${x - 70},540 V180 Q${x - 70},70 ${x},40 Q${x + 70},70 ${x + 70},180 V540" fill="#2a2258" opacity=".55"/>`).join('')}
    ${[0, 280, 600, 920, 1200].map(x => `<g transform="translate(${x},0)"><rect x="-24" y="0" width="48" height="540" fill="#4a3e84"/><rect x="8" y="0" width="16" height="540" fill="#000" opacity=".2"/><rect x="-30" y="500" width="60" height="40" fill="#3a3070"/></g>`).join('')}
    ${frostWin(600, 470, 150, 330)}
    ${ghostBanner(150, 60, 250)}${ghostBanner(1050, 60, 250)}
    <path d="M0,540 H1200 V675 H0Z" fill="#3a3070"/>
    ${Array.from({ length: 4 }, (_, r) => Array.from({ length: 16 }, (_, c) => (r + c) % 2 ? `<path d="M${c * 80 - 20 + r * 6},${540 + r * 34} h80 l${4 + r * 2},34 h-80z" fill="#4c4088"/>` : '').join('')).join('')}
    <path d="M0,540 H1200 V552 H0Z" fill="#000" opacity=".25"/>
    <path d="M760,675 L820,540 H960 L1040,675Z" fill="#6a2a5a"/><path d="M776,675 L830,546 H950 L1022,675" stroke="#d8a03a" stroke-width="4" fill="none" opacity=".7"/>
    ${crookedThrone(890, 560, .9)}
    <g transform="translate(300,606)">
      <circle cx="0" cy="-120" r="150" fill="url(#g6Blue)" opacity=".35"/>
      <ellipse cx="0" cy="0" rx="150" ry="30" fill="#5a4c94"/><ellipse cx="0" cy="-12" rx="140" ry="26" fill="#7a6ab8"/><path d="M-140,-12 v12 a140,26 0 0 0 280,0 v-12 a140,26 0 0 1 -280,0z" fill="#4a3c80"/>
      <ellipse cx="0" cy="-12" rx="96" ry="15" fill="none" stroke="#c8b8f8" stroke-width="3" stroke-dasharray="8 8" opacity=".7"/>
      <path d="M-26,-12 l6,-26 h40 l6,26z" fill="#8a3a2a"/><path d="M-24,-34 h48" stroke="#d8a03a" stroke-width="5"/>
      ${sparkle(-60, -60, 8, '#fff6c0', .9)}${sparkle(70, -90, 6, '#c8b8f8', .9)}${sparkle(10, -130, 9, '#fff6c0', .8)}${sparkle(-30, -200, 6, '#c8b8f8', .8)}
    </g>
    ${[[300, 170], [440, 110], [770, 150], [1010, 400], [140, 400], [730, 330], [960, 120]].map(([x, y], i) => floatCandle(x, y, .7 + (i % 3) * .1)).join('')}
    ${cobweb(-10, -10, .8, 1)}${cobweb(1210, -10, .8, -1)}`;

  /* ---------- 7. Die Geisterküche ---------- */
  const jar = (x, y, w, h, c) => `<g transform="translate(${x},${y})"><rect x="${-w / 2}" y="${-h}" width="${w}" height="${h}" rx="6" fill="#dff0f4" opacity=".75"/>
    <rect x="${-w / 2 + 3}" y="${-h * .7}" width="${w - 6}" height="${h * .7 - 3}" rx="4" fill="${c}"/><rect x="${-w / 2 - 2}" y="${-h - 8}" width="${w + 4}" height="10" rx="3" fill="#a26a3c"/>
    <path d="M${-w / 2 + 6},${-h + 6} v${h * .6}" stroke="#fff" stroke-width="3" opacity=".7" stroke-linecap="round"/></g>`;
  const cookieTray = (x, y, s = 1) => `<g transform="translate(${x},${y}) scale(${s})">
    <path d="M-90,0 h180 l-12,-12 h-156z" fill="#8a94a2"/><path d="M-90,0 h180 v4 h-180z" fill="#55606e"/>
    ${[-62, -20, 22, 64].map((cx, i) => `<path d="${starPts(cx, -22, 18, 9)}" fill="${i % 2 ? '#e8a45a' : '#d8924a'}" stroke="#a05a22" stroke-width="2" stroke-linejoin="round"/><circle cx="${cx}" cy="-22" r="3" fill="${['#e2433b', '#fff', '#7ee07a', '#fff'][i]}"/>`).join('')}</g>`;
  const flour = (x, y, s = 1, face = false) => `<g transform="translate(${x},${y}) scale(${s})" opacity=".85">
    <circle cx="0" cy="0" r="22" fill="#fbf8f2"/><circle cx="-20" cy="8" r="16" fill="#f6f2ea"/><circle cx="20" cy="6" r="17" fill="#f6f2ea"/><circle cx="6" cy="-16" r="14" fill="#fff"/>
    ${face ? `<ellipse cx="-6" cy="-2" rx="3" ry="4" fill="#6a5a6a"/><ellipse cx="6" cy="-2" rx="3" ry="4" fill="#6a5a6a"/><path d="M-3,6 q3,3 6,0" stroke="#6a5a6a" stroke-width="2" fill="none" stroke-linecap="round"/>` : ''}</g>`;
  BG.geisterkueche = () => `
    <rect width="1200" height="675" fill="url(#g6Kitchen)"/>
    ${Array.from({ length: 11 }, (_, r) => Array.from({ length: 14 }, (_, c) => `<rect x="${c * 92 + (r % 2) * 46 - 30}" y="${r * 48 + 4}" width="86" height="42" rx="6" fill="#b88a6a" opacity="${fx(.1 + ((r * 5 + c * 3) % 4) * .04)}" stroke="#4a2e22" stroke-width="2" stroke-opacity=".25"/>`).join('')).join('')}
    <path d="M0,0 H1200 V36 H0Z" fill="#3a2420" opacity=".6"/>
    <g transform="translate(960,300)">
      <rect x="-110" y="-150" width="220" height="190" rx="6" fill="#3a2a2a"/>
      <rect x="-98" y="-138" width="196" height="166" fill="#1c2a5c"/>
      ${moon(40, -90, 26)}${snowfall(18, 9, 180, 150, -90, -134)}
      <path d="M-98,28 Q-50,6 0,16 Q50,4 98,22 V28Z" fill="#f4f8ff"/>
      <path d="M0,-138 V28 M-98,-56 H98" stroke="#3a2a2a" stroke-width="8"/>
      <path d="M-98,-138 l30,0 q-24,8 -30,30z M98,-138 l-30,0 q24,8 30,30z" fill="#fff" opacity=".55"/>
      <rect x="-124" y="34" width="248" height="16" rx="4" fill="#8a5a30"/>
      ${jar(-70, 34, 30, 36, '#e2433b')}${jar(76, 34, 26, 30, '#7ee07a')}
    </g>
    <g transform="translate(600,0)">
      ${[150, 270].map(sy => `<rect x="-150" y="${sy}" width="300" height="14" rx="3" fill="#8a5a30"/><path d="M-130,${sy + 14} l14,20 M130,${sy + 14} l-14,20" stroke="#6b3f20" stroke-width="6"/>`).join('')}
      ${jar(-110, 150, 40, 54, '#fff')}${jar(-60, 150, 34, 44, '#e2433b')}${jar(-12, 150, 38, 58, '#ffd23f')}${jar(40, 150, 30, 40, '#b07ad8')}${jar(100, 150, 44, 50, '#c47a36')}
      ${jar(-100, 270, 36, 46, '#7ab8e8')}${jar(-40, 270, 44, 40, '#f6a0c0')}
      <g transform="translate(40,270)"><rect x="-14" y="-56" width="20" height="56" fill="#2f5fb3"/><rect x="6" y="-50" width="18" height="50" fill="#e2433b"/><rect x="24" y="-58" width="22" height="58" fill="#3f9a52"/><path d="M-10,-44 h12 M10,-38 h10 M28,-46 h14" stroke="#ffd23f" stroke-width="3"/></g>
      <g transform="translate(118,268)">${star5(0, -20, 18, 'none', 'stroke="#c8ccd6" stroke-width="4" stroke-linejoin="round"')}</g>
    </g>
    <path d="M330,80 H880" stroke="#5a3a22" stroke-width="10" stroke-linecap="round"/>
    ${[[380, '#d8743a', 40], [460, '#c8662a', 30], [800, '#d8743a', 34]].map(([x, c, r]) => `<g transform="translate(${x},80)"><path d="M0,0 v16" stroke="#3a2a2a" stroke-width="3"/><path d="M${-r},26 h${r * 2} q0,${r * 1.1} ${-r},${r * 1.1} q${-r},0 ${-r},${-r * 1.1}z" fill="${c}"/><rect x="${-r - 4}" y="18" width="${r * 2 + 8}" height="10" rx="4" fill="#a8501a"/><path d="M${-r * .6},${30 + r * .2} q0,${r * .5} ${r * .4},${r * .7}" stroke="#fff" stroke-width="3" fill="none" opacity=".45"/></g>`).join('')}
    ${[[540, 80, 70], [600, 80, 56], [700, 80, 66]].map(([x, y, l]) => `<path d="M${x},${y} v${l}" stroke="#6a6a7a" stroke-width="4"/><ellipse cx="${x}" cy="${y + l + 6}" rx="10" ry="8" fill="#8a8a9a"/>`).join('')}
    <path d="M0,520 H1200 V675 H0Z" fill="#8a4a32"/>
    ${Array.from({ length: 4 }, (_, r) => Array.from({ length: 16 }, (_, c) => (r + c) % 2 ? `<rect x="${c * 80 - 20}" y="${520 + r * 40}" width="80" height="40" fill="#a86040"/>` : '').join('')).join('')}
    <path d="M0,520 H1200 V532 H0Z" fill="#000" opacity=".25"/>
    <g transform="translate(220,530)">
      <path d="M-170,-430 H170 L130,-300 H-130Z" fill="#6a4a3a"/><path d="M-170,-430 H170 V-410 H-170Z" fill="#8a6a5a"/>
      <rect x="-50" y="-675" width="100" height="250" fill="#6a4a3a"/>
      <path d="M-150,0 V-200 Q-150,-310 0,-310 Q150,-310 150,-200 V0Z" fill="#a8583a"/>
      ${Array.from({ length: 7 }, (_, r) => Array.from({ length: 7 }, (_, c) => `<rect x="${-150 + c * 46 + (r % 2) * 23}" y="${-40 - r * 40}" width="42" height="36" rx="4" fill="#c06a44" opacity=".55"/>`).join('')).join('')}
      <path d="M-150,0 V-200 Q-150,-310 0,-310 Q150,-310 150,-200 V0" fill="none" stroke="#6a3020" stroke-width="10"/>
      <rect x="-160" y="-14" width="320" height="20" rx="4" fill="#7a4a3a"/>
      <circle cx="0" cy="-110" r="130" fill="url(#g6Ember)"/>
      <path d="M-80,-40 V-130 Q-80,-190 0,-190 Q80,-190 80,-130 V-40Z" fill="#2a1410"/>
      <path d="M-72,-40 V-128 Q-72,-180 0,-180 Q72,-180 72,-128 V-40Z" fill="#ff9a3a" opacity=".55"/>
      <path d="M-60,-46 q16,-50 30,-60 q4,26 14,30 q10,-36 28,-50 q6,40 20,48 q10,-14 8,-30 q14,30 -4,62z" fill="#ff8a2a"/>
      <path d="M-30,-46 q8,-30 18,-36 q4,20 12,22 q8,-20 16,-26 q6,24 -4,40z" fill="#ffd56b"/>
      <path d="M-80,-46 H80" stroke="#3a2a2a" stroke-width="6"/>
      ${cookieTray(0, -310, .9)}
      ${flour(110, -350, .8, true)}
    </g>
    <g transform="translate(940,520)">
      <rect x="-190" y="-60" width="380" height="20" rx="5" fill="#a26a3c"/><rect x="-190" y="-60" width="380" height="6" rx="3" fill="#c8925a"/>
      <rect x="-170" y="-40" width="18" height="140" fill="#7a4a22"/><rect x="152" y="-40" width="18" height="140" fill="#7a4a22"/>
      ${cookieTray(-80, -60, .95)}
      <ellipse cx="90" cy="-66" rx="60" ry="12" fill="#f4d8a8"/><ellipse cx="80" cy="-70" rx="40" ry="6" fill="#fbe6c0"/>
      <g transform="translate(96,-86) rotate(-8)"><rect x="-56" y="-9" width="112" height="18" rx="9" fill="#d8a06a"/><rect x="-80" y="-5" width="26" height="10" rx="5" fill="#a26a3c"/><rect x="54" y="-5" width="26" height="10" rx="5" fill="#a26a3c"/><path d="M-50,-4 h100" stroke="#fff" stroke-width="3" opacity=".5"/></g>
      <g transform="translate(170,-60)"><path d="M-30,0 L-24,-70 Q0,-84 24,-70 L30,0Z" fill="#f2ead8"/><path d="M-24,-70 Q0,-60 24,-70 L18,-86 Q0,-94 -18,-86Z" fill="#e8dcc0"/><rect x="-18" y="-46" width="36" height="20" rx="3" fill="#4f86d6"/><text x="0" y="-31" text-anchor="middle" font-family="Andika, sans-serif" font-weight="700" font-size="14" fill="#fff">MEHL</text></g>
      ${flour(130, -150, 1.1, true)}${flour(40, -210, .7)}${flour(200, -190, .6)}
    </g>
    ${cobweb(1210, -10, .7, -1)}${spider(1110, 120, .7, 120)}
    ${ghost(560, 450, .55, { mouth: 'o' })}`;

  /* ---------- 8. Nachtflug über das Dorf ---------- */
  const house = (x, y, w, h, roof = '#8a3a3a', wall = '#e8d8b8', lit = true) => `<g transform="translate(${x},${y})">
    <rect x="${-w / 2}" y="${-h}" width="${w}" height="${h}" fill="${wall}"/><rect x="${w * .15}" y="${-h}" width="${w * .35}" height="${h}" fill="#000" opacity=".18"/>
    <rect x="${w * .2}" y="${-h - w * .55}" width="${w * .14}" height="${w * .35}" fill="#6a4a3a"/>
    ${smoke(w * .27, -h - w * .58, w / 90, .5)}
    <path d="M${-w / 2 - 8},${-h} L0,${-h - w * .5} L${w / 2 + 8},${-h}Z" fill="${roof}"/>
    <path d="M${-w / 2 - 8},${-h} L0,${-h - w * .5} L${w / 2 + 8},${-h} Q0,${-h - w * .3} ${-w / 2 - 8},${-h}Z" fill="#f4f8ff"/>
    ${lit ? `<circle cx="${-w * .2}" cy="${-h * .5}" r="${w * .3}" fill="url(#g6Lamp)" opacity=".7"/>` : ''}
    <rect x="${-w * .3}" y="${-h * .65}" width="${w * .22}" height="${w * .22}" fill="${lit ? '#ffd56b' : '#4a4a6a'}"/><rect x="${w * .1}" y="${-h * .65}" width="${w * .22}" height="${w * .22}" fill="${lit ? '#ffd56b' : '#4a4a6a'}"/></g>`;
  BG.himmelsflug = () => `
    <rect width="1200" height="675" fill="url(#g6Fly)"/>
    ${H.stars(140, 1200, 520, 51)}${twinkles(16, 27, 1100, 420, 50, 20)}
    <g filter="url(#soft)">
      <path d="M-50,150 C150,60 350,170 600,100 S1000,30 1250,110 L1250,170 C1000,90 820,170 600,160 S150,130 -50,210Z" fill="url(#g3Aur)" opacity=".6"/>
      <path d="M600,60 C800,10 1000,70 1250,30 L1250,70 C1000,110 820,50 600,100Z" fill="url(#g3Aur)" opacity=".4"/>
    </g>
    ${moon(1020, 120, 52)}
    ${H.cloud(150, 330, .9, '#4a5a90', .55)}${H.cloud(1080, 380, .8, '#4a5a90', .5)}${H.cloud(620, 440, .6, '#4a5a90', .4)}
    <path d="M0,560 C150,530 300,540 450,520 S800,520 950,530 S1150,520 1200,530 V675 H0Z" fill="#8a9ac8"/>
    ${[[90, 570, 46], [180, 560, 40], [270, 572, 50], [380, 556, 44], [480, 566, 40], [700, 560, 46], [800, 570, 42], [900, 556, 48], [1010, 566, 44], [1110, 572, 40]].map(([x, y, w], i) => house(x, y, w * .9, w * .7, ['#8a3a3a', '#3a5a8a', '#5a3a6a'][i % 3], '#d8d0c0', i % 3 !== 1)).join('')}
    <g transform="translate(590,560)"><rect x="-22" y="-120" width="44" height="120" fill="#d8d0c0"/><rect x="0" y="-120" width="22" height="120" fill="#000" opacity=".15"/><path d="M-28,-120 L0,-190 L28,-120Z" fill="#3a5a8a"/><path d="M-28,-120 L0,-190 L-6,-120Z" fill="#f4f8ff" opacity=".9"/>
      ${star5(0, -204, 12, 'url(#gGold)')}<circle cx="0" cy="-204" r="26" fill="url(#g6Lamp)" opacity=".7"/><circle cx="0" cy="-80" r="10" fill="#ffd56b"/><path d="M0,-80 v-6 M0,-80 h5" stroke="#3a2a2a" stroke-width="2"/><rect x="-8" y="-40" width="16" height="22" rx="8" fill="#ffd56b"/></g>
    <path d="M0,600 C200,586 400,604 600,594 S1000,586 1200,600 V675 H0Z" fill="#c8d4ee"/>
    ${[60, 140, 330, 440, 760, 860, 1060, 1150].map((x, i) => snowPine(x, 625 + (i % 2) * 10, .35 + (i % 3) * .06)).join('')}
    ${[[240, 650, 70], [560, 660, 80], [960, 650, 70]].map(([x, y, w], i) => house(x, y, w, w * .7, ['#a8402a', '#2f5fb3', '#3f8a4a'][i], '#f2e2c4', true)).join('')}
    <path d="M0,660 C300,646 700,664 1200,652 V675 H0Z" fill="#f4f8ff"/>
    ${snowfall(60, 91, 1200, 675)}`;

  /* ---------- 9. Das große Weihnachtsfest in Maxis Burg ---------- */
  const garland = (x0, x1, y, sag = 40, n = 4) => {
    let s = '';
    const step = (x1 - x0) / n;
    for (let i = 0; i < n; i++) {
      const a = x0 + i * step, b = a + step, m = (a + b) / 2;
      s += `<path d="M${a},${y} Q${m},${y + sag * 2} ${b},${y}" stroke="#1f6a3c" stroke-width="18" fill="none" stroke-linecap="round"/><path d="M${a},${y} Q${m},${y + sag * 2} ${b},${y}" stroke="#3f9a52" stroke-width="9" fill="none" stroke-dasharray="6 10" stroke-linecap="round"/>`;
      s += [.3, .5, .7].map((t, k) => { const u = 1 - t, bx = u * u * a + 2 * u * t * m + t * t * b, by = u * u * y + 2 * u * t * (y + sag * 2) + t * t * y; return `<circle cx="${fx(bx)}" cy="${fx(by + 8)}" r="7" fill="${['#e2433b', '#ffd23f', '#4f86d6'][(i + k) % 3]}"/><circle cx="${fx(bx - 2)}" cy="${fx(by + 6)}" r="2" fill="#fff" opacity=".8"/>`; }).join('');
    }
    for (let i = 0; i <= n; i++) { const bx = x0 + i * step; s += `<path d="M${bx},${y} l-16,-12 v24z M${bx},${y} l16,-12 v24z" fill="#e2433b"/><path d="M${bx},${y} l-8,22 M${bx},${y} l8,22" stroke="#c42a26" stroke-width="5" stroke-linecap="round"/><circle cx="${bx}" cy="${y}" r="6" fill="#a82024"/>`; }
    return s;
  };
  BG.weihnachtsfest = () => `
    <rect width="1200" height="675" fill="url(#g6Party)"/>
    ${Array.from({ length: 13 }, (_, i) => `<rect x="${i * 100 - 10}" y="0" width="50" height="400" fill="#f0c890" opacity=".35"/>`).join('')}
    ${[...Array(30)].map((_, i) => { return `<circle cx="${(i * 41 + 20) % 1200}" cy="${(i * 67 % 340) + 20}" r="3" fill="#e8b070" opacity=".5"/>`; }).join('')}
    <path d="M0,380 H1200 V520 H0Z" fill="#a8683a"/><path d="M0,380 H1200 V392 H0Z" fill="#7a4a22"/>
    ${Array.from({ length: 13 }, (_, i) => `<rect x="${i * 96 + 12}" y="404" width="76" height="100" rx="4" fill="none" stroke="#7a4a22" stroke-width="3" opacity=".6"/>`).join('')}
    ${[[760, 360], [1000, 360]].map(([x, y]) => `<g transform="translate(${x},${y})">
      <path d="M-86,0 V-220 a86,86 0 0 1 172,0 V0Z" fill="#7a4a22"/>
      <path d="M-74,0 V-220 a74,74 0 0 1 148,0 V0Z" fill="#24306a"/>
      ${H.stars(10, 140, 200, x).replace(/cx="(\d+)" cy="(\d+)"/g, (m, a, b) => `cx="${a - 70}" cy="${b - 270}"`)}
      ${snowfall(22, x + 1, 140, 280, -70, -290)}
      ${snowPine(-30, -10, .3)}${snowPine(34, 0, .24)}
      <path d="M-74,0 Q-30,-30 0,-20 Q40,-34 74,-14 V0Z" fill="#f4f8ff"/>
      <path d="M0,0 V-294 M-74,-140 H74" stroke="#7a4a22" stroke-width="8"/>
      <path d="M-74,-200 q20,4 24,-24 M74,-180 q-20,4 -22,-24 M-74,-60 q22,-6 22,-30 M74,-50 q-18,-4 -20,-28" stroke="#fff" stroke-width="3" fill="none" opacity=".6"/>
      <rect x="-96" y="0" width="192" height="16" rx="4" fill="#8a5a30"/>
      ${candle(-60, 2, .55, true, '#e2433b')}${candle(60, 2, .55, true, '#e2433b')}</g>`).join('')}
    ${garland(-20, 1220, 30, 22, 6)}
    ${lights([[-20, 60], [200, 70], [420, 60], [640, 70], [860, 60], [1080, 70], [1220, 60]], 30, 4)}
    <path d="M0,520 H1200 V675 H0Z" fill="#b8784a"/>
    ${Array.from({ length: 8 }, (_, i) => `<path d="M0,${530 + i * 20} H1200" stroke="#8a5430" stroke-width="2.5" opacity=".5"/>`).join('')}
    ${Array.from({ length: 24 }, (_, i) => `<path d="M${i * 60 + (i % 2) * 30},${530 + (i % 7) * 20} v20" stroke="#8a5430" stroke-width="2.5" opacity=".5"/>`).join('')}
    <path d="M0,520 H1200 V532 H0Z" fill="#000" opacity=".18"/>
    <ellipse cx="640" cy="610" rx="300" ry="50" fill="#c42a26" opacity=".85"/><ellipse cx="640" cy="610" rx="270" ry="40" fill="none" stroke="#ffd23f" stroke-width="5" stroke-dasharray="14 10" opacity=".8"/>
    <circle cx="300" cy="380" r="260" fill="url(#g6Lamp)" opacity=".55"/>
    ${xtree(300, 600, 1.55)}
    ${present(170, 612, 70, 56, '#e2433b', '#ffd23f')}${present(240, 626, 54, 42, '#4f86d6', '#fff')}${present(360, 624, 64, 50, '#3f9a52', '#e2433b')}${present(440, 612, 46, 36, '#ffd23f', '#e2433b')}${present(110, 630, 44, 34, '#b07ad8', '#fff')}
    <g transform="translate(940,520)">
      <path d="M-200,-14 H200 L210,40 H-210Z" fill="#fff"/><path d="M-210,40 H210 L212,52 H-212Z" fill="#e2433b"/>
      ${Array.from({ length: 10 }, (_, i) => `<path d="M${-200 + i * 42},-14 l-6,54" stroke="#e2433b" stroke-width="5" opacity=".75"/>`).join('')}
      <rect x="-190" y="52" width="16" height="70" fill="#7a4a22"/><rect x="174" y="52" width="16" height="70" fill="#7a4a22"/>
      <ellipse cx="-130" cy="-18" rx="52" ry="12" fill="#e8e0d0"/>${[-160, -132, -104, -146, -118].map((cx, i) => `<path d="${starPts(cx, i < 3 ? -26 : -38, 14, 7)}" fill="#d8924a" stroke="#a05a22" stroke-width="2" stroke-linejoin="round"/><circle cx="${cx}" cy="${i < 3 ? -26 : -38}" r="2.5" fill="#fff"/>`).join('')}
      <g transform="translate(-10,-14)"><path d="M-50,-6 Q-48,40 0,40 Q48,40 50,-6Z" fill="#dff0f4" opacity=".8"/><path d="M-46,4 Q-40,34 0,34 Q40,34 46,4Z" fill="#c42a26"/><ellipse cx="0" cy="-6" rx="50" ry="10" fill="#e2543a" stroke="#dff0f4" stroke-width="4"/>
        <circle cx="-14" cy="-8" r="5" fill="#f7a823"/><circle cx="12" cy="-6" r="5" fill="#f7a823"/><path d="M20,-8 l20,-40" stroke="#c8ccd6" stroke-width="5" stroke-linecap="round"/>
        ${[-18, 4, 26].map(dx => smoke(dx, -18, .6, .5)).join('')}</g>
      ${[[70, '#e2433b'], [104, '#4f86d6']].map(([cx, c]) => `<g transform="translate(${cx},-14)"><rect x="-12" y="-28" width="24" height="28" rx="4" fill="${c}"/><path d="M12,-22 q10,0 10,8 q0,8 -10,8" stroke="${c}" stroke-width="4" fill="none"/><ellipse cx="0" cy="-28" rx="12" ry="3" fill="#9a2420"/><path d="M-6,-20 h12" stroke="#fff" stroke-width="3"/></g>`).join('')}
      <ellipse cx="160" cy="-18" rx="34" ry="9" fill="#e8e0d0"/><path d="M134,-20 q26,-30 52,0z" fill="#c8732e"/><path d="M144,-30 q10,-6 20,0" stroke="#fff" stroke-width="3" fill="none"/>
      ${candle(-60, -14, .6, true, '#fff')}${candle(40, -14, .5, true, '#e2433b')}
    </g>
    ${[[560, 240], [1150, 240]].map(([x, y]) => `<g transform="translate(${x},${y})">${wreath(0, 0, 34)}</g>`).join('')}
    ${twinkles(10, 77, 1100, 300, 50, 80)}`;

  /* =====================================================================
     ZÄHL-GEGENSTÄNDE (A.obj, viewBox 0 0 100 100)
     ===================================================================== */
  const caneD = 'M42,90 L42,34 C42,12 74,10 76,30 C77,38 72,42 68,42';
  const cane = (w = 13) => `<path d="${caneD}" stroke="#c8303a" stroke-width="${w + 3}" fill="none" stroke-linecap="round" opacity=".35"/>
    <path d="${caneD}" stroke="#fdfaf6" stroke-width="${w}" fill="none" stroke-linecap="round"/>
    <path d="${caneD}" stroke="#e2333b" stroke-width="${w}" fill="none" stroke-dasharray="8 8" stroke-dashoffset="2"/>
    <path d="M38,86 V34 C38,22 46,16 54,14" stroke="#fff" stroke-width="2.5" fill="none" stroke-linecap="round" opacity=".7"/>`;
  const bell = (c = 'url(#gGold)') => `<path d="M50,16 C34,16 28,30 28,46 C28,60 24,66 16,72 H84 C76,66 72,60 72,46 C72,30 66,16 50,16Z" fill="${c}" stroke="#b07a10" stroke-width="3" stroke-linejoin="round"/>
    <path d="M62,22 C70,30 70,44 70,52 C70,62 74,66 80,70 H70 C66,64 64,58 64,48 C64,36 62,28 56,20Z" fill="#a86a0a" opacity=".35"/>
    <path d="M36,30 C34,38 34,48 34,54" stroke="#fff6c0" stroke-width="5" fill="none" stroke-linecap="round" opacity=".85"/>
    <path d="M16,72 H84" stroke="#b07a10" stroke-width="5" stroke-linecap="round"/><path d="M22,64 H78" stroke="#fff0a8" stroke-width="3" opacity=".7"/>
    <circle cx="50" cy="80" r="8" fill="#d89a12" stroke="#a86a0a" stroke-width="2.5"/>`;
  const bow = (x, y, s = 1, c = '#e2433b') => `<g transform="translate(${x},${y}) scale(${s})"><path d="M0,0 C-8,-14 -24,-14 -22,-2 C-20,6 -8,4 0,0Z M0,0 C8,-14 24,-14 22,-2 C20,6 8,4 0,0Z" fill="${c}" stroke="#a82024" stroke-width="2"/>
    <path d="M-2,2 L-10,16 M2,2 L10,16" stroke="${c}" stroke-width="5" stroke-linecap="round"/><circle cx="0" cy="0" r="4.5" fill="#a82024"/></g>`;
  const gift = (c = '#e2433b', rc = '#ffd23f', o = {}) => `
    <rect x="16" y="40" width="68" height="50" rx="4" fill="${c}"/><rect x="58" y="40" width="26" height="50" rx="3" fill="#000" opacity=".15"/>
    <rect x="12" y="30" width="76" height="16" rx="4" fill="${c}"/><rect x="12" y="30" width="76" height="5" rx="3" fill="#fff" opacity=".25"/><rect x="60" y="30" width="28" height="16" rx="3" fill="#000" opacity=".12"/>
    ${o.dots ? [[26, 58], [40, 76], [70, 60], [30, 82], [72, 82]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3.5" fill="#fff" opacity=".8"/>`).join('') : ''}
    <rect x="44" y="30" width="12" height="60" fill="${rc}"/><path d="M46,32 V88" stroke="#fff" stroke-width="2" opacity=".5"/>
    <path d="M50,30 C38,8 18,10 24,24 C28,32 42,32 50,30Z M50,30 C62,8 82,10 76,24 C72,32 58,32 50,30Z" fill="${rc}" stroke="#000" stroke-opacity=".18" stroke-width="2.5"/>
    <path d="M48,28 C40,18 30,16 28,22 M52,28 C60,18 70,16 72,22" stroke="#000" stroke-opacity=".15" stroke-width="2" fill="none"/>
    <circle cx="50" cy="30" r="6" fill="${rc}" stroke="#000" stroke-opacity=".18" stroke-width="2"/>`;
  const candleI = (c = '#e2433b') => `<circle cx="50" cy="24" r="22" fill="url(#g6Lamp)"/>
    <ellipse cx="50" cy="86" rx="30" ry="7" fill="#c8961e"/><path d="M20,86 q30,12 60,0 v4 q-30,12 -60,0z" fill="#8a5a14"/>
    <rect x="38" y="38" width="24" height="48" rx="4" fill="${c}"/><rect x="53" y="38" width="9" height="48" rx="3" fill="#000" opacity=".16"/>
    <path d="M38,40 q0,12 4,16 q3,-2 2,-16z" fill="${c}" stroke="#fff" stroke-opacity=".35" stroke-width="1.5"/><path d="M42,44 V80" stroke="#fff" stroke-width="3" opacity=".45" stroke-linecap="round"/>
    <path d="M50,38 v-6" stroke="#3a2a1a" stroke-width="2.5"/>
    <path d="M50,8 C60,18 60,28 54,32 C50,34 46,33 44,30 C40,24 44,16 50,8Z" fill="#ffa83a"/><path d="M50,18 C54,24 54,28 51,30 C49,31 47,30 46,28 C45,25 47,22 50,18Z" fill="#fff2a0"/>`;
  const lanternI = (c = '#e2433b') => `<circle cx="50" cy="56" r="40" fill="url(#g6Lamp)" opacity=".8"/>
    <path d="M50,6 V20" stroke="#3a2a2a" stroke-width="3"/>
    <rect x="40" y="18" width="20" height="9" rx="2" fill="#3a2a2a"/><rect x="40" y="82" width="20" height="8" rx="2" fill="#3a2a2a"/>
    <ellipse cx="50" cy="55" rx="34" ry="30" fill="${c}"/><ellipse cx="45" cy="52" rx="20" ry="17" fill="#ffd27a" opacity=".8"/>
    <path d="M16,55 h68 M19,42 q31,-7 62,0 M19,68 q31,7 62,0" stroke="#a8201c" stroke-width="2" fill="none" opacity=".55"/>
    <path d="M50,25 V85 M32,28 q-9,27 0,54 M68,28 q9,27 0,54" stroke="#a8201c" stroke-width="2" fill="none" opacity=".5"/>
    <path d="M48,90 v8 M52,90 v6" stroke="#f0b429" stroke-width="3" stroke-linecap="round"/>`;
  const ghostI = (mouth = 'o') => `<path d="M20,88 C16,60 18,14 50,14 C82,14 84,60 80,88 Q73.3,96 66.7,88 Q60,96 53.3,88 Q46.7,96 40,88 Q33.3,96 26.7,88 Q23,94 20,88Z" fill="url(#g6Ghost)" stroke="#a898d8" stroke-width="3" stroke-linejoin="round"/>
    <path d="M62,20 C76,28 82,54 80,88 Q73.3,96 66.7,88 C70,60 70,36 62,20Z" fill="#b8acdc" opacity=".45"/>
    <path d="M20,52 q-12,2 -14,-10 q8,0 14,-2z M80,48 q12,-4 14,-16 q-10,2 -14,6z" fill="url(#g6Ghost)" stroke="#a898d8" stroke-width="2.5" stroke-linejoin="round"/>
    <ellipse cx="39" cy="44" rx="6" ry="8" fill="#2a1c3a"/><ellipse cx="61" cy="44" rx="6" ry="8" fill="#2a1c3a"/><circle cx="41" cy="41" r="2.4" fill="#fff"/><circle cx="63" cy="41" r="2.4" fill="#fff"/>
    <ellipse cx="29" cy="56" rx="6" ry="4" fill="#f6a0c0" opacity=".75"/><ellipse cx="71" cy="56" rx="6" ry="4" fill="#f6a0c0" opacity=".75"/>
    ${mouth === 'o' ? `<ellipse cx="50" cy="60" rx="5" ry="6" fill="#5a3a5a"/>` : `<path d="M42,57 q8,9 16,0" stroke="#5a3a5a" stroke-width="3" fill="none" stroke-linecap="round"/>`}
    <path d="M30,30 C34,22 40,19 46,18" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round"/>`;
  const stocking = () => `<path d="M36,12 h34 v44 c0,16 -4,28 -22,32 c-12,2 -26,0 -30,-10 c-4,-12 8,-18 18,-22 V12Z" fill="#d8323a"/>
    <path d="M70,40 v16 c0,16 -4,28 -22,32 c8,-8 12,-20 12,-34 V40Z" fill="#000" opacity=".15"/>
    <path d="M18,80 c-4,-12 8,-18 18,-22 l4,10 c-8,4 -14,8 -12,16 c-4,0 -8,-2 -10,-4z" fill="#3f9a52"/>
    <path d="M58,74 c6,6 8,10 6,14 c-6,0 -12,0 -16,0 c6,-4 10,-8 10,-14z" fill="#3f9a52"/>
    ${[[44, 40], [58, 50], [46, 62]].map(([x, y]) => `<path d="${starPts(x, y, 5, 2.4)}" fill="#ffd23f"/>`).join('')}
    <rect x="30" y="8" width="46" height="18" rx="7" fill="#fff"/>${[34, 42, 50, 58, 66, 72].map((x, i) => `<circle cx="${x}" cy="${i % 2 ? 9 : 25}" r="4" fill="#fff"/>`).join('')}
    <rect x="30" y="8" width="46" height="18" rx="7" fill="none" stroke="#d8d8e4" stroke-width="2"/>
    <path d="M70,8 q8,-8 12,0" stroke="#3a2a2a" stroke-width="3" fill="none"/>`;
  const XOBJ = {
    keks: () => `${sh(50, 92, 32, 4)}<path d="${starPts(50, 52, 40, 20)}" fill="#a05a22" stroke="#a05a22" stroke-width="10" stroke-linejoin="round"/>
      <path d="${starPts(50, 52, 40, 20)}" fill="#e8a45a" stroke="#e8a45a" stroke-width="5" stroke-linejoin="round"/>
      <path d="${starPts(50, 52, 30, 15)}" fill="none" stroke="#fffaf0" stroke-width="3.5" stroke-linejoin="round" stroke-dasharray="5 3"/>
      ${[[50, 30, '#e2433b'], [36, 50, '#3f9a52'], [64, 50, '#4f86d6'], [42, 66, '#ffd23f'], [58, 66, '#e2433b'], [50, 52, '#fff']].map(([x, y, c]) => `<circle cx="${x}" cy="${y}" r="3.2" fill="${c}"/>`).join('')}
      <path d="M34,38 L44,34" stroke="#f8d0a0" stroke-width="3" stroke-linecap="round" opacity=".8"/>`,
    kugel: (o = {}) => { const c = o.color || '#e2433b'; return `${sh(50, 94, 26, 4)}<path d="M50,6 q-8,0 -8,6" stroke="#c88a12" stroke-width="2.5" fill="none"/>
      <rect x="42" y="12" width="16" height="12" rx="2" fill="url(#gGold)" stroke="#a86a0a" stroke-width="2"/><path d="M44,15 v6 M48,15 v6 M52,15 v6 M56,15 v6" stroke="#a86a0a" stroke-width="1.2"/>
      <circle cx="50" cy="56" r="34" fill="${c}"/><path d="M50,22 a34,34 0 0 1 0,68 a26,34 0 0 0 0,-68z" fill="#000" opacity=".15"/>
      <path d="M17,48 q33,14 66,0 M18,64 q32,14 64,0" stroke="#fff" stroke-width="4" fill="none" opacity=".85"/>
      ${[24, 37, 50, 63, 76].map((x, i) => `<circle cx="${x}" cy="${56 + (i === 0 || i === 4 ? -1 : 3)}" r="2.6" fill="#ffd23f"/>`).join('')}
      <ellipse cx="36" cy="38" rx="9" ry="6" fill="#fff" opacity=".7" transform="rotate(-35 36 38)"/><circle cx="31" cy="48" r="2.5" fill="#fff" opacity=".7"/>`; },
    geschenk: (o = {}) => `${sh(50, 92, 38, 5)}${gift(o.color || '#e2433b', o.ribbon || '#ffd23f')}`,
    kerze: (o = {}) => candleI(o.color || '#e2433b'),
    glocke: () => `${sh(50, 92, 30, 4)}${bell()}${bow(50, 14, .9)}`,
    zuckerstange: () => `${sh(46, 93, 16, 3)}${cane(13)}${bow(42, 56, .6, '#3f9a52')}`,
    laterne: (o = {}) => lanternI(o.color || '#e2433b'),
    geistlein: () => `<circle cx="50" cy="50" r="46" fill="url(#g6Blue)" opacity=".6"/>${ghostI('o')}`,
    socke: stocking
  };
  const oldObj6 = A.obj;
  A.obj = (name, opt = {}) => {
    if (!XOBJ[name]) return oldObj6(name, opt);
    let inner = XOBJ[name](opt);
    if (opt.gone) inner = `<g opacity=".3">${inner}</g><path d="M24,24 L76,76 M76,24 L24,76" stroke="#8a7a6a" stroke-width="7" stroke-linecap="round" opacity=".55"/>`;
    return wrap('0 0 100 100', inner);
  };

  /* =====================================================================
     WORT-BILDER (A.I, viewBox 0 0 100 100)
     ===================================================================== */
  const W = {};
  W.KEKS = `${sh(50, 90, 36, 5)}<path d="M50,14 C72,14 88,30 88,52 C88,60 84,66 80,68 C76,62 68,62 66,68 C62,66 58,70 60,76 C58,82 62,86 66,86 C61,88 56,90 50,90 C28,90 12,74 12,52 C12,30 28,14 50,14Z" fill="#d89a52" stroke="#a8682a" stroke-width="3"/>
    <path d="M22,40 C28,26 40,20 52,20" stroke="#f4cc8a" stroke-width="5" fill="none" stroke-linecap="round" opacity=".8"/>
    ${[[34, 36], [56, 32], [30, 58], [48, 52], [70, 44], [42, 74], [60, 66], [24, 48]].map(([x, y], i) => `<ellipse cx="${x}" cy="${y}" rx="${i % 2 ? 4.5 : 5.5}" ry="4" fill="#5a3218" transform="rotate(${i * 30} ${x} ${y})"/>`).join('')}
    ${[[82, 70], [72, 88], [90, 80]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2" fill="#d89a52"/>`).join('')}`;
  W.NUSS = `${sh(52, 92, 38, 5)}
    <path d="M34,34 C16,34 10,50 12,64 C14,80 24,88 36,88 C50,88 60,78 60,62 C60,46 52,34 34,34Z" fill="#c8925a" stroke="#8a5a2a" stroke-width="2.5"/>
    <path d="M36,35 C32,46 40,54 34,64 C30,72 38,80 36,88" stroke="#8a5a2a" stroke-width="4" fill="none" stroke-linecap="round"/>
    <path d="M20,50 q6,4 2,10 q-4,6 2,12 M26,44 q4,-2 6,2 M46,46 q-6,4 -2,10 q4,6 -2,12 M50,64 q4,4 0,10 M22,76 q4,2 6,6" stroke="#9a6a3a" stroke-width="2" fill="none" stroke-linecap="round" opacity=".8"/>
    <path d="M18,52 C20,44 24,40 30,38" stroke="#ecc08a" stroke-width="3.5" fill="none" stroke-linecap="round" opacity=".9"/>
    <path d="M72,28 C62,28 53,44 54,60 C54,74 62,84 72,84 C82,84 91,74 90,60 C90,44 82,28 72,28Z" fill="#a8642a" stroke="#6e3a14" stroke-width="2.5"/>
    <path d="M78,30 C86,40 90,50 88,66 C86,76 80,82 74,84 C82,72 84,52 78,30Z" fill="#000" opacity=".15"/>
    <path d="M56,70 C60,80 84,80 88,70 C84,86 60,86 56,70Z" fill="#e8d0a0" stroke="#b8945a" stroke-width="1.5"/>
    <path d="M60,48 C61,40 65,34 70,32" stroke="#e0a070" stroke-width="3.5" fill="none" stroke-linecap="round" opacity=".9"/>
    <path d="M72,28 l-1,-6" stroke="#6e3a14" stroke-width="3" stroke-linecap="round"/>`;
  W.GEIST = `<circle cx="50" cy="52" r="48" fill="url(#g6Blue)" opacity=".5"/>${ghostI('smile')}`;
  W.KERZE = candleI('#e2433b');
  W.GLOCKE = `${sh(50, 92, 30, 4)}${bell()}${bow(50, 14, .9)}<path d="M84,34 q5,5 3,12 M89,26 q8,9 5,22 M16,34 q-5,5 -3,12 M11,26 q-8,9 -5,22" stroke="#d89a12" stroke-width="3" fill="none" stroke-linecap="round" opacity=".7"/>`;
  W.MUETZE = `${sh(50, 92, 36, 4)}
    <path d="M14,70 C12,40 28,22 50,22 C72,22 88,40 86,70Z" fill="#e2433b"/>
    <path d="M62,24 C78,30 88,46 86,70 H74 C76,50 72,36 62,24Z" fill="#000" opacity=".15"/>
    <path d="M17,52 Q50,44 84,52 M15,62 Q50,54 85,62" stroke="#fff" stroke-width="5" fill="none"/>
    ${[22, 32, 42, 52, 62, 72, 80].map(x => `<path d="M${x},40 l3,-4 l3,4" stroke="#fff" stroke-width="2.5" fill="none" stroke-linecap="round"/>`).join('')}
    <path d="M26,32 C32,26 40,24 46,24" stroke="#ff9a8a" stroke-width="4" fill="none" stroke-linecap="round" opacity=".8"/>
    <rect x="10" y="66" width="80" height="20" rx="8" fill="#f4f0e8"/>${Array.from({ length: 10 }, (_, i) => `<path d="M${16 + i * 7.6},68 v16" stroke="#d8d0c0" stroke-width="2.5" stroke-linecap="round"/>`).join('')}
    <circle cx="50" cy="16" r="12" fill="#fff"/>${[[42, 12], [56, 10], [46, 22], [58, 20], [50, 8]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="5" fill="#f8f6f0"/>`).join('')}<circle cx="54" cy="18" r="6" fill="#e6e2d8" opacity=".6"/>`;
  W.PAKET = `${sh(50, 92, 40, 5)}
    <path d="M12,40 L50,28 L88,40 L50,52Z" fill="#e0b070"/>
    <path d="M12,40 L50,52 V92 L12,80Z" fill="#c8924a"/><path d="M88,40 L50,52 V92 L88,80Z" fill="#a8743a"/>
    <path d="M12,40 L50,52 L88,40" stroke="#8a5a24" stroke-width="2" fill="none" opacity=".6"/>
    <path d="M31,46 L69,34 M31,34 L69,46" stroke="#e2d0a8" stroke-width="3.5"/>
    <path d="M31,46 V86 M69,46 V86" stroke="#e2d0a8" stroke-width="3.5"/>
    <path d="M50,40 c-8,-10 -16,-6 -12,0 c2,2 6,2 12,0z M50,40 c8,-10 16,-6 12,0 c-2,2 -6,2 -12,0z" fill="none" stroke="#e2d0a8" stroke-width="3"/>
    <rect x="56" y="58" width="24" height="16" rx="2" fill="#fffaf0" transform="skewY(-17) translate(0,18)"/>
    <path d="M60,72 h14 M60,77 h10" stroke="#8a8a9a" stroke-width="2" transform="skewY(-17) translate(0,18)"/>
    <path d="M16,46 L44,55" stroke="#f0cc90" stroke-width="3" opacity=".7" stroke-linecap="round"/>`;
  W.ENGEL = `
    <path d="M40,52 C24,36 8,38 6,50 C4,62 16,70 34,66 C22,72 14,80 22,86 C30,90 40,78 44,66Z" fill="#fff" stroke="#c8d4ea" stroke-width="2.5"/>
    <path d="M60,52 C76,36 92,38 94,50 C96,62 84,70 66,66 C78,72 86,80 78,86 C70,90 60,78 56,66Z" fill="#fff" stroke="#c8d4ea" stroke-width="2.5"/>
    <path d="M14,50 q8,-6 18,0 M14,60 q10,-4 20,2 M86,50 q-8,-6 -18,0 M86,60 q-10,-4 -20,2" stroke="#c8d4ea" stroke-width="2" fill="none"/>
    <path d="M50,48 L72,94 H28Z" fill="#cfe4fb"/><path d="M50,48 L62,94 H72Z" fill="#9cc4ee" opacity=".6"/>
    <path d="M30,92 H70" stroke="#ffd23f" stroke-width="3"/>
    <path d="M42,60 q-10,8 -8,18 M58,60 q10,8 8,18" stroke="#cfe4fb" stroke-width="7" fill="none" stroke-linecap="round"/>
    <circle cx="34" cy="78" r="4" fill="#f6d2b8"/><circle cx="66" cy="78" r="4" fill="#f6d2b8"/>
    <circle cx="50" cy="38" r="15" fill="#f6d2b8"/>
    <path d="M35,38 C32,22 44,18 50,20 C58,18 68,22 65,38 C62,30 58,28 54,30 C50,26 44,28 42,32 C40,32 36,34 35,38Z" fill="#f2c84a"/>
    <circle cx="36" cy="36" r="5" fill="#f2c84a"/><circle cx="64" cy="36" r="5" fill="#f2c84a"/>
    <ellipse cx="50" cy="12" rx="16" ry="5" fill="none" stroke="#f0b429" stroke-width="4"/><ellipse cx="50" cy="12" rx="16" ry="5" fill="none" stroke="#fff6c0" stroke-width="1.5"/>
    <circle cx="44" cy="40" r="2.6" fill="#2a1c10"/><circle cx="56" cy="40" r="2.6" fill="#2a1c10"/>
    <path d="M45,46 q5,5 10,0" stroke="#a84a3a" stroke-width="2.2" fill="none" stroke-linecap="round"/>
    <circle cx="39" cy="45" r="3" fill="#f28b82" opacity=".6"/><circle cx="61" cy="45" r="3" fill="#f28b82" opacity=".6"/>
    <path d="${starPts(50, 70, 7, 3.2)}" fill="url(#gGold)"/>`;
  W.STERN = `<circle cx="50" cy="52" r="44" fill="url(#g6Lamp)" opacity=".6"/>
    <path d="${starPts(50, 54, 42, 19)}" fill="url(#gGold)" stroke="#c88a12" stroke-width="4" stroke-linejoin="round"/>
    <path d="M38,38 L46,24" stroke="#fff8d0" stroke-width="4" stroke-linecap="round" opacity=".8"/>
    ${sparkle(86, 18, 7, '#ffe58a')}${sparkle(14, 84, 5, '#ffe58a')}`;
  W.SOCKE = `${sh(46, 93, 28, 4)}
    <path d="M30,8 H62 V54 C62,62 66,66 74,70 C86,76 88,90 76,92 H40 C30,92 26,84 30,76 C32,70 30,64 30,56Z" fill="#4f86d6"/>
    <path d="M30,22 H62 M30,36 H62 M30,50 H62" stroke="#ffd23f" stroke-width="7"/>
    <path d="M62,54 C62,62 66,66 74,70 C86,76 88,90 76,92 H64 C72,86 72,76 62,70Z" fill="#000" opacity=".12"/>
    <path d="M30,76 C26,84 30,92 40,92 H48 C42,88 40,82 42,76Z" fill="#e2433b"/>
    <path d="M74,70 C86,76 88,90 76,92 H68 C74,86 76,78 70,72Z" fill="#e2433b"/>
    <rect x="27" y="4" width="38" height="12" rx="4" fill="#e2433b"/><path d="M32,6 v8 M38,6 v8 M44,6 v8 M50,6 v8 M56,6 v8 M62,6 v8" stroke="#a82024" stroke-width="2"/>
    <path d="M36,24 V60" stroke="#fff" stroke-width="3" opacity=".35" stroke-linecap="round"/>`;
  W.SACK = `${sh(50, 92, 38, 5)}
    <path d="M36,28 C20,34 10,56 12,72 C14,88 30,92 50,92 C70,92 86,88 88,72 C90,56 80,34 64,28Z" fill="#c8302e"/>
    <path d="M64,28 C80,34 90,56 88,72 C86,86 74,90 62,92 C76,80 80,56 64,28Z" fill="#000" opacity=".16"/>
    <path d="M24,50 C20,60 20,72 24,80" stroke="#f08a7a" stroke-width="5" fill="none" stroke-linecap="round" opacity=".6"/>
    <path d="M36,28 C30,20 32,10 40,14 C44,6 56,6 60,14 C68,10 70,20 64,28Z" fill="#e2433b"/>
    <rect x="34" y="24" width="32" height="8" rx="4" fill="#d8b070"/><path d="M50,28 q-12,10 -10,18 M50,28 q10,10 14,14" stroke="#d8b070" stroke-width="3.5" fill="none" stroke-linecap="round"/>
    <rect x="42" y="2" width="16" height="14" rx="2" fill="#4f86d6" transform="rotate(-12 50 9)"/><path d="M50,2 v14" stroke="#ffd23f" stroke-width="3" transform="rotate(-12 50 9)"/>
    ${[[34, 62], [60, 56], [48, 76], [70, 74]].map(([x, y]) => `<path d="${starPts(x, y, 5, 2.4)}" fill="#ffd23f"/>`).join('')}`;
  W.RENTIER = `${sh(56, 92, 32, 4)}<g transform="translate(4,6) scale(.93)">
    <path d="M44,66 V88 M52,68 V88 M68,68 V88 M76,66 V88" stroke="#6b3f20" stroke-width="7" stroke-linecap="round"/>
    <path d="M44,88 v3 M52,88 v3 M68,88 v3 M76,88 v3" stroke="#2a1a10" stroke-width="7"/>
    <path d="M86,52 q8,-4 6,-10 q-6,0 -8,6z" fill="#f4ead8"/>
    <ellipse cx="62" cy="58" rx="28" ry="16" fill="#9a5e30"/><ellipse cx="60" cy="66" rx="18" ry="6" fill="#d8a874" opacity=".8"/>
    <path d="M40,54 C34,46 30,40 30,32 L42,30 C42,38 44,44 50,50Z" fill="#9a5e30"/>
    <path d="M30,32 C32,22 38,24 40,30 L34,36Z" fill="#d8a874" opacity=".6"/>
    <path d="M30,20 C26,10 20,6 14,4 M26,12 L18,14 M33,20 C36,10 42,6 48,4 M38,12 L46,14 M25,8 L22,2 M41,8 L44,2" stroke="#c09a68" stroke-width="4" fill="none" stroke-linecap="round"/>
    <ellipse cx="30" cy="30" rx="12" ry="10" fill="#a8683a"/>
    <ellipse cx="20" cy="35" rx="10" ry="7" fill="#c88a52"/>
    <ellipse cx="42" cy="24" rx="7" ry="4" fill="#9a5e30" transform="rotate(-20 42 24)"/><ellipse cx="42" cy="24" rx="4" ry="2" fill="#f2b0a0" transform="rotate(-20 42 24)"/>
    <ellipse cx="18" cy="24" rx="6" ry="3.5" fill="#9a5e30" transform="rotate(30 18 24)"/>
    <circle cx="11" cy="35" r="10" fill="url(#g6Lamp)" opacity=".9"/><circle cx="11" cy="35" r="5.5" fill="#e2333b"/><circle cx="9.5" cy="33" r="1.8" fill="#fff" opacity=".8"/>
    <circle cx="29" cy="28" r="3" fill="#1a1a1a"/><circle cx="30" cy="27" r="1" fill="#fff"/>
    <path d="M16,40 q4,3 8,1" stroke="#5a3218" stroke-width="1.8" fill="none" stroke-linecap="round"/>
    <path d="M34,48 Q40,54 46,50" stroke="#e2433b" stroke-width="4" fill="none" stroke-linecap="round"/><circle cx="40" cy="53" r="3.5" fill="url(#gGold)"/></g>`;
  W.SCHLITTEN = `${sh(52, 92, 40, 4)}
    <path d="M6,80 H76 C90,80 96,72 94,62 C93,56 86,56 86,62" stroke="#d89a12" stroke-width="5" fill="none" stroke-linecap="round"/>
    <path d="M22,68 V80 M44,68 V80 M66,68 V80" stroke="#b07a10" stroke-width="4"/>
    <path d="M8,30 C8,22 16,20 22,22 L30,26 C34,28 34,34 34,40 V46 H66 C76,46 80,40 82,34 C84,26 92,24 94,32 C96,40 90,44 88,46 C84,62 74,70 60,70 H20 C12,70 8,64 8,56Z" fill="#d8323a"/>
    <path d="M8,30 C8,22 16,20 22,22 L30,26 C26,30 24,40 24,56 V70 H20 C12,70 8,64 8,56Z" fill="#a82024" opacity=".5"/>
    <path d="M12,56 H86" stroke="#ffd23f" stroke-width="3.5"/><path d="M34,46 H70" stroke="#ffd23f" stroke-width="2.5"/>
    <path d="M90,36 q-6,-4 -4,-10" stroke="#ffd23f" stroke-width="2.5" fill="none" stroke-linecap="round"/>
    <path d="M14,30 C14,26 18,26 22,28" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round" opacity=".6"/>
    <rect x="44" y="30" width="16" height="16" rx="2" fill="#3f9a52"/><path d="M52,30 v16" stroke="#ffd23f" stroke-width="3"/>
    <rect x="58" y="34" width="12" height="12" rx="2" fill="#4f86d6"/><path d="M64,34 v12" stroke="#fff" stroke-width="2.5"/>`;
  W.GESCHENK = `${sh(50, 92, 38, 5)}${gift('#3f9a52', '#e2433b', { dots: true })}`;
  W.LATERNE = `<path d="M84,10 L58,30" stroke="#8a5a30" stroke-width="5" stroke-linecap="round"/><path d="M58,30 Q52,24 50,20" stroke="#3a2a2a" stroke-width="2" fill="none"/>
    <g transform="translate(0,4)"><circle cx="50" cy="60" r="38" fill="url(#g6Lamp)" opacity=".8"/>
    <rect x="34" y="20" width="32" height="7" rx="2" fill="#3a2a2a"/><rect x="34" y="86" width="32" height="7" rx="2" fill="#3a2a2a"/>
    <path d="M20,30 C20,26 26,26 34,26 H66 C74,26 80,26 80,30 V84 C80,88 74,88 66,88 H34 C26,88 20,88 20,84Z" fill="#f7a823"/>
    <path d="M22,32 C30,28 70,28 78,32 V82 C70,86 30,86 22,82Z" fill="#ffd56b" opacity=".75"/>
    <circle cx="44" cy="52" r="4" fill="#c8601a"/><circle cx="58" cy="52" r="4" fill="#c8601a"/><path d="M42,64 q9,9 18,0" stroke="#c8601a" stroke-width="3.5" fill="none" stroke-linecap="round"/>
    ${[[30, 40], [70, 40], [30, 76], [70, 76]].map(([x, y]) => `<path d="${starPts(x, y, 4.5, 2)}" fill="#e2433b"/>`).join('')}
    <path d="M50,20 V8 M34,20 Q50,2 66,20" stroke="#3a2a2a" stroke-width="2" fill="none"/></g>`;
  W.TANNE = `${sh(50, 93, 30, 4)}<rect x="44" y="76" width="12" height="16" fill="#6b3f20"/>
    <path d="M50,6 L20,44 H34 L14,66 H30 L8,84 H92 L70,66 H86 L66,44 H80Z" fill="#2f7a44" stroke="#1f5a34" stroke-width="2.5" stroke-linejoin="round"/>
    <path d="M50,6 L20,44 H34 L14,66 H30 L8,84 H50Z" fill="#4faa5e"/>
    <path d="M44,20 L34,34 M38,52 L26,62 M34,72 L22,80" stroke="#8fd48a" stroke-width="3" stroke-linecap="round" opacity=".8"/>`;
  W.KAMIN = `
    <rect x="10" y="24" width="80" height="70" fill="#b8583a"/>
    ${Array.from({ length: 6 }, (_, r) => Array.from({ length: 5 }, (_, c) => `<rect x="${10 + c * 17 + (r % 2) * 8 - 4}" y="${34 + r * 10}" width="15" height="8" rx="1" fill="#d06a44" opacity=".75"/>`).join('')).join('')}
    <rect x="4" y="18" width="92" height="10" rx="2" fill="#7a4a22"/><rect x="4" y="18" width="92" height="3" rx="1" fill="#a26a3c"/>
    <path d="M28,94 V64 Q28,46 50,46 Q72,46 72,64 V94Z" fill="#2a1410"/>
    <circle cx="50" cy="78" r="22" fill="url(#g6Ember)"/>
    <path d="M34,90 l30,-8 l3,5 l-30,8z M66,90 l-30,-8 l-3,5 l30,8z" fill="#6b3f20"/>
    <path d="M36,86 C34,74 40,66 44,58 C46,66 50,68 50,74 C52,66 56,60 58,54 C62,64 66,72 64,86Z" fill="#ff8a2a"/>
    <path d="M42,86 C42,78 46,74 48,68 C50,74 54,76 54,80 C56,76 58,74 58,72 C60,78 60,82 58,86Z" fill="#ffd56b"/>
    <path d="M84,22 v8" stroke="#5a3a22" stroke-width="2"/><path d="M78,30 h12 v12 c0,6 -2,10 -8,10 c-4,0 -8,-2 -8,-4 c0,-4 4,-4 4,-6z" fill="#e2433b"/><rect x="77" y="28" width="14" height="5" rx="2" fill="#fff"/>
    ${[24, 36, 48, 60, 72].map((x, i) => `<circle cx="${x}" cy="${i % 2 ? 12 : 10}" r="3.5" fill="${['#e2433b', '#ffd23f', '#3f9a52'][i % 3]}"/>`).join('')}<path d="M18,10 Q48,18 78,10" stroke="#2f7a44" stroke-width="3" fill="none"/>`;
  W.PUNSCH = `${sh(46, 92, 34, 4)}
    <path d="M38,30 q-8,-8 0,-16 q8,-8 0,-14 M52,30 q-8,-8 0,-16 q8,-8 0,-14" stroke="#c8c4d8" stroke-width="3.5" fill="none" stroke-linecap="round" opacity=".8"/>
    <path d="M70,46 C88,44 90,74 70,76" stroke="#2f5fb3" stroke-width="8" fill="none" stroke-linecap="round"/>
    <path d="M18,34 H74 V78 C74,88 66,92 58,92 H34 C26,92 18,88 18,78Z" fill="#4f86d6"/>
    <path d="M60,34 H74 V78 C74,88 66,92 58,92 C64,86 64,80 64,74Z" fill="#000" opacity=".15"/>
    <ellipse cx="46" cy="36" rx="28" ry="7" fill="url(#g6Punch)" stroke="#2f5fb3" stroke-width="4"/>
    <path d="${starPts(40, 64, 12, 5.5)}" fill="#fff"/><path d="${starPts(40, 64, 12, 5.5)}" fill="none" stroke="#ffd23f" stroke-width="2"/>
    <path d="M24,44 V80" stroke="#fff" stroke-width="3.5" opacity=".4" stroke-linecap="round"/>
    <g transform="translate(62,34)"><circle r="12" fill="#f7a823"/><circle r="9.5" fill="#ffc84a"/>${[0, 60, 120].map(a => `<path d="M${fx(Math.cos(a * Math.PI / 180) * 9)},${fx(Math.sin(a * Math.PI / 180) * 9)} L${fx(-Math.cos(a * Math.PI / 180) * 9)},${fx(-Math.sin(a * Math.PI / 180) * 9)}" stroke="#f7a823" stroke-width="1.5"/>`).join('')}</g>
    <path d="M30,38 L22,8" stroke="#8a4a1e" stroke-width="5" stroke-linecap="round"/><path d="M30,38 L22,8" stroke="#a86a3a" stroke-width="2" stroke-linecap="round"/>`;
  Object.keys(W).forEach(k => { if (!I[k]) I[k] = box('0 0 100 100') + W[k]; });

  // Bausteine für die Geschichte (z. B. Baum im Thronsaal über opt.extra einblenden – Koordinaten wie im Hintergrund)
  A.xmas = { ghost, candle, lantern, cobweb, spider, wreath, lights, snowman, xtree, present, snowPine, bareTree, moon, star5, sparkle };

})();
