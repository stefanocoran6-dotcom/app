// Gli sfondi, seconda parte: gli interni e la città. Quadro 1200x1200, appoggiato in basso. a = i colori del posto (vedi aria() in mano.js).
import {T,R,rr,el,arco,tondo,curva,onde,nube,p,tr,ell,g,dentro,vol,su,fino,tinta,moneta,cespuglio,albero,cipresso,ciuffo,colle,fiore,foglia,vaso,fumo,comignolo,finestra,porta,lampione,bandierina,tegole,mesci,lch,daLch} from './mano.js';
export const L={};

// il caveau della banca: è quello del modello scelto. Tutto lilla, tre toni vicini: gli oggetti e Rally staccano da soli
L.banca=()=>{const X=1130,Y=655,muro='#E4DAFF',m2='#DACDFF';
 const cerchi=(r,t,l)=>vol(el(X,Y,r),t,{luce:l||[X-r*.05,Y-r*.06,r*.965,r*.95]});
 const V1=['#CDBCFB','#B49EF1','#E3D8FF'],V2=['#DCD0FF','#BFABF6','#EFE8FF'],V3=['#C7B4FA','#AB93EC','#E3D8FF'],O=['#FFE7AE','#EBC67F','#FFF6DC'],R=['#F1EAFF','#B7A1F2','#FFFFFF'];
 const bull=[...Array(18)].map((_,i)=>{const a=(i+.5)/18*Math.PI*2,x=X+318*Math.cos(a),y=Y+318*Math.sin(a);return ell([x+3,y+3,15],'#A58CE8',.55)+vol(el(x,y,14),O,{luce:[3.4,3.4]})}).join('');
 const den=[...Array(10)].map((_,i)=>g(`rotate(${i*36+9} ${X} ${Y})`,vol(rr(X-19,Y-246,38,54,12),V1,{luce:[5,5]}))).join('');
 const raggi=[...Array(5)].map((_,i)=>g(`rotate(${i*72-18} ${X} ${Y})`,p(rr(X-9,Y-128,18,120,9),R[1]),p(rr(X-9,Y-128,11,120,5.5),R[0]),vol(el(X,Y-132,19),R,{luce:[4,4],lampo:[X-6,Y-139,6,3.4,-28]}))).join('');
 const righe=[...Array(9)].map((_,i)=>{const x=600+(i-4)*150,b=600+(i-4)*400;return `<path d="M${x} 880L${b} 1210" stroke="#B9A4F3" stroke-width="7" fill="none"/>`}).join('');
 const luce=(x)=>p(`M${x} 330L${x+120} 392V742L${x} 680Z`,'#F1EBFF');
 return[`<rect width="1200" height="1200" fill="${muro}"/>`+
  // finestra di sole sul muro, larga e tenue
  luce(120)+luce(270)+
  // zoccolo
  `<rect y="800" width="1200" height="84" fill="#C3AFF8"/><rect y="800" width="1200" height="66" fill="#D0C0FC"/><rect y="786" width="1200" height="24" rx="12" fill="#EDE5FF"/><rect y="804" width="1200" height="8" fill="#B29CF0"/>`+
  // pavimento
  `<rect y="880" width="1200" height="320" fill="#CBB9FB"/><g opacity=".75">${righe}${[912,966,1048,1160].map((y,i)=>`<path d="M0 ${y}H1200" stroke="#B9A4F3" stroke-width="${5+i}"/>`).join('')}</g><rect y="878" width="1200" height="10" fill="#A48BE6"/>`+
  p('M330 1200L520 892H800L700 1200Z','#DDD0FF',.7)+
  // colonna a sinistra
  g('translate(-70 0)',vol(rr(-10,-40,130,930,10),V2,{luce:[28,0]}),vol(rr(-30,786,172,104,24),V1,{luce:[15,13]}))+
  // il caveau
  ell([X+14,Y+20,372],'#C3AFF8',.7)+cerchi(364,V1)+cerchi(280,V2)+bull+den+cerchi(178,V3)+
  g(`translate(8 12)`,`<circle cx="${X}" cy="${Y}" r="96" fill="none" stroke="#A58CE8" stroke-width="22" opacity=".6"/>`)+raggi+`<circle cx="${X}" cy="${Y}" r="96" fill="none" stroke="${R[1]}" stroke-width="24"/><circle cx="${X-2.5}" cy="${Y-3}" r="96" fill="none" stroke="${R[0]}" stroke-width="17"/>`+vol(el(X,Y,42),R,{luce:[7,7],lampo:[X-14,Y-17,11,5,-28]})]};


/* ---- i pezzi di questi posti ---- */
// un volume piccolo o lontano: ombra e luce, due soli tracciati
const due=(d,t,dx=4,dy=3)=>p(d,t[1])+`<path d="${d}" transform="translate(${-dx} ${-dy})" fill="${t[0]}"/>`;
// un colore vero avvicinato al posto girando sul cerchio dei colori invece di passare dal grigio: il corallo resta corallo anche nella stanza menta.
// Verso un colore opposto non gira affatto (il legno su azzurro resterebbe senza meta: diventerebbe rosso o verde)
const vicino=(a,k,q,spegni)=>{const[l,c,h]=lch(T[k]?.[0]??k),[L_,C_,H]=lch(a.tinta),d=(H-h+540)%360-180;return daLch(l+(L_-l)*q*.85,(c+(C_-c)*q)*(1-q*spegni),h+Math.max(-24,Math.min(24,d*q*.4))*Math.min(1,(180-Math.abs(d))/90))};
const tenue=a=>(k,q)=>lch(T[k]?.[0]??k)[1]<.03?a.v(k,q):a.tre(vicino(a,k,q,.3));
// di notte i colori caldi restano caldi: oro, rosso e luce si spengono senza diventare oliva o marrone
const caldo=(a,k,q)=>a.tre(vicino(a,k,q,.45));
const muro=(a,k=a.muro)=>`<rect width="1200" height="1200" fill="${k}"/>`;
const banda=(y,h,k)=>`<rect y="${y}" width="1200" height="${h}" fill="${k}"/>`;
// carta da parati a righe larghe, appena più chiare del muro
const righe=(a,x0=40,passo=150,l=70)=>p(R(9,i=>`M${x0+i*passo} 0h${l}V900h${-l}Z`),mesci(a.muro,a.lume,.28));
// lo zoccolo e il pavimento di una stanza; y = dove il muro tocca terra
const terreno=(a,y=880,h=74,k=a.suolo)=>banda(y-h,h,mesci(a.lontano,a.medio,.5))+banda(y-h,h-16,a.lontano)+p(rr(-20,y-h-13,1240,22,11),a.lume)+banda(y-h+4,7,a.riga)+banda(y,1200-y,k)+banda(y-2,9,a.riga);
// assi di legno che vengono verso di noi, con qualche giunta
const assi=(a,y,k=a.riga,o=.55,giunte=[[2,.3],[4,.62],[6,.2],[7,.7],[1,.75]])=>{const X=(i,t)=>600+(i-4.5)*(170+t*230);return tr(R(10,i=>`M${f(X(i,0))} ${y+6}L${f(X(i,1))} 1210`)+giunte.map(([i,t])=>{const q=t*t*.5+t*.5,Y=y+6+q*(1204-y);return`M${f(X(i,q))} ${f(Y)}H${f(X(i+1,q))}`}).join(''),k,6,o)};
const f=x=>+x.toFixed(1);
// un'ombra morbida per terra, del colore del posto
const posa=(k,x,y,l,h)=>ell([x,y,l,h],k);
// tante finestre in tre soli pezzi: ombra, telaio, vetro
const vetri=(E,w,h,t,k,chi,tonda)=>{const F=(q,s)=>E.map(([x,y])=>tonda?arco(x+q+s,y+q+s,w-2*s,h-2*s):rr(x+q+s,y+q+s,w-2*s,h-2*s,5)).join('');return p(F(4,0),chi,.7)+p(F(0,0),t[0])+p(F(0,5),k[1])+p(E.map(([x,y])=>tonda?arco(x+5,y+5,w-14,h-14):rr(x+5,y+5,w-14,h-14,4)).join(''),k[0])};
const alb=(a,x,y,h,q)=>{const r=h*.3;return vol(rr(x-h*.05,y-h*.5,h*.1,h*.5,h*.04),a.v('legno',q),{luce:[h*.04,0]})+vol(el(x,y-h+r,r)+el(x-r*.78,y-h+r*1.62,r*.72)+el(x+r*.78,y-h+r*1.66,r*.68),a.v('verde',q),{luce:[r*.24,r*.24],lampo:[x-r*.34,y-h+r*.5,r*.34,r*.16,-28]})};
const lamp=(a,x,y,h,q,V=vol)=>{const N=a.v('notte',q),l=a.v('luce',q*.7),z=(d,t,dx,dy)=>V===vol?vol(d,t,{luce:[h*dx,h*dy]}):due(d,t,h*dx,h*dy);return z(rr(x-h*.022,y-h*.82,h*.044,h*.82,h*.02),N,.014,0)+z(rr(x-h*.07,y-h*.05,h*.14,h*.055,h*.025),N,.02,.014)+z(tondo([[x-h*.085,y-h*.95],[x+h*.085,y-h*.95],[x+h*.055,y-h*.79],[x-h*.055,y-h*.79]],h*.025),l,.03,.02)+z(tondo([[x,y-h*1.04],[x+h*.115,y-h*.93],[x-h*.115,y-h*.93]],h*.02),N,.024,.008)};
const nuvole=(a,x,y,s,dura,corsa)=>{const k=a.notte?a.vicino:mesci(a.lume,'#ffffff',.55);return{d:vol(nube(4,112,1),[k,mesci(k,a.tinta,.55),k],{luce:[4,13]}),box:[-6,6,220,112],x,y,k:s,moto:'scorre',dura,quanto:corsa}};

