# Scrivere una lezione: semplice, non banale

La regola, in una riga: **ogni lezione rovescia un'idea.**

Semplice è la lingua: parole di tutti i giorni, frasi brevi, un termine nuovo alla volta. Non semplice è l'idea: chi finisce la lezione deve pensare una cosa diversa da quando l'ha aperta, e saperla usare.

Vale per i corsi nuovi (Azioni e i prossimi). Le prime lezioni scritte così sono le sei che aprono «Costa tanto o poco?», da `az-5-01` a `az-5-06`.

## Ogni esercizio deve insegnare il ragionamento

Quando approfondisci una spiegazione, conserva il layout dell’app, la sequenza delle schermate, i comandi e il numero di esercizi. Usa gli spazi esistenti per definire le parole nuove, spiegare il motivo di ciascuna operazione e interpretare il risultato. Nella correzione indica quale passaggio rivedere e perché.

Regola per tutti i corsi, dal 15 dicembre 2026.

- Prima di ogni nuovo argomento presenta il concetto, la formula se serve e un esempio svolto con dati diversi dalla domanda. Solo dopo proponi l’esercizio. Se la lezione ha già una buona introduzione teorica, integrala senza aggiungere una schermata doppia.
- Negli esercizi con un conto lascia la calcolatrice a portata di mano, anche durante una stima o una scelta tra offerte. Il risultato si può inserire nei campi numerici. Chiudendo la calcolatrice o rileggendo la teoria, chi studia deve ritrovare intatta la propria risposta.
- Mostra la formula generale una sola volta nella teoria. Definisci simboli, indici e unità. Nella domanda lascia i dati e l’obiettivo. Chi ha bisogno della regola può riaprire «Teoria».
- In ogni concetto quantitativo conserva la formula completa in LaTeX. Scrivi la relazione generale, chiarisci simboli, unità e ipotesi e poi mostra la stessa relazione con i dati inseriti. Mantieni parentesi, potenze, radici e frazioni. Non sostituire l’espressione con una serie di operazioni isolate.
- Per l’interesse composto mostra prima \(M=C\times(1+i)^n\), poi \(M=100\times(1+0{,}10)^2=121\,\text{€}\). Spiega da dove viene il 21º euro di interessi. I saldi dei singoli anni possono seguire come controllo.
- Scegli un esempio svolto quando è utile e cambia dati e risultato nella prova. Controlla che titolo, grafici, indizi e pagine precedenti non anticipino la soluzione. Lascia a chi studia la scelta del procedimento. Rendi il calcolo completo consultabile nella correzione. Confronta le unità dei tassi con quelle dei periodi. Usa \(\approx\) quando si tratta di una stima o di un arrotondamento.
- Nelle schede di Fondamenta registra nello stesso modello la formula in LaTeX, l’esempio completo e la lettura dei simboli. Controlla la resa su telefono. Per i concetti puramente qualitativi usa un esempio concreto.
- Nelle lezioni con calcoli o quiz a tre opzioni, al primo errore dai un indizio senza svelare la soluzione. Lascia scegliere tra riprovare e leggere la spiegazione. Dopo la conferma definitiva interpreta il risultato e indica quale passaggio rivedere. Nelle domande di ragionamento spiega quale dato decide la risposta e perché.
- Per esempio, con 2.000 € al 10% annuo composto, dopo un anno hai 2.200 €. Durante il secondo, i primi 200 € di interessi fruttano altri 20 €. Mostra così come si arriva a 2.420 € e perché 2.400 € sarebbe il risultato con interesse semplice.
- Se cambiano i dati, aggiorna anche formula e svolgimento. Arrotonda solo alla fine. Prova il percorso su uno schermo piccolo, compresa la correzione.

## Perché una lezione sembra banale

La diagnosi è stata fatta sulla prima stesura della lezione sul P/E. Era corretta e completa. Era anche piatta, per sei motivi.

