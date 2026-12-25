// La mano di Rally: le regole del suo disegno, uguali per oggetti, palazzi, sfondi, costumi e figure.
// Ogni volume = la forma in ombra + la stessa forma in luce spostata verso il sole (in alto a sinistra) + un lampo piccolo.
// Forme cicciotte e tonde, tinte piatte. Niente contorno nero, niente sfumature, niente filtri.
export const f=x=>+(+x).toFixed(2);
export const R=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');

/* ---- le tinte: [luce, ombra, lampo, segno]. Il segno è il tono scuro per i tratti sottili sopra quella tinta ---- */
export const T={
  arancio:['#F6A730','#D57E1A','#FFC45C','#A9570C'],crema:['#FFF1D6','#E6C48E','#FFFFFF','#C79F62'],avorio:['#FFF4DE','#E2C690','#FFFFFF','#CFAE76'],
  bruno:['#6A4A3A','#40291F','#916C57','#2A1812'],legno:['#C97640','#96502A','#E9A56C','#6E3518'],corallo:['#FF7F68','#DB5341','#FFB3A2','#A63A2C'],
  rosa:['#FF9DA6','#E77482','#FFC9C8','#B34B5E'],rosino:['#FFC3C3','#F0939D','#FFE0DC','#B34B5E'],vino:['#A34860','#772C42','#C76F85','#561B2D'],
  oro:['#FFCF3F','#E09A1E','#FFF0A6','#A86E0E'],sabbia:['#FFC93C','#EE9A22','#FFE58E','#B86F0E'],menta:['#62DBAF','#37B088','#A9F5D8','#1E7F5E'],
  verde:['#74CE7E','#439E5E','#A9E8A6','#2A6F45'],viola:['#9C7DF0','#7450CE','#C3ACFF','#4B2E9A'],lilla:['#D6C6FF','#B39DF0','#EEE7FF','#8D74D6'],
  notte:['#3D437A','#272B57','#5F67A6','#171A3A'],bianco:['#FFFFFF','#DCD5F1','#FFFFFF','#B5AAD6'],vetro:['#DDF3FF','#A6D3F6','#FFFFFF','#6FA9DA'],
  iuta:['#F5D49C','#D5A262','#FFEBC8','#A87536'],luce:['#FFE27A','#F8B93C','#FFF6C8','#C07F16'],mattone:['#E88F60','#BA6239','#F9BB95','#8A4220'],
  azzurro:['#7DBBFB','#4C8FDC','#BADCFF','#2A62AB'],mare:['#4FA8EC','#2C7CC8','#A3D6FF','#1B5795'],acciaio:['#C4CEE3','#93A1C2','#EDF2FC','#64739A'],
  pietra:['#DCD6E6','#AFA6C6','#F5F2FA','#857AA6'],pelle:['#F6C08E','#DB935F','#FFDDBB','#A9643A']};
// la regola, misurata sulle tinte qui sopra: l'ombra scende di chiarezza, i colori pallidi si accendono, i gialli girano verso l'arancio
const lin=x=>x<=.04045?x/12.92:((x+.055)/1.055)**2.4,gam=x=>x<=.0031308?12.92*x:1.055*x**(1/2.4)-.055;
const esteso=h=>h.length===4?'#'+[...h.slice(1)].map(c=>c+c).join(''):h;
const lab=h=>{const[r,g,b]=[1,3,5].map(i=>lin(parseInt(esteso(h).slice(i,i+2),16)/255)),l=Math.cbrt(.4122214708*r+.5363325363*g+.0514459929*b),m=Math.cbrt(.2119034982*r+.6806995451*g+.1073969566*b),s=Math.cbrt(.0883024619*r+.2817188376*g+.6299787005*b);
  return[.2104542553*l+.793617785*m-.0040720468*s,1.9779984951*l-2.428592205*m+.4505937099*s,.0259040371*l+.7827717662*m-.808675766*s]};
