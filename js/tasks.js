/* Ritter Maxi – alle Rätsel. Jedes Rätsel: T.name(my) → Promise, die erst nach der Lösung endet.
   Regeln: kein „falsch“, kein Punktabzug. 1. Fehlversuch: Trost. 2.: Tipp. Danach wird die Lösung gezeigt. */
{
  const G = window.G, A = window.ART, $ = G.$;
  const { say, setText, pick, shuffle, wait, cap, rnd, esc, NAME, EX, ART_DE, ZW, OBJ, COL } = G;
  const task = G.task;
  const T = G.T = {};
  // zu welchem Bereich (Schwierigkeit) gehört ein Rätsel
  const CAT = G.CAT = {
    say: 'buchstaben', find: 'buchstaben', first: 'buchstaben',
    read: 'woerter', sayword: 'woerter',
    syl: 'laute', rhyme: 'laute', sound: 'laute',
    count: 'zahlen', add: 'zahlen', sub: 'zahlen', compare: 'zahlen', dots: 'zahlen',
    pattern: 'logik', shapes: 'logik', size: 'logik', diff: 'logik'
  };
  G.CATNAME = { buchstaben: 'Buchstaben', woerter: 'Wörter lesen', laute: 'Silben und Reime', zahlen: 'Zahlen', logik: 'Muster und Formen' };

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

  // Fehlversuche für Rätsel, die nicht über G.quiz laufen
  async function miss(st, my, tip, solveText, glow, el) {
    st.tries++; G.sfx('no');
    if (el) { el.classList.remove('wrong'); void el.offsetWidth; el.classList.add('wrong'); }
    if (G.onMiss) await G.onMiss();
    if (my !== G.gen) return;
    if (st.tries === 1) { const t = G.comfort(); setText(t); say(t); }
    else if (st.tries === 2) { const t = G.tipLine(tip); setText(t); say(t); }
    else { st.shown = true; glow?.(); const t = `Schau, ${G.petName()} zeigt es dir. ${solveText || ''}`; setText(t); say(t); }
  }

  /* =========================================================
     BUCHSTABEN
     ========================================================= */
  // Buchstaben laut sagen (Mikrofon oder Erwachsene drücken)
  T.say = my => new Promise(res => {
    const L = pickLetter(), st = { tries: 0, shown: false };
    const prompt = 'Welcher Buchstabe ist das? Sag ihn laut!';
    setText(prompt); say(prompt); G.showLvl('buchstaben');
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
    setText(prompt); say(prompt); G.showLvl('woerter');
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
     LAUTE: Silben klatschen, Reime, Anlaute
     ========================================================= */
  T.syl = my => {
    const lv = G.lv('laute');
    const n = { 1: [1, 2], 2: [1, 2, 3], 3: [2, 3] }[lv];
    const list = Object.keys(G.SYL).filter(w => pic(w) && n.includes(G.SYL[w].length));
    const W = fresh(list), syl = G.SYL[W], k = syl.length;
    const sylText = syl.join(' – ');
    const clapLine = `Klatsch mit: ${syl.join(', ')}.`;
    let p;
    const clap = async () => {
      const parts = [...task.querySelectorAll('.syl i')];
      say(clapLine, false);
      await wait(900 / G.O.rate);
      for (let i = 0; i < parts.length; i++) {
        if (my !== G.gen) return;
        parts.forEach(x => x.classList.remove('lit')); parts[i].classList.add('lit'); G.sfx('pop');
        await wait(650 / G.O.rate);
      }
      parts.forEach(x => x.classList.remove('lit'));
    };
    p = G.quiz({
      my, cat: 'laute', prompt: `Das ist ${ART_DE[W]} ${cap(W)}. Klatsch mit und zähl: Wie viele Silben hat ${cap(W)}?`,
      top: `<div class="sylRow"><div class="pic big">${A.word(W)}</div><button class="btn clapBtn" data-clap>${A.icon.clap}<span class="syl">${syl.map(s => `<i>${s}</i>`).join('')}</span></button></div>`,
      opts: [1, 2, 3].map(x => ({ v: x, label: `${x}`, html: `<span class="claps">${A.icon.clap.repeat(x)}</span><b class="num s">${x}</b>` })), ans: k, cls: 'wide',
      tip: `Drück auf die Hände. Ich klatsche dir ${cap(W)} vor.`, tipFx: clap,
      solve: `${cap(W)} hat ${k === 1 ? 'eine Silbe' : ZW[k] + ' Silben'}: ${sylText}.`
    });
    task.querySelector('[data-clap]').onclick = clap;
    return p;
  };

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
  const who = () => ({ hexe: ['Die Hexe Wanda', 'sie'], oger: ['Der Oger Olaf', 'er'], greif: ['Der Greif Gustav', 'er'] }[G.S.camp] || ['Ritter Maxi', 'er']);
  const objFor = () => ({ hexe: ['pilz', 'trank', 'kuerbis', 'frosch', 'stern'], oger: ['apfel', 'edelstein', 'stein', 'apfel', 'edelstein'], greif: ['feder', 'ei', 'stern', 'edelstein'] }[G.S.camp] || Object.keys(OBJ));
  const FOOD = ['apfel', 'pilz', 'kuerbis', 'ei'];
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
    const key = G.S.camp === 'oger' ? 'edelstein' : pick(objFor());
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
    const key = pick({ hexe: ['kuerbis', 'pilz', 'trank'], oger: ['stein', 'apfel', 'edelstein'], greif: ['ei', 'feder', 'stern'] }[G.S.camp] || ['kuerbis', 'stein', 'ei']);
    const sizes = Array.from({ length: n }, (_, i) => 0.42 + i * (0.58 / (n - 1)));
    const order = shuffle(sizes.map((s, i) => i));
    const st = { tries: 0, shown: false };
    let next = 0;
    const prompt = `Ordne die ${OBJ[key][1]} der Größe nach! Tippe zuerst auf das kleinste, dann immer auf das nächstgrößere.`;
    setText(prompt); say(prompt); G.showLvl('logik');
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
    setText(prompt); say(prompt); G.showLvl('logik');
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

  /* ---------- Zufällige Rätsel für Kämpfe ---------- */
  G.taskCount = base => Math.max(2, Math.round(base * G.O.len));
}
