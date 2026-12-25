// Palazzo San Giorgio a Genova, il lato medievale (1260): il portico di pietra con cinque archi a punta, i mattoni, le grandi polifore, i merli a coda di rondine.
// Il dettaglio che fa sorridere: il drago di San Giorgio, che qui dorme sulle monete invece di combattere.
import {T,R,rr,el,arco,tondo,curva,p,tr,ell,g,dentro,vol,su,fino,f,moneta} from '../../../sito/mano.js';
export const S={};
const punta=(x,y,w,h)=>`M${f(x)} ${f(y+h)}V${f(y+w*.8)}Q${f(x+w*.05)} ${f(y+w*.26)} ${f(x+w/2)} ${f(y)}Q${f(x+w*.95)} ${f(y+w*.26)} ${f(x+w)} ${f(y+w*.8)}V${f(y+h)}Z`,
  puntaBuca=(x,y,w,h)=>`M${f(x+w)} ${f(y+h)}V${f(y+w*.8)}Q${f(x+w*.95)} ${f(y+w*.26)} ${f(x+w/2)} ${f(y)}Q${f(x+w*.05)} ${f(y+w*.26)} ${f(x)} ${f(y+w*.8)}V${f(y+h)}Z`,
  buco=(x,y,w,h)=>`M${f(x+w)} ${f(y+h)}V${f(y+w/2)}A${f(w/2)} ${f(w/2)} 0 0 0 ${f(x)} ${f(y+w/2)}V${f(y+h)}Z`;
// il draghetto: origine a terra, al centro del mucchio
export const drago=(x,y,s=1)=>g(`translate(${x} ${y}) scale(${s})`,
  vol('M-66 2C-66 -10 -48 -20 -26 -22C0 -26 26 -24 44 -16C60 -12 70 -6 70 2Z','oro',{luce:[4,4]})+fino([[-50,-4],[-30,-10],[-8,-5],[16,-9],[40,-6],[56,-3],[-42,-13],[2,-14],[30,-15]].map(([a,b])=>ell([a,b,8,3.6],T.oro[1])+ell([a-.8,b-1.2,7,2.8],T.oro[2])).join(''))+
  // la coda gira davanti, il corpo, la cresta, l'ala
  vol('M20 -30C44 -30 56 -18 66 -26C72 -32 66 -40 59 -38C64 -50 84 -44 82 -26C80 -6 52 -4 20 -8Z','verde',{luce:[3,3]})+vol('M62 -36C54 -36 48 -42 48 -50C54 -47 57 -48 61 -52C64 -48 70 -47 74 -48C74 -42 70 -36 62 -36Z','corallo',{luce:[2,2]})+
  [[-16,-55,-26],[0,-62,-8],[17,-60,12],[31,-51,34]].map(([a,b,q])=>g(`translate(${a} ${b}) rotate(${q})`,vol('M-9 9Q-5 -3 0 -10Q5 -3 9 9Z','corallo',{luce:[2,1]}))).join('')+
  vol('M-40 -14C-46 -44 -14 -64 10 -58C36 -52 48 -32 42 -12C24 -6 -22 -6 -40 -14Z','verde',{luce:[5,5],lampo:[-10,-46,9,3.4,-24]})+
  vol('M-14 -8C-12 -20 8 -22 22 -20C34 -18 40 -12 38 -8Z','menta',{luce:[2.4,2.4]})+
  su('M-6 -40C-6 -64 18 -78 38 -70C30 -65 32 -57 38 -52C28 -53 25 -46 26 -38C14 -44 4 -38 -6 -40Z','M-40 -14C-46 -44 -14 -64 10 -58C36 -52 48 -32 42 -12C24 -6 -22 -6 -40 -14Z','verde',3,4,.5)+
  vol('M-6 -40C-6 -64 18 -78 38 -70C30 -65 32 -57 38 -52C28 -53 25 -46 26 -38C14 -44 4 -38 -6 -40Z','menta',{luce:[3,3]})+fino(tr('M-2 -42C6 -52 18 -62 32 -68M4 -42C12 -47 22 -52 31 -53',T.menta[1],2))+
  // la testa appoggiata, gli occhi chiusi, un filo di fumo
  vol('M-34 -38C-36 -48 -32 -54 -26 -58C-24 -50 -24 -44 -25 -38Z','avorio',{luce:[1.6,1.2]})+vol('M-48 -38C-52 -47 -50 -53 -46 -58C-42 -51 -40 -45 -40 -38Z','avorio',{luce:[1.6,1.2]})+
  vol(el(-40,-26,20,15),'verde',{luce:[3.4,3.4],lampo:[-46,-36,6,2.4,-16]})+vol(el(-57,-20,14,10.500),'verde',{luce:[2.6,2.6]})+
  tr('M-51 -29q5 4.500 10 0',T.verde[3],2.8)+tr('M-31 -30q3.500 3.500 7 0',T.verde[3],2.4)+ell([-63,-23,1.8,1.4],T.verde[3])+tr('M-68 -16q9 6 20 1',T.verde[3],2)+ell([-41,-20,4.4,3],T.rosa[0],.75)+
  vol(rr(-40,-12,20,9,4.500),'verde',{luce:[2,2]})+fino(tr('M-36 -6.500v3M-31 -6.500v3',T.verde[3],1.6))+
  fino([[-74,-32,4],[-81,-41,5.400],[-79,-53,7]].map(([a,b,r])=>vol(el(a,b,r),'bianco',{luce:[r*.3,r*.3]})).join('')));
