// Le carte di una sequenza sono nell’ordine risolto. La schermata le mescola.
export default {
 'Ob1-1':{
  type:'bucket',t:'Quali dati ti servono per calcolare una cedola fissa lorda con periodi uguali?',
  buckets:['Mi serve','Posso ignorarlo'],
  items:[
   ['Capitale nominale',0,'È la somma su cui maturano gli interessi promessi.'],
   ['Prezzo pagato',1,'Due investitori possono aver pagato prezzi diversi per lo stesso titolo e ricevere cedole identiche.'],
   ['Tasso annuo di cedola',0,'Ti dice quanto interesse matura sul nominale in un anno intero.'],
   ['Numero di cedole all’anno',0,'Controlla in quante parti è diviso l’interesse annuo.']
  ],
  after:'Il contratto stabilisce i pagamenti promessi. Il tuo prezzo di acquisto servirà per misurare il rendimento.'
 },
 'Ob1-3':{
  type:'order',t:'Ricostruisci la storia di una cedola reinvestita per un anno.',
  items:['Compri il biennale appena emesso','Incassi la prima cedola annuale','Depositi quella cedola per un anno','Alla scadenza ritiri il deposito con gli interessi'],
  after:'Il conto comincia a produrre interessi solo quando riceve il denaro. Tra l’emissione e la prima cedola il deposito è ancora vuoto.'
 },
 'Ob1-5':{
  type:'bucket',t:'Come cambia la copertura degli interessi? Entrambe le cifre restano positive e cambia solo la voce indicata.',
  buckets:['Migliora','Peggiora'],
  items:[
   ['Sale il risultato operativo',0,'L’attività produce di più a parità di interessi dovuti.'],
   ['Crescono gli interessi da pagare',1,'Lo stesso risultato deve ora sostenere una spesa più alta.'],
   ['Scende il risultato operativo',1,'La spesa per interessi resta ferma, ma il risultato disponibile si riduce.'],
   ['Si riducono gli interessi dovuti',0,'Una spesa più piccola entra più volte nello stesso risultato operativo.']
  ],
  after:'Per migliorare la copertura puoi agire su due fronti. Può rendere di più l’attività oppure può costare meno il debito.'
 },
 'Ob1-7':{
  type:'order',t:'Segui un prestito dal primo rimborso parziale alla cedola successiva.',
  items:['Ricevi la prima rata da creditore','Distingui la quota capitale in quella rata','Aggiorni il debito dopo il rimborso','Usi il nuovo saldo per la prossima cedola'],
  after:'Il bonifico comprende anche il compenso per il periodo passato. Solo la parte che restituisce capitale riduce il debito per il periodo successivo.'
 },
 'Ob1-8':{
  type:'bucket',t:'La banca espone due prezzi. Quale usi in ciascuna scena?',
  buckets:['Denaro','Lettera'],
  items:[
   ['Vendi il titolo alla banca',0,'La banca fa da compratore. Cerca il prezzo che è disposta a pagare.'],
   ['Aggiungi titoli al tuo portafoglio',1,'Per acquistarli devi accettare il prezzo chiesto dalla banca per vendere.'],
   ['La banca ti offre i suoi titoli',1,'Il titolo esce dal portafoglio della banca ed entra nel tuo.'],
   ['La banca compra da te',0,'Guarda quanto denaro la banca offre per ricevere il tuo titolo.']
  ],
  after:'Per leggere la quotazione mettiti al posto dell’intermediario. Espone il denaro per comprare e la lettera per vendere.'
 },
 'Ob2-2':{
  type:'order',t:'Parti dal rimborso certo e risali l’albero di un titolo biennale senza cedole.',
  items:['Individua la somma alla scadenza','Trova il suo valore in ciascun nodo intermedio','Combina quei prezzi con i pesi del modello','Sconta la media fino a oggi'],
  after:'All’incrocio dei rami servono i due prezzi riferiti alla stessa data. Il tasso del primo anno serve solo per il viaggio da quell’incrocio a oggi.'
 },
 'Ob2-4':{
  type:'bucket',t:'Hai già aggiunto il margine all’indice. Quale limite modifica il tasso ottenuto?',
  buckets:['Tetto','Pavimento','Nessuno'],
  items:[
   ['Supera il massimo',0,'Il contratto limita il costo per chi paga la cedola.'],
   ['Resta fra i due limiti',2,'La somma è già dentro il corridoio previsto.'],
   ['Scende sotto il minimo',1,'Chi incassa ha diritto almeno al tasso minimo concordato.']
  ],
  after:'Agli estremi vale il limite che è stato superato. Dentro il corridoio la cedola segue l’indice più il margine.'
 },
 'Ob2-6':{
  type:'order',t:'Ricostruisci l’elenco delle imprese rimaste solventi per due anni.',
  items:['Apri il registro delle imprese iniziali','Elimina chi fallisce nel primo anno','Segui nel secondo anno solo le superstiti','Tieni chi supera anche il secondo anno'],
  after:'Il secondo controllo riguarda un gruppo più piccolo di quello di partenza se ci sono stati fallimenti nel primo anno.'
 },
 'Ob2-8':{
  type:'order',t:'Come valuti oggi il titolo se Velonda sceglierà fra un anno se rimborsare?',
  items:['Stima il costo di continuare in ogni ramo','Confrontalo con il richiamo e tieni il minore','Fai la media dei costi scelti, a pesi uguali','Includi la cedola e sconta il totale a oggi'],
  after:'Velonda conoscerà il ramo in cui si trova quando deciderà. Per questo la scelta avviene separatamente nei due rami e precede la media.'
 },
 'Ob3-3':{
  type:'bucket',t:'Sale solo il tasso decennale. Il fondo ha sensibilità positiva su quel tratto. Rispetto all’indice, quando perde di più e quando di meno?',
  buckets:['Perde di più','Perde di meno'],
  items:[
   ['Fondo più sensibile sul decennale',0,'Lo stesso rialzo pesa di più sul portafoglio con sensibilità locale maggiore.'],
   ['Indice più sensibile sul decennale',1,'È l’indice a risentire maggiormente del rialzo. Guarda lo scarto dal lato del fondo.'],
   ['Indice insensibile al decennale',0,'Il fondo subisce un calo stimato mentre il riferimento resta fermo su questo tratto.']
  ],
  after:'Il fondo può perdere denaro e battere comunque l’indice. Conta la differenza tra le due reazioni allo stesso rialzo.'
 },
 'Ob3-4':{
  type:'bucket',t:'Hai comprato il centro e venduto le ali. Se cambia solo il tasso indicato, come va la posizione?',
  buckets:['Guadagno','Perdita'],
  items:[
   ['Sale il tasso centrale',1,'Il titolo centrale cala di prezzo e lo possiedi.'],
   ['Sale il tasso breve',0,'Puoi ricomprare a meno il titolo breve che hai venduto.'],
   ['Scende il tasso lungo',1,'Il titolo lungo rincara. Ricomprarlo dopo la vendita costa di più.'],
   ['Scende il tasso centrale',0,'Quando il tasso scende, il titolo che hai in portafoglio acquista valore.']
  ],
  after:'Per ogni scadenza chiediti prima come si muove il prezzo. Poi verifica se possiedi il titolo o devi ricomprarlo.'
 },
 'Ob3-5':{
  type:'order',t:'Parti dal credito in euro e arriva alla perdita media attesa.',
  items:['Leggi il capitale esposto','Stima quanto ne recuperi in caso di insolvenza','Isola il capitale che andrebbe perso','Pesa quella perdita per la probabilità di insolvenza'],
  after:'Prima immagini che il debitore sia già insolvente. Solo quando conosci il danno in quello scenario consideri quante volte potrebbe verificarsi.'
 }
};
