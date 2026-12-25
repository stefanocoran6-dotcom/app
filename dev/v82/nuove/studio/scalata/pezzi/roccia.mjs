// Il lotto della roccia: la parte di mezzo della montagna, lilla e grigia nella luce d'oro del pomeriggio.
import {T,f,tinta,R,rr,el,arco,tondo,ell,p,tr,g,dentro,vol,su,terra,moneta,occhio,ciuffo,cespuglio,bandierina,tegole} from '/home/user/app/dev/v82/nuove/sito/mano.js';
export const Z={};

/* ---- i ferri del lotto ---- */
// roccia lilla, la stessa dietro e in ombra, sasso grigio, e il sole basso che accende le cime
const RO=['#B7AAD3','#8B7EB2','#DFD5ED','#62568A'],RS=['#9688BA','#73669C','#BBAED7','#524677'],GR=['#C0BACB','#8F89A2','#E3E0EA','#655F7B'],SOLE='#FFE2AE',RB=['#A698C7','#7D70A5','#D0C3E3','#584C80'],GB=['#ACA6BA','#807A93','#D3CFDD','#5D5772'];
// i lati di un poligono che guardano il sole
const cresta=(P,q=.62)=>P.map((a,i)=>{const b=P[(i+1)%P.length],x=b[0]-a[0],y=b[1]-a[1];return(.8*x-.6*y)/Math.hypot(x,y)>q?`M${a}L${b}`:''}).join('');
const masso=(P,r=9,{t=RO,luce=[7,5],w=10,q,poi=''}={})=>vol(tondo(P,r),t,{luce,poi:poi+tr(cresta(P,q),SOLE,w)});
// lo stesso masso fatto di tratti grossi, che pesa un terzo. P = la sagoma rientrata di r; il filo di sole gira attorno agli spigoli
const filo=(P,o,q)=>{const n=P.length,k=(x,y)=>`${f(x)} ${f(y)}`,E=P.map((a,i)=>{const b=P[(i+1)%n],l=Math.hypot(b[0]-a[0],b[1]-a[1]),x=(b[0]-a[0])/l,y=(b[1]-a[1])/l;return{x,y,a:k(a[0]+y*o,a[1]-x*o),b:k(b[0]+y*o,b[1]-x*o),s:.8*x-.6*y>q}});
  return E.map((e,i)=>{if(!e.s)return'';const h=E[i+1],v=P[i+1],c=h&&1+e.x*h.x+e.y*h.y;return(i&&E[i-1].s?'':`M${e.a}`)+(h&&h.s&&e.x*h.y-e.y*h.x<0?`L${k(v[0]+(e.y+h.y)*o/c,v[1]-(e.x+h.x)*o/c)}`:`L${e.b}`+(h&&h.s?`A${o} ${o} 0 0 1 ${h.a}`:''))}).join('')};
const scoglio=(P,{t=RO,r=8,s=[3.6,2.8],w=5,q=.7,poi=''}={})=>{const d='M'+P.map(v=>v.join(' ')).join('L')+'Z',m=(k,l,x='')=>`<path d="${d}" fill="${k}" stroke="${k}" stroke-width="${f(l)}" stroke-linejoin="round"${x}/>`;
  return m(t[1],2*r)+m(t[0],2*(r-Math.hypot(...s)),` transform="translate(${-s[0]} ${-s[1]})"`)+poi+(w?tr(filo(P,r-w/2,q),SOLE,w):'')};
// un rettangolo tondo con la sua ombra a destra e sotto
const cassa=(x,y,w,h,r,t,a=3,b=3)=>p(rr(x,y,w,h,r),tinta(t)[1])+p(rr(x,y,w-a,h-b,r),tinta(t)[0]);
const luccica=(x,y,r)=>`M${x} ${y-r}Q${x} ${y} ${x+r} ${y}Q${x} ${y} ${x} ${y+r}Q${x} ${y} ${x-r} ${y}Q${x} ${y} ${x} ${y-r}Z`;
// sassi a secco: pari e dispari in due mani, così ognuno tiene la sua ombra
const sassi=(S,tt,luce=[3,3],r=5)=>tt.map((t,k)=>vol(S.filter((_,i)=>i%2===k).map(q=>rr(...q.slice(0,4),q[4]??r)).join(''),t,{luce})).join('');
const corda=(d,w=5)=>tr(d,T.iuta[1],w)+g('translate(-.6 -.9)',tr(d,T.iuta[0],w*.55));
// un punto su una curva, e da che parte sta il dentro
const bez=([a,b,c,d],t)=>{const u=1-t,q=i=>u**3*a[i]+3*u*u*t*b[i]+3*u*t*t*c[i]+t**3*d[i],v=i=>u*u*(b[i]-a[i])+2*u*t*(c[i]-b[i])+t*t*(d[i]-c[i]),x=v(0),y=v(1),l=Math.hypot(x,y)||1;return[q(0),q(1),-y/l,x/l]};
// la palpebra: occhio socchiuso, aria di chi la sa lunga
const palpebra=(x,y,s,q,t,a=0)=>dentro(el(x,y,12.7*s,14.1*s),g(`rotate(${a} ${x} ${y})`,p(`M${f(x-20*s)} ${f(y-22*s)}h${f(40*s)}v${f((22-q)*s)}h${f(-40*s)}Z`,t[0]),tr(`M${f(x-20*s)} ${f(y-q*s)}h${f(40*s)}`,t[3],3.4*s)));

// pezzi fatti di tratti: corti da scrivere, tondi da vedere
const puntini=(L,k,w)=>tr(L.map(([x,y])=>`M${f(x)} ${f(y)}h.1`).join(''),k,w);
const aste=(d,t,w,s=1.2)=>tr(d,tinta(t)[1],w)+g(`translate(${-s} ${-s})`,tr(d,tinta(t)[0],f(w-2.7*s)));

const PELO=['#C4966F','#966B4C','#E4C09E','#5E3E2A'],PELO2=['#9A6F50','#76513A','#B98D6A','#4A2F20'],CORNO=['#A3846F','#755848','#CDB09A','#4C362B'],CORNO2=['#856856','#5F4638','#A38572','#3E2A20'],MUSO=['#F6E0C5','#D3AA86','#FFF2E0','#8A5E42'];

