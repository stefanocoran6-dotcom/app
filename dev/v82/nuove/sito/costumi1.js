// I costumi di Rally. Stesso quadro del suo disegno: viewBox -34 -44 228 236, pose di fronte.
// TESTA è la sagoma della testa e PANCIA quella della pancia: ricevono l'ombra di quello che ci sta sopra.
import {T,R,rr,el,arco,tondo,curva,p,tr,ell,g,dentro,vol,su,fino,moneta,tinta,foglia} from './mano.js';
export const C={};
const TESTA='M80 16C111 16 129 34 129 58C129 80 111 95 80 95C49 95 31 80 31 58C31 34 49 16 80 16Z',PELLE='#A9570C';
const papillon=t=>vol('M79 113C72 104 62 101 60 107V121C62 127 72 124 79 115Z',t,{luce:[2,2.4]})+vol('M81 113C88 104 98 101 100 107V121C98 127 88 124 81 115Z',t,{luce:[2.6,2.4]})+vol(rr(75.5,107.5,9,13,4),t,{luce:[2,2]});

C.cassiere=(()=>{const fascia='M34 25Q80 -3 126 25L124 35Q80 13 36 35Z',tesa='M29 32Q80 6 131 32Q138 43.500 125 43.500Q80 23 35 43.500Q22 43.500 29 32Z';
  return vol(fascia,['#46C79B','#2FA57D','#8CF0CB'],{luce:[2,3]})+su(tesa,TESTA,PELLE,1,5,.4)+vol(tesa,['#8CF0CB','#46C79B','#D3FFEC'],{luce:[2.5,3.4],lampo:[54,26.5,14,2.5,-15]})+papillon('viola')})();

C.capocantiere=(()=>{const cupola='M34 32C35 4 54 -9 80 -9C106 -9 125 4 126 32Z',tesa='M21 31Q80 13 139 31Q147 34.500 143 42Q140 46.500 131 43.500Q80 29 29 43.500Q20 46.500 17 42Q13 34.500 21 31Z',cresta=rr(70.5,-14,19,42,8);
  return vol(cupola,'oro',{luce:[4,2.5],lampo:[53,4,10,4,-34]})+tr('M56 -3Q51 10 51 24M104 -3Q109 10 109 24',T.oro[1],3)+su(cresta,cupola,'oro',3,2,.4)+vol(cresta,'oro',{luce:[4,2.5],lampo:[77,-7,2,5,0]})+su(tesa,TESTA,PELLE,1,5,.4)+vol(tesa,'oro',{luce:[3,4],lampo:[45,30.500,13,2.200,-9]})+
    vol(el(80,12,10.5),'bianco',{luce:[1.6,1.6]})+tr('M83.600 8.600A4.900 4.900 0 1 0 83.600 15.400',T.oro[3],3)+
    // il gilet
    dentro('M56 101Q80 113 104 101L111 139Q80 150 49 139Z',p('M40 96H70L74 152H40Z',T.arancio[0]),p('M120 96H90L86 152H120Z',T.arancio[1]),tr('M58 99L62 146M102 99L98 146','#FFF3B0',5.4))})();


/* ---- i ferri del guardaroba ---- */
// BUSTO è la sagoma del corpo; SOTTO è tutto quello che sta sotto il mento: i vestiti ci entrano, così sembrano infilati davvero
const BUSTO='M80 82C107 82 123 99 123 118C123 135 105 145 80 145C55 145 37 135 37 118C37 99 53 82 80 82Z',SOTTO='M-34 192V58H31C31 80 49 96.300 80 96.300C111 96.300 129 80 129 58H194V192Z';
const fronte=(d,dy=5,o=.4)=>su(d,TESTA,PELLE,1,dy,o);
// una cosa indossata sul petto: la sua ombra sulla pancia, il pezzo, l'ombra del mento sopra
const veste=(d,t,o={})=>dentro(SOTTO,su(d,BUSTO,PELLE,2.4,2.6,.35),vol(d,t,o),su(TESTA,d,t,1.5,5.5,.42));
// un fazzoletto al collo, con il nodo; le punte scendono sulla pancia
const nodo=(x,y,t,s=1)=>g(`translate(${x} ${y}) scale(${s})`,vol('M-2 2C-8 6 -13 14 -13 22Q-6 23 -1 18Q3 10 2 2Z',t,{luce:[2,2]}),vol('M-1 2C2 12 8 19 15 21Q18 14 13 8Q8 3 3 1Z',t,{luce:[2,2]}),vol(rr(-6.5,-5,13,11,5),t,{luce:[2.2,2.2]}));
const giro=(t,o)=>veste('M50 86C43 91 42 99 49 102.500Q80 121 111 102.500C118 99 117 91 110 86Q80 106 50 86Z',t,{luce:[2,4],...o});
// il grembiule: pettorina, vita e gonna che segue la curva della pancia
const GREMBIULE='M63 98Q80 104 97 98L99 111Q108 113 111 119L113 138Q80 154 47 138L49 119Q52 113 61 111Z';
const grembiule=(t,{lacci=t,poi='',luce=[4,3]}={})=>dentro(SOTTO,tr('M64 102L56 88M96 102L104 88',tinta(lacci)[1],5.4))+veste(GREMBIULE,t,{luce,poi});
const tasca=(x,y,w,h,t)=>vol(`M${x} ${y}H${x+w}V${y+h*.5}Q${x+w} ${y+h} ${x+w*.5} ${y+h}Q${x} ${y+h} ${x} ${y+h*.5}Z`,t,{luce:[2.4,2.4]});

// gli occhiali tondi: montatura grossa, lenti quasi trasparenti, gli occhi restano vivi
export const occhiali=(t,r=16)=>{const c=el(62.5,46,r)+el(97.5,46,r),a='M46 42Q38 39 33 41M114 42Q122 39 127 41';return p(c,'#fff',.13)+tr(a,tinta(t)[1],4)+g('translate(1 2)',tr(c,PELLE,4.6,.35))+tr(c,tinta(t)[1],5.4)+g('translate(-.7 -.7)',tr(c,tinta(t)[0],3.6))+tr('M52 34.500Q55 31.500 60 31',tinta(t)[2],2)};

// una stella cicciotta a cinque punte
const stellina=(x,y,r,q=.56,b=3)=>tondo(Array.from({length:10},(_,i)=>{const a=-Math.PI/2+i*Math.PI/5,k=i%2?r*q:r;return[x+Math.cos(a)*k,y+Math.sin(a)*k]}),b),stella=(x,y,r,t='oro')=>vol(stellina(x,y,r),t,{luce:[r*.16,r*.16]});
// la coda di una sciarpa, con le righe in fondo
const coda=(d,righe,t='bianco',k='#FF7F68')=>su(d,BUSTO,PELLE,2.4,2,.35)+vol(d,t,{luce:[3,1.500],poi:tr(righe,k,3)});
const fiore3=(x,y)=>tr(`M${x} ${y+8}V${y}`,T.verde[3],2.6)+[[0,-5],[5,-1.500],[3,4],[-3,4],[-5,-1.500]].map(([a,b])=>ell([x+a,y-3+b,3.6],'#FF7F68')).join('')+ell([x,y-3,3],'#FFF1C8');

