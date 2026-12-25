// Borsa e società: le cose delle lezioni sui mercati.
import {T,R,f,rr,el,arco,tondo,ell,p,tr,g,dentro,vol,su,terra,moneta,taglio,banconota,occhio,tinta,cespuglio,svg} from '../../sito/mano.js';
const A={};
/* i pezzi di questo gruppo: un tubo cicciotto, un tamburo visto un po' dall'alto, una spunta */
const tubo=(d,t,w,q=.62)=>tr(d,tinta(t)[1],w)+g(`translate(${f(-w*.12)} ${f(-w*.13)})`,tr(d,tinta(t)[0],f(w*q)));
const cil=(x,y,a,b,h)=>`M${f(x-a)} ${f(y)}V${f(y+h)}A${f(a)} ${f(b)} 0 0 0 ${f(x+a)} ${f(y+h)}V${f(y)}A${f(a)} ${f(b)} 0 0 0 ${f(x-a)} ${f(y)}Z`;
const spunta=(x,y,s,k,w)=>tr(`M${f(x-s)} ${f(y)}L${f(x-s*.25)} ${f(y+s*.75)}L${f(x+s)} ${f(y-s*.75)}`,k,w);

// la testa sta in piedi sulla base tonda e il manico esce di lato: così non si confonde con «martello», che è inclinato e tutto di legno chiaro
A.martelletto=()=>{const B=cil(98,168,88,25,24),P=el(98,168,88,25),M=tondo([[118,82],[226,58],[230,82],[118,112]],[4,11,11,4]),C=rr(52,52,84,86,10);
 return svg('6 8 236 216',terra(104,208,96,10)+vol(B,'legno',{luce:[14,3]})+p(P,T.legno[2])+vol(el(98,169,77,20),'legno',{luce:[-3,-3]})+ell([98,167,60,14.500],T.oro[1])+ell([98,168.500,53,11.500],T.legno[0])+
  su(rr(46,120,96,44,14),P,T.legno[3],13,9,.6)+
  vol(M,'legno',{luce:[1,9],lampo:[176,75,18,3,-13]})+vol(el(227,69,13,17),'vino',{luce:[4,4]})+vol(tondo([[128,78],[148,73],[150,107],[128,112]],5),'oro',{luce:[2,9]})+
  vol(C,'vino',{luce:[20,0],lampo:[68,94,5.500,17,0]})+su(rr(46,16,96,40,14),C,T.vino[3],2,11,.6)+
  vol(rr(48,52,92,13,6),'oro',{luce:[12,4]})+vol(rr(48,124,92,13,6),'oro',{luce:[12,4]})+
  vol(rr(44,18,100,38,14),'vino',{luce:[12,7],lampo:[72,27,17,4]})+vol(rr(44,134,100,38,14),'vino',{luce:[12,7],lampo:[66,142,11,3.400]}))};

A.urna=()=>{const B=rr(24,112,184,118,16),C=tondo([[52,82],[180,82],[212,122],[20,122]],[12,12,9,9]);
 const S=rr(-46,-104,92,120,9);
 return svg('10 -18 212 258',terra(116,229,104,9)+p(rr(30,220,172,16,7),T.corallo[3])+vol(B,'corallo',{luce:[14,7]})+
  p(C,T.corallo[2])+su(rr(20,116,192,10,5),B,T.corallo[3],2,9,.55)+vol(rr(16,112,200,18,8),'corallo',{luce:[6,6],lampo:[46,117,16,2.600]})+
  vol(rr(62,92,108,14,7),[T.vino[1],T.vino[3]],{luce:[0,-5]})+
  dentro('M-20 -40H260V99H-20Z',g('translate(116 90) rotate(-5)',vol(S,'bianco',{luce:[7,6]}),p(rr(-31,-88,34,34,8),T.viola[1]),p(rr(-26,-83,24,24,4.500),'#fff'),spunta(-13,-72,13,T.menta[1],9),p(rr(13,-84,22,9,4.500),T.lilla[1]),p(rr(13,-68,22,9,4.500),T.lilla[1]),p(rr(-31,-42,64,9,4.500),T.lilla[1]),p(rr(-31,-24,44,9,4.500),T.lilla[1])))+p(rr(66,97,100,5,2.500),T.vino[3],.4)+
  su(rr(90,146,52,56,14),B,T.corallo[3],5,5,.55)+tr('M103 156V146A13 13 0 0 1 129 146V156',T.oro[1],9)+tr('M102 155V145A13 13 0 0 1 126 139',T.oro[0],5)+vol(rr(90,154,52,46,12),'oro',{luce:[6,6],lampo:[104,162,8,2.800,-10]})+ell([116,173,6.500],T.oro[3])+tr('M116 174V186',T.oro[3],6))};

