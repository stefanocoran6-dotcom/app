// Protezione, misura e legami: lucchetto, castello, cuscino, telescopio, sfera, volante, imbuto, cestino, catena…
import {T,R,f,rr,el,arco,tondo,curva,ell,p,tr,g,dentro,vol,su,terra,moneta,tendina,bandierina,occhio,foglia,tinta,svg} from '../../sito/mano.js';
const A={};
/* ---- pezzi di questo gruppo ---- */
// un tubo cicciotto; un anello (l'ellisse di dentro gira al contrario: resta il buco); un luccichio a quattro punte
const tubo=(d,t,w,s=w*.15)=>tr(d,tinta(t)[1],w)+g(`translate(${f(-s)} ${f(-s)})`,tr(d,tinta(t)[0],w*.64));
const buco=(x,y,a,b=a)=>`M${f(x-a)} ${f(y)}A${f(a)} ${f(b)} 0 1 0 ${f(x+a)} ${f(y)}A${f(a)} ${f(b)} 0 1 0 ${f(x-a)} ${f(y)}Z`;
const brilla=(x,y,r,k='#fff')=>p(`M${x} ${y-r}Q${x+r*.16} ${y-r*.16} ${x+r} ${y}Q${x+r*.16} ${y+r*.16} ${x} ${y+r}Q${x-r*.16} ${y+r*.16} ${x-r} ${y}Q${x-r*.16} ${y-r*.16} ${x} ${y-r}Z`,k);
// il sole visto da dentro un gruppo ruotato di «a» gradi
const sole=(a,x=5,y=4.5)=>{const q=a*Math.PI/180;return[f(x*Math.cos(q)+y*Math.sin(q)),f(y*Math.cos(q)-x*Math.sin(q))]};
// un lilla più pieno: quello di T è uguale allo sfondo lilla e ci sparirebbe
const GLICINE=['#BCA4FA','#9478E0','#E2D6FF','#6D50C0'];

A.lucchetto=()=>{const B=rr(16,100,176,128,40),W='M58 128V72C58 14 150 14 150 72V128';
 return svg('10 10 190 230',terra(106,228,84,9)+
  tr(W,T.acciaio[1],29)+tr('M54.500 128V71C54.500 16 144 14 146 66V128',T.acciaio[0],18)+tr('M52 92V70C53 52 62 42 76 36',T.acciaio[2],6)+
  su(rr(16,100,176,128,40),W,T.acciaio[3])+[38,130].map(x=>vol(rr(x,88,40,24,9),'arancio',{luce:[5,5]})).join('')+
  vol(B,'oro',{luce:[9,11],lampo:[[54,112,24,5,-8],[28,146,4.500,12,8]]})+
  su(el(104,162,38),B,T.oro[3],4,5,.4)+vol(el(104,162,38),['#FFE27A','#F3B52E','#FFF6C8'],{luce:[4,4]})+
  p('M104 138A15 15 0 0 1 113 165L119 183Q120 188 115 188H93Q88 188 89 183L95 165A15 15 0 0 1 104 138Z',T.bruno[1])+p(el(100.5,148.500,4.500,5.500),T.bruno[2]))};

