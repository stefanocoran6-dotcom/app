# Mercati e investimenti

L’edizione italiana ha 13 corsi e 103 capitoli in quest’area. Le 67 lezioni originali di Azioni 1 mantengono il proprio posto. Negli altri corsi il caso di apertura conserva la chiave e la domanda, preceduta ora da una spiegazione. Ciascun capitolo si chiude con una nuova lezione pratica prima della verifica.

## Come leggere una lezione

1. La scheda presenta una situazione, spiega il metodo e definisce i simboli. L’esempio mostra il calcolo completo e interpreta il risultato.
2. Una domanda concettuale verifica il ragionamento. Ogni alternativa errata ha una spiegazione specifica. Al primo errore si può chiedere un indizio e riprovare.
3. La prova numerica cambia i dati. Il lettore può riaprire la teoria, usare la calcolatrice e confrontare il proprio risultato con la soluzione dopo la conferma.
4. L’approfondimento esamina un’ipotesi o un limite. Alcune lezioni propongono anche carte da classificare, passaggi da ordinare o un grafico interattivo.
5. Il caso finale chiede una decisione in una situazione diversa.

I dati dei casi sono inventati per l’esercizio. Tassi, costi, fiscalità e clausole contrattuali seguono le ipotesi indicate nei singoli esempi.

## Riferimenti per la revisione dei contenuti

| Materia | Letture |
| --- | --- |
| Azioni | NYU Stern, [valutazione delle acquisizioni](https://pages.stern.nyu.edu/~adamodar/pdfiles/AcqValn.pdf). CFA Institute, [reddito residuo](https://www.cfainstitute.org/insights/professional-learning/refresher-readings/2026/residual-income-valuation) |
| Obbligazioni | CFA Institute, [curve spot, par e forward](https://www.cfainstitute.org/insights/professional-learning/refresher-readings/2026/the-term-structure-of-interest-rates-spot-par-and-forward-curves) e [rischio di tasso](https://www.cfainstitute.org/insights/professional-learning/refresher-readings/2026/interest-rate-risk-and-return) |
| Fondi ed ETF | SEC, [valore netto delle quote](https://www.investor.gov/introduction-investing/investing-basics/glossary/net-asset-value), [ETF](https://www.investor.gov/introduction-investing/general-resources/news-alerts/alerts-bulletins/investor-bulletins-24) e [leva giornaliera](https://www.investor.gov/introduction-investing/general-resources/news-alerts/alerts-bulletins/investor-alerts/sec) |
| Derivati | Options Industry Council, [put protettiva](https://www.optionseducation.org/strategies/all-strategies/protective-put-married-put) e [long straddle](https://www.optionseducation.org/strategies/all-strategies/long-straddle). CFA Institute, [contratti a termine e swap](https://www.cfainstitute.org/insights/professional-learning/refresher-readings/2026/pricing-and-valuation-of-forward-commitments) |
| Investimenti alternativi | CFA Institute, [materie prime](https://www.cfainstitute.org/insights/professional-learning/refresher-readings/2026/introduction-commodities-commodity-derivatives) e [capitale e credito privati](https://www.cfainstitute.org/insights/professional-learning/refresher-readings/2026/investments-in-private-capital-equity-debt) |

## Controlli dalla radice del progetto

```sh
node sfide/prepara-sito.mjs
node --check sfide/sito/ordine.js
node dev/v82/test82.mjs
node dev/v82/test-languages.mjs
```

Le chiavi delle lezioni e dei grafici dipendono dal corso e dal capitolo. Il test controlla la ricerca, la corrispondenza tra indizi e risposte, le attività, la presenza degli esempi e tutte le posizioni dei cursori, incluse le soluzioni multiple.
