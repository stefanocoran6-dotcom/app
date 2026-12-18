# Centcraft · Come si impara nei cinque percorsi

Revisione del 18 dicembre 2026 della versione italiana di Impara. Il riferimento per gli identificativi è la sequenza successiva all’[aggiornamento del 17 dicembre](https://github.com/stefanocoran6-dotcom/app/commit/38cb530e60b246bebe734dcc49ac1753b9db8d80). Il controllo strutturale è stato eseguito sulla versione `3499b277`, con le notizie del 18 dicembre.

## Da dove può partire un principiante

Il punto di ingresso più graduale è **Fondamenta → I miei soldi**. Inizia con una scelta quotidiana, assegna un significato agli importi e permette di fare un tentativo. Nei corsi successivi è più facile perdere il filo quando cambiano le convenzioni, quando servono più concetti insieme o quando un esercizio fornisce già un valore intermedio. Per esempio, un lettore può saper dividere l’utile per il patrimonio e avere ancora dubbi su quali saldi rettificare.

Ogni corso ora ha una scheda facoltativa **Parti da zero**. Chi trova un termine nuovo può aprire i prerequisiti e raggiungere il primo capitolo da riprendere. L’esempio mostra il significato dei dati, la formula completa e la sostituzione numerica, poi chiede di usare lo stesso ragionamento in una situazione diversa. Il caso di etica chiede di scegliere una condotta e ne spiega il motivo. Dieci capitoli includono una scheda aggiuntiva sul passaggio più delicato. Le schede non attribuiscono punti né cambiano il completamento dei capitoli.

## Copertura e salti di difficoltà

Il nome dell’area apre la revisione dei singoli corsi, con esempi verificati, fonti e aspetti da approfondire.

| Area | Corsi | Capitoli | Lezioni | Altre attività | Passaggi rinforzati |
| --- | ---: | ---: | ---: | ---: | --- |
| [Fondamenta](basi.md) | 4 | 32 | 173 | 89 | Rendimento su frazioni di anno e confronto tra previsioni |
| [Mercati e investimenti](mercati.md) | 13 | 103 | 452 | 424 | Variabilità campionaria e pesi di Black–Scholes nel caso simmetrico |
| [Aziende](aziende.md) | 4 | 30 | 117 | 67 | Ammortamento nel rendiconto indiretto e quote dopo una fusione |
| [Portafoglio](portafoglio.md) | 5 | 37 | 150 | 93 | Black–Litterman con una previsione e indice di Treynor |
| [Economia e regole](economia.md) | 9 | 67 | 197 | 117 | Leva valutaria e sensibilità di attività e passività assicurative |
| **Totale** | **35** | **269** | **1.089** | **790** | **35 introduzioni e 10 approfondimenti** |

Le lezioni comprendono 35 prove scritte. Le altre attività sono i passi già presenti nella sequenza. I 1.434 casi collegati appartengono a un catalogo separato e in parte compaiono anche nella sequenza. Sommare i due conteggi duplicherebbe dei contenuti.

La verifica strutturale riguarda tutti i corsi, i capitoli e gli identificativi. La valutazione qualitativa ha esaminato un campione di spiegazioni ed esercizi per ciascun corso. Non sono stati coinvolti studenti. Un controllo utile con principianti consiste nel far prevedere il verso di una variazione, cambiare un solo dato e chiedere quale conclusione cambierebbe. Saper ripetere il numero del primo esempio da solo dice poco.

## Due laboratori di Bilancio

- [Leggere un bilancio, capitolo 5](https://finlearn-sfide.27financelearn.workers.dev/#impara-Bi1-5) contiene [Inventario periodico e permanente](https://finlearn-sfide.27financelearn.workers.dev/#inventario). Nel registro iniziale il costo LIFO è 460 € nel periodico e 340 € nel permanente. Anticipando tutti gli arrivi, entrambi danno 460 €. Il prezzo pagato dal cliente modifica i ricavi, senza cambiare il costo attribuito ai telai. Tre serie da tre prove cambiano i prezzi e il segno delle differenze.
- [Bilancio a fondo, capitolo 6](https://finlearn-sfide.27financelearn.workers.dev/#impara-Bi2-6) contiene [La riserva LIFO](https://finlearn-sfide.27financelearn.workers.dev/#riserva-lifo). Il laboratorio presenta due bilanci, quattro indici e due serie da sei prove. La base fiscale resta a LIFO, l’aliquota è ipotetica e costante, le passività differite sono non correnti e i dividendi rimangono invariati. Un caso aggiuntivo mostra cosa cambia se varia l’aliquota.

| Controllo con riserva da 23 a 58 € e aliquota al 25% | LIFO | FIFO |
| --- | ---: | ---: |
| Costo del venduto | 905,00 € | 870,00 € |
| Imposte differite di competenza dell’anno sulle scorte | 0,00 € | 8,75 € |
| Utile netto | 150,00 € | 176,25 € |
| Passività differita sulle scorte alla chiusura | 0,00 € | 14,50 € |
| Patrimonio netto alla chiusura | 900,00 € | 943,50 € |
| Rotazione delle scorte | 2,59× | 2,23× |
| Liquidità corrente | 1,80× | 1,92× |
| ROA | 7,14% | 8,23% |
| ROE | 17,65% | 20,02% |

Il patrimonio cumulato aumenta di 43,50 €. La differenza già presente all’apertura è 17,25 €. L’utile dell’anno aggiunge i restanti 26,25 €. Il confronto presuppone che la nota definisca la riserva come valore FIFO meno valore LIFO.

## Verifiche riproducibili

Dalla radice del progetto, con le dipendenze di compilazione installate in `sfide`, eseguire i comandi seguenti. Se KaTeX è disponibile a Node, il controllo dei bilanci verifica anche la sintassi delle formule.

```sh
node sfide/prepara-sito.mjs
node dev/v82/test82.mjs
node dev/v82/test-languages.mjs
node dev/v82/impara/test-percorsi.mjs
node dev/v82/impara/test-inventario.mjs
node dev/v82/impara/test-bilanci.mjs
node dev/v82/ateneo/clinica/verifica.mjs
```

Per controllare la continuità grafica, entrare in un corso nuovo con un indice lungo. La moneta con la C identifica il primo passo. Scorrendo oltre la moneta, il comando con la stessa C riporta alla posizione attiva. Ripetere dopo avere iniziato una lezione e dopo aver completato il corso. Quando tutte le attività sono finite, restano i segni di spunta e gli eventuali ripassi.

