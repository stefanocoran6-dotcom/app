# Capitolo 4 di «Azioni», parte 1: che cosa rende forte un'azienda. Standard di dev/SCRITTURA.md. I numeri stanno in azioni_dati.py.
from lezioni_lib import Q, P, G, BK, N, LF

LEZIONI = [
  # ---------------------------------------------------------------------------------------------------
  LF('az-4-01', '★', "Che cos'è un vantaggio", 9, [
    G("Google ha il motore di ricerca più usato del mondo. Nel 2022, per essere il motore che compare già impostato negli iPhone, quanto paga ad Apple?",
      "**Circa 20 miliardi di dollari**, in un anno solo: lo dicono i documenti del processo antitrust contro Google, negli Stati Uniti.\n\nSe vincesse sempre il prodotto migliore, Google non avrebbe bisogno di pagare. Ma la maggior parte delle persone usa quello che trova già impostato, e cambiare costa fatica. Anche l'abitudine è un vantaggio: tanto prezioso che si paga.\n\nIn questa lezione vedi che cosa rende un'azienda davvero forte, e perché un buon prodotto, da solo, non basta.",
      options=['Niente: è il migliore, Apple lo sceglie gratis', 'Circa 20 miliardi di dollari', 'Circa 200 milioni di dollari'], ans=1, mossa='trappola'),
    P('Un vantaggio è quello che gli altri non possono copiare', r'''
Nora ha azioni di Velonda, un'azienda italiana di bici. Velonda e le altre aziende della storia sono inventate per questo corso; i casi «È successo davvero» sono reali.

Nel capitolo «In che campo gioca?» hai visto il campo da gioco. Qui la domanda è: dentro lo stesso campo, perché alcune aziende guadagnano più delle altre, e per anni?

La risposta è un **vantaggio competitivo**: qualcosa che le permette di guadagnare più dei concorrenti, e che loro non riescono a copiare in fretta.

Un prodotto migliore è un vantaggio solo se gli altri non possono rifarlo. Se Velonda monta il motore più potente del mercato, ma lo compra dallo stesso fornitore dei concorrenti, l'anno dopo lo avranno tutti.

Il test è semplice: se un concorrente ricco volesse rifare quello che fa questa azienda, quanto tempo e quanti soldi gli servirebbero?'''),
    P('Da dove nasce un vantaggio', r'''
I vantaggi che durano nascono quasi sempre da una di queste cose.

• **Costi più bassi**: per grandezza, per un modo di produrre, per un posto migliore. Chi spende meno può guadagnare di più allo stesso prezzo.
• **Un marchio**: i clienti pagano di più, o scelgono senza confrontare, perché si fidano.
• **Clienti legati**: cambiare costa tempo, soldi, fatica, o semplicemente un'abitudine.
• **Effetto rete**: più clienti ci sono, più il prodotto vale per ognuno, come un social o un sistema di pagamento.
• **Beni rari**: brevetti, licenze, un posto unico.

Velonda ha un vantaggio vero solo in un punto: i ricambi. Chi ha una bici Velonda compra ricambi Velonda. È lì che, pagati i pezzi, le restano 80 € ogni 100 incassati.

Sulle bici nuove, invece, nessuno di questi cinque la protegge davvero.''', mossa='perche'),
    P('È successo davvero: 20 miliardi per un\'abitudine', r'''
Nel processo antitrust del Dipartimento della Giustizia americano contro Google sono stati resi pubblici documenti fino ad allora riservati.

Uno dice che nel 2022 Alphabet, l'azienda di Google, ha pagato ad Apple 20 miliardi di dollari per una cosa sola: essere il motore di ricerca già impostato in Safari, il browser degli iPhone. Secondo altri documenti, Google dà ad Apple il 36% dei ricavi delle ricerche fatte da Safari.

Ogni utente può cambiare motore di ricerca con pochi tocchi. Quasi nessuno lo fa.

Forse Google è davvero il motore migliore. Ma una parte del suo vantaggio è un'abitudine: essere già lì. Ed è così preziosa che, nel 2022, Google l'ha pagata 20 miliardi.

Un vantaggio non è sempre una cosa che si vede nel prodotto. A volte è una cosa che il cliente non fa: cambiare.''', mossa='mondo', fonte='google-apple-2022'),
    P('Il rovescio: il prodotto migliore che non vince', r'''
Allora conta solo il vantaggio, e il prodotto non serve? No: senza un buon prodotto nessun vantaggio regge a lungo. Ma un buon prodotto senza vantaggio si copia.

Ipotesi: Pedalta, il concorrente piccolo di Velonda, inventa un telaio più leggero del 20%. Per due anni vende tantissimo, a prezzi alti. Il terzo anno i concorrenti lo hanno rifatto: il segreto era una lega di alluminio che il fornitore vende a tutti. I prezzi tornano normali.

Per due anni Pedalta ha guadagnato bene: è il premio per chi arriva prima. Ma chi avesse comprato le sue azioni pensando che quei margini durassero, avrebbe pagato troppo.

La domanda per chi investe non è «chi ha il prodotto migliore oggi?». È «chi avrà ancora un motivo per essere scelto fra cinque anni?».''', mossa='rovescio'),
    BK('Vantaggio che dura, o che si copia?', ['Dura', 'Si copia'], [
      ('Un brevetto che scade tra quindici anni', 0, 'Per quindici anni nessuno può rifarlo.'),
      ('Un prezzo più basso, senza costi più bassi', 1, 'Basta che i concorrenti taglino anche loro.'),
      ('Una pubblicità che piace a tutti', 1, 'La campagna finisce; un\'altra può piacere di più.'),
      ('Clienti che dovrebbero rifare tutto per cambiare fornitore', 0, 'Il costo del cambio li tiene legati.'),
      ('Un colore nuovo per le bici', 1, 'Il giorno dopo lo può avere chiunque.'),
      ('Una rete di utenti che porta altri utenti', 0, 'Più è grande, più è difficile da raggiungere.')]),
    N(r'''
Secondo i documenti del processo, Google dà ad Apple il 36% dei ricavi delle ricerche fatte da Safari. Supponi che i 20 miliardi del 2022 siano tutti quella quota.

Quanti miliardi di dollari varrebbero, più o meno, quei ricavi in tutto?''', 55.6, '',
      r'''
$$\frac{20}{36\%} = 55{,}6$$

Circa **56 miliardi di dollari** di ricavi in un anno, solo dalle ricerche fatte da Safari. Google ne cede più di un terzo, e i circa 36 miliardi che restano sono suoi.''', tol=0.5, dec=1),
    Q("Due app per pagare con il telefono funzionano bene allo stesso modo. La prima la accettano quasi tutti i negozi e la usano gli amici di Nora; la seconda è appena nata. Perché la prima è così difficile da battere?",
      ['Perché la sua grafica è più bella e curata', "Per l'effetto rete: la usano già tutti", 'Perché fa più pubblicità della seconda'], 1,
      "Un'app per pagare serve se la accettano i negozi e se la usano gli amici. Ogni nuovo utente la rende più utile a tutti gli altri, e la seconda parte da zero: anche con un prodotto uguale, deve convincere negozi e persone tutti insieme. È l'effetto rete.",
      no=["La grafica si copia in pochi mesi: non tiene lontano nessuno.", None, "La pubblicità la può fare anche la seconda: non è un vantaggio che dura."]),
    Q("Un concorrente di Velonda annuncia: «Abbiamo la bici elettrica migliore del mercato». Nora pensa di comprarne le azioni. Che cosa chiede prima di tutto?",
      ['Quanto è più veloce delle altre bici elettriche', 'Che cosa impedisce agli altri di copiarla', 'Quante bici elettriche ha venduto il mese scorso'], 1,
      "Essere i migliori oggi vale poco se domani lo saranno anche gli altri. Se il motore, la batteria e il telaio si comprano dagli stessi fornitori dei concorrenti, il vantaggio dura un modello. Conta che cosa non si può copiare: un brevetto, un marchio, clienti legati, costi più bassi.",
      no=["Dice quanto è buono il prodotto oggi, non per quanto resterà diverso dagli altri.", None, "Le vendite di un mese dicono che il prodotto piace adesso, non che continuerà a vendere quando lo copieranno."], mossa='decisione'),
  ], "Un vantaggio competitivo è quello che permette a un'azienda di guadagnare più dei concorrenti, per anni, perché non riescono a copiarlo in fretta: costi più bassi, un marchio, clienti legati, l'effetto rete, beni rari come i brevetti. Un prodotto migliore, se si copia, è un vantaggio di un anno. Google nel 2022 ha pagato ad Apple 20 miliardi di dollari per restare il motore già impostato sugli iPhone: anche l'abitudine è un vantaggio. Velonda ne ha uno vero solo sui ricambi.",
     idea="Un'azienda forte è quella che ha il prodotto migliore."),

  # ---------------------------------------------------------------------------------------------------
  LF('az-4-02', '€ o ♥', 'Costare meno, o valere di più', 10, [
    G("Hermès vende borse e foulard di lusso, fatti in gran parte a mano. Nel 2025, su ogni 100 € venduti, quanto le resta di risultato operativo?",
      "**Circa 41 €.** Le sue borse costano tanto da fare, ma i clienti le pagano molto di più di quanto costano.\n\nSi può guadagnare più degli altri in due modi: spendere meno di loro, o fare qualcosa per cui i clienti pagano di più. Hermès è il secondo modo portato all'estremo. In questa lezione vedi tutti e due, e perché stare nel mezzo è pericoloso.",
      options=['Circa 10 €: il lavoro a mano costa tanto', 'Circa 20 €: anche i negozi costano tanto', 'Circa 41 €'], ans=2, mossa='trappola'),
    P('Due strade', r'''
Per guadagnare più dei concorrenti, un'azienda ha due strade.

• **Costi più bassi.** Vende allo stesso prezzo degli altri, o a meno, ma spende meno per ogni pezzo: compra in grande, produce meglio, taglia il superfluo.
• **Differenziazione.** Fa qualcosa che i clienti considerano diverso, e lo fa pagare di più: qualità, design, marchio, servizio.

Con i numeri delle bici:

| | Prezzo | Costo | Resta |
|---|---|---|---|
| Velonda | 3.000 € | 2.100 € | 900 € |
| Costi bassi | 3.000 € | 1.800 € | 1.200 € |
| Diversa | 4.000 € | 2.400 € | 1.600 € |

La seconda riga vince perché spende meno, la terza perché incassa di più. Velonda, nel mezzo, non vince su nessuna delle due.''', mossa='perche'),
    P('È successo davvero: due gruppi del lusso, due margini', r'''
Hermès e Kering sono due grandi gruppi francesi del lusso. Kering possiede marchi come Gucci. Nel 2025 hanno ricavi simili, e margini operativi molto diversi:

| | Ricavi | Margine |
|---|---|---|
| Hermès | più di 16 mld € | 41% |
| Kering | 14,7 mld € | 11,1% |

Stesso settore, stessi clienti ricchi, stesse vie dello shopping. Ma Hermès tiene 41 € ogni 100 venduti, Kering 11.

Hermès fa le sue borse a mano, nei suoi laboratori in Francia, e ne vende meno di quante potrebbe. Nel 2025 i suoi ricavi crescono di quasi il 9% a cambi costanti. Gucci, il marchio più grande di Kering, perde il 22% dei ricavi, e il margine operativo del gruppo scende dal 14,5% all'11,1%.

Lo stesso tipo di vantaggio, il marchio, può essere fortissimo o fragile. Dipende da quanto i clienti lo desiderano davvero, anno dopo anno.''', mossa='mondo', fonte='hermes-kering-2025'),
    P('Il rovescio: nel mezzo si sta scomodi', r'''
Allora basta scegliere una delle due strade? Sì, ma sceglierla davvero.

Chi prova a fare tutte e due insieme, prezzi bassi e prodotto speciale, di solito non riesce in nessuna: per costare poco servono semplicità e grandi numeri, per essere diversi servono cura e pochi pezzi.

E chi non sceglie resta nel mezzo: né il più economico, né il più desiderato. I clienti attenti al prezzo vanno da chi costa meno; quelli che vogliono qualcosa di speciale, da chi lo è. Al mezzo restano clienti che se ne vanno appena qualcuno fa uno sconto.

È la posizione di Velonda sulle bici nuove: 900 € a bici, meno di chi ha costi bassi e meno di chi è diverso. Il suo margine vero lo fa sui ricambi.

Per chi investe, la domanda è: questa azienda in che cosa è la migliore? Se la risposta è «un po' in tutto», è un avvertimento.''', mossa='rovescio'),
    BK('Costi bassi o differenziazione?', ['Costi bassi', 'Diversa'], [
      ('Comprare i pezzi in grandi quantità per pagarli meno', 0, 'Si spende meno per ogni prodotto.'),
      ('Un design che i clienti riconoscono da lontano', 1, 'I clienti pagano di più per averlo.'),
      ('Aerei tutti dello stesso modello, per risparmiare sulla manutenzione', 0, 'Meno pezzi diversi, meno costi.'),
      ('Prodotti fatti a mano, in pochi pezzi', 1, 'La rarità e la cura giustificano il prezzo.'),
      ('Fabbriche automatiche che lavorano giorno e notte', 0, 'Più pezzi con le stesse macchine: costa meno ogni pezzo.')]),
    N(r'''
Una bici si vende a 3.000 €; pezzi e montaggio costano 2.100 €. Un'azienda riesce a spendere per pezzi e montaggio il 10% in meno dei concorrenti, e vende allo stesso prezzo.

Quanti euro le restano su ogni bici?''', 1110, '€',
      r'''
Pezzi e montaggio le costano:

$$2.100 \times 90\% = 1.890 \text{ €}$$

$$3.000 - 1.890 = 1.110 \text{ €}$$

**1.110 €**, contro i 900 € dei concorrenti: il 23% in più a bici, con un risparmio di appena il 10% sui costi. Piccoli vantaggi sui costi diventano grandi vantaggi sui margini.''', tol=0),
    Q("Un'azienda di scarpe vende allo stesso prezzo dei concorrenti, ma tiene 30 € ogni 100 venduti; gli altri 15 €. I suoi clienti non pagherebbero un euro in più. Da dove viene il suo vantaggio?",
      ['Da costi più bassi dei concorrenti', 'Dal marchio: i clienti la desiderano di più', 'Dalla fortuna di un anno andato bene'], 0,
      "Se il prezzo è lo stesso e i clienti non pagano di più, il margine più alto può venire solo dai costi: spende meno per ogni paio di scarpe. È la strada dei costi bassi. Per capire se durerà, la domanda diventa: perché spende meno? Grandezza, un modo di produrre, fornitori migliori?",
      no=[None, "Se i clienti la desiderassero di più, pagherebbero di più: qui il prezzo è lo stesso degli altri.", "Un anno può essere fortuna, ma il conto dice da dove viene il margine: stesso prezzo, costi più bassi."]),
    Q("Velonda deve scegliere: tagliare del 10% il prezzo delle bici per venderne di più, o spendere per rendere il suo marchio più desiderato. Che cosa deve sapere prima di tagliare i prezzi?",
      ['Niente: chi costa meno vende sempre di più', 'Se ha costi più bassi dei concorrenti', 'Quante bici in più venderebbe nel primo mese'], 1,
      "Un taglio dei prezzi funziona come vantaggio solo per chi può reggerlo meglio degli altri. Velonda non ha costi più bassi: i concorrenti taglierebbero anche loro, le vendite tornerebbero quelle di prima, e tutti guadagnerebbero di meno. Senza un vantaggio sui costi, la guerra dei prezzi non si vince.",
      no=["Vende di più solo finché gli altri non tagliano anche loro. Poi resta solo il prezzo più basso, per tutti.", None, "Il primo mese dice poco: conta che cosa succede quando i concorrenti rispondono."], mossa='decisione'),
  ], "Per guadagnare più dei concorrenti ci sono due strade: costi più bassi, o qualcosa di diverso che i clienti pagano di più. Nel 2025 Hermès tiene 41 € di risultato operativo ogni 100 venduti, Kering, nello stesso settore, 11: il marchio può essere fortissimo o fragile. Chi resta nel mezzo, né il più economico né il più desiderato, perde i clienti da tutte e due le parti. Velonda sulle bici nuove è nel mezzo; il suo margine vero sta nei ricambi.",
     idea="Per vincere bisogna costare meno degli altri."),
]
