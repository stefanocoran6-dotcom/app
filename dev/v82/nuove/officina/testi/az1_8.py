"""Az1, capitolo 8, «Come misuro com'è andata?». La torre dei cronometristi: un tempo da solo non dice niente, serve quello degli altri.
Siamo nell'anno 1 di Velonda: azione da 12 a 12,10 €, dividendo 0,45 €, utile da 15 a 15,75 milioni.
Che cosa invecchia: i livelli del FTSE MIB (13 agosto 2025) e del DAX (marzo 2026) nella 1, i pesi dell'MSCI World (30 giugno 2026) nella 3.
Il resto sono fatti chiusi: il 2023 in Borsa, Tesla nel 2020, General Electric nel 2018, Berkshire Hathaway nel 1999 e 2000.
Ricontrollato il 24 dicembre 2026."""
from scrivi import *
MFTR=("Milano Finanza, il FTSE MIB con i dividendi dal 2000, 14 agosto 2025","https://www.milanofinanza.it/news/piazza-affari-in-realta-vale-oltre-il-doppio-del-2000-202508142031285803")
ETORO=("eToro, i 50.109 punti del 6 marzo 2000","https://www.etoro.com/it/news-and-analysis/market-insights/ftse-mib-50000-punti-record-storico-piazza-affari/")
FTSE=("FTSE Russell, le regole del FTSE MIB","https://www.lseg.com/content/dam/ftse-russell/en_us/documents/ground-rules/ftse-mib-index-italian-ground-rules.pdf")
STOXX=("STOXX, come si calcola il DAX","https://www.stoxx.com/document/Indices/Common/Indexguide/DAX_Equity_Index_Calculation_Guide.pdf")
LYNX=("Lynx, il DAX con e senza dividendi, 2026","https://www.lynxbroker.de/boerse/boerse-kurse/indizes/dax/")
SP2023=("S&P Dow Jones Indices, la Borsa americana nel dicembre 2023","https://spglobal.com/spdji/en/commentary/article/us-equities-market-attributes-december-2023")
EQUAL=("Marquette Associates, l'S&P 500 a pesi uguali nel 2023","https://www.marquetteassociates.com/case-of-bad-breadth/")
TESLA1=("S&P Dow Jones Indices, comunicato del 16 novembre 2020 su Tesla","https://press.spglobal.com/2020-11-16-Tesla-Set-to-Join-S-P-500")
TESLA0=("CNN, il 4 settembre 2020 entrano Etsy, Teradyne e Catalent, non Tesla","https://amp.cnn.com/cnn/2020/09/04/investing/tesla-sp-500-etsy")
TESLA2=("UPI, Tesla chiude a 695 dollari il 18 dicembre 2020","https://www.upi.com/Top_News/US/2020/12/18/Tesla-hit-record-high-on-last-day-of-trading-before-joining-SP-500/2081608325185/")
TESLA3=("ThinkAdvisor, i fondi comprano Tesla al prezzo più alto, 18 dicembre 2020","https://www.thinkadvisor.com/2020/12/18/hungry-index-funds-cram-tesla-into-sp-500-at-record-high/")
TESLA4=("Silicon Republic, il primo giorno di Tesla nell'S&P 500","https://siliconrepublic.com/?p=908710")
SAMMON=("R. Greenwood e M. Sammon, «The Disappearing Index Effect», Journal of Finance 80(2), 2025","https://papers.ssrn.com/abstract=4294297")
GE=("Fortune, General Electric esce dal Dow Jones, 19 giugno 2018","https://fortune.com/2018/06/19/ge-last-original-dow-industrial-stock-out-walgreens-in/")
APPLE=("S&P Dow Jones Indices, il Dow Jones cambia tre aziende, 24 agosto 2020","https://press.spglobal.com/2020-08-24-Salesforce-com-Amgen-and-Honeywell-International-Set-to-Join-Dow-Jones-Industrial-Average?asPDF=1")
FONDO23=("Amundi, scheda di un fondo che copia il FTSE MIB, 31 marzo 2024: i rendimenti anno per anno","https://www.amundietf.fr/pdfDocuments/download/26d12801-6a22-4f80-a29e-c89787c6fff8/MonthlyFactsheet_2880035_13179_FRA_ENG_ETF_INSTITUTIONNEL_20240331.pdf")
MF23=("Milano Finanza, il FTSE MIB chiude il 2023 a +28,03%","https://www.milanofinanza.it/news/milano-chiude-l-anno-in-crescita-202312291819228592")
BRK=("Inc., Berkshire Hathaway e l'indice nel 1999","https://www.inc.com/phil-rosen/berkshire-hathaway-warren-buffett-warning-sign-stock-market/91436294")
BRK2=("The Motley Fool, su Webull: Berkshire negli anni in cui l'indice è sceso","https://www.webull.com/news/15854703806669824")
MSCI=("MSCI, scheda dell'indice MSCI World, 30 giugno 2026","https://www.msci.com/documents/10199/178e6643-6ae6-47b9-82be-e1fc565ededb")

