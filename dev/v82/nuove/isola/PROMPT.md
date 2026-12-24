# Prompt di lavoro · La zecca di Sardi, la prima isola di Centcraft

Scritto il 24 dicembre 2026, prima di cominciare. È il metro con cui si giudica il risultato: se una cosa non serve a quello che c'è scritto qui, non si fa.

## Chi sei e che cosa devi fare

Sei chi disegna e programma la nuova home di Centcraft, l'app per imparare la finanza partendo da zero. Devi costruire **la prima isola**: il posto dove vive il corso «Basi della finanza», cioè «I miei soldi» (Ba1, 7 capitoli, 31 lezioni) e «Prima di investire» (Ba2, 8 capitoli, 31 lezioni). Va nell'app vera, al posto del palazzo, senza perdere niente di quello che il palazzo sa fare.

Chi la usa ha il telefono in mano, cinque minuti e nessuna base. Deve capire in tre secondi dove si trova, che cosa ha già fatto e che cosa può fare adesso. E deve avere voglia di tornare domani per vedere che cosa si accende.

## L'idea in quattro righe

Sardi, circa 550 a.C.: qui il re Creso fa battere le prime monete d'oro e d'argento, con sopra un leone e un toro. È notte ed è tutto spento. Rally arriva con una lanterna.

1. **Una lezione accende una lucerna** lungo la strada che fa il giro dell'isola: 62 lezioni, 62 lucerne. Il posto lì accanto riprende colore un pezzo alla volta.
2. **Un capitolo diventa una moneta**: superi il test, dai tre colpi di maglio e la moneta con il disegno del capitolo è tua.
3. **Una faccia finita fa arrivare il giorno**: con le 7 monete di «I miei soldi» è l'alba, con le 15 è giorno pieno.
4. **Il posto intero diventa la moneta speciale**: l'isola si trasforma nel rilievo inciso su una moneta che non si può avere in altro modo.

## Che cosa non si tocca

- **Rally resta com'è.** È il protagonista. Le sue figure escono dal suo kit (`dev/video/rally4.js` e `rally_mosse.js`), senza ritocchi.
- **Il palazzo resta.** Il codice non si cancella e si può tornare indietro. Una copia dell'app di oggi sta nel ramo `backup/centcraft-2026-12-24-palazzo-59c16cb`.
- **I progressi di chi già studia restano.** Le luci sono le lezioni finite, come prima. Chi aveva già messo dei tetti trova le monete da battere, non le perde.
- **Le lezioni non cambiano**, cambiano solo le parole che parlano di stanze, tetti e palazzi.
- Solo in italiano, come il resto delle lezioni nuove.

## Il posto

L'isola è una moneta appoggiata sul mare. Come ogni moneta ha due facce: davanti la zecca, dove i soldi nascono; dietro il mercato, dove i soldi girano. Si gira con un dito. Al centro, sull'altura, c'è il maglio che batte le monete, con in cima il leone e il toro d'oro. Intorno corre la strada con le lucerne, e sulla strada si affacciano quindici posti, uno per capitolo.

Ogni posto è **vero** e c'entra con quello che si studia lì. Il fatto si legge toccando il posto. Ogni fatto ha la sua fonte, e quello che è solo un'ipotesi è scritto come ipotesi.

| Capitolo | Posto | Il fatto | Fonte |
|---|---|---|---|
| Ba1·1 I soldi nel tempo | Il Pattolo | Il fiume portava polvere d'oro dalla montagna e passava in mezzo al mercato | Erodoto V, 101 |
| Ba1·2 Entrate e uscite | La raffineria | Entrava una lega d'oro e argento, uscivano due metalli puri: i forni sono stati ritrovati | Scavi di Sardi, prima metà del VI secolo a.C. |
| Ba1·3 Lo stipendio | La paga dei soldati | Forse le prime monete servivano a pagare i soldati (ipotesi) | R. M. Cook, 1958 |
| Ba1·4 La banca e i pagamenti | Il tempio | Senofonte lasciò una somma in custodia al tempio di Artemide a Efeso prima di una guerra | Anabasi V, 3 |
| Ba1·5 Debiti e prestiti | Il muro del debito | Mnesimaco ebbe in prestito 1.325 stateri d'oro dal tempio: il contratto è inciso sul muro | Tempio di Artemide a Sardi, fine del IV secolo a.C. |
| Ba1·6 La casa | Le case di canne | Quasi tutte le case erano di canne: un soldato diede fuoco a una e bruciò la città | Erodoto V, 101 |
| Ba1·7 Proteggersi | Le mura e il leone | Un re portò un leone intorno alle mura per proteggerle e saltò un punto troppo ripido: i Persiani salirono da lì | Erodoto I, 84 |
| Ba2·1 Gli strumenti | Il mercato | I Lidi furono i primi a coniare oro e argento e i primi a vendere al dettaglio | Erodoto I, 94 |
| Ba2·2 Rischio, tempo e costi | Il tavolo dei dadi | I Lidi dicevano di avere inventato i dadi durante una carestia: un giorno giocavano, il giorno dopo mangiavano | Erodoto I, 94 |
| Ba2·3 Investire passo passo | La collina di Aliatte | La tomba del padre di Creso è una collina costruita a mano, alta più di 60 metri | Erodoto I, 93; scavi di Bin Tepe |
| Ba2·4 La testa dell'investitore | L'oracolo | «Distruggerai un grande impero»: Creso attaccò, e l'impero era il suo | Erodoto I, 53 e 91 |
| Ba2·5 La pensione | Il platano di Serse | Un platano così bello che il re lo ornò d'oro e gli lasciò un custode | Erodoto VII, 31 |
| Ba2·6 Leggere un'azienda | La bottega del profumo | Il profumo di Sardi viaggiava per il Mediterraneo in un vasetto tutto suo, e altrove lo imitavano | Metropolitan Museum; scavi di Sardi |
| Ba2·7 L'economia intorno | La Strada Reale | Da Sardi a Susa: 111 stazioni, tre mesi di cammino | Erodoto V, 52-53 |
| Ba2·8 Capire le notizie | La posta a cavallo | Messaggeri che si davano il cambio, fermati né dalla neve né dalla notte | Erodoto VIII, 98 |

