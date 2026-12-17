// I dati del nodo da calcolare sono distinti dall'esempio del corso.
function traccia89(indice){
 const i=indice%24,radice=i%3===2,t=radice?0:1,j=radice?0:i%2;
 const d={c:4+(i*3)%5,k:100+(i%4),b:1+(i%3),alto:7+(i%4),a0:2+(i%5)};
 const modo=Math.floor(i/3)%2?'put':'call';
 const fig=reticolo89.crea({id:'albero'},d,modo);
 return {fig,d,t,j,modo};
}
function Gioco89({nav}){
 const s=leggiStato86(useS2()),g=s.nodo89||{},i=g.i||0;
 const {fig,d,t,j,modo}=traccia89(i),a=fig.nodo(t,j),call=modo==='call';
 const risposto=!!g.fatto,ok=voto84(g.risposta,{y:a.val,dec:2}),valido=leggi84(g.risposta)!==null;
 const ref=useRef(null);
 const set=p=>aggiorna86(v=>({...v,nodo89:{...v.nodo89,...p}}));
 const nuovo=()=>{set({i:i+1,fatto:false,risposta:'',indizio:false});const el=ref.current?.closest('.o-scroll');if(el)el.scrollTop=0};
 return html`<${Page79} nav=${nav} title="Il nodo mancante" pill="Allenamento · 24 varianti" color="#c6eee9" pose="allena">
  <div class="p84 percorso86 albero89" ref=${ref}>
   <small>Problema ${i%24+1} di 24 · Corretti senza aiuti ${g.punti||0} di ${i+Number(risposto)} tentativi</small>
   <div><h2>${reticolo89.descrivi(t,j)}</h2><p>${fig.sintesi}. La banca presta 100 € per due anni. A fine anno 1, subito dopo la cedola, ${call?'Velonda può richiamare il titolo':'la banca può restituire il titolo'} per ${d.k} €. In parità si prosegue.</p></div>
   ${!risposto?html`<div class="p84">
    <div class="vista89"><div class="quadro89"><${Trama89} fig=${fig} scelto=${[t,j]} bersaglio=${true} coperto=${true}/></div></div>
    <p>Il numero in alto è il tasso annuo del nodo. A scadenza vedi il pagamento totale, se il contratto è ancora attivo. Entrambi i rami hanno peso di valutazione pari a metà.</p>
    <${Equazione84} tex=${tex84`V_i=\frac{100+C}{1+r_i},\quad M_i=${call?'\\min':'\\max'}(K,V_i)`}/>
    ${t===0&&html`<${Equazione84} tex=${tex84`P_0=\frac{C+(M_A+M_B)/2}{1+r_0}`}/>`}
    <small>C è la cedola annua, K il prezzo di esercizio, r il tasso del nodo in decimali. V è il valore di continuazione, M quello dopo la decisione. A indica il ramo alto e B quello basso.</small>
    <h3>${t===0?'Trova il prezzo oggi.':'Quanto vale il titolo subito dopo la cedola e la decisione nel nodo evidenziato?'}</h3>
    <label class="scrivi84">Valore in euro, due decimali<input type="text" inputMode="decimal" aria-label="Valore del nodo" value=${g.risposta||''} maxLength="22" onInput=${e=>set({risposta:e.target.value})}/></label>
    <button class="btn84" type="button" disabled=${!valido} onClick=${()=>set({fatto:true,punti:(g.punti||0)+Number(ok&&!g.indizio)})}>Controlla il nodo</button>
    ${g.indizio?html`<div class="memo84">${t?'Non aggiungere la cedola già incassata. Confronta il valore residuo con il prezzo di esercizio.':'Prima applica il diritto in ciascun ramo. Solo dopo calcola la media.'}</div>`:html`<button type="button" class="link84" onClick=${()=>set({indizio:true})}>Mostra un indizio</button>`}
   </div>`:html`<div class="p84">
    <div class=${'nota84 '+(ok?'giusta84':'errore84')}><b>${ok?'Nodo corretto':'Ricontrolla il nodo'} · ${reticolo89.euro(a.val)}</b>
     <p>Hai scritto ${g.risposta} €. ${ok?(g.indizio?'Risposta con indizio.':'Risposta senza aiuti.'):t===0?'Ricontrolla la prima cedola. Va aggiunta una sola volta prima di scontare.':a.stop?'Il valore di continuazione supera il limite del contratto dal lato di chi esercita. Usa il prezzo di esercizio.':'Confronta il valore di continuazione con K. Qui non conviene esercitare.'}</p>
    </div>
    <button class="btn84" type="button" onClick=${nuovo}>Cambia dati e riprova</button>
    <${Percorso89} key=${i} fig=${fig} avvio=${[t,j]}/>
   </div>`}
   <button class="link84" type="button" onClick=${()=>nav.go('studio86',{id:'albero'})}>Ripassa il metodo con un esempio</button>
  </div>
 <//>`;
}
function Banco89({nav,id='albero'}){
 const m=temi86[id],s=leggiStato86(useS2()),d=s.diari?.[id]?.dati||m.esempio;
 const box=useRef(null);
 return html`<${Page79} nav=${nav} title=${id==='albero'?'Albero dei tassi':m.tema} pill="Esplora i nodi" color="#c6eee9" pose="insegna">
  <div class="p84 percorso86" ref=${box}>
   <${Albero89} key=${id} m=${m} d=${d} cambia=${dati=>ricorda86(m,{dati})}/>
   <button type="button" class="btn84" onClick=${()=>nav.go('nodo89',{})}>Gioca · Il nodo mancante</button>
   <button type="button" class="btn84 soft84" onClick=${()=>nav.go('studio86',{id})}>Vai alla lezione completa</button>
   <button type="button" class="link84" onClick=${()=>nav.go('alberi89',{})}>Esplora tutti gli alberi →</button>
  </div>
 <//>`;
}
function MenuAlberi89({nav}){
 return html`<div class="p84">
  <h2>Segui il denaro sui rami</h2>
  <p>Parti dai pagamenti finali e risali fino al prezzo di oggi. Tocca un nodo per leggere la formula. Le linee tratteggiate mostrano dove termina un contratto.</p>
  <div class="navi89">${[['albero','Titolo a 2 anni'],['calibra','Calibrazione'],['percorsi','Titolo a 3 anni'],['spread','Spread e volatilità'],['azioni','Put e call'],['caplet','Caplet e floorlet']].map(([id,titolo])=>html`<button key=${id} type="button" class="opz84" onClick=${()=>nav.go('banco89',{id})}>${titolo} →</button>`)}</div>
  <button type="button" class="btn84 soft84" onClick=${()=>nav.go('nodo89',{})}>Gioca · Il nodo mancante</button>
 </div>`;
}

