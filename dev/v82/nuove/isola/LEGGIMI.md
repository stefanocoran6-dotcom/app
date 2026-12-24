# Le isole

Una materia può vivere su un'isola invece che nel palazzo. Oggi c'è la prima: «La zecca di Sardi», con «I miei soldi» (Ba1) davanti e «Prima di investire» (Ba2) dietro. Che cosa deve fare, e perché, sta scritto in `PROMPT.md`: è il metro per giudicare ogni modifica.

| Sull'isola | Nell'app |
|---|---|
| Una lucerna lungo la strada | Una lezione |
| Un posto | Un capitolo |
| Una moneta | Il test del capitolo, superato |
| Una faccia, davanti o dietro | Un corso |
| La moneta speciale | Tutte le monete di un corso |

## I file

Qui dentro c'è quello che serve a **preparare** le isole. Non finisce nell'app.

- `modelli/sardi.js`: l'isola, pezzo per pezzo. `modelli/forme3d.js`: le forme con cui è fatta.
- `cuoci.mjs`: prende il modello e scrive `../sito/isola/sardi.json`, un file solo, già pronto da disegnare.
- `rally.py`, `rally_mosse.json`: i fotogrammi di Rally, presi dal suo kit (`dev/video/rally4.js` e `rally_mosse.js`) senza ritocchi.
- `speciali.py`: le monete speciali. Le disegna lo stesso motore dell'app, guardando l'isola dall'alto.
- `prova.py`: la versione da aprire con un link, con una striscia in alto per saltare ai momenti da guardare.

Quello che finisce nell'app sta in `../sito/`:

- `isola.js`, `isola.css`: la schermata. Ha la stessa porta di `palazzo.js`: riceve lo stato, chiama le azioni e non sa niente dell'app.
- `isola/scena.js`: il motore che disegna in tre dimensioni, scritto per questo. Non usa librerie.
- `isola/posti.js`: che cosa c'è in ogni posto, con il fatto vero e la fonte.
- `isola/monete.js`: le monete e le fiammelle.
- `isola/sardi.json`, `isola/rally.webp`, `isola/rally.json`, `isola/sardi-Ba1.webp`, `isola/sardi-Ba2.webp`: **generati**, non si modificano a mano.

## Se cambi qualcosa

```
cd dev/v82/nuove/isola
npm install             # solo la prima volta, scarica three
node cuoci.mjs          # dopo aver toccato modelli/
python3 speciali.py     # se è cambiato l'aspetto dell'isola
python3 rally.py        # se cambiano le mosse di Rally
cd ../../../..
node sfide/prepara-sito.mjs
node dev/v82/nuove/test-isola.mjs
```

Poi si cambia il numero di `CACHE` in `dev/v82/build.mjs`, altrimenti chi ha già l'app continua a vedere la versione vecchia.

## Aggiungere un'isola

1. In `sito/isola/posti.js` una voce nuova: nome, anno, le facce (una per corso) e un posto per capitolo, nello stesso ordine del corso. Ogni fatto ha la sua fonte. Un'ipotesi va scritta come ipotesi. Il fatto sta in 160 caratteri.
2. In `modelli/` il modello. Restituisce i posti e le lucerne come fa `sardi.js`: una lucerna per lezione. Ogni posto è fatto di `K` pezzi: ogni lezione finita ne accende una parte.
3. In `cuoci.mjs` la riga dell'isola nuova. Poi `node cuoci.mjs` e `python3 speciali.py`.
4. In `../casa.js` la riga in `ISOLE100`: da quel momento la materia esce dal palazzo ed entra nell'isola.
5. In `../index.mjs` i file dell'isola in `guscio100`, e il numero di `CACHE`.
6. `test-isola.mjs`: controlla da solo che posti, monete, lucerne e file tornino.

La forma della moneta dice la materia (`FORME` in `monete.js`), il metallo dice il corso: rame, argento, oro, smeraldo.

## Che cosa viene salvato

Niente registri nuovi per le luci: una lucerna è accesa se la lezione è finita, come nel palazzo. In `fl2_state` si aggiungono:

- `conio100['Ba1-1']`: quando è stata battuta la moneta di un capitolo. `conio100['Ba1']`: quando è arrivata la moneta speciale del corso.
- `forma100: 'palazzo'`: chi ce l'ha vede il palazzo al posto dell'isola. Oggi si accende solo dalla prova: nell'app non c'è ancora un tasto.

`tetti100` resta quello di prima e vuol dire «test superato». Chi aveva già messo dei tetti nel palazzo trova quindi le sue monete pronte da battere.

## Quando l'isola non si può disegnare

Se il telefono non ha WebGL 2, o se un file non arriva, `Casa100` apre il palazzo con tutti i corsi e per quella visita non ci riprova. Chi ha chiesto meno movimento vede l'isola ferma.

## Come si comporta il motore

- Disegna solo quando serve: circa 30 volte al secondo se non succede niente, il massimo mentre tocchi, zero quando la schermata è coperta.
- Se il telefono fatica, abbassa la definizione da solo, e la rialza quando può.
- `isola(...)` restituisce anche `prova`, che serve ai controlli: `prova.passa(secondi)` manda avanti il tempo senza aspettare.

## Che cosa non è stato ancora provato

Un telefono vero. Tutto è stato guardato in Chrome e nel motore di Safari, su un computer senza scheda grafica. Quanto è fluida, e quanto ci mette ad aprirsi, va visto in mano a qualcuno.
