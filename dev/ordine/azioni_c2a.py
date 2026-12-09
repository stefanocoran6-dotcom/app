# Capitolo 2 di «Azioni», parte 1: chi paga, e quanto resta. Standard di dev/SCRITTURA.md. I numeri stanno in azioni_dati.py.
from lezioni_lib import Q, P, G, BK, N, LF, PONTE

LEZIONI = [
  # ---------------------------------------------------------------------------------------------------
  LF('az-2-01', '+60', 'Chi paga, e per che cosa', 9, [
    G("Velonda incassa 300 milioni l'anno: 240 dalle bici nuove, 60 da batterie, ricambi e riparazioni. Tolto quello che costano i pezzi, quale parte di quello che le resta viene da quei 60 milioni?",
      "**Due quinti.** Su una bici nuova, tolti telaio, motore, batteria e montaggio, a Velonda resta il 30% del prezzo. Su ricambi e riparazioni resta l'80%: un pezzo di ricambio costa poco da fare, e chi ha già la bici lo compra lì.\n\nCosì un quinto dei ricavi porta due quinti di quello che resta. Per capire come guadagna un'azienda non basta sapere che cosa vende: bisogna sapere su che cosa guadagna.",
      options=['Un quinto, come i ricavi', 'Due quinti', "Meno di un quinto: i ricambi sono una cosa piccola"], ans=1, mossa='trappola'),
    P('Che cosa vende, a chi, e quante volte', r'''
Nora ha comprato azioni di Velonda, un'azienda italiana di bici da città ed elettriche. Velonda e le altre aziende della storia sono inventate per questo corso; i casi «È successo davvero» sono reali.

Prima di chiedersi se un'azione costa tanto o poco, Nora vuole capire come l'azienda fa soldi. Le domande sono tre:

• **Chi paga?** Velonda vende ai negozi di bici e, sempre di più, direttamente online.
• **Per che cosa?** La bici, una volta sola. Poi, per anni, batterie, ricambi e riparazioni.
• **Quanto resta?** Su una bici da 3.000 €, dopo i pezzi, restano 900 €. Su 100 € di ricambi ne restano 80.

Le risposte a queste tre domande sono il **modello d'impresa**: il modo in cui un'azienda trasforma quello che fa in soldi.

Due aziende che vendono lo stesso prodotto possono avere modelli diversissimi.'''),
    P('I soldi che tornano', r'''
Le bici vendute negli anni passati sono ancora in strada. Ognuna, prima o poi, ha bisogno di una batteria nuova, di freni, di una riparazione. Sono **ricavi ricorrenti**: tornano senza dover trovare un cliente nuovo.

| | Ricavi | Restano |
|---|---|---|
| Bici nuove | 240 mln | 72 mln |
| Ricambi | 60 mln | 48 mln |
| In tutto | 300 mln | 120 mln |

Quello che resta tolti i pezzi si chiama **margine di contribuzione**: è la parte dei ricavi che serve a pagare tutto il resto, dagli stipendi alla fabbrica, e poi a fare utili.

Ogni bici venduta oggi porta 900 € subito, e poi altri soldi per anni. È lo stesso schema di chi vende la stampante a poco e guadagna sull'inchiostro, o la macchina del caffè e poi le capsule.''', mossa='perche'),
    P('È successo davvero: il negozio che vende tessere', r'''
Costco è una catena americana di grandi magazzini. Per entrare serve una tessera, che si paga ogni anno.

Nell'anno chiuso ad agosto 2025 Costco vende merce per quasi 270 miliardi di dollari. Ma su quella merce tiene poco: tolto quello che la paga, resta circa l'11%, e da lì vanno pagati negozi, stipendi e trasporti.

Le tessere portano 5,3 miliardi. Sembrano pochi, accanto a 270. Ma non costano quasi niente, e il risultato operativo di tutta l'azienda è di 10,4 miliardi: le tessere valgono **circa la metà**.

Il modello è questo: prezzi bassi, che riempiono i negozi di soci contenti, che rinnovano la tessera. Negli Stati Uniti e in Canada la rinnovano più di 9 soci su 10.

Chi guarda solo i 270 miliardi di vendite vede un supermercato. Chi guarda da dove viene l'utile vede un club.''', mossa='mondo', fonte='costco-tessere-2025'),
    P('Il rovescio: i soldi che tornano possono smettere di tornare', r'''
I ricavi ricorrenti piacciono a chi investe: sono più prevedibili. Ma non sono garantiti.

**Dipendono dalle vendite di ieri.** Se per qualche anno Velonda vende meno bici, tra qualche anno ci saranno meno bici da riparare. Il calo arriva in ritardo, quando sembra tutto passato.

**Possono finire ad altri.** Se qualcuno produce batterie compatibili che costano la metà, i clienti di Velonda le compreranno lì. Velonda avrebbe venduto la bici e perso la parte su cui guadagna di più.

**Si possono consumare.** Alzare troppo i prezzi dei ricambi fa guadagnare subito, ma spinge i clienti verso il concorrente alla bici successiva.

Per questo, davanti a un'azienda con ricavi ricorrenti, la domanda è: che cosa lega il cliente a me, e quanto è difficile per un altro prenderselo?''', mossa='rovescio'),
    BK('Una volta sola, o tornano?', ['Una volta', 'Tornano'], [
      ('Una bici Velonda nuova', 0, 'La compri e per anni non ne compri un\'altra.'),
      ('La batteria nuova, dopo qualche anno', 1, 'Chi ha la bici prima o poi la cambia: ricavo che torna.'),
      ('Il tagliando della bici ogni anno', 1, 'Ogni anno, per ogni bici in strada.'),
      ('Le capsule di una macchina del caffè', 1, 'La macchina si compra una volta, le capsule tutti i giorni.'),
      ('Una lavatrice', 0, 'Si cambia dopo molti anni: è una vendita alla volta.')]),
    N(r'''
Su ogni bici nuova a Velonda restano 900 €, tolti i pezzi. Ipotesi: negli anni dopo, ogni bici compra in media batterie, ricambi e riparazioni per 750 €, e su questi Velonda tiene l'80%.

Quanto porta in tutto a Velonda, in euro, una bici venduta?''', 1500, '€',
      r'''
Subito, con la bici: 900 €. Negli anni dopo:

$$750 \times 80\% = 600 \text{ €}$$

In tutto **1.500 €**. Più di un terzo arriva dopo la vendita, e senza dover trovare un cliente nuovo.''', tol=0),
    Q("Due aziende vendono macchine del caffè allo stesso prezzo. La prima guadagna sulla macchina e lascia usare qualunque capsula. La seconda vende la macchina quasi a costo, ma funziona solo con le sue capsule. Che cosa le distingue?",
      ['Niente: vendono lo stesso prodotto allo stesso prezzo', 'Il modello: la prima guadagna una volta, la seconda per tutti gli anni in cui la macchina si usa', 'Il margine: la prima guadagna di più, perché la seconda regala la macchina'], 1,
      "Lo stesso prodotto, due modelli d'impresa. La prima incassa tutto alla vendita. La seconda rinuncia al guadagno sulla macchina per avere un cliente che torna ogni settimana. Per capire quanto vale ciascuna bisogna guardare tutti gli anni, non solo il giorno della vendita.",
      no=["Il prodotto è lo stesso, ma i soldi arrivano in modi diversi: una volta sola, o tutti i mesi.", None, "Sulla macchina sì. Ma la seconda guadagna sulle capsule per anni, e alla fine può guadagnare di più."]),
    Q("Nora legge che un produttore cinese venderà batterie compatibili con le bici Velonda, a metà prezzo. Che cosa guarda per capire quanto è grave per Velonda?",
      ['Quante bici nuove vende Velonda ogni anno, e a che prezzo', 'Quanta parte del margine viene da batterie e ricambi: il 40%', 'Quanto costano le bici del produttore cinese, se ne fa'], 1,
      "La minaccia colpisce i ricavi ricorrenti: 60 milioni su 300, ma 48 su 120 di margine di contribuzione. Se Velonda ne perdesse anche solo una parte, l'utile ne risentirebbe molto più dei ricavi. La domanda successiva è quanto i clienti sono legati alle batterie originali: garanzia, qualità, comodità.",
      no=["Le bici nuove non sono toccate: il produttore vende batterie, non bici. Il colpo è su quello che arriva dopo.", None, "Non vende bici: compete solo sulle batterie. Conta quanta parte del guadagno di Velonda sta lì."], mossa='decisione'),
  ], "Il modello d'impresa risponde a tre domande: chi paga, per che cosa, quanto resta. Velonda prende un quinto dei ricavi da batterie, ricambi e riparazioni, ma da lì viene il 40% del margine di contribuzione: sono ricavi ricorrenti, che tornano dalle bici già vendute. Costco fa lo stesso con le tessere: valgono circa metà del suo risultato operativo. Ma i ricavi ricorrenti possono finire ad altri: conta che cosa lega il cliente all'azienda.",
     idea="Un'azienda guadagna vendendo i suoi prodotti."),

  # ---------------------------------------------------------------------------------------------------
  LF('az-2-02', '%', 'Vendere tanto, guadagnare poco', 9, [
    G("Nordciclo, il concorrente più grande di Velonda, vende per 525 milioni l'anno. Pedalta, il più piccolo, per 120. Su ogni 100 € venduti, quale delle due alla fine tiene di più, come utile?",
      "Pedalta tiene **7,50 €** ogni 100 venduti, Nordciclo **4 €**. Vende meno di un quarto di Nordciclo, ma su ogni euro guadagna quasi il doppio.\n\nQuanto vende un'azienda dice quanto è grande, non quanto è brava a guadagnare. Per quello serve il **margine**: quanto resta ogni 100 € venduti. In questa lezione vedi dove si perde, strada facendo, e perché due aziende dello stesso settore possono avere margini lontanissimi.",
      options=['Pedalta: vende meno, ma su ogni euro guadagna quasi il doppio', 'Nordciclo: con più vendite, guadagna di più su ogni euro', 'Uguale: fanno lo stesso mestiere'], ans=0, mossa='trappola'),
    P('Dove vanno 100 € di bici', r'''
Velonda incassa 300 milioni. Ecco dove vanno, strada facendo.

[fig]

Per ogni tappa si calcola un **margine**: quello che resta, diviso i ricavi.

| Che cosa resta | mln € | Margine |
|---|---|---|
| Tolti i pezzi | 120 | 40% |
| Tolti anche i costi fissi | 24 | 8% |
| Tolti interessi e imposte | 15 | 5% |

Il secondo è il **margine operativo**: quanto rende l'attività, prima di banche e Stato. È il più usato per confrontare aziende che fanno lo stesso mestiere, perché non dipende da quanti debiti hanno.

Ogni 100 € di bici, a Velonda restano 8 € dall'attività e 5 € di utile. Il resto paga pezzi, persone, fabbrica, interessi e imposte.''',
      fig=PONTE([('Ricavi', 300, 'base'), ('Pezzi e montaggio', 180, 'minus'), ('Costi fissi', 96, 'minus'), ('Interessi', 4, 'minus'), ('Imposte', 5, 'minus'), ('Utile', 15, 'tot')], 'milioni', uno='milione', cap='Velonda, un anno: da 300 milioni di ricavi a 15 di utile.'),
      mossa='perche'),
    P('È successo davvero: 13.640 auto contro 5,5 milioni', r'''
Nel 2025 Stellantis, il gruppo di Fiat, Peugeot, Jeep e molti altri marchi, spedisce circa 5,5 milioni di veicoli. Ferrari ne consegna 13.640: per ogni Ferrari, Stellantis spedisce 400 auto. Ricavi e margine operativo:

| | Ferrari | Stellantis |
|---|---|---|
| Ricavi | 7,1 mld € | 153,5 mld € |
| Margine | 29,5% | −0,5% |

Stellantis vende più di 21 volte Ferrari. Ma ogni 100 € di Ferrari lasciano quasi 30 € di risultato operativo; quelli di Stellantis, nel 2025, niente. E il suo margine negativo è già calcolato senza 25 miliardi di costi straordinari, che portano la perdita dell'anno a 22,3 miliardi.

Non è solo un anno storto: nel 2024, un anno normale, il margine operativo di Stellantis era del 5,5%, quello di Ferrari del 28,3%.

Ferrari vende poche auto, a prezzi che decide lei. Chi vende milioni di auto deve fare i conti con i prezzi dei concorrenti.''', mossa='mondo', fonte='ferrari-stellantis-2025'),
    P('Il rovescio: il margine non è tutto', r'''
Allora conta solo il margine? No. L'utile è il margine per quanto si vende:

$$U = R \times m$$

\(U\) = utile, \(R\) = ricavi, \(m\) = margine netto.

| | Ricavi | Margine | Utile |
|---|---|---|---|
| Pedalta | 120 mln | 7,5% | 9 mln |
| Velonda | 300 mln | 5% | 15 mln |
| Nordciclo | 525 mln | 4% | 21 mln |

Nordciclo ha il margine più basso e l'utile più alto: vende tanto da compensare. Pedalta il contrario.

Il margine dice quanto è buono ogni euro venduto. I ricavi dicono quanti euro. Servono tutti e due, e una terza domanda: quanto è facile, per ciascuna, vendere di più senza tagliare il prezzo?''', mossa='rovescio'),
    N(r'''
Un'azienda vende per 200 milioni con un margine operativo del 6%. Un'altra vende per 50 milioni con un margine operativo del 20%.

Quanti milioni di risultato operativo fa in più la prima?''', 2, 'mln €',
      r'''
$$200 \times 6\% = 12$$

$$50 \times 20\% = 10$$

La prima fa **2 milioni** in più, con un margine meno di un terzo dell'altra. Ma le basta perdere l'1% sui prezzi per perderne altri 2.''', tol=0),
    BK('Fa salire o scendere il margine operativo?', ['Sale', 'Scende'], [
      ('Velonda alza i prezzi del 5% e vende le stesse bici', 0, 'I ricavi salgono, i costi no: resta di più ogni 100 €.'),
      ('Le batterie dall\'Asia costano il 10% in più', 1, 'Sale il costo di ogni bici: resta di meno.'),
      ('Velonda vende più ricambi e meno bici nuove', 0, 'Sui ricambi resta l\'80%, sulle bici il 30%.'),
      ('Un concorrente costringe tutti a fare sconti', 1, 'Meno ricavi a parità di costi: il margine si assottiglia.'),
      ('Velonda fa più bici con la stessa fabbrica e le stesse persone', 0, 'I costi fissi si dividono su più bici: ogni 100 € ne resta di più.')]),
    Q("Un'azienda ha un margine lordo del 60%: tolto il costo dei prodotti, le restano 60 € ogni 100. Ma il suo margine operativo è del 2%. Dove vanno i soldi?",
      ['Nelle imposte e negli interessi sui debiti', "Nei costi fissi: stipendi, affitti, pubblicità, ricerca", 'Nel costo dei prodotti, che è stato calcolato male'], 1,
      "Tra il margine lordo e quello operativo ci sono le spese per far funzionare l'azienda: persone, sedi, pubblicità, ricerca. Qui si mangiano 58 € ogni 100. È tipico di chi spende molto per vendere o per inventare: il prodotto rende tanto, la struttura assorbe quasi tutto.",
      no=["Imposte e interessi vengono dopo il risultato operativo: il margine operativo è calcolato prima di pagarli.", None, "Il costo dei prodotti è già tolto nel margine lordo. Il resto sta in quello che l'azienda spende per funzionare."]),
    Q("Una guerra dei prezzi costringe tutti i produttori a tagliare i prezzi del 5%, vendendo le stesse quantità. Azienda A: ricavi 500 milioni, margine operativo 3%. Azienda B: ricavi 150 milioni, margine 15%. Che cosa succede?",
      ['Soffrono uguale: tagliano tutte e due i prezzi del 5%', 'A va in perdita di 10 milioni; B scende da 22,5 a 15, ma resta in utile', 'Soffre di più B: ha più margine, quindi più da perdere'], 1,
      "Un taglio del prezzo toglie ricavi senza togliere costi: tutto il taglio esce dal risultato operativo. A perde 25 milioni su 15 di risultato: va a −10. B perde 7,5 su 22,5: resta a 15. Un margine sottile non lascia spazio agli errori, né alle guerre dei prezzi.",
      no=["Il taglio è uguale in percentuale, ma per A vale più di tutto quello che guadagnava. Conta quanto margine c'è da cui toglierlo.", None, "B ha più margine, e proprio per questo può assorbire il colpo. A non ha cuscino."], mossa='decisione'),
  ], "Quanto vende un'azienda dice quanto è grande, non quanto guadagna: serve il margine, quello che resta ogni 100 € venduti. Velonda: 40% tolti i pezzi, 8% di margine operativo, 5% di utile. Nel 2025 Ferrari ha un margine operativo del 29,5% e Stellantis, che vende 21 volte tanto, negativo. Ma l'utile è margine per ricavi: Nordciclo, con il margine più basso, fa l'utile più alto. Un margine sottile, però, non regge una guerra dei prezzi.",
     idea="Chi vende di più guadagna di più."),
]
