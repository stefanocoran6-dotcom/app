// stati.mjs OUT NOMI  → l'app vera con progressi veri. Ogni caso: prepara lo stato con le funzioni dell'app, ricarica, fotografa
import {serve,open} from './kit.mjs';import fs from 'node:fs';
const [,,out,quali='']=process.argv;fs.mkdirSync(out,{recursive:true});
const s=await serve(process.env.SITO||new URL('../../../../../../sfide/sito',import.meta.url).pathname),B='http://127.0.0.1:'+s.port;
const FAI=`(k,n,{tetti=[],giorni=0,g=0,togli=0}={})=>{const es=sequenza91(rotta79(k)).filter(e=>PROGRAMMA100[k]?e.nuova:true).slice(0,n),t=Date.now()-giorni*864e5,basi=[],nuove={},fatte={};
 for(const e of es){if(e.nuova){basi.push(...e.nuova.chiavi);nuove[e.nuova.id]={s:1,t,g,r:0}}else if(e.screen==='lezione')basi.push(e.key);else fatte[e.id]=1}
 s2set(q=>({basi:[...new Set([...q.basi,...basi])],nuove100:{...q.nuove100,...nuove},cammino91:{...q.cammino91,fatte:{...q.cammino91?.fatte,...fatte}},tetti100:{...q.tetti100,...Object.fromEntries(tetti.map(c=>[k+'-'+c,t]))}}));return es.length}`;
const casi={
 prova:{fai:[['Ba1',4]],passi:['foto']},
 secondo:{fai:[['Ba1',4,{tetti:[1]}]],passi:['foto',['scorri',900],'foto']},
 finita:{fai:[['Ba1',99,{tetti:[1,2,3,4,5,6,7]}]],passi:['foto',['scorri',700],'foto']},
 vecchio:{fai:[['Ob1',9]],qui:['Ob1',2],passi:['foto',['scorri',800],'foto']},
 citta3:{dpr:2,fai:[['Ba1',99,{tetti:[1,2,3,4,5,6,7]}],['Ba2',14,{tetti:[1,2]}],['Az1',30],['Ob1',60],['Ec1',12]],vai:'catalogo',passi:['foto',['scorri',480],'foto',['scorri',1500],'foto',['scorri',3200],'foto']},
 citta:{fai:[['Ba1',99,{tetti:[1,2,3,4,5,6,7]}],['Ba2',14,{tetti:[1,2]}],['Az1',30],['Ob1',60],['Ec1',12]],vai:'catalogo',passi:['foto',['scorri',620],'foto']},
 oggi:{fai:[['Ba1',9,{giorni:5,tetti:[1,2]}]],passi:['foto',['js',"(()=>{const r=[...document.querySelectorAll('*')].find(e=>e.shadowRoot?.querySelector('.giro')).shadowRoot;r.querySelector('.testata button:last-child').click()})()"],['attendi',700],'foto']},
 grande:{w:1280,h:820,fai:[['Ba1',11,{tetti:[1,2]}]],passi:['foto']},
 piccolo:{w:320,h:568,fai:[['Ba1',11,{tetti:[1,2]}]],passi:['foto']},
 fermo:{reduced:true,fai:[['Ba1',6,{tetti:[1]}]],passi:['foto']},
 cerca:{fai:[['Ba1',3]],vai:'catalogo',passi:[['scrivi','btp'],['attendi',500],'foto',['scrivi','zzzz'],['attendi',400],'foto']},
};
const lista=(quali?quali.split(','):Object.keys(casi));let q=0;
async function uno(n){const c=casi[n],o=await open(B,{w:c.w||390,h:c.h||664,dpr:c.dpr||1.5,state:{},touch:(c.w||390)<700,reduced:!!c.reduced}),p=o.page;let i=0;
 try{await p.waitForFunction(()=>window.__ev&&window.__nav,null,{timeout:15000});
  for(const f of c.fai)await p.evaluate(([F,a])=>window.__ev('('+F+')')(...a),[FAI,f]);
  if(c.qui)await p.evaluate(([k,x])=>window.__ev('(k,c)=>vaiStrada100(window.__nav,k,c)')(k,x),c.qui);
  await p.waitForTimeout(500);await p.reload();await p.waitForTimeout(3200);
  if(c.vai){const T=Date.now();await p.evaluate(v=>window.__nav.go(v),c.vai);await p.waitForTimeout(1500)}
  for(const a of c.passi){const [m,x]=[].concat(a);
   if(m==='foto')await p.screenshot({path:`${out}/${n}-${i++}.png`});
   if(m==='attendi')await p.waitForTimeout(x);
   if(m==='js')await p.evaluate(x);
   if(m==='scrivi'){await p.locator('input[type=search]').first().fill(x)}
   if(m==='scorri'){await p.evaluate(y=>{const r=[...document.querySelectorAll('*')].filter(e=>e.shadowRoot).map(e=>e.shadowRoot).at(-1);const g=r.querySelector('.cap:not([inert])')||r.querySelector('.mappa')||[...r.querySelectorAll('*')].find(e=>e.scrollHeight>e.clientHeight+40&&/auto|scroll/.test(getComputedStyle(e).overflowY));g.scrollTop=y},x);await p.waitForTimeout(500)}
  }
 }catch(e){console.log(n,'ERR',e.message.split('\n')[0])}
 if(o.errors.length)console.log(n,o.errors.slice(0,4).join('\n   '));await o.browser.close()}
await Promise.all([0,1,2].map(async()=>{while(q<lista.length)await uno(lista[q++])}));s.close();
