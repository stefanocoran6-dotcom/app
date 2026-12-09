# Capitolo 8 di «Azioni», parte 1: che cosa misura un indice. Standard di dev/SCRITTURA.md. I numeri stanno in azioni_dati.py.
from lezioni_lib import Q, P, G, BK, N, LF, F

LEZIONI = [
  # ---------------------------------------------------------------------------------------------------
  LF('az-8-01', 'P+D', 'Il prezzo non è tutto', 10, [
    G("Il 6 marzo 2000 il FTSE MIB, l'indice delle 40 maggiori aziende della Borsa di Milano, fissa il suo record. Nell'agosto 2025 è ancora sotto. Chi nell'estate del 2000 aveva tutte le azioni dell'indice e ne reinvestiva ogni dividendo, come sta nell'agosto 2025, senza contare costi e imposte?",
      "**Ha più del doppio.** Il FTSE MIB è un indice di prezzo: segue i prezzi delle azioni e lascia fuori i dividendi. In 25 anni le aziende italiane ne hanno pagati tanti, e chi li reinvestiva comprava ogni volta altre azioni.\n\nLo stesso indice, con i dividendi dentro, nell'agosto 2025 valeva più del doppio che nell'estate del 2000. In questa lezione vedi perché i due numeri si allontanano così tanto, e quale dei due guardare.",
      options=["Ha perso: l'indice è più in basso di allora", 'È più o meno pari: i dividendi hanno coperto la perdita', 'Ha più del doppio di quanto aveva nel 2000'], ans=2, mossa='trappola'),
    P('Due indici con lo stesso nome', r'''
Nora ha 250 azioni di Velonda, un'azienda italiana di bici da città. Velonda e le altre aziende della storia sono inventate per questo corso; gli indici e i fatti sono veri.

Dopo un anno da socia, Nora si chiede: com'è andata? Il primo numero che trova è quello del telegiornale. Ma ogni indice di Borsa ha due versioni.

• **Indice di prezzo**: segue solo i prezzi delle azioni. Quando un'azione stacca il dividendo, il suo prezzo scende, e l'indice scende con lei.
• **Indice a rendimento totale**: fa come se ogni dividendo venisse subito reinvestito nelle stesse azioni.

Il FTSE MIB, l'S&P 500 americano e il CAC 40 francese, quelli che senti nominare di più, sono indici di prezzo. Esiste anche la loro versione con i dividendi, ma si cita molto meno.

Per chi tiene le azioni, il numero giusto è il secondo: i dividendi li incassa davvero.'''),
    P('Pochi punti l\'anno, tre volte tanto', r'''
La differenza tra le due versioni sembra piccola: qualche punto l'anno. Ma ogni anno si somma a quello prima, come l'interesse composto.

Ipotesi: il prezzo di Velonda sale del 5% l'anno, e il dividendo vale il 4% del prezzo. Nora reinveste ogni dividendo in altre azioni Velonda.

[fig]

$$1.000 \times 1{,}05^{30} = 4.322 \text{ €}$$

$$1.000 \times 1{,}09^{30} = 13.268 \text{ €}$$

Dopo 30 anni la versione di prezzo dice che 1.000 € sono diventati 4.322 €. Con i dividendi reinvestiti sono 13.268 €: **tre volte tanto**.

Non sono 4 punti in più ogni anno: sono 4 punti che, reinvestiti, crescono anche loro. Più passa il tempo, più l'indice di prezzo resta indietro rispetto a quello che hai davvero.''',
      fig=F([('Solo il prezzo', '4.322 €', [(4322, 'Prezzo', 'az')]), ('Con i dividendi', '13.268 €', [(4322, 'Prezzo', 'az'), (8946, 'Dividendi e i loro frutti', 'menta')])],
            cap="Ipotesi: prezzo +5% l'anno, dividendo pari al 4% del prezzo. Prima di costi e imposte."),
      mossa='perche'),
    P('È successo davvero: 26 anni, o molti meno', r'''
Il 6 marzo 2000, nei mesi della bolla di internet, il FTSE MIB fissa il suo record: 50.109 punti. Poi la bolla scoppia.

Per rivedere quel livello bisogna aspettare il 25 maggio 2026: **26 anni**.

Ma il FTSE MIB è un indice di prezzo. Esiste anche la sua versione a rendimento totale, che reinveste i dividendi.

Agosto 2025: il FTSE MIB è ancora sotto il record del 2000. La versione con i dividendi vale **più del doppio** che nell'estate del 2000, ed è sopra il suo vecchio record da anni.

Chi aveva le azioni dell'indice e reinvestiva i dividendi non ha aspettato 26 anni. Li ha aspettati solo chi guardava il prezzo.

(Qui non ci sono costi e imposte: chi ha investito davvero ha avuto un po' meno.)''', mossa='mondo', fonte='ftse-mib-2000-2026'),
    P('Il rovescio: l\'indice che i dividendi li conta già', r'''
Allora gli indici famosi sono tutti di prezzo? No.

Il DAX, l'indice delle 40 maggiori aziende tedesche, è un indice a rendimento totale: i dividendi li reinveste già.

Così, mettendo il DAX accanto al FTSE MIB o al CAC 40, si confrontano due misure diverse: il DAX parte con qualche punto di vantaggio ogni anno, anche se le aziende tedesche non sono andate meglio.

Chi scrive di mercati con attenzione lo sa: nel 2024, fino al 29 ottobre, il DAX segnava +16,2%. Per un confronto onesto lo si metteva accanto al CAC 40 con i dividendi: +2,3%.

La regola giusta, allora, non è «guarda sempre il rendimento totale». È: prima di confrontare due numeri, controlla che misurino la stessa cosa.''', mossa='rovescio'),
    BK('Conta i dividendi?', ['Li conta', 'Non li conta'], [
      ('Il FTSE MIB', 1, 'È un indice di prezzo: lo dice Borsa Italiana.'),
      ('Il DAX tedesco', 0, 'È un indice a rendimento totale: i dividendi li reinveste.'),
      ("L'S&P 500 dei telegiornali", 1, 'Il numero che si cita di solito è quello di prezzo.'),
      ('Il FTSE MIB Total Return', 0, 'È la versione del FTSE MIB che reinveste i dividendi.'),
      ("Il prezzo di un'azione Velonda", 1, 'Il giorno dello stacco scende: il dividendo è uscito dal prezzo.')]),
    N(r'''
In un anno il FTSE MIB passa da 40.000 a 42.000 punti. Nello stesso anno la sua versione a rendimento totale passa da 100.000 a 109.000 punti.

Quanto hanno reso i dividendi, in punti percentuali?''', 4, '%',
      r'''
Il prezzo:

$$\frac{42.000}{40.000} - 1 = 5\%$$

Il rendimento totale:

$$\frac{109.000}{100.000} - 1 = 9\%$$

La differenza, **4 punti**, è il rendimento dei dividendi.

Nota che le due versioni partono da numeri diversi: si confrontano le variazioni, non i punti.''', tol=0),
    Q("Il telegiornale dice: «Piazza Affari ha chiuso l'anno a +12%». Nora ha un fondo che copia il FTSE MIB e reinveste i dividendi; il fondo costa lo 0,3% l'anno, e quell'anno le aziende dell'indice hanno pagato dividendi per circa il 4%. Lasciando da parte le imposte, come è andato il fondo?",
      ["+12%, come l'indice che copia", 'Circa +15,7%: il prezzo, più i dividendi, meno i costi', "Circa +11,7%: l'indice, meno i costi"], 1,
      "Il +12% è solo il prezzo delle azioni. Il fondo ha incassato anche i dividendi, circa 4 punti, e ha pagato i suoi costi, 0,3: in tutto circa il **15,7%**. Per chi ha un fondo che reinveste, il numero del telegiornale è quasi sempre un po' basso.",
      no=["Il +12% conta solo i prezzi. Il fondo i dividendi li ha incassati e reinvestiti: ha qualche punto in più.", None, "I costi li hai tolti, ma hai dimenticato i dividendi: valgono molto più dei costi."]),
    Q("Un consulente ti propone un fondo di azioni italiane: «In dieci anni ha fatto +80%, contro il +45% del FTSE MIB». Che cosa chiedi prima di tutto?",
      ['Quanto costa il fondo ogni anno: i costi mangiano il rendimento', 'Se il +45% del FTSE MIB conta i dividendi, come il fondo', 'Quali aziende ha comprato, per capire da dove viene il +80%'], 1,
      "In dieci anni i dividendi delle aziende italiane valgono decine di punti. Se il fondo, che li incassa, si confronta con l'indice di prezzo, che non li conta, parte con un vantaggio che non ha meritato. Il confronto onesto è con la versione a rendimento totale. Solo dopo ha senso parlare di costi e di scelte.",
      no=["Domanda giusta, ma viene dopo: prima devi sapere se il confronto è onesto. Se non lo è, i costi non cambiano il verdetto.", None, "Ti dice come ci è arrivato, non se è andato davvero meglio. Prima il metro, poi le scelte."], mossa='decisione'),
  ], "Gli indici più citati, come il FTSE MIB e l'S&P 500, sono indici di prezzo: non contano i dividendi. La versione a rendimento totale li reinveste, e anno dopo anno la differenza cresce come l'interesse composto. Il FTSE MIB ci ha messo 26 anni a tornare al record del 2000, ma con i dividendi valeva già più del doppio. Il DAX tedesco, invece, i dividendi li conta già: prima di confrontare due numeri, controlla che misurino la stessa cosa.",
     idea="Se un indice è fermo da anni, chi ha quelle azioni non ha guadagnato niente."),

  # ---------------------------------------------------------------------------------------------------
  LF('az-8-02', '7/500', 'Come si pesa un indice', 10, [
    G("Nel 2023 l'S&P 500, l'indice delle 500 maggiori aziende americane, rende circa il 26%, dividendi compresi. Lo stesso anno un altro indice, con dentro le stesse 500 aziende, rende circa il 14%. Come è possibile?",
      "Nell'S&P 500 un'azienda pesa quanto vale in Borsa: le più grandi contano di più. Nel 2023 sette aziende enormi sono salite in media più del 100%, e da sole hanno fatto più di metà del guadagno dell'indice.\n\nNell'altro indice, **a pesi uguali**, ognuna delle 500 conta un cinquecentesimo: quelle sette pesano poco. Stesse aziende, stesso anno, 12 punti di differenza. In questa lezione vedi come si pesa un indice, e perché cambia il risultato.",
      options=['Nel secondo ogni azienda pesa uguale; nel primo pesano di più le grandi', "Uno dei due conta i dividendi, l'altro guarda solo i prezzi", 'Il secondo indice è calcolato in euro invece che in dollari'], ans=0, mossa='trappola'),
    P('Tre modi di fare la media', r'''
Un indice è una media. Ma una media pesata in che modo? Prendi un indice con due sole aziende, in un giorno.

| | Vale | Un'azione | Oggi |
|---|---|---|---|
| A | 900 mld $ | 50 $ | +10% |
| B | 100 mld $ | 500 $ | −10% |

• **Per capitalizzazione**: ogni azienda pesa quanto vale in Borsa. A conta nove volte B. L'indice fa **+8%**.
• **A pesi uguali**: ognuna conta metà. L'indice fa **0%**.
• **Pesato sul prezzo**: si sommano i prezzi di un'azione di ciascuna, 550 $ prima e 505 $ dopo. L'indice fa **−8,2%**.

Stesse aziende, stesso giorno: +8%, 0%, −8,2%. Il modo di pesare non è un dettaglio tecnico. Decide il risultato.''', mossa='perche'),
    P('Il flottante: conta quello che si può comprare', r'''
Quasi tutti gli indici di oggi, come l'S&P 500 e il FTSE MIB, pesano per capitalizzazione, con una correzione: contano solo le azioni che si possono comprare davvero, il **flottante**.

Velonda vale 240 milioni. Ma il 60% è della famiglia Rinaldi, che l'ha fondata e non vende. In Borsa gira il 40%:

$$240 \times 40\% = 96 \text{ mln €}$$

In un indice a flottante Velonda pesa per 96 milioni, non per 240.

Il motivo è pratico. Un fondo che copia l'indice deve poter comprare quello che l'indice contiene. Se contasse le azioni della famiglia, cercherebbe più azioni di quante ce ne sono in vendita.

Il FTSE MIB aggiunge un tetto: nessuna azienda può pesare più del 15%.'''),
    P('È successo davvero: sette su cinquecento', r'''
Nel 2023 l'S&P 500 rende il 26,3%, dividendi compresi. Ma non l'hanno fatto 500 aziende insieme.

Sette grandi aziende tecnologiche, che i giornali chiamano «i Magnifici Sette», salgono in media di più del 100%. Da sole fanno **più di metà** del guadagno dell'indice.

La versione a pesi uguali, con le stesse 500 aziende, rende circa il 13,9%: **12 punti in meno**. Un divario così non si era mai visto da quando quell'indice esiste, dal 2003.

Chi aveva un fondo sull'S&P 500 pensava di avere «la Borsa americana». Più di un quarto dei suoi soldi stava in sette aziende.

Per lui il 2023 è andato benissimo. Ma un indice per capitalizzazione funziona così anche al contrario: se le più grandi scendono, l'indice scende, anche quando la maggior parte delle aziende va bene.''', mossa='mondo', fonte='sp500-pesi-uguali-2023'),
    P('Il rovescio: l\'indice dove conta il prezzo', r'''
Allora in un indice pesa di più chi vale di più? Non sempre.

Il Dow Jones, nato nel 1896, con 30 aziende, è **pesato sul prezzo**: conta quanto costa una singola azione, non quanto vale l'azienda. Ma il prezzo di un'azione dipende anche da in quante parti è divisa l'azienda.

Nell'agosto 2020 Apple divide ogni sua azione in quattro. Apple vale come prima; un'azione costa un quarto. E nel Dow il suo peso scende a circa un quarto.

Con lei sarebbe sceso il peso di tutta la tecnologia nell'indice: dal 27,6% al 20,3%. Per rimediare, chi calcola il Dow cambia tre aziende: entra Salesforce, esce Exxon, che c'era dal 1928.

Un'azienda conta meno perché ha diviso le sue azioni: il conto non sta in piedi. Per misurare il mercato americano, di solito si guarda l'S&P 500.''', mossa='rovescio', fonte='dow-apple-2020'),
    N(r'''
Un indice ha tre aziende, che pesano il 60%, il 30% e il 10%. In un mese rendono +5%, −10% e +20%.

Quanto rende l'indice nel mese, in percentuale?''', 2, '%',
      r'''
Ogni rendimento conta per il suo peso:

• 60% di +5% fa +3 punti
• 30% di −10% fa −3 punti
• 10% di +20% fa +2 punti

In tutto **+2%**.

A pesi uguali, con le stesse tre aziende, l'indice avrebbe fatto +5%: (5 − 10 + 20) / 3.''', tol=0),
    Q("In un anno un'azienda dell'S&P 500 raddoppia di valore, mentre tutte le altre restano ferme. Che cosa succede al suo peso nell'indice?",
      ["Resta uguale fino alla prossima revisione dell'indice", 'Cresce da solo: in un indice per capitalizzazione pesa di più chi sale', "Si dimezza: l'indice la ridimensiona per non sbilanciarsi"], 1,
      "Il peso di un'azienda è il suo valore diviso il valore di tutte. Se il suo raddoppia e gli altri no, il suo peso quasi raddoppia, senza che nessuno compri o venda niente. Per questo un indice per capitalizzazione dà sempre più spazio a quello che è salito di più.",
      no=["Il peso cambia ogni giorno con i prezzi, senza aspettare. Alle revisioni si decide chi entra e chi esce.", None, "Alcuni indici hanno un tetto, come il 15% del FTSE MIB, ma si interviene solo oltre il tetto. Sotto, chi sale pesa di più."]),
    Q("Nora vuole un fondo di azioni americane, ma non vuole dipendere da poche aziende. Trova due fondi con le stesse 500 aziende: uno copia l'S&P 500 classico, l'altro la sua versione a pesi uguali. Che cosa deve sapere per scegliere?",
      ['Niente: le aziende sono le stesse, quindi i due fondi rendono uguale', 'Che nel classico poche grandi aziende pesano molto; in quello a pesi uguali no, ma si rimette in pari spesso, e costa di più', 'Che quello a pesi uguali rende sempre di più, perché le aziende piccole crescono più in fretta'], 1,
      "Il fondo classico segue i pesi del mercato: se le più grandi vanno bene vola, se vanno male cade con loro. Quello a pesi uguali dipende meno da poche aziende, ma deve vendere un po' di chi è salito e comprare un po' di chi è sceso a ogni **ribilanciamento**, e ogni scambio costa. Nel 2023 ha reso 12 punti meno; in altri anni di più. Per Nora, che non vuole dipendere da poche aziende, conta soprattutto la prima differenza; i costi in più vanno messi nel conto.",
      no=["Le aziende sono le stesse, ma i pesi no: nel 2023 lo stesso elenco ha reso il 26% in un modo e il 14% nell'altro.", None, "Non sempre: nel 2023 ha reso 12 punti meno. Pesi uguali vuol dire dipendere meno da poche aziende, non rendere di più."], mossa='decisione'),
  ], "Un indice è una media pesata, e il modo di pesare decide il risultato. Per capitalizzazione, come l'S&P 500 e il FTSE MIB, pesano di più le aziende grandi, e conta solo il flottante, le azioni che si possono comprare; a pesi uguali tutte contano uguale; il Dow Jones è pesato sul prezzo di un'azione, che dipende anche da in quante parti è divisa l'azienda. Nel 2023 le stesse 500 aziende hanno reso il 26% per capitalizzazione e il 14% a pesi uguali: sette aziende hanno fatto più di metà del guadagno.",
     idea="Un indice è la media delle sue azioni: ogni azienda conta allo stesso modo."),

  # ---------------------------------------------------------------------------------------------------
  LF('az-8-03', 'IN', 'Chi entra, chi esce', 10, [
    G("16 novembre 2020: chi calcola l'S&P 500 annuncia che dal 21 dicembre Tesla entrerà nell'indice. Tesla non ha cambiato niente: stesse auto, stessi conti. Che cosa fa la sua azione quella sera stessa, a Borsa chiusa?",
      "Nelle contrattazioni della sera l'azione sale di **più del 12%**. Il motivo non è l'azienda: è chi dovrà comprarla. Migliaia di miliardi di dollari stanno in fondi che copiano l'S&P 500, e quei fondi non scelgono: quando l'indice cambia, comprano.\n\nUn indice non è un elenco fisso. Qualcuno decide chi entra e chi esce, con regole scritte. In questa lezione vedi come, e che cosa vuol dire per chi lo segue.",
      options=["Niente: l'azienda e i suoi conti sono gli stessi di ieri", 'Sale di più del 12%: i fondi che copiano l\'indice dovranno comprarla', 'Scende: per far posto a Tesla i fondi venderanno'], ans=1, mossa='trappola'),
    P('Chi decide, e che cosa succede', r'''
Ogni indice ha regole scritte, e qualcuno che le applica.

• **FTSE MIB**: le 40 azioni italiane più capitalizzate e più scambiate. Si controlla ogni tre mesi, con una **revisione**. Se un'azienda lascia la Borsa, perché un'altra l'ha comprata tutta, la si sostituisce subito.
• **S&P 500**: grandi aziende americane, con abbastanza azioni sul mercato e con i conti in utile. Ma la scelta finale la fa un comitato, che si riunisce ogni mese.

Quando un'azienda entra, i fondi che copiano l'indice devono comprarla, tutti per lo stesso giorno, e vendere un po' di tutte le altre per farle spazio. Non scelgono: seguono.

Per questo l'annuncio sposta il prezzo. Non cambia l'azienda: cambia chi la dovrà comprare, e quanta.''', mossa='perche'),
    P('È successo davvero: la più grande di sempre', r'''
Luglio 2020: Tesla chiude il quarto trimestre di fila in utile, per la prima volta. Vale circa 300 miliardi di dollari e può entrare nell'S&P 500. Ma a settembre il comitato sceglie altre tre aziende. Alla prima seduta dopo la decisione, in una Borsa già in calo, l'azione perde il 21%.

16 novembre: arriva l'annuncio. La sera l'azione sale di più del 12%.

Venerdì 18 dicembre, ultimo giorno prima dell'ingresso, i fondi comprano. A 695 dollari, il prezzo più alto mai visto fino ad allora, passano di mano azioni per quasi 60 miliardi di dollari, gran parte in un solo scambio negli ultimi secondi: è l'asta di chiusura.

Lunedì 21 Tesla entra: è l'azienda più grande mai entrata nell'indice, e pesa l'1,6%. Quel giorno l'azione arriva a perdere il 6,3%.''', mossa='mondo', fonte='tesla-sp500-2020'),
    P('Il rovescio: dentro ci sono le migliori, ma arrivano tardi', r'''
Un indice che si rinnova sembra una garanzia: chi va male esce, chi va bene entra. È vero. Ma succede tardi, nei due sensi.

**Si entra dopo essere saliti.** Tesla entra quando è già enorme: nel 2020 la sua azione sale di oltre il 700%. Chi copia l'indice la compra dopo la corsa, non prima.

**Si esce dopo essere scesi.** General Electric era una delle 12 aziende del primo Dow Jones, nel 1896, e ci stava senza interruzioni dal 1907. Esce nel giugno 2018: l'azione vale il 78% meno del suo massimo del 2000. Chi aveva un fondo sull'indice quella discesa l'ha fatta tutta, fino al giorno dell'uscita.

Un indice vive per sempre perché cambia le sue aziende. Chi compra una singola azienda non ha questa via d'uscita.''', mossa='rovescio', fonte='ge-dow-2018'),
    BK("Che cosa cambia nell'indice?", ["Chi c'è", 'Solo il peso', 'Niente'], [
      ("Un'altra azienda compra tutta un'azienda del FTSE MIB", 0, "Lascia la Borsa, quindi lascia l'indice: entra un'altra al suo posto."),
      ("Il comitato dell'S&P 500 sceglie un'azienda nuova", 0, "Entra lei, ed esce un'altra: le aziende restano 500."),
      ("Un'azienda dell'S&P 500 sale del 50% in un anno", 1, 'Resta dentro, e pesa di più: il peso segue il valore ogni giorno.'),
      ("Un'azienda del Dow Jones divide ogni azione in quattro", 1, "Nel Dow conta il prezzo di un'azione: il suo peso scende a circa un quarto."),
      ("Un'azienda dell'S&P 500 divide ogni azione in quattro", 2, 'Lì conta il valore, e il valore non cambia.')]),
    N(r'''
Nel 2020 circa 4.600 miliardi di dollari stanno in fondi che copiano l'S&P 500. Tesla entra con un peso dell'1,6%.

Per quanti miliardi di dollari di azioni Tesla devono comprare, in tutto, quei fondi?''', 73.6, '',
      r'''
Ogni fondo deve avere l'1,6% dei suoi soldi in Tesla:

$$4.600 \times 1{,}6\% = 73{,}6$$

Circa **74 miliardi di dollari**, quasi tutti per lo stesso giorno. Quel venerdì, a 695 dollari, ne sono passati di mano quasi 60 miliardi.''', tol=0.5, dec=1),
    Q("Un fondo copia il FTSE MIB. Alla revisione di giugno un'azienda esce dall'indice e ne entra un'altra. Che cosa fa il fondo?",
      ['Niente: le azioni che ha in portafoglio le tiene comunque', 'Vende quella che esce e compra quella che entra, il giorno del cambio', 'Decide il gestore, se gli conviene farlo oppure no'], 1,
      "Un fondo che copia un indice non sceglie: fa quello che fa l'indice, quando lo fa l'indice. Così il suo rendimento resta vicino a quello dell'indice. Il rovescio è che tutti sanno in anticipo che cosa comprerà e venderà, e quando.",
      no=["Se le tenesse, dopo qualche revisione avrebbe aziende che l'indice non ha più: non lo copierebbe più.", None, "Un fondo che copia un indice non ha un gestore che sceglie le aziende: ha regole che lo legano all'indice."]),
    Q("Nora legge: «Un'azienda italiana di macchinari entrerà nel FTSE MIB tra due settimane; l'azione è già salita del 12%». Pensa di comprarla per guadagnare il giorno dell'ingresso. Che cosa le conviene sapere?",
      ["Che il guadagno è sicuro: basta comprare prima che comprino i fondi", "Che il prezzo ha già messo in conto la notizia, e il giorno dell'ingresso può anche scendere, come per Tesla", 'Che le aziende che entrano in un indice sono sempre le migliori del mercato'], 1,
      "Chi voleva comprare in anticipo l'ha già fatto, e il prezzo è già salito. Tesla, il primo giorno nell'indice, è arrivata a perdere il 6,3%. Entrare in un indice cambia chi compra, non quanto vale l'azienda: la domanda giusta resta se il prezzo è sotto o sopra il valore.",
      no=["Lo sanno tutti, e molti hanno già comprato: il prezzo è salito del 12% proprio per questo. Il guadagno facile, se c'era, l'hanno preso loro.", None, "Entrano le più grandi e le più scambiate, spesso dopo che sono salite. Questo non dice niente su quanto saliranno da qui in avanti."], mossa='decisione'),
  ], "Un indice ha regole scritte e qualcuno che le applica: il FTSE MIB si rivede ogni tre mesi, e chi lascia la Borsa viene sostituito subito; nell'S&P 500 decide un comitato. I fondi che copiano l'indice devono comprare chi entra e vendere chi esce, nel giorno fissato: per questo l'annuncio muove il prezzo, come per Tesla nel 2020. Ma le aziende entrano quando sono già salite ed escono quando sono già cadute: l'indice vive per sempre perché le cambia.",
     idea="Un indice è sempre lo stesso gruppo di aziende."),
]
