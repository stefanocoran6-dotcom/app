// Dalla radice del progetto, dopo node sfide/prepara-sito.mjs.
// node dev/v82/nuove/test-isola.mjs
import assert from 'node:assert/strict';
import {existsSync,readFileSync,statSync} from 'node:fs';
import vm from 'node:vm';
const via=f=>new URL('../../../sfide/sito/'+f,import.meta.url),sito=f=>readFileSync(via(f),'utf8'),peso=f=>statSync(via(f)).size;
const palazzi=JSON.parse(sito('lezioni/palazzi.json')),{OGG}=await import(via('lezioni/oggetti.js')),{ISOLE}=await import(via('lezioni/isola/posti.js'));
const {moneta,tondello,fiammella,METALLI,FORME}=await import(via('lezioni/isola/monete.js')),{apri}=await import(via('lezioni/isola/scena.js'));
const R=JSON.parse(sito('lezioni/isola/rally.json')),codiceIsola=sito('lezioni/isola.js');
const TROPPO=1.5e6;let lucerne=0,posti=0;

/* 1. ogni isola: un posto per capitolo, una moneta diversa per posto, una lucerna per lezione */
for(const [nome,I] of Object.entries(ISOLE)){
 const corsi=Object.keys(I.facce),capitoli=corsi.flatMap(k=>{const c=palazzi.find(a=>a.k===k);assert.ok(c,`${nome}: manca il corso ${k}`);return c.cap.map(x=>({k,c:x.n,lez:x.lez}))});
 assert.deepEqual(I.posti.map(p=>p.k+p.c),capitoli.map(p=>p.k+p.c),nome+': i posti non sono i capitoli, nello stesso ordine');
 assert.equal(new Set(I.posti.map(p=>p.moneta)).size,I.posti.length,nome+': due capitoli con la stessa moneta');
 assert.equal(new Set(I.posti.map(p=>p.nome)).size,I.posti.length,nome+': due posti con lo stesso nome');
 for(const p of I.posti){
  const id=`${nome} ${p.k}-${p.c}`;assert.ok(OGG[p.moneta],id+' senza disegno');
  // il fatto si legge in un fumetto sul telefono: corto, intero, senza lineette, e dice da dove viene
  assert.ok(p.fatto.length<=160&&/\.$/.test(p.fatto),`${id}: ${p.fatto.length} caratteri`);assert.doesNotMatch(p.fatto+p.nome,/[—–]/,id);assert.ok(p.fonte.length>8,id+' senza fonte');assert.ok(p.nome.length<=24,id+' nome lungo');posti++;
 }
 for(const k of corsi){const f=I.facce[k];assert.ok(METALLI[f.metallo]&&f.nome&&f.speciale&&f.alba&&f.cosa,nome+k);assert.ok(peso(`lezioni/isola/${nome}-${k}.webp`)>5e3,'Manca la moneta speciale di '+k)}
 assert.ok(FORME[I.materia],nome+' senza la forma della moneta');
 const D=JSON.parse(sito(`lezioni/isola/${nome}.json`));
 assert.equal(D.nome,nome);assert.equal(D.posti.length,I.posti.length);assert.equal(D.lucerne.length,capitoli.reduce((s,c)=>s+c.lez.length,0));lucerne+=D.lucerne.length;
 capitoli.forEach((c,i)=>assert.equal(D.lucerne.filter(l=>l.p===i).length,c.lez.length,`${nome}: lucerne di ${c.k}-${c.c}`));
 // il giro si fa in un verso solo: le lucerne sono in fila come le lezioni, e ognuna sta vicino al suo posto
 const G=Math.PI*2,corto=a=>((a+G*1.5)%G)-G/2;for(const l of D.lucerne)assert.ok(Math.abs(corto(l.a-D.posti[l.p].a))<G/D.posti.length*.62,`${nome}: una lucerna è lontana dal suo posto`);
 // il file si apre e ogni triangolo usa punti che esistono
 const M=await apri(D);assert.equal(M.I.length,D.indici);let max=0;for(const i of M.I)if(i>max)max=i;assert.ok(max<D.vertici,nome+': triangoli fuori dal modello');
 // le parti che si muovono hanno un nome che il programma conosce
 for(const p of D.parti.slice(1))assert.ok(codiceIsola.includes(p.nome)||codiceIsola.includes(p.nome.replace(/\d$/,'')),'Nessuno muove '+p.nome);
}
/* 2. le monete si disegnano in ogni stato, e la moneta vuota ha uno spicchio per lezione */
for(const p of Object.values(ISOLE).flatMap(i=>i.posti)){
 assert.match(moneta({disegno:p.moneta,metallo:1}),/^<svg .*<\/svg>$/s);for(let n=1;n<=6;n++)assert.equal((tondello({disegno:p.moneta,fatte:1,tot:n,numero:p.c}).match(/stroke-linecap="round" fill="none"/g)||[]).length,n,'spicchi di '+p.moneta)}
