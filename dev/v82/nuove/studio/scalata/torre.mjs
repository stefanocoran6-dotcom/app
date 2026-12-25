// Il torrione della sfida in due: la roccia con le quote scritte, la valle, il cielo che cambia salendo. Unità = quelle della marionetta (Rally è alto 165).
// quota(c) = altezza sul torrione di un capitale: ogni raddoppio vale D; sotto i 100.000 scende dritto fino a zero. In SVG y = -quota.
import {T,R,rr,el,arco,tondo,curva,ell,p,tr,g,dentro,vol,su,terra,moneta,ciuffo,fiore,nube,colle,albero,cespuglio,mesci,ombra,lampo} from '/home/user/app/dev/v82/nuove/sito/mano.js';
import {scritta} from '/home/user/app/dev/v82/nuove/studio/come-rally/lettere.mjs';
export const D=300,FONDO=-Math.LOG2E*D,quota=c=>c>=1e5?D*Math.log2(c/1e5):D*Math.LOG2E*(c/1e5-1);
const ROCCIA=['#DAD0EA','#AC9FCB','#F3EEFB','#7F72A8'],NEVE=['#FFFFFF','#D3D9F3','#FFFFFF','#A9B3DE'],E=x=>String(x).replace(/\B(?=(\d{3})+$)/g,'.')+' €';
const caso=s=>()=>(s=Math.imul(s^s>>>15,2246822519)+0x9e3779b9|0,((s^s>>>13)>>>0)/4294967296);
// il fianco della roccia: un bordo a gradoni morbidi, sempre lo stesso per la stessa altezza
const fianco=(y,lato)=>{const u=(y+lato*61)/118,q=Math.floor(u),f=u-q,r=i=>((Math.sin(i*12.9898+lato*4.1)*43758.5453)%1+1)%1,a=r(q),b=r(q+1),k=f<.74?a:a+(b-a)*((f-.74)/.26);return lato*(100+k*19+Math.sin(y*.05+lato)*1.6)};
const sagoma=(y0,y1,passo=20)=>{const S=[],n=Math.round((y0-y1)/passo);for(let i=0;i<=n;i++){const y=y0-(y0-y1)*i/n;S.push([+fianco(y,-1).toFixed(1),+y.toFixed(1)])}const Dd=[];for(let i=0;i<=n;i++){const y=y1+(y0-y1)*i/n;Dd.push([+fianco(y,1).toFixed(1),+y.toFixed(1)])}return curva(S)+'L'+curva(Dd).slice(1)+'Z'};
// una targa di legno inchiodata alla roccia, con la cifra
const targa=(y,testo,t='legno',scuro='#FFF4DE',w=178,h=42,corpo=25)=>su(rr(-w/2,y-h/2,w,h,11),rr(-110,y-60,220,120,4),ROCCIA,4,6,.5)+vol(rr(-w/2,y-h/2,w,h,11),t,{luce:[4,4.5],lampo:[-w*.36,y-h*.3,14,3.4,-6]})+ell([-w/2+11,y,3.4],T.oro[1])+ell([w/2-11,y,3.4],T.oro[1])+scritta(0,y+corpo*.355,testo,corpo,scuro);
const sasso=(x,y,w,h,q=.5)=>vol(rr(x-w/2,y-h/2,w,h,Math.min(w,h)*.42),[mesci(ROCCIA[0],ROCCIA[2],q),mesci(ROCCIA[0],ROCCIA[1],.55),'#fff'],{luce:[4,4]});
/* il fusto: tutta la sagoma in un pezzo solo, senza giunte */
export const fusto=(y0,y1)=>({box:[-140,y1,280,y0-y1],d:vol(sagoma(y0,y1),['#C9BDE0','#A597C6','#DDD4EE','#7F72A8'],{luce:[12,0]})});
/* i massi, un tratto alla volta: file di pietre tonde, muschio in basso, neve in alto, ogni tanto una vena d'oro */
export function tratto(y0,y1,seme){const c=caso(seme),neve=y=>-y>980,prati=y=>y>60;let d='',fuori='';
  for(let y=y0,k=0;y>y1+20;k++){const h=48+c()*22,a=fianco(y-h/2,-1)+7,b=fianco(y-h/2,1)-13,n=c()<.42?2:3,T=[a];for(let i=1;i<n;i++)T.push(a+(b-a)*(i/n+(c()-.5)*.2));T.push(b);
    for(let i=0;i<n;i++){const x=T[i]+2.5,w=T[i+1]-T[i]-5,hh=h-5-c()*7,q=c(),t=[mesci('#DAD0EA',q<.5?'#EFE9F9':'#CBBFE2',Math.abs(q-.5)*1.5),mesci('#B4A7D2','#A495C6',q),'#F8F4FE'];
      d+=vol(rr(x,y-hh,w,hh,Math.min(17,hh*.4,w*.4)),t,{luce:[4.5,5.5],lampo:c()<.3?[x+w*.2,y-hh*.74,Math.min(11,w*.16),3,-8]:undefined});
      if(c()<.2)d+=tr(`M${(x+w*.55).toFixed(1)} ${(y-hh+6).toFixed(1)}l-6 9l7 7l-4 8`,t[1],3.4);
      else if(c()<.09)d+=vol(el(x+w*.45,y-hh*.45,7,5.5),'oro',{luce:[2,2]})+vol(el(x+w*.45+13,y-hh*.45+5,4.5,3.8),'oro',{luce:[1.500,1.500]})
      if(prati(y)&&c()<.3||c()<.07)d+=vol(tondo([[x+3,y-hh+1],[x+w-3,y-hh-1],[x+w-5,y-hh+9],[x+w*.66,y-hh+7],[x+w*.5,y-hh+15],[x+w*.3,y-hh+8],[x+5,y-hh+11]],5),['#74CE7E','#4aa864','#A9E8A6'],{luce:[2,3]});
      else if(neve(y)&&c()<.62)d+=vol(tondo([[x+2,y-hh+2],[x+w*.3,y-hh-4],[x+w*.7,y-hh-4],[x+w-2,y-hh+2],[x+w-6,y-hh+9],[x+w*.6,y-hh+7],[x+w*.4,y-hh+12],[x+6,y-hh+8]],5),NEVE,{luce:[2,3]})}
    const l=k%2?1:-1;if(c()<.42){const X=fianco(y-h,l);if(neve(y))fuori+=vol(tondo([[X+l*13,y-h+2],[X-l*4,y-h-9],[X-l*34,y-h-6],[X-l*42,y-h+5],[X-l*18,y-h+11]],7),NEVE,{luce:[3,3]});else fuori+=vol(tondo([[X+l*17,y-h-4],[X-l*6,y-h-10],[X-l*34,y-h-7],[X-l*38,y-h+5],[X+l*8,y-h+11]],8),['#EFE9F9','#B4A7D2','#fff'],{luce:[3,4]})+(c()<.75?ciuffo(X-l*(2+c()*18),y-h-6,.95+c()*.4):'')+(c()<.5?fiore(X-l*(8+c()*14),y-h-21,['#FF7F68','#FFCF3F','#FF9DC0'][c()*3|0],5):'')}
    y-=h}
  return{box:[-140,y1-40,280,y0-y1+60],d:d+fuori}}
