"""Ba2, capitolo 2, «Rischio, tempo e costi». La ruota panoramica.
Che cosa invecchia: nella 4 il KID e i costi medi dei fondi (rapporto dell'ESMA, ogni anno). I tassi, le medie e le oscillazioni sono esempi inventati.
Nella 2 dieci anni tipo: due titoli che si muovono di 20 punti, insieme in 6 anni e opposti in 4. La correlazione è (6 − 4) ÷ 10 = 0,2 e il conto con i quadrati dà proprio 15,5.
Nella 3 il modello è una crescita in logaritmi, normale e senza memoria: qz è il finale di una volta su venti, pz la probabilità di perdita."""
from scrivi import *
NIKKEIDIV=("Nikkei Inc., «Nikkei 225 Total Return hitting a record high», ottobre 2021: con i dividendi il massimo è superato a febbraio 2021","https://www.nikkei.co.jp/nikkeiinfo/en/global_services/nikkei-inc/nikkei-225-total-return-hitting-a-record-high.html")
NIKKEI=("Associated Press sul Boston Globe, 22 febbraio 2024: l'indice giapponese Nikkei supera il massimo del 1989","https://www.bostonglobe.com/2024/02/22/business/japans-nikkei-stock-index-breaks-its-1989-record-surges-an-all-time-high/")
LONGIN=("Longin e Solnik, «Extreme Correlation of International Equity Markets», Journal of Finance, 2001","https://econpapers.repec.org/RePEc:bla:jfinan:v:56:y:2001:i:2:p:649-676")
BCE22=("Banca centrale europea, Financial Stability Review, novembre 2022, riquadro sulla correlazione tra azioni e obbligazioni","https://www.ecb.europa.eu/pub/financial-stability/fsr/focus/2022/html/ecb.fsrbox202211_02~7abb48e333.it.html")
BCE22T=("Banca centrale europea, Financial Stability Review, novembre 2022: il calo di azioni e obbligazioni nel 2022","https://www.ecb.europa.eu/pub/financial-stability/fsr/html/ecb.fsr202211~6383d08c21.en.html")
KID=("Consob, «I documenti da leggere prima dell'investimento»","https://www.consob.it/web/investor-education/documenti-da-leggere-prima-dell-investimento")
ESMA=("ESMA, rapporto sui costi totali dei fondi europei, novembre 2025","https://www.esma.europa.eu/sites/default/files/2025-11/ESMA50-1949966494-3918_Report_on_total_costs_of_investing_in_UCITS_and_AIFs.pdf")

