"""Pi1, capitolo 3, «È proprio quello che cercavo?». I quattro libri uguali: una biblioteca dove quattro dorsi hanno quasi lo stesso titolo.
La storia è una sola per tutto il corso: ogni cifra viene da mappe/Pi1-conti.md (documenti D5, D6, D7, D8). 1.500 € da impegnare, Banca Nespola, il fondo Cinciallegra Azioni Mondo, classe USD Dist.
Che cosa invecchia: la differenza tra i tassi in dollari e in euro (nella 2: circa 1,4 punti a fine dicembre 2026, come in Fo1-5-1), il documento con le informazioni chiave (nella 4: il Parlamento europeo ha approvato un testo nuovo il 12 novembre 2026, ma non è ancora legge), gli orari di Borsa (nella 3), il bollo dello 0,20% (nella 4, ogni gennaio).
Fondo, banche, codici e prezzi sono inventati: ZZ non è un Paese, e l'ultima cifra dei quattro codici non torna, apposta. La classe a distribuzione serve per avere, più avanti nel corso, un dividendo da leggere: non è un consiglio."""
from scrivi import *
ANNA=("Banca d'Italia, domande e risposte sui codici ISIN: come sono fatti e chi li assegna in Italia","https://www.bancaditalia.it/statistiche/servizi/isin-anagrafe-titoli/faq/index.html")
LUHN=("Wikipedia, il codice ISIN e il conto della cifra di controllo (in inglese)","https://en.wikipedia.org/wiki/International_Securities_Identification_Number")
RASHES=("Rashes, «Massively Confused Investors Making Conspicuously Ignorant Choices», Journal of Finance, 2001 (in inglese)","https://ideas.repec.org/a/bla/jfinan/v56y2001i5p1911-1927.html")
BALA=("Balashov e Nikiforov, «How much do investors trade because of name/ticker confusion?», Journal of Financial Markets, 2019 (in inglese)","https://ideas.repec.org/a/eee/finmar/v46y2019ics1386418118303094.html")
VIDEO=("Bloomberg, 26 marzo 2020: scambi fermati per il nome confuso con quello dell'app di videochiamate (in inglese)","https://www.bloomberg.com/news/articles/2020-03-26/zoom-technologies-trading-suspended-amid-ticker-confusion")
VIDEO2=("Fortune, 26 marzo 2020: la stessa storia, con le date del blocco (in inglese)","https://fortune.com/2020/03/26/zoom-stock-halt-zm-ticker/")
CAMP=("Campbell, Serfaty-de Medeiros e Viceira, «Global Currency Hedging», Journal of Finance, 2010 (in inglese)","https://www.nber.org/papers/w13088")
FROOT=("Froot, «Currency Hedging over Long Horizons», 1993 (in inglese)","https://www.nber.org/papers/w4355")
UBS=("UBS, società che gestisce fondi: come funziona la copertura del cambio, e perché il costo dipende dai tassi (in inglese)","https://www.ubs.com/uk/en/assetmanagement/insights/asset-class-perspectives/etf/articles/understanding-currency-hedging.html")
RTS=("Regolamento delegato (UE) 2017/653: com'è fatto il documento con le informazioni chiave, e da dove vengono gli scenari","https://eur-lex.europa.eu/eli/reg_del/2017/653/2023-01-01")
CONSOB=("Consob, i documenti da leggere prima dell'investimento","https://www.consob.it/web/investor-education/documenti-da-leggere-prima-dell-investimento")
VOTO=("Arthur Cox, il voto del Parlamento europeo del 12 novembre 2026 (in inglese)","https://www.arthurcox.com/insights/eu-retail-investment-strategy-parliament-rejects-directive-but-approves-priips-reforms/")
ETFPLUS=("Borsa Italiana, gli orari del mercato degli ETF","https://www.borsaitaliana.it/etf/formazione/segmentazioneemicrostrutturamercatoetfplus/etfplussegmentazioneemicrostruttura.htm")
DIMEN=("Dimensional, società che gestisce fondi: come si scambiano gli ETF in Europa, dati da gennaio 2024 a giugno 2025 (in inglese)","https://www.dimensional.com/gb-en/insights/overview-of-the-european-etf-market")
GAGNON=("Gagnon e Karolyi, «Multi-market trading and arbitrage», Journal of Financial Economics, 2010 (in inglese)","https://ideas.repec.org/a/eee/jfinec/v97y2010i1p53-80.html")
BESH=("Beshears, Choi, Laibson e Madrian, «How Does Simplified Disclosure Affect Individuals' Mutual Fund Choices?», 2009 (in inglese)","https://www.nber.org/papers/w14859")
SCEN=("Deloitte, come si calcolano gli scenari dal 1° gennaio 2023 (in inglese)","https://www.deloitte.com/lu/en/Industries/investment-management/blogs/priips-rts-calculation-methodology-for-performance-scenarios.html")
BOLLO=("Agenzia delle Entrate, circolare 48/E del 21 dicembre 2012: il bollo sugli investimenti","https://www.dirittobancario.it/wp-content/uploads/sites/default/files/allegati/circolare_agenzia_delle_entrate_21_dicembre_2012_n._48_e.pdf")

FED=("Federal Reserve, comunicato del 9 dicembre 2026: tasso tra il 4 e il 4,25% (in inglese)","https://www.federalreserve.gov/newsevents/pressreleases/monetary20261209a.htm")
ART52=("Direttiva 2009/65/CE, articolo 52: il limite del 10% verso la banca dell'accordo (ESMA, Interactive Single Rulebook)","https://www.esma.europa.eu/publications-and-data/interactive-single-rulebook/ucits/article-52")
BCE17=("Banca centrale europea, 17 dicembre 2026: tasso sui depositi al 2,75%","https://www.ecb.europa.eu/press/pr/date/2026/html/ecb.mp261217~97b834c192.it.html")
racconto('Pi1',3,"In biblioteca cerchi un libro, e sullo scaffale trovi quattro dorsi quasi uguali. Rally prende il primo e corre alla cassa. La bibliotecaria lo ferma: il titolo si somiglia, il codice sul retro no. Prima di portarlo a casa bisogna guardare dentro.",
 ["riconoscere un fondo dal codice, anche quando quattro nomi si somigliano","dire quale moneta decide i costi, e quale decide che cosa rischi","trovare in tre pagine rischio, costi e durata, e tradurli nei tuoi euro"])

consegna('Pi1-3-1',"Trova la riga giusta per quattro persone, poi la tua")
consegna('Pi1-3-4',"Trova nelle tre pagine quello che ti serve sapere")

# ------------------------------------------------------------------ 1. quattro nomi
COD=['ZZ00TL4M0D14','ZZ00TL4M0A17','ZZ00TL4M0H10','ZZ00TL4T0D19']
def luhn(c):
    s=''.join(str(int(x,36)) for x in c); t=0
    for i,x in enumerate(reversed(s)):
        y=int(x)*(2 if i%2==0 else 1); t+=y//10+y%10
    return t
