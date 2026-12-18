# Portafoglio · Revisione didattica

## Dove iniziare

Chi sa già calcolare una percentuale e leggere un rendimento può iniziare da **Po1**. La mappa richiede Ba2 e i capitoli 3–5 di Nu1. Il percorso per valutare i gestori prosegue in Mi1 e poi in Mi2, che richiama anche De1. Per costruire un mandato, Po2 richiede Po1, Ec2 e Mi1. Sa1 usa poi Po2. I corsi avanzati presuppongono questi passaggi anche quando il catalogo consente di aprirli subito.

Ho confrontato i 37 capitoli di `dev/ordine/mappa.json` con i registri `datiAula()` e `catalogo84()`. Ho esaminato a campione spiegazioni, domande, richiami e correzioni, poi ho ricalcolato le cinque prove finali. I casi sono contati in base al corso di assegnazione e possono essere richiamati anche da altre lezioni. Le schede facoltative di questa revisione sono escluse dal conteggio.

| Corso | Capitoli | Lezioni incluse le prove finali | Di cui approfondimenti | Casi con opzioni | Trova l’errore |
| --- | ---: | ---: | ---: | ---: | ---: |
| Po1 · Dai titoli al portafoglio | 7 | 22 | 7 | 32 | 6 |
| Po2 · L’allocazione di mestiere | 6 | 23 | 10 | 36 | 6 |
| Mi1 · Com’è andata, e perché | 7 | 37 | 22 | 44 | 5 |
| Mi2 · Rischio e controllo | 6 | 28 | 15 | 34 | 6 |
| Sa1 · Persone e istituzioni | 11 | 40 | 17 | 44 | 12 |

## Che cosa cambia per chi impara

- **Po1, capitolo 1.** La prima guida calcola direttamente la volatilità di due titoli incorrelati. In `aula-Po1-1` chi studia deve già distinguere varianza, covarianza e correlazione. La scheda introduttiva parte dai 24 € guadagnati su un fondo e persi sull’altro. Prima di aprire il simulatore della correlazione chiederei se un singolo mese in pareggio dimostri l’assenza di rischio. R-244 aggiunge la difficoltà dei movimenti di ampiezza diversa.
- **Po2, capitoli 1–3.** In `aula-Po2-1` la perdita di un premio futuro va sommata al calo odierno di un titolo. La scheda insegna a riportare due somme alla stessa data. Il capitolo 2 mette bene alla prova il minimo di varianza con i pesi 80/20 e 60/40. Nella versione esaminata Black–Litterman compariva soltanto nel programma. La nuova scheda di capitolo combina una stima di equilibrio con una singola previsione. Il passo successivo è confrontare più previsioni correlate, prima del caso sulla copertura del surplus di `aula-Po2-3`.
- **Mi1, capitoli 1–3.** In `aula-Mi1-1` si ricava il tasso sui flussi. La nuova prova inverte il segno del confronto fra rendimento del fondo e guadagno del cliente. Nel capitolo 2 Sharpe e Sortino hanno esempi propri, mentre Treynor compariva nel programma e nella correzione di un’opzione errata del caso I-088.9. La scheda aggiunta confronta due fondi sullo stesso mercato. Nel capitolo 3 conviene far spiegare perché la selezione calcolata sui pesi effettivi assorba già l’interazione prima di affrontare i sette approfondimenti.
- **Mi2, capitoli 2–6.** La lezione `aula-Mi2-2` passa nello stesso testo dal rango empirico alla distribuzione normale e alle simulazioni. L’esempio con 100 perdite distingue bene soglia e media dei cinque casi peggiori. La priorità è verificare questa distinzione prima di confrontare i modelli. La nuova scheda allena invece a risalire dalla perdita ammessa al ribasso necessario, prima della rivalutazione di un titolo richiamabile nel capitolo 3. In `aula-Mi2-6` il piano A perde meno del B ma supera la cassa disponibile per mezzo milione. È un buon controllo della capacità di decidere rispettando due limiti.
- **Sa1, capitoli 1, 6 e 11.** La scheda introduce i due vincoli che possono limitare una decisione, disponibilità e autorizzazione. È utile prima dei casi di scadenza anticipata in `aula-Sa1-1` e di responsabilità del consiglio in `aula-Sa1-11`. La donazione in `aula-Sa1-6` verifica la sostenibilità finanziaria. Per affrontare trust e quote riservate agli eredi servirebbe un caso distinto, con ordinamento, data e fonti giuridiche dichiarati. Il calcolo del dono sostenibile da solo lascia aperta la validità del trasferimento.

## Controlli numerici

| Corso | Esempio e prova delle nuove schede | Prova finale già presente |
| --- | --- | --- |
| Po1 | 0% e −1% | Per riportare la parte lontana al 50/50 si trasferiscono 3.750 € dalle obbligazioni alle azioni. |
| Po2 | Margini di 400 € e −400 €. Divari aggiornati di +3 e −4 punti. | Famiglia e fondo passano rispettivamente da 3,60% e 3,40% attesi a 2,40% e 2,80%. |
| Mi1 | Rendimenti concatenati di +8% e −1%. Treynor del 4% e del 6,25%. | Gli indici rendono 8% e 7%. Aggiungendo rispettivamente 1 e 2 punti si riconciliano entrambi i risultati al 9%. |
| Mi2 | Ribassi critici del 4% e del 6%. | Vendita minima di 45.045,05 €. Vendendo 50.000 € il peso scende al 19,45% e dopo il rialzo torna al 20,99%. |
| Sa1 | Tetti di 75.000 € e 80.000 €. | I massimi vincolabili scendono da 350.000 € e 425.000 € a 310.000 € e 385.000 €. |

Il controllo ha riguardato tutte le 21 formule delle sette schede con KaTeX in modalità rigorosa, i 14 risultati e le opzioni corrette. Per Black–Litterman ho rifatto il calcolo pesando le stime con l’inverso delle rispettive varianze. Per Treynor ho ricostruito ciascun rendimento dal premio per unità di beta. Resta da osservare come principianti reali affrontano le prove con dati nuovi.

## Riferimenti per chi aggiorna le schede

- [CFA Institute, Portfolio Mathematics](https://www.cfainstitute.org/insights/professional-learning/refresher-readings/2026/portfolio-mathematics) per pesi e rischio.
- [CFA Institute, Portfolio Management for Institutional Investors](https://www.cfainstitute.org/insights/professional-learning/refresher-readings/2026/portfolio-management-institutional-investors) per impegni, valore attuale e liquidità.
- [GIPS Standards for Firms](https://rpc.cfainstitute.org/sites/default/files/-/media/documents/code/gips/2020-gips-standards-firms.pdf#page=30) per la concatenazione dei rendimenti tra versamenti.
- [CFA Institute, Measuring and Managing Market Risk](https://www.cfainstitute.org/insights/professional-learning/refresher-readings/2026/measuring-managing-market-risk) per perdite, scenari e limiti.
- [Black e Litterman, Global Portfolio Optimization](https://rpc.cfainstitute.org/research/financial-analysts-journal/1992/faj-v48-n5-28) e [formulazione generale, equazione 32](https://research-api.cbs.dk/ws/portalfiles/portal/58440723/martin_Felix_J_rgensen.pdf#page=19). La scheda rappresenta un unico divario fra due rendimenti e un’unica previsione sullo stesso divario.
- [CFA Institute, Investment Model Validation](https://rpc.cfainstitute.org/sites/default/files/-/media/documents/article/rf-brief/investment-model-validation.pdf#page=28) per il rapporto di Treynor.
