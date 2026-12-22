// Il quadro da mostrare: la casa in sezione con le frasi che adesso sai, oppure la città con le sue luci.
// Il disegno è un SVG, il testo si scrive sulla tela: un'immagine SVG non vede i caratteri della pagina.
import {sagoma} from './mondi.js';
import {mx} from './citta.js';
import {OGG} from './oggetti.js';
const B='#191b21',L=540,A=675,Q=2,R=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
const carica=s=>new Promise((ok,no)=>{const i=new Image();i.onload=()=>ok(i);i.onerror=()=>no(Error('quadro'));i.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(s)});
const tela=()=>{const c=document.createElement('canvas');c.width=L*Q;c.height=A*Q;const x=c.getContext('2d');x.scale(Q,Q);return[c,x]};
const forma=(x,p,m)=>{x.font=`${p} ${m}px Bricolage, "Avenir Next", system-ui, sans-serif`};
function righe(x,t,l){const o=[];let r='';for(const p of t.split(' ')){const n=r?r+' '+p:p;if(x.measureText(n).width>l&&r){o.push(r);r=p}else r=n}o.push(r);return o}
const cielo=`<defs><linearGradient id="c" x2="0" y2="1"><stop stop-color="#10163d"/><stop offset=".62" stop-color="#2b3180"/><stop offset="1" stop-color="#6a62bd"/></linearGradient></defs><path d="M0 0H${L}V${A}H0z" fill="url(#c)" stroke="none"/><g stroke="none" fill="#fff">${R(60,i=>`<circle cx="${(i*97+(i*i*37)%89)%L}" cy="${(i*41+(i*i*17)%73)%430}" r="${i%5?1:1.8}" opacity="${.4+(i%4)*.16}"/>`)}</g><g stroke="none"><circle cx="478" cy="70" r="27" fill="#fff1b8"/><circle cx="467" cy="62" r="23" fill="#151b49"/></g><path d="M0 520Q120 440 270 500T${L} 470V${A}H0z" fill="#33407f" stroke="none"/><path d="M0 566Q150 500 300 556T${L} 540V${A}H0z" fill="#3f5a86" stroke="none"/>`;
const suolo=`<path d="M-4 606H${L+4}V${A+4}H-4z" fill="#ffe0a0"/><path d="M14 622H${L}" stroke="#c99a4a" stroke-width="2.600" stroke-dasharray="16 14"/><path d="M-4 638H${L+4}V${A+4}H-4z" fill="#121b2f"/>`;
const png=c=>new Promise((ok,no)=>c.toBlob(b=>b?ok(b):no(Error('tela')),'image/png'));
async function firma(x){forma(x,800,23);x.fillStyle='#fff';x.textAlign='left';x.fillText('centcraft',26,664);forma(x,600,14);x.fillStyle='#c5cee6';x.textAlign='right';x.fillText('la finanza, una stanza alla volta',L-26,663)}

