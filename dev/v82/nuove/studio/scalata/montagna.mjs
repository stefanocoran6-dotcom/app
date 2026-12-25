// La montagna di chi scala da solo: il profilo È il grafico del capitale. Un passo a destra per ogni domanda, in su di 800·ln(1+rendimento): dove si rende di più, è più ripida.
// Unità = quelle della marionetta. In SVG y = -altezza.
import {T,R,rr,el,arco,tondo,curva,ell,p,tr,g,dentro,vol,su,terra,moneta,ciuffo,fiore,foglia,nube,colle,albero,cespuglio,mesci} from '/home/user/app/dev/v82/nuove/sito/mano.js';
import {scritta} from '/home/user/app/dev/v82/nuove/studio/come-rally/lettere.mjs';
export const H=c=>800*Math.log(c/1e5),CAP=[1e5];for(let k=0;k<27;k++)CAP.push(Math.round(CAP[k]*(1+[.1,.2,.3][Math.floor(k/9)])));
// ripiani più larghi: alla partenza, ai campi, al rifugio, in vetta e dove c'è un animale
export const largo=k=>k===0?250:k===17?400:k===27?420:k===3||k===21||k===24?300:k%3===0?190:[2,8,10,13,16,19,22,26].includes(k)?112:0;
export const X=[0],Y=CAP.map(c=>-H(c));for(let k=0;k<27;k++)X.push(X[k]+230+largo(k));
const f1=x=>+x.toFixed(1),bio=k=>k<9?0:k<18?1:2,caso=(a,b=0)=>{const s=Math.sin(a*127.1+b*311.7)*43758.5453;return s-Math.floor(s)};
/* il profilo: un ripiano per ogni passo, poi la salita. Prato morbido, roccia a gradini, ghiaccio a picco */
export const PROFILO=[[-900,150],[-560,96],[-330,12]];
for(let k=0;k<=27;k++){PROFILO.push([X[k]-66,Y[k]],[X[k]+64+largo(k),Y[k]]);if(k<27){const a=X[k]+64+largo(k),y=Y[k],r=Y[k+1]-y,b=bio(k);if(b===1)PROFILO.push([a+26,y+r*.36],[a+50,y+r*.36],[a+70,y+r*.72],[a+90,y+r*.72]);if(b===2)PROFILO.push([a+30,y+r*.12],[a+48,y+r*.5],[a+62,y+r*.55],[a+78,y+r*.94])}}
PROFILO.push([X[27]+470,Y[27]+30],[X[27]+640,Y[27]+420],[X[27]+980,Y[27]+980]);
export const quotaA=x=>{for(let i=1;i<PROFILO.length;i++){const[a,b]=PROFILO[i-1],[c,d]=PROFILO[i];if(x<=c)return b+(d-b)*(x-a)/(c-a)}return PROFILO.at(-1)[1]};
const PELLE=[['#74CE7E','#4aa864','#B4EDB0'],['#EFE9F9','#B9ACD8','#FFFFFF'],['#FFFFFF','#CBD6F5','#FFFFFF']],CORPO=['#C98D5B','#B9ACD8','#A9C8F2'],MASSO=[['#D9A270','#B97C4C','#F0C79B'],['#DAD0EA','#A99BCA','#F6F1FD'],['#C9E0FB','#93B6EA','#F2F9FF']],FONDO=['#8A5836','#6F6399','#4F79C4'];
/* un pezzo di montagna, dal passo a al passo b */
export function pezzo(a,b){const x0=a===0?-900:X[a]-110,x1=b===27?X[27]+980:X[b]-40+(bio(b)!==bio(a)?330:0),P=PROFILO.filter(([x])=>x>x0-420&&x<x1+420),yMin=Math.min(...P.map(q=>q[1]))-60,yMax=Math.max(...P.filter(([x])=>x>=x0-60).map(q=>q[1]))+760;
  const k0=bio(a),terreno=tondo([...P,[P.at(-1)[0],yMax+80],[P[0][0],yMax+80]],P.map(([x])=>{const k=X.findLastIndex(q=>q-70<=x);return[34,15,17][bio(Math.max(0,k))]}).concat([0,0])),linea=tondo([...P,[P.at(-1)[0]+4e3,yMax+4e3],[P[0][0]-4e3,yMax+4e3]],P.map(([x])=>[34,15,17][bio(Math.max(0,X.findLastIndex(q=>q-70<=x)))]).concat([0,0]));
  let massi='';
  // il prato: fasce d'erba sempre più scure, sassi tondi, funghi e fiori. Niente mattoni.
  if(k0===0){const giu=(dy,am,t,o='')=>{const Q=[];for(let x=Math.floor((x0-200)/90)*90;x<=x1+200;x+=90)Q.push([x,f1(quotaA(x)+dy+Math.sin(x*.013+dy)*am+Math.sin(x*.031+dy*2)*am*.4)]);return p(curva(Q)+`L${Q.at(-1)[0]} ${yMax+90}L${Q[0][0]} ${yMax+90}Z`,t,o)};
    massi+=p(terreno,'#74C987')+giu(78,13,'#64BA79')+giu(92,13,'#5BB071')+giu(196,20,'#4FA267')+giu(212,20,'#469860')+giu(350,24,'#3C8A55');
    for(let i=0,x=Math.floor(x0/74)*74;x<x1+60;x+=74,i++){const n=Math.round(x/74),q=caso(n,5),y=quotaA(x)+52+caso(n,8)*210;if(q<.4){const w=17+caso(n,2)*20;massi+=vol(tondo([[x-w,y+w*.5],[x-w*.8,y-w*.5],[x,y-w*.8],[x+w*.85,y-w*.45],[x+w,y+w*.5]],w*.45),MASSO[1],{luce:[3,4]})+tr(`M${f1(x-w-4)} ${f1(y+w*.5+2)}h${f1(w*2+8)}`,'#3C8A55',4)}else if(q<.62)massi+=ciuffo(x,y,1.2+q);else if(q<.76)massi+=fiore(x,y,['#FF7F68','#FFCF3F','#FF9DC0','#FFFFFF'][n&3],7);else if(q<.82)massi+=vol(rr(x-5,y-10,10,18,4),'crema',{luce:[2,2]})+vol(`M${x-17} ${f1(y-8)}C${x-17} ${f1(y-28)} ${x+17} ${f1(y-28)} ${x+17} ${f1(y-8)}Z`,'corallo',{luce:[3,3]})+p(el(x-6,y-15,3.200)+el(x+6,y-13,2.600),'#fff')}}
  else{const RH=74;
    for(let r=Math.floor(yMin/RH);r*RH<yMax;r++)for(let c=Math.floor(x0/132)-1;c*132<x1+132;c++){const ang=(rr0,cc)=>[cc*132+(rr0&1?66:0)+(caso(rr0,cc)-.5)*58,rr0*RH+(caso(cc+40,rr0)-.5)*40],a=ang(r,c),bb=ang(r,c+1),y=(a[1]+bb[1])/2,xm=(a[0]+bb[0])/2,s=quotaA(xm),sotto=y-s;if(sotto<-52||sotto>340+caso(c,r+3)*70)continue;
      // ogni sasso: due spigoli in alto e tre in basso, presi dalla stessa rete per tutti, così si incastrano e nessuno è un rettangolo
      const g0=ang(r+1,c-(r&1?0:1)),g1=ang(r+1,c+(r&1?1:0)),g2=ang(r+1,c+1+(r&1?1:0)),cx=(a[0]+bb[0]+g0[0]*.5+g1[0]+g2[0]*.5)/4,cy=(a[1]+bb[1]+g1[1])/3,V5=[a,bb,[(bb[0]+g2[0])/2,(bb[1]+g2[1])/2],g1,[(a[0]+g0[0])/2,(a[1]+g0[1])/2]].map(([x,y])=>[f1(cx+(x-cx)*.93),f1(cy+(y-cy)*.9)]);
      const kk=bio(Math.max(0,X.findLastIndex(q=>q-70<=xm))),M=MASSO[Math.max(1,kk)],q=caso(r+7,c+3),buio=Math.min(1,Math.max(0,(sotto-110)/300)),t=[mesci(mesci(M[0],q<.5?M[2]:M[1],Math.abs(q-.5)*.8),FONDO[kk||1],buio*.62),mesci(M[1],FONDO[kk||1],buio*.7),mesci(M[2],FONDO[kk||1],buio*.62)];
      massi+=vol(tondo(V5,kk===2?9:17),t,{luce:[5,7],lampo:q>.8&&buio<.3?[a[0]+34,y+22,13,3.500,-8]:undefined});
      if(q>.63&&q<.68&&buio<.6)massi+=moneta(cx,cy,12,-12)+moneta(cx+19,cy+9,9,14);else if(q<.12&&buio<.5)massi+=tr(`M${f1(cx-9)} ${f1(cy-14)}l9 9l-5 9l11 8`,t[1],4)}}
  const cambio=a>0&&bio(a)!==bio(a-1),bordo=[];if(cambio)for(let y=yMax+60,i=0;y>yMin-120;y-=58,i++)bordo.push([f1(x0+70+caso(i,a)*46+(i%2?52:0)+Math.max(0,y-Y[a])*.22),y]);
  const clip=cambio?tondo([[x1,yMin-120],[x1,yMax+60],...bordo],[0,0,...bordo.map(()=>20)]):`M${x0} ${yMin-40}H${x1}V${yMax}H${x0}Z`,Sk=PELLE[k0],sp=[30,20,34][k0],stro=(t,w,dy)=>`<path d="${linea}" transform="translate(0 ${dy})" fill="none" stroke="${t}" stroke-width="${w}" stroke-linejoin="round"/>`;
  let fuori='';for(let i=0,x=x0+30;x<x1-20;x+=46+caso(i,a)*60,i++){const kk=bio(Math.max(0,X.findLastIndex(q=>q-70<=x))),y=quotaA(x),pend=Math.abs(quotaA(x+16)-quotaA(x-16));if(pend>9||x<-600)continue;const q=caso(i+3,a+9);if(kk===0)fuori+=q<.6?ciuffo(x,y+6,1.05+q*.5):q<.86?fiore(x,y-14,['#FF7F68','#FFCF3F','#FF9DC0','#FFFFFF'][i%4],6.5)+tr(`M${f1(x)} ${f1(y-8)}v12`,'#4aa864',3):'';else if(kk===1)fuori+=q<.35?ciuffo(x,y+6,.95):q<.6?vol(rr(x-13,y-13,26,17,8),MASSO[1],{luce:[3,3]}):'';else fuori+=q<.42?vol(tondo([[x-24,y+5],[x-12,y-11],[x+9,y-13],[x+25,y+5]],8),PELLE[2],{luce:[3,3]}):''}
  return{box:[x0,yMin,x1-x0,yMax-yMin],d:dentro(clip,p(terreno,k0?mesci(CORPO[k0],FONDO[k0],.45):'#5BB071'),dentro(terreno,massi,stro(Sk[1],sp*2+16,5),stro(Sk[0],sp*2,0),stro(Sk[2],13,0)))+fuori}}
