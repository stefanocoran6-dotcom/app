// Lotto 4: quattro soldi moderni (o quasi): la pizza da 10.000 bitcoin, il gettone del telefono, la lastra di rame da 20 chili, la carta da gioco che diventò soldi.
import {MATERIE,SMALTI,FORME,ril,solco,p,tr,el,ell,rr,tondo,curva,dentro,vol,g,R,f,mesci} from './zecca.mjs';
import {LETTERE} from '../../come-rally/lettere.mjs';

/* ---- ferri miei ---- */
// un pezzo in rilievo appoggiato su un altro pezzo (chi): l'ombra è del metallo dov'è sopra il metallo, dello smalto dov'è sopra lo smalto
const sopra=(m,d,chi,{dx=2.4,dy=2.6,...o}={})=>p(d,m.ombraCampo).replace('<path',`<path transform="translate(${dx} ${dy})"`)+dentro(chi,p(d,m.ril[1]).replace('<path',`<path transform="translate(${dx} ${dy})"`))+vol(d,o.t??m.ril,{luce:o.luce??[3,3],lampo:o.lampo,poi:o.poi??''});
// lettere più alte del normale: ombra sul campo, fianco scuro, faccia chiara
const alta=(m,fn,q=1,faccia=m.ril[0])=>`<g transform="translate(${2.4*q} ${2.4*q})">${fn(m.ombraCampo)}</g><g transform="translate(${.9*q} ${.9*q})">${fn(m.ril[1])}</g>`+fn(faccia);

// una scritta come un tracciato solo (così ombra, fianco e faccia sono tre pezzi in tutto). u = una cifra dopo la virgola: basta e pesa meno
const u=x=>+(+x).toFixed(1);
const muovi=(d,fn)=>{let X=0,Y=0,s='';const P=(x,y)=>fn(x,y).map(u).join(' ');for(const[,c,n]of d.matchAll(/([MLHVQZ])([^MLHVQZ]*)/g)){const N=(n.match(/-?[\d.]+/g)||[]).map(Number);
  if(c==='Z')s+='Z';else if(c==='H')for(const x of N)s+='L'+P(X=x,Y);else if(c==='V')for(const y of N)s+='L'+P(X,Y=y);
  else if(c==='Q')for(let i=0;i<N.length;i+=4){s+=`Q${P(N[i],N[i+1])} ${P(X=N[i+2],Y=N[i+3])}`}else for(let i=0;i<N.length;i+=2)s+=(c==='M'&&!i?'M':'L')+P(X=N[i],Y=N[i+1])}return s};
const dritta=(x,y,t,corpo,aria=0)=>{const q=corpo/1000;let a=x-[...t].reduce((s,c)=>s+LETTERE[c][0]*q+aria,-aria)/2;return[...t].map(c=>{const b=a;a+=LETTERE[c][0]*q+aria;return muovi(LETTERE[c][1],(X,Y)=>[b+X*q,y+Y*q])}).join('')};
const inGiro=(t,raggio,corpo,da=0,{sotto,aria=1.12,c:[cx,cy]=[0,0]}={})=>{const q=corpo/1000,v=sotto?-1:1,w=c=>LETTERE[c][0]*q*aria;let a=da-v*[...t].reduce((s,c)=>s+w(c),0)/2/raggio*180/Math.PI;
  return[...t].map(c=>{const m=v*w(c)/raggio*180/Math.PI,g=(a+m/2)*Math.PI/180,G=g+(sotto?Math.PI:0);a+=m;return muovi(LETTERE[c][1],(X,Y)=>{const x=(X-LETTERE[c][0]/2)*q,y=(Y+330)*q;return[cx+Math.sin(g)*raggio+x*Math.cos(G)-y*Math.sin(G),cy-Math.cos(g)*raggio+x*Math.sin(G)+y*Math.cos(G)]})}).join('')};
// una scritta senza i buchi delle lettere: basta per la macchia che le sta sotto, e pesa meno
const piena=d=>{const T=d.split('Z').filter(Boolean).map(t=>{const N=t.match(/-?[\d.]+/g).map(Number),X=N.filter((_,i)=>i%2===0),Y=N.filter((_,i)=>i%2);return[t+'Z',Math.min(...X),Math.max(...X),Math.min(...Y),Math.max(...Y)]});return T.filter(a=>!T.some(b=>b[1]<a[1]&&b[2]>a[2]&&b[3]<a[3]&&b[4]>a[4])).map(a=>a[0]).join('')};
const P2=q=>q.map(u).join(' ');
const linea=(P,m='M')=>P.map((q,i)=>(i?'L':m)+P2(q)).join('');
const mezzo=(a,b)=>[(a[0]+b[0])/2,(a[1]+b[1])/2];
// una curva morbida guidata dai punti: parte dal primo e arriva all'ultimo; chiusa: gira in tondo
const morbida=(P,m='M')=>{let d=m+P2(P[0]);for(let i=1;i<P.length-1;i++)d+=`Q${P2(P[i])} ${P2(i===P.length-2?P[i+1]:mezzo(P[i],P[i+1]))}`;return d};
const chiusa=P=>{const n=P.length;let d='M'+P2(mezzo(P[n-1],P[0]));for(let i=0;i<n;i++)d+=`Q${P2(P[i])} ${P2(mezzo(P[i],P[(i+1)%n]))}`;return d+'Z'};
// un tondo storto: una conca lasciata dal martello, una bolla, una macchia. s = il seme, q = quanto è storto
const storto=(x,y,a,b,s=1,q=.13)=>chiusa(Array.from({length:7},(_,i)=>{const t=i/7*Math.PI*2+s,k=1.06+q*Math.sin(t*2+s*3)+q*.7*Math.sin(t*3+s*5);return[x+Math.cos(t)*a*k,y+Math.sin(t)*b*k]}));
// un'ellisse girata, come tracciato
const ellG=(x,y,a,b,gradi)=>{const q=gradi*Math.PI/180,c=Math.cos(q)*a,s=Math.sin(q)*a;return`M${u(x-c)} ${u(y-s)}A${a} ${b} ${gradi} 1 1 ${u(x+c)} ${u(y+s)}A${a} ${b} ${gradi} 1 1 ${u(x-c)} ${u(y-s)}Z`};
// un tracciato spostato di dx,dy
const sp=(d,dx,dy,k)=>`<path d="${d}" transform="translate(${dx} ${dy})" fill="${k}"/>`;