// il viale: tre file di palazzi, sempre più chiari in lontananza; il tram passa piano tra le case e la piazza
L.citta=a=>{const v=tenue(a),K1=mesci(a.muro,a.lontano,.58),K2=mesci(a.lontano,a.medio,.32),lum=mesci(K2,a.lume,.5);
  const lontani=[[-30,620,120],[96,668,92],[196,600,104],[308,650,130],[446,606,96],[550,636,120],[678,560,110],[796,596,96],[900,500,124],[1030,548,100],[1136,470,110]];
  const medi=[[-20,700,130],[130,726,110],[262,690,120],[404,734,126],[552,706,112],[682,650,124],[830,618,116],[968,590,126],[1112,630,130]];
  // una casa del viale: x, cima, larghezza, tinta del muro, tinta del tetto, forma del tetto, colonne e file di finestre
  const casa=(x,y,w,t,u,q,c,r)=>{const M=v(t,.72),U=v(u,.6),B=v('avorio',.5),D=rr(x,y,w,900-y,12),pw=36,ph=48,gx=(w-14-c*pw)/(c+1),E=[];for(let i=0;i<c;i++)for(let j=0;j<r;j++)E.push([x+gx+i*(pw+gx),y+36+j*76]);
    const T=q==='punta'?tondo([[x-14,y+12],[x+w/2,y-w*.44],[x+w+14,y+12]],[10,22,10]):q==='tondo'?`M${x-9} ${y+12}C${x-9} ${y-62} ${x+w*.24} ${y-70} ${x+w/2} ${y-70}S${x+w+9} ${y-62} ${x+w+9} ${y+12}Z`:rr(x-10,y-20,w+20,34,13);
    return vol(D,M,{luce:[14,0],poi:p(rr(x,y,w,24,0),M[1])})+(q==='punta'?due(rr(x+w*.7,y-w*.4,24,54,6),v('mattone',.6),7,0):'')+vol(T,U,{luce:[11,8]})+vetri(E,pw,ph,B,v('luce',.5),M[1],q==='tondo')};
  const case_=casa(-60,700,170,'corallo','azzurro','piatto',2,2)+casa(122,746,158,'avorio','corallo','punta',2,1)+casa(292,722,162,'viola','azzurro','tondo',2,2)+casa(466,752,166,'avorio','corallo','piatto',3,1)+
    casa(644,692,162,'corallo','azzurro','piatto',2,2)+casa(818,740,156,'avorio','corallo','punta',2,1)+casa(986,668,176,'viola','corallo','tondo',2,2)+casa(1176,700,120,'avorio','azzurro','piatto',2,2);
  // la siepe a gobbe che chiude il marciapiede: dietro gli oggetti resta una fascia calma
  const SI=v('verde',.56),siepe=onde(-30,1240,858,86,24,900);
  const PZ=v('avorio',.52),C=v('corallo',.3),B=v('bianco',.14),G=v('vetro',.16),N=v('notte',.3);
  const tram=tr('M118 26L138 6L164 26M112 4H166',N[0],6)+vol(rr(84,20,96,16,8),N,{luce:[3,5]})+R(4,i=>vol(el(46+i*24+(i>1?84:0),134,13),N,{luce:[4,4]}))+vol(rr(4,30,264,104,24),C,{luce:[8,8],poi:p('M0 78H280V100H0Z',B[0])+p('M0 78H280V100H0Z',B[1],.35)+p('M0 78H258V95H0Z',B[0])})+
    p(R(4,i=>rr(20+i*62,44,50,38,10)),C[1])+p(R(4,i=>rr(20+i*62,46,48,34,9)),G[1])+p(R(4,i=>rr(20+i*62,46,42,28,8)),G[0])+vol(el(252,112,8),v('luce',.1),{luce:[2,2]})+vol(el(20,112,8),v('luce',.1),{luce:[2,2]});
  return[muro(a)+ell([1010,396,130],a.lume,.45)+ell([1010,396,76],a.lume,.9),nuvole(a,560,352,.66,52,16),nuvole(a,150,372,.5,60,-16),
    p(lontani.map(([x,y,w],i)=>rr(x,y,w,500,12)+(i%3===2?rr(x+w*.2,y-34,w*.6,60,10):i%3===0?rr(x+w*.44,y-46,12,60,6):'')).join(''),K1)+
    vol(medi.map(([x,y,w],i)=>rr(x,y,w,500,12)+(i%2?rr(x+w*.18,y-26,w*.44,40,8):'')).join(''),[K2,mesci(K2,a.medio,.8)],{luce:[10,0]})+p(medi.map(([x,y,w])=>R(3,i=>rr(x+18+i*((w-46)/2-3),y+22,16,22,4)+rr(x+18+i*((w-46)/2-3),y+60,16,22,4))).join(''),lum)+
    case_+p(siepe,SI[2])+`<path d="${siepe}" transform="translate(5 11)" fill="${SI[0]}"/>`+banda(884,40,PZ[1])+banda(884,8,PZ[2])+
    [[196,1.08],[812,1.14]].map(([x,s])=>alb(a,x,898,164*s,.46)).join('')+[462,980].map(x=>lamp(a,x,898,196,.54,due)).join('')+banda(918,50,a.medio)+banda(925,43,a.lontano)+tr('M-10 938H1210M-10 954H1210',a.lume,5,.75),
    {d:tram,box:[-4,-6,290,158],x:566,y:790,k:1.04,moto:'scorre',dura:26,quanto:32},
    // la piazza, chiara e libera
    banda(964,240,PZ[0])+banda(964,14,PZ[2])+banda(978,7,PZ[1])+tr(R(9,i=>`M${600+(i-4)*150} 984L${600+(i-4)*330} 1210`)+'M-10 1030H1210M-10 1108H1210',PZ[1],5,.9)+
    lamp(a,1168,1046,400,.48)+vol(el(20,1060,62,54)+el(-40,1040,60,60)+el(74,1082,34,30),v('verde',.24),{luce:[12,12]})+vol(rr(-60,1078,170,60,14),v('mattone',.34),{luce:[10,8]})]};