A.castello=()=>{const M=rr(70,112,112,90,4),T1=rr(28,82,60,122,6),T2=rr(166,100,56,104,6),P=arco(100,140,50,62);
 const tetto=(x,y,w,h)=>vol(tondo([[x+w/2,y],[x+w,y+h],[x,y+h]],[9,11,11]),'corallo',{luce:[8,3],lampo:[x+w*.38,y+h*.55,3.5,h*.2,24]});
 const fin=(x,y,w=18,h=28)=>p(arco(x-4,y-4,w+8,h+8),GLICINE[1])+vol(arco(x,y,w,h),'luce',{luce:[4,5]});
 const sassi=(l)=>tr(l,GLICINE[1],4.500);
 return svg('-4 -14 258 258',terra(125,234,118,9)+
  // l'isoletta e il fossato
  vol('M4 206Q4 190 30 190H220Q246 190 246 206V216Q246 236 214 236H36Q4 236 4 216Z','mare',{luce:[0,6]})+p('M22 196Q22 184 60 184H192Q228 184 228 196Q228 208 192 208H60Q22 208 22 196Z',T.verde[1])+p('M22 193Q22 182 60 182H192Q228 182 228 193Q228 203 192 203H60Q22 203 22 193Z',T.verde[0])+
  bandierina(58,18,30,'oro','bruno')+bandierina(194,36,26,'menta','bruno')+
  // il muro con i merli
  vol(M+R(4,i=>rr(73+i*29,96,19,26,4)),GLICINE,{luce:[5,6]})+sassi('M97 128h12M140 126h12')+
  su(T1,M,GLICINE[3],7,0,.4)+
  vol(T1,GLICINE,{luce:[11,0]})+sassi('M40 158h13M62 176h12M38 186h10')+su(rr(20,74,76,14,7),T1,GLICINE[3],2,9,.45)+tetto(12,14,92,72)+fin(49,106)+
  vol(T2,GLICINE,{luce:[10,0]})+sassi('M176 172h12M200 186h11')+su(rr(158,94,72,12,6),T2,GLICINE[3],2,9,.45)+tetto(152,34,84,68)+fin(185,122,17,26)+
  // il portone e il ponte levatoio
  p(arco(93,133,64,69),GLICINE[1])+vol(P,'legno',{luce:[5,5]})+tr('M117 146V202M133 146V202',T.legno[1],4)+tr('M102 164H148M102 186H148',T.notte[0],5.500)+
  vol(tondo([[100,200],[150,200],[162,230],[88,230]],5),'legno',{luce:[4,3]})+tr('M97 210H153M93 220H157',T.legno[1],3.600)+
  tr('M18 217q7 -5 14 0t14 0M198 222q7 -5 14 0t14 0M54 227q6 -4 12 0',T.mare[2],4.500))};

A.cuscino=()=>{const B='M20 58Q28 52 40 56C92 34 160 34 206 54Q220 48 228 56Q232 62 226 74C240 106 242 140 238 172Q246 186 238 192Q230 198 216 192C160 214 86 214 34 194Q18 200 10 194Q4 186 12 174C6 142 10 104 22 74Q14 64 20 58Z',C=el(124,116,66,33);
 const nappa=(x,y,a)=>g(`translate(${x} ${y}) rotate(${a})`,vol('M-7 6H7L15 36Q0 44 -15 36Z','oro',{luce:sole(a,4,3),poi:tr('M-4 18L-6 40M4 18L6 40',T.oro[1],3)}),vol(el(0,3,10.500),'corallo',{luce:sole(a,3,3)}));
 return svg('-23 22 294 202',terra(124,207,112,9)+nappa(24,60,128)+nappa(224,58,-128)+
  vol(B,'viola',{luce:[116,108,114,88,-4],lampo:[62,66,27,6.500,-16]})+
  tr('M62 96Q50 88 40 86M50 124Q36 128 26 138M190 96Q200 88 208 85M200 124Q212 128 222 138M88 150Q80 162 68 170M160 150Q168 162 180 170',T.viola[1],5.500)+
  vol(C,T.viola[1],{luce:[-3,-5]})+p(C,T.viola[1])+dentro(C,p(el(124,110,64,31),T.viola[3]))+tr('M70 136C92 152 154 153 178 136',T.viola[2],5)+
  dentro('M0 -40H260V120C190 142 176 143 124 143C74 143 60 142 0 120Z',ell([134,112,40],'#3C2383',.6)+moneta(124,88,46,-10))+
  nappa(16,186,58)+nappa(232,184,-58))};

A.telescopio=()=>{const a=-34,s=sole(a,5,5),z=[118,108];
 const gamba=d=>vol(tondo(d,6),'legno',{luce:[6,0]});
 return svg('2 0 236 246',terra(118,236,86,8)+gamba([[108,128],[126,128],[126,226],[110,226]])+gamba([[104,124],[124,132],[70,238],[48,234]])+gamba([[112,132],[132,124],[188,234],[166,238]])+
  tr('M84 184H152',T.oro[1],9)+tr('M84 182.500H150',T.oro[0],5)+
  g(`translate(${z}) rotate(${a})`,vol(rr(-118,-16,34,32,9),'notte',{luce:s}),vol(rr(-92,-21,64,42,8),'oro',{luce:s,lampo:[-64,-13,16,3]}),vol(rr(-38,-28,110,56,9),'oro',{luce:s,lampo:[10,-18,28,3.600]}),vol(rr(-46,-31,20,62,8),'corallo',{luce:s}),vol(rr(60,-37,40,74,11),'corallo',{luce:s,lampo:[78,-29,9,2.800]}),p(el(99,0,11,34),T.corallo[3]),p(el(100,0,8,28),T.vetro[1]),p(el(98.500,-5,6,20),T.vetro[0]))+
  vol(rr(98,118,40,26,10),'notte',{luce:[4,5]})+vol(el(118,130,8),'oro',{luce:[2.500,2.500]})+brilla(222,22,15)+brilla(190,8+6,8))};