/* le creste dietro: lo stesso profilo rimpicciolito quanto la profondità, così accompagnano la salita */
export function cresta(q,dx,dy,tinte,seme){const P=[];for(let k=-4;k<=27;k++){const x=k<0?k*260:X[k],y=k<0?-k*36:Y[k];P.push([f1(x*q+dx+(caso(k,seme)-.5)*150*q),f1(y*q+dy-caso(k+9,seme)*170*q)])}const parti=[];
  for(let i=0;i<P.length-1;i+=7){const S=P.slice(Math.max(0,i-2),i+10),kk=bio(Math.max(0,i-2)),t=tinte[kk],x0=P[i][0]-(i?0:200),x1=(P[i+7]??[P.at(-1)[0]+500])[0]+3,yb=Math.max(...S.map(s=>s[1]))+640,ya=Math.min(...S.map(s=>s[1]))-60,d=`M${S[0][0]-400} ${yb}L${S[0][0]-400} ${S[0][1]+40}L`+(kk?tondo(S,30).slice(1).replace(/Z$/,''):curva(S).slice(1))+`L${S.at(-1)[0]+500} ${S.at(-1)[1]+90}V${yb}Z`;
    parti.push({box:[f1(x0),f1(ya),f1(x1-x0),f1(yb-ya)],d:dentro(`M${x0} ${ya}H${x1}V${yb}H${x0}Z`,p(d,t[1]),dentro(d,`<path d="${d}" transform="translate(-16 14)" fill="${t[0]}"/>`))})}return parti}
