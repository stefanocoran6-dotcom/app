"""Pi1, capitolo 4, «Premo “compra”: che cosa controllo?». La cabina di comando: prima di toccare il timone si leggono gli strumenti.
La storia è una sola per tutto il corso: ogni cifra viene da mappe/Pi1-conti.md (documenti D9, D10, D11). 1.500 €, 38 quote, limite 38,40, commissione 5 €, lunedì 19 gennaio 2026.
Che cosa invecchia: gli orari di Milano (nella 2). Fondo, banca, codici e prezzi sono inventati: ZZ non è un Paese, e l'ultima cifra dei codici non torna, apposta.
Nella 3 il riepilogo ha tre errori e basta: Vendita, codice della versione Hedged, limite 38,04. Mai lo zero in più: è già in Fo1-3-1."""
from scrivi import *
VJ=("Vissing-Jørgensen, «Towards an Explanation of Household Portfolio Choice Heterogeneity», 2002 (in inglese)","https://www.nber.org/papers/w8884")
GUISO=("Guiso, Sapienza e Zingales, «Trusting the Stock Market», Journal of Finance, 2008 (in inglese)","https://www.nber.org/papers/w11648")
ROOIJ=("Van Rooij, Lusardi e Alessie, «Financial Literacy and Stock Market Participation», Journal of Financial Economics, 2011 (in inglese)","https://www.nber.org/papers/w13565")
TASSA=("Agenzia delle Entrate, circolare 19/E del 27 giugno 2014: il 26% sui guadagni degli investimenti","https://agenziaentrate.gov.it/portale/documents/20143/298850/Circolare+n19E+del+27+giugno+2014_Cir19e+del+27+06+14.pdf/429c76f6-6236-4071-79ae-65af4aadd134")
ESMAF=("ESMA, l'autorità europea dei mercati, 28 marzo 2023: le frazioni di azioni (in inglese)","https://www.esma.europa.eu/press-news/esma-news/esma-publishes-guidance-fractional-shares")
ETFPLUS=("Borsa Italiana, gli orari del mercato degli ETF","https://www.borsaitaliana.it/etf/formazione/segmentazioneemicrostrutturamercatoetfplus/etfplussegmentazioneemicrostruttura.htm")
ASTA=("Borsa Italiana, glossario: l'asta di chiusura","https://www.borsaitaliana.it/borsa/glossario/asta-di-chiusura.html")
DURATA=("Borsa Italiana, glossario: la proposta di negoziazione e quanto resta valida","https://www.borsaitaliana.it/borsa/glossario/proposta-di-negoziazione.html")
LINNA=("Linnainmaa, «Do Limit Orders Alter Inferences about Investor Performance and Behavior?», Journal of Finance, 2010 (in inglese)","https://ideas.repec.org/a/bla/jfinan/v65y2010i4p1473-1506.html")
FCA=("FCA, autorità britannica dei mercati, maggio 2024: la multa per l'ordine del 2 maggio 2022 (in inglese)","https://www.fca.org.uk/news/press-releases/fca-fines-cgml-27-million")
BOE=("Banca d'Inghilterra, 2024: l'altra multa per lo stesso ordine (in inglese)","https://www.bankofengland.co.uk/news/2024/may/pra-fines-citygroup-global-markets-limited")
DANE=("Daneman e Stainton, chi rilegge i propri testi, Reading and Writing, 1993 (in inglese)","https://link.springer.com/article/10.1007/BF01027393")
BURG=("Burgoyne e altri, chi rilegge trova più errori se ci mette più tempo, Psychological Research, 2022 (in inglese)","https://link.springer.com/article/10.1007/s00426-022-01699-3")
URBA=("Urbach e altri, le liste di controllo in 101 ospedali dell'Ontario, New England Journal of Medicine, 2014 (in inglese)","https://pubmed.ncbi.nlm.nih.gov/24620866/")

racconto('Pi1',4,"Siamo in cabina di comando, e il porto è lì davanti. Rally ha già la mano sulla leva: vuole partire. Il comandante gli mostra un foglio con sette righe. Si leggono sempre, anche quando il mare è calmo e la rotta è la stessa di ieri.",
 ["calcolare quante quote puoi comprare, contando anche la commissione","scegliere tra un ordine al mercato e uno con un prezzo massimo","rileggere sette righe e trovare l'errore prima di premere"])

