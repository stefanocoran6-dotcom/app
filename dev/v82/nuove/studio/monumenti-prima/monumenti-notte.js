// La città di notte: gli stessi disegni della città di giorno, con un'altra luce. Funzioni pure, da stringa a stringa: girano in Node e nel browser, senza dipendenze.
//   notte(svg, acceso)      un simbolo o un palazzo. acceso=false: finestre spente, colori calmi. acceso=true: finestre e lampade accese, colori vivi
//   paesaggio(svg, acceso)  colline, strada, alberi e fiori (i pezzi «terra», «lontana» e «davanti» di panorama-dati.mjs)
//   cielo() luna() monti(svg) nuvole(svg) rally(svg) lampione(acceso)   il resto del quadro
// LEGGE: l'illuminazione notturna della Torre Eiffel è protetta da diritto d'autore. Qui la torre non ha luci in nessuno stato: si accende solo il chiosco accanto.

/* ---- i conti sui colori (oklab, gli stessi di mano.js) ---- */
const lin=x=>x<=.04045?x/12.92:((x+.055)/1.055)**2.4,gam=x=>x<=.0031308?12.92*x:1.055*x**(1/2.4)-.055;
const lab=h=>{const[r,g,b]=[1,3,5].map(i=>lin(parseInt(h.slice(i,i+2),16)/255)),l=Math.cbrt(.4122214708*r+.5363325363*g+.0514459929*b),m=Math.cbrt(.2119034982*r+.6806995451*g+.1073969566*b),s=Math.cbrt(.0883024619*r+.2817188376*g+.6299787005*b);
  return[.2104542553*l+.793617785*m-.0040720468*s,1.9779984951*l-2.428592205*m+.4505937099*s,.0259040371*l+.7827717662*m-.808675766*s]};
const rgb=([L,a,b])=>{const l=(L+.3963377774*a+.2158037573*b)**3,m=(L-.1055613458*a-.0638541728*b)**3,s=(L-.0894841775*a-1.291485548*b)**3;return[4.0767416621*l-3.3077115913*m+.2309699292*s,-1.2684380046*l+2.6097574011*m-.3413193965*s,-.0041960863*l-.7034186147*m+1.707614701*s]};
const hex=([L,a,b])=>{let c;for(let i=0;i<24;i++){c=rgb([L,a,b]);if(c.every(x=>x>-.002&&x<1.002))break;a*=.94;b*=.94}return'#'+c.map(x=>Math.round(gam(Math.max(0,Math.min(1,x)))*255).toString(16).padStart(2,'0')).join('')};
const intero=k=>(k.length===4?'#'+[...k.slice(1)].map(c=>c+c).join(''):k).toLowerCase(),OGNI=/#[0-9a-f]{3,6}\b/gi,colora=(s,fn)=>s.replace(OGNI,k=>fn(intero(k)));

/* ---- i muri. Non un velo blu: ogni colore scende di chiarezza lungo la sua curva e tiene la sua tinta.
   L = [il buio di partenza, quanta luce resta, la curva] · C = quanto colore resta · gira = di quanti gradi creme e legni scivolano verso il rosa (se no diventano fango)
   neutri = il filo di lilla dei bianchi e dei grigi · scalda = un filo di pesca nelle pietre chiare, quando c'è luce · oro = quanta luce in più prende l'oro · a, b = l'aria della notte · verde = quanto in più si scuriscono i prati ---- */
export const CURVE={
  spento:{L:[.205,.335,1.1],C:.47,neutri:.030,gira:18,a:.004,b:-.044,verde:.05},
  acceso:{L:[.21,.54,.9],C:1,neutri:.030,scalda:.026,gira:32,a:.005,b:-.009,verde:.09,oro:.075},
  torre:{L:[.245,.250,1.1],C:.34,neutri:.020,gira:30,a:.006,b:-.030,verde:.05}};
