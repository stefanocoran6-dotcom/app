"""Az1, capitolo 6, «Come la compro?». La sala delle grida.
Che cosa invecchia: l'imposta sulle transazioni (il raddoppio dal 2027 aspetta il Senato: da riguardare a gennaio 2027), tasse e bollo (ogni gennaio), i giorni tra ordine e scambio (dall'11 ottobre 2027 uno invece di due), gli orari di Borsa, le pene per l'abuso di informazioni privilegiate.
Velonda, le altre aziende, le app, i prezzi e le persone sono inventati. Sono fatti: il 24 agosto 2015 a Wall Street, gli orari di Milano, le imposte, le pene.
Colori: chi vende arancione, chi compra verde, le tue azioni gialle."""
from scrivi import *
ISTRUZIONI=("Borsa Italiana, istruzioni al regolamento dei mercati, 19 ottobre 2026: orari, aste e precedenze","https://www.borsaitaliana.it/borsaitaliana/regolamenti/istruzioni/istruzionialregolamento-19102026.pdf")
APERTURA=("Borsa Italiana, glossario: come si calcola il prezzo dell'asta","https://www.borsaitaliana.it/borsa/glossario/prezzo-teorico-d-asta.html")
CHIUSURA=("Borsa Italiana, glossario: l'asta di chiusura","https://www.borsaitaliana.it/borsa/glossario/asta-di-chiusura.html")
UNGIORNO=("Regolamento (UE) 2025/2075: dall'11 ottobre 2027 un giorno invece di due","https://eur-lex.europa.eu/eli/reg/2025/2075/oj")
CONSOBT1=("Consob, dal ciclo di due giorni a quello di un giorno","https://www.consob.it/it/web/area-pubblica/ciclo-di-regolamento-di-t-1")
STACCO=("Borsa Italiana, le date del dividendo","https://www.borsaitaliana.it/notizie/sotto-la-lente/calendario-societario-dividendi.htm")
CASSA=("Euronext Clearing: la società che garantisce gli scambi","https://www.euronext.com/it/clearing/chi-siamo/servizi-di-clearing")
SEPARATI=("Testo unico della finanza, articolo 22: i titoli dei clienti sono separati","https://www.brocardi.it/testo-unico-intermediazione-finanziaria/parte-ii/titolo-ii/capo-ii/art22.html")
FNG=("Camera dei deputati, le tutele di chi investe e il Fondo nazionale di garanzia","https://temi.camera.it/leg19/temi/il-settore-bancario-e-assicurativo")
TOBIN=("Agenzia delle Entrate, l'imposta sulle transazioni finanziarie","https://www.agenziaentrate.gov.it/portale/schede/pagamenti/imposta-sulle-transazioni-finanziarie/infogen-imposta-transazioni-finanziarie")
MANOVRA=("Camera dei deputati, dossier sulla legge di bilancio 2027","https://documenti.camera.it/leg19/dossier/pdf/ID0016fvol1.pdf")
MANOVRA2=("Sky TG24, 22 dicembre 2026: l'imposta sulle transazioni nella manovra","https://tg24.sky.it/economia/2026/12/22/tobin-tax-raddoppia-manovra-2027")
VENTISEI=("Agenzia delle Entrate, circolare 19/E del 27 giugno 2014: l'aliquota del 26%","https://def.finanze.it/DocTribFrontend/getContent.do?id=%7BB9F7D219-734D-4F78-A8DD-16614ECC4890%7D")
PAGATI=("PwC Legal: il divieto europeo di farsi pagare per gli ordini dei clienti","https://legal.pwc.de/en/news/articles/germanys-pfof-ban-is-now-fully-in-force")
PAGATI3=("Osborne Clarke: dopo il divieto l'app può ancora vendere e comprare lei stessa","https://www.osborneclarke.com/de/insights/das-pfof-verbot-ist-da-gestaltungsspielraeume-fuer-wertpapierfirmen-und-neo-broker")
SERALE=("Borsa Italiana, regolamento del mercato serale, 19 ottobre 2026: dalle 18:00 alle 20:30","https://www.borsaitaliana.it/borsaitaliana/regolamenti/trading-after-hours-market/regolamentotah-20261019.pdf")
PAGATI2=("Regulation Tomorrow, luglio 2026: che cosa resta permesso alle app","https://www.regulationtomorrow.com/2026/07/bafin-outlines-key-dos-and-donts-for-neobrokers-after-the-pfof-ban-took-effect-in-germany/")
SEC15=("SEC, i prezzi del 24 agosto 2015","https://www.sec.gov/marketstructure/research/equity_market_volatility.pdf")
NYSE15=("Borsa di New York, che cosa cambiare dopo il 24 agosto 2015","https://www.nyse.com/publicdocs/Strengthening_US_equity_market_structure.pdf")
NYSE16=("Borsa di New York, avviso: niente più ordini stop dal 26 febbraio 2016","https://www.nyse.com/publicdocs/NYSE_Client_Notice_Reminder_of_Removal_of_Stop_and_GTC_Orders.pdf")
PASSO=("Regolamento delegato (UE) 2017/588: il passo minimo dei prezzi","https://eur-lex.europa.eu/eli/reg_del/2017/588")
AMF26=("AMF, l'autorità francese, 2026: quanto si scambia in chiusura a Parigi","https://www.amf-france.org/en/news-publications/news/amf-analyses-rise-closing-auction-trading-activity-french-equity-market")
ESEGUI=("Regolamento delegato (UE) 2017/565, articoli 64-66: il risultato migliore per chi manda un ordine","https://eur-lex.europa.eu/eli/reg_del/2017/565/oj")
PEROLD=("Perold, «The Implementation Shortfall: Paper Versus Reality», Journal of Portfolio Management, primavera 1988","https://www.proquest.com/docview/195579087")
NASCOSTI=("Milano Finanza, aprile 2024: gli ordini non visibili alla Borsa di Milano","https://www.milanofinanza.it/news/dark-pool-per-attrarre-liquidita-2629357")
PENA=("Testo unico della finanza, articolo 184: abuso di informazioni privilegiate","https://www.brocardi.it/testo-unico-intermediazione-finanziaria/parte-v/titolo-i-bis/capo-ii/art184.html")
PENA2=("Teleborsa, 17 aprile 2026: insider trading, le regole di oggi","https://www.teleborsa.it/Guide/2026/04/17/insider-trading-come-funziona-origini-e-quali-sono-le-regole-oggi-1.html")
MANIPOLA=("Testo unico della finanza, articolo 185: manipolazione del mercato","https://www.brocardi.it/testo-unico-intermediazione-finanziaria/parte-v/titolo-i-bis/capo-ii/art185.html")
MAR=("Regolamento (UE) 596/2014 sugli abusi di mercato","https://eur-lex.europa.eu/eli/reg/2014/596/oj")
MONDO=("Bhattacharya e Daouk, «The World Price of Insider Trading», Journal of Finance, 2002","https://econpapers.repec.org/RePEc:bla:jfinan:v:57:y:2002:i:1:p:75-108")

racconto('Az1',6,"Hai deciso: vuoi 250 azioni di Velonda, l'azienda di bici di questo corso. Apri l'app della banca e il dito è già sul tasto «Compra». Tra quel tasto e le azioni tue c'è una sala intera di gente che chiede, offre e aspetta.",
 ["leggere i due prezzi di un'azione, e dire quale ti tocca","scegliere l'ordine giusto, e dire che cosa non ti promette","riconoscere una notizia che non puoi usare"])

