// The Monument, Londra (1671-1677): la colonna dorica scanalata che ricorda l'incendio del 1666, con l'urna di fiamme dorate in cima, il piedistallo quadrato con il rilievo e i draghi agli angoli.
// Il dettaglio che fa sorridere: una papera pompiere (i primi pompieri delle assicurazioni erano barcaioli) crede che in cima bruci davvero, e la scala è corta.
import {T,R,rr,el,arco,tondo,curva,p,tr,ell,g,dentro,vol,su,fino,f,ciuffo} from '../../../sito/mano.js';
export const S={};
const PORTLAND=['#FFF6E2','#E3CDA2','#FFFFFF','#C9A970'];
// un drago di pietra seduto sullo spigolo, che guarda fuori: muso, corna, ala da pipistrello, coda a freccia
const drago=(x,y,s=1,giro=1)=>g(`translate(${x} ${y}) scale(${s*giro} ${s})`,
  vol('M7 -20C12 -34 18 -48 26 -56C28 -48 33 -44 41 -44C37 -37 38 -31 43 -26C35 -26 30 -20 27 -13C20 -16 13 -14 8 -8Z',PORTLAND,{luce:[2.600,2.600]})+fino(tr('M10 -17L26 -50M10 -15L37 -41M10 -12L38 -26',PORTLAND[1],2))+
  vol('M-3 -46C-1 -54 5 -59 11 -58C8 -54 7 -49 6 -44ZM5 -43C9 -49 15 -51 20 -48C16 -46 13 -42 11 -38Z',PORTLAND,{luce:[1.400,1.400]})+
  vol('M-11 0C-15 -10 -10 -22 -5 -28C-8 -32 4 -44 12 -34C19 -24 20 -8 16 0Z',PORTLAND,{luce:[4,3]})+fino(tr('M-7 -5C-3 -8 3 -8 7 -5M-8 -12C-4 -15 3 -15 8 -12M-6 -19C-2 -21.500 3 -21.500 7 -19',PORTLAND[1],2))+
  vol('M-9 -28C-16 -26 -25 -27 -29 -31C-31 -36 -27 -40 -21 -40C-18 -46 -8 -50 2 -47C11 -44 13 -34 7 -29C2 -26 -4 -26 -9 -28Z',PORTLAND,{luce:[2.800,3]})+ell([-7,-39,2.400,2.800],'#6A4A3A')+ell([-25,-36,1.500,1.200],'#8A6A3C')+tr('M-26 -31.500C-20 -30 -15 -31 -11 -33','#B08D50',1.800)+
  vol('M12 -3C22 -4 26 -10 24 -14L20 -11L22 -21L32 -16L28 -14C30 -4 22 3 12 3Z',PORTLAND,{luce:[1.600,1.400]})+vol(rr(-14,-5,12,6,3)+rr(0,-5,12,6,3),PORTLAND,{luce:[1.600,1.400]}));
