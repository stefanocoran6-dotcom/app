# Aziende · Revisione didattica

## Cosa ho verificato

Ho confrontato la mappa dei 30 capitoli con le 30 lezioni introduttive, le 30 applicazioni e le quattro prove finali. Ho esaminato a campione approfondimenti, errori guidati e casi. I conteggi derivano da `aula83` e `corso84` nella versione italiana compilata. Ogni caso è contato una sola volta, nel corso di assegnazione. Le attività facoltative e i laboratori hanno una progressione distinta.

| Corso | Capitoli | Lezioni incluse le prove finali | Di cui approfondimenti | Casi con opzioni | Trova l’errore |
| --- | ---: | ---: | ---: | ---: | ---: |
| Bi1 · Leggere un bilancio | 10 | 38 | 17 | 39 | 6 |
| Bi2 · Bilancio a fondo | 7 | 32 | 17 | 48 | 5 |
| Fi1 · Le decisioni di un’azienda | 7 | 27 | 12 | 22 | 10 |
| Fi2 · Operazioni straordinarie | 6 | 20 | 7 | 20 | 6 |

La difficoltà cambia soprattutto quando si passa dalla decisione iniziale a un caso con più condizioni. Le quattro schede in `aziende.json` introducono una sola distinzione per volta. Chiedono di usarla in una situazione nuova, con un errore specifico per ogni scelta. Le priorità sotto indicano quali passaggi verificare ancora con principianti. Questa revisione dei materiali non misura i risultati di apprendimento degli utenti.

## Bi1 · Dalla riparazione alla cassa

Dopo Ba2, «La bici non è ancora partita» separa bene un anticipo dal ricavo. «Un prezzo, due promesse» aggiunge subito un servizio pluriennale. In «Il cliente paga fra tre mesi» servono già ammortamenti e variazioni dei crediti. La spiegazione con il macchinario arriva nel capitolo seguente. La nuova scheda parte da un lavoro completato e da un conto bancario che scende. Nella verifica successiva il verso si inverte perché si riscuotono crediti precedenti.

**Priorità alta.** Prima del metodo indiretto fare spiegare a voce dove compaiono utile, saldo del credito e incasso. Usare R-217 per distinguere una cancellazione da un pagamento e R-222 per l’anticipo. Nel quinto capitolo collegare la scelta del costo alle svalutazioni di I-032.3. Il capitolo 7 prepara la distinzione tra saldo e variazione dell’imposta differita che torna in Bi2.

## Bi2 · Prima la data, poi la quota

Bi1 è indispensabile per capire il perimetro del gruppo. «Il pezzo degli altri» e «L’utile che resta in famiglia» distinguono ricavi esterni, vendite interne e utili da rinviare. «Le biciclette rimaste in famiglia» richiede anche il cambio e l’attribuzione del risultato agli altri soci. La nuova scheda isola l’acquisto in corso d’anno e mostra perché metà anno di controllo può includere una frazione molto diversa dalla metà dell’utile.

