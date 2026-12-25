// Il lotto «ghiaccio»: la parte alta della montagna, di notte, fino alla vetta. La luna sta in alto a sinistra, come il sole di Rally.
import {T,R,f,el,arco,curva,ell,p,tr,g,dentro,vol,su,terra,moneta,occhio,fumo,bandierina} from '/home/user/app/dev/v82/nuove/sito/mano.js';
export const Z={};

/* ---- i ferri del lotto ---- */
// tre ghiacci (chiaro, medio, scuro), il muso dello yeti, tre rocce di notte, le pietre dell'arco
const G1=['#D6EFFF','#9FCDF4','#FFFFFF','#6FA9DA'],G2=['#A5D6FB','#6AABE9','#E0F3FF','#3F7FC8'],G3=['#6FB0F0','#4582D2','#B5DBFF','#2C5FAE'],
  MUSO=['#93CDFB','#5FA3E4','#CDE9FF','#2E6BB3'],PANCIA=['#EAF5FF','#C3DCF6','#FFFFFF','#9DBFE6'],
  R1=['#9A91C6','#6E649E','#C3BBE3','#4F4580'],R2=['#ABA2D4','#7C72AD','#D2CBEE','#584E8A'],R3=['#877DB5','#5F5590','#AEA5D4','#43396F'],
  PIETRA=['#D3CCE6','#A096C3','#F2EEFB','#70659B'],PELO='#C6BCE6';
// i tracciati si scrivono in coordinate relative con un decimale: pesano la metà
const n1=x=>String(Math.round(x*10)/10).replace(/^(-?)0\./,'$1.'),fila=v=>v.map(n1).reduce((a,b)=>a+(a&&b[0]!=='-'?' ':'')+b,'');
const traccia=(x,y,...S)=>{let X=Math.round(x*10)/10,Y=Math.round(y*10)/10,s='M'+fila([X,Y]);for(const[k,...v]of S){const r=v.map((q,i)=>Math.round((q-(i%2?Y:X))*10)/10);s+=k+fila(r);X+=r.at(-2);Y+=r.at(-1)}return s+'z'};
// il rettangolo tondo e il poligono tondo di mano.js, scritti stretti
const rr=(x,y,w,h,r)=>{r=Math.min(r,w/2,h/2);const a=(u,v)=>`a${n1(r)} ${n1(r)} 0 0 1 ${fila([u,v])}`;return`M${fila([x+r,y])}h${n1(w-2*r)}${a(r,r)}v${n1(h-2*r)}${a(-r,r)}h${n1(2*r-w)}${a(-r,-r)}v${n1(2*r-h)}${a(r,-r)}z`};
const tondo=(P,r)=>{const n=P.length,S=P.flatMap((v,i)=>{const k=q=>{const l=Math.hypot(q[0]-v[0],q[1]-v[1])||1,t=Math.min(r,l/2)/l;return[v[0]+(q[0]-v[0])*t,v[1]+(q[1]-v[1])*t]};return[['l',...k(P[(i+n-1)%n])],['q',...v,...k(P[(i+1)%n])]]});return traccia(...S[0].slice(1),...S.slice(1))};
// un punto girato di a gradi intorno a (x,y)
const punto=(x,y,a)=>{const r=a*Math.PI/180,c=Math.cos(r),s=Math.sin(r);return(u,v)=>[x+u*c-v*s,y+u*s+v*c]};
// una ciocca di pelo: nasce larga w in (x,y), è lunga l, guarda in giù e gira di a gradi
const ciocca=(x,y,l,w,a=0)=>{const q=punto(x,y,a);return traccia(...q(-w/2,0),['l',...q(w/2,0)],['c',...q(w*.56,l*.5),...q(w*.32,l*.82),...q(w*.1,l*.96)],['q',...q(0,l*1.04),...q(-w*.1,l*.94)],['c',...q(-w*.36,l*.74),...q(-w*.54,l*.46),...q(-w/2,0)])};
// un dito: nasce in (x,y), lungo l, largo w, guarda in su e gira di a gradi
const dito=(x,y,l,w,a=0)=>{const q=punto(x,y,a),r=w/2,A=`A${r} ${r} 0 0 1 `;return`M${fila(q(-r,0))}L${fila(q(-r,r-l))}${A}${fila(q(r,r-l))}L${fila(q(r,0))}${A}${fila(q(-r,0))}z`};
// un ghiacciolo tondo che pende da (x,y)
const goccia=(x,y,l,w)=>traccia(x-w/2,y,['l',x+w/2,y],['c',x+w*.46,y+l*.4,x+w*.32,y+l*.7,x+w*.21,y+l-w*.17],['q',x,y+l+w*.12,x-w*.21,y+l-w*.17],['c',x-w*.32,y+l*.7,x-w*.46,y+l*.4,x-w/2,y]);
// una forma morbida chiusa che passa per tutti i punti, in senso orario: la neve è fatta così
const blob=P=>{const n=P.length,a=i=>P[(i+n)%n];return traccia(...P[0],...P.map((b,i)=>{const z=a(i-1),c=a(i+1),e=a(i+2),m=[c[0]-(e[0]-b[0])/6,c[1]-(e[1]-b[1])/6,...c];return i?['s',...m]:['c',b[0]+(c[0]-z[0])/6,b[1]+(c[1]-z[1])/6,...m]}))};
// un dosso di neve appoggiato: P è la cresta da sinistra a destra, sotto è quasi piatto
const dosso=(P,giu=6)=>{const a=P[0][0],z=P.at(-1)[0],w=z-a;return neve([[a,1],...P.slice(1,-1),[z,1],[z-w*.06,giu-1],[z-w*.3,giu],[a+w*.5,giu+.5],[a+w*.3,giu],[a+w*.06,giu-1]])};
// un pezzo squadrato in due tinte, senza ritaglio: per i muri, dove sono tanti
const sasso=(x,y,w,h,t,r=6,d=3)=>p(rr(x,y,w,h,r),t[1])+p(rr(x+.5,y+.5,w-d,h-d,r-1),t[0]);
const neve=(P,luce=[3,4.5])=>vol(blob(P),'bianco',{luce});
const luccica=(x,y,r,k='#FFFFFF')=>p(`M${x} ${y-r}Q${f(x+r*.2)} ${f(y-r*.2)} ${x+r} ${y}Q${f(x+r*.2)} ${f(y+r*.2)} ${x} ${y+r}Q${f(x-r*.2)} ${f(y+r*.2)} ${x-r} ${y}Q${f(x-r*.2)} ${f(y-r*.2)} ${x} ${y-r}Z`,k);
// la C di Centcraft in rilievo, centrata in (0,0), raggio r
const laC=(r,w,sopra,sotto,d=2)=>{const a=`M${f(r*.74)} ${f(-r*.67)}A${r} ${r} 0 1 0 ${f(r*.74)} ${f(r*.67)}`;return g(`translate(${d} ${f(d*1.2)})`,tr(a,sotto,w))+tr(a,sopra,w)};