const giu=(k,q)=>{const[L,a,b]=lab(k),C=Math.hypot(a,b),H=C<.008?292:(Math.atan2(b,a)*180/Math.PI+360)%360,
  verde=Math.exp(-(((H-147)/36)**2))*Math.min(1,C/.08),caldo=Math.exp(-(((H-80)/36)**2))*(1-.6*Math.min(1,C/.13)),oro=Math.exp(-(((H-86)/20)**2))*Math.max(0,Math.min(1,(C-.09)/.05)),
  c=C*q.C+q.neutri*Math.max(0,1-C/.07)+(q.scalda??0)*caldo*Math.max(0,1-C/.09),h=(H-q.gira*caldo*(q.oro?1-.75*oro:1))*Math.PI/180;
  return hex([q.L[0]+q.L[1]*L**q.L[2]-q.verde*verde+(q.oro??0)*oro,c*Math.cos(h)+q.a,c*Math.sin(h)+q.b])};
let memo={};export const pulisci=()=>{memo={}};   // i colori già calcolati; pulisci() serve solo se si cambiano le curve per prova
const muro=(k,m)=>memo[m+k]??=giu(k,CURVE[m]);

/* ---- le luci. a = la parte in luce, b = il bordo in ombra, z = il lampo ---- */
export const LUCI={
  giallo:{a:'#FFE27E',b:'#FFB340',z:'#FFF9DC'},   // la finestra di chi è sveglio
  ambra:{a:'#FFCB62',b:'#F2953A',z:'#FFE9B0'},    // quelle che di giorno sono azzurre: accese anche loro, un tono più sotto
  interno:{a:'#F9B955',b:'#C6713A',z:'#FFE9B0'},  // portici e verande: grandi, quindi meno forti
  serra:{a:'#FFD586',b:'#EE9E4E',z:'#FFEBBB'},    // la serra: tutta di vetro
  vetro:{a:'#3B4585',b:'#282F62',z:'#7F8CCB'},    // vetro spento
  cieco:{a:'#30365F',b:'#292E56',z:'#30365F'},    // vetro spento della Torre Eiffel: quasi come il ferro, nessun riflesso
  alone:'#FFB53A'};
// quali colori del disegno di giorno sono vetro
const GIALLO={'#ffe27a':'a','#f8b93c':'b','#fff6c8':'z'},
  VETRO={'#ddf3ff':'a','#a6d3f6':'b','#6f80cb':'a','#6c7cc4':'a','#4c5aa0':'b','#5c67b4':'a','#3f4584':'b','#5e8fe0':'a','#365fb4':'b','#78aef0':'a','#4279cb':'b','#d6f0ff':'a','#a8d6f8':'a','#4f86c6':'b','#5c598c':'a','#2f2d50':'b','#b9a6d6':'a','#8e7bb4':'b'},
  INTERNO={'#8379bc':'a','#4e477f':'b','#4b4582':'a','#3a3566':'b','#6a588e':'a','#8f7bb4':'b'},
  SERRA={'#c6eaff':'a','#8cc4f0':'b','#e4f6ff':'z'},AZZURRO={'#7dbbfb':'a','#4c8fdc':'b'},SCURO={'#3d437a':'a','#272b57':'b'};
const f=x=>+(+x).toFixed(2),el=(x,y,a,b=a)=>`M${f(x-a)} ${f(y)}A${f(a)} ${f(b)} 0 1 1 ${f(x+a)} ${f(y)}A${f(a)} ${f(b)} 0 1 1 ${f(x-a)} ${f(y)}Z`,p=(d,k,o=1)=>`<path d="${d}" fill="${k}"${o<1?` opacity="${o}"`:''}/>`,
  tr=(d,k,w,o=1)=>`<path d="${d}" fill="none" stroke="${k}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"${o<1?` opacity="${o}"`:''}/>`,
  ritaglio=(id,d,x)=>`<clipPath id="${id}"><path d="${d}"/></clipPath><g clip-path="url(#${id})">${x}</g>`;
