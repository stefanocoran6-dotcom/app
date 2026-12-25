// Fotografa la prima schermata di ognuna delle sedici strade, dalla copia di prova dell'app (senza la barra in basso: quella è viva nella prova).  node fa-strade.mjs
import fs from 'node:fs';import {serve,open} from '../harness/kit.mjs';
const S=new URL('../',import.meta.url).pathname,s=await serve(S+'copia/sito'),B='http://127.0.0.1:'+s.port,A=JSON.parse(fs.readFileSync(S+'percorso/argomenti.json','utf8')),O=JSON.parse(fs.readFileSync(S+'percorso/obiettivi.json','utf8'));
// la prima schermata di ogni strada, e quella del capitolo da cui parte ogni tappa di un obiettivo
const QUI={Nu1:6},L=A.map(a=>({id:a.id,k:a.k,c:QUI[a.k]??1,f:a.id}));for(const o of O)for(const t of o.tappe){const a=A.find(a=>a.id===t.id),c=t.cap[0];if(c>1&&!['Ba1','Ba2','Nu1'].includes(a.k)&&!L.some(x=>x.f===a.id+'-'+c))L.push({id:a.id,k:a.k,c,f:a.id+'-'+c})}
// e quelle dei corsi avanzati, che stanno nella città di notte
for(const a of A)for(const x of a.poi)L.push({id:a.id,k:x.k,c:1,f:x.k});
if(process.argv[2])L.splice(0,L.length,...L.filter(x=>new RegExp(process.argv[2]).test(x.f)));
const FAI=fs.readFileSync(S+'harness/stati.mjs','utf8').match(/const FAI=`([\s\S]*?)`;/)[1],T=Date.now();let q=0;
// Basi finite, cinque capitoli su dieci dei conti: lo stesso punto di partenza della città
const STATO=[['Ba1',99,{tetti:[1,2,3,4,5,6,7]}],['Ba2',99,{tetti:[1,2,3,4,5,6,7,8]}],['Nu1',18,{tetti:[1,2,3,4,5]}]];
const lavora=async()=>{const o=await open(B,{w:402,h:874,dpr:2,state:{}}),p=o.page;await p.waitForFunction(()=>window.__ev&&window.__nav,null,{timeout:20000});for(const f of STATO)await p.evaluate(([F,a])=>window.__ev('('+F+')')(...a),[FAI,f]);
  while(q<L.length){const a=L[q++];await p.evaluate(([k,c])=>window.__ev('(k,c)=>vaiStrada100(window.__nav,k,c)')(k,c),[a.k,a.c]);await p.waitForTimeout(250);await p.reload();await p.waitForFunction(()=>window.__ev&&window.__nav,null,{timeout:20000});await p.waitForTimeout(3300);
    await p.addStyleTag({content:'.o-tabs{visibility:hidden!important}'});await p.screenshot({path:S+`percorso/strade/${a.f}.png`})}
  if(o.errors.length)console.log(o.errors.slice(0,3));await o.browser.close()};
await Promise.all([0,1,2].map(lavora));s.close();console.log(L.length,'strade',L.slice(16).map(x=>x.f).join(' '),((Date.now()-T)/1000).toFixed(0)+'s');process.exit(0);
