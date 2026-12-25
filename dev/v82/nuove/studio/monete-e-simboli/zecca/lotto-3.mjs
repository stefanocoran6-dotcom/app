// Lotto 3 · quelle che non sembrano monete: la papera che pesava l'argento, la pietra di Yap, il bulbo di tulipano, il bastoncino spaccato in due.
// Sono sagome tutte loro, ma battute con gli stessi ferri: spessore in basso a destra, luce in alto a sinistra, tre tinte per volume.
import {MATERIE,p,tr,el,ell,rr,dentro,vol,g,R,f,mesci} from './zecca.mjs';

/* ---- i ferri di questo lotto ---- */
const lungo=(a,b)=>Math.hypot(b[0]-a[0],b[1]-a[1])||1e-6;
// una linea morbida che passa per tutti i punti. Un punto [x,y,1] è uno spigolo. Solo M, C e Z: così la sagoma si specchia senza fatica
const cubiche=(P,chiusa)=>{const n=P.length,t=P.map((b,i)=>{if(b[2]||(!chiusa&&(i===0||i===n-1)))return null;const a=P[(i+n-1)%n],c=P[(i+1)%n],h=lungo(a,b),k=lungo(b,c),x=(c[0]-b[0])*h/k+(b[0]-a[0])*k/h,y=(c[1]-b[1])*h/k+(b[1]-a[1])*k/h,l=Math.hypot(x,y)||1;return[x/l,y/l]}),S=[];
  for(let i=0;i<(chiusa?n:n-1);i++){const a=P[i],b=P[(i+1)%n],l=lungo(a,b)*.36,u=[(b[0]-a[0])/lungo(a,b),(b[1]-a[1])/lungo(a,b)],s=t[i]??u,e=t[(i+1)%n]??u;S.push([a,[a[0]+s[0]*l,a[1]+s[1]*l],[b[0]-e[0]*l,b[1]-e[1]*l],b])}return S};
const linea=(P,chiusa=false)=>{const S=cubiche(P,chiusa),q=x=>f(Math.round(x*10)/10);return`M${q(S[0][0][0])} ${q(S[0][0][1])}`+S.map(([,b,c,d])=>`C${q(b[0])} ${q(b[1])} ${q(c[0])} ${q(c[1])} ${q(d[0])} ${q(d[1])}`).join('')+(chiusa?'Z':'')};
const chiusa=P=>linea(P,true),sposta=(P,x,y)=>P.map(q=>[q[0]+x,q[1]+y,q[2]]);
// la stessa sagoma rientrata di d dappertutto: l'orlo resta largo uguale anche nelle forme strane
const fitti=(P,m=12)=>cubiche(P,true).flatMap(([a,b,c,d])=>Array.from({length:m},(_,i)=>{const t=i/m,u=1-t;return[0,1].map(j=>u*u*u*a[j]+3*u*u*t*b[j]+3*u*t*t*c[j]+t*t*t*d[j])}));
const distanza=(q,S)=>{let m=1e9;for(let i=0;i<S.length;i++){const a=S[i],b=S[(i+1)%S.length],x=b[0]-a[0],y=b[1]-a[1],t=Math.max(0,Math.min(1,((q[0]-a[0])*x+(q[1]-a[1])*y)/(x*x+y*y||1)));m=Math.min(m,Math.hypot(q[0]-a[0]-x*t,q[1]-a[1]-y*t))}return m};
const dentroDi=(S,d)=>{const n=S.length;return S.map((b,i)=>{const a=S[(i+n-1)%n],c=S[(i+1)%n],l=lungo(a,c);return[b[0]-(c[1]-a[1])/l*d,b[1]+(c[0]-a[0])/l*d]})};
const liscia=(Q,volte,chiuso=true)=>{for(let k=0;k<volte;k++)Q=Q.map((b,i)=>{const n=Q.length;if(!chiuso&&(i===0||i===n-1))return b;const a=Q[(i+n-1)%n],c=Q[(i+1)%n];return[(a[0]+2*b[0]+c[0])/4,(a[1]+2*b[1]+c[1])/4]});return Q};
const dirada=(Q,passo,chiuso=true)=>{const O=[];Q.forEach(q=>{if(!O.length||lungo(O[O.length-1],q)>passo)O.push(q)});if(chiuso&&lungo(O[0],O[O.length-1])<passo*.6)O.pop();else if(!chiuso){if(O.length<2)O.push(Q[Q.length-1]);else O[O.length-1]=Q[Q.length-1]}return O};
const rientraP=(P,d,passo=11,morbido=6)=>{const S=fitti(P);return dirada(liscia(dentroDi(S,d).filter(q=>distanza(q,S)>d-.12),morbido),passo)};
const rientra=(P,d,passo,morbido)=>chiusa(rientraP(P,d,passo,morbido));
// un tratto che corre lungo il bordo, a distanza d, dal nodo a al nodo b: i lampi sull'orlo
const lungoOrlo=(P,d,a,b,passo=12)=>{const S=dentroDi(fitti(P),d),n=S.length,i=Math.round(a*12),j=Math.round(b*12);return linea(dirada(liscia(Array.from({length:j-i+1},(_,k)=>S[((i+k)%n+n)%n]),4,false),passo,false))};
const sagoma=(P,passo)=>k=>k>.999?chiusa(P):rientra(P,(1-k)*100,passo);
// tutto quello che sta fuori da una sagoma: per i pezzi che spuntano da dietro il bordo
const fuoriDa=P=>'M-130 -130H130V130H-130Z'+chiusa([...P].reverse());
// i colori pieni ci sono solo sul fior di conio; sulla moneta lucida diventano toni della sua materia, su quella consumata si spengono
const FANGO='#8B7A66';

// quello che sta sullo spessore e non sulla faccia: quando la moneta gira va spento con .fianco{display:none}, altrimenti resta attaccato alla faccia
const sulFianco=(...x)=>`<g class="fianco">${x.join('')}</g>`;

