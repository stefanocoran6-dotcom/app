// Macchine e luoghi, disegnati con la mano di Rally.
import {T,R,f,rr,el,arco,tondo,nube,ell,p,tr,g,dentro,vol,su,terra,moneta,occhio,fiore,foglia,svg} from '../../sito/mano.js';
import {scritta} from './lettere.mjs';
const A={};
// un tubo: la stessa linea in ombra e, più stretta e verso il sole, in luce
const tubo=(d,t,w,q=.6)=>tr(d,T[t][1],w)+g(`translate(${f(-w*.12)} ${f(-w*.13)})`,tr(d,T[t][0],f(w*q)));
// una ciambella: il buco è girato al contrario, così resta vuoto davvero
const anello=(x,y,a,b,w)=>el(x,y,a,b)+`M${f(x-a+w)} ${f(y)}A${f(a-w)} ${f(b-w)} 0 1 0 ${f(x+a-w)} ${f(y)}A${f(a-w)} ${f(b-w)} 0 1 0 ${f(x-a+w)} ${f(y)}Z`;
/* ---- il telefono, uguale nei tre disegni ---- */
const FO=rr(36,12,128,216,27),VE=rr(47,24,106,192,17);
const fono=(schermo,giro=-6)=>g(`rotate(${giro} 100 120)`,p(rr(43,17,128,216,27),T.notte[3]),vol(FO,'notte',{luce:[4,4],lampo:[62,17,13,2.4]}),vol(VE,'vetro',{luce:[-5,-5],poi:p('M40 176C74 150 108 190 160 150V226H40Z','#BADCFF')+schermo}),p(rr(84,30,32,9,4.5),T.notte[1]));
// un'ombra che cade solo sul telefono, anche se il pezzo sporge
const sulFono=(giro,...x)=>g(`rotate(${giro} 100 120)`,dentro(FO,g(`rotate(${-giro} 100 120)`,...x)));
// un pezzo di mare: la cresta chiara, il corpo, le ondine. n onde larghe «w/n»
const acqua=(x,y,w,h,n,o=7)=>{const q=w/n,d=`M${x} ${y}${R(n,()=>`q${f(q/4)} ${-o} ${f(q/2)} 0t${f(q/2)} 0`)}V${y+h-16}Q${x+w} ${y+h} ${x+w-18} ${y+h}H${x+18}Q${x} ${y+h} ${x} ${y+h-16}Z`;return p(d,T.mare[2])+dentro(d,`<path d="${d}" transform="translate(0 7)" fill="${T.mare[0]}"/>`,`<path d="${d}" transform="translate(0 ${h*.66})" fill="${T.mare[1]}"/>`)};
const ruotina=(x,y,r,t='oro')=>vol(el(x,y,r),'notte',{luce:[r*.12,r*.12]})+vol(el(x,y,r*.56),t,{luce:[r*.12,r*.12]})+ell([x,y,r*.18],T[t][3]);
A.telefono=()=>svg('19 0 182 244',terra(112,232,72,8)+fono(moneta(99,94,37,4)+p(rr(66,146,66,11,5.5),'#fff')+p(rr(66,165,40,11,5.5),'#fff'))+
 sulFono(-6,ell([163,192,33],T.notte[3],.5))+vol(el(160,186,33),'verde',{luce:[4.5,4.5],lampo:[146,168,8,3.4,-38]})+tr('M146 188L156 198L176 176','#fff',10));
A.telefonoRotto=()=>{const c=[114,86],q='translate(66 178) rotate(-32)',P=[[40,30],[80,18],[128,18],[160,46],[160,98],[160,150],[128,222],[84,222],[40,170],[40,96]],k=(i,t)=>{const a=P[i%10];return[c[0]+(a[0]-c[0])*t,c[1]+(a[1]-c[1])*t]};
 return svg('14 0 178 244',terra(112,232,72,8)+fono(P.map((a,i)=>i%3?'':p(`M${c}L${a}L${P[(i+1)%10]}Z`,'#A6D3F6')).join('')+p(`M${c}L${P[4]}L${P[5]}Z`,'#BADCFF')+
  p(`M${k(1,.2)}L${k(1,.62)}L${k(2,.5)}L${k(2,.2)}Z`,T.notte[0])+p(`M${k(5,.18)}L${k(5,.5)}L${k(6,.4)}L${k(6,.12)}Z`,T.notte[0])+
  tr(P.map((a,i)=>`M${c}L${a}`).join(''),'#fff',4.4)+tr(P.map((a,i)=>(i?'L':'M')+k(i,i%2?.62:.5)).join('')+'Z','#fff',4)+ell([...c,9],'#fff'),7)+
  sulFono(7,g(q,p(rr(-46,-12,100,37,18),T.notte[3],.5)))+
  g(q,vol(rr(-50,-19,100,37,18),'pelle',{luce:[4,4],lampo:[-34,-10,7,2.6]}),vol(rr(-18,-19,36,37,3),'rosino',{luce:[3,3]}),[[-7,-7],[7,-7],[-7,7],[7,7]].map(q=>ell([...q,3.2],T.pelle[1])).join('')))};
A.zero=()=>{const C='M0 0L30 -39Q35 -45 43 -45H146Q158 -45 158 -33V33Q158 45 146 45H43Q35 45 30 39Z',q='translate(66 152) rotate(10)';
 return svg('20 0 212 244',terra(112,232,76,8)+fono(moneta(112,86,34,4))+
  sulFono(-6,g(q,g('translate(3 9)',p(C,T.notte[3],.5))),tr('M95 150C70 118 56 64 76 6',T.notte[3],8,.35))+
  g(q,g('translate(3 5)',p(C,T.oro[3])),vol(C,'oro',{luce:[4.5,5],lampo:[58,-34,13,3.4]}),ell([31,0,10],T.oro[3]),ell([31,0,6.8],T.notte[1]),scritta(98,21,'0%',60,T.notte[1]))+
  tubo('M95 156C64 124 50 64 70 8','corallo',9)+vol(rr(61,3,19,13,6),'corallo',{luce:[2.5,2.5]}))};
A.pc=()=>{const M=rr(24,8,200,142,20),S=rr(38,22,172,106,10);
 return svg('4 0 244 222',terra(126,208,114,8)+vol(tondo([[100,140],[148,140],[156,182],[92,182]],6),'acciaio',{luce:[8,0]})+su(M,tondo([[100,140],[148,140],[156,182],[92,182]],6),T.acciaio[3],0,12,.6)+vol(rr(76,172,96,14,7),'acciaio',{luce:[4,4]})+
  p(rr(24,14,200,142,20),T.azzurro[3])+vol(M,'azzurro',{luce:[4,4],lampo:[52,14,17,3]})+vol(S,'notte',{luce:[-5,-5],poi:
   [[52,30],[82,44],[112,38],[142,60],[172,76]].map(([x,h])=>p(rr(x,132-h,20,h+20,6),T.notte[2])).join('')+tubo('M52 98L86 78L114 88L150 56L184 44','menta',10,.62)+vol(tondo([[168,32],[200,33],[192,64]],5),'menta',{luce:[3,3]})})+
  vol(rr(18,184,168,27,9),'bianco',{luce:[4,5]})+R(9,i=>p(rr(28+i*16.4,190,12,6,2.5),T.lilla[1]))+p(rr(28,200,28,6,3),T.lilla[1])+p(rr(61,200,76,6,3),T.corallo[0])+p(rr(142,200,33,6,3),T.lilla[1])+
  vol(el(216,198,17,13),'corallo',{luce:[4,3],lampo:[209,192,5,2,-20]}))};
