// Schede principali 82. I giochi continuano ad avere la loro rotta per gli inviti.
const it82=LANG==='it';
function Frame82({nav,tab,children,overlay}){
 return html`<div class="o-scr c82"><div class="o-scroll"><div class="box82">
   ${children}<div class="o-tabpad"></div>
 </div></div><${TabBar} tab=${tab} go=${nav.tab}/>${overlay}</div>`;
}
function Row82({icon,color='#e0edff',title,sub,click,extra}){
 return html`<button class="row82" type="button" onClick=${click}>
   <span class="ic82" style=${{background:color}}>${Ico(icon,21,2.1)}</span>
   <span class="flex82"><b>${title}</b>${sub&&html`<small>${sub}</small>`}</span>
   ${extra}${Ico(ChevronRight,18,2.3)}</button>`;
}
function Switch82({nav,games=false}){
 return html`<div class="switch82">
   <button type="button" aria-pressed=${!games} onClick=${()=>nav.tab('allenati')}>${Ico(Dumbbell,19)} ${it82?'Esercizi':'Practice'}</button>
   <button type="button" aria-pressed=${games} onClick=${()=>nav.tab('sfide')}>${PathIco(D_TABS.sfide,19)} ${it82?'Sfide':'Challenges'}</button>
 </div>`;
}
function Cta82({action,children}){
 return html`<button class="cta82" type="button" onClick=${action}>${children}<span>${PathIco(D_ARROW,22,2.5)}</span></button>`;
}
function GameTop82({nav,g,gOk,gFatta,gioca,fila,a}){
 const n=g.r.length;
 return html`<div class="between82"><h1>${it82?'Allenati':'Practice'}</h1>
   <button class="chip82 gold82" onClick=${e=>e.currentTarget.closest('.box82').querySelector('.league82').scrollIntoView({block:'start'})}>${Ico(Crown,17)} ${it82?'Classifica':'League'}</button>
 </div>
 <${Switch82} nav=${nav} games=${true}/>
 <section class="banner82 arena82">
   <img class="cup82" alt="" src="./coppa.svg"/>
   <div class="eyebrow82">${GIORNO_N} ${it82?'domande · 1 tentativo':'questions · 1 attempt'}</div>
   <h2>${it82?'La sfida di oggi':'Daily challenge'}</h2>
   <p>${gFatta?gOk+' / '+GIORNO_N+' · '+fmtSpan(g.ms/1000):n?(it82?'Domanda ':'Question ')+(n+1)+' / '+GIORNO_N:it82?'Stesse domande per tutti.':'Same questions for everyone.'}</p>
   ${gFatta&&html`<${Quadri} r=${g.r} n=${GIORNO_N} lato=${24}/>`}
   <${Cta82} action=${()=>gFatta?giornoCondividi(nav):gioca('a_giorno')}>${it82?gFatta?'Condividi il risultato':n?'Riprendi la sfida':'Gioca la sfida':gFatta?'Share result':n?'Resume':'Play today'}<//>
 </section>
 ${a.rec.gn>0&&html`<div class="between82 note82"><span>${it82?'Di fila':'Streak'} · ${fila}</span><span>Record · ${a.rec.g}/${GIORNO_N}</span></div>`}`;
}
function Ask82({nav,id,title,text,tab}){
 const ask=()=>nav.askAbout({id:'ctx82_'+id,title,back:{tab},
   first:it82?'Parliamo di «'+title+'». Cosa vuoi approfondire?':'Let’s discuss “'+title+'”. What would you like to explore?',
   ctx:{kind:'lesson',title,where:tab==='news'?'News':'Allenati',page:title,text:String(text).slice(0,6000),others:''}});
 return html`<button class="ask82" type="button" onClick=${ask}>${PathIco(D_TABS.coach,20)} ${it82?'Chiedi a Rally':'Ask Rally'}${Ico(ChevronRight,17)}</button>`;
}
const savedNews82=s=>Array.isArray(s.savedNews82)?s.savedNews82.filter(a=>a&&typeof a.id==='string'&&typeof a.titolo==='string'):[];
function Save82({a}){
 const saved=savedNews82(useS2()),yes=saved.some(x=>x.id===a.id);
 const toggle=()=>s2set({savedNews82:yes?saved.filter(x=>x.id!==a.id):
   [{id:a.id,titolo:a.titolo,data:a.data,cat:a.cat,min:newsMinutes(a)},...saved]});
 const label=it82?yes?'Rimuovi dalle salvate':'Salva notizia':yes?'Unsave':'Save article';
 return html`<button type="button" class="bookmark82" aria-label=${label} aria-pressed=${yes} onClick=${toggle}>
   ${PathIco('M6 4Q6 3 7 3H17Q18 3 18 4V21L12 17L6 21Z',22,2,yes?'#14213a':'none')}</button>`;
}
function NewsTools82({nav,a}){
 const text=[a.sommario,...a.corpo.map(x=>typeof x==='string'?x:JSON.stringify(x)),a.perche].filter(Boolean).join('\n');
 const lesson=it82?related82(a):null;
 return html`<section class="tools82">
   ${lesson&&html`<${Row82} icon=${GraduationCap} color="#ffefb0" title=${lesson.title} sub=${'Lezione collegata · '+lesson.minutes+' min'} click=${()=>nav.go('lezione',{key:lesson.key})}/>`}
   ${lesson&&html`<${TryNews82} key=${a.id} l=${lesson}/>`}
   <${Ask82} nav=${nav} id=${a.id} title=${a.titolo} text=${text} tab="news"/>
 </section>`;
}
function News82({nav}){
 const s=useS2(),n=useNews(),[mode,set]=useState(0),[filter,setFilter]=useState('');
 useEffect(()=>{if(mode===1)newsIndexLoad()},[mode]);
 const all=mode===2?savedNews82(s):mode===1?(n.idx||[]):n.items;
 const rows=mode?all.filter(a=>(a.titolo+' '+a.cat+' '+a.data).toLowerCase().includes(filter.trim().toLowerCase())):all.slice(1);
 const lead=!mode&&all[0],open=a=>nav.go('articolo',{id:a.id,from:'archivio'});
 const date=d=>newsDate(d)?.toLocaleDateString(LOC,{day:'numeric',month:'long'})||'';
 const tabs=it82?[n.data===dayKey()?'Oggi':'Ultime','Archivio','Salvate']:['Latest','Archive','Saved'];
 const error=mode===1?n.idxErr:mode===0&&n.err, pending=mode===1?!n.idx:mode===0&&!n.data;
 return html`<${Frame82} nav=${nav} tab="news">
   <div class="between82"><h1>News</h1>${n.data&&html`<span class="chip82 gold82">${Ico(CalendarDays,17)} ${date(n.data)}</span>`}</div>
   <div class="switch82">${tabs.map((t,i)=>html`<button key=${i} aria-pressed=${mode===i} onClick=${()=>{set(i);setFilter('')}}>${t}</button>`)}</div>
   ${!it82&&html`<p class="note82">Articles are currently available in Italian.</p>`}
   ${mode!==0&&html`<input type="search" class="search82" placeholder=${it82?'Cerca per titolo o argomento':'Search by topic'} aria-label=${tabs[mode]} value=${filter} onInput=${e=>setFilter(e.target.value)}/>`}
   ${lead&&html`<button class="lead82" type="button" onClick=${()=>open(lead)}>
     <div class="feature82"><div><span class="chip82">${it82?'In evidenza':'Featured'}</span>
       <strong>${lead.numero||lead.cat}</strong></div><${Rally} pose="scrive" w=${150}/></div>
     <h2>${lead.titolo}</h2>
     <div class="between82"><b>${lead.cat} · ${newsMinutes(lead)} min</b><i>${PathIco(D_OUT,20,2.4)}</i></div></button>`}
   ${lead&&rows.length>0&&html`<h2 class="section82">${it82?'Altre notizie':'More news'}</h2>`}
   ${!lead&&!rows.length&&html`<p class="note82" role="status">${error?html`<button class="chip82" onClick=${()=>{mode?newsIndexLoad():newsLoad();newsPing()}}>${it82?'Riprova':'Retry'}</button>`:
     pending?'…':mode===2&&!filter?(it82?'Apri una notizia e tocca il segnalibro per ritrovarla qui.':'Tap the bookmark inside an article to save it here.'):(it82?'Nessuna notizia trovata.':'No news found.')}</p>`}
   ${rows.map((a,i)=>html`<${Row82} key=${a.id} title=${a.titolo} icon=${[FileText,TrendingUp,Coins][i%3]} color=${['#83ebbe','#ece6ff','#deedff'][i%3]}
     sub=${[mode?date(a.data):'',a.cat,(a.min||(a.corpo?newsMinutes(a):1))+' min',newsReadSet().has(a.id)?it82?'Letta':'Read':''].filter(Boolean).join(' · ')} click=${()=>open(a)}/>`)}
 <//>`;
}

