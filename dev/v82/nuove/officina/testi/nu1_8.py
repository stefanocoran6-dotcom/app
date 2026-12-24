"""Nu1, capitolo 8, «Posso fidarmi di un campione?». La cucina grande."""
from scrivi import *
ck(10/5,2); ck((10/.5)**2,400); ck(10/math.sqrt(50),1.414,.001); ck(10/math.sqrt(75),1.155,.001); ck(2-1.414,.586,.001); ck(1.155-1,.155,.001); ck((20/1)**2,400)
def giro(t,b,x): return dict(t=t,b=b,x=x,opz=[["Ne leggo altri 25",dict(n="n+25"),"Adesso sono {n|n0}. Errore {10/rad(n)|e2}, spesi {n/2|e0}."],["Ne leggo altri 75",dict(n="n+75"),"Adesso sono {n|n0}. Errore {10/rad(n)|e2}, spesi {n/2|e0}."],["Mi fermo qui",dict(n="n"),"Resti a {n|n0} scontrini, con un errore di {10/rad(n)|e2}."]])
L('Nu1',8,1,
 stima("Un ristorante vuole sapere quanto spende in media un cliente. Legge 25 scontrini a caso: 30 €, con un errore di 2.","Quanti ne deve leggere per sbagliare solo di 50 centesimi?",25,500,25,400,50,"",
  "400, sedici volte tanti. Per dimezzare l'errore ne servono quattro volte. E da 2 € a 50 centesimi si dimezza due volte."),
 guarda(fig('linee',x=[25,400],s=[["","m","10/rad(x)"]],y=[0,2.3],punti=[["25",0,"2 €"],["100",0,"1 €"],["400",0,"50 cent"]],xl=[["25","25"],["100","100"],["400","400 scontrini"]]),
  "Ogni scontrino sbaglia per conto suo, un po' sopra e un po' sotto. Mettendoli insieme gli errori si compensano, ma non del tutto. Per questo si va avanti con la radice, e non in linea retta.",
  "Con 25 scontrini basta una tavolata di matrimonio per spostare la media. Con 400 la stessa tavolata si perde in mezzo agli altri. Ma per farla sparire davvero ce ne vogliono tanti.",
  "Venticinque scontrini. Che cosa vuoi leggere di più?"),
 fai('simula',"Ogni scontrino ti costa 50 centesimi di tempo. I primi 25 li hai già letti.","Arriva a un errore di 1 € spendendo al massimo 55 €",
  "Cento scontrini, 50 €. Passare da 25 a 50 ti ha tolto 59 centesimi di errore. Passare da 75 a 100, solo 15.",
  simula=dict(stato=dict(n=25),mostra=[["Letti","n","n0"],["Errore","10/rad(n)","e2"],["Speso","n/2","e0"]],fig=dict(v="10/rad(n)",u="e2",min=0,max=2.2),ok="10/rad(n)<=1.001 & n/2<=55",no="Hai finito i giri, ma l'errore non è a 1 € o hai speso più di 55 €. L'errore è 10 diviso la radice degli scontrini: quanti ne servono per arrivare a 1?",turni=[
   giro("Primo giro","1°","Con {n|n0} scontrini sbagli di {10/rad(n)|e2}. Il prezzo del menu non si può ancora decidere."),
   giro("Secondo giro","2°","Sei a {n|n0} scontrini, con un errore di {10/rad(n)|e2}. Vai avanti?"),
   giro("Ultimo giro","3°","Sei a {n|n0} scontrini, con un errore di {10/rad(n)|e2}. Dopo questo si decide.")])),
 domanda("Un'indagine chiede quanto sport fanno gli italiani. Ha risposto un milione di persone, tutte iscritte a una palestra. L'errore di calcolo è quasi zero. Ti fidi?",
  [("No: ha chiesto alle persone sbagliate",1),("Sì: un milione è tantissimo","Un milione di risposte precise a un'altra domanda: quanto sport fa chi va già in palestra."),("No: un milione è troppo poco","Per un paese intero ne bastano mille, se sono scelte a caso.")],
  "Chi manca, tra quelli che hanno risposto?","La radice toglie il rumore, non lo sbilanciamento. Un campione storto resta storto anche con un miliardo di risposte."),
 nome("Errore standard","Di quanto può sbagliare la media di un campione si chiama **errore standard**.",
  [("con 100 scontrini",r"\A{1}=\dfrac{\B{10}}{\sqrt{\C{100}}}"),("con le lettere",r"\A{e}=\dfrac{\B{s}}{\sqrt{\C{n}}}")],
  [("e","di quanto può sbagliare la media"),("s","quanto sono sparsi gli scontrini: qui 10 €"),("n","quanti ne hai letti")],conto="Ne servono"),
 piana=d3("Vuoi sapere quanto spende in media un cliente. Con 100 scontrini l'errore è 1 €. Con 400?",[("50 centesimi",1),("25 centesimi","Quattro volte i dati, ma la radice di quattro è due."),("1 €, è la stessa media","La media è quella, ma adesso ti fidi di più.")],"Quattro volte i dati, metà dell'errore."),
 tosta=d3("Vuoi sapere quanto spende in media un cliente, sbagliando di 1 €. Con scontrini che oscillano di 10 € te ne servono 100. In questo ristorante oscillano di 20. Quanti te ne servono?",[("400",1),("200, il doppio","La dispersione raddoppia, ma il numero di scontrini va con il quadrato."),("Sempre 100: l'errore è quello","Con 100 l'errore sarebbe di 2 €.")],
  "20 diviso 1, al quadrato: 400. Più le cose sono diverse tra loro, più ne devi guardare.","Gira la formula: n = (s ÷ e)²."),
 fondo=[perche("Perché proprio la radice?",["n scontrini presi a caso","ognuno non sa niente degli altri, e ha deviazione s"],
   [(r"\mathrm{var}(x_1+\dots+x_n)=n\,s^2","le varianze di cose che non si guardano si sommano"),(r"\mathrm{var}(\bar x)=\dfrac{n\,s^2}{n^2}=\dfrac{s^2}{n}","la media divide per n, e la varianza per n²"),(r"e=\dfrac{s}{\sqrt n}","la radice riporta agli euro"),(r"n=\left(\dfrac{s}{e}\right)^2","al contrario: quanti ne servono per l'errore che vuoi")],
   "s = 10 ed e = 0,50: 400 scontrini.","Con n = 1 l'errore è s: uno scontrino solo è un'opinione."),
  quandono("Quando altri dati non servono","",
   [("Leggi solo gli scontrini del sabato","un milione di sabati resta sabato"),("Dieci persone allo stesso tavolo","contano quasi come una: hanno scelto insieme"),("Pochi scontrini enormi","la media balla anche quando ne leggi tanti"),("Li hai letti quasi tutti","l'errore scende più in fretta, fino a zero")],
   "C'è un regalo: la media di tanti scontrini segue una campana, anche se gli scontrini non la seguono. È il **teorema del limite centrale**."),
  spiega(("Che cos'è l'errore standard?",["di quanto può sbagliare la media di un campione","scende con la radice dei dati"]),
   ("Perché con il doppio dei dati non sei preciso il doppio?",["i nuovi dati aggiungono anche nuovo rumore","la radice di due è 1,41"]),
   ("Quando un campione enorme non serve a niente?",["quando è storto","quando mancano sempre le stesse persone"]),
   ("Scontrini sparsi di 12 €, ne leggi 144. Di quanto può sbagliare la media?",r"\dfrac{12}{\sqrt{144}}","1 €","Per scendere a 50 centesimi ne servono 576."))],
 adesso="Conta quanti ne guardo, ma prima chi guardo.",scena=[['carta','25 scontrini'],['tazza','30 € in media',1]],serve="Nu1.7.3",
 vero="Prendi gli scontrini del supermercato dell'ultimo mese e fai la media. Poi togli il più alto e rifalla. Quanto si è spostata?")
