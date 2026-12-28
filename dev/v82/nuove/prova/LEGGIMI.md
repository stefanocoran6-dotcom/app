# La prova privata da sfogliare

`genera.mjs` prende l'app costruita e ne fa una copia che si apre da un link privato (un artefatto di claude.ai, visibile solo a chi l'ha creato finché non lo condivide). Serve per far vedere un argomento prima di pubblicarlo.

1. Librerie, una volta sola: copia `libs/` fuori dal repo, poi lì `npm ci` e `node esporta.mjs`.
2. Dalla radice del repo: `node sfide/prepara-sito.mjs`.
3. `node dev/v82/nuove/prova/genera.mjs <cartella d'uscita> <cartella delle librerie> [numero della materia]`.

- La prima volta si apre sulla materia scelta (1 se non si dice niente); poi riprende da dove si era rimasti.
- I disegni stanno in un file solo, `lezioni/resi-pacco.js`, perché una pubblicazione accetta al massimo 256 file.
- Rally usa OpenRouter come nell'app e il suo codice non cambia. In una pagina privata però quel servizio è bloccato, quindi non può rispondere: `ponte.js` lo dice con un avviso.

`stato0.json` è un profilo ospite vuoto, `chiavi.json` dice da quali lezioni vecchie viene ogni lezione nuova.

`anteprima.py` è la prova vecchia, del 24 dicembre, quando i disegni erano in 3D. Non usarla: fa rispondere Rally con un'altra AI, e chi ha ideato l'app ha chiesto di non cambiarla.
