# La scalata: una prova, non ancora nell'app

Nasce dalle «Istruzioni per Claude Code: le Sfide di Centcraft» (25 dicembre 2026) e dalla richiesta «prova a fare la scalata, almeno i render». Niente di questa cartella è collegato all'app.

## Che cosa c'è

- **Da solo.** Una montagna sola, dal prato alla vetta: ogni risposta giusta è un pezzo di sentiero. Si parte da 100.000 € finti (DECISO) e il milione e i dieci milioni hanno una festa loro.
- **In due contro Rally.** Una torre sola, tu da una parte e lui dall'altra: quanto investire, le buste, la leva, le opzioni, il prestito, la frase finale. Le regole sono una PROPOSTA: qui servono a farle vedere e provare.
- Le domande sono quelle vere dell'app, scelte con `fa-domande.mjs`.

## I file

| File | Che cosa fa |
|---|---|
| `gioco.js` | Le regole della partita in due, senza schermo: si possono provare a parte. |
| `solo.js`, `partita.js` | Le due partite: schermate, tocchi, tempi. |
| `monte.js`, `montagna.mjs`, `parete.js`, `torre.mjs`, `pezzi/` | I disegni: la montagna, le due pareti, gli strumenti. |
| `marionetta.js`, `palco.js` | Rally che si arrampica, e il palco con il suo orologio. |
| `modello.html`, `stile.css`, `fa.mjs` | Mettono tutto in un file solo: `esce/scalata.html`. |
| `prova-*.mjs`, `ricontrolla.py` | Le prove: partite intere, uscite a metà, 200.000 finali simulati, conti rifatti in Python. |
| `dita/` | Le prove con le dita: doppi tocchi, tocchi tra due risposte, telefono girato, movimento ridotto, testo grande, tastiera. |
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
node prova-racconto.mjs            # la frase finale regge in 200.000 partite (prima: cp gioco.js gioco.cjs)
node dita/prova.mjs doppi 180      # anche: mezzo, gira, ics, calmo meta, sotto
bash prove.sh                      # tutte insieme, due alla volta
node conti/rally-finale.mjs        # quanto è forte ognuno dei tre Rally
```

## Scelte della prova che il documento non dice

- Chi va a zero due volte ha perso, anche se l'altro finisce a zero. A parità di euro vince chi ha risposto più in fretta, e il finale lo dice.
- All'ultima domanda il prestito non arriva: non servirebbe.
- La put su di te ridà al massimo quello che hai perso nelle ultime tre domande: capitale dopo il premio meno capitale dopo la nona, prestito escluso.
- Le domande sono 3 facili, poi 1 facile e 2 medie, poi 3 difficili. La facile nel secondo blocco serve a Rally sveglio, che usa la leva solo su quelle: senza non la userebbe mai, con due andrebbe a zero nel 36% delle partite invece che nel 20%.
- Da solo tutto è come nell'app di oggi, tranne il capitale. Cambia solo come si presenta: copertura e diversifica si accendono e si spengono, e si pagano quando si conferma.
- La frase «A mente basta la differenza» e la definizione di dividendo sono state messe in testa qui, in `fa-domande.mjs`: per l'app vera vanno corretti nel motore, `dev/ordine/p44_motore.js`, anche in inglese.

## Prima di metterla nell'app

1. Il nuovo capitale e i record da convertire (DECISO) toccano `dev/ordine/p47_arena.js`: vedi il documento, punto 1.
2. Tre correzioni consigliate alle regole in due, provate con i conti (`conti/rapporto.json`, `conti/rally-finale.mjs`, `conti/put_nona.py`) ma non ancora nella prova: con la leva si investe al massimo il 40%; la put su di te ridà metà di quello che hai perso nelle ultime tre domande, al massimo il 30% del capitale, senza guardare quante ne hai indovinate; Rally spericolato risponde giusto all'80% e non all'85%.
   Le regole in due aspettano un sì. Quello che non torna, e il rimedio più piccolo per ognuno, è in `conti/rapporto.json`.
3. Le domande devono uscire dal motore dell'app, con lo stesso seme per tutti e due.
4. Con gli amici, dal vivo, risposte e scelte segrete le tiene il server.
