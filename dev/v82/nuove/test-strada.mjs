// Dalla radice del progetto, dopo node sfide/prepara-sito.mjs.
// node dev/v82/nuove/test-strada.mjs
// La città: un posto per ogni capitolo, una strada per ogni corso, il colore che segue i progressi di sempre, e le lezioni scritte come si deve.
import assert from 'node:assert/strict';
import {existsSync,readFileSync} from 'node:fs';
import vm from 'node:vm';
const via=f=>new URL('../../../sfide/sito/'+f,import.meta.url),sito=f=>readFileSync(via(f),'utf8');
const [{RESI,reso},{mondo,sagoma,luogo,dipinto,ritratto,cartolina,rally,livello},{TIPO},{esercizio,correggi,puntiTeoria,votoFinale},{contesto}]=await Promise.all(['oggetti.js','mondi.js','strada.js','stampi.js','conti.js'].map(f=>import(via('lezioni/'+f))));
const palazzi=JSON.parse(sito('lezioni/palazzi.json')),strade=JSON.parse(sito('lezioni/strade.json'));

/* 1. ogni capitolo di ogni corso è un posto: un nome, un edificio che si colora, un paesaggio, un costume, e che cosa si impara */
const nomi=new Set();let posti=0;
// lo stile è uno solo: tinte piatte, niente contorno nero, niente sfumature, niente filtri. E ogni file nominato in un disegno deve esserci davvero
const ALTRO_STILE=/Gradient|<filter|(?:fill|stroke)="(?:#000|#000000|#191b21|#121b2f|#1a1a1a|black)"(?! opacity)/i;
// Un disegno fermo è un'immagine: dentro deve essere XML pulito, o il telefono non mostra niente
const pulito=(s,id)=>{const pila=[],resto=s.replace(/<(\/?)([a-zA-Z]+)((?:\s+[\w:-]+="[^"<&]*")*)\s*(\/?)>/g,(_,fine,t,att,solo)=>{const n=[...att.matchAll(/([\w:-]+)=/g)].map(a=>a[1]);assert.equal(new Set(n).size,n.length,id+' ha un attributo scritto due volte: '+t+att.slice(0,90));
  if(fine)assert.equal(pila.pop(),t,id+' chiude male '+t);else if(!solo)pila.push(t);return''});assert.equal(pila.length,0,id+' non chiude '+pila);assert.doesNotMatch(resto,/[<>&]/,id+' non è XML pulito: '+resto.slice(0,80))};
