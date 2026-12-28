"""Pi1, capitolo 3, «È proprio quello che cercavo?». I quattro libri uguali: una biblioteca dove quattro dorsi hanno quasi lo stesso titolo.
La storia è una sola per tutto il corso: ogni cifra viene da mappe/Pi1-conti.md (documenti D5, D6, D7, D8). 1.500 € da impegnare, Banca Nespola, il fondo Cinciallegra Azioni Mondo, classe USD Dist.
Che cosa invecchia: il documento con le informazioni chiave (nella 4: il Parlamento europeo ha approvato un testo nuovo il 12 novembre 2026, ma non è ancora legge), gli orari di Borsa (nella 3), il bollo dello 0,20% (nella 4, ogni gennaio).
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
RTS=("Regolamento delegato (UE) 2017/653: com'è fatto il documento con le informazioni chiave, e da dove vengono gli scenari","https://eur-lex.europa.eu/eli/reg_del/2017/653/2023-01-01")
CONSOB=("Consob, i documenti da leggere prima dell'investimento","https://www.consob.it/web/investor-education/documenti-da-leggere-prima-dell-investimento")
VOTO=("Arthur Cox, il voto del Parlamento europeo del 12 novembre 2026 (in inglese)","https://www.arthurcox.com/insights/eu-retail-investment-strategy-parliament-rejects-directive-but-approves-priips-reforms/")
ETFPLUS=("Borsa Italiana, gli orari del mercato degli ETF","https://www.borsaitaliana.it/etf/formazione/segmentazioneemicrostrutturamercatoetfplus/etfplussegmentazioneemicrostruttura.htm")
DIMEN=("Dimensional, società che gestisce fondi: come si scambiano gli ETF in Europa, dati da gennaio 2024 a giugno 2025 (in inglese)","https://www.dimensional.com/gb-en/insights/overview-of-the-european-etf-market")
ROMPO=("Rompotis, «Does the law of one price apply to dually listed ETFs belonging to the same family?», Journal of Asset Management, 2012 (in inglese)","https://ideas.repec.org/a/pal/assmgt/v13y2012i6d10.1057_jam.2012.19.html")
BESH=("Beshears, Choi, Laibson e Madrian, «How Does Simplified Disclosure Affect Individuals' Mutual Fund Choices?», 2009 (in inglese)","https://www.nber.org/papers/w14859")
SCEN=("Deloitte, come si calcolano gli scenari dal 1° gennaio 2023 (in inglese)","https://www.deloitte.com/lu/en/Industries/investment-management/blogs/priips-rts-calculation-methodology-for-performance-scenarios.html")
BOLLO=("Agenzia delle Entrate, circolare 48/E del 21 dicembre 2012: il bollo sugli investimenti","https://www.dirittobancario.it/wp-content/uploads/sites/default/files/allegati/circolare_agenzia_delle_entrate_21_dicembre_2012_n._48_e.pdf")

racconto('Pi1',3,"In biblioteca cerchi un libro, e sullo scaffale trovi quattro dorsi quasi uguali. Rally prende il primo e corre alla cassa. La bibliotecaria lo ferma: il titolo si somiglia, il codice sul retro no. Prima di portarlo a casa bisogna guardare dentro.",
 ["riconoscere un fondo dal codice, anche quando quattro nomi si somigliano","dire quale moneta decide i costi, e quale decide che cosa rischi","trovare in tre pagine rischio, costi e durata, e tradurli nei tuoi euro"])

consegna('Pi1-3-1',"Trova la riga giusta per quattro persone, poi la tua")

# ------------------------------------------------------------------ 1. quattro nomi
COD=['ZZ00TL4M0D14','ZZ00TL4M0A17','ZZ00TL4M0H10','ZZ00TL4T0D19']
def luhn(c):
    s=''.join(str(int(x,36)) for x in c); t=0
    for i,x in enumerate(reversed(s)):
        y=int(x)*(2 if i%2==0 else 1); t+=y//10+y%10
    return t
ck(luhn(COD[0][:11]),61); ck(luhn(COD[1][:11]),58); ck(luhn(COD[2][:11]),65); ck(luhn(COD[3][:11]),66)
for c in COD: assert (10-luhn(c[:11])%10)%10!=int(c[-1]),c   # inventati: nessuno deve tornare
for c in('ZZ00QRTX5171','ZZ00QRTX5711'): assert (10-luhn(c[:11])%10)%10!=int(c[-1]),c
ck(1500*.002,3); ck(1500*.003,4.5); ck(1500*.0035,5.25); ck(2000*.0018,3.6); ck(2000*.0045,9); ck(9-3.6,5.4); ck(1000/20*22,1100); ck(1000/25*27.5,1100)
NOMI=fig('foglio',titolo="Cinciallegra Azioni Mondo…",schermo=["Hai cercato","4 righe","il nome continua così"],righe=[["UCITS ETF USD Dist","ZZ00TL4M0D14"],["UCITS ETF USD Acc","ZZ00TL4M0A17"],["UCITS ETF EUR Hedged Dist","ZZ00TL4M0H10"],["Tecnologia UCITS ETF USD Dist","ZZ00TL4T0D19"]],c='a')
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
  esame=[("codice ISIN: i 12 caratteri che indicano un solo titolo in tutto il mondo","International Securities Identification Number"),("classe di quote: una versione dello stesso fondo","share class"),("sigla di Borsa: poche lettere che indicano un titolo su una Borsa sola","ticker symbol")],
  regole=dict(anno=2026,x=["In Italia i codici ISIN li assegna la Banca d'Italia. Per i titoli degli altri Paesi c'è un ufficio in ogni Paese.","Il documento con le informazioni chiave di un fondo, il KID, porta il codice ISIN a pagina 1."],fonti=[ANNA,RTS])),
 piana=d3("Due righe nell'app: «Azioni Europa UCITS ETF EUR Dist» e «Azioni Europa UCITS ETF EUR Acc». Che cosa cambia tra le due?",[("Dove finiscono i dividendi",1),("Le aziende che hanno dentro","-"),("Niente: è la stessa riga","-")],"-","-"),
 tosta=d3("Lo stesso fondo ha due versioni. Una quota Dist costa 20 €, una quota Acc 25 €. Un amico dice: «Prendi la Dist, è più conveniente». Metti 1.000 € in ognuna. Le aziende del fondo salgono del 10%, e nel frattempo non arriva nessun dividendo. Quanto guadagni?",
  [("100 € con tutte e due",1),("125 € con la Dist, 100 con l'altra","-"),("100 € con la Dist, 125 con l'altra","-")],"-","-"),
 fondo=[perche("Come si accorge un computer di una cifra sbagliata?",["il codice ha 11 caratteri, più l'ultima cifra, che si calcola dagli altri","le lettere diventano numeri: A vale 10, B vale 11, e così via fino a Z, che vale 35","è una variante di un metodo che si usa anche per le carte di pagamento, l'**algoritmo di Luhn**"],
   [(r"\text{Z}\to35,\;\text{T}\to29,\;\text{L}\to21","scrivi in fila le cifre di tutti i numeri. Per ZZ00TL4M0D1 vengono 17 cifre: 3 5 3 5 0 0 2 9 2 1 4 2 2 0 1 3 1"),
    (r"d\to 2d\ \text{(una s\`i, una no)}","parti da destra e raddoppia una cifra sì e una no. d è la cifra. Se il doppio ha due cifre, le sommi tra loro: 9 diventa 18, e 1 + 8 fa 9"),
    (r"S=\textstyle\sum d'","S è la somma di tutte le cifre dopo i raddoppi. d' è ogni cifra come è diventata"),
    (r"c=(10-S\bmod 10)\bmod 10","c è l'ultima cifra: quello che manca a S per arrivare alla decina. «mod 10» vuol dire il resto della divisione per 10")],
   "Il codice del tuo fondo, senza l'ultima cifra: ZZ00TL4M0D1. Da destra, le cifre da raddoppiare sono 1, 1, 2, 4, 2, 2, 0, 3 e 3.\n#raddoppiate|2 + 2 + 4 + 8 + 4 + 4 + 0 + 6 + 6|36\n#le altre, come sono|3 + 0 + 2 + 1 + 9 + 0 + 5 + 5|25\n#la somma S|36 + 25|61\n#la decina dopo è 70: mancano|70 − 61|9\nIl codice dovrebbe finire per 9. Finisce per 4, quindi non è un codice vero: l'abbiamo inventato noi.",
   "Se cambi una sola cifra la somma cambia sempre, e il computer se ne accorge. Non si accorge di tutti gli scambi: per esempio, con 09 al posto di 90 la somma è uguale. E c'è un limite più grande. Il codice di un **altro** fondo è un codice giusto: il controllo lo lascia passare. Quello lo fermi solo tu."),
  quandono("Che cosa il codice non ti dice","Il codice toglie i dubbi su quale titolo è. Non dice se è adatto a te, e non dice tutto il resto.",
   [("Le prime due lettere","Dicono dove il titolo è registrato, non dove investe. Un fondo registrato in Irlanda comincia per IE, e può avere dentro solo aziende americane."),
    ("La sigla di Borsa","Nell'app vedi anche poche lettere, la **sigla di Borsa**, in inglese «ticker». Indica un titolo su una Borsa sola: sulla Borsa accanto la stessa sigla può essere di un altro."),
    ("Quanto spesso ci si confonde","Rashes, nel 2001, studiò due società americane con sigle quasi uguali: i loro scambi si muovevano insieme, senza nessun altro legame. Balashov e Nikiforov, nel 2019, guardarono le coppie simili negli Stati Uniti dal 1993 al 2013. Trovarono scambi confusi in una parte delle coppie: per esempio tra il 12 e il 25%, a seconda del metodo."),
    ("Che cosa succede al prezzo","Nello studio di Rashes gli scambi per errore spostavano anche il prezzo, e lo scarto spariva in alcuni giorni.")],
   "È ancora discusso quanto pesi. Gli studi vedono scambi che si muovono insieme, e da lì deducono l'errore: non possono chiedere a ogni persona che cosa voleva comprare."),
  spiega(("Che cos'è il codice ISIN?",["12 caratteri che indicano un solo titolo in tutto il mondo","ogni versione di un fondo ha il suo"]),
   ("Perché il nome non basta?",["fondi diversi hanno nomi quasi uguali","le app tagliano i nomi lunghi, e la parola che conta sparisce"]),
   ("Quando il codice non basta?",["quando lo hai copiato da un messaggio e non dal documento ufficiale","non dice la Borsa, i costi, né se il fondo fa per te"]),
   ("La versione Acc ha il codice ZZ00TL4M0A17. Dopo i raddoppi le cifre dei primi 11 caratteri sommano 58. L'ultima cifra è giusta?",r"(10-58\bmod 10)\bmod 10","2","Servirebbe un 2, e il codice finisce per 7: è inventato anche questo.\n#la decina dopo|58 + 2|60\n#mancano|60 − 58|2"))],
 adesso="Il nome lo leggo. Il codice lo confronto, carattere per carattere.",scena=[['libro','stesso titolo?'],['lente','12 caratteri',1]],serve="Fo1.3.3",
 vero="Apri l'app della tua banca, o il sito di una Borsa, e cerca «azioni mondo» o «world». Non devi comprare niente. Conta quante righe cominciano allo stesso modo, poi guarda dove sta scritto il codice ISIN: spesso è in piccolo, sotto il nome.",
 fonti=[ANNA,LUHN,RASHES,BALA,VIDEO,VIDEO2])
