// Il lavoro in proprio e i conti di ogni giorno: fattura, F24, agenda, offerte, saldi, il conto sul telefono.
import {T,R,f,rr,el,tondo,ell,p,tr,g,dentro,vol,su,terra,moneta,occhio,svg} from '../../sito/mano.js';
import {scritta} from './lettere.mjs';
const A={};
/* ---- pezzi di questo gruppo ---- */
// le lettere vanno solo a decine (40, 50, 70): portando i disegni nell'app la loro scala si ferma a due decimali, e un 46 diventerebbe un 40
// il sole visto da dentro un gruppo ruotato di «a» gradi
const sole=(a,x=5,y=4.5)=>{const q=a*Math.PI/180;return[f(x*Math.cos(q)+y*Math.sin(q)),f(y*Math.cos(q)-x*Math.sin(q))]};
const righe=(P,k=T.lilla[1],h=10)=>p(P.map(([x,y,w])=>rr(x,y,w,h,h/2)).join(''),k);
// un pezzo piccolo: la forma in ombra e la stessa in luce, senza ritaglio
const sopra=(d,t,x=2,y=2)=>{const[L,O]=Array.isArray(t)?t:T[t];return p(d,O)+`<path d="${d}" transform="translate(${-x} ${-y})" fill="${L}"/>`};
// un cerchio fatto a pennarello: la mano fa il giro e lo ripassa un poco
const cerchiato=(x,y,a,b,k=T.corallo[1],w=6)=>tr(`M${f(x+a*.55)} ${f(y-b*1.02)}C${f(x-a*.5)} ${f(y-b*1.4)} ${f(x-a*1.25)} ${f(y-b*.6)} ${f(x-a*1.05)} ${f(y+b*.2)}C${f(x-a*.85)} ${f(y+b*1.2)} ${f(x+a*.6)} ${f(y+b*1.3)} ${f(x+a*1.02)} ${f(y+b*.4)}C${f(x+a*1.35)} ${f(y-b*.5)} ${f(x+a*.5)} ${f(y-b*1.15)} ${f(x-a*.3)} ${f(y-b*1.0)}`,k,w);
// il bollino delle offerte, con il bordo a onde: n archi intorno al centro
const bollo=(r,n=12)=>{const q=r*.9,P=i=>{const a=(i+.5)*2*Math.PI/n;return`${f(q*Math.cos(a))} ${f(q*Math.sin(a))}`},l=f(q*Math.sin(Math.PI/n)*1.12);return`M${P(0)}${R(n,i=>`A${l} ${l} 0 0 1 ${P(i+1)}`)}Z`};

// la fattura: una lettera piegata in tre che si riapre. In testa il marchio di chi ha lavorato, poi i due lavori, il totale in grande e il giorno entro cui pagare
A.fattura=()=>{const P1=tondo([[42,14],[186,14],[198,80],[30,80]],[15,15,3,3]),P2=tondo([[30,80],[198,80],[186,139],[42,139]],3),P3=tondo([[42,139],[186,139],[198,214],[30,214]],[3,3,15,15]),C=rr(148,0,80,82,15),Q=rr(50,152,136,46,13);
 return svg('0 -14 238 242',terra(118,216,108,9)+g('rotate(3 116 214)',g('translate(3.5 5)',p(P2+P3,T.bianco[3]))+
  vol(P1,'viola',{luce:[6,0],lampo:[72,23,17,3.2]})+p(P2,'#E3DCF6')+dentro(P2,p('M0 70H192V84L180 145H0Z','#F1ECFC'))+vol(P3,'bianco',{luce:[6,5]})+
  vol(el(66,47,19),'bianco',{luce:[2.500,2.500]})+R(5,i=>g(`translate(65 46) rotate(${i*72})`,p(el(0,-7.500,5.500,7),T.corallo[0])))+p(el(65,46,4.600),T.oro[0])+p(rr(94,40,45,13,6.5),'#fff')+
  righe([[54,94,72],[54,115,54]],T.lilla[1],13)+righe([[143,94,33],[148,115,28]],T.viola[0],13)+
  vol(Q,'menta',{luce:[5,6],lampo:[116,158,14,2.600]})+p(rr(96,167,74,16,8),T.menta[3])+dentro(Q,ell([53,187,39],T.menta[3],.5))+dentro(P3,ell([53,187,39],T.bianco[3],.5))+
  su(C,P1,T.viola[3],-4,6,.45)+su(C,P2,T.bianco[3],-4,6,.6)+vol(C,'bianco',{luce:[4,4],poi:p('M130 -10H240V29H130Z',T.corallo[1])+p('M130 -10H224V24H130Z',T.corallo[0])})+
  [168,207].map(x=>tr(`M${x+1.500} 10V-5`,T.acciaio[1],9)+tr(`M${x} 9V-6`,T.acciaio[0],5.500)).join('')+
  R(2,r=>R(3,c=>r&&c===1?'':p(rr(157+c*22,36+r*21,16,14,5),T.lilla[0])))+p(rr(179,57,16,14,5),T.corallo[2])+cerchiato(187,64,14,12.500,T.corallo[1],5.500))+
  moneta(46,183,36,-8))};