ck(luhn(COD[0][:11]),61); ck(luhn(COD[1][:11]),58); ck(luhn(COD[2][:11]),65); ck(luhn(COD[3][:11]),66)
for c in COD: assert (10-luhn(c[:11])%10)%10!=int(c[-1]),c   # inventati: nessuno deve tornare
ck((10-luhn('ZZ00TL4M0A1')%10)%10,2); ck((10-luhn('ZZ00TL4M0S1')%10)%10,2)   # A e S danno la stessa ultima cifra: il controllo non vede lo scambio
for c in('ZZ00QRTX5171','ZZ00QRTX5711'): assert (10-luhn(c[:11])%10)%10!=int(c[-1]),c
ck(1500*.002,3); ck(1500*.003,4.5); ck(1500*.0035,5.25); ck(2000*.0018,3.6); ck(2000*.0045,9); ck(9-3.6,5.4); ck(1000/20*22,1100); ck(1000/25*27.5,1100)
NOMI=fig('foglio',titolo="Azioni Mondo",schermo=["Hai cercato","4 righe","il nome continua così"],righe=[["Un fondo, in tre versioni",None,'sez'],["UCITS ETF USD Dist","ZZ00TL4M0D14"],["UCITS ETF USD Acc","ZZ00TL4M0A17"],["UCITS ETF EUR Hedged Dist","ZZ00TL4M0H10"],["Un altro fondo",None,'sez'],["Tecnologia UCITS ETF USD Dist","ZZ00TL4T0D19"]],c='a')
L('Pi1',3,1,
 scommetti("Nell'app della banca cerchi un fondo, cioè una cassa comune che investe per tanti. Scrivi «Azioni Mondo» ed escono quattro righe. Cominciano tutte con lo stesso nome. Fondo, codici e prezzi sono inventati.","Quante di queste righe sono lo stesso fondo?",
  ["Tutte e quattro","Tre","Una sola"],1,"Tre. Sono versioni diverse dello stesso fondo. La quarta è un altro fondo: ha una parola in più, proprio in mezzo.",
  fig=fig('foglio',titolo="Cinciallegra Azioni Mondo…",righe=[["UCITS ETF USD Dist","38,36 €"],["UCITS ETF USD Acc","44,15 €"],["UCITS ETF EUR Hedged Dist","37,90 €"],["Tecnologia UCITS ETF USD Dist","61,30 €"]]),esito="Sono"),
 guarda(NOMI,None,None),
 fai('abbina',"","","Ogni riga era quella giusta per qualcuno. A decidere sono state le ultime parole del nome, e alla fine il codice.",
  parti=[
   dict(x="Tutti cominciano con «Cinciallegra Azioni Mondo». Dist versa i dividendi, Acc li reinveste, Hedged toglie quasi tutto l'effetto del dollaro.",meta="Dai a ognuno la riga che sta cercando",fatto="Quattro righe, quattro persone. Con la stessa ricerca.",
    coppie=[["Voglio i dividendi sul conto, e il dollaro non mi spaventa","UCITS ETF USD Dist","Dist versa i dividendi. Nel nome non c'è Hedged, quindi il dollaro si sente tutto."],
            ["Voglio che i dividendi restino dentro e lavorino","UCITS ETF USD Acc","Acc li reinveste: sul conto non arriva niente, la quota cresce."],
            ["Voglio togliere quasi tutto l'effetto del dollaro","UCITS ETF EUR Hedged Dist","Hedged vuol dire coperto. In cambio costa lo 0,30% l'anno, non lo 0,20."],
            ["Voglio soltanto aziende di tecnologia","Tecnologia UCITS ETF USD Dist","È un altro fondo: un settore solo. Va bene, se è quello che cerchi."]]),
   d3("Il tuo fondo è la versione USD Dist di Azioni Mondo. Il codice, copiato dal documento ufficiale, è ZZ00TL4M0D14. Quale riga tocchi?",
    [("Azioni Mondo · ZZ00TL4M0D14",1),("Azioni Mondo · ZZ00TL4T0D19","Guarda l'ottavo carattere: qui c'è una T, nel tuo una M. È il codice del fondo Tecnologia."),("Azioni Mondo · ZZ00TL4M0H10","Finisce per H10, il tuo per D14. È la versione Hedged.")],
    "Tutti e 12 i caratteri sono uguali. Tre righe con lo stesso nome non ti hanno confuso.","Leggi il codice a pezzi di quattro: ZZ00, TL4M, 0D14.")]),
 domanda("Un'amica ti consiglia un fondo e ti manda il codice: ZZ00QRTX5171. Nell'app trovi due righe con lo stesso nome. Una finisce per 5171 e costa lo 0,18% l'anno, l'altra per 5711 e costa lo 0,45%. Metti 2.000 €. Se tocchi quella sbagliata, quanto paghi in più ogni anno?",
  [("5,40 €",1),("9 €","-"),("Niente: il nome è lo stesso","-")],"-","-"),
 nome("Codice ISIN","-",
  [("il tuo fondo",r"\A{\text{ZZ}}\;\;\B{\text{00TL4M0D1}}\;\;\C{4}"),("quanti caratteri",r"12=\A{2}+\B{9}+\C{1}")],
  [(r"\text{ZZ}","due lettere: il Paese in cui il titolo è registrato. ZZ non è un Paese, perché il codice è inventato"),(r"\text{00TL4M0D1}","nove caratteri: indicano quel titolo, e quella versione"),("4","una cifra di controllo: serve ai computer per accorgersi se ne hai scritta una sbagliata")],conto="Sono",
  esame=[("codice ISIN: i 12 caratteri che indicano un solo titolo in tutto il mondo","ISIN, International Securities Identification Number"),("classe di quote: una versione dello stesso fondo","share class"),("sigla di Borsa: poche lettere che indicano un titolo su una Borsa sola","ticker symbol")],
  regole=dict(anno=2026,x=["In Italia i codici ISIN li assegna la Banca d'Italia. Per i titoli degli altri Paesi li assegna un altro ufficio, di solito uno per Paese.","Il documento con le informazioni chiave di un fondo, il KID, porta il codice ISIN a pagina 1."],fonti=[ANNA,RTS])),
 piana=d3("Due righe nell'app: «Azioni Europa UCITS ETF EUR Dist» e «Azioni Europa UCITS ETF EUR Acc». Che cosa cambia tra le due?",[("Dove finiscono i dividendi",1),("Le aziende che hanno dentro","-"),("Niente: è la stessa riga","-")],"-","-"),
 tosta=d3("Lo stesso fondo ha due versioni. Una quota Dist costa 20 €, una quota Acc 25 €. Un amico dice: «Prendi la Dist, è più conveniente». Metti 1.000 € in ognuna. Le aziende del fondo salgono del 10%, e nel frattempo non arriva nessun dividendo. Quanto guadagni?",
  [("100 € con tutte e due",1),("125 € con la Dist, 100 con l'altra","-"),("100 € con la Dist, 125 con l'altra","-")],"-","-"),
 fondo=[perche("Come si accorge un computer di una cifra sbagliata?",["il codice ha 11 caratteri, più l'ultima cifra, che si calcola dagli altri","le lettere diventano numeri: A vale 10, B vale 11, e così via fino a Z, che vale 35","è una variante di un metodo che si usa anche per le carte di pagamento, l'**algoritmo di Luhn**"],
   [(r"\text{Z}\to35,\;\text{T}\to29,\;\text{L}\to21","scrivi in fila le cifre di tutti i numeri. Per ZZ00TL4M0D1 vengono 17 cifre: 3 5 3 5 0 0 2 9 2 1 4 2 2 0 1 3 1"),
    (r"d\to 2d\ \text{(una s\`i, una no)}","parti da destra e raddoppia una cifra sì e una no. d è la cifra. Se il doppio ha due cifre, le sommi tra loro: 9 diventa 18, e 1 + 8 fa 9"),
    (r"S=\textstyle\sum d'","S è la somma di tutte le cifre dopo i raddoppi. d' è ogni cifra come è diventata"),
    (r"c=(10-S\bmod 10)\bmod 10","c è l'ultima cifra: quello che manca a S per arrivare alla decina. «mod 10» vuol dire il resto della divisione per 10")],
   "Il codice del tuo fondo, senza l'ultima cifra: ZZ00TL4M0D1. Da destra, le cifre da raddoppiare sono 1, 1, 2, 4, 2, 2, 0, 3 e 3.\n#raddoppiate|2 + 2 + 4 + 8 + 4 + 4 + 0 + 6 + 6|36\n#le altre, come sono|3 + 0 + 2 + 1 + 9 + 0 + 5 + 5|25\n#la somma S|36 + 25|61\n#la decina dopo è 70: mancano|70 − 61|9\nIl codice dovrebbe finire per 9. Finisce per 4, quindi non è un codice vero: l'abbiamo inventato noi.",
   "Se cambi una sola cifra, il computer se ne accorge sempre. Con una lettera può non bastare. Mettiamo di scrivere, nel codice della versione Acc, una S, che vale 28, al posto della A, che vale 10. In quel posto si raddoppia solo la prima delle due cifre.\n#la A dà|2 × 1 + 0|2\n#la S dà|2 × 2 + 8|12\nTra 2 e 12 c'è una decina giusta: l'ultima cifra del codice non cambia. Per esempio, non si vede nemmeno 09 al posto di 90. E c'è un limite più grande. Il codice di un **altro** fondo è un codice giusto: il controllo lo lascia passare. Quello lo fermi solo tu."),
  quandono("Che cosa il codice non ti dice","Il codice toglie i dubbi su quale titolo è. Non dice se è adatto a te, e non dice tutto il resto.",
   [("Le prime due lettere","Dicono dove il titolo è registrato, non dove investe. Un fondo registrato in Irlanda comincia per IE, e può avere dentro solo aziende americane. Molte obbligazioni internazionali, cioè prestiti ad aziende e Stati venduti in più Paesi, cominciano per XS: neanche quello è un Paese."),
    ("La sigla di Borsa","Nell'app vedi anche poche lettere, la **sigla di Borsa**, in inglese «ticker». Indica un titolo su una Borsa sola: sulla Borsa accanto la stessa sigla può essere di un altro."),
    ("Quanto spesso ci si confonde","Rashes, nel 2001, studiò due società americane con sigle quasi uguali: i loro scambi si muovevano insieme, senza nessun altro legame. Balashov e Nikiforov, nel 2019, cercarono negli Stati Uniti le coppie di società con nomi o sigle simili. In più di una coppia su dieci, e fino a una su quattro, gli scambi salivano e scendevano insieme."),
    ("Che cosa succede al prezzo","Nello studio di Rashes gli scambi per errore spostavano anche il prezzo, e lo scarto spariva in alcuni giorni.")],
   "È ancora discusso quanto pesi. Gli studi vedono scambi che si muovono insieme, e da lì deducono l'errore: non possono chiedere a ogni persona che cosa voleva comprare."),
  spiega(("Che cos'è il codice ISIN?",["12 caratteri che indicano un solo titolo in tutto il mondo","ogni versione di un fondo ha il suo"]),
   ("Perché il nome non basta?",["fondi diversi hanno nomi quasi uguali","le app tagliano i nomi lunghi, e la parola che conta sparisce"]),
   ("Quando il codice non basta?",["quando lo hai copiato da un messaggio e non dal documento ufficiale","non dice la Borsa, i costi, né se il fondo fa per te"]),
   ("La versione Acc ha il codice ZZ00TL4M0A17. Dopo i raddoppi le cifre dei primi 11 caratteri sommano 58. L'ultima cifra è giusta?",r"(10-58\bmod 10)\bmod 10","2","Servirebbe un 2, e il codice finisce per 7: è inventato anche questo.\n#la decina dopo|58 + 2|60\n#mancano|60 − 58|2"))],
 adesso="Il nome lo leggo. Il codice lo confronto, carattere per carattere.",scena=[['etichetteGemelle','quasi uguali'],['lente','12 caratteri',1]],serve="Fo1.3.3",
 vero="Apri l'app della tua banca, o il sito di una Borsa, e cerca «azioni mondo» o «world». Non devi comprare niente. Conta quante righe cominciano allo stesso modo, poi guarda dove sta scritto il codice ISIN: spesso è in piccolo, sotto il nome.",
 fonti=[ANNA,LUHN,RASHES,BALA,VIDEO,VIDEO2])

