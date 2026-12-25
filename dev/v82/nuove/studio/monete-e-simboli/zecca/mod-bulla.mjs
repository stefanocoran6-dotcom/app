// La bulla (Susa e Uruk, circa 3300 a.C.): una palla d'argilla vuota con dentro i gettoni del conto, uno per ogni cosa; fuori, prima di chiuderla, si schiacciavano gli stessi gettoni per ricordare quanti erano. È un conto che si controlla: dentro e fuori devono tornare.
// Qui è rotta apposta per far vedere i gettoni. I colori dei gettoni sono nostri: quelli veri sono d'argilla.
import {FORME,MATERIE,SMALTI,ril,solco,vol,p,tr,el,ell,rr,tondo,curva,dentro,g,R,f} from './zecca.mjs';
MATERIE.argilla={orlo:['#E7A878','#B87249','#FFD3AF','#834727'],campo:['#C9855A','#96552F','#D99A70'],ril:['#F3BC8F','#BC764C','#FFE0C4','#7F4424'],taglio:['#A5623B','#7A4325']};
SMALTI.dentro=['#5B3550','#3A1F35','#6E4562'];
const ROTTO=[[-58,-30],[-44,-52],[-24,-48],[-8,-60],[14,-54],[30,-58],[50,-42],[56,-20],[66,-4],[56,14],[60,30],[42,44],[24,42],[10,54],[-12,48],[-30,52],[-46,38],[-50,18],[-62,4]];
const guscio=()=>{const n=ROTTO.length;return el(0,0,101)+`M${ROTTO[n-1].join(' ')}`+R(n-1,i=>`L${ROTTO[n-2-i].join(' ')}`)+'Z'};
const cono=(x,y,s,a,t)=>g(`translate(${x} ${y}) rotate(${a}) scale(${s})`,p('M-17 17L-1 -22Q3 -26 6 -21L22 18Q10 28 -4 26Q-14 24 -17 17Z','#2A1527',.5)+vol('M-19 14L-3 -25Q0 -30 3 -25L19 14Q8 24 -6 22Q-16 20 -19 14Z',t,{luce:[6,2.600],lampo:[-6,-4,2.800,8,20]}));
const palla=(x,y,r,t)=>p(el(x+3,y+3.500,r),'#2A1527',.5)+vol(el(x,y,r),t,{luce:[r*.24,r*.24],lampo:[x-r*.36,y-r*.44,r*.28,r*.16,-28]});
const disco=(x,y,r,t,k)=>p(el(x+3,y+3.500,r),'#2A1527',.5)+vol(el(x,y,r),t,{luce:[2.600,3]})+tr(`M${x-r*.62} ${y-.6}H${f(x+r*.62)}M${x-.6} ${f(y-r*.62)}V${f(y+r*.62)}`,k,3.400);
const cil=(x,y,a,t)=>g(`translate(${x} ${y}) rotate(${a})`,p(rr(-19,-7,44,20,10),'#2A1527',.5)+vol(rr(-22,-11,44,20,10),t,{luce:[2.600,5]}));
const figura=m=>
  // dentro: i gettoni, con i colori dell'app
  disco(-14,-3,16,['#C3ACFF','#8460DC','#EEE7FF'],'#5B3BB4')+palla(20,-6,18,['#63B4F8','#2F7FD0','#BFE2FF'])+cono(44,8,.86,14,['#5AD3A8','#2E9B78','#A9F5D8'])+
  cono(-37,15,1.120,-10,['#FF7F68','#CF4A39','#FFC0B2'])+cil(33,34,-16,['#FF9DA6','#DE6A7C','#FFD5D6'])+disco(-4,27,19,['#FFCF3F','#DF971C','#FFF3B8'],'#A86E0E')+palla(-28,42,11,['#A9F5D8','#5AD3A8','#fff'])+
  // il guscio rotto: lo spessore del bordo, poi l'argilla
  `<path d="${guscio()}" transform="translate(4.500 5)" fill="#2A1527" opacity=".55" clip-path="none"/>`+`<path d="${guscio()}" transform="translate(2.400 2.800)" fill="${m.ril[3]}"/>`+vol(guscio(),m.orlo,{luce:[3.400,3.600]})+
  // le crepe
  solco(m,'M60 26L74 33L79 46M-46 38L-60 50M10 54L14 68',2.400)+
  // fuori: le impronte degli stessi sette gettoni, uno per uno (due coni, due palline, due dischi con la croce, un bastoncino)
  ['cono','palla','disco','cil','disco','palla','cono'].map((k,i)=>{const a=(-63+i*21)*Math.PI/180,x=f(78*Math.sin(a)),y=f(-78*Math.cos(a)),buco=(d,d2)=>p(d,m.ril[1])+p(d2,m.taglio[0]);
    return g(`translate(${x} ${y}) rotate(${f(a*180/Math.PI)})`,k==='cono'?buco('M-8.500 8L0 -11L8.500 8Q0 13 -8.500 8Z','M-6 8.500L1 -6L8.500 8Q1 13 -6 8.500Z'):k==='cil'?buco(rr(-11,-5.500,22,11,5.500),rr(-9.500,-4,20.500,9.500,4.700)):buco(el(0,0,9),el(1.200,1.400,7.500))+(k==='disco'?tr('M-5 1.200H7M1.200 -4.800V7.400',m.ril[0],2.300):''))}).join('')+
  // il sigillo del padrone, rotolato in basso: una fila di caprette
  R(3,i=>{const a=(207-i*27)*Math.PI/180,x=77*Math.sin(a),y=-77*Math.cos(a),C='M-13 -5C-6 -9 4 -9 10 -6L14 -13C16 -17 22 -15 22 -11L18 -8C17 -3 14 1 12 2V11H8V4H-7V11H-11V0C-14 -1 -15 -3 -13 -5Z';return g(`translate(${f(x)} ${f(y)}) rotate(${f(a*180/Math.PI-180)}) scale(.92)`,p(C,m.ril[1])+tr('M16 -15C13 -24 4 -24 2 -17',m.ril[1],3.400)+g('translate(1.200 1.400)',p(C,m.taglio[0]))+tr('M17 -14C14 -22.500 6 -22.500 4 -16.500',m.taglio[0],1.800))});
export default {id:'bulla',nome:'La palla dei conti',forma:FORME.aMano(6.2,.026),materia:'argilla',smalto:'dentro',orlo:9,taglio:'liscio',spesso:[17,13],figura};
