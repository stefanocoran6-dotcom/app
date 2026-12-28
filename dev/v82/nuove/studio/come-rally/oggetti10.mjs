// Comprare un fondo, passo per passo: il documento, le due etichette, le due valute, il listino, il tasto e il rendiconto.
import {T,f,rr,el,tondo,ell,p,tr,g,dentro,vol,su,terra,moneta,occhio,svg} from '../../sito/mano.js';
import {scritta} from './lettere.mjs';
const A={};
/* ---- pezzi di questo gruppo ---- */
// le lettere vanno solo a decine (30, 40): portando i disegni nell'app la loro scala si ferma a due decimali, e un 27 diventerebbe un 20
// il sole visto da dentro un gruppo girato di «a» gradi, così l'ombra cade sempre dalla stessa parte
const sole=(a,x=5,y=4.5)=>{const q=a*Math.PI/180;return[f(x*Math.cos(q)+y*Math.sin(q)),f(y*Math.cos(q)-x*Math.sin(q))]};
// un pezzo di cerchio (da a gradi a b gradi) e le righe di testo
const spicchio=(r,a,b)=>{const q=x=>x*Math.PI/180;return`M${f(r*Math.cos(q(a)))} ${f(r*Math.sin(q(a)))}A${r} ${r} 0 0 1 ${f(r*Math.cos(q(b)))} ${f(r*Math.sin(q(b)))}`};
const righe=(P,k=T.lilla[1],h=10)=>p(P.map(([x,y,w])=>rr(x,y,w,h,h/2)).join(''),k);
// i due segni delle valute, fatti a mano nella misura della moneta di Rally (raggio 8,4)
const euro=(k,w)=>tr('M3.4 -2.9A4 4 0 1 0 3.4 2.9',k,w)+tr('M-5 -1.15H1.1M-5 1.15H.5',k,f(w*.76));
const dollaro=(k,w)=>tr('M2.5 -2.2C1.9 -3.5 -2.6 -3.7 -2.6 -1.5C-2.6 .6 2.7 -.5 2.7 1.6C2.7 3.7 -2 3.6 -2.7 2.1M0 -4.7V-3.4M0 3.4V4.7',k,w);

A.documentoKid=()=>{const SC=[['#4DBE7D','#2C9560'],['#8BD567','#5BAA47'],['#C9DF4F','#97B62F'],['#FFD23F','#F0A526'],['#FFB53D','#E08A1C'],['#FF9552','#DD6B2C'],['#FF7058','#D24A36']];
 const UNO=rr(0,-198,158,198,14),DUE=rr(-158,-188,158,188,14),TRE=rr(-158,-198,158,198,14),FA=rr(-102,-24,204,48,24);
 // un foglio con la sua fascia, in piedi su un angolo in basso (0,0); om = l'ombra di chi gli sta davanti, che resta sulla carta
 const fo=(x,y,a,D,h,t,te,om,poi='')=>{const s=sole(a,6,6),F=rr(-170,-h-10,340,56,0);return g(`translate(${x} ${y}) rotate(${a})`,vol(D,t,{luce:s,poi:p(F,T[te][1])+g(`translate(${-s[0]} ${-s[1]})`,dentro(D,p(F,T[te][0])))+om}),poi)};
 return svg('-10 -24 282 254',terra(130,222,114,9)+
  fo(216,218,16,TRE,198,['#7DBBFB','#4C8FDC'],'mare',g('rotate(-16) translate(-8 4) rotate(5)',p(DUE,T.mare[3],.3)))+
  fo(200,219,5,DUE,188,['#C3ACFF','#9478E0'],'viola','<g opacity=".3">'+g('rotate(-5) translate(-162 3) rotate(-7)',p(UNO,T.viola[3]),g('translate(79 -100)',p(FA,T.viola[3])))+'</g>')+
  fo(30,218,-7,UNO,198,'bianco','viola',g('translate(80 -93)',p(FA,T.bianco[3],.75)),ell([30,-193,13,2.6],T.viola[2])+p(rr(20,-184,70,13,6.5),'#fff')+righe([[20,-45,114],[20,-24,78]])+
   // la scala del rischio: sette luci, la quarta è accesa come un piccolo sole
   g('translate(79 -100)',vol(FA,'notte',{luce:[4,5],lampo:[-76,-18,13,2.4]})+SC.map((k,i)=>i===3?'':vol(el([-82,-61,-40,0,40,61,82][i],-1,9),k,{luce:[2.4,2.4]})).join('')+
    tr([-50,-90,-130,50,90,130].map(a=>{const q=a*Math.PI/180,c=Math.cos(q),s=Math.sin(q);return`M${f(35*c)} ${f(35*s-1)}L${f(42*c)} ${f(42*s-1)}`}).join(''),T.arancio[0],7)+
    p(el(0,-1,28.5),'#FFF0A6')+vol(el(0,-1,22.5),SC[3],{luce:[3.5,3.5],lampo:[-8,-12,6,3,-34]})+scritta(1,9,'4',30,T.arancio[3]))))};