/* ---- 1. lo yeti: saluta con una mano, nell'altra ha la cioccolata calda. Ha freddo alle orecchie ---- */
Z.yeti=()=>{const C=T.corallo,O=T.oro,
  liscio='M-44 -146H44C76 -130 90 -80 80 -48C72 -24 -72 -24 -80 -48C-90 -80 -76 -130 -44 -146Z',corpo=liscio+ciocca(-60,-51,31,37,23)+ciocca(-30,-42,29,39,8)+ciocca(4,-40,28,39,-1)+ciocca(37,-43,29,39,-11)+ciocca(64,-54,31,35,-27)+ciocca(77,-87,25,30,-41),
  braccio='M40 -142C62 -150 72 -172 74 -192q4 -10 10 -3q5 -11 11 -1q5 -9 10 1q5 -6 7 5C113 -156 104 -122 76 -92L40 -92Z'+ciocca(101,-170,27,26,-22)+ciocca(98,-147,28,30,-20)+ciocca(88,-122,27,32,-17),
  mano=el(94,-207,17,16)+dito(84,-211,28,13,-24)+dito(95,-214,30,13.5,3)+dito(106,-210,27,13,29)+dito(83,-201,25,13,-68),
  capo='M0 -220C38 -220 60 -196 61 -166C62 -134 38 -114 0 -114C-38 -114 -62 -134 -61 -166C-60 -196 -38 -220 0 -220Z',testa=capo+ciocca(50,-154,30,28,-54)+ciocca(42,-136,28,28,-30)+ciocca(-50,-154,30,28,54)+ciocca(-42,-136,28,28,30)+ciocca(-20,-126,25,28,12)+ciocca(3,-124,28,28,-3)+ciocca(25,-127,25,28,-16),
  frangia=ciocca(-9,-206,21,20,14)+ciocca(6,-206,26,22,-6)+ciocca(18,-206,18,16,-32),ciuffo=el(1,-208,20,10)+ciocca(-12,-208,28,20,156)+ciocca(1,-210,36,24,188)+ciocca(15,-208,28,20,218)+frangia,
  faccia=el(-21,-172,27,27)+el(21,-172,27,27)+el(0,-147,43,28),
  bocca='M-21 -146Q0 -139 21 -146Q19 -122 0 -122Q-19 -122 -21 -146Z',
  manica='M-34 -148L-26 -104C-34 -88 -52 -80 -64 -88L-78 -112C-74 -134 -54 -148 -34 -148Z'+ciocca(-58,-94,26,26,16)+ciocca(-40,-92,26,28,4),
  tazza='M-106 -134H-66L-68 -102Q-69 -92 -79 -92H-93Q-103 -92 -104 -102Z',
  presa=el(-61,-112,12,17)+dito(-61,-123,21,12,-90)+dito(-61,-112,24,12,-90)+dito(-61,-101,21,12,-90),
  piede=x=>el(x,-15,31,15)+el(x-21,-9.5,11,9.5)+el(x,-9,12.5,9)+el(x+21,-9.5,11,9.5);
  return{box:[-121,-249,246,256],d:terra(0,1,78,7)
  +vol(mano,MUSO,{luce:[3.5,3],poi:ell([95,-209,9,8],MUSO[2])})+su(rr(72,-200,42,20,8),el(94,-207,17,16),MUSO,0,-3,.45)+vol(braccio,'bianco',{luce:[8,2]})
  +[-37,37].map(x=>vol(piede(x),MUSO,{luce:[3,4]})+tr(`M${x-10.5} -2v-8M${x+10.5} -2v-8`,MUSO[3],2.8,.7)+su(liscio,piede(x),MUSO,0,17,.45)).join('')
  +vol(corpo,'bianco',{luce:[9,7]})+vol(el(1,-78,40,36),PANCIA,{luce:[4,4]})+tr('M-10 -70l5.5 6.5l5.5 -6.5l5.5 6.5l5.5 -6.5',PANCIA[3],3.8)+tr('M50 -96l5 6l5 -6M56 -66l5 6l5 -6M-64 -60l5 6l5 -6',PELO,3.6)
  +su(manica,liscio,'bianco',4,5,.5)+vol(manica,'bianco',{luce:[4,5]})
  +dentro(liscio+manica,g('translate(3 9) rotate(5 0 -140)',p(capo+ciocca(-20,-126,25,28,12)+ciocca(3,-124,28,28,-3)+ciocca(25,-127,25,28,-16),T.bianco[3],.55)))
  +g('rotate(5 0 -140)',vol(testa,'bianco',{luce:[7,6]}),
    tr('M-60 -172C-56 -238 56 -238 60 -172',C[1],10)+tr('M-61.5 -173.5C-57.5 -239.5 54.5 -239.5 58.5 -173.5',C[0],5.5),
    vol(faccia,MUSO,{luce:[4,4]}),su(frangia,faccia,MUSO,2,4,.4),
    occhio(-20,-172,1.14)+occhio(21,-173,1.14),
    ell([-35,-150,8,5.2],'#F59CC0')+ell([36,-151,8,5.2],'#F59CC0'),
    vol(el(0,-152,8.5,6),['#3D6FBF','#28509A','#9CC6F6'],{luce:[2,2],lampo:[-3,-154,2.8,1.6,-20]}),
    p(bocca,'#5B1F38')+dentro(bocca,ell([3,-121,12,8],C[0]),p(dito(-10,-119,16,7.5),'#fff')+p(dito(11,-119,16,7.5),'#fff')),
    vol(ciuffo,'bianco',{luce:[3,3]}),
    tr('M-37 -193Q-27 -202 -15 -197M17 -199Q28 -204 38 -194','#8D74D6',5.5),
    [-62,62].map(x=>vol(el(x,-166,17,21),'corallo',{luce:[4,4],lampo:[x-5,-176,5,3,-30]})).join(''))
  +su(tazza,liscio+manica,'bianco',5,4,.5)
  +tr('M-104 -125C-117 -127 -118 -103 -102 -104',O[1],8)+tr('M-105 -126C-117.5 -127 -118 -105 -103 -105.5',O[0],4)
  +vol(tazza,'oro',{luce:[6,3],poi:p('M-112 -112H-60V-104H-112Z',C[0])})+vol(el(-86,-134,20,5.5),'oro',{luce:[1,1.5]})+p(el(-86,-133.6,15.5,3.4),T.bruno[0])
  +vol(presa,MUSO,{luce:[3,2.5]})+tr('M-79 -117.5H-64M-82 -106.5H-64',MUSO[3],2.6,.7)
  +tr('M-97 -145C-105 -153 -90 -161 -97 -171C-102 -178 -96 -184 -97 -189','#CFC8F0',6)+tr('M-83 -145C-89 -151 -77 -157 -83 -165','#CFC8F0',5.5)}};
