// Gli sfondi, prima parte: la natura. Quadro 1200x1200, appoggiato in basso. a = i colori del posto (vedi aria() in mano.js).
// Uno sfondo è un elenco di strati, dal più lontano al più vicino: un pezzo di SVG sta fermo, {d,box,moto,…} si muove.
import {T,R,rr,el,arco,tondo,curva,onde,nube,p,tr,ell,g,dentro,vol,su,fino,tinta,cespuglio,albero,cipresso,ciuffo,colle,fiore,foglia,vaso,fumo,comignolo,finestra,porta,mesci,lch,daLch,uno} from './mano.js';
export const L={};
const cielo=a=>`<rect width="1200" height="1200" fill="${a.muro}"/>`;
const sole=(a,x,y,r)=>uno(ell([x,y,r*1.8],a.lume,.4)+vol(el(x,y,r),['#FFEDB0','#F7D489','#FFF8DC'],{luce:[r*.12,r*.12]}));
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


/* ---- pezzi piccoli e lontani: costano poco (due tracciati) e restano semplici ---- */
// come a.v, ma la mescola gira sul cerchio dei colori invece di passare dal grigio: prati e acqua restano puliti anche su rosa e pesca
const puro=(a,k,q)=>{const[l,c,h]=lch(T[k]?.[0]??k),[L,C,H]=lch(a.tinta),giro=((H-h+540)%360-180)*q*.42;return a.tre(daLch(l+(L-l)*q*.8,(c+(C-c)*q)*(.9-q*.08),h+Math.max(-26,Math.min(26,giro))))};
// un volume da lontano: ombra e luce, senza ritaglio
const due=(d,t,dx=4,dy=3)=>p(d,t[1])+`<path d="${d}" transform="translate(${-dx} ${-dy})" fill="${t[0]}"/>`;
// una casetta: x = angolo sinistro, y = dove tocca terra, luci = il colore delle finestre
const casina=(x,y,w,h,muro,tetto,luci,n=1)=>due(rr(x+3,y-h,w-6,h+4,4),muro,4,0)+due(tondo([[x-w*.12,y-h+7],[x+w/2,y-h-w*.46],[x+w*1.12,y-h+7]],[7,12,7]),tetto,4,3)+R(n,i=>p(arco(x+w*(n>1?.2+i*.36:.36),y-h+w*.24,w*.25,w*.34),luci));
// un abete cicciotto a tre piani; con «neve» ogni piano ha la sua coperta bianca
const abete=(x,y,h,t,tronco,neve)=>due(rr(x-h*.05,y-h*.16,h*.1,h*.17,h*.03),tronco,2,0)+R(3,i=>{const b=y-h*(.12+i*.25),w=h*(.35-i*.075),q=h*(.42-i*.02),d=tondo([[x-w,b],[x,b-q],[x+w,b]],[h*.07,h*.07,h*.07]);
  return vol(d,t,{luce:[h*.07,h*.03],poi:neve?p(`M${f1(x-w)} ${f1(b-q)}H${f1(x+w)}V${f1(b-q*.42)}q${f1(-w*.24)} ${f1(q*.26)} ${f1(-w*.48)} ${f1(q*.02)}q${f1(-w*.26)} ${f1(q*.3)} ${f1(-w*.52)} 0q${f1(-w*.24)} ${f1(q*.26)} ${f1(-w*.5)} 0q${f1(-w*.2)} ${f1(q*.2)} ${f1(-w*.5)} 0Z`,neve[1])+p(`M${f1(x-w)} ${f1(b-q)}H${f1(x+w*.12)}V${f1(b-q*.42)}q${f1(-w*.16)} ${f1(q*.24)} ${f1(-w*.32)} 0q${f1(-w*.2)} ${f1(q*.24)} ${f1(-w*.4)} 0q${f1(-w*.2)} ${f1(q*.2)} ${f1(-w*.4)} 0Z`,neve[0]):''})});
const f1=x=>+(+x).toFixed(1);
// il fumo del camino, che sale e scende piano
const sbuffo=(a,x,y,k)=>({d:fumo(24,72,1),box:[0,0,80,90],x,y,k,moto:'galleggia',dura:7,quanto:7});

L.mare=a=>{const M=q=>puro(a,'#5DBEDF',q),S=a.v('crema',.24),W=a.v('bianco',.2),luci=a.m('luce',.3);
  const onda=(y,q,passo,alta,x=-40)=>{const d=onde(x,1240,y,passo,alta,1240);return p(d,mesci(M(q)[0],W[0],.55))+`<path d="${d}" transform="translate(${passo*.06} ${alta*.9})" fill="${M(q)[0]}"/>`};
  const riva=[[-40,972],[180,954],[430,976],[700,1010],[960,990],[1240,934]],giu=k=>curva(riva.map(([x,y])=>[x,y+k]),1240);
  const case1=[[1112,662,66,104,'rosa'],[1036,676,64,82,'crema'],[1178,664,60,84,'sabbia']],case2=[[930,752,62,58,'crema'],[996,756,68,84,'corallo'],[1070,758,74,70,'sabbia'],[1150,754,68,92,'rosino']];
  const vela=vol('M66 12C104 44 128 92 130 134C108 142 86 142 66 136Z',a.v('bianco',.1),{luce:[9,4]})+vol('M54 34C36 66 22 98 18 130C32 138 44 138 54 134Z',a.v('corallo',.3),{luce:[6,4]})+tr('M60 8V150',a.m('legno',.3),6)+vol('M8 146H142C138 176 122 188 100 188H48C26 188 12 174 8 146Z',a.v('corallo',.3),{luce:[0,14]})+p(rr(4,140,142,14,7),a.m('bianco',.1));
  return[cielo(a)+uno(ell([470,640,150],a.lume,.5)+ell([470,640,86],'#FFF3C9'))+
    p('M-40 690H1240V1240H-40Z',M(.62)[0]),
    // i luccichii del sole sull'acqua
    {d:[[0,150],[22,104],[46,170],[72,84],[96,128]].map(([y,w],i)=>p(rr(100-w/2+(i%2)*14,y,w,11,5.5),mesci(M(.6)[0],'#FFF3C9',.75))).join(''),box:[0,0,200,110],x:370,y:704,k:1,moto:'scorre',dura:9,quanto:4,uno:1},
    nuvola(a,730,430,.7,50,14),
    // il promontorio con le case
    colle([[742,812],[778,762],[850,716],[950,690],[1060,652],[1240,636]],puro(a,'verde',.46),830,14)+cipresso(966,690,64,puro(a,'verde',.4))+cipresso(994,686,82,puro(a,'verde',.4))+
    case1.map(([x,y,w,h,k])=>casina(x,y,w,h,a.v(k,.38),a.v('mattone',.36),luci,2)).join('')+cespuglio(1050,764,20,puro(a,'verde',.4))+
    case2.map(([x,y,w,h,k])=>casina(x,y,w,h,a.v(k,.32),a.v('mattone',.3),luci,2)).join('')+
    // gli scogli
    vol([[752,812,34,26],[806,806,40,34],[868,812,36,26],[926,804,42,34],[996,812,44,28],[1066,804,42,34],[1136,812,44,28],[1200,804,44,34]].map(([x,y,r,h])=>el(x,y,r,h)).join(''),a.v('pietra',.42),{luce:[7,8]}),
    onda(812,.5,110,11),
    {d:vela,box:[0,0,150,192],x:664,y:648,k:.98,moto:'galleggia',dura:6,quanto:2.4},
    onda(842,.48,140,13,-90)+onda(904,.4,180,15)+
    // la riva: schiuma, sabbia bagnata, sabbia
    p(giu(-34),M(.32)[0])+p(giu(-14),W[0])+p(giu(6),S[1])+p(giu(22),S[0])+
    [[96,1096],[300,1140],[620,1120],[820,1150],[1090,1130]].map(([x,y])=>tr(`M${x} ${y}q22 -12 44 0`,S[1],6)).join('')+
    // la stella marina
    g('translate(800 1056) rotate(14)',vol(tondo(Array.from({length:10},(_,i)=>{const r=i%2?17:38,q=(i*36-90)*Math.PI/180;return[r*Math.cos(q),r*Math.sin(q)]}),Array.from({length:10},(_,i)=>i%2?3:16)),a.v('corallo',.3),{luce:[4,4]}))]};

