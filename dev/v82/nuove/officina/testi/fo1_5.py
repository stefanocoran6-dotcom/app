"""Fo1, capitolo 5, «Come lo scelgo?». La sala delle etichette.
Che cosa invecchia: i tassi americani ed europei di dicembre 2026 (nella 1, «A fondo»), il documento con le informazioni chiave (nella 2: il Parlamento europeo ha approvato un testo nuovo il 12 novembre 2026, ma non è ancora legge),
il 26% sui guadagni (nella 3, ogni gennaio). I fondi con i nomi di alberi e di erbe, Bianca e tutti i loro numeri sono inventati. Il fondo Quercia è quello di Nora: oscilla del 15%."""
from scrivi import *
BCE24=("Banca centrale europea, cambi di riferimento del 31 dicembre 2024: 1 € = 1,0389 $","https://ecb.europa.eu/stats/exchange/eurofxref/shared/pdf/2024/12/20241231.pdf")
BCE25=("Banca centrale europea, cambi di riferimento del 31 dicembre 2025: 1 € = 1,1750 $","https://www.ecb.europa.eu/stats/exchange/eurofxref/shared/pdf/2025/12/20251231.pdf")
SP25=("S&P Dow Jones Indices, le azioni americane nel dicembre 2025 (solo i prezzi: +16,39%)","https://www.spglobal.com/spdji/en/documents/commentary/market-attributes-us-equities-202512.pdf")
KIP=("Kiplinger, la Borsa americana nel 2025: circa +17,9% con i dividendi","https://www.kiplinger.com/investing/stocks/how-the-stock-market-performed-in-the-first-year-of-trumps-second-term")
FED=("Federal Reserve, comunicato del 9 dicembre 2026: tasso tra il 4 e il 4,25%","https://www.federalreserve.gov/newsevents/pressreleases/monetary20261209a.htm")
BCE17=("Banca centrale europea, decisioni di politica monetaria, 17 dicembre 2026: tasso sui depositi al 2,75%","https://www.ecb.europa.eu/press/pr/date/2026/html/ecb.mp261217~97b834c192.it.html")
RTS=("Regolamento delegato (UE) 2017/653, testo in vigore dal 1° gennaio 2023, allegato II: i sette gradini","https://eur-lex.europa.eu/eli/reg_del/2017/653/2023-01-01")
D2261=("Direttiva (UE) 2021/2261: dal 1° gennaio 2023 il documento vale anche per i fondi","https://eur-lex.europa.eu/eli/dir/2021/2261/oj")
CONSOB=("Consob, i documenti da leggere prima dell'investimento","https://www.consob.it/web/investor-education/documenti-da-leggere-prima-dell-investimento")
VOTO=("Arthur Cox, il voto del Parlamento europeo del 12 novembre 2026 (in inglese)","https://www.arthurcox.com/insights/eu-retail-investment-strategy-parliament-rejects-directive-but-approves-priips-reforms/")
ART52=("Direttiva 2009/65/CE, articolo 52: il limite del 10% verso la banca dell'accordo (ESMA, Interactive Single Rulebook)","https://www.esma.europa.eu/publications-and-data/interactive-single-rulebook/ucits/article-52")
PRESTITO=("ESMA, verifica sui fondi e gli ETF, giugno 2023: quanto si trattiene chi presta i titoli","https://www.dirittobancario.it/wp-content/uploads/2023/06/ESMA42-111-7570-Follow-up-Peer-Review-on-Guidelines-on-ETFs-and-other-UCITS-issues.pdf")
SEDE=("Morningstar, le tasse sui dividendi americani e la sede del fondo (in inglese)","https://morningstar.co.uk/uk/news/171111/how-tax-can-impact-etf-returns.aspx")
SEDE2=("Monevator, gli effetti delle tasse sui dividendi negli ETF (in inglese)","https://monevator.com/etfs-and-the-peculiar-effects-of-withholding-tax/")
SCARTO=("Morningstar, la differenza tra «tracking difference» e «tracking error» (in inglese)","https://www.morningstar.com/business/insights/blog/etf-tracking-difference-error")
VENTISEI=("Agenzia delle Entrate, circolare 19/E del 27 giugno 2014: il 26% sui guadagni dei fondi","https://def.finanze.it/DocTribFrontend/getContent.do?id=%7BB9F7D219-734D-4F78-A8DD-16614ECC4890%7D")

