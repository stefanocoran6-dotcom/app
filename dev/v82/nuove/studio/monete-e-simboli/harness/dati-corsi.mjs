// Scarica dall'app (copia locale) l'albero vero: materie, corsi, capitoli, lezioni, minuti, prerequisiti, traguardi
import fs from 'node:fs';import {serve,open} from './kit.mjs';
const s=await serve(new URL('../../../../../../sfide/sito',import.meta.url).pathname),o=await open('http://127.0.0.1:'+s.port,{w:402,h:874,dpr:1,state:{}}),p=o.page;
await p.waitForFunction(()=>window.__mappa&&window.__nav,null,{timeout:20000});
const d=await p.evaluate(()=>{const m=__mappa(),ev=__ev;
 const cats=m.cats.map(a=>({id:a.id,nome:a.nome,mat:a.mat.map(t=>({chiavi:Object.keys(t).filter(k=>typeof t[k]!=='object'),nome:t.nome,f:t.f??t.frase??t.desc,corsi:t.corsi.map(C=>({k:C.code,t:C.title,altro:Object.fromEntries(Object.entries(C).filter(([k,v])=>typeof v!=='object'&&typeof v!=='function')),pre:C.pre?JSON.parse(JSON.stringify(C.pre,(k,v)=>k==='corso'||k==='mat'?undefined:v)).slice?.(0,6):null,caps:C.caps.map(x=>{let L=[];try{L=ev('sezione91')(x)}catch(e){}return{n:x.n,q:x.q,tipi:L.map(a=>a.tipo),tit:L.map(a=>a.titolo),min:L.reduce((n,a)=>n+(a.min||a.l?.minutes||0),0),nuove:L.filter(a=>a.nuova).length}})}))}))}));return cats});
fs.writeFileSync(new URL('../lavoro/corsi.json',import.meta.url).pathname,JSON.stringify(d,null,1));
for(const a of d){console.log('##',a.id,a.nome);for(const m of a.mat){console.log('  •',m.nome,m.chiavi.join(','),'|',m.f);for(const c of m.corsi)console.log('     ',c.k,c.t,'·',c.caps.length,'cap ·',c.caps.reduce((n,x)=>n+x.tit.length,0),'lez ·',c.caps.reduce((n,x)=>n+x.min,0),'min · pre',JSON.stringify(c.pre)?.slice(0,120),'·',Object.keys(c.altro).join(','))}}
await o.browser.close();s.close();process.exit(0);
