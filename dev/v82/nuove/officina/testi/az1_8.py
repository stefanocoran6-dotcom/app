"""Az1, capitolo 8, «Come misuro com'è andata?». La torre dei cronometristi: un tempo da solo non dice niente, serve quello degli altri.
Siamo nell'anno 1 di Velonda: azione da 12 a 12,10 €, dividendo 0,45 €, utile da 15 a 15,75 milioni.
Che cosa invecchia: i livelli del FTSE MIB e quello che dice la Banca d'Italia sui dividendi (maggio ed estate 2026) e del DAX (marzo 2026) nella 1; i cambi nel FTSE MIB del 2026 nella 2; i pesi dell'MSCI World (30 giugno 2026) nella 3;
le tasse nella 1 e nella 4 (26%, bollo 0,20%, regole sulle perdite: valide per il 2026, da ricontrollare a gennaio).
Sono inventati: le liste di aziende e Lumera nella 2; Marco, il suo fondo, l'indice a +34% e i quattro del gioco nella 3; Luca e tutte le sue vendite nella 4.
Ricontrollato il 25 dicembre 2026."""
from scrivi import *
BDI=("Banca d'Italia, «FTSE MIB ai massimi: cosa ci dice davvero questo numero?», 2026","https://economiapertutti.bancaditalia.it/notizie-e-rubriche/notizie/ftse-mib-ai-massimi-cosa-ci-dice-davvero-questo-numero/")
RECORD=("Milano Finanza, il FTSE MIB chiude a 50.220 punti e supera il massimo del 6 marzo 2000, 25 maggio 2026","https://www.milanofinanza.it/news/cos-e-successo-oggi-sui-mercati-dal-record-del-ftse-mib-all-investimento-di-trump-nel-sushi-202605251808508237")
ETORO=("eToro, i 50.109 punti del 6 marzo 2000","https://www.etoro.com/it/news-and-analysis/market-insights/ftse-mib-50000-punti-record-storico-piazza-affari/")
FTSE=("FTSE Russell, le regole del FTSE MIB","https://www.lseg.com/content/dam/ftse-russell/en_us/documents/ground-rules/ftse-mib-index-italian-ground-rules.pdf")
STOXX=("STOXX, come si calcola il DAX","https://www.stoxx.com/document/Indices/Common/Indexguide/DAX_Equity_Index_Calculation_Guide.pdf")
LYNX=("Lynx, il DAX con e senza dividendi, 2026","https://www.lynxbroker.de/boerse/boerse-kurse/indizes/dax/")
SP2023=("S&P Dow Jones Indices, la Borsa americana nel dicembre 2023","https://spglobal.com/spdji/en/commentary/article/us-equities-market-attributes-december-2023")
EQUAL=("Marquette Associates, l'S&P 500 a pesi uguali nel 2023","https://www.marquetteassociates.com/case-of-bad-breadth/")
NOV26=("Borsa Italiana, due cambi nel FTSE MIB dopo due acquisti in blocco, 11 novembre 2026","https://www.borsaitaliana.it/borsa/notizie/teleborsa/finanza/pirelli-e-banca-generali-entrano-nel-ftse-mib-al-posto-di-iveco-e-recordati-269_2026-11-11_TLB.html")
DIC26=("Teleborsa, la revisione del FTSE MIB di dicembre 2026","https://www.teleborsa.it/News/2026/12/03/ftse-mib-nessuna-variazione-a-dicembre-icop-entra-nel-mid-cap-al-posto-di-bff-11.html")
TESLA1=("S&P Dow Jones Indices, comunicato del 16 novembre 2020 su Tesla","https://press.spglobal.com/2020-11-16-Tesla-Set-to-Join-S-P-500")
TESLA3=("ThinkAdvisor, i fondi comprano Tesla al prezzo più alto, 18 dicembre 2020","https://www.thinkadvisor.com/2020/12/18/hungry-index-funds-cram-tesla-into-sp-500-at-record-high/")
TESLA4=("Silicon Republic, il primo giorno di Tesla nell'S&P 500","https://siliconrepublic.com/?p=908710")
SAMMON=("R. Greenwood e M. Sammon, «The Disappearing Index Effect», Journal of Finance 80(2), 2025","https://papers.ssrn.com/abstract=4294297")
APPLE=("S&P Dow Jones Indices, il Dow Jones cambia tre aziende, 24 agosto 2020","https://press.spglobal.com/2020-08-24-Salesforce-com-Amgen-and-Honeywell-International-Set-to-Join-Dow-Jones-Industrial-Average?asPDF=1")
MSCI=("MSCI, scheda dell'indice MSCI World, 30 giugno 2026","https://www.msci.com/documents/10199/178e6643-6ae6-47b9-82be-e1fc565ededb")
MINUS=("Banca d'Italia, «Minusvalenze: quando le perdite sugli investimenti riducono le imposte»","https://economiapertutti.bancaditalia.it/notizie-e-rubriche/notizie/minusvalenze-quando-le-perdite-sugli-investimenti-riducono-le-imposte/")
C19=("Agenzia delle Entrate, circolare 19/E del 27 giugno 2014: il 26% e le perdite","https://def.finanze.it/DocTribFrontend/getContent.do?id=%7BB9F7D219-734D-4F78-A8DD-16614ECC4890%7D")
REGIMI=("Decreto legislativo 461/1997, articoli 5 e 6: la dichiarazione e il regime amministrato","https://www.normattiva.it/eli/id/1998/01/03/097G0497/CONSOLIDATED")
BOLLO=("ItaliaOggi, guida all'imposta di bollo","https://www.italiaoggi.it/le-guide-per-tutti/imposta-di-bollo-su-conti-correnti-e-investimenti-quando-si-applica-uvqksh2j")