// una montagna tonda: la faccia al sole, quella in ombra, il cappuccio di neve. x,y = la punta, w = metà della base, h = quanto scende
const cima=(x,y,w,h,t,neve,n=.3)=>{const b=y+h,s=h*n,d=`M${x-w} ${b}C${f1(x-w*.58)} ${f1(b-h*.3)} ${f1(x-w*.3)} ${y} ${x} ${y}C${f1(x+w*.3)} ${y} ${f1(x+w*.58)} ${f1(b-h*.3)} ${x+w} ${b}Z`,o=w*.17;
  const cappa=`M${x-w} ${y-9}H${x+w}V${f1(y+s)}H${f1(x+o*3)}q${f1(-o*.5)} ${f1(s*.3)} ${f1(-o)} 0t${f1(-o)} 0q${f1(-o*.5)} ${f1(s*.62)} ${f1(-o)} 0t${f1(-o)} 0q${f1(-o*.5)} ${f1(s*.5)} ${f1(-o)} 0t${f1(-o)} 0H${x-w}Z`;
  const lato=`M${f1(x+w*.05)} ${y-9}C${f1(x+w*.2)} ${f1(y+h*.22)} ${f1(x-w*.03)} ${f1(y+h*.42)} ${f1(x+w*.14)} ${f1(y+h*.62)}C${f1(x+w*.24)} ${f1(y+h*.78)} ${f1(x+w*.14)} ${f1(b)} ${f1(x+w*.2)} ${b}H${x+w}V${y-9}Z`;
  return dentro(d,p(d,t[0]),p(lato,t[1]),p(cappa,neve[0]),dentro(cappa,p(lato,neve[1])))};

L.monti=a=>{const V=q=>puro(a,'verde',q),B=q=>a.v('#6FA6D8',q),W=q=>a.v('bianco',q),A=puro(a,'#6CC3E8',.35),abeti=(l,q)=>l.map(([x,y,h])=>abete(x,y,h,V(q),a.v('legno',.4))).join('');
  // la papera del laghetto
  const papera=vol('M6 34C10 60 28 68 50 68C74 68 86 54 84 38C74 44 66 44 58 42C40 38 22 44 6 34Z'+el(68,24,18),a.v('oro',.24),{luce:[5,5]})+vol(el(88,28,8,5),a.v('arancio',.2),{luce:[1,2]})+ell([72,20,3.4],a.m('bruno',.1));
  const baita=vol(rr(934,704,150,104,8),a.v('legno',.36),{luce:[14,0],poi:R(4,i=>p(`M930 ${726+i*22}H1090v4H930Z`,a.m('legno',.2)))})+su(tondo([[906,722],[1009,622],[1112,722]],8),rr(934,704,150,104,8),a.m('bruno',.3),0,12,.4)+
    comignolo(1050,628,24,54,a.v('pietra',.3))+vol(tondo([[904,722],[1009,618],[1114,722]],[14,20,14]),a.v('corallo',.38),{luce:[8,13]})+
    vol(rr(952,744,40,36,7),a.v('bianco',.2),{luce:[4,4]})+p(rr(958,750,28,24,4),a.m('luce',.2))+vol(arco(1022,740,40,70),a.v('viola',.4),{luce:[6,5]});
  return[cielo(a)+sole(a,190,398,54),nuvola(a,640,420,.72,54,14),
    // tre catene, sempre più vicine
    cima(430,618,420,330,B(.84),W(.6),.2)+cima(1130,590,340,330,B(.8),W(.5),.24)+
    cima(110,650,340,300,B(.72),W(.36),.26)+cima(770,576,370,330,B(.62),W(.24),.26)+
    colle([[-40,800],[120,758],[330,770],[560,800],[800,790],[1010,756],[1240,770]],V(.56),1240,16)+abeti([[60,790,96],[118,800,120],[182,794,86],[676,812,78],[724,816,100]],.5)+
    // il laghetto, con il riflesso del cielo
    colle([[-40,842],[200,824],[520,836],[860,800],[1240,798]],V(.42),1240,16)+
    ell([560,892,310,38],V(.42)[1])+ell([560,897,304,34],A[0])+dentro(el(560,897,304,34),ell([470,882,230,20],mesci(A[0],a.lume,.6)))+tr('M640 906h120M700 918h54',mesci(A[0],'#ffffff',.6),6)+
    abeti([[1164,812,150],[1108,820,108]],.36)+baita,
    {d:papera,box:[0,0,96,72],x:560,y:856,k:.7,moto:'scorre',dura:22,quanto:90},
    sbuffo(a,1032,534,1),
    colle([[-40,936],[180,916],[420,950],[700,968],[960,944],[1240,900]],V(.27),1240,22)+
    // la staccionata, ai bordi
    [[-20,928],[1120,926]].map(([x,y])=>R(2,i=>due(rr(x-10,y+4+i*28,130,13,6),a.v('avorio',.3),0,3))+R(3,i=>due(rr(x+6+i*40,y-14,17,72,8),a.v('avorio',.24),4,0))).join('')+
    [[236,1000],[520,1030],[830,1012]].map(([x,y])=>ciuffo(x,y,1.5,V(.14))).join('')+
    [[60,1052,'#FF9DC0'],[114,1086,'#FFCF3F'],[1150,1066,'#FF7F68'],[1098,1096,'#FFCF3F'],[780,1090,'#FF9DC0']].map(([x,y,k])=>tr(`M${x} ${y}v30`,V(.1)[1],5)+fiore(x,y,a.m(k,.12),14)).join('')]};

