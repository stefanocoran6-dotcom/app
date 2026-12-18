// Attività facoltative. Non cambiano l'ordine delle lezioni, i voti o gli ID.
function Formula93({tex,nota=''}) {
 return tex?html`<${Riga90} riga=${[tex,inChiaro82(tex),nota]}/>`:null;
}
function Partenza93({codice,nav}){
 const a=aperture93[codice],s=useS2();
 const [aperto,apri]=useState(false);
 if(!a)return null;
 const scelta=s.partenze93?.[codice],fatta=Number.isInteger(scelta)&&!!a.opzioni[scelta];
 const salva=i=>s2set(v=>({partenze93:{...v.partenze93,[codice]:i}}));
 const basi=mappa().corsi[codice]?.pre||[];
 const obiettivo=codice.includes('-')?'Approfondisci':'Parti da zero';
 return html`<details class="inizio93" onToggle=${e=>apri(e.currentTarget.open)}>
  <summary><small>${obiettivo}${fatta?(scelta===a.ok?' · Risolto':' · Riprova'):''}</small><strong>${a.titolo}</strong></summary>
  ${aperto&&html`<div class="p84 atl90">
    <p>${a.inizio}</p>
    ${nav&&basi.length>0&&html`<details class="ripasso93">
     <summary>Quali basi mi servono?</summary>
     ${basi.map(([id,da,a])=>{
      const c=mappa().corsi[id];
      if(!c)return null;
      const caps=da?c.caps.slice(da-1,a):c.caps;
      const primo=caps.find(x=>!capFatto(x))||caps[0];
      return html`<button type="button" class="voce84" key=${id} onClick=${()=>apri78(nav,primo)}>
       <small>${c.title}${da?' · '+(da===a?'Capitolo '+da:'Capitoli '+da+'–'+a):''}</small>
       <span>${primo.q} →</span>
      </button>`;
     })}
    </details>`}
    <p>${a.simboli}</p>
    <${Formula93} tex=${a.formula}/>
    <${Formula93} tex=${a.esempio} nota=${a.lettura}/>
    ${!a.esempio&&html`<p>${a.lettura}</p>`}
    <div class="problema84"><small>Ora prova tu</small><h3>${a.prova}</h3></div>
    ${a.opzioni.map(([t],i)=>html`<button type="button" class=${'opz84 risposta90'+(fatta?(i===a.ok?' giusta90':i===scelta?' errore90':''):'')}
     key=${i} disabled=${fatta} aria-pressed=${scelta===i} onClick=${()=>salva(i)}>${t}</button>`)}
    ${fatta&&html`<div class="nota84" role="status">
      <b>${scelta===a.ok?'Esatto':'Rivedi la scelta'}</b><p>${a.opzioni[scelta][1]}</p>
      ${scelta!==a.ok&&html`<b>Risposta corretta · ${a.opzioni[a.ok][0]}</b>`}
      <${Formula93} tex=${a.soluzione} nota=${a.perche}/>
      ${!a.soluzione&&html`<p>${a.perche}</p>`}
      <button type="button" class="link84" onClick=${()=>salva(null)}>Riprova</button>
    </div>`}
  </div>`}
 </details>`;
}
// La moneta resta raggiungibile mentre si scorre un indice lungo.
// La barra compare solo dopo l’ingresso nell’elenco e fuori vista del passo.
function Richiamo93({target}){
 const nodo=useRef(null),[fuori,aggiorna]=useState(0);
 useEffect(()=>{
  const indice=nodo.current?.parentElement,sc=indice?.closest('.o-scroll');
  const passo=indice?.querySelector(target);
  if(!sc||!passo)return;
  const leggi=()=>{
   const r=passo.getBoundingClientRect(),v=sc.getBoundingClientRect();
   const dentro=indice.getBoundingClientRect().top<=v.top;
   aggiorna(dentro&&r.bottom<=v.top?1:dentro&&r.top>v.bottom-70?-1:0);
  };
  leggi();
  sc.addEventListener('scroll',leggi,{passive:true});
  const ro=typeof ResizeObserver==='function'?new ResizeObserver(leggi):null;
  ro?.observe(sc);ro?.observe(indice);
  const io=typeof IntersectionObserver==='function'?new IntersectionObserver(leggi,{root:sc}):null;
  io?.observe(passo);io?.observe(indice);
  return ()=>{sc.removeEventListener('scroll',leggi);ro?.disconnect();io?.disconnect()};
 },[target]);
 function torna(){
  const t=nodo.current.parentElement.querySelector(target);
  const b=t?.closest('button')||t?.querySelector('button');
  b?.scrollIntoView({block:'center',behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});
  b?.focus({preventScroll:true});
 }
 return html`<div ref=${nodo} class="torna93">
  ${fuori!==0&&html`<button type="button" onClick=${torna} aria-label="Vai al prossimo passo">
   <${Coin81} size=${35}/>${fuori===1?'Torna al prossimo passo':'Vai al prossimo passo'}<span aria-hidden="true">${fuori===1?'↑':'↓'}</span>
  </button>`}
 </div>`;
}
