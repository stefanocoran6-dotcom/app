// Energia, rischi e allarmi, disegnati con la mano di Rally.
import {T,R,f,rr,el,arco,tondo,ell,p,tr,g,dentro,vol,su,terra,moneta,occhio,fiore,cespuglio,svg} from '../../sito/mano.js';
const A={};
// un tubo: la stessa linea in ombra e, più stretta e verso il sole, in luce
const tubo=(d,t,w,q=.6)=>tr(d,T[t][1],w)+g(`translate(${f(-w*.12)} ${f(-w*.13)})`,tr(d,T[t][0],f(w*q)));
// il sole resta in alto a sinistra anche dentro un gruppo ruotato di «a» gradi
const sole=(a,x,y)=>{const c=Math.cos(a*Math.PI/180),s=Math.sin(a*Math.PI/180);return[f(x*c+y*s),f(y*c-x*s)]};
// una nuvola di tondi, con la base piatta; x,y = in basso a sinistra, larga circa 190·s
const nuvola=(x,y,s,l=4)=>vol(rr(x,y-44*s,190*s,44*s,22*s)+el(x+52*s,y-46*s,32*s)+el(x+100*s,y-62*s,42*s)+el(x+144*s,y-42*s,28*s),'bianco',{luce:[l,l]});
// la fiamma, con la base in 0,0: tre tinte una dentro l'altra
const FI='M0 0C-28 0 -40 -20 -33 -43C-29 -56 -21 -60 -21 -73Q-20 -79 -14 -75C-6 -69 -4 -62 -3 -55C4 -66 7 -78 3 -92Q2 -100 9 -96C28 -84 42 -56 37 -31C33 -10 20 0 0 0Z';

A.palaEolica=()=>{const C='M10 226C10 196 52 172 106 172C164 172 204 196 204 226Q204 233 196 233H18Q10 233 10 226Z',TO='M98 88H116L124 190Q107 198 90 190Z',PA='M-8 -8C-21 -30 -20 -66 -5 -90Q0 -98 5 -90C14 -66 15 -34 8 -8Z',Q='M-30 -104H30V-70Q0 -62 -30 -70Z';
 // la punta corallo segue la luce della pala
 const pala=a=>g(`rotate(${a})`,vol(PA,'bianco',{luce:sole(a,5,3),poi:p(Q,T.corallo[1])+g(`translate(${sole(a,-5,-3).join(' ')})`,dentro(PA,g(`translate(${sole(a,5,3).join(' ')})`,p(Q,T.corallo[0]))))}));
 return svg('4 -4 206 246',terra(107,232,98,8)+nuvola(10,164,.4,3.5)+
  vol(C,'verde',{luce:[5,9],lampo:[60,189,17,4,-16],poi:p('M96 240C120 214 160 204 214 206V240Z',T.verde[1],.45)})+su(TO,C,T.verde[3],8,4,.45)+vol(TO,'bianco',{luce:[7,0]})+
  g('translate(107 88)',[18,138,258].map(pala).join('')+vol(el(0,0,15),'oro',{luce:[3.5,3.5],lampo:[-4,-5,4,2.4,-30]}))+
  cespuglio(176,200,12)+fiore(150,212,'#FF9DC0',6)+fiore(72,217,'#FFCF3F',6)+fiore(48,208,'#fff',6))};

A.pannelloSolare=()=>{const Q=[[66,76],[228,76],[194,182],[16,182]],m=(u,v)=>{const a=Q[0].map((x,i)=>x+(Q[1][i]-x)*u),b=Q[3].map((x,i)=>x+(Q[2][i]-x)*u);return a.map((x,i)=>f(x+(b[i]-x)*v))},F=tondo(Q,12),I=tondo([m(.05,.08),m(.95,.08),m(.95,.92),m(.05,.92)],6);
 return svg('6 -10 234 246',terra(122,226,110,9)+
  g('translate(166 58)',R(12,i=>g(`rotate(${i*30+8})`,vol(tondo([[-10,-47],[10,-47],[0,-67]],4),'arancio',{luce:sole(i*30+8,2.5,2.5)}))),vol(el(0,0,43),'oro',{luce:[5,5],lampo:[-14,-20,11,6,-34]}))+
  vol('M20 218C24 204 46 208 58 204C90 198 150 198 186 204C204 206 224 204 226 218Q226 228 214 228H32Q20 228 20 218Z','verde',{luce:[4,7]})+
  tubo('M70 180V210','acciaio',15)+tubo('M160 180V210','acciaio',15)+
  g('translate(3 9)',p(F,T.acciaio[3]))+vol(F,'bianco',{luce:[4,4]})+vol(I,'mare',{luce:[-4,-4],poi:p(`M${m(.2,0)}L${m(.42,0)}L${m(.28,1)}L${m(.06,1)}Z`,T.azzurro[0])+p(`M${m(.5,0)}L${m(.57,0)}L${m(.43,1)}L${m(.36,1)}Z`,T.azzurro[0])+tr([.275,.5,.725].map(u=>`M${m(u,.05)}L${m(u,.95)}`).join('')+[.36,.64].map(v=>`M${m(.04,v)}L${m(.96,v)}`).join(''),T.vetro[0],4.4)})+
  fiore(40,217,'#FF9DC0',6)+fiore(116,215,'#fff',6)+fiore(206,216,'#FFCF3F',6))};

