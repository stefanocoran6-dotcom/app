// Dalla radice del progetto, dopo node sfide/prepara-sito.mjs.
// node dev/v82/impara/test-percorsi.mjs
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';

const leggi=f=>readFileSync(new URL(f,import.meta.url),'utf8');
const sito=f=>leggi('../../../sfide/sito/'+f);
const sha=s=>createHash('sha256').update(s).digest('hex');
const archivio=new Map();
const raw={
 getItem:k=>archivio.get(k)??null,setItem:(k,v)=>archivio.set(k,String(v)),
 removeItem:k=>archivio.delete(k),key:i=>[...archivio.keys()][i]??null,
 get length(){return archivio.size}
};
const localStorage=vm.runInNewContext(sito('storage82.js').replaceAll('export const','const')+'\nlocalStorage',{window:{localStorage:raw}});
const env={assert,console,sha,localStorage,URL,setTimeout,clearTimeout,
 navigator:{language:'it-IT'},location:{hostname:'localhost',origin:'http://localhost',pathname:'/'},
 React:{useSyncExternalStore:(_,get)=>get(),createElement:(type,props,...kids)=>({type,props,kids})}};
const codice=sito('ordine.js').replace(/^import .*? from '\.\/.*?';$/gm,'').replace(/^import\s+([^;]*?)\s+from '(react|lucide-react)';/gm,(_,decl)=>{
 for(const item of decl.match(/{([\s\S]+)}/)[1].split(','))env[item.trim().split(/\s+as\s+/).pop()]=()=>{};
 return '';
}).replace(/^export function /gm,'function ');
// Scheda espansa. La gestione delle risposte usa il vero stato locale dell’app.
env.useState=()=>[true,()=>{}];
vm.runInNewContext(codice+'\n('+verifica.toString()+')()',env,{filename:'ordine.js'});

