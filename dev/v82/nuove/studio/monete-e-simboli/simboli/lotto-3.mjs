// Lotto 3: la Borsa del riso di Dojima (Osaka, 1730) e la Borsa di Hendrick de Keyser (Amsterdam, 1611).
import {T,R,rr,el,tondo,curva,p,tr,ell,g,dentro,vol,su,fino,f,tinta,tegole,moneta} from '../../../sito/mano.js';
export const S={};

/* ---------- i ferri di questo lotto: pesano meno, il risultato è lo stesso ---------- */
// una scatola dagli angoli tondi e un arco pieno, scritti in coordinate relative: metà del peso
const sc=(x,y,w,h,r=3)=>{r=Math.max(0,Math.min(r,w/2,h/2));const o=(X,Y)=>`a${f(r)} ${f(r)} 0 0 1 ${f(X)} ${f(Y)}`;return r<.4?`M${f(x)} ${f(y)}h${f(w)}v${f(h)}h${f(-w)}z`:`M${f(x+r)} ${f(y)}h${f(w-2*r)}${o(r,r)}v${f(h-2*r)}${o(-r,r)}h${f(2*r-w)}${o(-r,-r)}v${f(2*r-h)}${o(r,-r)}z`};
const ar=(x,y,w,h)=>`M${f(x)} ${f(y+h)}v${f(w/2-h)}a${f(w/2)} ${f(w/2)} 0 0 1 ${f(w)} 0v${f(h-w/2)}z`;
// scatole [x,y,w,h,r] tutte della stessa tinta: un tracciato per l'ombra e uno per la luce. Lo stesso per gli archi pieni [x,y,w,h]
const casse=(P,t,dx=3,dy=3)=>p(P.map(a=>sc(...a)).join(''),tinta(t)[1])+p(P.map(([x,y,w,h,r])=>sc(x,y,w-dx,h-dy,r)).join(''),tinta(t)[0]);
const archi=(P,t,d=2)=>p(P.map(a=>ar(...a)).join(''),tinta(t)[1])+p(P.map(([x,y,w,h])=>ar(x,y,w-d,h-d)).join(''),tinta(t)[0]);
// barre tonde [x,y,lunga] alte h: due tratti soli
const barre=(P,h,t,dx=2.4,dy=2.4,prima=0)=>tr(P.map(([x,y,w])=>`M${f(x+h/2)} ${f(y+h/2)}h${f(w-h)}`).join(''),tinta(t)[1],h)+tr(P.map(([x,y,w])=>`M${f(x+(h-dy)/2-prima)} ${f(y+(h-dy)/2)}h${f(w-dx-h+dy+prima)}`).join(''),tinta(t)[0],f(h-dy));
// palline [x,y,rx,ry] con la loro mezzaluna d'ombra
const palle=(P,t,q=.2)=>p(P.map(([x,y,a,b=a])=>el(x,y,a,b)).join(''),tinta(t)[1])+p(P.map(([x,y,a,b=a])=>el(x-a*q/2,y-b*q/2,a*(1-q/2),b*(1-q/2))).join(''),tinta(t)[0]);
// una corda, un braccio, un'asta: il tratto scuro e sopra quello chiaro
const asta=(d,t,w,dx=-.6,dy=-.8,q=.64)=>tr(d,tinta(t)[1],w)+g(`translate(${dx} ${dy})`,tr(d,tinta(t)[0],f(w*q)));
// una parete con la fascia in ombra a destra; il «poi» non vuoto la tiene ritagliata anche in piccolo, senno' il muro scivola a sinistra
const muro=(d,t,dx)=>vol(d,t,{luce:[dx,0],poi:' '});
// tanti puntini tondi con un tracciato solo: tratti lunghi niente con la punta tonda
const punti=P=>P.map(([x,y])=>`M${f(x)} ${f(y)}h.01`).join('');
// un tracciato in coordinate assolute (M L C Q A) spostato e scalato: cosi' tante figure stanno in un tracciato solo
const f1=x=>+(+x).toFixed(1),muovi=(d,x,y,s)=>d.replace(/A([\d.]+) ([\d.]+) 0 (\d) (\d) (-?[\d.]+) (-?[\d.]+)|(-?[\d.]+) (-?[\d.]+)/g,(_,a,b,l,w,X,Y,u,v)=>a?`A${f1(a*s)} ${f1(b*s)} 0 ${l} ${w} ${f1(x+X*s)} ${f1(y+Y*s)}`:`${f1(x+u*s)} ${f1(y+v*s)}`);
// una fila di n cose
const N=(n,fn)=>Array.from({length:n},(_,i)=>fn(i));
// chi si vede di spalle: la pelle, i capelli e i cappelli neri
const PELLE=['#EDB184','#CB8852'],CAPO=['#3A3157','#231C3D'];

/* ---------- Dojima ---------- */
// le tinte di Osaka: tegole grigio-blu, legno scuro, assi nere, paglia, indaco, terra battuta  [luce, ombra, lampo, segno]
const TEGOLA=['#8296C8','#5B6CA2','#B3C3E8','#43528A'],SCURO=['#8A5C48','#613D31','#B5826A','#432721'],ASSI=['#514F7C','#363459','#7674A4','#242242'],
  PAGLIA=['#F6C552','#D0922E','#FFE595','#9C6A1C'],INDACO=['#4B60C4','#323F92','#8798EA','#212A6B'],STRADA=['#F0D3A4','#CFA670','#FFE9C8','#A87A45'];
// un tetto di tegole visto dal lato della gronda: dal colmo (a0..a1, y0) alla gronda (b0..b1, y1), punte appena all'insù
const falda=(a0,a1,y0,b0,b1,y1,n,alza=5,punta=4,t=TEGOLA)=>{
  const yb=q=>y1-alza*Math.abs(2*q-1)**3,A=q=>a0+(a1-a0)*q,B=q=>b0+(b1-b0)*q,C=q=>`${f(A(q)+(B(q)-A(q))*.3)} ${f(y0+(y1-y0)*.72)}`,
    q=i=>(i+.5)/n,r=(b1-b0)/n*.36,
    D=`M${f(a0)} ${f(y0)}Q${C(0)} ${f(b0-3)} ${f(yb(0)-punta)}Q${f(b0-3)} ${f(yb(0)+3)} `+curva(Array.from({length:7},(_,i)=>[B(.03+i*.94/6),yb(.03+i*.94/6)+5])).slice(1)+`Q${f(b1+3)} ${f(yb(1)+3)} ${f(b1+3)} ${f(yb(1)-punta)}Q${C(1)} ${f(a1)} ${f(y0)}Z`,
    file=R(n-1,i=>`M${f(A((i+1)/n))} ${f(y0+3)}Q${C((i+1)/n)} ${f(B((i+1)/n))} ${f(yb((i+1)/n))}`),
    bocche=punti(Array.from({length:n},(_,i)=>[B(q(i)),yb(q(i))+3]));
  return{D,d:vol(D,t,{luce:[0,4]})+tr(file,t[1],2.200)+tr(bocche,t[3],r*2+1.200)+g('translate(-.7 -.7)',tr(bocche,t[0],r*2-1))}};
