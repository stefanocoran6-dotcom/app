// Casa, cibo e natura.
import {T,R,f,rr,el,arco,tondo,curva,ell,p,tr,g,dentro,vol,su,terra,moneta,taglio,occhio,foglia,ciuffo,nube,tinta,svg} from '../../sito/mano.js';
import {scritta} from './lettere.mjs';
const A={};
// i pezzi di questo gruppo: un tubo cicciotto (manici, cinghie), un ricciolo di vapore, una goccia tonda
const tubo=(d,t,w,s=w*.15)=>tr(d,tinta(t)[1],w)+g(`translate(${f(-s)} ${f(-s)})`,tr(d,tinta(t)[0],w*.64));
const vapore=(x,y,h,w=10)=>tubo(`M${x} ${y}C${x-h*.3} ${y-h*.3} ${x+h*.3} ${y-h*.62} ${x} ${y-h}`,'bianco',w,w*.13);
const gocciaD=(x,y,r)=>`M${f(x-r*.14)} ${f(y-r*1.92)}Q${f(x)} ${f(y-r*2.12)} ${f(x+r*.14)} ${f(y-r*1.92)}C${f(x+r*.36)} ${f(y-r*1.4)} ${f(x+r)} ${f(y-r*.75)} ${f(x+r)} ${f(y)}A${f(r)} ${f(r)} 0 0 1 ${f(x-r)} ${f(y)}C${f(x-r)} ${f(y-r*.75)} ${f(x-r*.36)} ${f(y-r*1.4)} ${f(x-r*.14)} ${f(y-r*1.92)}Z`;
const acqua=(x,y,r)=>vol(gocciaD(x,y,r),'azzurro',{luce:[r*.24,r*.2],lampo:[x-r*.42,y-r*.1,r*.17,r*.36,14]});

const casina=(muro,tetto,poi='',liscio='')=>{const M=rr(-50,-70,100,70,7),Q=tondo([[0,-132],[76,-62],[68,-46],[-68,-46],[-76,-62]],[16,9,8,8,9]);
 return vol(M,muro,{luce:[9,0]})+su(Q,M,tinta(muro)[3],3,8,.7)+vol(Q,tetto,{luce:[6,8],lampo:[-32,-92,17,4,-43],poi:liscio||tr('M-56 -62q9 11 18 0q9 11 18 0q9 11 18 0q9 11 18 0q9 11 18 0q9 11 18 0M-30 -84q9 11 18 0q9 11 18 0q9 11 18 0',tinta(tetto)[1],3.6)})+poi};
const usc=(x,w,h,t='viola')=>vol(arco(x-5,-h-5,w+10,h+5),'bianco',{luce:[3,3]})+vol(arco(x,-h,w,h),t,{luce:[4,4]})+ell([x+w-7,-h*.42,3.2],T.oro[0]);
const fin=(x,y,l)=>vol(rr(x-4,y-4,l+8,l+8,7),'bianco',{luce:[3,3]})+vol(rr(x,y,l,l,4),'luce',{luce:[4,4]})+tr(`M${x+l/2} ${y}v${l}M${x} ${y+l/2}h${l}`,'#fff',3.6);
const FI='M0 0C-28 0 -40 -20 -33 -43C-29 -56 -21 -60 -21 -73Q-20 -79 -14 -75C-6 -69 -4 -62 -3 -55C4 -66 7 -78 3 -92Q2 -100 9 -96C28 -84 42 -56 37 -31C33 -10 20 0 0 0Z';
const fiamma=(x,y,s,a=0)=>g(`translate(${x} ${y}) rotate(${a}) scale(${s})`,vol(FI,'corallo',{luce:[5,1]}),g('translate(1 0) scale(.72)',p(FI,'#FF9A3D')),g('translate(2 0) scale(.42)',p(FI,'#FFE27A')));
// una spiga cicciotta che nasce in x,y e sale; una pagnotta e una paglia del colore giusto
const spiga=(x,y,s=1,a=0,q=66)=>g(`translate(${x} ${y}) rotate(${a}) scale(${s})`,tubo(`M0 0V${-26-q}`,'oro',7),R(4,i=>foglia(-1,-q-i*22,35,-44,'sabbia')+foglia(1,-q-i*22,35,44,'sabbia')),foglia(0,-q-74,40,0,'sabbia'));
const crosta=['#EBA24E','#C06C2A','#FFD292','#8C4A19'];
const R6=(x,y,r)=>[0,1,2,3,4,5].map(i=>[x+r*1.12*Math.cos(i*1.0472+.3),y+r*1.12*Math.sin(i*1.0472+.3)]);
A.tazza=()=>{const B='M38 92H172C173 138 158 172 136 186Q132 189 126 189H84Q78 189 74 186C52 172 37 138 38 92Z',P=el(108,196,104,19),F='M30 134Q105 148 180 134V151Q105 165 30 151Z';
 return svg('0 0 226 226',terra(112,212,100,9)+vapore(80,62,42)+vapore(108,66,58,12)+vapore(136,62,38)+
  vol(P,'bianco',{luce:[106,192,101,16]})+tr('M26 194C40 206 74 209 108 209C142 209 176 206 190 194',T.corallo[0],4.5)+p(el(108,193,56,10),T.bianco[1])+
  tubo('M168 108C206 98 214 148 160 156','menta',19)+
  vol(B,'menta',{luce:[17,3],lampo:[58,122,6.5,17,-10],poi:p(F,T.bianco[1])+g('translate(-17 -3)',dentro(B,g('translate(17 3)',p(F,'#fff'))))})+
  vol(el(105,92,67,17),'menta',{luce:[102,89,66,15.5]})+p(el(105,94,57,12),T.menta[3])+dentro(el(105,94,57,12),ell([105,99,55,11],T.bruno[1]),ell([102,99,50,8.500],T.bruno[2]),ell([88,97,14,2.600,-4],T.pelle[0]))+
  tr('M150 202L196 185',T.oro[3],9,.45)+tr('M150 200L196 184',T.oro[1],9)+tr('M149 199L195 182.500',T.oro[0],5.500)+vol(el(203,179,18,11),'oro',{luce:[2.500,2.500],lampo:[198,175,6,2.200,-14]}))};

