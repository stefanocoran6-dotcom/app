"""So1, capitolo 1, «Se lavoro per conto mio, quanto mi resta?». Lo studio sopra il porto.
Che cosa invecchia: contributi 26,07%, minimi di artigiani e commercianti, soglia e aliquote del forfettario (nella 1 e nella 2, ogni gennaio e febbraio); le date dei versamenti (nella 2, ogni maggio);
il tasso di mora 10,40% (nella 3, ogni gennaio e luglio); ISCRO e disoccupazione (nella 4, ogni giugno e gennaio). La legge di bilancio 2027 può alzare la soglia di 85.000 €: al 28 dicembre 2026 il Senato non ha ancora votato.
Livia, Nino, gli altri lavoratori e tutti i loro importi sono inventati. Euro interi in tutta la lezione, i centesimi solo in «A fondo»."""
from scrivi import *
LEGGE=("Agenzia delle Entrate, il testo della legge sul regime forfettario (L. 190/2014, commi 54-89)","https://www.agenziaentrate.gov.it/portale/documents/20143/241330/commi%2054_%2089_LEGGE%2023%20dicembre%202014.pdf/e5221678-d627-821c-fc47-d3c5be04f123")
CIRC32=("Agenzia delle Entrate, circolare 32/E del 5 dicembre 2023: soglie di 85.000 e 100.000 €","https://www.agenziaentrate.gov.it/portale/documents/20143/5718712/Circolare_n_32_Regime+forfetario_05_12_2023.pdf")
QUOTE=("Fisco e Tasse, la tabella delle quote per attività (legge 145/2018, allegato 2)","https://www.fiscoetasse.com/files/17591/tassazione-regime-forfettario-allegato2.pdf")
GS=("INPS, gestione separata: le aliquote del 2026 (circolare 8/2026)","https://www.inps.it/it/it/inps-comunica/notizie/dettaglio-news-page.news.2026.02.gestione-separata-le-aliquote-contributive-per-il-2026.html")
ART=("INPS, artigiani e commercianti: i contributi del 2026 (circolare 14/2026)","https://www.inps.it/it/it/inps-comunica/notizie/dettaglio-news-page.news.2026.02.gestioni-artigiani-e-commercianti-i-contributi-per-il-2026.html")
RID=("Informazione Fiscale, la riduzione del 35% per i forfettari artigiani e commercianti","https://www.informazionefiscale.it/riduzione-contributi-inps-forfettari-regime-agevolazioni")
DETR=("Informazione Fiscale, la detrazione per chi lavora in proprio","https://www.informazionefiscale.it/detrazioni-lavoro-autonomo-calcolo-importo-tabella")
FORF27=("Informazione Fiscale, il regime forfettario nella legge di bilancio 2027","https://www.informazionefiscale.it/regime-forfettario-2027-regole-iva-imposte-redditi")
ALOSA=("Alosa, università di Bologna, «Estimating the elasticity of turnover from bunching», marzo 2023 (in inglese)","https://amsacta.unibo.it/id/eprint/7294/")
SCAD=("Informazione Fiscale, saldo e acconto dei forfettari nel 2026","https://www.informazionefiscale.it/forfettari-scadenza-flat-tax-saldo-acconto-2026-imposta-sostitutiva")
SCAD2=("Euroconference News, le scadenze di versamento dei forfettari","https://www.ecnews.it/fiscale/in-pratica/guida-agli-adempimenti/contribuenti-forfettari-le-scadenze-di-versamento-delle-imposte/")
QRR=("INPS, contributi nella dichiarazione dei redditi 2026 (circolare 62/2026)","https://www.inps.it/it/it/inps-comunica/notizie/dettaglio-news-page.news.2026.05.artigiani-commercianti-e-gestione-separata-indicazioni-sul-quadro-rr.html")
F24=("Agenzia delle Entrate, codice tributo 1792: saldo dell'imposta del regime forfettario","https://www1.agenziaentrate.gov.it/servizi/codici/ricerca/SezioneErario.php?CT=1792")
PREV=("PMI.it, imposte pagate in ritardo o in meno: sanzioni e ravvedimento","https://www.pmi.it/impresa/contabilita-e-fisco/496496/versamenti-imposte-redditi-ritardo-ravvedimento.html")
MENTE=("Olsen e altri, «Mental accounting of income tax and value added tax among self-employed business owners», Journal of Economic Psychology, 2019 (in inglese)","https://research.tilburguniversity.edu/en/publications/mental-accounting-of-income-tax-and-value-added-tax-among-self-em/")
MORA=("Ministero della Giustizia, ritardo nei pagamenti: termini, interessi, 40 €","https://www.giustizia.it/giustizia/page/it/come_fare_per_avvio_gestione_chiusura_impresa_ritardo_pagamenti")
TASSO=("Fiscal Focus, interessi di mora al 10,40% dal 1° luglio 2026","https://www.fiscal-focus.it/quotidiano/il-quotidiano/articoli-fisco/ritardi-nei-pagamenti-interessi-di-mora-al-10-40-dal-1deg-luglio-2026,3,186713")
L81=("Legge 81/2017, articolo 3: le clausole che non valgono, con commento","https://brocardi.it/lavoro-agile/capo-i/art3.html")
OCC=("Fisco e Tasse, lavoro occasionale nel 2026: ritenuta e contributi","https://www.fiscoetasse.com/approfondimenti/17508-lavoro-autonomo-occasionale-2026-limit-tasse-e-contributi-inps.html")
BOLLO=("Informazione Fiscale, il bollo sulle fatture elettroniche dei forfettari","https://www.informazionefiscale.it/bollo-fatture-elettroniche-forfettario")
QUICK=("Barrot e Nanda, «The Employment Effects of Faster Payment», Journal of Finance, dicembre 2020 (in inglese)","https://spiral.imperial.ac.uk/entities/publication/327d31db-c9a9-46cb-ae56-636974afbc19")
NASPI=("INPS, scheda NASpI: requisiti e durata","https://www.inps.it/it/it/dettaglio-scheda.it.schede-servizio-strumento.schede-servizi.50593.naspi-indennit-mensile-di-disoccupazione.html")
ISCRO=("INPS, ISCRO 2026: condizioni, importi e date, giugno 2026","https://www.inps.it/it/it/inps-comunica/notizie/dettaglio-news-page.news.2026.06.iscro-2026-online-il-servizio-per-la-domanda.html")
INDIA=("Università di Princeton, lo studio sui coltivatori di canna da zucchero, 29 agosto 2013 (in inglese)","https://www.princeton.edu/news/2013/08/29/poor-concentration-poverty-reduces-brainpower-needed-navigating-other-areas-life")
CRITICA=("Wicherts e Scholten, «Comment on Poverty Impedes Cognitive Function», Science, dicembre 2013 (in inglese)","https://repository.tilburguniversity.edu/items/8385a59e-2f89-4fb8-8608-f0fb13b371a4")
THAI=("Paxson, «Consumption and Income Seasonality in Thailand», Journal of Political Economy, 1993 (in inglese)","https://ideas.repec.org/a/ucp/jpolec/v101y1993i1p39-72.html")
# ------------------------------------------------------------------ 1. quanto è tuo
k=.2607; c=.78
def netto(F,t,s=0): B=F*c; return B,B*k,(B-B*k)*t,F-B*k-(B-B*k)*t-s
for F,t,s,v in((3000,.15,0,(2340,610.04,259.49,2130.47)),(3000,.15,250,(2340,610.04,259.49,1880.47)),(1800,.15,0,(1404,366,156,1278)),(4500,.15,0,(3510,915,389,3196)),(2000,.05,0,(1560,407,58,1535)),(1000,.05,0,(780,203,29,768))):
    for a,b in zip(netto(F,t,s),v): ck(a,b,.5)
