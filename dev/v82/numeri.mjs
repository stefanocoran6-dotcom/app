export default [
[
 ['sconto-tempo',1,1,'Il premio del quiz lo vuoi adesso?','tempo'],
 ['Hai vinto 1.210 € pagabili fra due anni. Se puoi ottenere il 10% annuo composto certo senza costi, quale somma oggi è equivalente?','1.000 €','968 €','1.100 €','1.000 € diventano prima 1.100 e poi 1.210. Devi tornare indietro di due anni.'],
 ['Il nastro del tempo','Il valore attuale è la somma che, investita alle condizioni dell’esempio, produce il pagamento futuro. Per percorrere la linea del tempo all’indietro dividi per il fattore di crescita di ogni anno.','Un premio, tre date',['Oggi|1.000 €','Fra un anno|1.100 €','Fra due anni|1.210 €'],'Dividi 1.210 per 1,10 due volte. Togliere il 20% dal premio applicherebbe lo sconto alla base sbagliata.'],
 ['Fra due anni riceverai 882 €. Il tasso annuo composto è il 5%. Qual è il valore attuale?',882/1.05**2,'€','882 ÷ 1,05 = 840 €. Un altro anno indietro porta a 800 €.',0,'Sulla calcolatrice usa due divisioni successive per 1,05.'],
 ['La porta delle alternative','Se il tasso disponibile aumenta, basta investire meno oggi per ottenere lo stesso pagamento futuro. Il confronto richiede stessa valuta, stessa scadenza e rischi confrontabili.','Con tasso annuo costante r, dividi il flusso futuro per (1 + r) elevato al numero di anni.'],
 ['Aumenta il tasso di sconto positivo. Un incasso certo invariato fra tre anni quanto vale oggi?','Di meno','Di più','Lo stesso','Il denominatore aumenta. Serve meno capitale oggi per ottenere lo stesso importo futuro.']
],
[
 ['effettivo',1,1,'Il 12% che diventa 12,36%','tempo'],
 ['Un tasso nominale annuo del 12% capitalizza ogni semestre al 6%. Come cambia un capitale di 1.000 € in un anno?','Diventa 1.123,60 €','Diventa 1.120 €','Diventa 1.060 €','Nel secondo semestre il 6% si applica a 1.060 €, compresi i primi 60 € di interessi.'],
 ['Un anno in due mosse','Nel nostro contratto ipotetico gli interessi rimangono investiti. Il tasso effettivo misura la crescita prodotta in un anno intero.','Due semestri',['Inizio|1.000 €','Dopo sei mesi|1.060 €','Secondo interesse|63,60 €','Capitale finale|1.123,60 €'],'In forma decimale il rendimento è 1,06 × 1,06 − 1 = 0,1236. La parte oltre il 12% nasce dagli interessi sui primi interessi.'],
 ['Un capitale di 2.000 € cresce del 5% ogni semestre. Quanti euro di interessi totali maturano in un anno se restano investiti?',2000*1.05**2-2000,'€','2.000 × 1,05 × 1,05 = 2.205 €. Togli i 2.000 € iniziali.',0,'Prima calcola il saldo finale, poi isola il guadagno.'],
 ['Quando i periodi diventano tantissimi','Con m capitalizzazioni uguali, il fattore annuo è (1 + r/m) elevato a m. Al crescere di m, a parità di tasso nominale r, il fattore tende a e elevato a r. È la capitalizzazione continua.','Per confrontare frequenze diverse riporta i tassi allo stesso periodo.'],
 ['Il 4% per semestre con reinvestimento corrisponde a quale tasso annuo effettivo?','8,16%','8%','4,16%','1,04 × 1,04 = 1,0816. La crescita è dell’8,16%.']
],
[
 ['rendita',2,1,'Il robot che deposita a mezzanotte','rendita'],
 ['Un robot deposita 100 € alla fine di ogni anno per tre anni. Il saldo cresce del 10% annuo. Quanto c’è subito dopo il terzo deposito?','331 €','330 €','364,10 €','Il primo deposito cresce due volte, il secondo una, il terzo arriva adesso.'],
 ['Tre biglietti con date diverse','Una rendita è una sequenza di pagamenti. Qui è posticipata perché ogni pagamento avviene a fine periodo. Porta tutti i versamenti al termine del terzo anno.','Valore alla data finale',['Primo · 100 × 1,10²|121 €','Secondo · 100 × 1,10|110 €','Terzo|100 €'],'Se il robot parte all’inizio di ogni anno, ciascuna somma cresce per un anno in più. Il risultato diventa 331 × 1,10 = 364,10 €.'],
 ['Due versamenti da 200 € a fine anno. Il tasso è il 5% annuo. Qual è il saldo appena arriva il secondo?',200*1.05+200,'€','Il primo diventa 210 €. Il secondo entra per 200 €. Totale 410 €.',0,'Solo il primo versamento ha un anno per maturare interessi.'],
 ['Se i versamenti continuano','Per n versamenti posticipati uguali, ciascuno di importo R, il montante è R × [(1 + r)ⁿ − 1] ÷ r. Con r uguale a zero basta sommare gli importi.','Disegna il primo e l’ultimo pagamento prima di scegliere una formula.'],
 ['A parità di versamenti, data finale e tasso positivo, cosa cambia anticipando ogni versamento di un periodo?','Il saldo finale aumenta','Il saldo finale diminuisce','Cambia solo il primo versamento','Ogni versamento guadagna un periodo di interesse aggiuntivo.']
],
[
 ['perpetua',2,1,'La borsa di studio che dura per sempre','rendita'],
 ['Un fondo paga 300 € a fine anno per sempre. Il primo pagamento arriva fra un anno. Con un tasso costante del 5%, quanto vale oggi questa rendita?','6.000 €','3.000 €','6.300 €','Con 6.000 € al 5% produci 300 € ogni anno lasciando intatto il capitale.'],
 ['Pagare senza svuotare il fondo','È una perpetuità teorica. Immagina un tasso certo e costante, senza costi. Per un pagamento fisso C e un tasso positivo r, il valore è C ÷ r.','Ogni fine anno',['Capitale|6.000 €','Interesse al 5%|300 €','Borsa erogata|−300 €','Capitale residuo|6.000 €'],'Se il primo pagamento fosse immediato e poi continuasse ogni anno, aggiungeresti i 300 € di oggi.'],
 ['La prima borsa da 240 € arriva fra un anno. Crescerà del 2% ogni anno per sempre. Con un tasso del 6%, quanto vale oggi? Usa il primo pagamento diviso per la differenza tra tasso e crescita.',240/(.06-.02),'€','240 ÷ (0,06 − 0,02) = 6.000 €. Una parte del rendimento viene reinvestita per finanziare la crescita.',0,'Trasforma lo scarto fra 6% e 2% in un decimale.'],
 ['Il limite del modello','Per una perpetuità crescente con primo pagamento positivo serve un tasso di sconto superiore alla crescita. Avvicinando i due tassi il valore diventa molto sensibile alle ipotesi.','Individua il primo incasso futuro e verifica che la formula converga.'],
 ['Crescita perpetua del 5% e tasso di sconto del 5%. La formula crescente restituisce un valore finito?','No, il denominatore è zero','Sì, vale il primo pagamento','Sì, il valore è zero','I flussi scontati non si riducono abbastanza da generare una somma finita.']
],
[
 ['montagne',3,1,'Chi vince la gara dei due anni?','tempo'],
 ['A guadagna il 50% e poi perde il 40%. B perde il 5% in ciascun anno. Chi termina con più soldi partendo da 100 €?','B, con 90,25 €','A, con 110 €','Pareggiano a 90 €','A chiude a 150 × 0,60 = 90 €. B chiude a 95 × 0,95 = 90,25 €.'],
 ['Il tranello della media','Il rendimento aritmetico medio di A è positivo. Eppure il capitale è diminuito. Per seguire un investimento senza versamenti si moltiplicano i fattori di crescita.','Concorrente A',['Primo anno|× 1,50','Secondo anno|× 0,60','Fattore totale|0,90'],'La media geometrica annua è il tasso costante che produce lo stesso risultato. Per due anni prendi la radice quadrata del fattore totale e sottrai uno. Qui è circa −5,13%.'],
 ['Investi 400 €. Nel primo anno guadagni il 25%, nel secondo perdi il 10%. Quanto hai alla fine?',400*1.25*.90,'€','Prima arrivi a 500 €, poi perdi 50 €. Restano 450 €.',0,'Moltiplica 400 per 1,25 e il risultato per 0,90.'],
 ['Il tasso che racconta due anni','Da 100 a 121 in due anni il rendimento complessivo è 21%. Quello composto annuo è 10%, perché 1,10 × 1,10 = 1,21. La cifra annualizzata può nascondere oscillazioni importanti.','La media geometrica descrive la crescita composta dello stesso capitale.'],
 ['Un investimento passa da 100 a 144 in due anni senza flussi esterni. Qual è il rendimento annuo composto?','20%','22%','44%','La radice quadrata di 1,44 è 1,20. Sottrai 1 per isolare il rendimento.']
],
[
 ['flussi',3,1,'Il giorno in cui hai versato di più'],
 ['Un conto passa da 100 a 110 €. Versi altri 900 € e il saldo rimane 1.010 € fino a fine anno. Quanto ha prodotto l’investimento in euro?','10 €','910 €','110 €','Dal saldo finale togli il capitale iniziale e il versamento. La crescita dovuta al mercato è 10 €.'],
 ['Segui un euro, poi segui il conto','Nella prima fase il conto guadagna il 10%. Nella seconda, dopo il nuovo apporto, il rendimento è zero. Il rendimento ponderato per il tempo concatena i due periodi.','Il confine tra due periodi',['Prima fase|+10%','Apporto esterno|900 €','Seconda fase|0%'],'Il fattore totale è 1,10 × 1 = 1,10. Per misurare invece il rendimento personale ponderato per il capitale contano sia l’importo sia la data dei versamenti.'],
 ['Parti da 200 €. Il saldo sale a 220 €, versi 280 € e arrivi a 525 €. Qual è il rendimento concatenato in percentuale? Indica una cifra decimale.',(1.10*1.05-1)*100,'%','Il primo periodo rende 10%. Il secondo parte da 500 € e rende 5%. 1,10 × 1,05 − 1 = 15,5%.',1,'Usa 220 ÷ 200 per il primo fattore e 525 ÷ 500 per il secondo.'],
 ['Due esperienze dello stesso mercato','Un conto cresce del 20% e poi perde il 20%. Chi aggiunge molto denaro prima della perdita subisce una perdita in euro maggiore. La sequenza dei rendimenti del mercato resta identica.','Separa i movimenti esterni dai rendimenti prima di giudicare un risultato.'],
 ['Quale informazione serve per misurare il rendimento personale annualizzato con versamenti irregolari?','Date e importi dei flussi, più il valore finale','Solo la percentuale del mese migliore','Solo il saldo finale','Il tasso interno di rendimento attribuisce a ciascun flusso il proprio tempo di investimento.']
],
[
 ['mediana',4,1,'Il cantante che fa salire gli stipendi','media'],
 ['Cinque compensi sono 10, 12, 12, 16 e 100 €. Quale valore trovi esattamente al centro dopo averli ordinati?','12 €','30 €','16 €','La mediana è il terzo compenso. Il valore eccezionale di 100 € spinge la media a 30 €.'],
 ['Tre indizi sullo stesso gruppo','La media distribuisce il totale in parti uguali. La mediana separa la metà bassa dalla metà alta. La moda è il valore più frequente.','Cinque esibizioni',['Totale|150 €','Media|30 €','Mediana|12 €','Moda|12 €'],'Porta l’ultimo compenso da 100 a 1.000 €. La media salta a 210 €. Il centro della fila e il valore più frequente restano gli stessi.'],
 ['Le spese di quattro serate, in ordine, sono 8, 12, 18 e 70 €. Qual è la mediana?',(12+18)/2,'€','Con quattro osservazioni la mediana è la media dei due numeri centrali, 12 e 18.',0,'Individua la seconda e la terza spesa.'],
 ['Quale domanda stai facendo?','Per prevedere la spesa complessiva di quattro serate simili, la media conserva il totale osservato. Per raccontare una serata centrale, la mediana risente meno di quell’unica cena da 70 €.','Prima di scegliere una statistica chiarisci cosa vuoi rappresentare.'],
 ['Sostituisci 70 con 700 nella serie 8, 12, 18, 70. Quale misura rimane invariata?','La mediana','La media','Il massimo','Le due posizioni centrali restano occupate da 12 e 18.']
],
[
 ['dispersione',4,1,'Due corrieri, lo stesso tempo medio','media'],
 ['Il primo corriere impiega sempre 20 minuti. Il secondo impiega 10 oppure 30 minuti con uguale probabilità. Quale servizio è più prevedibile?','Il primo','Il secondo','Sono uguali perché la media è 20','Il primo non si allontana mai dalla media. Il secondo se ne discosta sempre di 10 minuti.'],
 ['Una distanza in tre mosse','Per misurare la variabilità di questa popolazione, sottrai la media, eleva al quadrato gli scarti e fanne la media ponderata per la probabilità. Ottieni la varianza.','Il secondo corriere',['Scarti in minuti|−10 e +10','Quadrati|100 e 100','Varianza|100 min²','Deviazione standard|10 min'],'La radice della varianza riporta la misura in minuti. Per stimare la varianza da un campione casuale si usa tipicamente la somma dei quadrati degli scarti dalla media campionaria divisa per n − 1.'],
 ['I soli tempi possibili sono 12 e 24 minuti, equiprobabili. La media è 18. Qual è la deviazione standard della popolazione?',Math.sqrt((36+36)/2),'min','Gli scarti sono −6 e +6. La media dei quadrati è 36 e la radice vale 6.',0,'Trova la distanza di ciascun tempo da 18. Le due distanze coincidono.'],
 ['Il ritardo che conta','Per chi deve prendere un treno la soglia è 25 minuti. Il primo corriere resta sempre entro la soglia. Il secondo la supera una volta su due in questo modello. La deviazione standard tratta invece anticipi e ritardi in modo simmetrico.','Affianca alla dispersione una misura legata al rischio che ti interessa.'],
 ['Se raddoppi tutti i tempi di un servizio, cosa succede alla varianza?','Si quadruplica','Raddoppia','Resta identica','Ogni scarto raddoppia. Il suo quadrato vale quattro volte tanto.']
],
[
 ['correlazione',5,1,'Gelati, occhiali e una causa nascosta','corr'],
 ['Ogni estate crescono sia le vendite di gelati sia quelle di occhiali da sole. Che cosa dimostra questa osservazione?','Le vendite si muovono insieme nel campione','I gelati fanno comprare occhiali','Gli occhiali fanno comprare gelati','Il sole e le temperature possono influenzare entrambe le serie.'],
 ['Un grafico per smascherare il legame','Metti le vendite di gelati sull’asse orizzontale e quelle di occhiali sull’asse verticale. Ciascun giorno diventa un punto. Qui i punti formano una retta crescente.','Tre giornate · gelati e occhiali',['Pioggia|10 e 2','Nuvoloso|20 e 4','Sole|30 e 6'],'La correlazione lineare è +1 in questo minuscolo esempio. La precisione della retta lascia comunque aperta la domanda sulla causa.'],
 ['La covarianza è 12 e le due deviazioni standard valgono 4 e 6. Dividi la covarianza per il loro prodotto. Qual è la correlazione?',12/(4*6),'','Il prodotto vale 24. Il rapporto 12 ÷ 24 dà 0,5, senza unità di misura.',1,'Moltiplica prima 4 per 6. Dividi poi 12 per il risultato.'],
 ['La curva invisibile','Prendi i valori −1, 0 e 1. Elevali al quadrato e ottieni 1, 0 e 1. La seconda variabile dipende completamente dalla prima, ma la correlazione lineare è zero. Un grafico a dispersione rivela subito la forma a U.','La correlazione misura il legame lineare. Un’associazione può anche essere curva o dipendere da un terzo fattore.'],
 ['Misuri gli stessi incassi in centesimi invece che in euro. Come cambia la correlazione con le temperature?','Rimane uguale','Diventa cento volte maggiore','Cambia segno','La moltiplicazione per una costante positiva si semplifica tra covarianza e deviazione standard.']
],
[
 ['coppia',5,1,'Il duetto che riduce le oscillazioni','corr'],
 ['Due investimenti salgono e scendono sempre in direzioni opposte di identica entità. Li combini a metà per un singolo periodo. Qual è la volatilità del risultato?','Zero','La metà di quella individuale','Il doppio di quella individuale','Con pesi uguali le variazioni si compensano in ogni scenario di questo esempio ideale.'],
 ['Il termine che manca','Due titoli hanno entrambi volatilità 10% e peso 50%. Con correlazione zero, i due contributi alla varianza sono (0,5 × 0,10)² ciascuno.','Tre correlazioni possibili',['−1|0%','0|7,07%','+1|10%'],'Se la correlazione è diversa da zero aggiungi due volte il prodotto dei pesi, delle volatilità e della correlazione. Alla fine estrai la radice quadrata.'],
 ['Metà capitale in ciascun titolo. Volatilità 6% e 8%, correlazione zero. Calcola la radice di (0,5 × 6)² + (0,5 × 8)². Qual è la volatilità in percentuale?',Math.hypot(3,4),'%','I contributi ponderati sono 3 e 4. La radice di 9 + 16 è 5.',0,'Dimezza le volatilità, eleva al quadrato, somma e usa la radice quadrata.'],
 ['Quando i due si muovono insieme','Con correlazione +1 e pesi positivi, la volatilità coincide con la media ponderata delle volatilità. Nel caso 6% e 8% salirebbe al 7%. Le correlazioni stimate possono cambiare.','I pesi e la dipendenza fra rendimenti determinano il rischio complessivo.'],
 ['Con pesi positivi e volatilità individuali fisse e positive, quale variazione riduce la varianza del portafoglio?','La correlazione passa da 0,8 a 0,2','La correlazione passa da 0 a 1','Si cambia il nome di un titolo','Una correlazione più bassa riduce il termine di covarianza nella formula.']
],
[
 ['atteso',6,1,'Apri la scatola o tieni 12 €?','stat'],
 ['Una scatola contiene 60 € una volta su cinque e zero negli altri casi. Qual è il premio medio teorico per apertura?','12 €','30 €','48 €','Moltiplica 60 per 0,20 e zero per 0,80, poi somma.'],
 ['Il numero che non esce mai','In questa gara puoi scegliere fra un premio certo di 12 € e una sola apertura. I due valori attesi coincidono. Le esperienze possibili sono molto diverse.','Cento aperture ipotetiche',['20 ricche × 60 €|1.200 €','80 vuote × 0 €|0 €','Media per scatola|12 €'],'Il valore atteso è una media ponderata per le probabilità. Su cento prove reali le scatole ricche potrebbero essere più o meno di venti.'],
 ['Un progetto può incassare 100 € con probabilità 30% e 20 € altrimenti. Qual è l’incasso atteso?',.3*100+.7*20,'€','I contributi sono 30 € e 14 €. Sommando trovi 44 €.',0,'La seconda probabilità è il complemento della prima. Pesa entrambi gli incassi.'],
 ['Il prezzo per partecipare','Se realizzare il progetto costa 40 € certi, il risultato medio è 4 €. Ma in sette casi su dieci l’incasso è solo 20 € e il risultato diventa una perdita di 20 €.','Una media positiva può convivere con un’alta probabilità di perdita.'],
 ['Un progetto rende 200 € oppure zero con uguale probabilità. Uno alternativo rende sempre 100 €. Quale ha maggiore dispersione?','Quello con esiti 200 e zero','Quello da 100 certi','La dispersione coincide','La media è 100 per entrambi. Nel primo ciascun esito dista 100 dalla media, nel secondo la distanza è zero.']
],
[
 ['bayes',6,1,'Il rilevatore di banconote false','stat'],
 ['Una macchina segnala 20 banconote. Dopo il controllo, 5 risultano false. Se ne scegli una a caso fra le segnalate, quanto è probabile che sia falsa?','25%','5%','75%','La selezione avviene fra 20 banconote, di cui 5 false.'],
 ['Cambiare il gruppo di riferimento','Su 1.000 banconote, solo cinque sono false. La macchina le riconosce tutte ma segnala anche quindici banconote buone.','Dopo il controllo',['False segnalate|5','Vere segnalate|15','Vere non segnalate|980'],'La probabilità di segnalazione data una banconota falsa è 100%. Quella che interessava al cassiere era la probabilità inversa, cioè che una banconota segnalata sia falsa. La regola di Bayes collega le due.'],
 ['Fra 200 pratiche ce ne sono 20 irregolari. Il sistema ne riconosce 18 e segnala anche 12 pratiche regolari. Qual è la percentuale di irregolari fra le segnalate?',18/30*100,'%','Le segnalazioni totali sono 18 + 12 = 30. Quelle corrette sono 18 su 30, ossia il 60%.',0,'Costruisci prima il mucchio dei documenti che hanno fatto suonare l’allarme.'],
 ['L’effetto della rarità','Se i falsi sono rarissimi, anche un piccolo tasso di falsi allarmi fra le banconote vere può produrre una coda di controlli inutili. Disegnare una tabella con realtà e segnalazione evita di invertire le condizioni.','Nella domanda “dato che…” la parte dopo “dato che” identifica il denominatore.'],
 ['Il sistema intercetta 18 irregolarità su 20. Che cosa misura il 90%?','La quota di irregolarità riconosciute','La quota di segnalazioni corrette','La quota di pratiche irregolari sul totale','Il denominatore comprende soltanto le irregolarità reali. Qui misuri la sensibilità del sistema.']
],
[
 ['binomiale',7,1,'La tripletta di Rally','stat'],
 ['Rally tira tre rigori indipendenti. La probabilità di gol è sempre 50%. Quante sequenze contengono esattamente due gol?','3','2','6','Il tiro sbagliato può essere il primo, il secondo o il terzo.'],
 ['Otto strade possibili','Indichiamo con G un gol e con X un errore. Con tre tentativi e due possibili esiti a ogni tiro ci sono otto sequenze. A probabilità 50% sono tutte equiprobabili.','Le strade per due gol',['X G G|1 su 8','G X G|1 su 8','G G X|1 su 8','Totale|37,5%'],'La distribuzione binomiale conta i successi su un numero fisso di prove indipendenti con probabilità di successo costante.'],
 ['Quattro tiri con probabilità del 50%, indipendenti. Ci sono 16 sequenze. Quattro contengono esattamente un gol. Quanto vale la probabilità in percentuale?',4/16*100,'%','4 ÷ 16 = 0,25. Su cento gare identiche il numero atteso di gare con un gol è 25.',0,'Dividi i casi favorevoli per quelli possibili.'],
 ['Più facile partire dal contrario','Per almeno un gol in quattro tiri basta sottrarre da uno la probabilità di zero gol. Quattro errori hanno probabilità 0,5⁴ = 0,0625. Resta il 93,75%.','Controlla indipendenza e probabilità prima di contare le sequenze come equiprobabili.'],
 ['Il portiere impara dopo ogni tiro e la probabilità di segnare cambia. Quale ipotesi della binomiale standard è sicuramente violata?','La probabilità costante','Il numero fisso di tiri','La possibilità di due esiti','Sono ancora possibili gol ed errore, ma le prove hanno probabilità diverse.']
],
[
 ['coda',7,1,'Il giorno fuori dalla campana','stat'],
 ['Una serie ha media 2 e deviazione standard 3. Un valore di 8 quanto dista dalla media in deviazioni standard?','2','3','6','Lo scarto è 8 − 2 = 6. Ogni deviazione standard vale 3.'],
 ['Trasforma i dati in distanze','Lo z-score misura uno scarto in unità di deviazione standard. Il segno indica il lato della media. Per calcolarlo basta una dispersione positiva.','La scala comune',['Valore osservato|8','Scarto dalla media|+6','Scarto normalizzato|+2'],'In una distribuzione normale circa il 95% della massa cade fra −1,96 e +1,96 deviazioni standard. Questa percentuale dipende dal modello scelto.'],
 ['Il costo medio di una consegna è 40 €, la deviazione standard 5 €. Una consegna costa 55 €. Calcola lo z-score.',(55-40)/5,'','La spesa supera la media di 15 €, equivalenti a tre volte 5 €.',0,'Sottrai la media, poi dividi per la deviazione standard.'],
 ['Perché guardare le code','Due distribuzioni possono avere media e deviazione standard identiche e assegnare probabilità diverse a perdite estreme. Per confrontarle guarda quanti eventi oltre una soglia si osservano e quanto sono grandi.','Standardizzare cambia la scala dei dati. La forma della distribuzione resta quella di partenza.'],
 ['Un analista trasforma ogni valore in z-score. I dati diventano necessariamente normali?','No, possono restare asimmetrici','Sì, per definizione','Sì, se la media iniziale era positiva','Sottrarre una costante e dividere per una costante positiva preserva l’asimmetria.']
],
[
 ['campione',8,1,'Quanti scontrini devi leggere?','campione'],
 ['Vuoi stimare la spesa media con scontrini indipendenti. Se passi da 25 a 100 osservazioni a parità di dispersione, come cambia l’errore standard della media?','Si dimezza','Si riduce a un quarto','Raddoppia','La radice del numero di osservazioni passa da 5 a 10.'],
 ['Il prezzo della precisione','La deviazione standard misura quanto differiscono gli scontrini. L’errore standard della media misura quanto oscillerebbero le medie di tanti campioni dello stesso tipo. Supponiamo una deviazione standard di 20 €.','Campioni indipendenti',['25 scontrini|4 €','100 scontrini|2 €','400 scontrini|1 €'],'Dividi la deviazione standard per la radice della numerosità. Campionare più volte lo stesso acquisto come se fosse indipendente farebbe apparire la stima troppo precisa.'],
 ['La deviazione standard è 36 € e il campione comprende 81 acquisti indipendenti. Calcola l’errore standard della media.',36/Math.sqrt(81),'€','La radice di 81 è 9. Dividi 36 per 9 e ottieni 4 €.',0,'Trova il numero che moltiplicato per sé dà 81.'],
 ['Il negozio sbagliato','Se raccogli tutti gli scontrini solo nel punto vendita più costoso, una media molto precisa può descrivere molto male l’intera rete. La numerosità riduce l’incertezza casuale, ma da sola non risolve la selezione.','Definisci prima la popolazione e poi come estrarre un campione rappresentativo.'],
 ['Vuoi stimare la spesa settimanale della città. Quale metodo rischia una distorsione evidente?','Intervistare solo clienti di una boutique','Estrarre famiglie a caso da una lista completa','Campionare casualmente in ogni quartiere con pesi adeguati','La boutique seleziona clienti e acquisti particolari. Anche migliaia di risposte possono restare poco rappresentative.']
],
[
 ['intervallo',8,1,'Il bersaglio invisibile','campione'],
 ['Hai stimato una media di 50 € con un margine di errore di 4 €. Qual è l’intervallo simmetrico?','Da 46 a 54 €','Da 48 a 52 €','Da 50 a 54 €','Il margine di errore si estende per intero da entrambi i lati della stima.'],
 ['Da dove viene il margine','In un modello normale con deviazione standard nota, un intervallo bilaterale al 95% per la media usa il fattore 1,96. Con errore standard di 2 € il margine esatto al centesimo è 3,92 €.','La fascia intorno a 50 €',['Limite inferiore|46,08 €','Centro|50 €','Limite superiore|53,92 €'],'Ripetendo il campionamento nelle stesse condizioni, circa il 95% degli intervalli così costruiti conterrà la vera media.'],
 ['Stima 120 €, errore standard 5 €, fattore 1,96. Trova il limite superiore con una cifra decimale.',120+1.96*5,'€','Il margine vale 1,96 × 5 = 9,8 €. Il limite superiore è 129,8 €.',1,'Somma il margine alla stima centrale.'],
 ['Quando devi stimare anche la dispersione','Per un campione indipendente da una popolazione normale con varianza ignota, si usa la distribuzione t di Student con n − 1 gradi di libertà. Nei piccoli campioni le sue code più pesanti allargano l’intervallo rispetto alla normale a parità di errore standard.','Un intervallo per la media e un intervallo per il prossimo acquisto rispondono a domande diverse.'],
 ['Quale grandezza riguarda un intervallo di confidenza per la spesa media?','La media della popolazione','Il massimo possibile di ogni spesa','Il prossimo scontrino individuale','Una nuova osservazione include anche la variabilità individuale. Per quella serve un intervallo di previsione.']
],
[
 ['test',9,1,'La moneta di Rally è truccata?','test'],
 ['Prima del lancio decidi di cercare un eccesso di teste. Con una moneta equa, cinque teste su cinque lanci indipendenti hanno probabilità 1 su 32. A quale percentuale corrisponde?','3,125%','6,25%','20%','Ogni lancio dimezza la probabilità della sequenza. 100 ÷ 32 = 3,125.'],
 ['Scrivi la regola prima di giocare','L’ipotesi nulla è che la moneta sia equa. Per una prova unilaterale verso molte teste, cinque su cinque è il risultato più estremo. In questo caso il p-value è 0,03125.','Due soglie possibili',['Soglia del 5%|Rifiuto','Soglia dell’1%|Non rifiuto','Valore osservato|3,125%'],'Il p-value misura, sotto l’ipotesi nulla, la probabilità di un risultato almeno altrettanto estremo nella direzione del test. Non assegna una probabilità alla correttezza dell’ipotesi.'],
 ['Cerchi anomalie in entrambe le direzioni. Su 32 sequenze equiprobabili contano cinque teste oppure cinque croci. Qual è la probabilità percentuale complessiva?',2/32*100,'%','Sono due sequenze distinte su 32. Il totale è 6,25%.',2,'Somma i casi estremi su entrambi i lati.'],
 ['Il rischio di cambiare domanda','A soglia 5%, la prova bilaterale qui non rifiuta l’ipotesi di equità. Scegliere la direzione soltanto dopo aver visto i risultati altera la frequenza dei falsi allarmi.','Definisci prima ipotesi, direzione e soglia.'],
 ['Un test dà p = 0,08 e la soglia fissata è 0,05. Che cosa concludi?','Non ci sono prove sufficienti per rifiutare l’ipotesi nulla','L’ipotesi nulla è sicuramente vera','La probabilità che sia falsa è 8%','Il risultato non supera il criterio stabilito. Resta possibile che il test abbia poca potenza.']
],
[
 ['potenza',9,1,'Allarme in filiale','test'],
 ['Un controllo considera regolare ogni operazione finché non emergono anomalie. Un pagamento regolare viene bloccato per errore. Di che cosa si tratta?','Un falso positivo','Un falso negativo','Un’anomalia correttamente rilevata','Il controllo ha rifiutato l’ipotesi corretta di regolarità. È un errore di primo tipo.'],
 ['Il costo dei due errori','Su dati simulati il sistema trova 85 casi anomali su 100 e blocca anche 18 dei 900 pagamenti regolari. Guardiamo i risultati per gruppo reale.','Il collaudo',['Anomalie rilevate|85 su 100','Anomalie sfuggite|15 su 100','Regolari bloccati|18 su 900'],'Mancare una vera anomalia è un errore di secondo tipo. La probabilità di riconoscerla, per una specifica alternativa, è la potenza. Qui la quota osservata è 85%.'],
 ['Su 250 casi realmente anomali ne sfuggono 50. Quale percentuale viene riconosciuta?',200/250*100,'%','I riconosciuti sono 200. Dividendo per i 250 casi anomali reali ottieni 80%.',0,'Prima calcola quanti casi sono stati individuati.'],
 ['Una soglia meno severa','Aumentare le segnalazioni può far scoprire altri casi veri e creare anche più controlli inutili. Per valutare la scelta occorrono i costi di ciascun errore e un campione di verifica credibile.','Tieni distinti i falsi allarmi fra i casi regolari e le mancate rilevazioni fra i casi anomali.'],
 ['La probabilità di errore di secondo tipo è 15% sotto una specifica alternativa. Quanto vale la potenza?','85%','15%','Dipende solo dalla soglia del 5%','La potenza è uno meno la probabilità di mancare il segnale sotto quella alternativa.']
],
[
 ['retta',10,1,'Il chiosco sul lungomare','corr'],
 ['Un chiosco stima le vendite di bibite con la regola 10 + 3 × temperatura in °C. Che cosa indica il 3?','Tre bibite stimate in più per ogni grado','Tre gradi per ogni bibita','Tre bibite vendute a zero gradi','La pendenza esprime la variazione della previsione quando la temperatura aumenta di una unità.'],
 ['Dal grafico alla previsione','Una regressione lineare semplice adatta una retta ai punti osservati. Con i minimi quadrati scegliamo la retta che minimizza la somma dei quadrati degli scarti verticali.','Una giornata a 25 °C',['Previsione · 10 + 3 × 25|85','Vendite osservate|92','Residuo|+7'],'Il residuo è il dato osservato meno quello stimato. È positivo quando la retta ha sottostimato il risultato.'],
 ['La retta prevede 10 + 3 × temperatura. A 20 °C osservi 82 vendite. Quanto vale il residuo?',82-(10+3*20),'','La previsione è 70. Il residuo vale 82 − 70 = 12.',0,'Fai prima la previsione, poi sottraila al valore osservato.'],
 ['La giornata impossibile','Il modello è stato stimato tra 15 °C e 32 °C. A 50 °C produrrebbe 160 bibite, ma il lungomare potrebbe essere deserto. Uscire dall’intervallo osservato si chiama estrapolare.','Dai un significato alla pendenza nelle unità giuste e controlla dove hai osservazioni.'],
 ['La previsione è 95 e il residuo è −8. Quante bibite hai venduto?','87','103','8','Osservato = previsione + residuo. Un residuo negativo segnala una previsione troppo alta.']
],
[
 ['rquadro',10,1,'Quanto spiega davvero la retta?','reg'],
 ['Rispetto a prevedere sempre la media, una retta riduce la somma degli errori quadratici da 100 a 25. Quanto vale R² sul campione?','75%','25%','4%','La parte di variabilità spiegata è 1 − 25 ÷ 100 = 0,75.'],
 ['La sfida contro una previsione banale','Consideriamo minimi quadrati con intercetta su un campione con vendite variabili. La somma totale dei quadrati misura le distanze dalla media. La somma residua misura le distanze dalla retta.','Confronto sullo stesso campione',['Totale|100','Residua|25','Spiegata|75'],'R² divide la parte spiegata per il totale. Uno stesso valore può comparire sia per un legame stabile sia per una coincidenza fra variabili che crescono nel tempo.'],
 ['Somma totale dei quadrati 500, somma residua 100. Quanto vale R² in percentuale?',100*(1-100/500),'%','La quota residua è 20%. La parte spiegata è 80%.',0,'Calcola la quota non spiegata e sottraila al 100%.'],
 ['La partita di domani','Per capire se il modello funziona su clienti nuovi, separa un periodo futuro e misura gli errori senza usarlo per scegliere la retta. Un R² elevato sui dati iniziali può convivere con previsioni future deludenti.','Leggi R² come misura di adattamento e affiancagli un controllo su dati nuovi.'],
 ['R² vale 90%. Che cosa puoi dire nel modello descritto?','Il modello spiega il 90% della variabilità campionaria','Il 90% delle previsioni è esatto','La causa delle vendite è dimostrata','R² riguarda le somme dei quadrati. Da solo non misura il numero di previsioni esatte né stabilisce una causa.']
]
];