A.sferaCristallo=()=>{const S=el(110,96,90);
 return svg('14 -2 192 244',terra(110,232,84,9)+
  vol('M52 190H168L186 218Q190 232 174 232H46Q30 232 34 218Z','oro',{luce:[10,4],lampo:[70,199,16,3]})+tr('M42 218H178',T.oro[1],5)+
  vol(S,GLICINE,{luce:[102,87,86,85],poi:p('M10 126C46 100 72 146 112 132C150 118 172 138 214 116V200H10Z',T.viola[0])+p('M10 150C52 132 84 168 124 154C156 142 180 156 214 146V200H10Z',T.viola[1])})+
  tr('M44 116L76 76L104 104L136 58L172 88',T.viola[3],13,.5)+tr('M42 112L74 72L102 100L134 54L170 84',T.oro[0],11)+
  [[42,112],[74,72],[102,100],[134,54],[170,84]].map(([x,y])=>vol(el(x,y,9),'bianco',{luce:[2,2]})).join('')+
  tr('M40 66C48 44 62 32 82 25',"#fff",9)+ell([96,21,4.800],'#fff')+
  vol('M44 168C74 188 146 188 176 168Q186 166 186 178V186Q184 200 110 200Q36 200 34 186V178Q34 166 44 168Z','oro',{luce:[6,5],lampo:[58,184,10,3,14]})+[70,110,150].map((x,i)=>vol(el(x,i===1?191:188,6.500),'corallo',{luce:[2,2]})).join(''))};

// il volante: una corona grossa, tre razze larghe, il clacson in mezzo
A.volante=()=>{const c=118,E=el(c,c,106)+buco(c,c,75),raz='M30 92C64 104 78 84 118 84C158 84 172 104 206 92V130C182 130 166 138 156 156Q146 176 148 212H88Q90 176 80 156C70 138 54 130 30 130Z',K=tondo([[70,84],[166,84],[146,158],[90,158]],[24,24,26,26]);
 return svg('8 8 220 228',terra(118,226,78,9)+g('rotate(-12 118 118)',
  vol(raz,'acciaio',{luce:[3,9]})+su(K,raz,T.acciaio[3],3,8,.5)+
  vol(E,'notte',{luce:[7,7]})+tr('M31 92A91 91 0 0 1 76 37',T.notte[2],8)+
  dentro(E,[-90,90].map(a=>g(`rotate(${a} 118 118)`,vol('M84 6Q118 -4 152 6L142 52Q118 44 94 52Z','legno',{luce:sole(a-12,5,5)}),tr('M107 14V40M129 14V40',T.legno[1],4.500))).join(''))+
  vol(K,'corallo',{luce:[6,8],lampo:[93,95,13,4.500,-8]})+
  g('translate(-1 -1)',vol('M94 114H106L128 100V144L106 130H94Q90 130 90 126V118Q90 114 94 114Z','bianco',{luce:[2.500,3]})+tr('M138 111Q144 122 138 133','#fff',6.500))))};

A.imbuto=()=>{const C='M10 78A102 27 0 0 0 214 78C212 106 182 126 152 150Q140 160 138 174L135 204Q134 212 126 212H98Q90 212 89 204L86 174Q84 160 72 150C42 126 12 106 10 78Z';
 const palle=[[56,54,20,'corallo'],[98,40,21,'menta'],[142,42,21,'viola'],[176,56,18,'corallo'],[76,20,18,'rosa'],[118,8,19,'arancio'],[158,16,16,'verde'],[33,72,17,'verde'],[78,76,21,'viola'],[121,78,22,'rosa'],[160,78,18,'menta'],[192,72,14,'viola']];
 return svg('2 -14 220 274',terra(114,250,56,8)+vol(el(112,78,106,27),'mare',{luce:[-4,-8]})+
  dentro('M0 -60H224V78H218A106 27 0 0 1 6 78H0Z',palle.map(([x,y,r,t])=>vol(el(x,y,r),t,{luce:[r*.2,r*.2],lampo:[x-r*.36,y-r*.42,r*.26,r*.15,-35]})).join(''))+
  dentro('M0 200H224V262H0Z',moneta(112,226,25))+
  vol(C,'azzurro',{luce:[9,3],lampo:[54,126,6.500,18,-52]})+su('M6 78A106 27 0 0 0 218 78V88A106 27 0 0 1 6 88Z',C,T.azzurro[3],1,5,.35)+
  vol('M4 78A108 28 0 0 0 220 78V87A108 28 0 0 1 4 87Z','azzurro',{luce:[3,4]})+vol(rr(82,164,60,15,7.5),'azzurro',{luce:[4,5]}))};