A.scarpe=()=>{const S='M20 168H222Q230 168 230 180C230 198 222 204 206 204H40C22 204 14 198 14 184Q14 168 20 168Z',C='M22 176C16 150 18 122 24 98Q27 86 38 88C52 94 66 92 78 80Q88 72 97 82C112 104 130 122 158 128C190 134 222 140 226 176Z';
 return svg('6 16 238 204',terra(122,205,112,9)+
  vol('M66 100C60 78 62 60 74 53Q86 48 93 58C100 70 104 82 108 94L92 116Z','corallo',{luce:[6,4],lampo:[80,64,6,3,-40]})+
  vol(C,'corallo',{luce:[7,7],lampo:[164,136,15,3.500,12],poi:vol('M6 180V80H46C42 112 50 144 66 180Z','oro',{luce:[7,0]})+p('M172 180C170 156 186 140 214 134L240 150V180Z','#fff')+p('M190 180C190 164 200 154 230 156V180Z',T.bianco[1])+R(3,i=>ell([140+(i%2)*13-(i===2?0:0),146+i*8,3.400],T.corallo[1]))+tr('M22 171H228',T.corallo[1],7)})+
  vol('M20 96C20 82 30 80 40 84C54 88 64 86 76 76Q86 68 92 78Q96 86 88 92C72 106 48 108 32 104Q20 104 20 96Z','bianco',{luce:[3,4]})+
  [[100,99],[116,114],[135,125]].map(([x,y])=>tr(`M${x+2} ${y+3}l-17 17`,T.corallo[3],10,.55)+tr(`M${x} ${y}l-17 17`,'#fff',9.500)).join('')+
  vol(S,'bianco',{luce:[3,9]})+tr('M30 187H212',T.corallo[0],6)+
  tr('M100 96C106 74 116 62 132 58',T.bruno[2],4.500)+
  g('rotate(8 180 58)',vol(tondo([[118,58],[143,25],[238,25],[238,91],[143,91]],[8,9,11,11,9]),'oro',{luce:[4,6],lampo:[160,33,12,2.800,0]}),ell([138,58,6],T.oro[3]),scritta(188,69,'−20%',30,T.notte[1])))};

A.carrello=()=>{const B=tondo([[38,96],[218,96],[196,168],[62,168]],[10,12,14,14]),mela=el(176,72,23)+el(192,72,22),chiaro=['#CBEFB0','#8FD48A','#fff'];
 const ruota=x=>vol(el(x,200,14),'notte',{luce:[3,3]})+vol(el(x,200,5.500),'oro',{luce:[1.500,1.500]});
 return svg('-10 -12 240 236',terra(130,212,86,8)+
  // sedano, latte, mela, pane
  foglia(62,30,30,-46)+foglia(66,26,34,-14)+foglia(88,20,30,-24)+foglia(90,20,32,20)+foglia(108,34,28,52)+
  vol(tondo([[56,26],[69,22],[84,110],[66,110]],5),chiaro,{luce:[5,0]})+vol(tondo([[98,28],[111,32],[106,110],[90,110]],5),chiaro,{luce:[5,0]})+vol(tondo([[80,16],[95,16],[96,110],[78,110]],5),chiaro,{luce:[6,0]})+
  g('rotate(4 130 60)',vol('M108 38L118 18H146L156 38V110H108Z','bianco',{luce:[9,0]}),vol(rr(114,8,36,14,5),'azzurro',{luce:[4,4]}),p('M108 58H156V84H108Z',T.azzurro[0]),p('M147 58H156V84H147Z',T.azzurro[1]),tr('M108 38H156',T.bianco[1],3.500),p(gocciaD(129,75,7),'#fff'))+
  vol(mela,'corallo',{luce:[6,5],lampo:[167,60,8,4,-35]})+tr('M184 54Q184 44 190 38',T.bruno[0],5)+foglia(187,46,22,64)+
  g('rotate(-52 62 86)',vol(rr(30,72,86,28,14),'mattone',{luce:[3,6],poi:tr('M56 74l8 14M74 72l8 14M92 72l8 14',T.crema[0],6)}))+
  tubo('M4 60H18Q28 60 31 70L62 176Q65 184 74 184H192','notte',11)+vol(rr(-5,50,36,18,9),'corallo',{luce:[3,4],lampo:[8,55,7,2.200]})+
  vol(B,'azzurro',{luce:[8,6]})+R(6,i=>{const x=62+i*26.500,k=(128-x)*.12;return tr(`M${x} 118L${f(x+k)} 150`,T.azzurro[3],10)})+
  vol(rr(30,90,196,17,8.500),'azzurro',{luce:[124,95.500,95,7]})+ruota(84)+ruota(180))};

A.bicchieri=()=>{const G='M0 0H68L60 142Q59 154 48 154H20Q9 154 8 142Z',ombraD='M55 -5H90V170H46Z';
 const uno=(x,t,liv)=>{const[L,O,Z]=tinta(t),bocca=el(34,1,30,7);return g(`translate(${x} 50)`,vol(G,'vetro',{luce:[8,0],poi:(liv<150?p(`M-6 ${liv}H76V160H-6Z`,L)+dentro(`M-6 ${liv}H76V160H-6Z`,p(ombraD,O))+(liv>9?ell([34,liv,34,6.500],Z):''):'')+p('M-4 133Q34 141 74 133V160H-4Z',O)+dentro('M-4 133Q34 141 74 133V160H-4Z',p('M-9 100H46L44 147H-9Z',L))}),
  tr(liv<9?'M17 22L23 98':'M17 22L24 112','#fff',7.500),vol(el(34,0,38,11.500),t,{luce:[2,2.500]}),p(bocca,liv<9?L:T.vetro[1]),liv<9?ell([31,-1,24,4.500],Z):dentro(bocca,ell([34,6,30,7],T.vetro[0])))};
 return svg('-6 6 254 212',terra(121,205,118,8)+uno(4,'azzurro',5)+uno(87,'oro',72)+uno(170,'corallo',150)+acqua(60,30,7.500)+acqua(83,26,9.500)+acqua(106,42,7.500))};

