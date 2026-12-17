// Le prove usano dati propri. Modificare il grafico o consultare una scheda
// non cambia la domanda, la risposta abbozzata o il risultato acquisito.
function VerificaBanco91({id}){
 const s=useS2(), stato=s.esercizi91?.[id]||{}, flussi=id==='flussi';
 const giro=stato.giro||0, valore=stato.valore??'', inviata=!!stato.inviata;
 const inizio=useRef(null), feedback=useRef(null);
 const aggiorna=patch=>s2set(old=>{
   const prove=old.esercizi91||{}, prima=prove[id]||{};
   return {esercizi91:{...prove,[id]:{...prima,...patch,ok:!!(prima.ok||patch.esatta)}}};
 });
 const mostra=ref=>requestAnimationFrame(()=>ref.current?.scrollIntoView({block:'start'}));
 const verifica=esatta=>{
   aggiorna({inviata:true,esatta,tentativi:(stato.tentativi||0)+1});
   mostra(feedback);
 };
 const altra=()=>{
   aggiorna({giro:giro+1,valore:'',inviata:false,esatta:false});
   mostra(inizio);
 };
 const esito=contenuto=>inviata&&html`<div ref=${feedback} class="p84">
   <div role="status" class=${'nota84 '+(stato.esatta?'giusta84':'errore84')}>
    <h3>${stato.esatta?'Risposta corretta':'Rivedi il ragionamento'}</h3>
    ${contenuto}
   </div>
   <button type="button" class="btn84 soft84" onClick=${altra}>${flussi?'Cambia i dati':'Cambia scenario'}</button>
 </div>`;
 if(flussi){
   const {crea,euro}=cassaFl90;
   const [n,t]=[[2400,3],[1600,2],[3200,4],[1400,3],[2800,2],[3600,4]][giro%6];
   const z=crea(n)[2].anni[t-1];
   const risposta=leggi84(valore), valido=risposta!==null&&/^\d+(?:[.,]\d{1,2})?$/.test(valore.trim());
   const motivo=risposta===z.cedola?'Hai trovato gli interessi. Somma anche la quota di capitale che torna a Nora.':
     risposta===z.quota?'Hai restituito solo il capitale. Per tutto l’anno è maturata anche una cedola.':
     risposta===z.quota+n*0.04?'Hai calcolato gli interessi sul nominale. I rimborsi degli anni scorsi hanno già ridotto il debito.':
     risposta===z.quota+z.fine*0.04?'Hai tolto anche la quota di quest’anno prima di calcolare gli interessi. Nora la riceve soltanto a fine anno.':
     'Conta le quote di capitale già restituite prima dell’anno in esame. Applica il tasso al debito rimasto e aggiungi una sola quota.';
   return html`<section class="p84" ref=${inizio} aria-label="Prova sui flussi">
    <h2>Quanto incassa Nora?</h2>
    <p>Riprendi la riga «Ammortamento». In questo prestito il capitale torna in quattro quote uguali. Prima di ogni pagamento maturano gli interessi sul debito di inizio anno.</p>
    <p>N è il capitale originario in euro, t è l’anno del pagamento e c il tasso annuo in decimali. L’incasso lordo F è espresso in euro.</p>
    <${Riga90} riga=${[tex84`F_t=\left(N-(t-1)\frac{N}{4}\right)c+\frac{N}{4}`,
      'Fₜ = [N − (t − 1) × (N ÷ 4)] × c + N ÷ 4',
      'Sottrai le t − 1 quote già pagate. Gli interessi maturano sul residuo. L’ultima frazione aggiunge il capitale restituito alla fine di questo anno.']}/>
    <div class="memo84"><h3>Esempio svolto</h3>
     <p>Con 1000 € al 4% annuo, all’inizio del secondo anno restano 750 €.</p>
     <${Riga90} riga=${[tex84`F_2=\left(1000-(2-1)\frac{1000}{4}\right)\cdot0{,}04+\frac{1000}{4}=280`,
       'F₂ = [1000 − (2 − 1) × (1000 ÷ 4)] × 0,04 + 1000 ÷ 4 = 280 €',
       'Dei 280 € incassati, 30 € sono interessi e 250 € sono capitale. La cedola è scesa rispetto ai 40 € del primo anno perché il debito si è ridotto.']}/>
    </div>
    <div class="problema84">
     <h3>Nuovo prestito</h3>
     <p>Nora presta ${euro(n)} al 4% annuo con lo stesso piano di rimborso in quattro anni. Tutte le rate sono regolari. Quanto riceve in totale alla fine dell’anno ${t} per quella sola rata?</p>
     <label class="scrivi84">Incasso lordo in euro
      <input type="text" inputMode="decimal" maxLength="12" autoComplete="off" aria-label="Incasso lordo in euro" value=${valore} disabled=${inviata} onInput=${e=>aggiorna({valore:e.target.value})}/>
     </label>
     ${valore!==''&&!valido&&html`<small role="status">Usa cifre e, se serve, una virgola con una o due cifre decimali.</small>`}
     ${!inviata&&html`<button type="button" class="btn84" disabled=${!valido} onClick=${()=>verifica(risposta===z.incasso)}>Verifica il calcolo</button>`}
    </div>
    ${esito(inviata&&html`
      ${!stato.esatta&&html`<p>${motivo}</p>`}
      <${Riga90} riga=${[tex84`F_{${t}}=\left(${n}-(${t}-1)\frac{${n}}{4}\right)\cdot0{,}04+\frac{${n}}{4}=${z.incasso}`,
        'F per l’anno '+t+' = ['+n+' − ('+t+' − 1) × ('+n+' ÷ 4)] × 0,04 + '+n+' ÷ 4 = '+euro(z.incasso),
        'Sul debito di '+euro(z.iniziale)+' maturano '+euro(z.cedola)+' di interessi. Con '+euro(z.quota)+' di capitale, Nora riceve '+euro(z.incasso)+'.']}/>
      <p>${t===4?'Dopo la quarta quota il debito è estinto. L’ultimo anno ha comunque prodotto interessi.':'Il prossimo anno gli interessi matureranno su '+euro(z.fine)+'. L’incasso scenderà ancora.'}</p>
    `)}
   </section>`;
 }
 const opzioni=['BTP Italia','BTP€i','Nessuno dei due'];
 const casi=[
  ['Per un pagamento semestrale Nora vuole incassare l’eventuale rivalutazione del capitale legata all’indice italiano, oltre agli interessi. Quale contratto prevede entrambe le voci già in un semestre intermedio?',0,
   ['Il BTP Italia distribuisce ogni semestre la rivalutazione positiva riconosciuta rispetto alla base protetta. Se manca, resta la cedola.',
    'Nel BTP€i la cedola può aumentare, ma l’adeguamento del capitale arriva al rimborso. Anche l’indice è diverso.',
    'Uno dei due contratti distribuisce l’aumento riconosciuto già in corso di vita. Il pagamento è condizionato all’indice.']],
  ['Nora cerca un titolo che segua i prezzi dell’area euro e concentri l’eventuale adeguamento del capitale alla scadenza. Quale contratto descrive?',1,
   ['Il BTP Italia fa riferimento ai prezzi italiani e distribuisce l’eventuale rivalutazione ogni semestre.',
    'Nel BTP€i il capitale segue l’indice armonizzato dell’area euro senza tabacchi. L’adeguamento si liquida a scadenza. Le cedole intermedie risentono già dell’indice.',
    'Il fatto che entrambi paghino cedole semestrali non implica che entrambi paghino la rivalutazione a ogni stacco.']],
  ['Le sole spese di Nora sono affitto e trasporti nella sua città. Quale titolo garantisce di coprire esattamente ogni rincaro di questo paniere personale?',2,
   ['Il FOI italiano misura l’andamento di un paniere nazionale. Il canone di Nora può crescere di più.',
    'L’indice dell’area euro comprende molte altre voci di spesa e mercati con prezzi diversi da quelli della sua città.',
    'Il rischio di base (basis risk) nasce quando le spese da coprire e l’indice del titolo si muovono diversamente. Un aumento medio può lasciare scoperto un rincaro locale.']]
 ];
 const [domanda,corretta,note]=casi[giro%casi.length];
 return html`<section class="p84" ref=${inizio} aria-label="Prova sui titoli indicizzati">
   <h2>Una scelta per Nora</h2>
   <p>Usa le condizioni dei due titoli descritti sopra. Separa l’indice che muove i flussi dalla data in cui arriva il denaro.</p>
   <div class="problema84"><h3>${domanda}</h3></div>
   ${opzioni.map((nome,j)=>html`<button key=${j} type="button" class="opz84" aria-pressed=${valore===j} disabled=${inviata} onClick=${()=>aggiorna({valore:j})}>${nome}</button>`)}
   ${!inviata&&html`<button type="button" class="btn84" disabled=${valore===''} onClick=${()=>verifica(valore===corretta)}>Verifica la scelta</button>`}
   ${esito(inviata&&[corretta,...[0,1,2].filter(j=>j!==corretta)].map(j=>html`<p key=${j}><b>${opzioni[j]}${j===corretta?' · Corretta':j===valore?' · La tua scelta':''}</b><br/>${note[j]}</p>`))}
  </section>`;
}