const fiamma=(x,y,k)=>g(`translate(${x} ${y}) scale(${k})`,vol('M0 0C-9 -1 -10 -10 -4 -15C-4 -11 -2 -10 -1 -11C-2 -16 0 -19 3 -21C2 -15 10 -12 9 -6C8 -2 5 0 0 0Z','corallo',{luce:[2,1.500]}));
// i raggi della lampada accesa: pezzi tondi e corti
const raggi=(x,y)=>tr([-90,-58,-122].map(a=>{const c=Math.cos(a*Math.PI/180),q=Math.sin(a*Math.PI/180);return`M${(x+c*27).toFixed(1)} ${(y+q*27).toFixed(1)}L${(x+c*36).toFixed(1)} ${(y+q*36).toFixed(1)}`}).join(''),T.luce[1],5);
const pergamena=(x,y,a)=>g(`translate(${x} ${y}) rotate(${a})`,vol(rr(-22,-8,44,16,7),'avorio',{luce:[2,4]}),vol(el(21,0,4.500,8),'avorio',{luce:[1,1]}),tr('M20 -3Q23 -1 21 3',T.avorio[3],2),vol(rr(-7,-9,9,18,3),'corallo',{luce:[2,2]}));
const pennello=(x,y,a)=>g(`translate(${x} ${y}) rotate(${a})`,tr('M1 12V-22',T.legno[1],6),tr('M0 12V-22',T.legno[0],4),vol(rr(-5,-32,10,12,2.500),'acciaio',{luce:[3,1]}),vol('M-6 -31C-9 -41 -3 -46 1 -54C5 -46 9 -40 6 -31Z','menta',{luce:[3,1]}));

// le cuffie: l'archetto passa sopra il ciuffo, i padiglioni stanno sulle orecchie
const cuffie=(arco,cuscino)=>{const a='M31 44C26 -24 134 -24 129 44',pad=(x,l)=>su(rr(x-9,31,18,34,9),TESTA,PELLE,l,3,.4)+vol(rr(x-l*5-7,29,14,37,7),arco,{luce:[3,2.500]})+vol(rr(x-9+l*3,31,17,33,8),cuscino,{luce:[3,2.500]});
  return g('translate(1 4.500)',dentro(TESTA,tr(a,PELLE,8,.4)))+tr(a,tinta(arco)[1],10)+g('translate(-1.300 -1.300)',tr(a,tinta(arco)[0],7))+tr('M42 9Q50 -2 62 -5',tinta(arco)[2],3)+vol('M56 -7Q80 -14 104 -7L107 1Q80 -6 53 1Z',cuscino,{luce:[2,2.400]})+pad(29,-1)+pad(131,1)};
// la salopette: pettorina e due gambe corte
const SALOPETTE='M61 101Q80 107 99 101L101 115Q109 117 112 121L113 137L109 151H84L80 144L76 151H51L47 137L48 121Q51 117 59 115Z';
export const bandana=(poi,t='corallo',coda=true)=>{const d='M33 28Q80 0 127 28L128.500 41Q80 15 31.500 41Z';return(coda?vol('M124 30C134 26 144 29 152 24Q154 34 146 39C138 42 131 39 124 37Z',t,{luce:[2,3]})+vol('M123 33C131 37 139 45 141 55Q131 57 126 50C122 45 120 41 120 36Z',t,{luce:[3,1.500]}):'')+fronte(d,4.500)+vol(d,t,{luce:[2.400,4],poi})+(coda?vol(el(124,33.500,6.500,7.500),t,{luce:[2,2]}):'')};
const canotta='M55 86L52 99Q57 108 53 116L49 137Q80 152 111 137L107 116Q103 108 108 99L105 86L95 88Q93 108 80 108Q67 108 65 88Z';
const GIALLO=['#FFE14D','#EFAE20','#FFF6B0','#B5720E'];
const ape=(x,y,s=1)=>g(`translate(${x} ${y}) scale(${s})`,vol(el(-3,-9,5,7),'vetro',{luce:[1.500,1.500]}),vol(el(5,-9,5,7),'vetro',{luce:[1.500,1.500]}),vol(el(0,0,11,8),'oro',{luce:[2,2.400],poi:tr('M-2 -9V9M4.500 -9V9',T.bruno[1],3.400)}),ell([-7,-1.500,1.500],T.bruno[1]));

const ingranaggio=(x,y,r,t='azzurro')=>tr(Array.from({length:6},(_,i)=>{const a=i*Math.PI/3,c=Math.cos(a),q=Math.sin(a);return`M${(x+c*r*.5).toFixed(1)} ${(y+q*r*.5).toFixed(1)}L${(x+c*r).toFixed(1)} ${(y+q*r).toFixed(1)}`}).join(''),tinta(t)[3],r*.42)+tr(el(x,y,r*.52),tinta(t)[3],r*.42);
const chiave=(x,y,a)=>g(`translate(${x} ${y}) rotate(${a})`,vol('M-3.500 8V-6C-9 -9 -9 -17 -4 -20V-13L0 -11L4 -13V-20C9 -17 9 -9 3.500 -6V8Z','acciaio',{luce:[2,1]}));

C.marinaio=(()=>{const cima='M37 12C27 -4 48 -24 80 -24C112 -24 133 -4 123 12C117 22 104 14 80 14C56 14 43 22 37 12Z',fascia='M39 8Q80 -8 121 8L125 33Q80 15 35 33Z';
  return fronte(fascia,6)+vol('M119 25C130 23 140 27 147 36L137 38L134 46C130 38 124 34 116 33Z','mare',{luce:[2,2.400]})+vol('M117 24C126 30 131 41 131 54L123.500 50L117.500 56C119 45 117 36 111 30Z','mare',{luce:[2.6,1.5]})+vol(fascia,'mare',{luce:[4,3],lampo:[52,14,9,2.4,-16]})+su(cima,fascia,'mare',2,4,.45)+vol(cima,'bianco',{luce:[5,5]})+tr('M58 9Q60 -1 68 -7M102 9Q100 1 95 -4',T.bianco[1],3)+
    veste('M50 86C42 92 41 100 49 102Q65 105 76 121H84Q95 105 111 102C119 100 118 92 110 86Q80 104 50 86Z','mare',{luce:[3,3]})+dentro(SOTTO,tr('M49 97Q67 100 79 115M111 97Q93 100 81 115','#fff',2.6))+nodo(80,119,'corallo',.86)})();