const rgb=([L,a,b])=>{const l=(L+.3963377774*a+.2158037573*b)**3,m=(L-.1055613458*a-.0638541728*b)**3,s=(L-.0894841775*a-1.291485548*b)**3;return[4.0767416621*l-3.3077115913*m+.2309699292*s,-1.2684380046*l+2.6097574011*m-.3413193965*s,-.0041960863*l-.7034186147*m+1.707614701*s]};
const hex=v=>{let[L,a,b]=v,c;for(let i=0;i<24;i++){c=rgb([L,a,b]);if(c.every(x=>x>-.002&&x<1.002))break;a*=.94;b*=.94}return'#'+c.map(x=>Math.round(gam(Math.max(0,Math.min(1,x)))*255).toString(16).padStart(2,'0')).join('')};
export const lch=h=>{const[L,a,b]=lab(h);return[L,Math.hypot(a,b),(Math.atan2(b,a)*180/Math.PI+360)%360]};
export const daLch=(L,C,H)=>hex([Math.max(0,Math.min(1,L)),C*Math.cos(H*Math.PI/180),C*Math.sin(H*Math.PI/180)]);
export const mesci=(a,b,q)=>{const p=lab(a),r=lab(b);return hex(p.map((x,i)=>x+(r[i]-x)*q))};
const memo={};
const sposta=(c,dL,C,giro=0)=>{const[L,K,H]=lch(c),caldo=H>58&&H<112?giro*(1-Math.abs(H-86)/34):0,k=K<.012?[.039,297]:[C(K),H+caldo];return daLch(L+dL,k[0],k[1])};
export const ombra=(c,q=1)=>sposta(c,-.128*q,K=>K+(K<.1?.045*(1-K/.1)+.012:0)*q,-15*q);
export const lampo=c=>sposta(c,.085,K=>K*.62,6);
export const segno=c=>sposta(c,-.255,K=>Math.min(.15,K*.9+.035),-19);
export const tinta=c=>Array.isArray(c)?c:T[c]??(memo[c]??=[c,ombra(c),lampo(c),segno(c)]);