# ------------------------------------------------------------------ 2. la moneta che paghi e quella che hai
ck(1500*.05,75); ck(1500*.003,4.5); ck(1500*1.05,1575); ck(1575*.95,1496.25); ck(1500-1496.25,3.75); ck(100*1.05*.95,99.75); ck(100*1.05*1.05,110.25); ck(1500*(.003-.002),1.5)
ck(2000*.003,6); ck(800*.1,80); ck(4000*.03+4000*.002,128); ck(4000*.003,12); ck(128-12,116)
ck(1500*1.08*.9,1458); ck(1500*.95*1.1,1567.5); ck(1/1.05-1,-.0476,.0001); ck(1500*1.05*.952,1499.4); ck(1-.25*.16/.08,.5); ck((4+4.25)/2-2.75,1.375); ck(1500*.014,21); ck((.16**2+.08**2-2*.25*.16*.08)**.5,.16,.0001); ck((.16**2+.04**2-2*.25*.16*.04)**.5,.1549,.0001); ck(1/1.25-1,-.2)
L('Pi1',3,2,
 stima("Compri in euro, alla Borsa di Milano, un fondo con dentro azioni, cioè pezzi di aziende, di tutto il mondo. Mettiamo che siano pagate tutte in dollari. Metti 1.500 €. In un anno le azioni restano ferme, ma il dollaro vale il 5% in meno, contato in euro.","Quanti euro perdi?",0,150,5,75,10,"€",
  "75 €. Hai pagato in euro, ma dentro il fondo ci sono dollari. Se valgono meno loro, vale meno anche la tua parte.",esito="Perdi"),
 guarda(fig('schema',nodi=[["Il prezzo\neuro",0,0,'m'],["Il nome\nUSD",0,1,'a'],["Dentro ci sono\ndollari",0,2,'c'],["il cambio\n0 €",1,0,'m'],["il tuo rischio\nnon cambia",1,1,'a'],["il dollaro\n−75 €",1,2,'c']],frecce=[[0,3,""],[1,4,""],[2,5,""]],lab="Il prezzo è in euro: il cambio costa 0 euro. Il nome dice USD: il rischio non cambia. Dentro ci sono dollari: il dollaro ti toglie 75 euro"),None,None),
 fai('secchi',"Metti 1.500 €. Se paghi in un'altra moneta, la banca prende lo 0,30% per il cambio. Per ogni scheda fai due domande. In che moneta pago? In che moneta è quello che c'è dentro?","Metti ogni fondo nel secchio di quello che ti tocca","-",
  secchi=["Solo il rischio","Solo il cambio","Tutti e due","Nessuno, o quasi"],scene=[
   ["Prezzo in euro, dentro azioni americane",0,"Paghi in euro: nessun cambio. Dentro ci sono dollari: se scendono del 5%, perdi.\n#il rischio|1.500 × 5%|75 €"],
   ["Prezzo in dollari, dentro azioni italiane e tedesche",1,"Cambi per pagare, ma le aziende si scambiano in euro. Se il dollaro scende, il prezzo in dollari sale, e in euro sei dov'eri.\n#il cambio|1.500 × 0,30%|4,50 €"],
   ["Prezzo in dollari, dentro azioni americane",2,"Cambi per pagare, e poi hai in mano dollari.\n#il cambio|1.500 × 0,30%|4,50 €\n#se il dollaro fa −5%|1.500 × 5%|75 €"],
   ["Prezzo in euro, dentro azioni italiane e tedesche",3,"Euro fuori ed euro dentro. Le aziende possono scendere lo stesso: qui parliamo solo della moneta."],
   ["Prezzo in euro, dentro azioni americane, versione «Hedged»",3,"La copertura toglie quasi tutto l'effetto del dollaro. Ma quel fondo costa di più: mettiamo lo 0,30% l'anno invece dello 0,20%.\n#in più ogni anno|1.500 × (0,30% − 0,20%)|1,50 €"]]),
 domanda("Un fondo ha solo azioni italiane e francesi, che si pagano in euro. Tu però lo compri su una Borsa dove il prezzo è in dollari. Metti 2.000 €, e la banca prende lo 0,30% per il cambio. Poi il dollaro scende del 10%, le azioni restano ferme. Quanto ti è costata, finora, la moneta?",
  [("6 €",1),("200 €","-"),("206 €","-")],"-","-"),
 nome("Rischio di cambio","-",
  [("il dollaro scende, le azioni no",r"\A{-75}=\B{1.500}\times\C{(-5\%)}"),("si muovono tutti e due",r"\A{1.496{,}25}=\B{1.500}\times\D{1{,}05}\times\C{0{,}95}")],
  [("1.500","quanti euro hai messo"),(r"-5\%","quanto cambia in euro il valore della moneta che c'è dentro. Togliere il 5% vuol dire tenere il 95%, cioè moltiplicare per 0,95"),("1{,}05","quanto fanno le azioni nella loro moneta: +5%")],conto="Perdi",
  esame=[("rischio di cambio: il guadagno o la perdita che arriva dalla moneta, non da quello che hai comprato","currency risk"),("valuta di negoziazione: la moneta con cui paghi il fondo in Borsa","trading currency"),("valuta della classe: la moneta in cui il fondo tiene i conti di quella versione","share class currency"),("esposizione valutaria: le monete di quello che c'è dentro","currency exposure")]),
 piana=d3("Compri in euro un fondo di azioni giapponesi, che si pagano in yen. Metti 800 €. Le azioni restano ferme, ma lo yen vale il 10% in meno, contato in euro. Quanto perdi?",[("80 €",1),("Niente: ho pagato in euro","-"),("8 €","-")],"-","-"),
 tosta=d3("Un fondo di azioni americane ha due versioni, e tutte e due si pagano in euro. Quella normale costa lo 0,20% l'anno. Quella con la copertura costa lo 0,30%, e mettiamo che tolga tutto l'effetto del dollaro, senza altri costi. Metti 4.000 €. Le azioni restano ferme, il dollaro perde il 3%. Quale ti lascia più soldi, e di quanto?",
  [("Quella con la copertura, di 116 €",1),("Quella con la copertura, di 120 €","-"),("Quella normale, di 4 €","-")],"-","-"),
 fondo=[perche("Quanta moneta conviene coprire?",["r è quanto fanno le azioni nella loro moneta, c quanto cambia in euro quella moneta","h è la parte coperta: 0 vuol dire niente, 1 vuol dire tutto. Il costo della copertura resta fuori dal conto: è più sotto","\\(\\sigma\\) è la **volatilità**, cioè quanto oscilla un prezzo in un anno. \\(\\rho\\) è la **correlazione**: quanto due cose si muovono insieme, da −1 a 1"],
   [(r"V=S\,(1+r)(1+c)","S è quello che metti, V quello che trovi. I due movimenti si moltiplicano, perché la moneta agisce anche sul guadagno"),
    (r"c_0=\dfrac{1}{1+r}-1","metti V uguale a S, e trovi \\(c_0\\): di quanto deve scendere la moneta per togliere tutto il guadagno delle azioni"),
    (r"R\approx r+(1-h)\,c","R è quanto rendi in euro. Se copri una parte h, della moneta resta solo il pezzo 1 − h. Il prodotto r per c è piccolo, e si lascia fuori"),
    (r"\sigma_R^2=\sigma_r^2+(1-h)^2\sigma_c^2+2(1-h)\rho\,\sigma_r\sigma_c","quanto oscilla il totale. L'ultimo pezzo è negativo se moneta e azioni vanno in direzioni opposte"),
    (r"\dfrac{d\sigma_R^2}{dx}=2x\,\sigma_c^2+2\rho\,\sigma_r\sigma_c=0","chiama x la parte scoperta, cioè 1 − h. \\(\\sigma_R^2\\) si chiama **varianza**. La **derivata** dice quanto cambia se x cresce di pochissimo: nel punto più basso vale zero. È un minimo, perché \\(\\sigma_c^2\\) è positivo"),
    (r"h^*=1-x^*=1+\rho\,\dfrac{\sigma_r}{\sigma_c}","dalla riga di sopra ricavi x, poi fai 1 meno x: è la parte da coprire per oscillare il meno possibile. I corsi la chiamano **copertura a varianza minima**")],
   "Prima i due movimenti insieme, con 1.500 €. Mettiamo azioni a +8% e dollaro a −10%, poi azioni a −5% e dollaro a +10%.\n#il primo caso|1.500 × (1 + 8%) × (1 − 10%)|1.458 €\n#il secondo|1.500 × (1 − 5%) × (1 + 10%)|1.567,50 €\nPoi il punto di pareggio, con le azioni a +5%.\n#il dollaro deve fare|1 ÷ 1,05 − 1|−4,8%\nAdesso quanto coprire. Mettiamo azioni che oscillano del 16%, cioè 0,16, moneta dell'8%, 0,08, e correlazione −0,25: per questo c'è un meno. Elevare a 1 ÷ 2 è fare la radice quadrata.\n#la parte da coprire|1 − 0,25 × 0,16 ÷ 0,08|0,50\n#senza copertura oscilli|(0,16^2 + 0,08^2 − 2 × 0,25 × 0,16 × 0,08)^(1 ÷ 2)|16%\n#la moneta, a metà|0,08 × 0,50|0,04\n#coperto a metà|(0,16^2 + 0,04^2 − 2 × 0,25 × 0,16 × 0,04)^(1 ÷ 2)|15,5%\nCoprire tutto riporta al 16% delle sole azioni. Qui la metà è meglio di tutto e di niente, ma di poco.",
   "Se la correlazione è zero, h* fa 1: per oscillare meno copri tutto. Se è molto negativa, h* può scendere sotto zero: la moneta fa già da cuscino. Il guaio è che \\(\\rho\\) si misura sul passato, e cambia."),
  quandono("Conviene coprire? Dipende","Dipende da che cosa hai dentro, per quanto tempo e da quanto costa.",
   [("Azioni di tutto il mondo","Campbell, Serfaty-de Medeiros e Viceira, nel 2010, hanno guardato sette grandi monete dal 1975 al 2005. Dollaro, euro e franco svizzero tendevano a salire quando le Borse scendevano. Per chi aveva azioni, tenerne un po' senza copertura riduceva il rischio."),
    ("Obbligazioni di altri Paesi","Le **obbligazioni** sono prestiti a Stati e aziende. Oscillano meno, e la moneta può pesare più di loro. Nello stesso studio, per ridurre il rischio conveniva coprirla quasi tutta."),
    ("Molti anni","Froot, nel 1993, trovò che la copertura riduce le oscillazioni su periodi brevi. Su molti anni no, e a volte le aumenta. Il motivo: a lungo andare i cambi tendono a seguire i prezzi delle cose nei due Paesi. I corsi la chiamano **parità del potere d'acquisto**."),
    ("Quanto costa coprire, davvero","Il fondo vende dollari **a termine**: il prezzo si decide oggi, lo scambio si fa dopo. Quel prezzo contiene la differenza tra i tassi, cioè tra gli interessi che si prendono con le due monete. Si chiama **parità coperta dei tassi**. Per esempio, a fine dicembre 2026 il tasso americano sta tra il 4 e il 4,25%, quello europeo al 2,75%.\n#il punto di mezzo americano|(4 + 4,25) ÷ 2|4,125\n#la differenza, in punti|4,125 − 2,75|1,375\nCirca l'1,4% l'anno.\n#con 1.500 €|1.500 × 1,4%|21 €\nSi aggiunge al costo annuo del fondo, e cambia con i tassi. Se è il tasso in euro a essere più alto, quella differenza ti arriva."),
    ("La moneta scritta nel nome","EUR nel nome, ma senza «Hedged», vuol dire solo che i conti sono in euro: dentro restano i dollari, e il rischio anche. Con USD nel nome, il dividendo può essere deciso in dollari: chiedi alla banca se prende qualcosa per cambiarlo."),
    ("Anche le aziende hanno le loro monete","Un'azienda italiana che vende in America incassa dollari: se il dollaro scende, guadagna meno euro. Qui contiamo solo la moneta in cui si scambiano le azioni. L'altro effetto si chiama **esposizione economica**, ed è più difficile da misurare.")],
   "È ancora discusso. Un altro periodo, o un'altra moneta, può dare il risultato opposto. Per questo la copertura è una scelta, non una regola."),
  spiega(("Che cos'è il rischio di cambio?",["il guadagno o la perdita che arriva dalla moneta, non da quello che hai comprato","dipende dalle monete che ci sono dentro il fondo"]),
   ("Perché pagare in euro non ti protegge?",["il prezzo in euro è il valore dei dollari, tradotto","se il dollaro scende, scende anche la traduzione"]),
   ("Quando la moneta non conta?",["quando quello che hai dentro è nella tua moneta","quando la copertura toglie quasi tutto l'effetto"]),
   ("Le azioni di un fondo fanno +25% nella loro moneta. Di quanto deve scendere quella moneta perché tu, in euro, sia in pari?",r"\dfrac{1}{1+0{,}25}-1","−20%","Basta un calo più piccolo del guadagno, perché agisce su una cifra già cresciuta.\n#la moneta deve valere|1 ÷ 1,25|0,80\n#cioè|0,80 − 1|−20%"))],
 adesso="La moneta con cui pago decide il cambio. Quella che c'è dentro decide il rischio.",scena=[['moneteDueValute','paghi in euro'],['mondo','e qui dentro?',1]],serve="Fo1.5.1",
 vero="Cerca la scheda di un fondo di azioni del mondo. Trova due righe: la «valuta di negoziazione», cioè la moneta del prezzo, e la tabella dei Paesi o delle valute. Sono due risposte diverse. Se la tabella dice 60% di dollari e il dollaro perde il 5%, il fondo perde circa 60% × 5% = 3%.",
 fonti=[CAMP,FROOT,UBS,RTS,FED,BCE17])