# ------------------------------------------------------------------ 1. dal tasto alla proprietà
ck(100*12.02+100*12.05+50*12.10,3012); ck(3012/250,12.048); ck(3012+5,3017); ck(200*.4,80); ck(200*9,1800)
ck(2.33*2*1.41,6.57); ck(10000*.0657,657); ck(2.33*2,4.66)
consegna('Az1-6-1',"Metti in fila quello che succede dal tasto «Compra» alle azioni tue","Compri 40 azioni di un'azienda che fa orologi. Ogni passaggio può cominciare solo quando quello prima è finito.")
L('Az1',6,1,
 scommetti("È lunedì. Nell'app della banca cerchi Velonda, un'azienda inventata che fa bici. Vuoi 250 azioni, cioè 250 piccole parti dell'azienda: costano circa 12 € l'una. Tocchi «Compra», e l'ordine passa subito.","Chi te le vende, e quando diventano tue?",
  ["La mia banca, e sono mie subito","Uno sconosciuto, e sono mie mercoledì","Velonda, e sono mie subito"],1,"Uno sconosciuto, e sono tue mercoledì. La banca porta solo il tuo ordine. Soldi e azioni si scambiano due giorni lavorativi dopo.",esito="In realtà"),
 guarda(fig('tempo',tappe=[["Lunedì, ore 10","Tocchi «Compra», e la banca porta l'ordine in Borsa",'g'],["Un attimo dopo","La Borsa trova chi vende: tre persone",'c'],["Sempre lunedì","Una cassa si mette in mezzo e garantisce per tutti",'a'],["Mercoledì","3.012 € vanno a chi vendeva, 250 azioni vengono a te",'m'],["Da mercoledì","Le azioni stanno nel tuo deposito titoli",'l']]),None,None),
 fai('fila',"","","",fila=[
  ["Tocchi «Compra» e confermi","Finché non confermi, non parte niente."],
  ["La banca guarda se hai i soldi","Se sul conto non bastano, l'ordine si ferma qui."],
  ["L'ordine arriva in Borsa","È la banca che lo manda. Da solo non puoi: serve qualcuno autorizzato."],
  ["La Borsa trova chi vende 40 azioni","Prima passa chi chiede meno. Da qui il prezzo è deciso."],
  ["La cassa di compensazione si mette in mezzo","Compra da chi vende e vende a te. Se uno dei due sparisce, ci pensa lei."],
  ["Due giorni lavorativi dopo, soldi e azioni si scambiano","I soldi vanno a chi vendeva, le azioni vengono a te. Adesso sei socio."],
  ["Nel tuo deposito titoli ci sono 40 azioni","È il conto dove stanno le azioni. La banca le custodisce, ma sono tue."]]),
 domanda("Un'azienda versa ai soci un dividendo, cioè una parte dei suoi guadagni. Lo dà a chi risulta proprietario martedì sera. Tu compri lunedì mattina. Soldi e azioni si scambiano due giorni lavorativi dopo l'ordine. Il dividendo ti spetta?",
  [("No: divento proprietario mercoledì",1),("Sì: lunedì viene prima di martedì","-"),("Sì, ma solo per i giorni da martedì in poi","-")],"-","-"),
 nome("Regolamento","-",
  [("compri lunedì",r"\A{\text{mercoledì}}=\B{\text{lunedì}}+\C{2}"),("con le lettere",r"\A{R}=\B{T}+\C{2}"),("quanto esce dal conto",r"\D{3.017}=3.012+5")],
  [("R","il giorno in cui soldi e azioni passano di mano"),("T","il giorno in cui l'ordine passa. In inglese trovi scritto «T+2»"),("2","giorni lavorativi: sabato e domenica non contano")],conto="Sono tue",
  esame=[("intermediario: chi porta i tuoi ordini in Borsa e custodisce i titoli","broker"),("cassa di compensazione, o controparte centrale","clearing house, central counterparty (CCP)"),("ordine al mercato","market order"),("regolamento: il giorno in cui soldi e titoli si scambiano","settlement")],
  regole=dict(anno=2026,x=["Oggi in Europa soldi e azioni si scambiano due giorni lavorativi dopo l'ordine. Dall'11 ottobre 2027 il giorno sarà uno.",
    "Per il dividendo conta chi è proprietario la sera di un giorno preciso. Un esempio vero sono le aziende che lo hanno pagato mercoledì 22 aprile 2026. I proprietari si contavano martedì 21. Chi comprava da lunedì 20 in poi non lo prendeva: per averlo bisognava comprare entro venerdì 17.",
    "I titoli dei clienti sono separati da quelli della banca: se fallisce, chi aspetta soldi da lei non li può toccare. Se poi qualche titolo manca, il Fondo nazionale di garanzia rimborsa fino a 20.000 € a persona. Se invece il prezzo scende, la perdita è tutta tua."],fonti=[UNGIORNO,CONSOBT1,STACCO,SEPARATI,FNG])),
 piana=d3("Compri delle azioni giovedì. Soldi e azioni si scambiano due giorni lavorativi dopo. La Borsa è chiusa il sabato e la domenica. Quando diventano tue?",[("Lunedì",1),("Sabato","-"),("Giovedì, subito","-")],"-","-"),
 tosta=d3("Compri 200 azioni a 9 €. Prima del giorno dello scambio, chi te le vendeva fallisce. Intanto il prezzo è salito a 9,40 €. Chi paga quello che costano in più, e quanto?",
  [("La cassa di compensazione, 80 €",1),("Tu, 80 €","-"),("La cassa di compensazione, 1.800 €","-")],"-","-"),
 fondo=[perche("Quanti soldi chiede la cassa, per stare tranquilla?",["la cassa ha promesso di comprare o vendere azioni per un valore \\(V\\), e lo farà dopo \\(t\\) giorni","ogni giorno il prezzo di solito si muove di \\(\\sigma\\), in percentuale. \\(\\sigma\\) si legge «sigma»: si chiama deviazione standard","quello che succede un giorno non dice niente sul giorno dopo"],
   [(r"\text{var}_t=\sigma^2+\sigma^2+\dots=t\,\sigma^2","se i giorni non si influenzano, si sommano i quadrati degli spostamenti, uno per giorno"),
    (r"\sigma_t=\sigma\sqrt{t}","la radice riporta alla percentuale. In due giorni il prezzo non si muove il doppio di uno, ma 1,41 volte"),
    (r"M=z\,\sigma\sqrt{t}\;V","quanto chiede a chi lavora con lei. z dice quanto vuole stare sicura: con 2,33 i soldi bastano in 99 casi su 100"),
    (r"\dfrac{M_1}{M_2}=\sqrt{\dfrac{1}{2}}\approx0{,}71","con un giorno solo di attesa basta il 71% di quello che serve con due")],
   "Mettiamo 10.000 € di azioni, che in un giorno si muovono in media del 2%. Mettiamo anche z a 2,33 e la radice di 2 a 1,41.\n#in due giorni si muovono di|2% × 1,41|2,82%\n#nel caso peggiore su 100|2,33 × 2,82%|6,57%\n#la cassa chiede|10.000 × 6,57%|657 €\n#con un giorno solo|2,33 × 2%|4,66%\n#la cassa chiede|10.000 × 4,66%|466 €\n#in meno|657 − 466|191 €\nÈ uno dei motivi per cui l'Europa passa da due giorni a uno.",
   "Il conto dà per scontato che i prezzi si muovano poco e spesso. A volte invece saltano tutti insieme, e di molto. Per questo la cassa chiede qualcosa in più, e tiene un altro fondo per i giorni peggiori."),
  quandono("Che cosa questa catena non ti promette","Funziona quasi sempre, e non te ne accorgi. Ma ogni pezzo garantisce una cosa sola.",
   [("Il prezzo che leggi","Tra quando leggi e quando confermi il prezzo può cambiare. Con un ordine al mercato compri lo stesso, a quello che trovi."),
    ("Che la Borsa sia sempre aperta","Per esempio, a Milano gli scambi normali vanno dalle 9 alle 17:30, e solo nei giorni feriali. E una singola azione si può fermare per un po', se il prezzo si muove troppo in fretta."),
    ("Che la banca non sbagli","Se la banca fallisce le azioni restano tue. Se però qualcuna non si trova più, il Fondo nazionale di garanzia rimborsa fino a 20.000 €. Mettiamo che ne manchino per 26.000 €.\n#li perdi tu|26.000 − 20.000|6.000 €")],
   "Prima di aprire un conto, cerca il nome della società negli elenchi di chi è autorizzato: li tengono Consob e Banca d'Italia, e si guardano gratis."),
  spiega(("Che cosa fa l'intermediario?",["porta il tuo ordine in Borsa","custodisce le azioni, che restano tue"]),
   ("Perché c'è una cassa in mezzo?",["chi compra e chi vende non si conoscono","se uno dei due sparisce, la cassa mantiene la promessa"]),
   ("Quando i due giorni contano?",["quando sta per arrivare un dividendo","quando vendi perché ti servono i soldi"]),
   ("Vendi 60 azioni a 22 € mercoledì. La banca trattiene 4 €. Quanto ti arriva, e quando?",r"60\times22-4","1.316 €, venerdì",
    "Prima i soldi, poi i giorni.\n#le azioni|60 × 22|1.320 €\n#ti arrivano|1.320 − 4|1.316 €\nMercoledì più due giorni lavorativi: venerdì."))],
 adesso="Compro da uno sconosciuto. Le azioni sono mie due giorni lavorativi dopo.",scena=[['banca','la tua banca'],['telefono','«Compra»',1],['calendario','da quando?']],serve="Az1.1.3",
 vero="Se hai già comprato un titolo, apri nell'app della banca la conferma dell'ordine. Trova due date: quella dell'operazione e quella della valuta, o regolamento. Per le azioni in mezzo ci sono due giorni lavorativi. Se non hai mai comprato, cerca sul calendario: ordine oggi, azioni tue quando?",
 fonti=[UNGIORNO,STACCO,CASSA,SEPARATI,FNG])

