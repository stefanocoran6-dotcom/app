# Pi1 · I conti di «Il mio primo investimento»
**Dopo la rilettura (28 dicembre 2026) comandano le lezioni.** Che cosa è cambiato rispetto a questa pagina: la crescita ipotizzata nei capitoli 1-4 è una sola, il **5% l'anno** (nella 1-2: 50 − 13 = 37 €, chiudere il debito vince di 53 €); i soldi non servono «per almeno 5 anni», ovunque; il conto sul rimandare la tassa della 2-3 è su 5.000 € al 5% per 10 anni (136,44 € di differenza); la 5-2 fa trovare gli errori di una conferma (12 quote a 27,35 e 17 a 27,41, commissione 7 €: 801,17 € invece di 797,15, cioè 4,02 di troppo); la 5-4 parla dell'app che mostra solo i titoli (sembrano mancare 43,08 €); la 7-3 confronta la prima riga della lista con quello che è successo (500 su 1.500, il 33%; metà di oggi 976 € invece di 750). `pi1.py controlla` controlla queste due pagine, non le lezioni.

Aggiornata al **28 dicembre 2026**. Un conto solo, con **soldi finti**, da fine dicembre 2025 al rendiconto del 31 dicembre 2026. Nomi, prezzi, rendimenti e offerte sono **inventati**: scrivilo nella prima schermata di ogni lezione. Vere sono le date, le regole e le tasse.

- **Come si rifà.** Lo script è `pi1.py`, accanto a questa pagina. Dalla cartella del progetto: `python3 dev/v82/nuove/officina/mappe/pi1.py` stampa ogni numero; con `controlla` in fondo rilegge questa pagina **e `Pi1.md`**, rifà ogni conto e cerca ogni cifra (riserve comprese). Deve finire con «TUTTO TORNA». Un numero nuovo si aggiunge prima lì. Se cambi un'ipotesi, cambia tutta la fila.
- **Arrotondamenti.** Al centesimo, mezzo centesimo in su, una volta sola e alla fine di ogni riga. I due prezzi medi di carico (38,38 e 38,78) sono esatti: non si arrotonda niente in mezzo.
- **Segni delle fonti**: U ufficiale, 2 due fonti indipendenti, 1 una sola. Ho letto gli estratti della ricerca, non le pagine intere.

## 1. Le ipotesi
### I tuoi soldi (Pi1-1)
| Voce | Conto | Risultato |
|---|---|---|
| Sul conto corrente, a fine dicembre 2025 | dato | 6.000 € |
| Spese già previste: assicurazione auto, dentista, vacanza | 480 + 350 + 370 = 1.200 | 1.200 € |
| Riserva: tre mesi di spese da 1.100 € | 3 × 1.100 = 3.300 | 3.300 € |
| **Da impegnare** | 6.000 − 1.200 − 3.300 = 1.500 | **1.500 €** |
| Debiti: nessuno. Risparmio: da febbraio 2026, ogni mese | dato | 200 € |
- **Il debito è un caso a parte** (Pi1-1-2): «Mettiamo che tu abbia anche un debito di 1.000 € al 9%». Allora da impegnare restano 1.500 − 1.000 = 500 €. Chiuderlo fa risparmiare 1.000 × 9% = 90 €. Un investimento al 6%, se va bene, dà 1.000 × 6% = 60 €. Tolto il 26%: 60 − 15,60 = 44,40 €. Distanza: 90 − 44,40 = 45,60 €. I 90 € valgono se il debito resterebbe intero per un anno.
- **La perdita** (Pi1-1-3): 1.500 × 30% = 450 €. Chi non vuole perdere più di 300 € ne impegna 300 ÷ 30% = 1.000 €.
- **Perché poi vendi e poi versi.** In primavera decidi un corso da 1.300 €. Da febbraio a maggio metti via 4 × 200 = 800 €, e mancano 1.300 − 800 = 500 €. Non è un imprevisto: la riserva resta intera. Da giugno a settembre metti via altri 4 × 200 = 800 €.

### Il prodotto: un ETF inventato
| Che cosa | Valore |
|---|---|
| Nome intero e codice (ISIN) | Cinciallegra Azioni Mondo UCITS ETF USD Dist · ZZ00TL4M0D14 |
| Che cosa copia | un indice inventato di azioni di tutto il mondo |
| Classe | a distribuzione: paga un dividendo l'anno, a settembre |
| Valuta del fondo, valuta in cui lo compri, mercato | dollari, euro, Borsa di Milano (9:04-17:30) |
| Costo annuo e rischio | 0,20%, più 0,02% per le operazioni del fondo. Rischio 4 su 7. Tenerlo almeno 5 anni |
- **Perché a distribuzione.** L'argomento Pi1-7 ha la voce «cedole e dividendi»: con la classe ad accumulo quella riga sarebbe zero. Con 25 quote arrivano 14 €: pochi, ma si vede la tassa.

