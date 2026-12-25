// I due scalatori: la marionetta di Rally (dev/video/rally4.js + rally_mosse.js) vestita da montagna, e un secondo torello, bianco e nero, per chi gioca.
// scalatore(chi, mossa, t, {larga, uid, verso, senza}) -> SVG. chi: 'rally' | 'tu'. Il disegno della marionetta non si tocca: si cambiano pelo, berretto e zaino.
const PELO={rally:{...R3},tu:{...R3,S:'#D3CAE6',B:'#FFFCF6',H:'#FFFFFF',tuftS:'#272B57',tuftB:'#3D437A',bellyS:'#F2BFC6',bellyB:'#FFDEDF',muzS:'#EE9FA9',muzB:'#FFC6CA',muzH:'#FFE2E1',nostril:'#A8485A',nostrilIn:'#7C2E40',brow:'#3D437A',ear:'#FF9DA6',earH:'#FFC9C8',cheek:'#FF8A9B',mouth:'#6B1F33'}};
const VESTE={rally:{b:['#FF7F68','#DB5341','#FFB3A2'],z:['#62DBAF','#37B088','#A9F5D8','#1E7F5E']},tu:{b:['#4FA8EC','#2C7CC8','#A3D6FF'],z:['#FFCF3F','#E09A1E','#FFF0A6','#A86E0E']}};
const MACCHIA=['#3D437A','#272B57'];
let CHI='rally',GIRO=0,NUDO=false;
const r3Part0=r3Part,r4Ear0=r4Ear,r4Tuft0=r4Tuft,r4Leg0=r4Leg;
// le macchie: stanno dentro il ritaglio della parte, quindi seguono la forma in ogni vista
const macchie={hd:s=>s<1?[[104,42,25,29,12],[44,86,15,10,-24]]:[[94,38,25,27,10],[40,62,17,20,0]],to:s=>s<1?[[46,122,19,22,10],[119,100,16,14,-20]]:[[52,112,24,24,0]]};
r3Part=function(u,key,d,ombra,dentro,extra){
  if(CHI==='tu'){const M=macchie[key];if(M)dentro+=M(GIRO).map(([x,y,a,b,g])=>`<g transform="rotate(${g} ${x} ${y})"><ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${MACCHIA[1]}"/><ellipse cx="${x-2.4}" cy="${y-2.4}" rx="${a-1.2}" ry="${b-1.2}" fill="${MACCHIA[0]}"/></g>`).join('')}
  return r3Part0(u,key,d,ombra,dentro,extra)};
const scuro=fn=>{const a=R3.S,b=R3.B,c=R3.H;R3.S=MACCHIA[1];R3.B=MACCHIA[0];R3.H='#5F67A6';try{return fn()}finally{R3.S=a;R3.B=b;R3.H=c}};
r4Ear=function(u,sd,fr){return CHI==='tu'&&sd==='R'?scuro(()=>r4Ear0(u,sd,fr)):r4Ear0(u,sd,fr)};
r4Leg=function(u,dx,cls,...x){return CHI==='tu'&&cls==='r3-legR'?scuro(()=>r4Leg0(u,dx,cls,...x)):r4Leg0(u,dx,cls,...x)};
// il berretto di lana sta tra le corna, al posto del ciuffo: così segue la testa in ogni vista
r4Tuft=function(u,lf){if(NUDO)return r4Tuft0(u,lf);const[L,O,Z]=VESTE[CHI].b,cup='M47 27C44 2 60 -13 80 -13C100 -13 116 2 113 27Z',k='bt'+u;
  return`<g transform="translate(80 -4.500) scale(.94 1) translate(-80 0)"><path d="M44 27C52 37 108 37 116 27L114 34C104 42 56 42 46 34Z" fill="${CHI==='tu'?'#B5AAD6':R3.S}" opacity=".7"/>`+
   `<circle cx="80" cy="-17" r="11" fill="#DCD5F1"/><circle cx="78.200" cy="-18.800" r="9.400" fill="#fff"/>`+
   `<clipPath id="${k}"><path d="${cup}"/></clipPath><path d="${cup}" fill="${O}"/><g clip-path="url(#${k})"><path d="${cup}" transform="translate(-6 -4)" fill="${L}"/><path d="M64 -11C59 0 58 14 59 27M80 -13V27M96 -11C101 0 102 14 101 27" fill="none" stroke="${O}" stroke-width="3" opacity=".6"/><ellipse cx="62" cy="1" rx="8" ry="4.500" fill="${Z}" transform="rotate(-42 62 1)"/></g>`+
   `<rect x="40" y="19" width="80" height="15" rx="7.500" fill="#DCD5F1"/><rect x="40" y="19" width="77" height="11.500" rx="5.700" fill="#fff"/><path d="M52 23v5M63 23v6M74 23v6M85 23v6M96 23v6M107 23v5" stroke="#DCD5F1" stroke-width="2.600" stroke-linecap="round"/></g>`+(COPPA?`<g transform="translate(80 -20) scale(.7) translate(0 58)"><clipPath id="cp${u}"><path d="M-90 -200H90V-57H-90Z"/></clipPath><g clip-path="url(#cp${u})">${COPPA}</g></g>`:'')};
