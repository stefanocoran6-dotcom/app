// Fabbrica, merci e campagna, disegnati con la mano di Rally.
import {T,R,f,rr,el,arco,tondo,curva,ell,p,tr,g,dentro,vol,su,terra,tinta,fiore,foglia,cespuglio,svg} from '../../sito/mano.js';
const A={};
// il cartone delle scatole, uguale in tutti i disegni
const CARTONE=['#E6AC6C','#BC7C43','#F8D3A2','#8C5529'];
// una scatola vista di fronte, con il suo nastro
const pacco=(x,y,w,h,t=CARTONE,nastro=true)=>{const q=tinta(t),D=rr(x,y,w,h,6);return vol(D,t,{luce:[4,4],poi:nastro?p(rr(x+w*.36,y-6,w*.24,h*.42+6,3),q[2]):''})};
const ruota=(x,y,r,t='oro',c=.54)=>vol(el(x,y,r),'notte',{luce:[r*.12,r*.12]})+vol(el(x,y,r*c),t,{luce:[r*.1,r*.1]})+ell([x,y,r*.17],tinta(t)[3]);
/* il chip: in piedi, un po' girato come la carta; al centro la C delle monete */
A.chip=()=>{const D=rr(52,42,136,136,24),C=rr(82,72,76,76,16),z=[74,105,135,166].map(v=>v-7.5);
 const zampe=(q,o)=>z.map(v=>[rr(v+q,22+o,15,40,6),rr(v+q,158+o,15,40,6),rr(32+q,v-10+o,40,15,6),rr(168+q,v-10+o,40,15,6)]).flat().join('');
 return svg('16 8 208 212',terra(118,207,84,9)+g('rotate(-8 120 110)',p(zampe(3,5),T.oro[3]),vol(zampe(0,0),'oro',{luce:[3,3]}),
  p(rr(54,50,136,136,24),T.menta[3]),vol(D,'menta',{luce:[5,5],lampo:[84,52,18,3.6]}),
  tr('M66 88H82M66 132H82M158 88H174M158 132H174M98 58V72M142 58V72M98 148V162M142 148V162',T.menta[2],5),
  p(rr(84,76,76,76,16),T.menta[3],.7),vol(C,'notte',{luce:[4,4],lampo:[98,81,8,2.4]}),
  tr('M134 97A19 19 0 1 0 134 123',T.oro[1],12),tr('M133 96A19 19 0 1 0 133 122',T.oro[0],8.5)))};
/* il casco: cupola con la nervatura, visiera davanti a destra, un fiorellino attaccato */
A.casco=()=>{const C='M28 138C24 74 64 26 122 26C182 26 216 70 214 138Z',V='M20 128Q20 120 30 120H202C232 122 250 138 250 150Q250 162 236 160C200 150 150 150 34 152Q18 150 20 128Z';
 const N='M100 36C100 18 110 11 126 11C142 11 151 18 155 34C166 66 169 96 168 134H116C117 96 111 64 100 36Z',N1=['#FFDA5E',T.oro[1],T.oro[2]];
 return svg('8 2 250 176',terra(126,160,116,9)+p('M34 146H214Q214 162 196 162H52Q34 162 34 146Z',T.bruno[1])+
  vol(C,'oro',{luce:[9,7],lampo:[62,72,9,22,32],poi:tr('M80 42C71 66 67 92 68 122',T.oro[1],7)})+su(N,C,T.oro[1],7,3,.9)+
  vol(N,N1,{luce:[9,1],lampo:[124,21,11,3.8]})+su(V,C+N,T.oro[1],0,-7,.9)+vol(V,'oro',{luce:[2,8],lampo:[62,128,22,3.6]})+
  [[0,-10],[9.5,-3],[6,8],[-6,8],[-9.5,-3]].map(([a,b])=>ell([94+a+1.5,92+b+1.5,8],T.oro[3],.6)).join('')+[[0,-10],[9.5,-3],[6,8],[-6,8],[-9.5,-3]].map(([a,b])=>ell([94+a,92+b,7.6],'#FFFFFF')).join('')+ell([94,92,6],T.corallo[0]))};