/* un titolo di carta di una volta: bordo inciso, la fabbrichetta nel medaglione, la coccarda */
A.certificato=()=>{const F=rr(8,14,240,172,12),Q=rr(24,30,208,140,10),v=(x,y,a,b)=>g(`translate(${x} ${y}) scale(${a} ${b})`,p(el(0,0,17),T.crema[0]),tr('M-2 12A12 12 0 1 1 11 2Q11 9 4 9A6 6 0 1 1 5 -2',T.menta[1],5));
 const pet=R(12,i=>{const a=i*Math.PI/6;return el(196+25*Math.cos(a),142+25*Math.sin(a),9.500)});
 return svg('0 -2 258 222',terra(132,205,112,9)+g('rotate(-4 128 100)',p(rr(11,19,240,172,12),T.crema[3])+vol(F,'crema',{luce:[6,6]})+
   tr(Q,T.menta[1],15)+tr(Q,T.menta[0],10)+R(9,i=>ell([48+i*20,30,3.600],'#fff')+(i<6?ell([48+i*20,170,3.600],'#fff'):''))+R(5,i=>ell([24,60+i*20,3.600],'#fff')+(i<3?ell([232,60+i*20,3.600],'#fff'):''))+
   v(24,30,1,1)+v(232,30,-1,1)+v(24,170,1,-1)+
   p(rr(66,48,124,13,6.500),T.viola[1])+
   vol(el(90,105,34,29),'vetro',{luce:[-4,-4],poi:p('M66 136V104L80 96V104L94 96V104L108 96V136Z',T.corallo[0])+p(rr(98,80,11,30,3),T.corallo[1])+ell([98,82,9,6],'#fff')+ell([88,77,6,4],'#fff')+p('M50 122H130V140H50Z',T.menta[1])})+
   tr(el(90,105,34,29),T.oro[1],5)+
   [[142,86,56],[142,102,56],[142,118,26],[60,146,84]].map(([x,y,w])=>p(rr(x,y,w,8,4),T.crema[3])).join('')+
   p(pet,T.crema[1])+
   vol('M182 152L168 208L186 200L198 214L206 156Z','corallo',{luce:[6,2]})+vol('M210 152L228 204L211 200L200 214L188 156Z','corallo',{luce:[7,3]})+
   vol(pet+el(196,142,27),'corallo',{luce:[4,4]})+vol(el(196,142,21),'crema',{luce:[3,3]})+tr('M202.500 135.500A9.500 9.500 0 1 0 202.500 148.500',T.corallo[1],6)))};

A.sbarra=()=>{const L=rr(4,86,236,40,19),C=rr(24,62,78,130,18),D=el(170,106,43);
 return svg('-2 -6 248 220',terra(120,204,112,9)+
  vol(rr(208,122,22,74,7),'notte',{luce:[8,0]})+vol(rr(196,186,46,20,9),'notte',{luce:[5,5]})+
  [[63,8,63,1],[28,22,21,16],[98,22,105,16]].map(([a,b,c,d])=>tr(`M${a} ${b}L${c} ${d}`,T.arancio[0],8)).join('')+
  vol('M39 60V44A24 24 0 0 1 87 44V60Z','corallo',{luce:[8,5],lampo:[53,38,5.500,10,18]})+
  vol(C,'azzurro',{luce:[14,5],lampo:[42,76,8,3]})+vol(rr(30,52,66,18,8),'notte',{luce:[6,6]})+vol(rr(12,182,102,24,11),'notte',{luce:[7,7],lampo:[36,189,12,2.600]})+
  su(L,C,T.azzurro[3],3,11,.6)+dentro(L,p(L,'#fff')+p('M0 113H262V130H0Z',T.bianco[1])+R(5,i=>{const d=`M${2+i*52} 84H${29+i*52}L${13+i*52} 128H${i*52-14}Z`;return p(d,T.corallo[0])+dentro(d,p('M0 113H262V130H0Z',T.corallo[1]))}))+
  vol(el(63,106,16),'oro',{luce:[4.500,4.500],lampo:[58,100,5,3,-30]})+
  su(D,L,T.corallo[3],7,3,.5)+vol(D,'bianco',{luce:[6,6]})+vol(el(169,105,34),'corallo',{luce:[6,6],lampo:[151,86,9,4.600,-42]})+p(rr(147,98,44,15,5),'#fff'))};

