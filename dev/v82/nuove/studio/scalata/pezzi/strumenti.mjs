// Gli strumenti della sfida sul torrione: la leva, il razzo, l'ombrello, il prestito, il traguardo, la busta segreta, la polvere, il trofeo.
import {T,R,f,rr,el,tondo,ell,p,tr,g,dentro,vol,su,terra,moneta,occhio,ciuffo,foglia,tinta,mesci} from '/home/user/app/dev/v82/nuove/sito/mano.js';
export const Z={};
/* ---- i ferri di questo lotto ---- */
const SASSO=['#A79DC6','#7A6E9E','#CDC5E3','#574C7A'],ROCCIA=['#C9C1DC','#9F95BC','#E9E4F4','#7F749F'];
// un tubo cicciotto: la stessa linea in ombra e, più stretta e verso il sole, in luce
const tubo=(d,t,w,s=w*.13,q=.62)=>tr(d,tinta(t)[1],w)+g(`translate(${f(-s)} ${f(-s)})`,tr(d,tinta(t)[0],f(w*q)));
// la C grande, un luccichio, un sassolino
const ci=(x,y,r,w,k)=>tr(`M${f(x+r*.72)} ${f(y-r*.7)}A${r} ${r} 0 1 0 ${f(x+r*.72)} ${f(y+r*.7)}`,k,w);
const brilla=(x,y,r,k='#fff')=>p(`M${x} ${y-r}Q${f(x+r*.16)} ${f(y-r*.16)} ${x+r} ${y}Q${f(x+r*.16)} ${f(y+r*.16)} ${x} ${y+r}Q${f(x-r*.16)} ${f(y+r*.16)} ${x-r} ${y}Q${f(x-r*.16)} ${f(y-r*.16)} ${x} ${y-r}Z`,k);
const sasso=(x,y,r,a=0,t=SASSO)=>g(`translate(${x} ${y}) rotate(${a})`,vol(tondo([[-r,r*.5],[-r*.7,-r*.6],[r*.2,-r],[r,-r*.1],[r*.6,r*.8]],r*.5),t,{luce:[r*.3,r*.3]}));