# ------------------------------------------------------------------ 1. prezzo e dividendi
ck(1000*1.04**25,2665.84,.01); ck(100*1.04**2,108.16); ck(700*1.05**8,1034.22); ck(700*1.05**7,984.97); ck(1.45*1.03**10-1,.9487,.0001); ck(111445/50850,2.19)
q_=100
for _ in range(25): q_+=q_*.40/10     # la stessa cosa, vissuta un anno alla volta
ck(q_*10,2665.84,.01)
ck(.9*.1-.1*.1,.08); ck(505/550-1,-.082,.0005); ck(26.3-13.9,12.4); ck((54600/50000)/(42000/40000)-1,.04)
L('Az1',8,1,
 stima("Un indice di Borsa segue i prezzi di tante azioni, cioè pezzi di aziende. Oggi segna 100, come 25 anni fa. Ogni anno, però, le aziende hanno pagato ai soci il 4% del prezzo. Tu avevi messo 1.000 €, e con quei soldi hai sempre comprato altre azioni.","Quanti euro hai oggi, senza contare tasse e costi?",0,5000,50,2666,670,"€",
  "2.666 €. L'indice guarda solo i prezzi, e i prezzi sono fermi. Ma le azioni che hai sono molte di più."),
 guarda(fig('linee',x=[0,25],y=[0,3000],s=[["","n","1000"],["","m","1000*1.04^x"]],punti=[["25",0,"1.000 €"],["25",1,"2.666 €"]],xl=[["0","25 anni fa"],["25","oggi"]],leg=[['n',"quello che dice l'indice"],['m','quello che hai tu']],lab="In 25 anni l'indice resta a 1.000 euro. Chi ricompra azioni con i dividendi arriva a 2.666"),None,None),
 fai('leva',"","","",
  leva=dict(comandi=[dict(id='d',nome="Con i dividendi",opz=[["li spendo",0],["compro azioni",1]],da=0),dict(id='n',nome="Quanti anni passano",min=1,max=20,step=1,da=2,u='anno|anni')],calc=dict(v="700*(1+0.05*d)^n"),
   val=[["Secondo i prezzi","700","e0"],["Le tue azioni valgono","v","e0"]],ok="d==1 & v>=1000 & n<=8",a=dict(d=1,n=8),
   fig=fig('colonne',n=["1","20"],s=[["","n","se(t<=n,700,0)"],["","m","se(t<=n,700*(1+0.05*d)^t-700,0)"]],max=1900,linea=[1000,"1.000 €: la partenza"],xl=[["1","1° anno"],["20","20°"]],leg=[['n','le azioni di partenza'],['m','quelle comprate con i dividendi']]))),
 domanda("Un fondo è una cassa comune che compra azioni. Chi lo vende dice: «In dieci anni abbiamo fatto +80%, l'indice +45%». Il fondo usa i dividendi per comprare altre azioni. L'indice conta solo i prezzi, e le sue aziende hanno pagato ogni anno il 3%. Chi ha reso di più?",
  [("L'indice: con i dividendi fa circa +95%",1),("Il fondo: 80% contro 45%","-"),("Il fondo: anche con i dividendi l'indice fa +75%","-")],"-","-"),
 nome("Prezzo e rendimento totale","-",
  [("i prezzi, da soli",r"\C{1}=\dfrac{10}{10}"),("con i dividendi",r"\A{2.666}=\B{1.000}\times\C{1}\times\D{1{,}04^{25}}"),("con le lettere",r"\A{V}=\B{C}\cdot\C{\dfrac{P_1}{P_0}}\cdot\D{(1+d)^n}")],
  [("V","quanto hai alla fine"),("C","quanto hai messo all'inizio"),(r"\frac{P_1}{P_0}","il prezzo di oggi diviso quello di allora"),("d","il dividendo di un anno, come parte del prezzo: qui il 4%"),("n","quante volte hai incassato il dividendo e comprato azioni")],conto="Oggi hai",
  esame=[("indice di prezzo","price return index"),("indice a rendimento totale","total return index"),("rendimento da dividendo: il dividendo diviso il prezzo","dividend yield"),("reinvestire i dividendi","dividend reinvestment")]),
 piana=d3("In un anno un indice che conta solo i prezzi sale del 5%. Le sue aziende hanno pagato ai soci un dividendo, cioè una parte dei guadagni: il 3% del prezzo di partenza. Quanto ha reso in tutto a chi aveva quelle azioni?",[("L'8%",1),("Il 5%","-"),("Il 2%","-")],"-","-"),
 tosta=d3("Il DAX, l'indice tedesco, conta già i dividendi. Il FTSE MIB, l'indice italiano del telegiornale, no. Mettiamo che in un anno il DAX salga del 9% e il FTSE MIB del 6%. Le aziende italiane hanno pagato il 4% del prezzo di partenza. Quali azioni hanno reso di più?",
  [("Le italiane: 10% contro 9%",1),("Le tedesche: 9% contro 6%","-"),("Le tedesche: 13% contro 10%","-")],"-","-"),
 fondo=[perche("Perché prezzi e dividendi si moltiplicano?",["ogni dividendo compra subito altre azioni, al prezzo che c'è dopo il pagamento","si possono comprare anche pezzi di azione","il dividendo è sempre la stessa parte d di quel prezzo","niente tasse e niente costi"],
   [(r"N_t=N_{t-1}\left(1+\dfrac{D_t}{P_t}\right)","l'anno prima avevi N azioni. Ognuna paga D, e con D al prezzo P compri D diviso P azioni"),(r"V_t=N_tP_t=N_{t-1}(P_t+D_t)","quanto hai: le azioni per il prezzo"),(r"\dfrac{V_t}{V_{t-1}}=\dfrac{P_t+D_t}{P_{t-1}}","dividi per quanto avevi l'anno prima: è il **rendimento totale** di un anno, più 1"),(r"V_n=V_0\cdot\dfrac{P_n}{P_0}\cdot(1+d)^n","metti in fila gli anni: i prezzi in mezzo si cancellano, i dividendi restano")],
   "Un'azione passa da 20 a 21 €, dopo aver pagato 1,05 €. Tu hai 1.000 €.\n#le tue azioni|1.000 ÷ 20|50\n#il dividendo|50 × 1,05|52,50 €\n#azioni nuove|52,50 ÷ 21|2,5\n#quanto hai|(50 + 2,5) × 21|1.102,50 €\nLa formula dà lo stesso numero.\n#il dividendo, come parte del prezzo|1,05 ÷ 21|5%\n#con la formula|1.000 × 21 ÷ 20 × 1,05|1.102,50 €",
   "Se i dividendi li spendi la formula non vale: ti restano le azioni di partenza. Nella vita vera ci sono anche le tasse. Per questo molti indici hanno una versione **lorda**, che ricompra azioni con tutto il dividendo, e una **netta**, che prima ne toglie una parte per le tasse."),
  quandono("Stesse aziende, stesso giorno, tre risultati","Un indice è una media, e qualcuno decide quanto pesa ogni azienda. Prendi due aziende inventate. La prima vale 900 milioni, e la sua azione passa da 50 a 55 €. La seconda vale 100 milioni, e la sua passa da 500 a 450 €.",
   [("Pesa di più chi vale di più, come nel FTSE MIB","#la prima sale del|55 ÷ 50 − 1|10%\n#la seconda scende del|450 ÷ 500 − 1|−10%\n#la prima pesa|900 ÷ (900 + 100)|90%\n#la seconda pesa|100 ÷ (900 + 100)|10%\n#l'indice fa|90% × 10% − 10% × 10%|8%"),
    ("Pesano tutte uguale","Metà la prima, metà la seconda.\n#l'indice fa|50% × 10% − 50% × 10%|0%"),
    ("Pesa di più chi ha l'azione più cara, come nel Dow Jones, un indice di 30 aziende americane","Si sommano i prezzi di un'azione di ciascuna.\n#prima|50 + 500|550 €\n#dopo|55 + 450|505 €\n#l'indice fa|505 ÷ 550 − 1|−8,2%"),
    ("Una storia vera: l'America nel 2023","L'S&P 500 è un indice di circa 500 grandi aziende americane. Dove pesa di più chi vale di più, con i dividendi rese il 26,3%. Con le stesse aziende, tutte con lo stesso peso, rese circa il 13,9%.\n#la distanza, in punti|26,3 − 13,9|12,4\nSette aziende enormi, da sole, fecero più di metà di quel 26,3%.")],
   "Di solito si contano solo le azioni che si possono comprare davvero in Borsa: è il **flottante**. Velonda, un'azienda inventata, vale 240 milioni. Ma il 60% è della famiglia che l'ha fondata, e non vende.\n#in Borsa gira|100% − 60%|40%\n#nell'indice Velonda pesa per|240 × 40%|96 milioni\nAnche i dividendi cambiano il numero. A marzo 2026 il DAX era a circa 22.500 punti. La sua versione senza dividendi era a circa 8.400. Partivano tutte e due da 1.000 punti, alla fine del 1987."),
  spiega(("Che cosa lascia fuori un indice di prezzo?",["i dividendi, cioè i soldi che le aziende pagano ai soci","quando un'azienda paga, il prezzo scende e l'indice con lui"]),
   ("Perché la distanza cresce con gli anni?",["ogni dividendo compra azioni nuove","anche le azioni nuove pagano dividendi"]),
   ("Quando i due indici si muovono uguale?",["quando nessuna azienda paga dividendi"]),
   ("Un indice di prezzo va da 40.000 a 42.000 punti. La sua versione con i dividendi va da 50.000 a 54.600. Quanto hanno aggiunto i dividendi?",r"\dfrac{54.600\div50.000}{42.000\div40.000}-1","4%","I due indici partono da punti diversi. Quindi si confrontano le crescite, non i punti.\n#solo i prezzi|42.000 ÷ 40.000|1,05\n#con i dividendi|54.600 ÷ 50.000|1,092\n#il pezzo dei dividendi|1,092 ÷ 1,05 − 1|4%"))],
 adesso="Un indice fermo non vuol dire soldi fermi: chiedo dei dividendi.",scena=[['ancora',"l'indice: 100"],['pianta','i dividendi',1]],serve="Ba2.8.4",
 fonti=[MFTR,ETORO,FTSE,STOXX,LYNX,SP2023,EQUAL],
 vero="Cerca lo stesso indice in due versioni: quella normale e quella «total return», cioè con i dividendi. Per ognuna dividi il valore di oggi per quello di cinque anni fa, poi togli 1. La distanza tra i due numeri viene dai dividendi.")

