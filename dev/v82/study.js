// I percorsi, le lezioni e i punteggi usano lo stesso modello della mappa.
function Learn82({nav}){
 const s=useS2();useTick();
 const r=attiva79(),{lessons,total,done,next,active}=stato79(r);
 const current=active||r.caps[0],today=next||lessons[0],chapter=chapter81(current.u);
 const path=()=>nav.go('tappe79',{rid:r.id}),open=l=>openLesson79(nav,l),unit=()=>apri78(nav,current);
 const last=lessonByKey(s.seen?.[s.cur]),outside=last&&!isHad(last.key)&&!lessons.includes(last);
 const at=lessons.indexOf(today),rest=lessons.slice(at+1).concat(lessons.slice(0,at)).filter(l=>!isHad(l.key)).slice(0,2);
 const label=next?(chapter.started?'Riprendi la lezione':'Inizia la lezione'):'Ripassa il percorso';
 return html`<${Frame82} nav=${nav} tab="home">
   <header class="learn82">
     <div class="between82"><${Wordmark} size=${27}/><${StatPill} streak=${streakDays()} xp=${K.stats?.xp||0}/></div>
     <div class="land82">
       <div><button type="button" class="chip82" onClick=${path}>${titolo79(r)} ${Ico(ChevronDown,16)}</button>
       <h1 class=${today.title.length>34?'long82':''}>${next?today.title:'Percorso completato!'}</h1>
       <div class="meta82">${Ico(Clock,16)} ${today.minutes} min · ${done}/${total} lezioni</div></div>
       <${Rally} pose=${next?'saluta':'festeggia'} alt="Rally"/>
     </div>
     <${Cta82} action=${()=>open(today)}>${label}<//>
   </header>
   <div class="learning82">
    <section>
     <div class="between82"><span class="eyebrow82">Capitolo ${r.caps.indexOf(current)+1} di ${r.caps.length}</span>
       <button class="link82" onClick=${path}>${Ico(List79,17)} Le tappe</button></div>
     <button class="between82 chapter82" onClick=${unit}><h2>${current.u.name}</h2><b>${chapter.done} / ${chapter.list.length}</b></button>
     <${Rail81} u=${current.u} open=${open}/>
    </section>
    <section>
     <div class="between82"><h2>${rest.length?'A seguire':'Il capitolo'}</h2><button class="link82" onClick=${unit}>Lezioni ${Ico(ChevronRight,16)}</button></div>
     ${rest.map((l,i)=>html`<${Row82} key=${l.key} icon=${i?Scale:Book79} color=${i?'#fff0ad':'#dfedff'}
       title=${l.title} sub=${l.unit.name} extra=${html`<small>${l.minutes} min</small>`} click=${()=>open(l)}/>`)}
     ${!rest.length&&html`<${Row82} icon=${Book79} title="Lezioni e verifiche" sub=${current.corso.title} click=${unit}/>`}
     ${outside&&html`<${Row82} icon=${History} color="#eee8ff" title=${last.title} sub="Riprendi fuori dal percorso" click=${()=>open(last)}/>`}
    </section>
   </div>
   <button class="explore82" onClick=${()=>nav.go('catalogo')}>${Ico(Compass,21)} <span class="flex82">Esplora i percorsi</span>${PathIco(D_ARROW,19,2.4)}</button>
 <//>`;
}
function related82(a){
 const text=[a.cat,a.titolo].join(' ').toLowerCase();
 const themes=[
   [/inflazion|prezz[i]|carovita|caro vita|potere d.acquisto/,/inflazione/i],
   [/mutu[oi]/,/mutuo/i],[/borsa|wall street|nasdaq|dow jones|s&p/,/indici di borsa/i],
   [/obbligazion|btp|titoli di stato/,/obbligazioni/i],[/bce|fed\b|tassi/,/banche centrali/i],
   [/dollar|cambi[o]|sterlina/,/i cambi/i],[/pension/,/pensione pubblica/i],
   [/lavoro|disoccupaz|pil\b/,/disoccupazione/i],[/impost|fisco|irpef/,/irpef/i],
   [/assicurazion|polizz/,/assicurazione/i],[/truff/,/truffa/i]];
 const pair=themes.find(([re])=>re.test(text));
 if(pair)return mappa().caps.filter(x=>x.u).flatMap(x=>unitLessons(x.u)).find(l=>pair[1].test(l.title));
}
function dailyItems82(p){
 const list=[],seen=new Set();
 const aggiungi=groups=>{
  for(const group of groups)for(const q of sparse80(group,group.length)){
   if(list.length===5)return;
   if(!seen.has(q.key)){seen.add(q.key);list.push(q)}
  }
 };
 aggiungi([p.err,p.due,p.rip]);
 // una materia piccola ha poche domande: il ripasso si completa con quello che hai già studiato nelle altre
 if(list.length<5&&p.r.materia){const t=profilo80(rotta79('all'));aggiungi([t.err,t.due,t.rip])}
 return list;
}
function Gym82({nav}){
 const s=useS2();useTick();
 const p=profilo80(),r=p.r,items=dailyItems82(p),n=items.length;
 const record=s.daily82?.[r.title],done=record?.date===dayKey(),errors=Math.min(n,p.err.length);
 const target=()=>nav.go('results82'),start=()=>avvia80(nav,'Ripasso di oggi',items,{daily82:r.title});
 const main=done?target:n?start:()=>nav.go('prove80');
 return html`<${Frame82} nav=${nav} tab="allenati">
  <div class="between82"><h1>Allenati</h1><button class="chip82" onClick=${target}>${Ico(BarChart3,16)} Risultati</button></div>
  <${Switch82} nav=${nav}/>
  <section class="banner82 daily82">
   <${Rally} pose=${done?'festeggia':'allena'} alt="Rally"/>
   <div class="eyebrow82">${done?'Ripasso completato':n?plural(n,'domanda','domande')+' · '+Math.ceil(n*2/3)+' min':'Primo allenamento'}</div>
   <h2>${done?'Fatto per oggi!':n?'Ripasso di oggi':'Mettiti alla prova'}</h2>
   <p>${done?record.correct+' risposte giuste su '+record.total:n?html`${errors>0&&html`${plural(errors,'errore','errori')} da riprovare<br/>`}${n>errors&&plural(n-errors,'domanda','domande')+' di ripasso'}`:'Con una lezione o un test cominci a creare il tuo ripasso.'}</p>
   <${Cta82} action=${main}>${done?'Vedi i risultati':n?'Inizia il ripasso':'Scegli una verifica'}<//>
  </section>
  <div class="between82 below82"><button class="link82" onClick=${()=>nav.go('percorso80')}>${Ico(Compass,16)} ${titolo79(r)} ${Ico(ChevronDown,14)}</button>
    <button class="link82" onClick=${()=>nav.go('why82')}>Come funziona? ${Ico(Info,15)}</button></div>
  <h2 class="section82">Allenamento libero</h2>
  <${Row82} icon=${Calculator} title="Fai i conti" sub="Esercizi con numeri nuovi" click=${()=>nav.go('conti80')}/>
  <${Row82} icon=${SlidersHorizontal} color="#85ebbc" title="Simula" sub="Laboratori e casi pratici" click=${()=>nav.go('simula80')}/>
  <${Row82} icon=${ListChecks} color="#fff0b0" title="Verifiche" sub="Livello, capitolo o corso" click=${()=>nav.go('prove80')}/>
  <${Row82} icon=${History} color="#ebe4ff" title="Ripasso libero" sub="Scegli un argomento già studiato" click=${()=>nav.go('rivedi80')}/>
 <//>`;
}
function Results82({nav,why}){
 useS2();
 const p=profilo80(),items=dailyItems82(p),record=s2get().daily82?.[p.r.title];
 return html`<${Page79} nav=${nav} title=${why?'Il tuo ripasso':'Risultati'} pill=${titolo79(p.r)} pose="allena2" color="#ccbaff">
   ${why?html`<p class="copy79">Ogni giorno trovi fino a cinque domande del percorso attivo. Prima gli errori ancora da correggere, poi le lezioni da rinfrescare. Più volte rispondi bene, più tempo passa prima del prossimo richiamo.</p>
     ${record?.date!==dayKey()&&items.map(q=>html`<div key=${q.key} class="why82"><b>${nome80(q)}</b><small>${p.err.some(x=>x.key===q.key)?'Ultima risposta errata':p.due.some(x=>x.key===q.key)?'È ora di ripassare':'Lezione già studiata'}</small></div>`)}`:
     html`${record?.date===dayKey()&&html`<h2>Oggi · ${record.correct} su ${record.total}</h2>`}
       ${!p.results.length&&html`<p class="copy79">Qui vedrai i risultati delle prime risposte nel percorso.</p>`}
       <${Risultati80} nav=${nav} p=${p}/>`}
   <${Row82} icon=${Target} title="Correggi gli errori" sub=${p.err.length?nErr80(p.err.length)+' da riprovare':'Nessun errore in sospeso'} click=${()=>nav.go('rivedi80',{errori:true})}/>
   <${Row82} icon=${History} title="Ripassa per argomento" click=${()=>nav.go('rivedi80')}/>
 <//>`;
}