// lo zaino: di fronte spuntano i lati e gli spallacci, di profilo si vede tutto dietro la schiena
const zaino=(z,g)=>{const[L,O,Z,Q]=z;return g<1?`<rect x="24" y="84" width="112" height="52" rx="20" fill="${O}"/><rect x="24" y="84" width="104" height="46" rx="18" fill="${L}"/>`:
  `<rect x="4" y="80" width="52" height="58" rx="17" fill="${O}"/><rect x="4" y="80" width="46" height="52" rx="15" fill="${L}"/><rect x="8" y="106" width="28" height="20" rx="8" fill="${O}"/><rect x="8" y="106" width="25" height="16.500" rx="7" fill="${Z}"/><rect x="0" y="69" width="58" height="16" rx="8" fill="#B39DF0"/><rect x="0" y="69" width="55" height="12" rx="6" fill="#D6C6FF"/><path d="M12 69v14M44 69v14" stroke="${Q}" stroke-width="3.500"/>`};
const spalla=(z,g)=>{const[L,O]=z;return g<1?`<path d="M55 92C50 104 50 116 54 128M105 92C110 104 110 116 106 128" fill="none" stroke="${O}" stroke-width="9" stroke-linecap="round"/><path d="M54 92C49 104 49 116 53 128M104 92C109 104 109 116 105 128" fill="none" stroke="${L}" stroke-width="6" stroke-linecap="round"/>`:
  `<path d="M58 90C74 96 76 116 62 130" fill="none" stroke="${O}" stroke-width="9" stroke-linecap="round"/><path d="M57 90C73 96 75 116 61 130" fill="none" stroke="${L}" stroke-width="6" stroke-linecap="round"/>`};
