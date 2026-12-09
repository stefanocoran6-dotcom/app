# Capitolo 3 di «Azioni», parte 1: il campo da gioco. Standard di dev/SCRITTURA.md. I numeri stanno in azioni_dati.py.
from lezioni_lib import Q, P, G, BK, N, LF

LEZIONI = [
  # ---------------------------------------------------------------------------------------------------
  LF('az-3-01', '↕', 'Cicliche e difensive', 9, [
    G("Nel 2008 l'S&P 500, l'indice delle 500 maggiori aziende americane, perde circa il 38%. Le aziende che vendono cibo, bevande, detersivi e dentifrici, prese tutte insieme, quanto perdono?",
      "**Meno di un quinto**: tra il 15 e il 18%, secondo come si misura. Le banche e le assicurazioni, nello stesso anno, perdono più della metà.\n\nIn una crisi le famiglie rimandano l'auto nuova, la vacanza, la bici elettrica. Il dentifricio no. Per questo le aziende non scendono tutte insieme: dipende da che cosa vendono. In questa lezione vedi come si dividono, e dove sta Velonda.",
      options=["Circa il 38%, come tutte le altre", 'Meno di un quinto', 'Niente: in una crisi guadagnano'], ans=1, mossa='trappola'),
    P('Undici settori', r'''
Nora ha azioni di Velonda, un'azienda italiana di bici da città ed elettriche. Velonda e le altre aziende della storia sono inventate per questo corso; i casi «È successo davvero» sono reali.

Per confrontare un'azienda con quelle simili, le aziende quotate si dividono in **settori**. La classificazione più usata ne conta undici: energia, materiali, industria, beni di consumo non essenziali, beni di prima necessità, salute, finanza, tecnologia, comunicazione, servizi pubblici, immobiliare.

Ogni settore si divide ancora, fino a 163 rami più piccoli.

Velonda sta nei **beni di consumo non essenziali**: le cose che le famiglie comprano quando possono, e rimandano quando non possono. Auto, vestiti, viaggi, bici.

Il settore dice con chi confrontare un'azienda. E dice anche qualcosa su come reagisce quando l'economia frena.'''),
    P('Chi soffre nelle crisi, e chi no', r'''
Le aziende si dividono in due grandi famiglie.

• **Cicliche**: le loro vendite seguono l'economia. Salgono quando va bene, scendono quando va male: auto, case, viaggi, macchinari, banche.
• **Difensive**: vendono cose di cui le persone hanno bisogno comunque. Cibo, farmaci, luce e acqua, detersivi.

Nelle crisi la differenza si moltiplica. Le vendite di una ciclica scendono di più, e con la leva operativa il risultato scende ancora di più: con una leva di 5, vendite −20% vogliono dire risultato −100%.

Velonda è ciclica: una bici nuova si può rimandare di un anno. Nelle crisi le sue vendite scendono più della media, e i suoi utili molto più delle vendite.

Le difensive in cambio, negli anni buoni, crescono poco: nessuno compra il doppio dei dentifrici perché ha avuto un aumento.''', mossa='perche'),
    P('È successo davvero: il 2008, settore per settore', r'''
Il 2008 è l'anno della grande crisi finanziaria: parte dalle banche americane e si allarga a tutto il mondo.

L'S&P 500 chiude l'anno con circa il 38% in meno. Ma dentro l'indice:

| Settore | 2008 |
|---|---|
| Finanza | più di −55% |
| Materiali | circa −48% |
| Tecnologia | circa −44% |
| Non essenziali | circa −36% |
| Prima necessità | tra −15% e −18% |

Le banche, al centro della crisi, perdono più della metà. Chi vende cibo e detersivi perde meno di un quinto: in un anno disastroso, ma molto meno degli altri.

Difensivo non vuol dire che non scende. Vuol dire che scende meno, perché le vendite tengono.''', mossa='mondo', fonte='settori-2008'),
    P('Il rovescio: l\'etichetta non basta', r'''
Allora Velonda è ciclica e basta? Non del tutto.

Velonda prende un quinto dei ricavi da batterie, ricambi e riparazioni, e da lì viene il 40% del suo margine di contribuzione. Chi in una crisi rimanda la bici nuova continua a usare quella vecchia, e prima o poi la ripara. Quella parte di Velonda si comporta quasi da difensiva.

È il motivo per cui il settore è un punto di partenza, non una risposta. Dentro lo stesso settore ci sono aziende che vendono solo il prodotto nuovo e aziende che vivono soprattutto di quello che viene dopo.

Le domande giuste sono due: quanta parte delle vendite si può rimandare? E quanta parte del margine viene da lì?

Un'etichetta dice dove guardare. I conti dicono che cosa c'è.''', mossa='rovescio'),
    BK('Ciclica o difensiva?', ['Ciclica', 'Difensiva'], [
      ("Un'azienda che produce auto", 0, "Un'auto nuova si può rimandare: in crisi si vende meno."),
      ("Un'azienda di dentifrici", 1, 'Si comprano anche in crisi, più o meno nella stessa quantità.'),
      ('Una compagnia aerea', 0, 'Vacanze e viaggi di lavoro sono i primi tagli.'),
      ("Un'azienda che distribuisce acqua e luce", 1, 'Le bollette si pagano comunque.'),
      ('Un costruttore di case', 0, 'Le case nuove si comprano quando il lavoro è sicuro.'),
      ("Un'azienda di farmaci", 1, 'Chi è malato si cura anche in crisi.')]),
    N(r'''
In una crisi le vendite di un'azienda ciclica scendono del 20%. La sua leva operativa è 4: ogni 1% di vendite sposta il risultato operativo del 4%.

Di quanto scende il suo risultato operativo, in percentuale?''', 80, '%',
      r'''
$$20\% \times 4 = 80\%$$

Il risultato operativo scende dell'**80%**: resta un quinto. Un'azienda difensiva, con vendite −3% e la stessa leva, perderebbe il 12%.

Per questo, nelle crisi, le azioni cicliche scendono così tanto: il mercato non guarda le vendite, guarda gli utili.''', tol=0),
    Q("Un fondo che compra solo aziende difensive, nel 2008, perde il 15%. Un amico di Nora dice: «Allora le difensive non servono: si perde comunque». Che cosa gli sfugge?",
      ['Niente: se si perde comunque, tanto vale comprare le cicliche', "Che difensivo vuol dire perdere meno, non non perdere: quell'anno l'indice perde il 38%", 'Che nel 2008 il fondo ha scelto male le aziende'], 1,
      "Nelle crisi gravi scende quasi tutto. Le difensive scendono meno, perché le loro vendite tengono: −15% contro −38% è una differenza enorme quando si deve ripartire. Servono a soffrire meno, non a non soffrire.",
      no=["Con le cicliche avrebbe perso molto di più: il confronto va fatto con l'alternativa, non con lo zero.", None, "Il −15% è in linea con tutto il settore: non è una scelta sbagliata, è il comportamento delle difensive in un anno così."]),
    Q("Nora ha Velonda, che è ciclica. Vuole aggiungere un'altra azione per stare più tranquilla nelle crisi. Sceglie tra un produttore di moto e un'azienda di pasta, che costano uguale rispetto agli utili. Che cosa guarda?",
      ['Il produttore di moto: Nora conosce bene i mezzi a due ruote', "L'azienda di pasta: le sue vendite tengono quando quelle di Velonda scendono", 'Nessuna delle due: per stare tranquilli servono solo obbligazioni'], 1,
      "Velonda e un produttore di moto scendono insieme nelle crisi: avere tutte e due vuol dire raddoppiare lo stesso rischio. La pasta si compra anche negli anni cattivi. Mettere insieme aziende che soffrono in momenti diversi è il modo più semplice per soffrire meno.",
      no=["Conoscerlo aiuta a capirlo, ma in una crisi farebbe esattamente come Velonda: scenderebbero insieme.", None, "Le obbligazioni aiutano, ma anche tra le azioni si può ridurre il rischio, mettendo insieme settori che non vanno giù insieme."], mossa='decisione'),
  ], "Le aziende quotate si dividono in undici settori: Velonda sta nei beni di consumo non essenziali. Le cicliche, come auto, case, viaggi e bici, vendono meno quando l'economia frena, e con la leva operativa i loro utili scendono ancora di più; le difensive, come cibo e farmaci, tengono. Nel 2008 l'S&P 500 ha perso circa il 38%, la finanza più della metà, i beni di prima necessità meno di un quinto. Ma l'etichetta non basta: i ricambi di Velonda si comportano quasi da difensivi.",
     idea="In una crisi, tutte le azioni scendono allo stesso modo."),

  # ---------------------------------------------------------------------------------------------------
  LF('az-3-02', '↗↘', 'Il settore che cresce', 10, [
    G("Nel 2020 in Italia si vendono più di 2 milioni di bici: un record, il 17% in più dell'anno prima. Le bici elettriche crescono del 44%. Tre anni dopo, nel 2023, quante se ne vendono?",
      "**Poco più di 1,3 milioni**: un terzo in meno del 2020. Le elettriche calano meno, ma calano anche loro.\n\nNel 2020 la pandemia e gli incentivi avevano fatto anticipare tanti acquisti. E chi aveva comprato una bici nel 2020 non ne aveva bisogno di un'altra nel 2022.\n\nUn settore che cresce sembra il posto giusto per investire. In questa lezione vedi perché spesso non lo è.",
      options=['Ancora di più: il settore era in piena crescita', 'Più o meno 2 milioni, come nel 2020', 'Poco più di 1,3 milioni'], ans=2, mossa='trappola'),
    P('La vita di un settore', r'''
Un settore nasce, cresce, matura e a volte declina. In ogni fase si guadagna in modo diverso.

• **Nascita.** Pochi produttori, prodotti cari, clienti curiosi. Molte aziende non sopravvivono.
• **Crescita.** Le vendite corrono. Arrivano concorrenti nuovi, si costruiscono fabbriche, i prezzi scendono.
• **Maturità.** Le vendite crescono poco. Restano poche aziende grandi, che competono su costi e marchio.
• **Declino.** Le vendite calano: chi resta taglia, chiude, o compra i concorrenti.

Che cosa spinge un settore da una fase all'altra? L'economia, la tecnologia (la bici elettrica ha fatto ripartire un settore maturo), le persone che cambiano abitudini o età, e le regole: nel 2020, in Italia, un incentivo pubblico pagava a chi viveva nelle città più grandi il 60% di una bici, fino a 500 €.

Ma la fase dice quanto cresce il settore. Non dice chi ci guadagna.''', mossa='perche'),
    P('Chi si prende la crescita', r'''
Quando un settore cresce in fretta, lo vedono tutti. Arrivano aziende nuove, quelle che ci sono costruiscono fabbriche più grandi, e ognuna pensa di prendersi una fetta della crescita.

Così succedono due cose:

• l'offerta cresce più della domanda, e i prezzi scendono;
• le aziende spendono in fabbriche e pubblicità prima di sapere quanto venderanno.

La crescita, spesso, se la prendono i clienti: prodotti migliori a prezzi più bassi. Per i soci restano margini sottili, e debiti fatti per crescere.

Se un'azienda di un settore che cresce del 20% l'anno vede i prezzi scendere del 15%, i suoi ricavi crescono del 2%: 1,20 × 0,85 = 1,02. Con costi che sono cresciuti per seguire la domanda, il risultato può scendere.

Un settore che cresce fa ricchi i soci solo se le aziende riescono a tenere i prezzi. Ed è proprio quello che la crescita rende difficile.'''),
    P('È successo davvero: la bici elettrica più finanziata del mondo', r'''
VanMoof è un'azienda olandese di bici elettriche, di design, con pezzi fatti solo da lei. Nel 2020, con la pandemia, triplica le vendite. L'anno dopo raccoglie dagli investitori 128 milioni di dollari, e si presenta come il marchio di e-bike più finanziato del mondo.

Ma le sue bici si rompono, e i pezzi li ripara solo lei: le riparazioni in garanzia consumano i soldi. Secondo il quotidiano economico olandese Het Financieele Dagblad, più bici vende, più perde.

Il 17 luglio 2023 il tribunale di Amsterdam la dichiara fallita.

Intanto, in Italia, il mercato delle bici passa da più di 2 milioni nel 2020 a poco più di 1,3 milioni nel 2023.

VanMoof era nel posto giusto, nel momento giusto: le bici elettriche, durante il boom. Il settore è cresciuto. VanMoof è fallita.''', mossa='mondo', fonte='vanmoof-bici-2023'),
    P('Il rovescio: e i settori che non crescono?', r'''
Se crescere non basta, allora conviene il contrario? Non per forza, ma un settore maturo ha un vantaggio che si vede poco.

Quando le vendite crescono poco, nessuno ha voglia di entrare: le fabbriche nuove non servono, i concorrenti nuovi non arrivano. Chi c'è già non deve spendere per crescere. E la cassa che produce può tornare ai soci, come dividendi o riacquisti.

Velonda vive in un settore maturo, la bici da città, con dentro un pezzo che cresce, l'elettrica. Le servono tutte e due: la parte matura porta cassa, quella che cresce porta futuro, e rischio.

Così la domanda non è «il settore cresce?». È: «chi entra, quanto costa restare, e a chi restano i soldi?». È la domanda della prossima lezione.''', mossa='rovescio'),
    BK('In che fase è?', ['Crescita', 'Maturità', 'Declino'], [
      ('Ogni anno arrivano concorrenti nuovi, i prezzi scendono', 0, 'Tanta domanda attira tanta offerta.'),
      ('Pochi grandi produttori, vendite quasi ferme', 1, 'Si compete su costi e marchio.'),
      ('Le vendite calano da anni, si chiudono fabbriche', 2, 'Chi resta taglia o compra i concorrenti.'),
      ('Molti clienti comprano il prodotto per la prima volta', 0, 'Il mercato si sta ancora riempiendo.'),
      ('Si vende soprattutto a chi cambia il vecchio con il nuovo', 1, 'Quasi tutti hanno già il prodotto.')]),
    N(r'''
Nel 2020 in un paese si vendono 2 milioni di bici. I produttori, che si aspettano altra crescita, ne preparano 2,4 milioni per l'anno dopo. Se ne vendono 1,8 milioni.

Quanti milioni di bici restano nei magazzini?''', 0.6, '',
      r'''
$$2{,}4 - 1{,}8 = 0{,}6$$

**600.000 bici** in più del necessario. Per venderle servono sconti, e gli sconti tolgono margine a tutti, anche a chi non aveva sbagliato le previsioni.''', tol=0, dec=1),
    Q("Un settore cresce del 20% l'anno. Che cosa serve, prima di tutto, perché i soci delle sue aziende guadagnino?",
      ['Niente di più: se il settore cresce, crescono anche gli utili', 'Che le aziende riescano a tenere prezzi e margini, cioè che non arrivino troppi concorrenti', 'Che il settore continui a crescere per molti anni ancora'], 1,
      "La crescita del settore va divisa tra tutte le aziende che ci sono e quelle che arriveranno. Se arrivano in tanti, i prezzi scendono e i margini si assottigliano: la crescita finisce ai clienti. I soci guadagnano solo se qualcosa tiene lontani i concorrenti, o tiene alti i prezzi.",
      no=["Gli utili dipendono anche dai prezzi e dai costi: se crescono le vendite ma crollano i prezzi, gli utili possono scendere.", None, "Anche una crescita lunga non basta, se la dividono in troppi: è la concorrenza a decidere quanto resta."]),
    Q("Nora legge: «I monopattini elettrici cresceranno del 30% l'anno per dieci anni». Un'azienda del settore costa 40 volte i suoi utili. Che cosa guarda prima di comprare?",
      ['Niente: con il 30% l\'anno, 40 volte gli utili è poco', 'Chi si prenderà quella crescita, e quanto di essa è già dentro il prezzo', 'Quanti monopattini vende oggi l\'azienda'], 1,
      "La crescita del settore non è la crescita degli utili di quell'azienda: bisogna capire se saprà difendere prezzi e margini contro chi arriverà. E pagando 40 volte gli utili, il mercato si aspetta già moltissimo: se la crescita arriva ma finisce ai concorrenti, il prezzo scende.",
      no=["Il 30% è del settore, non degli utili dell'azienda: se arrivano tanti concorrenti, a lei può restare poco.", None, "Le vendite di oggi dicono poco: conta chi venderà domani, e a che prezzo."], mossa='decisione'),
  ], "Un settore nasce, cresce, matura e a volte declina, spinto dall'economia, dalla tecnologia, dalle abitudini e dalle regole. Ma la crescita del settore non è la crescita degli utili: attira concorrenti, fa scendere i prezzi e spesso finisce ai clienti. VanMoof ha triplicato le vendite nel 2020, ha raccolto 128 milioni di dollari ed è fallita nel 2023; in Italia le bici vendute sono passate da più di 2 milioni a 1,3. Conta chi si prende la crescita, e se i concorrenti restano lontani.",
     idea="Un settore che cresce fa ricchi i suoi soci."),
]
