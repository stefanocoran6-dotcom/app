// Gli sfondi, terza parte: la ferrovia, la sala dei dati e i sette posti speciali. Quadro 1200x1200, appoggiato in basso. a = i colori del posto (vedi aria() in mano.js).
import {T,R,f,rr,el,arco,tondo,curva,onde,nube,p,tr,ell,g,dentro,vol,su,fino,tinta,moneta,cespuglio,albero,cipresso,ciuffo,colle,fiore,foglia,vaso,fumo,comignolo,finestra,porta,lampione,bandierina,tegole,mesci,lch,daLch,ombra,lampo,uno} from './mano.js';
export const L={};
const ret=(x,y,w,h,k,o=1)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${k}"${o<1?` opacity="${o}"`:''}/>`;
const tutto=k=>ret(0,0,1200,1200,k);
const sole=(a,x,y,r)=>uno(ell([x,y,r*1.8],a.lume,.4)+vol(el(x,y,r),['#FFEDB0','#F7D489','#FFF8DC'],{luce:[r*.12,r*.12]}));
const nuvola=(a,x,y,s,dura,corsa)=>{const N=a.tre(a.notte?a.vicino:mesci(a.lume,'#ffffff',.55));return{d:vol(nube(4,112,1),[N[0],mesci(N[0],a.tinta,.55),N[2]],{luce:[4,13]}),box:[-6,6,220,112],x,y,k:s,moto:'scorre',dura,quanto:corsa}};
// un pavimento che va lontano: Y = l'orizzonte (nascosto dietro il muro), da y0 in giù, W = quanto è larga una mattonella davanti
const piano=(Y,vx,W)=>(i,z)=>[f(vx+i*W/z),f(Y+(1200-Y)/z)];
const scacchi=(Y,y0,vx,W,righe,k,o=1)=>{const P=piano(Y,vx,W),Z=(1200-Y)/(y0-Y),s=(Z-1)/righe,n=Math.ceil(Z*700/W)+1;let d='';for(let j=0;j<righe;j++){const z=1+j*s,u=z+s;for(let i=-n;i<n;i++)if((i+j)%2===0){const A=P(i,z),B=P(i+1,z);if(P(i+1,u)[0]<-60&&B[0]<-60||P(i,u)[0]>1260&&A[0]>1260)continue;d+=`M${A}L${B}L${P(i+1,u)}L${P(i,u)}Z`}}return p(d,k,o)};
// lo zoccolo in fondo alla parete: un listello chiaro, la fascia, l'ombra a terra
const zoccolo=(y,h,k,lista,giu)=>ret(0,y,1200,h,k)+ret(0,y+h-10,1200,10,giu)+ret(0,y,1200,7,giu,.7)+`<rect x="-20" y="${y-14}" width="1240" height="18" rx="9" fill="${lista}"/>`;
// uno scoglio: la luce della luna gli schiarisce la cresta
const roccia=(d,t,dx=4,dy=14)=>p(d,t[2])+dentro(d,`<path d="${d}" transform="translate(${dx} ${dy})" fill="${t[0]}"/>`);
// una lucina di notte: calda davvero, solo per cose piccole
const lucina=(a,k,q=.22)=>[mesci(k,a.tinta,q),mesci(k,a.tinta,q+.28),mesci(k,'#ffffff',.4)];
// una tinta vera vista di notte: più scura ma ancora pulita, senza ingrigire
const buio=(k,l=.36,c=.8)=>{const[Q,C,H]=lch(T[k]?.[0]??k),m=daLch(.2+Q*l,C*c,H);return[m,ombra(m,.6),lampo(m)]};
const pianta=(x,y,s,V,K,n=5)=>g(`translate(${x} ${y}) scale(${s})`,R(n,i=>{const q=(i-(n-1)/2)/((n-1)/2||1);return foglia(q*8,-34,104-Math.abs(q)*22,q*62,V)}),vol('M-30 -40H30L23 -6Q21 0 14 0H-14Q-21 0 -23 -6Z',K,{luce:[9,0]}),vol(rr(-35,-50,70,17,7),K,{luce:[7,5]}));