# ------------------------------------------------------------------ 1. quante quote
ck(1500/38.4,39.06); ck(1464.2/2,732.1); ck(39*38.4,1497.6); ck(1497.6+5,1502.6); ck((1500-5)/38.4,38.93); ck(38*38.4,1459.2); ck(1459.2+5,1464.2); ck(1500-1464.2,35.8); ck(2*38.4,76.8); ck(5/76.8,.0651,.0001); ck(5/1459.2,.0034,.0001); ck((2*38.4+10)/2,43.4)
ck(640/31.8,20.13); ck(20*31.8+6,642); ck((640-6)/31.8,19.94); ck(19*31.8+6,610.2); ck(640-610.2,29.8)
ck((800-4)/27.35,29.1); ck(29*27.35,793.15); ck(793.15+4,797.15); ck(800-797.15,2.85); ck(28*27.35+4,769.8); ck(800-769.8,30.2)
ck(1970/53.1,37.1); ck(37*53.1,1964.7); ck((1970-7)/53.1,36.97); ck(36*53.1+7,1918.6); ck(1970-1918.6,51.4); ck((200-10)/48,3.96); ck(4*48+10,202); ck(3*48+10,154)
ck(38.4+10/(2*.74),45.16); ck(5/.002,2500); ck(4000*.002,8); ck(8*5,40); ck((300-5)/70,4.21)
L('Pi1',4,1,
 stima("Hai 1.500 €. Vuoi più quote possibile di un fondo, cioè di una cassa comune che investe per tanti: una quota è una delle parti uguali in cui è divisa. La paghi al massimo 38,40 €. La banca prende 5 € per l'ordine. Fondo e prezzi sono inventati.","Quante quote intere compri?",25,45,1,38,.4,"quote",
  "38. Con 39 servono 1.502,60 €: ne mancano 2,60, e la banca non manda l'ordine.",esito="Ne compri"),
 guarda(fig('griglia',n=39,col=10,forma='moneta',gruppi=[[38,'g'],[1,'c']],leg=[['g',"38 quote: 1.459,20 €"],['c',"la 39ª non ci sta"]],nota="Al suo posto restano 5 € di commissione e 35,80 € che avanzano.",lab="Con 1.500 euro compri 38 quote da 38,40. La trentanovesima non ci sta: restano 5 euro di commissione e 35,80 che avanzano"),None,None),
 fai('conto',"Hai 640 €. Una quota costa 31,80 €. La banca chiede 6 € per l'ordine.","Metti insieme l'ordine più grande che la banca accetta","-",
  titolo="640 € da impegnare",conto=[
   scrivi("640 ÷ 31,80 fa 20,13. Sembrano 20 quote. Quanto ti costano, con la commissione?",642,"€",r=["20 quote, più la commissione","642 €"],ok="Prima le quote, poi l'ordine.\n#le quote|20 × 31,80|636 €\n#con la commissione|636 + 6|642 €",no="Moltiplica 20 per 31,80. Poi aggiungi i 6 € della banca.",tol=.05),
   passo("Hai 640 €, e ne servono 642. Che cosa fa la banca?",[("Non manda l'ordine",1),("Lo manda, e ti fa credito di 2 €","Per comprare titoli i soldi devono esserci tutti, prima."),("Compra 19 quote al posto tuo","Non sceglie lei: l'ordine è di 20, e o parte o si ferma. A correggerlo sei tu.")],r=["Mancano","2 €"],ok="L'ordine si ferma sullo schermo.\n#mancano|642 − 640|2 €"),
   scrivi("Metti da parte la commissione prima di dividere. Quante quote intere compri?",19,"quote",r=["Quote","19"],ok="Il risultato ha la virgola: tieni solo la parte intera.\n#per le quote|640 − 6|634 €\n#quante|634 ÷ 31,80|19,94",no="Togli 6 da 640, poi dividi per 31,80. Le quote sono intere: 19,94 non diventa 20."),
   scrivi("Quanti soldi blocca la banca quando mandi l'ordine?",610.2,"€",r=["Soldi bloccati","610,20 €"],ok="Le quote, più la commissione.\n#le quote|19 × 31,80|604,20 €\n#in tutto|604,20 + 6|610,20 €",no="Moltiplica 19 per 31,80, poi aggiungi 6.",tol=.05),
   scrivi("Quanti ne restano liberi?",29.8,"€",r=["Avanzano","29,80 €"],ok="È meno di una quota: di più non si poteva.\n#avanzano|640 − 610,20|29,80 €",no="Parti da 640 e togli i soldi bloccati.",tol=.05)]),
 domanda("Hai 800 €. Una quota costa 27,35 €, e la banca prende 4 € per l'ordine. Quante quote compri al massimo, e quanto ti avanza?",
  [("29 quote, avanzano 2,85 €",1),("29 quote, avanzano 6,85 €","-"),("28 quote, avanzano 30,20 €","-")],"-","-"),
 nome("Liquidità necessaria","-",
  [("quante quote",r"\A{38}=\left\lfloor\dfrac{\B{1.500}-\C{5}}{\D{38{,}40}}\right\rfloor"),("quanti soldi servono",r"1.464{,}20=\A{38}\times\D{38{,}40}+\C{5}")],
  [("38","quante quote compri. Le due sbarre con il piedino vogliono dire: tieni solo la parte intera, qui di 38,93"),("1.500","i soldi che hai"),("5","la commissione dell'ordine, tolta subito"),("38{,}40","il prezzo massimo che accetti per una quota")],conto="Ne compri",
  esame=[("liquidità necessaria: i soldi che devono esserci perché l'ordine parta","required cash"),("saldo disponibile: i soldi che puoi usare adesso, tolti quelli bloccati","available balance, buying power"),("commissione di negoziazione: quello che la banca prende per ogni ordine","trading commission"),("parte intera: il numero senza quello che c'è dopo la virgola","floor")]),
 piana=d3("Hai 200 €. Una quota costa 48 €, la banca prende 10 € per l'ordine. Quante quote compri?",[("3",1),("4","-"),("5","-")],"-","-"),
 tosta=d3("Hai 1.970 €. Una quota costa 53,10 €, e la banca prende 7 € per l'ordine. Quante quote puoi comprare al massimo?",[("36",1),("37","-"),("35","-")],"-","-"),
 fondo=[perche("Quanto pesa la commissione su un ordine piccolo?",["S sono i soldi che hai, P il prezzo massimo di una quota, n le quote","m è la commissione minima, a la commissione in percentuale: la banca prende la più grande delle due","si comprano solo quote intere"],
   [(r"n=\left\lfloor\dfrac{S-m}{P}\right\rfloor","la parte intera della divisione. All'università si chiama **funzione parte intera**: di 38,93 tiene 38"),
    (r"r=S-m-nP,\quad 0\le r<P","r è quello che avanza. È sempre meno del prezzo di una quota: se fosse di più, ne compreresti un'altra"),
    (r"f(V)=\max(m,\;aV)","f è la commissione su un ordine di V euro. Per gli ordini piccoli vale il minimo, per quelli grandi la percentuale"),
    (r"V^*=\dfrac{m}{a}","\\(V^*\\) è l'ordine da cui il minimo non conta più. Sotto, la commissione in percentuale sale man mano che l'ordine si fa piccolo"),
    (r"P'=P+\dfrac{2f}{n}","P' è il prezzo a cui rivendi in pari: devi recuperare la commissione di acquisto e quella di vendita, divise per le quote. Se sul guadagno c'è una tassa t, dividi ancora per 1 − t")],
   "Mettiamo una banca che prende lo 0,20%, ma almeno 5 €, e un ordine da 4.000 €.\n#il minimo vale fino a|5 ÷ 0,20%|2.500 €\n#su 4.000 € paghi|4.000 × 0,20%|8 €\nAdesso due ordini a 38,40 €: uno da 38 quote e uno da 2.\n#38 quote|38 × 38,40|1.459,20 €\n#la commissione pesa|5 ÷ 1.459,20|0,34%\n#2 quote|2 × 38,40|76,80 €\n#la commissione pesa|5 ÷ 76,80|6,51%\nCon 2 quote, per rivendere in pari, il prezzo deve salire parecchio. Prima senza tasse.\n#il prezzo in pari|38,40 + 2 × 5 ÷ 2|43,40 €\n#deve salire del|43,40 ÷ 38,40 − 1|13%\nAdesso mettiamo la tassa del 2026 sul guadagno, il 26%. Quindi serve di più.\n#di 1 € di aumento ti resta|1 − 26%|0,74 €\n#con la tassa|38,40 + 2 × 5 ÷ (2 × (1 − 26%))|45,16 €",
   "Se la commissione è zero, resta la divisione semplice: S diviso P. Se l'ordine supera \\(V^*\\) la commissione cresce con le quote: allora si divide per P(1 + a) invece di togliere m."),
  quandono("Quando il conto cambia","La formula conta quote intere e una commissione fissa. Non è sempre così.",
   [("Tanti ordini piccoli","Mettiamo 800 € in un ordine solo, oppure in otto da 100, con 5 € a ordine.\n#un ordine|1 × 5|5 €\n#otto ordini|8 × 5|40 €\nAlcune banche hanno piani mensili con costi più bassi: si chiamano piani di accumulo."),
    ("L'app vende pezzi di quota","Alcune app offrono le **frazioni**. A volte sono parti di un titolo vero, a volte un contratto con l'app che ne copia il prezzo. L'autorità europea, l'ESMA, nel marzo 2023 ha detto che quei contratti non sono azioni e non vanno presentati come tali. Leggi che cosa hai in mano."),
    ("I soldi che avanzano","Restano sul conto. Non sono sprecati: servono per la prossima commissione o per il prossimo ordine. Alzare il prezzo massimo per spenderli tutti non ha senso."),
    ("I costi fissi tengono fuori qualcuno","Vissing-Jørgensen, nel 2002, ha guardato le famiglie degli Stati Uniti senza azioni. Per metà di loro basta un costo di circa cinquanta dollari l'anno, tra soldi e fatica, a spiegare perché restano fuori.")],
   "È ancora discusso quanto pesino davvero i costi fissi. Guiso, Sapienza e Zingales, nel 2008, hanno trovato che chi si fida meno degli altri compra meno azioni. Per Van Rooij, Lusardi e Alessie, nel 2011, conta anche quanto si conosce la finanza."),
  spiega(("Che cos'è la liquidità necessaria?",["i soldi che devono esserci perché l'ordine parta","quote per prezzo massimo, più la commissione"]),
   ("Perché togli prima la commissione?",["la banca la prende dagli stessi soldi","se la dimentichi, l'ultima quota non ci sta"]),
   ("Quando il conto è diverso?",["quando la commissione è una percentuale","quando l'app vende frazioni di quota"]),
   ("Hai 300 €, una quota costa 70 €, la commissione è 5 €. Quante quote, e quanto avanza?",r"\left\lfloor\dfrac{300-5}{70}\right\rfloor","4 quote","La divisione dà 4,21: tieni 4.\n#per le quote|300 − 5|295 €\n#quante|295 ÷ 70|4,21\n#spendi|4 × 70 + 5|285 €\n#avanzano|300 − 285|15 €"))],
 adesso="Prima metto via la commissione, poi divido. E tengo solo le quote intere.",scena=[['portafoglio','1.500 €'],['torta','quante quote?',1]],serve="Ba1.4.2",
 vero="Prendi il foglio dei prezzi della tua banca e cerca la commissione per un ordine in Borsa. Guarda se c'è un minimo. Poi dividi quel minimo per la cifra che metteresti: se è 8 € su 400, l'ordine ti costa 8 ÷ 400 = 2%.",
 fonti=[TASSA,VJ,GUISO,ROOIJ,ESMAF])