A.calcolatrice=()=>{const C=rr(26,10,152,212,26),t=(x,y,k,w=30,h=26)=>p(rr(x,y+5,w,h,9),T.viola[3])+vol(rr(x,y,w,h,9),k,{luce:[3,3.5]});
 return svg('12 0 192 244',terra(114,232,80,8)+g('rotate(-5 100 120)',p(rr(33,18,152,212,26),T.viola[3]),vol(C,'viola',{luce:[5,5],lampo:[56,17,17,3.4]}),
  p(rr(42,29,120,55,12),T.viola[3]),vol(rr(45,32,114,49,9),['#C9F7E4','#8FDDBF'],{luce:[-5,-5]}),scritta(121,73,'25',46,T.notte[1]),
  R(3,r=>R(3,c=>r===2&&c===2?'':t(43+c*41,96+r*39,c===2?'oro':r===0&&c===0?'corallo':'bianco',36,29))),t(125,174,'oro',36,29)))};
A.grafico=()=>{const Q=rr(12,36,216,146,11),I=rr(26,50,188,118,5),L='M36 148L76 116L106 134L146 88L186 68';
 return svg('2 -12 238 238',terra(122,214,104,8)+tubo('M120 24V200','legno',13)+tubo('M66 176L46 211','legno',14)+tubo('M174 176L194 211','legno',14)+
  p(rr(12,42,216,146,11),T.azzurro[3])+vol(Q,'azzurro',{luce:[4,4],lampo:[48,42,20,2.6]})+vol(I,'crema',{luce:[-5,-5],poi:tr('M26 82H214M26 112H214M26 142H214','#F6E0B8',4)+vol('M16 164L76 116L106 134L146 88L186 68L226 50V200H16Z',['#A9F5D8','#62DBAF'],{luce:[-6,-8]})})+
  vol(rr(56,178,130,15,7),'legno',{luce:[4,4],lampo:[84,183,14,2]})+
  tubo(L,'verde',14)+[[76,116],[106,134],[146,88]].map(([x,y])=>ell([x-1,y-1,5.4],'#fff')).join('')+
  tubo('M186 68V0','avorio',9)+vol('M189 0C204 -9 214 10 234 -1V40C214 51 204 32 189 41Z','corallo',{luce:[4,4],lampo:[202,8,6,2.6,10]})+vol(el(186,-2,7),'oro',{luce:[2,2]})+vol(el(186,70,12),'oro',{luce:[3,3],lampo:[182,66,3.4,2,-30]}))};
A.forbici=()=>{const mezza=(gi,m)=>g(`translate(118 96) rotate(${gi}) scale(${m} 1)`,vol('M-12 -14H11C15 20 13 72 2 116Q-3 123 -6 115C-14 78 -15 30 -12 -14Z','acciaio',{luce:[m*5,1],lampo:[-3*m-1,50,2.4,26]}),vol('M-13 14V-14C-13 -26 -24 -32 -31 -41L1 -42C4 -34 13 -30 13 -14V14Z','corallo',{luce:[m*4,3]}),vol(anello(-14,-62,28,31,14.5),'corallo',{luce:[m*4,4],lampo:[m>0?-28:0,-81,3.4,8,m>0?40:-40]}));
 const ba=(x,y,a,c)=>{const B=rr(-48,-39,96,78,9);return g(`translate(${x} ${y}) rotate(${a})`,g('translate(0 6)',p(B,T.menta[3])),vol(B,'menta',{luce:[4,5],lampo:[-26,-31,11,2.8],poi:ell([c,0,25],'#A9F5D8')+ell([-c*.62,-22,6],'#A9F5D8')}))};
 return svg('-10 5 256 218',terra(118,212,112,8)+ba(48,160,-11,48)+ba(188,160,11,-48)+mezza(-21,1)+mezza(21,-1)+vol(el(118,98,10.5),'oro',{luce:[2.6,2.6],lampo:[115,94,3,1.8,-30]}))};
A.freccia=()=>{const F=tondo([[12,66],[122,66],[122,18],[236,108],[122,198],[122,150],[12,150]],[20,8,20,20,20,8,20]),I=tondo([[30,84],[139,84],[139,56],[206,108],[139,160],[139,132],[30,132]],[10,6,10,10,10,6,10]);
 const L=[[21,75],[57,75],[93,75],[130,75],[130,42],[160,58],[192,84],[222,108],[192,132],[160,158],[130,174],[130,141],[93,141],[57,141],[21,141],[21,108]];
 return svg('4 17 238 196',terra(126,202,98,8)+g('translate(4 10)',p(F,T.corallo[3]))+vol(F,'corallo',{luce:[5,5]})+vol(I,'arancio',{luce:[-5,-5]})+
  L.map(([x,y])=>ell([x+1.4,y+1.8,8],T.corallo[3])+ell([x,y,7.4],T.luce[0])+ell([x-1.8,y-1.8,3.4],'#fff')).join(''))};
A.bivio=()=>{const PA=rr(106,24,24,196,9),S='M28 58L48 36Q53 30 61 30H156Q168 30 168 42V80Q168 92 156 92H61Q53 92 48 86L28 65Q24 61 28 58Z',D='M212 142L192 120Q187 114 179 114H80Q68 114 68 126V164Q68 176 80 176H179Q187 176 192 170L212 149Q216 145 212 142Z';
 return svg('20 -20 202 252',terra(120,220,74,8)+vol(PA,'legno',{luce:[9,0]})+
  su(S,PA,T.legno[3],2,10,.55)+su(D,PA,T.legno[3],2,10,.55)+g('rotate(-3 118 61)',g('translate(2 6)',p(S,T.menta[3])),vol(S,'menta',{luce:[4,4],lampo:[70,38,11,2.6]}),tr('M62 63H148','#fff',12))+
  g('rotate(3 118 145)',g('translate(2 6)',p(D,T.corallo[3])),vol(D,'corallo',{luce:[4,4],lampo:[96,122,11,2.6]}),tr('M88 147C98 124 110 124 120 146S142 168 152 146S170 126 180 143','#fff',12))+
  // l'uccellino che ci pensa
  g('translate(120 8)',tr('M-5 14V24M6 14V24',T.arancio[1],4.5),vol('M-34 -6L-12 -2L-16 12Q-28 8 -34 -6Z','azzurro',{luce:[2,3]}),vol(el(1,0,20,18),'azzurro',{luce:[4,4],lampo:[-7,-11,5,2.4,-26]}),vol('M17 -6L33 0L17 6Z','arancio',{luce:[1,2.5]}),occhio(9,-4,.42),vol('M-14 -2Q-2 -6 4 4Q-6 14 -14 -2Z','mare',{luce:[2,2]}))+
  vol(el(84,212,17,12)+el(152,212,20,13)+el(118,212,26,15),'verde',{luce:[4,4],lampo:[104,202,8,2.6,-14]})+fiore(84,208,'#FFCF3F',6)+fiore(150,206,'#FF9DC0',6))};