Z.yeti.fondo='notte';

/* ---- 2. la grotta: un arco di blocchi di ghiaccio, la luce dentro, il forziere mezzo gelato. E una moneta congelata tutta sola ---- */
Z.grotta=()=>{const L=T.legno,
  buca='M-92 4C-102 -62 -92 -118 -54 -142C-22 -162 26 -162 58 -142C96 -118 102 -62 92 4Z',
  labbro='M-95 -74C-93 -122 -74 -138 -56 -147C-22 -168 28 -168 60 -147C80 -138 98 -122 97 -74C89 -110 76 -121 56 -130C26 -148 -20 -148 -50 -130C-72 -121 -87 -110 -95 -74Z',
  denti=[[-74,-122,40,23],[-49,-138,60,28],[-20,-148,38,25],[9,-150,60,30],[38,-146,40,25],[63,-135,56,28],[84,-114,32,20]],
  blocchi=[[[[-98,-172],[-42,-234],[6,-228],[8,-150],[-58,-136]],G1],[[[-2,-234],[64,-228],[106,-186],[64,-134],[4,-150]],G2],[[[56,-132],[100,-190],[142,-130],[112,-92],[88,-98]],G3],[[[-140,-120],[-108,-186],[-60,-178],[-52,-134],[-92,-100]],G2],[[[-160,-58],[-142,-130],[-100,-134],[-84,-92],[-98,-56]],G1],[[[86,-100],[136,-134],[160,-62],[118,-46],[90,-58]],G2],[[[-164,4],[-162,-66],[-114,-80],[-84,-48],[-84,4]],G2],[[[86,4],[84,-56],[112,-72],[160,-66],[164,4]],G3]],
  gelo=tondo([[-68,-2],[-64,-46],[-46,-74],[-14,-68],[0,-44],[4,-22],[18,-2]],9),cubo=rr(61,-37,37,36,9);
  return{box:[-166,-252,332,260],d:terra(0,3,160,7)
  +p('M-156 4C-158 -120 -96 -224 4 -226C84 -224 140 -140 152 4Z',G3[1])
  +blocchi.map(([P,t])=>{const x=P.reduce((a,q)=>a+q[0],0)/5,y=P.reduce((a,q)=>a+q[1],0)/5;return vol(tondo(P,15),t,{luce:[6,5],lampo:[x-13,y-14,10,4,-42]})}).join('')
  // dentro: la parete di destra prende la luna, poi sempre più chiaro verso il fondo
  +p(buca,'#D9F1FF')+dentro(buca,g('translate(-10 4)',p(buca,'#27448F')),
    p(tondo([[-88,12],[-88,-66],[-56,-120],[0,-142],[54,-120],[78,-64],[76,12]],28),'#2F5CB2'),
    p(tondo([[-78,12],[-76,-58],[-46,-102],[0,-122],[48,-102],[70,-56],[68,12]],26),'#4484D8'),
    p(tondo([[-68,12],[-66,-50],[-38,-88],[2,-104],[44,-88],[62,-48],[60,12]],24),'#70BAF6'),
    p('M-120 -8C-60 -20 60 -20 120 -8V10H-120Z','#8FD2FB'),ell([2,-5,62,5],'#D9F4FF'))
  // il forziere aperto, in fondo
  +ell([6,-9,54,5],'#5FA6E4')+p(el(6,-52,58,36),'#C6EFFF')
  +vol(tondo([[-40,-46],[-35,-80],[45,-80],[50,-46]],11),'legno',{luce:[4,4]})+p(tondo([[-31,-46],[-28,-72],[38,-72],[41,-46]],8),T.bruno[1])
  +moneta(-20,-54,10,-10)+moneta(34,-53,10,14)+moneta(-2,-61,11,-6)+moneta(18,-59,11,8)+moneta(8,-51,10)
  +vol(rr(-38,-48,86,38,7),'legno',{luce:[5,4]})+tr('M-22 -28H32',L[3],3,.7)
  +vol(rr(-39,-49,14,40,6),'oro',{luce:[3,3]})+vol(rr(35,-49,14,40,6),'oro',{luce:[3,3]})+vol(rr(-42,-53,94,9,4.5),'oro',{luce:[4,2.5]})
  +vol(rr(-6,-48,22,22,7),'oro',{luce:[3,3]})+p(el(5,-39,3.4)+rr(3.4,-38,3.2,8,1.6),T.bruno[1])
  // il blocco di ghiaccio che lo tiene
  +p(gelo,'#7CC2F8',.74)+dentro(gelo,p('M-80 -42L-28 -44L-32 6H-80Z','#B9E2FE',.86)+p('M-80 -44L-46 -84L0 -78L-28 -44Z','#E9F8FF',.94))+tr('M-28 -44L-31 -8M-62 -43L-28 -44L-14 -64','#FFFFFF',3.4)+tr('M-52 -30L-44 -18M-12 -44L-2 -26','#FFFFFF',4)
  +luccica(28,-90,8)+luccica(59,-64,6)
  // le stalattiti tonde, sotto il labbro
  +vol(denti.map(d=>goccia(...d)).join(''),G1,{luce:[4,3],lampo:denti.map(([x,y,l,w])=>[x-w*.2,y+l*.42,w*.09,l*.16])})
  +vol(labbro,['#EFF9FF',G1[1]],{luce:[1,5]})
  +neve([[-130,-150],[-122,-178],[-96,-210],[-50,-238],[4,-248],[54,-242],[96,-216],[122,-184],[134,-152],[124,-138],[112,-156],[98,-146],[86,-174],[70,-188],[52,-164],[34,-188],[12,-200],[-6,-186],[-24,-196],[-46,-200],[-66,-164],[-84,-182],[-102,-152],[-116,-138]],[5,6])
  // davanti: la moneta nel suo cubetto, i cristalli, la neve
  +g('rotate(-7 80 -18)',vol(cubo,G1,{luce:[4,4]}),moneta(80,-18.5,12.5),p(cubo,'#A9DCFF',.3),tr('M67 -24V-27Q67 -31 71 -31H75','#FFFFFF',4))
  +vol(tondo([[-152,4],[-150,-38],[-135,-56],[-120,-38],[-118,4]],10),G1,{luce:[7,3],lampo:[-141,-32,3,9]})+vol(tondo([[-126,4],[-123,-20],[-111,-32],[-100,-18],[-98,4]],9),G3,{luce:[5,3]})
  +vol(tondo([[118,4],[121,-26],[134,-40],[148,-24],[150,4]],10),G1,{luce:[7,3],lampo:[128,-20,2.6,7]})
  +dosso([[-165,5],[-156,-7],[-136,-12],[-114,-7],[-96,-8],[-82,5]])+dosso([[84,5],[98,-6],[118,-9],[142,-7],[156,-8],[165,5]])}};