# ------------------------------------------------------------------ 2. chi entra e chi esce
ck(4*150+20,620); ck(4*150+500,1100); ck(1100/500-1,1.2); ck(620/500-1,.24); ck((9*20+200)/10,38); ck((9*20-70)/10,11); ck(2000*.015/3,10); ck((4-(-.8))/5,1.2-.24); ck((19*10-50)/20,7); ck((19*10+150)/20,17)
L('Az1',8,2,
 scommetti("Un indice è una lista di aziende. Dieci anni fa ne aveva cinque, e hai messo 100 € in ognuna. In quattro, 100 € sono diventati 150. Nella quinta sono scesi a 20. Stamattina lei esce, e al suo posto entra un'azienda che negli stessi dieci anni ha portato 100 € a 500.","Tu hai sempre e solo le aziende della lista. Quanto hai adesso?",
  ["1.100 €","620 €","750 €"],1,"620 €. La nuova è salita prima di entrare, quando tu non l'avevi. Quella che esce, invece, l'hai tenuta fino alla fine.",esito="Hai"),
 guarda(barre([["Dieci anni fa",[[100,'a',"100"]]*5,"500 €"],["Quello che hai tu",[[150,'a',"150"]]*4+[[20,'c']],"620 €"],["Le aziende di oggi",[[150,'a',"150"]]*4+[[500,'m',"500"]],"1.100 €"]],max=1100,leg=[['a','ci sono sempre state'],['c','esce'],['m','entra']]),None,None),
 fai('fila',"","","",fila=[["Tesla chiude il quarto trimestre di fila in utile","Luglio 2020. Un trimestre in utile è un trimestre in guadagno. Con i conti a posto Tesla può entrare nell'indice."],
  ["Il comitato sceglie altre tre aziende","4 settembre 2020. Avere i conti a posto non basta: decide il comitato. Alla prima seduta dopo, l'azione di Tesla perde il 21%."],
  ["Una sera annunciano: entrerà Tesla","16 novembre 2020. All'ingresso manca più di un mese."],
  ["Chi ha fretta compra subito, e il prezzo sale di circa il 70%","Tutti sanno che i fondi dovranno comprare. Chi può li anticipa."],
  ["I fondi che copiano l'indice comprano tutti insieme","18 dicembre 2020, l'ultimo giorno utile. Pagano circa 695 dollari l'azione, il prezzo più alto fino a quel momento."],
  ["Tesla entra nell'indice, e l'azione scende","21 dicembre 2020. Il primo giorno perde più del 6%."]]),
 domanda("Un sito prende le dieci aziende che oggi stanno in un indice: «In cinque anni sono salite in media del 38%». Nove c'erano già, e sono salite del 20%. La decima è entrata ieri, dopo un +200%, al posto di una che aveva perso il 70%. All'inizio pesavano tutte uguale. Quanto ha fatto l'indice vero?",
  [("+11%",1),("+38%","-"),("+20%","-")],"-","-"),
 nome("Revisione dell'indice","-",
  [("la lista di oggi",r"\A{120\%}=\dfrac{\B{1.100}}{\C{500}}-1"),("quello che hai fatto tu",r"\A{24\%}=\dfrac{\B{620}}{\C{500}}-1"),("con le lettere",r"\A{r}=\dfrac{\B{V_1}}{\C{V_0}}-1")],
  [("r","quanto ha reso l'indice"),("V_1","quanto valgono, alla fine, le aziende che avevi davvero. Anche quelle uscite"),("V_0","quanto valevano all'inizio")],conto="Hai",
  esame=[("revisione dell'indice: chi entra e chi esce","index reconstitution"),("distorsione da sopravvivenza","survivorship bias"),("fondo che copia un indice","index fund"),("effetto dell'ingresso in un indice","index inclusion effect")]),
 piana=d3("Un fondo, cioè una cassa comune, copia un indice: compra le sue aziende. Dei tuoi soldi, 250 € erano in un'azienda che adesso ne vale 90. Oggi lei esce dall'indice. Il fondo la vende, e con quello che ricava compra quella che entra. Quanto hai della nuova?",[("90 €",1),("250 €","-"),("160 €","-")],"-","-"),
 tosta=d3("I fondi che copiano un indice hanno in tutto 2.000 miliardi di euro. Sta per entrare un'azienda che peserà l'1,5%, cioè l'1,5% di quei soldi andrà a lei. In un giorno normale si scambiano sue azioni per 3 miliardi. Quanti giorni normali servono per tutti quegli acquisti?",
  [("10 giorni",1),("100 giorni","-"),("Circa 667 giorni","-")],"-","-"),
 fondo=[perche("Di quanto è troppo bella la lista di oggi?",["l'indice ha n aziende, e all'inizio pesano tutte uguale","cambia una sola azienda, alla fine del periodo","\\(r_E\\) è quanto ha reso chi entra, \\(r_U\\) chi esce, S la somma di quanto hanno reso le altre"],
   [(r"r_{\text{vero}}=\dfrac{S+r_U}{n}","l'indice vero: c'è ancora chi esce"),(r"r_{\text{oggi}}=\dfrac{S+r_E}{n}","la lista di oggi: al suo posto c'è chi entra"),(r"r_{\text{oggi}}-r_{\text{vero}}=\dfrac{r_E-r_U}{n}","fai la differenza: S si cancella"),(r"\dfrac{k}{n}\,(\bar r_E-\bar r_U)","se cambiano k aziende. La lineetta sopra vuol dire media")],
   "Un indice ha 20 aziende. In 19 salgono del 10%. Una perde il 50% ed esce, e quella che entra aveva fatto +150%.\n#l'indice vero|(19 × 10 − 50) ÷ 20|7%\n#la lista di oggi|(19 × 10 + 150) ÷ 20|17%\n#la differenza|17% − 7%|10%\n#con la formula|(150% + 50%) ÷ 20|10%",
   "Se il cambio arriva a metà strada la formula non basta. Da quel giorno la nuova ce l'hai anche tu, e la sua salita la prendi. Allora si divide il periodo in due pezzi, uno prima e uno dopo il cambio."),
  quandono("Quando un cambio nell'indice muove il prezzo","I fondi che copiano un indice devono comprare chi entra. Ma il prezzo non reagisce sempre allo stesso modo.",
   [("Anni Novanta, chi entrava nell'S&P 500, circa 500 grandi aziende americane","in media saliva del 7,4% in più del resto del mercato"),
    ("La stessa cosa, tra il 2010 e il 2020","in media meno dell'1%. Una delle spiegazioni: oggi gli acquisti dei fondi si aspettano, e chi vende si prepara prima"),
    ("Un'azienda esce perché un'altra l'ha comprata tutta","non è caduta: lascia la Borsa, e il suo posto va alla prima della lista di riserva"),
    ("Un'azienda divide ogni azione in quattro","se il peso segue il valore dell'azienda, non cambia niente. Nel Dow Jones, che somma i prezzi delle azioni, il suo peso crolla. Nell'agosto 2020 quello di Apple sarebbe sceso dal 12,2% al 3,4%, e furono cambiate tre aziende su 30"),
    ("Un'azienda esce dopo essere caduta","General Electric era nel Dow Jones senza interruzioni dal 1907. Quando nel giugno 2018 annunciarono la sua uscita, in due anni aveva perso il 57%. Chi copiava l'indice l'aveva avuta per tutta la discesa")],
   "A volte la lista resta uguale e cambiano i pesi. In un indice dove tutte devono pesare uguale, chi sale comincia a pesare di più. Ogni tanto si torna in pari: è il **ribilanciamento**. Prendi due aziende da 50 €. Una sale a 70, l'altra resta ferma.\n#in tutto|70 + 50|120 €\n#ognuna deve valere|120 ÷ 2|60 €\n#vendi della prima|70 − 60|10 €\nCon quei 10 € compri l'altra. Ogni scambio costa qualcosa, e chi copia l'indice lo paga."),
  spiega(("Che cos'è la revisione di un indice?",["il momento in cui si controlla chi entra e chi esce","le regole sono scritte prima, a volte decide un comitato"]),
   ("Perché la lista di oggi inganna?",["chi è caduto non c'è più","chi è entrato era già salito"]),
   ("Quando la lista di oggi va bene?",["quando nessuna azienda è cambiata in tutto il periodo"]),
   ("Un indice segna 1.000 punti, e le sue aziende valgono insieme 500 milioni. Ne esce una da 20 milioni e ne entra una da 120. Quanti punti segna subito dopo il cambio?",r"\dfrac{600}{0{,}6}","1.000 punti","Cambiare la lista non è un guadagno, quindi i punti non si muovono. Si aggiusta il numero per cui si divide: è il **divisore**.\n#il divisore di prima|500 ÷ 1.000|0,5\n#il valore delle aziende, dopo|500 − 20 + 120|600 milioni\n#il divisore nuovo|600 ÷ 1.000|0,6\n#i punti, dopo|600 ÷ 0,6|1.000"))],
 adesso="La lista di oggi non dice chi è caduto per strada.",scena=[['vasoRotto','esce'],['porta',"l'indice"],['coppa','entra',1]],serve="Az1.8.1",
 fonti=[FTSE,TESLA0,TESLA1,TESLA2,TESLA3,TESLA4,SAMMON,APPLE,GE],
 vero="Cerca «revisione FTSE MIB» con l'ultimo mese tra marzo, giugno, settembre e dicembre. Trovi chi è entrato e chi è uscito. Poi guarda il prezzo dei due nell'anno prima del cambio.")