# ------------------------------------------------------------------ 1. il recupero
ck(100/80-1,.25); ck((1.1*.9)**2,.9801); ck(1.3*.8,1.04); ck(1.05**2,1.1025); ck(100/90-1,.1111,.0001); ck((1+.05+.25)*(1+.05-.25),1.04); ck(.05-.25**2/2,.01875); ck(1.04**.5-1,.0198,.0001); ck(.3/.7,.4286,.0001); ck(.75/.25,3); ck(.35/.65,.5385,.0001); ck((1+.35/.65)**.5-1,.2403,.0001); ck(2000/1500-1,.3333,.0001)
L('Ba2',2,1,
 stima("Avevi 100 € in un investimento, e ha perso il 20%.","Quanto deve guadagnare adesso, in percentuale, per tornare a 100 €?",0,60,1,25,2,"%",
  "Ti restano 80 €, e ne mancano 20. Ma 20 € sono un quarto di 80, non un quinto.",esito="Serve il"),
 guarda(barre([["All'inizio",[[100,'a','100']],"100 €"],["Perde il 20%",[[80,'a','80'],[20,'c','−20']],"80 €"],["Risale del 20%",[[80,'a','80'],[16,'m','+16'],[4,'n']],"96 €"],["Risale del 25%",[[80,'a','80'],[20,'m','+20']],"100 €"]],leg=[['a','quello che hai'],['c','perso'],['m','ripreso'],['n','manca ancora']]),None,None),
 fai('leva',"","","Con il −75%. Ti resta un quarto dei soldi, quindi devono diventare quattro volte tanto.",
  leva=dict(nome="Perdita",min=5,max=90,step=5,da=20,u='p',calc=dict(p="x/100",g="p/(1-p)"),val=[["Ti restano","100-x","e0"],["Serve un guadagno del","g","%0"]],ok="x==75",a=75,
   fig=barre([["Ti resta",[["100-x",'a'],["x",'c']],"{100-x|e0}"],["Per tornare a 100",[["100-x",'a'],["x",'m']],"+{g|%0}"]],max="100",leg=[['a','quello che hai ancora'],['c','perso'],['m','da riprendere']]))),
 domanda("Un fondo raccoglie i soldi di tanti e li investe. Ci metti 100 €, e in quattro anni fa +10%, −10%, +10%, −10%. Altri 100 € li tieni fermi. Dopo quattro anni, dove hai di più?",
  [("Nei soldi fermi",1),("È pari: +10% e −10% si annullano","Ogni coppia lascia 99 € su 100."),("Nel fondo, che ha due anni buoni","Ha anche due anni cattivi.")],
  "Parti da 100 € e fai i quattro anni, uno alla volta.","Nel fondo restano 98,01 €."),
 nome("Recupero","Il guadagno che serve per tornare al punto di partenza si chiama **recupero**.",
  [("dopo un −20%",r"\A{25\%}=\dfrac{\B{0{,}20}}{1-\B{0{,}20}}"),("con le lettere",r"\A{g}=\dfrac{\B{x}}{1-\B{x}}")],
  [("g","il guadagno che serve"),("x","la perdita"),("1-x","quello che ti è rimasto per ogni euro")],conto="Serve il",
  esame=[("discesa dal massimo: quanto hai perso dal punto più alto","drawdown"),("rendimento per tornare in pari","breakeven return"),("media geometrica: la crescita vera di un anno","geometric mean return"),("costo delle oscillazioni","volatility drag")]),
 piana=d3("Avevi 100 € e adesso ne hai 90. Quanto deve guadagnare l'investimento per tornare a 100?",[("Circa l'11%",1),("Il 10%","Arrivi a 99."),("Il 90%","Mancano 10 €, non 90.")],"10 diviso 90 fa 11,1%."),
 tosta=d3("Due fondi hanno la stessa media, il 5% l'anno. Il primo fa +5% e +5%. Il secondo +30% e −20%. Quanto hanno guadagnato in due anni?",[("10,25% e 4%",1),("10% tutti e due","La media è uguale, la crescita no."),("10,25% tutti e due","Vale solo per il primo.")],
  "Stessa media, meno della metà del guadagno.","Moltiplica, non sommare."),
 fondo=[perche("Quanto costano le oscillazioni?",["due anni, con media μ","il primo va meglio della media di σ, il secondo peggio di σ"],
   [(r"(1+\mu+\sigma)(1+\mu-\sigma)","quello che hai dopo i due anni, per ogni euro. μ si legge «mi» ed è la media, σ si legge «sigma» ed è quanto ti allontani"),(r"=(1+\mu)^2-\sigma^2","somma per differenza: fa la differenza dei quadrati. Senza oscillazioni avresti (1 + μ)², quindi perdi σ²"),(r"1+g=\sqrt{(1+\mu)^2-\sigma^2}","i due anni si moltiplicano, quindi per averne uno solo fai la radice. g è la crescita vera di un anno"),(r"g\approx\mu-\dfrac{\sigma^2}{2}","una scorciatoia, buona se i numeri sono piccoli: la media, meno metà del quadrato dell'oscillazione")],
   "Prova con media 5% e oscillazione 25%.\n#l'anno buono|5% + 25%|30%\n#l'anno cattivo|5% − 25%|−20%\n#1 € dopo i due anni|1,30 × 0,80|1,04\n#con la differenza dei quadrati|1,05^2 − 0,25^2|1,04\n#la crescita vera di un anno|1,04^(1 ÷ 2) − 1|1,98%\n#con la scorciatoia|0,05 − 0,25^2 ÷ 2|1,875%\nLa media diceva 5%, i soldi sono cresciuti di meno del 2%.","Se σ = 0 media e crescita sono la stessa cosa. Con oscillazioni grandi la scorciatoia sbaglia di più: meglio il conto esatto."),
  quandono("Quando la percentuale non dice tutto","Il recupero è una divisione. Ma tornare in pari dipende anche dal tempo, da che cosa hai comprato e dai prezzi.",
   [("Perdi il 50% su 1.000 €, poi versi altri 1.000 €","serve una percentuale più bassa, perché al lavoro ci sono più soldi\n#ti restano|1.000 × 0,50|500 €\n#con i nuovi|500 + 1.000|1.500 €\n#quello che hai messo|1.000 + 1.000|2.000 €\n#mancano|2.000 − 1.500|500 €\n#serve|500 ÷ 1.500|33,3%\nI 500 € persi però sono gli stessi, e adesso rischi anche i nuovi."),
    ("Perdi il 35%, e i soldi ti servono tra due anni","conta quanto deve rendere ogni anno\n#serve in tutto|0,35 ÷ (1 − 0,35)|53,8%\n#ogni euro deve diventare|1 + 0,538|1,538\n#ogni anno per|1,538^(1 ÷ 2)|1,24\n#cioè, senza l'euro di partenza|1,24 − 1|24%\nCerchi il numero che, moltiplicato per sé stesso, fa 1,538: è la radice, e si scrive con 1/2 in alto."),
    ("Hai le azioni di una sola azienda","può non tornare mai: se l'azienda fallisce, le azioni di solito valgono zero"),
    ("Intanto i prezzi sono saliti","con 100 € compri meno cose di prima: tornare in pari in euro non basta")],
   "Anche un mercato intero può metterci tanto. Un indice riassume in un numero solo i prezzi di tante azioni. Il Nikkei è quello delle grandi aziende giapponesi. Ha toccato un massimo alla fine del 1989, e lo ha superato solo a febbraio 2024, dopo più di 34 anni. Conta solo i prezzi. Con i dividendi, cioè i guadagni che le aziende danno ai soci, il massimo è stato superato prima, a febbraio 2021."),
  spiega(("Che cos'è il recupero?",["il guadagno che serve per tornare in pari","è sempre più grande della perdita"]),
   ("Perché +10 e −10 non si annullano?",["il secondo si calcola su una cifra diversa","il −10% si prende su 110, il +10% su 100"]),
   ("Quando media e crescita vera sono uguali?",["quando non ci sono oscillazioni","più si oscilla, più si allontanano"]),
   ("Hai perso il 30%. Quanto serve per tornare in pari?",r"\dfrac{0{,}30}{1-0{,}30}","Il 42,9%","Con 100 € di partenza:\n#ti restano|100 − 100 × 30%|70 €\n#mancano|100 − 70|30 €\n#che parte è di 70|30 ÷ 70|42,9%"))],
 adesso="Una perdita chiede un guadagno più grande di lei.",scena=[['montagneRusse','−20%'],['scala','+?',1]],serve="Ba1.1.2",
 vero="Cerca un'azione scesa nell'ultimo anno, e guarda di quanto. Dividi la perdita per quello che resta di 100: è la salita che serve per tornare com'era.",
 fonti=[NIKKEI,NIKKEIDIV])

