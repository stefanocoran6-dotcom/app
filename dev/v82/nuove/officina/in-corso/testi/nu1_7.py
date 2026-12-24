"""Nu1, capitolo 7, «Che forma ha il caso?». La fonderia delle campane.
Da dove vengono i dati della 2: le chiusure giornaliere dell'S&P 500 dal 3 gennaio 1950 al 31 dicembre 2025 (dati di Great Tables, 1.0 e successive), contate una per una: 19.120 variazioni, media 0,04%, deviazione standard 0,99%.
Sotto −2%, −3%, −4%, −5% ce ne sono 442, 132, 56 e 30. Contando dalla media, con la deviazione esatta, i giorni oltre cinque deviazioni restano 30.
Prima del 4 marzo 1957 l'indice seguiva 90 aziende: dal 1957 in poi i giorni oltre il 5% sono 28 su 30, quindi il risultato non cambia. Entro mezzo punto dalla parità ci sono 10.095 giorni.
Che cosa invecchia: quei conteggi si fermano al 2025, e il testo lo dice."""
from scrivi import *
STORIA=("S&P Dow Jones Indices, la storia dell'indice: segue 500 aziende dal 4 marzo 1957, prima ne seguiva 90","https://www.spglobal.com/spdji/en/research-insights/index-literacy/the-sp-500-and-the-dow/")
SP500=("Le chiusure giornaliere dell'S&P 500 dal 1950, nei dati di Great Tables: i giorni sono contati da qui","https://posit-dev.github.io/great-tables/reference/data.sp500.html")
FED87=("Federal Reserve, «A Brief History of the 1987 Stock Market Crash», M. Carlson, 2007","https://www.federalreserve.gov/pubs/feds/2007/200713/200713pap.pdf")
PEGGIORI=("Le variazioni più grandi dell'S&P 500 in un giorno, giorno per giorno","https://en.wikipedia.org/wiki/List_of_largest_daily_changes_in_the_S%26P_500_Index")
MANDEL=("The Christian Science Monitor, 28 settembre 2004, sui conti di Mandelbrot e Hudson: 58 giorni previsti, 1.001 veri","https://www.csmonitor.com/2004/0928/p16s01-bogn.html")

