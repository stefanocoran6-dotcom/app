// La schermata di un capitolo. Tre cose, sempre le stesse: un disegno da colorare, l'elenco delle lezioni, un tasto solo.
// Ogni lezione finita colora un pezzo dell'edificio, il test colora l'ultimo. Il tasto dice con parole normali che cosa viene adesso.
import {mondo,rally,sagoma} from './mondi.js';
import {mx} from './citta.js';
import {oggetto,OGG} from './oggetti.js';
const B='#191b21',R=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
const svg=(v,d,o='')=>`<svg viewBox="${v}" fill="none" stroke="${B}" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true" ${o}>${d}</svg>`;
const segno=(d,q=22,p=3)=>svg('0 0 24 24',`<path d="${d}" stroke-width="${p}"/>`,`width="${q}" height="${q}"`);
const VISTO='M5 12.500l5 5 9-11',AVANTI='M4 12h15M13 5l7 7-7 7',INDIETRO='M20 12H5M11 5l-7 7 7 7',CROCE='M6 6l12 12M18 6L6 18',GIRO='M20 11a8 8 0 1 0-2.300 6.500M20 5v6h-6';
const stella=(q,k='#ffda48')=>svg('0 0 24 24',`<path d="M12 2.500l2.900 6.200 6.800.800-5 4.600 1.300 6.700-6-3.400-6 3.400 1.300-6.700-5-4.600 6.800-.800z" fill="${k}" stroke-width="2"/>`,`width="${q}" height="${q}"`);
const esc=t=>String(t??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const $h=t=>{const e=document.createElement('template');e.innerHTML=t.trim();return e.content.firstElementChild};
export const chiave=(k,c,i)=>`${k}-${c}${i==null?'':'-'+i}`;

/* ---- l'edificio: bianco come una pagina da colorare, e colorato dal basso fin dove sei arrivato ---- */
let contatore=0;
const taglio=(W,q)=>{const[x,y,w]=sagoma(W.edificio),h=(207-y)*Math.min(1,q);return{x:x-6,y:204-h,width:w+12,height:h+6}};
const edificio=(W,q)=>{const[x,y,w,d]=sagoma(W.edificio),id='c'+ ++contatore,t=taglio(W,q);
  return`<svg class="ed" viewBox="${x-2} ${y-3} ${w+4} ${207-y}" preserveAspectRatio="xMidYMax meet" style="aspect-ratio:${w+4}/${207-y}" fill="none" stroke="${B}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true">${q<1?`<g class="bianco">${d}</g>`:''}<clipPath id="${id}"><rect ${Object.entries(t).map(([a,b])=>`${a}="${b}"`).join(' ')}/></clipPath><g clip-path="url(#${id})">${d}</g></svg>`};
const cosa=(o,q)=>{const[v,d]=OGG[o]??OGG.zero,[a,b]=v.split(' ').map(Number);return`<svg class="cosa" viewBox="-2 -2 ${a+4} ${b+4}" width="${q}" height="${q}" fill="none" stroke="${B}" stroke-width="3.200" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true">${d}</svg>`};
const festa=()=>`<div class="festa" aria-hidden="true">${R(26,i=>`<i style="--x:${(i*61)%100}%;--t:${((i*37)%14)/10}s;--k:${['#ffda48','#85eabe','#8fc5ff','#ffb4c8','#fff','#ffab8a'][i%6]};--g:${(i*47)%360}deg"></i>`)}</div>`;

let ricordo=null; // quello che era già colorato l'ultima volta che hai guardato
export function capitolo(ospite,{programma,leggi,azioni,altri}){
  const radice=ospite.shadowRoot??ospite.attachShadow({mode:'open'}),calma=matchMedia('(prefers-reduced-motion:reduce)').matches,CORSI=Object.fromEntries(programma.map(c=>[c.k,c]));
  let formula,S=leggi(),k=CORSI[S.qui?.k]?S.qui.k:programma[0].k,qui=0,box,elenco=false,rimandato=false;
  const fatta=id=>!!S.fatte[id],sbiadita=id=>!!S.fatte[id]?.sbiadita,cap=()=>CORSI[k].cap[qui];
  const conta=(c,x)=>{const L=x.lez.map(l=>chiave(c.k,x.n,l.i)),n=L.filter(fatta).length,test=!!S.test[chiave(c.k,x.n)];return{n,tot:L.length,test,tutte:n===L.length,poi:x.lez.find(l=>!fatta(chiave(c.k,x.n,l.i))),quota:test?1:n/(L.length+1)}};

  /* che cosa si fa adesso: una cosa sola */
  function mossa(){
    const c=CORSI[k],x=cap(),s=conta(c,x),vecchie=programma.flatMap(a=>a.cap.flatMap(y=>y.lez.map(l=>chiave(a.k,y.n,l.i)).filter(sbiadita)));
    // un giro di ripasso al giorno, mai più di cinque domande, e si può saltare
    if(vecchie.length&&!S.ripassato&&!rimandato){const ids=vecchie.slice(0,5),n=ids.length;return{tipo:'ripasso',ids,t:n===1?'Ripasso: 1 domanda':`Ripasso: ${n} domande`,altro:'Dopo'}}
    if(s.poi){const id=chiave(k,x.n,s.poi.i);return{tipo:'entra',id,t:`${S.aMeta===id?'Continua':'Inizia'} la lezione ${s.poi.i}`}}
    if(!s.test)return{tipo:'test',t:'Inizia il test'};
    const y=c.cap[qui+1];if(y)return{tipo:'vai',k,c:y.n,t:`Vai al capitolo ${y.n}`};
    const d=programma[programma.indexOf(c)+1];return d?{tipo:'vai',k:d.k,c:d.cap[0].n,t:`Avanti: ${d.t}`}:{tipo:'altri',t:'Scegli un’altra materia'}}
  const fai=a=>({entra:()=>azioni.entra(a.id),test:()=>azioni.test(k,cap().n),ripasso:()=>azioni.ripassa(a.ids),vai:()=>porta(a.k,a.c),altri:()=>azioni.altri()})[a.tipo]();
  const porta=(a,n)=>{azioni.qui?.(a,n);disegna({k:a,c:n})};

  /* Rally parla solo quando c'è qualcosa da sapere */
  const mie=a=>(a.ids??[]).some(id=>id.startsWith(chiave(k,cap().n)+'-'));
  function voce(a,nuove,tornate){
    const s=conta(CORSI[k],cap()),tutte=Object.keys(S.fatte).length;
    if(!tutte)return'Ogni lezione colora un pezzo. Partiamo!';
    if(nuove&&tutte===1)return'Il primo pezzo è colorato! Ogni lezione ne colora un altro.';
    if(a.tipo==='ripasso')return mie(a)?'Questi colori stanno sbiadendo. Ripassiamo?':'Prima un ripasso veloce!';
    if(tornate&&!nuove)return'Fatto! I colori sono tornati vivi.';
    if(a.tipo==='test')return'Manca solo il test, e il disegno è finito.';
    if(nuove)return s.tot-s.n===1?'Un altro pezzo! Ne manca uno, poi il test.':'Un altro pezzo colorato!';
    return''}

  function riga(c,x,l,a){
    const id=chiave(c.k,x.n,l.i),si=fatta(id),da=a.tipo==='ripasso'&&a.ids.includes(id),ora=a.tipo==='entra'&&a.id===id;
    return`<li class="riga${si?' si':''}${da?' ripassa':''}${ora?' ora':''}"><button type="button" data-id="${id}" aria-label="${esc(`Lezione ${l.i}: ${l.t}. ${da?'Da ripassare':si?'Fatta':ora?'Tocca a questa':'Da fare'}`)}">
      <i class="n">${da?segno(GIRO,17,3):si?segno(VISTO,17,4):l.i}</i><span class="t"><b>${esc(l.t)}</b>${da?'<small>Da ripassare</small>':ora?'<small>4 minuti</small>':''}</span>${cosa((l.scena?.[0]??['zero'])[0],36)}</button></li>`}

  function disegna(dove){
    S=leggi();dove??=S.qui;k=CORSI[dove?.k]?dove.k:k;const c=CORSI[k],i=c.cap.findIndex(x=>x.n===dove?.c);qui=i>=0?i:Math.max(0,c.cap.findIndex(x=>!conta(c,x).test));
    const x=cap(),W=mondo(k,x.n),s=conta(c,x),a=mossa(),ora=new Set([...Object.keys(S.fatte),...Object.keys(S.test).map(t=>t+'-t')]),vive=new Set(Object.keys(S.fatte).filter(id=>!sbiadita(id))),
      nuove=ricordo?[...ora].filter(z=>!ricordo.ora.has(z)&&z.startsWith(chiave(k,x.n)+'-')):[],tornate=!!ricordo&&[...vive].some(id=>ricordo.ora.has(id)&&!ricordo.vive.has(id));ricordo={ora,vive};
    const finitoOra=nuove.some(z=>z.endsWith('-t')),lezioniOra=nuove.filter(z=>!z.endsWith('-t')).length,prima=finitoOra?(lezioniOra?Math.max(0,s.n-lezioniOra)/(s.tot+1):s.tot/(s.tot+1)):Math.max(0,s.n-lezioniOra)/(s.tot+1),parla=voce(a,lezioniOra&&!finitoOra,tornate);
    const e=$h(`<div class="pz${W.notte?' notte':''}" style='${Object.entries(W.css).filter(([z])=>/tinta|scritta$/.test(z)).map(([z,v])=>`${z}:${v}`).join(';')}'>
      <section class="scena" aria-label="${esc(`${x.q}: ${s.test?'finito':`${s.n} lezioni su ${s.tot}`}`)}">${W.fondale()}
        <header class="testa"><div class="tit"><small>Capitolo ${x.n} di ${c.cap.length}</small><h1 style="--h:${x.q.length>27?21:x.q.length>18?24:27}px">${esc(x.q)}</h1></div><button type="button" class="pillola" data-elenco="1">${svg('0 0 24 24','<path d="M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z" fill="#fff" stroke-width="2.400"/>','width="18" height="18"')}Capitoli</button></header>
        <div class="spazio"><div class="posto${mie(a)?' stinto':tornate?' rivive':''}${parla?' parla':''}">${edificio(W,nuove.length&&!calma?prima:s.quota)}<div class="chi">${rally(a.tipo==='ripasso'?'pensa':s.test||nuove.length||tornate?'festeggia':'saluta',W.costume,96)}${parla?`<p class="fumetto" role="status">${esc(parla)}</p>`:''}</div></div></div></section>
      <section class="sotto"><ol class="lista">${x.lez.map(l=>riga(c,x,l,a)).join('')}
        <li class="riga test${s.test?' si':''}${a.tipo==='test'?' ora':''}"><button type="button" data-test="1" aria-label="Test del capitolo. ${s.test?'Superato':'5 domande, ne bastano 4 giuste'}"><i class="n">${s.test?segno(VISTO,17,4):stella(19,a.tipo==='test'?'#fff':'#ffda48')}</i><span class="t"><b>Test del capitolo</b><small>${s.test?'Superato':s.tutte?'5 domande, ne bastano 4 giuste':'Sai già tutto? Fallo subito'}</small></span></button></li></ol>
        <footer class="piede"><button type="button" class="vai">${esc(a.t)}</button>${a.altro?`<button type="button" class="dopo">${esc(a.altro)}</button>`:''}</footer></section></div>`);
    radice.querySelector('.pz')?.remove();radice.append(e);box=e;
    e.querySelector('.vai').onclick=()=>fai(a);const d=e.querySelector('.dopo');if(d)d.onclick=()=>{rimandato=true;disegna({k,c:cap().n})};
    e.querySelector('.lista').onclick=v=>{const b=v.target.closest('button');if(!b)return;if(b.dataset.test)s.test?finito(x):azioni.test(k,x.n);else if(fatta(b.dataset.id))foglio(b.dataset.id);else azioni.entra(b.dataset.id)};
    e.querySelector('[data-elenco]').onclick=()=>capitoli();
    const l=e.querySelector('.lista'),m=e.querySelector('.ora,.ripassa');if(m&&l.scrollHeight>l.clientHeight+4)l.scrollTop=m.offsetTop-l.offsetTop-(l.clientHeight-m.offsetHeight)*.45;
    if(nuove.length&&!calma)colora(W,prima,s.quota,finitoOra,x)}

  /* il colore sale: si vede che cosa hai appena guadagnato */
  function colora(W,da,a,finale,x){
    const r=box.querySelector('.ed rect'),e=box,t0=performance.now()+450;e.classList.add('sale');
    const passo=t=>{if(!r.isConnected)return;const f=Math.max(0,Math.min(1,(t-t0)/1100)),q=da+(a-da)*(1-(1-f)**3),z=taglio(W,q);r.setAttribute('y',z.y);r.setAttribute('height',z.height);f<1&&requestAnimationFrame(passo)};requestAnimationFrame(passo);
    if(finale){box.insertAdjacentHTML('beforeend',festa());setTimeout(()=>e.querySelector('.festa')?.remove(),5200);setTimeout(()=>e.isConnected&&!elenco&&finito(x),2500)}}

  /* tutti i capitoli: un album di disegni, da colorare uno alla volta */
  const CHE={Ba1:'Da zero: stipendio, banca, debiti, casa.',Ba2:'Dove mettere i soldi, e come leggere le notizie.',Nu1:'Interessi, probabilità, statistica.',Nu2:'I più difficili: modelli, previsioni, strategie.'};
  function capitoli(){
    S=leggi();elenco=true;const tot=programma.reduce((a,c)=>a+c.cap.length,0),finiti=programma.reduce((a,c)=>a+c.cap.filter(x=>conta(c,x).test).length,0);
    const e=$h(`<div class="album"><header class="a-t"><button type="button" class="tondo" data-torna="1" aria-label="Torna al capitolo">${segno(INDIETRO,24)}</button><div class="tit"><h1>Capitoli</h1><small>${finiti?`${finiti} ${finiti===1?'finito':'finiti'} su ${tot}`:'Tocca quello che vuoi imparare'}</small></div>${finiti?'<button type="button" class="pillola" data-mostra="1">Fai vedere</button>':''}</header>
      ${programma.map(c=>`<section class="corso"><h2>${esc(c.t)}</h2><p>${esc(CHE[c.k]??'')}</p><div class="griglia">${c.cap.map((x,j)=>{const z=conta(c,x),W=mondo(c.k,x.n),io=c.k===k&&x.n===cap().n;return`<button type="button" class="cella${z.test?' si':z.n?' parte':''}${io?' io':''}" data-capitolo="${c.k}-${x.n}" aria-label="${esc(`Capitolo ${x.n}: ${x.q}. ${z.test?'Finito':`${z.n} lezioni su ${z.tot}`}`)}"><span class="foto" style="--tinta:${z.n||z.test?W.css['--tinta']:'#eef2f8'}">${edificio(W,z.quota)}${z.test?`<i class="n">${segno(VISTO,15,4)}</i>`:''}</span><b>${esc(x.q)}</b><small>${z.test?'Finito':z.n?`${z.n} su ${z.tot}`:`${z.tot} lezioni`}</small></button>`}).join('')}</div></section>`).join('')}
      ${altri?`<button type="button" class="altri" data-altri="1"><span><b>${esc(altri.t)}</b><small>${esc(altri.p)}</small></span>${segno(AVANTI,24)}</button>`:''}</div>`);
    box.append(e);const io=e.querySelector('.io');if(io)e.scrollTop=io.offsetTop-e.clientHeight*.4;
    e.onclick=v=>{const d=v.target.closest('button')?.dataset;if(!d)return;if(d.torna){elenco=false;e.remove()}else if(d.capitolo){elenco=false;const[a,n]=d.capitolo.split('-');porta(a,+n)}else if(d.altri)azioni.altri();else if(d.mostra)mostraAlbum()}}

  /* ---- i fogli che salgono dal basso ---- */
  const foglio0=(dentro,nome,f=()=>{})=>{const e=$h(`<div class="velo-f"><section class="foglio" role="dialog" aria-modal="true" aria-label="${esc(nome)}"><button type="button" class="tondo chiudi" data-chiudi="1" aria-label="Chiudi">${segno(CROCE,20)}</button>${dentro}</section></div>`);
    box.append(e);ospite.dataset.foglio=1;const togli=e.remove.bind(e);e.remove=()=>{togli();if(!box.querySelector('.velo-f'))delete ospite.dataset.foglio};
    const via=()=>{e.classList.add('va');setTimeout(()=>e.remove(),calma?0:200)};
    e.addEventListener('click',v=>{v.stopPropagation();const d=v.target.closest?.('button')?.dataset;if(v.target===e||d?.chiudi)return via();if(d)f(d,e)});e.querySelector('.cta')?.focus({preventScroll:true});return e};
  // la formula si stringe finché ci sta, e si rimisura quando arrivano i suoi caratteri
  const formule=q=>formula&&q.querySelectorAll('[data-tex]').forEach(e=>{const f=formula(e.dataset.tex),misura=()=>{f.style.fontSize='';const z=e.clientWidth/f.scrollWidth;if(z<1)f.style.fontSize=Math.max(.6,z*.99)+'em'};f.className='tex';e.replaceChildren(f);misura();document.fonts.ready.then(misura)});
  const sai=l=>`<ul class="f-sai">${l.map(t=>`<li>${svg('0 0 24 24',`<path d="${VISTO}" stroke="#2c9d75" stroke-width="4"/>`,'width="20" height="20"')}<span>${esc(t)}</span></li>`).join('')}</ul>`;
  /* una lezione già fatta */
  function foglio(id){
    const[a,n,i]=id.split('-'),x=CORSI[a].cap.find(y=>y.n===+n),l=x.lez.find(y=>y.i===+i),W=mondo(a,+n),chiedi=azioni.chiedi?.(id,l.dom);
    formule(foglio0(`<div class="f-cose" style="background:${W.css['--tinta']}">${l.scena.map(([o])=>oggetto(o,72)).join('')}</div>
      <div class="f-testo"><small>Lezione ${l.i}, fatta. Adesso sai:</small><h2>${esc(l.adesso)}</h2>${l.sotto?.f?`<div class="f-formula"><span class="f" data-tex="${esc(l.sotto.f)}"></span><span>${esc(l.sotto.n)}</span></div>`:''}
      <button type="button" class="cta" data-uno="1">Ripassa con una domanda</button>${chiedi?'<button type="button" class="cta chiara" data-chiedi="1">Chiedilo a un amico</button>':''}<div class="due"><button type="button" data-rifai="1">Rifai la lezione</button>${l.sotto?'<button type="button" data-giu="1">Approfondisci</button>':''}</div></div>`,l.t,
      (d,e)=>{if(d.chiedi)return manda(chiedi,e);e.remove();if(d.uno)azioni.ripassa([id]);else if(d.rifai)azioni.entra(id);else if(d.giu)azioni.fondo(id)}))}
  /* il capitolo finito */
  function finito(x){const W=mondo(k,x.n),a=mossa(),poi=a.tipo==='test'||a.tipo==='entra'?null:a;
    foglio0(`<div class="f-casa" style="--tinta:${W.css['--tinta']}">${W.fondale()}<div class="posto">${edificio(W,1)}${rally('festeggia',W.costume,104)}</div></div><div class="f-testo"><small>Capitolo ${x.n} finito</small><h2>${esc(x.q)}</h2><h3>Adesso sai</h3>${sai(x.sai??[])}${poi?`<button type="button" class="cta" data-va="1">${esc(poi.t)}</button>`:''}<button type="button" class="cta chiara" data-mostra="1">Fai vedere il disegno</button></div>`,x.q,(d,e)=>{if(d.va){e.remove();fai(poi)}else if(d.mostra){e.remove();mostra(x)}})}
  /* l'immagine da mandare */
  async function quadro(nome,testo,fai0){
    const f=foglio0(`<div class="f-testo quadro-m"><h2>${esc(nome)}</h2><div class="attesa">Un attimo…</div><button type="button" class="cta" disabled>Manda l’immagine</button></div>`,nome),b=await fai0(await import('./quadro.js')),im=new Image();
    im.src=URL.createObjectURL(b);im.alt=nome;f.querySelector('.attesa').replaceChildren(im);const file=new File([b],'centcraft.png',{type:'image/png'}),tasto=f.querySelector('.cta');
    if(navigator.canShare?.({files:[file]})){tasto.disabled=false;tasto.onclick=()=>navigator.share({files:[file],text:testo}).catch(()=>{})}else tasto.replaceWith($h('<p class="f-conta">Tieni premuta l’immagine per salvarla o mandarla.</p>'))}
  const mostra=x=>{const c=CORSI[k];return quadro(x.q,`${x.lez[0].t} ${azioni.indirizzo?.()??''}`.trim(),m=>m.dipingi({titolo:x.q,W:mondo(k,x.n),quota:conta(c,x).quota,frasi:x.lez.filter(l=>fatta(chiave(k,x.n,l.i))).map(l=>l.adesso)}))};
  const mostraAlbum=()=>quadro('I miei disegni',azioni.indirizzo?.()??'',m=>m.dipingiAlbum({pagine:programma.map(c=>({t:c.t,disegni:c.cap.map(x=>({W:mondo(c.k,x.n),quota:conta(c,x).quota}))}))}));
  /* la domanda a un amico: apre il link, risponde, e scopre il tuo numero solo dopo */
  async function manda({testo,link},e){const b=e.querySelector('[data-chiedi]');
    if(navigator.share)try{await navigator.share({text:testo,url:link});return}catch(x){if(x?.name==='AbortError')return}
    try{await navigator.clipboard.writeText(testo+' '+link);b.textContent='Copiata: incollala dove vuoi'}catch{b.replaceWith($h(`<p class="copia">${esc(testo)}<br>${esc(link)}</p>`))}}

  const foto=()=>JSON.stringify([S.fatte,S.test,S.ripassato]);let vista;
  disegna();vista=foto();
  const aggiorna=()=>{S=leggi();const n=foto();if(n===vista)return;vista=n;const aperto=elenco;disegna({k,c:cap().n});if(aperto)capitoli()};
  return{aggiorna,radice,corso:()=>k,formule:f=>{formula=f}}}
