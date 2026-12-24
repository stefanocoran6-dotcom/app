"""Nu1, capitolo 7, «Che forma ha il caso?». La fonderia delle campane."""
from scrivi import *
ck(1000/8,125); ck(.98**100,.1326,.0001); ck(1/.98**100,7.54,.01); ck(sum(math.comb(100,k) for k in range(60,101))/2**100,.0284,.0001); ck(math.sqrt(100*.02*.98),1.4); ck(.8**4,.4096)
L('Nu1',7,1,
 stima("Un ragazzino segna un rigore su due, come una moneta. Oggi ne tira tre e fa tre gol.","Su 1.000 ragazzini come lui, quanti fanno tre su tre?",0,500,5,125,40,"ragazzini",
  "125: uno su otto. Se ne guardi otto, in media un «fenomeno» lo trovi. E non è più bravo degli altri."),
 guarda(fig('colonne',x=["0 gol","1 gol","2 gol","3 gol"],s=[["","a",[1,3,3,0]],["","c",[0,0,0,1]]],et="n0",leg=[['a','in quanti modi può andare'],['c','la serie perfetta']]),
  "Tre rigori possono andare in otto modi: gol-gol-gol, gol-gol-fuori, e così via. Uno solo è tutto gol. Uno solo è tutto fuori. Gli altri sei stanno in mezzo.",
  "Il primo entra una volta su due. Tra quelli che l'hanno segnato, il secondo entra di nuovo una volta su due. E poi ancora metà. Mezzo per mezzo per mezzo fa un ottavo.",
  "Tre su tre! Ho già chiamato il procuratore."),
 fai('lancia',"Ogni tocco tira tre rigori, con una moneta al posto del piede.","Quante serie perfette fa il caso, da solo?",
  "Intorno a 12 o 13 ogni cento, e le colonne prendono sempre la stessa forma: poche ai lati, tante in mezzo. Il caso ha una forma.",
  lancia=dict(nomi=["0 gol","1 gol","2 gol","3 gol"],esito="(caso()<0.5)+(caso()<0.5)+(caso()<0.5)",quanti=[1,10,100],verbo="Tira",forti=[3],val=[["Serie tirate","n","n0"],["Tre su tre","f3","n0"],["Ogni cento","100*f3/n","n1"]],ok="n>=300",attesi=[125,375,375,125])),
 domanda("Una banca fa 100 prestiti. Ognuno ha 2 probabilità su 100 di non tornare. Dopo un anno sono tornati tutti. Il direttore dice: «Siamo bravissimi». Quante volte succede per puro caso?",
  [("Circa 13 su 100",1),("Quasi mai: se ne aspettavano due","Due è la media. Zero capita lo stesso, una volta ogni sette o otto."),("2 su 100","Questo è il rischio di un prestito solo, non di tutti e cento.")],
  "Ognuno torna 98 volte su 100. E devono tornare tutti.","0,98 moltiplicato per se stesso cento volte fa 0,13. Un anno senza guai non dice ancora che la banca è brava."),
 nome("Distribuzione binomiale","Quante volte va bene, su tanti tentativi uguali e indipendenti, segue la **distribuzione binomiale**. Tutti giusti è il caso più semplice.",
  [("tre su tre",r"\A{\dfrac18}=\B{\left(\dfrac12\right)}^{\C{3}}"),("con le lettere, tutti giusti",r"\A{P}=\B{p}^{\,\C{n}}")],
  [("P","quante volte vanno bene tutti"),("p","quante volte va bene uno"),("n","quanti tentativi")],conto="Sono"),
 piana=d3("Lanci una moneta due volte. Quanto spesso escono due teste?",[("Una volta su quattro",1),("Una volta su due","Questo è un lancio solo."),("Una volta su tre","I modi sono quattro: TT, TC, CT, CC.")],"Mezzo per mezzo."),
 tosta=d3("Di solito un ragazzino segna un rigore su due. Questo ne tira 100 e ne segna 60. In media sarebbero 50, e di solito ballano di 5. È bravo o è fortunato?",[("È un po' strano: capita 3 volte su 100",1),("È normale: 60 è vicino a 50","Sta a due volte il ballo normale. Non è così vicino."),("È impossibile per caso","Raro, non impossibile. Su cento ragazzini, tre ci riescono.")],
  "50 più due volte 5 fa 60. Con 100 tiri un vantaggio comincia a vedersi, con 3 no. Più tentativi, meno spazio per la fortuna.","Quante volte 5 c'è tra 50 e 60?"),
 fondo=[perche("Quanti ne escono, e quanto ballano?",["n tentativi indipendenti","ognuno riesce con probabilità p"],
   [(r"\binom nk\,p^k(1-p)^{n-k}","k riusciti: quanti modi ci sono, per la probabilità di un modo"),(r"\mu=n\,p","la media: ogni tentativo ne porta p"),(r"\sigma^2=n\,p\,(1-p)","le varianze si sommano, perché i tentativi non si guardano"),(r"\sigma=\sqrt{n\,p\,(1-p)}","quanto balla di solito")],
   "100 prestiti al 2%: in media ne saltano 2, con un ballo di 1,4.","Se p = 0 o p = 1 non balla niente."),
  quandono("Quando la formula sbaglia","Vuole tentativi che non si guardano. Nella vita vera spesso si tengono per mano.",
   [("Cento prestiti nella stessa città","chiude la fabbrica, e saltano insieme"),("Un rigorista che si emoziona","il terzo tiro dipende dai primi due"),("Arriva una recessione","il rischio sale per tutti nello stesso momento"),("Peschi carte senza rimetterle","ogni carta cambia la prossima")],
   "Se i prestiti sono legati la media resta due. Ma gli anni da zero e quelli da venti diventano molto più frequenti."),
  spiega(("Che cosa conta la binomiale?",["quante volte va bene su n tentativi","uguali e indipendenti"]),
   ("Perché una serie perfetta non dimostra bravura?",["il caso ne fa una su otto con tre tiri","dipende da quanti hanno provato"]),
   ("Quando un risultato comincia a dire qualcosa?",["quando i tentativi sono tanti","quando è lontano dalla media più di due volte il ballo"]),
   ("Quattro tiri, ognuno a segno 8 volte su 10. Quanto spesso li fa tutti?",r"0{,}8^4","41 volte su 100","Meno di metà, anche per uno bravo."))],
 adesso="Anche il caso fa serie perfette. Una su otto.",scena=[['bersaglio','3 su 3'],['dadi','bravo o fortuna?',1]],serve="Ba2.4.4",
 vero="Lancia una moneta dieci volte e segna i risultati. Guarda quante volte di fila esce la stessa faccia: di solito almeno tre.")