/* ---- le forme: restituiscono il tracciato (d) ---- */
export const rr=(x,y,w,h,r)=>{r=Math.min(r,w/2,h/2);return`M${f(x+r)} ${f(y)}H${f(x+w-r)}A${f(r)} ${f(r)} 0 0 1 ${f(x+w)} ${f(y+r)}V${f(y+h-r)}A${f(r)} ${f(r)} 0 0 1 ${f(x+w-r)} ${f(y+h)}H${f(x+r)}A${f(r)} ${f(r)} 0 0 1 ${f(x)} ${f(y+h-r)}V${f(y+r)}A${f(r)} ${f(r)} 0 0 1 ${f(x+r)} ${f(y)}Z`};
export const el=(x,y,a,b=a)=>`M${f(x-a)} ${f(y)}A${f(a)} ${f(b)} 0 1 1 ${f(x+a)} ${f(y)}A${f(a)} ${f(b)} 0 1 1 ${f(x-a)} ${f(y)}Z`;
export const arco=(x,y,w,h)=>`M${f(x)} ${f(y+h)}V${f(y+w/2)}A${f(w/2)} ${f(w/2)} 0 0 1 ${f(x+w)} ${f(y+w/2)}V${f(y+h)}Z`;
// poligono con gli angoli tondi: r uno solo, o uno per punto
export const tondo=(P,r)=>{const n=P.length;let s='';P.forEach((v,i)=>{const a=P[(i+n-1)%n],b=P[(i+1)%n],q=Array.isArray(r)?r[i]:r,k=p=>{const l=Math.hypot(p[0]-v[0],p[1]-v[1])||1,t=Math.min(q,l/2)/l;return[v[0]+(p[0]-v[0])*t,v[1]+(p[1]-v[1])*t]},A=k(a),Z=k(b);s+=`${i?'L':'M'}${f(A[0])} ${f(A[1])}Q${f(v[0])} ${f(v[1])} ${f(Z[0])} ${f(Z[1])}`});return s+'Z'};
// una linea morbida che passa per tutti i punti; con «giu» si chiude in basso (colline, dune, chiome)
export const curva=(P,giu)=>{let d=`M${f(P[0][0])} ${f(P[0][1])}`;for(let i=0;i<P.length-1;i++){const a=P[i-1]??P[i],b=P[i],c=P[i+1],e=P[i+2]??c;d+=`C${f(b[0]+(c[0]-a[0])/6)} ${f(b[1]+(c[1]-a[1])/6)} ${f(c[0]-(e[0]-b[0])/6)} ${f(c[1]-(e[1]-b[1])/6)} ${f(c[0])} ${f(c[1])}`}return giu===undefined?d:d+`V${giu}H${f(P[0][0])}Z`};
// una fascia d'onde: da x0 a x1, cresta a y, passo e altezza dell'onda, chiusa a «giu»
export const onde=(x0,x1,y,passo,alta,giu)=>`M${f(x0)} ${f(y)}${R(Math.ceil((x1-x0)/passo),()=>`q${f(passo/4)} ${f(-alta)} ${f(passo/2)} 0t${f(passo/2)} 0`)}V${giu}H${f(x0)}Z`;
// una nuvola panciuta con la base piatta, larga circa 200·s; x,y = in basso a sinistra
export const nube=(x,y,s=1)=>`M${f(x+26*s)} ${f(y)}C${f(x-8*s)} ${f(y)} ${f(x-8*s)} ${f(y-44*s)} ${f(x+28*s)} ${f(y-44*s)}C${f(x+30*s)} ${f(y-86*s)} ${f(x+86*s)} ${f(y-98*s)} ${f(x+104*s)} ${f(y-62*s)}C${f(x+130*s)} ${f(y-84*s)} ${f(x+168*s)} ${f(y-66*s)} ${f(x+164*s)} ${f(y-38*s)}C${f(x+204*s)} ${f(y-40*s)} ${f(x+206*s)} ${f(y)} ${f(x+174*s)} ${f(y)}Z`;

/* ---- i pezzi del disegno: restituiscono SVG ---- */
let N=0,G=0,poco=false;
const id=()=>`c_${++N}_`;
// ogni volta che un disegno entra in pagina i suoi ritagli prendono un nome nuovo: due copie non si pestano i piedi
export const fresco=s=>{const k=(++G).toString(36);return s.replace(/c_(\d+)_/g,(_,n)=>`c_${n}_${k}`)};
// in piccolo (la mappa della città) si disegna solo il necessario. fino(…) = un dettaglio che in piccolo sparisce
// una cosa che al mondo è una sola, come il sole: dove lo sfondo continua a specchio (sul computer) non si ripete
export const uno=s=>`<!--uno-->${s}<!--fine-->`,senzaUno=s=>s.replace(/<!--uno-->.*?<!--fine-->/gs,'');
export const inPiccolo=fn=>{poco=true;try{return fn()}finally{poco=false}};
export const fino=x=>poco?'':typeof x==='function'?x():x;
export const p=(d,k,o=1)=>`<path d="${d}" fill="${k}"${o<1?` opacity="${o}"`:''}/>`;
export const tr=(d,k,w,o=1)=>`<path d="${d}" fill="none" stroke="${k}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"${o<1?` opacity="${o}"`:''}/>`;
export const ell=([x,y,a,b=a,g=0],k,o=1)=>`<ellipse cx="${f(x)}" cy="${f(y)}" rx="${f(a)}" ry="${f(b)}" fill="${k}"${g?` transform="rotate(${g} ${f(x)} ${f(y)})"`:''}${o<1?` opacity="${o}"`:''}/>`;
export const g=(t,...x)=>`<g transform="${t}">${x.join('')}</g>`;
export const dentro=(d,...x)=>{const c=id();return`<clipPath id="${c}"><path d="${d}"/></clipPath><g clip-path="url(#${c})">${x.join('')}</g>`};
/* IL volume. t: nome di una tinta, un colore (#rrggbb) o [luce, ombra, lampo]. luce: [dx,dy] di quanto la forma in luce si sposta verso il sole, oppure un'ellisse [cx,cy,rx,ry,giro].
   lampo: una o più ellissi [cx,cy,rx,ry,giro]. poi: quello che va dipinto sopra e resta dentro la forma */