ck(3196-1200,1996); ck(1880/3000,.627,.001); ck(70+100+80,250); ck(45+700+1135,1880); ck(610+260+250+1880,3000)
def forf(F,s): return netto(F,.15,s)[3]
def ordi(F,s): R=F-s; K=R*k; return F-s-K-max(0,(R-K)*.23-(500+765*(28000-R)/22500))
ck(forf(30000,3000),18304.68,.01); ck(ordi(30000,3000),15904.05,.01); ck(forf(30000,8170),ordi(30000,8170),6); ck(8170/30000,.272,.001); ck(forf(33000,3000),20435.14,.01); ck(20435.14/12,1702.93); ck(1700*13/12,1841.67)
ck(4611.64*.65,2997.57,.01)
L('So1',1,1,
 stima("Livia fa la grafica e lavora in proprio: non ha uno stipendio, la pagano i clienti. A marzo uno le ha dato 3.000 €. Sul conto ci sono tutti. Per lavorare spende 250 € al mese.","Tolti i soldi per la pensione, le tasse e le spese di lavoro, quanti restano a lei?",1000,3000,20,1880,120,"€",
  "1.880 €, cioè 63 ogni 100. Gli altri sono sul suo conto, ma hanno già un'altra strada.",esito="Le restano"),
 guarda(barre([["Il cliente paga",[[3000,'g']],"3.000 €"],["Lo Stato ne conta",[[2340,'a']],"2.340 €"],["Contributi",[[610,'l'],[1730,'a']],"610 €"],["Imposta",[[260,'c'],[1470,'a']],"260 €"],["Alla fine",[[1880,'m'],[250,'n'],[260,'c'],[610,'l']],"suoi 1.880 €"]],max=3000,leg=[['a',"la parte che lo Stato conta"],['l',"contributi"],['c',"imposta"],['n',"spese di lavoro"],['m',"di Livia"]]),None,None),
 fai('secchi',"","","",secchi=["Contributi","Imposta","Spese di lavoro","Miei"],scene=[
  ["610 € all'INPS, per la sua pensione",0,"È il 26,07% della parte che lo Stato conta."],
  ["70 € per il programma con cui disegna",2,"Senza quel programma non può consegnare il lavoro."],
  ["260 €: il 15% di quello che resta dopo i contributi",1,"È la tassa sul suo guadagno. Qui ne paga una sola, al posto di tutte le altre."],
  ["45 € di cena con gli amici",3,"Non serve per lavorare. È una spesa sua, e la paga con i soldi suoi."],
  ["100 € al commercialista",2,"Le tiene i conti e le prepara la dichiarazione. È una spesa che fa per lavorare."],
  ["700 € di affitto di casa",3,"È la casa dove vive. Esce dai suoi soldi, come per chi ha uno stipendio."],
  ["80 € di rata del computer",2,"Lo usa per lavorare. Le tasse però non scendono: il forfait conta sempre 22 € ogni 100."],
  ["1.135 € che non hanno ancora un nome",3,"Li spende o li mette via: questi li decide lei."]]),
 domanda("Un maestro di chitarra lavora in proprio e a maggio incassa 1.800 €. Lo Stato conta 78 € ogni 100. Su quella parte i contributi sono il 26,07%. Su quello che resta paga il 15%. Quanto gli rimane, prima delle spese di lavoro?",
  [("1.278 €",1),("1.530 €","-"),("1.061 €","-")],"-","-"),
 nome("Regime forfettario","-",
  [("con i numeri",r"\A{2.130}=\B{3.000}-\C{610}-\D{260}"),("con le lettere",r"\A{R}=\B{I}-\C{C}-\D{T}"),("i contributi",r"\C{C}=26{,}07\%\times78\%\times\B{I}"),("l'imposta",r"\D{T}=15\%\times(78\%\times\B{I}-\C{C})")],
  [("R","quello che resta, prima delle spese di lavoro"),("I","quello che hai incassato"),("C","i contributi, cioè i soldi per la pensione"),("T","l'imposta: per i primi cinque anni di un'attività nuova può essere il 5%")],"Tolte anche le 250 € di spese, a Livia restano 1.880 €.",
  esame=[("coefficiente di redditività: la parte degli incassi che lo Stato conta come guadagno","deemed profit rate"),("reddito imponibile: la cifra su cui si calcola l'imposta","taxable income"),("imposta sostitutiva: una sola imposta al posto di altre","substitute tax"),("aliquota effettiva: quello che paghi, diviso quello che hai incassato","effective tax rate")],
  regole=dict(anno=2026,x=["Sono le regole del 2026: gli importi cambiano, il modo di fare il conto resta.","Lo Stato conta 78 € ogni 100 per molte professioni e per chi insegna, 40 per negozi, bar e alberghi, 86 per le costruzioni, 67 per molte altre attività.","L'imposta è il 15%. È il 5% per i primi cinque anni, a ogni età, se l'attività è davvero nuova.","Il 26,07% è della gestione separata dell'INPS. Chi ha un albo di solito versa alla sua cassa. Artigiani e commercianti pagano un minimo, anche con incassi a zero.","Fino al 2026 si poteva incassare al massimo 85.000 € l'anno. Si discute di alzare il limite: guarda quello dell'anno in cui leggi."],fonti=[LEGGE,CIRC32,QUOTE,GS,ART,FORF27])),
 piana=d3("Una traduttrice è al primo anno in proprio, e paga il 5% di imposta. Incassa 2.000 €. Lo Stato ne conta 1.560. I contributi sono 407 €. Quanto le resta, prima delle spese?",[("1.535 €",1),("1.900 €","-"),("1.593 €","-")],"-","-"),
 tosta=d3("Un consulente in proprio incassa 4.500 € e nello stesso mese compra un computer da 1.200 €. Vale il forfait: 78 € contati ogni 100, contributi al 26,07%, imposta al 15%. Quanto gli resta, tolto anche il computer?",[("1.996 €",1),("2.344 €","-"),("3.196 €","-")],"-","-"),
 fondo=[perche("Quanto resta di ogni 100 € incassati?",["c è la parte degli incassi che lo Stato conta, k i contributi, t l'imposta","i contributi si pagano nello stesso anno in cui maturano: è un anno «a regime»","vale nella gestione separata, dove non c'è un contributo minimo"],
   [(r"B=c\,F","F sono gli incassi di un anno, B la parte contata. In un corso si chiama reddito imponibile lordo"),(r"K=k\,B","K sono i contributi: si calcolano su B, non su F"),(r"T=t\,(B-K)=t\,(1-k)\,B","T è l'imposta. I contributi si tolgono prima, quindi si paga solo sulla parte 1 − k"),(r"\dfrac{K+T}{F}=c\,\big[k+t\,(1-k)\big]","sommi e dividi per gli incassi. F sparisce: la percentuale è uguale per chi incassa poco e per chi incassa molto. È l'**aliquota effettiva**"),(r"N=F\,\big(1-c\,[k+t\,(1-k)]\big)-S","N è quello che resta. S sono le spese vere: riducono N per intero, ma non riducono né K né T")],
   "Con i numeri di Livia: c = 78%, k = 26,07%, t = 15%.\n#imposta, su ogni euro contato|15% × (1 − 26,07%)|11,09%\n#contributi e imposta insieme|26,07% + 11,09%|37,16%\n#su ogni euro incassato|78% × 37,16%|28,98%\n#resta|100% − 28,98%|71,02%\n#su 3.000 €|3.000 × 71,02%|2.130,60 €\nSenza arrotondare le percentuali sono 2.130,47 €.",
   "La formula è una retta solo finché non c'è un minimo. Un commerciante paga almeno 4.611,64 € l'anno: se incassa poco, la sua percentuale sale. E al limite degli 85.000 € c'è un salto, perché un euro in più cambia le regole di tutto l'anno dopo."),
  quandono("Quando il forfait non conviene","Nel **regime ordinario**, quello normale, togli dagli incassi le spese vere, una per una. Poi paghi l'IRPEF, l'imposta di tutti: qui il 23%, meno uno sconto per chi lavora. Prova con 30.000 € l'anno, senza le imposte di Regione e Comune.",
   [("Spese vere 3.000 €, con il forfait","#la parte contata|30.000 × 78%|23.400 €\n#contributi|23.400 × 26,07%|6.100 €\n#imposta|(23.400 − 6.100) × 15%|2.595 €\n#resta|30.000 − 3.000 − 6.100 − 2.595|18.305 €"),
    ("Spese vere 3.000 €, regime ordinario","#incassi meno spese|30.000 − 3.000|27.000 €\n#contributi|27.000 × 26,07%|7.039 €\n#IRPEF|(27.000 − 7.039) × 23%|4.591 €\n#lo sconto|500 + 765 × (28.000 − 27.000) ÷ 22.500|534 €\n#resta|27.000 − 7.039 − 4.591 + 534|15.904 €"),
    ("Spese vere sopra il 27% degli incassi","Il forfait conta 22 € di spese ogni 100. Eppure il pareggio arriva più in là, perché la sua imposta è più bassa. Mettiamo 8.170 € di spese: i due sistemi lasciano quasi la stessa cifra.\n#sugli incassi|8.170 ÷ 30.000|27%\nCon spese più alte vince il regime ordinario."),
    ("Livia e un'amica assunta","Livia incassa 3.000 € per 11 mesi, e ne spende 250 per 12. L'amica prende 1.700 € per 13 mensilità.\n#gli incassi di Livia|3.000 × 11|33.000 €\n#le restano, dopo le spese|33.000 × 71,02% − 250 × 12|20.437 €\n#al mese, su 12|20.437 ÷ 12|1.703 €\n#l'amica, al mese|1.700 × 13 ÷ 12|1.842 €\nL'amica ha anche ferie e malattia pagate, e il TFR, cioè i soldi di fine lavoro."),
    ("Un commerciante in un anno magro","Incassa 10.000 €, e lo Stato ne conta 40 ogni 100. Il minimo per la pensione è 4.612 €. Se è forfettario può chiedere all'INPS il 35% in meno.\n#la parte contata|10.000 × 40%|4.000 €\n#il minimo ridotto|4.612 × (1 − 35%)|2.998 €\nMa chi versa meno avrà anche meno pensione.")],
   "Vicino a un limite le persone si fermano. Francesco Alosa, università di Bologna, ha guardato i dati ISTAT di tutti gli autonomi italiani dal 2012 al 2019: sotto la soglia ce ne sono più del normale. Gli economisti chiamano **notch**, tacca, un limite così. Quanto dipenda da meno lavoro e quanto da incassi non dichiarati si discute ancora."),
  spiega(("Che cos'è il regime forfettario?",["un modo semplice di pagare le tasse per chi incassa poco","le spese si contano a percentuale fissa, uguale per tutti quelli che fanno lo stesso lavoro"]),
   ("Perché i contributi pesano più dell'imposta?",["si calcolano per primi, sulla parte contata intera","26,07% contro 15%, e il 15% si prende su quello che resta"]),
   ("Quando il forfait non conviene?",["quando le spese vere sono molto più alte di quelle contate","quando hai tante spese da scalare, e con il forfait non si possono togliere"]),
   ("Una guida incassa 1.500 €. Lo Stato ne conta 78 ogni 100. Quanto sono i contributi, al 26,07%?",r"1.500\times78\%\times26{,}07\%","305 €","La percentuale si prende sulla parte contata, non sull'incasso.\n#la parte contata|1.500 × 78%|1.170 €\n#i contributi|1.170 × 26,07%|305 €\n#ogni 100 € incassati|305 ÷ 1.500 × 100|20 €"))],
 adesso="Quello che incasso non è tutto mio. Prima tolgo, poi conto.",scena=[['banchetto','lo studio'],['portafoglio','3.000 €'],['forbici','quanti suoi?',1]],serve="Ba1.3.1",
 fonti=[LEGGE,QUOTE,GS,ART,RID,DETR,ALOSA],
 vero="Prendi l'ultima cifra che ti hanno pagato, tua o di qualcuno che lavora in proprio con il forfait al 15% e quota 78. Togli 29 € ogni 100: sono contributi e imposta. Su 500 € fanno 145, e ne restano 355. Se invece hai uno stipendio, guarda quanto ti hanno già tolto sulla busta paga.")