# ------------------------------------------------------------------ 1. prezzo e dividendi
ck(1000*1.04**25,2665.84,.01); ck(100*1.04**2,108.16); ck(50220/50109-1,.0022,.0001); ck(108.16*7,757.12); ck(1000*1.0296**25,2073.6,.1)
ck(700*1.05**8,1034.22); ck(700*1.05**7,984.97); ck(1.45*1.03**10-1,.9487,.0001)
q_=100
for _ in range(25): q_+=q_*.40/10     # la stessa cosa, vissuta un anno alla volta
ck(q_*10,2665.84,.01)
q_=100
for _ in range(25): q_+=q_*.40*.74/10
ck(q_*10,2073.6,.1)
ck(.9*.1-.1*.1,.08); ck(505/550-1,-.082,.0005); ck(26.3-13.9,12.4); ck((54600/50000)/(42000/40000)-1,.04)
L('Az1',8,1,
 stima("«La Borsa è tornata dov'era 25 anni fa», dice il telegiornale. Tu allora avevi comprato 1.000 € di azioni, cioè pezzi di aziende. Ogni anno le aziende ti hanno pagato il 4% del prezzo, e con quei soldi hai comprato altre azioni.","Quanti euro hai oggi, senza contare costi e tasse?",0,5000,50,2666,670,"€",
  "2.666 €. Il telegiornale guarda solo i prezzi, e i prezzi sono quelli di allora. Ma le azioni che hai sono molte di più."),
 guarda(fig('linee',x=[0,25],y=[0,3000],s=[["","n","1000"],["","g","1000*1.0296^x"],["","m","1000*1.04^x"]],punti=[["25",0,"1.000 €"],["25",2,"2.666 €"]],xl=[["0","25 anni fa"],["25","oggi"]],leg=[['n',"solo i prezzi"],['m','con i dividendi'],['g','tolte le tasse: 2.074 €']],lab="In 25 anni i prezzi restano a 1.000 euro. Chi ricompra azioni con i dividendi arriva a 2.666, o a 2.074 dopo le tasse"),None,None),
 fai('leva',"","","",
  leva=dict(comandi=[dict(id='d',nome="Con i dividendi",opz=[["li spendo",0],["compro azioni",1]],da=0),dict(id='n',nome="Quanti anni passano",min=1,max=20,step=1,da=2,u='anno|anni')],calc=dict(v="700*(1+0.05*d)^n"),
   val=[["Le azioni comprate all'inizio","700","e0"],["Tutte le tue azioni","v","e0"]],ok="d==1 & v>=1000 & n<=8",a=dict(d=1,n=8),
   fig=fig('colonne',n=["1","20"],s=[["","n","se(t<=n,700,0)"],["","m","se(t<=n,700*(1+0.05*d)^t-700,0)"]],max=1900,linea=[1000,"1.000 €: la partenza"],xl=[["1","1° anno"],["20","20°"]],leg=[['n','le azioni di partenza'],['m','quelle comprate con i dividendi']]))),
 domanda("Un fondo è una cassa comune che compra azioni per tanti. Chi lo vende dice: «In dieci anni noi +80%, l'indice +45%». Il fondo ricompra azioni con i dividendi. Quell'indice conta solo i prezzi, e le sue aziende hanno pagato ogni anno il 3%. Chi ha reso di più?",
  [("L'indice: con i dividendi fa circa +95%",1),("Il fondo: 80% contro 45%","-"),("Il fondo: anche con i dividendi l'indice fa +75%","-")],"-","-"),
 nome("Indice con i dividendi","-",
  [("i prezzi, da soli",r"\C{1}=\dfrac{10}{10}"),("con i dividendi",r"\A{2.666}=\B{1.000}\times\C{1}\times\D{1{,}04^{25}}"),("con le lettere",r"\A{V}=\B{C}\cdot\C{\dfrac{P_1}{P_0}}\cdot\D{(1+d)^n}")],
  [("V","quanto hai alla fine"),("C","quanto hai messo all'inizio"),(r"\frac{P_1}{P_0}","il prezzo di oggi diviso quello di allora"),("d","il dividendo di un anno, come parte del prezzo: qui il 4%"),("n","quante volte hai incassato il dividendo e comprato azioni")],conto="Oggi hai",
  esame=[("indice di prezzo","price return index"),("indice con i dividendi, o a rendimento totale","total return index"),("rendimento da dividendo: il dividendo diviso il prezzo","dividend yield"),("reinvestire i dividendi","dividend reinvestment")],
  regole=dict(anno=2026,x=["Su ogni dividendo lo Stato prende il 26%. Se le azioni sono italiane e stanno in una banca italiana, la tassa la toglie la banca prima di pagarti.","Se l'azienda è straniera, spesso anche il suo Paese ne trattiene una parte.","Un indice non paga tasse e non paga costi. Tu sì: anche chi copia l'indice alla perfezione arriva un po' sotto."],fonti=[C19,BDI])),
 piana=d3("In un anno un indice che conta solo i prezzi sale del 5%. Le sue aziende hanno anche pagato ai soci un dividendo, cioè una parte dei guadagni: il 3% del prezzo di partenza. Quanto ha reso in tutto a chi aveva quelle azioni?",[("L'8%",1),("Il 5%","-"),("Il 2%","-")],"-","-"),
 tosta=d3("Il DAX, l'indice della Borsa tedesca, conta già i dividendi. Il FTSE MIB, l'indice di Milano, no. Mettiamo che in un anno il DAX salga del 9% e il FTSE MIB del 6%. Le aziende italiane hanno pagato il 4% del prezzo di partenza. Quali azioni hanno reso di più?",
  [("Le italiane: 10% contro 9%",1),("Le tedesche: 9% contro 6%","-"),("Le tedesche: 13% contro 10%","-")],"-","-"),
 fondo=[perche("Perché prezzi e dividendi si moltiplicano?",["ogni dividendo compra subito altre azioni, al prezzo che c'è dopo il pagamento","si possono comprare anche pezzi di azione","il dividendo è sempre la stessa parte d di quel prezzo","niente tasse e niente costi"],
   [(r"N_t=N_{t-1}\left(1+\dfrac{D_t}{P_t}\right)","l'anno prima avevi N azioni. Ognuna paga D, e con D al prezzo P compri D diviso P azioni"),(r"V_t=N_tP_t=N_{t-1}(P_t+D_t)","quanto hai: le azioni per il prezzo"),(r"\dfrac{V_t}{V_{t-1}}=\dfrac{P_t+D_t}{P_{t-1}}","dividi per quanto avevi l'anno prima: è il **rendimento totale** di un anno, più 1"),(r"V_n=V_0\cdot\dfrac{P_n}{P_0}\cdot(1+d)^n","metti in fila gli anni: i prezzi in mezzo si cancellano, i dividendi restano")],
   "Mettiamo che un'azione passi da 20 a 21 €, dopo aver pagato 1,05 €. Tu hai 1.000 €.\n#le tue azioni|1.000 ÷ 20|50\n#il dividendo|50 × 1,05|52,50 €\n#azioni nuove|52,50 ÷ 21|2,5\n#quanto hai|(50 + 2,5) × 21|1.102,50 €\nLa formula dà lo stesso numero.\n#il dividendo, come parte del prezzo|1,05 ÷ 21|5%\n#con la formula|1.000 × 21 ÷ 20 × 1,05|1.102,50 €",
   "Se i dividendi li spendi la formula non vale: ti restano le azioni di partenza. Per le tasse, molti indici hanno due versioni con i dividendi. Quella **lorda** ricompra azioni con tutto il dividendo, quella **netta** prima ne toglie una parte."),
  quandono("Stesse aziende, stesso giorno, tre risultati","Un indice è una media, e qualcuno decide quanto pesa ogni azienda. Prendi due aziende inventate: nei primi tre casi sono sempre le stesse due, con gli stessi prezzi.",
   [("Pesa di più chi vale di più, come nel FTSE MIB","Mettiamo che la prima valga 900 milioni, e la seconda 100 milioni. Mettiamo che un\'azione della prima passi da 50 a 55 €, e una della seconda da 500 a 450 €.\n#la prima sale del|55 ÷ 50 − 1|10%\n#la seconda scende del|450 ÷ 500 − 1|−10%\n#la prima pesa|900 ÷ (900 + 100)|90%\n#la seconda pesa|100 ÷ (900 + 100)|10%\n#l'indice fa|90% × 10% − 10% × 10%|8%"),
    ("Pesano tutte uguale","Mettiamo il 50% ciascuna: la prima fa +10%, la seconda −10%.\n#l'indice fa|50% × 10% − 50% × 10%|0%"),
    ("Pesa di più chi ha l'azione più cara, come nel Dow Jones, un indice di 30 aziende americane","Si sommano i prezzi di un'azione di ciascuna. Mettiamo sempre 50 e 500 € prima, 55 e 450 € dopo.\n#prima|50 + 500|550 €\n#dopo|55 + 450|505 €\n#l'indice fa|505 ÷ 550 − 1|−8,2%"),
    ("Quanto conta il peso: l'S&P 500, l'indice delle grandi aziende americane, nel 2023","Prova con i dati veri, cioè +26,3% quando pesa di più chi vale di più e circa +13,9% quando pesano tutte uguale. I dividendi ci sono sempre.\n#la distanza, in punti|26,3 − 13,9|12,4\nQuell'anno poche aziende enormi salirono molto più delle altre.")],
   "Di solito si contano solo le azioni che si possono comprare davvero in Borsa: è il **flottante**. Prova con Velonda, un'azienda inventata che vale 240 milioni, di cui il 60% è della famiglia che l'ha fondata e non vende.\n#in Borsa gira|100% − 60%|40%\n#nell'indice Velonda pesa per|240 × 40%|96 milioni\nAnche i dividendi cambiano il numero. Il DAX li conta, la sua versione di soli prezzi no. Partivano tutti e due da 1.000 punti, alla fine del 1987. Prova con i numeri di marzo 2026, circa 22.500 punti contro 8.400.\n#quante volte tanto|22.500 ÷ 8.400|2,7"),
  spiega(("Che cosa lascia fuori un indice di prezzo?",["i dividendi, cioè i soldi che le aziende pagano ai soci","quando un'azienda paga, il prezzo scende e l'indice con lui"]),
   ("Perché la distanza cresce con gli anni?",["ogni dividendo compra azioni nuove","anche le azioni nuove pagano dividendi"]),
   ("Quando i due indici si muovono uguale?",["quando nessuna azienda paga dividendi"]),
   ("Un indice di prezzo va da 40.000 a 42.000 punti. La sua versione con i dividendi va da 50.000 a 54.600. Quanto hanno aggiunto i dividendi?",r"\dfrac{54.600\div50.000}{42.000\div40.000}-1","4%","I due indici partono da punti diversi. Quindi si confrontano le crescite, non i punti.\n#solo i prezzi|42.000 ÷ 40.000|1,05\n#con i dividendi|54.600 ÷ 50.000|1,092\n#il pezzo dei dividendi|1,092 ÷ 1,05 − 1|4%"))],
 adesso="Un indice fermo non vuol dire soldi fermi: chiedo dei dividendi.",scena=[['ancora',"i prezzi"],['pianta','i dividendi',1]],serve="Ba2.8.4",
 fonti=[BDI,RECORD,ETORO,C19,FTSE,STOXX,LYNX,SP2023,EQUAL],
 vero="Cerca lo stesso indice in due versioni: quella normale e quella «total return», cioè con i dividendi. Per ognuna dividi il valore di oggi per quello di cinque anni fa, poi togli 1. La distanza tra i due numeri viene dai dividendi.")

