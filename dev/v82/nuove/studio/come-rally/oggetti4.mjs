import {T,f,rr,el,tondo,ell,p,tr,g,dentro,vol,su,terra,moneta,occhio,svg} from '../../sito/mano.js';
const A={};
/* pezzi miei: buco = un'ellisse da togliere a una forma, stella = una scintilla a quattro punte, anello = una ciambella */
const buco=(x,y,a,b=a)=>`M${f(x-a)} ${f(y)}A${f(a)} ${f(b)} 0 1 0 ${f(x+a)} ${f(y)}A${f(a)} ${f(b)} 0 1 0 ${f(x-a)} ${f(y)}Z`;
const anello=(x,y,a,b)=>el(x,y,a)+buco(x,y,b);
const stella=(x,y,r,k='#FFE27A')=>p(`M${x} ${y-r}Q${f(x+r*.2)} ${f(y-r*.2)} ${x+r} ${y}Q${f(x+r*.2)} ${f(y+r*.2)} ${x} ${y+r}Q${f(x-r*.2)} ${f(y+r*.2)} ${x-r} ${y}Q${f(x-r*.2)} ${f(y-r*.2)} ${x} ${y-r}Z`,k);

/* la porta si apre verso chi guarda: dentro c'è solo luce, che scende anche sul pavimento */
A.porta=()=>{const F='M30 214V30Q30 10 50 10H166Q186 10 186 30V214Z',V='M52 214V40Q52 32 60 32H156Q164 32 164 40V214Z',D=tondo([[52,33],[112,18],[112,234],[52,213]],[7,9,9,4]),Q=(a,b,c,d)=>tondo([[64,a],[98,b],[98,c],[64,d]],7);
 return svg('14 4 210 238',terra(112,216,92,9)+p('M108 230L164 212L224 238H114Z','#FFE27A')+
  vol(F,'viola',{luce:[6,6],lampo:[62,18,18,3.6]})+vol(V,'luce',{luce:[-20,6],poi:p('M164 32V214H146V32Z','#FFF6C8')})+stella(145,84,14,'#fff')+stella(140,138,8,'#fff')+
  su(D,V,T.luce[1],9,2,.75)+p(tondo([[104,20],[124,22],[124,231],[104,234]],6),T.arancio[3])+
  vol(D,'arancio',{luce:[7,5]})+
  [Q(54,46,112,113),Q(131,131,206,196)].map((d,i)=>p(d,T.arancio[1])+dentro(d,p(d,T.arancio[3],.35),g('translate(5 5)',p(d,T.arancio[0])))).join('')+ell([66,42,9,3,-11],T.arancio[2])+
  vol(el(101,122,9.5),'oro',{luce:[3,3],lampo:[98,118.5,3.2,2,-30]}))};
// la croce è verde, come quella delle farmacie: la rossa su bianco è un emblema protetto
A.medico=()=>{const B=rr(14,58,212,138,28),C='M104 88H136Q142 88 142 94V113H161Q167 113 167 119V143Q167 149 161 149H142V168Q142 174 136 174H104Q98 174 98 168V149H79Q73 149 73 143V119Q73 113 79 113H98V94Q98 88 104 88Z';
 const cer=vol(rr(-38,-14,76,28,14),'pelle',{luce:[3,3]})+p(rr(-14,-14,28,28,3),'#FFE6CB')+[[-6,-5],[6,-5],[-6,5],[6,5]].map(([x,y])=>ell([x,y,2.4],T.pelle[1])).join('');
 return svg('6 12 232 204',terra(122,205,106,9)+
  tr('M82 62V42Q82 27 97 27H143Q158 27 158 42V62',T.corallo[1],17)+tr('M80 60V41Q80 25 95 25H141Q156 25 156 40',T.corallo[0],10)+
  p(rr(14,66,212,140,28),T.bianco[3])+vol(B,'bianco',{luce:[7,7]})+dentro(B,p('M0 50H48V230H0Z',T.corallo[1])+p('M0 50H42V230H0Z',T.corallo[0])+p('M192 50H240V230H192Z',T.corallo[1])+p('M192 50H220V188H192Z',T.corallo[0]))+
  ell([30,78,5,12,24],T.corallo[2])+vol(rr(68,50,28,24,7),'oro',{luce:[4,4]})+vol(rr(144,50,28,24,7),'oro',{luce:[4,4]})+
  p(C,T.bianco[1])+g('translate(-1 -1)',vol(C,'menta',{luce:[5,5],lampo:[108,99,5,3,-30]}))+
  g('translate(196 184) rotate(-28)',p(rr(-35,-10,76,28,14),T.corallo[3],.5)+cer))};
A.termometro=()=>{const S=rr(62,8,76,170,38)+el(100,172,56),V=rr(77,23,46,150,23)+el(100,172,41),L=rr(89,96,22,80,11)+el(100,172,31);
 return svg('37 5 134 236',terra(100,230,60,8)+g('rotate(12 100 172)',
  vol(S,'azzurro',{luce:[8,5],lampo:[72,34,4,14,14]})+vol(V,'vetro',{luce:[-6,-3]})+p(rr(89,36,22,120,11),'#fff')+
  vol(L,'corallo',{luce:[6,5],lampo:[88,160,8,5.4,-36]})+[48,66,84,102,120].map((y,i)=>tr(`M${i%2?115:112} ${y}H121`,T.azzurro[3],5)).join('')))};