/* le quote: ogni targa vale il doppio di quella sotto */
export const QUOTE=[12500,25000,50000,1e5,2e5,4e5,8e5,16e5,32e5,64e5,128e5];
export const targhe=()=>QUOTE.slice(2).map(c=>({c,y:-quota(c),svg:targa(-quota(c),E(c),c===1e5?'corallo':'legno')}));
export const targa1=c=>{const y=-quota(c),l=E(c).length>12?204:178;return{box:[-l/2-6,y-30,l+12,62],d:targa(y,E(c),c===1e5?'corallo':'legno',undefined,l)}};
// la riga del milione: d'oro, con le due monete
export const milione=()=>{const y=-quota(1e6);return{box:[-150,y-34,300,68],d:vol(rr(-128,y-25,256,50,16),'oro',{luce:[4,5],lampo:[-92,y-15,20,4,-5]})+moneta(-106,y,13)+moneta(106,y,13)+scritta(0,y+10,'1.000.000 €',28,'#7A4B06')}};
/* la valle: il prato dove si cade, le colline, le montagne lontane */
export const TERRA=-FONDO+104;
export const prato=()=>{const y=TERRA;return{box:[-760,y-60,1520,900],d:colle([[-760,y-8],[-420,y-22],[-120,y-4],[160,y-12],[470,y-26],[760,y-6]],['#7FD388','#4FAE67','#A9E8A6','#2A6F45'],y+840,15)+R(16,i=>ciuffo(-700+i*92+(i*37)%31,y+16+(i*53)%70,1.1))+R(12,i=>fiore(-660+i*113,y+34+(i*71)%80,['#FF7F68','#FFCF3F','#FF9DC0','#FFFFFF'][i%4],6))+vol(el(0,y+6,150,26),['#6CC47A','#459B5D','#8fdc98'],{luce:[0,5]})}};
export const colline=()=>{const y=TERRA;return{box:[-900,y-330,1800,1100],d:colle([[-900,y-150],[-620,y-226],[-420,y-150],[-235,y-226],[-60,y-140],[90,y-150],[290,y-262],[520,y-150],[700,y-190],[900,y-150]],['#A5DDB6','#7CC79A','#C9F0CF','#4c9a70'],y+760,13)+[[-600,y-206,1],[-286,y-204,.8],[-240,y-212,1.1],[-196,y-198,.75],[232,y-232,.9],[284,y-246,1.200],[338,y-236,.85]].map(([x,yy,k])=>albero(x,yy+18,84*k,['#7CC79A','#5aac7e','#A5DDB6'])).join('')+colle([[-900,y-40],[-600,y-96],[-420,y-60],[-300,y-104],[-120,y-46],[60,y-34],[250,y-60],[420,y-126],[640,y-70],[900,y-50]],['#92D89C','#68BC7B','#B9EDBC','#3f8f5c'],y+760,14)+[[-610,y-66,1.1],[-352,y-72,1.150],[-300,y-80,.85],[384,y-98,1.100],[436,y-104,.85],[650,y-60,.9]].map(([x,yy,k])=>albero(x,yy+14,96*k,['#74CE7E','#4aa864','#A9E8A6'])).join('')}};
const cima=(x,y,w,h,q)=>{const m=c=>mesci(c,'#CFE6FF',q),b=y+h,d=tondo([[x-w,b],[x-w*.56,y+h*.46],[x-w*.36,y+h*.4],[x-w*.07,y],[x+w*.07,y],[x+w*.3,y+h*.33],[x+w*.5,y+h*.4],[x+w,b]],Math.min(26,w*.08)),N=y+h*.34;
  return p(d,m('#9DB2E6'))+dentro(d,`<path d="M${x+w*.02} ${y-10}L${x+w*.14} ${y+h*.24}L${x+w*.02} ${y+h*.44}L${x+w*.2} ${b}H${x+w*1.1}V${y-10}Z" fill="${m('#7F95D8')}"/><path d="M${x-w} ${b}L${x-w*.42} ${y+h*.5}L${x-w*.3} ${y+h*.7}L${x-w*.5} ${b}Z" fill="${m('#B7C8F0')}"/>`,
    p(tondo([[x-w,y-20],[x+w,y-20],[x+w,N-h*.02],[x+w*.24,N-h*.05],[x+w*.15,N+h*.06],[x+w*.05,N-h*.04],[x-w*.05,N+h*.1],[x-w*.15,N-h*.02],[x-w*.24,N+h*.05],[x-w,N-h*.03]],9),mesci('#FFFFFF','#E3F0FF',q))+`<path d="M${x+w*.02} ${y-14}L${x+w*.1} ${y+h*.16}L${x+w*.05} ${N-h*.03}L${x+w*.15} ${N+h*.07}L${x+w*.24} ${N-h*.04}L${x+w} ${N}V${y-20}Z" fill="${mesci('#D5DEF8','#CFE6FF',q)}"/>`)};