C.cuoco=(()=>{const fascia='M44 2Q80 -10 116 2L119 31Q80 14 41 31Z',nuvola=el(54,-10,20)+el(106,-10,20)+el(80,-17,23.5)+rr(46,-14,68,22,9);
  return fronte(fascia,6)+vol(nuvola,'bianco',{luce:[6,6]})+tr('M66 2Q62 -5 63 -13M94 2Q98 -5 97 -13',T.bianco[1],3.2)+vol(fascia,'bianco',{luce:[5,3]})+tr('M45 6Q80 -6 115 6',T.bianco[1],2.6)+
    grembiule('bianco',{poi:tr('M52 126Q80 137 108 126',T.corallo[0],4)})+giro('corallo')+nodo(80,108,'corallo',.72)})();

C.detective=(()=>{const cupola='M37 31C35 2 54 -13 80 -13C106 -13 125 2 123 31Q80 14 37 31Z',sx='M80 19C54 17 31 23 14 36C8 42 13 48 21 46.500C42 42 60 35 80 34.500Q86 27 80 19Z',dx='M76 20C106 17 129 23 146 36C152 42 147 48 139 46.500C118 42 100 35 77 34.500Z',k=['#D9A066','#A86F3C','#F0C48E','#7E4A22'];
  const quadri=tr('M56 -14Q49 8 52 34M80 -16V32M104 -14Q111 8 108 34M32 14Q80 -4 128 14M32 1Q80 -16 128 1',T.legno[1],4);
  return vol(cupola,k,{luce:[5,3],poi:quadri})+vol('M79 -12C70 -24 58 -24 57 -17C56 -10 68 -6 79 -8Z','legno',{luce:[2,2.4]})+vol('M81 -12C90 -24 102 -24 103 -17C104 -10 92 -6 81 -8Z','legno',{luce:[2,2.4]})+vol(rr(74.5,-17,11,11,5),'legno',{luce:[2,2]})+
    su(sx+dx,cupola,'legno',1,-3,.3)+fronte(sx+dx)+vol(dx,k,{luce:[2,3.6]})+su(sx,dx,'legno',3.4,1,.5)+vol(sx,k,{luce:[2,3.6],lampo:[42,31,11,2,-20]})+
    // la lente, nella mano che resta giù quasi in tutte le pose
    tr('M23 112L42 129',T.legno[3],8.4)+tr('M22.500 111L41 127.500',T.legno[0],5)+p(el(11,99,14),'#DDF3FF',.55)+tr('M3 98Q5 91 11 89','#fff',3.4)+tr(el(11.8,99.8,15),T.oro[1],5.6)+tr(el(11,99,15),T.oro[0],4)})();

C.scienziato=(()=>{const sx='M56 86C47 98 48 118 44 139Q43 145 49 147Q58 150.500 66 151Q71 151 72 146Q75 133 74 120L64 90Z',dx='M104 86C113 98 112 118 116 139Q117 145 111 147Q102 150.500 94 151Q89 151 88 146Q85 133 86 120L96 90Z';
  return occhiali('menta')+veste(sx,'bianco',{luce:[4,2]})+veste(dx,'bianco',{luce:[5,2]})+tr('M55 96L52 106L60 109L73 125M105 96L108 106L100 109L87 125',T.bianco[1],3)+
    tr('M103.500 119V130',T.corallo[1],5)+tr('M103 119V130',T.corallo[0],3.2)+vol(rr(95,126,14.500,13,4),'bianco',{luce:[2.400,-1.500]})})();

C.esploratore=(()=>{const cupola='M40 27C38 2 56 -15 80 -15C104 -15 122 2 120 27Q80 10 40 27Z',fascia='M39.500 17Q80 0 120.500 17L121 29Q80 12 39 29Z',tesa='M46 23Q80 9 114 23Q138 28 149 39Q153 46 145 48Q130 45 115 37Q80 24 45 37Q30 45 15 48Q7 46 11 39Q22 28 46 23Z';
  return vol(rr(74,-22,12,11,5),'iuta',{luce:[2,2]})+vol(cupola,'iuta',{luce:[5,3],lampo:[60,-5,9,3.4,-30],poi:tr('M80 -14V12M63 -11Q55 0 54 14M97 -11Q105 0 106 14',T.iuta[1],2.8)})+vol(fascia,'legno',{luce:[3,3]})+su(tesa,fascia,'legno',0,-3,.4)+fronte(tesa)+vol(tesa,'iuta',{luce:[2.6,4],lampo:[43,28.500,12,2.200,-15]})+
    giro('corallo')+dentro(SOTTO,[[56,101],[68,107],[92,107],[104,101]].map(([x,y])=>ell([x,y,2.2],'#fff')).join(''))+nodo(80,110,'corallo',.95)})();

C.pilota=(()=>{const cuffia='M80 -9C113 -9 135 12 134 40C134 54 132 64 126 73C119 76 113 71 114 63C116 50 115 39 108 33Q80 21 52 33C45 39 44 50 46 63C47 71 41 76 34 73C28 64 26 54 26 40C25 12 47 -9 80 -9Z',L='M50 -1C61 -5 73 -2 76 5C77 13 72 20 63 21C52 22 44 17 43 9C43 4 45 1 50 -1Z',D='M110 -1C99 -5 87 -2 84 5C83 13 88 20 97 21C108 22 116 17 117 9C117 4 115 1 110 -1Z',vetro=['#A9E0FF','#5FAEE6','#fff'];
  return veste('M50 86C43 91 42 99 49 102.500Q80 121 111 102.500C118 99 117 91 110 86Q80 106 50 86Z','bianco',{luce:[2,4]})+coda('M96 104C104 112 108 124 104 139L90 142C92 130 90 118 84 109Z','M91.500 130Q99 131 106 127M91 136.500Q98 137.500 105 134')+vol(rr(82,99,17,13.500,6),'bianco',{luce:[2.4,2.6]})+
    fronte(cuffia,5,.45)+vol(cuffia,'legno',{luce:[5,3.500],lampo:[49,1,8,3,-38]})+tr('M27.500 22Q34 10 44 8M132.500 22Q126 10 116 8',T.bruno[1],6.500)+tr('M31 58Q36 61 43 60M129 58Q124 61 117 60',T.legno[3],2.600)+
    su(L+D,cuffia,'legno',2,4,.55)+vol(L,vetro,{luce:[3,3]})+vol(D,vetro,{luce:[3,3]})+tr('M52 11L60 2M58 14L67 4M92 11L100 2','#fff',3)+tr('M76 7Q80 4 84 7',T.oro[1],6)+tr(L+D,T.oro[1],5.4)+g('translate(-.7 -.8)',tr(L+D,T.oro[0],3.8))})();