A.lente=()=>{const O=el(92,92,82),m=rr(-17,0,34,92,16);
 return svg('4 4 224 232',terra(134,226,86,8)+g('translate(146 146) rotate(-45)',vol(rr(-10,-8,20,40,5),'oro',{luce:[-3,4,9,30]}),vol(m,'legno',{luce:[-6,40,14,50],lampo:[-6,44,3.6,16]}),vol(rr(-20,18,40,18,8),'oro',{luce:[-5,25,18,8]}))+
  vol(O,'oro',{luce:[7,7],lampo:[40,40,17,5.4,-45]})+p(el(92,92,64),T.oro[3])+vol(el(92,92,61),'vetro',{luce:[-8,-7]})+
  tr('M50 86A43 43 0 0 1 80 51','#fff',11)+ell([48,104,5.5],'#fff')+tr('M112 140A50 50 0 0 0 139 113','#fff',6))};
A.occhiali=()=>{const l=x=>tondo([[x,66],[x+104,66],[x+97,146],[x+8,146]],[20,20,44,44]),v=x=>tondo([[x+12,78],[x+92,78],[x+86,134],[x+18,134]],[12,12,34,34]);
 const asta=(d)=>tr(d,T.notte[1],15)+tr(d,T.notte[0],7);
 const len=x=>vol(l(x),'notte',{luce:[4,5],lampo:[x+30,72,13,2.8]})+vol(v(x),['#7450CE','#4B2E9A'],{luce:[-5,-6],poi:p(`M${x+26} 150L${x+62} 70H${x+80}L${x+44} 150Z`,'#9C7DF0')+p(`M${x+52} 150L${x+88} 70H${x+95}L${x+59} 150Z`,'#9C7DF0')});
 return svg('10 8 226 150',terra(118,146,100,8)+asta('M27 86L78 32Q88 22 96 34L101 44')+asta('M196 86L212 32Q216 20 224 32L227 42')+g('translate(8 13) scale(.86)',
  tr('M104 84Q120 68 136 84',T.notte[1],15)+tr('M104 81Q120 66 134 80',T.notte[0],8)+len(8)+len(128)+
  vol(el(24,79,5.6),'oro',{luce:[2,2]})+vol(el(216,79,5.6),'oro',{luce:[2,2]})))};
A.cappello=()=>{const C='M62 34C62 20 178 20 178 34C178 70 168 110 172 164C160 184 80 184 68 164C72 110 62 70 62 34Z',B=el(120,168,102,30);
 return svg('6 8 230 208',terra(122,200,102,9)+
  g('translate(196 72) rotate(38)',vol(rr(-8,-56,16,140,8),'notte',{luce:[5,0]}),vol(rr(-9,-58,18,34,8),'bianco',{luce:[5,2]}))+
  p(el(120,173,102,30),T.notte[3])+vol(B,'notte',{luce:[4,7],lampo:[48,158,18,4,-14]})+su(C,B,T.notte[3],7,7,.7)+
  vol(C,'notte',{luce:[18,-4],poi:p('M50 120Q120 150 190 120V152Q120 184 50 152Z',T.corallo[1])+p('M50 120Q110 148 154 134V165Q100 176 50 152Z',T.corallo[0])+ell([84,144,10,3.4,12],T.corallo[2])})+
  p(el(120,33,58,13),T.notte[1])+p(el(119,31.5,56,11.5),T.notte[2])+tr('M82 62Q84 86 82 108',T.notte[2],8)+
  stella(34,64,17,T.oro[0])+stella(58,28,9,T.oro[0])+stella(214,118,10,T.oro[0]))};


/* tocco posato su un diploma arrotolato */
A.cappelloLaurea=()=>{const R0=rr(34,150,176,48,24),P=tondo([[122,14],[230,62],[122,112],[12,62]],[16,12,16,12]),C='M62 82H182V132Q182 152 122 152Q62 152 62 132Z';
 return svg('9 10 226 202',terra(122,200,100,9)+
  vol(R0,'crema',{luce:[4,12],lampo:[92,158,16,3.4]})+vol(el(196,174,14,24),'crema',{luce:[2,2]})+tr('M197 163Q190 166 190 174Q190 183 197 184Q202 183 202 176Q201 171 196 173',T.crema[3],4)+
  su(C,R0,T.crema[3],3,14,.6)+vol(rr(94,149,24,50,6),'corallo',{luce:[4,10]})+vol('M88 176L76 206L90 201L100 210L108 178Z','corallo',{luce:[4,3]})+vol('M106 178L116 210L124 200L138 203L122 174Z','corallo',{luce:[4,3]})+vol(el(106,176,12),'corallo',{luce:[3,3],lampo:[102,171,4,2.2,-30]})+
  vol(C,'azzurro',{luce:[24,4]})+su(P,C,T.azzurro[3],4,12,.6)+
  p(tondo([[122,24],[230,72],[122,122],[12,72]],[16,12,16,12]),T.azzurro[3])+vol(P,'azzurro',{luce:[5,6],lampo:[72,46,22,4.4,-24]})+
  tr('M124 64Q176 66 200 82V118',T.oro[1],8)+tr('M122 62Q174 64 198 80V118',T.oro[0],5)+vol('M190 124H208L215 156Q199 164 184 156Z','oro',{luce:[5,1]})+tr('M196 138L194 154M204 138L206 154',T.oro[1],3)+vol(el(199,122,11),'oro',{luce:[3,3],lampo:[196,118,3.6,2,-30]})+vol(el(122,60,13,8),'oro',{luce:[2,2.5]}))};