export const monti=()=>{const y=TERRA-240;return{box:[-1000,y-420,2000,1100],d:cima(-610,y-190,330,520,.62)+cima(560,y-300,360,620,.62)+cima(-90,y-330,300,640,.55)+cima(-300,y-300,300,620,.24)+cima(300,y-190,300,520,.24)+cima(690,y-170,320,480,.2)+cima(-680,y-90,300,420,.2)+p(`M-1000 ${y+230}H1000V${y+680}H-1000Z`,'#A5DDB6')}};
export const nuvola=(s=1,t=NEVE)=>({box:[-10*s,-104*s,216*s,112*s],d:vol(nube(0,0,s),t,{luce:[3*s,7*s]})});
/* il mare di nuvole al milione: una fila dietro e una davanti */
export const mare=(davanti)=>({box:[-900,-150,1800,240],d:R(11,i=>{const x=-930+i*172,s=1.15+((i*7)%5)*.12;return vol(nube(x,(i%2?26:0)+(davanti?34:0),s),davanti?NEVE:['#F4F0FF','#CFC9EE','#fff'],{luce:[4,9]})})});
/* il banco di nuvole che copre la roccia sotto il rifugio: denso in basso, a sbuffi in alto e ai lati. (0,0) = il centro in alto */
export const banco=()=>{const caso=(a,b=0)=>{const s=Math.sin(a*91.7+b*213.3)*9371.3;return s-Math.floor(s)},file=[[70,520,.95,5],[150,610,1.2,6],[245,670,1.4,7],[345,700,1.5,7],[450,690,1.55,7],[560,640,1.5,6]];
  return{box:[-860,-60,1720,760],d:p(rr(-600,175,1190,560,90),'#EDE8FC')+file.map(([y,w,s,n],r)=>Array.from({length:n},(_,i)=>{const x=-w+(i+.5)*(2*w/n)-100*s+(caso(i,r)-.5)*70;return vol(nube(+x.toFixed(1),+(y+(caso(r,i)-.5)*34).toFixed(1),+(s*(.88+caso(i+3,r)*.26)).toFixed(2)),NEVE,{luce:[4,9]})}).join('')).join('')}};
if(process.argv[1]?.endsWith('torre.mjs')){console.log(FONDO,quota(5e4),quota(1e6),quota(2e6))}
