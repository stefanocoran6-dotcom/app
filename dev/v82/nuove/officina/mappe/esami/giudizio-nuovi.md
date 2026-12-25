# Giudizio sui capitoli riscritti: Ba1, Ba2, Nu1, Nu2, Az1, Fo1 (50 capitoli)

Letti i testi in `livello/nuove/`. Conti rifatti con `livello/verifica.py`. Fatti normativi del 2026 e fonti: non ricontrollati sul web.

## In breve
- 47 capitoli valgono 3, uno vale 4 (Nu1-2), due valgono 2 (Nu1-9, Nu2-6). Nessuno vale 5.
- Il 3 e' vero: formula, legenda, ipotesi, controllo e caso limite ci sono quasi sempre. Il 4 manca per due motivi: la dimostrazione e' compressa in 3-5 righe dentro "A fondo", e l'esercizio a piu' domande esiste solo in Nu1-2 (quattro "Da esame", righe 1773-1994).
- In nessuno dei 50 file compaiono le parole CAPM o WACC. Il rendimento richiesto e' sempre "mettiamo il 9%". E' il buco piu' grande.
- Chi ha capito la spiegazione puo' salire subito in: Az1-5, Ba1-5, Az1-7, Az1-6, Fo1-3, Ba2-2, Ba2-6, Nu1-5, Nu1-10. La derivazione c'e' gia', manca l'esercizio e poco altro.
- Vanno bene facili: Ba1-1, Ba1-2, Ba1-3, Ba1-4, Ba2-5, Fo1-8; dentro altri capitoli, le lezioni su truffe, reclami e cassa (Ba1-7), patrimonio separato (Fo1-1 L3), minusvalenze (Az1-8 L4).

## Errori di sostanza
1. **Az1-2 L4, passo 10 e "Ricorda" (righe 550 e 605).** Dice "A 225 milioni non resta niente" e "pareggio = vendite che bastano a coprire tutti i costi". 90/40% = 225 copre solo i costi fissi prima di ammortamenti (6) e interessi (4). A 225 il risultato operativo e' -6 e quello prima delle tasse -10. Pareggio operativo: 96/0,40 = 240. Con gli interessi: 100/0,40 = 250. Correzione: chiamare 225 "pareggio prima degli ammortamenti" e dare gli altri due.
2. **Nu1-9 L2, "Quindi" (riga 107).** "Non puoi togliere tutti e due gli errori: se uno scende, l'altro sale." Vale solo a parita' di dati. Con alfa fermo al 5% e un effetto di 0,3 deviazioni standard, la potenza passa dal 44% con 25 dati al 91% con 100: il secondo errore scende dal 56% al 9% e il primo resta 5%.
3. **Nu2-1 L2 (righe 131 e 173).** "R quadro corretto sale solo se quella in piu' serve davvero." Sale quando |t| > 1. Una variabile inutile ci riesce per caso circa 32 volte su 100 (2 x (1 - 0,841)). Correzione: "sale se aggiunge piu' di quanto ci si aspetta dal caso; non e' una prova".
4. **Az1-5, i numeri di Velonda non stanno insieme.** Utile 0,75, crescita 5%, 60% ai soci: D1 = 0,75 x 1,05 x 0,60 = 0,4725, non 0,48, e il prezzo giusto e' 11,81, non 12. Con ROE 12,5% il P/B giusto e' (12,5-5)/(9-5) = 1,875, cioe' 11,25 euro, non 12. Finche' ogni lezione sta da sola non si vede; un esercizio d'esame che le unisce lo fa vedere. Serie che torna: vedi Az1-5.
5. **Az1-5 L6 (riga 1018).** "Se cambiano i debiti cambia anche il P/E" e' giusto, ma l'esempio fa credere che il P/E scenda sempre. Scende solo se il P/E senza debiti e' sotto 1/(i(1-t)) = 1/(5% x 75%) = 26,7. Con 33,3 e 60 di debiti sale a 35,6.
6. **Ba1-3 L3 (riga 428), precisazione.** Il 6% e' il confine prima dell'imposta del 17%. Netto: 0,83 x (1,5% + 0,75p) = p, da cui p = 3,3%. Il testo avverte che l'imposta non e' contata, ma la conclusione "sotto il 6% cresce piu' di loro" per chi incassa e' falsa tra 3,3% e 6%.
7. **Nu2-2, precisazione.** La correzione t x radice((1-rho)/(1+rho)) vale per una media (o un regressore costante) con errori AR(1); per una pendenza serve Newey-West.