A.maschera=()=>{const M='M120 96C92 72 40 68 16 88C10 130 28 178 72 180C98 180 106 160 120 160C134 160 142 180 168 180C212 178 230 130 224 88C200 68 148 72 120 96Z',o='M42 118C58 100 88 106 100 130C86 148 54 146 42 118Z',o2='M198 118C182 100 152 106 140 130C154 148 186 146 198 118Z';
 const piuma=(x,y,a,l,t)=>g(`translate(${x} ${y}) rotate(${a})`,vol(`M0 0C-26 ${-l*.2} -24 ${-l*.86} 0 ${-l}C24 ${-l*.86} 26 ${-l*.2} 0 0Z`,t,{luce:[6,3],lampo:[-8,-l*.68,3.6,l*.13,6]}),tr(`M0 ${-l*.1}V${-l*.76}`,T[t][1],4));
 return svg('6 -20 228 256',terra(146,226,82,8)+vol(rr(184,120,15,108,7),'oro',{luce:[4,0]})+
  piuma(120,98,-44,86,'corallo')+piuma(120,98,44,86,'corallo')+piuma(120,98,-23,102,'menta')+piuma(120,98,23,102,'menta')+piuma(120,98,0,112,'oro')+
  p(M.replace(/^/,''),T.viola[3])+g('translate(0 -5)',vol(M,'viola',{luce:[7,7],lampo:[44,88,20,5.4,-12]})+[o,o2].map(d=>tr(d,T.oro[1],13)+g('translate(-1.2 -1.4)',tr(d,T.oro[0],9))+p(d,T.notte[3])+dentro(d,g('translate(5 6)',p(d,T.notte[1])))).join('')+
  vol(el(120,104,15),'oro',{luce:[4,4]})+vol(el(120,104,8.5),'corallo',{luce:[2.4,2.4],lampo:[117,101,2.6,1.6,-30]})))};
/* un dado visto da uno spigolo: tre facce, i puntini schiacciati come la loro faccia */
const dado=(x,y,s,a,t,punti)=>{const u=.866*s,v=.5*s,S=tondo([[0,-s],[u,-v],[u,v],[0,s],[-u,v],[-u,-v]],s*.2),[L,O,Z]=T[t],F=(m,n)=>g(`matrix(${m.map(f).join(' ')})`,({1:[[.5,.5]],2:[[.28,.28],[.72,.72]],3:[[.24,.24],[.5,.5],[.76,.76]],5:[[.25,.25],[.75,.25],[.5,.5],[.25,.75],[.75,.75]]})[n].map(([i,j])=>ell([i,j,n>1?.105:.15],n>1?T.notte[0]:T.corallo[1])).join(''));
 return g(`translate(${x} ${y}) rotate(${a})`,p(S,O),dentro(S,p(tondo([[-u,-v],[0,0],[0,s*1.3],[-u*1.2,s]],s*.12),L),p(tondo([[0,-s*1.05],[u*1.06,-v],[0,0],[-u*1.06,-v]],s*.12),Z)),F([-u,-v,u,-v,0,0],punti[0]),F([u,v,0,s,-u,-v],punti[1]),F([u,-v,0,s,0,0],punti[2]))};
A.dadi=()=>svg('6 -2 236 214',terra(126,202,106,9)+dado(166,82,78,14,'oro',[3,2,5])+dado(82,128,78,-9,'bianco',[1,3,2]));
/* le tessere cadono verso destra, ognuna appoggiata alla vicina: [piede, giro, colore, puntini sopra, puntini sotto] */
A.domino=()=>{const w=58,h=138,D=rr(-w,-h,w,h,11),P={0:[],1:[[0,0]],2:[[-10,-12],[10,12]],3:[[-12,-14],[0,0],[12,14]],4:[[-11,-12],[11,-12],[-11,12],[11,12]],5:[[-12,-13],[12,-13],[0,0],[-12,13],[12,13]]};
 const X=[[46,60,'corallo',4,1],[136,30,'viola',2,0],[230,0,'mare',2,3]];
 const una=([x,a,t,n,m],i)=>{const v=X[i-1],c=Math.cos(a*Math.PI/180),q=Math.sin(a*Math.PI/180),y=188,k=(r,b)=>P[r].map(([i,j])=>ell([-w/2+i,b+j,6],T[t][t==='menta'?3:1])).join('');
  return g(`translate(${x} ${y}) rotate(${a})`,g(`translate(${f(6*c+3*q)} ${f(3*c-6*q)})`,p(D,T.lilla[3])),vol(D,'bianco',{luce:[f(5*c+4*q),f(4*c-5*q)]}),v?dentro(D,g(`rotate(${-a}) translate(${v[0]-x+10} 5) rotate(${v[1]})`,p(D,T.bianco[3],.8))):'',tr(`M${-w+9} ${-h/2}H-9`,T.bianco[3],4),k(n,-h*.755),k(m,-h*.245))};
 return svg('2 34 240 164',terra(126,188,112,8)+tr('M22 104Q32 68 66 52M50 106Q58 88 78 78',T.viola[0],7)+X.map((q,i)=>una(q,i)).reverse().join(''))};
A.salvagente=()=>{const O=[112,108],D=anello(...O,92,40),sp=(a,b,r=130)=>{const q=t=>[O[0]+r*Math.cos(t*Math.PI/180),O[1]+r*Math.sin(t*Math.PI/180)].map(f).join(' ');return`M${O.join(' ')}L${q(a)}A${r} ${r} 0 0 1 ${q(b)}Z`},bande=[45,135,225,315];
 const c=(a,r)=>[O[0]+r*Math.cos(a*Math.PI/180),O[1]+r*Math.sin(a*Math.PI/180)].map(f).join(' '),corda=bande.map(a=>`M${c(a+3,91)}Q${c(a+45,124)} ${c(a+87,91)}`).join('');
 return svg('6 2 212 216',terra(112,206,72,8)+tr(corda,T.oro[1],9)+g('translate(-1 -1.5)',tr(corda,T.oro[0],5.5))+
  vol(D,'corallo',{luce:[7,7]})+bande.map(a=>dentro(sp(a-17,a+17),vol(D,'bianco',{luce:[7,7]}))).join('')+
  tr('M38.500 114A74 74 0 0 1 43 84',T.corallo[2],9)+tr('M91 39A74 74 0 0 1 116 35',T.corallo[2],9)+[45,135,225,315].map(a=>g(`translate(${O.join(' ')}) rotate(${a})`,p(rr(84,-9,16,18,6),T.oro[3]),p(rr(83,-10,14,17,6),T.oro[0]))).join(''))};