/* ---- le mosse nuove, con gli stessi ferri di rally_mosse.js ---- */
{const E=R4M.ease,S=Math.sin,TAU=Math.PI*2,sg=(t,a,b)=>Math.max(0,Math.min(1,(t-a)/(b-a)));
  // fermo sull'asse: respira, guarda, ogni tanto batte le ciglia
  R4M.define('attesa',{dur:4,cyclic:true,mood:'happy',fn(P,t){const b=S(t*2.1);P.sy*=1+.012*b;P.sx*=1-.006*b;P.aL+=4+2*b;P.aR-=4+2*b;P.hRot+=1.6*S(t*.9);P.earL+=4*S(t*1.7);P.earR+=4*S(t*1.7+.6);P.tail+=8*S(t*2.4);P.tailTip+=10*S(t*2.4-.8);const u=t%3.4;if(u>2.9&&u<3.07)P.blink=1}});
  // arrampicata sulla parete dritta: di profilo, il corpo quasi verticale, una mano dopo l'altra
  R4M.define('parete',{dur:.62,cyclic:true,mood:'determined',fn(P,t,p){const T=p.period||.62,ph=TAU*(t/T),a=.5+.5*S(ph),b=1-a;P.yaw=2;P.aL+=-58-52*a;P.eL=-34+18*a;P.aR+=52+50*b;P.eR=26-14*b;P.lL=-26+26*S(ph);P.lR=-26-26*S(ph);P.yL=-12*Math.max(0,S(ph));P.yR=-12*Math.max(0,-S(ph));P.rot+=-6+3*S(ph);P.hRot+=-14+3*S(ph*2);P.earL+=-8+8*S(ph*2);P.earR+=-8+8*S(ph*2+.5);P.tail+=26+16*S(ph);P.tailTip+=20*S(ph-1);P.mouth=(t/T)%2<1?'E':'M';P.shadow=0;P.fx=false}});
  // cade: braccia e gambe all'aria, occhi sgranati
  R4M.define('precipita',{dur:1,cyclic:true,mood:'surprised',fn(P,t){P.aL+=112+16*S(t*23);P.aR-=112+16*S(t*21+1);P.eL=10;P.eR=-10;P.fL=P.fR=1;P.lL=20+14*S(t*19);P.lR=-20-14*S(t*17);P.yL=-6;P.yR=-6;P.hRot+=6*S(t*11);P.earL+=48+8*S(t*31);P.earR+=-48+8*S(t*29);P.tail+=-40;P.mouth='O';P.sy*=1.05;P.sx*=.97;P.shadow=0;P.fx=false}});
  // spinto in alto (leva, razzo): dritto come un fuso, un braccio avanti
  R4M.define('volo',{dur:1,cyclic:true,mood:'celebrating',fn(P,t){P.aR-=118;P.eR=-14;P.fR=1;P.aL+=16;P.lL=8+4*S(t*17);P.lR=-8-4*S(t*15);P.yL=2;P.yR=2;P.hRot+=-3+2*S(t*9);P.earL+=-34+6*S(t*27);P.earR+=34+6*S(t*25);P.tail+=46+8*S(t*13);P.sy*=1.07;P.sx*=.95;P.mouth='A';P.shadow=0;P.fx=false}});
  // esulta sul posto, a salti
  R4M.define('evviva',{dur:.7,cyclic:true,mood:'celebrating',fn(P,t){const u=(t/.7)%1,h=4*u*(1-u);P.y+=-24*h;P.sy*=1-.1*E.bump(sg(u,.86,1))-.05*E.bump(sg(u,0,.16));P.fL=P.fR=1;P.aL+=112+14*S(t*18);P.aR-=112+14*S(t*18+.4);P.eL=8;P.eR=-8;P.lL=12*h;P.lR=-12*h;P.earL+=14*h;P.earR-=14*h;P.tail+=20*S(t*12);P.shadow=1-.4*h;P.fx=false;P.mouth='A'}});
}
let CONTA=0,COPPA='';
function scalatore(chi,mossa,t,{larga=160,uid,verso,nudo=false,zaino:conZaino=true,coppa='',...p}={}){
  Object.assign(R3,PELO[chi]);CHI=chi;NUDO=nudo;COPPA=coppa;const ps0=R4M.pose(mossa,t,p),y=ps0.raw?.yaw??0;GIRO=y>=1.5?1:0;const X0=R3X,z=VESTE[chi].z;
  if(conZaino)R3X={...X0,back:zaino(z,GIRO)+(X0.back||''),body:spalla(z,GIRO)+(X0.body||'')};
  try{return rallyMossa(mossa,t,{...p,costume:null},larga,uid??'s'+(CONTA=(CONTA+1)%1e6))}finally{R3X=X0;Object.assign(R3,PELO.rally);CHI='rally';NUDO=false;GIRO=0;COPPA=''}}
