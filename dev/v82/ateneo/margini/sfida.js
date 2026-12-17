// Riferimenti ai passaggi di teoria con i soli simboli, mai ai dati della risposta.
const schede86={
 conto:{calcolo:[0,1,3],errore:[4,5],inverso:[8],confronto:[5,9,10],decisione:[2,4,11]},
 fabbrica:{calcolo:[1,2,3,4],errore:[4,7,8,9],inverso:[5,6,10,11],confronto:[4,8,12],decisione:[13,14]},
 banca:{calcolo:[1,2,3,4],errore:[4,5],inverso:[8,10],confronto:[8],decisione:[11,12]},
 leva:{calcolo:[0,1,2,4,5],errore:[2,4,7],inverso:[3,4,6,7],confronto:[1,2,4,5],decisione:[4,7,8]},
 futures:{calcolo:[2,3,4,5],errore:[2,3,4,5],inverso:[2,8],confronto:[3,4,5,9,11],decisione:[3,4,5,9]},
 finale:{decisione:[0,2,3,4,5,6]}
};
function Formulario86({m,q}){
 const pagine=(m.schede||schede86[m.id])[q.tipo];
 return html`<div class="p84 formulario86">
  <h3>Formulario</h3>
  <small>Scorri le formule lunghe o apri «In testo». Scegli quali relazioni usare per il caso.</small>
  ${pagine.map(i=>html`<div key=${i}>
   <${Equazione84} tex=${m.passi[i][2]}/>
   <details><summary>Simboli · ${m.passi[i][0]}</summary><p>${m.passi[i][1]}</p></details>
  </div>`)}
 </div>`;
}
function Griglia86({voti={},salva}){
 return html`<div class="p84 griglia86">
  <h3>Valuta la tua risposta</h3><small>La griglia è personale. Il voto sui calcoli e sulle scelte resta separato.</small>
  ${voci86.map((v,i)=>html`<div key=${v} class="nota84">
   <b>${v}</b><p>${rubrica86[i]}</p>
   <div role="group" aria-label=${v} class="giudica84">${['Da rifare','In parte','Sì'].map((testo,j)=>html`<button type="button" key=${j} aria-pressed=${voti[i]===j} onClick=${()=>salva({...voti,[i]:j})}>${testo}</button>`)}</div>
  </div>`)}
  ${Object.keys(voti).length===4&&html`<p aria-live="polite">Autovalutazione · ${Object.values(voti).reduce((a,b)=>a+b,0)} su 8</p>`}
 </div>`;
}
function Prova86({nav}){
 const s=leggiStato86(useS2()),a=s.attuale,q=codici86[a?.uid];
 if(!q)return html`<${Ingresso86} nav=${nav}/>`;
 return html`<${Compito86} key=${q.uid+(a.consegnata?'-esito':'-prova')} s=${s} a=${a} q=${q} nav=${nav}/>`;
}
function Compito86({s,a,q,nav}){
 const m=temi86[q.tema],sc=useRef(null),g=a.serie,esito=esame86(q,a);
 const cambia=p=>modifica86(a,p);
 const aggiorna=()=>{const el=sc.current?.closest('.o-scroll');if(el)el.scrollTop=0};
 const inizia=x=>{
  aggiorna();
  if(x.serie)cambia86({attuale:x});
  else {const bozze={...s.bozze},attuale=bozze[x.uid]||x;delete bozze[x.uid];cambia86({attuale,bozze})}
 };
 const verifica=()=>{if(valido86(a,q)){aggiorna();aggiorna86(st=>consegna86(st,st.attuale))}};
 const aiuto=e=>{if(e.currentTarget.open&&!a.aiuto)cambia({aiuto:true})};
 const successiva=scegli86(s,m,s.livello,q.tipo);
 const tutte=g&&g.risposte.length===g.elenco.length;
 const risolti=g?.risposte.filter(x=>x.ok).length;
 const finale=m.id==='finale'||m===consiglio87||m===bivio88||m===offerte89;
 const piu=altro86(s,q);
 const attuali=s.esiti?.[q.uid]?.voti;
 const rank=livello86(s,m);
 return html`<${Page79} nav=${nav} title=${q.titolo} pill=${'Livello '+q.livello+' · '+capacita86[q.tipo]} color=${m.colore} pose=${a.consegnata?'insegna':'indica'}>
  <div class="p84 percorso86" ref=${sc}>
   <small>${m.tema} · Variante ${q.variante} di 2${g?' · Giro misto '+(g.risposte.length+Number(!a.consegnata))+' / '+g.elenco.length:''}</small>
   ${g&&html`<${Avanza86} n=${g.risposte.length} max=${g.elenco.length}/>`}
   ${!a.consegnata?html`<div class="p84">
    <div class="problema84"><p>${q.caso}</p><${Dati86} righe=${q.dati}/></div>
    ${q.numeri.length>0&&a.formulario!==false&&html`<${Formulario86} m=${m} q=${q}/>`}
    <details class="guida86" onToggle=${aiuto}><summary>Metodo ed esempio · con aiuto</summary><${Metodo86} m=${m}/>
      ${m===bivio88&&html`<div><h3>Un esempio con dati diversi</h3><${Passi86} righe=${m.calcoli(m.esempio)}/></div>`}
      ${!finale&&html`<div><h3>Un esempio con dati diversi</h3><${Passi86} righe=${m.simula(m.esempio).passaggi}/></div>`}
    </details>
    <h2>${q.domanda}</h2>
    ${q.numeri.length>0&&html`<small>Mantieni tutte le cifre nei passaggi. Scrivi il numero esatto o arrotonda a due decimali, senza unità o separatori delle migliaia. Accettiamo punto e virgola decimale.</small>`}
    ${q.numeri.map(([nome,y,u],i)=>html`<label class="scrivi84" key=${i}>${nome} · ${u}
     <input type="text" aria-label=${nome} autoComplete="off" maxLength="26" value=${a.campi[i]||''} onInput=${e=>cambia({campi:{...a.campi,[i]:e.target.value}})}/>
     ${a.campi[i]&&leggi84(a.campi[i])===null&&html`<small>Inserisci un solo numero, con il segno se è negativo.</small>`}</label>`)}
    ${q.opzioni.length>0&&html`<div class="p84" role="group" aria-label="Scegli una risposta">
     ${a.ordine.map((j,i)=>html`<button class="opz84" key=${j} type="button" aria-pressed=${a.scelta===j} onClick=${()=>cambia({scelta:j})}><b>${['A','B','C'][i]}</b><span>${q.opzioni[j][0]}</span></button>`)}
    </div>`}
    <details class="guida86" onToggle=${aiuto}><summary>Un indizio · con aiuto</summary><p>${q.indizio}</p></details>
    <div class="memo84"><h3>${q.livello===3?'Difendi la decisione':'Spiega la scelta · facoltativo'}</h3>
     <label class="scrivi84">${q.difesa}<textarea rows="4" maxLength="1800" aria-label="Il tuo ragionamento" value=${a.ragione} onInput=${e=>cambia({ragione:e.target.value})} placeholder="Uso questi dati perché… Cambierei idea se…"></textarea></label>
     <small>Usa solo i dati del caso. La bozza resta nel profilo locale.</small>
    </div>
    <small aria-live="polite">${a.aiuto?'Prova assistita · puoi riprovare con dati nuovi.':'Senza aiuti · puoi consultare il metodo o un indizio.'}</small>
    <button class="btn84" type="button" disabled=${!valido86(a,q)} onClick=${verifica}>Verifica la risposta</button>
    ${!valido86(a,q)&&html`<small>${[q.numeri.some((_,i)=>leggi84(a.campi[i])===null)?'Completa i valori numerici.':'',q.opzioni.length&&!Number.isInteger(a.scelta)?'Scegli una risposta.':'',q.livello===3&&!a.ragione.trim()?'Scrivi la motivazione.':''].filter(Boolean).join(' ')}</small>`}
   </div>`:html`<div class="p84">
    <div class=${'nota84 '+(esito.ok?'giusta84':'errore84')}><h2>${esito.punti} su ${esito.n} · ${esito.ok?'Risposta corretta':'Rivedi i passaggi'}</h2>
     <p>${a.aiuto?'Hai consultato la guida o l’indizio.':'Hai risposto senza aiuti.'} Il punteggio riguarda solo numeri e scelte.</p>
     ${!finale&&rank>q.livello&&!s.livello&&html`<b>Prossima tappa · Livello ${rank}</b>`}
    </div>
    <details><summary>Rileggi il problema</summary><p>${q.caso}</p><${Dati86} righe=${q.dati}/><p>${q.domanda}</p></details>
    ${q.numeri.map(([nome,y,u,h],i)=>html`<div key=${i} class=${'nota84 '+(esito.valori[i]?'giusta84':'errore84')}>
     <b>${nome} · ${n84(y,2)} ${u}</b>
     <small>${esito.valori[i]?'Corretto':'Da ricontrollare'} · Hai scritto ${a.campi[i]} ${u}</small>
     ${!esito.valori[i]&&html`<p>${h}</p>`}</div>`)}
    ${q.diagramma&&html`<${SoluzioneGrafica89} m=${m} q=${q}/>`}
    <h3>Svolgimento</h3><${Passi86} righe=${q.soluzione}/>
    ${q.opzioni.length>0&&a.ordine.map((j,i)=>html`<div key=${j} class=${'nota84 '+(j===0?'giusta84':j===a.scelta?'errore84':'')}>
     <small>${['A','B','C'][i]} · ${j===0?'Risposta corretta':'Perché non funziona'}${a.scelta===j?' · La tua scelta':''}</small>
     <b>${q.opzioni[j][0]}</b><p>${q.opzioni[j][1]}</p></div>`)}
    <div class="memo84"><b>${q.difesa}</b>${a.ragione&&html`<p>La tua risposta · ${a.ragione}</p>`}
      <b>Una possibile motivazione</b><p>${q.modello}</p></div>
    ${a.ragione.trim()&&html`<${Griglia86} voti=${attuali} salva=${voti=>aggiorna86(st=>({...st,esiti:{...st.esiti,[q.uid]:{...st.esiti[q.uid],voti}}}))}/>`}
    ${g&&!tutte&&html`<button type="button" class="btn84" onClick=${()=>inizia(prossimoGiro86(s,g))}>Prossimo tema · ${g.risposte.length+1} di ${g.elenco.length}</button>`}
    ${tutte&&html`<div class="problema84"><h2>Giro completato · ${risolti} su ${g.elenco.length}</h2>
     ${g.risposte.map(r=>html`<div key=${r.uid}><b>${temi86[r.tema].tema}</b><small>Livello ${r.livello} · ${r.ok?'Corretta':'Da ripassare'} · ${r.aiuto?'con aiuti':'senza aiuti'}</small></div>`)}
     <button class="btn84" type="button" onClick=${()=>inizia(iniziaGiro86(s,m.banca))}>Nuovo giro misto</button></div>`}
    ${(!g||tutte)&&html`<div class="p84">
     ${!finale&&html`<button type="button" class="btn84" onClick=${()=>inizia(avvia86(s,m,successiva))}>Cambia esercizio · Livello ${successiva.livello}</button>`}
     <button type="button" class="btn84 soft84" onClick=${()=>inizia(avvia86(s,m,piu))}>Riprova con dati diversi</button>
     <${Ponte87} m=${m} nav=${nav}/><button type="button" class="link84" onClick=${nav.back}>Torna alla pagina precedente</button>
    </div>`}
   </div>`}
  </div>
 <//>`;
}
function Comitato86({nav}){
 const s=leggiStato86(useS2()),m=finale86;
 const q=scegli86(s,m,3);
 return html`<${Page79} title=${m.titolo} nav=${nav} pose="insegna" pill=${m.tema} color=${m.colore}>
  <div class="p84 percorso86"><div class="problema84"><h2>${m.previsione}</h2><p>${m.obiettivo}</p></div>
   <p>${m.pre}</p><${Metodo86} m=${m}/>
   <button class="btn84" type="button" onClick=${()=>apriProva86(nav,s,avvia86(s,m,q))}>Apri il dossier · Variante ${q.variante}</button>
  </div>
 <//>`;
}