L.campi=a=>{const V=q=>puro(a,'verde',q),G=q=>a.v('oro',q),X=640,Y=664;
  // i filari partono tutti dallo stesso punto lontano
  const spicchio=(u,v,k)=>p(`M${X} ${Y}L${u} 1240H${v}Z`,k),filari=(da,n,l,c1,c2)=>R(n,i=>spicchio(da+i*l,da+i*l+l*.56,c1)+spicchio(da+i*l+l*.56,da+i*l+l*.74,c2));
  const campo=curva([[-40,772],[240,742],[640,730],[960,744],[1240,768]],1240);
  const balla=(x,y,r)=>ell([x+4,y+2,r*1.25,r*.2],V(.3)[1],.7)+vol(rr(x-r*1.15,y-r*2,r*2.2,r*2,r),G(.3),{luce:[r*.1,r*.22]})+vol(el(x+r*.12,y-r,r*.93,r),G(.24),{luce:[r*.12,r*.12]})+tr(`M${f1(x+r*.12)} ${f1(y-r)}m${f1(-r*.1)} ${f1(r*.1)}a${f1(r*.25)} ${f1(r*.25)} 0 1 1 ${f1(r*.4)} ${f1(-r*.1)}a${f1(r*.5)} ${f1(r*.5)} 0 1 1 ${f1(-r*.9)} ${f1(-r*.1)}`,G(.24)[1],r*.12);
  const trattore=vol(rr(8,14,46,50,9),a.v('corallo',.24),{luce:[6,0]})+p(rr(17,23,26,24,5),a.m('vetro',.2))+vol(rr(38,42,66,34,10),a.v('corallo',.24),{luce:[4,5]})+tr('M88 42V22',a.m('bruno',.3),7)+vol(el(30,76,25),a.v('bruno',.3),{luce:[4,4]})+ell([29,75,10],a.m('oro',.2))+vol(el(92,84,16),a.v('bruno',.3),{luce:[3,3]})+ell([91,83,6],a.m('oro',.2));
  const fienile=g('translate(150 116) scale(.86)',vol(rr(1084,604,72,170,12),a.v('acciaio',.42),{luce:[24,0],poi:R(3,i=>p(rr(1070,650+i*40,90,6,3),a.m('acciaio',.2),.6))})+vol('M1076 614Q1076 558 1120 558Q1164 558 1164 614Z',a.v('corallo',.4),{luce:[10,6]})+
    vol(tondo([[876,776],[876,664],[904,614],[966,580],[1028,614],[1056,664],[1056,776]],[4,14,10,16,10,14,4]),a.v('corallo',.38),{luce:[13,0]})+tr('M864 672L898 606L966 570L1034 606L1068 672',a.m('avorio',.2),17)+
    vol(rr(924,694,84,86,6),a.v('avorio',.24),{luce:[5,5]})+p(rr(934,704,64,76,3),a.m('mattone',.2))+tr('M936 706L996 778M996 706L936 778',a.m('avorio',.24),9)+vol(rr(944,622,44,38,9),a.v('avorio',.24),{luce:[5,5]})+p(rr(951,629,30,24,5),a.m('bruno',.35)));
  return[cielo(a)+sole(a,1090,410,62),nuvola(a,690,410,.74,52,14),nuvola(a,210,372,.56,64,-18),
    colle([[-40,722],[160,676],[400,702],[640,668],[860,690],[1240,650]],V(.62),1240,14)+R(4,i=>cipresso(352+i*32,704,[46,58,52,42][i],V(.52)))+albero(748,694,70,V(.52))+
    p(campo,V(.44)[0])+dentro(campo,filari(-2600,9,210,G(.46)[0],mesci(G(.42)[1],G(.46)[0],.35))+filari(-700,8,210,V(.34)[0],mesci(V(.42)[1],V(.4)[0],.35))+filari(990,6,210,G(.42)[0],mesci(G(.4)[1],G(.42)[0],.35)))+tr(curva([[-40,772],[240,742],[640,730],[960,744],[1240,768]]),V(.44)[2],10),
    {d:trattore,box:[0,0,112,102],x:540,y:668,k:.78,moto:'scorre',dura:26,quanto:42},
    fienile+cespuglio(868,784,20,V(.36))+cespuglio(1168,786,26,V(.36))+
    balla(790,842,30)+
    // il sentiero davanti, dove poggiano gli oggetti
    colle([[-40,952],[200,934],[520,950],[820,962],[1240,926]],V(.26),1240,20)+p(curva([[-40,1012],[260,994],[620,1010],[940,1018],[1240,990]],1240),a.v('iuta',.3)[2])+p(curva([[-40,1026],[260,1008],[620,1024],[940,1032],[1240,1004]],1240),a.v('iuta',.3)[0])+
    [[250,1080],[560,1112],[800,1076],[1080,1120],[90,1130]].map(([x,y],i)=>ell([x,y,18+(i%3)*5,7],a.v('iuta',.3)[1],.6)).join('')+
    balla(40,1000,54)+
    [[150,962],[420,972],[720,984],[1010,980]].map(([x,y])=>ciuffo(x,y,1.5,V(.14))).join('')+R(5,i=>tr(`M${1130+i*20} 1040q${-4+i*3} -50 ${-6+i*5} -${84+(i%2)*22}`,G(.2)[1],5)+vol(el(1124+i*25,944-(i%2)*22,9,21),G(.16),{luce:[3,3]}))]};


