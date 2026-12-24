import {T,rr,el,arco,tondo,ell,p,tr,g,dentro,vol,su,terra,moneta,svg} from './mano.mjs';
const P={},L={};
// il palazzo: colonne cicciotte, frontone tondo, la moneta al centro
P.banca=()=>{const TT=tondo([[150,10],[286,82],[280,106],[20,106],[14,82]],[22,18,9,9,18]),TR=rr(24,104,252,24,8),CO=rr(48,124,204,98,4);
 const col=x=>su(rr(x+3,140,24,84,8),CO,T.lilla[3],7,3,.45)+vol(rr(x+3,136,24,84,6),'avorio',{luce:[8,0]})+tr(`M${x+11} 150V206`,'#E2C690',3,.75)+vol(rr(x-2,127,34,13,5),'avorio',{luce:[4,4]})+vol(rr(x-3,212,36,13,5),'avorio',{luce:[4,4]});
 const vaso=(x,s)=>g(`translate(${x} 236) scale(${s})`,vol(el(0,-32,19)+el(-12,-24,13)+el(13,-23,12),'verde',{luce:[5,5],lampo:[-7,-43,6,3,-28]}),vol('M-15 -18H15L11 4Q10 8 6 8H-6Q-10 8 -11 4Z','mattone',{luce:[5,0]}),vol(rr(-18,-22,36,9,4),'mattone',{luce:[4,3]}));
 return {box:'-14 -56 328 334',terra:264,cx:150,x:terra(150,264,152,11)+
  tr('M150 14V-44',T.avorio[1],5.5)+tr('M149.200 14V-44',T.avorio[0],2.6)+vol('M152 -44C166 -54 178 -34 200 -44V-16C178 -6 166 -26 152 -16Z','menta',{luce:[4,5]})+ell([150,-47,4.6],T.oro[1])+ell([149.2,-47.8,3.6],T.oro[0])+
  vol(CO,'lilla',{luce:[7,0]})+su(TR,CO,T.lilla[3],0,12,.6)+
  vol(arco(124,150,52,74),'bianco',{luce:[4,4]})+vol(arco(130,156,40,68),'notte',{luce:[7,5],poi:p('M130 196V156H170V178H130Z',T.luce[0],.0)})+vol('M134 178V176A16 16 0 0 1 166 176V178Z','luce',{luce:[4,4]})+tr('M150 160V178M132 179H168',T.notte[1],3)+tr('M150 180V224',T.notte[1],3)+[144,156].map(x=>ell([x,202,3.4],T.oro[1])+ell([x-.6,201.4,2.6],T.oro[0])).join('')+
  col(56)+col(92)+col(178)+col(214)+
  vol(TR,'avorio',{luce:[5,6]})+su(TT,TR,T.avorio[3],2,7,.6)+
  vol(TT,'viola',{luce:[6,9],lampo:[92,47,30,5.5,-28]})+vol(tondo([[150,34],[234,82],[230,92],[70,92],[66,82]],[14,8,6,6,8]),['#B79CFB','#8E6CE2','#fff'],{luce:[-4,-5]})+moneta(150,68,20)+
  vol(rr(34,222,232,16,7),'avorio',{luce:[148,223,120,9]})+vol(rr(18,236,264,16,7),'avorio',{luce:[148,237,136,9]})+vol(rr(2,250,296,17,8),'avorio',{luce:[148,251,152,10]})+
  vol('M126 222H174L178 238H122Z','corallo',{luce:[5,0]})+vol('M122 236H178L182 252H118Z','corallo',{luce:[6,0]})+vol('M118 250H182L186 267H114Z','corallo',{luce:[7,0]})+tr('M123.500 237H176.500M119.500 251H180.500',T.corallo[1],2.6)+
  vaso(26,1)+vaso(274,1)}};
// lo sfondo: grandi forme calme, tre lilla vicini; il caveau esce dal bordo destro
L.banca=()=>{const X=1130,Y=655,muro='#E4DAFF',m2='#DACDFF';
 const cerchi=(r,t,l)=>vol(el(X,Y,r),t,{luce:l||[X-r*.05,Y-r*.06,r*.965,r*.95]});
 const V1=['#CDBCFB','#B49EF1','#E3D8FF'],V2=['#DCD0FF','#BFABF6','#EFE8FF'],V3=['#C7B4FA','#AB93EC','#E3D8FF'],O=['#FFE7AE','#EBC67F','#FFF6DC'],R=['#F1EAFF','#B7A1F2','#FFFFFF'];
 const bull=[...Array(18)].map((_,i)=>{const a=(i+.5)/18*Math.PI*2,x=X+318*Math.cos(a),y=Y+318*Math.sin(a);return ell([x+3,y+3,15],'#A58CE8',.55)+vol(el(x,y,14),O,{luce:[3.4,3.4]})}).join('');
 const den=[...Array(10)].map((_,i)=>g(`rotate(${i*36+9} ${X} ${Y})`,vol(rr(X-19,Y-246,38,54,12),V1,{luce:[5,5]}))).join('');
 const raggi=[...Array(5)].map((_,i)=>g(`rotate(${i*72-18} ${X} ${Y})`,p(rr(X-9,Y-128,18,120,9),R[1]),p(rr(X-9,Y-128,11,120,5.5),R[0]),vol(el(X,Y-132,19),R,{luce:[4,4],lampo:[X-6,Y-139,6,3.4,-28]}))).join('');
 const righe=[...Array(9)].map((_,i)=>{const x=600+(i-4)*150,b=600+(i-4)*400;return `<path d="M${x} 880L${b} 1210" stroke="#B9A4F3" stroke-width="7" fill="none"/>`}).join('');
 const luce=(x)=>p(`M${x} 330L${x+120} 392V742L${x} 680Z`,'#F1EBFF');
 return `<rect width="1200" height="1200" fill="${muro}"/>`+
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
  g(`translate(8 12)`,`<circle cx="${X}" cy="${Y}" r="96" fill="none" stroke="#A58CE8" stroke-width="22" opacity=".6"/>`)+raggi+`<circle cx="${X}" cy="${Y}" r="96" fill="none" stroke="${R[1]}" stroke-width="24"/><circle cx="${X-2.5}" cy="${Y-3}" r="96" fill="none" stroke="${R[0]}" stroke-width="17"/>`+vol(el(X,Y,42),R,{luce:[7,7],lampo:[X-14,Y-17,11,5,-28]})};
export {P,L};
