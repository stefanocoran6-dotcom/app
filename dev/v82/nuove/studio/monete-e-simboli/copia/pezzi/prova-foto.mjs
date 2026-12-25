import fs from 'node:fs';import {serve,open} from '../../harness/kit.mjs';
const Q=new URL('../',import.meta.url).pathname,s=await serve(Q+'sito'),B='http://127.0.0.1:'+s.port,R=JSON.parse(fs.readFileSync(Q+'regia.json','utf8')).a3;
const FAI=fs.readFileSync(new URL('../../harness/stati.mjs',import.meta.url).pathname,'utf8').match(/const FAI=`([\s\S]*?)`;/)[1];setTimeout(()=>process.exit(1),40000);
const o=await open(B,{w:402,h:716,dpr:2,state:{}}),p=o.page;
await p.waitForFunction(()=>window.__ev&&window.__nav);for(const f of R.fai)await p.evaluate(([F,a])=>window.__ev('('+F+')')(...a),[FAI,f]);await p.reload();await p.waitForTimeout(3300);await p.evaluate(([k,x])=>window.__ev('(k,c)=>vaiStrada100(window.__nav,k,c)')(k,x),R.qui);await p.waitForTimeout(1200);await p.evaluate(R.prima);await p.waitForTimeout(1500);
const c=await p.context().newCDPSession(p);
for(const [n,q] of [['clip2',{clip:{x:0,y:0,width:402,height:716,scale:2}}],['clip1',{clip:{x:0,y:0,width:402,height:716,scale:1}}],['intero',{}]])for(let i=0;i<3;i++){const T=Date.now(),f=await c.send('Page.captureScreenshot',{format:'jpeg',quality:93,optimizeForSpeed:true,...q});fs.writeFileSync(Q+`foto/pf-${n}-${i}.jpg`,Buffer.from(f.data,'base64'));console.log(n,i,Date.now()-T)}
await o.browser.close();s.close();process.exit(0);
