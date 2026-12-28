"""Pi1, capitolo 5, «Che cosa succede dopo il tasto?». Il banco dei pacchi.
Che cosa invecchia: nella 3 i giorni del regolamento (dall'11 ottobre 2027 uno solo) e le feste della Borsa del 2026; nella 2 il 26% sui guadagni e le regole dell'Arbitro; nella 4 i 34,20 € di bollo sul conto corrente (ogni gennaio).
Banca Nespola, il fondo Cinciallegra Azioni Mondo, il suo codice e tutti i prezzi sono inventati: stanno in mappe/Pi1-conti.md, documenti D11, D12 e D13. ZZ non è un Paese, e l'ultima cifra del codice non torna, apposta."""
from scrivi import *
VALIDITA=("Borsa Italiana, glossario: la proposta di negoziazione, con il prezzo limite e la durata","https://www.borsaitaliana.it/borsa/glossario/proposta-di-negoziazione.html")
ORARI=("Borsa Italiana, gli orari del mercato degli ETF","https://www.borsaitaliana.it/etf/formazione/segmentazioneemicrostrutturamercatoetfplus/etfplussegmentazioneemicrostruttura.htm")
LIMITI=("Linnainmaa, «Do Limit Orders Alter Inferences about Investor Performance and Behavior?», Journal of Finance, 2010 (in inglese)","https://ideas.repec.org/a/bla/jfinan/v65y2010i4p1473-1506.html")
SHORTFALL=("Joel Hasbrouck, New York University: quanto costa un ordine, dal prezzo di partenza a quello pagato (in inglese)","https://pages.stern.nyu.edu/~jhasbrou/Teaching/POST%202015%20Fall/classNotes/STPPTradingCosts.pdf")
CONFERMA=("Regolamento delegato (UE) 2017/565, articolo 59: la conferma dell'ordine eseguito (in inglese)","https://legislation.gov.uk/eur/2017/565/article/59/data.pdf")
VENTISEI=("Agenzia delle Entrate, circolare 19/E del 27 giugno 2014: il 26% sui guadagni","https://agenziaentrate.gov.it/portale/documents/20143/298850/Circolare+n19E+del+27+giugno+2014_Cir19e+del+27+06+14.pdf/429c76f6-6236-4071-79ae-65af4aadd134")
ACF=("Ministero delle Imprese, l'Arbitro per le controversie finanziarie della Consob","https://www.mimit.gov.it/it/sceglilalternativa/strumenti/arbitro-controversie-finanziarie-consob")
ACFCHI=("Consob, la guida breve all'Arbitro: contro chi si può fare ricorso, ed entro quando","https://www.acf.consob.it/documents/20184/0/Brochure+ACF+2023/6d6e00cf-2c9b-4623-a470-ada0d5b45dac")
ACF26=("Consob, comunicato dell'Arbitro del 25 giugno 2026","https://www.consob.it/en/web/consob/w/comunicato-stampa-acf-del-25-giugno-2026")

UNGIORNO=("Regolamento (UE) 2025/2075: dall'11 ottobre 2027 un giorno invece di due","https://eur-lex.europa.eu/eli/reg/2025/2075/oj")
CONSOBT1=("Consob, dal ciclo di due giorni a quello di un giorno","https://www.consob.it/it/web/area-pubblica/ciclo-di-regolamento-di-t-1")
CALENDARIO=("Borsa Italiana, calendario del 2026","https://www.borsaitaliana.it/borsaitaliana/calendario-e-orari-di-negoziazione/calendario-borsa-orari-di-negoziazione.htm")
SEC=("SEC, il passaggio a un giorno negli Stati Uniti, maggio 2024 (in inglese)","https://www.sec.gov/news/press-release/2024-62")
DTCC=("DTCC, SIFMA e ICI, il bilancio del passaggio americano a un giorno, 12 settembre 2024 (in inglese)","https://www.dtcc.com/news/2024/september/12/sifma-ici-and-dtcc-release-t1-after-action-report")
SIFMA=("DTCC, il primo giorno: mancate consegne all'1,90%, 30 maggio 2024 (in inglese)","https://www.dtcc.com/news/2024/may/30/dtcc-comments-on-industrys-t1-progress")
GENSLER=("SEC, discorso sulla conferenza inglese per il regolamento più veloce, giugno 2024 (in inglese)","https://www.sec.gov/newsroom/speeches-statements/gensler-remarks-accelerated-settlement-uk-conference-062024")
SEPARATI=("Testo unico della finanza: i titoli dei clienti sono separati","https://www.brocardi.it/testo-unico-intermediazione-finanziaria/parte-ii/titolo-ii/capo-ii/art22.html")
FNG=("Camera dei deputati, le tutele di chi investe e il Fondo nazionale di garanzia","https://temi.camera.it/leg19/temi/il-settore-bancario-e-assicurativo")
BOLLOCC=("Banca d'Italia, come risparmiare sul conto corrente: il bollo","https://economiapertutti.bancaditalia.it/notizie-e-rubriche/notizie/come-risparmiare-sul-conto-corrente/")
BOLLO=("Agenzia delle Entrate, circolare 48/E del 21 dicembre 2012: il bollo sugli investimenti","https://www.dirittobancario.it/wp-content/uploads/sites/default/files/allegati/circolare_agenzia_delle_entrate_21_dicembre_2012_n._48_e.pdf")
LARSON=("Larson, List e Metcalfe, «Can Myopic Loss Aversion Explain the Equity Premium Puzzle?», NBER, 2016 (in inglese)","https://www.nber.org/papers/w22605")