export const vol=(d,t,{luce=[5,4.5],lampo:q,poi=''}={})=>{const[L,O,Z]=tinta(t),due=luce.length===2;
  if(poco&&due&&!poi)return p(d,O)+`<path d="${d}" transform="translate(${f(-luce[0]*.8)} ${f(-luce[1]*.8)})" fill="${L}"/>`;
  return p(d,O)+dentro(d,due?`<path d="${d}" transform="translate(${f(-luce[0])} ${f(-luce[1])})" fill="${L}"/>`:ell(luce,L),q&&!poco?(Array.isArray(q[0])?q:[q]).map(e=>ell(e,Z??'#fff')).join(''):'',poi)};
// l'ombra di un pezzo (d) su quello che gli sta sotto (chi), del colore scuro di chi la riceve
export const su=(d,chi,k,dx=3.2,dy=1.8,o=.5)=>poco?'':dentro(chi,`<path d="${d}" transform="translate(${dx} ${dy})" fill="${typeof k==='string'&&k[0]==='#'?k:tinta(k)[3]??tinta(k)[1]}" opacity="${o}"/>`);
// l'ombra per terra: una sola, la prima cosa che si disegna
export const terra=(x,y,a,b)=>`<ellipse class="terra" cx="${f(x)}" cy="${f(y)}" rx="${f(a)}" ry="${f(b)}" fill="#000" opacity=".18"/>`;
export const svg=(box,x,o='')=>`<svg xmlns="http://www.w3.org/2000/svg" viewBox="${box}" ${o}>${x}</svg>`;

