// La matriosca di Rally: un prezzo che dentro ha un dividendo e un altro prezzo. Quattro figure con gli stessi pezzi:
//   matrioska  si apre un tocco alla volta, insieme alla spiegazione (ha il metodo «vai»)
//   anni       la stessa cosa con un cursore: dopo n anni quanto pesano i dividendi e quanto la vendita
//   uguaglianza la riga di una dimostrazione, disegnata: A=o+B
//   tempo      la linea del tempo di un compito: che cosa arriva, e quando
// L'altezza è il valore di oggi, con la stessa scala per bambole e monete: la testa tocca sempre la stessa riga, perché il totale non cambia.
import {T,vol,p,tr,ell,g,dentro,el,rr,moneta,fresco,f as n} from './mano.js';
import {piano,K} from './materia.js';
import {calcola,fmt,riempi} from './conti.js';

/* ---- la bambola: alta 200, i piedi in (0,0) */
const D='M0 -200C34 -200 54 -178 54 -148C54 -128 74 -106 74 -62C74 -22 60 0 30 0H-30C-60 0 -74 -22 -74 -62C-74 -106 -54 -128 -54 -148C-54 -178 -34 -200 0 -200Z';
const SU='M-99 -225H99V-98Q0 -78 -99 -98Z',GIU='M-99 -98Q0 -78 99 -98V30H-99Z';
// ogni prezzo ha la sua bambola, e nelle formule il suo colore: oggi corallo (E), tra un anno viola (C), tra due blu (A)
const VESTI=['corallo','viola','mare','menta','rosa','verde'],CHI={A:'corallo',B:'viola',C:'mare'};
// il muso di Rally dipinto sulla bambola: gli stessi tratti del suo disegno
const specchio=x=>x+g('translate(160 0) scale(-1 1)',x);
const MUSO=g('translate(0 -145) scale(.71) translate(-80 -55)',
  specchio(vol('M43 47C33 39 17 40 8 50.5C17 60.5 33 59.5 44 55Z','arancio',{luce:[25,47.5,18,6.5]})+p('M39 49.5C31 44.6 20.5 45.4 14 50.6C21 55.4 31 55.4 39 53Z','#FFA898')+
    vol('M51 31C40 32 27 28.5 20.5 18.5C16.4 12 17 4.6 21.2 1.2C24 9.4 30.4 15.4 38.4 18.2C44.4 20.3 50.6 21.4 57 22.4Z','avorio',{luce:[37,19,21,5.8,27]})),
  vol('M80 16C111 16 129 34 129 58C129 80 111 95 80 95C49 95 31 80 31 58C31 34 49 16 80 16Z','arancio',{luce:[73,51,51,40],lampo:[58,31,17,7.5,-22]}),
  p('M65 25C61 17 65 8.5 71.5 8C70.8 12 73.4 14.4 76 12.6C76 6.4 82 3 87.6 6C84.6 9 86.4 12.2 89.4 12.4C92.4 9.2 97.6 10.6 98.4 14.6C96.6 20.4 92.4 24.2 86 25.4C79 22.6 71.6 22.6 65 25Z','#C06C12'),
  [63,97].map(x=>p(el(x,46,12,13.4),'#fff')+ell([x+1,46.8,7.8],'#4A2A15')+ell([x+1.4,47.2,5.4],'#1A0F08')+ell([x+3.7,43.8,2.9],'#fff')+ell([x-1.5,49.5,1.3],'#fff')).join(''),
  tr('M53 25Q62 18.5 72 23.5M88 23.5Q98 18.5 107 25','#A9570C',4.4),ell([45,72,7.5,4.2],'#FF8A73',.55),ell([115,72,7.5,4.2],'#FF8A73',.55),
  vol('M80 58C99 58 111 66 111 77C111 89 98 96 80 96C62 96 49 89 49 77C49 66 61 58 80 58Z',['#FFD7A6','#EDB37E','#FFEBCB'],{luce:[77,73,30,16],lampo:[70,63.5,15,3.4]}),
  ell([70.4,73,4.4,5.2],'#7A3418'),ell([89.6,73,4.4,5.2],'#7A3418'),tr('M75 79.5A5 5 0 1 0 85 79.5','#E3B02F',3),tr('M67 87Q80 97 93 87','#5C1A0E',2.6));