ck((12/.5)**2,576)

SC=[.3,-.8,1.1,-1.5,.6,.1,-.4,1.7,-1.0,.9,2.4,-.2,.5,-1.2,0,1.3,-.7,.4,-1.8,.8]
assert sum(abs(c)>1.96 for c in SC)==1 and len(SC)==20
ck(2*Phi(1.96)-1,.95,.0001); ck(2*Phi(2.576)-1,.99,.0001); ck(2.576/1.96,1.314,.001); ck(30-1.96,28.04); ck(30+1.96,31.96); ck(50-3.92,46.08)
L('Nu1',8,2,
 scommetti("Venti persone leggono ognuna 100 scontrini diversi dello stesso ristorante. Ognuna scrive: «La media vera sta tra questi due numeri, al 95%».","Quante di loro, di solito, l'hanno mancata?",
  ["Nessuna: sono sicure al 95%","Una","Dieci"],1,
  "Una su venti. E non lo sa: il suo foglio è identico agli altri diciannove.",esito="Di solito"),
 guarda(fig('intervalli',v=[[30+c-1.96,30+c+1.96] for c in SC],vero=30,x=[24.5,35.5],xl=[["30","la media vera"]],leg=[['m','l’ha presa'],['c','l’ha mancata']]),
  "Ogni riga è l'intervallo di una persona. La linea tratteggiata è la media vera, che nella vita non si vede. Diciannove la prendono, una no. Il 95% parla del metodo, non della riga che hai in mano tu.",
  "Letti i tuoi cento scontrini, l'intervallo è fatto. La media vera è lì dentro o non c'è, e non cambia più. Il 95% valeva prima di cominciare: è quanto spesso questo metodo finisce bene.",
  "95%! È qui dentro. Quasi sicuro. Quasi."),
 fai('lancia',"Ogni tocco legge altri cento scontrini e disegna un intervallo. Si vedono gli ultimi venti.","Quanti intervalli vanno a vuoto?",
  "Intorno a 5 ogni 100, come promesso. Il 95% è la mira del metodo, non la certezza di un colpo.",
  lancia=dict(vero=30,esito="30+gauss()",mezzo="1.96",x=[24.5,35.5],xl=[["30","la media vera"]],quanti=[1,20,100],verbo="Prova",val=[["Intervalli","n","n0"],["A vuoto","n-s","n0"],["Ogni cento","100*(n-s)/n","n1"]],ok="n>=200",attesi=[30+c for c in SC],leg=[['m','l’ha presa'],['c','l’ha mancata']])),
 domanda("Un'analista scrive: «Crescita dell'anno prossimo: 1,2%. Intervallo al 95%: da −0,5 a 2,9». Quale frase è giusta?",
  [("La crescita potrebbe anche essere sotto zero",1),("La crescita sarà dell'1,2%, al 95%","Il 95% riguarda tutto l'intervallo. Proprio 1,2 non uscirà quasi mai."),("La crescita sarà positiva, al 95%","Una parte dell'intervallo sta sotto lo zero.")],
  "Guarda dove comincia l'intervallo.","Da −0,5 a 2,9 c'è dentro anche una piccola recessione. Il numero in mezzo attira gli occhi, ma l'informazione sta nei due estremi."),
 nome("Intervallo di confidenza","Due estremi, costruiti con un metodo che prende il valore vero 95 volte su 100, sono un **intervallo di confidenza** al 95%.",
  [("cento scontrini",r"\B{30}\pm\C{1{,}96}\times\D{1}\ \Rightarrow\ \A{28{,}04\ \text{–}\ 31{,}96}"),("con le lettere",r"\A{I}=\B{\bar x}\pm\C{z}\,\D{e}")],
  [("I","l'intervallo"),(r"\bar x","la media del campione"),("z","1,96 per il 95%, 2,58 per il 99%"),("e","l'errore standard")],"Venti intervalli al 95%: in media uno va a vuoto."),
 piana=d3("Un metodo sbaglia una volta su venti. Lo usi cento volte. Quante volte sbagli, in media?",[("5",1),("1","Una su venti. Ma venti in cento ci sta cinque volte."),("95","Queste sono le volte in cui ci prendi.")],"Cento diviso venti."),
 tosta=d3("Un intervallo al 95% manca la media vera una volta su venti. Vuoi passare al 99%, con gli stessi dati. Che cosa succede all'intervallo?",[("Si allarga di quasi un terzo",1),("Si stringe: è più preciso","Per sbagliare meno spesso deve occupare più spazio."),("Resta uguale, cambia solo la fiducia","La fiducia in più si paga in larghezza.")],
  "2,58 diviso 1,96 fa 1,31. Più sicurezza vuol dire meno precisione. Per averle tutte e due servono più dati.","Per mancare meno spesso il bersaglio, la rete dev'essere più larga."),
 fondo=[perche("Da dove esce quel 95%?",["tanti dati, così la media segue la campana","l'errore standard e è noto"],
   [(r"z=\dfrac{\bar x-\mu}{e}","di quanti errori hai sbagliato: segue sempre la stessa campana"),(r"P(-1{,}96<z<1{,}96)=95\%","la campana sta lì dentro 95 volte su 100"),(r"-1{,}96<\dfrac{\bar x-\mu}{e}<1{,}96","scrivi z per esteso"),(r"\bar x-1{,}96\,e<\mu<\bar x+1{,}96\,e","isoli μ. A muoversi, da una volta all'altra, sono i due estremi")],
   "Media 30 ed errore 1: da 28,04 a 31,96.","Con pochi dati l'errore è stimato male, e 1,96 non basta: con dieci dati si usa 2,26."),
  quandono("Quando il 95% non è 95%","",
   [("Cinque dati soltanto","al posto di 1,96 serve 2,78"),("Hai provato venti intervalli e mostri il più bello","non è più 95%"),("Il campione è storto","strettissimo, attorno al numero sbagliato"),("Vuoi proprio la probabilità che il valore sia lì","serve un altro metodo, che parte da un'idea iniziale: l'intervallo di credibilità")],
   "Confidenza e credibilità spesso danno numeri simili. Le domande a cui rispondono sono diverse."),
  spiega(("Che cosa vuol dire 95%?",["il metodo prende il valore vero 19 volte su 20","non è la probabilità del tuo intervallo"]),
   ("Perché per essere più sicuri bisogna allargare?",["per mancare meno spesso serve più spazio","con gli stessi dati non c'è altro modo"]),
   ("Quando 1,96 non va bene?",["quando i dati sono pochi","quando vuoi una fiducia diversa dal 95%"]),
   ("Media 50, errore standard 2. Qual è l'intervallo al 95%?",r"50\pm1{,}96\times2","da 46,08 a 53,92","Per averlo largo la metà servono quattro volte i dati."))],
 adesso="Il 95% parla del metodo, non del mio colpo.",scena=[['bersaglio','20 lanci'],['lente','quanti a vuoto?',1]],serve="Nu1.8.1",
 vero="Al prossimo sondaggio cerca in fondo la scritta «margine di errore». Se due partiti sono più vicini di così, chi è avanti non si sa.")

# ---- l'ingresso del capitolo e le consegne degli esercizi
racconto('Nu1',8,"Per sapere se il brodo è salato non serve berlo tutto. Basta un cucchiaio, se prima hai mescolato bene.",
 ["scegliere quanti dati servono", "leggere un intervallo al 95%", "accorgerti quando un campione è storto"])
consegna('Nu1-8-1',"Leggi abbastanza scontrini da sbagliare di 1 €, senza spendere più di 55 €","Vuoi sapere quanto spende in media un cliente. Ogni scontrino ti costa 50 centesimi di tempo. I primi 25 li hai già letti.")
consegna('Nu1-8-2',"Fai almeno 200 prove, e conta quante mancano la linea","La linea è la media vera. A ogni prova leggi altri cento scontrini, e l'intervallo cerca di prenderla.","200 prove")