A.diga=()=>{const M='M24 104Q122 72 220 104C212 142 200 176 190 208H54C44 176 32 142 24 104Z',CR='M14 92Q122 56 230 92V109Q230 115 224 113Q122 81 20 113Q14 115 14 109Z',G='M96 128C104 119 140 119 148 128C150 160 158 184 170 208H74C86 184 94 160 96 128Z';
 return svg('0 16 244 214',terra(122,220,114,9)+
  // il lago alto, tenuto su dalla diga, fra due monti
  vol('M20 104C12 60 24 22 54 20C84 18 100 44 112 72V104Z','menta',{luce:[7,6],lampo:[42,36,12,5,-34]})+vol('M226 104C234 70 224 34 198 32C168 30 146 50 134 76V104Z','menta',{luce:[8,6],lampo:[184,46,11,4.6,-30]})+
  vol('M20 108C20 72 60 50 122 50S224 72 224 108Z','mare',{luce:[0,-6],poi:tr('M84 64H112M58 78H84M128 70H150',T.mare[2],5.5)})+
  vol(M,'crema',{luce:[10,0],poi:tr('M10 142Q122 108 234 142M10 174Q122 140 234 174',T.crema[1],4)})+su(CR,M,T.crema[3],2,10,.6)+vol(CR,'bianco',{luce:[4,5]})+
  p(el(122,130,37),T.crema[1])+vol(arco(91,100,62,62),'notte',{luce:[-6,-6]})+
  // la casetta di chi apre l'acqua
  vol(rr(168,56,32,32,5),'bianco',{luce:[8,0]})+vol(rr(179,65,12,14,3),'notte',{luce:[2,2]})+vol(tondo([[184,29],[210,56],[206,63],[162,63],[158,56]],[7,5,4,4,5]),'corallo',{luce:[4,4],lampo:[175,46,7,2.6,-44]})+
  vol('M4 210C-2 160 2 108 20 108C44 108 52 166 66 214H10Q4 214 4 210Z','verde',{luce:[6,6],lampo:[17,126,4.6,9,14]})+vol('M240 210C246 160 242 108 224 108C200 108 192 166 178 214H234Q240 214 240 210Z','verde',{luce:[8,5],lampo:[216,126,4.2,8,24]})+
  vol('M22 208Q122 186 222 208V214Q222 224 212 224H32Q22 224 22 214Z','mare',{luce:[0,6]})+vol(G,'azzurro',{luce:[8,0],poi:tr('M112 134C112 162 106 186 97 210M133 134C134 162 140 186 150 210','#fff',6)})+
  vol(el(76,208,13)+el(98,202,18)+el(130,203,21)+el(162,207,15)+rr(66,204,110,17,8),'bianco',{luce:[4,4]}))};

A.torreAcqua=()=>{const B='M34 66H174V122C174 146 142 158 104 158C66 158 34 146 34 122Z',TE=tondo([[104,6],[190,60],[184,76],[24,76],[18,60]],[22,10,8,8,10]),D='M104 78C112 94 124 102 124 116A20 20 0 0 1 84 116C84 102 96 94 104 78Z';
 return svg('6 -14 196 252',terra(104,229,88,8)+vol('M12 222C14 206 44 204 104 204S194 206 196 222Q196 231 186 231H22Q12 231 12 222Z','verde',{luce:[4,7]})+
  tubo('M78 146L72 212M130 146L136 212','notte',12)+tubo('M54 192L148 152M154 192L60 152','acciaio',9)+tubo('M54 138L38 218M154 138L170 218','notte',16)+
  vol(B,'corallo',{luce:[11,5],lampo:[50,102,5,17]})+su(TE,B,T.corallo[3],2,10,.5)+vol(TE,'viola',{luce:[7,7],lampo:[70,37,20,4.6,-32]})+vol(el(104,2,10),'oro',{luce:[3,3]})+
  p(el(104,116,30),T.corallo[1])+vol(el(104,115,29),'bianco',{luce:[4,4]})+g('translate(20 24) scale(.81)',vol(D,'azzurro',{luce:[4.5,4],lampo:[95,115,3,6,14]}))+
  fiore(98,218,'#FF9DC0',7)+fiore(116,223,'#FFCF3F',5.5))};