/* ---- papera: un peso di pietra di Mesopotamia, circa 2000 a.C. Papera che dorme, di fianco, il collo piegato all'indietro e il becco posato sul dorso. Nessuna scritta. ---- */
MATERIE.agata={orlo:['#8A4322','#5E2A16','#FFE8C8','#4A1F10'],campo:['#E8743B','#B94E22','#F08D52'],ril:['#FFF0D8','#E4B483','#FFFFFF','#5E2A16'],taglio:['#96461F','#642810']};
const PAPERA=[[101,-66],[109,-52],[107,-12],[94,34],[68,69],[26,86],[-34,87],[-80,70],[-106,26],[-105,-20],[-84,-58],[-49,-83],[-11,-89],[12,-80],[25,-66],[38,-57],[52,-54],[62,-46],[64,-36],[73,-31],[85,-37],[93,-51]];
const AGATA={bruno:['#8A4322','#5E2A16'],latte:['#FFF6E6','#EBC7A0'],corniola:['#E8743B','#B94E22'],crema:['#FFEBCD','#E6BA8A'],arancio:['#F7A24B','#CC7428'],miele:['#FFC680','#DB9550'],becco:['#FFB43A','#E0831F'],guancia:['#F8BC92','#F8BC92'],segno:['#9A4A10','#9A4A10']};
const papera=m=>{
  const D=chiusa(PAPERA),lucida=m.stato!=='MB',t=(k,q=0)=>m.stato==='FDC'?AGATA[k][q]:m.stato==='SPL'?mesci(AGATA[k][q],q?'#C99464':'#F3CFA2',.34):mesci(AGATA[k][q],FANGO,.42),
    // le fasce dell'agata seguono la pancia: una culla dentro l'altra, tutte sotto il becco. Lungo il bordo corrono il filo di latte e la crosta bruna
    culla=s=>chiusa([...Array.from({length:8},(_,i)=>{const a=Math.PI*(1-i/7),r=1+.022*Math.sin(a*3+s*5);return[-4+96*r*Math.cos(a),-36+96*r*Math.sin(a)]}),[60,-78],[-60,-78]].map(([x,y])=>[14+(x-14)*s,-36+(y+36)*s])),
    bordo=(k,w,q)=>`<path d="${D}" fill="none" stroke="${t(k,q)}" stroke-width="${w*2}"/>`,
    pancia=q=>p(D,t('corniola',q))+[['crema',.93],['bruno',.885],['miele',.805],['bruno',.788],['crema',.7],['arancio',.665],['latte',.5],['corniola',.47]].map(([k,s])=>p(culla(s),t(k,q))).join('')+bordo('latte',12,q),
    testa=q=>p(D,t('crema',q))+bordo('corniola',16.500,q)+bordo('latte',12,q),
    // il collo sale dal petto, si piega e la testa si posa sul dorso; in basso si assottiglia e si perde nella pancia
    collo=[[-26,96],[-64,90],[-104,66],[-119,20],[-113,-30],[-87,-66],[-48,-93],[-10,-98],[16,-89],[30,-66],[31,-44],[22,-22],[4,-9],[-17,-6],[-36,-13],[-47,-27],[-56,-33],[-66,-18],[-72,8],[-71,34],[-61,57],[-44,76]],C=chiusa(collo),
    BECCO=[[21,-74,1],[29,-64],[40,-58],[54,-56],[65,-49],[67,-39],[57,-29],[40,-25],[24,-25],[10,-30,1],[18,-43],[22,-58]],becco=chiusa(BECCO);
  return dentro(rientra(PAPERA,4,16),pancia(1),dentro(chiusa(sposta(PAPERA,-13,-13)),pancia(0)),dentro(chiusa(sposta(collo,6,6))+chiusa(sposta(BECCO,3,8)),pancia(1)),
      dentro(C,testa(1),dentro(chiusa(sposta(collo,-5,-6)),testa(0))),
      // il filo di latte passa dal collo alla pancia senza stacchi
      dentro('M-130 20H0V130H-130Z',bordo('latte',12,0)),dentro('M-130 20H20V130H-130Z',dentro(fuoriDa(sposta(PAPERA,-13,-13)),bordo('latte',12,1))),
      lucida?p('M-62 90L58 -40H86L-34 90ZM-20 90L132 -75H142L-10 90Z','#FFFFFF',.15):'',tr('M-49 -31C-52 -40 -58 -46 -66 -48',t('crema',1),3.400))+
    dentro(D,bordo('bruno',7.500),`<path d="M-150 -150H150V150H-150Z${chiusa(sposta(PAPERA,-6,-6))}" fill-rule="evenodd" fill="${t('bruno',1)}"/>`)+
    // il becco posato sul dorso, e il suo spessore
    sulFianco(dentro(fuoriDa(PAPERA),R(6,i=>`<path d="${chiusa([[50,-56],[56,-55],[65,-49],[67,-39],[58,-29],[48,-40]])}" transform="translate(${f(13*(1-i/6))} ${f(11*(1-i/6))})" fill="${m.stato==='FDC'?'#BF6A1C':t('segno')}"/>`)))+
    dentro(D,vol(becco,[t('becco'),t('becco',1)],{luce:[1.600,5]}),tr('M16 -39C24 -34 44 -33 64 -38',t('segno'),2.800),ell([37,-47,3.400,2,12],t('segno')),lucida?tr('M32 -57C37 -53 44 -52 51 -50.500',m.stato==='FDC'?'#FFE0A0':t('crema'),2.800):'')+
    // l'occhio chiuso: la palpebra, la piega, le ciglia
    ell([-4,-24,10,5.500,-6],t('guancia'),.75)+p('M-29 -50C-28 -64 -1 -64 0 -49C-5 -40 -24 -40 -29 -50Z',t('miele'))+tr('M-30 -51C-25 -40 -5 -39 1 -49',t('bruno',1),5)+tr('M-26 -45l-5 5M-18 -41l-3 6.500M-9 -40l0 6.500',t('bruno',1),3)+
    // i lampi della pietra lucidata
    (lucida?tr(lungoOrlo(PAPERA,4,8.300,10.600),'#FFFFFF',3.800,.95)+tr(lungoOrlo(PAPERA,4,10.950,11.050),'#FFFFFF',3.800,.95)+tr(lungoOrlo(PAPERA,4,21.300,21.700),'#FFFFFF',3,.9):'')};

/* ---- rai: la pietra di Yap finita in fondo al mare. Ruota di calcare con il buco, nessuna figura e nessuna lettera: quello che c'è sopra ce l'ha messo il mare. ----
   La sagoma è un tracciato solo, senza buco: davanti il buco è dipinto nella faccia, così il pesce può uscirne. Dietro è bucata davvero: rovescio({...rai,foro:el(0,0,FORO),modo:'foro'}). */