// la bottega: lo scaffale pieno a destra, la scala per arrivare in cima, il lume appeso
L.scaffali=a=>{const v=tenue(a),PV=v('#FFD2A6',.55),W=v('#FFD6AE',.36),W2=v('#E3A06C',.32),fon=mesci(a.muro,a.lontano,.5);
  // un barattolo con il coperchio: x,y = dove poggia; pieno = quanto è pieno
  const bar=(x,y,w,h,t,c,q=.42,pieno=.66)=>{const D=rr(x-w/2,y-h,w,h,w*.24),V=v('vetro',.5);return vol(D,V,{luce:[w*.1,0],poi:p(`M${x-w} ${y-h*pieno}H${x+w}V${y+9}H${x-w}Z`,v(t,q)[1])+p(`M${x-w} ${y-h*pieno}H${x+w*.38}V${y+9}H${x-w}Z`,v(t,q)[0])})+p(rr(x-w*.34,y-h*.86,w*.13,h*.6,w*.06),V[2],.75)+vol(rr(x-w*.44,y-h-w*.16,w*.88,w*.28,w*.1),v(c,q),{luce:[w*.07,w*.07]})};
  const libro=(x,y,w,h,t,g_=0,q=.42)=>g(`rotate(${g_} ${x+w} ${y})`,vol(rr(x,y-h,w,h,6),v(t,q),{luce:[w*.24,0]}),p(rr(x+w*.14,y-h*.82,w*.54,h*.12,3),v('crema',.4)[0]));
  const vas=(x,y,s,q)=>vol(tondo([[x-26*s,y-44*s],[x+26*s,y-44*s],[x+18*s,y],[x-18*s,y]],[4,4,9,9]),v('mattone',q),{luce:[8*s,0]})+vol(rr(x-31*s,y-54*s,62*s,16*s,7*s),v('mattone',q),{luce:[6*s,5*s]});
  const asse=y=>p(rr(744,y+16,480,20,4),mesci(a.lontano,a.medio,.6))+vol(rr(716,y,520,26,11),W,{luce:[4,9]});
  // una scaletta a libro, bassa: il titolo resta libero
  const scala=posa(PV[1],684,934,92,13)+tr('M688 700L748 926',W2[1],15)+R(3,i=>due(rr(642-i*-8,866-i*56,74-i*8,16,8),W2,2,6))+vol(tondo([[664,694],[684,694],[636,934],[614,934]],7),W2,{luce:[5,0]})+vol(tondo([[690,694],[710,694],[736,934],[714,934]],7),W2,{luce:[5,0]})+vol(rr(644,680,86,22,9),W2,{luce:[4,7]});
  const O=v('corallo',.36);
  const lume=tr('M100 0V300',W[1],7)+ell([100,398,26,20],v('luce',.05)[0])+vol('M40 392C40 330 70 296 100 296S160 330 160 392Z',O,{luce:[9,5],lampo:[74,336,8,18,28]})+vol(rr(32,382,136,20,10),O,{luce:[4,6]})+vol(rr(86,284,28,22,8),v('oro',.3),{luce:[5,4]});
  // la pianta che ricade dalla mensola: solo i tralci si muovono
  const tralcio=(x,l,k)=>tr(`M${x} 0C${x-10*k} ${l*.35} ${x+12*k} ${l*.6} ${x+4*k} ${l}`,v('verde',.3)[1],5)+R(Math.round(l/22),i=>foglia(x+(i%2?4:-2),8+i*22,30,i%2?112:-112,v('verde',.32)));
  return[muro(a)+righe(a,40,150,70)+p('M430 410H690L880 900H240Z',a.lume,.12)+terreno(a,880,74,PV[0])+assi(a,880,PV[1],.9)+
    // lo scaffale
    vol(rr(724,180,560,752,18),W,{luce:[0,0]})+`<rect x="748" y="180" width="462" height="714" fill="${fon}"/><rect x="748" y="180" width="14" height="700" fill="${mesci(fon,a.lontano,.5)}"/>`+
    bar(806,430,64,86,'sabbia','corallo',.55)+bar(884,430,56,66,'menta','oro',.55)+bar(1090,430,72,92,'corallo','menta',.55)+libro(938,430,24,92,'viola',0,.55)+libro(964,430,28,80,'mattone',0,.55)+libro(994,430,22,96,'azzurro',0,.55)+asse(428)+
    bar(810,726,80,86,'oro','corallo',.4)+libro(870,726,28,92,'viola')+libro(900,726,32,104,'corallo')+libro(934,726,24,84,'menta')+libro(966,726,28,92,'azzurro',-13)+bar(1168,726,74,84,'verde','oro',.4)+asse(724)+
    vol(rr(772,840,104,42,14),v('iuta',.34),{luce:[8,7]})+vol(el(796,834,20)+el(826,826,22)+el(854,834,20),v('corallo',.32),{luce:[6,6]})+vol(rr(766,838,116,16,8),v('iuta',.34),{luce:[5,5]})+bar(926,880,62,84,'viola','oro',.4)+bar(1004,880,72,98,'corallo','azzurro',.4)+libro(1060,880,30,100,'oro')+libro(1092,880,26,88,'viola')+bar(1168,880,72,92,'menta','corallo',.4)+asse(878)+vol(rr(716,906,540,30,8),W,{luce:[4,9]})+
    vas(1072,726,.86,.34)+vol(el(1072,662,30,24)+el(1048,672,20,17)+el(1098,672,20,17),v('verde',.3),{luce:[8,8]}),
    {d:tralcio(14,104,1)+tralcio(38,64,-1),box:[-16,-4,84,124],x:1078,y:666,k:.94,moto:'dondola',dura:7,quanto:3,perno:[24,0]},
    {d:lume,box:[20,0,160,424],x:452,y:0,k:1,moto:'dondola',dura:8,quanto:1.6,perno:[100,0]},
    scala+
    // a sinistra il sacco di farina e la cassetta, davanti il tappeto
    posa(PV[1],60,962,130,16)+vol('M-40 958C-66 880 -44 822 -8 800H70C110 826 128 890 104 946Q100 960 84 960H-26Z',v('iuta',.34),{luce:[14,8]})+vol('M-14 806C-26 776 -20 764 -8 762Q30 776 72 760C84 764 88 780 76 806Z',v('iuta',.34),{luce:[8,6]})+tr('M-14 806Q30 818 76 806',v('corallo',.34)[0],11)+tr('M44 850C58 868 62 892 58 916',v('iuta',.34)[1],7)]};