# ------------------------------------------------------------------ 1. inviato, in attesa, eseguito in parte, eseguito
ck(38*38.40,1459.20); ck(1459.20+5,1464.20); ck(1500-1464.20,35.80); ck(19*38.36,728.84); ck(19*38.40,729.60); ck(728.84+729.60,1458.44); ck(1500-1458.44-5,36.56); ck(729.60+36.56,766.16); ck(728.84+5,733.84); ck(19*.04,.76)
ck(29*27.35+4,797.15); ck(12*27.35,328.20); ck(17*27.35,464.95); ck(800-328.20-464.95-4,2.85); ck(25*53.10,1327.50); ck(1970-1327.50-7,635.50); ck(11*53.10,584.10); ck(1970-1327.50-584.10-7,51.40); ck(50-2*8-3*8-1,9)
ck(60*.05,3); ck(40*.40,16); ck(3+4+16,23); ck(23/2000,.0115,.00001)
L('Pi1',5,1,
 scommetti("Hai 1.500 € sul conto titoli. Ordini 38 quote di un fondo, a 38,40 € l'una al massimo. Per l'ordine la banca chiede 5 € di commissione. Alle 10:15 la banca ne ha comprate 19, a 38,36 €. Le altre 19 aspettano.","Quanti dei tuoi 1.500 € puoi usare adesso, per comprare altro?",
  ["766 €: metà ordine è ancora da fare","Circa 37 €","1.500 €: non è ancora finita"],1,"36,56 €. Le 19 quote che aspettano non ci sono ancora, ma i loro soldi sono già fermi.",esito="Liberi"),
 guarda(barre([["Prima",[[1500,'g']],"liberi 1.500 €"],["In attesa",[[1459.20,'l'],[5,'c'],[35.80,'g']],"liberi 35,80 €"],["Eseguito in parte",[[728.84,'m',"19"],[729.60,'l',"19"],[5,'c'],[36.56,'g']],"liberi 36,56 €"],["Eseguito",[[1458.44,'m',"38 quote"],[5,'c'],[36.56,'g']],"liberi 36,56 €"]],max=1500,leg=[['m',"quote comprate"],['l',"soldi fermi"],['c',"commissione"],['g',"soldi liberi"]]),None,None),
 fai('fila',"","","",parti=[
  dict(x="È il tuo ordine del 19 gennaio 2026: 38 quote, al massimo 38,40 €, valido solo oggi.",meta="Metti in fila la giornata, dal tasto alla sera",fatto="Quattro parole, sempre in quest'ordine: inviato, in attesa, eseguito in parte, eseguito. A volte la terza si salta.",fila=[
   ["Premi «Invia ordine»","**Inviato**. È una richiesta: quote comprate, zero."],
   ["La banca ferma 1.464,20 €","È il caso più caro che può capitarti. Liberi: 35,80 €."],
   ["In Borsa si cerca chi vende","**In attesa**. Vanno bene solo prezzi fino a 38,40 €."],
   ["Compri le prime 19 quote","**Eseguito in parte**. Le altre 19 tengono fermi i loro soldi. Liberi: 36,56 €."],
   ["Compri le altre 19","**Eseguito**. Di fermo non resta niente. Liberi: sempre 36,56 €."]]),
  dict(x="Un altro ordine, con un'altra banca. Hai 800 €. Vuoi 29 quote, a 27,35 € l'una al massimo. La commissione è di 4 €.",meta="Segui i soldi fino a quelli liberi",fatto="Meno della metà delle quote, e quasi tutti i soldi impegnati. È normale: la banca tiene da parte quello che serve per finire.",titolo="Il secondo ordine",conto=[
   scrivi("L'ordine è in attesa. Quanti euro ferma la banca, commissione compresa?",797.15,"€",r=["Fermi, in attesa","797,15 €"],ok="Il caso più caro: tutte le quote al prezzo massimo.\n#le quote|29 × 27,35|793,15 €\n#con la commissione|793,15 + 4|797,15 €",no="Moltiplica le 29 quote per il prezzo massimo, poi aggiungi i 4 €."),
   scrivi("Arrivano 12 quote, a 27,35 €. Quanti euro sono spesi per quelle quote?",328.20,"€",r=["Spesi per 12 quote","328,20 €"],ok="#12 quote|12 × 27,35|328,20 €",no="Conta solo le quote comprate: 12, per il loro prezzo."),
   scrivi("Quanti euro restano fermi per le quote che mancano?",464.95,"€",r=["Fermi per 17 quote","464,95 €"],ok="#mancano|29 − 12|17\n#i loro soldi|17 × 27,35|464,95 €",no="Quante quote mancano per arrivare a 29? Moltiplicale per il prezzo massimo."),
   scrivi("Quanti euro sono liberi?",2.85,"€",r=["Liberi","2,85 €"],ok="Togli tutto quello che è speso o fermo.\n#liberi|800 − 328,20 − 464,95 − 4|2,85 €",no="Da 800 € togli le quote comprate, i soldi fermi e la commissione.")])]),
 domanda("Un'amica ha 1.970 €. Ordina 36 quote, a 53,10 € l'una al massimo. L'ordine vale solo oggi, la commissione è di 7 €. Quando la Borsa chiude ne ha comprate 25, a 53,10 €. Domani mattina quanti euro liberi trova?",
  [("635,50 €",1),("51,40 €","-"),("642,50 €","-")],"-","-"),
 nome("Ordine eseguito in parte","-",
  [("con i numeri",r"\A{36{,}56}=\B{1.500}-\C{728{,}84}-\D{729{,}60}-5"),("con le lettere",r"\A{L}=\B{S}-\C{q\,p}-\D{(Q-q)\,P}-c")],
  [("L","i soldi liberi, quelli che puoi usare"),("S","i soldi che avevi prima dell'ordine"),("q","le quote già comprate, a p euro l'una"),("Q","tutte le quote che hai ordinato: Q meno q sono quelle che aspettano"),("P","il prezzo massimo che hai scritto"),("c","la commissione")],conto="Liberi",
  esame=[("ordine con limite: il prezzo peggiore che accetti","limit order"),("esecuzione parziale: una parte comprata, il resto in attesa","partial fill"),("ordine valido per la giornata: la sera quello che manca si annulla","day order"),("saldo disponibile: i soldi che puoi usare, tolti quelli bloccati","available balance")],
  regole=dict(anno=2026,x=["Quando mandi un ordine in Borsa scegli il prezzo limite e fino a quando vale: un giorno, o una data più lontana.","In Borsa Italiana gli ETF, cioè i fondi che si comprano in Borsa, si scambiano dalle 9:04 alle 17:30, poi c'è un'asta di chiusura fino alle 17:35. In asta tutti gli scambi si fanno a un prezzo solo."],fonti=[VALIDITA,ORARI])),
 piana=d3("Hai 50 €. Ordini 5 quote a 8 € l'una al massimo, con 1 € di commissione. Ne sono arrivate 2, a 8 €. Quanti euro sono liberi?",[("9 €",1),("33 €","-"),("10 €","-")],"-"),
 tosta=d3("Ordini 50 quote a 12 € al massimo. Ne arrivano 30, poi il prezzo sale. Hai fretta: mandi un secondo ordine per 20 quote, fino a 12,60 €, e quelle arrivano. Il primo però è ancora lì. Nel pomeriggio il prezzo torna a 12 €. Quante quote ti trovi la sera?",[("70",1),("50","-"),("30","-")],"-","-"),
 fondo=[perche("Quanto costa un ordine che resta a metà?",["quando decidi, il prezzo è D: è il punto di partenza","vuoi Q quote, ne compri q al prezzo medio p; la sera il prezzo è F","le quote che mancano le volevi davvero: non averle è un costo"],
   [(r"K_1=q\,(p-D)","il primo pezzo: quanto hai pagato in più del prezzo di quando hai deciso, sulle quote comprate"),
    (r"K_2=c","il secondo: le commissioni"),
    (r"K_3=(Q-q)(F-D)","il terzo non si vede su nessun foglio. È la salita che hai perso sulle quote mai arrivate"),
    (r"K=q\,(p-D)+c+(Q-q)(F-D)","la somma. All'università si chiama **implementation shortfall**, cioè quanto l'ordine vero è peggiore di quello sulla carta. L'ha proposta André Perold nel 1988"),
    (r"k=\dfrac{K}{Q\,D}","in percentuale: diviso quello che volevi investire")],
   "Mettiamo che tu voglia 100 quote quando costano 20 €. Mettiamo che ne arrivino 60, a 20,05 €, con 4 € di commissione, e che la sera il prezzo sia 20,40 €.\n#pagate di più|60 × (20,05 − 20)|3 €\n#la salita persa|(100 − 60) × (20,40 − 20)|16 €\n#in tutto|3 + 4 + 16|23 €\n#volevi investire|100 × 20|2.000 €\n#in percentuale|23 ÷ 2.000|1,15%\nIl pezzo più grande è quello che la banca non ti scrive da nessuna parte.",
   "Se la sera il prezzo è sceso, il terzo pezzo diventa negativo: aver comprato meno ti ha fatto risparmiare. Prima non lo puoi sapere. E se tieni quelle quote per vent'anni, 23 € pesano pochissimo."),
  quandono("L'ordine è a metà: lo lasci o lo togli?","Mettiamo che tu abbia ancora solo 19 quote delle 38, e che manchi un'ora alla chiusura.",
   [("Lasci l'ordine com'è","Se il prezzo torna a 38,40 € compri il resto, e la commissione di solito resta una sola. Se non torna, stasera l'ordine finisce.\n#spesi|728,84 + 5|733,84 €\n#di nuovo liberi|1.500 − 733,84|766,16 €"),
    ("Lo rifai domani","Un ordine nuovo ha la sua commissione. Con 5 € a ordine diventano 10. Contati su quello che volevi comprare:\n#in percentuale|10 ÷ 1.458,44|0,69%"),
    ("Alzi il prezzo massimo","Prima togli l'ordine vecchio, o modifica quello. Due ordini vivi insieme possono comprare tutti e due. Mettiamo di alzare a 38,42 €.\n#a quota|38,42 − 38,40|0,02 €\n#19 quote|19 × 0,02|0,38 €"),
    ("Ti accontenti di 19 quote","Si può. I soldi tornano liberi, e l'investimento è metà di quello che avevi deciso. Scrivilo, così non è un caso ma una scelta.")],
   "Chi aspetta con un limite non paga mai più di quello che ha scritto, ma non sceglie quando compra. Spesso l'ordine si completa proprio mentre il prezzo sta scendendo, perché dall'altra parte qualcuno ha fretta di vendere, o sa una cosa che tu non sai. Si chiama **selezione avversa**. Juhani Linnainmaa, nel 2010, ha guardato gli ordini di tutti i piccoli investitori finlandesi: molti risultati brutti dopo un acquisto nascono in gran parte da qui, e non solo da scelte sbagliate. Quanto pesi negli altri mercati è ancora discusso."),
  spiega(("Che cos'è un ordine eseguito in parte?",["una parte è comprata, il resto aspetta ancora","i soldi di quello che aspetta restano bloccati"]),
   ("Perché la banca blocca i soldi prima?",["l'ordine può completarsi in qualunque momento","tiene da parte il caso più caro: tutte le quote al prezzo massimo"]),
   ("Quando i soldi fermi tornano liberi?",["quando l'ordine si completa a meno del massimo","quando scade, o quando lo togli tu"]),
   ("Vuoi 200 quote e decidi a 10 €. Ne arrivano 150 a 10,02 €, con 3 € di commissione. La sera il prezzo è 10,10 €. Quanto ti è costato l'ordine rispetto al piano?",r"150\,(10{,}02-10)+3+50\,(10{,}10-10)","11 €","Tre pezzi, poi la somma.\n#pagate di più|150 × (10,02 − 10)|3 €\n#commissione||3 €\n#la salita persa|(200 − 150) × (10,10 − 10)|5 €\n#+in tutto|somma|11 €"))],
 adesso="Inviato non vuol dire comprato. Guardo quante quote sono eseguite.",scena=[['telefono','ordine inviato'],['semaforo','comprato?',1]],serve="Pi1.4.3",
 fonti=[LIMITI,SHORTFALL],
 vero="Hai già un conto titoli? Apri la pagina «Ordini» anche se non hai ordini in corso. Cerca dove l'app scrive lo stato, le quote eseguite e il tasto per togliere un ordine. È meglio trovarli oggi che con un ordine a metà.")