ck(500*.29,145)

# ------------------------------------------------------------------ 2. saldo e acconto
def anni(F,t): K=F*c*k; T=F*c*t; a=.4*K+.5*T; return K,T,K+T,a,K+T+a,K+T+2*a
for x,y in zip(anni(30000,.05),(6100.38,1170,7270.38,3025.15,10295.53,13320.68)): ck(x,y,.01)
for x,y in zip(anni(12000,.05),(2440.15,468,2908.15,1210.06,4118.21,5328.27)): ck(x,y,.01)
for x,y in zip(anni(20000,.15),(4066.92,2340,6406.92,2796.77,9203.69,12000.46)): ck(x,y,.01)
g=lambda q,n:25*q*n
for q,a,b in((10,-5795,-7570),(20,-1295,-1820),(24,505,480),(25,955,1055)): ck(g(q,18)-10295,a); ck(g(q,23)-13320,b)
ck(g(23,23)-13320,-95); ck(g(24,22)-13320,-120); ck(g(25,22)-13320,430); ck(13320/7270,1.83); ck(10295/2500,4.12)
qg=lambda t:c*(1.4*k+1.5*t)/1.5; qn=lambda t:c*(1.8*k+2*t)*12/23; ck(qg(.05),.2288,.0001); ck(qn(.05),.2317,.0001); ck(qg(.15),.3068,.0001); ck(qn(.15),.3131,.0001); ck(c*(k+.05*(1-k)),.2322,.0001); ck(c*(k+.15*(1-k)),.2898,.0001)
ck(6100.38+.8*6100.38,10980.68,.01); ck(.05*(23400-10980.68),620.97,.01); ck(1170-620.97,549.03,.01); ck(15000*c*k,3050.19,.01); ck(.8*6100.38,4880.30,.01)
L('So1',1,2,
 stima("Torniamo al primo anno di Livia, che fa la grafica in proprio. Incassa 2.500 € al mese, e per dodici mesi nessuno le chiede niente. Per quell'anno deve 7.270 €, tra pensione e tasse. Si pagano a giugno dell'anno dopo.","Quanto le chiedono, in tutto, quel giugno?",5000,15000,100,10295,400,"€",
  "10.295 €. Ci sono i 7.270 dell'anno finito, più un anticipo sull'anno nuovo.",esito="Le chiedono"),
 guarda(fig('colonne',n=["1","24"],s=[["","m","2500"],["","c","se(t==18,-10295,se(t==23,-3025,0))"]],xl=[["1","1° anno"],["13","2° anno"],["18","giu"],["23","nov"]],leg=[['m',"2.500 € che entrano ogni mese"],['c',"quello che paga per pensione e tasse"]],lab="Due anni di Livia: incassi ogni mese, e due pagamenti, a giugno e a novembre del secondo anno"),None,None),
 fai('leva',"","","",ob="il cassetto regge giugno e novembre",
  leva=dict(nome="Metti via, ogni 100 € incassati",min=0,max=40,step=1,da=0,u='e0',calc=dict(g="18*25*x-10295",n="23*25*x-13320"),
   val=[["Dopo giugno","g","e0"],["Dopo novembre","n","e0"]],ok="g>=0 & n>=0",a=24,
   fig=fig('colonne',n=["1","23"],s=[["","m","25*x*t-se(t>=18,10295,0)-se(t>=23,3025,0)"]],min=-13400,max=17000,xl=[["1","gennaio"],["18","giu"],["23","nov"]],leg=[['m',"nel cassetto"],['c',"mancano"]],lab="Quanto c'è nel cassetto, mese per mese"))),
 domanda("Un'insegnante di yoga ha finito il suo primo anno in proprio. Per quell'anno deve 2.440 € di contributi e 468 € di imposta. A giugno paga tutto, più l'acconto per l'anno nuovo: il 40% dei contributi e il 50% dell'imposta. Quanto le serve a giugno?",
  [("4.118 €",1),("2.908 €","-"),("5.328 €","-")],"-","-"),
 nome("Saldo e acconto","-",
  [("giugno, con i numeri",r"\A{10.295}=\B{7.270}+\C{3.025}"),("con le lettere",r"\A{G}=\B{S}+\C{A}"),("l'acconto",r"\C{A}=40\%\times C+50\%\times T")],
  [("G","quello che paghi a giugno"),("S","il saldo: quello che manca da pagare per l'anno finito"),("A","il primo acconto per l'anno nuovo. A novembre ne arriva un altro uguale"),("C","i contributi dell'anno finito"),("T","l'imposta dell'anno finito")],conto="Le chiedono",
  esame=[("saldo: quello che manca per l'anno finito","balance of tax due"),("acconto: una parte pagata prima che l'anno finisca","advance tax payment"),("metodo storico: l'acconto calcolato sull'anno prima","prior-year method"),("metodo previsionale: l'acconto calcolato su quanto pensi di guadagnare","current-year estimate")],
  regole=dict(anno=2026,x=["Le date normali sono il 30 giugno e il 30 novembre. Nel 2026 giugno è slittato al 20 luglio: ogni anno si controlla.","Imposta del forfettario: saldo più metà acconto a giugno, l'altra metà a novembre. Se dovevi meno di 51,65 € non c'è acconto, e fino a 257,52 € si paga una volta sola, a novembre.","Contributi della gestione separata: l'acconto è l'80% dell'anno prima, in due parti da 40.","Artigiani e commercianti pagano i contributi minimi già dal primo anno, in quattro rate."],fonti=[SCAD,SCAD2,QRR,GS])),
 piana=d3("Per l'anno finito devi 3.000 € di contributi e 600 di imposta. A giugno paghi questi, più il 40% dei contributi e il 50% dell'imposta per l'anno nuovo. Quanto ti serve?",[("5.100 €",1),("3.600 €","-"),("7.200 €","-")],"-","-"),
 tosta=d3("Un grafico incassa 20.000 € nel primo anno in proprio e pensa di incassarne altrettanti nel secondo. Non ha diritto al 5%: paga il 15%. Per il primo anno deve 4.067 € di contributi e 2.340 di imposta. Quanto paga in tutto nel secondo anno, tra giugno e novembre?",[("Circa 12.000 €",1),("Circa 9.200 €","-"),("Circa 6.400 €","-")],"-","-"),
 fondo=[perche("Quale parte di ogni incasso va messa via?",["F sono gli incassi di un anno, uguali tutti i mesi e uguali nei due anni","c è la parte contata, k i contributi, t l'imposta. Nel primo anno non hai versato contributi, quindi non li togli","q è la parte che metti via da ogni incasso, dal primo mese"],
   [(r"D=c\,F\,(k+t)","D è il dovuto del primo anno: diventa il saldo di giugno"),(r"D+0{,}4\,k\,cF+0{,}5\,t\,cF=cF\,(1{,}4\,k+1{,}5\,t)","a giugno aggiungi il primo acconto: 40% dei contributi, 50% dell'imposta"),(r"q\cdot\tfrac{18}{12}F\ \ge\ cF\,(1{,}4\,k+1{,}5\,t)","a giugno hai già 18 incassi mensili, cioè 18 dodicesimi di F. Quello che hai messo via deve bastare"),(r"q_{giu}=\tfrac{12}{18}\,c\,(1{,}4\,k+1{,}5\,t)","F sparisce: la parte da mettere via non dipende da quanto incassi"),(r"q_{nov}=\tfrac{12}{23}\,c\,(1{,}8\,k+2\,t)","a novembre hai 23 incassi e hai pagato saldo e due acconti. Vince la più grande tra le due parti")],
   "Con c = 78%, k = 26,07% e t = 5%.\n#giugno, la parentesi|1,4 × 26,07% + 1,5 × 5%|44%\n#giugno, la parte|12 ÷ 18 × 78% × 44%|22,88%\n#novembre, la parentesi|1,8 × 26,07% + 2 × 5%|56,93%\n#novembre, la parte|12 ÷ 23 × 78% × 56,93%|23,17%\nServe il 23,17%: per questo il 23% non basta e il 24 sì. Con t = 15%:\n#novembre, la parentesi|1,8 × 26,07% + 2 × 15%|76,93%\n#novembre, la parte|12 ÷ 23 × 78% × 76,93%|31,31%",
   "Dal terzo anno in poi, se gli incassi non cambiano, la parte da mettere via è c per [k + t(1 − k)]: 23,22% con il 5% e 28,98% con il 15%. L'acconto non è una tassa in più. Sposta avanti di un anno il pagamento, e pesa tutto nel secondo anno."),
  quandono("Se il secondo anno è diverso dal primo","L'acconto si calcola sull'anno prima. È il **metodo storico**: comodo, ma non sa come sta andando adesso.",
   [("I contributi pagati si tolgono","Nel secondo anno Livia versa 6.100,38 € di saldo e 4.880,30 di acconti. Si tolgono dalla parte contata, 23.400 €. Di imposta aveva già anticipato 1.170 €.\n#i contributi versati|6.100,38 + 4.880,30|10.980,68 €\n#resta da tassare|23.400 − 10.980,68|12.419,32 €\n#l'imposta, al 5%|12.419,32 × 5%|620,97 €\n#a credito|1.170 − 620,97|549,03 €\nI 549,03 € si scalano dai pagamenti dopo."),
    ("L'anno va peggio","Mettiamo che il secondo anno Livia incassi 15.000 €. Gli acconti di contributi sarebbero 4.880,30 €.\n#i contributi dovuti|15.000 × 78% × 26,07%|3.050,19 €\n#acconti di troppo|4.880,30 − 3.050,19|1.830,11 €\nPuò versare meno, in base a quanto pensa di guadagnare. È il **metodo previsionale**."),
    ("La previsione è sbagliata","Se versi troppo poco, sulla parte mancante paghi una sanzione, di base il 25%, più gli interessi. Scende se ti metti in regola presto, da solo."),
    ("Pagare a rate","Saldo e primo acconto si possono dividere in rate, con gli interessi. Il secondo acconto no: va pagato tutto insieme.")],
   "Nel 2019 cinque psicologi dell'economia hanno intervistato 350 lavoratori in proprio, in Germania e in Austria. C'è chi separa subito nella testa i soldi delle tasse, e chi li conta come suoi. Si chiama **contabilità mentale**. Chi separa programma di più. Lo studio non prova che sia quella la causa."),
  spiega(("Che cos'è l'acconto?",["una parte delle tasse di quest'anno, pagata prima che l'anno finisca","si calcola su quanto dovevi per l'anno prima"]),
   ("Perché il secondo anno pesa così tanto?",["paghi l'anno finito, tutto insieme","e in più anticipi quello nuovo, in due volte"]),
   ("Quando puoi versare un acconto più basso?",["quando pensi di guadagnare meno dell'anno prima","ma se sbagli la previsione paghi una sanzione e gli interessi"]),
   ("Devi 5.000 € di contributi e 1.000 di imposta per l'anno finito. Quant'è il primo acconto?",r"5.000\times40\%+1.000\times50\%","2.500 €","Ogni parte ha la sua percentuale.\n#sui contributi|5.000 × 40%|2.000 €\n#sull'imposta|1.000 × 50%|500 €\n#+il primo acconto|somma|2.500 €\n#con il saldo, a giugno|5.000 + 1.000 + 2.500|8.500 €"))],
 adesso="Se nessuno mi chiede niente, non vuol dire che non devo niente.",scena=[['mesi','un anno di silenzio'],['raccomandata','a giugno',1]],serve="Ba1.2.2",
 fonti=[SCAD,SCAD2,QRR,LEGGE,F24,PREV,MENTE],
 vero="Se lavori in proprio, apri l'app della banca e crea un salvadanaio con il nome «Tasse». Sposta lì subito un quarto dell'ultimo incasso, o un terzo se paghi il 15%. Se non lavori in proprio, cerca sulla tua busta paga le trattenute: è lo stesso cassetto, ma lo riempie l'azienda.")

