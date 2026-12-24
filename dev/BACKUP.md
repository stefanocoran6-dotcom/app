# Backup: la versione del 24 dicembre 2026

La versione di Centcraft che era online il 24 dicembre 2026 è il commit **`d712589`** di `main`, con il titolo «Unisce main (città v82 e notizie fino al 24 dicembre) alla zecca di Sardi».

La nuova versione si sviluppa nel ramo `claude/trusting-franklin-dfnqr1` e parte da lì. Finché non viene unita a `main`, l'app online non cambia.

## Per tornare indietro

- **Prima di pubblicare la nuova versione**: non c'è niente da fare, `main` è ancora quella di prima.
- **Dopo averla pubblicata**: basta annullare l'unione su `main` (su GitHub, nella richiesta di unione, il tasto «Revert»), oppure chiedere a Claude «torna alla versione del backup d712589». Cloudflare ripubblica da solo.

## I progressi di chi studia

La nuova versione aggiunge solo campi nuovi al salvataggio `fl2_state` e non cambia quelli che c'erano. Quindi chi torna alla versione di prima ritrova lezioni, note e segnalibri.
