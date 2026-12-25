# La mappa ripensata: cinque città, le Basi davanti

È nell'app dal 25 dicembre 2026, al posto dei sedici monumenti (`../monumenti-prima/`). Qui restano i ferri del banco di prova.

Perché: sedici luoghi uguali più gli obiettivi facevano confusione, e le Basi non si trovavano.

## Le regole
- Cinque città, le aree che l'app ha già: Basi, Mercati, Aziende, Portafoglio, Economia e regole. Una sola aperta, le altre chiuse a striscia.
- Le Basi stanno sempre in cima, con scritto «Da qui si comincia».
- Un solo cartello giallo in tutta la mappa: l'argomento da cui si riprende. Rally sta lì. Se la città è chiusa, sulla sua striscia c'è «Sei qui».
- La spunta vuol dire «finito» e arriva quando il colore è salito, non prima. Finita una città, si apre da sola quella dopo.
- Niente obiettivi, tappe numerate e luna. I 19 corsi avanzati stanno nel foglio di ogni argomento («Poi, per andare a fondo»); l'obiettivo si cambia dal Profilo e dalla ricerca.

## I file
- `zone.js`, `zone.css`, `zone-paesaggi.js`, `zone.json`: la mappa, sta in `../../sito/`. Per usare il banco vanno copiati qui.
- `zone-app.mjs`: il giro nell'app vera, con dita vere.
- `zone-dati.mjs`: scrive `zone.json` partendo da `../monumenti-prima/monumenti.json`.
- `prova.html`, `prova.js`, `leggi.json`, `server.mjs`: il banco (`?stato=nuovo|ba1|meta|basi|quasi|mercati|tutto&apri=…&k=…`).
- `dita.mjs L A [parte]` e `ditatutte.sh 393x760 …`: tocchi veri, anche doppi e impazienti. `foto.mjs`, `singole.mjs`, `attimi.mjs`: foto.
- `sola.js` e `fa-prova.mjs`: la prova da toccare in un file solo. `film.mjs`: il filmato. Questi usano cartelle di appoggio fuori dal progetto: i percorsi vanno adattati.

## Ancora da provare
Su un iPhone vero: il colore che sale, il telefono girato, «Riduci movimento», l'app aperta dalla schermata Home.
