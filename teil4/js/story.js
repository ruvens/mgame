/* Ritter Maxi 4 – Die Geister-Weihnacht.
   Knoten: scene, grey, cast, say, next | tasks+base | choices | type (boss, spell, feel, item, star, chest, map, end).
   Knoten-IDs beginnen mit dem Buchstaben ihrer Reise: p Prolog, s Geisterburg, t Geistertempel, k Geisterkönig, f Weihnachtsflug. */
{
  const G = window.G, A = window.ART;
  const { MX, PET, EREN, MICHI, ANNI } = G;
  const pn = () => G.petName();
  const fig = (f, o, vb) => A.figure(f, o, vb);
  const engel = () => G.P.michi === 'engel';
  // Gegenspieler und Gäste rechts auf der Bühne
  const BOSS = (f, o = {}, x = 975, s = .9, id = 'gen') => [f, x, 630, s, o, false, id];
  const SANTA = (o = {}, x = 900, s = .86) => ['santa', x, 628, s, o, false, 'santa'];
  const KOMET = (o = {}, x = 1080, s = .74) => ['rentier', x, 626, s, o, true, 'komet'];
  const HUSCH = (o = {}, x = 930, y = 400, s = .5, id = 'h1') => ['geist', x, y, s, o, false, id];
  const petArt = id => ({
    dragon: fig('dragon', { pose: 'cheer' }, '-110 -180 230 195'),
    kitten: fig('mimi', {}, '-90 -150 180 160'),
    horse: fig('horse', {}, '-120 -240 300 255')
  }[id]);
  const all = (o = {}) => [...PET(o.pose ? { pose: o.pose } : {}), ...MICHI(o.pose ? { pose: 'cheer' } : {}), MX(o), ...EREN(o.pose ? { pose: 'cheer' } : {}), ...ANNI(o.pose ? { pose: 'cheer' } : {})];
  const cheer = () => all({ pose: 'cheer' });
  const star = (x = 900, y = 110, s = 2) => () => `<g transform="translate(${x},${y}) scale(${s})" opacity=".95">${A.star ? A.star(3).replace(/^<svg[^>]*>|<\/svg>$/g, '') : ''}</g>`;

  // Was die Geister sagen, wenn ein Zauberfunke sie trifft (gewaltfrei)
  G.HIT = {
    rassel: ['Rasselrudi zuckt: «rassel|Huch! Das ist ja ganz warm und hell!»', 'Rasselrudi staunt: «rassel|Oh, meine Ketten klappern leiser.»', 'Rasselrudi kichert: «rassel|Hihi, das kitzelt am Bettlaken!»', 'Rasselrudi flüstert: «rassel|Ist es hier gerade ein bisschen heller?»'],
    flacker: ['Flacker hustet: «flacker|Pff, pff, ich kriege keine Puste mehr!»', 'Flacker staunt: «flacker|Oh, ein kleines Licht! Wie hübsch.»', 'Flacker blinzelt: «flacker|Das funkelt ja wie eine Kerze.»', 'Flacker seufzt: «flacker|So warm war mir lange nicht mehr.»'],
    geisterkoenig: ['König Huhubert brummt: «koenig|Huch! Meine Krone wackelt!»', 'König Huhubert staunt: «koenig|Oh, der Sturm wird ja kleiner.»', 'König Huhubert murmelt: «koenig|Das fühlt sich an wie ein warmer Kakao.»', 'König Huhubert kichert: «koenig|Hihi, ein Funke kitzelt meinen Umhang!»']
  };
  G.GENNAME = { rassel: 'Rasselrudi', flacker: 'Tempelgeist Flacker', geisterkoenig: 'König Huhubert' };

  const N = G.N = {
    /* ================= PROLOG: HEILIGABEND AUF MAXIS BURG ================= */
    p1: {
      scene: 'winterburg', fx: 'snow', cast: () => [...PET({ pose: 'cheer' }), MX({ pose: 'cheer' }), ...EREN({ pose: 'cheer' }), ...ANNI({ pose: 'cheer' })],
      say: 'Es ist Heiligabend auf Ritter Maxis Burg. Draußen fällt dicker Schnee, und drinnen duftet es nach Keksen. Ritter Eren und Ritterin Anni schmücken mit Maxi den Tannenbaum. Funki, Mimi und Blitz sind auch dabei. Eren lacht: «eren|Ich habe schon drei Kekse genascht. Pssst, nicht weitersagen!»', next: 'p2'
    },
    p2: {
      scene: 'winterburg', fx: 'snow', cast: () => [...all(), SANTA({ mood: 'worried' })], sticker: 'santa',
      say: 'Rumms! Etwas Großes plumpst durch den Kamin. Eine Wolke aus Ruß und Schnee! Und wer klettert heraus? Der Weihnachtsmann! Er klopft sich den Bart ab und ruft: «santa|Hohoho! Oje, oje, oje!» Eren staunt: «eren|Der echte Weihnachtsmann! Bei uns im Wohnzimmer!»', next: 'p3'
    },
    p3: {
      scene: 'winterburg', grey: true, cast: () => [...all(), SANTA({ mood: 'worried' })], extra: star(1000, 120, 1.6),
      say: 'Der Weihnachtsmann erzählt: «santa|Ein wilder Geistersturm ist durch den Himmel gebraust. Er hat meinen Schlitten umgepustet! Alle Geschenke sind ins Geisterland geflogen. Mein Rentier Komet ist weggeweht. Und der Weihnachtsstern ist in drei Stücke zerbrochen. Ohne den Stern finde ich den Weg zu den Kindern nicht!» Anni rechnet: «anni|Drei Stücke. Das schaffen wir!»', next: 'p4'
    },
    p4: {
      scene: 'winterburg', grey: true, fx: 'fog', cast: () => [...all(), HUSCH({ mood: 'boo' }, 960, 420, .55)],
      say: 'Da klappert das Fenster. Huuuu! Ein weißes Gespenst schwebt herein! Mimi versteckt sich unter dem Tisch, und Blitz schnaubt. Eren zieht sein Schwert und ruft: «eren|Halt! Wer bist du?» Das Gespenst ruft: «geist|Huhu!»', next: 'p5'
    },
    p5: {
      scene: 'winterburg', cast: () => [...cheer(), HUSCH({ mood: 'laugh' }, 960, 420, .55)], sticker: 'huschel',
      say: 'Doch dann kichert das Gespenst: «geist|Hihi! Hab ich euch erschreckt? Ich bin doch nur ein Huschel, ein kleiner Geist. Ich will helfen!» Der Huschel ist ganz klein und kuschelig wie ein Wattebausch. Eren steckt das Schwert weg: «eren|Puh! Ich hatte gar keine Angst. Na gut, ein winziges bisschen.»', next: 'pM'
    },
    pM: {
      scene: 'winterburg', cast: () => [...PET(), MX(), ['michi', 720, 642, .8, { kind: 'wichtel' }, false, 'w'], ['michi', 900, 642, .8, { kind: 'engel' }, false, 'e']],
      say: 'Und wer kommt da im Schlafanzug angetapst? Dein kleiner Bruder Michi! Er ruft: «michi|Ich will auch mit zu den Geistern!» Als was kommt Michi mit? Als Weihnachtswichtel oder als Weihnachtsengel?',
      choices: () => [
        { label: 'Wichtel', sub: 'findet Verstecktes', art: fig('michi', { kind: 'wichtel' }, '-100 -270 200 290'), michi: 'wichtel', next: 'pM2' },
        { label: 'Engelchen', sub: 'kann leuchten', art: fig('michi', { kind: 'engel' }, '-100 -270 200 290'), michi: 'engel', next: 'pM2' }]
    },
    pM2: {
      scene: 'winterburg', cast: () => cheer(),
      say: () => (engel() ? 'Michi setzt seinen Heiligenschein auf. Er leuchtet wie eine kleine Kerze.' : 'Michi zieht seine rote Zipfelmütze tief ins Gesicht und kichert.') + ' Und diesmal kommen alle drei Tiere mit: Mimi sieht im Dunkeln, Funki macht Licht, und Blitz ist schnell wie der Wind. Eren ruft: «eren|Alle zusammen! So macht das am meisten Spaß.»', next: 'pCoin'
    },
    pCoin: {
      scene: 'winterburg', cast: () => all(),
      say: 'Auf dieser Reise sammelst du wieder Goldtaler! Löst du ein Rätsel gleich beim ersten Mal, bekommst du zwei Taler. Beim zweiten Mal einen. Bei einer falschen Antwort rollt ein Taler weg. Plumps! Aber wenn du dreimal hintereinander richtig rätst, kommt er zurück.', next: 'p6'
    },
    p6: { scene: 'winterburg', grey: true, cast: () => [...all(), SANTA({ mood: 'happy' })], say: 'Schau, das ist die Landkarte vom Geisterland. Die Geisterburg, der Geistertempel und ganz oben die Burg vom Geisterkönig. In jedem Ort liegt ein Stück vom Weihnachtsstern. Der Weihnachtsmann sagt: «santa|Ich repariere inzwischen meinen Schlitten. Viel Glück, ihr tapferen Ritter!» Los geht es zur Geisterburg!', type: 'map' },

    /* ================= GEISTERBURG ================= */
    s1: { scene: 'geisterburg', grey: true, fx: 'fog', cast: () => all(), say: 'Da steht sie: die Geisterburg. Der Mond scheint, eine Eule ruft schuhu, und die Fenster sind schwarz. Hier sieht man fast nichts. Aber Mimi sieht im Dunkeln! Heute gibt Mimi dir Tipps. Eren flüstert: «eren|Hu, ist das gruselig hier. Bleibst du dicht bei mir, Maxi?»', next: 's2' },
    s2: { scene: 'geisterburg', grey: true, cast: () => [...all(), HUSCH({ mood: 'happy' }, 950, 410)], say: 'Vor der Tür sitzen Spinnen in ihren Netzen. Aber keine Angst: Sie halten kleine Rätsel in den Beinen. Der Huschel ruft: «geist|Wer alle Rätsel löst, darf hinein!» Zähl gut mit!', tasks: ['count', 'first', 'plus'], base: 3, next: 's3' },
    s3: { type: 'item', kind: 'helm', id: 'geweih', scene: 'geisterburg', grey: true, cast: () => [...cheer(), HUSCH({ mood: 'laugh' }, 950, 410)], say: 'Neben der Tür hängt ein Helm mit einem Rentiergeweih aus Gold! Der Huschel kichert: «geist|Den hat der Weihnachtsmann mal hier vergessen.» Eren ruft: «eren|Damit siehst du aus wie Komet!»', next: 's4' },
    s4: {
      scene: 'geisterburg', grey: true, cast: () => all(),
      say: () => `Zwei Wege führen in die Burg. Gehst du durch das große Tor, das so laut quietscht? Oder suchst du den Geheimgang? ${engel() ? 'Das Engelchen Michi kann im Gang leuchten.' : 'Der Wichtel Michi findet bestimmt die geheime Tür.'}`,
      choices: () => [
        { label: 'Knarrtor', sub: 'quiiietsch!', art: A.obj('glocke'), set: { path: 'tor' }, next: 'sT' },
        { label: 'Geheimgang', sub: engel() ? 'Michi leuchtet' : 'Michi findet die Tür', art: fig('michi', { kind: G.P.michi || 'wichtel' }, '-100 -270 200 290'), set: { path: 'gang' }, next: 'sG' }]
    },
    sT: { scene: 'spukhalle', grey: true, cast: () => all(), say: 'Quiiiietsch! Das Tor geht auf. Eren hält sich die Ohren zu: «eren|Uiii, das klingt wie eine Katze mit Schnupfen!» Mimi miaut beleidigt. Drinnen hängen Bilder, und die Augen auf den Bildern bewegen sich. Aber es sind nur Huschel, die Verstecken spielen!', tasks: ['memory', 'minus', 'quiz'], base: 3, next: 'sTok' },
    sTok: { type: 'item', kind: 'sword', id: 'zuckerstange', scene: 'spukhalle', grey: true, cast: () => [...cheer(), HUSCH({ mood: 'laugh' }, 960, 420)], say: 'Hinter einem Bild steckt etwas Rot-Weißes. Das Zuckerstangen-Schwert! Es duftet nach Pfefferminz. Eren schnuppert: «eren|Mmh! Darf ich mal dran lecken?»', next: 's6' },
    sG: {
      scene: 'geisterburg', grey: true, cast: () => all(),
      say: () => engel()
        ? 'Das Engelchen Michi leuchtet ganz hell. Da ist eine kleine Tür im Efeu! Dahinter ist ein dunkler Gang. Eren flüstert: «eren|Gut, dass Michi dabei ist.» Hilf Mimi durch den Geheimgang.'
        : 'Der Wichtel Michi klopft an die Mauer. Klopf, klopf, hohl! Er ruft: «michi|Hier ist eine Geheimtür!» Eren flüstert: «eren|Michi, du bist ein super Wichtel.» Hilf Mimi durch den Geheimgang.',
      tasks: () => engel() ? ['maze', 'missing', 'maze'] : ['maze', 'missing'], base: () => engel() ? 3 : 2, next: 'sGok'
    },
    sGok: { type: 'chest', coins: 6, scene: 'spukhalle', grey: true, cast: () => cheer(), say: 'Am Ende vom Gang steht eine verstaubte Truhe mit einer roten Schleife. Eren ruft: «eren|Ein Geschenk für uns?» Tippe darauf und mach sie auf!', next: 's6' },
    s6: { scene: 'spukhalle', grey: true, fx: 'fog', cast: () => [...all(), BOSS('rassel', { mood: 'rattle' })], sticker: 'rassel', say: 'Rassel, rassel, klirr! Da kommt ein großes Gespenst mit langen Ketten. Das ist Rasselrudi! Er heult: «rassel|Huuuu! Geht weg! Das ist meine Burg!» Eren versteckt sich hinter Maxi: «eren|Ich bin nur hier hinten, um aufzupassen. Ehrlich!» Maxi, jede Lösung schickt einen warmen Zauberfunken.', next: 'sBoss' },
    sBoss: {
      type: 'boss', gen: 'rassel', scene: 'spukhalle', grey: true, tasks: ['plus', 'read', 'minus', 'shadow', 'odd', 'quiz'], base: 5, next: 'sSpell',
      cast: o => [...all(), BOSS('rassel', { mood: o.mood === 'angry' ? 'rattle' : 'calm' })],
      mid: () => ({
        say: 'Huch! Rasselrudi wirbelt seine Ketten durch die Luft. Klirr, klirr! Soll Mimi helfen? Oder hältst du deinen Schild hoch?',
        opts: [
          { label: 'Mimi hilft', sub: 'nächster Funke doppelt', art: petArt('kitten'), v: 'pet', res: 'Mimi springt hoch und spielt mit den Ketten wie mit einem Wollknäuel. Der nächste Funke wird doppelt stark!' },
          { label: 'Schild hoch', sub: '3 Edelsteine', art: A.item('shield', G.P.eq.shield), v: 'shield', res: 'Die Ketten klimpern an deinem Schild. Dafür bekommst du drei Edelsteine!' }]
      })
    },
    sSpell: { type: 'spell', phrase: 'Rassel nicht, hier ist Licht!', words: ['rassel', 'licht', 'hier', 'nicht'], scene: 'spukhalle', grey: true, cast: () => [...all(), BOSS('rassel', { mood: 'calm' })], say: 'Jetzt der Zauberspruch! Ruf ganz laut: Rassel nicht, hier ist Licht!', next: 'sWin' },
    sWin: { scene: 'spukhalle', fx: 'candles', cast: () => [...all(), BOSS('rassel', { mood: 'scared' })], say: () => `In der Halle gehen alle Kerzen an. Rasselrudi lässt die Ketten fallen und flüstert: «rassel|Ich wollte euch gar nicht erschrecken. Ich habe nur so Angst im Dunkeln. Wenn ich rassle, fühle ich mich nicht so allein.» ${engel() ? 'Das Engelchen Michi leuchtet ihm ganz sanft ins Gesicht.' : 'Funki pustet ein kleines Feuerwölkchen in eine Laterne.'}`, next: 'sFriend' },
    sFriend: { scene: 'spukhalle', cast: () => [...cheer(), BOSS('rassel', { mood: 'happy' })], say: 'Maxi schenkt Rasselrudi eine leuchtende Laterne. Jetzt muss er nie wieder im Dunkeln sitzen! Rasselrudi strahlt: «rassel|Danke! Mit Licht ist meine Burg ja richtig gemütlich.» Eren klopft ihm auf die Schulter: «eren|Weißt du was? Ich habe auch manchmal Angst im Dunkeln.»', next: 'sFeel' },
    sFeel: { type: 'feel', who: 'Rasselrudi', opts: ['verlegen', 'wuetend'], ans: 'verlegen', scene: 'spukhalle', cast: () => [...all(), BOSS('rassel', { mood: 'calm' })], why: 'Er schämt sich ein bisschen, weil er Angst im Dunkeln hat. Aber das ist gar nicht schlimm.', next: 'sStar' },
    sStar: { type: 'star', n: 1, scene: 'spukhalle', cast: () => [...cheer(), BOSS('rassel', { mood: 'happy' })], say: 'Rasselrudi holt etwas Glitzerndes aus seiner Kettenkiste: das erste Stück vom Weihnachtsstern! Eren jubelt: «eren|Das erste Stück! Jetzt fehlen nur noch zwei!»', next: 'sItem' },
    sItem: { type: 'item', kind: 'shield', id: 'geist', scene: 'spukhalle', cast: () => [...cheer(), BOSS('rassel', { mood: 'happy' })], say: 'Und Rasselrudi schenkt dir zum Dank den Geisterschild! Er schützt dich im Geisterland vor einem verlorenen Taler.', next: 'sEnd' },
    sEnd: { type: 'end', camp: 'spuk', scene: 'geisterburg', cast: () => [...cheer(), BOSS('rassel', { mood: 'happy' })], say: 'In der Geisterburg leuchten jetzt alle Fenster. Rasselrudi winkt mit seiner Laterne: «rassel|Kommt mich bald wieder besuchen! Dann ist es hier ganz hell.»' },

    /* ================= GEISTERTEMPEL ================= */
    t1: { scene: 'tempel', grey: true, fx: 'snow', cast: () => all(), say: 'Hoch in den Schneebergen steht der Geistertempel. Früher brannten hier tausend Kerzen. Jetzt ist alles dunkel und still. Funki kann Kerzen anzünden! Heute gibt Funki dir Tipps. Eren flüstert: «eren|Es ist so still hier, ich höre mein Herz klopfen.»', next: 't2' },
    t2: { type: 'item', kind: 'helm', id: 'muetze', scene: 'tempel', grey: true, cast: () => [...cheer(), HUSCH({ mood: 'happy', hat: 'muetze' }, 960, 420)], say: 'Ein Huschel mit Zipfelmütze schwebt heran: «geist|Brrr, kalt hier oben! Hier, für deinen Kopf.» Er schenkt dir eine kuschelige Weihnachtsmütze. Eren lacht: «eren|Mit der Mütze siehst du aus wie der Weihnachtsmann!»', next: 't3' },
    t3: { scene: 'tempel', grey: true, cast: () => all(), say: 'Die Tempeltür ist mit geheimen Zeichen verschlossen. Jedes Zeichen ist ein Buchstabe. Eren reibt sich die Hände: «eren|Geheimcodes! Die liebe ich. Los, Maxi!»', tasks: ['rune', 'plus', 'rune'], base: 3, next: 't4' },
    t4: {
      scene: 'tempel', grey: true, cast: () => all(),
      say: 'Im Tempel gibt es zwei Wege nach oben. Über die wackelige Hängebrücke? Blitz ist ganz trittsicher. Oder durch die dunkle Laternenhalle? Funki kann die Laternen anzünden. Eren sagt: «eren|Du darfst entscheiden, Maxi!»',
      choices: () => [
        { label: 'Hängebrücke', sub: 'Blitz trägt dich', art: petArt('horse'), set: { path: 'bruecke' }, next: 'tB' },
        { label: 'Laternenhalle', sub: 'Funki macht Licht', art: petArt('dragon'), set: { path: 'laterne' }, next: 'tL' }]
    },
    tB: { scene: 'tempel', grey: true, cast: () => all(), say: 'Die Hängebrücke schaukelt im Wind. Blitz setzt einen Huf vor den anderen, ganz vorsichtig. Eren hält sich an Blitz fest: «eren|Nicht runterschauen, nicht runterschauen!» Auf jedem Brett steht eine Aufgabe.', tasks: ['zehner', 'diff', 'quiz'], base: 3, next: 'tBok' },
    tBok: { type: 'chest', coins: 6, scene: 'tempel', grey: true, cast: () => cheer(), say: 'Geschafft! Am Ende der Brücke steht eine Truhe voller Goldtaler. Eren ruft: «eren|Puh! Mein Bauch kribbelt noch.» Tippe darauf!', next: 't6' },
    tL: { scene: 'laternenhalle', grey: true, cast: () => all(), say: 'Funki pustet, und eine Laterne nach der anderen leuchtet. Die Fenster sind aus buntem Glas, aber es fehlen Stücke! Eren ruft: «eren|Ich halte die Laterne, und du suchst das richtige Stück!»', tasks: ['mosaic', 'mirror', 'mosaic'], base: 3, next: 'tLok' },
    tLok: { type: 'chest', coins: 6, scene: 'laternenhalle', cast: () => cheer(), say: 'Die bunten Fenster leuchten wieder! Darunter steht eine Truhe mit goldenen Glöckchen und Talern. Tippe darauf!', next: 't6' },
    t6: { scene: 'tempel', grey: true, cast: () => [...all(), BOSS('flacker', { mood: 'blow' })], sticker: 'flacker', say: 'Pfffff! Da ist der Tempelgeist Flacker. Er pustet jede Kerze aus, die er sieht. Er ruft: «flacker|Aus, aus, alle aus! Keine Kerze darf hier brennen!» Eren hält die Hand vor seine Laterne: «eren|Unsere Laterne kriegst du nicht!» Maxi, jede Lösung schickt einen warmen Zauberfunken.', next: 'tBoss' },
    tBoss: {
      type: 'boss', gen: 'flacker', scene: 'tempel', grey: true, tasks: ['minus', 'read', 'plus', 'memory', 'swap', 'quiz'], base: 5, next: 'tSpell',
      cast: o => [...all(), BOSS('flacker', { mood: o.mood === 'angry' ? 'blow' : 'calm' })],
      mid: () => ({
        say: 'Flacker holt ganz tief Luft und pustet einen eisigen Wind! Soll Funki helfen? Oder hältst du deinen Schild hoch?',
        opts: [
          { label: 'Funki hilft', sub: 'nächster Funke doppelt', art: petArt('dragon'), v: 'pet', res: 'Funki pustet ein warmes Feuerwölkchen dagegen. Der nächste Funke wird doppelt stark!' },
          { label: 'Schild hoch', sub: '3 Edelsteine', art: A.item('shield', G.P.eq.shield), v: 'shield', res: 'Hinter deinem Schild bleibt es warm. Dafür bekommst du drei Edelsteine!' }]
      })
    },
    tSpell: { type: 'spell', phrase: 'Kerzenschein, Licht soll sein!', words: ['kerzenschein', 'kerzen', 'licht', 'sein'], scene: 'tempel', grey: true, cast: () => [...all(), BOSS('flacker', { mood: 'calm' })], say: 'Jetzt der Zauberspruch! Ruf ganz laut: Kerzenschein, Licht soll sein!', next: 'tWin' },
    tWin: { scene: 'tempel', cast: () => [...all(), BOSS('flacker', { mood: 'sad' })], say: 'Flacker hört auf zu pusten. Er setzt sich hin und schaut auf eine kleine, kalte Kerze in seiner Hand. Er schnieft: «flacker|Meine eigene Kerze ist vor langer Zeit ausgegangen. Und ich wollte nicht, dass die anderen Kerzen heller sind als meine.»', next: 'tLight' },
    tLight: { scene: 'tempel', fx: 'candles', cast: () => [...cheer(), BOSS('flacker', { mood: 'happy' })], say: 'Da pustet Funki ganz vorsichtig auf Flackers Kerze. Pff! Ein kleines Flämmchen tanzt. Flacker strahlt: «flacker|Sie brennt wieder! Wir zünden alle zusammen an!» Und bald leuchten im Tempel tausend Kerzen. Eren flüstert: «eren|Ist das schön. Wie im Himmel.»', next: 'tFeel' },
    tFeel: { type: 'feel', who: 'Flacker', opts: ['traurig', 'froh', 'muede'], ans: 'froh', scene: 'tempel', cast: () => [...all(), BOSS('flacker', { mood: 'happy' })], why: 'Seine Kerze brennt wieder, und der ganze Tempel leuchtet.', next: 'tStar' },
    tStar: { type: 'star', n: 2, scene: 'tempel', cast: () => [...cheer(), BOSS('flacker', { mood: 'happy' })], say: 'Im Kerzenlicht funkelt etwas auf dem Altar: das zweite Stück vom Weihnachtsstern! Eren hüpft: «eren|Noch eins! Jetzt fehlt nur noch ein Stück!»', next: 'tItem' },
    tItem: { type: 'item', kind: 'shield', id: 'schneestern', scene: 'tempel', cast: () => [...cheer(), BOSS('flacker', { mood: 'happy' })], say: 'Flacker schenkt dir den Schneestern-Schild. Er glitzert wie frischer Schnee!', next: 'tEnd' },
    tEnd: { type: 'end', camp: 'tempel', scene: 'tempel', cast: () => [...cheer(), BOSS('flacker', { mood: 'happy' })], say: 'Der Geistertempel leuchtet wieder, so hell, dass man ihn vom ganzen Geisterland aus sieht. Flacker ruft: «flacker|Danke, Ritter Maxi! Fröhliche Weihnachten!»' },

    /* ================= BURG VOM GEISTERKÖNIG ================= */
    k1: { scene: 'geisterburg', grey: true, fx: 'snow', cast: () => all(), say: 'Ganz oben auf dem Geisterberg steht die Burg vom Geisterkönig. Um die Türme heult der Geistersturm. Blitz ist schnell wie der Wind und kennt den Weg! Heute gibt Blitz dir Tipps. Eren zieht seinen Schal fest: «eren|Hier hat der Sturm angefangen. Das spüre ich.»', next: 'k2' },
    k2: { scene: 'geisterburg', grey: true, cast: () => [...all(), KOMET({ mood: 'scared' })], sticker: 'komet', say: 'Da! Im Schnee steckt ein Rentier mit einem goldenen Stern zwischen dem Geweih. Das ist Komet! Er zittert: «komet|Hilfe! Der Sturm hat mich hierher geweht, und jetzt stecke ich fest.» Grabe Komet mit Rätseln frei!', tasks: ['count', 'sayword', 'plus'], base: 3, next: 'k3' },
    k3: { scene: 'geisterburg', grey: true, cast: () => [...cheer(), KOMET({ mood: 'happy' })], say: 'Komet ist frei! Er schüttelt sich den Schnee aus dem Fell und ruft: «komet|Danke, danke! Ich helfe euch, zum Geisterkönig zu kommen.» Eren streichelt ihn: «eren|Dein Fell ist so weich wie ein Kissen.»', next: 'k4' },
    k4: {
      scene: 'geisterburg', grey: true, cast: () => [...all(), KOMET({ mood: 'happy' })],
      say: 'Wie kommt ihr in die Burg? Fliegt ihr mit Komet hinauf zum höchsten Turm? Oder schleicht ihr durch die Geisterküche? Da backen die Huschel gerade Kekse!',
      choices: () => [
        { label: 'Fliegen', sub: 'mit Komet', art: fig('rentier', { mood: 'happy' }, '-170 -300 340 310'), set: { path: 'flug' }, next: 'kF' },
        { label: 'Geisterküche', sub: 'Kekse backen', art: A.obj('keks'), set: { path: 'kueche' }, next: 'kK' }]
    },
    kF: { scene: 'himmelsflug', cast: () => [...all(), KOMET({ mood: 'proud' })], say: 'Komet hebt ab, und ihr schwebt durch die Schneeflocken nach oben. Eren ruft: «eren|Juhuu! Wir fliegen! Ich kann die Sterne fast anfassen!» Auf jeder Wolke wartet ein Rätsel.', tasks: ['plus', 'pattern', 'quiz'], base: 3, next: 'kFok' },
    kFok: { type: 'chest', coins: 6, scene: 'himmelsflug', cast: () => cheer(), say: 'Auf dem Turm liegt ein Päckchen mit goldener Schleife. Darin sind Goldtaler! Tippe darauf!', next: 'k6' },
    kK: { scene: 'geisterkueche', cast: () => [...all(), HUSCH({ mood: 'happy', hat: 'muetze' }, 900, 430, .45), HUSCH({ mood: 'laugh', c: '#e8f0ff' }, 1080, 380, .4, 'h2')], say: 'In der Geisterküche duftet es nach Zimt. Die Huschel backen Kekse, und ihre Bettlaken sind voller Mehl. Ein Huschel ruft: «geist|Helft ihr uns? Wir brauchen genau die richtigen Zutaten!» Eren nascht schon wieder: «eren|Nur zum Probieren!»', tasks: ['waage', 'missing', 'count'], base: 3, next: 'kKok' },
    kKok: { type: 'item', kind: 'shield', id: 'lebkuchen', scene: 'geisterkueche', cast: () => cheer(), say: 'Aus dem Ofen kommt ein riesiger Lebkuchen in Schildform! Die Huschel schenken ihn dir: der Lebkuchenschild. Eren flüstert: «eren|Bitte nicht aufessen, Maxi!»', next: 'k6' },
    k6: { scene: 'thronsaal', grey: true, fx: 'swirl', cast: () => [...all(), BOSS('geisterkoenig', { mood: 'spooky' }, 975, .95)], sticker: 'koenig', say: 'Im Thronsaal ist es eiskalt. Auf dem Thron sitzt ein riesiger Geist mit einer silbernen Krone: König Huhubert! Er donnert: «koenig|Huuuuu! Wer wagt es, in meine Burg zu kommen?» Der Sturm wirbelt durch den Saal. Eren nimmt Maxis Hand: «eren|Zusammen schaffen wir das, Maxi.»', next: 'kBoss' },
    kBoss: {
      type: 'boss', gen: 'geisterkoenig', scene: 'thronsaal', grey: true, tasks: ['plus', 'read', 'minus', 'memory', 'endsound', 'bored'], base: 6, next: 'kSpell',
      cast: o => [...all(), BOSS('geisterkoenig', { mood: o.mood === 'angry' ? 'grumpy' : 'surprised' }, 975, .95)],
      mid: () => ({
        say: 'König Huhubert pustet einen Wirbelsturm aus Schnee! Soll Blitz dir helfen? Oder machst du allein weiter?',
        opts: [
          { label: 'Blitz hilft', sub: 'nächster Funke doppelt', art: petArt('horse'), v: 'pet', res: 'Blitz stellt sich vor dich und stampft mit dem Huf. Der Sturm hört sofort auf. Der nächste Funke wird doppelt stark!' },
          { label: 'Allein weiter', sub: '3 Edelsteine', art: fig('maxi', { pose: 'cheer', eq: G.P.eq }, '-130 -340 260 350'), v: 'shield', res: 'Du bist so mutig! Dafür bekommst du drei Edelsteine.' }]
      })
    },
    kSpell: { type: 'spell', phrase: 'Huhu, hallo, Weihnacht macht froh!', words: ['huhu', 'hallo', 'weihnacht', 'froh'], scene: 'thronsaal', grey: true, cast: () => [...all(), BOSS('geisterkoenig', { mood: 'surprised' }, 975, .95)], say: 'Jetzt der Zauberspruch! Ruf ganz laut: Huhu, hallo, Weihnacht macht froh!', next: 'kWin' },
    kWin: { scene: 'thronsaal', cast: () => [...all(), BOSS('geisterkoenig', { mood: 'sad' }, 975, .95)], say: 'Der Sturm wird still. König Huhubert lässt die Schultern hängen. Eine dicke Träne kullert ihm über die Wange. Er schnieft: «koenig|Jedes Jahr fliegt der Weihnachtsmann über meine Burg. Aber ich habe noch nie ein Geschenk bekommen. Da bin ich so wütend geworden, dass ich den Sturm gepustet habe.»', next: 'kGift' },
    kGift: { scene: 'thronsaal', fx: 'stars', cast: () => [...cheer(), BOSS('geisterkoenig', { mood: 'happy', present: true }, 975, .95)], say: () => `Da geht Michi zum König und gibt ihm ein Päckchen. ${engel() ? 'Das Engelchen Michi' : 'Der Wichtel Michi'} sagt: «michi|Das ist für dich. Ich habe dir ein Bild gemalt.» König Huhubert macht ganz große Augen. Er reißt das Papier auf und ruft: «koenig|Ein Geschenk! Für mich? Mein allererstes Geschenk!» Eren wischt sich eine Träne weg: «eren|Ich bin gar nicht gerührt. Ich hab nur Schnee im Auge.»`, next: 'kBack' },
    kBack: { scene: 'thronsaal', cast: () => [...cheer(), BOSS('geisterkoenig', { mood: 'happy', present: true }, 975, .95)], say: 'König Huhubert gibt alle Geschenke zurück, die der Sturm weggeweht hat. Ein ganzer Berg Päckchen! Er sagt leise: «koenig|Es tut mir leid. Darf ich vielleicht auch zum Weihnachtsfest kommen?» Maxi nickt: Na klar! Bei uns ist jeder willkommen.', next: 'kFeel' },
    kFeel: { type: 'feel', who: 'König Huhubert', opts: ['wuetend', 'froh', 'ueberrascht'], ans: ['froh', 'ueberrascht'], scene: 'thronsaal', cast: () => [...all(), BOSS('geisterkoenig', { mood: 'happy', present: true }, 975, .95)], why: 'Er hat sein allererstes Geschenk bekommen und darf mit zum Fest.', next: 'kStar' },
    kStar: { type: 'star', n: 3, scene: 'thronsaal', cast: () => [...cheer(), BOSS('geisterkoenig', { mood: 'happy' }, 975, .95)], say: 'Und in seiner Krone steckt das letzte Stück vom Weihnachtsstern! Er gibt es dir. Jetzt ist der Stern wieder ganz! Eren jubelt: «eren|Alle drei Stücke! Weihnachten ist gerettet!»', next: 'kItem' },
    kItem: { type: 'item', kind: 'helm', id: 'geisterkrone', scene: 'thronsaal', cast: () => [...cheer(), BOSS('geisterkoenig', { mood: 'happy' }, 975, .95)], say: 'König Huhubert schenkt dir zum Dank eine Geisterkrone. Sie schimmert silbern und ein bisschen durchsichtig!', next: 'kEnd' },
    kEnd: { type: 'end', camp: 'koenig', scene: 'thronsaal', cast: () => [...cheer(), BOSS('geisterkoenig', { mood: 'happy' }, 975, .95)], say: 'Der Geistersturm ist vorbei, und Komet und alle Geschenke sind wieder da. König Huhubert ruft: «koenig|Bis heute Abend beim Fest! Ich bringe Geisterkekse mit!»' },

    /* ================= FINALE: WEIHNACHTSFLUG ================= */
    f1: { scene: 'winterburg', fx: 'snow', cast: () => [...all(), ['schlitten', 950, 640, .6, { full: true, glow: true }, true, 'sl']], say: 'Zurück auf Maxis Burg wartet der Weihnachtsmann. Sein Schlitten ist repariert und voll mit Geschenken. Komet steht vorne, und der Weihnachtsstern leuchtet ihm den Weg. Der Weihnachtsmann ruft: «santa|Hohoho! Steigt ein, ihr Helden! Heute Nacht helft ihr mir!» Eren springt hinein: «eren|Ich will vorne sitzen!»', next: 'f2' },
    f2: { scene: 'himmelsflug', cast: () => [...all(), SANTA({ mood: 'laugh' }, 900, .7), KOMET({ mood: 'proud' }, 1085, .66)], say: 'Hui! Der Schlitten fliegt über die Dächer. Unten leuchten die Fenster. In jedem Haus wartet ein Kind. Der Weihnachtsmann ruft: «santa|Wohin gehört dieses Päckchen? Lies den Namen!» Zähl die Geschenke und lies die Zettel.', tasks: ['count', 'read', 'plus'], base: 3, next: 'f3' },
    f3: { scene: 'himmelsflug', fx: 'fog', cast: () => [...all(), HUSCH({ mood: 'boo' }, 900, 380), HUSCH({ mood: 'happy', hat: 'muetze' }, 1060, 320, .45, 'h2')], say: 'Huuu! Plötzlich wird es neblig, und weiße Gestalten fliegen neben dem Schlitten. Eren ruft: «eren|Gespenster!» Doch dann kichern sie. Es sind die Huschel! «geist|Wir helfen tragen!» Jeder Huschel nimmt ein Päckchen und saust zu einem Kamin.', tasks: ['memory', 'minus', 'sayword'], base: 3, next: 'f4' },
    f4: { scene: 'himmelsflug', cast: () => [...cheer(), SANTA({ mood: 'happy' }, 900, .7), KOMET({ mood: 'proud' }, 1085, .66)], say: 'Das letzte Päckchen ist geliefert! Alle Kinder bekommen ihre Geschenke. Der Weihnachtsmann lacht: «santa|Hohoho! So schnell war ich noch nie fertig!» Komet ruft: «komet|Und jetzt nach Hause, zum Fest!»', next: 'f5' },
    f5: {
      scene: 'weihnachtsfest', fx: 'snow', cast: () => [...PET({ pose: 'cheer' }), ...MICHI({ pose: 'cheer' }), MX({ pose: 'cheer' }), ['eren', 560, 618, .8, { pose: 'cheer', eq: G.P.ereneq }, false, 'eren'], ['anni', 645, 618, .8, { pose: 'cheer', eq: G.P.annieq }, false, 'anni'], ['santa', 760, 628, .72, { mood: 'laugh' }, false, 'santa'], ['rentier', 885, 626, .6, { mood: 'happy' }, true, 'komet'], ['geisterkoenig', 1010, 630, .6, { mood: 'happy' }, false, 'gk'], ['flacker', 1120, 630, .45, { mood: 'happy' }, false, 'fl'], ['rassel', 1180, 520, .4, { mood: 'happy' }, false, 'rr'], ['geist', 820, 330, .35, { mood: 'laugh', hat: 'muetze' }, false, 'h1'], ['geist', 1060, 300, .3, { mood: 'happy' }, false, 'h2']],
      say: 'Auf Maxis Burg ist ein riesiges Weihnachtsfest! Alle sind da: der Weihnachtsmann, Komet, Rasselrudi mit seiner Laterne, Flacker mit seiner Kerze, König Huhubert und alle Huschel. Funki, Mimi und Blitz tanzen um den Baum. Eren ruft: «eren|So ein schönes Fest gab es noch nie!»', next: 'f6'
    },
    f6: {
      scene: 'weihnachtsfest', cast: () => [...PET({ pose: 'cheer' }), ...MICHI({ pose: 'cheer' }), MX({ pose: 'cheer' }), ['eren', 560, 618, .8, { pose: 'cheer', eq: G.P.ereneq }, false, 'eren'], ['anni', 645, 618, .8, { pose: 'cheer', eq: G.P.annieq }, false, 'anni'], ['kato', 760, 622, .6, { mood: 'nice', item: 'party' }, false, 'k'], ['bodo', 850, 632, .6, { mood: 'happy' }, false, 'bo'], ['fips', 960, 420, .4, { mood: 'happy' }, true, 'fp'], ['kunibert', 1080, 630, .38, { mood: 'happy' }, true, 'kb'], ['nudelius', 960, 628, .5, { mood: 'happy' }, true, 'nd'], ['harald', 1160, 628, .55, { mood: 'happy' }, true, 'hr'], ['hexe', 1100, 380, .3, { mood: 'happy' }, true, 'hx'], ['greif', 860, 260, .26, { mood: 'happy' }, true, 'gr'], ['oger', 1190, 645, .35, { mood: 'happy' }, true, 'og']],
      say: 'Und es klopft immer weiter an der Tür! Ritter Kato kommt, Bodo, der Delfin Fips, Krake Kunibert, König Harald, Kaiser Nudelius, die Hexe, der Oger und der Greif. Alle Freunde von allen Abenteuern feiern zusammen! Anni zählt: «anni|Wir sind so viele, ich komme gar nicht mehr mit dem Zählen hinterher!»', next: 'f7'
    },
    f7: { scene: 'weihnachtsfest', fx: 'stars', cast: () => cheer(), extra: star(600, 70, 1.4), say: 'Jetzt kommt das Allerschönste. Maxi darf den Weihnachtsstern ganz oben auf den Baum setzen. Michi hält die Leiter fest. Der Stern funkelt, und alle sagen: «eren|Ooooh!» Der Weihnachtsmann flüstert: «santa|Jetzt leuchtet er für alle Kinder auf der ganzen Welt.»', next: 'fFeel' },
    fFeel: { type: 'feel', who: 'der Weihnachtsmann', opts: ['traurig', 'froh', 'wuetend'], ans: 'froh', scene: 'weihnachtsfest', cast: () => [...all(), SANTA({ mood: 'laugh' }, 900, .8)], why: 'Weihnachten ist gerettet, und alle feiern zusammen.', next: 'fSword' },
    fSword: { type: 'item', kind: 'sword', id: 'stern', also: ['cape', 'weihnacht'], scene: 'weihnachtsfest', cast: () => [...cheer(), SANTA({ mood: 'happy' }, 900, .8)], say: 'Und weil du so mutig warst, schenkt dir der Weihnachtsmann ein Sternenschwert und einen Weihnachtsumhang! Er sagt: «santa|Das hast du dir verdient, Ritter Maxi.»', next: 'fEnd' },
    fEnd: { type: 'end', camp: 'fest', scene: 'weihnachtsfest', cast: () => [...cheer(), SANTA({ mood: 'laugh' }, 900, .8)], say: 'Hurra! Weihnachten ist gerettet. Und denk dran: Auch wer gruselig aussieht, ist manchmal nur traurig oder allein. Ein bisschen Licht und ein kleines Geschenk machen ganz viel Freude. Fröhliche Weihnachten!' }
  };

  // Startknoten jeder Reise
  G.CAMP = { prolog: 'p1', spuk: 's1', tempel: 't1', koenig: 'k1', fest: 'f1' };
}