// la stanza accogliente: finestra sulle colline, tende, poltrona, lampada e il gatto che dorme sul davanzale
L.finestra=a=>{const v=tenue(a),PV=v('#FFD2A6',.5),B=v('avorio',.5),P0=v('rosino',.6),P_=[P0[0],mesci(P0[0],P0[1],.36),P0[2]],S=v('viola',.42),W=v('legno',.5);
  const vista=rr(806,408,344,330,12);
  const tenda=(s,k=[7*s,0])=>vol(s>0?'M0 0H112C116 120 98 210 50 268C86 330 96 384 92 440Q72 454 48 442Q24 454 0 442Z':'M112 0H0C-4 120 14 210 62 268C26 330 16 384 20 440Q40 454 64 442Q88 454 112 442Z',P_,{luce:k})+tr(s>0?'M34 8C36 120 32 200 22 262M72 8C74 110 62 190 38 258M26 286Q40 360 44 430':'M78 8C76 120 80 200 90 262M40 8C38 110 50 190 74 258M86 286Q72 360 68 430',P_[1],8)+vol(rr(s>0?-4:50,256,66,22,11),v('oro',.36),{luce:[4,6]});
  const G=v('arancio',.3),gatto=vol('M-70 0C-84 -44 -40 -70 6 -66C56 -62 82 -36 76 0Z',G,{luce:[8,8],lampo:[4,-52,20,6,-4]})+tr('M8 -60q-6 12 0 22M30 -56q-6 12 0 20M50 -46q-6 10 -1 17',G[1],7)+su(el(-46,-24,33,27),'M-70 0C-84 -44 -40 -70 6 -66C56 -62 82 -36 76 0Z',G[1],6,3,.6)+vol(tondo([[-76,-36],[-72,-68],[-52,-50]],6)+tondo([[-40,-50],[-22,-68],[-17,-36]],6)+el(-46,-24,33,27),G,{luce:[6,6]})+ell([-46,-12,14,9],v('crema',.2)[0])+tr('M-68 -24q6 6 12 0M-36 -24q6 6 12 0',v('bruno',.2)[0],4.5)+ell([-46,-17,4,3],v('corallo',.1)[1])+vol(rr(-30,-13,42,14,7),G,{luce:[3,3]});
  const pol=vol(rr(-112,-232,224,210,56),S,{luce:[12,10],lampo:[-52,-208,34,9,-6]})+tr('M-38 -206C-44 -170 -42 -130 -38 -104M38 -206C44 -170 42 -130 38 -104',S[1],6,.8)+R(2,i=>vol(rr(-98+i*166,-20,30,34,8),W,{luce:[8,0]}))+vol(rr(-94,-112,188,64,26),v('viola',.32),{luce:[8,9]})+vol(rr(-116,-62,232,58,18),S,{luce:[10,8]})+vol(rr(-134,-136,60,136,29),S,{luce:[10,10],lampo:[-108,-122,14,5,-10]})+vol(rr(74,-136,60,136,29),S,{luce:[10,10],lampo:[100,-122,14,5,-10]});
  return[muro(a)+righe(a,-20)+
    // due quadretti, tenui, sopra il titolo
    [[150,330,96,92],[276,352,76,70]].map(([x,y,w,h])=>vol(rr(x,y,w,h,10),W,{luce:[4,4]})+p(rr(x+12,y+12,w-24,h-24,5),a.lume)).join('')+
    terreno(a,880,74,PV[0])+assi(a,880,PV[1],.9)+ell([700,1052,474,104],PV[1])+vol(el(690,1040,470,100),[a.tinta,a.riga],{luce:[0,9]})+ell([690,1032,404,82],a.muro)+ell([690,1032,356,70],a.tinta),
    // la finestra
    p(rr(796,410,384,360,20),a.medio,.35)+vol(rr(780,382,396,374,20),B,{luce:[8,8]})+dentro(vista,`<rect x="800" y="400" width="360" height="350" fill="${mesci('#D3EEFF',a.lume,.34)}"/>`,ell([1072,520,62],a.lume,.5),vol(el(1072,520,38),[v('luce',.4)[2],v('luce',.45)[0]],{luce:[5,5]}),colle([[790,660],[880,626],[980,650],[1080,616],[1170,640]],v('verde',.7),800,9),R(3,i=>cipresso(872+i*22,634+i*3,40-(i%2)*8,v('verde',.56))),colle([[790,706],[900,674],[1010,694],[1170,664]],v('verde',.54),800,11),p('M968 760C990 730 966 716 1000 692L1010 692C986 720 1022 730 1020 760Z',v('crema',.3)[0]),p('M806 408H1150V424H822V738H806Z',B[1],.55))+
    tr('M978 404V742M804 560H1152',B[1],20)+tr('M976 402V742M804 558H1152',B[0],14)+vol(rr(750,734,458,34,14),B,{luce:[4,11]})+p(rr(766,768,430,12,6),a.riga,.7)+g('translate(1010 736) scale(1.04)',gatto),
    {d:tr('M6 4C24 26 24 48 8 62C2 70 8 80 18 78',G[1],17)+tr('M5 3C22 25 22 47 6 61C0 69 6 78 16 76',G[0],12),box:[-8,-8,44,98],x:1064,y:728,k:1,moto:'dondola',dura:6,quanto:7,perno:[6,4]},
    vol(rr(716,356,520,18,9),W,{luce:[4,6]})+vol(el(716,365,17),v('oro',.36),{luce:[4,4]}),
    {d:tenda(1),box:[-8,-6,130,464],x:742,y:368,k:1,moto:'dondola',dura:9,quanto:1.1,perno:[40,0]},
    {d:tenda(-1),box:[-12,-6,130,464],x:1106,y:368,k:1,moto:'dondola',dura:11,quanto:1.1,perno:[72,0]},
    // la lampada e la poltrona
    posa(PV[1],606,926,62,11)+vol(rr(598,690,16,226,8),v('oro',.44),{luce:[5,0]})+vol(rr(562,908,88,20,10),v('oro',.44),{luce:[5,6]})+ell([606,704,26,16],v('luce',.1)[0])+vol(tondo([[576,612],[636,612],[666,700],[546,700]],12),v('avorio',.34),{luce:[10,3],lampo:[584,650,6,20,18]})+
    posa(PV[1],784,936,150,18)+g('translate(780 926) scale(.94)',pol)+
    // la pianta grande, a sinistra
    posa(PV[1],34,966,92,14)+[[-58,150],[-32,206],[-6,232],[22,200],[50,150]].map(([q,l])=>foglia(32,866,l,q,v('verde',.36))).join('')+vol(tondo([[-32,858],[96,858],[78,966],[-14,966]],[6,6,20,20]),v('mattone',.42),{luce:[14,0]})+vol(rr(-42,842,148,30,13),v('mattone',.42),{luce:[9,9]})]};

// il palco: tende ai lati, la luna di cartone appesa ai fili, il riflettore, le luci di ribalta ai piedi del fondale
L.sipario=a=>{const v=tenue(a),C=caldo(a,'#D9503F',.42),O=caldo(a,'#F7B04E',.24),W=caldo(a,'#B9683C',.4),N=caldo(a,'#4A4F8E',.35),Lu=caldo(a,'#FFE3A0',.1),
  piega=(X,k,l,o,y0=0,y1=880)=>tr(X.map(x=>`M${x} ${y0}C${x+10} ${y0+(y1-y0)*.35} ${x-12} ${y0+(y1-y0)*.65} ${x} ${y1}`).join(''),k,l,o);
  // una tenda aperta, raccolta dal cordone; quella di destra è la stessa, girata
  const lato=s=>vol('M-60 -20H168C160 240 118 460 52 668C90 740 112 820 116 912Q92 934 62 916Q32 936 0 916Q-30 930 -60 916Z',C,{luce:[12*s,4]})+tr('M30 -10C34 260 30 470 10 636M82 -10C84 250 66 450 26 634M130 -10C124 240 92 440 42 624M18 676C40 750 52 830 54 902M-6 676C-4 760 -4 840 -4 904',C[1],14)+vol(rr(-70,654,136,36,18),O,{luce:[5*s,10]})+tr('M44 682V732',O[1],8)+vol(rr(30,726,28,44,10),O,{luce:[7*s,4]});
  const onda=(n,l,y,h,k,luce)=>R(n,i=>vol(`M${i*l-20} -20H${(i+1)*l-20}V${y}Q${(i+.5)*l-20} ${y+h} ${i*l-20} ${y}Z`,k,{luce}));
  const Lun=caldo(a,'#FFD479',.12),luna=tr('M70 -190V20M132 -190V64',a.vicino,5)+vol('M104 0A78 78 0 1 0 172 118A62 62 0 1 1 104 0Z',Lun,{luce:[9,8],lampo:[44,42,10,22,28]})+vol(tondo(Array.from({length:10},(_,i)=>{const r=i%2?13:30,q=i*Math.PI/5-Math.PI/2;return[134+r*Math.cos(q),74+r*Math.sin(q)]}),4),Lu,{luce:[4,4]});
  return[muro(a)+piega([90,190,290,390,490,590,690,790,890,990,1090],a.lontano,34,.6)+piega([124,224,324,424,524,624,724,824,924,1024],a.lontano,9,.9)+
    // il fascio di luce che scende dal riflettore
    p('M842 300L900 330L820 1010H330Z',a.medio,.42)+banda(872,330,W[1])+banda(884,330,W[0])+tr(R(10,i=>`M${600+(i-4.5)*150} 890L${600+(i-4.5)*330} 1210`)+'M364 946H510M850 1012H1092M96 1034H336M526 1080H790M690 918H812',W[1],7,.9)+ell([575,1030,300,72],Lu[0],.2),
    {d:luna,box:[14,-190,170,370],x:860,y:612,k:.94,moto:'dondola',dura:9,quanto:1.8,perno:[100,-190]},
    R(9,i=>{const x=176+i*106;return ell([x,846,56,44],Lu[0],.14)+vol(`M${x-32} 888V864A32 26 0 0 1 ${x+32} 864V888Z`,N,{luce:[7,6]})+ell([x,850,20,12],Lu[0])})+
    g('translate(-26 0)',lato(1))+g('translate(1226 0) scale(-1 1)',lato(-1))+
    // la mantovana, con il suo bordo d'oro
    onda(9,140,352,96,O,[4,4])+onda(9,140,336,92,C,[9,8])+
    g('translate(872 296) rotate(38)',vol(rr(-16,-60,32,40,8),N,{luce:[6,0]}),vol(rr(-46,-30,92,92,26),N,{luce:[12,4]}),vol(el(0,64,50,16),O,{luce:[4,4]}),ell([-2,64,38,10],Lu[2]))]};

