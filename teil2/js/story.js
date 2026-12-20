/* Ritter Maxi – die Geschichten: Prolog, drei Generäle, Katos Burg.
   Knoten: scene, grey, cast, say, next | tasks+base | choices | type (boss, spell, feel, move, item, map, end). */
{
  const G = window.G, A = window.ART;
  const { MX, PET, EREN, MICHI } = G;
  const Mi = () => G.up(G.mi());
  const pn = () => G.petName();
  // Generäle und Kato auf der Bühne
  const GEN = (f, o = {}, x = 880, s = 1, id = 'gen') => [f, x, 622, s, o, false, id];
  const KATO = (o = {}) => ['kato', 880, 622, 1, o, false, 'gen'];
  const fig = (f, o, vb) => A.figure(f, o, vb);
  const petArt = id => ({
    dragon: fig('dragon', { pose: 'cheer' }, '-110 -180 230 195'),
    kitten: fig('mimi', {}, '-90 -150 180 160'),
    horse: fig('horse', {}, '-120 -240 300 255')
  }[id]);
  const all = (o = {}) => [...PET(o.pose ? { pose: o.pose } : {}), ...MICHI(o.pose ? { pose: 'cheer' } : {}), MX(o), ...EREN(o.pose ? { pose: 'cheer' } : {})];
  const cheer = () => all({ pose: 'cheer' });

  // Was die Generäle sagen, wenn ein Zauberfunke sie trifft (gewaltfrei, eher kitzelig)
  G.HIT = {
    hexe: ['Die Hexe kichert: Hihi, das kitzelt!', 'Die Hexe ruft: Oh, mein Hut wird ja ganz bunt!', 'Die Hexe staunt: Huch, mein Besen tanzt!', 'Die Hexe kichert: Hör auf, ich muss so lachen!'],
    oger: ['Der Oger brummt: Hui, mir wird ganz komisch!', 'Der Oger gähnt: Uaah, ich werde so müde.', 'Der Oger staunt: Oh, meine Füße kribbeln!', 'Der Oger brummt: Hihi, das kitzelt am Bauch!'],
    greif: ['Der Greif krächzt: Oh, meine Federn kribbeln!', 'Der Greif staunt: Huch, ich muss niesen!', 'Der Greif gurrt: Das fühlt sich ja ganz warm an!', 'Der Greif krächzt: Kraah, meine Flügel werden weich!'],
    kato: ['Ritter Kato ruft: Oh nein, mein böser Zauber wird schwächer!', 'Ritter Kato kichert: Hihi, das kitzelt!', 'Ritter Kato staunt: Huch, mein Helm wackelt!', 'Ritter Kato ruft: Das gibt es doch nicht! Du bist ja richtig gut!']
  };
  G.GENNAME = { hexe: 'Hexe Wanda', oger: 'Oger Olaf', greif: 'Greif Gustav', kato: 'Ritter Kato' };

  const N = G.N = {
    /* ================= PROLOG ================= */
    p1: { scene: 'castle', cast: () => [MX()], say: 'Das ist Ritter Maxi. Seit er die Buchstaben befreit hat, ist das Buchstabenland wieder schön und bunt. Jeden Abend lesen hier alle Geschichten, sogar Ritter Kato.', next: 'p2' },
    p2: {
      scene: 'night', cast: () => [MX(), ['kato', 1040, 560, .45, {}, false, 'gen'], ['hexe', 900, 520, .4, {}, false, 'h'], ['oger', 760, 590, .42, {}, false, 'o'], ['greif', 1110, 300, .4, {}, true, 'g']],
      say: 'Doch eines Nachts ist Ritter Kato wieder frech geworden! Er kommt mit seinen drei Generälen: der Hexe Wanda, dem Oger Olaf und dem Greif Gustav. Sie stehlen alle Farben, alle Edelsteine und alle Sterne!', next: 'p3'
    },
    p3: { scene: 'castle', grey: true, cast: () => [MX()], say: 'Jetzt ist alles grau und traurig. Aber Maxi ist mutig! Er will die Generäle wieder freundlich machen und alles zurückholen. Ganz ohne Streit, nur mit klugen Rätseln und Zaubersprüchen.', next: 'p4' },
    p4: {
      scene: 'meadow', cast: () => [MX(), ['dragon', 680, 615, .9, {}, false, 'd'], ['mimi', 860, 612, 1, {}, false, 'k'], ['horse', 1080, 618, .62, {}, true, 'h']],
      say: 'Für so ein großes Abenteuer brauchst du einen Freund. Wer kommt mit? Der kleine Drache Funki, das Kätzchen Mimi oder das schnelle Pferd Blitz?',
      choices: () => [
        { label: 'Drache Funki', art: petArt('dragon'), pet: 'dragon', next: 'p5' },
        { label: 'Kätzchen Mimi', art: petArt('kitten'), pet: 'kitten', next: 'p5' },
        { label: 'Pferd Blitz', art: petArt('horse'), pet: 'horse', next: 'p5' }]
    },
    p5: {
      scene: 'meadow', cast: () => [MX({ pose: 'cheer' }), ...PET({ pose: 'cheer' })],
      say: () => ({
        dragon: 'Der kleine Funki freut sich so sehr, dass er ein Feuerwölkchen pustet.',
        kitten: 'Das Kätzchen Mimi schnurrt und reibt sich an deinem Bein.',
        horse: 'Das Pferd Blitz wiehert fröhlich und stampft mit dem Huf.'
      }[G.P.pet]) + ` ${pn()} hilft dir bei jedem Rätsel. Wenn etwas schwer ist, hat ${pn()} immer einen Tipp für dich.`, next: 'pM'
    },
    pM: {
      scene: 'meadow', cast: () => [...PET(), MX(), ['michi', 700, 642, .8, { kind: 'wichtel' }, false, 'w'], ['michi', 880, 642, .8, { kind: 'engel' }, false, 'e']],
      say: 'Da kommt noch jemand angerannt! Das ist Michi, Maxis kleiner Bruder. Michi ruft: Ich will auch mit! Als was soll Michi mitkommen? Als kleiner Wichtel oder als Engelchen?',
      choices: () => [
        { label: 'Wichtel', sub: 'findet Verstecktes', art: fig('michi', { kind: 'wichtel' }, '-100 -270 200 290'), michi: 'wichtel', next: 'pM2' },
        { label: 'Engelchen', sub: 'kann leuchten', art: fig('michi', { kind: 'engel' }, '-100 -270 200 290'), michi: 'engel', next: 'pM2' }]
    },
    pM2: {
      scene: 'meadow', cast: () => [...PET({ pose: 'cheer' }), ...MICHI({ pose: 'cheer' }), MX({ pose: 'cheer' })],
      say: () => (G.P.michi === 'engel'
        ? 'Michi bekommt kleine weiße Flügel und einen goldenen Heiligenschein. Als Engelchen kann er ein bisschen schweben und ganz hell leuchten!'
        : 'Michi setzt seine rote Zipfelmütze auf. Als Wichtel ist er klein und flink und findet alles, was versteckt ist!') + ' Jetzt seid ihr ein richtiges Team.', next: 'p6'
    },
    p6: { scene: 'castle', grey: true, cast: () => all(), say: 'Schau mal, hier ist die Landkarte vom Buchstabenland. Jeder General hat ein eigenes Gebiet. Wohin reitest du zuerst? Tippe auf ein Gebiet!', type: 'map' },

    /* ================= HEXENWALD ================= */
    h1: { scene: 'hexenwald', grey: true, cast: () => all(), say: 'Willkommen im Hexenwald! Hier hat die Hexe Wanda alle Farben weggezaubert. Alles ist grau. Hör mal, da kichert jemand: Hihihi!', next: 'h2' },
    h2: {
      scene: 'hexenwald', grey: true, cast: () => [...all(), GEN('hexe', { mood: 'angry' }, 960, .7)],
      say: 'Die Hexe Wanda saust auf ihrem Besen vorbei und ruft: Meine Formen-Rätsel löst du nie! Zeig ihr, dass du Formen, Farben und Muster kennst!', tasks: ['shapes', 'pattern', 'shapes'], base: 3, next: 'h3'
    },
    h3: {
      scene: 'hexenwald', grey: true, cast: () => all(),
      say: 'Zwei Wege führen tiefer in den Wald. Gehst du über die wackelige Pilzbrücke? Oder durch die Höhle der Glühwürmchen?',
      choices: () => [
        { label: 'Pilzbrücke', sub: 'Reim-Frösche', art: A.obj ? A.obj('pilz') : A.icon.star, set: { path: 'pilz' }, next: 'hP' },
        { label: 'Glühwürmchen', sub: 'Leucht-Muster', art: A.obj ? A.obj('stern', { color: '#ffe066' }) : A.icon.star, set: { path: 'gluehw' }, next: 'hG' }]
    },
    hP: { scene: 'hexenwald', grey: true, cast: () => all(), say: 'Auf der Pilzbrücke sitzen kleine Reim-Frösche. Sie quaken: Quak! Nur wer reimen und zählen kann, darf hinüber!', tasks: ['rhyme', 'count', 'rhyme'], base: 3, next: 'hPok' },
    hPok: { type: 'item', kind: 'shield', id: 'regenbogen', scene: 'hexenwald', grey: true, cast: () => cheer(), say: () => G.P.michi === 'engel' ? 'Michi schwebt über die Pilze und ruft: Da unten glitzert was! Unter dem größten Pilz liegt der Regenbogenschild!' : 'Michi krabbelt flink unter den größten Pilz und ruft: Da glitzert was! Er findet den Regenbogenschild!', next: 'h4' },
    hG: { scene: 'hexenwald', grey: true, cast: () => all(), say: 'In der Höhle leuchten Glühwürmchen in bunten Mustern. Hilf ihnen, ihr Muster weiter zu leuchten!', tasks: ['pattern', 'sound', 'pattern'], base: 3, next: 'hGok' },
    hGok: { type: 'item', kind: 'sword', id: 'feuer', scene: 'hexenwald', grey: true, cast: () => cheer(), say: () => G.P.michi === 'engel' ? 'Die Glühwürmchen leuchten vor Freude, und das Engelchen Michi leuchtet mit. In dem hellen Licht seht ihr ganz hinten in der Höhle das Feuerschwert!' : 'Die Glühwürmchen leuchten vor Freude. Der Wichtel Michi entdeckt in einer Felsspalte das Feuerschwert!', next: 'h4' },
    h4: { type: 'move', kind: 'schleichen', n: 5, scene: 'hexenwald', grey: true, cast: () => all(), say: 'Psst! Die Hexe darf uns nicht hören. Steh auf und schleich ganz leise auf Zehenspitzen, wie eine Katze. Michi schleicht auch mit. Fünf Schritte!', next: 'h5' },
    h5: {
      scene: 'hexenwald', grey: true, cast: () => [...all(), GEN('hexe', { mood: 'angry' })],
      say: 'Da ist die Hexe Wanda! Sie ruft: Hihihi! Du willst meine Farben? Dann löse meine Rätsel! Maxi, jede Lösung schickt einen Zauberfunken los. Mit genug Funken wird die Hexe wieder lieb.', next: 'hBoss'
    },
    hBoss: {
      type: 'boss', gen: 'hexe', scene: 'hexenwald', grey: true, tasks: ['rhyme', 'first', 'say', 'sound', 'find'], base: 5, next: 'hSpell',
      cast: o => [...all(), GEN('hexe', o)],
      mid: () => ({
        say: `Huch! Die Hexe zaubert dicken grauen Nebel. Du kannst kaum noch etwas sehen! Soll ${pn()} den Nebel wegpusten? Oder hältst du deinen Schild hoch?`,
        opts: [
          { label: `${pn()} hilft`, sub: 'nächster Funke doppelt', art: petArt(G.P.pet), v: 'pet', res: `${pn()} pustet und wirbelt, bis der Nebel weg ist. Der nächste Zauberfunke wird doppelt stark!` },
          { label: 'Schild hoch', sub: '3 Edelsteine', art: A.item ? A.item('shield', G.P.eq.shield) : A.icon.shield, v: 'shield', res: 'Dein Schild glänzt so hell, dass der Nebel verschwindet. Dafür bekommst du drei Edelsteine!' }]
      })
    },
    hSpell: { type: 'spell', phrase: 'Hokus Pokus, Hexe lieb!', words: ['hokus', 'pokus', 'lieb', 'hexe', 'fokus'], scene: 'hexenwald', grey: true, cast: () => [...all(), GEN('hexe', { mood: 'sad' })], say: 'Jetzt kommt der große Zauberspruch! Ruf ganz laut: Hokus Pokus, Hexe lieb!', next: 'hWin' },
    hWin: { scene: 'hexenwald', cast: () => [...cheer(), GEN('hexe', { mood: 'happy' })], fx: 'rainbow', say: 'Puff! Ein Regenbogen funkelt durch den Wald, und alle Farben sind wieder da! Die Hexe Wanda lacht: Hihi, danke Maxi! Ich war nur so gemein, weil niemand mit mir spielen wollte.', next: 'hFeel' },
    hFeel: { type: 'feel', who: 'die Hexe Wanda', opts: ['froh', 'traurig'], ans: 'froh', scene: 'hexenwald', cast: () => [...all(), GEN('hexe', { mood: 'happy' })], why: 'Sie lacht und tanzt mit ihrem Besen.', next: 'hItem' },
    hItem: { type: 'item', kind: 'helm', id: 'stern', scene: 'hexenwald', cast: () => [...cheer(), GEN('hexe', { mood: 'happy' })], say: 'Die Hexe Wanda schenkt dir zum Dank etwas Besonderes: den Sternenhelm!', next: 'hEnd' },
    hEnd: { type: 'end', camp: 'hexe', scene: 'hexenwald', cast: () => [...cheer(), GEN('hexe', { mood: 'happy' })], say: 'Die Hexe Wanda ist jetzt deine Freundin. Beim großen Fest will sie unbedingt dabei sein. Der Hexenwald ist wieder bunt!' },

    /* ================= OGERHÖHLE ================= */
    o1: { scene: 'ogerhoehle', grey: true, cast: () => all(), say: 'Hier ist die Ogerhöhle. Der Oger Olaf hat alle Edelsteine gestohlen. Hörst du das? Bumm, bumm! Er poltert ganz hinten in der Höhle.', next: 'o2' },
    o2: { scene: 'ogerhoehle', grey: true, cast: () => all(), say: 'Auf dem Boden liegen ein paar Edelsteine, die der Oger verloren hat. Zähl sie und vergleiche, dann sammeln wir sie wieder ein!', tasks: ['count', 'compare', 'dots'], base: 3, next: 'o3' },
    o3: { scene: 'ogerhoehle', grey: true, set: { eren: true }, sticker: 'eren', cast: () => [...all({ pose: 'cheer' })], say: 'Da hörst du Schritte! Ein Ritter in grüner Rüstung kommt. Das ist Ritter Eren, Maxis bester Freund! Eren ruft: Ich helfe dir, Maxi. Zusammen sind wir stark!', next: 'o4' },
    o4: {
      scene: 'ogerhoehle', grey: true, cast: () => all(),
      say: 'Vor euch liegt ein unterirdischer See. Baut ihr ein Floß? Oder hüpft ihr über die Hüpfsteine?',
      choices: () => [
        { label: 'Floß bauen', sub: 'Plus-Rätsel', art: A.obj ? A.obj('stein', { color: '#a8642a' }) : A.icon.chest, set: { path: 'floss' }, next: 'oF' },
        { label: 'Hüpfsteine', sub: 'Hüpfen und Minus', art: A.move ? A.move('huepfen') : A.icon.star, set: { path: 'hops' }, next: 'oH' }]
    },
    oF: { scene: 'ogerhoehle', grey: true, cast: () => all(), say: 'Ihr baut ein Floß. Für jedes gelöste Rätsel kommt ein Holzstamm dazu!', tasks: ['add', 'size', 'add'], base: 3, next: 'o5' },
    oH: { type: 'move', kind: 'huepfen', n: 4, scene: 'ogerhoehle', grey: true, cast: () => all(), say: 'Hüpf mit! Spring viermal auf einem Bein, als ob du über Steine hüpfst!', next: 'oH2' },
    oH2: { scene: 'ogerhoehle', grey: true, cast: () => all(), say: 'Auf den Steinen sitzen Kröten. Jede Kröte hat ein Zahlenrätsel für dich.', tasks: ['sub', 'size', 'dots'], base: 3, next: 'o5' },
    o5: { type: 'item', kind: 'sword', id: 'kristall', scene: 'ogerhoehle', grey: true, cast: () => [...cheer(), ['chest', 820, 620, 1, { open: true }, false, 'chest']], say: 'Am Ufer steht eine alte Schatzkiste. Knarr! Darin funkelt das Kristallschwert!', next: 'o6' },
    o6: { type: 'move', kind: 'stampfen', n: 3, scene: 'ogerhoehle', grey: true, cast: () => all(), say: 'Der Boden wackelt, der Oger kommt! Stampf mit wie ein Oger: dreimal ganz fest mit den Füßen. Bumm, bumm, bumm!', next: 'o7' },
    o7: { scene: 'ogerhoehle', grey: true, cast: () => [...all(), GEN('oger', { mood: 'angry' })], say: 'Da sitzt der Oger Olaf auf einem Berg Edelsteine. Er brummt: Meine Steine! Die gebe ich nicht her! Maxi, jede Lösung schickt einen Zauberfunken los.', next: 'oBoss' },
    oBoss: {
      type: 'boss', gen: 'oger', scene: 'ogerhoehle', grey: true, tasks: ['sub', 'add', 'compare', 'count', 'sub'], base: 5, next: 'oSpell',
      cast: o => [...all(), GEN('oger', o)],
      mid: () => ({
        say: 'Der Oger brummt so laut, dass Steinchen von der Decke rieseln! Soll Ritter Eren dir helfen? Oder machst du allein weiter?',
        opts: [
          { label: 'Eren hilft', sub: 'nächster Funke doppelt', art: fig('eren', { pose: 'cheer' }), v: 'pet', res: 'Ritter Eren hält seinen Schild über euch. Zusammen seid ihr doppelt stark!' },
          { label: 'Allein weiter', sub: '3 Edelsteine', art: fig('maxi', { pose: 'cheer', eq: G.P.eq }, '-120 -330 240 340'), v: 'shield', res: 'Du bist so mutig! Dafür bekommst du drei Edelsteine.' }]
      })
    },
    oSpell: { type: 'spell', phrase: 'Schrumpel, schrumpel, klitzeklein!', words: ['schrumpel', 'klitzeklein', 'klein', 'schrumpf', 'rumpel'], scene: 'ogerhoehle', grey: true, cast: () => [...all(), GEN('oger', { mood: 'sad' })], say: 'Jetzt der Zauberspruch! Ruf ganz laut: Schrumpel, schrumpel, klitzeklein!', next: 'oWin' },
    oWin: { scene: 'ogerhoehle', cast: () => [...all(), GEN('oger', { mood: 'sad' }, 860, .45)], fx: 'shrink', say: 'Plopp! Der Oger Olaf schrumpft und schrumpft, bis er so klein ist wie ein Kätzchen. Alle Edelsteine leuchten wieder bunt. Der kleine Oger sitzt da und schnieft.', next: 'oFeel' },
    oFeel: { type: 'feel', who: 'der kleine Oger', opts: ['froh', 'traurig'], ans: 'traurig', scene: 'ogerhoehle', cast: () => [...all(), GEN('oger', { mood: 'sad' }, 860, .45)], why: 'Er schnieft und lässt den Kopf hängen.', next: 'oKind' },
    oKind: {
      scene: 'ogerhoehle', cast: () => [...all(), GEN('oger', { mood: 'sad' }, 860, .45)],
      say: () => (G.P.michi ? 'Michi flüstert: Der arme Oger ist ja jetzt noch kleiner als ich! ' : '') + 'Was machst du, damit der kleine Oger wieder froh wird? Schenkst du ihm einen Apfel? Oder nimmst du ihn in den Arm und tröstest ihn?',
      choices: () => [
        { label: 'Apfel schenken', art: A.obj ? A.obj('apfel') : A.icon.heart, set: { kind: 'apfel' }, next: 'oHappy' },
        { label: 'Trösten', art: `<span class="bigIco">${A.icon.heart}</span>`, set: { kind: 'trost' }, next: 'oHappy' }]
    },
    oHappy: {
      scene: 'ogerhoehle', cast: () => [...cheer(), GEN('oger', { mood: 'happy' }, 860, .45)],
      say: () => (G.S.choice.kind === 'apfel' ? 'Der kleine Oger mampft den Apfel und strahlt: Mmh, lecker!' : 'Der kleine Oger kuschelt sich an dich und lächelt.') + ' Er sagt: Danke, Maxi! Hier hast du alle Edelsteine zurück. Darf ich auch zum Fest kommen?', next: 'oEnd'
    },
    oEnd: { type: 'end', camp: 'oger', scene: 'ogerhoehle', cast: () => [...cheer(), GEN('oger', { mood: 'happy' }, 860, .45)], say: 'Der Oger Olaf ist jetzt dein Freund, und die Höhle funkelt wieder voller Edelsteine. Natürlich darf er zum großen Fest kommen!' },

    /* ================= GREIFENBERG ================= */
    g1: { scene: 'greifenberg', grey: true, cast: () => all(), say: 'Hoch oben auf dem Greifenberg wohnt der Greif Gustav. Er hat alle Sterne vom Himmel geholt. Darum ist der Himmel jetzt ganz dunkel und grau.', next: 'g2' },
    g2: { type: 'move', kind: 'gross', n: 3, scene: 'greifenberg', grey: true, cast: () => all(), say: 'Der Berg ist riesig! Mach dich groß wie der Greif: Streck die Arme hoch und stell dich auf die Zehenspitzen. Dreimal!', next: 'g3' },
    g3: { scene: 'greifenberg', grey: true, cast: () => all(), say: 'Auf dem Weg nach oben liegen Federn. Auf jeder Feder steht ein Buchstaben-Rätsel. Löse sie, dann geht es weiter!', tasks: ['find', 'size', 'first'], base: 3, next: 'g4' },
    g4: {
      scene: 'greifenberg', grey: true, cast: () => all(),
      say: () => `Über eine tiefe Schlucht führt eine wackelige Hängebrücke. Gehst du über die Brücke? Oder bringt dich ${pn()} hinüber?`,
      choices: () => [
        { label: 'Hängebrücke', sub: 'Unterschiede finden', art: A.move ? A.move('schleichen') : A.icon.star, set: { path: 'bruecke' }, next: 'gB' },
        { label: `Mit ${pn()}`, sub: 'Lese-Rätsel', art: petArt(G.P.pet), set: { path: 'pet' }, next: 'gP' }]
    },
    gB: { scene: 'greifenberg', grey: true, cast: () => all(), say: 'Auf der Brücke hängen Bilder. Wenn du die Unterschiede findest, hört die Brücke auf zu wackeln!', tasks: ['diff', 'read', 'diff'], base: 3, next: 'gBok' },
    gBok: { type: 'item', kind: 'helm', id: 'drache', scene: 'greifenberg', grey: true, cast: () => cheer(), say: 'Geschafft! Am Ende der Brücke liegt ein Helm mit kleinen Flügeln: der Drachenhelm!', next: 'g5' },
    gP: { scene: 'greifenberg', grey: true, cast: () => all(), say: () => `${pn()} bringt dich sicher hinüber. Unterwegs zeigt dir ${pn()} lustige Rätsel.`, tasks: ['diff', 'sayword', 'pattern'], base: 3, next: 'gPok' },
    gPok: { type: 'item', kind: 'shield', id: 'rot', scene: 'greifenberg', grey: true, cast: () => cheer(), say: () => `Drüben findet ${pn()} einen roten Schild mit einem goldenen Löwen. Das ist der Löwenschild!`, next: 'g5' },
    g5: { scene: 'greifenberg', grey: true, cast: () => [...all(), GEN('greif', { mood: 'angry' })], say: 'Ganz oben im Nest sitzt der Greif Gustav auf den Sternen. Er krächzt: Kraaah! Die Sterne glitzern so schön. Die gebe ich nicht her! Maxi, jetzt schicken wir Zauberfunken.', next: 'gBoss' },
    gBoss: {
      type: 'boss', gen: 'greif', scene: 'greifenberg', grey: true, tasks: ['read', 'first', 'dots', 'pattern', 'find'], base: 5, next: 'gSpell',
      cast: o => [...all(), GEN('greif', o)],
      mid: () => ({
        say: `Der Greif schlägt mit den Flügeln. Hui, ein starker Wind! Duckst du dich hinter deinen Schild? Oder hält ${pn()} dich fest?`,
        opts: [
          { label: `${pn()} hilft`, sub: 'nächster Funke doppelt', art: petArt(G.P.pet), v: 'pet', res: `${pn()} hält dich ganz fest. Zusammen seid ihr doppelt stark!` },
          { label: 'Hinter den Schild', sub: '3 Edelsteine', art: A.item ? A.item('shield', G.P.eq.shield) : A.icon.shield, v: 'shield', res: 'Hinter deinem Schild bist du sicher. Dafür bekommst du drei Edelsteine!' }]
      })
    },
    gSpell: { type: 'spell', phrase: 'Flieg, flieg, sei mein Freund!', words: ['flieg', 'freund', 'fliege', 'sei'], scene: 'greifenberg', grey: true, cast: () => [...all(), GEN('greif', { mood: 'angry' })], say: 'Jetzt der Zauberspruch! Ruf ganz laut: Flieg, flieg, sei mein Freund!', next: 'gWin' },
    gWin: { scene: 'greifenberg', cast: () => [...cheer(), GEN('greif', { mood: 'happy' })], fx: 'stars', say: 'Der Greif Gustav gurrt ganz sanft. Er sagt: Ich war so allein hier oben. Darum wollte ich die Sterne für mich haben. Willst du mein Freund sein?', next: 'gFeel' },
    gFeel: { type: 'feel', who: 'der Greif Gustav', opts: ['froh', 'wuetend'], ans: 'froh', scene: 'greifenberg', cast: () => [...all(), GEN('greif', { mood: 'happy' })], why: 'Er hat einen Freund gefunden und gurrt vor Freude.', next: 'gMove' },
    gMove: { type: 'move', kind: 'flattern', n: 5, scene: 'greifenberg', cast: () => [...cheer(), GEN('greif', { mood: 'happy' })], say: 'Der Greif will mit dir die Sterne zurück an den Himmel bringen. Flattere mit den Armen wie mit Flügeln. Michi flattert auch mit. Fünfmal!', next: 'gItem' },
    gItem: { type: 'item', kind: 'shield', id: 'feder', scene: 'greifenberg', cast: () => [...cheer(), GEN('greif', { mood: 'happy' })], say: 'Alle Sterne funkeln wieder am Himmel! Der Greif schenkt dir eine seiner goldenen Federn für einen neuen Schild: den Federschild!', next: 'gEnd' },
    gEnd: { type: 'end', camp: 'greif', scene: 'greifenberg', cast: () => [...cheer(), GEN('greif', { mood: 'happy' })], say: 'Der Greif Gustav ist jetzt dein Freund. Er will beim großen Fest über allen fliegen. Der Greifenberg leuchtet wieder!' },

    /* ================= KATOS BURG ================= */
    k1: {
      scene: 'cross', cast: () => [...all(), ['hexe', 700, 612, .5, { mood: 'happy' }, false, 'h'], ['oger', 800, 620, .3, { mood: 'happy' }, false, 'o'], ['greif', 1000, 360, .5, { mood: 'happy' }, true, 'g']],
      say: 'Alle drei Generäle sind jetzt deine Freunde! Nur Ritter Kato sitzt noch in seiner finsteren Burg. Die Hexe, der kleine Oger und der Greif winken dir zu: Viel Glück, Maxi!', next: 'k2'
    },
    k2: {
      scene: 'cross', cast: () => all(), say: 'Schau mal, der Weg teilt sich. Gehst du durch den dunklen Zauberwald zur klugen Eule? Oder über die Brücke am Fluss, wo der Troll wohnt?',
      choices: () => [
        { label: 'Zauberwald', sub: 'zur Eule', art: fig('owl', {}, '-90 -170 180 190'), set: { path: 'forest' }, next: 'kF' },
        { label: 'Brücke', sub: 'zum Troll', art: fig('troll', {}, '-140 -280 380 300'), set: { path: 'river' }, next: 'kR' }]
    },
    kF: { scene: 'forest', cast: () => [...all(), ['owl', 760, 330, .9, {}, false, 'owl']], say: 'Im Zauberwald sitzt die kluge Eule Ottilie auf einem Ast. Huhu! Ich habe Rätsel für dich. Löse sie, dann zeige ich dir den Weg!', tasks: ['first', 'find', 'say', 'rhyme'], base: 4, next: 'k3' },
    kR: { scene: 'river', cast: () => [...all(), ['troll', 940, 640, .85, {}, false, 'troll']], say: 'Der Troll Brummbart brummt: Brumm! Nur wer meine Rätsel kennt, darf über meine Brücke!', tasks: ['say', 'first', 'count', 'find'], base: 4, next: 'k3' },
    k3: { scene: 'tower', cast: () => all(), say: 'Da ist die finstere Burg von Ritter Kato! Das Tor ist mit Wort-Schlössern verschlossen. Lies die Wörter, dann springt es auf!', tasks: ['read', 'first', 'read'], base: 3, next: 'k4' },
    k4: { scene: 'arena', cast: () => [...all(), KATO()], say: 'Das Tor springt auf! Ritter Kato ruft: Haha! So ein kleiner Ritter? Meinen Zauber brichst du nie! Maxi, jetzt kommt das große Rätsel-Duell. Jede Lösung schickt einen Zauberfunken.', next: 'kBoss' },
    kBoss: {
      type: 'boss', gen: 'kato', scene: 'arena', weapons: true, base: 6, next: 'kWin',
      cast: o => [...all(), KATO(o.mood === 'angry' ? {} : o)],
      mid: () => ({
        say: `Achtung! Ritter Kato zaubert einen dicken grauen Nebel. Rufst du ${pn()} zu Hilfe? Oder machst du allein weiter?`,
        opts: [
          { label: `${pn()} rufen`, sub: 'nächster Funke doppelt', art: petArt(G.P.pet), v: 'pet', res: `${pn()} wirbelt den Nebel weg. Der nächste Funke wird doppelt stark!` },
          { label: 'Allein weiter', sub: '3 Edelsteine', art: fig('maxi', { pose: 'cheer', eq: G.P.eq }, '-120 -330 240 340'), v: 'shield', res: 'Du bist so mutig! Du bekommst drei Edelsteine, und der Nebel verzieht sich.' }]
      })
    },
    kWin: { scene: 'arena', cast: () => [...cheer(), KATO({ mood: 'sad' })], say: 'Ritter Katos böser Zauber ist verflogen. Er setzt sich hin und schnieft: Ich hatte Angst, dass du jetzt lieber mit allen anderen spielst als mit mir. Darum war ich wieder so frech.', next: 'kFeel' },
    kFeel: { type: 'feel', who: 'Ritter Kato', opts: ['traurig', 'froh', 'wuetend'], ans: 'traurig', scene: 'arena', cast: () => [...all(), KATO({ mood: 'sad' })], why: 'Er schnieft, weil er Angst hatte, allein zu sein.', next: 'kVerdict' },
    kVerdict: {
      scene: 'arena', cast: () => [...all(), KATO({ mood: 'sad' })], say: 'Was machst du jetzt mit Ritter Kato? Muss er zuerst den Burghof fegen? Oder lädst du ihn gleich zum Spielen ein?',
      choices: () => [
        { label: 'Burghof fegen', art: fig('kato', { mood: 'sad', item: 'broom' }, '-165 -380 270 390'), set: { ending: 'broom' }, next: 'kBroom' },
        { label: 'Zum Spielen einladen', art: fig('kato', { mood: 'nice', item: 'book' }, '-125 -380 245 390'), set: { ending: 'friend' }, next: 'kTeach' }]
    },
    kTeach: { scene: 'arena', cast: () => [...all(), KATO({ mood: 'nice', item: 'book' })], say: 'Ihr setzt euch zusammen und spielt ein Lese-Spiel. Lies das Wort, dann ist Kato wieder fröhlich!', tasks: ['read'], base: 1, fixed: true, next: 'kFeast' },
    kBroom: { scene: 'yard', cast: () => [...all(), KATO({ mood: 'nice', item: 'broom' })], say: 'Ritter Kato sagt: Entschuldigung! Dann fegt er den ganzen Burghof blitzblank. Danach fragt er ganz leise: Spielst du jetzt wieder mit mir?', next: 'kFeast' },
    kFeast: {
      scene: 'feast', cast: () => [...PET({ pose: 'cheer' }), ...MICHI({ pose: 'cheer' }), MX({ pose: 'cheer' }), ['eren', 590, 618, .85, { pose: 'cheer' }, false, 'eren'], ['kato', 1080, 622, .9, { mood: 'nice', item: 'party' }, false, 'gen'], ['hexe', 700, 612, .55, { mood: 'happy' }, false, 'h'], ['oger', 860, 622, .32, { mood: 'happy' }, false, 'o'], ['greif', 960, 330, .5, { mood: 'happy' }, true, 'g']],
      say: () => 'Am Abend feiern alle ein riesiges Fest im Buchstabenland! ' + (G.P.michi ? `${G.P.michi === 'engel' ? 'Das Engelchen Michi lässt Sterne funkeln' : 'Der Wichtel Michi verteilt Kuchen'}, die Hexe Wanda tanzt,` : 'Die Hexe Wanda tanzt,') + ' der kleine Oger Olaf futtert Kuchen, der Greif Gustav fliegt Loopings, und Ritter Kato liest allen eine lustige Geschichte vor.', next: 'kGold'
    },
    kGold: { type: 'item', kind: 'helm', id: 'gold', also: ['sword', 'gold'], scene: 'feast', cast: () => cheer(), say: 'Der König schenkt dir den goldenen Helm und das goldene Schwert. Du bist der tapferste Ritter im ganzen Land!', next: 'kEnd' },
    kEnd: { type: 'end', camp: 'kato', scene: 'feast', cast: () => cheer(), say: 'Hurra! Das ganze Buchstabenland ist wieder bunt, und alle sind Freunde. Ritter Maxi, du hast es geschafft!' }
  };

  // Startknoten jeder Kampagne
  G.CAMP = { prolog: 'p1', hexe: 'h1', oger: 'o1', greif: 'g1', kato: 'k1' };
}
