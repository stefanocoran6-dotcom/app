// =====================================================================================================
// L'ARENA: i giochi delle Sfide, tutti con le domande del motore (p44_motore.js)
// =====================================================================================================
// Niente rete e niente arbitro: tutto sul telefono. Le domande nascono dal motore: sono infinite, la risposta giusta è calcolata
// e sono uguali in ogni lingua (cambia solo il testo).
//   · La sfida del giorno: 7 domande uguali per tutti (il seme è la data), un tentativo solo, risultato da condividere.
//   · Il quizzone: 20 domande, una per ogni tipo; cambia ogni lunedì (il seme è la settimana), un tentativo solo.
//   · La sfida a distanza: 7 domande da un seme a caso; il seme viaggia in un link (…#gara=…) con il risultato di chi sfida.
//   · La scalata: 27 domande sempre più difficili e un capitale (finto) che cresce a ogni risposta; un campo ogni tre, due strumenti che si pagano.
//   · Contro il tempo: 60 secondi, si risponde con un tocco, ogni errore toglie 3 secondi.
// Quello che si salva sta in s2.arena (vedi arenaGet). Tutto ciò che si legge da lì, o da un link, si controlla prima di usarlo:
// i dati salvati possono arrivare da un file ricaricato, il link lo scrive chiunque.
// ATTENZIONE per la versione inglese (dev/en/compila.mjs traduce le stringhe): i nomi interni qui sono numeri, lettere singole,
// parole con il trattino basso o espressioni regolari, mai parole italiane tra apici. Una parola tradotta per sbaglio
// cambierebbe il seme o i filtri, e un telefono inglese non vedrebbe più le stesse domande di uno italiano.
const ARENA_V = 1;   // cambia quando cambia il modo di scegliere le domande di una gara: due app con numeri diversi non danno la stessa gara dallo stesso seme
const GIORNO_N = 7, QUIZ_N = 20, LINK_N = 7, TEMPO_S = 60, TEMPO_MULTA = 3, GARA_MS_MAX = 6e5, LINK_TIENI = 24;
const GIORNO_LIV = [1, 1, 2, 2, 2, 3, 3];   // i livelli delle sette domande, dalla più facile alla più difficile
// la scalata: capitale di partenza (soldi finti), quanto cresce a ogni risposta giusta nei tre blocchi da nove domande, ogni quante risposte c'è un campo, quanto costa la copertura
const SCALATA_C0 = 1000, SCALATA_RESA = [0.1, 0.2, 0.3], SCALATA_BLOCCO = 9, SCALATA_CAMPO = 3, SCALATA_N = SCALATA_RESA.length * SCALATA_BLOCCO, SCALATA_PREMIO = 0.1;
const V_REGOLE = 0, V_GIOCO = 1, V_FINE = 2;
const E_VETTA = 1, E_FERMO = 2, E_CADUTA = 3;

// ---- quello che resta salvato: sempre riletto e rimesso in forma ----
const aNum = (x, lo, hi) => (typeof x === 'number' && isFinite(x) ? clamp(Math.round(x), lo, hi) : lo);
const aObj = x => (x && typeof x === 'object' && !Array.isArray(x) ? x : {});
const RE_AGIORNO = /^\d{4}-\d{2}-\d{2}$/, RE_ALINK = /^[mcf][0-9a-z]{1,7}$/;
// una gara con un tentativo solo: chiave (giorno o lunedì della settimana), risposte date (1 giusta, 0 sbagliata), millisecondi usati
const aGara = (v, n) => { const o = aObj(v); return { k: typeof o.k === 'string' && RE_AGIORNO.test(o.k) ? o.k : '', r: Array.isArray(o.r) ? o.r.slice(0, n).map(x => (x ? 1 : 0)) : [], ms: aNum(o.ms, 0, 864e5) }; };
// record e conteggi, ognuno con il suo tetto: g, w = risultato migliore di giorno e quizzone; ca = capitale portato a casa nella scalata, caq = risposte giuste, cav = volte in vetta;
// tm = contro il tempo; lv, lp, lx = sfide a distanza vinte, perse, pari. Quelli con la n in fondo contano le partite.
// la scalata: quanto rende la risposta giusta alla domanda i (da 0) e il capitale di chi arriva alla domanda n senza strumenti, cioè il massimo possibile lì (gli strumenti costano e basta)
const scalataResa = i => SCALATA_RESA[Math.min(SCALATA_RESA.length - 1, Math.floor(i / SCALATA_BLOCCO))];
const scalataPieno = n => { let c = SCALATA_C0; for (let k = 0; k < n; k++) c = Math.round(c * (1 + scalataResa(k))); return c; };
const AREC = { g: GIORNO_N, gn: 1e6, w: QUIZ_N, wn: 1e6, ca: scalataPieno(SCALATA_N), caq: SCALATA_N, can: 1e6, cav: 1e6, tm: 999, tmn: 1e6, lv: 1e6, lp: 1e6, lx: 1e6 };
// la scalata lasciata a metà: a che domanda si è (da 0), capitale, capitale al sicuro, strumenti già usati nel blocco (uk copertura, ud diversifica), copertura accesa (cp),
// capitale all'inizio dell'ultimo blocco (m), e la domanda che si aveva davanti (tipo e seme: alla riapertura è la stessa, non una più comoda)
function aSal(v) {
  const o = aObj(v); if (typeof o.t !== 'string' || typeof o.i !== 'number' || !GEN.tipi.some(x => x.id === o.t)) return null;
  const i = aNum(o.i, 0, SCALATA_N - 1), cap = Math.min(aNum(o.cap, 0, 1e9), scalataPieno(i));
  return { i, cap, sic: Math.min(aNum(o.sic, 0, 1e9), cap), uk: o.uk || o.cp ? 1 : 0, ud: o.ud ? 1 : 0, cp: o.cp ? 1 : 0, m: Math.min(aNum(o.m, 0, 1e9), cap), t: o.t, s: aNum(o.s, 0, 4294967295) };
}
function arenaGet() {
  const a = aObj(s2get().arena), f = aObj(a.fila), c = aObj(a.rec), l = aObj(a.ln), rec = {}, ln = {};
  for (const k in AREC) rec[k] = aNum(c[k], 0, AREC[k]);
  Object.keys(l).filter(id => RE_ALINK.test(id)).slice(-LINK_TIENI).forEach(id => { const x = aObj(l[id]); ln[id] = { ok: aNum(x.ok, 0, LINK_N), ms: aNum(x.ms, 0, 864e5), t: aNum(x.t, 0, 4e12), v: x.v ? 1 : 0, m: x.m ? 1 : 0 }; });   // v: confronto già contato · m: sfida lanciata da me
  return { g: aGara(a.g, GIORNO_N), w: aGara(a.w, QUIZ_N), fila: { n: aNum(f.n, 0, 1e5), d: typeof f.d === 'string' && RE_AGIORNO.test(f.d) ? f.d : '', best: aNum(f.best, 0, 1e5) }, rec, ln, sal: aSal(a.sal) };
}
const arenaSet = f => s2set(() => { const a = arenaGet(); return { arena: Object.assign({}, a, f(a)) }; });
const ieriDi = k => { const d = new Date(k + 'T12:00:00'); d.setDate(d.getDate() - 1); return dayKey(d); };
const giornoStato = () => { const k = dayKey(), g = arenaGet().g; return g.k === k ? g : { k, r: [], ms: 0 }; };
const quizStato = () => { const k = weekKey(), w = arenaGet().w; return w.k === k ? w : { k, r: [], ms: 0 }; };
// giorni di fila con la sfida del giorno fatta: vale se l'ultima è di oggi o di ieri
function filaGiorni() { const f = arenaGet().fila, oggi = dayKey(); return f.d === oggi || f.d === ieriDi(oggi) ? f.n : 0; }
// ogni risposta a una domanda del motore conta come studio del giorno (i giorni di fila dell'app), come le domande delle lezioni
const giocata = ok => { try { K.flActLog('qn'); if (ok) K.flActLog('qok'); } catch (e) { /* niente */ } };