/* la cassetta aperta: coperchio dietro, tre attrezzi grandi che spuntano */
A.cassettaAttrezzi=()=>{const B=rr(16,128,208,86,14),L=tondo([[30,74],[210,74],[222,140],[18,140]],14);
 const chiave=g('translate(66 88) rotate(-16)',vol('M-10 -34C-25 -42 -31 -64 -19 -75Q-13 -79 -12 -72V-55L0 -47L12 -55V-72Q13 -79 19 -75C31 -62 24 -42 10 -34V70H-10Z','acciaio',{luce:[4,3]}));
 const giravite=g('translate(116 92) rotate(3)',vol(rr(-6,-20,12,70,3),'acciaio',{luce:[4,0]}),vol(rr(-17,-76,34,62,13),'menta',{luce:[5,4],lampo:[-7,-66,5,2.6],poi:tr('M-5 -56V-28M7 -56V-28',T.menta[1],5)}),vol(rr(-11,-19,22,12,4),'oro',{luce:[3,3]}));
 const martello=g('translate(172 92) rotate(15)',vol(rr(-9,-54,18,110,7),'legno',{luce:[6,0]}),vol('M-36 -72Q-36 -80 -28 -80H-10C10 -82 32 -76 40 -52C28 -58 18 -56 12 -46H-28Q-36 -46 -36 -54Z','notte',{luce:[4,5],lampo:[-20,-72,8,2.6]}));
 return svg('6 -2 228 230',terra(120,214,110,9)+vol(rr(82,56,76,34,14),'notte',{luce:[4,3]})+vol(L,[T.corallo[1],T.corallo[3],T.corallo[0]],{luce:[-5,-6]})+chiave+martello+giravite+
  p(rr(22,120,196,30,10),T.corallo[3])+vol(B,'corallo',{luce:[6,6],poi:p('M0 172H240V220H0Z',T.corallo[1],.45)})+vol(rr(8,120,224,24,11),'corallo',{luce:[5,5],lampo:[44,127,20,3.2]})+
  [58,182].map(x=>su(rr(x-13,130,26,34,7),B,'corallo',4,4,.55)+vol(rr(x-13,130,26,34,7),'oro',{luce:[4,4]})+ell([x,152,4],T.oro[3])).join(''))};
/* lo scaffale: tre ripiani, un posto è rimasto vuoto */
A.scaffale=()=>{const F=rr(22,20,196,186,4),su3=[18,84,148].map(y=>su(rr(14,y-8,212,17,6),F,T.notte[1],0,11,.55)).join(''),piano=y=>vol(rr(12,y,216,17,7),'acciaio',{luce:[3,6]});
 const palo=x=>vol(rr(x,6,20,216,8),'acciaio',{luce:[7,0]})+R(4,i=>ell([x+8.5,48+i*42,3.6],T.acciaio[3]));
 return svg('0 -2 240 234',terra(120,220,116,8)+p(F,'#535B98')+su3+vol(rr(12,8,216,14,6),'acciaio',{luce:[3,5]})+
  pacco(38,37,62,44)+pacco(106,46,40,35,'corallo')+pacco(152,34,52,47,'viola')+
  pacco(38,97,54,49,'menta')+tr(rr(102,105,44,37,7),T.acciaio[2],4.6).replace('/>',' stroke-dasharray="7 10.300"/>')+pacco(154,106,50,40,'oro')+
  pacco(38,170,72,40,'azzurro')+pacco(116,160,88,50)+
  piano(79)+piano(143)+piano(206)+palo(8)+palo(212))};
/* il capannone con la saracinesca a metà */
A.magazzino=()=>{const M='M22 200V88L132 32L242 88V200Z',S=rr(62,96,140,50,6);
 return svg('-4 6 272 206',terra(132,200,130,8)+vol(M,'azzurro',{luce:[7,0],poi:tr('M42 70V200M222 70V200',T.azzurro[1],5)})+su('M132 26L258 90V104L132 50L6 104V90Z',M,'azzurro',0,9,.5)+
  vol(tondo([[132,12],[262,78],[258,102],[132,44],[6,102],[2,78]],[14,12,10,10,10,12]),'corallo',{luce:[3,8],lampo:[84,44,20,3.6,-27]})+
  vol(el(132,72,15),'bianco',{luce:[3,3]})+vol(el(132,72,9.5),'luce',{luce:[-2,-2]})+
  p('M54 200V102Q54 92 64 92H200Q210 92 210 102V200Z',T.azzurro[3])+dentro('M54 92H210V200H54Z',p('M62 98H202V204H62Z',T.notte[1])+p('M62 178H202V204H62Z',T.notte[0])+p(rr(74,150,34,28,4),'#5F67A6')+p(rr(112,158,24,20,4),'#4C548F'))+
  vol(S,'bianco',{luce:[0,3],poi:tr('M62 106H202M62 118H202M62 130H202',T.bianco[3],3.4)})+vol(rr(58,138,148,12,5),'oro',{luce:[3,3]})+
  pacco(150,158,54,44)+pacco(206,170,38,32,'corallo'))};
