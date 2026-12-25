# Giudizio sui sedici corsi di mercati, portafoglio e rischio (25 dicembre 2026)

Scala: 0 assente, 1 a parole, 2 formula usata, 3 formula con ipotesi e limiti, 4 dimostrata più esercizio d'esame, 5 con confronto critico, prove datate, orale.

Capitoli per livello: 1: 1, 2: 69, 3: 52. Media 2.4. Nessuno arriva a 4.

Media per corso: Az2 2.6, Az3 2.2, Ob1 2.5, Ob2 2.6, Ob3 2.7, Fo2 2.2, De1 2.2, De2 2.2, De3 2.4, Al1 2.3, Al2 2.8, Po1 2.0, Po2 2.5, Mi1 2.7, Mi2 2.5, Sa1 2.2

## Da dove cominciare
1. Po1-2 e Po1-3: frontiera con Lagrange, tangente, CAPM dimostrato e prove.
2. De2-1, De2-2, De2-3: albero, Black e Scholes, sensibilità.
3. Az2-2, Az2-3, Az2-6, Az2-7: Gordon, Modigliani-Miller, flussi, valore finale.
4. Ob1-2, Ob1-4, Ob1-6, Ob3-2: prezzo, duration, forward, immunizzazione.
5. Mi1-2, Mi1-4, Mi2-2: misure, fattori, VaR.
6. Ob2-6 e Ob2-7: Merton e CDS.

## Az2

### Az2-1 · livello 2
Arriva a: somma delle parti, costi centrali una volta sola, tetto con sinergie
- Manca: P0 come valore attuale di tutti i dividendi, ricavato per sostituzione da P0=(D1+P1)/(1+r)
- Manca: VAN delle sinergie con calendario e costi di integrazione, e chi se le prende (prezzo massimo e premio)
- Manca: Prezzo e valore: tre forme di efficienza (Fama 1970) e paradosso di Grossman-Stiglitz 1980
- Manca: Esercizio: somma delle parti a 4 rami, debito netto, holding, prezzo per azione, sensibilità

### Az2-2 · livello 2
Arriva a: P=D1/(r−g), rendimento implicito, primo dividendo ritardato
- Manca: Dimostrazione con la serie geometrica: perché serve g<r, e il limite di P1 scontato che va a zero
- Manca: g=b·ROE dimostrata, e quando crescere non aggiunge valore
- Manca: Sensibilità ΔP/P≈Δg/(r−g), con la tabella r contro g
- Manca: Esercizio a più domande: r dal CAPM, g da ROE, prezzo, P/E, rendimento implicito, commento

### Az2-3 · livello 3
Arriva a: beta OLS dalla condizione sui residui, formula di Hamada, WACC e VAN
- Manca: Modigliani-Miller I e II, senza e con imposte, dimostrate con l'arbitraggio; da lì Hamada e WACC=rU(1−T·D/V)
- Manca: Beta del debito e ipotesi di Hamada (debito costante e senza rischio) contro Miles-Ezzell (leva costante)
- Manca: Errore standard del beta, correzione di Blume, scelta di indice e finestra
- Manca: Premio di mercato: storico, implicito, da indagine, con la fonte e la data
- Manca: Esercizio: togliere la leva ai concorrenti, rimetterla, WACC, VAN
- ERRORE: «Il progetto supera la soglia?»: la formula di Hamada usata vuole un debito senza rischio, ma il debito costa il 6% contro un tasso sicuro del 3%. Senza imposte il WACC deve restare quello senza leva: 3%+1×5%=8%, quindi VAN=108/1,08−100=0. La lezione trova 9% e −0,92 e dice «Rifiutare». Correzione coerente: beta del debito (6−3)/5=0,6, beta azioni 1+(1−0,6)×0,5=1,2, kE=9%, WACC=2/3×9%+1/3×6%=8%. Nel caso svolto con T=20%: beta azioni 1+0,8×0,5×0,4=1,16, kE=8,8%, WACC=7,467%, VAN=108,5/1,07467−100=+0,96 e non +0,22.

### Az2-4 · livello 2
Arriva a: cannibalizzazione dei ricavi, crediti=vendite×giorni/365
- Manca: Tre prospetti previsti e raccordati, con la cassa che chiude
- Manca: Fabbisogno di finanziamento esterno (AFN) e crescita sostenibile g=ROE·b, dimostrate
- Manca: Previsione di margini, investimenti e circolante per leve, con convergenza verso il settore
- Manca: Esercizio: 5 anni da ricavi a FCFF, con controllo dello stato patrimoniale

### Az2-5 · livello 3
Arriva a: due fasi, crescita implicita, valore delle opportunità di crescita
- Manca: Formula a due fasi e H-model ricavate, non solo usate
- Manca: P0=E1/r+PVGO dimostrata, con ROE=r ⇒ PVGO=0
- Manca: Irrilevanza dei dividendi (Miller-Modigliani 1961), poi imposte, segnale (Lintner 1956), agenzia
- Manca: Esercizio a tre fasi con calcolo del rendimento implicito per tentativi

### Az2-6 · livello 3
Arriva a: FCFF, FCFE=FCFF−I(1−t)+ΔD, due fasi
- Manca: Le quattro strade per FCFF (EBIT, EBITDA, utile netto, cassa operativa) che danno lo stesso numero
- Manca: Prova che FCFF/WACC e FCFE/kE coincidono solo con pesi coerenti; circolarità dei pesi
- Manca: Valore attuale rettificato (APV) come terzo metodo
- Manca: Sconto a metà anno, leasing, stock option, cassa in eccesso
- Manca: Esercizio: bilancio dato, FCFF e FCFE di 5 anni, prezzo per azione

### Az2-7 · livello 2
Arriva a: sensibilità del valore finale, uscita a multiplo
- Manca: TV=NOPAT(1−g/ROIC)/(WACC−g) dimostrata; con ROIC=WACC la crescita non vale niente
- Manca: Multiplo implicito nel valore finale e tasso implicito nel multiplo
- Manca: Quota del valore finale sul totale e tabella WACC×g completa
- Manca: Regola: g non sopra la crescita nominale dell'economia, con dati e data

### Az2-8 · livello 3
Arriva a: regressione P/E, PEG, mediana EV/EBITDA, utili a sorpresa
- Manca: P/E, P/B, P/S, EV/EBITDA giustificati, tutti ricavati da Gordon
- Manca: Media armonica contro media e mediana: perché; utili passati e previsti, normalizzati
- Manca: Deriva dopo gli utili: Ball-Brown 1968, Bernard-Thomas 1989; prove contro e costi
- Manca: Esercizio: scegliere i comparabili, correggere, difendere un intervallo

