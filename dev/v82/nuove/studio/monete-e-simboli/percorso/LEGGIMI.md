# La città come percorso: una prova, non ancora nell'app

L'idea, con le parole di chi l'ha avuta (25 dicembre 2026): «proporre questa cosa come percorso che però selezionando quella bianca ti viene fuori l'argomento». Niente di questa cartella è collegato all'app.

## Come funziona

- **Di giorno** ogni argomento è un simbolo vero dell'economia. Bianco: da cominciare. A colori: finito. Si tocca, Rally ci corre davanti ed esce la scheda: la domanda, che cosa saprai, i capitoli, «Comincia».
- **Bianco non vuol dire chiuso.** Sono tutti aperti. Se conviene fare prima altro, la scheda lo dice e basta.
- **Con un obiettivo** (casa, pensione, primo investimento, notizie, inflazione) le tappe si numerano sulla città. La scheda dice quali capitoli bastano e «Comincia» porta proprio lì.
- **Di notte** ci sono i 19 corsi avanzati: finiti quelli, si accendono le finestre. Dove non ce ne sono, basta il corso di giorno. La Torre Eiffel resta spenta: la sua illuminazione notturna è protetta dal diritto d'autore.
- «Solo in questa prova» sono scorciatoie per vedere l'effetto senza studiare. Nell'app vera non ci sarebbero.

## I file

| File | Che cosa fa |
|---|---|
| `argomenti.py` | I sedici argomenti: domanda, che cosa si impara, posto, storia, corsi avanzati. Scrive `argomenti.json`. |
| `obiettivi.py` | I cinque obiettivi con le tappe, letti dai programmi veri dell'app. Scrive `obiettivi.json`. |
| `scena.js` | Il disegno animato: macchina da presa, colore che sale, luce che sale, Rally, cartelli. |
| `percorso.js`, `percorso.css`, `modello.html` | La pagina: tocchi, schede, obiettivi, notte, ricerca. |
| `notte/notte.mjs` | Trasforma ogni disegno in quello di notte, spento o acceso. |
| `fa.mjs` | Mette tutto in un file solo: `esce/percorso.html`. |
| `prova-*.mjs`, `guarda.mjs` | Le prove con tocchi veri e le foto. |
| `regia.mjs`, `film.mjs`, `monta-film.mjs` | Il filmato: scene, riprese, montaggio con le didascalie. |

## Rifarla

```
node sfide/prepara-sito.mjs            # dalla radice del repository
bash copia/tutto.sh                    # la copia di prova dell'app
node harness/dati-corsi.mjs            # l'albero dei corsi, in lavoro/corsi.json
python3 percorso/argomenti.py && python3 percorso/obiettivi.py
node percorso/fa-strade.mjs            # le foto delle strade di oggi
node percorso/fa.mjs && node percorso/fa-copertina.mjs && node percorso/fa.mjs
node percorso/film.mjs && node percorso/monta-film.mjs film.mp4
```

## Se un giorno entra nell'app

1. Prende il posto della pagina «La città» (`vie.js`, oggi un elenco di 35 strisce). Chi apre l'app continua ad arrivare dritto alla sua lezione: la città è a un tocco, e si apre da sola quando si finisce un argomento.
2. Le scorciatoie «Solo in questa prova» spariscono: il colore viene dai capitoli finiti davvero.
3. La ricerca di oggi arriva fino alle singole lezioni: quella va tenuta.
4. Assicurazioni e Tasse starebbero meglio al terzo e al quarto posto: servono presto a tutti, e qui sono in fondo alla strada.
5. Dietro 13 simboli su 16 ci sono ancora quasi solo lezioni con i testi di prima.
6. Permessi per i luoghi e confronto con le foto vere: vedi `../LEGGIMI.md`.

## Nell'app, dal 25 dicembre 2026

La città è entrata nell'app: `sito/monumenti.js` (la pagina), `monumenti-scena.js` (il motore del disegno), `monumenti-notte.js` (le luci), `monumenti.css`, `monumenti.json` (disegni e testi, li prepara `fa-app.mjs` dal banco di lavoro). Da allora si cambia lì, non in questa prova.

- Il colore viene dai capitoli finiti davvero; titoli, lezioni e minuti li dà l'app (`citta100` in `casa.js`). `visti100` ricorda solo che cosa la città ha già mostrato, per far salire il colore nuovo davanti a chi studia.
- La lente apre l'elenco delle 35 strade con la ricerca di sempre (`vie.js`), che è anche la riserva se i disegni non arrivano.
- Le monete e le scorciatoie della prova non ci sono. Di notte la Torre Eiffel resta spenta.
- Restano da fare: confronto dei luoghi con le foto, e i permessi prima di rendere l'app a pagamento.
