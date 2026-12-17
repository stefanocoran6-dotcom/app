// Eseguire con Node da qualunque cartella. Solo il rendering matematico richiede KaTeX.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { runInNewContext } from 'node:vm';
import { catalogo84 } from './dati.mjs';

const corso84 = catalogo84();
const sorgenti = ['motore.js', 'calcoli.js', 'modelli.js', '../testo.js'];
const codice = sorgenti.map(file => readFileSync(new URL(file, import.meta.url), 'utf8')).join('\n');
const {
  laboratori84, sposta84, leggi84, voto84, n84, inChiaro82, ordine84, registra84,
  giudizio84, visibili84, prossimo84, perId84, aree84, gruppi84
} = runInNewContext(codice + `
;({laboratori84, sposta84, leggi84, voto84, n84, inChiaro82, ordine84, registra84,
   giudizio84, visibili84, prossimo84, perId84, aree84, gruppi84})`, { corso84 });

const require = createRequire(import.meta.url);
let katex;
try { require.resolve('katex'); katex = require('katex'); }
catch (err) { if (err.code !== 'MODULE_NOT_FOUND' || !err.message.startsWith("Cannot find module 'katex'")) throw err; }

const formule = new Set();
let confronti = 0, erroreMax = 0, estrazioni = 0;
function vicino(valore, atteso, motivo) {
  const scarto = Math.abs(valore - atteso);
  assert.ok(Number.isFinite(valore) && scarto < 1e-8, motivo + ' · ottenuto ' + valore + ', atteso ' + atteso);
  erroreMax = Math.max(erroreMax, scarto);
  confronti++;
}
function formula(tex) {
  const testo = inChiaro82(tex);
  assert.ok(testo.length > 2);
  assert.doesNotMatch(testo, /[\\{}]|undefined|NaN|Infinity|(?:frac|cdot|lceil|rceil|approx|quad)/);
  for (const [comando, segno] of [['frac','÷'], ['lceil','⌈'], ['rceil','⌉'], ['approx','≈'], ['cdot','·'], ['mu','μ'], ['sigma','σ']]) {
    if (tex.includes('\\' + comando)) assert.ok(testo.includes(segno), testo);
  }
  if (katex && !formule.has(tex)) {
    assert.match(katex.renderToString(tex, {throwOnError:true, strict:'error'}), /class="katex"/);
  }
  formule.add(tex);
  return testo;
}

for (const [testo, atteso] of [['−10,75',-10.75],['  +.25 ',.25],['-,7',-.7],['0',0],['-5.01',-5.01]]) {
  assert.equal(leggi84(testo), atteso);
}
for (const testo of ['', ' ', null, undefined, '5%', '1 234', '1.234,5', '−', 'NaN', 'Infinity', '1e3', '--1', '1,2.3', '9'.repeat(310)]) {
  assert.equal(leggi84(testo), null);
  assert.equal(voto84(testo, {y:0,dec:2}), false);
}
for (const segno of [-1,1]) {
  const e = {y:segno*1.005, dec:2};
  assert.ok(voto84(String(segno*1.01), e));
  assert.ok(!voto84(String(segno), e));
}

// Secondi momenti grezzi. Nessuno scarto dalla media nella stima di V e C.
function momenti({p,x,y}, m) {
  const s = p[0]+p[1]+p[2];
  const attesa = (a,b=[1,1,1]) => p.reduce((tot,w,i)=>tot+w*a[i]*b[i],0)/s;
  const mx = attesa(x), my = attesa(y);
  const vx = attesa(x,x)-mx*mx, vy = attesa(y,y)-my*my, cov = attesa(x,y)-mx*my;
  assert.ok(vx >= 0 && vy >= 0 && cov*cov <= vx*vy + 1e-8);
  assert.equal(m.table.rows[3][1], (100-s)+'%');
  const grafico = p.map((w,i)=>w*(x[i]-mx)*(y[i]-my)/s);
  return {valori:[...p.map(w=>100*w/s),mx,my,vx,vy,cov],grafico};
}