# ------------------------------------------------------------------ 1. la moneta che sta dentro
ck(100*1.1*.9,99); ck(100*1.1*1.1,121); ck(100*1.0389*1.179/1.1750,104.24); ck(1000*1.25*.8,1000); ck(200*.95*1.12,212.8); ck(1000*1.08*1.06-(1000*1.08-10),74.8); ck(500*1.2*.95,570); ck(1.15*.92-1,.058,.0001); ck((.16**2+.08**2+2*.2*.16*.08)**.5,.1927,.0001); ck((.05**2+.08**2)**.5,.0943,.0001); ck(.9*1.15-1,.035,.0001)
L('Fo1',5,1,
 scommetti("Un fondo compra azioni americane, cioè pezzi di aziende che a New York si pagano in dollari. Tu lo compri in euro, e ci metti 100 €. In un anno le azioni salgono del 10%. Il dollaro invece perde il 10%: con ogni dollaro compri il 10% di euro in meno.","Quanti euro trovi?",
  ["110 €: l'ho comprato in euro","100 €: sono in pari","99 €: ho perso qualcosa"],2,"99 €. Le azioni sono salite, ma dentro il fondo ci sono dollari, e ogni dollaro vale meno euro.",esito="Ne trovi"),
 guarda(barre([["Oggi metti",[[100,'n',"100 €"]],"100 €"],["Dopo un anno, in dollari",[[100,'n',"100 $"],[10,'g',"+10"]],"110 $"],["In euro, se il dollaro scende",[[99,'a',"99 €"],[11,'c',"−11"]],"99 €"],["In euro, se il dollaro sale",[[110,'a',"110 €"],[11,'m',"+11"]],"121 €"]],max=121,leg=[['g',"le azioni"],['c',"il dollaro toglie"],['m',"il dollaro aggiunge"]]),None,None),
 fai('leva',"Hai messo 1.000 € in un fondo di azioni americane. All'inizio 1 $ costa 1 €. In un anno le azioni salgono del 25%: nel fondo hai 1.250 $. Di quanto deve scendere il dollaro per cancellare tutto il guadagno?","Sposta il dollaro finché ti ritrovi con 1.000 €","",ob="hai di nuovo 1.000 €",
  leva=dict(nome="Il dollaro cambia del",min=-40,max=10,step=5,da=0,u='+p',calc=dict(d="1+x/100",v="1250*d"),
   val=[["Un dollaro vale","d","e2"],["I tuoi soldi","v","e0"]],ok="abs(v-1000)<1",a=-20,
   fig=barre([["Hai messo",[[1000,'n']],"1.000 €"],["Nel fondo, in dollari",[[1000,'n'],[250,'g']],"1.250 $"],["In euro",[["v",'a']],"{v|e0}"]],max=1375,leg=[['g',"il guadagno delle azioni"],['a',"quanti euro valgono"]]))),
 domanda("Un fondo compra azioni giapponesi. Nella scheda c'è scritto «valuta di negoziazione: euro», cioè lo paghi in euro. Quest'anno le azioni hanno perso il 5% in yen, la moneta del Giappone. Ogni yen però vale il 12% di euro in più. Avevi messo 200 €. Quanto hai, senza costi e tasse?",
  [("212,80 €",1),("190 €","-"),("214 €","-")],"-","-"),
 nome("Rischio di cambio","-",
  [("con i numeri",r"\A{99}=\B{100}\times\C{1{,}10}\times\D{0{,}90}"),("con le lettere",r"\A{V}=\B{S}\,\C{(1+r)}\,\D{(1+c)}")],
  [("V","quanti euro trovi alla fine"),("S","quanti euro hai messo"),("r","quanto rendono le azioni nella loro moneta: +10%, quindi 1 + r fa 1,10"),("c","quanto cambia il valore di quella moneta in euro: −10%, quindi 1 + c fa 0,90")],conto="Ne trovi",
  esame=[("rischio di cambio: il guadagno o la perdita che arriva dalla moneta, non da quello che hai comprato","currency risk"),("rendimento in valuta locale: quanto rendono le azioni nella loro moneta","local currency return"),("copertura del cambio: l'accordo che toglie quasi tutto l'effetto della moneta","currency hedging"),("classe coperta: la versione del fondo che ha la copertura","hedged share class")]),
 piana=d3("Metti 50 € in un fondo di azioni americane, comprato in euro. Dopo un anno le azioni valgono uguale, in dollari. Ogni dollaro però vale il 20% di euro in meno. Quanto hai?",[("40 €",1),("50 €","-"),("60 €","-")],"-","-"),
 tosta=d3("Lo stesso fondo di azioni americane esiste in due versioni, e tutte e due si pagano in euro. Una ha la **copertura del cambio**: toglie l'effetto del dollaro, e in un anno costa l'1% di quello che hai messo. Le azioni salgono dell'8%, il dollaro del 6%. Metti 1.000 €. Quale versione rende di più, e di quanto?",
  [("Quella senza copertura, di 74,80 €",1),("Quella con la copertura, di 10 €","-"),("Rendono uguale: hanno le stesse aziende","-")],"-","-"),
 fondo=[perche("Come si mettono insieme azioni e moneta?",["r è quanto rendono le azioni nella loro moneta, c quanto cambia in euro il valore di quella moneta","i due movimenti sono dello stesso periodo","il fondo non ha copertura. Costi e tasse sono fuori dal conto"],
   [(r"V_1=V_0\,(1+r)(1+c)","\\(V_0\\) sono gli euro che metti, \\(V_1\\) quelli che trovi. Prima crescono i dollari, poi cambia quanto vale ogni dollaro"),
    (r"R=(1+r)(1+c)-1","R è quanto rende in euro: dividi per \\(V_0\\) e togli l'1 da cui sei partito"),
    (r"R=r+c+r\,c","fai la moltiplicazione. L'ultimo pezzo, r per c, è la moneta che agisce anche sul guadagno. Con r = 10% e c = −10% vale −1%"),
    (r"\sigma_R^2\approx\sigma_r^2+\sigma_c^2+2\rho\,\sigma_r\sigma_c","\\(\\sigma\\) è quanto oscilla ogni pezzo. \\(\\rho\\) è la **correlazione**: quanto azioni e moneta si muovono insieme, da −1 a 1. Il pezzo r per c è piccolo, e qui si lascia fuori")],
   "Mettiamo che le azioni rendano il 15% e che il dollaro perda l'8%.\n#il rendimento in euro|1,15 × (1 − 8%) − 1|5,8%\n#la somma dei due|15% − 8%|7%\n#il pezzo in più, r per c|15% × (−8%)|−1,2%\n#la somma, con quel pezzo|7% − 1,2%|5,8%\nAdesso quanto oscilla. Mettiamo il 16% per le azioni, l'8% per la moneta e una correlazione di 0,2.\n#le azioni, al quadrato|0,16^2|0,0256\n#la moneta, al quadrato|0,08^2|0,0064\n#il pezzo in comune|2 × 0,2 × 0,16 × 0,08|0,00512\n#+la somma|somma|0,03712\n#la radice|0,03712^(1 ÷ 2)|19,3%\nLe due oscillazioni non si sommano.\n#sarebbe|16% + 8%|24%",
   "Se le azioni restano ferme, r è zero e il tuo rendimento è tutto della moneta. Se la correlazione è molto negativa, la moneta può perfino far oscillare meno il totale: tende a salire quando le azioni scendono."),
  quandono("Quando coprire, e quanto costa","La copertura di solito è un contratto di vendita a termine: il fondo si impegna oggi a vendere dollari tra un mese, a un prezzo già deciso.",
   [("Quanto costa coprire i dollari","Più o meno la differenza tra i tassi brevi delle due monete. Per esempio, a fine dicembre 2026 quello americano sta tra il 4 e il 4,25%, quello europeo al 2,75%.\n#il punto di mezzo americano|(4 + 4,25) ÷ 2|4,125\n#in un anno, circa, in percentuale|4,125 − 2,75|1,375\nCirca l'1,4% l'anno, più le spese del fondo. Se il tasso straniero è più basso del nostro, succede il contrario: la copertura fa guadagnare qualcosa."),
    ("Hai obbligazioni straniere","Le **obbligazioni** sono prestiti ad aziende e Stati, e di solito oscillano meno delle azioni. Allora la moneta può contare più di loro. Mettiamo che oscillino del 5% e la moneta dell'8%, ognuna per conto suo.\n#insieme|(5%^2 + 8%^2)^(1 ÷ 2)|9,4%\nÈ quasi il doppio di 5%. Per questo le obbligazioni si coprono spesso."),
    ("Tieni le azioni per molti anni","Le azioni oscillano già tanto, e la moneta aggiunge meno. Molti accettano il rischio di cambio per non pagare la copertura ogni anno."),
    ("Le azioni crollano a metà mese","Il fondo ha 100 $ di azioni e ha promesso di vendere 100 $. Le azioni scendono a 70 $, e il dollaro sale da 1 € a 1,10.\n#dollari promessi in più|100 − 70|30 $\n#ricomprarli costa in più|30 × (1,10 − 1)|3 €\nLa copertura è diventata troppo grande. Per questo si aggiorna spesso, di solito una volta al mese.")],
   "Su una scheda le monete possono essere tre. La **valuta di negoziazione** è quella con cui paghi. La **valuta base** è quella in cui il fondo tiene i conti. Le valute dei titoli sono quelle delle aziende che ha dentro. Il rischio di cambio viene solo dalle ultime."),
  spiega(("Che cos'è il rischio di cambio?",["il guadagno o la perdita che arriva dalla moneta, non da quello che hai comprato","non dipende dalla moneta con cui paghi il fondo"]),
   ("Perché +10% e −10% non fanno zero?",["il primo si calcola su 100, il secondo su 110","la moneta agisce anche sul guadagno"]),
   ("Quando la copertura non conviene?",["quando la moneta straniera sale","quando costa più del rischio che ti toglie"]),
   ("Un fondo senza copertura perde il 10% in dollari. Ogni dollaro vale il 15% di euro in più. Quanto rende in euro?",r"(1-0{,}10)(1+0{,}15)-1","3,5%","Le azioni scendono, e tu guadagni lo stesso.\n#quello che resta delle azioni|1 − 10%|0,90\n#un dollaro vale|1 + 15%|1,15\n#tutto insieme|0,90 × 1,15|1,035\n#il rendimento|1,035 − 1|3,5%"))],
 adesso="Non conta la moneta con cui pago. Conta quella che c'è dentro.",scena=[['aereo','+10% a New York'],['sportelloCambi','e in euro?',1]],serve="Ba2.7.2",
 vero="Hai un fondo? Nella sua scheda cerca la riga delle valute, e guarda quanto pesa il dollaro. Poi fai un conto. Se pesa il 65% e il dollaro perde il 10%, il fondo perde circa 65% × 10% = 6,5%, anche con le azioni ferme.",
 fonti=[BCE24,BCE25,SP25,KIP,FED,BCE17])