# ------------------------------------------------------------------ 3. stesso codice, due Borse
ck(5+1500*.003,9.5); ck(9.5*2,19); ck(19-10,9); ck(1500*.005,7.5); ck(100*.01,1); ck(38.36-38.32,.04)
ck(5+1000*.003,8); ck(2*1000*.003,6); ck(2000*.005,10); ck(600*.003,1.8); ck(5+1.8,6.8); ck(2*6.8,13.6); ck(13.6-10,3.6); ck(2*2400*.005,24); ck(24-10,14); ck(5+2400*.003,12.2); ck(800*.003,2.4)
ck(12*(5+125*.003),64.5); ck(64.5/1500,.043,.0001); ck(9.5/1500,.0063,.0001); ck(38.36*1.2,46.03); ck(1500*.00049,.74); ck(5/250+.003,.023,.0001)
L('Pi1',3,3,
 scommetti("Un fondo, cioè una cassa comune che investe per tanti, si compra a Milano in euro o su una Borsa estera in dollari. Il codice è lo stesso. La banca chiede 5 € a ordine, e lo 0,30% quando cambia i soldi. Compri per 1.500 €, poi rivendi allo stesso valore.","Quanto paghi in più, in tutto, con la Borsa estera?",
  ["Niente: il codice è lo stesso","4,50 €","9 €"],2,"9 €. Il fondo è lo stesso, ma i soldi si cambiano due volte: quando compri e quando vendi.",esito="In più paghi"),
 guarda(barre([["Compri a Milano",[[5,'g',"5"]],"5 €"],["Compri in dollari",[[5,'g',"5"],[4.5,'c',"4,50"]],"9,50 €"],["Compri e rivendi a Milano",[[10,'g',"10"]],"10 €"],["Compri e rivendi in dollari",[[10,'g',"10"],[9,'c',"9"]],"19 €"]],max=19,leg=[['g',"gli ordini"],['c',"il cambio dei soldi"]]),None,None),
 fai('stima',"La tua banca chiede 5 € a ordine. Quando il prezzo è in dollari prende anche lo 0,30% per cambiare i soldi. Sono tre domande: va bene anche se sbagli di 1 €.","Stima quanto costa ogni strada, poi conferma","-",
  stime=[dict(q="Compri per 1.000 € sulla Borsa estera, in dollari. Quanto paghi in tutto, tra ordine e cambio?",min=0,max=30,step=1,giusto=8,vicino=1,unita="€",dopo="L'ordine, più il cambio.\n#il cambio|1.000 × 0,30%|3 €\n#in tutto|5 + 3|8 €"),
         dict(q="Quei 1.000 € li rivendi, allo stesso valore, sulla stessa Borsa estera. Contando acquisto e vendita, quanto hai pagato più che a Milano?",min=0,max=30,step=1,giusto=6,vicino=1,unita="€",dopo="Gli ordini costano uguale. Cambia solo il cambio, e lo paghi due volte.\n#in più|2 × 1.000 × 0,30%|6 €"),
         dict(q="Un'altra app scrive «zero commissioni», ma per il cambio prende lo 0,50%. Compri per 2.000 € in dollari. Quanto paghi?",min=0,max=30,step=1,giusto=10,vicino=1,unita="€",dopo="L'ordine è gratis, il cambio no.\n#il cambio|2.000 × 0,50%|10 €\nA Milano, con la tua banca, erano 5 €.")]),
 domanda("Il fondo che vuoi si trova a Milano in euro e su una Borsa estera in dollari, con lo stesso codice. La banca chiede 5 € a ordine e lo 0,30% per il cambio. Compri per 600 €, poi rivendi allo stesso valore. Quanto paghi in più, in tutto, se scegli la Borsa estera?",
  [("3,60 €",1),("1,80 €","-"),("13,60 €","-")],"-","-"),
 nome("Borsa di quotazione","-",
  [("compri in dollari",r"\A{9{,}50}=\B{5}+\C{0{,}30\%}\times\D{1.500}"),("con le lettere",r"\A{C}=\B{f}+\C{s}\times\D{V}")],
  [("C","quanto paghi per un ordine"),("f","la commissione fissa della banca, 5 €"),("s","quanto prende per il cambio, 0,30%. Se paghi in euro vale zero"),("V","quanti euro compri o vendi")],conto="In più paghi",
  esame=[("Borsa di quotazione: il mercato dove compri quel titolo","listing exchange, trading venue"),("quotazione multipla: lo stesso titolo su più Borse","cross-listing"),("forbice: la differenza tra il prezzo a cui compri e quello a cui vendi nello stesso momento","bid-ask spread"),("costi di transazione: quello che paghi per comprare e vendere","transaction costs")],
  regole=dict(anno=2026,x=["Alla Borsa di Milano gli ETF si scambiano fino alle 17:30, poi c'è un'asta di chiusura di pochi minuti. Le altre Borse hanno i loro orari."],fonti=[ETFPLUS])),
 piana=d3("Compri per 800 € un fondo che costa in dollari. Per il cambio la banca prende lo 0,30%. Quanti euro paghi solo di cambio?",[("2,40 €",1),("24 €","-"),("0,24 €","-")],"-","-"),
 tosta=d3("Hai 2.400 € e due strade per lo stesso fondo. La tua banca, a Milano, chiede 5 € a ordine. Un'app dice «zero commissioni», ma il fondo ce l'ha solo in dollari e per il cambio prende lo 0,50%. Compri, e un giorno rivendi allo stesso valore. Quale strada costa meno, e di quanto?",
  [("La banca, di 14 €",1),("L'app, di 10 €","-"),("La banca, di 2 €","-")],"-","-"),
 fondo=[perche("Perché due Borse non possono avere prezzi lontani?",["il titolo è lo stesso: chi lo compra qui può venderlo là","X è il cambio: quanti dollari servono per 1 €","k è quanto costa, per ogni euro, comprare di qua e vendere di là"],
   [(r"P_{\$}=P_{\text{eur}}\cdot X","il prezzo in dollari è quello in euro, tradotto. È la **legge del prezzo unico**: due cose identiche, nello stesso momento, costano uguale"),
    (r"\left|\dfrac{P_{\$}}{X\,P_{\text{eur}}}-1\right|\le k","la distanza tra i due prezzi può arrivare al massimo a k. Se è più grande, qualcuno compra dove costa meno e vende dove costa di più, finché si richiude. Si chiama **arbitraggio**"),
    (r"C=n\,(f+s\,V_1)","quanto paghi tu con n ordini uguali. \\(V_1\\) è la cifra di un ordine, f la parte fissa, s il cambio"),
    (r"\dfrac{C}{n\,V_1}=\dfrac{f}{V_1}+s","lo stesso costo per ogni euro. La parte fissa pesa meno se l'ordine è grande. Il cambio pesa sempre uguale")],
   "Mettiamo che 1 € valga 1,20 $ e che il fondo costi 38,36 € a Milano.\n#in dollari|38,36 × 1,20|46,03 $\nIl numero è più alto, il valore è lo stesso. Adesso quanto paghi. Mettiamo 1.500 € in un ordine solo, poi 125 € al mese per dodici mesi, sempre in dollari.\n#un ordine, per ogni euro|5 ÷ 1.500 + 0,30%|0,63%\n#ogni mese|5 + 125 × 0,30%|5,375 €\n#dodici mesi|12 × 5,375|64,50 €\n#per ogni euro|64,50 ÷ 1.500|4,3%\nA Milano i dodici ordini costano 60 €. Qui pesa quasi tutto la parte fissa, non il cambio.\n#dodici ordini|12 × 5|60 €",
   "Se k fosse zero i due prezzi sarebbero sempre identici. Per te k è grande: l'arbitraggio lo fanno società che pagano molto meno di te. Tu trovi quasi sempre i prezzi già vicini, e ti restano da guardare i tuoi costi."),
  quandono("Quando la Borsa conta di più","Il codice dice che cosa compri. La Borsa cambia tutto quello che c'è intorno.",
   [("Quanto si allontanano i prezzi","Gagnon e Karolyi, nel 2010, hanno confrontato centinaia di azioni di molti Paesi, scambiate in casa e negli Stati Uniti.\nIn media, per esempio, la distanza era dello 0,049%.\n#su 1.500 €|1.500 × 0,049%|0,74 €\nMa cambiava molto da un giorno all'altro, e in qualche caso era grande."),
    ("Una delle due Borse è chiusa","Il suo ultimo prezzo è fermo a ore prima. Allora due prezzi diversi non vogliono dire che uno è un affare: sono di due momenti diversi."),
    ("Su una Borsa scambiano in pochi","Pochi venditori e pochi compratori vuol dire una **forbice** più larga: compri un po' più caro, e rivendi un po' più basso. È un costo che nessun foglio ti addebita."),
    ("L'ordine estero costa di più","Nel nostro esempio la banca chiede 5 € ovunque. Molte chiedono di più fuori dall'Italia: guarda il foglio dei prezzi, alla riga «mercati esteri».")],
   "È ancora discusso quanto si paghi davvero in Europa, perché gli scambi sono sparsi. Secondo Dimensional, una società che gestisce fondi, tra il 2024 e il 2025 circa sette scambi di ETF su dieci sono passati fuori dalle Borse, e un registro unico ancora non c'era."),
  spiega(("Che cos'è la Borsa di quotazione?",["il mercato dove compri quel titolo","decide moneta, orari e commissioni"]),
   ("Perché il fondo resta lo stesso?",["il codice ISIN è uno solo, su tutte le Borse","dentro ci sono le stesse aziende, e il costo annuo è uguale"]),
   ("Quando la Borsa estera ha senso?",["quando il fondo a Milano non c'è","quando hai già dei soldi in quella moneta, e non devi cambiarli"]),
   ("Un ordine da 250 € in dollari: 5 € fissi e lo 0,30% per il cambio. Quanto paghi in percentuale?",r"\dfrac{5}{250}+0{,}30\%","2,3%","Con un ordine piccolo comanda la parte fissa.\n#la parte fissa|5 ÷ 250|2%\n#con il cambio|2% + 0,30%|2,3%"))],
 adesso="Lo stesso codice può costarmi di più: guardo la Borsa e la moneta.",scena=[['bivio','due Borse'],['sportelloCambi','cambi due volte?',1]],serve="Pi1.3.2",
 vero="Cerca su internet il codice ISIN di un ETF qualsiasi. Il sito ti mostra una tabella con le Borse dove si scambia: accanto a ognuna ci sono una sigla e una moneta. Conta quante sono. Poi cerca nel foglio dei prezzi della tua banca la riga «cambio valuta».",
 fonti=[ETFPLUS,GAGNON,DIMEN])