// una balla di riso di tre quarti: il corpo con le corde, il fondo di paglia legato a croce
const balla=(x,y)=>p(`M${x} ${y-12}H${x+20}C${x+29} ${y-12} ${x+29} ${y+12} ${x+20} ${y+12}H${x}Z`,PAGLIA[1])+p(`M${x} ${y-12}H${x+20}C${x+27.500} ${y-12} ${x+28} ${y+6.500} ${x+18.500} ${y+6.500}H${x}Z`,PAGLIA[0])+
  ell([x,y,9.500,12.200],PAGLIA[1])+ell([x-.4,y-.5,8.300,10.800],PAGLIA[2])+fino(tr(`M${x-3} ${y-8}l-1 2.500M${x+4} ${y-7}l-1 2M${x-5.500} ${y+4.500}l1.500 2M${x+4.500} ${y+5}l-1 2`,PAGLIA[0],1.600))+
  tr(`M${x+9} ${y-11.500}Q${x+17} ${y} ${x+9} ${y+11.500}M${x+18} ${y-11.500}Q${x+26} ${y} ${x+18} ${y+11.500}M${x-7.500} ${y-1}Q${x} ${y+1.500} ${x+7} ${y-1}M${x-.5} ${y-10.500}Q${x+1.500} ${y} ${x-.5} ${y+9.500}${el(x,y,1.100)}`,PAGLIA[3],2);
// un mercante di Osaka visto di spalle: codino, kimono, fascia col nodo dietro. Origine tra i piedi.
// posa: «libro» = si ripara col registro, «corre» = scappa a braccia alte, «testa» = si copre la testa con le mani
const osaka=(x,y,s,t,obi,posa,a=0)=>{const C=posa==='corre',[buio,luce,mani]={
    libro:['M-7 -34C-13 -38 -14 -46 -11 -56L-20 -55C-25 -44 -22 -31 -12 -25ZM7 -34C13 -38 14 -46 11 -56L20 -55C25 -44 22 -31 12 -25Z','M-9 -34.500C-14 -39 -16 -47 -13.500 -56L-20 -55C-25 -44 -22 -31 -12 -25ZM10 -36C14.500 -40 15.500 -47 13 -56L18.500 -55C22.500 -45 20.500 -34 12 -27.500Z',[15.500,-60]],
    corre:['M-6 -34C-13 -36 -17 -42 -19 -49L-28 -44C-27 -35 -21 -26 -11 -24ZM6 -34C13 -36 17 -42 19 -49L28 -44C27 -35 21 -26 11 -24Z','M-8 -34.500C-14.500 -37 -18.500 -42.500 -20.500 -48.200L-28 -44C-27 -35 -21 -26 -12.500 -24.500ZM6 -34C13 -36 17 -42 19 -49L26.500 -45C25 -37 20 -29.500 9.500 -27Z',[24,-48]],
    testa:['M-4 -30C-13 -29 -23 -32 -24 -40C-24 -46 -16 -51 -9.500 -53L-6 -46.500C-10 -45 -13.500 -42.500 -13 -40.500C-12.500 -38 -8 -37.500 -4 -37.500ZM4 -30C13 -29 23 -32 24 -40C24 -46 16 -51 9.500 -53L6 -46.500C10 -45 13.500 -42.500 13 -40.500C12.500 -38 8 -37.500 4 -37.500Z','M-4 -32.500C-13 -32 -22.500 -34 -23.500 -40.500C-23.500 -46 -16 -51 -9.500 -53L-7 -48.500C-11.500 -46.500 -16 -43.500 -15.500 -40.500C-15 -37 -9 -36 -4 -36ZM4 -32.500C12 -32 21 -34 21.500 -40.500C21.500 -45.500 15 -50.500 9 -53L6.500 -47.500C11 -45.500 14.500 -43 14.200 -40.500C13.500 -37 8 -36 4 -36Z',[7,-50]]}[posa],
    [mx,my]=mani,maniche=p(buio,t[1])+p(luce,t[0]),zampe=p(el(-mx,my,3.500)+el(mx,my,3.500),PELLE[0]);
  return g(`translate(${x} ${y}) rotate(${a}) scale(${s})`,
    tr(C?'M-5 -12L-12 -8M5 -12L9 -4':'M-5 -12V-4M5 -12V-4',PELLE[1],5)+p(C?rr(-19,-12,6,9,2.500)+rr(5,-4,10,4.500,2):rr(-10,-4.500,9,5,2.200)+rr(1,-4.500,9,5,2.200),'#FFFFFF')+
    p('M-8 -34C-13 -26 -15 -16 -15.500 -9.500Q0 -5 15.500 -9.500C15 -16 13 -26 8 -34Z',t[1])+p('M-8 -34C-13 -26 -15 -16 -15.400 -11.500Q-2 -7.500 11 -11.200C10.500 -18 9 -27 5 -34Z',t[0])+p('M-13 -25Q0 -21 13 -25L14 -19Q0 -15 -14 -19Z',T[obi][0])+p(rr(-4.500,-26.500,9,9.500,2.500),T[obi][1])+
    maniche+p(el(0,-35,5,3.400)+el(9.500,-42,2.800),PELLE[1])+ell([-9.500,-42,2.800],PELLE[0])+
    p(el(0,-43.500,9.800,9.600)+'M-2 -51L-3.800 -60.500Q0 -63.500 3.800 -60.500L2 -51Z',CAPO[1])+ell([-1.200,-44.600,8.200,8],CAPO[0])+tr('M-2.200 -54h4.400','#FFFFFF',2.200)+
    (posa==='libro'?casse([[-17,-68,34,9,2]],'crema',2,2.500)+tr('M-9 -68v8.500M9 -68v8.500',T.legno[3],1.600):'')+zampe)};