Z.grotta.fondo='notte';

/* ---- 3. il crepaccio: la scala sta a y=0, il blu scende a zig zag. Laggiù un guanto perso saluta ---- */
Z.crepaccio=()=>{const L=T.legno,C=T.corallo,
  // i due orli della spaccatura: fuori (la neve) e dentro (il vuoto)
  FS=[[-100,-6],[-70,36],[-78,60],[-44,84],[-50,108],[-16,124],[-6,141]],DS=[[-82,-6],[-46,32],[-55,52],[-20,76],[-28,98],[-1,114],[0,130]],
  FD=[[100,-6],[84,34],[93,54],[63,84],[67,106],[36,124],[24,141]],DD=[[70,-6],[57,30],[65,49],[37,78],[41,98],[14,116],[7,131]],
  fuori=tondo([...FS,...[...FD].reverse()].reverse(),11),vuoto=tondo([...DS,...[...DD].reverse()].reverse(),9),
  faccia=(F,D,K)=>K.map((k,i)=>p(`M${F[i]}L${D[i]}L${D[i+1]}L${F[i+1]}Z`,k)).join(''),
  rivaS=blob([[-150,6],[-144,0],[-120,0],[-96,0],[-74,0],[-60,5],[-57,17],[-70,24],[-84,16],[-100,29],[-118,19],[-136,26],[-149,16]]),rivaD=blob([[57,7],[72,0],[96,0],[120,0],[144,0],[150,6],[149,17],[134,27],[118,18],[102,29],[86,17],[70,25],[56,17]]),
  P1=rr(-110,2,220,9,4.5);
  return{box:[-151,-28,302,171],d:p(fuori,G2[1])
  +dentro(fuori,faccia(FS,DS,['#74B4F1','#3E79C9','#62A2E8','#366EBE','#4F8DDA','#2F62AF']),faccia(FD,DD,['#E2F4FF','#9ACAF5','#CFEBFF','#88BCF0','#B0DAFB','#74AEEC']),tr('M82 2L70 30M80 62L56 82M54 106L34 118','#FFFFFF',3.6)+tr('M-76 4L-60 28M-62 62L-44 74','#A9D6FB',3.6))
  +p(vuoto,'#4790E0')+dentro(vuoto,[[26,'#3A7ACD'],[50,'#2F63B6'],[74,'#274D9C'],[98,'#213D82']].map(([y,k])=>p(curva([[-110,y],[-64,y-6],[-20,y+5],[22,y-6],[62,y+4],[110,y-4]],150),k)).join(''),tr('M-14 44l9 -5M16 66l7 -4M-6 92l6 -3','#6FA9EA',3.4))
  +vol(goccia(-78,12,34,17)+goccia(-63,10,44,18)+goccia(66,10,40,18)+goccia(82,12,26,15),G1,{luce:[3,2],lampo:[[-67,26,1.7,6],[62,24,1.7,6]]})
  // il guanto
  +neve([[38,78],[44,68],[56,60],[72,53],[88,50],[91,57],[82,68],[70,76],[60,86],[52,79],[44,84]],[2,3.5])
  +g('translate(60 64) rotate(-10)',vol(rr(-9,-29,19,25,9.5)+dito(-6,-12,16,9,-50),'corallo',{luce:[3,3],lampo:[-3,-23,3,1.8,-30]}),vol(rr(-11,-9,23,9,4.5),'bianco',{luce:[2,2]}))
  +vol(rivaS,'bianco',{luce:[3,6]})+vol(rivaD,'bianco',{luce:[3,6]})
  // i picchetti e la scala, due pezzi legati nel mezzo
  +su(P1,rivaS+rivaD,'bianco',3,7,.55)
  +[-126,124].map(x=>vol(rr(x-4.5,-26,9,32,4.5),'oro',{luce:[3,0]})+vol(rr(x-8,-27,16,8,4),'oro',{luce:[2.5,2]})).join('')
  +vol(rr(-104,-12,208,8,4),[L[1],L[3],L[0],L[3]],{luce:[0,2.4]})
  +[-92,-68,-44,-20,18,42,66,90].map(x=>tr(`M${x+4} -7L${x} 6`,L[1],8)+tr(`M${x+3} -8L${x-1} 4`,L[2],4)).join('')
  +vol(P1,'legno',{luce:[0,3.5],lampo:[-84,4.6,14,1.4]})
  +tr('M-7 -13L-11 13M1 -13L-3 13M9 -13L5 13',C[1],6)+tr('M-8 -13L-12 11M0 -13L-4 11M8 -13L4 11',C[0],3.6)
  +tr('M-125 -12Q-114 -9 -104 5M123 -12Q114 -9 104 5',C[1],5)+tr('M-126 -13Q-115 -10 -105 3M122 -13Q113 -10 103 3',C[0],3)}};
Z.crepaccio.fondo='neve';

