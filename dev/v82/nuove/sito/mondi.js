// I mondi: ogni capitolo è un edificio, e dentro l'edificio la lezione cambia faccia.
// Un mondo ha uno sfondo, una cornice sotto la barra, un tavolo di lavoro, una targa per il nome nuovo,
// un cursore suo, un passaggio suo tra una schermata e l'altra e un costume per Rally.
// Palazzi, sfondi e costumi sono disegnati con la mano di Rally (mano.js): ricette che prendono i colori del capitolo.
import {MAPPA} from './mappa.js';
import {P as P1} from './palazzi1.js';
import {P as P2} from './palazzi2.js';
import {P as P3} from './palazzi3.js';
import {L as L1} from './luoghi1.js';
import {L as L2} from './luoghi2.js';
import {L as L3} from './luoghi3.js';
import {C as COSTUMI} from './costumi1.js';
import {aria as luci,tinta,fresco,inPiccolo,gesso,terra,senzaUno} from './mano.js';
import {costruisci,tinteDi,TINTE} from './citta.js';
import {reso} from './oggetti.js';
const PALAZZI={...P1,...P2,...P3},LUOGHI={...L1,...L2,...L3};
export const QUI=new URL('./',import.meta.url).href;
const url=(w,h,d)=>`url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" fill="none" stroke-linejoin="round" stroke-linecap="round">${d}</svg>`)}")`;
const R=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join(''),n1=x=>+x.toFixed(1);

/* ---- un disegno che sta fermo diventa un'immagine sola. Alla vista è identico, ma per la pagina è un pezzo invece di centinaia: scorrere costa poco ---- */
const CAR={'%':'%25','#':'%23','"':'%22','<':'%3C','>':'%3E','&':'%26'};
const cifra=s=>s.replace(/<!--\w+-->/g,'').replace(/[%#"<>&]/g,c=>CAR[c]);
// d è già cifrato: così un palazzo si cifra una volta sola, anche se torna in tante immagini
const scatto=(x,y,l,a,d,attr='')=>`<img alt="" decoding="sync" ${attr} src="data:image/svg+xml,${cifra(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="${x} ${y} ${l} ${a}" width="${l}" height="${a}">`)}${d}%3C/svg%3E">`;
const foto=(x,y,l,a,d,attr)=>scatto(x,y,l,a,cifra(d),attr);

/* ---- Rally, con il costume del posto addosso ---- */
export const rally=(posa='calmo',costume,alto=100)=>`<span class="rally" style="height:${alto}px;width:${Math.round(alto*228/236)}px"><img src="${QUI}rally/${posa}.svg" alt="">${COSTUMI[costume]?foto(-34,-44,228,236,COSTUMI[costume]):''}</span>`;

/* ---- i palazzi. Il disegno poggia sulla riga y=300 con il centro in x=150; qui si porta tutto alla stessa altezza.
   È un disegno da colorare: sotto c'è quello di carta, sopra lo stesso a colori, e il pennello lo scopre dal basso, una lezione alla volta ---- */
const modelli=new Map();let pennelli=0;
// la ricetta con i colori del capitolo. In piccolo (la mappa, i manifesti) si disegna solo il necessario
const modello=(id,piccolo)=>{const k=id+(piccolo?' piccolo':'');if(!modelli.has(k)){const w=M[id],q=w?.colori??TINTE.cielo,c={muro:tinta(q.A),tetto:tinta(q.R),altro:tinta(q.c),oro:tinta(q.o)},P=PALAZZI[w?.tipo??id],fa=()=>P(c);
  if(!P)return null;const m=piccolo?inPiccolo(fa):fa(),[x,y,l,a]=m.box;modelli.set(k,{...m,x,y,l,a,k:Math.min(200/a,158/l),ogg:w?.insegna})}return modelli.get(k)};
