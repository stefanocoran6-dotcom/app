// I palazzi, terza parte. Terra a y=300, centro a x=150. c = i colori del capitolo, già in tre tinte: muro, tetto, altro, oro.
import {T,R,rr,el,arco,tondo,curva,onde,p,tr,ell,g,dentro,vol,su,fino,disco,finestra,porta,tendina,tegole,bandierina,comignolo,fumo,vaso,cespuglio,albero,fiore,foglia,lampione,mesci,occhio} from './mano.js';
export const P={};
const chiaro=(t,q=.5)=>[mesci(t[0],'#ffffff',q),mesci(t[1],'#ffffff',q*.6),'#ffffff',t[3]]; // la stessa tinta, più vicina al bianco

// pezzi solo di qui
const mezza=(x,y,a,b)=>`M${x-a} ${y}C${x-a} ${y-b*.62} ${x-a*.6} ${y-b} ${x} ${y-b}C${x+a*.6} ${y-b} ${x+a} ${y-b*.62} ${x+a} ${y}Z`; // una cupola: larga 2a, alta b, poggia su y
const piccione=(x,y,s=1)=>g(`translate(${x} ${y}) scale(${s})`,tr('M-2 -3V0M4 -3V0',T.arancio[3],2.4),vol('M-22 -20C-14 -20 -10 -25 -4 -25C-4 -34 10 -37 14 -28L20 -25L14 -23C14 -8 6 -2 -4 -3C-12 -4 -14 -12 -22 -20Z','bianco',{luce:[3,3]}),p('M13 -29L22 -25L13 -23Z',T.arancio[0]),ell([8,-28.5,1.9],T.notte[1]));
const stella=(x,y,r,k,a=0)=>g(`translate(${x} ${y}) rotate(${a})`,p(tondo(Array.from({length:8},(_,i)=>{const q=i*Math.PI/4,z=i%2?r*.42:r;return[Math.sin(q)*z,-Math.cos(q)*z]}),r*.16),k)); // una stellina a quattro punte

P.cupola=c=>{const A=rr(12,204,276,96,7),B=rr(88,150,124,150,7),D=mezza(150,128,75,92),TA=rr(82,122,136,34,6);
  return{box:[-4,-26,308,338],terra:[150,300,152,11],d:
    bandierina(150,14,36,c.oro)+
    // la lanterna
    vol(mezza(150,22,15,17),c.oro,{luce:[4,4]})+vol(rr(137,20,26,24,4),'bianco',{luce:[5,0]})+vol(arco(144,25,12,17),'luce',{luce:[3,2]})+
    vol(TA,c.muro,{luce:[12,0]})+
    vol(D,c.tetto,{luce:[11,5],lampo:[107,72,7,20,32],poi:tr('M150 34C130 58 119 90 117 132M150 34C170 58 181 90 183 132',c.tetto[3],4,.75)})+
    vol(rr(128,36,44,12,6),'avorio',{luce:[4,4]})+
    // le ali con gli archi
    vol(A,c.muro,{luce:[10,0]})+[24,232].map(x=>finestra(x,232,44,66,{arcata:true,chi:[A,c.muro]})).join('')+
    vol(rr(2,194,296,17,7),'avorio',{luce:[5,6]})+
    su(B,A,c.muro,8,0,.5)+vol(B,chiaro(c.muro),{luce:[13,0]})+su(rr(76,146,148,16,8),B,c.muro,2,11,.5)+
    vol(rr(68,121,164,16,8),'avorio',{luce:[5,6]})+vol(rr(82,142,136,14,7),'avorio',{luce:[5,5]})+
    disco(150,198,34,c.oro)+porta(126,246,48,54,'notte',{chi:[B,c.muro],due:true})+
    vol(rr(104,291,92,11,5.5),'avorio',{luce:[4,4]})+piccione(40,194,1)+
    cespuglio(84,300,13)+cespuglio(216,300,13),insegna:[150,198,34]}};

P.officina=c=>{const M=rr(12,116,276,184,8),V=rr(112,170,156,130,8),ruota=(x,y)=>vol(rr(x-33,y-22,66,22,11),'notte',{luce:[4,6],lampo:[x-14,y-17,9,2]})+fino(tr(`M${x-14} ${y-6}h4M${x} ${y-6}h4M${x+14} ${y-6}h4`,T.notte[3],3));
  // la chiave inglese gigante, sdraiata sul tetto
  const chiave='M-112 -9C-98 -30 -66 -28 -56 -11H58C64 -30 88 -38 106 -27L86 -14V10L108 22C90 34 66 30 58 11H-56C-66 28 -98 30 -112 9L-92 6V-6Z';
  return{box:[-2,0,304,312],terra:[150,300,148,11],insegna:[62,176,33],d:
    vol(rr(82,72,14,40,4),'notte',{luce:[4,0]})+vol(rr(206,60,14,52,4),'notte',{luce:[4,0]})+
    g('translate(150 60) rotate(-13)',vol(chiave,'acciaio',{luce:[1,7],lampo:[-10,-6,38,2.6]}),p(rr(-40,-3,80,7,3.500),T.acciaio[1]))+
    vol(M,c.muro,{luce:[12,0]})+su(rr(2,104,296,30,8),M,c.muro,2,10,.5)+vol(rr(2,104,296,30,10),c.tetto,{luce:[5,8],lampo:[50,112,24,3]})+
    // il garage: buio, il muso dell'auto, la saracinesca a metà
    su(rr(104,160,172,140,8),M,c.muro,5,3,.5)+vol(rr(104,160,172,142,8),'bianco',{luce:[6,5]})+p(rr(114,170,152,132,5),T.notte[1])+
    dentro(rr(114,170,152,130,5),
      vol(rr(132,278,28,26,7),'bruno',{luce:[4,0]}),vol(rr(220,278,28,26,7),'bruno',{luce:[4,0]}),
      vol('M140 252L150 206H230L240 252Z','corallo',{luce:[4,0]}),vol('M150 250L158 208H222L230 250Z','vetro',{luce:[7,0]}),
      vol(rr(122,238,136,46,20),'corallo',{luce:[5,8],lampo:[156,244,20,3]}),
      vol(rr(166,256,48,14,7),'notte',{luce:[0,-4]}),vol(rr(118,276,144,13,6.500),'acciaio',{luce:[4,4]})+
      [144,236].map(x=>vol(el(x,259,13),'luce',{luce:[3,3],lampo:[x-4,254,4,2.4,-30]})).join(''),
      p(rr(110,168,160,54,3),T.notte[3],.55))+
    vol(rr(114,166,152,46,4),'bianco',{luce:[0,7]})+fino(tr('M118 178H262M118 191H262',T.bianco[3],3))+vol(rr(110,206,160,12,6),c.oro,{luce:[4,5]})+
    vol(rr(100,154,180,16,7),'avorio',{luce:[5,6]})+
    disco(62,176,33,c.oro)+ruota(58,300)+ruota(64,279)+ruota(56,258)}};