# ------------------------------------------------------------------ 2. due app
ck(250*12.02,3005); ck(250*11.98,2995); ck(250*.04+2*5,20); ck(250*(12.05-11.95),25); ck(50*.04+10,12); ck(50*.1,5)
ck(250*13.48-3005-10,355); ck(355*.26,92.3); ck(355-92.3,262.7); ck(250*10.48-3005-10,-395); ck(2620*.002,5.24)
ck(90*.04+8,11.6); ck(90*.2,18); ck(20*.02+4,4.4); ck(20*.1,2); ck(300*7.94,2382); ck(300*7.98,2394); ck(8000*.995**6,7762.98); ck(10/.06,166.67)
SCHERMI=fig('foglio',titolo="La stessa azione, due app",righe=[["App con la commissione",None,'sez'],["Compri a","30,02 €"],["Vendi a","29,98 €"],["A ogni ordine","4 €"],["App «zero commissioni»",None,'sez'],["Compri a","30,10 €"],["Vendi a","29,90 €"],["A ogni ordine","0 €"]])
consegna('Az1-6-2',"Riempi il conto delle due app e trova quella che costa meno","Vuoi 90 azioni della stessa azienda. Per confrontare le app fai finta di comprarle e di rivenderle subito.")
L('Az1',6,2,
 stima("Un'app promette zero commissioni, cioè niente da pagare a ogni ordine. Per le azioni di Velonda, azienda inventata, leggi due prezzi: 11,98 € e 12,02 €. Ne compri 250 e un secondo dopo le rivendi. I due prezzi non si muovono.","Quanti euro ti mancano?",0,50,2,10,2,"€",
  "Ti mancano 10 €. Compri al prezzo più alto e vendi al più basso: su ogni azione lasci 4 centesimi, anche se l'app non chiede niente.",esito="Ti mancano"),
 guarda(fig('ordini',vende=[[12.10,900],[12.05,600],[12.02,400]],compra=[[11.98,350],[11.95,500],[11.90,1000]],presi=250,nm="la forbice",nq="quante azioni",leg=[['c',"qui compri"],['m',"qui vendi"],['g',"le tue 250"]]),None,None),
 fai('conto',"","","",sopra=SCHERMI,titolo="Compri e rivendi 90 azioni",conto=[
   scrivi("Prima app: compri a 30,02 € e vendi a 29,98. Quanto lasci per i due prezzi?",3.60,"€",r=["Prima app: i due prezzi","3,60 €"],ok="Compri a 30,02 e vendi a 29,98.\n#su un'azione|30,02 − 29,98|0,04 €\n#su 90|90 × 0,04|3,60 €",no="Trova quanto lasci su un'azione: il prezzo a cui compri meno quello a cui vendi. Poi moltiplica per 90.",tol=.011),
   scrivi("E in tutto, contando 4 € per ognuno dei due ordini?",11.60,"€",r=["Prima app, in tutto","11,60 €",'tot'],ok="Un ordine per comprare e uno per vendere.\n#i due ordini|2 × 4|8 €\n#in tutto|3,60 + 8|11,60 €",no="La commissione si paga a ogni ordine, e gli ordini sono due. Poi aggiungi i 3,60 € di prima.",tol=.011),
   scrivi("App «zero commissioni»: compri a 30,10 € e vendi a 29,90. Quanto lasci in tutto?",18,"€",r=["Seconda app, in tutto","18 €",'tot'],ok="Qui i due prezzi sono più lontani.\n#su un'azione|30,10 − 29,90|0,20 €\n#su 90|90 × 0,20|18 €",no="Non c'è commissione, ma i due prezzi sono 30,10 e 29,90. Quanto lasci su un'azione? E su 90?",tol=.011),
   passo("Per queste 90 azioni, quale app costa meno?",[("Quella con la commissione: 6,40 € in meno",1),("Quella «zero commissioni»: 8 € in meno","Hai guardato solo la commissione. Nella seconda app lasci 18 € per i due prezzi."),("Sono uguali: l'azione è la stessa","L'azione è la stessa, i prezzi no. Una app ti chiede 30,02 €, l'altra 30,10.")],r=["Differenza","6,40 €"],ok="#la differenza|18 − 11,60|6,40 €\nCosta meno l'app che fa pagare la commissione.")]),
 domanda("Compri 20 azioni e le rivendi subito. La prima app chiede 2 € a ordine, e ha due prezzi: 9,99 € e 10,01 €. La seconda non ha commissioni, e i suoi prezzi sono 9,95 € e 10,05 €. Quale ti costa meno, in tutto?",
  [("La seconda: 2 € contro 4,40",1),("La prima: 0,40 € contro 2","-"),("La seconda: 0 € contro 4","-")],"-","-"),
 nome("Forbice","-",
  [("la forbice di Velonda",r"\A{0{,}04}=12{,}02-11{,}98"),("comprare e rivendere, con 5 € a ordine",r"\B{20}=\C{250}\times\A{0{,}04}+2\times\D{5}"),("con le lettere",r"\B{K}=\C{N}\cdot\A{f}+2\,\D{c}")],
  [("f","la forbice: la differenza tra i due prezzi"),("K","quanto ti costa comprare e poi rivendere"),("N","quante azioni"),("c","la commissione, per ogni ordine")],conto="Ti mancano",
  esame=[("forbice denaro-lettera","bid-ask spread"),("denaro: il prezzo a cui vendi subito","bid price"),("lettera: il prezzo a cui compri subito","ask price, offer price"),("imposta sulle transazioni","financial transaction tax, Tobin tax")],
  regole=dict(anno=2026,x=["Nel 2026 chi compra in Borsa azioni di grandi aziende italiane paga un'imposta dello 0,20%. Fuori dalla Borsa è lo 0,40%. Fino al 2025 era la metà. La paga solo chi compra. Sono esenti le aziende che valgono in Borsa meno di 500 milioni: Velonda, con 240, è tra queste.",
    "Dal 2027 può cambiare. Il testo votato dalla Camera il 22 dicembre 2026 porta lo 0,20% allo 0,40% dal 1° gennaio 2027. Vale solo se anche il Senato lo conferma.",
    "Quando vendi e hai guadagnato, lo Stato prende il 26% del guadagno, tolte le commissioni. Se hai perso non paghi niente su quella vendita. L'imposta di bollo, invece, è lo 0,20% l'anno sul valore delle azioni, anche quando scendono.",
    "Farsi pagare da altri per mandare loro gli ordini dei clienti è vietato in tutta l'Unione europea. La Germania aveva una deroga: è finita il 30 giugno 2026."],fonti=[TOBIN,MANOVRA,MANOVRA2,VENTISEI,PAGATI])),
 piana=d3("Hai 300 azioni e le vuoi vendere subito. Sullo schermo leggi due prezzi: 7,94 € e 7,98 €. Non ci sono commissioni. Quanto incassi?",[("2.382 €",1),("2.394 €","-"),("2.388 €","-")],"-","-"),
 tosta=d3("Ettore ha 8.000 € in azioni. Ogni due mesi vende tutto e compra altro. Tra forbice e commissioni, ogni giro gli costa lo 0,5% di quello che ha. Mettiamo che i prezzi non si muovano. Dopo un anno quanto gli manca?",
  [("Circa 237 €",1),("40 €","-"),("4.000 €","-")],"-","-"),
 fondo=[perche("Da quante azioni conviene l'app che si fa pagare?",["le due app vendono la stessa azione, e tu compri e poi rivendi \\(N\\) azioni","la prima chiede \\(c\\) a ogni ordine e ha la forbice stretta, \\(f_1\\)","la seconda non chiede niente e ha la forbice larga, \\(f_2\\)"],
   [(r"K_1=2c+N f_1","quanto costa la prima: due ordini, più la sua forbice su ogni azione"),
    (r"K_2=N f_2","quanto costa la seconda: solo la forbice, ma più larga"),
    (r"2c+N f_1=N f_2","le due app costano uguale"),
    (r"N^{*}=\dfrac{2c}{f_2-f_1}","raccogli N e dividi. Sotto questo numero conviene la seconda, sopra la prima")],
   "Con i numeri di Velonda: 5 € a ordine, forbice di 4 centesimi contro 10.\n#i due ordini|2 × 5|10 €\n#la seconda costa in più, per azione|0,10 − 0,04|0,06 €\n#quante azioni per pareggiare|10 ÷ 0,06|166,67\nDa 167 azioni in su conviene l'app che si fa pagare.",
   "Il conto vale per chi compra e rivende agli stessi prezzi. Le forbici cambiano durante il giorno, e tante banche chiedono una percentuale con un minimo, non una cifra fissa."),
  quandono("Come guadagna un'app «gratis»","Un'azienda che non fa pagare niente guadagna da un'altra parte. Non è vietato, ma devi sapere dove.",
   [("Con la forbice","L'app sceglie dove mandare il tuo ordine. A volte dall'altra parte c'è lei stessa: ti vende le azioni al prezzo alto, le ricompra a quello basso, e la differenza resta a lei. La legge le chiede di cercare per te il risultato migliore: puoi farti spiegare come fa."),
    ("Con il cambio","Mettiamo che tu compri 2.000 € di azioni americane, e che l'app si tenga lo 0,5% per cambiare gli euro in dollari.\n#il cambio|2.000 × 0,5%|10 €\nLo paghi di nuovo quando vendi."),
    ("Con i soldi fermi e i titoli in prestito","L'app può guadagnare interessi sui soldi che lasci sul conto. Può anche prestare le tue azioni a chi le vuole vendere, se nel contratto hai detto di sì."),
    ("Non più facendosi pagare per i tuoi ordini","Certe grandi società pagavano le app per ricevere gli ordini dei clienti. In Europa adesso è vietato. In America è ancora permesso.")],
   "Per capire quanto hai pagato davvero, confronta il tuo prezzo con quello che sta in mezzo ai due. Mettiamo 12,00 € in mezzo, e tu che compri a 12,02: hai pagato 2 centesimi in più per azione. In inglese il doppio di questa distanza si chiama «effective spread»."),
  spiega(("Che cosa costa davvero un ordine?",["la forbice, cioè la distanza tra i due prezzi","la commissione, se c'è","l'imposta sulle transazioni, se l'azienda è grande e italiana"]),
   ("Perché «gratis» non basta?",["la forbice non è scritta tra i costi","con tante azioni può pesare più della commissione"]),
   ("Quando conviene l'app senza commissioni?",["quando compri poche azioni alla volta","quando i suoi due prezzi sono vicini come quelli delle altre"]),
   ("Compri 5.000 € di azioni di una grande azienda italiana, nel 2026. La banca chiede 7 €. Quanto paghi tra imposta e commissione?",r"5.000\times0{,}20\%+7","17 €",
    "L'imposta si calcola su quanto compri.\n#l'imposta|5.000 × 0,20%|10 €\n#in tutto|10 + 7|17 €\nQuando venderai pagherai solo la commissione: l'imposta è di chi compra."))],
 adesso="Compro al più alto, vendo al più basso. La differenza è un costo, anche se l'app è gratis.",scena=[['zero','commissioni'],['altalena','due prezzi',1]],serve="Az1.6.1",
 vero="In un giorno feriale, tra le 10 e le 17, apri il sito di Borsa Italiana e cerca un'azione. Trova i due prezzi, «denaro» e «lettera» (o «acquisto» e «vendita»). Moltiplica la differenza per 250: è quanto ti costa entrare e uscire.",
 fonti=[TOBIN,MANOVRA,MANOVRA2,PAGATI,PAGATI2,PAGATI3,ESEGUI,VENTISEI])