L.neve=a=>{const V=q=>puro(a,'menta',q),W=q=>a.v('bianco',q),N=W(.04),luci=a.m('luce',.2),X=a.v('legno',.4),K=q=>a.tre(mesci(a.medio,'#ffffff',q)),H=[mesci(a.lontano,a.medio,.35),mesci(a.lontano,a.medio,.95)],abeti=(l,q)=>l.map(([x,y,h])=>abete(x,y,h,V(q),X,N)).join('');
  const casa=(x,y,w,h,t)=>due(rr(x+3,y-h,w-6,h+4,4),t,4,0)+p(arco(x+w*.36,y-h+w*.28,w*.28,w*.36),luci)+due(tondo([[x-w*.14,y-h+9],[x+w/2,y-h-w*.48],[x+w*1.14,y-h+9]],[9,14,9]),N,3,5);
  // il pupazzo: due palle, berretto con il pompon, carota, e un pettirosso venuto a trovarlo
  const pupazzo=ell([990,818,86,13],a.fondo,.28)+tr('M930 712L874 676M888 685L880 662M1052 716L1104 682',a.v('legno',.3)[1],9)+vol(el(990,752,70,66),N,{luce:[12,11]})+vol(el(990,652,50,50),N,{luce:[9,8]})+[738,768].map(y=>ell([982,y,6.5],a.m('viola',.2))).join('')+
    ell([964,657,5.6,6.6],a.m('notte',.14))+ell([1002,657,5.6,6.6],a.m('notte',.14))+vol('M976 666Q979 659 988 661L1022 674Q996 684 982 680Q975 674 976 666Z',a.v('arancio',.18),{luce:[2,5]})+
    vol('M944 626C940 576 962 558 990 558C1018 558 1040 576 1036 626Z',a.v('corallo',.24),{luce:[10,4]})+vol(rr(936,612,108,24,12),a.v('avorio',.2),{luce:[6,6]})+vol(el(990,556,17),a.v('avorio',.2),{luce:[4,4]})+
    vol(rr(938,688,104,28,14),a.v('viola',.24),{luce:[5,7]})+
    // il pettirosso sul braccio
    vol('M1078 672C1080 650 1096 640 1110 644C1124 648 1128 664 1122 676C1112 690 1090 690 1078 680L1058 678Z',a.v('legno',.24),{luce:[4,4]})+ell([1115,671,9.5,10.5],a.m('corallo',.12))+p('M1123 655L1136 660L1123 665Z',a.m('oro',.1))+ell([1113,656,2.8],a.m('bruno',.05));
  return[cielo(a)+sole(a,176,396,50),nuvola(a,700,412,.7,52,14),
    cima(400,640,400,330,H,K(.84),.18)+cima(980,622,420,340,H,K(.84),.18)+
    colle([[-40,764],[160,728],[380,740],[640,766],[880,744],[1240,716]],K(.45),1240,16)+abeti([[262,752,66],[304,756,84],[346,756,60]],.56)+
    casa(640,776,62,40,a.v('corallo',.42))+casa(716,782,74,48,a.v('oro',.42)),
    sbuffo(a,748,644,.86),
    colle([[-40,820],[180,796],[420,812],[720,790],[940,796],[1240,780]],K(.6),1240,18)+abeti([[52,830,170],[134,842,120]],.4)+abeti([[1196,806,150]],.4)+
    // il laghetto gelato con le strisce dei pattini
    ell([600,892,290,38],K(.35)[0])+ell([600,898,284,34],puro(a,'#8FD0F2',.4)[0])+dentro(el(600,898,284,34),ell([520,880,220,22],puro(a,'#8FD0F2',.4)[2]))+tr('M540 898C600 884 640 912 706 896S790 892 806 900',N[0],5)+tr('M470 910C520 902 560 918 610 912',N[0],5)+
    g('translate(208 157) scale(.81)',pupazzo),
    {d:vol('M10 6H40L48 74Q30 84 10 78Z',a.v('viola',.24),{luce:[7,2],poi:p('M0 52H60V62H0Z',a.m('avorio',.2))}),box:[0,0,56,88],x:1019.6,y:719,k:.73,perno:[24,8],moto:'dondola',dura:6,quanto:5},
    colle([[-40,944],[220,926],[500,950],[800,946],[1240,908]],K(.76),1240,22)+
    [[196,1034],[520,1078],[812,1050],[1080,1100],[70,1090],[360,1120]].map(([x,y])=>tr(`M${x} ${y}q26 -13 52 0`,K(.5)[0],7)).join('')]};

// un cactus tondo. verso = da che parte sta il braccio più alto
const cactus=(x,y,h,t,verso=1)=>{const w=h*.25,b=h*.135,X=(d,l)=>verso>0?x+d:x-d-l;
  return vol(rr(x-w/2,y-h,w,h+8,w/2)+rr(X(w*.2,w*1.12),y-h*.5,w*1.12,b,b/2)+rr(X(w*.86,b),y-h*.78,b,h*.4,b/2)+rr(X(-w*1.2,w),y-h*.36,w,b,b/2)+rr(X(-w*1.24,b),y-h*.58,b,h*.34,b/2),t,{luce:[w*.17,w*.09]})+
  [-.2,.16].map(q=>tr(`M${f1(x+w*q)} ${f1(y-h*.9)}V${f1(y-8)}`,t[1],h*.018)).join('')+[[.02,.84],[-.02,.62],[.02,.3],[-.02,.12]].map(([q,z])=>tr(`M${f1(x+w*q)} ${f1(y-h*z)}v${f1(h*.035)}`,t[2],h*.018)).join('')};