// due cartellini uguali sullo stesso spago: la cinciallegra è la stessa, l'ultima barra no
A.etichetteGemelle=()=>{const TA=tondo([[-28,-24],[28,-24],[58,10],[58,156],[-58,156],[-58,10]],[13,13,14,15,15,14]),CO='M-3 -27C18 -27 32 -11 32 8C32 25 17 33 -2 33C-21 33 -32 23 -32 6C-32 -12 -21 -27 -3 -27Z';
 const cincia=g('translate(0 57) scale(1.04)',vol('M20 10L41 -7Q47 -10 47 -4L45 12Q44 17 39 18L22 24Z','notte',{luce:[1,3]}),vol(CO,'oro',{luce:[4,4],poi:p('M-40 -34H40V0C26 -9 10 -8 -2 -6C-14 -4 -26 -2 -40 2Z',T.notte[0])+ell([-9,-2,15,10.5],'#fff')}),
  p('M-29 -9L-40 -3Q-43 -1 -40 1L-28 5Z',T.arancio[1]),vol('M2 4C16 -5 33 -1 37 10Q38 14 34 16C22 23 6 20 2 4Z','azzurro',{luce:[2,3]}),occhio(-13,-11,.5));
 const una=(x,y,a,ult,om='')=>g(`translate(${x} ${y}) rotate(${a})`,vol(TA,'mare',{luce:sole(a,5,5),lampo:[-40,2,10,3.2,-48]}),vol(rr(-48,18,96,126,9),'bianco',{luce:sole(a,3,3)}),cincia,
  p([[-41,9],[-26,5],[-15,12],[3,5],[14,8]].map(([x,w])=>rr(x,102,w,31,2)).join(''),T.notte[0]),p(rr(29,102,13,31,2.5),ult),om,p(el(0,-3,12),T.mare[3]),p(el(0,-3,7),'#123E68'));
 const spago=d=>tr(d,T.iuta[3],8)+g('translate(-1 -1)',tr(d,T.iuta[0],4.6));
 return svg('-4 -28 258 256',terra(126,216,114,9)+una(74,56,8,T.notte[0],dentro(TA,g('rotate(-8) translate(99 10) rotate(-5)',p(TA,T.mare[3],.4))))+una(178,61,-5,T.corallo[0])+
  spago('M74 53C73 25 94 11 120 5M178 58C180 28 152 10 120 5')+spago('M120 5C95 -20 68 -11 77 4C84 15 104 11 120 5ZM120 5C138 -25 165 -23 161 -7C157 5 137 8 120 5Z')+spago('M120 5L109 32M120 5L138 28')+g('rotate(-8 120 5)',vol(rr(111,-4,18,18,7),'iuta',{luce:[3,3]})))};

