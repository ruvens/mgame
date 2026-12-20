/* Ritter Maxi – Ablauf: Geschichte abspielen, Kämpfe, Landkarte, Rüstkammer, Album, Urkunde, Schlafpause, Eltern. */
{
  const G = window.G, A = window.ART, $ = G.$, O = G.O;
  const { say, setText, wait, pick, cap, esc, sfx, stopSpeech, stopListen, unlockSpeech } = G;
  const val = v => typeof v === 'function' ? v() : v;
  const ITEM_ART = { helm: 'der', sword: 'das', shield: 'der' };
  const ITEM_ACC = { helm: 'den', sword: 'das', shield: 'den' };
  const KIND_NAME = { helm: 'Helme', sword: 'Schwerter', shield: 'Schilde' };
  const STICKERS = ['funki', 'mimi', 'blitz', 'michi', 'eren', 'hexe', 'oger', 'greif', 'kato'];
  const STICKER_NAME = { michi: 'Michi', funki: 'Drache Funki', mimi: 'Kätzchen Mimi', blitz: 'Pferd Blitz', eren: 'Ritter Eren', hexe: 'Hexe Wanda', oger: 'Oger Olaf', greif: 'Greif Gustav', kato: 'Ritter Kato' };
  const STICKER_SAY = { michi: 'dein kleiner Bruder Michi', funki: 'der Drache Funki', mimi: 'das Kätzchen Mimi', blitz: 'das Pferd Blitz', eren: 'Ritter Eren', hexe: 'die Hexe Wanda', oger: 'der Oger Olaf', greif: 'der Greif Gustav', kato: 'Ritter Kato' };
  const FEEL = { froh: 'fröhlich', traurig: 'traurig', wuetend: 'wütend', ueberrascht: 'überrascht' };
  const ORDER = ['hexe', 'oger', 'greif', 'kato'];
  // der Hexenwald / zum Hexenwald / im Hexenwald
  const RA = { hexe: ['Der', 'zum', 'im'], oger: ['Die', 'zur', 'in der'], greif: ['Der', 'zum', 'am'], kato: ['', 'zur', 'in'] };
  const itemNames = list => list.map(([k, i]) => `${G.up(ITEM_ART[k])} ${G.ITEMS[k][i]}`).join(' und ');

  /* ---------- kleine Helfer ---------- */
  const addSticker = id => { if (id && !G.P.stickers.includes(id)) { G.P.stickers.push(id); G.saveP(); } };
  const addItem = (kind, id) => { if (!G.P.items[kind].includes(id)) G.P.items[kind].push(id); G.saveP(); };
  const allGenerals = () => ['hexe', 'oger', 'greif'].every(r => G.P.done[r]);
  const nextRegion = () => ORDER.find(r => !G.P.done[r] && (r !== 'kato' || allGenerals()));
  function setScene(n, castArg) {
    const cast = n.cast ? n.cast(castArg) : [G.MX()];
    G.setScene(val(n.scene) || 'meadow', cast, { grey: val(n.grey) });
  }
  function sceneFx(kind) {
    const f = document.createElement('div'); f.className = 'sfx ' + kind;
    $('fx').appendChild(f); setTimeout(() => f.remove(), 2600);
    sfx('magic');
  }
  const overlays = ['start', 'map', 'armory', 'album', 'nap', 'cert'];
  const hideAll = () => overlays.forEach(id => { $(id).hidden = true; });
  const showOnly = id => { hideAll(); $(id).hidden = false; };

  /* ---------- Schlafpause: nach etwa 15 Minuten geht Maxi schlafen ---------- */
  const NAP_MIN = 15;
  function touchSession() {
    const s = G.P.session, now = Date.now();
    if (!s.t0 || now - s.last > 30 * 60000) s.t0 = now;   // nach langer Pause beginnt eine neue Spielzeit
    s.last = now; G.saveP();
  }
  const napDue = n => O.nap && !['boss', 'spell', 'feel', 'end'].includes(n.type) && G.S.ti === 0 && Date.now() - G.P.session.t0 > NAP_MIN * 60000;

  function nap() {
    G.gen++; stopListen();
    $('napArt').innerHTML = A.scene('schlafzimmer', [['sleep', 600, 650, 1.35, {}, false, 'sleep'], ...G.PET().map(p => (p[1] = 230, p[2] = 650, p)), ...G.MICHI().map(p => (p[1] = 960, p[2] = 650, p[3] = .75, p))]);
    const t = `Puh, so ein großes Abenteuer macht müde. Ritter Maxi${G.P.michi ? ', Michi' : ''} und ${G.petName()} schlafen jetzt ein bisschen. Du warst heute ganz toll! Mach auch eine Pause, trink etwas, und spiel draußen. Später geht das Abenteuer weiter.`;
    $('napTxt').textContent = t;
    showOnly('nap'); sfx('snore'); say(t);
  }
  $('bWake').onclick = () => { G.P.session.t0 = Date.now(); G.saveP(); $('nap').hidden = true; run(G.S.node); };

  /* ---------- Ablauf eines Knotens ---------- */
  function go(id) { G.S.ti = 0; run(id); }
  async function run(id) {
    const my = ++G.gen;
    stopSpeech(); stopListen(); G.onMiss = null;
    const S = G.S, n = G.N[id];
    if (!n) return showMap();
    S.node = id; G.save();
    touchSession();
    if (napDue(n)) return nap();
    G.bossbar(false); G.dots(0); G.clear(); G.hud(); G.showLvl(null);
    document.body.classList.remove('tasking');
    if (n.set) Object.assign(S, n.set);
    if (n.sticker) addSticker(n.sticker);
    if (n.type === 'boss') return boss(n, my);
    setScene(n);
    if (n.fx) sceneFx(n.fx);
    const text = val(n.say);
    if (text) { setText(text); say(text); }

    if (n.type === 'map') {
      G.P.intro = true; G.saveP();
      await G.button('Zur Landkarte', 'gold big', A.icon.map); if (my !== G.gen) return;
      return showMap();
    }
    if (n.type === 'item') return item(n, my);
    if (n.type === 'move') return move(n, my);
    if (n.type === 'spell') return spell(n, my);
    if (n.type === 'feel') return feel(n, my);
    if (n.type === 'end') return end(n, my);
    if (n.tasks) {
      const count = n.fixed ? n.base : G.taskCount(n.base);
      if (S.ti === 0) { await G.button('Los!'); if (my !== G.gen) return; }
      document.body.classList.add('tasking');
      for (; S.ti < count; S.ti++) {
        G.save(); G.dots(count, S.ti); G.clear();
        await G.T[n.tasks[S.ti % n.tasks.length]](my);
        if (my !== G.gen) return;
      }
      G.dots(count, count); G.save();
      return go(n.next);
    }
    if (n.choices) {
      const c = await G.choose(n.choices());
      if (my !== G.gen) return;
      if (c.pet) { G.P.pet = c.pet; addSticker(G.PETS[c.pet].st); G.saveP(); }
      if (c.michi) { G.P.michi = c.michi; addSticker('michi'); G.saveP(); }
      if (c.set) Object.assign(S.choice, c.set);
      return go(c.next);
    }
    await G.button('Weiter'); if (my !== G.gen) return;
    go(val(n.next));
  }

  /* ---------- neuer Gegenstand: gleich anziehen oder in die Rüstkammer ---------- */
  async function item(n, my) {
    const S = G.S, list = [[n.kind, n.id], ...(n.also ? [n.also] : [])];
    list.forEach(([k, i]) => addItem(k, i));
    S.found = [...new Set([...S.found, ...list.map(([k, i]) => k + ':' + i)])];
    G.save();
    const names = list.map(([k, i]) => G.ITEMS[k][i]);
    G.task.innerHTML = `<div class="newItem">${list.map(([k, i]) => `<div class="itemCard">${A.item(k, i)}<b>${G.ITEMS[k][i]}</b></div>`).join('')}</div>`;
    sfx('fanfare'); G.burst(50, 40, true);
    await wait(1600); if (my !== G.gen) return;
    const q = list.length > 1 ? 'Willst du die neuen Sachen gleich anziehen? Oder kommen sie in die Rüstkammer?' : `Willst du ${ITEM_ART[n.kind] === 'das' ? 'es' : 'ihn'} gleich anziehen? Oder kommt ${ITEM_ART[n.kind] === 'das' ? 'es' : 'er'} in die Rüstkammer?`;
    say(q);
    const tryEq = Object.assign({}, G.P.eq); list.forEach(([k, i]) => { tryEq[k] = i; });
    const c = await G.choose([
      { label: 'Gleich anziehen', art: A.figure('maxi', { pose: 'cheer', eq: tryEq }, '-130 -340 260 350'), v: 'wear' },
      { label: 'In die Rüstkammer', art: `<span class="bigIco">${A.icon.chest}</span>`, v: 'keep' }]);
    if (my !== G.gen) return;
    if (c.v === 'wear') {
      list.forEach(([k, i]) => { G.P.eq[k] = i; }); G.saveP();
      setScene(n); G.anim('maxi', 'jump'); sfx('ok');
      G.vc.praise = `Schick siehst du aus, Ritter Maxi! ${itemNames(list)} ${list.length > 1 ? 'passen' : 'passt'} perfekt.`;
    } else G.vc.praise = `${itemNames(list)} ${list.length > 1 ? 'warten' : 'wartet'} jetzt in deiner Rüstkammer auf dich.`;
    go(n.next);
  }

  /* ---------- Bewegungspause ---------- */
  async function move(n, my) {
    G.task.innerHTML = `<div class="moveBox"><div class="movePic">${A.move(n.kind)}</div><div class="moveCount">${Array.from({ length: n.n }, (_, i) => `<i>${i + 1}</i>`).join('')}</div></div>`;
    await G.button('Los geht’s!', 'gold big', A.icon.play); if (my !== G.gen) return;
    G.clear();
    G.task.innerHTML = `<div class="moveBox"><div class="movePic go">${A.move(n.kind)}</div><div class="moveCount">${Array.from({ length: n.n }, (_, i) => `<i>${i + 1}</i>`).join('')}</div></div>`;
    G.anim('maxi', 'jump'); G.anim('pet', 'jump');
    const is = [...G.task.querySelectorAll('.moveCount i')];
    for (let i = 0; i < is.length; i++) {
      await wait(1700); if (my !== G.gen) return;
      is[i].classList.add('on'); sfx('count', i); G.anim('maxi', 'jump');
    }
    await wait(600); if (my !== G.gen) return;
    sfx('ok'); G.burst(50, 40);
    G.P.gems++; G.S.gems++; G.saveP(); G.hud();
    const t = pick(['Super gemacht! Du bist ja richtig sportlich!', 'Toll bewegt, tapferer Ritter!', 'Klasse! Jetzt bist du wieder ganz wach!', `Prima! ${G.petName()} hat mitgemacht!`]);
    setText(t); G.vc.praise = t;
    await G.button('Weiter'); if (my !== G.gen) return;
    go(n.next);
  }

  /* ---------- Zauberspruch rufen ---------- */
  async function spell(n, my) {
    let tries = 0;
    G.task.innerHTML = `<div class="spellCard"><span class="spark">${A.icon.magic}</span><b>${esc(n.phrase)}</b></div>`;
    const hear = document.createElement('button');
    hear.className = 'btn small'; hear.innerHTML = `${A.icon.speaker} Zauberspruch anhören`;
    hear.onclick = () => say(`Hör gut zu und ruf dann mit: ${n.phrase}`, false);
    G.task.appendChild(hear);
    const done = async () => {
      if (my !== G.gen) return;
      stopListen(); G.task.inert = true;
      sfx('magic'); G.burst(70, 45, true); setTimeout(() => G.burst(50, 30, true), 250); setTimeout(() => G.burst(30, 50), 500);
      G.anim('gen', 'spin');
      G.P.gems += 2; G.S.gems += 2; G.saveP(); G.hud();
      G.vc.praise = tries ? 'Das war ein super Zauberspruch! Der Zauber wirkt!' : 'Wow, was für ein lauter Zauberspruch! Der Zauber wirkt!';
      setText('Der Zauber wirkt!');
      await wait(1500); if (my !== G.gen) return;
      go(n.next);
    };
    const blk = G.speakBlock(alts => n.words.some(w => G.matchWord(alts, w.toUpperCase())), done, async () => {
      tries++;
      if (tries >= 2) return done();   // kein Frust: beim zweiten Mal wirkt der Zauber sowieso
      const t = `Fast! Ruf noch ein bisschen lauter: ${n.phrase}`; setText(t); say(t);
    }, null, 'Zauberspruch gerufen');
    G.task.appendChild(blk);
  }

  /* ---------- Gefühle benennen ---------- */
  async function feel(n, my) {
    const names = n.opts.map(o => FEEL[o]);
    const prompt = `Wie fühlt sich ${n.who} jetzt? ${G.up(names.slice(0, -1).join(', '))} oder ${names[names.length - 1]}?`;
    await G.quiz({
      my, cat: null, prompt,
      opts: n.opts.map(o => ({ v: o, label: FEEL[o], html: `${A.face(o)}<small>${FEEL[o]}</small>` })), ans: n.ans, cls: 'faces',
      tip: `Schau dir das Gesicht genau an. ${n.why}`, solve: `${G.up(n.who)} ist ${FEEL[n.ans]}.`,
      praise: `Genau! ${G.up(n.who)} ist ${FEEL[n.ans]}. ${n.why}`
    });
    if (my !== G.gen) return;
    go(n.next);
  }

  /* ---------- Kampf: gewaltfrei mit Zauberfunken ---------- */
  async function boss(n, my) {
    const S = G.S, gen = n.gen;
    const mood = () => S.meter > S.meterMax / 2 ? 'angry' : 'sad';
    const draw = () => setScene(n, { mood: gen === 'kato' ? (S.meter > S.meterMax / 2 ? 'angry' : 'hurt') : mood() });
    draw();
    if (S.meter == null) { S.meterMax = n.weapons ? Math.max(4, Math.round(n.base * O.len)) : G.taskCount(n.base); S.meter = S.meterMax; S.ti = 0; G.save(); }
    G.bossbar(true, G.GENNAME[gen]);
    G.onMiss = async () => { G.anim('gen', 'jump'); };
    document.body.classList.add('tasking');
    let swordN = S.ti, magicN = S.ti;
    while (S.meter > 0) {
      if (my !== G.gen) return;
      if (!S.choice.mid && n.mid && S.meter <= S.meterMax / 2) {
        G.clear(); G.onMiss = null;
        const m = n.mid(); setText(m.say); say(m.say);
        const c = await G.choose(m.opts);
        if (my !== G.gen) return;
        S.choice.mid = c.v; G.clear();
        if (c.v === 'pet') { S.boost = 1; G.anim('pet', 'jump'); G.anim('eren', 'jump'); }
        else { G.P.gems += 3; S.gems += 3; G.saveP(); G.hud(); sfx('fanfare'); const ch = $('chest'); ch.classList.remove('pop'); void ch.offsetWidth; ch.classList.add('pop'); }
        G.save();
        setText(c.res); await say(c.res);
        if (my !== G.gen) return;
        G.onMiss = async () => { G.anim('gen', 'jump'); };
      }
      G.clear();
      let kind, dmg = 1;
      if (n.weapons) {
        const t = 'Wähle deinen Zauber! Das Zauberschwert ist ein Buchstabe. Der Wortzauber ist ein ganzes Wort und zählt doppelt!';
        setText('Wähle deinen Zauber!'); say(t);
        const w = await G.choose([
          { label: 'Zauberschwert', sub: 'Buchstabe – 1 Funke', art: A.item('sword', G.P.eq.sword), v: 'sword' },
          { label: 'Wortzauber', sub: 'Wort lesen – 2 Funken', art: A.icon.magic, v: 'magic' }]);
        if (my !== G.gen) return;
        G.clear();
        if (w.v === 'sword') kind = ['say', 'find', 'first'][swordN++ % 3];
        else { kind = ['read', 'sayword'][magicN++ % 2]; dmg = 2; }
      } else kind = n.tasks[S.ti % n.tasks.length];
      await G.T[kind](my);
      if (my !== G.gen) return;
      S.ti++;
      dmg += S.boost ? 1 : 0; S.boost = 0;
      S.meter = Math.max(0, S.meter - dmg); G.save();
      G.clear();
      G.anim('maxi', 'jump'); G.sparkle(); sfx('magic');
      await wait(450); if (my !== G.gen) return;
      draw(); G.anim('gen', 'wiggle'); G.burst(74, 42); G.bossbar(true);
      if (S.meter > 0) { const o = pick(G.HIT[gen]); setText(o); await say(o); }
      if (my !== G.gen) return;
    }
    G.onMiss = null; S.meter = null; G.save();
    sfx('fanfare');
    go(n.next);
  }

  /* ---------- Gebiet geschafft: Sticker, Urkunde, zurück zur Karte ---------- */
  async function end(n, my) {
    const camp = n.camp;
    G.P.done[camp] = true;
    addSticker(camp);
    G.P.certs[camp] = { date: Date.now(), gems: G.S.gems, choice: G.S.choice, found: G.S.found, pet: G.P.pet, michi: G.P.michi };
    G.saveP();
    sfx('fanfare');
    await G.button('Zur Urkunde', 'gold big', A.icon.star); if (my !== G.gen) return;
    cert(camp, true);
    G.S = G.fresh('map', null); G.save();
  }

  function certLines(camp, c) {
    const ch = c.choice || {}, pet = G.PETS[c.pet]?.name || 'dein Tier';
    const items = (c.found || []).map(f => { const [k, i] = f.split(':'); return `Du hast ${ITEM_ACC[k]} ${G.ITEMS[k][i]} gefunden.`; });
    const mid = ch.mid === 'pet' ? (camp === 'oger' ? 'Ritter Eren hat dir geholfen.' : `${pet} hat dir geholfen.`) : ch.mid ? 'Du warst ganz besonders mutig.' : '';
    const L = {
      hexe: [ch.path === 'pilz' ? 'Du bist über die Pilzbrücke der Reim-Frösche gegangen.' : 'Du hast den Glühwürmchen beim Leuchten geholfen.', mid, 'Die Hexe Wanda ist jetzt fröhlich und deine Freundin.'],
      oger: [ch.path === 'floss' ? 'Du hast ein Floß gebaut.' : 'Du bist über die Hüpfsteine gehüpft.', mid, ch.kind === 'apfel' ? 'Du hast dem kleinen Oger einen Apfel geschenkt.' : 'Du hast den kleinen Oger getröstet.'],
      greif: [ch.path === 'bruecke' ? 'Du bist über die Hängebrücke gegangen.' : `${pet} hat dich über die Schlucht gebracht.`, mid, 'Der Greif Gustav hat die Sterne zurückgebracht.'],
      kato: [ch.path === 'forest' ? 'Du hast die Rätsel der klugen Eule gelöst.' : 'Du bist über die Brücke vom Troll gekommen.', mid, ch.ending === 'friend' ? 'Du hast Ritter Kato zum Spielen eingeladen.' : 'Ritter Kato hat den Burghof gefegt.', 'Alle feiern zusammen ein großes Fest.']
    }[camp];
    const mi = c.michi ? `Dein kleiner Bruder Michi war als ${c.michi === 'engel' ? 'Engelchen' : 'Wichtel'} dabei.` : '';
    return [...L, mi, ...items].filter(Boolean);
  }
  const CERT_ART = {
    hexe: () => A.scene('hexenwald', [...G.PET({ pose: 'cheer' }), ...G.MICHI({ pose: 'cheer' }), G.MX({ pose: 'cheer' }), ['hexe', 860, 622, 1, { mood: 'happy' }, false, 'g']]),
    oger: () => A.scene('ogerhoehle', [...G.PET({ pose: 'cheer' }), ...G.MICHI({ pose: 'cheer' }), G.MX({ pose: 'cheer' }), ['eren', 620, 618, .9, { pose: 'cheer' }, false, 'e'], ['oger', 860, 622, .45, { mood: 'happy' }, false, 'g']]),
    greif: () => A.scene('greifenberg', [...G.PET({ pose: 'cheer' }), ...G.MICHI({ pose: 'cheer' }), G.MX({ pose: 'cheer' }), ['greif', 880, 622, 1, { mood: 'happy' }, false, 'g']]),
    kato: () => A.scene('feast', [...G.PET({ pose: 'cheer' }), ...G.MICHI({ pose: 'cheer' }), G.MX({ pose: 'cheer' }), ['kato', 880, 622, 1, { mood: 'nice', item: 'party' }, false, 'g']])
  };
  function cert(camp, fresh) {
    G.gen++; stopListen();
    const c = G.P.certs[camp]; if (!c) return;
    G.bossbar(false); G.dots(0);
    const region = G.REGIONS[camp];
    $('cert').innerHTML = `<div class="sheetCard">
      <h2>Ritter-Urkunde</h2>
      <div class="certArt">${CERT_ART[camp]()}</div>
      <p><b>Ritter Maxi</b> hat ${camp === 'kato' ? '<b>Katos Burg</b> befreit und das ganze Land' : `<b>${region}</b>`} gerettet!</p>
      <div class="medal">${A.icon.star.repeat(3)}</div>
      <ul class="certList">${certLines(camp, c).map(l => `<li>${esc(l)}</li>`).join('')}</ul>
      <p class="gemLine"><span class="ico">${A.icon.gem}</span> ${c.gems} Edelsteine gesammelt</p>
      <p class="hint">${new Date(c.date).toLocaleDateString('de-DE')}</p>
      <div class="row"><button class="btn gold big" id="bCertMap">${A.icon.map} Zur Landkarte</button></div>
    </div>`;
    showOnly('cert');
    $('bCertMap').onclick = () => { sfx('tap'); showMap(); };
    if (fresh) {
      const all = camp === 'kato';
      say(all ? 'Das hast du toll gemacht, Ritter Maxi! Das ganze Buchstabenland ist gerettet, und alle sind Freunde. Hier ist deine große Ritter-Urkunde. Hurra!'
        : `Das hast du toll gemacht, Ritter Maxi! ${RA[camp][0]} ${region} ist gerettet. Hier ist deine Ritter-Urkunde. Und im Album klebt ein neuer Sticker!`);
    }
  }

  /* ---------- Landkarte ---------- */
  function mapText() {
    const nx = nextRegion();
    if (!nx) return 'Das ganze Land ist wieder bunt! Du kannst jedes Gebiet nochmal spielen. Oder du ziehst Maxi in der Rüstkammer neue Sachen an.';
    if (nx === 'kato') return 'Alle drei Generäle sind deine Freunde! Jetzt ist Katos Burg offen. Tippe auf die Burg!';
    const S = G.S;
    if (S.camp && S.camp !== 'map' && S.camp !== 'prolog' && S.node && !G.P.done[S.camp]) return `Weiter geht’s ${RA[S.camp][2]} ${G.REGIONS[S.camp]}! Tippe darauf. Oder wähle ein anderes Gebiet.`;
    const n = Object.keys(G.P.done).length;
    return n ? `Super! Wohin reitest du jetzt? Der leuchtende Schild zeigt dir den Weg ${RA[nx][1]} ${G.REGIONS[nx]}.` : 'Wohin reitest du zuerst? Der leuchtende Schild zeigt dir den Weg zum Hexenwald. Tippe darauf!';
  }
  function showMap() {
    // Spielstand von vorher ohne Michi: Michi kommt jetzt dazu
    if (G.P.intro && !G.P.michi) { hideAll(); G.S = G.fresh('prolog', 'pM'); G.save(); G.resetScene(); return run('pM'); }
    G.gen++; stopListen(); stopSpeech();
    const st = { done: G.P.done, unlocked: { kato: allGenerals() } };
    $('mapArt').innerHTML = A.map(st);
    const nx = (G.S.camp && G.N[G.S.node] && !G.P.done[G.S.camp] && G.S.camp !== 'prolog') ? G.S.camp : nextRegion();
    $('mapArt').querySelector(`.pin[data-pin="${nx}"]`)?.classList.add('next');
    $('mapArt').querySelectorAll('.region').forEach(r => {
      const act = () => pickRegion(r.dataset.r);
      r.addEventListener('click', act);
      r.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); act(); } });
    });
    $('mapArt').querySelectorAll('.pin').forEach(p => p.addEventListener('click', () => pickRegion(p.dataset.pin)));
    // große Gebiets-Knöpfe (vor allem für Handys im Hochformat)
    $('mapBtns').innerHTML = ORDER.map(r => {
      const locked = r === 'kato' && !allGenerals();
      return `<button class="regBtn${G.P.done[r] ? ' done' : ''}${r === nx ? ' next' : ''}${locked ? ' locked' : ''}" data-r="${r}" aria-label="${G.REGIONS[r]}">${A.sticker(r)}<small>${G.REGIONS[r]}</small>${G.P.done[r] ? `<i>${A.icon.star}</i>` : ''}</button>`;
    }).join('');
    $('mapBtns').querySelectorAll('.regBtn').forEach(b => b.onclick = () => pickRegion(b.dataset.r));
    showOnly('map');
    const t = mapText(); $('map').dataset.say = t; say(t);
  }
  function pickRegion(r) {
    unlockSpeech(); sfx('tap');
    if (r === 'home') return showArmory();
    if (r === 'kato' && !allGenerals()) {
      const left = ['hexe', 'oger', 'greif'].filter(x => !G.P.done[x]).map(x => G.REGIONS[x]);
      return say(`Katos Burg ist noch im Nebel versteckt. Mach zuerst alle Generäle zu Freunden. Es fehlt noch: ${left.join(' und ')}.`);
    }
    if (!G.CAMP[r]) return;
    startCamp(r);
  }
  function startCamp(r) {
    hideAll();
    G.resetScene();
    const S = G.S;
    if (S.camp === r && S.node && G.N[S.node] && G.N[S.node].type !== 'end') return run(S.node);
    G.S = G.fresh(r, G.CAMP[r]); G.save();
    run(G.CAMP[r]);
  }

  /* ---------- Rüstkammer ---------- */
  function showArmory() {
    G.gen++; stopListen();
    renderArmory();
    showOnly('armory');
    const t = 'Das ist deine Rüstkammer. Tippe auf einen Helm, ein Schwert oder einen Schild. Dann zieht Maxi ihn an.';
    $('armory').dataset.say = t; say(t);
  }
  function renderArmory() {
    $('armMaxi').innerHTML = A.figure('maxi', { pose: 'cheer', eq: G.P.eq }, '-150 -350 300 360');
    $('armRows').innerHTML = ['helm', 'sword', 'shield'].map(k => `<div class="armRow"><h3>${KIND_NAME[k]}</h3><div class="armItems">${Object.keys(G.ITEMS[k]).map(id => {
      const own = G.P.items[k].includes(id), on = G.P.eq[k] === id;
      return `<button class="armItem${own ? '' : ' locked'}${on ? ' on' : ''}" data-k="${k}" data-id="${id}" aria-label="${own ? G.ITEMS[k][id] : 'noch nicht gefunden'}">${A.item(k, id)}${own ? '' : '<b>?</b>'}</button>`;
    }).join('')}</div></div>`).join('');
    $('armRows').querySelectorAll('.armItem').forEach(b => b.onclick = () => {
      const k = b.dataset.k, id = b.dataset.id;
      if (!G.P.items[k].includes(id)) { sfx('tap'); return say('Den findest du noch auf deinen Abenteuern. Halte gut Ausschau!'); }
      G.P.eq[k] = id; G.saveP(); sfx('ok');
      renderArmory();
      $('armMaxi').classList.remove('pop'); void $('armMaxi').offsetWidth; $('armMaxi').classList.add('pop');
      say(`Ritter Maxi trägt jetzt ${ITEM_ACC[k]} ${G.ITEMS[k][id]}. Sehr schick!`);
    });
  }

  /* ---------- Album mit Schatzkiste ---------- */
  function showAlbum() {
    G.gen++; stopListen();
    const n = G.P.stickers.length, gems = G.P.gems;
    const pile = Math.min(24, gems);
    $('albumChest').innerHTML = `<div class="chestBox">${A.figure('chest', { open: true }, '-110 -200 220 220')}<div class="gemPile">${Array.from({ length: pile }, () => `<span>${A.icon.gem}</span>`).join('')}</div></div>
      <p class="gemLine"><span class="ico">${A.icon.gem}</span> <b>${gems}</b> Edelsteine in deiner Schatzkiste</p>`;
    $('albumStickers').innerHTML = `<h3>Sticker</h3><div class="stickers">${STICKERS.map(id => G.P.stickers.includes(id)
      ? `<button class="sticker" data-s="${id}" aria-label="${STICKER_NAME[id]}">${A.sticker(id)}<small>${STICKER_NAME[id]}</small></button>`
      : `<div class="sticker empty"><b>?</b></div>`).join('')}</div>`;
    $('albumStickers').querySelectorAll('.sticker[data-s]').forEach(b => b.onclick = () => { sfx('pop'); say(`Das ist ${STICKER_SAY[b.dataset.s]}.`); });
    const certs = ORDER.filter(c => G.P.certs[c]);
    $('albumCerts').innerHTML = certs.length ? `<h3>Urkunden</h3><div class="row">${certs.map(c => `<button class="btn" data-c="${c}">${A.icon.star} ${G.REGIONS[c]}</button>`).join('')}</div>` : '';
    $('albumCerts').querySelectorAll('[data-c]').forEach(b => b.onclick = () => { sfx('tap'); cert(b.dataset.c, false); });
    showOnly('album');
    const t = `Das ist dein Album. Du hast schon ${n === 1 ? 'einen Sticker' : n + ' Sticker'} und ${gems === 1 ? 'einen Edelstein' : gems + ' Edelsteine'} gesammelt!`;
    $('album').dataset.say = t; say(t);
  }

  /* ---------- Bildschirme schließen, wiederholen ---------- */
  const backToGame = () => {
    hideAll();
    if (G.S.camp && G.S.camp !== 'map' && G.N[G.S.node]) { G.resetScene(); run(G.S.node); } else showMap();
  };
  $('map').querySelector('[data-close]').onclick = () => { sfx('tap'); showStart(); };
  $('armory').querySelector('[data-close]').onclick = () => { sfx('tap'); showMap(); };
  $('album').querySelector('[data-close]').onclick = () => { sfx('tap'); $('album').dataset.from === 'game' ? backToGame() : showMap(); };
  ['map', 'armory', 'album'].forEach(id => { $(id).querySelector('[data-say]').onclick = () => say($(id).dataset.say || ''); });
  $('bArmory').onclick = () => { sfx('tap'); showArmory(); };
  $('bAlbum').onclick = () => { sfx('tap'); $('album').dataset.from = 'map'; showAlbum(); };
  $('chest').onclick = () => { sfx('tap'); $('album').dataset.from = 'game'; showAlbum(); };
  $('bMap').onclick = () => { sfx('tap'); showMap(); };

  /* ---------- Start ---------- */
  function playLabel() {
    if (!G.P.intro) return 'Abenteuer starten';
    return 'Weiterspielen';
  }
  function showStart() {
    G.gen++; stopSpeech(); stopListen();
    $('startArt').innerHTML = A.scene('castle', [...G.MICHI().map(p => (p[1] = 190, p)), ['maxi', 330, 615, 1.05, { pose: 'attack', eq: G.P.eq }, false, 'm'], ['kato', 900, 622, 1, {}, false, 'k'], ['hexe', 1080, 600, .55, { mood: 'angry' }, true, 'h'], ['greif', 760, 300, .45, { mood: 'angry' }, false, 'g']]);
    $('bStart').innerHTML = `${A.icon.play} ${playLabel()}`;
    showOnly('start');
  }
  $('bStart').onclick = () => {
    unlockSpeech(); sfx('tap');
    touchSession();
    if (!G.P.intro) {
      hideAll(); G.resetScene();
      if (G.S.camp === 'prolog' && G.N[G.S.node]) return run(G.S.node);
      G.S = G.fresh('prolog', 'p1'); G.save(); return run('p1');
    }
    if (G.S.camp && G.S.camp !== 'map' && G.S.camp !== 'prolog' && G.N[G.S.node] && !G.P.done[G.S.camp]) { hideAll(); G.resetScene(); return run(G.S.node); }
    showMap();
  };
  $('bHome').onclick = () => showStart();
  $('bSay').onclick = () => { if (G.vc.last) say(G.vc.last); };

  /* ---------- Eltern ---------- */
  let resetArmed = false;
  function renderParents() {
    const vc = G.vc;
    $('oMic').checked = O.mic; $('oVoice').checked = O.voice; $('oStrict').value = O.strict;
    $('oDiff').value = String(O.diff); $('oNap').checked = O.nap;
    $('lvInfo').textContent = 'Aktuelle Stufen: ' + Object.keys(G.CATNAME).map(c => `${G.CATNAME[c]} ${G.lv(c)}`).join(', ') + '.';
    $('oEngine').value = O.engine;
    $('eRow').hidden = !vc.tts;
    const voices = vc.voices, deV = vc.deV;
    $('vInfo').textContent = vc.engine === 'claude' ? 'Es liest immer dieselbe Claude-Stimme vor.'
      : deV ? `Es liest immer dieselbe Stimme des Geräts vor: ${deV.name}.`
        : voices.length ? '' : 'Auf diesem Gerät wurde keine deutsche Stimme gefunden. Bitte in Chrome, Edge oder Safari öffnen oder in den Systemeinstellungen eine deutsche Sprachausgabe installieren.';
    $('vRow').hidden = vc.engine === 'claude' || voices.length < 2;
    $('oVname').innerHTML = voices.map(v => `<option>${esc(v.name)}</option>`).join('');
    if (deV) $('oVname').value = deV.name;
    $('oRate').value = String(O.rate); $('oLen').value = String(O.len);
    $('letterGrid').innerHTML = G.ALL.map(L => `<button class="${O.letters.includes(L) ? 'on' : ''}" data-l="${L}" aria-pressed="${O.letters.includes(L)}">${L}</button>`).join('');
    $('letterGrid').querySelectorAll('button').forEach(b => b.onclick = () => {
      const L = b.dataset.l;
      if (O.letters.includes(L)) { if (O.letters.length > 4) O.letters = O.letters.filter(x => x !== L); }
      else O.letters = [...O.letters, L].sort();
      G.store('maxi2-opts', O); renderParents();
    });
    const keys = Object.keys(G.ST).sort();
    $('stats').innerHTML = keys.length ? keys.map(k => { const s = G.ST[k]; const name = k.startsWith('w:') ? k.slice(2) : k; return `<span class="${s.bad > s.ok ? 'weak' : ''}">${esc(name)}: ${s.ok} richtig, ${s.bad} geübt</span>`; }).join('') : '<span>Noch keine Buchstaben oder Wörter geübt.</span>';
    resetArmed = false; $('bResetP').textContent = 'Spielstand löschen';
  }
  const saveO = () => G.store('maxi2-opts', O);
  $('oMic').onchange = e => { O.mic = e.target.checked; G.vc.micOff = false; saveO(); };
  $('oStrict').onchange = e => { O.strict = e.target.value; saveO(); };
  $('oDiff').onchange = e => { O.diff = e.target.value; saveO(); renderParents(); };
  $('oNap').onchange = e => { O.nap = e.target.checked; saveO(); };
  $('oEngine').onchange = e => { O.engine = e.target.value; G.vc.engine = null; saveO(); G.chooseEngine().then(() => { renderParents(); say('Hallo Maxi! So klinge ich.', false); }); };
  $('oVname').onchange = e => { O.vname = e.target.value; G.vc.deV = G.vc.voices.find(v => v.name === O.vname) || G.vc.deV; saveO(); say('Hallo Maxi! So klinge ich.', false); renderParents(); };
  $('oVoice').onchange = e => { O.voice = e.target.checked; if (!O.voice) stopSpeech(); saveO(); };
  $('oRate').onchange = e => { O.rate = +e.target.value; saveO(); };
  $('oLen').onchange = e => { O.len = +e.target.value; saveO(); };
  $('bReset').onclick = () => { G.ST = {}; G.store('maxi2-stats', G.ST); renderParents(); };
  $('bResetP').onclick = () => {
    if (!resetArmed) { resetArmed = true; $('bResetP').textContent = 'Wirklich alles löschen? Nochmal tippen'; return; }
    G.resetP(); G.S = G.fresh('prolog', 'p1'); G.save(); renderParents(); $('parents').hidden = true; showStart();
  };
  $('bClose').onclick = () => { $('parents').hidden = true; };
  $('bParents').onclick = $('bGear').onclick = () => { renderParents(); $('parents').hidden = false; };

  /* ---------- Symbole einsetzen ---------- */
  document.body.insertAdjacentHTML('afterbegin', A.defs);
  $('bHome').innerHTML = A.icon.home; $('bMap').innerHTML = A.icon.map; $('bSay').innerHTML = A.icon.speaker; $('bGear').innerHTML = A.icon.gear;
  $('chest').querySelector('.ico').innerHTML = A.icon.gem;
  document.querySelectorAll('.screenTop [data-close]').forEach(b => { b.innerHTML = A.icon.home; });
  $('map').querySelector('[data-close]').setAttribute('aria-label', 'Zur Startseite');
  $('armory').querySelector('[data-close]').innerHTML = A.icon.map; $('armory').querySelector('[data-close]').setAttribute('aria-label', 'Zur Landkarte');
  $('album').querySelector('[data-close]').innerHTML = A.icon.next; $('album').querySelector('[data-close]').classList.add('back');
  document.querySelectorAll('.screenTop [data-say]').forEach(b => { b.innerHTML = A.icon.speaker; });
  $('bArmory').innerHTML = `${A.icon.helm} Rüstkammer`;
  $('bAlbum').innerHTML = `${A.icon.album} Album`;

  /* ---------- Testhilfe ---------- */
  window.maxiDebug = {
    go: (id, set = {}, pset = {}) => { hideAll(); Object.assign(G.P, { pet: G.P.pet || 'dragon', michi: G.P.michi || 'wichtel', intro: true }, pset); const camp = Object.keys(G.CAMP).find(c => id[0] === G.CAMP[c][0]) || 'hexe'; G.S = Object.assign(G.fresh(camp, id), set); G.resetScene(); go(id); },
    map: pset => { Object.assign(G.P, pset || {}); showMap(); }, armory: showArmory, album: showAlbum, nap, cert: c => cert(c, false), start: showStart
  };

  /* ---------- Zustand bei neuer Version behalten ---------- */
  window.claude?.hot?.snapshot?.(() => ({ S: G.S, open: $('start').hidden && $('map').hidden && $('armory').hidden && $('album').hidden && $('cert').hidden && $('nap').hidden }));
  const boot = d => {
    // alte Spielstände (vor den Kampagnen) nicht weiterverwenden
    try { const s = JSON.parse(localStorage.getItem('maxi2-save')); if (s && s.camp && G.N[s.node]) G.S = Object.assign(G.fresh(s.camp, s.node), s); } catch { }
    G.hud();
    if (d && d.S && d.open && d.S.camp && G.N[d.S.node]) { G.S = Object.assign(G.fresh(d.S.camp, d.S.node), d.S); hideAll(); run(G.S.node); }
    else showStart();
  };
  window.claude?.hot?.ready ? window.claude.hot.ready(boot) : boot(window.claude?.hot?.data ?? {});
}
