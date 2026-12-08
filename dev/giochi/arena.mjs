// Collaudo delle gare dell'arena (dev/ordine/p47_arena.js) sui due file che escono dalla costruzione: ordine.js e ordine_en.js.
// Controlla che un telefono italiano e uno inglese vedano le stesse domande dallo stesso seme (la sfida del giorno, il quizzone,
// la sfida a distanza), che le liste abbiano la forma giusta, che il link di una sfida scritto male non passi e che le regole della scalata siano le stesse.
// Serve perché la versione inglese nasce traducendo le stringhe del codice: una parola interna tradotta per sbaglio cambierebbe
// il seme o un filtro senza dare nessun errore. Lo lancia dev/ordine/build.sh a ogni costruzione; deve finire con «guai 0».
// Uso: node dev/giochi/arena.mjs
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', '..');
let guai = 0; const no = m => { guai++; if (guai <= 12) console.log('  NO  ' + m); };
function pezzo(testo, da, a, nome) { const i = testo.indexOf(da), j = i < 0 ? -1 : testo.indexOf(a, i + da.length); if (i < 0 || j < 0) throw new Error(`${nome}: non trovo il pezzo che comincia con «${da.slice(0, 40)}»`); return testo.slice(i, j); }
function carica(file, lang, cur) {
  const t = fs.readFileSync(path.join(ROOT, file), 'utf8');
  const motore = pezzo(t, 'const GEN = (() => {', '\n})();', file) + '\n})();';
  const costanti = pezzo(t, 'const ARENA_V', '// ---- quello che resta salvato', file);
  const domande = pezzo(t, 'const semeDa', '// ---- la sfida a distanza viaggia', file);
  const link = pezzo(t, 'const RE_GARA', 'const garaLink', file);
  const palestra = pezzo(t, 'const labDi', 'const labTipi', file), tempo = pezzo(t, 'const TEMPO_CONTI', '\n', file);
  const api = new Function('LANG', 'CUR', `${motore}\n${costanti}\n${domande}\n${link}\nreturn { GEN, giornoDomande, quizDomande, linkDomande, garaTesto, garaLeggi, garaId, nomePulito, GIORNO_N, QUIZ_N, LINK_N, GIORNO_LIV, SCALATA: { n: SCALATA_N, c0: SCALATA_C0, resa: SCALATA_RESA, blocco: SCALATA_BLOCCO, campo: SCALATA_CAMPO, premio: SCALATA_PREMIO } };`)(lang, cur);
  return Object.assign(api, { palestra, tempo, modi: (t.match(/'a_[a-z]+'/g) || []).sort().join(' ') });
}
const IT = carica('ordine.js', 'it', '€'), EN = carica('ordine_en.js', 'en', '$');
const uguali = (a, b) => JSON.stringify(a) === JSON.stringify(b);
const giorno = k => new Date(Date.UTC(2026, 0, 1) + k * 864e5).toISOString().slice(0, 10);

// 1. i nomi interni sono gli stessi nei due file
if (IT.palestra !== EN.palestra) no('le stanze della palestra (PALESTRA) sono diverse tra italiano e inglese');
if (IT.tempo !== EN.tempo) no('i conti di «Contro il tempo» (TEMPO_CONTI) sono diversi tra italiano e inglese');
if (IT.modi !== EN.modi || !/'a_giorno'/.test(IT.modi)) no('i nomi dei giochi (a_giorno, a_quiz…) sono diversi tra italiano e inglese');

// 2. la sfida del giorno: per ogni data le stesse domande, sette, dalla facile alla difficile, tutte diverse, nessuna da laboratorio
const GIORNI = 730, usati = new Set();
for (let k = 0; k < GIORNI; k++) {
  const d = giorno(k), a = IT.giornoDomande(d), b = EN.giornoDomande(d);
  if (!uguali(a, b)) no(`sfida del giorno ${d}: italiano e inglese non hanno le stesse domande`);
  if (a.length !== IT.GIORNO_N || a.map(N => N.liv).join('') !== IT.GIORNO_LIV.join('')) no(`sfida del giorno ${d}: numero o livelli sbagliati`);
  if (new Set(a.map(N => IT.GEN.impronta(N))).size !== a.length || new Set(a.map(N => N.t)).size !== a.length) no(`sfida del giorno ${d}: una domanda o un tipo si ripete`);
  if (a.some(N => IT.GEN.tipi.find(t => t.id === N.t).lab)) no(`sfida del giorno ${d}: c'è una domanda da laboratorio`);
  a.forEach((N, i) => { usati.add(N.t); const x = IT.garaTesto(N), y = EN.garaTesto(b[i] || N);
    if (x.ans !== y.ans || x.options.length !== 3 || y.options.length !== 3 || new Set(x.options).size !== 3) no(`sfida del giorno ${d}, domanda ${i + 1}: risposte non valide o giusta in un altro posto in inglese`); });
  if (k > 0 && uguali(a, IT.giornoDomande(giorno(k - 1)))) no(`sfida del giorno ${d}: uguale a quella del giorno prima`);
}
const senzaLab = IT.GEN.tipi.filter(t => !t.lab).length;
if (usati.size !== senzaLab) no(`sfida del giorno: in ${GIORNI} giorni escono ${usati.size} tipi su ${senzaLab}`);

// 3. il quizzone: per ogni settimana le stesse domande, una per tipo, in ordine di difficoltà
const SETTIMANE = 160;
for (let k = 0; k < SETTIMANE; k++) {
  const d = giorno(4 + k * 7), a = IT.quizDomande(d), b = EN.quizDomande(d);
  if (!uguali(a, b)) no(`quizzone ${d}: italiano e inglese non hanno le stesse domande`);
  if (a.length !== Math.min(IT.QUIZ_N, senzaLab) || new Set(a.map(N => N.t)).size !== a.length || a.some((N, i) => i && N.liv < a[i - 1].liv)) no(`quizzone ${d}: numero, tipi ripetuti o ordine sbagliato`);
  if (new Set(a.map(N => IT.GEN.impronta(N))).size !== a.length) no(`quizzone ${d}: una domanda si ripete`);
}

