# Backup: la versione del 24 dicembre 2026

La versione di Centcraft che era online il 24 dicembre 2026 è il commit **`d712589`** di `main`, con il titolo «Unisce main (città v82 e notizie fino al 24 dicembre) alla zecca di Sardi».

La nuova versione si sviluppa nel ramo `claude/trusting-franklin-dfnqr1` e parte da lì. È online dal 24 dicembre 2026, ore 22:05: il commit `babe2ae` di `main`, con le Basi della finanza («I miei soldi» e «Prima di investire») rifatte nei testi e nei disegni.

I disegni in 3D di quella versione sono stati scartati e rifatti nello stile di Rally. Chi li rivolesse li trova, sorgenti compresi, nel commit `babe2ae`. L'ultima versione online con i disegni in 3D, notizie del 25 dicembre comprese, è il commit `d6e76da`: i disegni di Rally sono andati online il 25 dicembre 2026.

La città dei monumenti (Torre Eiffel, Pisa, Rialto…), il corso «Fondi ed ETF» riscritto e la scritta «Capitolo 1 di 7» sono arrivati dopo, il 25 dicembre 2026. L'ultima versione online senza di loro è il commit `955ba24`. Per rimettere solo la città di prima, senza toccare il resto, basta che in `dev/v82/nuove/sito/apri.js` la funzione `citta` usi direttamente l'elenco delle strade (`inCitta`).

La mappa con cinque città e le Basi davanti ha preso il posto dei sedici monumenti la sera del 25 dicembre 2026. L'ultima versione online con i sedici monumenti è il commit `6c6c92f`; i suoi sorgenti sono in `dev/v82/nuove/studio/monumenti-prima/`.

Il corso «Azioni» riscritto (50 lezioni) è arrivato dopo la mappa nuova. L'ultima versione online senza di lui è il commit `03f8dd9`.

Il primo capitolo di livello università («Quanto vale una cosa che paga per sempre?») è andato online il 26 dicembre 2026. L'ultima versione online senza di lui è il commit `2cb64ce`.

`725c4cb`: ultima versione con la tastiera grigia negli esercizi e la lezione 1 di prima (26 dicembre 2026). Chiedere «torna alla calcolatrice di prima».

`b52f829`: ultima versione con la mappa a cinque città e i monumenti (notizie del 28 dicembre 2026). Dopo arriva la mappa degli argomenti: 22 materie, 154 argomenti, disegnata da chi ha ideato l’app. I capitoli sono gli stessi, raccolti in un altro ordine: i codici non cambiano e i progressi restano. I file della mappa a cinque città (`zone.js`, `zone-paesaggi.js`, `zone.css`, `zone.json`) sono ancora in `dev/v82/nuove/sito/`, ma non vanno nel sito; la pagina che li apriva era `vie.js`, in quel commit. Chiedere «torna alla mappa con le città».

Di `b52f829` c'è anche un archivio completo, `Centcraft-backup-2026-12-28.zip`, mandato in chat il 28 dicembre 2026: ricostruito da zero dallo zip, passa tutti i test di quella versione. Per averne uno uguale: `git archive --format=zip b52f829`.

## Per tornare indietro

Basta chiedere a Claude «torna alla versione del backup d712589». A mano: un commit nuovo su `main` con i file di quella versione, senza cancellare la storia.

```
git checkout main && git pull
git checkout d712589 -- .
git commit -m "Torna alla versione del 24 dicembre" && git push origin main
```

Prima di inviare, cambiare il nome `CACHE` in `dev/v82/build.mjs`, altrimenti i telefoni che hanno già salvato la versione nuova possono tenersela. Cloudflare ripubblica da solo in circa un minuto. Le notizie uscite dopo il 24 dicembre vanno rimesse: stanno in `notizie.json` e `notizie/`.

## I progressi di chi studia

La nuova versione aggiunge solo campi nuovi al salvataggio `fl2_state` e non cambia quelli che c'erano. Quindi chi torna alla versione di prima ritrova lezioni, note e segnalibri.
