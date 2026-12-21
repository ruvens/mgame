/* Ritter Maxi 4 – Ablauf: Geschichte, Kämpfe, Landkarte, Rüstkammer mit Schmied, Album, Urkunde, Schlafpause, Eltern. */
{
  const G = window.G, A = window.ART, $ = G.$, O = G.O;
  const { say, setText, wait, pick, esc, sfx, stopSpeech, stopListen, unlockSpeech } = G;
  const val = v => typeof v === 'function' ? v() : v;
  const ITEM_ART0 = { helm: 'der', sword: 'das', shield: 'der', cape: 'der' };
  const ITEM_ACC0 = { helm: 'den', sword: 'das', shield: 'den', cape: 'den' };
  // Weibliche Gegenstände (Weihnachtsmütze, Geisterkrone) brauchen „die“
  const artOf = (k, i) => (G.FEM || {})[i] ? 'die' : ITEM_ART0[k];
  const accOf = (k, i) => (G.FEM || {})[i] ? 'die' : ITEM_ACC0[k];
  const KIND_NAME = { helm: 'Helme', sword: 'Schwerter', shield: 'Schilde', cape: 'Umhänge' };
  const STICKERS = ['funki', 'mimi', 'blitz', 'michi', 'eren', 'anni', 'santa', 'huschel', 'rassel', 'flacker', 'komet', 'koenig'];
  const STICKER_NAME = { santa: 'Weihnachtsmann', huschel: 'Huschel', rassel: 'Rasselrudi', flacker: 'Tempelgeist Flacker', komet: 'Rentier Komet', koenig: 'König Huhubert', michi: 'Michi', funki: 'Drache Funki', mimi: 'Kätzchen Mimi', blitz: 'Pferd Blitz', eren: 'Ritter Eren', anni: 'Ritterin Anni', fips: 'Delfin Fips', kunibert: 'Krake Kunibert', harald: 'König Harald', kato: 'Ritter Kato', nudelius: 'Kaiser Nudelius', babadook: 'Babadook', bodo: 'Bodo' };
  const STICKER_SAY = { santa: 'der Weihnachtsmann', huschel: 'ein kleiner Huschel', rassel: 'das Rasselgespenst Rasselrudi', flacker: 'der Tempelgeist Flacker', komet: 'das Rentier Komet', koenig: 'der Geisterkönig Huhubert', michi: 'dein kleiner Bruder Michi', funki: 'der Drache Funki', mimi: 'das Kätzchen Mimi', blitz: 'das Pferd Blitz', eren: 'Ritter Eren', anni: 'Ritterin Anni', fips: 'der Delfin Fips', kunibert: 'Krake Kunibert', harald: 'König Harald Hornbart', kato: 'Ritter Kato', nudelius: 'Kaiser Nudelius', babadook: 'der Babadook', bodo: 'Bodo' };
  const FEEL = { froh: 'fröhlich', traurig: 'traurig', wuetend: 'wütend', ueberrascht: 'überrascht', muede: 'müde', verlegen: 'verlegen' };
  const ORDER = ['spuk', 'tempel', 'koenig', 'fest'];
  // die Geisterburg / zur Geisterburg / in der Geisterburg
  const RA = { spuk: ['Die', 'zur', 'in der'], tempel: ['Der', 'zum', 'im'], koenig: ['Die', 'zur', 'in der'], fest: ['Der', 'zum', 'beim'] };
  const itemNames = list => list.map(([k, i]) => `${G.up(artOf(k, i))} ${G.ITEMS[k][i]}`).join(' und ');

  /* ---------- kleine Helfer ---------- */
  const addSticker = id => { if (id && !G.P.stickers.includes(id)) { G.P.stickers.push(id); G.saveP(); } };
  const addItem = (kind, id) => { (G.P.items[kind] || (G.P.items[kind] = [])); if (!G.P.items[kind].includes(id)) G.P.items[kind].push(id); G.saveP(); };
  const unlocked = r => r === 'spuk' || !!G.P.done[ORDER[ORDER.indexOf(r) - 1]];
  const nextRegion = () => ORDER.find(r => !G.P.done[r] && unlocked(r));
  const stars = () => ['spuk', 'tempel', 'koenig'].filter(r => G.P.done[r]).length;
  function setScene(n, castArg) {
    const cast = n.cast ? n.cast(castArg) : [G.MX()];
    G.setScene(val(n.scene) || 'meadow', cast, { grey: val(n.grey), extra: val(n.extra) || '' });
  }
  function sceneFx(kind) {
    if (kind === 'dance') {   // Eren tanzt, bis die Rätsel ihn befreien
      $('a-eren')?.classList.add('dancing');
      return;
    }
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
    if (!s.t0 || now - s.last > 30 * 60000) s.t0 = now;
    s.last = now; G.saveP();
  }
  const napDue = n => O.nap && !['boss', 'spell', 'feel', 'end', 'ideas', 'boredom'].includes(n.type) && G.S.ti === 0 && Date.now() - G.P.session.t0 > NAP_MIN * 60000;
  function nap() {
    G.gen++; stopListen();
    $('napArt').innerHTML = A.scene('schlafzimmer', [['sleep', 600, 650, 1.35, {}, false, 'sleep'], ...G.PET().map(p => (p[1] = 230, p[2] = 650, p)), ...G.MICHI().map(p => (p[1] = 960, p[2] = 650, p[3] = .75, p))]);
    const t = `Puh, so eine große Reise macht müde. Ritter Maxi${G.P.michi ? ', Michi' : ''} und ${G.petName()} schlafen jetzt ein bisschen. Du warst heute ganz toll! Mach auch eine Pause, trink etwas, und spiel draußen. Vielleicht ist dir ja ein bisschen langweilig. Dann kommen bestimmt tolle Ideen!`;
    $('napTxt').textContent = t;
    showOnly('nap'); sfx('snore'); say(t);
  }
  $('bWake').onclick = () => { G.P.session.t0 = Date.now(); G.saveP(); $('nap').hidden = true; run(G.S.node); };

  /* ---------- Ablauf eines Knotens ---------- */
  function go(id) { G.S.ti = 0; run(id); }
  async function run(id) {
    const my = ++G.gen;
    stopSpeech(); stopListen(); G.onMiss = null; G.inBoss = false; G.reading = false;
    const S = G.S, n = G.N[id];
    if (!n) return showMap();
    S.node = id; G.save();
    touchSession();
    if (napDue(n)) return nap();
    G.bossbar(false); G.dots(0); G.clear(); G.hud(); G.showLvl(null);
    document.body.classList.remove('tasking');
    if (n.set) Object.assign(S, n.set);
    if (n.pset) { Object.assign(G.P, n.pset); G.saveP(); }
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
    if (n.type === 'star') return starPiece(n, my);
    if (n.type === 'chest') return chest(n, my);
    if (n.type === 'ideas') return ideas(n, my);
    if (n.type === 'boredom') return boredom(n, my);
    const tasks = val(n.tasks);
    if (tasks) {
      const count = n.fixed ? val(n.base) : G.taskCount(val(n.base));
      if (S.ti === 0) { await G.button('Los!'); if (my !== G.gen) return; }
      document.body.classList.add('tasking');
      for (; S.ti < count; S.ti++) {
        G.save(); G.dots(count, S.ti); G.clear();
        await G.T[tasks[S.ti % tasks.length]](my);
        if (my !== G.gen) return;
      }
      $('a-eren')?.classList.remove('dancing');
      G.dots(count, count); G.save();
      return go(n.next);
    }
    if (n.choices) {
      const c = await G.choose(n.choices());
      if (my !== G.gen) return;
      if (c.pet) { G.P.pet = c.pet; addSticker(G.PETS[c.pet].st); G.saveP(); }
      if (c.michi) { G.P.michi = c.michi; ['michi', 'eren', 'anni', 'funki', 'mimi', 'blitz'].forEach(addSticker); G.saveP(); }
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
    G.task.innerHTML = `<div class="newItem">${list.map(([k, i]) => `<div class="itemCard">${A.item(k, i)}<b>${G.ITEMS[k][i]}</b></div>`).join('')}</div>`;
    sfx('fanfare'); G.burst(50, 40, true);
    await wait(1600); if (my !== G.gen) return;
    const one = list.length === 1, a0 = artOf(n.kind, n.id), pr = a0 === 'das' ? ['es', 'es'] : a0 === 'die' ? ['sie', 'sie'] : ['ihn', 'er'];
    const q = one ? `Willst du ${pr[0]} gleich anziehen? Oder kommt ${pr[1]} in die Rüstkammer?` : 'Willst du die neuen Sachen gleich anziehen? Oder kommen sie in die Rüstkammer?';
    say(q);
    const tryEq = Object.assign({}, G.P.eq); list.forEach(([k, i]) => { tryEq[k] = i; });
    const c = await G.choose([
      { label: 'Gleich anziehen', art: A.figure('maxi', { pose: 'cheer', eq: tryEq }, '-150 -340 300 350'), v: 'wear' },
      { label: 'In die Rüstkammer', art: `<span class="bigIco">${A.icon.chest}</span>`, v: 'keep' }]);
    if (my !== G.gen) return;
    if (c.v === 'wear') {
      list.forEach(([k, i]) => { G.P.eq[k] = i; }); G.saveP();
      setScene(n); G.anim('maxi', 'jump'); sfx('ok');
      G.vc.praise = `Schick siehst du aus, Ritter Maxi! ${itemNames(list)} ${one ? 'passt' : 'passen'} perfekt.`;
    } else G.vc.praise = `${itemNames(list)} ${one ? 'wartet' : 'warten'} jetzt in deiner Rüstkammer auf dich.`;
    go(n.next);
  }

  /* ---------- ein Stück vom Weihnachtsstern ---------- */
  async function starPiece(n, my) {
    G.task.innerHTML = `<div class="starBox">${A.star ? A.star(n.n - 1) : ''}</div>`;
    await wait(900); if (my !== G.gen) return;
    G.task.innerHTML = `<div class="starBox got">${A.star ? A.star(n.n) : A.icon.star}</div><p class="starTxt">${n.n} von 3 Stücken</p>`;
    sfx('magic'); setTimeout(() => sfx('fanfare'), 500); G.burst(50, 40, true);
    G.addGems(2);
    await G.button('Weiter'); if (my !== G.gen) return;
    go(n.next);
  }

  /* ---------- Schatzkiste mit Goldtalern ---------- */
  async function chest(n, my) {
    G.task.innerHTML = `<button class="chestBtn ans" aria-label="Schatzkiste öffnen">${A.figure('chest', {}, '-110 -200 220 220')}</button>`;
    const b = G.task.querySelector('.chestBtn');
    await new Promise(r => { b.onclick = r; });
    if (my !== G.gen) return;
    b.innerHTML = A.figure('chest', { open: true }, '-110 -200 220 220'); b.disabled = true;
    sfx('coin'); G.burst(50, 45, true);
    G.addCoins(n.coins || 5, b);
    const t = `Knarr! In der Kiste liegen ${G.zw(n.coins || 5)} Goldtaler!`;
    setText(t); say(t);
    await G.button('Weiter'); if (my !== G.gen) return;
    go(n.next);
  }

  /* ---------- Finale: Was kann der Stock noch sein? (alles richtig) ---------- */
  const IDEAS = [['SCHWERT', 'ein Schwert', 'Ein Schwert! Damit bist du ein tapferer Ritter.'], ['ANGEL', 'eine Angel', 'Eine Angel! Vielleicht fängst du einen Buchstaben-Fisch.'], ['PINSEL', 'ein Pinsel', 'Ein Pinsel! Damit malst du ein riesiges Bild.'], ['PFERD', 'ein Steckenpferd', 'Ein Steckenpferd! Hü-hott, und los geht der Ritt.'], ['ZAUBERSTAB', 'ein Zauberstab', 'Ein Zauberstab! Simsalabim!']];
  async function ideas(n, my) {
    let got = 0;
    G.task.innerHTML = `<div class="opts ideas">${IDEAS.map(([w, l], i) => `<button class="card" data-i="${i}" aria-label="${l}">${A.word(w)}<small>${l}</small></button>`).join('')}</div>
      <div class="sparks"></div>`;
    const sp = G.task.querySelector('.sparks');
    await new Promise(done => {
      G.task.querySelectorAll('.card').forEach(b => b.onclick = () => {
        if (my !== G.gen || b.classList.contains('right')) return;
        const [, , line] = IDEAS[+b.dataset.i];
        b.classList.add('right'); got++;
        sfx('magic'); G.burst(50, 40); G.anim('michi', 'jump');
        sp.insertAdjacentHTML('beforeend', `<i>${A.icon.star}</i>`);
        G.addCoins(1, b);
        const t = got >= 3 ? `${line} So viele Ideen! Die Fantasie-Funken leuchten immer heller.` : `${line} Noch eine Idee?`;
        setText(t); say(t);
        if (got === 3) done();
      });
    });
    if (my !== G.gen) return;
    await G.button('Weiter'); if (my !== G.gen) return;
    go(n.next);
  }

  /* ---------- Finale: echte Langeweile-Pause mit Sanduhr ---------- */
  async function boredom(n, my) {
    await G.button('Sanduhr starten', 'gold big', A.icon.play); if (my !== G.gen) return;
    G.clear();
    const SEC = 60;
    G.task.innerHTML = `<div class="glassBox"><div class="glass">${A.obj('sanduhr')}</div><b class="glassT">${SEC}</b>
      <p>Augen zu, oder schau aus dem Fenster. Einfach nichts tun.</p></div>`;
    stopSpeech(); setText('Psst … eine Minute lang nichts tun.');
    const skip = document.createElement('button'); skip.className = 'link'; skip.textContent = 'Erwachsene: überspringen';
    $('ctrl').appendChild(skip);
    const tEl = G.task.querySelector('.glassT');
    await new Promise(r => {
      let left = SEC;
      const iv = setInterval(() => {
        if (my !== G.gen) { clearInterval(iv); return r(); }
        left--; tEl.textContent = left;
        if (left <= 0) { clearInterval(iv); r(); }
      }, 1000);
      skip.onclick = () => { clearInterval(iv); r(); };
    });
    if (my !== G.gen) return;
    G.clear(); sfx('magic');
    const q = 'Die Minute ist um! Was ist dir eingefallen? Erzähl es mir ins Mikrofon. Oder erzähl es Mama oder Papa!';
    setText(q); await say(q); if (my !== G.gen) return;
    const finish = async heard => {
      if (my !== G.gen) return;
      stopListen(); G.task.inert = true;
      G.addGems(3); sfx('fanfare'); G.burst(50, 40, true);
      const t = heard ? `Wow! ${heard}. Was für eine tolle Idee! So hell hat noch kein Fantasie-Funke geleuchtet.` : 'Was für eine tolle Idee! So hell hat noch kein Fantasie-Funke geleuchtet.';
      setText(t); await say(t); if (my !== G.gen) return;
      await G.button('Weiter'); if (my !== G.gen) return;
      go(n.next);
    };
    const mic = G.canListen();
    G.task.innerHTML = `<div class="speak"><div class="speakRow">${mic ? `<button class="mic" aria-label="Erzählen">${A.icon.mic}</button>` : ''}</div><div class="heard">${mic ? 'Drück auf das Mikrofon und erzähl!' : ''}</div>
      <div class="adult"><button class="btn ok" data-ok>${A.icon.check} Ich habe es Mama oder Papa erzählt</button></div></div>`;
    G.task.querySelector('[data-ok]').onclick = () => finish('');
    const m = G.task.querySelector('.mic'), heard = G.task.querySelector('.heard');
    if (m) m.onclick = () => {
      m.classList.add('on'); heard.textContent = 'Ich höre zu …';
      let said = '';
      G.listen({
        partial: t => { said = t.split(' | ')[0]; heard.textContent = '„' + said + '“'; },
        final: alts => { said = alts[0] || said; heard.textContent = '„' + said + '“'; },
        end: () => { m.classList.remove('on'); if (said) finish(said.replace(/[.!?]+$/, '')); else heard.textContent = 'Ich habe nichts gehört. Drück nochmal und erzähl ganz laut!'; },
        fail: () => { m.classList.remove('on'); heard.textContent = 'Das Mikrofon geht hier nicht. Erzähl es Mama oder Papa!'; m.remove(); }
      });
    };
  }

  /* ---------- Bewegungspause ---------- */
  async function move(n, my) {
    const box = go2 => `<div class="moveBox"><div class="movePic${go2 ? ' go' : ''}">${A.move(n.kind)}</div><div class="moveCount${n.n > 6 ? ' many' : ''}">${Array.from({ length: n.n }, (_, i) => `<i>${i + 1}</i>`).join('')}</div></div>`;
    G.task.innerHTML = box(false);
    await G.button('Los geht’s!', 'gold big', A.icon.play); if (my !== G.gen) return;
    G.clear();
    G.task.innerHTML = box(true);
    G.anim('maxi', 'jump'); G.anim('pet', 'jump');
    const is = [...G.task.querySelectorAll('.moveCount i')];
    const anni = G.P.anni && n.kind === 'rudern';
    for (let i = 0; i < is.length; i++) {
      await wait(anni ? 1500 : 1700); if (my !== G.gen) return;
      is[i].classList.add('on'); sfx('count', i); G.anim('maxi', 'jump');
      if (anni) { G.anim('anni', 'jump'); say(G.zw(i + 1), false); }
    }
    await wait(600); if (my !== G.gen) return;
    sfx('ok'); G.burst(50, 40);
    G.addGems(1);
    const t = anni ? 'Zehn! Anni ruft: Genau zehnmal gerudert, ich habe mitgezählt!' : pick(['Super gemacht! Du bist ja richtig sportlich!', 'Toll bewegt, tapferer Ritter!', 'Klasse! Jetzt bist du wieder ganz wach!', `Prima! ${G.petName()} hat mitgemacht!`]);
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
      G.addGems(2);
      G.vc.praise = tries ? 'Das war ein super Zauberspruch! Der Zauber wirkt!' : 'Wow, was für ein lauter Zauberspruch! Der Zauber wirkt!';
      setText('Der Zauber wirkt!');
      await wait(1500); if (my !== G.gen) return;
      go(n.next);
    };
    const blk = G.speakBlock(alts => n.words.some(w => G.matchWord(alts, w.toUpperCase())), done, async () => {
      tries++;
      if (tries >= 2) return done();
      const t = `Fast! Ruf noch ein bisschen lauter: ${n.phrase}`; setText(t); say(t);
    }, null, 'Zauberspruch gerufen');
    G.task.appendChild(blk);
  }

  /* ---------- Gefühle benennen ---------- */
  async function feel(n, my) {
    const names = n.opts.map(o => FEEL[o]);
    const ans = [].concat(n.ans);
    const prompt = `Wie fühlt sich ${n.who} jetzt? ${G.up(names.slice(0, -1).join(', '))} oder ${names[names.length - 1]}?`;
    await G.quiz({
      my, cat: null, prompt,
      opts: n.opts.map(o => ({ v: ans.includes(o) ? ans[0] : o, label: FEEL[o], html: `${A.face(o)}<small>${FEEL[o]}</small>` })), ans: ans[0], cls: 'faces',
      tip: `Schau dir das Gesicht genau an. ${n.why}`, solve: `${G.up(n.who)} ist ${ans.map(a => FEEL[a]).join(' und ')}.`,
      praise: `Genau! ${G.up(n.who)} ist ${ans.map(a => FEEL[a]).join(' und ')}. ${n.why}`
    });
    if (my !== G.gen) return;
    go(n.next);
  }

  /* ---------- Kampf: gewaltfrei mit Zauberfunken ---------- */
  async function boss(n, my) {
    const S = G.S, gen = n.gen;
    const draw = () => setScene(n, { mood: S.meter > S.meterMax / 2 ? 'angry' : 'sad' });
    draw();
    if (S.meter == null) { S.meterMax = G.taskCount(n.base); S.meter = S.meterMax; S.ti = 0; S.shieldUsed = false; G.save(); }
    G.bossbar(true, G.GENNAME[gen]);
    G.onMiss = async () => { G.anim('gen', 'jump'); };
    G.inBoss = true;
    document.body.classList.add('tasking');
    while (S.meter > 0) {
      if (my !== G.gen) return;
      if (!S.choice.mid && n.mid && S.meter <= S.meterMax / 2) {
        G.clear(); G.onMiss = null;
        const m = n.mid(); setText(m.say); say(m.say);
        const c = await G.choose(m.opts);
        if (my !== G.gen) return;
        S.choice.mid = c.v; G.clear();
        if (c.v === 'pet') { S.boost = 1; G.anim('pet', 'jump'); G.anim('anni', 'jump'); G.anim('michi', 'jump'); }
        else { G.addGems(3); sfx('fanfare'); }
        G.save();
        setText(c.res); await say(c.res);
        if (my !== G.gen) return;
        G.onMiss = async () => { G.anim('gen', 'jump'); };
      }
      G.clear();
      await G.T[n.tasks[S.ti % n.tasks.length]](my);
      if (my !== G.gen) return;
      S.ti++;
      const dmg = 1 + (S.boost ? 1 : 0); S.boost = 0;
      S.meter = Math.max(0, S.meter - dmg); G.save();
      G.clear();
      G.anim('maxi', 'jump'); G.sparkle(); sfx('magic');
      await wait(450); if (my !== G.gen) return;
      draw(); G.anim('gen', 'wiggle'); G.burst(74, 42); G.bossbar(true);
      if (S.meter > 0) { const o = pick(G.HIT[gen]); setText(o); await say(o); }
      if (my !== G.gen) return;
    }
    G.onMiss = null; G.inBoss = false; S.meter = null; G.save();
    sfx('fanfare');
    // Bosskampf gewonnen: 5 Taler. Der passende Helm des Landes bringt einen extra.
    const helm = { spuk: 'geweih', tempel: 'muetze', koenig: 'geisterkrone' }[S.camp];
    const bonus = helm && G.P.eq.helm === helm ? 1 : 0;
    G.addCoins(5 + bonus, $('stage'));
    G.vc.praise = `Geschafft! Dafür bekommst du ${G.zw(5 + bonus)} Goldtaler${bonus ? `, einen extra für ${(G.FEM || {})[helm] ? 'deine' : 'deinen'} ${G.ITEMS.helm[helm]}` : ''}!`;
    go(n.next);
  }

  /* ---------- Land geschafft: Sticker, Urkunde, zurück zur Karte ---------- */
  async function end(n, my) {
    const camp = n.camp;
    G.P.done[camp] = true;
    G.P.certs[camp] = { date: Date.now(), gems: G.S.gems, coins: G.S.coins || 0, choice: G.S.choice, found: G.S.found, pet: G.P.pet, michi: G.P.michi };
    G.saveP();
    sfx('fanfare');
    await G.button('Zur Urkunde', 'gold big', A.icon.star); if (my !== G.gen) return;
    cert(camp, true);
    G.S = G.fresh('map', null); G.save();
  }

  function certLines(camp, c) {
    const ch = c.choice || {}, pet = G.PETS[c.pet]?.name || 'dein Tier';
    const items = (c.found || []).map(f => { const [k, i] = f.split(':'); return G.ITEMS[k]?.[i] ? `Du hast ${accOf(k, i)} ${G.ITEMS[k][i]} bekommen.` : ''; });
    const mid = ch.mid === 'pet' ? ({ spuk: 'Mimi hat dir geholfen.', tempel: 'Funki hat dir geholfen.', koenig: 'Blitz hat dir geholfen.' }[camp] || `${pet} hat dir geholfen.`) : ch.mid ? 'Du warst ganz besonders mutig.' : '';
    const L = {
      spuk: [ch.path === 'gang' ? 'Du hast mit Michi den Geheimgang gefunden.' : 'Du bist durch das quietschende Knarrtor gegangen.', mid, 'Rasselrudi hat jetzt eine Laterne und keine Angst mehr im Dunkeln.'],
      tempel: [ch.path === 'bruecke' ? 'Du bist mit Blitz über die Hängebrücke gegangen.' : 'Du hast mit Funki die Laternenhalle hell gemacht.', mid, 'Flackers Kerze brennt wieder, und im Tempel leuchten tausend Kerzen.'],
      koenig: ['Du hast das Rentier Komet aus dem Schnee befreit.', ch.path === 'flug' ? 'Du bist mit Komet zum höchsten Turm geflogen.' : 'Du hast mit den Huscheln Kekse gebacken.', mid, 'König Huhubert hat sein allererstes Geschenk bekommen.'],
      fest: ['Du hast mit dem Weihnachtsmann alle Geschenke verteilt.', 'Die Huschel haben beim Tragen geholfen.', 'Du hast den Weihnachtsstern auf den Baum gesetzt.', 'Alle Freunde haben zusammen Weihnachten gefeiert.']
    }[camp];
    const mi = c.michi ? `Dein kleiner Bruder Michi war als ${c.michi === 'engel' ? 'Engelchen' : 'Wichtel'} dabei.` : '';
    return [...L, mi, ...items].filter(Boolean);
  }
  const certCast = () => [...G.PET({ pose: 'cheer' }), ...G.MICHI({ pose: 'cheer' }), G.MX({ pose: 'cheer' }), ...G.ANNI({ pose: 'cheer' })];
  const CERT_ART = {
    spuk: () => A.scene('spukhalle', [...certCast(), ['rassel', 960, 630, .85, { mood: 'happy' }, false, 'g']]),
    tempel: () => A.scene('tempel', [...certCast(), ['flacker', 960, 630, .85, { mood: 'happy' }, false, 'g']]),
    koenig: () => A.scene('thronsaal', [...certCast(), ['geisterkoenig', 960, 630, .85, { mood: 'happy', present: true }, false, 'g']]),
    fest: () => A.scene('weihnachtsfest', [...certCast(), ['santa', 900, 628, .8, { mood: 'laugh' }, false, 'g'], ['rentier', 1090, 626, .66, { mood: 'happy' }, true, 'r']])
  };
  function cert(camp, fresh) {
    G.gen++; stopListen();
    const c = G.P.certs[camp]; if (!c) return;
    G.bossbar(false); G.dots(0);
    const region = G.REGIONS[camp], big = camp === 'fest';
    $('cert').innerHTML = `<div class="sheetCard${big ? ' bigCert' : ''}">
      <h2>${big ? 'Große Ritter-Urkunde' : 'Ritter-Urkunde'}</h2>
      <div class="certArt">${CERT_ART[camp]()}</div>
      <p><b>Ritter Maxi</b> hat ${big ? 'mit allen Freunden <b>Weihnachten gerettet</b>' : `<b>${region}</b> gerettet`}!</p>
      <div class="medal">${big ? (A.item('sword', 'stern') + A.icon.star.repeat(3)) : A.icon.star.repeat(3)}</div>
      <ul class="certList">${certLines(camp, c).map(l => `<li>${esc(l)}</li>`).join('')}</ul>
      <p class="gemLine"><span class="ico">${A.icon.coin || A.icon.gem}</span> ${c.coins || 0} Goldtaler &nbsp; <span class="ico">${A.icon.gem}</span> ${c.gems} Edelsteine</p>
      <p class="hint">${new Date(c.date).toLocaleDateString('de-DE')}</p>
      <div class="row"><button class="btn gold big" id="bCertMap">${A.icon.map} Zur Landkarte</button></div>
    </div>`;
    showOnly('cert');
    $('bCertMap').onclick = () => { sfx('tap'); showMap(); };
    if (fresh) {
      say(big ? 'Das hast du großartig gemacht, Ritter Maxi! Weihnachten ist gerettet. Hier ist deine große Weihnachts-Urkunde. Hurra!'
        : `Das hast du toll gemacht, Ritter Maxi! ${RA[camp][0]} ${region} ist gerettet. Hier ist deine Ritter-Urkunde. Und im Album klebt ein neuer Sticker!`.replace('!  ', '! '));
    }
  }

  /* ---------- Landkarte ---------- */
  function mapText() {
    const nx = nextRegion();
    if (!nx) return 'Weihnachten ist gerettet! Du kannst jeden Ort nochmal spielen. Oder du gehst zum Schmied in der Rüstkammer.';
    if (nx === 'fest') return 'Der Weihnachtsstern ist wieder ganz! Jetzt kann der Weihnachtsmann losfliegen. Tippe auf den Schlitten!';
    const S = G.S;
    if (S.camp && S.camp !== 'map' && S.camp !== 'prolog' && S.node && !G.P.done[S.camp]) return `Weiter geht’s ${RA[S.camp][2]} ${G.REGIONS[S.camp]}! Tippe darauf.`;
    const n = stars();
    return n ? `Super, du hast schon ${n === 1 ? 'ein Stück' : G.zw(n) + ' Stücke'} vom Weihnachtsstern! Der leuchtende Schild zeigt dir den Weg ${RA[nx][1]} ${G.REGIONS[nx]}.` : 'Die Reise beginnt bei der Geisterburg. Tippe auf die Burg!';
  }
  function showMap() {
    G.gen++; stopListen(); stopSpeech();
    const st = { done: G.P.done, unlocked: { tempel: unlocked('tempel'), koenig: unlocked('koenig'), fest: unlocked('fest') } };
    $('mapArt').innerHTML = (A.map4 || A.map3 || A.map)(st);
    const nx = (G.S.camp && G.N[G.S.node] && !G.P.done[G.S.camp] && G.S.camp !== 'prolog' && G.S.camp !== 'map') ? G.S.camp : nextRegion();
    $('mapArt').querySelector(`.pin[data-pin="${nx}"]`)?.classList.add('next');
    $('mapArt').querySelectorAll('.region').forEach(r => {
      const act = () => pickRegion(r.dataset.r);
      r.addEventListener('click', act);
      r.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); act(); } });
    });
    $('mapArt').querySelectorAll('.pin').forEach(p => p.addEventListener('click', () => pickRegion(p.dataset.pin)));
    const STK = { spuk: 'rassel', tempel: 'flacker', koenig: 'koenig', fest: 'santa' };
    $('mapBtns').innerHTML = ORDER.map(r => `<button class="regBtn${G.P.done[r] ? ' done' : ''}${r === nx ? ' next' : ''}${unlocked(r) ? '' : ' locked'}" data-r="${r}" aria-label="${G.REGIONS[r]}">${A.sticker(STK[r])}<small>${G.REGIONS[r]}</small>${G.P.done[r] ? `<i>${A.icon.star}</i>` : ''}</button>`).join('');
    $('mapBtns').querySelectorAll('.regBtn').forEach(b => b.onclick = () => pickRegion(b.dataset.r));
    $('mapStar').innerHTML = A.star ? A.star(stars()) : '';
    showOnly('map');
    const t = mapText(); $('map').dataset.say = t; say(t);
  }
  function pickRegion(r) {
    unlockSpeech(); sfx('tap');
    if (r === 'home') return showArmory();
    if (!G.CAMP[r]) return;
    if (!unlocked(r)) {
      const prev = ORDER[ORDER.indexOf(r) - 1];
      return say(r === 'fest' ? 'Der Schlitten kann erst losfliegen, wenn der Weihnachtsstern wieder ganz ist.' : `Dahin geht es später. Zuerst geht es ${RA[prev][1]} ${G.REGIONS[prev]}.`);
    }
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

  /* ---------- Rüstkammer mit Schmied ---------- */
  let armWho = 'maxi';
  function showArmory() {
    G.gen++; stopListen();
    armWho = 'maxi';
    renderArmory();
    showOnly('armory');
    const t = 'Das ist deine Rüstkammer. Tippe auf einen Helm, ein Schwert, einen Schild oder einen Umhang. Oben kannst du auch Ritter Eren anziehen. Beim Schmied gibt es neue Umhänge für Goldtaler.';
    $('armory').dataset.say = t; say(t);
  }
  const shopPrice = (k, id) => G.SHOP[k + ':' + id];
  // Wer wird angezogen? Maxi, Ritter Eren oder (sobald sie dabei ist) Ritterin Anni
  const WHO = {
    maxi: { name: 'Ritter Maxi', fig: 'maxi', eq: () => G.P.eq, kinds: ['helm', 'sword', 'shield', 'cape'], intro: 'Hier ziehst du Ritter Maxi an.' },
    eren: { name: 'Ritter Eren', fig: 'eren', eq: () => G.P.ereneq, kinds: ['helm', 'sword', 'shield', 'cape'], intro: 'Hier kannst du Ritter Eren anziehen. Er darf alles tragen, was du gefunden hast!' },
    anni: { name: 'Anni', fig: 'anni', eq: () => G.P.annieq, kinds: ['helm', 'cape'], intro: 'Hier kannst du Anni anziehen: einen Hut oder Helm und einen Umhang.' }
  };
  function armIds(who, k) {
    if (who === 'anni' && k === 'helm') return Object.keys(G.ANNI_HATS);
    const own = who === 'eren' ? Object.keys(G.EREN_OWN[k] || {}) : [];
    return [...own, ...Object.keys(G.ITEMS[k])];
  }
  const armName = (k, id) => (G.EREN_OWN[k] || {})[id] || G.ITEMS[k][id] || G.ANNI_HATS[id];
  const armOwn = (who, k, id) => !id || (who === 'anni' && k === 'helm' && id === 'kapitaen') || (who === 'eren' && !!(G.EREN_OWN[k] || {})[id]) || (G.P.items[k] || []).includes(id);
  function renderArmory() {
    if (armWho === 'anni' && !G.P.anni) armWho = 'maxi';
    const W = WHO[armWho], eq = W.eq(), anni = armWho === 'anni';
    if (!G.P.ereneq) G.P.ereneq = { helm: 'eren', sword: 'silber', shield: 'eren', cape: null };
    const tabs = ['maxi', 'eren', ...(G.P.anni ? ['anni'] : [])];
    $('armMaxi').innerHTML = `<div class="whoTabs">${tabs.map(w => `<button class="btn small${w === armWho ? ' on' : ''}" data-who="${w}">${{ maxi: 'Maxi', eren: 'Eren', anni: 'Anni' }[w]}</button>`).join('')}</div>`
      + A.figure(W.fig, { pose: 'cheer', eq }, '-160 -360 320 370')
      + `<p class="gemLine"><span class="ico">${A.icon.coin || A.icon.gem}</span> <b>${G.P.coins}</b> Goldtaler</p>`;
    $('armMaxi').querySelectorAll('[data-who]').forEach(b => b.onclick = () => { sfx('tap'); armWho = b.dataset.who; renderArmory(); say(WHO[armWho].intro); });
    $('armRows').innerHTML = W.kinds.map(k => {
      const none = k === 'cape' ? `<button class="armItem${eq.cape ? '' : ' on'}" data-k="cape" data-id="" aria-label="ohne Umhang"><b class="none">–</b></button>` : '';
      return `<div class="armRow"><h3>${anni && k === 'helm' ? 'Hüte und Helme' : KIND_NAME[k]}${k === 'cape' ? ` <small class="smith">${A.icon.anvil || ''} beim Schmied</small>` : ''}</h3><div class="armItems">${none}${armIds(armWho, k).map(id => {
        const own = armOwn(armWho, k, id);
        const on = eq[k] === id, price = !anni && shopPrice(k, id);
        const art = (anni && k === 'helm' && id === 'kapitaen') ? A.figure('anni', { eq: { helm: 'kapitaen' } }, '-50 -302 140 100') : A.item(k, id, armWho === 'eren' ? 'E' : 'M');
        return `<button class="armItem${own ? '' : ' locked'}${on ? ' on' : ''}${!own && price ? ' shop' : ''}${(G.EREN_OWN[k] || {})[id] ? ' erenOwn' : ''}" data-k="${k}" data-id="${id}" aria-label="${own ? armName(k, id) : 'noch nicht gefunden'}">${art}${own ? '' : price ? `<span class="price">${A.icon.coin || ''}${price}</span>` : '<b>?</b>'}</button>`;
      }).join('')}</div></div>`;
    }).join('');
    $('armRows').querySelectorAll('.armItem').forEach(b => b.onclick = () => {
      const k = b.dataset.k, id = b.dataset.id || null;
      const name = id ? armName(k, id) : '';
      if (!armOwn(armWho, k, id)) {
        const price = !anni && shopPrice(k, id);
        if (!price) { sfx('tap'); return say(anni ? 'Den Helm findet Maxi noch auf der Reise. Dann darf Anni ihn auch tragen!' : armWho === 'eren' ? 'Den findet Maxi noch auf der Reise. Dann darf Eren ihn auch tragen!' : 'Den findest du noch auf deiner Reise. Halte gut Ausschau!'); }
        if (G.P.coins < price) { sfx('tap'); return say(`Der Schmied sagt: «schmied|Der ${name} kostet ${G.zw(price)} Goldtaler. Du hast ${G.zw(G.P.coins)}. Sammle noch ein paar Taler bei den Rätseln!»`); }
        G.P.coins -= price; addItem(k, id); eq[k] = id; G.saveP(); G.hud();
        sfx('anvil'); setTimeout(() => sfx('ok'), 300);
        renderArmory();
        return say(`Kling, klang! Der Schmied macht ${armWho === 'eren' ? 'für Eren ' : 'dir '}den ${name}. Er kostet ${G.zw(price)} Goldtaler. Sieht toll aus!`);
      }
      eq[k] = id; G.saveP(); sfx('ok');
      renderArmory();
      $('armMaxi').classList.remove('pop'); void $('armMaxi').offsetWidth; $('armMaxi').classList.add('pop');
      const t = !id ? `${W.name} trägt jetzt keinen Umhang.` : `${W.name} trägt jetzt ${k === 'helm' && anni && id === 'kapitaen' ? 'den Kapitänshut' : `${accOf(k, id)} ${name}`}. Sehr schick!`;
      say(armWho === 'eren' && id ? `${t} Eren ruft: «eren|${pick(['Wow, danke, Maxi! Jetzt sehen wir beide super aus!', 'Cool! Damit bin ich der schickste Ritter!', 'Juhu! Das gefällt mir!', 'Passt wie angegossen!'])}»` : t);
    });
  }

  /* ---------- Album mit Schatzkiste ---------- */
  function showAlbum() {
    G.gen++; stopListen();
    const n = G.P.stickers.length, gems = G.P.gems, coins = G.P.coins;
    const pile = Math.min(24, gems);
    $('albumChest').innerHTML = `<div class="chestBox">${A.figure('chest', { open: true }, '-110 -200 220 220')}<div class="gemPile">${Array.from({ length: pile }, () => `<span>${A.icon.gem}</span>`).join('')}</div></div>
      <p class="gemLine"><span class="ico">${A.icon.gem}</span> <b>${gems}</b> Edelsteine &nbsp; <span class="ico">${A.icon.coin || ''}</span> <b>${coins}</b> Goldtaler</p>
      <div class="albumStar">${A.star ? A.star(stars()) : ''}<small>Weihnachtsstern: ${stars()} von 3</small></div>`;
    $('albumStickers').innerHTML = `<h3>Sticker</h3><div class="stickers">${STICKERS.map(id => G.P.stickers.includes(id)
      ? `<button class="sticker" data-s="${id}" aria-label="${STICKER_NAME[id]}">${A.sticker(id)}<small>${STICKER_NAME[id]}</small></button>`
      : `<div class="sticker empty"><b>?</b></div>`).join('')}</div>`;
    $('albumStickers').querySelectorAll('.sticker[data-s]').forEach(b => b.onclick = () => { sfx('pop'); say(`Das ist ${STICKER_SAY[b.dataset.s]}.`); });
    const certs = ORDER.filter(c => G.P.certs[c]);
    $('albumCerts').innerHTML = certs.length ? `<h3>Urkunden</h3><div class="row">${certs.map(c => `<button class="btn" data-c="${c}">${A.icon.star} ${G.REGIONS[c]}</button>`).join('')}</div>` : '';
    $('albumCerts').querySelectorAll('[data-c]').forEach(b => b.onclick = () => { sfx('tap'); cert(b.dataset.c, false); });
    showOnly('album');
    const t = `Das ist dein Album. Du hast schon ${n === 1 ? 'einen Sticker' : n + ' Sticker'}, ${coins === 1 ? 'einen Goldtaler' : coins + ' Goldtaler'} und ${gems === 1 ? 'einen Edelstein' : gems + ' Edelsteine'} gesammelt!`;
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
  $('chest').onclick = $('purse').onclick = () => { sfx('tap'); $('album').dataset.from = 'game'; showAlbum(); };
  $('bMap').onclick = () => { sfx('tap'); showMap(); };

  /* ---------- Start ---------- */
  function showStart() {
    G.gen++; stopSpeech(); stopListen();
    $('startArt').innerHTML = A.scene('winterburg', [...G.MICHI().map(p => (p[1] = 190, p)), ['maxi', 330, 615, 1.05, { pose: 'cheer', eq: G.P.eq }, false, 'm'], ['eren', 470, 618, .9, { pose: 'cheer', eq: G.P.ereneq }, false, 'e'], ['anni', 600, 618, .9, { pose: 'cheer', eq: G.P.annieq }, false, 'a'], ['santa', 800, 628, .85, { mood: 'laugh' }, false, 's'], ['rentier', 1010, 626, .7, { mood: 'happy' }, true, 'r'], ['geist', 900, 330, .45, { mood: 'laugh', hat: 'muetze' }, false, 'h']]);
    $('bStart').innerHTML = `${A.icon.play} ${G.P.intro ? 'Weiterspielen' : 'Abenteuer starten'}`;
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
    $('oDiff').value = String(O.diff); $('oNap').checked = O.nap; $('oPenalty').checked = O.penalty;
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
      G.store('maxi4-opts', O); renderParents();
    });
    const keys = Object.keys(G.ST).sort();
    $('stats').innerHTML = keys.length ? keys.map(k => { const s = G.ST[k]; const name = k.startsWith('w:') ? k.slice(2) : k; return `<span class="${s.bad > s.ok ? 'weak' : ''}">${esc(name)}: ${s.ok} richtig, ${s.bad} geübt</span>`; }).join('') : '<span>Noch keine Buchstaben oder Wörter geübt.</span>';
    resetArmed = false; $('bResetP').textContent = 'Spielstand löschen';
  }
  const saveO = () => G.store('maxi4-opts', O);
  $('oMic').onchange = e => { O.mic = e.target.checked; G.vc.micOff = false; saveO(); };
  $('oStrict').onchange = e => { O.strict = e.target.value; saveO(); };
  $('oDiff').onchange = e => { O.diff = e.target.value; saveO(); renderParents(); };
  $('oNap').onchange = e => { O.nap = e.target.checked; saveO(); };
  $('oPenalty').onchange = e => { O.penalty = e.target.checked; saveO(); };
  $('oEngine').onchange = e => { O.engine = e.target.value; G.vc.engine = null; saveO(); G.chooseEngine().then(() => { renderParents(); say('Hallo Maxi! So klinge ich.', false); }); };
  $('oVname').onchange = e => { O.vname = e.target.value; G.vc.deV = G.vc.voices.find(v => v.name === O.vname) || G.vc.deV; saveO(); say('Hallo Maxi! So klinge ich.', false); renderParents(); };
  $('oVoice').onchange = e => { O.voice = e.target.checked; if (!O.voice) stopSpeech(); saveO(); };
  $('oRate').onchange = e => { O.rate = +e.target.value; saveO(); };
  $('oLen').onchange = e => { O.len = +e.target.value; saveO(); };
  $('bReset').onclick = () => { G.ST = {}; G.store('maxi4-stats', G.ST); renderParents(); };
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
  $('purse').querySelector('.ico').innerHTML = A.icon.coin || A.icon.gem;
  document.querySelectorAll('.screenTop [data-close]').forEach(b => { b.innerHTML = A.icon.home; });
  $('map').querySelector('[data-close]').setAttribute('aria-label', 'Zur Startseite');
  $('armory').querySelector('[data-close]').innerHTML = A.icon.map; $('armory').querySelector('[data-close]').setAttribute('aria-label', 'Zur Landkarte');
  $('album').querySelector('[data-close]').innerHTML = A.icon.next; $('album').querySelector('[data-close]').classList.add('back');
  document.querySelectorAll('.screenTop [data-say]').forEach(b => { b.innerHTML = A.icon.speaker; });
  $('bArmory').innerHTML = `${A.icon.helm} Rüstkammer`;
  $('bAlbum').innerHTML = `${A.icon.album} Album`;

  /* ---------- Testhilfe ---------- */
  window.maxiDebug = {
    go: (id, set = {}, pset = {}) => { hideAll(); Object.assign(G.P, { pet: G.P.pet || 'dragon', michi: G.P.michi || 'wichtel', intro: true }, pset); const camp = Object.keys(G.CAMP).find(c => id[0] === G.CAMP[c][0]) || 'spuk'; G.S = Object.assign(G.fresh(camp, id), set); G.resetScene(); go(id); },
    map: pset => { Object.assign(G.P, pset || {}); showMap(); }, armory: showArmory, album: showAlbum, nap, cert: c => cert(c, false), start: showStart
  };

  /* ---------- Zustand bei neuer Version behalten ---------- */
  window.claude?.hot?.snapshot?.(() => ({ S: G.S, open: $('start').hidden && $('map').hidden && $('armory').hidden && $('album').hidden && $('cert').hidden && $('nap').hidden }));
  const boot = d => {
    try { const s = JSON.parse(localStorage.getItem('maxi4-save')); if (s && s.camp && G.N[s.node]) G.S = Object.assign(G.fresh(s.camp, s.node), s); } catch { }
    G.hud();
    if (d && d.S && d.open && d.S.camp && G.N[d.S.node]) { G.S = Object.assign(G.fresh(d.S.camp, d.S.node), d.S); hideAll(); run(G.S.node); }
    else showStart();
  };
  window.claude?.hot?.ready ? window.claude.hot.ready(boot) : boot(window.claude?.hot?.data ?? {});
}