## Come funziona, stato per stato

- **Lucerna spenta**: lezione da fare. **Accesa**: lezione finita. **Fioca**: è ora di ripassarla (stessi giorni di oggi: 1, 3, 7, 16, 35, 80). **Viola**: finito anche il livello universitario.
- **Posto**: ha più pezzi, e ogni lezione ne accende una parte. Con tutte le lezioni è acceso per intero.
- **Moneta**: vuota finché il test non è superato; da battere quando il test è superato; battuta dopo i tre colpi. Se chiudi l'app a metà, la moneta ti aspetta.
- **Cielo**: ogni moneta schiarisce il cielo di un passo.
- **Tasto in basso**: uno solo, e sa già che cosa fare. Ordine: batti la moneta che hai già guadagnato, fai sorgere il sole se hai tutte le monete della faccia, riaccendi (al massimo cinque domande e una volta al giorno), prossima lezione, test, prossimo posto, prossima materia.

## I momenti che devono riuscire

1. **La prima volta.** Buio, mare, stelle. Si vede solo Rally con la lanterna accanto alla prima lucerna. Una frase e un tasto.
2. **Torni da una lezione.** La lucerna si accende davanti a te, il pezzo riprende colore, Rally fa un passo avanti sulla strada.
3. **Batti la moneta.** La vista va al maglio. Tre tocchi, tre colpi: a ogni colpo il disegno esce di più. Poi la moneta vola al suo posto.
4. **L'alba.** Con l'ultima moneta della prima faccia il cielo cambia, l'isola diventa metallo e diventa la moneta speciale.
5. **Dopo tre giorni.** Due lucerne fioche, e in mezzo minuto le riaccendi.
6. **La collezione.** Si vede che cosa hai, che cosa manca e che cosa sai grazie a ogni moneta.

## Stile

Lo stesso dell'app: contorno nero, colori piatti e pieni, forme tonde da giocattolo, carattere Bricolage, tasto scuro in basso. Il buio è blu e lilla, mai nero: le forme si devono leggere anche spente. Il colore acceso è caldo. Quello che conta si vede a 390 punti di larghezza, dentro Safari con le barre in vista (390 × 620).

Le frasi sono corte, intere, con parole di tutti i giorni. Niente battute sui soldi delle persone, niente paragoni con cose che non c'entrano.

## Tecnica e limiti

- Un modulo con la stessa porta del palazzo: riceve lo stato, chiama le azioni, non sa niente dell'app.
- Tre dimensioni vere, disegnate sul telefono con un motore piccolo scritto per questo (niente librerie da mezzo megabyte). I modelli si preparano prima e arrivano già pronti in un file solo.
- In tutto meno di 1,5 MB in più, e dopo la prima apertura funziona senza rete.
- Primo disegno entro un secondo e mezzo su un telefono medio. Se il telefono fatica, si abbassa la definizione da sola. Quando l'isola non si vede, non si disegna niente.
- Se il telefono non sa disegnare in tre dimensioni, si apre il palazzo.
- Chi ha chiesto meno movimento vede l'isola ferma, con tutto quello che serve.
- Ogni posto si raggiunge anche con la tastiera e con il lettore di schermo.
- Deve valere per gli altri sedici luoghi: aggiungerne uno vuol dire un modello e una tabella come quella sopra, non altro codice.

## Che cosa non fare

- Non mettere sullo schermo più di un posto di cui preoccuparsi: il prossimo passo è uno.
- Non premiare a caso. Ogni luce, moneta e colore vuol dire una cosa che hai imparato.
- Non spegnere mai quello che uno ha acceso: una luce da ripassare diventa fioca, non buia.
- Non far aspettare: ogni animazione si può saltare con un tocco.
- Non dare per provato quello che non è stato provato.

## Le prove da superare

1. Un'app nuova: dalla prima domanda alla prima lucerna accesa, senza istruzioni.
2. Ogni stato dell'elenco qui sopra, fotografato a 390×844, 390×620, 320×568, su tablet e su computer.
3. Chiudere e riaprire in ogni punto: niente si perde e niente si ripete.
4. I test dell'app passano tutti; gli altri corsi restano identici.
5. Niente testo tagliato, niente cose una sopra l'altra, niente errori nella console.
6. Senza tre dimensioni, senza rete e con meno movimento: si studia lo stesso.
7. Dopo la prova, un giudizio onesto: che cosa è riuscito e che cosa no.