# ------------------------------------------------------------------ 2. due titoli insieme
s2=lambda r:20*math.sqrt((1+r)/2); ck(s2(.2),15.49); ck(20*math.sqrt(.2),8.94); ck(s2(.5),17.32); ck(s2(.9),19.49)
due=[20]*3+[-20]*3+[0]*4; ck(math.sqrt(sum(x*x for x in due)/10),15.49); ck(sum(a*b for a,b in[(20,20)]*3+[(-20,-20)]*3+[(20,-20)]*2+[(-20,20)]*2)/10/400,.2)  # l'oscillazione e la correlazione dei dieci anni, contate una per una
for k,v in((10,30),(8,26.8),(6,23.2),(4,19),(2,13.4),(0,0)): ck(30*math.sqrt(k/10),v,.05)
ck(30*math.sqrt(.25),15); ck(30*math.sqrt(1.25/2),23.7,.05); ck(math.sqrt(900/100+.99*225),15.2,.05); ck(25*math.sqrt(1.28/2),20); ck(math.sqrt(100+900+2*.2*300)/2,16.73)
SU=[20,20,20,-20,-20,-20,20,20,-20,-20]; GIU=[20,20,20,-20,-20,-20,-20,-20,20,20]
L('Ba2',2,2,
 stima("Hai due azioni. Ogni anno ognuna si allontana del 20% dalla sua media, in su o in giù. In sei anni su dieci vanno dalla stessa parte, negli altri quattro in parti opposte. Ne compri metà e metà.","Di quanto si allontanano, insieme?",0,40,.5,15.5,3.5,"%",
  "Il 15,5%: meno di ognuna delle due, perché in quattro anni su dieci si compensano. La media semplice farebbe 12, ma il conto che si usa dà più peso agli anni lontani.",esito="Circa il"),
 guarda(fig('colonne',x=[str(i) for i in range(1,11)],s=[["","m",[x/2 for x in SU]],["","m",[x/2 for x in GIU]]],et='+n0',xl=[["0","1° anno"],["9","10° anno"]],leg=[['m','va meglio della media'],['c','va peggio']]),None,None),
 fai('disegna',"","","Scende piano, poi sempre più in fretta.",
  disegna=dict(x=["10","8","6","4","2","0"],veri=[30,26.8,23.2,19,13.4,0],noti=1,min=0,max=32,step=1,u="n0",vicino=3)),
 domanda("Hai le azioni di due banche italiane. Ne vuoi aggiungere una terza. Quale scelta calma di più le oscillazioni?",
  [("Un'azienda di medicine",1),("Una terza banca, più grande","Si muoverebbe quasi insieme alle prime due."),("Una banca che oscilla un po' meno","Scende quasi negli stessi giorni.")],
  "Quale scende in giorni diversi dalle altre due?","È la differenza che compensa, non il numero."),
 nome("Diversificazione","Mettere insieme cose che non si muovono uguale si chiama **diversificare**.",
  [("con correlazione 0,2, in punti",r"\A{15{,}5}=\B{20}\times\sqrt{\dfrac{1+\C{0{,}2}}{2}}"),("con le lettere",r"\A{\sigma_p}=\B{\sigma}\sqrt{\dfrac{1+\C{\rho}}{2}}")],
  [(r"\sigma_p","quanto oscillano insieme, metà e metà. σ si legge «sigma»"),(r"\sigma","quanto oscilla ognuno da solo: qui è uguale per tutti e due"),(r"\rho","la correlazione. Si legge «ro»")],"Il segno √ è la radice quadrata: è lo stesso che scrivere 1/2 in alto.",
  esame=[("volatilità, o deviazione standard","volatility, standard deviation"),("varianza: il quadrato della volatilità","variance"),("correlazione","correlation"),("rischio sistematico: la parte che resta anche con tantissimi titoli","systematic risk")]),
 piana=d3("Due titoli si muovono sempre nello stesso modo, nello stesso giorno. Ne compri metà e metà. Il rischio scende?",[("No, resta uguale",1),("Sì, si divide per due","Si divide se si compensano."),("Sì, un po'","È come averne uno solo.")],"Senza differenze non c'è niente che compensi."),
 tosta=d3("Un portafoglio, cioè tutti i titoli che hai, ne contiene tantissimi. Ognuno oscilla del 30% l'anno, e la correlazione tra loro è 0,25. Fino a dove può scendere l'oscillazione dell'insieme?",[("Fino a circa il 15%",1),("Fino a zero, se sono abbastanza","Una parte in comune resta."),("Fino al 23,7%, come con due titoli","Con altri titoli scende ancora.")],
  "La parte in comune resta: è il 15%.","Una parte dei movimenti è comune a tutti. Quella si può cancellare?"),
 fondo=[perche("Da dove viene il pavimento?",["n titoli in parti uguali, tutti con oscillazione σ","ogni coppia ha la stessa correlazione ρ"],
   [(r"n^2\sigma_p^2=n\sigma^2+n(n-1)\rho\sigma^2","il quadrato della somma: ci sono n titoli da soli, più n(n − 1) incroci tra titoli diversi. A sinistra c'è n² perché ogni titolo pesa 1/n"),(r"\sigma_p^2=\dfrac{\sigma^2}{n}+\Big(1-\dfrac1n\Big)\rho\,\sigma^2","dividi per n²: la prima parte diventa sempre più piccola, la seconda no"),(r"n=2:\ \sigma_p^2=\sigma^2\,\dfrac{1+\rho}{2}","con due titoli torna la formula di prima"),(r"n\to\infty:\ \sigma_p\to\sigma\sqrt{\rho}","con tantissimi titoli resta solo quello che hanno in comune")],
   "Con σ = 20 punti e ρ = 0,2:\n#due titoli, al quadrato|20^2 ÷ 2 + (1 − 1 ÷ 2) × 0,2 × 20^2|240\n#la radice|240^(1 ÷ 2)|15,5\n#tantissimi titoli, al quadrato|0,2 × 20^2|80\n#la radice|80^(1 ÷ 2)|8,9\nSotto 8,9 punti non si scende, nemmeno con mille titoli.","Se ρ = 1 non scende niente. Se ρ = 0 il pavimento è zero. Con tanti titoli ρ non può essere molto negativo: se il primo va contro il secondo e contro il terzo, quei due vanno insieme."),
  quandono("Quando ti protegge di meno","La correlazione non resta sempre uguale. Nei mercati che scendono le azioni tendono a somigliarsi di più: lo mostrano gli studi sulle borse dei diversi Paesi.",
   [("Anni normali, correlazione 0,2","insieme oscillano\n#metà e metà|20% × ((1 + 0,2) ÷ 2)^(1 ÷ 2)|15,5%"),("Anni agitati, correlazione 0,5","la protezione si riduce\n#metà e metà|20% × ((1 + 0,5) ÷ 2)^(1 ÷ 2)|17,3%"),("Un crollo, correlazione 0,9","è quasi come avere un titolo solo\n#metà e metà|20% × ((1 + 0,9) ÷ 2)^(1 ÷ 2)|19,5%"),("Uno oscilla di 10 punti, l'altro di 30","la formula corta non vale più: vuole due oscillazioni uguali. Sommi i due quadrati e due volte l'incrocio, con correlazione 0,2. Poi fai la radice, e dividi per due perché hai metà e metà\n#insieme|(10^2 + 30^2 + 2 × 0,2 × 10 × 30)^(1 ÷ 2) ÷ 2|16,7 punti\nÈ meno di 20, la via di mezzo. Ma è più dei 10 punti del titolo tranquillo da solo.")],
   "Protegge meno proprio quando servirebbe di più. Per questo molti aggiungono cose diverse per natura, come le obbligazioni, cioè prestiti a Stati e aziende, e i soldi sul conto. Ma nemmeno quelle compensano sempre: nel 2022 azioni e obbligazioni sono scese insieme."),
  spiega(("Che cosa vuol dire diversificare?",["mettere insieme cose che non si muovono uguale","gli anni brutti non coincidono"]),
   ("Perché due titoli rischiosi rischiano meno di uno?",["quando uno scende l'altro può compensare","più sono diversi, più compensano"]),
   ("Quando non funziona?",["quando i titoli si somigliano troppo","nei crolli, quando scendono insieme"]),
   ("Due titoli al 25%, correlazione 0,28. Quanto oscillano insieme, metà e metà?",r"25\%\times\sqrt{\dfrac{1+0{,}28}{2}}","Il 20%","Un passo alla volta.\n#dentro la radice|(1 + 0,28) ÷ 2|0,64\n#la radice|0,64^(1 ÷ 2)|0,8\n#per l'oscillazione di uno|25% × 0,8|20%"))],
 adesso="Se sono diversi, insieme tremano meno.",scena=[['ombrello','piove'],['gelato','c\'è il sole',1]],serve="Ba2.1.3",
 vero="Guarda i tuoi investimenti, o quelli di chi vuoi. Scrivi accanto a ognuno che cosa lo farebbe scendere. Se scrivi sempre la stessa cosa, è come averne uno solo.",
 fonti=[LONGIN,BCE22,BCE22T])

