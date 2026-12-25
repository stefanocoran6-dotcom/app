// Lotto 2: la Torre Eiffel (Parigi, 1889) e la Bank of England (Londra).
import {T,R,rr,el,arco,tondo,curva,p,tr,ell,g,dentro,vol,su,fino,f,mesci,tinta,moneta} from '../../../sito/mano.js';
export const S={};

/* ---- i ferri del traliccio: un pannello è una lastra con quattro buchi veri, e quello che resta è una X grande e tonda ---- */
const verso=P=>P.reduce((s,a,i)=>{const b=P[(i+1)%P.length];return s+a[0]*b[1]-b[0]*a[1]},0),
  buca=(P,r)=>tondo(verso(P)>0?[...P].reverse():P,r),
  // un poligono con i lati spostati verso l'interno: O[i] = di quanto rientra il lato che va dal punto i al successivo
  stringi=(P,O)=>{const n=P.length,cx=P.reduce((s,q)=>s+q[0],0)/n,cy=P.reduce((s,q)=>s+q[1],0)/n,
    L=P.map((a,i)=>{const b=P[(i+1)%n];let x=b[1]-a[1],y=a[0]-b[0],l=Math.hypot(x,y);x/=l;y/=l;if((cx-a[0])*x+(cy-a[1])*y<0){x=-x;y=-y}return[x,y,x*a[0]+y*a[1]+O[i]]});
    return L.map((l,i)=>{const m=L[(i+n-1)%n],d=m[0]*l[1]-m[1]*l[0];return[(m[2]*l[1]-m[1]*l[2])/d,(m[0]*l[2]-m[2]*l[0])/d]})},
  // A,B,C,D = i quattro angoli (in alto a sinistra, in alto a destra, in basso a destra, in basso a sinistra); s = spessore della X
  croce=(A,B,C,D,s,r=2.4)=>{const d=(A[0]-C[0])*(B[1]-D[1])-(A[1]-C[1])*(B[0]-D[0]),t=((A[0]-B[0])*(B[1]-D[1])-(A[1]-B[1])*(B[0]-D[0]))/d,O=[A[0]+t*(C[0]-A[0]),A[1]+t*(C[1]-A[1])];
    return[[A,B],[B,C],[C,D],[D,A]].map(([a,b])=>buca(stringi([a,b,O],[0,s/2,s/2]),r)).join('')};

const BLU=['#4F7FE6','#3059BC','#A3C0FF','#1F3F8F'],PICCIONE=['#BCC9E6','#8A97C4','#E9EEFB','#5A679C'],ROSSO=['#F4604F','#CB4133','#FF9C8C','#9C2D22'],SIEPE=['#58B96C','#2F8550','#93DE99','#1F6540'];
// alleggerisce un disegno finito: riscrive ogni tracciato in coordinate relative con una decimale (la forma non cambia, pesa quasi la metà)
const stretto=d=>{const t=d.match(/[a-zA-Z]|-?(?:\d+\.?\d*|\.\d+)/g)??[],n=v=>{v=Math.round(v*10)/10;return(v===0?'0':String(v).replace(/^(-?)0\./,'$1.'))},QUANTI={M:2,L:2,H:1,V:1,C:6,S:4,Q:4,T:2,A:7,Z:0};
  let i=0,k='',X=0,Y=0,x0=0,y0=0,px=0,py=0,s='',ultimo='';
  const scrivi=(c,v)=>{s+=(c===ultimo&&c!=='m'&&c!=='Z'?'':c)+v.map((q,j)=>(j||c===ultimo)&&q[0]!=='-'?' '+q:q).join('');ultimo=c};
  while(i<t.length){if(/[a-zA-Z]/.test(t[i]))k=t[i++];const K=k.toUpperCase(),r=k!==K,v=t.slice(i,i+=QUANTI[K]).map(Number);
    if(K==='Z'){scrivi('Z',[]);X=x0;Y=y0;px=X;py=Y;ultimo='';continue}
    let P;if(K==='H')P=[[r?X+v[0]:v[0],Y]];else if(K==='V')P=[[X,r?Y+v[0]:v[0]]];else if(K==='A')P=[[r?X+v[5]:v[5],r?Y+v[6]:v[6]]];else{P=[];for(let j=0;j<v.length;j+=2)P.push([r?X+v[j]:v[j],r?Y+v[j+1]:v[j+1]])}
    const E=P[P.length-1],dx=Math.round((E[0]-px)*10)/10,dy=Math.round((E[1]-py)*10)/10;
    if(K==='M'){x0=Math.round(E[0]*10)/10;y0=Math.round(E[1]*10)/10;scrivi('M',[n(E[0]),n(E[1])]);ultimo='';px=x0;py=y0;X=E[0];Y=E[1];x0=px;y0=py;if(k==='M')k='L';else k='l';continue}
    if(K==='L'||K==='H'||K==='V'){if(dy===0)scrivi('h',[n(dx)]);else if(dx===0)scrivi('v',[n(dy)]);else scrivi('l',[n(dx),n(dy)])}
    else if(K==='A')scrivi('a',[String(Math.round(v[0]*100)/100),String(Math.round(v[1]*100)/100),n(v[2]),String(v[3]),String(v[4]),n(dx),n(dy)]);
    else scrivi(K.toLowerCase(),P.flatMap(q=>[n(q[0]-px),n(q[1]-py)]));
    X=E[0];Y=E[1];px+=dx;py+=dy}
  return s},
  snello=x=>x.replace(/ d="([^"]*)"/g,(_,d)=>` d="${stretto(d)}"`);