A.gara=()=>{const ped=(x,y,t)=>vol(`M${x-22} ${y}C${x-22} ${y-20} ${x-10} ${y-24} ${x-8} ${y-42}H${x+8}C${x+10} ${y-24} ${x+22} ${y-20} ${x+22} ${y}Z`,t,{luce:[5,2]})+vol(rr(x-25,y-10,50,12,6),t,{luce:[4,3]})+su(el(x,y-52,18),rr(x-13,y-42,26,10,5),T[t][3],0,6,.5)+vol(rr(x-14,y-44,28,9,4.5),t,{luce:[3,3]})+vol(el(x,y-56,18),t,{luce:[4,4],lampo:[x-6,y-64,5,2.8,-35]});
 const gr=(x,y,w,n,c)=>vol(`M${x+9} ${y}H${x+w-9}Q${x+w} ${y} ${x+w} ${y+9}V212Q${x+w} 220 ${x+w-8} 220H${x+8}Q${x} 220 ${x} 212V${y+9}Q${x} ${y} ${x+9} ${y}Z`,'viola',{luce:[6,0]})+vol(rr(x-3,y-4,w+6,17,7),'viola',{luce:[4,5],lampo:[x+18,y+1,9,2.2]})+scritta(x+w/2+2,c+3,n,46,T.viola[3])+scritta(x+w/2,c,n,46,'#FFE27A');
 return svg('2 -22 238 252',terra(124,219,114,8)+gr(12,144,74,'2',202)+gr(160,162,72,'3',208)+gr(82,104,82,'1',176)+ped(48,140,'azzurro')+ped(197,158,'menta')+ped(123,100,'corallo')+
  vol('M100 24L97 -5L110 6L123 -13L136 6L149 -5L146 24Q123 32 100 24Z','oro',{luce:[4,4],lampo:[108,14,3,5,10]})+[[97,-7],[123,-14],[149,-7]].map(([x,y])=>ell([x,y,4.6],T.oro[0])).join(''))};
A.cronometro=()=>{const C=el(110,142,86),S='#322E63';
 return svg('16 -4 194 246',terra(112,232,74,8)+g('rotate(45 110 142)',vol(rr(98,36,24,26,6),'oro',{luce:[5,0]}),vol(rr(94,28,32,16,7),'azzurro',{luce:[4,4]}))+g('rotate(-45 110 142)',vol(rr(98,36,24,26,6),'oro',{luce:[4,3]}),vol(rr(94,28,32,16,7),'azzurro',{luce:[4,4]}))+
  vol(rr(96,24,28,40,5),'oro',{luce:[8,0]})+vol(rr(84,4,52,27,10),'corallo',{luce:[5,5],lampo:[101,11,8,2.6]})+tr('M99 18V24M110 18V24M121 18V24',T.corallo[1],3.4)+
  vol(C,'oro',{luce:[102,132,84,82]})+tr('M42 120A71.500 71.500 0 0 1 79 77',T.oro[2],8)+vol(el(110,142,67),'azzurro',{luce:[-4,-4]})+vol(el(110,142,55),['#FFFDF8','#DAD2F0','#fff'],{luce:[-4,-5]})+
  p('M110 142V96A46 46 0 0 1 154.200 154.700Z','#FFD9CF')+
  R(12,i=>g(`rotate(${i*30} 110 142)`,i%3?ell([110,97,2.9],S):p(rr(106.4,91,7.2,14,3.4),S)))+
  tr('M100 139.300L148.500 152.500',T.corallo[1],10)+tr('M100 138L147.500 151',T.corallo[0],6)+vol(el(110,142,11),'oro',{luce:[3,3],lampo:[107,138,3.4,1.9,-30]}))};
A.bici=()=>{const ru=x=>p(anello(x,150,49,49,12),T.notte[3])+vol(anello(x,150,47,47,11),'notte',{luce:[2.6,2.6]})+R(4,i=>tr(`M${x} 114V186`,T.acciaio[i%2],3.6).replace('/>',` transform="rotate(${i*45} ${x} 150)"/>`))+vol(el(x,150,9),'oro',{luce:[2.4,2.4]});
 const cesto='M184 46H244L237 86Q236 92 229 92H199Q192 92 191 86Z';
 return svg('0 -8 262 212',terra(128,196,116,8)+ru(54)+ru(204)+
  tubo('M54 150L88 82H176M54 150H112L88 82M112 150L178 86','menta',13)+tubo('M204 150L174 60','menta',13)+tubo('M88 84L82 56','acciaio',9)+vol('M52 46Q50 36 62 37Q84 42 104 40Q113 40 111 47Q104 58 84 58Q58 60 52 46Z','bruno',{luce:[3,4],lampo:[66,43,7,2.2,6]})+
  tr('M112 150L98 172',T.acciaio[1],8)+vol(rr(82,168,30,11,5.5),'bruno',{luce:[3,3]})+vol(el(112,150,16),'oro',{luce:[3.6,3.6],lampo:[106,142,4.4,2.4,-30]})+ell([112,150,5],T.oro[3])+
  tubo('M174 62L169 42Q160 32 144 38','acciaio',9)+tr('M156 34.500L143 38.500',T.corallo[1],13)+tr('M155 33L142 37',T.corallo[0],9)+
  foglia(200,48,34,-34)+foglia(232,48,34,36)+[[200,26,'#FF7F68',13],[230,24,'#FFCF3F',13],[214,8,'#FF9DC0',14],[216,36,'#FFFFFF',11]].map(([x,y,k,r])=>fiore(x+1.5,y+1.5,T.vino[1],r*.98)+vol(el(x,y,r),k,{luce:[r*.2,r*.2]})+ell([x,y,r*.36],k==='#FFCF3F'?'#E09A1E':'#FFE27A')).join('')+
  vol(cesto,'iuta',{luce:[5,0],poi:tr('M180 62H248M180 77H248M201 50V92M214 50V92M227 50V92',T.iuta[1],3.6)})+vol(rr(179,42,70,12,6),'iuta',{luce:[4,4]}))};