// quanto è alto un palazzo su 200, e che cosa gli serve: c'è per ogni capitolo
export const sagoma=id=>modello(id,true);
// l'oggetto del capitolo dentro il tondo bianco della facciata
const segno=m=>{const f=m.insegna&&m.ogg&&reso(m.ogg);if(!f)return'';const[x,y,r]=m.insegna,s=r*1.62/Math.hypot(f.w,f.h);return`<image href="${f.piccolo}" x="${n1(x-f.w*s/2)}" y="${n1(y-f.h*s/2)}" width="${n1(f.w*s)}" height="${n1(f.h*s)}"/>`};
// la prima lezione deve vedersi: all'inizio il colore sale un po' di più, e la punta resta bianca fino alla prova del capitolo
const salita=q=>q<=.92?.9*(q/.92)**.82:.9+(Math.min(1,q)-.92)*1.25;
export const livello=(id,quota)=>{const m=modello(id,true),g=m.y+m.a;return quota<=0?g+12:g+3-(m.a+3)*salita(quota)};
export function dipinto(id,quota=1,{alto=170,titolo=''}={}){
  const m=modello(id,alto<=110),n='pn'+(++pennelli),o=Math.round(m.x)-70,colore=()=>fresco(m.d)+segno(m);
  return`<svg class="palazzo" viewBox="${n1(m.x)} ${n1(m.y)} ${n1(m.l)} ${n1(m.a)}" height="${Math.round(alto*m.a*m.k/200)}" role="img" aria-label="${titolo}">${m.terra?terra(...m.terra):''}${quota>=1?colore():`${fresco(gesso(m.d))}<g opacity=".38">${segno(m)}</g>${quota>0||alto>110?`<clipPath id="${n}"><path class="pennello" transform="translate(0 ${n1(livello(id,quota))})" d="M${o} 0${'q13-15 26 0t26 0'.repeat(Math.ceil((m.l+200)/52))}V460H${o}z"/></clipPath><g clip-path="url(#${n})">${colore()}</g>`:''}`}</svg>`}
/* lo stesso palazzo quando sta fermo: l'ombra per terra, il disegno in un'immagine, e sopra l'insegna */
const fermo=(m,id,quota,n='p')=>{const o=Math.round(m.x)-70,pieno=()=>m.pieno??=cifra(m.d);return quota>=1?pieno():(m.gesso??=cifra(gesso(m.d)))+(quota>0?cifra(`<clipPath id="${n}"><path transform="translate(0 ${n1(livello(id,quota))})" d="M${o} 0${'q13-15 26 0t26 0'.repeat(Math.ceil((m.l+200)/52))}V460H${o}z"/></clipPath><g clip-path="url(#${n})">`)+pieno()+'%3C/g%3E':'')};
const pc=(v,t)=>+(v/t*100).toFixed(2)+'%',dove=(x,y,l,a,L,A)=>`left:${pc(x,L)};top:${pc(y,A)};width:${pc(l,L)};height:${pc(a,A)}`;
// l'insegna sta fuori dal disegno, sopra: pallida finché il colore non le passa davanti. x0,y0,s = dove e quanto grande sta il palazzo nel riquadro L x A
const insegna=(m,id,quota,x0,y0,s,L,A)=>{const f=m.insegna&&m.ogg&&reso(m.ogg);if(!f)return'';const[x,y,r]=m.insegna,k=r*1.62/Math.hypot(f.w,f.h),l=f.w*k,a=f.h*k,q=quota>=1?0:(livello(id,quota)-y+a/2)/a,
  uno=e=>`<img alt="" class="insegna" src="${f.piccolo}" style="${dove(x0+(x-l/2)*s,y0+(y-a/2)*s,l*s,a*s,L,A)}${e}">`;return(q>0?uno(';opacity:.38'):'')+(q<1?uno(q>0?`;clip-path:inset(${(q*100).toFixed(1)}% 0 0)`:''):'')};
export function ritratto(id,quota=1,{alto=170,titolo=''}={}){
  const m=modello(id,alto<=110),t=m.terra;
  return`<span class="ritratto" ${titolo?`role="img" aria-label="${titolo}"`:'aria-hidden="true"'} style="--h0:${Math.round(alto*m.a*m.k/200)}px;--r:${(m.l/m.a).toFixed(4)}">${t?`<i class="terra" style="${dove(t[0]-t[2]-m.x,t[1]-t[3]-m.y,t[2]*2,t[3]*2,m.l,m.a)}"></i>`:''}${scatto(n1(m.x),n1(m.y),n1(m.l),n1(m.a),fermo(m,id,quota),'class="figurina"')}${insegna(m,id,quota,-m.x,-m.y,1,m.l,m.a)}</span>`}