const FIOCCO=vol('M-3 -107C-10 -115 -20 -117 -25 -113C-28 -108 -28 -102 -25 -98C-20 -95 -10 -98 -3 -104Z','oro',{luce:[1.5,2]})+vol('M3 -107C10 -115 20 -117 25 -113C28 -108 28 -102 25 -98C20 -95 10 -98 3 -104Z','oro',{luce:[1.5,2]})+vol(rr(-6,-112,12,13,5),'oro',{luce:[1.8,2]});
const vestito=(t,poi='')=>vol(D,t,{luce:[9,7],lampo:[-37,-168,5,13,30],poi});
// la cintura, dove si apre, e il cartellino su cui si scrive il prezzo
const grembiule=t=>p('M-99 -98Q0 -78 99 -98V-92Q0 -72 -99 -92Z',T[t][3],.5)+vol(rr(-52,-74,104,56,17),'crema',{luce:[3,3]})+p('M-99 -11Q0 1 99 -11V30H-99Z',T[t][1]);
const testa=t=>dentro(SU,vestito(t))+FIOCCO+MUSO,corpo=t=>dentro(GIU,vestito(t,grembiule(t)));
// aperta, il corpo è una ciotola: si vede il bordo e il vuoto dentro
const bordo=t=>ell([0,-97,68,11],T[t][3])+ell([0,-94.5,62,7.5],T[t][1]);
export const bambola=t=>corpo(t)+testa(t);
// in piccolo la faccia resta, il resto si semplifica
const inMini=(t,s,x,y,scritta='')=>g(`translate(${n(x)} ${n(y)}) scale(${n(s)})`,bambola(t))+(scritta?`<text x="${n(x)}" y="${n(y-46*s+5.5)}" text-anchor="middle" stroke="none" style="font-size:16px;font-weight:800">${scritta}</text>`:'');

/* ---- la pila: una moneta di taglio per ogni dividendo, spessa quanto vale oggi. Restituisce il disegno e dove arriva */
const pila=(x,terra,V,w=100)=>{let y=terra,b='';V.forEach((s,i)=>{const q=(i*37%7-3)*.5,a=x-w/2+q,h=Math.max(.6,s);y-=s;
  b+=h<2.6?p(rr(a,y,w,h,h/2),i%2?'#E9A926':'#FFCF3F'):p(rr(a,y,w,h,Math.min(h/2,5)),'#DE9A1E')+p(rr(a,y,w*.95,h*.74,Math.min(h*.37,4)),'#FFCF3F')+(h>4.4?tr(`M${n(a+w*.1)} ${n(y+h*.32)}h${n(w*.16)}`,'#FFF0A6',Math.min(2.4,h*.3))+tr([.42,.56,.7,.84].map(k=>`M${n(a+w*k)} ${n(y+h*.4)}v${n(h*.2)}`).join(''),'#B0700E',1.4,.6):'')});return[b,y]};

const M='text-anchor="middle"',tx=(x,y,t,o='',s='')=>`<text x="${n(x)}" y="${n(y)}" stroke="none" ${o} style="${s}">${t}</text>`,TENUE='font-size:13px;font-weight:620;fill:#4b5670',FORTE='font-size:17px;font-weight:800';
const euro=v=>fmt(v,Math.abs(v-Math.round(v))<.004?'e0':'e2'),esatto=v=>Math.abs(v*100-Math.round(v*100))>.02?fmt(v,'n3')+'\u00a0€':euro(v); // il terzo decimale solo dove serve a rifare il conto (0,504 €)
const tra=t=>t===1?'tra 1 anno':`tra ${t} anni`;