/* ---- 4. i seracchi: torri storte, tre azzurri. In una c'è rimasto un pesce ---- */
// una torre: A B = base, D C = in alto (faccia davanti); E F = la faccia di lato; H = lo spigolo dietro
const torre=(A,B,C,D,E,F,H,fr,la,te,poi='')=>p(tondo([A,D,H,F,E],11),la[1])+vol(tondo([A,D,C,B],9),fr,{luce:[7,3],poi})+vol(tondo([B,C,F,E],9),la,{luce:[5,2]})+p(tondo([D,H,F,C],8),te)+tr(`M${D}L${C}L${F}M${C}L${B}`,te,5);
Z.seracchi=()=>({box:[-134,-230,272,238],d:terra(0,3,130,6)
  +torre([-66,0],[-28,0],[-42,-168],[-74,-160],[-8,0],[-18,-156],[-54,-178],['#5C9CE6','#4380D0','#8CC2F8'],['#3B6FC0','#2F5AA6'],'#9CD0FA',tr('M-62 -96L-46 -112M-60 -70l10 -10','#8CC2F8',5))
  +torre([-114,0],[-64,0],[-84,-124],[-128,-116],[-34,0],[-58,-112],[-102,-134],['#8CC6F8','#5FA2E6','#CDE9FF'],['#4F8FDD','#3A70C2'],'#D3EDFF',p(tondo([[-124,-62],[-78,-104],[-76,-86],[-120,-40]],6),'#ABD8FC')+tr('M-104 -24l9 -9M-90 -26l5 -5','#5FA2E6',4))
  +torre([-44,0],[22,0],[52,-190],[-12,-202],[66,0],[92,-172],[34,-214],['#B4DFFE','#86C1F5','#E0F3FF'],['#6FB0F0','#4B89D8'],'#EAF8FF',p(tondo([[-36,-140],[60,-190],[56,-166],[-32,-114]],6),'#D3EDFF')+p(el(4,-88,33,24),'#93CBF8'))
  // il pesce nel ghiaccio
  +g('rotate(8 4 -88)',vol(tondo([[18,-88],[37,-101],[34,-88],[36,-75]],5),'arancio',{luce:[2.5,2.5]}),vol(el(2,-88,21,14),'arancio',{luce:[3,0],poi:p('M4 -106C11 -96 11 -80 4 -70H12C19 -80 19 -96 12 -106Z','#FFF1D6')}),vol(ciocca(6,-88,13,12,-70),'arancio',{luce:[2,2]}),occhio(-7,-91,.44),tr('M-17 -83q4 3 7 0',T.arancio[3],2.6))
  +tr('M-20 -70L-6 -58M20 -110L32 -100','#FFFFFF',4)+tr('M72 -60L58 -44L64 -26M66 -150l-6 12','#3F7FC8',4)
  +torre([58,0],[96,0],[112,-96],[76,-106],[122,0],[132,-84],[98,-116],['#9ED2FB','#6FB0EE','#DDF3FF'],['#5797E2','#4079CA'],'#DDF3FF',p(tondo([[60,-34],[106,-74],[108,-58],[62,-14]],6),'#C0E3FE'))
  +torre([-34,0],[4,0],[-2,-54],[-40,-50],[28,0],[24,-46],[-14,-62],G1,['#86C1F5','#5FA2E6'],'#FFFFFF')
  +neve([[-45,-46],[-38,-60],[-16,-69],[10,-64],[29,-49],[29,-38],[19,-41],[10,-31],[0,-45],[-12,-38],[-24,-44],[-35,-33]],[3,4])
  +neve([[-18,-198],[-10,-212],[12,-222],[38,-224],[68,-206],[96,-178],[94,-164],[82,-168],[70,-156],[58,-176],[42,-182],[28,-164],[14,-186],[-2,-190],[-14,-180]],[4,5])
  +neve([[-134,-114],[-126,-128],[-104,-140],[-80,-134],[-56,-118],[-56,-106],[-68,-108],[-80,-98],[-90,-114],[-104,-116],[-116,-100],[-128,-104]])
  +dosso([[-133,5],[-124,-7],[-104,-12],[-78,-6],[-50,-10],[-22,-5],[10,-9],[44,-6],[76,-11],[104,-7],[124,-8],[137,5]])});
Z.seracchi.fondo='notte';

/* ---- 5. la tenda del campo sulla neve. Un calzino ad asciugare ---- */
Z.tendaNeve=accesa=>{const C=T.corallo,
  V=accesa?['#A98AF8','#7A57D8','#D3C0FF','#4B2E9A']:['#7C61D2','#573EA8','#9F87E6','#35227A'],W=accesa?['#CDAEFF','#A07BEE','#F0E3FF','#5E3DB4']:['#8F75E0','#6A4FC0','#B3A0EE','#3F2A8A'],O=accesa?T.oro:['#DDA93A','#A97522','#F0CC7A','#7A5214'],
  cupola='M-78 0C-80 -66 -46 -108 -6 -108C34 -108 68 -66 66 0Z',davanti='M-50 0C-46.8 -49 -31.8 -81.5 -6 -97.4C19.8 -81.5 34.8 -49 38 0Z',pali='M-50 -2C-46 -60 -24 -96 14 -105M38 -2C34 -60 12 -96 -26 -105',uscio=arco(-28,-64,44,64),
  muro=[[-101,-16,26],[-74,-16,28],[-95,-31,27],[-67,-31,19],[-100,-45,23],[46,-16,26],[73,-16,26],[56,-31,24],[81,-31,18]];
  return{box:[-103,-144,204,152],d:terra(0,3,98,6)
  +dosso([[-102,5],[-94,-4],[-60,-7],[0,-4],[50,-7],[92,-4],[100,5]])
  +(accesa?bandierina(-6,-100,40,'corallo','legno'):tr('M-5.2 -100V-138',T.legno[1],4)+tr('M-6 -100V-138',T.legno[0],2.4)+vol(el(-6,-139,3.6),'oro',{luce:[1,1]}))
  +vol(cupola,V,{luce:[8,6],lampo:[-46,-74,6,14,38]})+vol(davanti,W,{luce:[5,4]})
  +tr(pali,O[1],6)+g('translate(-1 -1)',tr(pali,O[0],3.4))
  +(accesa?vol(uscio,'luce',{luce:[5,6]})+dentro(uscio,ell([-6,-40,18,19],'#FFF6D0'),vol('M-30 2C-30 -12 -20 -17 -8 -17H8C16 -17 18 -10 18 2Z','menta',{luce:[3,3]}),vol(el(-17,-17,9,6),'bianco',{luce:[2,2]}))+tr('M-6 -64V-56M-13 -48C-13 -59 1 -59 1 -48',O[3],2.6)+sasso(-13.5,-49,15,19,['#FFFFFF','#FFD65C'],5,4)+tr('M-6 -36C-10 -40 -6 -42 -6 -45C-2 -41 -2 -37 -6 -36Z',T.sabbia[1],2.4)+sasso(-15.5,-52,19,7,C,3.5,2)+sasso(-15.5,-34,19,6.4,C,3,2)
      +tr('M-28 -2V-42A22 22 0 0 1 16 -42V-2',O[0],4)+vol(rr(12,-54,12,52,6),W,{luce:[3,2]})+tr('M12 -40H24M12 -20H24',O[0],4)
    :p(uscio,V[1])+tr('M-28 -2V-42A22 22 0 0 1 16 -42V-2M-6 -62V-2',O[0],3.6)+vol(el(-6,-22,4),'oro',{luce:[1,1]})+neve([[-46,-90],[-32,-104],[-6,-113],[18,-107],[36,-92],[28,-84],[16,-92],[5,-80],[-8,-93],[-20,-82],[-34,-88]]))
  // il calzino
  +vol(rr(-92.5,-92,6,60,3),'legno',{luce:[2,0]})+tr('M-30 -103Q-58 -84 -89 -88','#EEE7FF',2.6)
  +g('translate(-62 -91) rotate(4)',vol('M-6 0H7V13C7 17 12 17 15 20C18 24 15 29 10 29H2C-4 29 -6 24 -6 19Z','menta',{luce:[2.5,2.5],poi:p('M-10 5H12V9.5H-10Z','#FFFFFF')+p('M-10 14H12V18.5H-10Z','#FFFFFF')}))
  // il muretto di neve
  +muro.map(([x,y,w])=>sasso(x,y,w,15.4,T.bianco,5,3.4)).join('')
  +(accesa?p('M-28 -2H16L34 7H-48Z','#FFE9A8')+g('translate(60 4)',fumo(1,-55,.52),vol(rr(-13,-9,26,10,4),'azzurro',{luce:[3,2.5]}),vol(rr(-5,-14,10,7,2),'acciaio',{luce:[2,1]}),p(ciocca(-8,-13,9,8,180)+ciocca(0,-13,11,8,180)+ciocca(8,-13,9,8,180),T.oro[0]),
      vol('M-17 -38H17L15 -24Q14 -18 8 -18H-8Q-14 -18 -15 -24Z','corallo',{luce:[4,3]}),tr('M17 -32H28',T.legno[1],5.5),g('rotate(-7 -18 -38)',vol(rr(-19,-43,38,7,3.5),'corallo',{luce:[2.5,2]}),vol(el(0,-45,4),'oro',{luce:[1,1]}))):'')}};
