# Lezioni nuove (prova su «I miei soldi»)

Le 31 lezioni nuove prendono il posto delle 49 di Ba1 dentro il percorso di Impara. Casi, verifiche e gli altri 34 corsi non cambiano. Solo in italiano.

- `sito/`: il motore, i mondi dei capitoli e i testi (`testi/<corso>.json`). Finiscono in `/lezioni/` del sito.
- `programma.json`: titolo, idea di partenza e lezioni di origine (`da`, con i titoli di oggi).
- `host.js`: il collegamento con Impara. Una lezione nuova conta come finita quando lo sono tutte quelle da cui nasce, e finirla segna quelle.
- `index.mjs`: gli agganci alla build.

Per aggiungere un corso: il file dei testi, la sua voce in `programma.json`, il file in `guscio100` se deve funzionare senza rete, e la firma in `impara/test-percorsi.mjs` dopo aver controllato che gli altri corsi siano rimasti uguali.