# ------------------------------------------------------------------ 2. i sette gradini
VEV=lambda s,T=1:1.96*s*T**.5+s*s*T/2
ck(10000*(1-math.exp(-VEV(.15))),2630.61); ck((3.842+2*VEV(.15))**.5-1.96,.15,.0002); ck(20/5,4); ck(10000*(1-math.exp(-VEV(.08))),1478.56); SU=[.5,5,12,20,30,80,100]; GIU=[0]+SU[:-1]; ck(sum(a-b for a,b in zip(SU,GIU)),100); assert all(a-b<c-d for a,b,c,d in zip(SU[:5],GIU[:5],SU[1:6],GIU[1:6]))
gr=lambda *q:[SU[i]-GIU[i] if i+1 in q else 0 for i in range(7)]
SCALA=fig('colonne',x=[str(i) for i in range(1,8)],s=[["","n",GIU],["","l",gr(1,3,5,6,7)],["","a",gr(2)],["","g",gr(4)]],et='p',leg=[['a',"rischio 2"],['g',"rischio 4"],['l',"gli altri"]],nota="La parte colorata è l'altezza vera di ogni gradino. Il 7 parte dall'80% e non ha un tetto: qui è tagliato a 100.",lab="I sette gradini del rischio: fino a 0,5, 5, 12, 20, 30, 80 per cento e oltre")
L('Fo1',5,2,
 stima("Ogni fondo ha un documento ufficiale con un numero di rischio, da 1 a 7. Con il 2, in un anno il prezzo di solito si muove al massimo del 5%, in su o in giù.","E con il 4, fino a quanto si muove di solito?",0,60,1,20,3,"%",
  "Fino al 20%: quattro volte tanto. I gradini di questa scala non sono alti uguali.",esito="Fino al",
  fig=fig('foglio',titolo="Il documento",schermo=["Fondo Quercia","4 su 7","il suo rischio"],righe=[["Compra","azioni"],["Tienilo","5 anni"]])),
 guarda(SCALA,None,None),
 fai('documento',"","","Un numero, una perdita, una spesa, una data. In tre pagine c'è quasi tutto quello che ti serve per dire sì o no.",
  parti=[
   dict(x="Il fondo Olmo è inventato, le righe sono come quelle vere. Le cifre in euro partono da 10.000 € investiti.",meta="Trova le quattro righe che ti dicono: quanto si muove, quanto puoi perdere, quanto paghi, per quanto tenerlo",fatto="Nel peggiore dei quattro casi perdi 7.100 €. Non è un limite: può andare anche peggio.\n#la perdita|10.000 − 2.900|7.100 €",
    indizi=dict(titolo="Informazioni chiave · Fondo Olmo",righe=[
     ["Pag. 1 · Chi lo gestisce","Olmo Fondi",0,"Dice chi decide. Non dice quanto rischi."],
     ["Pag. 1 · Indicatore di rischio","5 su 7",1,"Il prezzo si muove, di solito, tra il 20 e il 30% l'anno."],
     ["Pag. 1 · Periodo consigliato","7 anni",1,"Se ti servono prima, il numero del rischio non basta più."],
     ["Pag. 2 · Stress, se esci dopo 1 anno","2.900 €",1,"È lo scenario peggiore dei quattro."],
     ["Pag. 2 · Moderato, dopo 7 anni","15.100 €",0,"È una stima a metà strada. Può andare meglio o molto peggio."],
     ["Pag. 2 · Favorevole, dopo 7 anni","21.400 €",0,"È lo scenario bello. Si guarda per ultimo."],
     ["Pag. 2 · Costi totali, dopo 7 anni","1.020 €",1,"Li paghi comunque, anche se il fondo scende."],
     ["Pag. 3 · Reclami","per email",0,"Utile dopo, non per scegliere."]])),
   dict(x="Il 3 va dal 5 al 12% l'anno. Il 4 va dal 12 al 20. Il 5 va dal 20 al 30. Il 6 va dal 30 all'80.",meta="Quanto si muove ogni fondo in un anno? Mettilo sul suo gradino",fatto="Il 6 tiene insieme fondi molto diversi.",
    secchi=["Rischio 3","Rischio 4","Rischio 6"],scene=[["Fondo Acero, 10%",0,"Più di 5 e meno di 12."],["Fondo Pino, 19%",1,"Più di 12 e meno di 20."],["Fondo Betulla, 35%",2,"Più di 30 e meno di 80."],["Fondo Larice, 13%",1,"Appena sopra il 12: è già un 4."],["Fondo Cedro, 72%",2,"Si muove più del doppio di Betulla, ma il numero è lo stesso."]])]),
 domanda("Hai 10.000 €. Tra un anno te ne servono 9.000 per rifare il bagno. In banca ti propongono il fondo Abete: «È rischio 3 su 7, meno della metà della scala». Questa è la sua pagina. Che cosa rispondi?",
  [("No: tra un anno potrei averne 8.500",1),("Sì: 3 su 7 è poco rischio","-"),("Sì: di solito arrivo a 12.100 €","-")],"-","-",
  fig=fig('foglio',titolo="Fondo Abete",schermo=["su 10.000 €","3 su 7","rischio"],righe=[["Periodo consigliato","5 anni"],["Stress, dopo 1 anno","6.400 €"],["Sfavorevole, dopo 1 anno","8.500 €"],["Moderato, dopo 5 anni","12.100 €"],["Costi totali, dopo 5 anni","650 €"]])),
 nome("Indicatore di rischio","-",
  [("il fondo di Nora",r"12\%\le\A{15\%}<20\%\ \Rightarrow\ \B{4}"),("dal 2 al 4",r"\C{n}=\dfrac{20\%}{5\%}=4")],
  [(r"15\%","quanto oscilla in un anno il fondo di Nora"),("4","il suo gradino, da 1 a 7"),("n","quante volte il limite del rischio 4 è più grande di quello del rischio 2")],conto="Fino al",
  fig=fig('tabella',tit="I sette gradini",righe=[["Rischio","Oscilla in un anno"],["1","meno dello 0,5%"],["2","da 0,5 a 5%"],["3","da 5 a 12%"],["4","da 12 a 20%"],["5","da 20 a 30%"],["6","da 30 a 80%"],["7","80% e oltre"]]),
  esame=[("indicatore sintetico di rischio, ISR: il numero da 1 a 7","summary risk indicator, SRI"),("volatilità: quanto oscilla il prezzo in un anno","volatility"),("documento contenente le informazioni chiave","key information document, KID"),("periodo di detenzione raccomandato: per quanto tenerlo","recommended holding period")],
  regole=dict(anno=2026,x=["Il documento con le informazioni chiave c'è per i fondi, gli ETF, i certificati, i derivati e le polizze di investimento. Ha al massimo tre pagine, con le stesse domande nello stesso ordine. Per i fondi venduti ai risparmiatori vale dal 1° gennaio 2023: prima ce n'era un altro.",
    "Te lo devono dare prima che tu compri. Gli scenari di solito partono da 10.000 €. Sono stime, non promesse.",
    "Il 12 novembre 2026 il Parlamento europeo ha approvato un testo che cambia questo documento. Manca ancora il sì dei governi: per ora vale quello di oggi."],fonti=[CONSOB,D2261,RTS,VOTO])),
 piana=d3("Nel documento dei fondi il rischio 2 arriva a un'oscillazione del 5% l'anno, il 3 al 12%, il 4 al 20%. Un fondo oscilla dell'8%. Che numero ha?",[("3",1),("2","-"),("4","-")],"-","-"),
 tosta=d3("Due fondi hanno tutti e due rischio 4. Il primo oscilla del 12% l'anno, il secondo di quasi il 20%. In un anno brutto la perdita può arrivare al doppio dell'oscillazione. Metti 5.000 €. Di quanto può essere diversa la perdita?",
  [("Di circa 800 €",1),("Di niente: il numero è lo stesso","-"),("Di circa 400 €","-")],"-","-"),
 fondo=[perche("Come si passa dall'oscillazione al numero?",["il prezzo si muove a caso, e i suoi movimenti seguono la **curva a campana**: quelli piccoli sono comuni, quelli grandi rari","\\(\\sigma\\) è la **volatilità**, cioè quanto oscilla il fondo in un anno. T sono gli anni in cui lo tieni","in media il fondo non guadagna e non perde: il conto guarda solo quanto si muove"],
   [(r"V_T=V_0\,e^{\sigma\sqrt T\,z-\sigma^2T/2}","\\(V_0\\) è quello che metti, \\(V_T\\) quello che trovi. z è un numero preso a caso dalla curva a campana: di solito sta tra −1 e 1"),
    (r"z=-1{,}96","solo 2,5 volte su 100 il caso dà un numero ancora più basso. È una volta su quaranta"),
    (r"x=-1{,}96\,\sigma\sqrt T-\dfrac{\sigma^2T}{2}","metti quel numero nella prima riga. x è l'esponente: dice quanto resta nell'anno brutto. Nel regolamento si chiama **valore a rischio**, in inglese «value at risk»"),
    (r"\sigma=\dfrac{\sqrt{3{,}842-2x}-1{,}96}{\sqrt T}","giri la formula: è un'equazione di secondo grado in \\(\\sigma\\), e 3,842 è 1,96 al quadrato. Il regolamento parte da x, misurato sui prezzi veri, trova \\(\\sigma\\) e guarda su che gradino cade")],
   "Prova con 1,96, il numero della seconda riga. Il fondo di Nora oscilla del 15%, lo tiene un anno, con 10.000 €.\n#l'esponente|−1,96 × 0,15 − 0,15^2 ÷ 2|−0,30525\n#quello che resta|10.000 × e^(−0,30525)|7.369 €\n#la perdita|10.000 − 7.369|2.631 €\nIn un anno su quaranta, circa, perde ancora di più. Nella lezione erano 3.000 €: due volte il 15%, un conto a mente. Adesso torna indietro, dall'esponente al gradino.\n#1,96 al quadrato|1,96^2|3,842\n#dentro la radice|3,842 + 2 × 0,30525|4,4525\n#l'oscillazione|4,4525^(1 ÷ 2) − 1,96|15%\nQuindi rischio 4.",
   "Se \\(\\sigma\\) è zero la perdita è zero, e il gradino è 1. Il conto a mente, il doppio dell'oscillazione, va bene solo per numeri piccoli. Prova con il 60%.\n#il doppio|60% × 2|120%\nMa più di tutto non si perde: la formula dà il 74%.\n#la perdita|1 − e^(−1,96 × 0,60 − 0,60^2 ÷ 2)|74%\nNei mercati veri i crolli capitano più spesso di quanto dice la curva a campana. Per questo il regolamento corregge il conto con i prezzi visti davvero."),
  quandono("Che cosa il numero non dice","Dice soprattutto quanto oscilla il prezzo. Il resto va cercato altrove nel documento.",
   [("Il documento è in un'altra moneta","Se il fondo ti paga in dollari, il rischio di cambio non è dentro il numero. Il documento lo scrive in una frase a parte."),
    ("Esci prima del periodo consigliato","Il numero vale se lo tieni per gli anni scritti lì. Se vendi prima puoi perdere di più, e i costi di ingresso si dividono su meno anni. Mettiamo 200 € per entrare.\n#se lo tieni cinque anni|200 ÷ 5|40 € l'anno\n#se lo tieni uno|200 ÷ 1|200 € l'anno"),
    ("Vendere è difficile","Un fondo che compra case può sembrare calmo solo perché il suo prezzo si aggiorna di rado. E può farti aspettare mesi per ridarti i soldi."),
    ("Gli ultimi anni sono stati tranquilli","Il conto guarda i prezzi del passato. Dopo un periodo calmo il numero può essere basso, e salire proprio dopo un crollo."),
    ("Chi ti deve pagare può non farlo","Per un certificato o una polizza conta anche la salute di chi l'ha emessa. Se è debole, il numero finale sale anche quando il prezzo si muove poco.")],
   "I quattro scenari di pagina 2 hanno origini diverse. Sfavorevole, moderato e favorevole vengono da almeno dieci anni di prezzi, del fondo o di un indice che gli somiglia: il periodo peggiore, quello a metà e il migliore. Lo stress immagina mercati ancora più agitati. Domani può andare peggio di tutti e quattro."),
  spiega(("Che cosa dice il numero da 1 a 7?",["quanto oscilla di solito il prezzo, se tieni il fondo per gli anni consigliati","ogni gradino ha un minimo e un massimo"]),
   ("Perché 4 non è il doppio di 2?",["i gradini non sono alti uguali","il 2 arriva al 5%, il 4 al 20%"]),
   ("Quando il numero ti inganna?",["quando ti servono i soldi prima","quando il passato è stato più calmo del futuro"]),
   ("Un fondo oscilla dell'8% l'anno. In un anno brutto, di quelli che capitano una volta su quaranta, quanto perdi su 10.000 €?",r"10.000\left(1-e^{-1{,}96\times0{,}08-0{,}08^2/2}\right)","1.479 €","Prova con 1,96, come sopra: prima l'esponente, poi quello che resta.\n#l'esponente|−1,96 × 0,08 − 0,08^2 ÷ 2|−0,16\n#quello che resta|10.000 × e^(−0,16)|8.521 €\n#la perdita|10.000 − 8.521|1.479 €\nA mente bastava il doppio dell'8%.\n#a mente|10.000 × 8% × 2|1.600 €"))],
 adesso="4 su 7 non è il doppio di 2: è quattro volte tanto.",scena=[['tachimetro','rischio 4'],['scala','quanto è alta?',1]],serve="Ba2.2.4",
 vero="Cerca su internet il nome di un fondo che conosci, più la parola KID. A pagina 1 guarda il numero da 1 a 7. A pagina 2 guarda la riga dello stress a un anno. Se dice 6.000 €, vuol dire che in quello scenario di 10.000 € ne perdi 10.000 − 6.000 = 4.000.",
 fonti=[RTS,D2261,CONSOB,VOTO,("Il documento di un fondo vero depositato a Borsa Italiana, per vedere com'è fatto","https://www.borsaitaliana.it/CAETF/2025-98121-KID-9526c6e1-ea9f-45ac-8a4d-68daa059f739.pdf"),("BNL, un documento che spiega da dove vengono gli scenari","https://bnl.it/content/dam/rsc/kid-priips/FR0013425931_KID.pdf")])