A.semaforo=()=>{const B=rr(48,34,104,172,30);
 const luce=(y,t,on)=>{const D=el(100,y,on?24:22);return p(el(on?100:101,on?y+1:y+2,on?28.500:25.500),on?T.arancio[0]:T.notte[3])+(on?vol(D,['#FFEFA0','#FFD23F','#fff'],{luce:[4,4],lampo:[91,y-9,9,5,-35]}):vol(D,t,{luce:[-5,-5]})+ell([92,y-9,6,3.200,-35],t[0]==='#9C4040'?'#BD5F5A':'#4C916D'))+tr(`M${on?73:74} ${y-7}A28 28 0 0 1 ${on?127:126} ${y-7}`,T.notte[1],10)+tr(`M73 ${y-9}A28 28 0 0 1 119 ${y-23}`,T.notte[2],5)};
 const ala=(y,s)=>vol(s<0?`M52 ${y-20}H28Q20 ${y-20} 23 ${y-12}L34 ${y+10}Q36 ${y+14} 42 ${y+14}H52Z`:`M148 ${y-20}H172Q180 ${y-20} 177 ${y-12}L166 ${y+10}Q164 ${y+14} 158 ${y+14}H148Z`,'notte',{luce:[4,5]});
 return svg('10 -16 180 252',terra(102,226,58,8)+vol(rr(88,196,24,30,6),'acciaio',{luce:[9,0]})+vol(rr(62,212,76,18,9),'acciaio',{luce:[5,5]})+
  [70,120,170].map(y=>ala(y,-1)+ala(y,1)).join('')+
  vol(B,'notte',{luce:[7,6],lampo:[72,43,14,3.400]})+luce(72,['#9C4040','#75303A'])+luce(120,'',1)+luce(168,['#2F6E50','#215240'])+
  // l'uccellino che aspetta il verde
  g('translate(104 36)',tr('M-5 0V-8M5 0V-8',T.arancio[3],4),p('M18 -22L40 -34L34 -14L18 -10Z',T.corallo[1]),vol('M-24 -28C-24 -44 -14 -50 -4 -50C10 -50 12 -38 20 -30C30 -20 18 -3 0 -4C-16 -4 -24 -14 -24 -28Z','corallo',{luce:[4,5]}),p('M-20 -34L-36 -28L-20 -24Z',T.oro[0]),occhio(-9,-34,.52),p('M2 -24C10 -30 22 -26 24 -16C16 -8 4 -10 2 -24Z',T.corallo[1])))};

A.fischietto=()=>{const O=[142,140],B=`M22 70H190Q204 70 204 84V140A62 62 0 1 1 82 122Q84 114 74 114H22Q10 114 10 102V82Q10 70 22 70Z`;
 return svg('0 -4 246 222',terra(140,206,84,9)+
  tr('M208 92C196 56 118 44 112 22C108 0 190 -2 222 22C250 44 238 78 212 90',T.corallo[1],13)+g('translate(-1.500 -1.700)',tr('M208 92C196 56 118 44 112 22C108 0 190 -2 222 22C250 44 238 78 212 90',T.corallo[0],8))+
  tr(el(208,98,13),T.acciaio[1],8)+g('translate(-1 -1)',tr(el(208,98,13),T.acciaio[0],4.500))+
  p(B.replace(/^/,''),T.oro[3])+g('translate(0 -4)',vol(B,'oro',{luce:[8,8],lampo:[42,80,20,4]})+
   p(tondo([[84,66],[122,66],[116,92],[96,92]],5),T.oro[3])+
   p(el(143,137,41),T.oro[1])+vol(el(143,137,36),'arancio',{luce:[5,5]})+moneta(143,137,25)+tr('M26 104V84',T.oro[1],6)+tr('M40 104V84',T.oro[1],6))+
  tr('M78 50L66 28M54 56L32 40',T.viola[0],9))};
/* entra un foglio, ne esce uno identico: lo stesso disegno, chiamato due volte */
A.fotocopiatrice=()=>{const F=rr(-50,-46,100,92,7),B=rr(16,92,212,136,20),fo=vol(F,'bianco',{luce:[6,5]})+p(rr(-38,-36,40,8,4),T.viola[1])+[[-36,20],[-16,32],[4,26],[24,46]].map(([x,h],i)=>p(rr(x,36-h,13,h,3.500),i===3?T.menta[1]:T.menta[0])).join('')+tr('M-32 0L-10 -11L10 -5L32 -25',T.corallo[0],6);
 return svg('6 -10 232 252',terra(122,229,110,9)+
  vol(tondo([[52,34],[192,34],[204,100],[40,100]],10),'acciaio',{luce:[6,6]})+dentro('M-20 -40H260V84H-20Z',g('translate(122 40) rotate(3)',fo))+
  vol(B,'viola',{luce:[12,8]})+p('M24 122H216',T.viola[1])+vol(rr(8,78,228,34,14),'lilla',{luce:[8,8],lampo:[42,86,18,3.200]})+p(rr(60,80,124,8,4),T.viola[3])+
  p(rr(18,118,208,7,0),T.viola[1])+
  vol(rr(28,130,30,22,7),'notte',{luce:[-3,-3]})+ell([43,141,5],T.menta[0])+vol(el(199,142,12),'corallo',{luce:[3.500,3.500],lampo:[195,138,3.600,2.200,-30]})+
  p(rr(62,130,120,18,8),T.viola[3])+su(rr(74,140,98,92,7),B,T.viola[3],7,3,.55)+dentro('M-20 140H260V260H-20Z',g('translate(122 188) rotate(-3)',fo))+p(rr(68,138,108,5,2.500),T.viola[3])+
  vol(rr(34,218,28,12,5),'notte',{luce:[4,3]})+vol(rr(184,218,28,12,5),'notte',{luce:[4,3]}))};