# ------------------------------------------------------------------ 2. la conferma
ck(1458.44/38,38.38); ck(1463.44/38,38.51); ck(5/38,.13); ck(1464.20-1463.44,.76); ck((10*20+3)/10,20.30); ck(1458.44+9,1467.44); ck(797.15/29,27.49); ck(1918.60/36,53.29); ck(36*53.10+7,1918.60); ck(36*53.20,1915.20); ck((20*5+2)/20,5.10)
ck(38.38+10/(38*.74),38.7356); ck(38.38+10/38,38.64); ck(38*38.65-38*.27*.26-5,1461.03); ck(38*38.74-38*.36*.26-5,1463.56); ck(10+8/(100*.74),10.11); ck(5/.002,2500)
CONF=fig('foglio',titolo="Banca Nespola · Conferma",righe=[["Azioni Mondo USD Dist","Acquisto"],["Codice","ZZ00TL4M0D14"],["Data","19/01/2026"],["Ore 10:15, 19 quote a 38,36 €","728,84 €"],["Ore 11:32, 19 quote a 38,40 €","729,60 €"],["Controvalore","1.458,44 €"],["Prezzo medio","38,38 €"],["Commissione","5,00 €"],["Totale addebitato","1.463,44 €",'tot'],["Regolamento","21/01/2026"]])
L('Pi1',5,2,
 stima("Hai comprato 38 quote di un fondo: 19 a 38,36 € e 19 a 38,40 €. Sul foglio della banca c'è scritto «prezzo medio 38,38 €». Più sotto c'è il totale che ti hanno preso, con la commissione: 1.463,44 €.","Quanto ti è costata davvero ogni quota?",38,39,.01,38.51,.03,"€",
  "38,51 €. Sono 13 centesimi in più del prezzo sul foglio: è la commissione, divisa tra le quote.",esito="Ogni quota"),
 guarda(CONF,None,None),
 fai('documento',"","","",parti=[
  dict(x="Un altro acquisto, con un'altra banca. Da una parte c'è l'ordine che hai mandato. Dall'altra, la conferma che ti è arrivata.",meta="Abbina ogni riga dell'ordine alla sua gemella",fatto="Ogni riga ha la sua gemella: l'acquisto è quello che volevi. I pezzi sono due, ma insieme fanno le quote ordinate.",
   coppie=[["Compra 29 quote","12 quote, poi altre 17","Due pezzi, la stessa somma.\n#in tutto|12 + 17|29"],
    ["Al massimo 27,35 € l'una","Prezzo medio 27,35 €","Il prezzo medio può essere più basso del tuo massimo, o uguale. Più alto, no."],
    ["Costo dell'ordine: 4 €","Commissione 4,00 €","È la riga che si guarda meno. Deve essere quella che avevi accettato."],
    ["Pagherai al massimo 797,15 €","Totale addebitato 797,15 €","Le quote più la commissione.\n#in tutto|29 × 27,35 + 4|797,15 €"],
    ["Valido solo oggi","Data: oggi","Se la data è un'altra, non è la conferma di questo ordine."]]),
  dict(x="La conferma torna. Resta la domanda che il foglio non scrive.",meta="Trova quanto ti è costata una quota",fatto="Se vendi a 27,40 € il prezzo è sopra quello sul foglio, ma sotto quello che hai speso. Non hai guadagnato.",titolo="Il costo vero",conto=[
   scrivi("Hai pagato 797,15 € per 29 quote. Quanto ti è costata ognuna? Scrivi anche i centesimi.",27.49,"€",r=["Una quota, con la commissione","27,49 €"],ok="Tutto quello che hai pagato, diviso le quote.\n#una quota|797,15 ÷ 29|27,49 €",no="Dividi il totale addebitato, non il prezzo medio, per le 29 quote.",tol=.02),
   scrivi("Quanti centesimi di commissione ci sono in ogni quota?",14,"centesimi",r=["Di commissione, a quota","14 centesimi"],ok="#a quota|4 ÷ 29|0,14 €\nSono 14 centesimi.",no="Dividi i 4 € di commissione per le 29 quote. Il risultato in euro va trasformato in centesimi.",tol=.6),
   passo("E se il foglio dicesse «commissione 9 €»?",[("Scrivo subito alla banca",1),("Va bene, sono spese della banca","Tu avevi accettato 4 €. Quella è la cifra che ti possono chiedere."),("Vendo tutto, per protesta","Pagheresti un'altra commissione, e i 5 € in più resterebbero loro.")],r=["Se non torna","si scrive"],ok="Con la conferma in mano e l'ordine accanto, si chiede di correggere.\n#in più|9 − 4|5 €")])]),
 domanda("Compri 36 quote di un fondo a 53,10 €, e paghi 7 € di commissione. In tutto spendi 1.918,60 €. Dopo un mese una quota vale 53,20 €. Senza contare tasse e costi di vendita, sei in guadagno?",
  [("No, ogni quota mi è costata 53,29 €",1),("Sì, di 10 centesimi a quota","-"),("No, sono sotto di 7 €","-")],"-","-"),
 nome("Conferma di esecuzione","-",
  [("con i numeri",r"\A{38{,}51}=\dfrac{\B{1.463{,}44}}{\C{38}}"),("con le lettere",r"\A{k}=\dfrac{\B{T}}{\C{Q}}=\dfrac{Q\,p+c}{\C{Q}}")],
  [("k","quanto ti è costata davvero una quota"),("T","il totale addebitato: quote più commissione"),("Q","le quote comprate"),("p","il prezzo medio scritto sul foglio"),("c","la commissione")],conto="Ogni quota",
  esame=[("conferma di esecuzione dell'ordine","trade confirmation"),("controvalore: quote per prezzo, senza commissione","trade value"),("prezzo medio di carico: da qui la banca conta il guadagno da tassare","average purchase price, average cost basis"),("punto di pareggio: il prezzo a cui non guadagni e non perdi","break-even price")],
  regole=dict(anno=2026,x=["La conferma arriva al più tardi il primo giorno lavorativo dopo l'esecuzione. Se la banca la riceve da qualcun altro, un giorno lavorativo dopo che l'ha ricevuta.","Sul guadagno di un ETF di azioni la tassa è il 26%. Se la banca è in Italia, di solito la calcola, la trattiene e la versa lei: si chiama regime amministrato.","Se qualcosa non torna, scrivi un reclamo alla banca. Se entro 60 giorni non risponde, o la risposta non ti soddisfa, c'è l'Arbitro per le controversie finanziarie della Consob. Per chi investe è gratis, e hai un anno di tempo dal reclamo.","L'Arbitro si occupa delle società italiane e di quelle europee con una filiale in Italia. Se usi un'app estera, chiedi prima a chi si fa ricorso."],fonti=[CONFERMA,VENTISEI,ACF,ACFCHI])),
 piana=d3("Compri 20 quote a 5 € l'una e paghi 2 € di commissione. Quanto ti costa ogni quota?",[("5,10 €",1),("5 €","-"),("7 €","-")],"-"),
 tosta=d3("Due persone comprano lo stesso fondo a 10 €. La prima prende 10 quote, la seconda 100. Tutte e due pagano 5 € di commissione. Di quanto deve salire il prezzo perché la prima copra quella commissione?",[("Del 5%",1),("Dello 0,5%","-"),("Del 50%","-")],"-","-"),
 fondo=[perche("A che prezzo devi vendere per riprendere tutto?",["compri Q quote al prezzo medio p, con la commissione \\(c_1\\)","vendi tutto al prezzo x, con la commissione \\(c_2\\)","la tassa t si calcola sulla differenza tra i due prezzi, senza togliere le commissioni: la nostra banca conta così"],
   [(r"N=Q\,x-t\,Q\,(x-p)-c_2","quello che ti arriva: l'incasso, meno la tassa sul guadagno, meno la commissione di vendita"),
    (r"N=Q\,p+c_1","sei in pari quando ti arriva proprio quello che avevi speso"),
    (r"Q\,(x-p)(1-t)=c_1+c_2","metti insieme le due righe e porta Q per p dall'altra parte. Il guadagno, dopo la tassa, deve coprire le due commissioni"),
    (r"x=p+\dfrac{c_1+c_2}{Q\,(1-t)}","il prezzo di pareggio. Si divide per 1 − t perché di ogni euro di guadagno te ne resta solo una parte: con il 26%, 74 centesimi")],
   "Mettiamo che la tassa sia il 26%. Hai 38 quote, prese a 38,38 €, con 5 € per comprare e 5 per vendere.\n#le due commissioni|5 + 5|10 €\n#il prezzo di pareggio|38,38 + 10 ÷ (38 × (1 − 26%))|38,74 €\nAdesso prova con 38,65 €: è il pareggio, se dimentichi la tassa.\n#la tassa|38 × (38,65 − 38,38) × 26%|2,67 €\n#ti arrivano|38 × 38,65 − 2,67 − 5|1.461,03 €\n#ne avevi spesi 1.463,44|1.463,44 − 1.461,03|2,41 €\nMancano ancora 2,41 €.",
   "Se la tua banca mette le commissioni dentro il prezzo di carico, la tassa è un po' più bassa e il pareggio scende di qualche centesimo. Qui non c'è il bollo, la tassa che si paga ogni anno sul valore."),
  quandono("Quando la conferma non torna, o pesa troppo","La differenza tra prezzo e costo vero è piccola su un ordine grande, e grande su un ordine piccolo.",
   [("La commissione è più alta di quella promessa","Scrivi un reclamo alla banca, con la data e il numero dell'ordine. Se non risponde in 60 giorni, puoi rivolgerti all'Arbitro per le controversie finanziarie. Ogni anno decide centinaia di ricorsi."),
    ("Il prezzo medio è sopra il tuo massimo","Con un ordine con limite non deve succedere. Chiama lo stesso giorno: prima si chiede, più è facile correggere."),
    ("L'ordine è piccolo","Mettiamo una commissione dello 0,20% con un minimo di 5 €. Sotto una certa cifra paghi sempre 5 €. Per esempio, con 500 e con 250 €:\n#la soglia|5 ÷ 0,20%|2.500 €\n#su 500 €|5 ÷ 500|1%\n#su 250 €|5 ÷ 250|2%"),
    ("Cambi banca tra qualche anno","Tieni le conferme. Dicono a quanto hai comprato, e da quel prezzo si conta la tassa quando vendi.")],
   "In economia questa curva ha un nome: **costo fisso medio**. Un costo che non cambia, diviso per una cifra sempre più grande, pesa sempre meno. Per questo chi mette pochi soldi ogni mese cerca ordini senza commissione. Chi fa pochi ordini grandi può pensarci meno."),
  spiega(("Che cos'è la conferma di esecuzione?",["il documento che dice che cosa hai comprato o venduto, quando e a quanto","si confronta riga per riga con l'ordine"]),
   ("Perché il prezzo di pareggio è più alto di quanto sembra?",["le commissioni sono due: una per entrare, una per uscire","sul guadagno che le copre paghi anche la tassa"]),
   ("Quando la commissione conta poco?",["quando l'ordine è grande e la commissione è fissa","quando tieni le quote per molti anni"]),
   ("Compri 100 quote a 10 €, con 4 € di commissione per comprare e 4 per vendere. La tassa è il 26% del guadagno. A che prezzo sei in pari?",r"10+\dfrac{4+4}{100\,(1-0{,}26)}","10,11 €","Prima le commissioni, poi quello che la tassa si prende.\n#le due commissioni|4 + 4|8 €\n#di ogni euro ti resta|1 − 26%|0,74\n#in più, a quota|8 ÷ (100 × 0,74)|0,11 €\n#il pareggio|10 + 0,11|10,11 €"))],
 adesso="Il prezzo medio non è quanto ho speso. Divido il totale per le quote.",scena=[['raccomandata','la conferma'],['lente','torna tutto?',1]],serve="Pi1.4.1",
 fonti=[ACF26],
 vero="Hai già comprato qualcosa in Borsa? Cerca nell'app «Documenti» o «Comunicazioni», e apri l'ultima conferma. Prendi il totale addebitato e dividilo per le quote. Quel numero, e non il prezzo medio, ti dice se oggi sei sopra o sotto.")