function CoachStart82({nav,newChat,coach}){
 const [q,setQ]=useState('');
 return html`<section class="start82">
  <div class="buddy82"><div><div class="eyebrow82">Rally</div>
    <h2>${it82?'Cosa vuoi capire oggi?':'What would you like to learn?'}</h2>
    <p>${it82?'Fammi una domanda o scegli da dove ripartire.':'Ask me a question or choose a topic.'}</p></div>
    <${Rally} pose="coach" alt="Rally"/>
  </div>
  <form class="compose82" onSubmit=${e=>{e.preventDefault();newChat(q.trim()||undefined)}}>
    <input aria-label="AI Coach" placeholder=${it82?'Chiedi a Rally…':'Ask Rally…'} value=${q} onInput=${e=>setQ(e.target.value)}/>
    <button aria-label=${it82?'Apri chat':'Open chat'}>${Ico(ArrowUp,21)}</button>
  </form>
  <h2 class="section82">${it82?'Dal tuo percorso':'From your path'}</h2>
  ${coach.ask.map((t,i)=>html`<${Row82} key=${t} title=${t} click=${()=>newChat(t)}
    color=${['#83ebbe','#eae5ff','#fff0ad'][i%3]} icon=${[Coins,Dumbbell,ListChecks][i%3]}/>`)}
  <${Row82} icon=${SlidersHorizontal} color="#f0f3f6" title=${it82?'Impostazioni':'Settings'} sub=${it82?'AI Coach e preferenze':'AI Coach and preferences'} click=${()=>nav.go('impostazioni')}/>
 </section>`;
}
const marks82=s=>Array.isArray(s.marks82)?s.marks82.filter(k=>typeof k==='string'):[];
function Mark82({l}){
 const items=marks82(useS2()),yes=items.includes(l.key);
 const toggle=()=>s2set({marks82:yes?items.filter(k=>k!==l.key):[l.key,...items]});
 return html`<button class="bookmark82" type="button" onClick=${toggle} aria-pressed=${yes}
   aria-label=${it82?yes?'Rimuovi lezione salvata':'Salva lezione':yes?'Unsave lesson':'Save lesson'}>
   ${PathIco('M6 4Q6 3 7 3H17Q18 3 18 4V21L12 17L6 21Z',21,2,yes?'#14213a':'none')}</button>`;
}
function Saved82({nav}){
 const list=marks82(useS2()).map(lessonByKey).filter(Boolean);
 if(it82)return html`<${Page79} nav=${nav} title="Lezioni salvate" pose="insegna" pill=${list.length?list.length+(list.length===1?' lezione':' lezioni'):null}>
   ${list.length?list.map(l=>html`<${Row82} key=${l.key} icon=${GraduationCap} title=${l.title} sub=${l.unit.name} click=${()=>nav.go('lezione',{key:l.key})}/>`):html`<p class="copy79">Apri una lezione e tocca il segnalibro per salvarla qui.</p>`}
 <//>`;
 return html`<div class="o-scr"><div class="o-scroll"><div class="box82">
   <${IBtn} d=${D_BACK} label=${it82?'Indietro':'Back'} onClick=${nav.back}/>
   <h2 class="section82">${it82?'Lezioni salvate':'Saved lessons'}</h2>
   ${!list.length&&html`<p class="note82">${it82?'Apri una lezione e tocca il segnalibro per salvarla qui.':'Tap the bookmark inside a lesson to save it here.'}</p>`}
   ${list.map(l=>html`<${Row82} key=${l.key} icon=${GraduationCap} title=${l.title} sub=${l.unit.name} click=${()=>nav.go('lezione',{key:l.key})}/>`)}
 </div></div></div>`;
}
function Profile82({nav}){
 const s=useS2();useTick();
 const log=K.flActLoad(),album=K.albumLoad(),all=allStickers(),owned=all.filter(l=>album[l.key]);
 const days=Array.from({length:7},(_,i)=>{
   const d=new Date();d.setDate(d.getDate()-6+i);
   const v=log[dayKey(d)]||{};
   return {d,min:Number(v.min)||0,studied:K.flStudied(v)};
 });
 const peak=Math.max(1,...days.map(x=>x.min)),total=days.reduce((a,x)=>a+x.min,0);
 const route=it82?attiva79():null;
 const path=route?titolo79(route)+' · '+stato79(route).percent+'%':league().name;
 return html`<${Frame82} nav=${nav} tab="profilo">
  <div class="between82"><h1>${it82?'Profilo':'Profile'}</h1>
   <button class="chip82" aria-label=${it82?'Impostazioni':'Settings'} onClick=${()=>nav.go('impostazioni')}>${Ico(SlidersHorizontal,20)}</button>
  </div>
  <div class="user82"><${Rally} pose="moneta" alt="Rally" w=${108}/>
   <div><h2>${userName()||(it82?'Il tuo profilo':'Your profile')}</h2>
    <p>${path}</p><${StatPill} streak=${streakDays()} xp=${K.stats?.xp||0}/></div>
  </div>
  <div class="between82 section82"><h2>${it82?'Ultimi 7 giorni':'Last 7 days'}</h2><b>${total} min</b></div>
  <div class="week82">${days.map(({d,min,studied},i)=>html`<div key=${i} aria-label=${dayKey(d)+' · '+min+' min'}>
    <small>${min||''}</small><i style=${{height:min?Math.max(9,60*min/peak):5,background:i===6?'#151d30':studied||min?'#80e9b9':'#e6eaf0'}}></i>
    ${d.toLocaleDateString(LOC,{weekday:'narrow'}).toUpperCase()}</div>`)}</div>
  <${Row82} icon=${Medal} color="#fff0b0" title=${it82?'La mia collezione':'My collection'} sub=${owned.length+' / '+all.length+(it82?' figurine':' stickers')} click=${()=>nav.go('album')}/>
  <${Row82} icon=${FileText} title=${it82?'Lezioni salvate':'Saved lessons'} sub=${String(marks82(s).map(lessonByKey).filter(Boolean).length)} click=${()=>nav.go('saved82')}/>
  <${Row82} icon=${Crown} color="#ccbaff" title="Centcraft Pro" sub=${K.isPro?it82?'Attivo':'Active':it82?'Scopri i vantaggi':'Explore benefits'} click=${()=>nav.go('pro')}/>
  <${Row82} icon=${Download} color="#85ebbc" title=${it82?'I miei progressi':'My progress'} sub=${it82?'Impostazioni, esportazione e ripristino':'Settings, export and restore'} click=${()=>nav.go('impostazioni')}/>
  <${Row82} icon=${Compass} color="#eef1f5" title=${it82?'Esplora i percorsi':'The map'} click=${()=>nav.go('catalogo')}/>
 <//>`;
}

function TryNews82({l}){
 const [sel,set]=useState(null), [checked,lock]=useState(false);
 const q=lessonQuestions(l)[0];
 if(!q||!q.options?.length)return null;
 return html`<details class="try82">
  <summary>Una domanda su «${l.title}»</summary>
  <div class="o-col" style="gap:12px">
   <${Rich} text=${q.q} cls="q"/>
   <${Options} q=${q} sel=${sel} onSel=${set} locked=${checked}/>
   ${checked?html`<div role="status"><b>${sel===q.ans?'Esatto!':'La risposta giusta è «'+q.options[q.ans]+'».'}</b>
    <${Rich} text=${conNota(q,sel).exp||''} cls="sm"/></div>`:
     html`<${Btn} cls="sm" disabled=${sel==null} bg="#85eabe" onClick=${()=>lock(true)}>Controlla<//>`}
  </div>
 </details>`;
}
