// La Bocca della Verità, Roma: il disco di marmo (un metro e tre quarti) con il faccione barbuto; occhi, naso e bocca sono buchi veri. Marmo bianco con venature viola, contro il muro del portico, su un vecchio capitello.
// Il dettaglio che fa sorridere: un topolino in cravatta, con la valigetta, giura infilando la zampa e chiudendo gli occhi.
import {T,R,rr,el,arco,tondo,curva,p,tr,ell,g,dentro,vol,su,fino,f,ciuffo} from '../../../sito/mano.js';
export const S={};
const M=['#FDFAFF','#D2C7EA','#FFFFFF','#9F8FC6'],BUIO='#43386A',BUIO2='#6A5C96',INT=['#F3C27C','#D8994F','#FFDFAE','#B4772F'];
const spec=(fn)=>fn(1)+fn(-1),X=(x,k)=>f(150+(x-150)*k);
const riccio=(x,y,r,k=1)=>vol(el(x,y,r),M,{luce:[r*.22,r*.22]})+fino(tr(`M${f(x+r*.46*k)} ${f(y+r*.1)}A${f(r*.46)} ${f(r*.46)} 0 1 ${k>0?0:1} ${f(x)} ${f(y+r*.42)}`,M[1],2.4));
S.bocca=()=>{
  const C=[150,156],DISCO=el(...C,108),D2=el(...C,97),MURO='M18 296V104C18 30 78 -12 150 -12C222 -12 282 30 282 104V296Z',
    VISO='M96 134C94 92 206 92 204 134C206 166 194 200 150 204C106 200 94 166 96 134Z',
    BAFFO=k=>`M${X(150,k)} 187C${X(140,k)} 181 ${X(124,k)} 183 ${X(114,k)} 194C${X(107,k)} 203 ${X(97,k)} 203 ${X(91,k)} 197C${X(93,k)} 214 ${X(113,k)} 219 ${X(127,k)} 210C${X(136,k)} 204 ${X(143,k)} 199 ${X(150,k)} 198Z`,
    CIGLIO=k=>`M${X(102,k)} 131C${X(107,k)} 111 ${X(134,k)} 108 ${X(146,k)} 126C${X(147,k)} 133 ${X(141,k)} 135 ${X(137,k)} 131C${X(127,k)} 121 ${X(114,k)} 124 ${X(110,k)} 133C${X(107,k)} 139 ${X(100,k)} 138 ${X(102,k)} 131Z`;
  return{box:[8,-14,284,316],terra:[150,300,142,8.5],d:
    // il muro del portico: intonaco caldo, un arco di mattoni
    vol(MURO,'mattone',{luce:[8,6]})+dentro(MURO,fino(R(17,i=>{const a=(-90+i*11.25)*Math.PI/180;return tr(`M${f(150+116*Math.sin(a))} ${f(104-100*Math.cos(a))}L${f(150+136*Math.sin(a))} ${f(104-120*Math.cos(a))}`,T.mattone[1],2.4,.8)})+R(10,i=>tr(`M18 ${122+i*19}h16M264 ${122+i*19}h18`,T.mattone[1],2.4,.8))))+
    vol('M36 296V108C36 48 88 8 150 8C212 8 264 48 264 108V296Z',INT,{luce:[-6,-6]})+
    // il pavimento, il capitello che regge il disco
    vol(rr(14,287,272,14,5),'pietra',{luce:[6,5]})+vol(rr(104,278,92,14,5),M,{luce:[7,4]})+vol('M112 280C112 270 100 266 96 256H204C200 266 188 270 188 280Z',M,{luce:[7,4]})+fino(tr('M124 262C126 268 128 272 132 276M150 262V276M176 262C174 268 172 272 168 276',M[1],3))+
    // l'ombra del disco sul muro, il disco, l'anello
    `<path d="${DISCO}" transform="translate(9 9)" fill="${INT[1]}"/>`+vol(DISCO,M,{luce:[6,6]})+p(D2,M[1])+dentro(D2,`<path d="${D2}" transform="translate(4 4)" fill="#EFE9FA"/>`)+
    // le venature viola del marmo e una vecchia crepa
    dentro(DISCO,tr('M44 140C58 128 60 112 76 104M52 176C66 186 64 200 80 208M212 82C222 92 238 92 250 108M206 236C222 228 226 214 246 206M118 58C130 64 138 58 146 52','#C9B6EC',4,.75)+tr('M204 138L222 132L232 140L258 136',M[3],3))+
    // i capelli e la barba a riccioli
    R(20,i=>{const a=(i*18+9)*Math.PI/180;return riccio(f(150+76*Math.sin(a))*1,f(156-76*Math.cos(a))*1,16.500,Math.sin(a)>0?1:-1)})+R(8,i=>{const a=(108+i*20.600)*Math.PI/180;return riccio(f(150+56*Math.sin(a))*1,f(160-56*Math.cos(a))*1,16,Math.sin(a)>0?1:-1)})+
    // il viso: fronte, sopracciglia, occhi vuoti, naso, baffi, bocca aperta
    vol(VISO,M,{luce:[7,6]})+dentro(VISO,tr('M112 106C124 112 134 104 150 110M168 100C176 108 190 106 198 116','#D9CBF2',3.4,.9)+fino(tr('M130 112C140 108 160 108 170 112',M[1],3)))+
    spec(k=>p(el(X(125,k)*1,141,15.500,11),BUIO)+dentro(el(X(125,k)*1,141,15.500,11),p(el(X(125,k)*1+3,146,14,8),BUIO2))+tr(`M${X(108.500,k)} 145C${X(113,k)} 156 ${X(136,k)} 156 ${X(141.500,k)} 145`,M[1],4.500)+tr(`M${X(109,k)} 143.500C${X(114,k)} 154 ${X(135,k)} 154 ${X(141,k)} 143.500`,M[0],2.600)+vol(CIGLIO(k),M,{luce:[2.600,2.800]}))+
    p(rr(114,194,72,31,15),M[1])+p(rr(118,195,64,25,12.500),BUIO)+dentro(rr(118,195,64,25,12.500),p(el(154,221,34,12),BUIO2))+
    spec(k=>vol(BAFFO(k),M,{luce:[2.600,3]}))+
    vol('M141 130C139 148 130 158 126 168C124 180 138 184 150 184C162 184 176 180 174 168C170 158 161 148 159 130C156 122 144 122 141 130Z',M,{luce:[5,3.500]})+ell([139.500,176,5,3.400,-12],BUIO)+ell([160.500,176,5,3.400,12],BUIO)+
    vol('M124 222C136 232 164 232 176 222C178 232 166 238 150 238C134 238 122 232 124 222Z',M,{luce:[2.400,2.800]})+
    // lo sgabello, il topolino che giura, la valigetta
    vol('M44 300L50 262H58L55 300ZM102 300L96 262H88L91 300Z','legno',{luce:[2.400,0]})+tr('M52 284H94',T.legno[1],4)+vol(rr(38,254,70,11,5),'legno',{luce:[5,3.500]})+
    g('translate(74 254)',tr('M-20 -4C-38 -4 -46 -18 -38 -28C-32 -35 -42 -42 -48 -38',T.rosa[1],4)+tr('M-20 -5C-37 -5 -45 -18 -37 -28',T.rosa[0],2.400)+
      vol('M-22 0C-26 -26 -14 -42 2 -42C18 -42 26 -26 22 0Z','acciaio',{luce:[5,4]})+p('M-8 0C-10 -18 -4 -30 4 -30C12 -30 16 -18 14 0Z','#F1F4FB')+vol(el(-9,-1,9,4.500)+el(11,-1,9,4.500),'rosa',{luce:[2,1.600]})+
      vol(el(-14,-68,12)+'','acciaio',{luce:[2.600,2.600]})+p(el(-13.500,-67.500,7.500),T.rosino[0])+vol(el(16,-72,12),'acciaio',{luce:[2.600,2.600]})+p(el(16.500,-71.500,7.500),T.rosino[0])+
      vol('M-19 -50C-19 -66 -4 -72 8 -70C22 -67 32 -58 33 -52C33 -46 22 -38 6 -37C-8 -36 -19 -40 -19 -50Z','acciaio',{luce:[4,4]})+vol(el(33,-53,4.200),'rosa',{luce:[1,1]})+
      // gli occhi strizzati, la goccia di sudore, la bocca tirata
      tr('M-2 -57L5 -54L-2 -51M19 -58L12.500 -55L19 -52','#3B2A48',2.800)+tr('M13 -44.500q4 3 8 .5','#3B2A48',2.200)+vol('M-10 -66C-6 -60 -6 -55 -10 -55C-14 -55 -14 -60 -10 -66Z','mare',{luce:[.9,.9]})+
      // la cravatta, il braccio nella bocca, la valigetta
      vol('M-1 -35H8L6 -30L9 -14L4 -8L-1 -14L1 -30Z','corallo',{luce:[1.800,1.200]}))+
    g('',vol('M92 226C100 222 112 214 124 206C130 202 136 208 132 214C122 222 110 232 98 238Z','acciaio',{luce:[1.800,2.600]})+vol(el(130,208.500,6.500,5.500),'rosa',{luce:[1.400,1.400]}))+
    vol('M50 226C42 230 38 238 40 244C44 248 50 244 56 238Z','acciaio',{luce:[1.800,1.800]})+tr('M32 247C32 240 46 240 46 247',T.legno[3],3)+vol(rr(22,246,34,24,4),'legno',{luce:[4,3.500]})+fino(tr('M22 256H56',T.legno[3],2)+vol(rr(36,253,6,7,1.500),'oro',{luce:[1,1]}))+
    // un vaso con i limoni, per dare allegria
    g('translate(238 288)',vol(el(0,-54,22)+el(-14,-42,15)+el(15,-40,15),'verde',{luce:[5,5],lampo:[-9,-66,7,3.200,-28]})+[[-10,-46],[8,-58],[15,-38],[-2,-34]].map(([x,y])=>vol(el(x,y,5.400,4.600),'luce',{luce:[1.400,1.400]})).join('')+vol('M-16 -28H16L12 -2Q11 2 7 2H-7Q-11 2 -12 -2Z','corallo',{luce:[5,0]})+vol(rr(-19,-32,38,9,4),'corallo',{luce:[4,3]}))}};
export default S;