const FORO=19,buco=(r,x=0,y=0)=>{const q=r*.5523,P=(a,b)=>`${f(x+a)} ${f(y+b)}`;return`M${P(-r,0)}C${P(-r,q)} ${P(-q,r)} ${P(0,r)}C${P(q,r)} ${P(r,q)} ${P(r,0)}C${P(r,-q)} ${P(q,-r)} ${P(0,-r)}C${P(-q,-r)} ${P(-r,-q)} ${P(-r,0)}Z`};
// il contorno: quasi tondo, con tre sbeccature vere (r = 1.700 e 1.300 sono le gobbe dello scalpello)
const polo=(r,a)=>[Math.sin(a*Math.PI/180)*r,-Math.cos(a*Math.PI/180)*r],gobba=a=>97.500+1.700*Math.sin(a*Math.PI/90+2.2)+1.300*Math.sin(a*Math.PI/60+5.6);
const YAP=[24,48,72,96,122,146,168,192,216,240,264,298,322,350].flatMap(a=>{const s=(q,d,c)=>[...polo(gobba(a+q)-d,a+q),c];return a===122||a===298||a===350?[s(-5,0,1),s(-2,4.500),s(2,3.500),s(5,0,1)]:[s(0,0)]});
// un nastro d'alga: linea di mezzo con la mezza larghezza in ogni punto [x,y,w]
const nastro=P=>{const S=[],Z=[];P.forEach((b,i)=>{const a=P[i-1]??b,c=P[i+1]??b,l=lungo(a,c);if(b[2]<.6){S.push([b[0],b[1],1]);return}S.push([b[0]+(c[1]-a[1])/l*b[2],b[1]-(c[0]-a[0])/l*b[2]]);Z.unshift([b[0]-(c[1]-a[1])/l*b[2],b[1]+(c[0]-a[0])/l*b[2]])});return chiusa([...S,...Z])};
// un arco inciso che gira attorno al buco: raggio r, dal grado a al grado b
const attorno=(r,a,b)=>{const A=polo(r,a),B=polo(r,b);return`M${f(A[0])} ${f(A[1])}A${r} ${r} 0 0 1 ${f(B[0])} ${f(B[1])}`};
const rai=m=>{
  const D=chiusa(YAP)+buco(FORO),V=T=>m.stato==='FDC'?T:m.ril,vivo=m.stato==='FDC',cupo=T=>vivo?T:[m.ril[1],m.ril[3]],
    verde=V(['#5CC98A','#2C9163','#B4F0C8','#1C6B48']),verde2=V(['#3FAF77','#1F7D55','#7CD9A2','#176044']),corallo=V(['#FF7F68','#DB5341','#FFB3A2','#A63A2C']),giallo=V(['#FFC93C','#F0932B','#FFF0A6','#B86F0E']),fuoco=V(['#FF8A4C','#DB5F28','#FFC29B','#A9471A']),guscio=V(['#FFE9DB','#F2A596','#FFFFFF','#D9897C']),
    sotto=(...L)=>dentro(D,L.map(([d,x=4,y=4.500])=>`<path d="${d}" transform="translate(${x} ${y})" fill="${m.ombraCampo}"/>`).join('')),
    incidi=(d,w)=>`<path d="${d}" transform="translate(1.200 1.400)" fill="none" stroke="${m.ril[0]}" stroke-width="${w}" stroke-linecap="round" opacity=".7"/>`+tr(d,m.ombraCampo,w,.85);
  // la luce che balla sott'acqua: le strisce della zecca, ma mosse; e il gradino attorno al buco, scalpellato a mano
  const onda=(q,w,z)=>nastro(Array.from({length:10},(_,i)=>{const t=i/9,a=5*Math.sin(i*1.900+z);return[-125+185*t+q+a,60-185*t+q+a,w+1.500*Math.sin(i*2.600+z)]})),
    conca=chiusa([26,25,27,25.500,26.500,28,26,25,27,26].map((r,i)=>polo(r,i*36+8))),ombraConca=chiusa([26,25,27,25.500,26.500,28,26,25,27,26].map((r,i)=>{const[x,y]=polo(r,i*36+8);return[x+6.500,y+5.500]}));
  const alghe=[[[-45,78,5],[-54,60,6],[-45,41,6.300],[-54,20,5.600],[-47,1,4],[-49,-13,1.800]],[[-61,63,4.500],[-74,49,6.500],[-69,28,7],[-80,6,6.300],[-73,-15,4.600],[-77,-32,2]],[[-28,86,4.300],[-32,72,5.400],[-23,57,5.400],[-29,44,4],[-26,34,1.700]]],
    // il muschio: cuscinetti tondi, uno accanto all'altro sul bordo
    muschio=[[92,247,7],[86,240,10],[93,233,10],[82,231,10.500],[88,223,13],[80,214.500,11],[93,213,11],[87,204.500,11],[94,197.500,8.500],[86,196,8],[93,190,6]].map(([r,a,q])=>[...polo(r,a),q]),cuscino=(x,y,q)=>muschio.map(([a,b,c])=>el(a+x,b+y,c-q)).join(''),
    ciuffi=[1,3,4,5,7,9].map(i=>{const[x,y,q]=muschio[i];return`M${f(x-q*.62)} ${f(y+q*.12)}C${f(x-q*.62)} ${f(y-q*.4)} ${f(x-q*.2)} ${f(y-q*.72)} ${f(x+q*.3)} ${f(y-q*.58)}`}).join('');
  const ST=[53,-68],storte=[4,-3,6,-5,2],st=chiusa(Array.from({length:5},(_,i)=>{const a=i*72+10,b=storte[i];return[polo(14.500,a-36),polo(25,a-13+b),polo(31,a+b),polo(25,a+13+b)]}).flat().map(([x,y])=>[x+ST[0],y+ST[1]]));
  // la conchiglia a ventaglio: cinque coste che partono dalla cerniera
  const CO=([x,y,q])=>{const a=-28*Math.PI/180;return[45+x*Math.cos(a)-y*Math.sin(a),64+x*Math.sin(a)+y*Math.cos(a),q]},ventaglio=chiusa([[-3.500,15],...Array.from({length:11},(_,i)=>{const q=polo(i%2?26.500:23.500,-60+i*12);return[q[0],q[1]+11]}),[3.500,15]].map(CO)),
    coste=[-48,-24,0,24,48].map(a=>{const A=polo(6,a),B=polo(22,a-5),C=polo(23.500,a),E=polo(22,a+5);return chiusa([[A[0],A[1]+13,1],[B[0],B[1]+11],[C[0],C[1]+11],[E[0],E[1]+11]].map(CO))}).join(''),cerniera=chiusa([[-8,12],[8,12],[6,17.500],[-6,17.500]].map(CO));
  // il pesciolino, disegnato dritto e poi girato: x va dalla coda, ancora dentro il buco, al muso
  const PG=([x,y,q])=>{const c=Math.cos(-.2)*1.040,n=Math.sin(-.2)*1.040;return[26+x*c-y*n,-7+x*n+y*c,q]},P=(...L)=>chiusa(L.map(PG)),Q=(...L)=>linea(L.map(PG)),
    coda=P([-24,-3],[-31,-8.500],[-37.500,-9.500],[-36.500,-4],[-34.500,0],[-36.500,4.500],[-37.500,10],[-31,8.500],[-24,3]),corpo=P([-27,-3.500],[-15,-11.500],[0,-18],[15,-17],[27,-9],[33,1.500],[27,11.500],[13,18],[-3,17.500],[-16,10.500],[-27,3.500]),
    dorso=P([-13,-9],[-11,-22],[0,-29],[12,-26],[17,-13],[3,-12]),anale=P([-19,6],[-27,12],[-27.500,20.500],[-15,21.500],[-4,15]),ventrale=P([3,14],[0,23],[7,26.500],[14,22],[15,13]),pinna=P([-3,3.500],[-12,1.500],[-18,7.500],[-13,14],[-3,11]),
    fascia=P([2,-22,1],[-2,-8],[-1.500,7],[3,22,1],[10,22,1],[5.500,7],[5,-8],[9,-22,1]),fascia2=P([-17,-16,1],[-20,-5],[-20,5],[-17,14,1],[-11,16,1],[-14.500,5],[-14.500,-6],[-11,-17,1]),[ox,oy]=PG([18,-4]),
    pesce=(A,B,F,davanti)=>vol(anale+davanti,B,{luce:[1.500,2]})+vol(coda,B,{luce:[1.500,1.500]})+dentro(corpo,p(corpo,A[1])+p(fascia2+(davanti&&fascia),F[1])+dentro(P([-31,-6],[-16,-15],[0,-22],[15,-21],[27,-13],[33,-2.500],[25,6.500],[12,12.500],[-4,12],[-17,6],[-29,0]),p(corpo,A[0])+p(fascia2+(davanti&&fascia),F[0])));
  return dentro(rientra(YAP,8,16),m.stato==='MB'?'':p(onda(-8,11,0),m.campo[2])+p(onda(24,4.500,1),m.campo[2])+p(onda(62,7,2.500),m.campo[2]))+
    // i segni di scalpello girano attorno al buco, ognuno lungo quanto è venuto
    incidi(attorno(44,296,322)+attorno(56,306,318)+attorno(56,326,352)+attorno(69,312,330)+attorno(43,176,199)+attorno(55,150,170)+attorno(67,160,184),3.200)+incidi(attorno(80,318,326)+attorno(69,340,347)+attorno(74,84,104)+attorno(63,96,108)+attorno(79,166,174),2.600)+
    [[-64,-40,4.200,3.400],[-29,-69,2.600,2.200],[82,-2,3.600,3],[-4,-80,3,2.500],[5,83,3,2.500]].map(([x,y,a,b])=>ell([x+.9,y+1.100,a,b],m.ril[0],.7)+ell([x,y,a,b],m.ombraCampo)).join('')+
    dentro(conca+buco(FORO),p(conca,m.ril[1])+p(ombraConca,m.ril[0]))+
    // il buco: la parete all'ombra, e in fondo l'acqua scura
    p(el(0,0,FORO),m.stato==='MB'?m.ril[3]:'#5A4F7C')+dentro(el(0,0,FORO),p(el(18,14,FORO),m.stato==='MB'?m.campo[1]:'#473D68'))+
    // tutte le ombre in una volta, poi chi sta sopra
    sotto([st],[cerniera+ventaglio],...alghe.map(L=>[nastro(L),3.500,3]),[cuscino(0,0,0),3,3],[corpo,5,7],[ventrale,5,7])+
    vol(st,corallo,{luce:[3,3.500]})+R(5,i=>[[9.500,2.800],[17,2.400],[23.500,1.900]].map(([r,q])=>{const[x,y]=polo(r,i*72+10+storte[i]);return ell([x+ST[0]-1,y+ST[1]-1.200,q],corallo[2])}).join(''))+ell([ST[0]-1,ST[1]-1.200,3.200],corallo[2])+
    vol(cerniera,[guscio[1],guscio[3]],{luce:[1.500,1.500]})+vol(ventaglio,guscio,{luce:[2.500,3],poi:p(coste,guscio[1])})+
    alghe.map((L,i)=>{const d=nastro(L),k=i===1?verde:verde2;return vol(d,k,{luce:[3.200,0]})+tr(linea(L.slice(0,-1).map(([x,y])=>[x-1,y])),k[2],1.600,.8)}).join('')+
    p(cuscino(0,0,0),verde2[1])+p(cuscino(-1.300,-1.900,1.700),verde2[0])+tr(ciuffi,verde[0],3)+
    // il pesciolino che esce dal buco: la coda è ancora all'ombra della pietra
    vol(dorso,fuoco,{luce:[2,2.500]})+pesce(giallo,fuoco,V(['#FFF8E4','#F3D7A4']),ventrale)+dentro('M9.500 -17C4 -10 2 0 6 8L10 24H-30V-30H9.500Z',pesce(cupo(['#C4832B','#9A5A1E']),cupo(['#AE5232','#843A28']),cupo(['#C9AE93','#A08672']),''))+
    vol(pinna,fuoco,{luce:[1.500,2.500]})+ell([...PG([13.500,9.500]).slice(0,2),3.800,2.500,-11],vivo?'#FF9F55':m.ril[1],.85)+ell([ox,oy,9],'#fff')+ell([ox+1.800,oy+.2,6.200],vivo?'#272B57':m.ril[3])+ell([ox+3.900,oy-2.300,2.300],'#fff')+tr(Q([20.500,8.500],[24.500,10.800],[29,7.800]),giallo[3],2.600)+
    // due bollicine
    [[70,-22,5],[77,-36,3.200]].map(([x,y,r])=>ell([x+1.500,y+1.500,r],m.ombraCampo)+ell([x,y,r],vivo?'#EAF7FF':m.ril[0])+ell([x+.8,y+.8,r*.68],vivo?'#BFE3F7':m.ril[1])+ell([x-r*.3,y-r*.35,r*.28],'#fff')).join('')};

