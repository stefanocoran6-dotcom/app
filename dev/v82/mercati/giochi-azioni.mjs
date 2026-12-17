export default {
  'Az1-2': {
    type:'bucket', t:'Confronta le estati di Bora. Quali sedi includi se devono esserci per tutta la durata di entrambe le estati?',
    buckets:['Tengo','Escludo'],
    items:[
      ['Porto, aperta da anni',0,'Al Porto puoi confrontare due estati complete.'],
      ['Faro, inaugurata a maggio di quest’anno',1,'L’estate scorsa il Faro non vendeva ancora gelati.'],
      ['Piazza, sempre aperta con un nuovo nome',0,'Il nome è cambiato, ma puoi seguire la stessa gelateria nei due periodi.'],
      ['Molo, aperta a metà della scorsa estate',1,'Alla prima estate del Molo mancano settimane di attività.']
    ],
    after:'Per giudicare le sedi storiche servono periodi confrontabili. Gli altri incassi restano nel totale della catena.'
  },
  'Az1-4': {
    type:'bucket', t:'Segui gli abbonati di gennaio. Dove finiscono questi cambiamenti quando misuri i ricavi rimasti un anno dopo?',
    buckets:['Nel gruppo','Fuori'],
    items:[
      ['Palestre già clienti che disdicono',0,'Erano nella lista di partenza. Ora accanto a ciascun nome scrivi zero.'],
      ['Primo abbonamento a giugno',1,'A gennaio quella palestra non era ancora cliente.'],
      ['Vecchio cliente che aggiunge servizi',0,'Il contratto cresce, ma il nome era già nella lista di gennaio.'],
      ['Nuovo cliente arrivato a dicembre',1,'Il nuovo contratto accresce il totale dell’impresa, ma è arrivato dopo gennaio.']
    ],
    after:'La lista resta quella di gennaio. È la spesa accanto a ogni nome che può cambiare.'
  },
  'Az1-7': {
    type:'order', t:'Reinvestirai il prossimo dividendo. Ricostruisci come arrivi a possedere più azioni.',
    items:['Ricevi il dividendo sulle vecchie azioni','Usi l’incasso per comprare altri titoli della stessa società','Ritrovi sul conto le vecchie azioni insieme alle nuove'],
    after:'Il primo pagamento riguarda le azioni che avevi già. Le nuove potranno partecipare alle distribuzioni successive.'
  },
  'Az1-8': {
    type:'order', t:'C’è un solo bonifico in entrata durante l’anno. Metti in fila le fotografie del portafoglio.',
    items:['Saldo di inizio anno','Valore un istante prima del bonifico','Saldo subito dopo l’accredito','Valore di fine anno'],
    after:'Il salto dovuto al bonifico va isolato. Per misurarlo con precisione, osserva il valore immediatamente prima e subito dopo l’accredito.'
  },
  'Az2-4': {
    type:'order', t:'Un negoziante riceve oggi la merce a credito e paga alla scadenza. Segui la fattura.',
    items:['Il grossista consegna la merce ed emette la fattura','Il negoziante ha la merce, la fattura è ancora aperta','Il grossista incassa e chiude il credito'],
    after:'Tra la consegna e l’incasso il grossista ha già venduto, ma il denaro è ancora nelle mani del cliente.'
  },
  'Az2-5': {
    type:'order', t:'Il panificio finanzia un secondo forno solo con gli utili che decide di trattenere. Ricostruisci il percorso.',
    items:['Il primo forno produce un utile','I soci decidono quanto lasciare in azienda','Il panificio investe la parte trattenuta nel nuovo forno','Il nuovo forno inizia a vendere pane'],
    after:'La scelta sul dividendo di oggi cambia le risorse che potranno produrre gli utili di domani.'
  },
  'Az2-6': {
    type:'bucket', t:'Segui la cassa dell’officina. A parità di tutto il resto, quale effetto ha ogni movimento sul denaro disponibile?',
    buckets:['Aumenta','Diminuisce'],
    items:[
      ['Un cliente salda una vecchia fattura',0,'Il credito verso il cliente si trasforma in denaro disponibile.'],
      ['Paghi subito un tornio nuovo',1,'Il pagamento dell’impianto assorbe cassa oggi.'],
      ['Incassi un credito in anticipo',0,'L’attesa si accorcia e il denaro entra già nel conto.'],
      ['Compri scorte pagando alla consegna',1,'Hai più merce in magazzino e meno denaro sul conto.']
    ],
    after:'Conta quando il denaro entra o esce. Quella data può essere diversa dal giorno in cui registri il ricavo o il costo.'
  },
  'Az2-8': {
    type:'order', t:'Hai già scelto tre officine simili. Parti dai loro multipli e arriva al valore per i soci usando la mediana.',
    items:['Ordina i multipli dal più basso al più alto','Individua il multiplo centrale della lista ordinata','Applica quel multiplo all’EBITDA dell’officina','Dal valore operativo ottenuto togli il debito netto'],
    after:'Il multiplo stima l’attività nel suo insieme. Il debito netto distingue ciò che resta ai soci.'
  },
  'Az2-10': {
    type:'bucket', t:'La holding Faro possiede parte di Molo. Hai già il valore delle azioni di Molo. Dove consideri queste voci?',
    buckets:['Già in Molo','A parte in Faro'],
    items:[
      ['Debito bancario di Molo',0,'Il valore delle azioni di Molo tiene già conto di ciò che deve alla banca.'],
      ['Liquidità sul conto di Faro',1,'Quel denaro è della holding ed è fuori dal valore delle azioni di Molo.'],
      ['Magazzino di proprietà di Molo',0,'Il magazzino appartiene alla partecipata. Contribuisce al valore delle sue azioni.'],
      ['Debito di Faro verso la banca',1,'È la holding a dover restituire il denaro. Il debito riduce il valore che resta ai suoi soci.']
    ],
    after:'Segui il nome sul conto o sul contratto. Una voce già compresa nella partecipazione entrerebbe due volte se la aggiungessi di nuovo.'
  },
  'Az3-1': {
    type:'bucket', t:'Il dividendo rimane sul conto. A parità di tutto il resto, cosa succede al potere d’acquisto finale?',
    buckets:['Sale','Scende'],
    items:[
      ['Il paniere diventa più caro',1,'Con lo stesso denaro puoi acquistare meno beni.'],
      ['Ricevi un dividendo più alto',0,'Il prezzo dopo lo stacco è invariato e hai più contanti da spendere.'],
      ['Le azioni valgono meno a fine anno',1,'A prezzi dei beni invariati, il patrimonio finale più piccolo copre meno spese.'],
      ['Il paniere costa meno',0,'Ogni euro del patrimonio finale compra più beni.']
    ],
    after:'Tieni d’occhio sia le risorse disponibili sia il prezzo di ciò che vuoi comprare.'
  },
  'Az3-2': {
    type:'order', t:'Hai i rendimenti mensili di fondo e indice. Come arrivi a misurare la variabilità degli scarti?',
    items:['Trova lo scarto fra fondo e indice per ciascun mese','Calcola la media degli scarti trovati','Misura quanto ciascuno scarto si allontana da quella media','Riassumi le distanze con la deviazione standard'],
    after:'Se il ritardo è identico ogni mese, non c’è oscillazione attorno alla media. Il tracking error in quel caso è nullo.'
  },
  'Az3-3': {
    type:'bucket', t:'Il gestore modifica una sola cosa alla volta. Sta cambiando quanto investe nei settori o quali aziende tiene al loro interno?',
    buckets:['Peso dei settori','Scelta dei titoli'],
    items:[
      ['Passa dalle banche all’energia',0,'Il denaro cambia settore. Sale il peso dell’energia e scende quello delle banche.'],
      ['Cambia banca in portafoglio a parità di importo',1,'Resta lo stesso importo nelle banche. Cambia quale banca è presente.'],
      ['Sposta fondi dai trasporti alla tecnologia',0,'Il capitale passa da un settore a un altro.'],
      ['Scambia alla pari azioni di due compagnie aeree',1,'La somma destinata al settore resta invariata. Cambiano i titoli scelti.']
    ],
    after:'Se il denaro resta nello stesso settore, puoi cambiare le aziende senza modificare il peso del settore.'
  }
};