/* 1. la leva. La parete è in x=0, la faccia di sopra sta sulla curva y(x): più è lunga, più si piega e più scricchiola */
const PIEGA=[0,0,6,10];
const cerotto=a=>g(`rotate(${a})`,vol(rr(-19,-5.8,38,11.6,5.8),['#FFDDB3','#E9B07F','#FFF0DC'],{luce:[1.6,2.4]})+p(rr(-5.5,-4.6,11,7.6,2.2),'#F2BE90')+[[-10,-2.6],[-10,1.8],[-14.5,-.4],[10,-2.6],[10,1.8],[14.5,-.4]].map(([x,y])=>ell([x,y,1.15],'#C98A5C')).join(''));
Z.asse=(n=1)=>{const L=100*n,B=PIEGA[n],y=x=>B*(x/L)**2,ang=x=>f(Math.atan(2*B*x/L/L)*57.3),
  fetta=(a,b,s,r)=>{const c=b-r,m=f((a+c)/2),k=B*a*c/L/L;return`M${a} ${f(y(a))}Q${m} ${f(k)} ${f(c)} ${f(y(c))}Q${b} ${f(y(b))} ${b} ${f(y(b)+r)}V${f(y(b)+s-r)}Q${b} ${f(y(b)+s)} ${f(c)} ${f(y(c)+s)}Q${m} ${f(k+s)} ${a} ${f(y(a)+s)}Z`},
  D=[fetta(0,n>1?104:100,18,n>1?.1:5),n>1?fetta(96,n>2?204:200,15.5,n>2?.1:5):'',n>2?fetta(196,300,13.5,4.5):''],
  // un'asse vista appena dall'alto: la striscia chiara è la faccia su cui si sta in piedi
  asse=(d,t,s,poi)=>vol(d,t,{luce:[0,4.4],poi:`<path d="${d}" transform="translate(0 ${f(4.8-s)})" fill="${T[t][2]}"/>`+poi}),
  // l'anello d'oro da cui esce il pezzo nuovo; il puntale in cima; la fascia di ferro
  anello=(x,s)=>g(`translate(${x} ${f(y(x))}) rotate(${ang(x)})`,vol(rr(-12,-4.5,16,s+9,6),'oro',{luce:[4,5],lampo:[-5,-.6,3.8,1.9]})+tr(`M-4 3.500V${s-2}`,T.oro[1],2.8)+vol(rr(2,-2.2,8.5,s+3.4,3.8),'oro',{luce:[3,3.5]})),
  puntale=(t,s)=>g(`translate(${L} ${f(y(L))}) rotate(${ang(L)})`,vol(rr(-12,-2.5,15,s+5,6),t,{luce:[4,4.5],lampo:[-5.5,.8,3.4,1.7]})),
  fascia=x=>su(rr(x,-2.8,11,23.8,3.8),D[0],'legno',3.5,0,.5)+vol(rr(x,-2.8,11,23.8,3.8),'notte',{luce:[3,3.8],lampo:[x+4,.2,2.2,1.2]})+vol(el(x+5.2,10.6,3.5),'acciaio',{luce:[1.1,1.1]}),
  tremo=(x,q,h)=>`M${x} ${f(q)}q5.500 ${h/4} 0 ${h/2}t0 ${h/2}`,
  W=tondo([[0,28],[28,20],[44,14.5],[60,24],[27,74],[0,85]],[3,8,8,8,13,3]),e=[0,0,5,12][n],
  // fermo = ferro, cuneo, bulloni; leva = l'asse con tutto quello che le sta addosso (gira intorno a [44,17])
  fermo=vol(rr(0,-18,11,n>1?66:84,4.5),'notte',{luce:[3.5,3]})+
  (n===1?tubo('M7 57C32 56 57 46 69 25','notte',10)+vol(rr(3,15.5,78,10.5,5),'notte',{luce:[3,3.5]})+vol(rr(8,34,8.5,11,3.8),'acciaio',{luce:[2,2.6]})
   // il cuneo è il punto su cui fa leva: tocca l'asse solo in cima
   :vol(W,SASSO,{luce:[5,4],poi:p('M-2 18L44 10L25 41L-2 53Z','#BDB4D9')+p('M44 10L66 22L34 70L25 41Z','#978CB8')+tr(n>2?'M43 23L36 32L41 40L31 50L34 58':'M40 28L34 36L38 43',SASSO[3],3.2)+tr('M6 62L14 67',SASSO[1],3.4)})+su(D[0],W,SASSO,0,6,.5)+sasso(37,86,6,10)+(n>2?sasso(18,99,5,50)+sasso(48,105,4.2,-20):''))+
  // il bullone in alto: sull'asse corta è stretto, su quella lunga si sta svitando
  g(`rotate(${[0,0,-5,-14][n]} 9 -11)`,e?p(rr(8,-13.6,e+5,5.4,2),T.acciaio[1])+tr(R(n===2?1:3,i=>`M${12+i*3.6} -13v4`),T.acciaio[3],1.6):'',vol(rr(8+e,-16.4,8.5,11,3.8),'acciaio',{luce:[2,2.6]})),
  leva=  (n>2?asse(D[2],'oro',13.5,R(9,i=>tr(`M${218+i*8} ${f(y(218+i*8)+14)}v-${i%2?4:7}`,T.oro[3],2.4)))+su(rr(190,-8,20,40,5),D[2],'oro',5,0,.5):'')+
  (n>1?asse(D[1],'corallo',15.5,[113,131,149,167].map(x=>{const a=f(y(x)+4.8);return p(`M${x+9} ${a}h9.500l-8.400 11.200h-9.500Z`,T.bianco[1])+p(`M${x+9} ${a}h9.500l-4.700 6.300h-9.500Z`,'#fff')}).join(''))+su(rr(90,-8,20,40,5),D[1],'corallo',5,0,.5):'')+
  asse(D[0],'legno',18,n===1?tr('M30 9H38M48 9H58M42 13H52M80 8.500H92M86 12.500H94',T.legno[1],2.4)+ell([43,9.4,5,2.6],T.legno[1])+ell([43,9.4,2.2,1.1],T.legno[3]):tr('M29 9.500H36M80 8.500H88',T.legno[1],2.4))+
  (n>1?dentro(D[0],tr(n===2?'M51 0L58 5L56 9L67 9.500L77 14L82 18':'M38 0L47 5L44 9.500L58 8.500L70 12L80 9L87 18M47 5L55 3M80 9L87 6',T.legno[3],3),g(`translate(${n===2?67:65} ${f(9+y(66))})`,cerotto(-48)+(n>2?cerotto(42):''))):fascia(63))+fascia(14)+
  (n>1?anello(100,18):'')+(n>2?anello(200,15.5):'')+
  (n===1?tr('M97 7C105 7 108 3 108.500 -3',T.verde[1],3.8)+foglia(107,2,15,-36)+foglia(108,0,19,30):n===2?puntale('oro',15.5)+tr(tremo(210,1,24),T.viola[1],3.8):puntale('corallo',13.5)+tr(tremo(311,3,28)+tremo(320,8,20),T.viola[1],3.8));
 return{box:n===1?[-1,-21,121,89]:[-1,-21,n===2?219:326,n===2?118:134],d:fermo+leva,fermo,leva,perno:[44,17],piano:x=>y(x)}};