/* 1 ---- lo stambecco: tutto il peso su una punta, un fiore in bocca, e se ne vanta */
Z.stambecco=()=>{
  const E1=[[-40,-146],[-44,-184],[-4,-212],[28,-190]],E2=[[28,-190],[46,-178],[56,-158],[54,-138]],
    N=[[E1,.2,6.6],[E1,.38,6.8],[E1,.56,6.8],[E1,.74,6.4],[E1,.92,6],[E2,.28,5.2],[E2,.54,4.4]].map(([e,q,r])=>[...bez(e,q),r]),
    C=N.map(([x,y,a,b,r])=>el(x+a*2,y+b*2,r)).join('')+'M-40 -146C-44 -184 -4 -212 28 -190C46 -178 56 -158 54 -138C47 -154 35 -168 18 -174C0 -180 -16 -168 -18 -144Z',
    corno=t=>vol(C,t,{luce:[3,4.5],poi:tr(N.map(([x,y,a,b])=>`M${f(x+a*4)} ${f(y+b*4)}L${f(x+a*14)} ${f(y+b*14)}`).join(''),t[1],3.6)}),
    CORPO='M-16 -140C-2 -138 6 -124 12 -116C28 -120 54 -118 62 -100C68 -86 62 -70 48 -66C30 -60 2 -60 -12 -63C-32 -67 -42 -84 -41 -100C-40 -118 -36 -138 -16 -140Z',
    TESTA=el(-32,-132,22.5,21.5)+el(-42,-121,18,15),
    COSCIA='M28 -92C52 -96 63 -80 55 -66C51 -58 43 -56 41 -48L40 -40H25L26 -49C25 -59 14 -68 16 -78C17 -87 22 -91 28 -92Z';
  return{box:[-93,-212,175,223],d:terra(2,3,75,7)
    +scoglio([[-61,-3],[-58,-13],[-46,-19],[-39,-32],[40,-32],[49,-22],[59,-15],[67,-3]],{poi:tr('M-26 -29L-14 -18L-22 -3M14 -29L22 -20',RO[1],4)+p('M38 -36L52 -24L46 -8L58 4H26L33 -12Z',RO[1],.55)})
    +scoglio([[50,-1],[52,-9],[62,-13],[73,-5],[73,-1]],{t:GR,r:6,s:[2.4,2],w:4})+scoglio([[-70,1],[-67,-4],[-59,-5],[-55,1]],{t:RB,r:5,s:[2,1.6],w:3.6})+ciuffo(-46,5,.85)
    // le zampe di là, la coda, la zampa davanti, il corpo
    +vol(rr(-5,-76,13,36,6)+rr(11,-76,13,36,6),PELO2,{luce:[4,0]})+vol(rr(-7,-47,16,10.5,4.5)+rr(10,-47,15,10.5,4.5),['#4E352A','#33211A'],{luce:[3,3]})
    +vol('M56 -106C58 -119 74 -122 76 -112C76 -104 68 -98 60 -96Z',PELO2,{luce:[3,3]})+vol(rr(-24,-80,16,40,7),PELO,{luce:[5,0]})
    +vol(CORPO,PELO,{luce:[8,7],lampo:[34,-109,12,3.6,6],poi:ell([4,-59,40,9],MUSO[1])+tr('M-32 -90l4.5 4.5l4.5 -4.5l4.5 4.5l4.5 -4.5',PELO[1],3)})
    +su(COSCIA,CORPO,PELO,4,0,.4)+vol(COSCIA,PELO,{luce:[5,4]})
    +vol(rr(-26,-47,19,10.5,4.5)+rr(23,-47,19,10.5,4.5),'bruno',{luce:[3,3]})+tr('M-16.5 -42v5M32.5 -42v5',T.bruno[3],2.2)
    // le corna, prima quella lontana
    +g('translate(-13 3) rotate(-10 -29 -146)',corno(CORNO2))+corno(CORNO)
    +vol('M-48 -141C-57 -151 -69 -151 -75 -144C-69 -135 -58 -132 -48 -135Z',PELO2,{luce:[2,3]})
    +vol('M-14 -141C-4 -149 13 -147 21 -136C10 -127 -6 -127 -14 -132Z',PELO,{luce:[3,4]})+p('M-6 -138C1 -142 9 -141 14 -136C7 -132 -1 -132 -6 -134Z',T.rosino[1])
    +su(TESTA,CORPO,PELO,5,8,.4)+vol('M-57 -107C-60 -92 -52 -80 -43 -76C-44 -85 -36 -91 -31 -104Z',PELO2,{luce:[4,1]})
    +vol(TESTA,PELO,{luce:[5,5],lampo:[-37,-148,8,3.2,-12]})+vol(el(-48,-117,17.5,13.5),MUSO,{luce:[3,4]})
    +p(el(-57,-121,2.4,3)+el(-47,-122,2.4,3),PELO[3])+tr('M-59 -110Q-50 -103 -38 -109',PELO[3],3)+ell([-18,-120,5,3.4],'#F0939D',.6)
    +occhio(-44,-136,.64)+occhio(-23.5,-135,.75)+palpebra(-44,-136,.64,1,PELO,-6)+palpebra(-23.5,-135,.75,1,PELO,-6)
    // il fiore tra i denti
    +tr('M-56 -109C-63 -104 -72 -104 -78 -110',T.verde[1],3.4)+p(R(5,i=>el(-80+5.4*Math.sin(i*1.257),-115-5.4*Math.cos(i*1.257),4.5)),T.corallo[0])+ell([-80,-115,3.6],T.oro[0])}};