// un alone è fatto di due tondi pieni e trasparenti, uno dentro l'altro: niente sfocature
const alone=(x,y,r,o=1)=>p(el(x,y,r),LUCI.alone,f(.13*o))+p(el(x,y,r*.64),'#FFC45C',f(.20*o));
const applique=(x,y)=>tr(`M${x} ${y-15}v6`,'#4A3357',3)+p(`M${x-7} ${y-9}h14l-2.500 17h-9z`,LUCI.giallo.b)+p(`M${x-7} ${y-9}h11l-2 14.500h-7z`,LUCI.giallo.a)+p(`M${x-9} ${y-8}q0 -4 9 -6q9 2 9 6z`,'#5B4068');

/* ---- i casi particolari: si riconoscono da un colore o da un tratto che hanno solo loro ---- */
const TONDO=/^M[^MA]*A[^MA]*A[^MA]*Z$/,ARCO=/^M[^HChc]*A[^HChc]*Z$/;
const CASI=[
  // la torre ha due firme (il suo ferro e il posto del chiosco): ne basta una, così resta al buio anche se un giorno cambia una tinta
  {n:'eiffel',c:'#DFB06A',o:'translate(286 302) scale(0.86)',chiosco:'<g transform="translate(286 302) scale(0.86)">'},
  // la papera, i limoni e i bottoni sono gialli, ma non sono luci
  {n:'monument',c:'#8FB4E8',luci:false,prima:alone(150,0,37),fai:(d,k)=>k==='#ffb52e'?'#FFC445':k==='#e9801c'?'#F28A2C':d.startsWith('M149.5 -9C')?(k==='#ffe27a'?'#FFF3B4':'#FFDB66'):k==='#6a4a3a'&&/^M144\.5 59V/.test(d)?LUCI.giallo.a:''},
  {n:'bocca',c:'#43386A',luci:false,dopo:alone(54,82,27)+alone(246,82,27)+applique(54,82)+applique(246,82)},
  {n:'bretton',c:'#EE6A54',tondi:false},
  {n:'saturno',c:'#5B3524',prima:p('M38 104H262V208H38Z','#8F4A46')+p('M52 208A98 92 0 0 1 248 208Z','#C6713A')+p('M88 208A62 60 0 0 1 212 208Z','#F2A64C'),fai:(d,k,x)=>k==='#5b3524'?'#C2652B':k==='#ffb52e'?'#FFC13F':/ rx="6\.5" ry="3"/.test(x)?(k==='#fff0a6'?'#FFF3B4':'#FFD54F'):''},
  {n:'dojima',c:'#8296C8',dopo:alone(91,212,30),fai:(d,k)=>d.startsWith('M78 212A13 15')?(k==='#ff7f68'?'#FFA463':'#F0703C'):''},
  // il caveau: di giorno il fondo è blu, e una luce gialla sul blu verrebbe grigia. Acceso, il fondo si scalda
  {n:'fortknox',c:'#E6E4F1',fai:(d,k,x)=>x[1]==='r'&&k==='#ffe27a'?LUCI.giallo.a:d.startsWith('M80 221.7')?'#FFE9A6':x.includes('x="174" y="214"')?'#7E4A5A':d.startsWith('M212 211V290')?'#5F3550':k==='#5f67a6'&&/ opacity="0?\.55"/.test(x)?'#FFC65A':''},
  {n:'faro',c:'M150 58L-14 10Q',fascio:true},
  {n:'mercato',c:'#ffe08a',fai:(d,k)=>/^M50 160H250/.test(d)?(k==='#e1b063'?LUCI.ambra.a:LUCI.ambra.b):''},
  {n:'castello',c:'#1e8a68',archi:true},
  // le lampadine sul cerchio della ruota panoramica
  {n:'ruota',c:'M52 134A98 98',dopo:[0,1,3,4,5,6,7].map(i=>{const a=i*Math.PI/4,x=149+98*Math.cos(a),y=133+98*Math.sin(a);return p(el(x,y,13),LUCI.alone,.22)+p(el(x,y,6),LUCI.giallo.a)}).join('')},
  {n:'inghilterra',c:'#7D8CC4',azzurro:true},{n:'rialto',c:'M50 268C90 282',archi:true},{n:'londra',c:'#8EA5DC',archi:true}];