// come vol, per i tracciati lunghi: scrive la forma due volte invece di tre. Q = il riquadro [x,y,larghezza,altezza] che la contiene
const lastra=(d,t,l,Q,poi='')=>dentro(d,p(`M${f(Q[0])} ${f(Q[1])}h${f(Q[2])}v${f(Q[3])}h${f(-Q[2])}Z`,t[1]),`<path d="${d}" transform="translate(${-l} ${-l})" fill="${t[0]}"/>`,poi);
// i vetri: in piccolo una tinta sola, se no la luce spostata copre il telaio
const vetrata=(d,t,luce)=>d&&(fino(vol(d,t,{luce}))||p(d,T[t][0]));
// una fila di palline larghe w, una ogni «passo», lungo il tracciato d: è un tratto solo, a puntini tondi
const palline=(d,k,w,passo)=>`<path d="${d}" fill="none" stroke="${k}" stroke-width="${f(w)}" stroke-linecap="round" stroke-dasharray=".1 ${f(passo-.1)}"/>`;

/* ================= la Torre Eiffel ================= */
// il piccione bigliettaio, di profilo verso sinistra: origine sul banco della cassa
const piccione=(x,y,s=1)=>{const TESTA='M-17 -10C-19 -18 -20 -25 -18.500 -32C-17 -42 -4 -46 4 -39C10 -33 8 -25 11 -18C14 -11 8 -4 -3 -4C-11 -4 -15 -6 -17 -10Z',
    BASCO='M-20 -40C-23 -49 -9 -56 1 -56.500C14 -57 19 -49 13 -43C5 -38 -11 -35 -20 -40Z';
  return g(`translate(${x} ${y}) scale(${s})`,
    // il petto gonfio, la testa, il collare verde e viola
    vol('M-20 6C-27 -6 -22 -18 -10 -22C6 -26 22 -18 25 -4L26 6Z',PICCIONE,{luce:[3,3]})+
    vol('M-14 -30.500C-23 -30.500 -29 -27.500 -31 -21.500C-26 -21 -20 -20.500 -14 -21.500Z',['#7C86B4','#4E5788','#A9B0D0'],{luce:[.8,2]})+
    vol(TESTA,PICCIONE,{luce:[3,2.600],poi:p('M-26 -21C-14 -13 4 -13 16 -15.500V-10C4 -6 -14 -6 -26 -13Z','#4FC3A1')+p('M-26 -14C-14 -6 4 -7 16 -15V-2H-26Z','#A184EE')})+su(BASCO,TESTA,PICCIONE,1,4.500,.55)+
    // il cuscinetto bianco sul becco: è quello che lo fa piccione
    vol(el(-18.500,-29.500,3.800,2.700),'bianco',{luce:[.9,.9]})+
    ell([-8,-29.500,4.800],'#FF9A3D')+ell([-8,-29.500,3.200],'#3A2320')+ell([-7,-30.700,1.200],'#fff')+
    // il basco
    tr('M1 -56l2 -4.500',ROSSO[1],3.200)+vol(BASCO,ROSSO,{luce:[2.800,3.200],lampo:[-7,-50.500,5,1.900,-20]})+
    // la baguette sotto l'ala
    g('translate(13 -12) rotate(-42)',vol(rr(-32,-6,66,12,6),['#F2B45F','#C97F33','#FFDB9B'],{luce:[1.500,2.800]})+tr('M1 2.400l5.500 -5M13 2.400l5.500 -5M25 2.400l5 -5','#FFE6B4',2.400))+
    vol('M-7 -9C-5 -19 13 -21 20 -11C24 -5 25 1 25 6H5C-3 3 -9 -2 -7 -9Z',PICCIONE,{luce:[2.400,2.800]})+tr('M12 2C15.500 -2 17.500 -6 18 -10M18.500 3C21 -.500 22.300 -4 22.600 -7',PICCIONE[3],2.600))};