/* 2 ---- la cascata: tre balzi, e un salmone che la prende dal basso */
Z.cascata=()=>{
  const A=['#8FC8FC','#5C9FE8','#E3F3FF','#2F6CB5'],K=[['#FFFFFF',8],['#CDE8FF',10],['#5C9FE8',7]],
    // l'acqua scende e in fondo si allarga; S = le strisce bianche, chiare, scure: [x,da,a]
    acqua=(x,y,w,h,S)=>vol(`M${x-5} ${y+h}C${x-1} ${y+h*.6} ${x} ${y+h*.3} ${x} ${y+20}Q${x} ${y} ${x+18} ${y}H${x+w-18}Q${x+w} ${y} ${x+w} ${y+20}C${x+w} ${y+h*.3} ${x+w+1} ${y+h*.6} ${x+w+5} ${y+h}Z`,A,{luce:[8,0],poi:K.map(([k,l],i)=>S[i]?tr(S[i].map(([a,b,c])=>`M${x+a} ${y+b}V${y+c}`).join(''),k,l):'').join('')}),
    schiuma=L=>vol(L.map(q=>el(...q)).join(''),'bianco',{luce:[3,4]}),lago=(x,y,w)=>cassa(x,y,w,17,8,A,0,6),
    sasso=(P,t,crepa)=>scoglio(P,{t,poi:crepa?tr(crepa,(t??RO)[1],4):''});
  return{box:[-83,-525,167,539],d:terra(0,4,79,9)
    +scoglio([[-56,-4],[-62,-60],[-54,-128],[-64,-186],[-54,-262],[-60,-330],[-46,-392],[-54,-450],[-42,-500],[-24,-511],[16,-511],[34,-498],[42,-440],[56,-380],[64,-330],[58,-250],[66,-186],[56,-110],[64,-40],[60,-4]],{t:RS,w:0})
    // primo balzo
    +acqua(-32,-520,50,172,[[[10,14,96],[39,20,78]],[[25,34,172],[10,120,172]],[[40,104,150]]])
    +sasso([[-52,-466],[-51,-493],[-39,-502],[-31,-484],[-33,-462]])+sasso([[28,-458],[24,-491],[35,-501],[46,-485],[49,-456]],GB)
    +sasso([[-65,-416],[-62,-441],[-47,-450],[-35,-437],[-37,-412]],GR)+sasso([[28,-404],[27,-432],[44,-443],[60,-429],[63,-402]],RB,'M42 -433L51 -422L45 -409')
    +sasso([[-69,-362],[-71,-388],[-55,-399],[-39,-389],[-38,-362]],RO,'M-60 -388L-52 -378')+sasso([[34,-362],[37,-384],[54,-390],[69,-378],[70,-362]],GB)
    +ciuffo(-52,-452,.85)+ciuffo(56,-392,.8)
    +sasso([[-59,-336],[-63,-350],[67,-350],[73,-337],[55,-321],[-46,-321]],RO,'M-34 -342L-24 -332M62 -340L56 -332')+lago(-46,-364,106)
    // secondo balzo
    +acqua(-8,-354,62,172,[[[27,14,92],[50,120,172]],[[12,24,172],[27,116,172]],[[46,30,100]]])+schiuma([[-39,-357,9],[-25,-363,12],[-7,-360,13],[11,-364,11],[25,-357,9]])
    +sasso([[-65,-260],[-59,-291],[-39,-302],[-19,-288],[-17,-258]],RO,'M-45 -291L-34 -278L-42 -264')+sasso([[63,-264],[64,-293],[71,-291],[75,-262]],GB)
    +sasso([[-71,-200],[-69,-234],[-48,-245],[-21,-236],[-18,-200]],GR,'M-54 -228L-46 -216')+sasso([[64,-200],[64,-238],[72,-236],[75,-200]],RB)
    +ciuffo(-42,-305,.8)+sasso([[-65,-164],[-69,-182],[67,-182],[74,-168],[57,-150],[-53,-150]],RO,'M56 -174L48 -162')+lago(-58,-196,118)+cespuglio(-65,-184,9.5)
    // terzo balzo, il più largo
    +acqua(-48,-187,80,182,[[[13,16,78],[56,16,44]],[[33,18,182],[13,122,182],[52,116,182]],[[69,40,150]]])+schiuma([[-19,-189,9],[-4,-195,12],[16,-192,14],[37,-196,12],[53,-190,10],[65,-186,7]])
    +sasso([[-71,-92],[-70,-120],[-60,-130],[-54,-112],[-56,-90]])+sasso([[42,-88],[41,-114],[54,-125],[68,-111],[70,-86]],GB)
    +sasso([[-73,-8],[-72,-54],[-63,-74],[-55,-56],[-55,-8]],GR,'M-66 -54L-60 -42L-65 -30')+sasso([[40,-8],[39,-52],[50,-71],[68,-58],[73,-30],[72,-8]],RB,'M56 -58L48 -44L57 -30')+ciuffo(56,-128,.8)
    // l'arcobaleno nasce dagli spruzzi
    +['#FFB3A2','#FFE58E','#A9F5D8','#C9B4FF'].map((k,i)=>{const r=51-i*6.6;return tr(`M${19-r} -8V-14A${r} ${r} 0 0 1 ${19+r} -14V-8`,k,6.8,.7)}).join('')
    // il salmone
    +g('translate(-13 -108) rotate(-60) scale(1.4)',vol('M-16 0C-10 -11 7 -13 17 -1C8 12 -9 11 -16 0ZM-12 0L-27 10Q-22 0 -27 -10Z','corallo',{luce:[-1,3],poi:ell([3,8.4,12,5],'#FFE0D6')}),p('M-5 -8.4C-2 -17 8 -15 6 -9ZM-4 1C-10 2 -12 7 -9 10C-4 9 -1 6 -1 2Z',T.corallo[1]),tr('M14.4 3.2Q11.4 6 8 4.4',T.corallo[3],1.7),occhio(8,-3,.42))
    +p(el(-37,-74,3.2,4.4)+el(4,-80,2.8,4)+el(-42,-92,2.4,3.4),'#fff')
    // la pozza
    +vol(el(0,-3,77,14),'mare',{luce:[0,-3,68,10]})+tr('M-50 4q9 5 18 0M14 6q10 5 20 0',T.mare[2],3.4)
    +schiuma([[-57,-9,9],[-44,-14,12],[-26,-11,14],[-7,-14,13],[12,-11,14],[30,-14,12],[45,-9,10]])
    +scoglio([[-76,2],[-75,-4],[-67,-7],[-61,2]],{r:7,s:[3,2.4],w:4.4})+scoglio([[57,3],[57,-5],[67,-11],[76,-3],[76,3]],{t:GR,r:7,s:[3,2.4],w:4.4})}};