/* la ferrovia: il binario parte da qui davanti e gira dietro la collina; lontano, sul viadotto, passa un trenino */
L.binari=a=>{const V=q=>a.v('verde',q),B=q=>a.v('avorio',q),C=q=>a.v('corallo',q),Y=742,Q=458,cx=z=>772+34/z-7*z,P=(q,z)=>[f(cx(z)+q/z),f(Y+Q/z)],Z=[.96,1.2,1.6,2.2,3,4.2,6,9,13];
  const lama=(q,w)=>p('M'+Z.map(z=>P(q-w,z)).join('L')+'L'+[...Z].reverse().map(z=>P(q+w,z)).join('L')+'Z','');
  const riga=(q,w,k)=>lama(q,w).replace('fill=""',`fill="${k}"`);
  const traverse=(d,k)=>p(R(17,i=>{const z=1+i*.36;return`M${P(-226,z)}L${P(226,z)}L${P(226,z+d)}L${P(-226,z+d)}Z`}),k);
  const vagone=(x,k)=>vol(rr(x,14,56,34,8),k,{luce:[3,5]})+R(2,i=>vol(rr(x+9+i*21,21,15,12,3.5),a.v('luce',.3),{luce:[2,2]}))+R(2,i=>ell([x+14+i*28,50,6.5],a.m('notte',.45)));
  const treno={d:vol(nube(2,16,.2),a.v('bianco',.2),{luce:[2,3]})+tr('M52 42H190',a.m('notte',.45),5)+vagone(124,a.v('oro',.35))+vagone(62,a.v('azzurro',.35))+vol(rr(8,20,40,26,9),C(.3),{luce:[3,5]})+vol(rr(32,8,24,38,6),C(.3),{luce:[3,5]})+vol(rr(37,15,14,12,3),a.v('luce',.3),{luce:[2,2]})+vol(tondo([[12,8],[26,8],[23,22],[15,22]],3),C(.4),{luce:[3,2]})+[17,31,46].map(x=>ell([x,50,6.5],a.m('notte',.45))).join(''),box:[0,-6,186,64],x:505,y:655,k:.98,moto:'scorre',dura:36,quanto:58};
  const palo=(x,y,h)=>vol(rr(x-h*.035,y-h,h*.07,h,h*.03),a.v('legno',.5),{luce:[h*.025,0]})+vol(rr(x-h*.17,y-h*.92,h*.34,h*.06,h*.03),a.v('legno',.5),{luce:[2,2]});
  const muro=rr(956,706,300,150,6),tetto=tondo([[934,716],[990,640],[1260,640],[1260,716]],[14,18,2,2]);
  const stazione=vol(muro,B(.34),{luce:[12,0]})+su(tetto,muro,B(.34)[1],0,14,.8)+
    vol(rr(984,752,46,56,8),a.v('luce',.35),{luce:[6,6]})+tr('M1007 754V806',B(.3)[0],5)+vol(arco(1060,746,60,112),a.v('viola',.58),{luce:[8,7]})+vol(rr(1150,752,46,56,8),a.v('luce',.35),{luce:[6,6]})+tr('M1173 754V806',B(.3)[0],5)+
    vol(tetto,C(.38),{luce:[8,11]})+tr(tegole(978,672,14,20,9),C(.38)[1],4,.8)+vol(tondo([[1040,716],[1040,652],[1092,606],[1144,652],[1144,716]],[4,10,16,10,4]),B(.3),{luce:[8,8]})+vol(tondo([[1022,664],[1022,646],[1092,588],[1162,646],[1162,664],[1092,612]],[8,8,14,8,8,10]),C(.34),{luce:[4,6]})+
    vol(el(1092,664,25),a.v('oro',.3),{luce:[4,4]})+ell([1091,663,18],B(.1)[0])+tr('M1091 652V663L1100 668',a.m('notte',.35),4.5);
  return[tutto(a.muro)+sole(a,1040,462,58),nuvola(a,640,402,.74,48,14),nuvola(a,150,380,.56,60,-18),
    colle([[-40,720],[160,664],[380,700],[620,648],[860,688],[1040,640],[1240,672]],V(.66),1240,14)+
    // il viadotto
    vol(rr(150,708,780,120,6),B(.52),{luce:[0,-6],poi:R(10,i=>p(arco(166+i*73,730,52,120),V(.62)[0]))})+vol(rr(140,704,800,14,7),B(.4),{luce:[0,5]}),
    treno,
    colle([[-40,752],[130,742],[330,800],[560,786],[760,760],[1000,776],[1240,744]],V(.46),1240,16)+[[60,762,78],[104,772,60],[640,790,60],[676,786,78]].map(([x,y,h])=>cipresso(x,y,h,V(.44))).join('')+
    palo(560,818,70)+palo(500,846,104)+tr('M514 752Q540 760 554 756M488 752Q300 800 -20 720',a.v('legno',.5)[1],2.6,.7)+
    colle([[-40,850],[200,826],[420,842],[690,776],[790,800],[1000,846],[1240,850]],V(.32),1240,20)+
    // il binario: ghiaia, traverse, rotaie
    riga(12,284,a.v('sabbia',.62)[1])+riga(0,276,a.v('crema',.42)[0])+traverse(.13,a.v('legno',.42)[1])+traverse(.1,a.v('legno',.42)[0])+riga(-150,15,a.v('acciaio',.3)[1])+riga(-153,8,a.v('acciaio',.3)[2])+riga(150,15,a.v('acciaio',.3)[1])+riga(147,8,a.v('acciaio',.3)[2])+
    stazione+vol(rr(920,850,340,34,10),a.v('pietra',.3),{luce:[0,13]})+
    // il segnale verde
    vol(rr(880,690,13,200,6),a.v('notte',.55),{luce:[5,0]})+vol(rr(862,640,48,86,22),a.v('notte',.55),{luce:[6,6]})+vol(el(885,662,13),a.v('corallo',.5),{luce:[3,3]})+
    cespuglio(938,900,20,V(.26))+
    colle([[-40,980],[160,930],[360,980],[470,1240]],V(.2),1240,20)+colle([[1010,1240],[1080,1030],[1240,964]],V(.2),1240,20)+
    [[210,972],[420,1090],[1120,1052]].map(([x,y])=>ciuffo(x,y,1.5,V(.1))).join('')+
    [[120,1030,'#FF7F68'],[64,1074,'#FFCF3F'],[1158,1062,'#FFCF3F']].map(([x,y,k])=>tr(`M${x} ${y}v30`,V(.1)[1],5)+fiore(x,y,a.m(k,.12),14)).join('')+R(3,i=>foglia(8+i*24,1204,116-i*20,-26+i*26,V(.12))),
    {d:vol(el(20,20,14),a.v('menta',.05),{luce:[3,3],lampo:[15,14,5,3,-28]}),box:[0,0,40,40],x:865,y:682,k:1,moto:'pulsa',dura:6}]};

/* la sala dei dati: il grande schermo con le colonne che crescono, la scala per arrivare all'ultima, il tavolo con le piante */
L.grafico=a=>{const V=q=>a.v('verde',q),B=a.v('avorio',.42),S=a.tre(mesci(a.tinta,a.muro,.32)),LG=a.v('legno',.58),alte=[84,128,112,176,222,292];
  const luce=x=>p(`M${x} 330L${x+120} 392V742L${x} 680Z`,a.lume,.5),qui=rr(640,470,640,336,16);
  const lampada=x=>({d:tr('M60 -400V40',a.riga,6)+vol('M8 98Q10 34 60 34Q110 34 112 98Z',a.tre(a.vicino),{luce:[9,7]})+vol(rr(2,92,116,14,7),a.tre(a.medio),{luce:[4,4]})+vol('M38 106H82Q80 126 60 126Q40 126 38 106Z',a.v('luce',.3),{luce:[5,5]}),box:[0,0,120,128],perno:[60,-400],x,y:338,k:.86,fuori:[8,410,8,8],moto:'dondola',dura:7,quanto:1.2});
  return[tutto(a.muro)+luce(110)+luce(250)+zoccolo(806,78,a.lontano,a.lume,a.riga)+ret(0,884,1200,316,a.suolo)+scacchi(560,884,600,240,4,a.medio,.8)+
    // lo schermo
    p(rr(628,462,640,400,34),a.medio,.55)+vol(rr(612,440,660,396,34),S,{luce:[9,9]})+vol(qui,[mesci(a.lume,a.muro,.3),a.muro],{luce:[-9,-9],poi:
      tr('M660 560H1200M660 640H1200M660 720H1200',a.tinta,4,.8)+alte.map((h,i)=>vol(rr(676+i*90,790-h,56,h+30,12),i===5?a.v('sabbia',.4):a.v(i%2?'azzurro':'menta',.74),{luce:[9,8]})).join('')+tr('M650 790H1210',a.riga,7)})+
      tr('M704 672L794 628L884 642L974 578L1064 536L1160 470',a.v('corallo',.55)[0],11)+[[704,672],[794,628],[884,642],[974,578],[1064,536]].map(([x,y])=>vol(el(x,y,13),B,{luce:[3,3]})).join('')+
    // la scala appoggiata
    g('translate(556 908) rotate(12)',tr('M8 0V-296M70 0V-296',LG[1],15)+tr('M5 0V-296M67 0V-296',LG[0],9)+R(5,i=>tr(`M8 ${-40-i*54}H68`,LG[1],12)+tr(`M8 ${-43-i*54}H68`,LG[0],6)))+
    // il tavolo a sinistra e la pianta grande a destra
    vol(rr(36,846,20,104,8),LG,{luce:[8,0]})+vol(rr(316,846,20,104,8),LG,{luce:[8,0]})+vol(rr(-40,828,404,26,11),a.v('legno',.42),{luce:[0,9]})+pianta(84,830,.86,V(.4),B)+pianta(286,830,.6,V(.34),a.v('corallo',.5),3)+
    vol(rr(150,770,86,58,8),a.tre(a.medio),{luce:[6,5]})+vol(rr(158,778,70,42,5),[a.lume,a.muro],{luce:[-4,-4]})+tr('M170 808L186 796L198 802L216 788',a.v('corallo',.45)[0],5)+
    pianta(1166,968,1.3,V(.32),B),
    lampada(500),
    {d:ell([30,30,28],a.v('luce',.3)[0],.55)+vol(el(30,30,17),a.v('oro',.15),{luce:[4,4],lampo:[24,23,5,3,-28]}),box:[0,0,60,60],x:1130,y:440,k:1,moto:'pulsa',dura:6}]};