// tre vasetti uguali, legati dalla fascetta dell'offerta: l'ultimo ha la pellicola gonfia, e la mosca c'è già atterrata sopra
A.vasetti=()=>{const C='M-37 -112H37L28 -12Q26 1 13 2Q0 3 -13 2Q-26 1 -28 -12Z',ON='M-60 -60Q-40 -76 -20 -64T20 -64T60 -66V10H-60Z',LU='M-60 -130H20L11 10H-60Z',FA='M16 -58Q22 -49 46 -48H214Q238 -49 244 -58Q251 -62 251 -53L247 -26Q241 -16 216 -15H44Q19 -16 13 -26L9 -53Q9 -62 16 -58Z';
 const uno=(x,gonfio)=>g(`translate(${x} 0)`,vol(C,'bianco',{luce:[9,0],poi:p(ON,T.rosa[1])+dentro(LU,p(ON,T.rosa[0]))+p('M-50 -112H50V-104Q0 -93 -50 -104Z',T.bianco[3],.7)}),
  // la fragola
  g('translate(-2 -76) scale(1.06)',sopra('M0 22C-12 16 -21 2 -18 -9C-15 -18 -5 -17 0 -13C5 -17 15 -18 18 -9C21 2 12 16 0 22Z','corallo',3,1.5),tr('M-9 -2v1M0 -5v1M9 -2v1M-5 7v1M5 7v1','#FFE27A',4),p('M0 -9Q-8 -7 -14 -9Q-17 -11 -10 -16Q-16 -23 -12 -23L-4 -21Q-1 -29 0 -29Q1 -29 4 -21L12 -23Q16 -23 10 -16Q17 -11 14 -9Q8 -7 0 -9Z',T.verde[1])),
  vol(rr(-41,-120,82,12,6),'bianco',{luce:[6,4]}),
  gonfio?vol('M-44 -118C-44 -164 44 -164 44 -118Q44 -112 38 -111A44 10 0 0 1 -38 -111Q-44 -112 -44 -118Z','azzurro',{luce:[6,6],lampo:[-18,-143,10,4.400,-28]})
   :vol('M-44 -124V-119A44 10 0 0 0 44 -119V-124Z','azzurro',{luce:[7,2]})+p(el(0,-124,44,11),'#A3D0FF')+ell([-15,-128,13,2.600,-4],'#E2F1FF'),
  sopra('M16 -110L31 -113L38 -101Q41 -92 33 -90Q24 -88 21 -95Z','azzurro',2,1.5));
 return svg('-2 -198 264 212',terra(130,3,122,9)+uno(214,1)+uno(46)+uno(130)+vol(FA,'oro',{luce:[4,6]})+dentro(FA,ell([136,-27,34],T.oro[3],.45))+g('translate(130 -33) rotate(-8)',vol(bollo(32),'corallo',{luce:sole(-8,4,4)}),scritta(-1,17.500,'3',50,'#fff'))+
  tr('M10 -162C28 -146 66 -132 90 -151C118 -173 116 -195 97 -195C78 -195 78 -172 104 -151C126 -134 150 -146 168 -166',T.notte[0],5).replace('/>',' stroke-dasharray=".1 12.500" stroke-dashoffset="-2"/>')+
  g('translate(211 -161)',g('rotate(-46)',sopra(el(1,-20,8,13),['#fff','#C9DDF3'],1.5,1.5)),g('rotate(-8)',sopra(el(-1,-19,8,13),['#fff','#C9DDF3'],1.5,1.5)),sopra(el(9,3,16,11),'notte',2,3),sopra(el(-8,-1,12),'notte'),occhio(-14,-4,.54),occhio(-2,-4,.54)))};