export async function dipingi({x:cap,W,K,accese,muri,carte,tetti}){
  await document.fonts.load('700 20px Bricolage').catch(()=>{});
  const[c,x]=tela(),n=cap.lez.length,X=62,l=416,base=606,T=tetti[W.tipo??W.edificio],y0=sagoma(W.edificio)[1];
  const scala=T?Math.min(T[3]||l/(T[1]-T[0]),106/(T[2]-y0)):0,ht=T?(T[2]-y0)*scala:0,h=Math.min(102,(base-108-ht-14-(n+1)*8)/n),d=[],scritte=[];
  let y=base-8;
  cap.lez.forEach((z,j)=>{
    const q=(cap.n-1)*2+j,si=accese.includes(z),m=muri[q%muri.length],[a,b,f]=carte[(q+cap.n)%carte.length],muro=si?m:'#2a3264',segno=si?mx(m,'#3a4a68',.1):'#333c72',su=y-h,dis=j%2,id='p'+j;
    d.push(`<pattern id="${id}" width="${a}" height="${b}" patternUnits="userSpaceOnUse" patternTransform="translate(${X} ${su})" stroke="none">${f(segno)}</pattern><path d="M${X} ${su}H${X+l}V${y}H${X}z" fill="${muro}"/><path d="M${X} ${su}H${X+l}V${y}H${X}z" fill="url(#${id})" stroke="none"/><path d="M${X} ${y-13}H${X+l}V${y}H${X}z" fill="${si?'#eca24b':'#1c2350'}"/>`);
    const ogg=(z.scena??[]).slice(0,2).map(([o])=>OGG[o]),alto=Math.min(66,h-22),mis=ogg.map(([v])=>{const[w,k]=v.split(' ').map(Number);return[w,k,alto*w/k]}),tot=mis.reduce((s,m)=>s+m[2],0)+10,st=Math.min(1,166/tot);
    let ox=(dis?X+l-14-tot*st:X+14)+(166-tot*st)/2*(dis?-1:1);
    ogg.forEach(([,g],i)=>{const[w,k,lw]=mis[i];d.push(`<svg x="${ox}" y="${y-6-alto*st}" width="${lw*st}" height="${alto*st}" viewBox="0 0 ${w} ${k}" overflow="visible" stroke-width="${2.6*k/(alto*st)*.9}"${si?'':' class="buio"'}>${g}</svg>`);ox+=lw*st+10*st});
    if(si){const lf=196,m0=h<70?12.4:14;forma(x,700,m0);const r=righe(x,z.adesso,lf-22),lh=m0*1.2,hf=r.length*lh+11,fx=dis?X+12:X+l-12-lf,fy=su+Math.max(6,(h-13-hf)/2);
      d.push(`<rect x="${fx}" y="${fy}" width="${lf}" height="${hf}" rx="9" fill="#fff"/>`);r.forEach((t,i)=>scritte.push([t,fx+11,fy+5+lh*(i+.78),m0]))}
    y=su;d.push(`<path d="M${X-5} ${y-8}H${X+l+5}V${y}H${X-5}z" fill="${j===n-1?K.trave:'#fff'}"/>`);y-=8});
  d.push(`<path d="M${X-5} ${base-8}H${X+l+5}V${base}H${X-5}z" fill="#fff"/>`);
  if(T){const w=(T[1]-T[0]+3)*scala,hh=(T[2]-y0+3)*scala;d.push(`<svg class="t" x="${X+l/2-w/2}" y="${y-hh}" width="${w}" height="${hh}" viewBox="${T[0]-1.5} ${y0-3} ${T[1]-T[0]+3} ${T[2]-y0+3}">${sagoma(W.edificio)[3]}</svg>`)}
  else{const[v,g]=OGG[W.insegna]??OGG.zero,[a,b]=v.split(' ').map(Number),k=42/Math.max(a,b);d.push(`<path d="M${X+l/2-12} ${y}v-16M${X+l/2+12} ${y}v-16"/><circle cx="${X+l/2}" cy="${y-44}" r="34" fill="#fff"/><svg x="${X+l/2-a*k/2}" y="${y-44-b*k/2}" width="${a*k}" height="${b*k}" viewBox="0 0 ${a} ${b}" stroke-width="${2.4/k}">${g}</svg>`)}
  x.drawImage(await carica(`<svg xmlns="http://www.w3.org/2000/svg" width="${L*Q}" height="${A*Q}" viewBox="0 0 ${L} ${A}" fill="none" stroke="${B}" stroke-width="2.700" stroke-linejoin="round" stroke-linecap="round"><style>.t *{vector-effect:non-scaling-stroke;stroke-width:${2.7*Q}px}.t svg *{vector-effect:none;stroke-width:inherit}.buio [fill]:not([fill=none]){fill:#3a4480}.buio *{stroke:#141a40}</style>${cielo}${suolo}${d.join('')}</svg>`),0,0,L,A);
  x.textAlign='left';x.textBaseline='alphabetic';x.fillStyle='#fff';let m=34;forma(x,800,m);while(x.measureText(cap.q).width>400&&m>22)forma(x,800,--m);x.fillText(cap.q,26,54);
  forma(x,600,17);x.fillStyle='#c9d2ff';const na=accese.length;x.fillText(na===1?'Una cosa che adesso so':`${na} cose che adesso so`,26,79);
  x.fillStyle='#121b2f';for(const[t,a,b,m]of scritte){forma(x,700,m);x.fillText(t,a,b)}
  await firma(x);return png(c)}

export async function dipingiCitta({vie,luci}){
  await document.fonts.load('700 20px Bricolage').catch(()=>{});
  const[c,x]=tela(),d=[],nomi=[],passo=Math.min(168,500/vie.length);
  vie.forEach((v,j)=>{const y=126+passo*(j+1)-26,cella=(L-32)/v.case.length;d.push(`<path d="M-4 ${y}H${L+4}V${y+24}H-4z" fill="#ffe0a0"/>`);nomi.push([v.t,y+17.5]);
    v.case.forEach((s,i)=>{const[,vb,h]=s.match(/^<svg viewBox="([^"]+)" height="(\d+)"/),[, ,w,k]=vb.split(' ').map(Number),q=Math.min((cella-5)/w,(passo-46)/k,.72);d.push(s.replace(/^<svg viewBox="[^"]+" height="\d+"/,`<svg x="${16+cella*(i+.5)-w*q/2}" y="${y-k*q+4*q}" width="${w*q}" height="${k*q}" viewBox="${vb}"`))})});
  x.drawImage(await carica(`<svg xmlns="http://www.w3.org/2000/svg" width="${L*Q}" height="${A*Q}" viewBox="0 0 ${L} ${A}" fill="none" stroke="${B}" stroke-width="2.700" stroke-linejoin="round" stroke-linecap="round"><style>.sag [fill]:not([fill=none]){fill:#232a5e}.sag,.sag *{stroke:#11173f}.sag text{display:none}</style>${cielo}<path d="M-4 638H${L+4}V${A+4}H-4z" fill="#121b2f"/>${d.join('')}</svg>`),0,0,L,A);
  x.fillStyle='#fff';x.textAlign='left';forma(x,800,36);x.fillText('La mia città',26,56);forma(x,600,18);x.fillStyle='#ffe58a';x.fillText(luci===1?'Una luce accesa':luci?`${luci} luci accese`:'Ancora tutta da accendere',26,83);
  for(const[t,y]of nomi){forma(x,750,13.5);x.fillStyle='#6b4a12';x.textAlign='center';x.fillText(t,L/2,y)}
  await firma(x);return png(c)}