// la ricetta di un palazzo in piccolo, preparata prima che serva
export const pronto=id=>{const m=modello(id,true);m.gesso??=cifra(gesso(m.d))};
/* una cartolina L x A: una fila di palazzi in un'immagine sola, con lo sfondo di w se c'è. Serve dove i palazzi sono tanti e piccoli: la mappa e i manifesti.
   file: [[id, quota, x del bordo sinistro]…]; alto: quanto è alto un palazzo; base: a che altezza dal fondo poggiano */
export function cartolina(w,L,A,file,{alto,base=9}){
  const q=Math.max(L,A),giu=Math.min(0,A*.27-q*.24);let d=w?cifra(`<g transform="translate(${n1((L-q)/2)} ${n1(A-giu-q)}) scale(${(q/1200).toFixed(4)})">${inUno(w)}</g>`):'',sopra='';
  file.forEach(([id,quota,x],i)=>{const m=modello(id,true),s=alto*m.k/200,x0=x-m.x*s,y0=A-base-(m.y+m.a)*s;d+=cifra(`<g transform="translate(${n1(x0)} ${n1(y0)}) scale(${s.toFixed(4)})">${m.terra?terra(...m.terra):''}`)+fermo(m,id,quota,'p'+i)+'%3C/g%3E';sopra+=insegna(m,id,quota,x0,y0,s,L,A)});
  return scatto(0,0,L,A,d,'class="figurina"')+sopra}
/* il colore che sale, nella strada e alla fine della lezione: gocce di vernice saltano dal bordo mentre passa. fine() quando è arrivato in cima */
export function colora(e,id,da,a,{T=1250,attesa=450,tinte=[],fine}={}){
  const pen=e.querySelector('.pennello'),svg=e.querySelector('svg');if(!pen||!svg)return fine?.();
  const A=livello(id,da),Z=livello(id,a),b=svg.viewBox.baseVal,sale=x=>1-(1-x)**3,g=document.createElement('span'),n=11,K=[...tinte,'#ffcf3f','#62dbaf','#ff7f68','#7dbbfb','#ff9dc0'];
  g.className='gocce';g.ariaHidden='true';g.innerHTML=Array.from({length:n},(_,i)=>{const x=(i+.5)/n*.86,y=(A+(Z-A)*sale(x)-b.y)/b.height*100,p=14+(i*47)%73;return`<i style="--x:${p}%;--y:${Math.max(0,Math.min(98,y)).toFixed(1)}%;--t:${Math.round(attesa+x*T)}ms;--v:${(p-50)*.7|0}px;--s:${-(34+(i*31)%38)}px;--g:${8+(i*5)%8}px;--k:${K[i%K.length]};--z:${tinta(K[i%K.length])[1]}"></i>`}).join('');
  svg.after(g);let t0;setTimeout(()=>g.remove(),attesa+T+900);
  const su=t=>{if(!pen.isConnected)return;t0??=t;const x=Math.max(0,Math.min(1,(t-t0-attesa)/T)),m=sale(x);pen.setAttribute('transform',`translate(${(-52*m).toFixed(1)} ${(A+(Z-A)*m).toFixed(1)})`);if(x<1)requestAnimationFrame(su);else fine?.()};requestAnimationFrame(su)}

/* ---- gli sfondi: un quadro 1200 x 1200 appoggiato in basso, fatto a strati. I pezzi di SVG stanno fermi, quelli con «moto» si muovono da soli
   (ingranaggi, onde, nuvole), ognuno al suo posto in percentuale. In piccolo è un disegno solo, fermo ---- */