// quanto è larga la prima finestra di un tracciato: bastano gli estremi dei suoi segmenti
const largo=d=>{let x=0,a=1e9,b=-1e9;for(const[,c,n]of d.slice(0,(d.search(/z/i)+1)||d.length).matchAll(/([a-z])([^a-z]*)/gi)){const C=c.toUpperCase(),q={M:2,L:2,H:1,Q:4,A:7}[C],v=(n.match(/-?(?:\d+\.?\d*|\.\d+)/g)??[]).map(Number);
  if(q)for(let i=0;i<v.length;i+=q){const e=v[i+q-(q===1?1:2)];x=c===C?e:x+e;a=Math.min(a,x);b=Math.max(b,x)}}return b>a?b-a:12};
const insegna=k=>memo['i'+k]??=(()=>{const[L,a,b]=lab(k);return hex([.06+.92*L,a*1.02+.006,b*.98])})();
const PEZZO=/<(path|ellipse|circle|rect)\b[^>]*>/g,attr=(x,n)=>new RegExp(` ${n}="([^"]*)"`).exec(x)?.[1];

export function notte(svg,acceso=false){
  const basso=svg.toLowerCase(),caso=CASI.find(q=>basso.includes(q.c.toLowerCase())||q.o&&basso.includes(q.o))??{};   // maiuscole o minuscole non contano
  if(caso.n==='eiffel'){                                       // la torre: mai una luce. Il giardino segue lo stato, il chiosco si accende
    const i=basso.indexOf(caso.chiosco),j=i<0?svg.length:i,verde=k=>{const[,a,b]=lab(k),h=Math.atan2(b,a)*180/Math.PI;return h>115&&h<175},VT={...VETRO,...AZZURRO};
    return svg.slice(0,j).replace(PEZZO,x=>colora(x,k=>VT[k]?LUCI.cieco[VT[k]]:acceso&&verde(k)?muro(k,'acceso'):muro(k,'torre')))+
      (acceso&&i>=0?p(el(286,303.500,42,5),'#FFC45C',.30)+alone(286,250,44):'')+dipingi(svg.slice(j),acceso,{luci:false})}
  return(acceso?caso.prima??'':'')+dipingi(svg,acceso,caso)+(acceso?caso.dopo??'':'')}

function dipingi(svg,acceso,caso){
  const m=acceso?'acceso':'spento';
  return svg.replace(PEZZO,x=>{
    const d=attr(x,'d')??'',F=attr(x,'fill'),S=attr(x,'stroke'),op=+(attr(x,'opacity')??1),dipinto=F?.[0]==='#',k=intero(dipinto?F:S?.[0]==='#'?S:'#000');
    if(caso.fascio&&/^M150 58L/.test(d))return acceso?p(d,LUCI.giallo.a,k==='#ffe27a'?.46:.18):'';       // il fascio del faro: di notte c'è solo se è acceso
    if(acceso){const s=caso.fai?.(d,k,x);if(s)return colora(x,()=>s);if(x[1]==='c')return colora(x,k=>insegna(k))}   // i tondi sono solo le monete: insegne accese
    // che cos'è? un vetro giallo, un vetro azzurro, un interno buio, oppure un pezzo qualsiasi. I tracciati con le curve libere (c) non sono mai finestre
    let q='',r='';const dritto=!/[cC]/.test(d)&&d;
    if(k in GIALLO&&caso.luci!==false&&(dritto||x[1]==='e'&&caso.tondi!==false)&&!(caso.tondi===false&&TONDO.test(d))){q='giallo';r=GIALLO[k]}
    else if(k in VETRO&&dipinto&&(dritto||x[1]==='e')){q='ambra';r=VETRO[k]}
    else if(k in SERRA&&dritto){q='serra';r=SERRA[k]}
    else if(k in INTERNO&&dipinto&&dritto&&op===1){q='interno';r=INTERNO[k]}
    else if(k in AZZURRO&&caso.azzurro){q='ambra';r=AZZURRO[k]}
    else if(k in SCURO&&caso.archi&&ARCO.test(d)){q='ambra';r=SCURO[k]}
    if(!q){if(acceso&&S&&k==='#a3d6ff'&&/^[Mqt\d\s.-]+$/.test(d))return colora(x,()=>'#FFD577');return colora(x,k=>muro(k,m))}   // la luce si specchia nelle onde
    if(!acceso)return colora(x,()=>LUCI.vetro[r]);
    const y=colora(x,()=>LUCI[q][r]);
    // l'alone di una finestra è il suo contorno, largo e trasparente, in due giri: sporge per un terzo della finestra, così in quelle fitte gli aloni non si sommano
    return r==='b'&&d&&op===1&&q!=='interno'&&q!=='serra'&&k!=='#8e7bb4'?(w=>tr(d,LUCI.alone,w,.15)+tr(d,LUCI.alone,f(w/2),.22))(f(Math.max(5,Math.min(15,largo(d)*.62))))+y:y})}

