// Quanta memoria occupano le figurine, pezzo per pezzo, di giorno e con la notte pronta.  node misura-memoria.mjs
import {createRequire} from 'node:module';const {chromium}=createRequire('/opt/node22/lib/node_modules/')('playwright');
const Q=new URL('./',import.meta.url).pathname,b=await chromium.launch(),x=await b.newContext({viewport:{width:+(process.argv[2]??402),height:+(process.argv[3]??874)},deviceScaleFactor:3,hasTouch:true,isMobile:true}),p=await x.newPage();
// tutte le tele mai create, contate davvero (anche quelle che la scena non conosce)
await p.addInitScript(()=>{window.__tele=new Set();const f=document.createElement.bind(document);document.createElement=(n,o)=>{const e=f(n,o);if(n==='canvas')__tele.add(new WeakRef(e));return e}});
await p.goto('file://'+Q+'esce/percorso.html#muto');await p.waitForFunction(()=>window.__pronta,null,{timeout:20000});const T=Date.now();
const vive=()=>p.evaluate(()=>{let n=0,k=0;for(const r of __tele){const e=r.deref();if(e){n+=e.width*e.height*4;k++}}for(const e of document.querySelectorAll('canvas'))n+=e.width*e.height*4;return[(n/1048576).toFixed(0)+'MB',k]});
console.log('giorno',await vive(),'scena',await p.evaluate(()=>(__prova.S.memoria()/1048576).toFixed(0)));
console.log(await p.evaluate(()=>{const S=__prova.S,R=[];const V=S.peso?.()??[];return V.sort((a,b)=>b[1]-a[1]).slice(0,14).map(x=>x.join(' ')).join('\n')}));
const t=await p.evaluate(async()=>{const t=performance.now();await __prova.preparaNotte();return Math.round(performance.now()-t)});console.log('notte pronta in',t,'ms',await vive());
await p.evaluate(()=>__prova.luce(true));await p.waitForTimeout(1300);await p.evaluate(()=>__prova.scegli('bretton'));await p.waitForTimeout(2600);console.log('di notte, da vicino',await vive());await b.close();