/* il muletto guarda a destra e porta uno scatolone sul bancale */
A.muletto=()=>{const B='M12 128Q12 108 32 108H124Q138 108 138 122V160Q138 172 126 172H30Q12 172 12 154Z';
 return svg('0 0 254 208',terra(126,196,122,8)+
  tr('M44 110L52 38M124 112L112 38',T.notte[1],10)+tr('M43 110L51 38M123 112L111 38',T.notte[0],6)+
  vol('M52 70Q60 66 66 74L72 98H92Q100 98 100 108H60Q54 108 53 100Z','corallo',{luce:[4,4]})+tr('M112 112L104 86',T.notte[1],6)+tr('M94 88L112 82',T.notte[0],7)+
  vol(rr(36,24,92,17,8),'oro',{luce:[4,4],lampo:[56,30,10,2.6]})+vol('M70 26V18Q70 8 80 8Q90 8 90 18V26Z','corallo',{luce:[3,3]})+
  p(rr(128,120,26,11,4),T.notte[1])+p(rr(106,46,46,10,4),T.notte[1])+vol(rr(166,142,84,11,5),'acciaio',{luce:[2,3]})+vol(rr(146,8,17,168,6),'notte',{luce:[5,0]})+vol(rr(158,104,14,49,5),'acciaio',{luce:[4,0]})+
  vol(B,'oro',{luce:[6,6],lampo:[42,117,16,3.4],poi:p('M0 150H140V180H0Z',T.oro[1],.6)})+tr('M28 132H58M28 143H58',T.oro[3],5)+
  ruota(40,172,23,'bianco')+ruota(114,169,27,'bianco')+
  vol(rr(174,56,76,66,7),CARTONE,{luce:[5,5],poi:p(rr(202,50,18,34,3),CARTONE[2])})+vol(rr(172,122,80,9,4),'legno',{luce:[3,3]})+[174,205,236].map(x=>p(rr(x,129,14,13,2),T.legno[1])).join(''))};
/* lo scatolone aperto: dentro tanti pacchettini diversi, tutti in una scatola sola */
A.scatolone=()=>{const B=rr(34,112,172,104,8),bordo='M20 0H220V118H20Z';
 const pz=(x,y,w,h,t,a=0,fi)=>g(`rotate(${a} ${x+w/2} ${y+h/2})`,vol(rr(x,y,w,h,7),t,{luce:[5,5],poi:fi?p(rr(x+w*.4,y-4,w*.22,h+8,0),tinta(fi)[0]):''}));
 const fiocco=(x,y,t)=>vol(el(x-9,y,9,6.5)+el(x+9,y,9,6.5),t,{luce:[2,2]})+vol(el(x,y,5),t,{luce:[1.6,1.6]});
 return svg('0 11 240 215',terra(120,215,102,9)+vol(tondo([[60,112],[70,84],[180,84],[190,112]],6),[CARTONE[1],CARTONE[3]],{luce:[0,-7]})+
  pz(56,42,46,66,'viola',-9,'oro')+pz(148,40,42,66,'menta',8)+pz(100,26,48,80,'azzurro',2,'bianco')+fiocco(125,24,'bianco')+
  pz(42,74,42,50,'oro',-5)+pz(164,72,38,50,'rosa',7,'bianco')+pz(82,72,46,52,'corallo',3,'crema')+vol(el(148,88,21),'arancio',{luce:[4,4],lampo:[141,79,6,3,-30]})+
  vol(B,CARTONE,{luce:[6,5],poi:p(rr(30,104,180,18,0),CARTONE[1])})+p(rr(108,112,24,38,4),CARTONE[2])+
  vol(tondo([[34,112],[118,112],[104,140],[8,140]],7),CARTONE,{luce:[3,6]})+vol(tondo([[122,112],[206,112],[232,140],[136,140]],7),CARTONE,{luce:[3,6]})+
  tr('M54 190V174M47 180L54 172L61 180M78 190V174M71 180L78 172L85 180',CARTONE[3],5))};