# ------------------------------------------------------------------ 3. lo stop
ck(250*(12-10),500); ck(250*(12-8),1000); ck(250*(12-6),1500); ck(100*(12-8),400); ck(200*(30-20),2000); ck(200*(30-25),1000); ck(200*(30-22),1600); ck(50*(18-15),150)
consegna('Az1-6-3',"Scegli un ordine ogni mattina, e fai costare i tuoi sbagli meno di 100 €","Quattro mattine, quattro situazioni diverse. Il numero in alto conta solo i soldi persi perché l'ordine era quello sbagliato.")
L('Az1',6,3,
 scommetti("Hai 250 azioni di Velonda, pagate 12 € l'una. Alla banca hai lasciato un ordine: «se il prezzo scende a 10 €, vendi tutto». La sera l'azione è a 11 €. Di notte esce una brutta notizia. La mattina il primo prezzo è 8 €.","Quanto perdi, con quell'ordine?",
  ["500 €: ha venduto a 10","1.000 €: ha venduto a 8","Niente: a 10 non c'è mai stata"],1,"1.000 €. L'ordine è partito, ma a 10 € non comprava più nessuno: ha venduto a 8.",esito="Perdi"),
 guarda(fig('linee',x=[0,7],y=[6,13],s=[["Fino alla sera",'a',[[0,11.9],[1,11.4],[2,11.7],[3,11]]],["La mattina dopo",'c',[[4,8],[5,8.4],[6,7.7],[7,8.1]]]],yl=[[10,"lo stop: 10 €"]],punti=[[3,0,"la sera, 11 €"],[4,1,"vendi a 8 €"]],xl=[[1.5,"ieri"],[5.5,"oggi"]],leg=[['a',"il prezzo ieri"],['c',"il prezzo oggi"]],lab="Il prezzo di ieri scende fino a 11 euro. Oggi riparte da 8 euro, senza passare da 10"),None,None),
 fai('simula',"","","",simula=dict(stato=dict(k=0),mostra=[["Persi per l'ordine sbagliato","k","e0"]],fig=dict(v="k",u="e0",min=0,max=1000),cade=["k>5000","Troppi soldi persi."],ok="k<100",
   no="Gli ordini sbagliati ti sono costati troppo. Prima di scegliere chiediti che cosa ti serve: un prezzo sicuro, o comprare e vendere di sicuro.",turni=[
   dict(t="Mattina 1",b="1ª",x="Una grande azienda: ci sono 9.000 azioni in vendita a 20 €. Tu ne vuoi 100 oggi, per tenerle anni. Che ordine scrivi?",opz=[
     ["Compra subito, al prezzo che trovi",dict(k="k"),"Ce ne sono 9.000 a 20 €: le tue 100 le prendi tutte lì."],
     ["Compra, ma a non più di 19,50 €",dict(k="k+150"),"Fin lì il prezzo non scende. Il giorno dopo le paghi 21,50 €: 100 × (21,50 − 20) = 150 € in più."]]),
   dict(t="Mattina 2",b="2ª",x="Una piccola azienda: 50 azioni in vendita a 8 €, poi altre 200 a 9 €. Tu ne vuoi 250, e non hai fretta. Che ordine scrivi?",opz=[
     ["Compra subito, al prezzo che trovi",dict(k="k+200"),"Le prime 50 a 8 €, le altre a 9: 200 × (9 − 8) = 200 € in più."],
     ["Compra, ma a non più di 8,10 €",dict(k="k+20"),"Ne prendi 50 subito. Nel pomeriggio qualcuno vende le altre a 8,10 €: 200 × (8,10 − 8) = 20 € in più."]]),
   dict(t="Mattina 3",b="3ª",x="Hai 100 azioni a 30 €. In un giorno normale il prezzo sale o scende anche di 2 €. Vuoi un ordine che venda se va male davvero. A che prezzo lo metti?",opz=[
     ["A 29 €, così perdo poco",dict(k="k+400"),"Parte il giorno dopo, in una giornata normale. A fine mese l'azione è a 33 €: 100 × (33 − 29) = 400 € che non hai."],
     ["A 24 €, lontano dai movimenti di tutti i giorni",dict(k="k"),"Il prezzo va su e giù, ma a 24 € non ci arriva. Le azioni sono ancora tue."]]),
   dict(t="Mattina 4",b="4ª",x="Hai 100 azioni. Ieri erano a 12 €. Dopo una brutta notizia, stamattina chi compra offre 9 €. I soldi ti servono questa settimana, a qualunque prezzo. Che ordine scrivi?",opz=[
     ["Vendi subito, al prezzo che trovi",dict(k="k"),"Vendi a 9 €. È meno di ieri, ma la colpa è della notizia, non dell'ordine."],
     ["Vendi, ma a non meno di 11 €",dict(k="k+200"),"A 11 € non compra nessuno. Il giorno dopo devi vendere per forza, a 7 €: 100 × (9 − 7) = 200 € in meno."]])])),
 domanda("Hai 100 azioni, e la sera sono a 21 €. A Borsa chiusa lasci un ordine per la mattina: «vendi, ma a non meno di 20 €». Di notte esce una brutta notizia, e il primo prezzo è 17 €. Per tutto il giorno resta sotto i 18 €. Che cosa succede?",
  [("Non vende: le azioni restano mie",1),("Vende a 20 €, come ho scritto","-"),("Vende a 17 €, il primo prezzo","-")],"-","-"),
 nome("Ordine stop","-",
  [("se scende piano",r"\A{500}=\B{250}\times(\C{12}-\D{10})"),("se salta di notte",r"\A{1.000}=\B{250}\times(\C{12}-\D{8})"),("con le lettere",r"\A{L}=\B{N}\,(\C{P}-\D{V})")],
  [("L","quanto perdi"),("N","quante azioni hai"),("P","quanto le hai pagate"),("V","il prezzo a cui vendi davvero. Lo stop non lo decide: decide solo quando parte l'ordine")],conto="Perdi",
  esame=[("ordine stop","stop order, stop-loss order"),("ordine con limite","limit order"),("ordine stop con limite","stop-limit order"),("salto di prezzo tra la sera e la mattina","overnight gap")],
  regole=dict(anno=2026,x=["A Milano gli scambi continui vanno dalle 9:00 alle 17:30. Un ordine che non si esegue subito resta valido per il tempo che hai scelto: un giorno, o fino a una data. Se non ricordi quali hai lasciato, l'app ha un elenco: «ordini aperti» o «in corso».",
    "Non tutte le banche offrono l'ordine stop, e ognuna può farlo funzionare in modo un po' diverso. Nei documenti c'è scritto quale prezzo lo fa partire e che ordine manda dopo.",
    "La Borsa di New York non accetta più ordini stop dal 26 febbraio 2016. Tanti risparmiatori pensavano che garantissero un prezzo. Le banche possono ancora offrirli: li tengono nei loro computer."],fonti=[ISTRUZIONI,NYSE16])),
 piana=d3("Scrivi un ordine: «compra 50 azioni, a non più di 15,10 €». In quel momento ce ne sono 800 in vendita a 15 €. A che prezzo compri?",[("15 €",1),("15,10 €","-"),("Non compri","-")],"-","-"),
 tosta=d3("Hai 200 azioni pagate 30 €. Lasci un ordine: «se scende a 26 €, vendi, ma a non meno di 25». La mattina il primo prezzo è 22 €. Durante il giorno non risale, e la sera è 20 €. Contando le azioni al prezzo della sera, quanto stai perdendo?",
  [("2.000 €",1),("1.000 €","-"),("1.600 €","-")],"-","-"),
 fondo=[perche("Quanto perdi in media con uno stop?",["hai pagato l'azione \\(P\\) e hai messo lo stop a \\(K\\), più in basso","se il prezzo scende piano, vendi a \\(K\\)","a volte invece salta e riparte da \\(J\\), sotto \\(K\\). Quando lo stop parte, è un salto con probabilità \\(q\\)"],
   [(r"\bar V=(1-q)K+qJ","il prezzo a cui vendi in media: quasi sempre K, ogni tanto J"),
    (r"\bar V=K-q\,(K-J)","raccogli: è lo stop, meno un pezzo del salto"),
    (r"P-\bar V=(P-K)+q\,(K-J)","quanto perdi in media: quello che avevi messo in conto, più i salti"),
    (r"P-J","quanto perdi quando il salto c'è. Qui q non compare: anche se è raro, la perdita è tutta intera")],
   "Mettiamo un'azione pagata 55 €, lo stop a 50 € e un salto che può portarla a 40 €. Capita in 10 casi su 100.\n#credi di perdere|55 − 50|5 €\n#il salto, in media|10% × (50 − 40)|1 €\n#perdi in media|5 + 1|6 €\n#nel caso brutto|55 − 40|15 €\nNel caso brutto perdi tre volte quello che avevi deciso.",
   "Quanto spesso capita un salto non lo sa nessuno in anticipo. Capita di più quando escono i conti dell'azienda, e con le aziende piccole. Per questo si guarda anche il caso brutto, e non solo la media."),
  quandono("Quale ordine, e quando","Ogni ordine è sicuro di una cosa e rischia l'altra: il prezzo, oppure comprare e vendere davvero.",
   [("Al mercato: sei quasi sicuro di comprare","Va bene per poche azioni di un'azienda molto scambiata. Con un'azienda piccola il prezzo può salire mentre compri."),
    ("Con limite: sei sicuro del prezzo","Metti il limite appena sopra il prezzo a cui si vende: compri subito, ma mai molto più in alto. Mettiamo 200 azioni in vendita a 12,02 € e un limite a 12,05.\n#al massimo paghi|200 × 12,05|2.410 €"),
    ("Stop: sei sicuro che parta","Quando il prezzo tocca il livello, vende al prezzo che trova. Se il prezzo salta, vendi molto più in basso. Se la Borsa ha fermato l'azione, aspetta anche lui."),
    ("Stop con limite: sei sicuro del prezzo, non di uscire","Sotto il limite non vende. Se il prezzo salta oltre, le azioni restano tue, e possono scendere ancora.")],
   "Lo stop guarda il prezzo, non l'azienda. Nora, che ha 250 azioni di Velonda, non lo usa: ha scritto quali notizie le farebbero cambiare idea, e controlla quelle."),
  spiega(("Che cosa promette uno stop?",["che a un certo prezzo parte un ordine","non promette il prezzo a cui vendi"]),
   ("Perché può vendere molto più in basso?",["parte e vende a chi c'è in quel momento","dopo una notizia, a quel prezzo può non esserci più nessuno"]),
   ("Quando fa danni?",["quando è troppo vicino al prezzo di tutti i giorni","quando tanti stop partono insieme"]),
   ("Hai 80 azioni pagate 25 €, con uno stop a 22 €. La mattina il primo prezzo è 18 €. Quanto perdi in più di quello che avevi messo in conto?",r"80\times(22-18)","320 €",
    "Confronta le due perdite.\n#avevi messo in conto|80 × (25 − 22)|240 €\n#perdi|80 × (25 − 18)|560 €\n#in più|560 − 240|320 €\nPiù del doppio di quello che pensavi."))],
 adesso="Lo stop decide quando parte l'ordine, non a che prezzo vendo.",scena=[['paracadute','stop a 10 €'],['sveglia','ore 9:00',1]],serve="Az1.6.2",
 vero="Apri l'app della tua banca e prova a preparare un ordine, senza confermarlo. Cerca la casella «tipo di ordine»: di solito trovi «a mercato», «con limite» e a volte «stop». Poi cerca «validità»: dice per quanto tempo l'ordine resta lì.",
 fonti=[SEC15,NYSE15,NYSE16,ISTRUZIONI])