// il gatto col kimono indaco, tricolore come quelli delle stampe: origine tra i piedi
export const gatto=(x,y,s=1)=>g(`translate(${x} ${y}) scale(${s})`,
  asta('M-14 -14C-34 -8 -44 -24 -36 -40C-33 -46 -26 -45 -26 -39','bianco',9.500,-1,-1,.68)+
  palle([[-10,-2,9,5.500],[11,-2,9,5.500]],'bianco')+
  vol('M-17 -60C-22 -44 -26 -20 -28 -5C-14 2 14 2 28 -5C26 -20 22 -44 17 -60Z',INDACO,{luce:[6,3]})+tr('M5 -52C-1 -36 -4 -18 -3 -2',INDACO[3],2.400)+
  tr('M11 -57L-2 -42',T.bianco[1],5)+tr('M-11 -57L4 -41',T.bianco[0],5)+
  casse([[-26,-32,51,13,4]],'oro',4,3)+fino(tr(punti([[-16,-12],[-9,-8],[8,-13],[16,-8]]),INDACO[2],3.600))+
  // l'asta e la bandiera
  asta('M13 -30L62 -132','legno',5)+
  vol('M62 -135C78 -147 92 -122 110 -133C120 -139 130 -142 141 -140L128 -90C118 -94 110 -90 100 -86C84 -80 70 -101 43 -92Z','corallo',{luce:[4.500,5]})+
  // le maniche larghe e le zampe
  vol('M-19 -54C-12 -46 8 -46 22 -48L22 -39C14 -37 10 -32 4 -24C-8 -22 -20 -34 -19 -54Z',INDACO,{luce:[2,4]})+palle([[24,-43,6]],'bianco')+
  vol('M12 -58C22 -64 28 -72 34 -84L42 -80C44 -70 40 -52 30 -42C22 -42 14 -48 12 -58Z',INDACO,{luce:[3,3]})+palle([[36,-85,6.500]],'bianco')+
  // la testa
  (()=>{const H='M-27 -76C-27 -90 -27 -98 -23 -110C-16 -107 -12 -102 -8 -97Q0 -99 8 -97C12 -102 16 -107 23 -110C27 -98 27 -90 27 -76C27 -62 14 -55 0 -55C-14 -55 -27 -62 -27 -76Z';
    return vol(H,'bianco',{luce:[4,4]})+dentro(H,ell([24,-98,17,19],T.arancio[0]),ell([-25,-106,13,14],T.bruno[0]))})()+
  fino(p('M-21 -103L-19 -94L-13 -97Z',T.rosino[0])+p('M21 -103L19 -94L13 -97Z',T.rosino[0]))+
  ell([-10,-77,3.200,4],T.bruno[1])+ell([11,-77,3.200,4],T.bruno[1])+ell([-9,-78.600,1.200],'#fff')+ell([12,-78.600,1.200],'#fff')+
  ell([.5,-69,2.600,1.900],T.rosa[1])+tr('M-5 -64.500q2.700 3 5.500 0q2.700 3 5.500 0',T.bruno[1],1.8)+ell([-18,-68,4,2.600],T.rosino[0])+ell([19,-68,4,2.600],T.rosino[0]));

// la rana col grembiule che butta l'acqua: origine tra i piedi
export const rana=(x,y,s=1)=>g(`translate(${x} ${y}) scale(${s})`,
  // il braccio dietro e il secchio
  tr('M12 -44C24 -46 34 -54 44 -62',T.verde[1],8)+
  g('translate(54 -64) rotate(62)',vol(tondo([[-19,-15],[19,-15],[15,18],[-15,18]],3),'legno',{luce:[4,2]})+tr('M-17 -5h34M-15.500 9h31',T.iuta[1],3))+
  vol('M-10 -20C-26 -26 -36 -12 -28 -3L-34 0C-38 3 -34 6 -28 5H-8C-4 2 -4 -14 -10 -20Z','verde',{luce:[3,3]})+vol('M10 -20C26 -26 34 -12 26 -3L34 0C38 3 34 6 28 5H6C2 2 4 -14 10 -20Z','verde',{luce:[3,3]})+
  vol('M-20 -14C-26 -36 -16 -52 0 -52C18 -52 26 -36 20 -14C14 -4 -14 -4 -20 -14Z','verde',{luce:[4,3]})+
  vol('M-12 -40H14L20 -12Q4 -4 -17 -12Z','bianco',{luce:[3,3]})+tr('M-21 -27H21',T.corallo[0],4)+
  // la testa
  palle([[-14,-82,10],[15,-83,10]],'verde')+
  (()=>{const H='M-30 -62C-30 -76 -18 -82 0 -82C18 -82 30 -76 30 -62C30 -50 16 -44 0 -44C-16 -44 -30 -50 -30 -62Z';return vol(H,'verde',{luce:[4,4]})+dentro(H,p('M-32 -62Q0 -47 32 -64V-38H-32Z','#C6EFB4'))})()+tr('M-26 -61Q0 -47 27 -63',T.verde[3],2.400)+
  [-13,16].map(a=>ell([a,-83,7.200],'#fff')+ell([a+1.600,-83,4,4.600],T.bruno[1])+ell([a+3,-84.800,1.500],'#fff')).join('')+
  ell([-23.500,-67,4,2.600],T.rosa[0])+ell([25,-68,4,2.600],T.rosa[0])+
  // il braccio davanti
  asta('M-10 -42C2 -32 18 -36 34 -48','verde',9,-.8,-1.400,.72)+palle([[37,-51,6.500]],'verde'));

// la secchiata: un'onda come quelle delle stampe, che esce dal secchio e ricade in avanti. Origine: la bocca del secchio
const onda=(x,y,s)=>g(`translate(${x} ${y}) scale(${s})`,
  vol('M-.8 -13C7 -36 31 -50 57 -48C81 -46 99 -29 101 -3C102 11 98 23 91 32C90 15 81 2 67 -1C49 -5 31 3 12.500 12A14.200 4.500 62 0 1 -.8 -13Z','mare',{luce:[2.600,2.600]})+tr('M10 -10C21 -27 39 -35 57 -34C69 -33 78 -28 84 -20M18 0C28 -12 43 -18 57 -17C67 -16 76 -12 81 -5',T.mare[2],3.400)+
  (b=>g('translate(1.600 2)',p(b,T.mare[2]))+p(b,'#FFFFFF'))([[44,-49,4],[53,-52,6],[65,-51,7.500],[77,-46.500,8.500],[88,-38,8.500],[96.500,-27,8.500],[102,-14,8],[104,-.500,7.500],[102.500,12,6.500],[99,22.500,5.500],[94.500,31.500,4.500],[90,39,3.200]].map(c=>el(...c)).join(''))+
  ['M0 -9C4 -3 5.500 0 5.500 3.500A5.500 5.500 0 0 1 -5.500 3.500C-5.500 0 -4 -3 0 -9Z','M-.8 -8C2.500 -3 3.800 0 3.800 3A4.300 4.300 0 0 1 -5 3C-5 0 -3.500 -3 -.8 -8Z'].map((d,i)=>p([[41,23,.75],[59,19,.9],[75,27,.8],[65,44,.75],[83,51,.75],[47,45,.6]].map(q=>muovi(d,...q)).join(''),T.mare[1-i])).join(''));

