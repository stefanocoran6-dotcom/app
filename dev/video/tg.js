// tg.js · Il TG di Rally: lo studio (set fisso) e la regia.
// Ogni fotogramma è funzione del tempo t (secondi), senza stato nascosto: lo stesso t dà sempre lo stesso disegno.
// Dipende da rally4.js (scheletro di Rally) e da window.VIDEO (scheda del video del giorno).
// Uso: TG.init(VIDEO, tempiVeri?) poi TG.frame(t, uid) -> stringa HTML 1080x1920.
// La scheda dell'episodio (video.js) sceglie schermate e gesti da due librerie (SCREENS e G, più sotto) e li aggancia alle parole.
const TG = (function () {
  const W = 1080, H = 1920, TAU = Math.PI * 2, S = Math.sin, Co = Math.cos, ex = Math.exp;
  // colori e caratteri dell'app
  const C = { ink: '#1A1A1A', az: '#8EC5FF', azL: '#A9D3FF', menta: '#7EE0B5', pesca: '#FFC9A3', lilla: '#D6C8FF', lillaL: '#ECE6FF', lillaD: '#B9A6F2',
    rosa: '#FFB4C8', giallo: '#FFD43B', grigio: '#C4CAD6', mut: '#4A4F5A', fuoco: '#FF9A5A' };
  const DISP = "'Bricolage Grotesque',system-ui,sans-serif", MONO = "'IBM Plex Mono',ui-monospace,monospace";
  // zona sicura di TikTok (prudente): fuori da qui solo sfondo
  const SAFE = { l: 60, t: 250, r: 920, b: 1440 }, CX = 490;
  // misure dello studio
  const MX = 80, MY = 262, MW = 820, MH = 410;      // schermo
  const RW = 500, RY = 690;                         // Rally (larghezza, bordo alto)
  const DY = 1090;                                  // piano del bancone
  const NY = 1146, NH = 66;                         // nastro
  const SY = 1256, SH = 182;                        // sottotitoli
  const WPS = 2.2, ARIA = .3;                       // parole al secondo e aria tra le battute (stima, prima della voce)

  const E = R4M.ease;
  const clamp = (x, a, b) => x < a ? a : x > b ? b : x, lerp = (a, b, k) => a + (b - a) * k;
  const seg = (t, a, b) => clamp((t - a) / (b - a), 0, 1);
  const px = (v) => (Math.round(v * 100) / 100) + 'px';
  const esc = (s) => String(s).replace(/[&<>]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]));
  const pop = (t, t0, d, s) => t < t0 ? 0 : E.outBack(seg(t, t0, t0 + (d || .32)), s == null ? 1.7 : s);   // 0 -> 1 con rimbalzo
  const ease = (t, a, b) => E.inOut(seg(t, a, b));
  const env = (t, a, b, i, o) => E.outBack(seg(t, a, a + (i || .3)), 1.1) * (1 - E.inOut(seg(t, b - (o || .28), b)));  // 0 -> 1 -> 0
  const key = (w) => w.toLowerCase().replace(/[^a-zàèéìòù]/g, '');

  let T = null;
  // lingua dell'episodio (VIDEO.lingua: 'it' o 'en'): labiale e le poche scritte fisse dello studio
  let LANG = 'it';
  const TXT = { it: { capitolo: 'CAPITOLO', di: 'DI', segui: 'Seguimi', ultimora: "ULTIM'ORA" }, en: { capitolo: 'CHAPTER', di: 'OF', segui: 'Follow me', ultimora: 'BREAKING' } };
  const tx = (k) => (TXT[LANG] || TXT.it)[k];

  // ---------- tempi: battute, parole, sottotitoli ----------
  function plan(text, t0, dur, parole) {
    if (parole && parole.length) {                    // tempi veri dalla voce: labiale parola per parola
      const words = []; const re = /\S+/g; let m;
      while ((m = re.exec(text))) words.push({ w: m[0], i: m.index, key: key(m[0]) });
      if (parole.length !== words.length) throw new Error('TG: ' + parole.length + ' tempi per ' + words.length + ' parole');
      const seq = [];
      words.forEach((w, k) => {
        w.t = parole[k].t; w.end = Math.max(parole[k].end, w.t + .05);
        const s = r4LipSync(w.w, { lang: LANG }), d = r4LipSyncDuration(s) || .1, a = w.t - t0, sc = (w.end - w.t) / d;
        s.forEach((e) => {
          const x = { t: +(a + e.t * sc).toFixed(3), key: e.key, i: w.i + e.i };
          if (seq.length && seq[seq.length - 1].t >= x.t) seq[seq.length - 1] = x; else seq.push(x);
        });
      });
      return { seq, words };
    }
    const d0 = r4LipSyncDuration(r4LipSync(text, { lang: LANG })) || 1;
    const seq = r4LipSync(text, { lang: LANG, rate: d0 / dur });
    const words = []; const re = /\S+/g; let m;
    while ((m = re.exec(text))) words.push({ w: m[0], i: m.index, key: key(m[0]) });
    words.forEach((w, k) => {
      if (parole && parole[k]) { w.t = parole[k].t; return; }           // tempi veri dalla voce
      let tt = null; for (const e of seq) { if (e.i >= w.i) { tt = e.t; break; } }
      w.t = t0 + (tt == null ? dur : tt);
    });
    words.forEach((w, k) => { w.end = k + 1 < words.length ? words[k + 1].t : t0 + dur; });
    return { seq, words };
  }
  // sottotitoli automatici: dal testo da mostrare ("mostra": numeri in cifre, *parola* evidenziata, stesse parole della voce)
  // ai blocchi di 2-4 parole. Il taglio cade sulla punteggiatura, mai dentro un'evidenziazione, e un blocco non finisce con "di", "la"...
  const DEBOLI = new Set(('il lo la i gli le un una uno di da a in per con su tra fra del dello della dei degli delle al allo alla ai agli alle ' +
    'dal dallo dalla dai dagli dalle nel nello nella nei negli nelle sul sullo sulla e ed o che ma se non suo sua suoi sue quel quella questo questa ' +
    'si ci ne mi ti vi più ' +
    'the an of to on at for with and or but that his her its their is was by from as into than this these those').split(' '));
  function autoBlocchi(testo, n, id) {
    const tk = testo.trim().split(/\s+/);
    if (tk.length !== n) throw new Error('TG: "mostra" di "' + id + '" ha ' + tk.length + ' parole, la voce ' + n);
    const bare = (w) => w.replace(/\*/g, ''), fine = (w) => (/[.?!]$/.test(bare(w)) ? 6 : /[:;]$/.test(bare(w)) ? 3 : /,$/.test(bare(w)) ? 1.2 : 0);
    const aperta = []; let open = false;
    tk.forEach((w, i) => { if ((w.match(/\*/g) || []).length % 2) open = !open; aperta[i] = open; });
    const cost = (a, b) => {
      const s = tk.slice(a, b), L = s.map(bare).join(' ').length, last = bare(s[s.length - 1]).toLowerCase().replace(/[.,:;?!]+$/, '');
      let c = (s.length === 5 ? (L <= 22 ? 1 : 3.6) : .4 * (s.length - 3) ** 2 + (s.length === 1 ? 3 : 0)) + (L > 24 ? (L - 24) * .35 : 0);
      if (L < 9) c += 1.5;                                                       // un blocco troppo corto resta a schermo meno di 0,6 s
      if (L < 13 && /[.?!]$/.test(bare(s[s.length - 1])) && s.length < 3) c += 1;   // la coda corta di una frase si appoggia al blocco prima
      for (let k = a; k < b - 1; k++) c += fine(tk[k]);                       // la punteggiatura dentro il blocco costa
      if (b < tk.length) { if (aperta[b - 1]) c += 100; if (DEBOLI.has(last)) c += 2; if (!fine(tk[b - 1])) c += .5; }
      return c;
    };
    const best = [0], from = [0];
    for (let i = 1; i <= tk.length; i++) {
      best[i] = Infinity;
      for (let s = 1; s <= 5 && s <= i; s++) { const c = best[i - s] + cost(i - s, i); if (c < best[i]) { best[i] = c; from[i] = i - s; } }
    }
    const out = []; for (let i = tk.length; i > 0; i = from[i]) out.unshift(tk.slice(from[i], i));
    return out.map((x) => [x.length, x.join(' ')]);
  }
  // pausa prima di ogni battuta: "pausa" nella scena, altrimenti un respiro in più prima di ogni capitolo (pausaCapitolo, di solito 0,6 s).
  // scene.cjs applica la stessa regola per tempi.py, così i tempi stimati e quelli veri hanno le stesse pause.
  function pausaScene(V) {
    const cap = {}; (V.capitoli || []).forEach((c) => { cap[c.scena] = 1; });
    const PC = V.pausaCapitolo == null ? .6 : V.pausaCapitolo;
    return V.scene.map((s, j) => s.pausa != null ? s.pausa : (j && cap[s.id]) ? PC : 0);
  }
  // ---------- appuntamenti: "scena:parola" -> secondi ----------
  // "fatto:Prime" = quando Rally dice "Prime" nella scena fatto · "fatto:il#2" = la seconda volta che dice "il"
  // "come:@inizio" / "come:@fine" = inizio e fine della battuta · {a:'fatto:Prime', d:-.12} = con uno scarto in secondi
  function tc(c, d) {
    if (c == null) return null;
    if (typeof c === 'number') return c + (d || 0);
    if (typeof c === 'object') return tc(c.a, (c.d || 0) + (d || 0));
    const m = String(c).match(/^([^:]+):(.+)$/);
    if (!m) throw new Error('TG: appuntamento senza scena: ' + c);
    const s = T.by[m[1]]; if (!s) throw new Error('TG: scena sconosciuta: ' + m[1]);
    let w = m[2], n = 1; const h = w.match(/^(.*)#(\d+)$/); if (h) { w = h[1]; n = +h[2]; }
    if (w === '@inizio') return s.t0 + (d || 0);
    if (w === '@fine') return s.t1 + (d || 0);
    const k = key(w), f = s.words.filter((x) => x.key === k)[n - 1];
    if (!f) throw new Error('TG: parola non trovata: ' + c);
    return f.t + (d || 0);
  }
  // risolve una volta sola tutti gli appuntamenti di schermate e gesti: a -> _t, fino -> _f, su -> _su, giu -> _giu, pulse -> _p, oltre -> _o
  function risolvi(o) {
    if (Array.isArray(o)) { o.forEach(risolvi); return; }
    if (!o || typeof o !== 'object') return;
    Object.keys(o).forEach((k) => { if (o[k] && typeof o[k] === 'object' && k !== 'a' && k !== 'fino') risolvi(o[k]); });
    if (o.a != null) o._t = tc(o.a, o.d);
    if (o.fino != null) o._f = tc(o.fino, o.fd);
    if (o.su != null) o._su = tc(o.su, o.sd);
    if (o.giu != null) o._giu = tc(o.giu, o.gd);
    if (o.pulse != null) o._p = tc(o.pulse, o.pd);
    if (o.oltre != null) o._o = tc(o.oltre, o.od);
    if (o.sporgi != null && typeof o.sporgi !== 'boolean') o._s = tc(o.sporgi, o.spd);
    if (Array.isArray(o.tocchi)) o._tocchi = o.tocchi.map((x) => tc(x));
  }

  function init(V, tempi) {
    LANG = V.lingua === 'en' ? 'en' : 'it';
    let t = .2;
    const P0 = pausaScene(V);                       // prima di ogni capitolo un respiro in più (lo stesso che usa tempi.py)
    const sc = V.scene.map((s, j) => {
      const n = s.dice.trim().split(/\s+/).length, real = tempi && tempi[s.id], pausa = P0[j];
      if (!real) t += pausa;
      const t0 = real ? real.t0 : t, dur = real ? real.dur : n / WPS;
      const pl = plan(s.dice, t0, dur, real && real.parole);
      t = t0 + dur + ARIA;
      let w = 0;
      const B = s.blocchi || autoBlocchi(s.mostra || s.dice, n, s.id);
      const bl = B.map((b) => { const o = { t0: pl.words[w].t, show: b[1] }; w += b[0]; return o; });
      if (w !== pl.words.length) throw new Error('TG: i blocchi di "' + s.id + '" coprono ' + w + ' parole su ' + pl.words.length);
      bl.forEach((b, i) => { b.t1 = i + 1 < bl.length ? bl[i + 1].t0 : t0 + dur + .22; });
      // con i tempi veri un blocco può restare meno di 0,6 s: si unisce al vicino (quello dopo, o quello prima se chiude la frase)
      const lungo = (x) => x.replace(/\*/g, '').length;
      for (let i = 0; i < bl.length && bl.length > 1; i++) {
        if (bl[i].t1 - bl[i].t0 >= .6) continue;
        const chiude = /[.?!]$/.test(bl[i].show.replace(/\*/g, '')), cand = chiude ? [i - 1, i + 1] : [i + 1, i - 1];
        const j = cand.find((k) => k >= 0 && k < bl.length && lungo(bl[Math.min(i, k)].show + ' ' + bl[Math.max(i, k)].show) <= 44);
        if (j == null) continue;
        const a = Math.min(i, j), b = Math.max(i, j);
        bl[a] = { t0: bl[a].t0, t1: bl[b].t1, show: bl[a].show + ' ' + bl[b].show }; bl.splice(b, 1); i = a - 1;
      }
      return { id: s.id, dice: s.dice, t0, dur, t1: t0 + dur, pausa, blocchi: bl, seq: pl.seq, words: pl.words };
    });
    T = { V, sc, by: {}, q: {}, total: sc[sc.length - 1].t1 + 1.4, env: tempi && tempi.env ? tempi.env : null, envFps: (tempi && tempi.fps) || 30 };
    sc.forEach((s) => { T.by[s.id] = s; });
    const last = sc[sc.length - 1];
    // schermate: modelli riusabili (titolo, numero, catena, scelta, confronto, grafico, saluto, griglia, formula, mappa, bolle, schermate da redazione, grafici animati)
    const SCH = JSON.parse(JSON.stringify(V.schermi || []));
    risolvi(SCH);
    T.slides = SCH.map((s, i) => {
      if (!SCREENS[s.tipo]) throw new Error('TG: schermata sconosciuta: ' + s.tipo);
      return Object.assign(s, { t0: i ? tc(s.da, s.d) : 0, fn: SCREENS[s.tipo] });
    });
    // capitoli: il cartello compare da solo nel respiro prima della prima battuta, e il titolo va sul nastro
    T.capitoli = (V.capitoli || []).map((c, i) => {
      const s = T.by[c.scena]; if (!s) throw new Error('TG: capitolo senza scena: ' + c.scena);
      return { n: i + 1, titolo: c.titolo, t0: Math.max(s.t0 - s.pausa - ARIA + .1, s.t0 - .45) };   // a metà del respiro: l'ultima scritta del capitolo prima resta leggibile
    });
    T.capitoli.forEach((c) => T.slides.push({ tipo: 'capitolo', n: c.n, titolo: c.titolo, t0: c.t0, fn: SCREENS.capitolo }));
    T.slides.sort((a, b) => a.t0 - b.t0);
    T.slides.forEach((s, i) => { s.t1 = i + 1 < T.slides.length ? T.slides[i + 1].t0 : T.total; });
    T.fineCapitoli = (T.slides.find((s) => s.tipo === 'saluto') || { t0: T.total }).t0;
    // gesti e umori di Rally
    T.gesti = JSON.parse(JSON.stringify(V.gesti || [])); risolvi(T.gesti);
    T.gesti.forEach((g) => { if (!G[g.g]) throw new Error('TG: gesto sconosciuto: ' + g.g); });
    // ambientazioni della finanza (scene_finanza.js): per un tratto la scena intera prende il posto dello studio
    T.amb = JSON.parse(JSON.stringify(V.ambientazioni || [])); risolvi(T.amb);
    T.amb.forEach((m) => {
      if (typeof scenaFinanza !== 'function' || !RALLY_SCENE[m.n]) throw new Error('TG: ambientazione sconosciuta: ' + m.n);
      if (m._f == null) m._f = m._t + 4;
    });
    // mosse intere della libreria (rally_mosse.js): per un tratto Rally fa una mossa al posto dei gesti
    T.mosse = JSON.parse(JSON.stringify(V.mosse || [])); risolvi(T.mosse);
    T.mosse.forEach((m) => {
      if (typeof rallyMossa !== 'function' || !R4M.clips[m.m]) throw new Error('TG: mossa sconosciuta: ' + m.m);
      if (m._f == null) m._f = m._t + (R4M.clips[m.m].dur || 2);
    });
    // Recitazione predefinita dello studio. La scheda può agganciarla a parole o a secondi.
    const volti = typeof RallyVolti !== 'undefined';
    T.espressioni = volti && V.espressioni !== false ? 'auto' : false;
    if (Array.isArray(V.espressioni) && V.espressioni.length) {
      if (!volti) throw Error('Carica rally_volti.js per usare la traccia espressioni');
      const traccia = V.espressioni.map(e => [tc(e.a,e.d),e.volto,e.x,e.y,e.durata,e.battito]).sort((a,b)=>a[0]-b[0]);
      if (traccia[0][0] > 0) traccia.unshift([0,'benvenuto',0,0]);
      T.espressioni = RallyVolti.track(traccia);
    }
    T.umori = (V.umori || []).map((u) => ({ t: tc(u.a, u.d), u: u.u })).sort((a, b) => a.t - b.t);
    // camera: (ingrandimento k attorno al punto fx,fy). Si muove poco e con uno scopo.
    const FR = RY + 172, K = [{ t: 0, k: 1.13, fx: CX, fy: FR }];   // FR: altezza del muso di Rally
    if (sc[1]) K.push({ t: sc[1].t0 - .3, k: 1.17, fx: CX, fy: FR }, { t: sc[1].t0 + .12, k: 1, fx: CX, fy: FR });
    T.slides.forEach((s, i) => {
      if (!i || s.tipo === 'capitolo' || s.camera === 'resta') return;      // sul cartello del capitolo la camera non si muove
      if (s.tipo === 'saluto') K.push({ t: s.t0 - .17, k: 1, fx: CX, fy: FR }, { t: s.t0 + .25, k: 1.07, fx: CX, fy: FR - 30 }, { t: T.total, k: 1.1, fx: CX, fy: FR - 30 });
      else if ((s.camera || (s.tipo === 'scelta' ? 'rally' : 'schermo')) === 'rally') K.push({ t: s.t0 + .2, k: 1, fx: CX, fy: FR }, { t: s.t1 - .3, k: 1.02, fx: CX, fy: FR });
      else { const z = s.zoom || [1, 1.06], y = s.fy || [560, 540]; K.push({ t: s.t0 + .4, k: z[0], fx: CX, fy: y[0] }, { t: s.t1 - .3, k: z[1], fx: CX, fy: y[1] }); }   // zoom e fy: si possono scegliere per schermata
    });
    if (K[K.length - 1].t < T.total) K.push(Object.assign({}, K[K.length - 1], { t: T.total }));
    T.cam = K.sort((a, b) => a.t - b.t).filter((k, i, A) => !i || k.t > A[i - 1].t + .05);
    // eventi per i suoni: una sola fonte dei tempi
    const ev = [{ t: 0, tipo: 'apertura' }];
    T.shakes = [];
    T.slides.forEach((s, i) => {
      if (i) ev.push({ t: s.t0, tipo: s.tipo === 'capitolo' ? 'capitolo' : 'cambio' });
      if (s.timbro) ev.push({ t: s.timbro._t, tipo: 'timbro' });
      (s.passi || []).forEach((p) => { if (p._t != null) ev.push({ t: p._t, tipo: 'passo' }); });
      if (s.icona && s.icona._t != null) ev.push({ t: s.icona._t, tipo: 'passo' });
      (s.termini || []).forEach((p, j, A) => { if (p._t != null) ev.push({ t: p._t, tipo: j === A.length - 1 ? 'numero' : 'cartellino' }); });
      ['tutti', 'pioggia'].forEach((k) => { if (s[k] && s[k]._t != null) ev.push({ t: s[k]._t, tipo: 'pioggia' }); });
      if (s.lente && s.lente._t != null) ev.push({ t: s.lente._t, tipo: 'cartellino' });
      (s.parti || []).forEach((p, j) => { ev.push({ t: p._t, tipo: 'numero' }); if (!j) T.shakes.push(p._t); });
      ['sinistra', 'destra'].forEach((k) => { if (s[k] && s[k]._t != null) ev.push({ t: s[k]._t, tipo: 'numero' }); });
      if (s.freccia && s.freccia._t != null) ev.push({ t: s.freccia._t, tipo: 'passo' });
      (s.fx || []).forEach((f) => {
        if (f.tipo === 'moneta') ev.push({ t: f._t, tipo: 'moneta' });
        if (f.tipo === 'cresce' || f.tipo === 'prezzo') ev.push({ t: f.tipo === 'prezzo' ? f._su : f._t, tipo: 'sale' });
        if (f.tipo === 'prezzo' && f._giu != null) ev.push({ t: f._giu, tipo: 'scende' });
      });
      (s.carte || []).forEach((c) => ev.push({ t: c._t, tipo: 'cartellino' }));
      if (s.linea && s.linea._t != null) ev.push({ t: s.linea._t, tipo: s.verso === 'su' ? 'sale' : 'scende' });
      if (s.fine && s.fine._t != null) ev.push({ t: s.fine._t, tipo: 'numero' });
      if (s.segui && s.segui._t != null) ev.push({ t: s.segui._t, tipo: 'chiusura' });
      // tabellone e bolle
      (s.mosse || []).forEach((m) => { if (m._t != null && m._t >= s.t0 - .05) ev.push({ t: m._t, tipo: m.dal ? 'passo' : 'cartellino' }); if (m.rompi && m.rompi._t != null && m.rompi._t >= s.t0) ev.push({ t: m.rompi._t, tipo: 'timbro' }); });
      if (s.comparsa && s.comparsa._t != null) ev.push({ t: s.comparsa._t, tipo: 'pioggia' });
      if (s.tipo === 'mappa') (s.chips || []).forEach((c) => { if (c._t != null) ev.push({ t: c._t, tipo: 'cartellino' }); });
      (s.testi || []).forEach((x, j) => { if (j && x._t != null) ev.push({ t: x._t, tipo: 'cartellino' }); });
      if (s.vista && s.vista._t != null) ev.push({ t: s.vista._t, tipo: 'cambio' });
      if (s.tesoro && s.tesoro._t != null && s.tesoro._t >= s.t0) ev.push({ t: s.tesoro._t, tipo: 'moneta' });
      (s.evidenzia || []).forEach((e) => { if (e._t != null) ev.push({ t: e._t, tipo: 'cartellino' }); });
      ['piccola', 'grande'].forEach((k) => { if (s.tipo === 'bolle' && s[k] && s[k]._t != null) ev.push({ t: s[k]._t, tipo: 'cartellino' }); });
      if (s.tipo === 'bolle') { (s.chips || []).forEach((c) => { if (c._t != null) ev.push({ t: c._t, tipo: 'cartellino' }); }); if (s.tesoro && s.tesoro.scritta && s.tesoro.scritta._t != null) ev.push({ t: s.tesoro.scritta._t, tipo: 'cartellino' }); }
      if (s.mangia && s.mangia._t != null) ev.push({ t: s.mangia._t, tipo: 'sale' });
      if (s.finale && s.finale._t != null) { ev.push({ t: s.finale._t, tipo: 'numero' }); T.shakes.push(s.finale._t); }
      // schermate da redazione
      if (s.tipo === 'scheda') (s.chips || []).forEach((c) => { if (c._t != null) ev.push({ t: c._t, tipo: 'cartellino' }); });
      if (s.tipo === 'possesso') { (s.nodi || []).forEach((x) => { if (x._t != null) ev.push({ t: x._t, tipo: 'passo' }); }); (s.legami || []).forEach((x) => { if (x._t != null) ev.push({ t: x._t + .2, tipo: 'cartellino' }); }); if (s.sotto && s.sotto._t != null) ev.push({ t: s.sotto._t, tipo: 'passo' }); }
      if (s.tipo === 'documento') (s.righe || []).forEach((x) => { if (x._t != null) ev.push({ t: x._t, tipo: 'passo' }); });
      if (s.tipo === 'tabellone') (s.righe || []).forEach((x) => { if (x.stato && x.stato._t != null) ev.push({ t: x.stato._t, tipo: 'timbro' }); });
      if (s.tipo === 'linea') (s.punti || []).forEach((x) => { if (x._t != null) ev.push({ t: x._t, tipo: 'passo' }); });
      eventiGrafici(s, ev);
    });
    ev.push({ t: last.t1 + .06, tipo: 'sigla' });
    const seen = {}; T.events = ev.filter((e) => e.t != null).sort((a, b) => a.t - b.t).filter((e) => { const k = e.tipo + Math.round(e.t * 20); if (seen[k]) return false; seen[k] = 1; return true; });
    R4M.define('tg', { dur: T.total, mood: 'happy', fn: recita });
    return T;
  }

  // ---------- recitazione di Rally ----------
  const hash = (n) => { const s = S(n * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };
  function breathe(P, t, a, per) {
    a = a == null ? 1 : a; per = per || 3.4; const b = S(TAU * t / per);
    P.uSy *= 1 + .013 * a * b; P.uSx *= 1 - .006 * a * b; P.hDy += -.55 * a * S(TAU * (t - .25) / per);
    P.aL += 1.6 * a * S(TAU * (t - .15) / per); P.aR -= 1.6 * a * S(TAU * (t - .15) / per);
    P.earL += 2.5 * a * S(TAU * (t - .45) / per); P.earR += 2.5 * a * S(TAU * (t - .45) / per);
    P.tail += 5 * a * S(TAU * t / 2.6); P.tailTip += 7 * a * S(TAU * (t - .3) / 2.6);
  }
  function blinkShape(x) { if (x < 0 || x > .17) return 0; if (x < .06) return E.in(x / .06) * .3 + E.smooth(x / .06) * .7; if (x < .09) return 1; return 1 - E.out((x - .09) / .08); }
  function blinks(P, t, seed) {
    const cell = 3.1, k = Math.floor(t / cell); let b = 0;
    for (let j = k - 1; j <= k; j++) {
      const t0 = j * cell + .4 + hash(j + seed) * 2.2;
      b = Math.max(b, blinkShape(t - t0)); if (hash(j * 3.7 + 9 + seed) > .72) b = Math.max(b, blinkShape(t - t0 - .27));
    }
    P.blink = Math.max(P.blink, b);
  }
  const defLook = (yaw) => yaw >= 1 ? [3, 1.2] : [1 + 2 * clamp(yaw, 0, 1), 1.2];
  function look(P, dx, dy, w) { if (w <= 0) return; const d = defLook(P.yaw), c = P.look || d; P.look = [lerp(c[0], d[0] + dx, w), lerp(c[1], d[1] + dy, w)]; }
  // una posa della libreria, dosata da w (0..1). Le parti che finalize non conosce si aggiungono in rallySVG.
  function poseOn(P, name, w) {
    const p = R4_POSES[name]; if (!p || w <= .001) return;
    const ar = p.armRot || {}, el = p.elbow || {}, af = p.armsFront || {}, hd = p.head || {};
    if (ar.L != null) P.aL += ar.L * w; if (ar.R != null) P.aR += ar.R * w;
    if (el.L != null) P.eL = (P.eL || 0) + el.L * w; if (el.R != null) P.eR = (P.eR || 0) + el.R * w;
    if (af.L && w > .5) P.fL = 1; if (af.R && w > .5) P.fR = 1;
    P.hRot += (hd.rot || 0) * w; P.hDy += (hd.dy || 0) * w; P.hDx += (hd.dx || 0) * w;
    if (!P.pose || w > P.pose.w) P.pose = { name, w: Math.min(1, w) };
    (P._x = P._x || []).push({ name, w });
  }

  // ---------- i gesti di Rally: si scelgono nella scheda dell'episodio (VIDEO.gesti) e si agganciano alle parole ----------
  // ognuno riceve P (la posa del fotogramma), t e g (il gesto, con _t = inizio, _f = fine)
  const bounce = (P, t, t0, f) => { const x = t - t0; if (x >= 0 && x < .7) { const b = ex(-x * 7) * S(TAU * 2.1 * x); P.y += -3.2 * (f || 1) * b; P.earL += 11 * b; P.earR += 11 * b; } };
  const G = {
    // si sporge verso chi guarda e apre il braccio (frase d'apertura)
    sporgi(P, t, g) { const F = g._f != null ? g._f : g._t + 2, w = env(t, g._t - .1, F - .3, .28, .3);
      P.aR += -30 * w; P.eR = (P.eR || 0) - 42 * w; P.aL += 10 * w; P.uRot += .8 * w; P.hRot += -2 * w; },
    // busto un po' più vicino alla camera
    avanti(P, t, g) { const F = g._f != null ? g._f : g._t + 2, w = ease(t, g._t, g._t + .4) * (1 - ease(t, F - .3, F + .1)); P.sy *= 1 + .02 * w; P.sx *= 1 + .02 * w; },
    // piccolo salto di sorpresa, con le orecchie che seguono
    salto(P, t, g) { bounce(P, t, g._t, g.forza); },
    // si gira verso lo schermo (tre quarti) e poi torna: preparazione prima, piccolo rimbalzo dopo
    gira(P, t, g) {
      const tA = g._t, tB = g._f != null ? g._f : tA + (g.durata || 1.12);
      const a1 = E.bump(seg(t, tA - .16, tA + .12)), a2 = E.bump(seg(t, tB - .16, tB + .12));
      const k1 = E.inOut(seg(t, tA, tA + .4)), k2 = E.inOut(seg(t, tB, tB + .4)), yaw = clamp(k1 - k2, 0, 1);
      const ov1 = t > tA + .4 ? ex(-(t - tA - .4) * 6) * S(TAU * 1.3 * (t - tA - .4)) : 0;
      const ov2 = t > tB + .4 ? ex(-(t - tB - .4) * 6) * S(TAU * 1.3 * (t - tB - .4)) : 0;
      P.yaw = Math.max(P.yaw || 0, yaw);
      P.rot += -2.2 * a1 + 3 * ov1 + 1.8 * a2 - 2.6 * ov2;
      P.sy *= 1 - .035 * a1 - .025 * a2 + .03 * E.bump(k1) + .025 * E.bump(k2);
      P.sx *= 1 + .018 * a1 + .012 * a2 - .02 * E.bump(k1) - .015 * E.bump(k2);
      look(P, 0, -3, yaw); P.hRot += -5 * yaw; P.hDy += -1.6 * yaw;
    },
    // la bacchetta: sale all'inizio, tocca lo schermo sulle parole di "tocchi", scende alla fine
    bacchetta(P, t, g) {
      const A = g._t, F = g._f != null ? g._f : A + 4;
      const ant = E.bump(seg(t, A - .06, A + .2)); P.sy *= 1 - .022 * ant; P.sx *= 1 + .012 * ant;
      const w = E.outBack(seg(t, A + .12, A + .5), 1.1) * (1 - E.inOut(seg(t, F - .5, F - .16)));
      let tap = 0; (g._tocchi || []).forEach((tn) => { tap = Math.max(tap, E.bump(seg(t, tn - .08, tn + .22))); });
      P.aR += (-40 - 9 * tap) * w; P.eR = (P.eR || 0) + (-110 + 16 * tap) * w; P.aL += 5 * w;
      if (w > .001) P._ptr = { w, rot: lerp(172, -30 - 10 * tap + 3 * S(TAU * t / 2.3), E.inOut(clamp(w, 0, 1))) };
    },
    // guarda lo schermo (dx, dy spostano lo sguardo)
    guarda(P, t, g) { const F = g._f != null ? g._f : g._t + 1, w = ease(t, g._t, g._t + .22) - ease(t, F, F + .3);
      look(P, g.dx || 0, g.dy == null ? -3 : g.dy, w); P.hRot += (g.rot == null ? 2.4 : g.rot) * w; P.hDy += -1.2 * w; },
    // segue lo schema con gli occhi, da sinistra a destra; resta a guardare fino a "oltre"
    segui(P, t, g) {
      const A = g._t, F = g._f != null ? g._f : A + 2, O = g._o != null ? g._o : F;
      const w = ease(t, A - .1, A + .15) - ease(t, O + .5, O + .8), sw = lerp(-2.4, 2.2, ease(t, A, F));
      look(P, sw, -3, w * .9); P.hRot += (1.6 * sw / 2.4) * w; P.hDy += -1 * w;
    },
    // testa inclinata: una domanda
    inclina(P, t, g) { const F = g._f != null ? g._f : g._t + 1, w = E.bump(seg(t, g._t, F)); P.hRot += 5.5 * w; P.hDx += 1.2 * w; look(P, -1.5, -2.6, w); },
    // orecchie giù: qualcosa che preoccupa
    orecchie(P, t, g) { const w = E.bump(seg(t, g._t, g._t + .8)); P.earL += -15 * w; P.earR += -15 * w; P.hDy += .9 * w; },
    // una posa della libreria di Rally (maniFianchi, indicaCamera, pensa, ...); "sporgi" lo fa avvicinare a metà
    posa(P, t, g) {
      const F = g._f != null ? g._f : g._t + 1.5; poseOn(P, g.nome, env(t, g._t, F, .3, .3));
      if (g._s != null) { const l = E.bump(seg(t, g._s - .25, g._s + .9)); P.sy *= 1 + .022 * l; P.sx *= 1 + .022 * l; P.hRot += -3.5 * l; }
    },
    // alza le spalle: "non cambia nulla"
    spalle(P, t, g) { const F = g._f != null ? g._f : g._t + 1.2, w = env(t, g._t, F, .3, .28); poseOn(P, 'scrollaSpalle', w); P.y += 1.6 * w; },
    // saluto con la mano, a fine episodio
    saluta(P, t, g) {
      const tw = t - (g._t + .02); if (tw <= -.2) return;
      const ant = E.bump(seg(tw, 0, .3)); P.sy *= 1 - .025 * ant; P.sx *= 1 + .012 * ant; P.aR += 7 * ant;
      const up = E.outBack(seg(tw, .18, .55), 1.4) * (1 - E.inOut(seg(tw, 2.5, 3.0)));
      const on = E.smooth(seg(tw, .4, .6)) * (1 - E.smooth(seg(tw, 2.3, 2.55))), ph = TAU * 2.5 * (tw - .55);
      if (up > .5) P.fR = 1;
      if (up > .001) { P.pose = { name: 'saluta', w: Math.min(1, up) }; (P._x = P._x || []).push({ name: 'saluta', w: up }); }
      P.aR += -96 * up + 6 * on * S(ph); P.eR = (P.eR || 0) + (-40 * up + 24 * on * S(ph - 1.0));
      P.hRot += 4.5 * up + .8 * on * S(ph - 1.6); P.hDx += 1 * up; P.rot += .7 * on * S(ph - .4); P.uRot += 1.2 * up; P.aL += -4 * up;
    }
  };

  function recita(P, t) {
    breathe(P, t, .8); blinks(P, t, 11);
    // ingresso: sale da dietro il bancone e si assesta
    P.y += 54 * (1 - E.outBack(seg(t, 0, .46), 1.4));
    const ld = t - .4; if (ld >= 0) { const s = ex(-ld * 9) * Co(TAU * 2.4 * ld); P.sy *= 1 - .06 * s; P.sx *= 1 + .035 * s; }
    // parlato: bocca sulle parole, un cenno a ogni parola
    const L = T.sc.find((s) => t >= s.t0 - .02 && t <= s.t1 + .1);
    if (L) {
      P.mouth = r4MouthAt(L.seq, t - L.t0);
      if (T.env) { const ev = T.env[clamp(Math.round(t * T.envFps), 0, T.env.length - 1)] || 0; if (ev < .05) P.mouth = 'X'; }   // a voce ferma la bocca è chiusa
      let nod = 0, sg = 1;
      L.words.forEach((w, i) => { const b = E.bump(seg(t, w.t, w.t + .3)); if (b > nod) { nod = b; sg = i % 2 ? -1 : 1; } });
      P.hDy += 1.1 * nod; P.hRot += sg * 1.5 * nod;
    }
    // umore: il cambio si nasconde dietro un battito di ciglia
    let mood = 'happy';
    T.umori.forEach((m, i) => { if (t >= m.t) mood = m.u; if (i) P.blink = Math.max(P.blink, E.bump(seg(t, m.t - .08, m.t + .09))); });
    P.mood = mood;
    P.yaw = 0;
    T.gesti.forEach((g) => G[g.g](P, t, g));
    ['eL', 'eR'].forEach((k) => { if (P[k] != null && Math.abs(P[k]) < .02) P[k] = null; });
  }

  function regiaVolto(t) {
    return {volto: T.espressioni, tempoVolto: t, muto: !!T.V.senzaVoce};
  }
  function rallySVG(t, uid) {
    const M = T.mosse.find((m) => t >= m._t && t < m._f);
    if (M) { const c = M.costume !== undefined ? M.costume : T.V.costume, p = regiaVolto(t); if (c !== undefined) p.costume = c; return rallyMossa(M.m, t - M._t, p, RW, uid); }
    const ps = R4M.pose('tg', t, regiaVolto(t)), P = ps.raw, o = ps.o;
    const xs = (P._x || []).filter((x) => x.w > .02).sort((a, b) => b.w - a.w), top = xs[0];
    if (top) {
      const turned = P.yaw > .02, w = Math.min(1, top.w);
      const src = turned ? r4PoseBlend(top.name, Math.min(2, P.yaw)) : R4_POSES[top.name];
      if (!turned) {
        if (src.reach) { o.reach = {}; for (const sd in src.reach) o.reach[sd] = +(1 + (src.reach[sd] - 1) * w).toFixed(3); }
        if (src.foreshorten) { o.foreshorten = {}; for (const sd in src.foreshorten) o.foreshorten[sd] = +(src.foreshorten[sd] * w).toFixed(3); }
        if (w > .5 && src.hoof) o.hoof = src.hoof;
      }
      if (w > .5 && src.hold) o.hold = src.hold;
    }
    if (P._ptr && P._ptr.w > .03) o.hold = Object.assign({}, o.hold || {}, { R: { item: 'pointer', rot: +P._ptr.rot.toFixed(1), scale: 1.7 } });
    if (T.V.costume && typeof conCostume === 'function') return conCostume(T.V.costume, t, () => R4M.svg(ps, RW, uid));   // costume per tutto l'episodio
    return R4M.svg(ps, RW, uid);
  }

  // ---------- piccoli disegni dello schermo (originali, nello stile dell'app) ----------
  const ST = (w) => `stroke="${C.ink}" stroke-width="${w || 7}" stroke-linejoin="round" stroke-linecap="round"`;
  function bulb(cx, by, s, on, t) {   // lampadina: base in (cx,by)
    let g = `<g transform="translate(${cx} ${by}) scale(${s})">`;
    if (on) for (let i = 0; i < 7; i++) { const a = (-90 + (i - 3) * 34) * Math.PI / 180, r1 = 70 + 4 * S(TAU * (t || 0) / 1.4 + i), r2 = r1 + 20; g += `<path d="M${(Co(a) * r1).toFixed(1)} ${(-102 + S(a) * r1).toFixed(1)} L${(Co(a) * r2).toFixed(1)} ${(-102 + S(a) * r2).toFixed(1)}" ${ST(7)} fill="none"/>`; }
    g += `<path d="M0 -150 C30 -150 50 -128 50 -102 C50 -84 40 -72 30 -60 C24 -52 22 -46 22 -38 H-22 C-22 -46 -24 -52 -30 -60 C-40 -72 -50 -84 -50 -102 C-50 -128 -30 -150 0 -150 Z" fill="${on ? C.giallo : '#fff'}" ${ST(7)}/>` +
      `<path d="M-13 -62 L0 -84 L13 -62" fill="none" ${ST(5)}/><rect x="-21" y="-38" width="42" height="30" rx="7" fill="${C.grigio}" ${ST(7)}/><path d="M-21 -23 H21" ${ST(5)}/>` +
      `<path d="M-28 -120 C-22 -132 -12 -138 -2 -139" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round" opacity="${on ? .9 : 0}"/></g>`;
    return g;
  }
  function flame(cx, by, s, t) {       // fiamma: base in (cx,by), tremola un poco
    const w = 1 + .04 * S(TAU * t / .5), h = 1 + .05 * S(TAU * t / .37 + 1);
    return `<g transform="translate(${cx} ${by}) scale(${(s * w).toFixed(3)} ${(s * h).toFixed(3)})">` +
      `<path d="M0 -122 C26 -88 48 -64 48 -34 C48 -8 27 8 0 8 C-27 8 -48 -8 -48 -34 C-48 -54 -36 -66 -26 -80 C-22 -68 -14 -62 -8 -64 C-16 -86 -8 -106 0 -122 Z" fill="${C.fuoco}" ${ST(7)}/>` +
      `<path d="M0 -60 C12 -46 23 -36 23 -21 C23 -8 13 0 0 0 C-13 0 -23 -8 -23 -21 C-23 -33 -10 -44 0 -60 Z" fill="${C.giallo}"/></g>`;
  }
  function plant(cx, by, t) {          // centrale: base in (cx,by), con il fumo che sale
    let g = `<g transform="translate(${cx} ${by})">`;
    g += `<rect x="34" y="-158" width="32" height="92" fill="${C.lillaD}" ${ST(7)}/>` +
      `<path d="M-84 0 V-74 L-38 -102 V-74 L8 -102 V-74 H84 V0 Z" fill="${C.lilla}" ${ST(7)}/>` +
      [-62, -14, 34].map((x) => `<rect x="${x}" y="-50" width="26" height="26" rx="4" fill="#fff" ${ST(5)}/>`).join('') + `</g>`;
    return g;
  }
  function coin(cx, cy, r, rot) {
    return `<g transform="translate(${cx.toFixed(1)} ${cy.toFixed(1)}) rotate(${(rot || 0).toFixed(1)})"><circle r="${r}" fill="${C.giallo}" ${ST(7)}/><circle r="${r - 12}" fill="none" stroke="${C.ink}" stroke-width="4" opacity=".35"/>` +
      `<text x="0" y="${r * .36}" text-anchor="middle" font-family="${DISP}" font-weight="800" font-size="${r * 1.05}" fill="${C.ink}">€</text></g>`;
  }
  function house(cx, by, s) {
    return `<g transform="translate(${cx} ${by}) scale(${s})"><path d="M-30 0 V-34 H30 V0 Z" fill="#fff" ${ST(6)}/><path d="M-40 -32 L0 -64 L40 -32 Z" fill="${C.pesca}" ${ST(6)}/><rect x="-9" y="-22" width="18" height="22" rx="3" fill="${C.az}" ${ST(5)}/></g>`;
  }
  function arrow(x1, y, x2, t) {       // freccia con i trattini che scorrono
    const off = -((t * 46) % 28);
    return `<path d="M${x1} ${y} H${x2 - 10}" fill="none" stroke="${C.ink}" stroke-width="7" stroke-linecap="round" stroke-dasharray="14 14" stroke-dashoffset="${off.toFixed(1)}"/>` +
      `<path d="M${x2 - 22} ${y - 15} L${x2} ${y} L${x2 - 22} ${y + 15}" fill="none" ${ST(7)}/>`;
  }
  function chip(cx, cy, txt, o) {      // etichetta centrata in (cx,cy)
    o = o || {}; const fs = o.fs || 30, k = o.k == null ? 1 : o.k; if (k <= .001) return '';
    return `<div style="position:absolute;left:${px(cx)};top:${px(cy)};transform:translate(-50%,-50%) rotate(${o.rot || 0}deg) scale(${k.toFixed(3)});white-space:nowrap;` +
      `font:700 ${fs}px/1 ${o.disp ? DISP : MONO};letter-spacing:${o.disp ? '-.01em' : '.02em'};color:${o.fg || C.ink};background:${o.bg || '#fff'};border:${o.bd == null ? 5 : o.bd}px solid ${C.ink};` +
      `border-radius:${o.r == null ? 14 : o.r}px;padding:${Math.round(fs * .36)}px ${Math.round(fs * .56)}px;${o.sh ? `box-shadow:0 ${o.sh}px 0 ${C.ink};` : ''}">${txt}</div>`;
  }
  const tab = (txt, t, t0) => `<div style="position:absolute;left:30px;top:26px;transform-origin:0 50%;transform:scale(${pop(t, t0, .26, 1.4).toFixed(3)});white-space:nowrap;font:700 25px/1 ${MONO};letter-spacing:.06em;color:#fff;background:${C.ink};border-radius:10px;padding:10px 15px">${txt}</div>`;
  const svgL = (inner) => `<svg style="position:absolute;left:0;top:0;overflow:visible" width="${MW}" height="${MH}" viewBox="0 0 ${MW} ${MH}">${inner}</svg>`;

  // ---------- icone: disegnate qui, base in (0,0), alte circa 150 ----------
  const ICON_W = { lampadina: 50, fiamma: 48, centrale: 84, casa: 80, moneta: 52, barile: 50, banca: 84, carrello: 84, salvadanaio: 80, banconota: 74, persone: 82, grafico: 72,
    secchio: 66, pin: 52, aereo: 88, collegio: 88, diploma: 82, piatti: 80, tazza: 78, chip: 74, joypad: 94, clessidra: 56, scheda: 90, coppa: 74, cervello: 90, server: 58, provetta: 62, chat: 94, giacca: 94,
    dado: 62, mirino: 82, graficoGiu: 72, azione: 70, scrigno: 88 };
  function icona(n, t, on) {
    switch (n) {
      case 'lampadina': return bulb(0, 0, 1, on, t);
      case 'fiamma': return flame(0, 0, 1, t);
      case 'centrale': return plant(0, 0, t);
      case 'casa': return `<path d="M-60 0 V-78 H60 V0 Z" fill="#fff" ${ST(7)}/><path d="M-80 -74 L0 -148 L80 -74 Z" fill="${C.pesca}" ${ST(7)}/><rect x="-20" y="-50" width="40" height="50" rx="6" fill="${C.az}" ${ST(6)}/>`;
      case 'moneta': return coin(0, -56, 52, 0);
      case 'barile': return `<rect x="-50" y="-150" width="100" height="150" rx="16" fill="${C.mut}" ${ST(7)}/><path d="M-50 -104 H50 M-50 -46 H50" ${ST(6)}/>` +
        `<path d="M0 -94 C14 -76 21 -67 21 -58 C21 -46 12 -39 0 -39 C-12 -39 -21 -46 -21 -58 C-21 -67 -14 -76 0 -94 Z" fill="${C.ink}" stroke="#fff" stroke-width="5"/>` +
        `<path d="M-32 -138 V-120" stroke="#fff" stroke-width="7" stroke-linecap="round" opacity=".55"/>`;
      case 'banca': return `<path d="M-84 -104 L0 -152 L84 -104 Z" fill="${C.pesca}" ${ST(7)}/><rect x="-76" y="-104" width="152" height="16" fill="#fff" ${ST(6)}/>` +
        [-52, -18, 18, 52].map((x) => `<rect x="${x - 9}" y="-88" width="18" height="66" fill="#fff" ${ST(5)}/>`).join('') + `<rect x="-86" y="-22" width="172" height="22" rx="5" fill="${C.grigio}" ${ST(7)}/>`;
      case 'carrello': return `<path d="M-50 -110 H76 L58 -42 H-34 Z" fill="#fff" ${ST(7)}/><path d="M-86 -130 H-62 L-34 -42" fill="none" ${ST(7)}/><path d="M-40 -78 H66" ${ST(5)}/>` +
        `<circle cx="-24" cy="-16" r="14" fill="${C.ink}"/><circle cx="48" cy="-16" r="14" fill="${C.ink}"/>`;
      case 'salvadanaio': return `<rect x="-44" y="-36" width="22" height="34" rx="6" fill="${C.rosa}" ${ST(6)}/><rect x="16" y="-36" width="22" height="34" rx="6" fill="${C.rosa}" ${ST(6)}/>` +
        `<ellipse cx="0" cy="-72" rx="70" ry="52" fill="${C.rosa}" ${ST(7)}/><path d="M-30 -118 L-16 -146 L0 -120" fill="${C.rosa}" ${ST(6)}/>` +
        `<ellipse cx="62" cy="-70" rx="16" ry="20" fill="#FF9DB5" ${ST(6)}/><circle cx="58" cy="-74" r="3.5" fill="${C.ink}"/><circle cx="66" cy="-64" r="3.5" fill="${C.ink}"/>` +
        `<circle cx="30" cy="-92" r="6" fill="${C.ink}"/><rect x="-22" y="-128" width="40" height="9" rx="4" fill="${C.ink}"/>` +
        `<path d="M-70 -78 C-86 -80 -88 -98 -76 -100" fill="none" ${ST(6)}/>`;
      case 'banconota': return `<rect x="-74" y="-112" width="148" height="86" rx="12" fill="${C.menta}" ${ST(7)}/><circle cx="0" cy="-69" r="27" fill="#fff" ${ST(6)}/>` +
        `<text x="0" y="-56" text-anchor="middle" font-family="${DISP}" font-weight="800" font-size="38" fill="${C.ink}">€</text>` +
        `<circle cx="-50" cy="-90" r="6" fill="${C.ink}"/><circle cx="50" cy="-48" r="6" fill="${C.ink}"/>`;
      case 'persone': return [[-50, C.pesca, .86], [50, C.az, .86], [0, C.menta, 1]].map(([x, c, s]) =>
        `<g transform="translate(${x} 0) scale(${s})"><path d="M-40 0 C-40 -40 -22 -62 0 -62 C22 -62 40 -40 40 0 Z" fill="${c}" ${ST(7)}/><circle cx="0" cy="-96" r="28" fill="${c}" ${ST(7)}/></g>`).join('');
      case 'grafico': return `<rect x="-72" y="-146" width="144" height="140" rx="16" fill="#fff" ${ST(7)}/><path d="M-50 -36 L-18 -70 L6 -54 L46 -110" fill="none" ${ST(8)}/>` +
        `<path d="M24 -112 L48 -112 L48 -88" fill="none" ${ST(8)}/>`;
      // --- icone degli speciali (storie di persone e aziende): oggetti e luoghi, mai ritratti ---
      case 'secchio': return `<path d="M30 -96 L74 -158" fill="none" ${ST(8)}/>` +
        `<path d="M-58 -98 H58 L46 -6 C45 -2 42 0 38 0 H-38 C-42 0 -45 -2 -46 -6 Z" fill="${C.az}" ${ST(7)}/>` +
        `<path d="M-50 -100 C-50 -146 50 -146 50 -100" fill="none" ${ST(6)}/><path d="M-66 -102 H66" ${ST(10)}/>` +
        `<path d="M-38 -60 H36" stroke="#fff" stroke-width="7" stroke-linecap="round" opacity=".65"/>` +
        [[-24, -114, 13], [4, -120, 16], [32, -112, 11]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#fff" ${ST(5)}/>`).join('');
      case 'pin': return `<ellipse cx="0" cy="-4" rx="34" ry="9" fill="${C.ink}" opacity=".22"/>` +
        `<path d="M0 -4 C-12 -34 -52 -66 -52 -104 C-52 -134 -28 -156 0 -156 C28 -156 52 -134 52 -104 C52 -66 12 -34 0 -4 Z" fill="${C.rosa}" ${ST(7)}/><circle cx="0" cy="-104" r="20" fill="#fff" ${ST(6)}/>`;
      case 'aereo': return `<g transform="rotate(-14 0 -74)"><path d="M-14 -84 L-46 -140 H-22 L22 -84 Z" fill="${C.az}" ${ST(6)}/>` +
        `<path d="M-84 -76 C-84 -90 -70 -96 -52 -96 H56 C76 -96 90 -86 90 -74 C90 -62 76 -54 56 -54 H-52 C-70 -54 -84 -62 -84 -76 Z" fill="#fff" ${ST(7)}/>` +
        `<path d="M-76 -92 L-90 -130 H-66 L-46 -94 Z" fill="${C.az}" ${ST(6)}/><path d="M-18 -64 L-52 -12 H-26 L24 -64 Z" fill="${C.az}" ${ST(6)}/>` +
        [-32, -10, 12, 34].map((x) => `<circle cx="${x}" cy="-80" r="6" fill="${C.azL}" stroke="${C.ink}" stroke-width="4"/>`).join('') +
        `<path d="M62 -88 C72 -88 80 -84 85 -78 H62 Z" fill="${C.ink}"/></g>`;
      case 'collegio': return `<path d="M0 -130 V-160" ${ST(6)}/><path d="M0 -160 L30 -152 L0 -144 Z" fill="${C.rosa}" ${ST(5)}/>` +
        `<path d="M-88 -90 L0 -132 L88 -90 Z" fill="${C.lilla}" ${ST(7)}/><rect x="-80" y="-90" width="160" height="90" fill="${C.pesca}" ${ST(7)}/>` +
        `<path d="M-15 0 V-38 C-15 -50 15 -50 15 -38 V0" fill="${C.az}" ${ST(6)}/><circle cx="0" cy="-104" r="10" fill="#fff" ${ST(5)}/>` +
        [-58, -34, 34, 58].map((x) => `<rect x="${x - 9}" y="-72" width="18" height="22" rx="3" fill="#fff" ${ST(5)}/>`).join('');
      case 'diploma': return `<g transform="rotate(-14 0 -66)"><rect x="-74" y="-92" width="148" height="52" rx="10" fill="#fff" ${ST(7)}/>` +
        `<ellipse cx="-74" cy="-66" rx="12" ry="26" fill="${C.grigio}" ${ST(6)}/><ellipse cx="74" cy="-66" rx="12" ry="26" fill="#fff" ${ST(6)}/>` +
        `<path d="M-40 -74 H-22 M-40 -58 H-26 M24 -74 H44 M28 -58 H44" ${ST(4)} opacity=".45"/>` +
        `<rect x="-12" y="-95" width="24" height="58" fill="${C.rosa}" ${ST(5)}/><path d="M-6 -40 L-22 -2 L-10 -8 L-4 4 L8 -40 Z" fill="${C.rosa}" ${ST(5)}/></g>`;
      case 'piatti': return [0, 1, 2].map((k) => { const y = -18 - k * 22; return `<ellipse cx="0" cy="${y}" rx="${80 - k * 4}" ry="17" fill="#fff" ${ST(6)}/><ellipse cx="0" cy="${y - 2}" rx="${46 - k * 3}" ry="8" fill="none" stroke="${C.grigio}" stroke-width="5"/>`; }).join('') +
        [[-36, -110, 14], [-8, -128, 18], [24, -108, 12], [48, -134, 9]].map(([x, y, r], i) => { const yy = y - 5 * S(TAU * (t || 0) / 2.2 + i * 1.7);
          return `<circle cx="${x}" cy="${yy.toFixed(1)}" r="${r}" fill="${C.azL}" ${ST(5)}/><circle cx="${(x - r * .35).toFixed(1)}" cy="${(yy - r * .35).toFixed(1)}" r="${(r * .22).toFixed(1)}" fill="#fff"/>`; }).join('');
      case 'tazza': return `<ellipse cx="0" cy="-6" rx="78" ry="12" fill="${C.grigio}" ${ST(6)}/><path d="M48 -82 C86 -82 86 -36 44 -38" fill="none" ${ST(8)}/>` +
        `<path d="M-52 -96 H52 L44 -30 C42 -16 30 -12 18 -12 H-18 C-30 -12 -42 -16 -44 -30 Z" fill="#fff" ${ST(7)}/><path d="M-41 -66 H41" stroke="${C.pesca}" stroke-width="12"/>` +
        [-18, 14].map((x, i) => `<path d="M${x} -110 C${x - 12} -122 ${x + 12} -132 ${x} -146" fill="none" ${ST(6)} opacity="${(.55 + .45 * S(TAU * (t || 0) / 1.6 + i * 2)).toFixed(2)}"/>`).join('');
      case 'chip': { let g = `<rect x="-58" y="-136" width="116" height="116" rx="14" fill="${C.mut}" ${ST(7)}/><rect x="-34" y="-112" width="68" height="68" rx="8" fill="${C.menta}" ${ST(6)}/>`;
        for (let k = 0; k < 4; k++) { const o = (-40 + k * 26.7).toFixed(1), q = (-78 - 40 + k * 26.7).toFixed(1); g += `<path d="M${o} -136 V-152 M${o} -20 V-4 M-58 ${q} H-74 M58 ${q} H74" ${ST(6)}/>`; }
        return g + `<path d="M-20 -96 L-6 -82" stroke="#fff" stroke-width="6" stroke-linecap="round" opacity=".8"/>`; }
      case 'joypad': return `<path d="M-60 -112 H60 C84 -112 96 -92 96 -66 C96 -30 82 -8 64 -14 C54 -18 46 -34 36 -42 H-36 C-46 -34 -54 -18 -64 -14 C-82 -8 -96 -30 -96 -66 C-96 -92 -84 -112 -60 -112 Z" fill="${C.lilla}" ${ST(7)}/>` +
        `<path d="M-56 -88 V-50 M-75 -69 H-37" stroke="${C.ink}" stroke-width="13" stroke-linecap="round"/>` +
        [[44, -84, C.rosa], [66, -63, C.giallo], [22, -63, C.menta], [44, -42, C.az]].map(([x, y, c]) => `<circle cx="${x}" cy="${y}" r="11" fill="${c}" ${ST(5)}/>`).join('');
      case 'clessidra': { const ph = ((t || 0) % 4) / 4, top = 1 - ph * .8;
        return `<path d="M-42 -138 C-42 -100 -8 -90 -8 -76 C-8 -62 -42 -52 -42 -14 H42 C42 -52 8 -62 8 -76 C8 -90 42 -100 42 -138 Z" fill="#fff" ${ST(7)}/>` +
          `<path d="M${(-30 * top).toFixed(1)} ${(-88 - 32 * top).toFixed(1)} H${(30 * top).toFixed(1)} L0 -80 Z" fill="${C.giallo}"/>` +
          `<path d="M-34 -18 C-24 ${(-26 - 24 * ph).toFixed(1)} 24 ${(-26 - 24 * ph).toFixed(1)} 34 -18 Z" fill="${C.giallo}"/>` +
          `<path d="M0 -80 V-22" stroke="${C.giallo}" stroke-width="4" stroke-dasharray="6 6" stroke-dashoffset="${(-((t || 0) * 40) % 12).toFixed(1)}"/>` +
          `<rect x="-56" y="-152" width="112" height="16" rx="6" fill="${C.pesca}" ${ST(6)}/><rect x="-56" y="-16" width="112" height="16" rx="6" fill="${C.pesca}" ${ST(6)}/>`; }
      case 'scheda': { const r = ((t || 0) * 400) % 360;
        return `<rect x="-90" y="-118" width="14" height="96" rx="4" fill="${C.grigio}" ${ST(6)}/><rect x="-78" y="-110" width="164" height="76" rx="12" fill="${C.mut}" ${ST(7)}/>` +
          `<rect x="-46" y="-36" width="96" height="14" rx="3" fill="${C.giallo}" ${ST(5)}/>` +
          [-38, 42].map((cx) => `<g transform="translate(${cx} -72)"><circle r="28" fill="#fff" ${ST(6)}/><g transform="rotate(${r.toFixed(1)})">` +
            [0, 120, 240].map((a) => `<path d="M0 0 C7 -10 5 -20 -4 -24" fill="none" stroke="${C.ink}" stroke-width="6" stroke-linecap="round" transform="rotate(${a})"/>`).join('') + `</g><circle r="6" fill="${C.ink}"/></g>`).join(''); }
      case 'coppa': return `<path d="M-50 -140 C-84 -140 -86 -98 -46 -92 M50 -140 C84 -140 86 -98 46 -92" fill="none" ${ST(7)}/>` +
        `<path d="M-54 -150 H54 C54 -100 32 -76 0 -76 C-32 -76 -54 -100 -54 -150 Z" fill="${C.giallo}" ${ST(7)}/><rect x="-11" y="-78" width="22" height="34" fill="${C.giallo}" ${ST(6)}/>` +
        `<rect x="-40" y="-46" width="80" height="18" rx="5" fill="${C.pesca}" ${ST(6)}/><rect x="-56" y="-30" width="112" height="30" rx="7" fill="${C.mut}" ${ST(7)}/>` +
        `<path d="M-30 -132 C-30 -112 -20 -100 -8 -94" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round" opacity=".7"/>`;
      case 'cervello': return `<path d="M-6 -146 C-30 -160 -64 -150 -70 -124 C-94 -118 -100 -88 -84 -72 C-94 -50 -78 -24 -52 -26 C-40 -8 -14 -8 -6 -22 Z" fill="${C.rosa}" ${ST(7)}/>` +
        `<path d="M6 -146 C30 -160 64 -150 70 -124 C94 -118 100 -88 84 -72 C94 -50 78 -24 52 -26 C40 -8 14 -8 6 -22 Z" fill="${C.rosa}" ${ST(7)}/>` +
        `<path d="M-60 -110 C-44 -112 -38 -98 -46 -88 M-30 -62 C-44 -64 -50 -50 -40 -42 M44 -112 C58 -104 56 -90 44 -86 M36 -60 C50 -66 60 -54 54 -42" fill="none" ${ST(5)}/>` +
        [[-30, -126], [26, -64], [-56, -54], [60, -98]].map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="7" fill="${Math.floor((t || 0) * 3 + i) % 2 ? C.giallo : '#fff'}" ${ST(4)}/>`).join('');
      case 'server': return `<rect x="-58" y="-156" width="116" height="156" rx="12" fill="${C.mut}" ${ST(7)}/>` +
        [0, 1, 2, 3].map((k) => { const y = -140 + k * 34; return `<rect x="-42" y="${y}" width="84" height="24" rx="5" fill="${C.lilla}" ${ST(5)}/>` +
          `<circle cx="-26" cy="${y + 12}" r="5" fill="${Math.floor((t || 0) * 4 + k * 1.7) % 3 ? C.menta : C.giallo}"/><path d="M-10 ${y + 12} H30" stroke="${C.ink}" stroke-width="4" stroke-linecap="round" opacity=".5"/>`; }).join('');
      case 'provetta': return `<path d="M-20 -150 H20 V-104 L62 -20 C68 -8 60 0 48 0 H-48 C-60 0 -68 -8 -62 -20 L-20 -104 Z" fill="#fff" ${ST(7)}/>` +
        `<path d="M-43 -50 H43 L56 -23 C60 -15 55 -9 47 -9 H-47 C-55 -9 -60 -15 -56 -23 Z" fill="${C.menta}"/><path d="M-30 -150 H30" ${ST(8)}/>` +
        [[-14, -68, 7], [10, -86, 5], [4, -60, 4]].map(([x, y, r], i) => `<circle cx="${x}" cy="${(y - 8 * (((t || 0) * .8 + i * .33) % 1)).toFixed(1)}" r="${r}" fill="#fff" ${ST(4)}/>`).join('');
      case 'chat': return `<path d="M-74 -146 H74 C86 -146 94 -138 94 -126 V-62 C94 -50 86 -42 74 -42 H-16 L-52 -10 L-44 -42 H-74 C-86 -42 -94 -50 -94 -62 V-126 C-94 -138 -86 -146 -74 -146 Z" fill="#fff" ${ST(7)}/>` +
        [-36, 0, 36].map((x, i) => `<circle cx="${x}" cy="${(-94 - 9 * E.bump((((t || 0) * 1.6 + i * .18) % 1))).toFixed(1)}" r="11" fill="${C.ink}"/>`).join('');
      case 'giacca': return `<path d="M-30 -150 L-78 -132 C-90 -126 -94 -116 -94 -104 L-92 -26 C-92 -18 -86 -14 -78 -16 L-66 -20 L-62 -96 L-58 0 H58 L62 -96 L66 -20 L78 -16 C86 -14 92 -18 92 -26 L94 -104 C94 -116 90 -126 78 -132 L30 -150 Z" fill="#2E3036" ${ST(7)}/>` +
        `<path d="M-24 -150 L0 -110 L24 -150 Z" fill="#fff" ${ST(5)}/><path d="M0 -110 V-4" stroke="${C.grigio}" stroke-width="4" stroke-dasharray="5 4"/>` +
        `<path d="M-30 -150 L-46 -112 L-26 -100 L-8 -40 L0 -110 Z" fill="#44474F" ${ST(5)}/><path d="M30 -150 L46 -112 L26 -100 L8 -40 L0 -110 Z" fill="#44474F" ${ST(5)}/>` +
        `<path d="M-82 -112 C-82 -92 -80 -72 -78 -56 M72 -124 C76 -114 78 -102 78 -90" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".35"/>`;
      // --- icone del risiko bancario ---
      case 'dado': return `<rect x="-62" y="-140" width="124" height="124" rx="26" fill="#fff" ${ST(7)}/>` +
        [[-32, -110], [32, -110], [0, -78], [-32, -46], [32, -46]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="11" fill="${C.ink}"/>`).join('');
      case 'mirino': return `<circle cx="0" cy="-76" r="62" fill="#fff" ${ST(7)}/><circle cx="0" cy="-76" r="40" fill="${C.rosa}" ${ST(7)}/><circle cx="0" cy="-76" r="15" fill="#fff" ${ST(6)}/>` +
        `<path d="M0 -156 V-122 M0 -30 V4 M-80 -76 H-46 M46 -76 H80" ${ST(8)}/>`;
      case 'graficoGiu': return `<rect x="-72" y="-146" width="144" height="140" rx="16" fill="#fff" ${ST(7)}/><path d="M-50 -110 L-18 -78 L6 -94 L46 -38" fill="none" ${ST(8)}/>` +
        `<path d="M24 -36 L48 -36 L48 -60" fill="none" ${ST(8)}/>`;
      case 'azione': return `<rect x="-70" y="-150" width="140" height="150" rx="14" fill="#fff" ${ST(7)}/>` +
        `<circle cx="0" cy="-94" r="40" fill="${C.az}" ${ST(6)}/><path d="M0 -94 V-134 A40 40 0 0 1 34.6 -114 Z" fill="${C.giallo}" ${ST(6)}/>` +
        `<path d="M-44 -38 H44 M-44 -18 H18" ${ST(6)} opacity=".45"/>`;
      case 'scrigno': return `<path d="M-84 -62 C-84 -118 84 -118 84 -62 Z" fill="${C.fuoco}" ${ST(7)}/>` +
        [[-46, -70], [-14, -76], [20, -74], [50, -68]].map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="15" fill="${C.giallo}" ${ST(5)}/><path d="M${x - 6} ${y - 5} L${x - 2} ${y - 9}" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity="${(.6 + .4 * S(TAU * (t || 0) / 1.3 + i * 1.6)).toFixed(2)}"/>`).join('') +
        `<path d="M-84 -66 H84 V-6 C84 -2 81 0 77 0 H-77 C-81 0 -84 -2 -84 -6 Z" fill="${C.pesca}" ${ST(7)}/>` +
        `<path d="M-50 -66 V0 M50 -66 V0" ${ST(5)} opacity=".45"/><rect x="-15" y="-80" width="30" height="34" rx="7" fill="${C.giallo}" ${ST(6)}/><circle cx="0" cy="-64" r="5" fill="${C.ink}"/>`;
      default: return `<circle cx="0" cy="-70" r="60" fill="#fff" ${ST(7)}/><text x="0" y="-48" text-anchor="middle" font-family="${DISP}" font-weight="800" font-size="64" fill="${C.ink}">?</text>`;
    }
  }
  const tinta = (n, def) => (n && C[n]) || (n === 'bianco' ? '#fff' : def || '#fff');
  const segno = (n) => n === 'uguale' ? `<path d="M9 16 H37 M9 30 H37" fill="none" ${ST(8)}/>` : n === 'no' ? `<path d="M12 12 L34 34 M34 12 L12 34" fill="none" ${ST(8)}/>` : `<path d="M9 24 L19 34 L37 13" fill="none" ${ST(8)}/>`;

  // ---------- le schermate: modelli riusabili, riempiti dalla scheda dell'episodio (VIDEO.schermi) ----------
  // titolo: righe (2), evid (indice della riga evidenziata), icona, timbro {testo, a}
  function scTitolo(t, S) {
    let h = tab(S.etichetta || 'LA NOTIZIA', t, S.t0 + .04);
    const ic0 = S.icona && (typeof S.icona === 'string' ? S.icona : S.icona.nome), iw = ic0 ? (ICON_W[ic0] || 60) : 0;
    const avail = ic0 ? 600 - Math.max(0, iw - 50) * 1.25 - (iw > 50 ? 20 : 0) : 720;     // le righe non finiscono sotto un'icona larga
    const R = S.righe || [], n = Math.max(1, ...R.map((r) => r.length)), fs = Math.round(Math.min(124, avail / (.55 * n)));
    h += `<div style="position:absolute;left:44px;top:${Math.round(92 + (124 - fs) * .7)}px;font:800 ${fs}px/1.02 ${DISP};letter-spacing:-.035em;color:${C.ink};white-space:nowrap">` +
      R.map((r, i) => {
        const k = pop(t, S.t0 + .06 + .12 * i, .3, 1.2);
        const inner = i === S.evid ? `<span style="background:linear-gradient(transparent 56%,${C.giallo} 56%);padding:0 12px;margin-left:-12px">${esc(r)}</span>` : esc(r);
        return `<div style="transform:translateY(${px(36 * (1 - k))});opacity:${k > 0 ? 1 : 0}">${inner}</div>`;
      }).join('') + `</div>`;
    const ic = S.icona && (typeof S.icona === 'string' ? { nome: S.icona } : S.icona);   // icona: nome, oppure {nome, a} per farla entrare su una parola
    if (ic) { const kb = pop(t, ic._t != null ? ic._t : S.t0 + .22, .36, 1.6); if (kb > 0) h += svgL(`<g transform="translate(676 262) scale(${(1.25 * kb).toFixed(3)})">${icona(ic.nome, t, true)}</g>`); }
    const st = S.timbro;
    if (st && t >= st._t) { const tw = st.testo.length * 25 + 70, tx = Math.min(590, MW - 46 - tw / 2);   // un timbro lungo si sposta a sinistra per restare nello schermo
      h += chip(tx, 352, esc(st.testo), { bg: tinta(st.colore, C.menta), fs: 37, k: 2.4 - 1.4 * E.outBack(seg(t - st._t, 0, .2), 1.2), rot: -8, bd: 7, r: 12, sh: 7 }); }
    return h;
  }
  // numero: parti [{testo, a}] (la prima arriva con un colpo, le altre scivolano), chips [{testo, icona, colore, a}], fonte
  function scNumero(t, S) {
    let h = tab(S.etichetta || 'IL NUMERO', t, S.t0 + .02);
    const P = S.parti || [], n = Math.max(1, P.reduce((a, p) => a + p.testo.length, 0)), fs = Math.round(Math.min(200, 760 / (.56 * n)));
    h += `<div style="position:absolute;left:0;top:${Math.round(74 + (200 - fs) * .5)}px;width:${MW}px;text-align:center;font:800 ${fs}px/1 ${DISP};letter-spacing:-.045em;color:${C.ink};white-space:nowrap">` +
      P.map((p, i) => {
        const x = t - p._t, txt = esc(p.testo).replace(/ /g, '&nbsp;');
        if (x < 0) return `<span style="display:inline-block;opacity:0">${txt}</span>`;
        if (!i) return `<span style="display:inline-block;transform:scale(${(1.9 - .9 * E.outBack(seg(x, 0, .24), 1.3)).toFixed(3)})">${txt}</span>`;
        const k = E.outBack(seg(x, 0, .3), 1.8);
        return `<span style="display:inline-block;transform-origin:0 60%;transform:translateX(${px(70 * (1 - k))}) scale(${(.6 + .4 * k).toFixed(3)})">${txt}</span>`;
      }).join('') + `</div>`;
    const CH = S.chips || [];
    if (CH.length) h += `<div style="position:absolute;left:0;top:316px;width:${MW}px;transform:translateY(-50%);display:flex;justify-content:center;gap:30px">` + CH.map((c) => {
      const k = pop(t, c._t, .3);
      return `<div style="transform:scale(${k.toFixed(3)});display:flex;align-items:center;gap:12px;white-space:nowrap;font:700 38px/1 ${DISP};color:${C.ink};background:${tinta(c.colore)};border:5px solid ${C.ink};border-radius:16px;padding:10px 20px 10px ${c.icona ? 12 : 20}px">` +
        (c.icona ? `<svg width="50" height="50" viewBox="-90 -160 180 170" style="overflow:visible">${icona(c.icona, t, true)}</svg>` : '') + `${esc(c.testo)}</div>`;
    }).join('') + `</div>`;
    const lastT = P.length ? P[P.length - 1]._t : S.t0;
    if (S.fonte) h += `<div style="position:absolute;right:34px;top:372px;font:600 25px/1 ${MONO};color:${C.mut};opacity:${E.out(seg(t, lastT + .2, lastT + .5)).toFixed(2)}">${esc(S.fonte)}</div>`;
    return h;
  }
  // catena: passi [{icona, nome}] (2 o 3) collegati da frecce; note [{testo, passo, colore, lato, a}];
  // fx [{tipo:'cresce'|'moneta'|'accendi', passo, a, fino}] e [{tipo:'prezzo', passo, su, giu}]
  function scCatena(t, S) {
    let h = tab(S.etichetta || 'COME FUNZIONA', t, S.t0 + .06);
    const P = S.passi || [], X = P.length === 2 ? [230, 590] : [142, 402, 640], base = 326, SC = P.length === 2 ? [1.3, 1.3] : [1.25, 1.15, 1.12];
    const FX = S.fx || [], sx = (i) => (P[i].scala || SC[i]);
    let g = '';
    const ks = P.map((p, i) => pop(t, p._t != null ? p._t : S.t0 + .13 + .11 * i, .3));   // un passo con "a" entra sulla sua parola
    P.forEach((p, i) => {
      let gr = 0; FX.filter((f) => f.tipo === 'cresce' && f.passo === i).forEach((f) => { gr = Math.max(gr, ease(t, f._t, f._t + .5) * (f._f != null ? 1 - .6 * ease(t, f._f - .1, f._f + .45) : 1)); });
      const on = FX.some((f) => f.tipo === 'accendi' && f.passo === i && t >= f._t + .17);
      g += `<g transform="translate(${X[i]} ${base}) scale(${(sx(i) * ks[i] * (1 + .18 * gr)).toFixed(3)})">${icona(p.icona, t, on)}</g>`;
      if (i && ks[i] > .9) g += arrow(X[i - 1] + (ICON_W[P[i - 1].icona] || 60) * sx(i - 1) + 14, base - 54, X[i] - (ICON_W[p.icona] || 60) * sx(i) - 12, t);
    });
    FX.filter((f) => f.tipo === 'moneta').forEach((f) => {   // la moneta cade sul passo e rimbalza
      const x = t - f._t; if (x < 0) return;
      const fall = E.in(seg(x, 0, .26)), bn = x > .26 ? ex(-(x - .26) * 7) * Math.abs(Math.sin(TAU * 1.9 * (x - .26))) : 0;
      g += coin(X[f.passo] - 30, lerp(-80, base - 148, fall) - 46 * bn, 36, 360 * seg(x, 0, .5));
    });
    h += svgL(g);
    FX.filter((f) => f.tipo === 'prezzo').forEach((f) => {   // il cartellino del prezzo sale e poi scende
      const i = f.passo; if (ks[i] <= .9) return;
      const up = f._su != null ? ease(t, f._su, f._su + .5) : 0, dn = f._giu != null ? ease(t, f._giu - .1, f._giu + .45) : 0;
      const y = lerp(lerp(160, 112, up), 190, dn), bg = dn > .5 ? C.menta : up > .5 ? C.rosa : '#fff';
      h += `<div style="position:absolute;left:${X[i] + 118}px;top:${px(y)};transform:translate(-50%,-50%);display:flex;align-items:center;gap:6px;font:800 40px/1 ${DISP};color:${C.ink};background:${bg};border:5px solid ${C.ink};border-radius:14px;padding:8px 12px">${esc(f.simbolo || '€')}<span style="font-size:34px">${dn > .5 ? '↓' : up > .5 ? '↑' : ''}</span></div>`;
    });
    P.forEach((p, i) => { if (p.nome) h += chip(X[i], base + 46, esc(p.nome), { fs: 27, bd: 0, bg: 'transparent', k: ks[i] }); });
    (S.note || []).forEach((nt, j) => {
      const i = nt.passo || 0, right = nt.lato === 'destra';
      h += chip(right ? X[i] + 112 : X[i] + (j % 2 ? -6 : 8), right ? 262 : 100 - (j % 2) * 4, esc(nt.testo), { bg: tinta(nt.colore, C.giallo), fs: 27, k: pop(t, nt._t, .3), rot: [-3, 2, -2][j % 3] });
    });
    return h;
  }
  // scelta: domanda e cartellini [{titolo, nota, colore, notaColore, segno, a, pulse}]: compaiono spenti e si accendono sulla parola
  function card(y, on, bg, icon, titolo, nota, notaBg, k, pulse) {
    if (k <= .001) return '';
    const kn = pop(on, 0, 1, 1.8);
    return `<div style="position:absolute;left:40px;top:${y}px;width:${MW - 80}px;height:110px;box-sizing:border-box;transform:scale(${(k * (1 + .04 * E.bump(on))).toFixed(3)});display:flex;align-items:center;gap:20px;padding:0 22px;background:${on > .5 ? bg : '#F1F3F7'};border:7px solid ${C.ink};border-radius:26px;box-shadow:0 8px 0 ${C.ink}">` +
      `<div style="flex:none;width:66px;height:66px;border-radius:50%;background:#fff;border:6px solid ${C.ink};display:flex;align-items:center;justify-content:center;font:800 44px/1 ${DISP}">${on > .5 ? icon : '?'}</div>` +
      `<div style="flex:1;font:800 48px/1 ${DISP};letter-spacing:-.025em;white-space:nowrap">${titolo}</div>` +
      (on > .02 && nota ? `<div style="flex:none;transform:scale(${(kn * (1 + .1 * (pulse || 0))).toFixed(3)});font:700 28px/1 ${MONO};background:${notaBg};border:5px solid ${C.ink};border-radius:12px;padding:10px 14px;white-space:nowrap">${nota}</div>` : '') + `</div>`;
  }
  function scScelta(t, S) {
    let h = tab(S.etichetta || 'PER CHI VALE', t, S.t0 + .06);
    if (S.domanda) h += `<div style="position:absolute;left:40px;top:82px;transform-origin:0 50%;transform:scale(${pop(t, S.t0 + .2, .3, 1.4).toFixed(3)});white-space:nowrap;font:800 50px/1 ${DISP};letter-spacing:-.025em;color:${C.ink}">${esc(S.domanda)}</div>`;
    (S.carte || []).slice(0, 2).forEach((c, i) => {
      h += card(150 + 126 * i, seg(t, c._t, c._t + .35), tinta(c.colore), `<svg width="40" height="40" viewBox="0 0 46 46">${segno(c.segno)}</svg>`, esc(c.titolo), c.nota ? esc(c.nota) : '',
        tinta(c.notaColore), pop(t, S.t0 + .38 + .12 * i, .32, 1.5), c._p != null ? E.bump(seg(t, c._p, c._p + .45)) : 0);
    });
    return h;
  }
  // confronto: due numeri, sinistra {testo, nota, a} e destra {testo, nota, colore, a} (prima/dopo, attese/reale)
  function scConfronto(t, S) {
    let h = tab(S.etichetta || 'IL CONFRONTO', t, S.t0 + .06);
    const side = (o, cx, last) => {
      if (!o) return '';
      const x = t - o._t, k = x < 0 ? 0 : last ? 1.9 - .9 * E.outBack(seg(x, 0, .24), 1.3) : E.outBack(seg(x, 0, .3), 1.6);
      const fs = Math.round(Math.min(150, 330 / (.56 * Math.max(1, o.testo.length))));
      return `<div style="position:absolute;left:${cx - 190}px;top:96px;width:380px;text-align:center;opacity:${x < 0 ? 0 : 1};transform:scale(${k.toFixed(3)})">` +
        `<div style="display:inline-block;font:800 ${fs}px/1.05 ${DISP};letter-spacing:-.04em;color:${C.ink};background:${o.colore ? tinta(o.colore) : 'transparent'};border-radius:22px;padding:0 14px">${esc(o.testo).replace(/ /g, '&nbsp;')}</div>` +
        `<div style="margin-top:18px;font:700 30px/1 ${MONO};letter-spacing:.02em;color:${C.mut}">${esc(o.nota || '')}</div></div>`;
    };
    h += side(S.sinistra, 215, false) + side(S.destra, 605, true);
    const fa = S.freccia && S.freccia._t != null ? S.freccia._t : S.destra ? S.destra._t - .3 : null;   // freccia {a}: entra su una parola sua
    if (fa != null && t >= fa) h += `<div style="position:absolute;left:${MW / 2}px;top:170px;transform:translate(-50%,-50%) scale(${pop(t, fa, .3).toFixed(3)});font:800 64px/1 ${DISP};color:${C.ink}">→</div>`;
    return h;
  }
  // grafico: valori (una linea che si disegna da linea.a), soglia {valore, testo}, fine {testo, a}, verso 'su'|'giu'
  function scGrafico(t, S) {
    let h = tab(S.etichetta || "L'ANDAMENTO", t, S.t0 + .06);
    const V = S.valori || [0, 1], all = V.concat(S.soglia ? [S.soglia.valore] : []), lo = Math.min(...all), hi = Math.max(...all), pad = (hi - lo) * .15 || 1;
    const x0 = 70, x1 = 640, y0 = 350, y1 = 110, X = (i) => x0 + (x1 - x0) * i / (V.length - 1), Y = (v) => y0 - (y0 - y1) * (v - lo + pad) / (hi - lo + 2 * pad);
    const A = S.linea && S.linea._t != null ? S.linea._t : S.t0 + .3, u = E.inOut(seg(t, A, A + 1.4)), n = (V.length - 1) * u;
    let d = `M${X(0).toFixed(1)} ${Y(V[0]).toFixed(1)}`, ex2 = X(0), ey = Y(V[0]);
    for (let i = 1; i <= Math.ceil(n) && i < V.length; i++) { const f = Math.min(1, n - (i - 1)); ex2 = lerp(X(i - 1), X(i), f); ey = lerp(Y(V[i - 1]), Y(V[i]), f); d += ` L${ex2.toFixed(1)} ${ey.toFixed(1)}`; }
    let g = `<path d="M${x0} ${y0 + 20} H${x1 + 30}" ${ST(5)} opacity=".35"/>`;
    if (S.soglia) g += `<path d="M${x0} ${Y(S.soglia.valore).toFixed(1)} H${x1 + 30}" fill="none" stroke="${C.ink}" stroke-width="5" stroke-dasharray="14 12" opacity=".6"/>`;
    if (u > 0) g += `<path d="${d}" fill="none" stroke="${C.ink}" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/><circle cx="${ex2.toFixed(1)}" cy="${ey.toFixed(1)}" r="14" fill="${tinta(S.colore, C.rosa)}" ${ST(6)}/>`;
    h += svgL(g);
    if (S.soglia) h += chip(x1 + 90, Y(S.soglia.valore), esc(S.soglia.testo), { fs: 26, bg: '#fff', k: pop(t, A + .2, .3) });
    if (S.fine && S.fine._t != null) h += chip(Math.min(ex2 + 20, x1 - 40), ey - 62, esc(S.fine.testo), { fs: 40, disp: true, bg: tinta(S.colore, C.rosa), k: pop(t, S.fine._t, .3, 1.8), sh: 6 });
    return h;
  }
  // saluto: nome della rubrica, motto, invito a seguire (segui {a})
  function scSaluto(t, S) {
    const V = T.V; let h = '';
    const k = pop(t, S.t0 + .08, .34, 1.5), k2 = S.segui && S.segui._t != null ? pop(t, S.segui._t, .3, 1.8) : 0;
    h += logoTG(t - S.t0 + .05, .6, 410, 128, -2);
    h += `<div style="position:absolute;left:0;top:246px;width:${MW}px;text-align:center;font:700 40px/1 ${DISP};color:${C.ink};opacity:${E.out(seg(t, S.t0 + .33, S.t0 + .58)).toFixed(2)}">${esc(S.motto || 'una notizia al giorno')}</div>`;
    if (k2 > 0) h += `<div style="position:absolute;left:50%;top:346px;transform:translate(-50%,-50%) scale(${k2.toFixed(3)});display:flex;align-items:center;gap:14px;white-space:nowrap;font:700 38px/1 ${MONO};color:${C.giallo};background:${C.ink};border-radius:16px;padding:14px 24px 14px 16px">` +
      `<span style="display:inline-flex;width:44px;height:44px;border-radius:50%;background:${C.giallo};color:${C.ink};align-items:center;justify-content:center;font:800 40px/1 ${DISP}">+</span>${esc(tx('segui'))}</div>`;
    return h;
  }
  // capitolo: il cartello che apre ogni capitolo (lo mette da solo init, dai "capitoli" della scheda): numero, titolo, a che punto della storia siamo
  function scCapitolo(t, S) {
    const N = T.capitoli.length, k = pop(t, S.t0 + .04, .34, 1.6), kt = pop(t, S.t0 + .16, .34, 1.3), kd = E.out(seg(t, S.t0 + .3, S.t0 + .6));
    let h = tab(tx('capitolo') + ' ' + S.n + (N > 1 ? ' ' + tx('di') + ' ' + N : ''), t, S.t0 + .02);
    h += `<div style="position:absolute;left:40px;top:84px;width:224px;height:224px;box-sizing:border-box;border-radius:50%;background:${C.giallo};border:9px solid ${C.ink};box-shadow:0 10px 0 ${C.ink};` +
      `display:flex;align-items:center;justify-content:center;transform:scale(${k.toFixed(3)}) rotate(${(-10 * (1 - k)).toFixed(2)}deg);font:800 ${S.n >= 10 ? 118 : 150}px/1 ${DISP};letter-spacing:-.05em;color:${C.ink}">${S.n}</div>`;
    const L = S.titolo.length, fs = L > 22 ? 56 : L > 16 ? 64 : 76;
    h += `<div style="position:absolute;left:296px;top:84px;width:490px;height:224px;display:flex;align-items:center;transform:translateX(${px(60 * (1 - kt))});opacity:${kt > 0 ? Math.min(1, kt * 1.5).toFixed(2) : 0}">` +
      `<div style="font:800 ${fs}px/1.04 ${DISP};letter-spacing:-.03em;color:${C.ink};text-wrap:balance">${esc(S.titolo)}</div></div>`;
    if (N > 1) {
      const w = 30, gap = 14, x0 = (MW - (N * w + (N - 1) * gap)) / 2;
      h += svgL(T.capitoli.map((c, i) => {
        const cur = i + 1 === S.n, r = (w / 2) * kd * (cur ? 1 + .14 * E.bump(seg(t, S.t0 + .55, S.t0 + .95)) : 1);
        return r > .1 ? `<circle cx="${(x0 + i * (w + gap) + w / 2).toFixed(1)}" cy="360" r="${r.toFixed(2)}" fill="${cur ? C.giallo : i + 1 < S.n ? C.ink : '#fff'}" ${ST(5)}/>` : '';
      }).join(''));
    }
    return h;
  }
  // griglia: lo schermo fatto di puntini (pixel). modo 'pixel': l'immagine si disegna (disegna {a, fino}) e un puntino si ingrandisce (lente {a, i, j});
  // modo 'confronto': a sinistra il processore colora un puntino alla volta (sinistra {a, testo, nota}), a destra il chip tutti insieme (destra {a, testo, nota}, tutti {a});
  // modo 'pioggia': tanti calcoli nello stesso momento (pioggia {a}); chips [{testo, colore, a}] sotto
  function pixel(u, v) {   // un paesaggio semplice: sole, montagna, prato, cielo
    if ((u - .8) ** 2 + ((v - .26) * 1.5) ** 2 < .024) return C.giallo;
    if (v > .8) return C.menta;
    if (v > .36 + Math.abs(u - .36) * 1.3) return C.lilla;
    if (v > .55 + Math.abs(u - .72) * 1.6) return C.pesca;
    return C.azL;
  }
  function griglia(x0, y0, cols, rows, cell, gap, on, extra) {   // on(i, j) -> 0..1: quanto è acceso il puntino
    let g = '';
    for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) {
      const k = on(i, j), x = x0 + i * (cell + gap), y = y0 + j * (cell + gap), lit = k > .02;
      const s = lit ? .55 + .45 * E.outBack(clamp(k, 0, 1), 1.8) : 1, d = cell * (1 - s) / 2;
      g += `<rect x="${(x + d).toFixed(1)}" y="${(y + d).toFixed(1)}" width="${(cell * s).toFixed(1)}" height="${(cell * s).toFixed(1)}" rx="${(cell * .2).toFixed(1)}" fill="${lit ? pixel(i / (cols - 1), j / (rows - 1)) : '#EEF0F5'}" stroke="${C.ink}" stroke-width="3"/>`;
    }
    return g + (extra || '');
  }
  const hash2 = (i, j) => { const s = S(i * 12.9898 + j * 78.233) * 43758.5453; return s - Math.floor(s); };
  function scGriglia(t, S) {
    let h = tab(S.etichetta || 'COME SI DISEGNA', t, S.t0 + .04), g = '';
    if (S.modo === 'confronto') {
      const cols = 8, rows = 6, cell = 30, gap = 4, gw = cols * (cell + gap) - gap, XL = 62, XR = MW - 62 - gw, Y = 126;
      const L = S.sinistra || {}, R = S.destra || {}, A = L._t != null ? L._t : S.t0 + .3, step = L.passo || .2, TT = S.tutti && S.tutti._t != null ? S.tutti._t : Infinity;
      const cur = Math.floor((t - A) / step);
      g += griglia(XL, Y, cols, rows, cell, gap, (i, j) => { const n = j * cols + i; return t < A ? 0 : seg(t, A + n * step, A + n * step + .18); });
      if (t >= A && cur < cols * rows) { const i = cur % cols, j = Math.floor(cur / cols); g += `<rect x="${XL + i * (cell + gap) - 5}" y="${Y + j * (cell + gap) - 5}" width="${cell + 10}" height="${cell + 10}" rx="9" fill="none" stroke="${C.ink}" stroke-width="5"/>`; }
      g += griglia(XR, Y, cols, rows, cell, gap, (i, j) => { const d = hash2(i, j) * .12; return seg(t, TT + d, TT + d + .2); });
      if (t >= TT) { const f = 1 - seg(t, TT, TT + .7); if (f > 0) g += `<rect x="${XR - 14}" y="${Y - 14}" width="${gw + 28}" height="${rows * (cell + gap) - gap + 28}" rx="20" fill="none" stroke="${C.giallo}" stroke-width="${(14 * f).toFixed(1)}" opacity="${f.toFixed(2)}"/>`; }
      h += svgL(g);
      h += chip(XL + gw / 2, 92, esc(L.testo || 'PROCESSORE'), { fs: 26, k: pop(t, A - .1, .3) });
      h += chip(XR + gw / 2, 92, esc(R.testo || 'GPU'), { fs: 26, bg: C.giallo, k: R._t != null ? pop(t, R._t, .3) : 0 });
      if (L.nota) h += chip(XL + gw / 2, 362, esc(L.nota), { fs: 25, bd: 0, bg: 'transparent', k: pop(t, A + .4, .3) });
      if (R.nota) h += chip(XR + gw / 2, 362, esc(R.nota), { fs: 25, bg: C.menta, k: TT < Infinity ? pop(t, TT + .15, .3) : 0 });
      return h;
    }
    const cols = 16, rows = (S.chips || []).length ? 7 : 8, cell = 33, gap = 4, gw = cols * (cell + gap) - gap, X0 = (MW - gw) / 2, Y0 = 84;   // con i chips sotto, una riga in meno
    if (S.modo === 'pioggia') {
      const A = S.pioggia && S.pioggia._t != null ? S.pioggia._t : S.t0 + .3;
      g += griglia(X0, Y0, cols, rows, cell, gap, (i, j) => { if (t < A) return 0; const ph = (t - A) * 2.4 + hash2(i, j); return Math.max(seg(t, A, A + .25), 0) * (ph % 1 < .62 ? 1 : 0); });
    } else {
      const D = S.disegna || {}, A = D._t != null ? D._t : S.t0 + .25, F = D._f != null ? D._f : A + 1.6, span = Math.max(.6, F - A - .2);
      g += griglia(X0, Y0, cols, rows, cell, gap, (i, j) => { const d = A + span * (i / cols * .78 + j / rows * .22); return seg(t, d, d + .22); });
      const Ln = S.lente;
      if (Ln && Ln._t != null && t >= Ln._t) {
        const k = pop(t, Ln._t, .34, 1.6), i = Ln.i == null ? 12 : Ln.i, j = Ln.j == null ? 2 : Ln.j, cx = X0 + i * (cell + gap) + cell / 2, cy = Y0 + j * (cell + gap) + cell / 2, z = 1 + 1.4 * k;
        g += `<rect x="${(cx - cell * z / 2).toFixed(1)}" y="${(cy - cell * z / 2).toFixed(1)}" width="${(cell * z).toFixed(1)}" height="${(cell * z).toFixed(1)}" rx="10" fill="${pixel(i / (cols - 1), j / (rows - 1))}" ${ST(7)}/>` +
          `<circle cx="${cx}" cy="${cy}" r="${(cell * z * .86).toFixed(1)}" fill="none" ${ST(6)} opacity="${k.toFixed(2)}"/>`;
        h += svgL(g) + chip(cx - 150, cy + 20, esc(Ln.testo || 'PIXEL'), { fs: 34, disp: true, bg: C.giallo, k, sh: 6 });
        g = null;
      }
    }
    if (g !== null) h += svgL(g);
    const CH = S.chips || [];
    if (CH.length) h += `<div style="position:absolute;left:0;top:${Y0 + rows * (cell + gap) + 30}px;width:${MW}px;transform:translateY(-50%);display:flex;justify-content:center;gap:24px">` + CH.map((c) => {
      const k = pop(t, c._t, .3);
      return `<div style="transform:scale(${k.toFixed(3)});white-space:nowrap;font:700 34px/1 ${DISP};color:${C.ink};background:${tinta(c.colore)};border:5px solid ${C.ink};border-radius:14px;padding:8px 18px">${esc(c.testo)}</div>`;
    }).join('') + `</div>`;
    return h;
  }
  // formula: termini [{testo, nota, colore, a}] uniti da operatori (di solito × e =); l'ultimo è il risultato, evidenziato
  function scFormula(t, S) {
    let h = tab(S.etichetta || 'LA FORMULA', t, S.t0 + .04);
    const P = S.termini || [], O = S.operatori || ['×', '='], n = P.length, ow = 64, bw = Math.floor((MW - 70 - (n - 1) * ow) / Math.max(1, n)), x0 = (MW - (n * bw + (n - 1) * ow)) / 2;
    P.forEach((p, i) => {
      const k = pop(t, p._t != null ? p._t : S.t0 + .2 + .25 * i, .32, 1.6), last = i === n - 1, x = x0 + i * (bw + ow);
      if (k <= 0) return;
      h += `<div style="position:absolute;left:${x}px;top:104px;width:${bw}px;height:180px;box-sizing:border-box;transform:scale(${k.toFixed(3)});display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;` +
        `background:${tinta(p.colore, last ? C.giallo : '#fff')};border:7px solid ${C.ink};border-radius:26px;box-shadow:0 9px 0 ${C.ink}">` +
        `<div style="font:800 ${p.testo.length > 8 ? 42 : 52}px/1 ${DISP};letter-spacing:-.03em;color:${C.ink};white-space:nowrap">${esc(p.testo)}</div>` +
        (p.nota ? `<div style="font:700 23px/1.15 ${MONO};color:${C.mut};text-align:center;padding:0 12px">${esc(p.nota)}</div>` : '') + `</div>`;
      if (i) h += `<div style="position:absolute;left:${x - ow}px;top:194px;width:${ow}px;text-align:center;transform:translateY(-50%) scale(${k.toFixed(3)});font:800 64px/1 ${DISP};color:${C.ink}">${esc(O[i - 1] || '×')}</div>`;
    });
    if (S.sotto && S.sotto._t != null) h += chip(MW / 2, 350, esc(S.sotto.testo), { fs: 30, disp: true, bg: tinta(S.sotto.colore, C.menta), k: pop(t, S.sotto._t, .3) });
    return h;
  }
  // ---------- il tabellone: l'Italia (Natural Earth 1:50m, pubblico dominio, semplificata) in un riquadro di 1000 unità, con le città ----------
  const ITALIA = { box: [847, 1000], d: 'M28 111L36 116L65 106L83 112L98 103L107 89L105 78L128 61L131 80L144 94L156 97L154 105L166 121L173 116L170 103L187 77L188 58L191 56L200 58L207 75L215 76L237 69L247 82L251 80L244 58L247 46L255 44L260 50L272 51L269 40L273 21L290 23L300 30L312 29L322 14L330 10L368 9L396 0L398 2L393 9L395 14L412 37L505 54L504 60L490 69L483 79L486 84L501 87L490 100L490 105L498 106L497 122L507 127L518 141L507 144L511 140L500 126L495 126L489 132L470 126L458 139L420 156L415 155L422 148L419 148L404 157L400 177L412 197L421 203L417 215L412 220L404 216L402 227L412 275L433 297L449 304L496 338L513 375L528 423L540 440L566 465L589 484L610 495L667 495L682 499L681 512L664 525L663 536L671 543L709 563L749 579L775 601L810 618L836 646L846 660L847 671L837 699L818 687L803 654L775 651L760 643L754 633L744 632L736 637L718 668L708 695L707 706L713 716L729 722L749 741L754 778L748 785L738 783L724 788L714 797L710 805L709 834L690 850L674 879L650 880L645 870L644 857L649 849L657 845L663 827L661 815L668 805L684 801L685 783L678 775L671 743L648 682L640 676L619 675L595 658L593 652L597 645L595 636L587 621L582 617L551 624L560 611L549 603L530 603L530 598L517 573L508 562L473 557L462 562L458 560L445 546L429 540L389 495L370 481L358 461L334 448L322 451L320 449L326 445L325 438L308 418L298 412L292 399L278 396L278 373L273 357L264 343L259 311L254 302L244 295L222 287L190 266L153 256L137 263L98 308L62 319L61 310L75 289L72 281L49 283L19 264L15 247L29 228L26 217L8 208L0 194L0 189L4 187L15 187L32 177L37 164L12 129L13 122L28 111ZM640 853L615 894L606 926L607 938L615 946L611 950L619 965L607 985L606 1000L582 998L563 989L553 973L537 960L520 960L481 936L468 924L450 915L430 913L422 905L415 891L423 869L436 856L449 870L459 866L459 861L467 855L480 856L483 862L512 876L530 870L547 872L563 869L583 858L607 859L634 846L644 848L640 853ZM215 597L227 633L215 655L220 680L210 762L204 764L188 757L180 759L173 755L167 781L161 786L144 785L128 758L127 731L130 708L132 706L137 707L137 697L133 691L127 689L132 653L123 633L111 619L112 598L114 594L120 599L132 601L148 595L157 590L169 574L177 571L186 560L190 566L202 571L213 584L209 592L215 597Z',
    citta: {torino: [76, 194], milano: [183, 156], verona: [312, 158], sondrio: [232, 88], modena: [307, 234], parma: [264, 220], siena: [336, 362], trieste: [511, 138], roma: [419, 498], germania: [184, -79]} };
  // le inquadrature del tabellone, in unità del riquadro: tutto lo stivale, oppure il Nord e il Centro (dove stanno quasi tutte le banche)
  const VISTE = { italia: [-40, -40, 927, 1080], nord: [-14, -70, 640, 640] };
  const BX = 420, BY = 14, BW = 386, BH = 384;          // il tabellone, a destra dello schermo
  function vista(t, S) {                                   // vista: 'italia' | 'nord' | {da, verso, a}: zoom animato sulla parola
    const v = S.vista || 'nord', A = typeof v === 'object' ? VISTE[v.da || 'italia'] : VISTE[v], B = typeof v === 'object' ? VISTE[v.verso || 'nord'] : A;
    const u = typeof v === 'object' && v._t != null ? E.inOut(seg(t, v._t, v._t + 1.3)) : 0, r = A.map((x, i) => lerp(x, B[i], u));
    const s = Math.min(BW / r[2], BH / r[3]); return { s, ox: BX + (BW - r[2] * s) / 2 - r[0] * s, oy: BY + (BH - r[3] * s) / 2 - r[1] * s };
  }
  function pedina(x, y, col, k, forma) {                   // una pedina del gioco, base in (x,y)
    if (k <= .001) return '';
    if (forma === 'bandiera') return `<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) scale(${k.toFixed(3)})"><ellipse cx="0" cy="1" rx="12" ry="4" fill="${C.ink}" opacity=".25"/><path d="M-4 0 V-38" ${ST(4)}/>` +
      `<rect x="-4" y="-38" width="30" height="20" fill="#fff"/><rect x="-4" y="-38" width="10" height="20" fill="#2DA562"/><rect x="16" y="-38" width="10" height="20" fill="#E5484D"/><rect x="-4" y="-38" width="30" height="20" fill="none" ${ST(3.5)}/></g>`;
    return `<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) scale(${k.toFixed(3)})"><ellipse cx="0" cy="1" rx="14" ry="4.5" fill="${C.ink}" opacity=".25"/>` +
      `<path d="M-13 0 C-13 -9 -7 -15 -5 -19 H5 C7 -15 13 -9 13 0 Z" fill="${col}" ${ST(4)}/><circle cx="0" cy="-26" r="9" fill="${col}" ${ST(4)}/>` +
      `<path d="M-4 -29 A5 5 0 0 1 2 -32" stroke="#fff" stroke-width="2.5" fill="none" opacity=".8"/></g>`;
  }
  const qpt = (p, c, q, u) => { const a = 1 - u; return [a * a * p[0] + 2 * a * u * c[0] + u * u * q[0], a * a * p[1] + 2 * a * u * c[1] + u * u * q[1]]; };
  const qpath = (p, c, q, u0, u1) => { let d = ''; for (let i = 0; i <= 20; i++) { const pt = qpt(p, c, q, u0 + (u1 - u0) * i / 20); d += (i ? 'L' : 'M') + pt[0].toFixed(1) + ' ' + pt[1].toFixed(1); } return d; };
  function punta(p, c, q, u, col, k) {                     // la punta della freccia in u, lungo la curva
    if (k <= .001) return '';
    const a = 1 - u, tx = 2 * a * (c[0] - p[0]) + 2 * u * (q[0] - c[0]), ty = 2 * a * (c[1] - p[1]) + 2 * u * (q[1] - c[1]), ang = Math.atan2(ty, tx) * 180 / Math.PI, e = qpt(p, c, q, u);
    return `<g transform="translate(${e[0].toFixed(1)} ${e[1].toFixed(1)}) rotate(${ang.toFixed(1)}) scale(${k.toFixed(3)})"><path d="M5 0 L-17 -13 L-11 0 L-17 13 Z" fill="${col}" stroke="${C.ink}" stroke-width="4" stroke-linejoin="round"/></g>`;
  }
  // mappa: il tabellone a destra; a sinistra le mosse in fila (cartellini) oppure scritte grandi.
  //   pedine [{id, citta, dx, dy, colore, forma:'bandiera', a}] (comparsa {a}: entrano una alla volta) · tesoro {citta, dx, dy, a} (lo scrigno)
  //   mosse [{dal, al, colore, testo, a, doppia, fine, piega, rompi {testo, colore, x, y, timbro:false, a}}] e [{nota, colore, a}]: frecce tra pedine (o città, o 'tesoro') e cartellini
  //   testi [{righe, evid, a}]: scritte grandi a sinistra, una dopo l'altra · evidenzia [{pedina, a}] · chips [{testo, pedina|citta, dx, dy, colore, a}]
  //   vista 'italia' | 'nord' | {da, verso, a} · timbro {testo, colore, a}
  function scMappa(t, S) {
    let h = tab(S.etichetta || 'IL TABELLONE', t, S.t0 + .04), g = '';
    const V = vista(t, S), PD = S.pedine || [], byId = {}, cid = 'tab' + Math.round(S.t0 * 100);
    const at = (c, dx, dy) => { const q = ITALIA.citta[c] || [0, 0]; return [V.ox + q[0] * V.s + (dx || 0), V.oy + q[1] * V.s + (dy || 0)]; };
    const C0 = S.comparsa && S.comparsa._t != null ? S.comparsa._t : null;
    PD.forEach((p, i) => { byId[p.id] = { xy: at(p.citta, p.dx, p.dy), k: pop(t, C0 != null ? C0 + .11 * i : p._t != null ? p._t : S.t0 - 1, .3, 1.8), p }; });
    if (S.tesoro) { const ts = S.tesoro; byId.tesoro = { xy: at(ts.citta, ts.dx, ts.dy), k: pop(t, ts._t != null ? ts._t : S.t0 - 1, .34, 1.7), p: ts }; }
    const pos = (id) => byId[id] ? byId[id].xy : at(id);
    // il tabellone: mare, Italia, bordo
    g += `<defs><clipPath id="${cid}"><rect x="${BX}" y="${BY}" width="${BW}" height="${BH}" rx="26"/></clipPath></defs>`;
    g += `<rect x="${BX}" y="${BY + 7}" width="${BW}" height="${BH}" rx="26" fill="${C.ink}"/><rect x="${BX}" y="${BY}" width="${BW}" height="${BH}" rx="26" fill="${C.azL}"/>`;
    g += `<g clip-path="url(#${cid})"><path d="${ITALIA.d}" transform="translate(${V.ox.toFixed(1)} ${V.oy.toFixed(1)}) scale(${V.s.toFixed(4)})" fill="#fff" stroke="${C.ink}" stroke-width="4.5" stroke-linejoin="round" vector-effect="non-scaling-stroke"/>`;
    // le frecce delle mosse
    const MO = (S.mosse || []).filter((m) => m.dal && m.al);
    MO.forEach((m) => {
      if (m._t == null || t < m._t) return;
      const p = pos(m.dal), q0 = pos(m.al), off = m.al === 'germania', q = off ? [q0[0], BY + 30] : q0;
      const L = Math.hypot(q[0] - p[0], q[1] - p[1]) || 1, bend = m.piega == null ? .24 : m.piega;
      const c = [(p[0] + q[0]) / 2 - (q[1] - p[1]) * bend, (p[1] + q[1]) / 2 + (q[0] - p[0]) * bend];
      const u0 = Math.min(.4, 15 / L), u1 = 1 - Math.min(.4, (off ? 4 : 19) / L), u = u0 + (u1 - u0) * E.out(seg(t, m._t, m._t + .5));
      const col = tinta(m.colore, C.giallo), rt = m.rompi && m.rompi._t != null ? m.rompi._t : null, br = rt == null ? 0 : seg(t, rt, rt + .25);
      const tratto = (a, b, op) => `<path d="${qpath(p, c, q, a, b)}" fill="none" stroke="${C.ink}" stroke-width="13" stroke-linecap="round" opacity="${op}"/><path d="${qpath(p, c, q, a, b)}" fill="none" stroke="${col}" stroke-width="6.5" stroke-linecap="round" opacity="${op}"/>`;
      if (br <= 0) {
        g += tratto(u0, u, 1);
        if (u > u0 + .05) g += punta(p, c, q, u, col, 1);
        if (m.doppia && u >= u1 - .001) g += punta(q, c, p, 1 - u0, col, pop(t, m._t + .5, .25));
      } else {
        const mid = (u0 + u1) / 2, gap = .09 * br;
        g += tratto(u0, mid - gap, 1) + tratto(mid + gap, u1, (1 - .6 * br).toFixed(2)) + punta(p, c, q, u1, col, 1 - .4 * br);
      }
    });
    // le pedine, lo scrigno, i cerchi intorno a chi conta
    PD.forEach((p) => { const b = byId[p.id]; g += pedina(b.xy[0], b.xy[1], tinta(p.colore, '#fff'), b.k, p.forma); });
    if (byId.tesoro && byId.tesoro.k > .001) { const b = byId.tesoro; g += `<g transform="translate(${b.xy[0].toFixed(1)} ${b.xy[1].toFixed(1)}) scale(${(.3 * b.k).toFixed(3)})">${icona('scrigno', t, true)}</g>`; }
    (S.evidenzia || []).forEach((e) => {
      if (e._t == null || t < e._t || !byId[e.pedina]) return;
      const b = byId[e.pedina], tesoro = e.pedina === 'tesoro', cx = b.xy[0], cy = b.xy[1] - (tesoro ? 20 : 18), x = t - e._t, op = E.out(seg(x, 0, .2)).toFixed(2);
      const r = (tesoro ? 34 : 27) * (1 + .3 * ex(-x * 4) * Math.abs(Math.sin(TAU * 1.6 * x)));
      g += `<circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="${(r + 4).toFixed(1)}" fill="none" stroke="${C.ink}" stroke-width="11" opacity="${op}"/><circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="${(r + 4).toFixed(1)}" fill="none" stroke="${C.giallo}" stroke-width="6" opacity="${op}"/>`;
    });
    g += `</g><rect x="${BX}" y="${BY}" width="${BW}" height="${BH}" rx="26" fill="none" stroke="${C.ink}" stroke-width="7"/>`;
    h += svgL(g);
    // scritte sul tabellone: chips vicino alle pedine, la destinazione fuori mappa, il timbro della mossa fermata
    (S.chips || []).forEach((c) => { const xy = c.pedina ? pos(c.pedina) : at(c.citta); h += chip(xy[0] + (c.dx || 0), xy[1] + (c.dy || 0), esc(c.testo), { fs: 24, bg: tinta(c.colore, C.giallo), k: pop(t, c._t, .3), rot: c.rot == null ? -4 : c.rot, sh: 4, bd: 4 }); });
    MO.forEach((m) => {
      if (m.fine && m._t != null) { const q = pos(m.al); h += chip(Math.min(BX + BW - 80, Math.max(BX + 80, q[0])), BY + 34, esc(m.fine), { fs: 24, bg: '#fff', k: pop(t, m._t + .4, .3), sh: 4, bd: 4 }); }
      const rp = m.rompi; if (!rp || rp._t == null || t < rp._t || rp.timbro === false) return;
      const p = pos(m.dal), q = pos(m.al), mx = rp.x || (p[0] + q[0]) / 2, my = rp.y || (p[1] + q[1]) / 2 - 26;
      h += chip(Math.min(BX + BW - 120, Math.max(BX + 110, mx)), my, esc(rp.testo), { bg: tinta(rp.colore, C.giallo), fs: 28, k: 2.4 - 1.4 * E.outBack(seg(t - rp._t, 0, .2), 1.2), rot: -8, bd: 6, r: 12, sh: 6 });
    });
    // a sinistra: scritte grandi (testi) oppure i cartellini delle mosse, in fila
    const TS = S.testi || [];
    if (TS.length) {
      let i = 0; TS.forEach((x, j) => { if (x._t == null ? j === 0 : t >= x._t) i = j; });
      const X = TS[i], t1 = X._t != null ? X._t : S.t0, R = X.righe || [], n = Math.max(1, ...R.map((r) => r.length)), fs = Math.round(Math.min(84, 372 / (.56 * n)));
      h += `<div style="position:absolute;left:36px;top:${Math.round(150 - fs * .55)}px;width:372px;font:800 ${fs}px/1.04 ${DISP};letter-spacing:-.035em;color:${C.ink};white-space:nowrap">` +
        R.map((r, j) => { const k = pop(t, t1 + .04 + .12 * j, .3, 1.2), inner = j === X.evid ? `<span style="background:linear-gradient(transparent 56%,${C.giallo} 56%);padding:0 10px;margin-left:-10px">${esc(r)}</span>` : esc(r);
          return `<div style="transform:translateY(${px(30 * (1 - k))});opacity:${k > 0 ? 1 : 0}">${inner}</div>`; }).join('') + `</div>`;
    }
    const CA = (S.mosse || []).filter((m) => m.testo || m.nota);
    if (CA.length) h += `<div style="position:absolute;left:30px;top:80px;width:372px;display:flex;flex-direction:column;gap:10px">` + CA.map((m) => {
      const k = m._t == null ? 1 : pop(t, m.testo && m.dal ? m._t + .25 : m._t, .3, 1.6), nota = !m.testo;
      return `<div style="transform-origin:0 50%;transform:scale(${k.toFixed(3)});opacity:${k > .001 ? 1 : 0};display:flex;align-items:center;gap:12px;background:${nota ? tinta(m.colore, C.giallo) : '#fff'};border:5px solid ${C.ink};border-radius:16px;box-shadow:0 6px 0 ${C.ink};padding:7px 12px">` +
        (nota ? '' : `<div style="flex:none;width:22px;height:22px;border-radius:50%;background:${tinta(m.colore, '#fff')};border:4px solid ${C.ink}"></div>`) +
        `<div style="font:700 ${nota ? 23 : 24}px/1.12 ${DISP};letter-spacing:-.01em;color:${C.ink}">${esc(m.testo || m.nota)}</div></div>`;
    }).join('') + `</div>`;
    const st = S.timbro;
    if (st && st._t != null && t >= st._t) h += chip(st.x || 212, st.y || 352, esc(st.testo), { bg: tinta(st.colore, C.menta), fs: 34, k: 2.4 - 1.4 * E.outBack(seg(t - st._t, 0, .2), 1.2), rot: -7, bd: 7, r: 12, sh: 7 });
    return h;
  }
  // bolle: chi è più grande. piccola {testo, colore, a} e grande {testo, colore, a}; nota {testo, a} sulla grande; tesoro {testo, a}: lo scrigno dentro la grande;
  // tesoro.scritta {a}: quando compare il suo nome · richiama {a}: lo scrigno si muove ("ricordatelo"); mangia {a}: la piccola inghiotte la grande;
  // finale {testo, nota, a}: il numero che atterra a sinistra · chips [{testo, x, y, colore, rot, via, a}] (via: sparisce quando la piccola mangia)
  function scBolle(t, S) {
    let h = tab(S.etichetta || 'CHI È PIÙ GRANDE', t, S.t0 + .04), g = '';
    const P = S.piccola || {}, G = S.grande || {}, A = S.mangia && S.mangia._t != null ? S.mangia._t : Infinity;
    const kP = pop(t, P._t != null ? P._t : S.t0 + .15, .34, 1.6), kG = pop(t, G._t != null ? G._t : S.t0 + .3, .4, 1.5);
    const m = A < Infinity ? E.inOut(seg(t, A, A + .75)) : 0, grow = A < Infinity ? E.inOut(seg(t, A + .3, A + .85)) : 0, gone = A < Infinity ? E.in(seg(t, A + .35, A + .8)) : 0;
    const gulp = A < Infinity ? E.bump(seg(t, A + .75, A + 1.15)) : 0;
    const GX = 560, GY = 196, RG = 134, RP = 74, pxx = lerp(206, GX, m), rP = lerp(RP, RG + 12, grow) * kP, rG = RG * kG * (1 - gone);
    if (rG > .5) g += `<circle cx="${GX}" cy="${GY}" r="${rG.toFixed(1)}" fill="${tinta(G.colore, C.lilla)}" ${ST(8)}/>`;
    if (rP > .5) g += `<g transform="translate(${pxx.toFixed(1)} ${GY}) scale(${(1 + .07 * gulp).toFixed(3)} ${(1 - .07 * gulp).toFixed(3)})"><circle r="${rP.toFixed(1)}" fill="${tinta(P.colore, C.rosa)}" ${ST(8)}/></g>`;
    const TS = S.tesoro, R = S.richiama;
    if (TS && TS._t != null && t >= TS._t) {
      const k = pop(t, TS._t, .36, 1.7), x = R && R._t != null ? t - R._t : -1, w = x >= 0 ? ex(-x * 3) * Math.sin(TAU * 2.2 * x) : 0;
      g += `<g transform="translate(${GX} ${GY + 50}) rotate(${(9 * w).toFixed(2)}) scale(${(.62 * k).toFixed(3)})">${icona('scrigno', t, true)}</g>`;
    }
    h += svgL(g);
    if (TS && TS._t != null) h += chip(GX, GY - 50, esc(TS.testo), { fs: 26, bg: C.giallo, k: pop(t, TS.scritta && TS.scritta._t != null ? TS.scritta._t : TS._t + .25, .3), sh: 5, rot: -3 });
    (S.chips || []).forEach((c) => { h += chip(c.x, c.y, esc(c.testo), { fs: c.fs || 27, bg: tinta(c.colore, '#fff'), k: pop(t, c._t, .3) * (c.via ? 1 - E.in(seg(t, A, A + .4)) : 1), rot: c.rot || 0, sh: 4 }); });
    h += chip(pxx, Math.min(GY + rP + 30, 378), esc(P.testo || ''), { fs: 27, k: kP, bg: '#fff' });
    if (rG > 1) h += chip(GX, Math.min(GY + rG + 30, 378), esc(G.testo || ''), { fs: 27, k: kG * (1 - gone), bg: '#fff' });
    if (S.nota && S.nota._t != null) h += chip(GX + 120, GY - 126, esc(S.nota.testo), { fs: 30, disp: true, bg: tinta(S.nota.colore, C.giallo), k: pop(t, S.nota._t, .3, 1.8) * (1 - gone), rot: 8, sh: 5 });
    const F = S.finale;
    if (F && F._t != null && t >= F._t) {
      h += chip(206, 178, esc(F.testo), { fs: 110, disp: true, bg: C.giallo, k: 1.9 - .9 * E.outBack(seg(t - F._t, 0, .24), 1.3), sh: 9, bd: 8, r: 24, rot: -3 });
      if (F.nota) h += chip(206, 290, esc(F.nota), { fs: 28, bg: '#fff', k: pop(t, F._t + .3, .3) });
    }
    return h;
  }
  // ---------- schermate "da redazione": schede, giocatori, catena di proprietà, documento, tabellone, linea del tempo ----------
  const timbroAt = (st, t, x, y) => (st && st._t != null && t >= st._t) ? chip(x, y, esc(st.testo), { bg: tinta(st.colore, C.menta), fs: 37, k: 2.4 - 1.4 * E.outBack(seg(t - st._t, 0, .2), 1.2), rot: -8, bd: 7, r: 12, sh: 7 }) : '';
  const quando = (o, def) => o && o._t != null ? o._t : def;
  // scheda: sigla (nel riquadro colorato), colore, nome, sotto (città), chips [{testo, colore, a}]
  function scScheda(t, S) {
    let h = tab(S.etichetta || 'WHO IS IT?', t, S.t0 + .04);
    const k0 = pop(t, S.t0 + .1, .34, 1.5), sg = S.sigla || '';
    h += `<div style="position:absolute;left:40px;top:92px;width:196px;height:196px;box-sizing:border-box;transform:scale(${k0.toFixed(3)});display:flex;align-items:center;justify-content:center;background:${tinta(S.colore, C.rosa)};border:7px solid ${C.ink};border-radius:24px;box-shadow:0 8px 0 ${C.ink};font:800 ${sg.length > 3 ? 52 : 66}px/1 ${DISP};letter-spacing:-.03em;color:${C.ink}">${esc(sg)}</div>`;
    const k1 = seg(t, S.t0 + .18, S.t0 + .45);
    h += `<div style="position:absolute;left:266px;top:96px;width:510px;opacity:${k1.toFixed(3)};transform:translateY(${px(30 * (1 - E.outBack(k1, 1.2)))})"><div style="font:800 56px/1 ${DISP};letter-spacing:-.03em;color:${C.ink}">${esc(S.nome || '')}</div>` +
      `<div style="margin-top:14px;font:700 27px/1 ${MONO};letter-spacing:.04em;color:${C.mut}">${esc(S.sotto || '')}</div></div>`;
    h += `<div style="position:absolute;left:40px;top:318px;display:flex;gap:14px">` + (S.chips || []).map((c) => { const k = pop(t, quando(c, S.t0 + .5), .3, 1.8);
      return `<div style="transform:scale(${k.toFixed(3)});white-space:nowrap;font:700 27px/1 ${MONO};color:${C.ink};background:${tinta(c.colore)};border:5px solid ${C.ink};border-radius:14px;padding:10px 15px">${esc(c.testo)}</div>`; }).join('') + `</div>`;
    return h;
  }
  // giocatori: banche [{nome, citta, colore, a}] in due colonne, ognuna con il suo colore fisso
  function scGiocatori(t, S) {
    let h = tab(S.etichetta || 'THE PLAYERS', t, S.t0 + .04);
    const w = 362, hh = 88;
    (S.banche || []).forEach((b, i) => {
      const x = 30 + (i % 2) * (w + 18), y = 86 + Math.floor(i / 2) * (hh + 12), k = pop(t, quando(b, S.t0 + .12 + .1 * i), .3, 1.6);
      h += `<div style="position:absolute;left:${x}px;top:${y}px;width:${w}px;height:${hh}px;box-sizing:border-box;transform:scale(${k.toFixed(3)});display:flex;align-items:center;gap:16px;background:#fff;border:6px solid ${C.ink};border-radius:18px;overflow:hidden">` +
        `<div style="width:30px;flex-shrink:0;align-self:stretch;background:${tinta(b.colore)};border-right:6px solid ${C.ink}"></div>` +
        `<div><div style="font:800 32px/1 ${DISP};letter-spacing:-.02em;white-space:nowrap;color:${C.ink}">${esc(b.nome)}</div><div style="margin-top:8px;font:700 21px/1 ${MONO};letter-spacing:.04em;color:${C.mut}">${esc(b.citta || '')}</div></div></div>`;
    });
    return h;
  }
  // possesso: nodi [{nome, colore, a}] in fila, legami [{testo, a, tratteggio}] tra un nodo e il successivo (frecce con la quota sopra),
  // sotto {nome, colore, testo, a}: chi arriva da sotto sul primo nodo; evidenzia [{nodo, a}]; timbro {testo, colore, a}
  function scPossesso(t, S) {
    let h = tab(S.etichetta || 'WHO OWNS WHAT', t, S.t0 + .04);
    const N = S.nodi || [], L = S.legami || [], n = N.length, gap = 58, W = (760 - gap * (n - 1)) / n, y = 124, hh = 116;
    const X = (i) => 30 + i * (W + gap), tn = (i) => quando(N[i], S.t0 + .15 + .3 * i);
    let g = '';
    L.forEach((l, i) => {
      if (i >= n - 1) return; const ta = quando(l, tn(i + 1) - .15), u = E.inOut(seg(t, ta, ta + .3)); if (u <= 0) return;
      const xa = X(i) + W + 6, xb = xa + (gap - 12) * u, yy = y + hh / 2;
      g += `<path d="M${xa} ${yy} H${xb - 6}" fill="none" stroke="${C.ink}" stroke-width="8" stroke-linecap="round"${l.tratteggio ? ' stroke-dasharray="8 11"' : ''}/>`;
      if (u > .85) g += `<path d="M${xb - 18} ${yy - 14} L${xb} ${yy} L${xb - 18} ${yy + 14}" fill="none" ${ST(8)}/>`;
    });
    const so = S.sotto;
    if (so && t >= quando(so, S.t0 + .3)) {
      const ta = quando(so, S.t0 + .3), u = E.inOut(seg(t, ta + .15, ta + .45)), cx = X(0) + W / 2, y0 = 300, y1 = y + hh + 10;
      if (u > 0) g += `<path d="M${cx} ${y0 - 6} V${(y0 - 6 - (y0 - 6 - y1 - 6) * u).toFixed(1)}" fill="none" stroke="${C.ink}" stroke-width="8" stroke-linecap="round" stroke-dasharray="8 11"/>` +
        (u > .85 ? `<path d="M${cx - 14} ${y1 + 22} L${cx} ${y1 + 4} L${cx + 14} ${y1 + 22}" fill="none" ${ST(8)}/>` : '');
    }
    h += svgL(g);
    N.forEach((o, i) => {
      const k = pop(t, tn(i), .32, 1.6), ev = (S.evidenzia || []).find((e) => e.nodo === i && e._t != null && t >= e._t), b = ev ? E.bump(seg(t, ev._t, ev._t + .5)) : 0;
      h += `<div style="position:absolute;left:${X(i).toFixed(1)}px;top:${y}px;width:${W.toFixed(1)}px;height:${hh}px;box-sizing:border-box;transform:scale(${(k * (1 + .08 * b)).toFixed(3)});display:flex;align-items:center;justify-content:center;text-align:center;padding:0 8px;` +
        `background:${tinta(o.colore)};border:6px solid ${C.ink};border-radius:18px;box-shadow:0 ${ev ? 0 : 7}px 0 ${C.ink}${ev ? `,0 0 0 9px ${C.giallo},0 0 0 15px ${C.ink}` : ''};font:800 ${o.nome.length > 9 ? 29 : 33}px/1.02 ${DISP};letter-spacing:-.02em;color:${C.ink}">${esc(o.nome)}</div>`;
    });
    L.forEach((l, i) => { if (i < n - 1 && l.testo) h += chip(X(i) + W + gap / 2, y - 26, esc(l.testo), { fs: 26, bg: C.giallo, k: pop(t, quando(l, tn(i + 1) - .15) + .2, .3, 1.8) }); });
    if (so) {
      const k = pop(t, quando(so, S.t0 + .3), .32, 1.6);
      h += `<div style="position:absolute;left:${X(0)}px;top:300px;width:${Math.max(W, 262).toFixed(1)}px;height:74px;box-sizing:border-box;transform:scale(${k.toFixed(3)});display:flex;align-items:center;justify-content:center;white-space:nowrap;background:${tinta(so.colore, C.menta)};border:6px solid ${C.ink};border-radius:18px;font:800 29px/1 ${DISP};color:${C.ink}">${esc(so.nome)}</div>`;
      if (so.testo) h += `<div style="position:absolute;left:${X(0) + Math.max(W, 262) + 22}px;top:322px;opacity:${seg(t, quando(so, S.t0 + .3) + .3, quando(so, S.t0 + .3) + .6).toFixed(3)};white-space:nowrap;font:700 26px/1 ${MONO};color:${C.ink}">${esc(so.testo)}</div>`;
    }
    h += timbroAt(S.timbro, t, 620, 338);
    return h;
  }
  // documento: un foglio ufficiale (intestazione, titolo, righe [{testo, a}]) e un timbro {testo, colore, a}
  function scDocumento(t, S) {
    let h = `<div style="position:absolute;left:0;top:0;width:${MW}px;height:${MH}px;background:#F1F3F7"></div>` + tab(S.etichetta || 'THE REFEREE', t, S.t0 + .04);
    const k = seg(t, S.t0 + .08, S.t0 + .4), kk = E.outBack(k, 1.3);
    h += `<div style="position:absolute;left:46px;top:84px;width:560px;height:292px;box-sizing:border-box;transform:rotate(-2deg) translateY(${px(50 * (1 - kk))});opacity:${k > 0 ? 1 : 0};background:#fff;border:6px solid ${C.ink};border-radius:12px;box-shadow:0 8px 0 ${C.ink};padding:22px 28px;color:${C.ink}">` +
      `<div style="font:700 21px/1 ${MONO};letter-spacing:.05em;color:${C.mut}">${esc(S.intestazione || '')}</div>` +
      `<div style="margin:12px 0 14px;font:800 54px/1 ${DISP};letter-spacing:-.03em">${esc(S.titolo || '')}</div><div style="height:5px;background:${C.ink};margin-bottom:12px"></div>` +
      (S.righe || []).map((r) => { const u = seg(t, quando(r, S.t0 + .4), quando(r, S.t0 + .4) + .25); return `<div style="white-space:nowrap;font:700 27px/1.45 ${MONO};opacity:${u.toFixed(3)};transform:translateX(${px(-14 * (1 - u))})">${esc(r.testo)}</div>`; }).join('') + `</div>`;
    h += timbroAt(S.timbro, t, 650, 300);
    return h;
  }
  // tabellone: righe [{nome, data, stato {testo, colore, a}, a}], una partita per riga con il suo stato
  function scTabellone(t, S) {
    let h = tab(S.etichetta || 'SCOREBOARD', t, S.t0 + .04);
    (S.righe || []).forEach((r, i) => {
      const ta = quando(r, S.t0 + .15 + .22 * i), u = seg(t, ta, ta + .25); if (u <= 0) return;
      const st = r.stato || {}, ks = pop(t, quando(st, ta + .15), .3, 1.9);
      h += `<div style="position:absolute;left:30px;top:${88 + i * 72}px;width:745px;height:72px;box-sizing:border-box;border-bottom:4px solid #E3E6EC;display:flex;align-items:center;opacity:${u.toFixed(3)};transform:translateX(${px(-30 * (1 - u))});color:${C.ink}">` +
        `<div style="flex:1;font:800 29px/1 ${DISP};letter-spacing:-.02em;white-space:nowrap">${esc(r.nome)}</div>` +
        `<div style="font:700 21px/1 ${MONO};color:${C.mut};margin-right:14px;white-space:nowrap">${esc(r.data || '')}</div>` +
        `<div style="width:206px;box-sizing:border-box;text-align:center;transform:scale(${ks.toFixed(3)});white-space:nowrap;font:700 23px/1 ${MONO};background:${tinta(st.colore, C.grigio)};border:5px solid ${C.ink};border-radius:14px;padding:9px 6px">${esc(st.testo || '')}</div></div>`;
    });
    return h;
  }
  // linea: punti [{data, testo, colore, a}] su una linea del tempo che si allunga; le scritte si alternano sopra e sotto
  function scLinea(t, S) {
    let h = tab(S.etichetta || 'THE MOVES', t, S.t0 + .04);
    const P = S.punti || [], n = P.length, xa = 100, xb = 720, yl = 226, X = (i) => xa + (xb - xa) * (n < 2 ? .5 : i / (n - 1)), tp = (i) => quando(P[i], S.t0 + .2 + .3 * i);
    let last = -1; P.forEach((p, i) => { if (t >= tp(i)) last = i; });
    const xe = last < 0 ? xa : last === 0 ? X(0) : lerp(X(last - 1), X(last), E.inOut(seg(t, tp(last), tp(last) + .3)));
    let g = `<path d="M${xa - 40} ${yl} H${xb + 40}" ${ST(7)} opacity=".15"/>` + (last >= 0 ? `<path d="M${xa - 40} ${yl} H${xe.toFixed(1)}" ${ST(8)}/>` : '');
    h += svgL(g);
    P.forEach((p, i) => {
      if (t < tp(i)) return; const k = pop(t, tp(i) + (i ? .2 : 0), .3, 1.8), up = i % 2 === 0, x = X(i);
      h += `<div style="position:absolute;left:${x - 19}px;top:${yl - 19}px;width:38px;height:38px;box-sizing:border-box;border-radius:50%;transform:scale(${k.toFixed(3)});background:${tinta(p.colore, C.giallo)};border:6px solid ${C.ink}"></div>`;
      h += `<div style="position:absolute;left:${x - 100}px;width:200px;${up ? `bottom:${MH - yl + 32}px` : `top:${yl + 32}px`};text-align:center;opacity:${seg(k, 0, .4).toFixed(3)};color:${C.ink}">` +
        `<div style="font:700 21px/1 ${MONO};letter-spacing:.04em;color:${C.mut}">${esc(p.data || '')}</div><div style="margin-top:6px;font:800 27px/1.05 ${DISP};letter-spacing:-.02em">${esc(p.testo || '')}</div></div>`;
    });
    return h;
  }
  // ---------- grafici animati: contatore, barre, ciambella, borsa, lancetta, tempo, ultimora, sigla ----------
  // I numeri si scrivono nella lingua dell'episodio: 9,5 e 49.236 in italiano, 9.5 e 49,236 in inglese. Il meno è quello tipografico (−).
  function cifre(v, dec) {
    const s = Math.abs(v).toFixed(dec || 0), p = s.split('.'), g = LANG === 'en' ? ',' : '.', dp = LANG === 'en' ? '.' : ',';
    return (v < 0 ? '−' : '') + p[0].replace(/\B(?=(\d{3})+(?!\d))/g, g) + (p[1] ? dp + p[1] : '');
  }
  const fonteNota = (t, S, t0) => S.fonte ? `<div style="position:absolute;right:34px;top:372px;font:600 25px/1 ${MONO};color:${C.mut};opacity:${E.out(seg(t, t0, t0 + .3)).toFixed(2)}">${esc(S.fonte)}</div>` : '';
  const cartellini = (t, CH, top) => CH && CH.length ? `<div style="position:absolute;left:0;top:${top}px;width:${MW}px;transform:translateY(-50%);display:flex;justify-content:center;gap:24px">` + CH.map((c) => {
    const k = pop(t, c._t, .3);
    return `<div style="transform:scale(${k.toFixed(3)});white-space:nowrap;font:700 36px/1 ${DISP};color:${C.ink};background:${tinta(c.colore)};border:5px solid ${C.ink};border-radius:16px;padding:10px 20px">${esc(c.testo)}</div>`;
  }).join('') + `</div>` : '';
  // i tempi di ogni grafico in un posto solo: li usano sia il disegno sia i suoni (eventiGrafici)
  const tApp = (o, def) => o && o._t != null ? o._t : def;
  const tmp = {
    contatore: (S) => { const A = tApp(S.conta, S.t0 + .35); return { A, D: (S.conta && S.conta.durata) || 1.2 }; },
    barra: (S, b, i) => tApp(b, S.t0 + .35 + .3 * i),
    fetta: (S, f, i) => tApp(f, S.t0 + .35 + .5 * i),
    centro: (S) => { const F = S.fette || []; return tApp(S.centro, F.length ? tmp.fetta(S, F[F.length - 1], F.length - 1) + .45 : S.t0 + .5); },
    borsa: (S) => { const A = tApp(S.traccia, S.t0 + .35); return { A, N: tApp(S.numero, A + 1.3) }; },
    altro: (S, a, i) => tApp(a, tmp.borsa(S).N + .4 + .25 * i),
    lancetta: (S) => tApp(S.muovi, S.t0 + .8),
    tappa: (S, p, i) => tApp(p, S.t0 + .35 + .55 * i),
    ultimora: (S) => tApp(S.notizia, S.t0 + .75),
    riga: (S, r, i) => tApp(r, tmp.ultimora(S) + .12 * i),
    scritta: (S) => tApp(S.testo, tmp.lancetta(S) + .7),
  };

  // contatore: un numero che gira come un contachilometri e si ferma con un colpo. parte (di solito 0), valore, decimali,
  // prima e dopo (per esempio '€' o ' miliardi'), conta {a, durata} (quando comincia a girare; durata di solito 1,2 s), chips [{testo, colore, a}], fonte
  function scContatore(t, S) {
    let h = tab(S.etichetta || 'IL NUMERO', t, S.t0 + .02);
    const dec = S.decimali || 0, { A, D } = tmp.contatore(S);
    const u = E.out(seg(t, A, A + D)), fin = S.valore, F = cifre(fin, dec), pre = S.prima || '', post = S.dopo || '';
    const V = u >= 1 ? Math.round(Math.abs(fin) * Math.pow(10, dec)) : Math.abs(lerp(S.parte || 0, fin, u)) * Math.pow(10, dec);
    const n = [...(pre + F)].length + [...post].length * .6, fs = Math.round(Math.min(196, 720 / (.6 * n)));
    let p = [...F].filter((c) => /\d/.test(c)).length;
    const LH = 1.1, strip = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 0].map((d) => `<span style="display:block;height:${LH}em;line-height:${LH}em">${d}</span>`).join('');
    const cols = [...F].map((c) => {
      if (!/\d/.test(c)) return `<span style="display:inline-block;vertical-align:top;height:${LH}em;line-height:${LH}em">${esc(c)}</span>`;
      p--;
      const q = Math.pow(10, p), rem = V % q, o = Math.floor(V / q) % 10 + Math.max(0, rem - (q - 1));   // come un contachilometri: una colonna gira quando quella sotto passa da 9 a 0
      const spenta = V < q && p > dec ? .22 : 1;   // gli zeri davanti restano chiari finché non servono
      return `<span style="display:inline-block;vertical-align:top;height:${LH}em;overflow:hidden;opacity:${spenta}"><span style="display:block;transform:translateY(${(-o * LH).toFixed(4)}em)">${strip}</span></span>`;
    }).join('');
    const colpo = E.bump(seg(t, A + D - .04, A + D + .32)), k0 = E.out(seg(t, S.t0 + .05, S.t0 + .3));
    // la scritta dopo il numero è più piccola: la si abbassa perché poggi sulla stessa riga delle cifre
    const postSpan = post ? `<span style="display:inline-block;vertical-align:top;font-size:.5em;line-height:${(2 * LH).toFixed(2)}em;height:${(2 * LH).toFixed(2)}em;letter-spacing:-.01em;white-space:pre;transform:translateY(.27em)">${esc(post)}</span>` : '';
    h += `<div style="position:absolute;left:0;top:${Math.round(86 + (196 - fs) * .45)}px;width:${MW}px;text-align:center;white-space:nowrap;opacity:${k0.toFixed(2)};transform:scale(${(1 + .09 * colpo).toFixed(3)});` +
      `font:800 ${fs}px/${LH} ${DISP};letter-spacing:-.04em;font-variant-numeric:tabular-nums;color:${C.ink}">` +
      (pre ? `<span style="display:inline-block;vertical-align:top;margin-right:.08em">${esc(pre)}</span>` : '') + cols + postSpan + `</div>`;
    h += cartellini(t, S.chips, 326);
    return h + fonteNota(t, S, A + D + .2);
  }

  // barre: [{nome, valore, testo, colore, a}] (fino a 4), da zero: ogni barra cresce sulla sua parola e alla fine compare il suo numero
  // (testo, per esempio '3,19%', oppure {testo, a} per farlo arrivare quando Rally lo dice).
  // max: il valore della barra piena (se manca, il più alto più un decimo); fonte
  function scBarre(t, S) {
    let h = tab(S.etichetta || 'A CONFRONTO', t, S.t0 + .02);
    const B = (S.barre || []).slice(0, 4), max = S.max || Math.max(...B.map((b) => b.valore)) * 1.1;
    const top = 92, bot = 356, row = (bot - top) / Math.max(B.length, 1), bh = Math.min(62, row * .6), x0 = 262, x1 = 630;
    let g = '';
    B.forEach((b, i) => {
      const t0 = tmp.barra(S, b, i), k = E.outBack(seg(t, t0, t0 + .62), 1.15), cy = top + row * (i + .5);
      const kn = E.out(seg(t, S.t0 + .1 + .06 * i, S.t0 + .35 + .06 * i));
      h += `<div style="position:absolute;left:24px;top:${px(cy)};width:${x0 - 44}px;transform:translate(${px(-24 * (1 - kn))},-50%);opacity:${kn.toFixed(2)};text-align:right;` +
        `font:800 33px/1.02 ${DISP};letter-spacing:-.02em;color:${C.ink}">${esc(b.nome)}</div>`;
      g += `<rect x="${x0}" y="${(cy - bh / 2).toFixed(1)}" width="${x1 - x0}" height="${bh.toFixed(1)}" rx="14" fill="#EEF1F6" opacity="${(.9 * kn).toFixed(2)}"/>`;
      const w = Math.max(0, (x1 - x0) * clamp(b.valore / max, 0, 1) * k);
      if (w > 2) g += `<rect x="${x0}" y="${(cy - bh / 2 + 7).toFixed(1)}" width="${w.toFixed(1)}" height="${bh.toFixed(1)}" rx="14" fill="${C.ink}"/>` +
        `<rect x="${x0}" y="${(cy - bh / 2).toFixed(1)}" width="${w.toFixed(1)}" height="${bh.toFixed(1)}" rx="14" fill="${tinta(b.colore, C.az)}" ${ST(6)}/>`;
      const TT = b.testo && (typeof b.testo === 'string' ? b.testo : b.testo.testo), kt = pop(t, tApp(typeof b.testo === 'object' ? b.testo : null, t0 + .42), .3, 1.8);
      if (kt > 0 && TT) h += `<div style="position:absolute;left:${px(x0 + w + 18)};top:${px(cy)};transform:translateY(-50%) scale(${kt.toFixed(3)});transform-origin:0 50%;white-space:nowrap;` +
        `font:700 32px/1 ${MONO};color:${C.ink};background:#fff;border:5px solid ${C.ink};border-radius:12px;padding:9px 13px">${esc(TT)}</div>`;
    });
    h = svgL(g) + h;
    return h + fonteNota(t, S, (B.length ? tmp.barra(S, B[B.length - 1], B.length - 1) : S.t0) + .5);
  }

  // ciambella: fette [{nome, valore, testo, colore, a}] (fino a 4) che si disegnano una dopo l'altra; accanto la legenda con il testo della fetta
  // (se manca, la percentuale arrotondata); centro {testo, nota, a} nel buco; fonte
  function scCiambella(t, S) {
    let h = tab(S.etichetta || 'COME SI DIVIDE', t, S.t0 + .02);
    const F = (S.fette || []).slice(0, 4), tot = F.reduce((a, f) => a + f.valore, 0) || 1;
    const cx = 214, cy = 230, r = 112, w = 64, circ = TAU * r;
    let g = `<circle cx="${cx}" cy="${cy + 8}" r="${r + w / 2}" fill="${C.ink}"/><circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="#EEF1F6" stroke-width="${w}"/>`;
    let acc = 0; const bordi = [];
    F.forEach((f, i) => {
      const fr = f.valore / tot, t0 = tmp.fetta(S, f, i), k = E.inOut(seg(t, t0, t0 + .55)), a0 = acc;
      if (k > 0) {
        g += `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${tinta(f.colore, C.az)}" stroke-width="${w}" stroke-dasharray="${(fr * circ * k).toFixed(2)} ${circ.toFixed(2)}" transform="rotate(${(a0 * 360 - 90).toFixed(2)} ${cx} ${cy})"/>`;
        bordi.push(a0, a0 + fr * k);
      }
      acc += fr;
    });
    bordi.forEach((a) => { const an = a * TAU - Math.PI / 2, c = Math.cos(an), s = Math.sin(an);
      g += `<path d="M${(cx + c * (r - w / 2)).toFixed(1)} ${(cy + s * (r - w / 2)).toFixed(1)} L${(cx + c * (r + w / 2)).toFixed(1)} ${(cy + s * (r + w / 2)).toFixed(1)}" ${ST(6)}/>`; });
    g += `<circle cx="${cx}" cy="${cy}" r="${r + w / 2}" fill="none" ${ST(7)}/><circle cx="${cx}" cy="${cy}" r="${r - w / 2}" fill="#fff" ${ST(7)}/>`;
    h += svgL(g);
    const C0 = S.centro, kc = C0 ? pop(t, tmp.centro(S), .32, 1.8) : 0;
    if (kc > 0) h += `<div style="position:absolute;left:${cx - 80}px;top:${cy}px;width:160px;transform:translateY(-50%) scale(${kc.toFixed(3)});text-align:center">` +
      `<div style="font:800 ${C0.testo.length > 4 ? 46 : 56}px/1 ${DISP};letter-spacing:-.03em;color:${C.ink}">${esc(C0.testo)}</div>` +
      (C0.nota ? `<div style="margin-top:6px;font:700 19px/1.1 ${MONO};color:${C.mut}">${esc(C0.nota)}</div>` : '') + `</div>`;
    F.forEach((f, i) => {
      const k = pop(t, tmp.fetta(S, f, i) + .2, .3, 1.5), y = 150 + i * 80 - (F.length - 2) * 40;
      if (k <= 0) return;
      const pc = f.testo || (Math.round(f.valore / tot * 100) + '%');
      h += `<div style="position:absolute;left:412px;top:${y}px;transform:translate(${px(40 * (1 - k))},-50%);opacity:${Math.min(1, k).toFixed(2)};display:flex;align-items:center;gap:14px;white-space:nowrap">` +
        `<span style="width:34px;height:34px;flex:none;border-radius:9px;background:${tinta(f.colore, C.az)};border:5px solid ${C.ink}"></span>` +
        `<span style="font:800 36px/1 ${DISP};letter-spacing:-.02em;color:${C.ink}">${esc(f.nome)}</span>` +
        `<span style="font:700 30px/1 ${MONO};color:${C.ink};background:${C.giallo};border:4px solid ${C.ink};border-radius:10px;padding:6px 10px">${esc(pc)}</span></div>`;
    });
    return h + fonteNota(t, S, tmp.centro(S) + .3);
  }

  // borsa: indice, chiusura (il livello scritto), valori (le chiusure in fila) con giorni, soglia {valore, testo},
  // variazione (numero, per esempio -1.11), traccia {a} (quando si disegna la linea), numero {a} (quando arriva la variazione), altri [{testo, colore, a}] (fino a 2)
  function scBorsa(t, S) {
    let h = tab(S.etichetta || 'LA BORSA', t, S.t0 + .02);
    const V = S.valori || [0, 1], gi = S.giorni || [], up = (S.variazione || 0) >= 0, col = up ? C.menta : C.rosa, { A, N } = tmp.borsa(S);
    const k0 = E.out(seg(t, S.t0 + .08, S.t0 + .32));
    h += `<div style="position:absolute;left:36px;top:84px;white-space:nowrap;opacity:${k0.toFixed(2)};font:800 46px/1 ${DISP};letter-spacing:-.03em;color:${C.ink}">${esc(S.indice || '')}` +
      (S.chiusura ? `<span style="margin-left:16px;font:700 28px/1 ${MONO};letter-spacing:0;color:${C.mut}">${esc(S.chiusura)}</span>` : '') + `</div>`;
    const all = V.concat(S.soglia ? [S.soglia.valore] : []), lo = Math.min(...all), hi = Math.max(...all), pad = (hi - lo) * .18 || 1;
    const x0 = 70, x1 = 460, y0 = 314, y1 = 168, X = (i) => x0 + (x1 - x0) * i / Math.max(1, V.length - 1), Y = (v) => y0 - (y0 - y1) * (v - lo + pad) / (hi - lo + 2 * pad);
    const u = E.inOut(seg(t, A, A + 1.3)), m = (V.length - 1) * u;
    let d = `M${X(0).toFixed(1)} ${Y(V[0]).toFixed(1)}`, ex2 = X(0), ey = Y(V[0]);
    for (let i = 1; i <= Math.ceil(m) && i < V.length; i++) { const f = Math.min(1, m - (i - 1)); ex2 = lerp(X(i - 1), X(i), f); ey = lerp(Y(V[i - 1]), Y(V[i]), f); d += ` L${ex2.toFixed(1)} ${ey.toFixed(1)}`; }
    let g = `<path d="M${x0 - 12} ${y0 + 12} H${x1 + 18}" ${ST(5)} opacity=".3"/>`;
    if (S.soglia) g += `<path d="M${x0 - 12} ${Y(S.soglia.valore).toFixed(1)} H${x1 + 18}" fill="none" stroke="${C.ink}" stroke-width="4" stroke-dasharray="12 11" opacity=".5"/>`;
    if (u > 0) {
      g += `<path d="${d} L${ex2.toFixed(1)} ${y0 + 12} L${X(0).toFixed(1)} ${y0 + 12} Z" fill="${col}" opacity=".5"/>`;
      g += `<path d="${d}" fill="none" stroke="${C.ink}" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>`;
      V.forEach((v, i) => { if (i < m - 1e-6 || i === 0) g += `<circle cx="${X(i).toFixed(1)}" cy="${Y(v).toFixed(1)}" r="9" fill="#fff" ${ST(5)}/>`; });
      g += `<circle cx="${ex2.toFixed(1)}" cy="${ey.toFixed(1)}" r="${u >= 1 ? 14 : 11}" fill="${col}" ${ST(5)}/>`;
    }
    h += svgL(g);
    if (S.soglia) h += `<div style="position:absolute;left:${x1 - 90}px;top:${(Y(S.soglia.valore) - 32).toFixed(1)}px;width:110px;text-align:right;font:700 22px/1 ${MONO};color:${C.mut};opacity:${E.out(seg(t, A, A + .3)).toFixed(2)}">${esc(S.soglia.testo)}</div>`;
    gi.forEach((g2, i) => { if (i <= m + .3) h += `<div style="position:absolute;left:${(X(i) - 40).toFixed(1)}px;top:${y0 + 24}px;width:80px;text-align:center;font:700 22px/1 ${MONO};color:${C.ink}">${esc(g2)}</div>`; });
    const kv = pop(t, N, .34, 1.7);
    if (kv > 0) {
      const tri = up ? 'M0 24 L15 0 L30 24 Z' : 'M0 0 L30 0 L15 24 Z';
      h += `<div style="position:absolute;left:640px;top:190px;transform:translate(-50%,-50%) rotate(-3deg) scale(${(kv * (1 + .06 * E.bump(seg(t, N + .3, N + .7)))).toFixed(3)});display:flex;align-items:center;gap:10px;white-space:nowrap;` +
        `font:800 56px/1 ${DISP};letter-spacing:-.03em;color:${C.ink};background:${col};border:7px solid ${C.ink};border-radius:20px;box-shadow:0 8px 0 ${C.ink};padding:12px 18px">` +
        `<svg width="30" height="24" viewBox="0 0 30 24" style="overflow:visible"><path d="${tri}" fill="${C.ink}"/></svg>${esc((up ? '+' : '') + cifre(S.variazione || 0, 2) + '%')}</div>`;
    }
    (S.altri || []).slice(0, 2).forEach((a, i) => {
      const k = pop(t, tmp.altro(S, a, i), .3, 1.6); if (k <= 0) return;
      h += `<div style="position:absolute;left:640px;top:${290 + 56 * i}px;transform:translate(-50%,-50%) scale(${k.toFixed(3)});white-space:nowrap;font:700 26px/1 ${MONO};color:${C.ink};background:${tinta(a.colore)};border:4px solid ${C.ink};border-radius:11px;padding:8px 12px">${esc(a.testo)}</div>`;
    });
    return h;
  }

  // lancetta: un quadrante da min a max con zone colorate [{al, colore}]; la lancetta parte da parte e va a valore su muovi {a};
  // testo (quello che si legge sotto, per esempio '4-4,25%', oppure {testo, a} per farlo arrivare su una parola), nota (in alto a destra, per esempio 'prima 3,75-4%'), estremi ['3%', '5%']
  function scLancetta(t, S) {
    let h = tab(S.etichetta || 'IL LIVELLO', t, S.t0 + .02);
    const lo = S.min || 0, hi = S.max == null ? 10 : S.max, cx = 292, cy = 306, r = 184, bw = 48;
    const ang = (v) => Math.PI * (1 - clamp((v - lo) / (hi - lo), 0, 1)), Pt = (a, rr) => [cx + rr * Math.cos(a), cy - rr * Math.sin(a)];
    const arc = (a0, a1, rr) => { const p0 = Pt(a0, rr), p1 = Pt(a1, rr); return `M${p0[0].toFixed(1)} ${p0[1].toFixed(1)} A${rr} ${rr} 0 0 1 ${p1[0].toFixed(1)} ${p1[1].toFixed(1)}`; };
    const Z = S.zone || [{ al: lo + (hi - lo) / 3, colore: 'lillaL' }, { al: lo + (hi - lo) * 2 / 3, colore: 'lilla' }, { al: hi, colore: 'lillaD' }];
    const k0 = E.outBack(seg(t, S.t0 + .05, S.t0 + .45), 1.2), M = tmp.lancetta(S);
    let g = `<g transform="translate(${cx} ${cy}) scale(${k0.toFixed(3)}) translate(${-cx} ${-cy})">`;
    g += `<path d="${arc(Math.PI, 0, r)}" fill="none" stroke="${C.ink}" stroke-width="${bw + 14}" transform="translate(0 8)"/>`;
    let prev = lo; Z.forEach((z) => { g += `<path d="${arc(ang(prev), ang(z.al), r)}" fill="none" stroke="${tinta(z.colore)}" stroke-width="${bw}"/>`; prev = z.al; });
    g += `<path d="${arc(Math.PI, 0, r + bw / 2)}" fill="none" ${ST(7)}/><path d="${arc(Math.PI, 0, r - bw / 2)}" fill="none" ${ST(7)}/>`;
    [Math.PI, 0].forEach((a) => { const p0 = Pt(a, r - bw / 2), p1 = Pt(a, r + bw / 2); g += `<path d="M${p0[0].toFixed(1)} ${p0[1].toFixed(1)} L${p1[0].toFixed(1)} ${p1[1].toFixed(1)}" ${ST(7)}/>`; });
    for (let i = 1; i < 8; i++) { const a = Math.PI * (1 - i / 8), p0 = Pt(a, r - bw / 2 - 6), p1 = Pt(a, r - bw / 2 - (i % 2 ? 16 : 26)); g += `<path d="M${p0[0].toFixed(1)} ${p0[1].toFixed(1)} L${p1[0].toFixed(1)} ${p1[1].toFixed(1)}" ${ST(5)} opacity=".55"/>`; }
    const um = E.outBack(seg(t, M, M + .9), 1.6), a0 = ang(S.parte == null ? lo : S.parte);
    const a1 = lerp(a0, ang(S.valore), um), nl = r - bw / 2 - 26;
    const ago = (a, ombra) => { const tip = Pt(a, nl), bl = Pt(a + Math.PI / 2, 12), br = Pt(a - Math.PI / 2, 12);
      return `<path d="M${bl[0].toFixed(1)} ${bl[1].toFixed(1)} L${tip[0].toFixed(1)} ${tip[1].toFixed(1)} L${br[0].toFixed(1)} ${br[1].toFixed(1)} Z" fill="${ombra ? 'none' : C.ink}" stroke="${C.ink}" stroke-width="${ombra ? 4 : 2}" ${ombra ? 'stroke-dasharray="8 7"' : ''} stroke-linejoin="round" opacity="${ombra ? .45 : 1}"/>`; };
    if (um > 0) g += ago(a0, true);   // dove era prima: resta una lancetta tratteggiata
    g += ago(a1) + `<circle cx="${cx}" cy="${cy}" r="22" fill="${C.giallo}" ${ST(7)}/></g>`;
    h += svgL(g);
    const E2 = S.estremi || [cifre(lo, 0), cifre(hi, 0)];
    [[cx - r, E2[0]], [cx + r, E2[1]]].forEach(([x, s]) => { h += `<div style="position:absolute;left:${x - 60}px;top:${cy + 26}px;width:120px;text-align:center;font:700 24px/1 ${MONO};color:${C.mut};opacity:${k0 > 0 ? 1 : 0}">${esc(s)}</div>`; });
    const kt = pop(t, tmp.scritta(S), .32, 1.8), TT = S.testo && (typeof S.testo === 'string' ? S.testo : S.testo.testo);
    if (kt > 0 && TT) h += chip(652, 200, esc(TT), { fs: TT.length > 8 ? 46 : 54, disp: true, bg: C.giallo, k: kt, sh: 7, bd: 7, rot: -3 });
    if (S.nota) h += `<div style="position:absolute;left:512px;top:282px;width:280px;text-align:center;white-space:nowrap;font:700 25px/1 ${MONO};color:${C.mut};opacity:${E.out(seg(t, M + .3, M + .7)).toFixed(2)}">${esc(S.nota)}</div>`;
    return h;
  }

  // tempo: tappe [{data, testo, colore, a}] (fino a 3) su una linea che si allunga: la data sopra, il fatto sotto
  function scTempo(t, S) {
    let h = tab(S.etichetta || 'LA SETTIMANA', t, S.t0 + .02);
    const P = (S.tappe || []).slice(0, 3), n = P.length, y = 172, xa = 40, xb = 780;
    const X = (i) => n === 1 ? (xa + xb) / 2 : 150 + 520 * i / (n - 1);
    let reach = xa;
    P.forEach((p, i) => { const ti = tmp.tappa(S, p, i); reach = Math.max(reach, lerp(i ? X(i - 1) : xa, X(i), E.inOut(seg(t, ti - .3, ti)))); });
    if (n) { const tl = tmp.tappa(S, P[n - 1], n - 1); if (t > tl) reach = lerp(X(n - 1), xb, E.inOut(seg(t, tl, tl + .5))); }
    let g = `<path d="M${xa} ${y} H${xb}" fill="none" stroke="${C.grigio}" stroke-width="8" stroke-dasharray="4 14" stroke-linecap="round"/>`;
    if (reach > xa + 1) g += `<path d="M${xa} ${y} H${reach.toFixed(1)}" fill="none" ${ST(10)}/>`;
    P.forEach((p, i) => { const k = pop(t, tmp.tappa(S, p, i), .3, 1.9); if (k > 0) g += `<circle cx="${X(i).toFixed(1)}" cy="${y}" r="${(21 * k).toFixed(2)}" fill="${tinta(p.colore, C.giallo)}" ${ST(6)}/>`; });
    h += svgL(g);
    P.forEach((p, i) => {
      const ti = tmp.tappa(S, p, i), k = pop(t, ti + .05, .3, 1.6), kt = E.out(seg(t, ti + .12, ti + .4)); if (k <= 0) return;
      h += `<div style="position:absolute;left:${X(i).toFixed(1)}px;top:${y - 58}px;transform:translate(-50%,-50%) scale(${k.toFixed(3)});white-space:nowrap;font:700 26px/1 ${MONO};color:${C.giallo};background:${C.ink};border-radius:10px;padding:9px 13px">${esc(p.data)}</div>`;
      h += `<div style="position:absolute;left:${(X(i) - 118).toFixed(1)}px;top:${y + 40}px;width:236px;transform:translateY(${px(20 * (1 - kt))});opacity:${kt.toFixed(2)};text-align:center;text-wrap:balance;` +
        `font:800 30px/1.1 ${DISP};letter-spacing:-.015em;color:${C.ink}">${esc(p.testo)}</div>`;
    });
    return h;
  }

  // ultimora: una fascia a strisce attraversa lo schermo, poi resta in alto la scritta (testo, di solito ULTIM'ORA) con la spia che lampeggia;
  // le righe (2) del fatto arrivano su notizia {a}; una riga scritta come {testo, a} arriva sulla sua parola
  function scUltimora(t, S) {
    const x = t - S.t0, lab = S.testo || tx('ultimora'), sw = E.inOut(seg(x, 0, .55)), kb = E.outBack(seg(x, .32, .62), 1.3);
    let h = '';
    if (sw > 0 && sw < 1) h += `<div style="position:absolute;left:${px(-MW * 1.3 + 2.6 * MW * sw)};top:-40px;width:${MW}px;height:${MH + 80}px;transform:skewX(-14deg);` +
      `background:repeating-linear-gradient(-45deg,${C.giallo} 0 34px,${C.ink} 34px 68px)"></div>`;
    if (kb > 0) {
      const spia = x < 2.6 ? (Math.floor(x * 4) % 2 ? .25 : 1) : 1;
      h += `<div style="position:absolute;left:0;top:0;width:${MW}px;height:96px;transform:translateY(${px(-104 * (1 - kb))});background:repeating-linear-gradient(-45deg,${C.giallo} 0 26px,${C.ink} 26px 52px);border-bottom:7px solid ${C.ink}">` +
        `<div style="position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);display:flex;align-items:center;gap:16px;white-space:nowrap;font:800 40px/1 ${MONO};letter-spacing:.08em;color:${C.giallo};background:${C.ink};border-radius:14px;padding:12px 22px">` +
        `<span style="width:22px;height:22px;border-radius:50%;background:#FF4D4D;opacity:${spia}"></span>${esc(lab)}</div></div>`;
    }
    const R = (S.righe || []).map((r) => typeof r === 'string' ? { testo: r } : r), nn = Math.max(1, ...R.map((r) => r.testo.length)), fs = Math.round(Math.min(112, 720 / (.55 * nn)));
    h += `<div style="position:absolute;left:44px;top:${Math.round(126 + (112 - fs) * .6)}px;font:800 ${fs}px/1.02 ${DISP};letter-spacing:-.035em;color:${C.ink};white-space:nowrap">` +
      R.map((r, i) => { const k = pop(t, tmp.riga(S, r, i), .3, 1.2);
        return `<div style="transform:translateY(${px(40 * (1 - k))});opacity:${k > 0 ? 1 : 0}">${i === R.length - 1 ? `<span style="background:linear-gradient(transparent 56%,${C.giallo} 56%);padding:0 12px;margin-left:-12px">${esc(r.testo)}</span>` : esc(r.testo)}</div>`; }).join('') + `</div>`;
    return h;
  }

  // ---------- il logo del TG (scelto il 12 dicembre 2026, proposta «Linea»): una linea di Borsa verde attraversa il nome ed esce in alto con la freccia ----------
  // logoTG(x, sc, cx, cy, rot): x = secondi dall'inizio dell'animazione (grande = fermo e completo), sc = scala (1 = largo 1000 px), centro in (cx, cy)
  const anello = (r, n) => Array.from({ length: n || 28 }, (_, i) => `${(r * Math.cos(TAU * i / (n || 28))).toFixed(1)}px ${(r * Math.sin(TAU * i / (n || 28))).toFixed(1)}px 0 ${C.ink}`).join(',');
  const LOGO_LINEA = 'M20 250 L160 200 L260 230 L420 130 L520 170 L700 70 L800 100 L930 20';
  function logoTG(x, sc, cx, cy, rot, scuro) {   // scuro: su fondo scuro l'etichetta TG diventa gialla
    const nome = T.V.rubrica, m = nome.match(/^(TG)\s+(.+)$/i), tag = m ? m[1] : '', resto = m ? m[2] : nome;
    const kl = E.inOut(seg(x, .1, .9)), kf = pop(x, .82, .3, 2), kt = pop(x, .05, .3, 1.9);
    const fs = Math.min(210, Math.floor(1150 / Math.max(5, [...resto].length)));
    let g = `<path d="${LOGO_LINEA}" pathLength="1" stroke-dasharray="1 1" stroke-dashoffset="${(1 - kl).toFixed(4)}" fill="none" stroke="${C.ink}" stroke-width="40" stroke-linejoin="round" stroke-linecap="round"/>` +
      `<path d="${LOGO_LINEA}" pathLength="1" stroke-dasharray="1 1" stroke-dashoffset="${(1 - kl).toFixed(4)}" fill="none" stroke="#2FBF71" stroke-width="24" stroke-linejoin="round" stroke-linecap="round"/>`;
    if (kf > 0) g += `<g transform="translate(930 20) scale(${kf.toFixed(3)}) translate(-930 -20)"><path d="M880 0 L975 -10 L945 80 Z" fill="#2FBF71" stroke="${C.ink}" stroke-width="9" stroke-linejoin="round"/></g>`;
    const lettere = [...resto].map((c, i) => { const k = pop(x, .2 + .07 * i, .32, 2);
      return `<span style="display:inline-block;transform:translateY(${px(60 * (1 - k))}) scale(${Math.max(0, k).toFixed(3)});transform-origin:50% 90%">${c === ' ' ? '&nbsp;' : esc(c)}</span>`; }).join('');
    return `<div style="position:absolute;left:${px(cx)};top:${px(cy)};width:1000px;height:300px;transform:translate(-50%,-50%) rotate(${rot || 0}deg) scale(${sc});pointer-events:none">` +
      `<svg style="position:absolute;left:0;top:0;overflow:visible" width="1000" height="300" viewBox="0 0 1000 300">${g}</svg>` +
      `<div style="position:absolute;left:50%;top:138px;transform:translate(-50%,-50%);display:flex;align-items:baseline;gap:26px;white-space:nowrap">` +
      (tag ? `<span style="display:inline-block;transform:translateY(-20px) scale(${kt.toFixed(3)});font:800 92px/1 ${MONO};color:${scuro ? C.ink : '#fff'};background:${scuro ? C.giallo : C.ink};${scuro ? `border:6px solid ${C.ink};` : ''}padding:10px 18px;border-radius:14px">${esc(tag.toUpperCase())}</span>` : '') +
      `<span style="font:800 ${fs}px/.9 ${DISP};letter-spacing:-.05em;color:#fff;text-shadow:${anello(9)}">${lettere}</span></div></div>`;
  }
  // sigla: il nome della rubrica (o testo) entra lettera per lettera, poi la data (sotto, se manca la data dell'episodio) e qualche stellina.
  // Di solito è la prima schermata, che parte da zero
  function scSigla(t, S) {
    const V = T.V, x = t - S.t0, fine = 1.15;
    let h = logoTG(x, .78, 410, 168, -2);
    const kd = pop(t, S.t0 + fine + .5, .3, 1.8);
    if (kd > 0) h += chip(410, 330, esc((S.sotto || V.data || '').toUpperCase()), { fs: 34, bg: C.ink, fg: C.giallo, bd: 0, k: kd, r: 12 });
    h += svgL([[92, 84, 1], [730, 250, .8], [112, 300, .7]].map(([sx, sy, s], i) => {
      const k = E.bump(seg(x, fine + .45 + .1 * i, fine + 1.3 + .1 * i)); if (k <= 0) return '';
      return `<g transform="translate(${sx} ${sy}) scale(${(s * k).toFixed(3)}) rotate(${(40 * k).toFixed(1)})"><path d="M0 -30 L8 -8 L30 0 L8 8 L0 30 L-8 8 L-30 0 L-8 -8 Z" fill="${C.giallo}" ${ST(5)}/></g>`; }).join(''));
    return h;
  }

  // i suoni dei grafici: stessi tempi del disegno
  function eventiGrafici(s, ev) {
    const P = (t, tipo) => { if (t != null) ev.push({ t, tipo }); };
    switch (s.tipo) {
      case 'contatore': { const { A, D } = tmp.contatore(s); P(A, 'sale'); P(A + D, 'numero'); T.shakes.push(A + D); (s.chips || []).forEach((c) => P(c._t, 'cartellino')); break; }
      case 'barre': (s.barre || []).slice(0, 4).forEach((b, i) => { P(tmp.barra(s, b, i), 'sale'); if (b.testo && b.testo._t != null) P(b.testo._t, 'cartellino'); }); break;
      case 'ciambella': (s.fette || []).slice(0, 4).forEach((f, i) => P(tmp.fetta(s, f, i), 'passo')); if (s.centro) P(tmp.centro(s), 'numero'); break;
      case 'borsa': { const { A, N } = tmp.borsa(s); P(A, (s.variazione || 0) >= 0 ? 'sale' : 'scende'); P(N, 'numero'); T.shakes.push(N); (s.altri || []).slice(0, 2).forEach((a, i) => P(tmp.altro(s, a, i), 'cartellino')); break; }
      case 'lancetta': { const M = tmp.lancetta(s); P(M, s.valore >= (s.parte == null ? s.min || 0 : s.parte) ? 'sale' : 'scende'); if (s.testo) P(tmp.scritta(s), 'numero'); break; }
      case 'tempo': (s.tappe || []).slice(0, 3).forEach((p, i) => P(tmp.tappa(s, p, i), 'passo')); break;
      case 'ultimora': P(s.t0 + .34, 'timbro'); (s.righe || []).forEach((r, i) => P(tmp.riga(s, r, i), 'cartellino')); break;
      case 'sigla': P(s.t0 + .2, 'pioggia'); P(s.t0 + .82, 'timbro'); break;   // le lettere, poi la freccia del logo
    }
  }

  const SCREENS = { titolo: scTitolo, numero: scNumero, catena: scCatena, scelta: scScelta, confronto: scConfronto, grafico: scGrafico, saluto: scSaluto,
    capitolo: scCapitolo, griglia: scGriglia, formula: scFormula, mappa: scMappa, bolle: scBolle,
    scheda: scScheda, giocatori: scGiocatori, possesso: scPossesso, documento: scDocumento, tabellone: scTabellone, linea: scLinea,
    contatore: scContatore, barre: scBarre, ciambella: scCiambella, borsa: scBorsa, lancetta: scLancetta, tempo: scTempo, ultimora: scUltimora, sigla: scSigla };

  // ---------- lo studio ----------
  const layer = (inner, dx) => `<div style="position:absolute;left:0;top:0;width:${MW}px;height:${MH}px;transform:translateX(${px(dx)})">${inner}</div>`;
  function schermo(t) {
    const sl = T.slides; let i = 0; while (i < sl.length - 1 && t >= sl[i + 1].t0) i++;
    const D = .36, x = t - sl[i].t0;
    if (i > 0 && x < D) return layer(sl[i - 1].fn(t, sl[i - 1]), -MW * E.inOut(seg(x, 0, D))) + layer(sl[i].fn(t, sl[i]), MW * (1 - E.outBack(seg(x, 0, D), .8)));
    return layer(sl[i].fn(t, sl[i]), 0);
  }
  // ---------- lo studio: la sala della Borsa (scelta il 12 dicembre 2026) ----------
  // Parete a led verde petrolio con le candele di un grafico (disegno fisso, non sono dati) e, ai lati di Rally, fino a 4 tabelloni
  // (abbastanza dentro da restare visibili anche quando la camera stringe su Rally)
  // con le quotazioni della puntata: VIDEO.quotazioni = [{nome, valore, su}] (valore scritto come va mostrato, per esempio '−1,11%'). Solo dati verificati.
  const SALA = { muro: '#0F3D45', fondo: '#0B2E34', pannello: '#0A2B31' };
  const caso = (i) => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
  function salaBorsa(V) {
    let h = `<div style="position:absolute;left:-400px;top:-400px;width:1880px;height:2720px;background:${SALA.muro}"></div>`;
    h += `<div style="position:absolute;left:0;top:0;width:1080px;height:1100px;background-image:radial-gradient(rgba(126,224,181,.16) 2.2px,transparent 2.6px);background-size:16px 16px"></div>`;
    let c = '', x = 20, p = 560;
    for (let i = 0; i < 26; i++) { const o = p, cl = p + (caso(i) - .47) * 90, hi = Math.min(o, cl) - 20 - caso(i + 3) * 40, lo = Math.max(o, cl) + 20 + caso(i + 5) * 40, su = cl < o, col = su ? C.menta : C.rosa;
      c += `<path d="M${x + 14} ${hi.toFixed(1)} V${lo.toFixed(1)}" stroke="${col}" stroke-width="5" opacity=".55"/><rect x="${x}" y="${Math.min(o, cl).toFixed(1)}" width="28" height="${Math.max(8, Math.abs(cl - o)).toFixed(1)}" rx="4" fill="${col}" opacity=".55"/>`;
      x += 41; p = cl; }
    h += `<svg style="position:absolute;left:0;top:0" width="1080" height="1100">${c}</svg>`;
    (V.quotazioni || []).slice(0, 4).forEach((q, i) => {
      h += `<div style="position:absolute;${i % 2 ? 'right' : 'left'}:${i % 2 ? 92 : 74}px;top:${700 + (i >> 1) * 108}px;width:196px;padding:9px 12px;background:${SALA.pannello};border:5px solid ${C.ink};border-radius:14px;font:700 26px/1.25 ${MONO};color:#E8FFF5;white-space:nowrap">` +
        `${esc(q.nome)}<br><span style="color:${q.su ? C.menta : C.rosa}">${q.su ? '▲' : '▼'} ${esc(q.valore)}</span></div>`;
    });
    return h;
  }
  function mondo(t, uid) {
    let h = '';
    h += salaBorsa(T.V);
    // schermo appeso: cinghie, ombra, cornice
    let shake = 0; T.shakes.forEach((ts) => { const sx = t - ts; if (sx >= 0 && sx < .6) shake += 1.3 * ex(-sx * 9) * S(TAU * 3 * sx); });   // lo schermo trema quando atterra un numero
    h += `<div style="position:absolute;left:${MX + 150}px;top:-60px;width:22px;height:${MY + 70}px;background:${C.ink}"></div><div style="position:absolute;left:${MX + MW - 172}px;top:-60px;width:22px;height:${MY + 70}px;background:${C.ink}"></div>`;
    h += `<div style="position:absolute;left:${MX}px;top:${MY}px;width:${MW}px;height:${MH}px;transform:rotate(${shake.toFixed(3)}deg)">` +
      `<div style="position:absolute;left:-9px;top:5px;width:${MW + 18}px;height:${MH + 18}px;border-radius:46px;background:${C.ink}"></div>` +
      `<div style="position:absolute;left:-9px;top:-9px;width:${MW}px;height:${MH}px;border:9px solid ${C.ink};border-radius:46px;background:#fff;overflow:hidden">` +
      `<div style="position:absolute;left:0;top:0;width:${MW}px;height:${MH}px">${schermo(t)}</div></div></div>`;
    // Rally
    h += `<div style="position:absolute;left:${CX - RW / 2}px;top:${RY}px;width:${RW}px">${rallySVG(t, uid)}</div>`;
    // bancone e microfono
    h += `<div style="position:absolute;left:-400px;top:${DY + 26}px;width:1880px;height:1200px;background:${SALA.fondo}"></div>`;
    h += `<div style="position:absolute;left:-400px;top:${DY}px;width:1880px;height:26px;background:${C.menta};border-top:8px solid ${C.ink};border-bottom:8px solid ${C.ink}"></div>`;
    h += logoTG(t, .98, 540, 1610, -3, true);   // il logo del TG: la linea si disegna nel primo secondo, poi resta ferma
    h += `<svg style="position:absolute;left:776px;top:${DY - 190}px;overflow:visible" width="120" height="200" viewBox="0 0 120 200">` +
      `<path d="M60 196 V120" ${ST(9)} fill="none"/><ellipse cx="60" cy="194" rx="38" ry="10" fill="${C.ink}"/>` +
      `<g transform="rotate(-16 60 120)"><rect x="38" y="36" width="44" height="90" rx="22" fill="${C.mut}" ${ST(7)}/><path d="M38 70 H82 M38 92 H82" ${ST(5)} opacity=".55"/><path d="M48 50 C50 44 56 42 62 42" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round" opacity=".7"/></g></svg>`;
    return h;
  }
  function nastro(t) {
    const V = T.V, fs = 32, cw = fs * .6, chipTxt = V.rubrica + ' · ' + V.data;
    let cap = null; T.capitoli.forEach((c) => { if (t >= c.t0) cap = c; }); if (t >= T.fineCapitoli) cap = null;   // nel capitolo il nastro ne mostra il titolo
    const items = cap ? [tx('capitolo') + ' ' + cap.n + ' · ' + cap.titolo.toUpperCase()].concat(V.nastro) : V.nastro;
    const run = items.join('   •   ') + '   •   ', loopW = run.length * cw, off = -(((t - (cap ? cap.t0 : 0)) * 92) % loopW);
    const chipW = Math.round(chipTxt.length * 26 * .6 + 34);
    const jolt = T.slides.reduce((m, s, i) => i ? Math.max(m, E.bump(seg(t, s.t0, s.t0 + .28))) : m, 0);   // scatta a ogni cambio di schermata
    return `<div style="position:absolute;left:-40px;top:${NY}px;width:1160px;height:${NH}px;transform:rotate(-2deg) scale(1,${(1 + .12 * jolt).toFixed(3)});background:${C.giallo};border-top:6px solid ${C.ink};border-bottom:6px solid ${C.ink};box-shadow:0 9px 0 ${C.ink};overflow:hidden">` +
      `<div style="position:absolute;left:${104 + chipW + 28}px;right:0;top:0;bottom:0;overflow:hidden"><div style="position:absolute;left:${px(off)};top:0;height:100%;display:flex;align-items:center;white-space:pre;font:700 ${fs}px/1 ${MONO};color:${C.ink}">${esc(run + run + run + run)}</div></div>` +
      `<div style="position:absolute;left:104px;top:50%;transform:translateY(-50%);width:${chipW}px;text-align:center;white-space:nowrap;font:700 26px/1 ${MONO};color:${C.giallo};background:${C.ink};border-radius:9px;padding:10px 0">${esc(chipTxt)}</div></div>`;
  }
  function sottotitoli(t) {
    let b = null; T.sc.forEach((s) => s.blocchi.forEach((x) => { if (t >= x.t0 - .03 && t < x.t1) b = x; }));
    if (!b) return '';
    const k = .86 + .14 * E.outBack(seg(t, b.t0 - .03, b.t0 + .13), 2);
    const txt = esc(b.show).replace(/\*([^*]+)\*/g, `<span style="background:${C.giallo};border-radius:10px;padding:0 12px;margin:0 -5px">$1</span>`);
    return `<div style="position:absolute;left:${SAFE.l}px;top:${SY}px;width:${SAFE.r - SAFE.l}px;height:${SH}px;display:flex;align-items:center;justify-content:center">` +
      `<div style="transform:scale(${k.toFixed(3)});max-width:790px;text-align:center;text-wrap:balance;font:800 62px/1.16 ${DISP};letter-spacing:-.015em;color:${C.ink};background:#fff;border:6px solid ${C.ink};border-radius:26px;box-shadow:0 9px 0 ${C.ink};padding:12px 30px 16px">${txt}</div></div>`;
  }
  function cam(t) {
    const K = T.cam; let i = 0; while (i < K.length - 2 && t >= K[i + 1].t) i++;
    const a = K[i], b = K[i + 1], u = E.smooth(seg(t, a.t, b.t));
    return { k: lerp(a.k, b.k, u), fx: lerp(a.fx, b.fx, u), fy: lerp(a.fy, b.fy, u) };
  }
  function guida() {   // solo per i controlli: tratteggia la zona sicura
    return `<div style="position:absolute;left:${SAFE.l}px;top:${SAFE.t}px;width:${SAFE.r - SAFE.l}px;height:${SAFE.b - SAFE.t}px;border:4px dashed #E11D48;box-sizing:border-box;pointer-events:none"></div>` +
      `<div style="position:absolute;left:0;top:${SAFE.b}px;width:${W}px;height:${H - SAFE.b}px;background:rgba(225,29,72,.16)"></div><div style="position:absolute;left:0;top:0;width:${W}px;height:${SAFE.t}px;background:rgba(225,29,72,.16)"></div>` +
      `<div style="position:absolute;left:${SAFE.r}px;top:${SAFE.t}px;width:${W - SAFE.r}px;height:${SAFE.b - SAFE.t}px;background:rgba(225,29,72,.16)"></div>`;
  }
  function frame(t, uid, opt) {
    t = clamp(t, 0, T.total); const c = cam(t);
    const am = T.amb.find((m) => t >= m._t && t < m._f);
    if (am) {   // scena intera alzata di 300 px: il pavimento finisce sotto il nastro e i sottotitoli restano sul pavimento, non su Rally
      const o = { gancio: am.gancio === true, ...regiaVolto(t) }; if (am.mossa) o.mossa = am.mossa; if (am.costume !== undefined) o.costume = am.costume;
      return `<div style="position:relative;width:${W}px;height:${H}px;overflow:hidden;background:${C.az};font-family:${DISP};font-optical-sizing:auto;-webkit-font-smoothing:antialiased;color:${C.ink}">` +
        `<div style="position:absolute;left:0;top:-300px;width:${W}px;height:${H + 300}px">${scenaFinanza(am.n, t - am._t, o)}</div>` + nastro(t) + sottotitoli(t) + `</div>`; }
    return `<div style="position:relative;width:${W}px;height:${H}px;overflow:hidden;background:${C.az};font-family:${DISP};font-optical-sizing:auto;-webkit-font-smoothing:antialiased;color:${C.ink}">` +
      `<div style="position:absolute;left:0;top:0;width:${W}px;height:${H}px;transform-origin:0 0;transform:translate(${px(c.fx * (1 - c.k))},${px(c.fy * (1 - c.k))}) scale(${c.k.toFixed(4)})">${mondo(t, uid || 'r')}</div>` +
      nastro(t) + sottotitoli(t) + (opt && opt.guida ? guida() : '') + `</div>`;
  }
  return { init, frame, W, H, SAFE, get T() { return T; } };
})();