A.candela=()=>{const C=rr(62,82,64,100,14),PI='M4 190C4 176 180 176 184 190C184 212 160 224 138 224H50C28 224 4 212 4 190Z',BO=el(94,189,90,14),Fi='M0 0C-24 0 -34 -18 -30 -38C-26 -60 -4 -72 6 -98Q9 -105 13 -98C20 -78 36 -62 34 -34C32 -12 20 0 0 0Z';
 const CE='M54 100C54 82 72 76 94 76S134 82 134 100C134 108 132 112 130 116V142A8 8 0 0 1 114 142V130A7 7 0 0 0 100 130V154A9 9 0 0 1 82 154V124A5 5 0 0 0 72 124V128A8 8 0 0 1 58 128V114Q54 108 54 100Z';
 return svg('0 -42 230 274',terra(98,223,90,8)+
  tr('M178 206C218 212 230 174 204 168C186 164 178 180 184 192',T.oro[1],17)+tr('M176 203C214 208 225 173 202 167C186 164 177 179 182 190',T.oro[0],9)+
  vol(PI,'oro',{luce:[5,7],lampo:[44,209,17,4,10]})+vol(BO,'oro',{luce:[4,2]})+p(el(95,190,77,9),T.oro[3])+
  vol(C,'crema',{luce:[15,0]})+su(CE,C,T.crema[3],4,5,.6)+vol(CE,'bianco',{luce:[6,4]})+vol(rr(52,168,84,24,11),'oro',{luce:[7,6],lampo:[72,175,9,3]})+
  tr('M94 82V60',T.bruno[0],7)+g('translate(92 68) scale(1.06)',vol(Fi,'corallo',{luce:[5,2]}),g('translate(1 -3) scale(.72)',p(Fi,'#FF9A3D')),g('translate(1 -5) scale(.44)',p(Fi,'#FFE27A')))+tr('M94 72V60',T.bruno[0],7))};

A.sirena=()=>{const D='M60 164V112C60 72 86 48 122 48S184 72 184 112V164Z';
 return svg('0 -8 244 230',terra(122,212,94,8)+
  [-90,-52,-26,0,26,52,90].map((a,i)=>g(`translate(122 114) rotate(${a})`,vol(rr(-8.5,-117,17,i%2?32:39,8.5),i%2?'corallo':'sabbia',{luce:sole(a,3,3)}))).join('')+
  vol(D,'corallo',{luce:[9,4],poi:ell([122,122,45],'#FF9A85')+ell([122,122,34],'#FFB9A6')+vol(tondo([[108,132],[136,132],[142,170],[102,170]],4),'vino',{luce:[5,0]})+vol(el(122,120,23),'luce',{luce:[4,4]})+ell([114,112,8,6,-34],'#fff')})+tr('M74 112C75 90 85 75 99 67','#FFDAD0',8)+
  vol(rr(46,154,152,26,10),'acciaio',{luce:[5,6],lampo:[72,161,12,2.6]})+vol(rr(28,174,188,37,14),'notte',{luce:[5,6],lampo:[58,182,15,3]})+[62,122,182].map(x=>vol(el(x,194,7.5),'oro',{luce:[2,2]})).join(''))};

A.estintore=()=>{const C='M48 122C48 94 68 80 98 80S148 94 148 122V212Q148 226 134 226H62Q48 226 48 212Z';
 return svg('2 0 176 238',terra(92,226,82,8)+
  tubo('M84 52C40 44 24 74 24 108V166','notte',14)+vol('M14 160H34L42 200Q42 206 36 206H12Q6 206 6 200Z','notte',{luce:[7,3]})+vol(rr(10,156,28,13,5),'oro',{luce:[4,3]})+
  vol(rr(80,58,36,34,6),'oro',{luce:[8,0]})+
  vol(C,'corallo',{luce:[13,4],lampo:[66,112,5,13,18],poi:p('M40 204H160V240H40Z',T.corallo[3])+p('M40 204H137V240H40Z',T.corallo[1])})+
  vol(rr(48,130,100,56,0),'bianco',{luce:[13,0]})+g('translate(97 179) scale(.45)',vol(FI,'corallo',{luce:[6,1]}),g('translate(2 0) scale(.52)',p(FI,'#FFE27A')))+
  tubo('M104 52L166 46','notte',14)+vol('M78 40C74 32 78 26 88 24L160 8Q170 7 172 15Q173 23 164 26L112 40V54H80Z','corallo',{luce:[4,4],lampo:[112,22,14,2.6,-12]})+
  vol(rr(74,38,46,26,8),'notte',{luce:[5,4]})+vol(el(97,65,22),'oro',{luce:[3.5,3.5]})+vol(el(97,65,15.5),'bianco',{luce:[-2,-2]})+tr('M87 69A10.500 10.500 0 0 1 94 55',T.corallo[0],5)+tr('M100 55A10.500 10.500 0 0 1 107 69',T.verde[1],5)+tr('M97 66L102 60',T.notte[1],4.4))};