// la giacca in saldo: il cartellino penzola dal bavero, con il prezzo vecchio barrato e il bollino
A.giacca=()=>{const MA='M61 54C38 58 28 86 22 116L7 196Q6 205 15 207L41 212Q50 213 52 204L74 128C82 100 78 66 61 54Z',MB='M163 54C186 58 196 86 202 116L217 196Q218 205 209 207L183 212Q174 213 172 204L148 120Z',B='M84 40L57 53Q47 58 49 71C52 97 56 122 53 152L46 212Q45 227 58 227H166Q179 227 178 212L171 152C168 122 172 97 175 71Q177 58 167 53L140 40Z';
 const RS=tondo([[95,28],[77,40],[59,80],[77,90],[64,104],[111,156],[116,147],[101,84]],[4,5,6,5,6,4,4,6]),RD=tondo([[129,28],[147,40],[165,80],[147,90],[160,104],[113,156],[108,147],[123,84]],[4,5,6,5,6,4,4,6]),E=tondo([[-16,-14],[16,-14],[34,8],[34,92],[-34,92],[-34,8]],[9,9,9,12,12,9]);
 return svg('0 -24 224 278',terra(112,244,74,7.500)+
  tr('M112 34V20C112 9 127 8 127 -5C127 -17 108 -20 102 -8',T.acciaio[1],10)+tr('M111 34V19C111 8 126 7 126 -6C126 -17 108 -20 102 -9',T.acciaio[0],5.500)+
  vol(MB,'mare',{luce:[8,3]})+su(B,MB,T.mare[1],4,2,1)+vol(B,'mare',{luce:[7,6]})+vol(MA,'mare',{luce:[7,3],lampo:[34,96,4,15,20]})+
  p('M92 34H132L113 152H111Z',T.notte[1])+p('M92 34H132L128 62Q112 70 97 62Z',T.notte[0])+vol(tondo([[112,20],[144,40],[140,54],[112,43],[84,54],[80,40]],5),'legno',{luce:[2,4]})+
  tr('M113 158V204Q113 218 105 224',T.mare[1],4.500)+
  su(RS+RD,B,T.mare[1],3,5,1)+vol(RS,'azzurro',{luce:[4,3],lampo:[78,66,3,9,24]})+vol(RD,'azzurro',{luce:[4,3]})+
  sopra(rr(58,180,38,14,6),'azzurro',1.5,2.5)+[168,197].map(y=>sopra(el(113,y,9),'oro',2,2)).join('')+sopra(el(36,194,5.500),'oro',1.4,1.4)+
  dentro(B+MB,g('translate(166 159) rotate(9)',p(E,T.mare[3],.45)))+tr('M151 96C160 112 163 126 160 144',T.corallo[1],4.500)+
  g('translate(160 152) rotate(9)',vol(E,'crema',{luce:[4,4]}),p(el(0,2,6.500),T.crema[3]),p(rr(-21,17,42,16,8),T.notte[0]),tr('M-27 34L26 17',T.corallo[0],7),g('translate(4 66) rotate(-9)',vol(bollo(29),'corallo',{luce:[4,4]}),scritta(-.5,14,'%',40,'#fff'))))};