L.deserto=a=>{const S=q=>a.v('#F5C98C',q),M=q=>a.v('mattone',q),V=q=>puro(a,'verde',q);
  // una mesa: roccia piatta con le strisce
  const mesa=(P,t)=>vol(tondo(P,16),t,{luce:[16,0],poi:R(3,i=>p(rr(0,P[1][1]+26+i*34,1200,10,5),t[1],.6))});
  // una duna: cresta illuminata e il fianco in ombra che scende a esse
  const duna=(P,t,x,y,l,al=20)=>colle(P,t,1240,al,p(`M${x} ${y-30}C${x-20} ${y+50} ${x+l*.5} ${y+70} ${x+l*.25} ${y+150}C${x+l*.05} ${y+220} ${x+l*.7} ${y+260} ${x+l*.6} 1240H1300V${y-30}Z`,mesci(t[0],t[1],.5)));
  const Z=a.v('legno',.36),rotolo=vol(el(34,34,29,27),a.v('iuta',.1),{luce:[6,6]})+tr('M10 26C20 6 46 4 56 18M7 40C18 60 48 64 60 42M20 12C8 34 22 58 44 60M46 8C64 24 60 50 40 58M16 44C26 28 44 24 58 32M24 52C36 48 48 36 50 20',Z[1],4.4)+tr('M14 20C28 14 44 22 48 38M26 8C22 28 28 44 40 50',Z[0],4.4);
  return[cielo(a)+uno(ell([880,640,206],a.lume,.45)+ell([880,640,140],mesci('#FFF1C4',a.tinta,.16))),nuvola(a,330,404,.62,56,-14),
    mesa([[330,800],[356,690],[520,690],[560,800]],M(.66))+mesa([[508,800],[530,652],[668,652],[704,800]],M(.6))+mesa([[1040,800],[1064,664],[1260,664],[1260,800]],M(.6))+
    duna([[-40,792],[160,742],[360,756],[600,784],[860,752],[1060,724],[1240,744]],S(.55),160,742,190,16)+duna([[-40,850],[200,838],[420,842],[540,838],[640,816],[760,800],[880,816],[1000,836],[1240,790]],S(.38),760,800,170,18),
    // la pianta che rotola avanti e indietro sulla cima della duna
    {d:rotolo,box:[0,0,68,68],x:716,y:738,k:1,perno:[44,392],moto:'dondola',dura:9,quanto:10},
    ell([1096,838,74,11],S(.3)[1],.8)+cactus(1084,832,250,V(.3))+
    // qualcuno ci ha appeso il cappello
    vol(el(1084,594,66,15),a.v('iuta',.16),{luce:[4,6]})+vol('M1050 592C1050 552 1062 540 1084 540C1106 540 1118 552 1118 592Q1084 602 1050 592Z',a.v('iuta',.16),{luce:[8,4]})+p('M1050 592C1050 586 1050 580 1051 575Q1084 584 1117 575C1118 580 1118 586 1118 592Q1084 602 1050 592Z',a.m('corallo',.2))+
    ell([112,858,44,8],S(.3)[1],.8)+cactus(104,854,150,V(.36),-1)+vol(el(985,812,30,27),V(.34),{luce:[6,6]})+tr('M974 790Q966 812 974 834M992 788Q1000 812 992 836',V(.34)[1],4)+fiore(983,784,a.m('rosa',.1),11)+
    duna([[-40,936],[180,908],[420,934],[700,966],[960,964],[1240,950]],S(.24),190,908,230,22)+colle([[420,1240],[540,1070],[800,975],[1020,930],[1240,900]],S(.2),1240,22)+
    [[660,1100],[330,1080],[860,1060],[1040,1110],[90,1050]].map(([x,y])=>tr(`M${x} ${y}q22 -11 44 0t44 0`,S(.24)[1],6)).join('')+
    vol(el(1152,1022,40,27)+el(1100,1034,22,15),M(.42),{luce:[7,7]})]};


// un bordo tutto tondo, fatto di palle: nuvole o chiome. P = [x,y,raggio], giu = fin dove si riempie, sola = una nuvola che finisce (niente spigoli ai lati)
const gonfio=(P,giu,sola)=>P.map(q=>el(...q)).join('')+`M${P[0][0]} ${f1(Math[sola?'max':'min'](...P.map(q=>q[1])))}H${P.at(-1)[0]}V${giu}H${P[0][0]}Z`;
const fila=(y,r,n,seme,x0=-90,passo=1380/n)=>Array.from({length:n+1},(_,i)=>[x0+i*passo,y+((i*37+seme*13)%5-2)*r*.13,r*(.82+((i*29+seme*17)%7)*.06)]);

const cresta=(d,t,al)=>p(d,t[2])+dentro(d,`<path d="${d}" transform="translate(${al*.4} ${al})" fill="${t[0]}"/>`);