A.registratoreCassa=()=>{const B='M36 176C36 138 58 128 62 90H178C182 128 204 138 204 176Z',V=rr(58,24,124,64,20);
 const ta=(x,y,t)=>p(el(x+1.500,y+5,13),T.menta[3])+p(el(x,y,13),T[t][1])+p(el(x-1.500,y-1.800,11),T[t][0]);
 const X=[[84,106,['bianco','bianco','corallo']],[76,137,['bianco','bianco','bianco','oro']]];
 return svg('-2 -8 248 250',terra(122,231,118,9)+
  // lo scontrino esce da dietro e si arriccia
  vol('M20 -2Q26 6 32 -2Q38 6 44 -2Q50 6 56 -2Q62 6 68 -2V84H20Z','bianco',{luce:[5,0]})+[[14,26],[31,17],[48,24]].map(([y,w],i)=>p(rr(30,y,w,8,4),i===2?T.corallo[0]:T.lilla[1])).join('')+vol(rr(12,68,54,22,9),'oro',{luce:[5,5]})+
  vol(rr(172,108,54,16,7),'oro',{luce:[4,5]})+vol(rr(212,66,18,56,8),'oro',{luce:[7,3]})+vol(el(221,62,15),'corallo',{luce:[4,4],lampo:[216,56,4.600,2.800,-30]})+
  vol(B,'menta',{luce:[13,4],lampo:[60,142,4,13,28]})+su(V,B,T.menta[3],3,8,.55)+
  vol(rr(82,80,76,14,4),'oro',{luce:[8,0]})+vol(V,'oro',{luce:[7,7],lampo:[84,31,16,3]})+vol(rr(70,36,100,40,12),'notte',{luce:[-4,-4]})+[88,152].map(x=>p(rr(x-9,52,18,8,4),T.menta[0])).join('')+moneta(120,56,16)+
  X.map(([x,y,c])=>c.map((t,i)=>ta(x+i*(120-x)*2/(c.length-1),y,t)).join('')).join('')+vol(rr(82,154,76,13,6.500),'bianco',{luce:[4,4]})+
  vol(rr(20,172,200,54,10),'legno',{luce:[8,0]})+vol(rr(24,168,192,16,8),'legno',{luce:[6,6]})+
  p(tondo([[34,188],[206,188],[222,210],[18,210]],5),T.bruno[3])+moneta(66,196,19,-14)+taglio(94,194,44,13)+taglio(98,184,44,13)+moneta(172,196,19,10)+
  vol(rr(8,204,228,30,10),'legno',{luce:[7,7],lampo:[40,211,20,3]})+vol(rr(100,213,44,12,6),'oro',{luce:[4,4]}))};

A.poltrona=()=>{const S='M48 30Q50 8 74 5Q104 1 134 5Q158 8 160 30L168 132Q169 154 148 154H60Q39 154 40 132Z',U=rr(32,136,144,40,18),cu=rr(66,14,76,36,15);
 const br=(d,x)=>tubo(d,'acciaio',14)+vol(rr(x,98,42,22,11),'notte',{luce:[5,6],lampo:[x+14,105,8,2.400]});
 const ro=(x,y)=>vol(el(x,y,11),'notte',{luce:[3,3]})+ell([x-.5,y-.5,4],T.acciaio[0]);
 return svg('4 -2 200 252',terra(104,238,86,8)+
  tubo('M104 206L70 224M104 206L138 224',['#64739A','#4A5880'],12)+vol(rr(92,168,24,42,6),'acciaio',{luce:[10,0]})+tubo('M104 206L32 218M104 206L176 218M104 204V222','acciaio',15)+ro(30,228)+ro(178,228)+ro(68,230)+ro(140,230)+ro(104,233)+
  tubo('M26 110V146Q26 162 44 162H60','acciaio',14)+tubo('M182 110V146Q182 162 164 162H150','acciaio',14)+
  vol(S,'viola',{luce:[11,6]})+su(cu,S,T.viola[3],3,6,.45)+vol(cu,'viola',{luce:[5,6],lampo:[88,23,13,3.400]})+
  tr('M80 62Q76 100 80 136M128 62Q132 100 128 136',T.viola[1],5.500)+[[104,76],[104,108]].map(([x,y])=>ell([x+1.500,y+2,7],T.viola[3])+ell([x,y,6.500],T.oro[0])).join('')+
  su(U,S,T.viola[3],3,-9,.45)+vol(U,'viola',{luce:[9,11],lampo:[62,146,16,3.600]})+br('M26 112V122',5)+br('M182 112V122',161))};