/* 3 ---- il nido: l'aquilotto fa la guardia all'uovo d'oro */
Z.nido=()=>{
  const PIU=['#FFF8EC','#D5C8E2','#FFFFFF','#9D8DBB'],L=T.legno,
    UOVO='M32 -105C46 -105 55 -85 55 -70C55 -54 45 -44 32 -44C19 -44 9 -54 9 -70C9 -85 18 -105 32 -105Z',
    PULCINO=el(-24,-62,26,22)+el(-24,-84,25,23)+'M-34 -100C-38 -108 -34 -112 -30 -111C-30 -117 -22 -118 -20 -112C-15 -115 -11 -108 -15 -101Z',
    ALA='M-2 -74C8 -80 20 -75 25 -65C27 -59 23 -55 19 -56C18 -52 12 -50 9 -53C5 -50 -1 -52 -4 -57Z',
    CONCA='M-62 -53C-60 -32 -38 -16 0 -16C38 -16 60 -32 62 -53C44 -41 -44 -41 -62 -53Z';
  return{box:[-80,-120,160,130],d:terra(2,3,66,7)
    +scoglio([[-52,-1],[-54,-10],[34,-10],[16,-1]],{t:RS,w:0})+scoglio([[-67,-5],[-69,-14],[-60,-20],[62,-20],[71,-14],[57,-8],[26,-4]],{s:[2.8,3.4],poi:tr('M-46 -15L-35 -6M54 -16L46 -9M-10 -8h12M16 -11h9',RO[1],3.6)})
    +scoglio([[-72,1],[-68,-6],[-59,-6],[-55,1]],{t:GR,r:5,s:[2.2,1.8],w:3.8})+ciuffo(69,-23,.62)
    +tr('M-58 -56Q-10 -72 40 -66M-30 -68Q20 -72 60 -56M-60 -52L-70 -66M58 -52L70 -64',L[1],5.5)+p(el(0,-53,60,11),L[3])
    +vol(UOVO,'oro',{luce:[6,5],lampo:[20,-88,4.5,9,18]})+moneta(39,-75,13)
    +vol(PULCINO,PIU,{luce:[5,5],lampo:[-34,-101,7,3,-24]})+su(ALA,UOVO,'oro',2.5,3,.45)+vol(ALA,PIU,{luce:[3,3]})
    +occhio(-36,-89,.74)+occhio(-11,-89,.74)+tr('M-48 -103L-30 -98M1 -103L-17 -98','#8B7AAE',5)
    +vol('M-34 -84C-31 -90 -16 -90 -13 -84C-11 -77 -18 -69 -23.5 -66C-29 -69 -36 -77 -34 -84Z','sabbia',{luce:[3,3]})+tr('M-32 -79Q-23.5 -74 -15 -79',T.sabbia[3],2.4)
    +ell([-44,-76,4.5,3],'#F0939D',.65)+ell([-4,-76,4,3],'#F0939D',.65)
    // davanti, i rami intrecciati
    +p(CONCA,L[3])+tr('M-54 -38Q-4 -18 44 -26M-30 -24Q10 -14 40 -24M-44 -46Q0 -30 52 -36M-46 -36L-72 -40M46 -28L68 -30',L[1],5.5)
    +tr('M-64 -50Q-10 -30 56 -42M-50 -32Q0 -12 50 -32M-20 -20Q20 -16 48 -36M-58 -44Q-30 -34 -8 -22M50 -38L74 -48',L[0],5.5)
    +tr('M-58 -54Q0 -33 64 -55M-36 -28Q8 -20 56 -46M10 -38Q34 -40 60 -48M-46 -40Q-20 -28 16 -26M-52 -47L-74 -56',L[2],5)}};

/* 4 ---- il Rifugio del Milione */
// il cane del rifugio, con la botticella al collo
const cane=(x,y)=>g(`translate(${x} ${y})`,p(el(3,0,31,5.5),RO[3],.35),
  tr('M20 -4Q38 -4 36 -20','#A85F30',8.5),vol('M-20 1C-27 -22 -17 -42 0 -42C17 -42 27 -22 20 1Z','bianco',{luce:[4,2],poi:ell([-23,-20,10,17],'#D08149')+ell([23,-18,10,18],'#A85F30')}),
  puntini([[-10,-1.5],[10,-1.5]],T.bianco[1],14)+puntini([[-11,-2.5],[9,-2.5]],'#fff',11),
  tr('M-16 -36Q0 -26 16 -36',T.corallo[1],5),cassa(-12,-32,24,17,7,'legno',2.4,2.6),tr('M-7.5 -30v13M7.5 -30v13',T.oro[0],3.2),ell([0,-23.5,4.4],T.oro[1]),ell([-.6,-24.1,3.4],T.oro[2]),
  tr('M-19 -62Q-29 -56 -25 -45M19 -62Q29 -56 25 -45','#7A4223',11.5),
  vol(el(0,-53,20,18),'bianco',{luce:[3,3],poi:ell([-14,-58,11.5,15],'#D08149')+ell([14.5,-58,11,15],'#B4693A')}),ell([0,-45,13,9.5],T.bianco[1]),ell([-1.4,-46.4,11.4,8],'#fff'),
  ell([0,-50.5,5,3.4],T.bruno[1]),p('M-3.4 -39h6.8v4.5a3.4 3.4 0 0 1 -6.8 0Z',T.corallo[0]),tr('M-6.5 -43Q-3 -38.5 0 -43Q3 -38.5 6.5 -43M-13.5 -56q3.8 -5.4 7.6 0M5.9 -56q3.8 -5.4 7.6 0',T.bruno[1],2.6));
// cassette di fiori: [x,y,larga]
const casse=L=>puntini(L.flatMap(([x,y,w])=>Array.from({length:Math.round(w/9)},(_,i)=>[x+5+i*9,y-2-(i%2)*3])),T.verde[1],13)+aste(L.map(([x,y,w])=>`M${x+6} ${y+6}H${x+w-6}`).join(''),'mattone',12)
  +puntini(L.flatMap(([x,y,w])=>Array.from({length:Math.round(w/14)},(_,i)=>[x+7+i*14,y-5])),T.corallo[0],9)+puntini(L.flatMap(([x,y,w])=>Array.from({length:Math.round(w/14)-1},(_,i)=>[x+14+i*14,y-3])),'#FFD0DC',7.6);