// quello che sta sullo spessore e non sulla faccia: quando la moneta gira si spegne, sennò resta per aria
const sulFianco=(...x)=>`<g class="fianco">${x.join('')}</g>`;

/* ================= il gettone del telefono (Italia, 1959-2001) ================= */
// tondo perfetto: le due scanalature sono scavate nella faccia, quindi di fronte la sagoma resta un cerchio; il taglio si vede solo dove escono sullo spessore
const SCAN=49.5,T1=el(0,0,100);
// una scanalatura che attraversa tutto il disco, orlo compreso: labbro, parete in ombra, fondo, parete in luce, labbro; sotto, l'ombra sullo smalto
const scanalatura=(m,y)=>dentro(T1,p(rr(-120,y-7.2,240,14.4,0),m.orlo[1])+dentro(el(-2.8,-2.8,100),p(rr(-120,y-7.2,240,14.4,0),m.orlo[0])+p(rr(-120,y-7.2,240,1.5,0)+rr(-120,y+3.4,240,2,0),m.orlo[2]))+p(rr(-120,y-4.4,240,8,0),m.orlo[1])+p(rr(-120,y-4.4,240,4,0),m.orlo[3]))+
  dentro(el(0,0,92),p(rr(-120,y+7.2,240,3.2,0),m.ombraCampo));
// dove il solco esce a destra lo spessore è intaccato
const uscita=(m,y)=>{const x=v=>Math.sqrt(1e4-v*v),a=y-4.4,b=y+3.6;return p(`M${u(x(a)-.4)} ${u(a)}A100 100 0 0 1 ${u(x(b)-.4)} ${u(b)}L${u(x(b)+4)} ${u(b+3.2)}A100 100 0 0 0 ${u(x(a)+4)} ${u(a+3.2)}Z`,m.orlo[3])};
const gettone=m0=>{
  // fra le due scanalature lo smalto è più profondo: così il telefono di bronzo chiaro si stacca bene
  const S=m0.smaltata,[c0,c1]=m0.campo,cupo=mesci(c1,SMALTI.notteverde[1],.38),m=S?{...m0,campo:[mesci(c0,c1,.68),cupo,mesci(c0,c1,.3)],ombraCampo:cupo}:m0,
    fascia='M81.3 -43A92 92 0 0 1 81.3 43H-81.3A92 92 0 0 1 -81.3 -43Z',fondo=S?p(fascia,cupo)+dentro(fascia,p(el(4.6,4.6,92),m.campo[0]),p('M-150 40L40 -150H92L-150 92ZM-150 108L108 -150H122L-150 122Z',m.campo[2])):'';
  const cornetta='M-67 -18C-70 -34 -57 -41 -40 -41H40C57 -41 70 -34 67 -18C66 -13 62 -11 57 -11H40C33 -11 30 -14 29 -18.5C28 -23.5 23 -26 17 -26H-17C-23 -26 -28 -23.5 -29 -18.5C-30 -14 -33 -11 -40 -11H-57C-62 -11 -66 -13 -67 -18Z',
    corpo='M-30 -30H30C36 -30 38 -25 39 -19C42 -1 54 8 63 21C68 30 64 35.5 56 35.5H-56C-64 35.5 -68 30 -63 21C-54 8 -42 -1 -39 -19C-38 -25 -36 -30 -30 -30Z',piedi=rr(-52,28,23,14.4,5)+rr(29,28,23,14.4,5);
  const cx=0,cy=7,rd=26.5,giroBuchi=(r,dx=0)=>R(10,i=>{const a=(60-30*i)*Math.PI/180;return el(cx+Math.sin(a)*18.2+dx,cy-Math.cos(a)*18.2+dx,r)});
  // il filo a molla: un cordone scuro ad arco, con le spire chiare messe di traverso a distanza uguale
  const filo='M-55 -13A17.5 19 0 0 0 -55 25',spire=Array.from({length:10},(_,i)=>{const t=(-74+i*17)*Math.PI/180,x=-55-17.5*Math.cos(t),y=6+19*Math.sin(t),a=t-.5,c=Math.cos(a)*3.5,q=-Math.sin(a)*3.5;return`M${u(x-c)} ${u(y-q)}L${u(x+c)} ${u(y+q)}`}).join('');
  return fondo+scanalatura(m,-SCAN)+scanalatura(m0,SCAN)+sulFianco(uscita(m0,-SCAN),uscita(m0,SCAN))+
    alta(m0,k=>p(dritta(0,-60.6,'GETTONE',20,1.1)+dritta(0,77.6,'8612',24,.8),k),1,mesci(m0.ril[0],m0.ril[2],.75))+
    // drin drin
    [[2,2,m.ombraCampo],[0,0,m.ril[0]]].map(([dx,dy,k])=>`<path d="${[-1,1].map(s=>[[73,10.5],[79.8,7]].map(([x,h])=>`M${u(s*x)} ${u(-26-h)}Q${u(s*(x+4.6))} -26 ${u(s*x)} ${u(-26+h)}`).join('')).join('')}" transform="translate(${dx} ${dy})" fill="none" stroke="${k}" stroke-width="3.6" stroke-linecap="round"/>`).join('')+
    // il filo a molla, i piedini, il corpo
    `<path d="M-63.2 -10.8A17.5 19 0 0 0 -55 25" transform="translate(2.4 2.6)" fill="none" stroke="${m.ombraCampo}" stroke-width="10.4"/>`+`<path d="${filo}" fill="none" stroke="${m.ril[1]}" stroke-width="10.4"/>`+tr(spire,m.ril[0],3.3)+
      ril(m,piedi,{dx:2.4,dy:0,luce:[2.6,1.8]})+sopra(m,corpo,piedi,{dx:3,dy:3,luce:[3.6,3.4],lampo:[-39.5,-3,2,6,24]})+solco(m,'M-57 25.6C-42 28 -34 28.800 -26 29.200M26 29.200C34 28.800 42 28 57 25.6',2.4)+
    // il disco: dieci buchi per le dita, il bottone rosso al centro e il fermo in basso a destra
    sopra(m,el(cx,cy,rd),corpo,{dx:2,dy:2.4,luce:[2.2,2.2],t:[mesci(m.ril[0],m.ril[2],.4),m.ril[1],m.ril[2]]})+p(giroBuchi(4.3),m.campo[1])+p(giroBuchi(3.6,.5),m.campo[0])+
    sopra(m,el(cx,cy,10),el(cx,cy,rd),{dx:1.4,dy:1.6,luce:[1.9,1.9],lampo:[cx-3.2,cy-3.8,3.3,1.9,-35],t:m.smaltata?SMALTI.corallo:m.ril})+
    tr('M25 25.5L16 18.5',m.ril[1],6)+tr('M24.200 24.400L15.400 17.500',m.ril[0],3.4)+
    // la cornetta appoggiata e la forcella che la tiene
    sopra(m,cornetta,corpo,{dx:3,dy:3.4,luce:[3.8,3.8],lampo:[[-52,-31.5,8,3.2,-30],[0,-37,17,1.7,0]]})+
    solco(m,'M-36.5 -37.5C-41 -32 -42 -24 -40 -17.500M36.5 -37.5C41 -32 42 -24 40 -17.500',2.4)+
    [-23,23].map(x=>sopra(m,rr(x-5,-32,10,17,4.5),cornetta+corpo,{dx:1.6,dy:1.8,luce:[2,2]})).join('')}
