// Le case sul canale di Amsterdam: tre frontoni diversi (a gradini, a collo, a campana), la trave con il paranco in cima, l'acqua davanti.
// Il dettaglio che fa sorridere: dal paranco pende il baule con tre serrature, dove il primo fondo d'investimento teneva i suoi titoli.
import {T,R,rr,el,arco,tondo,curva,p,tr,ell,g,dentro,vol,su,fino,f,finestra,porta} from '../../../sito/mano.js';
export const S={};
S.canale=()=>{
  const ACQUA=rr(-22,268,344,40,18),
    // la casa a gradini, di mattoni corallo
    GA='M6 274V118H18V100H30V82H42V66H62V82H74V100H86V118H98V274Z',
    // la casa a collo, blu notte, più alta: le volute bianche ai lati e il timpano
    GB='M98 274V104H202V274Z',COLLO='M124 108V44H176V108Z',VS='M98 106C98 92 108 92 112 82C115 74 112 64 124 60V106Z',VD='M202 106C202 92 192 92 188 82C185 74 188 64 176 60V106Z',TIMP='M118 46C118 30 134 32 150 18C166 32 182 30 182 46Z',
    // la casa a campana, color sabbia
    GC='M202 274V124C202 112 216 112 220 96C223 82 222 70 236 66C240 56 260 56 264 66C278 70 277 82 280 96C284 112 298 112 298 124V274Z';
  const mattoni=(k,P)=>fino(P.map(([x,y])=>tr(`M${x} ${y}h9M${x+5} ${y+6}h9`,k,2.4,.75)).join('')),
    fin=(x,y,w,h,chi,o={})=>finestra(x,y,w,h,{chi,telaio:'bianco',...o});
  // la trave, la corda, il baule
  const baule=g('translate(150 128)',tr('M0 -58V-24','#8A6A3C',3.6)+tr('M0 -24L-17 -9M0 -24L17 -9','#8A6A3C',3)+
    vol(rr(-25,-6,50,31,6),'legno',{luce:[4,4]})+vol('M-25 6V-2C-25 -14 -17 -17 0 -17S25 -14 25 -2V6Z','legno',{luce:[4,4],lampo:[-13,-10,6,2.2,-20]})+[-15,12].map(x=>vol(rr(x,-17,5,42,2),'acciaio',{luce:[1.4,1]})).join('')+tr('M-25 6H25',T.legno[3],2.4)+
    [-16.500,0,16.500].map((x,i)=>vol(rr(x-5.500,3,11,12,3.4),'oro',{luce:[1.8,1.8]})+ell([x,8,1.9],T.oro[3])+tr(`M${x} 8.500v3`,T.oro[3],1.8)).join(''));
  return{box:[-26,8,352,300],terra:[150,304,182,8],d:
    vol(ACQUA,'mare',{luce:[4,5]})+dentro(ACQUA,[[-8,294,40],[70,300,54],[170,295,44],[250,301,50]].map(([x,y,w])=>tr(`M${x} ${y}q${w/4} -5 ${w/2} 0t${w/2} 0`,T.mare[2],3.2)).join('')+[[52,T.corallo[0]],[150,T.notte[2]],[250,T.sabbia[0]]].map(([x,k])=>`<path d="M${x-34} 286h68l-8 6h-52z" fill="${k}" opacity=".4"/>`).join(''))+
    // le case di lato, poi quella al centro davanti
    vol(GA,'corallo',{luce:[9,0]})+
      vol(rr(39,60,26,8,3),'bianco',{luce:[2.4,2.4]})+[[27,78],[15,96],[3,114]].map(([x,y])=>vol(rr(x,y,17,7,3),'bianco',{luce:[2.2,2.2]})).join('')+[[60,78],[72,96],[84,114]].map(([x,y])=>vol(rr(x,y,17,7,3),'bianco',{luce:[2.2,2.2]})).join('')+
      mattoni(T.corallo[1],[[14,140],[80,166],[10,206],[78,226]])+
      vol(arco(43,80,18,24),'bianco',{luce:[2,2]})+vol(arco(46,83.500,12,18),'luce',{luce:[2,2.5]})+
      fin(16,128,27,34,[GA,'corallo'],{spenta:1})+fin(58,128,27,34,[GA,'corallo'])+fin(16,178,27,34,[GA,'corallo'],{fiori:1})+fin(58,178,27,34,[GA,'corallo'],{spenta:1,fiori:1})+
      porta(54,230,30,44,'verde',{chi:[GA,'corallo'],arcata:false})+fin(14,232,28,26,[GA,'corallo'])+
    vol(GC,'sabbia',{luce:[9,1]})+tr('M204 124C206 112 218 112 222 96C225 82 224 71 237 68C242 58 258 58 263 68C276 71 275 82 278 96C282 112 294 112 296 124',T.bianco[1],7.500)+tr('M203 123C205 111 217 111 221 95C224 81 223 70 236 67C241 57 257 57 262 67C275 70 274 81 277 95C281 111 293 111 295 123',T.bianco[0],5)+
      mattoni(T.sabbia[1],[[212,150],[280,172],[212,216]])+vol(el(250,88,10),'bianco',{luce:[1.8,1.8]})+vol(el(250,88,6.500),'luce',{luce:[1.6,1.6]})+
      fin(216,128,27,34,[GC,'sabbia'])+fin(257,128,27,34,[GC,'sabbia'],{spenta:1})+fin(216,178,27,34,[GC,'sabbia'],{spenta:1,fiori:1})+fin(257,178,27,34,[GC,'sabbia'],{fiori:1})+
      porta(216,230,30,44,'corallo',{chi:[GC,'sabbia'],arcata:false})+fin(258,232,28,26,[GC,'sabbia'],{spenta:1})+
    su(GB+COLLO,GA,'corallo',-6,2,.45)+su(GB+COLLO,GC,'sabbia',7,2,.45)+
    vol(VS,'bianco',{luce:[3,3]})+vol(VD,'bianco',{luce:[3,3]})+vol(GB,'notte',{luce:[10,0]})+vol(COLLO,'notte',{luce:[7,0]})+vol(rr(94,102,112,9,4),'bianco',{luce:[3,3]})+
      fino([[112,90],[188,90]].map(([x,y])=>vol(el(x,y,5),'oro',{luce:[1.4,1.4]})).join(''))+
      vol(TIMP,'bianco',{luce:[3.6,3.6]})+vol(el(150,35,5),'oro',{luce:[1.4,1.4]})+
      vol(arco(139,56,22,30),'bianco',{luce:[2.4,2.4]})+vol(arco(143,60,14,24),'luce',{luce:[2.4,3]})+
      mattoni(T.notte[2],[[106,124],[186,150],[104,196]])+
      fin(108,176,26,36,[GB,'notte'])+fin(166,176,26,36,[GB,'notte'])+fin(137,176,26,36,[GB,'notte'],{spenta:1})+fin(106,122,22,34,[GB,'notte'],{spenta:1})+fin(172,122,22,34,[GB,'notte'])+
      porta(133,226,34,48,'corallo',{chi:[GB,'notte'],arcata:true})+fin(104,230,22,28,[GB,'notte'])+fin(174,230,22,28,[GB,'notte'],{spenta:1})+
      vol(rr(146,46,8,8,2),'legno',{luce:[2,2]})+vol(rr(140,64,20,7,3),'legno',{luce:[2,2]})+vol(el(150,72,5),'acciaio',{luce:[1.4,1.4]})+
      `<path d="${rr(127,112,50,44,6)}" fill="#171A3A" opacity=".4"/>`+baule+
    // la banchina, i gradini davanti alle porte
    vol(rr(-14,272,328,13,5),'pietra',{luce:[3,4]})+fino(R(12,i=>tr(`M${4+i*27} 277v5`,T.pietra[1],2.4)))+[[69,38],[150,46],[231,38]].map(([x,w])=>vol(rr(x-w/2,267,w,8,3),'avorio',{luce:[3,3]})).join('')+
    [[-4],[304]].map(([x])=>vol(rr(x-4,256,8,20,3.500),'notte',{luce:[2,1]})+vol(el(x,255,5),'oro',{luce:[1.6,1.6]})).join('')}};
export default S;