const aperto=(x,id)=>x.replace(/data:image\/svg\+xml,([^"]+)/g,(_,d)=>{const s=decodeURIComponent(d);pulito(s,id);return s});
const disegno=(y,id)=>{const x=aperto(y,id);assert.match(x,/^(<svg .*<\/svg>|<div class="diorama".*<\/div>|<span class="ritratto".*<\/span>|<img .*>)$/s,id);assert.doesNotMatch(x,ALTRO_STILE,id+' ha un pezzo di un altro stile');assert.doesNotMatch(x,/NaN|undefined/,id);for(const [,f] of x.matchAll(/(?:src|href)="(file:[^"]+)"/g))assert.ok(existsSync(new URL(f)),id+' manca il file '+f);return x};
const vestito=(c,id)=>{const x=rally('saluta',c).match(/<img [^>]*>/g);assert.equal(x.length,2,id+' senza il costume '+c);disegno(x[1],id)};
for(const n of Object.keys(RESI)){const o=reso(n);assert.ok(o.w>0&&o.h>0&&o.b>.5&&o.b<=1,n);disegno(sito(`lezioni/resi/${n}.svg`),n);assert.ok(existsSync(via(`lezioni/resi/p/${n}.webp`)),n+' manca in piccolo')}
for(const [k,C] of Object.entries(strade)){
 const cap=Object.values(C.cap);assert.ok(cap.length,k);assert.ok(C.fine?.trim(),k+' senza traguardo');
 cap.forEach((x,i)=>{
  const id=k+'-'+(i+1),W=mondo(k,i+1);posti++;
  assert.ok(sagoma(W.edificio),id+' senza edificio');assert.ok(W.css['--tinta']&&W.css['--foglio']&&W.css['--cta'],id+' senza colori');disegno(W.fondale(true),id);disegno(W.fondale(),id);vestito(W.costume,id);
  assert.ok(W.nome&&!nomi.has(W.nome),id+' stesso nome di un altro posto: '+W.nome);nomi.add(W.nome);
  assert.ok(x.f?.trim(),id+' senza la domanda da cui parte');assert.ok(!x.sai||x.sai.length===3,id+' «Alla fine sai» ha tre righe');for(const r of x.sai??[])assert.match(r,/^\p{Ll}/u,id+': «Alla fine sai» continua la frase, senza maiuscola: '+r);
  // il colore sale con la quota: sotto c'è il palazzo di gesso, sopra lo stesso a colori con il pennello che lo scopre. Sulla facciata, l'oggetto del capitolo
  const alti=[0,.25,.5,1].map(q=>livello(W.edificio,q));assert.ok(alti.every((y,j)=>!j||y<alti[j-1]),id+' il colore non sale');
  if(W.insegna)assert.ok(reso(W.insegna),id+' manca l’insegna '+W.insegna);
  for(const alto of[200,60])for(const q of[0,.4,1]){const d=disegno(dipinto(W.edificio,q,{alto}),id);assert.equal(d.includes('class="pennello"'),q<1&&(q>0||alto>110),id);if(W.insegna)assert.ok(d.includes(`resi/p/${W.insegna}.webp`),id+' senza insegna');
   // da fermo, e in piccolo sulla mappa, è la stessa cosa in un'immagine sola
   for(const f of[ritratto(W.edificio,q,{alto}),cartolina(W,340,138,[[W.edificio,q,20]],{alto:74})]){const r=disegno(f,id);assert.equal(r.includes('clip-path="url(#p'),q>0&&q<1,id);if(W.insegna)assert.ok(r.includes(`resi/p/${W.insegna}.webp`),id+' senza insegna')}}
 });
}
assert.equal(Object.keys(strade).length,35);assert.equal(posti,269);
for(const t of['allenati','news','coach','profilo']){const W=luogo(t);assert.ok(sagoma(W.edificio)&&W.nome,t);if(W.costume!=='-')vestito(W.costume,t);disegno(W.fondale(true),t)}
for(const [t,o] of Object.entries(TIPO))assert.ok(RESI[o],`${t}: manca il disegno «${o}»`);

/* il voto dell'appello: tutto giusto fa 30, in bianco fa zero, e chi sbaglia il primo numero ma poi ragiona bene perde solo i punti di quella domanda */
const somma=R=>R.reduce((a,x)=>a+x.p,0),nomeRis=(p,E)=>({...p.calc,...p.vesti[E.veste].calc}).ris;
function voto(A,id){
 const PE=24/A.esercizi.length;let portati=0;
 for(const e of A.esercizi)for(let seme=0;seme<40;seme++){
  const F=e.parti.map(p=>esercizio(p,seme,e.parti)),segna=V=>correggi(e.parti,F,V,PE),che=`${id} «${e.titolo}» ${seme}`;
  assert.equal(somma(segna(F.map(E=>E.ris))),PE,che);assert.equal(somma(segna(F.map(()=>null))),0,che);
  const storto=F[0].errori.find(o=>Math.abs(o.v-F[0].ris)>F[0].tol*6),primo=nomeRis(e.parti[0],F[0]);if(!storto||!/^\w+$/.test(primo))continue;
  const V=[+storto.v.toFixed(2)];for(let k=1;k<F.length;k++){const C={...e.parti[k].calc,...e.parti[k].vesti[F[k].veste].calc},da={};e.parti.slice(0,k).forEach((p,j)=>{const n=nomeRis(p,F[j]);if(/^\w+$/.test(n)&&n in C)da[n]=V[j]});V.push(+contesto({...C,...da},F[k].num).ris.toFixed(2))}
  if(!V.every(isFinite))continue; // con quel numero il conto dopo non si può fare: per esempio la crescita uguale a quello che si chiede
  const R=segna(V);assert.equal(R[0].p,0,che);R.slice(1).forEach((x,k)=>assert.equal(x.p,x.max,`${che}: la domanda ${k+2} parte dal numero sbagliato, ma il conto è giusto`));if(R.some(x=>x.che==='trascinata'))portati++}
 assert.ok(portati,id+': nessuna domanda parte dal risultato di un’altra');
 for(const d of A.teoria){const tutti=d.punti.map(()=>true),senza=d.punti.map(p=>p[1]!==18);
  assert.equal(puntiTeoria(d.punti,tutti),3);assert.equal(puntiTeoria(d.punti,tutti,true),2);assert.equal(puntiTeoria(d.punti,[]),0);assert.ok(puntiTeoria(d.punti,senza)<=1,id+': senza i punti per passare non si va oltre 1')}
 assert.deepEqual([17.4,17.5,30].map(votoFinale),[17,18,30]);
}
/* 2. le lezioni nuove: scena, frase, domanda, esercizio con un obiettivo, spiegazione a passi, abbastanza domande per la prova del capitolo */
const pronti=palazzi.filter(c=>existsSync(via(`lezioni/testi/${c.k}.json`))),stanze=[],finiti=[],appelli=[],esami=[],capitoli=pronti.flatMap(c=>c.cap.map(x=>c.k+'-'+x.n));
for(const c of pronti){
 const T=JSON.parse(sito(`lezioni/testi/${c.k}.json`));
 for(const x of c.cap){
  const W=mondo(c.k,x.n);assert.ok(sagoma(W.edificio),c.k+x.n);assert.equal(x.sai.length,3,c.k+x.n);assert.ok(x.storia);
  let prove=0;
  for(const l of x.lez){
   const id=`${c.k}-${x.n}-${l.i}`,t=T.find(a=>a.cap===x.n&&a.i===l.i);stanze.push(id);
   assert.ok(t,id);assert.ok(l.scena.length>1&&l.scena.every(([o])=>RESI[o]),id);
   assert.ok(l.adesso&&l.adesso.length<=95,id+' '+l.adesso?.length);assert.ok(l.dom?.trim().endsWith('?'),id+' '+l.dom);assert.ok(l.p,id);
   if(t.diversa){assert.ok(t.passi.length===1&&t.domanda&&t.invito.endsWith('?')&&!l.sotto,id);for(const q of[t.tosta,t.piana,t.domanda]){prove++;assert.equal(q.opz.filter(o=>o[1]).length,1,id)}continue}
   if(t.uni){ // livello università: almeno una fra dimostrazione, compito svolto e limiti; almeno un compito o un orale da fare; le due domande stanno fuori dal percorso
    const K=t.passi.map(p=>p.k);assert.ok(K[0]==='stima'&&K.at(-1)==='formula',id);assert.ok(['dimostra','svolto','limiti'].some(k=>K.includes(k))&&['tocca','orale'].some(k=>K.includes(k)),id+' '+K);
    const d=t.passi.find(p=>p.k==='disegno');assert.ok(d.passi?.length>1&&d.quindi&&d.titolo,id+' senza spiegazione a passi');for(const q of[t.domanda,t.tosta]){prove++;assert.equal(q.opz.filter(o=>o[1]).length,1,id)}continue}
   assert.ok(t.fondo.some(p=>p.k==='perche'),id);
   const m=t.passi.find(p=>p.k==='mani');assert.ok(m.meta,id);assert.doesNotMatch(m.meta,/^(Quant|Qual|Come |Dove )/,id+' '+m.meta);
   if(m.leva||m.lancia)assert.ok(m.ob,id+' senza obiettivo');
   const d=t.passi.find(p=>p.k==='disegno');assert.ok(d.passi?.length>1&&d.quindi&&d.titolo&&d.facile,id+' senza spiegazione a passi');
   for(const q of [t.tosta,t.piana,t.passi.find(p=>p.k==='domanda')])if(q){prove++;assert.equal(q.opz.filter(o=>o[1]).length,1,id)}
  }
  if(T.some(t=>t.cap===x.n&&t.uni))esami.push(c.k+'-'+x.n);
  assert.ok(prove>=5,`La prova di ${c.k}-${x.n} ha solo ${prove} domande`);
  if(x.extra){const P=JSON.parse(sito(`lezioni/palestra/${c.k}-${x.n}.json`));assert.ok([1,2,3].every(n=>{const q=P.stampi.filter(s=>s.liv===n).length;return q>=4&&q<=6}),'da quattro a sei esercizi per livello');assert.equal(P.caso.domande.length,5);
   assert.equal(x.extra.leggi.length,2);assert.ok(x.extra.leggi.every(l=>/^https:/.test(l[3])));const uni=T.some(t=>t.cap===x.n&&t.uni);assert.equal(T.filter(t=>t.cap===x.n&&t.diversa).length,uni?0:1);assert.ok(P.stampi.every(s=>x.lez.some(l=>l.i===s.da)));
   if(x.extra.appello){const A=P.appello;assert.equal(A.titolo,x.extra.appello);assert.equal(24%A.esercizi.length,0);assert.equal(A.teoria.length,2);voto(A,c.k+'-'+x.n);const da=[...A.esercizi.flatMap(e=>e.parti),...A.teoria].map(p=>p.da).filter(Boolean);assert.ok(da.every(n=>x.lez.some(l=>l.i===n)));appelli.push(c.k+'-'+x.n)}else assert.ok(!uni,c.k+x.n+' senza appello');finiti.push(c.k+'-'+x.n)}
 }
}

/* 3. tutto quello che serve per aprire una strada senza rete sta nel guscio; l'isola e il palazzo non ci sono più */
const sw=sito('sw.js'),visti=new Set(),segui=f=>{if(visti.has(f))return;visti.add(f);assert.ok(existsSync(via('lezioni/'+f)),f);assert.ok(sw.includes(`./lezioni/${f}`),f+' non è nel guscio');if(f.endsWith('.js')&&!f.includes('/'))for(const [,g] of sito('lezioni/'+f).matchAll(/from '\.\/([^']+)'/g))segui(g)};
for(const f of['apri.js','base.css','aria.css','motore.css','strada.css','palazzi.json','strade.json'])segui(f);
for(const f of['isola.js','palazzo.js','quadro.js','isola/scena.js'])assert.ok(!existsSync(via('lezioni/'+f)),f+' è ancora nel sito');

/* 4. lo stato, con le funzioni vere dell'app */
const archivio=new Map(),raw={getItem:k=>archivio.get(k)??null,setItem:(k,v)=>archivio.set(k,String(v)),removeItem:k=>archivio.delete(k),key:i=>[...archivio.keys()][i]??null,get length(){return archivio.size}};
const localStorage=vm.runInNewContext(sito('storage82.js').replaceAll('export const','const')+'\nlocalStorage',{window:{localStorage:raw}});
const env={assert,console,localStorage,URL,setTimeout,clearTimeout,navigator:{language:'it-IT'},location:{hostname:'localhost',origin:'http://localhost',pathname:'/',hash:''},React:{useSyncExternalStore:(_,g)=>g(),createElement:(type,props,...kids)=>({type,props,kids})}};
const codice=sito('ordine.js').replace(/^import .*? from '\.\/.*?';$/gm,'').replace(/^import\s+([^;]*?)\s+from '(react|lucide-react)';/gm,(_,d)=>{for(const i of d.match(/{([\s\S]+)}/)[1].split(','))env[i.trim().split(/\s+as\s+/).pop()]=()=>{};return ''}).replace(/^export function /gm,'function ');
Object.assign(env,{useState:()=>[true,()=>{}],capitoli,stanze,finiti,appelli,esami,posti,quanti:Object.fromEntries(Object.entries(strade).map(([k,C])=>[k,Object.keys(C.cap).length])),tipi:Object.keys(TIPO),pose:p=>existsSync(via(`lezioni/rally/${p}.svg`))});
env.ZONE_JSON=sito('lezioni/zone.json');
vm.runInNewContext(codice+'\n('+verifica.toString()+')()',env,{filename:'ordine.js'});
function verifica(){
 K={flShuffle:a=>a,albumLoad:()=>({}),losProgress:[],flActLoad:()=>({}),flStudied:()=>false,albumLearn:()=>{},albumReview:()=>{},setStats:()=>{}};
 const riapri=()=>{s2=null;return s2get()},vuoto=()=>{localStorage.removeItem(S2_KEY);return riapri()},clic=[],nav={go:(n,a)=>clic.push([n,a]),tab:t=>clic.push([t]),back(){},replace(){}};
 for(const p of Object.values(POSE100))assert.ok(pose(p),'Rally non ha la posa '+p);
 // ogni corso ha la sua strada: un posto per capitolo, e ogni attività ha un disegno
 for(const k of Object.keys(mappa().corsi)){
  vuoto();qui100(k,1);riapri();const S=strada100();
  assert.equal(S.k,k);assert.equal(S.cap.length,quanti[k],k);for(const x of S.cap)assert.equal(x.nuovo,capitoli.includes(k+'-'+x.n),k+x.n);
  for(const x of S.cap){assert.ok(x.righe.length,k+x.n);for(const r of [...x.righe,...(x.altre||[])]){assert.ok(r.t&&r.id,k+x.n);assert.ok(tipi.includes(r.tipo),`${k}-${x.n}: «${r.tipo}» non ha un disegno`);assert.ok(!r.fatta,r.id)}}
  assert.ok(S.prossima&&S.cap.some(x=>x.righe.some(r=>r.id===S.prossima)),k+' non dice da dove si comincia');
 }
 // un capitolo di livello università e quello da zero che lo prepara portano l'uno all'altro (officina/livelli.txt)
 assert.equal(Object.entries(PROGRAMMA100).flatMap(([k,P])=>Object.keys(P.cap).filter(n=>P.cap[n].uni).map(n=>k+'-'+n)).sort().join(),[...esami].sort().join(),'livelli.txt e i capitoli di livello università non coincidono');
 for(const id of esami){const [k,n]=id.split('-'),da=PROGRAMMA100[k].cap[n].uni;vuoto();qui100(k,+n);riapri();const a=strada100().cap[n-1];assert.equal(a.uni.k+'-'+a.uni.n,da.join('-'));assert.ok(a.uni.q&&!a.su,id);
  vaiStrada100(nav,a.uni.k,a.uni.n,true);riapri();const b=strada100();assert.equal(b.k+'-'+b.qui,da.join('-'));const c=b.cap[b.qui-1];assert.ok(c.nuovo&&!c.uni,id);assert.equal(c.su.k+'-'+c.su.n,id);assert.ok(c.su.q&&c.su.lezioni>3,id)}
 // le lezioni nuove corrispondono a un passo del corso, e nessuna si accende due volte
 const tutte=Object.keys(PROGRAMMA100).flatMap(elenco100);
 assert.equal(tutte.map(sigla100).sort().join(),[...stanze].sort().join());
 for(const e of tutte){assert.equal(trova100(sigla100(e)),e);assert.ok(e.nuova.chiavi.length||!e.nuova.da.length)}
 const chiavi=tutte.flatMap(e=>e.nuova.chiavi);assert.equal(new Set(chiavi).size,chiavi.length,'Due lezioni si accendono con la stessa di prima');
 // il colore: niente all'inizio, un po' con ogni lezione, tutto solo con la prova superata
 const quota=(k,c)=>citta100().aree.flatMap(a=>a.corsi).find(x=>x.k===k).q[c-1],fai=es=>{for(const e of es){if(e.nuova.chiavi.length)s2set(q=>({basi:[...new Set([...(q.basi||[]),...e.nuova.chiavi])]}));annota100(e.nuova.id,{s:1,t:Date.now(),g:0});riapri()}};
 { // la mappa: cinque città nell'ordine delle aree dell'app, le Basi per prime, e ogni corso sta in un posto solo della sua città
  const D=JSON.parse(ZONE_JSON),aree=citta100().aree;assert.equal(D.Z.map(z=>z.id).join(),aree.map(a=>a.id).join());assert.equal(D.Z[0].nome,'Basi');assert.equal(D.Z.reduce((n,z)=>n+z.arg.length,0),16);
  D.Z.forEach((z,i)=>assert.deepEqual(z.arg.flatMap(a=>[a.k,...a.poi.map(x=>x.k)]).sort().join(),aree[i].corsi.map(c=>c.k).sort().join(),z.nome));
  assert.ok(aree.flatMap(a=>a.corsi).every(c=>c.d.length===c.q.length&&c.n>0&&c.min>0));
 }
 vuoto();assert.equal(citta100().aree.flatMap(a=>a.corsi).length,35);assert.ok(citta100().aree.flatMap(a=>a.corsi).every(c=>c.q.every(q=>q===0)));
 const cap1=elenco100('Ba1').filter(e=>e.nuova.c===1);let prima=0;
 for(const e of cap1){fai([e]);const q=quota('Ba1',1);assert.ok(q>prima&&q<1,'Il colore non sale: '+q);prima=q}
 qui100('Ba1',1);riapri();assert.equal(strada100().cap[0].tetto,'pronto');s2set({tetti100:{'Ba1-1':Date.now()}});riapri();assert.equal(strada100().cap[0].tetto,'fatto');assert.equal(quota('Ba1',1),1);assert.equal(quota('Ba1',2),0);
 // chi aveva già studiato con le lezioni di prima trova il colore al suo posto
 vuoto();s2set({basi:cap1.flatMap(e=>e.nuova.chiavi)});riapri();assert.ok(quota('Ba1',1)>.9);
 // una lezione che ne unisce due vale solo quando sono finite entrambe
 const doppia=tutte.find(e=>e.nuova.chiavi.length>1),riga=()=>{qui100(doppia.x.corso.code,doppia.nuova.c);riapri();return strada100().cap[doppia.nuova.c-1].righe.find(r=>r.id===doppia.id)};
 vuoto();s2set({basi:[doppia.nuova.chiavi[0]]});riapri();assert.equal(riga().fatta,false);s2set({basi:[...doppia.nuova.chiavi]});riapri();assert.equal(riga().fatta,true);assert.equal(riga().fioca,false);
 // una lezione che non nasce da una di prima si accende da sola, e non lascia chiavi in giro
 const sola=tutte.find(e=>!e.nuova.chiavi.length);if(sola){vuoto();annota100(sola.nuova.id,{s:1,t:Date.now(),g:0});riapri();assert.equal(statoPasso91(sola,s2get()),1);assert.ok(!(s2get().basi||[]).some(k=>/^nuova:/.test(k)))}
 // il ripasso arriva nei giorni giusti
 const G=864e5,n=doppia.nuova.id;vuoto();s2set({basi:[...doppia.nuova.chiavi]});
 GIRI100.forEach((d,g)=>{for(const [giorni,atteso] of [[d-1,false],[d,true]]){s2set({nuove100:{[n]:{s:1,t:Date.now()-giorni*G,g}}});riapri();assert.equal(riga().fioca,atteso,`${giorni} giorni, giro ${g}`);assert.equal(strada100().oggi.fioche.includes(sigla100(doppia)),atteso)}});
 // cambiare strada: si va al primo capitolo da fare; se fa già parte dell'obiettivo l'obiettivo resta
 vuoto();vaiStrada100(nav,'Nu1');riapri();assert.equal(JSON.stringify(s2get().qui100),'{"k":"Nu1","c":1}');assert.equal(dove100(),'Nu1');
 const primo=elenco100('Nu1').filter(e=>e.nuova.c===1);fai(primo);vaiStrada100(nav,'Nu1');riapri();assert.equal(s2get().qui100.c,2);vaiStrada100(nav,'Nu1',5);riapri();assert.equal(strada100().qui,5);
 vuoto();fissa79(nav,mappa().rotte?.find?.(r=>r.caps.some(x=>x.corso.code==='Ba2'))||attiva79());const mio=attiva79().id;vaiStrada100(nav,attiva79().caps.at(-1).corso.code);riapri();assert.equal(attiva79().id,mio,'Cambiare strada nel proprio obiettivo non deve cambiare l’obiettivo');
 // finita una strada si vede la prossima
 vuoto();vaiStrada100(nav,'Ba1');fai(elenco100('Ba1'));qui100('Ba1',7);riapri();const S=strada100();assert.ok(S.cap.every(x=>x.righe.every(r=>r.fatta)));assert.ok(S.dopo?.k&&S.dopo.k!=='Ba1'||S.prossima,'Dopo una strada finita non c’è niente');
 // la ricerca trova lezioni e corsi, senza doppioni
 vuoto();for(const q of['mutuo','btp','inflazione','opzioni']){const R=cerca100(nav,q);assert.ok(R.lezioni.length,q);assert.equal(new Set(R.lezioni.map(l=>l.t+l.s)).size,R.lezioni.length,'Doppioni cercando '+q);assert.ok(R.lezioni.every(l=>mappa().corsi[l.k]?.caps[l.c-1]),q)}
 assert.equal(cerca100(nav,'  '),null);assert.ok(cerca100(nav,'zzzz').lezioni.length===0);
 // il link a un amico: solo lezioni vere, e il numero se è intero
 const apri=h=>{location.hash=h;return invito100()};
 assert.equal(apri('#stanza-ba1-1-1-80').id,'Ba1-1-1');assert.equal(invito100().amico,'80');assert.equal(apri('#stanza-BA2-3-2').id,'Ba2-3-2');
 for(const h of ['','#stanza-ba1-9-9','#stanza-xx-1-1','#stanza-ba1-1-1-x','#gara=1'])assert.equal(apri(h),null,h);location.hash='';
 // chi risponde alla prima domanda entra senza moduli, e trova la lezione da cui è partito
 vuoto();s2set({caffe95:{stima:80,bloccata:true}});subito100();riapri();
 assert.equal(attiva79().id,'Ba1');assert.equal(JSON.stringify(s2get().qui100),'{"k":"Ba1","c":1}');assert.ok(s2get().ripresa100.startsWith('80'));assert.equal(strada100().meta,trova100('Ba1-1-1').id);
 console.log(`OK · Città: ${posti} posti in 35 strade, ${stanze.length} lezioni nuove in ${capitoli.length} capitoli. Con la palestra: ${finiti.join(', ')||'nessuno'}. Con l’appello: ${appelli.join(', ')||'nessuno'}. Colore, ripasso, ricerca, link e primo ingresso.`);
}
