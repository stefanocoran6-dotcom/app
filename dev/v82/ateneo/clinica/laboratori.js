function Equazione84({tex}){
 const plain=inChiaro82(tex);
 return html`<div class="equaz84"><div class="math84" tabIndex="0" aria-label=${plain}>${equazione82(tex,plain)}</div><details><summary>In testo</summary><span>${plain}</span></details></div>`;
}
function Dataset84({m}){
 return html`<div class="data84"><p>${m.contesto}</p>
  ${m.dati?.map(([h,t])=>html`<div key=${h}><b>${h}</b><p>${t}</p></div>`)}
  ${m.table&&html`<div class="scroll84"><table><thead><tr>${m.table.h.map(v=>html`<th key=${v} scope="col">${v}</th>`)}</tr></thead>
  <tbody>${m.table.rows.map((r,i)=>html`<tr key=${i}>${r.map((v,j)=>html`<td key=${j}>${v}</td>`)}</tr>`)}</tbody></table></div>`}
 </div>`;
}
function Grafico84({m}){
 const [[title,...r]]=m.chart,max=Math.max(...r.map(Math.abs),.001),mixed=r.some(x=>x<0);
 return html`<figure class="graf84"><figcaption>${title} · ${m.unit}</figcaption>
  ${r.map((v,i)=>html`<div key=${i}><div class="intest84"><span>${m.labels[i]}</span><b>${n84(v,2)}</b></div>
    <div class=${'range84 '+(mixed?'zero84':'')}><div style=${{left:(mixed?50+Math.min(0,50*v/max):0)+'%',width:((mixed?50:100)*Math.abs(v)/max)+'%',background:v<0?'#c46245':'#22775e'}}></div></div></div>`)}
 </figure>`;
}
function Soluzione84({m,risp}){
 return html`<div class="p84">
  <${Grafico84} m=${m}/>
  ${m.extra&&html`<p>${m.extra}</p>`}
  ${m.replica?.map(([titolo,tex],i)=>html`<div key=${i}><h3>${titolo}</h3><${Equazione84} tex=${tex}/></div>`)}
  ${m.entries.map((e,i)=>{
   const ok=risp&&voto84(risp[i],e);
   return html`<div key=${i} class=${'nota84 '+(risp?(ok?'giusta84':'errore84'):'')}>
    <b>${e.nome} · ${n84(e.y,e.dec)} ${e.u}</b>
    ${risp&&html`<p>${ok?'Corretto':'Da ricontrollare'} · Hai scritto ${risp[i]} ${e.u}</p>`}
    ${risp&&!ok&&html`<p>${e.h}</p>`}
    <${Equazione84} tex=${e.tex}/>
    ${e.extra&&html`<p>${e.extra}</p>`}
   </div>`;
  })}
  <div class="memo84"><b>Che cosa significa</b><p>${m.lettura}</p></div>
  <div class="nota84"><b>È plausibile?</b><p>${m.controllo}</p></div>
 </div>`;
}
function Metodo84({l}){
 return html`<div class="p84"><p>${l.intuizione}</p>
  ${l.passi.map(([tit,txt,tex],i)=>html`<div key=${tit}><h3>${i+1}. ${tit}</h3><p>${txt}</p><${Equazione84} tex=${tex}/></div>`)}
  <div class="nota84 errore84"><b>Dove il metodo può fallire</b><p>${l.limite}</p></div>
 </div>`;
}
function Laboratori84({nav,id}){
 const l=laboratori84[id];
 if(!l)return html`<${Casi84} nav=${nav}/>`;
 return html`<${Banco84} key=${id} nav=${nav} l=${l} id=${id}/>`;
}
function Banco84({nav,l,id}){
 const store=useS2(),box=useRef(null);
 const last=store.banchi84?.[id]||{},fase=last.fase??0,giro=last.giro??0,dati=last.dati||l.esempio;
 const prova=!(fase<3),m=l.fn(prova?l.prove[giro]:dati),campi=last.campi||{},passati=m.entries.map((e,i)=>voto84(campi[i],e)).filter(Boolean).length;
 const valido=!!last.frase?.trim()&&m.entries.every((e,i)=>leggi84(campi[i])!==null);
 const salva=p=>s2set(s=>({banchi84:{...s.banchi84,[id]:{...s.banchi84?.[id],...p}}}));
 const passa=(f,patch={})=>{salva({...patch,fase:f});const scr=box.current?.closest('.o-scroll');if(scr)scr.scrollTop=0};
 const controlla=()=>{
  if(!valido)return;
  const esito={quando:Date.now(),giro,corretti:passati,totale:m.entries.length,aiuto:!!last.aiuto};
  passa(4,{storico:[...(last.storico||[]),esito].slice(-12),voto:null});
 };
 const riprova=()=>passa(3,{giro:(giro+1)%l.prove.length,frase:'',campi:{},aiuto:false,voto:null});
 const x=perId84.get(origine85(id));
 return html`<${Page79} nav=${nav} title=${l.titolo} pose="insegna" pill=${id} color="#cfc8fa">
  <div class="p84" ref=${box}>
   <small>${gruppi84[x.g]} · ${corso84.corsi[l.code][0]}</small>
   <div class="scaletta84" aria-label="Fase del laboratorio">${[0,1,2,3,4].map(i=>html`<span class=${i<=fase?'act84':''} key=${i}></span>`)}</div>
   <h2>${fase+1} / 5 · ${['Fai una previsione','Costruisci il metodo','Sperimenta','Ora tocca a te','Verifica e difendi'][fase]}</h2>
   ${fase===0&&html`<div class="problema84"><p>${l.frase}</p></div>
     <label class="scrivi84">Quale risultato ti aspetti?<textarea value=${last.pre||''} rows="3" onInput=${e=>salva({pre:e.target.value})} maxLength="640" placeholder="Credo che… perché…"></textarea></label>
     ${l.selezione&&html`<div class="p84">
       <h3>Scegli i dati</h3><p>${l.selezione[0]}</p>
       ${ordine84(id,giro).map((j,i)=>html`<button type="button" key=${j} class="opz84" aria-pressed=${last.sceltaDati===j} onClick=${()=>salva({sceltaDati:j})}><b>${['A','B','C'][i]}</b><span>${l.selezione[1][j][0]}</span></button>`)}
       <div aria-live="polite">${Number.isInteger(last.sceltaDati)&&html`<div class=${'nota84 '+(last.sceltaDati===0?'giusta84':'errore84')}>
        <b>${last.sceltaDati===0?'Hai i dati che servono':'Rivedi la scelta'}</b>
        <p>${l.selezione[1][last.sceltaDati][1]}</p></div>`}</div>
       ${(!last.pre?.trim()||last.sceltaDati!==0)&&html`<small>Per proseguire, scrivi una previsione e individua i dati necessari. Puoi cambiare scelta.</small>`}
     </div>`}
     <button class="btn84" type="button" disabled=${!!l.selezione&&(!last.pre?.trim()||last.sceltaDati!==0)} onClick=${()=>passa(1)}>Scopri il metodo</button>`}
   ${fase===1&&html`<${Metodo84} l=${l}/><button type="button" class="btn84" onClick=${()=>passa(2)}>Apri l’esempio</button>`}
   ${fase===2&&html`
     <div class="memo84">${l.esperimento}</div>
     <div class="comandi84">${l.leve.map(([k,label,min,max,step,u])=>{
      const v=k.split('.').reduce((obj,prop)=>obj[prop],dati);
      return html`<label key=${k}><b>${label} · ${n84(v)} ${u}</b><input type="range" min=${min} max=${max} step=${step} value=${v} aria-label=${label} onInput=${e=>salva({dati:sposta84(dati,k,+e.target.value)})}/></label>`;
     })}
     <button type="button" class="link84" onClick=${()=>salva({dati:l.esempio})}>Ripristina l’esempio</button>
     <div class="esito84" aria-live="polite">${m.entries.slice(-1).map(e=>html`<b key=${e.nome}>${e.nome} · ${n84(e.y,2)} ${e.u}</b>`)}</div></div>
     <${Dataset84} m=${m}/><${Soluzione84} m=${m}/>
     ${last.pre&&html`<div class="memo84">La tua previsione · ${last.pre}</div>`}
     <button type="button" class="btn84" onClick=${()=>passa(3)}>Prova con dati diversi</button>`}
   ${fase===3&&html`
     <small>Scenario ${giro+1} di 3 · ${last.aiuto?'Con aiuto':'Senza aiuti'}</small>
     <${Dataset84} m=${m}/><p>${m.richiesta}</p>
     <details onToggle=${e=>{if(e.currentTarget.open&&!last.aiuto)salva({aiuto:true})}}><summary>Rivedi le formule · con aiuto</summary><${Metodo84} l=${l}/></details>
     <p class="s84">Per ogni risultato usa due decimali, oppure il numero esatto. Mantieni la precisione nei passaggi. Scrivi solo il numero, senza separatori delle migliaia. Puoi usare la virgola o il punto.</p>
     ${m.entries.map((e,i)=>html`<div key=${i}><label class="scrivi84">${e.nome} · ${e.u}
      <input type="text" aria-label=${e.nome} autoComplete="off" maxLength="25" value=${campi[i]??''} onInput=${ev=>salva({campi:{...campi,[i]:ev.target.value}})}/>
      ${campi[i]&&leggi84(campi[i])===null&&html`<small>Inserisci un solo numero, senza unità.</small>`}</label></div>`)}
     <label class="scrivi84">Spiega il risultato e indica un limite<textarea rows="4" maxLength="1400" value=${last.frase||''} onInput=${e=>salva({frase:e.target.value})}></textarea></label>
     <button class="btn84" disabled=${!valido} type="button" onClick=${controlla}>Verifica i risultati</button>
     <p class="s84">I dati del laboratorio restano nel profilo locale. Usa soltanto i dati del caso.</p>`}
   ${fase===4&&html`
     <div class="memo84"><h2>${passati} su ${m.entries.length} calcoli corretti</h2><p>${last.aiuto?'Hai consultato la guida durante la prova.':'Hai consegnato senza riaprire la guida.'} Il giudizio scritto è autovalutato.</p></div>
     <details><summary>Rivedi i dati</summary><${Dataset84} m=${m}/></details>
     <${Soluzione84} m=${m} risp=${campi}/>
     <${Difendi84} id=${id} giro=${giro} key=${giro}/>
     <div class="memo84"><b>La tua conclusione</b><p>${last.frase}</p></div>
     <p>Hai spiegato il meccanismo e almeno una condizione che cambierebbe la conclusione?</p>
     <div class="giudica84">${['Da rifare','Solo in parte','Entrambi'].map((a,i)=>html`<button type="button" key=${i} aria-pressed=${last.voto===i} onClick=${()=>salva({voto:i,storico:last.storico.map((v,j)=>j===last.storico.length-1?{...v,voto:i}:v)})}>${a}</button>`)}</div>
     <button type="button" class="btn84" onClick=${riprova}>Cambia dati e riprova</button>
     <button type="button" class="btn84 soft84" onClick=${()=>passa(0,{pre:'',sceltaDati:null,dati:l.esempio,giro:(giro+1)%3,frase:'',campi:{},aiuto:false,voto:null})}>Riparti dalla previsione</button>
     <button type="button" class="link84" onClick=${()=>nav.go('scelta84',{id:x.id})}>Apri il caso di ragionamento</button>`}
   ${fase>0&&fase<4&&html`<button type="button" class="link84" onClick=${()=>passa(fase-1,fase===3?{aiuto:true}:{})}>Torna al passaggio precedente</button>`}
   ${last.storico?.length>0&&html`<details><summary>Ultime consegne</summary>${last.storico.slice().reverse().map((t,j)=>html`<p key=${j}>${giorno84(t.quando)} · Dati ${t.giro+1} · ${t.corretti}/${t.totale} · ${t.aiuto?'con aiuto':'senza aiuti'} · ${['da rifare','in parte','motivata'][t.voto]||'non autovalutata'}</p>`)}</details>`}
  </div>
 <//>`;
}