**Priorità alta.** Il caso II-010.2 richiede in pochi passaggi il confronto fra controllo e beneficiario primario di un veicolo. Prima di introdurre le sigle chiedere chi può decidere sugli attivi e chi sopporta le perdite. Nel capitolo 6 «Due laboratori, una base comune» allena le riclassifiche dei costi di sviluppo. Per verificare l’obiettivo di costruire un modello a tre prospetti, chiedere anche di riportare le rettifiche al saldo patrimoniale di apertura, al risultato annuo e al saldo di chiusura. II-015.3 verifica la distinzione tra riserva e variazione. Il nuovo [laboratorio](https://finlearn-sfide.27financelearn.workers.dev/#riserva-lifo) estende il caso ai saldi iniziali e finali, alla fiscalità differita e agli indici. Per esercitarsi sul rendiconto finanziario resta utile spiegare perché, in questa riesposizione con base fiscale invariata, la cassa operativa non cambia. Nel metodo indiretto l’aumento di utile di 26,25 € e la maggiore imposta differita di 8,75 € compensano i 35 € in più assorbiti dalla variazione delle scorte.

## Fi1 · Da quando decorre il rendimento?

Ba2 e i primi due capitoli di Nu1 preparano il confronto fra date. «Il progetto che sembra redditizio» e l’esperimento sul costo del capitale confrontano 100 oggi con 108 fra un anno. «La cassa nascosta nel progetto» introduce contemporaneamente costo dell’impianto, scorte, recupero e vendita finale. La scheda verifica prima la durata su un solo flusso. Il secondo esercizio introduce un costo già pagato e irrecuperabile.

**Priorità alta.** I-024.2 chiede di distinguere VAN, TIR e ROIC. Prima di questa scelta far confrontare due progetti di diversa scala con lo stesso orizzonte ed esprimere il guadagno prima in euro e poi in percentuale. Usare R-231 per controllare che lo studente scelga il tasso adatto ai destinatari dei flussi. Il caso finale «Quale impianto crea più valore?» verifica anche il margine perso sulle altre linee.

## Fi2 · Dal prezzo alla soglia di pareggio

Fi1 e Az2 servono per leggere le stime del valore autonomo. «Il tasso dell’impresa senza rating» distingue tassi di mercato e costo storico. «Quanto costa un anno di ritardo?» richiede poi una probabilità di esecuzione e uno sconto nel tempo. La scheda usa valori già riportati a oggi e cerca la probabilità minima. La seconda offerta è troppo cara anche con successo certo.

**Priorità media.** Confrontare prima premio e benefici netti su un pagamento in contanti. Poi, in «Pagare Pedalta in azioni», far ricalcolare la quota dei soci esistenti dopo l’emissione. R-242 e R-243 aiutano a separare risparmi incrementali e costi certi. La prova finale «La sinergia e il prezzo della firma» consente di verificare che lo studente sappia difendere un prezzo e rivederlo quando la stima di probabilità peggiora.

## Controlli riproducibili

Le dodici espressioni delle quattro schede sono state renderizzate con KaTeX in modalità rigorosa. I risultati numerici sono stati ricalcolati separatamente e confrontati con le soluzioni e con la risposta corretta. Nel caso del VAN arrotondare soltanto in uscita.

| Corso | Esempio | Prova | Riscontro |
| --- | --- | --- | --- |
| Bi1 | −80 € | 360 € | Nei due mesi l’utile totale di 370 € meno i crediti finali di 90 € coincide con la cassa totale di 280 €. |
| Bi2 | 110 mila € | 102 mila € | Con gli 8 mila degli altri soci si ricompongono i 110 mila del gruppo nella prova. |
| Fi1 | 0 € | −100 € | Impiegando 700 € al 10% per due anni si ottengono gli stessi 847 € della commessa. |
| Fi2 | 60% | 112,5% | Il prezzo di 43 milioni supera di un milione il massimo sostenibile anche se l’integrazione riesce. |

## Riferimenti per la revisione

- [IFRS Foundation, IFRS 15](https://www.ifrs.org/issued-standards/list-of-standards/ifrs-15-revenue-from-contracts-with-customers/) per il momento in cui il ricavo matura.
- [IFRS Foundation, IFRS 10](https://www.ifrs.org/issued-standards/list-of-standards/ifrs-10-consolidated-financial-statements/) e [testo in italiano, paragrafi B88 e B94](https://eur-lex.europa.eu/legal-content/IT/ALL/?uri=CELEX%3A32012R1254) per il periodo di consolidamento e l’attribuzione del risultato.
- [OpenStax, Principles of Finance, capitolo 16](https://openstax.org/books/principles-finance/pages/16-summary) per il VAN.
- [Aswath Damodaran, Acquisition Valuation](https://pages.stern.nyu.edu/~adamodar/pdfiles/AcqValn.pdf) per il confronto tra valore autonomo, sinergie e prezzo.

## Due passaggi dentro i capitoli

In `ponte-aziende.json` due esercizi intervengono nei punti in cui un termine tecnico o un denominatore sbagliato può compromettere il resto del ragionamento.

- **Bi1, capitolo 2.** Prima del metodo indiretto, «Perché riaggiungere l’ammortamento?» confronta 350 € di flusso calcolato dall’utile con gli incassi meno i pagamenti. Nella verifica, una perdita di 80 € si accompagna a un flusso positivo di 70 €. L’ipotesi di assenza di altre rettifiche isola il costo già pagato. Si vedano [IAS 7, paragrafo 20](https://www.ifrs.org/content/dam/ifrs/publications/pdf-standards/english/2022/issued/part-a/ias-7-statement-of-cash-flows.pdf#page=9) e [IAS 16, paragrafo 62](https://www.ifrs.org/content/dam/ifrs/publications/pdf-standards/english/2022/issued/part-a/ias-16-property-plant-and-equipment.pdf#page=16).
- **Fi2, capitolo 6.** Prima del confronto tra contanti e azioni, «Quanta parte della nuova società cedi?» distingue l’aumento del numero di azioni dalla quota dei venditori. Nell’esempio 30 azioni su 120 danno il 25%. Nella verifica 40 azioni su 100 danno il 40%, mentre il numero dei titoli cresce del 66,7%. Per un esempio reale di concambio e conteggio dei titoli si veda la [relazione annuale Columbia depositata alla SEC](https://www.sec.gov/Archives/edgar/data/887343/000088734324000165/a2023annualreport.pdf#page=96). Le cifre didattiche sono ipotetiche.