/* dentro la torre: il quadrante visto da dietro, gli ingranaggi legati da una cinghia (girano tutti nello stesso verso), il pendolo */
const ruota=(r,n,k,foro,mozzo,raggi=5)=>{const b=r*.8,P=[];for(let i=0;i<n;i++){const u=Math.PI*2/n,A=i*u;[[b,-.3],[r,-.17],[r,.17],[b,.3]].forEach(([q,o])=>P.push([q*Math.cos(A+o*u),q*Math.sin(A+o*u)]))}
  return p(tondo(P,r*.05),k[1])+ell([0,0,b*.94],k[0])+R(raggi,i=>{const A=(i+.5)*Math.PI*2/raggi;return ell([Math.cos(A)*b*.56,Math.sin(A)*b*.56,b*.235],foro)})+ell([0,0,b*.27],k[1])+ell([0,0,b*.2],mozzo)};
L.torre=a=>{const S=a.tre(mesci(a.lontano,a.muro,.25)),M=a.tre(mesci(a.tinta,a.muro,.35)),LG=a.v('legno',.4),O=a.v('oro',.3),X=1010,Y=580;
  const pietre=[[70,400,3],[250,452,2],[420,384,2],[40,690,2],[330,690,3],[560,560,2],[150,756,3],[700,420,2]].map(([x,y,n])=>vol(rr(x,y,92,44,14),S,{luce:[4,5]})+vol(rr(x+102,y,60,44,14),M,{luce:[4,5]})+(n>2?vol(rr(x+42,y+54,96,44,14),S,{luce:[4,5]}):'')).join('');
  const quadro=ell([X+12,Y+16,232],a.tinta,.7)+vol(el(X,Y,226),a.tre(mesci(a.tinta,a.muro,.2)),{luce:[X-8,Y-9,218,217]})+vol(el(X,Y,190),['#FFEDC0',mesci('#FFEDC0',a.tinta,.45)],{luce:[X+7,Y+8,184,183]})+
    R(12,i=>g(`rotate(${i*30} ${X} ${Y})`,p(rr(X-(i%3?5:8),Y-174,i%3?10:16,i%3?26:36,5),a.lontano)))+
    // le lancette, viste al contrario
    g(`rotate(-52 ${X} ${Y})`,p(rr(X-10,Y-104,20,124,10),a.medio))+g(`rotate(62 ${X} ${Y})`,p(rr(X-8,Y-140,16,164,8),a.medio))+vol(el(X,Y,24),O,{luce:[5,5]});
  const trave=(x,y,w,h)=>vol(rr(x,y,w,h,10),LG,{luce:[0,h*.3]});
  const giro=(r,n,x,y,k,dura,foro=a.medio,mozzo=O[0])=>({d:ruota(r,n,k,foro,mozzo),box:[-r,-r,2*r,2*r],perno:[0,0],x,y,k:1,moto:'gira',dura});
  return[tutto(a.muro)+pietre+p('M560 1200L700 884H1100L1130 1200Z',a.lume,.0)+zoccolo(822,64,a.lontano,a.lume,a.riga)+ret(0,884,1200,316,a.suolo)+
    R(11,i=>tr(`M${600+(i-5)*130} 890L${600+(i-5)*330} 1210`,a.riga,6,.5))+tr('M0 940H300M480 940H960M160 1010H760M900 1010H1200M0 1110H420M640 1110H1100',a.riga,6,.5)+p('M600 1200L760 892H1080L1010 1200Z',a.lume,.5)+
    quadro+'',
    giro(112,14,520,748,a.tre(a.lontano),70,a.muro,a.medio),
    // il topolino che si affaccia dallo zoccolo
    g('translate(452 884)',p(arco(-34,-62,68,62),a.riga),dentro(arco(-34,-62,68,62),vol(el(-15,-34,11)+el(15,-34,11),a.v('pietra',.25),{luce:[3,3]})+vol(el(0,-10,23,24),a.v('pietra',.2),{luce:[4,4]})+ell([-8,-14,3.4],a.m('notte',.2))+ell([8,-14,3.4],a.m('notte',.2))+ell([0,-5,4,3],a.m('rosa',.1))))+
    // il castello di legno che regge gli ingranaggi
    vol(rr(628,730,34,164,8),LG,{luce:[12,0]})+trave(600,722,200,34)+trave(640,812,620,36),
    giro(104,14,1128,836,a.tre(a.vicino),60),giro(74,10,838,800,a.v('oro',.36),40),
    // la cinghia
    tr('M842 768L1132 804A33 33 0 0 1 1124 869L834 832A32 32 0 0 1 842 768Z',LG[1],8),
    {d:tr('M50 0V200',LG[1],13)+tr('M48 0V200',LG[0],7)+vol(el(50,214,40),O,{luce:[7,7],lampo:[36,198,11,6,-28]})+vol(el(50,2,13),a.tre(a.vicino),{luce:[3,3]}),box:[0,-14,100,270],perno:[50,0],x:680,y:742,k:.84,moto:'dondola',dura:6,quanto:9}]};

