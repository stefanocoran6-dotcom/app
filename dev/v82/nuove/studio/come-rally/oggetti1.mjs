// Soldi e carte: monete, banconote, casseforti, fogli, buste, libri, premi
import {T,R,rr,el,tondo,ell,p,tr,g,dentro,vol,su,terra,moneta,taglio,svg} from '../../sito/mano.js';
import {scritta} from './lettere.mjs';
const A={};
/* ---- pezzi di questo gruppo ---- */
// una moneta coricata, vista appena dall'alto: x,y = centro della faccia, a = raggio, h = quanto è spessa
const botte=(x,y,a,b,h)=>`M${x-a} ${y}A${a} ${b} 0 0 1 ${x+a} ${y}V${y+h}A${a} ${b} 0 0 1 ${x-a} ${y+h}Z`;
const coricata=(x,y,a=62,h=24,b=a*.27,C)=>vol(botte(x,y,a,b,h),'oro',{luce:[a*.36,h*.26],poi:tr([-.7,-.42,-.12,.18,.48].map(k=>`M${(x+a*k).toFixed(1)} ${(y+b*Math.sqrt(1-k*k)+h*.36).toFixed(1)}v${(h*.4).toFixed(1)}`).join(''),T.oro[1],3.4)})+
  p(el(x,y,a,b),'#FFE07A')+p(el(x,y,a*.84,b*.78),T.oro[1])+p(el(x+a*.02,y+b*.1,a*.8,b*.68),T.oro[0])+(C?g(`translate(${x} ${y+b*.08}) scale(1 .36)`,tr(`M${a*.2} ${-a*.26}A${a*.33} ${a*.33} 0 1 0 ${a*.2} ${a*.26}`,T.oro[3],a*.17)):'');
// un luccichio a quattro punte
const brilla=(x,y,r,k='#fff')=>p(`M${x} ${y-r}Q${x+r*.16} ${y-r*.16} ${x+r} ${y}Q${x+r*.16} ${y+r*.16} ${x} ${y+r}Q${x-r*.16} ${y+r*.16} ${x-r} ${y}Q${x-r*.16} ${y-r*.16} ${x} ${y-r}Z`,k);
// la C grande, come quella del sacco
const cGrande=(x,y,r,w,k,o=1)=>tr(`M${x+r*.72} ${y-r*.7}A${r} ${r} 0 1 0 ${x+r*.72} ${y+r*.7}`,k,w,o);

A.pila=()=>{const X=[92,84,94,86,95,88],B=(x,y)=>botte(x,y,66,18,26);let s='';X.forEach((x,i)=>{const y=182-i*28;if(i)s+=dentro(B(X[i-1],y+28),ell([x+4,y+33,65,18],buio));s+=coricata(x,y,66,26,18,i===5)});
 return svg('14 16 206 214',terra(114,216,98,11)+s+[[92,182],[84,154],[94,126]].map(([x,y])=>dentro(B(x,y),ell([159,179,43],buio))).join('')+moneta(166,177,42,-8)+brilla(48,30,11))};
A.pilina=()=>{const B=(x,y)=>botte(x,y,74,21,32);return svg('8 28 236 146',terra(126,160,112,11)+coricata(96,116,74,32,21)+dentro(B(96,116),ell([109,87,73,22],buio))+coricata(104,78,74,32,21,true)+
  [[96,116],[104,78]].map(([x,y])=>dentro(B(x,y),ell([187,114,43],buio))).join('')+moneta(196,116,43,18)+brilla(46,48,13))};
A.cento=()=>{const N='M20 52C62 22 96 30 128 44C162 58 194 58 226 34Q236 28 237 40L240 142Q240 150 232 155C196 178 164 176 128 160C94 146 62 146 30 170Q20 177 19 165L13 64Q13 57 20 52Z',I='M32 66C64 46 96 48 126 62C160 76 192 78 221 61L224 136C192 152 164 152 130 138C96 124 64 126 36 145Z';
 return svg('8 20 240 176',terra(128,184,104,9)+p(N,T.menta[3])+g('translate(0 -7)',vol(N,'menta',{luce:[4,7],lampo:[58,46,24,5,-18],poi:p('M150 20C176 40 170 130 158 190L214 190V20Z','#49C79B',.55)+p('M10 40C40 30 52 90 44 190H0Z','#8FEFCB',.6)})+p(I,'#B4F6DC',.42)+
  vol(el(128,100,28,29),['#D3FCEC','#8FE8C8','#fff'],{luce:[3,3]})+moneta(127.500,99.500,21)+
  g('rotate(-9 66 90)',scritta(63,104,'100',45,T.menta[3]))+g('rotate(-9 192 116)',scritta(192,134,'100',45,T.menta[3]))))};
A.lingotto=()=>{const D=tondo([[15,0],[109,0],[124,60],[0,60]],[9,9,11,11]),L=(x,y,o='')=>g(`translate(${x} ${y})`,vol(D,'oro',{luce:[7,7]}),vol(tondo([[30,-25],[94,-25],[113,4],[11,4]],[9,9,8,8]),['#FFE896','#F9C93A','#FFFBE6'],{luce:[4,3],lampo:[46,-16,11,3.2,0],poi:o}),
   vol(tondo([[37,16],[87,16],[93,46],[31,46]],7),['#EFA82A','#C47C12'],{luce:[-3,-3.500]}),cGrande(62,31,9,6,T.oro[3]));
 const om=dx=>p(rr(dx-62,-6,124,11,4),'#F2B93F');
 return svg('-3 34 264 162',terra(129,182,122,11)+L(2,122,om(136))+L(132,122,om(-4))+L(67,64)+brilla(214,50,15)+brilla(238,76,7.5))};