/* ---- tulipano: il bulbo che nel 1637, in Olanda, si vendeva quando era ancora sottoterra, con un foglio. La sagoma è il bulbo panciuto, con la buccia sottile che si sfoglia in punta e le radici corte; dentro c'è il fiore che la gente sognava di veder uscire: il Semper Augustus, bianco con le fiamme carminio e la base blu. ---- */
const GOCCIA=[[0,-112],[14,-94],[36,-72],[68,-38],[87,8],[80,52],[46,87],[0,96],[-46,87],[-80,52],[-87,8],[-68,-38],[-36,-72],[-14,-94]],
  BULBO=[[0,-106],[5,-116],[12,-119.500],[17,-114],[16,-103],[22,-88],[38,-70],[68,-38],[87,8],[80,52],[46,87],[0,96],[-46,87],[-80,52],[-87,8],[-68,-38],[-37,-71],[-16,-91]];
// una lingua di fuoco da A a B, larga w e piegata di c: parte sottile e finisce a punta
const lingua=(A,B,w,c=0)=>{const x=B[0]-A[0],y=B[1]-A[1],l=lungo(A,B),P=(t,o)=>`${f(Math.round((A[0]+x*t-y/l*o)*10)/10)} ${f(Math.round((A[1]+y*t+x/l*o)*10)/10)}`;return`M${P(0,0)}C${P(.3,c+w)} ${P(.72,c+w*.7)} ${P(1,0)}C${P(.72,c-w*.5)} ${P(.3,c-w)} ${P(0,0)}Z`};
const tulipano=m=>{
  const I=rientra(GOCCIA,10,14),vivo=m.stato==='FDC',V=T=>vivo?T:m.ril,bianco=V(['#FFFFFF','#CFC6EE','#FFFFFF','#A79CCF']),rosso=vivo?['#D9284A','#A3183A']:[m.ril[1],m.ril[3]],verde=V(['#4DBE82','#258A58','#A2EBC0','#17653F']),verde2=V(['#35A46E','#1C7449','#78D3A0','#135536']),
    sotto=(d,x,y)=>`<path d="${d}" transform="translate(${x} ${y})" fill="${m.ombraCampo}"/>`;
  // i petali [contorno, fiamme]: due dietro, due di lato, uno davanti
  const DIETRO=[[[[-4,10],[-26,-14],[-30,-40],[-18,-71,1],[-6,-50],[2,-20]],[[[-14,-10],[-18,-70],8,-1]]],[[[4,10],[26,-14],[31,-38],[20,-69,1],[7,-50],[-2,-20]],[[[14,-10],[20,-68],8,1]]]],
    LATO=[[[[0,48],[-25,41],[-43,22],[-51,-5],[-47,-33],[-36,-60,1],[-22,-44],[-12,-18],[-6,14]],[[[-4,48],[-36,-59],10,-18],[[-12,44],[-50,-8],6,-10],[[-30,18],[-47,-34],5,-4],[[-24,6],[-26,-46],6,-3]]],
      [[[0,48],[25,41],[43,22],[52,-4],[49,-31],[39,-56,1],[24,-43],[13,-18],[6,14]],[[[4,48],[39,-55],10,18],[[12,44],[51,-4],6,10],[[31,18],[49,-30],5,4],[[25,6],[28,-43],6,3]]]],
    CENTRO=[[[0,50],[-20,42],[-32,18],[-33,-12],[-23,-40],[-10,-60],[-1,-77,1],[9,-60],[23,-39],[33,-11],[32,18],[20,42]],[[[0,52],[-1,-77],9,0],[[0,46],[-26,-8],7,-8],[[0,44],[26,-4],7,8],[[-1,28],[-15,-42],7,-5],[[0,24],[15,-44],7,5],[[-12,30],[-30,14],3,-3],[[12,32],[30,18],3,3],[[-34,6],[-7,-64],4,-7],[[34,8],[7,-63],4,7]]],
    base='M-60 60V34Q-46 44 -40 26Q-30 42 -20 30Q-12 42 -7 28Q0 42 7 28Q12 42 20 30Q30 42 40 26Q46 44 60 34V60Z',
    ombraCentro=chiusa(CENTRO[0].map(([x,y,k])=>[x*1.1+1.800,(y+10)*1.05-8,k])),
    petalo=([P,F],tipo)=>{const C=chiusa(P),Z=F.map(a=>lingua(...a)).join(''),giu=vivo?p(base,'#8C9BE8'):'',su=vivo?p(base,'#ABBBFA'):'',scuro=p(C,bianco[1])+giu+p(Z,rosso[1]);
      return p(C,bianco[1])+dentro(C,scuro,tipo==='dietro'?'':dentro(chiusa(sposta(P,-4,-3)),p(C,bianco[0]),su,p(Z,rosso[0])),tipo==='lato'?dentro(ombraCentro,scuro):'')};
  const gambo='M-6 44C-6 62 -8 76 -9 102H5C6 78 7 62 7 44Z',fiore=x=>g('translate(0 -1) rotate(3 0 50)',x),tutti=[...DIETRO,...LATO,CENTRO],
    sx=chiusa([[-1,92],[-26,87],[-50,71],[-66,46],[-71,16],[-63,-20,1],[-54,10],[-40,34],[-22,54],[-5,72]]),dx=chiusa([[-1,92],[25,87],[49,71],[65,47],[72,20],[67,-10,1],[57,14],[43,36],[23,54],[4,72]]);
  // la buccia: un lembo sottile si stacca lungo la spalla e si arriccia in punta, sotto si vede il bulbo chiaro
  const polpa='M-78 -17L-61 -36L-38 -50L-10 -72L-16 -81L-13 -87L-21 -88L-22 -96L-60 -99L-78 -44Z',lembo=chiusa([[-79.500,-13,1],[-76,-33],[-70,-49],[-60,-63],[-49,-75],[-41,-87],[-44,-101,1],[-32,-95],[-27,-84],[-33,-71],[-46,-57.500],[-60,-43],[-71,-28]]);
  // le radici corte: tante e sottili, un ciuffo che esce dal fondo del bulbo
  const terraC=vivo?['#FFF0D8','#DDA976']:[m.ril[0],m.ril[1]],radice=i=>{const x=-15+i*3.200,a=(i-6)*.13+(i%2?.1:-.08),l=[13,18,15,21,17,23,18,22,16,20,14,17,12][i],q=i%3-1;return`M${f(x)} 99q${f(Math.sin(a)*l*.2+q*3.500)} ${f(l*.5)} ${f(Math.sin(a)*l*1.250)} ${f(Math.cos(a)*l)}`},
    ciuffo=q=>R(13,i=>i%2===q?radice(i):'');
  return tr(ciuffo(1),terraC[1],3.200)+tr(ciuffo(0),terraC[0],3.200)+dentro(fuoriDa(rientraP(GOCCIA,3)),vol(el(4,96,23,8.500),[m.orlo[1],m.taglio[1]],{luce:[2.500,2]}))+
    dentro(chiusa(BULBO),dentro(fuoriDa(rientraP(GOCCIA,10,14)),p(polpa,vivo?'#FFE9CB':m.ril[0]),dentro(polpa,`<path d="${lembo}" transform="translate(3.500 3.500)" fill="${vivo?'#E2B384':m.ril[1]}"/>`)))+vol(lembo,[m.orlo[0],m.orlo[1]],{luce:[2,2.200]})+tr('M-67 -47C-61 -58 -51 -67 -43 -77',m.orlo[2],2.400)+
    // le vene della buccia, il lampo dell'orlo
    tr(lungoOrlo(BULBO,4.500,7.200,8.900,16)+lungoOrlo(BULBO,6,11.300,12.600,16)+'M6 -112C6 -106 4 -101 0 -98M11 -112C11 -102 13.500 -94 19 -87',m.orlo[1],2,.8)+tr(lungoOrlo(BULBO,4.800,13.300,14.700),m.orlo[2],4.200)+
    dentro(I,fiore(tutti.map(q=>sotto(chiusa(q[0]),5,5.500)).join('')),[gambo,sx,dx].map(d=>sotto(d,5,5.500)).join(''))+
    dentro(I+'M-130 -130H130V44H-130Z',vol(gambo,verde2,{luce:[4,0]})+vol(dx,verde2,{luce:[3,4]})+tr('M8 84C32 72 52 48 63 16',verde2[1],2.400)+vol(sx,verde,{luce:[2,5]})+tr('M-12 84C-36 74 -55 46 -61 4',verde[2],2.400,.85))+
    fiore(DIETRO.map(q=>petalo(q,'dietro')).join('')+LATO.map(q=>petalo(q,'lato')).join('')+petalo(CENTRO))};

