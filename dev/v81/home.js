function Hero81({title,pill,action,cta,tools,change}){
 const tag=html`<span class="tag81">${pill}${change&&Ico(ChevronDown,17)}</span>`;
 return html`<header class="hero81">
  <div class="between79"><${Wordmark} size=${26}/>${tools}</div>
  <div class="lead81">
    <div class="copy81">
      ${change?html`<button onClick=${change} type="button">${tag}</button>`:tag}
      <h1 class=${title.length>37?'long81':''}>${title}</h1>
    </div>
    <div class="rally81"><${Rally} pose="saluta" alt="Rally"/><i>✦</i><i>✦</i></div>
  </div>
  <${Btn} cls="lg" bg="#ffda48" onClick=${action}>${cta}<//>
 </header>`;
}
function Welcome81({choose,guide,rest,setRest}){
 const offers=[
   [0,Wallet,MENTA,'Dalle prime spese ai risparmi'],
   [1,TrendingUp,AZ,'Rischi, strumenti e costi'],
   [2,FileText,GIALLO,'Inflazione, tassi e mercati'],
   [3,Home79Icon,PESCA,'Rate, anticipo e spese']
 ];
 return html`<div class="o-scr page79 craft81 welcome81">
  <div class="o-scroll"><div class="o-col wrap79">
   <${Hero81} title="Da dove partiamo?" pill="Ciao, sono Rally!" action=${guide}
     tools=${html`<button type="button" class="pair79" onClick=${()=>setLangPref('en')} aria-label="Lingua · Language">${Ico(Languages,19)} EN</button>`}
     cta=${html`${Ico(Compass,21)} Aiutami a scegliere`}/>
   <section class="o-sheet body79">
     <h2>Scegli un percorso</h2><p class="muted79">Puoi cambiarlo quando vuoi.</p>
     ${offers.map(([id,icon,color,sub])=>html`<${Item79} key=${id} title=${titolo79(rotta79(id))}
       icon=${icon} color=${color} sub=${sub} click=${()=>choose(id)}/>`)}
     <${Item79} title="Altri percorsi" sub="Aziende, mercati, assicurazioni e altro" icon=${List79} color="#fff" click=${guide}/>
     <label class="o-link restore81">${rest?.busy?'Un attimo…':'Ho già un salvataggio'}
       <${RestoreInput} busy=${rest?.busy} onBusy=${()=>setRest({busy:true})} onErr=${err=>setRest({err})}/>
     </label>
     ${rest?.err&&html`<p role="alert">${rest.err}</p>`}
   </section>
  </div></div>
 </div>`;
}
function Home79({nav}){
 const state=useS2();useTick();
 const r=attiva79(), {lessons,total,done,next,after,active}=stato79(r);
 const current=active||r.caps[0], today=next||lessons[0], chapter=chapter81(current.u);
 const path=()=>nav.go('tappe79',{rid:r.id});
 const last=lessonByKey(state.seen?.[state.cur]);
 const outside=last&&!isHad(last.key)&&!lessons.includes(last);
 const open=l=>openLesson79(nav,l);
 const unit=()=>apri78(nav,current);
 const label=next?(chapter.started?'Riprendi':'Inizia'):'Ripassa';
 return html`<div class="o-scr page79 wide79 craft81">
  <div class="o-scroll"><div class="o-col wrap79">
   <${Hero81} title=${next?today.title:'Percorso completato!'} pill=${titolo79(r)} change=${path}
     tools=${html`<${StatPill} streak=${streakDays()} xp=${K.stats?.xp||0}/>`}
     action=${()=>open(today)} cta=${html`${Ico(Play,20)} ${label} · ${today.minutes} min`}/>
   <section class="o-sheet body79">
    <div class="columns79">
     <div class="main79">
      <div class="between79">
       <span class="muted79">Capitolo ${r.caps.indexOf(current)+1} di ${r.caps.length}</span>
       <button class="o-link pair79" onClick=${path}>${Ico(List79,18)} Le tappe</button>
      </div>
      <button type="button" class="between79 chapter81" onClick=${unit}>
       <h2>${current.u.name}</h2><small>${chapter.done} di ${chapter.list.length}</small>
      </button>
      <${Rail81} u=${current.u} open=${open}/>
      ${after&&html`<${Item79} icon=${CalendarDays} color="#f0f3f8" title=${after.title}
         sub=${'A seguire · '+after.minutes+' min'} click=${()=>open(after)}/>`}
     </div>
     <div class="extras79">
      <${Oggi79} nav=${nav}/>
     </div>
     <div class="more81">
      <${Item79} icon=${Book79} color="#fff" title="Lezioni e verifiche" sub=${current.corso.title} click=${unit}/>

      <${Item79} icon=${Compass} color=${GIALLO} title="Esplora i percorsi" sub=${done+" di "+lezioni79(total)+" nel percorso attuale"} click=${()=>nav.go('catalogo')}/>
      ${outside&&html`<${Item79} icon=${History} color=${LILLA} title=${last.title} sub="Riprendi fuori dal percorso" click=${()=>open(last)}/>`}
     </div>
     <div class="extras79 news81">
      <div class="o-home-news"><${NewsTicker} nav=${nav}/></div>
      <${NewsHomeRow} nav=${nav}/>
      <${Item79} icon=${Target} color=${AZ} title="Cambia obiettivo" sub="Conservi i tuoi progressi." click=${()=>nav.go('obiettivo79')}/>
     </div>
    </div><div class="o-tabpad"></div>
   </section>
  </div></div><div class="nav79"><${TabBar} tab="home" go=${nav.tab}/></div>
 </div>`;
}