/* ---- 1. la storia: f={D,r,g}. Stati: 0 chiusa; poi due per ogni apertura: 1a (che cosa c'è dentro, con la sua data) e 1b (portato a oggi) */
export function matrioska(f,c,h){
  const W=330,G=206,ALTA=164,X=165,H=G+13,D1=f.D,P0=D1/(f.r-f.g),U=ALTA/P0,Q=1+f.r,GEN=f.n??4;
  const div=t=>D1*(1+f.g)**(t-1),prezzo=t=>P0*(1+f.g)**t,oggi=(v,t)=>v/Q**t,alto=k=>oggi(prezzo(k),k)*U,base=k=>G-Array.from({length:k},(_,i)=>oggi(div(i+1),i+1)*U).reduce((a,b)=>a+b,0),somma=k=>Array.from({length:k},(_,i)=>oggi(div(i+1),i+1)).reduce((a,b)=>a+b,0);
  const calma=typeof matchMedia==='function'&&matchMedia('(prefers-reduced-motion:reduce)').matches;
  const e=h('div',{class:'matr'}),gen=Array.from({length:GEN+1},(_,k)=>k);
  // si disegna una volta sola: poi si muovono i pezzi. Le bambole di dentro stanno davanti ai gusci di quelle di fuori
  e.innerHTML=fresco(`<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${f.lab??'Una matriosca: dentro ogni prezzo ci sono un dividendo e un prezzo più piccolo'}">`+
    `<path class="riga" d="M10 ${G-ALTA}H${W-10}" stroke="#8d93bd" stroke-width="1.8" stroke-dasharray="1 6" stroke-linecap="round" fill="none"/>`+tx(W-8,G-ALTA-7,'in tutto '+euro(P0),'class="tot" text-anchor="end"','font-size:14px;font-weight:760')+piano(48,W-48,G)+
    gen.map(k=>k?`<g class="mon${k}">${pila(0,0,[oggi(div(k),k)*U])[0]}</g>`:'').join('')+
    gen.map(k=>`<g class="gu${k}"><g class="bo">${bordo(VESTI[k%6])}</g><g class="co">${corpo(VESTI[k%6])}</g><g class="te">${testa(VESTI[k%6])}</g></g>`).join('')+
    `<g class="disco">${moneta(0,0,23)}</g>`+
    `<g class="et et-p">${tx(0,-5,'',M+' class="q"','font-size:13px;font-weight:640;fill:#5b5470')+tx(0,13,'',M+' class="v"',FORTE)}</g>`+
    `<g class="et et-d">${tx(0,40,'',M+' class="v"',FORTE)+tx(0,55,'',M+' class="q"','font-size:13px;font-weight:640;fill:#5b5470')}</g>`+
    `<g class="et et-s">${tx(0,-17,'',' class="q"',TENUE)+tx(0,0,'',' class="v"',FORTE)}</g></svg>`);
  const uno=q=>e.querySelector(q),guscio=gen.map(k=>({g:uno('.gu'+k),bo:uno(`.gu${k}>.bo`),co:uno(`.gu${k}>.co`),te:uno(`.gu${k}>.te`)})),mon=gen.map(k=>k&&uno('.mon'+k)),disco=uno('.disco'),P=uno('.et-p'),DD=uno('.et-d'),SO=uno('.et-s'),riga=uno('.riga');
  const poni=(x,t,a=1)=>{x.setAttribute('transform',t);x.setAttribute('opacity',a);x.style.display=a<=.004?'none':''},scrivi=(x,q,v)=>{x.querySelector('.q').textContent=q;x.querySelector('.v').textContent=v};
  const lin=(a,b,t)=>a+(b-a)*t,tra01=(t,a,b)=>Math.max(0,Math.min(1,(t-a)/(b-a))),dolce=t=>t<.5?4*t**3:1-(-2*t+2)**3/2,fuori=t=>1-(1-t)**3,molla=t=>t>=1?1:1-Math.exp(-6.5*t)*Math.cos(9*t);
  let stato=0,giro=0;
  /* una scena a metà strada: k aperture già fatte e portate a oggi; m=1 si sta aprendo la bambola k (t da 0 a 1); m=2 si porta a oggi quello che ne è uscito */
  const quadro=(k,m,t)=>{
    const dolls=k+(m?1:0),vecchia=m?k:-1;
    gen.forEach(j=>{if(j)poni(mon[j],`translate(${X} ${n(base(j-1))})`,j<=k?1:0)});
    // la bambola che resta: ferma sulla pila, o saltella quando sotto le entra la moneta
    const salto=m===2?tra01(t,.3,.86):0,atterra=m===2?tra01(t,.86,1):0,da=base(k),a=m===2?base(k+1):da,y=m===2?lin(da,a,dolce(salto))-Math.sin(Math.PI*salto)*34:da,sch=atterra?Math.sin(Math.PI*atterra)*.045:0;
    guscio.forEach((q,j)=>{
      if(j===dolls){const s=alto(j)/200,nasce=m===1?tra01(t,.12,.2):1,bal=m===1?Math.sin(Math.PI*tra01(t,.2,.6))*.05:0;
        poni(q.g,`translate(${X} ${n(y)}) scale(${n(s*(1+sch*.6-bal*.4))} ${n(s*(1-sch+bal))})`,nasce);poni(q.bo,'',0);poni(q.co,'');poni(q.te,'');return}
      if(j===vecchia){const s=alto(j)/200,v=m===1?tra01(t,0,.18):1,w=m===1?dolce(tra01(t,.16,.72)):1,via=m===2?tra01(t,.05,.42):0,trema=m===1?Math.sin(v*Math.PI*5)*3*(1-v):0,z=lin(1,.74,w);
        // il guscio si apre: il corpo scivola a sinistra, la testa vola su e si appoggia di sbieco
        poni(q.g,`translate(${n(lin(X,53,w)-via*46)} ${n(lin(da,G,w))}) rotate(${n(trema)}) scale(${n(s*z)})`,1-via);
        poni(q.bo,'',m===1&&w<.02?0:1);poni(q.co,'');const su=Math.sin(Math.PI*w)*70;poni(q.te,`translate(${n(-14*w)} ${n(-su-30*w)}) rotate(${n(-17*w)} 0 -98)`);return}
      poni(q.g,'',0)});
    // la moneta: esce dalla bambola, fa un arco a destra; poi torna, si corica e finisce sotto
    if(m){const xd=285,yd=G-92,s=m===1?fuori(tra01(t,.34,.86)):1;let x,yy,r=1,sy=1,al=1;
      if(m===1){x=lin(X,xd,s);yy=lin(da-alto(k)*.5,yd,s)-Math.sin(Math.PI*s)*46;al=tra01(t,.32,.4);r=lin(.5,1,s)}
      else{const q=dolce(tra01(t,.3,.82));x=lin(xd,X,q);yy=lin(yd,base(k)-3,q)-Math.sin(Math.PI*q)*12;sy=lin(1,.16,tra01(q,.45,1));r=lin(1,2.1,tra01(q,.45,1));al=1-tra01(t,.84,.9)}
      poni(disco,`translate(${n(x)} ${n(yy)}) scale(${n(r)} ${n(r*sy)}) rotate(${n((1-s)*-200)})`,al);if(m===2&&t>.84)poni(mon[k+1],`translate(${X} ${n(base(k))})`,tra01(t,.84,.9))}else poni(disco,'',0);
    /* i cartellini. Il prezzo sta sulla bambola; quando si porta a oggi il cartellino gira e cambia data */
    const anno=k+1,gira=m===2?tra01(t,0,.3):0,dopo=m===1||m===2&&gira<.5,fl=m===2?Math.abs(1-2*gira):1,S=alto(dolls)/200,yc=y-46*S;
    const nuovo=m===1?tra01(t,.2,.45):1,vecchio=m===1&&t<.16;
    if(vecchio){scrivi(P,'oggi',euro(oggi(prezzo(k),k)));poni(P,`translate(${X} ${n(da-46*alto(k)/200)})`,1)}
    else{scrivi(P,dopo?tra(anno):'oggi',dopo?euro(prezzo(anno)):euro(oggi(prezzo(dolls),dolls)));poni(P,`translate(${X} ${n(yc)}) scale(1 ${n(fl)})`,nuovo)}
    if(m){scrivi(DD,dopo?tra(anno):'oggi',dopo?esatto(div(anno)):euro(oggi(div(anno),anno)));const q=m===2?tra01(t,.32,.44):0;poni(DD,`translate(285 ${G-92}) scale(1 ${n(fl)})`,m===1?tra01(t,.7,.95):1-q)}else poni(DD,'',0);
    const quanti=m===2&&t>.86?k+1:k;if(quanti){scrivi(SO,quanti===1?'il dividendo':`${quanti} dividendi`,euro(somma(quanti)));poni(SO,`translate(${X+58} ${G-3})`,m===2&&quanti>k?tra01(t,.88,1):1)}else poni(SO,'',0);
    riga.setAttribute('stroke-width',n(1.8+(atterra?Math.sin(Math.PI*atterra)*2.4:0)))};
  // da uno stato al prossimo c'è un movimento solo. Chi va più lontano, o indietro, arriva e basta
  const fermo=s=>s?s%2?quadro((s-1)/2,1,1):quadro(s/2,0,0):quadro(0,0,0);
  const vai=(s,subito)=>{cancelAnimationFrame(giro);const da=stato;stato=s;if(subito||calma||s<=da){fermo(s);return 0}
    const tratti=[];for(let q=da+1;q<=s;q++)tratti.push(q);const durata=tratti.length>1?620:0;let i=0,t0;
    const passo=t=>{t0??=t;const q=tratti[i],m=q%2?1:2,k=m===1?(q-1)/2:q/2-1,d=durata||(m===1?1250:1350),x=Math.min(1,(t-t0)/d);quadro(k,m,x);if(x<1)return void(giro=requestAnimationFrame(passo));if(++i<tratti.length){t0=undefined;giro=requestAnimationFrame(passo)}else fermo(s)};giro=requestAnimationFrame(passo);return tratti.length>1?tratti.length*durata:s%2?1250:1350};
  fermo(0);e.vai=vai;e.quadro=quadro;return e}

