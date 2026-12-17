function Invito84({nav,code}){
 const s=useS2(),r=risposte84(s),all=tutte84.filter(x=>!code||x.c===code);
 const due=all.filter(x=>r[x.id]?.quando<=Date.now()).length;
 return html`<button class="invito83 invito84" type="button" onClick=${()=>nav.go('casi84',{code})}>
  <span><small>${due?due+' da ripassare':all.length+(all.length===1?' caso':' casi')+' · Risposta libera o guidata'}</small><strong>${code?'Applica ciò che hai studiato':'Casi e laboratori'}</strong></span>
  <span aria-hidden="true">→</span>
 <//>`;
}
function Stato84({rec}){
 if(!rec?.tot)return null;
 return html`<small class="badge84">${rec.modo==='opzioni'?(rec.scelta===0?'Scelta corretta':'Scelta da rivedere'):rec.modo==='indizio'?'Con indizio':'Risposta libera'} · ${!Number.isInteger(rec.voto)?'Da valutare':rec.quando<=Date.now()?'Da ripassare':'Ripasso '+giorno84(rec.quando)}</small>`;
}
function DopoLezione84({nav,l}){
 const n=tutte84.filter(x=>x.k===l.key).length;
 return !n?null:html`<button type="button" class="invito83 invito84" style="position:relative" onClick=${()=>nav.go('casi84',{lezione:l.key})}><strong>${n===1?'Prova il caso collegato':'Esplora i '+n+' casi collegati'}</strong> →</button>`;
}
function Casi84({nav,code='',idIniziale='',lezione=''}){
 const s=useS2(),r=risposte84(s),[f,set]=useState({codice:code,testo:idIniziale,lezione}),[lim,piu]=useState(12);
 const ora=Date.now(),list=visibili84(r,f,ora),gg=Object.values(r);
 const filtra=o=>{set(t=>({...t,...(('area' in o||'codice' in o)?{lezione:''}:{}),...o}));piu(12)};
 const select=(k,label,ch)=>html`<label class="filtra84">${label}<select aria-label=${label} value=${f[k]||''} onChange=${e=>filtra({[k]:e.target.value,...(k==='area'?{codice:''}:{})})}>
  ${Object.entries(ch).map(([v,n])=>html`<option key=${v} value=${v}>${n}</option>`)}
 </select></label>`;
 const links=Object.fromEntries(Object.entries(corso84.corsi).filter(([k,a])=>!f.area||f.area===a[1]).map(([k,a])=>[k,k+' · '+a[0]]));
 const labs=Object.keys(laboratori84).filter(id=>list.some(x=>x.id===origine85(id)));
 const nDue=gg.filter(t=>t?.quando<=ora).length;
 return html`<${Page79} nav=${nav} title="Casi e laboratori" color="#b4eace" pose="insegna">
  <div class="p84">
    <p>Difendi una scelta oppure trova l’errore nel ragionamento di chi ti chiede aiuto.</p>
    <div class="metriche84">
     <div><b>${gg.length}</b>casi affrontati</div>
     <button type="button" onClick=${()=>{set({stato:'oggi'});piu(12)}}><b>${nDue}</b>da ripassare</button>
    </div>

    <div class="intest84"><h2>Cerca una prova</h2><button class="link84" type="button" onClick=${()=>{set({});piu(12)}}>Azzera filtri</button></div>
    ${f.lezione&&html`<p class="s84">Lezione · ${lessonByKey(f.lezione)?.title}</p>`}
    <input type="search" class="cerca84" aria-label="Cerca un caso" placeholder="Parola, lezione o codice" value=${f.testo||''} onInput=${e=>filtra({testo:e.target.value})}/>
    <div class="filtri84">
     ${select('area','Area',{'':'Tutte',...aree84})}
     ${select('codice','Corso',{'':'Tutti',...links})}
     ${select('gruppo','Percorso',{'':'Tutti',...gruppi84})}
     ${select('stato','Ultima prova',{'':'Tutte',nuovi:'Da iniziare',oggi:'Da ripassare',errori:'Da rivedere',rec:'Da valutare',liberi:'Senza aiuti',assistiti:'Con opzioni',indizi:'Con indizio'})}
    </div>
    ${!f.gruppo&&list.some(x=>x.g==='R')&&list.some(x=>x.g!=='R')&&html`<button class="btn84 soft84" type="button" onClick=${()=>filtra({gruppo:'R'})}>Trova l’errore · ${list.filter(x=>x.g==='R').length} prove</button>`}
    ${labs.length>0&&html`<h2 key="elenco-laboratori">${labs.length===1?'Laboratorio':'Laboratori · '+labs.length}</h2><div key="laboratori" class="lablinks84">${labs.map((id,i)=>html`<button key=${id} type="button" class=${i%2?'pesca84':''} onClick=${()=>nav.go('lab84',{id})}><small>${laboratori84[id].code} · ${s.banchi84?.[id]?'Riprendi dal passo '+(s.banchi84[id].fase==null?1:s.banchi84[id].fase+1):'5 passi'}</small><strong>${laboratori84[id].titolo} →</strong></button>`)}</div>`}
    <p class="s84" aria-live="polite">${list.length} ${list.length===1?'caso disponibile':'casi disponibili'}${!list.length?' · Cambia i filtri o cerca un altro termine.':''}</p>
    <div>${list.slice(0,lim).map(x=>html`<button key=${x.id} class="voce84" type="button" onClick=${()=>nav.go('scelta84',{id:x.id})}>
     <small>${x.id} · ${corso84.corsi[x.c][0]}</small><b>${x.focus}</b>
     <${Stato84} rec=${r[x.id]}/>
    </button>`)}</div>
    ${list.length>lim&&html`<button type="button" class="btn84 soft84" onClick=${()=>piu(lim+12)}>Mostra altri casi</button>`}
    <p class="s84">Le risposte aperte sono autovalutate. I risultati restano separati dal completamento delle lezioni. Centcraft è un progetto indipendente. I riferimenti ai programmi 2027 servono a orientare lo studio.</p>
  </div>
 <//>`;
}
function Scelta84({nav,id}){
 const x=perId84.get(id);
 if(!x)return html`<${Casi84} nav=${nav}/>`;
 if(x.g==='R')return html`<${Critica84} key=${id} nav=${nav} x=${x}/>`;
 return html`<${Caso84} key=${id} nav=${nav} x=${x}/>`;
}
function Caso84({nav,x}){
 const s=useS2(),r=risposte84(s),rec=r[x.id],box=useRef(null);
 const [testo,scrivi]=useState(''),[aiuto,guida]=useState(false),[scelta,vai]=useState(-1);
 const [consegnato,mostra]=useState(!!rec?.tot&&!Number.isInteger(rec.voto));
 const [turno,nuovo]=useState(rec?.tot||0);
 const ordine=ordine84(x.id,turno),altra=prossimo84(r,x),lesson=lessonByKey(x.k);
 const inizio=()=>{const scroll=box.current?.closest('.o-scroll');if(scroll)scroll.scrollTop=0};
 const consegna=()=>{
  if(aiuto?scelta<0:!testo.trim())return;
  salva84(x.id,registra84(rec,aiuto?'opzioni':'libero',scelta,Date.now()));mostra(true);inizio();
 };
 const ancora=()=>{scrivi('');guida(false);vai(-1);nuovo(rec.tot);mostra(false);inizio()};
 const lab=laboratori84[x.id];
 return html`<${Page79} nav=${nav} title="Difendi la scelta" pill=${x.id} pose="indica" color="#ffdfb8">
  <div class="p84" ref=${box}>
   <small>${gruppi84[x.g]} · ${corso84.corsi[x.c][0]}</small>
   <div class="problema84"><h2>${x.q}</h2></div>
   ${!consegnato?html`<div class="p84">
    <label class="scrivi84">Che cosa faresti e perché?
     <textarea aria-label="La tua motivazione" rows="4" maxLength="1600" value=${testo} onInput=${e=>scrivi(e.target.value)} placeholder="Scelgo… Il dato decisivo è… Se cambiasse…"></textarea>
    </label>
    <p class="s84">La motivazione resta su questa schermata. Prima di uscire, confrontala con il modello.</p>
    ${!aiuto?html`<div class="p84">
     <button type="button" class="btn84" disabled=${!testo.trim()} onClick=${consegna}>Consegna senza aiuti</button>
     <button type="button" class="btn84 soft84" onClick=${()=>guida(true)}>Mostra le alternative</button>
    </div>`:html`<div class="p84"><b>Prova guidata · Scegli una risposta</b>
     ${ordine.map((j,i)=>html`<button type="button" key=${j} class="opz84" aria-pressed=${scelta===j} onClick=${()=>vai(j)}><b>${['A','B','C'][i]}</b><span>${x.r[j][0]}</span></button>`)}
     <button type="button" class="btn84" disabled=${scelta<0} onClick=${consegna}>Controlla la scelta</button></div>`}
    ${rec?.tot>0&&html`<p class="s84">Hai già visto questa prova. Il nuovo tentativo è un ripasso.</p>`}
   </div>`:html`<div class="p84">
    <h2>${rec?.modo==='libero'?'Confronta il ragionamento':rec?.scelta===0?'Scelta corretta':'Rivedi la scelta'}</h2>
    ${testo&&html`<div class="memo84"><b>La tua risposta</b><p>${testo}</p></div>`}
    ${[0,1,2].map(j=>html`<div key=${j} class=${'nota84 '+(j===0?'giusta84':j===rec?.scelta?'errore84':'')}>
      <small>${j===0?'La scelta motivata':j===rec?.scelta?'La tua scelta · Dove si inceppa':'Errore possibile'}</small>
      <b>${x.r[j][0]}</b><p>${x.r[j][1]}</p></div>`)}
    <div class="memo84"><b>Che cosa hai messo alla prova</b><p>${x.focus}</p><small>Obiettivo collegato · La prova riguarda una sua parte.</small><p>${x.t}</p></div>
    <p><b>Autovalutazione</b> · Hai preso la decisione, indicato il dato decisivo e spiegato perché cambia la risposta?</p>
    <div class="giudica84">${['Da rifare','In parte','Sì, tutti e tre'].map((v,i)=>html`<button key=${i} type="button" aria-pressed=${rec?.voto===i} onClick=${()=>salva84(x.id,giudizio84({...rec,passo:turno?rec.passoPrima??-1:-1},i,Date.now()))}>${v}</button>`)}</div>
    ${Number.isInteger(rec?.voto)&&html`<p class="s84" aria-live="polite">Ripasso il ${giorno84(rec.quando)} · La scelta e l’autovalutazione sono registrate separatamente.</p>`}
    ${lab&&html`<button type="button" class="btn84" onClick=${()=>nav.go('lab84',{id:x.id})}>Apri il laboratorio</button>`}
    ${x.id==='PM-007.7'&&html`<button class="btn84 soft84" type="button" onClick=${()=>nav.go('lab84',{id:'PM-007.7-B'})}>Prova un ordine in tre tranche</button>`}
    ${altra&&html`<button class="btn84" type="button" onClick=${()=>nav.replace('scelta84',{id:altra.id})}>Prova un altro caso</button>`}
    ${lesson&&html`<button type="button" class="btn84 soft84" onClick=${()=>openLesson79(nav,lesson)}>Riprendi · ${lesson.title}</button>`}
    ${x.altri.length>0&&html`<details><summary>Altre lezioni collegate</summary><p class="s84">Per approfondire, puoi aprire una lezione anche di un altro corso e poi tornare qui. È facoltativo.</p>${x.altri.map(k=>lessonByKey(k)).filter(Boolean).map(l=>html`<button type="button" class="voce84" key=${l.key} onClick=${()=>openLesson79(nav,l)}>${l.title} →</button>`)}</details>`}
    <button class="link84" type="button" onClick=${ancora}>Rifai questo caso</button>
   </div>`}
  </div>
 <//>`;
}