P.edicola=c=>{const B=rr(84,150,132,150,6),rivista=(x,y,k,f)=>vol(rr(x,y,26,32,4),k,{luce:[3,3]})+fino(f(x,y,k));
  const a=(x,y)=>ell([x+13,y+13,6.500],'#fff')+tr(`M${x+7} ${y+25}h12`,'#fff',3),b=(x,y)=>p(`M${x+4} ${y+20}l7 -9l5 5l3 -3l4 7Z`,'#fff')+tr(`M${x+7} ${y+26}h12`,'#fff',3),d=(x,y)=>tr(`M${x+7} ${y+9}h12`,'#fff',4)+p(rr(x+7,y+15,12,10,2),'#fff');
  const anta=(x,v)=>{const Q=rr(x,176,72,108,6);return vol(Q,'legno',{luce:[5,5]})+p(rr(x+6,182,60,94,4),T.legno[3])+v.map(([k,f],i)=>rivista(x+8+(i%2)*30,186+Math.floor(i/2)*46,k,f)).join('')+[216,262].map(y=>vol(rr(x+3,y,66,9,4),'legno',{luce:[3,4]})).join('')};
  const pacco=(x,y,w,n)=>R(n,i=>vol(rr(x+(i%2)*3,y-(i+1)*10,w,11,4),'bianco',{luce:[2,4]}))+tr(`M${x+w*.24} ${y-n*10+1}V${y-2}M${x+w*.8} ${y-n*10+1}V${y-2}`,T.corallo[1],5);
  // il gatto che dorme sui giornali
  const gatto=(x,y)=>g(`translate(${x} ${y})`,vol('M-28 0C-32 -18 -14 -28 4 -26C22 -25 32 -14 28 0Z','arancio',{luce:[4,4]}),fino(tr('M2 -25l2 7M12 -24l0 7M21 -20l-2 6',T.arancio[1],3.500)),tr('M26 -3C14 2 4 0 -4 -3',T.arancio[1],8),vol('M-34 -9L-34 -25L-26 -20H-17L-9 -25V-9C-9 0 -34 0 -34 -9Z','arancio',{luce:[3,3]}),fino(tr('M-29 -10q2.500 2.500 5 0M-19 -10q2.500 2.500 5 0',T.arancio[3],2)));
  return{box:[10,-4,280,316],terra:[150,300,140,10],insegna:[150,42,36],d:
    vol(rr(140,76,20,24,4),'notte',{luce:[5,0]})+
    vol(rr(24,276,8,24,3),'legno',{luce:[3,0]})+vol(rr(268,276,8,24,3),'legno',{luce:[3,0]})+
    vol(B,c.muro,{luce:[10,0]})+anta(16,[[T.corallo,a],[T.azzurro,b],[T.menta,d],[T.viola,a]])+anta(212,[[T.oro,b],[T.rosa,a],[T.azzurro,d],[T.corallo,b]])+
    // lo sportello acceso e il banco
    su(rr(40,130,220,46,12),B,c.muro,2,8,.5)+p(rr(96,160,108,74,5),T.notte[1])+p(rr(102,186,96,48,4),T.notte[0])+
    [[106,T.viola,b],[137,T.corallo,d],[168,T.menta,a]].map(([x,k,f])=>rivista(x,206,k,f)).join('')+
    vol(rr(82,232,136,15,7),'legno',{luce:[5,6]})+fino(p(rr(106,258,88,30,6),c.muro[1])+p(rr(110,262,84,26,5),c.muro[0]))+
    // la tenda e il tettuccio a campana
    tendina(34,126,232,44,9,c.tetto)+
    vol('M70 128C104 122 112 106 120 92Q122 86 130 86H170Q178 86 180 92C188 106 196 122 230 128Z',c.tetto,{luce:[7,6],lampo:[126,102,4,11,24]})+vol(rr(26,118,248,16,8),'avorio',{luce:[5,6]})+
    disco(150,42,36,c.oro)+pacco(176,300,66,3)+gatto(209,271)}};