# ------------------------------------------------------------------ 3. il giorno in cui passano di mano
ck(26-22,4); ck(21-19,2); ck(8-2,6); ck(500-36.56,463.44); ck(9.8/12.8-1,-.234,.001); ck(.5**.5,.71); ck(100*2-100,100)
L('Pi1',5,3,
 scommetti("È giovedì 22 gennaio 2026. Premi «compra», e dopo pochi secondi l'app scrive «eseguito». Hai comprato quote di un fondo da qualcuno che le vendeva in Borsa.","Quando passano davvero di mano quote e soldi?",
  ["Subito, giovedì stesso","Sabato, due giorni dopo","Lunedì 26 gennaio"],2,"Lunedì 26. Nel 2026 servono due giorni di Borsa aperta dopo l'acquisto. Sabato e domenica non contano.",esito="Si scambiano"),
 guarda(barre([["Compri giovedì 22",[[1,'g',"gio"],[1,'a',"ven"],[1,'n',"sab"],[1,'n',"dom"],[1,'m',"lun"]],"tue lunedì 26"],["Compri lunedì 19",[[1,'g',"lun"],[1,'a',"mar"],[1,'m',"mer"]],"tue mercoledì 21"],["Dall'ottobre 2027",[[1,'g',"gio"],[1,'m',"ven"]],"un giorno solo"]],max=5,leg=[['g',"compri"],['a',"primo giorno"],['n',"Borsa chiusa"],['m',"passano di mano"]]),None,None),
 fai('simula',"-","Conta solo i giorni che valgono, e fermati a quello giusto","-",ob="fermati al secondo giorno di Borsa aperta",
  simula=dict(stato=dict(g=0,c=0,e=0),mostra=[["Giorni che contano","g","n0"],["Giorni sul calendario","c","n0"]],cade=["0>1",""],ok="e<1",no="Il calendario ti ha confuso almeno una volta: capita, con una festa in mezzo. Rifallo contando solo i giorni in cui la Borsa è aperta.",turni=[
   dict(t="Venerdì 3 aprile",b="3",x="È il venerdì prima di Pasqua. La Borsa di Milano è chiusa.",opz=[["Conta",dict(c="c+1",e="e+1"),"Sembra un venerdì come gli altri, ma la Borsa è chiusa: non conta. Siamo ancora a zero."],["Non conta",dict(c="c+1"),"Borsa chiusa: non si scambia niente. Siamo ancora a zero."]]),
   dict(t="Sabato 4 e domenica 5",b="4-5",x="Il fine settimana di Pasqua.",opz=[["Contano",dict(c="c+2",e="e+1"),"La Borsa è chiusa tutti i sabati e tutte le domeniche. Non contano mai."],["Non contano",dict(c="c+2"),"Chiusa, come ogni fine settimana."]]),
   dict(t="Lunedì 6 aprile",b="6",x="È il lunedì dopo Pasqua. In Borsa non si compra e non si vende.",opz=[["Conta",dict(c="c+1",e="e+1"),"È un lunedì di festa, e la Borsa è chiusa. Non conta."],["Non conta",dict(c="c+1"),"Quattro giorni di fila senza Borsa. Sei ancora a zero."]]),
   dict(t="Martedì 7 aprile",b="7",x="La Borsa riapre.",opz=[["Conta",dict(c="c+1",g="1"),"Il primo giorno di Borsa aperta dopo il tuo acquisto."],["Non conta",dict(c="c+1",g="1",e="e+1"),"La Borsa è aperta: questo conta. È il primo."]]),
   dict(t="Mercoledì 8 aprile",b="8",x="Borsa aperta. Sull'app leggi ancora «in regolamento».",opz=[["Mi fermo: è oggi",dict(c="c+1",g="2"),"Secondo giorno di Borsa aperta. Le quote passano a te, i soldi a chi vendeva."],["Aspetto ancora un giorno",dict(c="c+1",g="2",e="e+1"),"È già il secondo giorno di Borsa aperta. Le quote passano a te oggi."]])])),
 domanda("Compri le quote di un fondo mercoledì 29 aprile 2026. Giovedì la Borsa è aperta. Venerdì 1° maggio è chiusa per la festa. Quando passano di mano quote e soldi?",
  [("Lunedì 4 maggio",1),("Venerdì 1° maggio","-"),("Mercoledì 29 aprile","-")],"-","-"),
 nome("Regolamento","-",
  [("compri giovedì 22",r"\A{26}=\B{22}+\C{2}+\D{2}"),("con le lettere",r"\A{R}=\B{T}+\C{n}+\D{f}")],
  [("R","il giorno in cui quote e soldi passano di mano"),("T","il giorno in cui compri. Sui documenti in inglese trovi «T+2»"),("n","i giorni di Borsa aperta che servono: due nel 2026"),("f","i giorni chiusi che capitano in mezzo: sabati, domeniche, feste")],conto="Si scambiano",
  esame=[("regolamento: titoli e soldi passano di mano","settlement"),("data di negoziazione: il giorno in cui compri","trade date"),("data di regolamento","settlement date"),("mancata consegna: il giorno arriva, e i titoli non ci sono","settlement fail")],
  regole=dict(anno=2026,x=["In Europa quote e soldi si scambiano al più tardi due giorni lavorativi dopo l'acquisto. Dall'11 ottobre 2027 il giorno sarà uno solo.","Nel 2026 la Borsa di Milano è chiusa il 1° gennaio, il 3 e il 6 aprile, il 1° maggio, il 24, 25 e 31 dicembre. Il calendario degli scambi tra banche è quasi uguale, ma nei giorni di fine anno può essere diverso: guarda la data scritta sulla conferma."],fonti=[UNGIORNO,CONSOBT1,CALENDARIO])),
 piana=d3("È martedì 10 marzo 2026 e compri le quote di un fondo. In settimana non ci sono feste. Quando passano di mano?",[("Giovedì 12",1),("Martedì 10","-"),("Venerdì 13","-")],"-"),
 tosta=d3("Siamo nell'ottobre del 2027. La regola è cambiata: basta un giorno di Borsa aperta. Compri venerdì 15. Quando passano di mano quote e soldi?",[("Lunedì 18",1),("Sabato 16","-"),("Martedì 19","-")],"-","-"),
 fondo=[perche("Togliere un giorno, quanto rischio toglie?",["ogni giorno si scambiano titoli per lo stesso valore S","chi sta in mezzo è la **controparte centrale**: compra da chi vende e vende a chi compra. Di ogni banca guarda solo il **saldo**, cioè acquisti meno vendite","il saldo di un giorno non dice niente su quello del giorno dopo, e di solito è grande s"],
   [(r"V=S\,n","gli scambi ancora aperti. Se servono n giorni, in ogni momento ce ne sono n giornate in viaggio. All'università è la **legge di Little**"),
    (r"s_n=\sqrt{s^2+s^2+\dots}=s\sqrt{n}","quanto è grande di solito il saldo di n giornate messe insieme. Se i giorni non si seguono si sommano i quadrati, cioè le **varianze**: un acquisto di oggi può cancellare una vendita di ieri. Quindi cresce con la radice, non con n"),
    (r"G=z\,\sigma\,s\sqrt{n}","la garanzia da tenere. \\(\\sigma\\), «sigma», è quanto può muoversi il prezzo nei giorni che servono per chiudere tutto, se una banca fallisce. z dice quanto si vuole stare sicuri. Nessuno dei due cambia con la regola nuova"),
    (r"\dfrac{G_1}{G_2}=\dfrac{\sqrt{1}}{\sqrt{2}}\approx0{,}71","da due giorni a uno. Gli scambi aperti si dimezzano, ma la garanzia scende solo del 29%: una parte dei saldi si cancellava già da sola")],
   "Gli Stati Uniti sono passati da due giorni a uno alla fine di maggio del 2024. Mettiamo vicini due dati veri della cassa americana, in miliardi di dollari. Il suo fondo di garanzia era in media, per esempio, 12,8 prima del cambio e 9,8 dopo.\n#in meno|12,8 − 9,8|3\n#in percentuale|3 ÷ 12,8|23%\n#secondo la formula|1 − (1 ÷ 2)^(1 ÷ 2)|29%\nLa formula ci va vicino, ma promette un po' di più.",
   "Nel fondo ci sono anche soldi che non dipendono dai giorni, e il traffico non è sempre lo stesso. E i saldi possono seguirsi: se chi compra tanto oggi compra tanto anche domani, niente si cancella. Al limite la garanzia cresce con n, e togliere un giorno su due la dimezza."),
  quandono("Quando il conto dei giorni cambia","La regola è sempre quella: conta i giorni aperti, a partire da quello dopo l'acquisto.",
   [("Compri mercoledì 1° aprile 2026","Giovedì 2 è il primo giorno. Poi quattro giorni chiusi, da venerdì a lunedì. Martedì 7 è il secondo.\n#sul calendario|7 − 1|6 giorni"),
    ("Vendi, invece di comprare","I giorni sono gli stessi, ma aspettano i soldi. Alcune banche te li fanno riusare subito per un altro acquisto. Per portarli sul conto corrente serve comunque lo scambio."),
    ("Compri azioni americane","Là basta un giorno. Ma contano le feste americane, e forse devi cambiare gli euro in dollari in fretta."),
    ("Chi vende non consegna","Capita. La cassa in mezzo cerca i titoli, e chi è in ritardo paga una penale. Tu di solito non te ne accorgi.")],
   "Con meno tempo si sbaglia di più? Era la paura di molti prima del cambio americano. Si guarda quanti scambi arrivano in ritardo. Con la regola vecchia, per esempio a maggio del 2024, erano in media il 2,01% di tutti. Con la regola nuova erano, per esempio, l'1,90% il primo giorno e il 2,12% a luglio. È sempre circa il 2%: quasi uguale. L'Europa ha decine di Borse, monete e depositi diversi. Se andrà altrettanto liscia, è ancora discusso."),
  spiega(("Che cos'è il regolamento?",["il giorno in cui titoli e soldi passano davvero di mano","nel 2026, in Europa, il secondo giorno di Borsa aperta dopo l'acquisto"]),
   ("Perché non succede subito?",["due banche che non si conoscono devono controllare di avere titoli e soldi","una cassa in mezzo somma tutti gli scambi, e muove solo le differenze"]),
   ("Quando i giorni sul calendario sono di più?",["quando in mezzo c'è un fine settimana","quando la Borsa è chiusa per una festa"]),
   ("Compri giovedì 30 aprile 2026. Venerdì 1° maggio la Borsa è chiusa. Quando passano di mano quote e soldi?",r"30\ \text{aprile}+2\ \text{giorni di Borsa aperta}","Martedì 5 maggio","Venerdì, sabato e domenica non contano. Lunedì 4 è il primo giorno, martedì 5 il secondo.\n#sul calendario|3 + 2|5 giorni"))],
 adesso="Eseguito oggi, scambiato tra due giorni di Borsa aperta. Le feste non contano.",scena=[['calendario','giovedì'],['scatolone','e le quote?',1]],serve="Pi1.5.1",
 fonti=[DTCC,SIFMA,SEC,GENSLER],
 vero="Apri la conferma di un acquisto, o fatti mostrare quella di qualcuno. Cerca due date: quella dell'operazione e quella del regolamento. Conta i giorni in mezzo, e trova quelli in cui la Borsa era chiusa. Per i prossimi mesi segna le feste: il calendario è sul sito di Borsa Italiana.")