function Critica84({nav,x}){
 const s=useS2(),r=risposte84(s),rec=r[x.id],box=useRef(null);
 const registrata=s.bozzeCritiche84?.[x.id]||{};
 const [fine,chiudi]=useState(!!rec?.tot&&!Number.isInteger(rec.voto));
 const [turno,nuovo]=useState(rec?.tot||0);
 const last=!fine&&Number.isInteger(rec?.voto)&&registrata.giro!==rec.tot?{}:registrata;
 const testo=last.testo||'',indizio=!!last.aiuto;
 const lesson=lessonByKey(x.k),altra=prossimo84(r,x);
 const inizio=()=>{const scroll=box.current?.closest('.o-scroll');if(scroll)scroll.scrollTop=0};
 const salva=b=>s2set(o=>({bozzeCritiche84:{...o.bozzeCritiche84,[x.id]:{...last,...b,giro:rec?.tot||0}}}));
 const controlla=()=>{
  if(!testo.trim())return;
  salva84(x.id,registra84(rec,indizio?'indizio':'libero',null,Date.now()));chiudi(true);inizio();
 };
 const ancora=()=>{salva({testo:'',aiuto:false});nuovo(rec.tot);chiudi(false);inizio()};
 return html`<${Page79} nav=${nav} title="Trova l’errore" pill=${x.id} pose="indica" color="#ffdfb8">
  <div class="p84" ref=${box}>
   <small>${corso84.corsi[x.c][0]} · ${x.t}</small>
   <div class="problema84"><h2>${x.q}</h2></div>
   ${!fine?html`<div class="p84">
     <p>Qual è il passaggio sbagliato? Correggilo e cambia un’ipotesi per mostrare quando la conclusione potrebbe essere diversa.</p>
     <label class="scrivi84">La tua correzione
      <textarea aria-label="La tua correzione" value=${testo} rows="5" maxLength="1200" onInput=${e=>salva({testo:e.target.value})} placeholder="L’errore è… La conseguenza è… Se invece…"></textarea>
     </label>
     <small>La bozza resta nel profilo locale fino al nuovo tentativo. Usa solo dati inventati.</small>
     ${indizio?html`<div class="memo84"><b>Indizio</b><p>${x.indizio}</p></div>`:html`<button type="button" class="btn84 soft84" onClick=${()=>salva({aiuto:true})}>Dammi un indizio</button>`}
     <button type="button" class="btn84" disabled=${!testo.trim()} onClick=${controlla}>Confronta la correzione</button>
     ${rec?.tot>0&&html`<small>Hai già visto questa prova. Il nuovo tentativo è un ripasso.</small>`}
    </div>`:html`<div class="p84">
     <small>${indizio?'Con indizio':'Senza indizio'} · Autovalutazione</small>
     <div class="memo84"><b>La tua correzione</b><p>${testo}</p></div>
     <div class="nota84 giusta84"><b>Il passaggio da correggere</b><p>${x.soluzione}</p></div>
     <div class="nota84"><b>Se cambia un’ipotesi</b><p>${x.limite}</p></div>
     <p>Hai individuato l’errore, spiegato la conseguenza e discusso una condizione diversa?</p>
     <div class="giudica84">${['Da rifare','In parte','Sì, tutti e tre'].map((v,i)=>html`<button key=${i} type="button" aria-pressed=${rec?.voto===i} onClick=${()=>salva84(x.id,giudizio84({...rec,passo:turno?rec.passoPrima??-1:-1},i,Date.now()))}>${v}</button>`)}</div>
     ${Number.isInteger(rec?.voto)&&html`<small aria-live="polite">Ripasso il ${giorno84(rec.quando)} · La motivazione è autovalutata.</small>`}
     ${laboratori84[x.id]&&html`<button type="button" class="btn84" onClick=${()=>nav.go('lab84',{id:x.id})}>Apri il laboratorio</button>`}
     ${altra&&html`<button class="btn84" type="button" onClick=${()=>nav.replace('scelta84',{id:altra.id})}>Prova un altro caso</button>`}
     <button class="btn84 soft84" type="button" onClick=${()=>openLesson79(nav,lesson)}>Riprendi · ${lesson.title}</button>
     <button class="link84" type="button" onClick=${ancora}>Cancella la bozza e riprova</button></div>`}
  </div>
 <//>`;
}