// una moneta da un euro che si apre come una scatolina: dentro c'è un dollaro
A.moneteDueValute=()=>{const O=['#B0780F','#DE9A1E','#FFCF3F'],RAME=['#DD8A3C','#94501B','#FFC58A'];
 const guscio=(r,fondo,muro)=>ell([r*.1,r*.075,r],O[0])+ell([0,0,r],O[1])+ell([-r*.04,-r*.04,r*.93],O[2])+ell([0,0,r*.79],muro)+dentro(el(0,0,r*.79),ell([r*.075,r*.075,r*.79],fondo));
 const gancio=(x,y,q)=>g(`translate(${x} ${y}) rotate(-60)`,vol(rr(-13,q,26,18,8),RAME,{luce:sole(-60,4,4)}));
 return svg('-36 -2 280 242',terra(150,229,92,9)+gancio(-15.5,49.3,-12)+
  // il coperchio, girato verso di noi
  g('translate(31.4 76.3)',g('rotate(30) scale(.8 1) rotate(-30)',guscio(77,O[2],O[0]),g('translate(6 1) scale(8.7)',euro('#B0700E',1.55)),tr(spicchio(70,200,244),'#FFF4C2',8)))+
  g('translate(152 146)',guscio(82,'#C4841A','#8F5A0A'),tr(spicchio(74,262,296),'#FFF4C2',7),g('translate(-2 -2)',ell([7,7,57],'#8F5A0A'),
   g('scale(6.8)',ell([1.1,.8,8.4],T.menta[3]),ell([0,0,8.4],T.menta[1]),ell([-.45,-.45,7.5],T.menta[0]),tr(el(0,0,6.3),'#45C298',.8),dollaro('#17694D',1.5),tr('M-5.9 -3.4C-4.9 -5.4 -3.2 -6.5 -1.3 -6.9','#D3FBEC',1.2))))+
  // la cerniera di rame, tre dita incastrate, e la linguetta per chiuderla
  g('translate(80 104.5) rotate(-60)',[[-32,-10,22,20],[10,-10,22,20],[-12,-13,24,26]].map(q=>vol(rr(...q,5.5),RAME,{luce:sole(-60,4.5,4.5)})).join(''))+gancio(219.5,185,-6))};

// il listino del bar, appeso un po' storto: il caffè a zero euro in grande, il costo vero piccolo piccolo sotto la lente
A.listino=()=>{const F=rr(6,58,214,176,18),L=rr(20,72,186,148,9),LE=el(0,0,46),o=(x,y)=>sole(-64,x,y),storto=(...x)=>g('translate(-3 -6) rotate(-3 113 28)',...x);
 const ferro=d=>tr(d,T.acciaio[3],11)+g('translate(-1.2 -1.2)',tr(d,T.acciaio[0],6.5)),om=g('rotate(3 113 28) translate(177 196)',p(LE,T.notte[3],.5));
 return svg('-6 -11 268 255',terra(128,234,122,9)+
  // il gancio: lo spago passa dentro la curva, davanti al gambo e dietro la punta
  g('translate(-3 -6)',vol(rr(89,-1,30,32,12),'corallo',{luce:[4,4],lampo:[98,5,5,2.4,-20]}),ferro('M104 11V26C104 42 122 42 122 26V23'))+storto(tr('M34 68L113 29L192 68',T.iuta[3],9),tr('M34 67L113 28L192 67',T.iuta[0],5.5))+g('translate(-3 -6)',ferro('M113 38C119 37 122 32 122 23'))+
  storto(vol(F,'legno',{luce:[6,6],lampo:[46,65,22,3],poi:om}),vol(L,'notte',{luce:[-5,-5],poi:om}),
   // la prima riga: una tazzina, zero euro
   g('translate(61 135) scale(.96)',tr('M-11 -39C-15 -44 -7 -48 -11 -53M4 -39C0 -44 8 -48 4 -53','#fff',5.5),tr('M16 -22C35 -28 36 -5 12 -6',T.menta[1],8),vol('M-24 -31H17Q20 -31 20 -28C19 -10 13 0 4 0H-11C-20 0 -26 -10 -27 -28Q-27 -31 -24 -31Z','menta',{luce:[5,2],lampo:[-18,-20,2.6,6,-12]}),p(rr(-33,-2,59,8,4),'#fff')),
   tr(el(119,111,13.5,23),'#fff',11.5),g('translate(175 111) scale(5.2)',euro('#fff',1.9)),
   tr('M39 154H146',T.notte[2],5).replace('/>',' stroke-dasharray=".1 10"/>'),righe([[41,183,12],[58,183,26],[89,183,15]],'#fff',6))+
  // la lente, con il manico appoggiato per terra: ingrandisce un meno e una moneta
  g('translate(168 183)',g('rotate(-64)',vol(rr(-13,52,26,46,12),'legno',{luce:o(4,5)}),vol(rr(-9,38,18,20,4),'oro',{luce:o(4,4)}),vol(rr(-16,47,32,14,6),'oro',{luce:o(4,4)})),
   vol(LE,'oro',{luce:[5,5],lampo:[-28,-28,10.5,3.8,-45]}),p(el(0,0,36),T.oro[3]),vol(el(0,0,34),'vetro',{luce:[-5,-4]}),p(rr(-26,-3.5,16,9.5,4.7),T.corallo[0]),moneta(9,1.5,16),tr('M-26 -11A28 28 0 0 1 -10 -26','#fff',5.5)))};

