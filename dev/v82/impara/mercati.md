# Mercati e investimenti

## Dove si può iniziare da zero

La prima sequenza accessibile è Ba2, poi Az1 o Fo1. Per Ob1 la mappa richiede anche i primi due capitoli di Nu1. Per De1 indica Ba2, il primo di Nu1 e Az1. Per Al1 indica Ba2 e Az1. Chi apre direttamente un corso avanzato può provare un esercizio breve per verificare se padroneggia il passaggio iniziale. Il resto del corso conserva i prerequisiti della mappa.

Il salto più delicato emerge quando cambia la convenzione di calcolo o quando la lezione fornisce già i valori intermedi del modello. Due nuovi esempi intervengono proprio lì. In Fo2, capitolo 2, lo stesso insieme di scarti permette di distinguere una descrizione dalla stima campionaria usata in Az3. In De2, capitolo 2, si può arrivare dai dati ai due pesi di Black e Scholes nel caso simmetrico. Il caso generale richiede ancora di spiegare il logaritmo e i due argomenti della normale.

## Come ho verificato la copertura

Ho contato tutti i capitoli e i passi dei 13 corsi della versione italiana costruita da `3499b277`, con `rotta79`, `sequenza91` e `passiAula83`. Ho esaminato la prima spiegazione, la prima applicazione e la decisione conclusiva delle lezioni pratiche di ciascun corso. Ho controllato in dettaglio anche i capitoli indicati sopra e confrontato le convenzioni fra corsi. La lettura qualitativa è a campione. Manca una prova di apprendimento con principianti reali.

| Corso | Capitoli | Lezioni incluse le prove scritte | Lezioni con almeno un passo numerico | Altre attività nel percorso |
| --- | ---: | ---: | ---: | ---: |
| Az1 | 10 | 79 | 72 | 58 |
| Az2 | 12 | 56 | 12 | 49 |
| Az3 | 5 | 24 | 5 | 20 |
| Ob1 | 10 | 47 | 10 | 58 |
| Ob2 | 8 | 48 | 8 | 54 |
| Ob3 | 6 | 26 | 6 | 26 |
| Fo1 | 8 | 17 | 8 | 18 |
| Fo2 | 5 | 12 | 5 | 11 |
| De1 | 9 | 23 | 9 | 20 |
| De2 | 8 | 25 | 8 | 25 |
| De3 | 7 | 23 | 7 | 23 |
| Al1 | 9 | 36 | 9 | 31 |
| Al2 | 6 | 36 | 6 | 31 |
| **Totale** | **103** | **452** | **165** | **424** |

La colonna numerica conta una lezione una volta se contiene un passo `num`. Restano fuori da quella colonna i calcoli presenti nelle domande a scelta multipla o nei laboratori separati. Fra le 424 attività ci sono 219 casi o correzioni, 119 verifiche e altre 86 attività fra cui laboratori e grafici. Gli esempi aggiunti si possono consultare senza cambiare la sequenza o i progressi.

## Cosa spiega ciascun corso e quale passaggio rafforzare