A.tornado=()=>{const L=['#CDBAFF','#9D81E8','#EFE8FF','#6E4FC4'],V=['#B097F7','#8267D6','#D9CBFF','#5B3DB0'];
 // una fascia di vento: un'ellisse che pende un poco, con il suo soffio chiaro
 const fascia=(x,y,a,b,q,i)=>g(`rotate(${q} ${x} ${y})`,vol(el(x,y,a,b),i%2?V:L,{luce:[a*.1+2,b*.34]}),tr(`M${f(x-a*.7)} ${f(y+b*.12)}Q${f(x-a*.3)} ${f(y+b*.5)} ${f(x+a*.24)} ${f(y+b*.46)}`,(i%2?V:L)[2],f(3+a*.04)));
 return svg('2 0 236 244',terra(112,234,72,8)+vol(el(76,224,16,11)+el(102,219,23,16)+el(134,222,20,13)+el(154,228,12,7),'iuta',{luce:[4,4]})+
  fascia(104,206,18,14,0,0)+fascia(114,184,31,17,-8,1)+fascia(128,160,44,20,6,0)+
  g('translate(196 166) rotate(16)',vol('M-22 -28H10L24 -14V28H-22Z','bianco',{luce:[4,4]})+p('M10 -28L24 -14H10Z',T.lilla[1])+tr('M-12 -8H12M-12 4H14M-12 16H6',T.azzurro[1],5))+
  fascia(124,132,60,24,-7,1)+moneta(206,98,25,14)+fascia(110,101,77,27,5,0)+
  // la casetta, strappata via dal vento
  g('translate(42 146) rotate(-18)',vol(rr(-24,-14,48,38,5),'crema',{luce:[8,0]})+su(tondo([[0,-42],[38,-12],[-38,-12]],5),rr(-24,-14,48,38,5),T.crema[3],0,8,.6)+vol(arco(-8,-2,16,26),'viola',{luce:[3,2]})+vol(tondo([[0,-46],[38,-14],[34,-5],[-34,-5],[-38,-14]],[9,6,4,4,6]),'corallo',{luce:[4,5],lampo:[-12,-28,8,3,-38]}))+
  fascia(116,67,92,30,-5,1)+g('rotate(3 124 36)',vol(el(124,36,104,29),L,{luce:[10,9]}),p(el(124,32,74,15),V[3]),dentro(el(124,32,74,15),ell([120,40,66,15],V[1])),tr('M34 40Q58 58 100 59',L[2],6)))};

A.vulcano=()=>{const K=['#A8705F','#794A41','#CB9A86','#55302A'],M='M10 212C40 186 62 132 76 92Q80 80 92 80H152Q164 80 168 92C182 132 204 186 234 212Q240 222 228 222H16Q4 222 10 212Z';
 const LA='M76 92Q80 80 92 80H152Q164 80 168 92L172 106V134A9 9 0 0 1 154 134V128A8 8 0 0 0 138 128V172A12 12 0 0 1 114 172V136A8 8 0 0 0 98 136V148A9.500 9.500 0 0 1 79 148V118Q72 110 76 92Z';
 return svg('0 -18 244 248',terra(122,220,116,9)+vol(el(120,62,12)+el(136,42,15),'bianco',{luce:[3,3]})+nuvola(112,44,.57,3)+
  g('translate(72 50)',vol(el(0,0,11),'corallo',{luce:[3,3]}))+g('translate(94 22)',vol(el(0,0,8),'sabbia',{luce:[2,2]}))+
  vol(M,K,{luce:[14,5],lampo:[62,152,5,17,24]})+
  su(LA,M,K[3],5,5,.6)+vol(LA,'corallo',{luce:[6,4]})+p('M118 106A6 6 0 0 1 130 106V168A6 6 0 0 1 118 168Z','#FFB03A')+p('M84 112A4.500 4.500 0 0 1 93 112V144A4.500 4.500 0 0 1 84 144Z','#FFB03A')+
  vol(el(122,84,44,13),'corallo',{luce:[3,3]})+p(el(122,85,34,8),'#FFCF3F')+
  vol('M4 218C6 204 26 206 34 210C46 200 60 206 66 214Q70 224 60 224H12Q4 224 4 218Z','verde',{luce:[4,4]})+vol('M184 216C188 204 202 204 210 210C220 204 238 206 240 218Q240 224 232 224H190Q182 224 184 216Z','verde',{luce:[4,4]})+fiore(40,214,'#FF9DC0',6))};

