// Dalla radice del progetto, dopo node sfide/prepara-sito.mjs.
// node dev/v82/nuove/test-capitoli.mjs
import assert from 'node:assert/strict';
import {existsSync,readFileSync} from 'node:fs';
import vm from 'node:vm';
const sito=f=>readFileSync(new URL('../../../sfide/sito/'+f,import.meta.url),'utf8');
const archivio=new Map(),raw={getItem:k=>archivio.get(k)??null,setItem:(k,v)=>archivio.set(k,String(v)),removeItem:k=>archivio.delete(k),key:i=>[...archivio.keys()][i]??null,get length(){return archivio.size}};
const localStorage=vm.runInNewContext(sito('storage82.js').replaceAll('export const','const')+'\nlocalStorage',{window:{localStorage:raw}});
const env={assert,console,localStorage,URL,setTimeout,clearTimeout,navigator:{language:'it-IT'},location:{hostname:'localhost',origin:'http://localhost',pathname:'/',hash:''},
 React:{useSyncExternalStore:(_,g)=>g(),createElement:(type,props,...kids)=>({type,props,kids})}};
const codice=sito('ordine.js').replace(/^import .*? from '\.\/.*?';$/gm,'').replace(/^import\s+([^;]*?)\s+from '(react|lucide-react)';/gm,(_,d)=>{for(const i of d.match(/{([\s\S]+)}/)[1].split(','))env[i.trim().split(/\s+as\s+/).pop()]=()=>{};return ''}).replace(/^export function /gm,'function ');
env.useState=()=>[true,()=>{}];
const corsi=JSON.parse(sito('lezioni/capitoli.json'));