A.mondo=()=>{const S=el(108,98,74),V='verde';
 return svg('24 2 184 236',terra(110,226,74,9)+vol(rr(98,180,24,34,6),'oro',{luce:[8,0]})+vol('M54 226C54 206 78 202 110 202C142 202 166 206 166 226Q166 230 160 230H60Q54 230 54 226Z','legno',{luce:[5,5],lampo:[84,210,16,3.2,-6]})+
  tr('M143 15A90 90 0 1 1 73 181',T.oro[1],14)+g('translate(-1.500 -1.500)',tr('M143 15A90 90 0 1 1 73 181',T.oro[0],8.5))+
  vol(S,'azzurro',{luce:[9,9],poi:g('rotate(18 108 98)',[['M52 40C74 26 104 30 110 44C114 58 98 58 94 70C90 82 78 78 74 90C66 92 50 82 40 66Z'],['M86 104C104 96 122 108 120 122C116 138 104 142 102 164C92 166 88 146 84 132C80 120 78 110 86 104Z'],['M134 34C150 30 176 50 188 84C182 104 172 96 162 104C152 110 152 88 140 82C128 74 134 62 130 52C126 44 128 36 134 34Z'],['M150 126C160 118 174 122 172 134C168 146 150 150 146 140C144 134 146 130 150 126Z']].map(([d])=>p(d,T.verde[1])+dentro(d,g('translate(-5 -5)',p(d,T.verde[0])))).join(''))+ell([70,58,17,7,-42],'#E6F4FF')})+
  vol(el(143,17,10),'oro',{luce:[3,3],lampo:[140,14,3.2,2,-30]})+vol(el(74,180,10),'oro',{luce:[3,3]}))};
A.bussola=()=>{const q=(d,t)=>vol(d,t,{luce:[0,0]});
 return svg('18 2 188 238',terra(112,228,76,8)+p(anello(112,28,25,13),T.oro[3])+g('translate(-1.500 -1.500)',p(anello(112,28,23,14),T.oro[0]))+vol(rr(98,40,28,22,7),'oro',{luce:[5,3]})+
  vol(el(112,142,88),'oro',{luce:[7,7],lampo:[55,84,18,5.6,-45]})+p(el(112,142,69),T.oro[3])+vol(el(112,142,66),'bianco',{luce:[-6,-6]})+
  [0,90,180,270].map(a=>g(`rotate(${a} 112 142)`,p(rr(107.5,83,9,18,4.5),T.notte[0]))).join('')+[45,135,225,315].map(a=>g(`rotate(${a} 112 142)`,ell([112,90,3.6],T.bianco[3]))).join('')+
  g('rotate(38 112 142)',p('M112 84L135 142H89Z',T.corallo[1])+p('M112 84V142H89Z',T.corallo[0])+p('M112 200L135 142H89Z',T.mare[1])+p('M112 200V142H89Z',T.mare[0]))+vol(el(112,142,11),'oro',{luce:[3,3],lampo:[108.500,138,3.6,2.2,-30]}))};
A.binocolo=()=>{const canna=x=>tondo([[x-25,42],[x+25,42],[x+45,146],[x-45,146]],[10,10,16,16]);
 const uno=x=>vol(rr(x-22,18,44,34,10),'bruno',{luce:[5,3],lampo:[x-8,24,7,2.6]})+vol(canna(x),'notte',{luce:[9,3],lampo:[x-20,76,4,16,11]})+dentro(canna(x),p(rr(x-50,58,100,9,0),T.oro[1])+p(rr(x-50,58,x<100?62:62,9,0),T.oro[0]))+
  vol(el(x,160,50,46),'notte',{luce:[6,6]})+p(el(x,161,38,35),T.notte[3])+vol(el(x,161,34.500,31.500),'azzurro',{luce:[-5,-5]})+dentro(el(x,161,34.500,31.500),g(`translate(${x} 161) rotate(32)`,p(rr(-20,-50,15,100,0),'#BADCFF'),p(rr(1,-50,7,100,0),'#BADCFF')));
 return svg('4 -8 232 224',terra(120,205,98,8)+tr('M44 44C2 -14 60 6 120 4C180 2 236 -14 196 44',T.corallo[1],13)+g('translate(-1 -1.500)',tr('M44 44C2 -14 60 6 120 4C180 2 236 -14 196 44',T.corallo[0],8))+
  vol(rr(92,74,56,46,9),'notte',{luce:[4,5]})+uno(66)+uno(174)+vol(rr(106,60,28,34,9),'oro',{luce:[6,4],lampo:[115,67,4.4,2.2]})+tr('M114 76V86M121 76V86',T.oro[3],3))};
