// I giudizi sulle carte non assegnano punti alle prove con correzione automatica.
const carte87=[
 ['conto','Un cliente riceve la bici oggi e paga tra due mesi. Che cosa cambia oggi?','Se il controllo passa al cliente e la vendita è conclusa, rilevi il ricavo e il credito. Il denaro arriva al pagamento. In quel momento il credito si estingue senza creare un secondo ricavo.'],
 ['conto','Stesso utile lordo in euro. Perché il ricarico può superare il margine lordo?','Il ricarico prende come base il costo del venduto. Il margine prende i ricavi. Con utile lordo positivo e costo positivo, il costo è la base più piccola. Se vendi sotto costo, controlla il segno prima di confrontare le percentuali.'],
 ['fabbrica','Un ordine copre i suoi costi variabili. Basta per accettarlo?','Verifica se richiede costi fissi aggiuntivi o se sottrae ore ad altre commesse redditizie. La contribuzione persa su quelle ore è un costo opportunità. A capacità libera può sparire.'],
 ['fabbrica','Perché la leva operativa è poco informativa esattamente al pareggio?','L’utile di partenza è zero, quindi manca la base per misurarne la variazione percentuale. Calcola invece il cambiamento in euro e controlla se i costi fissi superano una soglia di capacità.'],
 ['banca','Un finanziamento interbancario è sempre una passività?','Dipende da chi deve restituire il denaro. Se la banca riceve i fondi ha un debito e paga interessi. Se li presta ha un credito e li incassa. La parola interbancario identifica le controparti.'],
 ['banca','Il margine di interesse in euro aumenta. Può diminuire il margine percentuale?','Sì, se gli attivi fruttiferi medi crescono in proporzione più del margine positivo. Confronta periodi della stessa durata e usa la stessa definizione degli attivi.'],
 ['leva','Il contratto richiede un richiamo solo sotto il minimo. Il conto è esattamente alla soglia. Che cosa succede?','La condizione non si è ancora verificata. Prezzo, interessi o costi successivi possono però portare sotto il minimo. Una clausola che include l’uguaglianza cambierebbe la conclusione.'],
 ['leva','Su una vendita allo scoperto il prezzo è fermo. Il margine può peggiorare?','Sì. Il cliente può dover compensare il dividendo o sostenere costi di prestito. Se sono addebitati sul saldo vincolato, il patrimonio a garanzia scende anche a prezzo invariato.'],
 ['futures','Due percorsi dei prezzi finiscono allo stesso livello. Serve la stessa cassa?','A parità di quantità e prezzo iniziale il risultato cumulato può coincidere. Perdite intermedie diverse possono generare versamenti a date diverse. Confronta la massima esigenza di liquidità prima dell’incasso finale.'],
 ['futures','Un versamento sul conto di garanzia è una nuova perdita sul future?','Il regolamento giornaliero ha già contabilizzato la perdita. Il bonifico sposta liquidità disponibile sul conto vincolato. Dedurlo di nuovo dal risultato economico conterebbe due volte l’effetto.'],
 ['raccolta','I depositi totali non cambiano. Il costo della raccolta può salire?','Sì. I clienti possono spostare i fondi dai conti a vista a depositi a termine più remunerati. Il saldo totale nasconde il diverso prezzo pagato dalla banca. Controlla da quale mese si applica.'],
 ['raccolta','Un deflusso a fine anno sembra trascurabile nel margine. Perché chiamare subito la tesoreria?','Restano pochi giorni di interessi da pagare in più, ma il capitale prelevato serve interamente il giorno del regolamento. La liquidità dipende da fondi disponibili a quella data.'],
 ['curva','Il tasso a un anno sale e quello a due anni scende. Il prezzo di un titolo fisso deve diminuire?','Il primo flusso vale meno, il secondo vale di più. La somma dipende dalle dimensioni dei flussi, dalle scadenze e dai due spostamenti. Rivaluta ogni pagamento al suo tasso.'],
 ['curva','Due portafogli hanno la stessa duration complessiva. Quando possono reagire diversamente?','Quando la curva cambia forma. La stessa sensibilità aggregata può concentrarsi su scadenze differenti. Confronta le sensibilità per nodo e controlla i cambiamenti ampi con una rivalutazione completa.'],
 ['eve','Perché una diminuzione del valore attuale del debito può favorire i soci?','Il debito entra nel saldo economico con il segno meno. Se diminuisce di valore mentre le attività restano ferme, il residuo sale. Gli esborsi dovuti da contratto possono restare invariati.'],
 ['eve','Posso sommare la variazione del margine annuo alla variazione del valore economico?','Il valore attuale include già i flussi del primo anno e quelli successivi. La somma può contarne alcuni due volte. Presenta le due letture affiancate e dichiara gli orizzonti.'],
 ['swap','Un pagatore fisso riceve meno di quanto versa alla prima scadenza. Lo swap può avere valore positivo?','Sì. Il primo pagamento è un singolo saldo. Il valore oggi include anche i flussi successivi attualizzati. Se il valore attuale delle entrate supera quello delle uscite, il contratto vale più di zero per il pagatore fisso.'],
 ['swap','Perché il tasso equo dello swap può cambiare senza modificare il tasso fisso firmato?','Il tasso equo si riferisce a un contratto nuovo alle condizioni di mercato. Nel contratto esistente il tasso fisso è pattuito. La differenza fra i due tassi incide sul valore del contratto in essere.'],
 ['copertura','Ho coperto esattamente il capitale del debito. Perché il costo può ancora variare?','La gamba variabile ricevuta e il debito possono dipendere da indici diversi o aggiornarsi in date differenti. Confronta movimenti e tempi delle due serie. Il rischio residuo può dipendere anche dal margine richiesto dal finanziatore.'],
 ['copertura','Spostare la raccolta sul fisso e pagare fisso in uno swap risolvono lo stesso problema di rinnovo?','Uno swap modifica i flussi di interesse, ma non proroga la scadenza del debito. Una nuova provvista a scadenza più lunga rinvia il rinnovo del capitale. Valuta anche i fondi per le garanzie sul derivato.'],
 ["richiamo", "Hai appena incassato la cedola. L’emittente ti versa anche il prezzo di richiamo. Quali flussi restano?", "Il contratto si chiude. Dal giorno successivo il capitale può produrre il rendimento del nuovo impiego. Includere anche le cedole future del vecchio titolo conterebbe due volte lo stesso capitale."],
 ["richiamo", "Un premio di rimborso basta a rendere vantaggioso il richiamo?", "Dipende dall’orizzonte e dal rendimento di reinvestimento. Un premio incassato oggi può essere inferiore al valore delle cedole a cui rinunci. Riporta le due alternative alla stessa data."],
 ["mutui", "Il debitore paga la rata e un extra. Su quale capitale calcoli la quota di estinzioni volontarie del mese?", "Usa il capitale ancora dovuto dopo il rimborso programmato. Gli interessi pagano il tempo trascorso e non riducono il debito. Attribuire anche la quota prevista alle estinzioni gonfierebbe la velocità stimata."],
 ["mutui", "Perché i rimborsi possono rallentare proprio quando servirebbe riavere i soldi?", "Se i tassi salgono, per il debitore può essere conveniente conservare il mutuo a tasso fisso. Alla banca rientra meno denaro da investire ai nuovi tassi. Una vendita della casa può comunque accelerare il rimborso."],
 ["albero", "Un collega media i valori dei rami e poi applica il prezzo di richiamo. Cosa sta trascurando?", "Alla data di esercizio l’emittente conosce già il ramo. Può decidere diversamente nei due stati. Applica il limite in ciascuno, poi calcola la media neutrale al rischio e scontala."],
 ["albero", "In un ramo il titolo vale esattamente il prezzo di richiamo dopo la cedola. Quanto vale lì esercitare?", "Il vantaggio immediato è zero. Incasso anticipato e prosecuzione hanno lo stesso valore in quel nodo, ma le date dei flussi possono differire. Dichiara come tratti la parità."],
 ["profilo", "Il prezzo sale di 1 al ribasso dei tassi e perde 2 al rialzo simmetrico. Che segno ha la convessità effettiva?", "Negativo su questo intervallo. La media dei due prezzi è inferiore al prezzo iniziale. Ripeti il confronto con un altro intervallo per capire se attraversi una soglia di esercizio."],
 ["profilo", "Per misurare la duration effettiva basta scontare due volte i vecchi flussi?", "Un titolo richiamabile può cambiare data di rimborso quando muovi i tassi. Rivalutalo in entrambi gli scenari aggiornando l’esercizio e mantenendo coerenti le altre ipotesi, incluso lo spread."],
 ["ribilancia", "Dopo un’estinzione la banca ha meno crediti ma conserva lo stesso swap. Quale rischio controlli?", "Lo swap può reagire più dei crediti residui. Ricalcola la sensibilità in euro di entrambe le posizioni alla stessa data. Il saldo può cambiare segno."],
 ["ribilancia", "Due portafogli hanno lo stesso rischio in euro per punto base. Anche le perdite a 200 punti base coincidono?", "Una sensibilità locale uguale non vincola la curvatura. Un’opzione può modificare i flussi solo in uno dei portafogli. Rivaluta entrambi sullo stesso scenario ampio."],
 ["calibra", "Cambiano le ipotesi di volatilità ma i tre prezzi degli zero coupon sono gli stessi. Che cosa deve restare fermo?", "Dopo la calibrazione ogni zero deve tornare al prezzo osservato. Anche un titolo fatto solo di quei flussi certi conserva il suo valore. Possono invece cambiare i tassi nei singoli nodi e il prezzo di un’opzione."],
 ["calibra", "Il tasso del nodo alto e quello del nodo basso sono uguali. È per forza un errore?", "Con volatilità nulla i tassi della stessa colonna coincidono. In colonne diverse possono ancora cambiare perché cambia il tasso a termine implicito nella curva."],
 ["percorsi", "Due strade si uniscono al centro. Quanti incassi centrali ricevi se il ramo basso ha già rimborsato?", "Quel ramo non genera altri flussi. Resta il percorso alto e poi basso. Con pesi uguali per ogni biforcazione ha peso di valutazione pari a un quarto."],
 ["percorsi", "Perché calcolare un nodo che scoprirai essere irraggiungibile?", "Per decidere se chiudere prima serve il costo di continuare. Risali ipotizzando che il contratto sia vivo. Poi segui le scelte da oggi e conta solo gli incassi raggiungibili."],
 ["spread", "A parità di modello il prezzo calcolato supera la quotazione. Come correggi lo spread?", "Nel modello additivo sui tassi brevi, aumenta lo spread per scontare di più. A ogni tentativo riesamina l’esercizio. Se il prezzo finisce sotto la quotazione restringi l’intervallo dall’altro lato."],
 ["spread", "Uno spread corretto per le opzioni negativo dimostra un errore di calcolo?", "Il prezzo può superare il valore del modello a spread nullo. Confronta curva, clausole, volatilità e convenzioni di prezzo prima di interpretare il numero."],
 ["azioni", "La put vale 25 € se eserciti e 20 € se aspetti. Chi può scegliere il primo valore prima della scadenza?", "Il titolare della put americana. Una put europea richiede di attendere la scadenza. La scelta riguarda il contratto e non implica che l’azione smetta di muoversi."],
 ["azioni", "Perché il peso del rialzo non coincide necessariamente con la frequenza dei rialzi passati?", "Il peso di valutazione rende coerente il prezzo del titolo con la replica e il tasso privo di rischio. La frequenza passata descrive i dati osservati. Le due quantità rispondono a domande diverse."],
 ["caplet", "Il pagamento è già noto nell’anno due. Perché il suo valore può essere minore?", "Il contratto versa il denaro nell’anno tre. Se il tasso dell’ultimo periodo è positivo, il valore alla data di fissaggio è inferiore al pagamento futuro positivo."],
 ["caplet", "Con un tasso fissato esattamente allo strike chi paga la differenza?", "La differenza è zero sia per il caplet sia per il floorlet. Prima del fissaggio entrambi i diritti possono avere valore se il modello ammette tassi sopra e sotto la soglia."]
].map(([tema,domanda,risposta],i)=>({id:tema+'-'+(i%2+1),tema,domanda,risposta}));
function mazzo87(st,banca,oggi){
 const carte=carte87.filter(c=>temi86[c.tema].banca===banca);
 const stato=c=>st.carte?.[c.id];
 const peso=c=>!stato(c)?1:stato(c).prossima<=oggi?0:2;
 return carte.sort((a,b)=>peso(a)-peso(b)||(stato(a)?.prossima||0)-(stato(b)?.prossima||0)||a.id.slice(-1).localeCompare(b.id.slice(-1)));
}
function ripeti87(st,id,grado,oggi){
 const prima=st.carte?.[id],passo=grado===0?0:grado===1?1:Math.min(4,(prima?.passo||0)+1);
 const data=new Date(oggi);data.setDate(data.getDate()+[1,3,7,14,30][passo]);data.setHours(0,0,0,0);
 return {...st,carte:{...st.carte,[id]:{passo,prossima:+data}}};
}
function Carte87({nav,banca=false}){
 const s=leggiStato86(useS2()),[giro,cambia]=useState(()=>mazzo87(s,banca,Date.now()).slice(0,5));
 const [i,vai]=useState(0),[aperta,gira]=useState(false),c=giro[i],box=useRef(null);
 const alto=()=>{const el=box.current?.closest('.o-scroll');if(el)el.scrollTop=0};
 const vota=k=>{aggiorna86(st=>ripeti87(st,c.id,k,Date.now()));gira(false);vai(i+1);alto()};
 return html`<${Page79} nav=${nav} title="Ripasso con le flashcard" pill=${banca==='alberi'?'Alberi binomiali':banca==='rimborsi'?'Rimborsi anticipati':banca?'Rischio di tasso':'Margini'} pose="insegna" color="#ded9ff">
  <div class="p84 percorso86" ref=${box}>
   <${Avanza86} n=${i} max=${5}/>
   ${c?html`<div class="p84">
    <small>Carta ${i+1} di 5 · ${temi86[c.tema].tema}</small>
    <div class="problema84"><h2>${c.domanda}</h2></div>
    ${aperta?html`<div class="p84">
     <p>${c.risposta}</p><small>Quanto ricordavi? Il tuo giudizio programma il ripasso e non assegna punti.</small>
     <div class="fasi87">${['Da rifare','In parte','Bene'].map((l,k)=>html`<button type="button" class="opz84" key=${k} onClick=${()=>vota(k)}>${l}</button>`)}</div>
     <button type="button" class="link84" onClick=${()=>nav.go('studio86',{id:c.tema})}>Rivedi la lezione →</button>
    </div>`:html`<div class="p84">
     <p>Rispondi a voce e indica un’ipotesi che potrebbe cambiare la conclusione.</p>
     <button class="btn84" type="button" onClick=${()=>gira(true)}>Gira la carta</button>
    </div>`}
   </div>`:html`<div class="p84"><h2>Hai ripassato cinque carte</h2>
    ${giro.map(x=>html`<div class="storico86" key=${x.id}><b>${x.domanda}</b><small>Ripasso dal ${giorno84(s.carte[x.id].prossima)}</small></div>`)}
    <button class="btn84" type="button" onClick=${()=>{cambia(mazzo87(s,banca,Date.now()).filter(x=>!giro.includes(x)).slice(0,5));vai(0);alto()}}>Altre cinque carte</button>
   </div>`}
  </div>
 <//>`;
}