# ------------------------------------------------------------------ 2. chi entra e chi esce
ck(4*150+20,620); ck(4*150+500,1100); ck(1100/500-1,1.2); ck(620/500-1,.24); ck((9*20+200)/10,38); ck((9*20-70)/10,11); ck(2000*.015/3,10); ck((4-(-.8))/5,1.2-.24); ck((19*10-50)/20,7); ck((19*10+150)/20,17); ck(1000*2.2-1000*1.24,960)
L('Az1',8,2,
 scommetti("Una lista ha cinque grandi aziende, e tu la copi. Dieci anni fa hai messo 100 € in ognuna. In quattro, 100 € sono diventati 150. Nella quinta sono scesi a 20. Oggi lei esce, ed entra una che in dieci anni ha portato 100 € a 500.","Tu hai sempre e solo le aziende della lista. Quanto hai adesso?",
  ["1.100 €","620 €","750 €"],1,"620 €. La nuova è salita prima di entrare, quando tu non l'avevi. Quella che esce, invece, l'hai tenuta per tutta la discesa.",esito="Hai"),
 guarda(barre([["Dieci anni fa",[[100,'a',"100"]]*5,"500 €"],["Quello che hai tu",[[150,'a',"150"]]*4+[[20,'c']],"620 €"],["Le aziende di oggi",[[150,'a',"150"]]*4+[[500,'m',"500"]],"1.100 €"]],max=1100,leg=[['a','ci sono sempre state'],['c','esce'],['m','entra']]),None,None),
 fai('fila',"","","",fila=[["Lumera cresce per anni, e nell'indice non c'è","Il suo prezzo sale già adesso. Ma chi copia l'indice non ha le sue azioni, e questa salita non la prende."],
  ["Al controllo, Lumera è più grande dell'ultima della lista","Le regole dicono chi entra. Guardano com'è l'azienda oggi: quindi quanto è già cresciuta."],
  ["Una sera esce l'annuncio: Lumera entrerà tra due settimane","L'annuncio arriva prima, così i fondi si preparano. Da questo momento però lo sanno tutti."],
  ["La mattina dopo chi ha fretta la compra, e il prezzo sale","Sa che i fondi dovranno comprare per forza. Compra prima di loro, per rivendere a loro."],
  ["L'ultima sera i fondi comprano, tutti insieme","Vogliono averla quando comincia a contare. La pagano già più cara di prima dell'annuncio."],
  ["Lumera entra, e da oggi muove l'indice","Da qui in poi le sue salite e le sue discese sono anche di chi copia l'indice."]]),
 domanda("Un sito prende le dieci aziende che oggi stanno in un indice: «In cinque anni, in media, +38%». Nove c'erano già, e sono salite del 20%. La decima è entrata ieri, dopo un +200%, al posto di una che aveva perso il 70%. All'inizio pesavano tutte uguale. Quanto ha fatto l'indice vero?",
  [("+11%",1),("+38%","-"),("+20%","-")],"-","-"),
 nome("Revisione dell'indice","-",
  [("la lista di oggi",r"\A{120\%}=\dfrac{\B{1.100}}{\C{500}}-1"),("quello che hai fatto tu",r"\A{24\%}=\dfrac{\B{620}}{\C{500}}-1"),("con le lettere",r"\A{r}=\dfrac{\B{V_1}}{\C{V_0}}-1")],
  [("r","quanto ha reso l'indice"),("V_1","quanto valgono, alla fine, le aziende che avevi davvero. Anche quelle uscite"),("V_0","quanto valevano all'inizio")],conto="Hai",
  esame=[("revisione dell'indice: chi entra e chi esce","index rebalancing, reconstitution"),("errore dei sopravvissuti","survivorship bias"),("fondo che copia un indice","index fund"),("effetto dell'ingresso in un indice","index inclusion effect")]),
 piana=d3("Un fondo, cioè una cassa comune, copia un indice: compra le sue aziende. Dei tuoi soldi, 250 € erano in un'azienda che adesso ne vale 90. Oggi lei esce dall'indice. Il fondo la vende, e con quello che ricava compra quella che entra. Quanto hai della nuova?",[("90 €",1),("250 €","-"),("160 €","-")],"-","-"),
 tosta=d3("I fondi che copiano un indice hanno in tutto 2.000 miliardi di euro. Sta per entrare un'azienda che peserà l'1,5%, cioè l'1,5% di quei soldi andrà a lei. In un giorno normale si scambiano sue azioni per 3 miliardi. Quanti giorni normali servono per tutti quegli acquisti?",
  [("10 giorni",1),("100 giorni","-"),("Circa 667 giorni","-")],"-","-"),
 fondo=[perche("Di quanto è troppo bella la lista di oggi?",["l'indice ha n aziende, e all'inizio pesano tutte uguale","cambia una sola azienda, alla fine del periodo","\\(r_E\\) è quanto ha reso chi entra, \\(r_U\\) chi esce, S la somma di quanto hanno reso le altre"],
   [(r"r_{\text{vero}}=\dfrac{S+r_U}{n}","l'indice vero: c'è ancora chi esce"),(r"r_{\text{oggi}}=\dfrac{S+r_E}{n}","la lista di oggi: al suo posto c'è chi entra"),(r"r_{\text{oggi}}-r_{\text{vero}}=\dfrac{r_E-r_U}{n}","fai la differenza: S si cancella"),(r"\dfrac{k}{n}\,(\bar r_E-\bar r_U)","se cambiano k aziende. La lineetta sopra vuol dire media")],
   "Mettiamo che un indice abbia 20 aziende, e che 19 salgano del 10%. Mettiamo che una perda il 50% ed esca, e che quella che entra avesse fatto +150%.\n#l'indice vero|(19 × 10% − 50%) ÷ 20|7%\n#la lista di oggi|(19 × 10% + 150%) ÷ 20|17%\n#la differenza|17% − 7%|10%\n#con la formula|(150% + 50%) ÷ 20|10%",
   "Se il cambio arriva a metà strada la formula non basta. Da quel giorno la nuova ce l'hai anche tu, e la sua salita la prendi. Allora si divide il periodo in due pezzi, uno prima e uno dopo il cambio."),
  quandono("Quando un cambio nell'indice muove il prezzo","I fondi che copiano un indice devono comprare chi entra. Ma il prezzo non reagisce sempre allo stesso modo.",
   [("Anni Novanta, chi entrava nell'S&P 500, l'indice delle grandi aziende americane: +7,4%","è quanto saliva in media, in più del resto del mercato"),
    ("La stessa cosa, tra il 2010 e il 2020","in media meno dell'1%. Una delle spiegazioni: oggi gli acquisti dei fondi si aspettano, e chi vende si prepara prima"),
    ("Tesla, fine 2020: circa +70%, poi −6%","Una sera di novembre annunciano che entrerà nell'indice. Manca più di un mese, e chi ha fretta compra. L'azione sale di circa il 70%. I fondi comprano il 18 dicembre, al prezzo più alto fino a quel momento. Il primo giorno nell'indice perde più del 6%."),
    ("Un'azienda esce perché un'altra l'ha comprata quasi tutta","non è caduta: sta per lasciare la Borsa. Nel novembre 2026 è successo due volte nel FTSE MIB, con Iveco Group e Recordati. Al loro posto sono entrate Pirelli e Banca Generali, senza aspettare dicembre"),
    ("Un'azienda divide ogni azione in quattro: Apple, 2020, da 12,2% a 3,4%","se il peso segue il valore dell'azienda, non cambia niente. Nel Dow Jones, che somma i prezzi delle azioni, il suo peso crolla. Quello di Apple, nell'agosto 2020, sarebbe sceso dal 12,2% al 3,4%. Così cambiarono tre aziende della lista.")],
   "A volte la lista resta uguale e cambiano i pesi. In un indice dove tutte devono pesare uguale, chi sale comincia a pesare di più. Ogni tanto si torna in pari: è il **ribilanciamento**. Prendi due aziende da 50 €. Una sale a 70, l'altra resta ferma.\n#in tutto|70 + 50|120 €\n#ognuna deve valere|120 ÷ 2|60 €\n#vendi della prima|70 − 60|10 €\nCon quei 10 € compri l'altra. Ogni scambio costa qualcosa, e chi copia l'indice lo paga."),
  spiega(("Che cos'è la revisione di un indice?",["il giorno in cui cambia l'elenco delle aziende","le regole sono scritte prima, a volte decide un comitato"]),
   ("Perché la lista di oggi inganna?",["chi è caduto non c'è più","chi è entrato era già salito"]),
   ("Quando la lista di oggi va bene?",["quando nessuna azienda è cambiata in tutto il periodo"]),
   ("Un indice segna 1.000 punti, e le sue aziende valgono insieme 500 milioni. Ne esce una da 20 milioni e ne entra una da 120. Quanti punti segna subito dopo il cambio?",r"\dfrac{600}{0{,}6}","1.000 punti","Cambiare la lista non è un guadagno, quindi i punti non si muovono. Si aggiusta il numero per cui si divide: è il **divisore**.\n#il divisore di prima|500 ÷ 1.000|0,5\n#il valore delle aziende, dopo|500 − 20 + 120|600 milioni\n#il divisore nuovo|600 ÷ 1.000|0,6\n#i punti, dopo|600 ÷ 0,6|1.000"))],
 adesso="La lista di oggi non dice chi è caduto per strada.",scena=[['vasoRotto','esce'],['porta',"l'indice"],['coppa','entra',1]],serve="Az1.8.1",
 fonti=[FTSE,NOV26,DIC26,TESLA1,TESLA3,TESLA4,SAMMON,APPLE],
 vero="Cerca «revisione FTSE MIB» con l'ultimo mese tra marzo, giugno, settembre e dicembre. Trovi chi è entrato e chi è uscito, o che nessuno è cambiato. Poi guarda il prezzo dei due nell'anno prima del cambio.")