/* ================= la pizza da 10.000 bitcoin (22 maggio 2010) ================= */
// centro PC, raggio PR, crosta fino a PI_, tagli larghi due volte TG; la fetta numero 1 (in alto a destra) è tirata fuori di TIRA
const PC=[-10,10],PR=97,PI_=78,TIRA=34,TG=1.2,C1=[PC[0]+TIRA*Math.SQRT1_2,PC[1]-TIRA*Math.SQRT1_2],centro=i=>i===1?C1:PC;
const pol=([x,y],gradi,r)=>[x+Math.sin(gradi*Math.PI/180)*r,y-Math.cos(gradi*Math.PI/180)*r];
// un punto sul lato tagliato della fetta i, a distanza r dalla punta (v: -1 il lato di prima, 1 quello di dopo; dentro: quanto rientra nella fetta)
const taglio=(i,v,r,dentro=TG)=>{const a=(i*45+v*22.5)*Math.PI/180,[x,y]=pol(centro(i),i*45+v*22.5,r);return[x-v*Math.cos(a)*dentro,y-v*Math.sin(a)*dentro]},punta=i=>pol(centro(i),i*45,TG/.3827);
// il bordo di fuori di ogni fetta: lievitato a caso, con gli spigoli tondi dove passa il taglio
const LIEVITO=[[1,2.6,.8,2],[2.6,.8,2.4,1.2],[.6,2,2.8,.8],[2,.4,1.6,2.4],[1.4,2.6,.4,1.8],[2.2,.8,2.6,1],[.8,2,.6,2.4],[2.4,1,2.2,.6]];
const fuori=i=>[taglio(i,-1,PR-8),taglio(i,-1,PR+.4),...[-.66,-.24,.2,.64].map((t,j)=>pol(centro(i),i*45+t*22.5,PR+LIEVITO[i][j])),taglio(i,1,PR+.4),taglio(i,1,PR-8)];
const crosta=i=>morbida(fuori(i))+morbida([taglio(i,1,PI_+2.6),pol(centro(i),i*45+17,PI_-1.6),pol(centro(i),i*45+7,PI_+LIEVITO[i][0]*.5),pol(centro(i),i*45-6,PI_-LIEVITO[i][1]*.6),pol(centro(i),i*45-17,PI_-.8),taglio(i,-1,PI_+2.6)],'L')+'Z';
const pizzaForma=k=>{if(k===1)return[2,3,4,5,6,7,0].map((i,j)=>morbida(fuori(i),j?'L':'M')).join('')+linea([taglio(0,1,PI_-2),taglio(1,-1,PI_-33.4)],'L')+morbida(fuori(1),'L')+linea([taglio(1,1,PI_-33.4),taglio(2,-1,PI_-2)],'L')+'Z';
  // più piccola (il campo del rovescio, il contorno tratteggiato): un tondo dentro la crosta e, staccato, il campo della fetta
  const r=Math.min(PR-(1-k)*100,PI_-4),q=v=>[[49,7],[64,7],[76,7.5]].map(([d,i])=>taglio(1,v,d,i));
  return el(...PC,r)+chiusa([pol(C1,45,48),...q(-1),pol(C1,36,78.5),pol(C1,54,78.5),...q(1).reverse()])};