/* ---- tacca: il bastoncino di nocciolo spaccato in due. A sinistra lo «stock», lungo, con il manico intero in alto: lo tiene chi ha prestato. A destra il «foil», più corto: lo tiene chi deve. ----
   Le tacche (larga = tanto, stretta = poco) passano da una metà all'altra. La spaccatura segue la venatura e fa due scheggie: per questo solo quelle due metà combaciano. L'orlo è la corteccia, il campo è il legno chiaro. Tutto è disegnato in piedi (u = largo, v = lungo) e poi inclinato. */
MATERIE.legno={orlo:['#A8683A','#7E4826','#DDA673','#54290F'],campo:['#F3C57F','#C98F4B','#F9DAA2'],ril:['#FDE6BA','#D39A52','#FFF6E2','#744418'],taglio:['#814A28','#59300F']};
const PENDE=22,AP=PENDE*Math.PI/180,TX=-6,TY=-5,SI=-43,DE=43,pende=([u,v,r])=>[TX+u*Math.cos(AP)-v*Math.sin(AP),TY+u*Math.sin(AP)+v*Math.cos(AP),r],ritto=(x,y)=>[x*Math.cos(AP)+y*Math.sin(AP),-x*Math.sin(AP)+y*Math.cos(AP)],
  // poligono con gli angoli tondi: [x,y,r]; r=0 è uno spigolo
  angoli=(P,fn=x=>x)=>P.map(fn).map((v,i,L)=>{const a=L[(i+L.length-1)%L.length],b=L[(i+1)%L.length],r=v[2]||0,q=x=>f(Math.round(x*10)/10),z=w=>{const l=lungo(v,w),t=Math.min(r,l*.48)/l;return`${q(v[0]+(w[0]-v[0])*t)} ${q(v[1]+(w[1]-v[1])*t)}`};return(i?'L':'M')+(r?`${z(a)}Q${q(v[0])} ${q(v[1])} ${z(b)}`:`${q(v[0])} ${q(v[1])}`)}).join('')+'Z',
  // [dove, mezza altezza, quanto entra]: una da «tanto», una da «meno», due sottili. Il fondo sta sotto la metà: si vede di più la parete in ombra
  TACCHE=[[13,8.500,8],[43,5,6],[67.500,2.300,3.200],[78,2.300,3.200]],FONDO=.35,GIRI=[-17,-10.600,-4.200],
  morsi=(u,verso,i,su)=>{const L=TACCHE.filter(t=>t[2]>i).map(([v,h,d])=>{const t=1-i/d,r=i?0:Math.min(2,h*.35);return[[u+verso*i,v+h*FONDO-h*(1+FONDO)*t,r],[u+verso*d,v+h*FONDO,0],[u+verso*i,v+h*FONDO+h*(1-FONDO)*t,r]]});return su?L.reverse().flatMap(t=>t.reverse()):L.flat()},
  // la spaccatura [v,u,r]: segue la vena, fa due scheggie e si apre un poco verso il basso
  CREPA=[[-57,4,3],[-38,2.500,8],[-11,4,8],[8,2,8],[26,-1,1.200],[31.500,5.500,1.200],[50,3.500,8],[84,-2,1.200],[89.500,3.500,1.200],[108,-1,3]],aria=v=>2.700+Math.max(0,v+57)/165*2.700,
  dove=v=>{const n=CREPA.findIndex(c=>c[0]>v),i=n<0?CREPA.length-2:Math.max(0,n-1),a=CREPA[i],b=CREPA[i+1];return a[1]+(b[1]-a[1])*(v-a[0])/(b[0]-a[0])},riva=(s,v,i=0,r=0)=>[dove(v)+s*(aria(v)+i),v,r],
  lato=(s,a,b,i=0)=>CREPA.filter(c=>c[0]>=a&&c[0]<=b).map(c=>riva(s,c[0],i,c[2])),
  STOCK=(i=0)=>[[SI+i,-103+i,15-i*.6],[-8,-107+i,40],[DE-1-i,-108+i,14-i*.6],[DE+1-i,-84,30],[DE-i,-60-i*.7,4],[...riva(-1,-57,i).slice(0,1),-58-i*.7,3],...lato(-1,-40,95,i),[...riva(-1,105,i).slice(0,1),105-i,3],[SI+1+i,104-i,9-i*.5],...morsi(SI,1,i,true),[SI-1+i,-52,30]],
  FOIL=(i=0)=>[[...riva(1,-48,i).slice(0,1),-48+i*.9,3],[DE-i,-50+i*.9,7-i*.4],...morsi(DE,-1,i),[DE-1-i,107-i,10-i*.5],[...riva(1,108,i).slice(0,1),108-i,3],...lato(1,-40,95,i).reverse()],
  // la sagoma è una sola: le due metà si toccano sotto il cordino
  UNITE=[[SI,-103,15],[-8,-107,40],[DE-1,-108,14],[DE+1,-84,30],[DE,-60,4],[...riva(-1,-57).slice(0,1),-58,3],...lato(-1,-40,-30),riva(-1,-19),riva(1,-19),...lato(1,-40,-30).reverse(),[...riva(1,-48).slice(0,1),-48,3],[DE,-50,7],...morsi(DE,-1,0),[DE-1,107,10],[...riva(1,108).slice(0,1),108,3],
    ...lato(1,0,95).reverse(),riva(1,-2),riva(-1,-2),...lato(-1,0,95),[...riva(-1,105).slice(0,1),105,3],[SI+1,104,9],...morsi(SI,1,0,true),[SI-1,-52,30]];