A.frullatore=()=>{const V='M42 30H158L144 168H56Z',D=tondo([[42,30],[158,30],[144,168],[56,168]],8);
 const mirt=(x,y,r=11)=>vol(el(x,y,r),'viola',{luce:[2.600,2.600]})+ell([x-2,y-3,3],T.viola[3]);
 const fetta=(x,y,r,t,k,a=0)=>g(`translate(${x} ${y}) rotate(${a})`,vol(el(0,0,r),t,{luce:[3,3]}),p(el(0,0,r*.78),k),R(6,i=>g(`rotate(${i*60})`,p(`M0 ${-r*.16}L${f(r*.26)} ${f(-r*.6)}Q0 ${f(-r*.76)} ${f(-r*.26)} ${f(-r*.6)}Z`,tinta(t)[0]))));
 const frag=(x,y,s,a)=>g(`translate(${x} ${y}) rotate(${a}) scale(${s})`,vol('M0 24C-12 18 -24 2 -20 -10C-16 -20 -6 -18 0 -14C6 -18 16 -20 20 -10C24 2 12 18 0 24Z','corallo',{luce:[4,3]}),[[-8,-4],[6,-4],[-2,6],[8,6]].map(q=>ell([...q,1.8,2.6],'#FFE27A')).join(''),p('M0 -12L-14 -20L-4 -21L0 -28L4 -21L14 -20Z',T.verde[1]));
 const kiwi=(x,y,r)=>vol(el(x,y,r),'verde',{luce:[3,3]})+p(el(x-1,y-1,r*.36),'#F2FBDD')+R(8,i=>{const a=i*Math.PI/4;return ell([x-1+Math.cos(a)*r*.6,y-1+Math.sin(a)*r*.6,1.900],T.bruno[1])});
 const banana=(x,y,r)=>vol(el(x,y,r),'crema',{luce:[2.500,2.500]})+tr(el(x-.5,y-.5,r-2),T.oro[0],4)+R(3,i=>ell([x+Math.cos(i*2.1-1.6)*4,y+Math.sin(i*2.1-1.6)*4,1.700],T.oro[3]));
 return svg('18 -18 180 260',terra(104,232,80,8)+
  tr('M150 54H176Q190 54 188 68L182 122Q180 136 166 136H146',T.acciaio[1],17)+tr('M148 52H174Q187 52 185 66L179 120Q177 133 164 133H146',T.acciaio[0],10)+
  vol(D,'vetro',{luce:[7,3],poi:p('M30 112Q52 100 74 110T118 108T170 110V180H30Z',T.rosa[1])+p('M30 118Q52 106 74 116T118 114T170 116V180H30Z',T.rosa[0])+
   fetta(82,150,19,'arancio','#FFE9BE',14)+frag(122,146,.95,16)+kiwi(108,118,17)+banana(70,122,14)+mirt(134,112,12)+mirt(98,92,10)+frag(76,86,.95,-18)+fetta(124,82,17,'oro','#FFF6D2')+mirt(100,64,9)})+
  tr('M58 50L64 104',"#fff",8)+ell([65.500,120,4.500],'#fff')+
  vol(rr(32,14,136,24,10),'notte',{luce:[5,7],lampo:[62,20,18,3]})+vol(rr(76,-12,48,30,10),'notte',{luce:[4,5]})+
  vol(rr(44,158,112,20,8),'acciaio',{luce:[6,6]})+
  vol(tondo([[48,174],[152,174],[172,232],[28,232]],[8,8,18,18]),'corallo',{luce:[8,6],lampo:[62,184,14,3.200]})+vol(el(100,204,17),'oro',{luce:[4,4],lampo:[95,197,5,2.400,-30]})+tr('M100 204V194',T.oro[3],5)+ell([142,206,5.500],T.menta[0])+ell([58,206,5.500],'#fff'))};

