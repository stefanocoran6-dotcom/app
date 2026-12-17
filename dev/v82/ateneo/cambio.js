// Quattro scene per corso. Il primo caso serve a insegnare il metodo.
// Il riscontro numerico rimane separato dall'autovalutazione dello scritto.
const casiEtici83=[
 ['Una fonte interna mostra dati riservati in grado di muovere il prezzo. Vorresti confermare un ordine già preparato.','Annota fonte e orario, ferma la decisione e chiedi indicazioni ai controlli senza divulgare il dato. Aver preparato ieri l’ordine non rende pubblica la notizia.'],
 ['La perdita del cliente è ormai pubblica e il responsabile autorizza a riprendere le analisi. Vuoi vendere le tue azioni un minuto prima degli ordini dei clienti. Come procedi?','L’informazione ora è pubblica ma il conflitto resta. Dichiara il possesso, rispetta la priorità degli ordini dei clienti e le restrizioni interne. Chiedi l’autorizzazione prima di operare in proprio.'],
 ['Un cliente importante ti chiede di anticipargli il nuovo giudizio prima che sia diffuso agli altri destinatari. Lo avvisi?','Evita l’anticipo selettivo. Usa la procedura di diffusione equa verso i clienti interessati. Puoi poi dare assistenza più personalizzata se gli accordi lo consentono. Annota la richiesta e la risposta.'],
 ['La tua stima combina fatture aggregate già pubbliche e osservazioni lecite, singolarmente non rilevanti e non riservate. Devi fermare ogni analisi perché la tua conclusione potrebbe muovere il prezzo?','Puoi motivare una conclusione originale ottenuta da fonti lecite. Conserva le prove e separa stime e fatti. Se emerge un dato rilevante non pubblico, interrompi l’uso e consulta i controlli.']
];
function variante83(code,i){
 if(code==='Et1'){
  const [domanda,soluzione]=casiEtici83[i];
  return {regola:'Prima separa ciò che il mercato conosce da ciò che sai solo tu. Poi verifica i doveri verso i clienti e documenta la scelta.',domanda,soluzione,indizio:'Che cosa è cambiato dal caso iniziale e quale dovere rimane?'};
 }
 const [regola,q,indizio,formula,unita,dati,soglia,...letture]=aula83.varianti[code];
 const coppie=dati.split(' ').map(Number),x=coppie[i*2],valore=coppie[i*2+1];
 const lettera=letture[1+Math.sign(valore-Number(soglia))];
 const conto=formula.replaceAll('@',String(x)).replaceAll('~',String(valore).replace('.','{,}'));
 return {regola,domanda:q.replaceAll('@',String(x)),indizio,soluzione:conto+'. '+lettera,unita,valore};
}
function Cambio83({code}){
 const [i,giro]=useState(1),[v,scrivi]=useState(''),[mostra,confronta]=useState(false);
 const es=variante83(code,0),x=variante83(code,i),et=code==='Et1';
 const valore=v.trim().replace('−','-').replace(',','.');
 const ok=!et&&Math.abs(Number(valore)-x.valore)<0.000001;
 return html`<details class="base83"><summary>Prova con un altro scenario</summary>
   <div class="studio83">
    <small>Allenamento facoltativo · ${i} di 3</small>
    <${Testo83} text=${x.regola}/>
    <details open=${i===1}><summary>Prima osserva un esempio</summary><${Testo83} text=${es.domanda}/><${Testo83} text=${es.soluzione}/></details>
    <b>Ora cambia un dato</b><${Testo83} text=${x.domanda}/>
    ${et?html`<label>Difendi la decisione<textarea rows="3" maxLength="800" value=${v} disabled=${mostra} onInput=${e=>scrivi(e.target.value)}/></label>`:html`<label>Risultato in ${x.unita}<small>Senza separatori delle migliaia. Virgola o punto per i decimali.</small><input class="numero83" aria-label="Risultato dello scenario" type="text" inputMode="text" placeholder="Solo il numero con il segno" value=${v} disabled=${mostra} onInput=${e=>scrivi(e.target.value)}/></label>`}
    ${mostra?html`<div class=${'base83 '+(ok||et?'verde83':'pesca83')}><b>${et?'Confronta la tua scelta':ok?'Risultato corretto':'Controlla questo passaggio'}</b>
      ${!ok&&!et&&html`<p>${x.indizio}</p>`}<${Testo83} text=${x.soluzione}/>
      <button type="button" class="link82" onClick=${()=>{giro(i%3+1);scrivi('');confronta(false)}}>Cambia scenario</button></div>`:html`
      <details><summary>Chiedi un indizio</summary><p>${x.indizio}</p></details>
      <${Btn} bg=${MENTA} disabled=${et?!v.trim():!/^[-+]?\d+(\.\d+)?$/.test(valore)} onClick=${()=>confronta(true)}>Controlla lo scenario<//>`}
   </div>
 <//>`;
}