/* ---- pezzi pronti, sempre uguali in tutta l'app ---- */
// la moneta che Rally tiene in mano, con la C. moneta(x,y,raggio,giro)
export const moneta=(x,y,r,a=0)=>g(`translate(${f(x)} ${f(y)}) rotate(${a}) scale(${f(r/8.4)})`,`<circle cx="1.3" cy=".7" r="8.4" fill="#B0780F"/><circle r="8.4" fill="#DE9A1E"/><circle cx="-.6" cy="-.6" r="7.3" fill="#FFCF3F"/>`,fino('<circle r="5.7" fill="none" stroke="#E7A526" stroke-width="1.1"/>'),tr('M2.3 -2.1A3.1 3.1 0 1 0 2.3 2.1','#B0700E',1.8),fino(tr('M-5.4 -3.2C-4.4 -5.4 -2.6 -6.4 -.8 -6.6','#FFF4C2',1.4)));
// una moneta vista di taglio: se ne impilano quante servono
export const taglio=(x,y,w=50,h=14)=>vol(rr(x,y,w,h,h/2),'oro',{luce:[x+w*.44,y+h*.36,w*.56,h*.52],lampo:[x+w*.24,y+h*.3,w*.13,h*.12]})+fino(tr(`M${f(x+w*.42)} ${f(y+h*.62)}v${f(h*.16)}M${f(x+w*.58)} ${f(y+h*.62)}v${f(h*.16)}M${f(x+w*.74)} ${f(y+h*.6)}v${f(h*.16)}`,T.oro[3],1.8,.7));
// una banconota di fantasia, menta, con il tondo al centro
export const banconota=(x,y,w,h,a=0)=>g(`translate(${f(x)} ${f(y)}) rotate(${a})`,vol(rr(-w/2,-h/2,w,h,h*.12),'menta',{luce:[w*.04,h*.07]}),fino(vol(el(0,0,h*.22),['#A9F5D8','#62DBAF','#fff'],{luce:[h*.035,h*.035]})+ell([-w*.36,-h*.28,h*.07],'#A9F5D8')+ell([w*.36,h*.28,h*.07],'#A9F5D8')));
// l'occhio di Rally: solo per gli animali
export const occhio=(x,y,s=1)=>g(`translate(${x} ${y}) scale(${s})`,p(el(0,0,12,13.4),'#fff'),dentro(el(0,0,12,13.4),ell([0,-14,15,5],'#EBEFF5'),ell([1,.8,7.8],'#4A2A15'),ell([1.4,1.2,5.4],'#1A0F08'),ell([3.7,-2.2,2.9],'#fff'),ell([-1.5,3.5,1.25],'#fff')));
// verde: un cespuglio tondo (r = il raggio del ciuffo grande) e un alberello; x,y = dove tocca terra
export const cespuglio=(x,y,r=20,t='verde')=>vol(el(x,y-r,r)+el(x-r*.92,y-r*.62,r*.64)+el(x+r*.92,y-r*.6,r*.6),t,{luce:[r*.24,r*.24],lampo:[x-r*.34,y-r*1.5,r*.32,r*.15,-28]});
export const albero=(x,y,h=90,t='verde')=>{const r=h*.3;return vol(rr(x-h*.055,y-h*.5,h*.11,h*.5,h*.05),'legno',{luce:[h*.045,0]})+vol(el(x,y-h+r,r)+el(x-r*.78,y-h+r*1.62,r*.72)+el(x+r*.78,y-h+r*1.66,r*.68),t,{luce:[r*.24,r*.24],lampo:[x-r*.34,y-h+r*.5,r*.34,r*.16,-28]})};
export const cipresso=(x,y,h=90,t='verde')=>vol(rr(x-h*.045,y-h*.2,h*.09,h*.2,h*.04),'legno',{luce:[h*.035,0]})+vol(`M${f(x)} ${f(y-h)}C${f(x+h*.26)} ${f(y-h*.62)} ${f(x+h*.24)} ${f(y-h*.12)} ${f(x)} ${f(y-h*.12)}C${f(x-h*.24)} ${f(y-h*.12)} ${f(x-h*.26)} ${f(y-h*.62)} ${f(x)} ${f(y-h)}Z`,t,{luce:[h*.07,h*.02],lampo:[x-h*.07,y-h*.62,h*.028,h*.1,10]});
export const vaso=(x,y,s=1,t='verde')=>g(`translate(${f(x)} ${f(y)}) scale(${s})`,vol(el(0,-40,19)+el(-12,-32,13)+el(13,-31,12),t,{luce:[5,5],lampo:[-7,-51,6,3,-28]}),vol('M-15 -26H15L11 -4Q10 0 6 0H-6Q-10 0 -11 -4Z','mattone',{luce:[5,0]}),vol(rr(-18,-30,36,9,4),'mattone',{luce:[4,3]}));
export const fiore=(x,y,k='#FF7F68',r=4.6)=>ell([x,y,r],k)+fino(ell([x,y,r*.37],'#FFF1C8'));
// una foglia grande e tonda, che nasce in x,y e punta verso «giro»
export const foglia=(x,y,l,giro=0,t='verde')=>g(`translate(${f(x)} ${f(y)}) rotate(${giro})`,p(`M0 0C${f(l*.34)} ${f(-l*.26)} ${f(l*.34)} ${f(-l*.74)} 0 ${f(-l)}C${f(-l*.34)} ${f(-l*.74)} ${f(-l*.34)} ${f(-l*.26)} 0 0Z`,tinta(t)[1]),p(`M0 0C${f(-l*.34)} ${f(-l*.26)} ${f(-l*.34)} ${f(-l*.74)} 0 ${f(-l)}Z`,tinta(t)[0]));