A.auto=()=>{const C='M10 146C6 116 14 104 42 98C54 62 78 42 114 42H134C166 42 186 66 198 96C232 100 246 114 244 146Q244 164 228 164H26Q11 164 10 146Z',v=T.azzurro;
 return svg('0 -8 256 212',terra(128,194,114,8)+
  vol(rr(82,24,78,9,4.5),'acciaio',{luce:[3,3]})+tr('M92 32V42M150 32V42',T.acciaio[1],6)+vol(rr(108,-6,24,18,8),'bruno',{luce:[3,3]})+p(rr(113,0,14,14,4),T.corallo[3])+vol(rr(88,2,66,26,8),'corallo',{luce:[4,4],lampo:[102,8,7,2.2]})+p(rr(100,2,8,26,2),T.oro[0])+p(rr(134,2,8,26,2),T.oro[1])+
  vol(C,'azzurro',{luce:[4,6],lampo:[72,62,16,5,-42],poi:p('M0 142H256V170H0Z',v[1])+tr('M120 48V142M60 142H200',v[1],3.6)})+
  vol('M66 98C74 74 88 60 112 59V98Q112 98 108 98H70Q65 98 66 98Z','vetro',{luce:[-4,-4]})+vol('M128 59H136C158 60 170 76 179 98H132Q128 98 128 94Z','vetro',{luce:[-4,-4]})+tr('M84 90L98 72M146 90L156 72','#fff',6)+
  vol(rr(130,110,18,7,3.5),'bianco',{luce:[2,2]})+vol(el(229,120,11,13),'luce',{luce:[3,3],lampo:[225,114,3.4,2.4,-30]})+vol(rr(8,112,10,20,5),'corallo',{luce:[2,2]})+
  vol(rr(2,144,40,15,7.5),'bianco',{luce:[3,3]})+vol(rr(216,144,38,15,7.5),'bianco',{luce:[3,3]})+
  dentro(C,ell([68,162,35],v[3]),ell([190,162,35],v[3]))+ruotina(68,166,28,'acciaio')+ruotina(190,166,28,'acciaio'))};
A.trenino=()=>{const ru=(x,y,r)=>ell([x,y,r],T.notte[1])+ell([x-r*.08,y-r*.08,r*.9],T.notte[0])+ell([x,y,r*.55],T.oro[1])+ell([x-r*.07,y-r*.07,r*.46],T.oro[0]);
 const vag=(x,t)=>vol(el(x+12,100,11)+el(x+42,100,11),'oro',{luce:[3,3]})+moneta(x+27,91,17,-8)+vol(tondo([[x-2,102],[x+56,102],[x+51,146],[x+3,146]],8),t,{luce:[4,2]})+vol(rr(x-5,98,64,12,6),t,{luce:[3,3],lampo:[x+10,102,7,2]})+ru(x+14,153,15)+ru(x+40,153,15);
 return svg('-4 -3 262 179',terra(128,167,124,8)+tr('M20 142H150',T.bruno[1],8)+vag(4,'viola')+vag(71,'azzurro')+
  [[182,20,10],[199,12,14],[221,18,18]].map(([x,y,r])=>vol(el(x,y,r),'bianco',{luce:[r*.2,r*.2]})).join('')+vol(tondo([[205,44],[237,44],[228,66],[228,92],[212,92],[212,66]],5),'oro',{luce:[6,0]})+vol(rr(200,37,42,13,6),'oro',{luce:[4,4]})+
  vol(tondo([[228,128],[258,160],[254,166],[218,166]],6),'oro',{luce:[4,3]})+
  vol(rr(176,78,74,66,28),'corallo',{luce:[4,6],lampo:[206,87,14,3.8]})+vol(rr(222,79,12,64,3),'oro',{luce:[4,0]})+vol(el(249,110,8,11),'luce',{luce:[2,2]})+
  vol(rr(138,42,56,104,8),'menta',{luce:[6,0]})+su(rr(129,31,74,18,8),rr(138,42,56,104,8),T.menta[3],2,8,.5)+vol(rr(129,31,74,18,8),'corallo',{luce:[4,5],lampo:[150,36,11,2.6]})+vol(rr(149,60,34,36,9),'luce',{luce:[-4,-4]})+tr('M159 84L169 73','#fff',5)+
  vol(rr(134,136,110,13,6),'bruno',{luce:[3,3]})+ru(164,143,25)+ru(207,151,17)+ru(236,154,13))};
A.aereo=()=>{const F0='M-104 -18C-70 -38 -20 -50 40 -48C88 -46 114 -20 114 4C114 32 76 46 30 45C-20 44 -72 24 -108 -2Q-114 -11 -104 -18Z';
 return svg('-5 2 260 214',terra(118,206,100,8)+vol(nube(118,150,.62),'bianco',{luce:[5,5]})+
  g('translate(132 98) rotate(-14)',vol('M2 -36H50L22 -84Q18 -91 9 -91H0Q-8 -91 -6 -83Z','corallo',{luce:[4,3]}),vol('M-98 -6L-122 -62Q-125 -72 -114 -72H-98Q-91 -72 -86 -66L-46 -22Z','corallo',{luce:[5,4],lampo:[-105,-60,6,2.6,20]}),
   vol(F0,'oro',{luce:[3,8],lampo:[8,-37,26,4.4,-3],poi:p('M-130 6C-60 26 40 30 130 4V60H-130Z',T.crema[0])+p('M-130 24C-60 44 40 46 130 16V60H-130Z',T.crema[1])}),
   dentro(F0,vol('M62 -60C62 -40 62 -22 66 -14Q68 -8 76 -8H130V-60Z','notte',{luce:[-4,-4]}),tr('M80 -20L88 -34',T.vetro[1],6)),
   R(4,i=>vol(el(-52+i*28,-13,9.5),'vetro',{luce:[-2.4,-2.4]})),
   su('M-14 10H44Q50 10 46 16L-8 78Q-14 85 -24 85H-38Q-48 85 -44 75Z',F0,T.oro[3],6,3,.4),vol('M-14 10H44Q50 10 46 16L-8 78Q-14 85 -24 85H-38Q-48 85 -44 75Z','corallo',{luce:[4,5],lampo:[4,20,13,3,-4]}),vol(rr(-116,-14,46,15,7),'corallo',{luce:[4,4]}))+
  vol(nube(4,206,.82),'bianco',{luce:[6,6]}))};
A.naveCargo=()=>{const c=(x,y,t,w=40)=>vol(rr(x,y,w,27,4),t,{luce:[3,3]})+tr(R(3,i=>`M${x+w*(.27+i*.23)} ${y+8}V${y+19}`),T[t][1],3.4);
 const H='M8 118H242Q250 118 247 126L230 168Q224 182 208 182H44Q28 182 23 168L5 126Q2 118 8 118Z';
 return svg('-4 18 260 200',terra(126,207,118,8)+acqua(6,166,240,34,5,8)+
  vol(rr(204,24,20,42,5),'corallo',{luce:[5,0]})+p(rr(204,34,20,9,1),'#fff')+vol(rr(186,56,46,66,7),'bianco',{luce:[5,4]})+vol(rr(180,50,58,14,6),'azzurro',{luce:[4,4]})+[[195,74],[213,74],[195,94],[213,94]].map(([x,y])=>vol(rr(x,y,12,12,4),'notte',{luce:[-2,-2]})).join('')+
  c(20,94,'azzurro',50)+c(74,94,'oro',50)+c(128,94,'viola',50)+c(20,65,'menta',50)+c(74,65,'viola',50)+c(128,65,'corallo',50)+c(47,36,'oro',50)+c(101,36,'azzurro',50)+
  vol(H,'corallo',{luce:[4,6],lampo:[40,130,16,3],poi:p('M0 150H260V190H0Z',T.notte[0])+p('M0 146H260V154H0Z','#fff')})+vol(rr(0,114,250,12,6),'corallo',{luce:[4,4]})+[[40,138],[62,138]].map(q=>ell([...q,5],T.corallo[3])).join('')+
  acqua(0,180,252,30,6,8))};
