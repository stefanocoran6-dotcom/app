# La scalata: una prova, non ancora nell'app

Nasce dalle «Istruzioni per Claude Code: le Sfide di Centcraft» (25 dicembre 2026) e dalla richiesta «prova a fare la scalata, almeno i render». Niente di questa cartella è collegato all'app.

## Che cosa c'è

- **Da solo.** Una montagna sola, dal prato alla vetta: ogni risposta giusta è un pezzo di sentiero. Si parte da 100.000 € finti (DECISO) e il milione e i dieci milioni hanno una festa loro.
- **In due contro Rally.** Due pareti, una per te e una per lui: quanto investire, le buste, la leva, le opzioni, il prestito, la frase finale. Le regole sono una PROPOSTA: qui servono a farle vedere e provare.
- Le domande sono quelle vere dell'app, scelte con `fa-domande.mjs`.

## I file

| File | Che cosa fa |
|---|---|
| `gioco.js` | Le regole della partita in due, senza schermo: si possono provare a parte. |
| `solo.js`, `partita.js` | Le due partite: schermate, tocchi, tempi. |
| `monte.js`, `montagna.mjs`, `parete.js`, `torre.mjs`, `pezzi/` | I disegni: la montagna, le due pareti, gli strumenti. |
| `marionetta.js`, `palco.js` | Rally che si arrampica, e il palco con il suo orologio. |
| `modello.html`, `stile.css`, `fa.mjs` | Mettono tutto in un file solo: `esce/scalata.html`. |
| `prova-*.mjs`, `ricontrolla.py` | Le prove: partite intere con tocchi veri, uscite a metà, conti rifatti in Python. |
| `conti/` | Il controllo delle regole: conti esatti, partite simulate, `rapporto.json` con quello che non torna. |
| `film.mjs`, `regia-film.mjs`, `monta-film.mjs`, `panorama.mjs`, `manifesto-due.mjs` | Filmati e manifesti. |

## Rifarla

I percorsi dentro gli script puntano alla cartella di lavoro di quel giorno: vanno cambiati prima di usarli.

```
node fa-domande.mjs                # sceglie le domande dall'app
node fa.mjs                        # esce/scalata.html
node prova-conti.mjs               # le regole
node prova-partite.mjs due 4 402 874 31
node prova-partite.mjs uno 1 375 667 34
python3 ricontrolla.py             # rifà i conti delle partite provate
```

## Prima di metterla nell'app

1. Il nuovo capitale e i record da convertire (DECISO) toccano `dev/ordine/p47_arena.js`: vedi il documento, punto 1.
2. Le regole in due aspettano un sì. Quello che non torna, e il rimedio più piccolo per ognuno, è in `conti/rapporto.json`.
3. Le domande devono uscire dal motore dell'app, con lo stesso seme per tutti e due.
4. Con gli amici, dal vivo, risposte e scelte segrete le tiene il server.
