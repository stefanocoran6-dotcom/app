import fs from 'node:fs';import {serve,open} from '../../harness/kit.mjs';const s=await serve(new URL('../sito',import.meta.url).pathname),o=await open('http://127.0.0.1:'+s.port,{w:402,h:716,dpr:1,state:{}}),p=o.page;setTimeout(()=>process.exit(1),50000);
const FAI=fs.readFileSync(new URL('../../harness/stati.mjs',import.meta.url).pathname,'utf8').match(/const FAI=`([\s\S]*?)`;/)[1];
await p.waitForFunction(()=>window.__ev&&window.__nav);await p.evaluate(([F,a])=>window.__ev('('+F+')')(...a),[FAI,['Nu1',0,{tetti:[]}]]);await p.reload();await p.waitForTimeout(3000);
await p.evaluate(()=>window.__ev('(k,c)=>vaiStrada100(window.__nav,k,c)')('Nu1',1));await p.waitForTimeout(1500);
console.log(await p.evaluate(()=>window.__strada.cap().map(c=>c.n+':'+(c.righe?.length??'?')).join(' ')));await o.browser.close();s.close();process.exit(0);