// la cassa a righe: origine in basso al centro
const cassa=(x,y,s=1)=>{const BASE=rr(-30,-28,60,28,3),APERTO=rr(-27,-98,54,70,3),PALI=rr(-31,-96,6,66,2.500)+rr(25,-96,6,66,2.500),righe=(a,b)=>p(BASE,a)+p(R(4,i=>`M${f(-30+i*17.140)} -30h8.570V2h-8.570Z`),b),
    una=i=>{const n=7,t=i=>-27+i*54/n,b=i=>-39+i*78/n,l=78/n;return`M${f(t(i))} -105H${f(t(i+1))}L${f(b(i+1))} -90A${f(l/2)} ${f(l/2)} 0 0 1 ${f(b(i))} -90Z`};
  return g(`translate(${x} ${y}) scale(${s})`,
    p(el(3,-2,36,4.300),T.verde[1])+vol(APERTO,['#4B4582','#3A3566'],{luce:[7,0]})+vol(PALI,'bianco',{luce:[2,0]})+
    piccione(1,-33,.92)+
    dentro(BASE,righe('#D7D0F0',BLU[1]))+dentro(BASE,g('translate(-5 0)',dentro(BASE,righe('#FFFFFF',BLU[0]))))+
    su(rr(-36,-36,72,9,4.500),BASE,'#3A3566',0,4,.3)+vol(rr(-32,-5,64,7,3),BLU,{luce:[3,2.500]})+vol(rr(-36,-36,72,9,4.500),'legno',{luce:[3,3]})+
    // la striscia di biglietti che pende, la moneta appena incassata
    vol('M8 -30H22V-22.500a1.700 1.700 0 0 0 0 3.400V-12a1.700 1.700 0 0 0 0 3.400V-1.500H8V-8.600a1.700 1.700 0 0 0 0 -3.400V-19.100a1.700 1.700 0 0 0 0 -3.400Z','luce',{luce:[1.600,1.400]})+fino(tr('M12.200 -25.500h5M12.200 -15.500h5M12.200 -5.200h5',T.luce[3],1.900))+moneta(-27,-41.500,5.600)+
    su(R(7,una),APERTO+PALI,'#272B57',0,4,.35)+vol(R(4,i=>una(i*2)),BLU,{luce:[1.600,2.600]})+vol(R(3,i=>una(i*2+1)),'bianco',{luce:[1.600,2.600]})+vol(rr(-31,-109,62,8,4),BLU,{luce:[3,3],lampo:[-20,-107,6,1.300]}))};
// le aiuole: la siepe a cuscini e i fiori rossi; Q = [da dove, a dove] di ognuna, y = dove toccano terra
const aiuole=(Q,y)=>{const m=fn=>Q.map(([a,b])=>{const n=Math.round((b-a)/13),l=(b-a)/n;return R(n,i=>fn(a+l*(i+.5),y-7-(i%4<2?1.200:0),i,l,n))}).join(''),
    siepe=(k,s)=>tr(Q.map(([a,b])=>`M${f(a+4.500)} ${y-4.500}H${f(b-4.500)}`).join(''),k,9-2*s)+Q.map(([a,b])=>{const n=Math.round((b-a)/13),l=(b-a)/n;return palline(`M${f(a+l/2)} ${y-7.500}H${f(b-l/2+.2)}`,k,14-2*s,l)}).join('');
  return siepe(SIEPE[1],0)+g('translate(-1.300 -1.500)',siepe(SIEPE[0],1.400))+fino(p(m((x,_,i,l,n)=>i<n-1?el(x+l/2,y-11.500,2.600):''),ROSSO[2]))+
    p(m((x,h)=>el(x+.8,h+.8,4.300)),ROSSO[1])+p(m((x,h,i)=>i%2?'':el(x,h,4.300)),ROSSO[0])+p(m((x,h,i)=>i%2?el(x,h,4.300):''),T.corallo[0])+fino(p(m((x,h)=>el(x,h,1.600)),'#FFE27A'))};