// 4. la sfida a distanza: dallo stesso tipo e seme le stesse domande; «solo conti» ha solo conti, «solo cultura» solo fatti
const SEMI = 1500;
for (let k = 0; k < SEMI; k++) {
  const seme = Math.imul(k + 1, 2654435761) >>> 0;
  for (const c of ['m', 'c', 'f']) {
    const a = IT.linkDomande(c, seme), b = EN.linkDomande(c, seme);
    if (!uguali(a, b)) no(`sfida a distanza ${c}${seme.toString(36)}: italiano e inglese non hanno le stesse domande`);
    if (a.length !== IT.LINK_N || new Set(a.map(N => IT.GEN.impronta(N))).size !== a.length) no(`sfida a distanza ${c}${seme.toString(36)}: numero sbagliato o domanda ripetuta`);
    if ((c === 'c' && a.some(N => N.fam !== 'calcolo')) || (c === 'f' && a.some(N => N.fam !== 'fatti'))) no(`sfida a distanza ${c}${seme.toString(36)}: tipo di domande sbagliato`);
  }
}

// 5. il link: passa solo la forma esatta, con i numeri nei loro limiti; il nome resta testo semplice e corto
const BUONI = [['#gara=1m1.0.0.', { mix: 'm', seme: 1, ok: 0, secs: 0, nome: '' }], ['#gara=1c1z141z3.7.86400.Anna', { mix: 'c', seme: 4294967295, ok: 7, secs: 86400, nome: 'Anna' }],
  ['#gara=1fzz.3.95.' + encodeURIComponent('Maria Lùcia'), { mix: 'f', seme: 1295, ok: 3, secs: 95, nome: 'Maria Lùcia' }], ['#gara=1m5.2.10.' + encodeURIComponent('<b>Ugo</b> & "x"'), { mix: 'm', seme: 5, ok: 2, secs: 10, nome: 'bUgob x' }],
  ['#gara=1m5.2.10.' + encodeURIComponent('abcdefghijklmnopqrstuvwxyz'), { mix: 'm', seme: 5, ok: 2, secs: 10, nome: 'abcdefghijklmnop' }], ['#gara=1m5.2.10.%E0%A4%A', { mix: 'm', seme: 5, ok: 2, secs: 10, nome: '' }]];
const CATTIVI = ['', '#gara=', '#gara=1m1.8.5.A', '#gara=1x1.3.5.A', '#gara=2m1.3.5.A', '#gara=1m1z141z4.3.5.A', '#gara=1mzzzzzzzz.3.5.A', '#gara=1m1.3.86401.A', '#gara=1m1.-3.5.A', '#gara=1m1.3.5', '#gara=1m1.3.5.A#b', '#gara=1m1.3.5.A?b=1',
  '#gara=1m1.3.5.a/b', '#gara=1m1.3.5.a b', '#gara=1m1.3.5.' + 'a'.repeat(145), '#gara=1M1.3.5.A', '#gara=1m.3.5.A', '#gara=1m1.3.5.A\n', ' #gara=1m1.3.5.A', '#sfida=ABCDEF', '#gara=1m1..5.A', '#gara=1m1.3.5.5.A.B/'];
for (const X of [IT, EN]) {
  BUONI.forEach(([h, v]) => { if (!uguali(X.garaLeggi(h), v)) no(`link buono letto male: ${h} → ${JSON.stringify(X.garaLeggi(h))}`); });
  CATTIVI.forEach(h => { if (X.garaLeggi(h) !== null) no(`link scritto male accettato: ${JSON.stringify(h)}`); });
  if (X.garaId('c', 4294967295) !== 'c1z141z3' || X.nomePulito('  Zoë   D\'Amico-Rossi 3º!! ') !== 'Zoë D\'Amico-Ross') no('garaId o nomePulito non danno il risultato atteso');
}

// 6. la scalata: le stesse regole nei due file, numeri che stanno insieme, e in ogni livello abbastanza tipi di domanda da non doverne ripetere uno due volte di fila
const SC = IT.SCALATA;
if (!uguali(SC, EN.SCALATA)) no('le regole della scalata sono diverse tra italiano e inglese');
if (SC.n !== SC.resa.length * SC.blocco || SC.blocco % SC.campo !== 0 || SC.resa.length !== 3 || !(SC.premio > 0 && SC.premio < 1) || !(SC.c0 > 0) || SC.resa.some((r, i) => !(r > 0) || (i && r <= SC.resa[i - 1]))) no('i numeri della scalata non stanno insieme (domande, blocchi, campi, rendimenti crescenti, premio della copertura)');
let vetta = SC.c0; for (let k = 0; k < SC.n; k++) vetta = Math.round(vetta * (1 + SC.resa[Math.min(SC.resa.length - 1, Math.floor(k / SC.blocco))]));
for (let liv = 1; liv <= 3; liv++) { const n = IT.GEN.tipi.filter(t => t.liv === liv && !t.lab).length; if (n < 2) no(`scalata: al livello ${liv} ci sono solo ${n} tipi di domanda senza laboratorio (ne servono almeno 2)`); }
console.log(`arena: giorni ${GIORNI} · settimane ${SETTIMANE} · sfide a distanza ${SEMI * 3} · link provati ${(BUONI.length + CATTIVI.length) * 2} · scalata ${SC.n} domande, in vetta ${vetta} · guai ${guai}`);
process.exit(guai ? 1 : 0);