// una riga di penna a occhielli: alti come una «l», bassi come una «e», nessuna lettera vera
const penna=(x,y,L,passo=7.400,coda=16)=>{const P=[[x-7,y-2]];L.forEach((h,i)=>{for(let k=0;k<8;k++){const t=k/8*2*Math.PI,q=(1-Math.cos(t))/2;P.push([x+passo*(i+k/8)+(1.500+Math.abs(h)*.12)*Math.sin(t)+h*q*.34,y-h*q])}});const X=x+passo*L.length;P.push([X,y],[X+coda*.4,y-2.500],[X+coda,y+.8]);return linea(P)};
const tacca=m=>{
  const vivo=m.stato==='FDC',lucida=m.stato!=='MB',D=angoli(UNITE),filo=vivo?['#FF6F5B','#CF4433','#FFC0B1','#96301F']:[m.ril[1],m.taglio[0],m.ril[0],m.taglio[1]],inchiostro=vivo?'#6B3A1A':m.ril[3],buio=mesci(m.taglio[1],'#2E1608',.45),[ex,ey]=ritto(13,12),[cx,cy]=pende([3.500,-10.600]),velo=mesci(m.taglio[1],'#9A4B0C',.6);
  // una metà: la corteccia sul bordo di fuori, poi il legno tagliato: il filo di luce a sinistra, il lato in ombra a destra
  const BUCCIA=6,polpa=(x,y,k)=>p(`M${f(SI+BUCCIA+x)} -130C${f(SI+BUCCIA+x-1.500)} -80 ${f(SI+BUCCIA+x+2)} -40 ${f(SI+BUCCIA+x)} 0S${f(SI+BUCCIA+x+1.500)} 80 ${f(SI+BUCCIA+x)} 130H${f(DE-BUCCIA+y)}C${f(DE-BUCCIA+y+1.500)} 80 ${f(DE-BUCCIA+y-1.500)} 40 ${f(DE-BUCCIA+y)} 0S${f(DE-BUCCIA+y-1)} -80 ${f(DE-BUCCIA+y)} -130Z`,k),
    meta=(P,vene)=>{const d=angoli(P);return p(d,m.ril[0])+dentro(d,p('M-70 -130H0V130H-70ZM0 -130H70V130H0Z',m.orlo[0]),polpa(0,0,m.ril[1]),dentro(angoli(sposta(P,-4.500,-2.600)),polpa(0,-4.500,m.ril[0]),dentro(angoli(sposta(P,2.600,2.600)),polpa(2.600,-4.500,m.campo[0]))),tr(vene,m.ombraCampo,1.800,.5))};
  const fessura=angoli([[DE,-60.500],[...riva(-1,-57,.6).slice(0,1),-58.500],...lato(-1,-40,95,.6),riva(-1,104,.6),riva(1,106.500,.6),...lato(1,-40,95,.6).reverse(),[...riva(1,-48,-.6).slice(0,1),-47],[DE-5,-48.500]]);
  const scuro=mesci(m.campo[1],m.ril[3],.5),tagli=TACCHE.map(([v,h])=>p(`M-60 ${f(v-h)}H60V${f(v+h*FONDO)}H-60Z`,scuro)+p(`M-60 ${f(v+h*FONDO)}H60V${f(v+h)}H-60Z`,m.ril[0])).join('');
  // il fianco: corteccia scura, e dove passa la tacca si vede il legno tagliato
  const fianco=TACCHE.map(([v,h,d],i)=>p(`M${DE} ${f(v-h)}L${DE-d} ${f(v+h*FONDO)}l${f(ex)} ${f(ey)}L${f(DE+ex)} ${f(v-h+ey)}Z`,mesci(m.taglio[0],m.taglio[1],.5))+(i<2?p(`M${DE} ${f(v+h)}L${DE-d} ${f(v+h*FONDO)}l${f(ex)} ${f(ey)}L${f(DE+ex)} ${f(v+h+ey)}Z`,m.campo[1]):'')).join('');
  const testa=(a,va,b,vb)=>{const d=`M${f(a)} ${va}L${f(b)} ${vb}l${f(ex)} ${f(ey)}L${f(a+ex)} ${f(va+ey)}Z`;return p(d,m.campo[1])+dentro(d,tr([.22,.5,.78].map(t=>{const x=a+(b-a)*t;return`M${f(x)} ${va}q${t<.5?2:8} ${f(ey*.5)} ${f(ex)} ${f(ey+1)}`}).join(''),m.taglio[0],1.600,.8))};
  // il cordino ritorto: base scura, luce, e i trattini obliqui della corda
  const corda=(P,w=6.200)=>{const d=linea(P),S=[];cubiche(P,false).forEach(([a,b,c,e])=>{for(let i=0;i<10;i++){const t=i/10,u=1-t;S.push([0,1].map(j=>u*u*u*a[j]+3*u*u*t*b[j]+3*u*t*t*c[j]+t*t*t*e[j]))}});let l=0,T='';for(let i=1;i<S.length;i++){l+=lungo(S[i-1],S[i]);if(l>4.800){l=0;const k=lungo(S[i-1],S[i]),x=(S[i][0]-S[i-1][0])/k,y=(S[i][1]-S[i-1][1])/k,z=w*.3;T+=`M${f(S[i][0]-(x*.7-y)*z)} ${f(S[i][1]-(y*.7+x)*z)}l${f((x*.7-y)*2*z)} ${f((y*.7+x)*2*z)}`}}
    return tr(d,filo[1],w)+`<path d="${d}" transform="translate(-.4 -.7)" fill="none" stroke="${filo[0]}" stroke-width="${f(w*.68)}" stroke-linecap="round"/>`+tr(T,filo[1],1.300)};
  // i tre giri: girano attorno al legno, quindi finiscono sul bordo e non oltre
  const giri=GIRI.map(v=>vol(rr(SI-1.800,v-3.300,DE-SI+3.600,6.600,2.800),filo,{luce:[0,1.500],poi:tr(R(15,i=>`M${f(SI+2+i*6)} ${f(v+2.200)}l3 -4.400`),filo[1],1.300)})).join('');
  const ansa=[[[0,0],[-9,-14],[-24,-19],[-33,-10],[-30,2],[-16,4],[0,0]],[[0,0],[9,-15],[24,-21],[33,-12],[30,1],[16,4],[0,0]]],capo=[[[-2,2],[-12,7],[-14,14],[-23,18]],[[2,2],[10,8],[10,16],[17,21]]],ciuffo=([x,y],q)=>`M${x} ${y}l${-2-q} 6M${x} ${y}l${-q*2.500} 7M${x} ${y}l${3-q*3} 5.500`;
  const lenti=tr([-44,29,59,93].map((v,i)=>`M${SI+1.500} ${v+(i%2)}l3 .6`).join('')+[-97,-76,-36,28,57,95].map(v=>`M${DE-4} ${v}l3 .6`).join(''),m.orlo[2],1.900,.8);
  return g(`translate(${TX} ${TY}) rotate(${PENDE})`,
    sulFianco(fianco,testa(SI+9,104,riva(-1,105)[0]-2,105),testa(riva(1,108)[0]+2,108,DE-10,107),
      tr([[-92,5],[-73,8],[-38,5],[-28,8],[28,4],[55,8],[87,4],[98,8]].map(([v,x])=>`M${DE+x} ${f(v+x*ey/ex)}l4.500 1.700`).join(''),mesci(m.taglio[0],m.ril[0],.35),1.900),
      GIRI.map(v=>tr(`M${DE} ${v}l${f(ex)} ${f(ey)}`,filo[3],6)).join('')),
    p(fessura,m.taglio[0])+dentro(fessura,`<path d="${angoli(FOIL())}" fill="none" stroke="${buio}" stroke-width="11"/>`),
    meta(STOCK(),'M-33 -100C-35 -70 -30 -40 -33 0C-36 40 -30 70 -33 104M-20 -52C-22 -30 -16 -10 -19 20C-22 50 -16 80 -19 104M-7 -50C-9 -30 -5 -10 -8 16M-7 40C-9 60 -5 84 -9 104M12 -106C14 -98 10 -92 12 -88M-14 -107C-12 -100 -15 -96 -13 -91'),meta(FOIL(),'M15 -44C17 -10 13 20 16 50C19 74 14 90 16 106M29 -44C31 -14 26 16 29 46C32 72 27 90 29 106'),
    p(angoli(FOIL()),'#C8641E',lucida?.15:.08),lenti,dentro(D,tagli),
    // la somma scritta a penna: un ghirigoro
    tr(penna(-24,-85,[13,6,-8,6,8.500,6],7.400,14)+penna(-24,-66,[6,-7.500,6,12],7.400,14),inchiostro,2.600),
    dentro(D+fessura,`<path d="M-64 -20H64V-1H-64Z" transform="translate(${ritto(2,4.500).map(f).join(' ')})" fill="${velo}" opacity=".45"/>`),giri)+
    // il fiocco pende dritto, come vuole il peso
    dentro(angoli(UNITE,pende),`<path d="${[...ansa,capo[0].slice(0,2),capo[1]].map(L=>linea(L)).join('')}" transform="translate(${f(cx+3)} ${f(cy+4.500)})" fill="none" stroke="${velo}" stroke-width="6.500" stroke-linecap="round" opacity=".45"/>`)+
    `<g transform="translate(${f(cx)} ${f(cy)})">${tr(ciuffo([-23,18],1.400)+ciuffo([17,21],-1),filo[1],2.200)}${capo.map(L=>corda(L,5.600)).join('')}${ansa.map(L=>corda(L,6.400)).join('')}${vol(rr(-6.500,-6.500,13,13,5.500),filo,{luce:[2,2.400],lampo:lucida?[-2.500,-2.800,2.400,1.400,-30]:undefined})}</g>`+
    (lucida?g(`translate(${TX} ${TY}) rotate(${PENDE})`,tr('M-40 -88V-58',m.orlo[2],3)):'')};