# ------------------------------------------------------------------ 2. il prezzo massimo
ck(19*38.36,728.84); ck(19*38.4,729.6); ck(728.84+729.6,1458.44); ck(19*38.42,729.98); ck(728.84+729.98,1458.82); ck(1458.82-1458.44,.38); ck(10*38.36,383.6); ck(15*38.6,579); ck(13*39.05,507.65); ck(383.6+579+507.65,1470.25); ck(38*38.36,1457.68); ck(1470.25-1457.68,12.57); ck(37.62-37.5,.12)
ck(38.4*1.05,40.32); ck(38*40.32,1532.16); ck(1532.16+5-1500,37.16); ck(29*(28.05-27.35),20.3); ck(20*53,1060); ck(36*53.1,1911.6); ck(1060+16*53.9,1922.4); ck((38.36+38.32)/2,38.34); ck(.04/38.34,.0010,.0001); ck(1458.82/38,38.39); ck((38.39-38.34)/38.34,.0013,.0001); ck(.12/.16,.75); ck((10*20+5*20.3)/15,20.1); ck(.03/(.03+.09),.25)
LIBRO=dict(vende=[[38.44,120],[38.42,50],[38.36,19]],compra=[[38.32,40],[38.30,75],[38.28,90]],nq="quante quote",nm="la distanza tra i due prezzi")
L('Pi1',4,2,
 scommetti("Vuoi 38 quote, cioè 38 parti uguali, di un fondo che si scambia in Borsa. In questo momento un venditore ne offre 19 a 38,36 € l'una, un altro 50 a 38,42 €. Tu scrivi nell'ordine: «al massimo 38,40 €». Prezzi inventati.","Che cosa compri subito?",
  ["38 quote a 38,40 €","19 quote a 38,36 €","Niente, finché non scende"],1,"19 quote, e le paghi 38,36 €: quello che chiede chi vende, non il tuo massimo. Le altre 19 aspettano.",esito="Compri"),
 guarda(fig('ordini',presi=19,leg=[['g',"quelle che compri tu"]],**LIBRO),None,None),
 fai('leva',"Il **prezzo limite** è il massimo che accetti di pagare per una quota.","Alza il prezzo limite finché le prendi tutte e 38 subito","-",ob="tutte e 38 le quote, con il limite più basso che ci riesce",
  leva=dict(nome="Il tuo prezzo limite",min=38.30,max=38.50,step=.02,da=38.30,u='e2',calc=dict(n="se(x>38.41,38,se(x>38.35,19,0))",s="min(n,19)*38.36+max(n-19,0)*38.42"),
   val=[["Prendi subito","n","n0"],["Spendi per le quote","s","e2"]],ok="n>=38",a=38.42,fig=fig('ordini',presi="n",leg=[['g',"quelle che compri tu"]],**{**LIBRO,'compra':LIBRO['compra'][:1]}))),
 domanda("Mandi un ordine al mercato, cioè senza prezzo massimo, per 29 quote. Sullo schermo leggi 27,35 €. È appena uscita una notizia, e i prezzi corrono: in media le paghi 28,05 €. Quanto spendi in più di quello che pensavi?",
  [("20,30 €",1),("0,70 €","-"),("Niente: fa fede lo schermo","-")],"-","-"),
 nome("Ordine con limite","-",
  [("quello che compri subito",r"\A{728{,}84}=\B{19}\times\C{38{,}36}"),("quando si esegue",r"\C{38{,}36}\le\D{38{,}40}")],
  [("19","quante quote ci sono in vendita a un prezzo che accetti"),("38{,}36","quanto chiede chi vende: è questo che paghi"),("38{,}40","il tuo limite: serve a dire sì o no, non a fare il prezzo")],conto="Compri",
  esame=[("ordine con limite: il prezzo peggiore che accetti, e può anche non eseguirsi","limit order"),("ordine al mercato: si esegue subito, al prezzo che trova","market order"),("libro degli ordini: chi vuole comprare e chi vuole vendere, con prezzi e quantità","order book"),("forbice: la distanza tra il prezzo a cui compri e quello a cui vendi","bid-ask spread")],
  regole=dict(anno=2026,x=["Alla Borsa di Milano gli ETF si scambiano di continuo dalle nove e pochi minuti fino alle cinque e mezza del pomeriggio.","All'inizio e alla fine della giornata c'è un'**asta**: gli ordini si raccolgono per qualche minuto e poi si eseguono tutti insieme, a un prezzo solo."],fonti=[ETFPLUS,ASTA])),
 piana=d3("Scrivi un ordine: compra, al massimo 10 € l'una. Chi vende chiede 9,80 €, e ha tutte le quote che vuoi. Quanto paghi ogni quota?",[("9,80 €",1),("10 €","-"),("9,90 €, a metà strada","-")],"-","-"),
 tosta=d3("Vuoi 36 quote. In vendita ce ne sono 20 a 53 € e altre 30 a 53,90 €. Scrivi un ordine con limite a 53,10 €. Quanto spendi subito per le quote?",[("1.060 €",1),("1.911,60 €","-"),("1.922,40 €","-")],"-","-"),
 fondo=[perche("Quanto ti costa avere fretta?",["il libro degli ordini ha tanti prezzi, uno sopra l'altro. \\(p_i\\) è il prezzo di una riga, \\(q_i\\) quante quote prendi lì","A è il prezzo più basso di chi vende, B il più alto di chi compra","chi aspetta con un limite può essere servito oppure no"],
   [(r"\bar P=\dfrac{\sum q_i\,p_i}{\sum q_i}","\\(\\bar P\\) è il prezzo medio che paghi davvero, scendendo nel libro riga dopo riga. Pesa ogni prezzo per le quote prese lì"),
    (r"M=\dfrac{A+B}{2}","M è il **prezzo di mezzo**: si usa come valore del titolo in quell'istante"),
    (r"c=\dfrac{\bar P-M}{M}","c è il costo della fretta: quanto paghi più del prezzo di mezzo, in percentuale. Nei corsi si chiama **costo di esecuzione**"),
    (r"E=q\,g-(1-q)\,h","se invece aspetti con un limite: q è la probabilità di essere servito, g quanto risparmi per quota, h quanto paghi in più se il prezzo scappa e devi rincorrerlo"),
    (r"q^*=\dfrac{h}{g+h}","metti E uguale a zero. Aspettare conviene solo se la probabilità di essere servito supera \\(q^*\\)")],
   "Compri 38 quote senza limite, e sul libro trovi 19 a 38,36 € e 19 a 38,42.\n#il prezzo medio|(19 × 38,36 + 19 × 38,42) ÷ 38|38,39 €\nMettiamo che chi compra offra 38,32 €.\n#il prezzo di mezzo|(38,36 + 38,32) ÷ 2|38,34 €\n#il costo della fretta|(38,39 − 38,34) ÷ 38,34|0,13%\nAdesso l'attesa. Mettiamo che offrendo 38,32 € tu risparmi 0,04 € a quota, e che se il prezzo scappa ne paghi 0,12 in più.\n#aspettare conviene sopra il|0,12 ÷ (0,04 + 0,12)|75%\nSe pensi di essere servito meno di tre volte su quattro, conviene prendere il prezzo che c'è.",
   "Se vuoi poche quote e la prima riga del libro basta, \\(\\bar P\\) è A: paghi solo metà della forbice. Se nel libro non c'è abbastanza, un ordine senza limite continua a salire. È il caso in cui il limite serve di più."),
  quandono("Quando il limite cambia tutto","Tre situazioni in cui l'ordine senza prezzo massimo fa male, e una in cui è il limite a fare male.",
   [("Mandi l'ordine nel fine settimana","La Borsa è chiusa. Mettiamo che tu abbia 1.500 €, e che lunedì apra il 5% sopra i 38,40 € che avevi in mente.\n#il prezzo|38,40 × 1,05|40,32 €\n#38 quote e 5 € di commissione|38 × 40,32 + 5|1.537,16 €\n#mancano|1.537,16 − 1.500|37,16 €\nCon un limite a 38,40 non compri, e la mattina decidi con calma."),
    ("I primi minuti della giornata","I prezzi delle azioni dentro il fondo si devono ancora assestare, e chi offre prezzi di mestiere si tiene largo. La forbice spesso è più ampia, e poi si restringe. Se dentro ci sono azioni americane, la loro Borsa apre solo nel pomeriggio, ora italiana."),
    ("Le quote si scambiano poco","Il libro è corto: dopo poche quote si salta a un prezzo più alto. Con un limite non lo insegui."),
    ("Il prezzo scende verso il tuo limite","Linnainmaa, nel 2010, ha guardato gli ordini degli investitori privati in Finlandia. Chi compra con un limite viene servito più spesso proprio quando il prezzo sta scendendo ancora. Gli studiosi la chiamano **selezione avversa**. La formula di sopra non ne tiene conto: fa sembrare l'attesa un po' migliore di com'è.")],
   "È ancora discusso quale ordine convenga ai piccoli risparmiatori. Dipende da quanto si scambia il titolo, dall'ora e dalla fretta. Con un ETF molto scambiato, a metà giornata, la differenza di solito è piccola."),
  spiega(("Che cos'è un ordine con limite?",["un ordine con il prezzo peggiore che accetti","può anche non eseguirsi"]),
   ("Perché non paghi il tuo massimo?",["paghi quello che chiede chi vende","il limite serve solo a dire fin dove arrivi"]),
   ("Quando può andare male?",["quando il limite è troppo basso, e resti senza","quando ne prendi solo una parte"]),
   ("Vuoi 15 quote senza limite. In vendita ce ne sono 10 a 20 € e 5 a 20,30. Quanto paghi, in media?",r"\dfrac{10\times20+5\times20{,}30}{15}","20,10 €","Pesa ogni prezzo per le quote che prendi lì.\n#la prima riga|10 × 20|200 €\n#la seconda|5 × 20,30|101,50 €\n#in media|(200 + 101,50) ÷ 15|20,10 €"))],
 adesso="Il limite dice fin dove arrivo. Il prezzo lo fa chi vende, e posso restare senza.",scena=[['banchetto','chi vende'],['sbarra','fin qui',1]],serve="Az1.6.3",
 vero="Apri la pagina di un titolo nell'app della tua banca, senza comprare. Cerca due prezzi vicini: quello a cui compri e quello a cui vendi. Fai la differenza, e guarda se cambia tra le nove e un quarto di mattina e l'una.",
 fonti=[ETFPLUS,ASTA,LINNA])