S.monument=()=>{
  const C=150,
    fusto='M129.500 200C130.500 170 131.500 126 132.500 84H167.500C168.500 126 169.500 170 170.500 200Z',
    fiamma=(x,y,w,h,t)=>vol(`M${x} ${y-h}C${x+w*.1} ${y-h*.7} ${x+w*.62} ${y-h*.56} ${x+w*.5} ${y-h*.18}C${x+w*.42} ${y+h*.02} ${x-w*.42} ${y+h*.02} ${x-w*.5} ${y-h*.18}C${x-w*.6} ${y-h*.46} ${x-w*.2} ${y-h*.54} ${x} ${y-h}Z`,t,{luce:[w*.13,h*.05]}),
    punta=a=>{const r=a*Math.PI/180;return tr(`M${f(C+Math.sin(r)*13)} ${f(9-Math.cos(r)*10)}L${f(C+Math.sin(r)*25)} ${f(9-Math.cos(r)*22)}`,T.oro[1],4.4)+tr(`M${f(C+Math.sin(r)*13-.8)} ${f(8.200-Math.cos(r)*10)}L${f(C+Math.sin(r)*24.500-.8)} ${f(8.200-Math.cos(r)*21.500)}`,T.oro[0],2.8)};
  return{box:[14,-28,282,332],terra:[152,300,140,8.5],d:
    // la piazzetta di pietra, a due gradini
    vol(rr(22,286,262,15,7),'pietra',{luce:[6,5]})+vol(rr(62,277,176,13,5),PORTLAND,{luce:[7,4]})+fino(tr('M96 294h18M206 294h22M58 294h14',T.pietra[3],2,.5))+
    // il piedistallo, con il rilievo: a sinistra il fuoco, a destra le case che rinascono
    vol(rr(100,216,100,64,3),PORTLAND,{luce:[10,0]})+vol(rr(92,268,116,12,4),PORTLAND,{luce:[9,4]})+
    p(rr(110,226,72,38,3),'#C9A970')+dentro(rr(110,226,72,38,3),p(rr(112,229,72,38,2),'#8FB4E8')+
      fiamma(121,266,17,26,'corallo')+fiamma(133,267,18,32,'arancio')+fiamma(127,268,12,16,'oro')+
      vol(tondo([[148,268],[148,247],[156,240],[164,247],[164,268]],1.5),'mattone',{luce:[3,0]})+vol(tondo([[165,268],[165,241],[173,233],[181,241],[181,268]],1.5),'crema',{luce:[3,0]})+p(rr(153,251,6,7,1)+rr(170,246,6,7,1)+rr(170,257,6,7,1),'#6A4A3A'))+
    vol(rr(90,206,120,13,4),PORTLAND,{luce:[9,4.500]})+su(rr(90,206,120,13,4),rr(100,216,100,64,3),PORTLAND[3],0,5,.4)+
    drago(203,207,.66,-1)+drago(97,207,.66)+
    // la colonna: la base tonda, il fusto con le scanalature, il capitello
    vol(rr(122,196,56,12,6),PORTLAND,{luce:[9,4]})+
    vol(fusto,PORTLAND,{luce:[11,0]})+dentro(fusto,R(6,i=>{const a=(i-2.500)*27*Math.PI/180,x=C+19*Math.sin(a),w=5.4*Math.cos(a);return p(rr(x-w/2,93,w,96,w/2),i<4?'#EBD6AC':'#CDB07C')}))+
    vol(rr(125,189,50,10,5),PORTLAND,{luce:[8,3.500]})+
    vol(rr(129,82,42,8,4),PORTLAND,{luce:[7,3]})+vol(tondo([[122,68],[178,68],[172,83],[128,83]],3),PORTLAND,{luce:[8,4]})+vol(rr(114,58,72,12,3),PORTLAND,{luce:[9,4.500]})+
    // la balconata con la ringhiera
    p(rr(134,30,32,30,3),PORTLAND[1])+vol(rr(134,30,32,30,3),PORTLAND,{luce:[8,0]})+p(arco(144.500,38,11,21),'#6A4A3A')+
    tr(R(9,i=>`M${118+i*8} 59V43`),'#4C8FDC',2.2)+tr('M116 43H184',T.azzurro[3],4)+tr('M116 42H183',T.azzurro[0],2.2)+
    // la cupoletta e l'urna d'oro in fiamme
    vol('M131 32C131 24 141 20 150 20C159 20 169 24 169 32Z',PORTLAND,{luce:[6,3]})+
    [-78,-52,-26,26,52,78].map(punta).join('')+vol('M137 12H163C163 19 157 24 150 24C143 24 137 19 137 12Z','oro',{luce:[4,3]})+
    vol(el(150,3,13.500,14),'oro',{luce:[4,3.500]})+fiamma(150,12,22,38,['#FFB52E','#E9801C','#FFE58E'])+fiamma(149.500,11,11,20,'luce')+
    // la scala, troppo corta
    tr('M57 296L118 158M75 300L133 168',T.legno[1],6)+tr('M56 295L117 157M74 299L132 167',T.legno[0],3.8)+R(7,i=>tr(`M${f(61.500+i*8.300)} ${f(283-i*18.700)}L${f(80+i*8)} ${f(288-i*18.300)}`,T.legno[1],4.6)+tr(`M${f(61+i*8.300)} ${f(282-i*18.700)}L${f(79.500+i*8)} ${f(287-i*18.300)}`,T.legno[2],2.6))+
    // la papera pompiere: giacca blu, cappello di cuoio, secchio pieno
    g('translate(96 206) scale(1.12)',vol('M-22 -20C-28 -24 -30 -31 -27 -34C-22 -33 -16 -29 -12 -25Z','luce',{luce:[2,1.600]})+
      vol('M-19 -8C-22 -22 -12 -32 2 -32C14 -32 20 -22 17 -10C14 0 -14 2 -19 -8Z','azzurro',{luce:[4,3.600]})+fino(ell([6,-22,1.8],'#FFF0A6')+ell([7.500,-14,1.8],'#FFF0A6'))+
      vol('M-6 -30C-6 -36 12 -36 12 -30C12 -26 -6 -26 -6 -30Z','corallo',{luce:[2,1.600]})+
      vol(el(5,-43,12.500,12),'luce',{luce:[3,2.800]})+vol('M13 -49C20 -55 27 -56 29 -53C28 -48 24 -45 20 -44C24 -43 26 -40 24 -38C19 -37 14 -39 12 -42Z','arancio',{luce:[1.8,1.6]})+
      ell([7,-47,2.6,3],'#40291F')+ell([8,-48.300,.95],'#fff')+
      g('rotate(-14 2 -53)',vol('M-10 -52C-10 -66 14 -66 14 -52Z','corallo',{luce:[3,2.600]})+vol(rr(-17,-55,38,6.500,3.200),'corallo',{luce:[2,1.800]})+vol(rr(-2,-63,8,9,2.500),'oro',{luce:[1.4,1.4]}))+
      tr('M-8 0L-10 6h6M8 0L8 6h6',T.arancio[1],3.4))+
    g('translate(133 176) rotate(-16)',tr('M-10 -9C-10 -22 10 -22 10 -9',T.legno[3],2.4)+vol(tondo([[-12,-10],[12,-10],[9,13],[-9,13]],3),'legno',{luce:[4,1]})+tr('M-10.500 5h21',T.acciaio[1],2.6)+vol(el(0,-10,12,4),'mare',{luce:[2,1.2]})+fino(vol('M15 -16C19 -11 19 -6 15 -6C11 -6 11 -11 15 -16Z','mare',{luce:[1,1]})+vol('M20 -4C23 0 23 4 20 4C17 4 17 0 20 -4Z','mare',{luce:[1,1]})))+
    vol('M98 178C106 186 118 184 126 172C128 178 124 190 112 193C104 194 97 190 94 186Z','azzurro',{luce:[2.6,2.4]})+
    // la pompa rossa su ruote
    vol(rr(212,262,56,26,5),'corallo',{luce:[6,5]})+fino(tr('M220 270h40M220 279h40',T.corallo[3],2,.5))+vol(rr(232,244,16,20,4),'oro',{luce:[3.600,2]})+tr('M206 238L276 226',T.legno[1],6.4)+tr('M205.500 237L275 225',T.legno[0],3.8)+vol(el(240,232,5),'oro',{luce:[1.4,1.4]})+
    tr('M268 272C284 270 288 286 278 292C270 296 262 292 254 297',T.legno[3],6)+tr('M267.500 271C282 269 286 285 277 290.500C269 294.500 261 290.500 253.500 295.500',T.legno[0],3)+
    [226,256].map(x=>vol(el(x,289,11),'legno',{luce:[2.6,2.400]})+tr(`M${x-7} 289h14M${x} 282v14`,T.legno[2],2)+vol(el(x,289,3.6),'oro',{luce:[1,1]})).join('')}};
export default S;