// il banco di chi disegna per lavoro: la penna sta finendo di colorare l'ultimo petalo
A.tavoloGrafica=()=>{const TA=tondo([[70,20],[192,20],[206,166],[56,166]],16),SC=tondo([[86,35],[176,35],[187,150],[75,150]],9),PE='M0 -8C-15 -14 -21 -31 -14 -42C-8 -50 8 -50 14 -42C21 -31 15 -14 0 -8Z',PN='translate(168 66) rotate(-48)';
 return svg('-26 -14 282 234',terra(121,211,118,9)+[[[18,178],[50,178],[36,212],[11,212]],[[194,178],[226,178],[233,212],[208,212]]].map(P=>vol(tondo(P,7),'legno',{luce:[5,0]})).join('')+
  vol(rr(-8,160,256,27,12),'legno',{luce:[6,8],lampo:[112,176,22,2.600]})+vol(TA,'notte',{luce:[5,5],lampo:[92,26.500,13,2.600]})+vol(SC,'bianco',{luce:[-4,-4]})+
  g('translate(127 85)',tr('M2 10C8 30 6 44 0 56',T.verde[1],8),p('M4 46C12 30 28 28 38 33C35 48 20 56 4 46Z',T.verde[0]),[0,72,144,216,288].map(a=>a===72?g(`rotate(${a})`,p(PE,'#fff'),tr(PE,T.corallo[0],4.400)):g(`rotate(${a})`,vol(PE,'corallo',{luce:sole(a,3,3)}))).join(''),sopra(el(0,0,13),'oro',2.5,2.5))+
  dentro(TA,g(`translate(6 9) ${PN}`,p('M0 0L20 -10H84V10H20Z',T.notte[1],.3)))+
  g(PN,vol('M0 0L22 -9V9Z','crema',{luce:[0,3.5]})+vol(rr(18,-12,82,24,11),'viola',{luce:[0,7],lampo:[56,-6,16,2.800]})+vol(rr(31,-12,10,24,2),'oro',{luce:[0,7]}))+
  // la mazzetta dei colori, aperta a ventaglio
  g('translate(48 159)',['corallo','oro','menta','mare','viola'].map((t,i)=>g(`rotate(${-64+i*19})`,vol(rr(-14,-78,28,84,8),t,{luce:sole(-64+i*19,3,3)}))).join(''),sopra(el(1,1,15),'bianco',2,2),ell([0,0,5.500],T.notte[0]))+
  tr('M234 131C252 127 252 155 232 153',T.menta[1],9)+vol('M192 119H236L232 156Q231 164 222 164H206Q197 164 196 156Z','menta',{luce:[6,3]})+p(el(214,119,22,6.500),T.menta[2])+p(el(214,120,17.500,4.500),T.bruno[0]))};
// il modulo delle tasse, in due copie: file di caselle da riempire, e in fondo la somma
A.moduloF24=()=>{const F=rr(16,12,208,212,15),V=['#E1F2FF','#A6CCEF'],BI='translate(110 128) rotate(-34)';
 const fila=y=>rr(33,y,40,17,4)+R(5,i=>rr(80+i*20.5,y,16.5,17,4))+rr(184,y,25,17,4);
 return svg('4 -2 236 244',terra(122,226,112,9)+g('rotate(3 120 222)',vol(rr(22,18,202,206,15),'mare',{luce:[6,5]}))+
  g('rotate(-3 120 222)',vol(F,V,{luce:[6,5]})+scritta(31,73,'F24',70,T.mare[3],false)+p(rr(32,82,176,5.500,2.700),T.mare[0])+
  `<path d="${[98,121,144].map(fila).join('')}" fill="#fff" stroke="${T.azzurro[0]}" stroke-width="2.800"/>`+
  [33,79,125].map((x,i)=>vol(rr(x,179,27,27,8),['corallo','viola','menta'][i],{luce:[3,3]})).join('')+tr('M65 192.500h9M69.500 188v9M111 192.500h9M115.500 188v9M157 189h9M157 196.500h9',T.mare[3],4.400)+vol(rr(171,170,41,41,11),'oro',{luce:[4,4],lampo:[181,177,5,2.400,-24]})+
  dentro(F,g(`rotate(3 120 222) translate(6 9) ${BI}`,p('M0 0L24 -10L48 -13H130Q142 -13 142 0Q142 13 130 13H48L24 10Z',T.mare[3],.35))))+
  g(BI,vol('M0 0L24 -10V10Z','oro',{luce:[0,4]})+vol(rr(20,-12,30,24,5),'notte',{luce:[0,7]})+vol(rr(46,-13,96,26,12),'corallo',{luce:[0,8],lampo:[84,-6,18,3]})+vol(rr(88,-19,50,9,4.500),'oro',{luce:[0,3]})))};