A.vasoRotto=()=>{const B='M50 112H186L172 206Q169 222 152 222H84Q67 222 64 206Z',O=rr(38,84,160,38,12),BU='M182 134L152 142L160 160L134 172L146 188L132 206L142 226H190V134Z',CR='M96 84L106 108L92 130L108 150L98 170';
 return svg('8 -20 238 252',terra(128,221,112,9)+
  tubo('M112 92C108 60 110 34 132 16','verde',9)+vol('M112 62C88 66 70 52 66 30C92 26 110 40 112 62Z','verde',{luce:[4,5]})+vol('M112 78C126 56 148 52 168 62C156 84 132 90 112 78Z','verde',{luce:[4,5]})+
  R(6,i=>{const a=i*60;return g(`translate(138 10) rotate(${a})`,vol(el(0,-15,10,12),'rosa',{luce:sole(a,2.5,2.5)}))})+vol(el(138,10,9.5),'oro',{luce:[2.5,2.5]})+
  vol(B,'mattone',{luce:[13,0],lampo:[76,156,5,18,-6]})+su(O,B,T.mattone[3],2,9,.6)+dentro(B,p(BU,T.mattone[3]),g('translate(5 5)',p(BU,T.bruno[0])))+
  vol(O,'mattone',{luce:[6,7],lampo:[66,93,13,3.4]})+tr(CR,T.mattone[3],5)+
  vol('M120 222C124 206 134 200 142 192C148 172 160 164 172 172C184 188 206 200 214 222Z','bruno',{luce:[5,5]})+[[160,188],[180,206],[148,208]].map(([x,y])=>ell([x,y,4],T.bruno[2])).join('')+
  g('translate(212 200) rotate(24)',p('M-20 -22L16 -26L24 16L2 24L-22 8Z',T.mattone[3]),vol(tondo([[-22,-26],[14,-28],[22,12],[0,20],[-24,4]],4),'mattone',{luce:[4,4],lampo:[-8,-16,6,3]})))};

A.trappola=()=>{const Q=[[48,112],[242,112],[206,208],[8,208]],m=(u,v)=>{const a=Q[0].map((x,i)=>x+(Q[1][i]-x)*u),b=Q[3].map((x,i)=>x+(Q[2][i]-x)*u);return a.map((x,i)=>f(x+(b[i]-x)*v))},F=tondo(Q,14),a=m(.45,.12),b=m(.45,.86),PI=tondo([m(.59,.2),m(.93,.2),m(.93,.86),m(.59,.86)],9);
 const L=[-62,-92],c=[a[0]+L[0],a[1]+L[1]],d=[b[0]+L[0],b[1]+L[1]],v=[(d[0]-c[0])*.24,(d[1]-c[1])*.24],P=(q,k)=>`${f(q[0]-L[0]*k)} ${f(q[1]-L[1]*k)}`;
 // la staffa è tirata indietro: basta un tocco e scatta sulla moneta
 const st=`M${a}L${P(c,.16)}Q${c} ${f(c[0]+v[0])} ${f(c[1]+v[1])}L${f(d[0]-v[0])} ${f(d[1]-v[1])}Q${d} ${P(d,.16)}L${b}`;
 return svg('2 22 248 212',terra(122,221,116,9)+g('translate(1 14)',p(F,T.legno[3]))+vol(F,'legno',{luce:[4,5],lampo:[62,119,11,2.6],poi:tr(`M${m(.07,.44)}L${m(.3,.44)}M${m(.08,.76)}L${m(.24,.76)}`,T.legno[1],5)})+
  g('translate(3 5)',p(PI,T.legno[3],.6))+vol(PI,'corallo',{luce:[4,4]})+
  // la molla: sei spire inclinate
  tr(`M${m(.45,.06)}L${m(.45,.94)}`,T.notte[1],9)+R(6,i=>{const[x,y]=m(.45,.15+i*.14);return tr(`M${f(x-12)} ${f(y+4)}L${f(x+12)} ${f(y-4)}`,T.acciaio[1],11)+tr(`M${f(x-12)} ${f(y+2.5)}L${f(x+11)} ${f(y-5.2)}`,T.acciaio[0],6.4)})+tubo(st,'notte',14)+
  g(`translate(${m(.77,.62).join(' ')})`,ell([4,2,31,9],T.corallo[3],.7))+moneta(181,127,44,-6))};

