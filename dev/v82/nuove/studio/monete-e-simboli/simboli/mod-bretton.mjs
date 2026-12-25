// L'albergo di Bretton Woods, New Hampshire (1902; la conferenza è del luglio 1944): enorme, bianco, tetto rosso, due torri a otto lati, la veranda bassa e lunghissima su una base di granito, le montagne dietro. Era luglio: niente neve.
// Il dettaglio che fa sorridere: una marmotta facchino spinge il carrello con le valigie dei delegati di 44 Paesi.
import {T,R,rr,el,arco,tondo,curva,p,tr,ell,g,dentro,vol,su,fino,f,ciuffo,cipresso} from '../../../sito/mano.js';
export const S={};
const ROSSO=['#EE6A54','#BE4335','#FF9E8B','#8E2D22'],GRANITO=['#D3CDDD','#A69DBE','#EFEBF6','#7D7399'],PINO=['#4FAE74','#2F8159','#83D09B','#1F5F41'];
// tante finestre in quattro tracciati soli: telaio, vetro in alto, vetro in basso, davanzale
const fins=L=>{const u=fn=>L.map(([x,y,w=11,h=15])=>fn(x,y,w,h)).join('');return p(u((x,y,w,h)=>rr(x,y,w,h,2)),'#4F86C6')+p(u((x,y,w,h)=>rr(x+1.300,y+1.300,w-2.600,h*.5-1.300,1.200)),'#D6F0FF')+p(u((x,y,w,h)=>rr(x+1.300,y+h*.5+.6,w-2.600,h*.5-1.900,1.200)),'#A8D6F8')+fino(p(u((x,y,w,h)=>rr(x-1.500,y+h-.6,w+3,2.600,1.200)),'#DCD5F1'))};
const abete=(x,y,h,t=PINO)=>vol(rr(x-h*.05,y-h*.2,h*.1,h*.2,2),'legno',{luce:[h*.03,0]})+[0,1,2].map(i=>vol(tondo([[x-h*(.27-i*.055),y-h*(.12+i*.24)],[x,y-h*(.54+i*.23)],[x+h*(.27-i*.055),y-h*(.12+i*.24)]],[h*.05,h*.03,h*.05]),t,{luce:[h*.05,h*.04]})).join('');
S.bretton=()=>{
  const torre=(cx,k)=>{const a=cx-28,b=cx+28,C=rr(a,92,56,178,2),TET=tondo([[a-6,96],[cx,38],[b+6,96]],[5,3,5]);
    return vol(C,'bianco',{luce:[13,0]})+fino(tr(`M${cx-14} 98V268M${cx+15} 98V268`,'#E4DDF5',2.400))+fins([0,1,2,3,4].flatMap(r=>[[cx-5.500,104+r*27],[cx-24,104+r*27,7,15],[cx+18.500,104+r*27,7,15]]))+
      vol(rr(a-5,90,66,8,4),'bianco',{luce:[6,3]})+vol(TET,ROSSO,{luce:[0,0]})+dentro(TET,p(`M${cx} 30L${cx+15} 100H${b+20}V30Z`,ROSSO[1])+p(`M${cx} 30L${cx-14} 100H${a-20}V30Z`,ROSSO[2],.55))+
      tr(`M${cx} 40V14`,T.legno[1],3)+vol(k>0?`M${cx+1.500} 14C${cx+10} 10 ${cx+16} 18 ${cx+28} 14V29C${cx+16} 33 ${cx+10} 25 ${cx+1.500} 29Z`:`M${cx+1.500} 14C${cx+10} 10 ${cx+16} 18 ${cx+28} 14V29C${cx+16} 33 ${cx+10} 25 ${cx+1.500} 29Z`,k>0?'oro':'azzurro',{luce:[2.400,2.400]})+vol(el(cx,12,3.400),'oro',{luce:[1,1]})},
    TETTO=tondo([[62,140],[78,94],[222,94],[238,140]],[4,8,8,4]),CORPO=rr(66,134,168,136,2),
    POSTI=['corallo','oro','menta','azzurro','viola','arancio','rosa','verde','mare','corallo','oro','viola'];
  return{box:[-46,2,394,302],terra:[150,300,188,8],d:
    // le montagne di luglio: boschi, niente neve
    vol(`M-44 252C-20 214 -8 168 22 142C36 130 48 128 58 140C74 104 96 62 126 50C150 40 170 62 190 92C204 82 222 84 238 104C268 134 300 196 340 252Z`,['#8FA6E3','#6C83C6','#B7C7F4','#4D63A3'],{luce:[10,7]})+fino(tr('M126 62C122 80 112 92 104 110M136 64C140 84 154 94 160 112M232 112C236 128 248 138 254 154M30 152C24 166 14 176 8 192','#7389CF',5,.8))+
    vol('M-44 270C-40 238 -14 214 14 214C40 214 60 236 76 252H232C246 232 268 210 296 214C324 218 342 246 344 270Z',PINO,{luce:[6,7]})+
    abete(-24,284,74)+abete(4,284,56)+abete(300,284,58)+abete(328,284,78)+
    // il corpo bianco, il tetto rosso con gli abbaini
    vol(CORPO,'bianco',{luce:[8,0]})+vol(TETTO,ROSSO,{luce:[8,7]})+fino(tr('M82 104H216M76 118H224M70 131H230',ROSSO[1],2,.55))+
    [94,206].map(x=>vol(rr(x-9,106,18,22,2),'bianco',{luce:[4,0]})+fins([[x-5,111,10,13]])+vol(tondo([[x-13,108],[x,95],[x+13,108]],3),ROSSO,{luce:[2.400,2.400]})).join('')+
    fins([0,1,2].flatMap(r=>[0,1,4,5].map(i=>[78+i*26.600,150+r*27,11,16])))+
    // l'avancorpo al centro con il frontone
    vol(rr(124,112,52,158,2),'bianco',{luce:[9,0]})+vol(tondo([[114,114],[150,82],[186,114]],[4,4,4]),ROSSO,{luce:[5,5]})+p(tondo([[128,112],[150,93],[172,112]],3),'#FFF')+p(el(150,105,4.600),'#4F86C6')+fins([0,1,2].flatMap(r=>[[131,122+r*33,13,20],[156,122+r*33,13,20]]))+
    torre(48,-1)+torre(252,1)+
    // la base di granito e la veranda lunghissima
    vol(rr(-30,270,360,22,4),GRANITO,{luce:[7,5]})+fino(tr(R(2,r=>R(18,i=>`M${-22+i*20+r*10} ${276+r*9}h9`)),GRANITO[1],2.200,.8))+
    p(rr(-22,240,344,32,2),'#8F7BB4')+fino(p(R(15,i=>i===7?'':arco(-13+i*22.600,247,11,24)),'#6A588E'))+
    p(arco(139,242,22,30),T.legno[1])+p(arco(142,245,16,27),'#FFE27A')+
    tr('M-22 262H132M168 262H322','#FFFFFF',3)+tr('M-22 263.500H132M168 263.500H322','#DCD5F1',1.200)+p(R(16,i=>rr(-25+i*22.900,238,6,34,2)),'#DCD5F1')+p(R(16,i=>rr(-25+i*22.900,238,4,34,2)),'#fff')+
    vol(rr(-30,227,360,13,5),ROSSO,{luce:[7,5]})+vol(rr(-28,238,356,5,2.500),'bianco',{luce:[4,1.800]})+
    // una bandierina a tinta unita per ogni delegazione (dodici per dirne quarantaquattro)
    fino(R(12,i=>{const x=-18+i*30.400+(i>5?1:0);return tr(`M${f(x)} 228V205`,T.legno[1],2.200)+vol(`M${f(x+1)} 205C${f(x+6)} 202 ${f(x+10)} 208 ${f(x+17)} 205V216C${f(x+10)} 219 ${f(x+6)} 213 ${f(x+1)} 216Z`,POSTI[i],{luce:[1.600,1.600]})}))+
    // la scalinata, il prato, le aiuole
    vol(rr(128,268,44,9,3),'bianco',{luce:[4,2.600]})+vol(rr(122,276,56,9,3),'bianco',{luce:[4,2.600]})+vol(rr(116,284,68,9,3),'bianco',{luce:[4,2.600]})+
    vol('M-40 302C-38 292 -10 288 30 291H270C312 288 340 292 342 302Z','verde',{luce:[2,3.500]})+vol('M122 292H178L194 303H106Z','sabbia',{luce:[4,2]})+fino([[-10,'rosa'],[6,'oro'],[22,'rosa'],[38,'corallo'],[54,'rosa'],[70,'oro'],[86,'rosa']].map(([x,t],i)=>vol(el(x,291-(i%2)*2,5.400),t,{luce:[1.400,1.400]})).join('')+ciuffo(-26,297,.5)+ciuffo(330,297,.5))+
    // la marmotta facchino con il carrello
    g('translate(268 300)',tr('M-44 -4H22','#A86E0E',5)+tr('M-44 -5H22',T.oro[0],3)+tr('M-42 -6V-52C-42 -66 20 -66 20 -52V-6','#A86E0E',4.600)+tr('M-42.600 -6V-52C-42.600 -65 19.400 -65 19.400 -52V-6',T.oro[0],2.800)+
      vol(rr(-37,-22,50,16,4),'azzurro',{luce:[4,3.500]})+tr('M-27 -21V-7M3 -21V-7',T.azzurro[3],2.200)+vol(rr(-33,-37,40,15,4),'corallo',{luce:[4,3]})+vol(rr(-16,-33,7,6,1.500),'oro',{luce:[1,1]})+vol(rr(-30,-50,32,13,4),'menta',{luce:[3,2.600]})+tr('M-14 -50C-14 -56 -4 -56 -4 -50',T.menta[3],2.400)+vol(el(-22,-43.500,3.600),'luce',{luce:[.8,.8]})+
      [-34,12].map(x=>vol(el(x,-1,5),'notte',{luce:[1.400,1.400]})).join('')+
      // il corpo tondo in giacca rossa, la testa, il cappellino
      vol('M28 -4C22 -30 34 -46 48 -46C64 -46 72 -26 66 -4Z',ROSSO,{luce:[5,4]})+vol(el(38,-3,9,4.500)+el(57,-3,9,4.500),'legno',{luce:[2,1.600]})+[-34,-25,-16].map(y=>ell([42,y,2],'#FFE27A')).join('')+
      vol('M30 -34C22 -32 14 -30 8 -33C4 -31 4 -25 9 -23C18 -20 28 -22 34 -24Z',ROSSO,{luce:[2,2.400]})+vol(el(7,-28,5),'legno',{luce:[1.400,1.400]})+
      vol(el(38,-76,5.500)+el(62,-76,5.500),'legno',{luce:[1.400,1.400]})+vol('M29 -60C27 -74 38 -82 50 -82C64 -82 72 -72 70 -60C69 -48 60 -43 49 -43C38 -43 30 -49 29 -60Z','legno',{luce:[4,4]})+
      vol('M26 -58C26 -66 36 -67 42 -62C46 -57 43 -49 36 -48C30 -48 26 -52 26 -58Z','pelle',{luce:[1.800,1.800]})+vol(el(28.500,-61,3.400,2.800),'bruno',{luce:[.9,.9]})+p(rr(31,-51,6.500,6.500,1.500),'#fff')+tr('M34.200 -50.500V-45.500','#C9BDE4',1)+
      ell([45,-67,2.700,3.200],'#2A1812')+ell([44.200,-68.200,1],'#fff')+
      g('rotate(8 52 -82)',vol(rr(38,-93,27,13,4),ROSSO,{luce:[3,2.400]})+tr('M39 -82.500H64',T.oro[0],2.600)+ell([51.500,-94,2.400],T.oro[0])))}};
export default S;