export const M={
  papera:{id:'papera',nome:'La papera che pesava l’argento',forma:sagoma(PAPERA,16),materia:'agata',smalto:null,orlo:8,taglio:'liscio',spesso:[13,11],campoLibero:true,lucido:false,scalaAnello:.845,ombraTerra:[6,100,98,9],stelle:[[-86,-76,14],[84,-86,8]],figura:papera},
  rai:{id:'rai',nome:'La pietra di Yap',forma:sagoma(YAP,16),rForo:FORO,materia:'pietra',smalto:null,orlo:8,taglio:'liscio',spesso:[18,14],campoLibero:true,lucido:false,scalaAnello:.88,ombraTerra:[8,112,84,9],stelle:[[-72,-74,14]],figura:rai},
  tulipano:{id:'tulipano',nome:'Il bulbo di tulipano',forma:k=>k>.999?chiusa(BULBO):rientra(GOCCIA,(1-k)*100,14),materia:'rame',smalto:'cielo',orlo:10,taglio:'liscio',spesso:[13,10],lucido:false,scalaAnello:.885,ombraTerra:[6,108,72,8],stelle:[[-98,-58,13],[78,-78,8]],figura:tulipano},
  tacca:{id:'tacca',nome:'Il bastoncino spaccato in due',forma:k=>k>.999?angoli(UNITE,pende):angoli(STOCK((1-k)*100),pende)+angoli(FOIL((1-k)*100),pende),materia:'legno',smalto:null,orlo:6,taglio:'liscio',spesso:[13,12],campoLibero:true,lucido:false,scalaAnello:.885,ombraTerra:[8,114,56,7],stelle:[[-52,-78,13],[92,-46,8]],figura:tacca}
};
