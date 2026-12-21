/* Ritter Maxi – Kern: Daten, Speicher, Stimme, Mikrofon, Klänge, gemeinsame Bausteine.
   Alle Dateien teilen sich das Objekt window.G. */
window.G = {};
{
  const G = window.G;
  const $ = G.$ = id => document.getElementById(id);
  const A = window.ART;

  /* ---------- Daten ---------- */
  const ALL = G.ALL = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');
  const NAME = G.NAME = { A: 'A', B: 'Be', C: 'Ze', D: 'De', E: 'E', F: 'Eff', G: 'Ge', H: 'Ha', I: 'I', J: 'Jott', K: 'Ka', L: 'Ell', M: 'Emm', N: 'Enn', O: 'O', P: 'Pe', Q: 'Ku', R: 'Err', S: 'Ess', T: 'Te', U: 'U', V: 'Fau', W: 'We', X: 'Ix', Y: 'Üpsilon', Z: 'Zett' };
  const EX = G.EX = { A: 'Affe', B: 'Ball', C: 'Clown', D: 'Dino', E: 'Esel', F: 'Fisch', G: 'Gans', H: 'Hase', I: 'Igel', J: 'Jojo', K: 'Katze', L: 'Löwe', M: 'Mond', N: 'Nase', O: 'Oma', P: 'Pferd', Q: 'Qualle', R: 'Rose', S: 'Sonne', T: 'Tiger', U: 'Uhu', V: 'Vogel', W: 'Wal', X: 'Xylofon', Y: 'Yak', Z: 'Zebra' };
  // Was die Spracherkennung bei Kindern oft statt des Buchstabens schreibt
  const VAR = G.VAR = {
    A: 'a ah aa ha haa aah ach', B: 'b be bee beh bä bay', C: 'c ce ze zeh tse tseh', D: 'd de dee deh the tee', E: 'e eh ee äh ehe hey',
    F: 'f ef eff elf öff', G: 'g ge geh gee gay', H: 'h ha haa hah hach haha', I: 'i ih ie y hi hii', J: 'j jot jott yacht yot jod',
    K: 'k ka kah kaa car ca', L: 'l el ell elle hell äl', M: 'm em emm äm mm am emma ehm', N: 'n en enn nn in ehn änn', O: 'o oh oo ohh',
    P: 'p pe peh pee pä', Q: 'q ku kuh', R: 'r er err ehr ähr air ärr', S: 's es ess ss is äs', T: 't te teh tee tä', U: 'u uh uu huh',
    V: 'v vau fau fao', W: 'w we weh wee wä', X: 'x ix ics', Y: 'y ypsilon üpsilon', Z: 'z zet zett set tset'
  };
  // ähnlich aussehende/klingende Buchstaben für schwere Stufe
  G.SIM = { M: 'NW', N: 'MH', B: 'DPR', D: 'BPO', E: 'FB', F: 'EP', P: 'RB', R: 'PB', O: 'QCU', U: 'OV', I: 'LTJ', L: 'IT', T: 'LI', H: 'NK', A: 'HV', S: 'ZC', K: 'HX', G: 'CO', W: 'MV', Z: 'SN' };
  // Wörter mit Bild: Artikel
  const ART_DE = G.ART_DE = {
    BALL: 'der', HAUS: 'das', MAUS: 'die', MOND: 'der', BAUM: 'der', HUT: 'der', EI: 'das', EIS: 'das', AUTO: 'das', HASE: 'der', ROSE: 'die', SONNE: 'die',
    NASE: 'die', HUND: 'der', BUS: 'der', OMA: 'die', OPA: 'der', HEXE: 'die', ECHSE: 'die', HOSE: 'die', FISCH: 'der', TISCH: 'der', TOPF: 'der', KOPF: 'der',
    TONNE: 'die', MUND: 'der', DRACHE: 'der', KATZE: 'die', APFEL: 'der', KRONE: 'die', BLUME: 'die', RAKETE: 'die', BANANE: 'die', TOMATE: 'die', FROSCH: 'der', SCHWERT: 'das',
    WAL: 'der', HAI: 'der', OHR: 'das', ARM: 'der', ZUG: 'der', BOOT: 'das', HELM: 'der', KRAKE: 'die', PIZZA: 'die', ANKER: 'der', ANGEL: 'die', PINSEL: 'der',
    SEGEL: 'das', DELFIN: 'der', KAISER: 'der', WIKINGER: 'der', KREBS: 'der', PFERD: 'das', HUHN: 'das', KAMEL: 'das', MUSCHEL: 'die',
    KEKS: 'der', NUSS: 'die', GEIST: 'der', KERZE: 'die', GLOCKE: 'die', MUETZE: 'die', PAKET: 'das', ENGEL: 'der', STERN: 'der', SOCKE: 'die', SACK: 'der',
    RENTIER: 'das', SCHLITTEN: 'der', GESCHENK: 'das', LATERNE: 'die', TANNE: 'die', KAMIN: 'der', PUNSCH: 'der'
  };
  // Lese-Wörter nach Stufe (ohne „sch“, das ist für den Anfang zu schwer)
  // Maxi lernt gerade erst lesen: nur kurze Wörter, höchstens vier Buchstaben
  // Teil 4: Stufe 1 drei Buchstaben, Stufe 2 vier bis fünf, Stufe 3 sechs bis acht – mit Weihnachtswörtern
  G.READ = {
    1: ['EIS', 'HUT', 'BUS', 'OMA', 'OPA', 'ARM', 'OHR', 'ZUG', 'HAI', 'WAL'],
    2: ['KEKS', 'NUSS', 'SACK', 'BAUM', 'MOND', 'STERN', 'KERZE', 'GEIST', 'ENGEL', 'PAKET', 'SOCKE', 'TANNE', 'KAMIN', 'KRONE', 'HAUS'],
    3: ['GLOCKE', 'RENTIER', 'LATERNE', 'GESCHENK', 'DRACHE', 'RAKETE', 'TOMATE']
  };
  G.RHYME = [['HEXE', 'ECHSE'], ['ROSE', 'HOSE'], ['FISCH', 'TISCH'], ['TOPF', 'KOPF'], ['SONNE', 'TONNE'], ['HUND', 'MUND'], ['MAUS', 'HAUS'], ['HASE', 'NASE']];
  G.ZW = ['null', 'eins', 'zwei', 'drei', 'vier', 'fünf', 'sechs', 'sieben', 'acht', 'neun', 'zehn'];
  // Zählgegenstände: Einzahl, Mehrzahl, Geschlecht (für „einen/eine/ein“)
  G.OBJ = {
    apfel: ['Apfel', 'Äpfel', 'm'], edelstein: ['Edelstein', 'Edelsteine', 'm'], pilz: ['Pilz', 'Pilze', 'm'], feder: ['Feder', 'Federn', 'f'],
    stern: ['Stern', 'Sterne', 'm'], ei: ['Ei', 'Eier', 'n'], frosch: ['Frosch', 'Frösche', 'm'], trank: ['Zaubertrank', 'Zaubertränke', 'm'],
    kuerbis: ['Kürbis', 'Kürbisse', 'm'], stein: ['Stein', 'Steine', 'm'],
    perle: ['Perle', 'Perlen', 'f'], muschel: ['Muschel', 'Muscheln', 'f'], fass: ['Fass', 'Fässer', 'n'], muenze: ['Münze', 'Münzen', 'f'],
    boot: ['Boot', 'Boote', 'n'], fisch: ['Fisch', 'Fische', 'm'], moewe: ['Möwe', 'Möwen', 'f'], brot: ['Brot', 'Brote', 'n'],
    wikinger: ['Wikinger', 'Wikinger', 'm'], schneeflocke: ['Schneeflocke', 'Schneeflocken', 'f'], stern2: ['Seestern', 'Seesterne', 'm'],
    keks: ['Keks', 'Kekse', 'm'], kugel: ['Kugel', 'Kugeln', 'f'], geschenk: ['Geschenk', 'Geschenke', 'n'], kerze: ['Kerze', 'Kerzen', 'f'],
    glocke: ['Glocke', 'Glocken', 'f'], zuckerstange: ['Zuckerstange', 'Zuckerstangen', 'f'], laterne: ['Laterne', 'Laternen', 'f'],
    geistlein: ['Geistlein', 'Geistlein', 'n'], socke: ['Socke', 'Socken', 'f']
  };
  G.COL = { rot: '#e2433b', blau: '#2f6fd6', gelb: '#ffcf2a', 'grün': '#3fa34d', lila: '#8a4bb0' };
  G.SHAPE = { kreis: ['Kreis', 'der'], quadrat: ['Quadrat', 'das'], dreieck: ['Dreieck', 'das'], stern: ['Stern', 'der'], herz: ['Herz', 'das'] };
  G.PETS = { dragon: { name: 'Funki', fig: 'dragon', st: 'funki', what: 'der kleine Drache Funki' }, kitten: { name: 'Mimi', fig: 'mimi', st: 'mimi', what: 'das Kätzchen Mimi' }, horse: { name: 'Blitz', fig: 'horse', st: 'blitz', what: 'das Pferd Blitz' } };
  G.ITEMS = {
    helm: { silber: 'Silberhelm', stern: 'Sternenhelm', drache: 'Drachenhelm', gold: 'Goldhelm', blubber: 'Blubberhelm', hoerner: 'Hörnerhelm', roemer: 'Römerhelm', geweih: 'Geweihhelm', muetze: 'Weihnachtsmütze', geisterkrone: 'Geisterkrone' },
    sword: { silber: 'Silberschwert', kristall: 'Kristallschwert', feuer: 'Feuerschwert', gold: 'Goldschwert', koralle: 'Korallenschwert', eis: 'Eisschwert', fantasie: 'Fantasie-Schwert', zuckerstange: 'Zuckerstangen-Schwert', stern: 'Sternenschwert' },
    shield: { blau: 'Ritterschild', feder: 'Federschild', regenbogen: 'Regenbogenschild', rot: 'Löwenschild', muschel: 'Muschelschild', runen: 'Runen-Rundschild', roemer: 'Römer-Langschild', geist: 'Geisterschild', schneestern: 'Schneesternschild', lebkuchen: 'Lebkuchenschild' },
    cape: { rot: 'Roter Umhang', blau: 'Blauer Umhang', gruen: 'Grüner Umhang', stern: 'Sternenumhang', weihnacht: 'Weihnachtsumhang', geist: 'Geisterumhang' }
  };
  // weibliche Sachen: „die Weihnachtsmütze“ statt „den …“
  G.FEM = { muetze: 1, geisterkrone: 1 };
  // Beim Schmied gibt es Umhänge für Goldtaler
  G.SHOP = { 'cape:blau': 8, 'cape:gruen': 8, 'cape:stern': 15, 'cape:geist': 10 };
  G.REGIONS = { spuk: 'Geisterburg', tempel: 'Geistertempel', koenig: 'Burg vom Geisterkönig', fest: 'Weihnachtsflug' };
  // Annis Ausrüstung: ihr Hut und ein Umhang
  G.EREN_OWN = { helm: { eren: 'Bronzehelm mit Feder' }, shield: { eren: 'E-Schild' } };
  G.ANNI_HATS = { kapitaen: 'Kapitänshut', muetze: 'Weihnachtsmütze', geweih: 'Geweihhelm', geisterkrone: 'Geisterkrone', blubber: 'Blubberhelm', hoerner: 'Hörnerhelm', roemer: 'Römerhelm' };

  const cap = G.cap = w => w[0].toUpperCase() + w.slice(1).toLowerCase();   // HAUS → Haus, rot → Rot
  G.up = s => s[0].toUpperCase() + s.slice(1);                                 // die Hexe → Die Hexe
  const pick = G.pick = a => a[Math.floor(Math.random() * a.length)];
  const shuffle = G.shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1));[a[i], a[j]] = [a[j], a[i]]; } return a; };
  const wait = G.wait = ms => new Promise(r => setTimeout(r, ms));
  G.rnd = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
  const esc = G.esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  /* ---------- Speicher ---------- */
  const load = (k, d) => { try { const v = JSON.parse(localStorage.getItem(k)); return v ? Object.assign(structuredClone(d), v) : structuredClone(d); } catch { return structuredClone(d); } };
  const store = G.store = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch { } };
  const DEF = G.DEF = { mic: true, strict: 'loose', voice: true, engine: 'auto', rate: 0.9, len: 1, diff: 'auto', nap: true, letters: 'ABDEFHIKLMNOPRSTUWZ'.split(''), penalty: true };
  const O = G.O = load('maxi4-opts', DEF);
  G.ST = load('maxi4-stats', {});
  // Alle Sachen aus Teil 2 und Teil 3 sind wieder da, Anni ist von Anfang an dabei
  const PDEF = {
    intro: false, pet: 'all', michi: null, anni: true, done: {},
    items: { helm: ['silber', 'stern', 'drache', 'gold', 'blubber', 'hoerner', 'roemer'], sword: ['silber', 'kristall', 'feuer', 'gold', 'koralle', 'eis', 'fantasie'], shield: ['blau', 'feder', 'regenbogen', 'rot', 'muschel', 'runen', 'roemer'], cape: ['rot'] },
    eq: { helm: 'gold', sword: 'gold', shield: 'rot', cape: null }, annieq: { helm: 'kapitaen', cape: null }, ereneq: { helm: 'eren', sword: 'silber', shield: 'eren', cape: null },
    stickers: [], gems: 0, coins: 0, lost: 0, streak: 0, lv: {}, hist: {}, certs: {}, seen: {}, session: { t0: 0, last: 0 }
  };
  G.P = load('maxi4-progress', PDEF);
  G.saveP = () => store('maxi4-progress', G.P);
  G.resetP = () => { G.P = structuredClone(PDEF); G.saveP(); store('maxi4-save', null); };
  G.fresh = (camp, node) => ({ camp, node, ti: 0, meter: null, meterMax: 5, boost: 0, mid: null, eren: true, found: [], gems: 0, coins: 0, last: [], choice: {}, shieldUsed: false, t0: Date.now() });
  G.S = G.fresh('prolog', 'p1');
  G.save = () => store('maxi4-save', G.S);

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
    if (deV && O.vname !== deV.name) { O.vname = deV.name; store('maxi4-opts', O); }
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

  /* ---------- Figuren-Stimmen ----------
     In den Texten steht wörtliche Rede als «figur|Text». Der Erzähler spricht ohne
     eigene Stimmwahl (wie bisher), jede Figur bekommt eine eigene Stimme und ein eigenes Tempo.
     v: Claude-Stimme, r: Tempo (mal Grundtempo), p: Tonhöhe für Gerätestimmen. */
  const SPK = {
    eren: { v: 'airy', r: 1.1, p: 1.3 }, michi: { v: 'airy', r: 1.2, p: 1.6 }, fips: { v: 'airy', r: 1.2, p: 1.5 },
    bodo: { v: 'airy', r: .95, p: 1.2 }, anni: { v: 'glassy', r: 1.05, p: 1.25 }, pet: { v: 'glassy', r: 1.12, p: 1.45 },
    nudelius: { v: 'glassy', r: .88, p: .8 }, kunibert: { v: 'rounded', r: 1, p: .9 }, harald: { v: 'rounded', r: .85, p: .55 },
    babadook: { v: 'rounded', r: .75, p: .45 }, kato: { v: 'rounded', r: .95, p: .7 }, wiking: { v: 'rounded', r: .92, p: .7 },
    schmied: { v: 'rounded', r: .9, p: .6 },
    santa: { v: 'rounded', r: .9, p: .65 }, komet: { v: 'glassy', r: 1, p: 1.2 }, geist: { v: 'airy', r: 1.25, p: 1.7 },
    rassel: { v: 'rounded', r: 1.05, p: .8 }, flacker: { v: 'glassy', r: .85, p: .9 }, koenig: { v: 'rounded', r: .82, p: .5 }
  };
  const SEG = /«(\w+)\|([^»]*)»/g;
  const plain = t => String(t).replace(SEG, '„$2“');
  const hasWord = t => /[A-Za-zÄÖÜäöüß0-9]/.test(t);
  function segments(t) {
    const out = []; let i = 0, m; SEG.lastIndex = 0;
    while ((m = SEG.exec(t))) { if (m.index > i) out.push({ w: null, t: t.slice(i, m.index) }); out.push({ w: SPK[m[1]] ? m[1] : null, t: m[2] }); i = SEG.lastIndex; }
    if (i < t.length) out.push({ w: null, t: t.slice(i) });
    return out.map(x => ({ w: x.w, t: clean(x.t) })).filter(x => hasWord(x.t));
  }
  const clampR = r => Math.max(.7, Math.min(1.5, r));

  function browserSay(segs, done, n) {
    if (!ss) return done();
    pinVoice();
    if (!deV) return done();                  // nie eine nicht-deutsche Stimme benutzen
    ss.cancel(); try { ss.resume(); } catch { }
    // in Sätze teilen: lange Texte brechen in Chrome sonst nach ~15 s ab
    const parts = [];
    segs.forEach(sg => (sg.t.match(/[^.!?]+[.!?]*/g) || [sg.t]).forEach(x => { if (hasWord(x)) parts.push({ t: x.trim(), sp: SPK[sg.w] }); }));
    let i = 0;
    const next = () => {
      if (n !== sayN) return done();
      if (i >= parts.length) return done();
      const pt = parts[i++];
      const u = new SpeechSynthesisUtterance(pt.t);
      u.voice = deV; u.lang = deV.lang; u.rate = O.rate * (pt.sp ? pt.sp.r : 1); u.pitch = pt.sp ? pt.sp.p : 1.05;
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
  async function speakLines(lines, n) {
    for (let i = 0; i < 4; i++) {
      if (n !== sayN) return false;
      try { await tts.speak(lines, { language: 'de', rate: O.rate }); return true; }
      catch (e) {
        const c = e?.code || '';
        if (/rate|busy|upstream/.test(c)) { await wait(e?.retryAfterMs || 1200 + i * 900); continue; }   // warten, gleiche Stimme
        if (c === 'not_granted' || c === 'unavailable') engine = 'none';   // abgeschaltet: still bleiben, keine andere Stimme
        return false;
      }
    }
    return false;
  }
  // Erzähler-Zeilen stehen immer vorne in einer Lesung, damit sie die gewohnte Stimme behalten.
  async function claudeSay(segs, n) {
    const readings = []; let cur = null;
    for (const sg of segs) {
      if (!cur || (!sg.w && cur.voiced)) { cur = { lines: [], voiced: false }; readings.push(cur); }
      const line = { text: sg.t, language: 'de' }, sp = SPK[sg.w];
      if (sp) { line.voice = sp.v; line.rate = clampR(O.rate * sp.r); cur.voiced = true; }
      cur.lines.push(line);
    }
    for (const r of readings) if (!(await speakLines(r.lines, n))) return;
  }
  let speaking = 0;
  function say(text, remember = true) {
    // Lob von eben vorne anhängen: eine deutsche Zeile statt mehrerer kurzer
    if (remember) lastSay = text;
    if (pendingPraise) { text = pendingPraise + ' ' + text; pendingPraise = ''; }
    if (!O.voice) return wait(Math.min(2500, 400 + text.length * 30));
    const segs = segments(text), t = clean(plain(text));
    const n = ++sayN;
    return new Promise(async res => {
      let ok = false;
      speaking = n;
      const done = () => { if (!ok) { ok = true; if (speaking === n) speaking = 0; res(); } };
      const e = await chooseEngine();
      if (n !== sayN) return done();
      setTimeout(done, 3000 + t.length * 120 / O.rate);
      if (e === 'claude') claudeSay(segs, n).then(done);
      else if (e === 'browser') browserSay(segs, done, n);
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
  function sfx(k, v = 0) {
    try {
      ac = ac || new (window.AudioContext || window.webkitAudioContext)();
      if (ac.state === 'suspended') ac.resume();
      if (k === 'ok') { tone(660, 0, .18); tone(880, .1, .18); tone(1320, .2, .35); }
      if (k === 'no') { tone(420, 0, .22, 'sine', .1, 360); }          // sanft, kein „Fehler-Ton“
      if (k === 'magic') { [784, 988, 1175, 1568, 1976].forEach((f, i) => tone(f, i * .09, .5, 'sine', .08)); tone(392, 0, 1.2, 'triangle', .05, 784); }
      if (k === 'count') { tone(523 * Math.pow(2, [0, 2, 4, 5, 7, 9, 11, 12, 14, 16, 17][v % 11] / 12), 0, .25, 'triangle', .14); }
      if (k === 'pop') { tone(700, 0, .1, 'sine', .14, 1100); }
      if (k === 'snore') { tone(160, 0, 1.1, 'sine', .06, 120); }
      if (k === 'tap') { tone(520, 0, .08, 'triangle', .1); }
      if (k === 'plumps') { tone(300, 0, .25, 'sine', .14, 90); tone(180, .18, .3, 'sine', .08, 70); }
      if (k === 'coin') { tone(1320, 0, .08, 'square', .05); tone(1760, .07, .2, 'square', .05); }
      if (k === 'anvil') { tone(1500, 0, .3, 'triangle', .1); tone(2240, 0, .2, 'sine', .06); }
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


  /* ---------- Zugriff für die anderen Dateien ---------- */
  Object.assign(G, { plain, say, stopSpeech, listen, stopListen, matchLetter, matchWord, sfx, unlockSpeech, chooseEngine, tone });
  G.canListen = () => canListen();
  G.isSpeaking = () => !!speaking && O.voice;
  G.vc = {
    get engine() { return engine; }, set engine(v) { engine = v; },
    get tts() { return tts; }, get voices() { loadVoices(); return voices; }, get deV() { return deV; }, set deV(v) { deV = v; },
    get micOff() { return micOff; }, set micOff(v) { micOff = v; },
    get last() { return lastSay; }, set praise(v) { pendingPraise = v; }
  };

  /* ---------- Bühne ---------- */
  let curScene = '';
  const P = () => G.P, S = () => G.S;
  // Alle drei Tiere kommen mit. Tipps gibt in jedem Land ein anderes (in der Geisterburg sieht Mimi im Dunkeln,
  // im Tempel zündet Funki Kerzen an, beim Geisterkönig galoppiert Blitz), beim Weihnachtsflug wechseln sie sich ab.
  const PET_OF = { spuk: 'kitten', tempel: 'dragon', koenig: 'horse' };
  G.pet = () => G.PETS[PET_OF[G.S.camp] || ['dragon', 'kitten', 'horse'][(G.S.ti || 0) % 3]];
  G.petName = () => G.pet().name;
  // Besetzung: Maxi trägt immer seine gewählte Rüstung
  G.MX = (o = {}) => ['maxi', 480, 615, 1, Object.assign({ eq: G.P.eq }, o), false, 'maxi'];
  // Blitz, Funki und Mimi – das Tier, das gerade Tipps gibt, heißt „pet“ (für die Hüpf-Animation)
  G.PET = (o = {}) => {
    const cur = G.pet().fig, id = f => f === cur ? 'pet' : 'pet-' + f;
    return [['horse', 160, 620, .56, o, true, id('horse')], ['dragon', 252, 612, .74, o, false, id('dragon')], ['mimi', 322, 616, .9, o, false, id('mimi')]];
  };
  G.EREN = (o = {}) => G.S.eren ? [['eren', 598, 618, .88, Object.assign({ eq: G.P.ereneq }, o), false, 'eren']] : [];
  // Michi, Maxis kleiner Bruder – als Wichtel oder als Engelchen
  G.MICHI = (o = {}) => G.P.michi ? [['michi', 378, 642, .8, Object.assign({ kind: G.P.michi }, o), false, 'michi']] : [];
  // Ritterin Anni ist von Anfang an dabei
  G.ANNI = (o = {}) => G.P.anni ? [['anni', 712, 618, .9, Object.assign({ eq: G.P.annieq }, o), false, 'anni']] : [];
  G.mi = () => G.P.michi === 'engel' ? 'das Engelchen Michi' : 'der kleine Wichtel Michi';
  G.setScene = (name, cast, opt = {}) => {
    const el = $('scene');
    el.innerHTML = A.scene(name, cast, opt);
    const key = name + (opt.grey ? '-g' : '');
    if (key === curScene) el.firstElementChild.style.animation = 'none';
    curScene = key;
  };
  G.resetScene = () => { curScene = ''; };
  G.anim = (id, cls) => {
    const g = $('a-' + id); if (!g) return;
    g.classList.remove(cls); void g.getBBox(); g.classList.add(cls);
    setTimeout(() => g.classList.remove(cls), 900);
  };
  G.burst = (xPct, yPct, big) => {
    const b = document.createElement('div'); b.className = 'burst' + (big ? ' big' : '');
    b.style.left = xPct + '%'; b.style.top = yPct + '%';
    $('fx').appendChild(b); setTimeout(() => b.remove(), 900);
  };
  G.sparkle = () => {   // Funken vom Schwert zum Gegner – gewaltfreier „Treffer“
    const f = document.createElement('div'); f.className = 'beam';
    $('fx').appendChild(f); setTimeout(() => f.remove(), 900);
  };

  /* ---------- Kopfzeile ---------- */
  G.hud = () => { $('nGems').textContent = G.P.gems; $('nCoins').textContent = G.P.coins; };
  G.dots = (n, i) => {
    $('dots').innerHTML = n ? Array.from({ length: n }, (_, k) => `<i class="${k < i ? 'on' : k === i ? 'now' : ''}"></i>`).join('') : '';
  };
  G.bossbar = (show, label) => {
    $('bossbar').hidden = !show;
    if (label) $('bossName').textContent = label;
    if (show && G.S.meter != null) $('bossHp').style.width = (100 * G.S.meter / G.S.meterMax) + '%';
  };
  G.showLvl = cat => {
    const el = $('lvl');
    if (!cat) { el.hidden = true; return; }
    const l = G.lv(cat);
    el.hidden = false;
    el.title = `Schwierigkeit: ${l} von 3`;
    el.innerHTML = [1, 2, 3].map(i => `<span class="${i <= l ? 'on' : ''}">${A.icon.shield}</span>`).join('');
  };
  function flyTo(from, target = 'chest', icon = A.icon.gem) {
    const r = from.getBoundingClientRect(), t = $(target).getBoundingClientRect();
    const f = document.createElement('div'); f.className = 'fly';
    f.innerHTML = icon;
    f.style.left = (r.left + r.width / 2 - 24) + 'px'; f.style.top = (r.top + r.height / 2 - 24) + 'px';
    document.body.appendChild(f);
    requestAnimationFrame(() => requestAnimationFrame(() => {
      f.style.transform = `translate(${t.left - r.left - r.width / 2 + 34}px,${t.top - r.top - r.height / 2 + 34}px) scale(.5)`;
      f.style.opacity = '.3';
    }));
    setTimeout(() => { f.remove(); const b = $(target); b.classList.remove('pop'); void b.offsetWidth; b.classList.add('pop'); G.hud(); }, 950);
  }
  G.flyTo = flyTo;
  const coinIco = () => A.icon.coin || A.icon.gem;

  /* ---------- Panel-Helfer ---------- */
  G.gen = 0;
  const setText = G.setText = t => { $('text').textContent = G.plain(t); };
  const task = G.task = $('task'), ctrl = $('ctrl');
  task.addEventListener('click', e => { if (task.inert) { e.stopPropagation(); e.preventDefault(); } }, true);
  G.clear = () => { task.inert = false; task.className = ''; task.innerHTML = ''; ctrl.innerHTML = ''; $('panel').scrollTop = 0; };
  G.button = (label, cls = 'gold big', icon = A.icon.next) => new Promise(res => {
    const b = document.createElement('button');
    b.className = 'btn ' + cls; b.innerHTML = `${label} ${icon}`;
    b.onclick = () => { G.sfx('tap'); res(); };
    ctrl.appendChild(b); b.focus({ preventScroll: true });
  });
  G.choose = list => new Promise(res => {
    task.innerHTML = `<div class="choices n${list.length}">${list.map((c, i) => `<button class="choice" data-i="${i}">${c.art}<span>${c.label}</span>${c.sub ? `<small>${c.sub}</small>` : ''}</button>`).join('')}</div>`;
    task.querySelectorAll('.choice').forEach(b => b.onclick = () => { G.sfx('tap'); res(list[+b.dataset.i]); });
  });

  /* ---------- Schwierigkeit: 1 bis 3 Schilde, passt sich sanft an ---------- */
  G.lv = cat => O.diff === 'auto' ? (G.P.lv[cat] || 1) : +O.diff;
  G.result = (cat, tries, shown) => {
    if (!cat || O.diff !== 'auto') return '';
    const h = G.P.hist[cat] || (G.P.hist[cat] = { up: 0, down: 0 });
    if (tries === 0) { h.up++; h.down = 0; }
    else if (shown || tries >= 2) { h.down++; h.up = 0; }
    else h.up = Math.max(0, h.up - 1);
    let l = G.P.lv[cat] || 1, msg = '';
    if (h.up >= 3 && l < 3) { l++; h.up = 0; msg = 'up'; }
    else if (h.down >= 2 && l > 1) { l--; h.down = 0; msg = 'down'; }
    G.P.lv[cat] = l; G.saveP();
    return msg;
  };
  G.stat = (key, ok) => { const s = G.ST[key] || (G.ST[key] = { ok: 0, bad: 0 }); ok ? s.ok++ : s.bad++; store('maxi4-stats', G.ST); };

  /* ---------- Lob, Trost, Tipps (jede Zeile beginnt deutsch) ---------- */
  const PRAISE = () => [
    'Super gemacht, tapferer Ritter!', 'Richtig! Das hast du toll gemacht!', 'Das stimmt! Du bist ein kluger Ritter!', 'Das ist richtig! Bravo, Maxi!',
    'Richtig! Du bist ritterstark!', 'Das war spitze, Maxi!', 'Ganz genau! Wunderbar!', `Richtig! Da freut sich ${G.petName()} aber!`,
    'Das hast du klasse gemacht!', 'Richtig! Du bist ein echter Held!', 'Genau richtig! Hurra!', 'Das ist richtig! Dein Schwert funkelt vor Freude!',
    ...(G.P.michi ? ['Richtig! Michi jubelt: «michi|Mein großer Bruder ist der Beste!»', 'Super! Michi klatscht in die Hände!'] : [])
  ];
  // Ritter Eren feuert Maxi an (nicht, solange er verzaubert tanzt)
  const erenHere = () => G.S.eren !== false && !document.getElementById('a-eren')?.classList.contains('dancing') && !!document.getElementById('a-eren');
  const EREN_PRAISE = ['Richtig! Eren ruft: «eren|Juhu, Maxi, du bist super!»', 'Richtig! Eren staunt: «eren|Wow, das hätte ich nicht gewusst!»',
    'Genau! Eren jubelt: «eren|Gib mir fünf, Maxi!»', 'Richtig! Eren ruft: «eren|Du bist der klügste Ritter der Welt!»',
    'Super! Eren fragt: «eren|Wie hast du das so schnell rausgefunden?»', 'Richtig! Eren hüpft: «eren|Hurra! Weiter so!»',
    'Richtig! Eren lacht: «eren|Zusammen sind wir unschlagbar!»', 'Genau! Eren ruft: «eren|Das merke ich mir!»'];
  const EREN_COMFORT = ['Das macht nichts! Eren sagt: «eren|Das war echt schwer. Probier es nochmal, ich glaube an dich!»',
    'Nicht schlimm! Eren flüstert: «eren|Mir passiert das auch ganz oft. Nochmal!»'];
  const SOFT = ['Genau, so ist es! Gut aufgepasst!', 'Das ist richtig! Beim nächsten Mal schaffst du es bestimmt allein.', 'Genau! Zusammen klappt es prima.'];
  const COMFORT = () => [
    `Das macht nichts! ${G.petName()} sagt: «pet|Schau nochmal genau hin.»`, 'Das ist nicht schlimm. Versuch es einfach nochmal!',
    `Das macht gar nichts. ${G.petName()} kuschelt sich an dich: «pet|Wir schaffen das zusammen!»`, 'Das war knapp! Probier es nochmal.',
    ...(G.P.michi ? ['Das macht nichts! Michi sagt: «michi|Du schaffst das, großer Bruder!»'] : [])
  ];
  G.praise = () => { if (erenHere() && Math.random() < .3) { G.anim('eren', 'jump'); return pick(EREN_PRAISE); } return pick(PRAISE()); };
  G.comfort = () => { if (erenHere() && Math.random() < .25) { G.anim('eren', 'jump'); return pick(EREN_COMFORT); } G.anim('pet', 'jump'); return pick(COMFORT()); };
  const MATH = ['plus', 'minus', 'mal', 'zahlen'];
  G.tipLine = (t, cat) => {
    if (G.P.anni && MATH.includes(cat)) { G.anim('anni', 'jump'); return `Anni hat einen Tipp: «anni|${t}»`; }
    G.anim('pet', 'jump'); return `Hör mal, ${G.petName()} hat einen Tipp: «pet|${t}»`;
  };
  G.helper = cat => (G.P.anni && MATH.includes(cat)) ? 'Anni' : G.petName();

  /* ---------- Goldtaler: gewinnen, verlieren, zurückbekommen ----------
     Richtig beim 1. Versuch: 2 Taler, beim 2.: 1 Taler. Falsche Antwort: 1 Taler weg,
     aber höchstens 2 pro Aufgabe und nie unter 0. Drei richtige hintereinander bringen einen verlorenen zurück. */
  G.taskLoss = 0;
  G.addCoins = (n, el) => {
    if (n <= 0) return;
    G.P.coins += n; G.S.coins = (G.S.coins || 0) + n; G.saveP();
    for (let i = 0; i < Math.min(n, 5); i++) setTimeout(() => flyTo(el || task, 'purse', coinIco()), i * 160);
  };
  G.addGems = n => { G.P.gems += n; G.S.gems += n; G.saveP(); G.hud(); const ch = $('chest'); ch.classList.remove('pop'); void ch.offsetWidth; ch.classList.add('pop'); };
  // Taler rollt davon und plumpst ins Wasser oder in den Schnee
  function coinFall(text) {
    const r = $('purse').getBoundingClientRect();
    const f = document.createElement('div'); f.className = 'coinFall';
    f.innerHTML = `${coinIco()}<b>${text}</b>`;
    f.style.left = (r.left + 4) + 'px'; f.style.top = (r.top + 4) + 'px';
    document.body.appendChild(f); setTimeout(() => f.remove(), 1900);
  }
  // Ausrüstung, die im Bosskampf einen Taler schützt
  const GUARD = { spuk: 'geist', tempel: 'schneestern', koenig: 'lebkuchen' };
  G.lose = (why = 'wrong') => {
    if (!O.penalty || G.P.coins <= 0 || G.taskLoss >= 2) return false;
    const sh = GUARD[G.S.camp];
    if (G.inBoss && sh && G.P.eq.shield === sh && !G.S.shieldUsed) {
      G.S.shieldUsed = true; G.save();
      G.vc.praise = `Dein ${G.ITEMS.shield[sh]} schützt deinen Taler!`;
      return false;
    }
    G.P.coins--; G.P.lost++; G.P.streak = 0; G.taskLoss++; G.saveP();
    sfx('plumps');
    coinFall('Plumps!');
    setTimeout(G.hud, 400);
    return true;
  };

  G.reading = false;
  // Vorlesen einer neuen Aufgabe
  G.ask = (prompt) => {
    G.reading = true;
    const p = say(prompt);
    p.then(() => { G.reading = false; });
    return p;
  };

  // Gemeinsamer Erfolg: Taler in den Beutel, Lob, Stufe anpassen
  G.onWin = null;
  G.win = async (el, { cat, tries = 0, shown = false, praise, coins } = {}) => {
    G.sfx('ok'); G.reading = false;
    const c = coins != null ? coins : shown ? 0 : tries === 0 ? 2 : tries === 1 ? 1 : 0;
    G.addCoins(c, el || task);
    if (!c) { G.P.gems++; G.S.gems++; G.saveP(); flyTo(el || task); }   // auch mit Hilfe gibt es etwas
    G.anim('pet', 'jump'); G.anim('maxi', 'jump'); G.anim('michi', 'jump'); G.anim('anni', 'jump'); G.anim('eren', 'jump');
    G.burst(50, 45);
    task.inert = true;
    let p = praise || (shown ? pick(SOFT) : G.praise());
    const m = G.result(cat, tries, shown);
    if (m === 'up') p += ' Das war leicht für dich! Jetzt wird es ein kleines bisschen schwerer.';
    // drei richtige hintereinander: ein verlorener Taler kommt zurück
    if (tries === 0 && !shown) G.P.streak++; else G.P.streak = 0;
    if (G.P.streak >= 3 && G.P.lost > 0) {
      G.P.lost--; G.P.streak = 0;
      const who = G.P.anni ? 'Anni' : 'Delfin Fips';
      p += ` Schau mal, ${who} bringt dir einen verlorenen Taler zurück!`;
      setTimeout(() => G.addCoins(1, $('purse')), 700);
    }
    G.saveP();
    G.vc.praise = p;
    setText(p);
    if (cat) G.showLvl(cat);
    await wait(1100);
  };

  // Fehlversuch: Trost, dann Tipp, dann Lösung zeigen – und ggf. ein Taler weg
  G.miss = async (st, my, tip, solveText, glow, el, cat) => {
    st.tries++; G.sfx('no'); G.reading = false;
    if (el) { el.classList.remove('wrong'); void el.offsetWidth; el.classList.add('wrong'); }
    G.lose('wrong');
    if (G.onMiss) await G.onMiss();
    if (my !== G.gen) return;
    if (st.tries === 1) { const t = G.comfort(); setText(t); say(t); }
    else if (st.tries === 2) { const t = G.tipLine(tip, cat); setText(t); say(t); }
    else { st.shown = true; glow?.(); const t = `Schau, ${G.helper(cat)} zeigt es dir. ${solveText || ''}`; setText(t); say(t); }
  };

  /* ---------- Auswahl-Rätsel: tippen, Trost, Tipp, Lösung zeigen ----------
     Kein „falsch“: 1. Fehlversuch tröstet, 2. gibt einen Tipp, danach leuchtet die Lösung.
     pad: true → Zahl selbst eintippen (Stufe 3 bei Mathe). */
  G.quiz = ({ my, cat, prompt, text, top = '', opts = [], ans, tip, tipFx, solve, cls = '', praise, pad, free }) => new Promise(res => {
    const st = { tries: 0, shown: false };
    G.lastAns = ans;   // für automatische Tests
    setText(text || prompt); G.ask(prompt);
    G.showLvl(cat);
    const again = `<button class="btn small" data-r>${A.icon.speaker} Nochmal hören</button>`;
    if (pad) {
      task.innerHTML = `${top ? `<div class="qtop">${top}</div>` : ''}<div class="pad"><output class="padOut">?</output>
        <div class="padKeys">${[1, 2, 3, 4, 5, 6, 7, 8, 9, 'del', 0, 'ok'].map(k => `<button class="${k === 'ok' ? 'card ok' : 'key'}${k === 'del' ? ' del' : ''}" data-k="${k}" aria-label="${k === 'del' ? 'Löschen' : k === 'ok' ? 'Fertig' : k}">${k === 'del' ? (A.icon.back || '←') : k === 'ok' ? (A.icon.check || 'OK') : k}</button>`).join('')}</div></div>${again}`;
      let val = '';
      const out = task.querySelector('.padOut');
      const show = () => { out.textContent = val || '?'; };
      task.querySelectorAll('.key').forEach(b => b.onclick = () => {
        if (my !== G.gen) return;
        G.sfx('tap');
        if (b.dataset.k === 'del') val = val.slice(0, -1);
        else if (val.length < 3) val = (val === '0' ? '' : val) + b.dataset.k;
        show();
      });
      const ok = task.querySelector('.ok');
      ok.onclick = async () => {
        if (my !== G.gen || !val) return;
        if (+val === ans) { out.classList.add('right'); await G.win(out, { cat, tries: st.tries, shown: st.shown, praise }); res(st); return; }
        if (st.shown) { say('Tippe die leuchtende Zahl ein und dann auf den Haken!'); return; }
        await G.miss(st, my, tip || 'Schau dir alles ganz in Ruhe an.', `${solve || ''} Tippe ${ans} ein und dann auf den Haken!`, () => {
          [...String(ans)].forEach(d => task.querySelector(`.key[data-k="${d}"]`)?.classList.add('glow'));
        }, out, cat);
        if (st.tries === 2) tipFx?.();
        val = ''; show();
      };
    } else {
      task.innerHTML = `${top ? `<div class="qtop">${top}</div>` : ''}<div class="opts ${cls}">${opts.map((o, i) => `<button class="card" data-i="${i}" aria-label="${esc(o.label || 'Antwort')}">${o.html}</button>`).join('')}</div>${again}`;
      const cards = [...task.querySelectorAll('.card')];
      const right = cards[opts.findIndex(o => o.v === ans)];
      cards.forEach(b => b.onclick = async () => {
        if (my !== G.gen) return;
        const o = opts[+b.dataset.i];
        if (free || o.v === ans) { b.classList.add('right'); await G.win(b, { cat, tries: st.tries, shown: st.shown, praise: typeof praise === 'function' ? praise(o) : praise }); res(Object.assign(st, { pick: o.v })); return; }
        if (st.shown) { say('Tippe auf das Leuchtende!'); return; }
        await G.miss(st, my, tip || 'Schau dir alles ganz in Ruhe an.', `${solve || ''} Tippe auf das Leuchtende!`, () => {
          cards.forEach(c => c !== right && c.classList.add('dim'));
          right.classList.add('glow');
        }, b, cat);
        if (st.tries === 2) tipFx?.();
      });
    }
    task.querySelector('[data-r]').onclick = () => say(prompt);
  });

  /* ---------- Sprech-Block: Mikrofon + Erwachsenen-Knöpfe ---------- */
  G.speakBlock = (check, onOk, onMiss, hint, okLabel = 'Richtig gesagt') => {
    const mic = canListen();
    const wrap = document.createElement('div');
    wrap.className = 'speak';
    wrap.innerHTML = `
      <div class="speakRow">
        ${mic ? `<button class="mic" aria-label="Sprechen">${A.icon.mic}</button>` : ''}
        ${hint ? `<button class="btn small" data-h>${A.icon.ear} Hilfe</button>` : ''}
      </div>
      <div class="heard">${mic ? 'Drück auf das Mikrofon und sprich!' : ''}</div>
      <div class="adult">${mic ? 'Erwachsene:' : '<b>Laut sagen!</b> Hat es geklappt?'}
        <button class="btn ok ${mic ? 'small' : ''}" data-ok>${A.icon.check} ${okLabel}</button>
        ${onMiss ? `<button class="btn ghost ${mic ? 'small' : ''}" data-no>${A.icon.redo} Nochmal</button>` : ''}
      </div>`;
    const heard = wrap.querySelector('.heard');
    const m = wrap.querySelector('.mic');
    wrap.querySelector('[data-h]')?.addEventListener('click', () => hint());
    wrap.querySelector('[data-ok]').onclick = () => { stopListen(); onOk(); };
    wrap.querySelector('[data-no]')?.addEventListener('click', () => { stopListen(); onMiss(); });
    if (m) m.onclick = () => {
      if (m.classList.contains('on')) { stopListen(); m.classList.remove('on'); return; }
      m.classList.add('on'); heard.textContent = 'Ich höre zu …';
      let got = false, said = '';
      const winNow = () => { if (got) return; got = true; stopListen(); m.classList.remove('on'); onOk(); };
      listen({
        partial: t => { if (got) return; heard.textContent = '„' + t.split(' | ')[0] + '“'; if (check(t.split(' | '))) winNow(); },
        final: alts => {
          if (got) return;
          if (check(alts)) return winNow();
          said = alts[0] || said; heard.textContent = '„' + said + '“ … sag es nochmal laut!';
        },
        end: () => {
          m.classList.remove('on');
          if (got || !lis) return;
          lis = null; got = true;
          if (said) { heard.textContent = 'Ich habe „' + said + '“ verstanden.'; onMiss?.(); }
          else heard.textContent = 'Ich habe nichts gehört. Drück nochmal und sprich ganz laut!';
        },
        fail: () => {
          m.classList.remove('on'); lis = null;
          heard.textContent = micOff ? 'Das Mikrofon geht hier nicht. Ein Erwachsener drückt unten.' : 'Ich habe nichts gehört. Nochmal!';
          if (micOff) m.remove();
        }
      });
    };
    return wrap;
  };
}
