export default {
 'Fo1-2':{
  type:'order',
  t:'Solo Faro sale in Borsa. Ricostruisci il passaggio dal prezzo al peso nell’indice.',
  items:['Sale il prezzo di un’azione Faro','Aumenta il valore di tutte le azioni Faro insieme','Faro occupa una fetta più grande dell’indice'],
  after:'Il numero di azioni è rimasto fermo. Il rialzo ha reso più grande la parte di Faro rispetto alle altre imprese, senza bisogno di comprare altri titoli.'
 },
 'Fo1-3':{
  type:'bucket',
  t:'Il fondo ha incassato i dividendi. Quale classe descrive ciascuna scelta?',
  buckets:['Accumulo','Distribuzione'],
  items:[
   ['Li reinveste nel fondo',0,'È il fondo stesso a rimettere al lavoro il denaro.'],
   ['Li versa sul tuo conto',1,'Il denaro lascia il fondo e arriva a te.'],
   ['Li trattiene per comprare altri titoli',0,'I dividendi restano nel patrimonio che sostiene la quota.'],
   ['Li mette a tua disposizione in contanti',1,'Puoi decidere tu come usare l’incasso.']
  ],
  after:'Se ricevi il denaro e compri altre quote di tua iniziativa, la classe rimane a distribuzione. Conta la scelta del fondo.'
 },
 'Fo1-4':{
  type:'bucket',
  t:'Sei davanti ai due prezzi dell’ETF. Da quale lato trovi ciascuna voce?',
  buckets:['Denaro','Lettera'],
  items:[
   ['La migliore offerta di chi compra',0,'Un acquirente offre denaro in cambio di quote.'],
   ['Il prezzo per comprare subito',1,'Per comprare subito accetti la richiesta di chi vende.'],
   ['La richiesta più bassa di chi vende',1,'Qui trovi le quote offerte in vendita al prezzo più basso.'],
   ['Il prezzo per vendere subito',0,'Per vendere subito accetti la migliore offerta di un compratore.']
  ],
  after:'Per eseguire subito cerchi qualcuno disposto a fare lo scambio opposto al tuo. Il prezzo vale per la quantità disponibile.'
 },
 'Fo1-8':{
  type:'order',
  t:'Nora investe la stessa cifra ogni mese. A giugno la quota costa meno che a maggio. Segui l’effetto sul suo piano.',
  items:['Nora trova un prezzo più basso a giugno','Con la stessa cifra compra più quote che a maggio','Il prezzo di giugno pesa di più nel costo medio dei due acquisti'],
  after:'Il prezzo più basso permette di accumulare più quote. Ognuna di quelle quote entra nel costo medio con il prezzo pagato a giugno.'
 },
 'Fo2-2':{
  type:'bucket',
  t:'Due indici reinvestono i dividendi. Uno ipotizza una trattenuta positiva. Riconosci le due versioni.',
  buckets:['Indice lordo','Indice netto'],
  items:[
   ['Reinveste tutto il dividendo',0,'Ogni centesimo distribuito torna nel paniere.'],
   ['Reinveste dopo la trattenuta',1,'Una parte del dividendo resta fuori dal reinvestimento.'],
   ['Usa il dividendo prima delle trattenute',0,'Si parte dall’intero importo distribuito.'],
   ['Risente di un aumento della trattenuta ipotizzata',1,'Se si trattiene di più, rimane meno denaro da reinvestire.']
  ],
  after:'Con lo stesso paniere puoi ottenere due rendimenti di riferimento. Prima di valutare il gestore controlla quale versione compare nella scheda.'
 },
 'Fo2-4':{
  type:'order',
  t:'La fondazione passa da un gestore all’altro. Ricostruisci il periodo coperto dall’ETF temporaneo.',
  items:['Il vecchio gestore restituisce denaro liquido','La fondazione compra l’ETF con quel denaro','L’ETF segue il mercato durante l’attesa','La fondazione vende l’ETF per finanziare il nuovo mandato'],
  after:'Tra acquisto e vendita la fondazione partecipa ai movimenti del mercato. Per valutare il passaggio contano entrambi gli scambi.'
 },
 'Fo2-5':{
  type:'bucket',
  t:'Il patrimonio affidato raddoppia, le tariffe restano uguali. Come cambia ciascuna voce di costo in euro?',
  buckets:['Resta uguale','Raddoppia'],
  items:[
   ['Quota fissa del mandato',0,'Il contratto indica una cifra annua indipendente dal patrimonio.'],
   ['Commissione percentuale del fondo',1,'La stessa percentuale si applica al doppio del capitale.'],
   ['Parte variabile del mandato',1,'Anche il mandato applica una percentuale al patrimonio.'],
   ['Risparmio sulle sole tariffe variabili',1,'Ogni euro affidato genera lo stesso risparmio variabile di prima.']
  ],
  after:'Quando il capitale cresce, il costo fisso pesa meno su ogni euro. La differenza fra le tariffe variabili può quindi coprirlo.'
 }
};
