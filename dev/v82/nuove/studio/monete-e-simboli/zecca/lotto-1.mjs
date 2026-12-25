// Lotto 1 · l'oro: il koban, la Doppia Aquila, Creso, lo zecchino dei miracoli.
import {FORME,SMALTI,ril,solco,incisa,giro,riga,p,tr,el,ell,rr,tondo,curva,dentro,vol,g,R,f} from './zecca.mjs';

/* ---- i ferri di questo lotto ---- */
// gira, scala e sposta un tracciato fatto di soli M L C Q Z: così la luce resta in alto a sinistra anche sui pezzi ruotati
const muovi=(d,{x=0,y=0,a=0,s=1,sx=s,sy=s}={})=>{const q=a*Math.PI/180,c=Math.cos(q),n=Math.sin(q);let X=null;return d.replace(/-?\d*\.?\d+/g,v=>{if(X===null){X=+v;return'\u0001'}const u=X*sx,w=+v*sy;X=null;return f(u*c-w*n+x)+' '+f(u*n+w*c+y)}).replace(/\u0001[\s,]*/g,'')};
// uno smalto chiuso in una cornice: il lato all'ombra, il colore, la stessa striscia di luce del campo
const striscia=(a,b)=>`M-150 ${a+150}L${a+150} -150H${b+150}L-150 ${b+150}Z`;
const smaltino=(m,d,k,luci,q=3)=>p(d,k[1])+dentro(d,`<path d="${d}" transform="translate(${q} ${q})" fill="${k[0]}"/>`,m.stato==='MB'?'':p(luci,k[2]));

// il labbro chiaro dell'orlo, ripassato in basso dove un pezzo d'oro arriva fino al bordo del campo
const labbro=(m,d,pezzo)=>dentro(pezzo,tr(d,m.stato==='MB'?m.orlo[0]:m.orlo[2],1.700));

/* ================================ il koban ================================ */
// un ovale battuto a mano: k toglie l'orlo in parallelo, q = quanto è storto
const ovaleMano=(w,h,s=1,q=1)=>{const P=(k,t)=>{const i=(1-k)*100,b=q*Math.sin(t*3+s)+q*.7*Math.sin(t*5+s*2.3);return[Math.sin(t)*(w-i+b),-Math.cos(t)*(h-i+b)]},F=(k,n=44)=>{const L=Array.from({length:n},(_,i)=>P(k,i/n*Math.PI*2));let d=`M${f((L[0][0]+L[n-1][0])/2)} ${f((L[0][1]+L[n-1][1])/2)}`;for(let i=0;i<n;i++){const a=L[i],b=L[(i+1)%n];d+=`Q${f(a[0])} ${f(a[1])} ${f((a[0]+b[0])/2)} ${f((a[1]+b[1])/2)}`}return d+'Z'};F.punto=P;return F};
const FK=ovaleMano(66,112,1.4,.9);
// il ventaglio: l'arco grande segue l'orlo dell'ovale, i lati corrono verso il perno. i = quanto rientra
const ventaglio=i=>{const C=-26,al=53*Math.PI/180,A=55.4-i,B=101-i,r0=20+i*.8,P=[],su=t=>[Math.sin(t)*A,-Math.cos(t)*B];
  const lato=s=>[Math.sin(al)*s-Math.cos(al)*i,C-Math.cos(al)*s-Math.sin(al)*i];
  let s=30;while(s<90){const[x,y]=lato(s);if((x/A)**2+(y/B)**2>=1)break;s+=.25}
  const[cx,cy]=lato(s),t1=Math.atan2(cx/A,-cy/B),n=8;for(let k=0;k<=n;k++)P.push(su(-t1+2*t1*k/n));
  let v=6;while(Math.hypot(lato(v)[0],lato(v)[1]-C)<r0)v+=.25;const[bx,by]=lato(v),b=Math.atan2(bx,C-by);P.push([bx,by]);for(const q of[.5,0,-.5])P.push([bx*q*1.1,by-(1-q*q)*4.600]);P.push([-bx,by]);return tondo(P,6)};
// la paulonia (gosan no kiri): tre foglie grandi, sopra tre grappoli dritti e staccati di 3, 5 e 3 fiori. È disegnata dritta, nel ventaglio in alto
const FOGLIA='M0 2C-2 -3 -8 -5 -12 -1.500C-16 2.500 -14.500 9 -10 13.500C-6.500 17 -2.500 19 0 23C2.500 19 6.500 17 10 13.500C14.500 9 16 2.500 12 -1.500C8 -5 2 -3 0 2Z',
  VENE='M0 4L0 18.500M0 4.500L-9 8M0 4.500L9 8M0 10L-5.500 13.500M0 10L5.500 13.500';