// Ricostruzione delle estrazioni con interi esatti, poi ordinamento delle perdite individuali.
function rischio({e,sigma,media,p,seed,n,coda}, m) {
  const storico = [12,-17,1,4,-9,16,-3,18,0,-12,6,-8,11,-4,9,-6,3,-14,8,10*coda];
  const livelli = [-10,3,18,45], frequenze = [0,0,0,0], simulati = [];
  const modulo = 2n**32n;
  let stato = BigInt(seed);
  const soglie = [45,80,100-p,100].map(t=>BigInt(t)*modulo);
  for (let j=0; j<n; j++) {
    stato = (1664525n*stato+1013904223n) % modulo;
    const classe = soglie.findIndex(t=>stato*100n<t);
    frequenze[classe]++;
    simulati.push(livelli[classe]);
  }
  estrazioni += n;
  for (let i=0; i<4; i++) {
    const [liv, prob, giorni] = m.table.rows[i];
    assert.equal(parseFloat(liv.replace(',','.')), livelli[i]/10);
    assert.equal(prob, [45,35,20-p,p][i]+'%');
    assert.equal(giorni, frequenze[i]);
  }
  const rango = a => a.length-Math.floor(a.length/20);
  const var95 = a => a.sort((x,y)=>x-y)[rango(a)-1]*e/1000;
  const normale = e*media/100 + e*sigma*1644854/100000000;
  const grafico = [var95(storico), normale, var95(simulati)];
  return {valori:[rango(storico),grafico[0],normale,rango(simulati),grafico[2]],grafico};
}

// Ricostruzione dei due portafogli in centesimi, incluse le quantità non comprate.
function scostamento({q,a,p,b,z,f}) {
  const [inizio,medio,fine] = [p,b,z].map(x=>Math.round(x*100));
  const teorico = q*fine-q*inizio;
  const reale = a*fine-a*medio-100*f;
  const costo = teorico-reale;
  const eseguiti = (a*medio-a*inizio)/100;
  const mancanti = (teorico-a*(fine-inizio))/100;
  return {valori:[eseguiti,mancanti,costo/100,10000*costo/(q*inizio)],grafico:[eseguiti,mancanti,f]};
}

function rendita({i,ric,c,serv,k,vincolo}, m) {
  const t = k/100, fattore = t ? (1-(1+t)**-2)/t : 2;
  const dscr = ric/serv-c/serv, minimo = ric + (vincolo-dscr)*serv;
  const van = (ric-c)*fattore-i;
  assert.equal(m.lettura.includes('vincolo è rispettato'), ric >= minimo-1e-9);
  return {valori:[ric-c,dscr,minimo,van],grafico:[ric,minimo]};
}

function patrimonio({l,r,s,h,b,q,f}) {
  const saldo = l-(l-s)*h/100, reddito = r-r*b/100;
  return {valori:[saldo,reddito,saldo+reddito-q-f],grafico:[saldo,q+f-reddito]};
}

const riferimenti = {'I-006.3':momenti,'II-041.3':rischio,'PM-007.7':scostamento,
  'MP-007.4':rendita,'PW-006.3':patrimonio};
function verifica(id, dati, titolo) {
  const modello = laboratori84[id].fn(dati);
  const {valori,grafico} = riferimenti[id](dati,modello);
  assert.equal(modello.entries.length,valori.length);
  assert.equal(modello.labels.length,grafico.length);
  assert.equal(modello.chart[0].length,grafico.length+1);
  grafico.forEach((v,i)=>vicino(modello.chart[0][i+1],v,titolo+' · grafico'));
  modello.entries.forEach((e,i)=>{
    const nome = titolo+' · '+e.nome;
    const v = valori[i], dec = id==='II-041.3' && [0,3].includes(i) ? 0 : 2;
    vicino(e.y,v,nome);
    assert.equal(e.dec,dec);
    const risp = v.toFixed(dec);
    vicino(leggi84(n84(e.y,dec)),Number(risp),nome+' · numero mostrato');
    for (const testo of [String(v),risp,risp.replace('.',',').replace('-','−'),n84(e.y,dec)]) {
      assert.ok(voto84(testo,e),nome+' · rifiutato '+testo);
    }
    assert.ok(!voto84(String(Number(risp)+10**-dec),e),nome);
    if (Number(risp)!==0) assert.ok(!voto84(String(-Number(risp)),e),nome);
    const testo = formula(e.tex);
    const esito = testo.split(/[=≈]/).at(-1).trim();
    vicino(leggi84(esito),testo.includes('≈') ? Number(risp) : v,nome+' · risultato nella formula');
  });
  return valori.length;
}