/* il camion: cabina menta, cassone arancione */
A.camion=()=>{const K=rr(6,18,154,130,14),C='M156 58H196Q208 58 214 68L228 96Q246 98 246 116V152H156Z';
 return svg('0 8 254 182',terra(128,178,122,8)+vol(rr(12,138,232,18,8),'notte',{luce:[4,5]})+
  vol(C,'menta',{luce:[5,5],lampo:[182,65,12,2.6],poi:p('M150 132H250V160H150Z',T.menta[1],.75)+tr('M170 74V130',T.menta[1],4)})+
  vol('M180 72H194Q202 72 206 80L215 100H186Q180 100 180 94Z','vetro',{luce:[-3,-3]})+tr('M187 92L194 80','#fff',5)+vol(rr(180,110,16,7,3.5),'bianco',{luce:[2,2]})+
  vol(K,'arancio',{luce:[7,6],lampo:[36,26,16,3.4],poi:p('M0 120H170V150H0Z',T.arancio[1],.7)+tr('M28 42V110M46 42V110M120 42V110M138 42V110',T.arancio[1],5)})+vol(el(83,76,29),'bianco',{luce:[3,3]})+pacco(67,62,32,29)+
  vol(el(238,116,8,10),'luce',{luce:[2,2]})+vol(rr(206,138,46,14,7),'bianco',{luce:[3,3]})+
  p(el(52,152,31)+el(196,152,31),T.notte[3])+ruota(52,155,26,'bianco')+ruota(196,155,26,'bianco'))};
/* il trattore: ruote grandi dietro, sbuffo dal tubo */
A.trattore=()=>{const RG=[70,138,58],denti=(x,y,r,n,w,h)=>R(n,i=>rr(x-w/2,y-r-h*.45,w,h,3).replace(/^/,'')&&`<path d="${rr(x-w/2,y-r-h*.45,w,h,4)}" fill="${T.notte[1]}" transform="rotate(${f(i*360/n)} ${x} ${y})"/>`);
 const H='M104 84H196Q222 84 224 108V140Q224 150 214 150H104Z';
 return svg('0 -14 246 220',terra(124,196,116,8)+vol(el(188,8,8)+el(200,-2,10),'bianco',{luce:[2.4,2.4]})+vol(rr(174,28,13,60,5),'acciaio',{luce:[5,0]})+vol(rr(170,22,21,13,5),'acciaio',{luce:[4,3]})+
  vol(tondo([[50,30],[116,30],[128,92],[46,92]],7),'vetro',{luce:[-4,-4]})+tr('M68 74L84 50','#fff',7)+tr('M50 30L46 92M118 30L130 92',T.verde[3],9)+tr('M49 30L45 92M117 30L129 92',T.verde[1],6)+
  vol(rr(34,14,102,20,9),'verde',{luce:[5,5],lampo:[56,21,12,3]})+
  p(rr(112,138,100,20,6),T.notte[1])+vol(H,'verde',{luce:[6,7],lampo:[138,92,14,3.4]})+tr('M150 108H190M150 121H190',T.verde[3],6)+
  vol(rr(212,96,16,46,7),'oro',{luce:[4,4]})+
  vol('M6 124C10 78 44 66 72 66C106 66 130 90 134 128L112 150H60Z','verde',{luce:[6,7],lampo:[52,78,14,4,-18]})+
  denti(...RG,18,13,12)+ruota(...RG,'oro',.55)+[0,60,120,180,240,300].map(a=>ell([70+20*Math.cos(a*Math.PI/180),138+20*Math.sin(a*Math.PI/180),3.4],T.oro[1])).join('')+
  denti(196,163,30,14,10,9)+ruota(196,163,31,'oro',.52))};
/* il silo versa il grano sul mucchio */
A.silo=()=>{const S='M70 222V66C70 30 94 14 116 14C138 14 162 30 162 66V222Z',S2='M22 222V122C22 96 38 84 54 84C70 84 86 96 86 122V222Z',G='M108 224C122 214 136 194 154 172Q172 150 190 172C206 194 220 214 232 224Z';
 return svg('10 -4 232 238',terra(126,222,114,9)+vol(S2,'azzurro',{luce:[8,3],poi:tr('M10 126H100M10 158H100M10 190H100',T.azzurro[1],5)})+su(S,S2,'azzurro',-9,4,.45)+vol(rr(46,74,16,16,6),'corallo',{luce:[4,3]})+
  vol(S,'acciaio',{luce:[18,3],lampo:[94,42,6,15,34],poi:p('M60 60H170V76H60Z',T.corallo[1])+p('M60 60H144V76H60Z',T.corallo[0])+tr('M60 108H170M60 142H170M60 176H170',T.acciaio[1],5)})+vol(rr(105,2,22,18,7),'corallo',{luce:[5,3]})+
  tr('M86 92V214M108 92V214M86 104H108M86 125H108M86 146H108M86 167H108M86 188H108',T.acciaio[3],5)+
  su(tondo([[146,92],[164,90],[206,124],[190,142],[146,108]],6),S,'acciaio',0,9,.5)+vol(tondo([[146,92],[164,90],[206,124],[190,142],[146,108]],6),'corallo',{luce:[3,6]})+tr('M194 137Q184 144 178 170',T.sabbia[1],14)+tr('M191 138Q182 146 176 170',T.sabbia[0],9)+
  vol(G,'sabbia',{luce:[9,6],lampo:[154,190,14,4.4,-48]})+[[146,208],[170,186],[182,204],[206,208],[194,186],[164,212]].map(([x,y])=>ell([x,y,5.4,3.4,-30],T.sabbia[3],.75)).join(''))};