Z.tendaNeve.fondo='notte';Z.tendaNeve.prova=[[false],[true]];

/* ---- 6. il gufo delle nevi sul bastoncino da sci: dorme con un occhio solo ---- */
Z.gufo=()=>{const corpo='M0 -110C25 -110 33 -94 31 -77C29 -62 17 -55 0 -55C-17 -55 -29 -62 -31 -77C-33 -94 -25 -110 0 -110Z',ala='M-29 -86C-40 -79 -43 -64 -33 -52C-22 -53 -15 -68 -19 -84C-21 -90 -26 -89 -29 -86Z',viso=el(-12,-91,15.5,15)+el(12,-91,15.5,15),A=['#EFEAFB','#C9BFE8','#FFFFFF','#9C8EC8'],C=T.corallo;
  return{box:[-43,-114,86,121],d:terra(1,3,31,3)
  +vol('M-10 -64H10L7 -46Q0 -41 -7 -46Z',A,{luce:[3,2]})
  +vol(rr(-3.2,-46,6.4,46,3.2),'acciaio',{luce:[2.4,0]})+tr('M-1.4 -27H1.4M-1.4 -20H1.4',C[0],4.6)
  +tr('M4 -52C15 -51 20 -38 15 -28C12 -22 7 -26 8 -33C9 -40 6 -44 3 -45',T.lilla[3],3.6)+tr('M4 -53C14 -52 19 -39 14 -29','#D6C6FF',2.4)
  +vol(rr(-6,-57,12,19,5),'corallo',{luce:[3,1]})+tr('M-2.5 -43.5h5M-2.5 -48h5',C[1],2.4)
  +dosso([[-33,5],[-24,-3],[-10,-6],[4,-6],[18,-5],[27,-2],[33,5]])
  +vol(el(0,-7,13,4.2),'corallo',{luce:[1.5,1.6]})+p(el(0,-8,7.5,1.9),C[1])+vol(rr(-3.2,-15,6.4,9,3),'acciaio',{luce:[2.4,0]})
  +g('translate(0 2.5)',vol(corpo+ciocca(-5,-107,9,9,162)+ciocca(4,-107,10,9,198),'bianco',{luce:[5,4]})+vol(ala,A,{luce:[3,3]})+g('scale(-1 1)',vol(ala,A,{luce:[-3,3]}))
  +vol(viso,A,{luce:[2.5,2.5]})+occhio(-12,-91,.95)+tr('M4 -92Q12 -83.5 20 -92',T.notte[0],4)
  +tr('M-24 -105Q-13 -112 -4 -104M4 -102Q13 -107 23 -102',A[3],4)+vol(tondo([[-5.5,-88],[5.5,-88],[0,-76]],3.5),'oro',{luce:[1.5,1.5]})
  +tr('M-13 -71q3.5 5 7 0M5 -71q3.5 5 7 0M-4 -64q3.5 5 7 0',A[3],3))
  +vol(rr(-11,-60,22,8,4),'corallo',{luce:[2.5,2]})+[-9.4,-5,5,9.4].map(x=>ell([x,-57,2.9,5],T.oro[1])+ell([x-.6,-57.7,2.2,4.2],T.oro[0])).join('')}};
Z.gufo.fondo='notte';

/* ---- 7. LA vetta. Lo scalatore sta in (-60,-150), la campana pende da (152,-304), la bandiera si pianta in (-150,-150) ---- */
// una fila di bandierine da a a c, con la pancia verso b
const festone=(a,b,c,n,h=24)=>{const K=['corallo','oro','menta','azzurro','rosa'],q=(t,i)=>(1-t)*(1-t)*a[i]+2*(1-t)*t*b[i]+t*t*c[i],v=(t,i)=>(1-t)*(b[i]-a[i])+t*(c[i]-b[i]);
  return tr(`M${a}Q${b} ${c}`,'#EEE7FF',3)+R(n,i=>{const t=(i+.5)/n;return g(`translate(${f(q(t,0))} ${f(q(t,1))}) rotate(${f(Math.atan(v(t,1)/v(t,0))*180/Math.PI)})`,p(tondo([[-h*.43,-1],[h*.43,-1],[0,h]],3.5),T[K[i%5]][1])+p(tondo([[-h*.43,-1],[h*.24,-1],[-h*.06,h*.78]],3),T[K[i%5]][0]))})};
