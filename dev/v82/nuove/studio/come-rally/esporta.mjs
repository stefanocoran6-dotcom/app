// disegna tutto e scrive pronti/{resi,luoghi,edifici}: PNG alla misura dell'app + la riga d'appoggio
import {createRequire} from 'node:module'; import {writeFileSync,mkdirSync} from 'node:fs'; const {chromium}=createRequire('/')('playwright');
import {A} from './oggetti.mjs'; import {P,L} from './luoghi.mjs';
const D=new URL('./pronti/',import.meta.url).pathname; for(const x of['resi','luoghi','edifici']) mkdirSync(D+x,{recursive:true});
const b=await chromium.launch(),q=await b.newPage({viewport:{width:1300,height:1300}});
const scatta=async(s,lato)=>{ // ritaglia sul disegno vero
  await q.setContent(`<body style="margin:0;background:transparent">${s}</body>`);
  const B=await q.evaluate(()=>{const s=document.querySelector('svg'),g=document.createElementNS('http://www.w3.org/2000/svg','g');const v=s.viewBox.baseVal;return [v.x,v.y,v.width,v.height]});
  const k=lato/Math.max(B[2],B[3]),W=Math.ceil(B[2]*k),H=Math.ceil(B[3]*k); await q.evaluate(([W,H])=>{const s=document.querySelector('svg');s.setAttribute('width',W);s.setAttribute('height',H);s.style.display='block'},[W,H]);
  const u=await q.screenshot({omitBackground:true,clip:{x:0,y:0,width:W,height:H}});
  const r=await q.evaluate(async u=>{const i=new Image();i.src='data:image/png;base64,'+u;await i.decode();const c=document.createElement('canvas');c.width=i.width;c.height=i.height;const x=c.getContext('2d');x.drawImage(i,0,0);const d=x.getImageData(0,0,c.width,c.height).data;let a=c.width,e=c.height,o=0,f=0;for(let y=0;y<c.height;y++)for(let z=0;z<c.width;z++)if(d[(y*c.width+z)*4+3]>5){a=Math.min(a,z);o=Math.max(o,z);e=Math.min(e,y);f=Math.max(f,y)}const t=document.createElement('canvas');t.width=o-a+1;t.height=f-e+1;t.getContext('2d').drawImage(i,-a,-e);return {png:t.toDataURL('image/png').split(',')[1],a,e,w:t.width,h:t.height}},u.toString('base64'));
  return {...r,k,B}};
for(const n in A){const s=A[n](),r=await scatta(s,820),m=s.match(/<ellipse cx="([\d.-]+)" cy="([\d.-]+)"[^>]*fill="#000"/); writeFileSync(D+`resi/${n}.png`,Buffer.from(r.png,'base64')); writeFileSync(D+`resi/${n}.json`,JSON.stringify([r.w,r.h,+Math.min(1,((+m[2]-r.B[1])*r.k-r.e)/r.h).toFixed(3)])); console.log(n,r.w,r.h)}
for(const n in P){const o=P[n](),r=await scatta(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="${o.box}">${o.x}</svg>`,820); writeFileSync(D+`edifici/${n}.png`,Buffer.from(r.png,'base64')); writeFileSync(D+`edifici/${n}.json`,JSON.stringify({terra:+(((o.terra-r.B[1])*r.k-r.e)/r.h).toFixed(4),cx:+(((o.cx-r.B[0])*r.k-r.a)/r.w).toFixed(4)})); console.log(n,r.w,r.h)}
for(const n in L){await q.setContent(`<body style="margin:0"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 1200" width="1200" height="1200" style="display:block">${L[n]()}</svg></body>`); await q.screenshot({path:D+`luoghi/${n}.png`,clip:{x:0,y:0,width:1200,height:1200}}); console.log(n)}
await b.close();