# ------------------------------------------------------------------ 4. l'asta
B4=[(200,14),(300,13),(400,12.5)]; S4=[(200,12),(300,13),(400,13.5)]
q4=lambda p,B,S:min(sum(q for q,l in B if l>=p-1e-9),sum(q for q,l in S if l<=p+1e-9))
assert [q4(p,B4,S4) for p in(12,12.5,13,13.5)]==[200,200,500,200]; assert max((q4(p/100,B4,S4),p) for p in range(1150,1450))==(500,1300)
BG=[(100,9),(200,8.6),(300,8.3),(400,8.1)]; SG=[(150,8),(250,8.2),(200,8.3),(300,8.8)]
assert [q4(8+i/10,BG,SG) for i in range(11)]==[150,150,400,600,300,300,300,100,100,100,100]
BD=[(100,5),(300,4.8)]; SD=[(200,4.6),(200,4.8)]; assert [q4(p,BD,SD) for p in(4.6,4.8,5)]==[200,400,100]
consegna('Az1-6-4',"Sposta il prezzo fino a quello che fa passare di mano più azioni","Ieri sera l'azione era a 9 €, poi è uscita una brutta notizia. Comprano: 100 azioni fino a 9 €, 200 fino a 8,60, 300 fino a 8,30, 400 fino a 8,10. Vendono: 150 da 8 € in su, 250 da 8,20, 200 da 8,30, 300 da 8,80.","almeno 600 azioni che passano di mano")
L('Az1',6,4,
 stima("Ieri sera Velonda ha chiuso a 12 €. Di notte esce una buona notizia. Prima delle 9 chi vuole comprare scrive: 200 azioni fino a 14 €, 300 fino a 13, 400 fino a 12,50. Chi vuole vendere: 200 da 12 € in su, 300 da 13, 400 da 13,50.","A quanto riparte, alle 9?",11,14,.5,13,0,"€",
  "Riparte da 13 €: è il prezzo che fa passare di mano più azioni. Da 12,50 non è mai passato.",esito="Riparte da"),
 guarda(barre([["A 12 €",[[200,'m','200'],[700,'a','700']],"passano 200"],["A 12,50 €",[[200,'m','200'],[700,'a','700']],"passano 200"],["A 13 €",[[500,'m','500']],"passano 500"],["A 13,50 €",[[200,'m','200'],[700,'c','700']],"passano 200"]],max=900,leg=[['m',"passano di mano"],['a',"chi compra resta fuori"],['c',"chi vende resta fuori"]]),None,None),
 fai('leva',"","","",leva=dict(nome="Il prezzo di apertura",min=8,max=9,step=.1,da=9,u='e2',
   calc=dict(b="se(x<9.05,100,0)+se(x<8.65,200,0)+se(x<8.35,300,0)+se(x<8.15,400,0)",s="150+se(x>8.15,250,0)+se(x>8.25,200,0)+se(x>8.75,300,0)",m="min(b,s)"),
   val=[["Vogliono comprare","b","n0"],["Vogliono vendere","s","n0"],["Passano di mano","m","n0"]],ok="m>=600",a=8.3,
   fig=barre([["Vogliono comprare",[["m",'m'],["b-m",'a']],"{b|n0}"],["Vogliono vendere",[["m",'m'],["s-m",'c']],"{s|n0}"]],max=1000,leg=[['m',"passano di mano"],['a',"compratori fuori"],['c',"venditori fuori"]]))),
 domanda("Prima dell'apertura chi compra scrive: 100 azioni fino a 5 €, 300 fino a 4,80. Chi vende scrive: 200 azioni da 4,60 € in su, 200 da 4,80. La Borsa sceglie il prezzo che fa passare di mano più azioni. A quanto apre?",
  [("4,80 €",1),("5 €","-"),("4,60 €","-")],"-","-"),
 nome("Asta di apertura","-",
  [("a 13 €",r"\A{500}=\min(\B{500},\,\C{500})"),("a 12 €",r"\A{200}=\min(\B{900},\,\C{200})"),("con le lettere",r"\A{Q(p)}=\min\big(\B{D(p)},\,\C{O(p)}\big)")],
  [("Q(p)","quante azioni passano di mano, se il prezzo è p"),("D(p)","quante ne vuole chi accetta di pagare p, o di più"),("O(p)","quante ne dà chi accetta p, o di meno"),(r"\min","il più piccolo dei due: per ogni azione servono uno che compra e uno che vende")],conto="Riparte da",
  esame=[("asta di Borsa","call auction"),("libro degli ordini","order book"),("scambi continui, durante il giorno","continuous trading"),("chi tiene sempre esposti due prezzi","market maker")],
  regole=dict(anno=2026,x=["Alla Borsa di Milano gli ordini per l'apertura si raccolgono dalle 7:30 alle 9:00. Poi si scambia di continuo fino alle 17:30. Dalle 17:30 alle 17:35 c'è un'altra asta, che decide il prezzo di chiusura. Fino alle 17:40 si può ancora comprare e vendere a quel prezzo. Per alcune azioni c'è poi un mercato serale, dalle 18:00 alle 20:30.",
    "Ogni asta finisce in un momento a caso, negli ultimi 30 secondi. Così nessuno può aspettare l'ultimo istante per cambiare il prezzo e scappare.",
    "Se due prezzi fanno passare le stesse azioni, vince quello che lascia fuori meno azioni. Se sono pari anche lì, si guarda chi resta fuori: chi compra o chi vende. Per ultimo conta il prezzo più vicino a quello di prima."],fonti=[ISTRUZIONI,APERTURA,CHIUSURA,SERALE])),
 piana=d3("In un'asta, a 20 € ci sono 700 azioni che qualcuno vuole comprare e 450 che qualcuno vuole vendere. Quante passano di mano a quel prezzo?",[("450",1),("700","-"),("1.150","-")],"-","-"),
 tosta=d3("L'asta apre a 13 €, e chi vende ha 200 azioni. Tre persone ne vogliono 100 a testa. Ada ha scritto «fino a 14 €» alle 8:50, Bruno «fino a 13 €» alle 8:00, Carla «fino a 13 €» alle 8:30. Chi resta senza?",
  [("Carla",1),("Ada, che è arrivata per ultima","-"),("Nessuno: 67 azioni a testa","-")],"-","-"),
 fondo=[perche("Perché il prezzo giusto sta dove le due file si incrociano?",["\\(D(p)\\) sono le azioni che si vogliono comprare a un prezzo \\(p\\): se il prezzo sale, sono sempre di meno o uguali","\\(O(p)\\) sono quelle in vendita: se il prezzo sale, sono sempre di più o uguali","a un prezzo \\(p^{*}\\) le due file sono uguali: \\(D(p^{*})=O(p^{*})\\)"],
   [(r"Q(p)=\min\big(D(p),\,O(p)\big)","passano di mano le azioni della fila più corta"),
    (r"p<p^{*}\Rightarrow Q(p)\le O(p)\le O(p^{*})","sotto quel prezzo la fila corta è chi vende, e ha meno azioni che a \\(p^{*}\\)"),
    (r"p>p^{*}\Rightarrow Q(p)\le D(p)\le D(p^{*})","sopra, la fila corta è chi compra, e anche quella è più corta"),
    (r"Q(p)\le Q(p^{*})\ \text{per ogni}\ p","da nessuna parte ne passano di più")],
   "Mettiamo che si comprino 600 azioni fino a 7 €, e altre 200 fino a 6,50. E mettiamo che se ne vendano 300 da 6 € in su, e altre 300 da 7.\n#a 7 € comprano||600\n#a 7 € vendono|300 + 300|600\nLe due file sono uguali: passano 600 azioni.\n#a 6,50 € comprano|600 + 200|800\n#a 6,50 € vendono||300\nQui ne passano solo 300.",
   "Con gli ordini veri le file fanno dei gradini, e a volte non sono mai uguali. Allora si prende il prezzo dove ne passano di più, e servono altre regole se due prezzi sono pari."),
  quandono("Le regole che si vedono poco","Il prezzo lo decide la quantità più grande. Ma c'è altro da decidere, e le regole sono scritte prima.",
   [("Chi passa per primo","Prima chi offre il prezzo migliore. A parità di prezzo, chi ha scritto prima. Per questo cambiare un ordine può farti perdere il posto in fila."),
    ("Di quanto si può muovere un prezzo","Per esempio, non puoi scrivere 12,0137 €. C'è un passo minimo, che dipende da quanto costa l'azione e da quante volte al giorno si scambia. Più è scambiata, più il passo è piccolo."),
    ("Durante il giorno","Finita l'asta, ogni ordine cerca subito qualcuno dall'altra parte. C'è chi per mestiere tiene sempre esposti un prezzo per comprare e uno per vendere: in inglese è «market maker»."),
    ("La sera conta di più: a Parigi, dal 36% al 53%","È la parte degli scambi fatta nell'asta di chiusura, sulle azioni più grandi di quella Borsa. Il primo numero è del 2018, il secondo del 2025.")],
   "Un ordine senza prezzo massimo, scritto di notte, entra nell'asta e prende il prezzo che esce. Se c'è appena stata una notizia, scrivi il prezzo peggiore che accetti."),
  spiega(("Che cos'è un'asta di Borsa?",["si raccolgono gli ordini senza scambiare niente","poi si sceglie un prezzo solo, uguale per tutti"]),
   ("Perché vince quel prezzo?",["è quello che fa passare di mano più azioni","sopra manca chi compra, sotto manca chi vende"]),
   ("Quando il prezzo può saltare?",["dopo una notizia uscita a Borsa chiusa","quando in vendita ci sono poche azioni e in tanti le vogliono"]),
   ("Prima dell'apertura comprano 400 azioni fino a 31 € e 500 fino a 30. Vendono 900 azioni da 30 € in su. Quante passano di mano a 30 €, e quante a 31?",r"\min(900,\,900)\quad\min(400,\,900)","900 e 400",
    "A 30 € comprano tutti, a 31 solo i primi.\n#a 30 € comprano|400 + 500|900\n#a 30 € vendono||900\nPassano 900 azioni. A 31 € comprano solo i primi 400, e quindi ne passano 400: l'asta sceglie 30 €."))],
 adesso="Alle 9 vince il prezzo che fa passare di mano più azioni.",scena=[['giornale','di notte'],['campana','si riparte',1]],serve="Az1.6.3",
 vero="Prima delle 9 di un giorno feriale cerca un'azione sul sito di Borsa Italiana, e guarda il prezzo di ieri sera. Alle 9 e un quarto guarda quello di apertura. Se sono lontani, cerca la notizia della notte.",
 fonti=[ISTRUZIONI,APERTURA,CHIUSURA,PASSO,AMF26])