A.cassaforte=()=>{const B=rr(16,18,208,186,24),V=rr(38,40,164,142,14),D=tondo([[36,40],[160,28],[160,196],[36,182]],[14,16,16,14]);
 const pie=x=>vol(rr(x,192,44,26,8),'notte',{luce:[4,7]});
 const oro=dentro(V,p(V,T.viola[3]),p(rr(150,104,60,9,2),T.viola[1]),g('translate(134 -4)',vol(tondo([[6,87],[62,87],[70,108],[0,108]],5),'oro',{luce:[4,5]}),vol(tondo([[14,64],[58,64],[64,87],[8,87]],5),'oro',{luce:[4,5]})),[164,149,134].map((y,i)=>taglio(160+(i%2)*5,y,52,17)).join(''));
 return svg('4 8 236 222',terra(122,216,110,10)+pie(34)+pie(162)+vol(B,'viola',{luce:[7,8],lampo:[64,27,26,4,0]})+p(rr(32,34,176,154,18),T.viola[1])+oro+
  su(D,V,T.notte[3],9,3,.4)+vol(tondo([[150,30],[176,40],[176,184],[150,194]],[4,7,7,4]),['#B79FF6','#8C6AE0','#DACBFF'],{luce:[3,0]})+
  vol(D,'viola',{luce:[6,7]})+tr('M50 57Q50 53 55 53L142 45Q147 45 147 50V174Q147 179 142 178L55 169Q50 169 50 165Z',T.viola[1],4.5)+
  [[24,66],[24,132]].map(([x,y])=>vol(rr(x,y,20,26,8),'oro',{luce:[5,4]})).join('')+
  su(el(98,122,34,37),D,T.viola[3],5,6,.5)+tr('M98 86V158M66 104L130 140M66 140L130 104',T.oro[1],11)+tr('M97 85V157M65 103L129 139M65 139L129 103',T.oro[0],7)+
  [[98,85],[98,159],[66,104],[130,140],[66,140],[130,104]].map(([x,y])=>vol(el(x,y,8,8.4),'oro',{luce:[2.4,2.4]})).join('')+tr(el(98,122,23,24.5),T.oro[1],11)+tr(el(97,121,23,24.5),T.oro[0],8)+vol(el(98,122,12),'corallo',{luce:[3,3],lampo:[94,118,4,2.2,-30]})+
  vol(el(98,65,11,11),'bianco',{luce:[2.5,2.5]})+tr('M98 65L102 59',T.corallo[1],3.6))};
A.cassetto=()=>{const B=rr(26,84,188,150,16),V=rr(42,98,156,44,8),F=rr(14,120,212,58,13),G=rr(42,186,156,34,9),W=rr(-31,-46,62,104,8);
 const not=(x,y,a,o='')=>g(`translate(${x} ${y}) rotate(${a})`,vol(W,'menta',{luce:[5,5],lampo:[-14,-38,9,2.8,0]}),vol(el(0,-10,16),['#BDF8E2','#7FE3C0','#fff'],{luce:[3,3]}),cGrande(0,-10,7,5,T.menta[3]),o);
 return svg('6 26 228 228',terra(120,241,104,9)+[42,164].map(x=>vol(rr(x,216,34,27,8),'bruno',{luce:[5,6]})).join('')+vol(B,'legno',{luce:[7,6]})+vol(rr(14,76,212,20,10),'legno',{luce:[108,82,104,9],lampo:[40,82,12,3.2,0]})+p(V,T.legno[3])+
  dentro('M0 -40H240V150H0Z',not(78,92,-14)+not(160,94,13,dentro(W,p(tondo([[-60,-60],[-12,-60],[-2,70],[-60,70]],4),T.menta[3],.4)))+not(118,80,-2)+moneta(196,108,17)+moneta(48,112,16))+
  su(F,B,T.legno[3],0,12,.6)+vol(G,['#E39355','#B5663A','#F6BE8C'],{luce:[4,-4]})+vol(el(120,205,9),'oro',{luce:[3,3]})+
  vol(F,['#E39355','#B5663A','#F6BE8C'],{luce:[6,7],lampo:[46,130,18,3.4,0]})+vol(rr(92,139,56,19,9),'oro',{luce:[4,5],lampo:[106,144.500,8,2,0]}))};
A.bancomat=()=>{const B=rr(34,14,172,208,30),S=rr(56,66,128,62,13),N='M88 168H152V208Q152 216 144 216H96Q88 216 88 208Z',F=rr(72,156,96,18,9);
 return svg('20 6 200 236',terra(120,228,98,10)+vol(B,'azzurro',{luce:[8,6]})+vol(rr(26,206,188,26,12),'mare',{luce:[6,8],lampo:[50,212,12,2.8,0]})+
  vol('M34 52V44Q34 14 64 14H176Q206 14 206 44V52Z','mare',{luce:[8,5],lampo:[68,24,16,3.6,0]})+moneta(120,34,15)+
  p(rr(48,59,144,76,18),T.azzurro[1])+vol(S,'notte',{luce:[-4,-4],poi:p('M56 128L104 66H132L84 128Z','#4B5291')})+scritta(120,113,'0 €',46,'#A9F5D8')+
  [0,1,2].map(i=>vol(rr(56+i*18,141,14,10,5),'bianco',{luce:[2,2]})).join('')+[['corallo',148],['menta',168]].map(([t,x])=>vol(rr(x,141,16,10,5),t,{luce:[2,2]})).join('')+
  p(rr(64,152,112,28,14),T.azzurro[1])+p(F,T.notte[3])+su(N,B,T.azzurro[3],5,5,.55)+
  dentro('M0 164H240V260H0Z',vol(N,'menta',{luce:[5,5]})+su(rr(72,150,96,20,9),N,T.menta[3],0,5,.55)+vol(el(120,193,14.500),['#BDF8E2','#7FE3C0','#fff'],{luce:[3,3]})+cGrande(120,193,6.3,4.6,T.menta[3])))};