A.valigia=()=>{const B=rr(14,56,212,140,26),cin=x=>su(rr(x,56,20,140,2),B,T.arancio[3],5,0,.45)+vol(rr(x,55,20,142,3),'bruno',{luce:[6,0]})+vol(rr(x-5,104,30,26,8),'oro',{luce:[4,4]})+p(rr(x+5,112,10,10,3),T.bruno[0]);
 return svg('4 4 232 212',terra(120,203,108,9)+vol(rr(38,188,30,16,6),'bruno',{luce:[5,3]})+vol(rr(172,188,30,16,6),'bruno',{luce:[5,3]})+
  tubo('M88 60V38Q88 22 104 22H136Q152 22 152 38V60','bruno',15)+
  vol(B,['#FF9A3D','#DB6A1C','#FFC48A','#A84A0E'],{luce:[9,9],lampo:[46,70,14,5,-14],poi:tr('M14 90H226','#DB6A1C',4)})+cin(48)+cin(172)+
  g('rotate(-9 104 140)',vol(el(104,140,25),'bianco',{luce:[2,2]}),dentro(el(104,140,20),ell([104,140,21],T.azzurro[0]),ell([110,132,8],T.oro[0]),p('M80 152Q92 140 104 150T130 148V166H80Z',T.verde[0])))+
  g('rotate(10 146 166)',vol(rr(122,152,42,28,7),'bianco',{luce:[2,2]}),p(rr(126.500,156.500,33,19,4),T.menta[0]),p('M143 173C132 166 134 158 139.500 158Q142 158 143 161Q144 158 146.500 158C152 158 154 166 143 173Z',T.corallo[0])))};

A.ombrello=()=>{const C='M12 118C12 58 58 18 120 18C182 18 228 58 228 118Q228 126 221 120Q205 106 188 120Q182 126 176 120Q160 104 142 120Q120 134 98 120Q80 104 64 120Q58 126 52 120Q35 106 19 120Q12 126 12 118Z';
 return svg('6 -20 250 262',terra(122,232,72,8)+g('rotate(9 120 120)',
  p('M14 116C40 134 78 142 120 142C162 142 200 134 226 116L200 100H40Z',T.corallo[3])+
  tubo('M121 112V200C121 230 82 230 82 204','legno',14)+vol(rr(113.500,3,13,22,6.500),'oro',{luce:[3,3]})+
  vol(C,'corallo',{luce:[9,9],lampo:[42,70,7,20,32],poi:
   p('M58 128C56 78 78 40 120 16C98 48 94 84 96 130Z',T.bianco[1])+p('M58 114C58 74 80 40 120 16C98 46 94 78 95 110Q78 98 58 114Z','#fff')+p('M144 130C146 84 142 48 120 16C162 40 184 78 182 128Z',T.bianco[1])+p('M144 108C146 74 140 44 120 16C152 38 166 70 166 104Q154 100 144 108Z','#fff')}))+
  acqua(30,20,11)+acqua(76,2,8.500)+acqua(214,18,11)+acqua(242,82,8.500)+tr('M154 6l6 -13M174 14l12 -9',T.azzurro[0],6.500))};

A.chiavi=()=>{const chiave=(x,y,a,t)=>g(`translate(${x} ${y}) rotate(${a})`,vol(`M-9 20H9V126Q9 134 0 134Q-9 134 -9 126Z`,t,{luce:[6,0]}),vol(rr(4,92,24,13,4.500),t,{luce:[3,4]}),vol(rr(4,112,18,13,4.500),t,{luce:[3,4]}),`<path d="${el(0,0,33)}${el(0,-7,12)}" fill="${tinta(t)[1]}" fill-rule="evenodd"/><path d="${el(-2.5,-3,29)}${el(0,-7,13.5)}" fill="${tinta(t)[0]}" fill-rule="evenodd"/>`,tr('M-24 -7C-22 -17 -17 -22 -11 -25',tinta(t)[2],5));
 return svg('6 0 224 226',terra(118,214,92,8)+chiave(76,82,24,'oro')+chiave(160,82,-22,'azzurro')+
  `${tr(el(118,50,41),T.acciaio[1],12)}${tr(el(116.5,48.5,41),T.acciaio[0],7)}`+tubo('M118 90V116','acciaio',9)+
  g('translate(118 213) scale(.84)',casina('crema','corallo',usc(-15,30,42)))) };

A.bilancia=()=>{const piatto=(x,y,t)=>vol(`M${x-46} ${y}H${x+46}C${x+44} ${y+24} ${x+22} ${y+30} ${x} ${y+30}C${x-22} ${y+30} ${x-44} ${y+24} ${x-46} ${y}Z`,t,{luce:[7,4]})+vol(rr(x-50,y-5,100,11,5.500),t,{luce:[2,3.500]}),fili=(x,y,b)=>tr(`M${x-42} ${b}L${x} ${y}L${x+42} ${b}`,T.bruno[2],4.500);
 return svg('-6 10 254 216',terra(121,213,76,8)+
  vol(rr(111,46,20,146,8),'viola',{luce:[7,0]})+vol('M76 198C76 184 100 186 108 174H134C142 186 166 184 166 198Z','viola',{luce:[9,3]})+vol(rr(58,193,126,20,10),'viola',{luce:[7,6],lampo:[84,198,13,2.800]})+
  fili(46,40,134)+moneta(46,106,27)+piatto(46,134,'oro')+
  fili(196,68,164)+vol('M180 122C158 132 152 150 162 164H230C240 150 234 132 212 122Z','corallo',{luce:[8,4]})+vol('M176 98Q186 106 196 98Q206 106 216 98L208 122H184Z','corallo',{luce:[4,2]})+vol(rr(178,114,36,11,5.5),'crema',{luce:[3,3]})+piatto(196,164,'oro')+
  g('rotate(10.6 121 54)',vol(rr(36,46,170,16,8),'oro',{luce:[3,6],lampo:[66,50.500,14,2.600]}))+vol(el(121,54,17),'corallo',{luce:[4,4],lampo:[115,47,5,2.800,-35]})+vol(el(121,24,10),'oro',{luce:[3,3]})+p(rr(116,32,10,9,3),T.oro[1]))};