| Corso | Cosa si impara nelle unità esaminate | Nuovo esempio e limite da tenere presente |
| --- | --- | --- |
| Az1 | Il porto in Az1-1 distingue quota indiretta, dividendi e voto. Il torneo in Az1-10 mostra come le prove ripetute possano premiare la fortuna. | Prima della catena di partecipazioni si calcola una quota diretta e si vede che cosa cambia con un’emissione. Resta da valutare quanto valgano i nuovi conferimenti. |
| Az2 | Az2-1 somma i rami e sottrae i costi centrali. Az2-12 mette il prezzo a confronto con due scenari. | Si isola il passaggio dal valore operativo a quello dei soci. Il caso semplice presuppone che non ci siano altri finanziatori e che la cassa sia davvero eccedente. |
| Az3 | Az3-1 distingue potere d’acquisto e guadagno nominale. Az3-5 verifica se il riferimento è adeguato allo stile. | Si confrontano due rendimenti anche quando entrambi sono negativi. Prima di attribuire meriti al gestore occorre separare effetto dello stile e selezione dei titoli. |
| Ob1 | Ob1-1 distingue data di pagamento e tasso annuo. Ob1-10 esamina uno scarto di rendimento dovuto alla liquidità. | Si parte da un solo incasso finale e si distingue cedola da rendimento sopra e sotto la pari. Il caso con più date richiede l’attualizzazione. |
| Ob2 | Ob2-2 integra l’albero con la calibrazione. Ob2-3 contiene 27 passi tra richiamo, vendita anticipata, volatilità e conversione. | Si dà un prezzo a due flussi certi prima delle opzioni. Nell’unità più densa sarebbe utile richiamare chi decide l’esercizio ogni volta che cambia il contratto. |
| Ob3 | Ob3-1 isola il prezzo di uscita. Ob3-6 mostra che il rispetto del limite di rischio può convivere con un fabbisogno urgente di cassa. | Si traduce un piccolo spostamento parallelo dei rendimenti in euro. La stessa approssimazione perde precisione con movimenti ampi o diversi per scadenza. |
| Fo1 | Fo1-1 collega la perdita al peso di un titolo. Fo1-8 distingue prezzo medio e importo realizzabile. | Si calcola la parte di patrimonio spettante alla quota. In Fo1-3 conviene richiamare chi può scambiare i titoli direttamente con il fondo prima del caso sull’arbitraggio. |
| Fo2 | Fo2-1 usa il ricavo effettivamente ottenibile dal paniere. Fo2-2 confronta fondo e indice anche in presenza di trattenute diverse. | Si misura prima lo sconto sul NAV. In Fo2-2 la seconda scheda spiega i divisori diversi usati in «Un ritardo regolare» e «Quanto è fedele la replica?» di Az3-2. |
| De1 | In De1-1 la copertura parziale lascia una quantità esposta. In De1-9 il ritardo dell’incasso può generare un fabbisogno di valuta. | Si chiarisce il segno del vantaggio di chi compra a termine e si distingue la consegna fisica dal regolamento della differenza. |
| De2 | De2-1 richiede di confrontare esercizio e attesa. In De2-2 i due pesi del modello sono già forniti e l’esercizio iniziale sottrae due importi. | Prima si scontano due possibili esiti con i pesi di valutazione. Poi si ricavano i pesi da tempo e volatilità con prezzo pari allo strike, tasso zero e dividendi nulli. |
| De3 | De3-1 combina una call comprata e una put venduta. De3-7 distingue perdita sui titoli e variazione dell’avanzo. | La nuova prova considera un’azione protetta da una put anche quando il titolo sale. Si vede subito perché il premio resta un costo quando il diritto scade inutilizzato. |
| Al1 | Al1-1 calcola la cassa dopo le rate. Al1-9 distingue il cambiamento dei pesi da un problema di liquidità. | Prima si stima il reddito dell’immobile con un mese vuoto. Le rate riguardano il finanziamento e la quota capitale incide sul debito residuo. |
| Al2 | Al2-1 separa le date dei canoni e della vendita. Al2-6 esamina un prezzo di uscita insufficiente per il rendimento richiesto. | Si misura l’effetto di un diverso tasso di capitalizzazione a reddito invariato. In presenza di lavori e chiusure torna necessario il calendario dei flussi. |

## Riscontri

I 13 esempi di ingresso e i due approfondimenti hanno ciascuno tre risposte con spiegazione dell’errore. Ho ricalcolato separatamente esempio e prova e verificato la resa delle 45 espressioni con KaTeX in modalità rigorosa. Per la normale standard ho usato la funzione cumulata di `statistics.NormalDist`. Per gli scarti annui ho confrontato `stdev` e `pstdev`.

- [Penn State, varianza campionaria e della popolazione, pagina 48](https://faculty.ist.psu.edu/vhonavar/Courses/dsmethods/dsmethodslecture2.pdf#page=48) e [MSCI, misure di rendimento attivo, pagina 27](https://www.msci.com/documents/1296102/1336482/Introducing_MSCI_IndexMetrics.pdf/23cbc36f-cf2c-4bf0-96c3-206eecdfdf6d#page=27).
- [Ohio State, formula di Black e Scholes](https://math.osu.edu/~ban.1/5632/black_scholes.pdf) e [CFA Institute, modello binomiale](https://www.cfainstitute.org/insights/professional-learning/refresher-readings/2026/valuing-derivative-one-period-binomial-model).
- [SEC, patrimonio netto per quota](https://www.investor.gov/introduction-investing/investing-basics/glossary/net-asset-value) e [ETF, premi e sconti](https://www.investor.gov/introduction-investing/general-resources/news-alerts/alerts-bulletins/investor-bulletins-24).
- [CFA Institute, tassi per scadenza](https://www.cfainstitute.org/insights/professional-learning/refresher-readings/2026/the-term-structure-of-interest-rates-spot-par-and-forward-curves), [duration modificata](https://www.cfainstitute.org/insights/professional-learning/refresher-readings/2026/yield-based-bond-duration-measures-and-properties) e [valutazione d’impresa](https://www.cfainstitute.org/insights/professional-learning/refresher-readings/2026/market-based-valuation-price-enterprise-value-multiples).
- [Options Industry Council, put protettiva](https://www.optionseducation.org/strategies/all-strategies/protective-put-married-put) e [CFA Institute, impegni a termine](https://www.cfainstitute.org/insights/professional-learning/refresher-readings/2026/pricing-and-valuation-of-forward-commitments).