// un barattolo di vetro con dentro le monete fino a «liv» (y del pelo)
const dischi=(P,r)=>{const q=P.map(([x,y])=>`M${x} ${y}h0`).join('');return tr(q,T.oro[1],r*2)+g('translate(-1.3 -1.3)',tr(q,T.oro[0],r*2-4))+tr(P.map(([x,y])=>`M${x+2} ${y-5}a4.7 4.7 0 1 0 0 7.5`).join(''),T.oro[3],2.5,.75)};
const barattolo=(x,w,y,giu,liv,t,icona)=>{const G=rr(x,y,w,giu-y,18),c=x+w/2,E=rr(x+8,giu-62,w-16,46,10),P=[];for(let i=0,b=giu-13;b>liv-7;i++,b-=20)for(let k=0;k<4;k++){const X=x+(i%2?11:-1)+k*23,Y=b+k%2*2-1;if(X<x+w+8&&!(X>x+20&&X<x+w-20&&Y>giu-58&&Y<giu-22))P.push([X,Y])}
 return vol(G,'vetro',{luce:[5,3],poi:p(`M${x} ${liv+6}Q${c} ${liv-6} ${x+w} ${liv+6}V${giu}H${x}Z`,'#C27C16')+dischi(P,11.8)+tr(G,'#C3E5FC',7)})+tr(`M${x+11} ${y+16}V${Math.min(giu-72,y+46)}`,'#fff',5.5)+
  vol(rr(x+3,y-11,w-6,18,8),t,{luce:[4,5]})+vol(rr(x-3,y-24,w+6,20,9),t,{luce:[c-3,y-17,w*.52,9],lampo:[x+18,y-18,9,2.4,0]})+
  p(rr(x+11,giu-58,w-16,46,10),T.oro[3],.5)+vol(E,'bianco',{luce:[3,3.5]})+g(`translate(${c-1} ${giu-39.5}) scale(1.1)`,icona)};
A.barattoli=()=>svg('6 8 232 190',terra(122,186,114,10)+
  barattolo(12,68,72,186,124,'corallo',vol('M-11 0H11V13H-11Z','crema',{luce:[4,0]})+vol(tondo([[0,-16],[18,2],[-18,2]],4),'corallo',{luce:[3,3]})+p(rr(-3.5,4,7,9,2),T.viola[0]))+
  barattolo(88,68,42,186,66,'menta',vol('M0 -7C-7 -13 -16 -8 -15 2C-14 11 -7 16 0 13C7 16 14 11 15 2C16 -8 7 -13 0 -7Z','corallo',{luce:[4,3],lampo:[-7,-2,2.6,4.4,20]})+tr('M0 -7Q0 -12 2.500 -15',T.legno[1],3.6)+ell([8,-13,5.5,3,-24],T.verde[1]))+
  barattolo(164,68,72,186,96,'viola',vol('M-20 9V3Q-20 -2 -14 -2.500L-8 -11Q-7 -13 -4 -13H5Q8 -13 10 -10L14 -3Q20 -2 20 4V9Z','azzurro',{luce:[3,3]})+p('M-7 -3L-3.500 -9H1V-3ZM4 -3V-9H5.500L9 -3Z','#EAF8FF')+[-10,10].map(x=>ell([x,9,5.6],T.notte[1])+ell([x,9,2.2],'#fff')).join('')));
A.barattoloTfr=()=>{const G='M58 74H162Q196 82 196 116V196Q196 224 168 224H52Q24 224 24 196V116Q24 82 58 74Z',L=rr(48,52,124,30,11),E=rr(44,134,132,58,14);
 return svg('10 -14 200 250',terra(110,224,98,10)+vol(G,'vetro',{luce:[8,3],poi:p('M0 128H220V230H0Z',T.oro[1])+[[48,206,20],[84,210,-10],[122,208,12],[160,210,0],[186,196,30],[36,176,0],[188,160,10],[34,142,-12],[70,132,14],[186,128,-10],[148,126,16],[108,120,-6]].map(([x,y,a])=>moneta(x,y,21,a)).join('')+`<path d="${G}" fill="none" stroke="#C3E5FC" stroke-width="9"/>`})+
  tr('M40 122V160','#fff',8)+ell([41,107,4.4],'#fff')+
  vol(L,'viola',{luce:[6,7]})+tr('M74 66V74M92 66V74M110 66V74M128 66V74M146 66V74',T.viola[1],4)+vol(rr(42,40,136,22,11),'viola',{luce:[104,46,68,10],lampo:[66,46,14,3,0]})+
  p(rr(78,43,64,10,5),T.viola[3])+dentro('M0 -40H220V48H0Z',moneta(110,20,29,-10))+
  su(E,G,T.oro[3],4,5,.5)+vol(E,'bianco',{luce:[4,5]})+tr(rr(51,140.500,116,43,8),T.corallo[0],3.4)+scritta(109.5,176,'TFR',39,T.notte[1]))};
A.tessera=()=>{const C=rr(24,66,150,166,22),N='M97 62C70 44 40 20 58 4Q66 -4 97 -4Q130 -4 138 4C156 20 126 44 99 62',peso=(x,h,t)=>vol(rr(x-9,-h/2,18,h,7.5),t,{luce:[4,5],lampo:[x-3.500,-h/2+9,2.6,5,0]});
 return svg('10 -14 180 264',terra(102,238,82,9)+g('translate(2 1.500)',tr(N,T.corallo[1],14))+tr(N,T.corallo[0],10.5)+
  g('rotate(-4 99 150)',p(rr(24,73,150,166,22),T.menta[3]),vol(C,'menta',{luce:[6,5],lampo:[56,78,20,4.4,-2],poi:p('M10 176C60 124 110 186 190 130V240H10Z','#8FEFCB',.6)}),p(rr(72,74,54,15,7.5),T.menta[3]),
   vol(rr(88,46,22,38,8),'acciaio',{luce:[4,4],lampo:[95,54,3,2,0]}),
   g('translate(99 128) rotate(-8)',vol(rr(-58,-8,116,16,8),'bianco',{luce:[2,5]}),peso(-50,38,'viola'),peso(50,38,'viola'),peso(-31,58,'notte'),peso(31,58,'notte')),
   scritta(98,194,'12',50,'#fff'),scritta(98,222,'mesi',32,'#fff')))};