const FIORI=[[0,-90.500],[-5,-82.600],[5,-82.600],[-5.200,-74],[5.200,-74],[-21.600,-79],[-17.200,-71],[-26.600,-71],[21.600,-79],[17.200,-71],[26.600,-71]];
// una corolla a cinque petali
const corolla=(x,y,r,a=0)=>{const P=(k,q)=>[x+Math.sin((k*72+a)*Math.PI/180)*q,y-Math.cos((k*72+a)*Math.PI/180)*q].map(v=>+v.toFixed(1)).join(' ');return'M'+P(-.5,r*.68)+R(5,k=>'Q'+P(k,r*1.5)+' '+P(k+.5,r*.68))+'Z'};
const paulonia=(m,giu)=>{const s=giu?-1:1,q=(d,o)=>giu?muovi(muovi(d,o),{a:180}):muovi(d,o),F=(r,k=0)=>FIORI.map(([x,y])=>corolla(x*s+k,y*s+k,r,giu?36:0)).join(''),S=m.K[1],O=m.ril[1];
  const L=[{a:73,x:-6.500,y:-64.300,sx:.7,sy:1.140},{a:-73,x:6.500,y:-64.300,sx:.7,sy:1.140},{x:0,y:-69,s:.88}],[sx,dx,ce]=L.map(o=>q(FOGLIA,o)),V=L.map(o=>q(VENE,o)),lati=sx+dx,gambi=q('M0 -66L0 -88M0 -66C-8 -68 -19 -67 -21.600 -77M0 -66C8 -68 19 -67 21.600 -77',{});
  return cade(lati+ce,S,1.900,1.900)+p(F(4.300,1.900),S)+tr(gambi,O,2.200)+vol(lati,m.ril,{luce:[1.500,1.500]})+tr(V[0]+V[1],O,1.500)+dentro(lati,cade(ce,O,1.900,1.900))+vol(ce,m.ril,{luce:[1.500,1.500]})+tr(V[2],O,1.500)+
    p(F(4.300,.6),O)+p(F(4.100,-.2),m.ril[2])+p(FIORI.map(([x,y])=>el(x*s-.3,y*s-.3,1.150)).join(''),O)};
// il valore, 壹两 (un ryo): ogni segno in un quadrato di 100
const YI='M8 15H92M50 3V28M20 28H80M8 51V41H92V51M25 53H75M28 65H72V78H28ZM35 82L42 93M65 82L58 93M4 95H96',
  LIANG='M4 11H96M13 99V33H87V88Q87 98 74 96M36 11V48Q35 70 20 81M64 11V48Q63 72 44 86M39 51L48.500 62M67 53L79 70';
// i trattini a scalpello: file sfalsate che si fermano prima dell'orlo, dei ventagli e del riquadro
const stuoia=(passo=6.800)=>{let d='',c=1;for(let j=-14;j<=14;j++){const y=j*passo,A=Math.abs(y),lim=59*Math.sqrt(Math.max(0,1-(y/105)**2))-5.500,da=A<37.500?25:A<74?Math.max(8,(A-27)*1.327+8):99,x0=da+(j&1?3.500:0);if(lim-x0<3)continue;
  for(const s of[1,-1]){let x=x0;while(lim-x>3){c=(c*7+3)%11;let l=7+c*.9;if(lim-x-l<7)l=lim-x;d+=`M${f(s*(x+1.300))} ${f(y)}H${f(s*(x+l-1.300))}`;x+=l+2.600}}}return d};
/* ================================ la Doppia Aquila ================================ */
// una penna dalla radice alla punta: [scuro, luce]. c = quanto si piega. Il lato in ombra è sempre quello lontano dal sole
const corto=d=>d.replace(/-?\d+\.\d+/g,v=>+(+v).toFixed(1));
const penna=(x0,y0,x1,y1,w,c=0)=>{const L=Math.hypot(x1-x0,y1-y0),ux=(x1-x0)/L,uy=(y1-y0)/L,nx=-uy,ny=ux,P=(t,h)=>[x0+ux*t*L+nx*(h*w+c*4*t*(1-t)),y0+uy*t*L+ny*(h*w+c*4*t*(1-t))],
    lato=-(nx+ny)*.7071,punta=(ux+uy)*.7071,fa=(a,b,T)=>corto(curva([[0,-.24*a/.47],[.42,-a],[.78,-a*.9],[.94,-a*.5],[1,(b-a)*.1],[.945,b*.5],[.78,b*.9],[.42,b],[0,.24*b/.47]].map(([t,h])=>P(t*T,h)))+'Z'),o=.3*Math.abs(lato)+.05;
  return[fa(.47,.47,1),fa(lato>0?.47-o:.455,lato>0?.455:.47-o,punta>0?1-.085*punta:.99)]};