/* 1. ogni lezione ha i suoi oggetti, la frase, la domanda e un esercizio che dice che cosa fare; ogni capitolo ha abbastanza domande per il test */
const {OGG}=await import(new URL('../../../sfide/sito/lezioni/oggetti.js',import.meta.url));
const {mondo,sagoma}=await import(new URL('../../../sfide/sito/lezioni/mondi.js',import.meta.url));
const pronti=corsi.filter(c=>existsSync(new URL(`../../../sfide/sito/lezioni/testi/${c.k}.json`,import.meta.url)));
const lezioni=[];
for(const c of pronti){
 const T=JSON.parse(sito(`lezioni/testi/${c.k}.json`));
 for(const x of c.cap){
  const W=mondo(c.k,x.n);assert.ok(sagoma(W.edificio),c.k+x.n);assert.equal(x.sai.length,3,c.k+x.n);assert.ok(x.storia);
  let prove=0;
  for(const l of x.lez){
   const id=`${c.k}-${x.n}-${l.i}`,t=T.find(a=>a.cap===x.n&&a.i===l.i);lezioni.push(id);
   assert.ok(t,id);assert.ok(l.scena.length>1&&l.scena.every(([o])=>OGG[o]),id);
   assert.ok(l.adesso&&l.adesso.length<=95,id+' '+l.adesso?.length);assert.ok(l.dom?.trim().endsWith('?'),id+' '+l.dom);assert.ok(l.p,id);
   assert.ok(t.fondo.some(p=>p.k==='perche'),id);
   // la frase grande dell'esercizio dice che cosa fare con le mani; se si muove qualcosa, dice anche quando hai finito
   const m=t.passi.find(p=>p.k==='mani');assert.ok(m.meta,id);assert.doesNotMatch(m.meta,/^(Quant|Qual|Come |Dove )/,id+' '+m.meta);
   if(m.leva||m.lancia)assert.ok(m.ob,id+' senza obiettivo');
   for(const q of [t.tosta,t.piana,t.passi.find(p=>p.k==='domanda')])if(q){prove++;assert.equal(q.opz.filter(o=>o[1]).length,1,id)}
  }
  assert.ok(prove>=5,`Il test di ${c.k}-${x.n} ha solo ${prove} domande`);
 }
}
/* 2. ogni lezione corrisponde a un passo del corso, e quelle finite seguono i progressi di sempre */
Object.assign(env,{pronti:pronti.map(c=>c.k),lezioni});
vm.runInNewContext(codice+'\n('+verifica.toString()+')()',env,{filename:'ordine.js'});
function verifica(){
 const album=[];K={flShuffle:a=>a,albumLoad:()=>({}),losProgress:[],flActLoad:()=>({}),flStudied:()=>false,albumLearn:k=>album.push(k),albumReview:()=>{},setStats:()=>{}};
 assert.equal(BASI100.join(),pronti.join());
 const tutte=BASI100.flatMap(elenco100);
 assert.equal(tutte.map(sigla100).join(),lezioni.join());
 for(const e of tutte){assert.equal(trova100(sigla100(e)),e);assert.ok(e.nuova.chiavi.length)}
 const chiavi=tutte.flatMap(e=>e.nuova.chiavi);assert.equal(new Set(chiavi).size,chiavi.length,'Due lezioni nuove nascono dalla stessa lezione');
 const riapri=()=>{s2=null;return s2get()};
 assert.equal(Object.keys(stato100().fatte).length,0);
 // una lezione che ne unisce due è fatta solo quando sono finite entrambe
 const doppia=tutte.find(e=>e.nuova.chiavi.length>1);
 s2set({basi:[doppia.nuova.chiavi[0]]});riapri();assert.equal(stato100().fatte[sigla100(doppia)],undefined);
 s2set({basi:[...doppia.nuova.chiavi]});riapri();assert.equal(stato100().fatte[sigla100(doppia)].sbiadita,false);
 // il colore sbiadisce nei giorni giusti
 const G=864e5,n=doppia.nuova.id,prova=(giorni,g)=>{s2set({nuove100:{[n]:{s:1,t:Date.now()-giorni*G,g}}});riapri();return stato100().fatte[sigla100(doppia)].sbiadita};
 GIRI100.forEach((d,g)=>{assert.equal(prova(d-1,g),false,`${d-1} giorni, giro ${g}`);assert.equal(prova(d,g),true,`${d} giorni, giro ${g}`)});
 // il link a un amico: solo lezioni vere, e il numero se è intero
 const apri=h=>{location.hash=h;return invito100()};
 assert.equal(apri('#lezione-ba1-1-1-80').id,'Ba1-1-1');assert.equal(invito100().amico,'80');assert.equal(apri('#lezione-BA2-3-2').id,'Ba2-3-2');
 for(const h of ['','#lezione-ba1-9-9','#lezione-xx-1-1','#lezione-ba1-1-1-x','#gara=1'])assert.equal(apri(h),null,h);location.hash='';
 annota100('basi-1-1',{d:'4.500 €'});assert.ok(chiedi100('Ba1-1-1','Quanto?').link.endsWith('#lezione-ba1-1-1-4500'));annota100('basi-1-1',{d:'8,33 €'});assert.ok(chiedi100('Ba1-1-1','Quanto?').link.endsWith('#lezione-ba1-1-1'));
 // chi risponde alla prima domanda entra senza moduli
 localStorage.removeItem(S2_KEY);riapri();s2set({caffe95:{stima:80,bloccata:true}});subito100();riapri();
 assert.equal(attiva79().id,'Ba1');assert.equal(basi100(),true);assert.equal(JSON.stringify(stato100().qui),'{"k":"Ba1","c":1}');assert.ok(s2get().ripresa100.startsWith('80'));
 // un test superato chiude il capitolo, il ripasso si fa una volta al giorno
 s2set({test100:{'Ba1-1':1},ripasso100:dayKey()});riapri();assert.equal(stato100().test['Ba1-1'],1);assert.equal(stato100().ripassato,true);
 console.log(`OK · Capitoli: ${lezioni.length} lezioni con oggetti, frase, domanda, esercizio, approfondimento e test. Progressi, giri di ripasso, link e primo ingresso.`);
}
