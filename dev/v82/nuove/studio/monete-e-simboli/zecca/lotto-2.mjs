// Lotto 2 · argento e bronzo antichi: gli attrezzi di Giunone Moneta, la rosa di Rodi, il dollaro bucato, l'asse di Giano.
import {FORME,SMALTI,ril,solco,incisa,giro,riga,p,tr,el,ell,rr,tondo,dentro,vol,g,mesci} from './zecca.mjs';

/* ---- i miei ferri ---- */
const c=x=>+(+x).toFixed(1);
// sposta, gira, ingrandisce o specchia un tracciato (solo comandi assoluti). Così tante foglie stanno in un pezzo solo e la luce resta in alto a sinistra per tutte
const posa=(d,x=0,y=0,a=0,s=1,sp=1)=>{const C=Math.cos(a*Math.PI/180)*s,S=Math.sin(a*Math.PI/180)*s,P=(u,v)=>`${c(x+u*sp*C-v*S)} ${c(y+u*sp*S+v*C)}`,t=d.match(/[A-Z]|-?(?:\d+\.?\d*|\.\d+)/g);let i=0,k='',u=0,v=0,o='';const n=()=>+t[i++];
  while(i<t.length){if(/[A-Z]/.test(t[i]))k=t[i++];
    if(k==='Z'){o+='Z';continue}
    if(k==='H'){u=n();o+='L'+P(u,v)}else if(k==='V'){v=n();o+='L'+P(u,v)}
    else if(k==='A'){const rx=n(),ry=n(),r=n(),l=n(),w=n();u=n();v=n();o+=`A${c(rx*s)} ${c(ry*s)} ${c(r*sp+a)} ${l} ${sp<0?1-w:w} ${P(u,v)}`}
    else{o+=k;for(let j=0;j<{M:1,L:1,C:3,Q:2}[k];j++){u=n();v=n();o+=(j?' ':'')+P(u,v)}}}
  return o};
const specchia=d=>posa(d,0,0,0,1,-1);
// una linea morbida che passa per tutti i punti (come «curva», con meno cifre)
const morbida=P=>{let d=`M${c(P[0][0])} ${c(P[0][1])}`;for(let i=0;i<P.length-1;i++){const a=P[i-1]??P[i],b=P[i],e=P[i+1],h=P[i+2]??e;d+=`C${c(b[0]+(e[0]-a[0])/6)} ${c(b[1]+(e[1]-a[1])/6)} ${c(e[0]-(h[0]-b[0])/6)} ${c(e[1]-(h[1]-b[1])/6)} ${c(e[0])} ${c(e[1])}`}return d};
// un nastro cicciotto: una linea morbida per i punti [x,y,larghezza], con le punte tonde
const nastro=(P,n=2)=>{const cr=(a,b,e,h,t)=>.5*(2*b+(e-a)*t+(2*a-5*b+4*e-h)*t*t+(3*b-a-3*e+h)*t*t*t),S=[];
  for(let i=0;i<P.length-1;i++){const a=P[i-1]??P[i],b=P[i],e=P[i+1],h=P[i+2]??e;for(let j=0;j<n;j++)S.push([0,1,2].map(k=>cr(a[k],b[k],e[k],h[k],j/n)))}S.push(P.at(-1));
  const A=[],B=[];S.forEach((s,i)=>{const a=S[Math.max(0,i-1)],b=S[Math.min(S.length-1,i+1)],l=Math.hypot(b[0]-a[0],b[1]-a[1])||1,x=(a[1]-b[1])/l*s[2]/2,y=(b[0]-a[0])/l*s[2]/2;A.push([s[0]+x,s[1]+y]);B.unshift([s[0]-x,s[1]-y])});
  const r0=c(P[0][2]/2),r1=c(P.at(-1)[2]/2);return morbida(A)+`A${r1} ${r1} 0 0 0 ${c(B[0][0])} ${c(B[0][1])}`+morbida(B).replace(/^M[^C]*/,'')+`A${r0} ${r0} 0 0 0 ${c(A[0][0])} ${c(A[0][1])}Z`};
