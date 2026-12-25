// Riprese a tempo controllato: la pagina avanza di un fotogramma alla volta, qualunque sia la velocità del computer.  riprendi(pagina, {via, secondi, dir})
// Durante la ripresa l'orologio della pagina è nostro: timer, requestAnimationFrame, performance.now e tutte le animazioni CSS (anche dentro gli shadow DOM).
import fs from 'node:fs';
const OROLOGIO=()=>{if(window.__orologio)return;const W=window,rAF=W.requestAnimationFrame.bind(W),cAF=W.cancelAnimationFrame.bind(W),sT=W.setTimeout.bind(W),cT=W.clearTimeout.bind(W),sI=W.setInterval.bind(W),cI=W.clearInterval.bind(W),vero=performance.now.bind(performance),data=Date.now.bind(Date);
  let acceso=false,ora=0,diff=0,id=5e6,code=[],timer=[],note=new Map();
  W.requestAnimationFrame=f=>acceso?(code.push([++id,f]),id):rAF(f);W.cancelAnimationFrame=n=>{code=code.filter(x=>x[0]!==n);cAF(n)};
  W.setTimeout=(f,ms=0,...a)=>acceso&&typeof f==='function'?(timer.push({id:++id,a:ora+Math.max(0,+ms||0),f:()=>f(...a)}),id):sT(f,ms,...a);
  W.setInterval=(f,ms=0,...a)=>acceso&&typeof f==='function'?(timer.push({id:++id,a:ora+Math.max(4,+ms||0),ogni:Math.max(4,+ms||0),f:()=>f(...a)}),id):sI(f,ms,...a);
  W.clearTimeout=n=>{timer=timer.filter(x=>x.id!==n);cT(n)};W.clearInterval=n=>{timer=timer.filter(x=>x.id!==n);cI(n)};
  performance.now=()=>acceso?ora:vero();Date.now=()=>acceso?Math.round(ora+diff):data();
  const radici=()=>{const R=[document],giro=r=>r.querySelectorAll('*').forEach(e=>{if(e.shadowRoot){R.push(e.shadowRoot);giro(e.shadowRoot)}});giro(document);return R};
  const anima=primo=>{const vive=new Set();for(const r of radici())for(const a of r.getAnimations()){vive.add(a);let n=note.get(a);
      if(!n){if(a.playState==='paused'||a.playState==='finished')continue;n={da:ora,base:primo?+(a.currentTime??0):0,v:a.playbackRate||1,fine:+(a.effect?.getComputedTiming().endTime??Infinity)};note.set(a,n);a.pause()}
      if(n.finita)continue;const t=n.base+(ora-n.da)*n.v;if(t>=n.fine){n.finita=true;try{a.finish()}catch{a.currentTime=n.fine}}else a.currentTime=t}
    for(const a of note.keys())if(!vive.has(a))note.delete(a)};
  W.__orologio={accendi(){if(acceso)return;ora=vero();diff=data()-ora;acceso=true;anima(true)},
    passo(dt){ora+=dt;for(let g=0;g<200;g++){const t=timer.filter(x=>x.a<=ora).sort((a,b)=>a.a-b.a)[0];if(!t)break;if(t.ogni)t.a+=t.ogni;else timer.splice(timer.indexOf(t),1);t.f()}
      const c=code;code=[];for(const [,f] of c)f(ora);anima(false)},guarda:()=>anima(false)}};
const SESS=new WeakMap();
export async function riprendi(p,{via,secondi,dir,fps=30,da=0,w=402,h=716,scala=2}){fs.mkdirSync(dir,{recursive:true});if(!SESS.has(p))SESS.set(p,await p.context().newCDPSession(p));const c=SESS.get(p),N=Math.round(secondi*fps);
  await p.evaluate(OROLOGIO);await p.evaluate(()=>window.__orologio.accendi());if(via){await p.evaluate(via);await p.evaluate(()=>window.__orologio.guarda())}
  for(let i=0;i<N;i++){await p.evaluate(async dt=>{window.__orologio.passo(dt);for(let i=0;i<24;i++)await null;window.__orologio.guarda()},1000/fps);const f=await c.send('Page.captureScreenshot',{format:'jpeg',quality:93,optimizeForSpeed:true,clip:{x:0,y:0,width:w,height:h,scale:scala}});fs.writeFileSync(`${dir}/${String(i+da).padStart(5,'0')}.jpg`,Buffer.from(f.data,'base64'))}
  return N}