let esempi = 0, prove = 0, cursori = 0, posizioni = 0, risultati = 0;
assert.deepEqual(Object.keys(laboratori84).sort(),Object.keys(riferimenti).sort());
for (const [id,l] of Object.entries(laboratori84)) {
  assert.equal(perId84.get(id).c,l.code);
  assert.equal(l.prove.length,3);
  for (const [,,tex] of l.passi) formula(tex);
  esempi += verifica(id,l.esempio,id+' · esempio');
  l.prove.forEach((d,i)=>{prove += verifica(id,d,id+' · prova '+(i+1));});
  const originale = JSON.stringify(l.esempio);
  const prima = posizioni;
  for (const [k,label,min,max,passo] of l.leve) {
    cursori++;
    const passi = Math.round((max-min)/passo);
    assert.ok(passi>0 && Math.abs(min+passi*passo-max)<1e-8);
    for (let j=0; j<=passi; j++) {
      const v = Number((min+j*passo).toFixed(8));
      const d = sposta84(l.esempio,k,v);
      const atteso = JSON.parse(originale);
      const [chiave,i] = k.split('.');
      if (i===undefined) atteso[chiave]=v;
      else atteso[chiave][i]=v;
      assert.equal(JSON.stringify(d),JSON.stringify(atteso));
      assert.equal(JSON.stringify(l.esempio),originale);
      risultati += verifica(id,d,id+' · '+label+' '+v);
      posizioni++;
    }
  }
  console.log(id+' · '+l.leve.length+(l.leve.length===1?' cursore, ':' cursori, ')+(posizioni-prima)+' posizioni');
}
assert.equal(esempi,24);
assert.equal(prove,72);
const famiglia = laboratori84['PW-006.3'];
const [,,min,max,passo] = famiglia.leve.find(([k])=>k==='s');
assert.ok(min<=37.5 && max>=37.5 && Number.isInteger((37.5-min)/passo));
for (const dati of [{s:37.5},{s:10,b:15,h:55}]) {
  const d = {...famiglia.esempio,...dati};
  verifica('PW-006.3',d,'Pareggio');
  assert.match(famiglia.fn(d).lettura,/senza margine/);
}
console.log(esempi+' valori di esempio, '+prove+' valori delle prove, '+cursori+' cursori, '+posizioni+' posizioni, '+risultati+' risultati, 2 pareggi');
console.log(confronti+' confronti numerici, scarto massimo '+erroreMax+', '+estrazioni+' estrazioni simulate');
console.log(formule.size+' formule distinte in testo, '+(katex?'tutte verificate con KaTeX':'KaTeX assente, rendering facoltativo saltato'));