C.giardiniere=(()=>{const cupola='M47 25C46 2 58 -10 80 -10C102 -10 114 2 113 25Q80 10 47 25Z',nastro='M46.500 13Q80 -2 113.500 13L114 27Q80 11 46 27Z',tesa='M50 20Q80 8 110 20Q134 21 151 32Q158 39 149 44Q132 48 116 38Q80 25 44 38Q28 48 11 44Q2 39 9 32Q26 21 50 20Z',P=['#FFE08A','#E8AE48','#FFF3C2','#B97F22'];
  return vol(cupola,P,{luce:[5,3],lampo:[62,-2,8,3,-28],poi:tr('M44 8Q80 -8 116 8M50 0Q80 -14 110 0',P[1],2.200)})+vol(nastro,'verde',{luce:[3,3]})+su(tesa,nastro,'verde',0,-3,.4)+fronte(tesa)+vol(tesa,P,{luce:[2.600,4],lampo:[38,26,12,2.200,-10]})+tr('M20 37Q31 38 42 32Q80 18 118 32Q129 38 140 37',P[1],2.200)+
    foglia(105,14,27,18)+foglia(104,15,23,62)+tr('M106 11L111 -4',T.verde[3],2)+
    grembiule('verde')+tasca(63,117,34,20,'menta')+fiore3(88,113)})();

C.mago=(()=>{const tuba='M47 27L42 -30Q80 -46 118 -30L113 27Q80 12 47 27Z',nastro='M45.500 9Q80 -5 114.500 9L113 28Q80 13 47 28Z',tesa='M27 28Q80 8 133 28Q142 33 137 39Q133 43 124 40Q80 26 36 40Q27 43 23 39Q18 33 27 28Z';
  return vol(tuba,'notte',{luce:[7,2],lampo:[55,-14,3,13,-4]})+p('M42 -30Q80 -46 118 -30Q80 -19 42 -30Z',T.notte[2])+vol(nastro,'corallo',{luce:[6,3]})+su(tesa,nastro,'corallo',0,-3,.4)+fronte(tesa)+vol(tesa,'notte',{luce:[2.400,3.600],lampo:[45,28,11,1.800,-13]})+stella(96,-9,10)+papillon('corallo')})();

C.arbitro=(()=>{const cupola='M35 30C35 2 54 -13 80 -13C106 -13 125 2 125 30Q80 12 35 30Z',tesa='M53 22Q88 8 126 23Q149 29 157 41Q159 48 151 49Q132 47 117 41Q86 27 55 34Q46 28 53 22Z',maglia='M52 86C46 92 46 100 50 106L48 138Q80 152 112 138L110 106C114 100 114 92 108 86Z';
  return vol(cupola,'sabbia',{luce:[5,3],lampo:[54,1,9,3.600,-36],poi:tr('M80 -13Q86 2 86 24M58 -10Q48 6 49 28M103 -9Q115 6 115 26',T.sabbia[1],2.800)})+vol(rr(74,-17,12,8,4),'sabbia',{luce:[2,2]})+su(tesa,cupola,'sabbia',0,-3.500,.4)+fronte(tesa)+vol(tesa,'corallo',{luce:[2.600,4],lampo:[80,23,12,2,-4]})+
    veste(maglia,'bianco',{luce:[4,3],poi:tr('M57 84V150M72.500 84V152M88 84V152M103.500 84V150',T.notte[0],7.500)})+dentro(SOTTO,tr('M62 90L80 117L98 90',T.corallo[1],3.400))+tr('M88 121H95',T.oro[1],7)+vol(el(79,122,8.500)+rr(79,113.500,16,7.500,2.500),'oro',{luce:[2,2]})+ell([78.500,122,3],T.oro[3])})();

C.pompiere=(()=>{const cupola='M37 30C36 0 55 -15 80 -15C105 -15 124 0 123 30Q80 12 37 30Z',tesa='M42 23Q80 9 118 23Q138 27 150 37Q155 45 147 48Q130 47 116 38Q80 25 44 38Q30 47 13 48Q5 45 10 37Q22 27 42 23Z',cresta='M71 -15Q80 -27 89 -15L91 8H69Z',scudo='M63 -5Q72 -5 80 -11Q88 -5 97 -5Q99 17 80 27Q61 17 63 -5Z';
  return vol(cupola,'corallo',{luce:[5,3],lampo:[54,0,9,3.600,-36],poi:tr('M58 -11Q49 5 49 28M102 -11Q111 5 111 28',T.corallo[1],3.200)})+vol(cresta,'corallo',{luce:[3,2]})+su(tesa,cupola,'corallo',0,-3.500,.4)+fronte(tesa)+vol(tesa,'corallo',{luce:[2.600,4],lampo:[42,28.500,12,2.200,-14]})+su(scudo,cupola+tesa,'corallo',3,2.600,.5)+vol(scudo,'oro',{luce:[3,3],lampo:[69,.5,3.600,1.600,-20]})+fiamma(80,18,1)+
    veste('M52 86C46 92 46 100 50 106L48 138Q80 152 112 138L110 106C114 100 114 92 108 86Z','notte',{luce:[5,3],poi:tr('M44 126Q80 138 116 126',T.oro[1],9)+tr('M44 125Q80 137 116 125',T.oro[0],6)+tr('M80 96V131',T.notte[3],3)})})();

C.astronauta=(()=>{const palla=el(80,43,77,64),tuta='M50 92C45 100 45 108 48 114L46 137Q80 152 114 137L112 114C115 108 115 100 110 92Z',collo='M39 95Q80 117 121 95Q127 100 122 107Q80 129 38 107Q33 100 39 95Z';
  return veste(tuta,'bianco',{luce:[5,3]})+vol(rr(60,117,40,20,7),'azzurro',{luce:[3,3]})+vol(el(71,127,4.600),'corallo',{luce:[1.200,1.200]})+vol(el(84,127,4.600),'oro',{luce:[1.200,1.200]})+tr('M93 123V131','#fff',3)+
    su(collo,tuta,'bianco',1,4,.6)+p(palla,'#E6F6FF',.06)+p(palla+'M150 38A73 60 0 1 0 4 38A73 60 0 1 0 150 38Z','#A6D3F6',.5)+g('translate(1.200 1.200)',tr(palla,'#8CBDEB',6.400))+tr(palla,'#fff',3.800)+tr('M13 47C12 20 28 2 48 -7','#fff',6.500)+tr('M59 -11.500L63 -12.500','#fff',6.500)+tr('M143 60C140 72 134 80 127 86','#fff',4)+
    vol(collo,'bianco',{luce:[3,4]})+tr('M48 107Q80 119 112 107',T.corallo[0],4)})();