# ------------------------------------------------------------------ 3. il tempo
pz=lambda T,m=.06,s=.18:Phi(-m*math.sqrt(T)/s); qz=lambda T,m=.06,s=.18:math.exp(m*T-1.645*s*math.sqrt(T))-1
ck(pz(1),.3694,.0001); ck(pz(10),.1459,.0001); ck(qz(1),-.210,.001); ck(qz(10),-.2857,.001); ck(qz(6),-.306,.001); ck((1.645*.18/.12)**2,6.09,.01); ck(pz(5),.228,.001); ck(pz(15),.098,.001); ck(pz(25),.048,.001); ck(pz(10,.04),.241,.001)
ck((1.645*.18/.06)**2,24.35,.01); ck(pz(1,.05,.2),.4013,.0001); ck(pz(1,.05,.1),.3085,.0001); ck(pz(4,.05,.2),.3085,.0001); ck(qz(4,.05,.2),-.367,.001); ck(pz(16,.04,.16),.1587,.0001)
ck(qz(15,.07,.16),.031,.001); ck(qz(14,.07,.16),-.005,.001); ck(qz(1,.07,.16),-.176,.001); ck(pz(15,.07,.16),.045,.001); assert qz(24)<0<qz(25)
L('Ba2',2,3,
 scommetti("Un investimento cresce in media del 6% l'anno, ma si allontana spesso dalla media: di solito di 18 punti. Dopo un anno perdi 37 volte su 100, dopo dieci anni 15. Una volta su venti va proprio male: dopo un anno sei a −21%.","E dopo dieci anni, il caso brutto di una volta su venti com'è?",
  ["Migliora: −5%","Resta uguale: −21%","Peggiora: −29%"],2,"Aspettare rende la perdita più rara. Ma quando capita, dopo dieci anni è più grande.",esito="Il caso brutto"),
 guarda(barre([["Perdi, dopo 1 anno",[[37,'a']],"37 su 100"],["Perdi, dopo 10 anni",[[15,'a']],"15 su 100"],["Il caso brutto, dopo 1 anno",[[21,'c']],"−21%"],["Il caso brutto, dopo 10 anni",[[29,'c']],"−29%"]],max=40,leg=[['a','quante volte perdi'],['c','quanto perdi']]),None,None),
 fai('leva',"","","Quindici anni, con questi numeri.",
  leva=dict(nome="Anni di attesa",min=1,max=25,step=1,da=1,u='anno|anni',calc=dict(m="0.07*x",s="0.16*x^0.5",q="exp(m-1.645*s)-1",p="100*N(-m/s)"),val=[["Perdi, su 100 volte","p","n0"],["Nel caso brutto","q","+%1"]],ok="q>=0 & x<=15",a=15,
   fig=fig('linee',x=[1,25],s=[["","c","100*(exp(0.07*x-1.645*0.16*x^0.5)-1)"]],y=[-30,60],yl=[["0","in pari",1]],punti=[["x",0,"{q|+%0}"]],xl=[["1","1 anno"],["25","25 anni"]],leg=[['c','il caso brutto, una volta su venti']]))),
 domanda("Nora ha 40.000 €. Tra 4 anni gliene servono 35.000 per comprare casa. Le propongono un fondo che compra azioni, cioè pezzetti di aziende. Dopo 4 anni perde 31 volte su 100, e una volta su venti perde il 37% o più. Che cosa deve guardare?",
  [("Il caso brutto: i soldi non basterebbero",1),("Quante volte perde: 31 su 100 sono poche","Una casa non si compra 100 volte."),("La media: in 4 anni di solito si cresce","La media non è una promessa.")],
  "Quanto le resta, se va male?","Nel caso brutto le restano 25.200 €, e gliene servono 35.000."),
 nome("Due rischi diversi","Quante volte perdi e quanto perdi sono due domande diverse.",
  [("quante volte perdi, in dieci anni",r"\A{15\%}=N\left(-\dfrac{\B{60}}{\C{56{,}9}}\right)"),("quanto perdi se va male, in punti",r"-33{,}6=60-1{,}645\times56{,}9"),("con le lettere",r"\A{P}=N\left(-\dfrac{\B{\mu T}}{\C{\sigma\sqrt{T}}}\right)")],
  [("P","la probabilità di essere in perdita"),(r"\mu T","la crescita media di un anno, moltiplicata per gli anni. μ si legge «mi»"),(r"\sigma\sqrt{T}","l'oscillazione di un anno, moltiplicata per la radice degli anni: √ è il segno della radice. È lo stesso che moltiplicare i quadrati e poi fare la radice. σ si legge «sigma»"),("N","la curva a campana: dalla distanza dice quante volte succede. Il meno vuol dire sotto la media"),("1{,}645","quante oscillazioni sotto la media finisci, una volta su venti")],
  esame=[("probabilità di perdita","shortfall probability"),("valore a rischio: il caso brutto di una volta su venti è quello al 95%","Value at Risk (VaR)"),("distribuzione normale: la curva a campana","normal distribution"),("orizzonte temporale: tra quanto ti servono i soldi","time horizon")]),
 piana=d3("Un investimento è in perdita 23 volte su 100 dopo 5 anni, 10 su 100 dopo 15 anni. Se aspetti ancora di più, diventa impossibile perdere?",[("No, solo più raro",1),("Sì, dopo vent'anni al massimo","Non c'è un anno in cui il rischio finisce."),("Sì, se in media cresce","La media non è una promessa.")],"Raro non vuol dire impossibile."),
 tosta=d3("Un investimento cresce in media del 5% l'anno e oscilla di 20 punti: dopo un anno sei in perdita 40 volte su 100. Un altro cresce uguale, ma oscilla di 10. Quante volte perdi, dopo un anno?",[("Circa 31 su 100",1),("Circa 20 su 100, la metà di 40","Metà oscillazione non vuol dire metà perdite."),("Circa 40 su 100: la media è uguale","Conta anche quanto si muove.")],
  "La distanza dallo zero raddoppia, la probabilità scende da 40 a 31.","Quante oscillazioni ci sono tra la media e lo zero?"),
 fondo=[perche("Perché il caso brutto prima peggiora?",["ogni anno è indipendente dagli altri","la crescita si misura in logaritmi: sono i punti della spiegazione, e così gli anni si sommano","media μ e oscillazione σ restano uguali"],
   [(r"q(T)=\mu\,T-1{,}645\,\sigma\sqrt{T}","il caso di una volta su venti: la media cresce con T, l'oscillazione con la sua radice"),(r"q'(T)=\mu-\dfrac{1{,}645\,\sigma}{2\sqrt{T}}","la derivata: quanto cambia aspettando un po' di più. All'inizio T è piccolo, il secondo pezzo è grande, e il caso brutto scende"),(r"T=\left(\dfrac{1{,}645\,\sigma}{2\,\mu}\right)^2","il punto più basso: metti la derivata uguale a zero. Qui smette di scendere"),(r"T=\left(\dfrac{1{,}645\,\sigma}{\mu}\right)^2","quando torna in pari: metti q(T) uguale a zero. Arriva quattro volte più tardi")],
   "Mettiamo μ = 0,06 e σ = 0,18, cioè il 6% e i 18 punti di prima.\n#il punto più basso|(1,645 × 0,18 ÷ (2 × 0,06))^2|6,1 anni\n#il caso brutto a 6 anni|0,06 × 6 − 1,645 × 0,18 × 6^(1 ÷ 2)|−0,3653\n#in percentuale|e^(−0,3653) − 1|−30,6%\n#torna in pari dopo|(1,645 × 0,18 ÷ 0,06)^2|24,4 anni\nPer passare dai logaritmi alla percentuale si usa e, un numero fisso che vale circa 2,71828. È il conto esatto. Moltiplicare per 0,99, come nella spiegazione, è quasi uguale.","Se μ fosse zero il caso brutto peggiorerebbe per sempre."),
  quandono("Quando il conto è troppo ottimista","Qui ogni anno riparte da zero, e la media del 6% è certa. Nella realtà no.",
   [("La media vera è il 4%, non il 6%","perdi più spesso\n#la crescita di dieci anni|4 × 10|40 punti\n#le oscillazioni tra la media e lo zero|40 ÷ 56,9|0,7\nSulla curva a campana sono circa 24 volte su 100, non 15."),("Gli anni brutti arrivano a gruppi","il caso brutto è peggiore di quello del conto"),("Se dopo un crollo i prezzi risalissero più in fretta","il caso brutto sarebbe migliore. Ma nessuno può garantirlo"),("Il caso è ancora più raro","«una volta su venti» non è il limite: può andare anche peggio")],
   "La media futura non la sa nessuno. Quella del passato è una stima, e nemmeno tanto precisa."),
  spiega(("Che cosa migliora con il tempo?",["quante volte sei in perdita","diventa sempre più raro"]),
   ("Perché il caso brutto prima peggiora?",["gli anni cattivi possono sommarsi","la crescita media ci mette anni a coprirli"]),
   ("Quando il tempo è davvero dalla tua parte?",["quando sono decenni, non pochi anni","quando non devi vendere a una data precisa"]),
   ("Media 4% l'anno, oscillazione 16 punti, dopo 16 anni. Quante volte su 100 sei in perdita?",r"N\left(-\dfrac{4\times16}{16\times\sqrt{16}}\right)","Circa 16","Trova la distanza tra la media e lo zero.\n#la crescita|4 × 16|64 punti\n#i quadrati di 16 anni|16 × 16 × 16|4.096\n#la radice|4.096^(1 ÷ 2)|64 punti\n#quante oscillazioni|64 ÷ 64|1\nUna oscillazione sotto la media, o peggio, capita circa 16 volte su 100."))],
 adesso="Il tempo rende le perdite rare, non piccole.",scena=[['clessidra','1 anno: 37%'],['clessidra','10 anni: 15%',1]],serve="Ba2.2.1",
 vero="Pensa a un obiettivo tra cinque e dieci anni. Scrivi quanto potresti perdere senza doverlo rimandare.")