export const ciuffo=(x,y,s=1,t='verde')=>[[-9,-15,-24],[0,-22,0],[9,-14,24]].map(([a,b,q])=>`<path d="M${f(x-4*s+a*.3*s)} ${f(y)}Q${f(x+a*.5*s)} ${f(y+b*.6*s)} ${f(x+a*s)} ${f(y+b*s)}Q${f(x+(a*.5+4)*s)} ${f(y+b*.5*s)} ${f(x+(4+a*.3)*s)} ${f(y)}Z" fill="${tinta(t)[q<0?0:1]}"/>`).join('');
// una collina, una duna, un campo: il sole le schiarisce la cresta. P = i punti della cresta, giu = fin dove scende, alta = quanto è spessa la fascia chiara
export const colle=(P,t,giu=1240,alta=20,poi='')=>{const d=curva(P,giu),[L,,Z]=tinta(t);return p(d,Z)+dentro(d,`<path d="${d}" transform="translate(${f(alta*.45)} ${alta})" fill="${L}"/>`,poi)};

/* i pezzi delle case. Coordinate dell'angolo in alto a sinistra; «chi» è il muro che riceve l'ombra: [tracciato, tinta] */
const sul=(d,chi,dx,dy,o)=>chi?su(d,chi[0],tinta(chi[1])[3]??tinta(chi[1])[1],dx,dy,o):'';
export const finestra=(x,y,w,h,{chi,arcata,spenta,fiori,croce=true,telaio='bianco'}={})=>{const s=Math.max(3,w*.13),D=arcata?arco(x,y,w,h):rr(x,y,w,h,Math.min(7,w*.2)),V=arcata?arco(x+s,y+s,w-2*s,h-2*s):rr(x+s,y+s,w-2*s,h-2*s,Math.min(4.5,w*.12)),v=spenta?'vetro':'luce';
  return sul(D,chi,4,4,.6)+vol(D,telaio,{luce:[w*.11,w*.11]})+vol(V,v,{luce:[w*.14,w*.17],lampo:[x+w*.36,y+h*.32,w*.14,w*.07,-35]})+(croce?fino(tr(`M${f(x+w/2)} ${f(y+s)}V${f(y+h-s)}M${f(x+s)} ${f(y+h*(arcata?.6:.5))}H${f(x+w-s)}`,tinta(telaio)[0],w*.095)):'')+
    (fiori?fino([[0,0],[.26,-.08],[.52,0],[.78,-.05],[1,0]].map(([a,b])=>ell([x+w*a,y+h*(1+b),w*.16],T.verde[1])).join(''))+vol(rr(x-w*.12,y+h,w*1.24,h*.3,w*.16),'legno',{luce:[w*.1,h*.09]})+fino(['#FF7F68','#FFCF3F','#FF9DC0','#FF7F68'].map((k,i)=>fiore(x+w*(.09+i*.275),y+h*(.94-(i%2)*.09),k,w*.13)).join('')):'')};
export const porta=(x,y,w,h,t='viola',{chi,arcata=true,due,oblo,telaio='bianco'}={})=>{const s=w*.12,D=arcata?arco(x,y,w,h):rr(x,y,w,h,w*.1),V=arcata?arco(x+s,y+s,w-2*s,h-s):`M${f(x+s)} ${f(y+h)}V${f(y+s*2)}Q${f(x+s)} ${f(y+s)} ${f(x+s*2)} ${f(y+s)}H${f(x+w-s*2)}Q${f(x+w-s)} ${f(y+s)} ${f(x+w-s)} ${f(y+s*2)}V${f(y+h)}Z`,q=tinta(t);
  return sul(D,chi,4,3,.6)+vol(D,telaio,{luce:[w*.09,w*.09]})+vol(V,t,{luce:[w*.14,w*.11],lampo:[x+w*.34,y+h*.22,w*.13,w*.06,-40]})+(oblo?vol(el(x+w/2,y+h*.4,w*.18),'luce',{luce:[w*.06,w*.06]})+fino(tr(`M${f(x+w/2)} ${f(y+h*.4-w*.18)}v${f(w*.36)}M${f(x+w*.32)} ${f(y+h*.4)}h${f(w*.36)}`,q[1],w*.055)):'')+(due?tr(`M${f(x+w/2)} ${f(y+s*1.6)}V${f(y+h)}`,q[3]??q[1],w*.055):'')+fino((due?[.41,.59]:[.76]).map(a=>ell([x+w*a+.7,y+h*.68+.7,w*.075],T.oro[1])+ell([x+w*a,y+h*.68,w*.062],T.oro[0])).join(''))};
