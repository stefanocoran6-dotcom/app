# Come Rally: dove nascono i disegni

Lo stile dell'app, scelto il 24 dicembre 2026. Ogni disegno segue le regole di quello di Rally (`sito/rally/calmo.svg`): tre tinte piatte per forma, luce in alto a sinistra, forme tonde, niente contorno nero, niente sfumature. Chi disegna comincia da `GUIDA.md`.

- `../../sito/mano.js`: le tinte e i ferri (`vol`, `su`, `terra`, `moneta`, `occhio`…). Li usa anche l'app mentre gira.
- `oggetti*.mjs`: i 125 oggetti. `esporta.mjs` li porta in `sito/resi/` (SVG), in `sito/resi/p/` (156 px) e scrive le misure in `sito/resi.js`.
- Palazzi, sfondi e costumi stanno in `sito/palazzi1–3.js`, `sito/luoghi1–3.js`, `sito/costumi1.js`: prendono i colori del capitolo e si disegnano al momento.
- `accessori.mjs`: le otto pose di Rally che portano qualcosa (bandana, cuffie, corona, maschera…) → `dev/v82/rally/`.
- `apertura.mjs`: il disegno del primo avvio (`dev/v82/lettura.svg`) e le figure della sigla (`nuove/sigla-disegni.json`).
- `segni.mjs`: la moneta del percorso, la coppa e la casa del mutuo.
- `banco.mjs`: fotografa oggetti, palazzi, sfondi e costumi come si vedranno nell'app e dice che cosa non va.
- `da-ridisegnare.mjs`: 88 oggetti di prima che nessuna lezione usa, ancora con il contorno nero: idee per i prossimi argomenti. `converti.mjs` ne dà una prima versione nello stile nuovo, da rifinire a mano.

Dopo ogni modifica: `node sfide/prepara-sito.mjs` dalla radice e `node dev/v82/nuove/test-strada.mjs`. Le foto di prova finiscono in `prove/`, che git ignora. Serve Playwright, già installato nell'ambiente.