const pizza=m=>{
  const S=m.smaltata,rosso=S?SMALTI.corallo:[m.ril[1],m.orlo[3],m.orlo[0]],verde=S?SMALTI.bosco:[m.ril[2],m.ril[1],m.ril[2]],
    // la crosta è più cotta, il formaggio più chiaro: si staccano anche da lontano
    cotta=[mesci(m.orlo[0],m.orlo[1],.36),mesci(m.orlo[1],m.taglio[1],.3),m.orlo[2]],tosta=mesci(m.orlo[1],m.taglio[1],.12),cacio=S?[mesci(m.campo[0],m.campo[2],.6),m.campo[1],mesci(m.campo[2],'#ffffff',.17)]:m.campo;
  const PARI=[0,2,4,6],DISPARI=[3,5,7],unisci=(L,fn)=>L.map(fn).join('');
  const spicchio=i=>linea([punta(i),taglio(i,-1,PI_+4),pol(centro(i),i*45,PI_+7),taglio(i,1,PI_+4)])+'Z';
  // il formaggio di una fetta: pieno fino al taglio, il bordo cola sul pomodoro
  const formaggio=i=>{const c=centro(i),[p1,p2,p3,p4]=LIEVITO[i],h=66+p1;return'M'+P2(punta(i))+morbida([taglio(i,-1,60),taglio(i,-1,72+p2,2.4),pol(c,i*45-13,75.5),pol(c,i*45-8.5,h),pol(c,i*45-3.5,74+p3*.6),pol(c,i*45+4,75),pol(c,i*45+8,h+1.500-p4),pol(c,i*45+12.500,74.500),taglio(i,1,72+p4,2.6),taglio(i,1,60)],'L')+'Z'};
  const strati=(L)=>{const F=unisci(L,formaggio),G=unisci(L,spicchio);return p(G,rosso[1])+dentro(G,p(unisci(L,i=>el(centro(i)[0]+3.4,centro(i)[1]+3.6,PI_)),rosso[0]),sp(F,1.5,1.7,rosso[1]))+vol(F,cacio,{luce:[1.6,1.8]})};
  const cornice=L=>vol(unisci(L,crosta),cotta,{luce:[3.8,3.8]});
  // il vuoto lasciato dalla fetta: si vede lo spessore, con una riga di pomodoro in cima e il fondo più scuro
  const vuoto=linea([taglio(0,1,PI_+2),taglio(0,1,0),taglio(2,-1,0),taglio(2,-1,PI_+2),taglio(1,1,PI_-30),punta(1),taglio(1,-1,PI_-30)])+'Z',
    fondo=linea([taglio(1,-1,-2),taglio(1,-1,60.5),taglio(1,-1,59,-.8),taglio(1,-1,46,-3),taglio(1,-1,-2,-3)])+'Z'+linea([taglio(2,-1,0),taglio(2,-1,PR-4),taglio(2,-1,PR-1,-.4),taglio(2,-1,PI_,-3),taglio(2,-1,0,-3)])+'Z',
    riga=(i,r0,r1)=>{const A=taglio(i,1,r0),B=taglio(i,1,r1);return linea([A,B,[B[0]+2.1,B[1]+1.6],[A[0]+2.1,A[1]+1.6]])+'Z'};
  const spessore=p(vuoto,m.taglio[0])+p(fondo,m.taglio[1])+p(riga(0,0,PI_+2)+riga(1,0,PI_+2),rosso[1]);
  // il formaggio che fila: un velo dalla punta al centro e due fili per parte. A = lungo la fetta e di traverso; sin e des = lungo i due vuoti e di traverso
  const A=(a,b)=>[PC[0]+(a+b)*Math.SQRT1_2,PC[1]+(b-a)*Math.SQRT1_2],lungo=(C,g,n)=>([q,v])=>{const[x,y]=pol(C,g,q);return[x+n[0]*v,y+n[1]*v]},sin=lungo(PC,22.5,[.924,.383]),des=lungo(C1,67.5,[.383,.924]),
    fila=chiusa([[1,1],[9,4.8],[14,6.6],[19,6.2],[25,4.4],[32,3.8],[39,4.2],[45,4.8],[50,4],[50,-4],[45,-4.6],[39,-3.8],[32,-3.2],[25,-3.6],[19,-5.2],[14,-6],[9,-4.6],[1,-1]].map(q=>A(...q)))+
      chiusa([[48,-4],[49,.5],[51,3.5],[52,6.5],[50.5,9.5],[47.5,12.5],[46,17],[58,17],[56.5,12.5],[55.2,9.5],[55.6,6.5],[57,3.5],[60,.5],[61,-4]].map(sin))+
      chiusa([[67,-4],[68,.5],[69.5,3.5],[70,6.5],[69,9.5],[67,12.5],[66,17],[74.500,17],[73.500,12.500],[72.600,9.500],[72.800,6.500],[73.500,3.500],[76,.5],[77,-4]].map(sin))+
      chiusa([[18,-4],[19.500,.5],[22,3.500],[23.400,6.500],[22.600,9.500],[20,12.500],[18.500,17],[32.500,17],[30.500,12.500],[28.300,9.500],[27.600,6.500],[28.600,3.500],[31,.5],[32.500,-4]].map(des))+
      chiusa([[42,-4],[43,1],[44.600,4.500],[43.600,8.500],[46.600,12.4],[50.200,9.500],[49.400,5.500],[49.200,3],[51.500,.5],[53,-4]].map(des));
  // i salamini sono piccole monete: spessore, orlo zigrinato, dentro lo smalto rosso con le macchie, girate ognuna a modo suo
  const SAL=[[0,0,50,13.2],[93,93,52,12.6],[272,272,52,13],[317,317,50,12.4],[45,1,53,14]].map(([a,i,r,q],j)=>[...pol(centro(i),a,r),q,j*1.9]),strato=fn=>SAL.map(fn).join('');
  const salami=p(strato(([x,y,r])=>el(x+2.8,y+3,r)),cacio[1])+p(strato(([x,y,r])=>el(x+1.3,y+1.4,r)),m.ril[1])+p(strato(([x,y,r])=>el(x,y,r)),m.ril[0])+
    `<path d="${strato(([x,y,r])=>el(x,y,r-1.2))}" fill="none" stroke="${m.ril[1]}" stroke-width="1.7" stroke-dasharray="1 1.85"/>`+p(strato(([x,y,r])=>el(x,y,r*.78)),rosso[1])+p(strato(([x,y,r])=>el(x+.7,y+.8,r*.7)),rosso[0])+
    p(strato(([x,y,r,g0])=>[[0,.4,.15],[2.3,.34,.12],[4.1,.42,.17]].map(([t,d,q])=>el(x+Math.cos(t+g0)*d*r,y+Math.sin(t+g0)*d*r,q*r)).join('')),rosso[2]);
  // tre foglie di basilico al centro, dove si incontrano i tagli
  const foglia=(l,a)=>{const G=d=>g(`translate(${PC.map(u).join(' ')}) rotate(${a})`,d),d=`M0 0C${u(l*.5)} ${u(-l*.12)} ${u(l*.42)} ${u(-l*.72)} 0 ${-l}C${u(-l*.42)} ${u(-l*.72)} ${u(-l*.5)} ${u(-l*.12)} 0 0Z`;return[g('translate(2.6 2.9)',G(p(d,cacio[1]))),G(p(d,verde[1])+p(`M0 0C${u(-l*.5)} ${u(-l*.12)} ${u(-l*.42)} ${u(-l*.72)} 0 ${-l}Z`,verde[0])+tr(`M0 ${u(-l*.1)}V${u(-l*.78)}`,verde[2],1.8))]};
  const basilico=[[25,-124],[26,-68],[24,-14]].map(q=>foglia(...q));
  const arco=(i,a,b,r)=>{const P=pol(centro(i),i*45+a,r),Q=pol(centro(i),i*45+b,r);return`M${P2(P)}A${r} ${r} 0 0 1 ${P2(Q)}`};
  const numero=inGiro('10.000',53,35.5,180,{sotto:true,aria:1.05,c:PC}),sotto=piena(numero),salsa=(dx,dy,k,w=9)=>`<path d="${sotto}" transform="translate(${dx} ${dy})" fill="${k}" stroke="${k}" stroke-width="${w}" stroke-linejoin="round"/>`;
  // le bruciacchiature del forno e le bolle della crosta
  const macchie=[[2,-9,88,5.4,2.4],[2,4,90,3.2,1.7],[3,8,88.500,6,2.6],[4,-10,88,4.6,2.2],[4,9,90,6.4,2.6],[5,-3,91,5.4,2.4],[6,13,90,3,2],[1,12,89,3.4,2.2],[0,15,89,2.4,2]].map(([i,t,r,a,b])=>ellG(...pol(centro(i),i*45+t,r),a,b,i*45+t)).join(''),
    bolla=(i,t,r,a,b,seme)=>{const[x,y]=pol(centro(i),i*45+t,r),d=storto(x,y,a,b,seme,.06);return sp(d,1.5,1.8,cotta[1])+p(d,cotta[0])+ell([x-a*.35,y-b*.42,2.6,1.4,-32],m.orlo[2])};
  return tr([3,4,5,6,7,8].map(i=>`M${P2(PC)}L${P2(pol(PC,i*45-22.5,PR-7.4))}`).join(''),m.taglio[1],3.6)+
    strati(PARI)+strati(DISPARI)+cornice(PARI)+cornice(DISPARI)+
    (S?dentro(unisci([5,6,7,0],formaggio),p('M-150 47L57 -160H80L-150 70ZM-150 86L96 -160H106L-150 96Z',cacio[2])):'')+
    sulFianco(spessore)+dentro(pizzaForma(1),spessore)+
    strati([1])+dentro(vuoto,sp(fila,1.6,2.200,m.taglio[1]))+p(fila,cacio[0])+cornice([1])+
    p(macchie,tosta)+bolla(3,-10,86.500,7.600,6.200,1)+bolla(5,10,88.500,7,6,2)+bolla(1,-11,89.500,5.600,5,3)+
    tr(arco(7,-14,-2,90)+arco(7,4,7,90)+arco(6,-14,8,90)+arco(0,-14,2,91)+arco(0,8,10,91)+arco(1,-3.500,8,91),m.orlo[2],3.6)+
    salami+basilico.map(q=>q[0]).join('')+basilico.map(q=>q[1]).join('')+
    salsa(1.7,2,rosso[1])+salsa(0,0,rosso[0])+sp(numero,1.4,1.5,rosso[1])+p(numero,m.ril[2])};
