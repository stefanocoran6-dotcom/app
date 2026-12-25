// Lotto «prato»: la valle e il bosco da cui si parte, al mattino.
import {f,T,R,rr,el,arco,tondo,curva,ell,p,tr,g,dentro,vol,su,terra,occhio,ciuffo,fiore,porta,bandierina,tegole,tinta} from '/home/user/app/dev/v82/nuove/sito/mano.js';
export const Z={};

/* ---- ferri di questo lotto ---- */
const SASSO=['#D6CFE7','#A89EC7','#F4F1FA','#7B709E'],TETTO=['#8089C6','#5B63A3','#ADB4E2','#3F467F'],ASSE=['#E0A06A','#B96E40','#F6CB9F','#84481F'],TERRA=['#B98156','#8A5634','#D9A67C','#5E3418'];
const M=(a,b,q)=>[a[0]+(b[0]-a[0])*q,a[1]+(b[1]-a[1])*q],pt=([x,y])=>`${f(x)} ${f(y)}`,quad=(...P)=>`M${P.map(pt).join('L')}Z`;
const rt=(x,y,w,h,r,k,o)=>`<rect x="${f(x)}" y="${f(y)}" width="${f(w)}" height="${f(h)}" rx="${f(Math.min(r,w/2,h/2))}" fill="${k}"${o?` opacity="${o}"`:''}/>`,vr=(x,y,w,h,r,t,dx=3,dy=3)=>rt(x,y,w,h,r,tinta(t)[1])+rt(x,y,w-dx,h-dy,r,tinta(t)[0]);
const punti=(Q,k,w)=>tr(Q.map(([x,y])=>`M${f(x)} ${f(y)}h.01`).join(''),k,w); // tanti tondi in un tracciato solo
const tratti=(d,k,w,a,o)=>tr(d,k,w,o).replace('/>',` stroke-dasharray="${a}"/>`);
const specchio=(d,cx)=>d.replace(/(-?[\d.]+) (-?[\d.]+)/g,(_,x,y)=>f(2*cx-x)+' '+y);
const lista=(n,a,b,fn)=>R(n,i=>fn(a+(b-a)*i/(n-1),i));
const ramo=(d,t,w,dx=w*.13,dy=w*.13)=>tr(d,tinta(t)[1],w)+g(`translate(${f(-dx)} ${f(-dy)})`,tr(d,tinta(t)[0],f(w*.66)));
const girata=(x,y,w,h,a,r)=>{const c=Math.cos(a*Math.PI/180),s=Math.sin(a*Math.PI/180);return tondo([[-w/2,-h/2],[w/2,-h/2],[w/2,h/2],[-w/2,h/2]].map(([u,v])=>[x+u*c-v*s,y+u*s+v*c]),r)};
const cuore=(x,y,s)=>`M${f(x)} ${f(y+s*.95)}C${f(x-s*1.5)} ${f(y-s*.05)} ${f(x-s*.85)} ${f(y-s*1.05)} ${f(x)} ${f(y-s*.35)}C${f(x+s*.85)} ${f(y-s*1.05)} ${f(x+s*1.5)} ${f(y-s*.05)} ${f(x)} ${f(y+s*.95)}Z`;
const sasso=(x,y,w,h,gr=0,t=SASSO)=>{const F=(a,b,q,o)=>`M${f(a-w*.4*q)} ${f(b)}C${f(a-w*.56*q)} ${f(b)} ${f(a-w*.54*q)} ${f(b-h*.5*o)} ${f(a-w*.34*q)} ${f(b-h*.82*o)}C${f(a-w*.2*q)} ${f(b-h*1.08*o)} ${f(a+w*.2*q)} ${f(b-h*1.08*o)} ${f(a+w*.36*q)} ${f(b-h*.72*o)}C${f(a+w*.56*q)} ${f(b-h*.42*o)} ${f(a+w*.54*q)} ${f(b)} ${f(a+w*.4*q)} ${f(b)}Z`;return g(`translate(${f(x)} ${f(y)}) rotate(${gr})`,p(F(0,0,1,1),t[1]),p(F(-w*.07,-h*.16,.86,.84),t[0]),ell([-w*.16,-h*.74,w*.15,h*.09,-16],t[2]))};
// sbuffi di vapore o di fumo, e un cespuglio: due tracciati soli
const sbuffi=(x,y,s)=>{const E=(o,q)=>[[0,0,9],[13,-20,14],[34,-41,9.5]].map(([a,b,r])=>el(x+a*s-r*s*o,y+b*s-r*s*o,r*s*q)).join('');return p(E(0,1),T.bianco[1])+p(E(.11,.87),'#fff')};
const siepe=(x,y,r)=>{const E=(o,q)=>[[0,-1,1],[-.92,-.62,.64],[.92,-.6,.6]].map(([a,b,c])=>el(x+r*(a-c*o),y+r*(b-c*o),r*c*q)).join('');return p(E(0,1),T.verde[1])+p(E(.13,.85),T.verde[0])+ell([x-r*.36,y-r*1.5,r*.3,r*.14,-28],T.verde[2])};
// una finestra accesa, leggera; con i fiori ha la cassetta
const finestrella=(x,y,w,h,su,fiori)=>rt(x+3.4,y+3.4,w,h,5,su,.5)+vr(x,y,w,h,5,'crema')+vr(x+4.6,y+4.6,w-9.2,h-9.2,3,'luce',3.4,4)+ell([x+w*.32,y+h*.3,w*.1,w*.05,-35],T.luce[2])+tr(`M${f(x+w/2)} ${f(y+5)}V${f(y+h-5)}M${f(x+5)} ${f(y+h*.52)}H${f(x+w-5)}`,T.crema[0],3.6)+(fiori?punti([0,.25,.5,.75,1].map((a,i)=>[x+w*a,y+h-(i%2)*2.4],0),T.verde[1],13)+vr(x-5,y+h+1,w+10,10,5,'legno')+punti([[x+3,y+h-3],[x+w*.55,y+h-3]],T.corallo[0],10)+punti([[x+w*.3,y+h-5],[x+w*.82,y+h-4.6]],T.rosa[0],10):'');
// una cassa di assi: x,y = l'angolo in basso a sinistra
const cassa=(x,y,w,h,t=ASSE)=>{const b=w*.18,q=tinta(t);return vr(x,y-h,w,h,3,t,0,3)+rt(x,y-h,w,8,2,q[3],.45)+tr(`M${f(x+b)} ${f(y-h*.6)}H${f(x+w-b)}M${f(x+b)} ${f(y-h*.3)}H${f(x+w-b)}`,q[3],2.2)+vr(x,y-h+2,b,h-2,3,t,2.6,2)+vr(x+w-b,y-h+2,b,h-2,3,t,2.6,2)+punti([[x+b*.42,y-h*.5],[x+w-b*.58,y-h*.5],[x+b*.42,y-h*.18],[x+w-b*.58,y-h*.18]],q[3],3.6)+vr(x-3,y-h-5,w+6,9,4,t)};
const lanterna=(x,y,s=1,t='notte')=>g(`translate(${f(x)} ${f(y)}) scale(${s})`,tr('M-8 -33C-8 -48 8 -48 8 -33',T[t][1],3),vr(-10.5,-32,21,28,7,'luce',4,4),p('M0 -9C-6 -9 -6.5 -16 0 -25C6.5 -16 6 -9 0 -9Z','#FF9A4A'),p('M0 -9C-3 -9 -3.4 -13 0 -18C3.4 -13 3 -9 0 -9Z','#FFF6C8'),vr(-12.5,-8,25,8.5,3.5,t,4,2.6),vol(tondo([[-6,-40],[6,-40],[13,-30],[-13,-30]],3.5),t,{luce:[3.5,2.4]}));
// una corda arrotolata, con il suo moschettone
const corda=(x,y,s,t)=>{const q=T[t];return g(`translate(${f(x)} ${f(y)}) scale(${s})`,tr('M10 -5C18 4 28 -5 38 1',q[1],5.6),tr('M10 -6C18 3 28 -6 37.4 0',q[0],3),tr(rr(-5.4,-67,10.8,18,5.4),T.oro[1],3.8),tr(rr(-6,-67.6,10.8,18,5.4),T.oro[0],2),tr(el(0,-24,15,18),q[1],18.4),tr([-5.8,0,5.8].map(r=>el(-1,-25,15+r,18+r)).join(''),q[0],3.9),vr(-9.5,-54,19,20,6,t,3,2.5),tr('M-7 -47.4H5M-7 -41H5',q[3],1.8))};
// il calzino steso tra le bandierine
const calza=vol('M-7.5 0H7.5V15C7.5 18 10 19 13 20C20 22 20 32 12 32H0C-5 32 -7.5 28 -7.5 23Z','bianco',{luce:[2.6,2],poi:p('M-9 -1H9V4.5H-9ZM-9 9H9V14H-9Z',T.corallo[0])+p(el(17,26,6.4,8),T.corallo[0])})+p(rr(-2.4,-6,4.8,10,2),T.legno[0]);
// un filo di bandierine da A a B; cala = quanto pende
const filo=(A,B,cala,k)=>{const C=[(A[0]+B[0])/2,(A[1]+B[1])/2+cala*2];return tr(`M${pt(A)}Q${pt(C)} ${pt(B)}`,T.legno[1],2.4)+k.map((t,i)=>{const s=(i+.5)/k.length,a=M(A,C,s),b=M(C,B,s),q=M(a,b,s),gr=Math.atan2(b[1]-a[1],b[0]-a[0])*180/Math.PI;return g(`translate(${pt(q)}) rotate(${f(gr*(t==='calza'?.3:1))})`,t==='calza'?calza:p('M-7.6 -1H7.6L1.6 17Q0 20 -1.6 17Z',T[t][1])+p('M-7.6 -1H3.6L-.8 13Q-2 14.6 -2.8 12.4Z',T[t][0]))}).join('')};
// la mappa della montagna, e il suo cavalletto
const mappa=vr(-41,-31,82,62,6,'legno')+vol(rr(-35,-25,70,50,3),'avorio',{luce:[2.4,2.4],poi:p('M-35 13C-14 7 14 9 35 14V25H-35Z',T.verde[0])+p(tondo([[-30,16],[-5,-15],[5,-3],[12,-9],[31,16]],[3,4,3,4,3]),T.viola[0])+p('M-5 -14L5 -3L12 -8L30 16H6C10 6 1 -2 -5 -14Z',T.viola[1])+p(tondo([[-5,-16],[-14,-4],[-8,-5.5],[-4,-1.5],[0,-5],[5,-3]],[3,1,1,1,1,1]),'#fff')+tratti('M-25 20.6C-8 22 14 20 12 13C10 7 -14 11 -14 4C-14 -1 -7 -2 -5.4 -7',T.sabbia[2],3,'3.6 5')})+tr('M-5 -14V-22',T.corallo[3],2)+p('M-5 -23L5 -19.5L-5 -16Z',T.corallo[0]);
const cavalletto=(x,y)=>g(`translate(${x} ${y})`,tr('M1 -106L8 -10',T.legno[3],6),ramo('M-5 -108L-32 -3','legno',8,1.4,0),ramo('M5 -108L32 -3','legno',8,1.4,0),vr(-10,-117,20,13,5,'legno'),g('translate(0 -74) rotate(-3)',mappa),vr(-37,-46,74,8,4,'legno',3,2.6));
const pietre=(Q,k)=>Q.map(([x,y,w,h])=>rt(x,y,w,h,5,k)).join('');

