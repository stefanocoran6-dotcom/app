# Fondamenta

## Che cosa riesce a fare chi parte da zero

La sequenza più graduale parte da **I miei soldi**. Prima di aprire **Modelli e dati** conviene saper distinguere una previsione da un risultato osservato e leggere una retta. Il salto più impegnativo per chi entra direttamente dal catalogo è la prima lezione di Nu2, dove compare già il confronto tra modelli.

Ho verificato la struttura dei 32 capitoli nella mappa italiana generata prima delle modifiche, letto un campione di lezioni e casi per corso e rifatto i calcoli delle quattro prove finali. Le schede iniziali in `basi.json` aggiungono un esempio e una domanda con nuovi dati per ogni corso. Nessuna scheda sostituisce le verifiche di capitolo.

| Corso | Capitoli | Lezioni incluse le prove scritte | Attività distinte dalle lezioni | Passaggi con risposta numerica nelle lezioni |
| --- | ---: | ---: | ---: | ---: |
| Ba1 · I miei soldi | 7 | 49 | 14 | 40 |
| Ba2 · Prima di investire | 8 | 40 | 16 | 24 |
| Nu1 · I conti che servono | 10 | 38 | 26 | 20 |
| Nu2 · Modelli e dati | 7 | 46 | 33 | 14 |

I conteggi derivano da `mappa().corsi`, `unitLessons`, `sezione91` e dai passi `num` di `passiAula83`. Gli esercizi di calcolo presenti nei laboratori esterni e nelle domande a scelta restano fuori dall’ultima colonna. Tutte le 173 lezioni hanno almeno un caso collegato in `casiLezione91`. Tale disponibilità non misura l’apprendimento effettivo, che richiede prove con studenti.

## Passaggi da presidiare

- **Ba1.** In `basi-1-2` la stima iniziale combina tasso, capitale e tre anni di durata. La nuova scheda isola prima un anno e distingue interessi da saldo finale. La sequenza prosegue bene con `pratica-scadenze`, dove una data può cambiare la disponibilità anche a saldo finale invariato. Un controllo utile al termine è far spiegare perché una famiglia che chiude il trimestre con 250 € può avere avuto bisogno di 150 € prima del rimborso.
- **Ba2.** In `basi-2-1` si impara a calcolare la quota posseduta. La scheda chiede di combinare variazione di prezzo e dividendo. L’esempio genera un guadagno pur con il prezzo in calo, la prova una perdita nonostante il dividendo. Il passaggio successivo da consolidare è il costo di transazione di `pratica-commissioni`. Si può chiedere quale costo cancellerebbe esattamente il guadagno dell’esempio, pari a 2 €.
- **Nu1.** La scheda riprende la crescita composta di `basi-1-3` e la percorre a ritroso fino a `pratica-sconto-tempo`. I casi `pratica-montagne` e `pratica-flussi` preparano il confronto tra rendimento della strategia e risultato del cliente. La prova finale richiede anche una radice quadrata per il versamento a metà anno. Un rinforzo utile sarebbe far identificare la durata di ogni versamento prima di impostare l’equazione.
- **Nu2.** La scheda collega `pratica-retta` al segno del residuo prima di `studio-Nu2-1` e `pratica-multipla`. Il caso `CC-Nu2` mostra perché finanziare soprattutto i negozi in difficoltà può falsare l’interpretazione della relazione tra pubblicità e vendite. La priorità successiva è il capitolo 4, con 14 lezioni. Prima di confrontare previsioni, chiederei allo studente di indicare l’ultima informazione disponibile alla data della stima e di confrontare il modello con l’ultima osservazione.

## Controlli di riferimento

I risultati sono stati ricalcolati sui dati di `dev/v82/ateneo/finali.psv`. Per le schede, la colonna centrale riporta il risultato dell’esempio seguito da quello della prova su dati nuovi.

| Corso | Scheda iniziale | Prova finale esistente |
| --- | --- | --- |
| Ba1 | 14 € e 15 € di interessi | Saldo minimo di −150 € prima del rimborso, poi 250 € |
| Ba2 | +5% e −2% sul periodo | Valori reali di 9.311,34 € e 9.048,92 €. Pareggio al 2,04% circa nel primo anno |
| Nu1 | 400 € e 500 € di capitale attuale | Con 180 € finali, strategia +8% e investitrice 0%. Con 170 €, rispettivamente +2% e circa −7,11% |
| Nu2 | Residui di +4 e −7 bici | Rendimento cumulato di circa +0,97% prima dei costi e −0,23% dopo i costi |

## Due richiami aggiunti nei capitoli

- **Nu1, capitolo 3.** Fra `pratica-flussi` e la prova finale è utile distinguere quanto tempo resta investito ciascun importo. La scheda in `ponte-basi.json` fa ricostruire il saldo finale con un versamento a metà anno e un tasso semestrale costante. Il controllo per semestri dà 1.525,10 € nell’esempio e 724,20 € nella prova.
- **Nu2, capitolo 4.** L’approfondimento `II-005.7` confronta due misure di errore partendo da scarti già dati. La nuova scheda parte invece dalle vendite giornaliere e richiede di costruire ciascuna previsione usando solo l’ultimo giorno disponibile. Gli errori assoluti medi valgono 5 e 7 bici.

## Riferimenti di metodo

- [OpenStax, Contemporary Mathematics, § 6.4](https://openstax.org/books/contemporary-mathematics/pages/6-4-compound-interest) per la capitalizzazione composta e il passaggio da fattori periodali a rendimento effettivo annuo.
- [FINRA, How Are Your Investments Doing? Returns, Explained](https://syndication.finra.org/content/how-are-your-investments-doing-returns-explained) per il rendimento comprensivo di redditi e variazione di prezzo.
- [Hyndman e Athanasopoulos, Previsione, principi e pratica, § 5.8](https://otexts.com/fppit/accuracy.html) per la distinzione tra residui e veri errori di previsione e il calcolo del MAE.