A.microscopio=()=>{const b='M116 62C178 40 222 98 206 150Q198 180 168 198';
 return svg('33 0 195 238',terra(130,226,94,8)+tr(b,T.azzurro[1],31)+g('translate(-3 -3)',tr(b,T.azzurro[0],23))+tr('M160 61Q186 72 196 100',T.azzurro[2],5)+vol(rr(42,196,176,30,15),'azzurro',{luce:[5,6],lampo:[74,204,20,3.6]})+
  vol(rr(56,158,132,17,8),'notte',{luce:[4,5]})+vol(rr(82,151,58,8,4),'vetro',{luce:[3,2]})+ell([112,151,11,5],T.corallo[0])+
  g('translate(100 82) rotate(-22)',vol(rr(-12,40,24,30,6),'oro',{luce:[7,0]}),vol(rr(-15,-80,30,34,8),'notte',{luce:[8,-2],lampo:[-5,-68,2.6,8]}),vol(rr(-26,-54,52,104,14),'azzurro',{luce:[11,-3],lampo:[-15,-22,4.400,17]}),p(rr(-26,18,52,11,0),T.oro[1]),p(rr(-26,18,41,11,0),T.oro[0]),vol(rr(-21,-60,42,14,6),'oro',{luce:[9,1]}))+
  p(el(182,134,17),T.azzurro[3],.55)+vol(el(180,131,16),'oro',{luce:[4.500,4.500],lampo:[174,125,4.600,2.800,-35]})+vol(el(180,131,6),'oro',{luce:[-2,-2]}))};
A.megafono=()=>{const C='M66 66L152 18Q166 14 166 30V170Q166 186 152 182L66 134Z',on=[[196,44],[216,68]].map(([x,h])=>`M${x} ${100-h*.62}Q${x+h*.42} 100 ${x} ${100+h*.62}`);
 return svg('6 6 234 222',terra(112,216,92,8)+g('rotate(-10 110 110)',
  vol(tondo([[62,120],[102,120],[116,206],[78,212]],[4,4,14,14]),'notte',{luce:[7,2]}),vol(rr(16,62,66,78,20),'bianco',{luce:[5,9],lampo:[0,0,0,0]}),vol(rr(12,80,16,42,8),'corallo',{luce:[4,4]}),
  vol(C,'corallo',{luce:[-14,13],lampo:[112,54,26,5.6,-29]}),vol(rr(58,58,16,86,8),'oro',{luce:[4,8]}),
  vol(el(160,100,25,86),'corallo',{luce:[5,3]}),p(el(162,100,17.500,73),T.vino[1]),dentro(el(162,100,17.500,73),p(el(172,104,17,70),T.vino[0])),vol(el(161,100,11,24),'oro',{luce:[3,3]}),
  tr(on[0],T.oro[1],12),g('translate(-1.200 -1.200)',tr(on[0],T.oro[0],8)),tr(on[1],T.oro[1],12),g('translate(-1.200 -1.200)',tr(on[1],T.oro[0],8))))};
A.campana=()=>{const B='M120 56C74 56 66 98 62 138C60 164 48 172 36 184H204C192 172 180 164 178 138C174 98 166 56 120 56Z';
 return svg('16 13 208 220',terra(120,222,84,8)+vol(el(120,204,23,20),'bruno',{luce:[5,5],lampo:[112,208,5,2.600,-30]})+vol(B,'oro',{luce:[26,-4],lampo:[84,112,7,25,14]})+tr('M66 146Q120 158 174 146',T.oro[1],6)+su(rr(24,176,192,24,12),B,T.oro[3],0,-7,.4)+vol(rr(24,176,192,26,13),'oro',{luce:[6,7],lampo:[62,183,22,3.400]})+
  su(el(86,56,40,17)+el(158,56,40,17),B,T.oro[3],3,5,.45)+vol('M108 52L84 98L101 94L110 108L124 58Z','corallo',{luce:[5,3]})+vol('M132 52L156 96L140 94L130 107L116 58Z','corallo',{luce:[6,4]})+
  vol('M118 44C98 8 48 6 48 38C48 70 98 74 118 44Z','corallo',{luce:[6,6],lampo:[72,26,12,4,-14]})+vol('M122 44C142 8 192 6 192 38C192 70 142 74 122 44Z','corallo',{luce:[7,6],lampo:[154,27,10,3.600,-24]})+tr('M72 42Q90 48 106 45M168 42Q150 48 134 45',T.corallo[1],5)+vol(rr(103,28,34,34,14),'corallo',{luce:[5,5],lampo:[114,37,6,3,-20]}))};
A.molla=()=>{const su1=rr(28,14,168,30,15),giu=rr(28,188,168,30,15),L=[52,32,26,34],Rr=[182,196,196,182],y=i=>50+i*35,
 dav=i=>`M${L[i]} ${y(i)}C${L[i]} ${y(i)+27} ${Rr[i]} ${y(i)+40} ${Rr[i]} ${y(i)+17}`,die=i=>`M${Rr[i]} ${y(i)+17}C${Rr[i]} ${y(i)+2} ${L[i+1]} ${y(i)+18} ${L[i+1]} ${y(i+1)}`;
 return svg('12 2 200 228',terra(112,218,90,9)+vol(giu,'corallo',{luce:[5,6],lampo:[58,196,20,3.400]})+tr(`M60 40Q52 44 52 50${die(0)}${die(1)}${die(2)}M182 172Q184 182 170 190`,T.azzurro[3],15)+
  [0,1,2,3].map(i=>tr(dav(i),T.azzurro[1],21)+g('translate(-1 -3)',tr(dav(i),T.azzurro[0],13.500))+tr(`M${L[i]+17} ${y(i)+13}Q${L[i]+32} ${y(i)+20} ${L[i]+48} ${y(i)+22}`,T.azzurro[2],4.600)).join('')+
  vol(su1,'corallo',{luce:[5,6],lampo:[58,22,20,3.400]}))};