Z.asse.fondo='roccia';Z.asse.prova=[[1],[2],[3]];

/* 2. il razzo da legarsi alla schiena, fratello di A.razzo. Centro in (0,0); le lampadine si accendono dal basso */
Z.razzo=(luci=0,fiamma=false)=>{const C='M-6 -97Q0 -103 6 -97C27 -74 34 -42 32 20Q31 54 22 68H-22Q-31 54 -32 20C-34 -42 -27 -74 -6 -97Z',
  ala=m=>`M${m*27} 12C${m*44} 24 ${m*50} 48 ${m*46} 80Q${m*43} 91 ${m*36} 83C${m*31} 72 ${m*26} 67 ${m*14} 64Z`,
  F='M-15 90C-33 101 -41 122 -33 138Q-28 147 -20 141Q-17 138 -16 134C-17 150 -13 163 -6.500 173Q0 183 6.500 173C13 163 17 150 16 134Q17 138 20 141Q28 147 33 138C41 122 33 101 15 90Z',
  cinghia=(d,x,y)=>tubo(d,'bruno',10.5)+g('translate(-1.300 -1.300)',tr(d,T.bruno[2],2).replace('/>',' stroke-dasharray="4 5"/>'))+vol(rr(x-8,y-7.5,16,15,4.5),'oro',{luce:[3,3]})+p(rr(x-3.8,y-3.6,7.4,7.4,2),T.bruno[1]),
  lampada=(y,si)=>si?p(el(0,y,9.6),mesci(T.notte[0],'#FFE27A',.4))+vol(el(0,y,7.2),'luce',{luce:[2,2],lampo:[-2.4,y-2.6,2.4,1.6,-35]})+tr(`M-16 ${y}h-5M16 ${y}h5`,T.oro[0],3.8):vol(el(0,y,7.2),['#6D74AE','#50578F','#A4AADB'],{luce:[2,2],lampo:[-2.4,y-2.6,2,1.3,-35]}),
  // chi guarda dall'oblò: un pulcino, che alla partenza sgrana gli occhi
  pulcino=p(el(1.6,-18.6,12.4),T.oro[1])+p(el(.4,-19.8,11.4),'#FFDD62')+tr('M0 -30.500q-3.500 -3.500 -1 -7M1.500 -30.500q2.500 -4 6 -4','#F0B429',2.8)+ell([-7.6,-17.4,2.2,1.6],'#FF9DA6')+ell([8.6,-17.4,2.2,1.6],'#FF9DA6')+
   (fiamma?occhio(-4.4,-22.6,.36)+occhio(5.6,-22.6,.36):ell([-4,-22.4,2.2],T.bruno[3])+ell([5.2,-22.4,2.2],T.bruno[3])+ell([-3.3,-23.2,.8],'#fff')+ell([5.9,-23.2,.8],'#fff'))+p('M-3.200 -18Q.6 -21 4.400 -18Q.6 -12 -3.200 -18Z',T.arancio[1]),
  vampa=fiamma?vol(F,'corallo',{luce:[4,1]})+g('translate(0 27) scale(.7)',vol(F,'oro',{luce:[4,1]}))+g('translate(0 54) scale(.4)',p(F,'#FFF6C8')):'',
  corpo=
  cinghia('M-18 -57C-37 -61 -46 -38 -44.500 -14C-43.500 5 -39 17 -26 24',-44.5,-19)+cinghia('M18 -51C39 -55 48 -30 45.500 -4C44.500 13 39 25 28 30',45.5,-9)+
  vol(ala(-1),'corallo',{luce:[4,4],lampo:[-41,46,2.4,8,8]})+vol(ala(1),'corallo',{luce:[5,2]})+
  vol('M-12 76H12L18 93Q19 100 12 100H-12Q-19 100 -18 93Z','notte',{luce:[7,0]})+vol(rr(-21,62,42,18,6),'acciaio',{luce:[7,3]})+
  vol(C,'bianco',{luce:[9,0],poi:vol('M-60 -110H60V-61Q0 -47 -60 -61Z','corallo',{luce:[9,0],lampo:[-9,-79,3.2,11,26]})+p('M-60 50Q0 62 60 50V61Q0 73 -60 61Z',T.corallo[0])+p('M23 55.100Q28 54.900 36 53.900V65Q28 66 23 66.100Z',T.corallo[1])})+
  su(el(0,-28,19),C,T.bianco[3],3,4,.6)+vol(el(0,-28,19),'oro',{luce:[3.5,3.5]})+vol(el(0,-28,13.6),'azzurro',{luce:[-3.5,-3.5],poi:pulcino+ell([-6.4,-36,3.6,2,-40],'#fff')})+
  su(rr(-12,-4,24,57,12),C,T.bianco[3],3,4,.5)+vol(rr(-12,-4,24,57,12),'notte',{luce:[3,3]})+[41,24.5,8].map((y,i)=>lampada(y,i<luci)).join('')+
  vol(rr(-6,59,12,37,6),'corallo',{luce:[3.5,2]});
 return{box:[-54,-102,109,fiamma?283:203],d:vampa+corpo,vampa,corpo}};