/* ================= la lastra da 10 daleri (Svezia, 1644) ================= */
// un rettangolo di rame tagliato storto: angoli stondati, uno rotto, una tacca sotto
const LC=[0,-5],BORDO=[[-108,-70],[-104,-79],[-92.5,-80.500],[-56,-78],[-15.5,-81],[27,-77.500],[63.5,-80],[91.5,-78.500],[96,-71],[104.5,-69],[108,-58],[106,-24],[109,8],[106.5,38],[108,58],[103.5,68],[91.5,71],[54,69],[34,71.500],[30,66],[24,71],[-19.5,69],[-60,71.500],[-90.5,68.500],[-103.5,69],[-109,60],[-106.5,24],[-110,-8],[-107,-40]];
const lastraForma=k=>{const i=(1-k)*100;return chiusa(BORDO.map(([x,y])=>[LC[0]+(x-LC[0])*(1-i/109),LC[1]+(y-LC[1])*(1-i/75)]))};
const lastra=m=>{
  const S=m.smaltata,cu=S?MATERIE.rame.campo:m.campo,pozzo=S?m.campo:[mesci(cu[0],cu[1],.55),mesci(cu[1],m.orlo[3],.35),cu[0]],M2={...m,campo:pozzo,ombraCampo:pozzo[1]};
  const faccia=lastraForma(.972),alti=[[-72.5,-44],[72,-43.5]],bassi=[[-72.5,34],[72,34.5]];
  // le martellate: conche basse, appena più scure, con il ciglio in luce in basso a destra
  const colpi=(dx=0)=>[[-35,-62,14,9,1],[-7,-66,12,7.5,2],[23,-62,15,9.5,3],[-97,-4,8.5,11,4],[-64,-6,14,12,5],[57,-5,12,11,6],[87,-3,13,10.5,7],[-36,54,14,10,8],[-9,58.5,12,7,9],[18,53,14,9,10]].map(([x,y,w,h,q])=>storto(x+dx,y+dx,w,h,q,.07)).join('');
  // il verderame: piccole croste dove il rame è rotto, nell'angolo e nella tacca
  const VR=S?[mesci(SMALTI.menta[2],'#ffffff',.1),mesci(SMALTI.menta[1],SMALTI.mare[0],.12)]:[mesci(cu[0],cu[1],.3),mesci(cu[1],m.taglio[0],.35)],
    SOTTO=[[30.5,71.2,3.4],[46.5,72.5,3],[35.5,77.5,2.2]],SOPRA=[[22,67.5,6],[31,63.5,4.8],[39.5,68.5,5.4],[14,71,4],[19,59.4,1.8],[49.5,66.4,1.5],[90.5,-73.4,3.4],[96.6,-68.4,5],[102.6,-64.2,3.5],[95.4,-61.6,2.1],[104.6,-56.6,1.6],[84.4,-74.6,1.6]],
    verderame=L=>{const C=q=>L.map(([x,y,r])=>storto(x-r*.36*(1-q),y-r*.4*(1-q),r*q,r*.86*q,x,.1)).join('');return sp(C(1),1,1.1,cu[1])+p(C(1),VR[1])+p(C(.62),VR[0])};
  // i bolli della stessa misura, tutti insieme: l'ombra sulla lastra, il labbro di rame alzato dal colpo con i suoi puntini, il pozzo di smalto
  const bolli=(L,r,w,n)=>{const C=k=>L.map(([x,y])=>el(x,y,k)).join(''),fuori=C(r+w),giu=C(r),mezzo=C(r+w/2);
    return sp(fuori,2.9,3.2,cu[1])+vol(fuori,m.ril,{luce:[1.9,1.9]})+sp(giu,1.2,1.2,m.ril[2])+p(giu,pozzo[1])+dentro(giu,sp(giu,3,3.2,pozzo[0]),S?p(L.map(([x,y])=>`M${u(x-r*1.6)} ${u(y+r*.38)}L${u(x+r*.38)} ${u(y-r*1.6)}H${u(x+r*.82)}L${u(x-r*1.6)} ${u(y+r*.82)}Z`).join(''),pozzo[2]):'')+
      `<path d="${mezzo}" fill="none" stroke="${m.ril[1]}" stroke-width="3.2"/><path d="${mezzo}" fill="none" stroke="${m.ril[2]}" stroke-width="2.6" stroke-linecap="round" stroke-dasharray="0 ${f((r+w/2)*2*Math.PI/n)}"/>`};
  // le corone: due punte dietro, in ombra, tre davanti con le palle, la fascia curva con le gemme
  const corone=L=>{const T=fn=>L.map(([x,y,q])=>fn((a,b)=>`${u(x+a*q)} ${u(y+b*q)}`,(a,b,r)=>el(x+a*q,y+b*q,r*q))).join(''),
      dietro=T((P,c)=>`M${P(-12,4)}L${P(-7.8,-8)}L${P(-3,2)}ZM${P(3,2)}L${P(7.8,-8)}L${P(12,4)}Z`+c(-7.8,-9,2.1)+c(7.8,-9,2.1)),
      corpo=T(P=>`M${P(-12.6,9)}L${P(-15.8,-6.5)}Q${P(-11,-2.5)} ${P(-7.8,.6)}Q${P(-2.6,-4)} ${P(0,-12)}Q${P(2.6,-4)} ${P(7.8,.6)}Q${P(11,-2.5)} ${P(15.8,-6.5)}L${P(12.6,9)}Q${P(0,13)} ${P(-12.6,9)}Z`),
      palle=T((P,c)=>c(-15.8,-8.2,3)+c(0,-14,3.7)+c(15.8,-8.2,3)),
      fascia=T(P=>`M${P(-13.6,6.4)}Q${P(0,11)} ${P(13.6,6.4)}L${P(13,12.8)}Q${P(0,17.4)} ${P(-13,12.8)}Z`),
      gemme=T((P,c)=>`M${P(0,8.7)}L${P(3.1,11.9)}L${P(0,15.1)}L${P(-3.1,11.9)}Z`+c(-7.8,11,1.7)+c(7.8,11,1.7));
    return sp(corpo+palle+fascia+dietro,1.8,2,pozzo[1])+p(dietro,m.ril[1])+vol(corpo,m.ril,{luce:[1.6,1.4]})+vol(palle,m.ril,{luce:[1.1,1.1]})+sp(fascia,0,-1.2,m.ril[1])+vol(fascia,m.ril,{luce:[1.1,1.5]})+p(gemme,S?pozzo[1]:m.ril[3])};
  const scritta=(d,q=1)=>sp(d,2*q,2.1*q,pozzo[1])+sp(d,.8*q,.9*q,m.ril[1])+p(d,m.ril[0]);
  return p(faccia,cu[0])+dentro(faccia,p('M-150 40L40 -150H92L-150 92ZM-150 108L108 -150H122L-150 122Z',cu[2])+p(colpi(1),mesci(cu[0],m.orlo[2],.42))+p(colpi(),mesci(cu[0],cu[1],.18)))+
    tr('M-93 -74.4C-79 -73.8 -68 -72.6 -56 -73.2M-45 -73.8L-37 -74.6',m.orlo[2],2.8)+
    // i segni dello scalpello sul fianco, poi il verderame
    sulFianco(tr('M-70 77.6L-56 78M-46 80.6L-40.5 80.4M85 77.6L95 77.8M115.6 -16L115.9 -4M113.6 9L114.2 15',m.taglio[1],1.8),verderame(SOTTO))+verderame(SOPRA)+
    bolli([...alti,...bassi],22.2,5.2,42)+corone([...alti.map(([x,y])=>[x,y+.4,.96]),...bassi.map(([x,y])=>[x,y-5.6,.75])])+scritta(bassi.map(([x,y])=>dritta(x-.4,y+16.2,'1644',12,.2)).join(''),.7)+
    bolli([[0,-5]],37,6.4,66)+scritta(dritta(0,-.4,'X',43)+dritta(0,17.6,'DALER',16.2,.2),.9)+ril(M2,el(-23.5,-14.6,4.2)+el(23.5,-14.6,4.2),{dx:1.8,dy:1.9,luce:[1.3,1.3]})};

