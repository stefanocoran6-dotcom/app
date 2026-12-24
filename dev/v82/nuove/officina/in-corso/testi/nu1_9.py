"""Nu1, capitolo 9, «È bravura o fortuna?». Il tiro a segno.
Niente leggi e niente aliquote: qui non invecchia nulla. Le fonti sono definizioni di statistica, ricontrollate il 24 dicembre 2026."""
from scrivi import *
ASA=("American Statistical Association, dichiarazione sul valore p, 7 marzo 2016","https://www.tandfonline.com/doi/full/10.1080/00031305.2016.1154108")
IOA=("John Ioannidis, «Why Most Published Research Findings Are False», PLoS Medicine, 2005","https://journals.plos.org/plosmedicine/article/info:doi/10.1371/journal.pmed.0020124")
NIST_TEST=("NIST, manuale di statistica: i due tipi di errore","https://www.itl.nist.gov/div898/handbook/prc/section1/prc13.htm")
NIST_BONF=("NIST, manuale di statistica: il metodo di Bonferroni","https://www.itl.nist.gov/div898/handbook/prc/section4/prc473.htm")
NIST_T=("NIST, manuale di statistica: il test t per due medie","https://www.itl.nist.gov/div898/handbook/eda/section3/eda353.htm")

# ------------------------------------------------------------------ 1. significativo
FDR=lambda b,w,a:a*(1-b)/(w*b+a*(1-b))
ck(FDR(.1,.8,.05),.36); ck(20*.8,16); ck(180*.05,9); ck(9/25,.36); ck(100*.8/(100*.8+100*.05),1-.0588,.0001); ck(FDR(.5,.8,.05),.0588,.0001); ck(FDR(.01,.8,.05),.861,.001)
ck(.05/.8*180/20,.36/.64,.0001)                                              # la seconda strada: il rapporto tra sbagliate e giuste
ck(5*12*4,240); ck(240*.05,12); ck(60*.05,3); ck(80*.6,48); ck(20*.1,2); ck(2/50,.04); ck(1000*.01,10); ck(5/255,.02,.001)
ck(1-.95**10,.4013,.0001); ck(1-.995**10,.0489,.0001); ck(300*.05/(100*.6+300*.05),.2); ck(FDR(.1,.9,.1),.5)
L('Nu1',9,1,
 stima("Un laboratorio prova 200 idee per guadagnare in Borsa, dove si comprano e si vendono pezzi di aziende. Solo 20 funzionano davvero. Un controllo sui prezzi passati promuove 8 idee buone su 10. Per sbaglio promuove anche 5 idee cattive su 100.","Su 100 idee promosse, quante in realtà non funzionano?",0,100,1,36,8,"",
  "36 su 100. Il controllo sbaglia poco su ogni idea. Ma le idee che non funzionano sono tantissime.",esito="Non funzionano"),
 guarda(fig('griglia',n=200,col=20,gruppi=[[16,'m'],[4,'g'],[9,'c'],[171,'n']],leg=[['m','16 buone, promosse'],['g','4 buone, bocciate'],['c','9 cattive, promosse'],['n','171 cattive, bocciate']],lab="Duecento idee. La prima riga sono le 20 buone: 16 promosse e 4 bocciate. Sotto ci sono le 180 cattive: 9 promosse e 171 bocciate"),None,None),
 fai('indagine',"","","",
  indizi=dict(titolo="Come abbiamo fatto la prova",righe=[
   ["Il caso, da solo, darebbe un risultato così 4 volte su 100",None,0,""],
   ["Abbiamo provato 5 giorni, 12 mesi e 4 orari",None,1,""],
   ["Abbiamo usato i prezzi dal 2010 al 2025",None,0,""],
   ["Funziona solo a marzo, alle dieci",None,1,""],
   ["I costi per comprare e vendere sono già tolti",None,0,""],
   ["Non l'abbiamo ancora provato su dati nuovi",None,1,""]])),
 domanda("Un gestore investe i soldi degli altri. Per capire se è bravo fai un controllo sui suoi risultati, e viene un valore p di 0,01. Che cosa vuol dire quel numero?",
  [("Chi non è bravo farebbe almeno così bene 1 volta su 100",1),("C'è l'1% di probabilità che sia solo fortuna","L'1% parte già dall'idea che sia fortuna."),("C'è il 99% di probabilità che sia bravo","Dipende da quanti gestori bravi ci sono.")],
  "",""),
 nome("Valore p","",
  [("le sbagliate, tra le promosse",r"\A{36\%}=\dfrac{\C{9}}{\B{16}+\C{9}}"),("le buone promosse",r"\B{16}=20\times80\%"),("le cattive promosse",r"\C{9}=180\times5\%"),("con le lettere",r"\A{F}=\dfrac{\C{\alpha\,C}}{\B{w\,B}+\C{\alpha\,C}}")],
  [("F","quante promosse sono sbagliate"),(r"\alpha","si legge «alfa». Quante cattive promuovi per sbaglio: 5%"),("C","quante idee cattive ci sono: 180"),("w","quante buone riconosci: 80%"),("B","quante idee buone ci sono: 20")],conto="Non funzionano, su 100,",
  esame=[("valore p","p-value"),("ipotesi nulla: l'idea non funziona, è solo caso","null hypothesis"),("livello di significatività: la soglia, qui il 5%","significance level"),("quota di scoperte false: qui il 36%","false discovery rate")]),
 piana=d3("Rally prova 60 idee per guadagnare in Borsa, e nessuna funziona. Il controllo promuove per sbaglio 5 idee cattive su 100. In media, quante ne promuove?",[("3",1),("Nessuna: non funzionano","Il controllo non lo sa."),("5, come dice il controllo","5 è su 100 idee.")],""),
 tosta=d3("Un laboratorio ha già promosso 100 idee: 80 funzionano e 20 no. Adesso le controlla di nuovo, su dati nuovi. Il controllo promuove 6 buone su 10 e, per sbaglio, 10 cattive su 100. Tra le idee promosse due volte, quante su 100 non funzionano?",[("4",1),("20, come prima","Il secondo controllo ne toglie altre."),("10, gli errori del controllo","Il 10% si conta sulle cattive.")],"",""),
 fondo=[perche("Da che cosa dipende il 36%?",["ogni idea è controllata una volta sola","una parte b delle idee è buona","il controllo promuove una parte w delle buone e una parte α delle cattive"],
   [(r"B=bN\ \ \ C=(1-b)N","su N idee, le buone e le cattive"),(r"F=\dfrac{\alpha\,C}{w\,B+\alpha\,C}","le cattive promosse, diviso tutte le promosse"),(r"F=\dfrac{\alpha\,(1-b)}{w\,b+\alpha\,(1-b)}","metti la prima riga nella seconda: N si cancella. Non conta quante idee provi, conta quante sono buone"),(r"\dfrac{F}{1-F}=\dfrac{\alpha}{w}\cdot\dfrac{1-b}{b}","sbagliate contro giuste. È la **regola di Bayes**, scritta come rapporto: dice come cambia una probabilità quando arriva una notizia, qui la promozione")],
   "Con w = 80% e α = 5% cambia solo b, la parte di idee buone. Conta ogni 100 idee provate.\n#con b = 10%: cattive promosse|90 × 5%|4,5\n#con b = 10%: buone promosse|10 × 80%|8\n#con b = 10%: le sbagliate|4,5 ÷ (8 + 4,5)|36%\n#con b = 1%: cattive promosse|99 × 5%|4,95\n#con b = 1%: buone promosse|1 × 80%|0,8\n#con b = 1%: le sbagliate|4,95 ÷ (0,8 + 4,95)|86%\nCon una sola idea buona ogni 100, quasi tutte le scoperte sono false.","Se b = 0 nessuna idea è buona. Allora tutte le promosse sono sbagliate, anche con un controllo severissimo. E se provi tante varianti della stessa idea finché una passa, gli errori sono ancora di più di quanti ne dice la formula."),
  quandono("Quando «significativo» non basta","Il valore p misura una cosa sola: quanto è raro quel risultato, se c'è solo il caso.",
   [("Hai provato dieci idee, e nessuna funziona","almeno una passa per caso 40 volte su 100: il conto è qui sotto"),("Hai tantissimi dati","anche un guadagno piccolissimo diventa significativo, ma può non coprire i costi"),("Il valore p è 0,06","non vuol dire «non funziona»: le prove non bastano ancora per dirlo"),("Funziona ancora, su dati nuovi","la fiducia sale molto, perché il caso raramente si ripete")],
   "Se le prove sono indipendenti, cioè una non dice niente dell'altra, le probabilità si moltiplicano.\n#un'idea cattiva, bocciata|100% − 5%|95%\n#tutte e dieci bocciate|0,95^10|60%\n#almeno una promossa|100% − 60%|40%\nC'è un rimedio, la **correzione di Bonferroni**: dividi la soglia per il numero di prove.\n#la nuova soglia|0,05 ÷ 10|0,005\n#tutte e dieci bocciate|(1 − 0,005)^10|95%\n#almeno una promossa|100% − 95%|5%"),
  spiega(("Che cos'è il valore p?",["quanto spesso il caso, da solo, darebbe un risultato almeno così estremo","il conto parte dall'ipotesi che l'idea non funzioni"]),
   ("Perché tanti risultati significativi sono falsi?",["le idee che non funzionano sono molte di più","un piccolo errore, su tante idee, fa tante promosse sbagliate"]),
   ("Quando un risultato merita più fiducia?",["quando si ripete su dati nuovi","quando era plausibile già prima della prova"]),
   ("Su 400 idee, 100 sono buone. Il controllo promuove 6 buone su 10 e, per sbaglio, 5 cattive su 100. Quante promosse sono sbagliate?",r"\dfrac{300\times5\%}{100\times60\%+300\times5\%}","20%","Un pezzo alla volta.\n#le cattive|400 − 100|300\n#cattive promosse|300 × 5%|15\n#6 buone su 10|6 ÷ 10|60%\n#buone promosse|100 × 60%|60\n#tutte le promosse|60 + 15|75\n#le sbagliate, su tutte le promosse|15 ÷ 75|20%\nUna promossa su cinque non funziona."))],
 adesso="p = 0,03 dice quanto è raro per caso. Non dice se è vero.",scena=[['bersaglio','200 idee'],['lampadina','25 promosse',1]],serve="Nu1.6.1",
 vero="Alla prossima notizia «uno studio dimostra che», cerca due cose. Quante prove hanno fatto in tutto? Qualcuno l'ha già rifatto con dati nuovi? Se non c'è scritto, trattala come un'idea promossa una volta sola.",
 fonti=[ASA,IOA,NIST_BONF])