# ------------------------------------------------------------------ 5. l'ordine a metà
ck(600*1,600); ck(1000*1,1000); ck(400*1,400); ck(400*(10.2-10),80); ck(300*.2,60); ck(300*.1,30); ck(200*1,200); ck(60+30+200+6,296); ck(296/10000*100,2.96)
ck(500*.4,200); ck(300*.4,120); ck(150*.6,90); ck(300*.1+200*.4,110); ck(800*.4,320); ck(400*2,800)
consegna('Az1-6-5',"Tocca le quattro righe che a Giulia sono costate dei soldi","Alle 9 Giulia vuole 500 azioni, a 20 €. Manda l'ordine alle 11, a 20,20. Ne prende 300, a 20,30 € in media. Le altre 200 no, e la sera costano 21 €. La banca le chiede 6 €.")
L('Az1',6,5,
 scommetti("Vuoi 1.000 azioni di un'azienda che fa tende. Scrivi un ordine: «compra, ma a non più di 10 € l'una». Ne arrivano 600, tutte a 10 €. Le altre 400 non arrivano: chi vende adesso chiede di più. La sera l'azione è a 11 €.","Rispetto a prenderle tutte a 10 €, quell'ordine ti è costato qualcosa?",
  ["No: quello che ho comprato l'ho pagato 10 €","Sì, 400 €","Sì, 1.000 €"],1,"Sì, 400 €. Sono le 400 azioni che non hai: da stamattina sono salite di 1 € l'una, e tu non c'eri.",esito="In realtà"),
 guarda(fig('foglio',titolo="Il tuo ordine",schermo=["Compra, a non più di 10 €","600 su 1.000","azioni comprate"],righe=[["Ne volevi","1.000"],["Comprate a 10 €","600"],["Rimaste fuori","400"],["Il prezzo stasera","11 €"],["Il conto che fai tu",None,'sez'],["Guadagni sulle 600","+600 €"],["Ti manca, sulle altre 400","400 €",'tot']]),None,None),
 fai('indagine',"","","",indizi=dict(titolo="La giornata di Giulia",righe=[
   ["Ore 9: decide di comprarne 500","20,00 €",0,""],
   ["Ore 11: manda l'ordine, e il prezzo è salito","20,20 €",1,""],
   ["Le prime 300 le paga, in media","20,30 €",1,""],
   ["L'azienda ha pagato il dividendo a maggio","0,50 €",0,""],
   ["Le altre 200 non arrivano, e la sera il prezzo è","21,00 €",1,""],
   ["Commissione della banca","6 €",1,""],
   ["Il prezzo di un anno fa","14,00 €",0,""]])),
 domanda("Volevi 800 azioni a non più di 5 €. Ne arrivano 300, a 5 €, poi cancelli l'ordine. La sera il prezzo è sceso a 4,60 €. Senza contare le commissioni, com'è andata rispetto a comprarle tutte e 800?",
  [("Hai perso 200 € in meno",1),("Hai perso 200 € in più","-"),("Hai perso 120 € in meno","-")],"-","-"),
 nome("Occasione mancata","-",
  [("con i numeri della lezione",r"\A{400}=(\B{1.000}-\B{600})\times(\D{11}-\C{10})"),("con le lettere",r"\A{M}=(\B{N}-\B{n})(\D{P_f}-\C{P_0})")],
  [("M","quanto ti manca per le azioni che non hai comprato. Se poi il prezzo scende è negativo: ti è andata bene"),("N, n","quante ne volevi, e quante ne hai prese"),("P_0","il prezzo di quando hai deciso"),("P_f","il prezzo alla fine")],conto="In realtà",
  esame=[("occasione mancata","missed trade opportunity cost"),("impatto sul prezzo","market impact"),("ordine eseguito in parte","partial fill"),("costo di tutto l'ordine, rispetto al prezzo di quando hai deciso","implementation shortfall")],
  regole=dict(anno=2026,x=["Se un ordine si esegue in parte, le azioni comprate sono tue, e il resto aspetta finché l'ordine è valido. In certe app puoi scrivere «tutte o niente»: o arrivano tutte insieme, o non ne compri nessuna.",
    "Se i pezzi arrivano in giorni diversi può capitare di pagare la commissione più di una volta. Prima di ordinare, guarda nel foglio dei costi.",
    "Su richiesta, l'intermediario deve spiegarti come sceglie dove mandare gli ordini, e deve cercare per te il risultato migliore."],fonti=[ISTRUZIONI,ESEGUI])),
 piana=d3("Volevi 400 azioni a 8 €. Ne hai comprate 250, a 8 €. La sera il prezzo è 8,60 €. Quanto guadagno ti manca, per quelle che non hai preso?",[("90 €",1),("150 €","-"),("240 €","-")],"-","-"),
 tosta=d3("In vendita ci sono 300 azioni a 14 €, 300 a 14,10 e 400 a 14,40. Ne compri 800 in un colpo solo, al prezzo che trovi. Quanto spendi in più che se fossero state tutte a 14 €?",
  [("110 €",1),("320 €","-"),("30 €","-")],"-","-"),
 fondo=[perche("Perché i quattro costi sommati fanno il conto intero?",["hai deciso di comprare \\(N\\) azioni quando il prezzo era \\(P_0\\)","hai mandato l'ordine a \\(P_1\\), ne hai comprate \\(n\\) al prezzo medio \\(\\bar p\\), e hai pagato \\(C\\) di commissioni","alla fine il prezzo è \\(P_f\\)"],
   [(r"G^{*}=N\,(P_f-P_0)","quanto guadagnavi se compravi tutto subito, senza costi"),
    (r"G=n\,(P_f-\bar p)-C","quanto hai guadagnato davvero"),
    (r"G^{*}-G=n(\bar p-P_0)+(N-n)(P_f-P_0)+C","togli il secondo dal primo, e separa le azioni che hai da quelle che non hai"),
    (r"\bar p-P_0=(P_1-P_0)+(\bar p-P_1)","quello che hai pagato in più ha due pezzi: il ritardo e l'impatto")],
   "Mettiamo che tu volessi 200 azioni a 50 €. Mettiamo che l'ordine parta a 50,30, che ne arrivino 150 a 50,80 in media, e che la banca chieda 9 €. Alla fine il prezzo è 52 €.\n#potevi guadagnare|200 × (52 − 50)|400 €\n#hai guadagnato|150 × (52 − 50,80) − 9|171 €\n#ti mancano|400 − 171|229 €\nE adesso i quattro pezzi.\n#il ritardo|150 × (50,30 − 50)|45 €\n#l'impatto|150 × (50,80 − 50,30)|75 €\n#l'occasione mancata|50 × (52 − 50)|100 €\n#la commissione||9 €\n#+in tutto|somma|229 €",
   "Il conto si fa dopo. Prima di comprare non sai se il prezzo salirà o scenderà. Chi compra per tanti clienti guarda la media di centinaia di ordini, non uno solo. L'idea è di André Perold, del 1988."),
  quandono("Dove finisce un ordine","Una stessa azione si può scambiare in più posti. Alcuni fanno vedere gli ordini a tutti, altri no.",
   [("La Borsa, con la lista che vedono tutti","Leggi prezzi e quantità prima di comprare. Però gli altri vedono quello che vuoi fare, e possono alzare il prezzo."),
    ("Gli ordini che nessuno vede","Servono a chi muove quantità enormi. Il prezzo di solito è a metà tra i due che leggi in Borsa. Alla Borsa di Milano ci sono dall'aprile 2024. In inglese il posto si chiama «dark pool»."),
    ("L'ordine a pezzi","Un fondo che deve comprare un milione di azioni non lo scrive: ne chiede poche migliaia alla volta, per ore. Così sposta meno il prezzo, ma rischia che intanto salga da solo."),
    ("Il tuo ordine da 250 azioni","Per una grande azienda è piccolissimo: l'impatto non lo vedi. Per un'azienda piccola guarda quante azioni ci sono al primo prezzo, prima di confermare.")],
   "Più ordini si nascondono, meno è facile capire dalla lista quanto vale un'azione. Per questo in Europa ci sono dei limiti su quanto si può scambiare così."),
  spiega(("Quali sono i costi di un ordine?",["il ritardo e l'impatto, sulle azioni che hai","l'occasione mancata, su quelle che non hai","le commissioni"]),
   ("Perché l'occasione mancata è un costo?",["volevi quelle azioni, e sono salite senza di te","se intanto sono scese, invece, ti è andata bene"]),
   ("Quando aspettare costa di più?",["quando la notizia è appena uscita","quando in vendita ce ne sono poche"]),
   ("Volevi vendere 500 azioni a non meno di 20 €. Ne vendi 100. La sera il prezzo è 18 €. Quanto ti è costato non venderle tutte?",r"(500-100)\times(20-18)","800 €",
    "Vale anche per chi vende.\n#rimaste|500 − 100|400\n#su un'azione|20 − 18|2 €\n#in tutto|400 × 2|800 €"))],
 adesso="Anche quello che non ho comprato ha un costo, se poi il prezzo sale.",scena=[['carrello','600 su 1.000',1],['nastro','il prezzo sale']],serve="Az1.6.3",
 vero="Nell'app della tua banca apri un'azione e cerca «libro» o «profondità». Guarda quante azioni ci sono al primo prezzo di chi vende, per un'azienda grande e per una piccola. Quale delle due riempirebbe un ordine da 1.000?",
 fonti=[ISTRUZIONI,NASCOSTI,ESEGUI,PEROLD])