A.ragnatela=()=>{const O=[120,108],r=[[-150,96],[-108,84],[-62,92],[-22,104],[18,98],[62,84],[108,80],[152,92]],q=(a,k)=>[O[0]+Math.cos(a*Math.PI/180)*k,O[1]+Math.sin(a*Math.PI/180)*k],giro=t=>r.map(([a,k],i)=>{const[b,m]=r[(i+1)%8],P=q(a,k*t),Z=q(b,m*t),c=[(P[0]+Z[0])/2*.8+O[0]*.2,(P[1]+Z[1])/2*.8+O[1]*.2];return`${i?'':'M'+P.map(f).join(' ')}Q${c.map(f).join(' ')} ${Z.map(f).join(' ')}`}).join('')+'Z';
 const fili=r.map(([a,k])=>`M${O.join(' ')}L${q(a,k*1.12).map(f).join(' ')}`).join('')+giro(.94)+giro(.64)+giro(.34);
 const ramo=(d,w)=>tr(d,T.legno[1],w)+g('translate(-2 -2)',tr(d,T.legno[0],w-7)),foglia=(x,y,a)=>g(`translate(${x} ${y}) rotate(${a})`,vol('M0 0C-15 -8 -14 -28 0 -38C14 -28 15 -8 0 0Z','verde',{luce:[5,2]}));
 return svg('-13 -10 265 246',terra(120,224,108,8)+ramo('M26 220C36 160 14 96 34 16M25 134L8 96',18)+ramo('M214 220C202 160 226 100 204 18M214 92L232 64',18)+foglia(36,22,38)+foglia(204,24,-34)+foglia(10,100,-30)+foglia(231,68,24)+foglia(30,176,58)+
  p(giro(.94),'#fff',.45)+g('translate(1.500 2)',tr(fili,T.lilla[3],4.500,.55))+tr(fili,'#fff',4.200)+
  tr('M120 108V150','#fff',4.200)+tr('M98 168Q76 150 70 170M96 178Q72 172 66 190M100 188Q82 192 80 206M142 168Q164 150 170 170M144 178Q168 172 174 190M140 188Q158 192 160 206',T.viola[3],6.500)+
  vol(el(120,176,30,28),'viola',{luce:[5,5],lampo:[103,159,8,4,-35]})+occhio(109,174,.82)+occhio(132,174,.82)+tr('M113 192Q120 198 127 192',T.viola[3],3.600))};
/* le ruote hanno tutte lo stesso dente: così si incastrano davvero. n = denti, a = giro del primo dente. giroDi mette un vuoto dove la ruota A ha un dente */
const ruota=(n,a,t)=>{const r=n*6,h=x=>+x.toFixed(1),q=(i,d,k)=>{const b=(a+(i+d)*360/n)*Math.PI/180;return[Math.cos(b)*(r+k),Math.sin(b)*(r+k)]},D='M'+Array.from({length:n},(_,i)=>{const[A1,B,C,D1]=[q(i,-.34,-8.5),q(i,-.21,8),q(i,.21,8),q(i,.34,-8.5)],m=(P,Z,k)=>[P[0]+(Z[0]-P[0])*k,P[1]+(Z[1]-P[1])*k].map(h).join(' ');return`${m(A1,A1,0)}L${m(B,A1,.35)}Q${m(B,B,0)} ${m(B,C,.28)}L${m(C,B,.28)}Q${m(C,C,0)} ${m(C,D1,.35)}L${m(D1,D1,0)}`}).join('L')+'Z'+buco(0,0,r*.27);
 return g('translate(3 4)',p(D,T[t][3]))+vol(D,t,{luce:[3.5,3.5]})+p(anello(0,0,r*.7,r*.27),T[t][1])+g('translate(-2 -2)',p(anello(0,0,r*.66,r*.31),T[t][2]))+g('translate(1 1)',p(anello(0,0,r*.6,r*.33),T[t][0]))};
A.ingranaggi=()=>{const fa=6,x=78,y=156,giroDi=(ang,n)=>{const d=(ang-fa)/(360/11);return ang+180+(.5+d-Math.round(d))*360/n},metti=(ang,n,t)=>g(`translate(${f(x+(11+n)*6*Math.cos(ang*Math.PI/180))} ${f(y+(11+n)*6*Math.sin(ang*Math.PI/180))})`,ruota(n,giroDi(ang,n),t));
 return svg('2 8 246 232',terra(124,228,108,8)+metti(-58,7,'azzurro')+metti(8,8,'oro')+g(`translate(${x} ${y})`,ruota(11,fa,'corallo')))};
A.mixer=()=>{const D=tondo([[36,34],[204,34],[232,190],[8,190]],[16,16,18,18]),X=i=>[0,1,2,3].map(j=>0)&&0,cols=['corallo','oro','menta','azzurro'],x=(i,y)=>120+(i-1.5)*(42+(y-34)*.075);
 const man=(i)=>{const X=x(i,72);return p(el(X+2,75,18,15),T.viola[3],.7)+vol(el(X,72,18,15.500),'notte',{luce:[3,3]})+vol(el(X,68,13.500,11.500),cols[i],{luce:[3,3]})+g(`translate(${f(X)} 68) rotate(${[-40,18,62,-8][i]})`,p(rr(-2.500,-11,5,12,2.500),'#fff'))};
 const cur=i=>{const Y=[128,152,116,140][i],a=x(i,108),b=x(i,172),X=a+(b-a)*(Y-108)/64;return tr(`M${f(a)} 108L${f(b)} 172`,T.viola[3],9)+p(rr(X-15,Y-7,34,20,7),T.viola[3],.7)+vol(rr(X-17,Y-11,34,21,7),cols[i],{luce:[4,5]})+tr(`M${f(X-8)} ${Y-1}H${f(X+7)}`,'#fff',4)};
 return svg('2 24 236 200',terra(120,206,114,8)+p(tondo([[36,52],[204,52],[232,208],[8,208]],[16,16,18,18]),T.viola[3])+vol(D,'viola',{luce:[5,6],lampo:[60,42,16,3]})+[0,1,2,3].map(i=>man(i)+cur(i)).join(''))};