/* ================= la carta da gioco che diventò soldi (Canada francese, 1685) ================= */
MATERIE.carta={orlo:['#EBD0A0','#C8A46F','#FFF3DA','#8A6436'],campo:['#F1DDB6','#CFAE78','#F9EBCD'],ril:['#FFF6E2','#D3B27E','#FFFFFF','#7A5530'],taglio:['#CFA976','#A47A49']};
// un rettangolo di cartone consumato: bordi molli, due strappetti, l'angolo in alto a destra piegato in avanti
const PIEGA=27,CARTA=[[-63,-108],[-20,-107.300],[14,-108.300],[76-PIEGA-1.500,-108],[76-PIEGA+1.500,-106.500],[74.500,-108+PIEGA-1.500],[76,-108+PIEGA+1.500],[75.300,-50],[76.200,-26],[72.500,-23.500],[76.200,-21],[75.200,30],[76,93],[74.500,107],[61,108],[22,107.200],[-10,108.200],[-13,104.500],[-16,108.300],[-61,107.700],[-74,106.500],[-76,92],[-75.200,50],[-76.300,4],[-75.200,-46],[-76,-93],[-75,-106]];
const cartaForma=k=>{const i=(1-k)*100;return chiusa(CARTA.map(([x,y])=>[x*(1-i/76),y*(1-i/108)]))};
// la penna d'oca: un pennino largo tenuto di sbieco. Lo stesso filo (solo M e C) si ripete lungo il pennino: i pieni e i filetti vengono da soli. fn sposta i punti (inclina, scala)
const penna=(d,larga,fine,k,fn=(x,y)=>[x,y],passi=8)=>{const F=d.match(/[MC]|-?[\d.]+/g);let s='';for(let i=0;i<passi;i++){const q=(i/(passi-1)-.5)*larga,dx=q*.743,dy=-q*.669;let x=null;for(const t of F){if(t==='M'||t==='C')s+=t;else if(x===null)x=+t;else{const[a,b]=fn(x,+t);s+=(/[MC]$/.test(s)?'':' ')+u(a+dx)+' '+u(b+dy);x=null}}}
  return`<path d="${s}" fill="none" stroke="${k}" stroke-width="${fine}" stroke-linecap="round" stroke-linejoin="round"/>`};