# ------------------------------------------------------------------ 3. rispetto a che cosa
ck(10000*1.34,13400); ck(570/900,.6333,.0001); ck(-30/1500,-.02); ck(12.55/12-1,.0458,.0001); ck(12.10/12-1,.0083,.0001); ck((3025+83.25-3017)/3017,.0302,.0001); ck(1.2*.9-1,.08); ck(-100/7100,-.0141,.0001); ck(12.10/(.75*1.05),15.37,.01); ck(1.3*.75-1,-.025); ck(100*.85514**2+850*.85514,800,.01); ck(tir([(0,-100),(1,-850),(2,800)],-.5,.5),-.14486,.0001)
L('Az1',8,3,
 stima("Nel 2023 Marco ha 10.000 € in un fondo, cioè una cassa comune. Un esperto sceglie per tutti le azioni italiane da comprare. In un anno Marco arriva a 12.200 €. Un altro fondo non sceglie: copia l'indice delle 40 grandi aziende della Borsa di Milano.","Con l'altro fondo, a quanti euro sarebbe arrivato?",10000,16000,100,13400,500,"€",
  "Circa 13.400 €. Marco ha guadagnato, ma chi non ha scelto niente ha guadagnato di più."),
 guarda(fig('colonne',x=["Marco","l'indice","sembra","è"],s=[["","g",[22,0,0,0]],["","m",[0,34,0,0]],["","n",[0,0,63,0]],["","c",[0,0,0,-2]]],et='+p0',leg=[['g','il fondo di Marco'],['m',"l'indice"],['n','un conto, contando i versamenti'],['c','lo stesso conto, senza']],lab="Marco più 22 per cento, l'indice più 34. Un conto sembra salito del 63 per cento, ma ha perso il 2"),None,None),
 fai('scelta',"","","",
  scelte=dict(opz=[["Ada: +30%","Azioni americane. Il loro indice, con i dividendi, ha fatto +33%.","È il numero più alto dei quattro. Ma chi ha comprato tutte le grandi aziende americane, senza scegliere, ha avuto di più.\n#Ada meno il suo indice, in punti|30 − 33|−3",0],
   ["Ugo: il conto è salito del 40%","Aveva 5.000 €, ora ne ha 7.000. Il 2 gennaio ne ha aggiunti 2.100. Il suo indice ha fatto +5%.","Il conto è salito perché ci ha messo altri soldi. Le azioni hanno perso.\n#dopo il versamento|5.000 + 2.100|7.100 €\n#da lì a dicembre|7.000 − 7.100|−100 €\n#ogni euro ha reso|−100 ÷ 7.100|−1,4%",0],
   ["Lia: +18%","Azioni italiane, dividendi compresi. I soli prezzi dell'indice hanno fatto +16%, e i dividendi hanno aggiunto il 4%.","Il 18% di Lia conta i dividendi, quindi anche l'indice deve contarli.\n#l'indice, con i dividendi|16% + 4%|20%\n#Lia meno il suo indice, in punti|18 − 20|−2",0],
   ["Bruno: +9%","Azioni di piccole aziende italiane. L'indice delle piccole aziende, con i dividendi, ha fatto +6%.","Ha il numero più basso, a parte Ugo. Ma è l'unico davanti al suo paragone.\n#Bruno meno il suo indice, in punti|9 − 6|3",1]],
   difendi=d3("Ada dice a Bruno: «Io ho fatto il 30%, tu il 9%. Le mie azioni le ho scelte meglio». Che cosa le risponde Bruno?",
    [("Il tuo mercato ha fatto più di te, il mio meno di me",1),("Hai ragione, il 30% è più del 9%","È più alto, ma il merito è del mercato americano. Chi ha comprato tutto, senza scegliere, ha fatto il 33%."),("Il mio 9% è più sicuro del tuo 30%","Nessuno dei due numeri dice quanto è sicuro un investimento. Dice solo com'è andata quest'anno.")],
    "Ognuno va confrontato con il suo mercato.\n#Ada, in punti|30 − 33|−3\n#Bruno, in punti|9 − 6|3\nDentro il suo mercato ha scelto meglio Bruno."))),
 domanda("Un anno fa Nora ha comprato azioni di Velonda, azienda inventata che fa bici. Costavano 12 € l'una, ora 12,10, e hanno pagato 0,45 € di dividendo. Tolti costi e tasse, a lei resta il 3%. L'indice delle piccole aziende, con i dividendi, ha fatto il 14%. Di quanto Velonda è rimasta indietro?",
  [("Di 9,4 punti",1),("Di 13,2 punti","-"),("Di 11 punti","-")],"-","-"),
 nome("Benchmark e rendimento in eccesso","-",
  [("Marco nel 2023, in punti",r"\A{-12}=\B{22}-\C{34}"),("con le lettere",r"\A{e}=\B{r}-\C{r_B}")],
  [("e","il rendimento in eccesso. Sotto zero vuol dire che sei rimasto indietro"),("r","quanto hai reso tu, senza contare i soldi aggiunti"),("r_B","quanto ha reso il paragone, il benchmark")],conto="Senza scegliere",
  esame=[("parametro di riferimento","benchmark"),("rendimento in eccesso sul benchmark","active return, excess return"),("rendimento ponderato per il tempo","time-weighted return"),("rendimento ponderato per il denaro","money-weighted return")]),
 piana=d3("Hai messo 5.000 € in un fondo, cioè una cassa comune che compra azioni. Dopo un anno sono 5.500 €. L'indice dello stesso mercato, con i dividendi, ha fatto +14%. Com'è andata, rispetto all'indice?",[("200 € in meno",1),("500 € in più","-"),("700 € in meno","-")],"-","-"),
 tosta=d3("Hai un conto con delle azioni, e vale 200 €. Sale a 240 €, poi aggiungi 60 €. A fine anno vale 270 €. Quanto ha reso un euro rimasto lì dall'inizio alla fine?",
  [("L'8%",1),("Il 35%","-"),("Circa il 4%","-")],"-","-"),
 fondo=[perche("Come si toglie l'effetto dei versamenti?",["conosci il valore del conto un attimo prima di ogni versamento","i soldi versati comprano subito azioni","non ci sono prelievi. Se ci fossero, si conterebbero con il segno meno"],
   [(r"f_1=\dfrac{V_1}{V_0}","fino al versamento: quanto è diventato ogni euro. V con lo zero è la partenza, V con l'uno il valore un attimo prima di versare"),(r"f_2=\dfrac{V_2}{V_1+F}","dopo il versamento F si riparte da una base nuova, fino al valore finale V con il due"),(r"R=f_1\cdot f_2-1","un euro rimasto sempre dentro ha vissuto tutti e due i pezzi"),(r"R=\prod_{k}\dfrac{V_k}{V_{k-1}+F_{k-1}}-1","con tanti versamenti: un pezzo per ognuno. Il simbolo grande vuol dire moltiplicali tutti")],
   "Parti con 100 €. Salgono a 150 €, versi altri 850 €, poi tutto perde il 20%.\n#dopo il versamento|150 + 850|1.000 €\n#alla fine|1.000 × 0,80|800 €\n#un euro rimasto sempre dentro|150 ÷ 100 × 800 ÷ 1.000|1,20 €\n#quindi ha reso|1,20 − 1|20%\n#tu, in euro|800 − 100 − 850|−150 €\nLe azioni hanno reso il 20%, e tu hai perso 150 €. Quasi tutti i tuoi soldi sono entrati appena prima della discesa.",
   "Quel 20% si chiama rendimento **ponderato per il tempo**. Giudica chi sceglie le azioni, perché lui non decide quando versi. Per giudicare com'è andata a te c'è quello **ponderato per il denaro**: un tasso solo, uguale nei due pezzi, che porta i tuoi versamenti alla cifra finale. Qui è circa −14,5% a pezzo: prova con 0,85514.\n#i 100 €, per due pezzi|100 × 0,85514^2|73,13 €\n#gli 850 €, per un pezzo|850 × 0,85514|726,87 €\n#+alla fine|somma|800,00 €"),
  quandono("Un anno sopra o sotto l'indice: e allora?","Il paragone fa nascere una domanda. La risposta sta nel perché. Le prime tre storie sono inventate, la quarta è vera.",
   [("Velonda: +4,6% contro il 14%","L'utile, cioè il guadagno dell'azienda, è cresciuto del 5%, come previsto. Dividi il prezzo di un'azione per il suo utile: vedi quante volte l'utile la paghi.\n#un anno fa|12 ÷ 0,75|16 volte\n#l'utile di adesso|0,75 × 1,05|0,7875 €\n#oggi|12,10 ÷ 0,7875|15,4 volte\nL'azienda va come previsto, e rispetto agli utili costa un po' meno. Il ritardo, da solo, non è un motivo per vendere."),
    ("Nordciclo, un'altra azienda di bici: −15% contro il 14%","L'utile è sceso da 21 a 12 milioni, e i debiti sono saliti.\n#l'utile cambia del|12 ÷ 21 − 1|−43%\nQui è cambiata l'azienda. Chi ha le azioni deve chiedersi se i motivi per cui le aveva comprate ci sono ancora."),
    ("Ivo ha tre piccole aziende tecnologiche","Il primo anno fa +30%, l'indice delle grandi +20%. Il secondo fa −25%, l'indice −10%.\n#Ivo, in due anni|1,30 × 0,75 − 1|−2,5%\n#l'indice, in due anni|1,20 × 0,90 − 1|8%\nIl primo anno sembrava bravo. Rischiava di più, e il suo paragone era quello sbagliato: grandi aziende contro piccole."),
    ("Berkshire Hathaway, l'azienda guidata da Warren Buffett","Nel 1999 perse il 19,9%, e l'indice americano con i dividendi guadagnò il 21%. Nel 2000 guadagnò il 26,6%, e l'indice perse il 9,1%.\n#nel 1999, in punti|−19,9 − 21|−40,9\n#nel 2000, in punti|26,6 + 9,1|35,7\nChi l'ha venduta dopo il primo anno si è perso il secondo.")],
   "Anche il nome di un indice può ingannare. L'**MSCI World** segue le aziende dei Paesi ricchi. Si chiama «mondo», ma il 30 giugno 2026 era fatto al 72,45% di aziende degli Stati Uniti. Se confronti con lui un fondo di azioni europee, misuri soprattutto l'America."),
  spiega(("Che cos'è un benchmark?",["il paragone giusto per quello che hai comprato","dice quanto avresti avuto senza scegliere"]),
   ("Perché i versamenti vanno tolti?",["fanno salire il conto, ma vengono dalle tue tasche","se li conti come guadagno il risultato è falso"]),
   ("Quando un anno sotto l'indice non prova niente?",["quando l'azienda va come previsto","quando il paragone è di un altro mercato"]),
   ("Hai metà dei soldi in azioni italiane e metà in americane. L'indice italiano ha fatto +10%, quello americano, contato in euro, +4%. Qual è il paragone giusto per tutto?",r"0{,}5\times10\%+0{,}5\times4\%","7%","Il paragone deve avere le stesse parti dei tuoi soldi.\n#la metà italiana|0,5 × 10%|5%\n#la metà americana|0,5 × 4%|2%\n#+in tutto|somma|7%\nSe hai fatto l'8% sei davanti, anche se l'indice italiano da solo ha fatto di più."))],
 adesso="Prima di dire «è andata bene» chiedo: rispetto a che cosa?",scena=[['pagella','+22%'],['metro','e gli altri?',1]],serve="Az1.8.1",
 fonti=[MF23,FONDO23,BRK,BRK2,MSCI],
 vero="Apri la scheda di un fondo e cerca «benchmark», o «parametro di riferimento». Controlla due cose: se segue lo stesso mercato del fondo, e se conta i dividendi. Se li conta, di solito c'è scritto «total return».")

