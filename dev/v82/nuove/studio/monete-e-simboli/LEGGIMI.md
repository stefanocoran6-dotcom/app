# Monete e simboli: una prova, non ancora nell'app

Qui ci sono i disegni e la proposta del 25 dicembre 2026. Niente di questa cartella è collegato all'app: `sfide/prepara-sito.mjs` non la guarda.

## L'idea

- **Palazzo** = un capitolo. C'è già nell'app.
- **Simbolo vero** = la fine della strada. Nasce bianco e prende un pezzo di colore a ogni capitolo finito.
- **Moneta** = la strada finita. La zecca la batte quando il simbolo è tutto a colori. Sul retro ci sono Rally, il nome e il giorno.

## Le regole delle monete

1. La moneta è la prova di quello che sai, non un soldo da spendere. Non vale denaro, non si vende, non si scambia.
2. Sale e non scende: coniata, anello d'argento (almeno 35 giorni dopo, 10 domande), anello d'oro (almeno 80 giorni dopo l'argento).
3. La prima è una sorpresa alla fine della prima lezione. Non si annuncia. Le altre non si usano come esca: niente «ti manca poco alla moneta». I premi promessi in cambio possono togliere la voglia (Deci, Koestner e Ryan, 1999).
4. Mai: bustine a sorpresa, estrazioni, vendite, scambi, monete a tempo che non tornano più, monete per i giorni di fila, per le gare o per gli amici invitati.
5. Quelle legate a una data sono al massimo una al mese e restano in archivio.

## Che cosa c'è

| Cartella | Contenuto |
|---|---|
| `simboli/` | I sedici simboli, uno per ogni strada gratuita. `testi.py` ha nomi, storie e permessi. |
| `zecca/` | Le monete. `zecca.mjs` le costruisce, `gira.mjs` le gira, `anello.mjs` fa gli anelli, `rovescio.mjs` il retro. |
| `copia/` | La prova montata in una copia dell'app, i fogli, il filmato e la pagina da toccare. |
| `harness/` | Il banco che apre la copia dell'app in un browser, per fotografarla e filmarla. |

`GUIDA.md` in `simboli/` e in `zecca/` spiega come disegnarne altri con la stessa mano.

## Rifarla

```
bash copia/tutto.sh
```

Prima serve `node sfide/prepara-sito.mjs`, perché `monta.mjs` copia `sfide/sito`. La copia finisce in `copia/sito/`, che git ignora. L'ultimo passo disegna le diciassette vedute della città, una per ogni strada finita.

La pagina da toccare è `copia/vetrina/esce/index.html`, con accanto la cartella `citta/`.

Per il filmato:

```
node copia/pezzi/panorama.mjs film copia/fotogrammi/citta 7.5
node copia/film.mjs x.mp4 a1,a2,a3,a4,simboli,parata
node copia/incolla.mjs film.mp4 citta,a1,a2,a3,a4,simboli,parata
```

## Prima di metterli nell'app

- **Permessi.** I simboli segnati «cautela» in `simboli/testi.py` vanno chiesti a chi li gestisce, prima di far pagare l'app. In Italia lo dicono gli articoli 107 e 108 del Codice dei beni culturali. Nessuna fonte trovata dice se un cartone conta come riproduzione, ma nel 2026 la Corte d'appello di Firenze ha condannato Netflix per un David messo al computer in un film. Serve un avvocato.
- **Marchi.** «Tower of London», «Bretton Woods» e «Bank of England» sono marchi: si raccontano nella storia, non si usano per vendere.
- **Mai disegnare** la facciata della Borsa di New York, «Charging Bull», «Fearless Girl», Palazzo Mezzanotte, «L.O.V.E.» di Cattelan, la Torre Eiffel illuminata di notte.
- **Fonti.** Sono in `copia/fonti-scelte.json`, almeno una per disegno. Sono state lette nei risultati di ricerca, non per intero: vanno aperte e controllate. Quattro controlli separati hanno provato a smentire ogni frase, e le correzioni sono già dentro.
- **Confronto con le foto.** I luoghi sono disegnati dalle descrizioni, non da fotografie. Da controllare: numero di trifore, archetti e merli della Rocca Salimbeni, cime delle torri e ali di Urbino, abside e finestre della fortezza di Londra, colonne e porte della Banca d'Inghilterra, tetti e colori delle Borse di Osaka e Amsterdam. Fra le monete: il verso del ventaglio in basso nel koban, il bordo del gettone. Il sottosuolo di Fort Knox è inventato, e la scheda lo dice.
- **Scritte in cinese e giapponese.** Vanno fatte vedere a qualcuno che le legge.
- **Partire in piccolo.** Tre monete: quella del primo giorno e le due delle Basi della finanza.

## Prima di accendere una versione a pagamento

- Servono account veri: oggi i progressi vivono solo sul telefono.
- Va chiesta l'età. In Italia sotto i 14 anni serve il consenso di un genitore per i dati e per l'intelligenza artificiale (legge 132 del 2025, articolo 4).
- Dal 19 giugno 2026 chi vende online deve offrire un pulsante per il recesso: da far controllare all'avvocato.
- Su App Store e Google Play di solito si paga passando da loro, e loro trattengono una parte.
- Le versioni vecchie `/v80` e `/v81`, che stanno nello stesso sito, mostrano un prezzo mensile diverso (5,99 €).