C.laureato=(()=>{const calotta='M43 -2V31Q80 13 117 31V-2Z',tavola=tondo([[80,-33],[151,-9],[80,16],[9,-9]],5),spessa=tondo([[80,-28],[151,-5],[80,21],[9,-5]],5);
  return fronte(calotta,6)+vol(calotta,'notte',{luce:[7,3]})+su(spessa,calotta,'notte',2,5,.7)+p(spessa,T.notte[1])+p(tavola,T.notte[0])+tr('M22 -10.500L79 -30',T.notte[2],2.600)+
    tr('M81 -7Q112 -6 131 -1Q136 8 135 21',T.oro[1],4.600)+tr('M80 -8Q111 -7 130 -2Q135 7 134 20',T.oro[0],3)+vol(el(80,-8,5.500,4),'oro',{luce:[1.500,1.500]})+vol('M130 21H139L144 43Q135 48 126 43Z','oro',{luce:[3,1.500]})+vol(rr(128.500,16,12.500,9,4),'corallo',{luce:[2,2]})+
    // la pergamena sotto braccio
    pergamena(24,121,-24)})();

C.re=(()=>{const corona=tondo([[41,33],[33,-9],[56,7],[80,-25],[104,7],[127,-9],[119,33],[80,19]],[5,3,5,3,5,3,5,34]),giu='M41 19Q80 4 119 19L118.500 33Q80 16 41.500 33Z',pelo='M47 87Q38 89 40 97Q36 104 44 107Q47 114 55 111Q60 118 67 113.500Q73 120 80 115Q87 120 93 113.500Q100 118 105 111Q113 114 116 107Q124 104 120 97Q122 89 113 87Z';
  return fronte(giu,6)+vol(corona,'oro',{luce:[5,3],lampo:[45,6,2.400,7,-10]})+su(giu,corona,'oro',0,-3,.35)+vol(giu,'oro',{luce:[4,3.500]})+[[33.500,-10,'corallo'],[80,-27,'azzurro'],[126.500,-10,'corallo']].map(([x,y,t])=>vol(el(x,y,5.600),t,{luce:[1.500,1.500]})).join('')+vol(tondo([[80,2],[88,11],[80,20],[72,11]],2.500),'corallo',{luce:[2,2]})+vol(el(56,17.500,4.600),'menta',{luce:[1.200,1.200]})+vol(el(104,17.500,4.600),'menta',{luce:[1.200,1.200]})+
    veste('M50 100L42 135Q41 140 46 141.500Q80 151 114 141.500Q119 140 118 135L110 100Q80 118 50 100Z','corallo',{luce:[5,2]})+veste(pelo,'bianco',{luce:[2.400,4]})+dentro(SOTTO,tr('M50 97L51 101M64 103L65 107.500M80 105V110M96 103L95 107.500M110 97L109 101',T.notte[0],3.600))})();

C.minatore=(()=>{const cupola='M35 32C36 3 55 -12 80 -12C105 -12 124 3 125 32Z',tesa='M23 31Q80 13 137 31Q145 34.500 141 42Q138 46.500 129 43.500Q80 29 31 43.500Q22 46.500 19 42Q15 34.500 23 31Z';
  return raggi(80,6)+vol(cupola,'acciaio',{luce:[5,3],lampo:[53,3,9,3.600,-36]})+tr('M51 26Q51 8 57 -4M109 26Q109 8 103 -4',T.acciaio[1],3.200)+su(tesa,cupola,'acciaio',0,-3.500,.4)+fronte(tesa)+vol(tesa,'acciaio',{luce:[3,4],lampo:[45,30.500,13,2.200,-9]})+su(el(80,7,17),cupola+tesa,'acciaio',3,3,.55)+vol(el(80,7,17),'notte',{luce:[3,3]})+vol(el(80,7,12.500),'luce',{luce:[2,2],lampo:[76,2.500,5,3,-35]})+
    dentro(SOTTO,tr('M60 88L56 122M100 88L104 122',T.notte[1],7.500),tr('M59 88L55 121M99 88L103 121',T.notte[0],5))+veste('M47 121Q80 130 113 121L113 138Q80 153 47 138Z','azzurro',{luce:[4,3]})+[[56,124],[104,124]].map(([x,y])=>vol(el(x,y,4),'oro',{luce:[1,1]})).join('')})();

C.ferroviere=(()=>{const cima='M33 6C25 -8 48 -21 80 -21C112 -21 135 -8 127 6C122 13 104 7 80 7C56 7 38 13 33 6Z',fascia='M38 3Q80 -9 122 3L122 27Q80 9 38 27Z',tesa='M39 22Q80 6 121 22Q127 32 118 38Q80 22 42 38Q33 32 39 22Z';
  return vol(fascia,'corallo',{luce:[5,3]})+su(cima,fascia,'corallo',2,4,.45)+vol(cima,'azzurro',{luce:[4,5],lampo:[54,-10,12,3.200,-14]})+su(tesa,fascia,'corallo',0,-2,.4)+fronte(tesa)+vol(tesa,'notte',{luce:[2.400,4],lampo:[56,23,10,1.800,-10]})+vol(el(80,2,11.500),'oro',{luce:[2,2]})+p(stellina(79.500,2,7),T.oro[3])+
    veste('M52 86C46 92 46 100 50 106L48 138Q80 152 112 138L110 106C114 100 114 92 108 86Z','azzurro',{luce:[5,3],poi:tr('M80 96V152',T.azzurro[3],2.600)})+dentro(SOTTO,vol('M60 86L50 100L70 116L79 100Z','corallo',{luce:[2,2]}),vol('M100 86L110 100L90 116L81 100Z','corallo',{luce:[3,2]}))+[[70,122],[90,122],[70,134],[90,134]].map(([x,y])=>vol(el(x,y,3.800),'oro',{luce:[1,1]})).join('')})();

C.pittore=(()=>{const basco='M38 29C20 22 17 2 38 -9C62 -23 106 -20 126 -5C142 7 138 23 121 29Q80 11 38 29Z',bordo='M38 23Q80 5 121 23Q125 29 120 33Q80 16 40 33Q34 29 38 23Z';
  return pennello(124,30,34)+vol('M76 -13Q77 -22 85 -25Q91 -24 89 -19Q85 -18 85 -12Z','corallo',{luce:[2,1]})+fronte(bordo)+vol(basco,'corallo',{luce:[6,5],lampo:[50,-3,12,4.200,-24]})+su(bordo,basco,'corallo',0,-3,.4)+vol(bordo,'corallo',{luce:[2.600,3.600]})+papillon('notte')})();