export const CRESTE=[()=>cresta(.34,330,150,[['#A9DEBB','#8FCBA9'],['#C6C2EA','#ADA8DC'],['#7F8FD6','#6A7AC6']],3),()=>cresta(.62,150,60,[['#8FD79C','#6fbf82'],['#B4A9DD','#988CC9'],['#93AEE8','#7690D6']],8)];
// i cartelli di legno all'inizio di ogni tratto: quanto rende un passo da qui in poi
export const cartello=(testo,t)=>({box:[-62,-112,124,118],d:terra(2,1,22,5)+vol(rr(-6,-70,12,72,5),'legno',{luce:[4,0]})+su(tondo([[-54,-106],[34,-106],[58,-83],[34,-60],[-54,-60]],8),rr(-6,-70,12,72,4),'#8A4B2A',2,6,.5)+vol(tondo([[-54,-106],[34,-106],[58,-83],[34,-60],[-54,-60]],8),t,{luce:[4,5],lampo:[-34,-98,11,3,-6]})+scritta(-6,-72.500,testo,29,'#FFF9EC')});
if(process.argv[1]?.endsWith('montagna.mjs'))console.log(X.map((x,k)=>k+':'+x+','+Math.round(Y[k])).join(' '),CAP[17],CAP[27],(pezzo(0,3).d.length/1024|0)+'KB',(pezzo(9,12).d.length/1024|0)+'KB',(pezzo(24,27).d.length/1024|0)+'KB');