// ali: una penna sopra l'altra. fila: un ordine intero in due soli pezzi. cade: l'ombra portata
const ali=(L,t)=>L.map(([a,b])=>p(a,t[1])+p(b,t[0])).join(''),scure=L=>L.map(q=>q[0]).join(''),fila=(L,t)=>p(scure(L),t[1])+p(L.map(q=>q[1]).join(''),t[0]),cade=(d,k,dx=3.2,dy=3.2)=>`<path d="${d}" transform="translate(${dx} ${dy})" fill="${k}"/>`;
const aquila=m=>{
  const bianco=[m.ril[2],m.orlo[0]],dietro=[m.orlo[0],m.orlo[1]],P=L=>L.map(a=>penna(...a)),K=m.ombraCampo,O=m.ril[1],campo=el(0,0,91.300);
  // l'ala lontana: sta dietro quella vicina, alta come lei e staccata dalla testa
  const lontana=P([[-8,-20,14,-68,14,-4],[-11,-20,3,-70.500,14,-4],[-14,-20,-9,-70.500,14,-3],[-17,-20,-21,-66,14,-2],[-20,-20,-31,-57,13,-1]]),
    lontane=P([[-10,-6,4,-54,13,-3],[-13,-6,-8,-55,13,-3],[-16,-6,-19,-51.500,13,-2],[-18,-4,-28.500,-43,13,-1]]),
    coda=P([[32,14,85.500,6,13,-3],[33,17,84.500,17.500,13,-2],[33,20,80,28.500,13,-1],[32,23,72,38,13,0]]),
    // l'ala vicina: remiganti, copritrici grandi, e il braccio col bordo a piume
    remi=P([[0,10,50,17,13,-4],[2,4,67,11.500,14,-5],[4,-4,76.500,3,14,-6],[4,-12,82.500,-9,14,-7],[4,-20,81,-22,14,-7],[4,-28,72,-35,14,-7],[4,-34,57,-46.500,14,-6],[4,-40,41,-58.500,14,-5],[4,-44,24,-66.500,14,-4]]),
    grandi=P([[-4,8,34,10,12,-3],[-4,2,45,1.500,12.500,-3],[-4,-7,49,-10,12.500,-4],[-4,-17,47,-22,12.500,-4],[-2,-27,40,-35,12.500,-4],[0,-36,28,-47,12.500,-3]]);
  const corpo='M-47 0C-48 15 -38 28 -20 33C0 38.500 22 37 36 31C42 31.500 47 30.500 51 28C48 27 46 25.500 45 24C50 24 54 22.500 57 19.500C52 19 48.500 17.500 46.500 15.500C50 15 52.500 13 54 10C43 11 28 12 14 10C4 8 -4 2 -10 -8C-16 -18 -26 -22 -36 -16C-43 -12 -47 -6 -47 0Z',
    braccio='M-33 3C-33 -9 -25 -20 -17 -31C-10 -41 -6 -52 2 -57C9 -61 18 -58 18 -50C23 -45 20 -38 13 -37C18 -32 15 -25 8 -24C14 -20 13 -12 7 -11C14 -7 13 1 8 2C10 9 2 14 -8 14.500C-21 15 -32 12 -33 3Z',
    testaA='M-64 -16.500C-61 -24 -51 -28 -42.500 -25.500C-33 -22.500 -27 -12 -18 -2C-16 0 -14.500 3 -14.500 6C-18 4.500 -21 4.500 -24 4.500C-22 8 -22 11 -23 15C-27 12 -30 10.500 -33 9.500C-33 13 -35 17 -38 20C-40 15 -42 12 -44 9C-47 11 -50 12 -53 12C-51 8.500 -51 6.500 -52 4C-57 3 -62 0 -64 -5C-66 -9 -66 -12.500 -64 -16.500Z',
    becco='M-61 -19C-67 -20.500 -74 -19.500 -78.500 -15C-83 -10.500 -84 -4 -81.500 3C-79.500 -1.500 -77 -4 -72 -4.500L-59 -3.500C-56 -8 -57 -15.500 -61 -19Z',sotto='M-59 -4.500L-72.500 -4C-72 0 -67 2.500 -57.500 1.500Z';
  // le piumette, la coscia, le zampe raccolte all'indietro con tre artigli
  const piume=[[4,-49],[-4,-38],[5,-38],[-11,-27],[-2,-27],[-18,-16],[-9,-16],[0,-15],[-24,-5],[-15,-5],[-6,-4],[2,-4],[-11,6.500],[-2,6],[-26,20],[-16,23.500],[-5,25]].map(([x,y])=>ell([x,y,1.900,2.700,-32],m.ril[1])).join(''),
    coscia='M2 20.500C2 31.500 14 39 27 39.500C34 39.500 39 36 37 30C34 23.500 25 19.500 16 17C8 15 2 15 2 20.500Z',dita='M33 34.500Q43 31.500 50 35M35 36.500Q43 37.500 47.500 41.500M33.500 37Q38 40.500 39.500 45',unghie='M50 31.500C56.500 32.500 60 37.500 58.500 44C56.500 40.500 53 38.500 48.500 39ZM48.500 38.500C53.500 41 55 46.500 51.500 51.500C50.500 48 48 45.500 44 44.500ZM42.500 43C45.500 46.500 45.500 51.500 41.500 55.500C41 52 39.500 49.500 36.500 47.500Z';
  // il sole che sorge: il disco, la corona di raggi, i fasci chiari che salgono dietro l'aquila
  const Y=99,sole=el(0,Y,39),raggio=(a,r)=>f(Math.sin(a)*r)+' '+f(Y-Math.cos(a)*r),raggi=R(11,i=>{const a=(i-5)*11*Math.PI/180;return'M'+raggio(a,45)+'L'+raggio(a,i%2?50:55.500)}),fasci=R(8,i=>{const a=(i*22-77)*Math.PI/180,q=5.500*Math.PI/180;return`M0 ${Y}L${raggio(a-q,230)}L${raggio(a+q,230)}Z`});
  // il cielo ridipinto senza le strisce diagonali: qui la luce la fanno i fasci del sole
  return dentro(campo,p(el(0,0,91),m.campo[1])+dentro(el(4.600,4.600,91),p(el(0,0,110),m.campo[0])+p(fasci,m.campo[2])),g('translate(1.600 1.600)',tr(raggi,K,3.600)),tr(raggi,m.ril[0],3.600),ril(m,sole,{dx:0,dy:0,luce:[3,3]}),
    cade(scure(lontana)+scure(coda)+corpo+braccio+scure(remi)+testaA+becco+unghie,K))+labbro(m,campo,sole)+
    ali(lontana,dietro)+fila(lontane,dietro)+ali(coda,bianco)+dentro(scure(coda),cade(scure(remi.slice(0,4)),O,2.500,3.500)+cade(corpo,O,2.500,3.500))+
    p(unghie,m.ril[3])+tr(dita,m.orlo[1],7)+`<path d="${dita}" transform="translate(-.9 -.9)" fill="none" stroke="${m.orlo[0]}" stroke-width="4.600" stroke-linecap="round"/>`+
    vol(corpo,m.ril,{luce:[2.800,3.600]})+vol(coscia,m.ril,{luce:[2,3]})+
    ali(remi,m.ril)+fila(grandi,m.ril)+vol(braccio,m.ril,{luce:[3,2.600]})+piume+
    dentro(corpo+braccio,cade(testaA,O,2.500,3.500))+
    vol(sotto,m.ril,{luce:[1,1]})+vol(testaA,bianco,{luce:[2.600,2.600]})+vol(becco,m.ril,{luce:[2.400,2.600]})+
    p(el(-51.500,-10,4.700),m.ril[3])+p(el(-52.800,-10.300,1.600),'#fff')+p('M-62.500 -14C-57 -20 -48 -21.500 -40 -18C-46 -16.500 -51 -14.500 -56.500 -10Z',m.ril[3])+ell([-71.500,-12.500,2,1.200,-30],m.ril[3])+
    incisa(m,k=>giro('TWENTY DOLLARS',79.800,15,0,k),1.300,1.300)+
    riga(.8,82.300,'1933',17,m.ril[2])+riga(0,81.500,'1933',17,m.ril[3])};