C.musicista=cuffie('oro','corallo')+(()=>{return dentro(SOTTO,tr('M55 88Q64 108 80 111Q96 108 105 88',T.oro[1],4.600),tr('M55 87Q64 107 80 110Q96 107 105 87',T.oro[0],2.800))+su(el(80,122,16),BUSTO,PELLE,2.400,2.600,.4)+vol(el(80,122,16),'notte',{luce:[2.600,2.600]})+tr('M77 127V116L88 113V124',T.oro[0],3.200)+ell([74,127.500,3.900,3.200,-15],T.oro[0])+ell([85,124.500,3.900,3.200,-15],T.oro[0])})();

C.meccanico=(()=>{const cupola='M34 29C33 4 50 -9 80 -9C110 -9 127 4 126 29Q80 11 34 29Z',tesa='M50 22Q80 11 110 22Q120 27 120 35Q117 41 109 38Q80 27 51 38Q43 41 40 35Q40 27 50 22Z';
  return fronte('M34 29Q80 11 126 29L124 33Q80 15 36 33Z',5)+vol(cupola,'azzurro',{luce:[5,3],lampo:[54,3,9,3.600,-34],poi:tr('M60 -8Q51 4 51 26M100 -8Q109 4 109 26',T.azzurro[1],3)})+vol(rr(74,-13,12,8,4),'azzurro',{luce:[2,2]})+su(tesa,cupola,'azzurro',0,-3.500,.4)+fronte(tesa)+vol(tesa,'mare',{luce:[2.400,3.600],lampo:[62,21,9,1.800,-8]})+vol(el(80,7,9.500),'bianco',{luce:[1.600,1.600]})+ingranaggio(80,7,6)+
    dentro(SOTTO,tr('M66 106L57 86M94 106L103 86',T.mare[1],7))+veste(SALOPETTE,'mare',{luce:[4,3]})+[[66,106.500],[94,106.500]].map(([x,y])=>vol(el(x,y,4),'oro',{luce:[1,1]})).join('')+chiave(86,117,18)+tasca(64,117,32,18,'azzurro')})();

C.giornalista=(()=>{const cupola='M46 25C46 6 48 -12 58 -16C68 -19 72 -11 80 -11C88 -11 92 -19 102 -16C112 -12 114 6 114 25Q80 10 46 25Z',nastro='M45.500 11Q80 -3 114.500 11L115 27Q80 11 45 27Z',tesa='M24 29Q34 20 50 22Q80 10 110 22Q126 20 136 29Q144 33 139 40Q132 45 118 39Q80 26 42 39Q28 45 21 40Q16 33 24 29Z';
  return vol(cupola,'acciaio',{luce:[5,3],lampo:[59,-7,6,3,-40]})+tr('M80 -9Q83 -3 81 3',T.acciaio[1],3)+g('translate(101 4) rotate(14)',vol(rr(-9,-21,18,27,3),'bianco',{luce:[2,2]}),tr('M-4.500 -14.500H4.500',T.corallo[0],3.600),tr('M-4.500 -8H4.500',T.bianco[3],2.600))+vol(nastro,'notte',{luce:[4,3]})+su(tesa,nastro,'notte',0,-3,.4)+fronte(tesa)+vol(tesa,'acciaio',{luce:[2.400,4],lampo:[42,27,11,2,-10]})+
    // la macchina fotografica al collo
    dentro(SOTTO,tr('M56 88L63 112M104 88L97 112',T.legno[1],4.600))+su(rr(57,109,46,28,8),BUSTO,PELLE,2.600,3,.45)+vol(rr(68,104,20,12,4),'notte',{luce:[2,2]})+vol(rr(57,109,46,28,8),'notte',{luce:[3,3]})+p('M57 117H103V126H57Z',T.corallo[0])+vol(el(80,123,11.500),'acciaio',{luce:[2,2]})+vol(el(80,123,7.500),'azzurro',{luce:[-1.500,-1.500],lampo:[77,120,2.800,2.200,0]})+ell([96.500,113.300,2.400],T.oro[0])})();

C.velista=(()=>{const lato='M57 86C48 92 47 100 50 108L47 136Q60 145 77 146V111Q66 104 64 90Z',lato2='M103 86C112 92 113 100 110 108L113 136Q100 145 83 146V111Q94 104 96 90Z';
  const cima='M34 30C36 6 54 -6 80 -6C106 -6 124 6 126 30Q80 10 34 30Z',pois=q=>q.map(([x,y])=>ell([x-1,y-1,3.200],'#fff')).join('');
  return vol(cima,'corallo',{luce:[5,3],poi:pois([[52,12],[66,3],[82,8],[97,2],[109,13]])})+bandana(tr('M33 28Q80 0 127 28',T.corallo[1],2.600)+pois([[46,31],[63,24],[80,21.500],[97,24],[114,31]]))+veste(lato,GIALLO,{luce:[4,3]})+veste(lato2,GIALLO,{luce:[4,3]})+tr('M50 124Q80 137 110 124',T.notte[1],7)+tr('M50 123Q80 136 110 123',T.notte[0],4.600)+vol(rr(72,122,16,14,4),'corallo',{luce:[2,2]})+tr('M77 129H83','#fff',2.800)})();

C.sciatore=(()=>{const cupola='M35 22C35 -8 54 -23 80 -23C106 -23 125 -8 125 22Z',risvolto='M36 13Q80 -5 124 13Q130 16 130 23Q130 32 123 31Q80 13 37 31Q30 32 30 23Q30 16 36 13Z',occ='M53 -4Q80 -12 107 -4Q114 -1 113 6Q111 17 101 17Q90 17 85.500 11.500Q80 8 74.500 11.500Q70 17 59 17Q49 17 47 6Q46 -1 53 -4Z';
  return fronte(risvolto,6)+vol(cupola,'azzurro',{luce:[5,3]})+vol(risvolto,'bianco',{luce:[3,5],poi:tr('M46 6L44 34M58 2L57 30M70 -1V27M82 -1L83 27M94 0L96 29M106 3L108 32M117 8L119 34',T.bianco[1],2.800)})+tr('M35 12L48 6M125 12L112 6',T.notte[0],7.500)+su(occ,cupola+risvolto,'azzurro',2,4,.4)+vol(occ,['#FFB454','#F08A3C','#FFE0A8'],{luce:[4,3]})+tr('M58 9L67 -1M66 11L74 2',T.luce[2],3.200)+tr(occ,T.notte[0],5)+vol(el(80,-30,12.500),'bianco',{luce:[3,3]})+
    giro('corallo',{poi:tr('M58 100L62 114M80 104V120M102 100L98 114','#fff',4.600)})+coda('M94 105C102 113 106 125 102 139L88 142C90 130 88 118 82 110Z','M89 130.500Q97 131 104 127','corallo','#fff')+vol(rr(80,100,17,13.500,6),'corallo',{luce:[2.400,2.600]})})();