const cuore=(x,y,q)=>{const n=v=>u(v*q),P=(a,b)=>`${u(x+a*q)} ${u(y+b*q)}`;return`M${P(0,42)}C${P(-14,28)} ${P(-46,8)} ${P(-48,-14)}C${P(-49,-34)} ${P(-34,-44)} ${P(-22,-43)}C${P(-11,-42)} ${P(-3,-35)} ${P(0,-26)}C${P(3,-35)} ${P(11,-42)} ${P(22,-43)}C${P(34,-44)} ${P(49,-34)} ${P(48,-14)}C${P(46,8)} ${P(14,28)} ${P(0,42)}Z`};
const carta=m=>{
  const S=m.smaltata,sbiadito=c=>c.map(k=>mesci(k,m.campo[0],m.stato==='MB'?.5:.3)),rosso=S?SMALTI.corallo:sbiadito(SMALTI.corallo),cera=S?[...SMALTI.vino,'#4E1426']:sbiadito([...SMALTI.vino,'#4E1426']),luceCera=S?'#D98A9E':mesci('#D98A9E',m.campo[0],.4),inchiostro=S?'#5B3A28':mesci('#5B3A28',m.campo[0],.25);
  // «4 livres» e una firma con lo svolazzo, che non è il nome di nessuno
  const valore=penna('M14 -31C10 -22 5 -14 0 -9.5C7 -10 15 -10.5 24 -12M18 -21C17.5 -12 16.5 -3 14.5 7M30 -5C36 -9 45 -21 45 -30C45 -35.5 39.5 -35.5 38 -28C36.5 -20 35.5 -12 35.5 -6C35.5 -1 38.5 1 41.5 -1C45 -3.5 48 -9 50 -14.5C49 -10 48 -6.5 48.2 -3.5C48.5 .5 51.5 1 54 -1.5C57 -4.5 58.5 -9.5 61 -13.5C62.5 -15.5 65.5 -15.5 65.8 -12C66 -8 65.5 -3 67.5 -.5C69 1.2 71 .5 72.5 -1.5C75.5 -5.5 77.5 -10.5 77 -15.5C77.5 -13 80 -12.5 83.5 -14C85 -15 85.800 -16.5 86 -18C86.5 -15 89 -14.5 93 -15.5C92.5 -11 90.800 -7 91 -3.5C91.2 .5 94.5 1 97 -1.5C99 -3.5 100.5 -5.5 102 -7.5C107 -8.5 111 -11.5 110.5 -14.5C110 -17 105.5 -16 103.5 -11C101.5 -5.5 103 .5 107.5 .3C112 0 116 -5 119 -10C120.5 -13 121.5 -15.5 122 -18C122 -13 127 -9.5 126 -4.5C125 .5 119 1.5 117 -2.5M125.5 -3.5C129 0 135 -2 140 -8.5',3.9,1.7,inchiostro,(x,y)=>[-64+.92*(x-y*.22),-50+.92*y]),
    firma=penna('M-62 72C-54 73 -37 62 -37 52C-38 46 -46 53 -48 64C-50 75 -49 86 -42 84C-36 82 -34 73 -31 73C-28 74 -32 82 -28 82C-24 82 -23 73 -20 73C-17 74 -21 82 -17 82C-13 82 -12 73 -9 73C-6 74 -10 82 -5 82C0 81 3 72 7 63M8 90C-8 85 -42 86 -56 96C-46 99 -30 88 -19 91C-13 94 -26 102 -31 98C-32 92 -12 89 6 98',2.4,1.4,inchiostro);
  // il giglio e la sua fascia
  const giglio='M0 -14.5C4.8 -8.8 5.8 -3 2.8 4H-2.8C-5.8 -3 -4.8 -8.8 0 -14.5ZM3.4 4C4 -3 7 -8.4 11 -7.8C15.2 -7.2 15.7 -.8 11.4 .7C12 -2 10 -3.5 8.5 -2C6.8 -.5 6.6 1.5 6.6 4ZM-3.4 4C-4 -3 -7 -8.4 -11 -7.8C-15.2 -7.2 -15.7 -.8 -11.4 .7C-12 -2 -10 -3.5 -8.5 -2C-6.8 -.5 -6.6 1.5 -6.6 4ZM-2.1 6H2.1C2.7 9.5 1.6 11.8 0 14.6C-1.6 11.8 -2.7 9.5 -2.1 6ZM3.4 6H6.6C7.2 9 9 10.2 10.800 9.5C9.8 13 4.5 12.4 3.4 6ZM-3.4 6H-6.6C-7.2 9 -9 10.2 -10.800 9.5C-9.8 13 -4.5 12.4 -3.4 6Z',fasciaG=rr(-8,3.1,16,4,1.8);
  // la ceralacca: una pozza tonda e storta, una colatura lunga, una goccia caduta accanto
  const goccia=chiusa([[40,38.5],[50,38],[56,42.5],[65,45],[69.5,53],[69,61],[73,69],[70,78],[63.5,83],[61.5,89],[62.5,95],[63.5,103],[58,108],[52,105.5],[51.5,98.5],[50.5,94.5],[43,97],[35,98.5],[28,94],[19.5,93],[14.5,86.5],[14.5,79],[9.5,72],[11,62],[15,56.5],[17,48],[24.5,43.5],[32,42.5]]),caduta=el(22,99,3);
  const lembo=`M${76-PIEGA-.4} -109L${76-PIEGA-1} ${-108+PIEGA-4.5}Q${76-PIEGA-1} ${-108+PIEGA+1} ${76-PIEGA+5} ${-108+PIEGA+1}L77 ${-108+PIEGA+.6}Z`;
  // le macchie del tempo lungo i bordi, le fibre della carta, la piega nell'angolo
  const eta=chiusa([[-80,-6],[-68,-3],[-61,6],[-65,18],[-58,28],[-63,42],[-80,48]])+chiusa([[80,-34],[67,-30],[62,-19],[66,-10],[60,0],[63,14],[80,20]])+chiusa([[-36,-112],[-31,-98],[-17,-93.5],[-6,-97],[5,-91],[18,-95],[24,-112]]);
  return dentro(cartaForma(.958),p(eta,m.orlo[1],.3)+tr('M-58 -101l4 -1.5M40 -98l2 3.5M69 34l-2 4M-68 60l3 3',m.campo[1],1.3))+dentro(cartaForma(1),p('M-80 81L-47 113H-80Z',m.orlo[1],.32)+tr('M-79 81L-48 112',m.orlo[1],1.500)+tr('M-79 79L-46 112',m.campo[2],1.5))+
    dentro(cartaForma(1),sp(lembo,2,2.8,m.campo[1])+vol(lembo,m.ril,{luce:[1.4,2.2]}))+
    sp(cuore(0,12,1.1),3.8,2.9,m.campo[1])+vol(cuore(0,12,1.1),rosso,{luce:[4.6,3.6],lampo:[[-29,-17,10.5,6.2,-42],[-41,0,3,4.8,10]],poi:p(el(-3,-24,15),rosso[0])})+
    // il valore, con il puntino della i e qualche schizzo della penna
    valore+p(el(-3.5,-74.5,2.4)+el(-46.5,-86.5,1.7)+el(-51,-90.500,.9)+el(-42,-91,.8),inchiostro)+
    firma+
    sp(caduta,1.3,1.5,m.campo[1])+vol(caduta,cera,{luce:[1.1,1.1]})+sulFianco(sp(goccia,2.8,3,m.taglio[1]))+dentro(cartaForma(.958),sp(goccia,2.8,3,m.campo[1]))+vol(goccia,cera,{luce:[2.6,2.6]})+p(el(41,69,20.5),cera[1])+dentro(el(41,69,20.5),p(el(43,71.2,20.5),mesci(cera[0],cera[1],.35)))+tr('M17.5 58A25 25 0 0 1 31 45',luceCera,3)+p(el(37.5,42.8,1.6),luceCera)+
    g('translate(41 69) scale(1.12)',sp(giglio+fasciaG,1.3,1.4,cera[3])+p(giglio,luceCera)+sp(fasciaG,.5,1,cera[1])+p(fasciaG,luceCera))};