S.sangiorgio=()=>{
  const X0=20,X1=280,W=X1-X0,MURO=rr(X0,72,W,140,3),PORT=rr(X0-6,206,W+12,88,3),
    passo=50.4,AR=R(5,i=>puntaBuca(X0+4.500+i*passo,218,41,82)),
    merlo=x=>`M${x} 76V46Q${x} 43 ${x+3} 44.500L${x+9.500} 53L${x+16} 44.500Q${x+19} 43 ${x+19} 46V76Z`,
    // una polifora: il grande arco tondo, dentro tante luci su colonnine
    poli=(x,y,w,h,n)=>{const l=(w-10)/n,A=arco(x,y,w,h),D=arco(x+3.500,y+3.500,w-7,h-3.500);return su(A,MURO,'mattone',5,4,.5)+vol(A,'avorio',{luce:[3.4,3.4]})+p(D,T.avorio[1])+
      R(n,i=>{const X=x+5+i*l+1.300,w2=l-2.600,yy=y+h*.36,hh=h*.64;return p(arco(X,yy,w2,hh),i%2?'#F8B93C':'#4C5AA0')+dentro(arco(X,yy,w2,hh),p(arco(X-w2*.3,yy+1.500,w2,hh),i%2?'#FFE27A':'#6C7CC4'))})+
      p(el(x+w/2,y+h*.22,w*.085),i=>i&&'')+ell([x+w/2,y+h*.215,w*.08],'#4C5AA0')+vol(rr(x-3,y+h-3,w+6,7,3),'bianco',{luce:[2.4,2]})};
  return{box:[0,-18,304,322],terra:[150,300,152,9],d:
    // la banchina
    vol(rr(-2,284,304,19,8),'pietra',{luce:[4,5]})+fino(R(9,i=>tr(`M${14+i*34} 293h13`,T.pietra[1],2.4)))+
    // la bandiera di San Giorgio
    tr('M150 60V-10',T.legno[1],3.8)+vol('M152 -10C164 -16 174 -5 194 -11V18C174 24 164 13 152 19Z','bianco',{luce:[3,3],poi:tr('M172 -16V24M150 5Q162 1 172 4.500T196 3',T.corallo[1],7)})+vol(el(150,-11,4),'oro',{luce:[1.2,1.2]})+
    // i merli, il muro di mattoni, le file di mattoni più scuri
    R(9,i=>vol(merlo(X0+1+i*29.900),'mattone',{luce:[4,2]}))+vol(MURO,'mattone',{luce:[13,0]})+
    fino([[30,88],[96,92],[252,88],[92,148],[186,90],[24,152],[182,152],[60,86],[222,150]].map(([x,y])=>tr(`M${x} ${y}h9M${x+5} ${y+6}h9`,T.mattone[1],2.4,.7)).join(''))+
    vol(rr(X0-4,70,W+8,9,4),'avorio',{luce:[12,3]})+fino(R(20,i=>p(`M${f(X0+2+i*12.900)} 79a4.600 4.600 0 0 0 9.200 0Z`,T.avorio[1])))+
    [32,113,194].map((x,i)=>poli(x,92,72,49,4)).join('').replace(/<path d="[^"]*" fill="i=>i&&''"\/>/g,'')+[32,113,194].map(x=>poli(x,152,72,47,4)).join('').replace(/<path d="[^"]*" fill="i=>i&&''"\/>/g,'')+
    // dentro il portico: il buio, il portone acceso, le botti
    p(rr(X0-2,210,W+4,80,2),'#3A3566')+dentro(rr(X0-2,210,W+4,80,2),p(rr(X0-20,206,W-2,90,2),'#4B4582')+vol(punta(134,232,33,62),'legno',{luce:[4,4]})+tr('M150.500 238V292',T.legno[3],2)+ell([146,266,2],T.oro[0])+ell([155,266,2],T.oro[0])+
      p(el(48,246,11),'#FFE27A',.25)+vol(rr(43,236,9,13,3),'luce',{luce:[2,2]})+tr('M47.500 218V236',T.notte[3],2))+
    vol(PORT+AR,'pietra',{luce:[9,4]})+vol(rr(X0-9,202,W+18,8,4),'bianco',{luce:[12,3]})+
    fino(R(4,i=>vol(rr(f(X0+45.500+i*passo-.300),244,9.300,6,2),'bianco',{luce:[2,1.6]}))+[[24,214],[264,214]].map(([x,y])=>tr(`M${x} ${y}h10`,T.pietra[1],2)).join(''))+
    // la lapide sopra l'arco di mezzo, due botti, una bitta con la cima
    vol(rr(56,266,24,28,8),'legno',{luce:[4,2]})+tr('M56 274H80M56 286H80',T.acciaio[1],3)+vol(rr(33,272,21,23,7),'legno',{luce:[4,2]})+tr('M33 279H54M33 289H54',T.acciaio[1],2.800)+
    vol('M6 298V284C2 282 2 274 8 274H20C26 274 26 282 22 284V298Z','notte',{luce:[3,2]})+tr('M5 291C12 295 18 295 24 290',T.iuta[1],4.600)+tr('M5 289.500C12 293.500 18 293.500 24 288.500',T.iuta[0],3)+
    drago(212,301,.94)+moneta(118,299,6)+moneta(132,301,5)}};
export default S;
