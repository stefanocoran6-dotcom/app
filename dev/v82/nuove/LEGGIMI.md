# L'isola, il palazzo e le lezioni nuove (prova su «Basi della finanza»)

La scheda Impara ha due forme, e le lezioni sono le stesse:

- **L'isola**, per «I miei soldi» (Ba1) e «Prima di investire» (Ba2): un capitolo è un posto vero e una moneta, una lezione è una luce. Tutto quello che la riguarda sta in `isola/LEGGIMI.md`.
- **Il palazzo**, per «I conti che servono» (Nu1) e «Modelli e dati» (Nu2), e per tutti i corsi se il telefono non sa disegnare l'isola.

Chi sta dove lo dice `ISOLE100` in `casa.js`.

## Il palazzo

La scheda Impara è una casa vista in sezione. Un capitolo è un palazzo, una lezione è una stanza da accendere, sopra c'è il tetto (la prova del capitolo) e sotto la strada ci sono le fondamenta (il livello universitario). Un corso è una via, le vie insieme sono la città. In basso c'è un tasto solo, e cambia da solo: riaccendi, accendi la prossima, metti il tetto, vai al prossimo palazzo.

Solo in italiano. Oggi: tutta «Basi della finanza» (Ba1, Ba2, Nu1, Nu2), 115 lezioni nuove al posto di 173 vecchie. Un capitolo è portato fino al livello d'esame: Nu1, 2. Gli altri 31 corsi non cambiano.

## I file

- `sito/`: quello che finisce in `/lezioni/` del sito.
  - `palazzo.js`, `palazzo.css`: la casa, la città, i fogli. Non sa niente dell'app: riceve lo stato e chiama le azioni.
  - `palazzi.json`: che cosa c'è in ogni stanza. **Generato** da `prepara.py`, non si modifica a mano.
  - `quadro.js`: l'immagine da mandare a qualcuno.
  - `motore.js`, `motore.css`: la lezione. `conti.js`: il piccolo linguaggio dei conti, uguale nelle lezioni, nella palestra e nei controlli. `patto.js`: la stanza diversa con la bilancia.
  - `stampi.js`: da uno stampo e un numero di partenza nasce un esercizio (solo conti e testi). `palestra.js`: le schermate della palestra e del caso lungo. `palestra/<corso>-<capitolo>.json`: gli stampi, il caso e le letture. **Generati** da `officina/costruisci.py`. `mondi.js`, `citta.js`, `mappa.js`: gli edifici. `oggetti.js`: gli oggetti di scena. `disegni.js`: grafici e figure.
  - `testi/<corso>.json`: le lezioni.
  - `isola.js`, `isola.css`, `isola/`: l'isola. Vedi `isola/LEGGIMI.md`.
  - `apri.js`: l'unica porta tra l'app e tutto il resto (`apri`, `interroga`, `allena`, `casa`, `isola`).
- `host.js`: le lezioni nuove dentro la sequenza di Impara. `casa.js`: l'isola e il palazzo come schermata, le prove, i link a una stanza.
- `programma.json`: titolo, idea di partenza e lezioni di origine. **Generato** da `prepara.py`.
- `index.mjs`: gli agganci alla build. `test-palazzo.mjs`, `test-isola.mjs`: i controlli.

## Che cosa viene salvato

Le luci non hanno un registro loro: una stanza è accesa quando sono finite tutte le lezioni da cui nasce (`basi`), quindi chi aveva già studiato trova le luci accese. In più, in `fl2_state`:

- `nuove100[id]`: `s` com'è andata, `t` ultima volta, `g` giro di ripasso, `r` quante volte, `f` fondamenta fatte, `d` la stima detta, `x` l'appunto.
- `palestra100['Nu1-2'][id]`: `n` quante volte risolto, `s` 1 se almeno una volta da solo, `p` 1 se la prima versione è già stata vista (poi i numeri cambiano). `caso100['Nu1-2']`: `n` a che domanda sei arrivato, `aiuti`, `fine`.
- `tetti100['Ba1-1']`: quando è stato superato il test del capitolo (il tetto nel palazzo). `qui100`: il capitolo a cui stai lavorando.
- `conio100['Ba1-1']`: quando è stata battuta la moneta, sull'isola. `forma100: 'palazzo'`: chi ce l'ha vede il palazzo al posto dell'isola.

Una luce si abbassa dopo 1, 3, 7, 16, 35, 80 giorni. Una domanda giusta la porta al giro dopo, una sbagliata la riporta al primo. Al massimo un giro di cinque domande al giorno, poi il tasto torna alle lezioni.