L.foresta=a=>{const V=q=>puro(a,'verde',q),X=q=>a.v('legno',q),C=q=>a.v('mattone',q),fronda=(P,q,giu,al=10)=>{const t=V(q);return cresta(gonfio(P,giu),[t[0],,mesci(t[0],t[2],.6)],al)};
  const tronco=(x,w,q)=>p(`M${x} -20H${x+w}V760Q${x+w} 800 ${x+w+18} 820H${x-18}Q${x} 800 ${x} 760Z`,V(q)[0]);
  const fungo=(x,y,s,k)=>g(`translate(${x} ${y}) scale(${s})`,vol('M-11 0Q-8 -22 -10 -36H10Q8 -22 13 0Q0 8 -11 0Z',a.v('avorio',.22),{luce:[7,0]}),vol('M-38 -30C-40 -62 -18 -76 0 -76C18 -76 40 -62 38 -30Q0 -18 -38 -30Z',a.v(k,.26),{luce:[7,6]}),ell([-14,-52,7.5],a.m('avorio',.1)),ell([10,-60,5.5],a.m('avorio',.1)),ell([18,-40,6],a.m('avorio',.1)));
  // un albero grande sul bordo: tronco con le radici e un nodo nel legno
  const grande=(m,v=1)=>g(m,vol('M-60 -20H84C80 300 78 560 92 720C100 790 132 830 176 850Q100 862 60 846Q20 876 -60 862Z',X(.36),{luce:[26*v,0]})+tr('M8 380Q16 470 8 560M44 200Q50 280 44 350M40 610Q48 680 38 760',X(.36)[1],8));
  const scoiattolo=vol('M-14 -4C-40 -10 -38 -50 -18 -64H16C36 -44 34 -8 18 -2Z',C(.24),{luce:[6,3]})+p(el(-16,-32,13,22),a.m('crema',.14))+
    vol(el(-27,-108,8,13)+el(3,-109,9,14),C(.24),{luce:[4,2]})+vol(el(-14,-86,30,26)+el(-34,-78,15,12),C(.24),{luce:[6,5]})+p(el(-32,-75,14,9.5),a.m('crema',.14))+ell([-46,-82,5,4],a.m('bruno',.06))+ell([-19,-91,6.6,7.6],a.m('bruno',.04))+ell([-17,-94,2.4],'#ffffff')+
    vol(el(-6,-5,24,10),C(.24),{luce:[4,3]})+vol('M-54 -44Q-54 -56 -42 -56Q-30 -56 -30 -44Q-32 -30 -42 -26Q-52 -30 -54 -44Z',a.v('oro',.2),{luce:[4,2]})+vol('M-58 -46Q-56 -62 -42 -62Q-28 -62 -26 -46Q-42 -40 -58 -46Z',X(.22),{luce:[4,3]})+tr('M6 -50Q-6 -34 -28 -38',C(.24)[1],12)+tr('M5 -52Q-7 -36 -28 -40',C(.24)[0],8);
  return[cielo(a)+p(gonfio([[-60,470,90],[70,430,110],[230,480,120],[420,440,130],[620,470,120],[800,430,130],[990,470,120],[1140,430,120],[1260,460,90]],1240),mesci(a.muro,V(.9)[0],.5))+
    [[214,40],[396,30],[596,44],[790,32],[952,42]].map(([x,w],i)=>tronco(x,w,i%2?.93:.88)).join('')+
    fronda(fila(748,54,17,2),.78,1240,10)+fronda(fila(806,50,15,5),.6,1240,11)+
    colle([[-40,880],[240,852],[560,870],[860,836],[1240,840]],V(.44),1240,18)+[[300,868,28],[560,880,22],[700,868,30]].map(([x,y,r])=>cespuglio(x,y,r,V(.5))).join('')+
    fungo(806,866,.86,'corallo')+fungo(856,872,.6,'corallo')+fungo(196,892,.8,'oro')+
    // il ceppo con la coda dello scoiattolo dietro
    ell([1004,846,96,14],V(.44)[1])+vol('M932 746H1070Q1070 806 1092 846Q1002 866 914 846Q932 806 932 746Z',X(.3),{luce:[16,0]})+vol(el(1001,748,70,19),a.v('iuta',.26),{luce:[5,4]})+`<ellipse cx="1001" cy="747" rx="40" ry="10" fill="none" stroke="${a.v('iuta',.26)[1]}" stroke-width="5"/>`,
    {d:vol('M10 118C70 122 104 84 92 44C84 14 44 2 28 24C20 40 34 50 44 46C58 44 58 60 46 70C28 84 8 92 10 118Z',C(.3),{luce:[8,5]}),box:[0,0,104,126],x:1008,y:628,k:1.06,perno:[14,114],moto:'dondola',dura:6,quanto:4},
    g('translate(1000 750) scale(1.06)',scoiattolo)+grande('translate(-52 0)')+grande('translate(1238 0) scale(-1 1)',-1)+
    // le chiome in alto, sopra il titolo
    vol([[-20,300,120],[60,200,130],[1150,200,130],[210,180,90],[104,322,84],[214,262,86],[330,196,90],[470,130,100],[1230,310,120],[1110,300,86],[1000,230,88],[880,160,90],[740,110,100],[610,90,100]].map(q=>el(...q)).join('')+'M-60 -60H1300V150H-60Z',V(.42),{luce:[8,14]}),
    colle([[-40,964],[220,938],[520,962],[840,950],[1240,926]],V(.28),1240,22)+
    [[250,1010],[540,1042],[830,1020],[1100,1000]].map(([x,y])=>ciuffo(x,y,1.5,V(.14))).join('')+
    R(3,i=>foglia(12+i*26,1196,150-i*22,-26+i*24,V(.14)))+R(3,i=>foglia(1136+i*28,1204,110+i*18,-26+i*22,V(.14)))]};

L.nuvole=a=>{const W=(q,z=.4)=>{const k=q<0?mesci(a.tinta,a.medio,-q):mesci(a.tinta,'#ffffff',q);return[k,mesci(k,a.medio,z),mesci(k,'#ffffff',.72)]},nubi=(P,t,al=13,giu)=>cresta(gonfio(P,giu??1240,giu),t,al);
  const strisce=['corallo','arancio','oro','verde','azzurro','viola'];
  const pallone=vol('M100 6C158 6 192 48 190 98C188 146 144 176 126 206H74C56 176 12 146 10 98C8 48 42 6 100 6Z',a.v('corallo',.56),{luce:[0,0],poi:p('M100 0C64 30 52 150 80 210H120C148 150 136 30 100 0Z',a.m('avorio',.3))+p('M100 6C158 6 192 48 190 98C188 146 144 176 126 206H112C164 150 164 50 100 6Z',a.v('corallo',.56)[1],.4)+ell([48,62,11,24,28],a.v('corallo',.56)[2])})+tr('M80 206L86 238M120 206L114 238',a.m('legno',.3),4)+vol(rr(74,234,52,38,11),a.v('legno',.34),{luce:[9,0]})+vol(rr(70,230,60,12,6),a.v('iuta',.3),{luce:[4,3]});
  return[cielo(a)+sole(a,170,400,54)+
    // l'arcobaleno
    strisce.map((k,i)=>`<circle cx="1010" cy="884" r="${250-i*23}" fill="none" stroke="${puro(a,k,.7)[0]}" stroke-width="24"/>`).join(''),
    nuvola(a,640,366,.72,52,14),
    nubi(fila(806,58,17,3),W(-.55)),
    {d:pallone,box:[0,0,200,276],x:572,y:648,k:.58,moto:'galleggia',dura:9,quanto:4},
    {d:nubi(fila(872,64,16,1,-140),W(-.05)),box:[-180,780,1560,460],x:0,y:0,k:1,moto:'scorre',dura:24,quanto:1},
    // qualcuno abita quassù: una casetta sulla nuvola, e l'altro piede dell'arcobaleno
    nubi([[1060,934,36],[1120,892,56],[1200,856,78],[1260,880,60]],W(.3),12,1000)+
    g('translate(0 -14)',vol(rr(764,772,84,84,8),a.v('avorio',.24),{luce:[9,0]})+vol(rr(818,716,18,40,4),a.v('mattone',.4),{luce:[5,0]})+vol(tondo([[744,786],[806,714],[868,786]],[10,16,10]),a.v('corallo',.32),{luce:[7,9]})+vol(arco(794,802,28,50),a.v('viola',.34),{luce:[4,4]})+p(rr(772,802,16,18,5),a.m('luce',.14))+p(rr(828,802,14,18,5),a.m('luce',.14))),
    sbuffo(a,806,626,.7),
    nubi([[690,916,34],[740,886,46],[812,882,54],[878,900,42],[920,926,26]],W(.3),12,1000)+
    nubi(fila(976,76,13,5),W(.52),15)+nubi(fila(1090,96,10,2,-60),W(.74),16)]};