A.cestino=()=>{const C='M18 128H232L212 214Q210 226 198 226H52Q40 226 38 214Z',fila=y=>R(4,r=>R(8,i=>`M${10+i*34-(r%2)*17} ${y+r*20}h14`));
 const mela=(x,y,r,t)=>vol(`M${x} ${f(y-r*.78)}C${f(x+r*.5)} ${f(y-r*1.2)} ${f(x+r*1.1)} ${f(y-r*.7)} ${x+r} ${y}C${f(x+r*.95)} ${f(y+r*.7)} ${f(x+r*.5)} ${y+r} ${x} ${f(y+r*.9)}C${f(x-r*.5)} ${y+r} ${f(x-r*.95)} ${f(y+r*.7)} ${x-r} ${y}C${f(x-r*1.1)} ${f(y-r*.7)} ${f(x-r*.5)} ${f(y-r*1.2)} ${x} ${f(y-r*.78)}Z`,t,{luce:[r*.2,r*.16],lampo:[x-r*.46,y-r*.4,r*.24,r*.14,-40]});
 return svg('4 10 242 230',terra(125,226,96,9)+tubo('M34 132C34 -10 216 -10 216 132','legno',17)+
  vol('M176 40Q186 34 190 42C196 66 214 74 214 104C214 128 196 140 178 140C158 140 146 126 148 106C150 84 172 72 176 40Z','verde',{luce:[8,4],lampo:[164,100,4.500,13,18]})+tr('M183 41Q184 32 191 29',T.legno[1],6)+
  vol('M92 40Q100 34 106 42C114 76 104 116 70 138L44 122C78 106 94 82 92 40Z','oro',{luce:[7,2]})+p('M91 41Q100 32 107 41L106 50H92Z',T.bruno[0])+
  foglia(130,64,27,42)+vol(el(126,94,34),'arancio',{luce:[6,6],lampo:[112,78,8,4.500,-35]})+tr('M127 69v3',T.arancio[3],6)+
  mela(66,110,33,'corallo')+tr('M66 88Q66 76 74 70',T.legno[1],6)+foglia(70,82,20,-62)+
  [[103,118],[129,115],[155,118]].map(([x,y])=>vol(el(x,y,14),'viola',{luce:[3,3],lampo:[x-4.500,y-5,3,1.900,-35]})).join('')+vol(el(200,126,20),'mare',{luce:[4,4]})+vol(el(176,131,17),'rosa',{luce:[4,4]})+
  vol(C,['#DDAE6C','#B98142'],{luce:[10,0],poi:tr(fila(158),T.iuta[1],16)+tr(fila(155.500),T.iuta[0],11)+p('M222 128H240L220 230H200Z',T.iuta[3],.28)})+
  su(rr(8,122,234,24,12),C,T.iuta[3],2,7,.5)+vol(rr(8,122,234,24,12),'legno',{luce:[5,6]})+tr(R(9,i=>`M${21+i*25} 128l8 12`),T.legno[1],4.500))};

A.altalena=()=>{const a=-13,s=sole(a,5,5);
 return svg('0 -16 250 224',terra(125,198,112,9)+
  vol(tondo([[125,112],[176,198],[74,198]],[14,14,14]),'viola',{luce:[10,3],lampo:[112,146,4,12,30]})+
  g(`translate(125 116) rotate(${a})`,vol(rr(-122,-10,244,20,10),'legno',{luce:s,lampo:[-20,-5,22,2.600]}),
   g('translate(76 -10)',vol(rr(-37,-74,74,74,8),'iuta',{luce:sole(a,10,3)}),p(rr(-8,-74,16,74,0),T.corallo[1]),p(rr(-10,-74,14,74,0),T.corallo[0]),vol(rr(-42,-80,84,20,7),'iuta',{luce:s}),p(rr(-9,-80,18,20,2),T.corallo[0]),
    vol('M0 -80C-10 -100 -34 -104 -34 -90C-34 -78 -12 -78 0 -80Z','corallo',{luce:[3,4]}),vol('M0 -80C10 -100 34 -104 34 -90C34 -78 12 -78 0 -80Z','corallo',{luce:[4,4]}),vol(rr(-9,-90,18,15,6),'corallo',{luce:[3,3]})))+
  moneta(54,78,47,-13)+vol(el(125,118,13),'oro',{luce:[3.500,3.500],lampo:[121,113,4,2.200,-30]}))};