// il pianetino: il suolo curvo con i crateri, il pianeta con l'anello, le stelle, il satellite che galleggia
L.spazio=a=>{const v=tenue(a),S=a.tre(a.vicino),S2=a.tre(a.medio),RO=caldo(a,'#FF9F86',.2),AN=caldo(a,'#FFD98C',.16),AZ=caldo(a,'#8FD6F2',.24),B=caldo(a,'#E9E4FF',.16);
  const stella=(x,y,r,k,o=1)=>p(`M${x} ${y-r}Q${x+r*.16} ${y-r*.16} ${x+r} ${y}Q${x+r*.16} ${y+r*.16} ${x} ${y+r}Q${x-r*.16} ${y+r*.16} ${x-r} ${y}Q${x-r*.16} ${y-r*.16} ${x} ${y-r}Z`,k,o);
  const terra_='M-60 1240V930C160 838 420 806 640 806S1080 842 1260 938V1240Z',dietro='M560 1240C640 900 860 780 1010 776S1240 830 1300 900V1240Z';
  const cratere=(x,y,l,h,t=S)=>ell([x,y,l,h],t[2])+ell([x+l*.03,y+h*.12,l*.86,h*.8],t[1])+ell([x+l*.12,y+h*.3,l*.66,h*.5],mesci(t[1],a.fondo,.35));
  // il pianeta: tre fasce e l'anello, che passa dietro e poi davanti
  const tondoP=el(0,0,98),anello=(k,l,o)=>`<path d="M-168 0A168 46 0 0 ${o} 168 0" fill="none" stroke="${k}" stroke-width="${l}" stroke-linecap="round"/>`;
  const pianeta=g('translate(1022 716) rotate(-16) scale(.88)',anello(AN[1],22,1),vol(tondoP,RO,{luce:[12,14],lampo:[-44,-56,22,11,-36],poi:tr('M-110 -26C-50 -6 40 -10 110 -34',RO[2],15,.75)+tr('M-110 52C-50 74 30 74 110 44',RO[1],15,.7)}),su('M-190 -14C-190 60 190 60 190 -14V24C120 74 -120 74 -190 24Z',tondoP,RO[1],0,8,.6),g('translate(2 5)',anello(AN[1],24,0)),anello(AN[0],19,0));
  // un pannello solare a quadri, il corpo con il muso d'oro, l'antenna
  const pan=x=>vol(rr(x,34,64,48,8),AZ,{luce:[5,5]})+tr(`M${x+21} 38V78M${x+42} 38V78M${x+4} 58H${x+60}`,AZ[1],4);
  const sat=tr('M60 58H148',B[1],10)+pan(4)+pan(140)+vol(rr(74,24,60,72,16),B,{luce:[8,6],lampo:[88,36,8,4,-20]})+vol(el(104,60,16),AN,{luce:[4,4]})+tr('M104 24V8',B[1],6)+vol(el(104,6,8),RO,{luce:[2.5,2.5]})+vol('M80 100H128Q124 122 104 122T80 100Z',AN,{luce:[5,4]});
  const casetta=vol(rr(-9,-30,18,40,6),B,{luce:[5,0]});
  return[muro(a)+
    // la polvere di stelle: poche, e lontane dal titolo le più grandi
    ell([260,560,380,150,-14],a.lontano,.5)+ell([900,420,420,130,-14],a.lontano,.5)+R(26,i=>ell([(i*173+61)%1180+10,(i*i*37+i*91)%700+60,i%3?3:4.4],a.lume,i%2?.8:.55))+
    [[92,398,17],[706,372,14],[1140,420,20],[640,716,16],[40,690,14]].map(([x,y,r])=>stella(x,y,r,AN[2],.95)).join(''),
    {d:stella(30,30,26,AN[2]),box:[0,0,60,60],x:1128,y:528,k:1,moto:'pulsa',dura:7},
    vol(el(96,742,40),AZ,{luce:[7,7],lampo:[80,726,9,5,-34],poi:tr('M50 752C80 764 112 760 142 742',AZ[2],9,.7)})+pianeta,
    {d:g('rotate(-14 104 60)',sat),box:[-6,-20,226,164],x:606,y:676,k:.84,moto:'galleggia',dura:9,quanto:7},
    colle([[560,980],[700,880],[860,832],[1010,818],[1140,826],[1260,860]],S2,1240,16)+cratere(1106,858,40,12,S2)+cratere(930,846,24,7,S2)+
    colle([[-60,934],[160,868],[400,824],[640,812],[880,838],[1080,900],[1260,974]],S,1240,22)+
    // la bandierina di chi è arrivato per primo
    g('translate(804 850) scale(.8)',ell([4,2,30,7],S[1]),tr('M0 0V-104',B[0],8),vol('M4 -104C24 -116 40 -92 72 -104V-58C40 -46 24 -70 4 -58Z',caldo(a,'#7FE0B4',.22),{luce:[5,5]}))+
    cratere(300,884,74,20)+cratere(520,858,34,9)+cratere(700,916,58,15)+cratere(1120,1000,86,24)+cratere(80,1010,96,28)+cratere(470,1090,90,24)+cratere(860,1110,70,18)+
    [[196,944,17],[612,890,12],[980,900,15],[1010,914,9]].map(([x,y,r])=>vol(el(x,y,r*1.3,r),S,{luce:[r*.3,r*.4]})).join('')]};

