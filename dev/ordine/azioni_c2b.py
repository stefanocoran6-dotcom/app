# Capitolo 2 di «Azioni», parte 2: vendere di più, o di meno. Standard di dev/SCRITTURA.md. I numeri stanno in azioni_dati.py.
from lezioni_lib import Q, P, G, BK, N, LF

LEZIONI = [
  # ---------------------------------------------------------------------------------------------------
  LF('az-2-03', '×5', 'Costi fissi, costi variabili', 10, [
    G("L'anno prossimo Velonda vende il 10% in meno: meno bici e meno ricambi, agli stessi prezzi. Fabbrica, stipendi e pubblicità costano come prima. Di quanto scende il suo risultato operativo?",
      "**Della metà**: da 24 a 12 milioni. I pezzi di ogni bici non comprata non si pagano, ma la fabbrica, gli stipendi e la pubblicità sì, tutti.\n\nQuando una parte dei costi non scende con le vendite, ogni euro di vendite perso esce quasi tutto dall'utile. In questa lezione vedi perché, e come si misura.",
      options=['Del 10%, come le vendite', 'Del 5%: anche i costi scendono un po\'', 'Della metà'], ans=2, mossa='trappola'),
    P('Costi che seguono le vendite, e costi che no', r'''
I costi di Velonda sono di due tipi.

• **Costi variabili**: salgono e scendono con le vendite. Telaio, motore, batteria e montaggio di ogni bici, il trasporto al negozio. Per Velonda sono il 60% dei ricavi.
• **Costi fissi**: si pagano comunque, che si vendano 60.000 bici o 90.000. Stipendi degli impiegati, fabbrica, uffici, pubblicità, ammortamenti delle macchine. Per Velonda, 96 milioni l'anno.

| Ricavi | 270 | 300 | 330 |
|---|---|---|---|
| Margine 40% | 108 | 120 | 132 |
| Costi fissi | 96 | 96 | 96 |
| Risultato | 12 | 24 | 36 |

Cifre in milioni; l'ultima riga è il risultato operativo. Le vendite si muovono del 10%, il risultato operativo del 50%. È la **leva operativa**: più costi fissi ci sono, più il risultato amplifica le vendite.''', mossa='perche'),
    P('Quanto è lunga la leva', r'''
La leva si misura così:

$$L = \frac{MC}{RO}$$

\(MC\) = margine di contribuzione (ricavi meno costi variabili), \(RO\) = risultato operativo.

$$L = \frac{120}{24} = 5$$

Vuol dire: ogni 1% di vendite in più o in meno sposta il risultato operativo del 5%, finché i costi fissi restano quelli.

La leva funziona nei due sensi. Con vendite +20% il risultato operativo raddoppia, da 24 a 48 milioni. Con vendite −15% scende a 6.

E non è sempre la stessa. Più il risultato operativo è piccolo rispetto ai costi fissi, più la leva è lunga: vicino a zero, una piccola variazione delle vendite fa la differenza tra guadagnare e perdere.'''),
    P('È successo davvero: un anno senza passeggeri', r'''
Un aereo costa quasi uguale che voli pieno o mezzo vuoto: l'aereo stesso, i piloti, la manutenzione, gli aeroporti. Le compagnie aeree hanno costi fissi altissimi.

Il 2020 è l'anno della pandemia. Lufthansa, la più grande compagnia tedesca, trasporta un quarto dei passeggeri dell'anno prima.

| | 2019 | 2020 |
|---|---|---|
| Ricavi | 36,4 mld € | 13,6 mld € |
| Risultato | +2,0 mld € | −5,5 mld € |

I ricavi scendono del 63%. Il risultato operativo non scende del 63%: passa da un guadagno di 2 miliardi a una perdita di 5,5. Eppure Lufthansa aveva tagliato i costi in fretta, a partire dal personale. Non abbastanza: molti costi non si possono spegnere da un mese all'altro.

Con una leva lunga, un anno cattivo non toglie una parte dell'utile. Lo rovescia.''', mossa='mondo', fonte='lufthansa-2020'),
    P('Il rovescio: la leva si può accorciare, ma costa', r'''
Allora i costi fissi sono un male? No: sono quello che negli anni buoni fa crescere l'utile più delle vendite.

E un'azienda può scegliere, in parte, quanti averne. Velonda potrebbe chiudere il reparto montaggio e pagare un'altra azienda a bici montata: un costo fisso diventa variabile.

Ipotesi: così i costi fissi scendono da 96 a 66 milioni, ma ogni bici costa di più, e il margine di contribuzione scende dal 40% al 30%.

$$300 \times 30\% - 66 = 24$$

Oggi il risultato è uguale, 24 milioni. Ma la leva scende da 5 a 3,75: in un anno di vendite −10% il risultato operativo cala del 37,5% invece che della metà; in un anno +10%, cresce del 37,5% invece che della metà.

Meno costi fissi vuol dire meno paura negli anni cattivi, e meno festa in quelli buoni.''', mossa='rovescio'),
    BK('Costo fisso o variabile?', ['Fisso', 'Variabile'], [
      ('Il motore di ogni bici', 1, 'Una bici in più, un motore in più.'),
      ("L'affitto del magazzino", 0, 'Si paga uguale, che sia pieno o mezzo vuoto.'),
      ('Gli stipendi degli impiegati', 0, 'Non cambiano se in un mese si vendono meno bici.'),
      ('Il trasporto di ogni bici al negozio', 1, 'Si paga per ogni bici spedita.'),
      ('La pubblicità in TV', 0, 'Si decide prima, e non dipende da quante bici si vendono.'),
      ('La batteria di ogni bici', 1, 'Una per ogni bici prodotta.')]),
    N(r'''
Un'azienda ha ricavi per 200 milioni, costi variabili pari al 70% dei ricavi e costi fissi per 50 milioni.

Se i ricavi salgono del 10%, di quanto sale il suo risultato operativo, in percentuale?''', 60, '%',
      r'''
Oggi:

$$200 \times 30\% - 50 = 10$$

Con ricavi a 220:

$$220 \times 30\% - 50 = 16$$

Da 10 a 16: **+60%**. La leva è 6: il margine di contribuzione, 60, diviso il risultato operativo, 10.''', tol=0),
    Q("Due aziende fanno lo stesso risultato operativo, 24 milioni. La prima ha una leva operativa di 5, la seconda di 1,5. Se le vendite di tutte e due scendono del 10%, che cosa succede?",
      ['Perdono tutte e due il 10% del risultato', 'La prima perde circa la metà del risultato, la seconda circa il 15%', 'Perde di più la seconda, che ha più costi variabili'], 1,
      "La leva moltiplica: 10% × 5 = 50% per la prima, 10% × 1,5 = 15% per la seconda. Stesso risultato oggi, rischio molto diverso domani. Due aziende uguali sulla carta possono reagire in modo opposto allo stesso anno cattivo.",
      no=["Lo farebbero se tutti i loro costi seguissero le vendite. Con costi fissi, il risultato si muove più delle vendite.", None, "I costi variabili scendono con le vendite: proteggono. A soffrire di più è chi ha più costi fissi, cioè la leva più lunga."]),
    Q("Nora si aspetta un anno difficile per le bici: vendite −15%. Confronta Velonda (leva 5) con un concorrente che fa montare tutto fuori (leva 1,5); oggi hanno lo stesso risultato operativo, 24 milioni, e lo stesso prezzo in Borsa rispetto all'utile. Che cosa ne ricava?",
      ['Niente: oggi costano uguale e guadagnano uguale', 'Velonda scende a 6 milioni, il concorrente a circa 19: allo stesso prezzo, più rischio', 'Che Velonda è da vendere subito, prima della crisi'], 1,
      "Con vendite −15%, Velonda perde il 75% del risultato operativo (15% × 5), il concorrente circa il 22%. Se Nora pensa davvero che l'anno sarà difficile, a parità di prezzo il concorrente è più solido. Se si sbaglia e l'anno è buono, vale il contrario: la leva lavora nei due sensi.",
      no=["Oggi sì. Ma la leva dice come cambierà il risultato quando cambiano le vendite: ed è lì che sono diverse.", None, "La leva non dice che un'azienda è cattiva: dice quanto si muove il suo utile. Se l'anno va bene, Velonda guadagna di più."], mossa='decisione'),
  ], "I costi variabili seguono le vendite, quelli fissi no. Per questo il risultato operativo si muove più delle vendite: è la leva operativa, margine di contribuzione diviso risultato operativo. Per Velonda vale 5: vendite −10%, risultato −50%. Lufthansa nel 2020 ha perso il 63% dei ricavi ed è passata da 2 miliardi di guadagno a 5,5 di perdita. La leva lavora nei due sensi, e si può accorciare trasformando costi fissi in variabili, rinunciando a una parte degli anni buoni.",
     idea="Se le vendite calano del 10%, l'utile cala del 10%."),

  # ---------------------------------------------------------------------------------------------------
  LF('az-2-04', '=0', 'Il punto di pareggio', 10, [
    G("Pedalta, il concorrente più piccolo di Velonda, lancia una bici da corsa: la vende a 4.000 €, e pezzi e montaggio costano 2.400 €. La nuova linea ha bisogno di un reparto da 8 milioni l'anno, tra persone, macchine e pubblicità. Il primo anno vende 3.000 bici. Su questa linea, guadagna o perde?",
      "Su ogni bici restano 1.600 €: con 3.000 bici, 4,8 milioni. Ma il reparto ne costa 8. Pedalta **perde 3,2 milioni**.\n\nGuadagnare su ogni pezzo non basta: prima bisogna venderne abbastanza da pagare i costi fissi. Il numero che serve si chiama **punto di pareggio**. In questa lezione vedi come si calcola, e che cosa dice.",
      options=['Guadagna: su ogni bici restano 1.600 €', 'Perde 3,2 milioni: ne servirebbero 5.000 per pagare il reparto', 'Va in pari'], ans=1, mossa='trappola'),
    P('Quante bici per non perdere', r'''
Il punto di pareggio è la quantità per cui il margine di contribuzione paga esattamente i costi fissi: sotto si perde, sopra si guadagna.

$$Q^* = \frac{CF}{P - CV}$$

\(Q^*\) = pezzi da vendere, \(CF\) = costi fissi, \(P\) = prezzo, \(CV\) = costo variabile di ogni pezzo.

Per la bici da corsa di Pedalta:

$$Q^* = \frac{8.000.000}{4.000 - 2.400} = 5.000$$

Sotto le 5.000 bici, ogni bici riduce la perdita. Sopra, ogni bici in più porta 1.600 € di guadagno quasi pieno: i costi fissi sono già pagati.

Per tutta Velonda si ragiona in ricavi: 96 milioni di costi fissi, divisi per il 40% di margine di contribuzione, fanno **240 milioni**. Oggi vende per 300: le vendite possono scendere del 20% prima di andare in perdita.''', mossa='perche'),
    P('È successo davvero: 14 anni per il primo utile', r'''
Uber nasce nel 2009 e va in Borsa nel 2019. Fino al 2022 chiude ogni anno con un risultato operativo negativo: nel 2022, −1,8 miliardi di dollari.

Una parte del problema sono i costi che non dipendono dalle corse: tecnologia, persone, sedi, marketing in decine di paesi. Più corse passano dall'app, più quei costi si dividono.

Nel 2023 il risultato operativo diventa positivo: **1,1 miliardi**, il primo anno in utile operativo della sua storia. Ogni giorno passano dall'app quasi 26 milioni di corse.

Una perdita da sola non dice se un'azienda va male. Prima del punto di pareggio, crescere riduce la perdita. Conta se su ogni corsa, o su ogni bici, resta qualcosa, e se si può arrivare a venderne abbastanza.''', mossa='mondo', fonte='uber-2023'),
    P('Il rovescio: quando vendere di più fa perdere di più', r'''
Il ragionamento vale solo se su ogni pezzo resta qualcosa. Se su ogni pezzo si perde, non c'è punto di pareggio: più si vende, più si perde.

Nel 2018 MoviePass, un abbonamento americano al cinema, costa 9,95 dollari al mese e permette di vedere un film al giorno. Ma MoviePass paga ai cinema il biglietto intero. Chi va al cinema due volte al mese costa già più di quanto paga.

Gli abbonati arrivano a più di 3 milioni. Le perdite crescono con loro: nel secondo trimestre del 2018 l'azienda che lo controlla perde 126,6 milioni di dollari, circa 35 dollari per abbonato.

Il punto di pareggio è una promessa: «vendi abbastanza e guadagnerai». Mantiene la promessa solo se il prezzo è più alto del costo di ogni pezzo. Prima di chiedersi quanto vende un'azienda, chiediti quanto le resta su ogni vendita.''', mossa='rovescio', fonte='moviepass-2018'),
    BK('Il punto di pareggio sale o scende?', ['Sale', 'Scende'], [
      ('Il prezzo di ogni bici sale', 1, 'Su ogni bici resta di più: ne servono meno.'),
      ("L'affitto della fabbrica aumenta", 0, 'Più costi fissi da coprire: servono più bici.'),
      ('I pezzi di ogni bici costano di più', 0, 'Su ogni bici resta di meno: ne servono di più.'),
      ('Si assumono dieci impiegati in più', 0, 'Più costi fissi: il pareggio si sposta in avanti.'),
      ('Un fornitore nuovo vende i motori a meno', 1, 'Costo variabile più basso, margine più alto: ne servono meno.')]),
    N(r'''
Un'azienda ha costi fissi per 12 milioni di euro l'anno. Vende ogni prodotto a 50 €, e ogni prodotto le costa 30 € di pezzi e montaggio.

Quanti prodotti deve vendere in un anno per andare in pari?''', 600000, '',
      r'''
$$Q^* = \frac{12.000.000}{50 - 30} = 600.000$$

**600.000 prodotti**. Dal 600.001° in poi, ognuno porta 20 € di guadagno.''', tol=0),
    Q("Pedalta pensa di abbassare il prezzo della bici da corsa da 4.000 a 3.600 € per venderne di più. Che cosa succede al punto di pareggio?",
      ['Scende: con un prezzo più basso si vendono più bici', 'Sale a circa 6.700 bici: su ognuna restano 1.200 € invece di 1.600', 'Resta 5.000: i costi fissi non cambiano'], 1,
      "Con il prezzo a 3.600 €, su ogni bici restano 1.200 €. Per pagare 8 milioni ne servono 8.000.000 / 1.200 = 6.667. Abbassare il prezzo può far vendere di più, ma alza l'asticella: conviene solo se le vendite in più superano la nuova soglia.",
      no=["Il pareggio non dipende da quante bici si vendono: dipende da quanto resta su ognuna. Ed è sceso.", None, "I costi fissi sono gli stessi, ma su ogni bici resta meno: per coprirli ne servono di più."]),
    Q("Un anno dopo il lancio, la bici da corsa di Pedalta vende 3.000 pezzi, il pareggio è a 5.000. Il consiglio deve decidere se tenere la linea. Che cosa deve sapere prima di tutto?",
      ['Niente di più: perde 3,2 milioni, va chiusa', 'Se e quando può superare le 5.000 bici: sotto perde, sopra ogni bici porta 1.600 €', 'Quanto costa la bici da corsa dei concorrenti'], 1,
      "Il primo anno di una linea nuova è spesso sotto il pareggio. La domanda è se ci arriverà, quando, e quanto si perde nel frattempo. Se gli ordini crescono verso le 5.000 bici, la perdita è un investimento; se restano fermi a 3.000, è un buco che si ripete ogni anno.",
      no=["Una perdita il primo anno non basta: conta se le vendite possono superare il pareggio, e in quanto tempo.", None, "Serve, ma viene dopo: prima bisogna sapere se le vendite possono arrivare a 5.000."], mossa='decisione'),
  ], "Il punto di pareggio è la quantità per cui il margine di contribuzione paga i costi fissi: costi fissi divisi per quello che resta su ogni pezzo. Sotto si perde, sopra quasi tutto il margine diventa utile. Velonda va in pari con 240 milioni di ricavi, il 20% sotto quelli di oggi. Uber è rimasta sotto il pareggio fino al 2022, poi nel 2023 ha guadagnato 1,1 miliardi. Ma se su ogni pezzo si perde, come per MoviePass, vendere di più fa solo perdere di più.",
     idea="Se su ogni bici guadagno, l'azienda guadagna."),

  # ---------------------------------------------------------------------------------------------------
  LF('az-2-05', '?→', 'Una prima previsione', 10, [
    G("Per il 2024 Stellantis prevede un margine operativo a doppia cifra: almeno il 10%. Chi può fare una previsione migliore dell'azienda stessa? A fine anno, quanto fa davvero?",
      "**Il 5,5%.** A fine settembre Stellantis taglia la sua previsione a «tra il 5,5% e il 7%», per i problemi negli Stati Uniti e la concorrenza. Quel giorno l'azione arriva a perdere circa il 14%. A fine anno il margine è proprio il 5,5%: il fondo della forbice.\n\nNemmeno chi guida l'azienda sa quanto guadagnerà. Una previsione non è un numero da indovinare: è un modo di ragionare sui numeri che contano. In questa lezione Nora ne fa una per Velonda.",
      options=['Il 10%, come previsto', 'Il 12%: le aziende prevedono basso per stare tranquille', 'Il 5,5%'], ans=2, mossa='trappola'),
    P('Una previsione in tre pezzi', r'''
Per prevedere il risultato operativo di Velonda servono tre numeri:

• le **vendite**: quante bici e quanti ricambi, a che prezzo;
• il **margine di contribuzione**: quanto resta tolti i pezzi, oggi il 40%;
• i **costi fissi**: oggi 96 milioni.

$$RO = R \times 40\% - 96$$

\(RO\) = risultato operativo, \(R\) = ricavi, in milioni.

Il numero più incerto è il primo. Per questo non si fa una previsione sola, ma tre **scenari**:

| Scenario | Ricavi | RO |
|---|---|---|
| Difficile: −10% | 270 | 12 |
| Normale: +5% | 315 | 30 |
| Buono: +15% | 345 | 42 |

Ipotesi: i costi fissi restano 96 milioni. Con vendite molto più alte servirebbe una fabbrica più grande: altri costi fissi, e investimenti da pagare prima.''', mossa='perche'),
    P('Che cosa ti dice una forbice', r'''
La previsione di Nora non è «30 milioni». È «tra 12 e 42, con 30 come caso normale».

La forbice dice tre cose che un numero solo nasconde.

**Quanto può andare male.** Nell'anno difficile il risultato si dimezza rispetto a oggi. Con la leva operativa di Velonda, l'incertezza sulle vendite diventa molto più grande sugli utili.

**Quale numero conta.** Sbagliare il costo delle viti di qualche punto cambia poco. Sbagliare le vendite del 10% cambia il risultato di 12 milioni. Le domande da farsi sono su quante bici si venderanno.

**Che cosa controllare.** Dopo tre mesi, le vendite dicono in quale scenario si sta andando. La previsione si rifà, e si confronta con quella di prima.

Un analista che dà solo il numero centrale ti dà la parte meno utile del suo lavoro.'''),
    P('È successo davvero: la previsione tagliata a metà anno', r'''
Stellantis ogni anno dà al mercato le sue previsioni. Per il 2024 dice: margine operativo rettificato a doppia cifra, e cassa industriale positiva.

Lunedì 30 settembre 2024 le cambia: margine tra il 5,5% e il 7%, e cassa industriale negativa, tra 5 e 10 miliardi. I motivi: troppe auto invendute negli Stati Uniti, da smaltire con sconti e meno consegne ai concessionari, e un mercato mondiale peggiorato, con più concorrenza, anche cinese.

Quel giorno l'azione arriva a perdere circa il 14%. A fine anno il margine è del 5,5%.

L'azienda aveva tutti i dati: le fabbriche, i listini, gli ordini. Ma le vendite dipendono dai clienti, e i clienti non si lasciano prevedere.

Se sbaglia chi è dentro l'azienda, una previsione da fuori va trattata per quello che è: una forbice, con le sue ipotesi scritte accanto.''', mossa='mondo', fonte='stellantis-previsione-2024'),
    P('Il rovescio: e allora a che serve prevedere?', r'''
Se anche le aziende sbagliano, prevedere è inutile? No: è inutile solo indovinare.

Una previsione fatta bene non serve a dire che cosa succederà. Serve a sapere che cosa deve succedere perché l'investimento vada bene.

Nora ha pagato Velonda 12 €, 16 volte l'utile. Nel capitolo «Costa tanto o poco?» ha visto che quel prezzo regge se gli utili crescono intorno al 5% l'anno. Con la sua forbice può chiedersi:

• nello scenario difficile, l'utile scende per un anno o per sempre?
• quanto devono crescere le vendite per tenere il passo del 5%?
• quale notizia la farebbe passare da uno scenario all'altro?

Senza previsione, ogni notizia sembra importante. Con una previsione, Nora sa quali guardare.''', mossa='rovescio'),
    BK('Nella previsione: quasi certo, o da stimare?', ['Quasi certo', 'Da stimare'], [
      ('Gli ammortamenti delle macchine già comprate', 0, 'Si calcolano su macchine che ci sono già.'),
      ("Le bici vendute l'anno prossimo", 1, 'Dipendono dai clienti, dai concorrenti, dal tempo che fa.'),
      ("L'affitto della fabbrica, con il contratto firmato", 0, 'È scritto nel contratto.'),
      ("Il costo delle batterie comprate in Asia", 1, 'Dipende dai prezzi dei materiali e dal cambio.'),
      ('Gli sconti che faranno i concorrenti', 1, 'Nessuno li conosce prima.')]),
    N(r'''
Ipotesi: l'anno prossimo Velonda vende il 5% in più, cioè 315 milioni, con lo stesso margine di contribuzione del 40% e gli stessi costi fissi di 96 milioni.

Quale risultato operativo fa, in milioni?''', 30, 'mln €',
      r'''
$$RO = 315 \times 40\% - 96 = 30$$

**30 milioni**, il 25% in più di oggi. Le vendite crescono del 5%, il risultato operativo cinque volte tanto: è la leva operativa.''', tol=0),
    Q("Sono passati tre mesi dalla previsione di Nora. Quale numero di Velonda conviene guardare per primo, per capire in quale scenario si sta andando?",
      ['Gli ammortamenti delle macchine', 'Le bici e i ricambi venduti', 'Gli interessi sui debiti'], 1,
      "Nella previsione l'incertezza grande sta nelle vendite: ogni 10% sposta il risultato operativo di 12 milioni. Ammortamenti e interessi si conoscono quasi in anticipo e cambiano poco. Si guarda prima il numero che può cambiare tutto.",
      no=["Si conoscono quasi in anticipo: sono calcolati su macchine già comprate. Non dicono in quale scenario sei.", None, "Dipendono dai debiti, che si conoscono. E vengono dopo il risultato operativo: non dicono come va l'attività."]),
    Q("Un analista scrive di Velonda: «l'anno prossimo risultato operativo di 30 milioni». Nora, con i suoi tre scenari, arriva a una forbice tra 12 e 42. Che cosa aggiunge la sua forbice al numero dell'analista?",
      ["Niente: il numero centrale è lo stesso dell'analista", 'Quanto può andare male, e che quasi tutto dipende dalle vendite', "Che l'analista ha sbagliato i conti, e va ignorato"], 1,
      "Il numero centrale coincide, ma da solo nasconde il rischio. La forbice dice che in un anno difficile il risultato può dimezzarsi, e che tutto dipende dalle vendite. È questo che serve per decidere se il prezzo di oggi lascia abbastanza margine.",
      no=["Il centro è uguale, ma il rischio no: con un numero solo non sai quanto può andare male.", None, "Il suo numero è il caso normale di Nora. Non è sbagliato: è incompleto."], mossa='decisione'),
  ], "Una prima previsione ha tre pezzi: vendite, margine di contribuzione e costi fissi. Il più incerto sono le vendite, e con la leva operativa la loro incertezza si moltiplica sugli utili: per questo si fanno scenari, non un numero solo. Per Velonda, tra 12 e 42 milioni di risultato operativo, con 30 come caso normale. Sbagliano anche le aziende: Stellantis prevedeva per il 2024 un margine di almeno il 10% e ha fatto il 5,5%. Prevedere non serve a indovinare, ma a sapere quali notizie contano.",
     idea="Prevedere i conti di un'azienda vuol dire indovinare un numero."),
]