/* la bottega: scaffali di barattoli, il gatto che dorme sul mobile, la lampada appesa */
L.bottega=a=>{const LG=a.v('legno',.64),L2=a.v('legno',.84),B=a.v('avorio',.3),V=q=>a.v('verde',q);
  const vasetto=(x,y,w,h,k,q=.6)=>vol(rr(x,y-h,w,h,13),a.v(k,q),{luce:[8,6],lampo:[x+w*.24,y-h*.76,w*.1,h*.06,-20]})+p(rr(x+w*.2,y-h*.5,w*.56,h*.3,5),B[0],.85)+vol(rr(x+w*.07,y-h-11,w*.86,17,7),B,{luce:[4,5]});
  const fila=(y,o)=>o.map(([x,w,h,k])=>vasetto(x,y,w,h,k,.76)).join('');
  const asse=(x,y,w)=>p(rr(x+8,y+20,w-20,14,6),a.medio,.55)+vol(rr(x,y,w,24,10),[mesci(L2[0],a.tinta,.3),mesci(L2[1],a.tinta,.35)],{luce:[0,8]});
  const gatto=g('translate(860 806)',vol(el(2,-37,64,40),a.v('pietra',.2),{luce:[8,8]}),vol('M-86 -66L-78 -96L-58 -78H-46L-28 -96L-20 -66Q-18 -30 -53 -28Q-88 -30 -86 -66Z',a.v('pietra',.2),{luce:[6,6]}),tr('M-70 -54q6 6 12 0M-46 -54q6 6 12 0',a.v('bruno',.25)[0],4.5),ell([-52,-44,4.5,3.4],a.m('rosa',.2)),tr('M-10 -66q10 8 8 22M14 -68q10 8 8 22',a.v('pietra',.2)[1],7));
  return[tutto(mesci(a.muro,a.tinta,.18))+R(8,i=>ret(i*160+10,0,64,820,a.lume,.2))+
    // il mobile con gli scaffali
    vol(rr(640,392,620,430,18),[mesci(L2[0],a.tinta,.35),L2[0]],{luce:[10,0]})+p(rr(668,416,600,400,8),mesci(a.tinta,a.muro,.3))+
    fila(560,[[700,74,78,'menta'],[790,62,96,'corallo'],[868,82,70,'oro'],[1000,70,92,'azzurro'],[1086,84,74,'rosa']])+asse(652,556,600)+
    fila(692,[[694,82,72,'rosa'],[792,64,88,'azzurro'],[916,84,66,'menta'],[1016,66,90,'oro'],[1098,80,74,'corallo']])+asse(652,688,600)+
    // la mensola piccola a sinistra
    tr('M96 782v22M286 782v22',LG[1],10)+asse(60,766,266)+vasetto(88,768,56,56,'menta')+pianta(200,768,.44,V(.4),a.v('corallo',.5),3)+vasetto(248,768,50,46,'oro')+
    zoccolo(824,62,a.lontano,a.lume,a.riga)+ret(0,884,1200,316,a.suolo)+scacchi(560,884,640,250,4,a.riga,.45)+
    // i cassetti sotto gli scaffali
    p(rr(640,900,640,26,12),a.riga,.35)+vol(rr(628,812,640,100,12),LG,{luce:[9,9]})+R(3,i=>vol(rr(652+i*192,838,176,54,9),L2,{luce:[5,5]})+vol(el(740+i*192,864,9),a.v('oro',.35),{luce:[2.5,2.5]}))+vol(rr(612,800,660,24,10),a.v('legno',.5),{luce:[0,8]})+gatto,
    {d:tr('M14 8C10 40 40 56 34 88',a.v('pietra',.2)[1],19)+tr('M12 7C8 39 38 55 32 87',a.v('pietra',.2)[0],12),box:[0,0,50,100],perno:[14,8],x:902,y:786,k:1,moto:'dondola',dura:6,quanto:7},
    {d:tr('M70 -400V20',a.riga,7)+vol('M6 104Q14 22 70 22Q126 22 134 104Z',a.v('menta',.42),{luce:[10,8]})+vol(rr(0,96,140,16,8),a.v('menta',.42),{luce:[4,5]})+vol('M44 112H96Q94 136 70 136Q46 136 44 112Z',a.v('luce',.2),{luce:[6,6]}),box:[0,0,140,140],perno:[70,-400],x:470,y:340,k:.92,fuori:[8,410,8,8],moto:'dondola',dura:7,quanto:1.3}]};

/* l'ufficio al terzo piano: la vetrata sulla città, l'ascensore, la scrivania, il pesce rosso sullo schedario */
L.ufficio=a=>{const M=k=>a.tre(k),LG=a.v('legno',.36),B=a.v('avorio',.4),W=[mesci(a.lume,a.muro,.15),mesci(a.muro,a.tinta,.55)],V=q=>a.v('verde',q),C1=mesci(a.lume,a.tinta,.45),C2=mesci(a.tinta,a.muro,.4);
  const casa=(x,y,w,k,fin,o=1)=>vol(rr(x,y,w,900-y,10),[k,mesci(k,a.tinta,.7)],{luce:[w*.13,0]})+(fin?R(Math.floor((800-y)/46),j=>R(2,i=>p(rr(x+w*.17+i*w*.36,y+20+j*46,w*.22,24,4),(i*3+j*2+x)%5<2?a.v('luce',.45)[0]:a.lume,o))):'');
  const pesce={d:vol('M14 14C24 2 44 2 52 14C44 26 24 26 14 14Z',a.v('arancio',.12),{luce:[2,4]})+vol(tondo([[18,14],[2,3],[5,14],[2,25]],3),a.v('arancio',.12),{luce:[2,2]})+ell([43,12,2.4],a.m('notte',.1)),box:[0,0,54,28],x:546,y:706,k:.8,moto:'scorre',dura:9,quanto:22};
  return[tutto(C1)+p(rr(580,390,640,420,4),mesci(a.lume,a.muro,.35)),
    nuvola(a,690,392,.72,46,16),
    [[742,600,72],[900,560,92],[1066,610,80],[1150,560,80]].map(([x,y,w])=>casa(x,y,w,mesci(C1,a.tinta,.3))).join('')+
    casa(700,706,92,mesci(a.v('lilla',.5)[0],a.muro,.2),1,.8)+casa(822,660,98,C2,1,.8)+tr('M871 660V622',a.tinta,6)+casa(990,690,86,mesci(a.v('menta',.6)[0],a.muro,.35),1,.8)+casa(1110,650,100,C2,1,.8)+
    // la parete intorno alla vetrata
    ret(0,0,1200,384,a.muro)+ret(0,380,574,460,a.muro)+ret(0,808,1200,60,a.muro)+
    p(rr(560,360,700,26,10),W[0])+R(4,i=>vol(rr(560+i*212,372,24,448,8),W,{luce:[8,0]}))+vol(rr(536,802,720,28,11),W,{luce:[0,9]})+
    // l'ascensore
    vol(rr(110,462,244,430,20),[mesci(a.tinta,a.muro,.6),mesci(a.tinta,a.lontano,.3)],{luce:[8,8]})+vol(rr(140,494,184,400,8),W,{luce:[-8,-8]})+vol(rr(150,502,80,392,5),[mesci(a.lume,a.muro,.45),mesci(a.muro,a.tinta,.5)],{luce:[9,0]})+vol(rr(234,502,80,392,5),[mesci(a.lume,a.muro,.45),mesci(a.muro,a.tinta,.5)],{luce:[9,0]})+
    vol(rr(376,660,34,72,12),W,{luce:[4,5]})+ell([393,682,8],a.v('oro',.3)[0])+ell([393,708,8],a.lontano)+
    vol('M182 448A50 46 0 0 1 282 448Z',W,{luce:[4,5]})+tr('M232 442L256 420',a.v('corallo',.35)[0],7)+
    zoccolo(850,36,a.lontano,a.lume,a.riga)+vol(rr(110,840,40,54,4),[mesci(a.tinta,a.muro,.6),mesci(a.tinta,a.lontano,.3)],{luce:[8,0]})+vol(rr(314,840,40,54,4),[mesci(a.tinta,a.muro,.6),mesci(a.tinta,a.lontano,.3)],{luce:[8,0]})+ret(150,834,164,50,mesci(a.lume,a.muro,.45))+ret(221,834,11,50,mesci(a.muro,a.tinta,.5))+ret(303,834,11,50,mesci(a.muro,a.tinta,.5))+
    ret(0,884,1200,316,a.suolo)+scacchi(520,884,640,270,3,a.medio,.45)+p('M560 1200L690 888H900L850 1200ZM930 1200L950 888H1130L1200 1200Z',a.lume,.35)+
    // il tappeto
    vol(el(980,1020,330,84),a.v('corallo',.74),{luce:[0,9]})+vol(el(980,1016,262,60),a.v('crema',.66),{luce:[0,-4]})+
    pianta(408,950,1.2,V(.4),B)+
    // lo schedario con la boccia del pesce
    g('translate(-66 0)',vol(rr(560,756,132,186,12),M(a.medio),{luce:[10,8]})+R(3,i=>vol(rr(574,770+i*56,104,48,7),M(a.lontano),{luce:[4,4]})+vol(rr(610,786+i*56,32,10,5),W,{luce:[2,3]}))+
    ell([626,718,44],W[0],.9)+dentro(el(626,718,40),ret(580,706,100,60,a.v('mare',.55)[2]))),
    pesce,
    g('translate(-66 0)',tr('M598 694Q606 684 618 681','#ffffff',6,.9)+vol(rr(598,674,56,11,5.5),W,{luce:[2,3]})+p(rr(604,752,44,10,5),W[1]))+
    // la scrivania con la lampada, i fogli e la tazza
    vol(rr(1010,830,26,130,8),LG,{luce:[9,0]})+vol(rr(772,850,150,112,10),LG,{luce:[9,7]})+vol(rr(788,866,118,36,7),a.v('legno',.46),{luce:[4,4]})+vol(rr(788,910,118,36,7),a.v('legno',.46),{luce:[4,4]})+[884,928].map(y=>ell([847,y,6],a.v('oro',.2)[0])).join('')+vol(rr(744,828,520,28,11),a.v('legno',.28),{luce:[0,10]})+
    vol(rr(770,816,74,14,7),a.v('corallo',.35),{luce:[3,5]})+tr('M806 816L784 752L846 706',a.v('corallo',.35)[1],11)+tr('M804 815L782 751L844 705',a.v('corallo',.35)[0],6)+g('translate(850 706) rotate(38)',vol(el(0,24,15),a.v('luce',.15),{luce:[4,3]}),vol('M-34 26Q-30 -14 0 -14Q30 -14 34 26Z',a.v('corallo',.35),{luce:[7,6]}))+
    vol(rr(944,814,120,15,4),W,{luce:[0,5]})+vol(rr(952,801,108,14,4),W,{luce:[0,5]})+tr('M1138 792q18 0 18 12t-18 12',a.v('menta',.5)[1],7)+vol(rr(1096,780,42,48,9),a.v('menta',.5),{luce:[7,5]})]};