S.eiffel=()=>{
  const C=150,
    H=y=>8+81*Math.exp(.0105*(y-279)),                            // mezza larghezza della torre all'altezza y: la curva dei piedi
    W=y=>27.5+(y-211)*(y>211?.228:.139),                          // quanto è largo un piede
    // il giallo-bruno della torre, più scuro in basso; mai troppo dorato, se no sul fondo blu notte pare illuminata
    BASSO=['#AE7338','#7E4F29','#D69F62','#583516'],MEDIO=['#C98F4A','#966030','#E8BC80','#6B431F'],ALTO=['#DFB06A','#AF7F42','#F6DAA6','#805827'],
    ys=(a,b,n=5)=>Array.from({length:n},(_,i)=>a+(b-a)*i/(n-1)),
    linea=(P,q)=>curva(P).replace('M',q),
    // una travatura tra il bordo a(y) e il bordo b(y), da y0 a y1, con i pannelli a X tra le quote q; e = i montanti, h = le traverse, x = la X
    traliccio=(a,b,y0,y1,q,e,h,x)=>linea(ys(y1,y0).map(y=>[a(y),y]),'M')+linea(ys(y0,y1).map(y=>[b(y),y]),'L')+'Z'+
      q.slice(1).map((yb,i)=>{const ya=q[i]+h/2,yc=yb-h/2;return croce([a(ya)+e,ya],[b(ya)-e,ya],[b(yc)-e,yc],[a(yc)+e,yc],x)}).join(''),
    piede=(s,...k)=>{const E=y=>C+s*H(y),I=y=>C+s*(H(y)-W(y));return s<0?traliccio(E,I,...k):traliccio(I,E,...k)},
    // i due rami, quello di destra un tono più in ombra
    rami=(t,l,y0,y1,...k)=>[-1,1].map(s=>lastra(piede(s,y0,y1,...k),s<0?t:[mesci(t[0],t[1],.32),mesci(t[1],t[3],.2)],l,[s<0?C-H(y1):C,y0,H(y1),y1-y0])).join(''),
    F=traliccio(y=>C-H(y),y=>C+H(y),41,154,[46,75,109,152],4.800,4.600,4.800),
    AN=(R0,R1,cy,n)=>`M${C-R0} 287V${cy}A${R0} ${R0} 0 0 1 ${C+R0} ${cy}V287H${C+R1}V${cy}A${R1} ${R1} 0 0 0 ${C-R1} ${cy}V287Z`+fino(R(n,i=>{const a=(-78+i*156/(n-1))*Math.PI/180,r=(R0+R1)/2;return`M${f(C+Math.sin(a)*r+3.400)} ${f(cy-Math.cos(a)*r)}a3.400 3.400 0 1 0 -6.800 0a3.400 3.400 0 1 0 6.800 0Z`})),
    // la ringhiera: i paletti e il corrimano (nel formato piccolo sparisce tutta, se no il corrimano resta per aria)
    ringhiera=(x0,x1,y,h,n,t)=>fino(tr(R(n,i=>`M${f(x0+i*(x1-x0)/(n-1))} ${y}V${y-h}`),t[1],2.200)+tr(`M${x0} ${y-h}H${x1}`,t[1],4)+tr(`M${x0} ${y-h-.6}H${x1-1}`,t[0],2.600)),
    // le mensoline tonde sotto le piattaforme
    mensole=(x0,x1,y,n,t)=>{const l=(x1-x0)/n;return fino(palline(`M${f(x0+l/2)} ${y}H${f(x1-l/2+.2)}`,t,l,l))},
    // una fila di vetri: P = le x, k = quali sono più azzurri
    vetri=(P,y,w,h,k,r=1.800)=>['vetro','azzurro'].map((t,j)=>vetrata(P.map((x,i)=>k.includes(i)==j?rr(x,y,w,h,r):'').join(''),t,[1.500,1.800])).join('');
  return{box:[-3,-36,329,340],terra:[159,300,163,8.5],d:snello(
    // il prato, un alberello, il viale di ghiaia che passa sotto l'arco
    vol('M2 297C2 288 40 284 90 284H232C284 284 321 288 321 297Q321 304 313 304H10Q2 304 2 297Z','verde',{luce:[3,5]})+
    p(el(31,290,17,3.500),T.verde[1])+vol(rr(23,244,8,47,3.500),'legno',{luce:[3,0]})+vol(el(27,238,18,17)+el(16,250,12,11)+el(39,250,11.500,10.500),SIEPE,{luce:[4.500,4.500],lampo:[21,227,6,2.800,-28]})+
    vol('M130 284H170L186 304H114Z','avorio',{luce:[3,2]})+fino(tr('M140 299h9M158 293h6M143 289h5M164 300h7',T.avorio[1],2.200))+
    // l'ascensore rosso, dentro il fusto: si vede tra le X
    vol(rr(141,97.500,18,23,4),ROSSO,{luce:[3,0]})+vetrata(rr(144.300,99.800,5,6.400,1.200)+rr(150.700,99.800,5,6.400,1.200)+rr(144.300,112,5,6.400,1.200)+rr(150.700,112,5,6.400,1.200),'vetro',[1.300,1.500])+
    lastra(F,ALTO,1.700,[C-H(154),41,2*H(154),113])+
    // la cabina in cima, la cupoletta, l'antenna, la bandiera
    tr('M150.300 -24V-33.500',ALTO[3],2.800)+tr('M149.800 -24V-33.700',ALTO[0],1.500)+tr('M150 -6V-25',ALTO[1],4.600)+tr('M149.400 -6V-25',ALTO[0],2.700)+vol('M152 -26.500C160 -30.500 169 -22.500 186 -26.500V-8.500C169 -4.500 160 -12.500 152 -8.500Z','bianco',{luce:[2.500,2.500],poi:p('M150 -31H163V-3H150Z',BLU[0])+p('M174.500 -31H187V-3H174.500Z',ROSSO[0])+p('M151 -11C160 -15 169 -7 187 -11V0H151Z','#2B2F63',.18)})+
    vol('M139.500 2C139.500 -12 160.500 -12 160.500 2Z',ALTO,{luce:[3.500,2.500],lampo:[146.300,-4.500,3.200,1.500,-24]})+vol(rr(139.500,3,21,11,.5),ALTO,{luce:[3.500,0]})+p(arco(141.700,5.500,4,8)+arco(147.500,5.500,4,8)+arco(153.300,5.500,4,8),BLU[1])+vol(rr(136.500,0,27,4.800,2.200),ALTO,{luce:[3,2]})+
    vol(rr(134,14,32,24,2),ALTO,{luce:[6.600,0]})+vetri([136,143.800,151.600],18,5.800,8,[])+vetrata(rr(161.200,18,3.400,8,1.200),'azzurro',[1,1.800])+vol(rr(130.500,11,39,6,3),ALTO,{luce:[3,2.500]})+
    mensole(130.500,169.500,42.500,6,ALTO[1])+vol(rr(128,35,44,8,3.500),ALTO,{luce:[4,3]})+ringhiera(131.500,168.500,35.500,7,6,ALTO)+
    // dal primo al secondo piano: il padiglione con le vetrate, i due rami
    vol(tondo([[132.500,190],[167.500,190],[172.500,213],[127.500,213]],1),'avorio',{luce:[4,2]})+vetri([136.500,146.500,156.500],195,7,16,[1])+vol(tondo([[134,182],[166,182],[170,192],[130,192]],2),ROSSO,{luce:[3,2.500]})+
    rami(MEDIO,1.600,168,213,[172,212],4.200,4.400,3.600)+
    // il secondo piano: la fascia di vetrate tra le due solette, la ringhiera
    mensole(116,184,173,8,MEDIO[1])+vol(rr(114.500,167,71,7,3),MEDIO,{luce:[4,2.500]})+vol(rr(119.500,156,61,13,2),ALTO,{luce:[4,1]})+vetri([123,132.200,141.400,150.600,159.800,169],159.500,6.800,8,[1,4],1.500)+
    vol(rr(111,151,78,7.500,3.500),ALTO,{luce:[5,2.800]})+ringhiera(115.500,184.500,151.500,8,8,ALTO)+
    // i blocchi di pietra, i piedi, l'arco con i suoi zoccoli
    vol(rr(50,278,75,19,4)+rr(175,278,75,19,4),['#F3EADB','#C5B6D3'],{luce:[5,4]})+rami(BASSO,2,214,279,[226,250,279],6.500,5,5.600)+vol(rr(56,275,54,6.500,3)+rr(190,275,54,6.500,3),BASSO,{luce:[2.500,2]})+
    lastra(AN(46,33.500,281,13),MEDIO,1.300,[C-46,235,92,52])+vol(rr(101,283,18,6.500,2.500)+rr(181,283,18,6.500,2.500),BASSO,{luce:[2,2]})+
    // il primo piano: la fascia con i nomi degli scienziati (trattini), la ringhiera
    mensole(93,207,229.500,13,BASSO[1])+vol(rr(91,219,118,12,3),BASSO,{luce:[4,3]})+fino(`<path d="M98.500 224.700H202" fill="none" stroke="${BASSO[2]}" stroke-width="3.200" stroke-linecap="round" stroke-dasharray="3 5 5 5 1.500 5"/>`)+vol(rr(85,211,130,9,3.500),MEDIO,{luce:[6,3]})+ringhiera(89.500,210.500,212,9,14,MEDIO)+
    // le aiuole, la cassa
    aiuole([[34,110],[190,248]],303)+cassa(286,302,.86))}};