// ---- le domande di una gara: dallo stesso seme escono le stesse domande su ogni telefono, ognuno nella sua lingua ----
const semeDa = t => { let h = 2166136261; for (let i = 0; i < t.length; i++) { h ^= t.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; };
const garaTesto = N => Object.assign(GEN.testo(N, LANG, CUR), { tipo: N.t, seme: N.s });
const eConto = t => !!GEN.STAMPI[t.id];   // un conto (stampo di calcolo) oppure un fatto
// livelli: i livelli da pescare, in ordine. cosa: 'm' tutto · 'c' solo conti · 'f' solo fatti. Mai gli stampi dei laboratori: chiedono cose di un capitolo preciso.
function garaDomande(seme, livelli, cosa) {
  const R = GEN.caso(seme >>> 0), viste = new Set(), usati = new Set(), out = [];
  const tutti = GEN.tipi.filter(t => !t.lab && (cosa === 'c' ? eConto(t) : cosa === 'f' ? !eConto(t) : true));
  livelli.forEach(liv => {
    for (let giri = 0; giri < 60; giri++) {
      let rosa = tutti.filter(t => t.liv === liv && !usati.has(t.id)); if (!rosa.length) rosa = tutti.filter(t => t.liv === liv); if (!rosa.length) rosa = tutti;
      const tipo = rosa[Math.floor(R() * rosa.length)], N = GEN.crea(tipo.id, Math.floor(R() * 4294967296));
      if (!N || viste.has(GEN.impronta(N))) continue;
      viste.add(GEN.impronta(N)); usati.add(tipo.id); out.push(N); return;
    }
  });
  return out;
}
const giornoDomande = k => garaDomande(semeDa(ARENA_V + '|1|' + k), GIORNO_LIV, 'm');
// il quizzone: una domanda per ogni tipo (venti, se i tipi sono di più si pescano), dalle facili alle difficili
function quizDomande(k) {
  const R = GEN.caso(semeDa(ARENA_V + '|2|' + k)), viste = new Set(), out = [];
  const tipi = GEN.tipi.filter(t => !t.lab).map(t => ({ t, c: R() })).sort((a, b) => a.c - b.c).slice(0, QUIZ_N).sort((a, b) => a.t.liv - b.t.liv || a.c - b.c);
  tipi.forEach(x => { for (let giri = 0; giri < 60; giri++) { const N = GEN.crea(x.t.id, Math.floor(R() * 4294967296)); if (!N || viste.has(GEN.impronta(N))) continue; viste.add(GEN.impronta(N)); out.push(N); return; } });
  return out;
}
const linkDomande = (cosa, seme) => garaDomande((seme ^ 0x5bd1e995 ^ ARENA_V) >>> 0, GIORNO_LIV.slice(0, LINK_N), cosa);

// ---- la sfida a distanza viaggia in un link: …/#gara=1m<seme in base 36>.<giuste>.<secondi>.<nome> ----
// 1 = versione del formato; m, c, f = che domande. Il link lo può scrivere chiunque: passa solo quello che ha esattamente questa forma,
// i numeri devono stare nei loro limiti e del nome restano lettere, cifre e spazi (16 al massimo). Il nome si mostra sempre come testo semplice.
const GARA_INV = 'finlearn_gara_invito';
const RE_GARA = /^#gara=1([mcf])([0-9a-z]{1,7})\.(\d{1,2})\.(\d{1,5})\.([^#?&\/\\\s]{0,144})$/;
const nomePulito = t => String(t || '').normalize('NFC').replace(/[^\p{L}\p{N} '’-]/gu, '').replace(/\s+/g, ' ').trim().slice(0, 16).trim();
function garaLeggi(hash) {
  const m = RE_GARA.exec(String(hash || '')); if (!m) return null;
  const seme = parseInt(m[2], 36), ok = +m[3], secs = +m[4]; if (!(seme >= 0 && seme <= 4294967295) || ok > LINK_N || secs > 86400) return null;
  let nome = ''; try { nome = decodeURIComponent(m[5]); } catch (e) { nome = ''; }
  return { mix: m[1], seme, ok, secs, nome: nomePulito(nome) };
}
const garaId = (mix, seme) => mix + (seme >>> 0).toString(36);
// l'indirizzo dell'app da mandare agli amici: dal vecchio indirizzo su GitHub, che si spegne, si manda quello nuovo; dall'app per iPhone, il sito
const casaApp = () => (FL_NATIVA ? FL_WEB + '/' : VECCHIA_CASA ? NUOVA_CASA : location.origin + location.pathname);
const garaLink = (mix, seme, ok, secs, nome) => casaApp() + '#gara=1' + garaId(mix, seme) + '.' + ok + '.' + secs + '.' + encodeURIComponent(nomePulito(nome));
// il link apre l'app: l'invito si mette da parte (si rilegge e si ricontrolla quando serve) e si toglie subito dall'indirizzo
try { if (garaLeggi(location.hash)) { sessionStorage.setItem(GARA_INV, location.hash); history.replaceState(null, '', location.pathname + location.search); } } catch (e) { /* niente */ }
function garaInvito() { try { const h = sessionStorage.getItem(GARA_INV); sessionStorage.removeItem(GARA_INV); return h ? garaLeggi(h) : null; } catch (e) { return null; } }
// chi ha vinto tra due risultati: prima le risposte giuste, a parità il tempo. 1 vince il primo, −1 il secondo, 0 pari
const garaEsito = (ok1, s1, ok2, s2b) => (ok1 !== ok2 ? (ok1 > ok2 ? 1 : -1) : s1 !== s2b ? (s1 < s2b ? 1 : -1) : 0);

// ---- condividere: il foglio del telefono se c'è, altrimenti si copia il testo ----
async function condividi(nav, title, text, url) {
  if (navigator.share) { try { await navigator.share(url ? { title, text, url } : { title, text }); return; } catch (e) { if (e && e.name === 'AbortError') return; } }
  try { await navigator.clipboard.writeText(url ? text + '\n' + url : text); nav.toast('Copiato: incollalo dove vuoi'); } catch (e) { nav.toast('Su questo telefono non riesco a copiare'); }
}
const dataBreve = k => new Date(k + 'T12:00:00').toLocaleDateString(LOC, { day: 'numeric', month: 'long' });
const quadriTesto = r => r.map(x => (x ? '🟩' : '🟥')).join('');
function giornoCondividi(nav) {
  const g = giornoStato(), ok = g.r.filter(Boolean).length;
  condividi(nav, 'FinLearn', [`FinLearn · Sfida del giorno, ${dataBreve(g.k)}`, `${ok} su ${GIORNO_N} in ${fmtSpan(g.ms / 1000)}`, quadriTesto(g.r), 'Le stesse sette domande per tutti: provala anche tu.'].join('\n'), casaApp());
}

// ---- pezzi comuni ----
// i quadretti di una gara: verde con la spunta, rosa con la croce, bianco se manca. Stanno su una riga (venti su due) e si stringono sugli schermi piccoli
function Quadri({ r, n, lato = 26 }) {
  const ok = r.filter(Boolean).length, col = Math.min(n, 10);
  return html`<div role="img" aria-label=${`Risposte giuste: ${ok} su ${n}`} style=${{ display: 'grid', gridTemplateColumns: `repeat(${col}, minmax(0, ${lato}px))`, gap: 6, maxWidth: '100%' }}>${Array.from({ length: n }, (_, k) => html`<i key=${k} style=${{ aspectRatio: '1 / 1', display: 'flex', alignItems: 'center', justifyContent: 'center',
    border: `2.5px solid ${INK}`, borderRadius: Math.round(lato / 3.2), background: r[k] === 1 ? MENTA : r[k] === 0 ? ROSA : '#fff' }}>${r[k] === 1 ? PathIco(D_CHECK, Math.round(lato * 0.5), 3.4) : r[k] === 0 ? PathIco(D_X, Math.round(lato * 0.42), 3.4) : null}</i>`)}</div>`;
}
// la tessera di un gioco: colore, icona, nome, una riga, e sotto il record
function Tessera({ bg, icon, title, sub, nota, onClick }) {
  return html`<button type="button" class="o-tile" style=${{ background: bg }} onClick=${onClick}>
    <span class="o-ibox" style="width:40px;height:40px;border-radius:13px">${icon}</span>
    <span class="o-col" style="gap:2px;width:100%"><span style="font-size:17px;line-height:21px;font-weight:800;letter-spacing:-.01em;overflow-wrap:anywhere">${title}</span><span style="font-size:13px;line-height:17px;font-weight:600">${sub}</span></span>
    <span style="margin-top:auto;max-width:100%;padding:2px 9px;background:#fff;border:2px solid ${INK};border-radius:999px;font-size:12px;line-height:16px;font-weight:800">${nota}</span></button>`;
}
// la schermata delle regole prima di un gioco: Rally, titolo, tre numeri, le regole in due o tre righe
function RegoleGioco({ nav, bg = T_PESCA, pose = 'sfida', sopra, title, numeri, righe, vai, onVai, nota, sotto }) {
  return html`<${Flow} top=${html`<${TopBar} onClose=${nav.back} title=""/>`}
    foot=${html`${nota && html`<p class="o-s" style="text-align:center;margin-bottom:10px;font-size:14px;font-weight:700">${nota}</p>`}<${Btn} cls="lg" bg=${PESCA} onClick=${onVai}>${vai}<//>${sotto || null}`}>
    <div class="o-pad" style="position:relative;padding-top:22px;padding-bottom:20px">
      <${Rally} pose=${pose} w=${196} alt="" style="position:absolute;right:-12px;top:-14px"/>
      <div class="o-col" style="gap:6px;position:relative;min-height:150px;max-width:205px"><span class="o-lab">${sopra}</span><h1 class="o-big" style="overflow-wrap:anywhere">${title}</h1></div>
      <div class="o-card s" style="position:relative;padding:6px 18px;margin-top:14px;background:${bg}">
        ${numeri.map(([x, y], k) => html`<div key=${k} class="o-rowf" style=${{ minHeight: 48, justifyContent: 'space-between', gap: 12, borderBottom: k < numeri.length - 1 ? `2px solid ${INK}` : 0 }}><span style="font-size:15px;font-weight:600">${x}</span><span style="font-size:18px;font-weight:800;text-align:right">${y}</span></div>`)}
      </div>
      <div class="o-col" style="gap:14px;margin-top:20px">${righe.map(([I, tx], k) => html`<div key=${k} class="o-rowf" style="gap:14px;align-items:flex-start"><span class="o-ibox" style="width:36px;height:36px;border-radius:11px">${Ico(I, 18, 2.4)}</span><span class="o-t" style="font-size:15px;line-height:21px;font-weight:600;padding-top:7px">${tx}</span></div>`)}</div>
    </div><//>`;
}
// la schermata alla fine di un gioco: Rally, titolo grande, una frase, due riquadri con i numeri, i tasti
function FineGioco({ nav, bg = PESCA, pose, title, testo, sx, dx, mezzo, sotto, foot }) {
  return html`<${Flow} bg=${bg} top=${html`<${TopBar} onClose=${nav.back} title=""/>`} foot=${foot}>
    <div class="o-col o-pad" style="align-items:center;text-align:center;padding-top:6px;padding-bottom:16px"><${Rally} pose=${pose} w=${230} alt=""/>
      <h1 class="o-pop" style="font-size:38px;line-height:42px;font-weight:800;letter-spacing:-.02em;margin-top:-6px;overflow-wrap:anywhere">${title}</h1>
      <p class="o-body" style="margin-top:8px;max-width:310px">${testo}</p>
      ${mezzo && html`<div style="display:flex;justify-content:center;width:100%;margin-top:16px">${mezzo}</div>`}
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;width:100%;margin-top:20px">
        <div class="o-col" style="padding:10px 14px;background:${GIALLO};border:2.5px solid ${INK};border-radius:18px;text-align:left"><span style="font-size:13px;font-weight:700">${sx[0]}</span><span style="font-size:22px;line-height:26px;font-weight:800;overflow-wrap:anywhere">${sx[1]}</span></div>
        <div class="o-col" style="padding:10px 14px;background:#fff;border:2.5px solid ${INK};border-radius:18px;text-align:left"><span class="o-s">${dx[0]}</span><span style="font-size:22px;line-height:26px;font-weight:800;overflow-wrap:anywhere">${dx[1]}</span></div></div>
      ${sotto || null}
    </div><//>`;
}
const tornaSfide = nav => html`<div style="text-align:center;margin-top:6px"><button type="button" class="o-link" onClick=${nav.back}>Torna alle sfide</button></div>`;

// ---- il cuore di una gara: le domande una dopo l'altra, con la spiegazione dopo ogni risposta e l'orologio che gira solo mentre si pensa ----
// nuclei: le domande (senza parole: prendono la lingua qui). da, ms0: per riprendere una gara lasciata a metà.
// onRisposta(giusta, millisecondi in tutto) parte al tocco di «Controlla»: chi la usa salva lì, così chiudere l'app non regala un secondo tentativo.
function GaraGioco({ nav, nuclei, da = 0, ms0 = 0, xp = 5, onRisposta, onFine }) {
  const n = nuclei.length, scrollRef = useRef(null), t0 = useRef(Date.now()), tot = useRef(ms0), data = useRef(false);   // data: la risposta a questa domanda è già partita (due tocchi veloci non la contano due volte)
  const [i, setI] = useState(Math.max(0, Math.min(da, n - 1))), [sel, setSel] = useState(null), [fb, setFb] = useState(null), [tab, setTab] = useState('case'), [, tic] = useState(0);
  const q = useMemo(() => (nuclei[i] ? garaTesto(nuclei[i]) : null), [i]);
  useEffect(() => { if (scrollRef.current) scrollRef.current.scrollTop = 0; t0.current = Date.now(); data.current = false; }, [i]);
  useEffect(() => { if (fb) return undefined; const h = setInterval(() => tic(x => x + 1), 1000); return () => clearInterval(h); }, [fb, i]);
  if (!q) return html`<${Flow} top=${html`<${TopBar} onClose=${nav.back} title=""/>`}><p class="o-pad o-body" style="padding-top:20px">Questa sfida non si apre. Torna indietro e riprova.</p><//>`;
  const locked = !!fb;
  const check = () => {
    if (locked || sel == null || data.current) return; data.current = true;
    const ok = sel === q.ans; tot.current += clamp(Date.now() - t0.current, 0, GARA_MS_MAX);
    if (ok) addXp(xp); giocata(ok); onRisposta(ok, tot.current); setFb(ok ? 'ok' : 'ko');
  };
  const next = () => { if (i < n - 1) { setI(i + 1); setSel(null); setFb(null); setTab('case'); } else onFine(); };
  const ora = tot.current + (fb ? 0 : clamp(Date.now() - t0.current, 0, GARA_MS_MAX));
  const over = fb === 'ok' ? html`<${FeedbackSheet} ok=${true} q=${q} xp=${xp} onNext=${next} next=${i < n - 1 ? 'Continua' : 'Vedi il risultato'}/>` : fb === 'ko' ? html`<${FeedbackSheet} ok=${false} q=${conNota(q, sel)} onNext=${next}/>` : null;
  return html`<${Flow} scrollRef=${scrollRef}
    top=${html`<${TopBar} onClose=${nav.back} n=${n} i=${i} right=${html`<span class="o-mono" role="timer" aria-label="Tempo usato" style="flex:none;padding:2px 9px;background:${T_PESCA};border:2px solid ${INK};border-radius:999px;font-size:14px;line-height:18px;font-weight:600">${fmtClock(ora / 1000)}</span>`}/>`}
    foot=${html`<div class="o-rowf" style="gap:12px"><${IBtn} lg=${true} icon=${Ico(Calculator, 24, 2.2)} onClick=${nav.openCalc} label="Calcolatrice"/><div class="o-grow"><${Btn} cls="lg" bg=${PESCA} disabled=${sel == null || locked} onClick=${check}>Controlla<//></div></div>`} over=${over}>
    <div class="o-duel"><${QuestionBody} key=${i} q=${q} label=${`Domanda ${i + 1} di ${n}`} sel=${sel} onSel=${setSel} locked=${locked} tab=${tab} setTab=${setTab} pose="sfida"/></div><//>`;
}

// =====================================================================================================
// LA SFIDA DEL GIORNO
// =====================================================================================================
function GiornoRun({ nav }) {
  useS2();
  const k = useRef(dayKey()).current, nuclei = useMemo(() => giornoDomande(k), [k]), n = nuclei.length;
  const salvata = () => { const g = arenaGet().g; return g.k === k ? g : { k, r: [], ms: 0 }; };
  const da = useRef(salvata().r.length).current, ms0 = useRef(salvata().ms).current;
  const [fine, setFine] = useState(da >= n);
  const risposta = (ok, ms) => arenaSet(a => {
    const g = a.g.k === k ? a.g : { k, r: [], ms: 0 }; if (g.r.length >= n) return {};
    const r = g.r.concat(ok ? 1 : 0), out = { g: { k, r, ms } };
    if (r.length >= n) {   // finita: i giorni di fila e il record si aggiornano qui, non alla schermata dopo
      const f = a.fila, fila = f.d === k ? f.n : f.d === ieriDi(k) ? f.n + 1 : 1, giuste = r.filter(Boolean).length;
      out.fila = { n: fila, d: k, best: Math.max(f.best, fila) }; out.rec = Object.assign({}, a.rec, { g: Math.max(a.rec.g, giuste), gn: a.rec.gn + 1 });
    }
    return out;
  });
  if (!fine) return html`<${GaraGioco} nav=${nav} nuclei=${nuclei} da=${da} ms0=${ms0} xp=${10} onRisposta=${risposta} onFine=${() => setFine(true)}/>`;
  const g = salvata(), ok = g.r.filter(Boolean).length, fila = filaGiorni(), rec = arenaGet().rec;
  return html`<${FineGioco} nav=${nav} pose=${ok >= 5 ? 'festeggia' : ok >= 3 ? 'occhiolino' : 'pensa'}
    title=${ok === n ? 'Perfetto!' : ok >= 5 ? 'Bella prova' : ok >= 3 ? 'Ci sei quasi' : 'Giornata storta'}
    testo=${ok === n ? 'Sette su sette: oggi non ti ha fermato niente. Adesso sfida qualcuno a fare lo stesso.' : ok >= 3 ? 'Il tentativo di oggi è questo. Manda il risultato a chi vuoi e guarda chi fa meglio.' : 'Capita. Le spiegazioni le hai lette: domani ce n\'è una nuova.'}
    mezzo=${html`<${Quadri} r=${g.r} n=${n} lato=${30}/>`}
    sx=${['Risposte giuste', `${ok} su ${n}`]} dx=${['Tempo', fmtSpan(g.ms / 1000)]}
    sotto=${html`<p class="o-s" style="margin-top:14px;color:${INK}">${fila > 1 ? `Sei a ${fila} giorni di fila. ` : ''}${rec.gn > 1 ? `Il tuo record è ${rec.g} su ${n}. ` : ''}Domani ce n'è una nuova.</p>`}
    foot=${html`<${Btn} cls="lg" bg="#fff" onClick=${() => giornoCondividi(nav)}>${Ico(Share2, 20)} Condividi il risultato<//>${tornaSfide(nav)}`}/>`;
}

// =====================================================================================================
// IL QUIZZONE DELLA SETTIMANA
// =====================================================================================================
const quizMedaglia = ok => (ok >= 18 ? 3 : ok >= 15 ? 2 : ok >= 12 ? 1 : 0);
function QuizzoneRun({ nav }) {
  useS2();
  const k = useRef(weekKey()).current, nuclei = useMemo(() => quizDomande(k), [k]), n = nuclei.length;
  const salvata = () => { const w = arenaGet().w; return w.k === k ? w : { k, r: [], ms: 0 }; };
  const da = useRef(salvata().r.length).current, ms0 = useRef(salvata().ms).current;
  const [vista, setVista] = useState(da >= n ? V_FINE : V_REGOLE);
  const risposta = (ok, ms) => arenaSet(a => {
    const w = a.w.k === k ? a.w : { k, r: [], ms: 0 }; if (w.r.length >= n) return {};
    const r = w.r.concat(ok ? 1 : 0), out = { w: { k, r, ms } };
    if (r.length >= n) out.rec = Object.assign({}, a.rec, { w: Math.max(a.rec.w, r.filter(Boolean).length), wn: a.rec.wn + 1 });
    return out;
  });
  if (vista === V_REGOLE) return html`<${RegoleGioco} nav=${nav} pose="insegna" sopra="Sfide" title="Il quizzone"
    numeri=${[['Domande', n], ['Uno nuovo', 'ogni lunedì'], ['Tentativi', 'uno solo']]}
    righe=${[[ListChecks, 'Una domanda per ogni tipo: interessi, azioni, rischio, monete, indici, storia.'], [Lightbulb, 'Dopo ogni risposta c\'è la spiegazione.'], [RotateCcw, 'Se esci a metà, riprendi da dove eri.']]}
    vai=${da > 0 ? `Riprendi dalla domanda ${da + 1}` : 'Comincia il quizzone'} onVai=${() => setVista(V_GIOCO)} nota="Servono circa dieci minuti."/>`;
  if (vista === V_GIOCO) return html`<${GaraGioco} nav=${nav} nuclei=${nuclei} da=${da} ms0=${ms0} xp=${5} onRisposta=${risposta} onFine=${() => setVista(V_FINE)}/>`;
  const w = salvata(), ok = w.r.filter(Boolean).length, med = quizMedaglia(ok);
  const condiv = () => condividi(nav, 'FinLearn', ['FinLearn · Il quizzone della settimana', `${ok} su ${n} in ${fmtSpan(w.ms / 1000)}`, 'Venti domande su soldi e mercati, uguali per tutti fino a domenica: provalo anche tu.'].join('\n'), casaApp());
  return html`<${FineGioco} nav=${nav} bg=${LILLA} pose=${med >= 2 ? 'festa-grad' : med === 1 ? 'festeggia' : 'pensa'}
    title=${`${ok} su ${n}`}
    testo=${med === 3 ? 'Medaglia d\'oro: di queste venti domande non te ne sfugge quasi nessuna.' : med === 2 ? 'Medaglia d\'argento: le basi ci sono tutte, mancano pochi dettagli.' : med === 1 ? 'Medaglia di bronzo: più della metà è tua. Il resto è nelle spiegazioni che hai letto.' : 'Niente medaglia, stavolta. Lunedì ne arriva uno nuovo: intanto la palestra dei conti è aperta.'}
    mezzo=${html`<${Quadri} r=${w.r} n=${n} lato=${22}/>`}
    sx=${['Medaglia', med === 3 ? 'Oro' : med === 2 ? 'Argento' : med === 1 ? 'Bronzo' : 'Nessuna']} dx=${['Tempo', fmtSpan(w.ms / 1000)]}
    sotto=${html`<p class="o-s" style="margin-top:14px;color:${INK}">Oro da 18 giuste, argento da 15, bronzo da 12. Lunedì ne arriva uno nuovo.</p>`}
    foot=${html`<${Btn} cls="lg" bg="#fff" onClick=${condiv}>${Ico(Share2, 20)} Condividi il risultato<//>${tornaSfide(nav)}`}/>`;
}

// =====================================================================================================
// LA SFIDA A DISTANZA: un link, le stesse domande, ognuno quando può
// =====================================================================================================
// Chi lancia la sfida gioca per primo; il link porta il seme e il suo risultato. Chi lo apre gioca le stesse domande e vede chi ha vinto.
// Poi può rimandare il proprio risultato: a chi ha lanciato la sfida il link apre direttamente il confronto.
// Il risultato dentro il link lo dichiara chi lo manda: è un gioco tra amici, nessuno lo certifica.
const LINK_COSA = [['m', 'Miste', 'Conti, monete, indici, storia'], ['c', 'Solo conti', 'Interessi, rendimenti, percentuali'], ['f', 'Solo cultura', 'Monete, indici, persone e fatti']];
function LinkRun({ nav, invito }) {
  useS2();
  const [inv, setInv] = useState(invito && typeof invito === 'object' ? invito : null);
  const [mix, setMix] = useState(inv ? inv.mix : 'm'), [seme, setSeme] = useState(inv ? inv.seme : null);
  const id = seme != null ? garaId(mix, seme) : null, mia = id ? arenaGet().ln[id] : null;
  const [vista, setVista] = useState(inv && mia ? V_FINE : V_REGOLE);
  const nuclei = useMemo(() => (seme != null ? linkDomande(mix, seme) : []), [mix, seme]), n = nuclei.length;
  const giuste = useRef(0), risposte = useRef(0), mioNome = nomePulito(userName());
  // chi ha mandato il link: il suo nome, oppure un giro di parole che va bene per chiunque (Lui: a inizio frase)
  const lui = inv ? (inv.nome || 'chi ti ha sfidato') : '', Lui = lui.charAt(0).toUpperCase() + lui.slice(1);
  const eMio = x => !!inv && !!x.m && inv.ok === x.ok && inv.secs === Math.round(x.ms / 1000) && inv.nome === mioNome;   // il link aperto è quello che ho mandato io
  // il risultato si salva una volta; il confronto con chi ha mandato il link si conta una volta sola per sfida (v), anche se il link si riapre
  const conta = (ok, ms) => arenaSet(a => {
    const x = a.ln[id] || { ok, ms, t: Date.now(), v: 0, m: inv ? 0 : 1 }, vale = !!inv && !eMio(x), out = { ln: Object.assign({}, a.ln, { [id]: Object.assign({}, x, vale ? { v: 1 } : {}) }) };
    if (vale && !x.v) { const e = garaEsito(x.ok, Math.round(x.ms / 1000), inv.ok, inv.secs); out.rec = Object.assign({}, a.rec, e > 0 ? { lv: a.rec.lv + 1 } : e < 0 ? { lp: a.rec.lp + 1 } : { lx: a.rec.lx + 1 }); }
    return out;
  });
  useEffect(() => { if (vista === V_FINE && inv && mia && !mia.v && !eMio(mia)) conta(mia.ok, mia.ms); }, [vista]);
  const risposta = (ok, ms) => { if (ok) giuste.current++; risposte.current++; if (risposte.current >= n) conta(giuste.current, ms); };
  const parti = () => { giuste.current = 0; risposte.current = 0; if (!inv) setSeme(semeNuovo()); setVista(V_GIOCO); };
  const nuova = () => { setInv(null); setSeme(null); setVista(V_REGOLE); };
  // le sfide già giocate restano qui: il link si può rimandare anche dopo aver chiuso
  const ar = arenaGet(), passate = Object.keys(ar.ln).map(x => Object.assign({ id: x }, ar.ln[x])).sort((x, y) => y.t - x.t).slice(0, 4);
  const riapri = x => { setInv(null); setMix(x.id.charAt(0)); setSeme(parseInt(x.id.slice(1), 36)); setVista(V_FINE); };

  if (vista === V_REGOLE && inv) return html`<${RegoleGioco} nav=${nav} sopra="Sfida a distanza" title=${inv.nome ? `${inv.nome} ti sfida` : 'Ti hanno lanciato una sfida'}
    numeri=${[['Domande', LINK_N], ['Tipo', (LINK_COSA.find(x => x[0] === inv.mix) || LINK_COSA[0])[1]], ['Da battere', `${inv.ok} su ${LINK_N} in ${fmtSpan(inv.secs)}`]]}
    righe=${[[Repeat, `Sono le stesse domande che ha fatto ${lui}: ognuno le legge nella lingua della sua app.`], [Timer, 'A parità di risposte giuste vince chi ci ha messo meno. Il tempo gira solo mentre pensi, non mentre leggi le spiegazioni.']]}
    vai="Accetta la sfida" onVai=${parti}/>`;
  if (vista === V_REGOLE) return html`<${Flow} top=${html`<${TopBar} onClose=${nav.back} title=""/>`} foot=${html`<${Btn} cls="lg" bg=${PESCA} onClick=${parti}>Comincia<//>`}>
    <div class="o-pad" style="position:relative;padding-top:22px;padding-bottom:20px">
      <${Rally} pose="telefono" w=${196} alt="" style="position:absolute;right:-12px;top:-14px"/>
      <div class="o-col" style="gap:6px;position:relative;min-height:150px;max-width:205px"><span class="o-lab">Sfide</span><h1 class="o-big">Sfida a distanza</h1></div>
      <p class="o-body" style="position:relative;margin-top:10px">Fai ${LINK_N} domande. Poi mandi il link a chi vuoi: gioca le stesse domande quando può, nella lingua della sua app, e scoprite chi ha vinto.</p>
      <h2 class="o-h2" style="margin-top:20px;margin-bottom:10px">Che domande vuoi?</h2>
      <div class="o-col" role="radiogroup" style="gap:10px">${LINK_COSA.map(([c, t, s]) => html`<button key=${c} type="button" role="radio" aria-checked=${mix === c ? 'true' : 'false'} onClick=${() => setMix(c)} class="o-rowf"
        style=${{ gap: 12, minHeight: 62, padding: '8px 14px', border: `2.5px solid ${INK}`, borderRadius: 18, background: mix === c ? T_PESCA : '#fff', boxShadow: mix === c ? `3px 3px 0 ${INK}` : 'none' }}>
        <span style=${{ width: 22, height: 22, flex: 'none', border: `2.5px solid ${INK}`, borderRadius: '50%', background: mix === c ? INK : '#fff', boxShadow: mix === c ? 'inset 0 0 0 3px #fff' : 'none' }}></span>
        <span class="o-grow o-col" style="gap:1px"><span class="o-t">${t}</span><span class="o-s">${s}</span></span></button>`)}</div>
      ${passate.length > 0 && html`<h2 class="o-h2" style="margin-top:24px;margin-bottom:2px">Le tue ultime sfide</h2>
        ${ar.rec.lv + ar.rec.lp + ar.rec.lx > 0 && html`<p class="o-s">Vinte ${ar.rec.lv}, perse ${ar.rec.lp}, pari ${ar.rec.lx}.</p>`}
        ${passate.map((x, k) => html`<${Row} key=${x.id} icon=${Ico(Send, 20)} title=${`${x.ok} su ${LINK_N} in ${fmtSpan(Math.round(x.ms / 1000))}`} sub=${`${(LINK_COSA.find(y => y[0] === x.id.charAt(0)) || LINK_COSA[0])[1]}, ${dataBreve(dayKey(new Date(x.t)))}: rimanda il link`} chev=${true} last=${k === passate.length - 1} onClick=${() => riapri(x)}/>`)}`}
    </div><//>`;
  if (vista === V_GIOCO) return html`<${GaraGioco} key=${id} nav=${nav} nuclei=${nuclei} xp=${5} onRisposta=${risposta} onFine=${() => setVista(V_FINE)}/>`;
  const io = mia || { ok: 0, ms: 0 }, secs = Math.round(io.ms / 1000);
  const manda = (text) => condividi(nav, 'FinLearn', text, garaLink(mix, seme, io.ok, secs, mioNome));
  // senza invito, oppure il link aperto è proprio il mio: la sfida è pronta da mandare
  if (!inv || eMio(io)) return html`<${FineGioco} nav=${nav} pose="telefono" title="Sfida pronta"
    testo=${`Hai fatto ${io.ok} su ${LINK_N} in ${fmtSpan(secs)}. Adesso manda il link: chi lo apre gioca le stesse domande e prova a batterti.`}
    sx=${['Risposte giuste', `${io.ok} su ${LINK_N}`]} dx=${['Tempo', fmtSpan(secs)]}
    sotto=${html`<p class="o-s" style="margin-top:14px;color:${INK}">${mioNome ? `Nel link ci sono il tuo nome (${mioNome}) e il tuo risultato, nient'altro.` : 'Nel link c\'è il tuo risultato, nient\'altro.'}</p>`}
    foot=${html`<${Btn} cls="lg" bg="#fff" onClick=${() => manda(`Ti sfido su FinLearn: ${LINK_N} domande, le stesse che ho fatto io. Ho fatto ${io.ok} su ${LINK_N} in ${fmtSpan(secs)}: riesci a battermi?`)}>${Ico(Send, 20)} Manda la sfida<//>
      <div style="text-align:center;margin-top:6px"><button type="button" class="o-link" onClick=${nuova}>Fanne un'altra</button></div>`}/>`;
  const e = garaEsito(io.ok, secs, inv.ok, inv.secs);
  return html`<${FineGioco} nav=${nav} pose=${e > 0 ? 'festeggia' : e === 0 ? 'occhiolino' : 'triste'} title=${e > 0 ? 'Hai vinto!' : e === 0 ? 'Pareggio' : 'Stavolta no'}
    testo=${e > 0 ? (io.ok === inv.ok ? 'Stesse risposte giuste, ma tu ci hai messo meno. Adesso tocca a te mandare il risultato.' : `Più risposte giuste di ${lui}. Faglielo sapere.`) : e === 0 ? 'Stesse risposte giuste e stesso tempo: serve un\'altra sfida per decidere.' : (io.ok === inv.ok ? `Stesse risposte giuste, ma ${lui} ci ha messo meno.` : `${Lui} ne ha fatte di più. Le spiegazioni le hai lette: alla prossima va meglio.`)}
    sx=${['Tu', `${io.ok} su ${LINK_N} · ${fmtSpan(secs)}`]} dx=${[Lui, `${inv.ok} su ${LINK_N} · ${fmtSpan(inv.secs)}`]}
    foot=${html`<${Btn} cls="lg" bg="#fff" onClick=${() => manda(`Ho giocato la tua sfida su FinLearn: ${io.ok} su ${LINK_N} in ${fmtSpan(secs)}. Apri il link per vedere chi ha vinto.`)}>${Ico(Send, 20)} Manda il tuo risultato<//>
      <div style="text-align:center;margin-top:6px"><button type="button" class="o-link" onClick=${nuova}>Lancia tu una sfida nuova</button></div>`}/>`;
}

// =====================================================================================================
// LA SCALATA: ventisette domande, un capitale che cresce, due strumenti che si pagano
// =====================================================================================================
// Regole nostre, costruite sulla finanza: rendimento composto, più rischio più rendimento, copertura, diversificazione.
//   · Si parte con 1.000 € finti. Ogni risposta giusta fa crescere il capitale: +10% nelle prime nove domande (facili), +20% nelle nove di mezzo,
//     +30% nelle ultime nove (difficili). Chi ha già fatto un laboratorio di calcolo trova ogni tanto anche quei conti.
//   · Ogni tre risposte giuste c'è un campo che mette al sicuro il capitale: chi sbaglia torna lì (prima del primo campo non resta niente).
//   · Prima di rispondere ci si può fermare e tenere tutto.
//   · Due strumenti, una volta ogni nove domande e mai insieme. La «copertura» costa il 10% del capitale (pagato subito, comunque vada): se la risposta
//     è sbagliata non si cade, si resta dove si è con una domanda nuova. Con «diversifica» si scelgono due risposte: se una è giusta il capitale cresce la metà.
//   · La partita si salva a ogni passo (arena.sal): chi chiude l'app la riprende dalla stessa domanda. L'esito si registra al tocco di «Controlla»,
//     non alla schermata dopo, così uscire a metà di una spiegazione non cambia niente.
// Niente scale di premi fisse, niente cifre tonde da raggiungere: quanto si porta a casa dipende dalle scelte di chi gioca.
const labFatto = id => labStato(id).n > 0;
// La domanda del passo: il livello è quello del blocco. usi conta quante volte è già uscito ogni tipo in questa partita: si pesca tra i meno usati
// (mai lo stesso tipo due volte di fila), così in nove domande i tipi si alternano invece di ripetersi a caso.
function scalataDomanda(passo, viste, ultimo, usi) {
  const liv = Math.min(3, Math.floor(passo / SCALATA_BLOCCO) + 1), base = GEN.tipi.filter(t => t.liv === liv && t.id !== ultimo), lab = base.filter(t => t.lab && labFatto(t.lab)), senza = base.filter(t => !t.lab);
  for (let giri = 0; giri < 80; giri++) {
    const rosa = lab.length && Math.random() < 0.35 ? lab : senza, meno = Math.min.apply(null, rosa.map(t => usi.get(t.id) || 0)), scelte = rosa.filter(t => (usi.get(t.id) || 0) === meno);
    const tipo = scelte[Math.floor(Math.random() * scelte.length)], N = GEN.crea(tipo.id, semeNuovo());
    if (!N || viste.has(GEN.impronta(N))) continue;
    viste.add(GEN.impronta(N)); usi.set(tipo.id, (usi.get(tipo.id) || 0) + 1); return garaTesto(N);
  }
  viste.clear(); return scalataDomanda(passo, viste, null, usi);
}
const pct = x => fmtC(x * 100, 1) + '%';
// il sentiero: ventisette tacche a gruppi di tre; l'ultima di ogni gruppo, più alta, è il campo
function Sentiero({ i }) {
  return html`<div class="o-grow" role="img" aria-label=${`Domanda ${Math.min(i + 1, SCALATA_N)} di ${SCALATA_N}`} style="display:flex;gap:5px;align-items:center;min-width:0">${Array.from({ length: SCALATA_N / SCALATA_CAMPO }, (_, g) => html`<span key=${g} style="flex:1 1 0;display:flex;gap:2px;align-items:center;min-width:0">
    ${Array.from({ length: SCALATA_CAMPO }, (_, j) => { const k = g * SCALATA_CAMPO + j, campo = j === SCALATA_CAMPO - 1;
      return html`<i key=${j} style=${{ flex: '1 1 0', minWidth: 0, height: campo ? 16 : 9, border: `2px solid ${INK}`, borderRadius: campo ? 5 : 99, background: k < i ? INK : k === i ? GIALLO : '#fff' }}></i>`; })}</span>`)}</div>`;
}
// le risposte della scalata: di solito se ne sceglie una, con «diversifica» due
function OpzioniScalata({ q, sel, due, onSel, locked, fermo }) {
  const rich = q.options.some(o => /\\\(|\*\*|\$\$/.test(o)), big = q.options.every(o => String(o).length <= 14);
  return html`<div class="o-col" style="gap:10px">${q.options.map((o, k) => { const mia = sel.indexOf(k) >= 0;
    return html`<${Opt} key=${k} letter=${L3[k]} text=${o} rich=${rich} big=${big} lang=${q.lang} state=${!locked ? (mia ? 'sel' : '') : k === q.ans ? 'ok' : mia ? 'ko' : 'dim'}
      note=${mia ? (due ? 'Una tua scelta' : !locked || k === q.ans ? 'La tua scelta' : 'La tua risposta') : locked && k === q.ans ? 'Quella giusta' : null} disabled=${locked || fermo} onClick=${() => onSel(k)}/>`; })}</div>`;
}
function ScalataRun({ nav }) {
  useS2();
  const viste = useRef(new Set()), usi = useRef(new Map()), scrollRef = useRef(null), prima = useRef(arenaGet().rec.ca), dato = useRef(false);   // dato: la risposta a questa domanda è già stata contata (due tocchi veloci non valgono doppio)
  const [vista, setVista] = useState(V_REGOLE), [run, setRun] = useState(null), [q, setQ] = useState(null), [sel, setSel] = useState([]), [diversa, setDiversa] = useState(false);
  const [fb, setFb] = useState(null), [dopo, setDopo] = useState(null), [chiedi, setChiedi] = useState(false), [fine, setFine] = useState(null);
  useEffect(() => { if (scrollRef.current) scrollRef.current.scrollTop = 0; }, [q]);
  const ar = arenaGet(), rec = ar.rec, sospesa = ar.sal;
  const salva = r => arenaSet(() => ({ sal: r }));
  const mostra = (r, d) => { dato.current = false; setRun(r); setQ(d); setSel([]); setDiversa(false); setFb(null); setDopo(null); setChiedi(false); setFine(null); setVista(V_GIOCO); };
  const parti = () => { viste.current.clear(); usi.current.clear(); prima.current = arenaGet().rec.ca; const d = scalataDomanda(0, viste.current, null, usi.current), r = { i: 0, cap: SCALATA_C0, sic: 0, uk: 0, ud: 0, cp: 0, m: 0, t: d.tipo, s: d.seme }; salva(r); mostra(r, d); };
  // si riprende la partita salvata: la domanda è quella che si aveva davanti (stesso tipo, stesso seme)
  const riprendi = () => { const r0 = arenaGet().sal; if (!r0) return parti(); prima.current = arenaGet().rec.ca;
    const N = GEN.crea(r0.t, r0.s); if (N) { viste.current.add(GEN.impronta(N)); usi.current.set(r0.t, (usi.current.get(r0.t) || 0) + 1); return mostra(r0, garaTesto(N)); }
    const d = scalataDomanda(r0.i, viste.current, null, usi.current), r = Object.assign({}, r0, { t: d.tipo, s: d.seme }); salva(r); mostra(r, d); };
  // la partita è finita: si registra subito (record, partite, vette) e si toglie quella salvata
  const registra = (esito, premio, giuste) => { arenaSet(a => ({ sal: null, rec: Object.assign({}, a.rec, { ca: Math.max(a.rec.ca, premio), caq: Math.max(a.rec.caq, giuste), can: a.rec.can + 1, cav: a.rec.cav + (esito === E_VETTA ? 1 : 0) }) })); if (esito === E_VETTA) addXp(50); };
  // «Ricomincia da capo» con una partita a metà: vale come fermarsi lì (il capitale che si aveva entra nel record), poi si riparte
  const ricomincia = () => { const r0 = arenaGet().sal; if (r0 && r0.i > 0) { registra(E_FERMO, r0.cap, r0.i); nav.toast(`Partita di prima chiusa con ${eur0(r0.cap)}.`); } parti(); };
  if (vista === V_REGOLE) return html`<${RegoleGioco} nav=${nav} bg=${T_GIALLO} pose="indica" sopra="Sfide" title="La scalata"
    numeri=${[['Domande', SCALATA_N], ['Parti con', eur0(SCALATA_C0)], ['In vetta, al massimo', eur0(scalataPieno(SCALATA_N))], ['Il tuo record', rec.can ? eur0(rec.ca) : 'Ancora nessuno']]}
    righe=${[[TrendingUp, `Ogni risposta giusta fa crescere il capitale: del ${pct(SCALATA_RESA[0])} nelle prime nove domande, del ${pct(SCALATA_RESA[1])} nelle nove di mezzo, del ${pct(SCALATA_RESA[2])} nelle ultime nove. Più è difficile, più rende.`],
      [Tent, 'Ogni tre risposte giuste c\'è un campo che mette al sicuro quello che hai. Se sbagli torni lì; prima di rispondere puoi fermarti e tenere tutto.'],
      [Shield, `Due strumenti, una volta ogni nove domande. La copertura costa il ${pct(SCALATA_PREMIO)} del capitale e ti salva da un errore. Con «diversifica» scegli due risposte, ma il capitale cresce la metà.`]]}
    vai=${sospesa ? `Riprendi dalla domanda ${sospesa.i + 1}` : 'Comincia la scalata'} onVai=${sospesa ? riprendi : parti} nota="I soldi sono finti: qui si porta a casa solo quello che si impara."
    sotto=${sospesa && html`<div style="text-align:center;margin-top:6px"><button type="button" class="o-link" onClick=${ricomincia}>Ricomincia da capo</button></div>`}/>`;
  if (vista === V_FINE && fine) {
    const record = fine.premio > prima.current, quota = fine.premio > 0 && fine.m > 0 ? Math.round((fine.premio - fine.m) / fine.premio * 100) : 0;
    return html`<${FineGioco} nav=${nav} bg=${fine.esito === E_VETTA ? GIALLO : PESCA} pose=${fine.esito === E_VETTA ? 're' : fine.esito === E_FERMO ? 'occhiolino' : 'triste'}
      title=${fine.esito === E_VETTA ? 'Sei in vetta!' : fine.esito === E_FERMO ? 'Bottino al sicuro' : 'Scivolone'}
      testo=${fine.esito === E_VETTA ? (quota > 0 ? `Ventisette risposte giuste. Guarda il conto: il ${quota}% del capitale è arrivato nelle ultime nove domande. Il rendimento composto lavora così: il grosso arriva alla fine.` : 'Ventisette risposte giuste una dopo l\'altra. Da quassù si vede tutto il mercato.')
        : fine.esito === E_FERMO ? `Hai messo al sicuro ${eur0(fine.premio)} dopo ${fine.giuste === 1 ? 'una risposta giusta' : `${fine.giuste} risposte giuste`}. Fermarsi quando il rischio non vale il premio è una scelta, non una resa.`
        : fine.giuste === 0 ? 'Alla prima domanda. Hai letto la spiegazione: si riparte da lì.'
        : fine.avevo > fine.premio ? `Alla domanda ${fine.giuste + 1}. Avevi ${eur0(fine.avevo)}: fermandoti prima li avresti tenuti, così torni ${fine.premio ? `al campo con ${eur0(fine.premio)}` : 'a mani vuote'}.`
        : `Alla domanda ${fine.giuste + 1}, appena dopo il campo: quello che avevi è rimasto al sicuro.`}
      sx=${['Porti a casa', eur0(fine.premio)]} dx=${['Risposte giuste', fine.giuste]}
      sotto=${html`<p class="o-s" style="margin-top:14px;color:${INK}">${record && prima.current > 0 ? `Nuovo record: prima era ${eur0(prima.current)}.` : record ? 'È il tuo primo record: da adesso è la cifra da battere.' : `Il tuo record resta ${eur0(arenaGet().rec.ca)}.`} I soldi sono finti.</p>`}
      foot=${html`<${Btn} cls="lg" bg="#fff" onClick=${parti}>Riprova la scalata<//>${tornaSfide(nav)}`}/>`;
  }
  if (!q || !run) return null;
  // locked: la risposta è data e si vede qual era quella giusta. fermo: c'è un foglio aperto, non si tocca niente ma la giusta resta coperta
  const locked = !!fb, fermo = chiedi, resa = scalataResa(run.i) / (diversa ? 2 : 1), su = Math.round(run.cap * (1 + resa)), pronta = sel.length === (diversa ? 2 : 1);
  const check = () => {
    if (locked || fermo || !pronta || dato.current) return;
    dato.current = true;
    const ok = sel.indexOf(q.ans) >= 0, ud = diversa ? 1 : run.ud; giocata(ok);
    if (ok) {
      addXp(5); const k = run.i + 1;
      if (k >= SCALATA_N) { registra(E_VETTA, su, k); setDopo({ fine: { esito: E_VETTA, premio: su, giuste: k, avevo: su, m: run.m } }); return setFb('ok'); }
      // ogni tre risposte un campo (il capitale va al sicuro), ogni nove gli strumenti tornano disponibili
      const campo = k % SCALATA_CAMPO === 0, blocco = k % SCALATA_BLOCCO === 0, d = scalataDomanda(k, viste.current, q.tipo, usi.current);
      const r = { i: k, cap: su, sic: campo ? su : run.sic, uk: blocco ? 0 : run.uk, ud: blocco ? 0 : ud, cp: 0, m: k === SCALATA_N - SCALATA_BLOCCO ? su : run.m, t: d.tipo, s: d.seme };
      salva(r); setDopo({ run: r, q: d }); return setFb('ok');
    }
    // sbagliata con la copertura accesa: si resta dove si è, con una domanda nuova (il premio è già pagato)
    if (run.cp) { const d = scalataDomanda(run.i, viste.current, q.tipo, usi.current), r = Object.assign({}, run, { ud, cp: 0, t: d.tipo, s: d.seme }); salva(r); setDopo({ run: r, q: d, coperto: true }); return setFb('ko'); }
    registra(E_CADUTA, run.sic, run.i); setDopo({ fine: { esito: E_CADUTA, premio: run.sic, giuste: run.i, avevo: run.cap, m: run.m } }); setFb('ko');
  };
  const avanti = () => { if (!dopo) return; if (dopo.fine) { setFine(dopo.fine); setFb(null); setDopo(null); return setVista(V_FINE); } mostra(dopo.run, dopo.q); };
  const fermati = () => { if (dato.current) return; dato.current = true; registra(E_FERMO, run.cap, run.i); setChiedi(false); setFine({ esito: E_FERMO, premio: run.cap, giuste: run.i, avevo: run.cap, m: run.m }); setVista(V_FINE); };
  // la copertura si paga subito, e quello che si paga esce anche dal capitale al sicuro
  const copri = () => { if (locked || fermo || run.uk || run.cp || diversa) return; const cap = run.cap - Math.round(run.cap * SCALATA_PREMIO), r = Object.assign({}, run, { cap, sic: Math.min(run.sic, cap), uk: 1, cp: 1 }); salva(r); setRun(r); };
  const dividi = () => { if (locked || fermo || run.ud || run.cp) return; setSel(x => x.slice(0, 1)); setDiversa(!diversa); };
  const tocca = k => setSel(x => (diversa ? (x.indexOf(k) >= 0 ? x.filter(y => y !== k) : x.concat(k).slice(-2)) : [k]));
  const strumento = (I, nome, usato, acceso, spento, onClick) => html`<button type="button" class="o-chip" aria-pressed=${acceso ? 'true' : 'false'} disabled=${usato || spento || locked || fermo} onClick=${onClick}
    style=${{ gap: 6, height: 'auto', minHeight: 40, padding: '6px 12px', textAlign: 'left', whiteSpace: 'normal', background: acceso ? GIALLO : usato ? T_GR : '#fff', borderColor: usato && !acceso ? DIM : INK, color: usato && !acceso ? DIMT : INK, textDecoration: usato && !acceso ? 'line-through' : 'none', opacity: spento && !usato ? 0.5 : 1 }}>${Ico(I, 16, 2.4)}${nome}</button>`;
  const corta = q.q.length <= 90 && q.q.indexOf('\n') < 0 && !/\\\(|\$\$/.test(q.q);
  const errore = locked && fb === 'ko' ? conNota(q, sel.filter(k => k !== q.ans)[0]) : null;
  const over = fb === 'ok' ? html`<${FeedbackSheet} ok=${true} q=${q} xp=${5} onNext=${avanti} next=${dopo && dopo.fine ? 'Guarda dalla vetta' : dopo && dopo.run.i % SCALATA_CAMPO === 0 ? `Al campo con ${eur0(dopo.run.cap)}` : `Avanti con ${eur0(dopo ? dopo.run.cap : su)}`}/>`
    : fb === 'ko' ? html`<${FeedbackSheet} ok=${false} q=${dopo && dopo.coperto ? Object.assign({}, errore, { exp: 'La copertura ha funzionato: non cadi, resti dove sei e arriva una domanda nuova.' + '\n\n' + (errore.exp || '') }) : errore} onNext=${avanti}/>`
    : chiedi ? html`<${BSheet} onClose=${() => setChiedi(false)} label="Ti fermi qui?"><h2 class="o-big">Ti fermi qui?</h2>
        <p class="o-body o-mut" style="margin-top:6px">Porti a casa ${eur0(run.cap)} (finti). ${run.cp ? 'Hai la copertura accesa: se vai avanti e sbagli, resti dove sei.' : run.sic ? `Se vai avanti e sbagli, torni al campo, a ${eur0(run.sic)}.` : 'Se vai avanti e sbagli, non ti resta niente.'}</p>
        <div class="o-col" style="gap:10px;margin-top:16px"><${Btn} cls="lg" bg=${PESCA} onClick=${fermati}>Mi fermo con ${eur0(run.cap)}<//>
          <button type="button" class="o-btn lg flat" style="background:#fff" onClick=${() => setChiedi(false)}>Vado avanti</button></div><//>` : null;
  const scatola = (lab, val, bg) => html`<div class="o-col o-grow" style=${{ minWidth: 0, padding: '7px 12px', border: `2px solid ${INK}`, borderRadius: 14, background: bg }}><span class="o-s" style=${{ color: INK, fontSize: 12, lineHeight: '16px' }}>${lab}</span><span style="font-size:20px;line-height:25px;font-weight:800;white-space:nowrap">${val}</span></div>`;
  return html`<${Flow} scrollRef=${scrollRef} top=${html`<${TopBar} onClose=${nav.back} mid=${html`<${Sentiero} i=${run.i}/>`}/>`}
    foot=${html`<div class="o-rowf" style="gap:12px"><${IBtn} lg=${true} icon=${Ico(Calculator, 24, 2.2)} onClick=${nav.openCalc} label="Calcolatrice"/><div class="o-grow"><${Btn} cls="lg" bg=${GIALLO} disabled=${!pronta || locked || fermo} onClick=${check}>Controlla<//></div></div>`} over=${over}>
    <div class="o-pad" style="padding-top:14px;padding-bottom:20px">
      <div class="o-rowf" style="justify-content:space-between;gap:10px;flex-wrap:wrap"><span class="o-lab">Domanda ${run.i + 1} di ${SCALATA_N}</span><${Pill} bg=${GIALLO} rot=${2}>Se è giusta: +${pct(resa)}<//></div>
      <div class="o-rowf" style="gap:8px;align-items:stretch;margin-top:10px">${scatola('Il tuo capitale', eur0(run.cap), T_GIALLO)}${scatola('Al sicuro', eur0(run.sic), '#fff')}</div>
      <div style="margin-top:14px">${corta ? html`<h1 class="o-q" lang=${q.lang}>${q.q}</h1>` : html`<${Rich} text=${q.q} cls="q" lang=${q.lang}/>`}</div>
      <div style="margin-top:16px"><${OpzioniScalata} q=${q} sel=${sel} due=${diversa} onSel=${tocca} locked=${locked} fermo=${fermo}/></div>
      ${run.cp > 0 && html`<p class="o-note o-fade" role="status" style="margin-top:12px;background:${T_GIALLO}">Copertura accesa: hai pagato il ${pct(SCALATA_PREMIO)} del capitale. Se sbagli non cadi: resti qui, con una domanda nuova. Il premio si paga anche se poi non serve, come in un'assicurazione.</p>`}
      ${diversa && html`<p class="o-note o-fade" role="status" style="margin-top:12px;background:${T_GIALLO}">Diversifica: scegli due risposte. Se una è giusta vai avanti, ma il capitale cresce del ${pct(resa)} invece del ${pct(resa * 2)}. Meno rischio, meno rendimento.</p>`}
      <div class="o-rowf" style="gap:8px;flex-wrap:wrap;margin-top:16px">
        ${strumento(Shield, `Copertura: costa il ${pct(SCALATA_PREMIO)}`, !!run.uk, !!run.cp, diversa, copri)}${strumento(PieChart, 'Diversifica: rende la metà', !!run.ud, diversa, !!run.cp, dividi)}</div>
      <p class="o-s" style="margin-top:12px">Giusta: il capitale sale a ${eur0(su)}. Sbagliata: ${run.cp ? 'resti qui, con una domanda nuova' : run.sic ? `torni al campo, a ${eur0(run.sic)}` : 'non ti resta niente'}.</p>
      ${run.i > 0 && run.cap > run.sic && html`<div style="text-align:center;margin-top:2px"><button type="button" class="o-link" disabled=${locked || fermo} onClick=${() => setChiedi(true)}>Mi fermo qui e tengo ${eur0(run.cap)}</button></div>`}
    </div><//>`;
}

// =====================================================================================================
// CONTRO IL TEMPO: sessanta secondi, un tocco per risposta
// =====================================================================================================
// Domande corte: i fatti (monete, indici, persone, date) e i tre conti che si fanno a mente. Niente «Controlla»: il tocco è la risposta.
// Ogni errore toglie tre secondi, così tirare a caso non conviene. Gli errori si rivedono alla fine, con la spiegazione.
const TEMPO_CONTI = /^(variazione|dividendo|margine)$/;
function tempoDomanda(viste, ultimo) {
  const rosa = GEN.tipi.filter(t => !t.lab && t.id !== ultimo && (!eConto(t) || TEMPO_CONTI.test(t.id)));
  for (let giri = 0; giri < 80; giri++) { const tipo = rosa[Math.floor(Math.random() * rosa.length)], N = GEN.crea(tipo.id, semeNuovo()); if (!N || viste.has(GEN.impronta(N))) continue; viste.add(GEN.impronta(N)); return garaTesto(N); }
  viste.clear(); return tempoDomanda(viste, null);
}
function ErroreVisto({ x }) {
  const [open, setOpen] = useState(false);
  return html`<div class="o-card s o-col" style="gap:8px;padding:14px 16px;text-align:left;box-shadow:none">
    <${Rich} text=${x.q.q} cls="sm" lang=${x.q.lang} style=${{ fontWeight: 700 }}/>
    <div class="o-col" style="gap:4px"><span class="o-rowf" style="gap:8px;font-size:14px;line-height:19px;font-weight:700"><span style="flex:none;display:flex">${PathIco(D_X, 14, 3.4)}</span><span style="text-decoration:line-through">${x.q.options[x.sel]}</span></span>
      <span class="o-rowf" style="gap:8px;font-size:15px;line-height:20px;font-weight:800"><span style="flex:none;display:flex;background:${MENTA};border-radius:50%;padding:2px">${PathIco(D_CHECK, 12, 3.6)}</span><span>${x.q.options[x.q.ans]}</span></span></div>
    ${open ? html`<div style="padding:10px 12px;background:${T_BG};border-radius:12px"><${Rich} text=${x.q.exp} cls="sm" lang=${x.q.lang}/></div>` : html`<button type="button" class="o-link" style="padding:4px 0;align-self:flex-start" onClick=${() => setOpen(true)}>Perché?</button>`}
  </div>`;
}
function TempoRun({ nav }) {
  useS2();
  const viste = useRef(new Set()), fineA = useRef(0), fermoA = useRef(null), sbagli = useRef([]), blocco = useRef(false), finito = useRef(false), giuste = useRef(0), dopo = useRef(null), prima = useRef(arenaGet().rec.tm);
  const [vista, setVista] = useState(V_REGOLE), [q, setQ] = useState(null), [okN, setOkN] = useState(0), [colpo, setColpo] = useState(null), [resta, setResta] = useState(TEMPO_S * 1000);
  const rec = arenaGet().rec;
  const finisci = () => {
    if (finito.current) return; finito.current = true; clearTimeout(dopo.current);
    arenaSet(a => ({ rec: Object.assign({}, a.rec, { tm: Math.max(a.rec.tm, giuste.current), tmn: a.rec.tmn + 1 }) }));
    setColpo(null); setVista(V_FINE);
  };
  useEffect(() => {
    if (vista !== V_GIOCO) return undefined;
    const h = setInterval(() => { if (fermoA.current != null) return; const r = fineA.current - Date.now(); setResta(Math.max(0, r)); if (r <= 0) finisci(); }, 100);
    // app in secondo piano: il tempo si ferma e riparte al ritorno
    const vis = () => { if (document.hidden) { if (fermoA.current == null) fermoA.current = fineA.current - Date.now(); } else if (fermoA.current != null) { fineA.current = Date.now() + fermoA.current; fermoA.current = null; } };
    document.addEventListener('visibilitychange', vis);
    return () => { clearInterval(h); document.removeEventListener('visibilitychange', vis); };
  }, [vista]);
  useEffect(() => () => clearTimeout(dopo.current), []);
  const parti = () => { viste.current.clear(); sbagli.current = []; giuste.current = 0; blocco.current = false; finito.current = false; fermoA.current = null; prima.current = arenaGet().rec.tm;
    setOkN(0); setColpo(null); setResta(TEMPO_S * 1000); setQ(tempoDomanda(viste.current, null)); fineA.current = Date.now() + TEMPO_S * 1000; setVista(V_GIOCO); };
  const tocco = k => {
    if (blocco.current || finito.current || !q) return; blocco.current = true;
    const ok = k === q.ans; giocata(ok); setColpo({ k, ok });
    if (ok) { giuste.current++; setOkN(giuste.current); addXp(2); } else { fineA.current -= TEMPO_MULTA * 1000; sbagli.current.push({ q, sel: k }); }
    dopo.current = setTimeout(() => { if (finito.current) return; blocco.current = false; setColpo(null); setQ(tempoDomanda(viste.current, q.tipo)); }, ok ? 240 : 700);
  };
  if (vista === V_REGOLE) return html`<${RegoleGioco} nav=${nav} bg=${T_AZ} pose="sfida" sopra="Sfide" title="Contro il tempo"
    numeri=${[['Tempo', `${TEMPO_S} secondi`], ['Ogni errore', `−${TEMPO_MULTA} secondi`], ['Il tuo record', rec.tmn ? rec.tm : 'Ancora nessuno']]}
    righe=${[[Zap, 'Tocchi la risposta e passi subito alla prossima: niente «Controlla».'], [Lightbulb, 'Gli errori li rivedi alla fine, con la spiegazione.']]}
    vai="Via!" onVai=${parti} nota="Il tempo parte subito."/>`;
  if (vista === V_FINE) {
    const record = giuste.current > prima.current, err = sbagli.current;
    return html`<${FineGioco} nav=${nav} bg=${AZ} pose=${record ? 'festeggia' : giuste.current >= 5 ? 'occhiolino' : 'pensa'} title=${record ? 'Nuovo record!' : 'Tempo scaduto'}
      testo=${record ? (prima.current > 0 ? `Prima il tuo record era ${prima.current}.` : 'È la tua prima partita: da adesso è il numero da battere.') : giuste.current === 0 ? 'Nessuna risposta giusta: tirare a caso costa tre secondi ogni volta. Riprova con calma.' : `Il tuo record resta ${arenaGet().rec.tm}.`}
      sx=${['Risposte giuste', giuste.current]} dx=${['Errori', err.length]}
      sotto=${err.length > 0 && html`<div class="o-col" style="gap:10px;width:100%;margin-top:20px"><h2 class="o-h2" style="text-align:left">Da rivedere</h2>${err.slice(0, 12).map((x, k) => html`<${ErroreVisto} key=${k} x=${x}/>`)}</div>`}
      foot=${html`<${Btn} cls="lg" bg="#fff" onClick=${parti}>Gioca ancora<//>${tornaSfide(nav)}`}/>`;
  }
  if (!q) return null;
  const secs = Math.ceil(resta / 1000), poco = resta <= 10000, corta = q.q.length <= 90 && q.q.indexOf('\n') < 0 && !/\\\(|\$\$/.test(q.q);
  const big = q.options.every(o => String(o).length <= 14);
  return html`<${Flow} top=${html`<${TopBar} onClose=${finisci}
      mid=${html`<div class="o-grow o-rowf" style="gap:10px"><div class="o-bar o-grow" role="timer" aria-label=${`Secondi rimasti: ${secs}`} style="height:14px"><i style=${{ width: clamp(resta / (TEMPO_S * 10), 0, 100) + '%', background: poco ? ROSA : MENTA, transition: 'width .1s linear' }}></i></div>
        <span class="o-mono" style=${{ flex: 'none', minWidth: 34, textAlign: 'right', fontSize: 17, fontWeight: 600, color: INK }}>${secs}</span></div>`}
      right=${html`<span style="flex:none;padding:2px 10px;background:${GIALLO};border:2px solid ${INK};border-radius:999px;font-size:15px;line-height:20px;font-weight:800" aria-label=${`Risposte giuste: ${okN}`}>${okN}</span>`}/>`}>
    <div class="o-pad" style="padding-top:18px;padding-bottom:24px">
      <div style="min-height:24px">${colpo && !colpo.ok && html`<span class="o-pop" style="display:inline-block;padding:1px 10px;background:${ROSA};border:2px solid ${INK};border-radius:999px;font-size:13px;line-height:18px;font-weight:800">−${TEMPO_MULTA} secondi</span>`}</div>
      <div style="margin-top:6px;min-height:96px">${corta ? html`<h1 class="o-q" lang=${q.lang}>${q.q}</h1>` : html`<${Rich} text=${q.q} cls="q" lang=${q.lang}/>`}</div>
      <div class="o-col" style="gap:10px;margin-top:16px">${q.options.map((o, k) => html`<${Opt} key=${k} letter=${L3[k]} text=${o} big=${big} lang=${q.lang}
        state=${colpo ? (k === q.ans ? 'ok' : k === colpo.k ? 'ko' : 'dim') : ''} disabled=${!!colpo} onClick=${() => tocco(k)}/>`)}</div>
    </div><//>`;
}

// =====================================================================================================
// I TROFEI: dodici traguardi, calcolati da quello che è già salvato
// =====================================================================================================
function trofei() {
  const a = arenaGet(), r = a.rec, serie = serieStato().best, labs = aObj(s2get().labs);
  const pieno = Object.keys(labs).some(k => labStato(k).best >= LAB_N);
  return [
    { I: CalendarDays, n: 'Primo giorno', come: 'Gioca una sfida del giorno.', ok: r.gn >= 1 },
    { I: Repeat, n: 'Sette di fila', come: 'Fai la sfida del giorno per sette giorni di fila.', ok: a.fila.best >= 7 },
    { I: Star, n: 'Giornata perfetta', come: 'Fai sette su sette nella sfida del giorno.', ok: r.g >= GIORNO_N },
    { I: Tent, n: 'Campo alto', come: `Nella scalata, porta a casa almeno ${eur0(10000)}.`, ok: r.ca >= 10000 },
    { I: Mountain, n: 'In vetta', come: 'Arriva in cima alla scalata.', ok: r.cav >= 1 },
    { I: Timer, n: 'Dieci al minuto', come: 'Fai 10 risposte giuste in Contro il tempo.', ok: r.tm >= 10 },
    { I: Zap, n: 'Quindici al minuto', come: 'Fai 15 risposte giuste in Contro il tempo.', ok: r.tm >= 15 },
    { I: TrendingUp, n: 'Serie da 10', come: 'Arriva a 10 risposte giuste nella Serie.', ok: serie >= 10 },
    { I: Crown, n: 'Serie da 25', come: 'Arriva a 25 risposte giuste nella Serie.', ok: serie >= 25 },
    { I: Medal, n: 'Quizzone d\'oro', come: 'Fai almeno 18 su 20 nel quizzone.', ok: r.w >= 18 },
    { I: Send, n: 'Sfida vinta', come: 'Vinci una sfida a distanza.', ok: r.lv >= 1 },
    { I: Dumbbell, n: 'Otto su otto', come: 'Fai tutti giusti un giro della palestra dei conti.', ok: pieno }
  ];
}
function Trofei({ nav }) {
  const tr = trofei();
  return html`<div style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:16px 8px;margin-top:12px">${tr.map(t => html`<button key=${t.n} type="button" class="o-col" style="align-items:center;gap:6px" onClick=${() => nav.toast(t.ok ? `${t.n}: preso. ${t.come}` : `${t.n}. ${t.come}`)} aria-label=${t.ok ? `${t.n}: preso` : `${t.n}: da prendere`}>
    <span style=${{ width: 58, height: 58, flex: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center', borderRadius: '50%', border: t.ok ? `2.5px solid ${INK}` : `2.5px dashed ${DIM}`, background: t.ok ? GIALLO : '#fff', boxShadow: t.ok ? `3px 3px 0 ${INK}` : 'none', color: t.ok ? INK : DIM }}>${Ico(t.I, 26, 2.2)}</span>
    <span style=${{ fontSize: 12, lineHeight: '15px', fontWeight: 700, textAlign: 'center', color: t.ok ? INK : DIMT, overflowWrap: 'anywhere' }}>${t.n}</span></button>`)}</div>`;
}
