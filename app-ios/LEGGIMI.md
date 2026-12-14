# Centcraft per iPhone

Il progetto Xcode usa Capacitor 8 e Swift Package Manager. È configurato per iPhone in verticale con iOS 15 come versione minima di progetto. Il ramo `ios` è distinto da `main`. Il simulatore si avvia con ogni push su `ios`, senza firma e senza invio ad Apple.

## Preparazione

Su un Mac con Xcode e Node 22, dalla cartella `app-ios`, esegui

```sh
npm ci
npm run sync
npx cap open ios
```

Per cambiare server si può impostare la variabile `FL_WEB` su un’origine HTTPS senza percorso. Il valore predefinito è il sito di produzione. La preparazione ricostruisce `sfide/sito` e `app-ios/www` dai sorgenti del ramo corrente. Queste due cartelle sono generate e vengono sostituite a ogni build.

- La versione 82 include Rally, l’animazione vettoriale e le cinque schede. Le pagine, i caratteri, le formule e le librerie grafiche sono locali. Le funzioni online, incluse le risposte dei servizi AI, richiedono rete ed eventuale configurazione.
- Gli adattamenti di `prepara.mjs` valgono per la copia iOS in italiano e inglese. I moduli usano percorsi relativi. La vista usa gli spazi di sicurezza indicati dal dispositivo. Il lancio di sistema usa il verde della sigla.
- L’app legge le notizie pubbliche dal sito. Se la richiesta fallisce, scade o restituisce un errore, legge l’edizione inclusa nella build. Le partite in diretta usano il server WebSocket del sito. Gli inviti condividono l’URL web.
- I progressi sono locali. Per recuperarli da Safari usa «Profilo», «I miei progressi», «Scarica i miei dati». Nell’app usa la funzione di ripristino con quel file. Prima di importare salva anche eventuali progressi già presenti nell’app. Il ripristino sostituisce i progressi sul dispositivo.

## Controllo sul simulatore

Il flusso GitHub Actions `ios-simulatore.yml` usa il server locale e `node prepara.mjs --prova`. Solo questa modalità include `prova.js`. Il percorso di prova controlla la sigla, il primo accesso, la lezione, la barra inferiore, News, AI Coach, la creazione di una sfida e il link di invito. Le foto consentono di controllare l’esportazione. Il test non invia messaggi né attiva servizi AI.

Controlla il commit nel file `macchina.txt`, il risultato finale in `prova.log` e le foto del tag `ios-prova`. Il flusso conserva i risultati anche in caso di errori. Il solo stato verde del job non certifica l’esito.

```sh
git fetch -f origin tag ios-prova
git show ios-prova:macchina.txt
git show ios-prova:prova.log
```

## Prima di distribuire

1. Confermare il titolare dell’account Apple Developer, il team e l’identificativo univoco. `app.finlearn.ios` è il valore provvisorio già usato per le prove. Allineare configurazione Capacitor e progetto Xcode prima di registrare il bundle e creare l’app in App Store Connect.
2. Configurare una build Release separata su macOS con firma Apple Distribution e profilo App Store. Conservare materiale di firma e chiavi solo in segreti protetti. Usare un numero di build crescente. Non distribuire mai la build di prova del simulatore.
3. Verificare su dispositivo l’avvio offline, il ripristino dei progressi, le aree sicure, la tastiera, il foglio Condividi, la modalità «Riduci movimento», l’audio e i link. Oggi gli inviti si aprono nel sito. In app è possibile inserire il codice.
4. Prima di aprire l’accesso agli utenti verificare autenticazione e consenso per i fornitori esterni dell’AI Coach, conservazione delle credenziali, privacy, eventuali acquisti Pro e ripristino degli acquisti. Il ritorno automatico dall’autorizzazione web di OpenRouter è da completare.
5. Inviare prima a TestFlight, raccogliere i risultati su iPhone, poi completare la scheda, le informazioni su privacy e supporto e la revisione App Store.