/* ================= la Bank of England ================= */
const PORTLAND=['#FFF7E4','#D6C6E2','#FFFFFF','#A090C4'],RETRO=['#F1E0D0','#C0AED2','#FFFFFF','#8A7AB2'],PORTICO=['#DDCCDC','#B3A0CB','#FFFFFF','#8A7AB2'],BRONZO=['#3FA99A','#237A75','#86D8C6','#165853'],
  MURO=['#FBEBD6','#CDBBDC','#FFFFFF','#A090C4'],LAVAGNA=['#7D8CC4','#5765A2','#A9B7E2','#404C85'],FULVA=['#F0A75B','#CB7830','#FFD09A','#9A5520'],ASFALTO=['#8B87AE','#66628F','#B4B0D0','#4A4673'];
// pezzi piccoli e ripetuti: un tratto grosso in ombra e uno più sottile in luce, spostato verso il sole. retto = un rettangolo in quattro mosse
const tratti=(d,t,w,s=.8)=>tr(d,tinta(t)[1],w)+g(`translate(${-s} ${-s})`,tr(d,tinta(t)[0],f(w-2*s))),
  retto=(x,y,w,h)=>`M${f(x)} ${f(y)}h${f(w)}v${f(h)}h${f(-w)}Z`;
// le colonne corinzie, tutte insieme: xs = i centri, da y0 (in alto) a y1, larghe w; k = quanto sporgono i capitelli (meno, se le colonne sono a coppie)
const corinzie=(xs,y0,y1,w,k=1,t=PORTLAND)=>{const q=w/10,m=fn=>xs.map(fn).join(''),P=(x,a,b)=>`${f(x+a*q*k)} ${f(y0+13*q+b*q)}`;
  return vol(m(x=>retto(x-w/2,y0+8*q,w,y1-y0-10*q)),t,{luce:[w*.3,0]})+
    tratti(m(x=>`M${f(x-w*.36)} ${f(y1-6.500*q)}h${f(w*.72)}`),'bianco',4*q,.7)+tratti(m(x=>`M${f(x-w*.48)} ${f(y1-2.300*q)}h${f(w*.96)}`),'bianco',4.600*q,.8)+
    // il capitello: due foglie che si arricciano in fuori, una al centro, la tavoletta sopra
    vol(m(x=>`M${P(x,-5,0)}Q${P(x,-5.500,-3)} ${P(x,-9,-4)}Q${P(x,-9.500,-7.500)} ${P(x,-6,-7)}L${P(x,-8,-11)}H${f(x+8*q*k)}L${P(x,6,-7)}Q${P(x,9.500,-7.500)} ${P(x,9,-4)}Q${P(x,5.500,-3)} ${P(x,5,0)}Z`),'bianco',{luce:[1.800*q,1*q]})+
    fino(tr(m(x=>`M${P(x,0,-1)}v${f(-5*q)}M${P(x,-3,-1)}Q${P(x,-3,-4.500)} ${P(x,-6,-4.800)}M${P(x,3,-1)}Q${P(x,3,-4.500)} ${P(x,6,-4.800)}`),t[3],1.300,.8))+
    tratti(m(x=>`M${f(x-7.700*q*k)} ${f(y0+1.800*q)}h${f(15.400*q*k)}`),'bianco',3.800*q,.6)};