### L'intermediario
| | **Banca Nespola** (la scegli) | **Corniolo** (un'app, estera) |
|---|---|---|
| Commissione | 0,20%, minimo 5 € a ordine | 0 € |
| Canone | 0 € | 1,50 € al mese |
| Cambio, se compri in un'altra valuta | 0,30% | 0,50% |
| Tasse | regime amministrato: calcola e versa la banca | le dichiari tu |
- Tutti i nostri ordini stanno sotto 5 ÷ 0,20% = 2.500 €: si paga sempre il minimo, 5 €. Compriamo in euro: il cambio non si paga.

### Le date (vere, anno 2026)
| Data | Che cosa | Nota |
|---|---|---|
| lun 29 dicembre 2025 | compili la domanda; contratto attivo dal 1° gennaio | così il bollo è di un anno intero |
| mer 7 → gio 8 gennaio | bonifico di prova | il 6 è festa |
| ven 9 → lun 12 gennaio | bonifico del resto | in mezzo il fine settimana |
| **lun 19 → mer 21 gennaio** | ordine → regolamento | due giorni lavorativi |
| **lun 8 → mer 10 giugno** | vendita → regolamento | il prelievo parte gio 11, arriva ven 12 |
| lun 14 → gio 24 settembre | stacco → pagamento del dividendo | |
| mer 30 settembre → gio 1° ottobre | secondo versamento | |
| **lun 5 → mer 7 ottobre** | secondo ordine → regolamento | |
| mer 30 dicembre | ultima seduta: prezzo di fine anno | la Borsa è chiusa il 24, il 25 e il 31 |
| gio 31 dicembre | bollo e rendiconto | |
- **Il giorno in cui è tuo** (Pi1-5-3), solo per gli acquisti: gio 2 aprile → mer 8 aprile, sei giorni sul calendario, perché ven 3 e lun 6 è chiuso. Riserve: mer 1° aprile → mar 7; gio 22 gennaio → lun 26. **Per il corso di ven 12 giugno** (Pi1-6-1, «A fondo»): con il bonifico normale si vende entro mar 9, con l'istantaneo entro mer 10.
- Borsa di Milano chiusa nel 2026, oltre ai fine settimana: 1/1, 3/4, 6/4, 1/5, 24/12, 25/12, 31/12. Nessun ordine e nessun regolamento ci cade.

## 2. La fila dei numeri
Ogni riga riparte dal saldo di quella sopra. La data è quella dell'evento, non del regolamento.

| Data | Evento | Conto | Contanti dopo | Quote |
|---|---|---|---|---|
| 8/1 | Bonifico di prova | dato: 100 € | 100,00 € | 0 |
| 12/1 | Il resto | 100 + 1.400 = 1.500 | 1.500,00 € | 0 |
| 19/1 | Primo pezzo: 19 quote a 38,36 € | 19 × 38,36 = 728,84; 1.500 − 728,84 = 771,16 | 771,16 € | 19 |
| 19/1 | Secondo pezzo: 19 quote a 38,40 € | 19 × 38,40 = 729,60; 771,16 − 729,60 = 41,56 | 41,56 € | 38 |
| 19/1 | Commissione | 41,56 − 5 = 36,56 | **36,56 €** | **38** |
| 8/6 | Vendi 13 quote a 41,80 € | 13 × 41,80 = 543,40; 36,56 + 543,40 = 579,96 | 579,96 € | 25 |
| 8/6 | Commissione | 579,96 − 5 = 574,96 | 574,96 € | 25 |
| 8/6 | Imposta, solo sul guadagno | 13 × (41,80 − 38,38) = 44,46; 44,46 × 26% = 11,56; 574,96 − 11,56 = 563,40 | 563,40 € | 25 |
| 11/6 | Prelievo per il corso | 563,40 − 500 = 63,40 | **63,40 €** | **25** |
| 24/9 | Dividendo di 0,56 € a quota | 25 × 0,56 = 14; 63,40 + 14 = 77,40 | 77,40 € | 25 |
| 24/9 | Imposta sul dividendo | 14 × 26% = 3,64; 77,40 − 3,64 = 73,76 | **73,76 €** | **25** |
| 1/10 | Secondo versamento | 73,76 + 800 = 873,76 | 873,76 € | 25 |
| 5/10 | Compri 20 quote a 39,28 € | 20 × 39,28 = 785,60; 873,76 − 785,60 = 88,16 | 88,16 € | 45 |
| 5/10 | Commissione | 88,16 − 5 = 83,16 | 83,16 € | 45 |
| 31/12 | Bollo: 0,20% del valore, a 41,63 € | 45 × 41,63 = 1.873,35; 1.873,35 × 0,20% = 3,75; 83,16 − 3,75 = 79,41 | **79,41 €** | **45** |

### L'ordine del 19 gennaio (Pi1-4 e Pi1-5)
- **La strada sbagliata**: 1.500 ÷ 38,40 = 39,06. 39 × 38,40 = 1.497,60; 1.497,60 + 5 = 1.502,60: mancano 2,60 €.
- **La strada giusta**: prima togli la commissione. (1.500 − 5) ÷ 38,40 = 38,93: sono **38**. 38 × 38,40 = 1.459,20; con 5 € fanno **1.464,20 €**, che la banca blocca. Avanzano 1.500 − 1.464,20 = 35,80 €.
- **Che cosa succede**: ordine con limite a 38,40 €, valido oggi. Alle 10:15 ci sono solo 19 quote a 38,36 €; la riga dopo chiede 38,42 €, sopra il tuo limite. Le altre 19 aspettano. Alle 11:32 qualcuno vende a 38,40 €.
- **Quanto spendi**: 728,84 + 729,60 = 1.458,44; 1.458,44 + 5 = **1.463,44 €**. Rispetto al previsto risparmi 1.464,20 − 1.463,44 = 0,76 €.
- **Prezzo medio di carico**: 1.458,44 ÷ 38 = **38,38 €**. È il numero su cui si conta la tassa.
- **Quanto ti è costata davvero una quota**: 1.463,44 ÷ 38 = 38,51 €. La commissione pesa 5 ÷ 1.458,44 = 0,34%.
- **La sera vedi un meno**: la Borsa chiude a 38,34 €. 38 × 38,34 = 1.456,92; 1.456,92 − 1.463,44 = −6,52 €. Di questi, 5 € sono la commissione e 1.458,44 − 1.456,92 = 1,52 € il prezzo. Conto intero: 1.456,92 + 36,56 = 1.493,48 €. Per uscire in pari contando la commissione di vendita e la tassa serve un prezzo di **38,74 €**. Senza la tassa sembrano bastare 38,65 €, ma ne arrivano 1.461,03.

### La vendita dell'8 giugno (Pi1-6)
- **La strada sbagliata**: 500 ÷ 41,80 = 11,96, quindi 12 quote. 12 × 41,80 = 501,60 € lordi. Guadagno 12 × 3,42 = 41,04; imposta 41,04 × 26% = 10,67. In mano 501,60 − 5 − 10,67 = 485,93: mancano 14,07 €.
- **Con 13**: 543,40 − 5 − 11,56 = **526,84 €**. Bastano, e avanzano 26,84 €. Uscire è costato 5 + 11,56 = 16,56 €.
- **Un'altra strada sbagliata**: il 26% su tutto l'incasso, 543,40 × 26% = 141,28 €.
- **Guadagno sulla carta e guadagno preso** (Pi1-6-2): una quota è salita di 41,80 − 38,38 = 3,42 €. Su 38: 38 × 3,42 = 129,96 €. Presi con 13: 44,46 €. Ancora sulla carta con 25: 25 × 3,42 = 85,50 €. Vendere non cambia il prezzo medio di carico: resta 38,38.

### Il secondo acquisto (5 ottobre)
- (800 − 5) ÷ 39,28 = 20,24: **20 quote**. 785,60 + 5 = 790,60. Il resto lo lasci per il bollo.
- **Nuovo prezzo medio di carico**: 25 × 38,38 = 959,50; 959,50 + 785,60 = 1.745,10; 1.745,10 ÷ 45 = **38,78 €**. Non è la media dei due prezzi: (38,38 + 39,28) ÷ 2 = 38,83.

### Il trimestre: «Il saldo è salito di 900 €» (Pi1-7-1)
| | 30 settembre | 31 dicembre |
|---|---|---|
| Quote × prezzo | 25 × 39,16 = 979 | 45 × 41,63 = 1.873,35 |
| Contanti | 73,76 € | 79,41 € |
| **Saldo** | 979 + 73,76 = **1.052,76** | 1.873,35 + 79,41 = **1.952,76** |
- 1.952,76 − 1.052,76 = **900**, preciso. Versati **800**. Guadagnati 900 − 800 = **100 €**. Da dove vengono: 25 × (41,63 − 39,16) = 61,75; 20 × (41,63 − 39,28) = 47; 61,75 + 47 − 5 − 3,75 = 100. Il confronto è tra due rendiconti **trimestrali**, non tra inizio e fine anno.

### Il rendiconto dell'anno (Pi1-7-2)
| Riga | Conto | Risultato |
|---|---|---|
| Versamenti | 1.500 + 800 = 2.300 | 2.300 € |
| Prelievi | dato | 500 € |
| Guadagno preso vendendo | 13 × 3,42 = 44,46 | 44,46 € |
| Guadagno sulla carta | 1.873,35 − 1.745,10 = 128,25 | 128,25 € |
| Dividendi lordi | 25 × 0,56 = 14 | 14,00 € |
| **Prima di costi e imposte** | 44,46 + 128,25 + 14 = 186,71 | 186,71 € |
| Commissioni | 3 × 5 = 15 | −15,00 € |
| Imposte trattenute | 11,56 + 3,64 = 15,20 | −15,20 € |
| Bollo | 1.873,35 × 0,20% = 3,75 | −3,75 € |
| **Risultato** | 186,71 − 15 − 15,20 − 3,75 = 152,76 | **152,76 €** |
| **La prova** | 1.952,76 + 500 − 2.300 = 152,76 | torna |
- **L'errore da smontare**: «ho versato 2.300 € e ne ho 1.952,76: ho perso 347,24 €». No: 500 li hai presi tu.
- **Quanto è salita la quota**: 41,63 ÷ 38,38 − 1 = 8,47%. Con il dividendo: (41,63 + 0,56) ÷ 38,38 − 1 = 9,93%. Un anno buono, inventato.
- **Non dividere** 152,76 per 2.300 o per 1.500: i soldi sono entrati in giorni diversi. In media ce n'erano 1.373,15 €: 152,76 ÷ 1.373,15 = 11,12%, più della quota, perché gli 800 € sono arrivati prima di una salita. Solo in «A fondo».
- **Costi dentro il prezzo**: il costo annuo del fondo è circa 2,69 € (stima). Nel rendiconto dei costi va; dal risultato **non** si toglie di nuovo. Costi: 15 + 2,69 = 17,69 €, più imposte e bollo a parte.
- **Che cosa è costato di più** (Pi1-7-3): la vendita di giugno, 16,56 €, più 5 € per ricomprare a ottobre. L'imposta sui 128,25 € ancora sulla carta (33,35 €) si paga solo vendendo a quel prezzo.
- **L'altra strada per il corso**: prendere i 500 € dalla riserva e rimetterli con 200 € al mese, 500 ÷ 200 = 2,5, cioè tre mesi. In quei mesi la rete è più bassa: è il prezzo di quella scelta.
- **Il conto di gennaio, riguardato**: tre ordini nel 2026. Nespola 3 × 5 = 15 €, Corniolo 12 × 1,50 = 18 €: Nespola costa ancora meno, di 3 €. Con quattro ordini l'anno, 4 × 5 = 20 €, si rovescia: ma con Corniolo le tasse le dichiari tu.

## 3. La stessa storia andata male
Tutto uguale fino al 19 gennaio. L'8 giugno il prezzo è **30,70 €**: 30,70 ÷ 38,38 − 1 = −20,01%. Inventato, ma si è già visto di peggio: nel 2008 le azioni dei Paesi ricchi persero il 40,71% in dollari (MSCI, U).

| Che cosa | Conto | Risultato |
|---|---|---|
| Vendi le stesse 13 quote | 13 × 30,70 = 399,10; 399,10 − 5 = 394,10 | **394,10 €**, ne mancano 105,90 € |
| Imposta | nessun guadagno | 0 € |
| Perdita segnata dalla banca (minusvalenza) | 13 × (38,38 − 30,70) = 99,84 | 99,84 € |
| Per avere 500 € | 16 × 30,70 − 5 = 486,20; 17 × 30,70 − 5 = 516,90 | **17 quote** invece di 13; te ne restano 38 − 17 = 21 |
| Il conto intero, dopo averne vendute 13 | 25 × 30,70 + 36,56 + 394,10 = 1.198,16 | persi 1.500 − 1.198,16 = 301,84 € |
| Per tornare a 38,38 | 38,38 ÷ 30,70 − 1 = 25,02% | −20% chiede +25% |
- **«Finché non vendo non ho perso»**: su 38 quote mancavano già 38 × 7,68 = 291,84 €, venduto o no.
- **Che cosa resta della minusvalenza**: vale fino al 31 dicembre **2030**. Al massimo fa risparmiare 99,84 × 26% = 25,96 €. Non ridà i 99,84 €.
- **Contro che cosa si usa**: se poi guadagni 150 € vendendo **azioni**, 150 − 99,84 = 50,16; 50,16 × 26% = 13,04 € invece di 39 €. Se i 150 € li guadagni con un altro **ETF**, paghi tutti i 39 €.

## 4. I documenti finti
Ogni riga è `etichetta | valore`, al massimo 38 caratteri: sta in 340 pixel. In fondo a ogni documento: «Esempio inventato».
- **D1 · Due offerte** (Pi1-2-1). Banca Nespola: `Canone | 0 €` `Commissione | 0,20%, minimo 5 €` `Cambio valuta | 0,30%` `Tasse | le fa la banca` `Autorizzata | sì, albo italiano`. Corniolo: `Canone | 1,50 € al mese` `Commissione | 0 €` `Cambio valuta | 0,50%` `Tasse | le dichiari tu` `Autorizzata | sì, da un altro Paese UE`. Conto: un ordine solo, 5 € contro 12 × 1,50 = 18 €. «Zero commissioni» costa 18 − 5 = 13 € in più.
- **D2 · Questionario** (Pi1-2-2). `Hai già comprato fondi o ETF? | No` `Sai che cos'è un ETF? | Sì` `Puoi perdere una parte? | Fino alla metà` `Quando ti servono i soldi? | Tra 5 anni` `Reddito e risparmi | dichiarati da te`. Esiti: ETF semplice `ETF azioni mondo | puoi comprarlo` · `Prodotto complesso | non appropriato`. Le prime due domande sono l'appropriatezza (compri da solo), le altre l'adeguatezza (consiglio o gestione). Per un ETF semplice comprato da solo, su tua richiesta, la banca può non chiedere niente. Se rispondi da esperto l'avviso sparisce, il rischio no. L'avviso dice «non appropriato»: «non adatto» è l'altro controllo, quello di chi ti consiglia. «Fino alla metà» è la risposta di Pi1-1-3: 1.500 × 50% = 750 €.
- **D3 · Scelta del regime** (Pi1-2-3). `Amministrato | calcola e versa la banca` `Dichiarativo | dichiari e paghi tu`. Mese per mese, con 100 € di guadagno **su un'azione**. Amministrato: `Giugno, arrivano | 74 €` `L'anno dopo | niente da scrivere`. Dichiarativo: `Giugno, arrivano | 100 €` `L'anno dopo, dichiari e paghi | 26 €`. L'imposta è 100 × 26% = 26 € in tutti e due.
- **D4 · A chi mandi i soldi** (Pi1-2-4). Due carte da confrontare. **Il registro**: `Nome | Banca Nespola` `Sito | quello scritto nell'albo` `Può | custodire titoli, eseguire ordini`. **La pagina trovata cercando su internet**: `Nome | Banca Nespola Investimenti` ✗ `Sito | una parola in più dell'albo` ✗ `Conto intestato a | Servizi Clienti Srl` ✗ `Primo versamento | 100 €` (va bene) `IBAN | LT00 9999 9000 0260 1017` (estero: **da solo non è un segnale**, scrivilo). Niente fretta e niente chat: quelle sono di Ba1-7-3. In un passo di «Capisci», il bonifico giusto nell'app: `Intestato a | te, nome e cognome` `IBAN | IT00 N999 9900 0000 0000 0260 101` `Causale | versamento sul mio conto` `Prima prova | 100 €`.
- **D5 · Quattro nomi quasi uguali** (Pi1-3-1). In testa a tutti: Cinciallegra Azioni Mondo. I primi tre sono lo stesso fondo in tre versioni. Il quarto è un altro fondo: la parola in più sta in mezzo, dove l'occhio salta.

| Il nome continua così | Codice | Prezzo a cui compri | Costo annuo | Che cosa cambia |
|---|---|---|---|---|
| **UCITS ETF USD Dist** (il tuo) | ZZ00TL4M0D14 | 38,36 € | 0,20% | — |
| UCITS ETF USD Acc | ZZ00TL4M0A17 | 44,15 € | 0,20% | non paga dividendi, li reinveste |
| UCITS ETF EUR Hedged Dist | ZZ00TL4M0H10 | 37,90 € | 0,30% | toglie quasi tutto l'effetto del dollaro |
| **Tecnologia** UCITS ETF USD Dist | ZZ00TL4T0D19 | 61,30 € | 0,35% | un settore solo |
- **D6 · KID, parte 1: che cos'è e rischio** (Pi1-3-4, come D7 e D8). `Prodotto | fondo, classe USD Dist` `Codice | ZZ00TL4M0D14` `Obiettivo | copiare un indice` `Tienilo almeno | 5 anni` `Rischio | 4 su 7` `Capitale garantito | no` `Rischio di cambio | sì, dollaro e altre`.
- **D7 · KID, parte 2: scenari**, con 10.000 €. `Stress, 1 anno | 4.350 €` `Stress, 5 anni | 3.980 €` `Sfavorevole, 1 anno | 8.240 €` `Sfavorevole, 5 anni | 10.150 €` `Moderato, 1 anno | 10.870 €` `Moderato, 5 anni | 14.690 €` `Favorevole, 1 anno | 13.900 €` `Favorevole, 5 anni | 19.250 €`. In media ogni anno: stress −56,5% e −16,8%; sfavorevole −17,6% e +0,3%; moderato +8,7% e +8,0%; favorevole +39,0% e +14,0%. Con i tuoi soldi, nel peggiore a un anno: 1.500 × 4.350 ÷ 10.000 = 652,50 €, cioè 847,50 € in meno.
- **D8 · KID, parte 3: costi e reclami**, con 10.000 €. `Entrata e uscita | 0 €` `Gestione, ogni anno | 20 €` `Operazioni del fondo | 2 €` `In tutto, 1 anno | 22 €` `In tutto, 5 anni | 129 €` `Reclami | alla società del fondo`. Su di te: 1.500 × 0,22% = 3,30 € l'anno. Non ci sono: commissione della banca, forbice, bollo, tasse.
- **D9 · Schermata d'ordine** (Pi1-4). `Azioni Mondo USD Dist | 38,35 €` (ultimo prezzo) `Codice | ZZ00TL4M0D14` `Mercato | Borsa di Milano, in euro` `Vendi a | 38,32 €` `Compri a | 38,36 €` `Quante quote | 38` `Tipo | con limite` `Prezzo limite | 38,40 €` `Valido | solo oggi` `Commissione | 5 €` `Servono al massimo | 1.464,20 €` `Contanti | 1.500,00 €`.
- **D10 · Riepilogo con tre errori** (Pi1-4-3). Volevi comprare 38 quote della classe USD Dist, a 38,40 € al massimo. Sopra, il nome: Azioni Mondo UCITS ETF EUR Hedged Dist. Poi le stesse sette righe della lista, nello stesso ordine: `Operazione | Vendita` ✗ `Codice | ZZ00TL4M0H10` ✗ `Mercato | Borsa di Milano, in euro` `Quantità | 38` `Prezzo limite | 38,04 €` ✗ `Valido | solo oggi` `Ti entrano, tolti 5 € | 1.440,52 €`. Il conto: 38 × 38,04 = 1.445,52; 1.445,52 − 5 = 1.440,52. Mai 380 al posto di 38: lo zero in più è già in Fo1-3-1.

| Errore, da solo | Che cosa succede | Numero |
|---|---|---|
| Vendita invece di acquisto | la banca lo ferma: hai 0 quote | 0 € |
| Un altro codice (la classe Hedged) | **passa**: costa meno del limite | 38 × 37,90 = 1.440,20. Per rimediare: 2 × 5 + 38 × 0,04 = 11,52 € |
| Limite a 38,04 € invece di 38,40 | **passa**, ma nessuno ti vende: chi vende chiede 38,36 €. La sera hai 0 quote | 38,40 − 38,04 = 0,36 € a quota |
- **D11 · Libro degli ordini**, lunedì 19 gennaio, 10:15. `fig('ordini', vende=[[38.44,120],[38.42,50],[38.36,19]], compra=[[38.32,40],[38.30,75],[38.28,90]], presi=19)`. Un ETF vero e molto scambiato ha di solito molte più quote per riga: dillo.
- **D12 · Conferma di esecuzione** (Pi1-5-2). `Operazione | Acquisto` `Prodotto | Azioni Mondo USD Dist` `Codice | ZZ00TL4M0D14` `Mercato | Borsa di Milano` `Data | 19/01/2026` `10:15, 19 quote a 38,36 € | 728,84 €` `11:32, 19 quote a 38,40 € | 729,60 €` `Prezzo medio | 38,38 €` `Controvalore | 1.458,44 €` `Commissione | 5,00 €` `Totale addebitato | 1.463,44 €` `Regolamento | 21/01/2026`.
- **D13 · Dossier titoli**, sera del 19 gennaio (Pi1-5-4). `Azioni Mondo USD Dist | 38 quote` `Prezzo medio di carico | 38,38 €` `Ultimo prezzo | 38,34 €` `Valore | 1.456,92 €` `Guadagno sulla carta | −1,52 €` `Contanti disponibili | 36,56 €` `Si regola il 21/01 | 1.463,44 €` `Conto in tutto | 1.493,48 €`.
- **D14 · Riepilogo di vendita** (Pi1-6). `Operazione | Vendita` `Quantità | 13 quote` `Prezzo | 41,80 €` `Controvalore | 543,40 €` `Prezzo medio di carico | 38,38 €` `Guadagno | 44,46 €` `Imposta 26% | −11,56 €` `Commissione | −5,00 €` `Ti arrivano | 526,84 €` `Regolamento | 10/06/2026`.
- **D15 · Rendiconto annuale**, 1° gennaio – 31 dicembre 2026 (Pi1-7-2). `Saldo iniziale | 0,00 €` `Versamenti | 2.300,00 €` `Prelievi | −500,00 €` `Guadagni da vendita | 44,46 €` `Variazione dei prezzi | 128,25 €` `Dividendi | 14,00 €` `Cedole | 0,00 €` `Commissioni | −15,00 €` `Imposte | −15,20 €` `Bollo | −3,75 €` `Saldo finale | 1.952,76 €` `45 quote a 41,63 € | 1.873,35 €` `Contanti | 79,41 €` `Risultato del periodo | 152,76 €`. Le cedole sono a zero: dentro ci sono azioni, non obbligazioni. Le righe tornano: 2.300 − 500 + 44,46 + 128,25 + 14 − 15 − 15,20 − 3,75 = 1.952,76.
- **Perché non possono essere veri.** I quattro codici cominciano con ZZ, che non è nessun Paese, **e** l'ultima cifra è sbagliata apposta (le giuste sarebbero 9, 2, 5 e 4): lo script lo prova. I due IBAN hanno come controllo 00, che non esiste (si va da 02 a 98), e il resto della divisione per 97 fa 24 e 13 invece di 1. In lezione: «Il codice è inventato: ZZ non è un Paese, e l'ultima cifra non torna.» Se Pi1-3-1 fa provare il controllo, il codice del prodotto giusto **non** deve passarlo.

## 5. Che cosa succede se
| Se… | Conto | Il numero |
|---|---|---|
| **Ordine a mercato in un momento agitato.** Trovi 10 quote a 38,36 €, 15 a 38,60, 13 a 39,05 | 383,60 + 579 + 507,65 = 1.470,25, in media 38,69 € l'una | 1.470,25 − 1.457,68 = **12,57 € in più** di 38 quote a 38,36 € |
| **Il limite più alto di 2 centesimi** (Pi1-4-2, con D11). A 38,42 € prendi subito tutte le 38 quote | 19 × 38,36 = 728,84; 19 × 38,42 = 729,98; 728,84 + 729,98 = 1.458,82 | 1.458,82 − 1.458,44 = **0,38 € in più** che con il limite a 38,40, e non aspetti |
| **Limite mai raggiunto.** Scrivi 37,50 €, il minimo della giornata è 37,62 € | 0 quote e 0 € di commissione. A fine anno: 38 × (41,63 − 38,38) = 123,50 | per 0,12 € a quota **resti fuori**. Se il prezzo scendeva, era un bene |
| **Eseguito in parte.** Ne passano 19, poi la giornata finisce | 728,84 + 5 = 733,84; fermi 1.500 − 733,84 = 766,16 € | un altro ordine domani: 2 × 5 = **10 €** di commissioni, 10 ÷ 1.458,44 = 0,69% |
| **Apre lontano.** Ordine a mercato nel fine settimana, lunedì apre a +5% | 38,40 × 1,05 = 40,32; 38 × 40,32 = 1.532,16; con 5 € 1.537,16 € | **mancano 37,16 €**. Con il limite a 38,40 non succede niente |
| **Ordine piccolo.** 2 quote a 38,40 € | 2 × 38,40 = 76,80; 5 ÷ 76,80 = 6,51% | commissione **6,51%** contro 0,34%: per uscire in pari serve 45,16 € (43,40 senza contare la tassa) |
| **800 € in otto ordini** invece di uno | 8 × 5 = 40 | **40 €** contro 5 € |
| **Titoli +5%, dollaro −5%** (Pi1-3-2) | 100 × 1,05 × 0,95 = 99,75 | −0,25%, cioè −3,75 € su 1.500 €. Tutti e due +5%: 100 × 1,05 × 1,05 = 110,25 € |

## 6. Regole: oggi, e dal 2027
Il Senato non ha ancora votato la legge di bilancio 2027 (28/12/2026). La storia è tutta nel 2026: le tasse non cambiano comunque.

| Regola | Oggi | Che cosa cambierebbe | Frase sicura |
|---|---|---|---|
| Guadagni e dividendi di un ETF di azioni | 26% (U) | niente di trovato nel testo della Camera | «Nel 2026 è il 26%.» |
| Bollo sugli investimenti | 0,20% l'anno sul valore (2) | niente di trovato | «Nel 2026 è lo 0,20% l'anno.» |
| Imposta sulle transazioni | non si paga comprando quote di ETF (2) | il raddoppio riguarda le azioni italiane | «Comprando un ETF non la paghi.» |
| Perdite | quell'anno e i quattro dopo, mai contro guadagni di ETF (U) | niente | «Una perdita del 2026 scade il 31 dicembre 2030.» |
| Regolamento | due giorni lavorativi (U) | uno dall'11 ottobre 2027 | «Nel 2026 due giorni. Dall'11 ottobre 2027 uno.» |

**Fonti, 28/12/2026.** Tasse, bollo, perdite, regolamento: `regole-mercati.md`, parti 1-3 e 6. · Chiusure di Borsa: U [Borsa Italiana, calendario 2026](https://www.borsaitaliana.it/borsaitaliana/calendario-e-orari-di-negoziazione/calendario-borsa-orari-di-negoziazione.htm); 2 [1° maggio](https://www.money.it/borsa-italiana-e-aperta-o-chiusa-l-1-maggio-2026), [24 e 31 dicembre](https://www.money.it/borsa-italiana-aperta-o-chiusa-24-dicembre-2026). · Giorni dei pagamenti: U [BCE](https://www.ecb.europa.eu/ecb/contacts/working-hours/html/index.en.html). · La banca controlla se nome e IBAN corrispondono, dal 9/10/2025: U [Banca d'Italia](https://www.bancaditalia.it/media/notizia/la-banca-d-italia-fornisce-informazioni-sulla-verifica-del-beneficiario-vop-per-i-bonifici-ordinari-e-istantanei/). · Il bonifico istantaneo arriva in 10 secondi e non costa più dell'ordinario: U [Banca d'Italia](https://economiapertutti.bancaditalia.it/notizie-e-rubriche/notizie/cambiano-le-regole-dei-bonifici-istantanei/). · Albo delle imprese di investimento: U [Consob](https://www.consob.it/web/area-pubblica/imprese-di-investimento1). · Azioni dei Paesi ricchi, 2008: U [MSCI](https://www.msci.com/documents/10199/149ed7bc-316e-4b4c-8ea4-43fcb5bd6523); 2022, −12,78% in euro: U [MSCI](https://www.msci.com/documents/10199/ff545d0e-0088-425b-8bd5-b0a92d02bff5).

- **Da trattare con cura: regime e ETF.** Con un intermediario **italiano** il 26% sul guadagno di un ETF è trattenuto subito anche con il regime dichiarativo (2: [art. 10-ter, testo nuovo](https://miolegale.it/testi-unici/versamenti-riscossione/art-59/); [guida al dichiarativo](https://blog.moneyviz.it/directa-regime-dichiarativo.md)). La scelta cambia le cose per azioni e perdite. Per questo D3 usa un guadagno su un'**azione**.
- **Da trattare con cura: commissioni e tassa.** Dal guadagno di un ETF le commissioni non si tolgono: finiscono tra i redditi diversi, come le perdite (2: [Diritto Bancario](https://www.dirittobancario.it/art/fia-chiuso-rimborso-parziale-di-quote-e-determinazione-della-base-imponibile/); [guida di un sito di confronto](https://qualebroker.com/blog/fiscalita/la-tassazione-in-italia-degli-etf)). Frase sicura: «La nostra banca conta il 26% sulla differenza tra i due prezzi.»
- **Non verificato: non scriverlo come fatto.** Quanti centesimi di commissione una banca aggiunge alla minusvalenza (qui 99,84 € è solo il prezzo). · Il bollo contato a giorni se il conto apre in corso d'anno: per questo il nostro parte dal 1° gennaio. · Le azioni mondiali nel 2008 **in euro**: le fonti dicono tra −35,8% e −37,4%. · Il testo ufficiale sul bonifico ordinario in un giorno lavorativo (lo dicono più banche). · Il rendiconto almeno ogni tre mesi e la conferma il giorno dopo l'ordine: regola europea 2017/565, articolo non letto. · Una norma tecnica cita ZZ tra i codici di certi derivati: perciò diciamo «non è un Paese», e sbagliamo anche l'ultima cifra.
- **Nomi.** Cinciallegra, Banca Nespola e Corniolo: mai usati nel repo prima di queste pagine, e nessuna società finanziaria con questi nomi nelle ricerche del 28/12/2026. Scartato Terraluna: richiama il crollo delle cripto Terra e Luna del 2022. Le lettere dei codici ZZ00TL… non vogliono dire niente. Prima di pubblicare, un'occhiata agli albi di Consob e Banca d'Italia.