# ------------------------------------------------------------------ 1. la serie fortunata
from itertools import product
bino=lambda n,k,p:math.comb(n,k)*p**k*(1-p)**(n-k)
ck(1000*.5**3,125); assert [sum(1 for z in product((0,1),repeat=3) if sum(z)==k) for k in range(4)]==[1,3,3,1]
ck(.97**50,.2181,.0001); ck(50*.03,1.5); ck(800*.5**5,25); ck(1000*.5**4,62.5); assert [math.comb(4,k) for k in range(5)]==[1,4,6,4,1]; ck(24*.125,3); ck(1/36,.0278,.0001); ck(sum(bino(100,k,.5) for k in range(60,101)),.0284,.0001); ck(math.sqrt(100*.5*.5),5)
ck(.98**100,.1326,.0001); ck(1/.98**100,7.54,.01); ck(math.sqrt(100*.02*.98),1.4); ck(.8**4,.4096); ck(100*(.9*.01+.1*.11),2); ck(.9*.99**100+.1*.89**100,.3294,.0001)
# una serie di almeno tre uguali in dieci lanci
assert sum(1 for z in product('TC',repeat=10) if any(z[i]==z[i+1]==z[i+2] for i in range(8)))==846
ck(sum(1 for z in product('TC',repeat=10) if any(z[i]==z[i+1]==z[i+2] for i in range(8)))/1024,.8262,.001)
L('Nu1',7,1,
 stima("Un ragazzino segna un rigore su due: come una moneta, che dà testa una volta su due. Oggi ne tira tre e fa tre gol.","Su 1.000 ragazzini come lui, quanti fanno tre su tre?",0,500,5,125,40,"ragazzini",
  "Circa 125, cioè uno su otto. Non sono più bravi degli altri: segnano tutti un rigore su due."),
 guarda(fig('colonne',x=["all'inizio","1° tiro","2° tiro","3° tiro"],s=[["","a",[1000,500,250,0]],["","c",[0,0,0,125]]],et="n0",leg=[['a','hanno sempre segnato'],['c','tre gol su tre']],lab="Partono in 1.000. Dopo il primo rigore 500 hanno sempre segnato, dopo il secondo 250, dopo il terzo 125"),None,None),
 fai('lancia',"-","-","-",
  lancia=dict(nomi=["0 gol","1 gol","2 gol","3 gol","4 gol"],esito="(caso()<0.5)+(caso()<0.5)+(caso()<0.5)+(caso()<0.5)",quanti=[1,10,100],verbo="Tira",forti=[4],val=[["Serie tirate","n","n0"],["Quattro su quattro","f4","n0"],["Ogni cento","100*f4/n","n1"]],ok="n>=300",attesi=[125,500,750,500,125])),
 domanda("Una banca ha prestato soldi a 50 clienti. Ognuno ha 3 probabilità su 100 di non restituirli, qualunque cosa facciano gli altri. Dopo un anno hanno pagato tutti, e il direttore dice: «Siamo bravissimi». Quante volte succede per puro caso?",
  [("Circa 22 volte su 100",1),("3 volte su 100","-"),("Quasi mai: qualcuno doveva mancare","-")],"-","-"),
 nome("Distribuzione binomiale","-",
  [("tre su tre",r"\A{0{,}125}=\B{0{,}5}^{\C{3}}"),("tutti giusti, con le lettere",r"\A{P}=\B{p}^{\,\C{n}}")],
  [("P","la probabilità che vadano bene tutti. Con 1.000 ragazzini, 0,125 vuol dire 125"),("p","la probabilità che vada bene un tentativo solo"),("n","quanti tentativi sono")],conto="Sono",
  esame=[("distribuzione binomiale","binomial distribution"),("prova di Bernoulli: un tentativo che va bene o va male","Bernoulli trial"),("eventi indipendenti: uno non cambia l'altro","independent events"),("valore atteso: quanti ne escono in media","expected value")],
  libri=(r"P(X=k)=\binom{n}{k}\,p^k\,(1-p)^{n-k}",r"è la probabilità di avere proprio k successi su n. \(\binom{n}{k}\) si legge «n su k» e conta in quanti modi possono capitare. Con k = n resta \(p^n\)")),
 piana=d3("Tiri due dadi. Quante volte escono due sei?",[("Una volta su 36",1),("Una volta su 12","-"),("Una volta su 6","-")],"-","-"),
 tosta=d3("Un ragazzino di solito segna un rigore su due. In un torneo ne tira 100 e ne segna 60. Su 100 tiri, di solito ci si allontana dalla media di 5 gol. Che cosa pensi di quei 60 gol?",[("È raro: per caso capita 3 volte su 100",1),("È normale: 60 è vicino alla media","-"),("È impossibile che sia solo un caso","-")],"-","-"),
 fondo=[perche("Quanti ne escono, e di quanto ci si allontana?",["n tentativi, e uno non cambia l'altro","ognuno riesce con la stessa probabilità p"],
   [(r"\binom nk\,p^k(1-p)^{n-k}","la probabilità di averne k giusti: in quanti modi possono capitare, per la probabilità di un modo solo"),(r"\mu=n\,p","la media, cioè quanti ne aspetti. Si legge «mu»"),(r"p\,(1-p)^2+(1-p)\,p^2=p\,(1-p)","la varianza di un tentativo solo, cioè la media dei quadrati delle distanze dalla media. Il tentativo vale 1 se riesce e 0 se no, e la sua media è p"),(r"\sigma^2=n\,p\,(1-p)","la varianza di tutti: se i tentativi non si influenzano, le varianze si sommano"),(r"\sigma=\sqrt{n\,p\,(1-p)}","la deviazione standard è la radice della varianza: di quanto ci si allontana di solito dalla media. Nei conti la radice si scrive con l'esponente 1/2")],
   "Una banca fa 100 prestiti, ognuno con il 2% di rischio di non tornare.\n#quante volte torna|100% − 2%|98%\n#in media non ne tornano|100 × 2%|2\n#la varianza|100 × 2% × 98%|1,96\n#la deviazione standard|1,96^(1 ÷ 2)|1,4\n#nessun guaio in tutto l'anno|0,98^100|13,26%\nQuindi un anno senza guai capita circa una volta ogni sette o otto.\n#una volta ogni|1 ÷ 13,26%|7,5 anni",
   "Se p è 0 o 1 la deviazione è zero: sai già come va a finire."),
  quandono("Quando la formula sbaglia","Vuole tentativi che non si influenzano, e una probabilità che non cambia.",
   [("Cento prestiti nella stessa città","se chiude la fabbrica dove lavorano in tanti, smettono di pagare insieme"),("Un rigorista che si emoziona","il terzo tiro dipende dai primi due: la probabilità cambia"),("Arriva una recessione, cioè un periodo in cui l'economia cala","il rischio sale per tutti nello stesso momento"),("Peschi carte e non le rimetti nel mazzo","ogni carta pescata cambia la probabilità della prossima")],
   "Se i prestiti sono legati la media non cambia, ma cambia la forma. Immagina 100 prestiti, con un rischio dell'1% in nove anni su dieci (cioè 0,9) e dell'11% nell'anno di recessione (0,1).\n#in un anno normale tornano|100% − 1%|99%\n#scritto come numero|99 ÷ 100|0,99\n#in media, prestiti che non tornano|100 × (0,9 × 1% + 0,1 × 11%)|2\n#un anno normale senza guai|0,99^100|36,6%\n#un anno senza guai, contando tutti|0,9 × 36,6%|32,9%\nNell'anno di recessione, infatti, che tornino tutti non capita quasi mai. Se i prestiti fossero slegati, con il rischio sempre al 2%, sarebbe 13,26%: è il conto di «Perché è vero». Gli anni perfetti sono molti di più, e nella recessione i guai arrivano insieme.\n#in recessione, prestiti che non tornano|100 × 11%|11"),
  spiega(("Che cosa conta la binomiale?",["quante volte va bene su n tentativi","se i tentativi hanno la stessa probabilità e non si influenzano"]),
   ("Perché una serie perfetta non dimostra bravura?",["anche il caso ne fa, e si può calcolare quante","più persone provano, più ne vedi"]),
   ("Quando un risultato comincia a dire qualcosa?",["quando i tentativi sono tanti","quando è lontano dalla media almeno due deviazioni standard, cioè il doppio del solito"]),
   ("Quattro tiri, ognuno a segno 8 volte su 10, cioè 0,8. Quanto spesso li segna tutti?",r"0{,}8^4","41 volte su 100","Ecco come si fa.\n#i primi due|0,8 × 0,8|0,64\n#i primi tre|0,64 × 0,8|0,512\n#tutti e quattro|0,512 × 0,8|0,4096\n#su 100 volte|100 × 0,4096|41\nMeno di metà, anche per uno bravo."))],
 adesso="Anche il caso fa serie perfette: tre su tre, una volta su otto.",scena=[['bersaglio','3 su 3'],['dadi','bravo o fortuna?',1]],serve="Ba2.4.4",
 vero="Lancia una moneta dieci volte e scrivi i risultati in fila. Cerca tre facce uguali di seguito. Le file possibili sono 1.024, e in 846 ci sono almeno tre facce uguali di seguito. Quindi capita circa 8 volte su 10: tre uguali di fila, da sole, non dicono niente sulla moneta.")