A.casaScambio=()=>{const cx=120,cy=112,r=100,pt=(a,k=r)=>[f(cx+k*Math.cos(a*Math.PI/180)),f(cy+k*Math.sin(a*Math.PI/180))];
 const freccia=(a,b,t)=>{const[x,y]=pt(a),[u,v]=pt(b),[q,w]=pt(b+27),[m,n]=pt(b-3,r+24),[h,k]=pt(b-3,r-24),d=`M${x} ${y}A${r} ${r} 0 0 1 ${u} ${v}`,P=tondo([[+m,+n],[+q,+w],[+h,+k]],[5,6,5]);return tr(d,tinta(t)[1],19)+g('translate(-2 -2.500)',tr(d,tinta(t)[0],14))+vol(P,t,{luce:[2.500,3.500]})};
 return svg('8 0 226 234',terra(120,222,78,8)+freccia(190,312,'azzurro')+freccia(10,132,'azzurro')+g('translate(118 176) scale(1.02)',vol(rr(-64,-7,128,17,8.5),'verde',{luce:[5,5]})+casina('crema','corallo',usc(-34,30,42)+fin(12,-42,24)))+
  g('rotate(-8 176 186)',vol(tondo([[128,186],[148,160],[222,160],[222,212],[148,212]],[7,8,10,10,8]),'oro',{luce:[4,5]}),ell([145,186,5.500],T.oro[3]),scritta(186,199,'4%',37,T.notte[1])))};

A.casaFuoco=()=>{const fu=(x,y,r)=>vol(el(x,y,r),['#8B86AE','#645E8C','#ABA6C9'],{luce:[r*.22,r*.22],lampo:[x-r*.36,y-r*.46,r*.26,r*.13,-30]});
 return svg('2 -52 214 282',terra(110,218,102,9)+fu(162,22,11)+fu(178,-1,16)+fu(191,-29,21)+
  fiamma(98,116,1.3,-3)+fiamma(58,122,.78,-14)+fiamma(152,124,.95,14)+
  g('translate(110 216) scale(1.32)',casina('crema','viola',usc(-41,28,41,'corallo')+vol(rr(-1,-50,46,46,8),'bianco',{luce:[3,3]})+p(rr(4,-45,36,36,4),T.vino[3])))+
  fiamma(139,199,.64,3)+vol(rr(103,197,72,12,6),'bianco',{luce:[3,3]})+vol('M62 126C58 112 70 104 80 110C90 98 108 102 110 114C122 114 124 128 114 130C100 138 70 140 62 126Z',[T.vino[3],'#3A1020'],{luce:[-3,-3]})+fiamma(88,129,.74,-4))};

A.specchio=()=>{const V=el(114,96,53,71);
 return svg('6 -10 216 242',terra(114,217,72,8)+tubo('M24 96C24 164 62 192 114 192C166 192 204 164 204 96','oro',15)+
  vol('M98 184H130C130 196 140 200 152 206H76C88 200 98 196 98 184Z','oro',{luce:[7,2]})+vol(rr(54,199,120,20,10),'viola',{luce:[7,6],lampo:[80,204,13,3]})+
  vol(rr(14,86,196,18,9),'oro',{luce:[4,4]})+vol(el(24,95,12),'viola',{luce:[4,4],lampo:[20,90,4,2.4,-35]})+vol(el(204,95,12),'viola',{luce:[4,4],lampo:[200,90,4,2.4,-35]})+
  vol(el(114,96,72,90),'oro',{luce:[7,7],lampo:[60,54,5,14,34]})+p(el(114,96,59,77),T.oro[1])+
  vol(V,'vetro',{luce:[-6,-6],poi:p('M36 122L112 8H144L52 146Z','#fff')+p('M66 160L166 18H180L82 172Z','#fff')})+
  vol(el(94,6,10)+el(134,6,10),'oro',{luce:[3,3]})+vol(el(114,6,14),'viola',{luce:[4,4],lampo:[109,1,4.5,2.4,-35]}))};

A.lampadina=()=>{const B='M112 26C156 26 186 58 186 98C186 126 170 140 160 154Q152 164 152 176H72Q72 164 64 154C54 140 38 126 38 98C38 58 68 26 112 26Z';
 return svg('-8 -22 240 266',terra(112,234,46,7)+
  R(7,i=>{const a=(-90+(i-3)*36)*Math.PI/180,x=112+Math.cos(a)*92,y=98+Math.sin(a)*92,u=112+Math.cos(a)*(i%2?110:114),v=98+Math.sin(a)*(i%2?110:114);return tr(`M${f(x+1.500)} ${f(y+1.500)}L${f(u+1.500)} ${f(v+1.500)}`,T.arancio[1],11)+tr(`M${f(x)} ${f(y)}L${f(u)} ${f(v)}`,T.arancio[0],8.500)})+
  vol(B,['#FFE98F','#FFC53D','#FFFBE0'],{luce:[11,8],lampo:[66,66,9,22,34]})+
  tr('M100 176L92 112M124 176L132 112',T.arancio[1],5)+tr('M92 112Q97 96 102 112Q107 126 112 112Q117 96 122 112Q127 126 132 112',T.arancio[3],6)+
  vol(rr(70,172,84,18,9),'acciaio',{luce:[6,5]})+vol(rr(74,188,76,18,9),'acciaio',{luce:[6,5]})+vol('M84 206H140L128 228Q124 234 112 234Q100 234 96 228Z','notte',{luce:[7,2]}))};

A.secchio=()=>{const B='M28 84H196L176 196Q174 210 160 210H64Q50 210 48 196Z',bocca=el(112,84,86,22),acq=el(112,86,75,17);
 return svg('14 -6 196 228',terra(114,210,72,9)+tubo('M28 84C20 -20 204 -20 196 84','acciaio',11)+vol(rr(82,-2,60,19,9.500),'legno',{luce:[3,5],lampo:[98,3,8,2.200]})+
  vol(B,'azzurro',{luce:[15,0],lampo:[52,140,6,20,-9],poi:p('M30 156Q112 186 194 156V176Q112 206 30 176Z',T.corallo[1])+g('translate(-15 0)',dentro(B,g('translate(15 0)',p('M30 156Q112 186 194 156V176Q112 206 30 176Z',T.corallo[0]))))})+
  vol(bocca,'azzurro',{luce:[108,81,85,20]})+p(acq,T.azzurro[3])+dentro(acq,ell([112,95,74,16],T.mare[0]),ell([98,94,44,8],T.mare[2]),ell([102,95.500,34,5],T.mare[0]))+
  vol(el(28,84,10),'oro',{luce:[3,3]})+vol(el(196,84,10),'oro',{luce:[3,3]})+acqua(150,72,9)+acqua(70,66,7))};