/* ---- 2. gli anni: f={D,r,g,n}. n è il conto del cursore. A sinistra la colonna, a destra i due cartellini */
export function anni(f,c){
  const n0=Math.round(calcola(f.n??'n',c)),W=330,G=196,ALTA=164,X=108,P0=f.D/(f.r-f.g),U=ALTA/P0,V=Array.from({length:n0},(_,i)=>f.D*(1+f.g)**i/(1+f.r)**(i+1)),di=V.reduce((a,b)=>a+b,0),re=P0-di;
  const [mucchio,y]=pila(X,G,V.map(v=>v*U)),s=Math.max(.035,re*U/200),giu=(G+y)/2,su=y-re*U/2;
  // i due cartellini non si coprono mai, nemmeno quando uno dei due pezzi è sottile
  let a=Math.max(G-ALTA+29,Math.min(G-24,su)),b=Math.max(G-ALTA+29,Math.min(G-20,giu));if(b-a<50){const m=(a+b)/2,k=Math.max(G-ALTA+29,Math.min(G-70,m-25));a=k;b=k+50}
  const carta=(yy,k,t,v,q)=>`<path d="M${X+60} ${n(q)}H${X+76}L${X+88} ${n(yy)}" stroke="${k[1]}" stroke-width="2.4" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`+vol(rr(X+88,yy-22,124,44,13),k,{luce:[2.5,2.5]})+tx(X+99,yy-5,t,'','font-size:13px;font-weight:660;fill:#2c3557')+tx(X+99,yy+13,v,'','font-size:17px;font-weight:800');
  return fresco(`<svg viewBox="0 0 ${W} ${G+11}" role="img" aria-label="Se rivendi ${tra(n0)}: dividendi ${euro(di)}, vendita ${euro(re)}, in tutto ${euro(P0)}">`+`<path d="M10 ${G-ALTA}H${W-10}" stroke="#8d93bd" stroke-width="1.8" stroke-dasharray="1 6" stroke-linecap="round" fill="none"/>`+tx(W-8,G-ALTA-7,'in tutto '+euro(P0),'text-anchor="end"','font-size:14px;font-weight:760')+
    piano(36,X+72,G)+mucchio+g(`translate(${X} ${n(y)}) scale(${n(s*1e3)/1e3})`,bambola(n0===1?'viola':'mare'))+carta(a,n0===1?['#D9CAFF','#A98EF3','#fff']:['#BADCFF','#7DBBFB','#fff'],'la vendita',euro(re),su)+carta(b,['#FFE584','#F0B93A','#fff'],n0===1?'il dividendo':'i dividendi',euro(di),giu)+(s>.42?tx(X,y-46*s+5.5,n0===1?'1 anno':n0+' anni',M,`font-size:${n(Math.min(16,22*s))}px;font-weight:780`):'')+'</svg>')}