# ------------------------------------------------------------------ 4. tre pagine, cinque risposte
ck(1500*4350/10000,652.5); ck(1500*20/10000,3); ck(1500*.1,150); ck(1500-652.5,847.5); ck(1500*.0022,3.3); ck(5+1500*.002,8); ck(100*.435,43.5); ck(20+2,22); ck(22/10000,.0022,1e-6)
ck(2000*5200/10000,1040); ck(2000-1040,960); ck(800*3800/10000,304); ck(800*.0042,3.36); ck(3.36+4+800*.002,8.96); ck(22*(1.08**5-1)/.08,129.07); ck((14690/10000)**.2-1,.08,.0005); ck((3980/10000)**.2-1,-.168,.0005); ck((19250/10000)**.2-1,.14,.0005); ck((10150/10000)**.2-1,.003,.0002)
ck(.08+.0022,.0822); ck(38*.04,1.52); ck(10000*(1.05**4),12155.06,.01); ck((12155/10000)**.25-1,.05,.0001)
L('Pi1',3,4,
 stima("Un fondo è una cassa comune che investe per tanti. Il suo documento ufficiale fa i conti partendo da 10.000 €. Nel più brutto dei suoi quattro esempi, che si chiama «stress», dopo un anno ne restano 4.350. Tu ne metti 1.500. Fondo e numeri sono inventati.","Quanti euro ti resterebbero?",0,1500,50,650,50,"€",
  "652,50 €. Il documento usa sempre 10.000 €: per sapere che cosa succede a te, riporti il conto alla tua cifra.",esito="Restano"),
 guarda(fig('foglio',titolo="Azioni Mondo USD Dist",schermo=["Conti su 10.000 €","4 su 7","rischio"],righe=[["1 · Che cos'è?","copia un indice"],["2 · Quanto perdo?","restano 4.350 €"],["3 · Quanto costa?","22 € l'anno"],["4 · Quanto tempo?","almeno 5 anni"],["5 · A chi reclamo?","alla società"],["Dei tuoi 1.500 €","652,50 €","tot"]],c='g'),None,None),
 fai('documento',"","","Sei righe su venti. Le altre servono, ma dopo: queste sei decidono se vai avanti o no.",
  parti=[
   dict(x="Un **indice** è un elenco di titoli già fatto. Ogni riga che tocchi dice a che cosa serve.",meta="Trova la riga che dice per quanto tenerlo, e quella che dice se i tuoi soldi sono garantiti",fatto="Cinque anni almeno, e nessuna garanzia.",
    indizi=dict(titolo="Pagina 1 · Che cos'è, e il rischio",righe=[
     ["Prodotto","classe USD Dist",0,"Dice che cosa hai in mano: una parte di un fondo, nella versione che versa i dividendi."],
     ["Codice","ZZ00TL4M0D14",0,"Serve a controllare che sia proprio il tuo. Non parla di tempo né di garanzie."],
     ["Obiettivo","copiare un indice",0,"Dice che cosa fa con i tuoi soldi: compra i titoli di un elenco."],
     ["Tienilo almeno","5 anni",1,"Se i soldi ti servono prima, questo fondo non è fatto per quel compito."],
     ["Rischio","4 su 7",0,"Dice quanto si muove il prezzo. Quanto perdi, in euro, sta a pagina 2."],
     ["Capitale garantito","no",1,"Nessuno ti rimborsa se il prezzo scende."],
     ["Rischio di cambio","sì, dollaro e altre",0,"Quello che c'è dentro è in altre monete. Il numero del rischio non basta a dirtelo."]])),
   dict(x="Parti da 10.000 €. Mettiamo che tu debba vendere dopo un solo anno. Quattro esempi, due durate.",meta="Trova i due casi in cui, dopo un anno, hai meno di quello che avevi messo",fatto="Due esempi su quattro finiscono sotto. E sono solo esempi: può andare anche peggio.",
    indizi=dict(titolo="Pagina 2 · Quanto potrei avere",righe=[
     ["Stress, dopo 1 anno","4.350 €",1,"È l'esempio più brutto dei quattro.\n#perdi|10.000 − 4.350|5.650 €"],
     ["Stress, dopo 5 anni","3.980 €",0,"È sotto, ma dopo cinque anni. La domanda chiede dopo uno."],
     ["Sfavorevole, dopo 1 anno","8.240 €",1,"Va male, ma meno che nello stress.\n#perdi|10.000 − 8.240|1.760 €"],
     ["Sfavorevole, dopo 5 anni","10.150 €",0,"Con più tempo, qui torni appena sopra."],
     ["Moderato, dopo 1 anno","10.870 €",0,"È l'esempio a metà strada. Non è una promessa."],
     ["Moderato, dopo 5 anni","14.690 €",0,"Sembra il numero da guardare. È solo quello in mezzo."],
     ["Favorevole, dopo 5 anni","19.250 €",0,"È l'esempio bello. Si guarda per ultimo."]])),
   dict(x="Sempre su 10.000 €. Cerca il totale, non i pezzi.",meta="Trova quanto costa in tutto un anno, e a chi scrivi se qualcosa non va",fatto="Su 10.000 € sono 22 €. Tu ne metti 1.500: riporta il conto alla tua cifra.\n#in un anno|1.500 × 22 ÷ 10.000|3,30 €",
    indizi=dict(titolo="Pagina 3 · Costi e reclami",righe=[
     ["Entrata e uscita","0 €",0,"Qui non si paga niente al fondo per entrare o uscire. La tua banca però vuole la sua commissione."],
     ["Gestione, ogni anno","20 €",0,"È il pezzo più grande, ma è solo un pezzo."],
     ["Operazioni del fondo","2 €",0,"Quello che il fondo spende per comprare e vendere i titoli che ha dentro."],
     ["In tutto, dopo 1 anno","22 €",1,"È il totale.\n#gestione e operazioni|20 + 2|22 €"],
     ["In tutto, dopo 5 anni","129 €",0,"È il totale di cinque anni, non di uno."],
     ["Reclami","alla società del fondo",1,"Per un problema del fondo scrivi a loro. Per un problema con il tuo ordine, alla banca."]]))]),
 domanda("Questo è il documento di un altro fondo. Tu metteresti 2.000 €. Se andasse come nello stress, quanti euro perderesti in un anno?",
  [("960 €",1),("1.040 €","-"),("4.800 €","-")],"-","-",
  fig=fig('foglio',titolo="Un altro fondo",schermo=["Conti su 10.000 €","4 su 7","rischio"],righe=[["Tienilo almeno","5 anni"],["Stress, dopo 1 anno","5.200 €"],["Moderato, dopo 5 anni","13.900 €"],["In tutto, dopo 1 anno","18 €"]])),
 nome("KID","-",
  [("quanto ti resta nello stress",r"\A{652{,}50}=\B{15}\times\C{43{,}50}"),("quanto ti costa un anno",r"3{,}30=\B{15}\times\D{0{,}22}")],
  [("15","quante volte 100 € ci sono nei tuoi 1.500"),("43{,}50","quanto resta di ogni 100 €, dopo un anno di stress: 4.350 su 10.000"),("0{,}22","quanto costa un anno ogni 100 €: 22 su 10.000")],conto="Restano",
  fig=fig('foglio',titolo="La tua lista",schermo=["Prima di premere «compra»","3 di 7","righe pronte"],c='g',righe=[["1 · I soldi","5 anni, reggo il calo"],["2 · A chi li do","è nel registro"],["3 · Che cosa","codice del KID","nuova"]]),
  esame=[("documento contenente le informazioni chiave: tre pagine al massimo, con rischio, costi e durata consigliata","key information document, KID"),("indicatore sintetico di rischio: il numero da 1 a 7","summary risk indicator, SRI"),("scenari di performance: i quattro esempi di quanto potresti avere","performance scenarios"),("periodo di detenzione raccomandato: per quanto tenerlo","recommended holding period")],
  regole=dict(anno=2026,x=["Il KID ha al massimo tre pagine e te lo devono dare prima che tu compri. Le domande sono le stesse per tutti i prodotti, così li confronti.","Chi ha investimenti paga ogni anno il bollo: nel 2026 è lo 0,20% del loro valore. Nel KID non c'è.","Il 12 novembre 2026 il Parlamento europeo ha approvato un testo che cambia questo documento. Non è ancora legge: per ora vale quello di oggi."],fonti=[RTS,CONSOB,BOLLO,VOTO])),
 piana=d3("Nel KID, nello stress, 10.000 € diventano 3.800 dopo un anno. Tu ne metti 800. Quanti te ne resterebbero?",[("304 €",1),("496 €","-"),("3.800 €","-")],"-","-"),
 tosta=d3("Nel KID leggi: costi di un anno, 42 € su 10.000. Tu metti 800 €. In più la tua banca chiede 4 € per l'ordine, e lo Stato prende il bollo, lo 0,20% l'anno. Se il prezzo non si muove, quanto ti costa in tutto il primo anno?",
  [("8,96 €",1),("3,36 €","-"),("7,36 €","-")],"-","-"),
 fondo=[perche("Perché cinque anni non costano cinque volte uno?",["il conto dei costi segue l'esempio moderato, a metà strada","g è quanto cresce il fondo ogni anno in quell'esempio","k è il costo di un anno per ogni euro: qui 22 su 10.000, cioè 0,22%"],
   [(r"g=\left(\dfrac{V_T}{V_0}\right)^{1/T}-1","\\(V_0\\) è quello che metti, \\(V_T\\) quello che trovi dopo T anni. g è la **media annua composta**: la crescita che, ripetuta uguale ogni anno, porta da uno all'altro"),
    (r"C_1=k\,V_0,\quad C_2=k\,V_0(1+g)","il primo anno paghi su quello che hai messo. Il secondo su una cifra più grande, perché il fondo è cresciuto"),
    (r"C=k\,V_0\left[1+(1+g)+\dots+(1+g)^{T-1}\right]","sommi i costi di tutti gli anni. Ogni pezzo è il precedente per 1 + g"),
    (r"C=k\,V_0\,\dfrac{(1+g)^T-1}{g}","è la somma di una **progressione geometrica**, la stessa delle rate. Si trova così: moltiplichi la somma per 1 + g e togli la somma di prima. I pezzi in mezzo spariscono, restano il primo e l'ultimo")],
   "Mettiamo che nell'esempio moderato 10.000 € diventino 14.690 in cinque anni.\n#la crescita di un anno|(14.690 ÷ 10.000)^(1 ÷ 5) − 1|8%\n#i costi del primo anno|10.000 × 0,22%|22 €\n#dopo cinque anni|22 × (1,08^5 − 1) ÷ 0,08|129 €\nSe moltiplichi e basta ne trovi meno, perché dimentichi che il fondo cresce.\n#senza la crescita|22 × 5|110 €\nCon la prima formula leggi anche lo stress: mettiamo che dopo cinque anni restino 3.980 €.\n#ogni anno, in media|(3.980 ÷ 10.000)^(1 ÷ 5) − 1|−16,8%",
   "Se g è zero la formula non si può usare, perché sotto c'è zero. Allora il costo è lo stesso ogni anno, e basta moltiplicare. I 129 € sono una stima: se il fondo sale di più ne paghi di più, se scende di meno."),
  quandono("Che cosa sono quei quattro esempi","Non li inventa la società del fondo: c'è un metodo europeo, e dal 2023 per i fondi guarda i prezzi del passato.",
   [("Sfavorevole, moderato, favorevole","Si prendono i prezzi passati del fondo, o di un indice che gli somiglia, e si guardano tutti i periodi lunghi quanto la durata consigliata, uno dopo l'altro. Il peggiore, quello a metà e il migliore diventano i tre esempi."),
    ("Lo stress","Parte dai momenti in cui il prezzo ha oscillato di più, e immagina che durino. Per questo è più brutto dello sfavorevole. Non è un limite: una perdita più grande resta possibile."),
    ("Il documento aiuta a scegliere?","Beshears, Choi, Laibson e Madrian, nel 2009, fecero scegliere dei fondi a un gruppo di volontari. Chi riceveva il foglio corto ci metteva meno tempo, ma sceglieva quasi come gli altri. E molti non evitavano le spese d'ingresso, nemmeno dovendo vendere dopo un mese."),
    ("La riga dei costi in percentuale","Accanto agli euro il KID scrive l'**incidenza annuale dei costi**: quanto rendimento ti tolgono ogni anno. Qui il fondo cresce dell'8% dopo i costi, e i costi sono lo 0,22%.\n#prima dei costi|8% + 0,22%|8,22%\nPer confrontare due fondi è meglio degli euro: quelli cambiano anche con la crescita immaginata."),
    ("Un costo che nel KID non vedi","È la **forbice**: la differenza tra il prezzo a cui compri e quello a cui vendi nello stesso momento. Mettiamo 0,04 € a quota, e 38 quote rivendute subito.\n#la perdi|38 × 0,04|1,52 €")],
   "È ancora discusso se gli scenari aiutino o illudano: vengono dal passato, e dopo anni buoni sembrano tutti migliori. Intanto, in Europa, il documento è di nuovo in discussione."),
  spiega(("Che cos'è il KID?",["un documento di tre pagine al massimo, con rischio, costi e durata consigliata","te lo devono dare prima di comprare"]),
   ("Perché riporti i numeri alla tua cifra?",["il documento parte sempre da 10.000 €","una perdita in euro si capisce meglio di una percentuale"]),
   ("Quando il KID non basta?",["non conosce la tua banca, né le tue tasse","guarda il passato: domani può andare peggio"]),
   ("In un KID, 10.000 € diventano 12.155 in quattro anni. Quanto fa, in media, ogni anno?",r"\left(\dfrac{12.155}{10.000}\right)^{1/4}-1","5%","Non dividere per quattro: la crescita si ripete su una cifra già cresciuta.\n#la crescita di un anno|(12.155 ÷ 10.000)^(1 ÷ 4) − 1|5%\n#la prova|10.000 × 1,05^4|12.155 €"))],
 adesso="Cinque domande, cinque risposte, e i numeri riportati ai miei soldi.",scena=[['documentoKid','3 pagine'],['tachimetro','quanto rischio?',1]],serve="Fo1.5.2",
 vero="Cerca su internet il nome di un fondo più la parola KID, e rispondi alle cinque domande in cinque minuti. Poi apri le note del telefono, dove tieni la lista da guardare prima di comprare, e aggiungi: «**Che cosa compro.** I 12 caratteri sono quelli del KID che ho letto. Moneta e Borsa sono quelle che volevo.»",
 fonti=[RTS,SCEN,CONSOB,BESH,BOLLO,VOTO,ART52])