/* ---- 1. il campo base. Il sorriso: un calzino steso tra le bandierine ---- */
Z.campoBase=()=>{const A=[-34,-173],B=[73,-162],C=[145,-55],D=[46,-47],TELA=['#F6DFB5','#D8B277','#FFF1D6','#B5874B'],COR=['#F6735C','#CC4938','#FF9F8D','#98362A'],
  fronte=tondo([[-109,0],[-107,-55],[-34,-169],[39,-55],[41,0]],[3,8,10,8,3]),fianco=tondo([[34,-58],[131,-64],[134,-5],[40,0]],[2,3,4,3]),
  bocca='M-66 2C-68 -44 -57 -88 -34 -117C-11 -88 0 -44 -2 2Z',
  lembo='M-34 -121C-46 -102 -58 -78 -62 -52C-63 -46 -65 -43 -68 -41C-62 -28 -60 -12 -60 2L-89 2C-89 -14 -87 -28 -82 -41C-86 -45 -86 -50 -84 -55C-77 -80 -56 -106 -34 -121Z',altro=specchio(lembo,-34),
  pieghe='M-77 -62C-70 -82 -58 -97 -47 -106M-79 -32C-81 -20 -82 -8 -82 2M-71 -32C-69 -20 -69 -8 -69 2',
  tagli=[0,.1,.34,.46,.7,.82,1],gala=k=>R(8,i=>{if(i%2!==k)return'';const a=M(D,C,i/8),b=M(D,C,(i+1)/8);return`M${f(a[0])} ${f(a[1]-6)}L${pt(a)}A6.4 10 0 0 0 ${pt(b)}L${f(b[0])} ${f(b[1]-6)}Z`});
  return{box:[-170,-217,338,229],d:terra(-2,3,160,9)
  +[[-158,-150],[157,-170]].map(([x,y])=>vr(x-3.2,y,6.4,-y,3,'legno',2.6,0)+vol(el(x,y-1,5.4),'oro',{luce:[1.6,1.6]})).join('')
  +tr('M-108 -52L-138 1M141 -60L166 -2',T.avorio[1],2.4)
  +vol(fianco,TELA,{luce:[6,0]})+su(gala(0)+gala(1),fianco,TELA,2,7,.55)+vol(fronte,'crema',{luce:[6,0]})
  +p(tondo([[-59,1],[-9,1],[6,10],[-76,10]],4),'#FFEFA0',.9)
  +vol(bocca,['#FFD558','#EC9636','#FFF1B0','#B86A1E'],{luce:[-35,-46,25,57],poi:p('M-70 -11H2V4H-70Z','#D5803A')+tr('M-34 -118V-92','#B86A1E',2.4)+p(el(-34,-85,12),'#FFF1B0')+p(el(-34,-85,6.5),'#fff')+tr('M-50 2V-10M-16 2V-10',T.legno[3],4.4)+vr(-60,-23,54,13,5,'viola',3,3.4)+vr(-62,-31,19,12,5.5,'bianco',2.6,2.6)})
  +su(lembo+altro,fronte,'crema',3,5,.6)+su(lembo,bocca,'#C4692A',3.4,1.4,.32)
  +vol(lembo,'corallo',{luce:[5,1],poi:tr(pieghe,T.corallo[1],2.4)})+vol(altro,'corallo',{luce:[5,1],poi:tr(specchio(pieghe,-34),T.corallo[1],2.4)})
  +vr(-88,-46,23,9,4.5,'oro',2.6,2.6)+vr(-3,-46,23,9,4.5,'oro',2.6,2.6)
  +p(quad(A,B,C,D),COR[1])+tagli.slice(1).map((b,i)=>{const a=tagli[i];return vol(i===5?tondo([M(A,B,a),B,C,M(D,C,a)],[0,5,6,0]):quad(M(A,B,a),M(A,B,b),M(D,C,b),M(D,C,a)),i%2?COR:TELA,{luce:[3.4,3]})}).join('')
  +vol(gala(0),COR,{luce:[2,3]})+vol(gala(1),TELA,{luce:[2,3]})
  +tr('M-117 -50L-34 -177L49 -49',T.corallo[1],14)+tr('M-118.4 -52L-35.6 -179L47 -51.4',T.corallo[0],9.4)
  +filo([-158,-148],[-36,-182],16,['corallo','calza','oro','viola','azzurro'])+filo([-32,-182],[157,-168],15,['azzurro','oro','viola','bianco','oro','azzurro','corallo','viola'])
  +bandierina(-34,-178,34,'oro')
  +cavalletto(-127,7)
  +cassa(70,3,60,47)+lanterna(91,-49)+cassa(122,8,43,33,'legno')+corda(55,8,.86,'viola')
  +ciuffo(-94,7,.6)+ciuffo(24,8,.7)+fiore(14,7,'#fff',3.8)+fiore(-152,8,'#FF9DC0',3.8)}};