/* ---- 3. una riga di dimostrazione, disegnata. A, B, C: il prezzo di oggi, tra un anno, tra due. o: un dividendo. *: tutta la fila dei dividendi. C>0: la bambola che sparisce */
const LETTO={A:'il prezzo di oggi',B:'il prezzo tra un anno',C:'il prezzo dopo',o:'un dividendo','*':'tutti i dividendi','=':'è fatto di','+':'più','>':'si avvicina a','0':'zero'};
export function uguaglianza(t){
  const G=56,s=.265;let x=2,b='',m=0;const segno=(q,w=20)=>{b+=tx(x+w/2,G-17,q,M,'font-size:21px;font-weight:760;fill:#5a67a0');x+=w};
  const doll=(k,q=s,scritta=1)=>{const w=150*q;b+=g(`translate(${n(x+w/2)} ${G}) scale(${n(q*1e3)/1e3})`,bambola(CHI[k]))+(scritta&&q>.2?tx(x+w/2,G-46*q+5,{A:'0',B:'1',C:t.includes('*')||t.includes('>')?'n':'2'}[k],M,'font-size:13.5px;font-weight:820'):'');x+=w};
  for(const q of t.replace(/\s/g,'')){if(q in CHI){doll(q)}else if(q==='o'){m++;b+=moneta(x+16,G-17,14.5);b+=p(el(x+15.5,G-17.5,8.2),'#FFCF3F')+tx(x+15.5,G-12.6,m+(t[0]==='B'?1:0),M,'font-size:13.5px;font-weight:820;fill:#7a4a08');x+=33}
    else if(q==='*'){const[z]=pila(x+24,G,Array.from({length:11},(_,i)=>5.4*.93**i),44);b+=z;x+=50}else if(q==='>'){for(const k of[.17,.1,.05]){x+=5;doll('C',k,0)}segno('→',30)}else if(q==='0')segno('0',18);else segno(q,q==='='?26:22)}
  return fresco(`<svg viewBox="0 0 ${Math.ceil(x+4)} ${G+4}" width="${Math.ceil(x+4)}" height="${G+4}" role="img" aria-label="${[...t].map(q=>LETTO[q]??'').join(' ')}">${b}</svg>`)}