# ------------------------------------------------------------------ 3. sette righe da rileggere
ck(38*37.9,1440.2); ck(2*5+38*.04,11.52); ck(38*.04,1.52); ck(38*38.04,1445.52); ck(1445.52-5,1440.52); ck(38.4-38.04,.36); ck(38*38.04+5,1450.52); ck(1464.2-1450.52,13.68)
ck(29*27.53,798.37); ck(798.37+4-800,2.37); ck(36*(53.1-51.3),64.8); ck(1-.98**7,.1319,.0001); ck(1-(1-.004)**7,.0277,.0001); ck(1-(1-.0008)**7,.0056,.0001); ck(.02*.2,.004); ck(.004*.2,.0008); ck(1-.97**5,.1413,.0001); ck(444000/58,7655.2,.1)
ck(12*24.1+5,294.2); ck(12*21.4+5,261.8)
RIEP=fig('foglio',titolo="Riepilogo ordine",schermo=["Azioni Mondo USD Dist","1.464,20 €","servono al massimo"],righe=[["1 · Operazione","Acquisto"],["2 · Codice","ZZ00TL4M0D14"],["3 · Mercato","Milano, in euro"],["4 · Quantità","38"],["5 · Prezzo limite","38,40 €"],["6 · Valido","solo oggi"],["7 · Totale","1.464,20 €"]],tasti=["Modifica","Conferma"],c='m')
L('Pi1',4,3,
 scommetti("Volevi comprare 38 quote di un fondo a 38,40 € al massimo. Chi vende chiede 38,36 €. Mentre scrivi scambi due cifre: 38,04 al posto di 38,40. Non te ne accorgi, e premi «Conferma». Fondo e prezzi sono inventati.","Che cosa succede?",
  ["La banca se ne accorge e ti avvisa","L'ordine parte, e la sera hai 0 quote","Compri a 38,04 €: un affare"],1,"Parte. Per la banca 38,04 € è un prezzo come un altro. Ma nessuno ti vende a così poco, e la sera hai 0 quote.",esito="Così"),
 guarda(RIEP,None,None),
 fai('indagine',"Volevi **comprare** 38 quote di Azioni Mondo nella versione USD Dist, codice ZZ00TL4M0D14. A Milano, a 38,40 € al massimo, solo per oggi. Sul conto titoli hai 0 quote.","Tocca le tre righe che non sono come le volevi tu","La banca ferma solo la vendita, perché hai 0 quote. Gli altri due errori, da soli, passano.",
  indizi=dict(titolo="Riepilogo · Azioni Mondo UCITS ETF EUR Hedged Dist",righe=[
   ["Operazione","Vendita",1,"Volevi comprare. Qui la banca ti ferma, perché hai 0 quote. Se ne avessi già, le venderebbe."],
   ["Codice","ZZ00TL4M0H10",1,"Il tuo finisce per D14. Questa è la versione Hedged, a 37,90 €. Con le altre righe giuste l'ordine passa, e compri un altro prodotto.\n#spenderesti|38 × 37,90|1.440,20 €"],
   ["Mercato","Milano, in euro",0,"È quello che volevi: niente cambio da pagare."],
   ["Quantità","38",0,"Sono le tue 38 quote."],
   ["Prezzo limite","38,04 €",1,"Due cifre scambiate. Con le altre righe giuste l'ordine passa, ma chi vende chiede 38,36 €: la sera hai 0 quote.\n#di meno, a quota|38,40 − 38,04|0,36 €"],
   ["Valido","solo oggi",0,"Giusto: se stasera non è eseguito, si cancella da solo."],
   ["Ti entrano, tolti 5 €","1.440,52 €",0,"Il conto è fatto bene, sulle righe sbagliate. Ma «ti entrano» è un segnale: chi compra dà dei soldi, non li riceve.\n#le quote|38 × 38,04|1.445,52 €\n#tolta la commissione|1.445,52 − 5|1.440,52 €"]])),
 domanda("Hai 800 €. Vuoi 29 quote a 27,35 € al massimo, e la banca prende 4 € per l'ordine. Per sbaglio scrivi 27,53 al posto di 27,35, e premi. Che cosa succede?",
  [("La banca lo ferma: mancano 2,37 €",1),("Parte, e resto con 0 quote","-"),("Parte: la differenza è minima","-")],"-","-"),
 nome("Riepilogo dell'ordine","-",
  [("la riga da rifare a mano",r"\A{1.464{,}20}=\B{38}\times\C{38{,}40}+\D{5}"),("con due cifre scambiate",r"1.450{,}52=\B{38}\times\C{38{,}04}+\D{5}")],
  [("1.464{,}20","il totale che deve esserci scritto. Se è un altro, una riga sopra è sbagliata"),("38","quante quote volevi"),("38{,}40","il prezzo massimo che volevi"),("5","la commissione")],conto="Così",
  fig=fig('foglio',titolo="La tua lista",schermo=["Prima di premere «compra»","4 di 7","righe pronte"],c='g',righe=[["1 · I soldi","5 anni, reggo il calo"],["2 · A chi li do","è nel registro"],["3 · Che cosa","codice del KID"],["4 · L'ordine","sette righe","nuova"]]),
  esame=[("riepilogo dell'ordine: tutto quello che stai per mandare, prima dell'invio","order preview, pre-trade summary"),("durata dell'ordine: fino a quando resta in attesa","time in force"),("errore di battitura in un ordine","fat-finger error"),("controlli prima dell'invio: quelli che la banca fa da sola","pre-trade controls")],
  regole=dict(anno=2026,x=["Un ordine può valere solo per la giornata, fino a una data, oppure finché non lo togli. Il massimo lo decide la tua banca: è scritto nell'app o nel contratto."],fonti=[DURATA])),
 piana=d3("Vuoi comprare 10 quote a 20 € l'una al massimo, con 5 € di commissione. Nel riepilogo leggi: «Servono al massimo 205 €». Torna?",[("Sì: 200 per le quote, 5 per la banca",1),("No: dovrebbe essere 200 €","-"),("No: dovrebbe essere 250 €","-")],"-","-"),
 tosta=d3("Vuoi 36 quote a 53,10 € al massimo. Per sbaglio scrivi 51,30, e premi. I soldi sul conto ci sono. Chi vende oggi chiede sempre più di 53 €. Che cosa succede?",
  [("Parte, e la sera hai 0 quote",1),("Compri, e risparmi 64,80 €","-"),("La banca lo ferma","-")],"-","-"),
 fondo=[perche("Quanti errori restano dopo che rileggi?",["il foglio ha n righe, e ognuna può essere sbagliata con probabilità p","d è la parte degli errori che trovi quando rileggi: 80% vuol dire quattro su cinque","le righe sono indipendenti: sbagliarne una non cambia le altre"],
   [(r"P_0=1-(1-p)^n","la probabilità di avere almeno un errore. (1 − p) è una riga giusta, e per averle giuste tutte moltiplichi n volte"),
    (r"p_1=p\,(1-d)","dopo una rilettura, in ogni riga resta solo la parte che non hai visto"),
    (r"P_1=1-(1-p_1)^n","la stessa formula di prima, con il numero più piccolo"),
    (r"p_2=p\,(1-d_1)(1-d_2)","due controlli diversi si moltiplicano, ma solo se sono **indipendenti**: il secondo non deve saltare le stesse cose del primo")],
   "Mettiamo che tu sbagli una riga su cinquanta, il 2%, e che le righe siano sette.\n#almeno un errore|1 − (1 − 2%)^7|13,2%\nÈ più di un ordine su otto. Mettiamo che rileggendo ne trovi l'80%.\n#resta, per riga|2% × (1 − 80%)|0,4%\n#almeno un errore|1 − (1 − 0,4%)^7|2,8%\nMeno di uno su trenta. Poi rifai a mano il totale: è un'altra strada, e mettiamo che trovi l'80% di quello che resta.\n#resta, per riga|0,4% × (1 − 80%)|0,08%\n#almeno un errore|1 − (1 − 0,08%)^7|0,6%\nCon due controlli gli ordini sbagliati passano da più di uno su otto a meno di uno su cento.",
   "Se rileggi due volte allo stesso modo, il secondo controllo non è indipendente: l'occhio salta due volte la stessa riga, perché vede quello che voleva scrivere. Per questo conviene cambiare strada: il codice contro il documento, il totale rifatto a mano."),
  quandono("Quando i controlli non bastano","Un avviso sullo schermo aiuta solo se qualcuno lo legge.",
   [("Londra, 2 maggio 2022","Un operatore di una grande banca provò con un ordine solo a vendere azioni per 58 milioni di dollari, ma sbagliò casella e ne caricò 444 miliardi. Il programma mostrò più di settecento avvisi in una finestra sola: si vedevano solo le prime righe. Una parte fu bloccata. Partirono comunque azioni per quasi un miliardo e mezzo."),
    ("Che cosa è costato","Nel 2024 due autorità britanniche hanno dato alla banca due multe, in tutto più di sessanta milioni di sterline. Secondo loro i controlli non erano abbastanza buoni. Non si è trattato solo di una persona distratta."),
    ("Rileggere quello che hai scritto tu","Daneman e Stainton, nel 1993, videro che chi rilegge un testo proprio trova circa un quinto di errori in meno rispetto a un testo di altri che già conosce. Dopo due settimane la differenza spariva. I gruppi erano piccoli, e nel 2022 Burgoyne e altri non l'hanno ritrovata."),
    ("Le liste di controllo","Urbach e altri, nel 2014, hanno guardato un centinaio di ospedali dell'Ontario, in Canada, prima e dopo la lista obbligatoria in sala operatoria. Non trovarono un calo chiaro delle morti. Una spiegazione possibile: spuntare una riga non è leggerla.")],
   "È ancora discusso quanto aiutino le liste. Nello studio di Burgoyne però una cosa contava: chi si prendeva più tempo per rileggere trovava più errori."),
  spiega(("Che cos'è il riepilogo dell'ordine?",["la pagina con tutto quello che stai per mandare","l'ultimo momento in cui correggere è gratis"]),
   ("Perché la banca non ferma tutti gli errori?",["controlla se hai i soldi, o le quote","non sa che cosa volevi comprare"]),
   ("Quando rileggere non basta?",["quando rileggi di fretta quello che hai appena scritto","quando non hai accanto il foglio con quello che volevi"]),
   ("Un foglio ha 5 righe, e ne sbagli in media il 3%. Con che probabilità c'è almeno un errore?",r"1-(1-0{,}03)^5","14,1%","Prima la probabilità che siano tutte giuste, poi il resto.\n#tutte giuste|(1 − 3%)^5|85,9%\n#almeno un errore|1 − 85,9%|14,1%"))],
 adesso="Sette righe, una alla volta. E il totale lo rifaccio io.",scena=[['lente','sette righe'],['tastoConferma','confermi?',1]],serve="Pi1.4.2",
 vero="Apri le note del telefono, dove tieni la lista da guardare prima di comprare, e aggiungi: «**L'ordine, sette righe.** Compra o vendi · nome e codice · Borsa e moneta · quante quote · prezzo massimo · fino a quando · totale con la commissione.» Sta tutta in uno schermo: rileggila prima di ogni «Conferma».",
 fonti=[DURATA,FCA,BOE,DANE,BURG,URBA])