Z.razzo.fondo='cielo';Z.razzo.prova=[[0,false],[1,false],[2,false],[3,true]];

/* 3. l'ombrello. La mano sta in (0,0); il manico finisce a testa di germano reale */
Z.ombrello=(t='corallo',aperto=true)=>{const q=T[t],K='M12 118C12 58 58 18 120 18C182 18 228 58 228 118Q228 126 221 120Q205 106 188 120Q182 126 176 120Q160 104 142 120Q120 134 98 120Q80 104 64 120Q58 126 52 120Q35 106 19 120Q12 126 12 118Z',
  papera=vol(el(28,14,11.5,11),'verde',{luce:[3,3],lampo:[23.5,8.4,3.6,2,-34]})+vol(rr(20,22.5,14.5,6.5,3.2),'bianco',{luce:[2.4,1.6]})+vol('M36 11Q47 9.500 49.500 15Q48 21 36 19.500Z','oro',{luce:[1.5,2.4]})+ell([32,11.4,2.5],T.bruno[3])+ell([32.8,10.4,.9],'#fff'),
  asta=y=>tubo(`M0 ${y}V20C0 41 27 41 27 26`,'legno',10.5)+papera,
  RO='M-5 -192Q0 -198 5 -192C12 -170 18 -132 19 -96C20 -76 19 -62 16 -50Q11 -41 6 -49Q1 -40 -5 -49Q-11 -40 -16 -50C-19 -62 -20 -76 -19 -96C-18 -132 -12 -170 -5 -192Z',
  fasce=[-178,-134,-90].map(y=>`M-26 ${y}C-8 ${y+3} 10 ${y+13} 26 ${y+30}V${y+52}C10 ${y+35} -8 ${y+25} -26 ${y+22}Z`).join('');
 return aperto?{box:[-97,-212,194,256],d:
  g('translate(-105.600 -212.800) scale(.88)',p('M14 116C40 134 78 142 120 142C162 142 200 134 226 116L200 100H40Z',q[3]),tr('M120 104L60 128M120 104L98 138M120 104L142 138M120 104L180 128',q[1],4.5))+
  asta(-108)+
  g('translate(-105.600 -212.800) scale(.88)',vol(rr(113.5,3,13,22,6.5),'oro',{luce:[3,3]}),
   vol(K,t,{luce:[9,9],lampo:[42,70,7,20,32],poi:p('M58 128C56 78 78 40 120 16C98 48 94 84 96 130Z',T.bianco[1])+p('M58 114C58 74 80 40 120 16C98 46 94 78 95 110Q78 98 58 114Z','#fff')+p('M144 130C146 84 142 48 120 16C162 40 184 78 182 128Z',T.bianco[1])+p('M144 108C146 74 140 44 120 16C152 38 166 70 166 104Q154 100 144 108Z','#fff')}),
   [[15,122],[58,124],[182,124],[225,122]].map(([x,y])=>vol(el(x,y,5.4),'oro',{luce:[1.6,1.6]})).join(''))}
 :{box:[-23,-212,75,256],d:asta(-60)+vol(rr(-5.5,-211,11,22,5.5),'oro',{luce:[3,3]})+
   vol(RO,t,{luce:[6,0],poi:p(fasce,T.bianco[1])+g('translate(-6 0)',dentro(RO,g('translate(6 -4)',p(fasce,'#fff'))))})+
   su(rr(-22,-101,44,13,6),RO,t,0,5,.5)+vol(rr(-22,-101,44,13,6),[q[1],q[3],q[0]],{luce:[5,3]})+vol(el(6,-94.5,5.6),'oro',{luce:[1.8,1.8]})+[[-15.5,-46.5],[-5,-45],[6,-45],[15.5,-46.5]].map(([x,y])=>vol(el(x,y,3.7),'oro',{luce:[1.1,1.1]})).join('')}};