C.cuffie=cuffie('azzurro',['#3F8FE0','#2767B5','#9CCBFF','#1B5795'])+tr('M25 63C25 84 38 95 53 95',T.azzurro[1],5)+tr('M24.500 62C24.500 83 37.500 94 52 94',T.azzurro[0],3)+vol(rr(48,88,17,12.500,6),'corallo',{luce:[2,2.400],lampo:[54,91.500,2.600,1.400,0]});

C.atleta=bandana(tr('M30 35Q80 7 130 35','#fff',4.600))+veste(canotta,'bianco',{luce:[4,3],poi:tr('M44 124Q80 137 116 124',T.azzurro[0],8)})+
  dentro(SOTTO,tr('M66 92L78 114M94 92L82 114',T.corallo[1],5.600),tr('M65.500 92L77.500 114M93.500 92L81.500 114',T.corallo[0],3.800))+su(el(80,122,10),canotta,'bianco',2.400,2.400,.8)+moneta(80,122,10);

C.apicoltore=(()=>{const cupola='M45 24C45 -4 58 -17 80 -17C102 -17 115 -4 115 24Q80 9 45 24Z',nastro='M45 12Q80 -3 115 12L115 26Q80 10 45 26Z',tesa='M46 20Q80 7 114 20Q138 23 151 33Q157 40 148 43Q130 45 114 36Q80 24 46 36Q30 45 12 43Q3 40 9 33Q22 23 46 20Z',P=['#FFE6AE','#E3B566','#FFF6D8','#B07E33'],velo='M18 38Q80 18 142 38C146 62 143 84 137 101Q129 107 122 102Q113 110 104 105Q93 112 80 107Q67 112 56 105Q47 110 38 102Q31 107 23 101C17 84 14 62 18 38Z';
  // la rete è fitta ai lati, come due tende aperte: davanti agli occhi resta un velo appena
  const tenda='M10 34L52 34C40 50 36 80 46 107L20 106C12 84 8 60 10 34Z',tenda2='M150 34L108 34C120 50 124 80 114 107L140 106C148 84 152 60 150 34Z',maglie=tr('M18 34L28 108M28 34L37 108M38 32L42 104M142 34L132 108M132 34L123 108M122 32L118 104M8 52H46M8 65H42M8 78H42M8 91H44M152 52H114M152 65H118M152 78H118M152 91H116','#fff',2.200);
  return dentro(velo,p(tenda+tenda2,'#fff',.42),dentro(tenda+tenda2,maglie),tr('M52 34C40 50 36 80 46 107M108 34C120 50 124 80 114 107','#fff',3))+tr('M24 103Q32 109 39 104Q48 112 57 107Q68 114 81 109Q94 114 105 107Q114 112 123 104Q130 109 138 103',T.bianco[1],4.600)+tr('M23 101Q31 107 38 102Q47 110 56 105Q67 112 80 107Q93 112 104 105Q113 110 122 102Q129 107 137 101','#fff',4.600)+
    vol(cupola,P,{luce:[5,3],lampo:[61,-7,8,3,-30],poi:tr('M44 3Q80 -12 116 3M50 -6Q80 -19 110 -6',P[1],2.200)})+vol(nastro,'bruno',{luce:[3,3]})+su(tesa,nastro,'bruno',0,-3,.4)+fronte(tesa)+vol(tesa,P,{luce:[2.600,4],lampo:[38,26,12,2.200,-10]})+tr('M20 36Q31 37 42 31Q80 17 118 31Q129 37 140 36',P[1],2.200)+ape(104,8,1.050)})();

C.orologiaio=(()=>{const cupola='M33 27C24 12 42 -12 80 -12C118 -12 136 12 127 27Q80 8 33 27Z',tesa='M42 24Q80 8 118 24Q130 29 131 36Q128 42 118 39Q80 25 42 39Q32 42 29 36Q30 29 42 24Z',lente=el(101,12,12.500);
  return vol(cupola,'viola',{luce:[5,4],lampo:[52,2,11,4,-28],poi:tr('M80 -12Q83 2 82 22M58 -8Q46 4 46 22M102 -8Q116 4 115 22',T.viola[1],2.800)})+vol(rr(74,-16,12,8,4),'viola',{luce:[2,2]})+su(tesa,cupola,'viola',0,-3.500,.4)+fronte(tesa)+vol(tesa,'notte',{luce:[2.400,4],lampo:[52,24,11,1.800,-12]})+
    // il monocolo alzato, con la sua catenella
    tr('M112 19C116 30 126 33 128 24',T.oro[1],3.400)+su(lente,cupola+tesa,'viola',3,3,.6)+p(lente,'#CFEBFF')+tr('M95 13L103 5M100 17L107 10','#fff',3)+tr(lente,T.oro[1],6.400)+g('translate(-.8 -.8)',tr(lente,T.oro[0],4.400))+
    // il panciotto e l'orologio da taschino
    veste('M54 86C47 92 47 100 51 107L47.500 129Q47 134 51 136.500Q61 142.500 69 145Q72 146 74 143.500L80 137L86 143.500Q88 146 91 145Q99 142.500 109 136.500Q113 134 112.500 129L109 107C113 100 113 92 106 86L82 116H78Z','viola',{luce:[4,2.600]})+tr('M64 114Q66 126 78 124',T.oro[1],3)+su(el(90,125,11),BUSTO,'viola',2,2,.5)+vol(rr(86.500,109.500,7,7,2.500),'oro',{luce:[1.500,1.500]})+vol(el(90,125,11.500),'oro',{luce:[2,2]})+p(el(89.700,124.700,7.600),'#fff')+tr('M89.700 119.800V125L93 126.500',T.notte[0],2.400)})();

C.bottegaio=(()=>{const busta='M41 -14Q80 -28 119 -14L124 29Q80 9 36 29Z',bordo='M37 11Q80 -8 123 11L125 31Q80 12 35 31Z',riga=[[-1,38.500],[1,57],[3,80],[5,103],[7,121.500]].map(([,x])=>`M${80+(x-80)*.9} -26L${80+(x-80)*1.05} 34`).join('');
  return fronte(bordo,6)+vol(busta,'bianco',{luce:[5,3],poi:tr(riga,T.menta[0],10.500)})+su(bordo,busta,'bianco',0,-4,.8)+vol(bordo,'menta',{luce:[4,4],lampo:[53,13,10,2.400,-17]})+
    grembiule('menta',{lacci:'menta'})+tasca(62,116,36,20,'bianco')+foglia(71,117,13,-24)+foglia(73,117,13,22)+vol(el(86,114,7.500),'corallo',{luce:[1.800,1.800]})+vol(`M62 117H98V126Q98 136 80 136Q62 136 62 126Z`,'bianco',{luce:[2.400,2.400]})})();