// il bilanciere: ogni disco è un cilindro grasso con la faccia verso destra
A.bilanciere=()=>{const y=94,disco=(x,w,h,t)=>{const r=h*.2,[L,,Z]=T[t];return vol(`M${x} ${y-h}H${x+w}A${f(r)} ${h} 0 0 1 ${x+w} ${y+h}H${x}A${f(r)} ${h} 0 0 1 ${x} ${y-h}Z`,t,{luce:[0,h*.2],lampo:[x+w*.36,y-h*.78,w*.3,h*.055]})+p(el(x+w,y,r,h),Z)+p(el(x+w,y,r*.64,h*.64),T[t][1])+p(el(x+w+1.500,y+2,r*.56,h*.6),L)};
 const asta=(x,w,h=11)=>vol(rr(x,y-h,w,h*2,h),'acciaio',{luce:[2,8],lampo:[x+w*.5,y-h*.5,w*.3,2.200]});
 return svg('0 4 270 186',terra(135,177,124,10)+asta(3,34)+disco(20,16,42,'viola')+disco(40,20,63,'oro')+disco(66,25,84,'corallo')+asta(82,110)+disco(178,25,84,'corallo')+disco(209,18,63,'oro')+disco(233,14,42,'viola')+asta(238,29))};

// la fisarmonica: le pieghe stanno a ventaglio intorno a un punto in basso
A.fisarmonica=()=>{const P=(a,r)=>{const q=(a-90)*Math.PI/180;return[f(125+r*Math.cos(q)),f(330+r*Math.sin(q))]},n=9,da=-17,pa=34/n;
 const piega=i=>{const a=da+i*pa,b=a+pa,m=a+pa/2,[A1,A2,M1,M2,B1,B2]=[P(a,150),P(a,272),P(m,142),P(m,284),P(b,150),P(b,272)];return p(`M${A1}L${A2}L${M2}L${M1}Z`,T.viola[0])+p(`M${M1}L${M2}L${B2}L${B1}Z`,T.viola[1])};
 const blocco=(a,poi)=>g(`translate(125 330) rotate(${a})`,poi);
 return svg('-24 36 298 178',terra(125,203,124,9)+R(n,piega)+
  blocco(-24,vol(rr(-34,-290,62,150,14),'corallo',{luce:sole(-24,7,7)})+R(3,i=>R(2,j=>ell([-14+j*22,-256+i*30,7],T.corallo[3])+ell([-15+j*22,-257+i*30,6],'#FFFFFF'))))+
  blocco(24,vol(rr(-28,-290,66,150,14),'corallo',{luce:sole(24,7,7)})+vol(rr(-2,-278,34,126,5),'bianco',{luce:[2,2]})+tr(R(5,i=>`M0 ${-257+i*21}H28`),T.bianco[1],3.500)+R(5,i=>p(rr(-2,-262+i*21,20,10,3),T.notte[1])))) };

// la lumaca: il guscio è una striscia lilla che si avvolge sull'oro
A.lumaca=()=>{const c=[148,102],r=74,S=el(...c,r),P=[];for(let i=0;i<=44;i++){const a=(i*20+118)*Math.PI/180,q=62*(1-i/44)**.9+2;P.push([f(c[0]+q*Math.cos(a)),f(c[1]+q*Math.sin(a))])}const sp=curva(P);
 const B='M12 104C12 78 30 64 50 66C74 68 84 86 84 106C84 134 96 150 124 154H196C220 154 230 168 246 177Q254 187 242 188H62C24 188 12 150 12 104Z',st=(x,y,X,Y)=>tubo(`M${x} ${y}Q${x} ${(y+Y)/2} ${X} ${Y}`,'verde',13)+vol(el(X,Y-6,16.500,18),'verde',{luce:[3,3]})+occhio(X,Y-5,1.02);
 return svg('4 16 248 184',terra(130,189,114,8)+st(64,78,74,48)+st(34,78,26,46)+
  vol(B,'verde',{luce:[5,7],lampo:[26,86,4.500,9,24]})+su(S,B,T.verde[3],-4,5,.45)+
  vol(S,'oro',{luce:[7,7]})+dentro(S,tr(sp,T.viola[1],17),g('translate(-2.500 -2.500)',tr(sp,'#B59BFA',12)))+ell([104,54,14,5.500,-42],T.oro[2])+
  ell([26,112,7,4.500],'#FF7F68',.65)+ell([62,112,7,4.500],'#FF7F68',.65)+tr('M35 112Q44 124 53 112',T.verde[3],5))};