function Offerte89({nav}){
 const s=leggiStato86(useS2()),m=offerte89;
 const apri=tipo=>{const prove=m.prove.filter(q=>q.tipo===tipo),q=scegli86(s,{...m,prove},3);apriProva86(nav,s,avvia86(s,m,q))};
 return html`<${Page79} nav=${nav} title=${m.titolo} color="#c6eee9" pill=${m.tema} pose="insegna">
  <div class="p84 percorso86">
   <div class="problema84"><h2>${m.previsione}</h2><p>${m.obiettivo}</p></div>
   <p>${m.pre}</p>
   <${Riprendi86} s=${s} nav=${nav} banca="alberi"/>
   <${Metodo86} m=${m}/>
   <button class="btn84" type="button" onClick=${()=>apri('confronto')}>Confronta le due proposte</button>
   <button class="btn84 soft84" type="button" onClick=${()=>apri('decisione')}>Difendi la decisione</button>
   <button class="link84" type="button" onClick=${()=>nav.go('banco89',{id:'spread'})}>Verifica l’effetto della volatilità →</button>
  </div>
 <//>`;
}
function SoluzioneGrafica89({m,q}){
 const d=q.diagramma;
 if(!d)return null;
 const modo=m.id==='caplet'?d.tipo:m.id==='azioni'?d.tipo+(d.americana?'':'-eur'):'call';
 return html`<div class="p84 albero89">
  <h3>Rileggi il caso sui rami</h3>
  <${Albero89} m=${m} d=${d} iniziale=${modo} solo=${true}/>
  ${q.secondo&&html`<details><summary>Confronta anche il ${q.secondo.tipo} al ${n84(q.secondo.k)}%</summary>
   ${q.tipo==='decisione'&&html`<p>Questo è il valore per chi compra il floorlet. Velonda lo vende. Sottrai quindi questo premio da quello del caplet.</p>`}
   <${Albero89} m=${m} d=${q.secondo} iniziale=${q.secondo.tipo} solo=${true}/></details>`}
  ${q.secondoK&&html`<details><summary>Confronta il contratto alternativo</summary><${Albero89} m=${m} d=${{...d,k:q.secondoK}} solo=${true}/></details>`}
  ${m.id==='albero'&&q.tipo==='confronto'&&html`<details><summary>Guarda la scelta della banca</summary><${Albero89} m=${m} d=${d} iniziale="put" solo=${true}/></details>`}
 </div>`;
}