// una foglia d'alloro distesa verso destra, dalla radice 0,0 alla punta l,0
const alloro=(l,w)=>`M0 0C${c(l*.2)} ${-w} ${c(l*.66)} ${-w} ${l} 0C${c(l*.66)} ${w} ${c(l*.2)} ${w} 0 0Z`;
// lo stesso contorno «a mano» della zecca, con meno punti (pesa la metà). gobbe = il raggio per ogni angolo: serve anche alla corona e al lampo, che così seguono la forma storta
const gobbe=(s,q)=>a=>.969+q*Math.sin(a*2+s)+q*.7*Math.sin(a*3+s*2.7)+q*.35*Math.sin(a*5+s*1.3);
const lampoOrlo=(fn,orlo,da=-64,a=-24,q=1-orlo/200)=>morbida([0,.25,.5,.75,1].map(t=>{const u=(da+(a-da)*t)*Math.PI/180,r=fn(u)*100*q;return[Math.sin(u)*r,-Math.cos(u)*r]}));

// un ricciolo: il tondo e la sua spirale
const riccio=(x,y,r)=>posa(el(0,0,r),x,y),giro1=(x,y,r)=>`M${c(x-r*.5)} ${c(y+r*.35)}C${c(x-r*.75)} ${c(y-r*.6)} ${c(x+r*.6)} ${c(y-r*.75)} ${c(x+r*.5)} ${c(y+r*.1)}C${c(x+r*.4)} ${c(y+r*.55)} ${c(x-r*.15)} ${c(y+r*.4)} ${c(x-r*.05)} ${c(y)}`;
// un filo in rilievo (steli, serpenti): ombra sul campo, lato scuro, lato in luce
const filo=(m,d,w,o=2)=>tr(posa(d,o,o),m.ombraCampo,w)+tr(d,m.ril[1],w)+tr(posa(d,-w*.13,-w*.13),m.ril[0],c(w*.72));
// foglie d'alloro a due toni: ogni foglia è [x,y,giro,lunga,larga]. La nervatura la divide: la metà che guarda il sole è chiara, l'altra è scura
const mezza=(l,w,s)=>`M0 0C${c(l*.2)} ${c(-w*s)} ${c(l*.64)} ${c(-w*s)} ${l} 0Q${c(l*.5)} ${c(-w*.1*s)} 0 0Z`;
const fronde=F=>({tutte:F.map(([x,y,a,l,w])=>posa(alloro(l,w),x,y,a)).join(''),luce:F.map(([x,y,a,l,w])=>posa(mezza(l,w,Math.cos(a*Math.PI/180)>Math.sin(a*Math.PI/180)?1:-1),x,y,a)).join('')});
// le lettere un po' più grasse, con gli angoli tondi
const grassa=(k,x,w=46)=>`<g stroke="${k}" stroke-width="${w}" stroke-linejoin="round">${x}</g>`;