# ------------------------------------------------------------------ 3. rispetto a che cosa
ck(10000*1.34,13400); ck(98+50,148); ck(148-50-100,-2); ck(12.55/12-1,.0458,.0001); ck(12.10/12-1,.0083,.0001); ck((3025+83.25-3017)/3017,.0302,.0001); ck(1.2*.9-1,.08); ck(-100/7100,-.0141,.0001); ck(12.10/(.75*1.05),15.37,.01); ck(1.3*.75-1,-.025); ck(100*.85514**2+850*.85514,800,.01); ck(tir([(0,-100),(1,-850),(2,800)],-.5,.5),-.14486,.0001)
L('Az1',8,3,
 stima("Marco ha messo 10.000 € in un fondo, cioè una cassa comune. Un esperto sceglie per tutti le azioni da comprare. Dopo un anno Marco ha 12.200 €. Suo cugino ha messo 10.000 € in tutte le grandi aziende di quella Borsa, senza scegliere: +34%.","Quanti euro ha Marco in meno di suo cugino?",0,4000,50,1200,200,"€",
  "1.200 €. Marco ha guadagnato, ma chi non ha scelto niente ha guadagnato di più.",esito="Ne ha in meno"),
 guarda(fig('colonne',x=["Marco","l'indice","l'app dice","davvero"],s=[["","g",[22,0,0,0]],["","m",[0,34,0,0]],["","n",[0,0,48,0]],["","c",[0,0,0,-2]]],et='+p0',leg=[['n','un conto con 50 € aggiunti'],['c','lo stesso conto, tolti i 50 €']],lab="Marco più 22 per cento, l'indice più 34. Un conto sembra salito del 48 per cento, ma ha perso il 2"),None,None),
 fai('scelta',"","","",
  scelte=dict(opz=[["Ada: +30%","Azioni americane. Il loro indice, con i dividendi, ha fatto +33%.","È il guadagno vero più alto dei quattro. Ma chi ha comprato tutte le grandi aziende americane, senza scegliere, ha avuto di più.\n#Ada meno il suo indice, in punti|30 − 33|−3",0],
   ["Ugo: il conto è salito del 40%","Aveva 5.000 €, ora ne ha 7.000. Il 2 gennaio ne ha aggiunti 2.100. Il suo indice ha fatto +5%.","Il conto è salito perché ci ha messo altri soldi. Le azioni hanno perso.\n#dopo il versamento|5.000 + 2.100|7.100 €\n#da lì a dicembre|7.000 − 7.100|−100 €\n#ogni euro ha reso|−100 ÷ 7.100|−1,4%",0],
   ["Lia: +18%","Azioni italiane, dividendi compresi. I soli prezzi dell'indice hanno fatto +16%, e i dividendi hanno aggiunto il 4%.","Il 18% di Lia conta i dividendi, quindi anche l'indice deve contarli.\n#l'indice, con i dividendi|16% + 4%|20%\n#Lia meno il suo indice, in punti|18 − 20|−2",0],
   ["Bruno: +9%","Azioni di piccole aziende italiane. L'indice delle piccole aziende, con i dividendi, ha fatto +6%.","Ha uno dei numeri più bassi. Ma è l'unico davanti al suo paragone.\n#Bruno meno il suo indice, in punti|9 − 6|3",1]],
   difendi=d3("Ada dice a Bruno: «Io ho fatto il 30%, tu il 9%. Le mie azioni le ho scelte meglio». Che cosa le risponde Bruno?",
    [("Il tuo mercato ha fatto più di te, il mio no",1),("Hai ragione, il 30% è più del 9%","È più alto, ma il merito è del mercato americano. Chi ha comprato tutto, senza scegliere, ha fatto il 33%."),("Il mio 9% è più sicuro del tuo 30%","Nessuno dei due numeri dice quanto è sicuro un investimento. Dice solo com'è andata quest'anno.")],
    "Ognuno va confrontato con il suo mercato.\n#Ada, in punti|30 − 33|−3\n#Bruno, in punti|9 − 6|3\nQuest'anno, dentro il suo mercato, ha scelto meglio Bruno."))),
 domanda("Un anno fa Nora ha comprato azioni di Velonda, azienda inventata che fa bici. Costavano 12 € l'una, ora 12,10, e hanno pagato 0,45 € di dividendo. Tolti costi e tasse, a lei resta il 3%. L'indice delle piccole aziende, con i dividendi, ha fatto il 14%. Di quanto Velonda è rimasta indietro?",
  [("Di 9,4 punti",1),("Di 13,2 punti","-"),("Di 11 punti","-")],"-","-"),
 nome("Indice di riferimento","-",
  [("Marco, in punti",r"\A{-12}=\B{22}-\C{34}"),("con le lettere",r"\A{e}=\B{r}-\C{r_B}")],
  [("e","il rendimento in eccesso, cioè quanto hai fatto più dell'indice. Sotto zero vuol dire che sei rimasto indietro"),("r","quanto hai reso tu, senza contare i soldi aggiunti"),("r_B","quanto ha reso l'indice di riferimento, il benchmark")],conto="Marco sta sotto di",
  esame=[("indice di riferimento","benchmark"),("rendimento in eccesso sull'indice","active return, excess return"),("rendimento ponderato per il tempo","time-weighted return"),("rendimento ponderato per il denaro","money-weighted return")]),
 piana=d3("Hai messo 5.000 € in un fondo, cioè una cassa comune che compra azioni. Dopo un anno sono 5.500 €. L'indice dello stesso mercato, con i dividendi, ha fatto +14%. Com'è andata, rispetto all'indice?",[("200 € in meno",1),("500 € in più","-"),("700 € in meno","-")],"-","-"),
 tosta=d3("Hai un conto con delle azioni, e vale 200 €. Sale a 240 €, poi aggiungi 60 €. A fine anno vale 270 €. Quanto ha reso un euro rimasto lì dall'inizio alla fine?",
  [("L'8%",1),("Il 35%","-"),("Circa il 4%","-")],"-","-"),
 fondo=[perche("Come si toglie l'effetto dei versamenti?",["conosci il valore del conto un attimo prima di ogni versamento","i soldi versati comprano subito azioni","non ci sono prelievi. Se ci fossero, si conterebbero con il segno meno"],
   [(r"f_1=\dfrac{V_1}{V_0}","fino al versamento: quanto è diventato ogni euro. V con lo zero è la partenza, V con l'uno il valore un attimo prima di versare"),(r"f_2=\dfrac{V_2}{V_1+F}","dopo il versamento F si riparte da una base nuova, fino al valore finale V con il due"),(r"R=f_1\cdot f_2-1","un euro rimasto sempre dentro ha vissuto tutti e due i pezzi"),(r"R=\prod_{k}\dfrac{V_k}{V_{k-1}+F_{k-1}}-1","con tanti versamenti: un pezzo per ognuno. Il simbolo grande vuol dire moltiplicali tutti")],
   "Mettiamo che 100 € salgano a 150 €, che tu ne versi altri 850, e che poi tutto perda il 20%.\n#dopo il versamento|150 + 850|1.000 €\n#alla fine|1.000 × (1 − 20%)|800 €\n#un euro rimasto sempre dentro|150 ÷ 100 × 800 ÷ 1.000|1,20 €\n#quindi ha reso|1,20 − 1|20%\n#tu, in euro|800 − 100 − 850|−150 €\nLe azioni hanno reso il 20%, e tu hai perso 150 €. Quasi tutti i tuoi soldi sono entrati appena prima della discesa.",
   "Quel 20% si chiama rendimento **ponderato per il tempo**. Giudica chi sceglie le azioni, perché lui non decide quando versi. Per giudicare com'è andata a te c'è quello **ponderato per il denaro**: un tasso solo, uguale nei due pezzi, che porta i tuoi versamenti alla cifra finale. Prova con 0,85514 per ogni pezzo, cioè circa −14,5%.\n#i 100 €, per due pezzi|100 × 0,85514^2|73,13 €\n#gli 850 €, per un pezzo|850 × 0,85514|726,87 €\n#+alla fine|somma|800,00 €"),
  quandono("Un anno sotto l'indice: e allora?","Il paragone fa nascere una domanda. La risposta sta nel perché. Le aziende di questi casi sono inventate.",
   [("Velonda: +4,6% contro il 14%","L'utile, cioè il guadagno dell'azienda, è cresciuto del 5%: un po' più del previsto. Dividi il prezzo di un'azione per il suo utile: vedi quante volte l'utile la paghi. Prova con 0,75 € di utile per azione un anno fa, il 5% in più oggi, e un prezzo di 12,10 €.\n#un anno fa|12 ÷ 0,75|16 volte\n#l'utile di adesso|0,75 × 1,05|0,7875 €\n#oggi|12,10 ÷ 0,7875|15,4 volte\nL'azienda va bene, e rispetto agli utili costa un po' meno. Il ritardo, da solo, non è un motivo per vendere."),
    ("Nordciclo, un'altra azienda di bici: −15% contro il 14%","L'utile è sceso da 21 a 12 milioni, e i debiti sono saliti.\n#l'utile cambia del|12 ÷ 21 − 1|−43%\nQui è cambiata l'azienda. Chi ha le azioni deve chiedersi se i motivi per cui le aveva comprate ci sono ancora."),
    ("Ivo ha tre piccole aziende tecnologiche","Mettiamo che il primo anno faccia +30%, e l'indice delle grandi +20%. Mettiamo che il secondo faccia −25%, e l'indice −10%.\n#Ivo, in due anni|1,30 × (1 − 25%) − 1|−2,5%\n#l'indice, in due anni|1,20 × (1 − 10%) − 1|8%\nIl primo anno sembrava bravo. Rischiava di più, e il suo paragone era quello sbagliato: grandi aziende contro piccole."),
    ("Un fondo che si sceglie l'indice alla fine","Se il paragone si decide dopo, se ne trova quasi sempre uno che ha fatto peggio. Per questo l'indice di riferimento si scrive prima, nel documento del fondo")],
   "Anche il nome di un indice può ingannare. L'**MSCI World** segue le aziende dei Paesi ricchi. Si chiama «mondo», ma il 30 giugno 2026 più di sette euro su dieci erano in aziende degli Stati Uniti. Non è il paragone giusto per un fondo di azioni europee."),
  spiega(("Che cos'è l'indice di riferimento?",["l'indice con cui confronti il tuo risultato","si sceglie prima, e deve seguire lo stesso mercato"]),
   ("Perché i versamenti vanno tolti?",["fanno salire il conto, ma vengono dalle tue tasche","se li conti come guadagno il risultato è falso"]),
   ("Quando un anno sotto l'indice non prova niente?",["quando l'azienda va come previsto","quando il paragone è di un altro mercato"]),
   ("Hai metà dei soldi in azioni italiane e metà in americane. L'indice italiano ha fatto +10%, quello americano, contato in euro, +4%. Qual è il paragone giusto per tutto?",r"0{,}5\times10\%+0{,}5\times4\%","7%","Il paragone deve avere le stesse parti dei tuoi soldi. Prova con 0,5, cioè metà per ciascuno.\n#la metà italiana|0,5 × 10%|5%\n#la metà americana|0,5 × 4%|2%\n#+in tutto|somma|7%\nSe hai fatto l'8% sei davanti, anche se l'indice italiano da solo ha fatto di più."))],
 adesso="Prima di dire «è andata bene» chiedo: rispetto a che cosa?",scena=[['pagella','+22%'],['metro','e gli altri?',1]],serve="Az1.8.1",
 fonti=[MSCI],
 vero="Apri la scheda di un fondo e cerca «benchmark», o «parametro di riferimento». Controlla due cose: se segue lo stesso mercato del fondo, e se conta i dividendi. Se li conta, di solito c'è scritto «total return».")