// un'onda che si arriccia: x = il bordo a sinistra
const onda=(x,y,s)=>g(`translate(${x} ${y}) scale(${s})`,vol('M0 0C0 -30 26 -42 44 -28C32 -28 32 -16 44 -12C54 -9 64 -16 70 -20C80 -12 94 -8 104 0Z','mare',{luce:[4,5]}),tr('M10 -20C15 -32 31 -35 41 -30',T.vetro[0],6));
P.isola=c=>{const M=rr(72,106,140,104,5),TP='M142 34C160 34 166 44 176 58L236 118C242 126 238 136 228 134H56C46 136 42 126 48 118L108 58C118 44 124 34 142 34Z',palo=(x,h=80)=>vol(rr(x,h===80?212:212,13,80,4),'legno',{luce:[5,0]});
  return{box:[-22,8,352,304],terra:[152,300,170,10],insegna:[113,168,33],d:
    // la palma dietro
    g('translate(13 0)',tr('M262 292C276 220 272 150 250 84',T.legno[1],19)+tr('M259 290C272 220 268 150 247 84',T.legno[0],11)+fino(tr('M262 250l14 4M266 216l13 1M266 182l13 -2M262 150l12 -4M256 120l11 -5',T.legno[1],3.500))+
    [[4,56],[118,62],[-118,58],[58,68],[-58,64]].map(([a,l])=>g(`translate(250 84) rotate(${a})`,vol(`M-6 4C-26 -20 -20 -52 8 -${l}C12 -44 20 -18 6 4Z`,'verde',{luce:a<0?[-6,3]:[7,3]}))).join('')+[[242,92],[258,94]].map(([x,y])=>vol(el(x,y,9),'bruno',{luce:[3,3]})).join(''))+
    // sabbia, pali, scaletta
    vol('M6 300C14 280 60 276 150 276C240 276 294 280 316 300Z','iuta',{luce:[0,-6]})+
    [66,118,206].map(x=>palo(x)).join('')+tr('M80 246L118 222M130 246L206 226',T.legno[1],6)+
    vol(M,c.muro,{luce:[12,0]})+fino(tr('M74 146H210M74 176H210',c.muro[1],3))+
    porta(163,146,38,62,'menta',{chi:[M,c.muro],oblo:true})+
    vol(rr(52,206,180,14,7),'legno',{luce:[5,6]})+tr('M168 222L162 290M198 222L204 290',T.legno[1],7)+tr('M166 240H200M165 258H202M164 276H203',T.legno[0],7)+
    // il tetto di paglia, a due strati
    su(TP,M,c.muro,2,0,.5)+g('translate(0 -13)',R(10,i=>vol(el(60+i*18.200,134,11,12),'sabbia',{luce:[3,4]}))+vol(TP,'sabbia',{luce:[8,8],lampo:[96,82,24,5,-44],poi:tr(tegole(50,106,10,19,11)+tegole(88,72,6,19,11),T.sabbia[3],4,.7)})+vol(rr(114,28,56,17,8.500),'legno',{luce:[4,5]}))+disco(113,168,33,c.oro)+
    // la tavola da surf e le onde
    g('translate(34 230) rotate(-10)',vol('M0 -78C22 -52 24 34 8 66H-8C-24 34 -22 -52 0 -78Z',c.tetto,{luce:[7,3],poi:tr('M0 -80V70','#FFFFFF',7)}))+
    onda(-16,300,1.15)+onda(14,300,.8)}};

P.planetario=c=>{const S=el(150,108,96),AN='rotate(-14 150 122)',B=tondo([[88,206],[212,206],[236,300],[64,300]],[10,10,6,6]);
  const cratere=(x,y,a,b)=>vol(el(x,y,a,b),[c.tetto[1],c.tetto[3],c.tetto[1]],{luce:[-2.500,-3]});
  const giro=q=>g(AN,q?tr('M8 122A142 34 0 0 0 292 122',c.oro[1],17)+tr('M7 119A142 34 0 0 0 290 120',c.oro[0],11):tr('M8 122A142 34 0 0 1 292 122',c.oro[1],15)); // l'anello: prima dietro, poi davanti
  return{box:[-4,-2,308,314],terra:[150,300,112,10],insegna:[150,94,37],d:
    giro(0)+stella(36,44,15,'#FFFFFF')+stella(268,190,12,'#FFFFFF',10)+
    vol(B,c.muro,{luce:[12,0]})+su(S,B,c.muro,2,14,.55)+
    vol(rr(78,190,144,20,10),'avorio',{luce:[5,6]})+
    vol(S,c.tetto,{luce:[138,96,88,88],lampo:[86,56,24,9,-42]})+cratere(214,72,11,9)+cratere(92,118,9,7)+cratere(196,34,7,5.500)+
    dentro(S,g(AN,tr('M8 136A142 34 0 0 0 292 136',c.tetto[3],12,.45)))+
    disco(150,94,37,c.oro)+giro(1)+
    finestra(84,238,26,30,{chi:[B,c.muro]})+finestra(190,238,26,30,{chi:[B,c.muro]})+
    porta(127,236,46,64,'notte',{chi:[B,c.muro],oblo:true})+vol(rr(106,290,88,12,6),'avorio',{luce:[4,5]})}};

const gallina=(x,y,s=1)=>g(`translate(${x} ${y}) scale(${s})`,tr('M-4 -4V2M5 -4V2',T.arancio[1],3.500),ell([16,-41,4.500],T.corallo[0])+ell([10,-42,4.500],T.corallo[0])+ell([21,-37,4],T.corallo[1]),vol('M-28 -32C-22 -24 -10 -20 0 -26C4 -34 8 -40 15 -39C24 -38 26 -30 24 -22C24 -8 12 0 0 0C-18 0 -30 -12 -28 -32Z','bianco',{luce:[4,4]}),p('M23 -32L33 -27L23 -23Z',T.arancio[0]),ell([24,-19,3.500,5],T.corallo[0]),ell([17,-29,2.400],T.notte[1]),tr('M-14 -14C-8 -8 2 -8 6 -16',T.bianco[3],3));
P.granaio=c=>{const W='M92 300V158L118 96L184 52L250 96L276 158V300Z',W2=tondo([[92,302],[92,156],[116,98],[184,54],[252,98],[276,156],[276,302]],[2,8,8,8,8,8,2]),SI=rr(20,92,74,208,6),FI='M80 162L106 92L184 42L262 92L288 162';
  const anta=x=>vol(rr(x,206,46,94,3),c.tetto,{luce:[5,4]})+tr(`M${x+6} 213H${x+40}V294H${x+6}ZM${x+6} 213L${x+40} 294M${x+40} 213L${x+6} 294`,'#FFFFFF',6);
  return{box:[2,24,324,288],terra:[162,300,158,11],insegna:[184,122,35],d:
    // il silo
    vol(SI,'acciaio',{luce:[16,0]})+tr('M22 136H92M22 180H92M22 224H92',T.acciaio[1],4)+vol('M12 98C12 62 34 44 57 44C80 44 102 62 102 98Z',c.muro,{luce:[8,5],lampo:[36,68,10,5,-40]})+vol(rr(8,90,98,13,6.500),'avorio',{luce:[4,5]})+
    su(W2,SI,'acciaio',-10,0,.5)+
    vol(W2,c.tetto,{luce:[13,0]})+fino(tr('M112 170V296M256 170V296',c.tetto[1],3.500))+su(FI+'L276 176L250 108L184 64L118 108L92 176Z',W2,c.tetto,3,10,.5)+
    // il tetto spezzato
    tr(FI,c.muro[1],20)+tr('M78 159L104 89L183 38.500L260 89L285 157',c.muro[0],14)+
    disco(184,122,35,c.oro)+
    vol(rr(128,194,112,108,5),'bianco',{luce:[5,5]})+anta(137)+anta(185)+
    // la balla di fieno e la gallina
    vol(el(286,270,31),'sabbia',{luce:[5,5]})+tr('M286 270C290 262 300 268 296 277C290 290 270 284 271 268C273 250 298 246 306 264',T.sabbia[1],4.500)+gallina(286,240)}};

