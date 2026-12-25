// riduci movimento + fotogrammi al secondo con processore rallentato 4x, in salita e in caduta
import {browser,apri,dorme,centro,stato,log,aspetta,DIR} from './lib.mjs';
const b=await browser();const tap=(p,c)=>p.touchscreen.tap(c.x,c.y);
const MIS=`window.__fps=ms=>new Promise(ok=>{const v=[];let u=performance.now();const fine=u+ms;const g=t=>{const n=performance.now();v.push(n-u);u=n;n<fine?requestAnimationFrame(g):ok(v)};requestAnimationFrame(g)});`;
const rias=v=>{const s=[...v].sort((a,b)=>a-b),tot=v.reduce((a,b)=>a+b,0);return `${(v.length/tot*1000).toFixed(1)} fps medi, fotogramma tipico ${s[s.length>>1].toFixed(0)} ms, 95% ${s[Math.floor(s.length*.95)].toFixed(0)} ms, peggiore ${s.at(-1).toFixed(0)} ms, sopra 50 ms: ${v.filter(x=>x>50).length}`};
{const o=await apri(b,{regia:"{tipo:'sveglio'}",ctx:{reducedMotion:'reduce'}}),p=o.p;await aspetta(p,/Investi/);await dorme(1200);
 const mosse=ms=>p.evaluate(ms=>new Promise(ok=>{const t0=performance.now();const e=document.querySelectorAll('.eti')[0];const y=new Set();let prima='',cambi=0,n=0;const g=()=>{y.add(Math.round(e.getBoundingClientRect().top));const h=[...document.querySelectorAll('.casa svg g[transform]')].slice(0,400).map(x=>x.getAttribute('transform')).join();if(h!==prima)cambi++;prima=h;n++;performance.now()-t0<ms?requestAnimationFrame(g):ok({fotogrammi:n,cambi,altezze:y.size})};g()}),ms);
 console.log('riduci movimento letto dalla pagina:',await p.evaluate(()=>matchMedia('(prefers-reduced-motion: reduce)').matches),'; fermi 2 s:',JSON.stringify(await mosse(2000)));
 await tap(p,await centro(p,'.cta'));await aspetta(p,/Vai alla/);await dorme(1400);await tap(p,await centro(p,'.cta'));await aspetta(p,/risp=3/);await dorme(700);await p.evaluate(()=>document.querySelectorAll('.risp')[(window.__q.g+1)%3].click());console.log('caduta (4 s):',JSON.stringify(await mosse(4000)));await o.x.close()}
for(const k of [1,4]){for(const esito of['salita','caduta']){const o=await apri(b,{regia:"{tipo:'spericolato',salta:1,da:4,quota:60,io:{cap:262000,mosse:[{ok:true},{ok:true},{ok:false},{ok:true}]},lui:{cap:405000,giuste:3}}",init:MIS,s:3}),p=o.p;await aspetta(p,/Investi/);await dorme(500);
 const c=await o.x.newCDPSession(p);await c.send('Emulation.setCPUThrottlingRate',{rate:k});
 const fermo=rias(await p.evaluate(()=>window.__fps(1500)));
 await tap(p,await centro(p,'.cta'));await aspetta(p,/Vai alla/);await dorme(1500);await tap(p,await centro(p,'.cta'));await aspetta(p,/risp=3/);await dorme(900);
 const v=await p.evaluate(e=>{document.querySelectorAll('.risp')[(window.__q.g+(e==='salita'?0:1))%3].click();return window.__fps(4500)},esito);
 console.log(`CPU /${k}  fermo: ${fermo}\n        ${esito}: ${rias(v)}`);await o.x.close()}}
await b.close();