# ------------------------------------------------------------------ 4. le tasse, l'ordine e la perdita da usare
ck(5000-1000*.26,4740); ck(500*.26,130); ck(900-500,400); ck(200*.26+700*.26,234); ck((400-250)*.26,39); ck(400*.26,104); ck(1800*.26-(1800-600)*.26,156); ck((650-350)*.26,78); ck(650*.26-78,91); ck(1500*.26,390)
def amministrato(vendite,z=0):
    t=0
    for g in vendite:
        if g<0: z-=g
        else: u=min(z,g); z-=u; t+=(g-u)*.26
    return t,z
ck(amministrato([1000,-1000])[0],260); ck(amministrato([1000,-1000])[1],1000); ck(amministrato([-1000,1000])[0],0); ck(amministrato([500,-900])[1],900); ck(amministrato([-900,500])[1],400)
ck(amministrato([550,-700,600])[0],143); ck(amministrato([550,-700,600])[1],100); ck((550+600-700)*.26,117)
L('Az1',8,4,
 scommetti("Luca ha due gruppi di azioni, e nello stesso mese li vende tutti e due. Con uno guadagna 1.000 €, con l'altro ne perde 1.000. Su un guadagno così lo Stato prende il 26%, e la sua banca lo toglie appena lui vende.","Quanto gli toglie la banca, in tutto?",
  ["Niente: +1.000 e −1.000 fanno zero","260 €: la perdita non conta mai","Dipende da quale vende per primo"],2,
  "Dipende dall'ordine. Se vende prima le azioni in guadagno paga 260 €. Se vende prima quelle in perdita non paga niente.",esito="In realtà"),
 guarda(fig('tabella',righe=[["","Prima +1.000","Prima −1.000"],["Vendita","+1.000 €","−1.000 €"],["Tassa","−260 €","0 €"],["Vendita","−1.000 €","+1.000 €"],["Tassa","0 €","0 €"],["In tutto","−260 €","0 €"],["Da usare","1.000 €","0 €"]]),None,None),
 fai('conto',"","","",
  titolo="+500 € e −900 €, nei due ordini",conto=[
   scrivi("Primo ordine: vendi le azioni che guadagnano 500 €. Quanto ti toglie la banca?",130,"€",r=["Prima +500: tassa","130 €"],ok="Il 26% del guadagno.\n#la tassa|500 × 26%|130 €",no="Trova il 26% di 500: è 500 per 0,26.",tol=.011),
   passo("Poi vendi quelle che perdono 900 €. Che cosa succede ai 130 €?",[("Restano pagati, e la banca segna 900 € di perdita da usare",1),("Tornano sul conto","La banca non rifà i conti delle vendite già chiuse. La perdita vale solo per quello che viene dopo."),("Restano pagati, e la perdita sparisce","La perdita non sparisce. La banca la segna, e la usa sui guadagni di altre vendite, fino alla fine del quarto anno dopo.")],r=["Poi −900: da usare","900 €"],ok="La tassa è già andata allo Stato. La perdita arriva dopo, e aspetta il prossimo guadagno."),
   scrivi("Secondo ordine: vendi prima quelle che perdono 900 €, poi quelle che guadagnano 500 €. Quanto ti toglie la banca?",0,"€",r=["Prima −900: tassa","0 €"],ok="La perdita segnata è più grande del guadagno, e lo copre tutto. Non resta niente da tassare.",no="Al guadagno di 500 € si toglie la perdita già segnata. Resta qualcosa da tassare?",tol=.011),
   scrivi("Quanta perdita ti resta da usare?",400,"€",r=["Poi +500: da usare","400 €"],ok="Ne hai consumati 500 per coprire il guadagno.\n#da usare|900 − 500|400 €",no="Avevi 900 € di perdita segnata, e il guadagno ne ha consumata una parte.",tol=.011),
   passo("Nel primo ordine hai pagato 130 € in più. In cambio, che cosa hai?",[("500 € di perdita in più da usare",1),("Niente","Conta le perdite rimaste: 900 € da una parte, 400 € dall'altra."),("130 € che tornano a fine anno","Non torna niente da solo. Risparmi solo se vendi altre azioni in guadagno, entro la scadenza.")],r=["In più da usare","500 €",'tot'],ok="#in più da usare|900 − 400|500 €\n#al massimo ti fanno risparmiare|500 × 26%|130 €\nSe entro la scadenza guadagni abbastanza, i due ordini pareggiano. Se no, i 130 € sono persi.")]),
 domanda("Hai 900 € di perdita segnata in banca, da una vecchia vendita di azioni. Quest'anno incassi 200 € di dividendi, cioè la parte dei guadagni che le aziende danno ai soci. Poi vendi un fondo di azioni con 700 € di guadagno. La banca toglie il 26%. Quanto ti trattiene in tutto?",
  [("234 €",1),("0 €","-"),("52 €","-")],"-","-"),
 nome("Minusvalenza","-",
  [("prima il guadagno",r"\A{260}=\D{26\%}\times\B{1.000}"),("prima la perdita",r"\A{0}=\D{26\%}\times(\B{1.000}-\C{1.000})"),("con le lettere",r"\A{T}=\D{a}\,(\B{G}-\C{M})")],
  [("T","la tassa che la banca toglie quando vendi. Non va mai sotto zero"),("G","il guadagno di questa vendita di azioni"),("M","la perdita già segnata, che non hai ancora usato. Se ancora non c'è, vale zero"),("a","la parte che va allo Stato: 26%")],conto="Paga",
  esame=[("minusvalenza: la perdita di una vendita","capital loss"),("plusvalenza: il guadagno di una vendita","capital gain"),("compensare le perdite","loss offsetting, tax-loss harvesting"),("imposta di bollo","stamp duty")],
  regole=dict(anno=2026,x=["Una perdita si toglie dai guadagni di vendita di azioni, obbligazioni e titoli simili. Vale nell'anno della perdita e nei quattro dopo: una del 2026 scade il 31 dicembre 2030.",
    "Non si toglie mai da dividendi, interessi e guadagni di fondi. Al contrario sì: la perdita di un fondo si toglie dal guadagno su un'azione.",
    "Nel regime amministrato conta l'ordine, e solo dentro la stessa banca. Con la dichiarazione dei redditi conta il totale dell'anno, anche tra banche diverse.",
    "A parte c'è l'imposta di bollo: lo 0,20% l'anno sul valore dei tuoi investimenti. La paghi anche se hai perso."],fonti=[MINUS,C19,REGIMI,BOLLO])),
 piana=d3("La tua banca ha già segnato 250 € di perdita, da una vendita di azioni di marzo. A giugno vendi altre azioni e guadagni 400 €. Lo Stato prende il 26% di quello che resta. Quanto ti toglie la banca?",[("39 €",1),("104 €","-"),("0 €","-")],"-","-"),
 tosta=d3("Luca ha due banche. A marzo, nella prima, guadagna 1.800 € vendendo azioni. A ottobre, nella seconda, ne perde 600 vendendone altre. Se i conti li fanno le banche, ognuna vede solo i suoi. Se li fa lui, nella dichiarazione dei redditi, conta il totale dell'anno. Lo Stato prende il 26%. Quanto pagherebbe in meno facendoli lui?",
  [("156 €",1),("Niente: la perdita viene dopo","-"),("312 €","-")],"-","-"),
 fondo=[perche("Quanto costa vendere nell'ordine sbagliato?",["tutte le vendite sono di azioni, nello stesso anno e nella stessa banca","all'inizio dell'anno non c'è nessuna perdita da usare","\\(G_t\\) è il guadagno della vendita numero t, Z la perdita ancora da usare, a la parte che va allo Stato"],
   [(r"T_t=a\,\max(0,\;G_t-Z_{t-1})","regime amministrato: dal guadagno si toglie la perdita che c'era già. «max» vuol dire il più grande dei due: la tassa non scende sotto zero"),
    (r"T_{\text{banca}}=a\,\Big(\sum G-U\Big)","somma le vendite dell'anno. U sono le perdite che la banca ha fatto in tempo a usare"),
    (r"T_{\text{tu}}=a\,\Big(\sum G-\min\big(\textstyle\sum G,\sum L\big)\Big)","con la dichiarazione: le perdite L si usano tutte, fin dove arrivano i guadagni. «min» vuol dire il più piccolo dei due"),
    (r"T_{\text{banca}}-T_{\text{tu}}=a\,\Big(\min\big(\textstyle\sum G,\sum L\big)-U\Big)","fai la differenza. È la tassa pagata in anticipo, sulle perdite arrivate tardi")],
   "Mettiamo che tre vendite facciano, in ordine, +550 €, −700 € e +600 €.\n#la prima, con la banca|550 × 26%|143 €\n#la terza è coperta: da usare restano|700 − 600|100 €\n#con la dichiarazione|(550 + 600 − 700) × 26%|117 €\n#la differenza|143 − 117|26 €\nCon la formula si guardano le perdite. I guadagni sono più grandi, quindi potevano servire tutte. La banca ne ha usate 600.\n#i guadagni|550 + 600|1.150 €\n#la differenza|(700 − 600) × 26%|26 €",
   "La differenza non è per forza persa. Con la banca restano 100 € di perdita da usare: se guadagni ancora entro quattro anni, la recuperi. E chi usa la dichiarazione deve tenere i conti di ogni vendita, e paga l'anno dopo."),
  quandono("Che cosa copre una perdita, e che cosa no","La legge mette i guadagni in due cassetti. In uno ci sono i **redditi diversi**, cioè i guadagni e le perdite di vendita. Nell'altro i **redditi di capitale**: interessi, dividendi e guadagni dei fondi. Le perdite stanno sempre nel primo, e coprono solo quello.",
   [("Dividendi, con 1.000 € di perdita segnata","Pagano tutto. Su 100 € incassati:\n#la tassa|100 × 26%|26 €"),
    ("Il guadagno di un fondo o di un ETF, cioè un fondo che si compra in Borsa","Paga tutto anche lui, per la stessa ragione. La sua perdita invece va nell'altro cassetto, e copre il guadagno su un'azione"),
    ("La perdita su un titolo di Stato, cioè un prestito allo Stato: ne conta il 48,08%","Conta meno, perché anche il suo guadagno è tassato di meno.\n#di 1.000 € persi ne valgono|1.000 × 48,08%|480,80 €\n#al massimo risparmi|480,80 × 26%|125 €"),
    ("Cambi banca","La perdita segnata non passa da sola: vale nel conto dove è nata. Se chiudi quel conto, la banca ti dà un foglio che la certifica, e la porti nel nuovo"),
    ("Le criptovalute","Hanno un cassetto solo loro: le perdite coprono solo altri guadagni in cripto")],
   "Poi c'è l'**imposta di bollo**, che non guarda né guadagni né perdite: guarda quanto valgono i tuoi investimenti. Prova con lo 0,20% di ogni anno.\n#su 3.000 € di azioni|3.000 × 0,20%|6 €\nLa paghi anche nell'anno in cui hai perso."),
  spiega(("Che cos'è una minusvalenza?",["la perdita di una vendita","si toglie da certi guadagni, quell'anno e nei quattro dopo"]),
   ("Perché con la banca l'ordine conta?",["la tassa si paga a ogni vendita","la banca può usare solo le perdite già segnate"]),
   ("Quando l'ordine non conta?",["dentro lo stesso anno, se fai tu la dichiarazione","quando il guadagno è di un fondo: non si copre comunque"]),
   ("Nel 2026 perdi 2.000 € su un'azione. Nel 2027 guadagni 900 € vendendone altre, nel 2029 altri 800. Nel 2031 guadagni 1.500 €. I conti li fa la banca. Quanto paghi nel 2031?",r"26\%\times1.500","390 €","I 900 e gli 800 € sono coperti.\n#da usare restano|2.000 − 900 − 800|300 €\nMa la perdita del 2026 scade alla fine del quarto anno dopo.\n#l'ultimo anno buono|2026 + 4|2030\nNel 2031 quei 300 € non valgono più, e il guadagno si tassa intero.\n#la tassa|1.500 × 26%|390 €"))],
 adesso="Con la banca che fa i conti, una perdita copre solo i guadagni che vengono dopo.",scena=[['calcolatrice','26%'],['cassetto','la perdita',1],['calendario','4 anni']],serve="Az1.8.3",
 fonti=[MINUS,C19,REGIMI,BOLLO],
 vero="Se hai un conto titoli, cioè il conto dove stanno azioni e fondi, cerca nell'app «minusvalenze» o «posizione fiscale». Per ogni perdita dovresti trovare la cifra e l'anno in cui scade. Se non c'è, chiedila alla banca.")