/* ---- 1 · Giunone Moneta: denario di Tito Carisio, Roma, 46 a.C. Gli attrezzi della zecca dentro la corona d'alloro ---- */
const G=gobbe(5.14,.016);
const giunone=m=>{
  const medio=[m.orlo[0],m.ril[1],m.ril[2],m.ril[3]],fondo=mesci(m.ril[1],m.ril[3],.3);
  // la corona: foglie a coppie, più grosse in basso, che salgono dal nodo fino ai lati della scritta. st(t) = il punto dello stelo e la direzione in cui cresce
  const st=t=>{const q=t*Math.PI/180,r=G(q)*79;return[Math.sin(q)*r,-Math.cos(q)*r,t+(t>0?180:0)]},ramo=s=>morbida([170,150,130,110,90,62].map(t=>st(t*s).slice(0,2))),rami=ramo(1)+ramo(-1),
    T=[157,143,129,115,101,87,73.500],fila=b=>T.flatMap((t,i)=>[[t,b],[-t,-b]].map(([u,k])=>{const[x,y,a]=st(u);return[x,y,a+k,18.500-i*.55,7.2-i*.2]})),fuori=fronde([...fila(30),...[60.500,-60.500].map(u=>{const[x,y,a]=st(u);return[x,y,a,14.500,5.800]})]),dentro2=fronde(fila(-30));
  // il punzone, lo stampo di sopra: un cappuccio di metallo con la testa appiattita dalle martellate
  const punzone='M-22.500 -3.500C-22 -20 -18.500 -36 -15 -47.500C-12.500 -55.500 -8 -59 0 -59C8 -59 12.500 -55.500 15 -47.500C18.500 -36 22 -20 22.500 -3.500Q22.500 0 19.500 0H-19.500Q-22.500 0 -22.500 -3.500Z',
    fusto='M-18 8H18C12.500 21 12.500 32 23 43H-23C-12.500 32 -12.500 21 -18 8Z',piano='M-29.500 0H29.500Q32.500 0 31.500 4C28.500 13 21 17 14 18H-14C-21 17 -28.500 13 -31.500 4Q-32.500 0 -29.500 0Z';
  const tenaglia=s=>posa(nastro([[-1,-41,5.5],[-10.500,-35,8],[-12,-22.500,9],[0,-9.500,9.500],[6.500,8,8.5],[8,23,8.5],[8,36,9.400]]),-45,0,0,1,s);
  // la ghirlanda sul punzone: una fascia d'alloro che gli gira attorno, tutta nello stesso verso
  const fascia='M-26 -28Q0 -16 26 -28V-11Q0 1 -26 -11Z',gh=[-1,1].map(s=>fronde([-22,-13,-4,5,14].map(x=>[x,-13.500-6*(x/21)**2,-x*1.100+s*27,12.5,5.600])));
  const fiocco='M-3 75C-8 62.500 -23 60.500 -25 70.500C-26.500 80.500 -11 83.500 -3 78Z',piega='M-8 75C-11 69.500 -19.500 67.500 -20.500 71.500C-21 76 -13 78 -8 75Z';
  return dentro(FORME.polare(G,34)(.925),tr(posa(rami,2,2.200),m.ombraCampo,3.400),p(posa(fuori.tutte+dentro2.tutte,2.400,2.600),m.ombraCampo))+tr(rami,m.ril[1],2.800)+[fuori,dentro2].map(f=>p(f.tutte,m.ril[1])+p(f.luce,m.ril[0])).join('')+
    // il nodo in basso
    ril(m,fiocco+specchia(fiocco),{dx:2.2,dy:2.4,luce:[2,2.200]})+p(piega+specchia(piega),m.ril[1])+ril(m,rr(-6,69,12,13.500,4.5),{dx:1.4,dy:1.8,luce:[2,2.200]})+
    // le tenaglie: il braccio dietro è un tono sotto
    ril(m,tenaglia(1),{t:medio,luce:[2.8,2.6]})+ril(m,tenaglia(-1),{dx:1.8,dy:1.8,luce:[2.8,2.6]})+vol(el(-45,-9.500,6),m.ril,{luce:[1.6,1.6]})+ell([-45.500,-10,2.200],m.ril[3])+
    // il martello: il manico passa la testa e spunta sopra
    ril(m,nastro([[44.500,-42,8.5],[44.500,0,9],[44.500,40,12]]),{t:medio,luce:[3,2],poi:tr('M36 29Q44.500 32 53 29M36 35Q44.500 38 53 35',m.ril[1],2)})+ril(m,rr(29,-38,31,22,6),{dx:3,luce:[3.6,4],poi:tr('M36.500 -45V-10M52.500 -45V-10',m.ril[1],2)})+
    // l'incudine (fusto, base, piano) e il punzone con la ghirlanda
    p(posa(piano+punzone+gh.map(f=>f.tutte).join(''),3.400,3.400),m.ombraCampo)+ril(m,fusto,{t:medio,luce:[7,0],poi:p('M-40 0H40V21Q0 28 -40 21Z',m.ril[1])})+ril(m,rr(-29,41,58,16.500,5),{luce:[3.4,4]})+vol(piano,m.ril,{luce:[3,4.4]})+dentro(piano,p(posa(punzone,3.400,3.600),fondo))+
    vol(punzone,m.ril,{luce:[5.500,2.500],lampo:[-8,-44,2.600,7,14],poi:p(fascia,m.ril[1])})+gh.map(f=>p(f.tutte,fondo)+p(f.luce,m.ril[0])).join('')+
    incisa(m,k=>grassa(k,giro('MONETA',76.500,24,0,k,{aria:1.1}),36))};