# ------------------------------------------------------------------ 4. la prima sera
ck(38*38.34,1456.92); ck(1456.92+36.56,1493.48); ck(1500-1493.48,6.52); ck(38*.04,1.52); ck(6.52/1500,.0043,.0001); ck(38*38.60,1466.80); ck(1466.80+36.56,1503.36); ck(1456.92-5+36.56,1488.48); ck(1500-1488.48,11.52)
ck(29*27.60,800.40); ck(800.40+2.85,803.25); ck(29*.25,7.25); ck(36*52.40+51.40,1937.80); ck(36*.70,25.20); ck(1970-1937.80,32.20); ck(50*.10+2,7); ck(1456.92*.002,2.91); ck(100*.02,2); ck(100*(20-19.98),2)
L('Pi1',5,4,
 stima("Hai 1.500 €. Compri 38 quote di un fondo, a 38,38 € l'una in media, e paghi 5 € di commissione. La sera apri l'app: l'ultimo prezzo di una quota è 38,34 €.","Quanti euro mancano, rispetto ai tuoi 1.500 €?",0,30,.5,6.52,1.2,"€",
  "6,52 €. Cinque sono la commissione. Il resto è il prezzo, che in poche ore è sceso di 4 centesimi.",esito="Mancano"),
 guarda(fig('foglio',titolo="Conto titoli",schermo=["19 gennaio, sera","1.493,48 €","titoli e contanti insieme"],righe=[["Azioni Mondo USD Dist","38 quote"],["Prezzo medio di carico","38,38 €"],["Ultimo prezzo","38,34 €"],["Valore","1.456,92 €"],["Guadagno sulla carta","−1,52 €"],["Contanti disponibili","36,56 €"],["Si regola il 21/01","1.463,44 €"]]),None,None),
 fai('secchi',"","","",parti=[
  dict(x="La mattina avevi 1.500 €. Ecco dove sono finiti la sera, un pezzo alla volta.",meta="Metti ogni pezzo nel suo secchio",fatto="I tre secchi rifanno i 1.500 € della mattina. Solo 5 € sono andati via per sempre.",
   secchi=["Titoli","Contanti","Andati via"],scene=[
    ["38 quote a 38,34 € l'una",0,"Valgono 1.456,92 €. Domani il numero sarà un altro."],
    ["36,56 € che non hai speso",1,"Sono euro fermi sul conto. Non salgono e non scendono."],
    ["5 € di commissione",2,"Pagati alla banca per l'ordine. Questi non tornano."],
    ["1,52 € di prezzo sceso",2,"Per stasera sono andati. Ma se il prezzo risale, tornano."]]),
  dict(x="Un altro acquisto, con un'altra banca. Avevi 800 €. Hai preso 29 quote a 27,35 €, con 4 € di commissione: ti sono rimasti 2,85 € in contanti. La sera una quota vale 27,60 €.",meta="Conta quanto hai, e da dove arriva la differenza",fatto="Il prezzo ti ha dato 7,25 €, la commissione ne ha tolti 4. Restano 3,25 € in più. Finché non vendi, possono ancora sparire.",titolo="Un'altra prima sera",conto=[
   scrivi("Quanto valgono le 29 quote, stasera?",800.40,"€",r=["Titoli","800,40 €"],ok="#i titoli|29 × 27,60|800,40 €",no="Moltiplica le quote per l'ultimo prezzo, 27,60 €."),
   scrivi("Quanto hai in tutto?",803.25,"€",r=["In tutto","803,25 €"],ok="#titoli e contanti|800,40 + 2,85|803,25 €",no="Ai titoli aggiungi i contanti rimasti."),
   scrivi("Quanti euro ti ha dato il prezzo, salendo?",7.25,"€",r=["Dal prezzo","+7,25 €"],ok="#a quota|27,60 − 27,35|0,25 €\n#su 29 quote|29 × 0,25|7,25 €",no="Di quanto è salita ogni quota? Moltiplica per 29."),
   passo("Hai 3,25 € in più, non 7,25. Dove sono gli altri 4?",[("Nella commissione",1),("Nelle tasse sul guadagno","La tassa sul guadagno si paga quando vendi. Qui non hai venduto."),("Nei contanti","I contanti sono i 2,85 € rimasti: sono già nel totale.")],r=["Commissione","−4 €"],ok="#in più, davvero|7,25 − 4|3,25 €")])]),
 domanda("Avevi 1.970 €. Hai comprato 36 quote a 53,10 €, con 7 € di commissione. La sera una quota vale 52,40 €, e in tutto ti mancano 32,20 €. Se il prezzo torna a 53,10 €, quanti di quei soldi tornano?",
  [("25,20 €",1),("32,20 €, cioè tutti","-"),("7 €","-")],"-","-"),
 nome("Conto titoli","-",
  [("con i numeri",r"\A{1.493{,}48}=\B{38\times38{,}34}+\C{36{,}56}"),("con le lettere",r"\A{T}=\B{Q\,p}+\C{C}")],
  [("T","quanto hai in tutto stasera"),("Q","le tue quote"),("p","l'ultimo prezzo di una quota"),("C","i contanti: gli euro che non hai speso")],"I 1.500 € della mattina, meno 5 di commissione e 1,52 di prezzo sceso.",
  fig=fig('foglio',titolo="La tua lista",righe=[["1 · I soldi","reggo il calo"],["2 · A chi li do","è nel registro"],["3 · Che cosa compro","codice del KID"],["4 · L'ordine","sette righe"],["5 · Dopo","la conferma",'tot']]),
  esame=[("conto titoli, o deposito titoli, o dossier","custody account, securities account"),("guadagno o perdita sulla carta: li vedi, non li hai ancora presi","unrealised gain or loss"),("valutare al prezzo di oggi","mark to market"),("separazione dei beni dei clienti","asset segregation")],
  regole=dict(anno=2026,x=["I titoli dei clienti sono separati da quelli della banca: se fallisce, chi aspetta soldi da lei non li può toccare. Se qualche titolo manca, il Fondo nazionale di garanzia rimborsa fino a 20.000 € a persona. Se invece scende il prezzo, la perdita è tua.","Sul conto corrente si paga un bollo di 34,20 € l'anno, solo se in media ci tieni più di 5.000 €. Sugli investimenti il bollo è lo 0,20% l'anno del loro valore."],fonti=[SEPARATI,FNG,BOLLOCC,BOLLO])),
 piana=d3("Compri 50 quote a 4 €, con 2 € di commissione. La sera una quota vale 3,90 €. Quanti euro mancano, in tutto?",[("7 €",1),("5 €","-"),("2 €","-")],"-"),
 tosta=d3("Hai comprato 100 quote a 10 €, con 5 € di commissione. La sera l'app scrive in verde: «guadagno sulla carta +5 €». L'app conta il guadagno senza la commissione. Come stai davvero?",[("In pari",1),("In guadagno di 5 €","-"),("In guadagno di 10 €","-")],"-","-"),
 fondo=[perche("Quanto è colpa del mercato, e quanto dell'ordine?",["m₀ è il prezzo a metà tra chi compra e chi vende, nel momento in cui compri","m₁ è lo stesso prezzo la sera, e le quote si contano a m₁","P è il prezzo che paghi, Q le quote, c la commissione"],
   [(r"R=Q\,(m_1-P)-c","il risultato della prima sera: quanto valgono adesso le quote, meno quanto le hai pagate, meno la commissione"),
    (r"m_1-P=(m_1-m_0)-(P-m_0)","aggiungi e togli \\(m_0\\). Non cambia niente, ma adesso i pezzi sono due"),
    (r"R=\underbrace{Q\,(m_1-m_0)}_{\text{mercato}}-\underbrace{Q\,(P-m_0)}_{\text{mezza forbice}}-c","il primo pezzo lo fa il mercato, e può essere più o meno. Il secondo è la **forbice**, la distanza tra chi vende e chi compra: comprando ne paghi metà. Nei libri inglesi è l'**effective half-spread**. Il terzo è la banca"),
    (r"E[R]\approx-\,Q\,(P-m_0)-c","\\(E\\) vuol dire «in media». In una sera il mercato, in media, si muove quasi di zero. Quindi la prima sera, in media, sei sotto: è il costo di entrare")],
   "Mettiamo 100 quote, con il prezzo di mezzo a 20 €. Mettiamo che tu le paghi 20,02 €, più 3 € di commissione. Mettiamo che la sera il prezzo di mezzo sia 19,98 €.\n#il mercato|100 × (19,98 − 20)|−2 €\n#mezza forbice|100 × (20,02 − 20)|2 €\n#in tutto|−2 − 2 − 3|−7 €\nDei 7 € persi, solo 2 li ha tolti il mercato. Gli altri 5 li avresti pagati comunque.",
   "Se l'app usa l'ultimo prezzo scambiato, e non quello di mezzo, i due pezzi si mescolano un po'. Su un fondo poco scambiato l'ultimo prezzo può essere di ore prima."),
  quandono("Che cosa ti dice questa pagina, e che cosa no","Titoli e contanti stanno vicini sullo schermo, ma sono protetti in modi diversi.",
   [("La banca fallisce","Le quote restano tue: passano a un'altra banca. I contanti sono un'altra cosa. Se hai soldi sul conto di una banca, sono garantiti fino a 100.000 € a persona."),
    ("Arriva una riga «bollo»","Sono due tasse diverse. Se hai in media più di 5.000 € sul conto corrente, paghi 34,20 € l'anno: sotto, niente. Sugli investimenti, per esempio sulle tue quote, è lo 0,20% del valore.\n#sulle tue 38 quote, in un anno|1.456,92 × 0,20%|2,91 €"),
    ("Vedi rosso e rivendi la sera stessa","Pagheresti un'altra commissione, e il prezzo sceso diventerebbe una perdita vera.\n#ti resta|1.456,92 − 5 + 36,56|1.488,48 €\n#sotto i 1.500 di|1.500 − 1.488,48|11,52 €"),
    ("Guardi l'app dieci volte al giorno","Più spesso guardi, più spesso vedi rosso: in un giorno il prezzo scende quasi una volta su due, in dieci anni molto meno.")],
   "Guardare meno aiuta davvero? Francis Larson, John List e Robert Metcalfe l'hanno provato nel 2016 con persone che lo fanno di mestiere. Chi vedeva i prezzi di rado, per esempio, ha investito il 33% in più in titoli rischiosi, e ha guadagnato il 53% in più. L'idea si chiama **avversione miope alle perdite**: chi guarda spesso sente di più le perdite. È un solo esperimento, su poche settimane e su chi ne fa un lavoro. Quanto valga per chi investe una volta l'anno è ancora discusso."),
  spiega(("Che cosa c'è nel conto titoli?",["i titoli che sono tuoi, con quante quote e a che prezzo","accanto, i contanti che non hai speso"]),
   ("Perché la prima sera spesso manca qualcosa?",["la commissione l'hai già pagata tutta","il prezzo si muove, e comprando paghi un po' più di chi vende"]),
   ("Quando la differenza può tornare?",["la parte del prezzo, se il prezzo risale","la commissione non torna: la deve coprire un guadagno"]),
   ("Compri 200 quote a 15 €, con 6 € di commissione. La sera valgono 15,02 €. Quanto hai in più o in meno?",r"200\times(15{,}02-15)-6","−2 €","Il prezzo è salito, ma non abbastanza da coprire la commissione.\n#dal prezzo|200 × (15,02 − 15)|4 €\n#con la commissione|4 − 6|−2 €"))],
 adesso="La prima sera manca la commissione. Il prezzo invece può tornare su.",scena=[['sveglia','la prima sera'],['portafoglio','quanto hai?',1]],serve="Pi1.5.2",
 fonti=[LARSON],
 vero="Apri il tuo conto titoli, o la demo di un'app. Trova quattro numeri: quante quote, il prezzo medio di carico, l'ultimo prezzo, i contanti. Moltiplica le quote per l'ultimo prezzo e aggiungi i contanti. Poi confronta con il totale che scrive l'app: se è diverso, cerca il pezzo che manca. Poi aggiungi alla lista sul telefono: «**Dopo.** Quante ne ha comprate davvero? La conferma è uguale all'ordine?»")

consegna('Pi1-5-1',"Segui un ordine dal tasto fino all'ultimo euro libero")
consegna('Pi1-5-2',"Confronta ordine e conferma, poi trova il costo vero")
consegna('Pi1-5-3',"Conta solo i giorni che valgono, e fermati a quello giusto","Compri le quote di un fondo giovedì 2 aprile 2026. Il giorno dell'acquisto non si conta. Domenica 5 è Pasqua.",ob="il secondo giorno di Borsa aperta")
consegna('Pi1-5-4',"Trova dove sono finiti i soldi della mattina")
racconto('Pi1',5,"Al banco dei pacchi Rally ha appena premuto «invia» e ha già le braccia aperte. L'impiegato gli dà metà del pacco, un foglio da controllare e una data. La storia e tutti i nomi sono inventati, i passaggi sono quelli veri.",
 ["dire quante quote hai davvero e quanti soldi sono ancora fermi","controllare la conferma riga per riga, e trovare quanto ti è costata una quota","leggere la pagina del conto la prima sera, e dire quali soldi possono tornare"])