// la pentola a pressione: coperchio bloccato, manico lungo, vapore dalla valvola
A.pentola=()=>{const B='M26 108H182V186Q182 218 150 218H58Q26 218 26 186Z';
 const sbuffo=vol(el(104,32,12)+el(114,14,16)+el(98,-2,15)+el(120,-14,16)+el(134,2,14),'bianco',{luce:[4,4]});
 return svg('-6 -36 262 264',terra(106,218,88,9)+sbuffo+
  vol(rr(-2,126,40,22,10),'notte',{luce:[3,6]})+vol(rr(170,98,82,26,13),'notte',{luce:[4,7],lampo:[214,104,18,2.800]})+
  vol(B,'corallo',{luce:[11,9],lampo:[44,150,6,20,3]})+su(rr(14,96,180,22,11),B,T.corallo[3],2,8,.5)+
  vol('M28 100C34 66 72 60 104 60C136 60 174 66 180 100Z','acciaio',{luce:[8,3],lampo:[66,76,15,4.500,-18]})+vol(rr(14,94,180,22,11),'acciaio',{luce:[6,7],lampo:[50,100,20,2.800]})+
  vol(rr(92,44,24,24,7),'oro',{luce:[5,3]})+vol(rr(84,58,40,14,7),'oro',{luce:[4,4]})+vol(rr(144,60,18,28,7),'corallo',{luce:[4,4]})+
  vol(el(104,168,25),'bianco',{luce:[4,4]})+tr('M91 174A14 14 0 0 1 117 174',T.menta[0],6)+tr('M111 160A14 14 0 0 1 118 174',T.corallo[1],6)+tr('M104 174L112 162',T.notte[0],5)+ell([104,174,4.500],T.notte[0]))};

// la catena: di ogni incrocio un anello sta sopra e uno sotto. Il pezzo di sopra si ridisegna in un ritaglio (la luce un filo più larga: niente cucitura)
A.catena=()=>{const an=(x,y,a,t,l=-32)=>{const d=rr(-60,-33,120,66,33),[L,O,Z]=T[t],s=sole(a,3.5,3.5),q=k=>g(`translate(${x} ${y}) rotate(${a})`,k);return[q(tr(d,O,25)),q(g(`translate(${-s[0]} ${-s[1]})`,tr(d,L,17)+tr(`M${l} -33h${l<0?36:22}`,Z,5.500)))]};
 const a=an(70,80,-44,'acciaio'),b=an(139,82,44,'oro'),c=an(208,80,-44,'acciaio',12);
 return svg('2 4 274 158',terra(139,148,118,9)+a.join('')+c.join('')+b.join('')+dentro('M66 0H150V62H66Z',a[0])+dentro('M64 0H150V64H64Z',a[1])+dentro('M128 100H214V170H128Z',c[0])+dentro('M128 98H216V170H128Z',c[1]))};

// tre bamboline: stessa forma, tre colori
A.matrioska=()=>{const D='M0 -200C34 -200 54 -178 54 -148C54 -128 74 -106 74 -62C74 -22 60 0 30 0H-30C-60 0 -74 -22 -74 -62C-74 -106 -54 -128 -54 -148C-54 -178 -34 -200 0 -200Z';
 const fio=(x,y,r,k,m)=>R(5,i=>{const a=(i*72-90)*Math.PI/180;return ell([x+Math.cos(a)*r,y+Math.sin(a)*r,r*.68],k)})+ell([x,y,r*.6],m);
 const una=(x,y,s,t,u,k,m)=>g(`translate(${x} ${y}) scale(${s})`,vol(D,t,{luce:[9,7],lampo:[-34,-172,6,14,32],poi:p('M-90 -96Q0 -66 90 -96V20H-90Z',T[u][1])+p('M-90 -96Q0 -66 80 -94L60 -8Q0 4 -90 -8Z',T[u][0])+p('M-90 -18Q0 -6 90 -18V20H-90Z',T[t][1])}),
  vol(el(0,-146,36,34),'pelle',{luce:[3,3]}),p('M-35 -152C-34 -188 34 -188 35 -152C22 -156 6 -164 0 -176C-6 -164 -22 -156 -35 -152Z',T.bruno[0]),
  ell([-13,-142,4.500,5.500],T.bruno[1]),ell([13,-142,4.500,5.500],T.bruno[1]),ell([-22,-130,6.500,4.500],T.corallo[0],.7),ell([22,-130,6.500,4.500],T.corallo[0],.7),
  fio(0,-48,14,k,m),foglia(-20,-34,24,-70),foglia(20,-34,24,70));
 return svg('2 0 284 226',terra(144,216,134,9)+una(80,216,1.02,'corallo','crema',T.corallo[0],T.oro[0])+una(178,218,.72,'viola','oro','#fff',T.corallo[0])+una(249,219,.48,'mare','bianco',T.rosa[0],T.oro[0]))};