/* la pannocchia: chicchi in fila, foglie aperte */
A.pannocchia=()=>{const C='M120 6C146 6 164 48 164 104C164 160 146 196 120 196C94 196 76 160 76 104C76 48 94 6 120 6Z';
 const ch=R(10,i=>{const y=14+i*18.4,m=43*Math.sqrt(Math.max(.16,1-((y+4-101)/95)**2)),L=[-1,-.68,-.26,.26,.68,1];return R(5,j=>{const a=120+m*L[j],w=m*(L[j+1]-L[j]);return p(rr(a+1.3,y-7,w-2.6,15.6,Math.min(6.5,w*.42)),j>3?T.sabbia[1]:(i*2+j)%7===2&&j<3?T.sabbia[2]:T.sabbia[0])})});
 return svg('42 0 192 244',terra(122,231,72,8)+g('rotate(8 120 220)',vol('M112 190H130L132 230Q121 236 110 230Z','verde',{luce:[6,0]})+
  vol('M118 216C60 210 30 160 28 92C58 104 100 130 122 196Z','verde',{luce:[5,-3],poi:tr('M42 116C62 154 86 184 116 206',T.verde[1],4.5)})+
  p(C,T.sabbia[1])+dentro(C,p('M60 0H180V200H60Z','#E08A1A')+ch)+
  vol('M122 218C182 210 212 156 212 84C178 98 138 136 118 196Z','verde',{luce:[8,3],poi:tr('M196 110C176 150 152 184 126 206',T.verde[1],4.5)})+
  vol('M120 224C88 212 74 176 76 136C104 150 122 178 128 222Z','verde',{luce:[6,2],lampo:[88,164,3.6,13,-18]})))};
/* il mulino: torre bianca, tetto corallo, quattro pale di tela */
A.mulino=()=>{const M='M92 92H156L178 220H70Z',K='M80 96C80 62 98 42 124 42C150 42 168 62 168 96Q168 102 160 102H88Q80 102 80 96Z';
 const tela=rr(3,-94,30,66,5),pala=a=>g(`rotate(${a})`,vol(tela,'crema',{luce:a>90&&a<270?[-3,-3]:[3,3],poi:tr('M0 -77H36M0 -61H36M0 -45H36M18 -98V-20',T.iuta[1],3)}));
 const braccia=[20,110,200,290].map(a=>g(`rotate(${a})`,tr('M0 0V-92',T.legno[1],8)+g(`translate(${a>90&&a<270?1:-1} 0)`,tr('M0 0V-92',T.legno[0],4)))).join('');
 return svg('14 -20 220 252',terra(124,221,100,8)+vol(rr(26,206,196,26,13).replace(/^/,''),'verde',{luce:[5,5],lampo:[50,212,14,2.8]})+
  vol(M,'bianco',{luce:[14,0]})+su(K,M,'bianco',2,9,.6)+vol(arco(108,176,34,44),'viola',{luce:[5,4],lampo:[119,186,5,2.6,-40]})+ell([135,202,3],T.oro[0])+
  vol(K,'corallo',{luce:[7,6],lampo:[104,62,12,5,-38]})+
  dentro(M,g('translate(131 90)',[20,110,200,290].map(a=>g(`rotate(${a})`,p(tela,T.bianco[3],.55))).join('')))+
  g('translate(124 82)',[20,110,200,290].map(pala).join('')+braccia)+vol(el(124,82,11),'oro',{luce:[3,3],lampo:[120,78,3.4,2,-30]})+
  [[46,'#FF7F68'],[62,'#FFCF3F'],[196,'#FF9DC0']].map(([x,k],i)=>tr(`M${x} 212V200`,T.verde[1],4)+fiore(x,198-i%2*3,k,6.5)).join(''))};