export const M={
  pizza:{id:'pizza',nome:'La pizza da 10.000 bitcoin',forma:pizzaForma,materia:'oro',smalto:'sole',orlo:18,taglio:'liscio',spesso:[13,10],lucido:false,scalaAnello:.87,stelle:[[-70,-66,16],[107,-98,8]],figura:pizza},
  gettone:{id:'gettone',nome:'Il gettone del telefono',forma:FORME.tonda,materia:'bronzo',smalto:'menta',orlo:8,taglio:'liscio',stelle:[[-73,-66,15],[74,-88,8]],lucido:`M${f(-Math.sin(.86)*96)} ${f(-Math.cos(.86)*96)}A96 96 0 0 1 ${f(-Math.sin(.34)*96)} ${f(-Math.cos(.34)*96)}`,figura:gettone},
  lastra:{id:'lastra',nome:'La moneta da 20 chili',forma:lastraForma,materia:'rame',smalto:'mare',orlo:3,taglio:'liscio',spesso:[16,14],lucido:false,scalaAnello:.74,ombraTerra:[10,86,106,8],stelle:[[-100,-82,15],[104,-93,8]],figura:lastra},
  carta:{id:'carta',nome:'La carta da gioco che diventò soldi',forma:cartaForma,materia:'carta',smalto:'crema',orlo:4,taglio:'liscio',spesso:[8,8],lucido:false,campoLibero:true,scalaAnello:.78,ombraTerra:[8,115,76,7],stelle:[[-86,-100,14],[98,-86,8]],figura:carta},
};