# ------------------------------------------------------------------ 3. la fattura e le date
from datetime import date as _d,timedelta as _t
assert (_d(2026,4,10)+_t(60),_d(2026,3,28)+_t(30),(_d(2026,6,9)-_d(2026,3,28)).days)==(_d(2026,6,9),_d(2026,4,27),73)
assert (_d(2026,5,20)+_t(30),_d(2026,5,5)+_t(30))==(_d(2026,6,19),_d(2026,6,4))
def bassi(S,P,U,d,a):
    o=[]
    for m in(1,2,3):
        S+=a*P-U; o.append(S)
        if m-d>=1: S+=(1-a)*P
    return o
for v,w in(((2700,1500,1300,2,0),(1400,100,-1200)),((2700,1500,1300,1,0),(1400,100,300)),((2700,1500,1300,2,.5),(2150,1600,1050)),((200,100,90,2,0),(110,20,-70)),((200,100,90,2,.5),(160,120,80)),((4100,2400,2000,2,.5),(3300,2500,1700)),((4100,2400,2000,2,0),(2100,100,-1900)),((1700,900,800,2,0),(900,100,-700)),((1700,900,800,1,0),(900,100,200))):
    for a,b in zip(bassi(*v),w): ck(a,b)
ck(1500*.104*45/365,19.23); ck(3000*.104*75/365,64.11); ck((1+2)*(1300-0),2700+1200); ck(3*(1300-750),2700-1050); ck(600*.3372,202.32); ck(202.32/3,67.44)
L('So1',1,3,
 scommetti("Livia fa la grafica in proprio. Finisce tre lavori da 1.500 €, uno a fine gennaio, uno a fine febbraio, uno a fine marzo. I clienti pagano dopo 60 giorni. Lei spende 1.300 € al mese e partiva da 2.700 €. A marzo è sotto zero.","Con che cosa sarebbe rimasta sopra?",
  ["Un quarto lavoro, finito a marzo","Metà del prezzo pagata all'inizio di ogni lavoro","Niente: chi lavora in proprio aspetta"],1,"Metà subito, e a marzo il conto resta a 1.050 €. Gli incassi sono gli stessi 4.500 €: cambia solo il giorno.",esito="La risposta è"),
 guarda(fig('foglio',titolo="Fattura n. 7 · Livia, grafica",righe=[["Cliente","Bar del porto"],["Lavoro consegnato","28 marzo"],["Data della fattura","10 aprile"],["Menù e insegna","1.500 €"],["Pagamento","a 60 giorni"],["Da pagare entro","9 giugno"]]),None,None),
 fai('fila',"","","",fila=[["Mandi il preventivo: prezzo, metà subito, il resto a 30 giorni","È il foglio con le condizioni. Si scrivono prima, quando il cliente ti vuole ancora."],["Il cliente scrive «sì» e paga la prima metà","Un messaggio basta come prova. La metà pagata prima si chiama anticipo."],["Fai il lavoro e lo consegni","I soldi spesi per lavorare, per metà, li hai già in mano."],["Lo stesso giorno mandi la fattura per il resto","I 30 giorni partono da qui. Ogni giorno che aspetti lo perdi tu."],["Segni la data sul calendario","Così sai quali soldi arrivano, e quando."],["Il giorno dopo la scadenza mandi un sollecito scritto","Con gli interessi di mora e i 40 € previsti dalla legge."]],no="Non ancora. Chiediti che cosa deve già essere successo prima."),
 domanda("Un falegname in proprio finisce tre lavori da 2.400 €, uno alla fine di gennaio, di febbraio e di marzo. Si fa pagare metà all'inizio di ogni mese e metà 60 giorni dopo la fine. Spende 2.000 € al mese e parte da 4.100 €. Quanto ha a fine marzo, prima che arrivi l'incasso di quel giorno?",
  [("1.700 €",1),("−1.900 €","-"),("5.300 €","-")],"-","-"),
 nome("Fattura","-",
  [("marzo, con i numeri",r"\A{-1.200}=\B{2.700}-\C{3}\times\D{1.300}"),("con le lettere",r"\A{M}=\B{S}-\C{m}\times\D{U}"),("con l'anticipo",r"1.050=\B{2.700}-\C{3}\times(\D{1.300}-750)")],
  [("M","quanto c'è sul conto nel giorno più basso"),("S","quanto c'era all'inizio"),("m","i mesi che passano prima del primo incasso, quello in cui lavori compreso"),("U","quanto spendi in un mese")],"Gli stessi 4.500 € di incassi, e più di 2.000 € di differenza a marzo.",
  esame=[("fattura: il documento con cui chiedi di essere pagato","invoice"),("termini di pagamento: entro quanti giorni ti devono pagare","payment terms"),("interessi di mora: soldi in più che deve chi paga dopo la scadenza","late payment interest"),("capitale circolante: i soldi che metti tu mentre aspetti gli incassi","working capital")],
  regole=dict(anno=2026,x=["Tra chi lavora in proprio, imprese ed enti pubblici, se non c'è scritto niente il termine è di 30 giorni. Se il cliente è un privato queste regole non valgono: conta quello che avete scritto.","Per chi lavora in proprio una clausola che fa aspettare più di 60 giorni non vale.","Gli interessi di mora sono il 10,40% l'anno da luglio a dicembre 2026. Erano il 10,15% nei sei mesi prima. Partono dal giorno dopo la scadenza, con 40 € fissi."],fonti=[MORA,L81,TASSO])),
 piana=d3("Finisci tre lavoretti da 900 €, uno alla fine di gennaio, di febbraio e di marzo. Ti pagano dopo 60 giorni. Spendi 800 € al mese e parti da 1.700 €. Quanto hai a fine marzo, prima dell'incasso di quel giorno?",[("−700 €",1),("200 €","-"),("2.000 €","-")],"-","-"),
 tosta=d3("Un'azienda paga la tua fattura da 3.000 € con 75 giorni di ritardo. Gli interessi di mora sono il 10,40% l'anno. In più ti spettano 40 € fissi. Quanto puoi chiedere oltre ai 3.000 €?",[("104,11 €",1),("64,11 €","-"),("352 €","-")],"-","-"),
 fondo=[perche("Quanti soldi servono per aspettare i clienti?",["finisci un lavoro da P alla fine di ogni mese, e ogni mese spendi U, con P più grande di U","il cliente paga dopo d mesi dalla fine del lavoro","a è la parte di prezzo pagata all'inizio di ogni mese: 0 se non c'è anticipo"],
   [(r"S_m=S_0+m\,(aP-U)","\\(S_0\\) sono i soldi di partenza, \\(S_m\\) quelli dopo m mesi, prima del primo saldo di un cliente. Ogni mese entra solo l'anticipo ed escono le spese"),(r"m^{*}=1+d","un mese per fare il primo lavoro, d mesi per aspettare: è qui che il conto tocca il punto più basso"),(r"S_{m^{*}}\ge0\ \Rightarrow\ S_0\ge(1+d)(U-aP)","chiedi che nel giorno peggiore il conto non sia sotto zero"),(r"F=(1+d)\,(U-aP)","F è il **fabbisogno di capitale circolante**: i soldi che devi avere prima di cominciare. Scende se accorci l'attesa d, o se alzi l'anticipo a")],
   "Mettiamo lavori da 1.800 € e spese di 1.500 € al mese.\n#pagano dopo 2 mesi, niente anticipo|(1 + 2) × 1.500|4.500 €\n#pagano dopo un mese|(1 + 1) × 1.500|3.000 €\n#dopo 2 mesi, con metà subito|(1 + 2) × (1.500 − 50% × 1.800)|1.800 €\nL'anticipo fa più dell'attesa dimezzata: taglia 2.700 € e non 1.500.\n#taglia l'anticipo|4.500 − 1.800|2.700 €\n#taglia un mese in meno|4.500 − 3.000|1.500 €",
   "Se l'anticipo copre le spese del mese, F è zero o negativo: sono i clienti a finanziare te. È quello che fa chi vende abbonamenti. Se invece P è più piccolo di U, nessuna scorta basta: il conto scende ogni mese."),
  quandono("Chi presta a chi, mentre aspetti","Se consegni oggi e ti pagano tra 60 giorni, stai prestando soldi al cliente. Si chiama **credito commerciale**.",
   [("«Il 2% in meno se paghi entro 10 giorni»","Mettiamo una fattura da 100 €, che scade a 30 giorni. Chi rinuncia allo sconto tiene 98 € per 20 giorni in più, e li paga 2 €.\n#il costo|2 ÷ 98|2,04%\n#quante volte in un anno|365 ÷ 20|18,25\n#in un anno|2,04% × 18,25|37,2%\nÈ un prestito carissimo: di solito al cliente conviene pagare subito."),
    ("Pagare prima crea lavoro?","Nel 2011 il governo americano cominciò a pagare i piccoli fornitori 15 giorni prima. Barrot e Nanda (2020) hanno visto che, per ogni dollaro anticipato, gli stipendi salivano di 10 centesimi. Dove la disoccupazione era già bassa, però, l'effetto in tutto era quasi zero: le altre imprese assumevano meno."),
    ("Un lavoretto senza partita IVA","Un'azienda ti paga 500 €. Trattiene il 20% e lo versa allo Stato per te: è la **ritenuta d'acconto**.\n#la ritenuta|500 × 20%|100 €\n#incassi|500 − 100|400 €\nI 100 € si contano nella dichiarazione dei redditi, e possono tornare."),
    ("Più di 5.000 € l'anno di lavoretti","Mettiamo 5.600 €. I contributi si pagano solo sulla parte sopra 5.000, al 33,72%: un terzo tu, due terzi chi ti paga.\n#la parte in più|5.600 − 5.000|600 €\n#i contributi|600 × 33,72%|202,32 €\n#la tua parte|202,32 ÷ 3|67,44 €\nI 5.000 € riguardano i contributi, non le tasse: la ritenuta c'è dal primo euro. E se lavori così con continuità, serve la partita IVA.")],
   "Dal 2024 anche chi è nel regime forfettario manda la fattura elettronica. Se è senza IVA e supera 77,47 €, ci va una marca da bollo da 2 €."),
  spiega(("Che cos'è una fattura?",["il documento con cui chiedi di essere pagato","dice che cosa, quanto ed entro quando"]),
   ("Perché si può guadagnare e restare senza soldi?",["le spese escono ogni mese","l'incasso arriva settimane dopo la consegna"]),
   ("Quando l'anticipo non basta?",["quando ogni lavoro ti lascia meno di quello che spendi","in quel caso il problema è il prezzo, non la data"]),
   ("Un cliente paga 2.000 € con 60 giorni di ritardo. Al 10,40% l'anno, quanto fanno gli interessi di mora?",r"2.000\times10{,}40\%\times\tfrac{60}{365}","34,19 €","Il tasso è di un anno: ne prendi solo i giorni di ritardo.\n#in un anno sarebbero|2.000 × 10,40%|208 €\n#in un giorno|208 ÷ 365|0,57 €\n#in 60 giorni|208 × 60 ÷ 365|34,19 €"))],
 adesso="Il giorno in cui mi pagano lo decido prima di cominciare.",scena=[['contratto','60 giorni'],['calendario','28 marzo'],['clessidra','e i soldi?',1]],serve="Ba1.2.2",
 fonti=[MORA,L81,TASSO,QUICK,OCC,BOLLO],
 vero="Prendi l'ultima fattura che hai mandato, o l'ultimo lavoretto che hai fatto. Cerca due date: quando hai finito e quando ti hanno pagato. Conta i giorni in mezzo. Poi scrivi oggi la frase che userai la prossima volta: «metà all'inizio, il resto entro 30 giorni».")
