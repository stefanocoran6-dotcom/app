// Le carte seguono i dati e i contratti delle rispettive lezioni.
export default {
 'Al1-1':{
  type:'bucket',t:'Leggi il diario del proprietario. Quali eventi cambiano il saldo del conto oggi?',
  buckets:['Cambia','Resta uguale'],
  items:[
   ['Affitto accreditato',0,'L’inquilino ha già versato il canone sul conto.'],
   ['Casa rivalutata',1,'Una stima più alta cambia il valore della casa. Il proprietario non ha venduto.'],
   ['Rata addebitata',0,'La banca preleva la rata intera, compresa la parte che riduce il debito.'],
   ['Canone promesso per domani',1,'Controlla la data in cui il proprietario riceve davvero il denaro.']
  ],
  after:'Una casa può valere di più mentre il conto si svuota. Per le spese di oggi servono soldi già disponibili.'
 },
 'Al1-2':{
  type:'order',t:'Ricostruisci la copertura di Ada dalla prima operazione al controllo dell’incasso.',
  items:['Vende il future prima del raccolto','Ricompra il contratto al raccolto','Verifica quanto ha incassato tra grano e future'],
  after:'Ada apre la copertura con una vendita. Il riacquisto la chiude e permette di leggere il risultato insieme alla ricevuta del mulino.'
 },
 'Al1-4':{
  type:'order',t:'Il laboratorio ha venduto i macchinari e pagato le spese. C’è denaro per tutti. In che ordine lo distribuisce?',
  items:['Banca con diritto di precedenza','Fondo subordinato','Soci del laboratorio'],
  after:'Ogni creditore riceve al massimo quanto gli spetta. Solo dopo il rimborso di entrambi il denaro residuo arriva ai soci.'
 },
 'Al1-8':{
  type:'bucket',t:'Quali voci rappresentano denaro già restituito dal fondo ai soci?',
  buckets:['Già ricevuto','Ancora no'],
  items:[
   ['Bonifico ai soci accreditato',0,'La somma è già arrivata sul conto degli investitori.'],
   ['Quota ancora da vendere',1,'Una stima della quota non equivale a una distribuzione.'],
   ['Bonifico previsto fra un mese',1,'Un annuncio riguarda un pagamento futuro.'],
   ['Secondo assegno riscosso dai soci',0,'Le distribuzioni ricevute contano tutte, anche quelle successive alla prima.']
  ],
  after:'Il DPI tiene memoria di ciò che è tornato ai soci. Il valore che resta investito aiuta a leggere il TVPI.'
 },
 'Al2-2':{
  type:'bucket',t:'Parti dal FFO della società. Quali voci devi ancora sottrarre per ottenere l’AFFO della lezione?',
  buckets:['Da togliere','Già sottratte'],
  items:[
   ['Manutenzione ricorrente capitalizzata',0,'La spesa periodica ha assorbito cassa senza ridurre il FFO.'],
   ['Pulizie già dedotte dal FFO',1,'Togliendo ancora il costo delle pulizie lo conteresti due volte.'],
   ['Canoni registrati oltre l’incassato',0,'La parte di canone registrata in anticipo non è entrata sul conto.'],
   ['Bollette già sottratte nel FFO',1,'La spesa ha già ridotto il valore da cui parti.']
  ],
  after:'Una buona rettifica segue la cassa e controlla che ogni spesa sia conteggiata una volta sola.'
 },
 'Al2-4':{
  type:'bucket',t:'Hai comprato il future vicino e venduto quello lontano. Muovi un solo prezzo alla volta. Come cambia il tuo risultato?',
  buckets:['Migliora','Peggiora'],
  items:[
   ['Sale il vicino',0,'Possiedi il contratto vicino. Ora puoi rivenderlo a un prezzo più alto.'],
   ['Scende il lontano',0,'Per chiudere la vendita del contratto lontano ora spendi meno.'],
   ['Scende il vicino',1,'Il contratto che hai comprato si è svalutato.'],
   ['Sale il lontano',1,'Dovrai pagare di più per ricomprare il contratto che hai venduto.']
  ],
  after:'Lo stesso rialzo aiuta chi ha comprato e penalizza chi ha venduto. Il segno dipende dal lato del contratto.'
 },
 'Al2-6':{
  type:'order',t:'Il comitato di Pedalta parte dal rendimento desiderato. Ricostruisci il percorso fino al multiplo richiesto.',
  items:['Trova quanto dovrà tornare ai soci','Risali al valore d’impresa necessario','Confronta quel valore con l’EBITDA finale'],
  after:'Il ricavo atteso dai soci è solo una parte del prezzo. Considera anche il debito netto prima di confrontare il valore dell’impresa con il risultato operativo.'
 }
};