Z.campoBase.fondo='prato';

/* ---- 2. la malga. Il sorriso: la capretta sul tetto della casera si mangia i gerani ---- */
const gerani=(X,y)=>{const Q=X.map((x,i)=>[x,y+[0,-2.5,1,-1.5,2][i%5]]),m=(P,a,b)=>P.map(v=>[v[0]+a,v[1]+b]),fiori=(k,t)=>{const P=[...m(Q,0,-6).filter((_,i)=>i%2===k),...m(Q,5.5,4.6).filter((_,i)=>i%2!==k)];return punti(P,T[t][1],12.4)+punti(m(P,-1,-1),T[t][0],9.4)};
  return punti(Q,T.verde[1],17.5)+punti(m(Q,-1.8,-1.8),T.verde[0],13)+fiori(0,'corallo')+fiori(1,'rosa')};
// il formaggio: una forma intera, e uno spicchio con i buchi
const forma=(x,y,w,h,t='sabbia')=>vr(x,y-h,w,h,h*.36,t,w*.12,h*.18)+ell([x+w*.47,y-h+2.4,w*.42,2.6],tinta(t)[2]);
const spicchio=(x,y)=>p(tondo([[x,y],[x,y-9.6],[x+27,y-9.6],[x+27,y]],1.8),T.oro[0])+p(tondo([[x,y-9],[x+20,y-17.6],[x+27,y-9]],1.8),T.oro[2])+punti([[x+6.4,y-3.6],[x+20,y-5]],T.oro[1],4.2)+punti([[x+13.4,y-6],[x+14,y-2]],T.oro[1],2.6);
const bidone=(x,y)=>g(`translate(${x} ${y})`,tr('M-11 -24C-17 -24 -17 -14 -11 -14M11 -24C17 -24 17 -14 11 -14',T.acciaio[1],3),vol(tondo([[-12,0],[-12,-24],[-7,-32],[7,-32],[12,-24],[12,0]],[3,5,3,3,5,3]),'acciaio',{luce:[5,0],lampo:[-6,-15,1.8,6]}),vr(-9,-38,18,7,3,'acciaio',4,2.4));
// la capretta: gli zoccoli a y=0, guarda a sinistra
const capretta=(x,y,s)=>g(`translate(${x} ${y}) scale(${s})`,[-7,17].map(a=>rt(a,-16,7,15,3,T.bianco[3])+rt(a-.4,-5,7.8,5,2,T.bruno[1])).join(''),
  p('M22 -30C30 -32 35 -40 31 -46C25 -44 20 -39 18 -32Z',T.bianco[1]),[-14,10].map(a=>vr(a,-18,8.4,17,3.5,'bianco',2.6,0)+rt(a-.4,-5.4,9.2,5.6,2,T.bruno[0])).join(''),
  vol('M-16 -25C-16 -37 -4 -39 6 -38C18 -38 27 -34 27 -24C27 -14 18 -11 6 -11C-6 -11 -16 -13 -16 -25Z','bianco',{luce:[4,5]}),p('M-6 -37C-14 -40 -24 -40 -28 -34L-24 -20C-18 -17 -10 -18 -6 -22Z','#fff'),
  p('M-35 -17C-36 -10 -33 -5 -28 -4C-28 -9 -26 -13 -26 -19Z',T.bianco[1]),p('M-29 -37C-30 -48 -20 -55 -10 -52C-16 -47 -21 -43 -21 -36Z',T.avorio[1]),p('M-29 -37C-29.6 -46 -21 -53 -13 -52C-19 -48 -23.6 -43 -24 -36.4Z',T.avorio[0]),
  vol('M-20 -38C-28 -41 -37 -36 -43 -27C-47 -21 -43 -14 -36 -15C-27 -16 -18 -21 -16 -29C-15 -34 -17 -37 -20 -38Z','bianco',{luce:[2.6,3.4],poi:p(el(-43,-19,8,6.5),T.rosino[0])}),p(el(-43.4,-21.6,1.3,1.7),T.vino[1]),
  g('translate(-18 -33) rotate(24)',p('M0 -3C8 -7 16 -4 18 1C12 5 4 5 0 3Z',T.bianco[1]),p('M3 -1.6C8 -4 13 -2.6 15 .6C10 2.6 6 2.4 3 1.6Z',T.rosino[0])),occhio(-31,-29,.38),
  tr('M-15 -37C-10 -31 -10 -23 -14 -16',T.corallo[0],4),vr(-19,-17,10,10,3.5,'oro',2.4,2.4),tr('M-46 -19L-54 -24',T.verde[1],2.8),fiore(-56,-25,'#FF7F68',6));