// Tutti gli ID, comprese le possibili corrispondenze parziali fra i livelli I, II e III.
const {corsi} = corso84;
const casi = [...corso84.casi,...corso84.critiche];
const ora = new Date(2027,2,27,15).getTime();
const ids = a=>Array.from(a,x=>x.id);
const posCorrette = [0,0,0];
for (const x of casi) {
  if(x.g==='R'){
    assert.deepEqual(ids(visibili84({}, {testo:x.id},ora)),[x.id]);
    assert.ok(x.indizio&&x.limite&&x.soluzione&&x.q&&x.focus);
    const tent=registra84(null,'indizio',null,ora);
    assert.ok(tent.indizi===1 && tent.liberi===0 && tent.scelta===null);
    assert.deepEqual(ids(visibili84({[x.id]:tent},{stato:'indizi'},ora)),[x.id]);
    continue;
  }
  const ordini = new Set();
  for (let turno=0; turno<6; turno++) {
    const ordine = ordine84(x.id,turno);
    assert.deepEqual([...ordine].sort(),[0,1,2]);
    assert.deepEqual(ordine,ordine84(x.id,turno));
    assert.deepEqual(ordine,ordine84(x.id,turno+6));
    if (turno===0) posCorrette[ordine.indexOf(0)]++;
    ordini.add(ordine.join(''));
  }
  assert.equal(ordini.size,6);
  assert.deepEqual(ids(visibili84({}, {testo:' '+x.id.toLowerCase()+' '},ora)),[x.id]);
  const altro = prossimo84({},x);
  if (casi.some(y=>y.c===x.c && y.id!==x.id)) {
    assert.equal(altro?.c,x.c,x.id);
    assert.notEqual(altro.id,x.id);
  } else assert.equal(altro,undefined);
}
assert.ok(posCorrette.every(v=>v>0));
for (const [campo,elenco,leggi] of [
  ['area',Object.keys(aree84),x=>corsi[x.c][1]],
  ['codice',Object.keys(corsi),x=>x.c],
  ['gruppo',Object.keys(gruppi84),x=>x.g],
  ['lezione',new Set(casi.map(x=>x.k)),x=>x.k]
]) {
  for (const voce of elenco) {
    const a = visibili84({}, {[campo]:voce},ora);
    assert.ok(a.length>0,voce);
    assert.deepEqual(ids(a),ids(casi.filter(x=>leggi(x)===voce)));
  }
}
assert.ok(ids(visibili84({}, {testo:'PROBABILITA CONDIZIONATA',gruppo:'I',codice:'Nu1'},ora)).includes('I-006.3'));

for (const modo of ['libero','opzioni']) {
  let r;
  const libero = modo==='libero';
  const giorni = libero ? [1,3,7,14,30,60,60] : [1,3,3,3,3,3,3];
  for (const [i,g] of giorni.entries()) {
    const t = r?.quando ?? ora;
    const consegna = registra84(r,modo,0,t);
    assert.equal(consegna.passoPrima,r?.passo??-1);
    r = giudizio84(consegna,2,t);
    const data = new Date(t);
    const attesa = new Date(data.getFullYear(),data.getMonth(),data.getDate()+g);
    assert.equal(r.quando,+attesa);
    assert.equal(r.tot,i+1);
    assert.equal(r.giuste,libero?0:i+1);
    assert.equal(r.liberi,libero?i+1:0);
  }
  assert.equal(giudizio84(registra84(r,modo,0,ora),1,ora).passo,0);
  assert.equal(giudizio84(registra84(r,'opzioni',2,ora),2,ora).passo,0);
}
const [a,b,c,d] = ids(casi);
const registro = {
  [a]:registra84(null,'libero',null,ora),
  [b]:giudizio84(registra84(null,'opzioni',1,ora),2,ora),
  [c]:giudizio84(registra84(null,'libero',null,ora),0,ora),
  [d]:giudizio84(registra84(null,'opzioni',0,ora),2,ora)
};
for (const [stato,attesi] of Object.entries({
  nuovi:ids(casi.slice(4)), oggi:[], errori:[b,c], rec:[a], liberi:[a,c], assistiti:[b,d]
})) assert.deepEqual(ids(visibili84(registro,{stato},ora)),attesi);
assert.deepEqual(ids(visibili84(registro,{stato:'oggi'},registro[b].quando)),[b,c,d]);
console.log(corso84.critiche.length+' correzioni, '+corso84.casi.length+' casi, '+(6*corso84.casi.length)+' ordini, risposte corrette al primo giro A/B/C '+posCorrette.join('/'));
console.log('Filtri e calendario di ripasso verificati. Tutti i controlli superati.');