# ---- l'ingresso del capitolo e le consegne degli esercizi
racconto('Az1',8,"Siamo sulla torre dei cronometristi. Rally ha appena finito il giro, guarda il suo tempo e alza le braccia. Nessuno gli ha ancora detto il tempo degli altri.",
 ["leggere un indice, con e senza i dividendi","dire se è andata bene, con il paragone giusto","capire quanto resta dopo le tasse, e dove finiscono le perdite"])
consegna('Az1-8-1',"Decidi che cosa fare dei dividendi, e trova il primo anno in cui torni almeno a 1.000 €","Avevi messo 1.000 € in azioni. I prezzi sono scesi del 30% e poi non si sono più mossi. Ogni anno le aziende pagano ai soci il 5% del prezzo.","almeno 1.000 €, nel minor numero di anni")
consegna('Az1-8-2',"Tocca i sei fatti nell'ordine in cui succedono","Lumera è un'azienda inventata che fa lampade. Sta per entrare in un indice, cioè in una lista di grandi aziende. Tanti fondi, cioè casse comuni, copiano quella lista: devono avere le stesse aziende.","sei fatti in fila")
consegna('Az1-8-3',"Chi ha scelto meglio le azioni, dentro il suo mercato? Toccalo","Quattro persone, lo stesso anno. Per ognuna togli i soldi aggiunti, poi fai la differenza con il suo indice, dividendi compresi. Hai finito quando trovi l'unica che è davanti.")
consegna('Az1-8-4',"Fai le stesse due vendite nei due ordini, e scopri che cosa cambia","I conti delle tasse li fa la banca, a ogni vendita: prende il 26% del guadagno, tolte le perdite che ha già segnato. All'inizio non ne ha nessuna.","cinque conti, e due ordini a confronto")