Z.ombrello.fondo='cielo';Z.ombrello.prova=[['corallo',true],['mare',true],['corallo',false]];

/* 4. il sacchetto del prestito: iuta grezza, una toppa appena cucita (l'ago è ancora lì), spago e cartellino */
Z.sacchetto=()=>{const B='M-19 -79C-42 -72 -55 -44 -55 -24C-55 -15 -60 -8 -57 -3Q-53 3 -45 -1C-34 1 -18 1 0 1C18 1 34 1 45 -1Q53 3 57 -3C60 -8 55 -15 55 -24C55 -46 42 -72 19 -79Z',
  V='M-34 -108Q-25 -99 -16 -109Q-4 -98 9 -109Q18 -99 33 -107Q37 -94 20 -78H-20Q-38 -94 -34 -108Z',CA=tondo([[-42,0],[-30,-20],[37,-20],[37,20],[-30,20]],[6,7,8,8,7]);
 return{box:[-60,-134,120,143],cartellino:{x:19,y:-43.6,larga:52,alta:30,giro:-5},d:terra(2,1,60,7)+
  p(el(0,-104,33,9),T.iuta[3])+moneta(-19,-112,13,-16)+moneta(21,-111,13,14)+moneta(1,-118,14.5,-4)+
  vol(V,'iuta',{luce:[6,3],poi:tr('M-15 -99Q-9 -90 -12 -80M13 -99Q8 -90 10 -80',T.iuta[1],3.2)})+
  vol(B,'iuta',{luce:[-6,-34,51,38],lampo:[-37,-51,4.5,11,30],poi:tr('M-11 -70Q-17 -61 -27 -57M13 -70Q20 -64 30 -62',T.iuta[1],3.4)+tr('M-49 -45h7M-46 -40h7M39 -14h8M36 -9h8M-12 -7h7',T.iuta[1],2.6)})+su(rr(-23,-86,46,14,7),B,T.iuta[3],1,6,.5)+
  // la toppa e il suo filo
  g('translate(-37.500 -18.500) rotate(9)',p(rr(-13.5,-11.5,31,28,4),T.iuta[3],.6),vol(rr(-15,-14,31,28,4),'mare',{luce:[2.6,2.6],poi:tr('M-6 -14V14M7 -14V14M-15 -5H16M-15 6H16',T.mare[2],4.4)}),tr('M-9 -17v6M1 -17v6M11 -17v6M-9 11v6M1 11v6M11 11v6M-18 -8h6M-18 2h6M13 -7h6M13 3h6',T.notte[0],2.8))+
  tr('M-20 -7C-13 2 -5 -14 4 -9',T.notte[0],2.4)+tr('M4 -9L27 -15',T.acciaio[3],4.4)+tr('M4 -9.600L25 -15.100',T.acciaio[2],2.2)+
  // lo spago
  tubo('M-22 -82Q0 -76 22 -83','legno',5.6)+tubo('M-21 -76Q0 -70 21 -77','legno',5.6)+tubo('M-3 -78C-13 -93 -31 -92 -28 -82C-25 -74 -13 -74 -3 -78','legno',5)+tubo('M3 -78C12 -94 31 -94 28 -84C26 -76 13 -74 3 -78','legno',5)+tubo('M3 -76C8 -70 14 -70 17 -66','legno',4.6)+
  su('M-30 -39L-20 -60L47 -66L51 -26L-16 -20Z',B,T.iuta[3],2.5,5,.5)+g('translate(12 -43) rotate(-5)',vol(CA,'bianco',{luce:[2.6,3.2]}),p(el(-28.5,0,5.6),T.corallo[0]),p(el(-28.5,0,2.9),T.iuta[3]))+
  tr('M-2 -76C-14 -68 -24 -55 -16.500 -40.500',T.legno[1],3.2)+vol(el(0,-77.5,6.4,5.8),'legno',{luce:[1.8,1.8]})}};