L.pioggia=a=>{const luci=a.m('luce',.16),spente=a.v('vetro',.45),N=a.v('notte',.48),lago=mesci(a.lume,'#9CC4EE',.3),A=(x,y,u,v)=>ell([x,y,u,v],a.tre(a.suolo)[1])+ell([x,y+3,u-6,v-4],lago);
  // le casette in fila: x, larghezza, altezza, muro, tetto (0 a punta, 1 a mansarda), quali finestre sono accese
  const case_=[[-56,120,92,'rosino',0,2],[64,112,82,'crema',1,1],[176,120,96,'azzurro',0,0],[296,112,86,'rosa',1,1],[408,122,102,'sabbia',0,1],[530,112,90,'lilla',1,0],[642,122,108,'corallo',0,1],[764,114,96,'menta',1,1],[878,120,150,'crema',0,5],[998,112,142,'rosa',1,10],[1110,130,196,'azzurro',0,6]];
  const casa=([x,w,h,k,m,acc],i)=>{const y=838,t=a.v(['viola','mattone','corallo','viola','mare'][i%5],.5),c=x+w/2,bassa=h<120,b=y-h;
    return vol(rr(x+2,b-6,w-3,h+10,5),a.v(k,.52),{luce:[13,0]})+(i%3?'':due(rr(x+w*.68,b-50,18,42,4),a.v('mattone',.5),5,0))+
      vol(m?tondo([[x-7,b+8],[x+10,b-40],[x+w-10,b-40],[x+w+7,b+8]],[8,16,16,8]):tondo([[x-8,b+8],[c,b-58],[x+w+8,b+8]],[9,16,9]),t,{luce:[8,7]})+
      R(bassa?1:2,j=>p(arco(x+w*(.17+j*.4),b+22,w*.25,w*.32),acc>>j&1?luci:spente[1]))+
      (h>190?R(2,j=>p(rr(x+w*(.17+j*.4),b+h*.46+6,w*.25,w*.26,5),acc>>(j+2)&1?luci:spente[1])):'')+(bassa||i%2?vol(arco(bassa?x+w*.55:c-15,y-50,30,54),a.v('legno',.4),{luce:[5,4]}):due(rr(c-26,y-20,52,16,7),a.v('verde',.42),4,4))};
  const ombrello=g('translate(782 894) rotate(-38)',tr('M0 0V66Q0 84 -15 82',a.v('legno',.26)[1],8),p('M-84 0C-82 -58 -46 -90 0 -90C46 -90 82 -58 84 0Q70 -15 56 0Q42 -15 28 0Q14 -15 0 0Q-14 -15 -28 0Q-42 -15 -56 0Q-70 -15 -84 0Z',a.v('corallo',.28)[0]),
    p('M0 -90C46 -90 82 -58 84 0Q70 -15 56 0Q46 -60 0 -90Z',a.v('corallo',.28)[1]),p('M0 -90C26 -66 30 -34 28 0Q14 -15 0 0Q-14 -15 -28 0C-30 -34 -26 -66 0 -90Z',a.v('crema',.2)[0]),p('M0 -90C-46 -72 -58 -40 -56 0Q-70 -15 -84 0C-82 -58 -46 -90 0 -90Z',a.v('crema',.2)[0]),ell([0,-92,7],a.m('legno',.24)));
  const cerchi=[[60,30],[36,18]].map(([u,v])=>`<ellipse cx="70" cy="34" rx="${u}" ry="${v*.62}" fill="none" stroke="${mesci(lago,'#ffffff',.6)}" stroke-width="5"/>`).join('');
  const nube_=(x,y,s,dura,corsa,k)=>({d:vol(nube(4,112,1),a.tre(mesci(a.lontano,'#ffffff',k)),{luce:[2,13]}),box:[-6,6,220,112],x,y,k:s,moto:'scorre',dura,quanto:corsa});
  return[cielo(a),nube_(-60,300,1.25,58,8,.3),nube_(520,296,1.5,50,-7,.22),nube_(300,330,.8,44,12,.5),nube_(900,320,1.2,56,8,.34),
    // i tetti più lontani, poi la fila
    p(`M-40 730L20 700L80 730L150 692L230 730L320 700L390 726L470 684L560 724L620 690L700 716L790 670L880 700L960 664L1060 690L1140 600L1240 660V900H-40Z`,mesci(a.muro,a.lontano,.8))+case_.map(casa).join('')+
    // marciapiede e strada bagnata
    `<rect y="832" width="1200" height="56" fill="${a.v('pietra',.5)[0]}"/><rect y="832" width="1200" height="10" fill="${a.v('pietra',.5)[1]}"/><rect y="876" width="1200" height="330" fill="${a.v('pietra',.5)[1]}"/><rect y="890" width="1200" height="320" fill="${mesci(mesci(a.suolo,a.tinta,.5),'#8C93C8',.12)}"/>`+
    R(9,i=>tr(`M${70+i*140} 846L${56+i*144} 868`,a.v('pietra',.5)[1],5))+
    A(250,944,190,28)+A(560,1010,150,24)+A(1020,950,176,26)+A(806,1096,170,24)+A(120,1084,120,20)+
    // i riflessi delle finestre nelle pozzanghere
    [[200,940,46],[290,950,60],[1060,944,54],[960,956,40],[550,1010,60]].map(([x,y,w])=>p(rr(x-w/2,y,w,8,4),luci)).join(''),
    {d:ell([80,80,78],a.m('luce',.3),.35)+ell([80,80,52],a.m('luce',.2),.5),box:[0,0,160,160],x:822,y:606,k:1,moto:'pulsa',dura:6},
    vol(rr(894,712,16,166,8),N,{luce:[6,0]})+vol(rr(876,866,52,22,9),N,{luce:[8,6]})+vol(tondo([[872,654],[932,654],[922,718],[882,718]],8),a.v('luce',.12),{luce:[10,7]})+vol(tondo([[902,622],[944,662],[860,662]],8),N,{luce:[8,3]})+
    ell([806,950,86,12],a.fondo,.35)+ombrello,
    {d:cerchi,box:[0,0,140,68],x:1040,y:916,k:1,moto:'pulsa',dura:6},{d:cerchi,box:[0,0,140,68],x:500,y:978,k:.8,moto:'pulsa',dura:8}]};