// l'agenda aperta: una settimana su due pagine, e un giorno solo cerchiato a pennarello
A.agenda=()=>{const K=rr(2,26,256,176,28),S='M130 38C104 22 58 20 32 27Q20 30 20 42V168Q20 180 32 178C62 172 106 174 130 186Z',D='M130 38C156 22 202 20 228 27Q240 30 240 42V168Q240 180 228 178C198 172 154 174 130 186Z',EL=rr(217,23.5,15,180.5,4);
 const giorno=(x,y,l,k=T.lilla[0])=>p(rr(x,y,22,22,7),k)+p(rr(x+30,y+1,l,9,4.500),T.lilla[1])+p(rr(x+30,y+13.500,l*.62,7,3.500),T.lilla[0]);
 return svg('-12 6 280 226',terra(130,215,118,10)+g('rotate(-5 130 200)',vol(K,'notte',{luce:[6,7],lampo:[13,62,3,15,4]})+g('translate(0 8)',p(S+D,T.bianco[3]))+g('translate(0 4)',p(S+D,T.bianco[1]))+vol(S,'bianco',{luce:[9,0]})+p(D,'#fff')+
  giorno(40,50,42)+giorno(40,92,34)+giorno(40,134,44)+giorno(152,50,32)+giorno(152,92,30,T.corallo[2])+giorno(152,134,32)+tr('M40 82Q74 78 110 82M40 124Q74 120 110 124M152 82Q180 78 206 80M152 124Q180 120 206 122',T.lilla[0],3)+cerchiato(163,103,17.500,16.500,T.corallo[1],6.500)+
  su(EL,D,T.bianco[3],3.5,0,.6)+vol(EL,'oro',{luce:[4.500,0]})+
  vol('M123 31Q130 27 137 31C139 92 135 148 133 190C131 202 129 208 128 218Q127 224 122 219L117 214Q115 212 112 214L107 217Q101 220 103 213C106 204 114 200 116 190C121 136 124 90 123 31Z','oro',{luce:[4,0]})))};
// il conto sul telefono: i soldi che entrano arrivano da sinistra con il più, quelli che escono scappano a destra con il meno
A.appConto=()=>{const FO=rr(36,4,150,230,36);
 const riga=(y,piu,l)=>{const x=piu?24:88,Q=rr(x,y,112,29,14.500);return su(Q,FO,T.viola[3],3,5,.45)+vol(Q,piu?'verde':'corallo',{luce:[3,3.5],lampo:[x+36,y+5.500,10,2]})+tr(`M${x+11} ${y+13.500}h14`+(piu?`M${x+18} ${y+6.500}v14`:''),'#fff',6)+p(rr(x+100-l,y+8.500,l,11,5.500),'#fff')};
 return svg('27 -6 184 252',terra(116,236,82,8)+g('rotate(5 112 234)',p(rr(43,10,150,230,36),T.viola[3])+vol(FO,'viola',{luce:[4.500,4.500],lampo:[68,11,15,2.600]})+vol(rr(49,18,124,202,23),['#EDE6FF','#B9A6EE'],{luce:[-4,-4],poi:p('M40 0H190V84Q111 104 40 84Z',T.notte[1])+p('M40 0H190V78Q111 98 40 78Z',T.notte[0])})+p(rr(90,11,42,12,6),T.viola[3])+
  moneta(77,57,18)+p(rr(102,45,60,24,12),'#fff')+riga(95,1,48)+riga(128,0,24)+riga(161,1,32)+riga(194,0,50)))};
export {A};