A.cedolino=()=>{const F='M50 14H188Q202 14 202 28V200a13.800 13.800 0 0 1 -27.600 0'+'a13.800 13.800 0 0 1 -27.600 0'.repeat(5)+'V28Q36 14 50 14Z',Q=rr(28,138,182,42,13);
 return svg('22 2 218 228',terra(128,217,98,10)+g('rotate(-4 120 116)',vol(F,'bianco',{luce:[0,3.5],poi:p('M194 50H210V230H194Z',T.bianco[1])+p('M30 0H210V58H30Z',T.azzurro[1])+p('M30 0H194V51H30Z',T.azzurro[0])+ell([64,22,16,3.6],T.azzurro[2])})+p(rr(54,31,70,12,6),'#fff')+
  righe([[54,74,62],[54,95,82],[54,116,52]])+righe([[156,74,28],[148,95,36],[156,116,28]])+su(Q,F,T.bianco[3],0,6,.7)+
  vol(Q,'luce',{luce:[5,6],lampo:[52,146,14,2.8,0]})+p(rr(46,152,34,13,6.5),T.arancio[3])+p(rr(94,152,66,13,6.5),T.arancio[3])+dentro(Q,ell([196,184,34],'#E0A02A')))+moneta(200,184,31,10))};
// un foglio con l'angolo piegato; un secondo foglio colorato dietro lo stacca dallo sfondo
const foglio=(x,y,w,h,{t='bianco',sotto,o=30,poi=''}={})=>{const D=`M${x+14} ${y}H${x+w-o}L${x+w} ${y+o}V${y+h-14}Q${x+w} ${y+h} ${x+w-14} ${y+h}H${x+14}Q${x} ${y+h} ${x} ${y+h-14}V${y+14}Q${x} ${y} ${x+14} ${y}Z`;
 return(sotto?g(`rotate(5 ${x+w/2} ${y+h})`,vol(rr(x+5,y+7,w,h-7,14),sotto,{luce:[6,4]})):'')+vol(D,t,{luce:[6,6],poi})+su(`M${x+w-o} ${y}V${y+o-10}Q${x+w-o} ${y+o} ${x+w-o+10} ${y+o}H${x+w}Z`,D,T[t][3],-3,5,.4)+vol(`M${x+w-o} ${y}V${y+o-10}Q${x+w-o} ${y+o} ${x+w-o+10} ${y+o}H${x+w}Z`,sotto??'lilla',{luce:[-4,4]})};
const righe=(P,k=T.lilla[1],h=10)=>p(P.map(([x,y,w])=>rr(x,y,w,h,h/2)).join(''),k);
// la penna stilografica: la punta sta in x,y e il corpo sale verso «giro»
const penna=(x,y,giro,t='viola',s=1,chi)=>(chi?dentro(chi[0],g(`translate(${x+7} ${y+8}) rotate(${giro}) scale(${s})`,p('M0 0L30 -11H124Q138 -11 138 0Q138 11 124 11H30Z',chi[1],.45))):'')+g(`translate(${x} ${y}) rotate(${giro}) scale(${s})`,vol('M0 0Q14 -3 30 -11V11Q14 3 0 0Z','oro',{luce:[0,4]}),tr('M7 0H20',T.oro[3],2.6),vol(rr(26,-10,24,20,5),'notte',{luce:[0,6]}),vol(rr(46,-13,92,26,13),t,{luce:[0,7],lampo:[78,-6,16,2.8,0]}),vol(rr(48,-14,10,28,4),'oro',{luce:[0,6]}),vol(rr(92,-20,44,9,4.5),'oro',{luce:[0,3]}));
A.polizza=()=>{const U='M-58 0A58 56 0 0 1 58 0Q48 -13 38.600 0Q29 -13 19.300 0Q9.600 -13 0 0Q-9.600 -13 -19.300 0Q-29 -13 -38.600 0Q-48 -13 -58 0Z',F=foglioD(32,14,158,210);
 return svg('20 6 198 232',terra(120,227,92,10)+foglio(32,14,158,210,{sotto:'azzurro'})+
  g('translate(108 108)',tr('M0 -4V38Q0 52 13 52Q24 52 24 41',T.notte[1],9),tr('M-1.500 -4V38',T.notte[0],4),vol(rr(-4,-68,8,16,4),'notte',{luce:[2,2]}),vol(U,'corallo',{luce:[5,3],poi:p('M0 -56C-26 -44 -20 -10 -19.300 6H19.300C20 -10 26 -44 0 -56Z','#FFF1EC')+p('M0 -56C26 -44 20 -10 19.300 6H12C14 -14 18 -40 0 -56Z',T.corallo[2],.8)}),ell([-34,-32,11,4.6,-46],T.corallo[2]))+
  righe([[54,176,66],[54,196,48]])+su(el(166,178,33)+'M146 190L138 230L166 220L194 230L186 190Z',F,T.bianco[3],5,6,.5)+
  vol('M146 190L138 230L153 222L164 232L168 194Z','corallo',{luce:[4,2]})+vol('M186 190L194 230L179 222L168 232L164 194Z','corallo',{luce:[5,2]})+vol(R(10,i=>el(166+24*Math.cos(i*.6283),178+24*Math.sin(i*.6283),9))+el(166,178,26),'oro',{luce:[4,4]})+p(el(166,178,19),T.oro[1])+p(el(165,177,17),T.luce[0])+tr('M157 178L163.500 185L175.500 170',T.oro[3],6))};