P.torrione=c=>{const B='M92 294L101 134H199L208 294Q150 306 92 294Z',A='M80 92H220V138Q220 149 210 153L196 160H104L90 153Q80 149 80 138Z',CO='M150 -4C163 30 200 66 236 88Q243 101 228 103C180 110 120 110 72 103Q57 101 64 88C100 66 137 30 150 -4Z',BA=rr(110,244,80,11,5.500);
  const sassi=k=>k.map(([x,y,w])=>p(rr(x,y,w,10,5),c.muro[1])).join('');
  return{box:[50,-36,216,348],terra:[150,300,98,11],insegna:[150,135,34],d:
    bandierina(150,2,32,c.oro)+
    // la torretta appesa
    vol('M200 170H248V212Q246 226 222 242Q204 230 200 214Z',c.muro,{luce:[10,0]})+finestra(217,184,19,27,{arcata:true,croce:false})+vol('M226 112C232 138 248 156 261 167Q264 177 253 178H196Q188 177 191 167C205 156 220 138 226 112Z',c.tetto,{luce:[6,4]})+vol(el(226,111,6),'oro',{luce:[1.500,1.500]})+
    vol(B,c.muro,{luce:[19,0]})+su(A,B,c.muro,0,12,.5)+vol(A,c.muro,{luce:[14,0]})+su(CO,A,c.muro,2,11,.5)+
    fino(sassi([[108,184,20],[172,274,18],[166,264,14],[176,196,14]]))+
    vol(CO,c.tetto,{luce:[13,4],lampo:[120,54,5,19,42],poi:tr(tegole(54,82,10,20,10)+tegole(90,54,6,20,10)+tegole(110,26,4,20,10),c.tetto[1],3.800)})+
    disco(150,135,34,c.oro)+
    porta(130,258,40,42,'legno',{chi:[B,c.muro]})+
    // il balconcino
    finestra(131,190,38,54,{arcata:true,chi:[B,c.muro],croce:false})+su(BA,B,c.muro,2,8,.5)+vol(BA,'avorio',{luce:[4,4]})+[115,131,147,163,179].map(x=>vol(rr(x,224,7,22,3),'avorio',{luce:[2.500,0]})).join('')+vol(rr(109,217,82,10,5),'avorio',{luce:[4,3]})+
    // l'edera che si arrampica fin sotto il tetto
    vol(el(100,286,18)+el(84,290,13)+el(118,293,10)+el(94,264,13)+el(102,246,11)+el(94,230,9.500)+el(102,214,9)+el(96,198,8)+el(103,184,7)+el(97,171,6)+el(90,159,5),'verde',{luce:[4,4]})+[[98,272],[88,288],[108,290],[99,240],[97,208]].map(([x,y],i)=>fiore(x,y,['#FF9DC0','#FFFFFF'][i%2],4.500)).join('')+
    vol(rr(118,293,64,10,5),'avorio',{luce:[4,3]})}};

P.acquario=c=>{const V='M46 78H254C278 118 280 200 258 246H42C20 200 22 118 46 78Z',C='M150 -6C176 -14 196 2 200 14C222 12 236 30 230 46C228 58 216 66 206 72H94C84 66 72 58 70 46C64 30 78 12 100 14C104 2 124 -14 150 -6Z';
  const pesce=(x,y,s,t,v=1)=>g(`translate(${x} ${y}) scale(${s*v} ${s})`,vol('M-16 0L-34 -14Q-30 0 -34 14Z',t,{luce:[3*v,3]}),vol('M-22 0C-14 -18 14 -20 26 0C14 20 -14 18 -22 0Z',t,{luce:[4*v,4]}),tr('M-2 -11Q4 0 -2 11','#FFFFFF',5),occhio(14,-3,.42));
  const alga=(x,h,t)=>tr(`M${x} 240C${x-14} ${240-h*.3} ${x+14} ${240-h*.6} ${x} ${240-h}`,T.verde[1],13)+tr(`M${x-2} 240C${x-16} ${240-h*.3} ${x+12} ${240-h*.6} ${x-2} ${240-h}`,T.verde[0],7);
  return{box:[0,-12,300,324],terra:[150,300,146,10],insegna:[150,152,37],d:
    vol(V,'vetro',{luce:[8,0],poi:
      p(onde(10,300,100,36,7,260),T.mare[0])+p(onde(-8,300,109,36,7,260),mesci(T.mare[0],T.mare[1],.35))+
      p('M40 250V232C70 216 96 234 130 230C170 224 220 218 262 234V250Z',T.sabbia[0])+alga(62,72)+alga(84,44)+alga(236,88)+
      pesce(78,142,.95,'arancio')+pesce(222,130,.8,'rosa',-1)+pesce(206,206,.95,'oro',-1)+
      fino([[106,196,5],[116,120,4],[232,168,5],[182,226,4]].map(([x,y,r])=>ell([x,y,r],'#DDF3FF')).join(''))})+
    tr('M46 118C38 150 38 180 44 206','#FFFFFF',7)+
    disco(150,152,37,c.oro)+
    // la stella marina attaccata al vetro
    g('translate(118 224) rotate(-12)',vol(tondo(Array.from({length:10},(_,i)=>{const q=i*Math.PI/5,z=i%2?8:18;return[Math.sin(q)*z,-Math.cos(q)*z]}),5),'corallo',{luce:[2.500,2.500]}))+
    // base e tetto a conchiglia
    vol(rr(24,240,252,60,9),c.muro,{luce:[10,0]})+vol(rr(12,234,276,18,9),'avorio',{luce:[5,6]})+
    porta(128,256,44,44,'viola',{chi:[rr(24,240,252,60,9),c.muro],due:true})+[72,228].map(x=>vol(el(x,276,14),'bianco',{luce:[3,3]})+vol(el(x,276,9),'luce',{luce:[3,3]})).join('')+
    vol(C,c.tetto,{luce:[140,34,78,56],lampo:[96,30,14,6,-35],poi:tr('M150 80V8M138 80L112 20M162 80L188 20M124 80L82 42M176 80L218 42',c.tetto[1],5)})+vol(rr(26,64,248,20,10),'avorio',{luce:[5,6]})}};

