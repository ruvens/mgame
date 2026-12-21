/* Erweiterung der Bilder: Generäle, Freunde, Ausrüstung, Karte, Rätsel-Bilder.
   Gleicher Malstil wie art.js – Licht von oben links. Wird nach art.js geladen. */
(function () {
  const A = window.ART, F = A.F, BG = A.BG, I = A.I, H = A.h;

  /* ---------- Farben ---------- */
  const shade = (hex, amt) => {
    let n = parseInt(hex.slice(1), 16), r = n >> 16, g = (n >> 8) & 255, b = n & 255;
    const f = v => Math.max(0, Math.min(255, Math.round(amt < 0 ? v * (1 + amt) : v + (255 - v) * amt)));
    return '#' + ((1 << 24) + (f(r) << 16) + (f(g) << 8) + f(b)).toString(16).slice(1);
  };

  /* ---------- zusätzliche Defs ---------- */
  const SHIELD = 'M-34,-40 h68 v30 c0,34 -20,52 -34,60 c-14,-8 -34,-26 -34,-60z';
  const defs2 = `
    <linearGradient id="g2Star" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#5b7fd6"/><stop offset=".55" stop-color="#22377e"/><stop offset="1" stop-color="#121d4a"/></linearGradient>
    <linearGradient id="g2Drache" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#a6e08a"/><stop offset=".55" stop-color="#3f9a50"/><stop offset="1" stop-color="#1f5a30"/></linearGradient>
    <linearGradient id="g2Bronze" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f3c98a"/><stop offset=".5" stop-color="#b9783a"/><stop offset="1" stop-color="#6e4219"/></linearGradient>
    <linearGradient id="g2Crystal" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#e6fbff"/><stop offset=".5" stop-color="#7fe0f5"/><stop offset="1" stop-color="#2aa6c8"/></linearGradient>
    <linearGradient id="g2Fire" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#ffe27a"/><stop offset=".5" stop-color="#ff8a2a"/><stop offset="1" stop-color="#d8321e"/></linearGradient>
    <linearGradient id="g2Red" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ec6a5a"/><stop offset="1" stop-color="#8a1c18"/></linearGradient>
    <linearGradient id="g2GreenCape" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#6cc46a"/><stop offset="1" stop-color="#1f6a34"/></linearGradient>
    <linearGradient id="g2Witch" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2a1a48"/><stop offset=".6" stop-color="#4f3a7a"/><stop offset="1" stop-color="#6fae7a"/></linearGradient>
    <linearGradient id="g2Cave" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2a1e18"/><stop offset="1" stop-color="#5a4232"/></linearGradient>
    <linearGradient id="g2Mount" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4f8fd8"/><stop offset=".7" stop-color="#bfe0f4"/><stop offset="1" stop-color="#f4e6d0"/></linearGradient>
    <linearGradient id="g2Room" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2a3358"/><stop offset="1" stop-color="#44486e"/></linearGradient>
    <linearGradient id="g2Parch" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f6e6bc"/><stop offset="1" stop-color="#dcc08a"/></linearGradient>
    <radialGradient id="g2Burn" cx=".5" cy=".5" r=".72"><stop offset=".7" stop-color="#7a4a1a" stop-opacity="0"/><stop offset="1" stop-color="#7a4a1a" stop-opacity=".55"/></radialGradient>
    <radialGradient id="g2GreenGlow" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#b8ff9a" stop-opacity=".9"/><stop offset="1" stop-color="#b8ff9a" stop-opacity="0"/></radialGradient>
    <radialGradient id="g2Face" cx=".4" cy=".35" r=".7"><stop offset="0" stop-color="#ffe98a"/><stop offset="1" stop-color="#f2b02a"/></radialGradient>
    <linearGradient id="g2Coral" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#ffd2c8"/><stop offset=".5" stop-color="#ff8a7a"/><stop offset="1" stop-color="#d8505a"/></linearGradient>
    <linearGradient id="g2Ice" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#f4fdff"/><stop offset=".45" stop-color="#b8ecfb"/><stop offset="1" stop-color="#5ab4e0"/></linearGradient>
    <linearGradient id="g2Rainbow" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#ff6a6a"/><stop offset=".2" stop-color="#ffb04a"/><stop offset=".4" stop-color="#ffe45a"/><stop offset=".6" stop-color="#7ee07a"/><stop offset=".8" stop-color="#6ab8ff"/><stop offset="1" stop-color="#c08aff"/></linearGradient>
    <linearGradient id="g2Glass" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffffff" stop-opacity=".55"/><stop offset=".5" stop-color="#bfeaf8" stop-opacity=".22"/><stop offset="1" stop-color="#5ab4e0" stop-opacity=".35"/></linearGradient>
    <linearGradient id="g2Iron" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#d8dde4"/><stop offset=".5" stop-color="#8a94a2"/><stop offset="1" stop-color="#55606e"/></linearGradient>
    <linearGradient id="g2Shell" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffe6ea"/><stop offset=".6" stop-color="#f7b0bc"/><stop offset="1" stop-color="#e2808f"/></linearGradient>
    <linearGradient id="g2Plank" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#c8925a"/><stop offset="1" stop-color="#7a4a22"/></linearGradient>
    <linearGradient id="g2CapeBlue" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#5f9ae6"/><stop offset="1" stop-color="#1f3f88"/></linearGradient>
    <linearGradient id="g2CapeStar" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#34407e"/><stop offset="1" stop-color="#121a44"/></linearGradient>
    <linearGradient id="g2Velvet" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f05a4a"/><stop offset=".55" stop-color="#c42a26"/><stop offset="1" stop-color="#7e1216"/></linearGradient>
    <linearGradient id="g2Reindeer" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#c88a52"/><stop offset=".55" stop-color="#9a5e30"/><stop offset="1" stop-color="#5e3418"/></linearGradient>
    <linearGradient id="g2Antler" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f6e6c4"/><stop offset="1" stop-color="#c09a68"/></linearGradient>
    <linearGradient id="g2Lilac" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset=".45" stop-color="#e4dcff"/><stop offset="1" stop-color="#a898e0"/></linearGradient>
    <linearGradient id="g2Ghost" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset=".6" stop-color="#f0ecfb"/><stop offset="1" stop-color="#c8bfe6"/></linearGradient>
    <linearGradient id="g2GhostCape" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffffff" stop-opacity=".93"/><stop offset=".5" stop-color="#ece6ff" stop-opacity=".82"/><stop offset="1" stop-color="#b8a8ec" stop-opacity=".82"/></linearGradient>
    <radialGradient id="g2GhostGlow" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#e8e0ff" stop-opacity=".85"/><stop offset=".55" stop-color="#c8b8ff" stop-opacity=".3"/><stop offset="1" stop-color="#c8b8ff" stop-opacity="0"/></radialGradient>
    <linearGradient id="g2StarBlade" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#fff6c0"/><stop offset=".5" stop-color="#ffd23f"/><stop offset="1" stop-color="#d89a12"/></linearGradient>
    <linearGradient id="g2Ginger" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#e8a45a"/><stop offset=".6" stop-color="#c47a36"/><stop offset="1" stop-color="#8a4e1e"/></linearGradient>
    <linearGradient id="g2Frost" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#e6f8ff"/><stop offset=".5" stop-color="#8ccaf0"/><stop offset="1" stop-color="#3a84c8"/></linearGradient>
    <clipPath id="g2ShieldClip"><path d="${SHIELD}"/></clipPath>
    <clipPath id="g2StickerClip"><circle cx="60" cy="60" r="47"/></clipPath>`;
  A.defs = A.defs.replace('</defs>', defs2 + '</defs>');

  const wrap = (vb, inner) => `<svg viewBox="${vb}" aria-hidden="true"><g filter="url(#wc)">${inner}</g></svg>`;

  /* ---------- Ausrüstung (in Maxis Koordinaten) ---------- */
  const HELM = {
    silber: { fill: 'url(#gSteel)', rim: '#7d8898', plume: ['#d93a3a', '#a52424'] },
    stern: { fill: 'url(#g2Star)', rim: '#f0b429', plume: ['#ffd23f', '#d08a12'] },
    drache: { fill: 'url(#g2Drache)', rim: '#1f5a30', plume: ['#f08a3a', '#c05a1a'] },
    gold: { fill: 'url(#gGold)', rim: '#a86a0a', plume: ['#d93a3a', '#a52424'] },
    blubber: { fill: 'url(#g2Glass)', rim: '#c88a2a', plume: [] },
    hoerner: { fill: 'url(#g2Iron)', rim: '#7a4a22', plume: [] },
    roemer: { fill: 'url(#gSteel)', rim: '#d08a12', plume: ['#e2433b', '#a82424'] },
    muetze: { fill: 'url(#g2Velvet)', rim: '#ffffff', plume: [] },
    geweih: { fill: 'url(#g2Reindeer)', rim: '#5e3418', plume: [] },
    geisterkrone: { fill: 'url(#g2Lilac)', rim: '#b8a8e8', plume: [] }
  };
  // Weihnachts-Helme (Teil 4): hinter dem Gesicht
  const xmasHelmBack = id => {
    if (id === 'muetze') return `<path d="M-42,-192 C-46,-240 -16,-266 14,-264 C44,-262 62,-236 56,-190 Z" fill="url(#g2Velvet)"/>
      <path d="M30,-258 C48,-246 60,-222 56,-190 L46,-190 C50,-220 42,-244 24,-258Z" fill="#000" opacity=".15"/>
      <path d="M-8,-258 C-22,-286 -48,-296 -64,-284 C-74,-276 -72,-258 -66,-236 C-60,-258 -52,-272 -40,-272 C-28,-272 -20,-262 -14,-246Z" fill="url(#g2Velvet)"/>
      <path d="M-64,-284 C-74,-276 -72,-258 -66,-236 C-62,-254 -58,-266 -50,-274Z" fill="#000" opacity=".18"/>
      <path d="M-30,-252 C-20,-262 0,-266 18,-262" stroke="#ff9a8a" stroke-width="5" fill="none" stroke-linecap="round" opacity=".7"/>`;
    if (id === 'geweih') {
      const antler = `<path d="M-22,-236 C-30,-262 -36,-282 -54,-302 M-32,-264 C-46,-266 -60,-262 -72,-270 M-40,-284 C-36,-298 -30,-306 -26,-318 M-48,-294 C-60,-300 -70,-298 -80,-308" stroke="#8a6a42" stroke-width="12" fill="none" stroke-linecap="round"/>
        <path d="M-22,-236 C-30,-262 -36,-282 -54,-302 M-32,-264 C-46,-266 -60,-262 -72,-270 M-40,-284 C-36,-298 -30,-306 -26,-318 M-48,-294 C-60,-300 -70,-298 -80,-308" stroke="url(#g2Antler)" stroke-width="8" fill="none" stroke-linecap="round"/>`;
      return `${antler}<g transform="translate(8,0) scale(-1,1)">${antler}</g>
      <ellipse cx="-44" cy="-226" rx="16" ry="9" fill="#9a5e30" transform="rotate(-30 -44 -226)"/><ellipse cx="-44" cy="-226" rx="9" ry="4.5" fill="#f2b0a0" transform="rotate(-30 -44 -226)"/>
      <ellipse cx="52" cy="-226" rx="16" ry="9" fill="#7a4622" transform="rotate(30 52 -226)"/><ellipse cx="52" cy="-226" rx="9" ry="4.5" fill="#e8a090" transform="rotate(30 52 -226)"/>
      <circle cx="4" cy="-198" r="48" fill="url(#g2Reindeer)"/>
      <path d="M30,-236 a48,48 0 0 1 18,44 l-8,0 a40,40 0 0 0 -16,-38z" fill="#000" opacity=".15"/>
      <path d="M-30,-234 a48,48 0 0 1 22,-10" stroke="#f0c890" stroke-width="5" fill="none" opacity=".6" stroke-linecap="round"/>
      ${[[-34, -168], [40, -170], [-38, -186], [46, -186]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3.5" fill="#f6e6c4" opacity=".7"/>`).join('')}`;
    }
    if (id === 'geisterkrone') return `<circle cx="6" cy="-214" r="80" fill="url(#g2GhostGlow)"/>
      <path d="M-46,-170 C-54,-214 -40,-258 6,-260 C50,-258 64,-214 56,-170 Q50,-160 44,-170 Q38,-160 32,-170 L-24,-170 Q-30,-160 -36,-170 Q-42,-160 -46,-170Z" fill="url(#g2Ghost)"/>
      <path d="M30,-252 C52,-238 62,-206 56,-170 Q50,-160 44,-170 C50,-200 46,-230 24,-254Z" fill="#b8acdc" opacity=".45"/>
      <circle cx="6" cy="-284" r="34" fill="url(#g2GhostGlow)"/>
      <g transform="translate(6,-270) scale(1.35) translate(-6,270)">
      <path d="M-14,-270 L-10,-300 L0,-282 L6,-306 L12,-282 L22,-300 L26,-270Z" fill="url(#g2Lilac)" stroke="#8a78c8" stroke-width="3" stroke-linejoin="round"/>
      <rect x="-15" y="-274" width="42" height="10" rx="3" fill="#c8b8f0" stroke="#8a78c8" stroke-width="2"/>
      <circle cx="6" cy="-269" r="3.4" fill="#f6a0c0"/><circle cx="-6" cy="-269" r="2.4" fill="#9ad8f8"/><circle cx="18" cy="-269" r="2.4" fill="#9ad8f8"/>
      <circle cx="-10" cy="-302" r="3" fill="#fff"/><circle cx="6" cy="-308" r="3.5" fill="#fff"/><circle cx="22" cy="-302" r="3" fill="#fff"/></g>
      ${sparkle(-38, -292, 7, '#fff')}${sparkle(52, -286, 5, '#e4dcff')}${sparkle(-50, -244, 4, '#fff')}
      <path d="M-28,-238 C-22,-252 -8,-258 4,-258" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round" opacity=".9"/>`;
    return null;
  };
  const xmasHelmRim = id => {
    if (id === 'muetze') return `<path d="M-24,-196 a36,38 0 0 1 72,0" fill="none" stroke="#e8e8f0" stroke-width="17" stroke-linecap="round"/>
      <path d="M-24,-196 a36,38 0 0 1 72,0" fill="none" stroke="#ffffff" stroke-width="12" stroke-linecap="round"/>
      ${[[-22, -206], [-14, -220], [-2, -230], [12, -234], [26, -230], [38, -220], [46, -206]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="7" fill="#fff"/>`).join('')}
      <path d="M-12,-222 q8,-8 18,-10" stroke="#dcdce8" stroke-width="2.5" fill="none" stroke-linecap="round"/>
      <circle cx="-66" cy="-230" r="14" fill="#fff"/><circle cx="-62" cy="-226" r="9" fill="#e6e6f0" opacity=".6"/><circle cx="-70" cy="-235" r="4" fill="#fff"/>`;
    if (id === 'geweih') return `<path d="M-20,-196 a34,36 0 0 1 64,0" fill="none" stroke="#5e3418" stroke-width="7"/>
      <g transform="translate(36,-228) rotate(20)"><path d="M0,0 c-10,-4 -14,-12 -8,-14 c2,4 6,4 8,0 c2,4 6,4 8,0 c6,2 2,10 -8,14z" fill="#3f9a52"/><path d="M0,0 c10,-4 16,4 12,10 c-4,-2 -8,0 -8,4 c-4,-2 -8,0 -6,4 c-6,0 -8,-12 2,-18z" fill="#2f7a44"/><circle cx="-2" cy="2" r="4" fill="#e2433b"/><circle cx="4" cy="3" r="3.5" fill="#e2433b"/></g>`;
    if (id === 'geisterkrone') return `<path d="M-22,-194 a35,38 0 0 1 68,0" fill="none" stroke="#c8b8f0" stroke-width="6" stroke-linecap="round"/><path d="M-22,-194 a35,38 0 0 1 68,0" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" opacity=".8"/>`;
    return null;
  };
  // Helm-Kuppel (hinter dem Gesicht)
  function helmBack(id) {
    if (id === 'eren') return `<circle cx="4" cy="-198" r="48" fill="url(#g2Bronze)"/>
    <path d="M30,-236 a48,48 0 0 1 18,44 l-8,0 a40,40 0 0 0 -16,-38z" fill="#000" opacity=".15"/>
    <path d="M4,-246 C-26,-262 -46,-286 -30,-304 C-16,-284 6,-276 20,-260" fill="#3f7fd6"/>
    <path d="M4,-246 C-14,-258 -30,-276 -30,-304 C-40,-290 -32,-262 4,-246Z" fill="#24508e"/>`;
    const xb = xmasHelmBack(id);
    if (xb !== null) return xb;
    const h = HELM[id] || HELM.silber;
    let x = '';
    if (id === 'blubber') return `<circle cx="10" cy="-196" r="54" fill="#bfeaf8" opacity=".35"/>
      ${[[-34, -262, 7], [-46, -286, 5], [-36, -306, 3.5]].map(([cx, cy, r]) => `<circle cx="${cx}" cy="${cy}" r="${r}" fill="#e6f8ff" stroke="#8fd0ea" stroke-width="2" opacity=".9"/>`).join('')}`;
    if (id === 'hoerner') x += `<path d="M-38,-214 C-66,-222 -84,-252 -78,-290 C-70,-266 -56,-250 -36,-240Z" fill="#f4ead2"/><path d="M-78,-290 C-70,-266 -56,-250 -36,-240 L-38,-230 C-58,-240 -74,-258 -78,-290Z" fill="#c8b48a"/>
      <path d="M46,-214 C74,-222 92,-252 86,-290 C78,-266 64,-250 44,-240Z" fill="#e8dcc0"/><path d="M86,-290 C78,-266 64,-250 44,-240 L46,-230 C66,-240 82,-258 86,-290Z" fill="#b8a47a"/>
      ${[[-50, -228], [-62, -246], [58, -228], [70, -246]].map(([cx, cy]) => `<path d="M${cx - 6},${cy + 4} l12,-8" stroke="#a8946a" stroke-width="2.5"/>`).join('')}`;
    if (id === 'roemer') x += `<path d="M-46,-206 C-56,-172 -46,-148 -28,-142 L-22,-196Z" fill="url(#gSteel)" stroke="url(#gGold)" stroke-width="3"/><path d="M54,-206 C64,-172 54,-148 36,-142 L30,-196Z" fill="#9aa4b2" stroke="url(#gGold)" stroke-width="3"/>
      <path d="M-50,-176 C-60,-160 -60,-150 -54,-140 L-40,-150Z" fill="#8a94a2"/>`;
    if (id === 'drache') x += `<path d="M-38,-214 C-70,-240 -86,-226 -84,-200 C-74,-210 -62,-208 -52,-196Z" fill="#8fd0b8"/><path d="M-40,-206 C-60,-222 -72,-214 -74,-202" stroke="#3f8a6a" stroke-width="3" fill="none"/>
      <path d="M46,-214 C78,-240 94,-226 92,-200 C82,-210 70,-208 60,-196Z" fill="#6fb8a0"/>`;
    x += `<circle cx="4" cy="-198" r="48" fill="${h.fill}"/>
      <path d="M30,-236 a48,48 0 0 1 18,44 l-8,0 a40,40 0 0 0 -16,-38z" fill="#000" opacity=".15"/>`;
    if (id === 'stern') x += `<path d="M4,-258 l7,15 16,2 -12,11 3,16 -14,-8 -14,8 3,-16 -12,-11 16,-2z" fill="url(#gGold)" transform="translate(0,4) scale(.9) translate(0.4,-26)"/>`;
    if (id === 'gold') x += [-30, -14, 4, 22, 38].map((cx, i) => `<path d="M${cx - 8},-236 l8,-${i === 2 ? 22 : 15} l8,${i === 2 ? 22 : 15}z" fill="url(#gGold)"/><circle cx="${cx}" cy="-${i === 2 ? 260 : 252}" r="3.5" fill="#e2433b"/>`).join('');
    if (id === 'hoerner') x += `<path d="M4,-246 v26" stroke="#7a4a22" stroke-width="9"/><circle cx="4" cy="-238" r="3" fill="#e8d8a8"/>`;
    if (id === 'roemer') x += `<path d="M-40,-244 C-40,-304 50,-304 50,-244 C40,-262 -30,-262 -40,-244Z" fill="${h.plume[0]}"/>
      ${Array.from({ length: 9 }, (_, i) => { const a = Math.PI * (1.08 + i * .105), r = 50; return `<path d="M5,-244 L${(5 + Math.cos(a) * r).toFixed(1)},${(-244 + Math.sin(a) * r * 1.1).toFixed(1)}" stroke="${h.plume[1]}" stroke-width="3" opacity=".7"/>`; }).join('')}
      <path d="M-40,-244 C-30,-262 40,-262 50,-244" stroke="url(#gGold)" stroke-width="8" fill="none"/><rect x="-1" y="-256" width="12" height="16" rx="3" fill="url(#gGold)"/>
      <path d="M-30,-236 a48,48 0 0 1 20,-8" stroke="#fff" stroke-width="5" fill="none" opacity=".7" stroke-linecap="round"/>`;
    if (id !== 'gold' && id !== 'stern' && id !== 'hoerner' && id !== 'roemer') x += `<path d="M4,-246 C-30,-270 -40,-300 -20,-312 C-10,-290 10,-280 22,-262" fill="${h.plume[0]}"/><path d="M4,-246 C-14,-262 -22,-282 -20,-312 C-30,-300 -30,-270 4,-246Z" fill="${h.plume[1]}"/>`;
    return x;
  }
  const helmRim = id => xmasHelmRim(id) ?? helmRimBase(id);
  const helmRimBase = id => id === 'eren' ? `<path d="M-20,-196 a34,36 0 0 1 64,0" fill="none" stroke="#6e4219" stroke-width="6"/>` : id === 'blubber'
    ? `<circle cx="10" cy="-196" r="54" fill="url(#g2Glass)" stroke="#9ad8ee" stroke-width="3" opacity=".75"/>
      <path d="M-24,-224 a42,44 0 0 1 30,-22" stroke="#fff" stroke-width="7" fill="none" stroke-linecap="round" opacity=".85"/><circle cx="-30" cy="-206" r="4" fill="#fff" opacity=".85"/>
      <path d="M38,-160 a44,44 0 0 0 18,-22" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round" opacity=".6"/>
      <path d="M-34,-160 Q10,-138 54,-160 L52,-146 Q10,-126 -32,-146Z" fill="url(#gGold)" stroke="#a86a0a" stroke-width="2"/>${[-22, -4, 14, 32, 46].map((cx, i) => `<circle cx="${cx}" cy="${-150 + (i === 0 || i === 4 ? -4 : 2)}" r="2.6" fill="#8a5a10"/>`).join('')}`
    : `<path d="M-20,-196 a34,36 0 0 1 64,0" fill="none" stroke="${(HELM[id] || HELM.silber).rim}" stroke-width="6"/>${id === 'hoerner' ? `<path d="M-20,-196 a34,36 0 0 1 64,0" fill="none" stroke="#5a3418" stroke-width="9"/>${[-16, -4, 12, 28, 40].map((cx, i) => `<circle cx="${cx}" cy="${[-208, -222, -229, -222, -208][i]}" r="2.8" fill="#e8d8a8"/>`).join('')}<path d="M12,-232 v34" stroke="#8a94a2" stroke-width="7" stroke-linecap="round"/>` : ''}`;

  const BLADE = { silber: 'url(#gSteel)', kristall: 'url(#g2Crystal)', feuer: 'url(#g2Fire)', gold: 'url(#gGold)', zuckerstange: '#fff', stern: 'url(#g2StarBlade)' };
  // Klinge – Griff bei 62,-112, Spitze bei 84,-252
  const sparkle = (x, y, r, c = '#fff') => `<path d="M${x},${y - r} Q${x + r * .2},${y - r * .2} ${x + r},${y} Q${x + r * .2},${y + r * .2} ${x},${y + r} Q${x - r * .2},${y + r * .2} ${x - r},${y} Q${x - r * .2},${y - r * .2} ${x},${y - r}Z" fill="${c}"/>`;
  function blade(id) {
    const f = BLADE[id] || BLADE.silber;
    let x = '';
    if (id === 'zuckerstange' || id === 'stern') {
      if (id === 'zuckerstange') {
        const cane = 'M66,-114 L81,-226 C84,-256 112,-262 116,-238 C118,-228 114,-220 108,-218';
        x += `<path d="${cane}" stroke="#c8303a" stroke-width="17" fill="none" stroke-linecap="round" opacity=".35"/>
          <path d="${cane}" stroke="#fdfaf6" stroke-width="14" fill="none" stroke-linecap="round"/>
          <path d="${cane}" stroke="#e2333b" stroke-width="14" fill="none" stroke-dasharray="9 9" stroke-dashoffset="3"/>
          <path d="M70,-120 L82,-222 C84,-246 100,-256 110,-246" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round" opacity=".75"/>
          <path d="${cane}" stroke="#3f9a52" stroke-width="2.5" fill="none" stroke-dasharray="2 16" stroke-dashoffset="-4" opacity=".8"/>`;
      }
      if (id === 'stern') x += `<circle cx="86" cy="-252" r="30" fill="url(#gGlow)" opacity=".8"/>
        <path d="M58,-118 L78,-232 L90,-230 L72,-114Z" fill="url(#g2StarBlade)" stroke="#c88a12" stroke-width="1.5"/><path d="M64,-122 L80,-228" stroke="#fff" stroke-width="2.5" opacity=".7"/>
        ${star5(86, -250, 20)}<path d="${'M86,-270 L91.8,-258 L105,-256.2 L95.4,-247 L97.8,-233.8 L86,-240 L74.2,-233.8 L76.6,-247 L67,-256.2 L80.2,-258Z'}" fill="none" stroke="#c88a12" stroke-width="2" stroke-linejoin="round"/>
        <circle cx="86" cy="-250" r="5" fill="#fff6c0"/>
        ${sparkle(112, -276, 7, '#fff6c0')}${sparkle(60, -240, 5, '#fff')}${sparkle(100, -196, 5, '#ffe58a')}${sparkle(56, -170, 4, '#fff6c0')}`;
      return x + `<path d="M44,-122 L84,-114" stroke="${id === 'zuckerstange' ? '#3f9a52' : 'url(#gGold)'}" stroke-width="9" stroke-linecap="round"/>
      <path d="M64,-112 L60,-92" stroke="#6b3f22" stroke-width="8" stroke-linecap="round"/><circle cx="59" cy="-88" r="6" fill="${id === 'zuckerstange' ? '#e2333b' : 'url(#gGold)'}"/>`;
    }
    if (id === 'koralle' || id === 'eis' || id === 'fantasie') {
      if (id === 'koralle') x += `<path d="M58,-118 L78,-238 L90,-236 L72,-114Z" fill="url(#g2Coral)"/>
        <path d="M66,-150 q-10,-4 -12,-14 M70,-182 q-10,-2 -14,-12 M82,-166 q10,-6 10,-16 M86,-204 q8,-4 8,-14" stroke="#ff8a7a" stroke-width="5" fill="none" stroke-linecap="round"/>
        <path d="M78,-238 Q82,-256 90,-236Z" fill="#ffc8bc"/>${[[68, -140], [74, -176], [80, -212]].map(([cx, cy]) => `<circle cx="${cx}" cy="${cy}" r="2.4" fill="#fff" opacity=".75"/>`).join('')}`;
      if (id === 'eis') x += `<path d="M60,-120 L76,-246 L96,-240 L76,-112Z" fill="#cfefff" opacity=".35"/><path d="M58,-118 L74,-228 L84,-260 L92,-232 L72,-114Z" fill="url(#g2Ice)"/>
        <path d="M65,-120 L80,-236 M70,-150 l-8,-8 M76,-190 l-8,-6 M80,-176 l10,-6" stroke="#fff" stroke-width="2.5" opacity=".85" stroke-linecap="round"/>
        ${sparkle(96, -226, 7)}${sparkle(56, -170, 5, '#e6fbff')}`;
      if (id === 'fantasie') x += `<path d="M54,-116 L74,-246 L98,-240 L80,-110Z" fill="#fff3b0" opacity=".45"/><path d="M58,-118 L78,-238 L90,-236 L72,-114Z" fill="url(#g2Rainbow)"/>
        <path d="M78,-238 L84,-254 L90,-236Z" fill="#fff8d0"/><path d="M64,-122 L80,-232" stroke="#fff" stroke-width="2.5" opacity=".7"/>
        ${sparkle(100, -246, 9, '#ffe45a')}${sparkle(56, -200, 6, '#fff')}${sparkle(98, -168, 5, '#c08aff')}${sparkle(62, -150, 4, '#7ee07a')}`;
      return x + `<path d="M44,-122 L84,-114" stroke="url(#gGold)" stroke-width="9" stroke-linecap="round"/>
      <path d="M64,-112 L60,-92" stroke="#6b3f22" stroke-width="8" stroke-linecap="round"/><circle cx="59" cy="-88" r="6" fill="${id === 'fantasie' ? '#c08aff' : 'url(#gGold)'}"/>`;
    }
    if (id === 'feuer') x += `<path d="M60,-120 L76,-246 L96,-240 L76,-112Z" fill="#ffb84d" opacity=".35"/>`;
    if (id === 'kristall') x += `<path d="M58,-118 L78,-238 L90,-236 L72,-114Z" fill="${f}" opacity=".92"/><path d="M66,-120 L82,-236 M74,-150 L86,-170" stroke="#ffffff" stroke-width="2.5" opacity=".8"/><path d="M78,-238 L84,-254 L90,-236Z" fill="#c8f6ff"/>`;
    else x += `<path d="M58,-118 L78,-238 L90,-236 L72,-114Z" fill="${f}"/><path d="M78,-238 L84,-252 L90,-236Z" fill="${id === 'feuer' ? '#ffe27a' : id === 'gold' ? '#fff0a8' : '#e8eef5'}"/><path d="M64,-122 L80,-232" stroke="#fff" stroke-width="2" opacity=".55"/>`;
    if (id === 'feuer') x += `<path d="M70,-160 q8,-10 4,-22 M80,-200 q6,-8 2,-18" stroke="#ffe27a" stroke-width="3" fill="none" stroke-linecap="round"/>`;
    x += `<path d="M44,-122 L84,-114" stroke="url(#gGold)" stroke-width="9" stroke-linecap="round"/>
      <path d="M64,-112 L60,-92" stroke="#6b3f22" stroke-width="8" stroke-linecap="round"/><circle cx="59" cy="-88" r="6" fill="url(#gGold)"/>`;
    return x;
  }

  // Schild in eigenen Koordinaten (-34..34, -40..50)
  function shieldArt(id, letter = 'M') {
    if (id === 'geist') return `<path d="M-38,44 V-6 C-38,-36 -20,-48 0,-48 C20,-48 38,-36 38,-6 V44 Q31.7,54 25.3,44 Q19,54 12.7,44 Q6.3,54 0,44 Q-6.3,54 -12.7,44 Q-19,54 -25.3,44 Q-31.7,54 -38,44Z" fill="url(#g2Ghost)" stroke="#a898d8" stroke-width="5" stroke-linejoin="round"/>
      <path d="M18,-42 C32,-34 36,-20 36,-6 V40 L26,44 C30,20 30,-20 18,-42Z" fill="#b8acdc" opacity=".4"/>
      <path d="M-26,-26 C-20,-38 -8,-42 2,-42" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round"/>
      <ellipse cx="-12" cy="-4" rx="6.5" ry="9" fill="#2a1c3a"/><ellipse cx="12" cy="-4" rx="6.5" ry="9" fill="#2a1c3a"/>
      <circle cx="-10" cy="-8" r="2.6" fill="#fff"/><circle cx="14" cy="-8" r="2.6" fill="#fff"/>
      <ellipse cx="-24" cy="10" rx="6" ry="4" fill="#f6a0c0" opacity=".75"/><ellipse cx="24" cy="10" rx="6" ry="4" fill="#f6a0c0" opacity=".75"/>
      <ellipse cx="0" cy="16" rx="6" ry="7" fill="#5a3a5a"/><ellipse cx="0" cy="19" rx="3.5" ry="3" fill="#f28b9a"/>`;
    if (id === 'schneestern') {
      let arms = '';
      for (let i = 0; i < 6; i++) arms += `<g transform="rotate(${i * 60})"><path d="M0,0 V-30 M0,-12 l-8,-8 M0,-12 l8,-8 M0,-22 l-6,-6 M0,-22 l6,-6" stroke-linecap="round" fill="none"/></g>`;
      return `<path d="${SHIELD}" fill="url(#g2Frost)" stroke="#e6f6ff" stroke-width="6"/><path d="M-26,-32 h52 v22 c0,26 -14,40 -26,46" stroke="#fff" stroke-width="2.5" fill="none" opacity=".45"/>
        <g transform="translate(0,4)"><g stroke="#2f6aa8" stroke-width="8">${arms}</g><g stroke="#ffffff" stroke-width="4">${arms}</g><circle r="6" fill="#fff" stroke="#2f6aa8" stroke-width="2.5"/></g>
        <path d="M-28,-34 l6,6 M22,24 l5,5" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".8"/>${sparkle(24, -26, 5, '#fff')}${sparkle(-22, 26, 4, '#fff')}`;
    }
    if (id === 'lebkuchen') {
      const heart = 'M0,48 C-30,26 -46,6 -44,-16 C-42,-36 -20,-44 0,-26 C20,-44 42,-36 44,-16 C46,6 30,26 0,48Z';
      return `<path d="${heart}" fill="url(#g2Ginger)" stroke="#7a4218" stroke-width="3"/>
        <g transform="scale(.8) translate(0,-2)"><path d="${heart}" fill="none" stroke="#fffaf0" stroke-width="5" stroke-dasharray="7 4" stroke-linecap="round"/></g>
        <path d="M-30,-20 C-28,-30 -18,-34 -10,-30" stroke="#f6c890" stroke-width="4" fill="none" stroke-linecap="round" opacity=".7"/>
        <path d="M-14,4 q7,-8 14,0 q7,-8 14,0" stroke="#fffaf0" stroke-width="4" fill="none" stroke-linecap="round"/>
        ${[[-22, -12, '#e2433b'], [22, -12, '#3f9a52'], [0, 22, '#4f86d6'], [-14, 16, '#ffd23f'], [14, 16, '#e2433b'], [0, -12, '#ffd23f']].map(([x, y, c]) => `<circle cx="${x}" cy="${y}" r="4.5" fill="${c}" stroke="#fff" stroke-width="1.2"/>`).join('')}`;
    }
    if (id === 'muschel') return `<path d="M0,48 C-14,46 -40,14 -42,-12 C-44,-34 -24,-46 0,-46 C24,-46 44,-34 42,-12 C40,14 14,46 0,48Z" fill="url(#g2Shell)" stroke="#c86a7a" stroke-width="4"/>
      ${[-32, -20, -8, 4, 16, 28].map((dx, i) => `<path d="M0,44 Q${dx * .6},0 ${dx + 2},-42" stroke="#d87888" stroke-width="3" fill="none" opacity=".75"/>`).join('')}
      <path d="M-30,-36 Q-14,-44 4,-44" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round" opacity=".7"/>
      <path d="M-14,40 l14,12 l14,-12z" fill="#e2808f"/>
      <circle cx="0" cy="22" r="13" fill="#fbf6ff" stroke="#c8b8d8" stroke-width="2"/><circle cx="-4" cy="18" r="4.5" fill="#fff"/><circle cx="0" cy="22" r="22" fill="url(#gGlow)" opacity=".5"/>`;
    if (id === 'runen') return `<circle cx="0" cy="2" r="44" fill="url(#g2Plank)" stroke="#8a94a2" stroke-width="6"/>
      ${[-26, -10, 8, 26].map(dx => `<path d="M${dx},${2 - Math.sqrt(44 * 44 - dx * dx) + 3} V${2 + Math.sqrt(44 * 44 - dx * dx) - 3}" stroke="#6b3f20" stroke-width="2.5" opacity=".7"/>`).join('')}
      <path d="M-30,-18 l6,-12 l6,12 M22,-24 v18 l8,-8 M-28,22 l10,10 l10,-10 M18,20 l8,12 M26,20 l-8,12" stroke="#2f6fa8" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
      <circle cx="0" cy="2" r="15" fill="url(#g2Iron)" stroke="#55606e" stroke-width="2.5"/><circle cx="-4" cy="-3" r="4" fill="#fff" opacity=".6"/>
      ${Array.from({ length: 8 }, (_, i) => { const a = i / 8 * Math.PI * 2; return `<circle cx="${(Math.cos(a) * 40).toFixed(1)}" cy="${(2 + Math.sin(a) * 40).toFixed(1)}" r="2.6" fill="#d8dde4"/>`; }).join('')}`;
    if (id === 'roemer') return `<path d="M-30,-48 Q0,-56 30,-48 V50 Q0,58 -30,50Z" fill="url(#g2Red)" stroke="url(#gGold)" stroke-width="5"/>
      <path d="M-20,-38 Q0,-44 20,-38 V40 Q0,46 -20,40Z" fill="none" stroke="#ffd56b" stroke-width="2.5" opacity=".8"/>
      <circle cx="0" cy="1" r="11" fill="url(#gGold)" stroke="#a86a0a" stroke-width="2"/>
      <path d="M-4,-12 l4,-18 l4,18 M-4,14 l4,18 l4,-18" fill="#ffd56b"/><path d="M-12,-4 C-22,-14 -22,-24 -16,-30 M12,-4 C22,-14 22,-24 16,-30 M-12,6 C-22,16 -22,26 -16,32 M12,6 C22,16 22,26 16,32" stroke="#ffd56b" stroke-width="3.5" fill="none" stroke-linecap="round"/>
      <path d="M-26,-42 Q-28,0 -26,44" stroke="#fff" stroke-width="3" fill="none" opacity=".3"/>`;
    if (id === 'feder') return `<path d="${SHIELD}" fill="#fbf6e8" stroke="url(#gGold)" stroke-width="6"/>
      <path d="M-4,38 C-6,10 0,-14 14,-30 C22,-10 14,14 -4,38Z" fill="#f0b429"/><path d="M-4,38 C2,10 8,-10 14,-30" stroke="#a86a0a" stroke-width="2.5" fill="none"/>
      <path d="M-2,20 l-12,-6 M0,8 l-12,-7 M4,-4 l-10,-8 M8,12 l10,-4 M10,0 l10,-6" stroke="#d08a12" stroke-width="2"/>`;
    if (id === 'regenbogen') return `<g clip-path="url(#g2ShieldClip)">${['#e2433b', '#f7a823', '#ffd23f', '#5cb85c', '#4f86d6', '#8a4bb0'].map((c, i) => `<rect x="-40" y="${-42 + i * 16}" width="80" height="17" fill="${c}"/>`).join('')}
      <path d="M-34,-40 h68 v20 h-68z" fill="#fff" opacity=".18"/></g><path d="${SHIELD}" fill="none" stroke="url(#gGold)" stroke-width="6"/>`;
    if (id === 'eren') return `<path d="${SHIELD}" fill="url(#g2Red)" stroke="url(#gGold)" stroke-width="6"/>
      <text x="0" y="12" text-anchor="middle" font-family="Andika, sans-serif" font-weight="700" font-size="44" fill="#ffe58a">E</text>`;
    if (id === 'rot') return `<path d="${SHIELD}" fill="url(#g2Red)" stroke="url(#gGold)" stroke-width="6"/>
      <circle cx="0" cy="2" r="22" fill="#d08a12"/>${Array.from({ length: 10 }, (_, i) => { const a = i / 10 * Math.PI * 2; return `<circle cx="${(Math.cos(a) * 20).toFixed(1)}" cy="${(2 + Math.sin(a) * 20).toFixed(1)}" r="7" fill="#e8a020"/>`; }).join('')}
      <circle cx="0" cy="2" r="14" fill="#ffd56b"/><circle cx="-5" cy="-1" r="2" fill="#5a3a10"/><circle cx="5" cy="-1" r="2" fill="#5a3a10"/><path d="M-3,5 h6 l-3,3z" fill="#7a3a1a"/><path d="M-5,10 q5,4 10,0" stroke="#7a3a1a" stroke-width="2" fill="none"/>`;
    return `<path d="${SHIELD}" fill="url(#gBlue)" stroke="url(#gGold)" stroke-width="6"/>
      <text x="0" y="12" text-anchor="middle" font-family="Andika, sans-serif" font-weight="700" font-size="44" fill="#ffe58a">${letter}</text>`;
  }

  /* ---------- Umhänge (hinter dem Körper, Schultern bei y=-150) ---------- */
  const CAPE = { rot: ['url(#g2Red)', '#f08a7a', '#8a1c18'], blau: ['url(#g2CapeBlue)', '#9cc4ff', '#1f3f88'], gruen: ['url(#g2GreenCape)', '#a6e08a', '#1f5a30'], stern: ['url(#g2CapeStar)', '#5a68b0', '#0e1436'],
    weihnacht: ['url(#g2Velvet)', '#ff9a8a', '#7e1216'], geist: ['url(#g2GhostCape)', '#ffffff', '#8a78c8'] };
  const star5 = (x, y, r, c = 'url(#gGold)') => `<path d="M${x},${y - r} L${x + r * .29},${y - r * .4} L${x + r * .95},${y - r * .31} L${x + r * .47},${y + r * .15} L${x + r * .59},${y + r * .81} L${x},${y + r * .5} L${x - r * .59},${y + r * .81} L${x - r * .47},${y + r * .15} L${x - r * .95},${y - r * .31} L${x - r * .29},${y - r * .4}Z" fill="${c}"/>`;
  function cape(id, w = 1) {
    const c = CAPE[id] || CAPE.rot;
    const L = -84 * w, R = 82 * w;
    let x = `<path d="M-40,-152 C-62,-120 ${L},-50 ${L - 4},-4 Q${L * .5},6 -6,-2 Q${R * .5},6 ${R + 2},-4 C${R},-50 62,-120 42,-152 Q0,-166 -40,-152Z" fill="${c[0]}"/>
      <path d="M-40,-152 C-62,-120 ${L},-50 ${L - 4},-4 Q${L * .8},0 ${L * .7},0 C${L * .6},-60 -50,-118 -32,-150Z" fill="${c[1]}" opacity=".45"/>
      <path d="M${R * .55},-120 C${R * .8},-80 ${R * .95},-40 ${R + 2},-4 Q${R * .85},0 ${R * .75},0 C${R * .7},-50 ${R * .55},-90 ${R * .4},-130Z" fill="${c[2]}" opacity=".35"/>
      <path d="M${L * .55},-8 q4,-40 0,-90 M${R * .5},-8 q-4,-40 0,-90" stroke="${c[2]}" stroke-width="3" fill="none" opacity=".35"/>`;
    if (id === 'geist') {
      const bumps = Array.from({ length: 11 }, (_, i) => { const t = i / 10, bx = (L - 4) + t * (R + 6 - L), by = 4 - Math.abs(t - .5) * 6; return `<circle cx="${bx.toFixed(1)}" cy="${by.toFixed(1)}" r="9" fill="${c[0]}"/>`; }).join('');
      const face = (fx0, fy) => `<g transform="translate(${fx0.toFixed(1)},${fy})"><ellipse cx="-4" cy="0" rx="2.4" ry="3.2" fill="#5a4a8a"/><ellipse cx="4" cy="0" rx="2.4" ry="3.2" fill="#5a4a8a"/><path d="M-2.5,5 q2.5,2.5 5,0" stroke="#5a4a8a" stroke-width="1.6" fill="none" stroke-linecap="round"/></g>`;
      x = `<g opacity=".95">${x}${bumps}</g>` + face(L * .78, -26) + face(L * .45, -18) + face(R * .45, -18) + face(R * .78, -26)
        + sparkle(Math.round(L * .6), -90, 6, '#fff') + sparkle(Math.round(R * .62), -70, 5, '#fff') + sparkle(Math.round(L * .4), -56, 4, '#e4dcff') + sparkle(Math.round(R * .3), -116, 4, '#fff');
    }
    if (id === 'weihnacht') {
      const hem = `M${L - 4},-4 Q${L * .5},6 -6,-2 Q${R * .5},6 ${R + 2},-4`;
      x += `<path d="${hem}" stroke="#e8e8f0" stroke-width="18" fill="none" stroke-linecap="round"/><path d="${hem}" stroke="#fff" stroke-width="12" fill="none" stroke-linecap="round"/>
        ${Array.from({ length: 9 }, (_, i) => { const t = i / 8, bx = (L - 4) + t * (R + 6 - L), by = -3 + (1 - Math.abs(t - .5) * 2) * 3; return `<circle cx="${bx.toFixed(1)}" cy="${by.toFixed(1)}" r="7" fill="#fff"/>`; }).join('')}
        <path d="M-40,-152 C-62,-120 ${L},-50 ${L - 4},-4" stroke="#fff" stroke-width="7" fill="none" stroke-linecap="round" opacity=".9"/>
        <circle cx="-42" cy="-150" r="11" fill="#fff"/><circle cx="44" cy="-150" r="11" fill="#fff"/>
        ${[[L * .6, -60], [R * .55, -80], [L * .35, -110]].map(([sx, sy]) => star5(Math.round(sx), sy, 6, '#ffd23f')).join('')}`;
    }
    if (id === 'stern') x += [[L * .7, -40, 9], [L * .45, -100, 7], [R * .7, -50, 8], [R * .55, -110, 6], [L * .3, -20, 6], [R * .35, -24, 7], [L * .8, -78, 5], [R * .85, -86, 5]].map(([sx, sy, r]) => star5(Math.round(sx), sy, r)).join('');
    return x;
  }

  /* ---------- Maxi mit Ausrüstung ---------- */
  F.maxi = (o = {}) => {
    const eq = Object.assign({ helm: 'silber', sword: 'silber', shield: 'blau' }, o.eq || {});
    const sw = o.pose === 'attack' ? 55 : o.pose === 'cheer' ? -20 : 0;
    return `
    <ellipse cx="0" cy="0" rx="70" ry="12" fill="#000" opacity=".2"/>
    ${eq.cape ? cape(eq.cape) : `<path d="M-36,-150 C-70,-110 -82,-40 -66,-6 L20,-6 C14,-60 14,-120 24,-150Z" fill="url(#gBlue)"/>
    <path d="M-36,-150 C-56,-110 -62,-60 -56,-6 L-66,-6 C-82,-40 -70,-110 -36,-150Z" fill="#7fb0ff" opacity=".5"/>`}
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
      ${blade(eq.sword)}
    </g>
    <g transform="translate(-44,-104)">${shieldArt(eq.shield, 'M')}</g>
    ${helmBack(eq.helm)}
    <ellipse cx="12" cy="-192" rx="31" ry="33" fill="#f6c9a6"/>
    <path d="M-16,-212 q14,-18 32,-10 q10,-10 22,0 q-8,-14 -26,-14 q-20,0 -28,24z" fill="#8a5a2e"/>
    ${helmRim(eq.helm)}
    <ellipse cx="2" cy="-190" rx="5" ry="6.5" fill="#2a1c10"/><ellipse cx="24" cy="-190" rx="5" ry="6.5" fill="#2a1c10"/>
    <circle cx="4" cy="-192" r="1.8" fill="#fff"/><circle cx="26" cy="-192" r="1.8" fill="#fff"/>
    <circle cx="-6" cy="-176" r="6" fill="#f28b82" opacity=".6"/><circle cx="34" cy="-176" r="6" fill="#f28b82" opacity=".6"/>
    <path d="M4,-174 q9,10 18,0" stroke="#7a2e1e" stroke-width="3.5" fill="#fff" stroke-linecap="round"/>`;
  };

  /* ---------- Ritter Eren ---------- */
  F.eren = (o = {}) => {
    const sw = o.pose === 'cheer' ? -30 : o.pose === 'attack' ? 55 : 0;
    const eq = Object.assign({ helm: 'eren', sword: 'silber', shield: 'eren', cape: null }, o.eq || window.G?.P?.ereneq || {});
    return `
    <ellipse cx="0" cy="0" rx="70" ry="12" fill="#000" opacity=".2"/>
    ${eq.cape ? cape(eq.cape) : `<path d="M-36,-150 C-72,-110 -84,-40 -68,-6 L20,-6 C14,-60 14,-120 24,-150Z" fill="url(#g2GreenCape)"/>
    <path d="M-36,-150 C-56,-110 -62,-60 -58,-6 L-68,-6 C-84,-40 -72,-110 -36,-150Z" fill="#a6e08a" opacity=".45"/>`}
    <rect x="-30" y="-72" width="24" height="62" rx="9" fill="url(#g2Bronze)"/>
    <rect x="6" y="-72" width="24" height="62" rx="9" fill="url(#g2Bronze)"/>
    <path d="M-36,-16 h32 v10 q0,6 -6,6 h-30 q-6,0 -4,-8z" fill="#4a2e18"/>
    <path d="M2,-16 h30 q12,4 12,10 q0,6 -6,6 h-36z" fill="#4a2e18"/>
    <path d="M-42,-150 Q-48,-100 -40,-62 L40,-62 Q48,-100 42,-150 Q0,-166 -42,-150Z" fill="url(#g2Bronze)"/>
    <path d="M-28,-144 L28,-144 L32,-62 L0,-48 L-32,-62Z" fill="url(#g2GreenCape)"/>
    <circle cx="0" cy="-112" r="12" fill="url(#gGold)"/><path d="M0,-120 v16 M-8,-112 h16" stroke="#1f6a34" stroke-width="3"/>
    <rect x="-40" y="-76" width="80" height="10" rx="4" fill="#4a2e18"/><rect x="-7" y="-78" width="14" height="14" rx="3" fill="url(#gGold)"/>
    <g transform="rotate(${sw} 34 -138)">
      <path d="M30,-146 q24,4 30,30" stroke="url(#g2Bronze)" stroke-width="20" fill="none" stroke-linecap="round"/>
      <circle cx="62" cy="-112" r="11" fill="#b9783a"/>
      ${blade(eq.sword)}
    </g>
    <g transform="translate(-44,-104)">${shieldArt(eq.shield, 'E')}</g>
    ${helmBack(eq.helm)}
    <ellipse cx="12" cy="-192" rx="31" ry="33" fill="#e8b48a"/>
    <path d="M-18,-206 q6,-22 30,-20 q22,-2 30,16 q-10,-8 -18,-6 q-4,-8 -14,-4 q-12,-4 -28,14z" fill="#2a1a12"/>
    ${helmRim(eq.helm)}
    <path d="M-4,-202 l10,-3 M18,-205 l10,3" stroke="#2a1a12" stroke-width="3" stroke-linecap="round"/>
    <ellipse cx="2" cy="-190" rx="5" ry="6" fill="#2a1c10"/><ellipse cx="24" cy="-190" rx="5" ry="6" fill="#2a1c10"/>
    <circle cx="4" cy="-192" r="1.8" fill="#fff"/><circle cx="26" cy="-192" r="1.8" fill="#fff"/>
    ${[[-4, -180], [0, -176], [28, -180], [32, -176]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="1.6" fill="#b06a3a"/>`).join('')}
    <path d="M2,-172 q11,12 22,0" stroke="#7a2e1e" stroke-width="3.5" fill="#fff" stroke-linecap="round"/>`;
  };

  /* ---------- Michi, Maxis kleiner Bruder: als Wichtel oder als Engelchen ---------- */
  F.michi = (o = {}) => {
    const engel = o.kind === 'engel', up = o.pose === 'cheer';
    const robe = engel ? '#fffaf0' : '#3f9a50', robeD = engel ? '#e6dcc4' : '#2a6e38';
    const skin = '#f6c9a6';
    const arm = (sx) => up
      ? `<path d="M${sx * 22},-104 Q${sx * 40},-124 ${sx * 44},-152" stroke="${robe}" stroke-width="15" fill="none" stroke-linecap="round"/><circle cx="${sx * 45}" cy="-157" r="8" fill="${skin}"/>`
      : `<path d="M${sx * 22},-104 Q${sx * 34},-84 ${sx * 34},-64" stroke="${robe}" stroke-width="15" fill="none" stroke-linecap="round"/><circle cx="${sx * 34}" cy="-59" r="8" fill="${skin}"/>`;
    const wings = engel ? `
      <path d="M-14,-104 C-56,-146 -88,-120 -78,-82 C-64,-90 -52,-86 -40,-94 C-46,-80 -34,-74 -20,-84Z" fill="#fff" stroke="#d8d0bc" stroke-width="2.5"/>
      <path d="M-30,-104 C-52,-118 -66,-112 -70,-98" stroke="#d8d0bc" stroke-width="2" fill="none"/>
      <path d="M14,-104 C56,-146 88,-120 78,-82 C64,-90 52,-86 40,-94 C46,-80 34,-74 20,-84Z" fill="#fff" stroke="#d8d0bc" stroke-width="2.5"/>
      <path d="M30,-104 C52,-118 66,-112 70,-98" stroke="#d8d0bc" stroke-width="2" fill="none"/>` : '';
    const feet = engel
      ? `<rect x="-18" y="-40" width="13" height="30" rx="6" fill="${skin}"/><rect x="5" y="-40" width="13" height="30" rx="6" fill="${skin}"/>
         <ellipse cx="-12" cy="-9" rx="10" ry="5" fill="#e8c9a0"/><ellipse cx="12" cy="-9" rx="10" ry="5" fill="#e8c9a0"/>`
      : `<rect x="-20" y="-42" width="15" height="34" rx="6" fill="#8a2a2a"/><rect x="5" y="-42" width="15" height="34" rx="6" fill="#8a2a2a"/>
         <path d="M-28,-14 q0,-10 12,-10 h10 v16 h-18 q-6,0 -4,-6z" fill="#6b3f22"/><path d="M4,-24 h10 q14,0 14,10 q0,6 -6,6 h-18z" fill="#6b3f22"/>`;
    const body = `
      ${wings}
      ${feet}
      <path d="M-26,-114 Q-42,-66 -40,-34 Q0,-24 40,-34 Q42,-66 26,-114 Q0,-124 -26,-114Z" fill="${robe}"/>
      <path d="M-26,-114 Q-42,-66 -40,-34 Q-30,-31 -24,-31 Q-28,-70 -14,-118Z" fill="${robeD}" opacity=".6"/>
      ${engel
        ? `<path d="M-40,-36 Q0,-26 40,-36" stroke="url(#gGold)" stroke-width="5" fill="none"/><path d="M-18,-116 Q0,-104 18,-116" stroke="url(#gGold)" stroke-width="5" fill="none"/>`
        : `<rect x="-34" y="-70" width="68" height="9" rx="4" fill="#6b3f22"/><rect x="-6" y="-72" width="12" height="13" rx="3" fill="url(#gGold)"/>
           <circle cx="0" cy="-96" r="4" fill="#ffe58a"/><circle cx="0" cy="-84" r="4" fill="#ffe58a"/>`}
      ${arm(-1)}${arm(1)}
      ${engel && !up ? `<path d="M34,-62 L48,-104" stroke="#c88a12" stroke-width="4" stroke-linecap="round"/><path d="M48,-116 l3.5,7 7.5,1 -5.5,5 1.5,7.5 -7,-3.5 -7,3.5 1.5,-7.5 -5.5,-5 7.5,-1z" fill="#ffd23f" stroke="#c88a12" stroke-width="1.5"/>` : ''}
      <circle cx="-33" cy="-146" r="7" fill="${skin}"/><circle cx="33" cy="-146" r="7" fill="${skin}"/>
      <ellipse cx="0" cy="-148" rx="34" ry="35" fill="${skin}"/>
      ${engel
        ? `${[[-24, -172], [-12, -180], [2, -183], [16, -180], [27, -171], [-30, -160], [31, -158]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="10" fill="#f2c94c"/>`).join('')}
           <circle cx="-6" cy="-182" r="4" fill="#fff3b0" opacity=".8"/>`
        : `<path d="M-30,-160 q8,10 16,2 q6,8 14,0 q8,8 16,0 q8,8 14,-2" fill="#8a5a2e"/>`}
      <ellipse cx="-11" cy="-147" rx="5" ry="6.5" fill="#2a1c10"/><ellipse cx="11" cy="-147" rx="5" ry="6.5" fill="#2a1c10"/>
      <circle cx="-9" cy="-149" r="1.8" fill="#fff"/><circle cx="13" cy="-149" r="1.8" fill="#fff"/>
      <circle cx="-21" cy="-133" r="7" fill="#f28b82" opacity=".6"/><circle cx="21" cy="-133" r="7" fill="#f28b82" opacity=".6"/>
      <ellipse cx="0" cy="-138" rx="4" ry="3" fill="#e8a888"/>
      <path d="M-8,-129 q8,9 16,0" stroke="#7a2e1e" stroke-width="3" fill="#fff" stroke-linecap="round"/>
      ${engel
        ? `<ellipse cx="0" cy="-200" rx="30" ry="9" fill="#fff6b0" opacity=".5"/><ellipse cx="0" cy="-200" rx="24" ry="7" fill="none" stroke="url(#gGold)" stroke-width="6"/>`
        : `<path d="M-38,-160 Q-34,-204 -4,-232 Q24,-254 54,-240 Q36,-238 26,-218 Q36,-192 38,-160Z" fill="#d93a3a"/>
           <path d="M-38,-160 Q-34,-204 -4,-232 Q-14,-200 -18,-160Z" fill="#a52424" opacity=".7"/>
           <rect x="-42" y="-170" width="84" height="15" rx="7" fill="#fffaf0"/><circle cx="56" cy="-240" r="10" fill="#fffaf0"/>`}`;
    return `<ellipse cx="0" cy="0" rx="${engel ? 32 : 42}" ry="${engel ? 7 : 9}" fill="#000" opacity="${engel ? .14 : .2}"/>
      ${engel ? `<g transform="translate(0,-18)">${body}</g>` : body}`;
  };

  /* ---------- Hexe Wanda ---------- */
  F.hexe = (o = {}) => {
    const m = o.mood || 'angry';
    const brows = m === 'angry' ? `<path d="M-52,-262 l20,8 M-18,-256 l18,-8" stroke="#5a2a1a" stroke-width="6" stroke-linecap="round"/>`
      : m === 'sad' ? `<path d="M-52,-258 l20,-6 M-16,-264 l18,6" stroke="#5a2a1a" stroke-width="5" stroke-linecap="round"/>`
        : `<path d="M-52,-262 q10,-8 20,-2 M-16,-264 q10,-6 18,2" stroke="#5a2a1a" stroke-width="5" fill="none" stroke-linecap="round"/>`;
    const mouth = m === 'happy' ? `<path d="M-46,-212 q16,18 34,0z" fill="#7a1a2a"/><path d="M-42,-211 h26" stroke="#fff" stroke-width="4"/>`
      : m === 'sad' ? `<path d="M-42,-206 q12,-10 26,0" stroke="#5a1a1a" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M-50,-236 q-4,10 0,14 q4,-4 0,-14z" fill="#7fc8f0"/>`
        : `<path d="M-44,-208 q14,-8 28,2" stroke="#5a1a1a" stroke-width="4" fill="none" stroke-linecap="round"/>`;
    const flowers = m === 'happy' ? [[-58, -312, '#f25c78'], [-34, -318, '#ffd23f'], [-8, -312, '#7fd8ff']].map(([x, y, c]) => `<circle cx="${x}" cy="${y}" r="9" fill="${c}"/><circle cx="${x}" cy="${y}" r="3.5" fill="#f7b32b"/>`).join('') : '';
    const broomFl = m === 'happy' ? [[-108, -40, '#f25c78'], [-92, -30, '#ffd23f'], [-120, -26, '#ffffff']].map(([x, y, c]) => `<circle cx="${x}" cy="${y}" r="7" fill="${c}"/><circle cx="${x}" cy="${y}" r="2.6" fill="#f7b32b"/>`).join('') : '';
    return `
    <ellipse cx="0" cy="0" rx="90" ry="13" fill="#000" opacity=".2"/>
    <path d="M-100,-250 L-96,-30" stroke="url(#gWood)" stroke-width="9" stroke-linecap="round"/>
    <path d="M-96,-40 l-30,40 l20,4 l12,-14 l2,16 l14,-2 l0,-18 l12,14 l12,-6z" fill="#e8c46a"/>
    <path d="M-110,-8 l6,-26 M-98,-4 l2,-28 M-86,-6 l-2,-26" stroke="#b08a3a" stroke-width="3"/>
    ${broomFl}
    <path d="M-30,-8 h22 v8 h-30z M14,-8 h24 l8,8 h-34z" fill="#2a1a2a"/>
    <path d="M-46,-190 C-70,-120 -84,-50 -76,-6 L76,-6 C84,-50 66,-120 42,-190 Q0,-206 -46,-190Z" fill="#7a3fa0"/>
    <path d="M10,-196 C40,-130 60,-60 60,-6 L76,-6 C84,-50 66,-120 42,-190Z" fill="#3d1858" opacity=".55"/>
    <path d="M-76,-6 C-70,-20 -50,-14 -40,-24 C-30,-12 -12,-22 0,-12 C14,-22 30,-12 40,-22 C52,-12 66,-20 76,-6Z" fill="#5b2a7a"/>
    <path d="M-30,-120 h56" stroke="#2f8a46" stroke-width="10" stroke-linecap="round"/><rect x="-6" y="-128" width="14" height="16" rx="3" fill="url(#gGold)"/>
    <path d="M-40,-178 C-66,-150 -88,-110 -98,-90" stroke="#7a3fa0" stroke-width="22" stroke-linecap="round" fill="none"/>
    <circle cx="-98" cy="-92" r="11" fill="#9cc88a"/>
    <path d="M38,-176 C60,-150 66,-120 56,-96" stroke="#5b2a7a" stroke-width="22" stroke-linecap="round" fill="none"/><circle cx="56" cy="-94" r="11" fill="#8ab878"/>
    <path d="M-8,-208 C30,-210 44,-180 36,-150 C30,-176 14,-196 -8,-196Z" fill="#e2702a"/>
    <path d="M-62,-208 C-86,-210 -96,-180 -90,-160 C-82,-180 -72,-196 -56,-196Z" fill="#e2702a"/>
    <ellipse cx="-30" cy="-236" rx="40" ry="42" fill="#a8d494"/>
    <ellipse cx="-12" cy="-226" rx="14" ry="22" fill="#8ab878" opacity=".55"/>
    ${brows}
    <ellipse cx="-42" cy="-244" rx="6" ry="7" fill="#2a1a2a"/><ellipse cx="-12" cy="-244" rx="6" ry="7" fill="#2a1a2a"/>
    <circle cx="-44" cy="-246" r="2" fill="#fff"/><circle cx="-14" cy="-246" r="2" fill="#fff"/>
    <path d="M-30,-238 C-44,-232 -62,-226 -68,-218 C-56,-216 -40,-220 -28,-226Z" fill="#8fc07a"/>
    <circle cx="-58" cy="-224" r="3.5" fill="#6a9a5a"/>
    <circle cx="-56" cy="-222" r="6" fill="#f28b82" opacity=".45"/><circle cx="-6" cy="-222" r="6" fill="#f28b82" opacity=".45"/>
    ${mouth}
    <ellipse cx="-30" cy="-276" rx="70" ry="14" fill="#5b2a7a"/>
    <path d="M-66,-282 C-56,-330 -40,-380 -10,-400 C0,-404 10,-398 22,-376 C8,-384 0,-378 -6,-370 C-12,-340 -4,-306 8,-282Z" fill="#7a3fa0"/>
    <path d="M-6,-370 C-12,-340 -4,-306 8,-282 L-12,-282 C-20,-310 -22,-344 -6,-370Z" fill="#3d1858" opacity=".45"/>
    <path d="M-64,-290 h70 v10 h-70z" fill="#2f8a46"/><rect x="-36" y="-292" width="14" height="14" rx="2" fill="url(#gGold)"/>
    ${flowers}`;
  };

  /* ---------- Oger Olaf ---------- */
  F.oger = (o = {}) => {
    const m = o.mood || 'angry';
    const skin = '#d9894a', skinD = '#a8602a', skinL = '#f0aa6a';
    const brows = m === 'angry' ? `<path d="M-70,-322 l26,12 M-24,-312 l24,-12" stroke="#4a2a14" stroke-width="11" stroke-linecap="round"/>`
      : m === 'sad' ? `<path d="M-70,-314 l24,-8 M-22,-322 l22,8" stroke="#4a2a14" stroke-width="10" stroke-linecap="round"/>`
        : `<path d="M-70,-320 q12,-10 24,-2 M-22,-322 q12,-8 22,2" stroke="#4a2a14" stroke-width="10" fill="none" stroke-linecap="round"/>`;
    const mouth = m === 'happy' ? `<path d="M-66,-262 q30,26 60,0 q-30,8 -60,0z" fill="#6a1a1a"/><path d="M-46,-258 l5,-12 l5,12z" fill="#fff8e6"/>`
      : m === 'sad' ? `<path d="M-62,-256 q26,-16 52,0" stroke="#5a1a1a" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M-44,-262 l4,-12 l4,12z" fill="#fff8e6"/><path d="M-76,-292 q-5,12 0,16 q5,-4 0,-16z" fill="#7fc8f0"/>`
        : `<path d="M-64,-258 q28,-8 56,4" stroke="#5a1a1a" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M-46,-260 l6,-16 l6,16z" fill="#fff8e6"/>`;
    const hand = m === 'angry'
      ? `<path d="M-120,-140 L-150,-330 C-154,-356 -120,-364 -112,-338 L-100,-140Z" fill="url(#gWood)"/><circle cx="-136" cy="-300" r="6" fill="#5a3a1a"/><circle cx="-124" cy="-262" r="5" fill="#5a3a1a"/>`
      : m === 'happy'
        ? `<g transform="translate(-118,-190)"><circle cx="0" cy="0" r="24" fill="#e2433b"/><path d="M0,-22 q2,-12 8,-16" stroke="#6b3f20" stroke-width="4" fill="none"/><ellipse cx="12" cy="-30" rx="9" ry="5" fill="#4f9a4a"/><circle cx="-8" cy="-8" r="6" fill="#fff" opacity=".5"/></g>` : '';
    return `
    <ellipse cx="0" cy="0" rx="130" ry="16" fill="#000" opacity=".22"/>
    <rect x="-80" y="-100" width="58" height="100" rx="24" fill="${skin}"/><rect x="22" y="-100" width="58" height="100" rx="24" fill="${skinD}"/>
    <path d="M-88,-8 h70 v8 h-74z M18,-8 h70 l6,8 h-76z" fill="#5a3a1a"/>
    <ellipse cx="0" cy="-178" rx="122" ry="112" fill="${skin}"/>
    <path d="M40,-280 C120,-240 130,-120 70,-72 C110,-130 100,-230 40,-280Z" fill="${skinD}" opacity=".6"/>
    <ellipse cx="-20" cy="-150" rx="80" ry="72" fill="${skinL}" opacity=".55"/>
    <path d="M-110,-110 C-70,-64 70,-64 110,-110 L104,-80 C70,-50 -70,-50 -104,-80Z" fill="#7a5a2a"/>
    <path d="M-104,-96 h208" stroke="#4a3416" stroke-width="7"/>
    <path d="M-96,-230 C-60,-200 -40,-150 -44,-104 L-70,-100 C-72,-150 -90,-190 -110,-214Z" fill="#7a5a2a"/>
    <path d="M-96,-230 C-60,-200 -40,-150 -44,-104" stroke="#4a3416" stroke-width="4" fill="none"/>
    ${hand}
    <path d="M-100,-230 C-140,-200 -140,-160 -118,-140" stroke="${skin}" stroke-width="44" stroke-linecap="round" fill="none"/>
    <path d="M100,-236 C140,-200 144,-160 124,-130" stroke="${skinD}" stroke-width="44" stroke-linecap="round" fill="none"/>
    <circle cx="-36" cy="-286" r="66" fill="${skin}"/>
    <path d="M10,-330 a66,66 0 0 1 10,90 a60,60 0 0 0 -10,-90z" fill="${skinD}" opacity=".6"/>
    <circle cx="16" cy="-300" r="14" fill="${skinD}"/><circle cx="16" cy="-300" r="7" fill="#a8502a"/>
    <path d="M-40,-352 q6,-16 0,-26 q14,8 10,24" fill="#4a2a14"/>
    ${brows}
    <circle cx="-56" cy="-298" r="8" fill="#fff"/><circle cx="-14" cy="-298" r="8" fill="#fff"/>
    <circle cx="-58" cy="-296" r="5" fill="#1a1a10"/><circle cx="-16" cy="-296" r="5" fill="#1a1a10"/>
    <ellipse cx="-38" cy="-278" rx="15" ry="12" fill="${skinD}"/><circle cx="-44" cy="-276" r="3" fill="#6a3a1a"/><circle cx="-32" cy="-276" r="3" fill="#6a3a1a"/>
    <circle cx="-74" cy="-268" r="8" fill="#e86a5a" opacity=".4"/>
    ${mouth}`;
  };

  /* ---------- Greif Gustav ---------- */
  F.greif = (o = {}) => {
    const happy = o.mood === 'happy';
    const fur = '#d8a24a', furD = '#a8702a', wing = '#b07a3a', wingD = '#7a4a1a';
    const wings = happy
      ? `<path d="M-20,-150 C40,-190 120,-180 150,-130 C110,-120 60,-100 0,-100Z" fill="${wing}"/>
         ${[0, 1, 2, 3].map(i => `<path d="M${20 + i * 30},-${150 - i * 8} q12,22 2,44" stroke="${wingD}" stroke-width="3" fill="none"/>`).join('')}`
      : `<path d="M10,-170 C-10,-260 30,-330 90,-340 C80,-300 110,-280 100,-250 C130,-270 150,-250 140,-220 C160,-220 170,-190 150,-170Z" fill="${wing}"/>
         <path d="M40,-190 C60,-250 80,-290 90,-340 M70,-180 C100,-220 120,-240 140,-220 M90,-172 C120,-190 140,-190 150,-170" stroke="${wingD}" stroke-width="4" fill="none"/>`;
    const body = happy
      ? `<path d="M180,-60 C230,-70 240,-130 210,-160 C232,-120 216,-80 176,-76Z" fill="${furD}"/><path d="M205,-170 l14,-10 l2,18z" fill="#6b4a2a"/>
         <ellipse cx="40" cy="-80" rx="150" ry="74" fill="${fur}"/>
         <ellipse cx="20" cy="-100" rx="110" ry="40" fill="#ecc07a" opacity=".55"/>
         <ellipse cx="140" cy="-24" rx="40" ry="24" fill="${furD}"/>
         <path d="M-70,-40 l-4,40 M-40,-40 l0,40" stroke="#e8a830" stroke-width="16" stroke-linecap="round"/>
         <path d="M-90,0 h30 M-56,0 h30" stroke="#e8a830" stroke-width="8" stroke-linecap="round"/>`
      : `<path d="M150,-130 C210,-140 230,-210 200,-240 C222,-196 206,-158 146,-146Z" fill="${furD}"/><path d="M195,-250 l14,-10 l2,18z" fill="#6b4a2a"/>
         <rect x="80" y="-120" width="34" height="120" rx="14" fill="${furD}"/><rect x="-70" y="-120" width="30" height="110" rx="12" fill="#e8a830"/>
         <ellipse cx="30" cy="-140" rx="130" ry="64" fill="${fur}"/>
         <ellipse cx="10" cy="-160" rx="100" ry="32" fill="#ecc07a" opacity=".55"/>
         <rect x="120" y="-110" width="34" height="110" rx="14" fill="${fur}"/><rect x="-30" y="-110" width="30" height="104" rx="12" fill="#f0b840"/>
         <path d="M-34,-4 l-10,6 M-20,-4 v8 M-6,-4 l10,6" stroke="#8a5a10" stroke-width="4" stroke-linecap="round"/>
         <ellipse cx="137" cy="-4" rx="22" ry="8" fill="${furD}"/>`;
    const hy = happy ? -170 : -230, hx = happy ? -86 : -100;
    const eyes = happy
      ? `<path d="M${hx - 18},${hy - 8} q8,-8 16,0" stroke="#2a1a10" stroke-width="4" fill="none" stroke-linecap="round"/>`
      : `<circle cx="${hx - 10}" cy="${hy - 8}" r="9" fill="#fff8d8"/><circle cx="${hx - 12}" cy="${hy - 7}" r="5" fill="#2a1a10"/><circle cx="${hx - 13}" cy="${hy - 9}" r="1.8" fill="#fff"/>
         <path d="M${hx - 26},${hy - 26} l26,10" stroke="#5a3a1a" stroke-width="6" stroke-linecap="round"/>`;
    return `
    <ellipse cx="30" cy="0" rx="170" ry="15" fill="#000" opacity=".2"/>
    ${happy ? '' : wings}
    ${body}
    ${happy ? wings : ''}
    <path d="M${hx + 30},${hy + 70} C${hx + 10},${hy + 20} ${hx + 20},${hy - 10} ${hx + 50},${hy + 10} C${hx + 80},${hy + 40} ${hx + 90},${hy + 80} ${hx + 70},${hy + 100}Z" fill="#f4f0e6"/>
    <circle cx="${hx}" cy="${hy}" r="44" fill="#f8f4ea"/>
    <path d="M${hx + 20},${hy - 40} a44,44 0 0 1 20,50 a40,40 0 0 0 -20,-50z" fill="#d8d0c0"/>
    <path d="M${hx + 10},${hy - 44} l10,-22 l8,24z M${hx + 26},${hy - 36} l16,-16 l2,22z" fill="#f8f4ea"/>
    <path d="M${hx - 34},${hy - 10} C${hx - 70},${hy - 10} ${hx - 80},${hy + 10} ${hx - 70},${hy + 30} C${hx - 62},${hy + 16} ${hx - 52},${hy + 12} ${hx - 34},${hy + 14}Z" fill="#f2a823"/>
    <path d="M${hx - 70},${hy + 30} C${hx - 62},${hy + 16} ${hx - 52},${hy + 12} ${hx - 34},${hy + 14}" stroke="#b8700a" stroke-width="3" fill="none"/>
    ${happy ? `<path d="M${hx - 44},${hy + 22} q10,8 18,-2" stroke="#b8700a" stroke-width="3" fill="none"/>` : ''}
    ${eyes}
    ${happy ? `<circle cx="${hx - 6}" cy="${hy + 10}" r="7" fill="#f28b82" opacity=".5"/><path d="M${hx - 70},${hy - 70} c-6,-10 -20,-4 -14,6 l14,14 l14,-14 c6,-10 -8,-16 -14,-6z" fill="#e2433b"/>` : ''}`;
  };

  /* ---------- Kätzchen Mimi ---------- */
  F.mimi = (o = {}) => `
    <ellipse cx="0" cy="0" rx="44" ry="8" fill="#000" opacity=".2"/>
    <path d="M26,-14 C66,-10 70,-50 52,-70 C64,-44 52,-26 24,-26Z" fill="#e8902a"/>
    <ellipse cx="0" cy="-30" rx="32" ry="30" fill="#f2a23a"/>
    <path d="M-18,-48 q8,10 0,22 M16,-50 q8,10 0,22" stroke="#d07a1a" stroke-width="4" fill="none"/>
    <ellipse cx="4" cy="-24" rx="16" ry="20" fill="#fbd6a0"/>
    <ellipse cx="-14" cy="-4" rx="11" ry="7" fill="#fbd6a0"/><ellipse cx="14" cy="-4" rx="11" ry="7" fill="#fbd6a0"/>
    <circle cx="4" cy="-78" r="28" fill="#f2a23a"/>
    <path d="M-18,-92 l-6,-28 l22,16z M26,-92 l6,-28 l-22,16z" fill="#f2a23a"/><path d="M-16,-96 l-3,-16 l12,10z M24,-96 l3,-16 l-12,10z" fill="#f7b8b8"/>
    <ellipse cx="-6" cy="-82" rx="6" ry="8" fill="#2a4a2a"/><ellipse cx="16" cy="-82" rx="6" ry="8" fill="#2a4a2a"/>
    <circle cx="-4" cy="-85" r="2.4" fill="#fff"/><circle cx="18" cy="-85" r="2.4" fill="#fff"/>
    <path d="M1,-70 l4,4 l4,-4z" fill="#e86a7a"/><path d="M5,-66 q-6,6 -10,2 M5,-66 q6,6 10,2" stroke="#7a3a1a" stroke-width="2" fill="none"/>
    <path d="M-22,-70 h-16 M-22,-66 l-14,4 M32,-70 h16 M32,-66 l14,4" stroke="#7a4a2a" stroke-width="1.5"/>
    <path d="M-12,-54 l16,6 l16,-6 l-2,12 l-14,-4 l-14,4z" fill="#e2433b"/><circle cx="4" cy="-48" r="5" fill="#c4272b"/>
    ${o.pose === 'cheer' ? [[-40, -110], [48, -116], [56, -70]].map(([x, y]) => `<path d="M${x},${y - 10} l3,7 8,1 -6,5 2,8 -7,-4 -7,4 2,-8 -6,-5 8,-1z" fill="#ffd23f"/>`).join('') : ''}`;

  /* ---------- schlafender Maxi im Bett ---------- */
  F.sleep = () => `
    <ellipse cx="0" cy="2" rx="240" ry="16" fill="#000" opacity=".22"/>
    <rect x="-222" y="-180" width="30" height="182" rx="8" fill="url(#gWood)"/><circle cx="-207" cy="-186" r="14" fill="#a26a3c"/>
    <rect x="192" y="-110" width="28" height="112" rx="8" fill="url(#gWood)"/><circle cx="206" cy="-116" r="12" fill="#a26a3c"/>
    <rect x="-200" y="-74" width="400" height="54" rx="10" fill="#8a5a30"/>
    <rect x="-200" y="-96" width="396" height="30" rx="12" fill="#f3ece0"/>
    <ellipse cx="-148" cy="-110" rx="50" ry="26" fill="#ffffff"/><ellipse cx="-160" cy="-118" rx="26" ry="10" fill="#f3ece0" opacity=".7"/>
    <path d="M-110,-128 C-60,-150 160,-140 200,-100 L200,-60 C120,-50 -60,-50 -110,-70Z" fill="url(#gBlue)"/>
    ${[[-40, -110], [30, -116], [100, -108], [160, -96], [-20, -80], [60, -80], [130, -74]].map(([x, y]) => `<path d="M${x},${y - 7} l2,5 6,1 -5,4 2,6 -5,-3 -5,3 2,-6 -5,-4 6,-1z" fill="#ffd23f" opacity=".85"/>`).join('')}
    <path d="M-110,-128 C-80,-138 -60,-138 -40,-136 L-44,-120 C-70,-122 -90,-118 -108,-110Z" fill="#fff" opacity=".35"/>
    <circle cx="-150" cy="-138" r="30" fill="#f6c9a6"/>
    <path d="M-178,-150 q10,-26 34,-22 q20,-4 30,16 q-16,-8 -30,-6 q-18,-2 -34,12z" fill="#8a5a2e"/>
    <path d="M-164,-138 q6,5 12,0 M-142,-138 q6,5 12,0" stroke="#2a1c10" stroke-width="3" fill="none" stroke-linecap="round"/>
    <circle cx="-170" cy="-126" r="6" fill="#f28b82" opacity=".6"/><circle cx="-126" cy="-126" r="6" fill="#f28b82" opacity=".6"/>
    <path d="M-154,-122 q6,5 12,0" stroke="#7a2e1e" stroke-width="3" fill="none" stroke-linecap="round"/>
    <text x="-110" y="-190" font-family="Andika, sans-serif" font-weight="700" font-size="34" fill="#cfe0ff">Z</text>
    <text x="-80" y="-226" font-family="Andika, sans-serif" font-weight="700" font-size="28" fill="#cfe0ff" opacity=".85">z</text>
    <text x="-56" y="-256" font-family="Andika, sans-serif" font-weight="700" font-size="22" fill="#cfe0ff" opacity=".7">z</text>
    <g transform="translate(270,0)"><rect x="-30" y="-62" width="60" height="10" rx="4" fill="#a26a3c"/><path d="M-24,-52 l-6,52 M24,-52 l6,52" stroke="#6b3f20" stroke-width="7" stroke-linecap="round"/>
      <circle cx="0" cy="-92" r="30" fill="url(#gSteel)"/><path d="M-22,-92 a22,24 0 0 1 44,0z" fill="#3b2a1e" opacity=".75"/>
      <path d="M0,-122 C-20,-140 -26,-160 -12,-168 C-6,-152 6,-144 14,-134" fill="#d93a3a"/></g>`;

  /* ---------- Schatzkiste ---------- */
  F.chest = (o = {}) => `
    <ellipse cx="0" cy="2" rx="90" ry="12" fill="#000" opacity=".22"/>
    ${o.open ? `<circle cx="0" cy="-90" r="80" fill="url(#gGlow)" opacity=".9"/>
      <path d="M-76,-74 L-70,-150 C-40,-176 40,-176 70,-150 L76,-74Z" fill="#7a4a22"/><path d="M-70,-150 C-40,-176 40,-176 70,-150 L66,-140 C40,-160 -40,-160 -66,-140Z" fill="#a26a3c"/>
      ${[[-40, -84, '#e2433b'], [-14, -92, '#4fb0e8'], [12, -86, '#5cc860'], [36, -92, '#b07ad8'], [-26, -100, '#ffd23f'], [24, -104, '#e2433b'], [0, -108, '#7fe0f5']].map(([x, y, c]) => `<path d="M${x},${y - 12} l10,8 l-4,12 h-12 l-4,-12z" fill="${c}"/><path d="M${x},${y - 12} l-4,8 l4,4 l4,-4z" fill="#fff" opacity=".5"/>`).join('')}` : ''}
    <path d="M-80,-76 h160 v70 q0,6 -6,6 h-148 q-6,0 -6,-6z" fill="url(#gWood)"/>
    <path d="M40,-76 h40 v70 q0,6 -6,6 h-34z" fill="#000" opacity=".18"/>
    ${o.open ? '' : `<path d="M-80,-76 C-80,-130 80,-130 80,-76Z" fill="#a26a3c"/><path d="M-80,-76 C-80,-110 -40,-122 0,-124 C-30,-118 -60,-104 -66,-76Z" fill="#fff" opacity=".15"/>`}
    <path d="M-80,-50 h160 M-50,-76 v76 M50,-76 v76" stroke="url(#gGold)" stroke-width="8"/>
    ${o.open ? '' : `<path d="M-50,-76 C-50,-114 -30,-122 -50,-122 M50,-76 C50,-114 30,-122 50,-122" stroke="url(#gGold)" stroke-width="8" fill="none"/>`}
    <rect x="-12" y="-62" width="24" height="26" rx="4" fill="url(#gGold)"/><circle cx="0" cy="-52" r="4" fill="#5a3a10"/><path d="M-2,-50 h4 v8 h-4z" fill="#5a3a10"/>`;

  /* ---------- Hintergründe ---------- */
  const twisted = (x, y, s = 1, c = '#3a2a3a') => `<g transform="translate(${x},${y}) scale(${s})">
    <path d="M-20,0 C-30,-60 10,-110 -10,-170 C-24,-220 10,-250 30,-290 L44,-284 C30,-246 10,-214 22,-170 C40,-110 0,-60 24,0Z" fill="${c}"/>
    <path d="M0,-170 C-40,-190 -70,-180 -96,-210 M14,-230 C50,-250 80,-240 100,-270 M-6,-110 C-40,-120 -60,-100 -80,-120" stroke="${c}" stroke-width="12" stroke-linecap="round" fill="none"/>
    <circle cx="-96" cy="-214" r="30" fill="#4a6a4a" opacity=".8"/><circle cx="100" cy="-274" r="34" fill="#3f5f48" opacity=".8"/><circle cx="30" cy="-300" r="40" fill="#4a6a4a" opacity=".85"/></g>`;
  const glowMush = (x, y, c = '#b07ad8') => `<g transform="translate(${x},${y})"><circle cx="0" cy="-16" r="26" fill="url(#gGlow)" opacity=".5"/><rect x="-4" y="-16" width="8" height="18" fill="#efe6d6"/><path d="M-18,-14 q18,-26 36,0z" fill="${c}"/><circle cx="-6" cy="-20" r="3" fill="#fff"/><circle cx="6" cy="-18" r="2.4" fill="#fff"/></g>`;

  BG.hexenwald = () => `
    <rect width="1200" height="675" fill="url(#g2Witch)"/>
    ${H.stars(30, 1200, 260, 5)}
    <circle cx="980" cy="120" r="50" fill="#f4f0c8"/><circle cx="980" cy="120" r="110" fill="url(#gGlow)" opacity=".35"/>
    <path d="M0,430 C200,380 400,410 600,380 S1000,370 1200,400 V675 H0Z" fill="#3f3a5a"/>
    <g transform="translate(760,430)">
      <path d="M-90,0 L-80,-110 L84,-100 L90,0Z" fill="#6a4a3a"/><path d="M30,-104 L84,-100 L90,0 L40,0Z" fill="#3a2a22" opacity=".5"/>
      <path d="M-110,-100 L-10,-220 C10,-230 20,-210 30,-196 L110,-96Z" fill="#5b2a7a"/><path d="M30,-196 L110,-96 L60,-100Z" fill="#2a1a3a" opacity=".5"/>
      <path d="M-30,0 v-56 a20,20 0 0 1 40,0 v56z" fill="#2a1a12"/>
      <rect x="34" y="-80" width="30" height="28" rx="4" fill="#b8ff9a"/><path d="M49,-80 v28 M34,-66 h30" stroke="#3a2a22" stroke-width="3"/>
      <rect x="10" y="-250" width="18" height="46" fill="#4a3a3a"/><path d="M20,-256 q-10,-20 6,-34 q-4,16 10,24" fill="#9aa" opacity=".5"/>
    </g>
    ${twisted(90, 520, 1.3)}${twisted(1120, 540, 1.4, '#2f2236')}${twisted(380, 450, .8, '#4a3a4f')}${twisted(1010, 450, .75, '#4a3a4f')}
    <path d="M0,500 C300,470 700,490 1200,480 V675 H0Z" fill="#3a4a3a"/>
    <path d="M0,560 C300,540 800,560 1200,550 V675 H0Z" fill="#4a5f46"/>
    ${[[40, 650, '#b07ad8'], [260, 640, '#7fd8ff'], [980, 650, '#b07ad8'], [1150, 640, '#b8ff9a'], [520, 662, '#7fd8ff']].map(([x, y, c]) => glowMush(x, y, c)).join('')}
    <g transform="translate(110,640)">
      <circle cx="0" cy="-90" r="80" fill="url(#g2GreenGlow)" opacity=".7"/>
      <path d="M-30,0 l-10,10 M30,0 l10,10" stroke="#2a2a2a" stroke-width="8" stroke-linecap="round"/>
      <path d="M-60,-60 C-64,-10 -30,4 0,4 C30,4 64,-10 60,-60Z" fill="#2f2a36"/><path d="M20,-60 C30,-30 30,0 0,4 C30,4 64,-10 60,-60Z" fill="#000" opacity=".3"/>
      <ellipse cx="0" cy="-60" rx="64" ry="14" fill="#4a4258"/><ellipse cx="0" cy="-60" rx="54" ry="10" fill="#7fe07a"/>
      ${[[-20, -74, 9], [10, -82, 12], [30, -70, 7], [-6, -96, 6]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#b8ff9a" opacity=".85"/>`).join('')}
    </g>
    ${[[300, 300], [520, 220], [700, 320], [880, 260], [180, 200]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="10" fill="url(#g2GreenGlow)"/><circle cx="${x}" cy="${y}" r="2.5" fill="#eaffc8"/>`).join('')}`;

  const crystal = (x, y, s = 1, c = '#7fe0f5') => `<g transform="translate(${x},${y}) scale(${s})"><circle cx="0" cy="-30" r="44" fill="url(#gGlow)" opacity=".35"/>
    <path d="M-20,0 L-28,-40 L-14,-70 L-2,-36 L-6,0Z" fill="${c}"/><path d="M-4,0 L0,-80 L14,-96 L22,-50 L12,0Z" fill="${shade(c, .25)}"/><path d="M10,0 L24,-44 L36,-54 L34,-10 L22,0Z" fill="${shade(c, -.2)}"/>
    <path d="M0,-80 L4,-20 M-14,-70 L-14,-20" stroke="#fff" stroke-width="2" opacity=".6"/></g>`;

  BG.ogerhoehle = () => `
    <rect width="1200" height="675" fill="url(#g2Cave)"/>
    <path d="M440,480 C460,320 540,260 600,260 C660,260 740,320 760,480Z" fill="#8a6a4a" opacity=".55"/>
    <path d="M490,480 C500,360 560,310 600,310 C640,310 700,360 710,480Z" fill="#c8a272" opacity=".5"/>
    <path d="M0,0 H1200 V120 C1100,140 1080,100 1000,130 C920,160 880,110 800,140 C700,170 650,120 560,150 C470,180 400,120 320,150 C240,180 180,120 100,150 C60,160 30,140 0,150Z" fill="#3a2a20"/>
    ${[[120, 150, 60], [260, 160, 90], [420, 150, 50], [720, 150, 80], [880, 140, 60], [1060, 140, 100]].map(([x, y, h]) => `<path d="M${x - 18},${y - 10} L${x},${y + h} L${x + 18},${y - 10}Z" fill="#4a3628"/><path d="M${x},${y + h} L${x + 18},${y - 10} L${x + 6},${y - 10}Z" fill="#2a1e16" opacity=".6"/>`).join('')}
    <path d="M0,150 C80,200 60,300 90,400 C110,470 60,520 0,540Z" fill="#4a3628"/>
    <path d="M1200,150 C1120,200 1140,300 1110,400 C1090,470 1140,520 1200,540Z" fill="#3e2e22"/>
    ${crystal(60, 420, 1.2)}${crystal(150, 300, .8, '#b07ad8')}${crystal(1130, 400, 1.3, '#b07ad8')}${crystal(1060, 260, .8)}${crystal(820, 200, .5, '#7fe07a')}
    ${H.torch(300, 330)}${H.torch(900, 330)}
    <path d="M0,480 C300,460 900,470 1200,480 V675 H0Z" fill="#6a5240"/>
    <path d="M0,520 C400,500 800,520 1200,510 V675 H0Z" fill="#7a6048"/>
    ${[[260, 600], [480, 640], [760, 590], [900, 650]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="22" ry="8" fill="#5a4434" opacity=".7"/>`).join('')}
    <path d="M0,580 C60,570 140,580 180,610 C150,650 60,660 0,660Z" fill="url(#gWater)" opacity=".85"/><path d="M30,610 c20,-6 40,-6 60,0" stroke="#e6f6ff" stroke-width="3" fill="none" opacity=".7"/>
    <g transform="translate(1100,640)">${[[-60, 0, '#e2433b'], [-30, -8, '#4fb0e8'], [0, 0, '#5cc860'], [30, -6, '#b07ad8'], [56, 0, '#ffd23f'], [-44, -26, '#ffd23f'], [-14, -32, '#e2433b'], [16, -30, '#7fe0f5'], [-28, -52, '#b07ad8'], [4, -56, '#e2433b']].map(([x, y, c]) => `<path d="M${x},${y - 18} l15,12 l-6,18 h-18 l-6,-18z" fill="${c}"/><path d="M${x},${y - 18} l-6,12 l6,6 l6,-6z" fill="#fff" opacity=".5"/>`).join('')}
      <circle cx="0" cy="-30" r="70" fill="url(#gGlow)" opacity=".35"/></g>`;

  BG.greifenberg = () => `
    <rect width="1200" height="675" fill="url(#g2Mount)"/>
    <circle cx="200" cy="120" r="60" fill="url(#gSun)"/>
    <path d="M100,420 L330,90 L460,260 L600,40 L780,300 L900,150 L1150,420Z" fill="#8a9ab8"/>
    <path d="M330,90 L380,160 L350,150 L320,180 L290,150Z M600,40 L660,130 L620,115 L590,150 L560,110Z M900,150 L950,220 L915,205 L890,230 L870,200Z" fill="#fff"/>
    <path d="M600,40 L780,300 L700,300 L640,140Z" fill="#5a6a88" opacity=".45"/>
    ${H.cloud(140, 400, 1.6, '#fff', .95)}${H.cloud(520, 430, 1.8, '#fff', .9)}${H.cloud(950, 410, 1.6, '#fff', .95)}
    <g transform="translate(1040,300)">
      <path d="M-150,40 C-120,-20 120,-30 160,40 L170,140 L-160,140Z" fill="#7a7a88"/><path d="M60,0 C120,10 150,30 160,40 L170,140 L80,140Z" fill="#4a4a58" opacity=".5"/>
      <ellipse cx="0" cy="-4" rx="110" ry="34" fill="#8a5a30"/>
      ${Array.from({ length: 14 }, (_, i) => `<path d="M${-104 + i * 15},${-14 + (i % 2) * 10} l26,${i % 2 ? -16 : 16}" stroke="#6b3f20" stroke-width="5" stroke-linecap="round"/>`).join('')}
      <ellipse cx="0" cy="-16" rx="80" ry="18" fill="#5a3a1a"/>
      <ellipse cx="-26" cy="-26" rx="16" ry="20" fill="#f4f0e6"/><ellipse cx="4" cy="-30" rx="17" ry="22" fill="#e8f2ff"/><ellipse cx="32" cy="-24" rx="15" ry="19" fill="#f4f0e6"/>
      ${[[-30, -32], [0, -38], [28, -30]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="4" ry="6" fill="#fff" opacity=".8"/>`).join('')}
    </g>
    <path d="M0,470 C200,450 400,480 600,460 S1000,450 1200,470 V675 H0Z" fill="#8a9a6a"/>
    <path d="M0,520 C300,500 700,530 1200,510 V675 H0Z" fill="#a4b67a"/>
    <path d="M0,520 C300,500 700,530 1200,510 V530 C700,550 300,520 0,540Z" fill="#fff" opacity=".25"/>
    ${[[120, 600, 40], [1080, 620, 50], [880, 660, 26], [330, 650, 22]].map(([x, y, r]) => `<path d="M${x - r},${y} q${r * .3},-${r * 1.2} ${r},-${r * 1.1} q${r * .7},0 ${r},${r * 1.1}z" fill="#8a7a6a"/><path d="M${x},${y - r * 1.1} q${r * .7},0 ${r},${r * 1.1} h-${r * .6}z" fill="#5a4a3a" opacity=".4"/>`).join('')}
    ${H.flowers([[200, 640], [240, 652], [960, 645], [1000, 655]], ['#ffffff', '#9b7bf2'])}`;

  BG.schlafzimmer = () => `
    <rect width="1200" height="675" fill="url(#g2Room)"/>
    ${Array.from({ length: 10 }, (_, r) => Array.from({ length: 13 }, (_, c) => `<rect x="${c * 96 + (r % 2) * 48 - 20}" y="${r * 52}" width="92" height="48" rx="5" fill="none" stroke="#1d2340" stroke-width="2" opacity=".55"/>`).join('')).join('')}
    <g transform="translate(330,90)">
      <path d="M-110,260 V60 a110,110 0 0 1 220,0 V260Z" fill="#6a5a4a"/>
      <path d="M-94,250 V64 a94,94 0 0 1 188,0 V250Z" fill="url(#gNight)"/>
      ${H.stars(18, 180, 180, 4).replace(/<circle cx="(\d+)" cy="(\d+)"/g, (m, x, y) => `<circle cx="${+x - 90}" cy="${+y + 10}"`)}
      <circle cx="30" cy="70" r="30" fill="#fff4c8"/><circle cx="44" cy="62" r="26" fill="#24305e"/>
      <path d="M0,-30 V250 M-94,140 H94" stroke="#6a5a4a" stroke-width="8"/>
      <rect x="-124" y="250" width="248" height="22" rx="6" fill="#8a7a6a"/>
    </g>
    <g transform="translate(950,520)">
      <rect x="-50" y="0" width="100" height="14" rx="4" fill="#8a5a30"/><path d="M-40,14 v110 M40,14 v110" stroke="#6b3f20" stroke-width="10"/>
      <circle cx="0" cy="-60" r="90" fill="url(#gGlow)" opacity=".55"/>
      <rect x="-26" y="-6" width="52" height="8" rx="4" fill="url(#gGold)"/>
      <rect x="-9" y="-56" width="18" height="52" rx="4" fill="#fff6e0"/>
      <path d="M0,-80 q12,12 7,22 q-7,5 -14,0 q-5,-10 7,-22z" fill="#ff9a2a"/><path d="M0,-72 q5,7 3,12 q-3,2 -6,0 q-2,-5 3,-12z" fill="#ffe27a"/>
    </g>
    <path d="M0,520 H1200 V675 H0Z" fill="#6a4a30"/>
    ${Array.from({ length: 8 }, (_, i) => `<path d="M0,${530 + i * 20} H1200" stroke="#4a3220" stroke-width="2" opacity=".5"/>`).join('')}
    <ellipse cx="600" cy="630" rx="380" ry="40" fill="#a83a3a"/><ellipse cx="600" cy="630" rx="340" ry="30" fill="none" stroke="#f0b429" stroke-width="5" stroke-dasharray="14 10"/>
    <path d="M140,140 v170 l36,-22 l36,22 v-170z" fill="#2f5fb3"/><path d="M164,190 l8,-14 l8,14 l14,-6 l-6,16 h-32 l-6,-16z" fill="#f0b429"/>`;

  /* ---------- Landkarte ---------- */
  const banner = (x, y, txt, w) => `<g transform="translate(${x},${y})">
    <path d="M${-w / 2 - 18},-4 l14,-12 v32 l-14,-10z M${w / 2 + 18},-4 l-14,-12 v32 l14,-10z" fill="#a8302a"/>
    <rect x="${-w / 2}" y="-20" width="${w}" height="40" rx="6" fill="#d8443a"/><rect x="${-w / 2}" y="-20" width="${w}" height="8" rx="4" fill="#fff" opacity=".18"/>
    <text x="0" y="9" text-anchor="middle" font-family="Andika, sans-serif" font-weight="700" font-size="25" fill="#fff8e6">${txt}</text></g>`;
  const pin = (id, x, y) => `<g class="pin" data-pin="${id}" transform="translate(${x},${y})"><ellipse cx="0" cy="30" rx="12" ry="4" fill="#000" opacity=".25"/>
    <path d="M-20,-24 h40 v14 c0,20 -12,30 -20,38 c-8,-8 -20,-18 -20,-38z" fill="#1d3768" stroke="#f0b429" stroke-width="4"/>
    <path d="M0,-14 l4,8 9,1 -7,6 2,9 -8,-4 -8,4 2,-9 -7,-6 9,-1z" fill="#f0b429"/></g>`;
  const doneStar = (x, y) => `<g transform="translate(${x},${y})"><circle r="26" fill="url(#gGlow)"/><path d="M0,-20 l6,13 14,2 -10,10 2,14 -12,-7 -12,7 2,-14 -10,-10 14,-2z" fill="url(#gGold)" stroke="#a86a0a" stroke-width="2"/></g>`;

  const mapArt = {
    home: () => `${H.castle(230, 690, .55)}${H.tree(90, 720, .45)}${H.tree(360, 715, .4, '#5aa650', '#2f6b3a')}`,
    hexe: () => `<ellipse cx="240" cy="330" rx="190" ry="110" fill="#4a3a6a" opacity=".35"/>
      ${[[130, 360, .55], [210, 320, .7], [300, 370, .6], [360, 310, .5], [170, 280, .45]].map(([x, y, s]) => twisted(x, y, s, '#3a2a4a')).join('')}
      <g transform="translate(260,380) scale(.5)"><path d="M-60,-60 C-64,-10 -30,4 0,4 C30,4 64,-10 60,-60Z" fill="#2f2a36"/><ellipse cx="0" cy="-60" rx="54" ry="10" fill="#7fe07a"/></g>
      ${glowMush(150, 400, '#b07ad8')}${glowMush(340, 395, '#7fd8ff')}`,
    oger: () => `<path d="M440,520 C480,380 560,320 620,320 C690,320 760,390 800,520Z" fill="#9a7a5a"/>
      <path d="M620,320 C690,320 760,390 800,520 L700,520 C690,420 660,350 620,320Z" fill="#6a5040" opacity=".6"/>
      <path d="M540,520 C550,450 590,420 620,420 C650,420 690,450 700,520Z" fill="#2a1e16"/>
      ${crystal(570, 470, .4)}${crystal(690, 480, .45, '#b07ad8')}
      <path d="M560,520 h120" stroke="#6a5040" stroke-width="6"/>`,
    greif: () => `<path d="M840,560 L960,250 L1040,380 L1110,300 L1170,560Z" fill="#8a9ab8"/>
      <path d="M960,250 L1000,320 L970,310 L950,335 L930,305Z M1110,300 L1135,345 L1110,338 L1095,352Z" fill="#fff"/>
      <path d="M960,250 L1040,380 L1010,560 L960,560Z" fill="#5a6a88" opacity=".4"/>
      ${H.cloud(900, 470, .7, '#fff', .9)}${H.cloud(1110, 490, .6, '#fff', .9)}
      <g transform="translate(960,262) scale(.5)"><ellipse cx="0" cy="-4" rx="110" ry="34" fill="#8a5a30"/><ellipse cx="-20" cy="-26" rx="16" ry="20" fill="#f4f0e6"/><ellipse cx="14" cy="-28" rx="16" ry="20" fill="#f4f0e6"/></g>`,
    kato: () => `<g transform="translate(700,214) scale(.42)">
      <rect x="-190" y="-160" width="380" height="160" fill="url(#gDarkStone)"/>
      <rect x="-250" y="-300" width="80" height="300" fill="url(#gDarkStone)"/><path d="M-262,-300 L-210,-390 L-158,-300Z" fill="#2a1f38"/>
      <rect x="170" y="-300" width="80" height="300" fill="url(#gDarkStone)"/><path d="M158,-300 L210,-390 L262,-300Z" fill="#2a1f38"/>
      <rect x="-50" y="-360" width="100" height="200" fill="url(#gDarkStone)"/><path d="M-64,-360 L0,-470 L64,-360Z" fill="#2a1f38"/>
      ${H.flag(0, -470, '#5b2a7a', 1.4)}<path d="M-60,0 v-80 a60,60 0 0 1 120,0 v80z" fill="#2a1a12"/>
      ${[[-210, -240], [210, -240], [0, -300]].map(([x, y]) => `<rect x="${x - 9}" y="${y}" width="18" height="28" rx="9" fill="#ffcf4a"/>`).join('')}</g>
`
  };

  A.map = (st = {}) => {
    const done = st.done || {}, un = st.unlocked || {};
    const R = [
      { id: 'home', label: 'Maxis Burg', bx: 230, by: 742, bw: 170, px: 390, py: 600, aria: 'Maxis Burg' },
      { id: 'hexe', label: 'Hexenwald', bx: 240, by: 452, bw: 170, px: 240, py: 150, aria: 'Hexenwald' },
      { id: 'oger', label: 'Ogerhöhle', bx: 620, by: 556, bw: 170, px: 620, py: 300, aria: 'Ogerhöhle' },
      { id: 'greif', label: 'Greifenberg', bx: 1010, by: 600, bw: 190, px: 960, py: 200, aria: 'Greifenberg' },
      { id: 'kato', label: 'Katos Burg', bx: 700, by: 248, bw: 170, px: 850, py: 110, aria: 'Katos Burg' }
    ];
    const paths = [
      'M260,650 C260,560 220,520 240,460', 'M300,660 C400,620 520,600 600,560', 'M330,690 C600,700 900,680 990,620',
      'M290,330 C380,250 520,250 620,230', 'M630,330 C640,300 660,280 680,260', 'M960,260 C900,230 840,220 780,215'
    ];
    const regions = R.map(r => {
      const colored = r.id === 'home' || done[r.id];
      const art = `<g filter="url(#wc)">${mapArt[r.id]()}</g>`;
      const lock = r.id === 'kato' && !un.kato
        ? `<g filter="url(#wc)"><ellipse cx="700" cy="160" rx="170" ry="70" fill="#9a96a8" opacity=".75"/><ellipse cx="620" cy="190" rx="110" ry="40" fill="#b6b2c2" opacity=".7"/><ellipse cx="790" cy="190" rx="110" ry="40" fill="#aaa6b8" opacity=".7"/></g>
           <g transform="translate(700,150)"><path d="M-18,-6 v-14 a18,18 0 0 1 36,0 v14" stroke="#6a6a72" stroke-width="8" fill="none"/><rect x="-26" y="-8" width="52" height="40" rx="7" fill="#8a8a94"/><circle cx="0" cy="8" r="6" fill="#3a3a44"/><path d="M-2,10 h4 v12 h-4z" fill="#3a3a44"/></g>` : '';
      return `<g class="region" data-r="${r.id}" role="button" tabindex="0" aria-label="${r.aria}">
        <rect x="${r.bx - 170}" y="${r.by - 290}" width="340" height="320" fill="transparent"/>
        ${colored ? art : `<g filter="url(#grey)">${art}</g>`}${lock}
        ${banner(r.bx, r.by, r.label, r.bw)}
        ${done[r.id] && r.id !== 'home' ? doneStar(r.bx + r.bw / 2 + 6, r.by - 40) : ''}</g>`;
    }).join('');
    return `<svg viewBox="0 0 1200 800" preserveAspectRatio="xMidYMid meet" role="img" aria-label="Landkarte">
      <rect width="1200" height="800" fill="url(#g2Parch)"/>
      <g filter="url(#wc)">
        <path d="M0,560 C160,520 220,600 380,560 S620,620 760,600 S1040,700 1200,660" stroke="#7cb8d8" stroke-width="26" fill="none" opacity=".75"/>
        <path d="M0,560 C160,520 220,600 380,560 S620,620 760,600 S1040,700 1200,660" stroke="#bfe4f6" stroke-width="8" fill="none" opacity=".7"/>
        ${[[480, 700], [880, 760], [80, 120], [1100, 120], [460, 120]].map(([x, y]) => `<path d="M${x - 30},${y} q15,-24 30,-22 q15,-2 30,22z" fill="#9fb98a" opacity=".6"/>`).join('')}
        <g transform="translate(1100,720)"><circle r="44" fill="#f6e6bc" stroke="#8a5a30" stroke-width="3"/><path d="M0,-40 L8,0 L0,40 L-8,0Z" fill="#a8302a"/><path d="M-40,0 L0,-8 L40,0 L0,8Z" fill="#8a5a30"/><text x="0" y="-48" text-anchor="middle" font-family="Andika, sans-serif" font-size="20" font-weight="700" fill="#6a3a1a">N</text></g>
      </g>
      ${paths.map(d => `<path d="${d}" stroke="#8a4a2a" stroke-width="6" fill="none" stroke-dasharray="2 16" stroke-linecap="round" opacity=".8"/>`).join('')}
      ${regions}
      <rect width="1200" height="800" filter="url(#paper)" opacity=".3" style="mix-blend-mode:multiply" pointer-events="none"/>
      <rect width="1200" height="800" fill="url(#g2Burn)" pointer-events="none"/>
      ${R.map(r => pin(r.id, r.px, r.py)).join('')}
    </svg>`;
  };

  /* ---------- Rüstkammer-Symbole ---------- */
  A.item = (kind, id, letter = 'M') => {
    let inner = '';
    if (kind === 'helm') inner = `<g transform="${id === 'geweih' ? 'translate(48,167) scale(.5)' : 'translate(48,176) scale(.55)'}">${helmBack(id)}<ellipse cx="12" cy="-192" rx="31" ry="33" fill="#2a2030"/>${helmRim(id)}</g>`;
    else if (kind === 'sword') inner = `<g transform="translate(16,98) rotate(28) scale(.58) translate(-62,112) translate(0,-6)">${blade(id)}</g>`;
    else if (kind === 'cape') inner = `<g transform="translate(50,94) scale(.5)">${cape(id, 1.05)}<path d="M-40,-152 Q0,-136 42,-152" stroke="${(CAPE[id] || CAPE.rot)[2]}" stroke-width="8" fill="none" stroke-linecap="round"/><circle cx="-34" cy="-150" r="9" fill="url(#gGold)" stroke="#a86a0a" stroke-width="2"/><circle cx="36" cy="-150" r="9" fill="url(#gGold)" stroke="#a86a0a" stroke-width="2"/></g>`;
    else inner = `<g transform="translate(50,${id === 'roemer' ? 44 : 46}) scale(${id === 'roemer' ? .8 : id === 'runen' ? .88 : .95})">${shieldArt(id, letter)}</g>`;
    return wrap('0 0 100 100', `<ellipse cx="50" cy="92" rx="30" ry="5" fill="#000" opacity=".15"/>${inner}`);
  };

  /* ---------- Zähl-Gegenstände ---------- */
  const gem = (c) => `<path d="M30,34 L42,22 H58 L70,34 L50,82Z" fill="${c}"/><path d="M30,34 H70 L50,82Z" fill="${shade(c, -.2)}"/><path d="M42,22 L50,34 L58,22 M30,34 L50,82 L70,34" stroke="${shade(c, .45)}" stroke-width="2" fill="none"/><path d="M38,30 L44,26" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".8"/>`;
  const OBJ = {
    apfel: () => `<path d="M50,30 C30,18 12,34 16,56 C20,80 38,90 50,84 C62,90 80,80 84,56 C88,34 70,18 50,30Z" fill="#e2433b"/><path d="M60,26 C74,24 86,36 84,56 C82,74 70,86 58,86 C72,76 78,50 60,26Z" fill="#a82a24" opacity=".6"/><path d="M50,30 q2,-12 8,-18" stroke="#6b3f20" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M56,18 q12,-8 20,0 q-10,8 -20,0z" fill="#4f9a4a"/><ellipse cx="32" cy="44" rx="6" ry="10" fill="#fff" opacity=".45"/>`,
    apfelGone: () => `<path d="M50,30 C44,26 40,30 42,38 C46,44 46,62 42,70 C40,78 44,84 50,84 C56,84 60,78 58,70 C54,62 54,44 58,38 C60,30 56,26 50,30Z" fill="#f6e6b8" stroke="#e2433b" stroke-width="4"/><path d="M50,30 q2,-12 8,-18" stroke="#6b3f20" stroke-width="4" fill="none"/><path d="M48,52 l2,4 l2,-4" stroke="#5a3a1a" stroke-width="2" fill="none"/>`,
    edelstein: (o) => gem(o.color || '#e2334b'),
    pilz: () => `<rect x="40" y="50" width="20" height="34" rx="6" fill="#f3e6cc"/><path d="M14,54 C14,22 86,22 86,54Z" fill="#e2433b"/><path d="M60,28 C80,32 86,44 86,54 H66Z" fill="#a82a24" opacity=".5"/><circle cx="34" cy="40" r="6" fill="#fff"/><circle cx="56" cy="34" r="5" fill="#fff"/><circle cx="70" cy="46" r="4" fill="#fff"/>`,
    feder: () => `<path d="M26,86 C30,50 50,22 78,12 C82,40 64,70 26,86Z" fill="#7fb8e8"/><path d="M26,86 C46,60 62,36 78,12" stroke="#2f5f9f" stroke-width="3" fill="none"/>${[0, 1, 2, 3].map(i => `<path d="M${40 + i * 9},${66 - i * 13} l-12,-6" stroke="#2f5f9f" stroke-width="2"/>`).join('')}`,
    stern: () => `<path d="M50,10 l11,24 26,3 -19,18 5,26 -23,-13 -23,13 5,-26 -19,-18 26,-3z" fill="url(#gGold)" stroke="#c88a12" stroke-width="3"/><path d="M44,30 l6,-12" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".7"/>`,
    ei: () => `<ellipse cx="50" cy="56" rx="26" ry="34" fill="#f8f2e6" stroke="#d8c49a" stroke-width="3"/><ellipse cx="42" cy="44" rx="6" ry="10" fill="#fff"/>${[[56, 64], [44, 72], [62, 48]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3" fill="#c8a87a" opacity=".6"/>`).join('')}`,
    frosch: () => `<ellipse cx="50" cy="66" rx="34" ry="22" fill="#5cb85c"/><circle cx="34" cy="40" r="13" fill="#5cb85c"/><circle cx="66" cy="40" r="13" fill="#5cb85c"/><circle cx="34" cy="38" r="8" fill="#fff"/><circle cx="66" cy="38" r="8" fill="#fff"/><circle cx="35" cy="39" r="4" fill="#1a2a1a"/><circle cx="65" cy="39" r="4" fill="#1a2a1a"/><path d="M34,64 q16,12 32,0" stroke="#2a5a2a" stroke-width="3" fill="none"/><ellipse cx="50" cy="76" rx="18" ry="8" fill="#b8e08a"/><circle cx="28" cy="62" r="5" fill="#f28b82" opacity=".5"/><circle cx="72" cy="62" r="5" fill="#f28b82" opacity=".5"/>`,
    trank: () => `<rect x="42" y="10" width="16" height="12" rx="3" fill="#a26a3c"/><path d="M44,22 h12 v12 C74,40 80,56 76,70 C72,84 60,90 50,90 C40,90 28,84 24,70 C20,56 26,40 44,34Z" fill="#dfeef6" opacity=".9"/><path d="M26,60 C40,54 60,66 74,58 C76,74 64,88 50,88 C36,88 24,76 26,60Z" fill="#b07ad8"/><circle cx="44" cy="70" r="4" fill="#fff" opacity=".7"/><circle cx="58" cy="64" r="3" fill="#fff" opacity=".7"/><path d="M32,44 q-4,10 -2,18" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round" opacity=".7"/>`,
    kuerbis: () => `<ellipse cx="50" cy="60" rx="36" ry="28" fill="#f28a2a"/><ellipse cx="50" cy="60" rx="14" ry="28" fill="#f7a84a"/><path d="M30,38 C22,50 22,72 30,84 M70,38 C78,50 78,72 70,84" stroke="#c8661a" stroke-width="3" fill="none"/><path d="M48,34 q0,-14 8,-18" stroke="#4f7a2a" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M56,24 q14,-6 18,4" stroke="#5aa650" stroke-width="3" fill="none"/>`,
    stein: () => `<path d="M18,78 C12,60 24,36 46,32 C70,28 88,46 86,66 C84,80 70,86 50,86 C32,86 22,84 18,78Z" fill="#9a948a"/><path d="M60,32 C78,36 88,50 86,66 C84,80 72,86 60,86 C74,72 76,50 60,32Z" fill="#6a645a" opacity=".6"/><ellipse cx="36" cy="50" rx="10" ry="6" fill="#fff" opacity=".3"/>`
  };
  A.obj = (name, opt = {}) => {
    let inner;
    if (opt.gone && name === 'apfel') inner = `<g opacity=".7">${OBJ.apfelGone()}</g>`;
    else {
      inner = (OBJ[name] || OBJ.stein)(opt);
      if (opt.gone) inner = `<g opacity=".3">${inner}</g><path d="M24,24 L76,76 M76,24 L24,76" stroke="#8a7a6a" stroke-width="7" stroke-linecap="round" opacity=".55"/>`;
    }
    return wrap('0 0 100 100', inner);
  };

  /* ---------- Formen ---------- */
  A.shape = (type, color = '#e2433b') => {
    const d = shade(color, -.35), l = shade(color, .35);
    const P = {
      kreis: `<circle cx="50" cy="52" r="36" fill="${color}" stroke="${d}" stroke-width="5"/><ellipse cx="38" cy="38" rx="10" ry="7" fill="${l}" opacity=".8"/>`,
      quadrat: `<rect x="16" y="18" width="68" height="68" rx="8" fill="${color}" stroke="${d}" stroke-width="5"/><rect x="24" y="26" width="22" height="8" rx="4" fill="${l}" opacity=".8"/>`,
      dreieck: `<path d="M50,12 L88,84 H12Z" fill="${color}" stroke="${d}" stroke-width="5" stroke-linejoin="round"/><path d="M46,30 L34,54" stroke="${l}" stroke-width="6" stroke-linecap="round" opacity=".8"/>`,
      stern: `<path d="M50,8 l12,26 28,3 -21,19 6,28 -25,-14 -25,14 6,-28 -21,-19 28,-3z" fill="${color}" stroke="${d}" stroke-width="5" stroke-linejoin="round"/><path d="M44,30 l5,-11" stroke="${l}" stroke-width="5" stroke-linecap="round" opacity=".8"/>`,
      herz: `<path d="M50,86 C20,64 10,48 12,34 C14,18 36,12 50,30 C64,12 86,18 88,34 C90,48 80,64 50,86Z" fill="${color}" stroke="${d}" stroke-width="5" stroke-linejoin="round"/><ellipse cx="30" cy="34" rx="7" ry="5" fill="${l}" opacity=".8"/>`
    };
    return wrap('0 0 100 100', `<ellipse cx="50" cy="94" rx="28" ry="4" fill="#000" opacity=".12"/>${P[type] || P.kreis}`);
  };

  /* ---------- neue Wort-Bilder ---------- */
  Object.assign(I, {
    HEXE: `<path d="M24,46 L50,6 L60,10 C58,22 62,34 72,46Z" fill="#7a3fa0"/><ellipse cx="50" cy="46" rx="36" ry="7" fill="#5b2a7a"/><rect x="34" y="40" width="34" height="6" fill="#2f8a46"/><circle cx="50" cy="64" r="20" fill="#a8d494"/><path d="M30,58 C26,70 28,84 34,88 M70,58 C74,70 72,84 66,88" stroke="#e2702a" stroke-width="7" fill="none" stroke-linecap="round"/><circle cx="43" cy="60" r="3" fill="#2a1a2a"/><circle cx="57" cy="60" r="3" fill="#2a1a2a"/><path d="M50,62 q-8,6 -10,10 q6,0 10,-4z" fill="#8fc07a"/><path d="M42,76 q8,6 16,0" stroke="#5a1a1a" stroke-width="2.5" fill="none"/>`,
    ECHSE: `<path d="M86,60 C96,70 92,84 80,82" stroke="#5cb85c" stroke-width="7" fill="none" stroke-linecap="round"/><ellipse cx="56" cy="60" rx="30" ry="14" fill="#5cb85c"/><ellipse cx="24" cy="54" rx="16" ry="11" fill="#5cb85c"/><circle cx="20" cy="50" r="3.5" fill="#1a2a1a"/><path d="M10,58 q6,3 12,0" stroke="#2a5a2a" stroke-width="2" fill="none"/>${[[40, 72, -8], [70, 72, 8], [44, 48, -8], [68, 48, 8]].map(([x, y, d]) => `<path d="M${x},${y} l${d},${y > 60 ? 12 : -12}" stroke="#4a9a4a" stroke-width="6" stroke-linecap="round"/>`).join('')}${[46, 58, 70].map(x => `<circle cx="${x}" cy="56" r="3" fill="#ffd23f"/>`).join('')}`,
    HOSE: `<path d="M24,14 H76 L82,88 H58 L50,40 L42,88 H18Z" fill="#3f6fc6"/><path d="M24,14 H76 V24 H24Z" fill="#2f4f96"/><path d="M50,24 V40" stroke="#2f4f96" stroke-width="3"/><circle cx="50" cy="19" r="3" fill="#f0b429"/>`,
    FISCH: `<path d="M74,50 L94,32 V68Z" fill="#f28a2a"/><ellipse cx="46" cy="50" rx="32" ry="20" fill="#f7a823"/><path d="M38,32 q10,-12 20,0" fill="#f28a2a"/><circle cx="28" cy="46" r="5" fill="#fff"/><circle cx="27" cy="46" r="2.5" fill="#1a1a1a"/><path d="M44,40 q6,10 0,20 M56,40 q6,10 0,20" stroke="#e07a1a" stroke-width="3" fill="none"/><path d="M14,54 q4,2 6,0" stroke="#8a3a1a" stroke-width="2" fill="none"/>`,
    TISCH: `<rect x="10" y="36" width="80" height="12" rx="3" fill="#a26a3c"/><rect x="10" y="36" width="80" height="4" fill="#c88a5a"/><rect x="16" y="48" width="9" height="40" fill="#6b3f20"/><rect x="75" y="48" width="9" height="40" fill="#6b3f20"/>`,
    TOPF: `<path d="M18,40 H82 V72 Q82,86 68,86 H32 Q18,86 18,72Z" fill="#8a9aa8"/><path d="M62,40 H82 V72 Q82,86 68,86 H60Z" fill="#5a6a78" opacity=".6"/><rect x="12" y="34" width="76" height="9" rx="4" fill="#6a7a88"/><path d="M12,48 h-6 M88,48 h6" stroke="#4a5a68" stroke-width="7" stroke-linecap="round"/><path d="M40,26 q4,-8 0,-16 M54,26 q4,-8 0,-16" stroke="#c8d8e8" stroke-width="3" fill="none"/>`,
    KOPF: `<circle cx="50" cy="52" r="32" fill="#f6c9a6"/><path d="M20,44 C22,16 78,16 80,44 C70,30 30,30 20,44Z" fill="#8a5a2e"/><circle cx="18" cy="54" r="6" fill="#f0b896"/><circle cx="82" cy="54" r="6" fill="#f0b896"/><circle cx="40" cy="50" r="4" fill="#2a1c10"/><circle cx="60" cy="50" r="4" fill="#2a1c10"/><path d="M40,66 q10,8 20,0" stroke="#7a2e1e" stroke-width="3" fill="none" stroke-linecap="round"/><circle cx="32" cy="62" r="5" fill="#f28b82" opacity=".5"/><circle cx="68" cy="62" r="5" fill="#f28b82" opacity=".5"/>`,
    TONNE: `<path d="M26,14 H74 C84,36 84,64 74,88 H26 C16,64 16,36 26,14Z" fill="#a26a3c"/><path d="M60,14 H74 C84,36 84,64 74,88 H62 C70,64 70,36 60,14Z" fill="#6b3f20" opacity=".5"/><path d="M22,30 H78 M20,70 H80" stroke="#5a5a62" stroke-width="6"/><path d="M38,14 C32,40 32,62 38,88 M50,14 V88 M62,14 C68,40 68,62 62,88" stroke="#7a4a22" stroke-width="2" opacity=".6"/>`,
    MUND: `<path d="M12,50 C26,30 40,34 50,40 C60,34 74,30 88,50 C74,74 26,74 12,50Z" fill="#e2433b"/><path d="M12,50 C30,56 70,56 88,50" stroke="#8a1c18" stroke-width="3" fill="none"/><ellipse cx="36" cy="42" rx="8" ry="3" fill="#fff" opacity=".45"/>`,
    DRACHE: `<path d="M64,56 C84,58 92,74 82,84 C80,72 72,66 60,66Z" fill="#3f9a50"/><path d="M38,40 C26,20 8,22 6,32 C16,32 20,40 26,46Z" fill="#8fd0b8"/><ellipse cx="50" cy="64" rx="22" ry="20" fill="#5cb85c"/><ellipse cx="52" cy="68" rx="12" ry="13" fill="#f7c46a"/><circle cx="46" cy="36" r="18" fill="#5cb85c"/><ellipse cx="58" cy="42" rx="12" ry="8" fill="#8fd16a"/><circle cx="44" cy="32" r="5" fill="#fff"/><circle cx="45" cy="32" r="2.5" fill="#1a2a1a"/><path d="M38,20 l-2,-10 l8,6z M50,18 l2,-10 l5,9z" fill="#f08a3a"/><path d="M56,46 q6,3 10,-1" stroke="#2a4a2a" stroke-width="2" fill="none"/>`,
    KATZE: `<path d="M68,74 C90,70 92,46 80,36" stroke="#9a9aa6" stroke-width="7" fill="none" stroke-linecap="round"/><ellipse cx="50" cy="70" rx="22" ry="20" fill="#9a9aa6"/><circle cx="50" cy="40" r="20" fill="#9a9aa6"/><path d="M34,30 l-4,-18 l14,10z M66,30 l4,-18 l-14,10z" fill="#9a9aa6"/><path d="M35,28 l-2,-10 l8,6z M65,28 l2,-10 l-8,6z" fill="#f2b8c4"/><ellipse cx="43" cy="40" rx="4" ry="5" fill="#2a4a2a"/><ellipse cx="57" cy="40" rx="4" ry="5" fill="#2a4a2a"/><path d="M48,48 l2,2 l2,-2z" fill="#e86a7a"/><path d="M30,48 h-12 M70,48 h12" stroke="#5a5a62" stroke-width="1.5"/>`,
    APFEL: `<path d="M50,30 C30,18 12,34 16,56 C20,80 38,90 50,84 C62,90 80,80 84,56 C88,34 70,18 50,30Z" fill="#e2433b"/><path d="M50,30 q2,-12 8,-18" stroke="#6b3f20" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M56,18 q12,-8 20,0 q-10,8 -20,0z" fill="#4f9a4a"/><ellipse cx="32" cy="44" rx="6" ry="10" fill="#fff" opacity=".45"/>`,
    KRONE: `<path d="M14,74 L18,30 L34,50 L50,22 L66,50 L82,30 L86,74Z" fill="url(#gGold)" stroke="#c88a12" stroke-width="3" stroke-linejoin="round"/><rect x="14" y="70" width="72" height="12" rx="3" fill="#d8a020"/><circle cx="50" cy="60" r="6" fill="#e2433b"/><circle cx="30" cy="62" r="4" fill="#4fb0e8"/><circle cx="70" cy="62" r="4" fill="#5cc860"/><circle cx="18" cy="28" r="4" fill="#fff0a8"/><circle cx="50" cy="20" r="4" fill="#fff0a8"/><circle cx="82" cy="28" r="4" fill="#fff0a8"/>`,
    BLUME: `<path d="M50,52 V92" stroke="#3f8a3e" stroke-width="5"/><path d="M50,76 q-16,-12 -22,0 q12,8 22,0z" fill="#4f9a4a"/>${Array.from({ length: 6 }, (_, i) => { const a = i / 6 * Math.PI * 2; return `<ellipse cx="${(50 + Math.cos(a) * 16).toFixed(1)}" cy="${(36 + Math.sin(a) * 16).toFixed(1)}" rx="11" ry="11" fill="#f25c78"/>`; }).join('')}<circle cx="50" cy="36" r="10" fill="#ffd23f"/>`,
    RAKETE: `<path d="M50,8 C66,22 70,44 66,70 H34 C30,44 34,22 50,8Z" fill="#f3f0ea"/><path d="M50,8 C66,22 70,44 66,70 H56 C60,44 58,22 50,8Z" fill="#c8c4bc"/><path d="M42,18 C46,12 54,12 58,18 C55,14 45,14 42,18Z" fill="#e2433b"/><path d="M50,8 C56,14 59,18 60,22 H40 C41,18 44,14 50,8Z" fill="#e2433b"/><circle cx="50" cy="40" r="8" fill="#7fc3e8" stroke="#6a7a88" stroke-width="3"/><path d="M34,56 L20,76 L34,72Z M66,56 L80,76 L66,72Z" fill="#e2433b"/><path d="M40,70 L44,86 L50,76 L56,86 L60,70Z" fill="#ffb84d"/>`,
    BANANE: `<path d="M18,30 C22,66 54,84 84,70 C86,64 84,62 80,62 C56,70 34,56 28,28Z" fill="#ffd23f"/><path d="M28,28 C34,56 56,70 80,62 C82,66 84,68 84,70 C58,78 30,64 24,30Z" fill="#e8b020"/><path d="M18,30 l4,-8 l8,4 l-2,4z" fill="#6b4a20"/>`,
    TOMATE: `<circle cx="50" cy="56" r="32" fill="#e2433b"/><path d="M66,30 C82,38 86,58 78,74 C84,58 78,42 66,30Z" fill="#a82a24" opacity=".6"/><path d="M50,26 l-14,-6 l10,10 l-12,4 l14,2 l2,12 l4,-12 l14,0 l-12,-6 l10,-10z" fill="#3f8a3e"/><ellipse cx="36" cy="48" rx="6" ry="9" fill="#fff" opacity=".45"/>`,
    FROSCH: `<ellipse cx="50" cy="66" rx="34" ry="22" fill="#5cb85c"/><circle cx="34" cy="40" r="13" fill="#5cb85c"/><circle cx="66" cy="40" r="13" fill="#5cb85c"/><circle cx="34" cy="38" r="8" fill="#fff"/><circle cx="66" cy="38" r="8" fill="#fff"/><circle cx="35" cy="39" r="4" fill="#1a2a1a"/><circle cx="65" cy="39" r="4" fill="#1a2a1a"/><path d="M34,64 q16,12 32,0" stroke="#2a5a2a" stroke-width="3" fill="none"/><ellipse cx="50" cy="78" rx="18" ry="7" fill="#b8e08a"/>`,
    SCHWERT: `<path d="M46,10 L54,10 L56,62 L44,62Z" fill="url(#gSteel)"/><path d="M46,10 L50,2 L54,10Z" fill="#e8eef5"/><path d="M48,12 V58" stroke="#fff" stroke-width="2" opacity=".6"/><rect x="28" y="62" width="44" height="9" rx="4" fill="url(#gGold)"/><rect x="46" y="70" width="8" height="18" rx="3" fill="#6b3f22"/><circle cx="50" cy="92" r="5" fill="url(#gGold)"/>`
  });

  /* ---------- Sticker ---------- */
  const STK = {
    hexe: { bg: '#d9c8f0', f: () => F.hexe({ mood: 'happy' }), t: 'translate(73,175) scale(.45)' },
    oger: { bg: '#f6d8b0', f: () => F.oger({ mood: 'happy' }), t: 'translate(72,168) scale(.38)' },
    greif: { bg: '#cfe6f6', f: () => F.greif({ mood: 'happy' }), t: 'translate(94,150) scale(.52)' },
    kato: { bg: '#e6d0f0', f: () => F.kato({ mood: 'nice', item: 'party' }), t: 'translate(64,170) scale(.4)' },
    eren: { bg: '#d4eecb', f: () => F.eren({}), t: 'translate(56,160) scale(.5)' },
    funki: { bg: '#fbe6b8', f: () => F.dragon({ pose: 'cheer' }), t: 'translate(62,132) scale(.62)' },
    mimi: { bg: '#fbd6c8', f: () => F.mimi({}), t: 'translate(56,128) scale(.82)' },
    blitz: { bg: '#d8e4f6', f: () => F.horse({}), t: 'translate(49,104) scale(.36)' },
    anni: { bg: '#c8f0ea', f: () => F.anni({ pose: 'cheer' }), t: 'translate(60,158) scale(.44)' },
    fips: { bg: '#cfeefc', f: () => F.fips({ mood: 'happy' }), t: 'translate(60,100) scale(.33)' },
    kunibert: { bg: '#f6d6ee', f: () => F.kunibert({ mood: 'happy' }), t: 'translate(70,112) scale(.29)' },
    harald: { bg: '#f8dcc0', f: () => F.harald({ mood: 'happy' }), t: 'translate(60,172) scale(.34)' },
    nudelius: { bg: '#efe0f8', f: () => F.nudelius({ mood: 'happy' }), t: 'translate(60,168) scale(.36)' },
    bodo: { bg: '#fdeab8', f: () => F.bodo({ mood: 'happy' }), t: 'translate(60,140) scale(.38)' },
    babadook: { bg: '#e2def0', f: () => F.babadook({ mood: 'surprised' }), t: 'translate(60,134) scale(.27)' },
    michi: { bg: '#fde2c4', f: () => F.michi({ kind: (window.G && window.G.P && window.G.P.michi) || 'wichtel', pose: 'cheer' }), t: 'translate(60,128) scale(.44)' }
  };
  // für art3.js: Helme und Umhänge auch für Ritterin Anni
  A.eqArt = { helmBack, helmRim, cape, star5, sparkle };
  A.sticker = id => {
    const s = STK[id] || STK.mimi;
    return wrap('0 0 120 120', `<circle cx="61" cy="63" r="56" fill="#000" opacity=".18"/><circle cx="60" cy="60" r="56" fill="#fff"/>
      <g clip-path="url(#g2StickerClip)"><circle cx="60" cy="60" r="47" fill="${s.bg}"/><circle cx="44" cy="40" r="30" fill="#fff" opacity=".35"/><g transform="${s.t}">${s.f()}</g></g>
      <circle cx="60" cy="60" r="47" fill="none" stroke="${shade(s.bg, -.25)}" stroke-width="3"/>`);
  };

  /* ---------- Gefühls-Gesichter ---------- */
  A.face = mood => {
    const eyes = mood === 'froh' ? `<path d="M28,42 q8,-10 16,0 M56,42 q8,-10 16,0" stroke="#5a3a10" stroke-width="5" fill="none" stroke-linecap="round"/>`
      : mood === 'ueberrascht' ? `<circle cx="36" cy="42" r="7" fill="#fff"/><circle cx="64" cy="42" r="7" fill="#fff"/><circle cx="36" cy="42" r="4" fill="#3a2a10"/><circle cx="64" cy="42" r="4" fill="#3a2a10"/>`
        : `<circle cx="36" cy="44" r="5" fill="#3a2a10"/><circle cx="64" cy="44" r="5" fill="#3a2a10"/>`;
    const brows = mood === 'wuetend' ? `<path d="M24,32 l20,8 M76,32 l-20,8" stroke="#5a3a10" stroke-width="5" stroke-linecap="round"/>`
      : mood === 'traurig' ? `<path d="M26,34 l16,-6 M74,34 l-16,-6" stroke="#5a3a10" stroke-width="4" stroke-linecap="round"/>`
        : mood === 'ueberrascht' ? `<path d="M26,26 q10,-8 20,0 M54,26 q10,-8 20,0" stroke="#5a3a10" stroke-width="4" fill="none" stroke-linecap="round"/>` : '';
    const mouth = mood === 'froh' ? `<path d="M30,60 q20,24 40,0z" fill="#8a2a1a"/><path d="M36,64 q14,10 28,0" fill="#e86a6a"/>`
      : mood === 'traurig' ? `<path d="M32,72 q18,-16 36,0" stroke="#5a2a10" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M30,52 q-5,10 0,14 q5,-4 0,-14z" fill="#5ab0f0"/>`
        : mood === 'wuetend' ? `<path d="M32,70 q18,-10 36,0" stroke="#5a2a10" stroke-width="5" fill="none" stroke-linecap="round"/>`
          : `<ellipse cx="50" cy="68" rx="9" ry="11" fill="#8a2a1a"/>`;
    const fill = mood === 'wuetend' ? '#f28a6a' : mood === 'traurig' ? '#9cc8f0' : 'url(#g2Face)';
    return wrap('0 0 100 100', `<circle cx="51" cy="53" r="42" fill="#000" opacity=".12"/><circle cx="50" cy="50" r="42" fill="${fill}" stroke="${mood === 'traurig' ? '#5a8ac0' : mood === 'wuetend' ? '#c04a2a' : '#c88a12'}" stroke-width="4"/>
      <ellipse cx="34" cy="28" rx="12" ry="7" fill="#fff" opacity=".35"/>${brows}${eyes}${mouth}
      ${mood !== 'traurig' && mood !== 'wuetend' ? `<circle cx="24" cy="58" r="6" fill="#f28b82" opacity=".45"/><circle cx="76" cy="58" r="6" fill="#f28b82" opacity=".45"/>` : ''}`);
  };

  /* ---------- Bewegungs-Bilder ---------- */
  // kleiner Ritter aus Gelenkpunkten: kopf, hals, hüfte, hände, füße
  const kid = (p) => {
    const limb = (a, b, c = 'url(#gSteel)', w = 15) => `<path d="M${a[0]},${a[1]} L${b[0]},${b[1]}" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/>`;
    return `<ellipse cx="${p.shadow || 100}" cy="186" rx="40" ry="7" fill="#000" opacity=".18"/>
      ${limb(p.hip, p.fl, '#b7c2cf')}${limb(p.hip, p.fr, '#d8dee6')}
      <circle cx="${p.fl[0]}" cy="${p.fl[1]}" r="8" fill="#6b3f22"/><circle cx="${p.fr[0]}" cy="${p.fr[1]}" r="8" fill="#6b3f22"/>
      ${limb(p.neck, p.hl, '#b7c2cf', 12)}
      <path d="M${p.neck[0]},${p.neck[1]} L${p.hip[0]},${p.hip[1]}" stroke="url(#gBlue)" stroke-width="34" stroke-linecap="round"/>
      <path d="M${p.neck[0] - 6},${p.neck[1] + 10} L${p.hip[0] - 6},${p.hip[1] - 4}" stroke="#7fb0ff" stroke-width="5" stroke-linecap="round" opacity=".5"/>
      ${limb(p.neck, p.hr, '#d8dee6', 12)}
      <circle cx="${p.hl[0]}" cy="${p.hl[1]}" r="7" fill="#f6c9a6"/><circle cx="${p.hr[0]}" cy="${p.hr[1]}" r="7" fill="#f6c9a6"/>
      <circle cx="${p.head[0]}" cy="${p.head[1]}" r="22" fill="url(#gSteel)"/>
      <path d="M${p.head[0]},${p.head[1] - 20} c-10,-10 -14,-20 -6,-26 c4,8 10,12 14,18" fill="#d93a3a"/>
      <circle cx="${p.head[0] + 4}" cy="${p.head[1] + 2}" r="14" fill="#f6c9a6"/>
      <circle cx="${p.head[0] - 1}" cy="${p.head[1]}" r="2.4" fill="#2a1c10"/><circle cx="${p.head[0] + 9}" cy="${p.head[1]}" r="2.4" fill="#2a1c10"/>
      <path d="M${p.head[0]},${p.head[1] + 7} q5,5 10,0" stroke="#7a2e1e" stroke-width="2.5" fill="none" stroke-linecap="round"/>`;
  };
  const lines = (pts) => pts.map(d => `<path d="${d}" stroke="#4f86d6" stroke-width="5" fill="none" stroke-linecap="round" opacity=".7"/>`).join('');
  const MOVE = {
    galopp: () => kid({ head: [108, 52], neck: [104, 78], hip: [96, 122], hl: [132, 96], hr: [140, 104], fl: [64, 160], fr: [132, 174] }) + lines(['M30,90 h24', 'M22,110 h26', 'M30,130 h22']) + `<path d="M140,100 q20,-10 34,-30" stroke="#8a5a30" stroke-width="4" fill="none"/>`,
    gross: () => kid({ head: [100, 54], neck: [100, 80], hip: [100, 128], hl: [76, 22], hr: [124, 22], fl: [88, 182], fr: [112, 182] }) + lines(['M44,90 v-30 l-8,10 M44,60 l8,10', 'M156,90 v-30 l-8,10 M156,60 l8,10']),
    klein: () => kid({ head: [100, 104], neck: [100, 128], hip: [104, 160], hl: [74, 150], hr: [128, 150], fl: [80, 184], fr: [126, 184] }) + lines(['M44,60 v30 l-8,-10 M44,90 l8,-10', 'M156,60 v30 l-8,-10 M156,90 l8,-10']),
    stampfen: () => kid({ head: [100, 46], neck: [100, 72], hip: [100, 120], hl: [68, 100], hr: [134, 96], fl: [92, 182], fr: [130, 136] }) + lines(['M70,184 l-14,-10', 'M100,190 l-6,-14', 'M118,184 l12,-10']),
    flattern: () => kid({ head: [100, 54], neck: [100, 80], hip: [100, 128], hl: [42, 62], hr: [158, 62], fl: [88, 182], fr: [112, 182] }) + `<path d="M42,62 q-16,10 -10,26 M50,68 q-12,14 -4,26 M158,62 q16,10 10,26 M150,68 q12,14 4,26" stroke="#7fb8e8" stroke-width="7" fill="none" stroke-linecap="round"/>` + lines(['M30,40 q-10,10 0,20', 'M170,40 q10,10 0,20']),
    schleichen: () => kid({ head: [86, 66], neck: [92, 90], hip: [108, 130], hl: [92, 80], hr: [70, 110], fl: [84, 182], fr: [140, 178], shadow: 110 }) + `<path d="M150,184 l6,0 M166,180 l6,0 M182,184 l6,0" stroke="#8a7a6a" stroke-width="5" stroke-linecap="round"/>` + `<text x="40" y="54" font-family="Andika, sans-serif" font-size="24" font-weight="700" fill="#4f86d6">psst</text>`,
    huepfen: () => kid({ head: [100, 34], neck: [100, 60], hip: [100, 106], hl: [70, 30], hr: [130, 30], fl: [82, 150], fr: [118, 150], shadow: 100 }) + lines(['M60,170 q40,-14 80,0', 'M70,182 q30,-8 60,0'])
  };
  A.move = kind => wrap('0 0 200 200', (MOVE[kind] || MOVE.huepfen)());
})();
