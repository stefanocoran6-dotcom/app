// Gli sfondi, seconda parte: gli interni e la città. Quadro 1200x1200, appoggiato in basso. a = i colori del posto (vedi aria() in mano.js).
import {T,R,rr,el,arco,tondo,curva,onde,nube,p,tr,ell,g,dentro,vol,su,fino,tinta,moneta,cespuglio,albero,cipresso,ciuffo,colle,fiore,foglia,vaso,fumo,comignolo,finestra,porta,lampione,bandierina,tegole,mesci} from './mano.js';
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