/* ---- i sette posti speciali: i colori sono i loro ---- */
const ingranaggio=(x,y,r,n,t,a=0)=>g(`translate(${x} ${y}) rotate(${a})`,vol(R(n,i=>{const q=i*2*Math.PI/n,u=(z,w)=>`${(Math.cos(q+w)*z).toFixed(1)} ${(Math.sin(q+w)*z).toFixed(1)}`;return`M${u(r*.7,-.3)}L${u(r*1.24,-.17)}L${u(r*1.24,.17)}L${u(r*.7,.3)}Z`})+el(0,0,r),t,{luce:[r*.12,r*.12]}),ell([0,0,r*.36],T.notte[1]));

P.torre=()=>{const F=rr(106,176,88,124,5),K=rr(92,86,116,98,8),TE='M150 -26C158 6 186 26 212 36Q220 42 216 50Q214 54 206 54H94Q86 54 84 50Q80 42 88 36C114 26 142 6 150 -26Z';
  return{box:[42,-38,216,350],terra:[150,300,96,10],d:
    // la cella con la campana
    vol(rr(104,44,14,44,4),'bianco',{luce:[5,0]})+vol(rr(182,44,14,44,4),'bianco',{luce:[5,0]})+p(rr(116,50,68,34,2),T.vino[1])+
    ell([150,79,4.500],T.oro[1])+vol('M150 48C163 48 163 60 166 68L171 75H129L134 68C137 60 137 48 150 48Z','oro',{luce:[4,2]})+
    vol(TE,'corallo',{luce:[10,5],lampo:[122,24,16,4.500,-36],poi:tr(tegole(86,34,7,20,10)+tegole(110,12,4,20,10),T.corallo[1],3.600)})+vol(el(150,-27,8),'oro',{luce:[2.500,2.500]})+
    vol(F,'crema',{luce:[13,0]})+su(K,F,'crema',0,12,.55)+
    // il quadrante
    vol(K,'viola',{luce:[11,0]})+su(rr(84,80,132,15,7),K,'viola',2,8,.5)+vol(rr(84,80,132,15,7),'avorio',{luce:[5,5]})+vol(rr(86,174,128,15,7),'avorio',{luce:[5,5]})+
    su(el(150,135,40),K,'viola',4,3,.5)+vol(el(150,135,40),'oro',{luce:[4,4]})+vol(el(150,135,33),'bianco',{luce:[3,3]})+[0,90,180,270].map(a=>g(`rotate(${a} 150 135)`,p(rr(147.500,105,5,9,2.500),T.notte[0]))).join('')+fino([30,60,120,150,210,240,300,330].map(a=>g(`rotate(${a} 150 135)`,ell([150,109,2.200],T.notte[0]))).join(''))+
    tr('M150 135V114',T.notte[0],6)+tr('M150 135L164 143',T.notte[0],7)+ell([150,135,5],T.corallo[0])+
    // la finestra sugli ingranaggi
    su(rr(117,196,66,46,12),F,'crema',4,4,.6)+vol(rr(117,196,66,46,12),'legno',{luce:[4,4]})+p(rr(123,202,54,34,8),T.notte[0])+dentro(rr(123,202,54,34,8),ingranaggio(139,221,13,8,'oro'),ingranaggio(167,214,10,7,'corallo',12))+
    porta(131,250,38,50,'menta',{chi:[F,'crema']})+vol(rr(114,292,72,11,5.500),'avorio',{luce:[4,4]})+
    cespuglio(84,300,18)+cespuglio(212,300,14)+lampione(236,300,76)}};

P.bottega=()=>{const M=rr(24,96,252,204,7),VE=rr(40,170,140,84,6),IN='M22 112V84Q22 74 32 74H84C92 74 94 66 98 58C106 34 126 24 150 24C174 24 194 34 202 58C206 66 208 74 216 74H268Q278 74 278 84V112Z';
  const cassa=(x,y,k,n=4,w=58)=>R(n,i=>vol(el(x+10+i*((w-20)/(n-1)),y-3-(i%2)*7,10),k,{luce:[3,3],lampo:[x+7+i*((w-20)/(n-1)),y-8-(i%2)*7,3,1.800,-30]}))+vol(rr(x,y,w,28,5),'legno',{luce:[6,5]})+fino(tr(`M${x+7} ${y+15}H${x+w-9}`,T.legno[1],3));
  const pane=(x,y,a)=>g(`translate(${x} ${y}) rotate(${a})`,vol(rr(-7,-52,14,56,7),'mattone',{luce:[3,2]}),fino(tr('M-3 -40l6 4M-3 -28l6 4M-3 -16l6 4',T.crema[0],3)));
  return{box:[-6,14,312,298],terra:[150,300,150,10],d:
    vol(M,'corallo',{luce:[11,0]})+su(IN,M,'corallo',2,8,.5)+vol(IN,'avorio',{luce:[4,5]})+
    // la mela sull'insegna
    vol('M150 50C156 42 176 42 176 62C176 80 162 90 150 86C138 90 124 80 124 62C124 42 144 42 150 50Z','corallo',{luce:[4,4],lampo:[136,56,4,7,20]})+tr('M150 51C150 44 151 41 154 38',T.legno[1],4)+foglia(153,46,18,66)+
    // la vetrina: pane e frutta
    su(rr(20,120,260,40,8),M,'corallo',2,16,.5)+su(rr(34,164,152,96,9),M,'corallo',4,4,.6)+vol(rr(34,164,152,96,9),'bianco',{luce:[5,5]})+vol(VE,'luce',{luce:[-3,-9]})+
    vol(rr(46,222,34,34,5),'legno',{luce:[4,0]})+pane(54,234,-14)+pane(64,232,2)+pane(74,234,15)+vol(rr(44,226,40,30,5),'legno',{luce:[5,4]})+
    [[104,243],[122,243],[113,230]].map(([x,y])=>vol(el(x,y,10.500),'arancio',{luce:[3,3],lampo:[x-3,y-5,3,1.800,-30]})).join('')+vol(el(156,236,20,15),'mattone',{luce:[4,4]})+fino(tr('M146 230l5 9M156 227l5 9M166 229l4 8',T.crema[0],3.500))+
    vol(rr(32,250,156,14,7),'legno',{luce:[5,5]})+
    porta(204,184,56,116,'verde',{chi:[M,'corallo'],arcata:false})+vol(rr(218,204,28,42,5),'luce',{luce:[5,5],lampo:[227,213,5,2.500,-35]})+
    tendina(14,112,272,48,9,'verde')+vol(rr(8,102,284,16,8),'legno',{luce:[5,5]})+
    // il campanello della porta
    tr('M262 176H276V184',T.notte[0],5)+vol('M276 182C286 182 285 192 289 199H263C267 192 266 182 276 182Z','oro',{luce:[3,2]})+ell([276,201,3.500],T.oro[1])+
    cassa(12,272,T.arancio)+cassa(76,272,T.verde)+cassa(140,272,T.viola)+vol(rr(202,292,60,10,5),'avorio',{luce:[4,4]})+vaso(282,300,.72)}};