# ------------------------------------------------------------------ 3. sette righe di una scheda
ck(10000*1.059**10,17740.24); ck(10000*1.0575**10,17490.56); ck(10000*(1.059**10-1.0575**10),249.68); ck(249.68*.74,184.76); ck(20000*(.0382-.0370),24); ck(5000*.0031,15.5); ck(10*.0015*1.06**9*10000,253.42); ck(1.3*.75,.975); ck(1.1*1.02,1.122)
L('Fo1',5,3,
 stima("Due fondi copiano lo stesso elenco di aziende, e quell'elenco sale del 6% ogni anno. Il primo fondo resta indietro di 0,10 punti l'anno, cioè fa 5,90%. Il secondo di 0,25 punti: fa 5,75%. Metti 10.000 € in ciascuno.","Dopo dieci anni, quanti euro in più ha il primo?",0,1000,10,250,60,"€",
  "Circa 250 €. Le aziende dentro sono le stesse. Cambia solo quanto bene il fondo copia l'elenco.",esito="Ne ha"),
 guarda(fig('tabella',righe=[["La scheda","Salvia","Timo"],["1 · Che cosa copia","mondo","mondo"],["2 · Costo annuo","0,20%","0,20%"],["3 · Resta indietro","0,10%","0,25%"],["4 · Copre il cambio","no","no"],["5 · Dividendi","li tiene","li tiene"],["6 · Come copia","compra","compra"],["7 · Quanto è grande","2 miliardi","60 milioni"],["Dopo 10 anni","17.740 €","17.491 €"]]),None,None),
 fai('scelta',"Bianca, inventata, ha 5.000 € che per quindici anni non le servono. Vuole azioni di tutto il mondo, e un forte calo lo reggerebbe. I dividendi, cioè i soldi che le aziende danno ai soci, ora non le servono. Lo scarto è in punti l'anno.","Leggi le cinque schede e scegli quella per Bianca","",
  scelte=dict(opz=[["Menta","Azioni del mondo. Costo 0,12%, scarto 0,45. Tiene i dividendi","Ha il costo più basso, ma copia male: ogni anno resta indietro di 0,45 punti. Alloro, che ha lo stesso elenco, di 0,14.\n#in un anno, su 5.000 €|5.000 × (0,45% − 0,14%)|15,50 €\nIl costo scritto non basta: guarda lo scarto.",0],
    ["Rosmarino","Azioni del mondo scelte da persone. Costo 1,60%. L'anno scorso ha battuto l'indice","Un anno buono può essere fortuna. Il costo invece torna ogni anno.\n#con Rosmarino|5.000 × 1,60%|80 €\n#con Alloro|5.000 × 0,20%|10 €",0],
    ["Basilico","Tecnologia americana. Costo 0,30%. L'anno scorso +31%","È un altro elenco: un solo mestiere, in un solo Paese. Bianca vuole tutto il mondo. E il +31% è già passato: a lei non arriva.",0],
    ["Origano","Azioni del mondo. Costo 0,20%, scarto 0,14. Versa i dividendi","È quasi giusto. Ma le versa soldi che non le servono, e su ogni versamento paga subito il 26%. Mettiamo che arrivi il 2% l'anno.\n#i dividendi|5.000 × 2%|100 €\n#le tasse, subito|100 × 26%|26 €\nAlloro li tiene dentro, e lei paga solo quando vende.",0],
    ["Alloro","Azioni del mondo. Costo 0,20%, scarto 0,14. Tiene i dividendi","L'elenco è quello che vuole, copia bene, e reinveste i dividendi da solo. Non promette niente: se le azioni del mondo scendono, scende anche lui.",1]],
   difendi=d3("Un amico protesta: «Basilico ha reso il 31%, Alloro solo il 9%. Le fai perdere soldi!» Che cosa gli rispondi?",[("Sono due elenchi diversi",1),("Quest'anno Basilico scenderà","Non lo puoi sapere. Nemmeno che continuerà a salire."),("Basilico costa di più","È vero, ma la differenza è piccola.\n#in un anno, su 5.000 €|5.000 × (0,30% − 0,20%)|5 €\nIl motivo vero è un altro: dentro ci sono altre aziende.")],"Il risultato di un anno dice quale elenco è salito. Non dice quale fondo è fatto meglio."))),
 domanda("Un **indice** è un elenco di titoli già fatto. Due fondi copiano lo stesso, che quest'anno ha reso il 4%. Il fondo Issopo costa lo 0,10% e ha reso il 3,70%. Il fondo Maggiorana costa lo 0,15% e ha reso il 3,82%. Hai 20.000 €. Quest'anno, quale ti avrebbe dato di più?",
  [("Maggiorana: 24 € in più",1),("Issopo: 10 € in più","-"),("Uguale: copiano lo stesso indice","-")],"-","-"),
 nome("Scarto dall'indice","-",
  [("Salvia, in un anno",r"\A{0{,}10}=\B{6}-\C{5{,}90}"),("Timo, in un anno",r"\A{0{,}25}=\B{6}-\C{5{,}75}"),("con le lettere",r"\A{s}=\B{i}-\C{f}")],
  [("s","lo scarto, in punti percentuali: di quanto il fondo resta indietro in un anno"),("i","quanto ha reso l'indice"),("f","quanto ha reso il fondo, tolti i suoi costi")],conto="Ne ha",
  esame=[("scarto dall'indice: quanto resta indietro il fondo in un anno","tracking difference"),("quanto quello scarto cambia da un periodo all'altro","tracking error"),("replica fisica e replica sintetica: compra i titoli, oppure fa un accordo con una banca","physical and synthetic replication"),("prestito dei titoli: il fondo li presta e incassa un compenso","securities lending")]),
 piana=d3("L'indice, cioè l'elenco che il fondo copia, sale del 5% in un anno. Il fondo fa 4,8%. Tu hai 1.000 €. Quanti euro in meno hai, rispetto all'indice?",[("2 €",1),("48 €","-"),("20 €","-")],"-","-"),
 tosta=d3("Un fondo ha **replica sintetica**: non compra le azioni dell'elenco, ma fa un accordo con una banca, che gli paga quanto rende l'elenco. La legge europea dice che con una banca il fondo può rischiare al massimo il 10% di quello che vale. La banca fallisce, e il fondo era proprio al limite. Tu hai 5.000 €. Quanto perdi al massimo per questo?",
  [("500 €",1),("5.000 €","-"),("Niente: la legge lo vieta","-")],"-","-"),
 fondo=[perche("Quanto vale un piccolo scarto, dopo n anni?",["l'indice rende i ogni anno, sempre uguale","i due fondi restano indietro di \\(d_1\\) e \\(d_2\\) ogni anno","metti una cifra sola C all'inizio. Tasse e commissioni sono fuori dal conto"],
   [(r"V_1=C\,(1+i-d_1)^n","il primo fondo: ogni anno rende l'indice meno il suo scarto"),
    (r"V_2=C\,(1+i-d_2)^n","il secondo, con il suo"),
    (r"(1+i-d)^n\approx(1+i)^n-n\,d\,(1+i)^{n-1}","se d è piccolo, togliere d una volta l'anno per n anni vuol dire togliere n volte d, e ognuna perde anche gli anni di crescita che restano"),
    (r"V_1-V_2\approx C\,n\,(d_2-d_1)\,(1+i)^{n-1}","fai la differenza: resta solo la distanza tra i due scarti")],
   "10.000 € per dieci anni, indice al 6%, scarti di 0,10 e 0,25 punti.\n#la distanza tra gli scarti|0,25% − 0,10%|0,15%\n#nove anni di crescita|1,06^9|1,6895\n#la differenza, con la formula|10.000 × 10 × 0,15% × 1,6895|253 €\n#con il conto preciso|10.000 × (1,059^10 − 1,0575^10)|250 €\nSono quasi uguali.",
   "Se i due scarti sono uguali, la differenza è zero. Se l'indice non rende niente, resta solo C per n per la distanza tra gli scarti: il piccolo svantaggio si somma, senza crescere."),
  quandono("Da dove viene lo scarto","Il costo annuo è il pezzo più grande. Non è l'unico.",
   [("Dove ha sede il fondo","Per esempio, gli Stati Uniti di solito trattengono il 30% dei dividendi che vanno all'estero, e il 15% se vanno a un fondo irlandese. Mettiamo che le azioni diano l'1,2% l'anno di dividendi.\n#la differenza di tassa|30% − 15%|15%\n#in un anno|1,2% × 15%|0,18%\nÈ quasi quanto il costo annuo."),
    ("Il fondo presta i suoi titoli","Li presta per qualche giorno e incassa un compenso, che riduce lo scarto. In cambio c'è un rischio: chi li ha presi può non ridarli, e per questo lascia una garanzia. Per esempio, nel 2023 l'ESMA, l'autorità europea dei mercati, ha trovato società che si tenevano tra il 10 e il 50% di quel compenso."),
    ("Copia con un accordo","È la replica sintetica. Può avere uno scarto più piccolo, ma dipende da una banca: per legge il rischio verso di lei è al massimo il 10% del fondo."),
    ("Il fondo batte il suo indice","Può succedere, anche per qualche anno. Per esempio, l'indice della scheda può togliere il 30% dei dividendi americani, mentre il fondo ne paga il 15%. Non è bravura.")],
   "Uno scarto di un anno solo può essere un caso: guardane almeno tre o cinque. E guarda anche quanto cambia da un anno all'altro. Per esempio, un fondo che resta indietro sempre di 0,20 punti è più facile da prevedere di uno che fa 0, poi 0,40."),
  spiega(("Che cos'è lo scarto dall'indice?",["di quanto il fondo resta indietro, o avanti, rispetto al suo indice in un anno","è il risultato di costi, tasse e modo di copiare"]),
   ("Perché guardarlo, se c'è già il costo annuo?",["il costo è solo una parte di quello che perdi","due fondi con lo stesso costo possono copiare in modo diverso"]),
   ("Quando il rendimento dell'anno scorso non aiuta a scegliere?",["quando i due fondi copiano elenchi diversi","quando è un anno solo"]),
   ("L'indice rende il 5% l'anno. Un fondo resta indietro di 0,20 punti, un altro di 0,50. Metti 8.000 € per cinque anni. Quanto vale la differenza, più o meno?",r"8.000\times5\times0{,}003\times1{,}05^4","146 €","Usi la formula veloce.\n#la distanza tra gli scarti|0,50% − 0,20%|0,30%\n#quattro anni di crescita|1,05^4|1,2155\n#la differenza|8.000 × 5 × 0,30% × 1,2155|146 €"))],
 adesso="Prima guardo che cosa copia. Poi quanto bene lo copia.",scena=[['targhetta','la scheda'],['fotocopiatrice','due copie uguali?',1]],serve="Fo1.2.1",
 vero="Cerca il sito della società di un fondo che copia un indice. Nella pagina «rendimenti» il fondo e il suo indice stanno uno sotto l'altro. Fai la differenza, un anno alla volta. Se l'indice fa 8,2 e il fondo 8,0, lo scarto è 8,2 − 8,0 = 0,2 punti.",
 fonti=[SCARTO,VENTISEI,ART52,PRESTITO,SEDE,SEDE2])
ck(8000*5*.003*1.05**4,145.86); ck(8000*(1.048**5-1.045**5),143.93)

consegna('Fo1-5-2',"Trova le righe che contano, poi metti ogni fondo sul suo gradino")
racconto('Fo1',5,"Nella sala delle etichette ogni cassetto è un fondo, e i cassetti sono centinaia. Rally li cerca con la lente. Legge solo il nome, la moneta e il numero più grande, e pensa di sapere tutto.",
 ["capire se dentro un fondo comprato in euro c'è un'altra moneta","leggere il numero di rischio da 1 a 7 e tradurlo in euro","scegliere tra due fondi che copiano lo stesso elenco"])