A.iceberg=()=>{const AC='M8 78q14 -9 28 0t28 0t28 0t28 0t28 0t28 0t28 0t28 0V214Q232 232 214 232H26Q8 232 8 214Z',SO=tondo([[58,72],[186,72],[210,112],[186,160],[152,190],[122,218],[90,194],[50,164],[30,116]],[4,4,12,12,10,12,12,12,12]),SU=tondo([[78,82],[90,52],[106,46],[121,18],[139,40],[148,60],[164,82]],[4,8,8,9,8,8,4]);
 return svg('2 10 236 232',terra(120,232,110,8)+vol(SU,'bianco',{luce:[0,0],poi:p('M121 14L130 46L122 58L136 90H190V0Z',T.bianco[1])+p('M88 50L106 46L101 62L90 90H60Z','#F0EBFB')})+
  p(AC,T.mare[2])+dentro(AC,g('translate(0 7)',p(AC,T.mare[0]))+g('translate(0 128)',p(AC,T.mare[1]))+
  p(SO,T.vetro[1])+dentro(SO,p('M20 60H150L166 112L128 150L122 230H0Z',T.vetro[0])+p('M58 66L92 78L82 126L34 116L20 60Z','#fff')+p('M82 126L128 150L122 230L50 166L20 114Z','#C3E4FB')+p('M150 60L166 112L220 112V60Z','#BFE0FA')))+tr('M20 100H34M206 92H220M22 148H36',T.mare[2],5)+
  g('translate(196 194)',vol('M10 0L26 -11Q29 0 26 11Z','arancio',{luce:[2,2]}),vol(el(0,0,17,12),'arancio',{luce:[3,3]}),occhio(-7,-2,.42)))};

A.canarino=()=>{const G='M26 192V118A62 62 0 0 1 150 118V192Z',fe=d=>tr(d,T.oro[1],8)+g('translate(-1.2 -.8)',tr(d,T.oro[0],4.6));
 return svg('12 0 196 248',terra(118,238,88,8)+
  // il supporto
  tubo('M186 226V52C186 4 88 -2 88 34','viola',14)+vol(rr(68,220,134,18,9),'viola',{luce:[5,6],lampo:[92,225,14,2.6]})+
  tr('M88 32V46',T.oro[1],7)+vol(el(88,52,11),'oro',{luce:[3,3]})+p(G,'#fff',.62)+
  fe('M57 72V190M119 72V190')+tubo('M34 172H142','legno',10)+
  // il canarino canta
  tr('M80 160V172M94 160V172',T.arancio[1],6)+vol('M62 146L34 166Q30 172 38 173L74 164Z','sabbia',{luce:[2,3]})+
  vol('M86 88C108 88 118 102 117 118C122 146 108 166 84 166C62 166 52 150 56 130C60 118 62 88 86 88Z',['#FFDD4F','#F0AE22','#FFF3B0','#A86E0E'],{luce:[6,5],lampo:[78,97,8,3.6,-24]})+
  vol('M58 128C74 120 92 128 92 146C84 158 62 156 58 128Z','sabbia',{luce:[3,4]})+vol('M112 104L134 113L113 122Q106 113 112 104Z','arancio',{luce:[1,4]})+occhio(99,108,.62)+ell([92,122,6,4],'#FF9D5C',.75)+
  fe(G)+vol(rr(16,184,144,20,10),'oro',{luce:[6,6],lampo:[42,189,14,2.8]}))};

