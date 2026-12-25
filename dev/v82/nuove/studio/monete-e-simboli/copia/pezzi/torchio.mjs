// Il bilanciere: la pressa a vite con cui le zecche battevano le monete. Disegnato a pezzi, così si muove.
// Quadro 0 0 400 430, terra a y=410. palle(a) dà la posizione delle due palle quando il braccio è girato di a gradi.
import {T,R,rr,el,arco,tondo,p,tr,ell,g,dentro,vol,su,fino,f} from '../../../../sito/mano.js';
export const SMALTO=['#2FA57C','#1C755A','#5FD0A6','#125240'];
const TEL='M88 372V160C88 104 130 78 200 78S312 104 312 160V372H262V176C262 146 240 130 200 130S138 146 138 176V372Z',BASE=rr(52,352,296,58,16),SOTTO=rr(74,336,252,30,10);
// quello che sta fermo: telaio, base, incudine
export const telaio=()=>vol(BASE,SMALTO,{luce:[6,6],lampo:[98,364,20,4]})+su(TEL,SOTTO,SMALTO,8,4,.4)+vol(SOTTO,SMALTO,{luce:[5,5]})+tr('M78 392H322','#FFCF3F',4)+
  vol(TEL,SMALTO,{luce:[8,6],lampo:[118,132,9,22,34]})+tr('M113 352V166C113 126 146 104 200 104S287 126 287 166V352','#FFCF3F',4)+
  [[113,346],[287,346]].map(([x,y])=>vol(el(x,y,9),'oro',{luce:[2.4,2.4]})).join('')+
  // la madrevite in cima
  vol(rr(166,62,68,40,12),'oro',{luce:[6,5],lampo:[184,72,9,3.4,-20]})+tr('M180 70V94M200 70V94M220 70V94',T.oro[1],3.4);
export const incudine=()=>vol(tondo([[150,352],[162,322],[238,322],[250,352]],[4,8,8,4]),'acciaio',{luce:[6,4]})+vol(rr(164,308,72,18,7),'acciaio',{luce:[4,4],lampo:[182,313,9,2.4]});
// quello che scende: vite, testa, conio (a riposo; si sposta in y)
export const vite=()=>vol(rr(187,2,26,196,9),'oro',{luce:[7,0]})+dentro(rr(187,2,26,196,9),R(15,i=>tr(`M184 ${10+i*13}l32 -9`,T.oro[1],3.6)))+
  vol(rr(152,186,96,34,11),SMALTO,{luce:[6,5]})+vol(rr(162,214,76,42,9),'acciaio',{luce:[7,4],lampo:[180,222,10,3]})+vol(rr(170,250,60,14,6),'acciaio',{luce:[4,3]});
export const mozzo=()=>vol(el(200,14,23,17),'oro',{luce:[4,3.4],lampo:[192,7,7,3,-20]});
// il braccio visto girare: c = coseno dell'angolo
export const braccio=c=>{const l=Math.max(6,Math.abs(150*c));return vol(rr(200-l,6,2*l,17,8),'acciaio',{luce:[0,5]})};
export const palla=()=>vol(el(0,0,29),'corallo',{luce:[6,6],lampo:[-9,-11,8,4.6,-35]});
// il tondello: la moneta prima di essere battuta
export const quadro=()=>`<g data-p="dietro"></g>${telaio()}<g data-p="incudine">${incudine()}</g><g data-p="moneta"></g><g data-p="vite">${vite()}<g data-p="braccio"></g>${mozzo()}</g><g data-p="davanti"></g>`;
export const fermo=(giu=0,a=20)=>{const c=Math.cos(a*Math.PI/180),s=Math.sin(a*Math.PI/180),P=v=>`<g transform="translate(${f(200+v*150*c)} ${f(14.5+v*9*s+giu)}) scale(${f(1+v*s*.14)})">${palla()}</g>`;
  return(s>0?P(-1):P(1))+telaio()+incudine()+`<g transform="translate(0 ${giu})">${vite()}${braccio(c)}${mozzo()}</g>`+(s>0?P(1):P(-1))};