ck(2000*.104*60/365,34.19); ck(208/365,.57)

# ------------------------------------------------------------------ 4. la stagione
ck(3600*5/12,1500); ck((3600-2500)*5/7,785.71); ck((14000-7500)/7,928.57); ck(14000/12,1166.67); ck(4400/8,550); ck(21000/12,1750); ck((3500-2600)*6/6,900); ck((15000-6*1750)/6,750)
ck((18000+15000+12600)/3,15200); ck(15200/12,1266.67); ck(12600/12,1050); ck(15200-12600,2600); ck(2*math.sqrt(1800),84.85)
def anno(cassa,entra,s,w): x=cassa+entra-5*s; return x,x-7*w
assert anno(0,18000,1500,1500)==(10500,0) and anno(0,14000,1500,900)==(6500,200) and anno(0,18000,2500,900)==(5500,-800) and anno(0,14000,1500,1100)[1]<0 and anno(1500,14000,1200,1100)==(9500,1800)
def turni():
    o=[]
    for y,E_,tempo in((1,18000,"La stagione è stata bella"),(2,14000,"Ha piovuto spesso")):
        e=f"{E_:,}".replace(',','.'); inizio="Nino parte da zero." if y==1 else "Si ricomincia, con {c|e0} da parte."
        o.append(dict(t=f"{'Primo' if y==1 else 'Secondo'} anno, maggio",b=f"set {y}",x=f"{inizio} Fino a settembre lavora. Quanto spende al mese?",opz=[[f"{t} €",dict(c=f"c+{E_}-5*{s}"),f"{tempo}: entrano {e} €. Ne spende {t} per cinque mesi. A fine settembre ha {{c|e0}}."] for t,s in(("1.200",1200),("1.500",1500),("2.500",2500))]))
        o.append(dict(t=f"{'Primo' if y==1 else 'Secondo'} anno, ottobre",b=f"apr {y}",x="Ha {c|e0}, e per sette mesi non entra niente. Quanto spende al mese?",opz=[[f"{t} €",dict(c=f"c-7*{s}"),f"Sette mesi a {t} €. A fine aprile ha {{c|e0}}."] for t,s in(("1.500",1500),("1.100",1100),("900",900))]))
    return o