/* ================================ Creso: il leone contro il toro ================================ */
// una pepita: un ovale largo, gonfio, con le gobbe
const raggioP=a=>1/Math.hypot(Math.sin(a)/1.065,Math.cos(a)/.865)+.02*Math.sin(a*2+.9)+.013*Math.sin(a*3+2.2)+.009*Math.sin(a*5+.6),PEPITA=FORME.polare(raggioP,30);
// una ciocca a fiamma: larga alla radice, a punta in fondo, piegata di c
const ciocca=(x0,y0,x1,y1,w,c=0)=>{const L=Math.hypot(x1-x0,y1-y0),ux=(x1-x0)/L,uy=(y1-y0)/L,nx=-uy,ny=ux,P=(t,h)=>[x0+ux*t*L+nx*(h*w+c*4*t*(1-t)),y0+uy*t*L+ny*(h*w+c*4*t*(1-t))],lato=-(nx+ny)*.7071,
  fa=(a,b,T)=>corto(curva([[0,-a*.8],[.36,-a],[.75,-a*.5],[1,0]].map(([t,h])=>P(t*T,h)))+curva([[1,0],[.75,b*.5],[.36,b],[0,b*.8]].map(([t,h])=>P(t*T,h))).replace(/^M[^C]*/,'')+'Z'),o=.34*Math.abs(lato)+.06;
  return[fa(.5,.5,1),fa(lato>0?.5-o:.48,lato>0?.48:.5-o,.97)]};