Z.malga=()=>{const alto=tondo([[-120,-72],[-120,-130],[-36,-187],[48,-130],[48,-72]],2),tetto=tondo([[-154,-122],[-36,-202],[82,-122],[75,-106],[-36,-182],[-147,-106]],[5,9,5,5,4,5]),
  fregio=tondo([[-139,-109],[-36,-180],[67,-109],[62,-100],[-36,-168],[-134,-100]],3),falda=tondo([[44,-92],[130,-92],[150,-50],[38,-50]],[2,7,6,2]),MASSO=['#C3B9D8','#8F85B2','#EBE6F6'],
  S=(t,m)=>{const q=M(t<0?[-154,-122]:[82,-122],[-36,-202],Math.abs(t));return sasso(q[0],q[1]+3,m,m*.6,t<0?-34:34,MASSO)},
  scandole=lista(9,.08,.94,t=>{const a=M([-154,-122],[-36,-202],t),b=M([82,-122],[-36,-202],t);return`M${f(a[0]+2)} ${f(a[1]+4)}l4.6 7M${f(b[0]-2)} ${f(b[1]+4)}l-4.6 7`}),
  persiana=x=>vr(x,-142,17,40,3,'menta',2.6,2.4)+p(cuore(x+8,-126,4.4),T.menta[3]);
  return{box:[-156,-261,308,271],d:terra(0,3,150,9)
  // la casera di pietra, con il formaggio al fresco
  +vr(40,-56,98,56,3,SASSO,6,0)+pietre([[126,-13,12,11],[130,-27,8,12]],'#BEB4D8')+rt(48,-51,90,8,2,SASSO[3],.42)
  +vr(56,-49,74,51,6,'legno')+rt(62,-43,62,45,4,T.notte[0])+rt(62,-43,62,8,3,T.notte[1])
  +vr(62,-23,62,5,2,ASSE,0,2)+forma(65,-23,28,13)+forma(96,-23,25,13,'corallo')+forma(65,1,28,15)+spicchio(96,1)
  +vol(falda,TETTO,{luce:[4,5],poi:tr(tegole(36,-79,8,14,8)+tegole(33,-65,8,14,8),TETTO[3],2.2,.6)})+sasso(74,-62,25,14,2,MASSO)+sasso(125,-66,22,13,-3,MASSO)
  // il piano di pietra
  +vr(-116,-80,160,80,4,SASSO,6,0)+pietre([[-116,-15,20,13],[-116,-45,20,13],[24,-30,20,13],[24,-60,20,13],[-50,-20,14,10]],'#BEB4D8')+pietre([[-116,-30,13,13],[31,-45,13,13],[-49,-46,11,9],[-38,-10,16,9]],'#ECE8F6')
  +rt(-116,-72,160,15,2,SASSO[3],.42)+p(arco(-94,-61,42,61),SASSO[3],.5)+porta(-98,-64,42,64,'menta',{telaio:'avorio'})+vr(-104,-5,54,8,3.6,SASSO,4,3)+finestrella(-34,-56,42,33,SASSO[3],1)
  // il piano di legno
  +vol(alto,'legno',{luce:[5,0],poi:tr(R(8,i=>`M-122 ${-88-i*12}H50`),T.legno[1],2.2)+p('M-120 -110L-36 -168L48 -110V-97L-36 -155L-120 -97Z',T.legno[3],.5)})
  +p(cuore(-36,-157,7.6),T.legno[3])+p(cuore(-36.5,-157.6,5.6),'#FFE27A')+persiana(-80)+persiana(-9)+finestrella(-62,-144,52,48,T.legno[3])
  +vr(4,-216,22,60,3,SASSO,6,0)+pietre([[8,-196,9,7],[11,-184,9,7]],'#BEB4D8')+vr(-1,-223,32,10,4,'crema')+sbuffi(17,-231,.56)
  +vol(fregio,'avorio',{luce:[2,3]})+vol(tetto,TETTO,{luce:[2,6],poi:tr(scandole,TETTO[3],2.2,.6)})+S(-.16,27)+S(-.5,22)+S(.36,24)+S(.8,20)
  // il balcone con i gerani
  +rt(-134,-106,198,30,2,'#7C4024')+tr(R(14,i=>`M${f(-128+i*14.2)} -101V-82`),ASSE[1],10)+tr(R(14,i=>`M${f(-129.4+i*14.2)} -101V-82`),ASSE[0],7)+vr(-140,-81,210,11,4,ASSE,3,4)+vr(-140,-111,210,9,4,ASSE,3,3.4)+gerani([-131,-120,-109,-98,-87,2,13,24,35,46],-107)
  +capretta(113,-91,.95)+siepe(-133,4,14)+bidone(32,7)+ciuffo(144,5,.7)}};
Z.malga.fondo='prato';