S.dojima=()=>{
  const ACQUA=rr(-46,262,392,40,19),PT=rr(-36,178,136,70,2),PP=rr(-32,124,128,46,2),
    sopra=falda(-38,102,82,-49,113,126,12),sotto=falda(-34,98,162,-47,111,182,12,3,1),
    // le finestre di carta con la grata di legno: [x,y,larga,alta,stecche]
    grate=P=>casse(P.map(([x,y,w,h])=>[x-3,y-3,w+6,h+6,3]),'legno',2,2)+casse(P.map(([x,y,w,h])=>[x,y,w,h,1.500]),'luce',3,3)+tr(P.map(([x,y,w,h,n])=>R(n,i=>`M${f(x+w*(i+1)/(n+1))} ${y+1}v${h-2}`)+`M${x+1} ${y+h/2}h${w-2}`).join(''),SCURO[1],2),
    // un magazzino bianco visto dalla parte del frontone: ye = la gronda, ya = la punta, y1 = dove cominciano le assi nere
    tettoK=(c,h,ye,ya)=>{const m=ye-(ye-ya)*.4;return`M${c-h+2} ${ye-1.600}Q${f(c-h*.42)} ${f(m)} ${c} ${ya}Q${f(c+h*.42)} ${f(m)} ${c+h-2} ${ye-1.600}Q${c+h} ${ye} ${c+h-.2} ${ye+2.400}L${c+h-.8} ${ye+9.600}Q${c+h-1} ${ye+12} ${c+h-3} ${ye+10.400}Q${f(c+h*.4)} ${f(m+13)} ${c} ${ya+13}Q${f(c-h*.4)} ${f(m+13)} ${c-h+3} ${ye+10.400}Q${c-h+1} ${ye+12} ${c-h+.8} ${ye+9.600}L${c-h+.2} ${ye+2.400}Q${c-h} ${ye} ${c-h+2} ${ye-1.600}Z`},
    kura=(c,ye,ya,y1,davanti)=>{const x=c-25,M=`M${x} 248V${ye}L${c} ${ya+7}L${x+50} ${ye}V248Z`,TT=tettoK(c,33,ye,ya);
      return muro(M,'bianco',8)+su(TT,M,'bianco',0,6,.6)+casse([[x,y1,50,248-y1,0]],ASSI,8,0)+tr(R(5,i=>`M${f(x+50*(i+1)/6)} ${y1+5}V245`),ASSI[3],1.800)+barre([[x-2,y1-4,54]],6,'bianco')+(davanti?su(davanti,M,['#4B3F86','#4B3F86'],5,2,.3):'')+vol(TT,TEGOLA,{luce:[0,5]})+
        fino(dentro(TT,tr(R(5,i=>`M${f(c-(i+1)*6)} ${ya}v50M${f(c+(i+1)*6)} ${ya}v50`),TEGOLA[1],1.800)))+casse([[c-6,ya-5,12,15,4]],TEGOLA,2.500,2.500)},
    // le loro finestrelle, con la cornice grossa di intonaco: [centro, y, larga, alta]
    feritoie=P=>fino(p(P.map(([c,y,w,h])=>sc(c-w/2+2.600,y+2.600,w,h,3)).join(''),'#D3CAE8'))+casse(P.map(([c,y,w,h])=>[c-w/2,y,w,h,3]),'pietra',2.400,2.400)+p(P.map(([c,y,w,h])=>sc(c-w/2+5,y+4,w-11,h-9,1.500)).join(''),'#2F2D50')+p(P.map(([c,y,w,h])=>sc(c-w/2+7,y+6,w-13,h-11,1.500)).join(''),'#5C598C');
  return{box:[-52,-38,400,340],terra:[150,300,190,8],d:
    // il canale, con le onde a ventaglio delle stoffe giapponesi
    vol(ACQUA,'mare',{luce:[4,5]})+dentro(ACQUA,fino(tr(R(2,r=>R(17,i=>{const x=-26+i*22+(r%2)*11,y=291+r*11;return`M${x-9} ${y}a9 9 0 0 1 18 0M${x-4.500} ${y}a4.500 4.500 0 0 1 9 0`})),T.mare[2],2)))+
    // la banchina di pietra, la strada del mercato, i gradini fino all'acqua
    casse([[-42,253,384,19,4]],'pietra',4,4)+fino(tr('M-30 264h20M96 266h22M130 261h28M176 266h20',T.pietra[1],2.400))+casse([[-46,243,392,14,6]],STRADA,4,4.500)+
    casse([[28,253,38,8,3],[24,260,46,8,3],[20,267,54,9,3]],'avorio',3,3)+
    // i magazzini
    kura(315,146,104,206,tettoK(283,33,203,168)+sc(258,203,50,45,0))+kura(283,203,168,222)+feritoie([[315,150,26,24],[283,198,22,18]])+
    // la casa della Borsa: piano terra, primo piano, le finestre accese, la tenda sulla porta
    muro(PT,SCURO,9)+su(sotto.D,PT,SCURO,0,6,.5)+casse([[18,186,58,62,3]],SCURO,58,62)+casse([[22,197,50,51,2]],'luce',4,0)+tr('M47 222V247M23.500 240H68',T.luce[1],2.400)+casse(N(5,i=>[18.500+i*11.500,194,11,29,3]),INDACO,2.400,2)+fino(R(5,i=>ell([23+i*11.500,210.500,1.700,3.600,20],'#FFFFFF')))+asta('M15 194.500H79','legno',4.600)+sotto.d+
    muro(PP,SCURO,9)+su(sopra.D,PP,SCURO,0,7,.5)+grate([[-26,197,32,34,4],[-26,136,32,24,3],[16,136,32,24,3],[58,136,32,24,3]])+asta('M-34 153H98M-34 161H98'+R(9,i=>`M${-30+i*15.500} 153v8`),['#E9A05F','#A25A2C'],3.800,-.4,-.6,.68)+
      sopra.d+fino(tr('M-31 92Q-33 104 -38 113M-21 91Q-23 104 -27 116M-12 91L-14 101',TEGOLA[2],2.400))+casse([[-42,73,148,11,4]],TEGOLA,3,3)+tr('M-34 79H98',TEGOLA[1],1.800)+casse([[-47,68,12,18,4],[99,68,12,18,4]],TEGOLA,3,3)+
    // la lanterna di carta
    tr('M91 189.500V196',SCURO[3],2.400)+vol(el(91,212,13,15),'corallo',{luce:[3,3]})+fino(tr('M80 206q11 4 22 0M79 213q12 4 24 0M81 219q10 4 20 0',T.corallo[1],1.800))+casse([[84,194,14,5,2],[84,225,14,5,2]],ASSI,1.500,1)+
    // la piattaforma sul tetto e il gatto che manda lontano il prezzo
    fino(dentro(sopra.D,tr('M-1 94L12 66M69 94L82 66',TEGOLA[3],5.500,.4)))+asta('M23 54V80M43 54V80','legno',5)+asta('M4 54L-2 94M62 54L68 94','legno',5.500)+asta('M3 34V50M63 34V50M-2 35H68','legno',4)+casse([[-6,47,78,9,3]],'legno',4,3.500)+gatto(31,49,.6)+
    // le balle di riso
    g('translate(107 240) scale(.9)',[[0,0],[26,0],[52,0],[13,-22],[39,-22],[26,-44]].reverse().map(b=>balla(...b)).join(''))+
    // i mercanti che non vogliono smettere, coi piedi nella pozza; la rana che dice «si chiude»
    p(el(222,254,43,4.600),T.mare[0])+tr('M186 254h9M212 255.500h14M252 254h8',T.mare[2],1.800)+osaka(222,250,.66,['#A34860','#772C42'],'oro','testa')+osaka(199,254,.7,['#2FA39A','#1C7674'],'crema','libro')+osaka(247,254,.7,['#8E74D8','#6549B0'],'corallo','corre',10)+
    rana(139,190,.64)+onda(177,145,.86)+
    // la barca carica
    p(el(283,295,52,4.600),T.mare[1])+g('translate(270 266.500) scale(.86)',balla(32,0)+balla(0,0)+balla(16,-22))+
    vol('M230 271Q229 268 232 268H240Q243 268 244 271L246 276H314C326 275 333 268 338 260Q340 257 343 258L346 259.500Q348 261 347 264C342 280 332 295 316 296H246Q238 296 236 289Z','legno',{luce:[4,5]})+tr('M243 285H323',T.legno[3],2.400)+tr('M233 272H240',T.legno[2],2)}};