Z.sacchetto.fondo='prato';

/* 5. la bandierina che dice dove arrivi: il panno è appeso con due mollette da bucato */
Z.bersaglio=(t='menta')=>{const q=T[t],s=t==='menta'?1:-1,PA='M18 -98C31 -107 42 -90 55 -96C62 -99 68 -100 73 -98Q76.500 -96.500 75.500 -92C72 -77 72 -63 75.500 -45Q76 -39.500 71 -40.500C65 -42 60 -41 54 -38C42 -32 31 -49 18 -41Z',
  fr=tondo([[0,-20*s],[20,0],[8.5,0],[8.5,19*s],[-8.5,19*s],[-8.5,0],[-20,0]],[4,5,1.5,4,4,1.5,5]),LE=['#FFDDA6','#DDA566','#FFF3DC','#9C6632'],
  molletta=y=>g(`translate(17 ${y})`,g('rotate(-5)',vol(rr(-13,.2,25,6.4,2.8),LE,{luce:[2,2]})),g('rotate(5)',vol(rr(-13,-6.6,25,6.4,2.8),LE,{luce:[2,2]})),tr('M-1.500 -5.500V5.500',T.notte[0],3),tr('M-5 0h5',T.notte[0],2.6));
 return{box:[0,-111,78,126],d:vol(rr(11,-102,8,112,4),'legno',{luce:[3,0]})+vol(el(15,-103,7.4),'oro',{luce:[2.2,2.2],lampo:[12.4,-105.8,2.4,1.5,-30]})+
  g('translate(1.500 4)',p(PA,q[3]))+vol(PA,t,{luce:[3.5,4],poi:p('M32 -112C29 -90 29 -60 34 -28H44C39 -60 40 -90 44 -112Z',q[2],.6)+p('M61 -112C58 -86 59 -60 63 -28H90V-112Z',q[1],.45)})+
  g('translate(47 -69) rotate(-3)',g('translate(2 3)',p(fr,q[3])),vol(fr,'bianco',{luce:[2.6,2.6]}))+
  molletta(-88)+molletta(-50)+
  vol(rr(0,-15,8,30,3.6),'notte',{luce:[3,3]})+vol(rr(4,-7,21,15,6),'notte',{luce:[3,4],lampo:[11,-3.4,3.6,1.4]})+vol(el(15,1,3.8),'acciaio',{luce:[1.2,1.2]})}};
Z.bersaglio.fondo='roccia';Z.bersaglio.prova=[['menta'],['corallo']];