/* ---- 3. il ponticello. Il sorriso: la paperella che ci passa sotto ---- */
Z.ponticello=()=>{const Y=x=>-6-42*(1-(x/126)**2),gr=x=>Math.atan(84*x/15876)*180/Math.PI,curvo=(x,dy)=>{const y=Y(x)+dy;return`M${-x} ${f(y)}Q0 ${f(2*(Y(0)+dy)-y)} ${x} ${f(y)}`},
  pozza=(k=0)=>`M-60 ${-12+k}C-30 ${-17+k} 30 ${-17+k} 60 ${-12+k}C84 ${-8+k} 106 ${2+k} 97 ${9+k}C88 ${16+k} 40 ${16+k} 0 ${16+k}C-40 ${16+k} -88 ${16+k} -97 ${9+k}C-106 ${2+k} -84 ${-8+k} -60 ${-12+k}Z`,L=x=>14.5/Math.cos(gr(x)*Math.PI/180)-1.6;
  return{box:[-132,-89,264,107],d:terra(0,6,128,8)
  +p(pozza(),TERRA[1])+dentro(pozza(),p(pozza(5),T.mare[0])+p(el(4,-7,88,9),T.mare[1])+tr('M-74 7q7 -4 14 0t14 0M34 12q7 -4 14 0t14 0M-28 13q6 -3 12 0',T.mare[2],2.6))
  +[-66,66].map(x=>vr(x-6,-26,12,33,4,'legno',4,0)+rt(x-6,-21,12,9,2,T.legno[3],.42)+tr(`M${x-9} 8q9 4 18 0`,T.mare[2],2.6)).join('')
  // il corrimano di là, le assi, la trave
  +[-110,-55,0,55,110].map(x=>vol(rr(x-4.8,Y(x)-39,9.6,42,4),'legno',{luce:[3.4,2]})).join('')
  +tr(curvo(112,-17),T.legno[1],6)+tr(curvo(112,-18),T.legno[0],3.4)+tr(curvo(115,-35),T.legno[1],9.6)+tr(curvo(115,-36.4),T.legno[0],6)
  +tr(curvo(121,11),T.legno[1],15)+tr(curvo(121,8.6),T.legno[0],9)
  +p(lista(17,-117,117,x=>girata(x,Y(x),L(x),10.4,gr(x),3)),ASSE[1])+p(lista(17,-117,117,x=>girata(x-.9,Y(x)-1.7,L(x)-2.4,6.4,gr(x),2.6)),ASSE[0])
  // la paperella
  +g('translate(6 11)',vol('M9 -11C15 -13 19 -18 18 -23C12 -22 7 -18 5 -13Z','sabbia',{luce:[2,1]}),vol(el(1,-8,16,9.4),'sabbia',{luce:[3,3.4]}),p('M-3 -12C3 -15 12 -13 13 -8C8 -3 -1 -4 -3 -12Z',T.sabbia[1]),p(tondo([[-15,-23],[-25,-20.5],[-15,-15.5]],3),T.corallo[0]),vol(el(-10,-21,8.6,8.4),'sabbia',{luce:[2.2,2.2]}),occhio(-12,-22.6,.32),tr('M-20 0q5 -3 10 0t10 0t10 0t8 0',T.mare[2],2.8))
  +sasso(-92,15,36,23)+sasso(90,17,29,18)+tr('M-74 12q6 4 13 1M64 13q6 3 12 1',T.mare[2],2.6)+ciuffo(-122,7,.8)+ciuffo(120,8,.7)+fiore(-128,7,'#fff',3.6)}};
Z.ponticello.fondo='prato';

/* ---- 4. la marmotta. Il sorriso: fischia con la zampa accanto alla bocca, come un pastore ---- */
Z.marmotta=()=>{const P=['#C08B59','#91623A','#E3BA8E','#5F3B1E'],B=['#F9E3BC','#E0B882','#FFF6E4','#A87536'],
  corpo='M-6 -58C10 -58 16 -46 19 -32C23 -14 18 -2 -6 -2C-30 -2 -35 -14 -31 -32C-28 -46 -22 -58 -6 -58Z',testa='M-6 -93C8 -93 15 -87 17 -77C24 -67 18 -52 -6 -52C-30 -52 -36 -67 -29 -77C-27 -87 -20 -93 -6 -93Z',
  orecchio=x=>vol(el(x,-86,5.8),P,{luce:[1.6,1.6]})+ell([x,-85.4,2.8],P[3]);
  return{box:[-43,-94,82,99],d:terra(-1,1,38,5)+g('scale(.97)',''
  // la tana: un dosso d'erba con il buco
  +vol('M-1 3C-1 -17 9 -30 22 -30C35 -30 41 -14 39 3Z','verde',{luce:[4,4]})+p('M8 3C8 -12 14 -23 23 -23C32 -23 36 -11 35 3Z',TERRA[0])+p('M12 3C12 -9 16.5 -18.5 23 -18.5C29.5 -18.5 32 -8 31.5 3Z',T.bruno[1])+punti([[9,4],[36,3.6]],TERRA[1],5)
  +vol('M-22 -8C-35 -3 -43 -11 -41 -22C-40 -29 -33 -31 -29 -25C-27 -20 -25 -14 -22 -8Z',[P[1],P[3],P[0]],{luce:[3,2]})
  +vol(corpo,P,{luce:[4.6,3],poi:vol(el(-8,-23,15.5,20),B,{luce:[3,2]})})
  +vol(el(-17,-3,10.5,5.4)+el(6,-3,10.5,5.4),[P[1],P[3],P[0]],{luce:[2,2.4]})
  +ramo('M-25 -45C-38 -40 -38 -30 -27 -27',P,10)
  +orecchio(-26)+orecchio(14)+su(testa,corpo,P,1,5,.5)
  +vol(testa,P,{luce:[4,4],poi:p('M-21 -88C-13 -97 1 -97 9 -88C6 -80 0 -78 -2 -70H-10C-12 -78 -18 -80 -21 -88Z',P[1],.8)+vol(el(-6,-61,17,11),B,{luce:[2,2.4]})})
  +ell([-26,-66,3.6,2.6],'#F0A07E')+ell([14,-68,3.4,2.6],'#F0A07E')
  +occhio(-17,-76,.48)+occhio(5,-76,.48)+vol(el(-6,-69,5,3.6),'bruno',{luce:[1.2,1.2]})
  +p(el(-6,-58.4,5.4,5.6),'#5A2230')+ell([-6,-55,3.2,1.8],T.rosa[1])+rt(-9.5,-65,3.3,5.6,1.1,'#fff')+rt(-5.8,-65,3.3,5.6,1.1,'#fff')
  +ramo('M15 -38C31 -39 31 -52 19 -58',P,9.6)+ell([13.4,-59.4,5.8,7.6,14],P[1])+ell([12.2,-60.4,4.9,6.7,14],P[0])+tr('M8.6 -63.4l4.4 -.8M8.2 -59.6l4.4 -.2',P[3],1.8)
  +tr('M-35 -66Q-38.4 -60 -35 -54M-39.6 -70Q-44.6 -60 -39.6 -50','#fff',3.2))}};
Z.marmotta.fondo='prato';

