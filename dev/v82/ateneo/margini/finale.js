// Caso di sintesi. La regola di approvazione e i contratti sono ipotesi del dossier.
const finale86=(()=>{
 const e=x=>n84(x)+' €';
 const casi=[
  {titolo:'Le bici per i traghetti',cliente:'Una compagnia di navigazione',R:4000000,C:2700000,O:940000,G:160000,N:1000,P:360,v:290,K:6000,H:1200,r:30,q:5,F:2220,F1:2140,F2:2040,i:1000,h:700,L:1900,studio:3900},
  {titolo:'Il servizio di noleggio',cliente:'Una rete di campeggi',R:5000000,C:3400000,O:1180000,G:130000,N:1200,P:400,v:328,K:5000,H:1500,r:24,q:6,F:2100,F1:2070,F2:2000,i:1300,h:950,L:900,studio:2500}
 ];
 function delibera({titolo,cliente,R,C,O,G,N,P,v,K,H,r,q,F,F1,F2,i,h,L,studio}){
  const E=R-C-O+G,M=100*(E-G)/R,ore=Math.max(0,2*N-H),perso=ore*r;
  const utile=n=>n*(P-v)-K-Math.max(0,2*n-H)*r;
  const a=i+q*(F1-F),x=a<h?i-a:0,b=a+x+q*(F2-F1),y=b<h?i-b:0;
  const c=x+y,pieno=2*c<=L;
  return {
   livello:3,tipo:'decisione',titolo,
   caso:cliente+' propone a Velonda due lotti identici di biciclette a prezzo fisso. Puoi prendere entrambi, uno solo o nessuno. Il comitato ammette ordini se il margine operativo ricorrente dell’ultimo anno è almeno l’8%. Richiede una copertura integrale del metallo e fondi certi per ogni richiamo nello scenario indicato. Tra i piani ammissibili scegli quello con il maggiore incremento di utile operativo. Rifiutare vale zero.',
   dati:[
    ['Ultimo anno','Ricavi netti '+e(R)+', costo del venduto '+e(C)+', altre spese operative '+e(O)+'. In aggiunta un provento operativo isolato di '+e(G)+' da cessione di un capannone, escluso dai ricavi.'],
    ['Interesse personale','Il direttore riceve un premio se il margine ricorrente raggiunge il 10%. Ti propone di includere la cessione e presentare un solo valore.'],
    ['Prossimo mese','Due lotti per complessive '+N+' bici. Prezzo netto '+e(P)+' e costo variabile '+e(v)+' per bici, incluso il metallo al prezzo coperto. Preparazione '+e(K)+' una sola volta se accetti almeno un lotto.'],
    ['Reparto telai','Ogni bici assorbe 2 ore. Hai '+H+' ore libere. Puoi liberare le ulteriori ore necessarie rinunciando a vendite ordinarie che lasciano '+e(r)+' di contribuzione per ora. Nessuna penale.'],
    ['Costi già pagati','Lo studio preliminare è costato '+e(studio)+'. Il costo è irrecuperabile e successivo all’esercizio precedente. Il canone mensile di 8500 € rimane invariato.'],
    ['Metallo da acquistare','Servono '+q+' t di alluminio per lotto. Un future copre esattamente '+q+' t. A scadenza coincidono prezzo fisico e quotazione del future. Nessun costo o interesse.'],
    ['Prezzi in euro per tonnellata','Apertura '+F+', primo regolamento '+F1+', secondo regolamento '+F2+'. Il future resta aperto nei due giorni. Poi il prezzo non cambia fino alla chiusura.'],
    ['Depositi per contratto','Iniziale '+e(i)+', mantenimento '+e(h)+'. Solo sotto il minimo si torna subito all’iniziale. Verifica giornaliera, nessun prelievo. I depositi iniziali sono già finanziabili separatamente per entrambi i piani.'],
    ['Fondi per le integrazioni','Riserva unica di '+e(L)+' per tutti i giorni. La fattura al cliente verrà incassata dopo la chiusura dei futures. Nessun altro fondo per i richiami. Gli altri esborsi sono coperti separatamente.']
   ],
   domanda:'Rettifica il margine storico, confronta l’utile aggiuntivo dei due piani e calcola i versamenti successivi al deposito iniziale. Quale piano proporresti e in quale direzione stipuleresti i futures?',
   indizio:'Separa il controllo sull’anno passato dal confronto fra le due offerte. Il costo di preparazione rimane intero anche con un solo lotto. Ricostruisci i due giorni per un contratto, poi passa alla posizione complessiva.',
   numeri:[
    ['Margine operativo ricorrente',M,'%','Escludi la cessione dal risultato operativo pubblicato una sola volta. Usa i ricavi netti e moltiplica per cento.'],
    ['Contribuzione persa con due lotti',perso,'€','Valuta come costo positivo solo le ore oltre la capacità libera, al margine orario sacrificato.'],
    ['Utile aggiuntivo con due lotti',utile(N),'€','Parti dalla contribuzione sulle bici, togli preparazione e opportunità perdute. Il costo variabile include già il metallo.'],
    ['Utile aggiuntivo con un lotto',utile(N/2),'€','Ricalcola le ore necessarie e lascia invariato il costo di preparazione.'],
    ['Integrazioni cumulate con due lotti',2*c,'€','Considera due contratti. Dopo il primo eventuale richiamo devi ripartire dal saldo ricostituito.'],
    ['Integrazioni cumulate con un lotto',c,'€','Con un solo contratto usa una volta il moltiplicatore. La riserva non riduce l’importo dovuto.']
   ],
   opzioni:[
    [pieno?'Due lotti e acquisto di due futures.':'Un lotto e acquisto di un future.',pieno?'Il piano intero crea più utile ed è finanziabile. L’acquisto protegge da un rincaro del metallo.':'Il piano intero creerebbe più utile, ma supera la riserva prima dell’incasso. Il lotto singolo è coperto sia nel prezzo sia nei versamenti.'],
    [pieno?'Un lotto e acquisto di un future.':'Due lotti e acquisto di due futures.',pieno?'Risparmieresti liquidità ma rinunceresti a utile aggiuntivo. Il vincolo di cassa permette entrambi i lotti.':'I risultati economici rendono il piano interessante ma non finanziano i versamenti dei primi giorni.'],
    [pieno?'Due lotti e vendita di due futures.':'Un lotto e vendita di un future.','La vendita guadagna se il prezzo scende. Se il metallo rincarasse, dovresti pagare di più al fornitore e subiresti anche una perdita sui futures.']
   ],
   soluzione:[
    ['Ricostruisci il risultato dell’anno','Il provento è già separato dai ricavi. Aggiungilo per ottenere il risultato operativo pubblicato.',tex84`E=${R}-${C}-${O}+${G}=${E}`],
    ['Due percentuali, due domande','Il primo rapporto descrive il risultato pubblicato. Il secondo esclude la voce isolata per applicare le regole del comitato. La soglia di ingresso è superata. Quella del premio rimane fuori portata.',tex84`m=100\frac{${E}}{${R}}=${t84(100*E/R)}\%,\quad m_r=100\frac{${E}-${G}}{${R}}=${t84(M)}\%`],
    ['Il valore del tempo occupato','Le prime '+H+' ore non richiedono rinunce. Solo le '+ore+' ore in più sottraggono margine alle vendite ordinarie.',tex84`W_2=\max(0,2\cdot ${N}-${H})\cdot ${r}=${perso}`],
    ['Due lotti','La preparazione si paga una volta. Studio e canone rimangono identici nelle alternative. L’utile mensile aggiuntivo è '+e(utile(N))+'.',tex84`\Delta U_2=${N}\cdot(${P}-${v})-${K}-${perso}=${utile(N)}`],
    ['Un lotto','La quantità si dimezza. Le ore libere bastano, ma preparare il reparto costa ancora '+e(K)+'.',tex84`\Delta U_1=${N/2}\cdot(${P}-${v})-${K}-\max(0,2\cdot ${N/2}-${H})\cdot ${r}=${utile(N/2)}`],
    ['Giorno 1 · Un contratto acquistato','Velonda deve comprare alluminio. Sul future lungo una discesa riduce il saldo. Confrontalo con '+e(h)+' per contratto.',tex84`A_1=${i}+${q}\cdot(${F1}-${F})=${a}${x?'<':'>'}${h}`],
    ['Giorno 1 · La decisione',x?'Versa quanto manca per tornare alla garanzia iniziale.':'Rimani sopra la soglia e porti il saldo ridotto al giorno successivo.',tex84`C_1=${x?i+'-'+a+'=':''}${x},\quad B_1=${a}+${x}=${a+x}`],
    ['Giorno 2 · Stesso contratto','Riparti dal saldo effettivo e misura il movimento rispetto al primo regolamento. Qui il saldo scende sotto la soglia.',tex84`A_2=${a+x}+${q}\cdot(${F2}-${F1})=${b}<${h}`],
    ['Giorno 2 · Ripristino','La differenza rispetto alla garanzia iniziale determina il versamento.',tex84`C_2=${i}-${b}=${y}`],
    ['Dalla singola posizione al piano intero','Un contratto per lotto. Il deposito di apertura ha una copertura distinta. Le integrazioni precedono il ricavo e il cliente non le finanzia.',tex84`L_1=${x}+${y}=${c},\qquad L_2=2\cdot(${x}+${y})=${2*c}`],
    ['Controllo di liquidità','Poiché i versamenti restano vincolati, il totale dei due giorni è il fabbisogno massimo aggiuntivo. ' + (pieno?'La riserva basta anche per entrambi i lotti.':'La riserva basta solo per il lotto singolo.'),tex84`${L}-L_2=${L}-${2*c}=${L-2*c},\quad ${L}-L_1=${L}-${c}=${L-c}`],
    ['Controllo economico','Il calo del costo fisico per lotto compensa esattamente le perdite dei contratti. Sottrarre anche le integrazioni dal risultato conterebbe due volte il costo della copertura.',tex84`K_{metallo}=${q}\cdot ${F2}-${q}\cdot(${F2}-${F})=${q*F}`]
   ],
   difesa:'Presenta il piano al comitato. Giustifica il metodo, indica utile e liquidità, tratta il conflitto sul premio e precisa quale cambiamento potrebbe ribaltare la decisione.',
   modello:'Separando la cessione ottengo un margine ricorrente pari a '+n84(M)+'%. Rendo visibili entrambi i valori e chiedo a un revisore indipendente di controllare la rettifica, dato l’interesse del direttore. '+(pieno?'Consiglio i due lotti con due futures lunghi, previa conferma delle ore e dei fondi. Otteniamo '+e(utile(N))+' di utile aggiuntivo contro '+e(utile(N/2))+' con un solo lotto. Restano appena '+e(L-2*c)+' di riserva. Se la disponibilità scendesse a '+e(c)+', in assenza di nuovo credito sceglierei il solo lotto finanziabile.':'Consiglio un lotto con un future lungo. Lascia '+e(utile(N/2))+' di utile aggiuntivo e '+e(L-c)+' di cassa libera. Il piano intero varrebbe '+e(utile(N))+' ma mancano '+e(2*c-L)+' prima dell’incasso. Se questi fondi fossero impegnati e disponibili in tempo senza costi, sceglierei entrambi i lotti.')+' Rivaluterei la decisione se la quotazione del future e il prezzo della fattura divergessero.'
  };
 }

 return {
  id:'finale',code:'Fi1',titolo:'Il piano di Velonda',tema:'Comitato investimenti',chiavi:[],
  obiettivo:'Delibera sulla dimensione di una commessa integrando qualità dell’utile, capacità produttiva e liquidità necessaria alla copertura.',
  pre:'Un lotto è un gruppo di bici acquistabile per intero. I ricavi registrano le vendite del periodo, anche quando il cliente pagherà dopo. Un costo variabile cresce qui in proporzione alle bici. Un costo fisso può dipendere dalla firma anche se poi rimane identico per uno o due lotti.',
  previsione:'Il secondo lotto aumenta l’utile previsto. La banca conferma che il cliente pagherà tutto fra un mese. È già sufficiente per promettere la consegna di entrambi i lotti?',
  intuizione:'Servono tre controlli distinti. I risultati storici dicono se Velonda supera il requisito d’ingresso. La contribuzione persa su altre vendite misura il sacrificio dovuto alla nuova commessa. I bonifici giornalieri dicono se puoi mantenere la copertura mentre aspetti l’incasso. Un ordine redditizio può richiedere più denaro di quello disponibile oggi.',
  passi:[
   ['Risultato pubblicato e risultato ripetibile','R indica i ricavi netti annuali, C il costo del venduto, O le altre spese operative e G un provento operativo eccezionale aggiuntivo. In questo conto semplificato, il risultato operativo E coincide con l’utile prima di interessi e imposte (EBIT). Il margine operativo ricorrente (recurring operating margin) mᵣ esclude G secondo una regola interna definita in anticipo. Il denominatore resta R, positivo e già privo di G.',tex84`E=R-C-O+G,\qquad m_r=100\frac{E-G}{R}`],
   ['Dai numeri alla responsabilità','Una rettifica va presentata accanto al risultato di partenza e motivata. Dichiara eventuali interessi personali. Se un premio dipende dalla soglia, chiedi una conferma indipendente. La valutazione annuale è un requisito di accesso. I flussi del prossimo mese vanno confrontati separatamente.',''],
   ['La scelta di produzione','Per n bici servono 2 ore l’una. Le prime H ore libere non sacrificano nulla. Oltre H rinunci a una contribuzione (contribution margin) di r euro per ora. Questo costo opportunità (opportunity cost) W misura il risultato a cui rinunci. La funzione massimo impedisce di attribuire un costo negativo alle ore inutilizzate.',tex84`W(n)=\max(0,2n-H)\cdot r`],
   ['Quanto guadagni in più?','P è il prezzo netto per bici, v il costo variabile per bici e K la preparazione necessaria per ogni ordine accettato. Quando n è maggiore di zero, l’utile operativo incrementale ΔU in euro sottrae K una sola volta e W. I costi comuni e le spese ormai irrecuperabili sono uguali fra le opzioni e si cancellano. Rifiutare non attiva K.',tex84`\Delta U(n)=n(P-v)-K-W(n)`],
   ['Copri il prezzo d’acquisto','Un future (futures contract) scambiato in borsa lega i guadagni e le perdite a una quantità standard q di metallo in tonnellate. Velonda teme un rincaro e assume la posizione lunga (long), che guadagna se il prezzo sale. Il regolamento (settlement) giornaliero V, in euro per contratto, moltiplica q per la variazione fra due prezzi consecutivi F in €/t. F₀ è il prezzo di apertura.',tex84`V_j=q(F_j-F_{j-1})`],
   ['Il calendario dei pagamenti','Per un contratto parti da B₀ uguale al margine iniziale i (initial margin). Ogni giorno j aggiungi V al saldo di ieri e ottieni A prima del controllo. Se A scende sotto il margine di mantenimento h (maintenance margin), versa Cⱼ per tornare a i. A parità o sopra, Cⱼ vale zero. B è il saldo dopo il controllo. Le lettere con indice indicano i movimenti del conto, distinti dal costo del venduto C.',tex84`A_j=B_{j-1}+V_j,\quad C_j=i-A_j\ \text{se } A_j<h,\quad B_j=A_j+C_j`],
   ['Dalla cassa al voto','Con un contratto per lotto e senza prelievi, il fabbisogno cumulato L per k lotti somma i richiami di due giorni per contratto e moltiplica per k. Confrontalo con la riserva disponibile prima del primo richiamo. Il deposito iniziale è finanziato a parte. Massimizza l’utile tra le alternative che rispettano tutti i requisiti.',tex84`L_k=k(C_1+C_2)`],
   ['Il costo del metallo è già incluso','Alla chiusura T la fattura per lotto vale q volte il prezzo fisico, qui uguale al prezzo finale F_T del future. Sottrai il risultato cumulato del contratto. Resta il costo coperto al prezzo iniziale, già compreso in v. I regolamenti giornalieri sommano al risultato del future. Aggiungere i reintegri ai costi industriali distorcerebbe il confronto.',tex84`K_{metallo}=qF_T-q(F_T-F_0)=qF_0`],
   ['Esempio svolto · Il requisito','Un piccolo produttore ha ricavi di 1000000 €, costo del venduto di 650000 €, altre spese di 260000 € e un provento isolato di 40000 €. Escludendolo, supera la soglia interna dell’8%.',tex84`E=1000000-650000-260000+40000=130000,\quad m_r=100\frac{130000-40000}{1000000}=9\%`],
   ['Esempio · Due lotti da 300 bici','Prezzo 320 €, costo variabile coperto 260 €, preparazione 4000 €, 700 ore libere e 20 € persi per ogni ora sottratta. Per 600 bici spiazzi 500 ore di altri ordini.',tex84`\Delta U(600)=600(320-260)-4000-\max(0,2\cdot600-700)\cdot20=22000`],
   ['Esempio · Un lotto da 300 bici','Le 600 ore richieste rientrano nella capacità libera, ma occorre comunque preparare la linea. Il secondo lotto produrrebbe 8000 € di utile ulteriore.',tex84`\Delta U(300)=300(320-260)-4000-\max(0,2\cdot300-700)\cdot20=14000`],
   ['Esempio · Primo richiamo','Un contratto lungo da 3 t per lotto. Per contratto, deposito iniziale di 800 € e soglia di 550 €. Il prezzo scende da 2100 a 2000 €/t. I 500 € rimasti sono sotto il minimo. Devi reintegrare 300 €.',tex84`A_1=800+3(2000-2100)=500<550,\quad C_1=800-500=300`],
   ['Esempio · Secondo controllo','Il prezzo risale a 2030 €/t. Il saldo riparte da 800 € dopo il primo reintegro. Adesso supera il minimo. Il prezzo rimarrà fermo fino alla chiusura.',tex84`A_2=(500+300)+3(2030-2000)=890>550,\quad C_2=0`],
   ['Esempio · Raccomandazione','Con una riserva di 650 € disponibile subito, scegli due lotti e due contratti lunghi. Hai più utile e restano 50 € di riserva. Se la riserva fosse 500 €, con gli stessi prezzi potresti accettare soltanto un lotto.',tex84`L_1=1(300+0)=300,\quad L_2=2(300+0)=600,\quad650-600=50`]
  ],
  limite:'Il comitato usa un criterio gestionale su un solo mese e uno scenario definito. In una decisione reale bisogna verificare qualità del credito, disponibilità infragiornaliera, penali, rischi di scostamento dei prezzi e costo dei fondi. La coincidenza fra prezzi è un’ipotesi. La rettifica dell’utile segue una convenzione interna.',
  prove:casi.map(delibera)
 };
})();