A.barca=()=>{const H='M14 150H206Q216 150 212 160C202 186 184 200 160 200H64C38 200 20 184 9 160Q5 150 14 150Z',V='M104 20C62 52 34 92 26 126Q24 136 34 136H104Z',W='M120 6C168 34 200 84 202 124Q202 136 190 136H120Z';
 return svg('-6 -16 232 244',terra(110,216,104,8)+acqua(4,182,212,28,5,8)+tubo('M112 152V-2','legno',11)+
  vol(V,'corallo',{luce:[5,4],lampo:[70,62,5,17,40]})+vol(W,'bianco',{luce:[7,3],poi:p('M100 92H220V112H100Z',T.menta[0])+p('M192 92H220V112H197Z',T.menta[1])+p('M100 64H220V80H100Z',T.menta[0])+p('M181 64H220V80H188Z',T.menta[1])})+
  vol('M113 -10C128 -16 134 -4 150 -10V12C134 18 128 6 113 12Z','oro',{luce:[3,3]})+
  vol(H,'legno',{luce:[4,6],lampo:[52,164,18,3.4],poi:tr('M4 178H216',T.legno[1],4)})+vol(rr(2,142,216,16,8),'crema',{luce:[4,5]})+
  g('translate(172 168)',vol(el(0,0,17),'bianco',{luce:[3,3]}),vol(el(0,0,8),'legno',{luce:[-2,-2]}),tr('M0 -13V-12M0 12V13M-13 0H-12M12 0H13',T.corallo[0],8))+
  acqua(-2,192,224,26,6,8))};
A.razzo=()=>{const C='M-8 -106Q0 -113 8 -106C38 -78 48 -38 42 14Q40 34 28 40H-28Q-40 34 -42 14C-48 -38 -38 -78 -8 -106Z',a=(m)=>`M${m*34} -14C${m*62} 4 ${m*70} 32 ${m*62} 62Q${m*58} 70 ${m*51} 63C${m*44} 52 ${m*36} 46 ${m*24} 44Z`;
 return svg('16 -2 184 246',terra(108,233,82,8)+vol(el(66,204,20)+el(104,204,26)+el(146,206,20),'bianco',{luce:[5,5]})+
  g('translate(116 116) rotate(12)',vol('M-26 44C-38 74 -20 92 0 116C20 92 38 74 26 44Z','corallo',{luce:[5,2]}),vol('M-17 44C-24 68 -10 80 0 96C12 80 24 68 17 44Z','oro',{luce:[4,2]}),p('M-8 44C-10 58 -4 66 0 74C5 66 10 58 8 44Z','#FFF6C8'),
   vol(a(-1),'corallo',{luce:[4,4],lampo:[-56,24,3,9,16]}),vol(a(1),'corallo',{luce:[6,2]}),vol(rr(-26,36,52,16,6),'acciaio',{luce:[8,3]}),
   vol(C,'bianco',{luce:[11,0],poi:vol('M-60 -120H60V-60Q0 -44 -60 -60Z','corallo',{luce:[11,0],lampo:[-10,-82,4,13,24]})+p('M-60 16Q0 30 60 16V28Q0 42 -60 28Z',T.corallo[0])}),
   su(el(0,-20,25),C,T.bianco[3],4,5,.6),vol(el(0,-20,25),'oro',{luce:[4,4]}),vol(el(0,-20,17),'azzurro',{luce:[-4,-4],lampo:[-5,-27,6,3.2,-35]}),
   vol(rr(-7,14,14,46,7),'corallo',{luce:[4,2]}))+vol(el(42,221,15)+el(68,216,20)+el(98,226,13)+el(122,226,13)+el(147,217,19)+el(172,222,14),'bianco',{luce:[4,5]}))};
A.gru=()=>svg('-2 -6 250 242',terra(118,226,116,8)+
  tr('M80 12L16 54M80 12L222 56',T.notte[0],6)+vol(rr(60,50,42,150,6),'oro',{luce:[10,0],poi:tr('M66 116L92 134L66 152L92 170L66 188L92 206',T.oro[1],7)})+vol(tondo([[62,60],[98,60],[88,8],[72,8]],6),'oro',{luce:[7,0]})+vol(el(80,9,11),'corallo',{luce:[3,3],lampo:[76,5,3.4,2,-30]})+
  tr('M192 70V122',T.notte[0],6)+tr('M192 104L160 136M192 104L224 136',T.notte[0],6)+vol(el(192,103,9.5),'notte',{luce:[2.4,2.4]})+
  vol(rr(0,48,244,31,10),'oro',{luce:[5,7],lampo:[66,55,14,3],poi:tr('M114 74L128 60L142 74L156 60L170 74L184 60L198 74L212 60L226 74',T.oro[1],6)})+vol(rr(177,70,30,17,7),'notte',{luce:[3,3]})+
  vol(rr(4,68,40,50,10),'notte',{luce:[5,5],lampo:[15,75,6,2.2]})+
  vol(rr(50,68,62,56,12),'corallo',{luce:[5,5],lampo:[63,75,6,2.2]})+vol(rr(59,80,44,30,7),'vetro',{luce:[-4,-4]})+tr('M75 103L86 88','#fff',6)+
  vol(rr(140,134,104,70,9),'azzurro',{luce:[5,6],lampo:[162,143,10,2.8]})+tr('M163 156V186M182 156V186M201 156V186M220 156V186',T.azzurro[1],6.5)+
  vol(rr(34,190,94,22,8),'pietra',{luce:[4,4]})+vol(rr(18,204,126,26,9),'pietra',{luce:[5,5],lampo:[44,211,13,2.8]}));
A.pompaBenzina=()=>{const B=rr(26,14,118,196,20);
 return svg('6 4 222 234',terra(112,226,96,8)+tubo('M138 108C164 108 168 124 168 150V168C168 196 206 194 206 164V96','notte',12)+
  p(rr(32,20,118,196,20),T.corallo[3])+vol(B,'corallo',{luce:[7,5],lampo:[52,23,13,3]})+p(rr(38,34,94,58,13),T.corallo[3])+vol(rr(42,38,86,50,10),'vetro',{luce:[-5,-5]})+[[54,53,42],[54,68,60]].map(([x,y,w])=>p(rr(x,y,w,8,4),T.notte[0])).join('')+
  vol(el(85,146,37),'bianco',{luce:[4,4]})+vol('M85 116C97 132 107 143 107 154A22 22 0 0 1 63 154C63 143 73 132 85 116Z','oro',{luce:[4,2],lampo:[75,150,4,8,24]})+
  vol(rr(14,202,150,24,10),'notte',{luce:[5,5],lampo:[38,209,12,2.6]})+
  // la pistola, appesa di fianco, e la goccia che scappa
  vol('M196 104V74Q196 62 184 60L170 58Q162 57 162 50Q162 43 171 43H194Q218 45 218 70V104Z','menta',{luce:[5,4],lampo:[192,50,8,2.6,8]})+vol(rr(190,96,33,18,7),'notte',{luce:[4,3]})+tubo('M164 50L152 58','acciaio',10)+
  vol('M152 68C158 76 162 81 162 87A10 10 0 0 1 142 87C142 81 146 76 152 68Z','oro',{luce:[2.4,1.6],lampo:[148,86,2,3.6,20]}))};