/* ---- 5. il covone. Il sorriso: una gallina ci ha fatto il nido, e guarda chi cade ---- */
// la gallina guarda a sinistra: e' specchiata, quindi la luce nei suoi vol va al contrario
const gallina=(x,y,s)=>g(`translate(${x} ${y}) scale(${-s} ${s})`,vol('M-12 -18C-23 -24 -29 -34 -25 -43C-21 -42 -17 -39 -16 -35C-14 -41 -9 -43 -6 -42C-5 -34 -4 -28 -3 -22Z','bianco',{luce:[-3,2]}),punti([[12,-48.4],[18.8,-49.4]],T.corallo[1],9.6),punti([[12.6,-49],[19.4,-50]],T.corallo[0],7),
  p(tondo([[22,-42],[34,-36.6],[22,-32]],2.6),T.oro[1]),p(el(24.4,-29,3.4,5),T.corallo[0]),vol(el(0,-14,20,15)+'M2 -20C3 -36 6 -47 16 -47C26 -47 28 -38 25 -31C23 -25 21 -18 17 -11Z','bianco',{luce:[-4,4]}),
  p('M-13 -19C-5 -24 6 -21 8 -12C2 -5 -11 -7 -13 -19Z',T.bianco[1]),occhio(17.6,-39.4,.38));
// pagliuzze che scendono lungo un mucchio tondo [centro, mezza larghezza, cima, base]; una su tre prende il sole
const pagliuzze=([cx,w,yt,yb],righe,n,K,l=1)=>{const X=y=>w*Math.max(0,1-Math.max(0,(yb-y)/(yb-yt))**2.5)**.45,s=['',''];let c=0;righe.forEach((y,r)=>{for(let i=0;i<n;i++){const k=-.93+1.86*(i+(r%2?.5:.06)+((i*7+r*5)%4)*.15)/n,v=y+(((i*5+r*3)%4)*4-5)*l,L=Math.min((8+((i*3+r*7)%5)*2.7)*l,yb-12-v);if(L<4)continue;const a=[cx+k*X(y),v],b=[cx+k*X(a[1]+L),a[1]+L],m=[cx+k*X(a[1]+L/2),a[1]+L/2];s[c++%3?0:1]+=`M${pt(a)}Q${pt([2*m[0]-(a[0]+b[0])/2,2*m[1]-(a[1]+b[1])/2])} ${pt(b)}`}});return tr(s[0],K[3],2.4,.55)+tr(s[1],K[2],2.8)};
Z.covone=()=>{const K=['#FFD664','#EDAA3C','#FFF1B2','#BC7B20'],K2=['#FCCB54','#E0A036','#FFECA4','#B5741C'],P=[[-108,4],[-117,-27],[-107,-60],[-87,-86],[-50,-99],[0,-104],[50,-99],[87,-86],[107,-60],[117,-27],[108,4]],D=curva(P)+'Z',D2=curva(P.map(([x,y],i)=>[x-11,i%10?y-5:y]))+'Z',
  sx='M-120 5C-124 -14 -113 -36 -91 -43C-71 -49 -50 -43 -38 -29C-29 -18 -25 -5 -24 5Z',dx='M12 5C14 -14 27 -31 50 -36C76 -42 103 -36 113 -19C118 -11 121 -3 120 5Z',centro='M-54 7C-53 -8 -37 -21 -12 -22C12 -23 31 -11 37 7Z',nido='M33 -6C32 -17 40 -25 49 -22C56 -28 67 -27 72 -23C79 -28 90 -27 95 -22C103 -24 111 -17 110 -6C97 3 47 3 33 -6Z',
  ciuffi=(Q,k)=>Q.map(([x,y,a,q])=>g(`translate(${x} ${y}) rotate(${a})`,ciuffo(0,3,q,k))).join('');
  return{box:[-126,-117,252,128],d:terra(0,3,119,7)
  +ciuffi([[-113,-38,-72,.7],[-105,-61,-56,.6],[-84,-87,-40,.74],[-47,-99,-16,.6],[24,-103,8,.68],[62,-96,24,.6],[90,-83,42,.76],[107,-58,60,.62],[114,-32,76,.68]],K)
  +p(D,K[0])+dentro(D,p('M-117 6V-46C-60 -24 60 -24 117 -46V6Z',K[1])+`<path fill-rule="evenodd" d="${D}${D2}" fill="${K[1]}"/>`+pagliuzze([0,117,-105,14],[-95,-82,-68,-53],9,K)+tr('M-66 -60l13 7M-4 -74l-13 8M34 -86l14 5M20 -52l14 -5',K[1],2.8))
  +ciuffi([[-106,-36,-46,.6],[-74,-44,-6,.62],[-42,-32,40,.6],[22,-23,-44,.56],[106,-27,46,.6]],K2)
  +vol(sx,K2,{luce:[7,4],poi:pagliuzze([-72,47,-47,12],[-39,-26,-12],4,K2,.9)})+vol(dx,K2,{luce:[7,4],poi:pagliuzze([67,52,-40,12],[-7],6,K2,.8)})
  +ell([72,-24,33,11],'#A9691A')+tr('M40 -20L31 -31M103 -20L113 -30M52 -22L46 -35',K[1],3)+gallina(71,-15,1.06)+vol(el(103,-26,6.4,8),'crema',{luce:[2,2]})
  +vol(nido,K,{luce:[3,3.4],poi:tr('M42 -7L51 -17M62 -5L57 -18M70 -6L79 -17M90 -5L85 -18M96 -8L104 -16',K[3],2.4,.55)})
  +ciuffi([[-32,-17,-22,.56],[10,-18,18,.56]],K)+vol(centro,K,{luce:[6,4],poi:pagliuzze([-8,44,-23,14],[-17,-5],5,K,.8)})
  +tr('M-122 6l15 -4M-104 8l14 -1M44 7l13 -1M106 7l15 -4',K[1],3)+fiore(-93,-17,'#FF7F68',5.4)+fiore(-79,-8,'#7DBBFB',4.8)}};
Z.covone.fondo='prato';

/* ---- 6. la tenda di un campo. Il sorriso (quando è accesa): la moka sul fuoco ---- */
const falo=(x,y,on)=>g(`translate(${x} ${y})`,sasso(-15,-3,14,10)+sasso(0,-5,14,9)+sasso(15,-3,14,10),
  on?vol('M0 -3C-14 -3 -18 -15 -13 -25C-11 -20 -9 -19 -7 -19C-9 -29 -3 -39 3 -45C3 -35 9 -33 12 -26C14 -28 14 -30 14 -32C20 -22 18 -3 0 -3Z','corallo',{luce:[2.6,2]})+p('M0 -3C-10 -3 -12 -12 -8 -19C-6 -16 -5 -15 -3 -15C-4 -22 0 -28 4 -32C4 -24 10 -21 10 -13C10 -6 6 -3 0 -3Z',T.oro[0])+p('M0 -3C-6 -3 -7 -9 -3 -14C-2 -11 0 -12 1 -18C6 -13 7 -3 0 -3Z',T.oro[2]):'',
  g('rotate(12)',vol(rr(-19,-9,38,9,4.4),'legno',{luce:[3,2.6]}),p(el(-16.5,-4.6,2.6,3.2),ASSE[0])),g('rotate(-12)',vol(rr(-19,-9,38,9,4.4),'legno',{luce:[3,2.6]}),p(el(16.5,-4.6,2.6,3.2),ASSE[0])),sasso(-18,6,16,11)+sasso(-1,8,16,10)+sasso(16,6,15,11));