/* una capsula: il cerchio x,y,r trascinato di dx,dy (tronchi e tubi tondi visti di tre quarti) */
const capsula=(x,y,r,dx,dy)=>{const l=Math.hypot(dx,dy),a=-dy/l*r,b=dx/l*r;return`M${f(x+a)} ${f(y+b)}A${r} ${r} 0 0 1 ${f(x-a)} ${f(y-b)}L${f(x+dx-a)} ${f(y+dy-b)}A${r} ${r} 0 0 1 ${f(x+dx+a)} ${f(y+dy+b)}Z`};
/* cinque tronchi: davanti gli anelli, dietro la corteccia */
A.tronchi=()=>{const t=(x,y,r)=>vol(capsula(x,y,r,42,-26),'legno',{luce:[5,9]})+tr(`M${x+r*.62} ${y-r*.86}l34 -21M${x+r*.98} ${y-r*.22}l26 -16`,T.legno[3],4,.6)+p(el(x,y,r),T.legno[3])+vol(el(x-1,y-1,r-4),['#F3C78E','#D79C5B'],{luce:[3.4,3.4]})+[.6,.3].map((q,i)=>`<circle cx="${x+i}" cy="${y+i}" r="${f(r*q)}" fill="none" stroke="${T.legno[0]}" stroke-width="4.4"/>`).join('');
 return svg('0 8 250 204',terra(126,201,120,9)+t(38,168,34)+t(106,168,34)+t(174,168,34)+t(72,109,34)+
  t(140,109,34)+tr('M128 62Q128 48 136 38',T.verde[1],6)+foglia(134,46,30,-52)+foglia(135,42,36,34))};
/* profilati di alluminio, vuoti dentro, tenuti insieme dalla cinghia */
A.tubi=()=>{const X=-76,Y=-40,s=50,B='acciaio',Z='azzurro';
 // prima tutti i corpi, poi la cinghia, poi le bocche: così la cinghia passa sopra i tubi e sotto quello che sta davanti
 const corpo=(x,y,t,tondi)=>{const c=tinta(t),r=s/2;return tondi?vol(capsula(x+r,y+r,r,X,Y),t,{luce:[1,9]})+tr(`M${x+r-13} ${y+r-14}l${f(X*.9)} ${f(Y*.9)}`,c[2],5):p(tondo([[x+4,y+s],[x+4,y],[x+X,y+Y],[x+X,y+Y+s]],6),c[1])+p(tondo([[x+4,y+4],[x+s,y+4],[x+s+X,y+Y],[x+X,y+Y]],6),c[2])};
 const bocca=(x,y,t,tondi)=>{const c=tinta(t),r=s/2,D=q=>tondi?el(x+r,y+r,r-q):rr(x+q,y+q,s-2*q,s-2*q,9-q*.4),V=D(8);return vol(D(0),t,{luce:[3.5,3.5]})+p(V,T.notte[1])+dentro(V,`<path d="${V}" transform="translate(5 5)" fill="${T.notte[0]}"/>`)};
 const L=[[190,156,B],[140,156,Z],[90,156,B],[165,106,Z,1],[115,106,Z,1],[140,56,B]],cin='M52 184V136L77 86L102 36H146Q153 36 156 43L199 128';
 return svg('8 6 238 208',terra(136,205,104,9)+L.slice(0,5).map(a=>corpo(...a)).join('')+corpo(...L[5])+tr(cin,T.corallo[1],15)+g('translate(-1.5 -2)',tr(cin,T.corallo[0],10))+vol(rr(108,24,30,24,7),'oro',{luce:[3,3]})+p(rr(116,31,14,9,3),T.oro[3])+L.map(a=>bocca(...a)).join(''))};