// il tasto dei giochi a premi, con le lucine: sta scendendo, da una parte è già dentro
A.tastoConferma=()=>{const AZ=['#6DB4F7','#3F88D8','#BADCFF'],BU=el(120,137,92,31);
 return svg('0 38 240 192',terra(120,218,114,10)+
  vol(rr(8,150,224,70,24),AZ,{luce:[9,7]})+vol('M50 100H190Q206 100 213 114L230 160Q237 181 215 181H25Q3 181 10 160L27 114Q34 100 50 100Z',['#97CAFD','#6DB4F7'],{luce:[0,4]})+
  [40,80,120,160,200].map((x,i)=>vol(el(x,200,8.5),i%2?'corallo':'luce',{luce:[2.4,2.4],lampo:[x-3,196.5,2.8,1.8,-30]})).join('')+
  p(BU,'#1F5596')+dentro('M-20 -40H260V137H213A93 32 0 0 1 27 137H-20Z',g('translate(0 7) rotate(-8 120 134)',vol('M34 98V134A86 31 0 0 0 206 134V98Z',['#F5AE2B','#D58A1A'],{luce:[14,0]}),vol('M34 98C34 20 206 20 206 98A86 34 0 0 1 34 98Z','oro',{luce:[4,5],lampo:[74,66,21,8.5,-32]}),
   g('translate(122 88) scale(1 .8)',tr('M-35 0L-10 27L39 -31',T.oro[2],20),g('translate(-1 -3.5)',tr('M-35 0L-10 27L39 -31',T.oro[3],20))))))};

// il rendiconto di fine anno: un foglio così lungo che in cima è ancora arrotolato
A.rendiconto=()=>{const F=rr(56,8,132,206,6),RO=rr(46,-10,152,27,13.5),TA='M10 158Q10 147 20 151L112 189Q122 193 132 189L224 151Q234 147 234 158V222Q234 238 218 238H26Q10 238 10 222Z',VE='#37B088',CO=T.corallo[0];
 const riga=(y,piu,w)=>{const k=piu?VE:CO;return tr(`M69 ${y}h16`+(piu?`M77 ${y-8}v16`:''),k,8)+p(rr(96,y-6.5,w,13,6.5),k)};
 return svg('0 -16 244 262',terra(122,236,113,9)+
  // l'interno della busta aperta
  p(tondo([[12,152],[122,80],[232,152],[232,200],[12,200]],[8,16,8,4,4]),T.viola[1])+p(tondo([[28,152],[122,94],[216,152],[216,200],[28,200]],[8,14,8,4,4]),T.viola[3])+
  g('rotate(4 122 214)',vol(F,'bianco',{luce:[6,0]}),su(RO,F,T.bianco[3],0,7,.8),vol(RO,'bianco',{luce:[0,7],poi:ell([190,3.5,8.5,14],T.bianco[1])+ell([190.5,3.5,3.6,6.5],T.bianco[3])}),
   riga(39,1,76),riga(63,0,38),riga(87,1,56),riga(111,0,26),vol(rr(64,127,113,25,12.5),'azzurro',{luce:[4,4]}),dentro(F,g('rotate(-4 122 214) translate(0 -7)',p(TA,T.bianco[3],.8))))+
  vol(TA,'viola',{luce:[5,5],lampo:[34,167,13,3.2,23]})+
  // chi la manda (la banca) e quando: il 31, l'ultimo giorno dell'anno
  p(tondo([[48,196],[73,208],[73,213],[23,213],[23,208]],2.5)+rr(29,213,8,8,1)+rr(44,213,8,8,1)+rr(59,213,8,8,1)+rr(23,219,50,6.5,3),T.viola[2])+
  g('rotate(5 196 202)',p(rr(177,184,42,42,8),T.viola[1]),vol(rr(174,181,42,42,8),'bianco',{luce:[3,3],poi:p(rr(170,176,50,16,0),T.corallo[0])}),scritta(195,217.5,'31',30,T.notte[0]),tr('M185 187V177M204 187V177',T.acciaio[3],7.5),tr('M184.5 186V176.5M203.5 186V176.5',T.acciaio[2],4.4)))};
export {A};
