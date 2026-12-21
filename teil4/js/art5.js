/* Teil 4: Die Geister-Weihnacht – Weihnachtsmann, Rentier Komet, liebe Geister, Schlitten, Winterkarte.
   Gleicher Malstil wie art.js / art2.js / art3.js – Licht von oben links. Wird nach art4.js geladen.
   Alle Geister sind rund, weich und lieb – nichts zum Fürchten. */
(function () {
  const A = window.ART, F = A.F, H = A.h;

  /* ---------- kleine Helfer ---------- */
  const shade = (hex, amt) => {
    if (!/^#[0-9a-f]{6}$/i.test(hex || '')) hex = '#888888';
    let n = parseInt(hex.slice(1), 16), r = n >> 16, g = (n >> 8) & 255, b = n & 255;
    const f = v => Math.max(0, Math.min(255, Math.round(amt < 0 ? v * (1 + amt) : v + (255 - v) * amt)));
    return '#' + ((1 << 24) + (f(r) << 16) + (f(g) << 8) + f(b)).toString(16).slice(1);
  };
  const wrap = (vb, inner) => `<svg viewBox="${vb}" aria-hidden="true"><g filter="url(#wc)">${inner}</g></svg>`;
  const fx = v => (+v).toFixed(1);
  const rnd = seed => { let s = seed; return () => (s = (s * 9301 + 49297) % 233280) / 233280; };
  const star5 = (x, y, r, c = 'url(#gGold)', extra = '') => {
    let d = '';
    for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? r * .45 : r; d += (i ? 'L' : 'M') + fx(x + Math.cos(a) * rr) + ',' + fx(y + Math.sin(a) * rr); }
    return `<path d="${d}Z" fill="${c}" ${extra}/>`;
  };
  const sparkle = (x, y, r, c = '#fff', o = 1) => `<path d="M${x},${y - r} Q${fx(x + r * .18)},${fx(y - r * .18)} ${x + r},${y} Q${fx(x + r * .18)},${fx(y + r * .18)} ${x},${y + r} Q${fx(x - r * .18)},${fx(y + r * .18)} ${x - r},${y} Q${fx(x - r * .18)},${fx(y - r * .18)} ${x},${y - r}Z" fill="${c}" opacity="${o}"/>`;
  const bz = (P, t) => { const u = 1 - t; return [0, 1].map(k => u * u * u * P[0][k] + 3 * u * u * t * P[1][k] + 3 * u * t * t * P[2][k] + t * t * t * P[3][k]); };
  // gebogener, spitz zulaufender Strang (Geisterschweif, Arme, Rauch)
  const taper = (P, w0, w1, n = 22) => {
    const pts = Array.from({ length: n + 1 }, (_, i) => bz(P, i / n)), L = [], R = [];
    pts.forEach((p, i) => {
      const a = pts[Math.max(0, i - 1)], b = pts[Math.min(n, i + 1)];
      let tx = b[0] - a[0], ty = b[1] - a[1]; const l = Math.hypot(tx, ty) || 1; tx /= l; ty /= l;
      const w = (w0 + (w1 - w0) * i / n) / 2;
      L.push([p[0] - ty * w, p[1] + tx * w]); R.push([p[0] + ty * w, p[1] - tx * w]);
    });
    const f = q => fx(q[0]) + ',' + fx(q[1]), e = fx(Math.max(1, w1 / 2));
    return 'M' + L.map(f).join(' L') + ` A${e},${e} 0 0 1 ${f(R[n])} L` + R.slice().reverse().map(f).join(' L') + 'Z';
  };
  const txt = (x, y, s, size = 26, c = '#6a5ab0', rot = 0) => `<text x="${x}" y="${y}" text-anchor="middle" font-family="Andika, sans-serif" font-weight="700" font-size="${size}" fill="${c}" transform="rotate(${rot} ${x} ${y})">${s}</text>`;
  const zz = (x, y, c = '#8a7ab8') => txt(x, y, 'z', 26, c) + txt(x + 20, y - 24, 'z', 20, c) + txt(x + 34, y - 44, 'z', 15, c);
  const drop = (x, y, s = 1, c = '#bfe6ff') => `<path d="M${x},${y} q${-7 * s},${11 * s} 0,${15 * s} q${7 * s},${-4 * s} 0,${-15 * s}z" fill="${c}" stroke="#7ab8e0" stroke-width="1.5"/>`;
  const shake = (x, y, h = 40, dir = 1) => `<path d="M${x},${y} q${8 * dir},${h / 2} 0,${h} M${x + 12 * dir},${y - 8} q${10 * dir},${h / 2 + 8} 0,${h + 16}" stroke="#9a94c4" stroke-width="4" fill="none" stroke-linecap="round" opacity=".8"/>`;
  // Kette aus weichen, runden Gliedern entlang einer Kurve
  const chain = (P, n = 10, r = 9) => {
    let s = '';
    for (let i = 0; i <= n; i++) {
      const p = bz(P, i / n), q = bz(P, Math.min(1, i / n + .02)), p0 = bz(P, Math.max(0, i / n - .02));
      const a = Math.atan2(q[1] - p0[1], q[0] - p0[0]) * 180 / Math.PI;
      s += i % 2
        ? `<ellipse cx="${fx(p[0])}" cy="${fx(p[1])}" rx="${r}" ry="${r * .3}" fill="#8a90a2" transform="rotate(${fx(a)} ${fx(p[0])} ${fx(p[1])})"/>`
        : `<ellipse cx="${fx(p[0])}" cy="${fx(p[1])}" rx="${r}" ry="${r * .62}" fill="none" stroke="#9aa0b2" stroke-width="${fx(r * .42)}" transform="rotate(${fx(a)} ${fx(p[0])} ${fx(p[1])})"/>
           <ellipse cx="${fx(p[0] - 1)}" cy="${fx(p[1] - 1.5)}" rx="${fx(r * .7)}" ry="${fx(r * .4)}" fill="none" stroke="#eef0f6" stroke-width="1.6" opacity=".8" transform="rotate(${fx(a)} ${fx(p[0])} ${fx(p[1])})"/>`;
    }
    return s;
  };
  // runder Geisterkörper mit welligem Saum
  const ghostPath = (w, top, bot, n = 4, dep = 14) => {
    const mid = top + (bot - top) * .45;
    let d = `M${-w},${bot} C${fx(-w * 1.07)},${fx(mid)} ${fx(-w * .92)},${top} 0,${top} C${fx(w * .92)},${top} ${fx(w * 1.07)},${fx(mid)} ${w},${bot}`;
    const st = 2 * w / n;
    for (let i = 0; i < n; i++) { const x0 = w - i * st, x1 = x0 - st; d += ` Q${fx(x0 - st / 2)},${fx(bot + dep * 2)} ${fx(x1)},${bot}`; }
    return d + 'Z';
  };
  const ghostBody = (d, c) => `<path d="${d}" fill="${c}"/><path d="${d}" fill="url(#g5GhostShade)"/>`;
  const present = (x, y, w, h, c = '#e2433b', rib = '#ffd23f', rot = 0) => `<g transform="translate(${x},${y}) rotate(${rot})">
    <rect x="${-w / 2}" y="${-h}" width="${w}" height="${h}" rx="4" fill="${c}"/><rect x="${w * .18}" y="${-h}" width="${w * .32}" height="${h}" fill="#000" opacity=".12"/>
    <rect x="${-w / 2 - 3}" y="${-h - 2}" width="${w + 6}" height="${h * .22}" rx="3" fill="${shade(c, .12)}"/>
    <rect x="${-w * .09}" y="${-h - 2}" width="${w * .18}" height="${h + 2}" fill="${rib}"/>
    <path d="M0,${-h - 2} c${-w * .3},${-h * .45} ${-w * .5},${-h * .05} 0,0 c${w * .3},${-h * .45} ${w * .5},${-h * .05} 0,0z" fill="${rib}" stroke="${shade(rib, -.3)}" stroke-width="1.5"/></g>`;
  const lantern = (x, y, s = 1) => `<g transform="translate(${x},${y}) scale(${s})">
    <circle cx="0" cy="14" r="60" fill="url(#g3Warm)"/>
    <path d="M0,-30 v-10 M-8,-40 a8,8 0 0 1 16,0" stroke="#6a4a22" stroke-width="4" fill="none" stroke-linecap="round"/>
    <path d="M-16,-26 h32 l-6,-6 h-20z" fill="#8a5a22"/>
    <rect x="-16" y="-26" width="32" height="40" rx="5" fill="#ffe58a" stroke="#8a5a22" stroke-width="4"/>
    <path d="M0,-24 v36 M-16,-6 h32" stroke="#8a5a22" stroke-width="2.5"/>
    <path d="M0,4 q-7,-8 0,-18 q7,10 0,18z" fill="#ff9a2a"/>
    <rect x="-19" y="14" width="38" height="7" rx="3" fill="#8a5a22"/></g>`;

  /* ---------- zusätzliche Defs ---------- */
  const defs5 = `
    <linearGradient id="g5Red" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f2604e"/><stop offset="1" stop-color="#a8221e"/></linearGradient>
    <linearGradient id="g5Fur" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#d4dce8"/></linearGradient>
    <linearGradient id="g5Sack" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#c8985e"/><stop offset="1" stop-color="#7a5230"/></linearGradient>
    <linearGradient id="g5Rein" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#bc8450"/><stop offset="1" stop-color="#7e4c28"/></linearGradient>
    <linearGradient id="g5Antler" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f8eacc"/><stop offset="1" stop-color="#c8a06a"/></linearGradient>
    <radialGradient id="g5GhostShade" cx=".34" cy=".28" r=".9"><stop offset=".42" stop-color="#7a74b8" stop-opacity="0"/><stop offset="1" stop-color="#5a54a0" stop-opacity=".42"/></radialGradient>
    <linearGradient id="g5Wisp" x1="0" y1="0" x2=".35" y2="1"><stop offset="0" stop-color="#e4e2ff"/><stop offset=".5" stop-color="#b6acf2"/><stop offset="1" stop-color="#7e70cc"/></linearGradient>
    <linearGradient id="g5Velvet" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#9c5ed4"/><stop offset="1" stop-color="#4a1f7a"/></linearGradient>
    <linearGradient id="g5Sleigh" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f0604e"/><stop offset="1" stop-color="#a01e1c"/></linearGradient>
    <linearGradient id="g5Cap" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#a8c8f2"/><stop offset="1" stop-color="#5a80c0"/></linearGradient>
    <linearGradient id="g5MapSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#141d48"/><stop offset=".4" stop-color="#2c3a7a"/><stop offset=".62" stop-color="#6e80bc"/><stop offset="1" stop-color="#b8c6e8"/></linearGradient>
    <linearGradient id="g5Snow" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#d0dcf0"/></linearGradient>
    <linearGradient id="g5KingWall" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#9a94e2"/><stop offset=".6" stop-color="#6a5cb8"/><stop offset="1" stop-color="#4a3e90"/></linearGradient>
    <linearGradient id="g5SpukWall" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#b8b0d0"/><stop offset=".6" stop-color="#8a80a8"/><stop offset="1" stop-color="#6a6088"/></linearGradient>
    <radialGradient id="g5Moon" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#fffbe0" stop-opacity=".9"/><stop offset=".5" stop-color="#fff2b0" stop-opacity=".35"/><stop offset="1" stop-color="#fff2b0" stop-opacity="0"/></radialGradient>
    <radialGradient id="g5EyeGlow" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#fff6a8" stop-opacity=".9"/><stop offset="1" stop-color="#ffe27a" stop-opacity="0"/></radialGradient>
    <radialGradient id="g5MapVig" cx=".5" cy=".5" r=".75"><stop offset=".65" stop-color="#0e1438" stop-opacity="0"/><stop offset="1" stop-color="#0e1438" stop-opacity=".45"/></radialGradient>`;
  A.defs = A.defs.replace('</defs>', defs5 + '</defs>');

  /* =====================================================================
     FIGUREN (Füße bei 0,0)
     ===================================================================== */

  /* ---------- Weihnachtsmann ---------- */
  F.santa = (o = {}) => {
    const m = o.mood || 'happy', pose = o.pose || '', skin = '#f8cfae', ink = '#3a2418';
    const sleeve = d => `<path d="${d}" stroke="#a8221e" stroke-width="32" fill="none" stroke-linecap="round"/><path d="${d}" stroke="#d8443a" stroke-width="22" fill="none" stroke-linecap="round" opacity=".8" transform="translate(-2,-2)"/>`;
    const mitt = (x, y, ang = 0, flip = 1) => `<g transform="translate(${x},${y}) rotate(${ang}) scale(${flip},1)">
      <ellipse cx="0" cy="17" rx="14" ry="15" fill="#3f8a46"/><ellipse cx="11" cy="11" rx="6" ry="8" fill="#3f8a46" transform="rotate(-20 11 11)"/><ellipse cx="-4" cy="12" rx="5" ry="7" fill="#6ab86e" opacity=".6"/>
      <rect x="-18" y="-6" width="36" height="14" rx="7" fill="url(#g5Fur)"/></g>`;
    const raisedR = pose === 'wave' || pose === 'cheer', raisedL = pose === 'cheer';
    const sackHold = o.sack && !raisedL;
    const armL = raisedL ? sleeve('M-54,-196 C-84,-206 -102,-236 -104,-268') + mitt(-104, -272, 186, -1)
      : sackHold ? sleeve('M-54,-196 C-80,-198 -96,-188 -104,-172') + mitt(-108, -168, 60, -1)
        : sleeve('M-54,-196 C-82,-180 -94,-150 -92,-118') + mitt(-92, -114, 6, -1);
    const armR = raisedR ? sleeve('M54,-196 C84,-206 102,-236 104,-268') + mitt(104, -272, 174)
      + (pose === 'wave' ? `<path d="M128,-300 q12,14 4,32 M140,-310 q18,22 6,48" stroke="#e8a23a" stroke-width="4" fill="none" stroke-linecap="round" opacity=".8"/>` : '')
      : sleeve('M54,-196 C82,-180 94,-150 92,-118') + mitt(92, -114, -6);
    const sack = o.sack ? `
      <ellipse cx="-128" cy="0" rx="74" ry="10" fill="#000" opacity=".16"/>
      ${present(-152, -150, 38, 34, '#2f8a46', '#ffd23f', -14)}${present(-104, -152, 34, 40, '#2f5fb3', '#f25c78', 10)}${present(-130, -160, 30, 26, '#f2c03a', '#e2433b', 2)}
      <path d="M-184,-4 C-206,-60 -196,-128 -156,-150 Q-128,-160 -98,-150 C-58,-128 -52,-60 -70,-4 Q-128,6 -184,-4Z" fill="url(#g5Sack)"/>
      <path d="M-184,-4 C-206,-60 -196,-128 -156,-150 Q-170,-90 -150,-4Z" fill="#fff" opacity=".12"/>
      <path d="M-160,-148 q32,14 64,0" stroke="#c8a46a" stroke-width="9" fill="none" stroke-linecap="round"/>
      <path d="M-128,-140 q-14,18 -6,34 M-128,-140 q12,16 8,30" stroke="#e2433b" stroke-width="5" fill="none" stroke-linecap="round"/>
      <rect x="-160" y="-86" width="26" height="22" rx="4" fill="#a8783e" transform="rotate(-8 -147 -75)"/><path d="M-158,-82 l20,-2 M-156,-72 l20,-3" stroke="#7a5230" stroke-width="2" stroke-dasharray="3 3"/>
      ${star5(-104, -64, 12, '#ffd23f', 'opacity=".9"')}` : '';
    let eyes, mouth, brows = `<path d="M-30,-274 q12,-9 24,-2 M6,-276 q12,-7 24,2" stroke="#fff" stroke-width="7" fill="none" stroke-linecap="round"/>`, extra = '';
    const openEye = (x, r = 1) => `<ellipse cx="${x}" cy="-262" rx="${5.5 * r}" ry="${7 * r}" fill="${ink}"/><circle cx="${x + 2}" cy="-265" r="2.2" fill="#fff"/>`;
    if (m === 'worried') {
      eyes = openEye(-16, 1.1) + openEye(16, 1.1);
      brows = `<path d="M-32,-272 L-8,-282 M8,-282 L32,-272" stroke="#fff" stroke-width="7" stroke-linecap="round"/>`;
      mouth = `<ellipse cx="0" cy="-221" rx="6" ry="7" fill="#9a2a2a"/>`;
      extra = drop(48, -290, 1);
    } else if (m === 'laugh') {
      eyes = `<path d="M-24,-260 q8,-10 16,0 M8,-260 q8,-10 16,0" stroke="${ink}" stroke-width="4.5" fill="none" stroke-linecap="round"/>`;
      mouth = `<path d="M-18,-226 q18,28 36,0z" fill="#9a2a2a"/><path d="M-9,-212 q9,-7 18,0 q-9,8 -18,0z" fill="#f28b8b"/>`;
      extra = txt(-104, -300, 'Ho ho!', 30, '#c4372b', -12) + txt(112, -196, 'ho!', 24, '#c4372b', 10);
    } else if (m === 'sleepy') {
      eyes = `<path d="M-24,-262 q8,6 16,0 M8,-262 q8,6 16,0" stroke="${ink}" stroke-width="4" fill="none" stroke-linecap="round"/>`;
      brows = `<path d="M-30,-272 q12,-4 24,2 M6,-270 q12,-6 24,-2" stroke="#fff" stroke-width="7" fill="none" stroke-linecap="round"/>`;
      mouth = `<ellipse cx="0" cy="-220" rx="7" ry="6" fill="#9a2a2a"/>`;
      extra = zz(-86, -296);
    } else {
      eyes = openEye(-16) + openEye(16);
      mouth = `<path d="M-12,-225 q12,16 24,0z" fill="#9a2a2a"/><path d="M-6,-216 q6,-4 12,0 q-6,4 -12,0z" fill="#f28b8b"/>`;
    }
    return `
    <ellipse cx="0" cy="0" rx="84" ry="13" fill="#000" opacity=".2"/>
    ${sack}
    <rect x="-36" y="-70" width="28" height="48" rx="8" fill="#a8221e"/><rect x="8" y="-70" width="28" height="48" rx="8" fill="#8a1a18"/>
    <path d="M-40,-34 h34 v26 q0,8 -8,8 h-38 q-10,0 -6,-12z" fill="#2a2224"/><path d="M6,-34 h34 l2,22 q12,4 10,12 h-46z" fill="#2a2224"/>
    <path d="M-34,-12 q-8,0 -6,4" stroke="#5a4a4a" stroke-width="2" fill="none"/>
    <rect x="-44" y="-42" width="42" height="12" rx="6" fill="url(#g5Fur)"/><rect x="2" y="-42" width="42" height="12" rx="6" fill="url(#g5Fur)"/>
    <path d="M-52,-206 C-94,-184 -108,-110 -82,-64 L82,-64 C108,-110 94,-184 52,-206 Q0,-222 -52,-206Z" fill="url(#g5Red)"/>
    <path d="M-52,-206 C-94,-184 -108,-110 -82,-64 L-62,-64 C-84,-110 -76,-176 -40,-204Z" fill="#ff8a78" opacity=".35"/>
    <ellipse cx="-36" cy="-150" rx="22" ry="34" fill="#fff" opacity=".12"/>
    <rect x="-11" y="-206" width="22" height="146" rx="9" fill="url(#g5Fur)"/>
    <path d="M-90,-74 Q-96,-50 -72,-46 Q0,-38 72,-46 Q96,-50 90,-74 Q0,-60 -90,-74Z" fill="url(#g5Fur)"/>
    ${[-70, -44, -18, 8, 34, 60].map(x => `<circle cx="${x}" cy="${-52 + Math.abs(x) * .05}" r="7" fill="#fff" opacity=".7"/>`).join('')}
    <path d="M-100,-128 Q0,-112 100,-128 L98,-106 Q0,-92 -98,-106Z" fill="#2a2224"/>
    <rect x="-18" y="-128" width="36" height="30" rx="5" fill="url(#gGold)"/><rect x="-9" y="-120" width="18" height="14" rx="3" fill="#2a2224"/>
    ${armL}${armR}
    <circle cx="-38" cy="-252" r="9" fill="${skin}"/><circle cx="38" cy="-252" r="9" fill="${skin}"/>
    <ellipse cx="0" cy="-252" rx="38" ry="38" fill="${skin}"/>
    <path d="M-44,-260 C-60,-218 -52,-178 -30,-164 C-16,-154 16,-154 30,-164 C52,-178 60,-218 44,-260 C38,-236 22,-228 0,-230 C-22,-228 -38,-236 -44,-260Z" fill="url(#g5Fur)"/>
    ${[[-40, -214, 12], [-36, -190, 12], [-20, -172, 12], [0, -166, 12], [20, -172, 12], [36, -190, 12], [40, -214, 12]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#fff"/>`).join('')}
    <path d="M-30,-200 q6,10 2,20 M-8,-186 q4,10 0,18 M14,-190 q6,10 2,18 M30,-204 q4,8 0,16" stroke="#c8d2e0" stroke-width="2.5" fill="none" stroke-linecap="round"/>
    <circle cx="-26" cy="-244" r="8" fill="#f28b82" opacity=".6"/><circle cx="26" cy="-244" r="8" fill="#f28b82" opacity=".6"/>
    ${mouth}
    <path d="M0,-238 C-10,-248 -34,-248 -42,-232 C-32,-236 -20,-228 -12,-224 C-6,-228 -3,-230 0,-229 C3,-230 6,-228 12,-224 C20,-228 32,-236 42,-232 C34,-248 10,-248 0,-238Z" fill="#fff"/>
    <ellipse cx="0" cy="-245" rx="10" ry="9" fill="#f2a08a"/><ellipse cx="-3" cy="-248" rx="4" ry="3" fill="#fff" opacity=".6"/>
    ${eyes}${brows}
    <path d="M-40,-284 C-34,-322 -6,-340 24,-336 C54,-332 74,-314 88,-290 L74,-284 C62,-300 52,-306 42,-302 L42,-284Z" fill="url(#g5Red)"/>
    <path d="M-36,-286 C-30,-318 -8,-332 14,-334 C-4,-326 -18,-310 -22,-288Z" fill="#ff8a78" opacity=".4"/>
    <path d="M-46,-280 Q0,-298 46,-280" stroke="#d4dce8" stroke-width="20" fill="none" stroke-linecap="round"/><path d="M-46,-282 Q0,-300 46,-282" stroke="#fff" stroke-width="14" fill="none" stroke-linecap="round"/>
    <circle cx="86" cy="-284" r="14" fill="url(#g5Fur)"/><circle cx="82" cy="-288" r="5" fill="#fff"/>
    ${extra}`;
  };

  /* ---------- Rentier Komet (schaut nach rechts, kein roter Nase – ein Sternchen zwischen den Geweihen) ---------- */
  F.rentier = (o = {}) => {
    const m = o.mood || 'happy', scared = m === 'scared', proud = m === 'proud';
    const leg = (x, c, k = 0) => `<g transform="rotate(${k} ${x + 8} -80)"><rect x="${x}" y="-84" width="17" height="84" rx="8" fill="${c}"/><rect x="${x - 1}" y="-11" width="19" height="11" rx="3" fill="#3a2a1e"/><path d="M${x + 8},-11 v11" stroke="#6a5444" stroke-width="2"/></g>`;
    const antler = (side) => side < 0
      ? `<path d="M110,-230 C102,-256 90,-272 74,-288 M97,-258 C86,-262 76,-256 68,-248 M86,-274 C88,-288 94,-296 100,-304" stroke="#b8925a" stroke-width="10" fill="none" stroke-linecap="round"/>
         <path d="M110,-230 C102,-256 90,-272 74,-288 M97,-258 C86,-262 76,-256 68,-248 M86,-274 C88,-288 94,-296 100,-304" stroke="#e8d2a4" stroke-width="6" fill="none" stroke-linecap="round"/>`
      : `<path d="M130,-232 C140,-258 154,-272 170,-284 M144,-256 C156,-258 166,-250 172,-242 M156,-270 C156,-286 150,-294 144,-302" stroke="#c8a06a" stroke-width="11" fill="none" stroke-linecap="round"/>
         <path d="M130,-232 C140,-258 154,-272 170,-284 M144,-256 C156,-258 166,-250 172,-242 M156,-270 C156,-286 150,-294 144,-302" stroke="#f8eacc" stroke-width="6" fill="none" stroke-linecap="round"/>`;
    const ear = scared
      ? `<path d="M100,-214 C90,-200 76,-192 64,-194 C68,-206 84,-216 100,-222Z" fill="#9a6438"/><path d="M96,-214 C88,-206 80,-200 72,-199 C76,-206 86,-212 96,-217Z" fill="#f2b8b0"/>`
      : `<path d="M100,-224 C86,-240 70,-244 60,-236 C68,-224 84,-216 100,-218Z" fill="#9a6438"/><path d="M95,-224 C85,-234 74,-237 67,-234 C73,-226 84,-221 95,-221Z" fill="#f2b8b0"/>`;
    const eye = scared
      ? `<ellipse cx="128" cy="-212" rx="12" ry="14" fill="#fff"/><circle cx="130" cy="-210" r="6.5" fill="#2a1810"/><circle cx="132" cy="-213" r="2.2" fill="#fff"/>
         <path d="M116,-232 q10,-6 22,2" stroke="#5a3418" stroke-width="3.5" fill="none" stroke-linecap="round" transform="rotate(-16 126 -230)"/>`
      : proud
        ? `<path d="M118,-212 q10,-10 20,0" stroke="#2a1810" stroke-width="4.5" fill="none" stroke-linecap="round"/><path d="M118,-214 l-5,-4 M122,-219 l-3,-5" stroke="#2a1810" stroke-width="2.5" stroke-linecap="round"/>`
        : `<ellipse cx="128" cy="-212" rx="9" ry="11" fill="#2a1810"/><circle cx="131" cy="-216" r="3.4" fill="#fff"/><circle cx="125" cy="-207" r="1.6" fill="#fff"/>
           <path d="M119,-219 l-5,-4 M121,-223 l-3,-5" stroke="#2a1810" stroke-width="2.5" stroke-linecap="round"/>`;
    const mouth = scared
      ? `<path d="M148,-178 q4,-4 8,0 q4,4 8,0" stroke="#4a2a1a" stroke-width="3" fill="none" stroke-linecap="round"/>`
      : `<path d="M146,-180 q10,9 22,-1" stroke="#4a2a1a" stroke-width="3.5" fill="none" stroke-linecap="round"/>`;
    const starY = -270;
    const head = `
      ${antler(-1)}
      <path d="M58,-126 C66,-170 86,-196 104,-208 L136,-182 C118,-164 104,-130 96,-96Z" fill="#a46c3e"/>
      <path d="M100,-170 q16,4 12,18 q14,4 6,18 q12,6 0,18 q-10,6 -18,-6Z" fill="#f2e0c0"/>
      ${ear}
      <ellipse cx="120" cy="-206" rx="34" ry="29" fill="#b47a48"/>
      <ellipse cx="108" cy="-218" rx="14" ry="10" fill="#fff" opacity=".15"/>
      <ellipse cx="150" cy="-191" rx="25" ry="18" fill="#d6a874"/>
      <ellipse cx="170" cy="-196" rx="9" ry="7.5" fill="#3a2420"/><ellipse cx="167" cy="-199" rx="3.5" ry="2.2" fill="#fff" opacity=".7"/>
      ${mouth}
      <circle cx="136" cy="-192" r="7" fill="#f28b82" opacity=".55"/>
      ${eye}
      ${antler(1)}
      <circle cx="120" cy="${starY}" r="${proud ? 38 : 30}" fill="url(#g3StarGlow)"/>
      ${star5(120, starY, 13, 'url(#gGold)', 'stroke="#c88a12" stroke-width="1.5"')}<circle cx="117" cy="${starY - 4}" r="2.5" fill="#fff" opacity=".8"/>
      ${proud ? sparkle(92, starY - 24, 7, '#ffe58a') + sparkle(150, starY - 30, 6, '#ffe58a') + sparkle(176, starY + 2, 5, '#fff') : ''}`;
    const harness = o.harness ? `
      <path d="M34,-150 C24,-120 24,-92 34,-66" stroke="#a8221e" stroke-width="18" fill="none" stroke-linecap="round"/>
      <path d="M34,-150 C24,-120 24,-92 34,-66" stroke="#e2433b" stroke-width="12" fill="none" stroke-linecap="round"/>
      <path d="M-80,-128 Q-20,-140 30,-128" stroke="#a8221e" stroke-width="10" fill="none" stroke-linecap="round"/>
      <path d="M-80,-128 Q-20,-140 30,-128" stroke="#e2433b" stroke-width="6" fill="none" stroke-linecap="round"/>
      ${[[-56, -124], [-26, -128], [4, -126], [28, -96]].map(([x, y]) => `<circle cx="${x}" cy="${y + 8}" r="7" fill="url(#gGold)" stroke="#a86a0a" stroke-width="1.5"/><path d="M${x - 3},${y + 11} h6" stroke="#6a4a10" stroke-width="2"/>`).join('')}` : '';
    const collar = o.harness ? `<path d="M92,-174 Q112,-156 132,-178" stroke="#a8221e" stroke-width="13" fill="none" stroke-linecap="round"/><path d="M92,-174 Q112,-156 132,-178" stroke="#e2433b" stroke-width="8" fill="none" stroke-linecap="round"/>
      ${[[100, -162], [114, -158], [126, -164]].map(([x, y]) => `<circle cx="${x}" cy="${y + 6}" r="6.5" fill="url(#gGold)" stroke="#a86a0a" stroke-width="1.5"/><path d="M${x - 3},${y + 9} h6" stroke="#6a4a10" stroke-width="2"/>`).join('')}` : '';
    return `
    <ellipse cx="10" cy="0" rx="104" ry="12" fill="#000" opacity=".2"/>
    ${leg(-60, '#7e4c28', scared ? 4 : 0)}${leg(46, '#7e4c28', scared ? -4 : 0)}
    <path d="M-86,-132 C-104,-146 -112,-136 -104,-122 C-112,-114 -100,-104 -88,-112Z" fill="#fbf4e6"/>
    ${leg(-38, '#9a6438', scared ? 6 : 0)}${leg(68, '#9a6438', scared ? -6 : 0)}
    <ellipse cx="0" cy="-108" rx="92" ry="${proud ? 46 : 44}" fill="url(#g5Rein)"/>
    <ellipse cx="-24" cy="-130" rx="50" ry="16" fill="#fff" opacity=".12"/>
    <ellipse cx="8" cy="-80" rx="72" ry="17" fill="#ecd2a8" opacity=".85"/>
    ${harness}
    <g${proud ? ' transform="rotate(-8 100 -150)"' : ''}>${head}${collar}</g>
    ${scared ? shake(-112, -150, 50, -1) + shake(186, -236, 50, 1) + drop(96, -250, 1) : ''}`;
  };

  /* ---------- kleiner Geist Huschel ---------- */
  F.geist = (o = {}) => {
    const c = o.c || '#f4f6ff', m = o.mood || 'happy', ink = '#2e2a52';
    const d = ghostPath(58, -168, -32, 4, 12);
    const arm = (x, y, rot, s = 1) => `<ellipse cx="${x}" cy="${y}" rx="${17 * s}" ry="${11 * s}" fill="${c}" transform="rotate(${rot} ${x} ${y})"/><ellipse cx="${x}" cy="${y}" rx="${17 * s}" ry="${11 * s}" fill="url(#g5GhostShade)" transform="rotate(${rot} ${x} ${y})"/>`;
    let arms, eyes, mouth, brows = '', extra = '', tilt = 0;
    const big = (x, y = -104, rx = 12, ry = 15) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${ink}"/><circle cx="${x + 4}" cy="${y - 6}" r="4.4" fill="#fff"/><circle cx="${x - 4}" cy="${y + 5}" r="2" fill="#fff"/>`;
    if (m === 'boo') {
      arms = arm(-62, -132, -55) + arm(62, -132, 55);
      eyes = big(-20, -108) + big(20, -108);
      brows = `<path d="M-32,-130 q10,-6 20,-2 M12,-132 q10,-4 20,2" stroke="${ink}" stroke-width="3.5" fill="none" stroke-linecap="round"/>`;
      mouth = `<ellipse cx="0" cy="-70" rx="13" ry="15" fill="#5a3a6a"/><ellipse cx="0" cy="-62" rx="8" ry="5" fill="#f28baa"/>`;
      extra = txt(-92, -168, 'Huhu!', 26, '#7a6ac0', -14);
    } else if (m === 'scared') {
      arms = arm(-26, -66, 20, .85) + arm(26, -66, -20, .85);
      eyes = [-20, 20].map(x => `<ellipse cx="${x}" cy="-104" rx="13" ry="16" fill="#fff" stroke="${ink}" stroke-width="2.5"/><circle cx="${x}" cy="-102" r="5.5" fill="${ink}"/><circle cx="${x + 2}" cy="-105" r="1.8" fill="#fff"/>`).join('');
      brows = `<path d="M-32,-126 L-10,-134 M10,-134 L32,-126" stroke="${ink}" stroke-width="3.5" stroke-linecap="round"/>`;
      mouth = `<path d="M-10,-78 q5,-5 10,0 q5,5 10,0" stroke="${ink}" stroke-width="3" fill="none" stroke-linecap="round"/>`;
      extra = shake(-76, -130, 46, -1) + shake(76, -130, 46, 1) + drop(44, -150, .9);
    } else if (m === 'sad') {
      arms = arm(-60, -70, 70) + arm(60, -70, -70);
      eyes = [-20, 20].map(x => `<ellipse cx="${x}" cy="-100" rx="11" ry="13" fill="${ink}"/><circle cx="${x + 3}" cy="-104" r="3.8" fill="#fff"/>`).join('');
      brows = `<path d="M-32,-122 L-10,-128 M10,-128 L32,-122" stroke="${ink}" stroke-width="3.5" stroke-linecap="round"/>`;
      mouth = `<path d="M-10,-70 q10,-9 20,0" stroke="${ink}" stroke-width="3.5" fill="none" stroke-linecap="round"/>`;
      extra = drop(-30, -88, 1);
    } else if (m === 'laugh') {
      tilt = -6;
      arms = arm(-34, -58, 30) + arm(34, -58, -30);
      eyes = `<path d="M-30,-102 q10,-12 20,0 M10,-102 q10,-12 20,0" stroke="${ink}" stroke-width="4.5" fill="none" stroke-linecap="round"/>`;
      mouth = `<path d="M-16,-82 q16,24 32,0z" fill="#5a3a6a"/><path d="M-8,-70 q8,-5 16,0 q-8,6 -16,0z" fill="#f28baa"/>`;
      extra = txt(78, -150, 'hihi', 20, '#7a6ac0', 12);
    } else {
      arms = arm(-62, -84, 30) + arm(62, -84, -30);
      eyes = big(-20) + big(20);
      mouth = `<path d="M-11,-78 q11,14 22,0z" fill="#5a3a6a"/><path d="M-5,-71 q5,-3 10,0 q-5,3 -10,0z" fill="#f28baa"/>`;
    }
    const hat = o.hat === 'muetze' ? `<g transform="translate(8,-160) rotate(16)">
      <path d="M-26,-4 C-24,-30 -6,-46 12,-46 C26,-46 36,-36 42,-24 L32,-20 C28,-28 22,-32 16,-30 L22,-4Z" fill="url(#g5Red)"/>
      <path d="M-24,-6 C-20,-28 -8,-40 6,-44 C-6,-34 -12,-20 -12,-6Z" fill="#ff8a78" opacity=".45"/>
      <path d="M-30,-2 Q0,-12 28,-2" stroke="#d4dce8" stroke-width="13" fill="none" stroke-linecap="round"/><path d="M-30,-3 Q0,-13 28,-3" stroke="#fff" stroke-width="8" fill="none" stroke-linecap="round"/>
      <circle cx="40" cy="-20" r="9" fill="url(#g5Fur)"/></g>` : '';
    return `
    <ellipse cx="0" cy="0" rx="46" ry="8" fill="#5a54a0" opacity=".16"/>
    <g transform="rotate(${tilt} 0 -40)">
    ${m === 'boo' ? arms : ''}
    ${ghostBody(d, c)}
    <path d="M-40,-120 C-40,-146 -24,-158 -6,-160" stroke="#fff" stroke-width="9" fill="none" opacity=".7" stroke-linecap="round"/>
    ${m === 'boo' ? '' : arms}
    <circle cx="-36" cy="-82" r="9" fill="#ff9ab4" opacity=".55"/><circle cx="36" cy="-82" r="9" fill="#ff9ab4" opacity=".55"/>
    ${brows}${eyes}${mouth}
    ${hat}</g>
    ${extra}`;
  };

  /* ---------- Rasselrudi (hat selber Angst im Dunkeln) ---------- */
  F.rassel = (o = {}) => {
    const m = o.mood || 'rattle', c = '#eeeaf8', ink = '#34304e';
    const d = ghostPath(108, -282, -40, 5, 16);
    const armS = (P, w0 = 36, w1 = 26) => { const t = taper(P, w0, w1, 20), e = P[3]; return `<path d="${t}" fill="${c}"/><path d="${t}" fill="url(#g5GhostShade)"/><circle cx="${e[0]}" cy="${e[1]}" r="${w1 / 2 + 3}" fill="${c}"/>`; };
    let arms, eyes, mouth, brows = '', extra = '', chains = '';
    const belly = chain([[-100, -150], [-50, -86], [50, -86], [100, -150]], 14, 10);
    if (m === 'rattle') {
      const PL = [[-96, -170], [-130, -186], [-150, -220], [-154, -252]], PR = [[96, -170], [130, -186], [150, -220], [154, -252]];
      arms = armS(PL) + armS(PR);
      chains = belly + chain([[-154, -256], [-200, -240], [-196, -170], [-176, -128]], 9, 9) + chain([[154, -256], [200, -240], [196, -170], [176, -128]], 9, 9);
      eyes = `<path d="M-52,-204 l16,8 l-16,8 M52,-204 l-16,8 l16,8" stroke="${ink}" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
      brows = `<path d="M-56,-222 q12,-6 22,0 M34,-222 q12,-6 22,0" stroke="${ink}" stroke-width="4" fill="none" stroke-linecap="round"/>`;
      mouth = `<path d="M-24,-156 q6,-8 12,0 q6,8 12,0 q6,-8 12,0 q6,8 12,0" stroke="${ink}" stroke-width="4" fill="none" stroke-linecap="round"/>`;
      extra = `<path d="M-186,-290 q-10,14 -2,30 M-204,-296 q-16,22 -4,46 M186,-290 q10,14 2,30 M204,-296 q16,22 4,46" stroke="#9a94c4" stroke-width="4" fill="none" stroke-linecap="round"/>`
        + txt(-150, -306, 'Klirr!', 26, '#6a6a8a', -10) + txt(156, -306, 'Rassel!', 24, '#6a6a8a', 10) + drop(78, -250, 1.1) + drop(-84, -238, .9);
    } else if (m === 'scared') {
      arms = armS([[-96, -170], [-120, -140], [-100, -100], [-48, -110]]) + armS([[96, -170], [120, -140], [100, -100], [48, -112]]);
      chains = belly;
      eyes = [-38, 38].map(x => `<ellipse cx="${x}" cy="-200" rx="20" ry="24" fill="#fff" stroke="${ink}" stroke-width="3"/><circle cx="${x}" cy="-196" r="8" fill="${ink}"/><circle cx="${x + 3}" cy="-200" r="2.6" fill="#fff"/>`).join('');
      brows = `<path d="M-58,-232 L-22,-244 M22,-244 L58,-232" stroke="${ink}" stroke-width="5" stroke-linecap="round"/>`;
      mouth = `<path d="M-16,-150 q4,-6 8,0 q4,6 8,0 q4,-6 8,0 q4,6 8,0" stroke="${ink}" stroke-width="3.5" fill="none" stroke-linecap="round"/>`;
      extra = shake(-136, -250, 70, -1) + shake(136, -250, 70, 1) + drop(70, -262, 1);
    } else if (m === 'happy') {
      arms = armS([[-96, -170], [-130, -190], [-150, -230], [-150, -262]]) + armS([[96, -170], [126, -160], [136, -136], [132, -112]]);
      chains = chain([[-100, -150], [-40, -104], [40, -104], [100, -150]], 12, 9);
      eyes = `<path d="M-52,-196 q14,-16 28,0 M24,-196 q14,-16 28,0" stroke="${ink}" stroke-width="5" fill="none" stroke-linecap="round"/>`;
      mouth = `<path d="M-26,-162 q26,32 52,0z" fill="#5a3a6a"/><path d="M-14,-146 q14,-8 28,0 q-14,9 -28,0z" fill="#f28baa"/>`;
      extra = lantern(132, -84, 1) + sparkle(-178, -280, 10, '#ffe58a') + sparkle(-120, -300, 7, '#ffe58a');
    } else { // calm
      arms = armS([[-96, -170], [-128, -150], [-134, -116], [-126, -86]]) + armS([[96, -170], [128, -150], [134, -116], [126, -86]]);
      chains = belly + chain([[-126, -84], [-136, -60], [-124, -40], [-110, -28]], 5, 8);
      eyes = [-38, 38].map(x => `<ellipse cx="${x}" cy="-198" rx="12" ry="14" fill="${ink}"/><circle cx="${x + 4}" cy="-203" r="4" fill="#fff"/><path d="M${x - 15},-206 Q${x},-216 ${x + 15},-206" stroke="${c}" stroke-width="7" fill="none"/>`).join('');
      mouth = `<path d="M-16,-158 q16,12 32,0" stroke="${ink}" stroke-width="4" fill="none" stroke-linecap="round"/>`;
    }
    const cap = `<g transform="translate(0,-266)">
      <path d="M-86,6 C-84,-44 -40,-76 10,-80 C66,-84 118,-62 142,-20 C154,2 158,34 154,62 L136,60 C134,30 126,4 108,-6 C100,0 94,4 88,6Z" fill="url(#g5Cap)"/>
      <path d="M-78,0 C-74,-40 -40,-66 0,-72 C-30,-58 -52,-34 -56,2Z" fill="#fff" opacity=".25"/>
      ${[[-50, -50, 'q8,24 4,50'], [-6, -72, 'q8,32 4,76'], [44, -70, 'q12,30 4,74'], [96, -48, 'q16,22 14,52'], [134, -6, 'q10,20 6,44']].map(([x, y, q]) => `<path d="M${x},${y} ${q}" stroke="#eaf2ff" stroke-width="9" fill="none" opacity=".75" stroke-linecap="round"/>`).join('')}
      <path d="M-94,12 Q0,-14 94,12" stroke="#5a80c0" stroke-width="22" fill="none" stroke-linecap="round"/><path d="M-94,10 Q0,-16 94,10" stroke="#eaf2ff" stroke-width="14" fill="none" stroke-linecap="round"/>
      <circle cx="146" cy="72" r="17" fill="#ffd86a"/><circle cx="140" cy="66" r="6" fill="#fff" opacity=".7"/></g>`;
    return `
    <ellipse cx="0" cy="0" rx="110" ry="13" fill="#5a54a0" opacity=".16"/>
    ${ghostBody(d, c)}
    <path d="M-76,-200 C-74,-240 -50,-262 -20,-268" stroke="#fff" stroke-width="14" fill="none" opacity=".7" stroke-linecap="round"/>
    <circle cx="-62" cy="-170" r="14" fill="#ff9ab4" opacity=".5"/><circle cx="62" cy="-170" r="14" fill="#ff9ab4" opacity=".5"/>
    ${brows}${eyes}${mouth}
    ${chains}${arms}
    ${cap}
    ${extra}`;
  };

  /* ---------- Tempelgeist Flacker ---------- */
  F.flacker = (o = {}) => {
    const m = o.mood || 'blow', ink = '#2e2a5a';
    const tail = taper([[0, -214], [16, -130], [-70, -96], [10, -44]], 108, 22, 26);
    const curl = taper([[10, -44], [44, -24], [86, -40], [72, -70]], 22, 6, 18);
    const wisp = (P, w0, w1) => `<path d="${taper(P, w0, w1, 16)}" fill="url(#g5Wisp)" opacity=".85"/>`;
    const armT = (P) => { const e = P[3]; return `<path d="${taper(P, 22, 14, 18)}" fill="#a69ce8"/><circle cx="${e[0]}" cy="${e[1]}" r="10" fill="#b4aaf2"/>`; };
    const candle = (x, y, lit) => `<g transform="translate(${x},${y})">
      <ellipse cx="0" cy="6" rx="26" ry="7" fill="#c8a03a"/><path d="M-26,6 q26,14 52,0" stroke="#8a6a1a" stroke-width="3" fill="none"/>
      <rect x="-10" y="-34" width="20" height="40" rx="4" fill="#fbf4e2"/><rect x="2" y="-34" width="8" height="40" fill="#d8ccb0" opacity=".6"/>
      <path d="M-10,-30 q4,8 2,14" stroke="#efe4c8" stroke-width="4" fill="none"/>
      <path d="M0,-34 v-8" stroke="#3a2a1a" stroke-width="2.5"/>
      ${lit ? `<path d="M0,-66 q12,14 7,24 q-7,5 -14,0 q-5,-10 7,-24z" fill="#ff9a2a"/><path d="M0,-56 q5,7 3,12 q-3,3 -6,0 q-2,-5 3,-12z" fill="#ffe27a"/>`
        : `<path d="M0,-44 q-8,-10 0,-20 q8,-10 0,-22" stroke="#a8a4c0" stroke-width="3" fill="none" stroke-linecap="round" opacity=".7"/>`}</g>`;
    let arms, eyes, mouth, front = '', extra = '', cheeks = '', back = '';
    if (m === 'blow') {
      arms = armT([[-40, -196], [-80, -190], [-100, -168], [-108, -140]]) + armT([[40, -196], [80, -206], [104, -226], [112, -252]]);
      eyes = `<path d="M-30,-252 q10,8 20,0 M12,-252 q10,8 20,0" stroke="${ink}" stroke-width="4.5" fill="none" stroke-linecap="round"/>`;
      cheeks = `<circle cx="-30" cy="-222" r="20" fill="#cdc6ff"/><circle cx="32" cy="-222" r="20" fill="#cdc6ff"/><circle cx="-30" cy="-220" r="11" fill="#ff9ab4" opacity=".55"/><circle cx="32" cy="-220" r="11" fill="#ff9ab4" opacity=".55"/><circle cx="-36" cy="-230" r="5" fill="#fff" opacity=".6"/><circle cx="26" cy="-230" r="5" fill="#fff" opacity=".6"/>`;
      mouth = `<ellipse cx="-4" cy="-212" rx="7" ry="8" fill="#4a3a7a"/><ellipse cx="-4" cy="-212" rx="7" ry="8" fill="none" stroke="#8a7ad0" stroke-width="3"/>`;
      extra = `<g stroke="#dcd8ff" stroke-width="5" fill="none" stroke-linecap="round" opacity=".9">
        <path d="M-18,-214 C-50,-220 -70,-200 -96,-210 C-118,-218 -122,-244 -104,-248 C-90,-250 -88,-232 -100,-230"/>
        <path d="M-20,-206 C-60,-190 -100,-196 -150,-186"/><path d="M-22,-222 C-60,-246 -110,-250 -160,-236"/>
        <path d="M-130,-186 c-12,-2 -20,8 -14,16 c6,6 14,0 10,-6"/></g>`;
    } else if (m === 'sad') {
      arms = armT([[-40, -196], [-66, -170], [-50, -140], [-14, -142]]) + armT([[40, -196], [66, -170], [50, -140], [14, -142]]);
      eyes = [-20, 22].map(x => `<ellipse cx="${x}" cy="-244" rx="10" ry="12" fill="${ink}"/><circle cx="${x + 3}" cy="-248" r="3.4" fill="#fff"/>`).join('')
        + `<path d="M-34,-266 L-10,-272 M12,-272 L36,-266" stroke="${ink}" stroke-width="4" stroke-linecap="round"/>`;
      mouth = `<path d="M-10,-212 q11,-10 22,0" stroke="${ink}" stroke-width="4" fill="none" stroke-linecap="round"/>`;
      cheeks = `<circle cx="-32" cy="-226" r="9" fill="#ff9ab4" opacity=".45"/><circle cx="34" cy="-226" r="9" fill="#ff9ab4" opacity=".45"/>`;
      front = candle(0, -140, false);
      extra = drop(-30, -232, 1);
    } else if (m === 'happy') {
      arms = armT([[-40, -196], [-66, -170], [-50, -140], [-14, -142]]) + armT([[40, -196], [66, -170], [50, -140], [14, -142]]);
      eyes = `<path d="M-30,-244 q10,-12 20,0 M12,-244 q10,-12 20,0" stroke="${ink}" stroke-width="4.5" fill="none" stroke-linecap="round"/>`;
      mouth = `<path d="M-14,-218 q15,20 30,0z" fill="#4a3a7a"/><path d="M-7,-207 q8,-5 16,0 q-8,5 -16,0z" fill="#f28baa"/>`;
      cheeks = `<circle cx="-32" cy="-226" r="10" fill="#ff9ab4" opacity=".6"/><circle cx="34" cy="-226" r="10" fill="#ff9ab4" opacity=".6"/>`;
      front = candle(0, -140, true);
      back = `<circle cx="0" cy="-190" r="120" fill="url(#g3Warm)" opacity=".8"/>`;
      extra = sparkle(-90, -280, 10, '#ffe58a') + sparkle(96, -270, 8, '#ffe58a') + sparkle(-110, -200, 6, '#fff') + sparkle(100, -190, 7, '#fff');
    } else { // calm
      arms = armT([[-40, -196], [-74, -176], [-84, -146], [-78, -118]]) + armT([[40, -196], [74, -176], [84, -146], [78, -118]]);
      eyes = [-20, 22].map(x => `<ellipse cx="${x}" cy="-244" rx="10" ry="12" fill="${ink}"/><circle cx="${x + 3}" cy="-248" r="3.4" fill="#fff"/><path d="M${x - 13},-252 Q${x},-262 ${x + 13},-252" stroke="#cfc8ff" stroke-width="6" fill="none"/>`).join('');
      mouth = `<path d="M-10,-214 q11,9 22,0" stroke="${ink}" stroke-width="4" fill="none" stroke-linecap="round"/>`;
      cheeks = `<circle cx="-32" cy="-226" r="9" fill="#ff9ab4" opacity=".5"/><circle cx="34" cy="-226" r="9" fill="#ff9ab4" opacity=".5"/>`;
    }
    return `
    <ellipse cx="20" cy="0" rx="70" ry="10" fill="#5a54a0" opacity=".16"/>
    ${back}
    ${wisp([[-40, -170], [-80, -150], [-70, -110], [-100, -96]], 18, 3)}${wisp([[36, -150], [70, -120], [60, -80], [90, -70]], 14, 3)}
    <path d="${tail}" fill="url(#g5Wisp)"/><path d="${curl}" fill="#8a7cd4"/>
    <path d="M-50,-206 C-62,-250 -50,-296 0,-298 C50,-296 62,-250 50,-206 C40,-176 -40,-176 -50,-206Z" fill="url(#g5Wisp)"/>
    <path d="M-36,-236 C-38,-266 -24,-284 -4,-288" stroke="#fff" stroke-width="9" fill="none" opacity=".55" stroke-linecap="round"/>
    <path d="M4,-296 C-10,-318 10,-336 24,-324 C34,-314 24,-304 16,-310" stroke="#b6acf2" stroke-width="9" fill="none" stroke-linecap="round"/>
    ${cheeks}${eyes}${mouth}
    ${arms}${front}
    ${extra}`;
  };

  /* ---------- Geisterkönig Huhubert ---------- */
  F.geisterkoenig = (o = {}) => {
    const m = o.present ? (o.mood === 'spooky' || !o.mood ? 'happy' : o.mood) : (o.mood || 'spooky');
    const c = '#f4f2fd', ink = '#2e2a52';
    const d = ghostPath(128, -312, -42, 5, 16);
    const armS = (P, w0 = 44, w1 = 32) => { const e = P[3]; const t = taper(P, w0, w1, 20); return `<path d="${t}" fill="${c}"/><path d="${t}" fill="url(#g5GhostShade)"/><circle cx="${e[0]}" cy="${e[1]}" r="${w1 / 2 + 4}" fill="${c}"/>`; };
    const scepter = (x, y, rot) => `<g transform="translate(${x},${y}) rotate(${rot})"><rect x="-5" y="-96" width="10" height="120" rx="5" fill="url(#gGold)"/><circle cx="0" cy="-100" r="24" fill="url(#g3StarGlow)"/>${star5(0, -104, 18, 'url(#gGold)', 'stroke="#b8780a" stroke-width="2"')}<circle cx="-4" cy="-110" r="3" fill="#fff" opacity=".8"/><circle cx="0" cy="24" r="8" fill="url(#gGold)"/></g>`;
    let arms = '', eyes, mouth, brows = '', extra = '', crownRot = 14, blushO = .5;
    const eyeN = (x, y = -246) => `<ellipse cx="${x}" cy="${y}" rx="14" ry="17" fill="${ink}"/><circle cx="${x + 5}" cy="${y - 6}" r="5" fill="#fff"/><circle cx="${x - 4}" cy="${y + 6}" r="2.2" fill="#fff"/>`;
    if (o.present) {
      arms = armS([[-120, -196], [-156, -150], [-120, -96], [-64, -94]]) + armS([[120, -196], [156, -150], [120, -96], [64, -94]]);
    }
    if (m === 'spooky') {
      if (!o.present) arms = armS([[-118, -200], [-160, -220], [-186, -268], [-184, -312]]) + armS([[118, -200], [160, -220], [186, -268], [184, -312]]) + scepter(196, -300, 18);
      eyes = [-44, 44].map(x => `<circle cx="${x}" cy="-246" r="32" fill="url(#g5EyeGlow)"/><ellipse cx="${x}" cy="-246" rx="17" ry="20" fill="#fffbe0"/><circle cx="${x + 2}" cy="-243" r="9" fill="${ink}"/><circle cx="${x + 5}" cy="-247" r="3" fill="#fff"/>`).join('');
      brows = `<path d="M-68,-280 q22,-16 44,-4 M24,-284 q22,-12 44,4" stroke="${ink}" stroke-width="5" fill="none" stroke-linecap="round"/>`;
      mouth = `<path d="M-56,-196 Q0,-150 56,-196 Q0,-176 -56,-196Z" fill="#5a3a6a"/><path d="M-20,-172 q20,-10 40,0 q-20,10 -40,0z" fill="#f28baa"/>
        <path d="M-40,-190 l6,10 l6,-8 M28,-188 l6,8 l6,-10" fill="#fff"/>`;
      extra = txt(-176, -350, 'Huhuuu!', 34, '#7a5ac0', -10);
    } else if (m === 'grumpy') {
      if (!o.present) arms = armS([[-120, -196], [-140, -150], [-80, -120], [40, -138]]) + armS([[120, -196], [140, -146], [80, -112], [-40, -124]]) + scepter(-150, -60, -20);
      eyes = eyeN(-44, -242) + eyeN(44, -242) + `<path d="M-64,-252 Q-44,-262 -24,-252 L-24,-266 L-64,-266Z M24,-252 Q44,-262 64,-252 L64,-266 L24,-266Z" fill="${c}"/>`;
      brows = `<path d="M-66,-276 L-24,-262 M24,-262 L66,-276" stroke="${ink}" stroke-width="6" stroke-linecap="round"/>`;
      mouth = `<path d="M-24,-180 q24,-16 48,0" stroke="${ink}" stroke-width="5" fill="none" stroke-linecap="round"/>`;
      extra = `<g opacity=".85">${H.cloud(150, -360, .45, '#c8c2e0', .9)}</g>`;
    } else if (m === 'sad') {
      crownRot = 24;
      if (!o.present) arms = armS([[-120, -196], [-150, -170], [-164, -130], [-160, -96]]) + armS([[120, -196], [150, -170], [164, -130], [160, -96]]) + scepter(176, -40, 40);
      eyes = [-44, 44].map(x => `<ellipse cx="${x}" cy="-240" rx="13" ry="15" fill="${ink}"/><circle cx="${x + 4}" cy="-245" r="4.4" fill="#fff"/>`).join('');
      brows = `<path d="M-66,-266 L-26,-278 M26,-278 L66,-266" stroke="${ink}" stroke-width="5" stroke-linecap="round"/>`;
      mouth = `<path d="M-20,-176 q20,-16 40,0" stroke="${ink}" stroke-width="5" fill="none" stroke-linecap="round"/>`;
      extra = drop(-58, -226, 1.4) + drop(60, -200, 1);
    } else if (m === 'surprised') {
      if (!o.present) arms = armS([[-118, -200], [-160, -210], [-190, -220], [-210, -244]]) + armS([[118, -200], [160, -210], [190, -220], [210, -244]]) + scepter(222, -230, 30);
      eyes = [-44, 44].map(x => `<ellipse cx="${x}" cy="-248" rx="19" ry="23" fill="#fff" stroke="${ink}" stroke-width="3"/><circle cx="${x}" cy="-246" r="10" fill="${ink}"/><circle cx="${x + 4}" cy="-250" r="3.4" fill="#fff"/>`).join('');
      brows = `<path d="M-66,-288 q22,-14 42,-4 M24,-292 q22,-10 42,4" stroke="${ink}" stroke-width="5" fill="none" stroke-linecap="round"/>`;
      mouth = `<ellipse cx="0" cy="-182" rx="18" ry="22" fill="#5a3a6a"/><ellipse cx="0" cy="-172" rx="10" ry="6" fill="#f28baa"/>`;
      extra = `<path d="M-150,-330 l-14,-18 M-128,-346 l-4,-22 M150,-330 l14,-18 M128,-346 l4,-22" stroke="#8a7ab8" stroke-width="6" stroke-linecap="round"/>`;
    } else { // happy
      blushO = .8;
      if (!o.present) arms = armS([[-118, -200], [-158, -214], [-180, -246], [-182, -282]]) + armS([[118, -200], [156, -196], [180, -180], [196, -164]]) + scepter(206, -160, 12);
      eyes = `<path d="M-62,-244 q18,-20 36,0 M26,-244 q18,-20 36,0" stroke="${ink}" stroke-width="6" fill="none" stroke-linecap="round"/>`;
      mouth = `<path d="M-40,-196 Q0,-148 40,-196Z" fill="#5a3a6a"/><path d="M-20,-170 q20,-12 40,0 q-20,12 -40,0z" fill="#f28baa"/>`;
      const heart = (x, y, s) => `<path d="M${x},${y} c${-10 * s},${-12 * s} ${-26 * s},${-2 * s} ${-14 * s},${12 * s} l${14 * s},${12 * s} l${14 * s},${-12 * s} c${12 * s},${-14 * s} ${-4 * s},${-24 * s} ${-14 * s},${-12 * s}z" fill="#ff7aa8"/>`;
      extra = heart(-168, -330, 1.1) + heart(160, -300, .9) + sparkle(-196, -220, 10, '#ffe58a') + sparkle(196, -340, 9, '#ffe58a') + sparkle(0, -400, 8, '#fff');
    }
    const crown = `<g transform="translate(16,-300) rotate(${crownRot})">
      <path d="M-50,8 L-58,-44 L-30,-18 L-8,-60 L14,-18 L42,-46 L40,8Z" fill="url(#gGold)" stroke="#b8780a" stroke-width="3" stroke-linejoin="round"/>
      <rect x="-54" y="-2" width="98" height="16" rx="6" fill="url(#gGold)" stroke="#b8780a" stroke-width="2.5"/>
      <circle cx="-8" cy="6" r="6" fill="#e2433b"/><circle cx="-34" cy="6" r="5" fill="#4fb0e8"/><circle cx="20" cy="6" r="5" fill="#5cc860"/>
      <circle cx="-58" cy="-46" r="6" fill="#fff6c0"/><circle cx="-8" cy="-62" r="7" fill="#e2433b"/><circle cx="42" cy="-48" r="6" fill="#fff6c0"/>
      <path d="M-40,-8 L-46,-30" stroke="#fff6c0" stroke-width="3" stroke-linecap="round" opacity=".8"/></g>`;
    const box = o.present ? present(0, -52, 110, 84, '#e2433b', '#ffd23f', -3) + sparkle(-62, -170, 8, '#fff') + sparkle(66, -150, 7, '#ffe58a') : '';
    return `
    <ellipse cx="0" cy="0" rx="150" ry="16" fill="#5a54a0" opacity=".18"/>
    <path d="M-104,-232 C-150,-180 -176,-90 -172,-12 Q-120,4 -60,-20 L60,-20 Q120,4 172,-12 C176,-90 150,-180 104,-232Z" fill="url(#g5Velvet)"/>
    <path d="M-104,-232 C-150,-180 -176,-90 -172,-12 Q-160,-8 -150,-8 C-152,-90 -130,-176 -90,-226Z" fill="#c890f0" opacity=".35"/>
    <path d="M-172,-12 Q-120,4 -60,-20 L60,-20 Q120,4 172,-12" stroke="#f4c43a" stroke-width="5" fill="none"/>
    ${ghostBody(d, c)}
    <path d="M-90,-240 C-88,-280 -60,-304 -24,-310" stroke="#fff" stroke-width="16" fill="none" opacity=".75" stroke-linecap="round"/>
    <path d="M-130,-142 Q0,-92 130,-142" stroke="#d8dce8" stroke-width="32" fill="none" stroke-linecap="round"/><path d="M-130,-146 Q0,-96 130,-146" stroke="#fff" stroke-width="24" fill="none" stroke-linecap="round"/>
    ${[[-100, -128], [-58, -114], [-14, -108], [30, -110], [74, -118], [110, -132]].map(([x, y]) => `<path d="M${x},${y - 6} l-3,9 l3,-2 l3,2z" fill="#2a2a3a"/>`).join('')}
    <circle cx="-74" cy="-212" r="16" fill="#ff9ab4" opacity="${blushO}"/><circle cx="74" cy="-212" r="16" fill="#ff9ab4" opacity="${blushO}"/>
    ${brows}${eyes}${mouth}
    ${crown}
    ${arms}${box}
    ${extra}`;
  };

  /* ---------- Schlitten des Weihnachtsmanns (nach rechts) ---------- */
  F.schlitten = (o = {}) => {
    const gifts = o.full ? `
      ${present(-96, -128, 56, 62, '#2f8a46', '#ffd23f', -10)}${present(-40, -132, 62, 76, '#2f5fb3', '#f25c78', 4)}
      ${present(22, -128, 52, 54, '#f2c03a', '#e2433b', -6)}${present(70, -126, 44, 46, '#9a5ad0', '#fff', 10)}
      ${present(-62, -190, 44, 40, '#f25c78', '#fff', 8)}${present(-6, -204, 40, 36, '#e2433b', '#2f8a46', -8)}` : '';
    const glow = o.glow ? `
      <ellipse cx="0" cy="10" rx="200" ry="22" fill="url(#g3Warm)" opacity=".8"/>
      ${[[-150, 18, 9], [-90, 30, 7], [-30, 20, 10], [30, 34, 7], [90, 22, 9], [150, 32, 6], [-120, 44, 5], [60, 48, 5], [-200, 30, 6], [190, 10, 7]].map(([x, y, r], i) => sparkle(x, y, r, i % 2 ? '#fff6b0' : '#fff')).join('')}` : `<ellipse cx="0" cy="0" rx="180" ry="12" fill="#000" opacity=".2"/>`;
    return `
    ${glow}
    ${gifts}
    <path d="M-166,-60 L-172,-190 Q-170,-212 -146,-206 Q-128,-200 -118,-170 Q-104,-136 -78,-130 L86,-130 Q120,-130 140,-150 Q164,-178 186,-162 Q200,-146 180,-124 Q156,-98 154,-60Z" fill="url(#g5Sleigh)"/>
    <path d="M-166,-60 L-172,-190 Q-170,-212 -146,-206 Q-160,-190 -150,-60Z" fill="#ff8a78" opacity=".35"/>
    <path d="M-160,-60 Q0,-48 154,-60 L150,-76 Q0,-66 -162,-76Z" fill="#7a1414" opacity=".5"/>
    <path d="M-150,-100 Q0,-88 150,-100" stroke="url(#gGold)" stroke-width="6" fill="none"/>
    <path d="M-120,-150 Q-100,-116 -70,-114 M90,-114 Q130,-118 150,-140" stroke="url(#gGold)" stroke-width="5" fill="none" stroke-linecap="round"/>
    <path d="M-60,-118 c-10,-16 10,-26 18,-14 c6,10 -8,14 -10,6 M40,-118 c-10,-16 10,-26 18,-14 c6,10 -8,14 -10,6" stroke="url(#gGold)" stroke-width="4" fill="none" stroke-linecap="round"/>
    ${star5(-10, -90, 14, 'url(#gGold)', 'stroke="#b8780a" stroke-width="1.5"')}
    <path d="M178,-150 c10,-8 22,0 16,12 c-6,10 -18,4 -14,-4" stroke="url(#gGold)" stroke-width="5" fill="none" stroke-linecap="round"/>
    <path d="M-160,-196 c-6,-14 10,-22 18,-12" stroke="url(#gGold)" stroke-width="5" fill="none" stroke-linecap="round"/>
    ${[-130, -50, 40, 120].map(x => `<path d="M${x},-60 L${x - 6},-10" stroke="#c88a12" stroke-width="9" stroke-linecap="round"/><path d="M${x - 1},-60 L${x - 7},-12" stroke="#ffe58a" stroke-width="3" stroke-linecap="round"/>`).join('')}
    <path d="M-182,-28 C-196,-26 -196,-8 -176,-8 H150 C192,-8 204,-44 186,-62 C172,-74 152,-62 162,-48 C168,-40 178,-46 176,-52" stroke="#b8780a" stroke-width="12" fill="none" stroke-linecap="round"/>
    <path d="M-182,-28 C-196,-26 -196,-8 -176,-8 H150 C192,-8 204,-44 186,-62 C172,-74 152,-62 162,-48 C168,-40 178,-46 176,-52" stroke="#ffd86a" stroke-width="6" fill="none" stroke-linecap="round"/>`;
  };

  /* =====================================================================
     STICKER (alte bleiben, neue kommen dazu)
     ===================================================================== */
  const NEW = {
    santa: { bg: '#fbd6d0', f: () => F.santa({ mood: 'laugh' }), t: 'translate(60,172) scale(.42)' },
    komet: { bg: '#f8e6c8', f: () => F.rentier({ mood: 'proud' }), t: 'translate(10,150) scale(.42)' },
    huschel: { bg: '#dcd8f6', f: () => F.geist({ hat: 'muetze' }), t: 'translate(58,112) scale(.5)' },
    rassel: { bg: '#d6e4f8', f: () => F.rassel({ mood: 'happy' }), t: 'translate(58,128) scale(.3)' },
    flacker: { bg: '#e6dcfa', f: () => F.flacker({ mood: 'happy' }), t: 'translate(60,150) scale(.4)' },
    koenig: { bg: '#f0dcf8', f: () => F.geisterkoenig({ mood: 'happy' }), t: 'translate(60,126) scale(.26)' },
    schlitten: { bg: '#d4e2f6', f: () => F.schlitten({ full: true }), t: 'translate(60,94) scale(.22)' }
  };
  const oldSticker = A.sticker;
  A.sticker = id => {
    const s = NEW[id];
    if (!s) return oldSticker(id);
    return wrap('0 0 120 120', `<circle cx="61" cy="63" r="56" fill="#000" opacity=".18"/><circle cx="60" cy="60" r="56" fill="#fff"/>
      <g clip-path="url(#g2StickerClip)"><circle cx="60" cy="60" r="47" fill="${s.bg}"/><circle cx="44" cy="40" r="30" fill="#fff" opacity=".35"/><g transform="${s.t}">${s.f()}</g></g>
      <circle cx="60" cy="60" r="47" fill="none" stroke="${shade(s.bg, -.25)}" stroke-width="3"/>`);
  };

  /* =====================================================================
     KARTE: Winternacht
     ===================================================================== */
  const banner = (x, y, txt, w) => `<g transform="translate(${x},${y})">
    <path d="M${-w / 2 - 18},-4 l14,-12 v32 l-14,-10z M${w / 2 + 18},-4 l-14,-12 v32 l14,-10z" fill="#a8302a"/>
    <rect x="${-w / 2}" y="-20" width="${w}" height="40" rx="6" fill="#d8443a"/><rect x="${-w / 2}" y="-20" width="${w}" height="8" rx="4" fill="#fff" opacity=".18"/>
    <text x="0" y="9" text-anchor="middle" font-family="Andika, sans-serif" font-weight="700" font-size="25" fill="#fff8e6">${txt}</text></g>`;
  const pin = (id, x, y) => `<g class="pin" data-pin="${id}" transform="translate(${x},${y})"><ellipse cx="0" cy="30" rx="12" ry="4" fill="#000" opacity=".25"/>
    <path d="M-20,-24 h40 v14 c0,20 -12,30 -20,38 c-8,-8 -20,-18 -20,-38z" fill="#1d3768" stroke="#f0b429" stroke-width="4"/>
    <path d="M0,-14 l4,8 9,1 -7,6 2,9 -8,-4 -8,4 2,-9 -7,-6 9,-1z" fill="#f0b429"/></g>`;
  const doneStar = (x, y) => `<g transform="translate(${x},${y})"><circle r="26" fill="url(#gGlow)"/><path d="M0,-20 l6,13 14,2 -10,10 2,14 -12,-7 -12,7 2,-14 -10,-10 14,-2z" fill="url(#gGold)" stroke="#a86a0a" stroke-width="2"/></g>`;
  const lockAt = (x, y, rx = 170) => `<g filter="url(#wc)"><ellipse cx="${x}" cy="${y}" rx="${rx}" ry="80" fill="#9a96b4" opacity=".75"/><ellipse cx="${x - rx * .5}" cy="${y + 34}" rx="${rx * .65}" ry="44" fill="#b6b2cc" opacity=".7"/><ellipse cx="${x + rx * .5}" cy="${y + 34}" rx="${rx * .65}" ry="44" fill="#aaa6c2" opacity=".7"/></g>
    <g transform="translate(${x},${y - 6})"><path d="M-18,-6 v-14 a18,18 0 0 1 36,0 v14" stroke="#6a6a72" stroke-width="8" fill="none"/><rect x="-26" y="-8" width="52" height="40" rx="7" fill="#8a8a94"/><circle cx="0" cy="8" r="6" fill="#3a3a44"/><path d="M-2,10 h4 v12 h-4z" fill="#3a3a44"/></g>`;
  const snowPine = (x, y, s = 1, lights = false) => `<g transform="translate(${x},${y}) scale(${s})">
    <rect x="-8" y="-30" width="16" height="32" fill="#5a3a22"/>
    <path d="M0,-210 L-66,-30 L66,-30Z" fill="#1f4a46"/><path d="M0,-210 L-66,-30 L0,-30Z" fill="#2c6058"/>
    <path d="M0,-210 L-48,-100 L48,-100Z" fill="#1f4a46"/><path d="M0,-210 L-48,-100 L0,-100Z" fill="#2c6058"/>
    <path d="M0,-210 L-22,-160 Q0,-150 22,-160Z M-48,-100 Q-24,-90 0,-104 Q24,-90 48,-100 L40,-118 Q20,-108 0,-120 Q-20,-108 -40,-118Z M-66,-30 Q-30,-20 0,-34 Q30,-20 66,-30 L56,-50 Q28,-40 0,-52 Q-28,-40 -56,-50Z" fill="#f4f8ff"/>
    ${lights ? [[-30, -70, '#ff5a5a'], [20, -64, '#ffd23f'], [-8, -136, '#7fd8ff'], [30, -120, '#ff5a5a'], [-36, -116, '#b8f27a'], [6, -90, '#f28bdc']].map(([lx, ly, lc]) => `<circle cx="${lx}" cy="${ly}" r="14" fill="${lc}" opacity=".3"/><circle cx="${lx}" cy="${ly}" r="7" fill="${lc}"/>`).join('') + star5(0, -214, 22, 'url(#gGold)') : ''}</g>`;
  const snowfall = (n, seed, w = 1200, h = 800) => { const r = rnd(seed); let s = ''; for (let i = 0; i < n; i++) s += `<circle cx="${(r() * w) | 0}" cy="${(r() * h) | 0}" r="${fx(1.5 + r() * 3)}" fill="#fff" opacity="${fx(.5 + r() * .45)}"/>`; return s; };
  const fairy = (x0, y0, x1, y1, sag = 14, n = 8) => {
    let s = `<path d="M${x0},${y0} Q${(x0 + x1) / 2},${(y0 + y1) / 2 + sag * 2} ${x1},${y1}" stroke="#2a3a2a" stroke-width="2" fill="none"/>`;
    const cols = ['#ff5a5a', '#ffd23f', '#7fd8ff', '#b8f27a', '#f28bdc'];
    for (let i = 0; i <= n; i++) { const t = i / n, x = x0 + (x1 - x0) * t, y = y0 + (y1 - y0) * t + sag * 4 * t * (1 - t); s += `<circle cx="${fx(x)}" cy="${fx(y + 3)}" r="7" fill="${cols[i % 5]}" opacity=".35"/><circle cx="${fx(x)}" cy="${fx(y + 3)}" r="3.6" fill="${cols[i % 5]}"/>`; }
    return s;
  };

  const map4Art = {
    home: () => `<g transform="translate(200,704) scale(.5)">${H.castle(0, 0, 1, { wall: 'url(#gStone)', roof: '#2f5fb3', win: '#ffd56b' })}
        ${[[-200, -230, 70], [130, -230, 70], [-40, -300, 80]].map(([tx, ty, tw]) => `<path d="M${tx + tw / 2},${ty - tw * 1.1} L${tx + tw * .2},${ty - tw * .5} Q${tx + tw * .35},${ty - tw * .42} ${tx + tw / 2},${ty - tw * .52} Q${tx + tw * .65},${ty - tw * .42} ${tx + tw * .8},${ty - tw * .5}Z" fill="#fff"/>`).join('')}
        <path d="M-156,-150 h312 v-10 q-156,-12 -312,0z" fill="#fff"/>
        ${fairy(-150, -146, 150, -146, 10, 12)}${fairy(-196, -200, -134, -200, 6, 4)}${fairy(134, -200, 196, -200, 6, 4)}
        <circle cx="0" cy="-36" r="16" fill="none" stroke="#2f8a46" stroke-width="9"/><circle cx="0" cy="-22" r="5" fill="#e2433b"/>
      </g>
      ${snowPine(338, 712, .42, true)}${snowPine(62, 716, .36)}`,
    spuk: () => `<g transform="translate(620,668)">
        <ellipse cx="0" cy="-40" rx="150" ry="120" fill="#d8f2a8" opacity=".12"/>
        <path d="M-180,40 C-120,-44 120,-44 180,40Z" fill="#c8d4ec"/><path d="M-170,40 C-110,-34 110,-34 170,40Z" fill="url(#g5Snow)"/>
        <g transform="translate(0,-20)">
          <rect x="-80" y="-90" width="160" height="90" fill="url(#g5SpukWall)"/>
          ${Array.from({ length: 7 }, (_, i) => `<rect x="${-80 + i * 24}" y="-102" width="14" height="14" fill="#a8a0c4"/>`).join('')}
          ${[[-95, -170, 50, -5, 82], [93, -150, 46, 6, 70]].map(([cx, ty, w, rot, h]) => `<g transform="rotate(${rot} ${cx} 0)">
            <rect x="${cx - w / 2}" y="${ty}" width="${w}" height="${-ty}" fill="url(#g5SpukWall)"/>
            <path d="M${cx - w / 2 - 10},${ty} L${cx + 4},${ty - h} Q${cx + 18},${ty - h - 6} ${cx + 22},${ty - h + 8} Q${cx + 12},${ty - h + 4} ${cx + 10},${ty - h + 14} L${cx + w / 2 + 10},${ty}Z" fill="#5a4a8a"/>
            <path d="M${cx - w / 2 - 10},${ty} L${cx + w / 2 + 10},${ty} L${cx + w / 2 + 2},${ty + 9} Q${cx},${ty + 14} ${cx - w / 2 - 2},${ty + 9}Z" fill="#fff" opacity=".9"/>
            <path d="M${cx - 9},${ty + 52} a9,10 0 0 1 18,0 v14 h-18z" fill="#d8f2a8"/><circle cx="${cx}" cy="${ty + 58}" r="20" fill="url(#gGlow)" opacity=".35"/></g>`).join('')}
          <rect x="-26" y="-150" width="52" height="70" fill="url(#g5SpukWall)"/><path d="M-36,-150 L0,-214 L36,-150Z" fill="#4a3a7a"/><path d="M-36,-150 L36,-150 L30,-142 Q0,-136 -30,-142Z" fill="#fff" opacity=".9"/>
          <circle cx="0" cy="-118" r="13" fill="#d8f2a8"/><path d="M-13,-118 h26 M0,-131 v26" stroke="#8a80a8" stroke-width="3"/>
          <path d="M-80,-90 h160 v-8 q-80,-8 -160,0z" fill="#fff" opacity=".9"/>
          <path d="M-24,0 v-36 a24,24 0 0 1 48,0 v36z" fill="#4a3a5a"/><circle cx="0" cy="-30" r="11" fill="none" stroke="#2f8a46" stroke-width="6"/><circle cx="0" cy="-20" r="3.5" fill="#e2433b"/>
          <circle cx="-50" cy="-50" r="10" fill="#d8f2a8"/><circle cx="50" cy="-50" r="10" fill="#d8f2a8"/>
          <path d="M-60,-104 q10,22 2,40 M54,-100 q8,16 2,30" stroke="#6a5a8a" stroke-width="3" fill="none" opacity=".6"/>
        </g>
        <g transform="translate(-140,-150) scale(.32)">${F.geist({ mood: 'boo' })}</g>
        <g transform="translate(150,-176) scale(.3) rotate(10)">${F.geist({ c: '#e8e0ff', hat: 'muetze' })}</g>
        <g transform="translate(48,-254) scale(.2)">${F.geist({ c: '#dff4ff', mood: 'laugh' })}</g>
        ${snowPine(-178, 40, .26)}${snowPine(184, 40, .3)}</g>`,
    tempel: () => `<g transform="translate(250,420)">
        <path d="M-180,0 L-80,-170 L-40,-200 L0,-226 L40,-200 L90,-160 L180,0Z" fill="#6a78a8"/>
        <path d="M0,-226 L40,-200 L90,-160 L180,0 L60,0Z" fill="#4a5888" opacity=".6"/>
        <path d="M-80,-170 L-40,-200 L0,-226 L40,-200 L90,-160 L70,-140 L40,-160 L14,-140 L-10,-170 L-40,-150 L-64,-160 Z" fill="#fff"/>
        <path d="M-180,0 C-120,-40 -60,-20 0,-36 C60,-20 130,-40 180,0Z" fill="url(#g5Snow)"/>
        <path d="M-20,-36 L-6,-120 M24,-36 L10,-120" stroke="#c8b48a" stroke-width="4" stroke-dasharray="6 6"/>
        <g transform="translate(0,-226)">
          <rect x="-44" y="-40" width="88" height="44" fill="#c8483a"/><rect x="-34" y="-34" width="68" height="38" fill="#8a2a2a"/>
          <rect x="-12" y="-30" width="24" height="34" rx="12" fill="#ffd56b"/>
          <path d="M-64,-40 Q-40,-50 0,-74 Q40,-50 64,-40 Q70,-48 74,-46 L60,-36 H-60 L-74,-46 Q-70,-48 -64,-40Z" fill="#3a4a7a"/>
          <path d="M-60,-40 Q-30,-52 0,-72 Q30,-52 60,-40Z" fill="#fff" opacity=".85"/>
          <rect x="-30" y="-92" width="60" height="22" fill="#c8483a"/>
          <path d="M-46,-88 Q-24,-98 0,-118 Q24,-98 46,-88 L40,-82 H-40Z" fill="#3a4a7a"/><path d="M-40,-88 Q-20,-98 0,-116 Q20,-98 40,-88Z" fill="#fff" opacity=".85"/>
          <circle cx="0" cy="-124" r="6" fill="url(#gGold)"/>
          ${[[-58, -30], [58, -30], [-36, -80], [36, -80]].map(([x, y]) => `<circle cx="${x}" cy="${y + 12}" r="18" fill="url(#g3Warm)"/><path d="M${x},${y - 2} v6" stroke="#3a2a1a" stroke-width="1.5"/><ellipse cx="${x}" cy="${y + 12}" rx="7" ry="9" fill="#ff8a3a"/><path d="M${x - 7},${y + 12} h14" stroke="#c8483a" stroke-width="1.5"/>`).join('')}
          <g transform="translate(78,-60) scale(.16)">${F.flacker({ mood: 'calm' })}</g>
        </g>
        ${snowPine(-150, 4, .3)}${snowPine(-120, 8, .24)}${snowPine(150, 6, .28)}</g>`,
    koenig: () => `<g transform="translate(960,470)">
        <path d="M-180,10 C-120,-50 120,-50 180,10Z" fill="url(#g5Snow)"/>
        <g transform="translate(0,-20)">
          <rect x="-110" y="-120" width="220" height="120" fill="url(#g5KingWall)"/>
          ${Array.from({ length: 9 }, (_, i) => `<rect x="${-110 + i * 25}" y="-134" width="15" height="16" fill="#8a84d8"/>`).join('')}
          ${[[-150, -200, 46], [104, -200, 46]].map(([x, y, w]) => `<rect x="${x}" y="${y}" width="${w}" height="${-y}" fill="url(#g5KingWall)"/>
            <path d="M${x - 8},${y} Q${x + w / 2},${y - 40} ${x + w / 2},${y - 80} Q${x + w / 2},${y - 40} ${x + w + 8},${y}Z" fill="#3a2a7a"/>
            <path d="M${x - 8},${y} L${x + w + 8},${y} L${x + w},${y + 8} H${x}Z" fill="#fff" opacity=".85"/>
            ${star5(x + w / 2, y - 86, 8, 'url(#gGold)')}
            <rect x="${x + w / 2 - 8}" y="${y + 40}" width="16" height="24" rx="8" fill="#ffd56b"/>`).join('')}
          <rect x="-44" y="-330" width="88" height="330" fill="url(#g5KingWall)"/>
          <path d="M-44,-330 h88 v10 h-88z" fill="#fff" opacity=".85"/>
          <g transform="translate(0,-334)"><path d="M-50,4 L-58,-40 L-28,-16 L0,-58 L28,-16 L58,-40 L50,4Z" fill="url(#gGold)" stroke="#b8780a" stroke-width="3" stroke-linejoin="round"/>
            <circle cx="0" cy="-60" r="7" fill="#e2433b"/><circle cx="-58" cy="-42" r="6" fill="#4fb0e8"/><circle cx="58" cy="-42" r="6" fill="#5cc860"/><circle cx="0" cy="-10" r="7" fill="#e2433b"/>
            <circle cx="0" cy="-30" r="60" fill="url(#g3StarGlow)" opacity=".6"/></g>
          ${[-270, -210, -150].map(y => `<rect x="-12" y="${y}" width="24" height="34" rx="12" fill="#ffd56b"/><circle cx="0" cy="${y + 17}" r="26" fill="url(#gGlow)" opacity=".35"/>`).join('')}
          <path d="M-30,0 v-50 a30,30 0 0 1 60,0 v50z" fill="#2a1f4a"/><path d="M-24,0 v-48 a24,24 0 0 1 48,0 v48z" fill="#5a3a8a"/>
          ${[-80, 64].map(x => `<rect x="${x}" y="-90" width="16" height="24" rx="8" fill="#ffd56b"/>`).join('')}
        </g>
        <g transform="translate(-150,-300) scale(.2) rotate(-8)">${F.geist({ c: '#fff0f4', mood: 'laugh' })}</g>
        ${snowPine(-170, 14, .3)}${snowPine(176, 14, .32)}</g>`,
    fest: () => `<g transform="translate(600,140)">
        <circle cx="-150" cy="-50" r="70" fill="url(#g3StarGlow)"/>
        ${star5(-150, -50, 34, 'url(#g3StarFill)', 'stroke="#d08a12" stroke-width="2.5" stroke-linejoin="round"')}
        <path d="M-120,40 C-40,70 40,40 120,10" stroke="#ffe58a" stroke-width="4" fill="none" stroke-dasharray="2 12" stroke-linecap="round" opacity=".8"/>
        ${[[-100, 50], [-60, 62], [-20, 60], [20, 50]].map(([x, y]) => sparkle(x, y, 6, '#fff6b0')).join('')}
        <g transform="translate(10,40) scale(.3)">${F.schlitten({ full: true, glow: true })}</g>
        <path d="M66,14 L110,-12 M66,6 L108,-18" stroke="#8a5a22" stroke-width="2.5"/>
        <g transform="translate(110,30) scale(.26) rotate(-8)">${F.rentier({ harness: true, mood: 'proud' })}</g>
        <g transform="translate(-2,10) scale(.15)">${F.santa({ pose: 'wave' })}</g>
        ${sparkle(150, -60, 9, '#fff')}${sparkle(-60, -70, 7, '#fff6b0')}${sparkle(200, 50, 6, '#fff')}</g>`
  };

  A.map4 = (st = {}) => {
    const done = st.done || {}, un = st.unlocked || {};
    const R = [
      { id: 'home', label: 'Maxis Burg', bx: 200, by: 752, bw: 170, px: 340, py: 560, hit: [40, 500, 340, 290], lock: null },
      { id: 'spuk', label: 'Geisterburg', bx: 620, by: 752, bw: 180, px: 800, py: 630, hit: [440, 430, 370, 350], lock: null },
      { id: 'tempel', label: 'Geistertempel', bx: 250, by: 456, bw: 210, px: 410, py: 160, hit: [60, 80, 380, 400], lock: [250, 300] },
      { id: 'koenig', label: 'Burg vom Geisterkönig', bx: 960, by: 532, bw: 300, px: 1130, py: 300, hit: [770, 60, 420, 450], lock: [960, 330] },
      { id: 'fest', label: 'Weihnachtsflug', bx: 600, by: 262, bw: 210, px: 790, py: 60, hit: [410, 30, 360, 250], lock: [600, 150] }
    ];
    const paths = ['M300,716 C370,724 440,718 490,704', 'M450,640 C410,600 410,540 400,494', 'M430,300 C540,290 660,330 790,370', 'M880,240 C860,190 820,160 760,150'];
    const regions = R.map(r => {
      const colored = r.id === 'home' || done[r.id];
      const art = `<g filter="url(#wc)">${map4Art[r.id]()}</g>`;
      const locked = r.lock && !un[r.id];
      return `<g class="region" data-r="${r.id}" role="button" tabindex="0" aria-label="${r.label}">
        <rect x="${r.hit[0]}" y="${r.hit[1]}" width="${r.hit[2]}" height="${r.hit[3]}" fill="transparent"/>
        ${colored ? art : `<g filter="url(#grey)">${art}</g>`}${locked ? lockAt(r.lock[0], r.lock[1]) : ''}
        ${banner(r.bx, r.by, r.label, r.bw)}
        ${done[r.id] && r.id !== 'home' ? doneStar(r.bx + r.bw / 2 + 6, r.by - 40) : ''}</g>`;
    }).join('');
    return `<svg viewBox="0 0 1200 800" preserveAspectRatio="xMidYMid meet" role="img" aria-label="Landkarte">
      <rect width="1200" height="800" fill="url(#g5MapSky)"/>
      <g filter="url(#wc)">
        ${H.stars(90, 1200, 420, 21)}
        <circle cx="1110" cy="86" r="110" fill="url(#g5Moon)"/><circle cx="1110" cy="86" r="44" fill="#fff6d0"/><circle cx="1096" cy="76" r="8" fill="#f0e2a8" opacity=".7"/><circle cx="1122" cy="100" r="6" fill="#f0e2a8" opacity=".7"/>
        <path d="M0,470 L120,380 L200,430 L330,330 L470,440 L560,400 L680,450 L820,360 L940,430 L1060,370 L1200,440 V800 H0Z" fill="#7a88bc" opacity=".7"/>
        <path d="M120,380 L150,402 L170,396 L200,430 L160,410 L140,414Z M330,330 L370,362 L350,360 L330,374 L310,358 L296,360Z M820,360 L860,390 L840,388 L822,400 L800,386 L788,388Z M1060,370 L1090,394 L1070,392 L1052,402 L1040,390Z" fill="#fff" opacity=".8"/>
        <path d="M0,520 C150,470 300,500 450,480 C600,460 750,500 900,470 C1020,450 1120,480 1200,470 V800 H0Z" fill="url(#g5Snow)"/>
        <path d="M0,620 C200,590 400,630 600,610 C800,590 1000,630 1200,600 V800 H0Z" fill="#eef3fc"/>
        <path d="M0,520 C150,470 300,500 450,480 C600,460 750,500 900,470 C1020,450 1120,480 1200,470" stroke="#fff" stroke-width="6" fill="none" opacity=".7"/>
        ${[[480, 560], [880, 600], [1040, 560], [140, 600], [1150, 640], [420, 640]].map(([x, y]) => `<path d="M${x - 40},${y} q40,-22 80,0z" fill="#c8d4ec" opacity=".7"/>`).join('')}
        ${snowPine(450, 520, .3)}${snowPine(476, 528, .24)}${snowPine(1150, 520, .3)}${snowPine(860, 640, .26)}${snowPine(1080, 660, .3)}${snowPine(30, 560, .28)}
        <g transform="translate(1110,730)"><circle r="40" fill="#f6eedc" stroke="#5a5a8a" stroke-width="3"/><path d="M0,-36 L7,0 L0,36 L-7,0Z" fill="#a8302a"/><path d="M-36,0 L0,-7 L36,0 L0,7Z" fill="#3a4a7a"/><text x="0" y="-44" text-anchor="middle" font-family="Andika, sans-serif" font-size="20" font-weight="700" fill="#2a3a6a">N</text></g>
      </g>
      ${paths.map((d, i) => `<path d="${d}" stroke="${i >= 2 ? '#ffe58a' : '#7a4a3a'}" stroke-width="6" fill="none" stroke-dasharray="2 16" stroke-linecap="round" opacity=".85"/>`).join('')}
      ${regions}
      <g opacity=".85">${snowfall(70, 5)}</g>
      <rect width="1200" height="800" filter="url(#paper)" opacity=".22" style="mix-blend-mode:multiply" pointer-events="none"/>
      <rect width="1200" height="800" fill="url(#g5MapVig)" pointer-events="none"/>
      ${R.map(r => pin(r.id, r.px, r.py)).join('')}
    </svg>`;
  };
})();