# ------------------------------------------------------------------ 6. la voce
ck(5*1.3,6.5); ck(400*5,2000); ck(400*6.5,2600); ck(400*1.5,600); ck(100*(10-7),300); ck(.6/.08,7.5); ck(.6/.1,6); ck(30/7.5,4); ck(30/6,5)
consegna('Az1-6-6',"Dividi le informazioni: quali puoi usare per comprare o vendere, e quali no","Tutte e otto parlano di aziende con le azioni in Borsa. Per ognuna chiediti se la sanno già tutti.")
L('Az1',6,6,
 stima("A cena un amico ti dice: «Tra una settimana ci comprano, e pagano il 30% in più». L'azienda dove lavora è in Borsa, e la notizia non è ancora uscita. Tu non lavori lì. La mattina dopo compri 400 azioni di quell'azienda.","Quanti anni di carcere rischi, al massimo?",0,15,1,10,2,"anni",
  "Fino a 10 anni. Usare una notizia così è un reato, anche se non lavori nell'azienda e te l'ha detta un amico.",esito="Fino a"),
 guarda(fig('tabella',righe=[["La domanda","La voce a cena"],["È precisa?","Sì: quando e quanto"],["La sanno già tutti?","No"],["Muoverebbe il prezzo?","Sì, del 30%"],["La posso usare?","No"],["La posso raccontare?","No"]]),None,None),
 fai('secchi',"","","",secchi=["La posso usare","Non la posso usare"],scene=[
   ["Il bilancio che l'azienda ha messo sul suo sito",0,""],
   ["Un cugino che lavora nei conti di un'azienda: «Domani diciamo che siamo in perdita»",1,""],
   ["Hai contato i clienti di venti negozi, stando sul marciapiede",0,""],
   ["Un foglio dimenticato in treno: «Riservato. Il 3 marzo compriamo la Bulloni Riuniti»",1,""],
   ["Un comunicato uscito stamattina su tutti i giornali",0,""],
   ["Un'amica medico: «La nuova medicina non funziona. Lo diranno venerdì»",1,""],
   ["Un amico che compra le scarpe di un'azienda: «Secondo me è gestita male»",0,""],
   ["Chi pulisce gli uffici ha sentito il capo: «Firmiamo giovedì, ci comprano»",1,""]]),
 domanda("Hai 100 azioni di un'azienda di biscotti. Un'amica che lavora lì ti dice: «Lunedì diciamo che siamo in perdita». Nessun altro lo sa. Venerdì vendi tutto a 10 €. Lunedì il prezzo è 7 €. Che cosa hai fatto?",
  [("Un reato: ho evitato di perdere 300 €",1),("Niente di male: non ho guadagnato niente","-"),("Niente di male: lì non ci lavoro","-")],"-","-"),
 nome("Informazione privilegiata","-",
  [("quello che guadagni tu",r"\A{+600}=400\times(6{,}50-5)"),("quello che perde chi ti ha venduto",r"\B{-600}=400\times(5-6{,}50)"),("insieme",r"\A{600}-\B{600}=\C{0}")],
  [("+600","i soldi che fai perché sai una cosa che lui non sa"),("−600","quello che lui avrebbe avuto, se la notizia l'avessero saputa tutti"),("0","dalla voce non nasce niente: i soldi passano da lui a te")],conto="Fino a",
  esame=[("informazione privilegiata","inside information"),("abuso di informazioni privilegiate","insider dealing, insider trading"),("manipolazione del mercato","market manipulation"),("chi l'ha saputa da un altro","tippee")],
  regole=dict(anno=2026,x=["Chi ha la notizia per il suo lavoro o la sua carica, e la usa o la racconta, rischia da 2 a 12 anni di carcere. In più c'è una multa, da 20.000 € a 3 milioni.",
    "Chi l'ha saputa da altri, e sa che è riservata, rischia da 1 anno e 6 mesi a 10 anni. È così dal 2022: prima per lui c'era solo una sanzione in denaro. In più perde quello che ha guadagnato.",
    "Le regole sono europee: un regolamento del 2014. In Italia vigila la Consob, l'autorità che controlla la Borsa. Banche e intermediari le devono segnalare gli ordini sospetti."],fonti=[PENA,PENA2,MAR])),
 piana=d3("Alle 8 un'azienda annuncia, con un comunicato per tutti, che sarà comprata al 30% in più. Alle 9 riapre la Borsa. Alle 9:05 puoi comprare le sue azioni?",[("Sì: ormai la notizia è di tutti",1),("No: l'ho saputa prima che la Borsa aprisse","-"),("No: una notizia così non si può mai usare","-")],"-","-"),
 tosta=d3("Un gruppo in chat si mette d'accordo: «Compriamo un'azione piccola a 2 €, scriviamo in giro che sta per essere venduta a un colosso, e la rivendiamo quando sale». La notizia è inventata. È permesso?",
  [("No: è manipolazione del mercato",1),("Sì: nessuno di loro ha una notizia segreta","-"),("Sì: chi ci crede sceglie da solo","-")],"-","-"),
 fondo=[perche("Perché la regola fa costare meno i soldi alle aziende?",["un'azione dà ogni anno un dividendo \\(D\\), cioè una parte dei guadagni, sempre uguale","chi la compra vuole guadagnare \\(r\\) l'anno","ogni volta che compra o vende può trovarsi davanti uno che sa di più. In media questo gli costa una parte \\(a\\) del prezzo, ogni anno"],
   [(r"D-aP=rP","quello che incassa, tolto quello che perde contro chi sa, deve dargli il guadagno che vuole"),
    (r"D=(r+a)\,P","raccogli il prezzo"),
    (r"P=\dfrac{D}{r+a}","il prezzo che è disposto a pagare. Se a cresce, paga di meno"),
    (r"n=\dfrac{K}{P}","quante azioni nuove deve vendere l'azienda per raccogliere K: dividi, perché vuoi sapere quante volte il prezzo sta in K. Se il prezzo è basso, ne deve vendere di più")],
   "Mettiamo un dividendo di 0,60 € e un guadagno voluto dell'8% l'anno. L'azienda vuole raccogliere 30 milioni.\n#se nessuno bara|0,60 ÷ 8%|7,50 €\n#azioni da vendere, in milioni|30 ÷ 7,50|4\nMettiamo invece che chi sa di più faccia perdere agli altri il 2% l'anno.\n#il prezzo|0,60 ÷ (8% + 2%)|6 €\n#azioni da vendere, in milioni|30 ÷ 6|5\nPer gli stessi soldi l'azienda deve dare via un milione di azioni in più.",
   "La parte \\(a\\) non la misura nessuno direttamente. C'è per esempio uno studio del 2002, su 103 Paesi. Per le aziende raccogliere soldi costava meno non quando arrivava la legge, ma dopo il primo processo."),
  quandono("I casi al confine","Non tutto quello che gli altri non sanno è vietato. E non tutto quello che si dice in giro è permesso.",
   [("Hai capito tu una cosa prima degli altri","Hai letto i bilanci, contato i clienti, provato i prodotti. Sono informazioni che chiunque può raccogliere: usarle è permesso."),
    ("Chi guida l'azienda ne compra le azioni","Può farlo, ma non nei 30 giorni prima dei conti, e di regola non quando ha notizie riservate. E deve dichiararlo: poi lo leggono tutti."),
    ("La voce che forse è falsa","Se è inventata da qualcuno per far salire il prezzo, il reato è un altro: la manipolazione. E chi ci crede compra caro, dal furbo che sta vendendo."),
    ("Qualcuno ti offre «notizie sicure» a pagamento","Se sono vere, usarle è un reato. Se sono false, è una truffa. In tutti e due i casi non rispondere.")],
   "Se non sai se una notizia è già uscita, cercala sul sito dell'azienda, nella pagina dei comunicati. Se non c'è, fai come se fosse riservata."),
  spiega(("Che cos'è un'informazione privilegiata?",["una notizia precisa","che non è ancora pubblica","e che, se uscisse, muoverebbe il prezzo"]),
   ("Perché è vietato usarla?",["chi compra o vende con te non la sa, e ci rimette","se chi sa vince sempre, gli altri smettono di venire"]),
   ("Quando la puoi usare?",["quando l'azienda l'ha comunicata a tutti"]),
   ("Uno sa che un'azienda sarà comprata a 9 €. Prende 350 azioni a 7 €. Quanto gli arriva dalle tasche di chi vende?",r"350\times(9-7)","700 €",
    "Prima quanto perde chi vende su un'azione, poi su tutte.\n#su un'azione|9 − 7|2 €\n#su 350|350 × 2|700 €\nChi ha venduto a 7 € avrebbe aspettato, se l'avesse saputo."))],
 adesso="Se non la sanno tutti e muove il prezzo, non la uso e non la racconto.",scena=[['pizza','a cena'],['lucchetto','riservato',1],['martelletto','il reato']],serve="Az1.6.2",
 vero="Scegli un'azienda italiana in Borsa e apri il suo sito. Cerca la pagina «comunicati» o «investitori»: lì una notizia diventa pubblica per tutti nello stesso momento. Guarda la data e l'ora dell'ultimo comunicato.",
 fonti=[PENA,PENA2,MANIPOLA,MAR,MONDO])