/* ---- 2 · La rosa di Rodi: tetradracma d'argento, circa 408-400 a.C. La rosa dentro il quadrato incavato, il bocciolo a sinistra, il caduceo a destra, sopra ΡΟΔΙΟΝ ---- */
// il tondello tira un po' al quadrato: è il punzone quadrato che lo ha schiacciato
const D=a=>.972-.015*Math.cos(a*4+.2)+.012*Math.sin(a*2+.6)+.010*Math.sin(a*3+1.9);
const rosa=m=>{
  const fdc=m.stato==='FDC',S=fdc?SMALTI.rosa:m.campo,n={...m,campo:S,ombraCampo:S[1],smaltata:fdc},O=m.orlo,striscia='M-150 40L40 -150H92L-150 92ZM-150 108L108 -150H122L-150 122Z';
  // il quadrato incavato: la parete in alto a sinistra è in ombra, quella in basso a destra prende luce
  const quadro=(k,r)=>tondo([[-68,-66],[65,-69],[69,65],[-65,69]].map(([x,y])=>[x-Math.sign(x)*k,y-Math.sign(y)*k]),r),Q=quadro(0,14),I=quadro(5,10.500),tondello=FORME.polare(D,34)(.952);
  // ΡΟΔΙΟΝ: la delta è un triangolo, le altre lettere ci sono già
  const L=22.500,y0=-39,delta=`<path transform="translate(${c(-6.200-.372*L)} ${y0}) scale(${L/1000})" fill-rule="evenodd" d="M12 0L292 -660H452L732 0ZM206 -132H538L372 -524Z"/>`,scritta=k=>grassa(k,`<g fill="${k}">`+[['P',-42.500],['O',-24.900],['I',7.900],['O',21.700],['N',41]].map(([l,x])=>riga(x,y0,l,L,k)).join('')+delta+'</g>',34);
  // il fiore, disegnato con il calice in 0,0 e poi messo al suo posto. Tre profondità d'argento: davanti chiaro, ai lati medio, dietro scuro
  const F=d=>posa(d,-7,22,0,.87),due=d=>d+specchia(d),medio=[O[0],m.ril[1],m.ril[2],m.ril[3]],lontano=[mesci(O[0],m.ril[1],.45),mesci(m.ril[1],m.ril[3],.2),m.ril[2],m.ril[3]];
  const lato='M0 3C-15 8 -36 5 -46 -9C-52 -18 -51 -30 -44 -33C-37 -34 -33 -28 -31 -21C-25 -10 -11 -4 0 3Z',orloLato='M-44 -33C-54 -32 -57 -19 -47 -8C-48 -18 -47 -26 -44 -33Z',
    dietro='M-6 -4C-34 -8 -44 -26 -41 -43C-38 -56 -24 -59 -15 -51C-8 -43 -6 -22 -6 -4Z',
    sinistro='M1 1C-20 1 -34 -14 -34 -33C-34 -45 -29 -53 -21 -56C-17 -43 -5 -34 15 -31C20 -20 15 -5 1 1Z',destro='M-2 1C19 1 33 -14 34 -33C34 -45 30 -52 23 -55C19 -43 8 -34 -8 -30C-14 -20 -13 -5 -2 1Z',
    cuore='M-22 -46C-22 -58 -11 -64 1 -64C13 -64 23 -58 23 -46C18 -36 8 -31 0 -30C-9 -32 -18 -37 -22 -46Z';
  const sepali='M0 4C-6 -6 -20 -5 -31 7C-22 13 -9 13 0 8C9 13 22 13 31 7C20 -5 6 -6 0 4Z',coppa=el(0,7,8,7);
  const B=d=>posa(d,-41,47,-12,1.02);
  return p(tondello,O[0])+(m.stato==='MB'?'':dentro(tondello,p(striscia,m.ril[0])))+
    g('scale(1.035)',p(Q,O[1])+dentro(Q,p('M80 -80V80H-80Z',m.stato==='MB'?m.ril[0]:O[2]))+p(I,S[1])+dentro(I,p(posa(I,4.600,4.600),S[0]),m.stato==='MB'?'':p(striscia,S[2]))+
    incisa(n,scritta)+
    // il ramo del bocciolo, la foglia, lo stelo
    filo(n,'M-5 53C-16 58 -32 58 -41 49',5)+
    [[-3,50,-20,34,11]].map(a=>{const f=fronde([a]);return p(posa(f.tutte,2.4,2.6),n.ombraCampo)+p(f.tutte,m.ril[1])+p(f.luce,m.ril[0])}).join('')+
    ril(n,nastro([[-7,26,6.5],[-5,40,6.5],[-6,55,7.5]]),{dx:2.4,dy:2.4,luce:[1.8,1.8]})+
    // il bocciolo
    ril(n,B('M0 0C-11 -3 -13 -17 -1 -31C12 -21 12 -5 0 0Z'),{dx:2.4,dy:2.4,luce:[2,2]})+tr(B('M-1.500 -26.500C-4 -18 0 -10 7 -7.500'),m.ril[1],2)+vol(B('M0 4C-8 4 -13 -2 -13 -14C-7 -12 -3 -7 0 -3C2 -7 6 -12 12 -15C13 -3 8 4 0 4Z'),medio,{luce:[1.6,1.8]})+
    // il fiore, da dietro in avanti
    p(posa(F(due(lato+dietro)+cuore+sepali),3.4,3.4),n.ombraCampo)+vol(F(due(dietro)),lontano,{luce:[2.4,2.6]})+
    vol(F(cuore),medio,{luce:[2.4,2.2]})+tr(F('M-14.500 -44C-16 -54 -7 -58.500 2 -58.500C12 -58.500 17 -52 14 -45.500C10.500 -39 0 -39 -4 -44C-6.500 -48.500 0 -52.500 5.500 -49.500'),m.ril[1],2.600)+
    vol(F(due(lato)),medio,{luce:[2.4,2.8]})+p(F(due(orloLato)),m.ril[0])+
    vol(F(destro),m.ril,{luce:[2.6,2.6]})+dentro(F(destro),p(posa(F(sinistro),3.4,.5),m.ril[1]))+
    vol(F(sinistro),m.ril,{luce:[2.8,2.8]})+tr(F('M-28.500 -45C-23 -34 -9 -26 11 -24.500M28.500 -44C26 -37.500 21.500 -32 16 -28.500'),m.ril[1],2.4)+
    // il calice
    vol(F(coppa),medio,{luce:[1.8,2]})+vol(F(sepali),lontano,{luce:[1.8,2.2]})+
    // il caduceo: il bastone e due serpenti intrecciati che si guardano (la coda sottile, la testa grossa)
    g('translate(50.800 38) scale(.83)',filo(n,'M0 6V24',5.8)+[-1,1].map(s=>ril(n,nastro([[0,6,3.6],[s*-7,2.5,4.6],[s*-8,-5.500,4.8],[0,-12.5,5],[s*7.5,-16.500,5],[s*9.400,-22.500,5.4],[s*7,-27.500,7.4],[s*3.200,-26.500,5.4]],3),{dx:1.8,dy:1.8,luce:[1.1,1.2]})+ell([s*6.300,-28.200,1],m.ril[3])).join('')))};