/* il ponte in costruzione visto dalla riva: manca un pezzo solo, e la gru lo tiene pronto */
L.ponte=a=>{const V=q=>a.v('verde',q),PI=a.v('avorio',.42),LG=a.v('legno',.5),C=a.v('corallo',.5),GI=['#FBDD94','#EFCB88'],Aq=a.v('mare',.52),luce=(x,y,w)=>rr(x,y,w,9,4.5);
  const pila=x=>vol(rr(x-24,744,48,122,8),PI,{luce:[14,0]})+vol(rr(x-34,840,68,30,11),PI,{luce:[8,7]});
  const parapetto=(x,w)=>tr(`M${x+10} 704H${x+w-10}`,C[1],11)+R(Math.floor(w/44)+1,i=>tr(`M${x+10+i*44} 706V728`,C[1],8))+tr(`M${x+9} 701H${x+w-11}`,C[0],7);
  const barca={d:vol(tondo([[80,8],[80,104],[18,104]],[6,6,10]),a.v('bianco',.12),{luce:[5,5]})+vol(tondo([[92,30],[92,104],[136,104]],[6,6,8]),a.v('oro',.2),{luce:[4,4]})+tr('M86 4V116',a.v('legno',.2)[1],7)+vol('M6 114H152Q148 152 116 152H42Q12 152 6 114Z',a.v('corallo',.2),{luce:[5,9]}),box:[0,0,158,156],x:632,y:800,k:.8,moto:'galleggia',dura:6,quanto:3};
  const papera={d:vol('M4 34Q14 40 26 34Q30 24 44 26Q64 22 72 38Q74 58 48 58H30Q8 58 4 34Z',a.v('bianco',.08),{luce:[4,6]})+vol(el(64,20,16),a.v('bianco',.08),{luce:[4,4]})+vol(rr(76,18,20,11,5),a.v('oro',.1),{luce:[2,3]})+ell([68,16,3],a.m('notte',.1)),box:[0,0,98,60],x:300,y:868,k:.62,moto:'scorre',dura:22,quanto:46};
  return[tutto(mesci(a.muro,a.tinta,.4))+sole(a,1050,452,56),nuvola(a,560,392,.74,50,14)
    ,colle([[-40,744],[130,676],[330,712],[540,664],[760,706],[980,650],[1240,700]],V(.75),1240,15)+colle([[-40,776],[190,732],[420,760],[620,772],[820,770],[1240,752]],V(.5),1240,15)+[[392,772,58],[424,776,76],[458,780,54]].map(([x,y,h])=>cipresso(x,y,h,V(.46))).join('')+albero(150,756,62,V(.5))+
    // l'acqua
    ret(0,790,1200,410,Aq[0])+ret(0,790,1200,12,Aq[1],.6)+p([[40,836,120],[230,872,90],[420,826,150],[960,888,120],[60,930,170],[520,948,110],[820,930,90],[1040,960,140],[330,986,120]].map(q=>luce(...q)).join(''),Aq[2],.8)+
    // il ponte: la spalla a sinistra, il pezzo che manca, il resto a destra
    vol('M300 862Q320 842 380 828Q440 796 560 800Q640 806 660 850Q664 866 640 866H316Q296 868 300 862Z',V(.44),{luce:[4,10]})+vol(rr(508,728,78,112,8),PI,{luce:[16,0]})+pila(790)+pila(970)+pila(1150)+
    vol(`M760 726H1260V776H1240Q1226 776 1222 790Q1200 776 1178 790Q1170 776 1150 776Q1130 776 1122 790A62 62 0 0 0 998 790Q990 776 970 776Q950 776 942 790A62 62 0 0 0 818 790Q810 776 790 776H760Z`,PI,{luce:[0,10]})+vol(rr(480,726,122,30,6),PI,{luce:[0,9]})+parapetto(480,112)+parapetto(800,440)+
    p([[770,874,70],[948,872,60],[1126,874,70]].map(q=>luce(...q)).join(''),Aq[1],.7)+
    // l'impalcatura e la gru
    tr('M748 692V856M832 692V856M748 720H832M748 790H832M750 786L830 724',LG[1],9)+tr('M746 692V856M830 692V856',LG[0],4)+vol(rr(736,712,108,13,6),LG,{luce:[0,4]})+vol(rr(736,784,108,13,6),LG,{luce:[0,4]})+
    g('translate(0 64)',tr('M910 638V590M944 638V590M910 636L944 598',GI[1],7)+vol(rr(900,556,54,46,9),a.v('oro',.36),{luce:[6,6]})+vol(rr(908,564,24,20,5),a.v('vetro',.3),{luce:[3,3]})+tr('M660 548H1040',GI[1],13)+tr('M660 545H1040',GI[0],7)+tr('M926 512L690 545M926 512L1030 545M926 512V548',GI[1],5)+vol(rr(1004,548,44,40,7),a.v('pietra',.4),{luce:[5,5]})),
    {d:tr('M60 0V40M60 40L14 72M60 40L106 72',a.v('notte',.6)[1],5)+vol(rr(0,70,120,32,6),PI,{luce:[0,9]})+vol(el(60,40,9),a.v('oro',.3),{luce:[2,2]}),box:[0,0,120,104],perno:[60,0],x:622,y:614,k:.92,moto:'dondola',dura:7,quanto:2.4},
    barca,papera,
    // la riva: erba, canne, fiori
    colle([[-40,1010],[190,972],[470,1012],[760,1040],[1000,1008],[1240,950]],V(.26),1240,22)+
    [[1130,1010,150],[1166,1000,190],[1098,1022,110],[40,1010,120],[74,1020,86]].map(([x,y,h],i)=>tr(`M${x} ${y}Q${x+4} ${y-h*.6} ${x+(i%2?-8:10)} ${y-h}`,V(.2)[1],7)+vol(rr(x+(i%2?-17:1),y-h-34,18,46,9),a.v('legno',.25),{luce:[4,3]})).join('')+
    [[250,1024],[690,1090],[1000,1070],[120,1100]].map(([x,y])=>ciuffo(x,y,1.5,V(.12))).join('')+[[176,1050,'#FFCF3F'],[1172,1072,'#FF9DC0'],[1080,1104,'#FFCF3F']].map(([x,y,k])=>tr(`M${x} ${y}v28`,V(.1)[1],5)+fiore(x,y,a.m(k,.12),13)).join('')]};

