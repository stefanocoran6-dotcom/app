"""Nu1, capitolo 6, «Quanto è probabile?». Il tendone dei dadi."""
from scrivi import *
ck(8/20,.4); ck(.8/(12/90),6); ck(1/9*6,2/3,.0001); ck(1/(1+.05*999),.0196,.0001); ck(.05*999,49.95); ck(40/(40+50*12/90),.857,.001); ck(2/3*6,4); ck(4/5,.8); ck(15/30,.5)
L('Nu1',6,1,
 stima("Un programma controlla 100 aziende. Dieci falliranno, e lui ne segnala 8. Segnala per sbaglio anche 12 aziende sane.","Quando il programma suona, quante volte su cento l'azienda è davvero nei guai?",0,100,5,40,10,"",
  "40 su cento. Suona 20 volte, e solo 8 sono guai veri. Eppure ne scopre 8 su 10."),
 guarda(fig('griglia',n=100,col=20,gruppi=[[8,'c'],[2,'g'],[12,'l'],[78,'b']],leg=[['c','8: suona, e ha ragione'],['l','12: suona, e sbaglia'],['g','2: guai che non vede'],['b','78: sane, in silenzio']]),
  "Le aziende sane sono nove volte di più. Anche se il programma sbaglia di rado su ognuna, sono talmente tante che i falsi allarmi superano quelli veri.",
  "L'allarme è già suonato: quindi conta solo le aziende segnalate. Sono 8 più 12, venti in tutto. Le altre 80 non c'entrano più. Otto su venti fa 40 su cento.",
  "Ne becca 8 su 10. Se suona, io scappo."),
 fai('conto',"Una malattia rara colpisce una persona su 1.000. L'esame trova tutti i malati, ma dà positivo per sbaglio al 5% dei sani. Il tuo è positivo.","Quanto devi preoccuparti?",
  "Due volte su cento. L'esame è ottimo, ma la malattia è rara: quasi tutti i positivi sono sani. È per questo che si fa un secondo esame.",
  titolo="Mille persone fanno l'esame",conto=[
   scrivi("Su 1.000 persone, quante sono malate?",1,"",r=["Malati, tutti positivi","1"],ok="Una sola, e l'esame la trova."),
   scrivi("I sani sono 999. Il 5% risulta positivo per sbaglio. Quante persone, circa?",50,"",r=["Sani, ma positivi","50"],ok="Cinquanta persone sane con un brutto foglio in mano.",no="999 per 0,05.",tol=1),
   scrivi("In tutto, quante persone hanno l'esame positivo?",51,"",r=["Positivi in tutto","51","tot"],ok="Una malata e cinquanta sane.",tol=1),
   scrivi("Tu sei uno dei 51. Quante volte su cento sei davvero il malato?",2,"su 100",r=["Il malato sei tu","2 su 100","tot"],ok="1 diviso 51.",no="Uno diviso 51, per cento.",tol=.3)]),
 domanda("Un programma scopre 8 aziende su 10 tra quelle che falliranno, e segnala per sbaglio 12 sane su 90. Dove ne fallisce una su 10, quando suona ha ragione 40 volte su 100. E dove ne fallisce metà?",
  [("Circa 86 su 100",1),("40 su 100: il programma è lo stesso","Il programma sì. Ma prima i guai erano 10 su 100, adesso sono 50."),("80 su 100: ne scopre 8 su 10","Questo dice quanti guai trova, non quante volte ha ragione.")],
  "Su 100 aziende, quante volte suona a ragione e quante a torto?","40 allarmi veri e quasi 7 falsi. Stesso programma, stesso suono, un'altra risposta: conta da dove si parte."),
 nome("Regola di Bayes","Una notizia va sempre letta insieme a quanto era probabile la cosa prima. È la **regola di Bayes**.",
  [("quando suona",r"\A{40\%}=\dfrac{\B{8}}{\B{8}+\C{12}}"),("con le lettere",r"\A{P}=\dfrac{\B{V}}{\B{V}+\C{F}}")],
  [("P","quanto è probabile il guaio, dopo l'allarme"),("V","gli allarmi veri: suona e il guaio c'è"),("F","i falsi allarmi: suona e non c'è niente")],conto="Quando suona ha ragione, su cento,"),
 piana=d3("L'antifurto suona 10 volte in un anno: 3 volte è il ladro, 7 è il gatto. Suona adesso. Quanto è probabile il ladro?",[("30 su 100",1),("100 su 100, sta suonando","Suona anche per il gatto."),("50 su 100: o ladro o gatto","Le possibilità sono due, ma il gatto passa più spesso.")],"3 allarmi veri su 10."),
 tosta=d3("Un allarme suona sei volte più spesso sulle aziende nei guai che su quelle sane. Ha suonato, e sei a 40 su 100. Suona anche un secondo allarme, diverso e altrettanto preciso. Adesso?",[("Circa 80 su 100",1),("48 su 100, un po' di più","Ogni notizia moltiplica il rapporto tra guai e non guai: da 2 contro 3 a 12 contro 3."),("Sempre 40: dice la stessa cosa","Se fosse lo stesso allarme sì. Questa è un'altra prova, che guarda altri dati.")],
  "Ogni allarme vale sei: suona sei volte più spesso sui guai che sui sani. 2 contro 3 diventa 12 contro 3, cioè 80 su 100.","Parti da 40 contro 60. Che cosa si moltiplica per sei?"),
 fondo=[perche("Perché le notizie si moltiplicano?",["prima della notizia il guaio ha probabilità p","l'allarme suona con probabilità s sui guai e f sui sani"],
   [(r"p\,s\quad\text{e}\quad(1-p)\,f","quante volte suona con un guaio, e quante senza"),(r"\dfrac{p\,s}{(1-p)\,f}","dividi: guai contro non guai, dopo il suono"),(r"\dfrac{p}{1-p}\times\dfrac{s}{f}","separi: il rapporto di prima, per la forza della notizia"),(r"\dfrac19\times6=\dfrac23\ \Rightarrow\ 40\%","2 contro 3, cioè 40 su 100")],
   "Qui s = 0,8 e f = 12 ÷ 90: la notizia vale 6.","Se s = f l'allarme suona a caso. La notizia vale 1 e non cambia niente."),
  quandono("Quando un allarme conta poco, o troppo","",
   [("La cosa è rarissima","anche un ottimo allarme dà quasi solo falsi"),("Due allarmi guardano gli stessi dati","non sono due prove: ne vale una"),("Non sai quanto è rara la cosa","il conto si può fare solo per ipotesi"),("L'allarme suona sempre","non è una notizia")],
   "Le due domande si somigliano e sono diverse: quanti guai trova, e quante volte ha ragione."),
  spiega(("Che cosa dice la regola di Bayes?",["quanto è probabile una cosa dopo una notizia","dipende da quanto era probabile prima"]),
   ("Perché un buon allarme può sbagliare quasi sempre?",["perché i casi sani sono tantissimi","pochi errori su tanti fanno molti falsi allarmi"]),
   ("Quando un allarme vale tanto?",["quando la cosa è già probabile","quando arriva una seconda prova indipendente"]),
   ("200 aziende, 20 falliranno. L'allarme ne scopre 15 e sbaglia su 15 sane. Quando suona, quanto è probabile il guaio?",r"\dfrac{15}{15+15}","50 su 100","Testa o croce, con un allarme che trova tre guai su quattro."))],
 adesso="Prima di spaventarmi conto i falsi allarmi.",scena=[['fabbrichetta','100 aziende'],['campana','sta suonando',1]],serve="Ba2.4.2",
 vero="Quando un'app ti avvisa di qualcosa di strano, chiediti: quante volte suona per niente? Se non lo sai, tieni il conto per un mese.")