/* ---- 3 · Il dollaro bucato: Sydney, 1813. Un pezzo spagnolo a cui hanno tolto il centro: l'anello con la scritta nuova e, davanti, il tondino con la corona ---- */
const BUCO=37;
const bucato=m=>{
  const medio=[m.orlo[0],m.ril[1],m.ril[2],m.ril[3]],pelo=[mesci(m.ril[0],m.ril[1],.55),mesci(m.ril[1],m.ril[3],.35)];
  // attorno al buco si ragiona ad angoli: 0 = in alto, 90 = a destra
  const q=(a,r)=>[Math.sin(a*Math.PI/180)*r,-Math.cos(a*Math.PI/180)*r],P=(a,r)=>q(a,r).map(c).join(' ');
  // quel che avanza del re, che guardava a destra: il profilo, girato un po' in su perché il tondino non lo copra
  const V=d=>posa(d,0,0,-11),viso=`M${P(33,40)}L${P(33,59)}C38 -49 41.5 -46 43.3 -42`+V('M50.500 -33C51.500 -27 51 -23 53 -19C57 -11 67 -2 67.500 5C68 11 62 13.500 56 12.500C54.500 14.500 55 16 57 18C59.500 21 57.500 24 54.500 24.500C57.500 26.500 58 31 54 32.500C51.500 34 52 36 53 38.500C55 43 52 49 45 50C38 51 36 54 36 62L20 70L6 20Z').replace(/^M[^C]*/,'');
  // la parrucca: una fila di riccioli grossi attorno al buco
  const base=`M${P(37,60)}A60 60 0 0 0 ${P(-60,60)}A60 60 0 0 0 ${P(-160,60)}L${P(-150,38)}A38 38 0 0 1 ${P(-40,38)}A38 38 0 0 1 ${P(41,38)}Z`,R0=[[-63,57,10.300],[-85,58.500,11.500],[-108.500,59,12],[-132,58.500,11.500],[-154.500,57,10.500]].map(([a,r,g])=>[...q(a,r),g,a]);
  // la spalla con il mantello
  const spalla='M-20 40C-26 50 -42 56 -64 56C-54 66.500 12 73 40 60L40 30Z',pieghe='M-44 58.500C-28 59 -14 55.500 -5 48M-26 63C-10 63.500 7 60 17 52';
  const F=[-47,-27,-7,13].flatMap(t=>[-29,29].map(b=>[...q(t,55),t+b,16.5,6.800])).concat([[...q(32,55),34,16,6.5]]),fr=fronde(F);
  // il tondino
  const t=36,X=54.5,Y=62,I=el(X,Y,t-5.5);
  const corona='M-19 9C-29 -6 -18 -19 -3 -12Q0 -10 3 -12C18 -19 29 -6 19 9Q0 15 -19 9Z',fascia='M-20 9Q0 15.500 20 9L19 18Q0 24.500 -19 18Z',finestre='M-14.500 7C-20 -4 -12 -11 -4 -7.500C-7 -2 -7 4 -6 8.500Q-10 8 -14.500 7ZM14.500 7C20 -4 12 -11 4 -7.500C7 -2 7 4 6 8.500Q10 8 14.500 7Z';
  return dentro(el(0,0,88.1),p(posa(base+R0.map(([x,y,r])=>riccio(x,y,r)).join('')+viso+spalla,3,3)+posa(fr.tutte,2.6,2.8),m.ombraCampo),
      vol(viso,m.ril,{luce:[2.4,2.6]}),tr(V('M57 3.500C53 3 51 7.500 53.500 10.500M55 25.500C52 25 50 25.500 48.500 27.500'),m.ril[1],2.2),tr('M38 -25C41 -29.500 45 -30 49 -26.500',pelo[1],3.200),
      vol(spalla,medio,{luce:[2.4,2.6]}),tr(pieghe,m.ril[1],2.6),
      p(base,pelo[1]),
      [[0,2,4],[1,3]].map(k=>vol(k.map(i=>riccio(...R0[i].slice(0,3))).join(''),pelo,{luce:[2.200,2.400]})+tr(k.map(i=>{const[x,y,r,a]=R0[i];return posa(giro1(0,0,r),x,y,a+80)}).join(''),pelo[1],2.8)).join(''),
      [base,viso].map(d=>dentro(d,p(posa(fr.tutte,1.600,2.200),pelo[1]))).join('')+p(fr.tutte,m.ril[1])+p(fr.luce,m.ril[0]))+
    // la vecchia scritta spagnola, quasi liscia
    `<g transform="translate(.8 .9)">${giro('CAROLUS IIII DEI GRATIA',93,10.5,0,mesci(m.orlo[0],m.orlo[1],.75),{aria:2})}</g>`+giro('CAROLUS IIII DEI GRATIA',93,10.5,0,mesci(m.orlo[0],m.orlo[2],.7),{aria:2})+
    // il labbro del buco e la scritta nuova
    p(el(2.600,2.600,BUCO+6.500),pelo[1])+vol(el(0,0,BUCO+6.500),m.ril,{luce:[2.2,2.2]})+
    incisa(m,k=>grassa(k,giro('NEW SOUTH WALES',78,18.5,0,k)+giro('1813',78.500,22,191,k,{sotto:true}),36))+
    // il tondino: un filo scuro che lo stacca dal re, spessore, orlo, campo, corona
    [viso,spalla,el(0,0,BUCO+6.500)].map(d=>dentro(d,p(el(X-.7,Y-.7,t+1.800),pelo[1]))).join('')+p(el(X+7.500,Y+6.500,t),m.taglio[1])+p(el(X+5,Y+4.300,t),m.taglio[0])+p(el(X+2.500,Y+2.200,t),m.taglio[0])+vol(el(X,Y,t),m.ril,{luce:[2.200,2.200]})+p(posa(I,1.500,1.500),m.orlo[m.stato==='MB'?0:2])+p(I,m.campo[1])+dentro(I,p(posa(I,3,3),m.campo[0]),m.stato==='MB'?'':p('M12 76L78 10H94L12 92Z',m.campo[2]))+
    g(`translate(${X-.5} ${Y-1}) rotate(-9)`,ril(m,corona,{dx:2,dy:2.200,luce:[1.8,2]})+p(finestre,m.campo[1])+ril(m,fascia,{dx:2,dy:2.200,luce:[1.8,2]})+[-11,0,11].map(x=>ell([x,16.800-Math.abs(x)*.15,2.300],m.campo[1])).join('')+ril(m,el(0,-14,3.6),{dx:1.4,dy:1.6,luce:[1.2,1.2]})+ril(m,'M-1.700 -26H1.700V-22.700H5V-19.300H1.700V-16H-1.700V-19.300H-5V-22.700H-1.700Z',{dx:1.4,dy:1.6,luce:[.9,1]}))};