/* ---------- Amsterdam ---------- */
// mattoni rossi (quelli del cortile, più lontani, un po' più chiari), ardesia, pelo di topo
const MATT=['#DB6A50','#B04738','#F2987F','#86332B'],MATT2=['#E58B72','#C06550','#F7B29F','#8F4236'],ARDESIA=['#7C8EC2','#5768A0','#AEBEE6','#414F86'],TOPO=['#C9B4A8','#9D857A','#E6D8CF','#6B544B'];
const buco=(x,y,w,h)=>`M${f(x+w)} ${f(y+h)}V${f(y+w/2)}A${f(w/2)} ${f(w/2)} 0 0 0 ${f(x)} ${f(y+w/2)}V${f(y+h)}Z`; // un arco al contrario: buca la forma
// la topolina con cuffietta, grembiule e zoccoli che tira un sacco di monete più grande di lei: origine tra i piedi
export const topolina=(x,y,s=1)=>g(`translate(${x} ${y}) scale(${s})`,
  // il sacco con la toppa, la coda
  g('translate(50 0)',moneta(-12,-80,8,-18)+moneta(10,-82,8.5,14)+moneta(-1,-86,9)+
    vol('M-32 0C-42 -8 -40 -40 -14 -58H14C40 -40 42 -8 32 0Q0 6 -32 0Z','iuta',{luce:[6,6],lampo:[-16,-36,4,9,28]})+
    vol('M-13 -58C-20 -66 -20 -74 -16 -78Q0 -71 16 -78C20 -74 20 -66 13 -58Z','iuta',{luce:[4,3]})+casse([[-15,-62,30,7,3.500]],'corallo',2,2)+
    fino(casse([[4,-28,17,16,3]],'azzurro',2,2)+tr('M2 -30l4.500 4.500M23 -30l-4.500 4.500M2 -10l4.500 -4.500M23 -10l-4.500 -4.500',T.iuta[3],1.800)))+asta('M14 -7C22 -2 33 -3 35 -11C36.500 -17 29 -19 28 -14','rosa',4)+
  // gli zoccoli, la gonna, il grembiule
  casse([[-22,-6,16,8,3.500],[2,-6,16,8,3.500]],'sabbia',2,2)+
  g('rotate(-9)',vol('M-9 -40C-15 -28 -20 -14 -21 -5C-10 0 8 0 18 -5C18 -18 15 -30 9 -40Z','azzurro',{luce:[4,3]})+vol('M-11 -32L2 -32C5 -22 6 -12 6 -3C-4 -1 -14 -2 -20 -5C-19 -16 -15 -26 -11 -32Z','bianco',{luce:[2.400,2]})+
    // orecchio dietro, testa col musetto, cuffietta, orecchio davanti
    palle([[-9,-74,9]],TOPO)+ell([-10,-74,5.400],T.rosino[0])+
    vol('M-28 -47C-22 -55 -15 -69 0 -70C12 -70 19 -61 18 -51C17 -41 8 -35 -2 -35C-12 -35 -21 -38 -27 -42C-29 -43.500 -29.500 -45.500 -28 -47Z',TOPO,{luce:[3,3]})+
    vol('M-13 -67C-6 -78 12 -79 20 -68C27 -57 23 -41 12 -35C8 -44 6 -51 1 -57C-3 -62 -8 -65 -13 -67Z','bianco',{luce:[3,2.600]})+tr('M-13 -66C-6 -63 4 -55 11 -37',T.bianco[1],2.400)+
    palle([[11,-74,11.500]],TOPO)+ell([10,-74,7],T.rosino[0])+
    ell([-9.500,-53,2.700,3.400],T.bruno[1])+ell([-10.400,-54.400,1],'#fff')+ell([-28,-46,3.200,2.800],T.rosa[1])+ell([-6.500,-45,3.600,2.500],T.rosino[1],.7)+tr('M-22 -40q4 2.500 8 .5',TOPO[3],1.700)+fino(tr('M-23 -43l-9 3M-22 -41l-7 6',TOPO[3],1))+
    // il braccio e la corda sulla spalla
    tr('M48 -51Q29 -41 10 -41L-14 -26',T.corallo[1],3)+g('translate(-.2 -.7)',tr('M48 -51Q29 -41 10 -41L-14 -26',T.corallo[0],1.700))+asta('M4 -34L-8 -27',T.azzurro,8,-.8,-1)+palle([[-13,-26,4.600]],TOPO)));

// i mercanti di Amsterdam visti di spalle: cappello nero, capelli lunghi, colletto bianco, mantello, calze chiare, un'ombra ai piedi.
// P = [x, y, mantello, capelli, nastro del cappello, braccio]. Braccio: d/s = tende la mano a destra o a sinistra, a = la alza (tutti i pezzi girano nello stesso verso, se no si bucano)
const BRACCIA={d:['M7 -35L8 -26.500C12 -25.500 18 -25.500 25 -26L25 -33.500C19 -33.500 14 -34 7 -35Z','M7 -35L8 -29C12 -28.300 18 -27.800 25 -28.300L25 -33.500C19 -33.500 14 -34 7 -35Z',[27,-30]],
  s:['M-7 -35C-14 -34 -19 -33.500 -25 -33.500L-25 -26C-18 -25.500 -12 -25.500 -8 -26.500Z','M-7 -35C-14 -34 -19 -33.500 -25 -33.500L-25 -28.300C-18 -27.800 -12 -28.300 -8 -29Z',[-27,-30]],
  a:['M8 -34L9 -26C19 -27 25.500 -36 25.500 -47L18.500 -48C18 -40 15 -35 8 -34Z','M8 -34L9 -28.800C18 -30 23 -38 23 -47.400L18.500 -48C18 -40 15 -35 8 -34Z',[22,-50]]};
