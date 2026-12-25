// Un movimento, fermato a più istanti: ferma le transizioni con getAnimations e le porta avanti a mano.  node attimi.mjs OUT "query" "azione" t1,t2,… [W H]
import {serve} from './server.mjs';import {createRequire} from 'node:module';import {execFileSync} from 'node:child_process';
const {chromium}=createRequire('/')('playwright'),[,,out,q,az,T,W='393',H='760']=process.argv,s=await serve(),b=await chromium.launch(),c=await b.newContext({viewport:{width:+W,height:+H},hasTouch:true}),p=await c.newPage();p.on('pageerror',e=>console.log('ERR',e.message));
await p.goto(`http://127.0.0.1:${s.porta}/prova.html?${q}`);await p.waitForFunction(()=>window.pronto,null,{timeout:15000});await p.waitForTimeout(1100);
await p.evaluate(`(()=>{window.R=document.querySelector('#tel>div').shadowRoot.firstElementChild.shadowRoot;${az};R.firstElementChild?.offsetHeight;window.AN=[...R.getAnimations?.()??[],...document.getAnimations()].filter(a=>a.constructor.name==='CSSTransition');AN.forEach(a=>a.pause())})()`);
const F=[];for(const t of T.split(',')){await p.evaluate(t=>AN.forEach(a=>{try{a.currentTime=t}catch{}}),+t);const f=`${out}.${t}.png`;await p.screenshot({path:f});F.push(f)}
await b.close();s.chiudi();execFileSync('montage',[...F,'-tile',`${F.length}x`,'-resize','60%','-geometry','+6+6','-background','#e7e1f6',out]);execFileSync('rm',F);console.log(out);
