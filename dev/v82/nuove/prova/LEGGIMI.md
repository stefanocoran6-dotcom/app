# Il link di prova

`anteprima.py` prende l'app costruita e ne fa una versione che si apre da un link privato, con la striscia «Salta avanti» e Rally che risponde con Claude.

1. Librerie, una volta sola: copia `libs/` in `/tmp/libs`, poi lì `npm ci` e `node esporta.mjs`.
2. Dalla radice del repo: `node sfide/prepara-sito.mjs`.
3. `python3 dev/v82/nuove/prova/anteprima.py` scrive la prova in `/home/claude/anteprima` (si cambia con `PROVA=`; le librerie con `LIBS=`). La cartella viene svuotata ogni volta.

La prova si apre sul capitolo da provare: lo decide `prepara('capitolo')` in `anteprima.py`. Quando cambia il capitolo si aggiorna quella riga, il pulsante «Il capitolo nuovo» e `prova-versione`, così riparte anche per chi l'aveva già aperta.

`stato0.json` è un profilo ospite vuoto, `chiavi.json` dice da quali lezioni vecchie viene ogni lezione nuova (vuoto per le stanze che non vengono da nessuna).