# ------------------------------------------------------------------ 2. le code spesse
for k,q in((2,.02275),(3,.00135)): ck(Phi(-k),q,.000005)
ck(1/Phi(-5)/1e6,3.5,.02); ck(Phi(-5)*1e7,2.87,.005); ck(1/Phi(-5)/252,13843,1); ck(19120*Phi(-2),435,.1); ck(19120*Phi(-3),25.8,.02); ck(19120*Phi(-4),.61,.005); ck(19120*Phi(-5),.0055,.0001)
ck(1/Phi(-8)/1e15,1.607,.001); ck(1/Phi(-4),31574,1); ck(1/Phi(-4)/252,125.3,.1); ck(2*Phi(-2),.0455,.0001); ck(1-2*Phi(-.5),.3829,.0001); ck(2*Phi(-1),.317,.001)
def t4(t):
    n=40000; a=-300.; h=(t-a)/n; f=lambda x:.375*(1+x*x/4)**-2.5
    return h*(.5*f(a)+.5*f(t)+sum(f(a+i*h) for i in range(1,n)))
ck(1/t4(-5*math.sqrt(2)),948,1); ck(1/t4(-5*math.sqrt(2))/252,3.76,.01)
# i giorni calmi e quelli agitati, mescolati
sg=math.sqrt(.9*.8**2+.1*3**2); ck(sg,1.215,.001); ck(Phi(-6/3),.02275,.00001); ck(1/(.9*Phi(-6/.8)+.1*Phi(-6/3))/252,1.744,.002)
s1=math.sqrt(.9*.6**2+.1*2.6**2); ck(s1,1,1e-9); ck(Phi(-5/2.6),.02724,.00001); ck(.9*Phi(-5/.6)+.1*Phi(-5/2.6),.002724,.000001); ck(1/.002724/252,1.457,.001); ck(.002724/Phi(-5),9503,5)
C2,V2=[435,26,1,0],[442,132,56,30]
L('Nu1',7,2,
 stima("In Borsa si comprano pezzi di aziende. L'S&P 500 è un indice: segue insieme 500 grandi aziende americane. Di solito in un giorno si sposta dell'1%, in su o in giù. Molti usano una curva, la campana, per dire quanto è raro un giorno che perde più del 5%.","Secondo la campana, ogni quanti anni capita un giorno così?",0,20000,500,14000,4000,"anni",
  "Uno ogni 14.000 anni circa, dice la campana. Nella Borsa americana, dal 1950 al 2025, ne sono capitati trenta."),
 guarda(fig('colonne',x=["2%","2%","3%","3%","4%","4%","5%","5%"],s=[["","n",[C2[0],0,C2[1],0,C2[2],0,C2[3],0]],["","c",[0,V2[0],0,V2[1],0,V2[2],0,V2[3]]]],et="n0",leg=[['n','quanti ne aspetta la campana'],['c','quanti ce ne sono stati']],
   lab="Giorni di perdita dell'S&P 500 dal 1950 al 2025. Oltre il 2%: la campana ne aspettava 435, ce ne sono stati 442. Oltre il 3%: 26 contro 132. Oltre il 4%: 1 contro 56. Oltre il 5%: 0 contro 30"),None,None),
 fai('stima',"-","-","-",
  stime=[dict(q="Hai 6.000 €. Di solito in un giorno si spostano del 2%. In media, invece, stanno quasi fermi. Quanto perdi in un giorno a cinque deviazioni sotto la media?",min=0,max=2000,step=50,giusto=600,vicino=100,unita="€",dopo="Una deviazione è il 2% dei tuoi soldi. Poi ne conti cinque.\n#una deviazione|6.000 × 2%|120 €\n#cinque deviazioni|120 × 5|600 €"),
   dict(q="Passa a un altro indice, il Dow Jones, che oggi segue 30 grandi aziende americane. Dal 1916 al 2003 la campana si aspettava 58 giorni con uno spostamento oltre il 3,4%, in su o in giù. Quanti ce ne sono stati?",min=0,max=2000,step=10,giusto=1001,vicino=300,unita="",dopo="Se lo chiedi alla storia, sono 1.001 giorni. Dividi per quelli previsti: vuoi sapere quante volte di più sono.\n#quante volte di più|1.001 ÷ 58|17"),
   dict(q="Uno spostamento oltre il 7%, per la campana, capita una volta ogni 300.000 anni. Dal 1916 al 2003 sono passati 87 anni. Quante volte è successo?",min=0,max=100,step=1,giusto=48,vicino=20,unita="",dopo="È successo 48 volte. Dividi gli anni per le volte: trovi ogni quanto è capitato. Poi confronta con i 300.000 anni della campana.\n#uno ogni|87 ÷ 48|1,8 anni\n#quante volte più spesso del previsto|300.000 ÷ 1,8|166.667")]),
 domanda("Un responsabile dei rischi, in una banca, usa la campana come modello, cioè per calcolare quanto è raro un giorno. Dice: «È stato un giorno a otto deviazioni sotto la media, nessuno poteva prevederlo». L'anno dopo succede di nuovo. Che cosa pensi?",
  [("Che era sbagliato il suo modello",1),("Che è stato sfortunato due volte","-"),("Che i mercati non sono più quelli di prima","-")],"-","-"),
 nome("Code spesse","-",
  [("a due deviazioni, un giorno ogni",r"\B{44}=\dfrac{1}{\D{2{,}275\%}}"),("a cinque, una volta ogni quanti anni",r"\A{13.889}=\dfrac{\B{3.500.000}}{\C{252}}"),("con le lettere",r"\B{D}=\dfrac{1}{\D{p}}\quad\A{T}=\dfrac{\B{D}}{\C{b}}")],
  [("T","ogni quanti anni capita"),("D","ogni quanti giorni capita"),("b","i giorni di Borsa in un anno, circa 252"),("p","la probabilità di un giorno così, letta nella tabella della campana")],conto="La campana dice uno ogni",
  esame=[("distribuzione normale, o di Gauss","normal distribution"),("code spesse, o leptocurtosi","fat tails, leptokurtosis"),("valore standardizzato: la distanza dalla media, contata in deviazioni","z-score"),("distribuzione t di Student: una curva con le code spesse","Student's t-distribution")],
  libri=(r"z=\dfrac{x-\mu}{\sigma}\qquad \Phi(z)=P(Z\le z)",r"z dice a quante deviazioni sei dalla media. Φ si legge «fi»: è la probabilità di stare sotto z, e la dà la tabella. Per esempio \(\Phi(-2)=2{,}275\%\)")),
 piana=d3("Una fonderia fa campane da 50 kg. Il peso segue la curva a campana, con una deviazione standard di 1 kg. Su 100 campane, quante sono sotto i 48 kg o sopra i 52?",[("Circa 5",1),("Nessuna","-"),("Circa 32","-")],"-","-"),
 tosta=d3("In un mercato nove giorni su dieci sono calmi: di solito il prezzo si sposta dello 0,8%. Uno su dieci è agitato: si sposta del 3%. In ogni tipo di giorno vale la campana. Ogni quanto capita un giorno che perde più del 6%?",[("Quasi ogni due anni",1),("Meno di una volta ogni mille anni","-"),("Ogni due mesi circa","-")],"-","-"),
 fondo=[perche("Da dove nascono le code spesse?",["ogni giorno è calmo con probabilità q, agitato con probabilità 1 − q","ogni tipo di giorno, da solo, segue la campana, con media zero"],
   [(r"\sigma^2=q\,\sigma_c^2+(1-q)\,\sigma_a^2","la varianza di tutti i giorni insieme è la media delle due: σ con la c per i calmi, con la a per gli agitati"),(r"P=q\,\Phi\!\left(\tfrac{-5\sigma}{\sigma_c}\right)+(1-q)\,\Phi\!\left(\tfrac{-5\sigma}{\sigma_a}\right)","la probabilità di stare oltre cinque deviazioni sotto la media, un tipo di giorno alla volta. Φ è la tabella della campana"),(r"P\approx(1-q)\,\Phi\!\left(\tfrac{-5\sigma}{\sigma_a}\right)","i giorni calmi non arrivano quasi mai fin lì: restano gli agitati"),(r"P>\Phi(-5)","per un giorno agitato la stessa perdita è a meno di cinque delle sue deviazioni. Quindi capita molto più spesso")],
   "Immagina che nove giorni su dieci (0,9) si spostino di 0,6 punti, e uno su dieci (0,1) di 2,6 punti. Un punto è l'1%. L'esponente 1/2 vuol dire radice quadrata.\n#la varianza|0,9 × 0,6^2 + 0,1 × 2,6^2|1\n#la deviazione standard, in punti|1^(1 ÷ 2)|1\n#cinque deviazioni|1% × 5|5%\n#per un giorno agitato sono|5 ÷ 2,6|1,92 deviazioni\nSe lo cerchi nella tabella, sotto quel punto sta il 2,72% dei giorni agitati (senza arrotondare 1,92).\n#su tutti i giorni|0,1 × 2,72%|0,272%\n#uno ogni|1 ÷ 0,272%|368 giorni\n#in anni|368 ÷ 252|1,5 anni\nLa campana da sola diceva circa 14.000 anni, con la stessa deviazione dell'1%.","Se i due tipi di giorno si spostano uguale, torna la campana.",
   anche="C'è un numero che misura le code: la **curtosi**. Prendi la media delle distanze dalla media alla quarta potenza, e la dividi per la varianza al quadrato. La campana fa sempre 3. Se viene più di 3, le code sono spesse. Immagina ancora i giorni di prima: ogni tipo di giorno, da solo, segue la campana. Quindi la sua media delle quarte potenze è 3 volte la sua deviazione alla quarta.\n#la curtosi|3 × (0,9 × 0,6^4 + 0,1 × 2,6^4) ÷ 1^2|14,06"),
  quandono("Come cambiano le code","",
   [("Dopo un giorno enorme","ne arrivano altri: i giorni agitati stanno vicini. Dei trenta giorni oltre il 5%, dodici sono tra settembre 2008 e gennaio 2009"),("Un mese invece di un giorno","le code si assottigliano, perché giorni buoni e cattivi si compensano. Però restano"),("Il cambio tra due monete, tenuto fermo per anni da una banca centrale","sembra calmissimo. Se la banca smette, può saltare tutto in un giorno"),("Vicino alla media","nemmeno lì la campana è precisa: i giorni quasi fermi sono di più. Per esempio, dal 1950 al 2025 si sono spostati meno dello 0,5%, in su o in giù, 10.095 giorni. Se lo cerchi nella tabella, lì sta solo il 38,29% dei giorni\n#la campana ne aspetta|19.120 × 38,29%|7.321"),("Errori di misura, altezze, pesi","la campana va bene: tante piccole cause, ognuna per conto suo")],
   "C'è una curva già pronta con le code spesse: la **t di Student**. Ha un numero in più, i gradi di libertà. Più è basso, più le code sono spesse. Prova con 4 gradi di libertà e la stessa deviazione standard, e fai fare il conto a un computer: per esempio, un giorno oltre cinque deviazioni sotto la media capita ogni 948 giorni.\n#in anni|948 ÷ 252|3,8 anni\nÈ molto più vicino a quello che si è visto davvero."),
  spiega(("Che cosa vuol dire code spesse?",["i casi estremi capitano molto più spesso che nella campana","anche i giorni quasi fermi sono più di quanti ne aspetta la campana"]),
   ("Perché nei mercati le code sono spesse?",["giorni calmi e giorni agitati sono mescolati","quando c'è paura vendono tutti insieme"]),
   ("Quando la campana va bene?",["quando tante piccole cause agiscono ognuna per conto suo","per un'idea dei giorni comuni, non di quelli peggiori"]),
   ("Un'azione, cioè un pezzetto di un'azienda, si sposta di solito del 2,5% al giorno. Quanto perde a quattro deviazioni sotto la media? La campana dice un giorno ogni 31.574, e la Borsa apre 252 giorni l'anno: ogni quanti anni capita?",r"4\times2{,}5\%","10%, ogni 125 anni","Ecco come si fa.\n#quattro deviazioni|2,5% × 4|10%\n#in anni|31.574 ÷ 252|125 anni\nCon le code spesse capita molto prima."))],
 adesso="Se l'impossibile succede due volte, è sbagliato il modello.",scena=[['campana','quanto è raro?'],['grafico','dal 1950 al 2025',1]],serve="Nu1.7.1",
 fonti=[SP500,STORIA,PEGGIORI,FED87,MANDEL],
 vero="Cerca sul web i giorni peggiori di un indice, per esempio il FTSE MIB della Borsa italiana. Conta quelli che hanno perso più del 5%. Se hai soldi investiti in Borsa, moltiplica la cifra per 0,05: è quanto perdi quando i tuoi investimenti scendono del 5% in un giorno.")