- **Si apriva con una divisione.** «240 milioni diviso 15: quanti anni di utili?» Nessuno poteva sbagliare, quindi nessuno imparava niente.
- **Ogni pagina aveva la stessa forma:** definizione, formula, numero di Velonda, «si legge così».
- **L'idea più importante era una frase tra le altre.** Che un P/E è una previsione stava scritto, ma non si provava.
- **I difetti erano un elenco di quattro punti.** Letti, non vissuti.
- **Le domande chiedevano di ricordare o di dividere.** «Che cosa dice il suo P/E?»
- **Non c'era il mondo vero.** Solo l'azienda inventata.

Banale non vuol dire facile. Vuol dire che chi legge non cambia idea su niente.

## Le cinque mosse

Dopo la teoria e l’esempio si passa alla prima domanda, poi alle altre mosse nell’ordine utile alla lezione. Si segnano con `mossa='…'` sul passo.

| Mossa | Che cosa fa | Con quale passo | Nella lezione del P/E |
|---|---|---|---|
| `trappola` | Un caso nuovo in cui l’intuizione può ingannare | `G` con tre risposte, primo esercizio dopo l’esempio | «Quale delle tre è l'affare?» Quasi tutti dicono quella col P/E più basso |
| `perche` | Si prova il meccanismo con i numeri e si rilegge la formula già spiegata | `LV`, oppure `P` con un disegno | Prezzo fermo, utili che crescono: 5 anni col 15%, 10 con l'8% |
| `rovescio` | Il caso in cui anche la regola appena imparata si rompe | `P`, seguita da `BK` o `OR` | Utili gonfiati, anno record: finto affare, finta cara, numero onesto |
| `mondo` | Un fatto vero, con data e fonte | `P(..., mossa='mondo', fonte='sigla')` | Cisco, marzo 2000: P/E intorno a 200, 25 anni per rivedere il prezzo |
| `decisione` | Una domanda da analista: tirare fuori dal numero quello che serve per decidere | `Q(..., mossa='decisione')` | «Compri solo se il P/E scende da 22 a 11 in cinque anni: di quanto devono crescere gli utili?» |

Il titolo della lezione si dichiara insieme all'idea sbagliata che rovescia: `LF(..., idea="Un P/E basso vuol dire che l'azione costa poco: è un affare.")`. Se non si trova un'idea da rovesciare, la lezione non si scrive: si accorpa a un'altra.

## Le domande

- **Si risponde solo se si è capito il meccanismo.** Una situazione nuova, non una frase del testo.
- **Ogni risposta sbagliata è un'idea sbagliata vera**, quella che una persona sveglia potrebbe avere. E ha il suo «perché no»: `Q(..., no=[riga, None, riga])`, nell'ordine delle risposte, `None` al posto di quella giusta. L'app lo mostra, prima della spiegazione, a chi ha scelto proprio quella risposta.
- **Il «perché no» non nomina le lettere** A, B e C: il build cambia posto alle risposte (e porta con sé la riga giusta).
- **Mai due «dipende» come risposta giusta** nella stessa lezione: si impara a scegliere sempre la risposta prudente.

## Il test della frase banale

Prima di tenere una frase, quattro domande.

1. Chi legge poteva scriverla da solo? Allora si toglie o si affila.
2. Dopo questa frase sa fare o decidere una cosa in più? Se la risposta a «e quindi?» non c'è, la frase è un'etichetta.
3. Nella pagina c'è un numero che sorprende? (5 anni contro 10. Venticinque anni per rivedere un prezzo.)
4. Dice che cos'è una cosa, o perché succede? Il perché vale di più.

## Prima e dopo

| | Prima | Dopo |
|---|---|---|
| L'apertura | «Se l'utile restasse uguale ogni anno, quanti anni di utili servirebbero per arrivare a 240 milioni?» | «Per ogni euro di utile il mercato chiede 10 € per Nordciclo, 16 per Velonda, 20 per Pedalta. Quale delle tre è l'affare?» |
| Il concetto | «P/E alto: il mercato si aspetta molta crescita.» | «Chi paga un P/E di 20 non paga caro: paga in anticipo.» |
| La domanda | «Un'azione costa 36 € e il suo utile per azione è 3 €. Che cosa dice il suo P/E?» | «Compri solo se tra cinque anni il P/E sarà sceso da 22 a 11. Di quanto devono crescere gli utili?» |
| L'errore | Una spiegazione uguale per tutti | «Stai guardando solo il numero di oggi», a chi ha scelto proprio quella risposta |