const olandesi=(P,s)=>{const uno=(d,q)=>muovi(d,q[0],q[1],s),t=d=>P.map(q=>uno(d,q)).join(''),
    // chi ha lo stesso colore sta nello stesso tracciato
    per=(i,fn)=>[...new Set(P.map(q=>q[i]))].map(k=>fn(k,P.filter(q=>q[i]===k))).join(''),B=(q,i)=>q[5]?uno(BRACCIA[q[5]][i],q):'';
  return fino(p(P.map(([x,y])=>el(x+2,y+.3,11,2.400)).join(''),'#BBA9D6'))+tr(t('M-5 -13L-5 -4M5 -13L5 -4'),'#F3EFFA',f(4.6*s))+p(t('M-11 0C-11 -6 -1 -6 -1 0ZM1 0C1 -6 11 -6 11 0Z'),CAPO[1])+
    per(2,(k,Q)=>p(Q.map(q=>uno('M-8 -36C-13 -31 -15.500 -22 -16 -14.500Q-12 -9.500 0 -10.500Q12 -9.500 16 -14.500C15.500 -22 13 -31 8 -36Z',q)+B(q,0)).join(''),k[1])+p(Q.map(q=>B(q,1)+uno('M-8 -36C-13 -31 -15.500 -22 -16 -16Q-3 -11.500 11 -15.500C10.500 -23 8 -32 3 -36Z',q)).join(''),k[0]))+
    fino(tr(t('M0 -30L0 -14'),'#1F1B45',f(1.8*s),.35))+p(P.map(q=>q[5]?uno(el(...BRACCIA[q[5]][2],3.700),q):'').join(''),PELLE[0])+
    p(t('M-11 -36.500C-12 -32 -6 -29 0 -29C6 -29 12 -32 11 -36.500Z'),T.bianco[1])+p(t('M-11 -36.500C-11.500 -33.500 -6 -31 0 -31C5 -31 10 -33.500 10 -36.500Z'),T.bianco[0])+
    per(3,(k,Q)=>p(Q.map(q=>uno('M-9.500 -48L-9.500 -39C-9.500 -34.500 -5 -33.500 0 -33.500C5 -33.500 9.500 -34.500 9.500 -39L9.500 -48Z',q)).join(''),k[1])+p(Q.map(q=>uno('M-9.500 -48L-9.500 -40C-9.500 -36 -5 -35.500 -1 -35.500C4 -35.500 6.500 -36.500 6.500 -40L6.500 -48Z',q)).join(''),k[0])+fino(tr(Q.map(q=>uno('M-5 -43Q-6 -40 -5 -36.500M0 -42L0 -36.500M5 -43Q6 -40 5 -36.500',q)).join(''),k[1],f(1.9*s))))+
    p(t('M-16 -47C-16 -40.800 16 -40.800 16 -47C16 -49.500 12 -50.800 8 -51.200L7.500 -59Q0 -62.500 -7.500 -59L-8 -51.200C-12 -50.800 -16 -49.500 -16 -47Z'),CAPO[1])+p(t('M-15 -47.600C-15 -43.600 11 -43.600 12.500 -47.600C11 -49.500 8 -50 5.500 -50.500L5 -59.500Q-1 -61.500 -7 -58.600L-7.500 -50.800C-11 -50.400 -15 -49.600 -15 -47.600Z'),CAPO[0])+
    per(4,(k,Q)=>tr(Q.map(q=>uno('M-7 -51.500Q0 -49.500 7 -51.500',q)).join(''),k,f(2.8*s)))};

