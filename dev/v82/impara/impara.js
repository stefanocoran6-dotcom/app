function Vai91({nav,r,e}){
 if(!e)return null;
 return html`<button type="button" class="vai91" onClick=${()=>apriPasso91(nav,r,e)}>
   <span><small>Continua a studiare · ${e.tipo}</small><strong>${e.titolo}</strong></span>${Ico(Play,20)}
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
// Il segnalibro di un obiettivo può iniziare a metà di un corso.
// Spostiamo la C sulla stessa lezione di Impara mantenendo i totali del corso.
function corso94(c,s=s2get()){
 const attivo=attiva79(),piano=piano91(attivo,s),locale=rotta79(c.code);
 const mio=(piano.prossimo?.x||attivo.caps.at(-1)).corso===c;
 const base=attivo===locale?piano:piano91(locale,s);
 const r=mio&&piano.prossimo?attivo:locale;
 const e=r===locale?base.prossimo:piano.prossimo;
 return {p:e===base.prossimo?base:{...base,prossimo:e},r,e,mio};
}
function punto94(x){
 return html`<span class="punto94"><${Coin81} size=${48}/>
    <span><small>Capitolo ${x.n} di ${x.corso.caps.length}</small>${x.q}</span>
 </span>`;
}
function Learn82({nav}){
 const s=useS2();useTick();
 const r=attiva79(),e=piano91(r,s).prossimo,x=e?.x||r.caps.at(-1),c=x.corso;
 const apri=()=>nav.go('corso79',{code:c.code});
 const studia=e?()=>apriPasso91(nav,r,e):apri;
 const q=quartiere95(c,corso94(c,s).p,s);
 const titolo=e?.titolo||(r.course?'Corso completato!':'Obiettivo raggiunto!');
 return html`<${Frame82} nav=${nav} tab="home">
  <header class="learn82 guida91 inizioCitta95">
   <div class="between82"><${Wordmark} size=${27}/><${StatPill} streak=${streakDays()} xp=${K.stats?.xp||0}/></div>
   <div class="land82">
    <div>
     ${e&&html`<div class="tipo91">${e.tipo}${e.screen==='lezione'&&' · '+e.l.minutes+' min'}</div>`}
     <h1 class=${titolo.length>34?'long82':''}>${titolo}</h1>
    </div>
    <${Rally} pose=${e?'saluta':'festeggia'} alt="Rally"/>
   </div>
   <${Cta82} action=${studia}>${e?'Continua a studiare':'Rivedi il corso'}<//>
  </header>
  <div class="scelte94 cantiere95">
   <${Oggi95} nav=${nav} s=${s} r=${r} studia=${studia}/>
   <button type="button" class="mio94" onClick=${apri}>
    <span class="nome95">
     <span><span class="etichetta94">Il mio corso</span><strong>${c.title}</strong></span>
     <b>${plural(q.costruiti,'edificio','edifici')} su ${c.caps.length}</b>
    </span>
    <${Panorama95} q=${q}/>
    ${punto94(x)}
   </button>
   <button type="button" class="tutte94" onClick=${()=>nav.go('catalogo')}>
    <span class="icona94">${Ico(Compass,24)}</span>
    <span><strong>Tutte le materie</strong><small>${mappa().mat.length} materie · ${Object.keys(mappa().corsi).length} corsi</small></span>
    ${Ico(ChevronRight,21,2.7)}
   </button>
  </div>
 <//>`;
}
function Fuori91({nav,s,r,last}){
 const o=s.cammino91?.ultima;
 const altra=o!=null&&o!==r.id&&rotte79().find(a=>a.id===o);
 const a=altra&&piano91(altra,s).prossimo;
 if(a&&!r.caps.includes(a.x))return html`<${Row82} icon=${History} color="#eee8ff" title=${a.titolo} sub=${'Riprendi · '+titolo79(altra)} click=${()=>apriPasso91(nav,altra,a)}/>`;
 return last?html`<${Row82} icon=${History} color="#eee8ff" title=${last.title} sub="Ultima lezione" click=${()=>openLesson79(nav,last)}/>`:null;
}
function Corso79({nav,code,vista}){
 const s=useS2(),c=mappa().corsi[code],{p,mio}=corso94(c,s),attivo=attiva79();
 const finiti=c.caps.filter(capFatto).length;
 return html`<${VistaCorso95} nav=${nav} title=${c.title} c=${c} p=${p} mio=${mio} vista=${vista}>
   ${!mio&&html`<button type="button" class="o-link imposta94" onClick=${()=>fissa79(nav,rotta79(code))}>Imposta come mio corso</button>`}
   <div class="between79"><h2>Capitoli</h2><small>${finiti} di ${c.caps.length} completati</small></div>
   <${Meter79} done=${finiti} total=${c.caps.length}/>
   <${Partenza93} nav=${nav} key=${code} codice=${code}/>
   <${Capitoli92} nav=${nav} p=${p} caps=${c.caps} raggruppa=${true}/>
   <${Avviso91} p=${p} nav=${nav}/>
   <details class="extra91"><summary>Strumenti e approfondimenti</summary>
     <p class="copy79">${c.fine}</p>
     <${Porta86} nav=${nav} code=${code}/><${Invito84} code=${code} nav=${nav}/>
     <${InvitoScritto83} c=${c} nav=${nav}/>
   </details>
   ${mio&&!attivo.course&&html`<${Item79} icon=${Compass} color=${GIALLO} title=${titolo79(attivo)} sub="Programma del mio obiettivo" click=${()=>nav.go('tappe79',{rid:attivo.id})}/><button type="button" class="o-link" onClick=${()=>fissa79(nav,rotta79(code))}>Segui solo questo corso</button>`}
 <//>`;
}
function Capitolo91({nav,u,curRef,stato,r,p}){
 const {v:gruppo,prossima:passo,avviato}=stato,ls=unitLessons(u);
 const varianti=ls.filter(l=>casiLezione91.has(l.key));
 return html`<section class="cap91">
   <div class="between79"><h2 class="o-h2">Lezioni ed esercizi</h2><small>${gruppo.filter(e=>p.esiti.get(e)).length} di ${gruppo.length}</small></div>
   <div class="linea92">
    ${passo&&html`<${Richiamo93} key=${passo.id} target=".scelta91 .num91" label=${passo.screen==='lezione'?'Vai alla lezione':'Vai all’esercizio'}/>`}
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

