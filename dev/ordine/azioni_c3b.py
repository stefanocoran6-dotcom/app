# Capitolo 3 di «Azioni», parte 2: chi vince, e chi può entrare. Standard di dev/SCRITTURA.md. I numeri stanno in azioni_dati.py.
from lezioni_lib import Q, P, G, BK, N, LF

LEZIONI = [
  # ---------------------------------------------------------------------------------------------------
  LF('az-3-03', '5', 'Le cinque forze', 10, [
    G("Le compagnie aeree vendono un servizio che vogliono tutti: miliardi di persone volano ogni anno. Che cosa ne pensa, per i soci, Warren Buffett, uno degli investitori più famosi del mondo?",
      "Nella lettera ai soci del 2007 Buffett mette le compagnie aeree tra i peggiori affari possibili: crescono, chiedono un'enormità di capitali, e rendono poco o niente. Scrive che un capitalista lungimirante, presente al primo volo dei fratelli Wright, avrebbe fatto un grande favore a chi è venuto dopo abbattendo Orville.\n\nUn prodotto che tutti vogliono non basta. Conta chi si prende i soldi lungo la strada: concorrenti, fornitori, clienti. In questa lezione vedi le cinque forze che lo decidono.",
      options=['Uno dei migliori settori in cui investire: la domanda non manca', 'Uno dei peggiori: crescono, chiedono capitali enormi e guadagnano poco', 'Un settore come gli altri: dipende dal prezzo delle azioni'], ans=1, mossa='trappola'),
    P('Chi si prende i soldi', r'''
Quanto guadagna un settore non dipende solo dal prodotto. Dipende da cinque forze, che si contendono i soldi dei clienti.

• **I concorrenti di oggi.** Se sono tanti e vendono cose simili, si fanno la guerra sui prezzi.
• **I concorrenti di domani.** Se è facile entrare, i guadagni alti attirano nuovi arrivati.
• **I prodotti che sostituiscono.** Il monopattino, il treno e l'auto competono con la bici, anche se non sono bici.
• **I fornitori.** Se pochi fornitori vendono un pezzo indispensabile, decidono loro il prezzo.
• **I clienti.** Se possono confrontare e cambiare in un attimo, spingono i prezzi in basso.

Più le forze sono forti, meno resta alle aziende del settore. Quando sono deboli, il settore guadagna bene anche con un prodotto normale.''', mossa='perche'),
    P('Le cinque forze intorno a Velonda', r'''
Ecco il campo di Velonda, forza per forza.

| Forza | Per Velonda |
|---|---|
| Concorrenti | tanti, anche asiatici |
| Nuovi arrivati | con fatica: servono fabbrica e marchio |
| Sostituti | monopattini, treni, auto |
| Fornitori | pochi, per motori e batterie |
| Clienti | negozi e persone che confrontano online |

La forza più pericolosa sono i fornitori: Velonda compra motori e batterie in Asia, da poche aziende. Se alzano i prezzi, Velonda può fare poco: il margine sulle bici, già il 30%, si stringe.

La più favorevole sono i ricambi: chi ha una bici Velonda ha bisogno dei pezzi Velonda. Lì il cliente non confronta, e il margine è dell'80%.

Lo stesso settore, due pezzi di attività, due mondi diversi.'''),
    P('È successo davvero: Buffett e il volo', r'''
Nel 2007 Buffett scrive che le compagnie aeree sono un pozzo senza fondo per chi ci mette i soldi: per crescere chiedono capitali enormi, e rendono poco o niente.

Nel 2016, però, Berkshire Hathaway compra azioni delle quattro maggiori compagnie americane: American, Delta, Southwest e United. Alla fine del 2019 ne ha tra il 7% e il 10% di ciascuna, per più di 4 miliardi di dollari.

Poi arriva la pandemia. Il 2 maggio 2020, all'assemblea dei soci, Buffett annuncia di aver venduto tutto: «Il mondo è cambiato, per le compagnie aeree». Dall'inizio dell'anno le quattro azioni avevano perso tra il 46% e il 70%.

Anche chi conosce le forze di un settore meglio di tutti può decidere di scommetterci. Ma con costi fissi altissimi e nessuna protezione, quando i clienti spariscono le compagnie aeree crollano per prime.''', mossa='mondo', fonte='buffett-compagnie-aeree'),
    P('Il rovescio: un settore difficile, un\'azienda che guadagna', r'''
Allora in un settore con forze cattive non si guadagna mai? Non è così: le forze pesano su tutti, ma non su tutti allo stesso modo.

Ryanair vola nello stesso cielo delle altre compagnie, con gli stessi clienti che cercano il biglietto più basso. Nell'anno chiuso a marzo 2025 trasporta 200 milioni di passeggeri, con biglietti in media il 7% più economici dell'anno prima, e guadagna 1,61 miliardi di euro. Dice lei stessa che il suo vantaggio sono i costi: più bassi di quelli dei concorrenti, e la differenza si allarga.

In un settore dove nessuno può alzare i prezzi, vince chi può abbassare i costi più degli altri. Le cinque forze dicono quanto è difficile il campo. Chi vince lo decide il vantaggio di ciascuna azienda, che è la domanda del prossimo capitolo.''', mossa='rovescio', fonte='ryanair-2025'),
    BK('Aiuta i guadagni del settore, o li schiaccia?', ['Aiuta', 'Schiaccia'], [
      ('Tanti concorrenti che vendono la stessa cosa', 1, 'La guerra sui prezzi toglie margine a tutti.'),
      ('Un solo fornitore per il pezzo indispensabile', 1, 'Decide lui il prezzo: il margine va a lui.'),
      ('Clienti che non possono cambiare facilmente', 0, 'Restano anche se il prezzo sale un po\'.'),
      ('Servono dieci anni e miliardi per entrare', 0, 'I guadagni alti non attirano nuovi arrivati.'),
      ('Un prodotto diverso che fa la stessa cosa e costa meno', 1, 'I clienti possono scappare verso il sostituto.')]),
    N(r'''
Nell'anno chiuso a marzo 2025 Ryanair trasporta 200 milioni di passeggeri e guadagna 1,61 miliardi di euro.

Quanti euro guadagna, in media, su ogni passeggero?''', 8.05, '€',
      r'''
$$\frac{1.610.000.000}{200.000.000} = 8{,}05 \text{ €}$$

Circa **8 euro** a passeggero, su biglietti che costano molte volte tanto. In un settore così, basta poco per passare dal guadagno alla perdita: 9 euro di costi in più a passeggero, e l'utile non c'è più.''', tol=0.05, dec=2),
    Q("Velonda compra i motori delle sue bici elettriche da tre soli fornitori al mondo. Quale delle cinque forze pesa di più, qui?",
      ['I concorrenti: le altre aziende di bici elettriche', 'I fornitori: pochi, con un pezzo indispensabile, possono decidere il prezzo', 'I clienti: possono comprare una bici senza motore'], 1,
      "Quando un pezzo indispensabile si compra da pochi, sono loro ad avere il coltello dalla parte del manico: se alzano il prezzo, Velonda può solo pagare o cambiare progetto. È una forza che toglie margine senza che Velonda abbia sbagliato niente.",
      no=["I concorrenti contano, ma qui la domanda è su chi vende i motori: e quelli sono pochi.", None, "Qualcuno sceglierà una bici normale, ma chi vuole un'elettrica ha bisogno del motore: il potere è di chi lo produce."]),
    Q("Nora confronta due aziende con lo stesso margine operativo, il 12%. La prima vende un prodotto che si compra con un clic da venti concorrenti uguali. La seconda vende un pezzo che sa fare solo lei, ai clienti che hanno già le sue macchine. Quale terrà meglio quel margine nei prossimi anni?",
      ['Uguale: oggi hanno lo stesso margine operativo', 'La seconda: clienti legati, e nessuno sa fare il suo pezzo', 'La prima: con venti concorrenti è abituata a lottare'], 1,
      "Il margine di oggi è lo stesso, ma le forze intorno no. La prima è esposta alla guerra sui prezzi e ai clienti che confrontano: basta un concorrente che taglia, e il 12% si assottiglia. La seconda ha clienti legati e nessun sostituto. Per decidere quanto vale un margine, bisogna chiedersi quanto durerà.",
      no=["Oggi sì. Ma le forze intorno decidono quanto durerà: e per la prima sono molto più dure.", None, "Lottare non basta: con venti concorrenti uguali, il prezzo lo fa il mercato, non lei."], mossa='decisione'),
  ], "Quanto guadagna un settore lo decidono cinque forze: i concorrenti di oggi, quelli che possono arrivare, i prodotti che sostituiscono, i fornitori e i clienti. Per Velonda la forza più pericolosa sono i fornitori di motori e batterie; la più favorevole, i clienti dei ricambi. Le compagnie aeree hanno forze durissime: Buffett le chiamava un pozzo senza fondo, e nel 2020 ha venduto tutto. Ma anche in un settore difficile c'è chi guadagna, come Ryanair, con i costi più bassi.",
     idea="Se il prodotto piace a tutti, l'azienda guadagna."),

  # ---------------------------------------------------------------------------------------------------
  LF('az-3-04', 'muro', 'Chi può entrare', 10, [
    G("Lipitor, un farmaco contro il colesterolo, ha portato a Pfizer più di 100 miliardi di dollari dal 1997, fino a 13 miliardi in un anno. Il 30 novembre 2011, negli Stati Uniti, scade il suo brevetto. Meno di un anno dopo, di quanto sono scese le vendite di Lipitor negli Stati Uniti?",
      "**Dell'87%**, nel terzo trimestre del 2012 contro lo stesso trimestre di un anno prima. Il farmaco era lo stesso, i medici gli stessi. Era sparita la barriera: il brevetto, che per anni aveva tenuto fuori chiunque volesse fare la stessa pillola.\n\nUn'azienda che guadagna tanto attira concorrenti. Se continua a guadagnare tanto, è perché qualcosa li tiene fuori. In questa lezione vedi che cosa, e che cosa succede quando smette.",
      options=['Del 10%: i medici sono abituati al nome', 'Più o meno della metà', "Dell'87%"], ans=2, mossa='trappola'),
    P('Le barriere', r'''
Se in un settore si guadagna molto, perché nessuno entra a prendersi una fetta? Perché qualcosa lo impedisce. Sono le **barriere all'ingresso**.

• **Brevetti e licenze**: la legge vieta di copiare, o di entrare senza permesso.
• **Grandezza**: chi produce tanto ha costi più bassi; un nuovo arrivato parte piccolo e caro.
• **Capitali**: per entrare servono miliardi prima di vendere il primo pezzo.
• **Marchio e abitudini**: i clienti si fidano di chi conoscono.
• **Costi per cambiare**: lasciare un fornitore costa tempo, soldi, fatica.

Quando le barriere sono alte, nel settore restano poche aziende: si dice che è **concentrato**. Con pochi concorrenti, la guerra dei prezzi è più rara e i margini più alti.

Per Velonda le barriere sono medie sulle bici: servono una fabbrica e un marchio, ma si possono costruire. Sono alte sui ricambi, dove contano i suoi pezzi.''', mossa='perche'),
    P('È successo davvero: in due a costruire gli aerei', r'''
Gli aerei di linea grandi, nel mondo, li costruiscono in pratica due aziende: l'europea Airbus e l'americana Boeing. Si parla di duopolio, il mercato di due.

Le barriere sono altissime: servono decine di miliardi e decenni di lavoro, certificazioni di sicurezza, una rete di assistenza in tutto il mondo, e compagnie aeree disposte a fidarsi di un aereo nuovo.

La cinese COMAC ci prova da anni: il suo C919 ha più di mille ordini, ma secondo gli esperti del settore le serviranno ancora almeno dieci o vent'anni per essere un vero concorrente.

Nel 2024 Airbus consegna 766 aerei, Boeing 348. Chi deve comprare un aereo grande sceglie tra due.

È la concentrazione nella sua forma più pura: per entrare nel mercato non bastano i soldi, serve il tempo.''', mossa='mondo', fonte='airbus-boeing-2024'),
    P('Il rovescio: la barriera non ti salva da te stesso', r'''
Allora chi è protetto da barriere alte guadagna sempre? No: le barriere tengono fuori i concorrenti, non gli errori.

Boeing è una delle due aziende del duopolio. Eppure dal 2019 al 2024 perde in tutto circa 36 miliardi di dollari. Prima il blocco del 737 MAX dopo due incidenti mortali, poi la pandemia, poi problemi di qualità in fabbrica, ritardi, e nel 2024 uno sciopero: in quell'anno perde 11,8 miliardi.

Le compagnie non avevano un terzo costruttore a cui rivolgersi: chi poteva, ha comprato Airbus.

Una barriera è il motivo per cui un buon margine può durare. Non garantisce che l'azienda continui a meritarlo. E quando la barriera è un brevetto, ha anche una data di scadenza, scritta in anticipo: come per Lipitor.''', mossa='rovescio', fonte='boeing-perdite-2024'),
    BK("Alza o abbassa le barriere all'ingresso?", ['Alza', 'Abbassa'], [
      ('Un brevetto che dura ancora dieci anni', 0, 'Nessuno può copiare il prodotto per dieci anni.'),
      ('Le macchine per produrre costano sempre meno', 1, 'Con meno soldi, entrano più concorrenti.'),
      ('I clienti comprano online e confrontano i prezzi', 1, 'Un nuovo arrivato può farsi trovare subito.'),
      ('Servono licenze dello Stato per vendere', 0, 'Chi non ha la licenza resta fuori.'),
      ('Un marchio di cui i clienti si fidano da decenni', 0, 'Un nuovo marchio deve conquistare la fiducia da zero.')]),
    N(r'''
Un'azienda vende un prodotto a 50 €; produrlo le costa 20 €. Scade il suo brevetto, entrano i concorrenti, e il prezzo scende a 35 €, con gli stessi costi.

Di quanto scende, in percentuale, il guadagno su ogni prodotto?''', 50, '%',
      r'''
Prima: 50 − 20 = 30 € a prodotto. Dopo: 35 − 20 = 15 €.

$$\frac{15 - 30}{30} = -50\%$$

Il prezzo scende del 30%, il guadagno a prodotto della **metà**. E con meno clienti, perché una parte passa ai concorrenti, il guadagno totale scende ancora di più.''', tol=0),
    Q("Un settore è concentrato: tre aziende si dividono quasi tutto il mercato, con margini operativi del 25%. Che cosa ti dice questo, da solo?",
      ['Che le tre aziende guadagneranno così per sempre', 'Che oggi la concorrenza è debole, ma conta che cosa tiene fuori gli altri', 'Che il settore è truccato, e conviene starne lontani'], 1,
      "Pochi concorrenti e margini alti dicono che oggi qualcosa protegge il settore. La domanda è che cosa: un brevetto che scade, una licenza che può cambiare, una tecnologia che invecchia, o un vantaggio che si rinnova? Il margine vale quanto la barriera che lo difende.",
      no=["I margini alti attirano concorrenti: restano solo finché la barriera tiene.", None, "La concentrazione può nascere da costi, marchio o brevetti del tutto legittimi: va capita, non evitata per principio."]),
    Q("Nora valuta un'azienda di farmaci: guadagna il 40% di margine operativo, e due terzi dei suoi utili vengono da un farmaco il cui brevetto scade tra tre anni. Che cosa guarda prima di tutto?",
      ['Il margine: il 40% è un segno ottimo di forza', 'Che cosa ha pronto per sostituire quegli utili quando arriveranno i generici', 'Quanti medici prescrivono oggi quel farmaco'], 1,
      "Il 40% di oggi è protetto da una barriera con una data di scadenza. Dopo, come per Lipitor, le vendite di quel farmaco possono crollare. Quello che conta è se l'azienda ha altri farmaci in arrivo, e se il prezzo di oggi tiene conto di quello che succederà tra tre anni.",
      no=["Il margine di oggi è protetto da un brevetto che scade: tra tre anni può essere molto più basso.", None, "Oggi sono tanti, ma quando arriveranno i generici prescriveranno quelli, che costano molto meno."], mossa='decisione'),
  ], "Un'azienda che guadagna tanto attira concorrenti: se continua a guadagnare, è perché qualcosa li tiene fuori. Sono le barriere all'ingresso: brevetti e licenze, grandezza, capitali, marchio, costi per cambiare. Quando sono alte, il settore è concentrato, come gli aerei di linea, costruiti in pratica da Airbus e Boeing. Ma le barriere scadono, come il brevetto di Lipitor, e non proteggono dagli errori: Boeing, nel duopolio, ha perso circa 36 miliardi tra il 2019 e il 2024.",
     idea="Se un'azienda guadagna tanto, continuerà a guadagnare tanto."),
]