A.tavoloRiunioni=()=>{const P=el(130,122,122,44),fo=(x,y,a,k)=>g(`translate(${x} ${y}) rotate(${a}) skewX(-8)`,p(rr(-22,-12,48,30,4),T.legno[3],.55),p(rr(-25,-15,48,30,4),'#fff'),p(rr(-18,-9,20,6,3),T[k][1]),p(rr(-18,2,33,5.500,2.700),T.lilla[1]));
 const se=(x,y,a,t)=>g(`translate(${x} ${y}) rotate(${a})`,vol(rr(-8,40,16,40,6),'notte',{luce:[6,0]}),vol('M-30 -34Q-28 -52 -8 -54H8Q28 -52 30 -34L34 40Q34 52 22 52H-22Q-34 52 -34 40Z',t,{luce:[8,7],lampo:[-11,-43,10,3.400,-10]}),p(rr(-15,-26,30,9,4.500),tinta(t)[1]));
 return svg('2 2 256 212',terra(130,204,104,9)+
  se(54,76,-12,'corallo')+se(206,76,12,'azzurro')+se(130,60,0,'menta')+
  vol('M108 150H152L160 188H100Z','legno',{luce:[20,0]})+vol(rr(72,184,116,20,10),'legno',{luce:[6,6],lampo:[94,190,12,2.600]})+su(cil(130,122,122,44,14),'M108 150H152L160 188H100Z',T.legno[3],2,12,.6)+
  vol(cil(130,122,122,44,14),[T.legno[1],'#7E3F1F'],{luce:[12,0]})+vol(P,'legno',{luce:[4,5]})+ell([52,104,24,4.500,-24],T.legno[2])+
  fo(68,126,-8,'corallo')+fo(131,101,0,'menta')+fo(194,126,8,'mare')+
  ell([133,144,15,7],T.legno[3],.5)+vol('M116 126H144V138Q144 146 130 146Q116 146 116 138Z','oro',{luce:[7,2]})+tr('M145 130Q154 130 151 137Q148 141 143 140',T.oro[1],4.500)+p(el(130,126,14,5),T.oro[2])+p(el(130,127,10.500,3.200),T.bruno[1]))};

A.grattacielo=()=>{const fi=(x,y,c,r,dx,dy,w,h,acc,sp)=>[0,1].map(q=>p(R(c*r,i=>acc.includes(i)==q?rr(x+(i%c)*dx,y+Math.floor(i/c)*dy,w,h,3.500):''),q?T.luce[0]:sp)).join('');
 const T1=rr(18,104,74,122,8),T2=rr(74,40,86,186,9),T3=rr(150,84,72,142,8);
 return svg('4 -24 236 262',terra(122,227,112,9)+
  vol(T1,'corallo',{luce:[14,5]})+vol(rr(12,96,86,16,7),'corallo',{luce:[5,5],lampo:[32,101,9,2.400]})+fi(28,124,2,4,23,22,14,14,[1,4,7],T.corallo[3])+
  vol(T3,'menta',{luce:[14,5]})+vol(rr(144,76,84,16,7),'menta',{luce:[5,5]})+fi(171,104,2,5,22,21,14,14,[1,4,7,8],T.menta[3])+
  su(T2,T1,T.corallo[3],-6,3,.6)+su(T2,T3,T.menta[3],8,3,.6)+
  tubo('M117 24V-10','acciaio',9)+vol(el(117,-13,8),'corallo',{luce:[2.400,2.400]})+vol(rr(94,16,46,30,8),'viola',{luce:[9,4]})+
  vol(T2,'viola',{luce:[17,6]})+vol(rr(66,34,102,18,8),'viola',{luce:[6,6],lampo:[90,40,12,2.800]})+fi(86,64,3,6,23,22,15,14,[0,4,5,7,9,14],T.viola[3])+
  vol(arco(98,194,38,32),'notte',{luce:[4,4]})+tr('M117 198V226',T.oro[0],3)+su(rr(90,190,54,10,5),T2,T.viola[3],2,5,.5)+vol(rr(90,188,54,11,5),'oro',{luce:[4,4]})+
  cespuglio(48,228,15)+cespuglio(196,228,14))};

