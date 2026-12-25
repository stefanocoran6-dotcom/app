// Tira fuori le domande vere dal motore dell'app (GEN), livello per livello.  node domande.mjs
import fs from 'node:fs';
const t=fs.readFileSync('/home/user/app/ordine.js','utf8'),pezzo=(da,a)=>{const i=t.indexOf(da),j=t.indexOf(a,i+da.length);if(i<0||j<0)throw Error('manca '+da);return t.slice(i,j)};
const motore=pezzo('const GEN = (() => {','\n})();')+'\n})();',costanti=pezzo('const ARENA_V','// ---- quello che resta salvato'),domande=pezzo('const semeDa','// ---- la sfida a distanza viaggia');
export const api=new Function('LANG','CUR',`${motore}\n${costanti}\n${domande}\nreturn{GEN,garaTesto,semeDa,giornoDomande}`)('it','€');
if(process.argv[1].endsWith('domande.mjs')){const{GEN,garaTesto}=api;const T=GEN.tipi.filter(x=>!x.lab);console.log(GEN.tipi.length,T.length);for(const x of T){const N=GEN.crea(x.id,12345),q=garaTesto(N);console.log(x.id,'liv',x.liv,'tema',x.tema,'|',q.q.replace(/\n/g,' ⏎ ').slice(0,230),'|',q.options.join(' / '),'| giusta',q.ans)}
const N=GEN.crea('sharpe',7)??GEN.crea(T[0].id,7);console.log(JSON.stringify(garaTesto(N),null,1).slice(0,1800))}