// Discussione successiva al calcolo. Ogni variante cambia il dato o il vincolo decisivo.
const discussioni84={
 'I-006.3':[
 ['Con metà capitale per azione i rischi si compensano perfettamente nei tre esiti. La maggiore redditività di una concorrente assorbe esattamente il calo dell’altra.',
 'Una fonte rivela che l’appalto può ancora saltare. La copertura rimane perfetta?',
 'Nei tre esiti iniziali ogni coppia di rendimenti ha la stessa somma. Nell’esito annullato la somma cambia. Anche una probabilità piccola restituisce variabilità alla combinazione. Per misurarla serve stimare quanto è affidabile la fonte.'],
 ['Il Sud ora vale metà della distribuzione. Lì entrambi i titoli rendono più della rispettiva media. Al Nord sono entrambi sotto la media. Queste due righe spingono la covarianza verso l’alto.',
 'Il direttore propone di dividere il denaro a metà perché così il rischio sarà per forza inferiore a quello di ciascuna azione. Che cosa obietti?',
 'Se tutti i movimenti fossero perfettamente allineati, sostituire parte del titolo più stabile con uno più volatile aumenterebbe il rischio. Anche qui i movimenti sono abbastanza concordi da rendere la combinazione leggermente più volatile della sola Pedalta. Occorre confrontare le varianze dei portafogli.'],
 ['Nord e Sud danno contributi uguali e contrari. Al Centro Velonda è sulla propria media. La covarianza nulla riassume questa compensazione.',
 'Se scopri che Velonda ha reso il 2%, sai qualcosa in più sul rendimento di Pedalta?',
 'Sì. Velonda rende il 2% solo al Centro. In quella riga Pedalta rende −2%. Conoscere il primo risultato modifica la distribuzione del secondo. Le variabili sono dipendenti pur avendo covarianza nulla.']
 ],
 'II-041.3':[
 ['Lo storico è la stima più bassa. Con venti osservazioni la giornata peggiore cade appena oltre il rango usato. Il valore storico più contenuto riflette anche questa scelta.',
 'Nella giornata più grave la perdita raddoppia. Il responsabile vede lo stesso VaR storico e dichiara che il rischio di coda è invariato. Cosa mostri?',
 'Metti a fianco del quantile la perdita peggiore e la perdita media nella frazione peggiore della distribuzione, detta expected shortfall. In questo campione la coda del 5% contiene una giornata. Il danno in quella giornata è cambiato anche se il valore al rango precedente è identico.'],
 ['Lo storico e la simulazione danno entrambi 270 €. Guardando le giornate oltre quel valore, lo storico arriva a 1.050 € mentre le perdite simulate si fermano a 675 €.',
 'Le stime coincidono. Puoi usarle indifferentemente per decidere quanta liquidità di emergenza tenere?',
 'I due metodi danno una risposta simile a una domanda sul rango. Il fabbisogno d’emergenza dipende anche dalle perdite oltre la soglia e dalla durata delle difficoltà di vendita. Aggiungi scenari severi e controlla i tempi di liquidazione.'],
 ['Il campione simulato produce una soglia di 1.125 €. Nel modello esatto basta arrivare a 450 €. La differenza deriva da quante volte il campione ha estratto la classe peggiore.',
 'Un collega cambia il seme finché il risultato rientra nel limite. Come presenteresti il dato al comitato?',
 'Dichiara il criterio usato prima del test. Riporta il quantile esatto, una serie di repliche con semi fissati in anticipo e lo scarto tra le stime. Selezionare a posteriori il risultato più comodo nasconde l’instabilità e altera la decisione.']
 ],
 'PM-007.7':[
 ['Il prezzo medio è peggiore di quello iniziale. Il vantaggio finale dipende dalla parte rimasta in contanti durante il ribasso. Il segno del totale da solo dice poco sulla competenza del gestore.',
 'Immagina che il cliente avesse richiesto l’esecuzione completa entro la chiusura. Come cambia il tuo giudizio?',
 'Il costo misurato resta favorevole. Il mandato introduce un criterio ulteriore. Ricostruisci i tentativi di esecuzione e i limiti concordati. Un esito fortunato non prova il rispetto delle istruzioni.'],
 ['Il prezzo pagato è favorevole ma il guadagno perso sulla parte non acquistata lo supera. Usare il solo prezzo medio condurrebbe al giudizio opposto.',
 'Se la parte non comprata fosse stata annullata dal cliente a metà giornata, quale dato mancherebbe?',
 'Servono ora e prezzo al momento della nuova decisione. Dopo la revoca il rialzo del titolo sulla parte annullata dipende dalla decisione del cliente. Mantieni separati il costo fino alla revoca e l’effetto della modifica del mandato.'],
 ['Sono state comprate tutte le azioni. Da quel momento una discesa colpisce in uguale misura il portafoglio reale e quello teorico.',
 'La chiusura viene rettificata al rialzo. A parità di quantità, prezzi eseguiti e spese, cambia il costo totale?',
 'Entrambi i portafogli guadagnano lo stesso importo dalla rettifica. Nella differenza l’effetto si annulla. Con anche una sola azione ineseguita tornerebbe a contare il prezzo finale.']
 ],
 'MP-007.4':[
 ['Il VAN è positivo e la copertura è inferiore al minimo. L’opera può remunerare il capitale nel complesso e restare incompatibile con le scadenze promesse alla banca.',
 'Il promotore propone di modificare il piano del debito. Quale indicatore cambierebbe per primo?',
 'Una rata minore aumenta la copertura in quell’anno. A flussi operativi e tasso di progetto invariati il VAN del progetto resta lo stesso. Se il pagamento si sposta ad anni successivi occorre ricontrollare ogni rata, i costi della rinegoziazione e gli eventuali effetti sul tasso.'],
 ['I ricavi superano la soglia bancaria eppure il valore attuale netto è negativo. Il capitale iniziale richiesto è troppo elevato rispetto ai flussi scontati.',
 'Il costruttore propone uno sconto sul costo iniziale. La banca mantiene le stesse rate. Quale problema può risolvere lo sconto?',
 'Ridurre l’esborso di oggi migliora il VAN dello stesso importo. Le rate e la cassa annuale restano immutate per ipotesi e così anche la copertura. Chiedi se lo sconto riduce la qualità dell’opera o anticipa costi di manutenzione.'],
 ['Entrambi i criteri sono rispettati. La copertura ha però un margine contenuto. Occorre sapere chi paga una manutenzione imprevista.',
 'Il contratto impone di restituire l’opera in perfette condizioni. Dove inserisci il ripristino?',
 'Inserisci l’esborso al momento previsto e attualizzalo. Se cade prima dell’ultima rata riduce anche la cassa disponibile per il debito. Verifica le definizioni del contratto, l’eventuale fondo già accumulato e il rischio di contare due volte lo stesso costo.']
 ],
 'PW-006.3':[
 ['A fine anno mancano 13 mila euro alla riserva desiderata. Le azioni già svalutate sono comprese nel patrimonio liquido.',
 'La famiglia vuole vendere subito le azioni e sommare il ricavato al margine. Funziona?',
 'La vendita trasforma in denaro un valore già contato. Può ridurre la volatilità futura. Per ricostituire la riserva occorre invece liberare risorse aggiuntive, per esempio rinviando una spesa flessibile.'],
 ['Rimane un margine finale di 20 mila euro. Quanto sia sicuro dipende dalle scadenze effettive e dalla disponibilità degli strumenti.',
 'Una rata scolastica è dovuta il primo gennaio mentre lo stipendio arriva in autunno. Quale controllo aggiungi?',
 'Ordina incassi e pagamenti per data. A ogni scadenza confronta il saldo disponibile con il minimo da difendere. Spostare un incasso più avanti può creare un disavanzo temporaneo lasciando immutato il totale annuo.'],
 ['Il margine è esattamente zero. Le spese sono coperte e tutta la ricchezza liquida residua è destinata alla riserva.',
 'Un compratore promette di rilevare le quote dell’impresa l’anno prossimo. È prudente aumentare già le spese?',
 'Una promessa futura non produce cassa entro l’orizzonte. La vendita potrebbe slittare o avvenire a un prezzo minore. Finché il ricavato è incerto, proteggi il minimo di riserva e individua spese rinviabili.']
 ]
};
function Difendi84({id,giro}){
 const [analisi,scrivi]=useState(''),[aperto,apri]=useState(false);
 const [testo,q,ris]=(laboratori84[id].dibattiti||discussioni84[id])[giro];
 return html`<div class="nota84">
  <h3>Difendi la decisione</h3><p>${testo}</p>
  <label class="scrivi84">${q}<textarea aria-label="Difendi la decisione" rows="3" maxLength="900" value=${analisi} onInput=${ev=>scrivi(ev.target.value)}></textarea></label>
  <small>Discussione facoltativa. Il testo resta su questa schermata.</small>
  ${aperto?html`<div class="nota84 giusta84"><b>Confronta il ragionamento</b><p>${ris}</p></div>`:html`<button type="button" class="btn84 soft84" disabled=${!analisi.trim()} onClick=${()=>apri(true)}>Scopri cosa cambia</button>`}
 </div>`;
}