const moka=(x,y,s=1)=>g(`translate(${x} ${y}) scale(${s})`,tr('M7 -26C18 -28 18 -16 12 -12',T.bruno[0],3.8),vol(tondo([[-9,0],[-10.5,-11],[10.5,-11],[9,0]],2.6),'acciaio',{luce:[4,2]}),vol(tondo([[-7.6,-13],[-15,-28],[8.6,-28],[7.6,-13]],[2.4,2,2.4,2.4]),'acciaio',{luce:[3.6,2]}),vol(rr(-9,-15,18,5,2.4),'acciaio',{luce:[3,1.4]}),vol(tondo([[-11,-27],[0,-33.5],[9.6,-27]],2.4),'acciaio',{luce:[3,1.6]}),p(el(-.4,-34,2.8),T.bruno[0]));
Z.tendaPrato=(accesa)=>{const A=[-45,-108],B=[22,-100],C=[55,-7],D=[4,0],LATO=['#4FCB9E','#2F9F7B','#8BE6C4','#1C7256'],ORO=['#F9C138','#D98F1C','#FFE48E','#A86E0E'],fronte=tondo([[-95,0],[-45,-108],[5,0]],[5,8,5]),bocca='M-71 2C-66 -34 -57 -66 -45 -86C-33 -66 -24 -34 -19 2Z',tagli=[0,.36,.68,1];
  return{box:accesa?[-101,-150,204,163]:[-101,-124,204,137],d:terra(0,3,98,8)
  +tr('M24 -98L84 -2',T.avorio[1],2.4)
  +p(quad(A,B,C,D),LATO[1])+tagli.slice(1).map((b,i)=>{const a=tagli[i];return vol(i===2?tondo([M(A,B,a),B,C,M(D,C,a)],[0,5,5,0]):quad(M(A,B,a),M(A,B,b),M(D,C,b),M(D,C,a)),i%2?ORO:LATO,{luce:[3.4,3]})}).join('')
  +vol(fronte,'menta',{luce:[5,0]})
  +(accesa?p(tondo([[-67,1],[-23,1],[-10,10],[-82,10]],4),'#FFEFA0',.9)+vol(bocca,['#FFD558','#EC9636','#FFF1B0','#B86A1E'],{luce:[-46,-30,19,46],poi:p('M-74 -8H-16V4H-74Z','#D5803A')+vol(rr(-62,-16,38,13,6.4),'corallo',{luce:[3,3]})+vol(rr(-66,-21,17,11,5),'bianco',{luce:[2.6,2.6]})})
    +ramo('M-46 -88C-58 -66 -68 -34 -72 -1','crema',10.5)+ramo('M-44 -88C-32 -66 -22 -34 -18 -1','crema',10.5)+vol(rr(-74,-45,16,7.4,3.6)+rr(-32,-45,16,7.4,3.6),'oro',{luce:[2,2]})
   :su('M-45 -108L-45 2L-60 2Z',fronte,'menta',6,0,.28)+tr('M-45 -92V1',T.menta[3],2.8)+tr('M-50 -64H-40M-52 -42H-38M-54 -20H-36',T.oro[1],6)+tr('M-50.6 -64.8H-41M-52.6 -42.8H-39M-54.6 -20.8H-37',T.oro[0],3.6))
  +tr('M-97 -1L-45 -112L7 -1',T.oro[1],11)+tr('M-98 -2.6L-46.2 -113.4L5.6 -2.6',T.oro[0],7.2)
  +(accesa?bandierina(-45,-112,34,'corallo'):vol(rr(-47,-120,4,10,2),'avorio',{luce:[1.6,0]})+vol(el(-45,-120,3.4),'oro',{luce:[1,1]}))
  +falo(76,3,accesa)+(accesa?moka(37,10,1.02)+sbuffi(21,-26,.26):'')
  +ciuffo(-92,6,.6)+ciuffo(18,7,.55)+fiore(-4,8,'#fff',3.6)}};
Z.tendaPrato.fondo='prato';Z.tendaPrato.prova=[[false],[true]];

/* ---- 7. gli abeti: balze tonde, ognuna due soli tracciati (ombra e luce). Una balza = [punta x, punta y, orlo da, orlo a, orlo y, onde] ---- */
const coda=(P,y)=>{let a=0,b=1;for(let i=0;i<24;i++){const t=(a+b)/2,u=1-t;u*u*u*P[0][1]+3*u*u*t*P[1][1]+3*u*t*t*P[2][1]+t*t*t*P[3][1]<y?a=t:b=t}const q=(x,y)=>M(x,y,a),A=q(P[0],P[1]),B=q(P[1],P[2]),C=q(P[2],P[3]),D=q(A,B),E=q(B,C);return[q(D,E),E,C,P[3]]};
const chioma=(L,[luce,scuro],dx=7,dy=5,q=7)=>L.map(([cx,ya,xl,xr,yb,n],i)=>{const h=yb-ya,l=(xr-xl)/n,onda=w=>`a${f(w/2)} ${f(l*.42)} 0 0 1 ${f(-w)} 0`,lato=e=>[[cx+(e<cx?-q:q),ya+q*.7],[cx+(e-cx)*.46,ya+h*.32],[e+(cx-e)*.1,ya+h*.68],[e,yb]],S=lato(xl),D=lato(xr),C=P=>`C${P.map(pt).join(' ')}`,m=(P,x,y)=>P.map(v=>[v[0]+x,v[1]+y]);
  let b=`M${pt(S[0])}Q${f(cx)} ${f(ya-q*.4)} ${pt(D[0])}${C(D.slice(1))}${onda(l).repeat(n)}${C([S[2],S[1],S[0]])}Z`,c,U=L[i+1];
  const orlo=onda(l).repeat(n-1)+onda(l-dx-2);
  if(!U)c=`M${pt(m(S,1.4,1.6)[0])}Q${f(cx-1)} ${f(ya+1)} ${f(cx+q-3)} ${f(ya+q)}${C(m(D,-dx,-dy).slice(1))}${orlo}${C(m([S[2],S[1],S[0]],1.4,1.6))}Z`;
  else{const giu=(U[3]-U[2])/U[5]*.42,s=coda(S,U[4]+giu*.5+4),d=coda(D,U[4]+giu+10);c=`M${pt(m(s,1.4,0)[0])}Q${f(cx)} ${f(U[4]+giu+13)} ${pt(m(d,-dx,-dy)[0])}${C(m(d,-dx,-dy).slice(1))}${orlo}${C(m([s[2],s[1],s[0]],1.4,0))}Z`}
  return p(b,scuro)+p(c,luce)}).join('');