/* il carrello della miniera sui binari */
A.vagoncino=()=>{const V='M16 88H224L200 160Q197 168 188 168H52Q43 168 40 160Z',sasso=(P,t,l)=>vol(tondo(P,9),t,{luce:[6,6],lampo:l});
 return svg('0 6 240 212',terra(120,208,114,7)+[24,72,120,168,204].map(x=>vol(rr(x-4,196,24,14,5),'legno',{luce:[3,3]})).join('')+vol(rr(4,190,232,10,5),'acciaio',{luce:[2,4]})+
  sasso([[60,34],[92,20],[124,34],[128,74],[62,76]],'pietra',[82,34,9,3.6,-20])+sasso([[118,42],[142,14],[172,24],[184,66],[122,76]],'oro',[143,30,8,4,-40])+
  sasso([[24,66],[44,48],[74,56],[82,96],[26,96]],'oro',[45,58,7,3.4,-24])+sasso([[70,72],[92,52],[124,62],[130,100],[70,100]],'pietra',[91,63,8,3.4,-24])+sasso([[164,60],[196,48],[216,74],[214,100],[160,100]],'pietra',[186,60,9,3.6,-16])+sasso([[118,82],[138,62],[164,72],[172,100],[118,100]],'oro',[137,73,7,3.4,-24])+
  vol(V,'legno',{luce:[7,0],poi:tr('M10 114H230M10 140H230',T.legno[1],5)+p('M58 80H76L88 172H70ZM182 80H164L152 172H170Z',T.notte[1])+p('M56 80H70L82 172H68ZM178 80H164L152 172H166Z',T.notte[0])})+su(rr(8,82,224,18,8),V,'legno',0,7,.55)+
  vol(rr(8,80,224,19,8),'acciaio',{luce:[4,5],lampo:[40,86,16,2.8]})+[69,120,171].map(x=>ell([x,90,4],T.acciaio[3])).join('')+vol(rr(48,162,144,14,6),'notte',{luce:[4,4]})+
  ruota(76,174,23,'acciaio')+ruota(164,174,23,'acciaio'))};
/* la pompa che fa su e giù */
A.pozzoPetrolio=()=>{const testa='M-104 -34C-86 -40 -70 -34 -64 -20V22C-70 32 -82 40 -94 42C-112 18 -114 -10 -104 -34Z';
 return svg('0 22 252 200',terra(126,210,120,9)+ell([62,208,58,9],T.notte[1])+ell([56,206,42,5],T.notte[0])+
  vol(rr(84,192,164,20,8),'pietra',{luce:[4,6],lampo:[108,197,12,2.6]})+tr('M44 92V166',T.acciaio[3],5)+
  tr('M136 70L108 192M136 70L168 192M119 146H157',T.notte[1],14)+tr('M134 70L106 191M134 70L166 191M118 145H155',T.notte[0],8)+
  tr('M222 60L204 158',T.acciaio[1],9)+tr('M221 60L203 158',T.acciaio[0],5)+
  vol(rr(180,128,50,66,12),'azzurro',{luce:[5,5]})+vol(el(204,160,20),'notte',{luce:[4,4]})+ell([204,160,6],T.oro[0])+
  g('translate(136 66) rotate(-7)',vol(rr(-84,-13,184,26,9),'corallo',{luce:[5,6],lampo:[-30,-6,20,3]}),vol(testa,'corallo',{luce:[6,4],lampo:[-92,-20,6,4,-40]}),vol(rr(70,-22,34,44,9),'notte',{luce:[5,5],lampo:[82,-14,5,2.2]}))+vol(el(136,66,14),'oro',{luce:[4,4],lampo:[131,61,4,2.4,-30]})+
  vol(rr(34,154,22,42,5),'notte',{luce:[6,0]})+vol(rr(28,148,32,14,6),'corallo',{luce:[4,4]})+vol('M80 128C91 147 103 159 103 175A22 22 0 0 1 59 175C59 159 69 147 80 128Z','oro',{luce:[5,4],lampo:[70,174,4.6,9,18]}))};
