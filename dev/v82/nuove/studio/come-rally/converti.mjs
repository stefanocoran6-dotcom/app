// Prova di conversione automatica: i disegni piatti di prima (tratto nero, un colore per forma) riscritti con la regola di Rally.
// via il tratto nero; ogni forma piena diventa ombra + luce spostata verso il sole + lampo; i tratti interni prendono il tono scuro di quello che hanno sotto.
import {createRequire} from 'node:module'; import {writeFileSync,readFileSync} from 'node:fs'; const {chromium}=createRequire('/')('playwright');
const src=readFileSync('/home/user/app/dev/v82/nuove/sito/oggetti.js','utf8').replace(/import \{RESI\}[^\n]*\n/,'const RESI={};\n').replace(/import\.meta\.url/g,'"file:///x/"'); writeFileSync('prove/ogg-vecchi.mjs',src);
const {OGG}=await import('./prove/ogg-vecchi.mjs'); const nomi=(process.argv[2]||'').split(',').filter(Boolean); const K=nomi.length?nomi:Object.keys(OGG);
const b=await chromium.launch(),q=await b.newPage({viewport:{width:1200,height:900}});
await q.setContent('<body></body>');
const out=await q.evaluate(([OGG,K])=>{
 const NS='http://www.w3.org/2000/svg',mk=(t,a)=>{const e=document.createElementNS(NS,t);for(const k in a)e.setAttribute(k,a[k]);return e};
 const cv=document.createElement('canvas').getContext('2d'),rgb=c=>{cv.fillStyle='#000';cv.fillStyle=c;const h=cv.fillStyle;return h[0]==='#'?[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)):h.match(/[\d.]+/g).slice(0,3).map(Number)};
 const hsl=([r,g,b])=>{r/=255;g/=255;b/=255;const M=Math.max(r,g,b),m=Math.min(r,g,b),l=(M+m)/2,d=M-m;if(!d)return[0,0,l];const s=l>.5?d/(2-M-m):d/(M+m);let h=M===r?(g-b)/d+(g<b?6:0):M===g?(b-r)/d+2:(r-g)/d+4;return[h*60,s,l]},css=(h,s,l)=>`hsl(${((h%360)+360)%360} ${Math.round(Math.max(0,Math.min(1,s))*100)}% ${Math.round(Math.max(0,Math.min(1,l))*100)}%)`;
 // le tre tinte: l'ombra gira verso il caldo o il freddo, come nelle tinte di Rally
 const gira=(h,v)=>{const a=h>=70&&h<250?1:-1;return h+a*v}; // gialli e rossi verso l'arancio/rosso, verdi e blu verso il blu
 const tre=c=>{const [h,s,l]=hsl(rgb(c)); if(l>.93) return [c,css(h||255,.42,.88),'#fff',css(255,.25,.72)]; if(l<.2) return ['#3d437a','#272b57','#5f67a6','#171a3a']; if(s<.12) return [css(255,.18,l),css(255,.22,l-.13),css(255,.2,Math.min(.97,l+.1)),css(255,.2,l-.3)];
  const L=Math.min(l,.80),S=Math.min(1,s*1.02);return [css(h,S,L),css(gira(h,12),S*.86,L-.13),css(gira(h,-6),S,Math.min(.93,L+.12)),css(gira(h,16),S*.8,L-.30)]};
 let n=0; const R={};
 for(const k of K){const [box,x]=OGG[k],[W,H]=box.split(' ').map(Number); const s=mk('svg',{viewBox:`0 0 ${W} ${H}`,width:W*4,height:H*4,fill:'none',stroke:'#191b21','stroke-width':'2.6','stroke-linecap':'round','stroke-linejoin':'round'}); s.innerHTML=x; document.body.replaceChildren(s);
  const gr=Math.max(W,H),pas=gr*.032; const forme=[...s.querySelectorAll('path,rect,circle,ellipse,polygon,line,polyline')]; const pieni=[];
  for(const e of forme){ if(e.closest('defs,clipPath')) continue; const cs=getComputedStyle(e),f=cs.fill,st=cs.stroke,sw=parseFloat(cs.strokeWidth),op=cs.fillOpacity; const bb=e.getBBox(),M=e.getCTM(),sc=Math.hypot(M.a,M.b)/ (s.getCTM().a); const area=bb.width*bb.height*sc*sc;
   const nero=st!=='none'&&hsl(rgb(st))[2]<.2;
   if(f!=='none'&&e.tagName!=='line'){ const t=tre(f); pieni.push([e,t]);
     const g=mk('g',{}); e.parentNode.insertBefore(g,e); const id='c'+(n++),cp=mk('clipPath',{id}),geo=e.cloneNode(); for(const a of['fill','stroke','stroke-width','opacity','fill-opacity','stroke-dasharray'])geo.removeAttribute(a); const tf=e.getAttribute('transform'); 
     cp.append(geo.cloneNode()); const base=geo.cloneNode(); base.setAttribute('fill',t[1]); base.setAttribute('stroke','none'); if(+op<1)base.setAttribute('fill-opacity',op);
     // la forma vecchia arrivava fino a fuori dal tratto: la ingrasso di mezzo tratto perché i pezzi si tocchino ancora
     if(nero||st!=='none'&&sw){base.setAttribute('stroke',t[1]);base.setAttribute('stroke-width',Math.min(sw,2.6)*.7)}
     const lu=geo.cloneNode(); lu.setAttribute('fill',t[0]); lu.setAttribute('stroke','none'); const d=Math.min(pas,Math.min(bb.width,bb.height)*sc*.16)/sc; const w=mk('g',{transform:`translate(${-d} ${-d*.9})`}); if(tf){w.append(lu)} else w.append(lu);
     const cg=mk('g',{'clip-path':`url(#${id})`}); cg.append(w);
     if(area>gr*gr*.05&&bb.width*sc>gr*.18&&bb.height*sc>gr*.12){ const rx=bb.width*.15,ry=Math.min(bb.height*.055,bb.width*.05); const el=mk('ellipse',{cx:bb.x+bb.width*.27,cy:bb.y+Math.max(ry*2.2,bb.height*.12),rx,ry,fill:t[2],stroke:'none'}); if(tf)el.setAttribute('transform',tf); cg.append(el)}
     if(+op<1)cg.setAttribute('opacity',op); g.append(cp,base,cg); if(nero||st===f||st==='none'){e.remove()} else {e.setAttribute('fill','none'); } }
   else if(st!=='none'){ // un tratto da solo: prende il tono scuro della forma che ha sotto
     const c={x:bb.x+bb.width/2,y:bb.y+bb.height/2}; if(nero){let col='#40291F'; const p=s.createSVGPoint(); for(const [z,t] of pieni){try{const Mz=z.__m||(z.__m=null)}catch{}} e.setAttribute('stroke',e.dataset.k||'#5a4a7a')} }
  }
  for(const e of s.querySelectorAll('text')) if(hsl(rgb(getComputedStyle(e).fill))[2]<.25) e.setAttribute('fill','#322E63');
  s.removeAttribute('width');s.removeAttribute('height');s.setAttribute('stroke','#5a4a7a'); R[k]=[W,H,s.outerHTML]}
 return R},[OGG,K]);
await b.close();
const C=['#d9ccff','#ffe08a','#a9ecd0','#ffc9b0','#bcdcff','#ffd0dc'],col=+(process.argv[3]||8);
writeFileSync('prove/auto.html',`<body style="margin:0;display:grid;grid-template-columns:repeat(${col},150px)">${K.map((k,i)=>`<div style="background:${C[i%6]};height:150px;display:flex;align-items:center;justify-content:center">${out[k][2].replace('<svg','<svg style="width:122px;height:122px"')}</div>`).join('')}</body>`); console.log(K.length);
