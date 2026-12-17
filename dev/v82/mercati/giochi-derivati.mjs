export default {
 'De1-1':{
  type:'bucket',t:'Al porto il caffè costa più del prezzo fissato. Chi incassa ciascuna voce?',
  buckets:['Fornitore','Torrefazione'],
  items:[
   ['Prezzo pieno dei sacchi coperti',0,'La copertura con la banca lascia invariata la fattura di chi consegna i chicchi.'],
   ['Differenza versata dalla banca',1,'Il rincaro rende favorevole il contratto di acquisto della torrefazione.'],
   ['Pagamento per i sacchi scoperti',0,'Anche i sacchi senza copertura sono parte della consegna fisica.']
  ],
  after:'Il fornitore riceve il prezzo pieno su tutta la merce. La banca rimborsa la torrefazione solo per la quantità coperta.'
 },
 'De1-2':{
  type:'order',t:'L’agricoltore ha venduto un future sul grano. Ricostruisci la chiamata per il margine.',
  items:['Il prezzo del future sale','La perdita porta il saldo sotto soglia','Arriva la richiesta di reintegro','Il versamento ripristina il margine iniziale'],
  after:'Il rialzo penalizza chi ha venduto il future. La soglia fa scattare la chiamata, il margine iniziale indica dove deve tornare il saldo.'
 },
 'De1-5':{
  type:'order',t:'Compri un’azione a credito e usi il dividendo per ridurre il debito. Ricostruisci la storia.',
  items:['Finanzi l’acquisto del titolo','Incassi il dividendo intermedio','Lo usi per rimborsare parte del prestito','Alla scadenza saldi il debito rimasto'],
  after:'Il dividendo arriva quando il prestito è ancora aperto. Dal rimborso parziale in poi maturano interessi su un debito più basso.'
 },
 'De1-7':{
  type:'order',t:'Un CDS prevede un’asta dopo il mancato pagamento. Rimetti in ordine gli eventi.',
  items:['Il creditore compra la protezione','Si verifica l’insolvenza prevista dal CDS','L’asta stabilisce il valore residuo','Il CDS paga in base al prezzo d’asta'],
  after:'L’evento di credito attiva la protezione. L’asta indica quanta parte del debito conserva valore e permette di stabilire il pagamento.'
 },
 'De2-1':{
  type:'order',t:'Parti dai valori di domani. Come trovi il valore di una put americana nel nodo di oggi?',
  items:['Fai la media con i pesi di valutazione','Riporta quella media a oggi','Confronta il risultato con l’esercizio immediato','Tieni il valore più alto'],
  after:'Con lo sconto porti l’attesa e l’esercizio immediato alla stessa data. Ora puoi scegliere l’alternativa che vale di più.'
 },
 'De2-3':{
  type:'bucket',t:'Il grafico della call sembra una strada in salita. Quale misura useresti per descriverla?',
  buckets:['Delta','Gamma'],
  items:[
   ['Pendenza nel punto di partenza',0,'La pendenza descrive quanto si muove la call per un piccolo movimento del titolo.'],
   ['Quanto cambia la pendenza',1,'Qui segui la variazione della sensibilità, come quando una salita si fa più ripida.'],
   ['Sensibilità del prezzo della call al titolo',0,'Stai osservando direttamente il movimento del prezzo dell’opzione.'],
   ['Sensibilità del delta al titolo',1,'Qui è la pendenza stessa a cambiare quando si muove il titolo.']
  ],
  after:'Il delta fotografa la pendenza in un punto. Il gamma racconta quanto quella pendenza cambia lungo il percorso.'
 },
 'De2-4':{
  type:'order',t:'Conosci il premio di mercato. Ricostruisci un tentativo per trovare la volatilità implicita.',
  items:['Scegli una volatilità di partenza','Trova il premio del modello per quel tentativo','Confrontalo con il premio di mercato','Usa lo scarto e il vega per correggere il tentativo'],
  after:'Un nuovo tentativo va controllato nel modello. Anche il vega può essere cambiato, quindi la prima correzione potrebbe lasciare ancora uno scarto.'
 },
 'De2-7':{
  type:'bucket',t:'Nora paga il fisso sul vecchio swap e affianca lo swap opposto. Dove registri ogni flusso?',
  buckets:['Vecchio swap','Nuovo swap'],
  items:[
   ['Pagamento del fisso originario',0,'È il tasso che Nora aveva promesso di pagare alla firma del primo contratto.'],
   ['Incasso del fisso di mercato',1,'Con il contratto aggiunto oggi Nora si mette dalla parte di chi riceve il fisso.'],
   ['Incasso del variabile',0,'Sul contratto in cui paga il fisso, Nora riceve il variabile.'],
   ['Pagamento del variabile',1,'Per compensare il vecchio incasso serve un’uscita sul contratto appena aggiunto.']
  ],
  after:'Ogni contratto ha un’entrata e un’uscita. Con gli stessi importi, indici e calendari, i due flussi variabili si compensano.'
 },
 'De3-1':{
  type:'bucket',t:'Hai comprato una call e venduto una put con la stessa soglia. A quale opzione appartiene ogni voce?',
  buckets:['Call comprata','Put venduta'],
  items:[
   ['Premio che incassi',1,'Ricevi il premio quando concedi un diritto all’altra persona.'],
   ['Facoltà di comprare',0,'Se il titolo sale oltre la soglia, puoi scegliere di acquistarlo al prezzo pattuito.'],
   ['Premio che versi',0,'Per ottenere il diritto di decidere sei tu a pagare il premio.'],
   ['Obbligo di comprare se l’altro esercita',1,'Hai concesso all’altro il diritto di venderti il titolo. La scelta spetta a lui.']
  ],
  after:'In entrambi i casi puoi ritrovarti a comprare il titolo. Sopra la soglia conviene esercitare a te, sotto conviene all’altra parte.'
 },
 'De3-4':{
  type:'bucket',t:'Il fondo replica l’indice e ha anche cassa e future comprati. A prezzi fermi, come cambia il beta in ciascun caso?',
  buckets:['Sale','Scende'],
  items:[
   ['Investi parte della cassa nell’indice',0,'Il patrimonio resta uguale e una quota maggiore segue il mercato.'],
   ['Chiudi un future comprato',1,'Rinunci a una parte dell’esposizione che avevi aggiunto con i contratti.'],
   ['Vendi azioni dell’indice e tieni il ricavo liquido',1,'Il contante prende il posto di azioni che seguivano l’indice.'],
   ['Compri un altro future sull’indice',0,'Il contratto aggiunge esposizione senza aggiungere nuovo patrimonio.']
  ],
  after:'La cassa resta nel patrimonio e nel nostro modello ha beta zero. Un future può cambiare la sensibilità del fondo senza muovere i titoli già in portafoglio.'
 },
 'De3-5':{
  type:'bucket',t:'Alla scadenza del forward incassi i dollari e li converti tutti. Solo una parte è coperta. Da quando conosci ciascun dato?',
  buckets:['Alla firma','Alla scadenza'],
  items:[
   ['Dollari promessi alla banca',0,'La quantità da consegnare è scritta nel contratto.'],
   ['Cambio a pronti del giorno di incasso',1,'Per conoscere il prezzo di mercato di quel giorno devi aspettare che arrivi.'],
   ['Euro pattuiti per i dollari coperti',0,'Conosci già sia i dollari coperti sia il cambio concordato.'],
   ['Euro ricavati dalla parte libera',1,'Su quei dollari conta il cambio di mercato che troverai quando li convertirai.']
  ],
  after:'Sapere oggi quanti dollari arriveranno è diverso dal sapere quanti euro otterrai. La parte libera resta esposta fino alla conversione.'
 },
 'De3-6':{
  type:'bucket',t:'Tieni un future sulla volatilità fino alla scadenza. Quali dati servono per ricostruire il risultato per contratto in punti?',
  buckets:['Servono','Li tralascio'],
  items:[
   ['Indice alla partenza',1,'All’ingresso hai negoziato il future, che poteva quotare a un livello diverso dall’indice.'],
   ['Quotazione di ingresso del future',0,'È il livello a cui hai aperto davvero la posizione.'],
   ['Picco dell’indice durante il mese',1,'Un massimo intermedio non determina il saldo di un contratto mantenuto fino in fondo.'],
   ['Valore ufficiale di regolamento finale',0,'È il riferimento usato per chiudere il contratto alla scadenza.']
  ],
  after:'Per il risultato cumulato in punti contano ingresso e regolamento finale. Il moltiplicatore serve quando passi dai punti al denaro.'
 }
};