### Az2-9 · livello 3
Arriva a: V=B+Σ utile residuo, P/B giustificato, persistenza ω, equivalenza con i dividendi in un caso
- Manca: Dimostrazione generale: con B1=B0+E1−D1 l'utile residuo e i dividendi danno lo stesso valore
- Manca: EVA e MVA: prova che la somma degli EVA scontati è il VAN
- Manca: Formula con ω ricavata e legata a Ohlson 1995
- Manca: Esercizio di 4-5 anni con ROE che scende verso r

### Az2-10 · livello 2
Arriva a: valore di liquidazione, attivo netto di una holding
- Manca: Metodo patrimoniale semplice e complesso con rettifiche e imposte latenti
- Manca: Metodo misto con avviamento: rendita limitata e illimitata, formule ricavate (lo chiede l'esame italiano)
- Manca: Sconto delle holding: cause e prove con data
- Manca: Esercizio completo di perizia

### Az2-11 · livello 3
Arriva a: CAPM ampliato, costruzione a somma del tasso, multipli di transazioni
- Manca: Sconto di minoranza=1−1/(1+premio di controllo), ricavato; perché gli sconti si moltiplicano (1−a)(1−b)
- Manca: Sconto di liquidità: studi su azioni vincolate e modello con put (Chaffe 1993), con limiti
- Manca: Metodo degli utili in eccesso e principi italiani di valutazione (PIV)
- Manca: Critica ai premi per dimensione dopo Banz 1981

### Az2-12 · livello 3
Arriva a: prova finale FCFF/WACC più multipli, con conti
- Manca: DCF a più fasi al posto della rendita costante
- Manca: Grafico a barre degli intervalli per metodo e raccordo delle differenze
- Manca: Scenari con probabilità e tabella di sensibilità
- Manca: Prova d'esame a 8-10 domande dal bilancio al prezzo
- ERRORE: Prova finale: flusso di 6 «costante per sempre», ma ogni anno investimenti 3 contro ammortamenti 2 e circolante +0,5: 1,5 milioni investiti in più senza alcuna crescita. A crescita zero il flusso a regime è 7,5: (7,5/0,08−15)/6=13,125 €, non 10 €. In alternativa si dichiara la crescita: 1,5/7,5=20% reinvestito; con rendimento dei nuovi investimenti 8% g=1,6% e 6/(0,08−0,016)=93,75, di nuovo 13,125 €.

## Az3

### Az3-1 · livello 2
Arriva a: rendimento reale totale
- Manca: Premio azionario con dati di lungo periodo e data; enigma di Mehra-Prescott 1985
- Manca: Scomposizione del rendimento: dividendi, crescita, riacquisti, cambio di P/E, ricavata
- Manca: Azioni e inflazione: teoria di Fisher e prove (Fama-Schwert 1977)

### Az3-2 · livello 2
Arriva a: tracking error del campione, pesi dell'indice
- Manca: Tracking error previsto √(w'Σw) sui pesi attivi, dimostrato
- Manca: Indici a prezzo, a capitalizzazione, a pesi uguali: divisore dopo un frazionamento, con esercizio
- Manca: Campionamento stratificato contro ottimizzazione; costo del ribilanciamento

### Az3-3 · livello 2
Arriva a: allocazione per settori, punteggi; il resto è a parole
- Manca: Ipotesi di efficienza e come si verifica: autocorrelazione, studio di eventi con rendimenti anomali (manca la formula)
- Manca: Fama-French 1993 e 2015, Carhart 1997: costruzione dei fattori HML, SMB, momentum
- Manca: Prove con data: Banz 1981, Jegadeesh-Titman 1993, McLean-Pontiff 2016; spiegazione per rischio e per comportamento
- Manca: Coppie di titoli: cointegrazione e tempo di dimezzamento
- Manca: Esercizio: studio di evento con t-test

### Az3-4 · livello 2
Arriva a: quota attiva, capacità della strategia
- Manca: Legge fondamentale IR=IC√N dimostrata, con le ipotesi
- Manca: Portafoglio attivo ottimo: Treynor-Black 1973, peso ∝ α/σ²(ε), dimostrato
- Manca: Rischio attivo scomposto in fattori e titolo
- Manca: Quota attiva: Cremers-Petajisto 2009 e la critica di Frazzini-Friedman-Pomorski 2016

### Az3-5 · livello 3
Arriva a: information ratio, allocazione e selezione su tre mandati
- Manca: Attribuzione con termine di interazione e somma riconciliata
- Manca: Significatività: t=IR√T, anni necessari
- Manca: Domande da orale sulla scelta dell'indice

## Ob1

### Ob1-1 · livello 2
Arriva a: cedola, rimborso, clausole
- Manca: Va quasi bene così: è il capitolo d'ingresso
- Manca: Convenzioni ACT/ACT e 30/360, con un rateo calcolato in due modi

### Ob1-2 · livello 2
Arriva a: zero coupon, rateo, prezzo per confronto
- Manca: Prezzo con cedole in formula chiusa, dalla rendita
- Manca: Prova che il prezzo scende e curva al salire del tasso; sopra, sotto, alla pari
- Manca: Cedole semestrali e prezzo tra due date
- Manca: Esercizio: prezzo, corso secco, tel quel, dopo sei mesi

### Ob1-3 · livello 2
Arriva a: rendimento a scadenza
- Manca: Rendimento su più anni risolto per tentativi (interpolazione o Newton)
- Manca: Prova che lo si ottiene solo reinvestendo le cedole allo stesso tasso
- Manca: Rendimento realizzato con tasso di reinvestimento diverso e vendita anticipata
- Manca: Esercizio con confronto di due titoli e imposte

### Ob1-4 · livello 3
Arriva a: ΔP/P≈−D·Δy+½C·Δy²
- Manca: Derivata dP/dy: da Macaulay a modificata, passo per passo
- Manca: Correzione della convessità con Taylor e misura dell'errore
- Manca: Duration di un portafoglio come media pesata: prova e ipotesi
- Manca: Spiegare la duration prima della prima domanda che la usa
- Manca: Esercizio: duration di Macaulay da tabella dei flussi, poi copertura

### Ob1-5 · livello 2
Arriva a: perdita attesa=PD×LGD
- Manca: spread≈PD·LGD ricavato in neutralità al rischio, a uno e più anni
- Manca: Matrici di transizione e tassi storici di insolvenza, con fonte e data
- Manca: PD reale e PD implicita: perché sono diverse
- Manca: Esercizio: PD cumulata dai prezzi

### Ob1-6 · livello 3
Arriva a: tassi spot, forward, alla pari
- Manca: Forward dimostrato con tabella di arbitraggio
- Manca: Estrazione della curva (bootstrap) a tre e più anni
- Manca: Prova con dati delle teorie della curva (rimando a Ob2-5)
- Manca: Tassi composti e continui, passaggio tra i due

### Ob1-7 · livello 3
Arriva a: margine della cedola variabile, base 360
- Manca: Prova che un titolo variabile torna alla pari a ogni cedola
- Manca: Piano a rata costante; BTP indicizzati con coefficiente
- Manca: Rendimento peggiore tra richiamo e scadenza, con esercizio

### Ob1-8 · livello 2
Arriva a: denaro-lettera, pronti contro termine, mercato primario
- Manca: Quasi bene così: è istituzionale
- Manca: Asta BOT (competitiva) e BTP (marginale) con un esempio di riparto
- Manca: Pronti contro termine con scarto di garanzia, conto intero

### Ob1-9 · livello 3
Arriva a: tranche, vita media, CMO, DSCR
- Manca: Rimborso anticipato: SMM, CPR, PSA con tabella di un mese
- Manca: Convessità negativa mostrata con tre prezzi
- Manca: Correlazione tra insolvenze e perdita della tranche senior; crisi del 2008 con dati
- Manca: Esercizio: cascata dei pagamenti con perdite

### Ob1-10 · livello 3
Arriva a: caso con rendimento 6,13%, corretto
- Manca: Aggiungere duration, scenario di tassi e PD allo stesso caso
- Manca: Prova d'esame a più domande con le tre obbligazioni

## Ob2

### Ob2-1 · livello 2
Arriva a: perché un tasso solo non basta
- Manca: Prezzo con la curva e arbitraggio per ricostruzione (stripping), con tabella
- Manca: Rendimento a scadenza come media pesata degli spot, dimostrato in approssimazione
- Manca: Discesa lungo la curva e rendimento se i forward si avverano: prova

### Ob2-2 · livello 3
Arriva a: calibrazione di un albero, Monte Carlo
- Manca: Albero lognormale u=d·e^(2σ√Δt), tre periodi, calibrato su tre prezzi
- Manca: Prezzi di stato (Arrow-Debreu) e induzione in avanti
- Manca: Confronto Ho-Lee, Black-Derman-Toy, Vasicek 1977, CIR 1985: ipotesi e difetti
- Manca: Media quadratica con ritorno e formula dello zero coupon di Vasicek

### Ob2-3 · livello 3
Arriva a: P(richiamabile)=P(libera)−opzione, OAS, duration effettive
- Manca: Albero a tre passi con decisione di richiamo in ogni nodo
- Manca: Prova che la convessità diventa negativa, con numeri
- Manca: Duration per punti della curva: la somma dà quella effettiva
- Manca: Esercizio: richiamabile e rimborsabile sullo stesso albero, OAS per tentativi

### Ob2-4 · livello 2
Arriva a: corridoio sui tassi, valore di conversione
- Manca: Variabile con tetto=variabile−caplet: prova e prezzo sull'albero
- Manca: Convertibile: valore minimo, premio, prezzo su albero con richiamo
- Manca: Convertibile come obbligazione più opzione e diluizione
- Manca: Esercizio completo sulla convertibile

### Ob2-5 · livello 3
Arriva a: swap OIS telescopico, estrazione della curva, teorie
- Manca: Aspettative, liquidità, segmentazione: verifiche di Fama-Bliss 1987 e Campbell-Shiller 1991
- Manca: Tre fattori livello, pendenza, curvatura: Litterman-Scheinkman 1991
- Manca: Nelson-Siegel 1987 e Svensson: significato dei parametri
- Manca: Esercizio: verificare la teoria delle aspettative con una regressione

### Ob2-6 · livello 3
Arriva a: matrice di transizione, prezzo con q e recupero
- Manca: Merton 1974: azione come call, debito come attivo meno put, spread ricavato, con esercizio
- Manca: Forma ridotta: s≈λ(1−R), dimostrata; confronto critico tra i due modelli
- Manca: Aggiustamento per il credito su più anni in tabella
- Manca: Distanza dal fallimento; KMV; rating (Altman 1968)

### Ob2-7 · livello 2
Arriva a: pagamento iniziale, differenza con l'obbligazione
- Manca: Premio equo del CDS da probabilità di sopravvivenza: due gambe, tabella
- Manca: Pagamento iniziale≈(spread−cedola)·duration, ricavato
- Manca: Estrazione della probabilità di insolvenza da più scadenze
- Manca: Base CDS-obbligazione: arbitraggio e perché non si chiude (2008-2009)

### Ob2-8 · livello 3
Arriva a: albero della richiamabile, conti giusti
- Manca: Aggiungere OAS, duration effettiva e convessità del caso
- Manca: Prova a più domande con volatilità cambiata

## Ob3

### Ob3-1 · livello 3
Arriva a: leva, scala delle scadenze
- Manca: Rendimento atteso scomposto: cedola, discesa sulla curva, tassi, spread, perdite, cambio, con esercizio
- Manca: Leva: rP=rA+(D/E)(rA−rD) dimostrata, e duration del capitale
- Manca: Correlazione azioni-obbligazioni: prove con data (2022)

### Ob3-2 · livello 2
Arriva a: duration e peso del titolo lungo
- Manca: Immunizzazione di Redington 1952: tre condizioni dimostrate con Taylor
- Manca: Più impegni: convessità dell'attivo maggiore, dispersione minima (M²)
- Manca: Copertura esatta dei flussi (dedicazione) come programma lineare
- Manca: Immunizzazione condizionata con soglia e margine
- Manca: Esercizio: due titoli per un impegno, poi scossa e ribilanciamento

### Ob3-3 · livello 2
Arriva a: duration per punti della curva
- Manca: Copia per fattori: duration, punti, spread, qualità, con tracking error
- Manca: Perché la copia intera non si può fare: numero di titoli e liquidità
- Manca: Esercizio di costruzione per celle

### Ob3-4 · livello 3
Arriva a: forward realizzato, farfalla
- Manca: Rendimento da cedola e discesa in formula, con prova che è nullo se i forward si avverano
- Manca: Barbell contro bullet: convessità in più pagata in rendimento
- Manca: Farfalla a importo nullo e duration nulla: sistema da risolvere
- Manca: Esercizio con tre scenari di curva

### Ob3-5 · livello 3
Arriva a: Z-spread meno opzione=OAS
- Manca: Rendimento in eccesso≈s·t−D·Δs−PD·LGD, ricavato, con esercizio
- Manca: Duration per spread (DTS, Ben Dor e altri 2007)
- Manca: Perdita di portafoglio: Vasicek 1987 e correlazione
- Manca: Spread e rischio di insolvenza: enigma dello spread

### Ob3-6 · livello 3
Arriva a: contratti per la copertura, prova −502,18 € giusta
- Manca: Titolo più conveniente da consegnare e fattore di conversione
- Manca: Scomposizione del risultato e tracking error del mandato

## Fo2

### Fo2-1 · livello 3
Arriva a: arbitraggio di creazione e rimborso
- Manca: Banda di non arbitraggio dimostrata (c'è già in fo1_3)
- Manca: Marzo 2020: sconti sugli ETF obbligazionari, con dati e fonte
- Manca: Critica: prezzo dell'ETF o valore dei titoli, quale è più vero

### Fo2-2 · livello 2
Arriva a: scarto fiscale dall'indice
- Manca: Differenza media (TD) e volatilità dello scarto (TE), due formule diverse sulla stessa serie
- Manca: Scomposizione: costo, imposte, prestito titoli, campionamento, liquidità
- Manca: Replica sintetica con swap: flussi e rischio di controparte (limite UCITS 10%)
- Manca: ETF a leva: dipendenza dal percorso, prova con due giorni

### Fo2-3 · livello 2
Arriva a: spread effettivo
- Manca: Costo totale sull'orizzonte: spread diviso anni più costo annuo, con tempo di pareggio
- Manca: Scostamento di esecuzione (Perold 1988) con conti
- Manca: Confronto ETF contro fondo su 1, 5, 20 anni

### Fo2-4 · livello 2
Arriva a: uso operativo per un gestore
- Manca: Va quasi bene così
- Manca: ETF contro future: costo di riporto e tabella di pareggio

### Fo2-5 · livello 2
Arriva a: pareggio dei costi, chi fa che cosa
- Manca: Va bene così: è istituzionale
- Manca: Prova dell'aritmetica della gestione attiva (Sharpe 1991) e dati SPIVA con data

## De1

### De1-1 · livello 2
Arriva a: copertura parziale con un forward
- Manca: Risultato a scadenza in formula, compratore e venditore
- Manca: Grafico del risultato con e senza copertura

### De1-2 · livello 2
Arriva a: margini e regolamento giornaliero
- Manca: Prova che future e forward hanno lo stesso prezzo con tassi noti (Cox-Ingersoll-Ross 1981)
- Manca: Esercizio: tabella di una settimana con richiamo di margine

### De1-3 · livello 2
Arriva a: put protettiva
- Manca: Risultati a scadenza con max(S−K,0), quattro posizioni
- Manca: Limiti di prezzo di call e put, dimostrati per arbitraggio
- Manca: Da che cosa dipende il premio: tabella dei segni

### De1-4 · livello 3
Arriva a: tasso swap come media dei forward
- Manca: S=(1−Dn)/ΣD dimostrato con la gamba variabile alla pari
- Manca: Vantaggio comparato: esercizio classico e sua critica

### De1-5 · livello 2
Arriva a: costo di riporto
- Manca: F=S·(1+r)^T con tabella di arbitraggio nei due versi
- Manca: Dividendi, costi di magazzino, rendimento di comodità, tassi continui
- Manca: Valore del forward dopo la firma, ricavato
- Manca: Banda con costi e tassi diversi per prendere e dare a prestito

### De1-6 · livello 2
Arriva a: parità a parole, delta a un passo
- Manca: Parità put-call dimostrata con due portafogli
- Manca: Replica a un passo: Δ e B ricavati, poi q che ne esce
- Manca: Perché la probabilità vera non entra: spiegazione e prova
- Manca: Esercizio: arbitraggio quando la parità non vale

### De1-7 · livello 2
Arriva a: protezione contro un fallimento
- Manca: Va quasi bene così: il conto pieno sta in Ob2-7
- Manca: Rimando esplicito e un esempio di flussi

### De1-8 · livello 2
Arriva a: rischio di base
- Manca: Rapporto di copertura h=ρσS/σF dimostrato con la derivata
- Manca: Efficacia R²=ρ² e numero di contratti
- Manca: Esercizio con la regressione di dieci variazioni

### De1-9 · livello 3
Arriva a: caso Velonda, conti giusti
- Manca: Aggiungere la copertura a varianza minima e un'alternativa con opzioni
- Manca: Prova a più domande con scenario avverso

## De2

### De2-1 · livello 2
Arriva a: albero a un passo, delta, q dato
- Manca: q=(R−d)/(u−d) ricavata dalla replica; condizione d<R<u
- Manca: u=e^(σ√Δt) giustificata; albero a 2-3 passi, riempito nodo per nodo
- Manca: Esercizio anticipato della put americana; prova che la call senza dividendi non si esercita prima
- Manca: Convergenza a Black e Scholes, con tabella
- Manca: Prezzi con dividendi

### De2-2 · livello 2
Arriva a: C=S·N(d1)−K·e^(−rT)·N(d2) con N(d1), N(d2) dati; d1 e d2 mai scritti
- Manca: Scrivere d1 e d2: il testo nuovo c'è già in de2_2.py e basta montarlo
- Manca: Derivazione: moto browniano geometrico, lemma di Itô, copertura continua, equazione di Black-Scholes
- Manca: Valore atteso neutrale al rischio della lognormale: conto che porta a N(d1) e N(d2)
- Manca: Ipotesi e che cosa cade; dividendi e cambi (Merton 1973, Garman-Kohlhagen 1983)
- Manca: Esercizio: prezzo, parità, delta, confronto con albero

### De2-3 · livello 2
Arriva a: approssimazione delta-gamma
- Manca: Le cinque sensibilità in formula, con prova di delta=N(d1) e vega
- Manca: Relazione tra theta, delta e gamma dall'equazione di Black-Scholes
- Manca: Copertura di delta, gamma e vega: sistema con due opzioni
- Manca: Guadagno giornaliero di una posizione coperta: ½Γ(ΔS²−σ²S²Δt)

### De2-4 · livello 2
Arriva a: volatilità implicita con Newton e vega
- Manca: Sorriso e pendenza dopo il 1987: fatti e spiegazioni (salti, volatilità casuale, domanda di protezione)
- Manca: Indice VIX: come si costruisce
- Manca: Modelli a confronto: volatilità locale (Dupire 1994), Heston 1993
- Manca: Volatilità storica, EWMA, GARCH contro implicita: prove

### De2-5 · livello 2
Arriva a: caplet con pesi già dati
- Manca: Black 1976 con d1 e d2 scritti e ricavati
- Manca: Parità cap−floor=swap, dimostrata
- Manca: Opzione su swap: rendita come numerario
- Manca: Tassi negativi: Bachelier e modello spostato

### De2-6 · livello 3
Arriva a: FRA, future su titoli, swap valutari e azionari
- Manca: Tabelle di arbitraggio per ognuno
- Manca: Parità coperta dei tassi e scarto dopo il 2008 (Du-Tepper-Verdelhan 2018)
- Manca: Titolo più conveniente da consegnare, con conto

### De2-7 · livello 2
Arriva a: V=N(S−K)ΣδD
- Manca: Due strade: differenza di titoli e somma di FRA, stesso valore
- Manca: Curva di sconto OIS e curva di previsione separate
- Manca: Valore di uno swap tra due date, col rateo
- Manca: Esercizio: swap valutario dopo un anno

### De2-8 · livello 3
Arriva a: Black alla pari, errore di replica
- Manca: Replica con ribilanciamento su più passi in tabella
- Manca: Effetto di volatilità sbagliata e di costi
- Manca: Prova a più domande: prezzo, sensibilità, copertura, risultato

## De3

### De3-1 · livello 3
Arriva a: call coperta, delta, calendario, sorriso
- Manca: Tabella dei risultati, pareggio, massimo e minimo per ogni strategia
- Manca: Put protettiva=call+cassa dalla parità
- Manca: Prove sul premio delle call vendute (indice BXM), con data

### De3-2 · livello 2
Arriva a: straddle, spread rialzista
- Manca: Spread ribassista, farfalla, strangle, collar, box, con risultati in formula
- Manca: Farfalla e prezzi di stato (Breeden-Litzenberger 1978)
- Manca: Scelta della strategia da direzione e volatilità: matrice
- Manca: Esercizio: disegnare, pareggio, delta e theta iniziali

### De3-3 · livello 2
Arriva a: N=V(D*−D)/Ds
- Manca: Formula ricavata dal valore di un punto base
- Manca: Future: fattore di conversione, titolo più conveniente, rapporto di copertura
- Manca: Errore da spostamenti non paralleli, con numeri

### De3-4 · livello 2
Arriva a: formula dei contratti già data
- Manca: N=(β*−β)V/(F·m) dimostrata; caso β*=0 rende il tasso sicuro
- Manca: Swap azionario e opzioni sull'indice per lo stesso scopo
- Manca: Esercizio: ex post, beta effettivo ottenuto

### De3-5 · livello 3
Arriva a: copertura del cambio a varianza minima
- Manca: Rapporto minimo dimostrato con la derivata
- Manca: Rendimento coperto=(1+rl)(F/S)−1 e parità coperta
- Manca: Scommessa sui tassi: Fama 1984, crolli (Brunnermeier-Nagel-Pedersen 2008)
- Manca: Quanto coprire: Black 1989, Campbell-Serfaty-Viceira 2010

### De3-6 · livello 2
Arriva a: varianza, VIX
- Manca: Risultato di uno swap di varianza e nozionale vega: formula ed esempio
- Manca: Valore a metà vita
- Manca: Replica con opzioni pesate 1/K², idea della prova
- Manca: Premio della varianza: Carr-Wu 2009

### De3-7 · livello 3
Arriva a: tre casi con conti
- Manca: Confronto di due strumenti per cliente, con costo e rischio residuo
- Manca: Prova d'esame a più domande

## Al1

### Al1-1 · livello 2
Arriva a: rendimento da affitto (cap rate)
- Manca: Leva sul rendimento, con conto; il resto sta in Al2-1
- Manca: Valore=reddito/cap rate con le ipotesi scritte

### Al1-2 · livello 2
Arriva a: contango, taglio del bosco
- Manca: Rendimento di un future=pronti+rinnovo+garanzia (è già in Al2-4)
- Manca: Forma della curva e rendimento di comodità
- Manca: Taglio ottimo del bosco: regola di Faustmann

### Al1-3 · livello 2
Arriva a: DSCR
- Manca: Debito massimo dal DSCR, ricavato
- Manca: Finanza di progetto: flussi, riserve, prova di stress
- Manca: Esercizio: laboratorio MP-007.4

### Al1-4 · livello 3
Arriva a: leva, debito senior e subordinato, correzione della serie
- Manca: LBO semplice con IRR (ponte verso Al2-6)
- Manca: Prestito privato: perdita attesa e rendimento netto

### Al1-5 · livello 2
Arriva a: esposizione lorda e netta
- Manca: Commissioni 2 e 20 su due anni
- Manca: Rendimenti storici corretti per i fondi spariti, con data

### Al1-6 · livello 2
Arriva a: cripto e attività digitali
- Manca: Va bene così: all'esame è marginale
- Manca: Solo se si vuole: peso in portafoglio e volatilità

### Al1-7 · livello 3
Arriva a: soglia, massimo precedente, σE=σP√((1+ρ)/(1−ρ))
- Manca: La formula della volatilità corretta va dimostrata: Var(p)=(1−ρ)²σ²/(1−ρ²), da Geltner
- Manca: Cascata con recupero del gestore (catch-up), europea e americana, a quattro livelli
- Manca: Commissione come opzione call: incentivi (Goetzmann-Ingersoll-Ross 2003)

### Al1-8 · livello 2
Arriva a: DPI, RVPI, TVPI
- Manca: IRR con più flussi, caso con due soluzioni, MIRR
- Manca: Equivalente di mercato (PME, Kaplan-Schoar 2005), con conto
- Manca: Curva a J su dieci anni; IRR gonfiato dalle linee di credito
- Manca: Prove: Harris-Jenkinson-Kaplan 2014

### Al1-9 · livello 3
Arriva a: caso da 103.110 €, giusto
- Manca: Aggiungere peso ottimo con volatilità corretta
- Manca: Prova con stress di liquidità

## Al2

### Al2-1 · livello 3
Arriva a: cap rate, flussi a due anni, perizie e vendite ripetute
- Manca: cap rate=r−g dimostrato, con le ipotesi
- Manca: DCF a più anni con mutuo: VAN e IRR prima e dopo la leva
- Manca: Regressione edonica con interpretazione
- Manca: Metodi del costo e del confronto con correzioni
- Manca: Esercizio completo di stima

### Al2-2 · livello 3
Arriva a: NAV, FFO e AFFO, multipli
- Manca: Dall'utile netto a FFO e AFFO, partendo dal bilancio
- Manca: ΔNAV/NAV≈−(attivo/NAV)·Δc/c, dimostrata
- Manca: Premio e sconto sul NAV: prove
- Manca: SIIQ italiane: regole con data

### Al2-3 · livello 2
Arriva a: preferenza max(P; quota), prima e dopo l'aumento
- Manca: Metodo del venture capital: valore di uscita, multiplo, diluizione
- Manca: Tabella dei soci su tre aumenti, con clausole antidiluizione
- Manca: Preferenza partecipante, semplice, con tetto: grafico dei risultati come opzioni
- Manca: Tasso richiesto e probabilità di fallimento
- Manca: Il titolo promette l'acquisizione a debito: qui manca, sta in Al2-6

### Al2-4 · livello 3
Arriva a: rendimento di un future scomposto, swap su merci
- Manca: F=(S+U)e^((r−y)T) dimostrata, con y come residuo
- Manca: Teorie: Keynes 1930, Kaldor 1939, Working 1949
- Manca: Prove: Gorton-Rouwenhorst 2006 e la critica di Erb-Harvey 2006
- Manca: Modelli a uno e due fattori (Schwartz 1997), a parole

### Al2-5 · livello 3
Arriva a: scomposizione con beta nei ribassi, fusione, volatilità con fondo
- Manca: Fusioni: probabilità implicita e rendimento annuo; Mitchell-Pulvino 2001 (put corta)
- Manca: Arbitraggio su convertibili: delta, gamma e cedola, con conto
- Manca: Modello a sette fattori di Fung-Hsieh 2004
- Manca: Distorsioni degli indici: sopravvivenza e inserimento tardivo, con stime
- Manca: Rischio di finanziamento: LTCM 1998, agosto 2007

### Al2-6 · livello 3
Arriva a: multiplo di uscita richiesto, prezzo massimo
- Manca: LBO a cinque anni: piano del debito e rimborso con la cassa
- Manca: Guadagno scomposto: EBITDA, multiplo, debito, termine misto
- Manca: IRR=MOIC^(1/n)−1, tabella ingresso contro uscita
- Manca: Prove: Kaplan-Strömberg 2009

## Po1

### Po1-1 · livello 2
Arriva a: σ di due titoli con termine incrociato
- Manca: Varianza a n titoli w'Σw; con n grande resta la covarianza media, dimostrato
- Manca: Condizione ρ<σ1/σ2 perché aggiungere un titolo riduca il rischio: prova con la derivata
- Manca: Casi ρ=1, 0, −1 sul grafico
- Manca: Esercizio a tre titoli con matrice

### Po1-2 · livello 2
Arriva a: pendenza (μ−rf)/σ, indice di Sharpe
- Manca: Frontiera di Markowitz 1952 con i moltiplicatori di Lagrange, a due e poi n titoli
- Manca: Portafoglio tangente w∝Σ⁻¹(μ−rf) e di minima varianza Σ⁻¹1, dimostrati
- Manca: Separazione di Tobin 1958
- Manca: Utilità E−½Aσ² e y*=(μ−rf)/(Aσ²), dimostrata
- Manca: Esercizio: due titoli e uno sicuro, dall'inizio alla scelta

### Po1-3 · livello 3
Arriva a: CAPM, β=ρσi/σm, rette CAL, CML, SML
- Manca: Ipotesi elencate e dimostrazione: ogni titolo dà lo stesso premio per rischio marginale
- Manca: Zero beta (Black 1972), CAPM con consumo a parole
- Manca: Prove: Black-Jensen-Scholes 1972, Fama-MacBeth 1973, Fama-French 1992; critica di Roll 1977
- Manca: Regressione: errore standard, test su alfa e beta, R²
- Manca: Esercizio: CAPM, alfa, posizione sulla SML e costo del capitale
- ERRORE: «Il beta dai dati»: l'esempio usa β=0,3×20/10, ma la volatilità del 20% del titolo non è scritta nel testo. Il conto (0,6) è giusto, il dato va aggiunto.

### Po1-4 · livello 1
Arriva a: perdita sopportabile per differenza; capacità e disponibilità a parole
- Manca: Utilità attesa, premio per il rischio di Arrow-Pratt ½Aσ², equivalente certo: dimostrati
- Manca: CARA e CRRA; stimare A con una lotteria
- Manca: Sicurezza prima (Roy 1952) e probabilità di restare sotto
- Manca: La parte sul questionario va bene facile

### Po1-5 · livello 2
Arriva a: quota di rischio con due fondi incorrelati
- Manca: Scomposizione di Eulero: wi(Σw)i/σ, somma=σ, dimostrata
- Manca: Parità di rischio con correlazione: sistema e soluzione
- Manca: Critica: serve la leva (Asness-Frazzini-Pedersen 2012)

### Po1-6 · livello 2
Arriva a: scambio X=V(w−w*), costo
- Manca: Strategie di Perold-Sharpe 1988: ferma, costante, con soglia (CPPI), con grafico concavo e convesso
- Manca: Fascia ottima con costi
- Manca: Simulazione a più periodi: calendario contro soglia
- Manca: Premio da ribilanciamento: quanto è vero

### Po1-7 · livello 2
Arriva a: piano a due date, quota europea
- Manca: Caso d'esame: dati, frontiera, tangente, A di Nora, pesi
- Manca: Obiettivi con probabilità di riuscita
- Manca: Stress e sensibilità dei pesi agli errori

## Po2

### Po2-1 · livello 3
Arriva a: capitale umano, beta di portafoglio, pesi mondiali
- Manca: Capitale umano nel modello di Merton 1969: quota sul totale, dimostrata (Bodie-Merton-Samuelson 1992)
- Manca: Rendimenti attesi: metodi a confronto (storico, blocchi, implicito)
- Manca: Preferenza per il proprio paese: French-Poterba 1991

### Po2-2 · livello 3
Arriva a: minima varianza di due fondi incorrelati, Monte Carlo
- Manca: Rendimenti impliciti Π=λΣw e Black-Litterman 1992, con un esempio a due classi
- Manca: Errori di stima: Michaud 1989, Ledoit-Wolf 2004
- Manca: Un su N contro ottimo: DeMiguel-Garlappi-Uppal 2009
- Manca: Formula con correlazione e poi matrice

### Po2-3 · livello 3
Arriva a: duration dell'attivo richiesta L·DL/A
- Manca: Derivazione dalla variazione del surplus
- Manca: Frontiera del surplus (Sharpe-Tint 1990)
- Manca: Convessità, inflazione e volatilità del rapporto di copertura
- Manca: Esercizio con future o swap per chiudere il divario

### Po2-4 · livello 2
Arriva a: costo con imposte e fasce, guadagno di uno spostamento
- Manca: Perdite da compensare: valore del rinvio in formula
- Manca: Scelta tattica: test di Treynor-Mazuy 1966 e Henriksson-Merton 1981
- Manca: Vincoli: costo misurato con il moltiplicatore

### Po2-5 · livello 2
Arriva a: limite di liquidità, illiquidi con richiami
- Manca: Modello di Takahashi-Alexander 2002 su dieci anni
- Manca: Correzione delle serie e effetto sull'ottimo
- Manca: Premio di illiquidità: Pástor-Stambaugh 2003, Franzoni e altri 2012
- Manca: Stress: calo delle azioni e peso degli illiquidi

### Po2-6 · livello 2
Arriva a: rendimento massimo con vincoli lineari
- Manca: Problema scritto come programma lineare o quadratico, con moltiplicatori
- Manca: Rischio dentro l'obiettivo, non solo nei vincoli
- Manca: Scenario di tassi e azioni insieme per il fondo pensione

## Mi1

### Mi1-1 · livello 3
Arriva a: TWR e MWR a due anni
- Manca: Prova che TWR non dipende dai versamenti
- Manca: Metodo di Dietz modificato ricavato come approssimazione
- Manca: MWR con più flussi; quando ha più soluzioni
- Manca: Esercizio: quattro date, tre misure, commento

### Mi1-2 · livello 2
Arriva a: Sharpe e Sortino, senza serie
- Manca: Conto intero da 12 rendimenti, con annualizzazione √12 e ipotesi
- Manca: Treynor, alfa di Jensen, M² dimostrata, information ratio: quando usare quale
- Manca: Errore standard dello Sharpe (Lo 2002)
- Manca: Come si gonfia: vendere opzioni (Goetzmann e altri 2007)
- Manca: Esercizio: classifiche diverse sugli stessi fondi

### Mi1-3 · livello 3
Arriva a: Brinson con interazione, attribuzione del rischio e delle obbligazioni
- Manca: Prova algebrica che gli effetti sommano a RP−RB
- Manca: Brinson-Hood-Beebower 1986 contro Brinson-Fachler 1985: quale errore evita
- Manca: Collegare più periodi (Carino)
- Manca: Esercizio a quattro settori e con cambio

### Mi1-4 · livello 3
Arriva a: APT a due fattori, regressione fattoriale
- Manca: Derivazione di Ross 1976 con ipotesi
- Manca: Fama-French 3 e 5, Carhart: costruzione e interpretazione
- Manca: Verifiche: Fama-MacBeth in due passi, test GRS 1989
- Manca: Troppi fattori: Harvey-Liu-Zhu 2016, soglia t=3
- Manca: Esercizio con uscita di una regressione

### Mi1-5 · livello 3
Arriva a: IR≈IC·TC·√N, detta due volte
- Manca: Dimostrazione di Grinold 1989 e di Clarke-de Silva-Thorley 2002
- Manca: SR²=SRB²+IR² e rischio attivo ottimo, dimostrati
- Manca: Quando le scommesse non sono indipendenti: numero effettivo

### Mi1-6 · livello 2
Arriva a: 5 falsi positivi su 100, costi, beta delle posizioni
- Manca: t dell'alfa e anni necessari T≥(2σ/α)² (c'è già in nu2_7)
- Manca: Tasso di falsi positivi: Barras-Scaillet-Wermers 2010; Fama-French 2010
- Manca: Persistenza: Carhart 1997; dati SPIVA con data
- Manca: Equilibrio di Berk-Green 2004

### Mi1-7 · livello 3
Arriva a: sequenza di effetti, GIPS, attribuzione finale
- Manca: Aggiungere alfa, IR e t ai due fondi
- Manca: Discesa massima e prelievo: formula
- Manca: GIPS: va bene così

## Mi2

### Mi2-1 · livello 2
Arriva a: limiti aggregati, capitale necessario
- Manca: Va bene come cornice
- Manca: Misura coerente (Artzner e altri 1999): quattro proprietà
- Manca: RORAC e capitale economico; Basilea in sintesi con data

### Mi2-2 · livello 3
Arriva a: VaR storico, parametrico, simulato; perdita attesa nella coda
- Manca: VaR di portafoglio z√(w'Σw)V e radice del tempo, dimostrati con ipotesi
- Manca: ES normale=σφ(z)/(1−α), ricavata
- Manca: Controesempio: il VaR non è subadditivo
- Manca: Verifica a posteriori: Kupiec 1995, semaforo di Basilea
- Manca: VaR con opzioni: delta-gamma; volatilità EWMA e GARCH

### Mi2-3 · livello 2
Arriva a: perdita P·D·Δy, stress inverso
- Manca: Scenari storici completi: 2008, 2020, 2022, con fonti
- Manca: Scenario condizionato: gli altri fattori con β=ΣabΣbb⁻¹
- Manca: Stress con convessità e opzioni

### Mi2-4 · livello 2
Arriva a: effetto di una posizione sul rischio totale
- Manca: VaR marginale, componente, incrementale, dimostrati
- Manca: Posizione che minimizza il rischio: derivata e copertura
- Manca: Ripartire il limite tra gestori con correlazione

### Mi2-5 · livello 3
Arriva a: scostamento di esecuzione, scelta della sede
- Manca: Scomposizione in ritardo, impatto, occasione persa: tabella (c'è nel laboratorio PM-007.7-B)
- Manca: Da dove viene lo spread: Roll 1984, Glosten-Milgrom 1985, Kyle 1985, con una prova
- Manca: Esecuzione ottima di Almgren-Chriss 2000
- Manca: Impatto a radice quadrata, con dati

### Mi2-6 · livello 3
Arriva a: risultato con copertura, limite 45/0,999 giusto
- Manca: VaR, ES e verifica a posteriori nello stesso caso
- Manca: VaR corretto per la liquidità
- Manca: Confronto della copertura con future e con opzioni

## Sa1

### Sa1-1 · livello 2
Arriva a: patrimonio mese per mese, costi del consulente
- Manca: Va bene così: è pratica professionale
- Manca: Se si vuole: curva di Lorenz e Gini con la fonte già citata

### Sa1-2 · livello 2
Arriva a: prelievi a tassi diversi
- Manca: Rendita a n anni e prelievo massimo, ricavati
- Manca: Ordine dei rendimenti: due sequenze con la stessa media
- Manca: Regola del 4% (Bengen 1994) e critica; probabilità di durare
- Manca: Ciclo vitale (Modigliani-Brumberg 1954) e rendita vitalizia (Yaari 1965)

### Sa1-3 · livello 2
Arriva a: K=disavanzi attualizzati meno attivo
- Manca: Valore del lavoro con rendita crescente e mortalità
- Manca: Premio equo da tavole di mortalità
- Manca: Copertura intera con premio equo: teorema di Mossin 1968

### Sa1-4 · livello 3
Arriva a: imposta ogni anno contro imposta alla fine
- Manca: Prova che rinviare conviene se n>1
- Manca: Aliquota effettiva annua in formula
- Manca: Regole italiane con data: 26%, 12,5%, minusvalenze in quattro anni, bollo

### Sa1-5 · livello 2
Arriva a: perdita su una posizione concentrata
- Manca: Costo della concentrazione: rischio non pagato, con formula
- Manca: Collar a costo zero sul caso
- Manca: Prove: Bessembinder 2018

### Sa1-6 · livello 2
Arriva a: dono limitato dalla riserva e dal tetto
- Manca: Va bene facile
- Manca: Legittima e franchigie italiane con conto e data
- Manca: Dono oggi contro eredità: confronto in valore attuale

### Sa1-7 · livello 2
Arriva a: recupero 50%→60%, distorsioni a parole
- Manca: Teoria del prospetto (Kahneman-Tversky 1979; 1992): funzione, λ, pesi, con esercizio
- Manca: Prove: effetto dotazione (1990), vendita dei vincenti (Odean 1998, Shefrin-Statman 1985)
- Manca: Sconto iperbolico e contabilità mentale
- Manca: Limiti all'arbitraggio: De Long e altri 1990, Shleifer-Vishny 1997
- Manca: Residenza fiscale e valore del lavoro vanno in un altro capitolo

### Sa1-8 · livello 2
Arriva a: disavanzo, contributo=L/U
- Manca: Valore degli impegni con salario crescente e rotazione
- Manca: Costo dell'anno, interessi, utili attuariali (IAS 19)
- Manca: Prestazione definita e contribuzione definita: chi porta il rischio

### Sa1-9 · livello 2
Arriva a: spesa su media triennale, r=5%+3%
- Manca: Rendimento necessario (1+s)(1+π)(1+c)−1, ricavato
- Manca: Regola mista: peso λ alla spesa passata, simulata su cinque anni
- Manca: Modello con molti illiquidi: prove e critica
- Manca: ESG: prove con data, non solo parole

### Sa1-10 · livello 3
Arriva a: variazione del capitale con duration di attivo e passivo
- Manca: Divario di duration DA−(L/A)DL dimostrato
- Manca: Divario sul margine di interesse
- Manca: LCR, NSFR e capitale: un conto semplice
- Manca: Silicon Valley Bank, marzo 2023, coi numeri
- Manca: Solvency II: capitale con matrice di correlazione

### Sa1-11 · livello 2
Arriva a: margine V−L, due mandati
- Manca: Va bene come documento professionale
- Manca: Rendimento richiesto risolto su più anni, con inflazione
- Manca: Probabilità di riuscita per obiettivo

## Che cosa tenere e che cosa si ripete male
Tenere: conti quasi sempre giusti, spiegazione di ogni risposta sbagliata, limiti dichiarati, prove finali con caso e obiezione, laboratori con dati variabili.
Difetti: formule senza dimostrazione; domanda prima della spiegazione; un solo numero da trovare; due periodi o due titoli; nessun autore né prova con data; corsi avanzati allo stesso livello di quelli da zero; pagine di prosa fitta; doppioni; contenuti fuori posto.

## Riuso (verificato)
- nuove/officina/testi/de2_2.py 34-41, 75-82, 123-131: d1 e d2, delta, replica, parità -> De2-2, De2-1, De1-6. Controllo: S=K=100, r=5%, sigma=20%, T=1 dà d1=0,35, d2=0,15, call 10,45.
- az1_5.py 148, 187, 232, 274, 322, 370: g=ROE·b, multipli, Gordon, P/B, crescita implicita -> Az2-2, Az2-4, Az2-8, Az2-9.
- az1_7.py 167 riacquisto al prezzo giusto -> Az2-5. az1_10.py 90 aritmetica della gestione attiva -> Fo2-5, Mi1-6. az1_10.py 131 test multipli.
- nu1_2.py 72, 110, 262: serie geometrica, rendita, tasso da trovare per tentativi -> Az2-2, Ob1-2, Ob1-3, Sa1-2.
- nu1_10.py 29 pendenza dei minimi quadrati -> Po1-3, Mi1-4. nu1_6.py 68 Kelly -> Po1-4. nu1_7.py 66 code spesse -> Mi2-2 (la radice di nu1_7.py 102 è l'errore della simulazione, non la radice del tempo).
- nu2_7.py 59 e 177: fondi spariti, anni necessari -> Mi1-6, Az3-5, Al2-5.
- ba2_1.py 111 rischio che resta -> Po1-1. ba2_2.py 33 media meno metà varianza -> Po1-6, Sa1-2. fo1_6.py 29 contributo al rischio -> Po1-5, Mi2-4. fo1_3.py 99 fascia dell'ETF -> Fo2-1. fo1_7.py 92 rendimento di uno sconto -> Az2-10.
- clinica/percorsi85.js 217 (alfa con intervallo) e 300 (tre esecuzioni); clinica/modelli.js 13, 23, 33, 43: esercizi a più domande.
- approfondisci-uno.psv 18 (id 79, Modigliani-Miller con imposte, solo enunciata, 11,18% giusto) -> Az2-3; approfondisci-tre.psv 12 (id 541) e 20 (id 557); approfondisci-otto.psv 18 (id 564, arbitraggio con zero coupon) e 26 (id 615, ipotesi di Black e Scholes).
- I testi ateneo (gestione, valutazione, approfondisci, orale-gestione) sono già dentro le lezioni: si spostano, non si aggiungono. teoria.js, formule.js, equazioni.js, casi.js non servono a questi corsi: livello base, niente dimostrazioni.
- clinica/{azioni,obbligazioni,strumenti,mandati,metodi}.psv: domande da orale con motivazione.