/* il martelletto batte sulla sua base; sotto il colpo, tre trattini */
A.martello=()=>{const B=rr(10,166,122,42,14),M='M-9 26H9L14 142Q15 158 0 158Q-15 158 -14 142Z',t=(x,y,w,h,r,k,l)=>vol(rr(x,y,w,h,r),k,{luce:[-1,13],lampo:l});
 return svg('2 11 214 212',terra(112,210,96,9)+vol(B,'legno',{luce:[5,12],lampo:[44,178,16,3.400]})+p(rr(10,186,122,9,0),T.oro[1])+p(rr(10,186,112,9,0),T.oro[0])+
  su(rr(28,146,70,24,10),B,T.legno[3],4,4,.55)+
  g('translate(120 84) rotate(-31)',vol(M,'legno',{luce:[7,-1],lampo:[-6,96,2.800,26]}),vol(rr(-15,128,30,13,5),'oro',{luce:[7,1]}),vol(rr(-17,24,34,20,7),'oro',{luce:[6,-3]}),
   t(-60,-31,120,62,8,'legno',[-8,-20,20,4.400]),t(-82,-40,34,80,13,'legno',[-67,-28,7,4.600]),t(48,-40,34,80,13,'legno',[62,-28,7,4.600]),t(-46,-35,14,70,6,'oro'),t(32,-35,14,70,6,'oro')))};
A.metro=()=>{const C='M14 100C14 50 44 24 94 24H128C156 24 170 40 170 68V176Q170 196 150 196H34Q14 196 14 176Z';
 return svg('6 9 266 200',terra(140,198,128,9)+vol(rr(120,162,136,30,3),'crema',{luce:[0,6]})+tr('M191 164V175M205 164V181M219 164V175M233 164V181',T.notte[0],5.500)+vol(rr(248,154,18,48,7),'corallo',{luce:[5,3]})+
  vol(C,'oro',{luce:[8,8],lampo:[50,56,20,6,-44]})+vol(rr(152,146,28,52,9),'notte',{luce:[5,5]})+vol(rr(96,12,40,22,8),'corallo',{luce:[4,4]})+
  p(el(90,112,54),T.oro[1])+vol(el(90,112,48),'notte',{luce:[7,7],lampo:[62,84,11,4,-45]})+vol(el(90,112,25),'corallo',{luce:[5,5],lampo:[80,101,6,3,-35]})+p(el(90,112,7),T.corallo[3]))};
/* una tessera: lato 92, con i nodi tondi. giu/destra: 1 = sporge, -1 = rientra, 0 = liscio */

A.palloncino=()=>{const B='M110 10C158 10 188 46 188 90C188 138 146 168 118 178H102C74 168 32 138 32 90C32 46 62 10 110 10Z',F='M110 190C140 206 92 214 110 232';
 return svg('26 4 168 284',terra(112,278,46,8)+moneta(111,254,23,-8)+tr(F,T.notte[0],6)+vol(rr(101,228,20,11,5.500),'notte',{luce:[3,3]})+
  vol(B,'corallo',{luce:[98,78,80,88,10],lampo:[66,58,14,28,30]})+ell([54,100,5.500,9,8],T.corallo[2])+vol('M110 170L130 194Q110 202 90 194Z','corallo',{luce:[6,3]})+vol(rr(96,169,28,13,6.500),'corallo',{luce:[4,4]}))};
A.bersaglio=()=>{const c=[112,100],[x,y]=c;
 return svg('10 -6 226 244',terra(114,226,88,8)+vol(tondo([[78,150],[98,150],[66,228],[44,228]],7),'legno',{luce:[7,2]})+vol(tondo([[126,150],[146,150],[180,228],[158,228]],7),'legno',{luce:[7,2]})+vol(rr(103,160,18,56,7),'bruno',{luce:[6,0]})+
  g('translate(4 6)',p(el(x,y,92),T.corallo[3]))+vol(el(x,y,92),'corallo',{luce:[7,7],lampo:[50,40,15,5,-45]})+vol(el(x,y,70),'bianco',{luce:[-5,-5]})+vol(el(x,y,48),'corallo',{luce:[-5,-5]})+vol(el(x,y,26),'bianco',{luce:[-4,-4]})+p(el(x,y,11),T.corallo[1])+
  tr('M120 106L190 60',T.corallo[3],9,.45)+tr('M112 100L186 30',T.legno[1],11)+tr('M111 99L185 29',T.legno[0],6)+
  vol('M178 38L174 10L196 -4L200 18Z','oro',{luce:[4,2]})+vol('M180 38L208 40L226 20L202 17Z','mare',{luce:[3,4]}))};
A.bandiera=()=>{const B='M66 24C98 6 122 48 154 34C178 24 196 22 214 28Q220 30 218 38C210 62 210 84 218 108Q220 118 208 116C188 112 172 118 152 126C120 138 98 100 66 116Z';
 return svg('18 2 208 238',terra(78,226,56,8)+vol(rr(26,202,84,26,12),'notte',{luce:[4,6],lampo:[48,209,11,3]})+vol(rr(38,188,60,22,9),'notte',{luce:[4,5]})+vol(rr(60,18,15,178,6),'legno',{luce:[6,0]})+
  g('translate(3 6)',p(B,T.menta[3]))+vol(B,'menta',{luce:[5,8],poi:p('M112 0C104 40 104 90 118 150H146C132 100 134 50 142 0Z',T.menta[2],.6)+p('M178 0C172 50 174 90 184 150H240V0Z',T.menta[1],.45)})+vol(el(67.500,17,14),'oro',{luce:[4,4],lampo:[62,11,4.400,2.600,-30]}))};