// la fontana: l'acqua trabocca da una vasca all'altra, dall'alto in basso
A.fontana=()=>{const vasca=(y,w,h)=>{const o=w*.1,D=`M${120-w/2} ${y}H${120+w/2}C${f(120+w*.47)} ${f(y+h*.8)} ${f(120+w*.2)} ${y+h} 120 ${y+h}C${f(120-w*.2)} ${y+h} ${f(120-w*.47)} ${f(y+h*.8)} ${120-w/2} ${y}Z`;return vol(D,'avorio',{luce:[w*.06,h*.12]})+vol(el(120,y,w/2+5,o+2),'avorio',{luce:[3,3]})+p(el(120,y-1,w/2-5,o-3),T.mare[1])+p(el(119,y+1,w/2-8,o-5),T.mare[0])};
 // l'acqua che scavalca il bordo e cade; m=-1 la specchia a destra; k quanto è larga
 const cade=(x,y,h,k=1)=>[1,-1].map(m=>g(`translate(${120-m*x} ${y}) scale(${m*k} ${k})`,vol(`M22 -1C10 -9 -11 -8 -12 13L-14 ${h/k}H12L10 20Q10 9 22 5Q26 2 22 -1Z`,'azzurro',{luce:[m>0?4:-4,1]}),tr(`M${m>0?-4:4} 12V${f(h/k-18)}`,T.azzurro[2],5),ell([-13,h/k,8,6],'#fff'),ell([12,h/k,8,6],'#fff'),ell([-1,h/k-3,11,8],'#fff'))).join('');
 return svg('0 -8 240 254',terra(120,236,108,9)+vol(rr(72,214,96,24,10),'avorio',{luce:[7,6]})+
  vol(rr(102,130,36,64,8),'avorio',{luce:[9,0]})+vasca(178,220,48)+[[104,192],[136,189],[121,197]].map(([x,y])=>vol(el(x,y,9,4),'oro',{luce:[1.500,1.500]})).join('')+
  vol(rr(106,78,28,50,8),'avorio',{luce:[8,0]})+vasca(114,146,38)+vasca(52,86,28)+
  tubo('M120 50V13M120 14C106 -6 90 4 92 22M120 14C134 -6 150 4 148 22','azzurro',12)+cade(43,54,62,.8)+cade(72,116,64))};

// il chiosco dei cambi: una moneta contro l'altra, con le due frecce tonde in mezzo
A.sportelloCambi=()=>{const M=rr(22,58,206,160,8),V=rr(28,96,194,78,10),fr=a=>g(`rotate(${a} 125 135)`,tr('M106.500 131A19 19 0 0 1 134 118.500',T.menta[0],9),p('M144 133L147 109L124 121Z',T.menta[0]));
 return svg('0 22 250 206',terra(125,216,118,9)+
  vol(M,'viola',{luce:[10,0],poi:tr('M64 196V230M104 196V230M144 196V230M184 196V230',T.viola[1],4)})+p(V,T.notte[1])+dentro(V,p(rr(36,104,194,78,10),T.notte[0]))+
  su(rr(10,168,230,21,9),M,T.viola[3],0,8,.45)+moneta(65,137,33)+vol(el(185,137,33),'acciaio',{luce:[3.500,3.500]})+p(el(183,135,23),T.acciaio[1])+p(el(181.500,133.500,21.500),T.acciaio[2])+p(tondo(Array.from({length:10},(_,i)=>{const q=(i*36-90)*Math.PI/180,l=i%2?6.5:13.5;return[182+l*Math.cos(q),134+l*Math.sin(q)]}),2),T.acciaio[3])+fr(0)+fr(180)+
  vol(rr(10,168,230,21,9),'legno',{luce:[5,6],lampo:[40,173,16,2.600]})+
  tendina(8,40,234,50,6,'corallo',{chi:[M,'viola']})+vol(rr(4,28,242,22,10),'corallo',{luce:[6,7],lampo:[36,34,18,3]}))};
export {A};