/* ---- il paesaggio: prati verdi dove si è già passati, blu notte dove è ancora buio ---- */
export const SUOLO={spento:{prato:[.14,.30,2.5,.21,.008,-.090],resto:[.16,.29,2,.26,.021,-.062]},acceso:{prato:[.205,.375,2.1,.50,-.006,-.024],resto:[.225,.415,1.6,.72,.016,-.052]}};
const terra=(k,m)=>memo['s'+m+k]??=(()=>{const[L,a,b]=lab(k),h=(Math.atan2(b,a)*180/Math.PI+360)%360,C=Math.hypot(a,b),q=SUOLO[m][C>.03&&h>112&&h<218?'prato':'resto'];return hex([q[0]+q[1]*L**q[2],a*q[3]+q[4],b*q[3]+q[5]])})();
export const paesaggio=(svg,acceso=false)=>colora(svg,k=>terra(k,acceso?'acceso':'spento'));

/* ---- il cielo ---- */
const stella=(x,y,r,k,o=1)=>{const t=r*.13;return p(`M${f(x)} ${f(y-r)}Q${f(x+t)} ${f(y-t)} ${f(x+r)} ${f(y)}Q${f(x+t)} ${f(y+t)} ${f(x)} ${f(y+r)}Q${f(x-t)} ${f(y+t)} ${f(x-r)} ${f(y)}Q${f(x-t)} ${f(y-t)} ${f(x)} ${f(y-r)}Z`,k,o)};
export const LUNA=[786,360,54];
const caso_=(i,n)=>{const v=Math.sin(i*127.1+n*311.7)*43758.5453;return v-Math.floor(v)};
export const cielo=(W=1080)=>{const[lx,ly,lr]=LUNA;let s=`<rect x="-200" y="-200" width="${W+400}" height="1300" fill="#1C2156"/>`+
   p('M-200 300Q180 246 420 300T900 296T1300 288V1100H-200Z','#232A67')+p('M-200 392Q120 346 360 392T860 392T1300 382V1100H-200Z','#2C3579');
  const via=(x,y)=>(x>170&&x<910&&y>40&&y<272)||(x>770&&y>30&&y<215)||Math.hypot(x-lx,y-ly)<lr*2.1||y>470;
  for(let i=0;i<150;i++){const x=caso_(i,1)*W,y=caso_(i,2)*470;if(via(x,y))continue;const g=caso_(i,3);s+=g>.9?stella(x,y,7+caso_(i,4)*6,'#FFF3CF',.95):p(el(x,y,1.1+g*1.7),g>.45?'#DDE2FF':'#FFF3CF',f(.4+caso_(i,5)*.5))}
  return s+toro()};
// la costellazione del Toro, l'animale di Rally: stelle vere, dalle coordinate del cielo (ascensione retta e declinazione in gradi, est a sinistra). Aldebaran è l'occhio
export const TORO={x:928,y:128,k:7.6,stelle:{elnath:[81.57,28.61,3.6],zeta:[84.41,21.14,3],epsilon:[67.15,19.18,2.6],aldebaran:[68.98,16.51,5],gamma:[64.95,15.63,2.6],lambda:[60.17,12.49,2.7],omicron:[51.20,9.03,2.5],delta:[65.73,17.54,2.2]},
  linee:['elnath epsilon delta gamma','zeta aldebaran gamma','gamma lambda omicron']};