ck(60/5,12); ck(.8,.8); ck(sum(math.comb(10,k)*.2**k*.8**(10-k) for k in(0,1)),.3758,.0001); ck(sum(math.comb(50,k)*.2**k*.8**(50-k) for k in range(9)),.3073,.0001)
B=lambda n:sum(math.comb(n,k)*.2**k*.8**(n-k) for k in range(n+1) if 60*k<10*n)
ck(B(1),.8); ck(B(10),.3758,.0001); ck(B(50),.3073,.0001); ck(B(200),.1239,.0001); ck((5*.2-.8)/5,.04); ck(.2*math.log(1.2)+.8*math.log(.96),.0038,.0001); assert .2*math.log(2)+.8*math.log(.8)<0
u20=lambda p:.2*math.log(80-p)+.8*math.log(20-p)-math.log(20); assert u20(5.5)>0>u20(5.7)
ck(5/3,1.6667,.0001); ck(.25*200,50)
L('Nu1',6,2,
 scommetti("Una scatola chiusa. Una volta su cinque dentro ci sono 60 €, le altre è vuota. Costa 10 €. In tasca hai gli ultimi 10 € del mese.","La compri?",
  ["Sì: in media vale 12 €, è un affare","No: quattro volte su cinque resto a zero","È uguale"],1,
  "In media vale 12 €, e 10 è un buon prezzo. Ma la media la incontra chi ne apre tante. Con gli ultimi 10 € ne apri una.",esito="Meglio"),
 guarda(fig('tabella',righe=[["Quante ne apri","Ti servono","Finisci in perdita"],["1","10 €","80 volte su 100"],["10","100 €","38"],["50","500 €","31"],["200","2.000 €","12"]]),
  "La scatola è sempre la stessa, e in media conviene sempre. Cambia quante te ne puoi permettere. Più ne apri, più il tuo risultato si avvicina alla media. Chi ne apre una incontra 60 € o niente.",
  "Le assicurazioni stanno dall'altra parte del tavolo. Vendono migliaia di scatole, e a loro la media arriva davvero. Tu hai una casa sola: per te la media non esiste.",
  "In media conviene! Ho aperto la scatola. E adesso la cena?"),
 fai('trattativa',"Hai 20 € in tasca. Il mago sa che in media la scatola vale 12.","Portala a 6 €",
  "6 € sono la metà della media. Chi ha poco in tasca paga meno lo stesso rischio. Non è paura: è che una scatola vuota gli costa di più.",
  tratta=dict(chi="Il mago",metro=dict(nome="Prezzo della scatola",da=14,u="e0"),ok="m<=6",no="Hai pagato troppo per uno che ha 20 € in tasca. Parla prima della media, poi di quello che puoi permetterti.",giri=[
   dict(dice="14 €! Dentro possono essercene 60!",opz=[["Una volta su cinque. In media ce ne sono 12.",-2,"Ah. Sai contare."],["60 per 14? Affare fatto.",0,"I miei clienti preferiti."],["Fammi guardare dentro.",0,"E che scatola chiusa sarebbe?"]]),
   dict(dice="Allora {m|e0}. Mi sembra onesto.",opz=[["Per te, che ne vendi mille. Io ne apro una.",-4,"Questo di solito non me lo dice nessuno."],["Va bene, è onesto.",0,"Grazie."],["Arrotondiamo a 15 e non ci pensiamo più.",1,"Volentieri."]]),
   dict(dice="{m|e0}, ma è l'ultima parola.",opz=[["Ho 20 € in tutto. Quattro volte su cinque resto con poco.",-2,"E va bene. Non dirlo in giro."],["Per me è un affare.",0,"Lo è, se ne apri tante."],["La prendo a credito.",2,"A credito costa di più."]])])),
 domanda("Un progetto costa 1 milione. Una volta su tre ne rende 5, altrimenti niente: in media conviene. Lo valutano un'azienda con 100 milioni in cassa e una con un milione solo. Chi dovrebbe farlo da sola?",
  [("Quella con 100 milioni",1),("Tutte e due: in media conviene","La piccola due volte su tre chiude. A quel punto la media non le serve più."),("Nessuna: due volte su tre va male","In media torna 1,67 per ogni milione speso. Chi può farne tanti, li fa.")],
  "Chi può permettersi di riprovarci?","La grande può fare cento progetti così, e incontra la media. La piccola ne può fare uno."),
 nome("Valore atteso e utilità","La media di quello che può uscire è il **valore atteso**. Quanto conta per te un euro in più è la sua **utilità**: per chi ne ha pochi conta molto.",
  [("la scatola",r"\A{12}=\B{\dfrac15}\times\C{60}"),("con le lettere",r"\A{E}=\B{p}\times\C{v}")],
  [("E","quanto vale in media"),("p","quante volte esce il premio"),("v","quanto vale il premio")],"In media vale 12 €. Ma per chi ha solo 10 €, la media non arriva mai."),
 piana=d3("Una busta contiene 100 € una volta su dieci, altrimenti niente. Quanto vale in media?",[("10 €",1),("100 €","Questo è il premio, e arriva di rado."),("50 €: o c'è o non c'è","Le possibilità sono due, ma non hanno lo stesso peso.")],"100 per un decimo."),
 tosta=d3("Una scatola costa 10 €. Una volta su cinque dentro ce ne sono 60, le altre è vuota. Hai 1.000 € e tutti i giri che vuoi. Quanta parte dei soldi conviene rischiare ogni volta, per crescere di più senza rovinarti?",[("Il 4%, circa 40 €",1),("Tutto: in media conviene","Quattro volte su cinque resti a zero, e da zero non si riparte."),("Il 20%, come la probabilità di vincere","Così alla lunga i soldi diminuiscono: i giri vuoti pesano più di quelli buoni.")],
  "È la regola di Kelly: vinci 5 € per ogni euro rischiato, una volta su cinque. Fa (5 × 0,2 − 0,8) ÷ 5, cioè il 4%.","Troppo poco cresce piano. Troppo ti azzera."),
 fondo=[perche("Quanto rischiare ogni volta?",["la stessa scommessa, ripetuta tante volte","ogni volta rischi una parte f di quello che hai"],
   [(r"(1+b\,f)^{V}\,(1-f)^{P}","dopo V vittorie e P perdite, i soldi sono moltiplicati per questo"),(r"g(f)=p\ln(1+bf)+(1-p)\ln(1-f)","la crescita media di ogni giro"),(r"\dfrac{p\,b}{1+bf}=\dfrac{1-p}{1-f}","nel punto migliore, spostarsi di poco non cambia niente"),(r"f=\dfrac{b\,p-(1-p)}{b}","isoli f: è la regola di Kelly")],
   "b = 5 e p = 0,2: f = 4%. Su 1.000 € sono quattro scatole.","Se b × p = 1 − p la scommessa è alla pari, e f = 0: non si gioca."),
  quandono("Quando la media non basta","",
   [("Una volta sola, con soldi che ti servono","guarda il caso peggiore, non la media"),("Tante volte, con cifre piccole","la media arriva davvero"),("La probabilità l'hai stimata tu","se sbagli di poco Kelly rischia troppo: molti ne usano la metà"),("Premio enorme, probabilità minuscola","la media la fa un caso che non vedrai mai")],
   "Prima chiediti se in media conviene. Poi se puoi permetterti di aspettare la media."),
  spiega(("Che cos'è il valore atteso?",["ogni risultato, pesato per quante volte capita","quello che incontra chi gioca tante volte"]),
   ("Perché due persone pagano prezzi diversi per la stessa scatola?",["per chi ha poco una scatola vuota pesa di più","chi ha tanto può aprirne tante"]),
   ("Quando dire di no a una scommessa vantaggiosa è giusto?",["quando la perdita ti mette nei guai","quando puoi giocare una volta sola"]),
   ("Una scatola contiene 200 € una volta su quattro. Costa 40 €. Quanto vale in media?",r"\tfrac14\times200","50 €","In media 10 € più del prezzo. Se ne puoi aprire tante, conviene."))],
 adesso="In media conviene. Ma la media va potuta aspettare.",scena=[['zero','4 volte su 5'],['cento','60 €, una su 5',1]],serve="Nu1.4.3",
 vero="Pensa all'ultima garanzia in più che ti hanno proposto in negozio. Quanto costava, e quante volte si rompe davvero quell'oggetto?")

# ---- l'ingresso del capitolo e le consegne degli esercizi
racconto('Nu1',6,"Sotto il tendone un mago vende scatole chiuse, e una campanella suona ogni volta che fiuta un guaio. Suona spesso.",
 ["dire quante volte ha ragione un allarme", "dare un prezzo a una scommessa", "capire quando la media non basta"])
consegna('Nu1-6-1',"Fai i conti: con l'esame positivo, quanto devi preoccuparti?","Una malattia rara colpisce una persona su 1.000. L'esame trova tutti i malati, ma dà positivo per sbaglio al 5% dei sani. Il tuo è positivo.")
consegna('Nu1-6-2',"Scegli che cosa dire al mago, e porta la scatola a 6 €","Hai 20 € in tasca. Il mago sa che in media la scatola ne vale 12.")
