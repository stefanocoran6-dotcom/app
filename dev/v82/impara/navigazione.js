// I vecchi collegamenti agli obiettivi e i relativi segnalibri restano validi.
function Tappe79({nav,rid,preview=false,full=false}){
 const s=useS2(),r=rotta79(rid);
 if(r.course&&!preview)return html`<${Corso79} nav=${nav} code=${r.id}/>`;
 const p=piano91(r,s),groups=!full&&(rid===13||rid==='all');
 const colore=rid===13?LILLA:rid==='all'?ROSA:AZ;
 const completati=r.caps.filter(capFatto).length;
 return html`<${Page79} nav=${nav} title=${titolo79(r)} pose=${rid===13?'insegna':'indica'}
    tag=${preview?'Obiettivo':'Il mio obiettivo'} color=${colore} tabs=${!preview}
    foot=${preview&&html`<${Btn} cls="lg" bg=${colore} onClick=${()=>fissa79(nav,r)}>Scegli questo obiettivo<//>`}>
    <div class="between79"><h2>Capitoli</h2><small>${completati} di ${r.caps.length} completati</small></div>
    <${Meter79} done=${completati} total=${r.caps.length}/>
    <p class="copy79">${r.goal}</p>
    ${!preview&&html`<${Vai91} nav=${nav} r=${r} e=${p.prossimo}/><${Avviso91} p=${p} nav=${nav}/>`}
    ${groups?html`<${Gruppi79} r=${r} nav=${nav}/>
      ${rid===13&&html`<button class="o-link pair79" onClick=${()=>nav.go('sim79',{id:'As2-3'})}>${Ico(SlidersHorizontal,18)} Prova il simulatore delle riserve</button>`}
      <button class="o-link" onClick=${()=>nav.go('tappe79',{rid,full:true,preview})}>Tutti i capitoli</button>`:
      html`<${Stages79} r=${r} nav=${nav}/>`}
    ${!preview&&html`<button class="o-link" onClick=${()=>nav.go('obiettivo79')}>Cambia obiettivo</button>`}
 <//>`;
}
function Materia94({nav,m,mia}){
 return html`<${Item79} small=${true} title=${m.nome} color="#fff" icon=${mia===m?Coin81:undefined}
   sub=${plural(m.corsi.length,'corso','corsi')} click=${()=>nav.go('area79',{id:m.cat,sig:m.sig})}/>`;
}
function Materie79({nav,cat,mia}){
 return html`<section class="cluster79">
   <h2 class="pair79 category79" style=${{background:cat.color}}>${Ico(cat.ico,20)} ${AREE79[cat.id][0]}</h2>
   ${cat.mat.map(m=>html`<${Materia94} key=${m.sig} nav=${nav} m=${m} mia=${mia}/>`)}
 </section>`;
}
function Esplora79({nav}){
 const s=useS2(),r=attiva79(),corrente=piano91(r,s).prossimo?.x||r.caps.at(-1);
 const M=mappa(),[q,setQ]=useState(''),[limit,setLimit]=useState(12);
 const hits=useMemo(()=>q.trim()?cerca78(q):[],[q]),show=hits.slice(0,limit);
 const query=pulisci78(q.trim()),materie=query?M.mat.filter(m=>pulisci78(m.nome).includes(query)):[];
 const corsi=query?Object.values(M.corsi).filter(c=>pulisci78(c.title).includes(query)):[];
 const totale=hits.length+materie.length+corsi.length;
 const last=lessonByKey(s.seen?.[s.cur]),outside=last&&!isHad(last.key)&&!r.caps.some(a=>a.u===last.unit);
 return html`<${Page79} nav=${nav} title="Tutte le materie" wide=${true} tabs=${true} pill=${M.mat.length+' materie · '+Object.keys(M.corsi).length+' corsi'}>
   <div class="search79 pair79">${Ico(Search79,21)}
     <input type="search" aria-label="Cerca nel programma" placeholder="Cerca in Centcraft" value=${q} onChange=${e=>{setQ(e.target.value);setLimit(12)}}/>
     ${q&&html`<button aria-label="Cancella ricerca" onClick=${()=>setQ('')}>${Ico(X,20)}</button>`}
   </div>
   ${q.trim()?html`<div class="between79"><h2>${query==='wacc'?'Costo medio ponderato del capitale':'Risultati'}</h2><small role="status">${plural(totale,'risultato','risultati')}</small></div>
     ${!totale&&html`<p class="copy79">Prova un’altra parola, per esempio «mutuo», «ETF» o «riserve».</p>`}
     ${materie.length>0&&html`<h3 class="gap79">Materie</h3>${materie.map(m=>html`<${Materia94} nav=${nav} key=${m.sig} m=${m} mia=${corrente.corso.mat}/>`)}`}
     ${corsi.length>0&&html`<h3 class="gap79">Corsi</h3>${corsi.map(c=>html`<${CourseRow79} nav=${nav} key=${c.code} course=${c}/>`)}`}
     ${[false,true].map(program=>{
       const list=show.filter(hit=>hit.programma===program);
       return list.length?html`<section key=${program?'topics':'lessons'}><h3 class="gap79">${program?'Capitoli':'Lezioni ed esercizi'}</h3>
        ${list.map(hit=>html`<${Risultato92} key=${hit.att?.id||hit.l.key} hit=${hit} nav=${nav}/>`)}
       </section>`:null;
     })}
     ${hits.length>limit&&html`<button class="o-link" onClick=${()=>setLimit(n=>n+20)}>Mostra altri risultati</button>`}
   `:html`<div class="materie94">
     <${Richiamo93} key=${corrente.corso.mat.sig} target=".directory79 .item79 .coin81" label="Vai alla mia materia"/>
     <div class="directory79">
     ${[M.cats.slice(0,3),M.cats.slice(3)].map((cats,k)=>html`<div key=${k}>${cats.map(c=>html`<${Materie79} key=${c.id} nav=${nav} cat=${c} mia=${corrente.corso.mat}/>`)}</div>`)}
     </div>
    </div>
    <${Fuori91} s=${s} nav=${nav} r=${r} last=${outside?last:null}/>
    <${Item79} icon=${Compass} color=${GIALLO} title="Cambia obiettivo" sub="Conservi i tuoi progressi." card=${true} click=${()=>nav.go('obiettivo79')}/>`}
 <//>`;
}
function CourseRow79({course:c,nav}){
 const r=attiva79(),mio=(piano91(r).prossimo?.x||r.caps.at(-1)).corso===c;
 return html`<${Item79} small=${true} icon=${mio?Coin81:undefined} color="#fff" title=${c.title}
   sub=${(mio?'Il mio corso':LIVELLI79[c.g])+' · '+capitoli79(c.caps.length)} click=${()=>nav.go('corso79',{code:c.code})}/>`;
}
function Area79({nav,id,sig}){
 useS2();
 const cat=mappa().cats.find(c=>c.id===id),mats=cat.mat.filter(m=>!sig||m.sig===sig);
 const cs=mats.flatMap(m=>m.corsi),n=cs.flatMap(c=>c.caps).length;
 return html`<${Page79} nav=${nav} color=${cat.color} title=${sig?mats[0].nome:AREE79[id][0]} tag=${sig?AREE79[id][0]:'Tutte le materie'}
    pill=${plural(cs.length,'corso','corsi')+' · '+capitoli79(n)} tabs=${true}>
    ${mats.map(m=>html`<section key=${m.sig} class="subject79">
      <h2 class="pair79">${Ico(cat.ico,20)} ${sig?'Corsi':m.nome}</h2>
      ${m.corsi.map(c=>html`<${CourseRow79} key=${c.code} course=${c} nav=${nav}/>`)}
    </section>`)}
    ${id==="mercati"&&html`<${Item79} card=${true} color=${GIALLO} icon=${SlidersHorizontal} title="Sfide sul grafico" sub=${sig?"Prova i simulatori della materia":"13 simulatori con Rally"} click=${()=>nav.go("grafici82",{sig})}/>`}
 <//>`;
}

// Anche al primo accesso un obiettivo trasversale mostra il capitolo del corso.
function Pronta79({r,onBack,create,err,busy}){
 const e=piano91(r).prossimo;
 return html`<${Page79} back=${onBack} title=${titolo79(r)} tag="Il tuo obiettivo" color=${MENTA} pose="festa-grad"
  foot=${html`<${Btn} cls="lg" bg=${MENTA} disabled=${busy} onClick=${create}>${busy?'Un attimo…':'Vai a Impara'}<//>`}>
   <p class="copy79">${r.goal}</p>
   ${e&&html`<section class="inizio94">
     <strong>${e.x.corso.title}</strong>
     ${punto94(e.x)}
     <p>Inizia da «${e.titolo}»${e.screen==='lezione'&&' · '+e.l.minutes+' min'}</p>
   </section>
   <p class="copy79">La C indica dove riprendere. ${e.x.n>1?'Per il tuo obiettivo puoi iniziare direttamente da questo capitolo.':''}</p>`}
   ${err&&html`<p role="alert">${err}</p>`}
 <//>`;
}