A.bolla=()=>{const B='M50 78C70 64 78 14 144 14A80 80 0 0 1 144 174C98 174 76 160 50 164Z',bo=(x,y,r)=>p(el(x,y,r),T.azzurro[0])+dentro(el(x,y,r),ell([x-r*.08,y-r*.08,r*.98],T.lilla[1]),ell([x-r*.18,y-r*.2,r*.94],'#FFC6DF'),ell([x-r*.26,y-r*.3,r*.88],'#CDEBFF'))+ell([x-r*.34,y-r*.42,r*.3,r*.17,-38],'#fff');
 return svg('0 -6 224 248',terra(112,233,88,8)+bo(196,190,24)+bo(130,203,14)+
  tr('M46 160L22 208',T.corallo[1],16)+tr('M45 160L21 207',T.corallo[0],9)+tr(el(17,219,9),T.corallo[1],8)+
  g('rotate(-9 46 124)',
  // la bolla è ancora attaccata al cerchietto: i colori girano sul bordo, come nel sapone vero
  p(B,T.azzurro[0])+dentro(B,g('translate(-6 -6)',p(B,T.lilla[1])),g('translate(-18 -18)',p(B,'#FFC6DF')),g('translate(-32 -32)',p(B,'#CDEBFF'),p(rr(60,70,40,130,0),'#CDEBFF')),
   p('M94 76C96 48 118 32 144 32C126 40 113 56 109 80C105 92 94 90 94 76Z','#fff'),ell([168,40,12,7.500,14],'#fff'),tr('M150 152C180 148 199 128 201 98','#fff',6))+p(el(47,124,18,44),'#CDEBFF')+
  tr('M46 78A20 46 0 0 0 46 170',T.corallo[1],14)+tr('M46 78A20 46 0 0 1 46 170',T.corallo[1],14)+tr('M45 77A19 45 0 0 1 45 168',T.corallo[0],8)))};

A.paracadute=()=>{const x=[10,58,96,144,182,230],cu='M10 104C10 44 62 6 120 6S230 44 230 104',b=i=>`A${f((x[i+1]-x[i])/2)} 13 0 0 0 ${x[i]} 104`,TU=`${cu}${[4,3,2,1,0].map(b).join('')}Z`;
 const lati=[[10,104],[58,104],[96,104],[144,104],[182,104],[230,104]],k=[-104,-60,-26,26,60,104];
 // uno spicchio: due archi che salgono alla punta
 const sp=i=>`M120 6C${120+k[i]} 10 ${x[i]} 50 ${x[i]} 104V124H${x[i+1]}V104C${x[i+1]} 50 ${120+k[i+1]} 10 120 6Z`;
 return svg('4 -2 232 246',terra(120,236,50,7)+
  tr(lati.map(([a,c])=>`M${a} ${c}L120 176`).join(''),T.notte[0],4.4)+
  p(TU,T.corallo[1])+dentro(TU,R(5,i=>p(sp(i),i%2?T.bianco[1]:T.corallo[1]))+g('translate(-9 -7)',dentro(TU,R(5,i=>p(sp(i),i%2?'#fff':T.corallo[0]))))+ell([48,62,19,7,-54],T.corallo[2]))+
  vol(el(120,8,9),'oro',{luce:[2.5,2.5]})+
  g('rotate(-5 120 196)',vol(rr(84,164,72,62,8),['#E2A469','#B97A42','#F4C596','#8A5426'],{luce:[9,4]})+vol(rr(110,164,20,62,0),'viola',{luce:[4,0]})+vol('M120 166C108 146 88 146 88 157C88 168 106 170 120 166Z','viola',{luce:[3,3]})+vol('M120 166C132 146 152 146 152 157C152 168 134 170 120 166Z','viola',{luce:[4,3]})+vol(el(120,165,8),'viola',{luce:[2.5,2.5]})))};

A.dirupo=()=>{const FR='M8 122H150L142 146L154 166L140 190L150 220H14Q4 220 4 210V126Q4 122 8 122Z',TO='M4 126L36 74H178L162 92L168 104L150 126Z',ST='M20 116L42 84H166L154 95L159 104L147 116Z',S=tondo([[0,-46],[43,28],[-43,28]],12),s=tondo([[0,-27],[26,19],[-26,19]],6);
 return svg('0 -8 240 238',terra(120,218,114,9)+
  vol('M130 198C160 192 214 196 234 204V212Q234 220 226 220H130Z','verde',{luce:[3,6]})+
  p('M178 74L162 92L168 104L150 124L142 146L154 166L140 190L148 204C166 196 174 170 170 150Q180 132 176 110Z',T.mattone[3])+
  vol(FR,'mattone',{luce:[9,0],poi:tr('M0 152H60M98 160H150M0 188H36M66 194H150',T.mattone[1],5)})+su(TO,FR,T.mattone[3],0,8,.5)+
  vol(TO,'verde',{luce:[0,4]})+p(ST,'#666D9E')+tr('M36 100H56M78 100H100M120 100H140','#fff',6.5)+
  // il cartello, senza scritte: la scarpata e i sassi che cadono
  tubo('M72 82V20','acciaio',10)+g('translate(72 36)',g('translate(2 4)',p(S,T.corallo[3])),vol(S,'corallo',{luce:[3.5,3.5]}),p(s,'#fff'),p(tondo([[-2,-19],[2,-8],[-1,0],[4,14],[-19,14]],2),T.notte[0]),ell([9,1,4],T.notte[0]),ell([14,11,4],T.notte[0]))+
  [[186,130,10],[202,162,8],[176,174,6]].map(([x,y,r])=>vol(tondo([[x-r,y-r*.6],[x+r*.3,y-r],[x+r,y+r*.2],[x+r*.2,y+r],[x-r*.8,y+r*.7]],r*.4),'mattone',{luce:[2.5,2.5]})).join('')+cespuglio(212,207,11))};