# ------------------------------------------------------------------ 3. le simulazioni
se=lambda p,n:math.sqrt(p*(1-p)/n); ck(100*se(.05,1000),.689,.001); ck(100*se(.05,10000),.218,.001); ck(100*se(.05,100000),.0689,.0001)
# la moneta, quattro lanci: i sedici modi, uno per uno
q4=[(sum(z)/4-.5)**2 for z in product((0,1),repeat=4)]; ck(math.sqrt(sum(q4)/16),.25); ck(se(.5,4),.25); ck(se(.5,1),.5)
ck(100*se(.2,400),2); ck(100*se(.2,6400),.5,1e-9); assert 100*se(.2,6000)>.5001; ck((1-1e-4)**1e4,.3679,.0001); ck(se(.36,144),.04,1e-9); ck(se(.02,2000),.00313,.00001); ck(se(.0002,5000),.0002,.000001)
ck(math.sqrt(475),21.8,.01); ck(21.8/math.sqrt(1000),.69,.001); ck(40.13-30.85,9.28); ck(100*se(.1,2500),.6); ck(100*se(.1,100),3)
ck(Phi(-.5),.3085,.0001); ck(Phi(-.25),.4013,.0001); ck(100*se(.3085,1e6),.0462,.0001); ck(se(.1286,500),.015,.0001)
# trenta giri veri del programma: il numero di perdite, con p = 5% (random.Random(237), in quest'ordine)
import random
G1=[43,56,46,48,57,54,61,53,61,43]; G2=[497,505,512,492,533,478,554,501,473,511]; G3=[5039,5031,4907,5087,4978,5071,4990,5026,5052,5016]
rr=random.Random(237); assert [sum(rr.random()<.05 for _ in range(1000)) for _ in range(10)]==G1 and [sum(rr.random()<.05 for _ in range(10000)) for _ in range(10)]==G2
nube=[[str(round(c+(i-4.5)*.062,3)),str(round(100*g/n,3)),k] for c,n,k,G in((1,1000,'c',G1),(2,10000,'g',G2),(3,100000,'m',G3)) for i,g in enumerate(G)]
L('Nu1',7,3,
 scommetti("Un programma inventa 1.000 volte come può andare il tuo prossimo anno, con numeri a caso. Conta quante volte perdi soldi: il 4,3%. Lo rilanci, e dice 5,6%. La risposta giusta sarebbe 5%.","Per sbagliare dieci volte meno, quante volte deve inventare l'anno?",
  ["2.000: basta il doppio","10.000: dieci volte di più","100.000: cento volte di più"],2,
  "100.000. Per dividere l'errore per dieci servono cento volte più prove.",esito="Servono"),
 guarda(fig('nuvola',x=["0.15","3.45"],y=["3.8","6.4"],p=nube,rette=[["5","n","0.55","3.45"]],xl=[["1","1.000"],["2","10.000"],["3","100.000"]],yl=[["4","4%"],["5","5%"],["6","6%"]],leg=[['c','1.000 giocate'],['g','10.000'],['m','100.000'],['n','la risposta giusta: 5%']],
   lab="Dieci risposte con 1.000 giocate vanno dal 4,3 al 6,1%. Con 10.000 dal 4,7 al 5,5. Con 100.000 stanno tutte attorno al 5%"),None,None),
 fai('leva',"-","-","-",
  leva=dict(nome="Giocate",min=400,max=12000,step=400,da=400,u='n0',calc=dict(e="100*rad(0.16/x)",g="x"),val=[["Errore, in punti","e","n2"],["Quante volte le prime 400","x/400","n0"]],ok="e<=0.5001 & 100*rad(0.16/(x-400))>0.5001",a=6400,
   fig=fig('linee',x=[400,12000],s=[["","m","100*rad(0.16/x)"]],y=[0,2.2],yl=[["0.5","0,5: ti basta questo",1]],punti=[["g",0,""]],xl=[["400","400"],["12000","12.000"]]))),
 domanda("In Borsa si comprano pezzi di aziende. Un programma ne inventa il prossimo anno, un milione di volte, e scrive: «Probabilità di perdere: 30,85%». Chi lo ha fatto ha deciso che la Borsa in media sale dell'8% l'anno, e di solito se ne allontana del 16%. Quanto ti fidi di quel numero?",
  [("Poco: quell'8% potrebbe essere sbagliato",1),("Molto: con un milione di prove non sbaglia","-"),("Poco: serve un altro milione di prove","-")],"-","-"),
 nome("Errore di simulazione","-",
  [("con 1.000 giocate",r"\A{0{,}0069}=\sqrt{\dfrac{\B{0{,}05\times0{,}95}}{\C{1.000}}}"),("con le lettere",r"\A{e}=\sqrt{\dfrac{\B{p\,(1-p)}}{\C{N}}}")],
  [("e","di quanto sbaglia di solito la risposta. 0,0069 vuol dire 0,69 punti"),("p","la probabilità che cerchi"),("N","quante giocate fai. Dividere prima e fare la radice dopo dà lo stesso risultato della spiegazione"),("1-p","la probabilità che non succeda")],"Dieci volte meno errore, cento volte più giocate.",
  esame=[("simulazione Monte Carlo","Monte Carlo simulation"),("errore standard","standard error"),("simulazione storica: si ripescano i giorni veri del passato","historical simulation"),("rischio di modello: l'ipotesi di partenza è sbagliata","model risk")],
  libri=(r"\mathrm{SE}(\hat p)=\sqrt{\dfrac{\hat p\,(1-\hat p)}{N}}",r"SE è l'errore standard. \(\hat p\) si legge «p cappuccio»: è la risposta del programma, e si mette al posto della p vera, che non conosci")),
 piana=d3("Con 500 giocate un programma sbaglia di solito di 1,5 punti. Lo fai girare con 4.500. Di quanto sbaglia?",[("0,5 punti",1),("0,17 punti","-"),("Sempre 1,5 punti","-")],"-","-"),
 tosta=d3("Un programma inventa 10.000 volte il prossimo anno. Tu cerchi un disastro che ha una probabilità su 10.000. Quanto è probabile che il programma non lo mostri mai?",[("Più di una volta su tre",1),("Zero: su 10.000 ne esce uno","-"),("Quasi certo: è troppo raro","-")],"-","-"),
 fondo=[perche("Da dove viene la radice?",["N giocate che non si influenzano","ognuna dà 1 se perdi e 0 se no: la chiami X"],
   [(r"\hat p=\dfrac1N\sum_j X_j","la risposta è la media di tanti zeri e uno. Il segno Σ vuol dire: somma tutte le giocate"),(r"\mathrm{var}(X_j)=p\,(1-p)","la varianza di una giocata sola: la media dei quadrati delle distanze da p. È la scorciatoia della spiegazione: (1 − p) al quadrato, per p, più p al quadrato, per (1 − p), fa proprio p(1 − p)"),(r"\mathrm{var}(\hat p)=\dfrac{N\,p(1-p)}{N^2}","le varianze di giocate slegate si sommano. Dividere la somma per N divide la varianza per N al quadrato"),(r"e=\sqrt{\dfrac{p(1-p)}{N}}","semplifichi una N, e fai la radice per tornare alla scala della probabilità")],
   "Immagina una probabilità del 2%, con 2.000 giocate.\n#come numero|2 ÷ 100|0,02\n#la probabilità che non succeda|1 − 0,02|0,98\n#prima della radice|0,02 × 0,98 ÷ 2.000|0,0000098\n#l'errore|0,0000098^(1 ÷ 2)|0,00313\n#in punti|0,00313 × 100|0,31 punti\nCirca due volte su tre il programma risponde tra questi due numeri.\n#in giù|2% − 0,31%|1,69%\n#in su|2% + 0,31%|2,31%","Se p è minuscola, l'errore può essere grande quanto p. Per esempio p = 0,0002 con 5.000 giocate:\n#la probabilità che non succeda|1 − 0,0002|0,9998\n#l'errore|(0,0002 × 0,9998 ÷ 5.000)^(1 ÷ 2)|0,0002\nSbagli di solito di tutto il numero che cerchi: una risposta così non serve a niente."),
  quandono("Rigiocare la storia, o inventarla?","Ci sono due modi di far girare il programma, e sbagliano in modo diverso.",
   [("Ripescare giorni veri del passato","nessuna ipotesi sulla forma della curva. Però supponi che il futuro somigli al passato, e un crollo che non c'è stato non esce mai. E i giorni sono pochi, se hai dieci anni da 252 giorni di Borsa\n#dieci anni di Borsa|252 × 10|2.520 giorni"),("Inventare giorni da una curva","ne fai quanti ne vuoi, ma sono buoni solo se è buona la curva"),("Un disastro rarissimo","servono milioni di giocate. Oppure si fanno uscire più disastri apposta, e poi si dà a ognuno un peso più piccolo"),("Giocate che si somigliano","valgono come molte meno giocate: la formula vuole che siano slegate")],
   "Un programma può scrivere tutte le cifre che vuole dopo la virgola. Per sapere quante sono sicure guarda l'errore standard. Per sapere se il numero è giusto guarda le ipotesi."),
  spiega(("Che cos'è una simulazione Monte Carlo?",["un programma inventa tante volte il futuro, con numeri a caso","la risposta è la parte di volte in cui una cosa è successa"]),
   ("Perché per dimezzare l'errore servono quattro volte le giocate?",["l'errore si divide per la radice","la radice di 4 è 2"]),
   ("Quando più giocate non servono?",["quando è sbagliata l'ipotesi di partenza","quell'errore resta tutto"]),
   ("Una probabilità del 36%, con 144 giocate. Di quanto sbaglia di solito il programma?",r"\sqrt{\dfrac{0{,}36\times0{,}64}{144}}","4 punti","Ecco come si fa.\n#il 36% come numero|36 ÷ 100|0,36\n#la probabilità che non succeda|1 − 0,36|0,64\n#prima della radice|0,36 × 0,64 ÷ 144|0,0016\n#l'errore|0,0016^(1 ÷ 2)|0,04\n#in punti|0,04 × 100|4 punti\nCirca due volte su tre il programma risponde tra il 32% e il 40%.\n#in giù|36% − 4%|32%\n#in su|36% + 4%|40%"))],
 adesso="Preciso non vuol dire giusto.",scena=[['pc','1.000 volte'],['dadi','5%, circa',1]],serve="Nu1.7.2",
 vero="Quando leggi una previsione con due cifre dopo la virgola, cerca le ipotesi: di solito sono in una nota. Trovane una e chiediti che cosa cambia se è sbagliata.")

# ---- l'ingresso del capitolo e le consegne degli esercizi
racconto('Nu1',7,"In fonderia le campane vengono quasi tutte uguali. Una mattina ne esce una molto storta, e il fonditore dice a Rally che era impossibile. Rally si mette a contare.",
 ["calcolare quante serie perfette fa il caso", "sapere quando la curva a campana sbaglia", "dire di quanto può sbagliare una simulazione"])
consegna('Nu1-7-1',"Tira almeno 300 serie, e guarda quante sono perfette","Adesso ogni serie è di quattro rigori. Decide una moneta: testa è gol, croce è fuori. Prima di cominciare prova a dire quale colonna sarà la più alta.","300 serie")
consegna('Nu1-7-2',"Fai tre stime: quanto perdi, e quanti giorni estremi ci sono stati","Una deviazione è lo spostamento di un giorno normale. Rispondi a occhio: dopo ogni stima vedi il numero vero.")
consegna('Nu1-7-3',"Aumenta le giocate finché l'errore scende a 0,5 punti, senza sprecarne","Il programma cerca una probabilità del 20%. Con 400 giocate sbaglia di solito di 2 punti. Fermati appena arrivi a 0,5.","errore 0,5 punti")