/* la casa nuova: scatoloni, una parete dipinta a metà, il cuore provato con il pennello */
L.casa=a=>{const LG=a.v('legno',.5),CA=a.v('iuta',.34),B=a.v('avorio',.4),V=q=>a.v('verde',q),W=a.tre(a.lume),TI=mesci(a.tinta,a.muro,.12);
  const scatola=(x,y,w,h,ap)=>(ap?vol(tondo([[x+4,y+4],[x-30,y-34],[x+w*.36,y-30],[x+w*.5,y+4]],6),CA,{luce:[-4,-6]})+vol(tondo([[x+w-4,y+4],[x+w+30,y-30],[x+w*.68,y-36],[x+w*.5,y+4]],6),CA,{luce:[4,6]}):'')+vol(rr(x,y,w,h,8),CA,{luce:[w*.09,h*.06]})+(ap?'':p(`M${f(x+w*.42)} ${y}H${f(x+w*.58)}V${f(y+h*.34)}H${f(x+w*.42)}Z`,a.v('iuta',.1)[1],.75))+tr(`M${f(x+w*.14)} ${f(y+h*.8)}h${f(w*.2)}`,CA[1],7);
  const latta=(x,y,k,s=1)=>g(`translate(${x} ${y}) scale(${s})`,tr('M-28 -50Q0 -96 28 -50',a.v('acciaio',.35)[1],5),vol(rr(-32,-56,64,56,9),a.v('acciaio',.35),{luce:[11,0]}),vol(rr(-37,-64,74,17,8.5),a.v('acciaio',.35),{luce:[4,5]}),p('M-31 -60H31Q34 -50 26 -48Q18 -48 18 -38Q18 -26 9 -26Q0 -26 0 -38Q0 -48 -10 -48H-24Q-34 -50 -31 -60Z',k[0]));
  const vern=a.v('corallo',.45);
  return[tutto(a.muro)+
    // la vernice fresca, a rullate
    p('M604 -20H1240V860H648V640Q648 622 632 622Q616 622 616 604V470Q616 452 604 452Z',TI)+p(rr(548,-20,60,700,18)+rr(1000,-20,300,900,0),TI)+p(rr(560,-20,22,640,11)+rr(700,-20,26,880,0)+rr(820,-20,26,880,0),mesci(TI,a.muro,.3),.8)+
    // la finestra senza tende
    p(rr(872,438,300,336,18),mesci(TI,a.riga,.35))+vol(rr(860,424,300,336,18),W,{luce:[7,7]})+dentro(rr(886,450,248,284,8),ret(880,440,270,300,a.v('vetro',.3)[0]),vol(nube(900,560,.5),[W[0],a.muro],{luce:[3,6]}),colle([[870,690],[960,650],[1060,684],[1150,640]],V(.5),760,12),colle([[870,726],[980,712],[1150,690]],V(.38),760,10))+tr('M1010 450V734M886 592H1134',W[0],15)+vol(rr(840,752,340,26,10),W,{luce:[0,9]})+
    // il cuore di prova
    p('M518 806C470 772 462 730 488 718C506 712 516 726 519 738C526 722 544 712 560 724C582 744 560 780 518 806Z',TI)+
    zoccolo(838,46,a.lontano,a.lume,a.riga)+ret(0,884,1200,316,a.suolo)+R(13,i=>tr(`M${600+(i-6)*110} 890L${600+(i-6)*300} 1210`,a.riga,6,.45))+
    // il telo sotto la scala, la scala, le latte
    p('M540 952Q600 926 700 934Q800 922 868 950Q884 1000 830 1010Q760 1000 700 1018Q600 1004 536 1008Q520 980 540 952Z',a.lume,.9)+
    tr('M812 962L746 734',LG[1],13)+tr('M646 962L698 734',LG[1],15)+tr('M730 734L758 962',LG[1],15)+tr('M643 960L695 734M727 734L755 960',LG[0],8)+R(4,i=>tr(`M${686-i*12} ${784+i*50}H${736+i*6}`,LG[1],14)+tr(`M${686-i*12} ${781+i*50}H${735+i*6}`,LG[0],7))+vol(rr(674,720,100,22,10),LG,{luce:[0,8]})+latta(724,722,vern,.86)+
    latta(840,1000,vern,.86)+
    // gli scatoloni
    scatola(-30,800,176,150)+scatola(34,716,120,90)+scatola(160,850,150,116,1)+
    pianta(1150,900,1.1,V(.3),B)+scatola(1064,850,200,140,1),
    {d:tr('M50 -440V8',a.riga,7)+vol(rr(33,2,34,34,8),a.v('acciaio',.35),{luce:[8,4]})+ell([50,66,52],a.v('luce',.3)[2],.4)+vol('M34 34H66Q66 42 74 50A32 32 0 1 1 26 50Q34 42 34 34Z',a.v('luce',.16),{luce:[6,6],lampo:[38,56,7,4,-28]}),box:[-4,0,108,120],perno:[50,-400],x:440,y:366,k:.9,fuori:[8,450,8,8],moto:'dondola',dura:6,quanto:1.8}]};