A.rogito=()=>{const S='M52 176L96 138Q104 131 112 138L156 176Q164 186 152 190L150 214Q149 226 137 226H71Q59 226 58 214L56 190Q44 186 52 176Z',F=foglioD(26,14,164,214);
 return svg('14 4 218 244',terra(118,234,98,10)+foglio(26,14,164,214,{t:'crema',sotto:'legno'})+righe([[50,42,72]],T.legno[0],13)+righe([[50,70,112],[50,90,96],[50,110,108]],T.crema[1],10)+
  g('translate(-14 0)',su(S,foglioD(40,14,164,214),T.crema[3],5,5,.6),vol(S,'corallo',{luce:[6,7],lampo:[78,166,13,4.4,-41]}),p(tondo([[104,152],[134,178],[132,212],[76,212],[74,178]],[6,6,7,7,6]),T.corallo[1]),p('M104 204C88 193 84 184 90 179C96 175 102 178 104 184C106 178 112 175 118 179C124 184 120 193 104 204Z','#FFD9CF'))+
  penna(136,214,-58,'viola',1.12,[F,T.crema[3]]))};
const foglioD=(x,y,w,h)=>rr(x,y,w,h,14);
A.contratto=()=>svg('14 2 224 230',terra(124,220,102,10)+foglio(40,18,160,196,{sotto:'menta'})+righe([[82,42,70]],T.azzurro[0],13)+righe([[64,72,112],[64,92,90],[64,112,104]])+
  tr('M62 172C74 134 96 130 88 154C82 174 68 180 80 158C92 138 108 148 102 166C112 142 120 150 118 164C128 146 134 152 134 164Q150 166 172 146',T.azzurro[3],6.5)+
  tr('M54 60V28Q54 12 65 12Q76 12 76 28V72Q76 80 69.500 80Q63 80 63 72V36',T.corallo[1],8)+tr('M53 59V27Q53 11 64 11Q75 11 75 27V71Q75 79 68.500 79Q62 79 62 71V35',T.corallo[0],5)+
  penna(84,206,-13,'arancio',1.1,[foglioD(40,18,160,196),T.bianco[3]]));
A.raccomandata=()=>{const B=rr(16,36,220,146,16),I=rr(31,51,190,116,8),O=rr(150,60,60,68,4),C=(a,k)=>p(R(6,i=>`M${a+i*84} 30h27L${a+i*84-133} 190h-27Z`),k);
 return svg('6 22 242 182',terra(128,190,104,10)+g('rotate(-5 126 110)',p(rr(16,44,220,146,16),T.bianco[3])+vol(B,'bianco',{luce:[0,.01],poi:C(0,T.corallo[0])+C(42,T.azzurro[1])})+
   vol(I,'bianco',{luce:[4,5]})+righe([[46,112,84],[46,132,64]],T.lilla[1],11)+righe([[46,66,44]],T.corallo[0],11)+
   su(O,I,T.bianco[3],6,7,.8)+vol(O+R(5,i=>el(156+i*12,60,5)+el(156+i*12,128,5))+R(5,i=>el(150,68+i*13,5)+el(210,68+i*13,5)),['#FFF6E2','#E6C48E','#fff'],{luce:[2,2]})+vol(rr(157,67,46,54,5),'menta',{luce:[4,4]})+moneta(180,93.500,18)+
   tr(el(138,96,19),T.notte[0],5)+tr('M98 82q7 -7 14 0M95 96q8 -7 16 0M98 110q7 -7 14 0',T.notte[0],5)))};
A.offerte=()=>{const una=(t,n,k,carta)=>{const P='M-54 6L-8 44Q0 50 8 44L54 6Q58 4 58 10V74Q58 88 44 88H-44Q-58 88 -58 74V10Q-58 4 -54 6Z';
  return p(tondo([[-58,10],[0,-44],[58,10],[58,40],[-58,40]],[8,12,8,4,4]),T[t][1])+p(tondo([[-46,10],[0,-32],[46,10],[46,40],[-46,40]],[8,10,8,4,4]),T[t][3])+
   vol(rr(-42,-62,84,118,11),carta,{luce:[5,5],lampo:[-22,-54,10,2.6,0]})+scritta(0,2,n,56,k)+su(P,rr(-42,-62,84,118,11),T.bianco[3],0,-6,.7)+p('M-58 8V74Q-58 88 -44 88H44Q58 88 58 74V8L10 50H-10Z',T[t][1])+vol(P,t,{luce:[5,5]})+tr('M-46 78L-12 49M46 78L12 49',T[t][1],4.5)};
 return svg('0 4 248 178',terra(124,170,114,10)+g('translate(64 80) rotate(-5)',una('lilla','13',T.viola[3],'bianco'))+g('translate(184 80) rotate(5)',una('corallo','14',T.corallo[3],'bianco')))};
A.cedole=()=>{const c=(x,y)=>vol(rr(x,y,62,40,8),'menta',{luce:[4,4]})+righe([[x+12,y+16,36]],'#fff',9),L=rr(26,14,166,206,14);
 const T4='M0 8Q0 0 8 0H92Q100 0 100 8V22A9 9 0 0 0 100 40V54Q100 62 92 62H8Q0 62 0 54V40A9 9 0 0 0 0 22V8Z';
 return svg('14 4 230 232',terra(122,220,98,10)+vol(L,'bianco',{luce:[6,6],poi:p('M0 0H200V54H0Z',T.viola[1])+p('M0 0H186V48H0Z',T.viola[0])+ell([52,24,14,3.4],T.viola[2])})+p(rr(44,30,62,11,5.5),'#fff')+
  tr('M109 60V214M34 112H184M34 164H184',T.lilla[1],3.6).replace('/>',' stroke-dasharray="1 9"/>')+c(38,66)+c(118,66)+c(38,118)+c(118,118)+c(38,170)+p(rr(118,170,62,40,8),T.bianco[1])+
  g('translate(126 152) rotate(-9)',vol(T4,'oro',{luce:[5,6],lampo:[24,7,11,2.8,0]}),scritta(50,47,'4%',46,T.oro[3])))};