A.barile=()=>{const B='M30 34V204C30 220 66 230 104 230S178 220 178 204V34Z',fa=y=>{const d=tondo([[25,y],[60,y+15],[104,y+20],[148,y+15],[183,y],[183,y+15],[148,y+30],[104,y+35],[60,y+30],[25,y+15]],[4,24,34,24,4,4,24,34,24,4]);return su(d,B,T.notte[3],0,6,.5)+vol(d,'notte',{luce:[20,4]})+tr(`M36 ${y+10}Q58 ${y+19} 84 ${y+23}`,T.notte[2],5.5)};
 return svg('8 2 206 244',terra(108,226,96,12)+p('M96 226C96 216 128 214 150 214C186 212 212 218 212 227S186 242 150 240S96 238 96 226Z',T.notte[1])+ell([184,224,12,3],T.notte[2])+
  vol(B,'notte',{luce:[24,0]})+fa(70)+fa(156)+
  vol(el(104,34,80,25),'notte',{luce:[2,3]})+vol(el(104,32,68,18),[T.notte[1],T.notte[3]],{luce:[-2,-5]})+vol(el(134,31,17,7),'oro',{luce:[2,2]})+
  vol('M104 92C124 117 141 135 141 155A37 37 0 0 1 67 155C67 135 84 117 104 92Z','oro',{luce:[7,3],lampo:[85,148,6,14,24]}))};
A.fabbrichetta=()=>{const M='M16 206V112Q16 104 23 108L76 138V112Q76 104 83 108L136 138V112Q136 104 143 108L196 138Q200 141 200 146V206Z',te=x=>vol(tondo([[x+10,128],[x+44,147],[x+44,158],[x+10,158]],5),'luce',{luce:[-3,-3]});
 return svg('-6 -2 252 238',terra(120,221,116,8)+vol(el(198,32,14)+el(178,18,18)+el(154,24,12),'bianco',{luce:[4,4]})+vol(el(130,14,7),'bianco',{luce:[2,2]})+
  vol(tondo([[180,50],[216,50],[224,208],[172,208]],5),'crema',{luce:[10,0],poi:p('M160 74H240V98H160ZM160 122H240V146H160Z',T.corallo[1])+p('M160 74H210V98H160ZM160 122H212V146H160Z',T.corallo[0])})+vol(rr(174,42,48,16,7),'corallo',{luce:[5,4]})+
  vol(rr(0,196,240,28,14),'verde',{luce:[5,5],lampo:[34,202,20,2.6]})+vol(M,'viola',{luce:[6,5]})+tr('M20 111L76 142M80 111L136 142M140 111L196 142',T.viola[3],8)+
  [36,96].map(x=>vol(rr(x-8,160,44,30,7),'bianco',{luce:[3,3]})+vol(rr(x-3,165,34,20,4),'luce',{luce:[-3,-3]})+tr(`M${x+14} 165V185`,'#fff',4.4)).join('')+
  vol(arco(150,152,38,56),'bianco',{luce:[4,4]})+vol(arco(155,158,28,50),'corallo',{luce:[4,4]})+ell([176,186,3],T.oro[0])+vol(rr(142,203,54,11,5.5),'crema',{luce:[4,4]})+
  vol(el(24,206,16)+el(42,210,11)+el(8,212,10),'verde',{luce:[4,4],lampo:[18,197,5,2.4,-28]})+fiore(226,206,'#FFCF3F',6))};
A.negozio=()=>{const M=rr(24,58,196,156,8),te=R(5,i=>`M${12+i*44} 78H${56+i*44}V108A22 22 0 0 1 ${12+i*44} 108Z`);
 return svg('-2 -2 248 232',terra(122,218,118,8)+vol(M,'crema',{luce:[7,0]})+
  vol(rr(38,122,102,68,8),'legno',{luce:[4,4]})+vol(rr(45,129,88,54,5),'vetro',{luce:[-4,-4],poi:
   vol(rr(54,155,30,30,4),'viola',{luce:[4,3]})+p('M66 155H73V185H66Z',T.oro[0])+vol(el(62,151,8,5.5)+el(77,151,8,5.5),'oro',{luce:[2,2]})+vol('M94 160H126L122 185H98Z','menta',{luce:[4,0]})+tr('M103 160V154Q110 143 117 154V160',T.menta[1],4.4)})+tr('M52 146L64 134','#fff',5)+
  vol(rr(30,186,118,14,6),'legno',{luce:[4,4]})+
  vol(rr(156,120,52,94,8),'bianco',{luce:[4,4]})+vol(rr(162,126,40,88,6),'azzurro',{luce:[5,5]})+vol(rr(169,134,26,38,5),'vetro',{luce:[-3,-3]})+tr('M177 160L186 146','#fff',4.6)+ell([194,186,4],T.oro[0])+
  su(te,M,T.crema[3],3,10,.6)+R(5,i=>vol(`M${12+i*44} 72H${56+i*44}V108A22 22 0 0 1 ${12+i*44} 108Z`,i%2?'bianco':'corallo',{luce:[5,5]}))+
  vol(rr(6,58,232,20,8),'corallo',{luce:[5,5],lampo:[40,64,18,2.6]})+
  vol(rr(74,6,96,58,14),'legno',{luce:[4,4]})+vol(rr(81,13,82,44,9),'crema',{luce:[-4,-4]})+moneta(122,34,18)+
  // il gatto sul tetto
  tubo('M214 56C232 50 236 36 226 26','arancio',9)+vol('M178 60C176 40 188 34 200 34C214 36 220 48 219 60Z','arancio',{luce:[5,3]})+vol('M176 40L175 18Q176 14 180 17L187 23H197L204 17Q208 14 209 18V40Q206 48 192 48Q179 48 176 40Z','arancio',{luce:[4,3]})+occhio(185,33,.38)+occhio(200,33,.38)+ell([192.500,40,3,2.2],T.vino[1])+
  vol(rr(146,206,72,14,7),'pietra',{luce:[4,4]})+vol(el(28,204,17)+el(46,209,11)+el(12,210,12),'verde',{luce:[4,4],lampo:[21,194,5,2.4,-28]}))};
