/* Gemalte Bilder für Ritter Maxi – alles als SVG, mit Aquarell-Filter.
   Licht kommt immer von oben links. */
(function () {
  const A = {};

  /* ---------- gemeinsame Defs: Filter + Verläufe (einmal im Dokument) ---------- */
  A.defs = `
  <svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>
    <filter id="wc" x="-8%" y="-8%" width="116%" height="116%" color-interpolation-filters="sRGB">
      <feTurbulence type="fractalNoise" baseFrequency="0.03" numOctaves="2" seed="7" result="t"/>
      <feDisplacementMap in="SourceGraphic" in2="t" scale="6" xChannelSelector="R" yChannelSelector="G" result="d"/>
      <feTurbulence type="fractalNoise" baseFrequency="0.8" numOctaves="2" seed="3" result="g"/>
      <feColorMatrix in="g" type="matrix" values="0 0 0 0 .25  0 0 0 0 .15  0 0 0 0 .05  .55 0 0 0 -.22" result="ga"/>
      <feComposite in="ga" in2="d" operator="in" result="gi"/>
      <feMerge><feMergeNode in="d"/><feMergeNode in="gi"/></feMerge>
    </filter>
    <filter id="grey" color-interpolation-filters="sRGB"><feColorMatrix type="saturate" values=".12"/><feComponentTransfer><feFuncR type="linear" slope=".85" intercept=".06"/><feFuncG type="linear" slope=".85" intercept=".06"/><feFuncB type="linear" slope=".9" intercept=".08"/></feComponentTransfer></filter>
    <filter id="soft" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="6"/></filter>
    <filter id="paper" x="0" y="0" width="100%" height="100%" color-interpolation-filters="sRGB">
      <feTurbulence type="fractalNoise" baseFrequency="0.006 0.009" numOctaves="4" seed="11" result="n"/>
      <feColorMatrix in="n" type="matrix" values="0 0 0 0 .55  0 0 0 0 .4  0 0 0 0 .22  1.6 0 0 0 -.62"/>
    </filter>
    <linearGradient id="gDawn" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6fa6d8"/><stop offset=".55" stop-color="#f4c99b"/><stop offset="1" stop-color="#f7a77a"/></linearGradient>
    <linearGradient id="gDay" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5d9bd6"/><stop offset="1" stop-color="#cfe6f2"/></linearGradient>
    <linearGradient id="gNight" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#141f45"/><stop offset="1" stop-color="#3e3a72"/></linearGradient>
    <linearGradient id="gForest" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1f4a4a"/><stop offset="1" stop-color="#5c8a5a"/></linearGradient>
    <linearGradient id="gStorm" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2b2146"/><stop offset=".6" stop-color="#6b4b7e"/><stop offset="1" stop-color="#c58a73"/></linearGradient>
    <linearGradient id="gDusk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1e2a5e"/><stop offset=".6" stop-color="#7a4f8e"/><stop offset="1" stop-color="#f19b6a"/></linearGradient>
    <linearGradient id="gSteel" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f3f6fa"/><stop offset=".5" stop-color="#b7c2cf"/><stop offset="1" stop-color="#7d8898"/></linearGradient>
    <linearGradient id="gDark" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#6b5f80"/><stop offset=".5" stop-color="#3a3148"/><stop offset="1" stop-color="#1a1522"/></linearGradient>
    <linearGradient id="gBlue" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#4f86d6"/><stop offset="1" stop-color="#1f3f88"/></linearGradient>
    <linearGradient id="gPurple" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#8a4bb0"/><stop offset="1" stop-color="#3d1858"/></linearGradient>
    <linearGradient id="gGold" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffe58a"/><stop offset="1" stop-color="#d08a12"/></linearGradient>
    <linearGradient id="gWater" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7cc3e0"/><stop offset="1" stop-color="#2f6f9f"/></linearGradient>
    <linearGradient id="gStone" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#d9d2c4"/><stop offset="1" stop-color="#8f8676"/></linearGradient>
    <linearGradient id="gDarkStone" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#6c6278"/><stop offset="1" stop-color="#2d2636"/></linearGradient>
    <linearGradient id="gGreen" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#8fd16a"/><stop offset="1" stop-color="#2f8a46"/></linearGradient>
    <linearGradient id="gWood" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#a26a3c"/><stop offset="1" stop-color="#6b3f20"/></linearGradient>
    <radialGradient id="gVig" cx=".5" cy=".45" r=".75"><stop offset=".6" stop-color="#2a1608" stop-opacity="0"/><stop offset="1" stop-color="#2a1608" stop-opacity=".3"/></radialGradient>
    <radialGradient id="gGlow" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#fff6c8" stop-opacity=".95"/><stop offset="1" stop-color="#fff6c8" stop-opacity="0"/></radialGradient>
    <radialGradient id="gSun" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#fff7d6"/><stop offset=".5" stop-color="#ffd97a"/><stop offset="1" stop-color="#ffb84d" stop-opacity="0"/></radialGradient>
  </defs></svg>`;

  /* ---------- kleine Bausteine ---------- */
  const cloud = (x, y, s = 1, c = '#fff', o = .85) =>
    `<g transform="translate(${x},${y}) scale(${s})" opacity="${o}"><ellipse cx="0" cy="0" rx="70" ry="26" fill="${c}"/><ellipse cx="-40" cy="6" rx="44" ry="20" fill="${c}"/><ellipse cx="38" cy="-10" rx="46" ry="30" fill="${c}"/><ellipse cx="0" cy="12" rx="90" ry="14" fill="#000" opacity=".06"/></g>`;

  const tree = (x, y, s = 1, c1 = '#4f9a4a', c2 = '#2f6b3a', c3 = '#8fcf6a') =>
    `<g transform="translate(${x},${y}) scale(${s})">
      <ellipse cx="10" cy="2" rx="70" ry="12" fill="#000" opacity=".15"/>
      <path d="M-12,0 C-8,-40 -10,-80 -16,-110 L14,-110 C8,-80 10,-40 16,0 Z" fill="url(#gWood)"/>
      <path d="M2,-60 C20,-80 30,-90 46,-96" stroke="#6b3f20" stroke-width="7" fill="none" stroke-linecap="round"/>
      <circle cx="0" cy="-150" r="62" fill="${c2}"/>
      <circle cx="-48" cy="-118" r="44" fill="${c2}"/>
      <circle cx="48" cy="-114" r="46" fill="${c2}"/>
      <circle cx="-14" cy="-162" r="50" fill="${c1}"/>
      <circle cx="-50" cy="-126" r="34" fill="${c1}"/>
      <circle cx="30" cy="-132" r="36" fill="${c1}"/>
      <circle cx="-28" cy="-182" r="22" fill="${c3}" opacity=".8"/>
      <circle cx="-62" cy="-138" r="14" fill="${c3}" opacity=".7"/>
    </g>`;

  const pine = (x, y, s = 1, c1 = '#2c5f4e', c2 = '#1b3f37') =>
    `<g transform="translate(${x},${y}) scale(${s})">
      <rect x="-8" y="-30" width="16" height="32" fill="#5a3a22"/>
      <path d="M0,-200 L-60,-30 L60,-30 Z" fill="${c2}"/>
      <path d="M0,-200 L-60,-30 L0,-30 Z" fill="${c1}"/>
      <path d="M0,-200 L-44,-90 L44,-90 Z" fill="${c2}"/><path d="M0,-200 L-44,-90 L0,-90 Z" fill="${c1}"/>
    </g>`;

  const flowers = (pts, cols = ['#f25c78', '#ffd23f', '#ffffff', '#9b7bf2']) =>
    pts.map(([x, y], i) => `<g transform="translate(${x},${y})"><path d="M0,0 v-16" stroke="#3f7f3a" stroke-width="3"/>
      <circle cx="0" cy="-18" r="7" fill="${cols[i % cols.length]}"/><circle cx="0" cy="-18" r="2.6" fill="#f7b32b"/></g>`).join('');

  const grassTufts = (pts, c = '#3f8a3e') =>
    pts.map(([x, y]) => `<path d="M${x},${y} q-4,-16 -10,-22 M${x},${y} q0,-18 2,-26 M${x},${y} q6,-14 12,-18" stroke="${c}" stroke-width="3" fill="none" stroke-linecap="round"/>`).join('');

  const flag = (x, y, c = '#c4372b', s = 1) =>
    `<g transform="translate(${x},${y}) scale(${s})"><path d="M0,0 v-46" stroke="#5a3a22" stroke-width="3"/><path d="M1,-46 q16,-6 30,2 q-8,8 0,16 q-14,-6 -30,0 z" fill="${c}"/></g>`;

  const castle = (x, y, s = 1, p = {}) => {
    const w = p.wall || 'url(#gStone)', r = p.roof || '#2f5fb3', d = p.dark || '#7d7466', fl = p.flag || '#c4372b', win = p.win || '#3b2a1e';
    const tower = (tx, ty, tw, th) => `
      <rect x="${tx}" y="${ty}" width="${tw}" height="${th}" fill="${w}"/>
      <rect x="${tx + tw * .62}" y="${ty}" width="${tw * .38}" height="${th}" fill="${d}" opacity=".35"/>
      <path d="M${tx - 10},${ty} L${tx + tw / 2},${ty - tw * 1.1} L${tx + tw + 10},${ty} Z" fill="${r}"/>
      <path d="M${tx + tw / 2},${ty - tw * 1.1} L${tx + tw + 10},${ty} L${tx + tw / 2},${ty} Z" fill="#000" opacity=".2"/>
      <rect x="${tx + tw / 2 - 7}" y="${ty + 30}" width="14" height="22" rx="7" fill="${win}"/>
      ${flag(tx + tw / 2, ty - tw * 1.1, fl)}`;
    const cren = (cx, cy, cw, n) => Array.from({ length: n }, (_, i) => `<rect x="${cx + i * cw / n}" y="${cy - 14}" width="${cw / n * .55}" height="16" fill="${w}"/>`).join('');
    return `<g transform="translate(${x},${y}) scale(${s})">
      <rect x="-150" y="-150" width="300" height="150" fill="${w}"/>
      <rect x="40" y="-150" width="110" height="150" fill="${d}" opacity=".3"/>
      ${cren(-150, -150, 300, 12)}
      ${tower(-200, -230, 70, 230)}${tower(130, -230, 70, 230)}${tower(-40, -300, 80, 160)}
      <path d="M-40,0 v-70 a40,40 0 0 1 80,0 v70 z" fill="${win}"/>
      <path d="M-34,0 v-66 a34,34 0 0 1 68,0 v66" fill="none" stroke="#6b4a2a" stroke-width="6"/>
      ${[-100, 80].map(wx => `<rect x="${wx}" y="-110" width="18" height="28" rx="9" fill="${win}"/>`).join('')}
    </g>`;
  };

  const torch = (x, y) => `<g transform="translate(${x},${y})"><circle cx="0" cy="-30" r="46" fill="url(#gGlow)" opacity=".7"/>
    <rect x="-5" y="-14" width="10" height="34" fill="#4a2e18"/><path d="M0,-44 q14,14 8,26 q-8,6 -16,0 q-6,-12 8,-26z" fill="#ff9a2a"/><path d="M0,-34 q6,8 3,14 q-4,3 -7,0 q-2,-6 4,-14z" fill="#ffe27a"/></g>`;

  const stars = (n, w = 1200, h = 300, seed = 3) => {
    let s = seed, out = '';
    const r = () => (s = (s * 9301 + 49297) % 233280) / 233280;
    for (let i = 0; i < n; i++) out += `<circle cx="${(r() * w) | 0}" cy="${(r() * h) | 0}" r="${(1 + r() * 2).toFixed(1)}" fill="#fff8d8" opacity="${(.4 + r() * .6).toFixed(2)}"/>`;
    return out;
  };

  const hills = (cols, base = 520) => cols.map((c, i) => {
    const y = base + i * 45, a = 40 + i * 10;
    return `<path d="M0,${y} C200,${y - a} 380,${y - a * .3} 600,${y - a * .8} S1000,${y - a * 1.2} 1200,${y - a * .4} V675 H0 Z" fill="${c}"/>`;
  }).join('');

  const paperOverlay = () => `<rect width="1200" height="675" filter="url(#paper)" opacity=".32" style="mix-blend-mode:multiply" pointer-events="none"/><rect width="1200" height="675" fill="url(#gVig)" pointer-events="none"/>`;

  /* ---------- Hintergründe ---------- */
  const BG = {};

  BG.castle = () => `
    <rect width="1200" height="675" fill="url(#gDawn)"/>
    <circle cx="960" cy="200" r="150" fill="url(#gSun)"/>
    ${cloud(220, 110, 1.1)}${cloud(700, 80, .8)}${cloud(1050, 140, .7, '#fff2e0')}
    <path d="M0,420 C150,360 300,380 420,350 S700,330 860,370 S1100,330 1200,360 V675 H0Z" fill="#9fb7c9" opacity=".8"/>
    ${castle(840, 470, .9)}
    ${hills(['#8cc46a', '#6fb055', '#5a9c48'], 500)}
    ${tree(120, 560, .9)}${tree(1110, 590, 1.1, '#5aa650', '#2f6b3a')}
    ${flowers([[520, 640], [560, 655], [610, 640], [700, 660], [980, 650], [1020, 662], [180, 650], [240, 664]])}
    ${grassTufts([[300, 640], [460, 660], [760, 650], [900, 664], [1150, 660]])}
    <path d="M560,675 C600,600 700,560 790,500 L830,500 C760,570 700,620 690,675Z" fill="#e2c48e" opacity=".9"/>`;

  BG.night = () => `
    <rect width="1200" height="675" fill="url(#gNight)"/>
    ${stars(70, 1200, 380)}
    <circle cx="200" cy="120" r="46" fill="#fff4c8"/><circle cx="220" cy="108" r="40" fill="#24305e"/>
    ${cloud(700, 120, 1, '#5b5a8c', .6)}${cloud(1000, 200, .8, '#5b5a8c', .5)}
    <path d="M0,430 C200,380 340,400 480,370 S800,350 1000,390 S1150,360 1200,380 V675 H0Z" fill="#3a4a6e"/>
    ${castle(840, 480, .9, { wall: '#7f86a3', dark: '#3c4160', roof: '#24407a', win: '#ffd56b' })}
    ${hills(['#2f4f4a', '#284540', '#1f3833'], 510)}
    ${tree(130, 570, .9, '#2f5a44', '#1e3d30', '#3e6e52')}`;

  BG.meadow = () => `
    <rect width="1200" height="675" fill="url(#gDay)"/>
    ${cloud(180, 110)}${cloud(620, 70, .9)}${cloud(1000, 130, 1.1)}
    <path d="M0,400 C250,340 420,380 640,350 S1000,330 1200,370 V675 H0Z" fill="#a9c9a0"/>
    ${pine(1000, 420, .5, '#5f8f74', '#4b7a62')}${pine(1060, 425, .45, '#5f8f74', '#4b7a62')}${pine(130, 430, .5, '#5f8f74', '#4b7a62')}
    ${hills(['#9bd47a', '#7cc15e', '#64ad4c'], 490)}
    ${flowers([[80, 640], [140, 660], [420, 650], [470, 664], [640, 652], [700, 668], [930, 650], [1000, 664], [1100, 640], [1150, 660]])}
    ${grassTufts([[250, 650], [560, 660], [800, 650], [1060, 662]])}`;

  BG.tree = () => `
    <rect width="1200" height="675" fill="url(#gDay)"/>
    ${cloud(300, 100)}${cloud(1050, 80, .8)}
    <path d="M0,420 C250,360 420,390 640,370 S1000,350 1200,380 V675 H0Z" fill="#a9c9a0"/>
    ${hills(['#9bd47a', '#7cc15e', '#64ad4c'], 500)}
    <g transform="translate(960,620) scale(2.1)">
      <ellipse cx="0" cy="2" rx="110" ry="14" fill="#000" opacity=".15"/>
      <path d="M-26,0 C-18,-50 -22,-100 -30,-140 L30,-140 C22,-100 18,-50 26,0Z" fill="url(#gWood)"/>
      <path d="M-10,-120 C-50,-150 -80,-150 -112,-156" stroke="#6b3f20" stroke-width="12" fill="none" stroke-linecap="round"/>
      <circle cx="0" cy="-190" r="80" fill="#2f6b3a"/><circle cx="-70" cy="-160" r="56" fill="#2f6b3a"/><circle cx="66" cy="-150" r="58" fill="#2f6b3a"/>
      <circle cx="-20" cy="-206" r="64" fill="#4f9a4a"/><circle cx="-80" cy="-170" r="40" fill="#4f9a4a"/><circle cx="40" cy="-172" r="44" fill="#4f9a4a"/>
      <circle cx="-40" cy="-236" r="26" fill="#8fcf6a" opacity=".8"/>
      <circle cx="30" cy="-210" r="6" fill="#e2433b"/><circle cx="-60" cy="-196" r="6" fill="#e2433b"/><circle cx="58" cy="-160" r="6" fill="#e2433b"/>
    </g>
    ${flowers([[80, 640], [140, 660], [380, 650], [440, 664], [600, 650]])}
    ${grassTufts([[250, 650], [520, 660], [700, 650]])}`;

  BG.ravens = () => `
    <rect width="1200" height="675" fill="url(#gStorm)"/>
    ${cloud(200, 120, 1.2, '#4b3a66', .7)}${cloud(800, 90, 1, '#4b3a66', .6)}
    <path d="M0,430 L180,300 L300,380 L460,250 L620,390 L800,280 L980,400 L1200,300 V675 H0Z" fill="#5a4a6a"/>
    <path d="M0,500 C300,450 500,480 700,460 S1000,440 1200,470 V675 H0Z" fill="#7a8a5a"/>
    <path d="M0,560 C300,530 600,560 1200,540 V675 H0Z" fill="#667a4c"/>
    <path d="M420,675 C480,600 560,540 640,470 L700,470 C640,560 600,620 620,675Z" fill="#b8a27a" opacity=".85"/>
    ${[[80, 600], [1100, 610], [960, 640]].map(([x, y]) => `<path d="M${x - 40},${y} q10,-40 40,-46 q30,4 40,46z" fill="#7a7070"/>`).join('')}`;

  BG.yard = () => `
    <rect width="1200" height="675" fill="url(#gDay)"/>
    ${cloud(260, 80, .9)}${cloud(900, 60, .8)}
    <rect x="0" y="150" width="1200" height="330" fill="url(#gStone)"/>
    ${Array.from({ length: 30 }, (_, i) => `<rect x="${i * 40}" y="136" width="24" height="18" fill="#cfc6b6"/>`).join('')}
    ${Array.from({ length: 8 }, (_, r) => Array.from({ length: 13 }, (_, c) => `<rect x="${c * 96 + (r % 2) * 48 - 20}" y="${160 + r * 40}" width="92" height="36" rx="4" fill="none" stroke="#8f8676" stroke-width="2" opacity=".5"/>`).join('')).join('')}
    <path d="M200,160 v140 l40,-20 l40,20 v-140z" fill="#2f5fb3"/><path d="M232,200 l8,-14 l8,14 l14,-6 l-6,16 h-32 l-6,-16z" fill="#f0b429"/>
    <path d="M920,160 v140 l40,-20 l40,20 v-140z" fill="#c4372b"/><circle cx="960" cy="210" r="14" fill="#f0b429"/>
    <path d="M0,480 H1200 V675 H0Z" fill="#d8bd86"/>
    <path d="M0,480 H1200 V500 H0Z" fill="#000" opacity=".08"/>
    <g transform="translate(1020,600)">
      <ellipse cx="0" cy="4" rx="60" ry="10" fill="#000" opacity=".15"/>
      <rect x="-6" y="-170" width="12" height="172" fill="#6b3f20"/><rect x="-60" y="-140" width="120" height="12" rx="6" fill="#6b3f20"/>
      <ellipse cx="0" cy="-95" rx="40" ry="55" fill="#e8c46a"/><ellipse cx="-12" cy="-110" rx="14" ry="22" fill="#fff0a8" opacity=".6"/>
      <circle cx="0" cy="-185" r="26" fill="#e8c46a"/><circle cx="0" cy="-95" r="16" fill="none" stroke="#c4372b" stroke-width="6"/>
    </g>
    ${[[140, 560], [300, 600], [720, 580], [860, 640], [520, 650]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="14" ry="5" fill="#a9895a" opacity=".6"/>`).join('')}
    <g transform="translate(120,520)"><rect x="0" y="0" width="70" height="60" rx="6" fill="#8a5a30"/><path d="M0,20 h70 M0,40 h70" stroke="#5a3a1a" stroke-width="3"/></g>`;

  BG.cross = () => `
    <rect width="1200" height="675" fill="url(#gDay)"/>
    ${cloud(600, 80, 1)}${cloud(1000, 120, .8)}
    <path d="M0,380 C200,330 400,360 600,340 S1000,320 1200,350 V675 H0Z" fill="#a9c9a0"/>
    <rect x="0" y="250" width="420" height="300" fill="#1f4a3a"/>
    ${[40, 110, 190, 270, 350].map((x, i) => pine(x, 470 + (i % 2) * 20, .9 + (i % 3) * .15, '#2c5f4e', '#173a31')).join('')}
    <path d="M780,675 C860,560 980,500 1200,460 V560 C1040,580 940,620 900,675Z" fill="url(#gWater)"/>
    <path d="M840,660 c30,-10 60,-10 90,0 M950,600 c30,-10 60,-10 90,0 M1050,540 c30,-8 60,-8 90,0" stroke="#e6f6ff" stroke-width="4" fill="none" opacity=".7"/>
    ${hills(['#9bd47a', '#80c463'], 560)}
    <path d="M560,675 C580,600 600,560 600,520 C600,480 520,440 380,420 L430,410 C560,430 620,470 640,500 C660,470 740,430 860,420 L900,430 C780,450 700,480 680,520 C680,560 700,600 740,675Z" fill="#e2c48e"/>
    <g transform="translate(640,520)">
      <ellipse cx="0" cy="6" rx="40" ry="8" fill="#000" opacity=".15"/>
      <rect x="-7" y="-150" width="14" height="156" fill="#6b3f20"/>
      <path d="M-10,-140 h-90 l-24,22 l24,22 h90z" fill="#a26a3c"/>
      <path d="M10,-100 h90 l24,22 l-24,22 h-90z" fill="#a26a3c"/>
      ${pine(-58, -94, .22, '#2c5f4e', '#173a31')}
      <path d="M40,-80 q10,-10 20,0 t20,0 M40,-68 q10,-10 20,0 t20,0" stroke="#2f6f9f" stroke-width="5" fill="none"/>
    </g>
    ${flowers([[480, 640], [520, 660], [820, 650]])}`;

  BG.forest = () => `
    <rect width="1200" height="675" fill="url(#gForest)"/>
    ${[0, 1, 2].map(i => `<path d="M${380 + i * 220},0 L${300 + i * 260},675 L${420 + i * 260},675 L${440 + i * 220},0Z" fill="#fff6c8" opacity=".12"/>`).join('')}
    ${[60, 240, 520, 760, 1000, 1160].map((x, i) => pine(x, 430, 1.4 + (i % 2) * .3, '#2f6656', '#204a40')).join('')}
    <path d="M0,470 C300,430 600,460 900,440 S1100,450 1200,450 V675 H0Z" fill="#2f5a3c"/>
    <path d="M0,540 C300,520 600,550 1200,530 V675 H0Z" fill="#3e7046"/>
    <g transform="translate(900,640)"><path d="M-60,0 C-50,-200 -40,-400 -70,-675 L70,-675 C40,-400 50,-200 60,0Z" fill="#4a3322"/><path d="M20,0 C30,-200 40,-400 30,-675 L70,-675 C40,-400 50,-200 60,0Z" fill="#2a1c12" opacity=".5"/>
      <path d="M-40,-300 C-120,-330 -180,-330 -260,-340" stroke="#4a3322" stroke-width="18" stroke-linecap="round" fill="none"/></g>
    <g transform="translate(110,600)"><path d="M-40,0 C-30,-200 -30,-400 -50,-675 L50,-675 C30,-400 30,-200 40,0Z" fill="#3a2a1c"/></g>
    ${[[300, 640, '#d84a3a'], [340, 650, '#e8a23a'], [1080, 650, '#d84a3a'], [760, 660, '#d84a3a']].map(([x, y, c]) => `<g transform="translate(${x},${y})"><rect x="-4" y="-14" width="8" height="16" fill="#f3e6cc"/><path d="M-16,-12 q16,-24 32,0z" fill="${c}"/><circle cx="-4" cy="-18" r="2.5" fill="#fff"/><circle cx="5" cy="-16" r="2" fill="#fff"/></g>`).join('')}
    ${[[200, 300], [420, 220], [640, 360], [1040, 250], [560, 160], [760, 260]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="10" fill="url(#gGlow)"/><circle cx="${x}" cy="${y}" r="2.5" fill="#fff7b0"/>`).join('')}`;

  BG.river = () => `
    <rect width="1200" height="675" fill="url(#gDay)"/>
    ${cloud(200, 90)}${cloud(900, 70, .9)}
    <path d="M0,360 C250,300 420,330 640,310 S1000,290 1200,320 V675 H0Z" fill="#a9c9a0"/>
    ${pine(100, 380, .7, '#5f8f74', '#4b7a62')}${pine(1100, 370, .7, '#5f8f74', '#4b7a62')}
    <path d="M0,420 C300,400 600,410 1200,400 V675 H0Z" fill="#7cc15e"/>
    <path d="M0,470 C300,450 900,460 1200,450 V600 C900,610 300,600 0,610Z" fill="url(#gWater)"/>
    ${[[100, 500], [380, 540], [700, 500], [980, 560], [250, 580], [850, 520]].map(([x, y]) => `<path d="M${x},${y} c20,-8 40,-8 60,0" stroke="#e6f6ff" stroke-width="4" fill="none" opacity=".75"/>`).join('')}
    <g>
      <path d="M380,470 C480,340 720,340 820,470 L780,470 C700,380 500,380 420,470Z" fill="url(#gStone)"/>
      <path d="M360,470 C470,360 730,360 840,470 L840,440 C730,330 470,330 360,440Z" fill="#c9bfae"/>
      <path d="M420,470 C500,385 700,385 780,470Z" fill="#2a5a7a" opacity=".55"/>
      ${Array.from({ length: 9 }, (_, i) => `<path d="M${380 + i * 52},${ 448 - Math.sin(i / 8 * Math.PI) * 100} v18" stroke="#8f8676" stroke-width="2"/>`).join('')}
    </g>
    <path d="M0,610 C300,600 900,600 1200,600 V675 H0Z" fill="#64ad4c"/>
    ${flowers([[60, 650], [120, 664], [1080, 650], [1140, 664]])}
    ${grassTufts([[200, 650], [560, 660], [960, 650]])}`;

  BG.tower = () => `
    <rect width="1200" height="675" fill="url(#gStorm)"/>
    ${cloud(200, 100, 1.3, '#3d2d58', .8)}${cloud(650, 70, 1.1, '#3d2d58', .7)}${cloud(1050, 130, 1.2, '#3d2d58', .8)}
    <path d="M980,40 l-30,80 h26 l-34,90 l70,-110 h-28 l30,-60z" fill="#ffe27a" opacity=".85"/>
    <path d="M0,520 C200,430 400,330 600,320 S1000,430 1200,520 V675 H0Z" fill="#4a3a5a"/>
    <g transform="translate(600,420)">
      <rect x="-190" y="-160" width="380" height="160" fill="url(#gDarkStone)"/>
      ${Array.from({ length: 14 }, (_, i) => `<path d="M${-190 + i * 27.5},-160 v-18 h16 v18" fill="#4b4258"/>`).join('')}
      <rect x="-250" y="-300" width="80" height="300" fill="url(#gDarkStone)"/><path d="M-262,-300 L-210,-390 L-158,-300Z" fill="#2a1f38"/>
      <rect x="170" y="-300" width="80" height="300" fill="url(#gDarkStone)"/><path d="M158,-300 L210,-390 L262,-300Z" fill="#2a1f38"/>
      <rect x="-50" y="-360" width="100" height="200" fill="url(#gDarkStone)"/><path d="M-64,-360 L0,-470 L64,-360Z" fill="#2a1f38"/>
      ${[[-210, -240], [210, -240], [0, -300]].map(([x, y]) => `<rect x="${x - 9}" y="${y}" width="18" height="28" rx="9" fill="#ffcf4a"/>`).join('')}
      ${flag(0, -470, '#5b2a7a', 1.2)}
      <path d="M-70,0 v-90 a70,70 0 0 1 140,0 v90z" fill="#2a1a12"/>
      <path d="M-62,0 v-86 a62,62 0 0 1 124,0 v86z" fill="url(#gWood)"/>
      ${[-40, -14, 14, 40].map(x => `<path d="M${x},0 v-140" stroke="#3a2412" stroke-width="5" opacity=".7"/>`).join('')}
      <path d="M-62,-40 h124 M-62,-90 h124" stroke="#2a1f1f" stroke-width="8"/>
      <circle cx="0" cy="-64" r="14" fill="url(#gGold)"/><path d="M-4,-62 h8 v12 h-8z" fill="#3a2412"/>
    </g>
    <path d="M0,600 C300,570 900,580 1200,600 V675 H0Z" fill="#3a2f45"/>
    <path d="M520,675 C560,600 580,500 600,420 C620,500 640,600 680,675Z" fill="#8a7a6a" opacity=".7"/>`;

  BG.arena = () => `
    <rect width="1200" height="675" fill="url(#gStorm)"/>
    <rect x="0" y="120" width="1200" height="360" fill="url(#gDarkStone)"/>
    ${Array.from({ length: 30 }, (_, i) => `<rect x="${i * 40}" y="104" width="24" height="20" fill="#4b4258"/>`).join('')}
    ${Array.from({ length: 9 }, (_, r) => Array.from({ length: 13 }, (_, c) => `<rect x="${c * 96 + (r % 2) * 48 - 20}" y="${130 + r * 38}" width="92" height="34" rx="4" fill="none" stroke="#1d1726" stroke-width="2" opacity=".6"/>`).join('')).join('')}
    <path d="M140,130 v170 l40,-24 l40,24 v-170z" fill="#5b2a7a"/><circle cx="180" cy="190" r="22" fill="#f0b429"/><path d="M166,180 l6,-12 l4,10 M194,180 l-6,-12 l-4,10" stroke="#f0b429" stroke-width="5"/><circle cx="173" cy="190" r="3" fill="#2a1f38"/><circle cx="187" cy="190" r="3" fill="#2a1f38"/>
    <path d="M980,130 v170 l40,-24 l40,24 v-170z" fill="#5b2a7a"/><circle cx="1020" cy="190" r="22" fill="#f0b429"/><path d="M1006,180 l6,-12 l4,10 M1034,180 l-6,-12 l-4,10" stroke="#f0b429" stroke-width="5"/><circle cx="1013" cy="190" r="3" fill="#2a1f38"/><circle cx="1027" cy="190" r="3" fill="#2a1f38"/>
    ${torch(400, 280)}${torch(800, 280)}
    <path d="M0,480 H1200 V675 H0Z" fill="#6a5a50"/>
    ${Array.from({ length: 6 }, (_, r) => Array.from({ length: 10 }, (_, c) => `<rect x="${c * 130 + (r % 2) * 65 - 30}" y="${486 + r * 32}" width="124" height="28" rx="4" fill="#7c6a5e" opacity=".6"/>`).join('')).join('')}
    <path d="M0,480 H1200 V500 H0Z" fill="#000" opacity=".2"/>`;

  BG.feast = () => `
    <rect width="1200" height="675" fill="url(#gDusk)"/>
    ${stars(40, 1200, 260, 9)}
    ${[[200, 120, '#ffd23f'], [520, 80, '#f25c78'], [880, 110, '#7fd8ff'], [1080, 70, '#b8f27a']].map(([x, y, c]) => Array.from({ length: 12 }, (_, i) => {
      const a = i / 12 * Math.PI * 2; return `<path d="M${x + Math.cos(a) * 14},${y + Math.sin(a) * 14} L${x + Math.cos(a) * 48},${y + Math.sin(a) * 48}" stroke="${c}" stroke-width="5" stroke-linecap="round"/>`;
    }).join('') + `<circle cx="${x}" cy="${y}" r="8" fill="#fff"/>`).join('')}
    ${castle(600, 470, .95, { wall: '#c9b8b0', dark: '#6a5a70', roof: '#2f5fb3', win: '#ffd56b' })}
    ${hills(['#5f8a5a', '#4f7a4c', '#43693f'], 500)}
    <path d="M60,240 Q600,330 1140,240" stroke="#3a2a1e" stroke-width="3" fill="none"/>
    ${Array.from({ length: 11 }, (_, i) => { const x = 60 + i * 108, y = 240 + Math.sin(i / 10 * Math.PI) * 44; return `<circle cx="${x}" cy="${y + 16}" r="26" fill="url(#gGlow)" opacity=".6"/><rect x="${x - 10}" y="${y + 4}" width="20" height="26" rx="8" fill="${['#f25c78', '#ffd23f', '#7fd8ff'][i % 3]}"/>`; }).join('')}
    <g transform="translate(600,640)"><rect x="-260" y="-56" width="520" height="16" rx="6" fill="#8a5a30"/><rect x="-240" y="-40" width="14" height="40" fill="#6b3f20"/><rect x="226" y="-40" width="14" height="40" fill="#6b3f20"/>
      <ellipse cx="-150" cy="-62" rx="44" ry="12" fill="#e8e0d0"/><path d="M-180,-66 q30,-40 60,0z" fill="#c8732e"/>
      <ellipse cx="0" cy="-62" rx="40" ry="12" fill="#e8e0d0"/><path d="M-30,-66 v-30 h60 v30z" fill="#f2c7d8"/><path d="M-30,-96 h60 v8 h-60z" fill="#fff"/><circle cx="0" cy="-104" r="7" fill="#e2433b"/>
      <ellipse cx="150" cy="-62" rx="40" ry="12" fill="#e8e0d0"/>${[-20, 0, 20].map(x => `<circle cx="${150 + x}" cy="-72" r="10" fill="#e2433b"/>`).join('')}</g>`;

  /* ---------- Figuren (Füße bei 0,0) ---------- */
  const F = {};

  F.maxi = (o = {}) => {
    const sw = o.pose === 'attack' ? 55 : o.pose === 'cheer' ? -20 : 0;
    return `
    <ellipse cx="0" cy="0" rx="70" ry="12" fill="#000" opacity=".2"/>
    <path d="M-36,-150 C-70,-110 -82,-40 -66,-6 L20,-6 C14,-60 14,-120 24,-150Z" fill="url(#gBlue)"/>
    <path d="M-36,-150 C-56,-110 -62,-60 -56,-6 L-66,-6 C-82,-40 -70,-110 -36,-150Z" fill="#7fb0ff" opacity=".5"/>
    <rect x="-30" y="-72" width="24" height="62" rx="9" fill="url(#gSteel)"/>
    <rect x="6" y="-72" width="24" height="62" rx="9" fill="url(#gSteel)"/>
    <path d="M-36,-16 h32 v10 q0,6 -6,6 h-30 q-6,0 -4,-8z" fill="#6b3f22"/>
    <path d="M2,-16 h30 q12,4 12,10 q0,6 -6,6 h-36z" fill="#6b3f22"/>
    <path d="M-42,-150 Q-48,-100 -40,-62 L40,-62 Q48,-100 42,-150 Q0,-166 -42,-150Z" fill="url(#gSteel)"/>
    <path d="M-28,-144 L28,-144 L32,-62 L0,-48 L-32,-62Z" fill="url(#gBlue)"/>
    <path d="M-12,-118 l6,-12 l6,8 l6,-8 l6,12 l-2,12 h-20z" fill="url(#gGold)"/>
    <rect x="-40" y="-76" width="80" height="10" rx="4" fill="#6b3f22"/><rect x="-7" y="-78" width="14" height="14" rx="3" fill="url(#gGold)"/>
    <g transform="rotate(${sw} 34 -138)">
      <path d="M30,-146 q24,4 30,30" stroke="url(#gSteel)" stroke-width="20" fill="none" stroke-linecap="round"/>
      <circle cx="62" cy="-112" r="11" fill="#b7c2cf"/>
      <path d="M58,-118 L78,-238 L90,-236 L72,-114Z" fill="url(#gSteel)"/><path d="M78,-238 L84,-252 L90,-236Z" fill="#e8eef5"/>
      <path d="M44,-122 L84,-114" stroke="url(#gGold)" stroke-width="9" stroke-linecap="round"/>
      <path d="M64,-112 L60,-92" stroke="#6b3f22" stroke-width="8" stroke-linecap="round"/><circle cx="59" cy="-88" r="6" fill="url(#gGold)"/>
    </g>
    <g transform="translate(-44,-104)">
      <path d="M-34,-40 h68 v30 c0,34 -20,52 -34,60 c-14,-8 -34,-26 -34,-60z" fill="url(#gBlue)" stroke="url(#gGold)" stroke-width="6"/>
      <text x="0" y="12" text-anchor="middle" font-family="Andika, sans-serif" font-weight="700" font-size="44" fill="#ffe58a">M</text>
    </g>
    <circle cx="4" cy="-198" r="48" fill="url(#gSteel)"/>
    <path d="M4,-246 C-30,-270 -40,-300 -20,-312 C-10,-290 10,-280 22,-262" fill="#d93a3a"/>
    <path d="M4,-246 C-14,-262 -22,-282 -20,-312 C-30,-300 -30,-270 4,-246Z" fill="#a52424"/>
    <ellipse cx="12" cy="-192" rx="31" ry="33" fill="#f6c9a6"/>
    <path d="M-16,-212 q14,-18 32,-10 q10,-10 22,0 q-8,-14 -26,-14 q-20,0 -28,24z" fill="#8a5a2e"/>
    <path d="M-20,-196 a34,36 0 0 1 64,0" fill="none" stroke="#7d8898" stroke-width="6"/>
    <ellipse cx="2" cy="-190" rx="5" ry="6.5" fill="#2a1c10"/><ellipse cx="24" cy="-190" rx="5" ry="6.5" fill="#2a1c10"/>
    <circle cx="4" cy="-192" r="1.8" fill="#fff"/><circle cx="26" cy="-192" r="1.8" fill="#fff"/>
    <circle cx="-6" cy="-176" r="6" fill="#f28b82" opacity=".6"/><circle cx="34" cy="-176" r="6" fill="#f28b82" opacity=".6"/>
    <path d="M4,-174 q9,10 18,0" stroke="#7a2e1e" stroke-width="3.5" fill="#fff" stroke-linecap="round"/>`;
  };

  F.kato = (o = {}) => {
    const m = o.mood || 'angry';
    const brows = m === 'angry' ? `<path d="M-38,-262 l22,10 M2,-252 l22,-10" stroke="#1a1214" stroke-width="7" stroke-linecap="round"/>`
      : m === 'nice' ? `<path d="M-38,-258 q11,-8 22,-2 M2,-260 q11,-6 22,2" stroke="#1a1214" stroke-width="6" stroke-linecap="round" fill="none"/>`
        : `<path d="M-38,-258 l22,-6 M2,-264 l22,6" stroke="#1a1214" stroke-width="6" stroke-linecap="round"/>`;
    const eyes = m === 'hurt' ? `<path d="M-34,-246 l12,12 M-22,-246 l-12,12 M6,-246 l12,12 M18,-246 l-12,12" stroke="#1a1214" stroke-width="4" stroke-linecap="round"/>`
      : `<ellipse cx="-27" cy="-240" rx="5" ry="6" fill="#1a1214"/><ellipse cx="13" cy="-240" rx="5" ry="6" fill="#1a1214"/><circle cx="-29" cy="-242" r="1.8" fill="#fff"/><circle cx="11" cy="-242" r="1.8" fill="#fff"/>`;
    const mouth = m === 'nice' ? `<path d="M-20,-206 q13,12 26,0" stroke="#5a1a1a" stroke-width="4" fill="#fff" stroke-linecap="round"/>`
      : m === 'hurt' ? `<ellipse cx="-7" cy="-204" rx="8" ry="6" fill="#5a1a1a"/>`
        : `<path d="M-20,-200 q13,-10 26,0" stroke="#5a1a1a" stroke-width="4" fill="none" stroke-linecap="round"/>`;
    const dizzy = m === 'hurt' ? [[-60, -320], [-10, -340], [40, -318]].map(([x, y]) => `<path d="M${x},${y - 10} l3,7 l8,1 l-6,5 l2,8 l-7,-4 l-7,4 l2,-8 l-6,-5 l8,-1z" fill="#ffd23f"/>`).join('') : '';
    const hand = o.item === 'broom'
      ? `<path d="M-70,-120 L-120,-10" stroke="#a26a3c" stroke-width="8" stroke-linecap="round"/><path d="M-120,-10 l-30,14 l40,4 l10,-30z" fill="#e8c46a"/><path d="M-132,-6 l-10,12 M-122,-4 l-6,14 M-112,-4 l-2,14" stroke="#b08a3a" stroke-width="3"/>`
      : o.item === 'book'
        ? `<g transform="translate(-74,-118) rotate(-10)"><path d="M-30,-20 h28 q2,0 2,2 v40 h-30z" fill="#fff8e6" stroke="#8a5a30" stroke-width="3"/><path d="M30,-20 h-28 q-2,0 -2,2 v40 h30z" fill="#fff8e6" stroke="#8a5a30" stroke-width="3"/><path d="M-24,-8 h16 M-24,2 h16 M8,-8 h16 M8,2 h16" stroke="#8a7a6a" stroke-width="2"/></g>`
        : o.item === 'party' ? `<circle cx="-70" cy="-118" r="12" fill="#e8b892"/>`
        : `<g transform="rotate(${o.pose === 'attack' ? -50 : 0} -60 -150)"><path d="M-66,-128 L-120,-290 L-104,-296 L-54,-132Z" fill="url(#gSteel)"/><path d="M-120,-290 L-120,-310 L-104,-296Z" fill="#e8eef5"/><path d="M-84,-140 L-40,-152" stroke="#3a3148" stroke-width="11" stroke-linecap="round"/><path d="M-62,-136 l8,26" stroke="#3a2412" stroke-width="9" stroke-linecap="round"/></g>`;
    const hat = o.item === 'party' ? `<path d="M-24,-300 L-4,-370 L18,-300Z" fill="#f25c78"/><path d="M-18,-320 l28,-4 M-12,-340 l20,-3" stroke="#ffd23f" stroke-width="5"/><circle cx="-4" cy="-372" r="8" fill="#ffd23f"/>` : '';
    return `
    <ellipse cx="0" cy="0" rx="86" ry="14" fill="#000" opacity=".22"/>
    <path d="M30,-196 C80,-150 96,-60 84,-4 L-30,-4 C-24,-70 -24,-150 -30,-196Z" fill="url(#gPurple)"/>
    <rect x="-40" y="-92" width="30" height="82" rx="10" fill="url(#gDark)"/>
    <rect x="6" y="-92" width="30" height="82" rx="10" fill="url(#gDark)"/>
    <path d="M-56,-18 h44 v12 q0,6 -6,6 h-40 q-8,0 -6,-10z" fill="#1a1522"/>
    <path d="M2,-18 h40 q10,6 10,12 q0,6 -6,6 h-44z" fill="#1a1522"/>
    <path d="M-56,-196 Q-64,-130 -52,-84 L52,-84 Q64,-130 56,-196 Q0,-214 -56,-196Z" fill="url(#gDark)"/>
    <path d="M-40,-186 L40,-186 L44,-84 L0,-66 L-44,-84Z" fill="#5b2a7a"/>
    <path d="M-16,-150 l6,-14 l6,10 h8 l6,-10 l6,14 v14 q-16,12 -32,0z" fill="url(#gGold)"/><circle cx="-6" cy="-142" r="2.5" fill="#2a1f38"/><circle cx="6" cy="-142" r="2.5" fill="#2a1f38"/>
    <rect x="-54" y="-98" width="108" height="12" rx="4" fill="#1a1214"/>
    <path d="M-62,-200 l-26,-26 l10,30 l-20,4 l34,10z M58,-200 l26,-26 l-10,30 l20,4 l-34,10z" fill="#2a2234"/>
    <g transform="translate(58,-128)">
      <path d="M-40,-46 h80 v34 c0,40 -24,60 -40,70 c-16,-10 -40,-30 -40,-70z" fill="url(#gDark)" stroke="#9a86b0" stroke-width="6"/>
      <circle cx="0" cy="-4" r="20" fill="#f0b429"/><path d="M-16,-14 l4,-16 l8,12 M16,-14 l-4,-16 l-8,12" fill="#f0b429"/>
      <circle cx="-7" cy="-6" r="3" fill="#2a1f38"/><circle cx="7" cy="-6" r="3" fill="#2a1f38"/><path d="M-4,4 q4,4 8,0" stroke="#2a1f38" stroke-width="2" fill="none"/>
    </g>
    ${hand}
    <path d="M-66,-180 q-10,30 -4,54" stroke="url(#gDark)" stroke-width="22" fill="none" stroke-linecap="round"/>
    <circle cx="-6" cy="-246" r="58" fill="url(#gDark)"/>
    <path d="M-36,-296 L-50,-340 L-18,-302Z M24,-296 L38,-340 L6,-302Z" fill="#2a2234"/>
    <path d="M-6,-304 C10,-330 50,-340 70,-320 C46,-318 30,-306 22,-292Z" fill="#7a2a9a"/>
    <ellipse cx="-8" cy="-234" rx="36" ry="38" fill="#e8b892"/>
    <path d="M-44,-236 a38,40 0 0 1 72,0" fill="none" stroke="#2a2234" stroke-width="7"/>
    ${brows}${eyes}
    <ellipse cx="-8" cy="-224" rx="7" ry="6" fill="#d08f72"/>
    <path d="M-8,-216 C-24,-224 -40,-218 -50,-206 C-46,-222 -60,-222 -62,-212 C-60,-234 -34,-232 -8,-220 C18,-232 44,-234 46,-212 C44,-222 30,-222 34,-206 C24,-218 8,-224 -8,-216Z" fill="#1a1214"/>
    ${mouth}${dizzy}${hat}`;
  };

  F.dragon = (o = {}) => `
    <ellipse cx="0" cy="0" rx="60" ry="10" fill="#000" opacity=".2"/>
    <path d="M30,-30 C80,-30 90,-70 70,-90 C90,-60 70,-20 20,-14Z" fill="#3f9a50"/>
    <path d="M70,-90 l10,-10 l2,14z" fill="#f08a3a"/>
    <path d="M-10,-90 C-40,-140 -90,-130 -100,-110 C-80,-110 -70,-96 -60,-80 C-50,-96 -30,-92 -10,-70Z" fill="#6fb8a0"/>
    <path d="M10,-92 C30,-150 80,-150 92,-128 C70,-126 62,-110 56,-92 C44,-108 26,-100 18,-74Z" fill="#8fd0b8"/>
    <ellipse cx="0" cy="-48" rx="44" ry="46" fill="url(#gGreen)"/>
    <ellipse cx="6" cy="-40" rx="26" ry="32" fill="#f7c46a"/>
    ${[-56, -44, -32].map(y => `<path d="M-14,${y} q20,6 40,0" stroke="#e0a040" stroke-width="2.5" fill="none"/>`).join('')}
    <rect x="-30" y="-14" width="18" height="16" rx="8" fill="#3f9a50"/><rect x="12" y="-14" width="18" height="16" rx="8" fill="#3f9a50"/>
    <circle cx="-2" cy="-112" r="38" fill="url(#gGreen)"/>
    <ellipse cx="22" cy="-100" rx="26" ry="18" fill="#8fd16a"/>
    <circle cx="30" cy="-104" r="3" fill="#2a4a2a"/><circle cx="40" cy="-102" r="3" fill="#2a4a2a"/>
    <path d="M-22,-144 l-6,-22 l16,14z M6,-148 l4,-22 l10,18z" fill="#f08a3a"/>
    <ellipse cx="-10" cy="-120" rx="10" ry="12" fill="#fff"/><ellipse cx="12" cy="-122" rx="9" ry="11" fill="#fff"/>
    <circle cx="-7" cy="-118" r="5.5" fill="#1a2a1a"/><circle cx="14" cy="-120" r="5" fill="#1a2a1a"/>
    <circle cx="-5" cy="-121" r="2" fill="#fff"/><circle cx="16" cy="-123" r="2" fill="#fff"/>
    <path d="M14,-90 q14,8 26,-2" stroke="#2a4a2a" stroke-width="3" fill="none" stroke-linecap="round"/>
    <circle cx="-20" cy="-98" r="6" fill="#f28b82" opacity=".55"/>
    ${o.pose === 'cheer' ? `<circle cx="74" cy="-118" r="12" fill="#ffd23f" opacity=".85"/><circle cx="90" cy="-128" r="9" fill="#ff9a2a" opacity=".8"/><circle cx="102" cy="-140" r="6" fill="#ffe27a" opacity=".8"/>` : ''}`;

  F.horse = (o = {}) => `
    <ellipse cx="0" cy="0" rx="100" ry="12" fill="#000" opacity=".2"/>
    <path d="M-80,-110 C-120,-100 -120,-40 -110,-20 C-100,-50 -96,-80 -70,-96Z" fill="#d9c27a"/>
    <rect x="-66" y="-80" width="18" height="80" rx="8" fill="#e9e4dc"/><rect x="40" y="-80" width="18" height="80" rx="8" fill="#e9e4dc"/>
    <rect x="-40" y="-80" width="18" height="80" rx="8" fill="#f8f6f2"/><rect x="62" y="-80" width="18" height="80" rx="8" fill="#f8f6f2"/>
    ${[-66, -40, 40, 62].map(x => `<rect x="${x}" y="-10" width="18" height="10" rx="3" fill="#6b5a4a"/>`).join('')}
    <ellipse cx="0" cy="-104" rx="92" ry="44" fill="#fbfaf7"/>
    <ellipse cx="10" cy="-86" rx="80" ry="22" fill="#d8d4cc" opacity=".6"/>
    <path d="M-30,-140 h60 l10,52 h-80z" fill="url(#gBlue)"/>
    <path d="M6,-132 l-14,24 h12 l-10,22 l24,-30 h-12 l10,-16z" fill="#ffd23f"/>
    <path d="M60,-120 C70,-170 90,-200 110,-210 L136,-176 C116,-160 100,-130 92,-96Z" fill="#fbfaf7"/>
    <path d="M104,-216 C130,-222 160,-200 168,-178 C170,-168 160,-160 148,-162 L120,-166Z" fill="#fbfaf7"/>
    <ellipse cx="160" cy="-170" rx="12" ry="10" fill="#e8d8d0"/><circle cx="164" cy="-172" r="2.5" fill="#6b4a3a"/>
    <path d="M110,-218 l-4,-22 l14,16z" fill="#e9e4dc"/>
    <ellipse cx="130" cy="-196" rx="6" ry="7" fill="#2a1c10"/><circle cx="132" cy="-198" r="2" fill="#fff"/>
    <path d="M106,-218 C90,-200 76,-170 66,-130 C80,-150 86,-176 104,-196 C96,-170 92,-150 94,-120 C104,-160 110,-190 118,-212Z" fill="#d9c27a"/>
    <path d="M150,-164 q8,6 14,2" stroke="#6b4a3a" stroke-width="2.5" fill="none"/>`;

  F.owl = () => `
    <path d="M-120,10 C-40,0 60,4 140,-6" stroke="#5a3a22" stroke-width="18" stroke-linecap="round" fill="none"/>
    <path d="M60,0 q20,-20 40,-24" stroke="#5a3a22" stroke-width="8" fill="none" stroke-linecap="round"/><ellipse cx="104" cy="-28" rx="16" ry="8" fill="#5a9a4a" transform="rotate(-20 104 -28)"/>
    <ellipse cx="0" cy="-70" rx="52" ry="68" fill="#8a5a34"/>
    <ellipse cx="4" cy="-52" rx="34" ry="46" fill="#e8c896"/>
    ${[-70, -56, -42, -28].map(y => `<path d="M-14,${y} q6,6 12,0 M6,${y} q6,6 12,0" stroke="#b08a5a" stroke-width="2.5" fill="none"/>`).join('')}
    <path d="M-50,-80 C-70,-50 -64,-20 -40,-4 C-46,-40 -40,-70 -50,-80Z M50,-80 C70,-50 64,-20 40,-4 C46,-40 40,-70 50,-80Z" fill="#6b4224"/>
    <circle cx="-20" cy="-108" r="24" fill="#f3e3c3"/><circle cx="20" cy="-108" r="24" fill="#f3e3c3"/>
    <circle cx="-20" cy="-108" r="13" fill="#2a1c10"/><circle cx="20" cy="-108" r="13" fill="#2a1c10"/>
    <circle cx="-16" cy="-112" r="4" fill="#fff"/><circle cx="24" cy="-112" r="4" fill="#fff"/>
    <circle cx="-20" cy="-108" r="22" fill="none" stroke="#c48a2a" stroke-width="4"/><circle cx="20" cy="-108" r="22" fill="none" stroke="#c48a2a" stroke-width="4"/><path d="M-2,-110 h4" stroke="#c48a2a" stroke-width="4"/>
    <path d="M-6,-92 l6,14 l6,-14z" fill="#f0a030"/>
    <path d="M-42,-130 l-12,-30 l26,18z M42,-130 l12,-30 l-26,18z" fill="#6b4224"/>
    <path d="M-16,0 l-6,10 M-8,0 v10 M8,0 v10 M16,0 l6,10" stroke="#f0a030" stroke-width="4" stroke-linecap="round"/>`;

  F.troll = () => `
    <ellipse cx="0" cy="0" rx="110" ry="14" fill="#000" opacity=".22"/>
    <rect x="-60" y="-70" width="44" height="72" rx="18" fill="#5c7a3a"/><rect x="16" y="-70" width="44" height="72" rx="18" fill="#5c7a3a"/>
    <ellipse cx="0" cy="-150" rx="100" ry="110" fill="#7a9a4a"/>
    <path d="M-70,-120 C-50,-60 50,-60 70,-120 C60,-60 30,-40 0,-40 C-30,-40 -60,-60 -70,-120Z" fill="#8a5a30"/>
    <path d="M-70,-120 h140" stroke="#5a3a1a" stroke-width="8"/>
    <ellipse cx="-40" cy="-170" rx="44" ry="40" fill="#8aae56" opacity=".8"/>
    <circle cx="-30" cy="-196" r="9" fill="#fff"/><circle cx="20" cy="-196" r="9" fill="#fff"/><circle cx="-28" cy="-194" r="5" fill="#1a1a10"/><circle cx="22" cy="-194" r="5" fill="#1a1a10"/>
    <path d="M-44,-214 l24,6 M6,-208 l24,-6" stroke="#3a4a1a" stroke-width="6" stroke-linecap="round"/>
    <ellipse cx="-4" cy="-172" rx="18" ry="22" fill="#6a8a3a"/>
    <path d="M-44,-138 q40,26 80,0" stroke="#3a2a1a" stroke-width="5" fill="#5a1a1a"/><path d="M-30,-136 v10 l8,-6z M24,-136 v10 l-8,-6z" fill="#fff"/>
    <path d="M-30,-252 q10,-24 20,-6 q10,-26 20,-4 q12,-20 18,4" stroke="#4a3a1a" stroke-width="6" fill="none" stroke-linecap="round"/>
    <path d="M-100,-150 C-130,-110 -130,-70 -110,-50" stroke="#7a9a4a" stroke-width="30" stroke-linecap="round" fill="none"/>
    <path d="M100,-150 C130,-120 140,-100 140,-80" stroke="#7a9a4a" stroke-width="30" stroke-linecap="round" fill="none"/>
    <path d="M140,-60 L190,-210 C200,-230 230,-226 226,-200 L160,-50Z" fill="url(#gWood)"/>
    <ellipse cx="80" cy="-230" rx="10" ry="6" fill="#4f8a3a"/><ellipse cx="-70" cy="-90" rx="12" ry="6" fill="#4f8a3a"/>`;

  F.kitten = () => `
    <path d="M30,-10 C70,0 80,30 60,50" stroke="#e8902a" stroke-width="12" fill="none" stroke-linecap="round"/>
    <ellipse cx="0" cy="-30" rx="34" ry="30" fill="#f2a23a"/>
    <path d="M-20,-50 q10,10 0,24 M0,-56 q10,12 0,26 M20,-50 q8,10 0,22" stroke="#d07a1a" stroke-width="4" fill="none"/>
    <circle cx="0" cy="-74" r="28" fill="#f2a23a"/>
    <path d="M-24,-88 l-6,-28 l22,16z M24,-88 l6,-28 l-22,16z" fill="#f2a23a"/><path d="M-22,-92 l-3,-16 l12,10z M22,-92 l3,-16 l-12,10z" fill="#f7b8b8"/>
    <ellipse cx="-10" cy="-78" rx="6" ry="8" fill="#2a4a2a"/><ellipse cx="10" cy="-78" rx="6" ry="8" fill="#2a4a2a"/>
    <circle cx="-8" cy="-81" r="2.4" fill="#fff"/><circle cx="12" cy="-81" r="2.4" fill="#fff"/>
    <path d="M-4,-66 l4,4 l4,-4z" fill="#e86a7a"/><path d="M0,-62 q-6,6 -10,2 M0,-62 q6,6 10,2" stroke="#7a3a1a" stroke-width="2" fill="none"/>
    <path d="M-30,-66 h-18 M-30,-62 l-16,4 M30,-66 h18 M30,-62 l16,4" stroke="#7a4a2a" stroke-width="1.5"/>
    <ellipse cx="-16" cy="-4" rx="10" ry="7" fill="#fbd6a0"/><ellipse cx="16" cy="-4" rx="10" ry="7" fill="#fbd6a0"/>`;

  F.raven = () => `
    <path d="M0,0 C-30,-30 -70,-30 -90,-10 C-60,-18 -30,-10 -10,10Z" fill="#1f1a28"/>
    <path d="M0,0 C30,-36 70,-40 90,-24 C60,-22 30,-8 10,10Z" fill="#2a2434"/>
    <ellipse cx="0" cy="6" rx="22" ry="14" fill="#1f1a28"/>
    <circle cx="22" cy="0" r="11" fill="#1f1a28"/><path d="M30,0 l18,4 l-18,4z" fill="#e8b030"/><circle cx="24" cy="-2" r="2.5" fill="#ffe27a"/>
    <text x="54" y="20" font-family="Andika, sans-serif" font-weight="700" font-size="26" fill="#ffe58a" stroke="#6b4a10" stroke-width="1">${'ABEMOS'[Math.floor(Math.random() * 6)]}</text>`;

  F.book = (o = {}) => `
    <ellipse cx="0" cy="0" rx="70" ry="10" fill="#000" opacity=".2"/>
    <path d="M-80,-10 C-50,-24 -20,-24 0,-12 L0,-90 C-20,-102 -50,-102 -80,-88Z" fill="#fff8e6" stroke="#8a5a30" stroke-width="4"/>
    <path d="M80,-10 C50,-24 20,-24 0,-12 L0,-90 C20,-102 50,-102 80,-88Z" fill="#fff8e6" stroke="#8a5a30" stroke-width="4"/>
    ${o.full ? `<text x="-40" y="-46" text-anchor="middle" font-family="Andika, sans-serif" font-size="26" font-weight="700" fill="#2f5fb3">A B</text><text x="40" y="-46" text-anchor="middle" font-family="Andika, sans-serif" font-size="26" font-weight="700" fill="#c4372b">C D</text>` : `<path d="M-60,-60 h40 M-60,-44 h30 M20,-60 h40 M20,-44 h30" stroke="#d8cbb0" stroke-width="4" stroke-dasharray="4 6"/>`}`;

  /* ---------- Szene zusammensetzen ---------- */
  // cast: [[figur, x, y, scale, opts, flip, id]]
  A.scene = (name, cast = [], opt = {}) => {
    const actors = cast.map(([f, x, y, s = 1, o = {}, flip = false, id = f]) =>
      `<g class="actor" id="a-${id}" transform="translate(${x},${y})"><g class="pose" style="transform-box:fill-box;transform-origin:50% 100%"><g transform="scale(${flip ? -s : s},${s})" filter="url(#wc)">${F[f](o)}</g></g></g>`).join('');
    return `<svg viewBox="0 0 1200 675" preserveAspectRatio="xMidYMax slice" role="img">
      <g${opt.grey ? ' filter="url(#grey)"' : ''}><g filter="url(#wc)"><g transform="translate(-14,-10) scale(1.024,1.03)">${(BG[name] || BG.meadow)()}</g></g></g>${actors}${opt.extra || ''}${paperOverlay()}</svg>`;
  };

  /* ---------- Wort-Bilder (viewBox 0 0 100 100) ---------- */
  const I = {
    BALL: `<circle cx="50" cy="54" r="34" fill="#e2433b"/><path d="M16,54 a34,34 0 0 0 68,0" fill="#2f5fb3"/><path d="M18,48 q32,14 64,0" stroke="#fff" stroke-width="7" fill="none"/><circle cx="38" cy="38" r="7" fill="#fff" opacity=".6"/>`,
    HAUS: `<rect x="22" y="46" width="56" height="42" fill="#f3d9a4"/><path d="M14,50 L50,16 L86,50Z" fill="#c4372b"/><rect x="44" y="62" width="14" height="26" fill="#8a5a30"/><rect x="28" y="56" width="12" height="12" fill="#7fc3e8"/><rect x="62" y="56" width="12" height="12" fill="#7fc3e8"/>`,
    MAUS: `<path d="M84,70 q14,6 6,18" stroke="#c88a9a" stroke-width="3" fill="none"/><ellipse cx="52" cy="66" rx="32" ry="20" fill="#9a9aa6"/><circle cx="30" cy="40" r="12" fill="#9a9aa6"/><circle cx="30" cy="40" r="7" fill="#f2b8c4"/><circle cx="22" cy="62" r="4" fill="#1a1a1a"/><circle cx="16" cy="70" r="4" fill="#f28b9a"/><path d="M24,58 a26,20 0 0 1 20,-12" fill="#9a9aa6"/>`,
    MOND: `<path d="M64,14 a38,38 0 1 0 22,64 a30,30 0 1 1 -22,-64z" fill="#ffd95a"/><circle cx="44" cy="60" r="4" fill="#e8b830"/><circle cx="36" cy="40" r="3" fill="#e8b830"/>`,
    BAUM: `<rect x="44" y="56" width="12" height="34" fill="#8a5a30"/><circle cx="50" cy="38" r="26" fill="#3f8a3e"/><circle cx="32" cy="50" r="16" fill="#3f8a3e"/><circle cx="68" cy="50" r="16" fill="#3f8a3e"/><circle cx="42" cy="30" r="10" fill="#7cc15e"/>`,
    HUT: `<ellipse cx="50" cy="72" rx="42" ry="10" fill="#4a3a6a"/><path d="M28,72 C28,40 34,26 50,26 C66,26 72,40 72,72Z" fill="#5b4a8a"/><rect x="28" y="60" width="44" height="8" fill="#e2433b"/>`,
    EI: `<ellipse cx="50" cy="56" rx="26" ry="34" fill="#fff6e0" stroke="#d8c49a" stroke-width="3"/><ellipse cx="42" cy="44" rx="6" ry="10" fill="#fff" opacity=".8"/>`,
    EIS: `<path d="M34,50 L50,94 L66,50Z" fill="#e0a85a"/><path d="M38,56 l20,20 M62,56 l-20,20" stroke="#b07a3a" stroke-width="2"/><circle cx="40" cy="42" r="14" fill="#f2b8c4"/><circle cx="60" cy="42" r="14" fill="#fff2c2"/><circle cx="50" cy="26" r="14" fill="#8a5a3a"/><circle cx="50" cy="14" r="5" fill="#e2433b"/>`,
    AUTO: `<path d="M10,66 v-12 q0,-6 6,-8 l14,-4 l12,-14 h26 l14,16 q12,2 12,10 v12z" fill="#e2433b"/><path d="M36,42 l8,-10 h12 v10z M60,42 v-10 h8 l8,10z" fill="#bfe4f6"/><circle cx="28" cy="68" r="10" fill="#2a2a2a"/><circle cx="72" cy="68" r="10" fill="#2a2a2a"/><circle cx="28" cy="68" r="4" fill="#ccc"/><circle cx="72" cy="68" r="4" fill="#ccc"/>`,
    HASE: `<ellipse cx="40" cy="20" rx="7" ry="18" fill="#d8c2a8"/><ellipse cx="56" cy="20" rx="7" ry="18" fill="#d8c2a8"/><ellipse cx="40" cy="22" rx="3" ry="12" fill="#f2b8c4"/><ellipse cx="56" cy="22" rx="3" ry="12" fill="#f2b8c4"/><ellipse cx="50" cy="72" rx="26" ry="22" fill="#d8c2a8"/><circle cx="48" cy="46" r="18" fill="#d8c2a8"/><circle cx="42" cy="44" r="3" fill="#1a1a1a"/><circle cx="54" cy="44" r="3" fill="#1a1a1a"/><circle cx="48" cy="52" r="3" fill="#e86a7a"/><circle cx="76" cy="78" r="7" fill="#fff"/>`,
    ROSE: `<path d="M50,50 v44" stroke="#3f8a3e" stroke-width="5"/><path d="M50,74 q-18,-12 -24,0 q12,8 24,0z" fill="#4f9a4a"/><circle cx="50" cy="38" r="22" fill="#e2334b"/><path d="M38,36 q12,-14 24,0 q-12,10 -24,0z M42,44 q8,8 16,0" stroke="#a81c30" stroke-width="3" fill="none"/>`,
    SONNE: `${Array.from({ length: 10 }, (_, i) => { const a = i / 10 * Math.PI * 2; return `<path d="M${50 + Math.cos(a) * 30},${50 + Math.sin(a) * 30} L${50 + Math.cos(a) * 44},${50 + Math.sin(a) * 44}" stroke="#f7a823" stroke-width="6" stroke-linecap="round"/>`; }).join('')}<circle cx="50" cy="50" r="24" fill="#ffd23f"/><circle cx="43" cy="46" r="3" fill="#8a5a10"/><circle cx="57" cy="46" r="3" fill="#8a5a10"/><path d="M42,56 q8,8 16,0" stroke="#8a5a10" stroke-width="3" fill="none"/>`,
    NASE: `<path d="M50,14 C46,40 30,60 32,72 C34,84 50,84 54,78 C60,86 72,80 68,70 C64,62 56,40 50,14Z" fill="#f2c0a0"/><ellipse cx="44" cy="74" rx="5" ry="3.5" fill="#a86a50"/><ellipse cx="60" cy="74" rx="5" ry="3.5" fill="#a86a50"/>`,
    HUND: `<ellipse cx="54" cy="70" rx="28" ry="18" fill="#c88a4a"/><circle cx="34" cy="44" r="20" fill="#c88a4a"/><ellipse cx="20" cy="46" rx="8" ry="16" fill="#8a5a2a"/><ellipse cx="48" cy="46" rx="8" ry="16" fill="#8a5a2a"/><circle cx="28" cy="40" r="3" fill="#1a1a1a"/><circle cx="40" cy="40" r="3" fill="#1a1a1a"/><ellipse cx="34" cy="52" rx="5" ry="4" fill="#1a1a1a"/><path d="M80,62 q12,-10 8,-22" stroke="#c88a4a" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M34,58 q0,8 6,8" fill="#e86a7a"/>`,
    BUS: `<rect x="10" y="26" width="80" height="46" rx="8" fill="#ffc22a"/><rect x="16" y="32" width="16" height="16" rx="3" fill="#bfe4f6"/><rect x="36" y="32" width="16" height="16" rx="3" fill="#bfe4f6"/><rect x="56" y="32" width="16" height="16" rx="3" fill="#bfe4f6"/><rect x="76" y="32" width="10" height="30" rx="2" fill="#bfe4f6"/><circle cx="28" cy="74" r="9" fill="#2a2a2a"/><circle cx="72" cy="74" r="9" fill="#2a2a2a"/><rect x="10" y="56" width="66" height="5" fill="#e2433b"/>`,
    OMA: `<circle cx="50" cy="40" r="20" fill="#f6c9a6"/><path d="M28,38 q2,-26 22,-26 q20,0 22,26 q-6,-14 -22,-14 q-16,0 -22,14z" fill="#d8d8e0"/><circle cx="50" cy="14" r="9" fill="#d8d8e0"/><circle cx="42" cy="40" r="6" fill="none" stroke="#6a4a2a" stroke-width="2"/><circle cx="58" cy="40" r="6" fill="none" stroke="#6a4a2a" stroke-width="2"/><path d="M44,50 q6,5 12,0" stroke="#7a2e1e" stroke-width="2.5" fill="none"/><path d="M24,96 q0,-34 26,-34 q26,0 26,34z" fill="#8a4ab0"/>`,
    OPA: `<circle cx="50" cy="40" r="20" fill="#f6c9a6"/><path d="M30,32 q20,-20 40,0" stroke="#d8d8e0" stroke-width="6" fill="none"/><path d="M36,50 q14,18 28,0 q-14,6 -28,0z" fill="#e8e8ee"/><circle cx="43" cy="38" r="3" fill="#2a1c10"/><circle cx="57" cy="38" r="3" fill="#2a1c10"/><path d="M24,96 q0,-34 26,-34 q26,0 26,34z" fill="#3a7a5a"/><path d="M28,20 h44 v-8 h-44z" fill="#6a4a2a"/>`
  };
  A.word = w => `<svg viewBox="0 0 100 100" aria-hidden="true"><g filter="url(#wc)">${I[w] || ''}</g></svg>`;
  A.I = I;

  /* Figur einzeln (für Auswahlkarten) */
  A.figure = (f, o = {}, vb = '-140 -360 280 380') => `<svg viewBox="${vb}" aria-hidden="true"><g filter="url(#wc)">${F[f](o)}</g></svg>`;

  /* kleine Symbole für Buttons, Kopfzeile */
  A.icon = {
    mic: `<svg viewBox="0 0 24 24"><rect x="9" y="3" width="6" height="11" rx="3" fill="currentColor"/><path d="M6 11a6 6 0 0 0 12 0M12 17v4M8 21h8" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round"/></svg>`,
    ear: `<svg viewBox="0 0 24 24"><path d="M8 9a5 5 0 0 1 10 0c0 3-3 4-3 7a3 3 0 0 1-6 0" stroke="currentColor" stroke-width="2.2" fill="none" stroke-linecap="round"/><path d="M11 9a2 2 0 0 1 4 0c0 1.5-2 2-2 3" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round"/></svg>`,
    speaker: `<svg viewBox="0 0 24 24"><path d="M4 9h4l5-4v14l-5-4H4z" fill="currentColor"/><path d="M16 8.5a5 5 0 0 1 0 7M18.5 6a8.5 8.5 0 0 1 0 12" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round"/></svg>`,
    gear: `<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="3.2" fill="none" stroke="currentColor" stroke-width="2"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M4.9 19.1L7 17M17 7l2.1-2.1" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>`,
    check: `<svg viewBox="0 0 24 24"><path d="M4 12.5l5 5L20 6.5" stroke="currentColor" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
    redo: `<svg viewBox="0 0 24 24"><path d="M19 12a7 7 0 1 1-2.1-5" stroke="currentColor" stroke-width="2.6" fill="none" stroke-linecap="round"/><path d="M18 3v5h-5" stroke="currentColor" stroke-width="2.6" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
    next: `<svg viewBox="0 0 24 24"><path d="M5 12h13M13 6l6 6-6 6" stroke="currentColor" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
    home: `<svg viewBox="0 0 24 24"><path d="M3 21V9l3-2V4h3v2l3-2 3 2V4h3v3l3 2v12h-7v-5a2 2 0 0 0-4 0v5z" fill="currentColor"/></svg>`,
    star: `<svg viewBox="0 0 24 24"><path d="M12 2.5l2.9 6 6.6.8-4.9 4.6 1.3 6.6L12 17.3l-5.9 3.2 1.3-6.6L2.5 9.3l6.6-.8z" fill="currentColor"/></svg>`,
    heart: `<svg viewBox="0 0 24 24"><path d="M12 21s-8-5.2-8-11a4.5 4.5 0 0 1 8-2.8A4.5 4.5 0 0 1 20 10c0 5.8-8 11-8 11z" fill="currentColor"/></svg>`,
    sword: `<svg viewBox="0 0 64 64"><path d="M44 6l14 0 0 14-26 26-14-14z" fill="#dfe6ee" stroke="#5a6472" stroke-width="3"/><path d="M14 36l14 14M10 44l10 10" stroke="#d08a12" stroke-width="7" stroke-linecap="round"/><circle cx="8" cy="56" r="5" fill="#d08a12"/></svg>`,
    magic: `<svg viewBox="0 0 64 64"><path d="M10 50C22 44 30 44 32 48V14c-2-4-10-4-22 2z" fill="#fff8e6" stroke="#8a5a30" stroke-width="3"/><path d="M54 50c-12-6-20-6-22-2V14c2-4 10-4 22 2z" fill="#fff8e6" stroke="#8a5a30" stroke-width="3"/><path d="M46 4l2 6 6 2-6 2-2 6-2-6-6-2 6-2z" fill="#f0b429"/><path d="M16 24h10M16 32h8M38 24h10M38 32h8" stroke="#2f5fb3" stroke-width="3" stroke-linecap="round"/></svg>`
  };
  Object.assign(A.icon, {
    gem: `<svg viewBox="0 0 48 48"><path d="M14 6h20l10 12-20 26L4 18z" fill="#4fc3f7" stroke="#1d5f8a" stroke-width="2.5" stroke-linejoin="round"/><path d="M4 18h40M14 6l4 12 6 26M34 6l-4 12-6 26M18 18l6-12 6 12" stroke="#1d5f8a" stroke-width="1.6" fill="none"/><path d="M12 10l4 6" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".8"/></svg>`,
    shield: `<svg viewBox="0 0 24 24"><path d="M12 2l8 3v6c0 5.5-3.6 9.3-8 11-4.4-1.7-8-5.5-8-11V5z" fill="currentColor"/></svg>`,
    map: `<svg viewBox="0 0 24 24"><path d="M3 6l6-2 6 2 6-2v14l-6 2-6-2-6 2z" fill="currentColor" opacity=".35"/><path d="M3 6l6-2 6 2 6-2v14l-6 2-6-2-6 2zM9 4v14M15 6v14" stroke="currentColor" stroke-width="2" fill="none" stroke-linejoin="round"/></svg>`,
    chest: `<svg viewBox="0 0 48 48"><path d="M6 20h36v20H6z" fill="#a8642a" stroke="#5a3210" stroke-width="2.5"/><path d="M6 20c0-8 6-12 18-12s18 4 18 12z" fill="#c47a36" stroke="#5a3210" stroke-width="2.5"/><path d="M6 24h36M14 9v31M34 9v31" stroke="#f0b429" stroke-width="3"/><rect x="20" y="20" width="8" height="9" rx="2" fill="#f0b429" stroke="#5a3210" stroke-width="2"/></svg>`,
    album: `<svg viewBox="0 0 24 24"><rect x="4" y="3" width="16" height="18" rx="2" fill="currentColor" opacity=".35"/><rect x="4" y="3" width="16" height="18" rx="2" stroke="currentColor" stroke-width="2" fill="none"/><path d="M12 7.5l1.4 2.9 3.1.4-2.3 2.2.6 3.1L12 14.6l-2.8 1.5.6-3.1-2.3-2.2 3.1-.4z" fill="currentColor"/></svg>`,
    helm: `<svg viewBox="0 0 24 24"><path d="M4 20v-7a8 8 0 0 1 16 0v7z" fill="currentColor"/><path d="M8 13h8M12 9v7" stroke="#1d3768" stroke-width="2" stroke-linecap="round"/><path d="M12 5c1-3 4-3 5-2" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round"/></svg>`,
    moon: `<svg viewBox="0 0 24 24"><path d="M15 3a9 9 0 1 0 6 13A7 7 0 0 1 15 3z" fill="currentColor"/></svg>`,
    clap: `<svg viewBox="0 0 64 64"><path d="M20 54c-8-6-12-14-10-22l6-14c1-3 5-2 5 1l-1 9 10-16c2-3 6-1 5 2l-6 12 10-12c2-3 6-1 5 2l-8 12 8-8c2-2 5 0 4 3l-8 12c-5 9-12 21-20 19z" fill="#f6c9a6" stroke="#8a5a3a" stroke-width="2.5" stroke-linejoin="round"/><path d="M44 8l4-4M52 14l6-2M50 22l6 2" stroke="#f0b429" stroke-width="3.5" stroke-linecap="round"/></svg>`,
    play: `<svg viewBox="0 0 24 24"><path d="M7 4l13 8-13 8z" fill="currentColor"/></svg>`
  });

  // Für Erweiterungen (art2.js): Figuren, Hintergründe und Bausteine offenlegen
  A.F = F; A.BG = BG;
  A.h = { cloud, tree, pine, flowers, grassTufts, flag, castle, torch, stars, hills, paperOverlay };
  window.ART = A;
})();