/* la notte del faro: mare mosso, luna tra le nuvole, il porto lontano. Il faro grande lo mette l'app, sullo scoglio */
L.faro=a=>{const LU=lucina(a,'#FFD98A',.08),RO=a.v('lilla',.72),RF=a.v('lilla',.9),mare=[.7,.56,.44].map(q=>a.v('mare',q));
  // un'onda mossa: conche larghe, punte alte, la schiuma su qualche punta
  const onda=(y,passo,alta,k,cr,dura,quanto,x=0)=>{const n=Math.ceil(1640/passo),d=`M-20 30`+`q${passo*.5} ${alta*2} ${passo} 0`.repeat(n);return{d:p(d+'V460H-20Z',k)+tr(d,cr,13)+R(n,i=>i%2?'':ell([-20+i*passo-15,33,9],cr)+ell([-20+i*passo+1,25,13],cr)+ell([-20+i*passo+18,34,8],cr))+p(R(7,i=>rr(1130+(i*53)%170-i*3,66+(i%3)*22,46+(i%3)*22,8,4)),mesci(LU[0],a.tinta,.5)),box:[0,0,1600,400],fuori:[8,8,8,70],x:-200+x,y:y-30,k:1,moto:'scorre',dura,quanto}};
  const casetta=(x,y,w,h,t)=>vol(rr(x,y-h,w,h+20,3),a.tre(a.vicino),{luce:[8,0]})+vol(tondo([[x-6,y-h+2],[x+w/2,y-h-w*.5],[x+w+6,y-h+2]],4),buio(t,.36,.55),{luce:[3,4]});
  return[tutto(a.muro)+R(16,i=>ell([(i*197+60)%1180,30+(i*137)%520,i%4?3:5],a.lume,i%3?.55:.9))+
    [[92,440,17],[420,372,13],[742,452,18],[880,366,14]].map(([x,y,r])=>p(tondo([[x,y-r],[x+r*.26,y-r*.26],[x+r,y],[x+r*.26,y+r*.26],[x,y+r],[x-r*.26,y+r*.26],[x-r,y],[x-r*.26,y-r*.26]],r*.14),LU[0],.75)).join('')+
    g('translate(1142 488)',ell([0,0,112],a.lontano),ell([0,0,84],a.medio,.7),vol(el(0,0,56),['#FFEDB0','#D9BE8C','#FFF8DC'],{luce:[7,7]}),ell([-14,-22,10],'#D9BE8C',.5),ell([18,10,14],'#D9BE8C',.5),ell([18,-28,6],'#D9BE8C',.5)),
    nuvola(a,1010,446,.8,46,9),vol(nube(300,440,.62),a.tre(a.medio),{luce:[3,9]})+vol(nube(560,400,.4),a.tre(a.medio),{luce:[2,6]}),
    // un banco di nuvole basso e il porto lontano con le sue luci
    [[-70,800,1.7],[250,800,1.25],[520,800,.8]].map(([x,y,q])=>vol(nube(x,y,q),[mesci(a.muro,a.lontano,.7),a.muro],{luce:[-5*q,-9*q]})).join('')+
    colle([[640,790],[760,728],[900,708],[1040,722],[1240,690]],a.tre(a.lontano),830,9)+casetta(800,744,44,34,'corallo')+casetta(862,740,52,48,'azzurro')+casetta(930,742,42,30,'corallo')+casetta(1000,740,54,44,'viola')+casetta(1074,738,42,56,'corallo')+casetta(1130,738,54,36,'azzurro')+[[812,722],[838,722],[876,704],[892,704],[944,722],[1014,708],[1034,708],[1086,694],[1086,716],[1146,714],[1164,714]].map(([x,y])=>p(rr(x,y,11,14,3),LU[0],.95)).join('')+
      vol(rr(760,744,500,30,8),a.tre(a.medio),{luce:[0,8]})+R(6,i=>tr(`M${790+i*76} 744V722`,a.medio,5)+ell([790+i*76,718,7],LU[0]))+
    // il mare: la fascia ferma in fondo e due onde che vanno e vengono
      p(onde(-20,1240,772,120,8,1240),mare[0][2])+g('translate(4 10)',p(onde(-30,1240,772,120,8,1240),mare[0][0]))+p(R(6,i=>rr(780+i*76,794+(i%2)*10,24,7,3.5))+rr(1060,806,120,8,4),mesci(LU[0],a.tinta,.35)),
    {d:R(6,i=>ell([20+i*76,20,16],LU[0],.3)),box:[0,0,420,40],x:770,y:698,k:1,moto:'pulsa',dura:7},
    onda(838,148,17,mare[1][0],mare[1][2],13,1.4),
    // gli scogli in acqua
    roccia(tondo([[-40,1100],[-40,742],[30,724],[74,770],[132,784],[158,846],[214,880],[250,1100]],[0,20,26,20,26,24,30,0]),RF,-7,14)+tr('M36 800L64 852M118 850L140 904',RF[1],8)+
      roccia(tondo([[1070,1100],[1092,926],[1130,900],[1150,846],[1240,826],[1240,1100]],[0,24,24,24,10,0]),RF,5,14)+roccia(tondo([[690,980],[716,908],[776,892],[816,980]],[4,22,22,4]),RF)+
      // il gabbiano che dorme in piedi
      tr('M742 898V882M754 898V882',buio('arancio',.55)[0],5)+vol('M708 862Q722 842 748 846Q776 848 776 866Q774 888 748 888Q722 888 708 862Z',lucina(a,'#ffffff',.26),{luce:[4,6]})+vol(el(766,840,16),lucina(a,'#ffffff',.26),{luce:[4,4]})+tr('M760 840q5 5 10 0',a.m('notte',.1),3.5)+p(tondo([[780,836],[796,842],[780,848]],2),buio('arancio',.6)[0]),
    onda(926,196,24,mare[2][0],mare[2][2],10,2,-60),
    // lo scoglio davanti, dove poggiano il faro, gli oggetti e Rally
    p('M-20 970Q90 940 190 984Q420 980 640 996Q860 982 1040 1002Q1130 956 1240 946V1060H-20Z',mare[2][2],.55)+roccia(tondo([[-60,1300],[-60,960],[90,972],[180,1010],[420,1000],[640,1022],[860,1010],[1040,1030],[1120,986],[1260,972],[1260,1300]],[0,30,40,40,60,60,60,40,40,30,0]),RO,0,16)+
      tr('M250 1062H350M560 1090H700M820 1064H900M80 1050H140M1090 1080H1160M380 1130H470',RO[1],8,.8)]};