const pettirosso=(x,y)=>g(`translate(${x} ${y})`,p(tondo([[6,-12],[25,-21],[24,-11],[10,-4]],3),T.legno[3]),tr('M-3 -2v4M4 -2v4',T.oro[1],2.6),vol(el(0,-14,15,13.5),'legno',{luce:[3,3],poi:ell([-8,-10,11,11],T.corallo[0])}),p(ciocca(5,-19,17,13,-46),T.legno[1]),p(tondo([[-13,-19],[-22,-15.5],[-13,-12.5]],2),T.oro[0]),occhio(-6,-18,.42));
Z.vetta=()=>{const L=T.legno,O=T.oro,N=T.notte,
  A=tondo([[-214,4],[-198,-66],[-194,-146],[36,-146],[54,-122],[34,-72],[62,4]],15),B=tondo([[24,4],[36,-136],[280,-136],[289,-108],[264,-84],[236,-64],[210,-50],[194,-20],[190,4]],13),
  masso=(P,t,poi='',r=15)=>vol(tondo(P,r),t,{luce:[7,6],poi}),piano=(P,k)=>p(tondo(P,8),k),
  manto=blob([[-201,-134],[-190,-146],[-172,-150],[-110,-150],[-25,-150],[42,-150],[56,-145],[78,-140.5],[140,-140],[205,-140],[258,-139],[279,-131],[275,-116],[260,-112],[246,-94],[230,-113],[208,-121],[188,-111],[172,-120],[138,-124],[120,-108],[104,-90],[88,-110],[70,-123],[42,-127],[24,-115],[8,-125],[-24,-129],[-44,-114],[-58,-95],[-74,-115],[-92,-128],[-124,-130],[-142,-117],[-153,-108],[-166,-123],[-186,-112]]),
  cengia=blob([[-152,-74],[-136,-87],[-104,-88],[-62,-78],[-14,-57],[-20,-50],[-40,-58],[-56,-48],[-76,-66],[-100,-60],[-116,-72],[-133,-60]]),
  corsi=[[0,46],[1,41],[-1,43],[1,39],[0,41],[0,37]],
  pilastro=x=>{const q=(i,d)=>rr(x+corsi[i][0]-corsi[i][1]/2+d/9,-168-27*i+d/9,corsi[i][1]-d,27.6-d*.45,7),I=[0,1,2,3,4,5];return p(rr(x-21,-303,42,162,8)+q(0,0),PIETRA[1])+p(I.map(i=>q(i,7)).join(''),PIETRA[0])+tr(`M${x+7} -188v13M${x+4} -269v13`,PIETRA[1],3.4)+p(rr(x-17,-191,13,6,3)+rr(x-15,-272,12,5,2.5),PIETRA[2])+vol(rr(x-27,-305,54,13,6),PIETRA,{luce:[4,3]})},
  lume=(x,y)=>p(el(x,y+1,17,20),'#F6E3C2')+sasso(x-9,y-9,18,22,T.luce,6)+ell([x-3,y-1,2.2,5],T.luce[2])+p(tondo([[x-14,y-7],[x,y-19],[x+14,y-7]],4)+rr(x-11,y+11,22,6,3),N[0]),
  trave='M26 -296C76 -336 216 -336 266 -296';
  return{box:[-268,-360,560,367],d:terra(-32,4,236,5)
  +festone([20,-302],[-100,-190],[-238,-212],8,27)
  +vol(rr(-243,-216,9,110,4.5),'legno',{luce:[3,0]})+vol(el(-238.5,-217,7),'oro',{luce:[2,2]})
  // la roccia: tre masse, ognuna con la faccia in luce e quella in ombra; a destra strapiomba sul vuoto
  +p(goccia(258,-90,36,14)+goccia(241,-72,30,13),G1[1])+p(goccia(256.6,-90,32,10)+goccia(239.6,-72,26,9),G1[0])
  +vol(B,R3,{luce:[7,6],poi:piano([[40,-140],[128,-140],[106,-78],[116,-40],[84,10],[30,10]],'#978EC5')+piano([[208,-140],[300,-140],[299,-104],[264,-76],[236,-58],[212,-44],[196,-14],[194,10],[142,10],[160,-54]],'#6E649C')+tr('M152 -118L142 -92L150 -70L139 -44M142 -92L129 -82',R3[1],4)+tr('M262 -106L236 -88L222 -72',R3[0],4)})
  +vol(A,R1,{luce:[7,6],poi:piano([[-200,-150],[-112,-150],[-134,-70],[-122,-40],[-158,10],[-220,10],[-190,-66]],'#B2AADB')+piano([[-34,-150],[40,-150],[60,-122],[28,-72],[56,10],[-50,10],[-16,-62]],'#8077B1')+tr('M-84 -118L-94 -100M5 -106L-3 -80L-18 -58L-13 -30M-3 -80L9 -69',R1[1],4)})
  +masso([[-264,4],[-254,-32],[-265,-56],[-240,-70],[-248,-106],[-206,-114],[-180,-92],[-174,-36],[-156,4]],R2,piano([[-270,10],[-248,-30],[-260,-56],[-234,-72],[-242,-110],[-212,-116],[-222,-62],[-206,-34],[-214,10]],'#C3BBE8')+tr('M-198 -80l-6 22M-190 -46l-5 14',R2[1],4))
  +g('translate(3 9)',p(manto+cengia,R1[3],.5))
  +p(goccia(-103,-132,32,14)+goccia(-88,-132,22,12)+goccia(126,-126,34,15),G1[1])+p(goccia(-104.4,-132,28,10)+goccia(-89.2,-132,19,8.6)+goccia(124.6,-126,30,11),G1[0])
  +neve([[-258,-96],[-248,-111],[-222,-120],[-198,-119],[-178,-104],[-180,-92],[-194,-98],[-206,-84],[-222,-100],[-240,-90]])+vol(cengia,'bianco',{luce:[3,5]})
  +vol(manto,'bianco',{luce:[4,7]})
  // i massi caduti
  +masso([[-128,4],[-120,-32],[-92,-46],[-60,-36],[-46,4]],R2)
  +neve([[-124,-24],[-114,-42],[-92,-52],[-68,-44],[-54,-24],[-66,-26],[-78,-34],[-92,-24],[-106,-32]])
  // l'arco: 6 unità più in là, così il ripiano resta largo
  +g('translate(6 0)',pilastro(54)+pilastro(238)+lume(54,-226)+lume(238,-226)
  +tr('M74 -254L106 -304M218 -254L186 -304',L[1],12)+tr('M73 -255.5L104 -304M216.5 -255.5L184.5 -304',L[0],7)
  +tr(trave,L[1],31)+g('translate(-2 -3)',tr(trave,L[0],24.5))+tr('M74 -319C100 -330 122 -333 134 -333M170 -326C190 -325 206 -321 220 -315',L[1],3.4)
  +tr('M59 -329L68.5 -300M233 -329L223.5 -300',O[1],10)+tr('M57.5 -329L67 -301M231.5 -329L222 -301',O[0],6)
  +vol(rr(135,-344,22,38,7),'oro',{luce:[4,3]})+ell([146,-318,4.5],O[3])
  +neve([[8,-306],[22,-322],[58,-340],[100,-352],[146,-356],[192,-352],[234,-340],[270,-322],[282,-306],[270,-301],[256,-315],[238,-316],[222,-328],[204,-332],[186,-323],[166,-338],[124,-332],[94,-337],[64,-319],[44,-322],[28,-307],[17,-299]],[3,5])
  +p(blob([[27,-143],[36,-150],[54,-156],[74,-149],[88,-139],[56,-137]])+blob([[206,-138],[218,-147],[238,-154],[255,-147],[264,-138],[238,-137]]),'#FFFFFF')+tr('M60 -155Q72 -152 79 -144M243 -152Q253 -150 258 -142',T.bianco[1],3.2)
  +pettirosso(30,-327))
  +dosso([[-267,5],[-250,-7],[-222,-12],[-188,-6],[-150,-10],[-104,-5],[-54,-9],[0,-4],[56,-10],[108,-5],[150,-12],[184,-8],[204,5]])}};
Z.vetta.fondo='notte';