function verifica(){
 K={flShuffle:a=>a,albumLoad:()=>({}),losProgress:[]};
 // Quadro del 24 dicembre: rispetto al 22 ci sono in più solo le sette stanze «nuova:» di Nu1-2 (togliendole la firma torna quella di prima, c8b9de56…).
 // Rispetto al 17 cambiano solo Ba1, Ba2 e Nu1, con le lezioni nuove (dev/v82/nuove). Include l'ordine dei passi in ciascun
 // capitolo, i riferimenti dei segnalibri e tutti gli abbinamenti caso-lezione.
 // Quadro del 25 dicembre: rispetto alla firma ed94a8c0… (1794 passi) cambia solo Az2-2, che ha quattro stanze «nuova:» in più; le due lezioni di prima tengono il loro identificativo.
 // Quadro del 28 dicembre: con la mappa degli argomenti nascono due corsi tutti nuovi e nove lezioni in fondo a tre capitoli di Ba1. Tolti quelli, la firma deve
 // restare la stessa: così chi ha già studiato ritrova ogni passo, ogni segnalibro e ogni caso dov'era.
 const natiConLaMappa=['So1','Pi1'],nateInBa1=mappa().corsi.Ba1.caps.flatMap(sezione91).filter(e=>e.nuova?.id.startsWith('nuova-Ba1-'));
 assert.equal(nateInBa1.length,9);assert.ok(nateInBa1.every(e=>!e.nuova.chiavi.length),'Una lezione nata con la mappa non prende il posto di una di prima');
 const corsi=Object.keys(mappa().corsi).sort();
 const traccia=corsi.filter(k=>!natiConLaMappa.includes(k)).map(k=>[k,mappa().corsi[k].caps.map(x=>[
  x.n,x.u.id,unitLessons(x.u).map(l=>l.key),
  sezione91(x).filter(e=>!nateInBa1.includes(e)).map(e=>[e.id,e.key,e.screen,e.params.id])
 ])]);
 const casi=tutte84.filter(x=>!natiConLaMappa.some(k=>x.k.startsWith('studio-'+k+'-'))).map(x=>[x.id,x.k]).sort();
 const impronta=sha(JSON.stringify({traccia,casi}));
 assert.equal(impronta,'80dcbc780130485028abc584d8aebb10ab2874f969b39323eaf15f531c0eb9f9',
  'Identificativi o sequenza modificati. Verificare la compatibilità dei salvataggi prima di aggiornare la firma.');
 const all=sequenza91(rotta79('all'));
 assert.equal(new Set(all.map(e=>e.id)).size,all.length);
 const nate=all.filter(e=>natiConLaMappa.includes(e.x.corso.code)||nateInBa1.some(n=>n.id===e.id));
 assert.equal(all.length-nate.length,1798);
 assert.equal(nate.length,50);assert.ok(nate.every(e=>e.nuova),'Nei corsi nati con la mappa ci sono solo stanze nuove');
 assert.equal(corsi.length,37);
 assert.equal(typeof Partenza93,'function');
 assert.equal(Object.keys(aperture93).length,45);
 // Ispeziona gli elementi prodotti dai componenti senza montare il DOM.
 function nodi(n,tipo){
  if(Array.isArray(n))return n.flatMap(x=>nodi(x,tipo));
  if(!n?.kids)return [];
  return n.type===tipo?[n]:nodi(n.kids,tipo);
 }
 function moneta(r,p){
  const indice=Capitoli92({caps:r.caps,p});
  const voci=nodi(indice,Item79).filter(n=>n.props.icon===Coin81);
  assert.equal(voci.length,p.prossimo?1:0,r.id);
  if(!p.prossimo)return;
  assert.equal(voci[0].props.title,p.prossimo.x.q);
  assert.equal(nodi(indice,Richiamo93).length,1,r.id);
  const x=p.prossimo.x,stato=statoCap92(x,s2get(),p);
  const cap=Capitolo91({u:x.u,stato,r,p});
  const correnti=nodi(cap,'button').filter(n=>n.props['aria-current']==='step');
  assert.equal(correnti.length,1,r.id);
  assert.equal(correnti[0].props.key,p.prossimo.id);
  assert.equal(nodi(correnti[0],Coin81).length,1,r.id);
  assert.equal(nodi(cap,Coin81).length,1,r.id);
  assert.equal(nodi(cap,Richiamo93).length,1,r.id);
 }
 const gruppi={};
 for(const k of corsi){
  const r=rotta79(k),p=piano91(r),categoria=mappa().corsi[k].mat.cat;
  const g=gruppi[categoria]??={corsi:0,capitoli:0,lezioni:0,attivita:0,richiami:0};
  g.corsi++;g.capitoli+=r.caps.length;g.lezioni+=p.lezioni;g.attivita+=p.attivita;
  // l'esercizio d'apertura c'è nei corsi di prima; quelli nati con la mappa aprono con «Indovina», dentro la prima lezione
  assert.equal(!!aperture93[k],!natiConLaMappa.includes(k),k);
  assert.equal(p.prossimo?.id,p.lista[0].id,k);
  assert.equal(p.ok+p.fatte,0,k);
  moneta(r,p);
  for(const x of r.caps){
   const stato=statoCap92(x,s2get(),p);
   assert.equal(stato.prossima?.id,stato.v[0].id,k+'-'+x.n);
  }
 }
 const testi=['titolo','inizio','simboli','lettura','prova','perche'];
 const domande=new Set();
 for(const [id,a] of Object.entries(aperture93)){
  const [k,n]=id.split('-'),corso=mappa().corsi[k];
  assert.ok(corso,id);
  if(n){
   assert.ok(+n>1&&corso.caps.some(x=>k+'-'+x.n===id),id);
   gruppi[corso.mat.cat].richiami++;
  }
  assert.ok(!domande.has(a.prova),id);domande.add(a.prova);
  for(const campo of [...testi,...(id==='Et1'?[]:['formula','esempio','soluzione'])]){
   assert.ok(typeof a[campo]==='string'&&a[campo].trim(),id+' '+campo);
   assert.doesNotMatch(a[campo],/undefined|NaN|\$\{/,id+' '+campo);
  }
  assert.equal(a.opzioni.length,3,id);
  assert.equal(new Set(a.opzioni.map(([s])=>s.trim())).size,3,id);
  assert.ok(a.opzioni.every(v=>v.length===2&&v.every(s=>s.trim())),id);
  assert.ok(Number.isInteger(a.ok)&&a.ok>=0&&a.ok<3,id);
 }
 assert.equal(Object.keys(gruppi).length,5);
 for(const g of Object.values(gruppi))assert.equal(g.richiami,2);
 console.table(gruppi);

 // Simula un riavvio a partire dal salvataggio serializzato sul dispositivo.
 const riapri=()=>{s2=null;return s2get()};
 const prima=rotta79('Ba1'),inizio=sequenza91(prima)[0],seconda=sequenza91(prima).filter(e=>e.nuova)[1].l;
 s2set({basi:[...inizio.nuova.chiavi],ans:{'basi-1-1~0':[[1234,1]]}});
 markSeen(seconda);
 riapri();
 assert.equal(piano91(prima).prossimo.key,seconda.key);
 assert.equal(piano91(prima).ok,1);
 // Il segnalibro di ogni corso punta all’attività aperta, anche cambiando
 // percorso e tornando dopo una risposta facoltativa.
 const campioni=corsi.map(k=>{
  const r=rotta79(k),passi=sequenza91(r);
  const e=passi.find(a=>a.screen==='magazzino92')||passi.find(a=>a.screen!=='lezione')||passi.find(a=>a.x!==passi[0].x); // nei corsi tutti nuovi ci sono solo stanze
  assert.ok(e,k);segna91(r,e);return {r,e};
 });
 const storico=JSON.stringify(riapri());
 function pulsanti(codice){
  return nodi(Partenza93({codice}),'button');
 }
 for(const [id,a] of Object.entries(aperture93)){
  const b=pulsanti(id);
  assert.equal(b.length,3,id);
  assert.equal(b[a.ok].kids[0],a.opzioni[a.ok][0],id);
  b[a.ok].props.onClick();
 }
 const salvato=riapri();
 for(const [id,a] of Object.entries(aperture93)){
  assert.equal(salvato.partenze93[id],a.ok,id);
  assert.equal(pulsanti(id)[a.ok].props.disabled,true,id);
 }
 const {partenze93,...resto}=salvato;
 assert.equal(JSON.stringify(resto),storico,'Un esercizio facoltativo ha cambiato i progressi');
 pulsanti('Ba1').at(-1).props.onClick();
 assert.equal(riapri().partenze93.Ba1,null);
 assert.equal(s2get().partenze93['Nu2-4'],aperture93['Nu2-4'].ok);
 for(const {r,e} of campioni){
  const p=piano91(r);
  assert.equal(p.prossimo?.id,e.id,r.id);
  moneta(r,p);
  assert.equal(statoCap92(e.x,s2get(),p).prossima?.id,e.id,r.id);
 }
 // Un laboratorio svolto con aiuto resta nel ripasso e la sequenza continua.
 const magazzino92={base:{esito:1},riserva:{esito:2,giro:1,prova1:{scelta:0,consegnata:true}}};
 s2set({magazzino92});
 assert.equal(JSON.stringify(riapri().magazzino92),JSON.stringify(magazzino92));
 for(const {r,e} of campioni.filter(({e})=>e.screen==='magazzino92')){
  const p=piano91(r);
  assert.equal(p.esiti.get(e),magazzino92[e.params.id].esito);
  assert.equal(p.prossimo?.id,p.lista[p.lista.indexOf(e)+1].id);
  assert.equal(p.ripasso.includes(e),e.params.id==='riserva');
 }
 assert.ok(isHad(inizio.key));
 assert.equal(s2get().ans['basi-1-1~0'][0][0],1234);
 // Dopo il completamento la C cede il posto al segno di spunta.
 const fatte=Object.fromEntries(all.filter(e=>e.screen!=='lezione').map(e=>[e.id,1]));
 const nuove100=Object.fromEntries(all.filter(e=>e.nuova&&!e.nuova.chiavi.length).map(e=>[e.nuova.id,{t:1}])); // le stanze senza un passato tengono qui il loro esito
 s2set({basi:all.filter(e=>e.screen==='lezione').flatMap(e=>e.nuova?.chiavi||e.key),cammino91:{fatte},magazzino92:{},nuove100});
 riapri();
 const fine=piano91(prima);
 assert.equal(fine.prossimo?.id,undefined); // l'id, non il passo intero: se cade, il confronto tra oggetti così grandi riempie la memoria
 moneta(prima,fine);
 console.log(`OK · ${corsi.length} corsi, 10 richiami, ${all.length} passi e ${tutte84.length} casi. Chi ha già studiato ritrova i 1.798 passi di prima, i segnalibri, i risultati e la ripresa.`);
}