/* la balera: la palla di specchi, i fasci di luce piatti, la pista a riquadri, il giradischi che suona */
L.balera=a=>{const X=1064,Y=744,Q=102,LU=lucina(a,'#FFE27A'),G=a.tre(a.medio),RO=buio('#E264B4',.4,.72),PE=buio('#D98A9A',.36,.75),ME=buio('#4CCBD8',.42,.8);
  // gli specchietti: file che si stringono verso i poli, tre tinte
  const spec=[[],[],[]];for(let j=-4;j<=4;j++){const y=j*22.5,m=Math.sqrt(Math.max(0,Q*Q-y*y)),n=Math.max(3,Math.round(m/12));for(let i=0;i<n;i++){const u=-Math.PI/2+i*Math.PI/n,v=u+Math.PI/n,x0=Math.sin(u)*m,w=Math.sin(v)*m-x0;if(w>7)spec[(i*3+j*j*5+40)%8<2?2:x0+y*1.1<-6?0:1].push(rr(x0+2,y-9.4,w-4,18.8,4))}}
  const palla=g(`translate(${X} ${Y})`,vol(el(0,0,Q),[lucina(a,T.viola[0],.45)[0],lucina(a,T.viola[1],.4)[0]],{luce:[14,14]}),dentro(el(0,0,Q-4),p(spec[0].join(''),lucina(a,T.lilla[0],.12)[0]),p(spec[1].join(''),lucina(a,T.lilla[1],.22)[0]),p(spec[2].join(''),lucina(a,'#BFF3FF',.08)[0])));
  const fascio=(x0,y0,x1,y1)=>p(`M${X} ${Y}L${x0} ${y0}L${x1} ${y1}Z`,a.lume,.2),P=piano(560,600,230),mat=(i,j)=>{const s=(640/324-1)/4,z=1+j*s,u=z+s;return`M${P(i,z)}L${P(i+1,z)}L${P(i+1,u)}L${P(i,u)}Z`};
  const festone=(x0,x1,y,giu)=>{const n=Math.round((x1-x0)/62),c=t=>[x0+(x1-x0)*t,y+giu*4*t*(1-t)];return tr(curva([...Array(9)].map((_,i)=>c(i/8))),a.vicino,5)+R(n,i=>{const[x,w]=c((i+.5)/n);return vol(el(x,w+17,12),lucina(a,T[['luce','rosa','azzurro'][i%3]][0],.12),{luce:[3,3]})+p(rr(x-6,w-1,12,10,3),a.vicino)})};
  const cassa=vol(rr(410,700,136,228,16),G,{luce:[9,9]})+vol(el(478,756,30),a.tre(a.riga),{luce:[-5,-5]})+vol(el(478,756,12),ME,{luce:[4,4]})+vol(el(478,854,48),a.tre(a.riga),{luce:[-6,-6]})+vol(el(478,854,20),RO,{luce:[5,5]});
  return[tutto(a.muro)+fascio(-60,250,-60,470)+fascio(-60,700,120,900)+fascio(420,900,680,900)+fascio(620,-20,860,-20)+fascio(1240,250,1240,440)+
      tr(`M${X} -20V${Y-Q}`,a.vicino,8)+festone(-40,470,352,74)+festone(470,900,352,56)+festone(900,1240,352,60)+
      ret(0,884,1200,316,a.suolo)+ret(0,878,1200,12,a.riga)+scacchi(560,884,600,230,4,a.vicino,.5),
    // le mattonelle che si accendono e i riflessi sul muro
    {d:[[-3,1,'rosa'],[1,2,'azzurro'],[3,0,'luce'],[-1,3,'azzurro'],[4,2,'rosa'],[-5,2,'azzurro'],[0,0,'rosa'],[2,3,'rosa']].map(([i,j,k])=>p(mat(i,j),mesci(T[k][0],a.tinta,.58),.85)).join(''),box:[0,0,1200,1200],x:0,y:0,k:1,moto:'pulsa',dura:6},
    {d:[[640,470],[760,656],[820,430],[600,740],[900,820],[900,600],[60,480],[230,500],[380,690],[560,640],[330,470],[1160,560]].map(([x,y],i)=>g(`translate(${x} ${y}) rotate(${(i*37)%60-30})`,p(rr(-13,-10,26,20,6),a.lume,.5))).join(''),box:[0,0,1200,1200],x:0,y:0,k:1,moto:'pulsa',dura:9},
    // la tenda sul bordo destro, il divanetto, la cassa
    R(3,i=>vol(rr(1206-i*32,-40,60,932-i*3,18),RO,{luce:[14,0]}))+
    vol(rr(-60,742,390,130,34),[RO[1],ombra(RO[1],.5)],{luce:[8,9]})+R(3,i=>ell([40+i*96,790,7],RO[0]))+vol(rr(-60,812,410,78,26),RO,{luce:[8,10]})+R(2,i=>vol(rr(30+i*250,884,18,26,6),PE,{luce:[5,0]}))+cassa+
    vol(rr(X-20,Y-Q-14,40,22,7),a.tre(a.vicino),{luce:[5,5]})+palla+
    // il mobiletto con il giradischi
    vol(rr(620,930,20,24,6),PE,{luce:[6,0]})+vol(rr(796,930,20,24,6),PE,{luce:[6,0]})+vol(rr(600,816,236,122,14),PE,{luce:[10,9]})+vol(rr(618,834,92,84,9),[lampo(PE[0]),PE[0]],{luce:[5,5]})+vol(rr(724,834,92,84,9),[lampo(PE[0]),PE[0]],{luce:[5,5]})+ell([699,876,7],LU[0])+ell([735,876,7],LU[0])+
    vol(rr(636,692,168,108,16),ME,{luce:[7,7]})+p(rr(654,708,126,60,8),ME[1])+vol(tondo([[640,766],[800,766],[824,806],[616,806]],8),lucina(a,T.avorio[0],.34),{luce:[0,5]})+vol(rr(614,798,212,26,10),ME,{luce:[6,6]})+vol(el(706,786,66,15),['#241650','#160C38'],{luce:[0,3]})+ell([706,784,23,6.5],lucina(a,T.corallo[0],.1)[0])+ell([706,784,4,1.8],LU[0])+tr('M798 778L766 775L744 785',lucina(a,'#ffffff',.1)[0],6),
    // la nota che sale e il luccichio della palla
    {d:vol(el(16,62,15,11)+el(62,52,15,11)+'M24 14L77 2V52H68V22L31 30V62H24Z',lucina(a,'#FFE27A',.42),{luce:[3,3]}),box:[0,0,80,76],x:680,y:592,k:.86,moto:'galleggia',dura:6,quanto:9},
    {d:[[1022,692,32],[1116,784,20],[1090,666,14]].map(([x,y,r])=>p(tondo([[x,y-r],[x+r*.24,y-r*.24],[x+r,y],[x+r*.24,y+r*.24],[x,y+r],[x-r*.24,y+r*.24],[x-r,y],[x-r*.24,y-r*.24]],r*.12),'#FFF8E0')).join(''),box:[960,620,220,220],x:0,y:0,k:1,moto:'pulsa',dura:6}]};
