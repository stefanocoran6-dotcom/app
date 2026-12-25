// Il Tempio di Saturno, Foro Romano: il podio alto, sei colonne di granito grigio davanti e una di granito rosa dietro a ogni angolo, capitelli ionici, la trabeazione con l'iscrizione, sopra i resti in mattoni.
// Nel podio si apriva la porticina dell'aerarium, il tesoro dello Stato. Il dettaglio che fa sorridere: a guardia c'è un'oca del Campidoglio con l'elmo.
import {T,R,rr,el,arco,tondo,curva,p,tr,ell,g,dentro,vol,su,fino,f,ciuffo} from '../../../sito/mano.js';
export const S={};
const TRAV=['#FFE8C2','#DDB680','#FFF7E2','#B98A4E'],GRIGIO=['#CFCBE4','#9F98C4','#ECEAF8','#7C74A6'],ROSATO=['#F5B79C','#CC8066','#FFD8C6','#A55E46'],MATT=['#EE9A6C','#BE683F','#FFC6A2','#8F4726'];
const colonna=(x,t,y0,y1,s=1)=>{const a=11.500*s,b=9.600*s,d=`M${f(x-a)} ${y1}C${f(x-a+.4)} ${f(y1-34)} ${f(x-b-.4)} ${f(y0+38)} ${f(x-b)} ${y0}H${f(x+b)}C${f(x+b+.4)} ${f(y0+38)} ${f(x+a-.4)} ${f(y1-34)} ${f(x+a)} ${y1}Z`;
  return vol(d,t,{luce:[6.500*s,0]})+vol(rr(x-15*s,y1-9,30*s,10,4.500),'bianco',{luce:[4,3]})+
    // il capitello ionico: il cuscino e i due riccioli
    vol(rr(x-15*s,y0-9,30*s,9,3),'bianco',{luce:[4,2.600]})+[-1,1].map(k=>vol(el(x+k*13*s,y0-1.500,6.200*s),'bianco',{luce:[1.8,1.8]})+fino(tr(`M${f(x+k*13*s+2)} ${y0-1.500}a2 2 0 1 0 -2 2`,'#A79BD0',1.5))).join('')};
const oca=(x,y,s=1,giro=1)=>g(`translate(${x} ${y}) scale(${s*giro} ${s})`,tr('M-4 -6V3h7M8 -6V3h7',T.arancio[1],3.6)+
  vol('M-30 -30C-24 -38 -6 -40 6 -34C16 -30 20 -20 16 -11C12 -2 -8 0 -18 -6C-26 -12 -28 -20 -36 -32C-34 -33 -32 -32 -30 -30Z','bianco',{luce:[4,4]})+
  vol('M4 -30C0 -44 2 -58 6 -66C10 -72 22 -70 22 -62C20 -54 16 -46 19 -34C20 -24 8 -20 4 -30Z','bianco',{luce:[3.600,2]})+
  // il mantello rosso, l'ala, l'elmo con la cresta, il becco
  vol('M2 -37C10 -33 18 -34 21 -38C24 -34 23 -29 19 -27C10 -24 2 -28 -2 -31C-14 -26 -26 -16 -30 -4C-36 -18 -26 -34 2 -37Z','corallo',{luce:[2.600,3]})+vol('M-14 -26C-6 -30 6 -26 8 -18C4 -9 -10 -8 -20 -14C-16 -17 -16 -22 -14 -26Z','bianco',{luce:[2.600,2.600]})+
  vol('M20 -66C28 -67 36 -63 38 -59C34 -56 26 -55 20 -57Z','arancio',{luce:[1.6,2]})+
  vol('M0 -70C-6 -86 14 -96 26 -84C29 -81 29 -78 27 -77C16 -80 8 -76 6 -66Z','corallo',{luce:[3,3]})+vol('M3 -62C1 -78 24 -82 25 -67L25 -65C18 -68 12 -66 11 -58C10 -53 4 -54 3 -62Z','oro',{luce:[3,2.600]})+
  ell([17.500,-62.500,2.300,2.700],'#40291F')+ell([18.400,-63.500,.85],'#fff'));