// la vecchia gallina: origine al centro della cassaforte, seduta; guarda a sinistra
const gallina=(x,y,s=1)=>{const CORPO='M-20 1C-30 -12 -25 -31 -8 -35C8 -38 20 -32 27 -42C36 -37 38 -18 31 -7C28 -1 22 2 14 2H-12C-16 2 -18 2 -20 1Z',
    // la testa, con le piume del collo che finiscono a festone sullo scialle
    TESTA='M-25.500 -14C-29 -28 -28.500 -40 -25 -47C-19 -58 -4 -56 -2 -45C-1 -37 5 -33 9 -27C12 -21 6 -16.500 1.500 -19C1.500 -12.500 -6 -10 -10 -14C-13 -8.500 -22 -8.500 -25.500 -14Z',
    SCIALLE='M-21 -13C-16 -22 -6 -30 8 -31C20 -30 27 -20 25 -8C22 0 12 3 0 3C-10 3 -20 0 -21 -13Z',
    // l'ala: tre penne in punta, che tengono il manico della borsetta
    ALA='M5 -9C6 -17 -3 -20.500 -11 -19.500C-19 -19 -27 -16 -31 -12C-34.500 -8.500 -31 -5 -27 -7C-29.500 -2.500 -24.500 .5 -21 -2.500C-22 2 -15 3 -12 -.5C-4 2.500 4 -1 5 -9Z',
    GALA='M-14 -55.500C-5 -55 1.500 -47 .8 -31.500';
  return g(`translate(${x} ${y}) scale(${s})`,
    vol(el(29,-38,6,9)+el(36,-31,6,8)+el(37,-21,6,7),['#E08F42','#B5642A','#FFD09A'],{luce:[2,2]})+vol(CORPO,FULVA,{luce:[4,4]})+
    fino(palline('M-17 1.200Q1 5 19.500 1.200',T.viola[1],5,5.200))+vol(SCIALLE,'viola',{luce:[3,3.500]})+fino(tr('M-22 -9C-14 -1 10 0 21 -8',T.viola[2],2))+
    // il secondo vetro degli occhiali, i bargigli, il becco che nasce dietro la testa
    tr(el(-27.500,-45.500,3.400,5.600),T.oro[1],2)+vol('M-28 -36C-34 -33 -33 -24.500 -28.500 -24.500C-24 -24.500 -23 -32 -24 -37Z',ROSSO,{luce:[1.200,1.200]})+
    vol('M-20 -46C-30 -47.500 -38 -43.500 -40 -37C-34 -34.500 -27 -34 -20 -35Z','oro',{luce:[1,2.200]})+tr('M-38.500 -37.500C-34.500 -39.300 -31 -39.600 -26 -39',T.oro[3],1.500)+
    su(TESTA,SCIALLE,'viola',1.500,2.500,.45)+vol(TESTA,FULVA,{luce:[3,2.600]})+
    // la cresta spunta davanti alla cuffietta
    vol('M-25 -49C-31 -52 -30 -59 -25 -58C-25 -64 -17 -65 -16 -59C-12 -62 -8 -58 -10 -54Z',ROSSO,{luce:[1.500,1.500]})+
    // la cuffietta: il fondo gonfio dietro la nuca, il nastro rosa e la gala di pizzo intorno al viso
    vol('M-10 -56C-6 -69 14 -66 15 -51C16 -41 10 -33 2 -32C2 -42 -2 -51 -10 -56Z','bianco',{luce:[2.800,2.800]})+tr('M-7 -56.500C0 -53 5 -44 4.500 -33',T.rosa[0],3)+
    palline(GALA,T.bianco[1],9,5.850)+g('translate(-.8 -.8)',palline(GALA,'#FFFFFF',7.600,5.850))+fino(palline(GALA,T.bianco[1],2.200,5.850))+
    ell([-15.500,-44.500,6.800],'#FFFFFF',.55)+ell([-16.500,-44,3],'#3A2320')+ell([-17.400,-45.200,1.100],'#fff')+tr('M-21 -48.500C-19 -50.500 -13 -50.500 -10.500 -48',FULVA[3],2.200)+tr(el(-15.500,-44.500,6.800),T.oro[1],2.200)+tr('M-8.700 -45L-5 -45.500',T.oro[1],2)+
    // il fiocco, la borsetta, l'ala che la regge
    vol('M-14 -26L-23 -31C-25 -27 -25 -23 -23 -20ZM-14 -26L-5 -31C-3 -27 -3 -23 -5 -20Z','rosa',{luce:[1.300,1.300]})+vol(el(-14,-25.500,3.200),'rosa',{luce:[1,1]})+
    tr('M-37 -4C-37 -15 -23 -15 -23 -4',ROSSO[3],2.400)+vol(rr(-42,-6,25,19,5),ROSSO,{luce:[2.600,2.600],lampo:[-36,-2.500,4,1.400,-16]})+tr('M-41 1.500H-18.500',ROSSO[3],1.800)+vol(el(-29.500,1.500,3),'oro',{luce:[.9,.9]})+
    su(ALA,SCIALLE,'viola',1.500,2.500,.5)+vol(ALA,FULVA,{luce:[1.600,2]})+fino(tr('M-27 -7C-24 -8.300 -21.500 -10 -19.500 -12M-21 -2.500C-18 -3.800 -15.500 -5.800 -13.500 -8',FULVA[1],1.700)))};