L('So1',1,4,
 scommetti("Nino porta i turisti in barca. Da maggio a settembre gli restano 3.600 € al mese, già tolti contributi, tasse e spese della barca. Da ottobre ad aprile non entra niente. Lui spende 2.500 € al mese, tutto l'anno.","In quale mese finisce i soldi?",
  ["A settembre, quando chiude la stagione","A dicembre","Ad aprile: ci arriva giusto"],1,"A dicembre. Per arrivare fino ad aprile doveva spenderne 1.500, anche nei mesi pieni.",esito="In realtà"),
 guarda(fig('linee',x=[0,12],s=[["",'c',[[0,0]]+[[i,1100*i] for i in range(1,6)]+[[5+j,5500-2500*j] for j in(1,2,3)]],["",'m',[[0,0]]+[[i,2100*i] for i in range(1,6)]+[[5+j,10500-1500*j] for j in range(1,8)]]],punti=[[5,1,"10.500 €"],[5,0,"5.500 €"],[8,0,"−2.000 €"],[12,1,"0 €"]],xl=[[0,"maggio"],[5,"set"],[8,"dic"],[12,"aprile"]],leg=[['c',"spende 2.500 € al mese"],['m',"spende 1.500 € al mese"]],lab="Quanto ha da parte Nino alla fine di ogni mese, con due spese diverse"),None,None),
 fai('simula',"","","",simula=dict(stato=dict(c=0),mostra=[["Da parte","c","e0"]],fig=dict(v="c",u="e0",min=-5000,max=12000),cade=["c<0","I soldi sono finiti prima di maggio. Guarda quanto aveva a settembre e dividilo per i sette mesi vuoti: se viene meno di 900 €, la scelta che pesava era quella di maggio."],ok="c>=0",no="I soldi sono finiti prima di maggio.",turni=turni())),
 domanda("Una maestra di sci guadagna 3.000 € al mese per quattro mesi, poi per otto mesi niente. Sono soldi già puliti. Nei quattro mesi buoni spende 1.900 € al mese. Quanto le resta al mese per gli altri otto?",
  [("550 €",1),("1.000 €","-"),("1.100 €","-")],"-","-"),
 nome("Stagionalità","-",
  [("con i numeri",r"\A{1.500}=\dfrac{\B{18.000}}{12}"),("con le lettere",r"\A{s}=\dfrac{\B{E}}{12}"),("a stagione finita",r"\A{786}=\dfrac{5.500}{7}")],
  [("s","quanto puoi spendere al mese, tutto l'anno"),("E","tutto quello che entra nella stagione"),("12","i mesi che quei soldi devono coprire, anche quelli senza lavoro")],"Se te ne accorgi a stagione finita, dividi quello che resta per i mesi vuoti che mancano.",
  esame=[("stagionalità: gli incassi arrivano solo in certi mesi","seasonality"),("livellare i consumi: spendere uguale anche se si guadagna a ondate","consumption smoothing"),("reddito permanente: la media che puoi spendere senza finire i soldi","permanent income"),("risparmio precauzionale: quello che metti via perché non sai come andrà","precautionary saving")]),
 piana=d3("Un bagnino guadagna 21.000 € in sei mesi, già puliti. Negli altri sei mesi non lavora. Quanto può spendere al mese, uguale per tutto l'anno?",[("1.750 €",1),("3.500 €","-"),("2.600 €","-")],"-","-"),
 tosta=d3("Una guida guadagna di solito 21.000 € in sei mesi, e spende 1.750 € al mese tutto l'anno. Quest'anno ne incassa 15.000, e lo scopre alla fine del sesto mese. Quanto può spendere al mese negli altri sei?",[("750 €",1),("1.250 €","-"),("1.750 €","-")],"-","-"),
 fondo=[perche("Perché si spende la media, e non il mese buono?",["hai una cifra E da spendere in due periodi, e non rende interessi","u(x) dice quanto vale per te spendere x. Ogni euro in più vale un po' meno di quello prima","non sai solo contare: sai anche quando entrano i soldi. Qui l'incertezza non c'è"],
   [(r"\max\ u(x_1)+u(x_2),\quad x_1+x_2=E","\\(x_1\\) e \\(x_2\\) sono le spese dei due periodi. Vuoi il totale più alto, con i soldi che hai"),(r"u'(x_1)=u'(x_2)","u′ si legge «u primo»: è quanto vale l'ultimo euro speso. Se in un periodo vale di più, ti conviene spostarlo lì. Smetti quando valgono uguale"),(r"x_1=x_2=\dfrac{E}{2}","se l'ultimo euro vale uguale, le due spese sono uguali: è la media"),(r"x=\dfrac{1}{T}\sum_{t=1}^{T}y_t","con T mesi è lo stesso. \\(y_t\\) è quello che entra nel mese t, \\(\\sum\\) vuol dire «somma». La media si chiama **reddito permanente**, un'idea di Milton Friedman del 1957")],
   "Per esempio prendi u(x) = radice di x, che cresce sempre più piano. Hai 3.600 € per due mesi.\n#tutto nel primo mese|3.600^(1 ÷ 2) + 0^(1 ÷ 2)|60\n#metà e metà, un mese|1.800^(1 ÷ 2)|42,43\n#metà e metà, in tutto|42,43 × 2|84,86\n#un euro in più a chi ne ha 100|101^(1 ÷ 2) − 100^(1 ÷ 2)|0,0499\n#un euro in più a chi ne ha 2.500|2.501^(1 ÷ 2) − 2.500^(1 ÷ 2)|0,01\nLo stesso euro vale cinque volte di più dove ce n'è poco.",
   "Se gli incassi sono incerti la media non basta. Un mese a zero fa molto più male di quanto un mese ricco faccia bene. Per questo chi non sa come andrà spende un po' meno della media: è il **risparmio precauzionale**."),
  quandono("Quale anno usare per il conto","Nino ha tre anni alle spalle: 18.000, 15.000 e 12.600 €.",
   [("La media dei tre anni","#la media|(18.000 + 15.000 + 12.600) ÷ 3|15.200 €\n#al mese|15.200 ÷ 12|1.267 €\n#se arriva un anno da 12.600 €, mancano|15.200 − 12.600|2.600 €\nVa bene se hai già da parte quella differenza."),
    ("L'anno peggiore","#al mese|12.600 ÷ 12|1.050 €\nChi parte senza scorte comincia da qui. Se poi va meglio, quello che avanza diventa la scorta."),
    ("Sei assunto a stagione, non in proprio","Quando il contratto finisce puoi chiedere la NASpI, l'assegno dell'INPS per chi perde il lavoro senza averlo scelto. Servono 13 settimane di contributi in quattro anni, e dura metà delle settimane lavorate. Per esempio 22 settimane.\n#quanto dura|22 ÷ 2|11 settimane"),
    ("Hai la partita IVA e un anno crolla","Per chi è nella gestione separata esiste l'**ISCRO**, un aiuto di sei mesi. Nel 2026 andava da 255,53 a 817,69 € al mese. Condizioni strette: attività aperta da tre anni, reddito sotto 12.749,18 € e sotto il 70% della media dei due anni prima.")],
   "In India 464 coltivatori di canna da zucchero hanno fatto gli stessi test prima e dopo il raccolto, che per loro è quasi tutta l'entrata dell'anno. Prima, senza soldi, andavano peggio (Science, 2013). Altri due studiosi hanno rifatto i conti dell'articolo e contestano il risultato. In Thailandia, invece, Paxson (1993) ha visto famiglie che spendevano in modo regolare anche con incassi a ondate: riuscirci si può."),
  spiega(("Che cos'è la stagionalità?",["quando gli incassi arrivano solo in certi mesi dell'anno","le spese invece arrivano tutti i mesi"]),
   ("Perché si divide per dodici, e non per i mesi di lavoro?",["quei soldi devono pagare anche i mesi vuoti","il mese buono contiene un pezzo dei mesi senza incassi"]),
   ("Quando la media non basta?",["quando gli incassi cambiano da un anno all'altro","chi non ha scorte parte dall'anno peggiore"]),
   ("Un bar sulla spiaggia lascia 25.200 € in quattro mesi. Quanto può spendere al mese chi lo gestisce, tutto l'anno?",r"\dfrac{25.200}{12}","2.100 €","Nei mesi buoni gliene restano tre volte tanti.\n#nel mese buono|25.200 ÷ 4|6.300 €\n#al mese, tutto l'anno|25.200 ÷ 12|2.100 €\n#ogni mese buono ne mette via|6.300 − 2.100|4.200 €"))],
 adesso="Spendo la media dell'anno, non il mese buono.",scena=[['barca','da maggio'],['onda','a settembre'],['zero','da ottobre',1]],serve="Ba1.2.1",
 fonti=[NASPI,ISCRO,INDIA,CRITICA,THAI],
 vero="Apri l'app della banca e somma quello che ti è entrato negli ultimi dodici mesi. Dividi per 12: è il tuo mese vero. Mettilo accanto a quello che hai speso il mese scorso. Se prendi uguale tutti i mesi i due numeri sono facili da confrontare. Se no, è quello della media che comanda.")