/* il microfono delle radio di una volta: capsula tonda, forcella, piedino; il puntino acceso dice «in onda» */
A.microfono=()=>{const C=rr(66,2,108,164,54),onda=(x,s)=>tr(`M${x} 26Q${x+s*18} 52 ${x} 78`,T.arancio[0],10)+tr(`M${x+s*21} 12Q${x+s*46} 52 ${x+s*21} 92`,T.arancio[0],10);
 return svg('8 -4 224 250',terra(120,232,72,9)+onda(190,1)+onda(50,-1)+
  vol(rr(109,178,22,46,6),'acciaio',{luce:[9,0]})+vol(rr(64,212,112,22,11),'notte',{luce:[7,7],lampo:[90,219,14,2.800]})+
  tubo('M58 96V122Q58 184 120 184Q182 184 182 122V96','notte',17)+
  vol(C,'acciaio',{luce:[12,8],poi:tr('M60 26H180M60 46H180M60 66H180',T.acciaio[1],7)+p('M60 100H180V170H60Z',T.corallo[1])+dentro(rr(54,-6,108,164,54),p('M60 100H180V170H60Z',T.corallo[0]))+ell([90,24,9,13,38],'#fff')})+
  tr('M120 8V80',T.acciaio[1],7)+
  vol(rr(58,82,124,24,10),'oro',{luce:[7,7],lampo:[84,88,14,2.800]})+
  p(el(121,134,14),T.corallo[3])+vol(el(120,133,11.500),'luce',{luce:[3,3],lampo:[116,129,4,2.200,-30]}))};
A.telefonoFisso=()=>{const B='M56 104Q62 80 86 78H154Q178 80 184 104L216 190Q224 218 198 218H42Q16 218 24 190Z',D=el(120,150,54);
 const cor='M18 66C18 42 52 34 72 32Q120 24 168 32C188 34 222 42 222 66V78Q222 92 208 92H172Q160 92 160 80V74Q160 64 148 63Q120 60 92 63Q80 64 80 74V80Q80 92 68 92H32Q18 92 18 78Z';
 return svg('4 18 224 212',terra(122,217,104,9)+
  tubo('M34 88Q8 98 20 110T20 132T18 154T18 176Q22 192 40 196','vino',9)+
  vol(rr(82,56,18,30,6),'corallo',{luce:[6,0]})+vol(rr(140,56,18,30,6),'corallo',{luce:[6,0]})+
  vol(B,'corallo',{luce:[11,5],lampo:[52,132,5,20,22]})+vol(rr(30,206,30,16,7),'notte',{luce:[4,4]})+vol(rr(180,206,30,16,7),'notte',{luce:[4,4]})+
  su(cor,B,T.corallo[3],3,11,.5)+
  p(el(122,154,55),T.corallo[3],.6)+vol(D,'crema',{luce:[6,6]})+
  R(10,i=>{const a=(i*30-8)*Math.PI/180,x=120+38*Math.cos(a),y=150-38*Math.sin(a);return ell([x,y,8],T.notte[0])+ell([x+1.300,y+1.500,6.500],T.notte[1])})+
  vol(rr(150,166,20,9,4.500),'acciaio',{luce:[2,2]})+vol(el(120,150,23),'corallo',{luce:[4,4]})+moneta(119.500,149.500,16)+
  vol(cor,'corallo',{luce:[6,7],lampo:[[46,50,15,5,-16],[178,43,9,3.200,10]]})+p(rr(28,82,42,10,5),T.corallo[3])+p(rr(170,82,42,10,5),T.corallo[3]))};

/* la telescrivente della Borsa: sotto la cupola gira il meccanismo, il nastro esce e si arriccia per terra */
A.nastro=()=>{const V='M22 192V86A68 68 0 0 1 158 86V192Z';
 const tratti=(d,k)=>`<path d="${d}" fill="none" stroke="${k}" stroke-width="7.500" stroke-linecap="round" stroke-dasharray="7 14"/>`;
 const s1='M90 104C142 94 200 98 234 124V160C200 134 142 130 90 140Z',s2='M234 124C240 154 188 152 172 180V214C188 188 240 190 234 158Z',s3='M172 180C178 204 208 190 236 194V230C208 226 178 240 172 214Z';
 return svg('0 -11 254 249',terra(126,226,120,9)+
  vol(V,'vetro',{luce:[-8,-3]})+vol(rr(82,2,16,18,5),'oro',{luce:[5,0]})+vol(el(90,3,13),'oro',{luce:[4,4],lampo:[85.500,-2,4.400,2.400,-30]})+
  vol(rr(42,70,15,118,6),'oro',{luce:[6,0]})+vol(rr(123,70,15,118,6),'oro',{luce:[6,0]})+vol(rr(36,58,108,18,8),'oro',{luce:[6,6],lampo:[58,63,11,2.600]})+vol(rr(68,38,44,24,9),'corallo',{luce:[5,5],lampo:[80,44,7,2.400]})+
  g('translate(90 122)',p(R(10,i=>{const a=i*Math.PI/5;return el(35*Math.cos(a),35*Math.sin(a),8)}),T.oro[1]),vol(el(0,0,35),'oro',{luce:[5,5]}),p(el(0,0,21),T.oro[3]))+
  tr('M36 134V92A54 54 0 0 1 48 56','#fff',9)+
  vol(rr(12,194,158,34,13),'legno',{luce:[8,9],lampo:[42,203,20,3.400]})+vol(rr(18,180,146,20,9),'legno',{luce:[7,7]})+
  p(s2,T.lilla[1])+p(s3,'#fff')+dentro(s3,p('M166 170Q182 192 208 194L172 240Z',T.bianco[1]))+tratti('M190 214Q200 211 210 212',T.corallo[0])+
  vol(el(232,209,20),'bianco',{luce:[3,3]})+tr('M234 220A11 11 0 1 1 242 207Q242 213 236 213Q231 212 232 207',T.lilla[1],5)+
  su(s1,V,T.vetro[3],3,7,.45)+vol(s1,'bianco',{luce:[0,4]})+vol(rr(78,96,21,54,9),'corallo',{luce:[6,5],lampo:[85,105,3,6]})+
  tratti('M116 118C160 113 196 118 224 133',T.corallo[0]))};