# ------------------------------------------------------------------ 4. i costi
ck(10000*1.06**30,57434.9,.1); ck(10000*1.05**30,43219.4,.1); ck(1-(1.05/1.06)**30,.2475,.0001); ck(10/200,.05); ck(1-(1.04/1.06)**10,.173,.0005); ck(1-(1.04/1.06)**20,.3168,.0005); ck(5000*1.035**20,9948.94,.01); ck(5000*1.05**20,13266.49,.01); ck(100*1.058**20,308.83); ck(100*1.05**20,265.33); ck(8000*.015,120); ck(1/.95-1,.0526,.0001)
ck(sum(100*1.05**(t-1)*1.06**(30-t) for t in range(1,31)),14215.5,.1)  # l'1% preso ogni anno, cresciuto fino alla fine: è proprio la differenza
L('Ba2',2,4,
 stima("Metti 10.000 € in un fondo, che li investe per te. Cresce del 6% l'anno: dopo 30 anni sono 57.435 €. Un secondo fondo compra le stesse cose, ma costa l'1% l'anno in più.","Quanti euro trovi con il secondo?",20000,60000,500,43000,2500,"€",
  "43.219 €: più di 14.000 in meno. L'1% non si paga una volta, si paga ogni anno per trent'anni.",esito="Circa"),
 guarda(fig('linee',x=[0,30],s=[["","m","10000*1.06^x"],["","c","10000*1.05^x"]],y=[0,60000],punti=[["30",0,"57.435 €"],["30",1,"43.219 €"]],xl=[["0","oggi"],["15","15 anni"],["30","30 anni"]],leg=[['m','senza l\'1% in più'],['c','con l\'1% in più']]),None,None),
 fai('conto',"","","La stessa spesa pesa dieci volte di più su chi versa poco alla volta.",
  titolo="10 € a ogni acquisto",conto=[
   scrivi("Versi 200 €. Che percentuale se ne va in commissione?",5,"%",r=["Compri per 200 €","5%"],ok="Dividi la commissione per quello che versi.\n#la parte che se ne va|10 ÷ 200|5%\n#ne restano|200 − 10|190 €\n#per tornare a 200|10 ÷ 190|5,3%",no="Dividi 10 per 200. Poi scrivilo come percentuale."),
   scrivi("Versi 2.000 € in una volta. E adesso?",.5,"%",r=["Compri per 2.000 €","0,5%"],ok="Dieci volte meno, con la stessa commissione.\n#la parte che se ne va|10 ÷ 2.000|0,5%",no="Dividi 10 per 2.000. Poi scrivilo come percentuale."),
   scrivi("Compri 200 € ogni mese. Quanto paghi di commissioni in un anno?",120,"€",r=["Un anno, ogni mese","120 €"],ok="Paghi ogni volta che compri, quindi dodici volte.\n#dodici acquisti|12 × 10|120 €",no="Quante volte compri in un anno? Ogni volta sono 10 €."),
   passo("Puoi versare 200 € al mese. Come abbassi il conto?",[("Compro ogni tre mesi, 600 € alla volta",1),("Compro 50 € ogni settimana, così è meno per volta","Più acquisti, più commissioni.\n#una alla settimana|52 × 10|520 €"),("Non cambia: in un anno verso sempre lo stesso","I soldi versati sono gli stessi, gli acquisti no. La commissione si paga a ogni acquisto.")],r=["Un anno, ogni tre mesi","40 €"],ok="Un anno ha dodici mesi: gli acquisti diventano quattro.\n#quanti acquisti|12 ÷ 3|4\n#in un anno|4 × 10|40 €\n#risparmi|120 − 40|80 €\n#su 600 € alla volta|10 ÷ 600|1,7%\nIn cambio, una parte dei soldi aspetta fino a tre mesi prima di essere investita.")]),
 domanda("Un fondo rende il 7% l'anno prima dei costi, e costa il 2% l'anno. Un altro rende il 6%, sempre prima dei costi, e costa lo 0,2%. Quale ti lascia di più?",
  [("Il secondo",1),("Il primo, perché rende di più","Prima dei costi sì. A te arriva meno."),("Sono quasi pari","Dopo vent'anni no.")],
  "Togli i costi, poi confronta.","Conta il rendimento che arriva a te."),
 nome("Costo annuo","La percentuale che un fondo si tiene ogni anno è il suo **costo annuo**.",
  [("quello che perdi in 30 anni",r"\A{24{,}8\%}=1-\left(\dfrac{\B{1{,}05}}{1{,}06}\right)^{\C{30}}"),("con le lettere",r"\A{q}=1-\Big(\tfrac{1+r-\B{c}}{1+r}\Big)^{\C{n}}")],
  [("q","la parte del risultato che perdi"),("c","il costo in più di un anno: qui l'1%"),("n","gli anni"),("r","quanto rende il fondo prima del costo in più: qui il 6%")],"Vale per qualsiasi cifra: conta solo quanto costa, e per quanto tempo.",
  esame=[("commissione di gestione: la parte che va a chi gestisce","management fee"),("costi correnti, o TER","ongoing charges, total expense ratio"),("rendimento lordo e netto: prima e dopo i costi","gross and net return"),("commissione di negoziazione: si paga a ogni acquisto","trading commission")],
  regole=dict(anno=2026,x=["Chi ti vende un fondo deve darti il KID prima che tu lo compri. È il documento con le informazioni chiave. Dentro ci sono anche i costi, in percentuale e in euro."],fonti=[KID])),
 piana=d3("Hai 8.000 € in un fondo che costa l'1,5% l'anno. Quanto paghi, più o meno, solo il primo anno?",[("120 €",1),("12 €","Hai spostato la virgola di un posto."),("Niente: i costi si pagano quando vendi","Quelli annuali si tolgono un po' alla volta.")],"8.000 per 1,5% fa 120 €."),
 tosta=d3("Un fondo costa il 2% l'anno in più di un altro uguale. Dopo 10 anni ti ha tolto il 17,3% del risultato. E dopo 20 anni?",[("Circa il 32%",1),("Il 34,6%, due volte tanto","Il secondo pezzo si prende su una cifra più piccola."),("Il 17,3%: è una percentuale fissa","Fissa è quella di ogni anno.")],
  "Due volte il 17,3%, ma la seconda su quello che resta.","Dopo 10 anni che parte ti resta? E dopo altri 10?"),
 fondo=[perche("Perché la parte persa non dipende da quanto metti?",["un versamento solo, per n anni","rendimento r e costo c sempre uguali"],
   [(r"V=C\,(1+r)^n","il fondo senza il costo in più: C è quanto metti"),(r"V_c=C\,(1+r-c)^n","il fondo con il costo in più"),(r"\dfrac{V_c}{V}=\left(\dfrac{1+r-c}{1+r}\right)^n","dividi il secondo per il primo: C sparisce"),(r"q=1-\dfrac{V_c}{V}\approx1-(1-c)^n","è la parte persa. Se r è piccolo dipende quasi solo da c e da n")],
   "Con r = 6%, c = 1% e n = 30:\n#la formula esatta|1 − (1,05 ÷ 1,06)^30|24,8%\n#quella corta|1 − 0,99^30|26%\nLa corta non chiede nemmeno il rendimento: basta il costo.","Con un anno solo perdi quasi c.\n#dopo un anno|1 − 1,05 ÷ 1,06|0,94%\nSono gli anni a farlo diventare grande. Molti fondi prendono la percentuale sul valore, quindi moltiplicano per 1 − c: il risultato cambia di poco."),
  quandono("Quando pagare di più ha senso","Un costo alto non è sempre uno spreco. Dipende da che cosa ricevi in cambio.",
   [("Un consulente che ti segue","può valere quello che costa, se ti evita errori grandi. Chiedi sempre quanto è, in euro"),("Due fondi copiano lo stesso indice, cioè lo stesso elenco di titoli","comprano le stesse cose: chi costa di più ti lascia di meno"),("Un conto costa 50 € l'anno, fissi","mettiamo di avere dentro 100.000 €, oppure 1.000 €\n#con 100.000 €|50 ÷ 100.000|0,05%\n#con 1.000 €|50 ÷ 1.000|5%"),("I mercati scendono del 3%","il costo si paga lo stesso\n#con l'1% di costi|−3% − 1%|−4%")],
   "Il costo lo conosci prima, il rendimento solo dopo. Nel 2025 l'ESMA, l'autorità europea dei mercati, ha misurato i fondi per i risparmiatori. Per esempio quelli che copiano un indice di obbligazioni, cioè di prestiti a Stati e aziende, costavano in tutto circa lo 0,5% l'anno. Quelli di azioni, scelte da chi gestisce il fondo, circa il 2%."),
  spiega(("Che cos'è il costo annuo di un fondo?",["la percentuale che si tiene ogni anno","è già tolta dal valore: non arriva una fattura"]),
   ("Perché l'1% diventa un quarto?",["si paga ogni anno, su una cifra che cresce","si perde anche quello che quei soldi avrebbero reso"]),
   ("Quando una commissione fissa pesa di più?",["quando compri poco alla volta","quando compri spesso"]),
   ("5.000 € per 20 anni. Il fondo rende il 5% prima dei costi, e costa l'1,5%. Quanto trovi?",r"5.000\times1{,}035^{20}","9.949 €","Prima togli il costo, poi fai crescere.\n#cresce ogni anno del|5% − 1,5%|3,5%\n#dopo vent'anni|5.000 × 1,035^20|9.949 €\n#senza costi|5.000 × 1,05^20|13.266 €\n#il costo ti ha tolto|13.266 − 9.949|3.317 €"))],
 adesso="L'1% l'anno, in trent'anni, è un quarto di tutto.",scena=[['forbici','1% l\'anno'],['pila','57.435 €',1]],serve="Ba1.1.3",
 vero="Se hai un fondo, cerca il KID, il suo documento con le informazioni chiave. Guarda i costi correnti di ogni anno. Moltiplica quella percentuale per quello che hai dentro: è più o meno la spesa di quest'anno.",
 fonti=[KID,ESMA])