A.rubinetto=()=>{const V='M62 88H112C156 88 178 108 178 146H138C138 132 130 126 112 126H62Z';
 return svg('2 16 218 212',terra(112,214,102,9)+ell([158,211,52,10],T.azzurro[1])+ell([156,209.500,48,8],T.azzurro[0])+ell([150,208,22,3.200],T.azzurro[2])+
  vol(rr(12,30,44,184,10),'legno',{luce:[12,0],lampo:[24,58,4,11],poi:tr('M26 120V146M32 170V190',T.legno[1],4.500)})+vol(rr(6,22,56,18,9),'legno',{luce:[4,5]})+
  vol('M145 140H171L173 208Q158 216 143 208Z','azzurro',{luce:[8,0],poi:tr('M151 150V196','#fff',4.500)})+
  vol(rr(96,60,24,36,6),'acciaio',{luce:[7,0]})+vol(V,'acciaio',{luce:[7,9],lampo:[116,96,18,3.500,8]})+vol(rr(132,138,52,17,7),'oro',{luce:[5,5]})+vol(rr(46,78,22,58,9),'oro',{luce:[6,4],lampo:[53,92,3,7]})+
  vol(rr(66,38,84,24,12),'corallo',{luce:[5,6],lampo:[84,45,9,2.800]})+vol(el(108,46,16),'corallo',{luce:[4,4],lampo:[103,40,5,2.800,-30]})+
  acqua(206,196,8)+acqua(118,198,6.500)+ciuffo(14,216,1.100)+ciuffo(52,216,.9))};

A.muro=()=>{const t=[T.mattone,['#F2A272','#C46E42','#FFCBAA'],T.corallo],mat=(x,y,w,k)=>{const[L,O,Z]=t[k];return p(rr(x,y,w,33,8),O)+p(rr(x,y,w-6,27,7),L)+(k===1?ell([x+15,y+7,7,2.300],Z):'')};
 const F=[[[4,60,0],[70,60,1],[136,30,2]],[[4,27,1],[37,60,2],[103,60,0],[169,58,1]],[[4,60,2],[70,60,0],[136,60,1],[202,28,0]],[[4,27,0],[37,60,1],[103,60,0],[169,61,2]]].map((r,i)=>r.map(([x,w,k])=>[x,36+i*39,w,k])).flat();
 const cad=(x,y,a)=>g(`translate(${x} ${y}) rotate(${a})`,vol(rr(-34,-26,68,44,9),'mattone',{luce:[7,14]}),p(rr(-34,-26,64,17,8),'#FFCBAA'),p(rr(-31,-24,54,9,4.500),'#F9BB95'));
 return svg('-4 24 242 192',terra(117,202,116,10)+p(rr(0,32,170,166,9)+rr(140,71,95,127,9),'#CFA57E')+F.map(b=>mat(...b)).join('')+
  tr('M151 32C150 22 152 18 156 12',T.verde[1],4.500).replace('M151 32C150 22 152 18 156 12','M180 74C180 62 182 56 186 50')+foglia(181,64,17,-58)+[0,72,144,216,288].map(a=>ell([186+7.500*Math.cos(a*Math.PI/180),45+7.500*Math.sin(a*Math.PI/180),6],'#fff')).join('')+ell([186,45,5.500],T.oro[0])+
  [[66,190],[172,188]].map(([x,y])=>dentro(rr(0,100,235,98,9),g(`translate(${x+9} ${y-4}) rotate(${x<99?-5:11})`,p(rr(-36,-28,72,48,10),T.mattone[3],.5)))).join('')+cad(66,190,-5)+cad(172,188,11))};

A.scala=()=>{const sx=y=>76-(y-66)*.27,dx=y=>144+(y-66)*.27;
 return svg('18 -10 184 240',terra(110,217,88,8)+
  tubo('M92 74L70 204M128 74L150 204',['#96502A','#6E3518'],12)+
  tubo(`M${sx(80)} 80L${f(sx(210))} 210`,'legno',17)+tubo(`M${dx(80)} 80L${f(dx(210))} 210`,'legno',17)+
  [104,138,172].map(y=>{const D=rr(sx(y)-7,y,dx(y)-sx(y)+14,16,7);return vol(D,['#E09A5E','#A85F30','#FFCB97'],{luce:[3,5],lampo:[sx(y)+14,y+4.500,8,2]})}).join('')+
  moneta(110,32,37)+vol(rr(58,66,104,20,9),['#E09A5E','#A85F30','#FFCB97'],{luce:[5,6],lampo:[78,71.500,11,2.500]}))};

A.gelato=()=>{const C='M56 130H164L119 214Q110 228 101 214Z',pal=(x,y,r,t)=>{const n=[-.78,-.26,.26,.78];return vol(el(x,y,r)+n.map((k,i)=>el(x+r*k,y+r*.66+(i%2)*r*.1,r*.34)).join(''),t,{luce:[r*.2,r*.17],lampo:[x-r*.46,y-r*.46,r*.24,r*.13,-38]})};
 return svg('36 -34 148 264',terra(110,221,42,7)+vol(C,['#F0B266','#CB7F36','#FFD9A0','#A9632A'],{luce:[11,2],poi:tr('M52 154L112 246M76 128L140 226M108 124L150 190M168 154L108 246M144 128L80 226M112 124L70 190','#CB7F36',4.500)})+
  su(rr(50,120,120,30,14),C,'#8A4A18',0,8,.5)+pal(110,96,55,'rosa')+su(rr(66,60,92,40,20),el(110,96,55),T.rosa[3],3,5,.45)+pal(110,38,46,'menta')+
  vol('M68 26C72 4 90 -8 112 -8C134 -8 150 6 153 28C154 38 143 39 141 30C138 24 131 25 131 32V44A7.500 7.500 0 0 1 116 44V34C115 28 106 28 105 34C104 44 91 44 90 34C89 28 84 28 82 32C79 40 66 38 68 26Z','bruno',{luce:[4,3],lampo:[92,6,9,3,-26]})+
  tr('M112 -18C112 -26 118 -28 126 -29',T.bruno[0],5)+vol(el(111,-9,14),'corallo',{luce:[4,4],lampo:[106,-14,4.500,2.500,-35]}))};

A.uovo=()=>{const U='M100 6C134 6 160 58 160 96C160 134 134 156 100 156C66 156 40 134 40 96C40 58 66 6 100 6Z',C='M28 106Q100 128 172 106C172 146 150 168 122 172C120 184 128 192 142 196Q152 200 150 208Q148 214 140 214H60Q52 214 50 208Q48 200 58 196C72 192 80 184 78 172C50 168 28 146 28 106Z';
 return svg('18 -4 164 230',terra(102,213,64,8)+vol(U,['#FFE9CC','#EBBF8E','#FFFFFF','#C79F62'],{luce:[12,8],lampo:[74,48,10,19,24]})+p('M40 98Q100 124 160 98V120H40Z','#C98F58',.5)+
  vol(C,'viola',{luce:[10,3],lampo:[46,134,5,13,-22],poi:R(3,i=>ell([70+i*32,146-(i%2?-3:3),7],'#fff'))})+tr('M29 108Q100 130 171 108',T.oro[1],9)+tr('M28 106Q100 128 169 106',T.oro[0],6))};

