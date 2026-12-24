# Come Rally: prova di stile (24 dicembre 2026)

Disegni fatti con le regole del disegno di Rally. È una prova: **niente di questa cartella entra nell'app** finché lo stile non viene scelto.

La regola, letta da `sito/rally/calmo.svg`:
- ogni forma ha tre tinte piatte: ombra sotto, luce spostata in alto a sinistra, un lampo piccolo;
- niente contorno nero, niente sfumature;
- forme tonde e larghe; l'ombra di un pezzo su un altro è la stessa forma spostata, al 50%;
- a terra un ovale nero al 18%, come il suo.

I file:
- `mano.mjs`: le tinte e i ferri (`vol`, `su`, `moneta`, `occhio`).
- `oggetti.mjs`: sei oggetti disegnati a mano. `luoghi.mjs`: il palazzo e l'interno della banca. `costume.mjs`: visiera e papillon senza contorno.
- `converti.mjs`: applica la regola da solo ai 213 disegni di `sito/oggetti.js`. Provato su tutti: si riconoscono tutti, più semplici di quelli a mano.
- `esporta.mjs`: scrive le immagini nella cartella `pronti/`, alla misura dell'app.

Prima di lanciarli: `mkdir -p prove pronti`. Serve Playwright, già installato nell'ambiente.
