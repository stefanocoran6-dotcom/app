// Dalla radice del progetto, dopo node sfide/prepara-sito.mjs.
// node dev/v82/nuove/test-palazzo.mjs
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
const palazzi=JSON.parse(sito('lezioni/palazzi.json'));

/* 1. ogni stanza ha i suoi oggetti, la frase, la domanda e abbastanza prove per il tetto */
const {OGG}=await import(new URL('../../../sfide/sito/lezioni/oggetti.js',import.meta.url));
const {mondo,sagoma}=await import(new URL('../../../sfide/sito/lezioni/mondi.js',import.meta.url));
const pronti=palazzi.filter(c=>existsSync(new URL(`../../../sfide/sito/lezioni/testi/${c.k}.json`,import.meta.url)));
const stanze=[],finiti=[];
for(const c of pronti){
 const T=JSON.parse(sito(`lezioni/testi/${c.k}.json`));
 for(const x of c.cap){
  const W=mondo(c.k,x.n);assert.ok(sagoma(W.edificio),c.k+x.n);assert.equal(x.sai.length,3,c.k+x.n);assert.ok(x.storia);
  let prove=0;
  for(const l of x.lez){
   const id=`${c.k}-${x.n}-${l.i}`,t=T.find(a=>a.cap===x.n&&a.i===l.i);stanze.push(id);
   assert.ok(t,id);assert.ok(l.scena.length>1&&l.scena.every(([o])=>OGG[o]),id);
   assert.ok(l.adesso&&l.adesso.length<=95,id+' '+l.adesso?.length);assert.ok(l.dom?.trim().endsWith('?'),id+' '+l.dom);assert.ok(l.p,id);
   // la stanza diversa esce dallo schema: niente fondamenta, ma una domanda per i ripassi e un invito da mandare
   if(t.diversa){assert.ok(t.passi.length===1&&t.domanda&&t.invito.endsWith('?')&&!l.sotto,id);for(const q of[t.tosta,t.piana,t.domanda]){prove++;assert.equal(q.opz.filter(o=>o[1]).length,1,id)}continue}
   assert.ok(t.fondo.some(p=>p.k==='perche'),id);
   // la frase grande dell'esercizio dice che cosa fare con le mani; se si muove qualcosa, dice anche quando hai finito
   const m=t.passi.find(p=>p.k==='mani');assert.ok(m.meta,id);assert.doesNotMatch(m.meta,/^(Quant|Qual|Come |Dove )/,id+' '+m.meta);
   if(m.leva||m.lancia)assert.ok(m.ob,id+' senza obiettivo');
   // la spiegazione: almeno due passi, una regola alla fine e un esempio più facile
   const d=t.passi.find(p=>p.k==='disegno');assert.ok(d.passi?.length>1&&d.quindi&&d.titolo&&d.facile,id+' senza spiegazione a passi');
   for(const q of [t.tosta,t.piana,t.passi.find(p=>p.k==='domanda')])if(q){prove++;assert.equal(q.opz.filter(o=>o[1]).length,1,id)}
  }
  assert.ok(prove>=5,`Il tetto di ${c.k}-${x.n} ha solo ${prove} domande`);
  // i capitoli finiti: dodici stampi, quattro per livello, un caso con cinque domande, due letture, e una stanza diversa
  if(x.extra){const P=JSON.parse(sito(`lezioni/palestra/${c.k}-${x.n}.json`));assert.equal([1,2,3].map(n=>P.stampi.filter(s=>s.liv===n).length).join(),'4,4,4');assert.equal(P.caso.domande.length,5);
   assert.equal(x.extra.leggi.length,2);assert.ok(x.extra.leggi.every(l=>/^https:/.test(l[3])));assert.equal(T.filter(t=>t.cap===x.n&&t.diversa).length,1);assert.ok(P.stampi.every(s=>x.lez.some(l=>l.i===s.da)));finiti.push(c.k+'-'+x.n)}
 }
}
/* 2. ogni stanza corrisponde a un passo del corso, e le luci seguono i progressi di sempre */
Object.assign(env,{pronti:pronti.map(c=>c.k),stanze,finiti});
vm.runInNewContext(codice+'\n('+verifica.toString()+')()',env,{filename:'ordine.js'});
function verifica(){
 const album=[];K={flShuffle:a=>a,albumLoad:()=>({}),losProgress:[],flActLoad:()=>({}),flStudied:()=>false,albumLearn:k=>album.push(k),albumReview:()=>{},setStats:()=>{}};
 assert.equal(BASI100.join(),pronti.join());
 const tutte=BASI100.flatMap(elenco100);
 assert.equal(tutte.map(sigla100).join(),stanze.join());
 for(const e of tutte){assert.equal(trova100(sigla100(e)),e);assert.ok(e.nuova.chiavi.length||!e.nuova.da.length)}
 const chiavi=tutte.flatMap(e=>e.nuova.chiavi);assert.equal(new Set(chiavi).size,chiavi.length,'Due stanze si accendono con la stessa lezione');
 const riapri=()=>{s2=null;return s2get()};
 assert.equal(Object.keys(stato100().luci).length,0);
 // una stanza che ne unisce due si accende solo quando sono finite entrambe
 const doppia=tutte.find(e=>e.nuova.chiavi.length>1);
 s2set({basi:[doppia.nuova.chiavi[0]]});riapri();assert.equal(stato100().luci[sigla100(doppia)],undefined);
 s2set({basi:[...doppia.nuova.chiavi]});riapri();assert.equal(stato100().luci[sigla100(doppia)].fioca,false);
 // una stanza che non nasce da una lezione vecchia si accende da sola, e non lascia chiavi in giro
 const sola=tutte.find(e=>!e.nuova.chiavi.length);if(sola){assert.equal(stato100().luci[sigla100(sola)],undefined);annota100(sola.nuova.id,{s:1,t:Date.now(),g:0});riapri();assert.equal(stato100().luci[sigla100(sola)].fioca,false);
  assert.ok(!s2get().basi.some(k=>/^nuova:/.test(k)));assert.equal(tutte[tutte.indexOf(sola)-1].x,sola.x);assert.equal(statoPasso91(sola,s2get()),1)}
 // la luce si abbassa nei giorni giusti
 const G=864e5,n=doppia.nuova.id,prova=(giorni,g)=>{s2set({nuove100:{[n]:{s:1,t:Date.now()-giorni*G,g}}});riapri();return stato100().luci[sigla100(doppia)].fioca};
 GIRI100.forEach((d,g)=>{assert.equal(prova(d-1,g),false,`${d-1} giorni, giro ${g}`);assert.equal(prova(d,g),true,`${d} giorni, giro ${g}`)});
 // il link a un amico: solo stanze vere, e il numero se è intero
 const apri=h=>{location.hash=h;return invito100()};
 assert.equal(apri('#stanza-ba1-1-1-80').id,'Ba1-1-1');assert.equal(invito100().amico,'80');assert.equal(apri('#stanza-BA2-3-2').id,'Ba2-3-2');
 for(const h of ['','#stanza-ba1-9-9','#stanza-xx-1-1','#stanza-ba1-1-1-x','#gara=1'])assert.equal(apri(h),null,h);location.hash='';
 annota100('basi-1-1',{d:'4.500 €'});assert.ok(chiedi100('Ba1-1-1','Quanto?').link.endsWith('#stanza-ba1-1-1-4500'));annota100('basi-1-1',{d:'8,33 €'});assert.ok(chiedi100('Ba1-1-1','Quanto?').link.endsWith('#stanza-ba1-1-1'));
 // chi risponde alla prima domanda entra senza moduli
 localStorage.removeItem(S2_KEY);riapri();s2set({caffe95:{stima:80,bloccata:true}});subito100();riapri();
 assert.equal(attiva79().id,'Ba1');assert.equal(basi100(),true);assert.equal(JSON.stringify(stato100().qui),'{"k":"Ba1","c":1}');assert.ok(s2get().ripresa100.startsWith('80'));
 console.log(`OK · Palazzo: ${stanze.length} stanze con oggetti, frase, domanda, fondamenta e tetto. Capitoli finiti: ${finiti.join(', ')||'nessuno'}. Luci, giri di ripasso, link e primo ingresso.`);
}
