/* Ritter Maxi – alle Rätsel. Jedes Rätsel: T.name(my) → Promise, die erst nach der Lösung endet.
   Regeln: kein „falsch“, kein Punktabzug. 1. Fehlversuch: Trost. 2.: Tipp. Danach wird die Lösung gezeigt. */
{
  const G = window.G, A = window.ART, $ = G.$;
  const { say, setText, pick, shuffle, wait, cap, rnd, esc, NAME, EX, ART_DE, ZW, OBJ, COL } = G;
  const task = G.task;
  const T = G.T = {};
  // zu welchem Bereich (Schwierigkeit) gehört ein Rätsel
  const CAT = G.CAT = {
    say: 'buchstaben', find: 'buchstaben', first: 'buchstaben', fish: 'buchstaben', upper: 'buchstaben',
    read: 'woerter', sayword: 'woerter', missing: 'woerter', rune: 'woerter', sentence: 'woerter', readlong: 'woerter',
    rhyme: 'laute', sound: 'laute', swap: 'laute', endsound: 'laute',
    plus: 'plus', minus: 'minus', mal: 'mal',
    count: 'zahlen', add: 'zahlen', sub: 'zahlen', compare: 'zahlen', dots: 'zahlen', zehner: 'zahlen', coins: 'zahlen', roman: 'zahlen', waage: 'zahlen',
    pattern: 'logik', shapes: 'logik', size: 'logik', diff: 'logik'
  };
  G.CATNAME = { buchstaben: 'Buchstaben', woerter: 'Wörter lesen', laute: 'Laute und Wort-Zauber', plus: 'Plus', minus: 'Minus', mal: 'Malaufgaben', zahlen: 'Zahlen bis 100', logik: 'Rätsel und Puzzles' };

  /* ---------- Bausteine ---------- */
  const pic = w => !!A.I[w];
  const recent = x => G.S.last.includes(x);
  const remember = x => { G.S.last = [x, ...G.S.last].slice(0, 6); };
  const fresh = list => { const f = list.filter(x => !recent(x)); const r = pick(f.length ? f : list); remember(r); return r; };
  const pool = () => (G.O.letters.length >= 4 ? G.O.letters : G.DEF.letters);
  const weight = L => { const s = G.ST[L]; return 1 + (s ? Math.min(3, s.bad * 1.5 / (s.ok + 1)) : 0); };
  function pickLetter() {
    const p = pool().filter(L => !recent(L));
    const ws = p.map(weight), sum = ws.reduce((a, b) => a + b, 0);
    let r = Math.random() * sum, L = p[0];
    for (let i = 0; i < p.length; i++) { r -= ws[i]; if (r <= 0) { L = p[i]; break; } }
    remember(L); return L;
  }
  function others(L, n, similar) {
    let c = [];
    if (similar && G.SIM[L]) c = shuffle([...G.SIM[L]]).slice(0, n - 1);
    const rest = shuffle(pool().filter(x => x !== L && !c.includes(x)));
    return [...c, ...rest].slice(0, n);
  }
  const PICS = () => Object.keys(ART_DE).filter(pic);
  const obj = (name, o = {}) => A.obj ? A.obj(name, o) : `<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="36" fill="${o.color || '#e2433b'}" opacity="${o.gone ? .25 : 1}"/></svg>`;
  const shape = (type, color) => A.shape ? A.shape(type, color) : `<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="36" fill="${color}"/></svg>`;
  const amount = (n, key, acc = true) => {
    const [s, p, g] = OBJ[key];
    if (n === 0) return 'keine ' + p;
    if (n === 1) return (acc ? { m: 'einen', f: 'eine', n: 'ein' } : { m: 'ein', f: 'eine', n: 'ein' })[g] + ' ' + s;
    return ZW[n] + ' ' + p;
  };
  const amountT = (n, key) => n === 1 ? amount(1, key) : n + ' ' + OBJ[key][1];   // für den Text: Ziffern
  const numCard = n => ({ v: n, label: String(n), html: `<b class="num">${n}</b>` });
  // Zehnerfeld: 2 Reihen à 5 Punkte – so lernen Kinder Mengen auf einen Blick
  const tenFrame = n => {
    const cells = Array.from({ length: n > 5 ? 10 : 5 }, (_, i) => {
      const x = 12 + (i % 5) * 19, y = n > 5 ? (i < 5 ? 30 : 70) : 50;
      return `<circle cx="${x}" cy="${y}" r="7.5" fill="${i < n ? '#c4372b' : 'none'}" stroke="#8a6a4a" stroke-width="1.6" ${i < n ? '' : 'stroke-dasharray="3 3"'}/>`;
    }).join('');
    return `<svg viewBox="0 0 100 100" aria-hidden="true">${cells}</svg>`;
  };
  const dotCard = n => ({ v: n, label: `${n} Punkte`, html: tenFrame(n) });
  function nearNums(ans, max, k = 3, min = 0) {
    const s = new Set([ans]);
    const cand = shuffle([ans - 1, ans + 1, ans - 2, ans + 2, ans + 3, ans - 3].filter(x => x >= min && x <= max));
    for (const c of cand) { if (s.size >= k) break; s.add(c); }
    while (s.size < k) s.add(rnd(min, max));
    return shuffle([...s]);
  }
  const picCard = (w, label = true) => ({ v: w, label: cap(w), html: `${A.word(w)}${label ? `<small>${cap(w)}</small>` : ''}` });

  // Fehlversuche für Rätsel, die nicht über G.quiz laufen (Trost, Tipp, Lösung, ggf. Taler weg)
  const miss = (...a) => G.miss(...a);

  /* =========================================================
     BUCHSTABEN
     ========================================================= */
  // Buchstaben laut sagen (Mikrofon oder Erwachsene drücken)
  T.say = my => new Promise(res => {
    const L = pickLetter(), st = { tries: 0, shown: false };
    const prompt = 'Welcher Buchstabe ist das? Sag ihn laut!';
    setText(prompt); G.ask(prompt); G.showLvl('buchstaben');
    task.innerHTML = `<div class="shield">${L}</div>`; task.className = 'row';
    const sh = task.firstElementChild;
    const tip = `Das ist ein ${NAME[L]}. ${NAME[L]} wie ${EX[L]}. Sag mal: ${NAME[L]}!`;
    const blk = G.speakBlock(a => G.matchLetter(a, L), async () => {
      if (my !== G.gen) return;
      G.stat(L, st.tries === 0); await G.win(sh, { cat: 'buchstaben', tries: st.tries, shown: st.shown }); res();
    }, async () => {
      await miss(st, my, tip, `Das ist ein ${NAME[L]}, wie bei ${EX[L]}. Sag einfach nach: ${NAME[L]}!`, () => sh.classList.add('glow'), sh);
    }, () => { setText(`${L} wie ${EX[L]}`); say(tip); });
    task.appendChild(blk);
  });

  // Buchstaben finden: hören und tippen
  T.find = my => {
    const lv = G.lv('buchstaben'), L = pickLetter();
    const opts = shuffle([L, ...others(L, lv === 1 ? 1 : lv === 2 ? 2 : 3, lv === 3)]);
    return G.quiz({
      my, cat: 'buchstaben', prompt: `Hör gut zu: Finde das ${NAME[L]}! ${NAME[L]} wie ${EX[L]}.`, text: `Finde das ${L}!`,
      opts: opts.map(x => ({ v: x, label: x, html: `<b class="letter">${x}</b>` })), ans: L, cls: 'stones',
      tip: `Das ${NAME[L]} hört man am Anfang von ${EX[L]}.`, solve: `Hier ist das ${NAME[L]}.`
    }).then(r => G.stat(L, r.tries === 0));
  };

  // Mit welchem Buchstaben fängt das Bild an?
  T.first = my => {
    const lv = G.lv('buchstaben');
    let cand = PICS().filter(w => pool().includes(w[0]) && (lv > 1 || w.length <= 5) && !w.startsWith('SCH'));
    if (cand.length < 3) cand = PICS().filter(w => !w.startsWith('SCH'));
    const W = fresh(cand), L = W[0];
    const opts = shuffle([L, ...others(L, lv === 3 ? 3 : 2, lv === 3)]);
    return G.quiz({
      my, cat: 'buchstaben', prompt: `Schau mal, ${ART_DE[W]} ${cap(W)}. Mit welchem Buchstaben fängt ${cap(W)} an?`,
      top: `<div class="pic big">${A.word(W)}</div>`, opts: opts.map(x => ({ v: x, label: x, html: `<b class="letter">${x}</b>` })), ans: L, cls: 'stones',
      tip: `Sag das Wort ganz langsam: ${cap(W)}. Was hörst du ganz am Anfang?`, solve: `${cap(W)} fängt mit ${NAME[L]} an.`
    }).then(r => G.stat(L, r.tries === 0));
  };

  /* =========================================================
     WÖRTER LESEN
     ========================================================= */
  const wordTiles = W => `<div class="word">${[...W].map(c => `<button data-c="${c}" aria-label="${c}">${c}</button>`).join('')}</div>`;
  function bindTiles() {
    task.querySelectorAll('.word button').forEach(b => b.onclick = () => {
      task.querySelectorAll('.word button').forEach(x => x.classList.remove('lit'));
      b.classList.add('lit'); say(`Das ist ein ${NAME[b.dataset.c]}.`, false);
    });
  }
  async function spell(W, my) {
    const bs = [...task.querySelectorAll('.word button')];
    const p = say('Die Buchstaben heißen ' + [...W].map(c => NAME[c]).join(', ') + '.', false);
    await wait(1500 / G.O.rate);
    for (let i = 0; i < bs.length; i++) {
      if (my !== G.gen) return;
      bs.forEach(x => x.classList.remove('lit')); bs[i].classList.add('lit');
      await wait(850 / G.O.rate);
    }
    await p; bs.forEach(x => x.classList.remove('lit'));
  }
  const readWord = () => {
    const lv = G.lv('woerter');
    let list = G.READ[lv].filter(pic);
    if (G.O.len < 1 && lv > 1) list = G.READ[lv - 1].filter(pic);
    return fresh(list);
  };

  // Wort lesen und passendes Bild wählen
  T.read = my => {
    const W = readWord();
    const oth = shuffle(PICS().filter(x => x !== W && x[0] !== W[0] && x.length <= 6)).slice(0, 2);
    const p = G.quiz({
      my, cat: 'woerter', prompt: 'Lies das Wort! Welches Bild passt dazu?',
      top: wordTiles(W), opts: shuffle([W, ...oth]).map(w => picCard(w, false)), ans: W,
      tip: `Tippe auf die Buchstaben. Dann hörst du, wie sie heißen. Das Wort fängt mit ${NAME[W[0]]} an.`, tipFx: () => spell(W, my),
      solve: `Hier steht ${cap(W)}.`
    });
    bindTiles();
    return p.then(r => G.stat('w:' + W, r.tries === 0));
  };

  // Wort laut vorlesen
  T.sayword = my => new Promise(res => {
    const W = readWord(), st = { tries: 0, shown: false };
    const prompt = 'Lies das Wort laut vor!';
    setText(prompt); G.ask(prompt); G.showLvl('woerter');
    task.innerHTML = wordTiles(W); task.className = 'row';
    bindTiles();
    const tiles = task.querySelector('.word');
    const blk = G.speakBlock(a => G.matchWord(a, W), async () => {
      if (my !== G.gen) return;
      G.stat('w:' + W, st.tries === 0);
      const p = document.createElement('div'); p.className = 'pic big'; p.innerHTML = A.word(W);
      tiles.after(p);
      await G.win(tiles, { cat: 'woerter', tries: st.tries, shown: st.shown, praise: `Richtig, da steht ${cap(W)}! ${G.praise().replace(/^(Richtig|Das ist richtig|Das stimmt|Genau richtig|Ganz genau)! /, '')}` }); res();
    }, async () => {
      await miss(st, my, `Tippe auf die Buchstaben, dann hörst du sie. Dann sag sie schnell hintereinander.`,
        `Das Wort heißt ${cap(W)}. Sag mal: ${cap(W)}!`, () => tiles.classList.add('glow'), tiles);
    }, async () => { await spell(W, my); if (my !== G.gen) return; say('Und jetzt sag das ganze Wort zusammen!'); });
    task.appendChild(blk);
  });

  /* =========================================================
     LAUTE: Reime, Anlaute
     ========================================================= */
  T.rhyme = my => {
    const pairs = G.RHYME.filter(([a, b]) => pic(a) && pic(b));
    const [a, b] = fresh(pairs.map(p => p.join('|'))).split('|');
    const [W, R] = Math.random() < .5 ? [a, b] : [b, a];
    const lv = G.lv('laute');
    const used = new Set([W, R]);
    const oth = shuffle(PICS().filter(x => !used.has(x) && !G.RHYME.some(p => p.includes(x) && p.includes(W)))).slice(0, lv === 3 ? 3 : 2);
    const opts = shuffle([R, ...oth]);
    const names = opts.map(cap);
    return G.quiz({
      my, cat: 'laute', prompt: `Was reimt sich auf ${cap(W)}? Hör gut zu: ${names.slice(0, -1).join(', ')} oder ${names[names.length - 1]}?`,
      top: `<div class="pic big">${A.word(W)}<small>${cap(W)}</small></div>`, opts: opts.map(w => picCard(w)), ans: R,
      tip: `Reimwörter klingen am Ende gleich. ${cap(W)} endet mit ${cap(W).slice(-3)}.`, solve: `${cap(W)} und ${cap(R)}, das reimt sich!`
    });
  };

  // Anlaut hören: Welches Bild fängt mit … an?
  T.sound = my => {
    const lv = G.lv('laute');
    const cand = PICS().filter(w => !w.startsWith('SCH') && !w.startsWith('EI'));
    const W = fresh(cand), L = W[0];
    const oth = shuffle(cand.filter(x => x[0] !== L)).reduce((acc, x) => (acc.some(y => y[0] === x[0]) ? acc : [...acc, x]), []).slice(0, lv === 3 ? 3 : 2);
    const opts = shuffle([W, ...oth]);
    return G.quiz({
      my, cat: 'laute', prompt: `Hör gut zu: Welches Bild fängt mit ${NAME[L]} an? ${NAME[L]} wie ${EX[L]}.`, text: `Welches Bild fängt mit ${L} an?`,
      top: `<b class="letter big">${L}</b>`, opts: opts.map(w => picCard(w)), ans: W,
      tip: `Sag alle Bilder laut: ${opts.map(cap).join(', ')}. Welches klingt am Anfang wie ${EX[L]}?`, solve: `${cap(W)} fängt mit ${NAME[L]} an.`
    });
  };

  /* =========================================================
     ZAHLEN – immer mit Dingen zum Antippen und Zählen
     ========================================================= */
  const who = () => ({ spuk: ['Rasselrudi', 'er'], tempel: ['Tempelgeist Flacker', 'er'], koenig: ['König Huhubert', 'er'], fest: ['Der Weihnachtsmann', 'er'] }[G.S.camp] || ['Ritter Maxi', 'er']);
  const objFor = () => ({ spuk: ['kerze', 'geistlein', 'keks'], tempel: ['laterne', 'kerze', 'glocke'], koenig: ['geschenk', 'kugel', 'keks'], fest: ['geschenk', 'zuckerstange', 'socke'] }[G.S.camp] || ['keks', 'kugel', 'stern']).filter(k => G.OBJ[k]);
  const FOOD = ['apfel', 'pilz', 'kuerbis', 'ei', 'brot'];
  // Dinge zum Antippen: jedes Ding bekommt beim Tippen seine Zahl
  function counter(key, n, o = {}) {
    const tag = o.still ? 'span' : 'button';   // in einer Antwort-Karte keine Knöpfe im Knopf
    const items = Array.from({ length: n }, (_, i) => `<${tag} class="obj${o.gone && i >= n - o.gone ? ' gone' : ''}" data-i="${i}" aria-label="${OBJ[key][0]}">${obj(key, { color: o.color, gone: o.gone && i >= n - o.gone })}<i></i></${tag}>`).join('');
    return `<div class="counter${n > 5 ? ' many' : ''}" data-key="${key}">${items}</div>`;
  }
  function bindCounters(my) {
    task.querySelectorAll('.counter').forEach(c => {
      let k = 0;
      c.querySelectorAll('button.obj:not(.gone)').forEach(b => b.onclick = e => {
        e.stopPropagation();
        if (b.classList.contains('cnt')) return;
        k++; b.classList.add('cnt'); b.querySelector('i').textContent = k; G.sfx('count', k - 1);
      });
      c.reset = () => { k = 0; c.querySelectorAll('.obj').forEach(b => { b.classList.remove('cnt'); b.querySelector('i').textContent = ''; }); };
    });
  }
  async function autoCount(my) {   // Tipp: alles einmal vorzählen
    let k = 0;
    for (const c of task.querySelectorAll('.counter')) {
      c.reset?.();
    }
    for (const c of task.querySelectorAll('.counter')) {
      for (const b of c.querySelectorAll('.obj:not(.gone)')) {
        if (my !== G.gen) return;
        k++; b.classList.add('cnt'); b.querySelector('i').textContent = k; G.sfx('count', k - 1);
        await wait(450);
      }
    }
  }
  const numMax = lv => lv === 1 ? 5 : 10;

  T.count = my => {
    const lv = G.lv('zahlen');
    const n = lv === 1 ? rnd(2, 5) : lv === 2 ? rnd(4, 8) : rnd(6, 10);
    const key = pick(objFor());
    const p = G.quiz({
      my, cat: 'zahlen', prompt: `Wie viele ${OBJ[key][1]} sind das? Tippe jeden einmal an und zähl mit!`,
      top: counter(key, n), opts: nearNums(n, numMax(lv), 3, 1).map(numCard), ans: n, cls: 'nums',
      tip: 'Ich zähle dir alles einmal vor. Zähl mit!', tipFx: () => autoCount(my),
      solve: `Das sind ${amount(n, key, false)}.`
    });
    bindCounters(my);
    return p;
  };

  T.add = my => {
    const lv = G.lv('zahlen');
    let a, b;
    if (lv === 1) { a = rnd(1, 3); b = rnd(1, 5 - a); }
    else if (lv === 2) { b = rnd(1, 3); a = rnd(2, 10 - b); }
    else { a = rnd(3, 7); b = rnd(2, 10 - a); }
    const key = pick(objFor()), [W, er] = who(), s = a + b;
    const story = `${W} hat ${amount(a, key)}. Dann findet ${er} noch ${amount(b, key)} dazu. Wie viele ${OBJ[key][1]} sind es jetzt?`;
    const text = `${W} hat ${amountT(a, key)}. Dann findet ${er} noch ${amountT(b, key)} dazu. Wie viele sind es jetzt?`;
    const p = G.quiz({
      my, cat: 'zahlen', prompt: story, text,
      top: `<div class="sum">${counter(key, a)}<b class="op">+</b>${counter(key, b)}</div>`,
      opts: nearNums(s, numMax(lv), 3, 1).map(numCard), ans: s, cls: 'nums',
      tip: 'Zähl alle zusammen. Ich zähle dir vor!', tipFx: () => autoCount(my),
      solve: `${ZW[a]} und ${ZW[b]} sind zusammen ${ZW[s]}.`
    });
    bindCounters(my);
    return p;
  };

  T.sub = my => {
    const lv = G.lv('zahlen');
    let a, b;
    if (lv === 1) { a = rnd(2, 5); b = rnd(1, a - 1); }
    else if (lv === 2) { a = rnd(4, 10); b = rnd(1, 3); }
    else { a = rnd(6, 10); b = rnd(2, a - 1); }
    const key = pick(objFor()), [W, er] = who(), r = a - b;
    const Er = cap(er);
    const act = FOOD.includes(key) ? `${Er} isst ${amount(b, key)} auf.` : `${Er} schenkt Maxi ${amount(b, key)}.`;
    const actT = FOOD.includes(key) ? `${Er} isst ${amountT(b, key)} auf.` : `${Er} schenkt Maxi ${amountT(b, key)}.`;
    const p = G.quiz({
      my, cat: 'zahlen', prompt: `${W} hat ${amount(a, key)}. ${act} Wie viele ${OBJ[key][1]} hat ${er} noch?`,
      text: `${W} hat ${amountT(a, key)}. ${actT} Wie viele hat ${er} noch?`,
      top: counter(key, a, { gone: b }), opts: nearNums(r, numMax(lv), 3, 0).map(numCard), ans: r, cls: 'nums',
      tip: 'Die blassen sind schon weg. Zähl nur die bunten!', tipFx: () => autoCount(my),
      solve: `${ZW[a]} weniger ${ZW[b]} sind ${ZW[r]}.`
    });
    bindCounters(my);
    return p;
  };

  T.compare = my => {
    const lv = G.lv('zahlen');
    let x, y;
    if (lv === 1) { x = rnd(1, 2); y = x + rnd(2, 3); }
    else if (lv === 2) { x = rnd(2, 6); y = x + rnd(1, 3); }
    else { x = rnd(4, 8); y = x + rnd(1, 2); }
    y = Math.min(y, 10);
    const more = lv < 3 || Math.random() < .5;
    const [l, r] = Math.random() < .5 ? [x, y] : [y, x];
    const ans = more ? (l > r ? 'l' : 'r') : (l < r ? 'l' : 'r');
    const key = pick(objFor());
    const pl = OBJ[key][1];
    const p = G.quiz({
      my, cat: 'zahlen', prompt: `Wo sind ${more ? 'mehr' : 'weniger'} ${pl}? Links oder rechts? Tippe auf die Kiste!`,
      opts: [['l', l], ['r', r]].map(([v, n]) => ({ v, label: v === 'l' ? 'links' : 'rechts', html: `<span class="crate">${counter(key, n, { still: true })}</span>` })), ans, cls: 'two',
      tip: 'Zähl die Dinge in jeder Kiste. Ich zähle dir vor!', tipFx: () => autoCount(my),
      solve: `Links sind ${ZW[l]}, rechts sind ${ZW[r]}.`
    });
    bindCounters(my);
    return p;
  };

  // Zahl zu Punktebild (und umgekehrt)
  T.dots = my => {
    const lv = G.lv('zahlen');
    const max = numMax(lv), n = rnd(1, max);
    const opts = nearNums(n, max, 3, 1);
    if (lv < 3 && Math.random() < .6) {
      return G.quiz({
        my, cat: 'zahlen', prompt: `Das ist die Zahl ${ZW[n]}. Wo sind ${n === 1 ? 'ein Punkt' : ZW[n] + ' Punkte'}?`, text: `Wo sind ${n} Punkte?`,
        top: `<b class="num big">${n}</b>`, opts: opts.map(dotCard), ans: n, cls: 'frames',
        tip: 'Zähl die roten Punkte in jedem Bild.', solve: `Hier sind ${n === 1 ? 'ein Punkt' : ZW[n] + ' Punkte'}.`
      });
    }
    return G.quiz({
      my, cat: 'zahlen', prompt: 'Zähl die Punkte! Welche Zahl passt dazu?', text: 'Welche Zahl passt?',
      top: `<div class="frame big">${tenFrame(n)}</div>`, opts: opts.map(numCard), ans: n, cls: 'nums',
      tip: n > 5 ? 'Eine volle Reihe sind fünf Punkte. Zähl dann weiter!' : 'Tippe mit dem Finger auf jeden Punkt und zähl mit.', solve: `Das sind ${ZW[n]} Punkte.`
    });
  };

  /* =========================================================
     LOGIK: Muster, Formen und Farben, Größen, Unterschiede
     ========================================================= */
  const COLS = Object.keys(COL);
  const SHAPES = ['kreis', 'quadrat', 'dreieck', 'stern', 'herz'];
  const shapeCard = (s, c) => ({ v: s + ':' + c, label: `${c} ${G.SHAPE[s][0]}`, html: shape(s, COL[c]) });
  // rot + Kreis → „roter Kreis“, rot + Quadrat → „rotes Quadrat“ (ohne Artikel); mit Artikel → „der rote Kreis“
  const adj = (c, s, def) => c === 'lila' ? 'lila' : c + (def ? 'e' : G.SHAPE[s][1] === 'der' ? 'er' : 'es');
  const named = (s, c) => `${adj(c, s)} ${G.SHAPE[s][0]}`;
  const theNamed = (s, c) => `${G.SHAPE[s][1]} ${adj(c, s, true)} ${G.SHAPE[s][0]}`;

  T.pattern = my => {
    const lv = G.lv('logik');
    let unit, label;
    if (lv === 1) {
      const [a, b] = shuffle(COLS).slice(0, 2), s = pick(['kreis', 'stern', 'herz']);
      unit = [[s, a], [s, b]]; label = c => c[1];
    } else if (lv === 2) {
      const cs = shuffle(COLS).slice(0, 3), s = pick(['kreis', 'quadrat', 'herz']);
      unit = Math.random() < .5 ? [[s, cs[0]], [s, cs[1]], [s, cs[2]]] : [[s, cs[0]], [s, cs[0]], [s, cs[1]]];
      label = c => c[1];
    } else {
      const ss = shuffle(SHAPES).slice(0, 3), cs = shuffle(COLS).slice(0, 3);
      unit = Math.random() < .5 ? [[ss[0], cs[0]], [ss[1], cs[1]]] : [[ss[0], cs[0]], [ss[1], cs[1]], [ss[2], cs[2]]];
      label = c => named(c[0], c[1]);
    }
    const len = unit.length === 2 ? 5 : 5;
    const row = Array.from({ length: len }, (_, i) => unit[i % unit.length]);
    const nx = unit[len % unit.length];
    const ansV = nx[0] + ':' + nx[1];
    const pool2 = new Map([[ansV, nx]]);
    for (const u of shuffle(unit)) pool2.set(u[0] + ':' + u[1], u);
    while (pool2.size < 3) { const c = [lv === 3 ? pick(SHAPES) : nx[0], pick(COLS)]; pool2.set(c[0] + ':' + c[1], c); }
    const opts = shuffle([...pool2.values()].slice(0, 3)).map(([s, c]) => shapeCard(s, c));
    const spoken = lv < 3 ? row.map(label).join(', ') + ', und dann?' : 'Schau genau hin.';
    return G.quiz({
      my, cat: 'logik', prompt: `Was kommt als Nächstes? ${spoken}`, text: 'Was kommt als Nächstes?',
      top: `<div class="pattern">${row.map(([s, c]) => `<span>${shape(s, COL[c])}</span>`).join('')}<span class="q">?</span></div>`,
      opts, ans: ansV,
      tip: `Das Muster wiederholt sich immer wieder: ${unit.map(label).join(', ')}.`,
      solve: `Nach ${label(row[len - 1])} kommt ${label(nx)}.`
    });
  };

  T.shapes = my => {
    const lv = G.lv('logik');
    let opts, ans, prompt;
    if (lv === 1) {
      const s = pick(['kreis', 'herz', 'stern']), cs = shuffle(COLS).slice(0, 3), c = cs[0];
      opts = shuffle(cs).map(x => shapeCard(s, x)); ans = s + ':' + c;
      prompt = `Wo ist die Farbe ${cap(c)}? Tippe darauf!`;
    } else if (lv === 2) {
      const ss = shuffle(SHAPES).slice(0, 3), c = pick(COLS), s = ss[0];
      opts = shuffle(ss).map(x => shapeCard(x, c)); ans = s + ':' + c;
      prompt = `Wo ist ${G.SHAPE[s][1]} ${G.SHAPE[s][0]}? Tippe darauf!`;
    } else {
      const s = pick(SHAPES), c = pick(COLS);
      const set = new Map([[s + ':' + c, [s, c]]]);
      const s2 = pick(SHAPES.filter(x => x !== s)), c2 = pick(COLS.filter(x => x !== c));
      [[s, c2], [s2, c], [s2, c2]].forEach(x => set.set(x[0] + ':' + x[1], x));
      opts = shuffle([...set.values()]).map(([a, b]) => shapeCard(a, b)); ans = s + ':' + c;
      prompt = `Wo ist ${theNamed(s, c)}? Tippe darauf!`;
    }
    const [s, c] = ans.split(':');
    return G.quiz({
      my, cat: 'logik', prompt, opts, ans,
      tip: lv === 1 ? `Such die Farbe ${cap(c)}.` : lv === 2 ? `Schau dir jede Form genau an. ${{ kreis: 'Ein Kreis ist ganz rund.', quadrat: 'Ein Quadrat hat vier gleiche Ecken.', dreieck: 'Ein Dreieck hat drei Ecken.', stern: 'Ein Stern hat viele Zacken.', herz: 'Ein Herz hat oben zwei Bögen und unten eine Spitze.' }[s]}` : `Es muss ${c} sein und ein ${G.SHAPE[s][0]}.`,
      solve: `Hier ist ${lv === 1 ? 'die Farbe ' + cap(c) : lv === 2 ? G.SHAPE[s][1] + ' ' + G.SHAPE[s][0] : theNamed(s, c)}.`
    });
  };

  // Der Größe nach ordnen: vom kleinsten zum größten antippen
  T.size = my => new Promise(res => {
    const lv = G.lv('logik'), n = lv + 2;
    const key = pick({ spuk: ['kerze', 'geistlein'], tempel: ['laterne', 'glocke'], koenig: ['geschenk', 'kugel'], fest: ['geschenk', 'socke'] }[G.S.camp] || ['keks', 'kugel']);
    const sizes = Array.from({ length: n }, (_, i) => 0.42 + i * (0.58 / (n - 1)));
    const order = shuffle(sizes.map((s, i) => i));
    const st = { tries: 0, shown: false };
    let next = 0;
    const prompt = `Ordne die ${OBJ[key][1]} der Größe nach! Tippe zuerst auf das kleinste, dann immer auf das nächstgrößere.`;
    setText(prompt); G.ask(prompt); G.showLvl('logik');
    task.innerHTML = `<div class="sizes">${order.map(i => `<button class="sz" data-i="${i}" aria-label="Größe ${i + 1}"><span style="transform:scale(${sizes[i]})">${obj(key)}</span></button>`).join('')}</div>
      <div class="slots">${sizes.map((s, i) => `<span class="slot" data-s="${i}"></span>`).join('')}</div>
      <button class="btn small" data-r>${A.icon.speaker} Nochmal hören</button>`;
    task.querySelector('[data-r]').onclick = () => say(prompt);
    const glow = () => { task.querySelectorAll('.sz').forEach(b => b.classList.toggle('glow', +b.dataset.i === next)); };
    task.querySelectorAll('.sz').forEach(b => b.onclick = async () => {
      if (my !== G.gen || b.classList.contains('placed')) return;
      const i = +b.dataset.i;
      if (i === next) {
        G.sfx('count', next);
        const slot = task.querySelector(`.slot[data-s="${next}"]`);
        slot.innerHTML = b.innerHTML; b.classList.add('placed'); b.classList.remove('glow');
        next++;
        if (next === n) { await G.win(task.querySelector('.slots'), { cat: 'logik', tries: st.tries, shown: st.shown }); res(); return; }
        if (st.shown) glow();
      } else {
        if (st.shown) { glow(); say('Tippe auf das Leuchtende!'); return; }
        await miss(st, my, next === 0 ? `Such das allerkleinste. Es ist winzig!` : `Such das kleinste von denen, die noch übrig sind.`,
          'Tippe auf das Leuchtende!', glow, b);
      }
    });
  });

  // Finde den Unterschied: zwei Bilder, unten tippen
  T.diff = my => new Promise(res => {
    const lv = G.lv('logik');
    const n = lv === 1 ? 4 : 6, k = lv === 3 ? 2 : 1;
    const keys = shuffle(Object.keys(OBJ)).slice(0, n);
    const A1 = keys.map(key => ({ key, color: null }));
    const diffIdx = shuffle(A1.map((_, i) => i)).slice(0, k);
    const B1 = A1.map((c, i) => {
      if (!diffIdx.includes(i)) return c;
      const spare = Object.keys(OBJ).filter(x => !keys.includes(x));
      return { key: pick(spare), color: null };
    });
    const st = { tries: 0, shown: false };
    let found = 0;
    const prompt = k === 1 ? 'Finde den Unterschied! Unten ist ein Ding anders als oben. Tippe es unten an!' : 'Finde die zwei Unterschiede! Unten sind zwei Dinge anders als oben. Tippe sie unten an!';
    setText(prompt); G.ask(prompt); G.showLvl('logik');
    const cell = c => obj(c.key, { color: c.color });
    task.innerHTML = `<div class="diff">
      <div class="dpan n${n}">${A1.map(c => `<span>${cell(c)}</span>`).join('')}</div>
      <div class="dpan n${n} b">${B1.map((c, i) => `<button data-i="${i}" aria-label="Bild ${i + 1}">${cell(c)}</button>`).join('')}</div></div>
      <button class="btn small" data-r>${A.icon.speaker} Nochmal hören</button>`;
    task.querySelector('[data-r]').onclick = () => say(prompt);
    const glow = () => task.querySelectorAll('.dpan.b button').forEach(b => diffIdx.includes(+b.dataset.i) && !b.classList.contains('found') && b.classList.add('glow'));
    task.querySelectorAll('.dpan.b button').forEach(b => b.onclick = async () => {
      if (my !== G.gen || b.classList.contains('found')) return;
      const i = +b.dataset.i;
      if (diffIdx.includes(i)) {
        b.classList.add('found'); b.classList.remove('glow'); G.sfx('pop');
        task.querySelectorAll('.dpan:not(.b) span')[i].classList.add('found');
        found++;
        if (found === k) { await G.win(b, { cat: 'logik', tries: st.tries, shown: st.shown }); res(); }
        else { const t = 'Gut gefunden! Einer fehlt noch.'; setText(t); say(t); }
      } else {
        if (st.shown) { say('Tippe auf das Leuchtende!'); return; }
        await miss(st, my, 'Schau jedes Bild oben an und dann das Bild genau darunter. Sind sie gleich?', 'Tippe auf das Leuchtende!', glow, b);
      }
    });
  });

  /* =========================================================
     TEIL 3: ZAHLEN BIS 100 – immer mit etwas zum Anschauen
     ========================================================= */
  // Zahlwort für die Stimme (21 → einundzwanzig)
  const EINER = ['', 'ein', 'zwei', 'drei', 'vier', 'fünf', 'sechs', 'sieben', 'acht', 'neun'];
  const ZEHNER = ['', 'zehn', 'zwanzig', 'dreißig', 'vierzig', 'fünfzig', 'sechzig', 'siebzig', 'achtzig', 'neunzig'];
  const TEEN = { 11: 'elf', 12: 'zwölf', 13: 'dreizehn', 14: 'vierzehn', 15: 'fünfzehn', 16: 'sechzehn', 17: 'siebzehn', 18: 'achtzehn', 19: 'neunzehn' };
  const zw = G.zw = n => {
    if (n <= 10) return ZW[n];
    if (n === 100) return 'hundert';
    if (TEEN[n]) return TEEN[n];
    const e = n % 10, z = Math.floor(n / 10);
    return e ? EINER[e] + 'und' + ZEHNER[z] : ZEHNER[z];
  };
  const theme = () => ({ spuk: { key: 'kerze', c1: '#fff4d6', c2: '#ffb84d', name: ['Kerze', 'Kerzen'], ten: 'Kerzenreihe' }, tempel: { key: 'laterne', c1: '#ffd56b', c2: '#e2433b', name: ['Laterne', 'Laternen'], ten: 'Laternenkette' }, koenig: { key: 'kugel', c1: '#c8a0ff', c2: '#e2433b', name: ['Kugel', 'Kugeln'], ten: 'Kugelkette' }, fest: { key: 'keks', c1: '#f0c88a', c2: '#a8642a', name: ['Keks', 'Kekse'], ten: 'Keksreihe' } }[G.S.camp] || { key: 'keks', c1: '#f0c88a', c2: '#a8642a', name: ['Keks', 'Kekse'], ten: 'Keksreihe' });
  // Zehnerstangen: jede Stange hat 10 Perlen (5 + 5 in zwei Farben), Einer daneben.
  // gone: die letzten Perlen sind blass und durchgestrichen (Minus). add: zweite Zahl in anderer Farbe.
  function tens(n, o = {}) {
    const th = theme(), gone = o.gone || 0, addN = o.add || 0, total = n + addN;
    const rods = Math.floor(total / 10), ones = total % 10;
    const cols = rods + (ones ? 1 : 0) || 1;
    const W = cols * 22 + 8, H = 10 * 21 + 14;
    let out = '', idx = 0;
    // Reihenfolge der Perlen: Stange für Stange von oben nach unten, dann die Einer
    const bead = (x, y, k) => {
      const isAdd = k >= n, isGone = !isAdd && k >= n - gone;
      const half = (k % 10) < 5;
      const fill = isAdd ? (half ? '#7cc8f0' : '#3f8ad6') : (half ? th.c1 : th.c2);
      return `<g opacity="${isGone ? .28 : 1}"><circle cx="${x}" cy="${y}" r="9" fill="${fill}" stroke="#5a4030" stroke-width="1.6"/><circle cx="${x - 3}" cy="${y - 3}" r="2.6" fill="#fff" opacity=".7"/>${isGone ? `<path d="M${x - 8},${y - 8} L${x + 8},${y + 8}" stroke="#7a3a2a" stroke-width="2.4"/>` : ''}</g>`;
    };
    for (let r = 0; r < rods; r++) {
      const x = 15 + r * 22;
      out += `<line x1="${x}" y1="4" x2="${x}" y2="${H - 4}" stroke="#8a6a4a" stroke-width="3"/>`;
      for (let i = 0; i < 10; i++) out += bead(x, 14 + i * 21, idx++);
    }
    for (let i = 0; i < ones; i++) out += bead(15 + rods * 22, 14 + i * 21, idx++);
    return `<svg class="tens" viewBox="0 0 ${W} ${H}" style="--cols:${cols}" aria-hidden="true">${out}</svg>`;
  }
  // Hunderterfeld: 10 × 10, die ersten n Felder gefüllt, mark = eine Zahl hervorheben
  function hundred(n, mark) {
    let out = '';
    for (let i = 0; i < 100; i++) {
      const x = 4 + (i % 10) * 18, y = 4 + Math.floor(i / 10) * 18;
      const on = i < n, m = mark === i + 1;
      out += `<rect x="${x}" y="${y}" width="15" height="15" rx="3" fill="${m ? '#ffcf2a' : on ? (Math.floor(i / 10) % 2 ? '#e2433b' : '#2f6fd6') : '#fff8e8'}" stroke="#a08868" stroke-width="1"/>`;
      if (i % 10 === 4) out += `<line x1="${x + 16.5}" y1="${y}" x2="${x + 16.5}" y2="${y + 15}" stroke="#a08868" stroke-width="1.2"/>`;
    }
    return `<svg class="hundred" viewBox="0 0 186 186" aria-hidden="true">${out}</svg>`;
  }
  // Zahlenstrahl in Zehnern mit einer Lücke
  function numLine(list, q) {
    const W = list.length * 70 + 20;
    const ticks = list.map((v, i) => {
      const x = 45 + i * 70;
      return `<line x1="${x}" y1="38" x2="${x}" y2="58" stroke="#5a4030" stroke-width="3"/>` + (i === q
        ? `<rect x="${x - 26}" y="62" width="52" height="40" rx="10" fill="#ffcf2a" stroke="#c88a12" stroke-width="3"/><text x="${x}" y="92" text-anchor="middle" font-size="30" font-weight="700" fill="#5a3a10">?</text>`
        : `<text x="${x}" y="94" text-anchor="middle" font-size="30" font-weight="700" fill="#2a3a5a">${v}</text>`);
    }).join('');
    return `<svg class="nline" viewBox="0 0 ${W} 110" aria-hidden="true"><line x1="10" y1="48" x2="${W - 10}" y2="48" stroke="#5a4030" stroke-width="4" stroke-linecap="round"/><path d="M${W - 18},40 L${W - 6},48 L${W - 18},56" fill="none" stroke="#5a4030" stroke-width="4"/>${ticks}</svg>`;
  }
  // Antwortkarten: drei Zahlen nah beieinander (bei großen Zahlen gern ±10 und ±1)
  function nearBig(ans, max = 100, min = 0) {
    const cand = shuffle(ans >= 20 ? [ans + 10, ans - 10, ans + 1, ans - 1, ans + 2, ans - 2] : [ans + 1, ans - 1, ans + 2, ans - 2, ans + 3]).filter(x => x >= min && x <= max && x !== ans);
    return shuffle([ans, ...cand.slice(0, 2)]);
  }
  const useP = cat => G.lv(cat) === 3;
  const nums = (ans, max, min) => nearBig(ans, max, min).map(numCard);
  // Geschichte zur Rechnung: wer hat was?
  const STORY = {
    spuk: { who: 'Rasselrudi', s: 'Kerzen', add: 'findet noch', sub: 'Dann gehen', subEnd: 'aus', key: 'kerze' },
    tempel: { who: 'Tempelgeist Flacker', s: 'Laternen', add: 'bekommt noch', sub: 'Dann pustet er', subEnd: 'aus', key: 'laterne' },
    koenig: { who: 'König Huhubert', s: 'Geschenke', add: 'versteckt noch', sub: 'Dann schweben', subEnd: 'davon', key: 'geschenk' },
    fest: { who: 'Der Weihnachtsmann', s: 'Geschenke', add: 'packt noch', sub: 'Dann rutschen', subEnd: 'durch einen Kamin', key: 'geschenk' }
  };
  const story = () => STORY[G.S.camp] || STORY.fest;

  // Plus – Stufe 1 bis 20, Stufe 2 glatte Zehner oder Einer ohne Übergang, Stufe 3 mit Übergang
  T.plus = my => {
    const lv = G.lv('plus');
    let a, b;
    if (lv === 1) { a = rnd(10, 15); b = rnd(1, 9 - (a % 10)); if (Math.random() < .3) { a = rnd(2, 8); b = rnd(1, 9 - a); } }
    else if (lv === 2) { if (Math.random() < .5) { a = rnd(1, 6) * 10; b = rnd(1, 9 - a / 10) * 10; } else { a = rnd(2, 8) * 10 + rnd(1, 5); b = rnd(1, 9 - (a % 10)); } }
    else { if (Math.random() < .5) { a = rnd(2, 8) * 10 + rnd(5, 9); b = rnd(10 - (a % 10), 9); } else { a = rnd(1, 6) * 10 + rnd(1, 9); b = rnd(1, Math.floor((99 - a) / 10)) * 10; } }
    const s = a + b, st = story();
    const anni = G.P.anni && Math.random() < .3;
    const prompt = anni ? `Anni zählt ${zw(a)} Schneeflocken. Dann fallen noch ${zw(b)} dazu. Wie viele Schneeflocken sind es jetzt?` : `${st.who} hat ${zw(a)} ${st.s}. Dann ${st.add} ${zw(b)} dazu. Wie viele ${st.s} sind es jetzt?`;
    const text = anni ? `Anni zählt ${a} Schneeflocken. Dann kommen ${b} dazu. Wie viele sind es?` : `${st.who} hat ${a} ${st.s}. Dann kommen ${b} dazu. Wie viele sind es jetzt?`;
    return G.quiz({
      my, cat: 'plus', prompt, text,
      top: `<div class="calc"><b>${a} + ${b} = ?</b>${tens(a, { add: b })}</div>`,
      opts: nums(s, 100, 0), ans: s, cls: 'nums', pad: useP('plus'),
      tip: b >= 10 && b % 10 === 0 ? `Zähl die Zehner zusammen: ${zw(a)}, und dann ${b / 10 === 1 ? 'einen Zehner' : zw(b / 10) + ' Zehner'} weiter.` : (a % 10) + b > 9 ? `Mach zuerst den Zehner voll. Von ${zw(a)} bis ${zw(Math.ceil(a / 10) * 10)} sind es ${zw(Math.ceil(a / 10) * 10 - a)}. Dann zähl weiter.` : `Die Zehner bleiben gleich. Rechne nur die Einer: ${zw(a % 10)} und ${zw(b)}.`,
      solve: `${zw(a)} plus ${zw(b)} ist ${zw(s)}.`
    });
  };
  // Minus
  T.minus = my => {
    const lv = G.lv('minus');
    let a, b;
    if (lv === 1) { a = rnd(12, 19); b = rnd(1, a % 10); if (Math.random() < .3) { a = rnd(4, 10); b = rnd(1, a - 1); } }
    else if (lv === 2) { if (Math.random() < .5) { a = rnd(3, 9) * 10; b = rnd(1, a / 10 - 1) * 10; } else { a = rnd(2, 9) * 10 + rnd(3, 9); b = rnd(1, a % 10); } }
    else { if (Math.random() < .5) { a = rnd(2, 9) * 10 + rnd(0, 4); b = rnd((a % 10) + 1, 9); } else { a = rnd(4, 9) * 10 + rnd(1, 9); b = rnd(1, Math.floor(a / 10) - 1) * 10; } }
    const r = a - b, st = story();
    return G.quiz({
      my, cat: 'minus', prompt: `${st.who} hat ${zw(a)} ${st.s}. ${st.sub} ${zw(b)} ${st.subEnd}. Wie viele ${st.s} hat ${st.who === 'Anni' ? 'sie' : 'er'} noch?`,
      text: `${st.who} hat ${a} ${st.s}. ${b} sind weg. Wie viele sind es noch?`,
      top: `<div class="calc"><b>${a} − ${b} = ?</b>${tens(a, { gone: b })}</div>`,
      opts: nums(r, 100, 0), ans: r, cls: 'nums', pad: useP('minus'),
      tip: b % 10 === 0 ? `Nimm ${b / 10 === 1 ? 'einen Zehner' : zw(b / 10) + ' Zehner'} weg. Die Einer bleiben gleich.` : b > a % 10 ? `Geh zuerst zurück bis ${zw(Math.floor(a / 10) * 10)}. Dann noch ${zw(b - (a % 10))} weiter zurück.` : `Die Zehner bleiben gleich. Rechne nur die Einer: ${zw(a % 10)} weniger ${zw(b)}.`,
      solve: `${zw(a)} minus ${zw(b)} ist ${zw(r)}.`
    });
  };
  // Mal – als Gruppen gezeigt (Leuchter mit Kerzen, Schnüre mit Laternen, Zweige mit Kugeln)
  const GROUP = {
    spuk: { box: null, it: 'kerze', txt: (k, g) => [`Auf ${zw(k)} Leuchtern stehen je ${zw(g)} Kerzen. Wie viele Kerzen sind es zusammen?`, `${k} Leuchter, je ${g} Kerzen. Wie viele zusammen?`] },
    tempel: { box: null, it: 'laterne', txt: (k, g) => [`An ${zw(k)} Schnüren hängen je ${zw(g)} Laternen. Wie viele Laternen sind es zusammen?`, `${k} Schnüre, je ${g} Laternen. Wie viele zusammen?`] },
    koenig: { box: null, it: 'kugel', txt: (k, g) => [`An ${zw(k)} Zweigen hängen je ${zw(g)} Kugeln. Wie viele Kugeln sind es zusammen?`, `${k} Zweige, je ${g} Kugeln. Wie viele zusammen?`] },
    fest: { box: null, it: 'geschenk', txt: (k, g) => [`${zw(k)} Kinder bekommen je ${zw(g)} Geschenke. Wie viele Geschenke sind es zusammen?`, `${k} Kinder, je ${g} Geschenke. Wie viele zusammen?`] }
  };
  T.mal = my => {
    const lv = G.lv('mal');
    let k, g, dbl = false;
    if (lv === 1) { g = 2; k = rnd(1, 5); }
    else if (lv === 2) { g = pick([2, 2, 10]); k = rnd(2, 5); }
    else if (Math.random() < .3) { dbl = true; g = rnd(3, 25); k = 2; }
    else { g = 5; k = rnd(2, 10); }
    const P = k * g, gr = GROUP[G.S.camp] || GROUP.fest;
    let [prompt, text] = gr.txt(k, g);
    if (dbl) { prompt = `Verdopple die Zahl ${zw(g)}! Was ist ${zw(g)} und noch einmal ${zw(g)}?`; text = `Verdopple ${g}: ${g} + ${g} = ?`; }
    const one = g === 10 ? `<span class="rod10">${tens(10)}</span>` : g > 10 ? `<b class="num">${g}</b>` : `<span class="gItems n${g}">${Array.from({ length: g }, () => obj(gr.it)).join('')}</span>`;
    const groups = Array.from({ length: k }, () => `<span class="grp">${gr.box && g <= 10 ? `<span class="gBox">${obj(gr.box)}</span>` : ''}${one}</span>`).join('');
    return G.quiz({
      my, cat: 'mal', prompt, text,
      top: `<div class="calc"><b>${dbl ? `${g} + ${g}` : `${k} × ${g}`} = ?</b><div class="groups n${k}">${groups}</div></div>`,
      opts: nums(P, 100, 0), ans: P, cls: 'nums', pad: useP('mal'),
      tip: dbl ? `Rechne erst die Zehner doppelt, dann die Einer doppelt.` : `Zähl in ${g === 2 ? 'Zweier' : g === 5 ? 'Fünfer' : 'Zehner'}-Schritten: ${Array.from({ length: Math.min(k, 3) }, (_, i) => zw((i + 1) * g)).join(', ')} …`,
      solve: dbl ? `${zw(g)} und ${zw(g)} sind ${zw(P)}.` : `${zw(k)} mal ${zw(g)} ist ${zw(P)}.`
    });
  };
  // Mathe gemischt: ungefähr 45 % Plus, 40 % Minus, 15 % Mal
  T.mathe = my => { const r = Math.random(); return T[r < .45 ? 'plus' : r < .85 ? 'minus' : 'mal'](my); };

  // Zahlen kennen – Stufe 1 in Zehnern zählen, Stufe 2 Nachbarn und größer/kleiner, Stufe 3 Zahlen lesen und Hälften
  T.zehner = my => {
    const lv = G.lv('zahlen'), r = Math.random();
    if (lv === 1) {
      if (r < .5) {   // Zahlenschloss: 10, 20, 30, ?
        const start = rnd(1, 5) * 10, len = 4, q = rnd(2, 3);
        const list = Array.from({ length: len }, (_, i) => start + i * 10), ans = list[q];
        return G.quiz({
          my, cat: 'zahlen', prompt: `Das Zahlenschloss! Welche Zahl fehlt? ${list.map((v, i) => i === q ? 'und dann?' : zw(v)).slice(0, q + 1).join(', ')}`, text: 'Welche Zahl fehlt im Zahlenschloss?',
          top: numLine(list, q), opts: nums(ans, 100, 10), ans, cls: 'nums',
          tip: 'Es geht immer zehn weiter: zehn, zwanzig, dreißig, vierzig …', solve: `Nach ${zw(list[q - 1])} kommt ${zw(ans)}.`
        });
      }
      const k = rnd(2, 6), n = k * 10, th = theme();
      return G.quiz({
        my, cat: 'zahlen', prompt: `Jede Kette hat zehn ${th.name[1]}. Wie viele ${th.name[1]} sind das zusammen? Zähl in Zehnern!`, text: `Jede Kette hat 10. Wie viele sind es?`,
        top: tens(n), opts: nums(n, 100, 10), ans: n, cls: 'nums',
        tip: `Zähl die Ketten: zehn, zwanzig, dreißig …`, solve: `${zw(k)} Ketten sind ${zw(n)}.`
      });
    }
    if (lv === 2) {
      if (r < .4) {   // Nachbarzahl
        const n = rnd(12, 98), after = Math.random() < .6, ans = after ? n + 1 : n - 1;
        return G.quiz({
          my, cat: 'zahlen', prompt: `Welche Zahl kommt ${after ? 'nach' : 'vor'} ${zw(n)}?`, text: `Welche Zahl kommt ${after ? 'nach' : 'vor'} ${n}?`,
          top: `<div class="nbr">${after ? `<b class="num big">${n}</b><b class="num big q">?</b>` : `<b class="num big q">?</b><b class="num big">${n}</b>`}</div>${hundred(0, n)}`,
          opts: shuffle([ans, after ? n + 10 : n - 10, after ? n - 1 : n + 1].filter(x => x > 0 && x <= 100)).map(numCard), ans, cls: 'nums',
          tip: `Im Hunderterfeld leuchtet die ${zw(n)}. Schau, welches Feld ${after ? 'gleich danach' : 'gleich davor'} kommt.`, solve: `${after ? 'Nach' : 'Vor'} ${zw(n)} kommt ${zw(ans)}.`
        });
      }
      if (r < .75) {   // größer / kleiner
        const a = rnd(11, 99); let b = Number(String(a).split('').reverse().join(''));
        if (b === a || b < 10 || Math.random() < .4) b = a + pick([-12, -5, 7, 13, 21]);
        b = Math.max(10, Math.min(99, b)); if (b === a) b = a + 1;
        const big = Math.random() < .6, ans = big ? Math.max(a, b) : Math.min(a, b);
        return G.quiz({
          my, cat: 'zahlen', prompt: `Welche Zahl ist ${big ? 'größer' : 'kleiner'}? ${zw(a)} oder ${zw(b)}?`, text: `Welche Zahl ist ${big ? 'größer' : 'kleiner'}?`,
          opts: shuffle([a, b]).map(n => ({ v: n, label: String(n), html: `<b class="num">${n}</b>${tens(n)}` })), ans, cls: 'two bigs',
          tip: 'Schau zuerst auf die Zehner, das sind die langen Ketten. Wer mehr Zehner hat, ist größer.', solve: `${zw(ans)} ist ${big ? 'größer' : 'kleiner'}.`
        });
      }
      return T.order3(my);
    }
    // Stufe 3
    if (r < .5) {   // Zahl hören und lesen
      const n = rnd(21, 99), rev = Number(String(n).split('').reverse().join(''));
      const opts = shuffle([...new Set([n, rev !== n && rev >= 10 ? rev : n + 10 > 99 ? n - 10 : n + 10, n + 1 > 99 ? n - 1 : n + 1])]);
      return G.quiz({
        my, cat: 'zahlen', prompt: `Hör gut zu: ${zw(n)}. Wo steht ${zw(n)}?`, text: 'Wo steht die Zahl, die du hörst?',
        opts: opts.map(numCard), ans: n, cls: 'nums',
        tip: `Bei ${zw(n)} hörst du zuerst die ${EINER[n % 10] || 'null'}, aber sie steht hinten! Vorne steht die ${n >= 20 ? Math.floor(n / 10) : 1}.`, solve: `Hier steht ${zw(n)}.`
      });
    }
    const n = rnd(1, 10) * 2 * (Math.random() < .5 ? 1 : 5), h = n / 2;
    return G.quiz({
      my, cat: 'zahlen', prompt: `Teile gerecht! Maxi und Anni teilen sich ${zw(n)} ${theme().name[1]}. Wie viele bekommt jeder? Was ist die Hälfte von ${zw(n)}?`, text: `Was ist die Hälfte von ${n}?`,
      top: tens(n), opts: nums(h, 100, 1), ans: h, cls: 'nums', pad: true,
      tip: `Die Hälfte und noch einmal die Hälfte gibt wieder ${zw(n)}.`, solve: `Die Hälfte von ${zw(n)} ist ${zw(h)}.`
    });
  };
  // drei Zahlen ordnen: von klein nach groß antippen
  T.order3 = my => new Promise(res => {
    const set = new Set(); while (set.size < 3) set.add(rnd(10, 99));
    const sorted = [...set].sort((a, b) => a - b), order = shuffle(sorted);
    const st = { tries: 0, shown: false }; let next = 0;
    const prompt = 'Ordne die Zahlen! Tippe zuerst auf die kleinste Zahl, dann auf die nächstgrößere.';
    setText(prompt); G.ask(prompt); G.showLvl('zahlen');
    task.innerHTML = `<div class="sizes">${order.map(n => `<button class="sz ans" data-n="${n}"><b class="num">${n}</b></button>`).join('')}</div><div class="slots">${sorted.map((_, i) => `<span class="slot" data-s="${i}"></span>`).join('')}</div><button class="btn small" data-r>${A.icon.speaker} Nochmal hören</button>`;
    task.querySelector('[data-r]').onclick = () => say(prompt);
    const glow = () => task.querySelectorAll('.sz').forEach(b => b.classList.toggle('glow', +b.dataset.n === sorted[next]));
    task.querySelectorAll('.sz').forEach(b => b.onclick = async () => {
      if (my !== G.gen || b.classList.contains('placed')) return;
      if (+b.dataset.n === sorted[next]) {
        G.sfx('count', next);
        task.querySelector(`.slot[data-s="${next}"]`).innerHTML = b.innerHTML; b.classList.add('placed'); b.classList.remove('glow');
        if (++next === 3) { await G.win(task.querySelector('.slots'), { cat: 'zahlen', tries: st.tries, shown: st.shown }); res(); return; }
        if (st.shown) glow();
      } else {
        if (st.shown) { glow(); say('Tippe auf das Leuchtende!'); return; }
        await miss(st, my, 'Schau zuerst auf die vordere Ziffer. Die kleinere vordere Ziffer heißt kleinere Zahl.', 'Tippe auf das Leuchtende!', glow, b, 'zahlen');
      }
    });
  });
  // Perlen in Zehnerketten zählen
  T.count = my => {
    const lv = G.lv('zahlen'), th = theme();
    const n = lv === 1 ? rnd(1, 4) * 10 + rnd(0, 5) : lv === 2 ? rnd(2, 5) * 10 + rnd(1, 9) : rnd(4, 9) * 10 + rnd(1, 9);
    return G.quiz({
      my, cat: 'zahlen', prompt: `Wie viele ${th.name[1]} sind das? Jede lange Kette hat zehn. Zähl zuerst die Ketten, dann die einzelnen!`, text: `Wie viele ${th.name[1]} sind das?`,
      top: tens(n), opts: nums(n, 100, 1), ans: n, cls: 'nums', pad: lv === 3,
      tip: `Zähl die Ketten in Zehnern: zehn, zwanzig … und dann die einzelnen dazu.`, solve: `Das sind ${zw(n)} ${th.name[1]}.`
    });
  };
  // Münzen zählen (Rom): Zehnerstapel und einzelne Münzen
  T.coins = my => {
    const lv = G.lv('zahlen');
    const t = lv === 1 ? rnd(1, 3) : lv === 2 ? rnd(2, 5) : rnd(4, 9), o = lv === 1 ? rnd(0, 5) : rnd(1, 9), n = t * 10 + o;
    const coin = obj('muenze');
    const stacks = Array.from({ length: t }, () => `<span class="stack" aria-label="10 Münzen">${'<i></i>'.repeat(10)}<b>10</b></span>`).join('');
    const singles = Array.from({ length: o }, () => `<span class="coin1">${coin}</span>`).join('');
    return G.quiz({
      my, cat: 'zahlen', prompt: `Wie viele Münzen hat der Kaiser? Jeder Stapel hat zehn Münzen.`, text: 'Wie viele Münzen sind das?',
      top: `<div class="coins">${stacks}<span class="singles">${singles}</span></div>`, opts: nums(n, 100, 1), ans: n, cls: 'nums', pad: lv === 3,
      tip: `Zähl die Stapel in Zehnern, dann die einzelnen Münzen dazu.`, solve: `${zw(t)} Stapel und ${zw(o)} einzelne sind ${zw(n)} Münzen.`
    });
  };
  // Römische Zahlen bis X
  const ROM = ['', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X'];
  T.roman = my => {
    const lv = G.lv('zahlen');
    const n = lv === 1 ? pick([1, 2, 3, 5]) : lv === 2 ? pick([1, 2, 3, 4, 5, 6, 10]) : rnd(4, 10);
    const opts = nearNums(n, 10, 3, 1);
    return G.quiz({
      my, cat: 'zahlen', prompt: 'Auf dem Tor steht eine römische Zahl. Welche Zahl ist das?', text: 'Welche Zahl ist das?',
      top: `<div class="romTab">${ROM[n]}</div>`, opts: opts.map(x => ({ v: x, label: String(x), html: `<b class="num">${x}</b>${tenFrame(x)}` })), ans: n, cls: 'nums frames2',
      tip: 'Ein Strich I ist eins. V ist fünf, X ist zehn. Steht ein I vor dem V oder X, ist es eins weniger. Steht es dahinter, eins mehr.', solve: `${ROM[n]} ist die ${zw(n)}.`
    });
  };
  // Waage: Welche Seite ist schwerer?
  T.waage = my => {
    const lv = G.lv('zahlen');
    let L, R;
    if (lv === 1) { L = [rnd(5, 20)]; R = [rnd(5, 20)]; while (R[0] === L[0]) R = [rnd(5, 20)]; }
    else if (lv === 2) { L = [rnd(1, 4) * 10, rnd(1, 3) * 10]; R = [rnd(2, 7) * 10]; if (L[0] + L[1] === R[0]) R = [R[0] + 10]; }
    else { L = [rnd(11, 35), rnd(1, 3) * 10]; R = [rnd(3, 7) * 10]; if (L[0] + L[1] === R[0]) R = [R[0] + 5]; }
    const sl = L.reduce((a, b) => a + b, 0), sr = R.reduce((a, b) => a + b, 0), ans = sl > sr ? 'l' : 'r';
    const pile = a => a.map(v => `<span class="weight"><b>${v}</b></span>`).join('');
    const said = a => a.map(zw).join(' und ');
    return G.quiz({
      my, cat: 'zahlen', prompt: `Links liegt ${said(L)}. Rechts liegt ${said(R)}. Welche Seite ist schwerer?`, text: 'Welche Seite ist schwerer?',
      top: `<div class="scale"><div class="pan l">${pile(L)}</div><div class="beam"></div><div class="pan r">${pile(R)}</div></div>`,
      opts: [{ v: 'l', label: 'links', html: `<b class="num">${A.icon.back || '←'}</b><small>links</small>` }, { v: 'r', label: 'rechts', html: `<b class="num">${A.icon.next}</b><small>rechts</small>` }], ans, cls: 'two',
      tip: L.length > 1 ? `Rechne links zuerst zusammen: ${said(L)} sind ${zw(sl)}.` : 'Welche Zahl ist größer?', solve: `Links sind es ${zw(sl)}, rechts ${zw(sr)}. ${ans === 'l' ? 'Links' : 'Rechts'} ist schwerer.`
    });
  };

  /* =========================================================
     TEIL 3: BUCHSTABEN UND LESEN
     ========================================================= */
  // Buchstaben-Fischen: angle den Fisch mit dem Buchstaben, den du hörst
  const FISHC = ['#f7a823', '#4fb0e8', '#f25c78', '#5cc860', '#b07ad8'];
  T.fish = my => {
    const lv = G.lv('buchstaben'), L = pickLetter();
    const opts = shuffle([L, ...others(L, lv + 1, lv === 3)]);
    return G.quiz({
      my, cat: 'buchstaben', prompt: `Angle den Fisch mit dem ${NAME[L]}! ${NAME[L]} wie ${EX[L]}.`, text: `Angle den Fisch mit dem ${L}!`,
      opts: opts.map((x, i) => ({ v: x, label: x, html: `<span class="fishIco" style="animation-delay:${-i * .7}s">${obj('fisch', { color: FISHC[i % 5] })}<b>${x}</b></span>` })), ans: L, cls: 'pond',
      tip: `Das ${NAME[L]} hört man am Anfang von ${EX[L]}.`, solve: `Dieser Fisch hat das ${NAME[L]}.`
    }).then(r => G.stat(L, r.tries === 0));
  };
  // Steintafel: großer und kleiner Buchstabe
  const SIMLOW = { b: 'dpq', d: 'bpq', p: 'qbd', q: 'pdb', m: 'nw', n: 'mu', u: 'nv', i: 'jl', l: 'it', h: 'nk', a: 'oe', e: 'ac', f: 'tk', t: 'fl', r: 'nv', s: 'zc', w: 'mv', o: 'ac', k: 'hx', z: 'sx' };
  T.upper = my => {
    const lv = G.lv('buchstaben'), L = pickLetter(), l = L.toLowerCase();
    let oth = lv === 3 && SIMLOW[l] ? [...SIMLOW[l]].slice(0, 3) : others(L, lv === 1 ? 2 : 3, false).map(x => x.toLowerCase());
    oth = oth.filter(x => x !== l).slice(0, lv === 1 ? 2 : 3);
    const rev = lv >= 2 && Math.random() < .35;   // auch andersherum: kleiner → großer
    const ans = rev ? L : l;
    const opts = shuffle([ans, ...(rev ? oth.map(x => x.toUpperCase()) : oth)]);
    return G.quiz({
      my, cat: 'buchstaben', prompt: rev ? `Auf der Steintafel steht ein kleines ${NAME[L]}. Wo ist das große ${NAME[L]}?` : `Auf der Steintafel steht ein großes ${NAME[L]}. Wo ist das kleine ${NAME[L]}?`, text: rev ? `Wo ist das große ${L}?` : `Wo ist das kleine ${l}?`,
      top: `<div class="tablet">${rev ? l : L}</div>`, opts: opts.map(x => ({ v: x, label: x, html: `<b class="letter low">${x}</b>` })), ans, cls: 'stones',
      tip: `${NAME[L]} wie ${EX[L]}. ${'bdpq'.includes(l) ? 'Pass auf, wohin der Bauch zeigt!' : 'Klein sieht es manchmal anders aus.'}`, solve: `Das große ${L} und das kleine ${l} gehören zusammen.`
    }).then(r => G.stat(L, r.tries === 0));
  };
  // Flaschenpost: ein Buchstabe fehlt
  T.missing = my => {
    const W = readWord(), lv = G.lv('woerter');
    const vow = [...W].map((c, i) => 'AEIOU'.includes(c) ? i : -1).filter(i => i >= 0);
    const pos = lv === 1 && vow.length ? pick(vow) : rnd(0, W.length - 1);
    const L = W[pos];
    const opts = shuffle([L, ...others(L, lv === 3 ? 3 : 2, lv === 3).filter(x => x !== L)]).slice(0, lv === 3 ? 4 : 3);
    if (!opts.includes(L)) opts[0] = L;
    const shown = [...W].map((c, i) => i === pos ? '<button class="gap" aria-label="Lücke">?</button>' : `<button data-c="${c}" aria-label="${c}">${c}</button>`).join('');
    const p = G.quiz({
      my, cat: 'woerter', prompt: `Eine Flaschenpost! In dem Wort fehlt ein Buchstabe. Das Wort heißt ${cap(W)}. Welcher Buchstabe fehlt?`, text: 'Welcher Buchstabe fehlt?',
      top: `<div class="bottle"><div class="pic">${A.word(W)}</div><div class="word">${shown}</div></div>`, opts: shuffle(opts).map(x => ({ v: x, label: x, html: `<b class="letter">${x}</b>` })), ans: L, cls: 'stones',
      tip: `Sag das Wort ganz langsam: ${[...cap(W)].join(' ')}. Was hörst du an der Lücke?`, solve: `${cap(W)} schreibt man mit ${NAME[L]}.`
    });
    bindTiles();
    return p.then(r => G.stat('w:' + W, r.tries === 0));
  };
  // Runen-Code: jedes Zeichen steht für einen Buchstaben
  const runeSvg = i => A.rune ? A.rune(i) : `<svg viewBox="0 0 100 100"><rect x="8" y="8" width="84" height="84" rx="14" fill="#d8d0c0"/><text x="50" y="66" text-anchor="middle" font-size="44" font-weight="700" fill="#4a3a2a">${'ᚠᚢᚦᚨᚱᚲᚷᚹᚺᚾᛁᛃ'[i % 12]}</text></svg>`;
  T.rune = my => {
    const lv = G.lv('woerter');
    const list = [...G.READ[1], ...(lv > 1 ? G.READ[2] : [])].filter(w => pic(w) && w.length <= (lv === 1 ? 3 : 5));
    const W = fresh(list);
    const letters = [...new Set(W)], extra = shuffle(ALLSET.filter(c => !letters.includes(c))).slice(0, lv === 1 ? 1 : 2);
    const keyL = shuffle([...letters, ...extra]);
    const map = {}; shuffle([...Array(12).keys()]).slice(0, keyL.length).forEach((r, i) => { map[keyL[i]] = r; });
    const oth = shuffle(PICS().filter(x => x !== W && x.length <= 6 && x[0] !== W[0])).slice(0, 2);
    const p = G.quiz({
      my, cat: 'woerter', prompt: 'Das Tor hat einen Geheimcode aus Runen! Schau in die Tabelle: Jedes Zeichen ist ein Buchstabe. Welches Wort steht da?', text: 'Knacke den Runen-Code! Welches Wort steht da?',
      top: `<div class="runes"><div class="rword">${[...W].map(c => `<span>${runeSvg(map[c])}</span>`).join('')}</div><div class="rkey">${keyL.map(c => `<span>${runeSvg(map[c])}<b>${c}</b></span>`).join('')}</div></div>`,
      opts: shuffle([W, ...oth]).map(w => picCard(w, false)), ans: W,
      tip: `Such jedes Zeichen in der Tabelle. Das erste Zeichen ist ein ${NAME[W[0]]}.`, solve: `Da steht ${[...W].map(c => NAME[c]).join(', ')}: ${cap(W)}.`
    });
    return p.then(r => G.stat('w:' + W, r.tries === 0));
  };
  const ALLSET = 'ABDEFHIKLMNOPRSTU'.split('');
  // Wort-Zauber: einen Buchstaben tauschen, schon ist es ein neues Wort
  const SWAP = [['HUND', 'MUND'], ['MAUS', 'HAUS'], ['HOSE', 'ROSE'], ['HASE', 'NASE'], ['TOPF', 'KOPF'], ['FISCH', 'TISCH'], ['SONNE', 'TONNE'], ['BAUM', 'BAUM']].filter(([a, b]) => a !== b);
  T.swap = my => {
    const lv = G.lv('laute');
    const pair = fresh(SWAP.filter(([a, b]) => pic(a) && pic(b)).map(p => p.join('|'))).split('|');
    const [W, R] = Math.random() < .5 ? pair : [pair[1], pair[0]];
    const oth = shuffle(PICS().filter(x => x !== W && x !== R && x[0] !== R[0])).slice(0, lv === 3 ? 3 : 2);
    const p = G.quiz({
      my, cat: 'laute', prompt: lv === 3 ? `Wort-Zauber! Aus ${cap(W)} wird ein neues Wort. Schau, welcher Buchstabe getauscht wird. Was entsteht?` : `Wort-Zauber! Das ist ${ART_DE[W]} ${cap(W)}. Wir tauschen das ${NAME[W[0]]} gegen ein ${NAME[R[0]]}. Was entsteht?`,
      text: `Aus ${W[0]} wird ${R[0]}. Was entsteht?`,
      top: `<div class="swap"><div class="pic">${A.word(W)}</div><div class="word">${[...W].map((c, i) => `<button data-c="${c}" class="${i === 0 ? 'lit' : ''}">${c}</button>`).join('')}</div><b class="op">${W[0]} ${A.icon.next} ${R[0]}</b></div>`,
      opts: shuffle([R, ...oth]).map(w => picCard(w)), ans: R,
      tip: `Sag ${cap(W)}, aber fang mit ${NAME[R[0]]} an.`, solve: `Aus ${cap(W)} wird ${cap(R)}!`
    });
    bindTiles();
    return p;
  };
  // Endlaut hören: Womit hört das Wort auf?
  const ENDW = ['BOOT', 'BUS', 'HUT', 'BALL', 'HELM', 'ARM', 'OHR', 'EIS', 'HAUS', 'MAUS', 'OMA', 'OPA', 'DELFIN', 'WAL', 'KAMEL', 'ANKER', 'SEGEL', 'PINSEL', 'BAUM', 'HUHN'];
  T.endsound = my => {
    const lv = G.lv('laute');
    const W = fresh(ENDW.filter(pic)), L = W[W.length - 1];
    const opts = shuffle([L, ...others(L, lv === 3 ? 3 : 2, lv === 3).filter(x => x !== L && x !== W[0])]).slice(0, lv === 3 ? 4 : 3);
    if (!opts.includes(L)) opts[0] = L;
    return G.quiz({
      my, cat: 'laute', prompt: `Hör gut zu: ${cap(W)}. Womit hört ${cap(W)} auf? Was hörst du ganz am Ende?`, text: `Womit hört ${cap(W)} auf?`,
      top: `<div class="pic big">${A.word(W)}<small>${cap(W)}</small></div>`, opts: shuffle(opts).map(x => ({ v: x, label: x, html: `<b class="letter">${x}</b>` })), ans: L, cls: 'stones',
      tip: `Sag das Wort und bleib am Ende ganz lange stehen: ${cap(W)}${L === 'A' ? 'aaa' : L === 'L' ? 'lll' : L === 'S' ? 'sss' : L === 'M' ? 'mmm' : L === 'N' ? 'nnn' : L === 'R' ? 'rrr' : ''}.`, solve: `${cap(W)} hört mit ${NAME[L]} auf.`
    });
  };
  // Bild-Satz: kurzen Satz lesen (erst ab Stufe 3, sonst ein Lese-Wort)
  const SCOL = { rot: ['#e2433b', 'rot'], blau: ['#2f6fd6', 'blau'], gelb: ['#ffcf2a', 'gelb'], 'grün': ['#3fa34d', 'grün'] };
  const SUBJ = { boot: ['Das Boot', 'boot'], fisch: ['Der Fisch', 'fisch'], muschel: ['Die Muschel', 'muschel'] };
  T.sentence = my => {
    if (G.lv('woerter') < 3) return T.read(my);
    const sk = Object.keys(SUBJ), ck = Object.keys(SCOL);
    const s = pick(sk), c = pick(ck);
    const s2 = pick(sk.filter(x => x !== s)), c2 = pick(ck.filter(x => x !== c));
    const opts = shuffle([[s, c], [s, c2], [s2, c]]).map(([a, b]) => ({ v: a + ':' + b, label: `${SUBJ[a][0]} ist ${b}`, html: obj(SUBJ[a][1], { color: SCOL[b][0] }) }));
    const words = `${SUBJ[s][0]} ist ${c}.`.split(' ');
    const p = G.quiz({
      my, cat: 'woerter', prompt: 'Lies den Satz! Welches Bild passt dazu?', text: 'Lies den Satz! Welches Bild passt?',
      top: `<div class="sent">${words.map(w => `<button class="sw" data-w="${esc(w.replace('.', ''))}">${esc(w)}</button>`).join('')}</div>`, opts, ans: s + ':' + c,
      tip: 'Tippe auf ein Wort, dann lese ich es dir vor. Achte auf das Ding und auf die Farbe.', solve: `Da steht: ${words.join(' ')}`
    });
    task.querySelectorAll('.sw').forEach(b => b.onclick = () => say(b.dataset.w, false));
    return p;
  };
  // lange Wörter (Tor zum Grauland)
  T.readlong = my => {
    const W = fresh(G.READ[3].filter(pic));
    const oth = shuffle(PICS().filter(x => x !== W && x[0] !== W[0])).slice(0, 2);
    const p = G.quiz({
      my, cat: 'woerter', prompt: 'Lies das lange Wort! Welches Bild passt dazu?',
      top: wordTiles(W), opts: shuffle([W, ...oth]).map(w => picCard(w, false)), ans: W,
      tip: `Tippe auf die Buchstaben, dann hörst du sie. Das Wort fängt mit ${NAME[W[0]]} an.`, tipFx: () => spell(W, my), solve: `Hier steht ${cap(W)}.`
    });
    bindTiles();
    return p.then(r => G.stat('w:' + W, r.tries === 0));
  };

  /* =========================================================
     TEIL 3: QUIZFRAGEN – vorgelesen, Antworten als Bildkarten
     ========================================================= */
  const pc = (w, label) => ({ v: w, label, html: `${A.I[w] ? A.word(w) : `<b class="num">${esc(label)}</b>`}<small>${esc(label)}</small>` });
  const nc = n => ({ v: String(n), label: String(n), html: `<b class="num">${n}</b>` });
  const cc = (c, label) => ({ v: label, label, html: `<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="36" fill="${c}" stroke="#5a4030" stroke-width="3"/></svg><small>${label}</small>` });
  const QUIZ = [
    { c: 'spuk', q: 'Wann sieht man den Mond am Himmel? Am Tag oder in der Nacht?', o: () => [pc('MOND', 'in der Nacht'), pc('SONNE', 'am Tag')], a: 'MOND', why: 'Den Mond sieht man meistens in der Nacht. Manchmal auch am Tag, ganz blass!' },
    { c: 'spuk', q: 'Wer sieht im Dunkeln besonders gut? Die Katze oder der Hund?', o: () => [pc('KATZE', 'die Katze'), pc('HUND', 'der Hund')], a: 'KATZE', why: 'Katzen sehen im Dunkeln viel besser als wir. Deshalb führt Mimi euch durch die Geisterburg.' },
    { c: 'spuk', q: 'Was hilft, wenn man im Dunkeln ein bisschen Angst hat?', o: () => [pc('LATERNE', 'ein Licht'), pc('EIS', 'ein Eis')], a: 'LATERNE', why: 'Ein kleines Licht macht das Dunkle gleich viel freundlicher.' },
    { c: 'spuk', q: 'Was sagt ein kleiner Geist zur Begrüßung?', o: () => [pc('GEIST', 'Huhu!'), pc('HUND', 'Wau!')], a: 'GEIST', why: 'Huhu! So rufen kleine Geister, wenn sie Hallo sagen.' },
    { c: 'tempel', q: 'Was brauchst du, um eine Kerze anzuzünden?', o: () => [pc('DRACHE', 'Feuer'), pc('GIESSKANNE', 'Wasser')], a: 'DRACHE', why: 'Kerzen brennen mit Feuer. Funki kann sie mit seinem kleinen Feuer anzünden.' },
    { c: 'tempel', q: 'Was passiert, wenn man eine Kerze auspustet?', o: () => [pc('NEIN', 'sie geht aus'), pc('JA', 'sie wird heller')], a: 'NEIN', why: 'Wenn man pustet, geht die Flamme aus.' },
    { c: 'tempel', q: 'Wo wohnen Schneeflocken, bevor sie herunterfallen?', o: () => [pc('WINTER', 'in den Wolken'), pc('HAUS', 'im Haus')], a: 'WINTER', why: 'Schneeflocken entstehen hoch oben in den Wolken, wenn es kalt ist.' },
    { c: 'koenig', q: 'Wann feiern wir Weihnachten? Im Winter oder im Sommer?', o: () => [pc('WINTER', 'Winter'), pc('SONNE2', 'Sommer')], a: 'WINTER', why: 'Weihnachten ist im Dezember. Da ist bei uns Winter.' },
    { c: 'koenig', q: 'Was hängt man an den Weihnachtsbaum?', o: () => [pc('STERN', 'Stern und Kugeln'), pc('PFUETZE', 'Pfützen')], a: 'STERN', why: 'An den Weihnachtsbaum hängt man Kugeln, Sterne und Lichter.' },
    { c: 'koenig', q: 'Was macht ein Freund, wenn jemand allein und traurig ist?', o: () => [pc('JA', 'er lädt ihn ein'), pc('NEIN', 'er lacht ihn aus')], a: 'JA', why: 'Freunde laden andere ein, dann ist keiner mehr allein.' },
    { c: 'fest', q: 'Wer zieht den Schlitten vom Weihnachtsmann?', o: () => [pc('RENTIER', 'Rentiere'), pc('KAMEL', 'Kamele'), pc('HUHN', 'Hühner')], a: 'RENTIER', why: 'Die Rentiere ziehen den Schlitten durch die Luft, vorne fliegt Komet.' },
    { c: 'fest', q: 'Durch was kommt der Weihnachtsmann ins Haus? Durch den Kamin oder durch das Fenster?', o: () => [pc('KAMIN', 'Kamin'), pc('FENSTER', 'Fenster')], a: 'KAMIN', why: 'In vielen Geschichten rutscht der Weihnachtsmann durch den Kamin.' },
    { c: 'fest', q: 'Was hängt am Kamin und wird mit kleinen Geschenken gefüllt?', o: () => [pc('SOCKE', 'eine Socke'), pc('TOPF', 'ein Topf')], a: 'SOCKE', why: 'In den Strumpf am Kamin kommen kleine Überraschungen.' },
    { c: 'all', q: 'Wie viele Tage hat eine Woche?', o: () => [nc(7), nc(5), nc(10)], a: '7', why: 'Montag, Dienstag, Mittwoch, Donnerstag, Freitag, Samstag, Sonntag: sieben Tage.' },
    { c: 'all', q: 'Was baut man aus Schnee?', o: () => [pc('SCHNEEMANN', 'Schneemann'), pc('SONNE', 'Sonne')], a: 'SCHNEEMANN', why: 'Aus Schnee rollt man Kugeln und baut einen Schneemann.' },
    { c: 'all', q: 'Was zieht man an, wenn es draußen kalt ist?', o: () => [pc('MUETZE', 'Mütze'), pc('BADEHOSE', 'Badehose')], a: 'MUETZE', why: 'Mit Mütze bleiben die Ohren schön warm.' },
    { c: 'all', q: 'Welches Tier legt Eier? Das Huhn oder der Hund?', o: () => [pc('HUHN', 'Huhn'), pc('HUND', 'Hund')], a: 'HUHN', why: 'Das Huhn legt Eier.' },
    { c: 'all', q: 'Was isst man gern in der Weihnachtszeit?', o: () => [pc('KEKS', 'Plätzchen'), pc('PIZZA', 'Pizza')], a: 'KEKS', why: 'In der Weihnachtszeit backt man Plätzchen. Pizza schmeckt aber auch!' }
  ];
  T.quiz = my => {
    const camp = G.S.camp;
    let list = QUIZ.filter(q => q.c === camp);
    if (!list.length || Math.random() < .35) list = QUIZ.filter(q => q.c === 'all' || q.c === camp);
    const Q = QUIZ[QUIZ.indexOf(fresh(list))];
    const opts = Q.o();
    return G.quiz({
      my, cat: null, prompt: `Quizfrage! ${Q.q}`, text: Q.q, opts: shuffle(opts), ans: Q.a, cls: opts.length === 2 ? 'two' : '',
      tip: 'Denk mal nach, was du schon weißt. Du kannst auch Mama oder Papa fragen!', solve: Q.why, praise: `Richtig! ${Q.why}`
    });
  };
  // Frage vom Geisterkönig: hier gibt es kein Falsch
  T.bored = my => G.quiz({
    my, cat: null, prompt: 'Der Geisterkönig fragt: Was kann man jemandem schenken, der traurig ist? Hier ist alles richtig!', text: 'Was kann man jemandem schenken, der traurig ist?',
    opts: [pc('PINSEL', 'ein Bild malen'), pc('KEKS', 'Plätzchen backen'), pc('NOTE', 'ein Lied singen'), pc('GESCHENK', 'eine Umarmung')], ans: null, free: true,
    praise: o => ({ PINSEL: 'Wunderbar! Ein selbst gemaltes Bild ist ein ganz besonderes Geschenk.', KEKS: 'Lecker! Mit Plätzchen kommt jeder gleich in Weihnachtsstimmung.', NOTE: 'Schön! Ein Lied nur für ihn, das macht froh.', GESCHENK: 'Oh, wie lieb! Eine Umarmung ist das schönste Geschenk von allen.' }[o.v])
  });

  /* ---------- Zufällige Rätsel für Kämpfe ---------- */
  G.taskCount = base => Math.max(2, Math.round(base * G.O.len));
}