# ---- l'ingresso del capitolo e le consegne degli esercizi
racconto('Ba2',2,"Dalla ruota si vede tutto il porto. Sale, scende, risale. Rally guarda le cabine e si fa tre domande: quanto si può scendere, per quanto tempo, e quanto costa il giro.",
 ["calcolare quanto serve per tornare in pari", "mescolare due cose rischiose e rischiare meno", "riconoscere un costo piccolo che diventa grande"])
consegna('Ba2-2-1',"Aumenta la perdita finché, per tornare in pari, serve il 300%","Parti da 100 €. Guadagnare il 300% vuol dire avere quattro volte tanto: i soldi che hai, più altre tre volte.","serve un guadagno del 300%")
consegna('Ba2-2-2',"Trascina i pallini: quanto oscillano insieme, se vanno d'accordo sempre meno?","Due titoli nuovi, da soli oscillano di 30 punti. Sotto c'è in quanti anni su dieci si muovono dalla stessa parte. Con 10 su 10 fanno 30 anche insieme: è il primo pallino.")
consegna('Ba2-2-3',"Aggiungi anni finché anche il caso brutto torna in pari","Un altro investimento: cresce in media del 7% l'anno e oscilla di 16 punti. La linea è il caso di una volta su venti. Guarda che cosa fa nei primi anni, e fermati appena torna sopra «in pari».","il caso brutto non perde più")
consegna('Ba2-2-4',"Calcola quanto pesa una commissione fissa","C'è un secondo modo di pagare: una **commissione**, cioè un prezzo che paghi a ogni acquisto. Qui sono 10 €, che tu compri per 200 € o per 2.000.")