Z.rifugio=()=>{
  const X=24,L=T.legno,PI=['#E9DBDF','#B7A6C9','#FFFCF5','#8577A3'],
    MURO='M-106 -144H154V-20H-106Z',LEGNO='M-117 -136V-196L24 -322L165 -196V-136Q165 -132 161 -132H-113Q-117 -132 -117 -136Z',
    TETTO=tondo([[X-186,-150],[X-186,-182],[X,-346],[X+186,-182],[X+186,-150],[X,-312]],[9,10,16,10,9,6]),
    TAVOLA=rr(X-118,-193,236,68,13),PORTA=arco(X-31,-116,62,94),VANO=arco(X-24,-109,48,87),falda=a=>-312+.871*Math.abs(a),
    // le finestre: [x,y,larga,alta]
    FIN=[[-97,-108,34,46],[-53,-108,34,46],[67,-108,34,46],[110,-108,34,46],[X-20,-262,40,50],[X-73,-243,31,37],[X+42,-243,31,37]],
    fin=(s,q=FIN)=>q.map(([x,y,w,h])=>arco(x+s,y+s,w-2*s,h-2*s)).join(''),
    LUCI=[...[-150,-126,-102,-78,-54,-30,30,54,78,102,126].map(a=>[X+a,falda(a)+8]),...[.1,.28,.46,.64,.82].map(t=>{const u=1-t;return[-195*u*u-300*u*t-107*t*t,-148*u*u-184*u*t-140*t*t+7]})],
    LEGNA=[[166,-32],[183,-32],[200,-32],[174.5,-47],[191.5,-47],[166,-62],[183,-62],[200,-62],[174.5,-77],[191.5,-77]];
  return{box:[-220,-376,442,389],d:terra(0,3,212,9)
    // dietro: il palo delle luci, il camino, la bandierina
    +aste('M-195 -150V-20','legno',10)+ell([-195,-156,7],T.oro[1])+ell([-196.4,-157.4,5.2],T.oro[0])+p(el(119,-338,5.6)+el(127,-350,8.6)+el(140,-363,5.8),T.bianco[1])+p(el(118,-339,4.6)+el(125.6,-351.4,7.2)+el(139,-364,4.8),'#fff')
    +p('M103 -318h29v70h-29Z',PI[1])+p('M103 -318h19v70h-19Z',PI[0])+tr('M107 -300h7M113 -284h8','#D3C6DB',6)+aste('M102 -321h31','crema',12)+tr('M24 -342V-370',T.avorio[1],3.4)+vol('M25 -370C32 -375 38 -365 51 -370V-355C38 -350 32 -360 25 -355Z','corallo',{luce:[2.2,2.4]})+ell([24,-371,3],T.oro[0])
    +tr('M-102 -140L-134 -166M150 -140L182 -166',L[3],9)
    // la base di pietra
    +scoglio([[-198,-2],[-198,-16],[204,-16],[204,-2]],{poi:tr('M-164 -11h24M-116 -4h30M-62 -12h18M98 -11h22M150 -4h30M178 -13h14',RO[1],3.6)+tr('M-186 -4h14M-134 -12h12M-84 -11h12M176 -4h-14M126 -13h16',RO[2],3.6)})
    // il muro e il piano di legno
    +vol(MURO,PI,{luce:[7,0],poi:tr('M-104 -128h12M-104 -108h5M-104 -88h12M-104 -68h5M-104 -48h12M152 -128h-5M152 -108h-12M152 -88h-5M152 -68h-12M152 -48h-5M-54 -50h10M-28 -38h7M-76 -34h12M70 -47h10M98 -34h12M126 -49h6','#CDBDD5',11)+tr('M-84 -120h9M-62 -122h14M66 -122h12M96 -118h16M124 -124h9M-92 -50h8M-70 -46h5M-24 -52h5M80 -36h6M64 -60h3M112 -50h6M140 -34h5','#F9F1EE',9)})
    +su(LEGNO,MURO,PI,0,9,.5)+vol(LEGNO,'legno',{luce:[6,0],poi:tr(R(13,i=>`M${X-126+i*21} -130V-330`),L[1],2.6)})+su(TETTO,LEGNO,'legno',0,11,.6)
    // le finestre, tutte accese
    +su(fin(0,FIN.slice(0,4)),MURO,PI,4,4,.5)+su(fin(0,FIN.slice(4)),LEGNO,'legno',4,4,.5)+vol(fin(0),'bianco',{luce:[4,4]})+vol(fin(5),'luce',{luce:[5,6]})
    +tr(FIN.map(([x,y,w,h])=>`M${f(x+w*.3)} ${f(y+h*.38)}l4 -5`).join(''),'#FFFBE6',4)+tr(FIN.map(([x,y,w,h])=>`M${x+w/2} ${y+5}V${y+h-5}M${x+5} ${f(y+h*.6)}h${w-10}`).join(''),'#fff',3.6)
    +casse([[X-28,-213,56],[X-78,-207,41],[X+37,-207,41]])+moneta(X,-281,12.5)
    // il tetto d'oro
    +vol(TETTO,'oro',{luce:[3,6],poi:p(`M${X} -350H230V-140H${X}Z`,'#FCC63B')+g(`translate(${X-186} -182) rotate(-41.4)`,tr(tegole(4,3,11,22,12)+tegole(-7,14,12,22,12),T.oro[1],3.2)+tr('M30 5h9M96 5h9M74 16h9M140 16h9M184 5h9M206 16h9',T.oro[2],3.8))+g(`translate(${X} -346) rotate(41.4)`,tr(tegole(2,3,11,22,12)+tegole(-9,14,12,22,12),'#DB931E',3.2))+tr(`M${X-182} -184L${X-3} -342`,T.oro[2],7)})+tr('M6 -330L24 -345.5L42 -330',T.oro[1],14)+tr('M5 -332L23 -347.5L39.5 -333.6',T.oro[0],8.6)+tr('M7 -335.5L18 -345',T.oro[2],3.4)
    // l'insegna: il campo crema è vuoto, 214 x 48, centro (24,-159)
    +su(TAVOLA,LEGNO,'legno',4,7,.55)+tr(`M${X-94} -236V-188M${X+94} -236V-188`,T.iuta[0],4.5)+cassa(X-118,-193,236,68,13,'bruno',4,4)+p(rr(X-110,-186,220,54,10),T.oro[0])+p(rr(X-107,-183,214,48,7),'#FFF4DE')
    // la porta: un battente aperto, dentro è caldo
    +su(PORTA,MURO,PI,5,3,.5)+vol(PORTA,'avorio',{luce:[5,5]})+vol(VANO,'luce',{luce:[X,-56,22,46],poi:ell([X-2,-48,13,32],'#FFF6C8')})
    +vol(`M${X-24} -22V-85C${X-23} -96 ${X-18} -103 ${X-11} -106V-29Z`,'menta',{luce:[5,0]})+vol(`M${X+4} -22V-109C${X+16} -107 ${X+24} -97 ${X+24} -85V-22Z`,'menta',{luce:[4,3]})+ell([X+9,-60,3],T.oro[0])
    +aste('M-11 -16H59','avorio',12)+aste('M-26 -5H74','avorio',12)+p('M9 -22H39L41 -10H7ZM6.6 -11H41.4L45 1.4H3Z',T.corallo[0])+p('M7.4 -12.8H40.6L41 -10H7ZM3.9 -1.8H44.1L45 1.4H3Z',T.corallo[1])+p('M13 -22H28L31 -12.8H11Z',T.corallo[2])+tr('M11.4 -21L10 -13M36.6 -21L38 -13M9 -9.4L7 -3M39 -9.4L41 -3',T.oro[0],2.2)
    // la campanella e la legna sotto la gronda
    +g('translate(184 -175)',tr('M0 -4V8',L[3],4),vol('M-14 36C-11 28 -13 10 0 8C13 10 11 28 14 36Q15 41 10 41H-10Q-15 41 -14 36Z','oro',{luce:[4,3],lampo:[-5,20,2,6,8]}),ell([0,44,4],T.oro[1]),tr('M0 48V62',T.iuta[1],3),ell([0,65,4.5],T.corallo[0]))
    +puntini(LEGNA,L[3],18.6)+puntini(LEGNA,T.iuta[1],15)+puntini(LEGNA.map(([x,y])=>[x-1,y-1]),T.iuta[0],12.6)+puntini(LEGNA,T.iuta[1],6.4)+puntini(LEGNA,T.iuta[0],3)+aste('M156.5 -91V-24M209.5 -91V-24','legno',7)
    // la terrazza
    +aste(`M-202 -59H-32M-200 -31H-34${R(10,i=>`M${f(-196+i*17.8)} -56v26`)}`,'legno',8.4)+casse([[-152,-66,70]])
    // le lampadine
    +tr('M-195 -148Q-150 -92 -107 -140',T.bruno[0],2.6)+tr(LUCI.map(([x,y])=>`M${f(x)} ${f(y-5)}v-3`).join(''),T.bruno[0],4.4)+['#FF7F68','#FFE27A','#62DBAF','#7DBBFB','#FF9DC0'].map((k,c)=>puntini(LUCI.filter((_,i)=>i%5===c),k,11)).join('')+puntini(LUCI.map(([x,y])=>[x-1.8,y-2]),'#fff',2.8)
    +scoglio([[-210,-1],[-206,-12],[-192,-15],[-181,-1]],{t:GR,r:7,s:[3,2.4]})+scoglio([[-186,1],[-183,-5],[-174,-5],[-170,1]],{r:6,s:[2.4,2],w:4})+scoglio([[184,-1],[191,-12],[206,-9],[212,-1]],{t:GR,r:7,s:[3,2.4]})+ciuffo(-158,6,.8)
    +p(luccica(-86,-262,13)+luccica(-64,-284,6)+luccica(196,-206,9),'#FFFBE6')
    +cane(126,5)}};