A.banchetto=()=>{const n=6,w=39,te=(y)=>i=>`M${3+i*w} ${y}H${3+(i+1)*w}V74A${w/2} ${w/2} 0 0 1 ${3+i*w} 74Z`,CO=rr(18,144,204,74,7);
 const fr=(x,y,t,r=12)=>vol(el(x,y,r),t,{luce:[3,3],lampo:[x-4,y-5,3,1.8,-30]});
 const ca=(x,t,l)=>[[14,120],[36,118],[58,120],[25,108],[47,107]].map(([a,b])=>fr(x+a,b,t)+(l?tr(`M${x+a} ${b-10}l3 -5`,T.verde[1],4):'')).join('')+vol(rr(x,122,72,26,5),'iuta',{luce:[4,4]})+tr(`M${x+8} 136H${x+62}`,T.iuta[1],4);
 return svg('-6 4 252 229',terra(120,221,114,8)+vol(rr(20,50,15,110,6),'legno',{luce:[5,0]})+vol(rr(205,50,15,110,6),'legno',{luce:[5,0]})+
  ca(42,'corallo',1)+ca(126,'arancio')+vol(CO,'legno',{luce:[6,0],poi:tr('M10 170H230M10 194H230',T.legno[1],4)})+su(rr(8,140,224,17,7),CO,T.legno[3],0,8,.45)+vol(rr(8,140,224,17,7),'legno',{luce:[4,5],lampo:[36,146,16,2.4]})+
  R(n,i=>vol(te(24)(i),i%2?'bianco':'verde',{luce:[5,6]}))+vol(rr(-1,10,242,20,9),'verde',{luce:[5,5],lampo:[34,16,18,2.6]})+
  g('rotate(-5 88 190)',p(rr(55,166,72,50,7),T.legno[3]),vol(rr(52,162,72,50,7),'crema',{luce:[3,3]}),vol(rr(58,168,60,38,4),'notte',{luce:[-3,-3]}),tr('M82 181A8.500 8.500 0 1 0 82 194',T.oro[0],5),tr('M92 182H108M92 193H103','#fff',5)))};
A.banca=()=>{const FR=tondo([[120,8],[240,82],[240,96],[0,96],[0,82]],[22,8,5,5,8]),MU=rr(18,92,204,104,5);
 const co=x=>su(rr(x,96,26,96,5),MU,T.lilla[3],7,2,.45)+vol(rr(x,96,26,96,5),'avorio',{luce:[8,0]})+vol(rr(x-5,94,36,14,6),'avorio',{luce:[4,4]})+vol(rr(x-5,180,36,14,6),'avorio',{luce:[4,4]});
 return svg('-10 6 260 230',terra(120,226,120,8)+vol(MU,'lilla',{luce:[-8,-14]})+vol(arco(98,122,44,74),'viola',{luce:[-4,-4]})+vol(arco(103,128,34,68),'notte',{luce:[4,4]})+tr('M120 130V194',T.notte[1],4)+ell([114,166,3.4],T.oro[0])+ell([126,166,3.4],T.oro[0])+
  co(24)+co(66)+co(148)+co(190)+
  vol(rr(10,192,220,16,6),'avorio',{luce:[5,5]})+vol(rr(0,206,240,20,7),'avorio',{luce:[5,5],lampo:[34,212,18,2.4]})+vol(tondo([[98,192],[142,192],[152,226],[88,226]],3),'corallo',{luce:[5,0],poi:tr('M92 207H148',T.corallo[1],4)})+
  su(rr(-4,82,248,18,8),MU,T.lilla[3],3,9,.5)+vol(FR,'viola',{luce:[4,5],lampo:[62,51,24,4,-31.500]})+vol(tondo([[120,26],[200,76],[40,76]],8),T.viola[1],{luce:[-3,-4]})+vol(rr(-4,82,248,18,8),'viola',{luce:[5,5],lampo:[30,88,16,2.4]})+moneta(119,56,22))};
A.ruota=()=>{const X=120,Y=108,K=['oro','menta','viola'];
 const cab=(a,t)=>{const x=X+82*Math.sin(a),y=Y-82*Math.cos(a)+8;return tr(`M${f(x)} ${f(y-30)}V${f(y-16)}`,T.azzurro[1],7)+p(rr(x-18,y-12,36,16,2),'#DDF3FF')+tr(`M${f(x)} ${f(y-10)}V${f(y+2)}`,'#fff',5)+vol(`M${f(x-23)} ${f(y+1)}H${f(x+23)}V${f(y+10)}Q${f(x+21)} ${f(y+27)} ${f(x)} ${f(y+27)}Q${f(x-21)} ${f(y+27)} ${f(x-23)} ${f(y+10)}Z`,t,{luce:[4,4]})+vol(`M${f(x-26)} ${f(y-9)}Q${f(x-22)} ${f(y-28)} ${f(x)} ${f(y-28)}Q${f(x+22)} ${f(y-28)} ${f(x+26)} ${f(y-9)}Z`,t,{luce:[4,4],lampo:[x-9,y-20,6,2.4,-24]})};
 return svg('12 -10 216 250',terra(120,229,96,8)+
  R(3,i=>`<g transform="rotate(${i*60} ${X} ${Y})">${tubo(`M${X} ${Y-78}V${Y+78}`,'azzurro',8)}</g>`)+vol(anello(X,Y,86,86,13),'azzurro',{luce:[3,3]})+
  tubo(`M${X-4} ${Y+8}L70 220`,'corallo',15)+tubo(`M${X+4} ${Y+8}L170 220`,'corallo',15)+
  R(6,i=>cab(i*Math.PI/3,K[i%3]))+vol(rr(40,212,160,19,9),'corallo',{luce:[5,5],lampo:[72,217,14,2.4]})+moneta(X,Y,26))};
A.montagneRusse=()=>{const a=[54,46],b=[88,40],c=[108,224],e=[166,224],B=`M8 212C26 204 22 50 ${a}C${b} ${c} ${e}C190 224 220 224 238 198C258 164 242 122 210 122C178 122 162 164 182 198C198 222 226 228 260 220`;
 // un punto della discesa: dove sta, e quanto pende
 const giu=t=>{const u=1-t,q=i=>u*u*u*a[i]+3*u*u*t*b[i]+3*u*t*t*c[i]+t*t*t*e[i],d=i=>3*u*u*(b[i]-a[i])+6*u*t*(c[i]-b[i])+3*t*t*(e[i]-c[i]);return[q(0),q(1),Math.atan2(d(1),d(0))*180/Math.PI]};
 const v=(t,k)=>{const[x,y,q]=giu(t);return g(`translate(${f(x)} ${f(y)}) rotate(${f(q)})`,moneta(1,-46,17,-q),vol('M-24 -37H24V-16Q24 -5 13 -5H-13Q-24 -5 -24 -16Z',k,{luce:[1,6]}),vol(rr(-27,-42,54,13,6),k,{luce:[1,5]}))};
 const palo=(x,y)=>vol(rr(x-7,y,14,242-y,5),'legno',{luce:[5,0]});
 return svg('-6 12 278 242',terra(132,246,126,7)+tr('M30 190L54 150L92 190M30 232L54 196L92 232',T.legno[1],8)+palo(29,130)+palo(54,52)+palo(92,130)+palo(210,128)+
  tr(B,T.corallo[3],23)+g('translate(-1.500 -2.500)',tr(B,T.corallo[0],17))+tr(B,'#FFE27A',5.6)+
  v(.19,'viola')+v(.45,'menta')+v(.67,'azzurro')+
  vol(rr(-2,232,268,18,9),'verde',{luce:[5,5],lampo:[40,237,18,2.4]}))};