// il tondo bianco dell'insegna, con il suo bordo: l'app ci mette dentro l'oggetto del capitolo
export const disco=(x,y,r,t='oro')=>vol(el(x,y,r*1.17),t,{luce:[r*.1,r*.1]})+vol(el(x,y,r),'bianco',{luce:[r*.09,r*.09]});
export const gradini=(cx,y,w,n=2,h=12,t='avorio')=>R(n,i=>vol(rr(cx-w/2-i*h*1.3,y+i*h*.92,w+i*h*2.6,h,h*.45),t,{luce:[cx-w*.02,y+i*h*.92+h*.16,w*.52+i*h*1.2,h*.56]}));
export const colonna=(x,y,w,h,{chi,t='avorio'}={})=>{const b=w*.3;return sul(rr(x,y,w,h,w*.2),chi,6,3,.45)+vol(rr(x,y+b*.5,w,h-b,w*.16),t,{luce:[w*.32,0]})+fino(tr(`M${f(x+w*.36)} ${f(y+h*.2)}V${f(y+h*.82)}`,tinta(t)[1],w*.11,.7))+vol(rr(x-w*.2,y,w*1.4,b*1.5,b*.6),t,{luce:[w*.16,w*.14]})+vol(rr(x-w*.24,y+h-b*1.5,w*1.48,b*1.5,b*.6),t,{luce:[w*.16,w*.14]})};
// una tenda da negozio a strisce: x,y,w,h e quante strisce
export const tendina=(x,y,w,h,n,t='corallo',{chi}={})=>{const l=w/n,una=i=>`M${f(x+i*l)} ${f(y)}H${f(x+(i+1)*l)}V${f(y+h-l/2)}A${f(l/2)} ${f(l/2)} 0 0 1 ${f(x+i*l)} ${f(y+h-l/2)}Z`,tutta=R(n,una);return sul(tutta,chi,3,9,.55)+R(n,i=>vol(una(i),i%2?'bianco':t,{luce:[l*.16,h*.12]}))};
// file di tegole tonde: da mettere nel «poi» del tetto
export const tegole=(x,y,n,passo=20,alta=13)=>`M${f(x)} ${f(y)}`+`q${passo/2} ${alta} ${passo} 0`.repeat(n);
export const bandierina=(x,y,h,t='menta',asta='avorio')=>tr(`M${f(x+.8)} ${f(y)}V${f(y-h)}`,tinta(asta)[1],h*.09)+tr(`M${f(x)} ${f(y)}V${f(y-h)}`,tinta(asta)[0],h*.045)+vol(`M${f(x+h*.03)} ${f(y-h)}C${f(x+h*.27)} ${f(y-h*1.17)} ${f(x+h*.48)} ${f(y-h*.83)} ${f(x+h*.86)} ${f(y-h)}V${f(y-h*.52)}C${f(x+h*.48)} ${f(y-h*.35)} ${f(x+h*.27)} ${f(y-h*.69)} ${f(x+h*.03)} ${f(y-h*.52)}Z`,t,{luce:[h*.07,h*.08]})+vol(el(x,y-h,h*.075),'oro',{luce:[h*.02,h*.02]});
export const fumo=(x,y,s=1)=>[[0,0,9],[13,-20,14],[34,-41,9.5]].map(([a,b,r])=>vol(el(x+a*s,y+b*s,r*s),'bianco',{luce:[x+a*s-r*s*.16,y+b*s-r*s*.18,r*s*.94,r*s*.92]})).join('');
export const comignolo=(x,y,w,h,t='mattone')=>vol(rr(x,y,w,h,w*.14),t,{luce:[w*.3,0]})+vol(rr(x-w*.22,y-w*.34,w*1.44,w*.5,w*.2),'crema',{luce:[w*.14,w*.13]});
export const lampione=(x,y,h=90)=>vol(rr(x-h*.03,y-h*.8,h*.06,h*.8,h*.03),'notte',{luce:[h*.022,0]})+vol(rr(x-h*.09,y-h*.05,h*.18,h*.06,h*.03),'notte',{luce:[h*.03,h*.02]})+vol(tondo([[x-h*.1,y-h*.97],[x+h*.1,y-h*.97],[x+h*.07,y-h*.78],[x-h*.07,y-h*.78]],h*.03),'luce',{luce:[h*.04,h*.03]})+vol(tondo([[x,y-h*1.06],[x+h*.13,y-h*.95],[x-h*.13,y-h*.95]],h*.02),'notte',{luce:[h*.03,h*.01]});