/* 5 ---- la tenda del campo sulla roccia: calzini ad asciugare sul tirante */
Z.tendaRoccia=accesa=>{
  const B=accesa?['#5FB4F0','#348AD4','#B4DDFF','#1B5795']:['#4C90C8','#2F6BA6','#86B5DC','#1E4E80'],C=accesa?['#FFF1CC','#F0C886','#FFFFFF','#D39A4E']:['#EDE2D6','#C9B5A6','#FBF6EF','#96806F'],K=accesa?T.corallo:['#E27565','#B9503F','#F0A294','#8E3A2E'],
    F='M-52 -2C-38 -32 -20 -72 -10 -98Q-4 -110 2 -98C14 -70 32 -32 47 0Q0 3 -52 -2Z',S='M-4 -106C16 -104 38 -100 54 -95Q61 -93 64 -86C72 -62 82 -36 95 -12C80 -5 64 -1 47 0C32 -32 8 -80 -4 -106Z',
    // l'apertura: larga dove le tendine sono legate
    VANO='M-4 -92C-8 -77 -16 -62 -24 -47C-26 -42 -22 -38 -23 -32C-24 -20 -28 -10 -32 -1Q-4 1 25 0C22 -10 18 -20 17 -32C16 -38 20 -42 18 -47C10 -62 0 -77 -4 -92Z',
    str=(a,b)=>{const u=t=>[-4+62*t,-110+12*t],v=t=>[47+48*t,4-13*t];return`M${u(a)}L${u(b)}L${v(b)}L${v(a)}Z`},
    fiamma=(s,k)=>g(`translate(-63 1) scale(${s})`,p('M0 -40C4 -31 16 -25 16 -12C16 -3 9 1 0 1C-9 1 -16 -3 -16 -12C-16 -21 -10 -23 -9 -31C-5 -29 -2 -33 0 -40Z',k)),
    calza=(x,y)=>`M${x} ${y}h11v13C${x+11} ${y+20} ${x+7} ${y+22} ${x+1} ${y+22}h-6C${x-12} ${y+22} ${x-12} ${y+14} ${x-5} ${y+13.5}L${x} ${y+12}Z`;
  return{box:[-101,-147,206,159],d:terra(6,2,96,7)
    +sassi([[-98,-14,21,16],[-76,-15,19,17],[-56,-14,20,16],[-91,-29,19,14],[-71,-30,22,14],[-48,-28,12,13]],[RO,GR])+tr('M-86 -27.4h9M-66 -28.4h12M-95 -10v-1M-44 -26.4h3',SOLE,3.6)
    +corda('M58 -92L101 -3',3.6)+corda('M-4 -103L-95 0',3.6)
    +vol(S,B,{luce:[8,0],poi:p(str(.2,.42)+str(.66,.88),C[1])+tr('M47 0C32 -32 8 -80 -4 -106',B[3],5,.5)})
    +sassi([[49,-9,16,13],[66,-12,15,14],[82,-10,14,12]],[GR,RO])+tr('M70 -10.4h6M53 -7.4h6',SOLE,3.4)
    +vol(F,C,{luce:[6,3],poi:tr('M-52 -2C-38 -32 -20 -72 -10 -98',B[0],13)+tr('M47 0C32 -32 14 -70 2 -98',B[1],13)})
    +(accesa?vol(VANO,['#FFB93A','#EE8D2A'],{luce:[-3,-32,23,50],poi:ell([-3,-36,15.5,34],'#FFE27A')+ell([-3,-33,8.5,23],'#FFF6CF')+cassa(-27,-15,46,19,8,'menta',3,3)+tr('M4 -13v14',T.menta[2],4)+cassa(-27,-21,18,13,6,'bianco',2,2.4)})
        // le pieghe delle tendine e i loro lacci
        +tr('M-13 -74C-17 -64 -23 -54 -27 -47M-29 -37C-31 -25 -36 -13 -41 -5M5 -74C9 -64 16 -54 20 -47M22 -37C25 -25 30 -13 35 -4',C[1],3)+tr('M-33 -43.5L-22 -41M27 -43.5L16 -41',K[0],5)+p(el(-5,4,35,4),'#FFE3A6',.9)
      :tr('M-4 -92C-3 -60 -5 -30 -3 0',C[1],4.5)+tr('M-11 -66h14M-12 -44h16M-13 -22h18',B[0],5.5))
    +(accesa?bandierina(-4,-100,41,'corallo'):tr('M-3.2 -100V-141',T.avorio[1],3.7)+tr('M-4 -100V-141',T.avorio[0],1.9)+ell([-4,-141,3.1],T.oro[0]))
    // i calzini
    +vol(calza(-50,-55)+calza(-36,-71),K,{luce:[2.8,1.8],poi:tr('M-52 -53h16M-38 -69h16M-51 -45.5h13M-37 -61.5h13M-61 -37l9 7M-47 -53l9 7',C[0],3.6)})+tr('M-44.5 -58v5M-30.5 -74v5',T.legno[2],3.4)
    // il cerchio di sassi
    +p(el(-63,0,20,6),RS[3])+tr('M-75 0L-51 -8M-51 0L-75 -8',T.bruno[accesa?2:0],6.5)+(accesa?fiamma(.92,T.corallo[0])+fiamma(.63,T.oro[0])+fiamma(.35,'#FFF6C8')+p(el(-76,-41,1.8)+el(-84,-52,1.5),T.oro[0]):'')
    +vol(el(-83,1,7,5.5)+el(-57,5,7.4,5.4),GR,{luce:[2.4,2.4]})+vol(el(-70,5,7.4,5.4)+el(-44,1,7,5.5),RO,{luce:[2.4,2.4]})
    +vol(rr(-98,-7,6,11,3)+rr(98,-9,6,11,3),'legno',{luce:[2,1]})}};