export const toro=(t=TORO)=>{const P=Object.fromEntries(Object.entries(t.stelle).map(([n,[ra,de,r]])=>[n,[f(t.x-(ra-68)*.956*t.k),f(t.y-(de-18)*t.k),r]]));
  return t.linee.map(l=>tr('M'+l.split(' ').map(n=>P[n][0]+' '+P[n][1]).join('L'),'#8C96DA',1.8,.45)).join('')+Object.entries(P).map(([n,[x,y,r]])=>n==='aldebaran'?p(el(x,y,r*1.9),'#FFB98A',.25)+p(el(x,y,r),'#FFC79A'):p(el(x,y,r),'#FFF3CF')).join('')};
export const luna=(x=LUNA[0],y=LUNA[1],r=LUNA[2])=>{const D=el(x,y,r);return p(el(x,y,r*1.68),'#FFF1C4',.07)+p(el(x,y,r*1.34),'#FFF1C4',.11)+p(D,'#E2CF9B')+ritaglio('luna_n',D,`<path d="${D}" transform="translate(${f(-r*.12)} ${f(-r*.12)})" fill="#FFF3CF"/>`+[[-.3,-.28,.2],[.26,.12,.26],[-.22,.44,.14],[.34,-.42,.12]].map(([a,b,q])=>p(el(x+a*r,y+b*r,q*r),'#EFDDAE')+p(el(x+a*r+q*r*.14,y+b*r+q*r*.14,q*r*.84),'#F7E8BE')).join(''))};
export const monti=svg=>colora(svg,k=>({'#a9bdeb':'#46509C','#8aa0da':'#363F85','#d3dffb':'#5B66B2','#f4f8ff':'#AEB8E8'})[k]??k);
export const nuvole=svg=>colora(svg,k=>k==='#ffffff'?'#4A549C':'#39428A');
export const rally=svg=>colora(svg,k=>memo['r'+k]??=(()=>{const[L,a,b]=lab(k);return hex([.10+.83*L,a*.98+.003,b*.94-.010])})());

/* ---- un lampione alto 100, coi piedi in 0,0. Riquadro: [-50,-126,100,142] ---- */
export const lampione=acceso=>{const PL=acceso?'#5A62A6':'#4C5594',PO=acceso?'#343A78':'#2C3368',V=acceso?LUCI.giallo:LUCI.vetro,vetro='M-8.500 -97H8.500L6 -80H-6Z';
  return(acceso?p('M-5 -80H5L42 2H-42Z','#FFCB62',.13)+p('M-4 -80H4L25 2H-25Z','#FFD98A',.13)+p(el(0,2,45,11),'#FFCB62',.20)+p(el(0,2,30,7),'#FFDD96',.28):p(el(0,2,12,3.4),'#0B0E2C',.3))+
    p('M-3 -80H3V0H-3Z',PO)+p('M-3 -80H.6V0H-3Z',PL)+p('M-9 -5Q-9 -7 -7 -7H7Q9 -7 9 -5V0Q9 2 7 2H-7Q-9 2 -9 0Z',PO)+p('M-9 -5Q-9 -7 -7 -7H4.500Q6.500 -7 6.500 -5V-1Q6.500 .5 4.500 .5H-9Z',PL)+p('M-6 -80H6V-76Q6 -74 4 -74H-4Q-6 -74 -6 -76Z',PL)+
    p(vetro,V.b)+ritaglio(acceso?'lampa_1':'lampa_0',vetro,`<path d="${vetro}" transform="translate(-3 -2)" fill="${V.a}"/>`+p(el(-3,-91,2,3),V.z,acceso?1:.6))+
    p('M0 -109Q1.500 -109 2.600 -107.500L11.500 -98.500Q12.800 -96 10.500 -96H-10.500Q-12.800 -96 -11.500 -98.500L-2.600 -107.500Q-1.500 -109 0 -109Z',PO)+p('M0 -109Q-1.500 -109 -2.600 -107.500L-11.500 -98.500Q-12.800 -96 -10.500 -96H4L1.500 -108.500Q.8 -109 0 -109Z',PL)+
    (acceso?alone(0,-89,34):'')};