/* aperto in piedi, come un libretto: la piega al centro è la parte più vicina */
A.portafoglio=()=>{const S='M20 62Q22 50 34 51L126 66V204L30 188Q18 186 18 174Z',D='M232 62Q230 50 218 51L126 66V204L222 188Q234 186 234 174Z',S1='M18 104L126 122V204L30 188Q18 186 18 174Z',D2='M234 128L126 148V204L222 188Q234 186 234 174Z';
 const cuc=d=>`<path d="${d}" fill="none" stroke="${T.legno[2]}" stroke-width="4" stroke-linecap="round" stroke-dasharray="7 9"/>`;
 const cl=[T.legno[1],'#7E3F1F',T.legno[0]];
 return svg('8 -8 236 222',terra(126,202,112,10)+
  p(S+D,T.bruno[1])+g('rotate(8 126 60)',banconota(150,48,150,88))+banconota(108,54,152,88,-7)+
  vol('M20 78L126 94V204L30 188Q18 186 18 174Z','bruno',{luce:[0,-4]})+vol('M232 78L126 94V204L222 188Q234 186 234 174Z','bruno',{luce:[0,-4]})+
  dentro('M126 -20H260V148L234 128L126 148Z',g('translate(180 118) rotate(-10)',vol(rr(-42,-32,84,60,9),'corallo',{luce:[5,5]}),p(rr(-42,-18,84,10,0),T.vino[1])))+
  vol(S1,'legno',{luce:[0,-5]})+
  dentro('M126 -20H260V160L234 128L126 148Z',g('translate(182 142) rotate(-10)',vol(rr(-42,-26,84,60,9),'azzurro',{luce:[5,5],lampo:[-24,-18,9,2.600]}),vol(rr(14,-16,18,14,4),'oro',{luce:[2.500,2.500]})))+
  vol(D2,cl,{luce:[0,-5]})+
  cuc('M30 118L114 132V188L32 174V122')+cuc('M222 142L138 158V188L220 174V146')+
  tr('M126 98V200',T.bruno[3],6)+
  vol(el(72,152,13),'oro',{luce:[4,4],lampo:[68,147,4,2.400,-30]}))};

A.robot=()=>{const H=rr(56,38,128,84,28),B=rr(60,130,120,82,22),V=rr(70,54,100,52,22);
 const occ=x=>p(el(x,80,16),T.oro[1])+vol(el(x,80,14),'luce',{luce:[3,3],lampo:[x-4,75,4.600,3,-30]});
 const pinza=(x,y,a)=>g(`translate(${x} ${y}) rotate(${a})`,tr('M-11 -20A15 15 0 1 0 11 -20',T.acciaio[1],11),g('translate(-1.200 -1.200)',tr('M-11 -20A15 15 0 1 0 11 -20',T.acciaio[0],6.500)));
 return svg('6 -10 238 252',terra(120,229,86,9)+
  vol(rr(78,204,24,22,5),'acciaio',{luce:[8,0]})+vol(rr(138,204,24,22,5),'acciaio',{luce:[8,0]})+vol(rr(62,214,46,18,9),'notte',{luce:[5,5]})+vol(rr(132,214,46,18,9),'notte',{luce:[5,5]})+
  tubo('M64 152Q32 152 30 176','acciaio',17)+pinza(29,196,180)+tubo('M176 152Q222 152 220 112','acciaio',17)+pinza(221,95,8)+
  vol(el(64,152,15),'oro',{luce:[4,4]})+vol(el(176,152,15),'oro',{luce:[4,4]})+
  tubo('M120 40V14','acciaio',9)+vol(el(120,8,13),'corallo',{luce:[4,4],lampo:[115,3,4.400,2.600,-30]})+
  vol(rr(96,112,48,26,6),'acciaio',{luce:[10,0]})+vol(rr(42,64,22,36,9),'oro',{luce:[5,5]})+vol(rr(176,64,22,36,9),'oro',{luce:[5,5]})+
  vol(B,'azzurro',{luce:[10,7],lampo:[76,142,8,3.400,-20]})+vol(H,'azzurro',{luce:[10,8],lampo:[84,46,17,3.600]})+vol(V,'notte',{luce:[-5,-5]})+occ(98)+occ(142)+
  p(el(121,174,29),T.azzurro[3])+vol(el(120,172,27),'bianco',{luce:[4,4]})+tr('M103 180A18 18 0 0 1 112 157',T.menta[0],7)+tr('M121 154A18 18 0 0 1 131 158',T.oro[0],7)+tr('M137 168A18 18 0 0 1 137 180',T.corallo[0],7)+tr('M120 176L131 166',T.notte[0],6)+ell([120,176,5.500],T.notte[0]))};