Z.tendaRoccia.prova=[[false],[true]];

/* 6 ---- il ponte di corda, con un uccellino che si gode il dondolio */
Z.ponteCorda=()=>{
  const L=T.legno,giu=x=>22*(1-(x/158)**2),xs=Array.from({length:15},(_,i)=>-147+i*21),fili=[-126,-84,-42,0,42,84,126],
    asse=(x,a,b,w=9.2)=>{const q=Math.atan(-44*x/158**2),c=Math.cos(q),s=Math.sin(q),y=giu(x);return tondo([[-w,a],[w,a],[w,b],[-w,b]].map(([u,v])=>[x+u*c-v*s,y+u*s+v*c]),3.4)},
    mano=x=>{const t=(x+168)/336,u=1-t;return-40*(u*u+t*t)+16*u*t};
  return{box:[-220,-53,440,125],d:
    // gli spuntoni: di fuori dritti, di dentro scavati
    scoglio([[-192,42],[-172,28],[-159,24],[-157,36],[-170,52],[-184,61]],{t:RS,w:0})+scoglio([[-209,58],[-209,8],[-162,8],[-160,20],[-173,33],[-181,48],[-191,59]],{poi:tr('M-198 20L-187 32L-197 47M-176 17L-183 26',RO[1],4)})
    +scoglio([[184,62],[170,53],[157,36],[159,24],[176,30],[192,44]],{t:RS,w:0})+scoglio([[191,59],[181,48],[173,33],[160,20],[162,8],[209,8],[209,58]],{poi:tr('M185 19L176 30L186 44M203 22L197 34L204 46',RO[1],4)})
    // di là: i paletti e il corrimano lontano
    +vol(rr(-164,-50,10,52,4)+rr(154,-50,10,52,4),[L[1],L[3]],{luce:[3,0]})+tr('M-159 -43Q0 2 159 -43',T.iuta[3],4)+tr(fili.map(x=>`M${x+5} ${f(mano(x)-5)}V${f(giu(x))}`).join(''),T.iuta[3],2.6)
    +corda('M-162 9Q0 53 162 9',5)
    +p(xs.map(x=>asse(x,2,12)).join(''),L[3])+p(xs.filter((_,i)=>i%2).map(x=>asse(x,-6,7)).join(''),L[0])+p(xs.filter((_,i)=>!(i%2)).map(x=>asse(x,-6,7)).join(''),'#DB8B54')+tr(xs.map(x=>`M${f(x-5)} ${f(giu(x-5)-3)}L${f(x+3)} ${f(giu(x+3)-3)}`).join(''),L[2],2.4)
    +vol(rr(-176,-48,13,56,5)+rr(163,-48,13,56,5),'legno',{luce:[4,2]})+corda('M-177 -36h15M-177 -30h15M162 -36h15M162 -30h15',4.4)
    +corda(fili.map(x=>`M${x} ${f(mano(x))}V${f(giu(x)+8)}`).join(''),3.4)+corda('M-168 -38Q0 10 168 -38',5.6)
    // l'uccellino sul corrimano
    +g('translate(64 -20) rotate(-5)',tr('M-2 0V-4M4 0V-4',T.sabbia[1],2.4),p('M-7 -10L-22 -4L-21 -12L-8 -18Z',T.mare[1]),vol(el(1,-14,12,11.5),'mare',{luce:[2,2.4],poi:ell([7,-9,10,9.5],T.corallo[0])+ell([3,-3,8,4],'#FFF1D6')}),p('M-8 -16C-2 -21 5 -14 1 -7C-5 -5 -9 -9 -8 -16Z',T.mare[1]),p('M12 -18L20.5 -15L12 -11.6Z',T.sabbia[1]),occhio(6.5,-17,.27))
    +ciuffo(-206,2,.7)+ciuffo(204,2,.65)}};

/* 7 ---- la scala a pioli, con chi la sale piano piano */
Z.scalaPioli=()=>{
  const piolo=i=>{const y=-22-27*i,m=31-i*.55,a=[.02,-.03,.012,-.02,.03][i%5],c=Math.cos(a),s=Math.sin(a);return tondo([[-m,-4.8],[m,-4.8],[m,4.8],[-m,4.8]].map(([u,v])=>[u*c-v*s,y+u*s+v*c]),4.5)},
    MONT=tondo([[-31,0],[-26,-256],[-21,-261],[-16,-256],[-20,0]],4)+tondo([[20,0],[16,-255],[21,-260],[26,-255],[31,0]],4),PIOLI=R(9,piolo),
    nodi=R(9,i=>{const y=-22-27*i,x=25.5+4.5*y/258;return[-x,x].map(k=>`M${f(k-5.5)} ${f(y-6)}L${f(k+5.5)} ${f(y+6)}M${f(k+5.5)} ${f(y-6)}L${f(k-5.5)} ${f(y+6)}`).join('')});
  return{box:[-37,-276,76,284],d:terra(2,2,32,5)
    +g('translate(6 5)',p(MONT+PIOLI,RO[3],.35))+masso([[-15,-242],[-16,-258],[-6,-271],[8,-270],[16,-257],[14,-242]],7,{luce:[4,3]})
    +vol(MONT,'legno',{luce:[4,0]})+vol(PIOLI,['#DB8B54',T.legno[1],T.legno[2]],{luce:[1.5,3.4]})+corda(nodi,3.6)
    +corda('M-22 -250Q0 -262 22 -250M-22 -245Q0 -256 22 -245M22 -247C31 -244 31 -236 27 -228',4)
    +g('translate(0 -134.6) scale(.9)',vol('M-17 0C-17 -4 -12 -5 -6 -5H5C8 -5 8 -11 10 -14C12 -18 18 -17 18 -12C18 -5 14 0 9 0Z','pelle',{luce:[1.6,1.8]}),tr('M12 -14L10.5 -20M16 -14L18 -20',T.pelle[1],2.4),p(el(10.3,-21,2.6)+el(18.2,-21,2.6),'#fff'),p(el(10.9,-20.8,1.4)+el(18.8,-20.8,1.4),T.bruno[1]),vol(el(-4,-11.5,11,10.5),'corallo',{luce:[2.6,2.6],lampo:[-8,-17,3,1.6,-30]}),tr('M-4 -11.5a2.6 2.6 0 0 1 4.6 1.6a5.4 5.4 0 0 1 -10 1.6a7 7 0 0 1 4.4 -10',T.corallo[3],2.2))
    +scoglio([[-28,0],[-26,-4],[-19,-2],[-18,0]],{t:GR,r:6,s:[2.4,2],w:4})+scoglio([[22,1],[24,-2],[30,-1],[30,1]],{r:5,s:[2,1.6],w:3.6})}};