A.scudo=()=>{const S='M112 10C138 28 172 36 198 36Q208 36 208 48V112C208 172 160 206 112 230C64 206 16 172 16 112V48Q16 36 26 36C52 36 86 28 112 10Z',I=d=>`translate(${112*(1-d)} ${116*(1-d)}) scale(${d})`;
 return svg('8 4 208 238',terra(112,229,66,8)+vol(S,'oro',{luce:[7,7],lampo:[48,49,20,4.600,-8]})+g(I(.8),p(S,T.oro[3]),g('translate(0 0) ',''))+g(I(.775),vol(S,'azzurro',{luce:[-9,-9],poi:p('M112 0H230V240H112Z',T.azzurro[1])+p('M112 14V226C158 202 199 168 199 112V52C172 50 138 40 112 24Z',T.mare[0])}))+
  tr('M76 121L103 148L153 93',T.azzurro[3],23)+tr('M73 116L100 143L150 88','#fff',21))};
/* due tessere quasi unite: l=lato, lati [sopra,destra,sotto,sinistra] con 1 = sporge, -1 = rientra, 0 = liscio */
A.puzzle=()=>{const n=(x1,y1,x2,y2,k)=>{const L=Math.hypot(x2-x1,y2-y1),a=(x2-x1)/L,b=(y2-y1)/L,q=(u,v)=>[x1+a*u+b*v*k,y1+b*u-a*v*k].map(f).join(' ');return(k?`L${q(L/2-13,0)}C${q(L/2-5,5)} ${q(L/2-22,13)} ${q(L/2-20,24)}C${q(L/2-17,43)} ${q(L/2+17,43)} ${q(L/2+20,24)}C${q(L/2+22,13)} ${q(L/2+5,5)} ${q(L/2+13,0)}`:'')+`L${q(L-9,0)}`};
 const l=112,tess=([s,d,b,z])=>`M9 0${n(0,0,l,0,s)}Q${l} 0 ${l} 9${n(l,0,l,l,d)}Q${l} ${l} ${l-9} ${l}${n(l,l,0,l,b)}Q0 ${l} 0 ${l-9}${n(0,l,0,0,z)}Q0 0 9 0Z`,pz=(d,t,q)=>g('translate(4 9)',p(d,t[3]))+vol(d,t,{luce:[6,6],lampo:q});
 const L1=tess([1,1,0,-1]),M1=tess([-1,0,0,-1]);
 return svg('6 6 250 182',terra(132,176,118,9)+g('translate(130 50) rotate(5)',pz(M1,T.menta,[22,13,11,3.600,-6]))+g('translate(12 50)',pz(L1,['#B596F8','#8C6BE0','#DCCBFF','#5E3FB0'],[24,14,13,4,-6])))};
/* una passerella sull'acqua: i primi assi ci sono, uno è caduto, gli ultimi mancano; di là c'è la bandiera */
A.assi=()=>{const y=x=>104-15*Math.sin((x-30)/190*Math.PI),riva=(x,w)=>vol(rr(x,72,w,120,18),'mattone',{luce:[8,0]})+vol(rr(x-4,56,w+8,62,20),'verde',{luce:[5,14],lampo:[x+18,66,11,3.600]}),
  trave=(d,e,k,w)=>tr(`M${34+e} ${104+d}Q${126+e} ${74+d} ${218+e} ${104+d}`,k,w),asse=(x,i)=>g(`translate(${x} ${f(y(x+14))}) skewX(-20)`,p(rr(0,-34,30,46,6),T.legno[3]),vol(rr(0,-42,30,44,6),i%2?'legno':['#DB8A50','#A85F32','#F3B783'],{luce:[4,4],lampo:[9,-37,4.500,2.200]}),ell([15,-31,2.800],T.legno[3]),ell([15,-7,2.800],T.legno[3]));
 return svg('-6 4 272 196',terra(130,193,130,8)+vol(rr(30,130,204,62,10),'mare',{luce:[0,-10],poi:tr('M66 164q9 -8 18 0t18 0',T.mare[2],5.500)})+riva(0,52)+riva(208,52)+
  tr('M243 78V22',T.legno[1],9)+tr('M242 78V22',T.legno[0],5)+vol('M243 16C224 8 212 26 190 16L197 33L190 52C212 60 224 42 243 50Z','menta',{luce:[4,5]})+vol(el(242.500,15,8),'oro',{luce:[2.400,2.400]})+
  trave(-31,14,T.bruno[1],12)+trave(-33,14,T.bruno[0],7)+trave(2,0,T.bruno[1],12)+trave(0,0,T.bruno[0],7)+[31,62,93,124].map((x,i)=>asse(x,i)).join('')+
  dentro('M0 0H260V160Q196 150 178 162T140 160L0 200Z',g('translate(176 150) rotate(30)',p(rr(-13,-24,30,60,6),T.legno[3]),vol(rr(-15,-28,30,60,6),['#DB8A50','#A85F32','#F3B783'],{luce:[5,4],lampo:[-4,-22,4.500,2.200]}),ell([0,-16,2.800],T.legno[3])))+tr('M142 164q9 -8 18 0t18 0t18 0',T.mare[2],5.500))};
export {A};