const sacchetto=(x,y)=>vol(`M${x-4} ${y-17}H${x+4}L${x+2} ${y-12}C${x+11} ${y-8} ${x+11} ${y} ${x+6} ${y}H${x-6}C${x-11} ${y} ${x-11} ${y-8} ${x-2} ${y-12}Z`,'iuta',{luce:[2,1.500]});
P.ufficio=()=>{const M=rr(50,58,146,242,8),V=rr(190,38,58,262,16),blu=['#4C9BEA','#2E72C4','#A3D0FF','#1D5296'];
  return{box:[20,-24,240,336],terra:[150,300,120,10],d:
    // il giardino sul tetto
    albero(84,52,66)+albero(150,52,52,'menta')+cespuglio(116,52,15)+cespuglio(178,52,12)+
    vol(M,blu,{luce:[12,0]})+
    [0,1,2].map(j=>[0,1,2].map(i=>finestra(66+i*41,78+j*56,28,34,{chi:[M,blu],spenta:(i+j*2)%4===3,croce:false})).join('')+vol(rr(44,120+j*56,156,11,5),'avorio',{luce:[4,4]})).join('')+
    vol(rr(40,46,168,20,8),'avorio',{luce:[5,6]})+
    // la porta a vetri con la pensilina, e i vasi
    porta(74,248,44,52,'notte',{chi:[M,blu],arcata:false,due:true})+finestra(138,254,38,30,{chi:[M,blu],croce:false,fiori:true})+vol(rr(62,238,68,13,6),'corallo',{luce:[4,4]})+
    // l'ascensore di vetro
    su(V,M,blu,-8,0,.45)+vol(V,'bianco',{luce:[5,5]})+vol(rr(197,46,44,254,11),'vetro',{luce:[9,0]})+tr('M211 50V296M227 50V296',T.vetro[3],3,.7)+
    vol(rr(200,132,38,54,6),'corallo',{luce:[4,4]})+vol(rr(206,139,26,32,4),'luce',{luce:[4,5]})+sacchetto(219,171)+
    [102,214,262].map(y=>vol(rr(192,y,54,8,4),'bianco',{luce:[3,3]})).join('')+tr('M204 62V92','#FFFFFF',5)+vol(rr(186,32,66,16,8),'avorio',{luce:[5,5]})+
    vol(rr(56,292,80,11,5.500),'avorio',{luce:[4,4]})+vaso(48,300,.86)}};

P.ponte=()=>{const Y=x=>172+66*((x-150)/146)**2,G=x=>Math.atan(132*(x-150)/146**2)*180/Math.PI,f1=x=>+x.toFixed(1),linea=(a,b,s,n=8)=>curva(Array.from({length:n+1},(_,i)=>{const x=a+(b-a)*i/n;return[x,Y(x)+s]}));
  const spalla=x=>vol(rr(x,232,58,68,7),'pietra',{luce:[8,0]})+fino(p(rr(x+8,254,18,9,4),T.pietra[1])+p(rr(x+26,274,18,9,4),T.pietra[1]))+vol(rr(x-5,222,68,17,8),'avorio',{luce:[4,5]});
  // il tavolato: una striscia di legno che segue l'arco, con le fessure tra un'asse e l'altra
  const assi=(a,b)=>tr(linea(a,b,-8),T.legno[1],21)+tr(linea(a,b,-11),T.legno[0],13)+tr([.18,.36,.54,.72,.9].map(q=>{const x=a+(b-a)*q,k=G(x)*Math.PI/180;return`M${f1(x+10*Math.sin(k))} ${f1(Y(x)-8-10*Math.cos(k))}L${f1(x-9*Math.sin(k))} ${f1(Y(x)-8+9*Math.cos(k))}`}).join(''),T.legno[3],3.500);
  const ringhiera=(a,b,q)=>tr(q.map(x=>`M${x} ${f1(Y(x)-14)}V${f1(Y(x)-46)}`).join(''),T.bianco[1],9)+tr(q.map(x=>`M${x-1.5} ${f1(Y(x)-14)}V${f1(Y(x)-46)}`).join(''),'#FFFFFF',5)+tr(linea(a,b,-46),T.corallo[1],13)+tr(linea(a,b,-48.500),T.corallo[0],7);
  return{box:[-28,-14,356,326],terra:[150,300,172,10],d:
    // la gru, dietro
    vol(rr(264,24,32,226,5),'oro',{luce:[9,0]})+tr('M270 74L290 100L270 126L290 152L270 178L290 204',T.oro[3],4.500)+
    tr('M280 16V-4L186 16',T.oro[1],6)+vol(rr(94,12,228,22,9),'oro',{luce:[4,6],lampo:[122,18,14,2.600]})+vol(rr(300,20,24,38,6),'notte',{luce:[5,4]})+vol(rr(246,24,52,44,10),'corallo',{luce:[6,6]})+vol(rr(253,32,27,23,5),'vetro',{luce:[5,5]})+
    // l'asse appesa che sta arrivando
    tr('M150 34V64M150 64L116 94M150 64L184 94',T.notte[0],4)+vol(el(150,64,7),'notte',{luce:[2,2]})+g('rotate(-5 150 100)',vol(rr(102,90,96,20,6),'legno',{luce:[5,6]}))+
    // il fiume e la barchetta
    vol(rr(-14,266,328,36,12),'mare',{luce:[0,-7]})+
    vol('M145 204L145 252H110C118 238 137 222 145 204Z','bianco',{luce:[4,3]})+vol('M153 212C167 224 178 238 182 252H153Z','oro',{luce:[4,3]})+tr('M149 202V262',T.legno[3],5.500)+vol('M102 256H194C192 276 182 288 168 288H126C112 288 104 274 102 256Z','corallo',{luce:[6,6]})+tr('M107 262H187','#FFFFFF',5)+
    p('M-14 300V289q12 -8 24 0t24 0t24 0t24 0t24 0t24 0t24 0t24 0t24 0t24 0t24 0t24 0t24 0t16 -2V300Q314 302 300 302H0Q-14 302 -14 300Z',T.mare[1])+tr('M210 277q7 -5 14 0t14 0M60 279q7 -5 14 0t14 0',T.mare[2],4)+
    // l'arco, le assi (al centro mancano), la ringhiera
    tr(linea(10,290,12),T.corallo[3],25)+tr(linea(10,290,10),T.corallo[1],21)+tr(linea(10,289,7),T.corallo[0],11)+
    assi(-2,100)+assi(200,302)+ringhiera(8,88,[14,51,88])+ringhiera(212,292,[212,249,286])+
    spalla(-22)+spalla(264)}};