const quadri=new Map(),q100=v=>+(v/12).toFixed(3)+'%';
const strati=(nome,t,notte,piccolo)=>{const k=[nome,t,piccolo?1:''].join();if(!quadri.has(k)){const fa=()=>LUOGHI[nome](luci(t,notte));quadri.set(k,piccolo?inPiccolo(fa):fa())}return quadri.get(k)};
const insieme=S=>S.map(s=>typeof s==='string'?s:`<g transform="translate(${n1(s.x)} ${n1(s.y)}) scale(${s.k??1})">${s.d}</g>`).join('');
// lo sfondo di un mondo in un pezzo solo, da mettere dentro un'altra immagine
const inUno=w=>{const n=w.paesaggio??w.id;return LUOGHI[n]?insieme(strati(n,w.colori?.t??w.css['--tinta'],!!w.notte,true)):''};
export function diorama(nome,t,notte=false,piccolo=false){
  if(!LUOGHI[nome])return'';const S=strati(nome,t,notte,piccolo);
  const quadro=specchio=>S.map(s=>{if(typeof s==='string')return foto(0,0,1200,1200,specchio?senzaUno(s):s);if(specchio&&s.uno)return'';const k=s.k??1,[X,Y,L,A]=s.box,[px,py]=s.perno??[X+L/2,Y+A/2],
      // un'immagine taglia quello che esce dal suo riquadro: un po' d'aria intorno, e «fuori» [sinistra, sopra, destra, sotto] per i fili che scendono dal soffitto
      F=s.fuori??[8,8,8,8],x=X-F[0],y=Y-F[1],l=L+F[0]+F[2],a=A+F[1]+F[3],quanto=s.moto==='scorre'?(s.quanto??3)*L/l:s.moto==='galleggia'?(s.quanto??3)*A/a:s.quanto;
      return foto(x,y,l,a,s.d,`class="${s.moto}" style="left:${q100(s.x+x*k)};top:${q100(s.y+y*k)};width:${q100(l*k)};--giro:${Math.abs(s.dura)}s;${s.dura<0?'--verso:reverse;':''}${quanto?`--quanto:${+quanto.toFixed(2)};`:''}transform-origin:${n1((px-x)/l*100)}% ${n1((py-y)/a*100)}%"`)}).join('');
  // sul computer il quadro resta a misura dei palazzi: sta tutto a destra, e a sinistra, dove è tranquillo, continua a specchio
  const largo=!piccolo&&globalThis.innerWidth>=900;return`<div class="diorama${largo?' largo':''}" aria-hidden="true"><div>${piccolo?foto(0,0,1200,1200,insieme(S)):quadro()}</div>${largo?`<div>${quadro(true)}</div>`:''}</div>`}

