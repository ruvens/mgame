/* Teil 3: Figuren, Hintergründe, Karte, neue Ausrüstung.
   Gleicher Malstil wie art.js / art2.js – Licht von oben links. Wird nach art2.js geladen. */
(function () {
  const A = window.ART, F = A.F, BG = A.BG, H = A.h, E = A.eqArt || {};

  /* ---------- kleine Helfer ---------- */
  const shade = (hex, amt) => {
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
  const note = (x, y, s = 1, c = '#2f5fb3') => `<g transform="translate(${x},${y}) scale(${s})"><ellipse cx="0" cy="0" rx="9" ry="7" fill="${c}" transform="rotate(-20)"/><path d="M8,-2 V-36 q10,4 14,14" stroke="${c}" stroke-width="4" fill="none" stroke-linecap="round"/></g>`;
  // gebogener, spitz zulaufender Strang (Krakenarme, Haarsträhnen, Algen)
  const bz = (P, t) => { const u = 1 - t; return [0, 1].map(k => u * u * u * P[0][k] + 3 * u * u * t * P[1][k] + 3 * u * t * t * P[2][k] + t * t * t * P[3][k]); };
  const taper = (P, w0, w1, n = 22) => {
    const pts = Array.from({ length: n + 1 }, (_, i) => bz(P, i / n)), L = [], R = [];
    pts.forEach((p, i) => {
      const a = pts[Math.max(0, i - 1)], b = pts[Math.min(n, i + 1)];
      let tx = b[0] - a[0], ty = b[1] - a[1]; const l = Math.hypot(tx, ty) || 1; tx /= l; ty /= l;
      const w = (w0 + (w1 - w0) * i / n) / 2;
      L.push([p[0] - ty * w, p[1] + tx * w]); R.push([p[0] + ty * w, p[1] - tx * w]);
    });
    const f = q => fx(q[0]) + ',' + fx(q[1]), e = fx(Math.max(1, w1 / 2));
    return { d: 'M' + L.map(f).join(' L') + ` A${e},${e} 0 0 1 ${f(R[n])} L` + R.slice().reverse().map(f).join(' L') + 'Z', L, R, pts };
  };

  /* ---------- zusätzliche Defs ---------- */
  const defs3 = `
    <linearGradient id="g3Teal" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#4fd8c8"/><stop offset="1" stop-color="#11807e"/></linearGradient>
    <linearGradient id="g3TealSteel" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#effcfa"/><stop offset=".5" stop-color="#9edcd4"/><stop offset="1" stop-color="#4f9a98"/></linearGradient>
    <linearGradient id="g3Brass" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff0b0"/><stop offset=".5" stop-color="#d8a03a"/><stop offset="1" stop-color="#8a5a14"/></linearGradient>
    <linearGradient id="g3Navy" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#3a5a96"/><stop offset="1" stop-color="#18284e"/></linearGradient>
    <linearGradient id="g3Dolphin" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7cc6ee"/><stop offset="1" stop-color="#3478b4"/></linearGradient>
    <linearGradient id="g3Octo" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f6a8de"/><stop offset=".55" stop-color="#c060ae"/><stop offset="1" stop-color="#84307e"/></linearGradient>
    <linearGradient id="g3OctoArm" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d070bc"/><stop offset="1" stop-color="#a04a96"/></linearGradient>
    <radialGradient id="g3Fog" cx=".36" cy=".28" r=".8"><stop offset="0" stop-color="#f6f4fb"/><stop offset=".45" stop-color="#d2cde2"/><stop offset="1" stop-color="#a49eba"/></radialGradient>
    <linearGradient id="g3FogArm" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#d8d4e6"/><stop offset="1" stop-color="#a8a2be"/></linearGradient>
    <radialGradient id="g3Warm" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#fff4c0" stop-opacity=".95"/><stop offset=".6" stop-color="#ffd27a" stop-opacity=".45"/><stop offset="1" stop-color="#ffd27a" stop-opacity="0"/></radialGradient>
    <linearGradient id="g3Toga" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset=".6" stop-color="#f0ebe0"/><stop offset="1" stop-color="#cfc6b4"/></linearGradient>
    <linearGradient id="g3Fur" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d8c4a8"/><stop offset="1" stop-color="#8a7258"/></linearGradient>
    <linearGradient id="g3Beard" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f6984a"/><stop offset="1" stop-color="#c04e1e"/></linearGradient>
    <linearGradient id="g3KingRed" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#5ab47e"/><stop offset="1" stop-color="#1f5c3c"/></linearGradient>
    <linearGradient id="g3Sweater" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#9cb2d2"/><stop offset="1" stop-color="#5a6e92"/></linearGradient>
    <linearGradient id="g3Sail" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#fffdf4"/><stop offset="1" stop-color="#e2d8c0"/></linearGradient>
    <linearGradient id="g3Hull" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#a8703e"/><stop offset="1" stop-color="#5a3418"/></linearGradient>
    <linearGradient id="g3Magpie" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#3a6ac0"/><stop offset=".5" stop-color="#1e2a4a"/><stop offset="1" stop-color="#2a8a8a"/></linearGradient>
    <linearGradient id="g3Beach" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5aa6dc"/><stop offset=".7" stop-color="#bfe4f4"/><stop offset="1" stop-color="#f8eccc"/></linearGradient>
    <linearGradient id="g3Ocean" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3a96c8"/><stop offset="1" stop-color="#6cc6dc"/></linearGradient>
    <linearGradient id="g3Sand" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f6e2b0"/><stop offset="1" stop-color="#e2c084"/></linearGradient>
    <linearGradient id="g3Under" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9ae6ea"/><stop offset=".45" stop-color="#3aa2c2"/><stop offset="1" stop-color="#1a5a86"/></linearGradient>
    <linearGradient id="g3Ray" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".55"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>
    <linearGradient id="g3Cave" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0e2440"/><stop offset=".6" stop-color="#173c5c"/><stop offset="1" stop-color="#1c4a5e"/></linearGradient>
    <radialGradient id="g3JellyP" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#ffc8f0" stop-opacity=".9"/><stop offset="1" stop-color="#ff8ad8" stop-opacity="0"/></radialGradient>
    <radialGradient id="g3JellyC" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#c8fbff" stop-opacity=".9"/><stop offset="1" stop-color="#6ae0f0" stop-opacity="0"/></radialGradient>
    <linearGradient id="g3Arctic" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1c2a5c"/><stop offset=".55" stop-color="#4a6aa0"/><stop offset="1" stop-color="#bcd6ea"/></linearGradient>
    <linearGradient id="g3Aur" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#6affc0" stop-opacity="0"/><stop offset=".25" stop-color="#6affc0" stop-opacity=".55"/><stop offset=".6" stop-color="#5ad8ff" stop-opacity=".45"/><stop offset=".85" stop-color="#d88aff" stop-opacity=".4"/><stop offset="1" stop-color="#d88aff" stop-opacity="0"/></linearGradient>
    <linearGradient id="g3Snow" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#cfe0f0"/></linearGradient>
    <linearGradient id="g3Fjord" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4a7ab0"/><stop offset="1" stop-color="#2a4a7a"/></linearGradient>
    <linearGradient id="g3Hall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3a2214"/><stop offset=".5" stop-color="#6a4226"/><stop offset="1" stop-color="#7a5030"/></linearGradient>
    <linearGradient id="g3Marble" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#ffffff"/><stop offset=".6" stop-color="#f2ede4"/><stop offset="1" stop-color="#cfc6b6"/></linearGradient>
    <linearGradient id="g3Roma" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6aaee6"/><stop offset=".7" stop-color="#cfe6f4"/><stop offset="1" stop-color="#fbe8c8"/></linearGradient>
    <linearGradient id="g3Grau" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#a8a4bc"/><stop offset=".7" stop-color="#d6d2e0"/><stop offset="1" stop-color="#e4e0e8"/></linearGradient>
    <linearGradient id="g3Tower" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#d4d0e0"/><stop offset=".6" stop-color="#aaa4be"/><stop offset="1" stop-color="#8a849e"/></linearGradient>
    <linearGradient id="g3RoomWall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e8dcc6"/><stop offset="1" stop-color="#d4c4a4"/></linearGradient>
    <linearGradient id="g3StarFill" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fffbe0"/><stop offset=".38" stop-color="#ffd23f"/><stop offset=".66" stop-color="#ffa860"/><stop offset=".84" stop-color="#ff8ac8"/><stop offset="1" stop-color="#8ab8ff"/></linearGradient>
    <radialGradient id="g3StarGlow" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#fff6c0" stop-opacity=".9"/><stop offset=".6" stop-color="#ffd86a" stop-opacity=".35"/><stop offset="1" stop-color="#ffd86a" stop-opacity="0"/></radialGradient>`;
  A.defs = A.defs.replace('</defs>', defs3 + '</defs>');

  /* =====================================================================
     FIGUREN (Füße bei 0,0)
     ===================================================================== */

  /* ---------- Ritterin Anni ---------- */
  F.anni = (o = {}) => {
    const eq = Object.assign({ helm: 'kapitaen', cape: null }, o.eq || {});
    const cheer = o.pose === 'cheer', cap = !eq.helm || eq.helm === 'kapitaen';
    const hair = '#b0502c', hairD = '#7e3218', skin = '#f8d2b2';
    const scope = (x, y, ang) => `<g transform="translate(${x},${y}) rotate(${ang})">
      <rect x="-6" y="-10" width="34" height="20" rx="4" fill="url(#g3Brass)"/><rect x="26" y="-8" width="30" height="16" rx="3" fill="url(#g3Brass)"/><rect x="54" y="-6" width="26" height="12" rx="3" fill="url(#g3Brass)"/>
      <rect x="-8" y="-11" width="6" height="22" rx="2" fill="#8a5a14"/><rect x="24" y="-10" width="5" height="20" rx="2" fill="#8a5a14"/><rect x="52" y="-8" width="5" height="16" rx="2" fill="#8a5a14"/>
      <ellipse cx="80" cy="0" rx="3" ry="6" fill="#bfe8f8"/><path d="M0,-6 h24 M30,-5 h20" stroke="#fff" stroke-width="2.5" opacity=".6"/></g>`;
    const armL = cheer
      ? `<path d="M-38,-142 Q-66,-170 -66,-214" stroke="url(#g3TealSteel)" stroke-width="20" fill="none" stroke-linecap="round"/><circle cx="-66" cy="-224" r="11" fill="${skin}"/>
         <path d="M-74,-230 l-4,-12 M-67,-234 l-1,-13 M-60,-232 l3,-12" stroke="${skin}" stroke-width="6" stroke-linecap="round"/>
         <path d="M-92,-226 q-8,8 0,18 M-102,-232 q-12,14 0,30" stroke="#4fb8d8" stroke-width="4" fill="none" stroke-linecap="round" opacity=".7"/>`
      : `<path d="M-38,-142 Q-66,-120 -56,-86" stroke="url(#g3TealSteel)" stroke-width="20" fill="none" stroke-linecap="round"/><circle cx="-50" cy="-82" r="10" fill="${skin}"/>`;
    const armR = cheer
      ? `<path d="M38,-142 Q62,-170 62,-206" stroke="url(#g3TealSteel)" stroke-width="20" fill="none" stroke-linecap="round"/>${scope(54, -214, -62)}<circle cx="62" cy="-212" r="11" fill="${skin}"/>`
      : `<path d="M38,-142 Q62,-124 58,-98" stroke="url(#g3TealSteel)" stroke-width="20" fill="none" stroke-linecap="round"/>${scope(50, -96, -24)}<circle cx="58" cy="-96" r="10" fill="${skin}"/>`;
    const braid = Array.from({ length: 6 }, (_, i) => `<ellipse cx="${fx(-34 - i * 2.2)}" cy="${-156 + i * 12}" rx="${10 - i * .7}" ry="8" fill="${i % 2 ? hairD : hair}"/>`).join('')
      + `<path d="M-50,-90 l-6,-8 l10,2 l6,-8 l4,10z" fill="#e2433b"/><path d="M-46,-90 q-6,14 4,22 q4,-12 -4,-22z" fill="${hair}"/>`;
    const hat = `<path d="M-38,-214 Q10,-236 58,-212 Q54,-250 10,-264 Q-34,-250 -38,-214Z" fill="url(#g3Navy)"/>
      <path d="M-38,-214 Q10,-236 58,-212" stroke="url(#gGold)" stroke-width="6" fill="none" stroke-linecap="round"/>
      <path d="M-26,-238 Q10,-252 46,-236" stroke="#fff" stroke-width="2" fill="none" opacity=".25"/>
      <path d="M34,-246 C44,-276 62,-292 82,-296 C72,-280 60,-262 44,-244Z" fill="#fffaf0"/><path d="M38,-246 C52,-270 66,-284 82,-296" stroke="#e2433b" stroke-width="3" fill="none"/>
      <circle cx="10" cy="-236" r="8" fill="url(#gGold)"/><path d="M10,-242 v10 M6,-235 h8 M5,-232 q5,6 10,0" stroke="#7a4a10" stroke-width="1.8" fill="none"/>`;
    return `
    <ellipse cx="0" cy="0" rx="70" ry="12" fill="#000" opacity=".2"/>
    ${eq.cape && E.cape ? E.cape(eq.cape) : ''}
    <rect x="-28" y="-72" width="22" height="62" rx="9" fill="url(#g3TealSteel)"/>
    <rect x="6" y="-72" width="22" height="62" rx="9" fill="url(#g3TealSteel)"/>
    <path d="M-34,-18 h30 v12 q0,6 -6,6 h-28 q-6,0 -4,-8z" fill="#7a4424"/><path d="M2,-18 h28 q12,4 12,12 q0,6 -6,6 h-34z" fill="#7a4424"/>
    <path d="M-34,-18 h30 v4 h-30z M2,-18 h28 v4 h-28z" fill="#d8a03a"/>
    <path d="M-40,-150 Q-46,-104 -38,-66 L38,-66 Q46,-104 40,-150 Q0,-164 -40,-150Z" fill="url(#g3TealSteel)"/>
    <path d="M-28,-146 L28,-146 L32,-80 L46,-44 Q34,-36 23,-44 Q12,-36 0,-44 Q-12,-36 -23,-44 Q-34,-36 -46,-44 L-32,-80Z" fill="url(#g3Teal)"/>
    <path d="M-46,-44 Q-34,-36 -23,-44 Q-12,-36 0,-44 Q12,-36 23,-44 Q34,-36 46,-44" stroke="url(#gGold)" stroke-width="4" fill="none"/>
    <path d="M-28,-146 L-32,-80 L-46,-44 Q-40,-40 -34,-42 L-22,-80 L-18,-146Z" fill="#fff" opacity=".14"/>
    <g transform="translate(0,-116)"><circle cx="0" cy="-12" r="5" fill="none" stroke="url(#gGold)" stroke-width="3.5"/><path d="M0,-7 V14 M-9,-2 h18 M-14,6 q14,16 28,0" stroke="url(#gGold)" stroke-width="4" fill="none" stroke-linecap="round"/></g>
    <rect x="-38" y="-84" width="76" height="9" rx="4" fill="#7a4424"/><rect x="-7" y="-86" width="14" height="13" rx="3" fill="url(#gGold)"/>
    <ellipse cx="-38" cy="-144" rx="17" ry="13" fill="url(#g3TealSteel)"/><ellipse cx="38" cy="-144" rx="17" ry="13" fill="url(#g3TealSteel)"/>
    ${armR}
    ${cap ? `<circle cx="8" cy="-200" r="40" fill="${hair}"/><path d="M-30,-196 C-40,-170 -34,-150 -24,-144 L-18,-180Z" fill="${hairD}"/>` : ''}
    ${cap ? '' : (E.helmBack ? E.helmBack(eq.helm) : '')}
    ${braid}
    ${armL}
    <ellipse cx="12" cy="-192" rx="31" ry="33" fill="${skin}"/>
    <path d="M-19,-198 q4,-28 32,-28 q28,0 32,26 q-10,-12 -20,-12 q-4,8 -14,4 q-8,8 -16,0 q-8,4 -14,10z" fill="${hair}"/>
    <path d="M-2,-216 q8,-6 18,-4" stroke="#d8744a" stroke-width="3" fill="none" opacity=".7" stroke-linecap="round"/>
    ${cap ? '' : (E.helmRim ? E.helmRim(eq.helm) : '')}
    <path d="M-6,-202 q6,-4 12,-1 M18,-203 q6,-3 12,1" stroke="${hairD}" stroke-width="2.6" fill="none" stroke-linecap="round"/>
    <ellipse cx="2" cy="-190" rx="5" ry="6.5" fill="#2a1c10"/><ellipse cx="24" cy="-190" rx="5" ry="6.5" fill="#2a1c10"/>
    <circle cx="4" cy="-192" r="1.8" fill="#fff"/><circle cx="26" cy="-192" r="1.8" fill="#fff"/>
    <path d="M-4,-195 l-4,-3 M30,-195 l4,-3" stroke="#2a1c10" stroke-width="2" stroke-linecap="round"/>
    <circle cx="-6" cy="-176" r="6.5" fill="#f28b82" opacity=".55"/><circle cx="34" cy="-176" r="6.5" fill="#f28b82" opacity=".55"/>
    ${[[-6, -182], [-1, -178], [-9, -177], [30, -182], [35, -178], [27, -177], [11, -181]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="1.5" fill="#c06a3a" opacity=".85"/>`).join('')}
    <path d="M4,-172 q9,${cheer ? 12 : 9} 18,0" stroke="#7a2e1e" stroke-width="3.5" fill="#fff" stroke-linecap="round"/>
    ${cap ? hat : ''}`;
  };

  /* ---------- Delfin Fips ---------- */
  F.fips = (o = {}) => {
    const worried = o.mood === 'worried';
    return `
    <ellipse cx="0" cy="-6" rx="120" ry="10" fill="#000" opacity=".12"/>
    <path d="M146,-112 C150,-142 158,-160 170,-168 C170,-142 166,-124 156,-108 C168,-94 172,-74 168,-52 C156,-64 148,-84 146,-102Z" fill="#3a80bc"/>
    <path d="M-26,-178 C-6,-192 26,-210 62,-214 C46,-202 40,-188 46,-170Z" fill="#3a80bc"/>
    <path d="M-172,-112 C-172,-122 -160,-127 -142,-129 C-150,-162 -124,-186 -86,-186 C-30,-186 40,-178 130,-124 L152,-112 L152,-100 C104,-80 34,-64 -40,-68 C-92,-70 -132,-86 -150,-98 C-162,-102 -172,-106 -172,-112Z" fill="url(#g3Dolphin)"/>
    <path d="M-142,-129 C-140,-122 -140,-114 -144,-106" stroke="#2f6aa0" stroke-width="2.5" fill="none" opacity=".6"/>
    <path d="M-160,-104 C-130,-92 -96,-80 -40,-80 C30,-80 90,-92 140,-106 C104,-84 34,-66 -40,-70 C-92,-72 -132,-86 -150,-98Z" fill="#fff" opacity=".2"/>
    <path d="M-156,-104 C-120,-110 -80,-108 -40,-100 C10,-92 70,-94 120,-110 C90,-84 30,-70 -40,-72 C-90,-74 -130,-86 -156,-104Z" fill="#e8f6fb"/>
    <path d="M-120,-168 C-90,-182 -40,-184 0,-176" stroke="#fff" stroke-width="6" fill="none" opacity=".35" stroke-linecap="round"/>
    <path d="M-66,-90 C-80,-62 -70,-40 -46,-32 C-50,-52 -44,-70 -32,-86Z" fill="#3a80bc"/>
    <ellipse cx="-104" cy="-138" rx="15" ry="17" fill="#fff"/>
    <circle cx="-106" cy="-136" r="10" fill="#1a2a3a"/><circle cx="-110" cy="-141" r="3.6" fill="#fff"/><circle cx="-101" cy="-132" r="1.8" fill="#fff"/>
    ${worried ? `<path d="M-118,-160 q14,-8 26,2" stroke="#1f4a72" stroke-width="4" fill="none" stroke-linecap="round" transform="rotate(14 -104 -156)"/>
      <path d="M-162,-106 q8,-6 14,0 q8,6 14,0 q6,-4 10,0" stroke="#1f4a72" stroke-width="3" fill="none" stroke-linecap="round"/>
      <path d="M-70,-178 q-6,12 0,16 q6,-4 0,-16z" fill="#bfe8ff" stroke="#6ab0e0" stroke-width="1.5"/>`
      : `<path d="M-166,-108 Q-142,-90 -116,-110" stroke="#1f4a72" stroke-width="3.5" fill="none" stroke-linecap="round"/>
      <path d="M-117,-158 q10,-8 22,-2" stroke="#1f4a72" stroke-width="3" fill="none" stroke-linecap="round"/>`}
    <circle cx="-118" cy="-116" r="8" fill="#f28b9a" opacity=".55"/>
    ${[[-176, -142, 6], [-186, -164, 4], [-176, -184, 3]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#e6f8ff" stroke="#8fd0ea" stroke-width="1.5" opacity=".9"/>`).join('')}`;
  };

  /* ---------- Krake Kunibert ---------- */
  const octoArm = (P, w0, w1, side = 1) => {
    const t = taper(P, w0, w1, 24), ed = side > 0 ? t.R : t.L;
    let s = '';
    for (let i = 3; i < 22; i += 3) { const p = t.pts[i], q = ed[i]; const r = Math.max(1.6, (w0 + (w1 - w0) * i / 24) * .13); s += `<circle cx="${fx(p[0] + (q[0] - p[0]) * .55)}" cy="${fx(p[1] + (q[1] - p[1]) * .55)}" r="${fx(r)}" fill="#ffd6f0"/>`; }
    return `<path d="${t.d}" fill="url(#g3OctoArm)"/>${s}`;
  };
  const shell = (x, y, s = 1, c = '#ffd0a0', rot = 0) => `<g transform="translate(${x},${y}) rotate(${rot}) scale(${s})">
    <path d="M0,14 C-6,14 -20,0 -20,-8 C-20,-18 -10,-22 0,-22 C10,-22 20,-18 20,-8 C20,0 6,14 0,14Z" fill="${c}" stroke="${shade(c, -.3)}" stroke-width="2"/>
    <path d="M0,12 L-12,-16 M0,12 L-4,-20 M0,12 L4,-20 M0,12 L12,-16" stroke="${shade(c, -.25)}" stroke-width="2"/><path d="M-6,14 h12 l-3,5 h-6z" fill="${shade(c, -.2)}"/></g>`;
  const octoHead = (cx, cy, rx, ry, face) => `
    <path d="M${cx - rx},${cy + ry * .25} C${cx - rx * 1.05},${cy - ry * 1.15} ${cx + rx * 1.05},${cy - ry * 1.15} ${cx + rx},${cy + ry * .25} C${cx + rx * .85},${cy + ry * .9} ${cx - rx * .85},${cy + ry * .9} ${cx - rx},${cy + ry * .25}Z" fill="url(#g3Octo)"/>
    <ellipse cx="${cx - rx * .38}" cy="${cy - ry * .55}" rx="${rx * .32}" ry="${ry * .2}" fill="#fff" opacity=".35" transform="rotate(-25 ${cx - rx * .38} ${cy - ry * .55})"/>
    ${[[.45, -.35, .09], [.6, -.05, .07], [.3, -.62, .06], [-.6, .05, .06], [.15, -.8, .05]].map(([dx, dy, r]) => `<circle cx="${fx(cx + dx * rx)}" cy="${fx(cy + dy * ry)}" r="${fx(r * rx)}" fill="#f8b8e6" opacity=".7"/>`).join('')}
    ${face}`;
  const octoEyes = (cx, cy, k, m) => {
    const ex = 24 * k, er = 15 * k;
    const one = x => {
      if (m === 'closed') return `<path d="M${x - er},${cy} q${er},${er * .9} ${er * 2},0" stroke="#4a1a4a" stroke-width="${4 * k}" fill="none" stroke-linecap="round"/>`;
      if (m === 'happy') return `<path d="M${x - er},${cy + 3} q${er},${-er * 1.1} ${er * 2},0" stroke="#4a1a4a" stroke-width="${4.5 * k}" fill="none" stroke-linecap="round"/>`;
      const base = `<ellipse cx="${x}" cy="${cy}" rx="${er}" ry="${er * 1.15}" fill="#fff"/><circle cx="${x + 2 * k}" cy="${cy + 3 * k}" r="${er * .58}" fill="#2a1430"/><circle cx="${x - 1 * k}" cy="${cy - 1 * k}" r="${er * .22}" fill="#fff"/>`;
      if (m === 'tired') return base + `<path d="M${x - er - 2},${cy - 1} C${x - er},${cy - er * 1.6} ${x + er},${cy - er * 1.6} ${x + er + 2},${cy - 1} Z" fill="#c868b4"/><path d="M${x - er - 2},${cy - 1} H${x + er + 2}" stroke="#6a2a6a" stroke-width="${3 * k}" stroke-linecap="round"/>
        <path d="M${x - er * .8},${cy + er * 1.4} q${er * .8},${er * .5} ${er * 1.6},0" stroke="#a04a96" stroke-width="${2.5 * k}" fill="none" opacity=".7"/>`;
      if (m === 'wide') return base + `<circle cx="${x + 4 * k}" cy="${cy + 5 * k}" r="${er * .2}" fill="#fff" opacity=".8"/>`;
      return base;
    };
    return one(cx - ex) + one(cx + ex);
  };
  // Arm, der vom Körper auf den Boden fällt und sich am Ende einrollt
  const groundArm = (rx, ry, ex, w0 = 34, w1 = 9, lift = 0) => {
    const s = Math.sign(ex - rx) || 1;
    return octoArm([[rx, ry], [rx + (ex - rx) * .15, ry * .25 - lift], [ex + s * 22, -2 - lift * .3], [ex - s * 8, -34 - lift * .4]], w0, w1, s);
  };
  F.kunibert = (o = {}) => {
    const m = o.mood || 'juggle';
    const blush = (cx, cy, k = 1) => `<circle cx="${cx - 42 * k}" cy="${cy + 18 * k}" r="${8 * k}" fill="#ff7aa8" opacity=".5"/><circle cx="${cx + 42 * k}" cy="${cy + 18 * k}" r="${8 * k}" fill="#ff7aa8" opacity=".5"/>`;
    if (m === 'rest') {
      const arms = [[-40, -50, -100, -70, -160, -50, -150, -30], [-44, -36, -90, -16, -150, -4, -138, 6], [-24, -30, -56, -2, -96, 6, -90, -8], [-8, -28, -18, -4, -48, 8, -50, -6],
        [8, -28, 18, -4, 48, 8, 50, -6], [24, -30, 56, -2, 96, 6, 90, -8], [44, -36, 90, -16, 150, -4, 138, 6], [40, -50, 100, -70, 160, -50, 150, -30]];
      return `<ellipse cx="0" cy="0" rx="170" ry="14" fill="#000" opacity=".14"/>
        ${arms.map((a, i) => octoArm([[a[0], a[1]], [a[2], a[3]], [a[4], a[5]], [a[6], a[7]]], 30, 8, i < 4 ? -1 : 1)).join('')}
        ${octoHead(0, -58, 88, 52, octoEyes(0, -50, .9, 'closed') + `<path d="M-12,-30 q12,10 24,0" stroke="#4a1a4a" stroke-width="3.5" fill="none" stroke-linecap="round"/>` + blush(0, -50, .9))}
        <text x="70" y="-110" font-family="Andika, sans-serif" font-weight="700" font-size="26" fill="#8a6ab8" opacity=".8">z</text><text x="92" y="-136" font-family="Andika, sans-serif" font-weight="700" font-size="20" fill="#8a6ab8" opacity=".6">z</text>`;
    }
    if (m === 'tired') {
      return `<ellipse cx="0" cy="0" rx="160" ry="14" fill="#000" opacity=".16"/>
        ${[[-56, -150], [-40, -112], [-22, -70], [-6, -30], [6, 30], [22, 70], [40, 112], [56, 150]].map(([rx, ex]) => groundArm(rx, -86, ex, 32, 9)).join('')}
        <g transform="rotate(-8 0 -110)">${octoHead(0, -128, 78, 76, octoEyes(0, -110, 1, 'tired') + `<path d="M-14,-78 q14,-8 28,0" stroke="#4a1a4a" stroke-width="3.5" fill="none" stroke-linecap="round"/>`)}</g>
        <path d="M-40,-86 q-4,10 0,14 q4,-4 0,-14z" fill="#9ad8ff"/>
        <g opacity=".7">${H.cloud(110, -170, .28, '#d8d0e6', .9)}</g>`;
    }
    if (m === 'juggle') {
      const up = [[-62, -168, -120, -176, -150, -214, -128, -250], [-36, -134, -84, -112, -100, -160, -70, -190], [36, -134, 84, -112, 100, -160, 70, -190], [62, -168, 120, -176, 150, -214, 128, -250]];
      return `<ellipse cx="0" cy="0" rx="160" ry="14" fill="#000" opacity=".18"/>
        <path d="M-128,-258 C-120,-320 120,-320 128,-258" stroke="#fff" stroke-width="3" fill="none" stroke-dasharray="4 10" opacity=".7"/>
        ${[[-50, -140], [-22, -66], [22, 66], [50, 140]].map(([rx, ex]) => groundArm(rx, -130, ex, 36, 10)).join('')}
        ${octoHead(0, -178, 80, 76, octoEyes(0, -164, 1, 'tired') + `<ellipse cx="0" cy="-126" rx="12" ry="9" fill="#5a1a4a"/><path d="M-8,-122 q8,6 16,0" fill="#ff8aa8"/>`)}
        ${up.map((a, i) => octoArm([[a[0], a[1]], [a[2], a[3]], [a[4], a[5]], [a[6], a[7]]], 30, 9, i < 2 ? 1 : -1)).join('')}
        <path d="M-50,-150 q-6,14 -2,26 q6,-6 2,-26z M50,-150 q6,14 2,26 q-6,-6 -2,-26z" fill="#9ad8ff" stroke="#5ab0e0" stroke-width="1.5"/>
        ${shell(-128, -268, 1, '#ffd0a0', -20)}${shell(-60, -302, .95, '#ffb8c8', 10)}${shell(10, -312, 1, '#bfe8f8', -6)}${shell(76, -298, .9, '#ffe68a', 18)}${shell(128, -268, 1, '#c8f0c0', 30)}
        ${[[-150, -230], [150, -228], [-96, -312], [100, -318]].map(([x, y]) => `<path d="M${x - 8},${y} h16 M${x},${y - 8} v16" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".8"/>`).join('')}`;
    }
    // idea / happy: sitzt aufrecht
    const ox = m === 'happy' ? -40 : 0;
    const ground = m === 'idea' ? [[-50, -150], [-34, -106], [-16, -56], [16, 56], [34, 106], [50, 150]] : [[-50, -136], [-34, -96], [-16, -50], [16, 50], [34, 92]];
    const arms = m === 'idea' ? [[-62, -160, -120, -150, -140, -100, -116, -96]] : [[-62, -160, -120, -180, -150, -130, -120, -116], [62, -160, 110, -190, 150, -220, 140, -190]];
    const last = m === 'idea' ? [[60, -160, 104, -160, 116, -220, 92, -262]] : [[50, -130, 100, -110, 124, -70, 140, -76]];
    const face = m === 'idea'
      ? octoEyes(0, -164, 1, 'wide') + `<ellipse cx="0" cy="-124" rx="10" ry="12" fill="#5a1a4a"/>` + blush(0, -164)
      : octoEyes(0, -164, 1, 'happy') + `<path d="M-22,-130 q22,24 44,0z" fill="#5a1a4a"/><path d="M-12,-124 q12,10 24,0" fill="#ff8aa8"/>` + blush(0, -164);
    const extra = m === 'idea'
      ? `<g transform="translate(40,-292)"><circle r="44" fill="url(#g3Warm)"/>${Array.from({ length: 8 }, (_, i) => { const a = i / 8 * Math.PI * 2; return `<path d="M${fx(Math.cos(a) * 30)},${fx(Math.sin(a) * 30 - 4)} L${fx(Math.cos(a) * 42)},${fx(Math.sin(a) * 42 - 4)}" stroke="#ffd23f" stroke-width="4" stroke-linecap="round"/>`; }).join('')}
         <path d="M-16,-6 C-16,-28 16,-28 16,-6 C16,6 8,10 8,18 H-8 C-8,10 -16,6 -16,-6Z" fill="#fff3a0" stroke="#d8a020" stroke-width="2.5"/><rect x="-8" y="18" width="16" height="10" rx="3" fill="#a8a8b8"/><path d="M-5,6 l5,-8 l5,8" stroke="#e8a020" stroke-width="2" fill="none"/></g>`
      : `<g transform="translate(118,0)"><ellipse cx="0" cy="0" rx="54" ry="8" fill="#000" opacity=".14"/>
          <path d="M-46,0 V-44 h14 v-10 h10 v10 h10 V-44 h24 v-10 h10 v10 h10 V-44 h14 V0Z" fill="#ecc988"/>
          <path d="M-22,-44 V-92 h10 v-8 h8 v8 h8 v-8 h8 v8 h10 V-44Z" fill="#f4d79a"/><path d="M-22,-44 V-92 h6 V-44Z M-46,0 V-44 h8 V0Z" fill="#fff" opacity=".2"/>
          <path d="M0,-100 v-26" stroke="#7a4a22" stroke-width="3"/><path d="M1,-126 q12,-2 18,6 q-10,2 -18,8z" fill="#e2433b"/>
          <path d="M-8,-60 a8,9 0 0 1 16,0 v8 h-16z" fill="#a8844a"/>
          ${shell(-30, -20, .5, '#ffb8c8')}${shell(28, -24, .5, '#bfe8f8', 10)}${shell(-2, -72, .45, '#ffe68a')}${shell(34, -6, .4, '#c8f0c0', -20)}</g>
          ${[[-150, -250], [70, -260], [-100, -290]].map(([x, y]) => sparkle(x, y, 10, '#ffe45a')).join('')}`;
    return `<ellipse cx="${ox}" cy="0" rx="150" ry="14" fill="#000" opacity=".16"/>
      <g transform="translate(${ox},0)">
      ${ground.map(([rx, ex]) => groundArm(rx, -130, ex, 34, 9)).join('')}
      ${arms.map(a => octoArm([[a[0], a[1]], [a[2], a[3]], [a[4], a[5]], [a[6], a[7]]], 30, 9, a[6] < 0 ? 1 : -1)).join('')}
      ${octoHead(0, -178, 80, 76, face)}
      ${last.map(a => octoArm([[a[0], a[1]], [a[2], a[3]], [a[4], a[5]], [a[6], a[7]]], 30, 9, -1)).join('')}
      </g>${extra}`;
  };

  /* ---------- Wikingerkönig Harald Hornbart ---------- */
  const vikingHelm = (cx, cy, r, crown) => `
    <path d="M${cx - r * .9},${cy - r * .2} C${cx - r * 1.5},${cy - r * .3} ${cx - r * 2},${cy - r * 1} ${cx - r * 1.8},${cy - r * 1.9} C${cx - r * 1.55},${cy - r * 1.25} ${cx - r * 1.2},${cy - r * .95} ${cx - r * .75},${cy - r * .8}Z" fill="#f4ead2"/>
    <path d="M${cx - r * 1.8},${cy - r * 1.9} C${cx - r * 1.55},${cy - r * 1.25} ${cx - r * 1.2},${cy - r * .95} ${cx - r * .75},${cy - r * .8} L${cx - r * .8},${cy - r * .55} C${cx - r * 1.3},${cy - r * .7} ${cx - r * 1.75},${cy - r * 1.2} ${cx - r * 1.8},${cy - r * 1.9}Z" fill="#c8b48a"/>
    <path d="M${cx + r * .9},${cy - r * .2} C${cx + r * 1.5},${cy - r * .3} ${cx + r * 2},${cy - r * 1} ${cx + r * 1.8},${cy - r * 1.9} C${cx + r * 1.55},${cy - r * 1.25} ${cx + r * 1.2},${cy - r * .95} ${cx + r * .75},${cy - r * .8}Z" fill="#e6dac0"/>
    <path d="M${cx + r * 1.8},${cy - r * 1.9} C${cx + r * 1.55},${cy - r * 1.25} ${cx + r * 1.2},${cy - r * .95} ${cx + r * .75},${cy - r * .8} L${cx + r * .8},${cy - r * .55} C${cx + r * 1.3},${cy - r * .7} ${cx + r * 1.75},${cy - r * 1.2} ${cx + r * 1.8},${cy - r * 1.9}Z" fill="#b8a47a"/>
    <path d="M${cx - r},${cy} C${cx - r},${cy - r * 1.3} ${cx + r},${cy - r * 1.3} ${cx + r},${cy}Z" fill="url(#g2Iron)"/>
    <path d="M${cx - r * .7},${cy - r * .55} C${cx - r * .5},${cy - r * .9} ${cx - r * .1},${cy - r * .98} ${cx + r * .1},${cy - r * .96}" stroke="#fff" stroke-width="${r * .1}" fill="none" opacity=".5" stroke-linecap="round"/>
    <path d="M${cx},${cy - r * .98} V${cy}" stroke="#7a4a22" stroke-width="${r * .14}"/>
    <rect x="${cx - r * 1.04}" y="${cy - r * .16}" width="${r * 2.08}" height="${r * .26}" rx="${r * .1}" fill="#7a4a22"/>
    ${[-.75, -.4, .4, .75].map(d => `<circle cx="${fx(cx + d * r)}" cy="${fx(cy - r * .03)}" r="${fx(r * .06)}" fill="#e8d8a8"/>`).join('')}
    ${crown ? `<g transform="translate(${cx},${cy - r * .98})"><path d="M-${r * .42},4 L-${r * .46},-${r * .32} L-${r * .22},-${r * .12} L0,-${r * .42} L${r * .22},-${r * .12} L${r * .46},-${r * .32} L${r * .42},4Z" fill="url(#gGold)" stroke="#a86a0a" stroke-width="2"/>
      <circle cx="0" cy="-${r * .44}" r="${r * .07}" fill="#e2433b"/><circle cx="-${r * .46}" cy="-${r * .34}" r="${r * .06}" fill="#4fb0e8"/><circle cx="${r * .46}" cy="-${r * .34}" r="${r * .06}" fill="#5cc860"/><circle cx="0" cy="-${r * .04}" r="${r * .07}" fill="#e2433b"/></g>` : ''}`;
  F.harald = (o = {}) => {
    const m = o.mood || 'party', skin = '#f4bf98';
    const sleeve = (d) => `<path d="${d}" stroke="url(#g3KingRed)" stroke-width="40" fill="none" stroke-linecap="round"/>`;
    const fur = (x, y) => `<circle cx="${x}" cy="${y}" r="16" fill="#e8d4b8"/><circle cx="${x}" cy="${y}" r="16" fill="url(#g3Fur)" opacity=".5"/>`;
    const hand = (x, y) => `<circle cx="${x}" cy="${y}" r="19" fill="${skin}"/><path d="M${x - 8},${y - 12} q8,-6 16,0" stroke="#d89a78" stroke-width="2.5" fill="none"/>`;
    const horn = `<g transform="translate(150,-344) rotate(-14)"><path d="M-22,-10 C-24,30 -10,62 22,80 C30,72 26,64 18,58 C4,40 4,20 18,-10Z" fill="#f4e6c0"/><path d="M-22,-10 C-24,30 -10,62 22,80 C14,62 2,36 0,-10Z" fill="#c8a870" opacity=".5"/>
      <ellipse cx="-2" cy="-10" rx="21" ry="8" fill="#d8a03a"/><ellipse cx="-2" cy="-11" rx="16" ry="5" fill="#fff4d0"/><path d="M-20,14 q18,6 34,-4 M-14,40 q16,6 26,-2" stroke="#d8a03a" stroke-width="6" fill="none"/>
      <path d="M-8,-16 q-8,-12 2,-20 q8,-8 4,-18" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round" opacity=".8"/></g>`;
    let arms, eyes, mouth, extra = '';
    if (m === 'party') {
      arms = sleeve('M92,-236 C130,-240 150,-270 156,-300') + horn + hand(156, -304) + sleeve('M-92,-236 C-130,-240 -150,-280 -150,-320') + hand(-150, -324);
      eyes = `<path d="M-34,-312 q10,-10 20,0 M14,-312 q10,-10 20,0" stroke="#3a2010" stroke-width="5" fill="none" stroke-linecap="round"/>`;
      mouth = `<ellipse cx="0" cy="-262" rx="20" ry="22" fill="#7a1a1a"/><path d="M-12,-250 q12,-10 24,0 q-12,10 -24,0z" fill="#ff8a8a"/>`;
      extra = note(-196, -360, 1, '#2f5fb3') + note(-150, -400, .8, '#c4372b') + note(110, -400, .9, '#2f8a46') + note(196, -270, .8, '#8a4bb0');
    } else if (m === 'calm') {
      arms = sleeve('M92,-236 C120,-210 70,-160 30,-160') + sleeve('M-92,-236 C-120,-210 -70,-160 -30,-160') + `<ellipse cx="-14" cy="-160" rx="24" ry="18" fill="${skin}"/><ellipse cx="14" cy="-156" rx="24" ry="18" fill="${skin}"/><path d="M2,-168 q10,-4 20,2 M2,-158 q10,-4 20,2" stroke="#d89a78" stroke-width="2.5" fill="none"/>`;
      eyes = `<path d="M-34,-310 q10,8 20,0 M14,-310 q10,8 20,0" stroke="#3a2010" stroke-width="5" fill="none" stroke-linecap="round"/>`;
      mouth = `<path d="M-14,-262 q14,10 28,0" stroke="#7a1a1a" stroke-width="5" fill="none" stroke-linecap="round"/>`;
      extra = `<path d="M60,-380 l6,-14 M80,-372 l12,-10 M90,-354 l14,-4" stroke="#ffd23f" stroke-width="4" stroke-linecap="round" opacity=".8"/>`;
    } else {
      arms = sleeve('M92,-236 C140,-240 170,-260 186,-300') + hand(186, -304) + sleeve('M-92,-236 C-140,-240 -170,-260 -186,-300') + hand(-186, -304);
      eyes = `<ellipse cx="-24" cy="-312" rx="6" ry="7" fill="#2a1c10"/><ellipse cx="24" cy="-312" rx="6" ry="7" fill="#2a1c10"/><circle cx="-22" cy="-314" r="2" fill="#fff"/><circle cx="26" cy="-314" r="2" fill="#fff"/>`;
      mouth = `<path d="M-20,-268 q20,24 40,0z" fill="#7a1a1a"/><path d="M-16,-266 h32" stroke="#fff" stroke-width="4"/>`;
    }
    return `
    <ellipse cx="0" cy="0" rx="130" ry="16" fill="#000" opacity=".22"/>
    <path d="M-96,-240 C-140,-170 -150,-80 -130,-10 L130,-10 C150,-80 140,-170 96,-240Z" fill="#a8302a"/>
    <path d="M-96,-240 C-140,-170 -150,-80 -130,-10 L-112,-10 C-124,-80 -116,-170 -80,-236Z" fill="#e2604a" opacity=".6"/>
    <rect x="-66" y="-90" width="48" height="84" rx="16" fill="#6a5a3a"/><rect x="18" y="-90" width="48" height="84" rx="16" fill="#5a4a30"/>
    ${[-60, -40, -20].map(y => `<path d="M-66,${y} l48,-12 M18,${y} l48,-12" stroke="#c8b48a" stroke-width="4"/>`).join('')}
    <path d="M-76,-14 h62 v8 q0,6 -6,6 h-58 q-8,0 -6,-8z M14,-14 h62 q10,4 10,10 q0,4 -4,4 h-68z" fill="#3a2414"/>
    <ellipse cx="0" cy="-170" rx="108" ry="104" fill="url(#g3KingRed)"/>
    <ellipse cx="-30" cy="-196" rx="56" ry="50" fill="#fff" opacity=".1"/>
    <path d="M-96,-110 C-60,-74 60,-74 96,-110 L90,-90 C60,-60 -60,-60 -90,-90Z" fill="url(#gGold)"/>
    <rect x="-100" y="-150" width="200" height="20" rx="8" fill="#5a3418"/><rect x="-22" y="-156" width="44" height="32" rx="6" fill="url(#gGold)" stroke="#a86a0a" stroke-width="2"/><circle cx="0" cy="-140" r="7" fill="#e2433b"/>
    ${arms}
    ${[[-100, -246], [-74, -262], [-44, -270], [44, -270], [74, -262], [100, -246], [-118, -228], [118, -228]].map(([x, y]) => fur(x, y)).join('')}
    <circle cx="0" cy="-306" r="54" fill="${skin}"/>
    <path d="M-52,-296 C-70,-250 -60,-200 -40,-180 C-30,-170 -10,-166 0,-166 C10,-166 30,-170 40,-180 C60,-200 70,-250 52,-296 C40,-276 20,-270 0,-272 C-20,-270 -40,-276 -52,-296Z" fill="url(#g3Beard)"/>
    <path d="M-34,-196 C-40,-170 -38,-150 -42,-120 M34,-196 C40,-170 38,-150 42,-120" stroke="none"/>
    ${[0, 1, 2, 3, 4].map(i => `<ellipse cx="-30" cy="${-184 + i * 14}" rx="${13 - i}" ry="9" fill="${i % 2 ? '#c8582a' : '#e8763a'}"/><ellipse cx="30" cy="${-184 + i * 14}" rx="${13 - i}" ry="9" fill="${i % 2 ? '#c8582a' : '#e8763a'}"/>`).join('')}
    <rect x="-40" y="-122" width="20" height="10" rx="3" fill="url(#gGold)"/><rect x="20" y="-122" width="20" height="10" rx="3" fill="url(#gGold)"/>
    <path d="M-42,-112 q-4,12 4,16 M-30,-112 v14 M42,-112 q4,12 -4,16 M30,-112 v14" stroke="#e8763a" stroke-width="5" stroke-linecap="round"/>
    <path d="M-40,-236 q10,10 20,4 M20,-232 q10,6 20,-4 M-10,-210 q10,8 20,0" stroke="#b8481a" stroke-width="3" fill="none" opacity=".7"/>
    ${mouth}
    <path d="M0,-284 C-20,-298 -46,-292 -60,-276 C-48,-280 -36,-276 -30,-270 C-20,-280 -10,-280 0,-276 C10,-280 20,-280 30,-270 C36,-276 48,-280 60,-276 C46,-292 20,-298 0,-284Z" fill="#e06a2a"/>
    <ellipse cx="0" cy="-292" rx="14" ry="12" fill="#ec9a7a"/><ellipse cx="-4" cy="-296" rx="5" ry="3" fill="#fff" opacity=".5"/>
    <circle cx="-40" cy="-290" r="9" fill="#f28b82" opacity=".5"/><circle cx="40" cy="-290" r="9" fill="#f28b82" opacity=".5"/>
    ${eyes}
    <path d="M-40,-326 q14,-10 28,-2 M12,-328 q14,-8 28,2" stroke="#c0501e" stroke-width="8" fill="none" stroke-linecap="round"/>
    ${vikingHelm(0, -330, 56, true)}
    ${extra}`;
  };

  /* ---------- kleiner Wikinger (Statist) ---------- */
  F.viking = (o = {}) => {
    const c = o.c || '#3a7ac0', skin = '#f4c49e';
    const beard = o.beard || (parseInt(c.slice(1, 3), 16) > 150 ? '#8a5a2e' : '#e8b84a');
    return `
    <ellipse cx="0" cy="0" rx="74" ry="11" fill="#000" opacity=".2"/>
    <rect x="-40" y="-60" width="32" height="56" rx="12" fill="#6a5a3a"/><rect x="8" y="-60" width="32" height="56" rx="12" fill="#5a4a30"/>
    <path d="M-48,-12 h40 v6 q0,6 -6,6 h-36 q-6,0 -4,-6z M8,-12 h40 q8,4 8,8 q0,4 -4,4 h-44z" fill="#3a2414"/>
    <ellipse cx="0" cy="-112" rx="64" ry="62" fill="${c}"/><ellipse cx="-18" cy="-128" rx="30" ry="26" fill="#fff" opacity=".12"/>
    <path d="M-60,-84 C-30,-60 30,-60 60,-84" stroke="${shade(c, -.35)}" stroke-width="6" fill="none"/>
    <rect x="-62" y="-104" width="124" height="12" rx="5" fill="#5a3418"/><rect x="-10" y="-107" width="20" height="18" rx="4" fill="url(#gGold)"/>
    <path d="M-54,-150 C-80,-140 -88,-110 -84,-92" stroke="${c}" stroke-width="22" fill="none" stroke-linecap="round"/><circle cx="-84" cy="-88" r="12" fill="${skin}"/>
    <path d="M54,-150 C78,-160 90,-190 92,-210" stroke="${shade(c, -.1)}" stroke-width="22" fill="none" stroke-linecap="round"/><circle cx="92" cy="-214" r="12" fill="${skin}"/>
    <g transform="translate(96,-224)"><rect x="-14" y="-26" width="28" height="32" rx="4" fill="#a26a3c"/><path d="M14,-18 q14,0 14,12 q0,10 -14,10" stroke="#a26a3c" stroke-width="5" fill="none"/><path d="M-14,-26 q4,-10 14,-6 q10,-6 14,6z" fill="#fffaf0"/><path d="M-14,-14 h28 M-14,-4 h28" stroke="#6b3f20" stroke-width="2"/></g>
    <circle cx="0" cy="-196" r="36" fill="${skin}"/>
    <path d="M-34,-190 C-42,-160 -30,-134 0,-130 C30,-134 42,-160 34,-190 C24,-176 12,-172 0,-174 C-12,-172 -24,-176 -34,-190Z" fill="${beard}"/>
    <path d="M-20,-168 q20,16 40,0z" fill="#7a1a1a"/>
    <path d="M0,-180 C-12,-188 -28,-184 -36,-174 C-26,-176 -18,-172 -14,-168 C-8,-174 -4,-174 0,-172 C4,-174 8,-174 14,-168 C18,-172 26,-176 36,-174 C28,-184 12,-188 0,-180Z" fill="${shade(beard, -.15)}"/>
    <ellipse cx="0" cy="-186" rx="9" ry="8" fill="#ec9a7a"/>
    <path d="M-22,-202 q7,-7 14,0 M8,-202 q7,-7 14,0" stroke="#3a2010" stroke-width="4" fill="none" stroke-linecap="round"/>
    <circle cx="-26" cy="-184" r="6" fill="#f28b82" opacity=".5"/><circle cx="26" cy="-184" r="6" fill="#f28b82" opacity=".5"/>
    ${vikingHelm(0, -212, 38, false)}`;
  };

  /* ---------- Kaiser Nudelius ---------- */
  const noodleHair = (cx, cy) => {
    const strands = [[-50, 10, -60, -10, -54, -30, -44, -40], [-44, -40, -30, -60, -10, -62, 0, -58], [0, -58, 14, -64, 34, -58, 44, -40], [44, -40, 56, -26, 60, -6, 52, 12],
      [-52, 6, -66, 20, -58, 40, -48, 46], [52, 8, 66, 22, 58, 40, 48, 48], [-36, -50, -50, -40, -40, -24, -30, -32], [30, -52, 46, -44, 40, -26, 28, -34], [-12, -60, -20, -46, -6, -40, 2, -50], [12, -60, 22, -48, 8, -40, 0, -48]];
    const curls = [[-62, 28], [62, 30], [-56, -18], [58, -16], [-30, -58], [30, -58], [0, -62]];
    return `<g transform="translate(${cx},${cy})">
      ${curls.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="16" fill="#f2cc5a"/>`).join('')}
      ${strands.map(s => `<path d="M${s[0]},${s[1]} C${s[2]},${s[3]} ${s[4]},${s[5]} ${s[6]},${s[7]}" stroke="#d8a830" stroke-width="10" fill="none" stroke-linecap="round"/><path d="M${s[0]},${s[1]} C${s[2]},${s[3]} ${s[4]},${s[5]} ${s[6]},${s[7]}" stroke="#ffe48a" stroke-width="6" fill="none" stroke-linecap="round"/>`).join('')}
      ${curls.map(([x, y]) => `<path d="M${x - 8},${y} a8,8 0 1 1 8,8 a5,5 0 1 1 -5,-6" stroke="#d8a830" stroke-width="3.5" fill="none" stroke-linecap="round"/>`).join('')}
      <path d="M-58,46 C-62,60 -54,70 -60,84 M58,48 C62,62 54,72 60,86" stroke="#e8be4a" stroke-width="6" fill="none" stroke-linecap="round"/></g>`;
  };
  const laurel = (cx, cy, r) => {
    let s = '';
    for (let i = 0; i < 7; i++) {
      const a1 = Math.PI * (1.05 + i * .085), a2 = Math.PI * (1.95 - i * .085);
      [a1, a2].forEach((a, k) => { const x = cx + Math.cos(a) * r, y = cy + Math.sin(a) * r * .55; s += `<ellipse cx="${fx(x)}" cy="${fx(y)}" rx="11" ry="5.5" fill="${i % 2 ? '#6aa83a' : '#8ac850'}" transform="rotate(${fx(a * 180 / Math.PI + (k ? -60 : 60))} ${fx(x)} ${fx(y)})"/>`; });
    }
    return `<path d="M${cx - r},${cy} A${r},${r * .55} 0 0 1 ${cx + r},${cy}" stroke="#d8a03a" stroke-width="4" fill="none"/>${s}<circle cx="${cx}" cy="${cy - r * .55}" r="6" fill="url(#gGold)"/>`;
  };
  F.nudelius = (o = {}) => {
    const m = o.mood || 'watch', sit = m === 'watch', skin = '#f6caa4';
    const hy = sit ? -296 : -308;
    const face = m === 'watch'
      ? `<ellipse cx="-18" cy="${hy - 2}" rx="12" ry="13" fill="#fff"/><ellipse cx="18" cy="${hy - 2}" rx="12" ry="13" fill="#fff"/>
         <circle cx="-12" cy="${hy}" r="5" fill="#2a1c10"/><circle cx="24" cy="${hy}" r="5" fill="#2a1c10"/>
         <path d="M-31,${hy - 6} Q-18,${hy - 12} -5,${hy - 6} M5,${hy - 6} Q18,${hy - 12} 31,${hy - 6}" stroke="#d89a78" stroke-width="7" fill="none" stroke-linecap="round"/>
         <path d="M-30,${hy + 14} q12,6 24,0 M6,${hy + 14} q12,6 24,0" stroke="#b88aa0" stroke-width="3" fill="none" opacity=".8"/>
         <path d="M-12,${hy + 36} h24" stroke="#7a2e1e" stroke-width="4" stroke-linecap="round"/>`
      : m === 'calm'
        ? `<path d="M-28,${hy} q10,8 20,0 M8,${hy} q10,8 20,0" stroke="#2a1c10" stroke-width="4.5" fill="none" stroke-linecap="round"/>
           <circle cx="-28" cy="${hy + 20}" r="8" fill="#f28b82" opacity=".5"/><circle cx="28" cy="${hy + 20}" r="8" fill="#f28b82" opacity=".5"/>
           <path d="M-12,${hy + 32} q12,10 24,0" stroke="#7a2e1e" stroke-width="4" fill="none" stroke-linecap="round"/>`
        : `<ellipse cx="-17" cy="${hy}" rx="6" ry="7" fill="#2a1c10"/><ellipse cx="17" cy="${hy}" rx="6" ry="7" fill="#2a1c10"/><circle cx="-15" cy="${hy - 2}" r="2" fill="#fff"/><circle cx="19" cy="${hy - 2}" r="2" fill="#fff"/>
           <circle cx="-30" cy="${hy + 20}" r="8" fill="#f28b82" opacity=".55"/><circle cx="30" cy="${hy + 20}" r="8" fill="#f28b82" opacity=".55"/>
           <path d="M-18,${hy + 26} q18,22 36,0z" fill="#7a1a1a"/><path d="M-14,${hy + 28} h28" stroke="#fff" stroke-width="4"/>`;
    const head = `${noodleHair(0, hy)}
      <circle cx="0" cy="${hy}" r="48" fill="${skin}"/><circle cx="-46" cy="${hy + 4}" r="10" fill="${skin}"/><circle cx="46" cy="${hy + 4}" r="10" fill="${skin}"/>
      <path d="M-40,${hy - 18} C-36,${hy - 46} 36,${hy - 46} 40,${hy - 18} C30,${hy - 30} 16,${hy - 28} 8,${hy - 36} C0,${hy - 26} -16,${hy - 30} -24,${hy - 36} C-30,${hy - 26} -36,${hy - 26} -40,${hy - 18}Z" fill="#ffe48a"/>
      <path d="M-24,${hy - 36} q4,10 -4,16 M8,${hy - 36} q6,10 -2,18" stroke="#d8a830" stroke-width="3" fill="none"/>
      <ellipse cx="0" cy="${hy + 14}" rx="10" ry="8" fill="#e8a888"/>
      ${face}
      ${laurel(0, hy - 30, 52)}`;
    const toga = (top, bot) => `
      <path d="M-70,${top + 10} C-140,${top + 60} -140,${bot - 40} -88,${bot} L88,${bot} C140,${bot - 40} 140,${top + 60} 70,${top + 10} Q0,${top - 14} -70,${top + 10}Z" fill="url(#g3Toga)"/>
      <path d="M-60,${top + 20} C-20,${top + 60} 40,${top + 120} 80,${bot - 30}" stroke="#d8d0c0" stroke-width="5" fill="none"/>
      <path d="M-40,${top + 60} C-10,${top + 90} 30,${top + 140} 50,${bot - 4} M-70,${top + 100} C-50,${top + 120} -30,${bot - 30} -20,${bot - 2}" stroke="#ddd5c4" stroke-width="4" fill="none"/>
      <path d="M-74,${top + 14} C-30,${top + 50} 50,${top + 110} 112,${bot - 40} L104,${bot - 18} C50,${top + 130} -40,${top + 70} -92,${top + 38}Z" fill="#7a3a9a"/>
      <path d="M-74,${top + 14} C-30,${top + 50} 50,${top + 110} 112,${bot - 40}" stroke="url(#gGold)" stroke-width="4" fill="none"/>
      <path d="M-88,${bot} L88,${bot}" stroke="#7a3a9a" stroke-width="10" stroke-linecap="round"/>`;
    if (sit) {
      return `
      <ellipse cx="0" cy="0" rx="130" ry="15" fill="#000" opacity=".22"/>
      <path d="M-140,-4 V-150 Q-150,-330 0,-350 Q150,-330 140,-150 V-4Z" fill="#c8941a"/>
      <path d="M-124,-140 Q-130,-310 0,-330 Q130,-310 124,-140Z" fill="#7a3a9a"/><path d="M-96,-150 Q-100,-300 -20,-322 Q-60,-290 -70,-150Z" fill="#fff" opacity=".12"/>
      <circle cx="0" cy="-352" r="12" fill="url(#gGold)"/><circle cx="-140" cy="-160" r="10" fill="url(#gGold)"/><circle cx="140" cy="-160" r="10" fill="url(#gGold)"/>
      <rect x="-50" y="-70" width="26" height="62" rx="10" fill="${skin}"/><rect x="24" y="-70" width="26" height="62" rx="10" fill="${skin}"/>
      ${[-54, -36, -20].map(y => `<path d="M-50,${y} h26 M24,${y} h26" stroke="#a8743a" stroke-width="4"/>`).join('')}
      <path d="M-58,-12 h38 v6 q0,6 -6,6 h-30 q-6,0 -4,-6z M20,-12 h38 q6,4 6,8 q0,4 -4,4 h-40z" fill="#a8743a"/>
      <rect x="-156" y="-150" width="312" height="56" rx="16" fill="#e2b83a"/><rect x="-156" y="-150" width="312" height="16" rx="8" fill="#fff" opacity=".25"/>
      ${toga(-250, -84)}
      <path d="M-84,-228 C-128,-200 -134,-164 -126,-150" stroke="url(#g3Toga)" stroke-width="28" fill="none" stroke-linecap="round"/><circle cx="-124" cy="-146" r="14" fill="${skin}"/>
      <path d="M84,-228 C128,-200 134,-164 126,-150" stroke="#eee6d8" stroke-width="28" fill="none" stroke-linecap="round"/><circle cx="124" cy="-146" r="14" fill="${skin}"/>
      ${head}`;
    }
    const arms = m === 'happy'
      ? `<path d="M-80,-244 C-126,-256 -156,-290 -166,-320" stroke="url(#g3Toga)" stroke-width="28" fill="none" stroke-linecap="round"/><circle cx="-168" cy="-326" r="15" fill="${skin}"/>
         <path d="M80,-244 C126,-256 156,-290 166,-320" stroke="#eee6d8" stroke-width="28" fill="none" stroke-linecap="round"/><circle cx="168" cy="-326" r="15" fill="${skin}"/>`
      : `<path d="M-86,-240 C-120,-200 -80,-166 -26,-164" stroke="url(#g3Toga)" stroke-width="28" fill="none" stroke-linecap="round"/>
         <path d="M86,-240 C120,-200 80,-166 26,-164" stroke="#eee6d8" stroke-width="28" fill="none" stroke-linecap="round"/>
         <ellipse cx="-12" cy="-166" rx="20" ry="15" fill="${skin}"/><ellipse cx="12" cy="-162" rx="20" ry="15" fill="${skin}"/>`;
    return `
    <ellipse cx="0" cy="0" rx="110" ry="14" fill="#000" opacity=".22"/>
    <rect x="-46" y="-74" width="28" height="68" rx="11" fill="${skin}"/><rect x="18" y="-74" width="28" height="68" rx="11" fill="${skin}"/>
    ${[-56, -38, -20].map(y => `<path d="M-46,${y} l28,-6 M18,${y} l28,-6" stroke="#a8743a" stroke-width="4"/>`).join('')}
    <path d="M-56,-12 h40 v6 q0,6 -6,6 h-32 q-6,0 -4,-6z M16,-12 h40 q6,4 6,8 q0,4 -4,4 h-42z" fill="#a8743a"/>
    ${toga(-262, -60)}
    ${arms}
    ${head}
    ${m === 'happy' ? [[-130, -372], [130, -370], [-196, -250]].map(([x, y]) => sparkle(x, y, 11, '#ffd23f')).join('') : ''}`;
  };

  /* ---------- Der Babadook (traurig, weich, gar nicht gruselig) ---------- */
  F.babadook = (o = {}) => {
    const m = o.mood || 'yawn';
    const body = 'M-132,-60 C-178,-130 -186,-290 -164,-364 Q-156,-404 -116,-396 C-60,-386 60,-386 118,-396 Q158,-404 166,-364 C188,-290 180,-130 134,-60 Z';
    const armL = m === 'surprised' ? [[-120, -250], [-170, -270], [-196, -300], [-190, -340]]
      : m === 'grumpy' ? [[-120, -240], [-160, -200], [-110, -150], [-30, -170]]
        : m === 'melting' ? [[-120, -250], [-168, -230], [-184, -190], [-176, -150]]
          : [[-150, -270], [-196, -220], [-190, -150], [-168, -100]];
    const armR = armL.map(([x, y]) => [-x, y]);
    if (m === 'grumpy') { armR[0] = [120, -240]; armR[1] = [160, -196]; armR[2] = [110, -136]; armR[3] = [30, -150]; }
    const arm = P => { const t = taper(P, 46, 34, 20), e = P[3]; return `<path d="${t.d}" fill="url(#g3FogArm)"/><circle cx="${e[0]}" cy="${e[1]}" r="24" fill="#cfcade"/><circle cx="${e[0] - 6}" cy="${e[1] - 8}" r="8" fill="#fff" opacity=".35"/>`; };
    const ey = -286;
    let eyes, mouth, brows = '', extra = '';
    const lidEye = (x, k = 1) => `<ellipse cx="${x}" cy="${ey}" rx="20" ry="16" fill="#fbfaff"/><circle cx="${x + 2}" cy="${ey + 5}" r="9" fill="#4a3e62"/><circle cx="${x - 1}" cy="${ey + 2}" r="3" fill="#fff"/>
      <path d="M${x - 22},${ey + 1} C${x - 20},${ey - 22} ${x + 20},${ey - 22} ${x + 22},${ey + 1}Z" fill="#c2bcd4"/><path d="M${x - 22},${ey + 1} Q${x},${ey + 5} ${x + 22},${ey + 1}" stroke="#6a5e86" stroke-width="3.5" fill="none" stroke-linecap="round"/>
      <path d="M${x - 16},${ey + 24} q16,8 32,0" stroke="#9a92b4" stroke-width="3" fill="none" stroke-linecap="round"/>`;
    if (m === 'yawn') {
      eyes = lidEye(-48) + lidEye(48);
      brows = `<path d="M-66,-322 q16,-10 30,-4 M36,-326 q16,-6 30,4" stroke="#8a82a6" stroke-width="5" fill="none" stroke-linecap="round"/>`;
      mouth = `<ellipse cx="0" cy="-204" rx="34" ry="44" fill="#6a5a84"/><ellipse cx="0" cy="-184" rx="20" ry="14" fill="#f0a8c0"/><ellipse cx="-10" cy="-226" rx="8" ry="5" fill="#fff" opacity=".2"/>`;
      const puff = (x, y, k) => `<g transform="translate(${x},${y}) scale(${k})"><path d="M-26,8 a12,12 0 0 1 4,-20 a15,15 0 0 1 26,-6 a13,13 0 0 1 20,12 a10,10 0 0 1 -4,16Z" fill="#a49ebc" stroke="#857f9e" stroke-width="2.5"/><circle cx="-6" cy="-10" r="5" fill="#e4e0f0"/></g>`;
      extra = puff(56, -170, .6) + puff(112, -164, .8) + puff(168, -184, .95) + puff(186, -236, .7);
    } else if (m === 'grumpy') {
      eyes = lidEye(-48) + lidEye(48);
      brows = `<path d="M-68,-316 q18,4 32,10 M36,-306 q14,-6 32,-10" stroke="#7a729a" stroke-width="6" fill="none" stroke-linecap="round"/>`;
      mouth = `<path d="M-22,-196 q22,-16 44,0" stroke="#6a5a84" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M-90,-232 q-6,-10 0,-18" stroke="#b0a8c6" stroke-width="3" fill="none"/>`;
      extra = H.cloud(-130, -380, .18, '#d8d4e6', .8);
    } else if (m === 'surprised') {
      eyes = [-46, 46].map(x => `<ellipse cx="${x}" cy="${ey}" rx="22" ry="25" fill="#fbfaff"/><circle cx="${x}" cy="${ey + 2}" r="11" fill="#4a3e62"/><circle cx="${x - 4}" cy="${ey - 3}" r="4" fill="#fff"/>`).join('');
      brows = `<path d="M-66,-330 q20,-14 40,-4 M26,-334 q20,-10 40,4" stroke="#8a82a6" stroke-width="5" fill="none" stroke-linecap="round"/>`;
      mouth = `<ellipse cx="0" cy="-206" rx="14" ry="17" fill="#6a5a84"/><ellipse cx="0" cy="-198" rx="8" ry="5" fill="#f0a8c0"/>`;
      extra = `<path d="M-160,-380 l-14,-14 M-140,-396 l-4,-18 M160,-380 l14,-14 M140,-396 l4,-18" stroke="#a8a0c4" stroke-width="5" stroke-linecap="round"/>`;
    } else {
      eyes = `<path d="M-66,${ey} q18,12 36,0 M30,${ey} q18,12 36,0" stroke="#6a5e86" stroke-width="5" fill="none" stroke-linecap="round"/>`;
      mouth = `<path d="M-20,-208 q20,18 40,0" stroke="#6a5a84" stroke-width="5" fill="none" stroke-linecap="round"/>`;
      extra = `<ellipse cx="0" cy="-150" rx="120" ry="130" fill="url(#g3Warm)"/>
        ${[[-120, -396, 24, .7], [-150, -420, 16, .5], [-130, -440, 10, .35], [110, -398, 22, .7], [140, -422, 14, .5], [124, -442, 9, .35], [-10, -410, 18, .6], [12, -434, 11, .4]].map(([x, y, r, op]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#ece8f4" opacity="${op}"/>`).join('')}
        ${[[-150, -200, 12], [150, -250, 14], [-100, -370, 10], [110, -380, 11], [0, -440, 9], [-180, -120, 8], [180, -140, 9], [60, -100, 8], [-60, -96, 7]].map(([x, y, r]) => sparkle(x, y, r, '#ffd86a')).join('')}`;
    }
    const puffs = [[-150, -46, 40], [-96, -30, 44], [-36, -22, 46], [30, -22, 46], [92, -30, 44], [148, -46, 40]];
    return `<g${m === 'melting' ? ' opacity=".82"' : ''}>
    <ellipse cx="0" cy="-2" rx="180" ry="14" fill="#000" opacity=".1"/>
    ${puffs.map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#bcb6cf"/>`).join('')}
    <path d="${body}" fill="url(#g3Fog)"/>
    ${m === 'grumpy' ? '' : arm(armL) + arm(armR)}
    ${puffs.map(([x, y, r]) => `<circle cx="${x}" cy="${y - 8}" r="${r * .8}" fill="#c8c2da" opacity=".9"/>`).join('')}
    ${m === 'melting' ? '' : `<path d="M-6,-382 C-18,-404 4,-418 16,-404 C22,-396 16,-388 8,-390" stroke="#c8c2da" stroke-width="11" fill="none" stroke-linecap="round"/>`}
    <path d="M-120,-340 C-110,-370 -60,-376 -10,-376" stroke="#fff" stroke-width="12" fill="none" opacity=".45" stroke-linecap="round"/>
    <circle cx="-82" cy="-238" r="16" fill="#f2b6cf" opacity=".55"/><circle cx="82" cy="-238" r="16" fill="#f2b6cf" opacity=".55"/>
    ${brows}${eyes}${mouth}
    ${m === 'grumpy' ? arm(armL) + arm(armR) : ''}
    ${extra}</g>`;
  };

  /* ---------- Bodo ---------- */
  F.bodo = (o = {}) => {
    const happy = o.mood === 'happy', skin = '#f6c9a6';
    const arms = happy
      ? `<path d="M-30,-160 Q-56,-190 -60,-232" stroke="url(#g3Sweater)" stroke-width="20" fill="none" stroke-linecap="round"/><circle cx="-61" cy="-240" r="10" fill="${skin}"/>
         <path d="M30,-160 Q56,-190 60,-232" stroke="url(#g3Sweater)" stroke-width="20" fill="none" stroke-linecap="round"/><circle cx="61" cy="-240" r="10" fill="${skin}"/>`
      : '';
    const backArms = happy ? '' : `<path d="M-30,-160 Q-46,-130 -22,-104" stroke="#5a6e92" stroke-width="20" fill="none" stroke-linecap="round"/><path d="M30,-160 Q46,-130 22,-104" stroke="#5a6e92" stroke-width="20" fill="none" stroke-linecap="round"/>`;
    const hy = -214;
    return `
    <ellipse cx="0" cy="0" rx="50" ry="9" fill="#000" opacity=".2"/>
    ${backArms}
    <rect x="-24" y="-90" width="20" height="80" rx="8" fill="#6a5240"/><rect x="${happy ? 4 : 2}" y="-90" width="20" height="80" rx="8" fill="#5a4434" ${happy ? '' : 'transform="rotate(-6 12 -10)"'}/>
    <path d="M-32,-16 q0,-8 10,-8 h18 v16 h-24 q-6,0 -4,-8z" fill="#e2433b"/><path d="M${happy ? 4 : 0},-24 h18 q12,0 12,10 q0,6 -6,6 h-24z" fill="#e2433b"/>
    <path d="M-32,-6 h28 M0,-6 h30" stroke="#fff" stroke-width="3"/>
    <path d="M-34,-172 Q-44,-130 -38,-84 Q0,-76 38,-84 Q44,-130 34,-172 Q0,-182 -34,-172Z" fill="url(#g3Sweater)"/>
    <path d="M-38,-92 Q0,-84 38,-92" stroke="#4a5a7a" stroke-width="6" fill="none"/>
    <path d="M-34,-172 Q-44,-130 -38,-84 Q-30,-82 -26,-82 Q-32,-130 -22,-176Z" fill="#fff" opacity=".15"/>
    <path d="M-10,-140 l4,8 9,1 -7,6 2,9 -8,-4 -8,4 2,-9 -7,-6 9,-1z" fill="#ffd23f" transform="translate(16,0) scale(.9)"/>
    ${arms}
    <path d="M-16,-174 Q0,-164 16,-174" stroke="#4a5a7a" stroke-width="6" fill="none" stroke-linecap="round"/>
    <circle cx="-36" cy="${hy + 4}" r="8" fill="${skin}"/><circle cx="36" cy="${hy + 4}" r="8" fill="${skin}"/>
    <ellipse cx="0" cy="${hy}" rx="36" ry="38" fill="${skin}"/>
    <path d="M-38,${hy - 6} C-44,${hy - 40} -20,${hy - 56} 4,${hy - 52} C26,${hy - 54} 44,${hy - 36} 38,${hy - 6} C34,${hy - 22} 26,${hy - 28} 18,${hy - 26} L22,${hy - 38} L8,${hy - 28} L4,${hy - 42} L-6,${hy - 28} L-14,${hy - 40} L-18,${hy - 26} C-28,${hy - 26} -34,${hy - 20} -38,${hy - 6}Z" fill="#8a6a3a"/>
    <path d="M-10,${hy - 52} l-6,-14 l12,8 M8,${hy - 52} l4,-16 l6,14 M24,${hy - 46} l12,-10 l-2,14" fill="#8a6a3a" stroke="#8a6a3a" stroke-width="4" stroke-linejoin="round"/>
    ${happy
      ? `<path d="M-20,${hy} q8,-9 16,0 M4,${hy} q8,-9 16,0" stroke="#2a1c10" stroke-width="4" fill="none" stroke-linecap="round"/>
         <path d="M-14,${hy + 16} q14,18 28,0z" fill="#8a2a1a"/><path d="M-10,${hy + 18} h20" stroke="#fff" stroke-width="3"/>`
      : `<ellipse cx="-12" cy="${hy + 3}" rx="4.5" ry="5.5" fill="#2a1c10"/><ellipse cx="12" cy="${hy + 3}" rx="4.5" ry="5.5" fill="#2a1c10"/>
         <circle cx="-11" cy="${hy + 1}" r="1.6" fill="#fff"/><circle cx="13" cy="${hy + 1}" r="1.6" fill="#fff"/>
         <path d="M-20,${hy - 10} q8,-3 14,0 M6,${hy - 10} q8,-3 14,0" stroke="#6a4a2a" stroke-width="2.5" fill="none" stroke-linecap="round"/>
         <path d="M-6,${hy + 20} q6,4 12,0" stroke="#7a2e1e" stroke-width="3" fill="none" stroke-linecap="round"/>`}
    <circle cx="-22" cy="${hy + 14}" r="7" fill="#f28b82" opacity="${happy ? .55 : .8}"/><circle cx="22" cy="${hy + 14}" r="7" fill="#f28b82" opacity="${happy ? .55 : .8}"/>
    <ellipse cx="0" cy="${hy + 9}" rx="4" ry="3" fill="#e8a888"/>
    ${happy ? [[-90, -270], [90, -276], [0, -300]].map(([x, y]) => sparkle(x, y, 10, '#ffd23f')).join('') : ''}`;
  };

  /* ---------- Kicher-Elster ---------- */
  F.elster = () => `
    <path d="M18,-58 C40,-56 64,-48 80,-34 C70,-30 58,-34 52,-38 C60,-30 64,-24 62,-18 C46,-26 30,-38 14,-48Z" fill="url(#g3Magpie)"/>
    <path d="M-6,-70 C10,-100 30,-116 60,-118 C52,-104 46,-94 40,-84 C30,-74 14,-66 -4,-62Z" fill="url(#g3Magpie)"/>
    <path d="M14,-84 C24,-98 36,-106 50,-110 C44,-98 38,-90 30,-84Z" fill="#fff" opacity=".9"/>
    <ellipse cx="0" cy="-56" rx="30" ry="18" fill="#1e2232"/>
    <path d="M-20,-50 C-10,-38 14,-38 26,-48 C18,-56 -10,-58 -20,-50Z" fill="#fbfaf6"/>
    <path d="M-10,-66 C-30,-104 -60,-110 -70,-96 C-56,-94 -44,-84 -36,-70Z" fill="#2a3a6a"/>
    <path d="M-30,-78 C-44,-92 -56,-96 -64,-94 C-52,-90 -42,-80 -36,-72Z" fill="#fff" opacity=".85"/>
    <circle cx="-30" cy="-68" r="16" fill="#1e2232"/>
    <path d="M-44,-68 L-62,-62 L-44,-60Z" fill="#3a3a44"/>
    <circle cx="-64" cy="-58" r="12" fill="url(#gGold)" stroke="#a86a0a" stroke-width="2"/><circle cx="-64" cy="-58" r="8" fill="none" stroke="#a86a0a" stroke-width="1.5" opacity=".7"/>${star5(-64, -58, 5, '#c88a12')}
    ${sparkle(-78, -76, 6, '#fff6b0')}
    <circle cx="-34" cy="-72" r="5" fill="#fff"/><circle cx="-35" cy="-72" r="2.8" fill="#1a1a1a"/><circle cx="-36" cy="-73" r="1" fill="#fff"/>
    <path d="M-43,-79 q6,-4 12,1" stroke="#4a5a8a" stroke-width="2.5" fill="none" stroke-linecap="round"/>
    <path d="M-6,-40 l-4,10 M4,-40 l2,10" stroke="#3a3a44" stroke-width="3" stroke-linecap="round"/>`;

  /* ---------- Annis Schiff ---------- */
  F.ship = (o = {}) => {
    const fl = o.flag || '#e2433b';
    const sail = (x, top, w, h, stripe = true) => `<path d="M${x - w / 2},${top} Q${x},${top + 10} ${x + w / 2},${top} Q${x + w / 2 + 16},${top + h / 2} ${x + w / 2},${top + h} Q${x},${top + h + 14} ${x - w / 2},${top + h} Q${x - w / 2 + 18},${top + h / 2} ${x - w / 2},${top}Z" fill="url(#g3Sail)" stroke="#c8bca0" stroke-width="2"/>
      ${stripe ? `<path d="M${x - w / 2 + 6},${top + h * .45} Q${x},${top + h * .45 + 12} ${x + w / 2 + 8},${top + h * .45}" stroke="#2ab0a4" stroke-width="12" fill="none" opacity=".85"/>` : ''}`;
    return `
    <path d="M-250,-96 L-250,-120 L-300,-118" stroke="#6b3f20" stroke-width="6" fill="none"/>
    <path d="M-298,-118 L-6,-390 M-298,-118 L150,-330" stroke="#5a3a22" stroke-width="2" opacity=".7"/>
    <path d="M-6,-104 V-410 M150,-104 V-340" stroke="url(#gWood)" stroke-width="12" stroke-linecap="round"/>
    <path d="M-6,-410 L-200,-110 M-6,-410 L210,-108 M150,-340 L262,-110" stroke="#5a3a22" stroke-width="2" opacity=".7"/>
    ${sail(-6, -330, 170, 100)}${sail(-6, -214, 200, 92)}${sail(150, -300, 120, 80, false)}${sail(150, -206, 140, 82)}
    <path d="M-220,-150 L-30,-150 L-30,-196Z" fill="url(#g3Sail)" stroke="#c8bca0" stroke-width="2" transform="translate(-12,0)"/>
    <path d="M-40,-378 h68 l-6,20 h-56z" fill="#8a5a30"/><path d="M-40,-378 h68" stroke="#5a3418" stroke-width="4"/>
    <path d="M-6,-410 L-6,-440" stroke="#6b3f20" stroke-width="4"/><path d="M-4,-440 q30,-8 52,4 q-14,8 0,18 q-26,-8 -52,-2z" fill="${fl}"/>
    <path d="M150,-340 L150,-364" stroke="#6b3f20" stroke-width="3"/><path d="M152,-364 l34,8 l-34,8z" fill="#2ab0a4"/>
    <path d="M-260,-104 C-262,-60 -230,-14 -170,0 L230,0 C260,-20 272,-70 268,-130 L210,-124 L200,-104Z" fill="url(#g3Hull)"/>
    <path d="M200,-104 L210,-150 L274,-156 L268,-130 L210,-124Z" fill="#8a5a30"/><path d="M206,-150 h70" stroke="#5a3418" stroke-width="5"/>
    <path d="M-264,-104 H200 M-264,-110 H200" stroke="#5a3418" stroke-width="5"/>
    <path d="M-258,-76 C-250,-50 -230,-40 -200,-38 L250,-38 C258,-50 262,-60 264,-76Z" fill="#2ab0a4"/><path d="M-252,-70 C-244,-56 -228,-50 -200,-48 L254,-48" stroke="#8ae0d8" stroke-width="3" fill="none"/>
    ${[-160, -90, -20, 50, 120, 190].map(x => `<circle cx="${x}" cy="-80" r="9" fill="#f4e8c8" stroke="url(#gGold)" stroke-width="4"/><circle cx="${x - 2}" cy="-82" r="3" fill="#fff"/>`).join('')}
    ${[-210, -150, -90, -30, 30, 90, 150, 210].map(x => `<path d="M${x},-104 v-14" stroke="#6b3f20" stroke-width="4"/>`).join('')}<path d="M-240,-118 H210" stroke="#6b3f20" stroke-width="4"/>
    <g transform="translate(-222,-48)"><circle cx="0" cy="-12" r="5" fill="none" stroke="#3a3a44" stroke-width="3"/><path d="M0,-7 V12 M-8,-2 h16 M-12,4 q12,14 24,0" stroke="#3a3a44" stroke-width="3.5" fill="none" stroke-linecap="round"/></g>
    <path d="M-200,-4 q20,-10 40,0 t40,0 t40,0 t40,0 t40,0 t40,0 t40,0 t40,0 t40,0 t40,0" stroke="#fff" stroke-width="5" fill="none" opacity=".75" stroke-linecap="round"/>
    <path d="M-270,-10 q-16,-6 -26,4 q14,2 26,-4z M262,-10 q14,-4 22,4 q-12,2 -22,-4z" fill="#fff" opacity=".8"/>`;
  };

  /* =====================================================================
     HINTERGRÜNDE
     ===================================================================== */
  /* ---------- Bausteine ---------- */
  const seaweed = (x, y, h, c = '#3f9a5a', sway = 24, w = 22) => {
    const t = taper([[x, y], [x + sway * 1.2, y - h * .33], [x - sway, y - h * .66], [x + sway * .6, y - h]], w, 6, 24);
    const t2 = taper([[x - 3, y], [x + sway * 1.2 - 4, y - h * .33], [x - sway - 3, y - h * .66], [x + sway * .6 - 2, y - h + 6]], w * .35, 2, 24);
    return `<path d="${t.d}" fill="${c}"/><path d="${t2.d}" fill="${shade(c, .35)}" opacity=".6"/>`;
  };
  const coral = (x, y, s = 1, c = '#ff7a8a') => {
    const d = 'M0,0 C-4,-40 -30,-60 -40,-110 M-2,-40 C10,-70 30,-80 36,-130 M-20,-70 C-40,-90 -60,-90 -70,-122 M20,-90 C40,-100 56,-96 64,-122 M-30,-88 C-28,-120 -16,-140 -10,-162 M30,-110 C24,-130 14,-140 10,-160';
    const tips = [[-40, -110], [36, -130], [-70, -122], [64, -122], [-10, -162], [10, -160]];
    return `<g transform="translate(${x},${y}) scale(${s})"><path d="${d}" stroke="${shade(c, -.25)}" stroke-width="18" stroke-linecap="round" fill="none"/>
      <path d="${d}" stroke="${c}" stroke-width="13" stroke-linecap="round" fill="none"/><path d="${d}" stroke="${shade(c, .4)}" stroke-width="4" stroke-linecap="round" fill="none" opacity=".6" transform="translate(-3,-2)"/>
      ${tips.map(([tx, ty]) => `<circle cx="${tx}" cy="${ty}" r="9" fill="${shade(c, .2)}"/>`).join('')}</g>`;
  };
  const fanCoral = (x, y, s = 1, c = '#b07ad8') => `<g transform="translate(${x},${y}) scale(${s})">
    <path d="M0,0 C-10,-20 -70,-60 -76,-120 C-60,-160 60,-160 76,-120 C70,-60 10,-20 0,0Z" fill="${c}" opacity=".85"/>
    ${[-60, -36, -12, 12, 36, 60].map(dx => `<path d="M0,0 Q${dx * .4},-60 ${dx},-130" stroke="${shade(c, -.3)}" stroke-width="3" fill="none"/>`).join('')}
    ${[-50, -90, -120].map(dy => `<path d="M${dy * .55},${dy} Q0,${dy - 16} ${-dy * .55},${dy}" stroke="${shade(c, -.3)}" stroke-width="2" fill="none" opacity=".7"/>`).join('')}
    <path d="M0,0 v8" stroke="${shade(c, -.4)}" stroke-width="8"/></g>`;
  const brain = (x, y, r, c = '#f2a65a') => `<g transform="translate(${x},${y})"><path d="M${-r},0 a${r},${r * .8} 0 0 1 ${r * 2},0z" fill="${c}"/>
    <path d="M${-r * .7},-${r * .2} q${r * .3},-${r * .4} ${r * .6},-${r * .1} t${r * .6},-${r * .2} M${-r * .5},-${r * .5} q${r * .4},-${r * .2} ${r * .7},0 t${r * .4},0" stroke="${shade(c, -.25)}" stroke-width="3" fill="none"/></g>`;
  const shellOpen = (x, y, s = 1) => `<g transform="translate(${x},${y}) scale(${s})">
    <circle cx="0" cy="-14" r="46" fill="url(#gGlow)" opacity=".8"/>
    <path d="M-40,-6 C-48,-48 -20,-74 0,-74 C20,-74 48,-48 40,-6Z" fill="#f7b0bc"/><path d="M-32,-8 C-38,-42 -16,-62 0,-62 C16,-62 38,-42 32,-8Z" fill="#fde4ea"/>
    ${[-28, -14, 0, 14, 28].map(dx => `<path d="M0,-6 L${dx},-${dx === 0 ? 66 : 60 - Math.abs(dx) * .4}" stroke="#f2a8b6" stroke-width="2.5"/>`).join('')}
    <path d="M-42,-4 C-40,20 40,20 42,-4Z" fill="url(#g2Shell)" stroke="#d87888" stroke-width="2.5"/>
    ${[-24, -8, 8, 24].map(dx => `<path d="M${dx},-2 Q${dx * .8},8 ${dx * .5},14" stroke="#d87888" stroke-width="2" fill="none"/>`).join('')}
    <circle cx="0" cy="-12" r="13" fill="#fbf6ff" stroke="#c8b8d8" stroke-width="2"/><circle cx="-4" cy="-16" r="4.5" fill="#fff"/></g>`;
  const fish = (x, y, s = 1, c = '#f7a823', flip = false) => `<g transform="translate(${x},${y}) scale(${flip ? -s : s},${s})">
    <path d="M18,0 L34,-12 V12Z" fill="${shade(c, -.15)}"/><ellipse cx="0" cy="0" rx="22" ry="13" fill="${c}"/><path d="M-2,-12 q8,-8 14,0" fill="${shade(c, -.15)}"/>
    <path d="M2,-11 q5,11 0,22" stroke="#fff" stroke-width="3" fill="none" opacity=".7"/><circle cx="-12" cy="-3" r="3.5" fill="#fff"/><circle cx="-12.5" cy="-3" r="2" fill="#1a1a1a"/></g>`;
  const bubbles = (pts) => pts.map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#e6f8ff" fill-opacity=".25" stroke="#e6f8ff" stroke-width="2" opacity=".8"/><circle cx="${x - r * .35}" cy="${y - r * .35}" r="${Math.max(1, r * .25)}" fill="#fff" opacity=".9"/>`).join('');
  const jelly = (x, y, s = 1, c = '#ff9ae0', glow = 'g3JellyP') => `<g transform="translate(${x},${y}) scale(${s})">
    <circle cx="0" cy="0" r="80" fill="url(#${glow})" opacity=".8"/>
    ${[-22, -8, 8, 22].map((dx, i) => `<path d="M${dx},6 q${i % 2 ? 10 : -10},20 0,40 t0,40" stroke="${c}" stroke-width="4" fill="none" opacity=".75" stroke-linecap="round"/>`).join('')}
    <path d="M-34,8 C-36,-30 36,-30 34,8 Q26,2 17,8 Q8,2 0,8 Q-8,2 -17,8 Q-26,2 -34,8Z" fill="${c}" opacity=".85"/>
    <path d="M-22,-4 C-20,-18 0,-22 10,-18" stroke="#fff" stroke-width="5" fill="none" opacity=".7" stroke-linecap="round"/>
    <circle cx="-8" cy="-4" r="3" fill="#5a2a5a" opacity=".6"/><circle cx="8" cy="-4" r="3" fill="#5a2a5a" opacity=".6"/><path d="M-4,2 q4,3 8,0" stroke="#5a2a5a" stroke-width="2" fill="none" opacity=".6"/></g>`;
  const snowPine = (x, y, s = 1) => `<g transform="translate(${x},${y}) scale(${s})">
    <rect x="-8" y="-30" width="16" height="32" fill="#5a3a22"/>
    <path d="M0,-210 L-66,-30 L66,-30Z" fill="#1f4a46"/><path d="M0,-210 L-66,-30 L0,-30Z" fill="#2c6058"/>
    <path d="M0,-210 L-48,-100 L48,-100Z" fill="#1f4a46"/><path d="M0,-210 L-48,-100 L0,-100Z" fill="#2c6058"/>
    <path d="M0,-210 L-22,-160 Q0,-150 22,-160Z M-48,-100 Q-24,-90 0,-104 Q24,-90 48,-100 L40,-118 Q20,-108 0,-120 Q-20,-108 -40,-118Z M-66,-30 Q-30,-20 0,-34 Q30,-20 66,-30 L56,-50 Q28,-40 0,-52 Q-28,-40 -56,-50Z" fill="#f4f8ff"/></g>`;
  const snowfall = (n, seed, w = 1200, h = 640) => { const r = rnd(seed); let s = ''; for (let i = 0; i < n; i++) s += `<circle cx="${(r() * w) | 0}" cy="${(r() * h) | 0}" r="${fx(1.5 + r() * 3.5)}" fill="#fff" opacity="${fx(.55 + r() * .45)}"/>`; return s; };
  const longhouse = (x, y, s = 1) => `<g transform="translate(${x},${y}) scale(${s})">
    <ellipse cx="0" cy="4" rx="190" ry="16" fill="#000" opacity=".12"/>
    <path d="M-160,0 V-90 H160 V0Z" fill="#8a5a30"/><path d="M60,0 V-90 H160 V0Z" fill="#000" opacity=".2"/>
    ${[-130, -90, -50, -10, 30, 70, 110, 150].map(px => `<path d="M${px},0 V-90" stroke="#5a3418" stroke-width="3" opacity=".6"/>`).join('')}
    <path d="M-190,-80 L-120,-200 H120 L190,-80Z" fill="#5a3a22"/><path d="M-190,-80 L-120,-200 H120 L190,-80Z" fill="none" stroke="#3a2412" stroke-width="5"/>
    ${[-170, -150, -130].map((yy, i) => `<path d="M${-180 + i * 22},${-80 - i * 40} H${180 - i * 22}" stroke="#3a2412" stroke-width="3" opacity=".6"/>`).join('')}
    <path d="M-176,-96 L-120,-196 H120 L176,-96 Q0,-112 -176,-96Z" fill="#f4f8ff" opacity=".95"/>
    <path d="M-120,-200 C-130,-226 -150,-236 -166,-226 C-150,-222 -142,-212 -140,-200Z M120,-200 C130,-226 150,-236 166,-226 C150,-222 142,-212 140,-200Z" fill="#c8402a"/>
    <circle cx="-158" cy="-226" r="3" fill="#ffd23f"/><circle cx="158" cy="-226" r="3" fill="#ffd23f"/>
    <path d="M-24,0 V-56 a24,24 0 0 1 48,0 V0Z" fill="#3a2412"/><path d="M-20,0 V-54 a20,20 0 0 1 40,0 V0Z" fill="#a26a3c"/><circle cx="12" cy="-28" r="3" fill="url(#gGold)"/>
    ${[-110, -70, 70, 110].map(px => `<rect x="${px - 11}" y="-66" width="22" height="20" rx="4" fill="#ffd56b"/><circle cx="${px}" cy="-56" r="24" fill="url(#gGlow)" opacity=".4"/>`).join('')}
    ${[[-150, -50, '#c4372b'], [150, -50, '#2f5fb3']].map(([px, py, c]) => `<circle cx="${px}" cy="${py}" r="16" fill="${c}" stroke="#d8dde4" stroke-width="3"/><circle cx="${px}" cy="${py}" r="5" fill="#d8dde4"/>`).join('')}
    <path d="M60,-210 q-20,-30 6,-56 q-14,26 16,48 q20,-30 0,-60" stroke="#dfe6f0" stroke-width="10" fill="none" opacity=".55" stroke-linecap="round"/></g>`;
  const column = (x, y, h, w = 40, c = 'url(#g3Marble)') => `<g transform="translate(${x},${y})">
    <rect x="${-w / 2 - 8}" y="-14" width="${w + 16}" height="14" rx="3" fill="#e8e2d6"/><rect x="${-w / 2 - 4}" y="-22" width="${w + 8}" height="10" rx="3" fill="#f2ede4"/>
    <rect x="${-w / 2}" y="${-h + 22}" width="${w}" height="${h - 44}" fill="${c}"/>
    ${[-.3, 0, .3].map(k => `<path d="M${fx(k * w)},${-h + 26} V-26" stroke="#d8d0c2" stroke-width="2.5"/>`).join('')}
    <rect x="${-w / 2 - 6}" y="${-h + 12}" width="${w + 12}" height="12" rx="3" fill="#f2ede4"/><path d="M${-w / 2 - 10},${-h + 12} q-4,-10 6,-12 H${w / 2 + 4} q10,2 6,12Z" fill="#fff"/>
    <circle cx="${-w / 2 - 4}" cy="${-h + 8}" r="5" fill="none" stroke="#d8d0c2" stroke-width="2"/><circle cx="${w / 2 + 4}" cy="${-h + 8}" r="5" fill="none" stroke="#d8d0c2" stroke-width="2"/></g>`;
  const cypress = (x, y, s = 1) => `<g transform="translate(${x},${y}) scale(${s})"><rect x="-4" y="-14" width="8" height="16" fill="#6b4a2a"/>
    <path d="M0,-170 C18,-130 22,-60 14,-10 H-14 C-22,-60 -18,-130 0,-170Z" fill="#3a6a3a"/><path d="M0,-170 C-18,-130 -22,-60 -14,-10 H-2 C-6,-60 -6,-130 0,-170Z" fill="#5a8a4a"/></g>`;
  const romHouse = (x, y, w, h, c = '#f2d8b0') => `<g transform="translate(${x},${y})"><rect x="0" y="${-h}" width="${w}" height="${h}" fill="${c}"/><rect x="${w * .65}" y="${-h}" width="${w * .35}" height="${h}" fill="#000" opacity=".08"/>
    <path d="M-10,${-h} L${w / 2},${-h - w * .28} L${w + 10},${-h}Z" fill="#c8603a"/><path d="M-10,${-h} H${w + 10}" stroke="#a84a2a" stroke-width="5"/>
    ${[.22, .58].map(k => `<rect x="${w * k}" y="${-h * .72}" width="${w * .2}" height="${h * .26}" rx="3" fill="#5a3a2a"/>`).join('')}</g>`;
  const cloudTower = (x, y, s = 1) => {
    // weicher, runder Wolkenturm – eher gemütlich als bedrohlich
    const body = 'M-96,0 C-104,-120 -92,-260 -70,-360 C-60,-410 60,-410 70,-360 C92,-260 104,-120 96,0Z';
    const edge = [[-100, -40, 34], [-102, -110, 30], [-98, -180, 28], [-90, -250, 26], [-80, -318, 24], [100, -40, 34], [102, -110, 30], [98, -180, 28], [90, -250, 26], [80, -318, 24]];
    const base = [[-140, -14, 40], [-80, 0, 46], [-10, 6, 44], [60, 2, 46], [130, -12, 40]];
    const cap = [[-58, -392, 34], [-16, -420, 40], [32, -414, 38], [66, -384, 30], [10, -446, 30]];
    const C = (pts, f = 'url(#g3Tower)') => pts.map(([cx, cy, r]) => `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${f}"/>`).join('');
    return `<ellipse cx="${x}" cy="${y + 8}" rx="${180 * s}" ry="${18 * s}" fill="#000" opacity=".1"/><g transform="translate(${x},${y}) scale(${s})">
      ${C(edge)}<path d="${body}" fill="url(#g3Tower)"/>
      <path d="M-60,-40 C-70,-150 -62,-270 -46,-352" stroke="#fff" stroke-width="14" fill="none" opacity=".3" stroke-linecap="round"/>
      ${[-300, -210, -120].map(cy => `<path d="M-94,${cy} Q0,${cy + 26} 94,${cy}" stroke="#9a94b0" stroke-width="5" fill="none" opacity=".5"/>`).join('')}
      ${C(cap)}<circle cx="-30" cy="-428" r="12" fill="#fff" opacity=".35"/>
      <path d="M10,-474 C-4,-504 26,-520 38,-502 C46,-492 36,-482 28,-488" stroke="#b8b2ca" stroke-width="10" fill="none" stroke-linecap="round"/>
      ${[[-34, -270], [30, -260], [0, -170], [-40, -100], [44, -110]].map(([wx, wy]) => `<circle cx="${wx}" cy="${wy}" r="26" fill="url(#gGlow)" opacity=".5"/><circle cx="${wx}" cy="${wy}" r="13" fill="#7a7494"/><circle cx="${wx}" cy="${wy}" r="10" fill="#f2e8c0"/><path d="M${wx - 10},${wy} h20 M${wx},${wy - 10} v20" stroke="#a8a2bc" stroke-width="2.5"/>`).join('')}
      <path d="M-34,0 V-46 a34,34 0 0 1 68,0 V0Z" fill="#7a7494"/><path d="M-27,0 V-44 a27,27 0 0 1 54,0 V0Z" fill="#c8b48e"/><circle cx="14" cy="-24" r="4" fill="#f2e8c0"/>
      ${C(base)}${C(base.map(([cx, cy, r]) => [cx + 6, cy - 14, r * .5]), '#e4e0ee')}</g>`;
  };
  const gull = (x, y, s = 1) => `<path d="M${x - 14 * s},${y} q${7 * s},${-8 * s} ${14 * s},0 q${7 * s},${-8 * s} ${14 * s},0" stroke="#4a5a6a" stroke-width="${3 * s}" fill="none" stroke-linecap="round"/>`;
  const starfish = (x, y, s = 1, c = '#f28a4a', rot = 0) => `<g transform="translate(${x},${y}) rotate(${rot}) scale(${s},${s * .55})">${star5(0, 0, 20, c)}${[0, 1, 2, 3, 4].map(i => { const a = -Math.PI / 2 + i * Math.PI * 2 / 5; return `<circle cx="${fx(Math.cos(a) * 10)}" cy="${fx(Math.sin(a) * 10)}" r="2" fill="#ffd8a8"/>`; }).join('')}</g>`;

  /* ---------- Strand ---------- */
  BG.strand = () => `
    <rect width="1200" height="675" fill="url(#g3Beach)"/>
    <circle cx="980" cy="120" r="140" fill="url(#gSun)"/>
    ${H.cloud(200, 100, 1)}${H.cloud(620, 70, .8)}${H.cloud(1080, 190, .65, '#fff6e8')}
    ${gull(420, 140, 1.2)}${gull(470, 170, .9)}${gull(760, 120, 1)}
    <path d="M0,300 H1200 V470 H0Z" fill="url(#g3Ocean)"/>
    <path d="M40,300 q40,-34 90,-30 q40,-20 80,6 q30,4 50,24Z" fill="#7aa8a0"/><path d="M60,300 q30,-24 70,-22 q30,-14 60,4 q24,4 40,18Z" fill="#8ab890"/>
    <g transform="translate(1080,330)"><path d="M-60,30 q20,-40 60,-36 q40,-4 60,36Z" fill="#8a8478"/><path d="M-12,-6 L-8,-100 H8 L12,-6Z" fill="#fff"/>
      <path d="M-11,-30 h22 l-1,-20 h-20z M-9,-70 h18 l-1,-16 h-16z" fill="#e2433b"/><rect x="-12" y="-112" width="24" height="14" rx="3" fill="#ffd56b"/><path d="M-14,-112 L0,-128 L14,-112Z" fill="#e2433b"/><circle cx="0" cy="-104" r="30" fill="url(#gGlow)" opacity=".6"/></g>
    ${[[120, 340], [300, 380], [520, 330], [700, 400], [900, 360], [1000, 420], [200, 440], [620, 450], [420, 420], [820, 440]].map(([x, y]) => `<path d="M${x},${y} q16,-8 32,0 t32,0" stroke="#e6f6ff" stroke-width="4" fill="none" opacity=".75" stroke-linecap="round"/>`).join('')}
    ${[[860, 320], [930, 345], [1010, 312], [780, 350]].map(([x, y]) => sparkle(x, y, 7, '#fff', .9)).join('')}
    <path d="M0,452 C200,466 400,444 600,458 S1000,452 1200,440 V675 H0Z" fill="#d8c08a"/>
    <path d="M0,470 C200,484 400,462 600,476 S1000,470 1200,458 V675 H0Z" fill="url(#g3Sand)"/>
    <path d="M0,452 C200,466 400,444 600,458 S1000,452 1200,440" stroke="#fff" stroke-width="9" fill="none" opacity=".85" stroke-linecap="round" stroke-dasharray="70 18"/>
    <path d="M0,446 C200,460 400,438 600,452 S1000,446 1200,434" stroke="#bfe8f4" stroke-width="5" fill="none" opacity=".8"/>
    <path d="M-20,675 V520 C30,470 120,480 170,540 C200,580 220,640 230,675Z" fill="#ecd49c"/><path d="M60,490 C120,490 160,520 180,560 L150,560 C130,530 100,510 60,500Z" fill="#fff" opacity=".3"/>
    <path d="M1220,675 V500 C1160,460 1080,470 1040,530 C1010,580 1000,640 990,675Z" fill="#e6cc92"/>
    ${H.grassTufts([[30, 520], [70, 500], [110, 506], [150, 530], [1060, 520], [1100, 494], [1150, 490], [1190, 500], [1030, 560]], '#8aa04a')}
    ${H.grassTufts([[50, 530], [130, 520], [1120, 510], [1170, 520]], '#6a8a3a')}
    ${starfish(250, 640, 1.1, '#f28a4a', 10)}${starfish(960, 655, .9, '#e8603a', -20)}
    ${[[330, 655, '#ffd0d8'], [880, 640, '#fff0c8'], [1130, 640, '#ffd8b8']].map(([x, y, c]) => `<path d="M${x - 10},${y} a10,10 0 0 1 20,0z" fill="${c}" stroke="${shade(c, -.25)}" stroke-width="2"/><path d="M${x},${y} l-6,-8 M${x},${y} v-10 M${x},${y} l6,-8" stroke="${shade(c, -.25)}" stroke-width="1.5"/>`).join('')}
    ${[[560, 660], [700, 648], [420, 630], [780, 668]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="7" ry="4" fill="#c8a870" opacity=".55"/>`).join('')}
    <g transform="translate(110,620)"><ellipse cx="0" cy="6" rx="36" ry="7" fill="#000" opacity=".15"/><path d="M-24,-40 L-18,4 H18 L24,-40Z" fill="#e2433b"/><ellipse cx="0" cy="-40" rx="24" ry="7" fill="#a82a24"/><path d="M-24,-40 q24,-34 48,0" stroke="#3a3a44" stroke-width="3" fill="none"/>
      <path d="M30,0 L60,-70" stroke="#ffd23f" stroke-width="6" stroke-linecap="round"/><path d="M22,6 l14,-14 l-6,24z" fill="#2f8ad6"/></g>`;

  /* ---------- Perlenmeer (unter Wasser) ---------- */
  BG.perlenmeer = () => `
    <rect width="1200" height="675" fill="url(#g3Under)"/>
    ${[[260, 80], [470, 110], [640, 70], [860, 120], [1030, 90]].map(([x, w], i) => `<path d="M${x - w / 2},0 L${x + w / 2},0 L${x + w * 1.6 - 60 * i},560 L${x - w * .4 - 60 * i},560Z" fill="url(#g3Ray)" opacity=".45"/>`).join('')}
    <path d="M0,420 C80,380 160,360 230,400 C300,330 380,350 420,410 L780,410 C820,340 920,320 980,390 C1040,350 1130,360 1200,400 V560 H0Z" fill="#2f86a8" opacity=".55"/>
    <path d="M0,470 C120,440 240,450 320,480 C420,440 520,450 600,480 C700,450 800,440 900,476 C1000,446 1100,450 1200,470 V560 H0Z" fill="#2a7898" opacity=".55"/>
    <g opacity=".6">${[[380, 230], [420, 250], [400, 270], [440, 228]].map(([x, y]) => fish(x, y, .45, '#bfe8f0', true)).join('')}${[[760, 300], [800, 286], [790, 320]].map(([x, y]) => fish(x, y, .4, '#d8f0f4')).join('')}</g>
    ${fish(230, 330, .9, '#f7a823')}${fish(980, 260, .8, '#ff7aa8', true)}${fish(1060, 380, .7, '#7ae0c0', true)}
    <path d="M0,570 C200,548 400,566 600,556 S1000,548 1200,562 V675 H0Z" fill="#e8d4a0"/>
    <path d="M0,590 C300,574 700,592 1200,580 V675 H0Z" fill="#f2e2b4"/>
    ${[[280, 620], [520, 650], [760, 612], [960, 660], [420, 600], [700, 668]].map(([x, y]) => `<path d="M${x - 40},${y} q20,-8 40,0 t40,0" stroke="#d8c088" stroke-width="3" fill="none" opacity=".8"/>`).join('')}
    ${seaweed(20, 650, 440, '#2f8a56', 26, 34)}${seaweed(52, 660, 360, '#4aa860', -22, 30)}${seaweed(96, 650, 280, '#3a9a5a', 18, 28)}${seaweed(140, 660, 200, '#5ab86a', -14, 24)}
    ${seaweed(1180, 650, 450, '#2f8a56', -24, 34)}${seaweed(1146, 660, 360, '#4aa860', 20, 30)}${seaweed(1104, 650, 270, '#3a9a5a', -18, 28)}${seaweed(1066, 664, 190, '#5ab86a', 14, 24)}
    ${coral(190, 610, 1, '#ff7a8a')}${fanCoral(120, 600, 1.1, '#b07ad8')}${coral(1040, 615, .95, '#ff9a4a')}${fanCoral(1110, 596, 1, '#ff6a8a')}
    ${brain(260, 630, 34, '#f2a65a')}${brain(980, 640, 30, '#c890e0')}
    ${shellOpen(70, 650, .9)}${shellOpen(1140, 652, .85)}${shellOpen(330, 650, .55)}${shellOpen(880, 656, .5)}
    ${starfish(560, 664, .8, '#f28a4a', 15)}
    ${bubbles([[150, 400, 10], [170, 350, 7], [160, 300, 5], [1000, 470, 9], [1015, 420, 6], [1005, 380, 4], [600, 200, 6], [620, 160, 4], [320, 120, 7], [880, 180, 8], [900, 140, 5]])}`;

  /* ---------- Leuchtgrotte ---------- */
  BG.grotte = () => `
    <rect width="1200" height="675" fill="url(#g3Cave)"/>
    <ellipse cx="600" cy="360" rx="300" ry="220" fill="#3aa0b8" opacity=".25"/><ellipse cx="600" cy="380" rx="180" ry="140" fill="#7ae0e8" opacity=".18"/>
    <path d="M0,0 H1200 V130 C1120,170 1080,120 1000,160 C920,200 860,140 780,170 C700,200 650,150 560,180 C470,210 400,150 320,180 C240,210 160,150 80,180 C40,190 20,170 0,180Z" fill="#081624"/>
    ${[[110, 170, 70], [270, 180, 100], [430, 175, 60], [690, 175, 90], [880, 165, 70], [1080, 160, 110]].map(([x, y, h]) => `<path d="M${x - 20},${y - 10} L${x},${y + h} L${x + 20},${y - 10}Z" fill="#0c1e30"/><path d="M${x},${y + h} L${x + 20},${y - 10} L${x + 6},${y - 10}Z" fill="#000" opacity=".3"/>`).join('')}
    <path d="M0,150 C90,210 70,330 110,430 C140,500 80,560 0,580Z" fill="#0c2032"/><path d="M1200,150 C1110,210 1130,330 1090,430 C1060,500 1120,560 1200,580Z" fill="#0a1c2c"/>
    ${jelly(250, 230, .9, '#ff9ae0')}${jelly(460, 120, .6, '#8af0ff', 'g3JellyC')}${jelly(780, 150, .75, '#ff9ae0')}${jelly(980, 260, .95, '#8af0ff', 'g3JellyC')}${jelly(640, 60, .45, '#d8a8ff')}${jelly(120, 400, .5, '#8af0ff', 'g3JellyC')}${jelly(1110, 430, .55, '#ff9ae0')}
    <path d="M0,560 C200,540 400,556 600,548 S1000,540 1200,556 V675 H0Z" fill="#244858"/>
    <path d="M0,590 C300,574 700,590 1200,578 V675 H0Z" fill="#2e5868"/>
    ${[[60, 600], [200, 640], [1000, 630], [1150, 600], [330, 660], [880, 664]].map(([x, y], i) => `<g transform="translate(${x},${y})">${[-12, 0, 12].map(dx => `<path d="M${dx},0 q${dx * .4},-20 ${dx * .8},-34" stroke="${i % 2 ? '#7af0e0' : '#ff9ae0'}" stroke-width="5" fill="none" stroke-linecap="round"/><circle cx="${dx * .8}" cy="-36" r="5" fill="${i % 2 ? '#c8fff4' : '#ffd8f2'}"/>`).join('')}<circle cx="0" cy="-24" r="30" fill="url(#${i % 2 ? 'g3JellyC' : 'g3JellyP'})" opacity=".6"/></g>`).join('')}
    ${seaweed(20, 600, 260, '#1f5a5a', 20, 20)}${seaweed(1180, 600, 240, '#1f5a5a', -18, 20)}
    ${bubbles([[560, 300, 6], [580, 260, 4], [700, 330, 7], [720, 280, 4], [340, 420, 5], [860, 420, 6]])}`;

  /* ---------- Eisfjord ---------- */
  BG.eisfjord = () => `
    <rect width="1200" height="675" fill="url(#g3Arctic)"/>
    ${H.stars(45, 1200, 260, 13)}
    <g filter="url(#soft)">
      <path d="M-50,170 C150,70 350,190 600,110 S1000,40 1250,130 L1250,190 C1000,100 820,190 600,170 S150,140 -50,230Z" fill="url(#g3Aur)" opacity=".9"/>
      <path d="M-50,90 C200,20 420,120 700,60 S1050,30 1250,70 L1250,110 C1050,70 900,120 700,110 S200,70 -50,140Z" fill="url(#g3Aur)" opacity=".55"/>
    </g>
    <circle cx="180" cy="90" r="32" fill="#fff8e0"/><circle cx="180" cy="90" r="70" fill="url(#gGlow)" opacity=".3"/>
    <path d="M220,420 L380,250 L460,320 L560,230 L680,330 L760,280 L900,420Z" fill="#9ab4d4"/>
    <path d="M380,250 L410,286 L388,280 L372,296 L356,278Z M560,230 L596,272 L572,264 L556,282 L540,262Z M760,280 L786,306 L766,302 L752,314Z" fill="#fff"/>
    <path d="M0,460 L0,200 L90,150 L180,250 L260,220 L360,360 L430,460Z" fill="#5a78a8"/>
    <path d="M90,150 L130,200 L104,190 L84,214 L62,180Z M260,220 L290,256 L270,250 L256,270 L240,250Z" fill="#fff"/><path d="M90,150 L180,250 L150,460 L60,460Z" fill="#fff" opacity=".12"/>
    <path d="M1200,460 L1200,190 L1110,140 L1040,210 L960,180 L860,330 L800,460Z" fill="#4e6c9c"/>
    <path d="M1110,140 L1146,184 L1120,176 L1104,196 L1084,170Z M960,180 L990,220 L968,212 L954,232 L938,212Z" fill="#fff"/>
    <path d="M300,430 C450,420 750,420 900,430 L920,480 H280Z" fill="url(#g3Fjord)"/>
    ${[[380, 446], [560, 440], [740, 450], [480, 462], [660, 466]].map(([x, y]) => `<path d="M${x},${y} h40" stroke="#bcd6f0" stroke-width="3" opacity=".7" stroke-linecap="round"/>`).join('')}
    <g transform="translate(520,442) scale(.42)"><path d="M-90,0 C-70,24 70,24 90,0Z" fill="#7a4a22"/><path d="M-90,0 C-104,-20 -112,-34 -104,-46 M90,0 C104,-20 112,-34 104,-46" stroke="#7a4a22" stroke-width="10" fill="none" stroke-linecap="round"/><path d="M0,0 V-90" stroke="#5a3418" stroke-width="7"/><path d="M-40,-84 h80 v56 h-80z" fill="#e2433b"/><path d="M-40,-62 h80 M-40,-46 h80" stroke="#fff" stroke-width="7"/></g>
    <path d="M760,520 C800,420 900,380 1000,390 C1100,400 1180,430 1220,470 V560 H760Z" fill="#e6eef8"/>
    ${longhouse(960, 410, .62)}
    <g transform="translate(860,424) scale(.32)"><path d="M-80,0 V-60 H80 V0Z" fill="#8a5a30"/><path d="M-100,-56 L0,-130 L100,-56Z" fill="#5a3a22"/><path d="M-90,-62 L0,-126 L90,-62 Q0,-76 -90,-62Z" fill="#fff"/><rect x="-12" y="-36" width="24" height="36" fill="#3a2412"/></g>
    <path d="M0,520 C200,500 400,522 600,510 S1000,500 1200,516 V675 H0Z" fill="url(#g3Snow)"/>
    <path d="M0,560 C300,546 700,566 1200,552 V675 H0Z" fill="#f4f8ff"/>
    ${[[300, 600], [720, 640], [520, 590], [900, 610]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="60" ry="6" fill="#bcd0e6" opacity=".6"/>`).join('')}
    ${snowPine(60, 600, 1.1)}${snowPine(150, 560, .8)}${snowPine(1140, 610, 1.15)}${snowPine(1060, 560, .7)}
    ${snowfall(110, 21)}`;

  /* ---------- Wikingerhalle (innen) ---------- */
  const vShield = (x, y, r, c1, c2) => `<g transform="translate(${x},${y})"><circle r="${r}" fill="${c1}" stroke="#8a94a2" stroke-width="5"/>
    <path d="M0,${-r} V${r} M${-r},0 H${r}" stroke="${c2}" stroke-width="${r * .34}"/><circle r="${r * .3}" fill="url(#g2Iron)" stroke="#55606e" stroke-width="2"/><circle cx="${-r * .1}" cy="${-r * .1}" r="${r * .1}" fill="#fff" opacity=".6"/></g>`;
  const longTable = (x, y, w, flip) => `<g transform="translate(${x},${y}) scale(${flip ? -1 : 1},1)">
    <rect x="0" y="-8" width="${w}" height="16" rx="5" fill="#7a4a22"/><rect x="0" y="-8" width="${w}" height="5" rx="3" fill="#a26a3c"/>
    <rect x="10" y="8" width="14" height="60" fill="#5a3418"/><rect x="${w - 24}" y="8" width="14" height="60" fill="#5a3418"/>
    <rect x="-10" y="40" width="${w + 20}" height="12" rx="4" fill="#6b3f20"/><rect x="0" y="52" width="10" height="20" fill="#4a2e18"/><rect x="${w - 10}" y="52" width="10" height="20" fill="#4a2e18"/>
    <ellipse cx="${w * .3}" cy="-12" rx="34" ry="9" fill="#d8cdb8"/><path d="M${w * .3 - 26},-14 q26,-30 52,0z" fill="#b8642a"/><path d="M${w * .3 + 20},-24 l14,-12" stroke="#f4ead2" stroke-width="5" stroke-linecap="round"/>
    <g transform="translate(${w * .7},-8)"><rect x="-10" y="-26" width="20" height="26" rx="3" fill="#a26a3c"/><path d="M10,-20 q10,0 10,8 q0,8 -10,8" stroke="#a26a3c" stroke-width="4" fill="none"/><path d="M-10,-26 q10,-8 20,0z" fill="#fffaf0"/></g>
    <circle cx="${w * .52}" cy="-14" r="8" fill="#e2433b"/><circle cx="${w * .56}" cy="-12" r="7" fill="#7ab84a"/><circle cx="${w * .12}" cy="-12" r="7" fill="#e8b84a"/></g>`;
  const vPillar = (x) => `<g transform="translate(${x},0)">
    <rect x="-34" y="60" width="68" height="560" fill="url(#gWood)"/><rect x="10" y="60" width="24" height="560" fill="#000" opacity=".18"/>
    ${[160, 300, 440].map(y => `<path d="M-34,${y} q34,-26 68,0 M-34,${y + 20} q34,-26 68,0" stroke="#4a2a12" stroke-width="5" fill="none"/><circle cx="0" cy="${y + 46}" r="9" fill="#c8402a"/>`).join('')}
    <path d="M-30,60 C-50,30 -40,0 -10,-6 C20,-10 40,10 36,40 C30,30 20,26 10,30" fill="#7a4a22"/><circle cx="-8" cy="16" r="5" fill="#ffd23f"/>
    <path d="M-44,606 h88 v14 h-88z" fill="#4a2a12"/></g>`;
  BG.halle = () => `
    <rect width="1200" height="675" fill="url(#g3Hall)"/>
    ${Array.from({ length: 25 }, (_, i) => `<path d="M${i * 50},120 V520" stroke="#2a160a" stroke-width="3" opacity=".45"/>`).join('')}
    <path d="M0,0 H1200 V120 L600,30Z" fill="#24140a"/><path d="M0,120 L600,30 L1200,120" stroke="#5a3418" stroke-width="22" fill="none"/>
    <path d="M0,60 L1200,60 M180,0 V110 M1020,0 V110" stroke="#3a2210" stroke-width="16"/>
    ${[[360, 180, '#c4372b', '#f0b429'], [480, 160, '#2f5fb3', '#f4f0e6'], [600, 150, '#2f8a46', '#f0b429'], [720, 160, '#f0b429', '#c4372b'], [840, 180, '#2f5fb3', '#f0b429']].map(([x, y, a, b]) => vShield(x, y, 40, a, b)).join('')}
    <path d="M280,70 V250 l26,-18 l26,18 V70Z" fill="#c4372b"/><path d="M294,120 q12,-14 24,0 q-12,14 -24,0z M294,170 q12,-14 24,0 q-12,14 -24,0z" stroke="#f0b429" stroke-width="4" fill="none"/>
    <path d="M868,70 V250 l26,-18 l26,18 V70Z" fill="#2f5fb3"/><path d="M882,120 q12,-14 24,0 q-12,14 -24,0z M882,170 q12,-14 24,0 q-12,14 -24,0z" stroke="#f4f0e6" stroke-width="4" fill="none"/>
    <path d="M0,500 H1200 V675 H0Z" fill="#8a5a34"/>
    ${Array.from({ length: 9 }, (_, i) => `<path d="M0,${510 + i * 20} H1200" stroke="#5a3418" stroke-width="2.5" opacity=".5"/>`).join('')}
    <path d="M0,500 H1200 V512 H0Z" fill="#000" opacity=".2"/>
    <g transform="translate(600,500)">
      <circle cx="0" cy="-40" r="150" fill="url(#gGlow)" opacity=".55"/>
      <ellipse cx="0" cy="0" rx="90" ry="20" fill="#6a6058"/>${[-70, -40, -10, 20, 50, 76].map((dx, i) => `<ellipse cx="${dx}" cy="${i % 2 ? 6 : -2}" rx="18" ry="11" fill="${i % 2 ? '#8a8078' : '#7a7068'}"/>`).join('')}
      <path d="M-50,-6 q10,-60 30,-80 q4,30 18,40 q10,-40 30,-60 q6,50 22,60 q10,-20 6,-40 q24,30 -6,80z" fill="#ff8a2a"/>
      <path d="M-24,-8 q8,-36 20,-50 q4,24 14,30 q8,-24 18,-34 q8,40 -6,54z" fill="#ffd56b"/></g>
    ${vPillar(170)}${vPillar(1030)}
    ${longTable(10, 566, 250, false)}${longTable(1190, 566, 250, true)}
    ${H.torch(120, 300)}${H.torch(1080, 300)}`;

  /* ---------- Rompolis (Marktplatz) ---------- */
  const temple = (x, y, s = 1) => `<g transform="translate(${x},${y}) scale(${s})">
    <path d="M-250,0 h500 v-16 h-480 v-16 h460 v-16 h-440Z" fill="#e8e2d6"/><rect x="-250" y="-16" width="500" height="16" fill="#e2dbcc"/><rect x="-240" y="-32" width="480" height="16" fill="#ece6da"/><rect x="-226" y="-48" width="452" height="16" fill="#f2ede4"/>
    <rect x="-210" y="-290" width="420" height="242" fill="#d8d0c0"/>
    ${[-180, -108, -36, 36, 108, 180].map(cx => column(cx, -48, 236, 38)).join('')}
    <rect x="-232" y="-318" width="464" height="34" fill="#f2ede4"/><rect x="-232" y="-296" width="464" height="8" fill="#d8d0c2"/>
    ${Array.from({ length: 14 }, (_, i) => `<rect x="${-222 + i * 32}" y="-314" width="14" height="16" fill="#e2dbcc"/>`).join('')}
    <path d="M-250,-318 L0,-410 L250,-318Z" fill="#fbf8f2"/><path d="M-210,-326 L0,-398 L210,-326Z" fill="#e8e2d6"/>
    <circle cx="0" cy="-352" r="20" fill="url(#gGold)"/><path d="M-60,-340 q30,-20 60,-12 q30,-8 60,12" stroke="#c8a050" stroke-width="5" fill="none"/>
    <path d="M0,-410 l-12,-20 l12,-10 l12,10z" fill="url(#gGold)"/><path d="M-250,-318 l-10,-24 l20,6z M250,-318 l10,-24 l-20,6z" fill="url(#gGold)"/></g>`;
  const fountain = (x, y, s = 1) => `<g transform="translate(${x},${y}) scale(${s})">
    <ellipse cx="0" cy="6" rx="110" ry="16" fill="#000" opacity=".15"/>
    <path d="M-100,0 V-40 H100 V0Z" fill="#e8e2d6"/><path d="M40,0 V-40 H100 V0Z" fill="#000" opacity=".08"/><ellipse cx="0" cy="-40" rx="100" ry="18" fill="#f2ede4"/><ellipse cx="0" cy="-40" rx="86" ry="12" fill="#6ac0e0"/>
    <path d="M-14,-40 V-110 H14 V-40Z" fill="#e8e2d6"/><ellipse cx="0" cy="-112" rx="44" ry="10" fill="#f2ede4"/><ellipse cx="0" cy="-112" rx="36" ry="6" fill="#7acbe8"/>
    <path d="M0,-118 V-150" stroke="#e8e2d6" stroke-width="10"/><circle cx="0" cy="-156" r="10" fill="#e8e2d6"/>
    <path d="M0,-160 C-20,-200 -60,-180 -70,-112 M0,-160 C20,-200 60,-180 70,-112 M-40,-114 C-60,-90 -70,-70 -76,-44 M40,-114 C60,-90 70,-70 76,-44" stroke="#bfe8f8" stroke-width="5" fill="none" opacity=".9" stroke-linecap="round"/>
    ${[[-70, -112], [70, -112], [-76, -44], [76, -44]].map(([dx, dy]) => `<circle cx="${dx}" cy="${dy}" r="5" fill="#e6f8ff"/>`).join('')}</g>`;
  BG.rompolis = () => `
    <rect width="1200" height="675" fill="url(#g3Roma)"/>
    <circle cx="1000" cy="110" r="110" fill="url(#gSun)"/>
    ${H.cloud(220, 90, .9)}${H.cloud(760, 70, .7)}
    <path d="M0,420 C200,370 400,390 600,370 S1000,360 1200,390 V560 H0Z" fill="#a8c08a"/>
    ${cypress(330, 410, .7)}${cypress(360, 418, .55)}${cypress(860, 405, .75)}${cypress(895, 414, .6)}
    ${romHouse(380, 440, 90, 80, '#f2d8b0')}${romHouse(730, 440, 100, 90, '#f4e2c4')}
    ${temple(600, 500, .78)}
    ${romHouse(-20, 520, 170, 220, '#f2d0a0')}${romHouse(1050, 520, 180, 230, '#f4dcb4')}
    <path d="M1040,330 h170 l-14,40 h-142z" fill="#e2433b"/><path d="M1068,330 l-6,40 M1100,330 l-2,40 M1132,330 l2,40 M1164,330 l6,40" stroke="#fff" stroke-width="12"/>
    <path d="M0,300 H260 V330 H0Z" fill="#f2ede4"/><path d="M940,300 H1200 V330 H940Z" fill="#f2ede4"/>
    ${[30, 110, 190].map(cx => column(cx, 560, 260, 36)).join('')}${[1010, 1090, 1170].map(cx => column(cx, 560, 260, 36)).join('')}
    <path d="M0,540 H1200 V675 H0Z" fill="#efe4cc"/>
    ${Array.from({ length: 5 }, (_, r) => Array.from({ length: 14 }, (_, c) => `<rect x="${c * 90 + (r % 2) * 45 - 30}" y="${548 + r * 26}" width="86" height="22" rx="3" fill="none" stroke="#d8c8a6" stroke-width="2"/>`).join('')).join('')}
    <path d="M0,540 H1200 V552 H0Z" fill="#000" opacity=".08"/>
    ${Array.from({ length: 40 }, (_, i) => `<rect x="${i * 30}" y="556" width="26" height="12" rx="2" fill="${['#c4372b', '#f0b429', '#2f5fb3', '#2f8a46'][i % 4]}" opacity=".85"/>`).join('')}
    <g transform="translate(600,628) scale(1,.32)">
      <circle r="110" fill="#f4ead2"/><circle r="110" fill="none" stroke="#2f5fb3" stroke-width="14"/><circle r="92" fill="none" stroke="#f0b429" stroke-width="10"/>
      ${Array.from({ length: 12 }, (_, i) => { const a = i / 12 * Math.PI * 2; return `<path d="M0,0 L${fx(Math.cos(a) * 80)},${fx(Math.sin(a) * 80)}" stroke="${i % 2 ? '#c4372b' : '#2f8a46'}" stroke-width="12"/>`; }).join('')}
      <circle r="30" fill="#f0b429"/><circle r="14" fill="#c4372b"/></g>
    ${fountain(140, 640, .8)}
    <g transform="translate(1110,640)"><ellipse cx="0" cy="4" rx="34" ry="7" fill="#000" opacity=".15"/><path d="M-20,0 C-36,-30 -30,-60 -14,-70 H14 C30,-60 36,-30 20,0Z" fill="#c8703a"/><path d="M-14,-70 h28 v-8 h-28z" fill="#a8542a"/><path d="M-28,-40 h56" stroke="#3a2a1e" stroke-width="5"/><path d="M-8,-78 q-20,-30 0,-50 q14,20 0,50 M8,-78 q24,-24 14,-48" stroke="#4f9a4a" stroke-width="6" fill="none"/></g>`;

  /* ---------- Rennbahn (Circus) ---------- */
  BG.rennbahn = () => {
    const r = rnd(7);
    const crowd = (y0, rows) => { let s = ''; for (let row = 0; row < rows; row++) for (let i = 0; i < 46; i++) { const x = i * 27 + (row % 2) * 13 + (r() * 6 | 0), y = y0 + row * 30; s += `<rect x="${x - 9}" y="${y}" width="18" height="16" rx="6" fill="${['#c4372b', '#2f5fb3', '#f0b429', '#2f8a46', '#8a4bb0', '#f4f0e6', '#e8803a'][(r() * 7) | 0]}"/><circle cx="${x}" cy="${y - 4}" r="7" fill="${['#f6c9a6', '#e8b48a', '#c88a5a', '#f4d4b8'][(r() * 4) | 0]}"/>`; } return s; };
    return `
    <rect width="1200" height="675" fill="url(#g3Roma)"/>
    ${H.cloud(160, 60, .7)}${H.cloud(1000, 50, .6)}
    <path d="M0,120 H1200 V430 H0Z" fill="#e2d6be"/>
    ${[0, 1, 2, 3, 4].map(i => `<path d="M0,${150 + i * 56} H1200" stroke="#c8b898" stroke-width="6"/>`).join('')}
    ${crowd(150, 9)}
    <rect x="0" y="120" width="1200" height="310" fill="#efe4cc" opacity=".38"/>
    <path d="M0,96 H1200 V130 H0Z" fill="#f2ede4"/>
    ${Array.from({ length: 12 }, (_, i) => `<path d="M${i * 100},96 h100 l-8,40 q-42,16 -84,0z" fill="${i % 2 ? '#c4372b' : '#f0b429'}"/>`).join('')}
    ${[60, 300, 900, 1140].map(x => `<path d="M${x},96 V20" stroke="#8a5a30" stroke-width="6"/><path d="M${x + 2},22 q30,-6 50,6 q-20,10 0,20 q-26,-8 -50,-4z" fill="${x < 600 ? '#2f5fb3' : '#8a4bb0'}"/>`).join('')}
    <g transform="translate(600,150)"><path d="M-130,0 h260 v120 h-260z" fill="#e8e2d6"/><path d="M-112,10 h224 v110 h-224z" fill="#5a2a7a"/>
      <path d="M-112,10 q28,30 56,0 q28,30 56,0 q28,30 56,0 q28,30 56,0" fill="#8a4bb0"/><path d="M-112,10 q28,30 56,0 q28,30 56,0 q28,30 56,0 q28,30 56,0" stroke="url(#gGold)" stroke-width="4" fill="none"/>
      ${[-120, 120].map(x => `<rect x="${x - 10}" y="0" width="20" height="120" fill="#f2ede4"/>`).join('')}<path d="M-150,0 L0,-50 L150,0Z" fill="#f2ede4"/><circle cx="0" cy="-20" r="12" fill="url(#gGold)"/>
      <path d="M-130,120 h260 v14 h-260z" fill="#c4372b"/>${[-90, -30, 30, 90].map(x => `<circle cx="${x}" cy="127" r="4" fill="#f0b429"/>`).join('')}</g>
    <path d="M0,420 H1200 V470 H0Z" fill="#c8b898"/>${Array.from({ length: 24 }, (_, i) => `<rect x="${i * 50 + 6}" y="428" width="38" height="34" rx="3" fill="${i % 2 ? '#2f5fb3' : '#c4372b'}" opacity=".85"/>`).join('')}
    <path d="M0,470 H1200 V675 H0Z" fill="#e8cc94"/>
    <path d="M0,470 H1200 V480 H0Z" fill="#000" opacity=".1"/>
    <g transform="translate(0,0)">
      <rect x="120" y="500" width="960" height="34" rx="8" fill="#e2dbcc"/><rect x="120" y="500" width="960" height="10" rx="5" fill="#fff" opacity=".5"/>
      ${[[150, 1], [1050, 1]].map(([x]) => [-22, 0, 22].map(dx => `<path d="M${x + dx - 12},502 L${x + dx},430 L${x + dx + 12},502Z" fill="url(#gGold)"/>`).join('')).join('')}
      <path d="M586,502 L594,300 L606,300 L614,502Z" fill="#c8a07a"/><path d="M594,300 L600,284 L606,300Z" fill="url(#gGold)"/><path d="M600,320 v160" stroke="#a8805a" stroke-width="2" stroke-dasharray="6 10"/>
      ${[380, 820].map(x => `<rect x="${x - 6}" y="460" width="12" height="42" fill="#d8d0c2"/><circle cx="${x}" cy="456" r="10" fill="url(#gGold)"/>`).join('')}
    </g>
    ${[[0, 580, 1200, 560], [0, 640, 1200, 620]].map(([a, b, c, d]) => `<path d="M${a},${b} C400,${b - 20} 800,${d + 20} ${c},${d}" stroke="#cfae72" stroke-width="5" fill="none" opacity=".8"/>`).join('')}
    ${[[100, 600, .9], [1110, 610, 1]].map(([x, y, s]) => H.cloud(x, y, s * .5, '#f2dcae', .8)).join('')}`;
  };

  /* ---------- Grauland ---------- */
  BG.grauland = () => `
    <rect width="1200" height="675" fill="url(#g3Grau)"/>
    <circle cx="260" cy="130" r="54" fill="#f0ecf4" opacity=".7"/>
    ${H.cloud(160, 210, 1.1, '#c8c4d6', .7)}${H.cloud(560, 120, .9, '#c4c0d2', .6)}${H.cloud(820, 230, .8, '#ccc8d8', .6)}
    <path d="M0,420 C200,370 380,400 560,380 S900,360 1200,390 V675 H0Z" fill="#b6b8c4"/>
    <path d="M0,470 C250,430 500,460 700,440 S1050,430 1200,450 V675 H0Z" fill="#a8adb4"/>
    ${[[120, 430], [200, 442], [420, 420], [700, 430]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="40" ry="24" fill="#9ca2aa"/>`).join('')}
    <path d="M0,520 C300,500 600,520 900,506 S1100,500 1200,510 V675 H0Z" fill="#b8bcbc"/>
    <path d="M0,320 C300,300 700,330 1200,310 V350 C700,370 300,340 0,360Z" fill="#fff" opacity=".22"/>
    <path d="M0,480 C300,460 700,490 1200,470 V500 C700,520 300,490 0,510Z" fill="#fff" opacity=".2"/>
    ${cloudTower(1030, 560, 1)}
    <path d="M360,675 C420,620 600,600 760,590 C860,584 940,574 990,562 L1030,562 C980,590 900,606 800,616 C640,632 520,650 480,675Z" fill="#d2d0cc"/>
    ${[[80, 600, 46], [180, 640, 30], [1150, 640, 40]].map(([x, y, r]) => `<circle cx="${x}" cy="${y - r * .6}" r="${r}" fill="#9aa09e"/><circle cx="${x - r * .3}" cy="${y - r * .9}" r="${r * .5}" fill="#b0b6b2"/>`).join('')}
    ${H.grassTufts([[260, 640], [420, 660], [700, 650], [900, 664], [140, 668], [1080, 650]], '#8a908c')}
    ${H.flowers([[320, 660], [560, 668], [860, 652]], ['#c8c4cc', '#d8d4dc', '#bcb8c4'])}
    ${H.cloud(640, 300, .25, '#c8c4d6', .7)}${H.cloud(760, 380, .18, '#c8c4d6', .6)}`;

  /* ---------- Langeweile-Zimmer ---------- */
  BG.langeweile = () => `
    <rect width="1200" height="675" fill="url(#g3RoomWall)"/>
    <path d="M0,0 H1200 V30 H0Z" fill="#c8b490" opacity=".5"/>
    <g transform="translate(260,220)">
      <rect x="-122" y="-122" width="244" height="232" rx="10" fill="#8a5a34"/><rect x="-108" y="-108" width="216" height="204" rx="6" fill="url(#gDay)"/>
      ${H.cloud(-40, -50, .5)}${H.cloud(60, 20, .35, '#fff', .8)}${gull(40, -70, .8)}
      <path d="M-108,40 C-60,20 0,40 40,26 C70,20 90,30 108,24 V96 H-108Z" fill="#8cc46a"/><path d="M-108,70 C-40,56 40,74 108,60 V96 H-108Z" fill="#6fb055"/>
      <path d="M0,-108 V96 M-108,-6 H108" stroke="#8a5a34" stroke-width="10"/>
      <rect x="-134" y="96" width="268" height="20" rx="5" fill="#a26a3c"/>
    </g>
    <path d="M152,336 L368,336 L520,600 L230,600Z" fill="#fff6c8" opacity=".25"/>
    <path d="M0,470 H1200 V675 H0Z" fill="#b07a48"/>
    ${Array.from({ length: 10 }, (_, i) => `<path d="M0,${480 + i * 20} H1200" stroke="#8a5a32" stroke-width="2.5" opacity=".55"/>`).join('')}
    ${Array.from({ length: 30 }, (_, i) => `<path d="M${(i * 173) % 1200},${480 + (i % 10) * 20} v20" stroke="#8a5a32" stroke-width="2" opacity=".45"/>`).join('')}
    <path d="M0,452 H1200 V474 H0Z" fill="#e8dcc6"/><path d="M0,470 H1200 V476 H0Z" fill="#8a6a44"/>
    <path d="M230,600 L520,600 L560,670 L210,670Z" fill="#fff6c8" opacity=".18"/>
    <g transform="translate(140,640)"><ellipse cx="0" cy="6" rx="90" ry="10" fill="#000" opacity=".15"/>
      <rect x="-80" y="-24" width="160" height="26" rx="10" fill="#5a86c8"/><rect x="-76" y="-46" width="150" height="24" rx="10" fill="#e2604a"/><rect x="-70" y="-66" width="138" height="22" rx="10" fill="#f0c040"/>
      ${[-50, -20, 10, 40].map(dx => `<path d="M${dx},-24 v26 M${dx + 4},-46 v24" stroke="#fff" stroke-width="3" opacity=".45"/>`).join('')}
      <path d="M-80,-12 h160 M-76,-34 h150 M-70,-55 h138" stroke="#fff" stroke-width="3" opacity=".4"/></g>
    <g transform="translate(1070,630)"><ellipse cx="0" cy="8" rx="90" ry="10" fill="#000" opacity=".18"/>
      <rect x="-76" y="-110" width="152" height="114" rx="4" fill="#c8925a"/><rect x="30" y="-110" width="46" height="114" fill="#000" opacity=".15"/>
      ${[-110, -72, -34].map(y => `<rect x="-76" y="${y}" width="152" height="8" fill="#a26a3c"/>`).join('')}<path d="M-76,-110 L76,4 M76,-110 L-76,4" stroke="#a26a3c" stroke-width="10"/>
      <rect x="-76" y="-110" width="152" height="114" rx="4" fill="none" stroke="#7a4a22" stroke-width="6"/>${[[-68, -102], [68, -102], [-68, -4], [68, -4]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3.5" fill="#5a3418"/>`).join('')}</g>
    <g transform="translate(972,652)"><ellipse cx="6" cy="4" rx="20" ry="5" fill="#000" opacity=".18"/><path d="M0,0 C10,-50 22,-100 40,-158" stroke="#8a5a2e" stroke-width="11" stroke-linecap="round" fill="none"/><path d="M2,-6 C10,-50 20,-90 34,-140" stroke="#b07a48" stroke-width="3" stroke-linecap="round" fill="none"/>
      <path d="M22,-92 q18,-10 26,-26" stroke="#8a5a2e" stroke-width="6" stroke-linecap="round" fill="none"/><ellipse cx="50" cy="-122" rx="10" ry="5" fill="#6fae4a" transform="rotate(-50 50 -122)"/></g>`;

  /* =====================================================================
     KARTE + STERN
     ===================================================================== */
  const banner = (x, y, txt, w) => `<g transform="translate(${x},${y})">
    <path d="M${-w / 2 - 18},-4 l14,-12 v32 l-14,-10z M${w / 2 + 18},-4 l-14,-12 v32 l14,-10z" fill="#a8302a"/>
    <rect x="${-w / 2}" y="-20" width="${w}" height="40" rx="6" fill="#d8443a"/><rect x="${-w / 2}" y="-20" width="${w}" height="8" rx="4" fill="#fff" opacity=".18"/>
    <text x="0" y="9" text-anchor="middle" font-family="Andika, sans-serif" font-weight="700" font-size="25" fill="#fff8e6">${txt}</text></g>`;
  const pin = (id, x, y) => `<g class="pin" data-pin="${id}" transform="translate(${x},${y})"><ellipse cx="0" cy="30" rx="12" ry="4" fill="#000" opacity=".25"/>
    <path d="M-20,-24 h40 v14 c0,20 -12,30 -20,38 c-8,-8 -20,-18 -20,-38z" fill="#1d3768" stroke="#f0b429" stroke-width="4"/>
    <path d="M0,-14 l4,8 9,1 -7,6 2,9 -8,-4 -8,4 2,-9 -7,-6 9,-1z" fill="#f0b429"/></g>`;
  const doneStar = (x, y) => `<g transform="translate(${x},${y})"><circle r="26" fill="url(#gGlow)"/><path d="M0,-20 l6,13 14,2 -10,10 2,14 -12,-7 -12,7 2,-14 -10,-10 14,-2z" fill="url(#gGold)" stroke="#a86a0a" stroke-width="2"/></g>`;
  const lockAt = (x, y, rx = 170) => `<g filter="url(#wc)"><ellipse cx="${x}" cy="${y}" rx="${rx}" ry="80" fill="#9a96a8" opacity=".75"/><ellipse cx="${x - rx * .5}" cy="${y + 34}" rx="${rx * .65}" ry="44" fill="#b6b2c2" opacity=".7"/><ellipse cx="${x + rx * .5}" cy="${y + 34}" rx="${rx * .65}" ry="44" fill="#aaa6b8" opacity=".7"/></g>
    <g transform="translate(${x},${y - 6})"><path d="M-18,-6 v-14 a18,18 0 0 1 36,0 v14" stroke="#6a6a72" stroke-width="8" fill="none"/><rect x="-26" y="-8" width="52" height="40" rx="7" fill="#8a8a94"/><circle cx="0" cy="8" r="6" fill="#3a3a44"/><path d="M-2,10 h4 v12 h-4z" fill="#3a3a44"/></g>`;

  const map3Art = {
    home: () => `${H.castle(200, 690, .55)}${H.tree(70, 720, .45)}${H.tree(330, 712, .4, '#5aa650', '#2f6b3a')}`,
    meer: () => `<g transform="translate(620,680)">
      ${[[-110, 30], [60, 44], [-20, -10], [130, 0]].map(([x, y]) => `<path d="M${x - 30},${y} q15,-10 30,0 t30,0" stroke="#fff" stroke-width="4" fill="none" opacity=".8" stroke-linecap="round"/>`).join('')}
      <g transform="translate(-60,-48) rotate(-18) scale(.34)">${F.fips({})}</g><path d="M-120,-8 q20,-14 40,0 M40,-10 q16,-12 32,0" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round"/>
      ${coral(-118, 40, .38, '#ff7a8a')}${coral(150, 30, .36, '#ff9a4a')}${shellOpen(80, 34, .55)}
      ${fish(20, 60, .6, '#f7a823')}${fish(-40, 70, .5, '#ff7aa8', true)}
      <g transform="translate(70,-30) scale(.2)">${F.ship({})}</g></g>`,
    wiking: () => `<g transform="translate(250,300)">
      <path d="M-170,90 L-90,-90 L-30,0 L40,-120 L110,-20 L170,90Z" fill="#8aa4c8"/>
      <path d="M-90,-90 L-66,-50 L-84,-56 L-96,-40 L-110,-56Z M40,-120 L66,-76 L46,-84 L34,-66 L18,-84Z M110,-20 L126,6 L112,2 L102,12Z" fill="#fff"/>
      <path d="M40,-120 L110,-20 L80,90 L30,90Z" fill="#5a6a88" opacity=".35"/>
      <path d="M-120,90 C-60,60 60,60 120,90Z" fill="url(#g3Fjord)"/>
      <path d="M-170,90 C-120,40 -40,50 0,70 C40,50 120,40 170,90 V110 H-170Z" fill="#eef4fb"/>
      ${snowPine(-130, 96, .32)}${snowPine(-104, 100, .26)}${snowPine(140, 98, .3)}
      ${longhouse(20, 74, .36)}</g>`,
    rom: () => `<g transform="translate(770,420)">
      <path d="M-160,60 C-100,20 100,20 160,60 V80 H-160Z" fill="#c8d8a0"/>
      ${cypress(-140, 66, .4)}${cypress(-118, 70, .32)}${cypress(150, 66, .42)}
      ${temple(0, 60, .4)}
      ${romHouse(-110, 70, 50, 40, '#f2d8b0')}${romHouse(70, 74, 54, 44, '#f4e2c4')}
      <g transform="translate(0,72) scale(1,.3)"><circle r="40" fill="#f4ead2" stroke="#2f5fb3" stroke-width="8"/><circle r="14" fill="#c4372b"/></g></g>`,
    turm: () => `${H.cloud(940, 190, .7, '#c8c4d6', .9)}${H.cloud(1130, 230, .6, '#bcb8cc', .9)}
      <ellipse cx="1040" cy="290" rx="170" ry="50" fill="#b8b4c6" opacity=".6"/>
      ${cloudTower(1040, 300, .52)}
      ${H.cloud(1010, 300, .55, '#d0ccde', .85)}${H.cloud(1120, 120, .45, '#c8c4d6', .8)}`
  };

  A.map3 = (st = {}) => {
    const done = st.done || {}, un = st.unlocked || {};
    const R = [
      { id: 'home', label: 'Maxis Burg', bx: 200, by: 752, bw: 170, px: 340, py: 590, hit: [40, 520, 330, 270], lock: null },
      { id: 'meer', label: 'Perlenmeer', bx: 600, by: 752, bw: 180, px: 830, py: 600, hit: [440, 560, 380, 230], lock: null },
      { id: 'wiking', label: 'Eisfjord', bx: 250, by: 438, bw: 150, px: 250, py: 120, hit: [70, 160, 360, 300], lock: [250, 290] },
      { id: 'rom', label: 'Rompolis', bx: 770, by: 528, bw: 160, px: 640, py: 290, hit: [600, 260, 340, 290], lock: [770, 420] },
      { id: 'turm', label: 'Schattenturm', bx: 1040, by: 366, bw: 200, px: 1150, py: 80, hit: [880, 40, 320, 350], lock: [1040, 200] }
    ];
    const paths = ['M300,700 C380,690 440,690 500,680', 'M560,620 C520,520 420,470 350,420', 'M390,330 C480,330 560,360 640,390', 'M880,400 C930,380 950,350 960,320'];
    const regions = R.map(r => {
      const colored = r.id === 'home' || done[r.id];
      const art = `<g filter="url(#wc)">${map3Art[r.id]()}</g>`;
      const locked = r.lock && !un[r.id];
      return `<g class="region" data-r="${r.id}" role="button" tabindex="0" aria-label="${r.label}">
        <rect x="${r.hit[0]}" y="${r.hit[1]}" width="${r.hit[2]}" height="${r.hit[3]}" fill="transparent"/>
        ${colored ? art : `<g filter="url(#grey)">${art}</g>`}${locked ? lockAt(r.lock[0], r.lock[1]) : ''}
        ${banner(r.bx, r.by, r.label, r.bw)}
        ${done[r.id] && r.id !== 'home' ? doneStar(r.bx + r.bw / 2 + 6, r.by - 40) : ''}</g>`;
    }).join('');
    return `<svg viewBox="0 0 1200 800" preserveAspectRatio="xMidYMid meet" role="img" aria-label="Landkarte">
      <rect width="1200" height="800" fill="url(#g2Parch)"/>
      <g filter="url(#wc)">
        <path d="M400,800 C400,700 470,600 600,596 C720,592 780,660 880,676 C980,692 1080,650 1200,630 V800Z" fill="#8cc6e0" opacity=".85"/>
        <path d="M400,800 C400,700 470,600 600,596 C720,592 780,660 880,676 C980,692 1080,650 1200,630" stroke="#cfeaf6" stroke-width="10" fill="none" opacity=".8"/>
        ${[[930, 740], [1050, 700], [1140, 760], [480, 780], [860, 780]].map(([x, y]) => `<path d="M${x - 24},${y} q12,-8 24,0 t24,0" stroke="#e6f6ff" stroke-width="4" fill="none" opacity=".8" stroke-linecap="round"/>`).join('')}
        <path d="M0,120 C80,100 120,60 200,70 M0,560 C60,540 120,560 160,520" stroke="#b8c89a" stroke-width="0" fill="none"/>
        ${[[480, 220], [560, 140], [700, 150], [130, 560], [420, 520], [900, 540], [1150, 520], [80, 470]].map(([x, y]) => `<path d="M${x - 30},${y} q15,-24 30,-22 q15,-2 30,22z" fill="#9fb98a" opacity=".6"/>`).join('')}
        <g transform="translate(1110,730)"><circle r="40" fill="#f6e6bc" stroke="#8a5a30" stroke-width="3"/><path d="M0,-36 L7,0 L0,36 L-7,0Z" fill="#a8302a"/><path d="M-36,0 L0,-7 L36,0 L0,7Z" fill="#8a5a30"/><text x="0" y="-44" text-anchor="middle" font-family="Andika, sans-serif" font-size="20" font-weight="700" fill="#6a3a1a">N</text></g>
      </g>
      ${paths.map(d => `<path d="${d}" stroke="#8a4a2a" stroke-width="6" fill="none" stroke-dasharray="2 16" stroke-linecap="round" opacity=".8"/>`).join('')}
      ${regions}
      <rect width="1200" height="800" filter="url(#paper)" opacity=".3" style="mix-blend-mode:multiply" pointer-events="none"/>
      <rect width="1200" height="800" fill="url(#g2Burn)" pointer-events="none"/>
      ${R.map(r => pin(r.id, r.px, r.py)).join('')}
    </svg>`;
  };

  /* ---------- Fantasie-Stern in drei Teilen ---------- */
  A.star = (n = 0) => {
    n = Math.max(0, Math.min(3, n | 0));
    const cx = 50, cy = 53, Ro = 42, Ri = 18.5;
    const P = (deg, r) => [cx + Math.cos(deg * Math.PI / 180) * r, cy + Math.sin(deg * Math.PI / 180) * r];
    const cut = deg => { // Zickzack-Riss von der Mitte zur inneren Ecke
      const v = P(deg, Ri), a = (deg + 90) * Math.PI / 180;
      const m1 = [cx + (v[0] - cx) * .35 + Math.cos(a) * 2.4, cy + (v[1] - cy) * .35 + Math.sin(a) * 2.4];
      const m2 = [cx + (v[0] - cx) * .7 - Math.cos(a) * 2.4, cy + (v[1] - cy) * .7 - Math.sin(a) * 2.4];
      return [m1, m2, v];
    };
    const f = p => fx(p[0]) + ',' + fx(p[1]);
    const piece = (from, to) => { // von innerer Ecke "from" bis "to" (Grad, im Uhrzeigersinn)
      const a = cut(from), b = cut(to), pts = [[cx, cy], a[0], a[1], a[2]];
      for (let d = from + 36; d < to; d += 36) pts.push(P(d, (Math.round((d - from) / 36) % 2) ? Ro : Ri));
      pts.push(b[2], b[1], b[0]);
      return pts;
    };
    const pieces = [piece(162, 306), piece(-54, 90), piece(90, 162)]; // oben-links, rechts, unten-links
    const full = Array.from({ length: 10 }, (_, i) => P(-90 + i * 36, i % 2 ? Ri : Ro));
    let inner = '';
    if (n === 3) {
      inner = `<circle cx="${cx}" cy="${cy}" r="48" fill="url(#g3StarGlow)"/>
        ${Array.from({ length: 12 }, (_, i) => { const a = (i * 30 - 75) * Math.PI / 180; return `<path d="M${fx(cx + Math.cos(a) * 40)},${fx(cy + Math.sin(a) * 40)} L${fx(cx + Math.cos(a) * (i % 2 ? 47 : 50))},${fx(cy + Math.sin(a) * (i % 2 ? 47 : 50))}" stroke="#ffd23f" stroke-width="3" stroke-linecap="round" opacity=".9"/>`; }).join('')}
        <path d="M${full.map(f).join(' L')}Z" fill="url(#g3StarFill)" stroke="#d08a12" stroke-width="2.2" stroke-linejoin="round"/>
        <path d="M${f(P(-90, Ro * .8))} L${f(P(-54, Ri * .8))}" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".8"/>
        ${sparkle(20, 20, 5, '#fff')}${sparkle(84, 26, 4, '#fff6b0')}${sparkle(80, 86, 4, '#fff')}`;
    } else {
      pieces.forEach((pts, i) => {
        const have = i < n;
        const gx = pts.reduce((s, p) => s + p[0], 0) / pts.length, gy = pts.reduce((s, p) => s + p[1], 0) / pts.length;
        const sh = pts.map(p => [gx + (p[0] - gx) * .94, gy + (p[1] - gy) * .94]);
        inner += have
          ? `<circle cx="${fx(gx)}" cy="${fx(gy)}" r="20" fill="url(#g3StarGlow)"/><path d="M${sh.map(f).join(' L')}Z" fill="url(#g3StarFill)" stroke="#d08a12" stroke-width="2" stroke-linejoin="round"/>`
          : `<path d="M${sh.map(f).join(' L')}Z" fill="#fff" fill-opacity=".3" stroke="#8a7a62" stroke-width="2" stroke-dasharray="4 3.5" stroke-linejoin="round"/>`;
      });
    }
    return wrap('0 0 100 100', inner);
  };
})();