A.tachimetro=()=>{const c=[116,118],P=(a,r)=>[c[0]+r*Math.cos(a*Math.PI/180),c[1]+r*Math.sin(a*Math.PI/180)].map(f).join(' '),ar=(a,b,r)=>`M${P(a,r)}A${r} ${r} 0 ${b-a>180?1:0} 1 ${P(b,r)}`;
 const K=['#37B088',T.menta[0],T.oro[0],T.arancio[0],T.corallo[0]],q=(a,b,k)=>`<path d="${ar(a,b,64)}" fill="none" stroke="${k}" stroke-width="24"/>`;
 return svg('10 8 212 226',terra(116,224,80,9)+vol(rr(58,196,28,30,9),'notte',{luce:[5,3]})+vol(rr(146,196,28,30,9),'notte',{luce:[5,3]})+
  vol(el(...c,102),'notte',{luce:[8,8],lampo:[48,50,17,5,-45]})+vol(el(...c,86),['#FFFDF8','#DAD2F0','#fff'],{luce:[-5,-5]})+
  K.map((k,i)=>q(151+i*48,199+i*48-3.500,k)).join('')+
  [0,1,2,3,4,5].map(i=>tr(`M${P(150+i*48-1.700,45)}L${P(150+i*48-1.700,39)}`,T.notte[2],5)).join('')+
  moneta(116,170,16)+
  g(`translate(${c.join(' ')}) rotate(-1)`,p('M-16 3Q30 -4 72 5Q30 16 -16 13Z',T.lilla[1]),p('M-14 -9Q40 -6 74 0Q40 6 -14 9Z',T.notte[1]),p('M-14 -9Q40 -6 74 0H-14Z',T.notte[0]))+
  vol(el(...c,18),'corallo',{luce:[4,4],lampo:[111,112,5,3,-30]}))};

A.manichino=()=>{const B='M86 34H130V54C132 68 150 70 164 76C184 84 190 102 183 122C177 140 160 150 160 168C160 188 188 192 188 212Q188 228 108 228Q28 228 28 212C28 192 56 188 56 168C56 150 39 140 33 122C26 102 32 84 52 76C66 70 84 68 86 54Z';
 const sp=(x,y,a,t)=>g(`translate(${x} ${y}) rotate(${a})`,tr('M0 0V26',T.vino[1],5),vol(el(0,-4,11),t,{luce:[3,3],lampo:[-4,-8,3.200,2,-30]}));
 const me='M94 64C72 66 68 84 70 104C72 128 92 142 88 168C86 180 82 188 82 198',gi='M86 47Q108 62 130 47Q136 45 136 51V62Q136 66 132 68Q108 82 84 68Q80 66 80 62V51Q80 45 86 47Z';
 return svg('20 -6 176 286',terra(108,268,70,8)+
  tubo('M108 246L60 265M108 246L156 265','legno',16)+vol(rr(98,218,20,54,7),'legno',{luce:[7,0]})+
  vol(rr(72,218,72,18,8),'legno',{luce:[4,5]})+vol(B,'rosa',{luce:[14,5],lampo:[46,96,6,13,14]})+tr('M110 84V221',T.rosa[1],5)+
  vol(rr(78,22,60,20,9),'legno',{luce:[5,5]})+vol(el(108,10,15),'oro',{luce:[4,4],lampo:[103,4,5,3,-30]})+
  // il metro fa un giro intorno al collo e una coda scende morbida sul busto
  dentro(B,g('translate(5 5)',p(gi,T.rosa[3],.5),tr(me,T.rosa[3],22,.5)))+`<path d="${me}" fill="none" stroke="${T.oro[1]}" stroke-width="24"/><path d="${me}" transform="translate(-2 0)" fill="none" stroke="${T.oro[0]}" stroke-width="19"/>`+vol(rr(68,194,28,16,5),'corallo',{luce:[4,4]})+
  tr('M61 92h9M60 107h9M64 122l9 -3M71 136l8 -5M77 150h9M78 165h9M74 180h9',T.oro[3],4.500)+vol(gi,'oro',{luce:[2,5]})+tr('M94 58v8M108 61v8M122 58v8',T.oro[3],4.500)+
  sp(136,108,16,'azzurro')+sp(124,164,20,'menta')+sp(154,184,-16,'viola'))};
export {A};