/* 8 ---- la marmotta al lavoro */
Z.marmottaBuco=()=>{
  const PE=['#C08A5B','#925F3B','#E2B68B','#5E3A22'],BUCO=el(0,0,35,33),TESTA=el(0,-1,26,23)+el(-14,9,15,12.5)+el(14,9,15,12.5),
    CASCO='M-27 -14C-28 -46 28 -46 27 -14Z',TESA='M-34 -13C-34 -20 -24 -22 0 -22C24 -22 34 -20 34 -13C34 -8 26 -9 0 -11C-26 -9 -34 -8 -34 -13Z',zampa=x=>el(x-6,33,4.6,6.4)+el(x,34.5,4.8,6.8)+el(x+6,33,4.6,6.4)+el(x,28.5,10,6.5);
  return{box:[-54,-53,107,97],d:
    masso([[-42,30],[-51,6],[-47,-22],[-30,-42],[-4,-50],[24,-45],[44,-28],[51,0],[44,28],[24,41],[-20,42]],13,{luce:[5,5],w:11,poi:tr('M-46 4L-38 8L-40 16M40 -30L35 -24M32 36L28 31',RO[1],3.4)})
    +p(BUCO,'#352B57')+dentro(BUCO,p(el(5,7,35,33),'#463A6B')+vol(el(0,36,28,24),PE,{luce:[4,3]}))
    +vol(el(-26,-7,7)+el(26,-7,7),PE,{luce:[2,2]})+vol(TESTA,PE,{luce:[5,4]})+su(TESA,TESTA,PE,1,4,.45)
    +vol(el(-5,11,11,9.5)+el(5,11,11,9.5),MUSO,{luce:[2.4,2.6]})+ell([-21,9,5,3.4],'#F0939D',.7)+ell([21,9,5,3.4],'#E77482',.6)
    +tr('M-9 11Q-4 15.5 0 12Q4 15.5 9 11',PE[3],2.4)+vol(rr(-5.2,12.5,5.1,9.5,1.8)+rr(.3,12.5,5.1,9.5,1.8),'bianco',{luce:[1.2,1.2]})+vol(el(0,4.5,5.6,4),'bruno',{luce:[1.2,1.4]})
    +occhio(-11.5,-1.5,.7)+occhio(11.5,-1.5,.7)
    +vol(CASCO,'oro',{luce:[5,4],lampo:[-14,-31,7,3,-32],poi:tr('M0 -40V-14',T.oro[2],7)})+vol(TESA,'oro',{luce:[3,3]})+vol(el(0,-26,8),'acciaio',{luce:[2,2]})+vol(el(0,-26,5.4),'luce',{luce:[1.6,1.6]})
    +vol(zampa(-22)+zampa(22),['#7E5439','#573526','#A57A5C'],{luce:[2.2,2.6]})}};

/* 9 ---- un ciuffo d'erba con due stelle alpine nella crepa */
Z.ciuffoRoccia=()=>{
  const petalo=(x,y,r,a,w)=>{const c=Math.cos(a),s=Math.sin(a),q=(u,v)=>`${f(x+u*c-v*s)} ${f(y+u*s+v*c)}`;return`M${q(0,0)}C${q(w,-r*.4)} ${q(w*.9,-r*.72)} ${q(0,-r)}C${q(-w*.9,-r*.72)} ${q(-w,-r*.4)} ${q(0,0)}Z`},
    // prima i petali corti, sotto; poi i lunghi
    corti=(x,y,r,a)=>R(6,i=>petalo(x,y,r*.76,a+(i+.5)*Math.PI/3,r*.34)),lunghi=(x,y,r,a)=>R(6,i=>petalo(x,y,r,a+i*Math.PI/3,r*.38)),
    filo=([x,h,l,w])=>`M${x-w} 2Q${f(x+l*.2)} ${f(-h*.6)} ${x+l} ${-h}Q${f(x+l*.55+w)} ${f(-h*.5)} ${x+w} 2Z`,
    bottoni=(x,y,r)=>[[0,0],...Array.from({length:5},(_,i)=>[r*Math.sin(i*1.257),-r*Math.cos(i*1.257)])].map(([a,b])=>[x+a,y+b]),
    S1=[[-39,0],[-37,-6],[-31,-8],[-26,0]],S2=[[30,1],[33,-4],[38,-3],[40,1]],F1=[-12,-29,15,.12],F2=[21,-21,12.8,.4],B=[...bottoni(-12.4,-29.4,3.4),...bottoni(20.6,-21.4,3)];
  return{box:[-48,-47,96,56],d:p('M-40 4L-20 -2L-4 2L12 -2L30 2L42 2L28 8L8 5L-8 8L-24 6Z',RO[3])
    +p([[-27,19,-9,4],[-5,26,3,4.5],[13,18,5,4],[32,16,9,4]].map(filo).join(''),T.verde[1])+p([[-17,24,-8,4.5],[4,19,-2,4],[25,20,9,4.5]].map(filo).join(''),T.verde[0])
    +tr('M-9 2Q-8 -14 -12 -26M13 2Q15 -10 21 -19',T.verde[1],3.6)
    +p([F1,F2].map(q=>corti(...q)+lunghi(...q)).join(''),'#BFB0DF')+g('translate(-.8 -1)',p([F1,F2].map(([x,y,r,a])=>corti(x,y,r*.92,a)).join(''),'#E9E1F8')+p([F1,F2].map(([x,y,r,a])=>lunghi(x,y,r*.92,a)).join(''),'#FFFDF6'))+puntini(B,T.oro[1],5)+puntini(B.map(([x,y])=>[x-.5,y-.6]),T.oro[0],3.6)
    +scoglio(S1,{r:6,s:[2.4,2],w:4})+scoglio(S2,{t:GR,r:5,s:[2,1.6],w:3.6})}};
// tracciati corti: un decimale basta, niente spazio prima del meno, e le punte tonde dei tratti si dicono una volta sola
const snello=s=>{const i=s.startsWith('<ellipse class="terra"')?s.indexOf('/>')+2:0;return s.slice(0,i)+'<g stroke-linecap="round" stroke-linejoin="round">'+s.slice(i).replace(/ stroke-line(cap|join)="round"/g,'').replace(/ d="[^"]+"/g,q=>q.replace(/-?\d*\.\d+/g,v=>String(+(+v).toFixed(1))).replace(/ -/g,'-'))+'</g>'};
for(const n in Z){const fa=Z[n],x=(...a)=>{const r=fa(...a);return{...r,d:snello(r.d)}};x.prova=fa.prova;x.fondo='roccia';Z[n]=x}
