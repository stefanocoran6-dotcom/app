// I costumi di Rally. Stesso quadro del suo disegno: viewBox -34 -44 228 236, pose di fronte.
// TESTA è la sagoma della testa e PANCIA quella della pancia: ricevono l'ombra di quello che ci sta sopra.
import {T,R,rr,el,arco,tondo,curva,p,tr,ell,g,dentro,vol,su,fino,moneta} from './mano.js';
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
