function Porta86({nav,l,code,breve=false}){
 return html`<${Porta90} nav=${nav} l=${l} code=${code} breve=${breve}/><${Portale87} key="alberi" nav=${nav} l=${l} code=${code} breve=${breve} banca="alberi"/><${Portale87} key="nuovo" nav=${nav} l=${l} code=${code} breve=${breve} banca="rimborsi"/><${Portale87} key="prima" nav=${nav} l=${l} code=${code} breve=${breve}/><${Portale87} key="dopo" nav=${nav} l=${l} code=${code} breve=${breve} banca=${true}/>`;
}
function Portale87({nav,l,code,breve,banca=false}){
 const rami=banca==='alberi',nuovo=banca==='rimborsi';
 const list=gruppo88(banca).filter(m=>l?m.chiavi.includes(l.key):code?m.code===code||m.chiavi.some(k=>lessonByKey(k)?.course?.code===code):true);
 if(!list.length)return null;
 const m=(l||code)&&list.length===1?list[0]:null;
 const vai=()=>m?nav.go('studio86',{id:m.id}):nav.go(rami?'alberi89':nuovo?'rimborsi88':banca?'tassi87':'margini86',{});
 return html`<button class=${rami?'invito83 porta86 tr89':nuovo?'invito83 porta86 imb88':banca?'invito83 porta86 tassi87':'invito83 porta86'} type="button" onClick=${vai}>
  <span><small>${m?'Lezione e simulatore':rami?'Obbligazioni, opzioni e tassi':nuovo?'Mutui, obbligazioni e coperture':banca?'Depositi, obbligazioni e swap':breve?'Sfida individuale · 5 casi':'Dal bilancio ai futures · 3 livelli'}</small>
   <strong>${m?m.tema:rami?'Alberi binomiali':nuovo?'Rimborsi anticipati':banca?'Rischio di tasso':'Sfide sui margini'}</strong></span>
  <span aria-hidden="true">→</span>
 <//>`;
}
function Avanza86({n,max}){
 return html`<div class="scaletta84" aria-hidden="true">${Array.from({length:max},(_,i)=>html`<span class=${i<n?'act84':''} key=${i}></span>`)}</div>`;
}
function Dati86({righe}){
 return html`<dl class="dati86">${righe.map(([h,v],i)=>html`<div key=${i}><dt>${h}</dt><dd>${v}</dd></div>`)}</dl>`;
}
function Passi86({righe}){
 return html`<div class="p84">${righe.map(([titolo,testo,tex],i)=>html`<div class="passo86" key=${i}>
   <h3>${titolo}</h3><p>${testo}</p>${tex&&html`<${Equazione84} tex=${tex}/>`}
  </div>`)}</div>`;
}
function Metodo86({m}){
 return html`<div class="p84"><p>${m.intuizione}</p>
   <${Passi86} righe=${m.passi}/>
   <div class="nota84 errore84"><b>Quando cambia la conclusione</b><p>${m.limite}</p></div>
 </div>`;
}
function Livelli86({s}){
 const grado=s.livello||0;
 return html`<div class="p84"><h2>Scegli la difficoltà</h2>
  <div class="livelli86">${livelli86.map((v,i)=>html`<button class="opz84" key=${i} type="button" aria-pressed=${grado===i} onClick=${()=>cambia86({livello:i})}>${i?i+' · ':''}${v}</button>`)}</div>
  <small aria-live="polite">${[
   'Parti dal livello raggiunto in ogni tema. Due tipi di prova risolti senza aiuti ti fanno avanzare. Se sbagli, prova dati diversi.',
   'Ricostruisci i numeri e scegli il metodo. Il primo livello serve a capire che cosa misuri.',
   'Riconosci l’errore di un collega o risali al dato mancante. Controlla segni, soglie e denominatori.',
   'Confronta proposte o difendi una decisione scritta. Distingui i fatti dalle ipotesi e dichiara un limite.'
  ][grado]}</small>
  <button type="button" class="opz84" aria-pressed=${!!s.aMemoria} onClick=${()=>cambia86({aMemoria:!s.aMemoria})}>${s.aMemoria?'Senza formulario · Mostra le formule':'Con formulario · Prova a memoria'}</button>
  <small>La scelta vale dalle prossime prove. Il formulario è materiale di consultazione. Aprire il metodo svolto o un indizio conta come aiuto.</small>
 </div>`;
}
function Riprendi86({s,nav,banca=false}){
 const a=s.attuale,q=codici86[a?.uid];
 if(!q||temi86[q.tema].banca!==banca||a.consegnata&&(!a.serie||a.serie.risposte.length===a.serie.elenco.length))return null;
 return html`<button type="button" class="btn84 soft84" onClick=${()=>nav.go('prova86',{})}>Riprendi · ${q.titolo}${a.serie?' · Giro misto':''}</button>`;
}
function Ingresso86({nav,banca=false}){
 const rami=banca==='alberi',nuovo=banca==='rimborsi',gruppo=gruppo88(banca);
 const attinente=a=>temi86[codici86[a?.uid]?.tema]?.banca===banca;
 const s=leggiStato86(useS2()),records=Object.values(s.esiti||{}).filter(attinente),due=ripassi86(s,Date.now()).filter(attinente);
 const n=records.filter(x=>x.solo).length;
 const altre=Object.values(s.bozze||{}).filter(x=>attinente(x)&&!x.serie);
 const giro=s.bozze?.[nomeGiro88(banca)]||attinente(s.attuale)&&s.attuale?.serie?.risposte.length<s.attuale?.serie?.elenco.length;
 return html`<${Page79} nav=${nav} title=${rami?'Alberi binomiali':nuovo?'Rimborsi anticipati':banca?'Rischio di tasso':'Sfide sui margini'} color=${rami?'#c6eee9':nuovo?'#e1d8ff':banca?'#ccdefe':'#b4eace'} pose="allena" pill="5 temi · 3 livelli">
  <div class="p84 percorso86">
   ${rami?html`<${MenuAlberi89} nav=${nav}/>`:nuovo?html`<p>Velonda vuole restituire un prestito in anticipo. Perché la banca potrebbe preferire aspettare? Segui il denaro dai mutui delle famiglie fino alla decisione di chi gestisce il rischio.</p>
   <button class="btn84 soft84" type="button" onClick=${()=>nav.go('bivio88',{})}>Prova il caso interattivo · Il bivio di Velonda →</button>`:banca?html`<p>Sei nella tesoreria di Banca Riva. I prestiti rendono di più, ma i clienti spostano i depositi. Scopri quanto guadagnerà la banca nei prossimi dodici mesi e quanto valgono oggi le sue promesse.</p>`:html`<p>Di ogni euro di vendite quanto rimane all’impresa? E quanti soldi servono per tenere aperta una posizione? La parola è la stessa. Cambiano il rischio e il conto da fare.</p>`}
   <div class="metriche84"><div><b>${records.length} / ${Object.values(codici86).filter(attinente).length}</b>prove affrontate</div><div><b>${n}</b>corrette senza aiuti</div></div>
   <${Riprendi86} s=${s} nav=${nav} banca=${banca}/>
   ${altre.length>0&&html`<details><summary>Altre prove in sospeso · ${altre.length}</summary>
    ${altre.map(x=>html`<button key=${x.uid} class="voce84" type="button" onClick=${()=>apriProva86(nav,s,x)}>${codici86[x.uid].titolo} →</button>`)}
   </details>`}
   ${due.length>0&&html`<button class="btn84 soft84" type="button" onClick=${()=>{const q=codici86[due[0].uid];apriProva86(nav,s,avvia86(s,temi86[q.tema],q))}}>Ripasso di oggi · ${due.length}</button>`}
   <${Livelli86} s=${s}/>
   <button class="btn84" type="button" onClick=${()=>apriProva86(nav,s,iniziaGiro86(s,banca))}>${giro?'Riprendi il giro misto':'Inizia il giro misto · 5 casi'}</button>
   <small>Un caso per tema. Per prepararti prima della sfida, apri una lezione e modifica i dati dell’esempio.</small>
   ${banca===true&&html`<button type="button" class="link84" onClick=${()=>nav.go('studio86',{id:'banca'})}>Ripassa le basi del margine d’interesse →</button>`}
   <button type="button" class="btn84 soft84" onClick=${()=>nav.go('carte87',{banca})}>Ripassa con le flashcard</button>
   <h2>Studia un tema</h2>
   <div class="indice86">${gruppo.map((m,i)=>{
     const viste=m.prove.filter(q=>s.esiti?.[q.uid]).length;
     return html`<button key=${m.id} type="button" class="tema86" onClick=${()=>nav.go('studio86',{id:m.id})}>
      <span class="num86" style=${{background:m.colore}}>${i+1}</span><span><small>${m.tema}</small><strong>${m.titolo}</strong>
       <small>${viste} di ${m.prove.length} · ${s.diari?.[m.id]?.fase?'Riprendi · ':''}Livello ${s.livello||livello86(s,m)}</small></span><b aria-hidden="true">→</b>
     </button>`;
   })}</div>
   <button class="btn84 finale86" type="button" onClick=${()=>nav.go(rami?'offerte89':nuovo?'bivio88':banca?'riva87':'comitato86',{})}>${rami?'Caso finale · Le due offerte':nuovo?'Caso finale · Il bivio di Velonda':banca?'Comitato di Banca Riva':'Caso finale · Il piano di Velonda'}</button>
   <button class="link84" type="button" onClick=${()=>nav.replace(rami?'rimborsi88':nuovo?'tassi87':banca?'margini86':'tassi87',{})}>${rami?'Vai ai rimborsi anticipati':nuovo?'Ripassa il rischio di tasso':banca?'Vai alle sfide sui margini':'Vai al rischio di tasso'} →</button>
   ${nuovo&&html`<button class="link84" type="button" onClick=${()=>nav.go('alberi89',{})}>Vai agli alberi binomiali →</button>`}
   ${!rami&&!nuovo&&html`<button class="link84" type="button" onClick=${()=>nav.replace('rimborsi88',{})}>Vai ai rimborsi anticipati →</button>`}
   <details><summary>Come funziona il punteggio</summary>
    <p>Conta l’ultimo tentativo per ciascuna traccia. Il punteggio automatico valuta numeri e scelte. La motivazione ha una griglia separata. Il calendario ripropone gli errori e le risposte assistite il giorno successivo, poi distanzia i successi fino a 30 giorni.</p>
    <p>I livelli sono interni a Centcraft, progetto indipendente. Esempi e contratti sono simulati. Il salvataggio è locale e separato dai punti delle lezioni.</p>
   </details>
   ${records.length>0&&html`<details><summary>Ultime risposte</summary>${records.sort((a,b)=>b.turno-a.turno).slice(0,12).map(r=>html`<div key=${r.uid} class="storico86"><b>${codici86[r.uid]?.titolo}</b><small>${r.ok?'Corretta':'Da rivedere'} · ${r.aiuto?'con aiuti':'senza aiuti'} · Ripasso ${giorno84(r.ripasso)}</small></div>`)}</details>`}
  </div>
 <//>`;
}
function Simula86({m,dati,cambia}){
 const z=m.simula(dati);
 return html`<div class="p84"><p>${m.esperimento}</p>
  ${disegnabile89(m)?html`<${Albero89} m=${m} d=${dati} cambia=${cambia}/>
   <div class="esito84"><${Dati86} righe=${z.indicatori.map(([l,y,u])=>[l,typeof y==='number'?n84(y,3)+' '+(u||''):String(y)])}/></div>`:html`<div class="comandi84">${m.leve.map(([k,label,min,max,step,u])=>html`<label key=${k}><b>${label} · ${n84(dati[k])} ${u}</b>
    <input type="range" min=${min} max=${max} step=${step} value=${dati[k]} aria-label=${label} onInput=${e=>cambia({...dati,[k]:+e.target.value})}/></label>`)}
   <button type="button" class="link84" onClick=${()=>cambia(m.esempio)}>Ripristina i dati iniziali</button>
   <div aria-live="polite" class="esito84"><${Dati86} righe=${z.indicatori.map(([l,y,u])=>[l,typeof y==='number'?n84(y,3)+' '+(u||''):String(y)])}/></div>
  </div>`}
  <div class="nota84"><b>Controlla la tua previsione</b><p>${z.lettura}</p></div>
  <${Dati86} righe=${z.dati}/>
  <${Passi86} righe=${z.passaggi}/>
 </div>`;
}
function Studio86({nav,id}){
 const s=leggiStato86(useS2()),m=temi86[id],d=s.diari?.[id]||{},ref=useRef(null);
 if(!m)return html`<${Ingresso86} nav=${nav}/>`;
 const fase=mostraPassi86(s,m);
 const vai=f=>{ricorda86(m,{fase:f});const sc=ref.current?.closest('.o-scroll');if(sc)sc.scrollTop=0};
 return html`<${Page79} nav=${nav} title=${m.titolo} pill=${m.tema} color=${m.colore} pose="insegna">
  <div class="p84 percorso86" ref=${ref}>
   <${Avanza86} n=${fase+1} max=${3}/>
   <h2>${fase+1} / 3 · ${['Fai una previsione','Costruisci il metodo','Sperimenta'][fase]}</h2>
   ${disegnabile89(m)&&fase<2&&html`<div class="p84">
    <${Albero89} key=${fase} m=${m} d=${m.esempio} preview=${fase===0}/>
    ${fase===0&&html`<button class="btn84 soft84" type="button" onClick=${()=>vai(1)}>Svela i valori sui rami</button>`}
    <button class="link84" type="button" onClick=${()=>nav.go('banco89',{id:m.id})}>Esplora il diagramma con dati modificabili →</button>
   </div>`}
   ${fase===0&&html`<div class="problema84"><b>${m.previsione}</b>
      <label class="scrivi84">Che cosa ti aspetti?<textarea value=${d.pre||''} rows="3" maxLength="800" placeholder="Credo che… perché…" onInput=${e=>ricorda86(m,{pre:e.target.value})}></textarea></label>
     </div>
     <div><h3>Da dove partire</h3><p>${m.pre}</p></div>
     <div class="memo84"><b>Obiettivo</b><p>${m.obiettivo}</p></div>
     <button class="btn84" type="button" onClick=${()=>vai(1)}>Scopri il metodo</button>`}
   ${fase===1&&html`<div class="p84"><${Metodo86} m=${m}/><button type="button" class="btn84" onClick=${()=>vai(2)}>Apri il simulatore</button></div>`}
   ${fase===2&&html`<div class="p84"><${Simula86} m=${m} dati=${d.dati||m.esempio} cambia=${dati=>ricorda86(m,{dati})}/>
    ${d.pre&&html`<div class="memo84">La tua previsione · ${d.pre}</div>`}
    <${Livelli86} s=${s}/><${Riprendi86} s=${s} nav=${nav} banca=${m.banca}/>
    <button class="btn84" type="button" onClick=${()=>apriProva86(nav,s,avvia86(s,m,scegli86(s,m,s.livello)))}>Prova con dati nuovi · Livello ${s.livello||livello86(s,m)}</button><${Ponte87} m=${m} nav=${nav}/></div>`}
   ${disegnabile89(m)&&html`<button class="link84" type="button" onClick=${()=>nav.go('alberi89',{})}>Tutti gli alberi e il nodo mancante →</button>`}
   ${fase>0&&html`<button class="link84" type="button" onClick=${()=>vai(fase-1)}>Torna al passaggio precedente</button>`}
   <details><summary>Lezioni collegate</summary>${m.chiavi.map(k=>lessonByKey(k)).filter(Boolean).map(l=>html`<button class="voce84" type="button" key=${l.key} onClick=${()=>openLesson79(nav,l)}>${l.title} →</button>`)}</details>
  </div>
 <//>`;
}