S.inghilterra=()=>{
  const C=150,m=(P,fn)=>P.map(fn).join(''),due=(...P)=>[...P,...P.map(a=>2*C-a)],                     // due(x): la stessa cosa a sinistra e a destra
    lato=(...P)=>P.flatMap(([x,w])=>[[x,w],[2*C-x-w,w]]),                                               // [angolo sinistro, larghezza] di un pezzo e del suo gemello
    // le finestre del palazzo di Baker: k = 0 mezzanino, 1 rettangolare, 2 ad arco
    righe=[[65,8,0],[82,17.500,1],[108.500,17.500,1],[135,30,2]],colonne=[[57,15],[107,15],[142.500,15],[178,15],[220,15]],
    F=righe.flatMap(([y,h,k],r)=>colonne.map(([x,w],i)=>({x,y,w,h,k,sole:(r*2+i)%5===3}))),
    vetro=q=>q.k===2?arco(q.x,q.y,q.w,q.h):retto(q.x,q.y,q.w,q.h),
    // le nicchie cieche del muro, le tre porte del portico
    NICCHIE=m(lato([-9,17],[32.800,17]),([x,w])=>arco(x,214,w,52)),PORTE=arco(83.700,228,18,56)+arco(131,210,38,74)+arco(198.300,228,18,56),
    // la balaustra: i pilastrini sopra le colonne, i balaustri in mezzo
    balaustra=(P,B,y,h,l)=>tratti(m(B,x=>`M${f(x)} ${y+2}v${h-4}`),PORTLAND,5.600,.9)+vol(m(P,x=>retto(x-l/2,y-1,l,h+2)),PORTLAND,{luce:[3,0]}),
    lampioni=X=>vol(m(X,x=>retto(x-2.500,236,5,54)+rr(x-6.500,286,13,10,3)+rr(x-4.500,264,9,4,2)),'notte',{luce:[1.800,1]})+vol(m(X,x=>tondo([[x-8,218],[x+8,218],[x+5.500,239],[x-5.500,239]],2)),'luce',{luce:[3,2]})+tr(m(X,x=>`M${x} 220V237M${x-7.300} 219L${x-5} 238M${x+7.300} 219L${x+5} 238`),T.notte[1],1.700)+
      vol(m(X,x=>tondo([[x,205],[x+10.500,219],[x-10.500,219]],2)+rr(x-6.500,237,13,4,2)),'notte',{luce:[2,1.200]})+vol(m(X,x=>el(x,205,2.800)),'oro',{luce:[.8,.8]}),
    FRONTONE=tondo([[150,21],[189,40.500],[111,40.500]],2);
  return{box:[-49,-36,398,340],terra:[150,300,196,8.500],d:snello(
    // il pennone e la bandiera del Regno Unito
    tr('M150 20V-30',LAVAGNA[3],4)+tr('M149.300 20V-30','#C9CFEA',2)+
    (()=>{const B='M152 -31C166 -37 182 -26 204 -32V-3C182 3 166 -8 152 -2Z',X='M150 -34L206 0M150 0L206 -34',Y='M178 -36V6M150 -17H206',Z='M150 -32.800L178 -15.800M150 1.200L178 -15.800M178 -18.200L206 -35.200M178 -18.200L206 -1.200';return vol(B,['#3F5CC4','#2B418F'],{luce:[2.500,2.500],poi:tr(X,'#FFFFFF',7.200)+tr(Z,ROSSO[1],2.400)+tr(Y,'#FFFFFF',10)+tr(Y,ROSSO[0],5.600)})})()+vol(el(150,-31.500,3.600),'oro',{luce:[1.100,1.100]})+
    // i comignoli, il tetto d'ardesia con gli abbaini
    vol(m(lato([78,16]),([x,w])=>retto(x,14,w,30)),RETRO,{luce:[4,0]})+vol(m(lato([74,24]),([x,w])=>rr(x,11,w,6,2.500)),PORTLAND,{luce:[2,2]})+
    vol(tondo([[62,26],[238,26],[259,56],[41,56]],[5,5,1,1]),LAVAGNA,{luce:[4,3],poi:fino(tr('M46 35H254M39 43H261M33 51H267',LAVAGNA[1],1.600,.6))})+
    vol(m(lato([58,22]),([x,w])=>retto(x,38,w,22)),RETRO,{luce:[3,0]})+vetrata(m([61.500,222.500],x=>arco(x,41.500,13,16)),'vetro',[1.800,2])+vol(m(due(69),x=>tondo([[x,28],[x+15,39.500],[x-15,39.500]],2.500)),PORTLAND,{luce:[2,2]})+
    // il palazzo di Baker: le ali, il corpo di mezzo con le lesene, le finestre
    vol(m(lato([46,46]),([x,w])=>retto(x,58,w,134)),RETRO,{luce:[8,0]})+fino(p(retto(46,58,38,5)+retto(208,58,38,5),'#D9C7D2'))+vol(m(lato([39,58]),([x,w])=>rr(x,52,w,7.500,3)),PORTLAND,{luce:[4,2.500]})+vol(retto(90,50,120,140),RETRO,{luce:[7,0]})+fino(p(retto(90,54,113,4),'#D9C7D2'))+vol(m(lato([93,8],[128,8]),([x,w])=>retto(x,54,w,132)),PORTLAND,{luce:[3,0]})+
    tr(m(F.filter(q=>!q.k),vetro),'#FFFFFF',2.600)+g('translate(1.400 1.600)',tr(m(F.filter(q=>q.k),vetro),T.bianco[1],4.400))+tr(m(F.filter(q=>q.k),vetro),'#FFFFFF',4.400)+vetrata(m(F.filter(q=>!q.sole),vetro),'azzurro',[2.400,2.800])+vetrata(m(F.filter(q=>q.sole),vetro),'luce',[2.400,2.800])+
    fino(tr(m(F.filter(q=>q.k),q=>`M${q.x+q.w/2} ${q.y}V${q.y+q.h}M${q.x} ${q.y+(q.k===2?12:8.700)}h${q.w}`),'#FFFFFF',1.800))+
    // il frontone liscio
    vol(tondo([[150,9],[218,42],[218,50],[82,50],[82,42]],[8,3,3,3,3]),PORTLAND,{luce:[4,4]})+p(FRONTONE,RETRO[1])+dentro(FRONTONE,`<path d="${FRONTONE}" transform="translate(1.500 3)" fill="${RETRO[0]}"/>`)+vol(rr(80,46,140,9,3),PORTLAND,{luce:[5,3]})+
    // il muro cieco di Soane: la balaustra, i corsi di pietra, le nicchie ad arco senza finestre
    balaustra(due(-21,20),due(-9,-.500,8,31.500,40.500),179,10,13)+vol(m(lato([-37,100]),([x,w])=>rr(x,171,w,8,3)),PORTLAND,{luce:[3,2.500]})+
    vol(retto(-32,194,364,86),MURO,{luce:[9,0]})+fino(tr('M-31 211H320M-31 224.500H320M-31 238H320M-31 251.500H320M-31 265H320','#EFDACB',1.800))+tratti(NICCHIE,PORTLAND,5.600,.9)+(fino(p(NICCHIE,'#C3AFCB')+dentro(NICCHIE,`<path d="${NICCHIE}" transform="translate(4.500 5)" fill="#EBD7CD"/>`))||p(NICCHIE,'#E2CDD2'))+
    corinzie(due(-21,20),198.500,279,11)+vol(rr(-37,277,374,9,3),PORTLAND,{luce:[6,3]})+vol(rr(-39,187,378,11,3),PORTLAND,{luce:[6,3.500]})+
    // il portico: le tre porte di bronzo a pannelli, le otto colonne a coppie, il cornicione, la balaustra
    vol(retto(57,194,186,88),PORTICO,{luce:[7,0]})+p(retto(57,198,179,8),'#C9B6D2')+tr(PORTE,'#FFFFFF',5.600)+vol(PORTE,BRONZO,{luce:[3.200,3.600]})+fino(tr(m([[83.700,18,237],[131,38,230],[198.300,18,237]],([x,w,y])=>`M${x+w/2} ${y-(w>30?18:8)}V284`+[x+w*.13,x+w*.61].map(a=>retto(a,y,w*.26,13)+retto(a,y+18.500,w*.26,13)+retto(a,y+37,w*.26,12)).join('')),BRONZO[1],1.700))+
    corinzie(due(63,75.500,110,122.500),201,280,9.500,.8)+
    p(retto(55,169,190,14),'#CDBBD8')+balaustra(due(58,116.200),[...due(71.500,81.500,91.500,101.500,130,140),150],170,12,14)+
    vol(rr(52,190,196,11,3),PORTLAND,{luce:[7,3.500]})+vol(rr(48,181,204,10.500,3),PORTLAND,{luce:[6,3]})+vol(rr(49,162,202,8.500,3),PORTLAND,{luce:[6,2.500]})+
    // la strada: l'asfalto con la doppia riga gialla, il marciapiede, i gradini
    vol(rr(-48,289,396,15,7),ASFALTO,{luce:[4,3]})+tr('M-39 299.200H339M-39 302H339',T.oro[0],1.200)+vol(rr(-48,281,396,16,6),'pietra',{luce:[4,3]})+vol(rr(53,277,194,8,3),PORTLAND,{luce:[5,3]})+vol(rr(46,283,208,8,3),PORTLAND,{luce:[5,3]})+
    aiuole([[-28,38],[262,328]],292)+lampioni(due(-38))+
    // l'ombrello appoggiato alla colonna, la cassaforte, la gallina che non fa passare nessuno
    g('translate(203.300 277.800) rotate(-13)',tr('M0 0V-52C0 -59 8 -59 8 -53',T.legno[1],3)+vol('M-1.500 -4C-3 -8 -6.500 -26 -6 -36C-3 -40 3 -40 6 -36C6.500 -26 3 -8 1.500 -4Z',ROSSO,{luce:[3,0]})+tr('M-5.400 -29L5.600 -26',T.oro[0],2))+
    vol(rr(121,291,8,5.500,2)+rr(171,291,8,5.500,2),'notte',{luce:[1.500,1]})+vol(rr(118,271,64,23,4),'notte',{luce:[4,4]})+tr('M122 275.500H174',T.notte[2],1.800)+tratti('M176.500 277v2M176.500 286v2','oro',4,.7)+vol(el(157,283.500,6.800),'oro',{luce:[1.600,1.600]})+tr('M157 277V290M151.400 280.200L162.600 286.800M151.400 286.800L162.600 280.200',T.oro[3],1.500)+vol(el(157,283.500,2.600),'oro',{luce:[.8,.8]})+
    gallina(150,271,.86))}};

export default S;