A.pergamena=()=>{const L=rr(40,34,150,172,4),rot=(y,s)=>su(rr(18,y,194,34,17),L,T.iuta[3],0,s,.5)+vol(rr(8,y+7,214,20,10),'legno',{luce:[4,5]})+vol(rr(20,y,190,34,16),'iuta',{luce:[108,y+13,100,15],lampo:[62,y+9,24,3.6,0]})+vol(el(204,y+17,12,16),['#E2B56F','#B98245','#fff'],{luce:[2,2]})+tr(`M207 ${y+25}A6.500 9 0 1 1 208 ${y+13}Q206 ${y+19} 202 ${y+17}`,T.iuta[3],3.2);
 return svg('2 6 226 242',terra(118,236,100,10)+vol(L,'crema',{luce:[9,0]})+righe([[84,66,62]],T.legno[0],12)+righe([[62,92,104],[62,112,88],[62,132,98]],T.crema[1],10)+rot(14,9)+rot(198,-6)+
  vol('M94 166L74 232L94 224L108 240L124 176Z','viola',{luce:[5,2]})+vol('M136 166L156 232L136 224L122 240L106 176Z','viola',{luce:[6,2]})+
  su(el(115,172,31),L,T.iuta[3],4,6,.5)+vol('M115 139C126 136 134 143 140 147C149 153 149 162 149 170C151 182 144 189 138 197C130 206 120 204 112 205C101 206 94 199 88 193C80 186 81 177 81 168C80 157 88 151 95 146C102 140 107 141 115 139Z','corallo',{luce:[5,5],lampo:[97,154,8,3.6,-42]})+p(el(115,172,22),T.corallo[1])+cGrande(114,172,10,7,'#FFD9CF'))};
A.giornale=()=>{const F='M36 26H196Q206 26 206 36V188H26V36Q26 26 36 26Z';
 return svg('8 10 236 222',terra(126,222,108,10)+g('rotate(-5 126 120)',vol(rr(44,34,184,176,12),'pietra',{luce:[6,5]})+vol(rr(36,30,182,178,12),['#F1ECFA','#C9BFE2','#fff'],{luce:[6,5]})+vol(F,'bianco',{luce:[6,0]})+
  vol('M26 178H206Q214 178 214 190V200Q214 214 200 214H34Q18 214 18 198V190Q18 178 26 178Z','bianco',{luce:[4,8]})+tr('M30 194H200',T.lilla[1],4)+
  p(rr(42,40,148,26,8),T.corallo[0])+p(rr(58,48,76,10,5),'#fff')+p(el(174,53,6),'#fff')+
  vol(rr(42,78,82,88,9),'azzurro',{luce:[5,5]})+p('M42 150L64 128L82 138L118 100V166H42Z',T.azzurro[1])+[[52,146],[70,132],[88,118]].map(([x,y])=>vol(rr(x,y-6,13,166-y,4),'bianco',{luce:[3,0]})).join('')+tr('M52 122L70 108L84 113L106 91M93 90.500H107V104',T.oro[0],6)+
  righe([[136,80,54]],T.notte[0],13)+righe([[136,104,54],[136,122,42],[136,140,54],[136,157,34]])))};
A.libro=()=>{const s='M126 58C104 36 56 34 26 44Q20 46 20 53V174Q20 182 28 180C62 172 104 176 126 196Z',d='M126 58C148 36 196 34 226 44Q232 46 232 53V174Q232 182 224 180C190 172 148 176 126 196Z';
 return svg('0 30 252 192',terra(126,204,116,11)+vol('M126 62C100 44 40 46 18 56Q8 58 8 68V188Q8 200 20 198C60 190 96 192 112 206Q126 214 140 206C156 192 192 190 232 198Q244 200 244 188V68Q244 58 234 56C212 46 152 44 126 62Z','azzurro',{luce:[5,5]})+
  g('translate(0 8)',p(s+d,T.crema[3]))+g('translate(0 4)',p(s+d,T.crema[1]))+vol(s,'avorio',{luce:[13,0]})+vol(d,'avorio',{luce:[3,2],poi:p('M126 40C142 46 146 80 144 190H120V40Z',T.avorio[1],.8)})+
  tr('M42 70Q74 64 104 74M42 92Q74 86 104 96M42 114Q70 108 92 114M42 136Q74 130 104 140',T.crema[3],7.5)+
  g('skewY(-4) translate(0 13)',[[158,122,'menta'],[178,104,'viola'],[198,82,'corallo']].map(([x,y,t])=>vol(rr(x,y,15,152-y,4),t,{luce:[4,3]})).join('')+tr('M152 155H219',T.legno[0],5))+
  vol('M120 40Q132 34 142 38V104L131 95L120 106Z','corallo',{luce:[4,1]}))};
A.pagella=()=>{const B=rr(30,28,176,204,20),F=rr(46,48,144,170,8);
 return svg('18 0 202 246',terra(122,232,92,10)+g('rotate(3 118 130)',vol(B,'legno',{luce:[7,7],lampo:[60,37,14,3.2,0]})+su(F,B,T.legno[3],5,6,.55)+vol(F,'bianco',{luce:[5,5]})+
  vol(rr(78,24,80,30,10),'acciaio',{luce:[5,6],lampo:[98,32,12,2.6,0]})+vol('M98 26V20Q98 4 118 4Q138 4 138 20V26Z','acciaio',{luce:[4,4]})+p(el(118,20,7),T.acciaio[3])+
  scritta(118,122,'A+',66,T.corallo[1])+[140,164,188].map((y,i)=>vol(el(68,y+3,10.5),'menta',{luce:[2,2]})+tr(`M63 ${y+3}L67 ${y+7}L74 ${y-1.5}`,'#fff',4)).join('')+righe([[88,138,82],[88,162,62],[88,186,74]],T.lilla[1],11)))};