/* ---- 4 · L'asse di Giano: bronzo fuso, Roma, 225-217 a.C. Due profili barbuti uniti dietro, sotto la stanghetta del valore ---- */
const J=gobbe(4.5,.022);
const giano=m=>{
  const due=d=>d+specchia(d),pelo=[mesci(m.ril[0],m.ril[1],.6),mesci(m.ril[1],m.ril[3],.45),m.ril[0],m.ril[3]],verde=[mesci(m.ril[0],m.ril[2],.8),mesci(m.ril[0],m.ril[1],.3)];
  // il profilo di sinistra (l'altro è il suo specchio): fronte, naso, labbra, guancia
  const viso='M0 -56H-34C-52 -57 -64 -52 -67.5 -42C-69 -36 -69.500 -31 -69 -25C-69.500 -16 -73 -8 -78 -1C-83 4 -86 8.500 -84.500 12.500C-83 16.500 -78 17 -73.500 15.500C-73 16.500 -73 17 -74 18.500C-78 20 -78 24 -74.500 25L-72 26C-76 27.500 -76 33 -71 34L-60 46L-20 50L0 44Z';
  // i capelli: la calotta, e al centro quattro ciocche ondulate che scendono dove le due teste si uniscono
  const calotta='M-68.500 -41C-65 -63 -36 -80 0 -80C36 -80 65 -63 68.500 -41C60 -49 50 -52 41 -48C34 -45 27 -49 18 -43H-18C-27 -49 -34 -45 -41 -48C-50 -52 -60 -49 -68.500 -41Z',nuca='M-10 -66H10L17 -40V30L21 42Q0 55 -21 42L-17 30V-40Z';
  const onda=(x,q)=>nastro([[x*.08,-75,.8],[x*.5,-64,4.8],[x*.88,-54,8.6],[x+q,-43,9.8],[x-q,-26,10],[x+q,-8,10],[x-q,10,10],[x+q,27,9.500],[x*1.45,44,5]]),ciocche=[-13.500,-4.500,4.500,13.500].map(x=>onda(x,x<0?-2.400:2.400));
  const collo='M-20 36L-21 54C-20 62.500 -9 65 0 65C9 65 20 62.500 21 54L20 36Z';
  // la barba: riccioli grossi che si toccano, su un fondo scuro
  const B=[[[-41,56.500,10],[-26,16,8.500]],[[-58.500,43,12.500],[-23,51,8.500]],[[-35,35,11.500]]],fondo='M-26 12L-20 52L-41 62L-62 50L-68 36L-40 30Z',tondi=B.map(q=>q.map(b=>riccio(...b)).join(''));
  // l'alloro: tre coppie per parte e la foglia di punta sulla fronte
  const F=[[-6,33],[-6,-33],[-21,33],[-21,-33],[-36,31],[-36,-33],[-49.500,9]].map(([t,b])=>{const q=t*Math.PI/180;return[Math.sin(q)*78,5-Math.cos(q)*78,180+t+b,17.500,7]}),fr=fronde([...F,...F.map(([x,y,a,l,w])=>[-x,y,180-a,l,w])]);
  const sagoma=calotta+due(viso)+collo+due(tondi.join('')+fondo)+fr.tutte;
  const occhio=s=>p(el(s*51,-15,13.500,12.500),m.ril[1])+p(el(s*51.700,-15.500,12.500,11.500),m.ril[2])+p(el(s*56,-15,8),m.ril[3])+ell([s*56,-15,5.200],m.smaltata?m.campo[1]:m.ril[3])+ell([s*56-2.700,-18,2.600],'#fff'),
    orecchio=s=>ril(m,el(s*27.500,-8,7.500,10.500),{dx:1.4,dy:1.6,luce:[1.8,2]}).replace(m.ombraCampo,m.ril[1])+tr(`M${s*29.500} -13C${s*23.500} -15 ${s*22.500} -6 ${s*26.500} -3`,m.ril[1],2.2);
  return dentro(FORME.polare(J,34)(.912),p(posa(sagoma,3.4,3.4),m.ombraCampo))+vol(collo,m.ril,{luce:[3,0]})+
    vol(due(viso),m.ril,{luce:[2.8,3]})+p(posa(calotta+nuca,1.4,2.4),m.ril[1])+vol(calotta,pelo,{luce:[3,3]})+p(nuca,pelo[1])+
    [1,2,0,3].map(i=>vol(ciocche[i],pelo,{luce:[2.200,1.200]})).join('')+orecchio(-1)+orecchio(1)+
    p(due(fondo),pelo[1])+B.map((q,i)=>vol(due(tondi[i]),pelo,{luce:[2.200,2.600]})+tr(due(q.map(b=>giro1(...b)).join('')),pelo[1],3)).join('')+
    occhio(-1)+occhio(1)+
    dentro(el(51.700,-15.500,12.500,11.500),p('M30 -33H70V-15L36 -21Z',m.ril[1]),p('M30 -33H70V-17.500L36 -23.500Z',m.ril[0]))+
    // il sorriso
    p('M-75.500 21.500C-68 22 -58 20 -50 13C-50 23 -56 32.500 -66 33C-70 33 -73 31.500 -74.500 28.500C-73.500 26.500 -73.500 24 -75.500 21.500Z',m.ril[3])+p('M-75.500 21.500C-68 22 -58 20 -50 13C-51 19 -56 25 -64 27C-68 28 -71 28 -74 27.300C-73.500 25.500 -74 23.500 -75.500 21.500Z',m.ril[2])+
    vol(nastro([[-74,17.500,5.500],[-65,17.500,9],[-56,14.500,8.500],[-49,8.500,6],[-46.500,2.500,3.6]]),pelo,{luce:[1.6,2]})+
    vol(nastro([[74,17.500,5.500],[64,19.500,9.500],[55.500,26,8.500],[51,34,6],[50,40.500,3.6]]),pelo,{luce:[1.6,2]})+
    tr('M-77 5C-72.500 4 -70 8.500 -72.500 12.500M77 5C72.500 4 70 8.500 72.500 12.500',m.ril[1],2.4)+
    solco(m,'M-65 -31C-59 -40 -46 -41 -37 -33M64 -27C56 -32 48 -34 38 -33',4.6)+ell([-74.500,1.500,6,2.200,-48],m.ril[2])+ell([73.500,.500,4.6,2.200,42],m.ril[2])+
    
    p(posa(fr.tutte,1.8,2.6),pelo[1])+p(fr.tutte,verde[1])+p(fr.luce,verde[0])+
    ril(m,rr(-23,71.500,46,9.500,3.5),{dx:1.8,dy:1.7,luce:[2,2.2]})};

