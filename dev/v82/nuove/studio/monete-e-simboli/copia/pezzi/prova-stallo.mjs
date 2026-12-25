import fs from 'node:fs';import {serve,open} from '../../harness/kit.mjs';
const Q=new URL('../',import.meta.url).pathname,s=await serve(Q+'sito'),B='http://127.0.0.1:'+s.port,R=JSON.parse(fs.readFileSync(Q+'regia.json','utf8')).a3;
const FAI=fs.readFileSync(new URL('../../harness/stati.mjs',import.meta.url).pathname,'utf8').match(/const FAI=`([\s\S]*?)`;/)[1],T=Date.now(),log=(...x)=>console.log(((Date.now()-T)/1000).toFixed(1),...x);
setTimeout(()=>{log('STALLO');process.exit(1)},40000);
const o=await open(B,{w:402,h:716,dpr:2,state:{}}),p=o.page;p.on('console',m=>log('C',m.text().slice(0,160)));p.on('pageerror',e=>log('ERR',e.message));
await p.waitForFunction(()=>window.__ev&&window.__nav);for(const f of R.fai)await p.evaluate(([F,a])=>window.__ev('('+F+')')(...a),[FAI,f]);await p.reload();await p.waitForTimeout(3300);await p.evaluate(([k,x])=>window.__ev('(k,c)=>vaiStrada100(window.__nav,k,c)')(k,x),R.qui);await p.waitForTimeout(1200);await p.evaluate(R.prima);await p.waitForTimeout(1500);log('pronta');
const c=await p.context().newCDPSession(p);const avanti=ms=>new Promise(ok=>{c.once('Emulation.virtualTimeBudgetExpired',ok);c.send('Emulation.setVirtualTimePolicy',{policy:'advance',budget:ms})});
await c.send('Emulation.setVirtualTimePolicy',{policy:'pause'});log('ferma');
await p.evaluate("(()=>{const radice=()=>[...document.querySelectorAll('*')].filter(e=>e.shadowRoot).map(e=>e.shadowRoot).at(-1);radice().querySelector('.adesso.prova')?.click();console.log('cliccato')})()");log('clic fatto');
for(let i=0;i<+process.argv[2];i++){await avanti(33.333);const f=await c.send('Page.captureScreenshot',{format:'jpeg',quality:80,optimizeForSpeed:true,clip:{x:0,y:0,width:402,height:716,scale:1}});if(i%5===0){fs.writeFileSync(Q+`fotogrammi/st-${String(i).padStart(3,'0')}.jpg`,Buffer.from(f.data,'base64'));log('foto',i)}}
await o.browser.close();s.close();process.exit(0);
