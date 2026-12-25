import {createRequire} from 'node:module';const {chromium}=createRequire('/')('playwright');const b=await chromium.launch(),p=await b.newPage({viewport:{width:402,height:716},deviceScaleFactor:2});
await p.setContent('<style>@keyframes a{to{transform:translateX(1000px)}}#x{width:20px;height:20px;background:red;animation:a 10s linear forwards}#y{width:20px;height:20px;background:blue;transition:transform 10s linear}</style><div id=x></div><div id=y></div>');
const c=await p.context().newCDPSession(p),avanti=ms=>new Promise(ok=>{c.once('Emulation.virtualTimeBudgetExpired',ok);c.send('Emulation.setVirtualTimePolicy',{policy:'advance',budget:ms})});
await c.send('Emulation.setVirtualTimePolicy',{policy:'pause'});
await p.evaluate(()=>{window.L=[];const f=t=>{L.push(t);requestAnimationFrame(f)};requestAnimationFrame(f);y.style.transform='translateX(1000px)'});
const leggi=()=>p.evaluate(()=>({now:performance.now(),raf:L.at(-1),n:L.length,tl:document.timeline.currentTime,x:new DOMMatrix(getComputedStyle(x).transform).e,y:new DOMMatrix(getComputedStyle(y).transform).e}));
const a=await leggi(),T=Date.now();for(let i=0;i<30;i++){await avanti(33.3333);await c.send('Page.captureScreenshot',{format:'jpeg',quality:50,clip:{x:0,y:0,width:402,height:716,scale:2}})}
const z=await leggi();const d=k=>(z[k]-a[k]).toFixed(1);console.log('vero ms',Date.now()-T,'| performance.now',d('now'),'| rAF',d('raf'),'giri',z.n-a.n,'| timeline',d('tl'),'| css anim px',d('x'),'| transizione px',d('y'),'(attesi 100)');await b.close();