L.stelle=a=>{const caldo=(k,q=.14)=>mesci(k,a.tinta,q),luci=caldo('#FFD070',.1),V=q=>a.v('verde',q),stella=(x,y,r,k=caldo('#FFF1C8',.14))=>p(`M${x} ${y-r}Q${x+r*.16} ${y-r*.16} ${x+r} ${y}Q${x+r*.16} ${y+r*.16} ${x} ${y+r}Q${x-r*.16} ${y+r*.16} ${x-r} ${y}Q${x-r*.16} ${y-r*.16} ${x} ${y-r}Z`,k);
  const monte=(P,k,q=.1)=>colle(P,[k,,mesci(k,'#ffffff',q)],1240,14),pini=(l,k)=>l.map(([x,y,h])=>R(3,i=>{const b=y-h*(.1+i*.25),w=h*(.33-i*.07);return p(tondo([[x-w,b],[x,b-h*.42],[x+w,b]],h*.07),mesci(k,a.tinta,.12*(2-i)))})+p(rr(x-h*.04,y-h*.14,h*.08,h*.16,3),k)).join('');
  const cielo2=a.muro,B=mesci(a.medio,a.tinta,.4);
  const casa=(x,y,w,h,q)=>due(rr(x,y-h,w,h+6,5),a.tre(mesci(a.vicino,'#ffffff',q)),5,0)+due(tondo([[x-9,y-h+7],[x+w/2,y-h-w*.5],[x+w+9,y-h+7]],[8,12,8]),[caldo('#D9776A',.42),caldo('#A84E4C',.42)],4,3)+R(w>60?2:1,i=>p(arco(x+(w>60?w*(.18+i*.38):w*.34),y-h+14,w>60?w*.26:w*.32,24),luci));
  // la tenda, accesa da dentro
  const tenda=vol('M866 822C900 790 950 716 992 650Q1004 634 1016 650C1060 716 1108 790 1142 822Q1004 838 866 822Z',[caldo('#EC9A52',.24),caldo('#C0693A',.3)],{luce:[14,2]})+p('M1004 640C978 710 950 780 930 828Q1004 834 1062 829C1046 780 1026 710 1004 640Z',caldo('#FFD98C',.1))+p('M1004 640C1004 720 984 790 966 830Q1004 833 1036 831C1026 780 1012 710 1004 640Z',caldo('#F6B45E',.16))+
    tr('M1004 648L996 616M1004 648L1014 616',a.m('legno',.2),7)+tr('M880 806L846 830M1128 806L1160 830',a.m('crema',.4),4);
  // il cannocchiale puntato sulla luna
  const tubo=tr('M786 772L752 846M786 772L822 846M786 772V840',caldo('#B87348',.3),8)+g('translate(786 762) rotate(-38)',vol(rr(-54,-13,74,26,8),[caldo('#A48AF2',.2),caldo('#7350C8',.2)],{luce:[2,9]}),vol(rr(8,-18,52,36,9),[caldo('#FF8E76',.2),caldo('#CC5342',.2)],{luce:[3,11]}),vol(rr(-68,-9,20,18,6),[caldo('#FFCF5C',.2),caldo('#D2902A',.2)],{luce:[2,6]}));
  const tremula=(l,x,y,w,h,dura)=>({d:l.map(([u,v,r])=>r>7?stella(u,v,r):ell([u,v,r],caldo('#FFF1C8',.16))).join(''),box:[0,0,w,h],x,y,k:1,moto:'pulsa',dura});
  return[cielo(a)+ell([1040,412,128],mesci(cielo2,'#ffffff',.05))+ell([1040,412,98],mesci(cielo2,'#ffffff',.1))+vol(el(1040,412,64),['#FFF0C2','#E8CF97','#FFFFFF'],{luce:[8,8]})+ell([1020,394,13],'#F0DBA8')+ell([1056,426,17],'#F0DBA8')+ell([1024,438,8],'#F0DBA8')+
    [[80,130,4],[260,70,5],[470,150,4],[700,90,5],[930,160,4],[1130,60,5],[330,240,4],[600,250,5],[840,290,4],[160,300,4]].map(([x,y,r])=>ell([x,y,r],a.m('crema',.3))).join(''),
    tremula([[30,20,13],[250,66,4],[430,24,5],[660,40,11],[560,300,5],[130,238,4],[700,250,12],[320,322,11]],70,360,760,360,6),tremula([[24,60,5],[180,18,12],[340,70,4],[520,20,4],[440,254,11],[250,284,4],[640,290,4]],150,372,700,340,8),
    monte([[-40,770],[150,706],[380,728],[600,690],[840,716],[1040,676],[1240,712]],a.lontano,.05)+
    monte([[-40,800],[200,776],[430,790],[700,760],[960,780],[1240,744]],B,.07)+
    // il paesino
    casa(438,798,62,48,.16)+casa(508,790,50,66,.22)+casa(648,776,74,52,.2)+casa(566,786,72,74,.12)+tr('M420 762Q500 800 588 742Q660 790 736 744',a.m('legno',.4),3),
    {d:[[28,16],[62,24],[98,25],[134,14],[196,16],[230,24],[264,24],[298,12]].map(([x,y],i)=>ell([x,y+4,13],luci,.22)+ell([x,y+4,6.5],caldo(['#FFD98C','#FF9C84','#FFD98C','#8FE6C4'][i%4],.1))).join(''),box:[0,0,330,50],x:410,y:752,k:1,moto:'pulsa',dura:7},
    monte([[-40,862],[220,828],[480,842],[760,826],[1000,814],[1240,812]],a.medio,.08)+pini([[40,860,190],[142,852,130],[1176,826,170]],mesci(a.fondo,V(.5)[0],.3)),
    {d:ell([170,60,168,50],caldo('#FF9E6A',.2),.22)+ell([170,60,122,34],caldo('#FFB97A',.1),.3),box:[0,0,340,120],x:834,y:772,k:1,moto:'pulsa',dura:7},
    tenda+tubo+
    monte([[-40,952],[240,926],[520,950],[820,940],[1240,908]],a.vicino,.08)+
    [[230,1010],[540,1050],[830,1020],[1090,1000],[90,1060]].map(([x,y])=>ciuffo(x,y,1.5,a.tre(mesci(a.vicino,'#ffffff',.1)))).join('')+ell([800,964,104,24],caldo('#FFB97A',.1),.2)+ell([800,964,66,15],caldo('#FFB97A',.1),.28)+tr('M782 896Q800 862 818 896',caldo('#B87348',.3),6)+vol(rr(778,904,44,54,12),[caldo('#FFD98C',.06),caldo('#F0A94A',.12)],{luce:[8,6]})+tr('M800 912V950',caldo('#B87348',.3),5)+vol(rr(772,892,56,17,8),[caldo('#FF8E76',.2),caldo('#CC5342',.2)],{luce:[4,5]})+vol(rr(770,950,60,17,8),[caldo('#FF8E76',.2),caldo('#CC5342',.2)],{luce:[4,5]})+
    vol(el(640,1000,34,20)+el(680,1006,20,13),a.tre(mesci(a.vicino,'#ffffff',.14)),{luce:[6,6]})]};