A.uova=()=>{const PA=['#E8B469','#BF7F3C','#FAD79C','#8A5222'],uo=(x,y,a,t,s=1)=>g(`translate(${x} ${y}) rotate(${a}) scale(${s})`,vol('M0 -40C19 -40 32 -14 32 6C32 26 18 38 0 38C-18 38 -32 26 -32 6C-32 -14 -19 -40 0 -40Z',t,{luce:[6,5],lampo:[-12,-14,5,9,22]})),cr=['#FFE9CC','#E3B27E','#FFFFFF','#C79F62'],ro=['#F6C08E','#D08A58','#FFE4C6','#A9643A'],B='M22 118H218C218 160 198 208 160 208H80C42 208 22 160 22 118Z';
 return svg('2 26 240 192',terra(122,208,96,9)+p(el(120,118,96,20),PA[3])+uo(84,74,-10,ro)+uo(152,72,8,cr)+uo(46,102,-16,cr,.98)+uo(196,102,16,ro,.98)+uo(120,98,2,cr,1.06)+
  vol(B,PA,{luce:[14,2],poi:R(4,j=>R(8,i=>`${tr(`M${(j%2?6:-8)+i*30} ${142+j*19}q14 9 26 0`,PA[1],6.5)}`))+R(4,j=>tr(`M20 ${151+j*19}H220`,PA[3],2.5,.35))})+su(rr(12,108,216,24,12),B,PA[3],2,8,.5)+
  vol(rr(12,106,216,25,12.5),PA,{luce:[4,7],poi:R(10,i=>tr(`M${20+i*23} 134l12 -30`,PA[1],5))})+
  g('translate(196 150) rotate(38)',vol('M0 0C-20 -14 -22 -46 0 -70C22 -46 20 -14 0 0Z','azzurro',{luce:[8,0]}),tr('M0 12V-52','#fff',4),tr('M0 -14l10 -9M0 -28l10 -9',T.azzurro[3],3)))};

A.pane=()=>{const P='M22 150C16 96 62 66 118 66C176 66 218 98 214 150C213 176 196 186 170 186H66C38 186 24 176 22 150Z';
 const taglio3=(x,y,a)=>g(`translate(${x} ${y}) rotate(${a})`,vol('M-9 -34C2 -30 10 -14 10 4C10 20 4 32 -4 34C-12 24 -14 10 -13 -6C-13 -18 -12 -28 -9 -34Z',['#FFEBC4','#E2A861'],{luce:[-4,-3]}));
 return svg('2 -12 248 228',terra(122,206,110,9)+spiga(150,158,.92,6)+spiga(164,162,.86,29)+
  vol(rr(8,180,226,26,12),'legno',{luce:[6,9],lampo:[44,186.500,20,3]})+su(P,rr(8,180,226,26,12),T.legno[3],5,6,.55)+
  vol(P,crosta,{luce:[106,116,92,60,-3],lampo:[56,98,17,6,-38]})+taglio3(86,118,24)+taglio3(126,112,20)+taglio3(166,120,16)+
  tr('M48 172h.1M66 176h.1M150 174h.1','#FFEBC4',5))};

A.torta=()=>{const J=T.corallo[0],strati=(x,w,y,h)=>p(rr(x,y+h*.34,w,h*.13,0),'#fff')+p(rr(x,y+h*.47,w,h*.15,0),J)+p(rr(x,y+h*.62,w,h*.1,0),'#fff');
 const L='M10 92V166A86 32 0 0 0 132.3 195V121A86 32 0 0 1 10 92Z',S='M132.3 121A86 32 0 1 1 179.1 100.3L96 92Z',I='M96 92L179.1 100.3V174L96 166Z',colo='M4 88V108a9 9 0 0 0 18 0V122a9.5 9.5 0 0 0 19 0v4a9 9 0 0 0 18 0v14a9.500 9.500 0 0 0 19 0v-8a9 9 0 0 0 18 0v8a9.500 9.500 0 0 0 19 0v-6a9 9 0 0 0 18 0V88Z';
 const cil=(x,y)=>vol(el(x-9,y+4,9)+el(x+9,y+4,9)+el(x,y,12),'bianco',{luce:[2.500,3]})+vol(el(x,y-11,9.500),'corallo',{luce:[3,3],lampo:[x-3.500,y-15,3,1.800,-35]});
 const F='M168 158H246V208Q246 214 240 214H176Q168 214 168 206Z';
 return svg('-10 38 264 190',terra(126,216,120,9)+vol(el(98,184,104,30),'vetro',{luce:[95,181,101,27]})+p(el(98,182,84,22),T.vetro[1])+
  p('M179.1 100.3Q182 96 182 92V166L179.1 174Z',crosta[3])+vol(I,['#F0C27A','#D99B4E'],{luce:[-14,0],poi:g('skewY(5.7) translate(0 -9.500)',strati(90,100,90,76))})+
  vol(L,['#F5CE8C','#D9A055'],{luce:[24,0]})+dentro(L,p(colo,T.rosa[1])+g('translate(-20 -1)',dentro('M4 40H132V220H4Z','')))+dentro(L,p(colo,T.rosa[1])+dentro('M-20 60H112V220H-20Z',p(colo,T.rosa[0])))+
  vol(S,['#FFB3B9','#F08A95'],{luce:[2,3]})+[[34,82],[66,68],[108,64],[150,72],[44,102],[84,112]].map(([x,y])=>cil(x,y)).join('')+
  // la fetta staccata
  vol('M168 158L216 132C234 136 246 146 246 158Z',['#FFB3B9','#F08A95'],{luce:[2,2]})+vol(F,['#F5CE8C','#D9A055'],{luce:[9,0],poi:strati(160,90,158,56)+p('M160 150H250V166a6.500 6.500 0 0 1 -13 0a7 7 0 0 0 -14 0v5a7 7 0 0 1 -14 0v-4a7 7 0 0 0 -14 0a7 7 0 0 1 -14 0H160Z',T.rosa[0])})+cil(216,144))};

