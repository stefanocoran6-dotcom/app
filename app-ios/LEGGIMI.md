# FinLearn per iPhone

L'app per iPhone è l'app del sito dentro un "guscio" ([Capacitor](https://capacitorjs.com) 8): le pagine non si scaricano da internet, stanno dentro l'app.
Il codice dell'app è uno solo (la cartella principale e `dev/ordine`): questa cartella aggiunge solo il guscio e il modo di prepararlo.

## Cosa c'è qui

- `prepara.mjs` riempie la cartella `www` (non salvata su GitHub) con le pagine che vanno dentro l'app. Sono gli stessi file del sito, con tre differenze:
  1. React, Tailwind, KaTeX e i caratteri, che il sito prende da altri siti, qui stanno dentro l'app (`www/vendor`): l'app si apre anche senza rete e per partire non chiama nessun altro sito;
  2. niente service worker: i file sono già sul telefono;
  3. `config-app.js` scrive l'indirizzo del sito (`FL_WEB`). Da lì arrivano le notizie del giorno, lì c'è l'arbitro delle sfide dal vivo e lì portano i link mandati agli amici.
  Ogni sostituzione deve trovare esattamente quello che cerca: se il sito cambia (una versione di React, un indirizzo), `prepara.mjs` si ferma e dice cosa non trova.
- `ios/` è il progetto Xcode (Swift Package Manager, iOS 15 o più recente, solo iPhone, solo in verticale). Icona e schermata di avvio vengono dal disegno di sempre (`favicon.svg`, `icon-192.png`).
- `prova/` è la prova sul simulatore: `prova.js` è il copione che gira dentro l'app, `regista.mjs` accende l'iPhone simulato, fa le foto e scrive il resoconto.

## Nel codice dell'app

`FL_NATIVA` e `FL_WEB` (in `dev/ordine/p00_base.js`) dicono se l'app gira dentro il guscio e qual è l'indirizzo del sito. Sul sito `FL_NATIVA` è falso e tutto va come prima.
Le parti che li usano: l'arbitro e il link delle sfide dal vivo (`p55_live.js`), il link delle sfide a distanza (`casaApp` in `p47_arena.js`), le notizie (`p37_news.js`), «Scarica i miei dati», che nell'app passa dal foglio Condividi (`p50_more.js`).
Su Cloudflare: l'arbitro accetta i collegamenti da `capacitor://localhost` (l'app, vedi `ORIGINI` in `sfide/wrangler.jsonc`) e le notizie si possono leggere da fuori (`sfide/prepara-sito.mjs`).

## Provare sul simulatore

Non serve un Mac: ogni invio sul ramo `ios` fa partire `.github/workflows/ios-simulatore.yml` su un Mac di GitHub.
Il lavoro costruisce l'app per il simulatore, accende in locale l'arbitro delle sfide, apre l'app su un iPhone simulato e la fa girare con il copione
(benvenuto, tre domande, prima lezione, home con le notizie, sfida dal vivo con il link d'invito, impostazioni, «Scarica i miei dati»).
Foto e resoconto finiscono nell'etichetta git `ios-prova`:

```
git fetch -f origin tag ios-prova
git show ios-prova:prova.log
```

Solo per la prova, l'app può parlare con 127.0.0.1 (l'arbitro di prova e il regista): lo aggiunge il lavoro su GitHub, non sta nel progetto.

## Preparare l'app a mano (su un Mac)

```
cd app-ios
npm ci
FL_WEB=https://indirizzo-del-sito node prepara.mjs
npx cap sync ios
npx cap open ios
```

## Cosa manca per TestFlight e l'App Store

- L'account sviluppatore Apple, e una chiave di App Store Connect nei segreti del repository: con quella GitHub firma l'app e la manda ad Apple.
- L'indirizzo del sito per l'app vera come variabile del repository (non nel codice finché il repository è pubblico).
- Il codice dell'app (`app.finlearn.ios`) e il nome sull'App Store: si fissano quando si registra l'app, poi non si cambiano più.
- Il collegamento a OpenRouter dall'app: oggi si può solo incollare la chiave (il ritorno da openrouter.ai alla pagina non arriva nell'app).
- I link delle sfide aperti direttamente nell'app (oggi si aprono in Safari, nel sito), e le notifiche.
- Una copia dei progressi anche nella memoria dell'app, oltre a quella della pagina.
- Pagina della privacy, foto e testi per lo store.
