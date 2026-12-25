import {createRequire} from 'node:module';
const {chromium}=createRequire('/opt/node22/lib/node_modules/')('playwright');
export const PAG='file:///tmp/claude-0/s/197548540600/scratchpad/scalata/esce/scalata.html';
export const DIR='/tmp/claude-0/s/197548540600/scratchpad/scalata/dita/';
export const REG=`(()=>{window.__diario=[];const T0=performance.now();let u='';
const vis=e=>e&&!e.hidden&&e.offsetParent!==null&&e.getBoundingClientRect().height>0;
window.__vedo=()=>{const c=document.querySelector('.corpo');if(!c)return'';const h=c.querySelector('h1,h2,.testo,h3');const cta=[...document.querySelectorAll('.cta')].filter(vis).map(e=>e.innerText.trim()+(e.disabled?'(spento)':'')).join('/');
const r=[...document.querySelectorAll('.risp')];const s=r.findIndex(e=>e.classList.contains('scelta'));
return [(document.querySelector('.conta')||{}).innerText||'',(h?h.innerText:c.innerText).slice(0,46).replace(/\\n/g,' '),'cta='+cta,'risp='+r.length+(s>=0?' scelta '+'ABC'[s]:'')].join(' | ')};
const giro=()=>{try{const s=window.__vedo();if(s!==u){u=s;window.__diario.push([Math.round(performance.now()-T0),s])}}catch(e){}requestAnimationFrame(giro)};
addEventListener('DOMContentLoaded',giro)})();`;
export async function browser(args=[]){return chromium.launch({args})}
export async function apri(b,{w=402,h=874,s=1,regia='{}',init='',ctx={},reg=true,url=PAG}={}){
 const x=await b.newContext({viewport:{width:w,height:h},deviceScaleFactor:s,hasTouch:true,isMobile:true,...ctx}),p=await x.newPage(),E=[];
 p.on('pageerror',e=>E.push('ERR '+e.message));p.on('console',m=>m.type()==='error'&&E.push('CON '+m.text()));
 await p.addInitScript(`window.__regia=${regia};${reg?REG:''}${init}`);await p.goto(url);await p.waitForFunction(()=>window.__pronta,null,{timeout:15000}).catch(()=>E.push('non pronta'));
 return{x,p,E}}
export const dorme=ms=>new Promise(r=>setTimeout(r,ms));
export async function centro(p,sel,i=0){return p.evaluate(([s,i])=>{const e=[...document.querySelectorAll(s)].filter(e=>e.offsetParent!==null)[i];if(!e)return null;const r=e.getBoundingClientRect();return{x:r.x+r.width/2,y:r.y+r.height/2,h:r.height,w:r.width}},[sel,i])}
export const stato=p=>p.evaluate(()=>window.__vedo());
export const log=p=>p.evaluate(()=>window.__diario);
// aspetta che una schermata ci sia e sia ferma
export async function aspetta(p,re,ms=9000){const t=Date.now();while(Date.now()-t<ms){const s=await stato(p);if(re.test(s))return s;await dorme(40)}return 'MAI '+re+' :: '+await stato(p)}
