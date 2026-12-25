// Il Ponte di Rialto, Venezia: un arco solo di pietra, due rampe che salgono, sei arcate per parte e il portico al centro.
import {T,R,rr,el,arco,tondo,curva,p,tr,ell,g,dentro,vol,su,fino,occhio,f} from '../../../sito/mano.js';
export const S={};
S.rialto=()=>{
  const riva=x=>206-(x<150?x+34:334-x)*(78/146),               // la linea della rampa
    CORPO='M-34 204L112 128H188L334 204V276H266C262 206 210 170 150 170C90 170 38 206 34 276H-34Z',
    ACQUA=rr(-44,262,388,40,19),chi=[CORPO,'avorio'],
    ala=s=>{const x=v=>s>0?v:300-v,L=T.pietra,F=tondo([[x(-30),200],[x(-30),158],[x(114),84],[x(114),126]],3),TT=tondo([[x(-36),166],[x(-36),152],[x(118),72],[x(118),88]],4);
      return su(F,CORPO,'avorio',0,10,.35)+vol(F,'avorio',{luce:[s>0?3:-1,3]})+su(TT,F,'avorio',0,5,.5)+
        R(6,i=>{const a=-26+i*23.4,X=s>0?a:300-a-15,y=riva(a+7.5),D=arco(X,y-44,15,36);return vol(D,[T.notte[0],T.notte[1],T.notte[2]],{luce:[3,3]})+fino(p(arco(X+3.5,y-36,8,18),T.luce[0],.9))})+
        vol(TT,'pietra',{luce:[3,3.5]})},
    PO=rr(110,52,80,78,4),FR=tondo([[150,18],[200,52],[196,62],[104,62],[100,52]],[12,8,4,4,8]),AP=arco(130,74,40,56);
  return{box:[-48,12,396,292],terra:[150,300,190,8],d:
    // l'acqua del Canal Grande
    vol(ACQUA,'mare',{luce:[4,5]})+dentro(ACQUA,[[-20,274,46],[70,290,60],[176,276,40],[240,292,54]].map(([x,y,w])=>tr(`M${x} ${y}q${w/4} -5 ${w/2} 0t${w/2} 0`,T.mare[2],3.4)).join(''))+
    // l'ombra dell'arco sull'acqua, poi il ponte
    dentro(ACQUA,p('M34 262H266V270C220 282 80 282 34 270Z',T.mare[1],.55))+
    vol(CORPO,'avorio',{luce:[5,6]})+dentro(CORPO,tr('M34 280C38 206 90 170 150 170S262 206 266 280',T.pietra[1],19)+tr('M34 280C38 206 90 170 150 170S262 206 266 280',T.pietra[0],13)+
      fino(R(13,i=>{const a=(-78+i*13)*Math.PI/180;return`M${f(150+Math.sin(a)*108)} ${f(276-Math.cos(a)*100)}L${f(150+Math.sin(a)*122)} ${f(276-Math.cos(a)*115)}`}).replace(/^/,`<path fill="none" stroke="${T.pietra[1]}" stroke-width="3" stroke-linecap="round" d="`)+'"/>'))+
    fino([[-14,232,26],[-22,250,30],[286,232,26],[292,250,30]].map(([x,y,w])=>tr(`M${x} ${y}h${w}`,T.avorio[1],3.4)).join(''))+
    ala(1)+ala(-1)+
    // il parapetto che segue la rampa
    vol(tondo([[-38,212],[-38,198],[110,121],[190,121],[338,198],[338,212],[188,135],[112,135]],3),'bianco',{luce:[2.5,4]})+fino(R(9,i=>tr(`M${-25+i*16} ${f(197.5-i*8.32)}v5.5M${325-i*16} ${f(197.5-i*8.32)}v5.5`,T.bianco[1],3)))+
    // il portico al centro
    su(PO,CORPO,'avorio',7,2,.3)+vol(PO,'avorio',{luce:[8,3]})+vol(AP,T.vetro,{luce:[5,5]})+tr('M130 130V94A20 20 0 0 1 170 94V130',T.bianco[0],5)+[114,176].map(x=>vol(rr(x,66,10,64,3),'bianco',{luce:[3.5,1]})).join('')+
    vol(rr(106,118,88,14,4),'bianco',{luce:[3,4]})+fino(R(6,i=>tr(`M${120+i*12} 121.500v5.500`,T.bianco[1],3)))+
    su(FR,PO,'avorio',0,6,.5)+vol(FR,'pietra',{luce:[4,5],lampo:[132,40,9,3.6,-38]})+vol(tondo([[150,31],[176,50],[124,50]],4),'avorio',{luce:[-1.500,-1.500]})+
    // i pali per legare le barche
    [[286,214],[306,226]].map(([x,y])=>{const D=rr(x,y,10,70,4);return vol(D,'bianco',{luce:[3.5,0]})+dentro(D,R(5,i=>tr(`M${x-4} ${y+18+i*15}l18 -9`,T.corallo[0],6)))+vol(el(x+5,y-1,6.6),'oro',{luce:[1.8,1.8]})}).join('')+
    // la gondola: scafo scuro, ferro a pettine davanti, i cuscini rossi, il gatto che si fa portare
    p('M56 288C96 296 176 296 214 284L210 292C170 302 92 302 60 294Z',T.mare[1],.8)+
    vol('M34 246C40 262 52 270 74 272C120 276 168 274 200 268C216 264 226 254 230 240C234 262 226 282 204 288C160 298 100 298 66 290C44 284 32 268 34 246Z','notte',{luce:[3,4]})+tr('M50 268C90 282 170 282 216 264',T.oro[0],3.4)+
    vol('M226 246C224 234 230 224 240 224C244 224 244 230 240 231L240 236H246V240H240V245H246V249H239L236 256Z','acciaio',{luce:[1.500,1.500]})+
    vol(rr(118,252,44,24,8),'corallo',{luce:[4,4]})+vol(rr(110,262,60,14,7),'corallo',{luce:[4,4]})+
    vol('M88 274C84 262 88 252 98 250C108 250 114 260 112 274Z','arancio',{luce:[3,2]})+vol('M86 246L84 232L93 238H103L112 232L110 246C110 254 104 258 98 258C92 258 86 254 86 246Z','arancio',{luce:[2.6,2.6]})+[93,103].map(x=>ell([x,246,2],T.bruno[1])).join('')+tr('M96 250.500q2 2 4 0',T.bruno[1],1.8)}};
export default S;