## Le stanze che non nascono da una lezione vecchia

Hanno `d: []` in `officina/banco/lezioni.json`. Nella sequenza stanno dopo la lezione prima di loro, con un id `nuova:…`. Il loro progresso vive solo in `nuove100` (`t` vuol dire accesa): nessuna chiave inventata finisce in `basi` o nelle figurine. In `test-percorsi.mjs`, togliendole, la firma deve tornare quella di prima.

## Un capitolo finito

Oltre alle lezioni ha una stanza diversa (`diversa`), una storia vera (`storia`), dodici stampi, un caso lungo e due letture. Sotto le fondamenta compare «Per allenarti» con tre pietre: palestra, caso, letture. Si vede solo dove c'è `sito/palestra/<corso>-<capitolo>.json`. Come si scrive e come si controlla sta in `officina/LEGGIMI.md`.

## Aggiungere un corso

1. I testi in `sito/testi/<corso>.json`.
2. `python3 prepara.py <cartella con lezioni.json, corsi.json e testi/>`.
3. Il file dei testi in `guscio100` (`index.mjs`), e il numero di `CACHE` in `build.mjs`.
4. I test. In `impara/test-percorsi.mjs` la firma si aggiorna solo dopo aver controllato che gli altri corsi siano rimasti uguali.

## Le domande del ripasso e del tetto

Sono le stesse delle lezioni (`domanda`, `tosta`, `piana`), ma si vedono anche da sole, settimane dopo. Ogni domanda deve quindi contenere tutti i suoi dati: niente «lo stesso prestito», «il programma di prima», «la formula».

## Come si spiega

Ogni lezione ha cinque passi: Indovina, Capisci, Prova tu, Rispondi, Ricorda. Il nome del passo sta sempre in alto. «Capisci» è la spiegazione, e va scritta come la farebbe un bravo insegnante a chi non sa niente:

- `titolo`: a quale domanda risponde.
- `passi`: `[titoletto, testo, conto, parte]`. Il primo dice di che cosa si parla e spiega ogni parola nuova. Poi il conto, un passaggio alla volta: ogni numero dice da dove esce. Poi perché succede. `parte` è il pezzo della figura che si accende (i pezzi sono numerati con `data-r`).
- `quindi`: la regola. `errore`: lo sbaglio più comune. `trucco`: come ricordarla. `facile`: un altro esempio, con numeri tondi.

Frasi corte e intere, parole di tutti i giorni. Niente battute, niente domande retoriche, niente paragoni con cose che non c'entrano con i soldi. Le stesse regole valgono per le risposte alle domande: ognuna dice perché è giusta o perché no, senza dare per scontato niente.

Negli esercizi la frase grande dice che cosa fare con le mani (`meta`), `ob` dice quando hai finito, e i numeri che cambiano stanno sopra il comando.

## Chiedi a Rally

Il tasto c'è in ogni passo: in alto, sotto la spiegazione, dopo una risposta sbagliata e dopo una giusta. Apre la chat dell'app sopra la lezione (`nav.askAbout`, in `host.js`). Rally riceve la pagina che hai davanti, la regola della lezione, la tua prima stima e la tua ultima risposta. Se non hai ancora risolto, riceve anche l'ordine di non dirti la soluzione. `COME100` gli dice come spiegare. Nelle prove del tetto e nei ripassi il tasto compare solo dopo la risposta.

## Lo spazio sul telefono

Dentro Safari, con le barre in vista, restano circa 390 × 620 punti: è la misura su cui si prova tutto, non quella a schermo intero.

- `.molla` (domanda e cursore della stima) e `.comandi` (le leve) stanno attaccati in basso. Al primo tocco `plancia` porta la figura tutta sopra i comandi.
- `segui(el, da…)` porta in vista il pezzo nuovo dopo ogni mossa: chi gioca non deve scorrere.
- `.ancora` è la freccia che dice «sotto c'è altro».
- Sotto i 740 punti di altezza valgono le misure strette in fondo a `motore.css`.
- Niente `@font-face` in `katex/katex.min.css`: Safari li cerca dentro lo shadow root e non li trova. `apri.js` registra nel documento i sette caratteri che le formule usano davvero (`node` li ha contati su tutte le 582 formule).
- La libreria delle formule sta in `katex/`, dentro l'app: le lezioni si aprono anche senza rete o dove i siti esterni sono bloccati. Quella in rete è solo la riserva.