/* ---- 8. la campana: il perno è in (0,0) ---- */
Z.campana=()=>{const O=T.oro,B=['#D08C1C','#96590C','#F3BE4C','#6E3D0C'],
  corpo='M0 20C20 20 31 28 33 46C35 68 40 84 50 95C56 101 59 105 59 110A59 9 0 0 0 -59 110C-59 105 -56 101 -50 95C-40 84 -35 68 -33 46C-31 28 -20 20 0 20Z',
  labbro='M-51 96Q0 79 51 96C57 102 59 105 59 110A59 9 0 0 0 -59 110C-59 105 -57 102 -51 96Z';
  return{box:[-62,-18,124,161],d:p(el(0,110,59,9.5),B[1])+p(el(0,110.4,49,6.6),'#5C330C')
  +vol(rr(-14,8,28,18,8),B,{luce:[4,2]})
  +vol(corpo,'oro',{luce:[9,3],lampo:[[-21,53,4.6,15,8],[-25,77,3.4,5,14]]})
  +tr('M-31 37Q0 27 31 37',O[1],3.6)+su(labbro,corpo,'oro',0,-3.5,.45)+vol(labbro,'oro',{luce:[8,3],lampo:[-33,97,8,2.6,-14]})
  +vol(el(0,62,23.5),['#F0AC28','#C97F16'],{luce:[-2.6,-2.8]})+g('translate(-.5 62)',laC(13,9.2,'#FFF0A6','#A8650F',2))
  +vol('M-50 0C-50 -9 -42 -12 -32 -12H32C42 -12 50 -9 50 0V5C50 13 43 16 34 16H-34C-43 16 -50 13 -50 5Z','legno',{luce:[4,5],lampo:[-24,-7,8,2.4]})+tr('M-26 6H-14M16 7H27',T.legno[1],3.2)
  +[-44,34].map(x=>vol(rr(x,-14,10,32,4.5),'oro',{luce:[3,3]})).join('')
  +vol(rr(-10,-16,20,34,7),'oro',{luce:[4,3]})+vol(el(0,0,6.6),'acciaio',{luce:[2,2]})
  +tr('M0 106V114',B[1],7)+vol(el(0,117,11,10.5),B,{luce:[3.5,3.5],lampo:[-4,113,3.4,2.2,-30]})
  +vol('M-3 126H3L7.5 141Q0 145 -7.5 141Z','corallo',{luce:[2.5,1]})+vol(rr(-5,125,10,6,3),'oro',{luce:[1.5,1.5]})}};
Z.campana.fondo='notte';

/* ---- 9. la bandiera della vetta: il piede è in (0,0), sventola a sinistra. È stata rammendata ---- */
Z.bandieraVetta=()=>{const C=T.corallo,O=T.oro,telo='M-2 -178C-24 -192 -46 -186 -66 -174C-88 -161 -110 -162 -136 -176C-130 -152 -128 -122 -134 -94C-108 -78 -88 -79 -66 -92C-46 -104 -24 -108 -2 -96Z';
  return{box:[-140,-200,170,207],d:terra(2,4,30,4)
  +vol(rr(-4.5,-186,9,190,4.5),'legno',{luce:[3.5,0]})
  +vol(telo,'corallo',{luce:[4,7],poi:p('M-20 -200C-36 -160 -34 -124 -22 -90L-44 -90C-58 -126 -58 -160 -42 -200Z','#EC6A55')+p('M-74 -180C-88 -150 -88 -116 -76 -76L-94 -70C-108 -110 -108 -146 -92 -180Z','#FF9985')+p('M-114 -180C-124 -146 -124 -112 -114 -70L-150 -70V-190Z','#EC6A55')})
  +g('translate(-70 -133) skewY(-12)',laC(19,12.5,O[0],'#B0561F',2.4)+tr('M-13.5 -14A19.5 19.5 0 0 1 -3 -19.4',O[2],4))
  +g('translate(-112 -106) rotate(9)',vol(tondo([[-13,-12],[12,-14],[14,12],[-12,13]],3.5),'menta',{luce:[3,3]}),tr('M-15 -5l6 .6M-14.6 5l6 -.6M-5 15l.6 -6M6 14.6l-.6 -6M10 -5l6 -.6M10.6 5l6 .6M-5 -15.4l.6 6M5 -16l.4 6','#FFF1D6',2.6))
  +vol(rr(-8,-176,14,8,4),'oro',{luce:[2,2]})+vol(rr(-8,-106,14,8,4),'oro',{luce:[2,2]})
  +tr('M2 -184C14 -178 6 -164 11 -154',O[1],3.6)+vol('M8 -156H14L17 -143Q11 -139 5 -143Z','oro',{luce:[2,1]})+vol(el(0,-189,9.5),'oro',{luce:[2.5,2.5],lampo:[-3,-192.5,3,2,-30]})
  +dosso([[-28,5],[-19,-6],[-6,-11],[8,-11],[20,-5],[28,5]])}};
Z.bandieraVetta.fondo='notte';

/* ---- 10. i ghiaccioli: si ripetono di fila ogni 220 unità ---- */
Z.ghiaccioli=()=>{const I=[[-93.5,28,48],[-63.5,22,37],[-32,31,61],[0,23,42],[30.5,28,54],[60.5,22,36],[92,31,58]],k=2.5,
  una=([x,w,l])=>{const h=l-15;return`C${f(x+w*.48)} ${f(15+h*.42)} ${f(x+w*.34)} ${f(15+h*.72)} ${f(x+w*.21)} ${f(l-w*.17)}Q${x} ${f(l+w*.13)} ${f(x-w*.21)} ${f(l-w*.17)}C${f(x-w*.34)} ${f(15+h*.72)} ${f(x-w*.48)} ${f(15+h*.42)} ${f(x-w/2)} 15`},
  d=`M-110 0H110V12.5A${k} ${k} 0 0 0 107.5 15`+[...I].reverse().map((q,i,t)=>una(q)+(i<t.length-1?`A${k} ${k} 0 0 0 ${f(q[0]-q[1]/2-5)} 15`:`A${k} ${k} 0 0 0 -110 12.5`)).join('')+'Z',
  orlo='M-110 0H110V6'+'q-11 8 -22 0t-22 0'.repeat(5)+'Z';
  return{box:[-110,0,220,78],d:p(d,G1[1])+dentro(d,[-4,216].map(x=>g(`translate(${x} -4)`,p(d,G1[0]))).join(''),p(I.map(([x,w,l])=>el(x-w*.19,l*.5+4,w*.09,l*.15)).join(''),'#FFFFFF'))
  +p(orlo,T.bianco[1])+dentro(orlo,g('translate(0 -3)',p(orlo,'#FFFFFF')))
  +vol('M-32 63C-28 68 -27 70 -27 72A5 5 0 0 1 -37 72C-37 70 -36 68 -32 63Z',G1,{luce:[1.5,1.5]})}};
Z.ghiaccioli.fondo='notte';