/* ---- i colori di uno sfondo, tutti parenti della tinta del posto ----
   lume (il più chiaro) · muro (parete o cielo) · tinta · lontano · medio · vicino · suolo · riga · fondo (il più scuro).
   m(colore, quanto) = un colore vero, avvicinato alla tinta del posto; v(…) = lo stesso già in tre tinte, da dare a vol(). Di notte si spengono da soli. */
export function aria(t,notte=false){const[L,K,H]=lch(t),gira=H>58&&H<112?-13:0,sazia=Math.max(.12,Math.min(1,(.135-K)/.055)),s=(dL,k,q=0)=>daLch(L+dL,Math.min(.15,K*(k>1?1+(k-1)*sazia:k)),H+gira*q);
  const c=notte?{lume:s(.17,1),muro:t,tinta:t,lontano:s(.045,1),medio:s(.09,1.02),vicino:s(.13,1.04),suolo:s(.1,1.02),riga:s(.035,1),fondo:s(-.075,.9)}
    :{lume:s(Math.min(.075,.985-L),.42),muro:s(Math.min(.045,.965-L),.66),tinta:t,lontano:s(-.02,1.14,.2),medio:s(-.05,1.3,.45),vicino:s(-.09,1.46,.7),suolo:s(-.035,1.2,.3),riga:s(-.1,1.5,.75),fondo:s(-.17,1.68,1)};
  c.notte=notte;c.m=(k,q=.34)=>{k=T[k]?.[0]??k;if(!notte)return mesci(k,t,q);const[l,C,h]=lch(k);return mesci(daLch(.25+l*.38,C*.8,h),t,q*.8)};
  c.v=(k,q)=>{const a=c.m(k,q);return[a,ombra(a,.68),notte?mesci(a,'#ffffff',.22):lampo(a)]};
  // tre tinte morbide da un colore già dello sfondo: vol(d, c.tre(c.medio))
  c.tre=k=>[k,ombra(k,.68),notte?mesci(k,'#ffffff',.18):lampo(k)];return c}

/* ---- il palazzo ancora da colorare: lo stesso disegno, ma di carta bianca con le ombre lilla ---- */
const carta={};
export const gesso=s=>s.replace(/#[0-9a-f]{6}\b/gi,k=>carta[k]??=(()=>{const l=lab(k)[0],q=Math.max(0,Math.min(1,(l-.28)/.7));return daLch(.8+.198*q**.9,.052*(1-q)**.8+.002,295)})());