export const M={
  giunone:{id:'giunone',nome:'Giunone Moneta',forma:FORME.polare(G,34),materia:'argento',smalto:'vino',orlo:8,taglio:'liscio',spesso:[15,12],lucido:lampoOrlo(G,8),stelle:[[-82,-66,14],[74,-88,8]],figura:giunone},
  rosa:{id:'rosa',nome:'La rosa di Rodi',forma:FORME.polare(D,34),materia:'argento',smalto:null,orlo:8,taglio:'liscio',spesso:[16,12],lucido:lampoOrlo(D,4.600),stelle:[[-82,-66,14],[74,-88,8]],figura:rosa},
  bucato:{id:'bucato',nome:'Il dollaro bucato',forma:FORME.tonda,materia:'argento',smalto:'mare',orlo:12,foro:el(0,0,BUCO),taglio:'zigrinato',spesso:[13,10],lucido:false,scalaAnello:.86,stelle:[[-90,-64,13],[74,-88,8]],figura:bucato},
  giano:{id:'giano',nome:'L\u2019asse di Giano',forma:FORME.polare(J,34),materia:'bronzo',smalto:'bosco',orlo:9,taglio:'liscio',spesso:[18,14],lucido:lampoOrlo(J,9),stelle:[[-82,-66,14],[74,-88,8]],figura:giano}
};