## Az1-5, il primo a salire (livello 3)
Arriva a: Gordon-Shapiro P = D1/(r-g) dimostrato con la serie geometrica; P/E giusto = quota distribuita/(r-g); P/B giusto = (ROE-g)/(r-g); crescita dentro il prezzo g = r - D1/P; g = ROE x quota trattenuta; effetto del debito sul P/E e non su EV/EBITDA; due fasi solo con un esempio.

Che cosa aggiungere, in ordine:
1. Da un anno a sempre: P0 = (D1+P1)/(1+r), sostituire P1, poi P2..., e la condizione che il valore finale scontato vada a zero. Poi due fasi in forma chiusa: P0 = D1/(r-g1) x [1 - ((1+g1)/(1+r))^n] + Pn/(1+r)^n. Controllo: D1 0,48, g1 10% per 5 anni, poi 5%, r 9%: 2,24 + 11,99 = 14,23 euro. Modello H come scorciatoia: 0,436 x (1,05 + 2,5 x 5%)/4% = 12,82, qui sotto i 14,23: H descrive una crescita che scende piano in 5 anni, non un gradino.
2. Da dove viene r: CAPM r = rf + beta x premio. Per avere 9%: 4,2% + 0,96 x 5% (numeri inventati). Beta dalla regressione, beta senza debiti 0,96/(1 + 0,75 x 0,25) = 0,81, WACC.
3. Tre strade, stesso valore: dividendi, flussi di cassa (ai soci e all'impresa), reddito residuo. Dimostrare l'uguaglianza con il conto del patrimonio B1 = B0 + u1 - D1.
4. PVGO: P = u1/r + valore della crescita. La crescita vale solo se ROE > r. Sensibilita': dP/dr = -D1/(r-g)^2; un punto di r sposta il prezzo di circa 3 euro.
5. Esercizio a 6 domande e domande da orale con prove datate: Shiller 1981, Campbell-Shiller 1988, Fama-French 1992, Liu-Nissim-Thomas 2002.

Serie di Velonda coerente con quasi tutti i numeri di oggi (azioni 20 milioni, r 9%, g 5%, debiti 80 al 5%, cassa 20 che non rende, tasse 25%). Cambia solo l'utile atteso, da 0,7875 a 0,78 (ROE atteso 13%):
- D1 = 0,78 - 5% x 6 = 0,48; ai soci va il 61,5%; P = 0,48/4% = 12.
- P/B = (13-5)/(9-5) = 2, cioe' 12. P/E atteso 15,4.
- Reddito residuo: 0,78 - 9% x 6 = 0,24; 6 + 0,24/4% = 12.
- Risultato operativo atteso 24,8; dopo le tasse 18,6; investimenti netti 5% x 180 = 9; flusso all'impresa 9,6. Costo del debito netto 4/60 = 6,67%. WACC = 0,8 x 9% + 0,2 x 6,67% x 0,75 = 8,2%. Valore 9,6/3,2% = 300; meno 60 = 240; diviso 20 = 12.
- PVGO: 12 - 0,78/9% = 12 - 8,67 = 3,33, il 28% del prezzo.
- Griglia: r 8/9/10% e g 4/5/6% -> 12, 16, 24 / 9,60, 12, 16 / 8, 9,60, 12.

Esercizio pronto: (1) ricava D1 e g dai fondamentali; (2) prezzo con i dividendi; (3) stesso prezzo con il reddito residuo; (4) stesso prezzo con i flussi e il WACC; (5) quanta parte del prezzo e' crescita, e che cosa succede se il ROE scende al 9%; (6) il mercato chiede 15 euro: quale g ci mette dentro? 9% - 0,48/15 = 5,8%. E' credibile?

## Az1, gli altri
- **Az1-1 · 3.** Quota minima di comando, diluizione, media lognormale solo enunciata. Manca: costi di agenzia (Jensen-Meckling 1976) e benefici del controllo; sottoprezzo delle IPO (Rock 1986); premio per il rischio azionario (Mehra-Prescott 1985); dimostrazione di e^(s2T/2); esercizio su controllo e diluizione.
- **Az1-2 · 3.** Leva operativa M/(M-F) dimostrata. Errore 1. Manca: tre pareggi; leva combinata; riclassificazione e raccordo utile-cassa; valore del cliente scontato m s/(1+r-s); esercizio su un conto economico.
- **Az1-3 · 3.** Entrata libera, HHI e variazione 2 s1 s2. Manca: Cournot e Bertrand; legame Lerner = HHI/elasticita' dimostrato; persistenza degli utili con prove; beta delle cicliche come regressione; esercizio su una fusione.
- **Az1-4 · 3.** DuPont, ROE = r + (r-i)D/P. Manca: la stessa formula con le tasse; DuPont a 5; ROIC contro WACC ed EVA (Velonda: 18,6 - 8,2% x 180 = 3,84); quanto dura il vantaggio; esercizio.
- **Az1-6 · 3, vicino al 4.** Implementation shortfall dimostrato (L5). Manca: esercizio su un libro ordini; Glosten-Milgrom 1985 (gia' in Fo1-3) e Kyle 1985; Roll 1984; forbice quotata, effettiva, realizzata; Almgren-Chriss a voce.
- **Az1-7 · 3, vicino al 4.** Dividendo irrilevante, riacquisto, TERP e diritto dimostrati. Manca: Miller-Modigliani 1961 con ipotesi e passaggi; tasse e giorno di stacco (Elton-Gruber 1970); riacquisto a debito e utile per azione; Lintner 1956, segnali, Jensen 1986; OPA dal lato di chi compra (Grossman-Hart 1980). Esercizio unico: dividendo, riacquisto, aumento.
- **Az1-8 · 3.** Rendimento con dividendi e cambio, TWR. Manca: indice con divisore; Sharpe, Treynor, alfa di Jensen, tracking error; Brinson; effetto indice (Shleifer 1986); esercizio.
- **Az1-9 · 3.** Prezzo di richiamo, decadimento L(L-1)s2/2. Manca: rendimento e rischio con leva dimostrati; prezzo di richiamo per chi e' corto; limiti all'arbitraggio (Shleifer-Vishny 1997); esercizio. L3 ripete Fo1-7 L1.
- **Az1-10 · 3, il piu' ricco di prove.** Grossman-Stiglitz semplificato, aritmetica di Sharpe 1991, Bonferroni. Manca: ipotesi congiunta e test (autocorrelazione, variance ratio di Lo-MacKinlay 1988); event study svolto; alfa a piu' fattori; bolle e finanza comportamentale (Shiller 1981, De Bondt-Thaler 1985); domande da orale.

## Nu1
- **Nu1-1 · 3.** Valore attuale, tasso effettivo, e^j. Manca: regimi e scindibilita'; tassi equivalenti; forza d'interesse; Fisher; esercizio.
- **Nu1-2 · 4, il modello.** Rendite, ammortamenti, TIR dimostrati, con 4 "Da esame" e domande caso. Per il 5: unicita' del TIR; VAN contro TIR; rendite frazionate e continue; nuda proprieta'; orale.
- **Nu1-3 · 3.** Media geometrica = media - s2/2, TWR, TIR. Manca: dimostrazione con Jensen e Taylor; Modified Dietz; TIR multipli; esercizio.
- **Nu1-4 · 3.** Media come minimi quadrati, n-1. Manca: non distorsione di n-1 per intero; curtosi; variabili continue; Chebyshev; esercizio.
- **Nu1-5 · 3, sale subito.** Varianza di due titoli, limite -1/(n-1), correlazione parziale. Manca: pesi di minima varianza con derivata; n titoli in matrici e limite = covarianza media; test su rho; esercizio.
- **Nu1-6 · 3.** Bayes, Kelly. Manca: probabilita' condizionata e totale in simboli; utilita' attesa, equivalente certo, Arrow-Pratt; esercizio.
- **Nu1-7 · 3.** Binomiale, code spesse, errore Monte Carlo. Manca: normale e tavole; lognormale; moto browniano simulato; VaR parametrico; esercizio.
- **Nu1-8 · 3.** Errore standard e intervallo. Manca: t di Student; teorema centrale con ipotesi; proporzione e numerosita'; proprieta' degli stimatori; bootstrap; esercizio.
- **Nu1-9 · 2.** Scoperte false 36%, due errori a parole. Errore 2. Manca: un test svolto in tutti i passi; statistica t a una e due medie; valore p calcolato; potenza; chi quadro e F. E' il capitolo di statistica piu' lontano dall'esame.
- **Nu1-10 · 3, sale subito.** b = cov/var, R2 = rho2. Manca: ipotesi e Gauss-Markov; errore standard e t di b; intervallo di previsione; beta come regressione. L3 (Nora, TWR e TIR) e' fuori tema.

## Nu2
- **Nu2-1 · 3.** Variabile omessa, R2 corretto. Errore 3. Manca: minimi quadrati in matrici; t e F sui coefficienti; Fama-French a 3 fattori; dummy; lettura di un output.
- **Nu2-2 · 3.** VIF, (1+rho)/(1-rho), F. Manca: White e Newey-West con formula; Breusch-Pagan e Durbin-Watson svolti; GLS; endogeneita' e strumenti; esercizio.
- **Nu2-3 · 3.** Logit, soglia dai costi, leva h. Manca: massima verosimiglianza; effetti marginali; ROC e AUC con numeri; Altman 1968; esercizio.
- **Nu2-4 · 3.** AR(1), radice unitaria, ARCH(1). Manca: ACF e ARMA; ADF con valori critici; GARCH(1,1) con varianza di lungo periodo e previsione; cointegrazione; esercizio.
- **Nu2-5 · 3, appena.** Distorsione e varianza, k-medie. Manca: ridge e lasso; alberi e foreste; componenti principali; cross-validation con numeri; Gu-Kelly-Xiu 2020.
- **Nu2-6 · 2.** Precisione, richiamo, F1, tf-idf. In triennale va bene. Manca: dati mancanti; punteggio di un testo svolto (Loughran-McDonald 2011); intervallo per la precisione; esercizio.
- **Nu2-7 · 3.** Bonferroni, anni necessari (2s/a)2. Manca: errore standard dello Sharpe e Sharpe corretto per le prove; Benjamini-Hochberg; Harvey-Liu-Zhu 2016; prova a finestre mobili; esercizio.

## Fo1
- **Fo1-1 · 3.** Quota d'ingresso che non diluisce, numero effettivo 1/somma w2. Manca: varianza con correlazione; corsa ai rimborsi (Chen-Goldstein-Jiang 2010) e swing pricing calcolato; quadro OICVM/FIA; esercizio. L3 va bene cosi'.
- **Fo1-2 · 3.** Aritmetica della gestione attiva. Manca: alfa con regressione e t; Fama-French 2010 e Berk-Green 2004; active share; Carhart 1997; esercizio. L1 ripete Az1-10 L2.
- **Fo1-3 · 3, vicino al 4.** Forbice alla Glosten-Milgrom, fascia di arbitraggio, rinvio fiscale. Manca: creazione e rimborso svolti con paniere e copertura; nome degli autori e forma generale; prove sui premi (Petajisto 2017, marzo 2020); esercizio.
- **Fo1-4 · 3.** Costo annuo k = a + (e+u)/n, incentivo. Manca: commissione di performance e high-water mark (assente in tutto Fo1) come opzione; costo come TIR; agenzia; prove (Gil-Bazo-Ruiz-Verdu' 2009); esercizio.
- **Fo1-5 · 3.** R = r + c + rc, rischio dal VaR del regolamento. Manca: parita' coperta dei tassi dimostrata; copertura ottima; Fama 1984; VaR storico, parametrico, ES e backtest; tracking error; esercizio.
- **Fo1-6 · 3.** Contributo al rischio, ribilanciare con soldi nuovi. Manca: Eulero; portafoglio tangente e risk parity; Perold-Sharpe 1988; esercizio.
- **Fo1-7 · 3.** Decadimento della leva con i logaritmi, rendimento dello sconto. Manca: prova con Ito e costo del finanziamento; leva ottima (m-r)/s2; Lee-Shleifer-Thaler 1991; TVPI, TIR, PME; esercizio.
- **Fo1-8 · 3, va bene cosi'.** Intervallo ottimo tra ordini con derivata. Se si sale: PAC contro tutto subito; rimando a Baumol-Tobin.

## Ba1
- **Ba1-1 · 3, va bene cosi'.** Fisher va ripreso in Nu1-1.
- **Ba1-2 · 3, va bene cosi'.** Non si chiede all'universita'.
- **Ba1-3 · 3, va bene cosi'.** Precisazione 6. Se si sale: incidenza con le elasticita'.
- **Ba1-4 · 3, va bene cosi'.** Contiene gia' Baumol-Tobin e Diamond-Dybvig in piccolo, senza i nomi: aggiungerli e rimandare a macro e banche.
- **Ba1-5 · 3, sale subito.** Rata, debito residuo, durata, tasso con rischio dimostrati. Manca: esercizio unico (piano, estinzione, TAEG); tassi a termine; razionamento del credito (Stiglitz-Weiss 1981).
- **Ba1-6 · 3.** Costo d'uso, pareggio affitto-acquisto. Manca: VAN affitto contro acquisto con leva; costo d'uso con tasse (Poterba 1984); surroga come opzione; esercizio.
- **Ba1-7 · 3.** Premio massimo con utilita' logaritmica dimostrato. L1 e L2 possono salire: utilita' attesa, Arrow-Pratt, Mossin 1968, selezione avversa (Akerlof 1970, Rothschild-Stiglitz 1976), esercizio. Il resto va bene cosi'.

## Ba2
- **Ba2-1 · 3.** max(V-D,0), rischio che sparisce. Manca: modello a un fattore con beta diversi; Merton 1974; esercizio.
- **Ba2-2 · 3, sale subito.** Pavimento del rischio s radice(rho), scenario brutto. Manca: frontiera e minima varianza; critica di Samuelson 1963; VaR ed ES; esercizio.
- **Ba2-3 · 3.** Media armonica, costo dell'attesa. Manca: PAC contro tutto subito (Constantinides 1979); Jensen con n prezzi; costante contro compra e tieni; esercizio.
- **Ba2-4 · 3.** Cascata con Bayes, avversione alle perdite. Manca: teoria del prospetto completa (1979, 1992); Bikhchandani-Hirshleifer-Welch 1992 per nome; confronto con l'utilita' attesa; effetto sui prezzi; esercizio.
- **Ba2-5 · 3, va in gran parte bene.** Se si sale: condizione di Aaron 1966, ciclo di vita, rendita con tavole di mortalita'.
- **Ba2-6 · 3, sale subito.** Leva, ciclo di cassa, scomposizione del rendimento. Manca: leva con tasse; rendiconto completo; indici e DuPont; esercizio su un bilancio intero.
- **Ba2-7 · 3.** Attese sull'Euribor, Bayes sulla recessione. Manca: premio a termine e tassi a termine; parita' dei tassi e dei poteri d'acquisto; Taylor 1993, IS-LM; Kuttner 2001; esercizio.
- **Ba2-8 · 3.** d1 = d0(1+r)/(1+g) - s, spread = pL. Manca: avanzo che stabilizza (r-g)d/(1+g); probabilita' cumulata e CDS; equilibri multipli (Calvo 1988); Okun e Phillips; esercizio.

## Che cosa funziona e va tenuto
- Prima il caso piccolo, poi la formula, con legenda, ipotesi "vale se", controllo e caso limite.
- Ogni risposta sbagliata rifa' il conto di chi sbaglia.
- Termini universitari e inglesi, fonti datate, regole italiane.
- Velonda come azienda unica.
- Nu1-2: stessa soluzione per due strade, errori riconosciuti, esercizi con numeri nuovi.
- Modelli veri gia' dentro la parte facile: Baumol-Tobin, Diamond-Dybvig, Merton, Glosten-Milgrom, Grossman-Stiglitz.

## Difetti che si ripetono
1. Nessun esercizio a piu' domande fuori da Nu1-2. "Quella difficile" e' una sola domanda a scelta.
2. Dimostrazioni compresse in 3-5 righe e chiuse in "A fondo" (Az1-7 L1, Fo1-7 L1).
3. Il rendimento richiesto cade dal cielo (Az1-5 riga 1112: "Il 6 lo sceglie lei").
4. Modelli usati senza nome (Ba1-4, Ba2-4, Fo1-3) o nominati senza conto (ROC, White, ADF, GARCH in Nu2).
5. Poche prove con data, tranne Az1-10 e Fo1-2; quasi mai due modelli a confronto.
6. Ripetizioni allo stesso livello: leva giornaliera (Az1-9 L3, Fo1-7 L1), gestione attiva (Az1-10 L2, Fo1-2 L1), costi annui (Ba1-7 L4, Ba2-2 L4, Fo1-4), rata (Ba1-5, Ba1-6), TWR/TIR (Nu1-3, Nu1-10, Az1-8). La seconda volta deve salire.
7. Nu1-6..10 e Nu2 sono molto piu' corti di Nu1-1..5, e sono gli argomenti piu' chiesti all'esame.

## Da riusare
- Nu1-2 righe 1773-1994 e 1995-2158: formato dell'esercizio e delle domande caso, per tutti.
- Nu1-2 righe 308 e 1255: serie geometrica e rendita crescente, per le due fasi di Az1-5.
- Az1-5 righe 673, 844, 1018, 1214, 1387, 1568: sei derivazioni, da unire in un esercizio solo.
- Az1-10 L5 (Cicli Sasso: 1 x 12 = 12; 0,60/5% = 12): secondo esercizio di Az1-5.
- Ba2-6 righe 155 e 527, Az1-4 riga 288: leva, DuPont e scomposizione del rendimento.
- Az1-7 righe 476, 649, 976: esercizio su riacquisto, aumento e OPA.
- Az1-6 riga 776: esercizio sul costo di un ordine.
- Fo1-3 riga 126: Glosten-Milgrom per Az1-6.
- Nu1-10 riga 65, Nu2-1 riga 69: beta e CAPM.
- Ba2-2 riga 350, Ba2-1 riga 489, Nu1-5 riga 184, Fo1-6 riga 145: portafoglio.
- Ba2-1 riga 321: Merton. Ba1-7 riga 142: utilita' attesa. Ba2-8 righe 293 e 471, Ba2-7 riga 130, Ba1-5 righe 731 e 918: tassi e credito. Fo1-5 riga 305: VaR.
