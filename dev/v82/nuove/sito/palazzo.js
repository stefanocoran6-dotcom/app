// Il palazzo: un capitolo è una casa vista in sezione, ogni lezione una stanza da accendere.
// Si apre sempre davanti alla casa a cui stai lavorando, e il tasto in basso sa già che cosa fare.
import {mondo,rally,sagoma} from './mondi.js';
import {mx} from './citta.js';
import {oggetto,OGG} from './oggetti.js';
const B='#191b21',NOTTE='#1a2149';
const R=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
const url=(a,b,d)=>`url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="${a}" height="${b}" viewBox="0 0 ${a} ${b}" fill="none" stroke-linejoin="round" stroke-linecap="round">${d}</svg>`)}")`;
const svg=(v,d,o='')=>`<svg viewBox="${v}" fill="none" stroke="${B}" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true" ${o}>${d}</svg>`;
const esc=t=>String(t??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const $h=t=>{const e=document.createElement('template');e.innerHTML=t.trim();return e.content.firstElementChild};
export const chiave=(k,c,i)=>`${k}-${c}${i==null?'':'-'+i}`;

/* ---- le stanze: carta da parati, colore, lampada ---- */
const MURI=['#c3f1de','#ffe9ad','#cfe6ff','#ffd9c4','#e2d6ff','#ffd3df'];
const CARTE=[
  [28,8,k=>`<path d="M0 0H14V8H0z" fill="${k}"/>`],
  [30,30,k=>`<circle cx="7.500" cy="7.500" r="3.600" fill="${k}"/><circle cx="22.500" cy="22.500" r="3.600" fill="${k}"/>`],
  [40,40,k=>`<path d="M20 3L37 20L20 37L3 20z" stroke="${k}" stroke-width="2.600"/><circle cx="20" cy="20" r="3" fill="${k}"/>`],
  [44,18,k=>`<path d="M0 13q11-13 22 0t22 0" stroke="${k}" stroke-width="3"/>`],
  [36,36,k=>`<path d="M9 3v12M3 9h12M27 21v12M21 27h12" stroke="${k}" stroke-width="3"/>`],
  [44,24,k=>`<path d="M0 1H44M0 13H44M11 1V13M33 13V25" stroke="${k}" stroke-width="2.200"/>`],
  [32,44,k=>`<path d="M8 20q-8-9 0-17 8 8 0 17zM24 42q-8-9 0-17 8 8 0 17z" fill="${k}"/>`]
];
const carta=(q,k)=>{const[a,b,d]=CARTE[q%CARTE.length];return url(a,b,d(k))};
const PAVIMENTI=[
  k=>url(92,22,`<path d="M0 0H92V22H0z" fill="${k}"/><path d="M0 11H92M30 0V11M70 11V22" stroke="${mx(k,'#5a3213',.34)}" stroke-width="1.800"/>`),
  k=>url(44,22,`<path d="M0 0H44V22H0z" fill="${mx(k,'#ffffff',.55)}"/><path d="M0 0H22V11H0zM22 11H44V22H22z" fill="${mx(k,'#5a3213',.12)}"/>`),
  k=>url(30,22,`<path d="M0 0H30V22H0z" fill="${mx(k,'#ff7d62',.5)}"/><path d="M4 16l5-9 5 9M19 16l5-9 5 9" stroke="${mx(k,'#ffffff',.6)}" stroke-width="2.200"/>`)
];
const LUMI=[
  k=>`<path d="M32 0V13"/><path d="M11 33Q12 13 32 13T53 33z" fill="${k.a}"/><path d="M24 33a8 8 0 0 0 16 0z" fill="${k.l}"/>`,
  k=>`<path d="M32 0V12"/><path d="M26 12h12v7H26z" fill="${k.s}"/><circle cx="32" cy="29" r="11" fill="${k.l}"/><path d="M28 28q4-5 8 0" stroke-width="1.800"/>`,
  k=>`<path d="M32 0V8"/><circle cx="32" cy="24" r="16" fill="${k.l}"/><path d="M17 19h30M16 25h32M18 31h28" stroke-width="1.700"/><path d="M27 7h10v3H27z" fill="${k.s}"/>`,
  k=>`<path d="M32 0V8M14 26q0-10 18-18 18 8 18 18"/><path d="M8 26h12l-2 10h-8zM44 26h12l-2 10h-8zM26 22h12l-2 10h-8z" fill="${k.a}"/><path d="M11 36h6M47 36h6M29 32h6" stroke="${k.l}" stroke-width="4"/>`,
  k=>`<path d="M32 0V8"/><path d="M20 12L32 7L44 12V34L32 39L20 34z" fill="${k.l}"/><path d="M20 12L32 7L44 12zM20 34L32 39L44 34z" fill="${k.a}"/><path d="M32 12V34M26 12V34M38 12V34" stroke-width="1.600"/>`
];
const cosa=(o,alto)=>{const[v,d]=OGG[o],[x,y]=v.split(' ').map(Number),w=Math.round(alto*(x+4)/(y+4));return`<svg viewBox="-2 -2 ${x+4} ${y+4}" style="width:${w}px;height:auto;flex:0 1 ${w}px" fill="none" stroke="${B}" stroke-width="2.700" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true">${d}</svg>`};
const ACCESO=k=>({a:k,l:'#fff2a6',s:'#dfe5ef'}),SPENTO={a:'#39427a',l:'#4d5791',s:'#39427a'};
const lume=(j,k)=>svg('0 0 64 42',LUMI[j%LUMI.length](k?ACCESO(k):SPENTO),'class="lume" width="64" height="42"');
const finestra=(j,t)=>svg('0 0 66 66',`<rect x="6" y="5" width="54" height="50" rx="4" fill="var(--vetro)"/>${t.notte?'<circle cx="46" cy="18" r="5.500" fill="#fff1b8" stroke="none"/><g fill="#fff" stroke="none"><circle cx="17" cy="16" r="1.500"/><circle cx="27" cy="26" r="1.200"/><circle cx="20" cy="40" r="1.300"/></g>':'<path d="M12 40q8-10 18-3t24-5v18H12z" fill="var(--colle2)" stroke="none"/><path d="M34 20q2-7 9-5 6-3 8 5z" fill="#fff" stroke="none"/>'}<rect x="6" y="5" width="54" height="50" rx="4"/><path d="M33 5V55M6 30H60" stroke-width="2.200"/><path d="M1 55H65V62H1z" fill="${t.neve?'#fff':'#8d95bd'}"/>`,`class="finestra${j%2?' destra':''}" width="66" height="66"`);

/* ---- i tetti: la parte alta dell'edificio della città, tagliata alla gronda. [da x, a x, taglio, scala]; scala 0 = largo quanto la casa ---- */
const TETTI={torre:[42,103,107,1.42],bottega:[9,135,113,0],ufficio:[52,92,48,2.3],banca:[4,140,125,0],ponte:[4,140,157,0],casa:[14,130,135,0],faro:[47,98,114,1.5],
  mercato:[4,140,113,0],ruota:[26,118,187,1],rifugio:[4,140,140,0],tendone:[4,140,137,1.6],serra:[14,130,146,2.2],officina:[4,140,109,0],edicola:[14,130,122,1.9],
  stazione:[4,140,114,0],treno:[0,144,193,1.25],granaio:[10,134,128,2.2],stadio:[0,144,199,1.12],giostra:[8,136,121,1.8],fabbrica:[10,134,127,1.75],palazzo:[52,92,50,2.3],
  funivia:[0,144,196,.92],osservatorio:[20,124,122,2.3],miniera:[14,130,138,0],hangar:[4,140,142,0],castello:[2,142,124,1.7],biblioteca:[24,124,96,1.9],teatro:[16,128,106,2],
  laboratorio:[14,130,150,1.15],antenna:[40,104,150,1.05],tempio:[4,140,112,0],porto:[0,144,170,.95],pagoda:[24,120,134,1.35],piramide:[14,130,176,1.5],cupola:[32,112,114,1.7],
  torrione:[34,110,118,1.35],granaioo:0,planetario:[16,128,170,1.25],mulino:[44,100,150,1.25],mongolfiera:[28,116,168,.95],casaalbero:[4,140,112,1.35],isola:[4,140,166,1.3],serraa:0};
const altezzaTetto=W=>{const T=TETTI[W.tipo??W.edificio];if(!T)return 108;const y=sagoma(W.edificio)[1],s=T[3]||360/(T[1]-T[0]);return Math.round((T[2]-y)*s)};
function tetto(W){
  const T=TETTI[W.tipo??W.edificio];
  if(!T){const[v,d]=OGG[W.insegna]??OGG.zero,[a,b]=v.split(' ').map(Number),q=60/Math.max(a,b);
    return`<svg class="cima" viewBox="0 0 120 108" width="120" height="108" fill="none" stroke="${B}" stroke-width="3.1" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><path d="M42 84V108M78 84V108"/><circle cx="60" cy="49" r="46" fill="#fff"/><svg x="${60-a*q/2}" y="${49-b*q/2}" width="${a*q}" height="${b*q}" viewBox="0 0 ${a} ${b}" stroke-width="${2.6/q}" overflow="visible">${d}</svg></svg>`}
  const y=sagoma(W.edificio)[1],largo=!T[3],w=T[1]-T[0],h=T[2]-y+3,m=largo?1.5:15;
  return`<svg class="cima${largo?' largo':''}" viewBox="${T[0]-m} ${y-3} ${w+m*2} ${h}" ${largo?'':`width="${Math.round((w+m*2)*T[3])}" height="${Math.round(h*T[3])}"`} fill="none" stroke="${B}" stroke-width="3.1" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true">${sagoma(W.edificio)[3]}</svg>`}
const gru=h=>`<svg class="gru" viewBox="0 0 344 ${h+72}" width="344" height="${h+72}" fill="none" stroke="${B}" stroke-width="2.4" stroke-linejoin="round" aria-hidden="true"><path d="M172 24V44M166 44h12" stroke-width="2.800"/><path d="M296 ${h+72}V22h15V${h+72}z" fill="#ffda48"/><path d="${R(Math.ceil((h+34)/20),i=>`M296 ${46+i*20}l15-15`)}"/><path d="M30 14H338V24H30z" fill="#ffda48"/><path d="${R(15,i=>`M${34+i*20} 24l10-10`)}" stroke-width="1.800"/><path d="M294 2h20v14h-20z" fill="#bce6ff"/><path d="M322 24h14v14h-14z" fill="#939baa"/><path d="M160 24h24v7h-24z" fill="#939baa"/></svg>`;

const casetta=(W,q,alto)=>{const[x,y,w,d]=sagoma(W.edificio),h=204-y,su=Math.round(200-(200-y)*q);
  return`<svg viewBox="${x-2} ${y-3} ${w+4} ${h+3}" height="${Math.round(alto*(h+3)/200)}" fill="none" stroke="${B}" stroke-width="3.4" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true">${q<1?`<g class="sag">${d}</g>`:''}${q>0?`<svg x="${x-2}" y="${q<1?su:y-3}" width="${w+4}" height="${q<1?204-su:h+3}" viewBox="${x-2} ${q<1?su:y-3} ${w+4} ${q<1?204-su:h+3}" overflow="hidden">${d}</svg>`:''}</svg>`};

/* ---- il tempo fuori: ora vera e stagione vera ---- */
const ALBE=[[7.6,16.9],[7.1,17.6],[6.4,18.3],[6.4,19.9],[5.8,20.5],[5.5,20.9],[5.7,20.8],[6.2,20.2],[6.8,19.3],[7.4,18.4],[7,16.8],[7.5,16.6]];
export function fuori(d=new Date()){
  const o=d.getHours()+d.getMinutes()/60,m=d.getMonth(),g=d.getDate(),[a,t]=ALBE[m];
  const momento=o<a-.7||o>=t+.7?'notte':o<a+.8?'alba':o>=t-.8?'tramonto':'giorno',stagione=m===11||m<2?'inverno':m<5?'primavera':m<8?'estate':'autunno';
  return{momento,stagione,notte:momento==='notte',neve:stagione==='inverno',natale:(m===11&&g>=8)||(m===0&&g<=6)}}
const CIELI={alba:['#8fb7ef','#ffd0c2','#ffe9c4'],giorno:['#8fd0ff','#bfe6ff','#e9f8ff'],tramonto:['#5a53b8','#f48f97','#ffd596'],notte:['#10163d','#262c70','#4a4a9e']};
const COLLI={inverno:['#e8f4ff','#cfe4f8','#ffffff'],primavera:['#a9e8b4','#7dd8a0','#5fc98d'],estate:['#bfe59a','#93d083','#6cc07a'],autunno:['#f2d08a','#e5b25f','#cf9446']};
function cielo(t){
  const[a,b,c]=CIELI[t.momento],scuro=t.notte?.62:t.momento==='tramonto'?.24:0,[x,y,z]=COLLI[t.stagione].map(k=>mx(k,'#232a6b',scuro));
  return{'--c1':a,'--c2':b,'--c3':c,'--colle1':x,'--colle2':y,'--prato':z,'--vetro':t.notte?'#2b3380':b,'--testa':t.notte||t.momento==='tramonto'?'#fff':'#121b2f','--schizzo':t.notte||t.momento==='tramonto'?'#fff':'#2f74b5'}}
const astro=t=>t.notte?`<circle cx="60" cy="60" r="26" fill="#fff1b8"/><circle cx="50" cy="53" r="22" fill="var(--c1)"/>`:`<circle cx="60" cy="60" r="${t.momento==='giorno'?27:31}" fill="${t.momento==='giorno'?'#ffe486':'#ffcf7d'}"/><circle cx="60" cy="60" r="41" fill="#fff3c4" opacity=".35"/>`;
const nuvola='<path d="M8 34q2-15 18-13Q31 4 50 9q11-9 23 1 16-1 17 13 14-1 14 11z" fill="#fff"/>';
const stelle=url(260,300,R(26,i=>`<circle cx="${(i*83+(i*i*17)%41)%256+2}" cy="${(i*59+(i*i*29)%53)%296+2}" r="${i%4?1.1:1.9}" fill="#fff" opacity="${.45+(i%5)*.12}"/>`));
const fiocchi=url(200,240,R(15,i=>`<circle cx="${(i*67+(i*i*23)%31)%196+2}" cy="${(i*47+(i*i*13)%37)%236+2}" r="${1.5+(i%3)*.9}" fill="#fff" opacity="${.6+(i%3)*.15}"/>`));
const colline=url(393,170,`<path d="M0 78Q70 6 160 62T330 44Q372 34 393 78V170H0z" fill="VAR1"/><path d="M0 104Q90 40 196 92T393 104V170H0z" fill="VAR2"/>`);
const abeti=t=>R(5,i=>`<g transform="translate(${[22,66,214,318,362][i]} ${[60,74,62,64,84][i]}) scale(${[.9,.7,.8,1,.7][i]})"><path d="M-2 40H2V52H-2z" fill="#7a5134" stroke="none"/><path d="M0-22L15 8H7L19 28H8L22 44H-22L-8 28H-19L-7 8H-15z" fill="${mx('#3aa583','#232a6b',t.notte?.5:.05)}" stroke="none"/>${t.neve?'<path d="M0-22L9-4-1-1-8-5zM-12 15l12 5 11-6 6 8H-16z" fill="#fff" stroke="none"/>':''}</g>`);

let ricordo=null,presentata=false; // le luci e i tetti che hai già visto accesi
const festa=()=>`<div class="festa" aria-hidden="true">${R(26,i=>`<i style="--x:${(i*61)%100}%;--t:${((i*37)%14)/10}s;--k:${['#ffda48','#85eabe','#8fc5ff','#ffb4c8','#fff','#ffab8a'][i%6]};--g:${(i*47)%360}deg"></i>`)}</div>`;
export function palazzo(ospite,{programma,leggi,azioni,adesso,altri,primo,isole=[]}){
  let formula;
  const radice=ospite.shadowRoot??ospite.attachShadow({mode:'open'}),t=adesso??fuori(),calma=matchMedia('(prefers-reduced-motion:reduce)').matches;
  const CORSI=Object.fromEntries(programma.map(c=>[c.k,c]));let S=leggi(),k=programma.some(c=>c.k===S.qui?.k)?S.qui.k:programma[0].k,vista='casa',box,fila,scorri,attuale=0;
  const acceso=id=>!!S.luci[id],fioco=id=>!!S.luci[id]?.fioca;
  const caso=(c,x)=>{const L=x.lez.map(l=>chiave(c.k,x.n,l.i)),n=L.filter(acceso).length,poi=x.lez.find(l=>!acceso(chiave(c.k,x.n,l.i))&&l.scena);return{L,n,tot:L.length,poi,piene:n===L.length,fioche:L.filter(fioco),tetto:!!S.tetti[chiave(c.k,x.n)]}};
  const colori=W=>{const c=W.colori;return c?{muro:mx(c.A,'#ffffff',.25),trave:mx(c.R,'#ffffff',.12),bordo:'#fff'}:({torre:{muro:'#fff3cd',trave:'#f3a64b'},bottega:{muro:'#fff3cd',trave:'#46c79b'},ufficio:{muro:'#a9d3ff',trave:'#fff'},banca:{muro:'#cfbaff',trave:'#fff'},ponte:{muro:'#ffdf93',trave:'#ff935e'},casa:{muro:'#ffc0c1',trave:'#ff8e5e'},faro:{muro:'#fff',trave:'#ff6669'},balera:{muro:'#ff9fd2',trave:'#fff'}})[W.id]};

  /* una stanza: accesa, fioca, quella di adesso, o ancora buia */
  function stanza(c,x,l,j,W,qui){
    const id=chiave(c.k,x.n,l.i),si=acceso(id),ora=!si&&qui===l,stato=si?(fioco(id)?'fatta fioca':'fatta'):ora?'ora':'buia',q=(x.n-1)*2+j,m=MURI[q%MURI.length],luce=si||ora;
    const muro=luce?m:mx(mx(m,'#8fa0ff',.6),NOTTE,.86),segno=luce?mx(m,'#3a4a68',.1):mx(mx(m,'#8fa0ff',.6),NOTTE,.78),pav=luce?'#eca24b':mx('#8d8fd0',NOTTE,.72);
    const cose=(l.scena??[['zero']]).slice(0,ora?3:2).map(([o])=>cosa(o,ora?64:62)).join('');
    return`<button type="button" class="stanza ${stato}${j%2?' dispari':''}" data-id="${id}" aria-label="${esc(`Stanza ${l.i}, ${l.t}. ${si?(fioco(id)?'Da riaccendere':'Accesa'):ora?'La prossima':'Ancora buia'}`)}">
      <span class="dentro" style='background-color:${muro};background-image:${carta(q+x.n,segno)}'>
        ${luce?`<i class="cono"></i>${lume(q,['#ff7d62','#46c79b','#8fc5ff','#ffb332','#a88beb'][q%5])}`:finestra(j,t)+lume(q,null)}
        <i class="pav" style='background-image:${PAVIMENTI[q%3](pav)}'></i>
        <span class="cose">${cose}</span>
        ${si?`<span class="quadro">${esc(l.adesso)}</span>`:ora?`<span class="pensa">«${esc(l.p)}»<em>Sarà vero?</em></span>${rally('pensa',W.costume,150)}`:''}
      </span>
      <span class="solaio"><i class="num">${si?svg('0 0 24 24','<path d="M5 12.500l5 5 9-11" stroke-width="3.800"/>'):l.i}</i><b>${esc(l.t)}</b></span></button>`}

  function fondamenta(c,x){
    return`<section class="sotto"><div class="scavo"><h2>Le fondamenta</h2><p>Livello universitario: perché ogni regola è vera, e quando non vale. Si scende solo se ti va.</p>
      ${x.lez.filter(l=>l.sotto).map(l=>{const id=chiave(c.k,x.n,l.i),f=!!S.fondo[id];return`<button type="button" class="pietra${f?' si':''}" data-fondo="${id}" aria-label="${esc(`A fondo: ${l.sotto.n}${f?', fatta':''}`)}"><span class="f" data-tex="${esc(l.sotto.f??'')}"></span><span class="n">${esc(l.sotto.n)}</span></button>`}).join('')}</div>${allenarsi(c,x)}</section>`}
  /* sotto le fondamenta, nei capitoli finiti: la palestra, il caso lungo e due letture */
  function allenarsi(c,x){const a=x.extra;if(!a)return'';const id=chiave(c.k,x.n),p=Object.values(S.palestra?.[id]??{}),soli=p.filter(v=>v.s).length,q=Math.min(a.domande,S.caso?.[id]?.n??0);
    const pietra=(che,su,n,sotto,si)=>`<button type="button" class="pietra${si?' si':''}" data-allena="${che}"><span class="su">${esc(su)}</span><span class="n">${esc(n)}</span><span class="giu">${esc(sotto)}</span></button>`;
    return`<div class="scavo"><h2>Per allenarti</h2><p>Il numero lo scrivi tu, e i numeri cambiano ogni volta.</p>
      ${pietra('palestra',`${soli} su ${a.stampi}`,'Palestra','Quattro esercizi facili, quattro medi, quattro da esame',soli===a.stampi)}
      ${pietra('caso',q?q===a.domande?'Fatto':`${q} su ${a.domande}`:'15-20 minuti',`Il caso: ${a.caso}`,'Un foglio da smontare, cinque domande legate',q===a.domande)}
      ${pietra('leggi',`${a.leggi.length} letture`,'Per continuare','Gratis, con il capitolo e le pagine giuste')}</div>`}

  function casa(c,x,vicina){
    const W=mondo(c.k,x.n),s=caso(c,x),K=colori(W),h=altezzaTetto(W);
    const e=$h(`<article class="lotto${s.tetto?' finita':''}" data-cap="${x.n}" aria-label="${esc(`${W.nome}. ${x.q}`)}" style="--muro:${K.muro};--trave:${K.trave};--ombra:${mx(K.muro,'#3a4a68',.16)}">
      <div class="sopra">
        <div class="cimasa" style="height:${h+(s.tetto?0:30)}px">${s.tetto?'':gru(h)}<button type="button" class="tetto${s.tetto?'':' manca'}" data-tetto="${x.n}" aria-label="${s.tetto?'Il tetto è a posto':'Prova del tetto'}">${tetto(W)}${s.tetto?'':`<span class="cartello">${s.piene?'Il tetto è pronto':'Sai già tutto? Prova il tetto'}</span>`}</button></div>
        <div class="cornicione">${t.neve?'<i class="neve"></i>':''}${t.natale?'<i class="lucine"></i>':''}</div>
        <div class="corpo">${[...x.lez].reverse().map(l=>stanza(c,x,l,x.lez.indexOf(l),W,s.poi)).join('')}</div>
        <div class="atrio"><button type="button" class="targa" data-porta="1"><small>${s.tetto&&S.tetti[chiave(c.k,x.n)]>1e6?'Finita il '+new Date(S.tetti[chiave(c.k,x.n)]).toLocaleDateString('it-IT',{day:'numeric',month:'long'}):'Capitolo '+x.n}</small>${esc(W.nome)}</button>${posta()}<button type="button" class="porta" data-porta="1" aria-label="Che cosa trovi qui dentro">${svg('0 0 46 56',`<path d="M4 56V22a19 19 0 0 1 38 0V56z" fill="#ad5732"/><path d="M12 56V24a11 11 0 0 1 22 0V56z" fill="#c96f45"/><circle cx="30" cy="38" r="2.400" fill="#ffda48" stroke-width="1.600"/><path d="M12 24h22" stroke-width="2"/>`,'width="46" height="56"')}</button></div>
        <div class="marciapiede">${t.neve?'<i class="mucchi"></i>':''}</div>
      </div></article>`);
    return e}
  const posta=()=>S.posta==null?'':`<button type="button" class="posta${S.posta?' arrivata':''}" data-posta="1" aria-label="La stima del giorno${S.posta?'':', fatta'}">${svg('0 0 48 70',`<path d="M24 38V70" stroke-width="6"/><path d="M5 40V22a11 11 0 0 1 11-11h17a11 11 0 0 1 11 11v18z" fill="#ff6b6b"/><path d="M5 40V22a11 11 0 0 1 22 0v18z" fill="#ff9d8f"/><path d="M11 25h10"/><g class="bandiera"><path d="M36 26V3h9v8h-9" fill="#ffda48"/></g>`,'width="42" height="62"')}${S.posta?'<b>1</b>':''}</button>`;

  const foto=()=>JSON.stringify([S.luci,S.tetti,S.fondo,S.palestra,S.caso,S.serie,S.posta,S.ripassato]);let vista0;
  function disegna(qui){
    S=leggi();qui??=S.qui;vista0=foto();const c=CORSI[k],ap=c.cap.findIndex(x=>x.n===qui?.c);attuale=ap>=0&&qui?.k===k?ap:Math.max(0,c.cap.findIndex(x=>!caso(c,x).tetto));
    box=$h(`<div class="pz ${t.momento} ${t.stagione}" style='${Object.entries(cielo(t)).map(([a,b])=>`${a}:${b}`).join(';')}'>
      <div class="cielo" aria-hidden="true">${t.notte?`<i class="stelle" style='background-image:${stelle}'></i>`:''}${svg('0 0 120 120',astro(t),'class="astro" stroke="none" width="120" height="120"')}${t.notte?'':svg('0 0 110 36',nuvola,'class="nuvola n1" stroke="none" width="110"')+svg('0 0 110 36',nuvola,'class="nuvola n2" stroke="none" width="76"')}${t.neve&&!calma?`<i class="fiocchi" style='background-image:${fiocchi}'></i>`:''}</div>
      <div class="scorri"><div class="fila" style='background-image:${colline.replace('VAR1',encodeURIComponent(cielo(t)['--colle1'])).replace('VAR2',encodeURIComponent(cielo(t)['--colle2']))}'></div><div class="terra"></div></div>
      <header class="testa"></header>${primo&&!Object.keys(S.luci).length?'<p class="dritta">Sai già qualcosa? Da qui vedi tutta la città.</p>':''}<footer class="piede"></footer></div>`);
    fila=box.querySelector('.fila');scorri=box.querySelector('.scorri');
    for(const x of c.cap)fila.append(casa(c,x));
    radice.querySelector('.pz')?.remove();radice.append(box);
    testa();piede();terra();lega();centra(false);novita()}
  function novita(){
    const ora=new Set([...Object.keys(S.luci).filter(id=>!fioco(id)),...Object.keys(S.tetti).map(a=>a+'-t')]),nuove=ricordo?[...ora].filter(a=>!ricordo.has(a)):[];ricordo=ora;
    if(primo&&!calma&&!Object.keys(S.luci).length&&!presentata){presentata=true;const p=fila.children[attuale].querySelector('.ora');p?.style.setProperty('--r','.5s');p?.classList.add('accende','entra')}
    const lotto=fila.children[attuale],pre=k+'-'+cap().n+'-',mie=nuove.filter(a=>a.startsWith(pre));if(!mie.length||calma)return;
    const stanze=mie.filter(a=>!a.endsWith('-t')).map(id=>lotto.querySelector(`[data-id="${id}"]`)).filter(Boolean);
    if(stanze.length){stanze.forEach((e,i)=>{e.style.setProperty('--r',.35+i*.22+'s');e.classList.add('accende')});const p=lotto.querySelector('.ora');if(p&&stanze.length===1){p.classList.add('arriva');const b=stanze[0].getBoundingClientRect(),q=scorri.getBoundingClientRect();scorri.scrollTop+=b.top-q.top-q.height*.42;setTimeout(()=>centra(true),1500)}}
    if(mie.some(a=>a.endsWith('-t'))){lotto.classList.add('posa');const c=lotto.querySelector('.cimasa').getBoundingClientRect(),q=scorri.getBoundingClientRect();scorri.scrollTop+=c.top-q.top-box.querySelector('.testa').offsetHeight-70;box.insertAdjacentHTML('beforeend',festa());setTimeout(()=>box.querySelector('.festa')?.remove(),5200);const x=cap();setTimeout(()=>box.isConnected&&vista==='casa'&&cap()===x&&finito(x),2700)}}
  const terra=()=>{const x=cap(),q=box.querySelector('.terra');if(q.dataset.di===k+x.n)return;q.dataset.di=k+x.n;q.innerHTML=fondamenta(CORSI[k],x);formule(q)};
  const formule=q=>formula&&q.querySelectorAll('[data-tex]').forEach(e=>{if(!e.dataset.tex)return;const f=formula(e.dataset.tex);f.className='tex';e.replaceChildren(f);const q=e.clientWidth/f.scrollWidth;if(q<1)f.style.fontSize=Math.max(.62,q)+'em'});
  const cap=()=>CORSI[k].cap[attuale];

  function testa(){
    const c=CORSI[k],x=cap(),s=caso(c,x);
    box.querySelector('.testa').innerHTML=`<div class="riga"><button type="button" class="citta-b" aria-label="Tutta la città">${svg('0 0 30 26',`<path d="M2 25V12h8v13M10 25V4h10v21M20 25V10h8v15M0 25h30" fill="#fff"/><path d="M14 9h2M14 14h2M14 19h2M5 17h2M23 15h2M23 20h2" stroke-width="2.200"/>`,'width="30" height="26"')}</button><div class="tit"><small>${esc(c.t)} · ${s.n===s.tot?'tutte accese':`${s.n} ${s.n===1?'luce':'luci'} su ${s.tot}`}</small><h1 style="--h:${x.q.length>25?17.5:x.q.length>17?20:24}px">${esc(x.q)}</h1></div>${S.serie?`<span class="serie" aria-label="${S.serie} giorni di fila">${svg('0 0 20 24','<path d="M10 2q1 5 5 8t3 8a8 7 0 0 1-16-1q0-4 3-6 0 3 2 4 0-8 3-13z" fill="#ff8d59" stroke-width="2.200"/>','width="17" height="20"')}<b>${S.serie}</b></span>`:''}</div>
      <nav class="case" aria-label="I palazzi del corso">${c.cap.map((y,i)=>{const z=caso(c,y);return`<button type="button" data-vai="${i}" class="${i===attuale?'qui ':''}${z.tetto?'si':z.n?'parte':''}" style="--q:${z.n/z.tot}" aria-label="${esc(`${y.n}. ${y.q}, ${z.n} su ${z.tot}`)}"><svg viewBox="0 0 26 26" width="26" height="26" aria-hidden="true"><path d="M3 12L13 3.500L23 12V23H3z" fill="#fff" opacity="${z.n?1:.35}"/><clipPath id="q${i}"><rect x="0" y="${23-19*z.n/z.tot}" width="26" height="26"/></clipPath><path d="M3 12L13 3.500L23 12V23H3z" fill="#ffda48" clip-path="url(#q${i})"/><path d="M3 12L13 3.500L23 12V23H3z" fill="none" stroke="${B}" stroke-width="2.400" stroke-linejoin="round"/></svg></button>`}).join('')}</nav>`}

  /* il tasto in basso: uno solo, e cambia da solo */
  function mossa(){
    const c=CORSI[k],x=cap(),s=caso(c,x),tutte=programma.flatMap(a=>a.cap.flatMap(y=>caso(a,y).fioche));
    // un giro di ripasso al giorno, e mai più di cinque domande: poi si va avanti
    const n=Math.min(5,tutte.length);if(n&&!S.ripassato)return{p:n===1?'Un ripasso: una domanda, mezzo minuto':`Un ripasso: ${n} domande, ${n>2?'due minuti':'un minuto'}`,t:n===1?'Riaccendi una stanza':`Riaccendi ${n} stanze`,tipo:'riaccendi',ids:tutte.slice(0,5)};
    if(s.poi){const id=chiave(k,x.n,s.poi.i);return{p:`Lezione ${s.poi.i} di ${s.tot} · ${S.aMeta===id?'l’hai già iniziata':(s.poi.m??5)+' minuti'}`,t:s.n?'Accendi la prossima stanza':'Accendi la prima stanza',tipo:'entra',id}}
    if(s.piene&&!s.tetto)return{p:'Il test: 5 domande, ne bastano 4',t:'Metti il tetto',tipo:'tetto'};
    const y=c.cap[attuale+1];if(y)return{p:`Capitolo ${y.n}: ${y.q}`,t:'Al prossimo palazzo',tipo:'vai',i:attuale+1};
    const d=programma[programma.indexOf(c)+1];return d?{p:`Prossima via: ${d.t}`,t:'Al prossimo palazzo',tipo:'via',k:d.k,c:d.cap[0].n}:{p:'Hai finito tutte le vie',t:'Guarda la città',tipo:'citta'}}
  function piede(){const a=mossa(),f=box.querySelector('.piede');f.innerHTML=`<button type="button" class="vai"><span><small>${esc(a.p)}</small><b>${esc(a.t)}</b></span><i>${svg('0 0 24 24','<path d="M4 12h15M13 5l7 7-7 7" stroke-width="3.200"/>','width="24" height="24"')}</i></button>`;f.firstChild.onclick=()=>fai(a)}
  function fai(a){({entra:()=>azioni.entra(a.id),tetto:()=>azioni.tetto(k,cap().n),riaccendi:()=>azioni.riaccendi(a.ids),vai:()=>{azioni.qui?.(k,CORSI[k].cap[a.i].n);porta(a.i)},via:()=>vicino(a.k,a.c),citta:()=>citta()})[a.tipo]()}

  function centra(dolce){
    const lotto=fila.children[attuale];fila.scrollTo({left:lotto.offsetLeft-(fila.clientWidth-lotto.offsetWidth)/2,behavior:dolce&&!calma?'smooth':'instant'});
    const m=lotto.querySelector('.ora')??lotto.querySelector('.corpo');if(!m)return;const r=m.getBoundingClientRect(),b=scorri.getBoundingClientRect(),q=box.querySelector('.testa').offsetHeight,z=box.querySelector('.piede').offsetHeight;
    scorri.scrollTo({top:scorri.scrollTop+r.top-b.top-q-(b.height-q-z-r.height)*.5,behavior:dolce&&!calma?'smooth':'instant'})}
  const porta=i=>{attuale=i;testa();piede();terra();centra(true)};
  function lega(){
    box.addEventListener('click',e=>{const p=e.composedPath().find(n=>n.dataset&&(n.dataset.id||n.dataset.vai||n.dataset.fondo||n.dataset.allena||n.dataset.tetto||n.dataset.posta||n.dataset.porta))||(e.target.closest?.('.citta-b'));if(!p)return;const d=p.dataset,l=p.closest('.lotto'),i=l?[...fila.children].indexOf(l):-1;if(i>=0&&i!==attuale&&!d.id)porta(i);
      if(d.id)acceso(d.id)?foglio(d.id):azioni.entra(d.id);else if(d.vai!=null)porta(+d.vai);else if(d.fondo)azioni.fondo(d.fondo);else if(d.allena)d.allena==='leggi'?letture():azioni.allena(k,cap().n,d.allena);else if(d.tetto){const x=cap();caso(CORSI[k],x).tetto?finito(x):azioni.tetto(k,x.n)}else if(d.posta)azioni.posta();else if(d.porta)porta0();else citta()});
    let att;fila.addEventListener('scroll',()=>{cancelAnimationFrame(att);att=requestAnimationFrame(()=>{const m=fila.scrollLeft+fila.clientWidth/2;let i=0,q=1e9;[...fila.children].forEach((e,j)=>{const z=Math.abs(e.offsetLeft+e.offsetWidth/2-m);if(z<q){q=z;i=j}});if(i!==attuale){attuale=i;testa();piede();terra()}})},{passive:true})}

  /* la città vista da lontano: ogni corso una via, ogni capitolo una casa */
  const VIE={Ba1:'Da zero: stipendio, banca, debiti, casa.',Ba2:'Dove mettere i soldi, e come leggere le notizie.',Nu1:'Interessi, probabilità, statistica.',Nu2:'Livello università: modelli, previsioni, strategie.'};
  function citta(){
    S=leggi();vista='citta';const luci=Object.keys(S.luci).filter(id=>CORSI[id.split('-')[0]]).length,tot=programma.reduce((a,c)=>a+c.cap.reduce((b,x)=>b+x.lez.length,0),0);
    const e=$h(`<div class="cc"><header class="cc-t"><div class="riga"><button type="button" class="tondo" data-torna="1" aria-label="Torna al palazzo">${svg('0 0 24 24','<path d="M20 12H5M11 5l-7 7 7 7" stroke-width="3"/>','width="24" height="24"')}</button><div class="tit"><small>${luci===1?'Una luce accesa':luci?`${luci} luci accese`:'Ancora nessuna luce'} su ${tot}</small><h1>La tua città</h1></div>${luci?'<button type="button" class="mostra" data-mostra="1">Mostrala</button>':''}</div></header>
      ${programma.map((c,j)=>{const fatti=c.cap.filter(x=>caso(c,x).tetto).length;return`<section class="via"><div class="via-t"><h2>${esc(c.t)}</h2><span>${fatti} ${fatti===1?'palazzo':'palazzi'} su ${c.cap.length}</span><p>${esc(VIE[c.k]??'')}</p></div>
        <div class="passeggiata" tabindex="-1"><div class="panorama" style='--n:${c.cap.length};background-image:${colline.replace('VAR1',encodeURIComponent(cielo(t)['--colle1'])).replace('VAR2',encodeURIComponent(cielo(t)['--colle2']))}'>${c.cap.map(x=>{const z=caso(c,x),W=mondo(c.k,x.n),qui=c.k===k&&x.n===cap().n;return`<button type="button" class="cella${qui?' qui':''}" data-casa="${c.k}-${x.n}" aria-label="${esc(`${x.q}, ${z.n} luci su ${z.tot}`)}"><span class="ed">${casetta(W,z.tetto?1:z.n?Math.min(.86,z.n/(z.tot+.6)):0,112)}${qui?rally('saluta','capocantiere',66):''}</span><span class="et">${esc(x.q)}</span></button>`}).join('')}</div></div></section>`}).join('')}
      ${isole.map(q=>`<button type="button" class="altri" data-isola="${esc(q.k)}"><span><b>${esc(q.t)}</b><small>${esc(q.p)}</small></span><i>${svg('0 0 24 24','<path d="M4 12h15M13 5l7 7-7 7" stroke-width="3.200"/>','width="22" height="22"')}</i></button>`).join('')}${altri?`<button type="button" class="altri" data-altri="1"><span><b>${esc(altri.t)}</b><small>${esc(altri.p)}</small></span><i>${svg('0 0 24 24','<path d="M4 12h15M13 5l7 7-7 7" stroke-width="3.200"/>','width="22" height="22"')}</i></button>`:''}</div>`);
    box.append(e);box.classList.add('lontano');e.querySelectorAll('.passeggiata').forEach(p=>{const q=p.querySelector('.qui');if(q)p.scrollLeft=q.offsetLeft-p.clientWidth/2+q.offsetWidth/2});
    e.addEventListener('click',v=>{const b=v.target.closest?.('button');if(!b)return;v.stopPropagation();const d=b.dataset;if(d.torna)vicino();else if(d.casa){const[a,n]=d.casa.split('-');vicino(a,+n)}else if(d.isola)azioni.altrove?.(d.isola);else if(d.altri)azioni.altri();else if(d.mostra)mostraCitta()});
    e.querySelector('.tondo').focus({preventScroll:true})}
  async function mostraCitta(){const f=foglio0(`<div class="f-testo quadro-m"><h2>La tua città</h2><div class="posto">La sto dipingendo…</div><button type="button" class="cta" data-manda="1" disabled>Manda l’immagine</button></div>`,'La tua città').su(()=>{}),{dipingiCitta}=await import('./quadro.js');
    const b=await dipingiCitta({vie:programma.map(c=>({t:c.t,case:c.cap.map(x=>{const z=caso(c,x);return casetta(mondo(c.k,x.n),z.tetto?1:z.n?Math.min(.86,z.n/(z.tot+.6)):0,112)})})),luci:Object.keys(S.luci).filter(id=>CORSI[id.split('-')[0]]).length});
    const im=new Image();im.src=URL.createObjectURL(b);im.alt='La tua città';f.querySelector('.posto').replaceChildren(im);const file=new File([b],'centcraft.png',{type:'image/png'}),tasto=f.querySelector('.cta');
    if(navigator.canShare?.({files:[file]})){tasto.disabled=false;tasto.onclick=()=>navigator.share({files:[file],text:azioni.indirizzo?.()??''}).catch(()=>{})}else tasto.replaceWith($h('<p class="f-conta">Tieni premuta l’immagine per salvarla o mandarla.</p>'))}
  function vicino(a=k,n=cap().n){vista='casa';const e=box.querySelector('.cc');box.classList.remove('lontano');if(a!==k||n!==cap().n){azioni.qui?.(a,n);k=a;disegna({k:a,c:n})}else e?.remove()}

  const foglio0=(dentro,nome)=>{const e=$h(`<div class="velo-f"><section class="foglio" role="dialog" aria-modal="true" aria-label="${esc(nome)}"><button type="button" class="tondo chiudi" data-chiudi="1" aria-label="Chiudi">${svg('0 0 24 24','<path d="M6 6l12 12M18 6L6 18" stroke-width="3"/>','width="20" height="20"')}</button>${dentro}</section></div>`);
    box.append(e);const via=()=>{e.classList.add('va');setTimeout(()=>e.remove(),calma?0:200)};
    const su=f=>{e.addEventListener('click',v=>{v.stopPropagation();const b=v.target.closest?.('button'),d=b?.dataset;if(v.target===e||d?.chiudi)return via();if(d)f(d,e,via)});e.querySelector('.cta')?.focus({preventScroll:true});return e};return{e,via,su}};
  const elenco=l=>`<ul class="f-sai">${l.map(t=>`<li>${svg('0 0 24 24','<path d="M5 12.500l5 5 9-11" stroke="#2c9d75" stroke-width="4"/>','width="20" height="20"')}<span>${esc(t)}</span></li>`).join('')}</ul>`;
  const cartolina=(x,posa,extra='')=>{const W=mondo(k,x.n);return`<div class="f-casa" style='background-image:${colline.replace('VAR1',encodeURIComponent(cielo(t)['--colle1'])).replace('VAR2',encodeURIComponent(cielo(t)['--colle2']))}'>${casetta(W,1,176)}${rally(posa,W.costume,132)}${extra}</div>`};
  /* la porta: la storia del capitolo, per chi vuole sapere dove entra */
  function porta0(){const x=cap(),W=mondo(k,x.n),a=mossa();
    foglio0(`${cartolina(x,'saluta')}<div class="f-testo"><small>Capitolo ${x.n}</small><h2>${esc(W.nome)}</h2><p class="f-vero">${esc(x.storia)}</p><h3>Quando esci sai</h3>${elenco(x.sai??[])}<button type="button" class="cta" data-va="1">${esc(a.t)}</button></div>`,W.nome).su((d,e)=>{if(d.va){e.remove();fai(a)}})}
  /* due letture per continuare: titolo, dove, che cosa ci trovi */
  function letture(){const x=cap();foglio0(`<div class="f-testo"><small>${esc(x.q)}</small><h2>Per continuare</h2>${x.extra.leggi.map(([t,dove,che,u])=>`<a class="lettura" href="${esc(u)}" target="_blank" rel="noopener noreferrer"><b>${esc(t)}</b><span>${esc(che)}</span><small>${esc(dove)}</small></a>`).join('')}<button type="button" class="cta" data-chiudi="1">Chiudi</button></div>`,'Per continuare').su(()=>{})}
  /* il palazzo finito */
  function finito(x){const W=mondo(k,x.n),c=CORSI[k],n=c.cap.filter(y=>caso(c,y).tetto).length,a=mossa();
    foglio0(`${cartolina(x,'festeggia')}<div class="f-testo"><h2>${esc(W.art?`${W.art} è ${W.in}!`:`${W.nome}: finito!`)}</h2><p class="f-conta">${esc(x.q.replace(/([^?!.])$/,'$1.'))} ${n===1?'Un palazzo':n+' palazzi'} su ${c.cap.length}</p><h3>Adesso sai</h3>${elenco(x.sai??[])}<button type="button" class="cta" data-va="1">${esc(a.t)}</button>${x.extra?`<button type="button" class="cta chiara" data-palestra="1">Allenati: ${x.extra.stampi} esercizi</button>`:''}<button type="button" class="cta chiara" data-mostra="1">Mostra il palazzo a qualcuno</button></div>`,W.nome).su((d,e)=>{e.remove();if(d.mostra)mostra(x);else if(d.palestra)azioni.allena(k,x.n,'palestra');else fai(a)})}
  /* il quadro da mostrare: la casa e le frasi che adesso sai */
  async function mostra(x){const f=foglio0(`<div class="f-testo quadro-m"><h2>Il tuo palazzo</h2><p class="f-conta">Chi lo guarda impara già qualcosa.</p><div class="posto">Lo sto dipingendo…</div><button type="button" class="cta" data-manda="1" disabled>Manda l’immagine</button></div>`,'Il tuo palazzo').su(()=>{});
    const{dipingi}=await import('./quadro.js'),c=CORSI[k],b=await dipingi({c,x,W:mondo(k,x.n),K:colori(mondo(k,x.n)),accese:x.lez.filter(l=>acceso(chiave(k,x.n,l.i))),muri:MURI,carte:CARTE,tetti:TETTI});
    const u=URL.createObjectURL(b),im=new Image();im.src=u;im.alt='Il tuo palazzo, con le frasi che adesso sai';f.querySelector('.posto').replaceChildren(im);const file=new File([b],'centcraft.png',{type:'image/png'}),tasto=f.querySelector('.cta');
    if(navigator.canShare?.({files:[file]})){tasto.disabled=false;tasto.onclick=()=>navigator.share({files:[file],text:`${x.lez[0].t} ${azioni.indirizzo?.()??''}`.trim()}).catch(()=>{})}
    else{tasto.replaceWith($h('<p class="f-conta">Tieni premuta l’immagine per salvarla o mandarla.</p>'))}}

  /* il foglio di una stanza accesa: quello che sai, e tre cose da farci */
  function foglio(id){
    const[a,n,i]=id.split('-'),x=CORSI[a].cap.find(y=>y.n===+n),l=x.lez.find(y=>y.i===+i),j=x.lez.indexOf(l),f=fioco(id);
    const chiedi=azioni.chiedi?.(id,l.dom),e=foglio0(`<div class="f-cose" style='background-color:${MURI[((n-1)*2+j)%MURI.length]};background-image:${carta((n-1)*2+j+ +n,mx(MURI[((n-1)*2+j)%MURI.length],'#3a4a68',.1))}'>${l.scena.map(([o])=>oggetto(o,72)).join('')}</div>
      <div class="f-testo"><small>Adesso sai</small><h2>${esc(l.adesso)}</h2>${l.sotto?.f?`<div class="f-formula"><span class="f" data-tex="${esc(l.sotto.f)}"></span><span>${esc(l.sotto.n)}</span></div>`:''}${l.vero?`<p class="f-vero"><b>Nella vita vera.</b> ${esc(l.vero)}</p>`:''}
      <button type="button" class="cta" data-uno="1">${f?'Riaccendila con una domanda':'Una domanda per ripassare'}</button>${chiedi?`<button type="button" class="cta chiara" data-chiedi="1">Chiedilo a un amico</button>`:''}<div class="due"><button type="button" data-rifai="1">Rifai la lezione</button>${l.sotto?`<button type="button" data-giu="1">Scendi alle fondamenta</button>`:''}</div></div>`,l.t)
      .su((d,e)=>{if(d.chiedi)return manda(chiedi,e);e.remove();if(d.uno)azioni.riaccendi([id]);else if(d.rifai)azioni.entra(id);else if(d.giu)azioni.fondo(id)});formule(e)}
  /* la domanda a un amico: apre il link, risponde, e scopre il tuo numero solo dopo */
  async function manda({testo,link},e){const b=e.querySelector('[data-chiedi]');
    if(navigator.share)try{await navigator.share({text:testo,url:link});return}catch(x){if(x?.name==='AbortError')return}
    try{await navigator.clipboard.writeText(testo+' '+link);b.textContent='Copiata: incollala dove vuoi'}catch{b.replaceWith($h(`<p class="copia">${esc(testo)}<br>${esc(link)}</p>`))}}
  disegna();
  const aggiorna=()=>{const prima=vista0;S=leggi();if(foto()===prima)return;const dove={k,c:cap().n},lontano=vista==='citta';disegna(dove);if(lontano)citta()};
  return{aggiorna,radice,corso:()=>k,formule:f=>{formula=f;formule(box)}}}
