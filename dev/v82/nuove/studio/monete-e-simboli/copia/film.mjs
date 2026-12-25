// Il filmato, dentro la copia di prova dell'app, a tempo controllato.  node film.mjs OUT.mp4 [scene]
import fs from 'node:fs';import {execFileSync} from 'node:child_process';import {serve,open} from '../harness/kit.mjs';import {riprendi} from './gira-film.mjs';
const Q=new URL('./',import.meta.url).pathname,[,,out='film.mp4',quali='']=process.argv,W=402,H=716,D=2,FPS=30,s=await serve(Q+'sito'),B='http://127.0.0.1:'+s.port;
const FAI=fs.readFileSync(new URL('../harness/stati.mjs',import.meta.url).pathname,'utf8').match(/const FAI=`([\s\S]*?)`;/)[1],R=JSON.parse(fs.readFileSync(Q+'regia.json','utf8'));
const DITO=`([x,y,x2,ms])=>{const d=document.createElement('div');d.style.cssText='position:fixed;left:'+(x-21)+'px;top:'+(y-21)+'px;width:42px;height:42px;border-radius:50%;background:#121b2f3d;border:2px solid #ffffffb0;box-sizing:border-box;z-index:2147483647;pointer-events:none;transition:transform '+(ms||200)+'ms ease-out,opacity .28s;transform:scale(.7)';document.body.append(d);requestAnimationFrame(()=>requestAnimationFrame(()=>{d.style.transform='translateX('+(x2-x)+'px) scale(1)'}));setTimeout(()=>{d.style.opacity=0},ms||240);setTimeout(()=>d.remove(),(ms||240)+320)}`;
const scena=async(n,c)=>{const o=await open(B,{w:W,h:H,dpr:D,state:{}});try{return await gira1(n,c,o)}finally{await o.browser.close().catch(()=>0)}};
const gira1=async(n,c,o)=>{const p=o.page,dir=Q+'fotogrammi/'+n;fs.rmSync(dir,{recursive:true,force:true});fs.mkdirSync(dir,{recursive:true});let k=0;
  const gira=async(sec,via)=>{k+=await riprendi(p,{via,secondi:sec,dir,fps:FPS,da:k})},js=f=>p.evaluate(f);
  await p.waitForFunction(()=>window.__ev&&window.__nav,null,{timeout:20000});for(const f of c.fai??[])await p.evaluate(([F,a])=>window.__ev('('+F+')')(...a),[FAI,f]);if(c.fai){await p.reload();await p.waitForTimeout(3300)}
  if(c.pagina){await p.goto(B+c.pagina);await p.waitForFunction(()=>window.pronta);await p.waitForTimeout(500)}
  if(c.vai){await p.evaluate(v=>window.__nav.go(v),c.vai);await p.waitForTimeout(1800)}if(c.qui){await p.evaluate(([k,x])=>window.__ev('(k,c)=>vaiStrada100(window.__nav,k,c)')(k,x),c.qui);await p.waitForTimeout(1200)}if(c.prima){await js(c.prima);await p.waitForTimeout(c.dopoPrima??900)}
  for(const [sec,via] of c.gira)await gira(sec,via?`(()=>{const dito=${DITO};const radice=()=>[...document.querySelectorAll('*')].filter(e=>e.shadowRoot).map(e=>e.shadowRoot).at(-1);${via}})()`:null);
  if(o.errors.length)console.log(n,o.errors.slice(0,3));return[n,k]};
const N=Object.keys(R).filter(n=>!quali||quali.split(',').includes(n)),T=Date.now();const fatti=[];let q=0;await Promise.all([0,1,2].map(async()=>{while(q<N.length){const n=N[q++];try{fatti.push(await scena(n,R[n]))}catch(e){console.log(n,'ERR',e.message.split('\n')[0])}}}));s.close();
console.log(fatti.map(([n,k])=>n+' '+(k/FPS).toFixed(1)+'s').join(' · '),((Date.now()-T)/1000).toFixed(0)+'s');process.exit(fatti.length===N.length?0:1);