/* ---- la scheda di ogni mondo. I colori diventano variabili di stile ---- */
const M={
  torre:{edificio:'torre',nome:'La torre dell’orologio',dentro:'Dentro gli ingranaggi',costume:'orologiaio',passa:'lancetta',in:'in piedi',art:'La torre',
    css:{'--tinta':'#96e9cb','--foglio':'#f4fcf9','--tavolo':'#c6f3e0','--cta':'#85eabe','--ora':'#ffda48','--bordo-fig':'#e1efe9',
      '--trama':url(120,120,`<g fill="#b1ebd2"><circle cx="30" cy="30" r="17"/><circle cx="92" cy="86" r="24"/></g><g stroke="#b1ebd2" stroke-width="9">${R(8,i=>`<path d="M30 30v-22" transform="rotate(${i*45} 30 30)"/><path d="M92 86v-30" transform="rotate(${i*45+20} 92 86)"/>`)}</g><g fill="#c6f3e0"><circle cx="30" cy="30" r="7"/><circle cx="92" cy="86" r="10"/></g>`),
      '--cornice':url(60,20,`<path d="M0 0H60V20H0z" fill="#96e9cb"/><path d="M5 0v9M15 0v9M25 0v9M35 0v15M45 0v9M55 0v9" stroke="#1f8f69" stroke-width="2.4"/><path d="M0 19h60" stroke="#191b21" stroke-width="2.4"/>`),
      '--pollice':url(40,40,`<g stroke="#191b21" stroke-width="2.6">${R(8,i=>`<rect x="16.500" y="1.500" width="7" height="8" rx="2" fill="#ffda48" transform="rotate(${i*45} 20 20)"/>`)}<circle cx="20" cy="20" r="13.500" fill="#ffda48"/><circle cx="20" cy="20" r="5" fill="#fff"/></g>`)}},
  bottega:{edificio:'bottega',nome:'La bottega',dentro:'Dietro il banco',costume:'bottegaio',passa:'saracinesca',in:'aperta',art:'La bottega',
    css:{'--tinta':'#ffe7bd','--foglio':'#fffaf1','--tavolo':'#f7cf92','--cta':'#85eabe','--ora':'#ffab8a','--bordo-fig':'#f0e2c8',
      '--trama':url(180,64,`<g stroke="#ebb96f" stroke-width="2.6"><path d="M0 1h180M0 33h180M70 1v32M150 33v31"/><path d="M12 14q22-7 44 0M92 20q26 7 60 0M20 48q40-8 80 0" stroke-width="1.8"/></g>`),
      '--cornice':url(56,26,`<path d="M0 0H28V14A14 11 0 0 1 0 14z" fill="#46c79b" stroke="#191b21" stroke-width="2.200"/><path d="M28 0H56V14A14 11 0 0 1 28 14z" fill="#fff" stroke="#191b21" stroke-width="2.200"/>`),
      '--pollice':url(40,40,`<path d="M4 20L15 8h19a3 3 0 0 1 3 3v18a3 3 0 0 1-3 3H15z" fill="#ffab8a" stroke="#191b21" stroke-width="2.600"/><circle cx="15" cy="20" r="3" fill="#fff" stroke="#191b21" stroke-width="2"/><path d="M29 16a5 5 0 1 0 0 8" stroke="#191b21" stroke-width="3"/>`)}},
  ufficio:{edificio:'ufficio',nome:'L’ufficio paghe',dentro:'Al terzo piano',costume:'impiegato',passa:'ascensore',in:'in piedi',art:'L’ufficio',
    css:{'--tinta':'#9dcdff','--foglio':'#f3f8ff','--tavolo':'#cfe5ff','--cta':'#8fc5ff','--ora':'#ffda48','--bordo-fig':'#dfe9f6',
      '--trama':url(44,44,`<path d="M0 .8H44M.8 0V44" stroke="#b7d6fb" stroke-width="1.6"/>`),
      '--cornice':url(36,20,`<path d="M0 0H36V20H0z" fill="#8fc5ff"/><rect x="8" y="4" width="20" height="10" rx="2" fill="#ffe98a" stroke="#191b21" stroke-width="2"/><path d="M0 19h36" stroke="#191b21" stroke-width="2.400"/>`),
      '--pollice':url(40,40,`<g stroke="#191b21" stroke-width="2.600"><path d="M13 25h14l4 10H9z" fill="#ff6b6b"/><path d="M17 25V15a7 7 0 1 1 6 0v10z" fill="#ad5732"/></g>`)}},
  banca:{edificio:'banca',nome:'La banca',dentro:'Davanti al caveau',costume:'cassiere',passa:'caveau',in:'in piedi',art:'La banca',
    css:{'--tinta':'#d6c6ff','--foglio':'#f9f6ff','--tavolo':'#e3d8ff','--cta':'#ffda48','--ora':'#ffda48','--bordo-fig':'#e8e0fb',
      '--trama':url(90,90,`<g stroke="#d2c2fb" stroke-width="3"><circle cx="24" cy="24" r="14"/><path d="M29 19a7 7 0 1 0 0 10"/><circle cx="70" cy="68" r="14"/><path d="M75 63a7 7 0 1 0 0 10"/></g>`),
      '--cornice':url(40,20,`<path d="M0 0H40V20H0z" fill="#cebcff"/><path d="M3 15V4h26v11h-9v-5h-6M34 4v11" stroke="#6f52c4" stroke-width="2.400"/><path d="M0 19h40" stroke="#191b21" stroke-width="2.400"/>`),
      '--pollice':url(40,40,`<circle cx="20" cy="20" r="16" fill="#ffda48" stroke="#191b21" stroke-width="2.600"/><path d="M26 14a9 9 0 1 0 0 12" stroke="#191b21" stroke-width="4.200"/>`)}},
  ponte:{edificio:'ponte',nome:'Il ponte',dentro:'Sopra il fiume',costume:'capocantiere',passa:'assi',in:'finito',art:'Il ponte',
    css:{'--tinta':'#c8ebff','--foglio':'#f3fbff','--tavolo':'#a9dcff','--cta':'#ffab8a','--ora':'#ffab8a','--bordo-fig':'#dcecf5',
      '--trama':url(80,40,`<path d="M0 12q10-8 20 0t20 0 20 0 20 0M-20 32q10-8 20 0t20 0 20 0 20 0 20 0" stroke="#8accfa" stroke-width="3"/>`),
      '--cornice':url(48,24,`<path d="M0 4h48M0 13h48" stroke="#e2784a" stroke-width="5"/><path d="M12 0v22M36 0v22" stroke="#191b21" stroke-width="8"/><path d="M12 1v20M36 1v20" stroke="#ffd98a" stroke-width="4"/>`),
      '--pollice':url(40,40,`<g stroke="#191b21" stroke-width="2.600"><path d="M4 24h32l-6 11H10z" fill="#ff8357"/><path d="M20 24V4l12 15H20" fill="#fff"/></g>`)}},
  casa:{edificio:'casa',nome:'La casa',dentro:'In mezzo agli scatoloni',costume:'imbianchino',passa:'porta',in:'tua',art:'La casa',
    css:{'--tinta':'#ffc8cf','--foglio':'#fff8f7','--tavolo':'#3672cf','--scritta-tavolo':'#fff','--cta':'#ffb4c0','--ora':'#ffab8a','--bordo-fig':'#f5e0e0',
      '--trama':url(100,100,`<g stroke="#6b9fe9"><path d="M0 .7H100M.7 0V100" stroke-width="1.8"/><path d="M0 20H100M0 40H100M0 60H100M0 80H100M20 0V100M40 0V100M60 0V100M80 0V100" stroke-width=".7"/></g>`),
      '--cornice':url(40,24,`<g stroke="#191b21" stroke-width="2.200" fill="#ff8357"><path d="M-20 10h40v4a20 9 0 0 1-40 0zM20 10h40v4a20 9 0 0 1-40 0z" /><path d="M0 0h40v5a20 9 0 0 1-40 0z" fill="#ff9d74"/></g>`),
      '--pollice':url(40,40,`<g stroke="#191b21"><path d="M22 20h15v8M31 20v6" stroke-width="7"/><path d="M22 20h15v8M31 20v6" stroke="#ffda48" stroke-width="2.800"/><circle cx="13" cy="20" r="10" fill="#ffda48" stroke-width="2.600"/><circle cx="13" cy="20" r="3.500" fill="#fff" stroke-width="2.200"/></g>`)}},
  faro:{edificio:'faro',nome:'Il faro',dentro:'Una notte di mare grosso',costume:'guardiano',passa:'fascio',in:'acceso',art:'Il faro',notte:1,
    css:{'--tinta':'#2a2f6d','--foglio':'#262b68','--tavolo':'#1d2156','--scritta-tavolo':'#fff','--scritta':'#fff','--scritta-piano':'#cfd3ff','--cta':'#ffda48','--ora':'#ffda48','--bordo-fig':'#262b68',
      '--trama':url(80,46,`<path d="M0 14q10-9 20 0t20 0 20 0 20 0M-20 37q10-9 20 0t20 0 20 0 20 0 20 0" stroke="#2f3580" stroke-width="3"/>`),
      '--cornice':url(112,24,`<path d="M0 2h112" stroke="#fff" stroke-width="2"/><g stroke="#0d1230" stroke-width="2"><path d="M4 2h22L15 21z" fill="#ff6b6b"/><path d="M32 2h22L43 21z" fill="#ffda48"/><path d="M60 2h22L71 21z" fill="#fff"/><path d="M88 2h22L99 21z" fill="#8fc5ff"/></g>`),
      '--pollice':url(40,40,`<circle cx="20" cy="20" r="16" fill="#fff" stroke="#191b21" stroke-width="2.600"/><path d="M20 4a16 16 0 0 1 11.300 4.700L24 16a5.700 5.700 0 0 0-8 0L8.700 8.700A16 16 0 0 1 20 4zM20 36a16 16 0 0 1-11.300-4.700L16 24a5.700 5.700 0 0 0 8 0l7.300 7.300A16 16 0 0 1 20 36z" fill="#ff6b6b"/><circle cx="20" cy="20" r="6" fill="#2a2f6d" stroke="#191b21" stroke-width="2.600"/>`)}},
  balera:{edificio:'balera',nome:'La balera',dentro:'Dove i prezzi ballano',costume:'ballerino',passa:'piastre',in:'aperta',art:'La balera',notte:1,
    css:{'--tinta':'#3a2478','--foglio':'#2b1b60','--tavolo':'#23164f','--scritta-tavolo':'#fff','--scritta':'#fff','--scritta-piano':'#d9caff','--cta':'#ff9fd2','--ora':'#5fe3e0','--bordo-fig':'#2b1b60',
      '--trama':url(96,96,`<g opacity=".34"><rect x="2" y="2" width="44" height="44" rx="5" fill="#ff7bc1"/><rect x="50" y="2" width="44" height="44" rx="5" fill="#53309c"/><rect x="2" y="50" width="44" height="44" rx="5" fill="#53309c"/><rect x="50" y="50" width="44" height="44" rx="5" fill="#5fe3e0"/></g>`),
      '--cornice':url(96,18,`<g stroke="#120a30" stroke-width="2"><rect x="1" y="1" width="22" height="15" fill="#ff7bc1"/><rect x="25" y="1" width="22" height="15" fill="#5fe3e0"/><rect x="49" y="1" width="22" height="15" fill="#ffda48"/><rect x="73" y="1" width="22" height="15" fill="#a88beb"/></g>`),
      '--pollice':url(40,40,`<circle cx="20" cy="20" r="16" fill="#d9f6ff" stroke="#191b21" stroke-width="2.600"/><path d="M5 15q15 6 30 0M5 25q15-6 30 0M14 5q-5 15 0 30M26 5q5 15 0 30" stroke="#7aa8e0" stroke-width="2"/>`)}}
};
for(const[k,x]of Object.entries(M)){x.id=k;x.fondale=piccolo=>diorama(k,x.css['--tinta'],!!x.notte,piccolo)}
// Ba1 e la balera sono disegnati a mano. Tutti gli altri nascono dalla loro riga in mappa.js, la prima volta che servono.
const A_MANO={Ba1:['torre','bottega','ufficio','banca','ponte','casa','faro'],De2:[,'balera']};
const POSTO=Object.fromEntries(Object.entries(MAPPA).flatMap(([k,r])=>r.map((_,i)=>[k,i])).map(([k,i],n)=>[k+'-'+(i+1),n]));
const ORDINE=Object.keys(MAPPA);
const TINTE_DI={},veste=w=>{w.fondale=piccolo=>diorama(w.paesaggio,w.colori.t,!!w.notte,piccolo);return w};
export const mondo=(corso,cap)=>{
  const mano=A_MANO[corso]?.[cap-1];if(mano)return M[mano];
  const id=corso+'-'+cap,riga=MAPPA[corso]?.[cap-1];if(!riga)return M.torre;
  if(!M[id]){const j=ORDINE.indexOf(corso),T=TINTE_DI[corso]??=tinteDi(MAPPA[corso],POSTO[corso+'-1'],j);M[id]=veste(costruisci(id,riga,POSTO[id],j,T[cap-1]))}
  return M[id]};