const creso=m=>{
  const K=m.ombraCampo,O=m.ril[1],N=m.ril[3],cupo=[m.orlo[0],m.orlo[1]],osso=[m.ril[2],m.orlo[0]],C=L=>L.map(a=>ciocca(...a)),
    // una punta che non esce mai dal campo
    resta=(x,y)=>{const r=Math.hypot(x,y),q=raggioP(Math.atan2(x,-y))*90-4;return r>q?[x*q/r,y*q/r]:[x,y]},
    // un giro di ciocche: dal centro (cx,cy), dalle radici r0 alle punte r1, da un angolo all'altro (0 = in alto, in senso orario)
    corona=(cx,cy,r0,r1,da,a,n,w,c)=>C(Array.from({length:n},(_,i)=>{const q=(da+(a-da)*i/(n-1))*Math.PI/180;return[cx+Math.sin(q)*r0,cy-Math.cos(q)*r0,...resta(cx+Math.sin(q-.16)*r1,cy-Math.cos(q-.16)*r1),w,c]}));
  /* il leone, a sinistra */
  const sotto=C([[-64,10,-76,40,18,-4],[-52,14,-60,50,18,-4],[-38,14,-42,50,17,-3]]),dietroL=corona(-44,-13,24,49,30,-186,10,23,-6),avantiL=corona(-43,-14,16,35,-24,-172,6,19,-5);
  const pettoL='M-78 -4C-88 18 -84 42 -69 54C-54 62 -36 58 -28 44C-24 30 -30 6 -46 -4Z',
    zampaL='M-64 36C-54 30 -42 35 -34 43C-26 47 -17 46 -10 49C-4 52 -4 61 -9 64C-15 67 -28 65 -38 64C-50 64 -62 61 -68 52C-71 45 -70 40 -64 36Z',
    facciaL='M-50 -45C-43 -51 -33 -50 -27 -45C-21 -40 -14 -40 -8 -36C-2 -33 0 -27 -3 -22C-6 -16 -12 -13 -18 -13C-25 -13 -29 -9 -31 -4C-33 5 -39 12 -46 12C-57 12 -63 0 -63 -14C-63 -30 -58 -41 -50 -45Z',
    musoL='M-25 -30C-21 -38 -12 -41 -6 -36C-1 -33 1 -26 -3 -21C-7 -14 -17 -10 -24 -13C-29 -16 -29 -24 -25 -30Z',nasoL='M-15 -40C-8 -43 2 -39 2 -32C2 -27 -5 -26 -8 -29C-11 -32 -16 -35 -15 -40Z',
    mascL='M-40 -2C-34 7 -25 7 -18 8C-10 9 -4 12 -6 19C-9 27 -25 29 -35 26C-46 22 -50 9 -40 -2Z',golaL='M-37 -7L-4 -18C-9 -9 -10.500 0 -8.500 12L-31 14Z';
  /* il toro, a destra: collo, petto e zampa in un pezzo solo */
  const corpoT='M42 -30C46 -42 56 -47 66 -43C80 -37 88 -17 87 6C86 28 77 47 59 57C49 63 37 64 24 66L7 64L11 52C19 49 27 47 33 41C28 34 29 24 36 16Z',zoccolo='M11 51L5 64.500L23 66.600L26 55C22 52 16.500 50.600 11 51Z',
    testaT='M48 -44C39 -48 30 -45 26 -37C23 -29 20 -23 15 -18C10 -14 3 -13 -.5 -6C-3.500 1 -3 11 1 16.500C5 23 14 25.500 22 23C28 21.500 33 24 40 26C52 27 61 13 61 -3C61 -20 57 -39 48 -44Z',
    cornoT='M50 -31C40 -30 26 -32.500 17 -40C9.500 -46.500 7 -56 9.500 -68C13 -59 19.500 -52.500 29 -50.500C38 -49 46 -50 52 -46Z',cornoD='M34 -36C22 -36 7 -38 1 -47C-2.500 -53 -2.500 -58.500 -.5 -65C3 -57 9 -52.500 17 -51C26 -49.500 34 -48 38 -42Z',orecchioT='M54 -29C60 -38.500 71 -39 78 -31.500C72.500 -22.500 62 -19 54 -22Z';
  const ricci=[[53.500,-42,6.200],[46,-48,7],[36.500,-45.500,6.600],[47.500,-37,7],[38.500,-36,6.400]];
  const occhio=(x,y,s)=>vol(el(x,y,7.600),osso,{luce:[1.200,1.200]})+p(el(x+s*1.600,y+.8,4.900),N)+p(el(x+s*1.600-1.600,y-.4,1.700),'#fff');
  return dentro(PEPITA(.9),[scure(dietroL),pettoL,zampaL,facciaL,mascL,corpoT,testaT,orecchioT,cornoD,cornoT].map(d=>cade(d,K,3.300,3.400)).join(''))+
    // leone
    vol(pettoL,m.ril,{luce:[2,3]})+dentro(pettoL,p('M-70 0H-20V50H-46L-60 40Z',O))+ali(sotto,cupo)+ali(dietroL,cupo)+ali(avantiL,m.ril)+vol(zampaL,m.ril,{luce:[2.400,3]})+tr('M-21 50V56M-30 49V56',O,2)+p('M-10 58.500C-4 57 1 59.500 3 65.500C-2 66.500 -8 65 -10 58.500ZM-21 60C-15 59 -10 61 -8.500 67C-14 68 -19.500 66 -21 60ZM-32 59.500C-26 58.500 -21.500 60.500 -20 66.500C-25 67.500 -30.500 65.500 -32 59.500Z',m.ril[2])+
    vol(el(-56,-42,8.500),m.ril,{luce:[2,2]})+ell([-55,-41,4.600],O)+
    p(golaL,N)+dentro(golaL,ell([-20,13,13,8,-10],O))+vol(mascL,m.ril,{luce:[2.200,2.600]})+p('M-17.500 12L-11.500 -3.500L-7.500 12.500ZM-28 9L-24.500 0L-20.500 9Z',m.ril[2])+
    vol(facciaL,m.ril,{luce:[2.600,2.800]})+p('M-20.500 -14L-15.500 1L-10 -16ZM-29 -11L-26.500 -3.500L-22.500 -12Z',m.ril[2])+
    cade(musoL,O,-1,1.800)+vol(musoL,m.ril,{luce:[2.200,2.400]})+p(nasoL,N)+ell([-9,-38,3,1.400,18],O)+
    p([[-20,-24],[-14,-20],[-20,-18]].map(([x,y])=>el(x,y,1.500)).join(''),O)+
    occhio(-37,-29,1)+p('M-49.500 -35.500C-49 -42 -33 -42.500 -24.500 -29C-32 -33 -40 -34.500 -47 -32.800C-49 -32.400 -50 -33.600 -49.500 -35.500Z',N)+
    // toro
    vol(cornoD,cupo,{luce:[2,1.600]})+vol(corpoT,m.ril,{luce:[2.800,3]})+tr('M38 36.500C49 37.500 59 31 65 20M40 45.500C54 46 66 37 72.500 23',O,2.600)+
    p(zoccolo,N)+tr('M15.500 53L12 64.500',O,1.600)+
    dentro(corpoT,cade(testaT,O,3,3)+cade(orecchioT,O,2.400,3))+vol(orecchioT,m.ril,{luce:[2,2.200]})+p('M60 -28.500C63.500 -32 67 -33 71 -31.500C68 -28.500 64.500 -26.500 61 -26.300Z',O)+
    vol(testaT,m.ril,{luce:[2.800,3]})+
    // la piega del muso, la narice larga, la bocca stretta
    tr('M20 -13.500C26 -9 28.500 -3 28 3',O,2.600)+p('M3 -4.500C4.500 -10 12.500 -11 14.500 -5.500C15.500 -1 12 1.500 9 .5C6.500 -.5 3 .5 3 -4.500Z',N)+
    dentro(testaT,cade(cornoT,O,1.500,3)+cade(ricci.map(([x,y,r])=>el(x,y,r)).join(''),O,1.500,3),tr('M-4 11.300C6 10 14 12 21 11.500C24 11.200 26 10 27 7.500',N,2.400))+vol(cornoT,osso,{luce:[1.600,2.600]})+p(el(45,-42,8),O)+
    ricci.map(([x,y,r])=>vol(el(x,y,r),cupo,{luce:[1.500,1.500]})).join('')+tr(ricci.map(([x,y])=>`M${x-2} ${y}a2 2 0 1 1 2 2`).join(''),O,1.600)+
    occhio(40,-13.500,-1)+p('M54 -21C53 -28 36 -28.500 26.500 -13C34 -17.500 43 -19.500 51 -18C53 -17.500 54.300 -18.800 54 -21Z',N)};