/* ---- 4. la linea del tempo di un compito: f.date=[[quando,[[chi,scritta],…]],…], f.qui=la data della domanda. chi: o un dividendo, A B C un prezzo. La cosa da trovare è «?».
   f.arco='rende ?': tra la prima data e la seconda c'è una freccia con quella scritta sopra.  f.vuoi='{r|p}': quanto vuoi guadagnare in un anno, dove c'è posto */
export function tempo(f,c){
  const W=330,G=84,N=f.date.length,X=i=>N>1?36+i*(W-100)/(N-1)+(i&&i<N-1?-4:0):W/2;let b=piano(8,W-8,G);const s=.29;
  f.date.forEach(([quando,cose],i)=>{const x=X(i),qui=f.qui===i,q=x-((cose.length-1)*44)/2,lp=quando.length*7.2+20,xp=Math.max(lp/2+3,Math.min(W-lp/2-3,x));
    b+=`<path d="M${n(x)} ${G+5}v7" stroke="#9aa0c6" stroke-width="3" stroke-linecap="round"/>`+(qui?p(rr(xp-lp/2,G+14,lp,21,10.5),'#D9CAFF'):'')+tx(xp,G+29,quando,M,`font-size:13px;font-weight:${qui?800:660};fill:${qui?'#121b2f':'#4b5670'}`);
    if(!cose.length)b+=`<circle cx="${n(x)}" cy="${G+2}" r="5" fill="#9aa0c6" stroke="none"/>`;
    cose.forEach(([chi,t],j)=>{const xx=q+j*46-(cose.length>1?1:0),domanda=t==='?',scritta=domanda?'':riempi(t,c);
      if(chi==='o')b+=moneta(xx,G-17,16.5)+tx(xx,G-42,scritta,M,'font-size:14.5px;font-weight:800');
      else{b+=g(`translate(${n(xx)} ${G}) scale(${s})`,bambola(CHI[chi]));if(domanda)b+=vol(el(xx,14,13),'viola',{luce:[2,2]})+tx(xx,20,'?',M,'font-size:17px;font-weight:850;fill:#fff');else b+=tx(xx,G-66,scritta,M,'font-size:14.5px;font-weight:800')}})});
  if(f.vuoi){const v=f.date.findIndex(([,C])=>!C.length),mezzo=i=>(f.date[i][1].length-1)*22+24;let x=v<0?0:X(v),l=0;
    if(v<0)f.date.forEach((_,i)=>{const a=X(i)+mezzo(i),z=i<N-1?X(i+1)-mezzo(i+1):W;if(z-a>l){l=z-a;x=(a+z)/2}}); // nessuna data libera: il vuoto più largo
    const nota=(y,t)=>tx(x,G-y,t,M,'font-size:12.5px;font-weight:660;fill:#4b5670');b+=nota(45,'vuoi il')+tx(x,G-28,riempi(f.vuoi,c),M,'font-size:15.5px;font-weight:800')+nota(13,'l’anno')}
  if(f.arco){const a=X(0)+26,z=X(1)-60,m=(a+z)/2,detto=riempi(f.arco,c),la=detto.length*7.6+9;b+=`<path d="M${n(a)} ${G-34}Q${n(m)} ${G-64} ${n(z)} ${G-38}" stroke="#9C7DF0" stroke-width="4" fill="none" stroke-linecap="round"/>`+p(`M${n(z+7)} ${G-32}L${n(z-9)} ${G-34}L${n(z+1)} ${G-47}Z`,'#9C7DF0')+vol(rr(m-la/2,G-68,la,25,12.5),'viola',{luce:[2,2]})+tx(m-1,G-50.5,detto,M,'font-size:13.5px;font-weight:800;fill:#fff')}
  return fresco(`<svg viewBox="0 0 ${W} ${G+36}" role="img" aria-label="${f.date.map(([q,C])=>q+': '+(C.map(([k,t])=>(k==='o'?'dividendo ':'prezzo ')+(t==='?'?'da trovare':riempi(t,c))).join(' e ')||'niente')).join('; ')}${f.vuoi?`; vuoi il ${riempi(f.vuoi,c)} l’anno`:''}">${b}</svg>`)}