export const MONDI=M;
/* I posti fissi: le altre schede dell'app stanno nella stessa città della strada */
const FISSI={allenati:'La palestra|stadio|gara|atleta|citta|lavanda',news:'L’edicola|edicola|giornale|giornalista|citta|pesca',coach:'Lo studio di Rally|biblioteca|lampadina|cuffie|colline|cielo',profilo:'Casa mia|casaalbero|casetta|-|colline|menta'};
export const luogo=id=>{if(!M[id]){M[id]=veste(costruisci(id,FISSI[id],3,7))}return M[id]};
/* ---- l'aria di ogni posto: neve, pioggia, foglie, lucciole. Pochi elementi, solo transform e opacità ---- */
const ARIA={monti:'neve',neve:'neve',pioggia:'pioggia',colline:'foglie',foresta:'foglie',campi:'foglie',stelle:'lucciole',spazio:'lucciole',faro:'lucciole',sipario:'stelline',balera:'stelline',fondale:'bolle',mare:'bolle',macchine:'vapore',torre:'vapore',citta:'foglie',nuvole:'bolle'};
export const aria=W=>{const t=ARIA[W.paesaggio??W.id];return t?`<div class="aria ${t}" aria-hidden="true">${Array.from({length:t==='pioggia'?18:11},(_,i)=>`<i style="--x:${(i*37+(i*i*7)%23)%100}%;--t:${-((i*1.7)%7).toFixed(1)}s;--d:${(5+(i*13%40)/10).toFixed(1)}s;--q:${(.6+(i*29%50)/70).toFixed(2)}"></i>`).join('')}</div>`:''};