A.pizza=()=>{const C='M30 62Q122 22 214 62L132 200Q122 214 112 200Z',form=['#FFD84F','#EFA02A','#FFF0A6','#B86F0E'],sal=(x,y,r)=>vol(el(x,y,r),'corallo',{luce:[r*.18,r*.18],lampo:[x-r*.4,y-r*.4,r*.24,r*.14,-30]})+ell([x+r*.3,y+r*.25,2.600],T.corallo[3])+ell([x-r*.15,y+r*.45,2.200],T.corallo[3]);
 const fila='M40 78C50 112 62 118 62 138V150A7 7 0 0 0 76 150V140C78 134 84 138 86 148L88 178A7.500 7.500 0 0 0 103 178L104 172L114 196V222A8 8 0 0 0 130 222V196L142 172V190A7 7 0 0 0 156 190V158C158 146 164 142 166 134V130L204 78Z';
 return svg('8 6 228 234',terra(122,231,58,7)+vol(fila,form,{luce:[4,0]})+vol(C,form,{luce:[7,4]})+
  sal(86,92,20)+sal(150,86,21)+sal(120,142,18)+dentro(C,sal(192,96,17))+
  foglia(112,112,32,48)+foglia(112,112,24,-52)+tr('M116 108l14 -12',T.verde[3],2.500)+
  su('M16 62C12 40 60 14 122 14C184 14 232 40 228 62C226 78 212 80 200 74Q122 44 44 74C32 80 18 78 16 62Z',C,form[3],2,7,.45)+
  vol('M16 62C12 40 60 14 122 14C184 14 232 40 228 62C226 78 212 80 200 74Q122 44 44 74C32 80 18 78 16 62Z',crosta,{luce:[3,8],lampo:[[70,32,18,4,-16]]})+ell([150,30,8,4,6],crosta[1],.6)+ell([196,48,7,4,24],crosta[1],.6))};

A.caffettiera=()=>{const giu=tondo([[74,136],[150,136],[166,204],[58,204]],[4,4,10,10]),su1=tondo([[58,52],[166,52],[148,124],[76,124]],[7,7,4,4]),cop=tondo([[112,22],[166,54],[58,54]],[16,6,6]);
 const facce=(d,a,b,c,e,y0,y1)=>vol(d,'acciaio',{luce:[0,0],poi:p(`M0 ${y0}H${a}L${b} ${y1}H0Z`,'#DDE4F2')+p(`M${c} ${y0}H240V${y1}H${e}Z`,T.acciaio[1])});
 return svg('26 -58 178 272',terra(114,204,82,9)+vapore(46,28,40,11)+vapore(70,8,54,12)+
  tubo('M152 66H184Q196 66 194 78L186 128','notte',20)+
  vol('M66 56L38 44Q32 42 36 50L68 92Z','acciaio',{luce:[3,3]})+
  facce(giu,92,82,132,144,130,210)+su(rr(66,120,92,20,8),giu,T.acciaio[3],3,7,.5)+vol(el(112,172,9),'oro',{luce:[2.500,2.500]})+
  facce(su1,86,94,140,130,48,128)+vol(rr(68,118,88,21,9),'acciaio',{luce:[7,6],lampo:[88,124,12,2.800]})+
  facce(cop,108,86,116,140,18,58)+vol(rr(52,48,120,13,6.500),'acciaio',{luce:[4,4]})+
  vol(rr(107,12,10,14,3),'notte',{luce:[3,0]})+vol(el(112,8,12),'corallo',{luce:[3.500,3.500],lampo:[108,4,3.500,2,-35]}))};

A.pianta=()=>{const V='M54 138H170L156 204Q154 212 146 212H78Q70 212 68 204Z',O=rr(42,118,140,32,12);
 return svg('32 0 162 224',terra(114,213,70,8)+tubo('M112 126C112 100 110 80 112 58','verde',11)+
  foglia(112,96,72,-68)+foglia(113,86,74,62)+foglia(111,64,66,-28)+foglia(113,60,60,26)+tr('M106 94Q84 90 62 74M120 84Q142 80 160 56M106 54Q98 40 88 24M118 50Q124 36 132 22',T.verde[3],3,.55)+
  p(el(112,122,60,12),T.bruno[1])+p(el(110,119,54,10),T.bruno[0])+moneta(148,106,18,14)+dentro(rr(120,115,60,14,5),p(el(148,124,26,8),T.bruno[0]))+
  vol(V,'mattone',{luce:[12,0],lampo:[78,176,5,15,-10]})+su(O,V,T.mattone[3],2,9,.55)+vol(O,'mattone',{luce:[7,8],lampo:[70,127,15,3.200]}))};

A.albero=()=>{const C=el(122,66,58)+el(70,96,44)+el(176,98,44)+el(100,122,36)+el(146,122,36)+el(82,52,34)+el(162,54,34);
 return svg('16 4 214 226',terra(124,218,92,9)+vol(rr(48,202,152,18,9),'verde',{luce:[8,8]})+
  vol('M106 130H142C140 160 142 184 158 208Q160 212 154 212H94Q88 212 90 208C106 184 108 160 106 130Z','legno',{luce:[10,0]})+tubo('M124 168Q140 156 148 142','legno',12)+su(C,'M106 130H142C140 160 142 184 158 208H90C106 184 108 160 106 130Z',T.legno[3],2,8,.55)+
  vol(C,'verde',{luce:[11,10],lampo:[[84,34,15,7,-34],[46,84,8,4,-50]]})+
  [[122,38,17],[72,72,16],[172,66,16],[122,92,18],[52,112,14],[190,112,14],[92,126,14],[156,130,14]].map(([x,y,r],i)=>ell([x+3,y+4,r*1.080],T.verde[3],.45)+moneta(x,y,r,i%2?-10:8)).join('')+moneta(68,196,13,-12)+taglio(174,202,34,11))};

