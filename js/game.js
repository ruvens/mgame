/* Ritter Maxi und der Buchstaben-Dieb – Spiellogik */
{
  const $ = id => document.getElementById(id);
  const A = window.ART;

  /* ---------- Daten ---------- */
  const ALL = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');
  const NAME = { A: 'A', B: 'Be', C: 'Ze', D: 'De', E: 'E', F: 'Eff', G: 'Ge', H: 'Ha', I: 'I', J: 'Jott', K: 'Ka', L: 'Ell', M: 'Emm', N: 'Enn', O: 'O', P: 'Pe', Q: 'Ku', R: 'Err', S: 'Ess', T: 'Te', U: 'U', V: 'Fau', W: 'We', X: 'Ix', Y: 'Üpsilon', Z: 'Zett' };
  const EX = { A: 'Affe', B: 'Ball', C: 'Clown', D: 'Dino', E: 'Esel', F: 'Fisch', G: 'Gans', H: 'Hase', I: 'Igel', J: 'Jojo', K: 'Katze', L: 'Löwe', M: 'Mond', N: 'Nase', O: 'Oma', P: 'Pferd', Q: 'Qualle', R: 'Rose', S: 'Sonne', T: 'Tiger', U: 'Uhu', V: 'Vogel', W: 'Wal', X: 'Xylofon', Y: 'Yak', Z: 'Zebra' };
  // Was die Spracherkennung bei Kindern oft statt des Buchstabens schreibt
  const VAR = {
    A: 'a ah aa ha haa aah ach', B: 'b be bee beh bä bay', C: 'c ce ze zeh tse tseh', D: 'd de dee deh the tee', E: 'e eh ee äh ehe hey',
    F: 'f ef eff elf öff', G: 'g ge geh gee gay', H: 'h ha haa hah hach haha', I: 'i ih ie y hi hii', J: 'j jot jott yacht yot jod',
    K: 'k ka kah kaa car ca', L: 'l el ell elle hell äl', M: 'm em emm äm mm am emma ehm', N: 'n en enn nn in ehn änn', O: 'o oh oo ohh',
    P: 'p pe peh pee pä', Q: 'q ku kuh', R: 'r er err ehr ähr air ärr', S: 's es ess ss is äs', T: 't te teh tee tä', U: 'u uh uu huh',
    V: 'v vau fau fao', W: 'w we weh wee wä', X: 'x ix ics', Y: 'y ypsilon üpsilon', Z: 'z zet zett set tset'
  };
  const ART_DE = { BALL: 'der', HAUS: 'das', MAUS: 'die', MOND: 'der', BAUM: 'der', HUT: 'der', EI: 'das', EIS: 'das', AUTO: 'das', HASE: 'der', ROSE: 'die', SONNE: 'die', NASE: 'die', HUND: 'der', BUS: 'der', OMA: 'die', OPA: 'der' };
  const WORDS = Object.keys(ART_DE);
  const cap = w => w[0] + w.slice(1).toLowerCase();
  // Jede Zeile beginnt mit eindeutig deutschen Wörtern – sonst hält die Claude-Stimme sie für Englisch
  const PRAISE = ['Richtig! Super gemacht, Maxi!', 'Das ist richtig! Ganz toll!', 'Richtig! Du bist ritterstark!', 'Das stimmt! Bravo, Maxi!', 'Richtig! Das hast du klasse gemacht!', 'Das ist genau richtig! Hurra!', 'Richtig! Wunderbar gemacht!', 'Das war spitze, Maxi!'];
  const AGAIN = ['Das war fast richtig. Versuch es nochmal!', 'Das ist noch nicht ganz richtig. Probier es nochmal!', 'Das ist nicht schlimm. Versuch es nochmal!'];
  const KATO_OUCH = ['Autsch! Mein Helm wackelt!', 'Oh nein! Wie kann das sein?', 'Uff! Du bist ja stark!', 'Aua, mein Schnurrbart!', 'Grrr! Das war ein Treffer!'];
  const KATO_HAHA = ['Haha! Daneben!', 'Hihi, das war nix!', 'Ho ho! Versuch es nochmal, kleiner Ritter!'];
  const PET = { dragon: 'Funki', horse: 'Blitz' };
  const pick = a => a[Math.floor(Math.random() * a.length)];
  const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1));[a[i], a[j]] = [a[j], a[i]]; } return a; };
  const wait = ms => new Promise(r => setTimeout(r, ms));

  /* ---------- Speicher ---------- */
  const load = (k, d) => { try { const v = JSON.parse(localStorage.getItem(k)); return v ? Object.assign(structuredClone(d), v) : structuredClone(d); } catch { return structuredClone(d); } };
  const store = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch { } };
  const DEF = { mic: true, strict: 'loose', voice: true, engine: 'auto', rate: 0.9, len: 1, words: 'all', letters: 'ABDEFHILMNOPRSTU'.split('') };
  const O = load('maxi-opts', DEF);
  let ST = load('maxi-stats', {});
  const fresh = () => ({ node: 'intro1', ti: 0, stars: 0, freed: [], pet: null, path: null, helped: null, shield: false, fog: null, boost: 0, ending: null, kato: null, katoMax: 6, t0: Date.now(), last: [] });
  let S = fresh();
  const save = () => store('maxi-save', S);

  /* ---------- Stimme ----------
     Es spricht immer nur EINE deutsche Stimme. Welche, wird einmal festgelegt
     (Claude-Stimme, sonst eine feste deutsche Gerätestimme) und danach nie gewechselt. */
  let tts = null, dict = null, micOff = false, sayN = 0, lastSay = '', pendingPraise = '';
  let engine = null;           // 'claude' | 'browser' – einmal gewählt, dann fest
  const ttsReady = window.claude?.use
    ? window.claude.use('tts').then(t => { tts = t; return t; }).catch(() => null)
    : Promise.resolve(null);
  if (window.claude?.use) {
    window.claude.use('dictation').then(d => {
      dict = d;
      if (!d) return;
      d.onFinal(e => lis?.final([e.text]));
      d.onPartial(e => lis?.partial(e.text));
      d.onState(e => { if (e.state === 'idle') lis?.end(); });
    }).catch(() => { });
  }

  // Gerätestimmen kommen oft erst nach einer Weile – darauf warten, dann EINE Stimme fest wählen
  let voices = [], deV = null;
  const ss = window.speechSynthesis;
  const rank = v => /google/i.test(v.name) ? 0 : /natural|online|neural|premium|enhanced/i.test(v.name) ? 1
    : /anna|helena|katja|hedda|petra|marlene|vicki|katharina|amala|seraphina/i.test(v.name) ? 2 : v.localService ? 3 : 4;
  function loadVoices() {
    voices = (ss?.getVoices() || []).filter(v => /^de([-_]|$)/i.test(v.lang));
    if (deV) { deV = voices.find(v => v.name === deV.name) || deV; return; }   // nie wechseln
  }
  function pinVoice() {
    loadVoices();
    if (deV || !voices.length) return deV;
    deV = voices.find(v => v.name === O.vname) || voices.slice().sort((a, b) => rank(a) - rank(b))[0];
    if (deV && O.vname !== deV.name) { O.vname = deV.name; store('maxi-opts', O); }
    return deV;
  }
  const voicesReady = new Promise(res => {
    if (!ss) return res();
    loadVoices(); if (voices.length) return setTimeout(res, 600);   // kurz warten, falls noch Netzstimmen kommen
    ss.addEventListener?.('voiceschanged', () => { loadVoices(); if (voices.length) setTimeout(res, 400); });
    setTimeout(res, 3000);
  });

  async function chooseEngine() {
    if (engine) return engine;
    if (O.engine !== 'device') {
      const t = await Promise.race([ttsReady, wait(8000).then(() => null)]);
      if (t && !engine) engine = 'claude';
    }
    if (!engine) { await voicesReady; pinVoice(); engine = 'browser'; }
    return engine;
  }
  chooseEngine();

  // Manche Browser sprechen erst, wenn einmal direkt nach einem Tipp gesprochen wurde
  let unlocked = false;
  function unlockSpeech() {
    if (unlocked || !ss) return; unlocked = true;
    try { const u = new SpeechSynthesisUtterance(' '); u.volume = 0; u.lang = 'de-DE'; ss.speak(u); } catch { }
  }
  addEventListener('pointerdown', unlockSpeech, { capture: true, once: true });
  addEventListener('keydown', unlockSpeech, { capture: true, once: true });

  // Text so vorbereiten, dass er wie ein Erzähltext klingt (keine Sprecher-Zeichen wie „Kato: …“)
  const clean = t => t.replace(/[„“"»«]/g, '').replace(/\s*…\s*/g, ', ').replace(/\s*:\s*/g, ', ').replace(/\s+/g, ' ').trim();

  function browserSay(text, done, n) {
    if (!ss) return done();
    pinVoice();
    if (!deV) return done();                  // nie eine nicht-deutsche Stimme benutzen
    ss.cancel(); try { ss.resume(); } catch { }
    // in Sätze teilen: lange Texte brechen in Chrome sonst nach ~15 s ab
    const parts = text.match(/[^.!?]+[.!?]*/g) || [text];
    let i = 0;
    const next = () => {
      if (n !== sayN) return done();
      if (i >= parts.length) return done();
      const u = new SpeechSynthesisUtterance(parts[i++].trim());
      u.voice = deV; u.lang = deV.lang; u.rate = O.rate; u.pitch = 1.05;
      u.onend = next; u.onerror = e => (e.error === 'interrupted' || e.error === 'canceled') ? done() : next();
      ss.speak(u);
    };
    next();
  }
  function stopSpeech() {
    sayN++;
    try { tts?.stop(); } catch { }
    try { ss?.cancel(); } catch { }
  }
  async function claudeSay(text, n) {
    for (let i = 0; i < 4; i++) {
      if (n !== sayN) return;
      try { await tts.speak([{ text, language: 'de' }], { language: 'de', rate: O.rate }); return; }
      catch (e) {
        const c = e?.code || '';
        if (/rate|busy|upstream/.test(c)) { await wait(e?.retryAfterMs || 1200 + i * 900); continue; }   // warten, gleiche Stimme
        if (c === 'not_granted' || c === 'unavailable') engine = 'none';   // abgeschaltet: still bleiben, keine andere Stimme
        return;
      }
    }
  }
  function say(text, remember = true) {
    // Lob von eben vorne anhängen: eine deutsche Zeile statt mehrerer kurzer
    if (remember) lastSay = text;
    if (pendingPraise) { text = pendingPraise + ' ' + text; pendingPraise = ''; }
    if (!O.voice) return wait(Math.min(2500, 400 + text.length * 30));
    const t = clean(text);
    const n = ++sayN;
    return new Promise(async res => {
      let ok = false;
      const done = () => { if (!ok) { ok = true; res(); } };
      const e = await chooseEngine();
      if (n !== sayN) return done();
      setTimeout(done, 3000 + t.length * 120 / O.rate);
      if (e === 'claude') claudeSay(t, n).then(done);
      else if (e === 'browser') browserSay(t, done, n);
      else done();
    });
  }

  /* ---------- Mikrofon ----------
     Kinderstimmen werden oft ungenau erkannt. Darum: Zwischenergebnisse prüfen,
     bis zu 5 Alternativen, länger zuhören und lautähnlich vergleichen (Kölner Phonetik). */
  let lis = null, recog = null;
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  const canListen = () => O.mic && !micOff && (dict || SR);
  const LISTEN_MS = 8000;
  function listen(h) {
    stopSpeech();
    lis = h;
    if (dict) {
      dict.start().catch(e => { if (e?.code === 'not_granted') micOff = true; h.fail(e?.code || 'error'); });
      setTimeout(() => { if (lis === h) dict.stop().catch(() => { }); }, LISTEN_MS);
      return;
    }
    try {
      const r = new SR();
      r.lang = 'de-DE'; r.interimResults = true; r.maxAlternatives = 5; r.continuous = true;
      r.onresult = e => {
        for (let i = e.resultIndex; i < e.results.length; i++) {
          const res = e.results[i];
          const alts = Array.from(res, a => a.transcript);
          if (res.isFinal) h.final(alts); else h.partial(alts.join(' | '));
        }
      };
      r.onerror = e => { if (/not-allowed|service-not-allowed|audio-capture/.test(e.error)) micOff = true; if (e.error !== 'no-speech' && e.error !== 'aborted') h.fail(e.error); };
      r.onend = () => h.end();
      r.start(); recog = r;
      setTimeout(() => { try { if (recog === r) r.stop(); } catch { } }, LISTEN_MS);
    } catch (e) { micOff = true; h.fail('error'); }
  }
  function stopListen() { lis = null; try { recog?.abort(); } catch { } recog = null; try { dict?.stop().catch(() => { }); } catch { } }

  const norm = s => s.toLowerCase().replace(/[.,!?;:„“"'()|\-]/g, ' ').split(/\s+/).filter(Boolean);
  const lev = (a, b) => {
    const d = Array.from({ length: a.length + 1 }, (_, i) => [i]);
    for (let j = 1; j <= b.length; j++) d[0][j] = j;
    for (let i = 1; i <= a.length; i++) for (let j = 1; j <= b.length; j++) d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    return d[a.length][b.length];
  };
  // Kölner Phonetik: gleich klingende deutsche Wörter bekommen denselben Code
  function koeln(s) {
    s = s.toLowerCase().replace(/ä/g, 'a').replace(/ö/g, 'o').replace(/ü/g, 'u').replace(/ß/g, 's').replace(/[^a-z]/g, '');
    let c = '';
    for (let i = 0; i < s.length; i++) {
      const x = s[i], p = s[i - 1] || '#', n = s[i + 1] || '#';
      let k;
      if ('aeijouy'.includes(x)) k = '0';
      else if (x === 'h') k = '-';
      else if (x === 'b') k = '1';
      else if (x === 'p') k = n === 'h' ? '3' : '1';
      else if (x === 'd' || x === 't') k = 'csz'.includes(n) ? '8' : '2';
      else if ('fvw'.includes(x)) k = '3';
      else if ('gkq'.includes(x)) k = '4';
      else if (x === 'c') k = i === 0 ? ('ahkloqrux'.includes(n) ? '4' : '8') : ('sz'.includes(p) ? '8' : 'ahkoqux'.includes(n) ? '4' : '8');
      else if (x === 'x') k = 'ckq'.includes(p) ? '8' : '48';
      else if (x === 'l') k = '5';
      else if (x === 'm' || x === 'n') k = '6';
      else if (x === 'r') k = '7';
      else k = '8';
      c += k;
    }
    c = c.replace(/-/g, '').replace(/(.)\1+/g, '$1');
    return c ? c[0] + c.slice(1).replace(/0/g, '') : '';
  }
  const LOOSE = () => O.strict !== 'strict';
  function matchLetter(alts, L) {
    const ok = new Set(VAR[L].split(' '));
    const l = L.toLowerCase(), code = koeln(NAME[L]);
    return alts.some(a => {
      const t = norm(a);
      if (O.strict === 'any' && t.length) return true;
      return t.some((x, i) =>
        ok.has(x)
        || (x.length >= 2 && [...x].every(c => c === l))                    // "mmm", "sss"
        || (i === 0 && x[0] === l && x.length <= 2)
        || (LOOSE() && code.length >= 2 && koeln(x) === code)               // "am" ≈ "Emm", "is" ≈ "Ess"
        || (LOOSE() && x === EX[L].toLowerCase()));                         // "M wie Mond"
    });
  }
  function matchWord(alts, W) {
    const w = W.toLowerCase(), code = koeln(w);
    return alts.some(a => {
      const t = norm(a);
      if (O.strict === 'any' && t.length) return true;
      if (t.join('').includes(w)) return true;
      return t.some(x => x === w
        || (LOOSE() && koeln(x) === code && lev(x, w) <= 2)
        || (LOOSE() && w.length >= 3 && x[0] === w[0] && lev(x, w) <= 1)
        || (w.length >= 5 && lev(x, w) <= 2));
    });
  }

  /* ---------- Klänge ---------- */
  let ac = null;
  function tone(f, t0, dur, type = 'sine', vol = .18, f2) {
    const o = ac.createOscillator(), g = ac.createGain();
    o.type = type; o.frequency.setValueAtTime(f, ac.currentTime + t0);
    if (f2) o.frequency.exponentialRampToValueAtTime(f2, ac.currentTime + t0 + dur);
    g.gain.setValueAtTime(0, ac.currentTime + t0);
    g.gain.linearRampToValueAtTime(vol, ac.currentTime + t0 + .02);
    g.gain.exponentialRampToValueAtTime(.001, ac.currentTime + t0 + dur);
    o.connect(g).connect(ac.destination); o.start(ac.currentTime + t0); o.stop(ac.currentTime + t0 + dur + .05);
  }
  function sfx(k) {
    try {
      ac = ac || new (window.AudioContext || window.webkitAudioContext)();
      if (ac.state === 'suspended') ac.resume();
      if (k === 'ok') { tone(660, 0, .18); tone(880, .1, .18); tone(1320, .2, .35); }
      if (k === 'no') { tone(300, 0, .3, 'triangle', .15, 180); }
      if (k === 'tap') { tone(520, 0, .08, 'triangle', .1); }
      if (k === 'clang') {
        const b = ac.createBuffer(1, ac.sampleRate * .3, ac.sampleRate), d = b.getChannelData(0);
        for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / d.length, 3);
        const s = ac.createBufferSource(), f = ac.createBiquadFilter(), g = ac.createGain();
        s.buffer = b; f.type = 'bandpass'; f.frequency.value = 3200; g.gain.value = .5;
        s.connect(f).connect(g).connect(ac.destination); s.start();
        tone(1800, 0, .5, 'sine', .12); tone(2650, 0, .4, 'sine', .07);
      }
      if (k === 'fanfare') { [523, 659, 784, 1047].forEach((f, i) => tone(f, i * .14, i === 3 ? .7 : .2, 'square', .07)); }
    } catch { }
  }

  /* ---------- Bühne ---------- */
  let curScene = '';
  const MX = (o = {}) => ['maxi', 430, 615, 1, o, false, 'maxi'];
  const PETC = (o = {}) => S.pet === 'horse' ? [['horse', 200, 618, .7, o, false, 'pet']] : S.pet ? [['dragon', 260, 615, .95, o, false, 'pet']] : [];
  const KATO = (o = {}) => ['kato', 870, 622, 1, o, false, 'kato'];
  function setScene(name, cast) {
    const el = $('scene');
    el.innerHTML = A.scene(name, cast);
    if (name === curScene) el.firstElementChild.style.animation = 'none';
    curScene = name;
  }
  function anim(id, cls) {
    const g = $('a-' + id); if (!g) return;
    g.classList.remove(cls); void g.getBBox(); g.classList.add(cls);
    setTimeout(() => g.classList.remove(cls), 700);
  }
  function burst(xPct, yPct) {
    const b = document.createElement('div'); b.className = 'burst';
    b.style.left = xPct + '%'; b.style.top = yPct + '%';
    $('fx').appendChild(b); setTimeout(() => b.remove(), 700);
  }

  /* ---------- Kopfzeile ---------- */
  function hud() {
    $('nStars').textContent = S.stars;
  }
  function dots(n, i) {
    $('dots').innerHTML = n ? Array.from({ length: n }, (_, k) => `<i class="${k < i ? 'on' : k === i ? 'now' : ''}"></i>`).join('') : '';
  }
  function duelbar(show) {
    $('duelbar').hidden = !show;
    if (show) $('katoHp').style.width = (100 * S.kato / S.katoMax) + '%';
  }
  function flyLetter(txt, from) {
    const r = from.getBoundingClientRect(), t = $('book').getBoundingClientRect();
    const f = document.createElement('div'); f.className = 'fly'; f.textContent = txt;
    f.style.left = (r.left + r.width / 2 - 20) + 'px'; f.style.top = (r.top + r.height / 2 - 40) + 'px';
    document.body.appendChild(f);
    requestAnimationFrame(() => requestAnimationFrame(() => {
      f.style.transform = `translate(${t.left - r.left - r.width / 2 + 30}px,${t.top - r.top - r.height / 2 + 30}px) scale(.35)`;
      f.style.opacity = '.2';
    }));
    setTimeout(() => { f.remove(); const b = $('book'); b.classList.remove('pop'); void b.offsetWidth; b.classList.add('pop'); hud(); }, 950);
  }

  /* ---------- Panel-Helfer ---------- */
  let gen = 0;
  const setText = t => { $('text').textContent = t; };
  const task = $('task'), ctrl = $('ctrl');
  task.addEventListener('click', e => { if (task.inert) { e.stopPropagation(); e.preventDefault(); } }, true);
  function clear() { task.inert = false; task.className = ''; task.innerHTML = ''; ctrl.innerHTML = ''; $('panel').scrollTop = 0; }
  function button(label, cls = 'gold big', icon = A.icon.next) {
    return new Promise(res => {
      const b = document.createElement('button');
      b.className = 'btn ' + cls; b.innerHTML = `${label} ${icon}`;
      b.onclick = () => { sfx('tap'); res(); };
      ctrl.appendChild(b); b.focus({ preventScroll: true });
    });
  }
  function choose(list) {
    return new Promise(res => {
      task.innerHTML = `<div class="choices">${list.map((c, i) => `<button class="choice" data-i="${i}">${c.art}<span>${c.label}</span>${c.sub ? `<small>${c.sub}</small>` : ''}</button>`).join('')}</div>`;
      task.querySelectorAll('.choice').forEach(b => b.onclick = () => { sfx('tap'); res(list[+b.dataset.i]); });
    });
  }

  /* ---------- Aufgaben-Auswahl ---------- */
  const pool = () => (O.letters.length >= 4 ? O.letters : DEF.letters);
  function weight(L) { const s = ST[L]; return 1 + (s ? Math.min(3, s.bad * 1.5 / (s.ok + 1)) : 0); }
  function pickLetter() {
    const p = pool().filter(L => !S.last.includes(L));
    const ws = p.map(weight), sum = ws.reduce((a, b) => a + b, 0);
    let r = Math.random() * sum, L = p[0];
    for (let i = 0; i < p.length; i++) { r -= ws[i]; if (r <= 0) { L = p[i]; break; } }
    S.last = [L, ...S.last].slice(0, Math.min(3, pool().length - 2));
    return L;
  }
  function distractors(L, n) { return shuffle(pool().filter(x => x !== L)).slice(0, n); }
  function wordPool(shortOnly) {
    let w = WORDS.filter(x => (shortOnly || O.words === 'short') ? x.length <= 3 : true);
    const fit = w.filter(x => [...x].every(c => pool().includes(c)));
    return fit.length >= 4 ? fit : w;
  }
  function pickWord(shortOnly) {
    const p = wordPool(shortOnly).filter(w => !S.last.includes(w));
    const W = pick(p.length ? p : WORDS);
    S.last = [W, ...S.last].slice(0, 4);
    return W;
  }
  function stat(key, ok) { const s = ST[key] || (ST[key] = { ok: 0, bad: 0 }); ok ? s.ok++ : s.bad++; store('maxi-stats', ST); }

  /* ---------- Erfolg / Fehler ---------- */
  let onWrong = null;
  async function success(letters, el, praise) {
    sfx('ok');
    S.stars++;
    for (const c of letters) if (!S.freed.includes(c)) S.freed.push(c);
    flyLetter(letters, el);
    anim('pet', 'jump'); anim('maxi', 'jump');
    burst(50, 45);
    task.inert = true;   // gelöst: keine weiteren Tipps bis zur nächsten Aufgabe
    pendingPraise = praise || pick(PRAISE);
    setText(pendingPraise);
    await wait(1100);
  }
  async function wrong(el) {
    sfx('no');
    if (el) { el.classList.remove('wrong'); void el.offsetWidth; el.classList.add('wrong'); }
    if (onWrong) await onWrong();
  }

  /* gemeinsamer Sprech-Block: Mikrofon + Erwachsenen-Knöpfe */
  function speakBlock(check, onOk, onMiss, hint) {
    const mic = canListen();
    const wrap = document.createElement('div');
    wrap.className = 'speak';
    wrap.innerHTML = `
      <div class="speakRow">
        ${mic ? `<button class="mic" aria-label="Sprechen">${A.icon.mic}</button>` : ''}
        <button class="btn small" data-h>${A.icon.ear} Hilfe</button>
      </div>
      <div class="heard">${mic ? 'Drück auf das Mikrofon und sprich!' : ''}</div>
      <div class="adult">${mic ? 'Erwachsene:' : '<b>Laut sagen!</b> Hat es geklappt?'}
        <button class="btn ok ${mic ? 'small' : ''}" data-ok>${A.icon.check} Richtig gesagt</button>
        <button class="btn ghost ${mic ? 'small' : ''}" data-no>${A.icon.redo} Nochmal</button>
      </div>`;
    const heard = wrap.querySelector('.heard');
    const m = wrap.querySelector('.mic');
    wrap.querySelector('[data-h]').onclick = () => hint();
    wrap.querySelector('[data-ok]').onclick = () => { stopListen(); onOk(); };
    wrap.querySelector('[data-no]').onclick = () => { stopListen(); onMiss(); };
    if (m) m.onclick = () => {
      if (m.classList.contains('on')) { stopListen(); m.classList.remove('on'); return; }
      m.classList.add('on'); heard.textContent = 'Ich höre zu …';
      let got = false, said = '';
      const win = () => { if (got) return; got = true; stopListen(); m.classList.remove('on'); onOk(); };
      listen({
        // schon Zwischenergebnisse prüfen: oft steht dort der richtige Buchstabe
        partial: t => { if (got) return; heard.textContent = '„' + t.split(' | ')[0] + '“'; if (check(t.split(' | '))) win(); },
        final: alts => {
          if (got) return;
          if (check(alts)) return win();
          said = alts[0] || said; heard.textContent = '„' + said + '“ … sag es nochmal laut!';
        },
        end: () => {
          m.classList.remove('on');
          if (got || !lis) return;
          lis = null; got = true;
          if (said) { heard.textContent = 'Ich habe „' + said + '“ verstanden.'; onMiss(); }
          else heard.textContent = 'Ich habe nichts gehört. Drück nochmal und sprich ganz laut!';
        },
        fail: code => {
          m.classList.remove('on'); lis = null;
          heard.textContent = micOff ? 'Das Mikrofon geht hier nicht. Ein Erwachsener drückt unten.' : 'Ich habe nichts gehört. Nochmal!';
          if (micOff) m.remove();
        }
      });
    };
    return wrap;
  }

  /* ---------- Aufgabentypen ---------- */
  const T = {};

  // Buchstaben laut sagen
  T.say = (my) => new Promise(res => {
    const L = pickLetter(); let tries = 0;
    const prompt = 'Welcher Buchstabe ist das? Sag ihn laut!';
    setText(prompt); say(prompt);
    task.innerHTML = `<div class="shield">${L}</div>`; task.className = 'row';
    const sh = task.firstElementChild;
    const hint = () => { setText(`Das ist ein ${L}. ${L} wie ${EX[L]}. Sag mal: ${NAME[L]}!`); say(`Das ist ein ${NAME[L]}. ${NAME[L]} wie ${EX[L]}. Sag mal: ${NAME[L]}!`); };
    const blk = speakBlock(a => matchLetter(a, L), async () => {
      if (my !== gen) return;
      stat(L, tries === 0); await success(L, sh); res();
    }, async () => {
      tries++; await wrong(sh); if (my !== gen) return;
      if (tries >= 2) hint(); else { const t = pick(AGAIN); setText(t); say(t); }
    }, hint);
    task.appendChild(blk);
  });

  // Buchstaben finden (hören und tippen)
  T.find = (my, easy) => new Promise(res => {
    const L = pickLetter(); let tries = 0;
    const opts = shuffle([L, ...distractors(L, easy ? 1 : O.len >= 1 ? 3 : 2)]);
    const prompt = `Hör gut zu: Finde das ${NAME[L]}!`;
    setText(`Finde das ${L}!`); say(prompt);
    task.innerHTML = `<div class="opts">${opts.map(x => `<button class="stone" data-l="${x}" aria-label="${x}">${x}</button>`).join('')}</div>
      <button class="btn small" data-r>${A.icon.speaker} Nochmal hören</button>`;
    task.querySelector('[data-r]').onclick = () => say(prompt);
    task.querySelectorAll('.stone').forEach(b => b.onclick = async () => {
      if (my !== gen) return;
      const x = b.dataset.l;
      if (x === L) { b.classList.add('right'); stat(L, tries === 0); await success(L, b); res(); }
      else { tries++; await wrong(b); if (my !== gen) return; const t = `Das ist ein ${NAME[x]}. Wo ist das ${NAME[L]}?`; setText(`Das ist ein ${x}. Wo ist das ${L}?`); say(t); }
    });
  });

  // Anfangsbuchstabe eines Bildes
  T.first = (my) => new Promise(res => {
    let cand = WORDS.filter(w => pool().includes(w[0]) && !S.last.includes(w));
    if (cand.length < 2) cand = WORDS;
    const W = pick(cand); S.last = [W, ...S.last].slice(0, 4);
    const L = W[0]; let tries = 0;
    const opts = shuffle([L, ...distractors(L, 2)]);
    const prompt = `Schau mal: ${ART_DE[W]} ${cap(W)}. Mit welchem Buchstaben fängt ${cap(W)} an?`;
    setText(prompt); say(prompt);
    task.innerHTML = `<div class="pic big">${A.word(W)}</div><div class="opts">${opts.map(x => `<button class="stone" data-l="${x}">${x}</button>`).join('')}</div>
      <button class="btn small" data-r>${A.icon.speaker} Nochmal hören</button>`;
    task.querySelector('[data-r]').onclick = () => say(`Hör mal genau hin: ${cap(W)}. Was hörst du am Anfang?`);
    task.querySelectorAll('.stone').forEach(b => b.onclick = async () => {
      if (my !== gen) return;
      if (b.dataset.l === L) { b.classList.add('right'); stat(L, tries === 0); await success(L, b); res(); }
      else { tries++; await wrong(b); if (my !== gen) return; const t = tries >= 2 ? `Das Wort ${cap(W)} fängt mit ${NAME[L]} an. ${NAME[L]} wie ${cap(W)}!` : `Hör nochmal genau hin: ${cap(W)}.`; setText(t); say(t); }
    });
  });

  const wordTiles = W => `<div class="word">${[...W].map(c => `<button data-c="${c}" aria-label="${c}">${c}</button>`).join('')}</div>`;
  function bindTiles(W) {
    task.querySelectorAll('.word button').forEach(b => b.onclick = () => {
      task.querySelectorAll('.word button').forEach(x => x.classList.remove('lit'));
      b.classList.add('lit'); say(`Das ist ein ${NAME[b.dataset.c]}.`, false);
    });
  }
  async function spell(W, my) {
    const bs = [...task.querySelectorAll('.word button')];
    const step = 850 / O.rate;
    const p = say('Die Buchstaben heißen ' + [...W].map(c => NAME[c]).join(', ') + '.', false);
    await wait(1500 / O.rate);
    for (let i = 0; i < bs.length; i++) {
      if (my !== gen) return;
      bs.forEach(x => x.classList.remove('lit')); bs[i].classList.add('lit');
      await wait(step);
    }
    await p;
    bs.forEach(x => x.classList.remove('lit'));
  }

  // Wort lesen und passendes Bild wählen
  T.read = (my, shortOnly) => new Promise(res => {
    const W = pickWord(shortOnly); let tries = 0;
    const others = shuffle(WORDS.filter(x => x !== W && x[0] !== W[0])).slice(0, 2);
    const opts = shuffle([W, ...others]);
    const prompt = 'Lies das Wort! Welches Bild passt dazu?';
    setText(prompt); say(prompt);
    task.innerHTML = `${wordTiles(W)}<div class="opts">${opts.map(x => `<button class="pic" data-w="${x}" aria-label="Bild">${A.word(x)}</button>`).join('')}</div>
      <button class="btn small" data-h>${A.icon.ear} Hilfe: Buchstaben vorlesen</button>`;
    bindTiles(W);
    task.querySelector('[data-h]').onclick = () => spell(W, my);
    task.querySelectorAll('.pic').forEach(b => b.onclick = async () => {
      if (my !== gen) return;
      const x = b.dataset.w;
      if (x === W) { b.classList.add('right'); stat('w:' + W, tries === 0); await success(W, task.querySelector('.word'), `Richtig, da steht ${cap(W)}! ${pick(PRAISE).replace(/^Richtig! |^Das ist richtig! /, '')}`); res(); }
      else {
        tries++; await wrong(b); if (my !== gen) return;
        const t = tries >= 2 ? `Das ist ${ART_DE[x]} ${cap(x)}. Hier steht ${cap(W)}. Wo ist ${ART_DE[W]} ${cap(W)}?` : `Das ist ${ART_DE[x]} ${cap(x)}. Lies nochmal genau!`;
        setText(t); say(t);
      }
    });
  });

  // Wort laut vorlesen
  T.sayword = (my, shortOnly) => new Promise(res => {
    const W = pickWord(shortOnly); let tries = 0;
    const prompt = 'Lies das Wort laut vor!';
    setText(prompt); say(prompt);
    task.innerHTML = wordTiles(W); task.className = 'row';
    bindTiles(W);
    const hint = async () => { await spell(W, my); if (my !== gen) return; if (tries >= 2) { setText(`Das heißt ${cap(W)}. Sag mal: ${cap(W)}!`); say(`Zusammen heißt das: ${cap(W)}. Sag mal: ${cap(W)}!`); } else say('Und jetzt sag das ganze Wort zusammen!'); };
    const blk = speakBlock(a => matchWord(a, W), async () => {
      if (my !== gen) return;
      stat('w:' + W, tries === 0);
      const p = document.createElement('div'); p.className = 'pic big'; p.innerHTML = A.word(W);
      task.querySelector('.word').after(p);
      await success(W, task.querySelector('.word')); res();
    }, async () => { tries++; await wrong(task.querySelector('.word')); if (my !== gen) return; if (tries >= 2) hint(); else { const t = pick(AGAIN); setText(t); say(t); } }, hint);
    task.appendChild(blk);
  });

  /* ---------- Geschichte ---------- */
  const petName = () => PET[S.pet] || 'dein Freund';
  const N = {
    intro1: { scene: 'castle', cast: () => [MX()], say: 'Das ist Ritter Maxi. Maxi wohnt in einer schönen Burg im Buchstabenland. Hier lesen alle jeden Abend Geschichten.', next: 'intro2' },
    intro2: { scene: 'night', cast: () => [MX(), ['kato', 1010, 560, .5, {}, false, 'kato']], say: 'Doch heute Nacht ist etwas Schlimmes passiert! Der böse Ritter Kato hat sich in die Burg geschlichen und alle Buchstaben gestohlen.', next: 'intro3' },
    intro3: { scene: 'castle', cast: () => [MX(), ['book', 790, 610, 1.5, {}, false, 'book']], say: 'Jetzt sind alle Bücher leer! Niemand kann mehr Geschichten lesen. Maxi, du musst die Buchstaben befreien und Ritter Kato besiegen!', next: 'pet' },
    pet: {
      scene: 'meadow', cast: () => [MX(), ['dragon', 740, 615, .95, {}, false, 'd'], ['horse', 1010, 618, .7, {}, true, 'h']],
      say: 'Für so ein großes Abenteuer brauchst du einen Freund. Wen nimmst du mit? Den kleinen Drachen Funki oder das schnelle Pferd Blitz?',
      choices: () => [
        { label: 'Drache Funki', art: A.figure('dragon', {}, '-110 -180 220 195'), set: { pet: 'dragon' }, next: 'petok' },
        { label: 'Pferd Blitz', art: A.figure('horse', {}, '-120 -240 300 255'), set: { pet: 'horse' }, next: 'petok' }]
    },
    petok: { scene: 'meadow', cast: () => [MX({ pose: 'cheer' }), ...PETC({ pose: 'cheer' })], say: () => S.pet === 'dragon' ? 'Der kleine Funki freut sich so sehr, dass er ein Feuerwölkchen pustet. Jetzt geht es los!' : 'Das Pferd Blitz wiehert fröhlich und stampft mit dem Huf. Jetzt geht es los!', next: 'train' },
    train: { scene: 'yard', cast: () => [MX(), ...PETC()], say: () => `Zuerst wird geübt! Auf dem Übungsplatz haben sich ein paar Buchstaben versteckt. ${petName()} hilft dir. Befreie sie!`, tasks: ['say', 'find', 'say', 'find'], base: 4, next: 'trainok' },
    trainok: { scene: 'yard', cast: () => [MX({ pose: 'cheer' }), ...PETC({ pose: 'cheer' })], say: 'Das war super! Du bist bereit. Auf zur Burg von Ritter Kato!', next: 'cross' },
    cross: {
      scene: 'cross', cast: () => [MX(), ...PETC()], say: 'Schau mal, der Weg teilt sich. Gehst du durch den dunklen Zauberwald zur klugen Eule? Oder über die Brücke am Fluss, wo der Troll wohnt?',
      choices: () => [
        { label: 'Zauberwald', sub: 'zur Eule', art: A.figure('owl', {}, '-90 -170 180 190'), set: { path: 'forest' }, next: 'forest' },
        { label: 'Brücke', sub: 'zum Troll', art: A.figure('troll', {}, '-140 -280 380 300'), set: { path: 'river' }, next: 'river' }]
    },
    forest: { scene: 'forest', cast: () => [MX(), ...PETC(), ['owl', 760, 330, .9, {}, false, 'owl']], say: 'Im Zauberwald sitzt die kluge Eule Ottilie auf einem Ast. Huhu! sagt sie. Ich habe ein paar Buchstaben gefunden. Löse meine Rätsel, dann lasse ich sie frei!', tasks: ['first', 'find', 'say', 'first'], base: 4, next: 'forestok' },
    forestok: { scene: 'forest', cast: () => [MX({ pose: 'cheer' }), ...PETC({ pose: 'cheer' }), ['owl', 760, 330, .9, {}, false, 'owl']], say: 'Die Eule ruft: Huhu! Das war sehr klug, Ritter Maxi! Sie zeigt dir den Weg aus dem Wald.', next: 'kitten' },
    river: { scene: 'river', cast: () => [MX(), ...PETC(), ['troll', 940, 640, .85, {}, false, 'troll']], say: 'An der Brücke steht der Troll Brummbart. Brumm! Nur wer meine Buchstaben kennt, darf über meine Brücke!', tasks: ['say', 'first', 'find', 'say'], base: 4, next: 'riverok' },
    riverok: { scene: 'river', cast: () => [MX({ pose: 'cheer' }), ...PETC({ pose: 'cheer' }), ['troll', 940, 640, .85, {}, false, 'troll']], say: 'Der Troll brummt: Das hast du toll gemacht. Du darfst über die Brücke. Der Troll winkt dir sogar zum Abschied.', next: 'kitten' },
    kitten: {
      scene: 'tree', cast: () => [MX(), ...PETC(), ['kitten', 790, 318, .8, {}, false, 'kitten']], say: 'Hörst du das? Miau, miau! Ein kleines Kätzchen sitzt oben im Baum und kommt nicht mehr herunter. Hilfst du dem Kätzchen? Oder läufst du schnell weiter zu Ritter Kato?',
      choices: () => [
        { label: 'Kätzchen helfen', art: A.figure('kitten', {}, '-70 -125 140 140'), set: { helped: true }, next: 'help' },
        { label: 'Schnell weiter', art: A.figure('maxi', { pose: 'attack' }, '-120 -320 240 330'), set: { helped: false }, next: 'ravens' }]
    },
    help: { scene: 'tree', cast: () => [MX(), ...PETC(), ['kitten', 790, 318, .8, {}, false, 'kitten']], say: 'Wie lieb von dir! Lies die Wörter. Jedes Wort wird eine Sprosse für die Leiter.', tasks: ['read', 'read', 'sayword'], base: 3, short: true, next: 'helpok' },
    helpok: { scene: 'tree', cast: () => [MX({ pose: 'cheer' }), ...PETC(), ['kitten', 580, 616, .8, {}, false, 'kitten']], set: { shield: true }, say: 'Das Kätzchen ist gerettet! Zum Dank schenkt es dir einen glitzernden Zauberschild. Der hilft dir später gegen Ritter Kato.', next: 'gate' },
    ravens: { scene: 'ravens', cast: () => [MX(), ...PETC(), ['raven', 760, 180, .9, {}, false, 'r1'], ['raven', 960, 250, .8, {}, true, 'r2'], ['raven', 640, 290, .7, {}, false, 'r3']], say: 'Du läufst schnell weiter. Doch da! Ritter Katos Raben flattern herbei. Sie haben Buchstaben im Schnabel. Hol sie dir zurück!', tasks: ['find', 'say', 'find'], base: 3, next: 'ravensok' },
    ravensok: { scene: 'ravens', cast: () => [MX({ pose: 'cheer' }), ...PETC({ pose: 'cheer' })], say: 'Die Raben krächzen laut und fliegen davon. Weiter geht’s zur finsteren Burg!', next: 'gate' },
    gate: { scene: 'tower', cast: () => [MX(), ...PETC()], say: 'Da ist die finstere Burg von Ritter Kato! Das Tor ist mit Wort-Schlössern verschlossen. Lies die Wörter, dann springt es auf!', tasks: ['read', 'sayword', 'read', 'read'], base: 4, next: 'gateok' },
    gateok: { scene: 'tower', cast: () => [MX({ pose: 'cheer' }), ...PETC()], say: 'Das Tor knarrt laut und springt auf! Drinnen wartet Ritter Kato schon auf dich …', next: 'duelIntro' },
    duelIntro: { scene: 'arena', cast: () => [MX(), ...PETC(), KATO()], say: 'Ritter Kato ruft: Haha! So ein kleiner Ritter will mich besiegen? Niemals! Die Buchstaben gehören mir! Maxi, jetzt kommt der große Kampf. Jede richtige Antwort ist ein Treffer!', next: 'duel' },
    duel: { type: 'duel' },
    duelWin: { scene: 'arena', cast: () => [MX({ pose: 'cheer' }), ...PETC({ pose: 'cheer' }), KATO({ mood: 'hurt' })], say: 'Mit einem lauten Klong plumpst Ritter Kato auf den Boden. Er schnieft: Ich wollte doch nur auch lesen können. Aber keiner hat es mir beigebracht. Darum habe ich die Buchstaben genommen.', next: 'verdict' },
    verdict: {
      scene: 'arena', cast: () => [MX(), ...PETC(), KATO({ mood: 'sad' })], say: 'Was machst du jetzt mit Ritter Kato? Muss er zur Strafe den ganzen Burghof fegen? Oder bringst du ihm das Lesen bei?',
      choices: () => [
        { label: 'Burghof fegen', art: A.figure('kato', { mood: 'sad', item: 'broom' }, '-165 -380 270 390'), set: { ending: 'broom' }, next: 'endBroom' },
        { label: 'Lesen beibringen', art: A.figure('kato', { mood: 'nice', item: 'book' }, '-125 -380 245 390'), set: { ending: 'friend' }, next: 'endFriend' }]
    },
    endFriend: { scene: 'arena', cast: () => [MX(), ...PETC(), KATO({ mood: 'nice', item: 'book' })], say: 'Du setzt dich neben Kato und zeigst ihm die Buchstaben. Hilf Kato, sein allererstes Wort zu lesen!', tasks: ['read'], base: 1, fixed: true, short: true, next: 'endFriend2' },
    endFriend2: { scene: 'feast', cast: () => [MX({ pose: 'cheer' }), ...PETC({ pose: 'cheer' }), KATO({ mood: 'nice', item: 'party' })], say: 'Ritter Kato strahlt: Ich kann lesen! Danke, Maxi! Er gibt alle Buchstaben zurück, und sie fliegen in die Bücher. Am Abend feiern alle ein großes Fest. Und Ritter Kato ist jetzt dein Freund.', next: 'cert' },
    endBroom: { scene: 'feast', cast: () => [MX({ pose: 'cheer' }), ...PETC({ pose: 'cheer' }), KATO({ mood: 'nice', item: 'broom' })], say: 'Ritter Kato sagt: Entschuldigung! Dann fegt er den ganzen Burghof blitzblank. Alle Buchstaben fliegen zurück in die Bücher, und am Abend gibt es ein großes Fest. Morgen will Kato auch lesen lernen.', next: 'cert' },
    cert: { type: 'cert' }
  };

  /* ---------- Ablauf ---------- */
  function go(id) { S.ti = 0; run(id); }

  async function run(id) {
    const my = ++gen;
    stopSpeech(); stopListen(); onWrong = null;
    S.node = id; save();
    const n = N[id];
    if (n.type === 'duel') return duel(my);
    if (n.type === 'cert') return cert();
    duelbar(false); dots(0); clear(); hud();
    if (n.set) Object.assign(S, n.set);
    setScene(n.scene, n.cast());
    const text = typeof n.say === 'function' ? n.say() : n.say;
    setText(text); say(text);
    if (n.tasks) {
      const count = n.fixed ? n.base : Math.max(2, Math.round(n.base * O.len));
      if (S.ti === 0) { await button('Los!'); if (my !== gen) return; }
      for (; S.ti < count; S.ti++) {
        save(); dots(count, S.ti); clear();
        await T[n.tasks[S.ti % n.tasks.length]](my, n.short);
        if (my !== gen) return;
      }
      dots(count, count); save();
      go(n.next);
    } else if (n.choices) {
      const c = await choose(n.choices());
      if (my !== gen) return;
      Object.assign(S, c.set); go(c.next);
    } else {
      await button('Weiter');
      if (my !== gen) return;
      go(n.next);
    }
  }

  async function duel(my) {
    const cast = (k = {}, m = {}) => [MX(m), ...PETC(), KATO(k)];
    setScene('arena', cast()); dots(0); clear();
    if (S.kato == null) {
      S.katoMax = Math.max(4, Math.round(6 * O.len)); S.kato = S.katoMax; save();
      duelbar(true);
      if (S.shield) {
        setText('Dein Zauberschild vom Kätzchen leuchtet hell! Kato ist geblendet. Autsch!');
        await wait(300); S.kato--; anim('kato', 'hit'); sfx('clang'); burst(72, 45); duelbar(true); save();
        await say($('text').textContent); if (my !== gen) return;
      }
    }
    duelbar(true);
    let swordN = 0, magicN = 0;
    onWrong = async () => { anim('kato', 'jump'); const t = pick(KATO_HAHA); setText('Kato: ' + t); await say('Ritter Kato lacht: ' + t); };
    while (S.kato > 0) {
      if (my !== gen) return;
      if (!S.fog && S.kato <= S.katoMax / 2) {
        clear(); onWrong = null;
        const t = `Achtung! Ritter Kato zaubert einen dicken grauen Nebel. Du kannst kaum noch etwas sehen! Rufst du ${petName()} zu Hilfe? Oder kämpfst du ganz allein weiter?`;
        setText(t); say(t);
        const c = await choose([
          { label: `${petName()} rufen`, sub: 'nächster Treffer doppelt', art: A.figure(S.pet || 'dragon', { pose: 'cheer' }, S.pet === 'horse' ? '-120 -240 300 255' : '-110 -180 230 195'), v: 'pet' },
          { label: 'Allein weiter', sub: '3 Mut-Sterne', art: A.figure('maxi', { pose: 'cheer' }, '-120 -320 240 330'), v: 'alone' }]);
        if (my !== gen) return;
        S.fog = c.v; clear();
        if (c.v === 'pet') { S.boost = 1; anim('pet', 'jump'); const s = S.pet === 'horse' ? 'Das Pferd Blitz galoppiert im Kreis und wirbelt den Nebel weg!' : 'Der kleine Funki pustet ganz fest, und der Nebel ist weg!'; setText(s); await say(s); }
        else { S.stars += 3; hud(); $('book').classList.add('pop'); sfx('fanfare'); const s = 'Du bist so mutig! Du bekommst drei Mut-Sterne. Der Nebel verzieht sich.'; setText(s); await say(s); }
        if (my !== gen) return;
        onWrong = async () => { anim('kato', 'jump'); const t = pick(KATO_HAHA); setText('Kato: ' + t); await say('Ritter Kato lacht: ' + t); };
      }
      clear();
      const t = 'Wähle deine Waffe! Das Schwert ist ein Buchstabe. Der Wortzauber ist ein ganzes Wort und trifft doppelt!';
      setText('Wähle deine Waffe!'); say(t);
      const w = await choose([
        { label: 'Schwert', sub: 'Buchstabe – 1 Treffer', art: A.icon.sword, v: 'sword' },
        { label: 'Wortzauber', sub: 'Wort lesen – 2 Treffer', art: A.icon.magic, v: 'magic' }]);
      if (my !== gen) return;
      clear();
      const kind = w.v === 'sword' ? ['say', 'find'][swordN++ % 2] : ['read', 'sayword'][magicN++ % 2];
      await T[kind](my, false);
      if (my !== gen) return;
      let dmg = (w.v === 'magic' ? 2 : 1) + (S.boost ? 1 : 0); S.boost = 0;
      S.kato = Math.max(0, S.kato - dmg); save();
      clear();
      anim('maxi', 'lunge'); await wait(220); anim('kato', 'hit'); sfx('clang'); burst(72, 42); duelbar(true);
      const o = S.kato > 0 ? 'Kato: ' + pick(KATO_OUCH) : 'Kato: Oh weh, oh weh …';
      setText(o); await say(o.replace('Kato:', 'Ritter Kato ruft:'));
      if (my !== gen) return;
    }
    onWrong = null;
    sfx('fanfare');
    go('duelWin');
  }

  function cert() {
    gen++; stopListen(); sfx('fanfare');
    duelbar(false); dots(0);
    const min = Math.max(1, Math.round((Date.now() - S.t0) / 60000));
    const lines = [
      S.path === 'forest' ? 'Du hast die Rätsel der klugen Eule gelöst.' : 'Du bist über die Brücke vom Troll gekommen.',
      S.helped ? 'Du hast das Kätzchen gerettet.' : 'Du hast die Raben verjagt.',
      S.fog === 'pet' ? `Mit ${petName()} hast du den Nebel vertrieben.` : 'Du hast ganz allein mutig weitergekämpft.',
      S.ending === 'friend' ? 'Ritter Kato ist jetzt dein Freund.' : 'Ritter Kato hat den Burghof gefegt.'
    ];
    $('cert').innerHTML = `<div class="sheetCard">
      <h2>Urkunde</h2>
      <div class="certArt">${A.scene('feast', [MX({ pose: 'cheer' }), ...PETC({ pose: 'cheer' })])}</div>
      <p><b>Ritter Maxi</b> hat Ritter Kato besiegt und <b>${S.stars} Sterne</b> gesammelt!</p>
      <div class="medal">${A.icon.star.repeat(Math.min(5, Math.max(3, Math.round(S.stars / 6))))}</div>
      <p>Diese Buchstaben hast du befreit:</p>
      <div class="certLetters">${[...new Set(S.freed.join('').split(''))].sort().map(c => `<span>${c}</span>`).join('')}</div>
      <ul class="certList">${lines.map(l => `<li>${l}</li>`).join('')}</ul>
      <p class="hint">Spielzeit: etwa ${min} ${min === 1 ? 'Minute' : 'Minuten'}</p>
      <div class="row"><button class="btn gold big" id="bAgain">Nochmal spielen</button><button class="btn" id="bToStart">Zur Burg</button></div>
    </div>`;
    $('cert').hidden = false;
    const t = `Das hast du toll gemacht, Ritter Maxi! Du hast ${S.stars} Sterne gesammelt und das ganze Buchstabenland gerettet. Du bist ein echter Lese-Ritter. Hurra!`;
    say(t);
    S.node = 'done'; save();
    $('bAgain').onclick = () => { $('cert').hidden = true; newGame(); };
    $('bToStart').onclick = () => { $('cert').hidden = true; showStart(); };
  }

  /* ---------- Start, Eltern ---------- */
  function hasSave() { try { const s = JSON.parse(localStorage.getItem('maxi-save')); return s && s.node && s.node !== 'done' && s.node !== 'intro1' && !!N[s.node]; } catch { return false; } }
  function showStart() {
    gen++; stopSpeech(); stopListen();
    $('startArt').innerHTML = A.scene('castle', [['maxi', 400, 615, 1.05, { pose: 'attack' }, false, 'm'], ['kato', 860, 622, 1.05, {}, false, 'k']]);
    $('bResume').hidden = !hasSave();
    $('start').hidden = false;
  }
  function newGame() { S = fresh(); curScene = ''; $('start').hidden = true; hud(); go('intro1'); }
  function resume() {
    try { S = Object.assign(fresh(), JSON.parse(localStorage.getItem('maxi-save'))); } catch { S = fresh(); }
    $('start').hidden = true; curScene = ''; hud(); run(S.node);
  }

  function renderParents() {
    $('oMic').checked = O.mic; $('oVoice').checked = O.voice; $('oStrict').value = O.strict;
    loadVoices();
    $('oEngine').value = O.engine;
    $('eRow').hidden = !tts;
    $('vInfo').textContent = engine === 'claude' ? 'Es liest immer dieselbe Claude-Stimme vor.'
      : deV ? `Es liest immer dieselbe Stimme des Geräts vor: ${deV.name}.`
        : voices.length ? '' : 'Auf diesem Gerät wurde keine deutsche Stimme gefunden. Bitte in Chrome, Edge oder Safari öffnen oder in den Systemeinstellungen eine deutsche Sprachausgabe installieren.';
    $('vRow').hidden = engine === 'claude' || voices.length < 2;
    $('oVname').innerHTML = voices.map(v => `<option>${v.name.replace(/[<>&"]/g, '')}</option>`).join('');
    if (deV) $('oVname').value = deV.name.replace(/[<>&"]/g, '');
    $('oRate').value = String(O.rate); $('oLen').value = String(O.len); $('oWords').value = O.words;
    $('letterGrid').innerHTML = ALL.map(L => `<button class="${O.letters.includes(L) ? 'on' : ''}" data-l="${L}" aria-pressed="${O.letters.includes(L)}">${L}</button>`).join('');
    $('letterGrid').querySelectorAll('button').forEach(b => b.onclick = () => {
      const L = b.dataset.l;
      if (O.letters.includes(L)) { if (O.letters.length > 4) O.letters = O.letters.filter(x => x !== L); }
      else O.letters = [...O.letters, L].sort();
      store('maxi-opts', O); renderParents();
    });
    const keys = Object.keys(ST).sort();
    $('stats').innerHTML = keys.length ? keys.map(k => { const s = ST[k]; const name = k.startsWith('w:') ? k.slice(2) : k; return `<span class="${s.bad > s.ok ? 'weak' : ''}">${name}: ${s.ok} richtig, ${s.bad} geübt</span>`; }).join('') : '<span>Noch keine Runde gespielt.</span>';
  }
  $('oMic').onchange = e => { O.mic = e.target.checked; micOff = false; store('maxi-opts', O); };
  $('oStrict').onchange = e => { O.strict = e.target.value; store('maxi-opts', O); };
  $('oEngine').onchange = e => { O.engine = e.target.value; engine = null; store('maxi-opts', O); chooseEngine().then(() => { renderParents(); say('Hallo Maxi! So klinge ich.', false); }); };
  $('oVname').onchange = e => { O.vname = e.target.value; deV = voices.find(v => v.name.replace(/[<>&"]/g, '') === O.vname) || deV; store('maxi-opts', O); say('Hallo Maxi! So klinge ich.', false); renderParents(); };
  $('oVoice').onchange = e => { O.voice = e.target.checked; if (!O.voice) stopSpeech(); store('maxi-opts', O); };
  $('oRate').onchange = e => { O.rate = +e.target.value; store('maxi-opts', O); };
  $('oLen').onchange = e => { O.len = +e.target.value; store('maxi-opts', O); };
  $('oWords').onchange = e => { O.words = e.target.value; store('maxi-opts', O); };
  $('bReset').onclick = () => { ST = {}; store('maxi-stats', ST); renderParents(); };
  $('bClose').onclick = () => { $('parents').hidden = true; };
  $('bParents').onclick = $('bGear').onclick = () => { renderParents(); $('parents').hidden = false; };
  $('bStart').onclick = () => { unlockSpeech(); sfx('tap'); newGame(); };
  $('bResume').onclick = () => { unlockSpeech(); sfx('tap'); resume(); };
  // Knopf zu Teil 2: auf der Webseite der Ordner teil2/, in Claude das eigene Artefakt
  if (window.claude) { $('bPart2').href = 'https://claude.ai/artifact/Wcqa35fL2HbcT9cHRou2ZA'; $('bPart2').target = '_blank'; $('bPart2').rel = 'noopener'; }
  $('bPart2').insertAdjacentHTML('afterbegin', A.icon.magic + ' ');
  $('bPart2').onclick = () => { sfx('tap'); stopSpeech(); };
  if (window.claude) { $('bPart3').href = 'https://claude.ai/artifact/Lr4u7YzF1ifq3kowLh4M1q'; $('bPart3').target = '_blank'; $('bPart3').rel = 'noopener'; }
  $('bPart3').insertAdjacentHTML('afterbegin', A.icon.magic + ' ');
  $('bPart3').onclick = () => { sfx('tap'); stopSpeech(); };
  if (window.claude) { $('bPart4').href = 'https://claude.ai/artifact/CNw388opxTHnX7QHYHk5DU'; $('bPart4').target = '_blank'; $('bPart4').rel = 'noopener'; }
  $('bPart4').insertAdjacentHTML('afterbegin', A.icon.magic + ' ');
  $('bPart4').onclick = () => { sfx('tap'); stopSpeech(); };
  $('bHome').onclick = () => showStart();
  $('bSay').onclick = () => { if (lastSay) say(lastSay); };

  /* Symbole einsetzen */
  $('bHome').innerHTML = A.icon.home; $('bSay').innerHTML = A.icon.speaker; $('bGear').innerHTML = A.icon.gear;
  document.querySelector('#book .ico').innerHTML = A.icon.star;
  document.body.insertAdjacentHTML('afterbegin', A.defs);

  window.maxiDebug = { go: (id, set = {}) => { $('start').hidden = true; Object.assign(S, { pet: 'dragon' }, set); go(id); } };

  /* Zustand bei neuer Version behalten */
  window.claude?.hot?.snapshot?.(() => ({ S, open: $('start').hidden }));
  const boot = d => {
    if (d && d.S && d.open && d.S.node && d.S.node !== 'done') { S = Object.assign(fresh(), d.S); $('start').hidden = true; hud(); run(S.node); }
    else showStart();
  };
  window.claude?.hot?.ready ? window.claude.hot.ready(boot) : boot(window.claude?.hot?.data ?? {});
}