P.casa=()=>{const M=rr(42,150,216,150,7),TE=tondo([[92,62],[232,62],[284,150],[278,166],[20,166],[20,150]],[14,16,10,8,8,10]),A=tondo([[46,300],[46,112],[98,54],[150,112],[150,300]],[3,6,8,6,3]);
  const scatola=(x,y,w,h)=>vol(rr(x,y-h,w,h,4),'iuta',{luce:[6,4]})+p(rr(x+w*.38,y-h,w*.2,h*.5,2),'#FFF1D6')+fino(tr(`M${x+5} ${y-h*.24}h${w*.3}`,T.iuta[3],3));
  const glicine=(x,y,s,k)=>g(`translate(${x} ${y}) scale(${s})`,vol(el(0,0,11)+el(-8,-4,8)+el(8,-4,8)+el(0,12,8.500)+el(0,23,5.500),k,{luce:[3,3]}));
  return{box:[0,-24,304,336],terra:[150,300,150,11],d:
    fumo(222,18,.62)+comignolo(204,34,28,50)+
    vol(M,'crema',{luce:[12,0]})+su(TE,M,'crema',2,11,.6)+
    vol(TE,'corallo',{luce:[8,8],poi:tr(tegole(22,140,14,19,11)+tegole(58,112,12,19,11)+tegole(74,84,9,19,11),T.corallo[1],3.600)})+
    // il corpo davanti, con il suo tetto a punta
    su(A,TE,'corallo',7,0,.55)+su(A,M,'crema',7,0,.5)+vol(A,'avorio',{luce:[11,0]})+su('M98 34L172 118L158 132L98 66L38 132L24 118Z',A,'crema',2,9,.6)+
    vol('M90 32Q98 24 106 32L168 104Q176 114 168 121Q160 128 151 119L98 62L45 119Q36 128 28 121Q20 114 28 104Z','corallo',{luce:[5,6],lampo:[66,70,16,4,-49]})+
    finestra(79,116,38,46,{arcata:true,chi:[A,'crema']})+finestra(76,204,44,50,{chi:[A,'crema'],fiori:true})+
    // il portico con il glicine
    finestra(224,224,26,36,{chi:[M,'crema']})+porta(168,212,46,88,'azzurro',{chi:[M,'crema'],oblo:true})+
    vol(rr(152,290,126,12,6),'legno',{luce:[4,4]})+[154,260].map(x=>vol(rr(x,196,12,98,4),'bianco',{luce:[4,0]})).join('')+
    tr('M266 292C274 262 256 242 268 206',T.legno[1],7)+
    vol(rr(144,184,138,17,8),'bianco',{luce:[5,6]})+vol(el(166,186,12)+el(186,182,13)+el(208,185,12)+el(230,182,13)+el(252,184,13)+el(272,190,13),'verde',{luce:[4,4]})+
    [[160,202,.8,'viola'],[181,200,1,'lilla'],[204,200,.85,'viola'],[226,200,1,'viola'],[249,202,1.050,'lilla'],[273,206,1.150,'viola']].map((q,i)=>i%2?fino(()=>glicine(...q)):glicine(...q)).join('')+
    // gli scatoloni del trasloco
    scatola(219,304,44,36)+scatola(258,304,40,28)+foglia(276,264,24,-28)+foglia(278,264,28,4)+foglia(280,264,22,36)+vol(rr(267,262,22,16,4),'mattone',{luce:[4,2]})+scatola(225,269,32,24)+
    cespuglio(38,300,16)+fino(fiore(30,286,'#FFCF3F')+fiore(46,280,'#FF7F68'))}};

P.faro=()=>{const TO='M118 92H182L200 272H100Z',CU='M116 40C118 20 134 10 150 10C166 10 182 20 184 40Z',roccia=['#8C8FD0','#5F61A8','#B9BBEE','#43458A'],strisce=k=>[[118,34],[186,36],[254,40]].map(([y,h])=>p(`M90 ${y}Q150 ${y+13} 210 ${y}V${y+h}Q150 ${y+h+13} 90 ${y+h}Z`,k)).join('');
  return{box:[-18,-14,336,326],terra:[150,300,160,10],d:
    // il fascio di luce
    p('M150 58L-14 10Q-20 58 -14 106Z','#5C62B5')+p('M150 58L314 10Q320 58 314 106Z','#5C62B5')+p('M150 58L-10 34Q-13 58 -10 82Z','#FFE27A')+p('M150 58L310 34Q313 58 310 82Z','#FFE27A')+
    vol(TO,'bianco',{luce:[15,0]})+dentro(TO,strisce(T.corallo[1])+dentro('M118 82H167L185 280H80Z',strisce(T.corallo[0])))+
    // la lanterna
    vol(rr(126,38,48,48,5),'luce',{luce:[6,4]})+ell([146,60,11],'#FFFFFF')+tr('M128 42V84M172 42V84M160 42V84',T.notte[0],5)+
    vol(CU,'corallo',{luce:[8,4],lampo:[134,24,8,4,-32]})+vol(rr(110,35,80,12,6),'avorio',{luce:[4,4]})+vol(el(150,6,8),'oro',{luce:[2.500,2.500]})+
    su(rr(98,80,104,16,8),TO,'bianco',0,12,.6)+tr('M106 82V66M194 82V66M104 66H196',T.bianco[1],5)+vol(rr(98,80,104,16,8),'avorio',{luce:[5,5]})+
    finestra(138,126,24,30,{arcata:true,croce:false})+finestra(138,196,24,30,{arcata:true,croce:false})+
    // la casetta del guardiano
    vol(rr(196,216,64,58,5),'crema',{luce:[7,0]})+vol(tondo([[228,178],[272,214],[266,226],[190,226],[184,214]],[8,7,5,5,7]),'azzurro',{luce:[5,6]})+finestra(216,234,24,26,{chi:[rr(196,216,64,58,5),'crema']})+
    // scogli, onde, gabbiano
    vol('M34 300C28 276 44 262 62 266C70 248 98 246 110 258C128 250 150 250 162 260C182 252 200 254 212 262C232 256 254 260 262 270C278 270 284 286 280 300Z',roccia,{luce:[7,7],lampo:[76,262,12,4,-12]})+tr('M104 262Q112 270 110 282M206 266Q200 276 204 286',roccia[3],4)+
    piccione(66,268,.95)+
    onda(-14,302,.8)+vol('M56 302C64 288 84 284 100 292C116 282 140 282 152 292C168 282 192 282 204 292C222 280 244 280 256 290C272 278 300 282 312 302Z','mare',{luce:[3,5]})+tr('M120 291q9 -4 18 0M222 288q9 -4 18 0M272 289q8 -4 16 1',T.vetro[0],4)}};