/* 6. la busta della scelta segreta: chiusa con la ceralacca e, per sicurezza, anche con lo scotch */
const CERA='M0 -33C11 -36 19 -29 25 -25C34 -19 34 -10 34 -2C36 10 29 17 23 25C15 34 5 32 -3 33C-14 34 -21 27 -27 21C-35 14 -34 5 -34 -4C-35 -15 -27 -21 -20 -26C-13 -32 -8 -31 0 -33Z';
const sigillo=t=>vol(CERA,t,{luce:[4.5,4.5],lampo:[-19,-19,7,3.2,-42]})+p(el(0,0,23.5),T[t][1])+p(el(1.5,1.5,21.5),mesci(T[t][0],T[t][1],.45))+ci(-1,0,10.5,7.6,'#FFE1D8');
// il sole visto da un pezzo girato di «a» gradi
const sole=(a,x,y)=>{const r=-a*Math.PI/180;return[x*Math.cos(r)-y*Math.sin(r),x*Math.sin(r)+y*Math.cos(r)]};
// una striscia di scotch di carta con i bordi a zigzag; da=dove comincia (0 = strappata a metà)
const scotch=(x,y,a,ombra,da=-19)=>{const d=`M${da} -7l3 3.500l-3 3.500l3 3.500l-3 3.500H19l-3 -3.500l3 -3.500l-3 -3.500l3 -3.500Z`;return g(`translate(${x+1.6} ${y+3}) rotate(${a})`,p(d,ombra,.5))+g(`translate(${x} ${y}) rotate(${a})`,vol(d,['#FFF3DA','#E8D0A0','#fff'],{luce:sole(a,1.8,2.4)}))};
Z.busta=(t='corallo',aperta=false)=>{const q=T[t],ce=t==='corallo'?'vino':'corallo',F=rr(-75,-109,150,103,13),
  LE='M-75 -96A13 13 0 0 1 -62 -109H62A13 13 0 0 1 75 -96Q75 -92 71 -89L10 -44Q0 -37 -10 -44L-71 -89Q-75 -92 -75 -96Z',
  TA='M-75 -98Q-75 -106 -68 -101L-9 -60Q0 -54 9 -60L68 -101Q75 -106 75 -98V-19Q75 -6 62 -6H-62Q-75 -6 -75 -19Z',FO=rr(-60,-178,120,150,7),SU=tondo([[-73,-98],[-8,-172],[8,-172],[73,-98],[73,-80],[-73,-80]],[10,10,10,10,4,4]);
 return aperta?{box:[-76,-179,152,180],foglio:[-55,-172,107,68],d:p(rr(-75,-90,150,90,13),q[3])+p(SU,q[1])+p(tondo([[-62,-100],[-6,-162],[6,-162],[62,-100],[62,-80],[-62,-80]],6),T.luce[1])+
   vol(FO,'bianco',{luce:[4,4]})+su(TA,FO,T.bianco[3],0,-4.500,.7)+vol(TA,t,{luce:[5,5]})+tr('M-65 -15L-19 -49M65 -15L19 -49',q[1],4.4)+scotch(-45,-78,130,q[3],-3)+scotch(47,-77,48,q[3],-3)+
   // il sigillo si è spezzato: metà di qua, metà di là
   [[-7,-38,-15,'M-60 -60H1L7 -20L-5 -5L5 13L-1 60H-60Z'],[7,-35,12,'M60 -60H1L7 -20L-5 -5L5 13L-1 60H60Z']].map(([x,y,a,m])=>g(`translate(${x+2} ${y+4}) rotate(${a}) scale(.6)`,dentro(m,p(CERA,q[3],.5)))+g(`translate(${x} ${y}) rotate(${a}) scale(.6)`,dentro(m,sigillo(ce)))).join('')}
 :{box:[-76,-110,152,111],d:p(rr(-75,-103,150,103,13),q[3])+vol(F,t,{luce:[5,5]})+tr('M-65 -15L-17 -51M65 -15L17 -51',q[1],4.4)+su(LE,F,t,0,7,.5)+vol(LE,t,{luce:[3,6],lampo:[-44,-102,14,2.8,0]})+
   scotch(-44,-73,-52,q[3])+scotch(46,-73,46,q[3])+su(el(0,-50,21),F,t,2.5,5,.45)+g('translate(0 -51) rotate(-7) scale(.66)',sigillo(ce))}};
Z.busta.fondo='cielo';Z.busta.prova=[['corallo',false],['mare',false],['mare',true]];

/* 7. la polvere di chi atterra: quattro nuvolette e un fiore che è saltato per aria */
Z.polvere=()=>{const n=(d,q)=>vol(d,'avorio',{luce:[4.5,5],lampo:q}),bo=(x,y,r)=>vol(el(x,y,r),'avorio',{luce:[r*.25,r*.25]});
 return{box:[-88,-54,176,63],d:terra(2,1,84,6.5)+
  n(el(-57,-18,18)+el(-75,-9,10)+el(-39,-11,12),[-63,-28,6,3.2,-30])+n(el(50,-23,23)+el(73,-12,13)+el(29,-10,11),[41,-37,7,3.6,-30])+n(el(-13,-8,10,9)+el(-1,-5,7,6),[-17,-12,3,1.8,-30])+n(el(17,-8,9,9),[14,-12,2.8,1.7,-30])+
  tr('M-62 -13a7.500 7.500 0 1 1 8.500 7M44 -17a9 9 0 1 1 10 8.500',T.avorio[1],3.8)+tr('M-78 -9q4 -5 8 -1M71 -8q4 -5 8 -1',T.avorio[1],3)+
  bo(8,-31,4.6)+bo(-83,-29,3.8)+bo(84,-36,4)+sasso(-9,-26,5,20,ROCCIA)+sasso(18,-46,4,-30,ROCCIA)+
  g('translate(-33 -38) rotate(-24)',tr('M0 2C1.500 8 -1 11 0 15',T.verde[1],3.2)+tr('M0 15l-4.500 4M0 15l.5 6M0 15l5 3.500',T.bruno[0],2)+foglia(0,10,9,62)+R(6,i=>{const a=i*1.0472;return ell([f(6*Math.cos(a)),f(6*Math.sin(a)-3),4],i<3?'#FFC9D8':'#FF9DC0')})+ell([0,-3,3.8],T.oro[0]))}};