# ------------------------------------------------------------------ 2. i due errori e il loro costo
costo=lambda onesti,frodi,a,b:onesti*a+frodi*b
ck(costo(100,4,10,250),2000); ck(costo(600,1,10,250),6250); ck(costo(10,10,10,250),2600); ck(16/20,.8); ck(500*10-3*250,6250-2000); ck(9980*10,99800)
ck(costo(4,10,50,1),210); ck(costo(0,100,50,1),100); ck(costo(40,3,500,5000),35000); ck(costo(10,8,500,5000),45000); ck((300-50)*20/(6-2),1250); ck(costo(50,6,20,1250),costo(300,2,20,1250)); ck(costo(80,5,12,400),2960)
Ho=lambda s:9980*(1-Phi(s)); Mi=lambda s:20*Phi(s-3.167); K9=lambda x:15*Ho(3.5-.1*x)+300*Mi(3.5-.1*x)
assert min(range(0,17),key=K9)==9; ck(K9(9),2410,.5); ck(K9(16),4914,.5); ck(Ho(2.6),46.5,.03); ck(Mi(2.6),5.71,.004); ck(Ho(1.9),286.6,.03); ck(Mi(1.9),2.05,.004)
ck((math.log(15*9980/(300*20))+3.167**2/2)/3.167,2.6,.001)                   # la seconda strada: il punto migliore con la derivata
ck(math.sqrt(100/100+100/100),1.414,.001); ck(math.sqrt(100/400+100/400),.7071,.0001)
L('Nu1',9,2,
 scommetti("Su 10.000 pagamenti, il controllo di una banca blocca 100 clienti onesti e lascia passare 4 frodi, cioè pagamenti fatti da ladri. Uno più severo bloccherebbe 600 onesti e farebbe passare 1 frode. Un onesto bloccato costa 10 €, una frode passata 250 €.","Quale dei due controlli costa meno?",
  ["Quello più severo","Quello di oggi","Costano uguale"],1,
  "Il più severo eviterebbe 3 frodi, ma bloccherebbe 500 onesti in più. E 500 sbagli piccoli costano più di 3 grandi.",esito="Costa meno"),
 guarda(barre([["Più morbido",[[100,'a'],[2500,'c']],"2.600 €"],["Quello di oggi",[[1000,'a'],[1000,'c']],"2.000 €"],["Più severo",[[6000,'a'],[250,'c']],"6.250 €"]],max=6250,leg=[['a','onesti bloccati'],['c','frodi passate']]),None,None),
 fai('leva',"","","",
  leva=dict(nome="Severità",min=0,max=16,step=1,da=16,u='n0',calc=dict(t="3.5-0.1*x",h="9980*(1-N(t))",m="20*N(t-3.167)",c="15*h+300*m"),val=[["Onesti bloccati","h","n1"],["Frodi passate","m","n2"],["Costo in tutto","c","e0"]],ok="x==9",a=9,
   fig=barre([["Onesti bloccati, 15 € l'uno",[["15*h",'a']],"{15*h|e0}"],["Frodi passate, 300 € l'una",[["300*m",'c']],"{300*m|e0}"]],max=4400))),
 domanda("Una banca decide a chi fare un prestito. Un no a un cliente buono le fa perdere 500 €. Un sì a chi poi non paga gliene fa perdere 5.000. Con la regola severa dice 40 no sbagliati e 3 sì sbagliati. Con quella morbida, 10 no sbagliati e 8 sì sbagliati. Quale regola le costa meno?",
  [("La severa: gli sbagli costano 35.000 €",1),("La morbida: fa 18 sbagli invece di 43","Contare gli sbagli non basta."),("La morbida: gli sbagli costano 5.000 €","Mancano i sì sbagliati.")],
  "",""),
 nome("Due tipi di errore","",
  [("quante frodi trovi",r"\D{80\%}=\dfrac{16}{20}"),("quanto costano gli sbagli",r"\A{2.000}=\B{100}{\times}10+\C{4}{\times}250"),("con le lettere",r"\A{K}=\B{E_1}\,c_1+\C{E_2}\,c_2")],
  [("K","quanto costano tutti gli sbagli"),("E_1","gli errori di primo tipo: onesti bloccati"),("c_1","quanto costa ognuno: 10 €"),("E_2","gli errori di secondo tipo: frodi passate"),("c_2","quanto costa ognuno: 250 €")],conto="Costa meno",
  esame=[("errore di primo tipo, o falso positivo","type I error, false positive"),("errore di secondo tipo, o falso negativo","type II error, false negative"),("potenza: quante frodi trovi, qui l'80%","power of the test"),("test t per due medie: è in «A fondo»","two-sample t-test")]),
 piana=d3("Quattro pagamenti hanno un voto di sospetto. Due sono onesti, con 3 e 5. Due sono frodi, con 6 e 8. Prima blocchi quelli da 7 in su. Poi diventi più severo, e blocchi da 5 in su. Che cosa cambia?",[("Trovi una frode in più, ma blocchi un onesto",1),("Trovi una frode in più, e nient'altro","Da 5 in su c'è anche un onesto."),("Blocchi meno pagamenti di prima","5 è più basso di 7, quindi ne blocchi di più.")],""),
 tosta=d3("Il controllo A blocca 50 onesti e lascia passare 6 frodi. Il controllo B ne blocca 300 e ne lascia passare 2. Un onesto bloccato costa 20 €. Quanto deve costare una frode, almeno, perché convenga B?",[("Più di 1.250 €",1),("Più di 2.500 €","Hai diviso per le frodi che passano con B."),("Più di 20 €","Conta anche quanti sbagli di ogni tipo.")],"",""),
 fondo=[perche("Dove sta la soglia migliore?",["blocchi i pagamenti con un voto sopra la soglia s","i due errori costano c₁ e c₂, sempre uguale","più il voto è alto, più è probabile che sia una frode"],
   [(r"K=c_1n_oP_o+c_2n_f(1-P_f)","K è il costo in tutto, n quanti sono gli onesti e le frodi, P la parte di loro con un voto sopra s"),(r"c_1n_o\,f_o(s)=c_2n_f\,f_f(s)","nel punto migliore la derivata è zero: stringere di pochissimo costa quanto fa risparmiare. f sono le altezze delle due curve dei voti"),(r"\dfrac{f_f(s)}{f_o(s)}=\dfrac{c_1\,n_o}{c_2\,n_f}","porti le curve da una parte e i costi dall'altra"),(r"e^{\,ds-d^2/2}=\dfrac{c_1\,n_o}{c_2\,n_f}","se le curve sono due campane distanti d, tutte e due con deviazione standard 1, cioè larghe uguale: questo è il rapporto tra le altezze")],
   "Rifacciamo il gioco: mettiamo 15 € per un onesto bloccato e 300 € per una frode passata. Mettiamo i voti degli onesti su una campana centrata su 0, e quelli delle frodi su una centrata su 3,167. Quindi d = 3,167.\n#gli onesti|10.000 − 20|9.980\n#i costi, uno contro l'altro|(15 × 9.980) ÷ (300 × 20)|24,95\n#il suo logaritmo|ln(24,95)|3,217\n#d al quadrato, diviso 2|3,167^2 ÷ 2|5,015\n#la soglia s|(3,217 + 5,015) ÷ 3,167|2,60\nIl logaritmo serve a tirare giù la s dall'esponente. Nel gioco, per esempio, la soglia parte da 3,5 e scende di 0,1 a ogni scatto di severità.\n#la soglia alla severità 9|3,5 − 9 × 0,1|2,60\nÈ proprio quella che costa meno.","Se una frode non costa niente, conviene non bloccare nessuno. Se bloccare un onesto non costa niente, conviene bloccare tutti."),
  quandono("Lo stesso ragionamento, con due medie","Due gruppi hanno medie diverse: è un caso? Il **test t** divide la differenza per il suo errore standard, cioè per quanto può sbagliare di solito. Con tanti dati, sopra 2 circa è significativo al 5%.",
   [("I dati sono pochi e molto sparsi","la potenza è bassa: puoi non vedere una differenza che c'è"),("Gli stessi clienti, prima e dopo","i dati vanno a coppie: si fa il test sulle differenze"),("I due gruppi sono sparsi in modo diverso","si usa la versione di Welch, che non li vuole uguali"),("I due gruppi erano diversi già prima","il conto è giusto, ma la causa può essere un'altra")],
   "Due negozi: nel primo si spendono in media 32 €, nel secondo 30 €. In tutti e due gli scontrini sono sparsi di 10 €. Prima ne leggi 100 per negozio.\n#la differenza|32 − 30|2 €\n#il suo errore standard|(10^2 ÷ 100 + 10^2 ÷ 100)^(1 ÷ 2)|1,41 €\n#t|2 ÷ 1,41|1,42\nSotto 2: può essere un caso. Adesso immagina di leggerne 400 per negozio.\n#il nuovo errore standard|(10^2 ÷ 400 + 10^2 ÷ 400)^(1 ÷ 2)|0,71 €\n#il nuovo t|2 ÷ 0,71|2,82\nCon più dati la stessa differenza si vede: la potenza è salita. Servono scontrini indipendenti. Se sono pochi, devono anche seguire più o meno una campana."),
  spiega(("Quali sono i due errori possibili?",["primo tipo: bloccare un onesto","secondo tipo: lasciar passare una frode"]),
   ("Perché, con lo stesso programma, non li togli tutti e due?",["i voti di onesti e frodi si mescolano","se abbassi la soglia sale il primo, se la alzi sale il secondo"]),
   ("Quando conviene essere severi?",["quando lasciar passare costa molto","quando bloccare un onesto costa poco"]),
   ("Un controllo blocca 80 onesti, a 12 € l'uno, e lascia passare 5 frodi da 400 €. Quanto costano gli sbagli?",r"80\times12+5\times400","2.960 €","Prima ogni tipo di errore da solo, poi la somma.\n#gli onesti bloccati|80 × 12|960 €\n#le frodi passate|5 × 400|2.000 €\n#+in tutto|somma|2.960 €\nLe frodi sono poche, ma costano più del doppio degli onesti bloccati."))],
 adesso="Più severo vuol dire anche più onesti bloccati. E costano.",scena=[['carta','10.000 pagamenti'],['scudo','100 onesti bloccati',1]],serve="Nu1.9.1",
 vero="Apri la cartella dello spam della tua posta. Conta i messaggi buoni finiti lì: sono errori di primo tipo. Poi conta le pubblicità arrivate nella posta normale: sono errori di secondo tipo. Quali ti costano di più?",
 fonti=[NIST_TEST,NIST_T])

# ---- l'ingresso del capitolo e le consegne degli esercizi
racconto('Nu1',9,"Al tiro a segno Rally vede uno fare centro, e pensa che sia bravissimo. Poi scopre che oggi hanno tirato in duecento.",
 ["dire che cosa significa «significativo», e che cosa no", "contare quante scoperte possono essere false", "scegliere un controllo dal costo dei suoi errori"])
consegna('Nu1-9-1',"Tocca le 3 righe che ti fanno dubitare","Ti arriva una mail: «Le azioni comprate di martedì rendono di più. Risultato significativo». Un'azione è un pezzo di un'azienda. Sotto c'è scritto come hanno fatto la prova.")
consegna('Nu1-9-2',"Muovi la severità finché trovi il costo in tutto più basso","Un negozio online controlla 10.000 ordini, e 20 sono frodi. Bloccare un cliente onesto costa 15 €. Lasciar passare una frode ne costa 300. Parti dal controllo più severo.","il costo più basso")
