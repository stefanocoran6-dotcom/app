// Una pagina di prova che si apre da sola, per vedere la versione nuova sul telefono prima di pubblicarla.
// Dentro ci sono gli stessi moduli dell'app (apertura, strada, città, lezioni, prove, palestra). Le altre schermate non ci sono.
// Dalla radice del progetto, dopo node sfide/prepara-sito.mjs:  node dev/v82/nuove/prova/genera.mjs <cartella di uscita>
import {readFileSync,writeFileSync,cpSync,mkdirSync,rmSync} from 'node:fs';
import {fileURLToPath} from 'node:url';
import {join,resolve} from 'node:path';
import vm from 'node:vm';
const fuori=resolve(process.argv[2]??''),qui=f=>fileURLToPath(new URL(f,import.meta.url)),via=f=>qui('../../../../sfide/sito/'+f),leggi=f=>readFileSync(f,'utf8');
if(!process.argv[2])throw Error('Manca la cartella di uscita');
rmSync(join(fuori,'lezioni'),{recursive:true,force:true});mkdirSync(fuori,{recursive:true});
cpSync(via('lezioni'),join(fuori,'lezioni'),{recursive:true});
for(const f of['index.html','prova.css','prova.js'])cpSync(qui(f),join(fuori,f));

// i corsi come li vede l'app, letti dalle sue funzioni vere e senza progressi
const archivio=new Map(),raw={getItem:k=>archivio.get(k)??null,setItem:(k,v)=>archivio.set(k,String(v)),removeItem:k=>archivio.delete(k),key:i=>[...archivio.keys()][i]??null,get length(){return archivio.size}};
const localStorage=vm.runInNewContext(leggi(via('storage82.js')).replaceAll('export const','const')+'\nlocalStorage',{window:{localStorage:raw}});
const env={console,localStorage,URL,setTimeout,clearTimeout,navigator:{language:'it-IT'},location:{hostname:'localhost',origin:'http://localhost',pathname:'/',hash:''},React:{useSyncExternalStore:(_,g)=>g(),createElement:(type,props,...kids)=>({type,props,kids})}};
const codice=leggi(via('ordine.js')).replace(/^import .*? from '\.\/.*?';$/gm,'').replace(/^import\s+([^;]*?)\s+from '(react|lucide-react)';/gm,(_,d)=>{for(const i of d.match(/{([\s\S]+)}/)[1].split(','))env[i.trim().split(/\s+as\s+/).pop()]=()=>{};return ''}).replace(/^export function /gm,'function ');
Object.assign(env,{useState:()=>[true,()=>{}]});
function estrai(){
 K={flShuffle:a=>a,albumLoad:()=>({}),losProgress:[],flActLoad:()=>({}),flStudied:()=>false,albumLearn:()=>{},albumReview:()=>{},setStats:()=>{}};
 const aree=citta100().aree;
 return aree.flatMap(a=>a.corsi.map(c=>{
  s2=null;s2set({qui100:{k:c.k,c:1}});const S=strada100(),P=PROGRAMMA100[c.k],riga=r=>({id:r.id,t:r.t,tipo:r.tipo,min:r.min,...(r.i?{i:r.i}:{})});
  return {k:c.k,area:a.id,zona:a.nome,titolo:c.t,materia:c.m,nuovo:S.nuovo,cap:S.cap.map(x=>({n:x.n,q:x.q,...(P?{storia:P.cap[x.n].storia,sai:P.cap[x.n].sai}:{}),
   righe:x.righe.map(r=>{const l=P?.lez.find(l=>l.c===x.n&&l.i===r.i);return {...riga(r),...(l?{p:l.p,s:l.s}:{})}}),...(x.altre?.length?{altre:x.altre.map(riga)}:{})}))}}));
}
const corsi=JSON.parse(vm.runInNewContext(codice+'\nJSON.stringify(('+estrai.toString()+')())',env,{filename:'ordine.js'}));
// quali capitoli sono già spiegati fino all'ultimo passaggio: tutti quelli scritti, meno quelli ancora nell'elenco
const vecchi=new Set(leggi(qui('../officina/vecchi.txt')).split('\n').map(r=>r.trim()).filter(r=>r&&!r.startsWith('#')).map(r=>r.replace(' ','-')));
for(const c of corsi)if(c.nuovo)for(const x of c.cap)if(!vecchi.has(c.k+'-'+x.n))x.pronto=1;
writeFileSync(join(fuori,'corsi.json'),'[\n'+corsi.map(c=>JSON.stringify(c)).join(',\n')+'\n]\n');
const L=corsi.filter(c=>c.nuovo).flatMap(c=>c.cap),n=v=>v.reduce((a,x)=>a+x.righe.length,0);
console.log(`Prova pronta in ${fuori}: ${corsi.length} corsi, ${n(L)} lezioni nuove, di cui ${n(L.filter(x=>x.pronto))} già spiegate fino in fondo.`);
