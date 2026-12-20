/* Ritter Maxi 3 – Der Babadook und der Immer-was-los-Zauber.
   Knoten: scene, grey, cast, say, next | tasks+base | choices | type (boss, spell, feel, move, item, star, chest, ideas, boredom, map, end). */
{
  const G = window.G, A = window.ART;
  const { MX, PET, EREN, MICHI, ANNI } = G;
  const pn = () => G.petName();
  const fig = (f, o, vb) => A.figure(f, o, vb);
  const engel = () => G.P.michi === 'engel';
  // Gegenspieler und Gäste rechts auf der Bühne
  const BOSS = (f, o = {}, x = 960, s = .9, id = 'gen') => [f, x, 630, f === 'harald' ? Math.min(s, .72) : s, o, false, id];
  const FIPS = (o = {}, x = 960, y = 560, s = .8) => ['fips', x, y, s, o, true, 'fips'];
  const FIPSB = (o = {}) => FIPS(o, 900, 480, .7);
  const KATO = (o = {}, x = 960) => ['kato', x, 622, .95, o, false, 'kato'];
  const petArt = id => ({
    dragon: fig('dragon', { pose: 'cheer' }, '-110 -180 230 195'),
    kitten: fig('mimi', {}, '-90 -150 180 160'),
    horse: fig('horse', {}, '-120 -240 300 255')
  }[id]);
  const all = (o = {}) => [...PET(o.pose ? { pose: o.pose } : {}), ...MICHI(o.pose ? { pose: 'cheer' } : {}), MX(o), ...EREN(o.pose ? { pose: 'cheer' } : {}), ...ANNI(o.pose ? { pose: 'cheer' } : {})];
  const cheer = () => all({ pose: 'cheer' });

  // Was die Verzauberten sagen, wenn ein Zauberfunke sie trifft (gewaltfrei)
  G.HIT = {
    kunibert: ['Kunibert seufzt: «kunibert|Oh, meine Arme werden ein bisschen langsamer.»', 'Kunibert staunt: «kunibert|Huch, eine Muschel ist liegen geblieben!»', 'Kunibert gähnt: «kunibert|Uaah, das fühlt sich gut an.»', 'Kunibert blubbert: «kunibert|Blubb, ich kann schon fast aufhören!»'],
    harald: ['König Harald brummt: «harald|Oh, mein Lied wird leiser.»', 'König Harald staunt: «harald|Huch, mein Horn ist ja leer!»', 'König Harald gähnt: «harald|Uaah, ich könnte mich mal hinsetzen.»', 'König Harald lacht: «harald|Hoho, das kitzelt im Bart!»'],
    nudelius: ['Kaiser Nudelius blinzelt: «nudelius|Oh, die Wagen fahren langsamer.»', 'Kaiser Nudelius staunt: «nudelius|Huch, ich kann ja meine Füße bewegen!»', 'Kaiser Nudelius gähnt: «nudelius|Uaah, so viel Rennen macht müde.»', 'Kaiser Nudelius kichert: «nudelius|Hihi, mein Kranz wackelt!»'],
    babadook: ['Der Babadook gähnt: «babadook|Uaaah, was ist das für ein warmes Funkeln?»', 'Der Babadook brummt: «babadook|Hm, mir ist gar nicht mehr so grau.»', 'Der Babadook staunt: «babadook|Oh, ein Funke kitzelt mich!»', 'Der Babadook seufzt: «babadook|So hell war es lange nicht mehr.»']
  };
  G.GENNAME = { kunibert: 'Krake Kunibert', harald: 'König Harald', nudelius: 'Kaiser Nudelius', babadook: 'Der Babadook' };

  const N = G.N = {
    /* ================= PROLOG ================= */
    p1: {
      scene: 'castle', cast: () => [MX({ pose: 'cheer' }), ['eren', 590, 618, .88, { pose: 'cheer' }, false, 'eren'], ['kato', 760, 622, .8, { mood: 'nice', item: 'party' }, false, 'k'], ['hexe', 900, 612, .55, { mood: 'happy' }, false, 'h'], ['oger', 1010, 622, .3, { mood: 'happy' }, false, 'o'], ['greif', 1080, 330, .45, { mood: 'happy' }, true, 'g']],
      say: 'Nach dem großen Fest sind Ritter Kato und seine Generäle Freunde geworden. Im Buchstabenland ist alles friedlich. Ritter Maxi und sein bester Freund Ritter Eren spielen jeden Tag zusammen. Eren ruft: «eren|Komm, Maxi, heute spielen wir Drachenjagd!»', next: 'p2'
    },
    p2: {
      scene: 'castle', grey: true, cast: () => [MX(), ['eren', 590, 618, .88, {}, false, 'eren'], ['babadook', 980, 470, .5, { mood: 'yawn' }, false, 'gen']],
      say: 'Doch dann kommt ein grauer Nebel über das Land. Mit ihm kommt der Zauber vom Babadook: der Immer-was-los-Zauber! Überall blinkt, dudelt und rennt es, ohne Pause. Eren hält sich die Ohren zu: «eren|So laut! Was ist das denn?»', next: 'p3'
    },
    p3: {
      scene: 'castle', grey: true, cast: () => [MX(), ['eren', 590, 618, .88, {}, false, 'eren']], extra: () => `<g transform="translate(830,120) scale(2.2)" opacity=".9">${A.star ? A.star(0).replace(/^<svg[^>]*>|<\/svg>$/g, '') : ''}</g>`,
      say: 'Niemand hat mehr Zeit zum Träumen. Darum gehen bei allen die Fantasie-Funken aus. Kein Kind erfindet mehr ein Spiel, keiner malt etwas Eigenes. Der Babadook sammelt die Funken in seinem Schattenturm. Und der Fantasie-Stern ist in drei Stücke zerbrochen! Eren seufzt: «eren|Mir fällt gar kein Spiel mehr ein. Das ist ja schrecklich!»', next: 'p4'
    },
    p4: {
      scene: 'meadow', cast: () => [MX(), ['dragon', 680, 615, .9, {}, false, 'd'], ['mimi', 860, 612, 1, {}, false, 'k'], ['horse', 1080, 618, .62, {}, true, 'h']],
      say: 'Maxi will den Fantasie-Stern wieder ganz machen. Wer kommt mit auf die große Reise? Der kleine Drache Funki, das Kätzchen Mimi oder das schnelle Pferd Blitz?',
      choices: () => [
        { label: 'Drache Funki', art: petArt('dragon'), pet: 'dragon', next: 'p5' },
        { label: 'Kätzchen Mimi', art: petArt('kitten'), pet: 'kitten', next: 'p5' },
        { label: 'Pferd Blitz', art: petArt('horse'), pet: 'horse', next: 'p5' }]
    },
    p5: {
      scene: 'meadow', cast: () => [MX({ pose: 'cheer' }), ...PET({ pose: 'cheer' })],
      say: () => ({ dragon: 'Funki pustet vor Freude ein Feuerwölkchen.', kitten: 'Mimi schnurrt und reibt sich an deinem Bein.', horse: 'Blitz wiehert und stampft mit dem Huf.' }[G.P.pet]) + ` ${pn()} gibt dir Tipps und tröstet dich, wenn etwas schwer ist.`, next: 'pM'
    },
    pM: {
      scene: 'meadow', cast: () => [...PET(), MX(), ['michi', 700, 642, .8, { kind: 'wichtel' }, false, 'w'], ['michi', 880, 642, .8, { kind: 'engel' }, false, 'e']],
      say: 'Und wer kommt da angerannt? Dein kleiner Bruder Michi! Er ruft: «michi|Ich will auch mit!» Als was kommt Michi diesmal mit? Als Wichtel oder als Engelchen?',
      choices: () => [
        { label: 'Wichtel', sub: 'findet Verstecktes', art: fig('michi', { kind: 'wichtel' }, '-100 -270 200 290'), michi: 'wichtel', next: 'pM2' },
        { label: 'Engelchen', sub: 'kann leuchten', art: fig('michi', { kind: 'engel' }, '-100 -270 200 290'), michi: 'engel', next: 'pM2' }]
    },
    pM2: {
      scene: 'meadow', cast: () => [...PET({ pose: 'cheer' }), ...MICHI({ pose: 'cheer' }), MX({ pose: 'cheer' }), ['eren', 590, 618, .88, { pose: 'cheer' }, false, 'eren']],
      say: () => (engel() ? 'Michi setzt seinen Heiligenschein auf und schwebt ein Stückchen hoch.' : 'Michi zieht seine rote Zipfelmütze tief ins Gesicht und kichert.') + ' Ritter Eren ruft: «eren|Ich komme auch mit! Zusammen sind wir stark.»', next: 'pCoin'
    },
    pCoin: {
      scene: 'meadow', cast: () => all(), extra: () => '',
      say: () => `Neu auf dieser Reise sind Goldtaler! Löst du ein Rätsel gleich beim ersten Mal, bekommst du zwei Taler. Beim zweiten Mal einen. Und bei einer falschen Antwort rollt ein Taler weg. Plumps! Aber keine Sorge: Wenn du dreimal hintereinander richtig rätst, kommt er zurück.`, next: 'p6'
    },
    p6: { scene: 'castle', grey: true, cast: () => all(), say: 'Schau, das ist die Landkarte. Drei Länder warten auf dich: das Perlenmeer, der Eisfjord und die Säulenstadt Rompolis. In jedem Land liegt ein Stück vom Fantasie-Stern. Los geht es am Perlenmeer! Eren zeigt auf die Karte: «eren|Am Meer war ich noch nie. Ich freu mich so!»', type: 'map' },

    /* ================= PERLENMEER ================= */
    m1: { scene: 'strand', grey: true, cast: () => [...all(), FIPSB({ mood: 'worried' })], say: 'Am Strand blubbert es. Ein Delfin taucht auf! Das ist Fips. Fips ruft: «fips|Hilfe! Die Perlen leuchten nicht mehr, und alle Fische schwimmen hektisch im Kreis. Bitte hilf uns, Ritter Maxi!» Eren flüstert: «eren|Ein echter Delfin! Wie toll ist das denn?»', sticker: 'fips', next: 'm2' },
    m2: { type: 'item', kind: 'helm', id: 'blubber', scene: 'strand', grey: true, cast: () => [...cheer(), FIPSB({ mood: 'happy' })], say: 'Fips schenkt dir einen Blubberhelm mit einer Luftblase. Damit kannst du unter Wasser atmen! Eren setzt auch einen auf: «eren|Blubb, blubb! Ich sehe aus wie ein Goldfisch!»', next: 'm3' },
    m3: { scene: 'perlenmeer', grey: true, cast: () => [...all(), FIPS({ mood: 'happy' })], say: 'Platsch! Ihr taucht ins Perlenmeer. Hier liegen Perlen in langen Ketten, und überall schwimmen Buchstaben-Fische. Eren ruft: «eren|Ich zähle mit, Maxi!» Zähl die Perlen und angle die Fische!', tasks: ['count', 'fish', 'plus'], base: 3, next: 'm4' },
    m4: {
      scene: 'perlenmeer', grey: true, cast: () => [...all(), FIPS({ mood: 'happy' })],
      say: () => `Zwei Wege führen zu Krake Kunibert. Reitest du auf Fips durch den Korallenwald? Oder schwimmst du durch die dunkle Grotte mit den Leuchtquallen?`,
      choices: () => [
        { label: 'Korallenwald', sub: 'auf Fips reiten', art: fig('fips', { mood: 'happy' }, '-180 -240 360 250'), set: { path: 'koralle' }, next: 'mK' },
        { label: 'Leuchtgrotte', sub: engel() ? 'Michi leuchtet' : 'Michi kennt eine Abkürzung', art: fig('michi', { kind: G.P.michi || 'wichtel' }, '-100 -270 200 290'), set: { path: 'grotte' }, next: 'mG' }]
    },
    mK: { scene: 'perlenmeer', grey: true, cast: () => [...all(), FIPS({ mood: 'happy' }, 960, 520)], say: 'Hui, Fips saust mit dir durch den Korallenwald! Eren hält sich gut fest: «eren|Juhuu! Schneller, Fips!» An jeder Koralle hängt ein Rätsel. Und welcher Schatten gehört zu welchem Meerestier?', tasks: ['shadow', 'minus', 'quiz'], base: 3, next: 'mKok' },
    mKok: { type: 'item', kind: 'sword', id: 'koralle', scene: 'perlenmeer', grey: true, cast: () => [...cheer(), FIPS({ mood: 'happy' })], say: 'Zwischen den Korallen glitzert etwas Rosarotes. Das ist das Korallenschwert!', next: 'm6' },
    mG: {
      scene: 'grotte', cast: () => all(),
      say: () => engel()
        ? 'In der Grotte ist es stockdunkel. Da leuchtet das Engelchen Michi ganz hell, und die Leuchtquallen leuchten mit! Eren flüstert: «eren|Gut, dass Michi dabei ist. Allein hätte ich ein bisschen Angst.» Führe Fips durch das Labyrinth.'
        : 'In der Grotte ist es dunkel. Der Wichtel Michi flüstert: «michi|Ich kenne eine Abkürzung!» Eren flüstert: «eren|Gut, dass Michi dabei ist. Allein hätte ich ein bisschen Angst.» Führe Fips durch das Labyrinth.',
      tasks: () => engel() ? ['maze', 'missing', 'maze'] : ['maze', 'missing'], base: () => engel() ? 3 : 2, next: 'mGok'
    },
    mGok: { type: 'chest', coins: 6, scene: 'grotte', cast: () => cheer(), say: 'Am Ende der Grotte steht eine alte Schatzkiste. Eren ruft: «eren|Mach schnell auf, Maxi!» Tippe darauf und mach sie auf!', next: 'm6' },
    m6: { scene: 'perlenmeer', grey: true, cast: () => [...all(), BOSS('kunibert', { mood: 'juggle' })], say: 'Da ist Krake Kunibert! Er jongliert ohne Pause mit Muscheln, mit allen acht Armen. Er weint: «kunibert|Ich bin so müde, aber ich kann nicht aufhören!» Eren sagt leise: «eren|Der arme Kunibert. Wir helfen ihm, Maxi!» Maxi, jede Lösung schickt einen Zauberfunken. Dann wird Kunibert ruhiger.', next: 'mBoss' },
    mBoss: {
      type: 'boss', gen: 'kunibert', scene: 'perlenmeer', grey: true, tasks: ['plus', 'fish', 'minus', 'odd', 'missing', 'quiz'], base: 5, next: 'mSpell',
      cast: o => [...all(), BOSS('kunibert', { mood: o.mood === 'angry' ? 'juggle' : 'tired' })],
      mid: () => ({
        say: `Huch! Kunibert wirft alle Muscheln durcheinander! Soll ${pn()} sie auffangen? Oder hältst du deinen Schild hoch?`,
        opts: [
          { label: `${pn()} hilft`, sub: 'nächster Funke doppelt', art: petArt(G.P.pet), v: 'pet', res: `${pn()} fängt die Muscheln auf. Der nächste Zauberfunke wird doppelt stark!` },
          { label: 'Schild hoch', sub: '3 Edelsteine', art: A.item('shield', G.P.eq.shield), v: 'shield', res: 'Die Muscheln prallen an deinem Schild ab und glitzern. Dafür bekommst du drei Edelsteine!' }]
      })
    },
    mSpell: { type: 'spell', phrase: 'Blubber, blubber, Ruhe-Meer!', words: ['blubber', 'ruhe', 'meer', 'ruhemeer'], scene: 'perlenmeer', grey: true, cast: () => [...all(), BOSS('kunibert', { mood: 'tired' })], say: 'Jetzt der Zauberspruch! Ruf ganz laut: Blubber, blubber, Ruhe-Meer!', next: 'mWin' },
    mWin: { scene: 'perlenmeer', cast: () => [...all(), BOSS('kunibert', { mood: 'rest' })], fx: 'bubbles', say: 'Kunibert legt alle acht Arme hin und liegt ganz still im Sand. Die Perlen fangen wieder an zu leuchten. Es ist ganz ruhig. Nach einer Weile sagt Kunibert: «kunibert|Oh, jetzt habe ich eine Idee!»', next: 'mIdea' },
    mIdea: { scene: 'perlenmeer', cast: () => [...cheer(), BOSS('kunibert', { mood: 'happy' })], sticker: 'kunibert', say: 'Kunibert ruft: «kunibert|Ich baue ein Schloss aus Muscheln!» Siehst du? Als er ganz still war, kam die Idee von ganz allein.', next: 'mFeel' },
    mFeel: { type: 'feel', who: 'Kunibert', opts: ['muede', 'froh'], ans: 'froh', scene: 'perlenmeer', cast: () => [...all(), BOSS('kunibert', { mood: 'happy' })], why: 'Er hat sich ausgeruht und baut fröhlich sein Muschelschloss.', next: 'mTwist' },
    mTwist: { scene: 'strand', grey: true, cast: () => [...all(), ['ship', 260, 455, .5, { flag: '#d33' }, false, 'ship']], fx: 'swirl', say: 'Oh nein! Ein Strudel! Er zieht Maxi nach unten. Eren ruft: «eren|Maxi! Halt dich fest!» Doch plötzlich wird ein Seil herabgelassen. Oben schaukelt ein Schiff mit roter Flagge.', next: 'mAnni' },
    mAnni: {
      scene: 'strand', cast: () => [...cheer(), ['ship', 260, 455, .5, { flag: '#d33' }, false, 'ship']], pset: { anni: true }, sticker: 'anni',
      say: 'Auf dem Schiff steht Ritterin Anni! Sie ruft: «anni|Halt dich fest! Ich habe gezählt: Noch drei Sekunden, und du wärst weg gewesen!» Anni hat ein Fernrohr, ein eigenes Schiff, und sie liebt Zahlen. Sie zählt einfach alles. «anni|Ich sehe vierunddreißig Möwen!» Eren staunt: «eren|Ein eigenes Schiff? Darf ich auch mal steuern?» Anni kommt mit euch, und bei Mathe-Aufgaben gibt sie dir Tipps.', next: 'mStar'
    },
    mStar: { type: 'star', n: 1, scene: 'strand', cast: () => cheer(), say: 'Fips bringt etwas Glitzerndes aus der Tiefe: das erste Stück vom Fantasie-Stern! Eren jubelt: «eren|Das erste Stück! Jetzt fehlen nur noch zwei!»', next: 'mItem' },
    mItem: { type: 'item', kind: 'shield', id: 'muschel', scene: 'strand', cast: () => [...cheer(), FIPSB({ mood: 'happy' })], say: 'Und Kunibert schenkt dir zum Dank den Muschelschild! Er schützt dich im Bosskampf vor dem Strudel.', next: 'mEnd' },
    mEnd: { type: 'end', camp: 'meer', scene: 'strand', cast: () => [...cheer(), FIPSB({ mood: 'happy' })], say: 'Das Perlenmeer leuchtet wieder, und Anni ist jetzt eure Freundin. Ihr Schiff bringt euch zum nächsten Land! Fips ruft: «fips|Danke, Ritter Maxi! Tschüss, tschüss!»' },

    /* ================= EISFJORD ================= */
    w1: { scene: 'eisfjord', grey: true, cast: () => [...all(), ['ship', 960, 600, .5, {}, false, 'ship']], say: 'Mit Annis Schiff segelt ihr in den kalten Norden. Es schneit! Brrr. Anni steht am Steuer und zählt die Schneeflocken. Eren zittert: «eren|Brrr! Meine Zähne klappern: klapper, klapper!»', next: 'w3' },
    w3: { scene: 'eisfjord', grey: true, cast: () => all(), say: 'Da oben steht der Wikingerpalast. Es poltert und singt ohne Ende. Aber die Tür ist mit Runen verschlossen! Eren ruft: «eren|Ich liebe Geheimcodes! Los, Maxi!» Knacke den Geheimcode.', tasks: ['rune', 'plus', 'rune'], base: 3, next: 'w4' },
    w4: { scene: 'halle', grey: true, cast: () => [...all(), BOSS('harald', { mood: 'party' }), ['viking', 1110, 630, .7, { c: '#3f6fc6' }, true, 'v1']], say: 'Im Palast feiern König Harald Hornbart und seine Wikinger. Wegen des Zaubers müssen sie Tag und Nacht feiern und singen. Darum ist das Nordlicht am Himmel erloschen. König Harald singt: «harald|Hoho! Feiern, feiern, immer feiern!»', next: 'w5' },
    w5: { scene: 'halle', grey: true, fx: 'dance', cast: () => [...all(), BOSS('harald', { mood: 'party' })], say: 'Oh nein! Ritter Eren hört die laute Musik und tanzt plötzlich mit. Eren ruft: «eren|Hilfe! Meine Füße tanzen von ganz allein!» Er kann nicht mehr aufhören. Eren ist selbst verzaubert. Maxi und Anni müssen ihn mit Rätseln befreien.', tasks: ['mal', 'upper', 'waage'], base: 3, next: 'w6' },
    w6: { scene: 'halle', grey: true, cast: () => [...all(), BOSS('harald', { mood: 'party' })], say: 'Geschafft! Eren hört auf zu tanzen. Er wird ganz rot und schaut auf seine Füße. Maxi legt ihm den Arm um die Schulter: Das kann jedem passieren! Eren murmelt: «eren|Danke, Maxi. Du bist mein bester Freund.»', next: 'wFeel' },
    wFeel: { type: 'feel', who: 'Ritter Eren', opts: ['verlegen', 'froh'], ans: 'verlegen', scene: 'halle', grey: true, cast: () => all(), why: 'Er schämt sich ein bisschen, weil er nicht aufhören konnte zu tanzen.', next: 'w7' },
    w7: {
      scene: 'eisfjord', grey: true, cast: () => all(),
      say: 'Die Wikinger wollen etwas mit euch spielen. Spielst du mit ihnen Schatzsuche im Schnee? Oder baust du mit ihnen ein Schiff aus Formen? Eren sagt: «eren|Beides klingt toll. Du darfst entscheiden, Maxi!»',
      choices: () => [
        { label: 'Schatzsuche', sub: 'im Schnee', art: A.obj('kiste'), set: { path: 'schatz' }, next: 'wS' },
        { label: 'Schiff bauen', sub: 'aus Formen', art: A.word('SCHIFF') || A.icon.star, set: { path: 'schiff' }, next: 'wB' }]
    },
    wS: { scene: 'eisfjord', grey: true, cast: () => all(), say: 'Im Schnee sind Schätze vergraben. Für jeden Schatz gibt es ein Rätsel! Eren buddelt schon los: «eren|Ich glaube, hier ist etwas!»', tasks: ['zehner', 'diff', 'quiz'], base: 3, next: 'wSok' },
    wSok: { type: 'item', kind: 'sword', id: 'eis', scene: 'eisfjord', grey: true, cast: () => cheer(), say: () => engel() ? 'Das Engelchen Michi leuchtet über den Schnee, und da funkelt es: das Eisschwert!' : 'Der Wichtel Michi buddelt flink im Schnee und ruft: «michi|Ich hab was!» Das Eisschwert!', next: 'w9' },
    wB: { scene: 'eisfjord', grey: true, cast: () => all(), say: 'Lege das Schiff aus Formen. Eren ruft: «eren|Ich halte das Segel fest!» Die Wikinger staunen!', tasks: ['build', 'mal', 'build'], base: 3, next: 'wBok' },
    wBok: { type: 'chest', coins: 6, scene: 'eisfjord', grey: true, cast: () => cheer(), say: 'König Haralds Wikinger bringen dir eine Schatzkiste aus dem Schnee. Tippe darauf!', next: 'w9' },
    w9: { scene: 'halle', grey: true, cast: () => [...all(), BOSS('harald', { mood: 'party' })], say: 'König Harald singt: «harald|Hoho! Wer mitfeiern will, muss meine Rätsel lösen!» Maxi, jede Lösung schickt einen Zauberfunken.', next: 'wBoss' },
    wBoss: {
      type: 'boss', gen: 'harald', scene: 'halle', grey: true, tasks: ['plus', 'minus', 'mal', 'memory', 'rune', 'quiz'], base: 5, next: 'wSpell',
      cast: o => [...all(), BOSS('harald', { mood: o.mood === 'angry' ? 'party' : 'calm' })],
      mid: () => ({
        say: 'König Harald trommelt so laut auf den Tisch, dass alle Becher hüpfen! Soll Anni dir helfen? Oder machst du allein weiter?',
        opts: [
          { label: 'Anni hilft', sub: 'nächster Funke doppelt', art: fig('anni', { pose: 'cheer', eq: G.P.annieq }, '-140 -360 280 380'), v: 'pet', res: 'Anni zählt laut mit, und alle werden ruhiger. Zusammen seid ihr doppelt stark!' },
          { label: 'Allein weiter', sub: '3 Edelsteine', art: fig('maxi', { pose: 'cheer', eq: G.P.eq }, '-130 -340 260 350'), v: 'shield', res: 'Du bist so mutig! Dafür bekommst du drei Edelsteine.' }]
      })
    },
    wSpell: { type: 'spell', phrase: 'Horn und Bart, jetzt ganz zart!', words: ['horn', 'bart', 'zart', 'ganz'], scene: 'halle', grey: true, cast: () => [...all(), BOSS('harald', { mood: 'calm' })], say: 'Jetzt der Zauberspruch! Ruf ganz laut: Horn und Bart, jetzt ganz zart!', next: 'wWin' },
    wWin: { scene: 'halle', cast: () => [...cheer(), BOSS('harald', { mood: 'calm' }), ['viking', 1110, 630, .7, { c: '#3f6fc6' }, true, 'v1']], fx: 'aurora', sticker: 'harald', say: 'Die Wikinger werden still. Sie sitzen am Feuer und schauen in die Flammen. Ein Wikinger sagt: «wiking|Wenn es still ist, kann ich mir Geschichten ausdenken!» Draußen leuchtet das Nordlicht wieder.', next: 'wStar' },
    wStar: { type: 'star', n: 2, scene: 'eisfjord', cast: () => cheer(), say: 'Im Nordlicht funkelt etwas: das zweite Stück vom Fantasie-Stern! Eren hüpft: «eren|Noch ein Stück! Jetzt fehlt nur noch eins!»', next: 'wItem' },
    wItem: { type: 'item', kind: 'helm', id: 'hoerner', also: ['shield', 'runen'], scene: 'halle', cast: () => [...cheer(), BOSS('harald', { mood: 'happy' })], say: 'König Harald schenkt dir einen Hörnerhelm und den Runen-Rundschild!', next: 'wEnd' },
    wEnd: { type: 'end', camp: 'wiking', scene: 'eisfjord', cast: () => [...cheer(), BOSS('harald', { mood: 'happy' })], say: 'Der Eisfjord leuchtet wieder im Nordlicht. König Harald winkt: «harald|Kommt bald wieder, dann erzählen wir uns Geschichten!»' },

    /* ================= ROMPOLIS ================= */
    r1: { scene: 'rompolis', grey: true, cast: () => all(), say: 'Willkommen in der Säulenstadt Rompolis! Hier gibt es weiße Säulen, Springbrunnen und bunte Mosaike. Aber alles ist kaputt und grau. Aus der Arena hört man: Wagenrennen, Wagenrennen, ohne Pause! Eren schüttelt den Kopf: «eren|Immer nur Rennen? Das ist ja anstrengend!»', next: 'r2' },
    r2: { scene: 'rompolis', grey: true, cast: () => all(), say: 'Das Stadttor ist mit römischen Zahlen beschriftet. Nur wer sie lesen kann, kommt hinein! Eren kratzt sich am Helm: «eren|Die sehen aus wie Striche und Buchstaben. Komisch!»', tasks: ['roman', 'coins', 'roman'], base: 3, next: 'r3' },
    r3: { scene: 'rompolis', grey: true, cast: () => [...all(), KATO({})], fx: 'fog', say: 'Im Nebel steht eine Gestalt in dunkler Rüstung. Ist das etwa Ritter Kato? Ist er wieder böse geworden? Eren stellt sich vor Maxi: «eren|Keine Angst, ich passe auf dich auf!»', next: 'r4' },
    r4: { scene: 'rompolis', grey: true, cast: () => [...all(), KATO({ mood: 'nice', item: 'book' })], sticker: 'kato', say: 'Nein! Kato lächelt: «kato|Ich habe den Babadook ausspioniert. Hier ist die Karte zu seinem Schattenturm. Ich bin jetzt euer Freund, und Freunde helfen sich!» Eren ruft: «eren|Danke, Kato! Du bist echt nett geworden.»', next: 'r6' },
    r6: {
      scene: 'rennbahn', grey: true, cast: () => all(),
      say: () => `Wie willst du den Zauber stoppen? Fährst du beim Wagenrennen mit${G.P.pet === 'horse' ? ', und Blitz zieht deinen Wagen' : ''}? Oder reparierst du das große Mosaik?`,
      choices: () => [
        { label: 'Wagenrennen', sub: G.P.pet === 'horse' ? 'Blitz zieht den Wagen' : 'Rechnen im Rennen', art: G.P.pet === 'horse' ? petArt('horse') : A.move('galoppieren'), set: { path: 'rennen' }, next: 'rR' },
        { label: 'Mosaik', sub: 'reparieren', art: A.mosaicTile ? A.mosaicTile('#e2433b', 'dot') : A.icon.star, set: { path: 'mosaik' }, next: 'rM' }]
    },
    rR: { scene: 'rennbahn', grey: true, cast: () => all(), say: () => `${G.P.pet === 'horse' ? 'Blitz zieht den Wagen, und ihr saust los!' : 'Ihr steigt auf einen Wagen und saust los!'} Eren ruft: «eren|Juhuu! Wir sind die Schnellsten!» In jeder Runde gibt es eine Aufgabe.`, tasks: ['plus', 'minus', 'sentence'], base: 3, next: 'rRok' },
    rRok: { type: 'chest', coins: 6, scene: 'rennbahn', grey: true, cast: () => cheer(), say: 'Im Ziel wartet eine Schatzkiste mit Goldtalern. Tippe darauf!', next: 'r7' },
    rM: { scene: 'rompolis', grey: true, cast: () => all(), say: 'Das große Mosaik hat Löcher. Eren ruft: «eren|Ich suche die roten Steinchen!» Setze die richtigen Steinchen ein und male den Schild gleich an!', tasks: ['mosaic', 'mirror', 'mosaic'], base: 3, next: 'rMok' },
    rMok: { type: 'item', kind: 'shield', id: 'roemer', scene: 'rompolis', grey: true, cast: () => cheer(), say: 'Hinter dem Mosaik steht ein langer roter Schild: der Römer-Langschild!', next: 'r7' },
    r7: { scene: 'rennbahn', grey: true, cast: () => [...all(), BOSS('nudelius', { mood: 'watch' })], say: 'Da sitzt Kaiser Nudelius. Er muss ohne Pause die Wagenrennen anschauen und darf nie aufstehen. Er seufzt: «nudelius|Ich will doch nur mal Pause machen!» Maxi, schick ihm Zauberfunken.', next: 'rBoss' },
    rBoss: {
      type: 'boss', gen: 'nudelius', scene: 'rennbahn', grey: true, tasks: ['mal', 'minus', 'plus', 'upper', 'swap', 'quiz'], base: 5, next: 'rSpell',
      cast: o => [...all(), BOSS('nudelius', { mood: o.mood === 'angry' ? 'watch' : 'calm' })],
      mid: () => ({
        say: `Ein Wagen saust ganz nah vorbei! Staub wirbelt hoch. Soll ${pn()} helfen? Oder hältst du deinen Schild hoch?`,
        opts: [
          { label: `${pn()} hilft`, sub: 'nächster Funke doppelt', art: petArt(G.P.pet), v: 'pet', res: `${pn()} pustet den Staub weg. Der nächste Funke wird doppelt stark!` },
          { label: 'Schild hoch', sub: '3 Edelsteine', art: A.item('shield', G.P.eq.shield), v: 'shield', res: 'Hinter deinem Schild bist du sicher. Dafür gibt es drei Edelsteine!' }]
      })
    },
    rSpell: { type: 'spell', phrase: 'Nudel, Nudel, Pause jetzt!', words: ['nudel', 'pause', 'jetzt', 'nudeln'], scene: 'rennbahn', grey: true, cast: () => [...all(), BOSS('nudelius', { mood: 'calm' })], say: 'Jetzt der Zauberspruch! Ruf ganz laut: Nudel, Nudel, Pause jetzt!', next: 'rWin' },
    rWin: { scene: 'rompolis', cast: () => [...cheer(), BOSS('nudelius', { mood: 'calm' })], fx: 'fountain', sticker: 'nudelius', say: 'Der Kaiser steht endlich auf. Er setzt sich an den Brunnen und schaut den Tropfen zu. Plitsch, platsch. Dann ruft er: «nudelius|Ich habe eine Idee! Wir bauen eine Stadt aus Nudeln!» Eren lacht: «eren|Mit einem Brunnen aus Tomatensoße!»', next: 'rFeel' },
    rFeel: { type: 'feel', who: 'Kaiser Nudelius', opts: ['froh', 'muede', 'wuetend'], ans: 'froh', scene: 'rompolis', cast: () => [...all(), BOSS('nudelius', { mood: 'happy' })], why: 'Er hat eine Pause gemacht und eine tolle Idee bekommen.', next: 'rStar' },
    rStar: { type: 'star', n: 3, scene: 'rompolis', cast: () => cheer(), say: 'Im Brunnen glitzert das letzte Stück vom Fantasie-Stern! Jetzt ist der Stern wieder ganz! Eren jubelt: «eren|Wir haben alle drei Stücke! Wir sind ein super Team!»', next: 'rItem' },
    rItem: { type: 'item', kind: 'helm', id: 'roemer', also: ['cape', 'rot'], scene: 'rompolis', cast: () => [...cheer(), BOSS('nudelius', { mood: 'happy' })], say: 'Der Kaiser schenkt dir einen Römerhelm mit rotem Federbusch und einen roten Umhang! Umhänge sind ganz neu in deiner Rüstkammer.', next: 'rEnd' },
    rEnd: { type: 'end', camp: 'rom', scene: 'rompolis', cast: () => [...cheer(), BOSS('nudelius', { mood: 'happy' })], say: 'Rompolis ist wieder bunt, und der Fantasie-Stern ist ganz. Er zeigt euch den Weg zum Schattenturm vom Babadook!' },

    /* ================= FINALE: SCHATTENTURM ================= */
    f1: { scene: 'grauland', cast: () => all(), say: 'Der Fantasie-Stern zeigt den Weg ins Grauland. Hier ist es still und leer, und alles ist grau. Ganz hinten steht der Schattenturm. Eren nimmt Maxis Hand: «eren|Hier ist es aber still. Gut, dass wir zusammen sind.»', next: 'f2' },
    f2: { scene: 'grauland', cast: () => all(), say: 'Das Tor vom Schattenturm öffnet sich nur, wenn man lange Wörter liest. Eren sagt: «eren|Du kannst schon so toll lesen, Maxi. Das schaffst du!»', tasks: ['readlong', 'readlong'], base: 2, next: 'f3' },
    f3: { scene: 'grauland', cast: () => [...all(), BOSS('babadook', { mood: 'yawn' }, 960, .85)], say: 'Da erscheint der Babadook. Er ist groß und weich und grau wie ein riesiges Kissen. Er gähnt riesige graue Wolken und ruft: «babadook|Uaaah! Ihr wollt meinen Zauber brechen? Dann langweilt ihr euch alle!» Eren flüstert: «eren|Keine Angst, Maxi. Der ist ja ganz weich, wie ein Kissen.»', sticker: 'babadook', next: 'fBoss' },
    fBoss: {
      type: 'boss', gen: 'babadook', scene: 'grauland', tasks: ['mathe', 'read', 'zehner', 'swap', 'shadow', 'mathe', 'endsound', 'bored'], base: 6, next: 'fRoom',
      cast: o => [...all(), BOSS('babadook', { mood: o.mood === 'angry' ? 'grumpy' : 'surprised' }, 960, .85)],
      mid: () => ({
        say: 'Der Babadook gähnt eine riesige graue Wolke! Alle werden müde. Soll Michi dir helfen? Oder machst du allein weiter?',
        opts: [
          { label: 'Michi hilft', sub: 'nächster Funke doppelt', art: fig('michi', { kind: G.P.michi || 'wichtel', pose: 'cheer' }, '-100 -270 200 290'), v: 'pet', res: engel() ? 'Das Engelchen Michi leuchtet die graue Wolke einfach weg!' : 'Der Wichtel Michi kitzelt die graue Wolke, bis sie lachen muss und verschwindet!' },
          { label: 'Allein weiter', sub: '3 Edelsteine', art: fig('maxi', { pose: 'cheer', eq: G.P.eq }, '-130 -340 260 350'), v: 'shield', res: 'Du bist so mutig! Dafür bekommst du drei Edelsteine.' }]
      })
    },
    fRoom: { scene: 'langeweile', cast: () => all(), say: 'Doch da schnipst der Babadook mit seinem schlabbrigen Arm. Wusch! Er sperrt alle in das Langeweile-Zimmer. Darin sind nur ein Stock, eine Kiste und eine Decke. Sonst nichts. Eren läuft hin und her und ruft: «eren|Hier gibt es ja gar nichts zu tun!» Anni zählt die Wände: «anni|Eins, zwei, drei, vier.» Und jetzt?', next: 'fMichi' },
    fMichi: {
      scene: 'langeweile', cast: () => [...PET(), ...MICHI({}), MX(), ...EREN(), ...ANNI()],
      say: 'Da setzt sich Michi hin. Er ist ganz still und sagt: «michi|Mir ist langweilig.» Eine Weile passiert gar nichts. Und dann ruft Michi: «michi|Die Kiste ist ein Schiff! Die Decke ist das Segel! Und der Stock ist ein Zauberstab!» Eren staunt: «eren|Michi, das ist eine super Idee! Ich bin der Kapitän!»', next: 'fIdeas'
    },
    fIdeas: { type: 'ideas', scene: 'langeweile', cast: () => cheer(), say: 'Mach mit! Was kann der Stock noch sein? Tippe auf ein Bild. Hier ist jede Idee richtig, und jede Idee macht einen hellen Fantasie-Funken!', next: 'fPause' },
    fPause: { type: 'boredom', scene: 'langeweile', cast: () => all(), say: 'Jetzt machen wir es wie Michi. Schließ eine Minute die Augen oder schau aus dem Fenster. Tu einfach gar nichts. Die Sanduhr zeigt dir, wann die Minute um ist. Danach erzählst du mir, was dir eingefallen ist.', next: 'fBodo' },
    fBodo: { scene: 'grauland', cast: () => [...cheer(), BOSS('babadook', { mood: 'melting' }, 960, .85)], fx: 'stars', say: 'Der Babadook staunt. Die vielen Fantasie-Funken fliegen zu ihm und wärmen ihn. Der graue Nebel fällt von ihm ab, Stück für Stück.', next: 'fBodo2' },
    fBodo2: { scene: 'grauland', cast: () => [...all(), ['bodo', 930, 632, .95, { mood: 'shy' }, false, 'gen']], sticker: 'bodo', say: 'Darunter steht ein Junge. Er heißt Bodo. Früher war ihm immer langweilig, und jedes Mal bekam er sofort etwas Lautes und Blinkendes. So hat er nie gemerkt, was passiert, wenn man die Langeweile eine Weile aushält. Bodo sagt leise: «bodo|Ich wusste nicht, dass Langeweile auch schön sein kann.»', next: 'fFeel' },
    fFeel: { type: 'feel', who: 'Bodo', opts: ['ueberrascht', 'froh', 'wuetend'], ans: ['ueberrascht', 'froh'], scene: 'grauland', cast: () => [...all(), ['bodo', 930, 632, .95, { mood: 'happy' }, false, 'gen']], why: 'Er staunt, wie schön die Ideen sind, und freut sich.', next: 'fFree' },
    fFree: { scene: 'castle', cast: () => [...cheer(), ['bodo', 930, 632, .95, { mood: 'happy' }, false, 'gen']], fx: 'stars', say: 'Bodo lässt alle Fantasie-Funken frei. Sie fliegen zurück zu allen Kindern im Land. Überall fangen Kinder wieder an zu malen, zu bauen und sich Geschichten auszudenken. Der graue Nebel ist weg! Eren ruft: «eren|Mir fallen schon wieder tausend Spiele ein!»', next: 'fFeast' },
    fFeast: {
      scene: 'feast', cast: () => [...PET({ pose: 'cheer' }), ...MICHI({ pose: 'cheer' }), MX({ pose: 'cheer' }), ['eren', 560, 618, .8, { pose: 'cheer' }, false, 'eren'], ['anni', 650, 618, .8, { pose: 'cheer', eq: G.P.annieq }, false, 'anni'], ['bodo', 760, 632, .8, { mood: 'happy' }, false, 'bodo'], ['kunibert', 880, 630, .45, { mood: 'happy' }, false, 'kb'], ['nudelius', 980, 625, .55, { mood: 'happy' }, false, 'nd'], ['harald', 1100, 625, .6, { mood: 'happy' }, true, 'hr'], ['kato', 300, 560, .45, { mood: 'nice', item: 'party' }, false, 'k'], ['hexe', 1000, 400, .35, { mood: 'happy' }, false, 'h'], ['greif', 870, 300, .3, { mood: 'happy' }, true, 'g'], ['oger', 1150, 640, .48, { mood: 'happy' }, true, 'o']],
      say: 'Zum Fest erfindet Bodo sein allererstes eigenes Spiel: Fantasie-Fangen! Und alle spielen mit: Kunibert, König Harald, Kaiser Nudelius, Ritter Kato und die Hexe, der Oger und der Greif. Michi lacht am lautesten. Eren umarmt Maxi: «eren|Das war unser allergrößtes Abenteuer!»', next: 'fSword'
    },
    fSword: { type: 'item', kind: 'sword', id: 'fantasie', scene: 'feast', cast: () => cheer(), say: 'Und weil du so mutig warst, bekommst du das Fantasie-Schwert. Es leuchtet in allen Farben!', next: 'fEnd' },
    fEnd: { type: 'end', camp: 'turm', scene: 'feast', cast: () => cheer(), say: 'Hurra! Die Fantasie ist zurück im ganzen Land. Und denk dran: Langeweile ist wie eine Tür. Wenn man kurz wartet und nichts tut, kommen die Ideen von ganz allein.' }
  };

  // Startknoten jeder Reise
  G.CAMP = { prolog: 'p1', meer: 'm1', wiking: 'w1', rom: 'r1', turm: 'f1' };
}