## I fatti veri

- Uno per lezione, dove esiste. Non un aneddoto: un fatto che mostra il meccanismo della lezione.
- Controllato su due fonti. Cifre arrotondate con «più di», «circa», «intorno a»: mai più precise di quanto dicono le fonti.
- La sigla del fatto sta in `dev/ordine/FONTI_AZIONI.md`, con le fonti e la data del controllo. Senza sigla il build si ferma.

## Che cosa controlla il build

Il controllo storico dei dati di Azioni riguarda il contenuto dopo la scheda introduttiva. Per le lezioni che dichiarano la loro `idea` verifica quanto segue.

- come primo esercizio una trappola a tre risposte;
- tutte e cinque le mosse;
- la fonte di ogni fatto vero in `FONTI_AZIONI.md`;
- un «perché no» per ogni risposta sbagliata di ogni domanda.

Se manca qualcosa, `azioni_src.py` si ferma. A ogni build stampa quante lezioni sono già a questo standard: oggi 55 su 67.

## Come si scrive un capitolo, in ordine

1. Per ogni lezione, l'idea da rovesciare: una riga (le prime, capitolo per capitolo, stanno nella mappa dei percorsi).
2. I numeri nel file del mondo (`azioni_dati.py`), con i loro controlli.
3. La teoria, l’esempio svolto e poi le domande.
4. Il fatto vero: cercato, controllato, scritto in `FONTI_AZIONI.md`.
5. Il testo, mossa per mossa. Poi il test della frase banale su ogni pagina.
6. Build, giro da studente nel browser, foto sul telefono.

## Le accortezze quando si riscrive una lezione

- **La chiave non cambia** (`az-5-06` resta `az-5-06`): chi l'ha già fatta la ritrova fatta.
- **Lo stesso numero di domande di prima.** Il build distribuisce le risposte giuste tra A, B e C contando le domande in fila: se una lezione ne ha una in più, cambiano posto le risposte di tutte le lezioni dopo.
- **Niente argomenti persi.** Quello che la vecchia lezione insegnava resta, anche se cambia posto: un conto facile può diventare una riga di testo, un elenco di difetti un esercizio.
- **I numeri vengono dal file del mondo** (`azioni_dati.py`) e non contraddicono le altre lezioni: prima di citare una cifra che si calcola più avanti nel capitolo, si controlla là.
- **I minuti si rifanno.** Una pagina in più vale circa un minuto: si aggiorna la lezione e il totale del capitolo dove è scritto (`AZIONI.md` e la mappa dei percorsi).
- **Il testo dopo una leva è testo semplice**: niente grassetti e niente capoversi.
- **Il giro da studente si rifà sempre**, anche su schermo stretto, sbagliando apposta una domanda per vedere il «perché no».

## Le lezioni già scritte

- **«Cos'è un pezzo di azienda?»**, **«Cosa fa e come guadagna?»**, **«In che campo gioca?»**, **«È più forte delle altre?»**, **«Come la compro?»**, **«Cosa mi spetta da socio?»**, **«Come misuro com'è andata?»**, **«A leva e al ribasso: perché fa male»** e **«Posso battere il mercato?»**: tutte, nate con questo standard.
- **«Costa tanto o poco?»**: fatte le prime sei (da 01 a 06). Ne restano 12, da 07 a 18: si va avanti in ordine, una parte alla volta.
- **Basi**: 69 lezioni. Per prima l'unità «I soldi nel tempo», che è la prima cosa che vede chi apre l'app. Ogni lezione delle Basi ha anche la versione inglese: va riscritta insieme.