/* ================================ lo zecchino dei miracoli ================================ */
const stella=(x,y,r,a=0,q=.47)=>{const P=k=>{const t=(k*36+a)*Math.PI/180,l=k%2?r*q:r;return(x+Math.sin(t)*l).toFixed(1)+' '+(y-Math.cos(t)*l).toFixed(1)};return'M'+Array.from({length:10},(_,k)=>P(k)).join('L')+'Z'};
const FZ=FORME.aMano(1.3,.02),miracoli=m=>{
  // la coda della Volpe è l'unico colore pieno: è lei che racconta l'imbroglio
  const F=m.stato==='FDC',K=m.ombraCampo,O=m.ril[1],verde=F?SMALTI.bosco:m.campo,terraT=[m.ril[1],m.ril[3]],codaT=F?['#F47B45','#CB4F28']:[m.ril[0],m.ril[1]],puntaT=F?['#FFF3DC','#E8C592']:[m.ril[2],m.orlo[0]],
    campo=FZ(.9225),X=-13,E=1.050,AL=([x,y])=>[x*E+X,12+(y-12)*E],tondi=(L,q=0,k=0)=>L.map(([x,y,r])=>el(x+k,y+k,r+q)).join('');
  // la chioma a palle, gli zecchini, il tronco che si apre in due rami
  const chioma=[[0,-16,28],[-24,-7,17.500],[24,-7,17.500],[-17,-29,19.500],[17,-29,19.500],[0,-40,17.500],[-13,6,14.500],[13,6,14.500]].map(([x,y,r])=>[...AL([x,y]),r*E]),
    zecchini=[[1,-43],[-20,-32],[21,-33],[-30,-9],[-7,-20],[14,-14],[31,-8],[-15,4],[17,8]].map(AL),
    tronco='M-17 54C-9 43 -6.500 33 -7 23C-13 19 -19 13 -22 5L-17 2.500C-13.500 9 -9 12 -4 14C-3.500 6 -5 -2 -9 -9L-4 -11C.500 -4 2.500 5 3.500 14C9 11.500 13 8 16 4L20 6.500C17.500 14 12.500 20 7 24C6 33 8 44 16 54Z';
  const colle=curva([[-98,58],[-62,47],[-24,42],[12,43.500],[40,44],[64,37.500],[98,30]],110),
    // la coda esce da dietro la collinetta, si gonfia e alza la punta: i ciuffi di pelo vanno tutti verso la punta
    codaV='M66 58C66 46 58 41 51 35.500C42 28.500 35.500 22 34.500 10.500C36.500 12.300 38 13.300 39.500 13.500C37.800 5.500 38 -1.500 40.500 -8.500C42 -7 43.500 -6 45 -5.700C47.500 -15 55 -22.500 68 -26.500C64.500 -19 63.500 -12 64.800 -4.500C67 6 74 13 78.500 22C83 31 83 44 82 58Z',puntaV='M32 -8.500L44.500 -.5L49.500 -9L54.500 2L59.500 -5.500L65 3.500L70 -3.500L92 -36H32Z';
  const LU=45,giroStelle=(r,k)=>R(28,i=>{const a=((i*360/28+180)%360)-180,q=a*Math.PI/180;return a<-105||a>72||Math.abs(a-LU)<14?'':stella(Math.sin(q)*80.500+k,-Math.cos(q)*80.500+k,r,a)}),
    grande=stella(-61,28,7.500,-12,.42)+stella(42,-22,5.800,14,.42),luna='M46.500 -62.500A13.500 13.500 0 1 1 45.500 -36.500A14.500 14.500 0 0 0 46.500 -62.500Z',
    // il lustro sulla chioma: due archi, uno per palla
    lustro=[[5,16.200,-66,-14],[3,17.600,-84,-34]].map(([i,r,a,b])=>{const[x,y]=chioma[i],P=q=>f(x+Math.sin(q*Math.PI/180)*r)+' '+f(y-Math.cos(q*Math.PI/180)*r);return`M${P(a)}A${r} ${r} 0 0 1 ${P(b)}`}).join('');
  return dentro(campo,
    p(giroStelle(4.200,1.300),K)+p(giroStelle(4.200,0),m.ril[0])+cade(grande,K,1.600,1.600)+p(grande,m.ril[2])+
    cade(luna,K,2.400,2.400)+vol(luna,[m.ril[2],m.ril[0]],{luce:[1.800,1.800]})+
    cade(codaV,K,3,2.600)+vol(codaV,codaT,{luce:[3,2.600],poi:tr('M55.500 29.500C49.500 25 46.500 20 46 13.500M66 30C59.500 24.500 56 19 55 12',codaT[1],2.200)})+dentro(codaV,p(puntaV,puntaT[1])+dentro(puntaV,`<path d="${codaV}" transform="translate(-3 -2.600)" fill="${puntaT[0]}"/>`))+
    // il prato d'oro, con i solchi
    p(colle,m.ril[2])+g('translate(0 2.800)',p(colle,m.ril[0]))+tr('M-80 63C-68 58 -58 55 -48 54M-68 73C-56 68 -48 66 -40 65M36 56C50 55 62 51 76 45M30 68C44 68 56 65 68 60M-30 79C-16 82 0 82 14 80',O,2.400))+
    p(el(X,51,27,8.500),m.ril[3])+
    cade(tondi(chioma,3),K,3.400,3.400)+p(tondi(chioma,3),O)+p(tondi(chioma,2.300,-.7),m.ril[0])+vol(tondi(chioma),verde,{luce:[4,4]})+tr(lustro,verde[2],2.600)+
    tr([[-6,-33],[8,-28],[-21,-20],[28,-20],[4.500,-3],[-29,4],[30.500,5]].map(q=>{const[x,y]=AL(q);return`M${f(x-4)} ${f(y)}q4 5 8 0`}).join(''),verde[1],2.200)+
    g(`translate(${X} ${f(54-54*E)}) scale(${E})`,vol(tronco,m.ril,{luce:[3,1.500]})+tr('M-3 26C-4 34 -3 40 -6 46M1.500 30C1.500 37 3 42 4.800 46',O,1.800))+
    p(tondi(zecchini.map(([x,y])=>[x,y,9.800]),0,1.900),verde[1])+p(tondi(zecchini.map(([x,y])=>[x,y,9.800])),O)+p(tondi(zecchini.map(([x,y])=>[x,y,8.700]),0,-.9),m.ril[0])+
    `<path d="${tondi(zecchini.map(([x,y])=>[x,y,5.700]),0,-.6)}" fill="none" stroke="${O}" stroke-width="1.300"/>`+
    tr(zecchini.map(([x,y])=>`M${f(x-6.500)} ${f(y-4)}Q${f(x-4.800)} ${f(y-7.200)} ${f(x-1.300)} ${f(y-8)}`).join(''),m.ril[2],2.100)+
    // uno zecchino ancora mezzo sepolto e la terra smossa
    cade(el(X+29,49,8.500),O,1.500,1.500)+vol(el(X+29,49,8.500),m.ril,{luce:[1.400,1.400]})+`<path d="${el(X+28.500,48.500,5)}" fill="none" stroke="${O}" stroke-width="1.300"/>`+
    g(`translate(${X} 0)`,vol('M-34 58C-34 51 -28 49 -24 52C-21 47 -12 48 -10 53C-7 49 2 49 5 53.500C8 48 16 48 19 52C23 48.500 32 50.500 33 57.500C31 64 15 67 0 67C-16 67 -32 64.500 -34 58Z',terraT,{luce:[2,2.600]}),
      p([[-41,60,2.600],[-27,71.500,2],[40,61,2.800],[27,68,2.200],[-37,71,1.700]].map(([x,y,r])=>el(x,y,r)).join(''),O),tr('M-24 58q2.500 2.500 5 0M-8 60q2.500 2.500 5 0M9 59q2.500 2.500 5 0M22 57q2.500 2 4.500 0',m.ril[3],1.900))+labbro(m,FZ(.922),colle)};