ck(25200/12,2100)

# ---- l'ingresso del capitolo e le consegne degli esercizi
racconto('So1',1,"Lo studio di Livia sta sopra il porto. Dalla finestra si vede Nino che pulisce la barca. Rally dipinge un'insegna: gliel'hanno appena pagata, e vorrebbe spendere tutto stasera.",
 ["dire quanto ti resta davvero di un incasso","mettere via la parte giusta prima che te la chiedano","fissare una spesa al mese che regge anche nei mesi vuoti"])
consegna('So1-1-1',"Metti ogni pezzo dei 3.000 € nel suo secchio","Livia ha ricevuto 3.000 € da un cliente. I soldi si dividono in otto pezzi. Per ognuno tocca dove va: contributi, imposta, spese di lavoro, oppure «Miei», cioè di Livia. Hai finito quando tutti gli otto pezzi hanno un posto.")
consegna('So1-1-2',"Trova la parte più piccola che regge giugno e novembre","Livia incassa 2.500 € il primo di ogni mese, e ogni volta ne mette una parte in un cassetto. A giugno del secondo anno, dopo 18 incassi, paga 10.295 €. A novembre, dopo 23 incassi, ne paga altri 3.025. Muovi il cursore finché il cassetto non va mai sotto zero.")
consegna('So1-1-3',"Metti in fila i sei gesti, dal primo contatto ai soldi","Un'azienda ti chiede un lavoro. Tocca per primo quello che fai per primo. Il **sollecito** è un messaggio che ricorda di pagare. Hai finito quando i sei gesti sono in ordine.")
consegna('So1-1-4',"Porta Nino fino al secondo aprile senza restare a zero","Nino lavora da maggio a settembre, poi per sette mesi non entra niente. Casa e cibo costano 900 € al mese: meno non si può. Prima scegli quanto spende, poi scopri com'è andata la stagione. Hai vinto se arriva alla fine del secondo anno.")