// il fondo del mare: la luce scende dall'alto, i coralli, le alghe che dondolano, due pesci e il forziere aperto
L.fondale=a=>{const v=tenue(a),Q=(k,q)=>caldo(a,k,q),SA=Q('#DDAF76',.3),R1=a.tre(a.lontano),R2=a.tre(a.medio),CO=Q('#FF8570',.3),RO=Q('#FF9DB0',.34),VI=Q('#A98BF0',.32),AL=Q('#45C08C',.36),OR=Q('#FFC94A',.16),LE=Q('#C07848',.26);
  // un corallo a rami tondi: x,y = il piede, s = quanto è grande
  const corallo=(x,y,s,t)=>{const d='M0 0V-92M0 -34C-2 -56 -40 -48 -42 -92M-22 -66C-26 -78 -62 -74 -64 -100M0 -50C4 -74 40 -62 42 -112M24 -76C30 -88 62 -78 66 -104M0 -92C0 -110 -14 -112 -14 -134M0 -92C0 -106 14 -110 16 -128';return g(`translate(${x} ${y}) scale(${s})`,tr(d,t[1],22),g('translate(-3 -3)',tr(d,t[0],15)),ell([-45,-90,4.5],t[2])+ell([-17,-130,4.5],t[2])+ell([39,-110,4.5],t[2]))};
  const spugna=(x,y,s,t)=>g(`translate(${x} ${y}) scale(${s})`,R(3,i=>{const X=[-40,0,36][i],h=[70,112,56][i];return vol(rr(X-19,-h,38,h+12,17),t,{luce:[8,3]})+ell([X-1,-h+13,12,7],mesci(t[1],a.fondo,.45))}));
  const alga=(h,t)=>{const n=Math.round(h/46);return tr(`M40 ${h+10}C24 ${h*.7} 58 ${h*.4} 40 10`,t[1],11)+R(n,i=>foglia(40+(i%2?5:-4),h-10-i*44,54,i%2?48:-48,t))+foglia(40,34,46,4,t)};
  const pesce=(t,u)=>vol('M88 46C104 30 122 18 136 16C132 34 132 58 138 76C122 74 104 62 88 48Z',u,{luce:[4,5]})+vol('M42 22C52 -2 80 -2 92 14Z',u,{luce:[4,4]})+vol(el(56,46,52,34),t,{luce:[6,8],lampo:[34,28,14,6,-22],poi:p('M58 6C70 30 70 62 58 88H76C88 62 88 30 76 6Z',u[0])})+vol('M58 50C70 44 82 52 84 64C72 68 60 62 58 50Z',u,{luce:[3,3]})+ell([28,40,9.5],'#FFFFFF')+ell([25.500,41,5.5],a.fondo)+tr('M10 58Q18 62 24 57',t[1],4);
  const forz=vol(rr(-92,-76,184,82,12),LE,{luce:[10,4]})+vol('M-96 -92C-100 -160 -60 -176 0 -176S100 -160 96 -92Z',LE,{luce:[10,9]})+p('M-84 -92C-84 -142 -52 -158 0 -158S84 -142 84 -92Z',mesci(LE[1],a.fondo,.6))+
    vol(el(-48,-86,24)+el(-14,-96,28)+el(26,-94,27)+el(56,-84,22),OR,{luce:[7,7],lampo:[[-54,-98,7,4,-30],[-22,-110,8,4,-30],[20,-108,7,4,-30]]})+g('translate(8 -110) rotate(14)',vol(el(0,0,24),OR,{luce:[4,4]}),`<circle cx="-1" cy="-1" r="15" fill="none" stroke="${OR[1]}" stroke-width="4"/>`)+vol(rr(-98,-88,196,24,9),OR,{luce:[6,7]})+R(2,i=>vol(rr(-72+i*122,-66,22,70,5),OR,{luce:[6,0]}))+vol(rr(-17,-78,34,40,9),OR,{luce:[5,5]})+ell([-1,-58,5.5],LE[1]);
  const bolle=E=>E.map(([x,y,r])=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${a.vicino}" opacity=".5"/><circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="${a.lume}" stroke-width="4"/>`+ell([x-r*.36,y-r*.4,r*.2],'#ffffff',.9)).join('');
  return[muro(a)+p('M150 -10H330L150 1000H-190ZM470 -10H590L640 1000H380ZM760 -10H980L1290 1000H930Z',a.medio,.36)+p('M210 -10H270L40 1000H-70ZM820 -10H880L1130 1000H1020Z',a.vicino,.3),
    p(curva([[-40,790],[80,724],[190,748],[300,820],[470,846],[640,820],[760,742],[880,700],[1010,668],[1130,612],[1240,590]],1240),a.lontano),
    {d:pesce(OR,CO),box:[0,-6,144,104],x:826,y:650,k:.98,moto:'scorre',dura:16,quanto:36},
    colle([[-40,836],[60,800],[190,836],[340,880],[560,886],[760,850],[900,790],[1050,756],[1240,700]],R2,1240,16)+corallo(1106,794,1.1,RO)+spugna(1182,776,.94,VI)+corallo(66,872,.94,CO)+spugna(176,890,.74,VI),
    {d:alga(200,AL),box:[-10,-16,100,234],x:958,y:690,k:.94,moto:'dondola',dura:7,quanto:4,perno:[40,210]},
    {d:alga(170,AL),box:[-10,-16,100,204],x:-34,y:750,k:1,moto:'dondola',dura:9,quanto:4,perno:[40,180]},
    {d:pesce(VI,RO),box:[0,-6,144,104],x:664,y:700,k:.6,moto:'scorre',dura:22,quanto:30},
    colle([[-40,922],[180,894],[420,914],[640,930],[860,904],[1060,890],[1240,910]],SA,1240,20)+tr('M150 1002q60 -18 120 0t120 0M520 966q50 -16 100 0t100 0M900 1030q60 -18 120 0t120 0M330 1112q60 -18 120 0t120 0M760 1120q50 -14 100 0',SA[1],8,.8)+
    ell([806,946,132,18],SA[3]??SA[1],.8)+g('translate(800 940) rotate(-5) scale(.92)',forz)+ell([930,956,15,10],OR[1])+ell([928,953,14,9],OR[0])+ell([684,962,15,10],OR[1])+ell([682,959,14,9],OR[0])+
    bolle([[1120,560,13],[1148,524,8],[34,676,11],[60,636,7]])+vol(el(1160,1040,64,40)+el(1216,1010,60,52),R2,{luce:[10,12]})+vol(el(-6,1050,64,46),R2,{luce:[10,12]})]};

// la sala macchine: due ingranaggi grandi uniti da una cinghia (girano nello stesso verso), i tubi, il manometro, la caldaia
L.macchine=a=>{const v=tenue(a),M1=a.tre(mesci(a.lontano,a.medio,.7)),L1=mesci(a.muro,a.lontano,.85),M2=[L1,mesci(L1,a.medio,.5),mesci(L1,a.lume,.6)],OT=v('#F4B87C',.5),RA=(k=>[k[0],mesci(k[0],k[1],.55),k[2]])(v('#F9CB9A',.58)),NA=a.tre(mesci(a.lontano,a.medio,.85)),PI=a.tre(mesci(a.muro,a.lontano,.85)),AC=v('corallo',.46),BI=v('bianco',.3),AZ=(k=>[k[0],mesci(k[0],k[1],.6),k[2]])(a.v('azzurro',.74)),PV=a.tre(mesci(a.lume,a.lontano,.62));
  // un ingranaggio: r = raggio, n = denti, s = razze
  const ruota=(r,n,s,t,u)=>{const D=el(0,0,r)+'';return g(`translate(${r*1.25} ${r*1.25})`,R(n,i=>g(`rotate(${i*360/n})`,due(rr(-r*.15,-r*1.2,r*.3,r*.4,r*.07),t,r*.03,r*.02))),p(D,t[1]),ell([-r*.03,-r*.04,r*.965],t[0]),ell([0,0,r*.76],t[1]),ell([r*.02,r*.03,r*.74],t[2]),R(s,i=>g(`rotate(${i*360/s})`,p(rr(-r*.12,-r*.8,r*.24,r*.8,r*.05),t[1]),p(rr(-r*.12,-r*.8,r*.17,r*.8,r*.05),t[0]))),p(el(0,0,r*.42),u[1]),ell([-r*.025,-r*.03,r*.39],u[0]),R(6,i=>g(`rotate(${i*60+30})`,ell([0,-r*.27,r*.05],u[1]))))};
  const A=[1044,668,158],B=[800,780,84],puleggia=([x,y,r],k)=>vol(el(x,y,r*.2),k,{luce:[r*.03,r*.03]})+ell([x-r*.02,y-r*.02,r*.07],k[1]);
  const flangia=(x,y,l,h,t=PI)=>vol(rr(x,y,l,h,9),t,{luce:l>h?[4,6]:[6,4]});
  // la cinghia abbraccia i due mozzi: due tratti tangenti
  const ci=(()=>{const[x,y,R1]=[A[0],A[1],A[2]*.45],[X,Y,R2]=[B[0],B[1],B[2]*.45],d=Math.hypot(X-x,Y-y),q=Math.atan2(Y-y,X-x),w=Math.acos((R1-R2)/d),P=(cx,cy,r,t)=>[f(cx+r*Math.cos(t)),f(cy+r*Math.sin(t))];return`M${P(x,y,R1,q+w)}L${P(X,Y,R2,q+w)}A${R2} ${R2} 0 0 0 ${P(X,Y,R2,q-w)}L${P(x,y,R1,q-w)}A${R1} ${R1} 0 1 0 ${P(x,y,R1,q+w)}Z`})();
  return[muro(a)+righe(a,-60,200,100)+
    // i tubi: in alto, e giù ai lati
    vol('M-20 366H560Q604 366 604 322V-20H648V330Q648 410 568 410H-20Z',PI,{luce:[6,10]})+flangia(196,356,30,64)+flangia(594,220,64,28)+vol(rr(1140,-20,46,930,0),PI,{luce:[12,0]})+flangia(1128,430,70,30)+flangia(1128,760,70,30)+
    terreno(a,880,64,PV[0])+tr(R(9,i=>`M${600+(i-4)*150} 890L${600+(i-4)*380} 1210`)+'M-10 934H1210M-10 1004H1210M-10 1104H1210',PV[1],6)+
    ell([A[0]+12,A[1]+16,182],a.lontano,.45)+ell([B[0]+8,B[1]+12,102],a.lontano,.8),
    {d:ruota(158,10,5,RA,M2),box:[0,0,395,395],x:A[0]-197.5,y:A[1]-197.5,k:1,moto:'gira',dura:48},
    {d:ruota(84,8,4,NA,M2),box:[0,0,210,210],x:B[0]-105,y:B[1]-105,k:1,moto:'gira',dura:28},
    tr(ci,AZ[1],17)+g('translate(-2 -3)',tr(ci,AZ[0],11))+puleggia(A,v('corallo',.56))+puleggia(B,OT)+
    // il banco della macchina, con le spie e la leva
    posa(PV[1],1010,930,230,20)+vol(rr(886,776,360,146,24),M1,{luce:[14,12],lampo:[950,796,34,8,0]})+vol(rr(866,760,400,34,15),M2,{luce:[8,11]})+vol(rr(864,906,400,26,12),M2,{luce:[8,9]})+R(3,i=>vol(el(934+i*46,838,15),[AC,v('luce',.24),v('verde',.36)][i],{luce:[3.5,3.5],lampo:[929+i*46,832,4.5,3,-30]}))+
    // il nastro che porta i pacchi, calmo, dietro gli oggetti
    R(3,i=>due(rr(196+i*158,868,26,66,7),M1,7,0))+vol(rr(120,836,466,44,22),NA,{luce:[5,8]})+p(R(6,i=>el(146+i*82,858,9)),NA[1])+[[196,78,64],[330,96,84],[476,70,56]].map(([x,w,h],i)=>vol(rr(x,838-h,w,h,9),OT,{luce:[9,4]})+p(rr(x+w*.36,838-h,w*.22,h*.42,3),[AC,AZ,v('verde',.5)][i][0])).join('')+
    // il manometro sul suo tubo
    vol(rr(630,690,28,190,6),PI,{luce:[9,0]})+flangia(615,850,58,28)+vol(el(644,720,64),OT,{luce:[7,7]})+vol(el(644,720,49),BI,{luce:[-5,-5]})+tr(R(7,i=>{const q=(150+i*40)*Math.PI/180;return`M${f(644+38*Math.cos(q))} ${f(720+38*Math.sin(q))}L${f(644+31*Math.cos(q))} ${f(720+31*Math.sin(q))}`}),a.fondo,6),
    {d:vol(tondo([[-6,8],[0,-38],[6,8]],4),AC,{luce:[2,0]})+vol(el(0,0,10),AC,{luce:[2,2]}),box:[-20,-44,40,64],x:644,y:720,k:.92,moto:'dondola',dura:6,quanto:34,perno:[0,0]},
    // a sinistra la caldaia, tonda
    posa(PV[1],30,940,150,18)+vol(rr(18,520,36,160,8),PI,{luce:[10,0]})+vol(rr(-90,650,230,286,64),AC,{luce:[18,10],lampo:[-6,676,40,10,-4]})+tr('M-90 742H140M-90 862H140',AC[1],8)+vol(el(44,802,38),BI,{luce:[5,5]})+vol(el(44,802,26),v('luce',.2),{luce:[4,4],lampo:[36,792,7,4,-30]})]};

// l'aula: la lavagna con i disegni in gesso, la cattedra con il mappamondo, la finestra tenue e l'aeroplanino di carta
L.lavagna=a=>{const v=tenue(a),W=v('legno',.56),W2=v('pelle',.42),W3=v('#FFD2A6',.4),LV=v('#74CCAE',.64),G=mesci(a.lume,'#ffffff',.3),WI=mesci(a.lume,a.muro,.4),PV=v('#FFD2A6',.55),B=v('avorio',.42),AZ=v('azzurro',.42),VE=v('verde',.36),CO=v('corallo',.38),OR=v('oro',.36);
  const gesso_=(d,w=8,o=.95)=>tr(d,G,w,o);
  // il mappamondo: x,y = dove poggia
  const mondo=(x,y,s)=>g(`translate(${x} ${y}) scale(${s})`,vol(rr(-40,-14,80,16,8),W,{luce:[4,5]})+vol(rr(-8,-40,16,30,4),W,{luce:[4,0]}),tr('M-44 -150A62 62 0 1 0 50 -60',OR[1],11),tr('M-46 -151A62 62 0 1 0 48 -62',OR[0],7),vol(el(0,-98,52),AZ,{luce:[7,8],lampo:[-22,-126,12,6,-32],poi:p('M-56 -112C-40 -136 -16 -132 -10 -118S-26 -96 -20 -80S-44 -62 -56 -80Z',VE[0])+p('M10 -152C30 -142 34 -124 20 -116S14 -100 30 -92S56 -78 40 -60S66 -60 66 -100S40 -152 10 -152Z',VE[1])+p('M10 -152C26 -144 30 -126 16 -118S10 -102 26 -94S48 -80 36 -62S58 -66 58 -100S36 -152 10 -152Z',VE[0])}));
  const aereo=vol('M4 40L132 6L70 66Z',a.v('bianco',.12),{luce:[0,0]})+p('M132 6L70 66L62 46Z',a.v('bianco',.2)[1])+p('M4 40L132 6L50 52L46 78Z',a.v('bianco',.12)[0])+p('M46 78L50 52L64 60Z',a.v('bianco',.1)[1]);
  const vetro=rr(94,330,210,350,10);
  return[muro(a)+righe(a,0,240,120)+
    // la finestra, appena accennata, e la sua luce per terra
    p(rr(78,316,250,384,18),a.lontano,.6)+p(rr(72,308,250,384,18),WI)+p(vetro,mesci(a.muro,a.lontano,.35))+dentro(vetro,ell([130,690,130,80],a.lontano,.7),ell([270,700,120,110],a.lontano,.7))+tr('M199 326V684M90 500H308',WI,12)+p(rr(56,684,284,24,12),WI)+
    terreno(a,880,74,PV[0])+assi(a,880,PV[1],.9)+p('M150 1200L300 892H520L560 1200Z',PV[2],.6)+
    // la lavagna, il suo telaio e il portagessi
    p(rr(806,446,460,356,20),a.medio,.45)+vol(rr(790,428,470,356,20),W3,{luce:[8,8]})+vol(rr(814,452,440,308,10),[LV[0],mesci(LV[0],LV[1],.4),LV[2]],{luce:[-6,-6]})+p('M850 700C900 640 960 720 1010 670S1100 640 1140 690L1130 730C1060 700 1000 748 940 726S880 750 850 700Z',LV[2],.28)+
    gesso_('M878 574V724H1036')+gesso_('M884 708C930 704 958 682 976 650S1004 598 1032 586',10)+gesso_('M1016 582L1034 585L1030 604',8)+
    `<circle cx="1108" cy="606" r="42" fill="none" stroke="${G}" stroke-width="9"/>`+gesso_('M1108 606V564M1108 606L1144 628',7)+gesso_('M1070 728H1160L1102 672Z',9)+
    vol(rr(776,768,500,28,12),W2,{luce:[4,10]})+vol(rr(1090,754,50,16,7),a.v('bianco',.2),{luce:[3,4]})+vol(rr(926,752,72,20,7),CO,{luce:[4,5]})+p(rr(926,752,68,7,3),a.v('bianco',.2)[0]),
    {d:vol(rr(38,60,14,92,6),OR,{luce:[4,0]})+vol(el(45,156,20),OR,{luce:[4,4]}),box:[10,56,70,124],x:545,y:308,k:.86,moto:'dondola',dura:6,quanto:8,perno:[45,60]},
    vol(el(584,356,54),W,{luce:[6,6]})+vol(el(584,356,41),B,{luce:[-4,-4]})+tr('M584 356V330M584 356L602 366',a.fondo,7)+ell([584,356,6],CO[0]),
    {d:aereo,box:[0,0,136,82],x:628,y:656,k:.72,moto:'galleggia',dura:7,quanto:14},
    // la cattedra: il mappamondo, i libri, la mela
    posa(PV[1],790,942,190,16)+R(2,i=>vol(rr(654+i*216,812,32,126,8),W,{luce:[9,0]}))+vol(rr(662,806,240,78,10),W2,{luce:[9,4],poi:p(rr(662,806,240,17,0),W2[1])})+vol(el(782,850,10),OR,{luce:[2.5,2.5]})+vol(rr(626,784,318,30,13),W,{luce:[5,10]})+
    mondo(862,786,.86)+vol(rr(664,762,110,23,8),v('viola',.42),{luce:[6,5]})+vol(rr(674,740,94,23,8),CO,{luce:[6,5]})+p(rr(684,745,64,6,3),B[0])+
    vol('M716 742C690 742 684 720 692 708C700 696 712 698 717 703C722 698 736 696 743 708C750 720 742 742 716 742Z',VE,{luce:[6,5],lampo:[702,712,5,3,-30]})+tr('M717 702Q716 692 723 686',W[1],5)+
    // a sinistra il banco di scuola con il quaderno
    posa(PV[1],90,992,150,14)+R(2,i=>tr(`M${10+i*150} 850L${-4+i*178} 984`,AZ[1],18)+tr(`M${7+i*150} 850L${-7+i*178} 982`,AZ[0],11))+vol(rr(-20,838,220,60,12),W2,{luce:[9,6]})+vol(rr(-34,816,250,30,13),W,{luce:[5,10]})+vol(rr(24,796,104,22,7),CO,{luce:[5,5]})+p(rr(34,808,90,6,3),B[0])+vol(tondo([[134,804],[190,798],[190,808],[134,814]],3),OR,{luce:[2,3]})]};

// lo studio dell'esploratore: la grande mappa alla parete, il cannocchiale, le casse, la lanterna che dondola
L.mappa=a=>{const v=tenue(a),W=v('legno',.52),W2=v('pelle',.46),CA=v('avorio',.4),TE=v('verde',.56),TE2=v('sabbia',.56),RO=v('corallo',.24),OT=v('#F2B244',.34),PV=v('#EDB888',.52),N=v('notte',.52),CO=v('corallo',.42),AZ=v('azzurro',.6),MA=v('#BDE7EC',.36);
  const foglio='M716 446C860 432 1010 460 1240 438V800C1060 816 900 786 716 802C726 690 706 580 716 446Z';
  // una cassa di assi, con gli angoli rinforzati
  const cassa=(x,y,w,h)=>vol(rr(x,y-h,w,h,10),W2,{luce:[10,6]})+tr(`M${x+14} ${y-h*.66}H${x+w-16}M${x+14} ${y-h*.33}H${x+w-16}`,W2[1],7)+R(2,i=>vol(rr(x+i*(w-26),y-h-2,26,h+4,7),W,{luce:[7,0]}))+vol(rr(x-6,y-h-8,w+12,24,8),W,{luce:[5,7]});
  const lanterna=tr('M60 0V262',W[1],7)+tr('M28 318C28 250 92 250 92 318',N[1],8)+vol(rr(24,302,72,98,18),v('luce',.12),{luce:[8,6]})+ell([60,360,15,24],a.v('bianco',.1)[0])+tr('M42 304V398M78 304V398',N[1],6)+vol(rr(14,290,92,22,10),N,{luce:[5,6]})+vol(rr(14,392,92,22,10),N,{luce:[5,6]});
  return[muro(a)+tr(R(11,i=>`M${40+i*112} 0V800`),mesci(a.muro,a.lontano,.7),6)+
    terreno(a,880,74,PV[0])+assi(a,880,PV[1],.9)+
    // la mappa: il foglio, le terre, i monti, il percorso
    `<g transform="translate(12 16)">${p(foglio,a.medio,.55)}</g>`+vol(foglio,[CA[0],mesci(CA[0],CA[1],.6),CA[2]],{luce:[9,8],poi:p('M748 498C880 486 1020 510 1240 488V776C1060 788 900 760 748 774C756 690 738 590 748 498Z',MA[0])+p('M762 618C776 570 836 584 858 620S846 700 800 714S752 690 762 618Z',TE[0])+p('M940 700C930 660 980 640 1016 656S1066 640 1110 612S1190 610 1194 664S1130 736 1080 734S1010 764 980 752S946 730 940 700Z',TE2[0])+p('M914 560C936 540 984 544 992 570S960 608 934 598S900 580 914 560Z',TE[0])+tr('M748 744q14 -10 28 0t28 0M880 654q12 -9 24 0t24 0M1130 560q14 -10 28 0t28 0',a.v('bianco',.2)[0],7)})+
    R(3,i=>due(tondo([[790+i*30-24,660-(i%2)*10],[790+i*30,614-(i%2)*16],[790+i*30+24,660-(i%2)*10]],6),W2,3,2))+
    `<path d="M776 690C830 740 880 690 912 640S1000 560 1044 610S1060 690 1106 676" fill="none" stroke="${RO[0]}" stroke-width="10" stroke-linecap="round" stroke-dasharray="17 19"/>`+vol(el(776,690,13),RO,{luce:[3,3]})+
        vol(rr(692,420,560,28,14),W,{luce:[4,9]})+vol(rr(692,790,560,28,14),W,{luce:[4,9]})+vol(el(694,434,19),OT,{luce:[5,5]})+vol(el(694,804,19),OT,{luce:[5,5]}),
    {d:tr('M12 12L52 52M52 12L12 52',RO[1],15)+tr('M10 10L50 50M50 10L10 50',RO[0],12),box:[0,0,64,64],x:1112,y:636,k:1,moto:'pulsa',dura:6},
    {d:lanterna,box:[0,0,120,420],x:430,y:18,k:1,moto:'dondola',dura:8,quanto:2,perno:[60,0]},
    // le casse a destra e a sinistra, con le mappe arrotolate
    posa(PV[1],1150,954,150,16)+cassa(1066,950,190,132)+
    posa(PV[1],30,966,150,16)+[[0,-16,CA],[44,6,v('menta',.44)],[82,20,CA]].map(([x,q,t])=>g(`rotate(${q} ${x+14} 860)`,vol(rr(x,704,32,170,9),t,{luce:[8,0]})+vol(el(x+16,708,16,8),t,{luce:[-3,-2]})+p(rr(x-1,776,34,14,4),CO[0]))).join('')+cassa(-40,962,190,130)+
    // il cannocchiale sul treppiede
    posa(PV[1],780,942,120,14)+tr('M786 760L846 934M786 760V936',W[1],15)+tr('M784 760L844 932M784 760V934',W[0],9)+tr('M786 760L722 934',W[1],16)+tr('M783 760L719 932',W[0],10)+
    g('translate(786 752) rotate(27)',vol(rr(-160,-32,118,64,12),OT,{luce:[2,12],lampo:[-104,-20,32,5,0]})+vol(rr(-176,-38,28,76,10),W,{luce:[4,10]})+vol(rr(-50,-25,92,50,10),CO,{luce:[2,10]})+vol(rr(34,-19,62,38,9),OT,{luce:[2,8]})+vol(rr(88,-24,20,48,8),W,{luce:[3,7]})+vol(rr(-60,-32,18,64,7),W,{luce:[4,9]}))+vol(el(786,764,18),W,{luce:[4,4]})]};