A.ponte=()=>{const D='M0 118C50 60 90 44 128 44S206 60 256 118V146C236 146 226 150 218 160C196 118 164 104 128 104S60 118 38 160C30 150 20 146 0 146Z',h=x=>{const t=(x-128)/128;return 44+74*Math.pow(Math.abs(t),1.75)};
 const xs=[56,92,128,164,200];
 return svg('-4 -6 264 214',terra(128,198,122,8)+acqua(4,152,248,44,7,6)+
  ell([128,176,62,5],T.mare[1])+
  g('translate(120 158)',vol('M-26 0C-30 -10 -34 -14 -36 -20C-24 -18 -14 -20 -6 -14L22 -10C34 -6 30 14 14 16H-10C-20 16 -26 8 -26 0Z','oro',{luce:[3,4]}),vol('M36 -24L50 -20L36 -14Z','arancio',{luce:[1,2]}),vol(el(24,-22,16),'oro',{luce:[3,3],lampo:[18,-30,4,2,-30]}),occhio(28,-24,.42),vol('M-16 -8Q-2 -12 8 -4Q-2 10 -14 4Z','sabbia',{luce:[2,2]}))+
  tr('M4 116C52 58 92 42 128 42S204 58 252 116',T.corallo[1],9)+ // il parapetto dietro resta basso
  vol(D,'corallo',{luce:[4,8],lampo:[70,72,16,3.4,-30],poi:tr('M40 164C62 122 92 110 128 110S194 122 216 164',T.corallo[3],9)+tr('M4 126C52 70 92 56 128 56S204 70 252 126',T.corallo[1],4)})+
  [-2,236].map(x=>vol(rr(x,86,22,70,7),'corallo',{luce:[6,2]})+vol(el(x+11,82,12),'oro',{luce:[3,3],lampo:[x+7,77,3.4,2,-30]})).join('')+xs.map(x=>vol(rr(x-6,h(x)-30,12,40,5),'corallo',{luce:[4,0]})).join('')+tubo('M6 96C52 46 92 20 128 20S204 46 250 96','corallo',9)+xs.map(x=>vol(el(x,h(x)-31,8),'oro',{luce:[2.4,2.4]})).join('')+
  vol('M-2 146C10 134 30 136 38 150C46 160 50 176 44 190Q42 196 34 196H12Q0 196 -2 186Z','verde',{luce:[5,5],lampo:[14,146,8,2.8,-14]})+vol('M258 146C246 134 226 136 218 150C210 160 206 176 212 190Q214 196 222 196H244Q256 196 258 186Z','verde',{luce:[6,5],lampo:[232,146,7,2.6,-10]})+fiore(16,170,'#FFCF3F',6)+fiore(236,172,'#FF9DC0',6))};
A.faro=()=>{const C=tondo([[86,82],[134,82],[148,206],[72,206]],4);
 return svg('-4 -6 228 246',terra(110,228,100,8)+
  p(tondo([[96,56],[2,22],[2,92]],8),'#FFF3B8')+p(tondo([[96,56],[2,43],[2,73]],5),'#FFE27A')+p(tondo([[124,56],[218,22],[218,92]],8),'#FFF3B8')+p(tondo([[124,56],[218,43],[218,73]],5),'#FFE27A')+
  acqua(6,196,208,30,5,7)+
  vol(C,'bianco',{luce:[11,0],poi:[[104,28],[158,28]].map(([y,h])=>p(`M60 ${y}Q110 ${y+12} 160 ${y}V${y+h}Q110 ${y+h+12} 60 ${y+h}Z`,T.corallo[1])+dentro(C,`<path d="${C}" transform="translate(-11 0)" fill="none"/>`)+`<path d="M60 ${y}Q110 ${y+12} ${y<120?125:130} ${y+8}V${y+h+8}Q110 ${y+h+12} 60 ${y+h}Z" fill="${T.corallo[0]}"/>`).join('')})+
  vol(rr(102,142,16,18,8),'notte',{luce:[-2,-2]})+
  vol(rr(90,36,40,42,6),'luce',{luce:[7,3]})+ell([108,56,11],'#FFF6C8')+tr('M97 38V76M123 38V76',T.notte[0],4.6)+
  vol('M82 40C84 18 98 8 110 8C122 8 136 18 138 40Z','corallo',{luce:[6,4],lampo:[98,24,4,8,34]})+vol(el(110,6,7),'oro',{luce:[2,2]})+vol(rr(78,34,64,11,5),'corallo',{luce:[4,4]})+
  su(rr(74,74,72,15,7),C,T.bianco[3],2,8,.6)+vol(rr(74,74,72,15,7),'notte',{luce:[4,4],lampo:[90,79,8,2]})+
  vol(tondo([[34,216],[48,182],[74,176],[92,196],[116,190],[144,178],[172,186],[188,216]],10),'pietra',{luce:[7,6],lampo:[58,186,8,2.8,-14]})+vol(tondo([[78,220],[92,200],[120,198],[138,220]],9),'pietra',{luce:[6,5]})+
  acqua(0,212,220,20,6,6))};
A.ancora=()=>{const Z='M98 68H122V186H98Z',c1='M112 40C146 52 196 20 202 50C206 72 176 96 124 116',c2='M178 92C146 112 116 116 92 130C62 148 70 170 96 166C128 160 128 178 150 170';
 const corda=d=>tubo(d,'iuta',14)+`<path d="${d}" fill="none" stroke="${T.iuta[1]}" stroke-width="13" stroke-dasharray="3.500 10"/>`;
 return svg('0 -4 220 246',terra(110,230,84,8)+corda(c1)+vol(anello(110,30,27,27,13),'azzurro',{luce:[3.4,3.4],lampo:[95,15,7,3,-42]})+
  vol('M97 52H123V178C150 174 170 158 176 136L160 142Q152 144 155 136L184 96Q189 90 193 97L212 142Q215 150 206 148L196 144C190 188 156 212 120 224Q110 229 100 224C64 212 30 188 24 144L14 148Q5 150 8 142L27 97Q31 90 36 96L65 136Q68 144 60 142L44 136C50 158 70 174 97 178Z','azzurro',{luce:[6,5],lampo:[[28,116,3.4,10,18]]})+
  su(rr(56,70,108,24,12),Z,T.azzurro[3],2,8,.5)+vol(rr(56,70,108,24,12),'azzurro',{luce:[5,6],lampo:[84,77,12,2.8]})+vol(el(58,82,15),'corallo',{luce:[3.4,3.4],lampo:[53,76,4,2.2,-30]})+vol(el(162,82,15),'corallo',{luce:[3.4,3.4],lampo:[157,76,4,2.2,-30]})+corda(c2))};
export {A};