export const M={
  koban:{id:'koban',nome:'Il koban',forma:FK,materia:'oro',smalto:null,orlo:7,taglio:'liscio',spesso:[7,5],
    stelle:[[-47,-84,15],[60,-78,8]],ombraTerra:[7,113,56,7],scalaAnello:.9,lucido:curva([-62,-55,-48,-41,-34,-27].map(a=>FK.punto(.965,a*Math.PI/180))),
    figura:m=>{const S=m.stato==='FDC'?SMALTI.vino:m.campo;m={...m,K:S};
      const V=ventaglio(0),v=ventaglio(4),st=stuoia();
      const carattere=(d,cy,w,h)=>`<g transform="translate(${-w/2} ${cy-h/2}) scale(${w/100} ${h/100})">${d}</g>`,car=(k,q=0)=>`<g transform="translate(${q} ${q})" fill="none" stroke="${k}" stroke-width="8.600" stroke-linecap="round" stroke-linejoin="round">${carattere(`<path d="${YI}"/>`,-15.200,27,27)}${carattere(`<path d="${LIANG}"/>`,14.600,27,27)}</g>`;
      return tr(st,m.campo[1],2.8)+`<path d="${st}" transform="translate(.4 1.300)" stroke="${m.ril[2]}" stroke-width=".9" stroke-linecap="round" opacity=".7"/>`+
        ril(m,V)+smaltino(m,v,S,striscia(-106,-84)+striscia(-76,-70))+paulonia(m)+
        ril(m,muovi(V,{a:180}))+smaltino(m,muovi(v,{a:180}),S,striscia(40,58)+striscia(66,71))+paulonia(m,true)+
        ril(m,rr(-20.500,-36,41,71.500,6))+smaltino(m,rr(-17.200,-32.700,34.400,64.900,3.500),S,striscia(-60,-32)+striscia(-24,-18))+car(S[1],1.4)+car(m.ril[0])}},
  aquila:{id:'aquila',nome:'La Doppia Aquila',forma:FORME.tonda,materia:'oro',smalto:'mare',orlo:9,stelle:[[-89,-44,14],[76,-86,8]],figura:aquila},
  creso:{id:'creso',nome:'Leone contro toro',forma:PEPITA,materia:'oro',smalto:'viola',orlo:10,taglio:'liscio',spesso:[16,14],scalaAnello:.86,stelle:[[-75,-66,15],[90,-74,8]],ombraTerra:[6,104,92,8],figura:creso},
  miracoli:{id:'miracoli',nome:'Lo zecchino dei miracoli',forma:FZ,materia:'oro',smalto:'notteverde',orlo:8,taglio:'liscio',spesso:[6,5],ombraTerra:[3,107,80,7.500],figura:miracoli}
};