# ---- l'ingresso del capitolo e le consegne degli esercizi
racconto('Az1',8,"Siamo sulla torre dei cronometristi. Rally ha appena finito il giro, guarda il suo tempo e alza le braccia. Nessuno gli ha ancora detto il tempo degli altri.",
 ["leggere un indice, con e senza i dividendi","riconoscere una lista che nasconde chi è caduto","dire se è andata bene, con il paragone giusto"])
consegna('Az1-8-1',"Decidi che cosa fare dei dividendi, e trova il primo anno in cui torni almeno a 1.000 €","Avevi messo 1.000 € in azioni. I prezzi sono scesi del 30% e poi non si sono più mossi. Ogni anno le aziende pagano ai soci il 5% del prezzo.","almeno 1.000 €, nel minor numero di anni")
consegna('Az1-8-2',"Tocca i sei fatti nell'ordine in cui sono successi","È una storia vera del 2020. Tesla fa auto elettriche. L'S&P 500 è un indice di circa 500 grandi aziende americane, e un comitato sceglie chi entra. Tanti fondi, cioè casse comuni, lo copiano: devono avere le sue stesse aziende.","sei fatti in fila")
consegna('Az1-8-3',"Chi ha scelto meglio le azioni, dentro il suo mercato? Toccalo","Quattro persone, lo stesso anno. Per ognuna togli i soldi aggiunti, poi fai la differenza con il suo indice, dividendi compresi. Hai finito quando trovi l'unica che è davanti.")
