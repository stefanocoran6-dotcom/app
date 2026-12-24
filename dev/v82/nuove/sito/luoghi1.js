// Gli sfondi, prima parte: la natura. Quadro 1200x1200, appoggiato in basso. a = i colori del posto (vedi aria() in mano.js).
// Uno sfondo è un elenco di strati, dal più lontano al più vicino: un pezzo di SVG sta fermo, {d,box,moto,…} si muove.
import {T,R,rr,el,arco,tondo,curva,onde,nube,p,tr,ell,g,dentro,vol,su,fino,tinta,cespuglio,albero,cipresso,ciuffo,colle,fiore,foglia,vaso,fumo,comignolo,finestra,porta,mesci} from './mano.js';
export const L={};
const cielo=a=>`<rect width="1200" height="1200" fill="${a.muro}"/>`;
const sole=(a,x,y,r)=>ell([x,y,r*1.8],a.lume,.4)+vol(el(x,y,r),['#FFEDB0','#F7D489','#FFF8DC'],{luce:[r*.12,r*.12]});
// una nuvola che scorre piano. s = quanto è grande, corsa = di quanto si sposta (in centesimi della sua larghezza)
const nuvola=(a,x,y,s,dura,corsa)=>{const N=a.tre(a.notte?a.vicino:mesci(a.lume,'#ffffff',.55));return{d:vol(nube(4,112,1),[N[0],mesci(N[0],a.tinta,.55),N[2]],{luce:[4,13]}),box:[-6,6,220,112],x,y,k:s,moto:'scorre',dura,quanto:corsa}};

L.colline=a=>{const V=q=>a.v('verde',q);
  const mulino=g('translate(936 712) scale(.78)',vol(tondo([[-34,-120],[34,-120],[52,44],[-52,44]],[10,10,8,8]),a.v('avorio',.34),{luce:[16,0]}),vol('M-42 -112Q0 -188 42 -112Z',a.v('corallo',.42),{luce:[9,6]}),vol(arco(-15,-10,30,54),a.v('viola',.42),{luce:[5,4]}));
  const pale=R(4,i=>g(`rotate(${i*90+22} 120 120)`,tr('M120 120V14',a.m('legno',.42),7)+vol(rr(124,18,30,70,5),a.v('avorio',.24),{luce:[6,4]})+tr('M127 41H151M127 64H151',a.m('legno',.62),3)))+vol(el(120,120,13),a.v('oro',.34),{luce:[4,4]});
  const pecora=(x,y,s,v=1)=>g(`translate(${x} ${y}) scale(${s*v} ${s})`,ell([4,2,44,6],'#000',.1),R(2,i=>vol(rr(-22+i*32,-22,9,24,4),a.v('bruno',.2),{luce:[3,0]})),vol(el(0,-40,34,25)+el(-22,-52,16)+el(2,-60,18)+el(24,-50,16),a.v('bianco',.1),{luce:[8*v,8]}),vol(el(38,-48,14,16),a.v('bruno',.2),{luce:[4*v,4]}),vol(el(36,-64,13,8),a.v('bianco',.1),{luce:[3*v,3]}),ell([43,-50,2.6],'#fff'));
  return[cielo(a)+sole(a,1068,470,66),nuvola(a,700,398,.8,46,14),nuvola(a,250,356,.58,60,-18),
    // le colline lontane, poi quelle di mezzo con il mulino e la strada
    colle([[-40,744],[120,694],[330,716],[560,668],[800,706],[1010,654],[1240,700]],V(.62),1240,16)+R(6,i=>cipresso(600+i*32,[700,695,692,692,696,703][i],44+(i%3)*8,V(.5)))+
    colle([[-40,826],[180,768],[420,790],[700,744],[960,738],[1240,786]],V(.42),1240,20)+mulino,
    {d:pale,box:[0,0,240,240],x:842,y:567,k:.78,moto:'gira',dura:34},
    p('M610 1240C690 1040 806 958 748 884C708 834 806 796 880 752L892 754C846 798 768 834 812 886C880 966 944 1066 1000 1240Z',a.v('crema',.3)[0])+tr('M808 884C876 968 938 1066 992 1240',a.v('crema',.4)[1],8,.7)+
    albero(1098,806,148,V(.34))+albero(1172,836,122,V(.38))+cespuglio(1016,812,22,V(.36))+pecora(452,846,.8)+pecora(350,824,.58,-1)+
    colle([[-40,936],[200,884],[470,910],[626,966],[700,1240]],V(.24),1240,22)+colle([[940,1240],[966,1024],[1084,940],[1240,908]],V(.24),1240,22)+
    // davanti, solo ai bordi: foglie grandi, fiori, ciuffi
    [[236,960],[520,1010],[90,1000],[1120,1010]].map(([x,y])=>ciuffo(x,y,1.5,V(.14))).join('')+
    [[150,1024,'#FF7F68'],[204,1062,'#FFCF3F'],[104,1078,'#FF9DC0'],[1062,1070,'#FFCF3F'],[1126,1036,'#FF9DC0']].map(([x,y,k])=>tr(`M${x} ${y}v30`,V(.1)[1],5)+fiore(x,y,a.m(k,.12),14)).join('')+
    R(3,i=>foglia(14+i*24,1196,128-i*20,-26+i*26,V(.12)))+R(3,i=>foglia(1140+i*26,1204,100+i*14,-24+i*24,V(.12)))]};