S.borsa=()=>{
  const A=i=>20.5+35*i,C=i=>38+35*i,ACQUA=rr(-46,266,392,36,17),BASE=rr(-48,228,322,52,4)+[-30,74,178].map(x=>`M${x+78} 280V268C${x+78} 236 ${x} 236 ${x} 268V280Z`).join(''),
    // il muro del cortile, dietro: sei arcate su colonne
    MURO='M0 110H214V167H0Z'+R(6,i=>buco(A(i)-13.5,151.5,27,15.5)),ARCHI=R(6,i=>`M${f(A(i)-13.5)} 168v-3a13.5 13.5 0 0 1 27 0v3`),
    CASA_B='M-46 230V110H-38V96H-30V82H-12V96H-4V110H4V230Z',TETTO='M-10 112L16 82H216V112Z',TORRE=rr(212,46,56,184,2),
    // le finestrelle: [x,y,larga,alta]
    finestrelle=P=>casse(P,'bianco',2,2)+casse(P.map(([x,y,w,h])=>[x+2.600,y+2.600,w-5.200,h-5.200,1.500]),'luce',2.400,2.400)+fino(tr(P.map(([x,y,w,h])=>`M${f(x+w/2)} ${y+3}v${h-6}M${x+3} ${y+h/2}h${w-6}`).join(''),'#FFFFFF',1.700)),
    // i cartelli delle merci, appesi alle colonne
    cartelli=P=>tr(P.map(([x])=>`M${x-6} 174L${x} 167L${x+6} 174`).join(''),T.legno[3],1.500)+casse(P.map(([x])=>[x-10,172.500,20,19,3.200]),'legno',2,2)+p(P.map(([x])=>sc(x-8,174.500,15.400,14.400,2)).join(''),'#FFF1D6')+P.map(([x,d])=>g(`translate(${x-.3} 181.900) scale(.84)`,d)).join(''),
    mattoni=(P,k=MATT[1])=>fino(tr(P.map(([x,y])=>`M${x} ${y}h7M${x+4} ${y+5}h7`).join(''),k,2.200,.75)),
    // il pavimento a scacchi, in prospettiva verso il fondo
    piano=(x,y)=>f1(108+(x-108)*(y-92)/139),riga=[205,211,219,231],SCACCHI=R(3,r=>R(11,i=>(i+r)%2?'':`M${piano(-13+i*22,riga[r])} ${riga[r]}H${piano(9+i*22,riga[r])}L${piano(9+i*22,riga[r+1])} ${riga[r+1]}H${piano(-13+i*22,riga[r+1])}Z`)),
    VINO=['#A34860','#772C42'],BLU=['#4C5AA8','#303A78'],PETROLIO=['#2F938D','#1B6B67'],BRUNO=['#7F5A49','#573A2C'],PRUGNA=['#7A5BB0','#553B86'],
    BIONDO=['#E3B15A','#BC8534'],CASTANO=['#9A6242','#70412A'],ROSSO=['#D2733C','#A44F24'];
  return{box:[-50,-38,400,340],terra:[150,300,190,8],d:
    vol(ACQUA,'mare',{luce:[4,5]})+
    // i tre archi bassi sull'acqua, e la loro pietra che si specchia
    p('M-44 234H266V278H-44Z','#1F3F78')+p('M-44 266H266V282H-44Z',T.mare[1])+vol(BASE,'pietra',{luce:[4,4]})+fino(tr('M-44 247h8M-46 257h9M58 240h12M56 252h12M162 240h12M160 252h12M262 254h9',T.pietra[1],2.200))+casse([[3.500,231,11,12,2],[107.500,231,11,12,2],[211.500,231,11,12,2]],['#F3EFFA','#BDB4D3'],2,2)+
    dentro(ACQUA,p([[-48,18],[48,26],[152,26],[256,18]].map(([a,w])=>`M${a} 279H${a+w}V290q${-w/8} 4 ${-w/4} 0t${-w/4} 0t${-w/4} 0t${-w/4} 0Z`).join(''),'#7FB2EC')+tr('M-26 288q8 -4 16 0t16 0M84 296q8 -4 16 0t16 0M196 291q8 -4 16 0t16 0M284 293q8 -4 16 0t16 0M30 297q5 -3 10 0',T.mare[2],2.800))+
    // il cortile: il pavimento, il portico con l'ombra dentro, chi sta gia' contrattando la' sotto
    p('M4 205H212V231H4Z','#FFF1D6')+p(SCACCHI,'#D9CCE8')+p('M2 149H214V206H2Z','#4E477F')+p(R(6,i=>ar(A(i)-9,163,20,43)),'#8379BC')+
    fino(p([22,97,158,192].map(x=>muovi('M-13 0C-14 -14 -12 -26 -6 -29L-6 -37L-14 -38C-14 -42 -8 -43 -6.500 -43.500L-6 -52Q0 -55 6 -52L6.500 -43.500C8 -43 14 -42 14 -38L6 -37L6 -29C12 -26 14 -14 13 0Z',x,205,.62)).join(''),'#5D5499'))+
    // il tetto con gli abbaini
    p(TETTO,ARDESIA[0])+dentro(TETTO,fino(p([[62,89],[128,89],[89.500,97],[155.500,97],[18,105],[73,105],[150,105]].map(([x,y])=>`M${x} ${y-7}h11v7q-5.500 4.500 -11 0Z`).join(''),'#93A5D6')+tr(tegole(-4,89,20,11,4.500)+tegole(-9.500,97,21,11,4.500)+tegole(-4,105,20,11,4.500),ARDESIA[1],1.800)))+casse([[12,77,208,7,3]],ARDESIA,3,3)+
    p([38,108,178].map(x=>`M${x-11} 112V90L${x} 81L${x+11} 90V112Z`).join(''),MATT2[1])+p([38,108,178].map(x=>`M${x-11} 112V90L${x} 81L${x+7} 87V112Z`).join(''),MATT2[0])+archi([38,108,178].map(x=>[x-5.500,93,11,17]),'bianco',1.400)+archi([38,108,178].map(x=>[x-3.500,95,7,15]),'luce',1.500)+asta([38,108,178].map(x=>`M${x-13} 93L${x} 81L${x+13} 93`).join(''),'bianco',5)+
    // il muro con finestrelle e nicchie, gli archi, le colonne
    p(MURO,MATT2[0])+tr('M6 117H212M6 149.500H212',MATT2[1],2.600,.55)+tr(ARCHI,T.bianco[1],5.600)+g('translate(-.7 -.7)',tr(ARCHI,T.bianco[0],3.800))+
    finestrelle([0,2,3,5].map(i=>[A(i)-8.500,118,17,21]))+archi([1,4].map(i=>[A(i)-8.500,117.500,17,24]),'bianco',1.200)+archi([1,4].map(i=>[A(i)-5.700,120.300,11.400,21.200]),[T.pietra[1],T.pietra[1]],0)+p([1,4].map(i=>ar(A(i)-3,122.500,8.700,19)).join(''),T.pietra[0])+
    barre([[-6,141.500,226],[-6,108,226]],6.800,'bianco',3,2.500)+
    casse([...N(5,i=>[C(i)-4.500,170,9,32,0]),[2,170,5.500,32,0],[208.500,170,6,32,0]],'avorio',3,0)+barre([165,199.500].flatMap(y=>[...N(5,i=>[C(i)-7.500,y,15]),[0,y,9.500],[206.500,y,9]]),6.300,'bianco')+
    // la botte, il pepe, la balena, il tulipano: in piccolo spariscono, cosi' restano puliti gli archi e le colonne
    fino(cartelli([[38,casse([[-5.500,-6.500,11,13,4]],'legno',2.400,1)+tr('M-5 -2.500h10M-5 3h10',T.acciaio[1],1.600)],
      [73,tr('M-3 -7Q3 -2 1 6',T.verde[1],1.600)+p('M-3 -7C-9 -7 -9 -1 -7 1C-3 0 -2 -3 -3 -7Z',T.verde[0])+tr(punti([[1,-4],[4.500,-1],[-.5,1.500],[4,4]]),'#DB5341',4)+tr(punti([[4.200,-4.500],[0,-1],[2,2],[.5,5.500]]),'#FF7F68',4)],
      [143,p('M-9 1C-9 -5 -2 -6 2 -3C4 -1 5 -2 5 -4C3 -5 3 -8 5 -7L6.500 -5.500L8 -7C9.500 -7 9 -4 7 -3.500C7.500 3 4 6 -2 6C-7 6 -9 4 -9 1Z',T.azzurro[1])+p('M-8.500 2.500C-4 4 1 4 4 2C2 5 0 6 -2 6C-6 6 -8 4.500 -8.500 2.500Z','#DDF3FF')+ell([-5.500,-.5,1],T.notte[1])],
      [178,tr('M0 0V7',T.verde[1],1.800)+p('M0 7C-6 6 -6 1 -5 0C-2 1 0 4 0 7ZM0 7C5 6 6 2 5 1C2 2 0 4 0 7Z',T.verde[0])+p('M-5 -7Q-2.500 -6 -2 -4Q0 -8 2 -4Q2.500 -6 5 -7C6 0 3 2 0 2C-3 2 -6 0 -5 -7Z',T.corallo[0])]]))+
    // chi compra e chi vende: un'azione col sigillo rosso, una stretta di mano, uno che chiama
    casse([[49.500,180,12,15.500,1.500]],'crema',1.500,1.500)+fino(tr('M52.200 183.700h5.600M52.200 186.500h5.600',T.crema[3],1.200))+ell([58,190.500,2],T.corallo[0])+
    olandesi([[42.500,226,BLU,BIONDO,T.oro[0],'a'],[91.500,227,VINO,CASTANO,T.corallo[0],'d'],[124.500,227,PETROLIO,ROSSO,T.oro[0],'s'],[156.500,226,BRUNO,BIONDO,T.corallo[0],'a'],[192,228,PRUGNA,CASTANO,T.oro[0]]],.6)+
    // la casa-bottega col frontone a gradini
    p('M4 109H11V205L17 231H4Z','#4E477F',.24)+muro(CASA_B,MATT,8)+barre([[-49,107,13],[-41,93,13],[-6,107,13],[-14,93,13]],6,'bianco')+casse([[-33,77,24,8,3]],'bianco',2.400,2.400)+
    archi([[-28.500,99,15,20]],'bianco',1.600)+archi([[-26,101.500,10,17.500]],'luce',1.800)+finestrelle([[-38,126,14.500,27],[-18.500,126,14.500,27]])+mattoni([[-10,115],[-43,115],[-44,156],[-12,155]])+
    casse([[-41,176,40,40,2]],'luce',4,0)+casse([[-44,208,46,8,2.500]],'legno',3,3)+casse([[-41,215,40,15,1]],'legno',4,0)+palle([[-34,204,5.500],[-23,203.500,6],[-12,204,5.500]],'oro')+palle([[-28.500,196.500,5]],'corallo')+
    [0,1].map(k=>(d=>p(d(0),(k?T.bianco:INDACO)[1])+p(d(1.600),(k?T.bianco:INDACO)[0]))(z=>[0,1,2,3,4].filter(i=>i%2===k).map(i=>`M${-46+i*10} 166h${f(10-z)}v${f(13-z)}a${f(5-z/2)} ${f(5-z/2)} 0 0 1 ${f(z-10)} 0z`).join(''))).join('')+casse([[-48,162,54,6,3]],'legno',2.500,2.500)+
    // la torre: il portone, le finestre, l'orologio
    muro(TORRE,MATT,11)+mattoni([[215,56],[216,99],[214,132],[214,160]])+barre([[209,108,62],[209,141.500,62]],6.800,'bianco',4,2.500,5)+
    palle([[240,163,9]],'bianco')+palle([[240,163,6]],'luce',.3)+fino(tr('M240 157.500V168.500M234.500 163H245.500','#FFFFFF',1.700))+archi([[220,182,40,48]],'bianco',3)+fino(tr('M224.500 191L229 195M221.500 203H227M221.500 215H227M255.500 191L251 195M258.500 203H253M258.500 215H253',T.bianco[3],1.600,.8))+archi([[226,188,28,42]],'legno',3)+tr('M240 190V229',T.legno[3],2)+tr('M236.500 211h.01M243.500 211h.01',T.oro[0],3.400)+barre([[214,175,52]],7,'bianco',3,2.500)+palle([[219,171.500,4.200],[261,171.500,4.200]],'bianco',.3)+barre([[217,226,46]],6,'pietra',3,2)+
    archi([[229.500,116,21,26]],'bianco',2.400)+archi([[233,119.500,14,22]],'luce',2.600)+
    vol(el(240,78,19),'oro',{luce:[2.400,2.400]})+ell([240,78,15.500],INDACO[1])+ell([240.800,78.800,14.400],INDACO[0])+fino(tr(punti(N(12,i=>[240+12*Math.sin(i*Math.PI/6),78-12*Math.cos(i*Math.PI/6)])),T.oro[2],2.200))+tr('M240 78V68M240 78L236 71',T.oro[2],2.400)+
    // la cella aperta con le campane, la guglia, la palla d'oro
    casse([[204,42,72,8,3.500]],'bianco',4,3.500)+palle([[209.500,38,5],[270.500,38,5],[240,-33,5]],'oro',.26)+
    vol(rr(215,6,50,38,2)+buco(232.500,11,15,33)+buco(219,13,10,31)+buco(251,13,10,31),'bianco',{luce:[1.500,0]})+tr('M240 12V20M224 14V21M256 14V21',T.legno[1],1.800)+
    ['M-7 0C-5 -4 -5 -9 -4 -12C-3 -16 3 -16 4 -12C5 -9 5 -4 7 0Z','M-7 0C-5 -4 -5 -9 -4 -12C-3 -15.500 0 -16 1 -13C2 -9 2.500 -4 4 0Z'].map((d,i)=>p(muovi(d,240,33,1)+muovi(d,224,30,.68)+muovi(d,256,30,.68),T.oro[1-i])).join('')+p(el(240,34.500,2.200)+el(224,31,1.500)+el(256,31,1.500),T.oro[3])+
    barre([[212,0,56]],7,'bianco',3,2.500)+vol('M217 1C214 -9 227 -11 233 -18C237 -23 237 -26 240 -29C243 -26 243 -23 247 -18C253 -11 266 -9 263 1Z',ARDESIA,{luce:[5,2],lampo:[226,-5,2.400,4.600,30],poi:' '})+fino(tr('M236 -20C230 -12 229 -6 230 0M244 -20C250 -12 251 -6 250 0',ARDESIA[1],1.800))+
    // la barchetta olandese, tonda, con l'albero abbassato e la deriva di legno sul fianco: sacchi di pepe e una botte
    g('translate(114 281) scale(.82)',tr('M-26 -19L30 -26',T.legno[3],3)+vol('M-22 -8C-25 -17 -20 -21 -16.500 -23C-18.500 -25.500 -18.500 -28 -17.500 -28.500Q-13 -26 -8.500 -28.500C-7.500 -28 -7.500 -25.500 -9.500 -23C-6 -21 -1 -17 -4 -8Z','iuta',{luce:[2.400,1]})+tr('M-16.500 -23h7',T.corallo[1],2.200)+casse([[0,-23,17,17,4.500]],'legno',3,1)+tr('M.500 -18h16M.500 -11h16',T.acciaio[1],2)+
      vol('M-40 -15C-36 -10 -28 -8 -18 -8H18C28 -8 36 -11 40 -17C44 -4 36 8 22 9H-22C-36 8 -44 -2 -40 -15Z','arancio',{luce:[3,4]})+asta('M-39 -14C-34 -9 -28 -7.500 -18 -7.500H18C28 -7.500 34 -10 39 -16','bianco',4.500)+tr('M-35 .500C-26 3.500 -16 3.500 0 3.500S26 3.500 35 -1',INDACO[0],2.800)+vol('M-40 -18C-44 -16 -47 -10 -46 -2C-46 5 -42 8 -39 7L-37 -14Z','legno',{luce:[2,2]}))+
    // il ponticello e la topolina
    asta('M290 236V288M336 236V288','legno',6)+vol('M266 230.500Q306 220 345.500 230.500Q348 231.200 348 233.500V237.500Q348 240 345.500 239.300Q306 229 266 239.300Q264 240 264 237.500V233.500Q264 231.200 266 230.500Z','legno',{luce:[0,4]})+fino(tr('M282 234V230M300 231.500V227.500M318 231.500V227.500M334 234V230',T.legno[1],1.800))+topolina(294,226.500,.62)};
};
export default S;