A.biglietto=()=>{const b='#B79CF5',P='M16 46Q16 32 30 32H150V148H30Q16 148 16 134V108A18 18 0 0 0 16 72Z',Q='M0 -58H54Q68 -58 68 -44V-18A18 18 0 0 0 68 18V44Q68 58 54 58H0Z',I=['#AE92F2','#8462D8','#D3C1FF'];
 return svg('8 18 240 152',terra(126,158,108,10)+g('rotate(-4 84 90)',vol(P,I,{luce:[6,7],lampo:[48,41,18,3.8,0]})+p(rr(38,54,98,72,12),'#CDB9FF')+scritta(87,108,'100',50,T.viola[3])+tr('M150 40V142','#F1EAFF',6).replace('/>',' stroke-dasharray=".1 11.200"/>'))+
  g('translate(163 88) rotate(7)',vol(Q,I,{luce:[6,7],lampo:[20,-49,11,3.4,0]})+moneta(31,0,24)+tr('M1 -48V54','#F1EAFF',6).replace('/>',' stroke-dasharray=".1 11.200"/>')))};
A.targhetta=()=>{const C=tondo([[54,28],[226,28],[226,152],[54,152],[14,112],[14,68]],[14,18,18,14,14,14]),I=tondo([[60,41],[213,41],[213,139],[60,139],[27,106],[27,74]],[9,10,10,9,9,9]),B=rr(40,146,180,38,15);
 return svg('6 14 232 184',terra(130,184,108,10)+g('rotate(-3 124 150)',p(C,T.oro[3])+g('translate(-1 -5)',vol(C,'oro',{luce:[6,7],lampo:[84,35,18,3.2,0]})+vol(I,'avorio',{luce:[-3,-4]})+vol(el(50,90,14),'oro',{luce:[3,3]})+p(el(50,90,6.5),T.legno[3])+
  p(rr(82,64,108,20,10),T.notte[0])+p(rr(82,98,66,16,8),T.corallo[0])))+
  su(B,C,T.oro[3],0,-6,.45)+vol(B,'legno',{luce:[126,155,92,16],lampo:[70,155,18,3.6,0]})+moneta(208,160,25,12))};
A.raccoglitori=()=>{const u=(t,h,y)=>{const F=rr(0,-h,60,h,11);return vol(F,t,{luce:[6,4],lampo:[17,-h+9,9,2.8,0]})+vol(rr(11,-h+24,36,62,7),'bianco',{luce:[3,4]})+righe([[18,-h+37,22],[18,-h+53,22]],T[t][1],8)+vol(el(29,-46,15),'acciaio',{luce:[3,3]})+p(el(29,-46,7.5),T[t][3])+tr('M4 -16H52',T[t][1],4)};
 return svg('2 12 246 214',terra(124,214,116,10)+g('translate(10 214)',u('corallo',178))+g('translate(72 214)',u('azzurro',194))+su(tondo([[166,214],[132,22],[190,12],[226,204]],8),rr(72,20,60,194,11),T.azzurro[3],-6,4,.5)+g('translate(161.500 214) rotate(-10)',u('menta',184)))};
A.calendario=()=>{const F=rr(24,34,192,164,16),q=(c,r)=>[48+c*31,104+r*29];
 return svg('8 6 228 218',terra(122,210,106,10)+vol(tondo([[44,40],[204,40],[232,212],[16,212]],[10,10,12,12]),'viola',{luce:[7,-3]})+su(F,tondo([[44,40],[204,40],[232,212],[16,212]],12),T.viola[3],3,7,.5)+
  vol(F,'bianco',{luce:[6,6],poi:p('M10 20H230V86H10Z',T.corallo[1])+p('M10 20H209V79H10Z',T.corallo[0])+ell([52,43,16,3.6],T.corallo[2])})+p(rr(80,55,80,13,6.5),'#fff')+
  [0,1,2].flatMap(r=>[0,1,2,3,4].map(c=>r*5+c===7||r*5+c>13||!(r*5+c)?'':p(rr(...q(c,r),20,18,6),c===4?T.corallo[2]:T.lilla[0]))).join('')+
  moneta(120,142,24)+[54,98,142,186].map(x=>p(el(x,46,7),T.corallo[3])+tr(`M${x+1.5} 46V23`,T.acciaio[1],9)+tr(`M${x} 45V22`,T.acciaio[0],6)).join(''))};
A.mesi=()=>{const u=(x,y,a,t,n)=>g(`translate(${x} ${y}) rotate(${a})`,vol(rr(-39,-56,78,116,13),'bianco',{luce:[5,5],poi:p('M-50 -60H50V-24H-50Z',T[t][1])+p('M-50 -60H34V-29H-50Z',T[t][0])+ell([-20,-49,9,2.8],T[t][2])}),scritta(-2,42,n,72,T[t][3]),[-19,17].map(z=>p(el(z,-44,5.5),T[t][3])+tr(`M${z+1.200} -45V-62`,T.acciaio[1],8)+tr(`M${z} -46V-63`,T.acciaio[0],5)).join(''));
 return svg('0 4 252 152',terra(126,145,116,9)+u(45,80,-6,'corallo','1')+u(207,80,6,'viola','3')+u(126,78,0,'menta','2'))};
A.mappaCarta=()=>{const X=[14,72,130,188,246],Y=[48,30,48,30,48],h=140,M='M20 48L72 30L130 48L188 30L240 47Q246 49 246 55V182Q246 190 238 187L188 170L130 188L72 170L22 187Q14 190 14 182V55Q14 50 20 48Z',onda=(x)=>`M${x} 20C${x+20} 60 ${x-30} 84 ${x-6} 118C${x+12} 142 ${x+4} 160 ${x+12} 200`;
 const monte=(x,y,s)=>g(`translate(${x} ${y}) scale(${s})`,vol(tondo([[0,-46],[34,0],[-34,0]],[8,6,6]),'viola',{luce:[7,2]}),p('M0 -43Q5 -42 14 -26L6 -21L0 -27L-7 -20L-14 -26Q-5 -42 0 -43Z','#fff'));
 return svg('6 22 250 186',terra(130,190,116,10)+p(M,T.verde[3])+g('translate(0 -6)',vol(M,['#BFEBB4','#7FC585','#E2F9D6'],{luce:[0,5],poi:ell([30,60,58,40],'#A5DE9F')+ell([190,190,70,36],'#A5DE9F')+tr(onda(150),T.azzurro[0],17)+tr(onda(147),T.azzurro[2],5)+[72,188].map(x=>p(`M${x} 0h58v220h-58Z`,'#5FAE70',.28)).join('')+tr('M130 40V190M72 24V176M188 24V176','#fff',2.5,.5)}),
   monte(64,96,1),monte(98,102,.72),tr('M36 154C60 132 84 160 106 142S140 116 168 128S196 112 204 100',T.notte[0],6).replace('/>',' stroke-dasharray="9 12"/>'),vol(el(36,154,10),'oro',{luce:[3,3]}),
   tr('M197 62L223 92M224 62L196 92',T.corallo[1],14),tr('M196 60L222 90M223 60L195 90',T.corallo[0],10)))};
