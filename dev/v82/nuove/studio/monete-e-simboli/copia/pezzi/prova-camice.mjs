import fs from 'node:fs';import {serve,open} from '../../harness/kit.mjs';
const Q=new URL('../',import.meta.url).pathname,s=await serve(Q+'sito'),B='http://127.0.0.1:'+s.port,R=JSON.parse(fs.readFileSync(Q+'regia.json','utf8')).a3;
const FAI=fs.readFileSync(new URL('../../harness/stati.mjs',import.meta.url).pathname,'utf8').match(/const FAI=`([\s\S]*?)`;/)[1];setTimeout(()=>process.exit(1),40000);
const o=await open(B,{w:402,h:+process.argv[2],dpr:2,state:{}}),p=o.page;
await p.waitForFunction(()=>window.__ev&&window.__nav);for(const f of R.fai)await p.evaluate(([F,a])=>window.__ev('('+F+')')(...a),[FAI,f]);await p.reload();await p.waitForTimeout(3300);await p.evaluate(([k,x])=>window.__ev('(k,c)=>vaiStrada100(window.__nav,k,c)')(k,x),R.qui);await p.waitForTimeout(1200);await p.evaluate(R.prima);
for(const t of [100,1500]){await p.waitForTimeout(t);console.log(t,await p.evaluate(()=>{const r=[...document.querySelectorAll('*')].filter(e=>e.shadowRoot).map(e=>e.shadowRoot).at(-1),q=r.querySelector('.omino');return [...q.querySelectorAll('*')].slice(0,6).map(e=>e.tagName+'.'+e.className+' '+(e.src?e.src.slice(-60)+' '+e.complete+' '+e.naturalWidth:'')+' '+getComputedStyle(e).cssText.slice(0,0)+JSON.stringify(e.getBoundingClientRect())).join('\n')}))}
await o.browser.close();s.close();process.exit(0);
