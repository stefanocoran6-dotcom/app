# La città di Rally e le lezioni nuove

Tutta l'app italiana ha un aspetto solo, quello delle lezioni: in alto la scena di un posto con un colore, sotto un foglio con gli angoli tondi, bottoni e cartelli con il contorno scuro, disegni nello stile di Rally, Rally in costume.

- **La strada** è la scheda Impara. Un corso è una strada, un capitolo è un edificio con il suo posto intorno, una lezione è una riga del foglio. L'edificio comincia bianco, di gesso: ogni lezione finita lo colora dal basso, la prova del capitolo colora la punta.
- **La città** è la mappa: tutte le strade di tutti i corsi, più la ricerca.
- **Allenati, News, AI Coach e Profilo** hanno ognuno il loro posto (la palestra, l'edicola, lo studio di Rally, casa mia) e usano gli stessi oggetti delle lezioni.

Vale per tutti i 35 corsi. Quelli già riscritti sono i corsi interi di `sito/testi/`; negli altri le righe aprono le lezioni di prima, con la stessa cornice. L'isola e il palazzo di prima non finiscono più nel sito: i file (`isola/`, `sito/isola*`, `sito/palazzo.js`, `sito/palazzo.css`, `sito/quadro.js`, `test-isola.mjs`, `test-palazzo.mjs`) sono rimasti solo per poter tornare indietro. Attenzione ai nomi: `sito/palazzi.js` e `sito/palazzi.json` sono di adesso.

## I file

- `sito/`: quello che finisce in `/lezioni/` del sito.
  - `apri.js`: l'unica porta tra l'app e tutto il resto (`apri`, `apertura`, `interroga`, `allena`, `strada`, `citta`, `posto`, `oggettoDi`).
  - `strada.js`, `strada.css`: la strada e il foglio del capitolo. `vie.js`: la città.
  - `motore.js`, `motore.css`: la lezione. `aria.css`: i posti che si muovono, le gocce di colore, le luci. `base.css`: i colori e i caratteri comuni.
  - `mondi.js`: per ogni capitolo il posto, i colori, l'edificio e il costume di Rally. `mappa.js` è l'elenco dei 269 capitoli, `citta.js` le tinte e i pezzi piccoli.
  - `mano.js`: la mano di Rally, cioè le tinte e i ferri con cui è disegnato tutto. `palazzi1–3.js`, `luoghi1–3.js`, `costumi1.js`: le ricette di edifici, sfondi e costumi, che prendono i colori del capitolo e si disegnano al momento. `oggetti.js`: gli oggetti di scena. `disegni.js`: grafici e figure. `materia.js`: volume e luce dei grafici.
  - `resi.js` e `resi/`: gli oggetti già disegnati, uno per file. **Generati** da `studio/come-rally/esporta.mjs`. `resi/p/` sono gli stessi in piccolo.
  - `conti.js`: il piccolo linguaggio dei conti, uguale nelle lezioni, nella palestra e nei controlli. `patto.js`: la lezione diversa con la bilancia. `stampi.js` e `palestra.js`: gli esercizi con numeri sempre nuovi, il caso lungo e la calcolatrice di Rally, che è una sola per esercizi, appello e lezioni. `conto-scritto.js`: legge il conto battuto sui tasti, percentuali e parentesi comprese. `muso.js`: Rally che si affaccia sul suo schermo. `matrioska.js`: le bambole dei prezzi e la linea del tempo dei compiti.
  - `testi/<corso>.json`: le lezioni. `palestra/<corso>-<capitolo>.json`: gli stampi, il caso e le letture. **Generati** da `officina/costruisci.py`.
  - `palazzi.json`, `strade.json`: che cosa c'è in ogni riga del foglio. **Generati** da `prepara.py`.
- `casa.js`: la strada, la città, le prove e il primo avvio come schermate dell'app. `host.js`: le lezioni nuove dentro la sequenza di Impara. `cornici.js`: la cornice di tutte le altre schermate e gli oggetti nelle righe, nelle notizie e nelle figurine. `casa.css`: il loro aspetto.
- `studio/come-rally/`: dove nascono i disegni. Si comincia da `studio/come-rally/LEGGIMI.md`.
- `officina/`: dove si scrivono le lezioni. Si comincia da `officina/AUTORI.md`.
- `prova/`: la pagina con l'app intera da provare sul telefono prima di pubblicare.
- `programma.json`: titolo, idea di partenza e lezioni di origine. **Generato** da `prepara.py`.
- `index.mjs`: gli agganci alla build. `sigla.mjs` e `sigla-disegni.json`: le figure della sigla di apertura. `test-strada.mjs`: i controlli.

## I disegni

Tutto quello che si vede è disegnato con le regole di Rally: tre tinte piatte per ogni forma (ombra, luce, un lampo piccolo), forme tonde, niente contorno nero, niente sfumature. Le regole complete stanno in `studio/come-rally/GUIDA.md`. `test-strada.mjs` controlla che ogni capitolo abbia edificio, sfondo, insegna e costume, e che nessun disegno torni a un altro stile. I disegni in 3D di prima (scartati) sono nel commit `babe2ae`.

## Che cosa viene salvato

Il colore non ha un registro suo: una lezione nuova è fatta quando sono finite tutte le lezioni di prima da cui nasce (`basi`), quindi chi aveva già studiato trova gli edifici già colorati. In più, in `fl2_state`:

- `nuove100[id]`: `s` com'è andata, `t` ultima volta, `g` giro di ripasso, `r` quante volte, `f` fondamenta fatte, `d` la stima detta, `x` l'appunto.
- `palestra100['Nu1-2'][id]`: `n` quante volte risolto, `s` 1 se almeno una volta da solo, `p` 1 se la prima versione è già stata vista (poi i numeri cambiano). `caso100['Nu1-2']`: `n` a che domanda sei arrivato, `aiuti`, `fine`.
- `tetti100['Ba1-1']`: quando è stata superata la prova del capitolo. `qui100`: il capitolo a cui stai lavorando.
- `conio100` e `forma100`: li scrivevano l'isola e il palazzo. Restano dove sono, non si leggono più.

Una lezione chiede il ripasso dopo 1, 3, 7, 16, 35, 80 giorni. Una domanda giusta la porta al giro dopo, una sbagliata la riporta al primo. Al massimo un giro di cinque domande al giorno, poi il tasto torna alle lezioni.

## Le lezioni che non nascono da una vecchia

Hanno `d: []` in `officina/banco/lezioni.json`. Nella sequenza stanno dopo la lezione prima di loro, con un id `nuova:…`. Il loro progresso vive solo in `nuove100` (`t` vuol dire fatta): nessuna chiave inventata finisce in `basi` o nelle figurine. In `test-percorsi.mjs`, togliendole, la firma deve tornare quella di prima.

## Un capitolo finito

Oltre alle lezioni ha una lezione diversa (`diversa`), una storia vera (`storia`), dodici stampi, un caso lungo e due letture. In fondo al foglio compaiono la palestra, il caso e le letture. Si vede solo dove c'è `sito/palestra/<corso>-<capitolo>.json`. Come si scrive e come si controlla sta in `officina/LEGGIMI.md`.

## Aggiungere un corso

Un corso entra nell'app tutto intero: quando ogni lezione del programma ha il suo testo. `monta.py` e `prepara.py` se ne accorgono da soli.

1. `python3 officina/monta.py <banco nuovo>`, poi il comando che stampa alla fine: `CENTCRAFT_CORSI=… python3 costruisci.py`. Scrive `sito/testi/<corso>.json` e lascia stare i corsi a metà.
2. `python3 prepara.py <banco nuovo>/sito`. Rifà `palazzi.json`, `strade.json` e `programma.json`.
3. Il numero di `CACHE` in `../build.mjs`.
4. I test. In `../impara/test-percorsi.mjs` la firma si aggiorna solo dopo aver controllato che gli altri corsi siano rimasti uguali.

Una lezione con `d: []` nel programma non nasce da una di prima: sta al suo posto nel capitolo, anche il primo, e i suoi progressi vivono in `nuove100`.

## Le domande del ripasso e della prova

Sono le stesse delle lezioni (`domanda`, `tosta`, `piana`), ma si vedono anche da sole, settimane dopo. Ogni domanda deve quindi contenere tutti i suoi dati: niente «lo stesso prestito», «il programma di prima», «la formula».

## Come si spiega

Ogni lezione ha cinque passi: Indovina, Capisci, Prova tu, Rispondi, Ricorda. Il nome del passo sta sempre in alto. «Capisci» è la spiegazione, e va scritta come la farebbe un bravo insegnante a chi non sa niente:

- `titolo`: a quale domanda risponde.
- `passi`: `[titoletto, testo, conto, parte]`. Il primo dice di che cosa si parla e spiega ogni parola nuova. Poi il conto, un passaggio alla volta: ogni numero dice da dove esce. Poi perché succede. `parte` è il pezzo della figura che si accende (i pezzi sono numerati con `data-r`).
- `quindi`: la regola. `errore`: lo sbaglio più comune. `trucco`: come ricordarla. `facile`: un altro esempio, con numeri tondi.

Frasi corte e intere, parole di tutti i giorni. Niente battute, niente domande retoriche, niente paragoni con cose che non c'entrano con i soldi. Le stesse regole valgono per le risposte alle domande: ognuna dice perché è giusta o perché no, senza dare per scontato niente.

Negli esercizi la frase grande dice che cosa fare con le mani (`meta`), `ob` dice quando hai finito, e i numeri che cambiano stanno sopra il comando.

## Chiedi a Rally

Il tasto c'è in ogni passo: in alto, sotto la spiegazione, dopo una risposta sbagliata e dopo una giusta. Apre la chat dell'app sopra la lezione (`nav.askAbout`, in `host.js`). Rally riceve la pagina che hai davanti, la regola della lezione, la tua prima stima e la tua ultima risposta. Se non hai ancora risolto, riceve anche l'ordine di non dirti la soluzione. `COME100` gli dice come spiegare. Nelle prove dei capitoli e nei ripassi il tasto compare solo dopo la risposta.

## Lo spazio sul telefono

Dentro Safari, con le barre in vista, restano circa 390 × 620 punti: è la misura su cui si prova tutto, non quella a schermo intero.

- `.molla` (domanda e cursore della stima) e `.comandi` (le leve) stanno attaccati in basso. Al primo tocco `plancia` porta la figura tutta sopra i comandi.
- `segui(el, da…)` porta in vista il pezzo nuovo dopo ogni mossa: chi gioca non deve scorrere.
- `.ancora` è la freccia che dice «sotto c'è altro».
- Sotto i 740 punti di altezza valgono le misure strette in fondo a `motore.css`.
- Niente `@font-face` in `katex/katex.min.css`: Safari li cerca dentro lo shadow root e non li trova. `apri.js` registra nel documento i sette caratteri che le formule usano davvero (`node` li ha contati su tutte le 582 formule).
- La libreria delle formule sta in `katex/`, dentro l'app: le lezioni si aprono anche senza rete o dove i siti esterni sono bloccati. Quella in rete è solo la riserva.