A.montagna=()=>{const K=['#8F8BD6','#625DB0','#B9B6EE','#3F3A86'],M='M8 214C36 190 72 110 98 62Q116 30 134 62C162 112 200 188 236 214Q240 224 228 224H16Q4 224 8 214Z',D='M130 218C158 190 174 146 188 122Q199 106 210 122C220 146 224 186 234 214V220Z';
 const NE='M60 134L98 62Q116 30 134 62L170 126C160 140 152 124 142 122C132 122 132 142 120 142C108 142 110 116 98 120C88 124 84 146 60 134Z';
 return svg('0 -18 244 248',terra(122,221,116,9)+vol(D,['#B0ABEC','#8983D2'],{luce:[7,3]})+
  vol(M,K,{luce:[16,5],lampo:[62,160,5,17,28]})+dentro(M,p(NE,K[3],.45),g('translate(-1 -6)',vol(NE,'bianco',{luce:[14,3]})))+
  // il sentiero sale a tornanti fino alla cima
  `<path d="M52 210C88 204 156 208 154 188S88 182 92 164S134 156 128 138S112 104 116 74" fill="none" stroke="#FFC93C" stroke-width="8" stroke-linecap="round" stroke-dasharray="11 14"/>`+
  tr('M117 56V0',T.legno[1],9)+tr('M116 56V0',T.legno[0],5)+vol('M119 -2C136 -14 148 8 176 -4V34C148 46 136 24 119 36Z','corallo',{luce:[5,5],lampo:[134,5,7,3,10]})+vol(el(117,-4,8.5),'oro',{luce:[2,2]})+
  vol('M4 216C10 200 40 204 60 212C100 204 160 206 184 212C204 202 236 202 240 216Q240 226 230 226H14Q4 226 4 216Z','verde',{luce:[4,5]})+cespuglio(204,214,14)+cespuglio(30,214,10))};

A.onda=()=>{const W='M4 214C40 206 50 160 64 122C80 76 114 46 156 50C196 54 220 82 218 118C206 100 186 94 170 106C148 122 152 168 178 188C196 201 220 200 238 202V218Q238 230 226 230H16Q4 230 4 218Z';
 return svg('0 -18 242 256',terra(121,229,112,9)+
  vol(W,'mare',{luce:[7,5],poi:p('M190 90C140 84 118 130 130 176C138 206 170 218 240 214V196C200 204 176 196 164 172C150 146 154 112 190 100Z',T.mare[1])+tr('M44 214C76 198 74 150 92 120C102 104 114 94 130 88',T.mare[2],8)+tr('M84 218C106 202 100 166 108 142C112 130 118 122 126 116',T.azzurro[0],8)})+
  vol(el(94,78,19)+el(120,60,22)+el(152,50,24)+el(186,60,25)+el(210,86,20)+el(219,114,13),'bianco',{luce:[4,4]})+
  vol(el(224,144,7.5),'bianco',{luce:[2,2]})+vol(el(204,136,5.5),'bianco',{luce:[1.500,1.500]})+
  // la barchetta di carta, in bilico
  g('translate(130 24) rotate(-12)',vol('M0 -44L29 -3L0 5L-29 -3Z',['#FFB3A2','#FF7F68'],{luce:[0,0],poi:p('M0 -50L34 2H0Z',T.corallo[1])}),vol('M-52 -10L0 0L52 -10L32 24Q29 29 23 29H-23Q-29 29 -32 24Z','corallo',{luce:[4,3]}),p('M-52 -10L2 16L-23 29Q-29 29 -32 24Z','#FFA08D'))+
  vol(el(88,64,11)+el(104,56,13),'bianco',{luce:[3,3]})+vol(el(170,46,14)+el(188,52,12),'bianco',{luce:[3,3]})+vol('M4 218C30 206 60 222 92 214S160 206 190 214S226 214 238 208V218Q238 230 226 230H16Q4 230 4 218Z','azzurro',{luce:[0,-5]}))};

export {A};