# probabilità di una serie di almeno 3 uguali in 10 lanci
from itertools import product
ck(sum(1 for z in product('TC',repeat=10) if any(z[i]==z[i+1]==z[i+2] for i in range(8)))/1024,.8262,.001)

ck(1/Phi(-5)/252,13843,1); ck(1/Phi(-3)/252,2.94,.01); ck(1/Phi(-4)/252,125.3,.1); ck(1/Phi(-2),43.96,.01); ck(2000*Phi(-3),2.7,.01); ck(1/(2*Phi(-3))/252,1.47,.01)
def t4(t):
    n=40000; a=-300.; h=(t-a)/n; f=lambda x:.375*(1+x*x/4)**-2.5
    return h*(.5*f(a)+.5*f(t)+sum(f(a+i*h) for i in range(1,n)))
r2=math.sqrt(2); ck(1/t4(-2*r2),42.2,.2); ck(1/t4(-3*r2),151,1); ck(1/t4(-4*r2)/252,1.65,.02); ck(1/t4(-5*r2)/252,3.76,.03); ck(2000*t4(-3*r2),13.2,.2)
sg=math.sqrt(.9*.8**2+.1*3**2); ck(sg,1.215,.001); pm=.9*Phi(-5*sg/.8)+.1*Phi(-5*sg/3); ck(1/pm/252,1.85,.01); ck(pm/Phi(-5),7480,20); ck(5*sg/3,2.02,.01); ck(Phi(-5*sg/3),.0214,.0001)
L('Nu1',7,2,
 stima("Quasi tutti i conti sui mercati usano la curva a campana. Con la campana, un giorno a cinque deviazioni sotto la media è rarissimo.","Ogni quanti anni dovrebbe capitare?",0,20000,500,14000,4000,"anni",
  "Uno ogni 14.000 anni. Il 19 ottobre 1987 la Borsa di New York perse il 22,6% in un giorno: circa venti deviazioni."),
 guarda(fig('tabella',righe=[["Sotto la media di","Con la campana","Con code spesse"],["2 deviazioni","ogni 44 giorni","ogni 42 giorni"],["3 deviazioni","ogni 3 anni","ogni 7 mesi"],["4 deviazioni","ogni 125 anni","ogni 20 mesi"],["5 deviazioni","ogni 14.000 anni","ogni 4 anni"]],nota="Code spesse: una curva «t» con 4 gradi di libertà."),
  "Vicino al centro le due curve dicono la stessa cosa. Lontano no. La campana scende troppo in fretta, e chiama impossibile quello che nei mercati è solo raro.",
  "La campana va benissimo per le altezze: nessuno è alto dieci volte un altro. Un prezzo invece in un giorno può muoversi quanto di solito fa in un mese, perché quel giorno vogliono vendere tutti insieme.",
  "14.000 anni. Dormo tranquillo."),
 fai('stima',"Un giorno di Borsa normale si muove di una deviazione. Vediamo che cosa succede ai bordi.","Conta i giorni fuori dalla campana",
  "Un modello con le code sottili non sbaglia di poco. Sbaglia proprio nei giorni che contano.",
  stime=[dict(q="Con la campana, su 1.000 giorni, quanti cadono oltre tre deviazioni, in su o in giù?",min=0,max=50,step=1,giusto=3,vicino=3,unita="",dopo="Meno di 3: uno ogni anno e mezzo."),
   dict(q="E con una curva dalle code più spesse, come quella della tabella?",min=0,max=50,step=1,giusto=13,vicino=5,unita="",dopo="Circa 13, quasi cinque volte tanti."),
   dict(q="Hai 10.000 € e di solito oscillano dell'1% al giorno. Quanto perdi in un giorno a cinque deviazioni?",min=0,max=2000,step=50,giusto=500,vicino=100,unita="€",dopo="500 €, in poche ore. Chi aveva investito soldi presi in prestito può non arrivare a sera.")]),
 domanda("Un responsabile dei rischi dice: «È stato un evento da otto deviazioni, nessuno poteva prevederlo». L'anno dopo succede di nuovo. Che cosa pensi?",
  [("Che era sbagliato il suo modello",1),("Che è stato sfortunato due volte","Con la campana, otto deviazioni non capiterebbero nemmeno una volta in tutta la vita dell'universo."),("Che i mercati sono impazziti","I mercati hanno sempre avuto giorni così. È la campana che non li vede.")],
  "Quante volte può succedere una cosa impossibile?","Quando l'impossibile capita due volte, non è sfortuna. È sbagliato chi lo chiamava impossibile."),
 nome("Code spesse","La campana si chiama **distribuzione normale**. Se i casi estremi capitano molto più spesso di così, si dice che le **code** sono **spesse**.",
  [("ogni quanti anni",r"\A{14.000}\approx\dfrac{1}{\B{0{,}000000287}\times\C{252}}"),("con le lettere",r"\A{T}=\dfrac{1}{\B{N(z)}\times\C{g}}")],
  [("T","ogni quanti anni capita"),("N(z)","con la campana, la probabilità di un giorno sotto z deviazioni"),("g","i giorni di Borsa in un anno, circa 252")],conto="La campana dice uno ogni"),
 piana=d3("Con la campana, quanto spesso ci si allontana più di due deviazioni dalla media, in su o in giù?",[("Circa 5 volte su 100",1),("Mai","Oltre due è insolito, non impossibile."),("Una volta su due","Entro una deviazione ci stai già due volte su tre.")],"Un giorno al mese, più o meno."),
 tosta=d3("Un mercato ha nove giorni calmi su dieci, che oscillano dello 0,8%, e uno agitato, che oscilla del 3%. Mescolati, oscillano dell'1,2%. Ogni quanto capita un giorno a −5 deviazioni?",[("Circa ogni due anni",1),("Ogni 14.000 anni, come dice la campana","La campana vale per ogni tipo di giorno, non per la mescolanza."),("Quasi ogni mese","Ci vuole un giorno agitato, e che vada anche molto male.")],
  "−6% per un giorno agitato è appena due deviazioni: capita due volte su cento. Le code spesse nascono mescolando giorni diversi.","−6%: quante deviazioni sono per un giorno agitato?"),
 fondo=[perche("Da dove nascono le code spesse?",["giorni calmi con probabilità q, agitati con 1 − q","ogni tipo di giorno, da solo, segue la campana"],
   [(r"\sigma^2=q\,\sigma_c^2+(1-q)\,\sigma_a^2","la varianza dell'insieme è una media"),(r"q\,N\!\left(\tfrac{-5\sigma}{\sigma_c}\right)+(1-q)\,N\!\left(\tfrac{-5\sigma}{\sigma_a}\right)","la probabilità di un giorno estremo, tipo per tipo"),(r"\approx(1-q)\,N(-2{,}02)","i giorni calmi non arrivano mai fin lì"),(r"0{,}1\times0{,}0214=0{,}0021","contro 0,0000003 della campana: settemila volte più spesso")],
   "Calmi 0,8%, agitati 3%: l'insieme oscilla dell'1,2%.","Se i due tipi di giorno oscillano uguale, torna la campana."),
  quandono("Come cambiano le code","",
   [("Dopo un giorno enorme","ne arrivano altri: l'agitazione dura"),("Su un mese invece che su un giorno","le code si assottigliano, ma restano"),("Un cambio tenuto fermo per anni","sembra calmissimo, poi salta tutto in un giorno"),("Errori di misura, altezze, pesi","la campana va benissimo")],
   "Per questo chi gestisce rischi non chiede solo quanto balla un prezzo. Chiede quanto si perde quando si esce dalla campana."),
  spiega(("Che cosa vuol dire code spesse?",["i casi estremi capitano molto più spesso che nella campana","vicino al centro invece si somigliano"]),
   ("Perché nei mercati le code sono spesse?",["giorni calmi e giorni agitati mescolati","quando tutti vendono, vendono insieme"]),
   ("Quando la campana va bene?",["per cose che non possono esagerare: altezze, errori di misura","vicino al centro, quasi sempre"]),
   ("Un titolo oscilla del 2% al giorno. Quanto perde a −4 deviazioni? E con la campana, ogni quanto capita?",r"4\times2\%","8%, ogni 125 anni","Quasi ogni titolo ne ha visto uno molto prima."))],
 adesso="Se l'impossibile succede due volte, butto il modello.",scena=[['campana','ogni 14.000 anni'],['grafico','ottobre 1987',1]],serve="Nu1.7.1",
 fonti=[("Federal Reserve History, «Stock Market Crash of 1987»: il 19 ottobre 1987 il Dow Jones perse il 22,6%","https://www.federalreservehistory.org/essays/stock-market-crash-of-1987")],
 vero="Cerca «giorni peggiori» e il nome di un indice che conosci. Conta quanti giorni sotto il −5% ha avuto negli ultimi trent'anni.")