/* due sacchi di iuta: davanti il caffè, dietro il grano */
A.sacchi=()=>{const G='M150 78C132 96 116 132 118 172C119 206 132 214 176 214C222 214 236 206 236 172C236 132 220 96 200 78Z',C='M26 116C10 140 6 176 14 200Q18 214 34 214H118Q134 214 138 200C146 176 142 140 126 116Z';
 const spiga=(x,y,a,s)=>g(`translate(${x} ${y}) rotate(${a}) scale(${s})`,tr('M0 0V-40',T.sabbia[3],5)+[[-9,-30,-28],[9,-30,28],[-9,-45,-28],[9,-45,28],[-8,-60,-24],[8,-60,24],[0,-73,0]].map(([u,v,q])=>ell([u+.8,v+.8,7,10.5,q],T.sabbia[1])+ell([u-.6,v-.6,5.6,9,q],T.sabbia[0])).join(''));
 const chicco=(x,y,a,s=1)=>g(`translate(${x} ${y}) rotate(${a}) scale(${s})`,ell([1,1,14,10],T.bruno[3])+ell([-.6,-.6,12.6,8.6],T.legno[3])+tr('M-9 1Q-3 -4 1 0T10 -1',T.bruno[3],3));
 return svg('0 -26 246 248',terra(124,212,120,9)+spiga(160,66,-24,.94)+spiga(192,66,22,.94)+spiga(175,64,-1,1.06)+
  vol('M144 44Q156 54 164 44Q176 56 186 44Q196 54 208 44Q210 64 196 80H156Q142 64 144 44Z','iuta',{luce:[5,3]})+
  vol(G,'iuta',{luce:[8,6],poi:tr('M164 90Q160 104 150 114M178 92V112M192 90Q198 104 206 114',T.iuta[1],4)})+vol(rr(146,70,60,17,8.5),'corallo',{luce:[4,4],lampo:[162,75,8,2.4]})+
  su(C+rr(8,98,136,26,13),G,'iuta',7,2,.5)+
  ell([76,106,58,16],T.bruno[3])+p('M20 106C28 84 52 66 76 66C100 66 124 84 132 106C120 118 32 118 20 106Z',T.bruno[0])+
  [[74,72,-12],[52,82,30],[98,82,-34],[74,91,8],[36,98,-24],[114,98,26],[54,104,-6],[94,105,14]].map(a=>chicco(...a)).join('')+
  vol(C,'iuta',{luce:[8,6],poi:tr('M34 130Q30 150 32 164M118 130Q122 148 121 160',T.iuta[1],4)})+su(rr(8,104,136,22,11),C,'iuta',0,8,.5)+
  vol('M10 112Q10 100 22 104Q76 122 130 104Q142 100 142 112Q142 122 130 125Q76 140 22 125Q10 122 10 112Z','iuta',{luce:[3,5],lampo:[36,114,12,3,14]})+
  chicco(76,172,-32,2)+chicco(150,211,14,.9))};
/* la palazzina: quattro piani, finestre a sinistra, balconi a destra, i panni stesi a quello di mezzo */
A.condominio=()=>{const M=rr(22,34,176,204,6),pesca=['#FFB285','#E0855A','#FFD6B8','#B25E35'],z=T.azzurro;
 const vetri=(x,y,w,h,a,b)=>p(rr(x+5,y+4,w,h,7),pesca[1])+p(rr(x,y,w,h,7),'#FFFFFF')+p(rr(x+5,y+5,w-10,h-10,4),a)+p(rr(x+9,y+9,w-14,h-14,3),b)+tr(`M${x+w/2} ${y+4}V${y+h-4}`,'#fff',4.5);
 const fin=(x,y,accesa)=>vetri(x,y,40,36,accesa?T.luce[1]:T.vetro[1],accesa?T.luce[0]:T.vetro[0])+p(rr(x-4,y+33,50,9,4),T.bianco[1])+p(rr(x-4,y+33,48,6,3),'#FFFFFF');
 const bal=(y,panni)=>vetri(112,y-4,56,38,T.vetro[1],T.vetro[0])+p(rr(102,y+14,82,25,5),z[1])+p(rr(102,y+14,78,21,5),z[0])+(panni?'':tr(R(5,i=>`M${113+i*14} ${y+21}V${y+34}`),z[1],5))+p(rr(98,y+35,90,9,4),T.bianco[1])+p(rr(98,y+35,87,6,3),'#FFFFFF');
 const maglia=(x,y,t)=>vol(tondo([[x-10,y],[x+10,y],[x+18,y+9],[x+11,y+16],[x+11,y+34],[x-11,y+34],[x-11,y+16],[x-18,y+9]],3.5),t,{luce:[3,2]}),telo=(x,y,w,h,t)=>vol(rr(x,y,w,h,4),t,{luce:[3,3]});
 return svg('2 2 218 250',terra(111,238,106,9)+vol(rr(48,10,22,28,4),'mattone',{luce:[6,0]})+vol(rr(43,5,32,11,4),'crema',{luce:[3,3]})+
  vol(M,pesca,{luce:[10,0]})+su(rr(14,28,192,18,8),M,pesca[3],0,8,.45)+vol(rr(12,24,196,21,9),'corallo',{luce:[4,5],lampo:[44,31,14,3]})+
  fin(44,56)+fin(44,101,1)+fin(44,146)+bal(56)+bal(101,1)+bal(146)+
  maglia(122,112,'corallo')+telo(143,112,15,36,'oro')+telo(161,112,19,28,'menta')+tr('M101 112H185',T.notte[0],4)+
  vol(arco(118,190,50,48),'bianco',{luce:[4,4]})+vol(arco(125,197,36,41),'viola',{luce:[4,4]})+tr('M143 200V238',T.viola[3],3.4)+cespuglio(64,238,15))};
export {A};