A.timbro=()=>{const F=rr(112,92,122,114,12),B='M24 176Q24 146 50 142Q66 138 66 120V96H94V120Q94 138 110 142Q136 146 136 176Z';
 return svg('4 0 242 224',terra(124,212,114,10)+g('rotate(6 172 150)',vol(F,'bianco',{luce:[5,5]})+p(R(12,i=>el(181+31*Math.cos(i*.5236),149+31*Math.sin(i*.5236),9.500))+el(181,149,33),T.corallo[0])+tr(el(181,149,28),'#fff',3.6)+cGrande(180,149,13,10.500,'#fff'))+
  p(rr(124,170,28,36,10),T.bianco[3],.6)+vol(rr(22,192,116,20,7),'notte',{luce:[4,7]})+vol(B,'legno',{luce:[9,5]})+vol(rr(14,168,132,30,11),'corallo',{luce:[6,7],lampo:[42,175,16,3.4,0]})+
  su(el(80,54,38,42),B,T.legno[3],2,12,.5)+vol('M80 8C106 8 122 28 120 52C118 74 100 86 100 104H60C60 86 42 74 40 52C38 28 54 8 80 8Z','legno',{luce:[74,48,40,46,14],lampo:[62,34,8,15,34]})+vol(rr(54,98,52,15,7.5),'oro',{luce:[4,5]}))};
const stella=(x,y,r,q=.52)=>tondo(Array.from({length:10},(_,i)=>{const a=(i*36-90)*Math.PI/180,l=i%2?r*q:r;return[x+l*Math.cos(a),y+l*Math.sin(a)]}),r*.16);
A.coppa=()=>{const C='M56 30H172C174 86 160 130 114 134C68 130 54 86 56 30Z',m='M60 46C24 34 12 58 24 80C34 100 54 106 74 108',n='M168 46C204 34 216 58 204 80C194 100 174 106 154 108';
 return svg('4 10 220 230',terra(114,228,80,10)+tr(m,T.oro[1],17)+g('translate(-1.500 -2)',tr(m,T.oro[0],11))+tr(n,T.oro[1],17)+g('translate(-1.500 -2)',tr(n,T.oro[0],11))+
  vol('M100 124H128Q126 156 146 170H82Q102 156 100 124Z','oro',{luce:[8,0]})+vol(rr(94,136,40,14,7),'oro',{luce:[5,4]})+
  vol(rr(56,184,116,44,12),'viola',{luce:[7,7],lampo:[80,193,13,3,0]})+vol(rr(68,164,92,26,10),'viola',{luce:[6,6]})+vol(rr(88,198,52,17,6),'oro',{luce:[3,4]})+
  vol(C,'oro',{luce:[100,64,56,64],lampo:[76,74,7,24,-8]})+vol(rr(46,16,136,24,12),'oro',{luce:[108,24,72,11],lampo:[74,23.500,16,3.6,0]})+p(rr(58,40,112,7,3.5),T.oro[3],.35)+
  p(stella(116,83,29),T.oro[3])+vol(stella(114,80,28),'corallo',{luce:[4,4]}))};
A.corona=()=>{const K='M30 80Q30 70 40 76L80 122L117 50Q124 41 131 50L168 122L208 76Q218 70 218 80L204 170Q124 200 44 170Z',B='M40 146Q124 176 208 146Q214 145 213 152L208 180Q207 186 201 188Q124 212 47 188Q41 186 40 180L35 152Q34 145 40 146Z',V='M50 130C40 92 66 74 88 70C100 58 148 58 160 70C182 74 208 92 198 130L186 160H62Z';
 return svg('8 14 232 200',terra(124,196,104,10)+vol(V,'viola',{luce:[7,6],lampo:[84,82,11,4.6,-24],poi:tr('M92 72Q76 96 84 132M156 72Q172 96 164 132',T.viola[1],5.5)})+
  su(K,V,T.viola[3],5,-7,.55)+vol(K,'oro',{luce:[9,-4],lampo:[[51,112,4.5,16,-14],[112,88,4.5,16,27]]})+
  su(B,K,T.oro[3],0,-6,.4)+vol(B,'oro',{luce:[5,7]})+tr('M54 158Q124 180 194 158',T.oro[2],4,.9)+
  [[32,66],[124,38],[216,66]].map(([x,y])=>vol(el(x,y,14.5),'oro',{luce:[4,4],lampo:[x-5,y-5,4,2.4,-35]})).join('')+
  [[72,174,'azzurro',12],[176,174,'menta',12]].map(([x,y,t,r])=>vol(el(x,y,r),t,{luce:[3,3],lampo:[x-4,y-4,3.6,2.2,-30]})).join('')+p(tondo([[124,126],[149,151],[124,181],[99,151]],7),T.oro[3])+vol(tondo([[124,128],[145,151],[124,177],[103,151]],6),'corallo',{luce:[6,4],lampo:[117,144,6,2.6,-45]}))};
// l'ombra che una moneta fa su un'altra: calda e piena, così l'oro non diventa verde
const buio='#D08A18';
export {A};