S.saturno=()=>{
  const X=R=>Array.from({length:6},(_,i)=>50+i*40),PODIO=rr(20,212,260,86,4),PINO='M-44 104C-52 92 -40 78 -24 80C-18 66 6 62 14 74C28 66 48 76 46 90C58 96 52 110 40 110H-34C-40 110 -43 108 -44 104Z';
  return{box:[-50,26,338,276],terra:[134,300,164,9],d:
    // un pino di Roma
    vol('M-8 298C-4 240 -10 170 0 106H10C6 170 8 240 12 298Z','legno',{luce:[5,0]})+fino(tr('M2 150C10 136 20 124 28 112M0 140C-8 128 -16 120 -24 110',T.legno[1],4.400))+vol(PINO,'verde',{luce:[7,8],lampo:[-14,84,9,3.600,-14]})+
    // le due colonne rosa, dietro agli angoli
    colonna(31,ROSATO,112,206,.92)+colonna(269,ROSATO,112,206,.92)+
    // le sei davanti
    X().map(x=>colonna(x,GRIGIO,112,212)).join('')+
    // la trabeazione, con l'iscrizione accennata
    vol(rr(24,84,252,21,3),'bianco',{luce:[8,4]})+fino(dentro(rr(24,84,252,21,3),R(3,r=>R(24,i=>(i*7+r*5)%9===4?'':p(rr(34+i*9.700,87.500+r*4.600,i%4===1?3:6,2.300,1),'#BDB2DC')))))+vol(rr(16,72,268,14,5),TRAV,{luce:[9,5]})+su(rr(16,72,268,14,5),rr(24,84,252,21,3),'#B5AAD6',0,5,.45)+
    // i resti in mattoni con gli archi di scarico
    (()=>{const M=tondo([[44,74],[44,58],[66,50],[82,54],[96,40],[128,34],[150,42],[172,38],[196,50],[222,46],[240,60],[244,74]],[2,5,5,5,6,6,6,6,6,6,6,2]);return vol(M,MATT,{luce:[6,5]})+dentro(M,fino(R(4,r=>R(16,i=>tr(`M${40+i*14+(r%2)*7} ${70-r*8}h8`,MATT[1],1.8,.6))))+[92,150,206].map(x=>tr(`M${x-13} 76a13 13 0 0 1 26 0`,MATT[1],7)+tr(`M${x-13} 75a13 13 0 0 1 26 0`,TRAV[0],4)+p(`M${x-9} 76a9 9 0 0 1 18 0Z`,'#7C3F26')).join(''))+fino(ciuffo(66,51,.5)+ciuffo(186,46,.55)+ciuffo(232,55,.4))})()+
    // il podio di travertino
    vol(PODIO,TRAV,{luce:[12,0]})+dentro(PODIO,R(4,r=>R(8,i=>fino(tr(`M${20+i*40+(r%2)*20} ${230+r*18}v14`,TRAV[1],2.200)))+tr(`M20 ${228+r*18}H280`,TRAV[1],2.200)))+vol(rr(12,206,276,13,5),TRAV,{luce:[9,4.500]})+su(rr(12,206,276,13,5),PODIO,TRAV[3],0,5,.4)+
    // la porticina del tesoro: dentro è tutto oro
    p(rr(112,236,56,62,3),TRAV[3])+p(rr(118,243,44,55,2),'#5B3524')+dentro(rr(118,243,44,55,2),p(el(140,302,30,34),'#FFB52E')+R(13,i=>ell([120+(i*11)%42,292-((i*17)%26),6.500,3],i%3?T.oro[0]:T.oro[2])+tr(`M${115.500+(i*11)%42} ${293.500-((i*17)%26)}a6.500 3 0 0 0 10 0`,T.oro[1],1.5)))+vol(rr(106,231,68,9,3),TRAV,{luce:[5,3]})+
    vol(tondo([[96,240],[118,244],[118,298],[96,304]],2),'legno',{luce:[4,0]})+tr('M98 256L117 258M98 286L117 285',T.legno[3],3)+ell([112,272,2.400],T.oro[0])+
    // il prato e qualche moneta scappata fuori
    vol('M-22 302C-14 292 30 290 70 294C130 290 210 291 262 294C280 295 288 299 286 302Z','verde',{luce:[2,3]})+fino(ciuffo(36,295,.6)+ciuffo(262,296,.6))+[[150,297],[166,301],[132,301]].map(([x,y])=>vol(el(x,y,8,3.600),'oro',{luce:[1.6,1.200]})).join('')+
    // un pezzo di colonna caduto, e l'oca di guardia
    vol(rr(28,276,40,22,8),GRIGIO,{luce:[4,5]})+vol(el(66,287,7,11),GRIGIO,{luce:[1.6,1.6]})+
    vol(el(214,297,17,5),'corallo',{luce:[2,1.4]})+oca(206,295,.92,-1)}};
export default S;