Z.polvere.fondo='prato';

/* 8. il trofeo: la coppa con le corna, sulla roccia. Qualcuno ci è già salito: ci sono le impronte degli zoccoli */
Z.trofeo=()=>{const SA=tondo([[-63,0],[-58,-25],[-44,-51],[-20,-58],[30,-58],[47,-47],[58,-21],[64,0]],[7,12,12,10,10,12,12,7]),CO='M-42 -152H42C45 -122 33 -99 0 -96C-33 -99 -45 -122 -42 -152Z',
  corno=m=>`M${m*28} -103C${m*56} -100 ${m*79} -119 ${m*77} -149C${m*76} -166 ${m*71} -178 ${m*63} -187Q${m*57} -193 ${m*56} -185C${m*58} -169 ${m*57} -152 ${m*36} -140Z`,
  punta=m=>`M${m*40} -200H${m*90}V-160Q${m*68} -172 ${m*40} -164Z`,orma=(x,y,a)=>g(`translate(${x} ${y}) rotate(${a})`,p('M-2.600 -7.800C-6.400 -4 -7.600 1 -6.200 4.600C-5 7.400 -1.300 7 -1 3.800C-.8 0 -1 -5 -2.600 -7.800ZM2.600 -7.800C6.400 -4 7.600 1 6.200 4.600C5 7.400 1.300 7 1 3.800C.8 0 1 -5 2.600 -7.800Z',ROCCIA[3]));
 return{box:[-79,-191,158,201],d:terra(3,1,72,8)+vol(SA,ROCCIA,{luce:[8,6],poi:p('M-70 0L-60 -24L-46 -54L-30 -54L-52 -20L-56 6Z','#DCD6EA')+p('M48 -50L30 -30L40 -8L38 6H80V-40Z','#B4AACB')+tr('M30 -30L40 -8M-30 -46l7 9l-5 6',ROCCIA[1],2.8)})+
  [[-43,-18,70],[-24,-14,76],[-8,-26,62],[10,-23,48],[13,-42,12]].map(a=>orma(...a)).join('')+ciuffo(-60,2,.85)+ciuffo(58,2,.8)+
  su(rr(-32,-69,64,15,7),SA,ROCCIA,2,6,.5)+vol(rr(-32,-70,64,16,7.5),'oro',{luce:[5,5],lampo:[-19,-65,8,2]})+vol('M-9 -104H9Q8 -84 21 -68H-21Q-8 -84 -9 -104Z','oro',{luce:[5,0]})+vol(rr(-15,-95,30,11,5.5),'oro',{luce:[3.5,3.5],lampo:[-7,-91.5,3.6,1.6]})+
  [-1,1].map(m=>vol(corno(m),'oro',{luce:m<0?[5,5]:[6,4],lampo:m<0?[-67,-142,3.4,12,4]:[60,-140,2.6,9,-8],poi:vol(punta(m),'arancio',{luce:[4,0]})+tr(`M${m*45} -139Q${m*54} -124 ${m*47} -106M${m*57} -145Q${m*68} -131 ${m*61} -113`,T.oro[1],3.6)})).join('')+
  su(CO,corno(1),'oro',5,2,.4)+vol(CO,'oro',{luce:[-8,-130,38,36],lampo:[-31,-130,3.6,12,-8]})+vol(rr(-49,-164,98,19,9.5),'oro',{luce:[-4,-157,48,8.5],lampo:[-29,-158.5,11,2.6]})+p(rr(-40,-145.5,80,5,2.5),T.oro[3],.35)+
  ci(1.5,-121,13,10,T.corallo[3])+ci(-.5,-123.5,13,9.5,T.corallo[0])+brilla(38,-176,8.5)+brilla(26,-184,4.5)}};
Z.trofeo.fondo='prato';