C.impiegato=occhiali('notte',15.500)+(()=>{const sx='M58 84L50 101L67 114L80 101Z',dx='M102 84L110 101L93 114L80 101Z',crav='M75 109L69 130L80 142L91 130L85 109Z';
  // la matita dietro l'orecchio
  return g('translate(127 30) rotate(40)',vol('M-3.800 12V-22H3.800V12Z','oro',{luce:[2.600,0]}),vol('M-3.800 -21.500L0 -30L3.800 -21.500Z','crema',{luce:[2,0]}),p('M-1.700 -26L0 -30L1.700 -26Z',T.notte[0]),vol(rr(-3.800,9,7.600,8,3),'corallo',{luce:[2,1]}))+
    dentro(SOTTO,su(crav,BUSTO,PELLE,3,2,.45),vol(crav,'corallo',{luce:[3,2],poi:tr('M66 122L84 112M70 133L92 120',T.corallo[2],3)}),su(sx+dx,BUSTO,PELLE,2,2.600,.4),vol(sx,'bianco',{luce:[2,2.400]}),vol(dx,'bianco',{luce:[3,2.400]}),su(TESTA,sx+dx,'bianco',1.500,5,.6))+vol(tondo([[72,100],[88,100],[85,112],[75,112]],3),'corallo',{luce:[2,2]})})();

C.imbianchino=(()=>{const vela=tondo([[80,-36],[126,22],[80,8],[34,22]],[7,6,40,6]),tesa='M27 20Q80 -4 133 20L137 37Q80 13 23 37Z',carta=['#FFF6E4','#DCCBB0','#FFFFFF','#A8977F'];
  return vol(vela,carta,{luce:[5,2],poi:tr('M80 -36V10',carta[1],2.800)+tr('M66 -9H73M58 0H73M87 -9H95M87 0H103',carta[3],2.800)})+fronte(tesa,5)+vol(tesa,carta,{luce:[3,4],poi:tr('M36 24Q42 21 48 19M35 30Q42 27 49 25M110 19Q117 21 124 24',carta[3],2.800)})+
    // la macchia di vernice, con la goccia
    su('M92 -4C100 -9 111 -3 112 6C120 9 119 18 112 18L111 27Q108 32 105 27L104 17C96 20 88 16 90 8C86 3 87 -2 92 -4Z',vela+tesa,PELLE,1.600,2,.3)+vol('M92 -4C100 -9 111 -3 112 6C120 9 119 18 112 18L111 27Q108 32 105 27L104 17C96 20 88 16 90 8C86 3 87 -2 92 -4Z','menta',{luce:[2.400,2.400],lampo:[97,0,4,2,-24]})+
    dentro(SOTTO,tr('M66 106L57 86M94 106L103 86',T.bianco[1],7))+veste(SALOPETTE,'bianco',{luce:[4,3]})+[[66,106.500],[94,106.500]].map(([x,y])=>vol(el(x,y,4),'azzurro',{luce:[1,1]})).join('')+ell([64,128,5.500,4.500],T.menta[0])+ell([72,121,2.600],T.menta[0])+ell([97,134,5,4],T.corallo[0])+ell([92,117,3.200],T.azzurro[0])})();

C.guardiano=(()=>{const cupola='M43 24C42 -2 56 -15 80 -15C104 -15 118 -2 117 24Q80 8 43 24Z',tesa='M44 19Q80 5 116 19Q139 26 151 44Q155 53 146 54Q129 45 114 36Q80 24 46 36Q31 45 14 54Q5 53 9 44Q21 26 44 19Z',giacca='M52 84C45 91 45 100 49 106L45 137Q80 154 115 137L111 106C115 100 115 91 108 84Z';
  return vol(cupola,GIALLO,{luce:[5,3],lampo:[61,-4,8,3.400,-34],poi:tr('M80 -15V20M61 -11Q53 2 53 20M99 -11Q107 2 107 20',GIALLO[1],3)})+su(tesa,cupola,GIALLO,0,-3.500,.5)+fronte(tesa)+vol(tesa,GIALLO,{luce:[2.800,4],lampo:[37,28,13,2.400,-24]})+tr('M20 44Q32 33 46 28Q80 15 114 28Q128 33 140 44',GIALLO[1],2.400)+
    veste(giacca,GIALLO,{luce:[5,3],poi:tr('M80 100V152',GIALLO[1],3)})+dentro(SOTTO,su('M60 84L46 101L66 117L80 102L94 117L114 101L100 84Z',giacca,GIALLO,1.500,3,.5),vol('M60 84L46 101L66 117L80 102Z',GIALLO,{luce:[2,3]}),vol('M100 84L114 101L94 117L80 102Z',GIALLO,{luce:[3,3]}),tr('M47 101L66 116L79 103M113 101L94 116L81 103',GIALLO[1],2.200))+[[80,120],[80,133]].map(([x,y])=>tr(`M${x-7} ${y+1}H${x+7}`,T.notte[1],6)+tr(`M${x-7} ${y}H${x+7}`,T.notte[0],4)).join('')})();

C.ballerino=(()=>{
  // due stelle piene, un po' aperte verso l'alto, con il buco tondo per gli occhi (l'ellisse gira al contrario: così buca)
  const st=(x,a)=>{const P=Array.from({length:10},(_,i)=>{const q=(a-90+i*36)*Math.PI/180,k=i%2?17.500:28;return[x+Math.cos(q)*k,45+Math.sin(q)*k]});return tondo(P,[5,2,5,2,5,2,5,2,5,2])},buco=x=>`M${x-12.800} 46A12.800 13.800 0 1 0 ${x+12.800} 46A12.800 13.800 0 1 0 ${x-12.800} 46Z`,sx=st(59.500,-9)+buco(62.500),dx=st(100.500,9)+buco(97.500),d=sx+dx,K=['#FF8CC8','#D9569C','#FFD3EC'];
  return p(el(62.500,46,13,14)+el(97.500,46,13,14),'#FFB7E0',.16)+tr('M38 41L31 39M122 41L129 39','#D9569C',5)+su(d,TESTA,PELLE,1.200,3,.4)+vol(dx,K,{luce:[1.800,1.800],lampo:[106,27,1.800,3.600,28]})+su(sx,dx,K[1],2.600,1.500,.8)+vol(sx,K,{luce:[1.800,1.800],lampo:[53.500,25,2,5,14]})+papillon('azzurro')})();