se=lambda p,n:math.sqrt(p*(1-p)/n); ck(100*se(.05,1000),.689,.001); ck(100*se(.05,10000),.218,.001); ck(100*se(.05,100000),.069,.001); assert 100*se(.05,12000)<=.2<100*se(.05,11000); ck((1-1e-4)**1e4,.3679,.0001); ck(se(.2,1600),.01,.00001)
L('Nu1',7,3,
 scommetti("Un programma rigioca 1.000 volte l'anno prossimo e risponde: «Probabilità di perdere: 5%». Ma se lo rilanci dice 4,3, poi 5,6.","Per farlo ballare dieci volte meno, quante volte deve rigiocare?",
  ["2.000: basta il doppio","10.000: dieci volte di più","100.000: cento volte di più"],2,
  "100.000. L'errore scende con la radice: per dividerlo per dieci serve cento volte la fatica.",esito="Servono"),
 guarda(fig('linee',x=[200,10000],s=[["","m","100*rad(0.0475/x)"]],y=[0,1.7],punti=[["1000",0,"±0,7 punti"],["10000",0,"±0,2"]],xl=[["200","200"],["5000","5.000"],["10000","10.000 giocate"]]),
  "All'inizio ogni giocata in più aiuta molto, poi sempre meno. Con 1.000 il vero 5% può uscire 4,3 o 5,7. Con 10.000 sta tra 4,8 e 5,2.",
  "Rilancia lo stesso programma dieci volte e scrivi i dieci risultati. Quanto si allontanano tra loro è l'errore. Per farli ballare la metà ti servono quattro volte le giocate, non due.",
  "Mille volte! Più sicuro di così..."),
 fai('leva',"Ogni 1.000 giocate il computer ci mette un secondo. Ti basta un errore di 0,2 punti.","Trova quante giocate servono, senza sprecarne",
  "12.000. Per avere un errore tre volte e mezzo più piccolo di quello di partenza sono servite dodici volte le giocate.",
  leva=dict(nome="Giocate",min=1000,max=30000,step=1000,da=1000,u='n0',calc=dict(e="100*rad(0.0475/x)",g="x"),val=[["Errore, in punti","e","n2"],["Tempo","x/1000","secondo|secondi"]],ok="e<=0.2 & 100*rad(0.0475/(x-1000))>0.2",a=12000,
   fig=fig('linee',x=[1000,30000],s=[["","m","100*rad(0.0475/x)"]],y=[0,.75],yl=[["0.2","0,2: ti basta questo",1]],punti=[["g",0,""]],xl=[["1000","1.000"],["30000","30.000"]]))),
 domanda("Un programma rigioca l'anno prossimo un milione di volte e scrive: «Probabilità di perdere: 5,00%». Dentro, però, la Borsa sale in media dell'8% ogni anno. Quanto ti fidi?",
  [("Poco: l'ipotesi potrebbe essere sbagliata",1),("Molto: l'errore è quasi zero","È quasi zero l'errore del caso. Quello dell'ipotesi c'è ancora tutto."),("Serve un altro milione di giocate","Rigiocare un'ipotesi sbagliata dà la stessa risposta sbagliata, con più cifre.")],
  "Il milione di giocate da dove prende la Borsa?","Ci sono due errori diversi. Uno scende giocando di più. L'altro sta nelle regole del gioco, e non scende mai da solo."),
 nome("Errore di simulazione","Rigiocare il caso con un programma si chiama simulazione **Monte Carlo**. Quanto balla la risposta è l'**errore standard**.",
  [("con 1.000 giocate",r"\A{0{,}7\%}=\sqrt{\dfrac{\B{5\%\times95\%}}{\C{1.000}}}"),("con le lettere",r"\A{e}=\sqrt{\dfrac{\B{p\,(1-p)}}{\C{N}}}")],
  [("e","di quanto balla la risposta"),("p","la probabilità che cerchi"),("N","quante volte rigiochi")],"Dieci volte meno errore, cento volte più giocate."),
 piana=d3("Un programma rigioca il futuro 1.000 volte, e il risultato balla un po'. Se lo rigioca 4.000 volte, l'errore diventa...",[("La metà",1),("Un quarto","Sarebbe così senza la radice. La radice di quattro è due."),("Uguale","Scende, solo più piano di quanto speri.")],"La radice di quattro è due."),
 tosta=d3("Un programma rigioca il futuro 10.000 volte. Cerchi un disastro che capita una volta su 10.000. Quanto è probabile non vederlo nemmeno una volta?",[("Più di una volta su tre",1),("Zero: su 10.000 ne esce uno","Uno è la media. A volte ne escono due, a volte nessuno."),("Quasi certo, è troppo raro","In media ne esce uno: vederlo è più probabile che non vederlo.")],
  "0,9999 moltiplicato per se stesso 10.000 volte fa 0,37. Un programma che non ha visto disastri non dice che non esistono.","È come tirare tre rigori, ma al contrario: devono andare tutti lisci."),
 fondo=[perche("Da dove viene la radice?",["N giocate indipendenti","ognuna dà 1 se perdi e 0 se no"],
   [(r"\hat p=\dfrac1N\sum_j X_j","la risposta è la media di tanti zeri e uno"),(r"\mathrm{var}(X_j)=p\,(1-p)","quanto balla una giocata sola"),(r"\mathrm{var}(\hat p)=\dfrac{N\,p(1-p)}{N^2}","le varianze si sommano, poi si divide per N al quadrato"),(r"e=\sqrt{\dfrac{p(1-p)}{N}}","semplifichi e fai la radice")],
   "p = 5% e N = 1.000: 0,69 punti. Con 100.000: 0,07.","Se p è minuscola l'errore può essere più grande di p: la risposta non vale niente."),
  quandono("Rigiocare la storia, o inventarla?","Ci sono due modi di far girare il programma, e sbagliano in modo diverso.",
   [("Ripescare giorni veri del passato","nessuna ipotesi sulla forma, ma i giorni sono pochi: 2.500 in dieci anni"),("Inventare giorni da una curva","quanti ne vuoi, ma sono buoni solo se lo è la curva"),("Un disastro rarissimo","servono milioni di giocate, o un trucco per andarlo a cercare"),("Giocate che si somigliano","ne contano molte meno di quelle che hai fatto")],
   "Le cifre dopo la virgola dicono quanto è costato il conto, non quanto è vero."),
  spiega(("Che cos'è una simulazione Monte Carlo?",["un programma rigioca il caso tante volte","la risposta è quante volte è successo"]),
   ("Perché per dimezzare l'errore servono quattro volte le giocate?",["l'errore scende con la radice","la radice di quattro è due"]),
   ("Quando giocare di più non serve?",["quando è sbagliata l'ipotesi","quell'errore non scende"]),
   ("Una probabilità del 20%, con 1.600 giocate. Di quanto balla?",r"\sqrt{\dfrac{0{,}2\times0{,}8}{1.600}}","1 punto","Tra 19 e 21, di solito."))],
 adesso="Preciso non vuol dire giusto.",scena=[['pc','1.000 volte'],['dadi','5%, circa',1]],serve="Nu1.7.2",
 vero="Quando leggi una previsione con due cifre dopo la virgola, chiediti: quali ipotesi ci sono dietro? Di solito sono scritte in piccolo.")

# ---- l'ingresso del capitolo e le consegne degli esercizi
racconto('Nu1',7,"In fonderia si fanno campane tutte uguali. Poi una mattina ne esce una storta, e il fonditore dice che era impossibile.",
 ["riconoscere una serie fortunata", "sapere che cosa la campana non vede", "dire di quanto balla una simulazione"])
consegna('Nu1-7-1',"Tira almeno 300 serie, e conta quelle con tre gol su tre","Al posto del piede c'è una moneta: testa è gol, croce è fuori.","300 serie")
consegna('Nu1-7-2',"Indovina quanto sono rari tre giorni di Borsa","Un giorno normale si muove di una deviazione, in su o in giù. Qui guardi quelli molto più agitati.")
consegna('Nu1-7-3',"Aumenta le giocate finché l'errore scende a 0,2 punti","Il computer rigioca il futuro tante volte. Più giocate fa, meno sbaglia, e più ci mette.","errore 0,2 punti")
