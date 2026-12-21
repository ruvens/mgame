/* Ritter Maxi 3 – Puzzles: Formen legen, Mosaik, Spiegelbild, Schatten, Labyrinth, Bildgeschichte,
   Was gehört nicht dazu, Memory, Bilder-Sudoku, Farben-Codeschloss.
   Regeln wie überall: kein „falsch“. 1. Fehlversuch: Trost, 2.: Tipp, danach wird die Lösung gezeigt. */
{
  const G = window.G, A = window.ART;
  const { say, setText, pick, shuffle, wait, cap, rnd, esc } = G;
  const task = G.task;
  const T = G.T;
  const CATS = ['build', 'mosaic', 'mirror', 'shadow', 'maze', 'order', 'odd', 'memory', 'sudoku', 'colorlock'];
  CATS.forEach(k => { G.CAT[k] = 'logik'; });

  /* ---------- Bausteine ---------- */
  const COL = G.COL;                                   // rot, blau, gelb, grün, lila
  const COLS = Object.keys(COL);
  const hasPic = w => !!(A.I && A.I[w]);
  const word = w => A.word ? A.word(w) : '';
  const NAMES = { SONNE2: 'Sonne', EISBAER: 'Eisbär', PFUETZE: 'Pfütze', GIESSKANNE: 'Gießkanne', HOEHLE: 'Höhle', WINTER: 'Winter', MUENZE: 'Münze' };
  const nameOf = w => NAMES[w] || cap(w);
  const ARTICLE = { SONNE2: 'die', EISBAER: 'der', SCHNEEMANN: 'der', SCHNEEFLOCKE: 'die', BADEHOSE: 'die', GUMMISTIEFEL: 'der', SCHIFF: 'das', SCHNECKE: 'die', WINTER: 'der', KISTE: 'die', STOCK: 'der' };
  const artOf = w => (G.ART_DE && G.ART_DE[w]) || ARTICLE[w] || '';
  const zuDem = w => ({ der: 'zum', das: 'zum', die: 'zur' }[artOf(w)] || 'zu');
  const again = () => `<button class="btn small" data-r>${A.icon.speaker} Nochmal hören</button>`;
  const bindAgain = p => { const b = task.querySelector('[data-r]'); if (b) b.onclick = () => say(p); };
  // Gibt es ein Bild für diesen Gegenstand? (A.obj malt sonst einen Stein)
  const objMissing = (() => { let none = null; return n => { if (!A.obj) return true; none = none || A.obj('__nix__'); return A.obj(n) === none; }; })();
  const obj = (n, o) => A.obj ? A.obj(n, o) : '';
  const adjE = c => c === 'lila' ? 'lila' : c + 'es';   // ein rotes Steinchen

  /* =========================================================
     FORMEN ZUSAMMENSETZEN
     ========================================================= */
  const SHAPE_NAME = { tri: 'Dreieck', rect: 'Rechteck', sq: 'Quadrat', hull: 'Halbkreis', dome: 'Halbkreis', circle: 'Kreis', star: 'Stern' };
  const pathOf = (k, w, h) => ({
    tri: `M0,${h} L${w / 2},0 L${w},${h}Z`,
    rect: `M0,0 H${w} V${h} H0Z`,
    sq: `M0,0 H${w} V${h} H0Z`,
    hull: `M0,0 H${w} A${w / 2},${h} 0 0 1 0,0Z`,
    dome: `M0,${h} A${w / 2},${h} 0 0 1 ${w},${h}Z`,
    circle: `M0,${h / 2} A${w / 2},${h / 2} 0 1 1 ${w},${h / 2} A${w / 2},${h / 2} 0 1 1 0,${h / 2}Z`,
    star: (() => { const cx = w / 2, cy = h / 2, R = w / 2, r = w / 4.6; return 'M' + Array.from({ length: 10 }, (_, i) => { const a = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? r : R; return `${(cx + Math.cos(a) * rr).toFixed(1)},${(cy + Math.sin(a) * rr).toFixed(1)}`; }).join(' L') + 'Z'; })()
  }[k]);
  const TARGETS = {
    haus: { name: 'ein Haus', lv: [1, 2], slots: [{ k: 'sq', w: 100, h: 84, x: 50, y: 78, c: '#f3c46a' }, { k: 'tri', w: 136, h: 70, x: 32, y: 10, c: '#d9463b' }] },
    boot: { name: 'ein Boot', lv: [1, 2], slots: [{ k: 'hull', w: 164, h: 52, x: 18, y: 110, c: '#a8642a' }, { k: 'tri', w: 80, h: 96, x: 62, y: 10, c: '#f6f0e0' }] },
    schiff: { name: 'ein Schiff', lv: [2, 3], slots: [{ k: 'hull', w: 176, h: 54, x: 12, y: 112, c: '#8a5a2a' }, { k: 'rect', w: 14, h: 104, x: 93, y: 8, c: '#6b3f20' }, { k: 'tri', w: 104, h: 74, x: 48, y: 24, c: '#d9463b' }] },
    bogen: { name: 'einen Römerbogen', lv: [3], slots: [{ k: 'rect', w: 34, h: 96, x: 36, y: 66, c: '#efe6d2' }, { k: 'rect', w: 34, h: 96, x: 130, y: 66, c: '#efe6d2' }, { k: 'dome', w: 128, h: 56, x: 36, y: 10, c: '#d8c8a8' }] },
    tanne: { name: 'einen Tannenbaum', lv: [2, 3], slots: [{ k: 'tri', w: 96, h: 56, x: 52, y: 6, c: '#3f8a3e' }, { k: 'tri', w: 144, h: 66, x: 28, y: 54, c: '#2f7a34' }, { k: 'rect', w: 28, h: 42, x: 86, y: 120, c: '#8a5a30' }] },
    turm: { name: 'einen Turm', lv: [3], slots: [{ k: 'rect', w: 72, h: 104, x: 64, y: 58, c: '#b8b0a4' }, { k: 'tri', w: 96, h: 52, x: 52, y: 6, c: '#2f6fd6' }] }
  };
  const DISTRACT = [{ k: 'circle', w: 70, h: 70, c: '#3fa34d' }, { k: 'star', w: 80, h: 80, c: '#ffcf2a' }, { k: 'circle', w: 60, h: 60, c: '#8a4bb0' }];
  const sameShape = (a, b) => a.k === b.k && a.w === b.w && a.h === b.h;

  T.build = my => new Promise(res => {
    const lv = G.lv('logik');
    const keys = Object.keys(TARGETS).filter(k => TARGETS[k].lv.includes(lv));
    const tg = TARGETS[pick(keys)];
    const st = { tries: 0, shown: false };
    const nD = lv === 1 ? 1 : 2;
    const dis = shuffle(DISTRACT.filter(d => !tg.slots.some(s => sameShape(s, d)))).slice(0, nD);
    const pieces = shuffle([...tg.slots.map((s, i) => ({ ...s, slot: i })), ...dis.map(d => ({ ...d, slot: -1 }))]);
    const S = Math.max(...pieces.map(p => Math.max(p.w, p.h))) + 12;
    const pieceSvg = p => `<svg viewBox="0 0 ${S} ${S}" aria-hidden="true"><path transform="translate(${(S - p.w) / 2},${(S - p.h) / 2})" d="${pathOf(p.k, p.w, p.h)}" fill="${p.c}" stroke="#5a4030" stroke-width="3" stroke-linejoin="round"/></svg>`;
    const filled = tg.slots.map(() => false);
    const prompt = `Bau ${tg.name}! Schau dir den gestrichelten Umriss an. Tippe auf die Formen, die hineinpassen.`;
    setText(prompt); G.ask(prompt); G.showLvl('logik');
    const outline = () => `<svg viewBox="0 0 200 172" class="pz-target" aria-hidden="true">${tg.slots.map((s, i) => filled[i]
      ? `<path class="pz-in" transform="translate(${s.x},${s.y})" d="${pathOf(s.k, s.w, s.h)}" fill="${s.c}" stroke="#5a4030" stroke-width="3" stroke-linejoin="round"/>`
      : `<path transform="translate(${s.x},${s.y})" d="${pathOf(s.k, s.w, s.h)}" fill="#fff8" stroke="#8a7a6a" stroke-width="3" stroke-dasharray="8 6" stroke-linejoin="round"/>`).join('')}</svg>`;
    task.innerHTML = `<div class="pz-build"><div class="pz-outline">${outline()}</div>
      <div class="pz-tray">${pieces.map((p, i) => `<button class="ans pz-piece" data-i="${i}" aria-label="${SHAPE_NAME[p.k]}">${pieceSvg(p)}</button>`).join('')}</div></div>${again()}`;
    bindAgain(prompt);
    const nextSlot = () => filled.findIndex(f => !f);
    const glow = () => {
      task.querySelectorAll('.pz-piece').forEach(b => b.classList.remove('glow'));
      const ns = nextSlot(); if (ns < 0) return;
      const i = pieces.findIndex((p, j) => !task.querySelector(`.pz-piece[data-i="${j}"]`).classList.contains('used') && sameShape(p, tg.slots[ns]));
      task.querySelector(`.pz-piece[data-i="${i}"]`)?.classList.add('glow');
    };
    task.querySelectorAll('.pz-piece').forEach(b => b.onclick = async () => {
      if (my !== G.gen || b.classList.contains('used')) return;
      const p = pieces[+b.dataset.i];
      const si = tg.slots.findIndex((s, i) => !filled[i] && sameShape(s, p));
      if (si >= 0) {
        filled[si] = true; b.classList.add('used'); b.classList.remove('glow'); G.sfx('pop');
        task.querySelector('.pz-outline').innerHTML = outline();
        if (filled.every(Boolean)) { await G.win(task.querySelector('.pz-outline'), { cat: 'logik', tries: st.tries, shown: st.shown }); res(); return; }
        if (st.shown) glow();
        else { const t = `Super, das ${SHAPE_NAME[p.k]} passt! Was fehlt noch?`; setText(t); say(t, false); }
      } else {
        if (st.shown) { glow(); say('Tippe auf die leuchtende Form!'); return; }
        const ns = tg.slots[nextSlot()];
        await G.miss(st, my, `Schau genau hin: Im Umriss fehlt noch ein ${SHAPE_NAME[ns.k]}. Ein ${{ tri: 'Dreieck hat drei Ecken', sq: 'Quadrat hat vier gleiche Seiten', rect: 'Rechteck ist lang und hat vier Ecken', hull: 'Halbkreis ist ein halber Kreis', dome: 'Halbkreis ist ein halber Kreis' }[ns.k]}.`,
          'Tippe auf die leuchtende Form!', glow, b, 'logik');
      }
    });
  });

  /* =========================================================
     MOSAIK ERGÄNZEN
     ========================================================= */
  const tile = (c, k = 'plain') => {
    if (A.mosaicTile) return A.mosaicTile(COL[c], k);
    const mark = { dot: `<circle cx="50" cy="50" r="15" fill="#fff" opacity=".75"/>`, stripe: `<path d="M18,38 H82 M18,62 H82" stroke="#fff" stroke-width="10" opacity=".75"/>`, cross: `<path d="M30,30 L70,70 M70,30 L30,70" stroke="#fff" stroke-width="10" stroke-linecap="round" opacity=".75"/>`, plain: '' }[k];
    return `<svg viewBox="0 0 100 100" aria-hidden="true"><rect x="5" y="5" width="90" height="90" rx="12" fill="${COL[c]}" stroke="#0003" stroke-width="4"/>${mark}</svg>`;
  };
  const KIND_NAME = { plain: 'ohne Muster', dot: 'mit Punkt', stripe: 'mit Streifen', cross: 'mit Kreuz' };
  T.mosaic = my => {
    const lv = G.lv('logik');
    const n = lv === 1 ? 3 : 4;
    const cs = shuffle(COLS);
    let f, tip, two = false;
    if (lv === 1) {
      const t = pick(['checker', 'rows']);
      f = t === 'checker' ? (r, c) => [cs[(r + c) % 2], 'plain'] : (r, c) => [cs[r % 2], 'plain'];
      tip = t === 'checker' ? 'Die Farben wechseln sich immer ab, wie bei einem Schachbrett.' : 'Jede Reihe hat eine Farbe. Die Farben wechseln sich ab.';
    } else if (lv === 2) {
      const t = pick(['checker', 'rows', 'cols', 'diag']);
      f = { checker: (r, c) => [cs[(r + c) % 2], 'plain'], rows: (r, c) => [cs[r % 3], 'plain'], cols: (r, c) => [cs[c % 2], 'dot'], diag: (r, c) => [cs[(r + c) % 3], 'plain'] }[t];
      tip = { checker: 'Die Farben wechseln sich immer ab, wie bei einem Schachbrett.', rows: 'Jede Reihe hat eine Farbe. Schau, welche Farbe in der Reihe ist.', cols: 'Jede Spalte von oben nach unten hat eine Farbe.', diag: 'Die Farben laufen schräg wie eine Treppe.' }[t];
    } else {
      two = true;
      const ks = shuffle(['dot', 'stripe', 'cross', 'plain']);
      const t = pick(['rowcol', 'checkdiag']);
      f = t === 'rowcol' ? (r, c) => [cs[r % 2], ks[c % 2]] : (r, c) => [cs[(r + c) % 2], ks[r % 2]];
      tip = t === 'rowcol' ? 'Die Farbe hängt von der Reihe ab, das Muster von der Spalte.' : 'Die Farben wechseln sich ab wie bei einem Schachbrett. Das Muster wechselt von Reihe zu Reihe.';
    }
    const miss = rnd(0, n * n - 1), mr = Math.floor(miss / n), mc = miss % n;
    const [ac, ak] = f(mr, mc);
    const ans = ac + ':' + ak;
    const pool = new Map([[ans, [ac, ak]]]);
    const usedC = [...new Set(Array.from({ length: n * n }, (_, i) => f(Math.floor(i / n), i % n)[0]))];
    while (pool.size < 3) {
      const c = two ? pick(Math.random() < .5 ? usedC : COLS) : pick(COLS.filter(x => x !== ac));
      const k = two ? pick(['dot', 'stripe', 'cross', 'plain']) : ak;
      pool.set(c + ':' + k, [c, k]);
    }
    const grid = `<div class="pz-mosaic n${n}">${Array.from({ length: n * n }, (_, i) => i === miss ? `<span class="pz-hole glow">?</span>` : `<span>${tile(...f(Math.floor(i / n), i % n))}</span>`).join('')}</div>`;
    const descr = (c, k) => two ? `ein ${adjE(c)} Steinchen ${KIND_NAME[k]}` : `ein ${adjE(c)} Steinchen`;
    return G.quiz({
      my, cat: 'logik', prompt: 'Im Mosaik fehlt ein Steinchen! Welches passt in das Loch mit dem Fragezeichen?', text: 'Welches Steinchen fehlt?',
      top: grid, opts: shuffle([...pool.values()]).map(([c, k]) => ({ v: c + ':' + k, label: descr(c, k), html: tile(c, k) })), ans, cls: 'pz-tiles',
      tip, solve: `Hier fehlt ${descr(ac, ak)}.`
    });
  };

  /* =========================================================
     SPIEGELBILD
     ========================================================= */
  T.mirror = my => new Promise(res => {
    const lv = G.lv('logik');
    const R = lv === 1 ? 3 : 4, H = lv === 3 ? 3 : 2;
    const color = pick(['rot', 'blau', 'grün', 'lila']);
    let left;
    do { left = Array.from({ length: R }, () => Array.from({ length: H }, () => Math.random() < .5)); }
    while (left.flat().filter(Boolean).length < Math.max(2, Math.round(R * H * .35)) || left.flat().every(Boolean));
    const need = left.map(row => row.slice().reverse());   // rechte Hälfte: gespiegelt
    const painted = need.map(row => row.map(() => false));
    const st = { tries: 0, shown: false };
    const prompt = 'Das ist ein Ritterschild. Nur die linke Hälfte ist bemalt. Male die rechte Hälfte genau gleich, wie im Spiegel! Tippe auf die Kästchen.';
    setText(prompt); G.ask(prompt); G.showLvl('logik');
    task.innerHTML = `<div class="pz-mirror" style="--h:${H};--c:${COL[color]}">${left.map((row, r) => `<div class="pz-mrow">
        <div class="pz-half">${row.map(on => `<span class="${on ? 'on' : ''}"></span>`).join('')}</div><i class="pz-line"></i>
        <div class="pz-half">${need[r].map((_, j) => `<button class="pz-cell" data-r="${r}" data-j="${j}" aria-label="Kästchen"></button>`).join('')}</div></div>`).join('')}</div>${again()}`;
    bindAgain(prompt);
    const left2do = () => need.reduce((a, row, r) => a + row.filter((x, j) => x && !painted[r][j]).length, 0);
    const glow = () => task.querySelectorAll('.pz-cell').forEach(b => { const r = +b.dataset.r, j = +b.dataset.j; b.classList.toggle('glow', need[r][j] && !painted[r][j]); });
    task.querySelectorAll('.pz-cell').forEach(b => b.onclick = async () => {
      if (my !== G.gen) return;
      const r = +b.dataset.r, j = +b.dataset.j;
      if (painted[r][j]) return;
      if (need[r][j]) {
        painted[r][j] = true; b.classList.add('on'); b.classList.remove('glow'); G.sfx('pop');
        if (!left2do()) { await G.win(task.querySelector('.pz-mirror'), { cat: 'logik', tries: st.tries, shown: st.shown }); res(); }
      } else {
        if (st.shown) { glow(); say('Tippe auf die leuchtenden Kästchen!'); return; }
        await G.miss(st, my, 'Schau dir jede Reihe an. Was links ganz nah an der Mitte ist, ist rechts auch ganz nah an der Mitte.', 'Tippe auf die leuchtenden Kästchen!', glow, b, 'logik');
      }
    });
  });

  /* =========================================================
     SCHATTEN ZUORDNEN
     ========================================================= */
  const SHADOW_WORDS = ['WAL', 'KRAKE', 'HAI', 'DELFIN', 'KREBS', 'PFERD', 'HUHN', 'SCHIFF', 'HELM', 'ANKER', 'KAMEL', 'EISBAER', 'FISCH', 'KATZE', 'HASE', 'DRACHE', 'FROSCH', 'KRONE', 'SCHWERT', 'BOOT', 'SCHNEEMANN', 'HUT', 'APFEL', 'BANANE', 'RAKETE', 'BAUM', 'HAUS', 'MAUS', 'HUND', 'SCHNECKE', 'ZAUBERSTAB'];
  T.shadow = my => {
    const lv = G.lv('logik');
    const cand = SHADOW_WORDS.filter(hasPic);
    const W = pick(cand);
    const others = shuffle(cand.filter(x => x !== W)).slice(0, lv === 3 ? 3 : 2);
    const flip = lv === 3 && Math.random() < .5;
    const art = artOf(W);
    return G.quiz({
      my, cat: 'logik', prompt: `Schau mal, ${art ? art + ' ' : ''}${nameOf(W)}. Welcher Schatten gehört ${art ? zuDem(W) + ' ' : 'zu '}${nameOf(W)}?`, text: `Welcher Schatten gehört ${art ? zuDem(W) + ' ' : 'zu '}${nameOf(W)}?`,
      top: `<div class="pic big">${word(W)}</div>`,
      opts: shuffle([W, ...others]).map(w => ({ v: w, label: 'Schatten', html: `<span class="pz-sil${flip ? ' flip' : ''}">${word(w)}</span>` })), ans: W, cls: 'pz-sils',
      tip: `Schau dir den Umriss genau an. Wo siehst du die Form ${art === 'die' ? 'der' : 'vom'} ${nameOf(W)}?`, solve: `Das ist der Schatten ${art === 'die' ? 'der' : 'vom'} ${nameOf(W)}.`
    });
  };

  /* =========================================================
     LABYRINTH
     ========================================================= */
  function makeMaze(N) {
    const open = Array.from({ length: N * N }, () => new Set());
    const seen = new Set([0]), stack = [0];
    while (stack.length) {
      const c = stack[stack.length - 1], r = Math.floor(c / N), k = c % N;
      const nb = [[r - 1, k], [r + 1, k], [r, k - 1], [r, k + 1]].filter(([a, b]) => a >= 0 && b >= 0 && a < N && b < N).map(([a, b]) => a * N + b).filter(x => !seen.has(x));
      if (!nb.length) { stack.pop(); continue; }
      const n = pick(nb); open[c].add(n); open[n].add(c); seen.add(n); stack.push(n);
    }
    return open;
  }
  function mazePath(open, from, to) {
    const prev = new Map([[from, -1]]), q = [from];
    while (q.length) { const c = q.shift(); if (c === to) break; for (const n of open[c]) if (!prev.has(n)) { prev.set(n, c); q.push(n); } }
    const p = []; for (let c = to; c !== -1 && c !== undefined; c = prev.get(c)) p.unshift(c);
    return p;
  }
  T.maze = my => new Promise(res => {
    const lv = G.lv('logik'), N = lv + 3;
    const open = makeMaze(N), goal = N * N - 1;
    let pos = 0, bumps = 0, shown = false;
    const trail = new Set([0]);
    const prompt = 'Hilf Mimi durch den dunklen Geheimgang zum Geschenk! Tippe immer auf ein Feld direkt neben Mimi, wo keine Wand ist.';
    setText(prompt); G.ask(prompt); G.showLvl('logik');
    const fips = hasPic('KATZE') ? word('KATZE') : '<b>M</b>';
    const pearl = !objMissing('geschenk') ? obj('geschenk') : objMissing('perle') ? `<svg viewBox="0 0 100 100"><circle cx="50" cy="54" r="26" fill="#fbf6ee" stroke="#c8b8a0" stroke-width="4"/><circle cx="42" cy="44" r="8" fill="#fff"/></svg>` : obj('perle');
    task.innerHTML = `<div class="pz-maze" style="--n:${N}">${Array.from({ length: N * N }, (_, c) => {
      const r = Math.floor(c / N), k = c % N, o = open[c];
      const w = [!o.has(c - N) || r === 0 ? 'wt' : '', !o.has(c + 1) || k === N - 1 ? 'wr' : '', !o.has(c + N) || r === N - 1 ? 'wb' : '', !o.has(c - 1) || k === 0 ? 'wl' : ''].join(' ');
      return `<button class="mz ${w}" data-c="${c}" aria-label="Feld"><span class="goal">${c === goal ? pearl : ''}</span></button>`;
    }).join('')}<div class="pz-fips">${fips}</div></div>${again()}`;
    bindAgain(prompt);
    const cells = [...task.querySelectorAll('.mz')];
    const fipsEl = task.querySelector('.pz-fips');
    const place = () => { fipsEl.style.setProperty('--r', Math.floor(pos / N)); fipsEl.style.setProperty('--k', pos % N); cells.forEach((b, i) => b.classList.toggle('trail', trail.has(i))); };
    const showPath = () => { const p = new Set(mazePath(open, pos, goal)); cells.forEach((b, i) => b.classList.toggle('glow', shown && p.has(i) && i !== pos)); };
    place();
    const BUMP = ['Da ist eine Wand. Mimi läuft nur dahin, wo der Weg offen ist.', 'Mimi kann immer nur ein Feld weiter tapsen.', 'Hoppla, da geht es nicht weiter. Such den offenen Weg!'];
    cells.forEach(b => b.onclick = async () => {
      if (my !== G.gen) return;
      const c = +b.dataset.c;
      if (c === pos) return;
      if (open[pos].has(c)) {
        pos = c; trail.add(c); place(); G.sfx('pop');
        if (shown) showPath();
        if (pos === goal) {
          cells.forEach(x => x.classList.remove('glow'));
          await G.win(fipsEl, { cat: 'logik', tries: bumps > 1 ? 1 : 0, shown, praise: 'Geschafft! Mimi ist beim Geschenk. Du hast den Weg gefunden!' }); res();
        }
        return;
      }
      bumps++; G.sfx('no');
      b.classList.remove('wrong'); void b.offsetWidth; b.classList.add('wrong');
      if (bumps >= 4 && !shown) {
        shown = true; showPath();
        const t = `Schau, ${G.petName()} zeigt dir den Weg. Folge den leuchtenden Feldern!`; setText(t); say(t, false);
      } else if (!shown) { const t = BUMP[(bumps - 1) % BUMP.length]; setText(t); say(t, false); }
      else say('Folge den leuchtenden Feldern!', false);
    });
  });

  /* =========================================================
     BILDGESCHICHTE ORDNEN
     ========================================================= */
  const STORY = {
    blume: { q: 'Wie wächst eine Blume?', d: ['Ein Samen liegt in der Erde.', 'Ein kleiner Keim wächst heraus.', 'Eine Knospe kommt.', 'Die Blume blüht.'], three: [0, 1, 3] },
    schneemann: { q: 'Was passiert mit dem Schneemann?', d: ['Ein Kind rollt eine Schneekugel.', 'Der Schneemann ist fertig.', 'Die Sonne scheint, der Schneemann schmilzt.', 'Jetzt ist nur noch eine Pfütze da.'], three: [1, 2, 3] }
  };
  const storyPic = (kind, step) => A.story ? A.story(kind, step) : `<svg viewBox="0 0 100 100"><rect x="6" y="6" width="88" height="88" rx="14" fill="#f6e6bc"/><text x="50" y="66" text-anchor="middle" font-size="48" font-weight="700" fill="#8a5a30">${step + 1}</text></svg>`;
  T.order = my => new Promise(res => {
    const lv = G.lv('logik');
    const kind = pick(Object.keys(STORY)), sd = STORY[kind];
    const steps = lv === 1 ? sd.three : [0, 1, 2, 3];
    const n = steps.length;
    const shuffled = shuffle(steps.map((s, i) => i));
    const st = { tries: 0, shown: false };
    let next = 0;
    const prompt = `${sd.q} Bring die Bilder in die richtige Reihenfolge! Tippe zuerst auf das Bild, das am Anfang passiert.`;
    setText(prompt); G.ask(prompt); G.showLvl('logik');
    task.innerHTML = `<div class="pz-story">${shuffled.map(i => `<button class="ans pz-pic" data-i="${i}" aria-label="Bild">${storyPic(kind, steps[i])}</button>`).join('')}</div>
      <div class="pz-sslots">${steps.map((s, i) => `<span class="pz-sslot" data-s="${i}"><b>${i + 1}</b></span>`).join('')}</div>${again()}`;
    bindAgain(prompt);
    const glow = () => task.querySelectorAll('.pz-pic').forEach(b => b.classList.toggle('glow', +b.dataset.i === next));
    task.querySelectorAll('.pz-pic').forEach(b => b.onclick = async () => {
      if (my !== G.gen || b.classList.contains('placed')) return;
      const i = +b.dataset.i;
      if (i === next) {
        G.sfx('count', next);
        const slot = task.querySelector(`.pz-sslot[data-s="${next}"]`);
        slot.innerHTML = storyPic(kind, steps[i]); slot.classList.add('full');
        b.classList.add('placed'); b.classList.remove('glow');
        next++;
        if (next === n) { await G.win(task.querySelector('.pz-sslots'), { cat: 'logik', tries: st.tries, shown: st.shown, praise: `Richtig! ${steps.map(s => sd.d[s]).join(' ')}` }); res(); return; }
        if (st.shown) glow();
      } else {
        if (st.shown) { glow(); say('Tippe auf das Leuchtende!'); return; }
        await G.miss(st, my, `Was passiert ${next === 0 ? 'zuerst' : 'danach'}? ${sd.d[steps[next]]}`, 'Tippe auf das Leuchtende!', glow, b, 'logik');
      }
    });
  });

  /* =========================================================
     WAS GEHÖRT NICHT DAZU?
     ========================================================= */
  const ODD = [
    { in: ['FISCH', 'KRAKE', 'MUSCHEL', 'WAL', 'HAI', 'KREBS', 'DELFIN'], out: ['SCHNEEMANN', 'EISBAER', 'KAMEL', 'HUHN', 'PFERD'], tip: 'Fast alle wohnen im Meer.', why: 'wohnt nicht im Meer' },
    { in: ['SCHNEEMANN', 'EISBAER', 'SCHNEEFLOCKE', 'WINTER'], out: ['SONNE2', 'BADEHOSE', 'PIZZA', 'BANANE'], tip: 'Fast alles gehört zum kalten Winter.', why: 'gehört nicht zum Winter' },
    { in: ['BOOT', 'SCHIFF', 'SEGEL', 'ANKER'], out: ['KAMEL', 'HUHN', 'BAUM', 'AUTO'], tip: 'Fast alles gehört zu einem Schiff auf dem Wasser.', why: 'gehört nicht aufs Wasser' },
    { in: ['APFEL', 'BANANE', 'TOMATE', 'PIZZA'], out: ['HELM', 'BOOT', 'HUT', 'SCHWERT'], tip: 'Fast alles kann man essen.', why: 'kann man nicht essen' },
    { in: ['HUND', 'KATZE', 'PFERD', 'HUHN', 'HASE', 'MAUS', 'KAMEL'], out: ['SCHIFF', 'KRONE', 'BALL', 'HAUS'], tip: 'Fast alle sind Tiere.', why: 'ist kein Tier' },
    { in: ['HUT', 'HOSE', 'GUMMISTIEFEL', 'BADEHOSE', 'HELM'], out: ['FISCH', 'APFEL', 'BAUM'], tip: 'Fast alles kann man anziehen.', why: 'kann man nicht anziehen' }
  ];
  T.odd = my => {
    const lv = G.lv('logik'), n = lv === 1 ? 3 : 4;
    const sets = ODD.map(s => ({ ...s, in: s.in.filter(hasPic), out: s.out.filter(hasPic) })).filter(s => s.in.length >= n - 1 && s.out.length);
    const s = sets.length ? pick(sets) : { in: ['HUND', 'KATZE'], out: ['BALL'], tip: 'Fast alle sind Tiere.', why: 'ist kein Tier' };
    const out = pick(s.out), ins = shuffle(s.in).slice(0, n - 1);
    const all = shuffle([out, ...ins]);
    const names = all.map(nameOf);
    const art = artOf(out);
    const The = art ? G.up(art) + ' ' : '';
    return G.quiz({
      my, cat: 'logik', prompt: `Was gehört nicht dazu? Schau alle Bilder an: ${names.slice(0, -1).join(', ')} und ${names[names.length - 1]}.`, text: 'Was gehört nicht dazu?',
      opts: all.map(w => ({ v: w, label: nameOf(w), html: `${word(w)}<small>${nameOf(w)}</small>` })), ans: out, cls: 'pz-odd',
      tip: s.tip, solve: `${The}${nameOf(out)} ${s.why}.`,
      praise: `Genau! ${The}${nameOf(out)} ${s.why}.`
    });
  };

  /* =========================================================
     MEMORY MIT WIKINGERSCHILDEN
     ========================================================= */
  const SHIELD_FALL = ['#e2433b', '#2f6fd6', '#ffcf2a', '#3fa34d', '#8a4bb0', '#f28a2a', '#2ab0b0', '#c8508a'];
  const vshield = i => A.vshield ? A.vshield(i) : `<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="42" fill="${SHIELD_FALL[i]}" stroke="#6b3f20" stroke-width="6"/><circle cx="50" cy="50" r="10" fill="#c8c8d0"/><text x="50" y="30" text-anchor="middle" font-size="18" font-weight="700" fill="#fff">${i + 1}</text></svg>`;
  T.memory = my => new Promise(res => {
    const lv = G.lv('logik'), p = lv === 1 ? 3 : lv === 2 ? 4 : 6;
    const ids = shuffle([0, 1, 2, 3, 4, 5, 6, 7]).slice(0, p);
    const deck = shuffle([...ids, ...ids]);
    let first = null, busy = false, moves = 0, found = 0;
    const prompt = 'Memory mit bunten Schilden! Dreh immer zwei Karten um. Findest du die Paare, die gleich aussehen?';
    setText(prompt); G.ask(prompt); G.showLvl('logik');
    task.innerHTML = `<div class="pz-memory c${p === 3 ? 3 : 4}">${deck.map((id, i) => `<button class="mem" data-i="${i}" aria-label="Karte"><span class="back"></span><span class="front">${vshield(id)}</span></button>`).join('')}</div>${again()}`;
    bindAgain(prompt);
    task.querySelectorAll('.mem').forEach(b => b.onclick = async () => {
      if (my !== G.gen || busy || b.classList.contains('open')) return;
      G.reading = false;
      b.classList.add('open'); G.sfx('tap');
      if (!first) { first = b; return; }
      const a = first; first = null; moves++;
      if (deck[+a.dataset.i] === deck[+b.dataset.i]) {
        a.classList.add('done'); b.classList.add('done'); G.sfx('pop'); found++;
        if (found === p) { await wait(300); if (my !== G.gen) return; await G.win(task.querySelector('.pz-memory'), { cat: 'logik', tries: moves <= p + 3 ? 0 : 1, shown: false, praise: 'Super! Du hast alle Paare gefunden. Was für ein gutes Gedächtnis!' }); res(); }
        else if (found === 1) say('Ein Paar! Weiter so.', false);
      } else {
        busy = true;
        await wait(900); if (my !== G.gen) return;
        a.classList.remove('open'); b.classList.remove('open'); busy = false;
        if (moves === p + 2) say('Merk dir gut, wo welcher Schild liegt!', false);
      }
    });
  });

  /* =========================================================
     BILDER-SUDOKU
     ========================================================= */
  const SYM_NAME = { muschel: 'Muschel', stern2: 'Seestern', stern: 'Stern', fisch: 'Fisch', krone: 'Krone', apfel: 'Apfel', ei: 'Ei', pilz: 'Pilz', edelstein: 'Edelstein' };
  T.sudoku = my => new Promise(res => {
    const lv = G.lv('logik'), N = lv === 1 ? 3 : 4, blanks = lv === 1 ? 1 : lv === 2 ? 2 : 4;
    let syms = ['muschel', objMissing('stern2') ? 'stern' : 'stern2', 'fisch', 'krone'].map(s => objMissing(s) ? null : s);
    const spare = ['stern', 'apfel', 'ei', 'pilz', 'edelstein'];
    syms = syms.map(s => s || spare.shift()).filter((s, i, a) => a.indexOf(s) === i);
    while (syms.length < 4) syms.push(spare.shift());
    syms = shuffle(syms).slice(0, N);
    const rows = shuffle([...Array(N).keys()]), cols = shuffle([...Array(N).keys()]);
    const grid = rows.map(r => cols.map(c => (r + c) % N));
    const perm = shuffle([...Array(N).keys()]);                     // eine Lücke pro Reihe und Spalte
    const holes = shuffle(perm.map((c, r) => [r, c])).slice(0, blanks);
    const filled = new Set();
    let cur = 0;
    const st = { tries: 0, shown: false };
    const prompt = `Bilder-Rätsel! In jeder Reihe und in jeder Spalte kommt jedes Bild nur einmal vor. Welches Bild fehlt im leuchtenden Feld?`;
    setText(prompt); G.ask(prompt); G.showLvl('logik');
    const draw = () => {
      task.querySelector('.pz-sudoku').innerHTML = grid.map((row, r) => row.map((v, c) => {
        const hi = holes.findIndex(([a, b]) => a === r && b === c);
        if (hi >= 0 && !filled.has(hi)) return `<span class="hole${hi === cur ? ' cur glow' : ''}">?</span>`;
        return `<span>${obj(syms[v])}</span>`;
      }).join('')).join('');
    };
    task.innerHTML = `<div class="pz-sudoku n${N}"></div><div class="pz-syms">${syms.map((s, i) => `<button class="ans card pz-sym" data-v="${i}" aria-label="${SYM_NAME[s] || s}">${obj(s)}</button>`).join('')}</div>${again()}`;
    bindAgain(prompt); draw();
    const btns = [...task.querySelectorAll('.pz-sym')];
    btns.forEach(b => b.onclick = async () => {
      if (my !== G.gen) return;
      const [r, c] = holes[cur], v = grid[r][c];
      if (+b.dataset.v === v) {
        G.sfx('pop'); filled.add(cur); cur++;
        btns.forEach(x => x.classList.remove('glow', 'dim'));
        draw();
        if (cur === holes.length) { await G.win(task.querySelector('.pz-sudoku'), { cat: 'logik', tries: st.tries, shown: st.shown }); res(); return; }
        const t = 'Super! Und welches Bild fehlt im nächsten leuchtenden Feld?'; setText(t); say(t, false);
      } else {
        if (st.shown && st.tries >= 3) { btns.forEach(x => x.classList.toggle('glow', +x.dataset.v === v)); say('Tippe auf das Leuchtende!'); return; }
        const inRow = grid[r].filter((x, j) => j !== c && !holes.some(([a, bb], hi) => a === r && bb === j && !filled.has(hi))).map(x => SYM_NAME[syms[x]] || syms[x]);
        await G.miss(st, my, `Schau dir die Reihe mit dem leuchtenden Feld an. Da sind schon: ${inRow.join(', ')}. Welches Bild fehlt noch?`,
          `Hier fehlt ${({ Muschel: 'die', Krone: 'die', Fisch: 'der', Seestern: 'der', Stern: 'der', Apfel: 'der', Ei: 'das', Pilz: 'der', Edelstein: 'der' })[SYM_NAME[syms[v]]] || ''} ${SYM_NAME[syms[v]] || ''}. Tippe auf das Leuchtende!`,
          () => btns.forEach(x => { x.classList.toggle('glow', +x.dataset.v === v); x.classList.toggle('dim', +x.dataset.v !== v); }), b, 'logik');
      }
    });
  });

  /* =========================================================
     FARBEN-CODESCHLOSS
     ========================================================= */
  const gem = c => objMissing('edelstein') ? `<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="34" fill="${COL[c]}" stroke="#0003" stroke-width="5"/></svg>` : obj('edelstein', { color: COL[c] });
  T.colorlock = my => {
    const lv = G.lv('logik');
    const unitStr = lv === 1 ? 'AB' : lv === 2 ? pick(['ABC', 'AAB']) : pick(['ABB', 'ABCC', 'AABC']);
    const letters = [...new Set(unitStr)];
    const cs = shuffle(COLS).slice(0, letters.length);
    const map = Object.fromEntries(letters.map((l, i) => [l, cs[i]]));
    const len = Math.max(4, unitStr.length * 2);
    const row = Array.from({ length: len }, (_, i) => map[unitStr[i % unitStr.length]]);
    const q = lv === 1 ? rnd(1, len - 1) : rnd(0, len - 1);
    const ansC = row[q];
    const opts = new Set([ansC]);
    shuffle([...cs, ...COLS]).forEach(c => { if (opts.size < 3) opts.add(c); });
    const spoken = row.map((c, i) => i === q ? 'Fragezeichen' : c).join(', ');
    const lock = `<div class="pz-lock"><svg class="shackle" viewBox="0 0 100 60" aria-hidden="true"><path d="M22,60 V36 a28,28 0 0 1 56,0 V60" fill="none" stroke="#8a8a94" stroke-width="12"/></svg>
      <div class="pz-dots">${row.map((c, i) => i === q ? `<span class="q glow">?</span>` : `<span style="background:${COL[c]}"></span>`).join('')}</div></div>`;
    const unitSpoken = unitStr.split('').map(l => map[l]).join(', ');
    return G.quiz({
      my, cat: 'logik', prompt: `Das Farben-Schloss geht nur mit dem richtigen Code auf! Hör zu: ${spoken}. Welche Farbe fehlt?`, text: 'Welche Farbe fehlt im Schloss?',
      top: lock, opts: shuffle([...opts]).map(c => ({ v: c, label: cap(c), html: `${gem(c)}<small>${cap(c)}</small>` })), ans: ansC, cls: 'pz-gems',
      tip: `Die Farben wiederholen sich immer gleich: ${unitSpoken}, ${unitSpoken}.`, solve: `Hier fehlt ${cap(ansC)}.`,
      praise: `Richtig, ${cap(ansC)}! Klick, das Schloss ist offen!`
    });
  };
}
