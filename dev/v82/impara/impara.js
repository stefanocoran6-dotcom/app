function descrivi91(e,s){
 if(e.screen==='lezione'&&e.tipo==='Lezione')return e.l.minutes+' min';
 if(e.screen==='titolo90'){
  const a=statoTitoli90(s).casi?.[e.params.id];
  if(a?.aperta||a?.fase)return [0,1].filter(i=>a?.[i]?.consegnata||a?.[i]?.solo).length+' di 2 prove svolte';
 }
 return e.obiettivo;
}
function Etichetta91({p}){
 return html`<div class="conta91" aria-label="Totali del percorso"><span><b>${p.ok}/${p.lezioni}</b> lezioni</span><span><b>${p.fatte}/${p.attivita}</b> attività svolte</span></div>`;
}
function Vai91({nav,r,e}){
 if(!e)return null;
 return html`<button type="button" class="vai91" onClick=${()=>apriPasso91(nav,r,e)}>
   <span><small>Prossimo passo · ${e.tipo}</small><strong>${e.titolo}</strong></span>${Ico(Play,20)}
 </button>`;
}
function Avviso91({p,nav}){
 if(!p.ripasso.length)return null;
 return html`<button type="button" class="avviso91" onClick=${()=>nav.go('riprendi91',{rid:p.r.id})}>
  ${Ico(History,18)}<span>${plural(p.ripasso.length,'attività da rivedere','attività da rivedere')}</span>${Ico(ChevronRight,17)}
 </button>`;
}
function Riprendi91({nav,rid}){
 const s=useS2(),r=rotta79(rid),p=piano91(r,s);
 return html`<${Page79} nav=${nav} title="Da rivedere" tag=${titolo79(r)} color="#ffdfa3" pose="insegna">
  <p class="copy79">Qui trovi tentativi con errori, aiuti o un’autovalutazione da migliorare. Per i casi scritti il giudizio è tuo. Riprovare conserva le lezioni che hai già finito.</p>
  ${!p.ripasso.length&&html`<h2>Nessuna attività da rivedere</h2>`}
  ${p.ripasso.map(e=>html`<${Item79} key=${e.id} icon=${History} color="#ffdfa3" title=${e.titolo} sub=${e.tipo+' · '+e.x.corso.title} click=${()=>apriPasso91(nav,r,e)}/>`)}
 <//>`;
}
function Learn82({nav}){
 const s=useS2();useTick();
 const r=attiva79(),p=piano91(r,s),e=p.prossimo,x=e?.x||r.caps.at(-1);
 const path=()=>nav.go('tappe79',{rid:r.id}),unit=()=>apri78(nav,x);
 const last=lessonByKey(s.seen?.[s.cur]),outside=last&&!isHad(last.key)&&!r.caps.some(a=>a.u===last.unit);
 const pratica=e&&e.screen!=='lezione',titolo=e?.titolo||'Percorso completato!';
 const label=!e?'Rivedi le tappe':pratica?(p.aperto===e?'Riprendi l’attività':'Inizia l’attività'):e.tipo==='Prova scritta'?(s.bozze83?.[e.key]?'Riprendi la prova':'Inizia la prova'):s.passi83?.[e.key]||p.aperto===e?'Riprendi la lezione':'Inizia la lezione';
 const traccia=useRef(null);
 useEffect(()=>{
   const el=traccia.current,adesso=el?.querySelector('[aria-current]');
   if(!adesso)return;
   // Ricentra alla rotazione senza ostacolare lo scorrimento manuale.
   const centra=()=>{if(el.clientWidth)el.scrollLeft=Math.max(0,adesso.offsetLeft-(el.clientWidth-adesso.offsetWidth)/2)};
   centra();
   if(typeof ResizeObserver==='undefined'){
    window.addEventListener('resize',centra);
    return ()=>window.removeEventListener('resize',centra);
   }
   const osserva=new ResizeObserver(centra);
   osserva.observe(el);
   return ()=>osserva.disconnect();
 },[e?.id]);
 const gruppo=sezione91(x), svolti=gruppo.filter(a=>p.esiti.get(a)).length;
 const rimaste=p.fila.slice(1,3);
 return html`<${Frame82} nav=${nav} tab="home">
  <header class="learn82 guida91">
   <div class="between82"><${Wordmark} size=${27}/><${StatPill} streak=${streakDays()} xp=${K.stats?.xp||0}/></div>
   <div class="land82">
    <div><button type="button" class="chip82" onClick=${path}>${titolo79(r)} ${Ico(ChevronDown,16)}</button>
     ${e&&html`<div class="tipo91">${e.tipo}${!pratica&&' · '+e.l.minutes+' min'}</div>`}
     <h1 class=${titolo.length>34?'long82':''}>${titolo}</h1>
     ${pratica&&html`<small class="meta91">${descrivi91(e,s)}</small>`}
    </div>
    <${Rally} pose=${e?'saluta':'festeggia'} alt="Rally"/>
   </div>
   <${Cta82} action=${e?()=>apriPasso91(nav,r,e):path}>${label}<//>
  </header>
  <div class="learning82">
   <section>
    <div class="between82"><span class="eyebrow82">Capitolo ${r.caps.indexOf(x)+1} di ${r.caps.length}</span>
     <button class="link82" onClick=${path}>${Ico(List79,17)} Le tappe</button></div>
    <button class="between82 chapter82" onClick=${unit}><h2>${x.q}</h2><b>${svolti}/${gruppo.length} passi</b></button>
    <div class="traccia91 track81" ref=${traccia} aria-label="Passi del capitolo">
     ${gruppo.map((a,i)=>html`<button type="button" key=${a.id} onClick=${()=>apriPasso91(nav,r,a)}
       class=${p.esiti.get(a)?(p.esiti.get(a)===2?'rivedi91':'fatto91'):a===e?'oggi91':''} aria-current=${a===e?'step':undefined}
       aria-label=${(i+1)+'. '+a.tipo+' · '+a.titolo+(p.esiti.get(a)===2?' · Da rivedere':p.esiti.get(a)?' · Svolto':'')}>
      ${a===e?html`<${Coin81} size=${46}/>`:html`<span>${p.esiti.get(a)?Ico(p.esiti.get(a)===2?History:Check,17,3):i+1}</span>`}</button>`)}
    </div>
    <${Etichetta91} p=${p}/>
    ${e&&html`<${Partenza93} nav=${nav} key=${x.u.id} codice=${x.n===1?x.corso.code:x.corso.code+'-'+x.n}/>`}<${Avviso91} p=${p} nav=${nav}/>
   </section>
   <section>
    <div class="between82"><h2>${rimaste.length?'A seguire':'Il capitolo'}</h2><button class="link82" onClick=${unit}>Vedi capitolo ${Ico(ChevronRight,16)}</button></div>
    ${rimaste.map(a=>html`<${Row82} key=${a.id} icon=${a.screen==='lezione'?Book79:ListChecks} color=${a.screen==='lezione'?'#dfedff':'#fff0ad'}
      title=${a.titolo} sub=${a.tipo+' · '+(a.x===x?'In questo capitolo':a.x.q)} click=${()=>apriPasso91(nav,r,a)}/>`)}
    ${!rimaste.length&&html`<${Row82} icon=${Book79} title="Lezioni e attività" sub=${x.corso.title} click=${unit}/>`}
    <${Oggi83} nav=${nav}/><${Fuori91} s=${s} nav=${nav} r=${r} last=${outside?last:null}/>
   </section>
  </div>
  <button class="explore82" onClick=${()=>nav.go('catalogo')}>${Ico(Compass,21)} <span class="flex82">Esplora i percorsi</span>${PathIco(D_ARROW,19,2.4)}</button>
 <//>`;
}
function Fuori91({nav,s,r,last}){
 const o=s.cammino91?.ultima;
 const altra=o!=null&&o!==r.id&&rotte79().find(a=>a.id===o);
 const a=altra&&piano91(altra,s).prossimo;
 if(a&&!r.caps.includes(a.x))return html`<${Row82} icon=${History} color="#eee8ff" title=${a.titolo} sub=${'Riprendi · '+titolo79(altra)} click=${()=>apriPasso91(nav,altra,a)}/>`;
 return last?html`<${Row82} icon=${History} color="#eee8ff" title=${last.title} sub="Riprendi fuori dal percorso" click=${()=>openLesson79(nav,last)}/>`:null;
}
function Corso79({nav,code}){
 const s=useS2(),c=mappa().corsi[code],r=rotta79(code),p=piano91(r,s),attivo=attiva79()===r;
 return html`<${Page79} nav=${nav} title=${c.title} tag=${c.mat.nome} color=${c.mat.color} pill=${LIVELLI79[c.g]} tabs=${true}>
   <div class="between79"><h2>${capitoli79(c.caps.length)}</h2><small>${p.ok} di ${lezioni79(p.lezioni)}</small></div>
   <${Meter79} done=${p.ok} total=${p.lezioni}/>
   <div class="sintesi91">${p.fatte} di ${p.attivita} attività svolte</div>
   <${Vai91} nav=${nav} r=${r} e=${p.prossimo}/>
   ${attivo?html`<div class="segui91">${Ico(Check,16)} Percorso attivo in Impara<button class="o-link" onClick=${()=>nav.go('obiettivo79')}>Cambia obiettivo</button></div>`:html`<button type="button" class="o-link" onClick=${()=>fissa79(nav,r)}>Segui questo corso in home</button>`}
   <${Avviso91} p=${p} nav=${nav}/>
   <${Partenza93} nav=${nav} key=${code} codice=${code}/>
   <${Capitoli92} nav=${nav} p=${p} caps=${c.caps} raggruppa=${true}/>
   <details class="extra91"><summary>Strumenti e approfondimenti</summary>
     <${Porta86} nav=${nav} code=${code}/><${Invito84} code=${code} nav=${nav}/>
     <${InvitoScritto83} c=${c} nav=${nav}/>
   </details>
   <button class="o-link" onClick=${()=>nav.go('schedaMateria',{id:c.mat.sig,corso:code})}>Obiettivi e prerequisiti</button>
 <//>`;
}
function Capitolo91({nav,u,curRef,stato,r,p}){
 const {v:gruppo,prossima:passo,avviato}=stato,ls=unitLessons(u);
 const varianti=ls.filter(l=>casiLezione91.has(l.key));
 return html`<section class="cap91">
   <div class="between79"><h2 class="o-h2">Lezioni e attività</h2><small>${gruppo.filter(e=>p.esiti.get(e)).length} di ${gruppo.length}</small></div>
   <div class="linea92">
    ${passo&&html`<${Richiamo93} key=${passo.id} target=".scelta91 .num91"/>`}
    ${gruppo.map((e,i)=>{
     const attuale=e===passo,v=p.esiti.get(e),riprendi=attuale&&avviato;
     return html`<button key=${e.id} type="button" ref=${attuale?curRef:undefined} aria-current=${attuale?'step':undefined}
       class=${'riga91'+(attuale?' scelta91':'')+(v===1?' fatta91':v===2?' rivedi91':'')} onClick=${()=>apriPasso91(nav,r,e)}>
      <span class=${'num91'+(attuale?' conC92':'')}>${attuale?html`<${Coin81} size=${50}/>`:v===1?Ico(Check,19,3):v===2?Ico(History,18):i+1}</span>
      <span class="scheda92"><strong>${e.titolo}</strong>
       <small>${e.tipo}${v===2?' · Da rivedere':v===1?' · Fatto':e.screen==='lezione'?' · '+e.l.minutes+' min':''}</small>
       ${attuale&&html`<span class="azione91">${riprendi?'Riprendi':'Inizia'}</span>`}</span>
     </button>`;
    })}
   </div>
   ${varianti.length>0&&html`<details class="extra91"><summary>Esercitati ancora</summary>
     ${varianti.map(l=>html`<button key=${l.key} type="button" class="o-link" onClick=${()=>nav.go('casi84',{lezione:l.key})}>${l.title} · ${plural(casiLezione91.get(l.key).length,'caso','casi')}</button>`)}
   </details>`}
 </section>`;
}