P.balera=()=>{const RO=['#FF85BC','#DB5594','#FFBBD9','#A5346F'],FU=['#D9488C','#A82C6C','#F384B6','#7C1C4E'],M=rr(14,176,272,124,7),A='M58 300V176C58 124 98 92 150 92C202 92 242 124 242 176V300Z',B=el(150,40,40),luci=['#FFCF3F','#62DBAF','#7DBBFB','#FFFFFF'];
  // la palla di specchi: le tessere, raccolte per colore
  const la=[-90,-54,-22,8,38,90].map(q=>q*Math.PI/180),lo=[-90,-56,-26,4,34,62,90].map(q=>q*Math.PI/180),pt=(a,b)=>`${(150+40*Math.cos(a)*Math.sin(b)).toFixed(1)} ${(40+40*Math.sin(a)).toFixed(1)}`;
  const tess=['#FFFFFF','#C3ACFF','#7DBBFB','#FF9DC0','#A9F5D8'].map((k,z)=>p(R(5,i=>R(6,j=>(i*3+j*2+(j>3?1:0))%5===z?`M${pt(la[i],lo[j])}L${pt(la[i],lo[j+1])}L${pt(la[i+1],lo[j+1])}L${pt(la[i+1],lo[j])}Z`:'')),k)).join('');
  return{box:[-4,-14,308,326],terra:[150,300,152,11],d:
    vol(rr(143,70,14,34,4),'oro',{luce:[5,0]})+vol(rr(126,84,48,14,7),'oro',{luce:[4,4]})+
    p(B,'#8D74D6')+dentro(B,tess,tr(la.slice(1,-1).map(a=>`M110 ${(40+40*Math.sin(a)).toFixed(1)}H190`).join('')+lo.slice(1,-1).map(b=>`M150 0C${(150+53*Math.sin(b)).toFixed(1)} 6 ${(150+53*Math.sin(b)).toFixed(1)} 74 150 80`).join(''),'#8D74D6',2.600),p('M170 5.400A40 40 0 1 1 115.400 60A44 44 0 0 0 170 5.400Z','#4B2E9A',.38))+ell([134,20,9,4.500,-38],'#FFFFFF')+
    stella(94,18,13,'#FFF0A6')+fino(stella(208,8,10,'#FFFFFF'))+stella(214,66,12,'#FFF0A6')+
    // le ali
    vol(M,RO,{luce:[11,0]})+[24,248].map(x=>finestra(x,214,30,48,{arcata:true,croce:false,chi:[M,RO]})).join('')+vol(rr(4,168,292,17,8),'avorio',{luce:[5,6]})+
    // la facciata tonda con le lampadine colorate
    su(A,M,RO,7,0,.5)+vol(A,FU,{luce:[9,5]})+vol('M80 300V180C80 138 110 114 150 114C190 114 220 138 220 180V300Z',RO,{luce:[-4,-4]})+
    Array.from({length:11},(_,i)=>{const q=Math.PI*(1-i/10);return ell([150+81*Math.cos(q),178-75*Math.sin(q),6],luci[i%4])}).join('')+[208,238,268].map((y,i)=>ell([69,y,6],luci[(i+3)%4])+ell([231,y,6],luci[(i+1)%4])).join('')+
    stella(150,146,20,'#FFFFFF')+
    // l'ingresso con la tenda
    vol(arco(98,176,104,126),'oro',{luce:[5,5]})+p(arco(107,185,86,117),T.notte[1])+dentro(arco(107,185,86,117),p('M122 302L136 236H164L178 302Z','#FFE27A'),
      vol('M100 180H156C152 214 134 238 118 246L124 302H100Z','corallo',{luce:[5,2],poi:tr('M138 184C134 210 122 228 112 238M118 184C117 206 112 222 106 232',T.corallo[1],4)}),vol('M200 180H144C148 214 166 238 182 246L176 302H200Z','corallo',{luce:[5,2],poi:tr('M162 184C166 210 178 228 188 238M182 184C183 206 188 222 194 232',T.corallo[1],4)}))+
    vol(rr(105,240,20,9,4.500),'oro',{luce:[3,3]})+vol(rr(175,240,20,9,4.500),'oro',{luce:[3,3]})+
    vol(rr(92,291,116,11,5.500),'avorio',{luce:[4,4]})+
    // i cordoni
    [[34,82],[218,266]].map(([a,b])=>tr(`M${a} 268Q${(a+b)/2} 292 ${b} 268`,T.corallo[1],7)+[a,b].map(x=>vol(rr(x-4,264,8,34,3),'oro',{luce:[3,0]})+vol(rr(x-10,293,20,8,4),'oro',{luce:[3,2]})+vol(el(x,263,7),'oro',{luce:[2,2]})).join('')).join('')}};