A.spiga=()=>svg('34 -4 176 240',terra(122,227,56,7)+
  spiga(137,226,1.24,-19,78)+spiga(107,226,1.24,19,78)+
  vol('M116 178L88 208L104 208L110 221L130 182Z','corallo',{luce:[4,3]})+vol('M130 178L158 208L142 208L136 221L116 182Z','corallo',{luce:[5,3]})+
  vol('M122 174C104 144 62 142 62 168C62 196 102 198 122 174Z','corallo',{luce:[5,5],lampo:[80,160,9,3.400,-14]})+vol('M124 174C142 144 184 142 184 168C184 196 144 198 124 174Z','corallo',{luce:[8,5],lampo:[148,159,8,3,-8]})+
  tr('M82 173Q96 178 110 176M164 173Q150 178 136 176',T.corallo[1],4)+vol(rr(107,158,32,32,12),'corallo',{luce:[4,4],lampo:[117,166,5.500,2.800,-20]}));

A.goccia=()=>svg('2 0 232 226',terra(118,213,108,9)+ell([118,207,96,13],T.mare[1])+ell([115,205,90,10],T.mare[0])+ell([92,204,34,3.600],T.mare[2])+
  vol(gocciaD(118,134,66),'mare',{luce:[17,9],lampo:[[78,128,9,23,14],[86,162,6,6]]})+
  vol(gocciaD(30,84,21),'azzurro',{luce:[6,4],lampo:[21,82,4,8,16]})+vol(gocciaD(206,108,18),'azzurro',{luce:[5,3.500],lampo:[199,106,3.400,7,16]}));

A.grandine=()=>{const N=el(62,82,38)+el(112,54,50)+el(170,72,40)+rr(24,76,196,46,23),K=['#FFFFFF','#8FB0EF','#fff'],
 // un chicco: quasi una palla, con una faccetta di ghiaccio
 ch=(x,y,r,a=0)=>g(`translate(${x} ${y}) rotate(${a})`,vol(tondo([0,1,2,3,4,5,6].map(i=>[r*1.1*Math.cos(i*.8976),r*1.1*Math.sin(i*.8976)]),r*.36),K,{luce:[r*.24,r*.22]}),p(tondo([[-r*.1,-r*.1],[r*.5,-r*.3],[r*.55,r*.3],[r*.05,r*.52]],r*.12),'#D3E2FD'));
 return svg('8 0 222 230',terra(118,213,106,9)+
  tr('M66 130V136M121 130V142M176 130V134','#7F8FD0',7.5)+tr('M33 208L27 197M48 204V194M199 206L206 195M185 203V193','#7F8FD0',5.5)+
  vol(N,['#B5ADD6','#7D72AC','#DDD8EF','#5D5488'],{luce:[10,12],lampo:[[90,28,15,6.5,-30],[42,66,10,4.5,-34]]})+
  ch(66,164,18,10)+ch(121,172,23,-8)+ch(176,161,17,20)+ch(82,205,14,4)+ch(154,203,16,0)+ch(23,176,12,10)+ch(212,172,13,16))};

A.regalo=()=>{const B=rr(34,100,172,112,12),K=rr(22,72,196,40,12);
 return svg('10 6 220 218',terra(120,212,102,9)+vol(B,'viola',{luce:[14,2],poi:R(6,i=>ell([[56,62,82,166,188,176][i],[136,184,160,140,166,192][i],6],T.viola[2]))})+
  dentro(B,p(rr(102,90,38,130,0),T.corallo[1])+p(rr(102,90,28,130,0),T.corallo[0]))+su(K,B,T.viola[3],2,9,.55)+
  vol(K,'viola',{luce:[7,8],lampo:[52,82,16,3.600]})+dentro(K,p(rr(98,70,46,44,0),T.corallo[1])+p(rr(98,70,38,36,0),T.corallo[0]))+
  [['M108 60L58 84Q54 86 58 89L70 95L69 108Q69 113 73 110L124 78Z',[4,4]],['M134 60L184 84Q188 86 184 89L172 95L173 108Q173 113 169 110L118 78Z',[6,4]]].map(([d,l])=>su(d,K,T.viola[3],2,7,.5)+vol(d,'corallo',{luce:l})).join('')+
  vol('M118 66C100 14 40 2 38 38C37 72 92 80 118 66Z','corallo',{luce:[6,6],lampo:[60,26,10,4,-10]})+vol('M124 66C142 14 202 2 204 38C205 72 150 80 124 66Z','corallo',{luce:[10,6],lampo:[164,27,10,4,-20]})+
  vol('M106 62C94 38 64 30 62 42C61 54 86 64 106 62Z',[T.corallo[3],'#8C2E22'],{luce:[-3,-3]})+vol('M136 62C148 38 178 30 180 42C181 54 156 64 136 62Z',[T.corallo[3],'#8C2E22'],{luce:[-3,-3]})+
  vol(rr(103,46,36,36,14),'corallo',{luce:[5,5],lampo:[114,55,6,3,-22]}))};

A.sediaDondolo=()=>{const buio=['#96502A','#6E3518'],P=tondo([[44,34],[104,24],[126,132],[72,140]],[10,10,3,3]),Q='#FFF1D6';
 const quadri=(d,righe)=>vol(d,'corallo',{luce:[7,2],poi:righe});
 return svg('-2 8 250 220',terra(126,217,108,8)+
  tubo('M44 184C90 216 186 212 238 164',buio,13)+tubo('M126 140L112 196M204 134L211 178',buio,12)+tubo('M112 84H214M206 88V136',buio,12)+
  tubo('M80 142L52 28','legno',16)+tubo('M126 130L104 20',buio,12)+vol(rr(40,14,78,22,10),'legno',{luce:[4,6],lampo:[58,20,11,3]})+
  quadri(P,tr('M36 62L130 48M42 94L136 78M50 124L140 108',Q,8)+tr('M64 24L90 144M86 20L110 140',Q,7))+
  vol(tondo([[66,140],[124,126],[216,126],[196,146]],5),'legno',{luce:[0,3]})+vol(rr(64,142,136,18,8),'legno',{luce:[4,7],lampo:[150,147.500,14,2.600]})+
  quadri(tondo([[70,136],[122,122],[176,122],[158,142],[158,182],[78,182],[78,142]],[6,6,8,3,6,6,3]),tr('M60 152H170M60 172H170',Q,7)+tr('M104 200V142L146 116M134 200V142L176 116',Q,7))+R(6,i=>tr(`M${83+i*14} 184v5`,T.corallo[1],6))+
  tubo('M82 160L70 204M186 158L198 208','legno',15)+tubo('M184 104V146','legno',14)+vol(rr(62,90,140,18,9),'legno',{luce:[4,7],lampo:[160,95.500,14,2.800]})+
  tubo('M12 180C60 224 172 226 224 184','legno',17))};

export {A};