Z.abete1=()=>({box:[-42,-154,86,162],d:terra(2,2,32,5)+p(tondo([[-8,0],[-6,-24],[7,-24],[9,0]],2),T.legno[1])+p(tondo([[-8,0],[-6,-24],[2,-24],[3,0]],2),T.legno[0])
  +chioma([[0,-92,-36,38,-20,4],[0,-124,-29,31,-62,3],[3,-152,-20,23,-102,2]],['#57C07A','#33966A'],6,4.4,6)+tr('M-19 -44L-23 -34M-13 -85L-17 -75M-5 -126L-9 -115',"#9BE6A8",5)});
Z.abete2=()=>({box:[-84,-204,168,212],d:terra(3,2,62,7)+p(tondo([[-14,0],[-11,-22],[12,-22],[15,0]],3),T.legno[1])+p(tondo([[-14,0],[-11,-22],[3,-22],[4,0]],3),T.legno[0])
  +chioma([[0,-97,-78,80,-22,5],[0,-138,-66,67,-62,4],[0,-174,-52,53,-104,4],[-2,-202,-36,36,-148,3]],['#3FAF7D','#28866A'],9,6)+tr('M-52 -45L-58 -35M-43 -86L-49 -75M-32 -127L-38 -116M-14 -172L-19 -161','#7FD9A8',6)});
Z.abete3=()=>({box:[-76,-272,154,280],d:terra(3,2,54,7)
  +chioma([[0,-118,-70,72,-26,5],[0,-170,-59,61,-82,4],[0,-216,-46,48,-138,3],[2,-251,-31,35,-190,3]],['#35A07C','#227868'],8,6)+tr('M-45 -50L-51 -40M-38 -104L-44 -93M-28 -155L-33 -145M-11 -218L-16 -207','#74CFA8',6)
  +p('M-11 -17Q1 -12 13 -17L15 -2Q15 0 12 0H-10Q-13 0 -13 -2Z'+el(-33,-62,7,11)+el(22,-116,7,11)+'M-9 -263.6L-17.6 -260L-9 -256.6Z',T.legno[0])
  +g('translate(3 -247)',p('M0 1C-10 1 -14 -6 -13 -12.5C-12 -20 -5 -22 0 -21C5 -20 7 -16 9 -13L21 -17C20 -8 11 1 0 1Z',T.corallo[0]),p('M-13 -10C-12 -3 -6 1 0 1C4 0 3 -5 -1 -8C-5 -11 -12 -14 -13 -10Z','#FFF1D6'))
  +tr('M-4 -261.6h.01M-3 -10V-3M6 -10V-2M-38 -64q5 4 10 0M-37 -58q4 3 8 0M-37 -69.4q4 3 8 0M17 -118q5 4 10 0M18 -112q4 3 8 0M18 -123.4q4 3 8 0',T.legno[3],2.8)});
Z.abete1.fondo=Z.abete2.fondo=Z.abete3.fondo='prato';

/* ---- 8. la staccionata: si ripete di fila ogni 200. staccionata(true) ha una chiocciola in viaggio sulla traversa ---- */
const chiocciola=(x,y)=>g(`translate(${x} ${y})`,tr('M-17 -10L-21 -17M-13 -11L-12 -18',T.iuta[1],2.2),p(el(-21.4,-18,2.2)+el(-12,-19,2.2),T.bruno[1]),vol('M-18 0C-22 -2 -22 -8 -20 -11C-17 -15 -12 -13 -11 -8C-10 -5 -7 -4 -3 -4H12C16 -4 18 -1 19 0Z','iuta',{luce:[1,1.8]}),vol(el(3,-12,11),'viola',{luce:[3,3],lampo:[-1,-18,3,1.6,-28]}),tr('M3 -11C5 -13 8 -11 7 -8C5 -4 -3 -5 -4 -11C-4 -18 5 -20 10 -15',T.viola[3],2.2));
Z.staccionata=(lumaca=false)=>{const trave=y=>`M-100.4 ${y}C-70 ${y-1.6} -40 ${y+2} 0 ${y+.6}S70 ${y-1.4} 100.4 ${y}V${y+10.6}C70 ${y+9.4} 40 ${y+12.4} 0 ${y+11}S-70 ${y+9.4} -100.4 ${y+10.6}Z`,su1=trave(-46),giu=trave(-24),
  pali=[[-75,54,-2],[-25,50,1.4],[25,55,-1],[75,51,2]],palo=h=>tondo([[-7.4,1],[-7.4,-h+7],[0,-h-1],[7.4,-h+7],[7.4,1]],[2,5,5,5,2]);
  return{box:[-100,lumaca?-71:-57,200,lumaca?76:62],d:`<path class="terra" d="${pali.map(([x])=>el(x+2,1,13,3.4)).join('')}" fill="#000" opacity=".18"/>`
  +[su1,giu].map(d=>vol(d,ASSE,{luce:[0,3.4]})).join('')+tr('M-62 -39H-46M8 -42H18M44 -38H58M-94 -18H-84M-12 -17H8M50 -19H62',ASSE[3],2,.6)
  +pali.map(([x,h,a])=>su(girata(x,-h/2,15,h,a,3),su1+giu,ASSE,3.4,1,.5)+g(`translate(${x} 0) rotate(${a})`,vol(palo(h),'legno',{luce:[4,2.4]}),p(el(-.6,-40.5,2)+el(-.6,-18.5,2),T.legno[3]))).join('')
  +ciuffo(-84,3,.55)+ciuffo(34,3,.6)+fiore(-66,1,'#fff',3.6)+fiore(66,1,'#FFCF3F',3.4)+(lumaca?chiocciola(2,-46):'')}};
Z.staccionata.fondo='prato';Z.staccionata.prova=[[false],[true]];

/* numeri corti: a questa scala un decimale basta */
const corti=s=>s.replace(/ d="([^"]+)"/g,(_,d)=>` d="${d.replace(/-?\d*\.\d+/g,x=>+(+x).toFixed(1)||x)}"`);
for(const n of Object.keys(Z)){const fn=Z[n],{fondo,prova}=fn;Z[n]=(...a)=>{const r=fn(...a);return{...r,d:corti(r.d)}};Z[n].fondo=fondo;if(prova)Z[n].prova=prova}