for(const s of['spenta','accesa','fioca','viola'])assert.match(fiammella(s),new RegExp('class="fi '+s));
/* 3. Rally: ogni mossa che il programma chiede sta nel foglio delle figure */
for(const [,m] of codiceIsola.matchAll(/fai\('(\w+)'/g))assert.ok(R.mosse[m]?.p.length===R.mosse[m]?.n,'Rally non sa fare: '+m);
for(const m of Object.values(R.mosse))for(const [x,y] of m.p)assert.ok(x>=0&&y>=0&&x+m.w<=R.w&&y+m.h<=R.h);
/* 4. tutto quello che serve sta nel guscio, così l'isola si apre anche senza rete, e pesa quanto promesso */
const sw=sito('sw.js'),file=['isola.js','isola.css','isola/scena.js','isola/posti.js','isola/monete.js','isola/rally.json','isola/rally.webp',...Object.entries(ISOLE).flatMap(([n,I])=>[`isola/${n}.json`,...Object.keys(I.facce).map(k=>`isola/${n}-${k}.webp`)])];
for(const f of file){assert.ok(existsSync(via('lezioni/'+f)),f);assert.ok(sw.includes(`./lezioni/${f}`),f+' non è nel guscio')}
const totale=file.reduce((s,f)=>s+peso('lezioni/'+f),0);assert.ok(totale<TROPPO,`L'isola pesa ${totale}`);
for(const [,f] of codiceIsola.matchAll(/from '\.\/([^']+)'/g))assert.ok(sw.includes('./lezioni/'+f),f+' serve all’isola ma non è nel guscio');

/* 5. lo stato: chi sta sull'isola, chi nel palazzo, e le monete che nessuno perde */
const archivio=new Map(),raw={getItem:k=>archivio.get(k)??null,setItem:(k,v)=>archivio.set(k,String(v)),removeItem:k=>archivio.delete(k),key:i=>[...archivio.keys()][i]??null,get length(){return archivio.size}};
const localStorage=vm.runInNewContext(sito('storage82.js').replaceAll('export const','const')+'\nlocalStorage',{window:{localStorage:raw}});
const env={assert,console,localStorage,URL,setTimeout,clearTimeout,navigator:{language:'it-IT'},location:{hostname:'localhost',origin:'http://localhost',pathname:'/',hash:''},React:{useSyncExternalStore:(_,g)=>g(),createElement:(type,props,...kids)=>({type,props,kids})}};
const codice=sito('ordine.js').replace(/^import .*? from '\.\/.*?';$/gm,'').replace(/^import\s+([^;]*?)\s+from '(react|lucide-react)';/gm,(_,d)=>{for(const i of d.match(/{([\s\S]+)}/)[1].split(','))env[i.trim().split(/\s+as\s+/).pop()]=()=>{};return ''}).replace(/^export function /gm,'function ');
Object.assign(env,{useState:()=>[true,()=>{}],isole:Object.fromEntries(Object.entries(ISOLE).map(([n,I])=>[n,Object.keys(I.facce).join()])),nomi:Object.fromEntries(Object.entries(ISOLE).map(([n,I])=>[n,I.nome]))});
vm.runInNewContext(codice+'\n('+verifica.toString()+')()',env,{filename:'ordine.js'});
function verifica(){
 K={flShuffle:a=>a,albumLoad:()=>({}),losProgress:[],flActLoad:()=>({}),flStudied:()=>false,albumLearn:()=>{},albumReview:()=>{},setStats:()=>{}};
 const riapri=()=>{s2=null;return s2get()};
 assert.equal(Object.keys(ISOLE100).map(n=>n+':'+ISOLE100[n].corsi).join(' '),Object.keys(isole).map(n=>n+':'+isole[n]).join(' '),'casa.js e posti.js non dicono le stesse isole');
 for(const n in ISOLE100){assert.equal(ISOLE100[n].t,nomi[n]);for(const k of ISOLE100[n].corsi){assert.ok(PROGRAMMA100[k]);assert.equal(isola100(k),n)}}
 for(const k of BASI100.filter(a=>!Object.values(ISOLE100).some(i=>i.corsi.includes(a))))assert.equal(isola100(k),null,k+' deve restare nel palazzo');
 // chi preferisce il palazzo, o ha un telefono che non disegna l'isola, trova il palazzo con tutto dentro
 s2set({forma100:'palazzo'});riapri();assert.equal(isola100('Ba1'),null);s2set({forma100:null});riapri();assert.equal(isola100('Ba1'),'sardi');
 piatto100=true;assert.equal(isola100('Ba1'),null);piatto100=false;
 // chi aveva già messo dei tetti ha i test superati e le monete ancora da battere
 s2set({tetti100:{'Ba1-1':1766e9,'Ba1-2':1767e9},conio100:undefined});riapri();let s=stato100();assert.equal(Object.keys(s.tetti).length,2);assert.equal(Object.keys(s.conio).length,0);
 conia100(['Ba1-1']);riapri();s=stato100();assert.ok(s.conio['Ba1-1']>1766e9);assert.equal(s.conio['Ba1-2'],undefined);
 // battere due volte non cambia la data, e una moneta non cancella le altre
 s2set(q=>({conio100:{...q.conio100,'Ba1-1':123}}));conia100(['Ba1-1','Ba1-2','Ba1']);riapri();s=stato100();assert.equal(s.conio['Ba1-1'],123);assert.ok(s.conio['Ba1-2']&&s.conio.Ba1);assert.equal(Object.keys(s.tetti).length,2,'Battere non tocca i test');
 // passare a un'altra materia porta al primo capitolo da fare, e la casa segue
 passaA100('Nu1');riapri();assert.equal(JSON.stringify(s2get().qui100),'{"k":"Nu1","c":1}');assert.equal(dove100(),'Nu1');assert.equal(isola100(dove100()),null);
 for(const e of elenco100('Nu1').filter(e=>e.nuova.c===1))annota100(e.nuova.id,{s:1,t:Date.now(),g:0});s2set(q=>({basi:[...new Set([...(q.basi||[]),...elenco100('Nu1').filter(e=>e.nuova.c===1).flatMap(e=>e.nuova.chiavi)])]}));riapri();passaA100('Nu1');riapri();assert.equal(s2get().qui100.c,2);
 passaA100('Ba1');riapri();assert.equal(isola100(dove100()),'sardi');
}
console.log(`OK · Isola: ${posti} posti con fatto, fonte e moneta, ${lucerne} lucerne come le lezioni, ${(totale/1e6).toFixed(2).replace('.',',')} MB in tutto. Palazzo, monete e date al sicuro.`);
