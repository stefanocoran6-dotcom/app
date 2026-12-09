# Capitolo 1 di «Azioni», parte 3: le aziende straniere, e che cosa rendono le azioni nel tempo. Standard di dev/SCRITTURA.md.
from lezioni_lib import Q, P, F, G, BK, M, N, LF

LEZIONI = [
  # ---------------------------------------------------------------------------------------------------
  LF('az-1-07', '¥→€', "Comprare un'azienda straniera", 9, [
    G("Nel 2022 la Borsa di Tokyo, misurata dall'indice Nikkei 225, ha perso il 9,4%. Un investitore che vive in euro aveva comprato proprio quell'indice. Quanto ha perso, contando in euro?",
      "Nel 2022 lo yen ha perso valore contro l'euro: a fine 2021 per un euro servivano 130 yen, a fine 2022 quasi 141.\n\nChi viveva in euro ha perso **due volte**: sulle azioni, e sulla moneta in cui quelle azioni sono contate. In questa lezione vedi che questo secondo rischio c'è sempre, anche quando sullo schermo non compare.",
      options=['Il 9,4%, come tutti', 'Circa il 16%', 'Circa il 2%'], ans=1, mossa='trappola'),
    P('Tre strade per comprare lontano', r'''
Nora ha scoperto che alcune aziende di bici che le piacciono sono americane e giapponesi. Come si comprano le loro azioni?

**1. Sulla Borsa del loro paese.** La banca o l'intermediario di Nora cambia i suoi euro nella moneta locale e compra lì. Ci sono costi di cambio e orari diversi.

**2. Su una Borsa più vicina.** Alcune grandi aziende sono quotate in più paesi: è la **doppia quotazione**. L'azione è la stessa, scambiata in due posti e in due monete.

**3. Con un certificato.** Una banca compra le azioni straniere, le tiene in custodia e al loro posto emette dei certificati che si scambiano sulla Borsa di casa. Negli Stati Uniti si chiamano **ADR**: ognuno rappresenta una o più azioni straniere, o una loro frazione. Fuori dagli Stati Uniti, certificati simili si chiamano GDR.

C'è poi la via più semplice: un fondo che compra tante azioni straniere insieme. La trovi nella materia «Fondi ed ETF».'''),
    P('Due rendimenti, uno sopra l\'altro', r'''
Chi compra un'azione straniera fa due investimenti insieme: nell'azienda, e nella sua moneta.

$$1 + r = (1 + r_a) \times (1 + r_m)$$

\(r\) = rendimento nella tua moneta, \(r_a\) = rendimento dell'azione nella sua moneta, \(r_m\) = variazione della moneta straniera contro la tua.

Esempio: Nora mette 1.000 € in un'azione americana. In un anno l'azione sale del 10% in dollari. Nello stesso anno il dollaro perde il 5% contro l'euro.

[fig]

$$1{,}10 \times 0{,}95 = 1{,}045$$

Nora ha guadagnato il **4,5%**, non il 10%. Metà del guadagno l'ha mangiata il cambio.

Nota che i due numeri si moltiplicano, non si sommano: +10% e −5% non fanno +5%. Con cifre piccole la differenza è poca. Con cifre grandi no.''',
      fig=F([('Partenza', '1.000 €', [(1000, 'Euro investiti', 'az')]), ("Dopo l'azione: +10%", '1.100 €', [(1100, 'Se il cambio fosse rimasto fermo', 'menta')]), ('Dopo il cambio: −5%', '1.045 €', [(1045, 'Euro alla fine', 'pesca')])]),
      mossa='perche'),
    P('È successo davvero: Tokyo 2022, vista in euro', r'''
Il Nikkei 225 è l'indice delle 225 grandi aziende della Borsa di Tokyo. Il 30 dicembre 2022 chiude a 26.094 punti: nell'anno ha perso il **9,4%**.

Quel numero vale per chi conta in yen. Vediamo chi conta in euro, con i cambi ufficiali della Banca centrale europea:

• fine 2021: 130,38 yen per un euro
• fine 2022: 140,66 yen per un euro

Per comprare un euro servono più yen: lo yen vale il 7,3% in meno. Di ogni euro investito restano 0,906 dopo la Borsa, e di quelli 0,927 dopo il cambio:

$$0{,}906 \times 0{,}927 = 0{,}840$$

Chi viveva in euro ha perso il **16%**. Le aziende erano le stesse, i prezzi di Tokyo anche. La differenza l'ha fatta soltanto la moneta.

In altri anni è andata al contrario: il cambio ha regalato qualche punto. Il rischio di cambio non è una tassa: è un secondo dado che viene lanciato insieme al primo.''', mossa='mondo', fonte='nikkei-euro-2022'),
    P('Il rovescio: la moneta sul cartellino non conta', r'''
Viene da pensare: allora compro solo azioni con il prezzo in euro, e il cambio non mi riguarda. Non funziona, in nessuna delle due direzioni.

**Un certificato in euro di un'azienda giapponese.** Il suo prezzo segue quello di Tokyo, tradotto in euro ogni giorno. Se lo yen scende, il certificato scende, anche se a Tokyo l'azione è ferma. Cambiare la moneta del cartellino non cambia la moneta dell'azienda.

**Un'azienda quotata a Milano che vende quasi tutto in dollari.** La compri in euro, ma i suoi utili nascono in dollari. Se il dollaro si indebolisce, guadagna meno, e l'azione ne risente.

Il rischio di cambio non sta nella moneta in cui **paghi** l'azione. Sta nelle monete in cui l'azienda **guadagna e spende**.

Velonda vende soprattutto in Europa. Ma compra motori e batterie in Asia: un pezzo di rischio di cambio c'è anche lì.''', mossa='rovescio'),
    P('Oltre il cambio', r'''
Comprare lontano cambia anche altre cose. Nessuna vieta di farlo: vanno messe nel conto.

**Le regole.** I diritti dei soci, i conti da pubblicare, chi vigila: ogni paese ha le sue leggi. Quello che hai imparato in questo capitolo vale quasi ovunque nelle linee generali, ma i dettagli cambiano.

**Le tasse sul dividendo.** Spesso il paese dell'azienda ne trattiene una parte prima che arrivi a te. Poi ci sono le tasse del tuo paese.

**Le informazioni.** I documenti possono essere in un'altra lingua, e le notizie arrivano mentre dormi.

**I costi.** Cambio, commissioni più alte, a volte una spesa annua per i certificati.

In cambio ottieni una cosa preziosa: non dipendere dalle aziende di un solo paese. Nella prossima lezione vedi che cosa può succedere a chi ha tutto in una Borsa sola.'''),
    N(r'''
Compri azioni americane per 1.000 €. In un anno l'azione sale del 20% in dollari. Nello stesso anno il dollaro perde il 10% contro l'euro.

Quanti euro hai alla fine?''', 1080, '€',
      r'''
$$1 + r = (1 + r_a) \times (1 + r_m)$$

\(r_a\) = rendimento dell'azione in dollari (+20%), \(r_m\) = variazione del dollaro contro l'euro (−10%).

$$1.000 \times 1{,}20 \times 0{,}90 = 1.080 \text{ €}$$

Hai guadagnato l'**8%**, non il 20% e nemmeno il 10%: i due effetti si moltiplicano.''', tol=1),
    M(('ADR', 'Certificato in dollari che rappresenta azioni straniere'), ('Doppia quotazione', 'La stessa azione scambiata in due Borse'), ('Rischio di cambio', 'Guadagnare o perdere perché si muove una moneta'), ('Ritenuta sul dividendo', 'La parte trattenuta dal paese dell\'azienda')),
    Q("Un'azione giapponese sale del 10% in yen. Nello stesso anno lo yen perde il 10% contro l'euro. Com'è andata a chi conta in euro?",
      ['In pari: +10% e −10% si annullano', "Ha perso l'1%", "Ha guadagnato il 10%: conta solo l'azione"], 1,
      r"I due rendimenti si moltiplicano: \(1{,}10 \times 0{,}90 = 0{,}99\). Chi conta in euro ha perso l'**1%**. Il 10% perso dal cambio si applica a una cifra più grande, quella già cresciuta.",
      no=['Si annullerebbero se si sommassero. Ma si moltiplicano: il 10% in meno si calcola su 110, non su 100, e porta via 11.', None, "Conterebbe solo l'azione per chi vive e spende in yen. Tu, alla fine, quegli yen devi ricambiarli in euro."]),
    Q("Vivi in euro. Compri a New York, in dollari, il certificato di un'azienda giapponese. Quale cambio decide com'è andata a te?",
      ["Dollaro contro euro: il certificato è in dollari", "Yen contro euro: il dollaro è solo un passaggio", 'Nessuno: il certificato elimina il cambio'], 1,
      "Il prezzo in dollari del certificato è il prezzo di Tokyo tradotto in dollari. Quando tu ricambi i dollari in euro, il dollaro entra e esce dal conto: quello che resta è lo yen contro l'euro. La moneta del cartellino è un passaggio, non il rischio.",
      no=["Il prezzo in dollari contiene già lo yen: se lo yen scende contro il dollaro, il certificato scende. Convertendo poi in euro, il dollaro si cancella.", None, "Il certificato cambia solo la moneta in cui leggi il prezzo. L'azienda continua a valere in yen."]),
    Q("Nora pensa a un'azienda americana di biciclette. In dieci anni si aspetta che l'azione raddoppi, in dollari. Se in quei dieci anni il dollaro perdesse in tutto il 20% contro l'euro, quanto avrebbe guadagnato Nora, in euro?",
      ['Il 100%: il prezzo è raddoppiato', "L'80%", 'Il 60%'], 2,
      r"\(2 \times 0{,}80 = 1{,}60\): i suoi euro sono cresciuti del **60%**. Prima di investire in un'altra moneta Nora deve farsi due domande: quanto renderà l'azienda, e che cosa può succedere al cambio. Sulla seconda nessuno ha una risposta sicura: per questo è un rischio.",
      no=["È raddoppiato in dollari. Ma Nora vive in euro: ogni dollaro, alla fine, le vale il 20% in meno.", 'Hai tolto 20 punti da 100. Il cambio però si applica a tutta la cifra finale, anche al capitale di partenza: 200 meno il 20% fa 160.', None], mossa='decisione'),
  ], "Un'azienda straniera si compra sulla sua Borsa, su un'altra Borsa dove è quotata, con un certificato come gli ADR, oppure attraverso un fondo. In ogni caso fai due investimenti: nell'azienda e nella sua moneta, e i due rendimenti si moltiplicano. Il rischio di cambio non dipende dalla moneta in cui paghi, ma da quelle in cui l'azienda guadagna e spende.",
     idea="Se compro in euro le azioni di un'azienda straniera, il cambio non mi riguarda."),

  # ---------------------------------------------------------------------------------------------------
  LF('az-1-08', '±', 'Quanto rendono, e quanto fanno male', 10, [
    G("Dal 1926 a oggi la Borsa americana ha moltiplicato molte volte i soldi di chi ci ha investito. Prendi una per una tutte le azioni che sono state quotate in quegli anni. Quante hanno reso, in tutta la loro vita in Borsa, più di un titolo di Stato a un mese?",
      "Uno studio su tutte le azioni americane dal 1926 ha trovato che **più della metà** ha reso meno dei titoli di Stato a brevissima scadenza, tra gli investimenti più sicuri che ci siano.\n\nTutto il guadagno della Borsa è venuto da poche aziende: il 4% migliore. La Borsa è salita moltissimo. L'azione tipica, no.",
      options=['Quasi tutte: 9 su 10', 'La maggior parte: 7 su 10', 'Meno della metà'], ans=2, mossa='trappola'),
    P('Da dove arriva il rendimento', r'''
Chi possiede un'azione guadagna in due modi, come hai visto: il dividendo, e il prezzo che cambia. Insieme fanno il **rendimento totale**.

$$r = \frac{Div + P_1 - P_0}{P_0}$$

\(P_0\) = prezzo a cui compri, \(P_1\) = prezzo dopo un anno, \(Div\) = dividendo incassato nell'anno.

Nora compra Velonda a 12 €. Ipotesi: tra un anno l'azione vale 12,60 € e ha pagato un dividendo di 0,48 €.

$$r = \frac{0{,}48 + 12{,}60 - 12}{12} = \frac{1{,}08}{12} = 9\%$$

Di quel 9%, quattro punti arrivano sul conto come dividendo. Gli altri cinque stanno nel prezzo: sono veri solo se e quando Nora vende a 12,60 €.

Guardare solo il prezzo, o solo il dividendo, racconta metà della storia.'''),
    P('È successo davvero: 125 anni di Borse', r'''
Tre studiosi hanno ricostruito i rendimenti di azioni, obbligazioni e titoli a breve scadenza in decine di paesi, dal 1900. Ecco la media del mondo fino al 2024, **tolta l'inflazione**:

| | Rendimento reale l'anno |
|---|---|
| Azioni | 5,2% |
| Obbligazioni | 1,7% |
| Titoli a breve | 0,5% |

Sembrano pochi punti di differenza. In 125 anni, con l'interesse composto, diventano un abisso. A quei ritmi 1 € diventa:

• circa 560 € in azioni
• circa 8 € in obbligazioni
• meno di 2 € in titoli a breve

E sono euro che comprano le stesse cose di allora.

In tutti i paesi con una storia senza interruzioni, le azioni hanno battuto obbligazioni e titoli a breve.''', mossa='mondo', fonte='rendimenti-1900-2024'),
    P('Perché rendono di più', r'''
Non è un regalo, e non è una legge di natura. È un **prezzo**.

Torna alla prima lezione: il socio viene per ultimo, senza promesse. Incassa quello che avanza, che cambia ogni anno e può essere zero.

Nessuno accetterebbe questa incertezza per lo stesso rendimento di un prestito sicuro. Così i prezzi delle azioni si sistemano finché chi compra può aspettarsi qualcosa in più. Quel di più si chiama **premio per il rischio**.

Nora, per Velonda, chiede il 9% l'anno: il 3% che avrebbe da un titolo sicuro, più 6 punti per il rischio. (Sono le sue ipotesi: le ritrovi nel capitolo 5.)

$$r = 3\% + 6\% = 9\%$$

Il premio è la paga per sopportare gli anni cattivi. Chi lo incassa lo ha pagato in anticipo, in notti agitate. E il mercato non firma niente: se lo aspetta, non lo garantisce.''', mossa='perche'),
    P('È successo davvero: 34 anni sott\'acqua', r'''
Gli anni cattivi possono essere tanti.

Il 29 dicembre 1989 il Nikkei 225, l'indice della Borsa di Tokyo, chiude a 38.915 punti. Il Giappone è la seconda economia del mondo.

Poi comincia la discesa. A marzo 2009 l'indice tocca 7.055 punti: l'**82% in meno**.

Per rivedere il livello del 1989 bisogna aspettare il 22 febbraio 2024: **34 anni e due mesi**. Chi aveva comprato a trent'anni ne aveva sessantaquattro.

Non parliamo di un'azienda sola finita male, ma di tutte le grandi aziende di un grande paese, messe insieme. Il conto guarda solo i prezzi: i dividendi incassati nel frattempo accorciano l'attesa, ma non la cancellano.

Le azioni rendono di più «nel lungo periodo». Ma il lungo periodo può essere più lungo di quello che una persona ha davanti. E a deciderlo non sei tu.''', mossa='mondo', fonte='nikkei-1989-2024'),
    P('Il rovescio: il lungo periodo non salva la singola azione', r'''
«Le azioni rendono più di tutto: compro Velonda e aspetto.» Qui ci sono due salti.

**Dal mercato all'azienda.** I numeri che hai visto sono medie di migliaia di aziende. Dentro ci sono poche che hanno fatto fortune e moltissime che hanno reso poco, o sono sparite. Più della metà delle azioni americane ha fatto peggio dei titoli di Stato. Una singola azione, anche di una buona azienda, non ha nessun appuntamento con la media.

**Dal lungo periodo al tuo periodo.** Se i soldi ti servono tra due anni, le medie di un secolo non ti riguardano: in due anni una Borsa può dimezzarsi.

La differenza è che il rischio di una sola azienda si può **togliere**: basta comprarne tante. Quello di tutto il mercato no. Per questo, nel tempo, il mercato paga il secondo e non il primo.

Come si fa lo vedi nella materia «Costruire un portafoglio».''', mossa='rovescio'),
    BK('Regge, o non regge?', ['Regge', 'Non regge'], [
      ('In 125 anni le azioni del mondo hanno reso più delle obbligazioni', 0, 'È quello che dicono i dati dal 1900: 5,2% contro 1,7% l\'anno, tolta l\'inflazione.'),
      ('Una buona azienda, tenuta vent\'anni, non può far perdere soldi', 1, 'Più della metà delle singole azioni ha reso meno dei titoli di Stato.'),
      ('La Borsa di un grande paese torna sempre ai massimi in pochi anni', 1, 'Tokyo ci ha messo 34 anni.'),
      ('Chi viene pagato per ultimo chiede un rendimento più alto', 0, 'È il premio per il rischio: la paga per l\'incertezza.'),
      ('Con tante azioni diverse dipendo meno dalla sorte di una sola', 0, 'Il rischio di una singola azienda si riduce comprandone molte.')],
      after='Le azioni rendono di più perché rischiano di più. Le due cose arrivano sempre insieme.'),
    N(r'''
Compri un'azione a 20 €. Dopo un anno vale 21 € e nel frattempo ha pagato un dividendo di 0,60 €.

Qual è stato il tuo rendimento totale, in percentuale?''', 8, '%',
      r'''
$$r = \frac{Div + P_1 - P_0}{P_0}$$

\(P_0\) = prezzo a cui hai comprato (20 €), \(P_1\) = prezzo dopo un anno (21 €), \(Div\) = dividendo (0,60 €).

$$r = \frac{0{,}60 + 21 - 20}{20} = \frac{1{,}60}{20} = 8\%$$

Tre punti dal dividendo, cinque dal prezzo: **8%** in tutto.'''),
    Q("Un'azione perde il 50%. Di quanto deve salire per tornare al prezzo di partenza?",
      ['Del 50%', 'Del 100%', 'Del 75%'], 1,
      "Da 100 scende a 50. Per tornare a 100 deve raddoppiare: +100%. Una perdita e un guadagno della stessa percentuale non si compensano, perché il guadagno si calcola su una cifra più piccola. Per questo i grandi crolli richiedono tanto tempo per essere recuperati.",
      no=['Il 50% di 50 fa 25: arriveresti a 75, non a 100. La risalita si calcola sul prezzo dopo la caduta.', None, 'Con un +75% da 50 arrivi a 87,50. Per tornare a 100 il prezzo deve raddoppiare.']),
    Q("Tra cinquant'anni, con buona probabilità, le azioni del mondo avranno reso più delle obbligazioni. Nora ne deduce che Velonda, tenuta cinquant'anni, farà lo stesso. Dov'è il salto?",
      ['Non c\'è: Velonda fa parte della Borsa', 'Il risultato della Borsa lo fanno poche aziende: una singola azione, più spesso sì che no, fa peggio dei titoli di Stato', "Cinquant'anni sono pochi: ne servono cento"], 1,
      "La media del mercato è fatta da pochi grandi vincitori e da moltissime azioni deludenti. Velonda può essere tra i primi, ma nessuno lo sa in anticipo. Quello che vale per l'insieme non vale per ogni suo pezzo.",
      no=["Fa parte della Borsa, ma la media della Borsa la fanno poche aziende che salgono moltissimo. Tutte le altre possono restare indietro senza che la media scenda.", None, "Non è una questione di anni. Anche su periodi lunghissimi la singola azienda può sparire, mentre il mercato nel suo insieme va avanti."]),
    Q("Immagina che a Nora i 3.000 € servano tra due anni, per l'anticipo di una casa. Con quello che hai visto, che cosa le diresti?",
      ['Che due anni bastano: le azioni rendono più di tutto', 'Che in due anni le azioni possono anche dimezzarsi: quei soldi non sono adatti alla Borsa', 'Che le basta scegliere azioni sicure'], 1,
      "Il premio per il rischio si incassa in media, su periodi lunghi, e si paga con anni in cui si perde molto. Chi ha una data vicina e una cifra che deve esserci non può permettersi di capitare in uno di quegli anni. In Borsa vanno i soldi che possono aspettare.",
      no=['Rendono di più in media su decenni. Su due anni possono fare −40% come +40%, e Nora non può pagare l\'anticipo con una media.', None, "Azioni sicure non esistono: chi è socio viene sempre per ultimo. Esistono azioni meno agitate di altre, ma in due anni possono scendere anche quelle."], mossa='decisione'),
  ], "Il rendimento di un'azione è dividendo più variazione del prezzo. Dal 1900 le azioni del mondo hanno reso il 5,2% l'anno sopra l'inflazione, contro l'1,7% delle obbligazioni: è il premio per chi viene pagato per ultimo. Si paga con crolli profondi e attese anche di decenni. E vale per il mercato nel suo insieme: la singola azione, più spesso sì che no, fa peggio.",
     idea="Nel lungo periodo le azioni salgono sempre: basta comprare una buona azienda e aspettare."),
]
