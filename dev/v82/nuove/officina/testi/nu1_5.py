"""Nu1, capitolo 5, «Due cose si muovono insieme?». La giostra a due posti.
Che cosa invecchia: poco. Le fonti sono due studi e due pagine di autorità (controllate il 24 dicembre 2026). I numeri degli esempi sono inventati, e lo si dice."""
from scrivi import *
CRISI=("F. Longin e B. Solnik, «Extreme Correlation of International Equity Markets», The Journal of Finance, aprile 2001","https://econpapers.repec.org/RePEc:bla:jfinan:v:56:y:2001:i:2:p:649-676")
BCE=("Banca centrale europea, Financial Stability Review, novembre 2022: correlazioni tra titoli diversi con l'inflazione alta","https://www.ecb.europa.eu/press/financial-stability-publications/fsr/focus/2022/html/ecb.fsrbox202211_02~7abb48e333.en.html")
CICOGNE=("R. Matthews, «Storks Deliver Babies (p = 0.008)», Teaching Statistics, estate 2000","https://doi.org/10.1111/1467-9639.00013")
SCATTI=("SEC, l'autorità della Borsa americana: Tick Size Pilot Program, 2016-2018","https://www.sec.gov/ticksizepilot")
FINE=("SEC, dichiarazione sulla fine del Tick Size Pilot, settembre 2018","https://www.sec.gov/newsroom/speeches-statements/tm-dera-statement-expiration-tick-size-pilot")

# ------------------------------------------------------------------ 1. quanto rischio sparisce
due=lambda a,b,r,w=.5:math.sqrt((w*a)**2+((1-w)*b)**2+2*w*(1-w)*a*b*r)
ck(due(20,20,0),14.14); ck(math.sqrt((400+0+0+400)/4),14.14); ck(due(20,20,1),20); ck(due(20,20,-1),0); ck(due(24,24,-.5),12); ck(due(24,24,1),24); ck(24*math.sqrt((1-.5)/2),12)
ck(due(15,15,0),10.61); ck(due(16,12,0),10); ck(due(16,12,1),14); ck(due(30,10,0),15.81); ck(due(30,10,0,.1),9.49); ck(10**2/(30**2+10**2),.1); ck(due(10,10,.28),8); ck(due(8,8,-1),0); ck(-1/2,-.5); ck(-1/10,-.1); ck(20**2/3+2/3*-.5*20**2,0)
L('Nu1',5,1,
 stima("Hai due azioni, cioè pezzetti di due aziende. Metà degli anni ognuna finisce 20 punti sopra la sua media, l'altra metà 20 punti sotto. Un punto è l'1%. Quello che fa una non dice niente su quello che fa l'altra. Metti metà dei soldi in ognuna.","Di quanto si allontana dalla media, di solito, l'insieme?",0,25,.5,14.1,1.5,"%",
  "Circa il 14%: meno di 20, ma non zero. Metà degli anni si compensano e sei a 0, metà sei a 20. La media semplice farebbe 10: se l'hai detto, ragioni bene. Ma il conto che si usa dà più peso agli anni lontani.",esito="Circa il"),
 guarda(fig('colonne',x=["su, su","su, giù","giù, su","giù, giù"],s=[["","m",[10,10,-10,-10]],["","a",[10,-10,10,-10]]],et='+n0',max=20,linea=[14.14,"insieme, di solito: 14,1"],leg=[['m','prima su'],['a','seconda su'],['c','giù']]),None,None),
 fai('leva',"","","Con una correlazione di −0,5 l'oscillazione si dimezza.",
  leva=dict(nome="Correlazione",min=-1,max=1,step=.1,da=1,u='n1',calc=dict(r="x",v="24*rad((1+x)/2)"),val=[["Ognuna oscilla del","0.24","%0"],["Insieme oscillano del","v/100","%1"]],ok="x==0-0.5",a=-.5,
   fig=fig('linee',x=[-1,1],s=[["","m","24*rad((1+x)/2)"]],y=[0,28],yl=[["24","24%: come una sola"]],punti=[["r",0,"{24*rad((1+r)/2)|n1}%"]],xl=[["-1","opposte"],["0","slegate"],["1","insieme"]]))),
 domanda("Nora ha tutto in un fondo, cioè un cesto di tanti investimenti, che oscilla del 15%. Vuole spostarne metà sull'oro: «Così rischio di meno». Anche l'oro oscilla del 15%, e la correlazione con il fondo è zero. Marco dice: «No, hai due rischi, e si sommano». Chi ha ragione?",
  [("Nora: insieme scende al 10,6%",1),("Marco: insieme sale al 30%","Su ognuno ha messo solo metà dei soldi."),("Nessuno dei due: resta al 15%","Resterebbe al 15% solo se si muovessero sempre uguali.")],
  "Quanti punti porta ogni metà?","Metà e metà, con correlazione zero, oscillano del 10,6%."),
 nome("Il rischio di un portafoglio","",
  [("metà e metà, slegate",r"\A{14{,}1}=\sqrt{\B{10^2}+\C{10^2}+\D{0}}"),("con le lettere",r"\A{\sigma_p^2}=\B{w_1^2\sigma_1^2}+\C{w_2^2\sigma_2^2}+\D{2w_1w_2\,\rho\,\sigma_1\sigma_2}")],
  [(r"\sigma_p","quanto oscilla l'insieme. σ si legge «sigma». Nella formula è al quadrato: alla fine fai la radice"),(r"w_1\sigma_1","w₁ è la parte di soldi nella prima, σ₁ è quanto oscilla: metà di 20 fa 10"),(r"w_2\sigma_2","lo stesso per la seconda"),(r"\rho","la correlazione, si legge «ro». Con zero il terzo pezzo sparisce. Con un numero sopra zero aggiunge, con uno sotto zero toglie")],conto="Insieme oscillano di circa il",
  esame=[("volatilità, o deviazione standard, del portafoglio","portfolio volatility, standard deviation"),("coefficiente di correlazione lineare, o di Pearson","Pearson correlation coefficient"),("covarianza: la correlazione moltiplicata per le due oscillazioni","covariance"),("diversificazione: mescolare investimenti che non vanno sempre insieme","diversification")],
  libri=(r"\sigma_p^2=w^{\top}\Sigma\,w","è la stessa formula, per quante azioni vuoi. La lettera w è la lista delle parti di soldi. Σ è una tabella: in diagonale ci sono i quadrati delle oscillazioni, nelle altre caselle le covarianze. La T in alto dice di mettere la lista in orizzontale")),
 piana=d3("Ogni anno due azioni si allontanano dell'8% dalla loro media, e sempre una in su e l'altra in giù. Hai 100 €, metà in ognuna. Quanto oscilla l'insieme, cioè di quanto si allontana dalla sua media?",[("Zero",1),("Il 4%","Metà soldi, metà movimento. Ma manca l'altra azione."),("L'8%, come una sola","Sarebbe così se andassero sempre insieme.")],"Quello che una perde, l'altra lo guadagna."),
 tosta=d3("Un'azione oscilla del 30%, un'altra del 10%, e la correlazione è zero. Quale divisione dei soldi oscilla di meno?",[("Il 10% nella prima, il 90% nella seconda",1),("Tutto nella seconda: è la più calma","Così oscilli del 10%."),("Metà e metà","La prima pesa troppo.")],
  "Un decimo della più agitata fa scendere l'oscillazione.","Per ogni scelta: parte dei soldi per oscillazione, al quadrato. Poi somma e fai la radice."),
 fondo=[perche("Tre azioni possono andare tutte all'opposto?",["n azioni con la stessa oscillazione σ","la stessa parte di soldi in ognuna","ogni coppia ha la stessa correlazione ρ"],
   [(r"\sigma_p^2=\dfrac{n\,\sigma^2+n(n-1)\,\rho\,\sigma^2}{n^2}","ogni azione porta il suo quadrato, ogni coppia porta il suo pezzo con ρ. Le coppie, contate nei due versi, sono n(n − 1). In ogni azione c'è 1/n dei soldi: al quadrato fa 1/n², e per questo dividi per n²"),(r"\sigma_p^2=\dfrac{\sigma^2}{n}\,\bigl[1+(n-1)\,\rho\bigr]","n volte σ², diviso n², fa σ² diviso n. Questo pezzo c'è in tutti e due gli addendi: lo metti davanti alla parentesi"),(r"1+(n-1)\,\rho\ge0","il totale è una media di quadrati, quindi non può andare sotto zero. σ² diviso n è positivo, quindi neanche la parentesi può"),(r"\rho\ge-\dfrac{1}{n-1}","sposti l'1 dall'altra parte e dividi per n − 1: la correlazione ha un minimo")],
   "Più azioni hai, più il minimo sale verso zero.\n#con 2 azioni|−1 ÷ (2 − 1)|−1\n#con 3 azioni|−1 ÷ (3 − 1)|−0,5\n#con 11 azioni|−1 ÷ (11 − 1)|−0,1\nQuindi due azioni possono andare sempre all'opposto, tre no: la correlazione media delle tre coppie non scende sotto −0,5. Con tre azioni da 20 punti e correlazione −0,5 l'oscillazione sparisce:\n#dentro la parentesi|1 + (3 − 1) × (−0,5)|0\n#la media dei quadrati|400 ÷ 3 × 0|0","Con tantissime azioni il minimo si avvicina a zero. Se la prima va sempre contro la seconda, e la seconda sempre contro la terza, allora prima e terza vanno insieme."),
  quandono("La correlazione cambia, spesso nel momento peggiore","La misuri sugli anni passati. Domani può essere diversa.",
   [("Un crollo generale","quasi tutto scende insieme: sale la correlazione tra le Borse, cioè i mercati delle azioni dei vari Paesi"),("Due banche dello stesso Paese","dipendono dalle stesse cose: aggiungi un nome, ma togli poco rischio"),("Le azioni, e i prestiti a Stati e aziende che si chiamano obbligazioni, quando i prestiti nuovi pagano interessi più alti","possono scendere tutte e due: è successo nel 2022"),("Una correlazione misurata su dodici mesi","dodici numeri sono pochi: può uscire alta anche per caso"),("Una correlazione zero","dice solo che manca un legame in linea retta: in un crollo possono scendere insieme lo stesso")],
   "Quanto può ingannarti il caso? C'è una regola a occhio. Prendi due azioni slegate: la correlazione vera è zero, ma quella che misuri viene un po' sopra o un po' sotto. Il limite è 2 diviso la radice di quanti dati hai. Circa 19 volte su 20 resti sotto quel limite, senza guardare il segno.\n#dopo 12 mesi|2 ÷ 12^(1 ÷ 2)|0,58\n#dopo 120 mesi|2 ÷ 120^(1 ÷ 2)|0,18\nQuindi, se hai solo dodici mesi, anche una correlazione di 0,5 può venire dal caso."),
  spiega(("Che cosa vuol dire che due azioni sono slegate?",["quello che fa una non dice niente sull'altra","non vuol dire che vanno all'opposto"]),
   ("Perché mescolare fa scendere il rischio?",["qualche volta una finisce sopra la sua media mentre l'altra finisce sotto","ma negli altri casi vanno dalla stessa parte, quindi non sparisce"]),
   ("Quando il rischio sparisce del tutto?",["quando vanno sempre all'opposto, e i movimenti in euro sono uguali"]),
   ("Due azioni oscillano del 10%, con correlazione 0,28. Metà e metà, quanto oscillano?",r"\sqrt{5^2+5^2+2\times5\times5\times0{,}28}","8%","Il 10% di oscillazione sono 10 punti. Ecco come si fa.\n#ogni metà porta|10 ÷ 2|5 punti\n#i due quadrati|5 × 5 + 5 × 5|50\n#il pezzo della correlazione|2 × 5 × 5 × 0,28|14\n#la somma|50 + 14|64\n#la radice|64^(1 ÷ 2)|8 punti"))],
 adesso="Slegate non vuol dire opposte: il rischio scende, ma resta.",scena=[['grafico','20%'],['grafico','20%',1]],serve="Ba2.2.2",
 vero="Prendi due investimenti che hai, o due che conosci. Nel grafico dell'ultimo anno trova il mese peggiore del primo. Poi guarda il secondo, nello stesso mese. Se è salito, ha coperto una parte del calo. Se è sceso uguale, quel mese averne due non è servito. Un mese solo però non è una prova: guardane altri.",
 fonti=[CRISI,BCE])

# ------------------------------------------------------------------ 2. la terza cosa
# la nuvola: sei settimane per stagione. Dentro ogni stagione la correlazione è zero, tutte insieme 0,81; con il caldo 0,9 e 0,9
SET=lambda cx,cy,y:[[cx+a,cy+b] for a,b in zip((-14,-11,-8,8,11,14),y)]
INV=SET(22,20,(-11,15,-4,11,-15,4)); PRI=SET(50,48,(4,-15,11,-4,15,-11)); EST=SET(78,76,(11,-15,4,-11,15,-4))
NU=[p+['a'] for p in INV]+[p+['m'] for p in PRI]+[p+['c'] for p in EST]; CALDO=[-1]*6+[0]*6+[1]*6
def cor(X,Y):
    n=len(X); a=sum(X)/n; b=sum(Y)/n
    return sum((x-a)*(y-b) for x,y in zip(X,Y))/math.sqrt(sum((x-a)**2 for x in X)*sum((y-b)**2 for y in Y))
X_=[p[0] for p in NU]; Y_=[p[1] for p in NU]
for S_ in(INV,PRI,EST): ck(cor([p[0] for p in S_],[p[1] for p in S_]),0,1e-9)
ck(cor(X_,Y_),.81,.005); ck(cor(X_,CALDO),.9,.005); ck(cor(Y_,CALDO),.9,.005)
assert [p[0] for p in EST]==[64,67,70,86,89,92] and [p[1] for p in EST]==[87,61,80,65,91,72]
PEND=cor(X_,Y_)*math.sqrt(sum((y-48)**2 for y in Y_)/sum((x-50)**2 for x in X_)); ck(PEND,.8045,.01)
# le due linee che salgono, e i cinque prezzi del chiosco
CA,TE=(100,102,106,110,116),(10,16,20,24,26); ck(cor(CA,TE),.94,.005); ck(cor([b-a for a,b in zip(CA,CA[1:])],[b-a for a,b in zip(TE,TE[1:])]),-1)
PR,VE=(0,2,4,6,8),(40,30,20,10,0); ck(cor(PR,[p*v for p,v in zip(PR,VE)]),0)
ck(.56-.7*.8,0); ck((.87-.81)/.19,.32); ck(3.06/math.sqrt(3.06**2+15),.62)
L('Nu1',5,2,
 scommetti("Dove arrivano più vigili del fuoco, alla fine ci sono più danni. Mettiamo che i dati di mille incendi lo confermino.","Per avere meno danni conviene mandarne di meno?",
  ["Sì, lo dicono i dati","I dati devono essere sbagliati","No: c'è qualcosa che muove tutti e due"],2,
  "I dati sono giusti. Un incendio grande chiama più vigili e fa più danni. I due numeri salgono insieme perché un terzo li muove tutti e due.",esito="La risposta è"),
 guarda(fig('nuvola',x=[4,96],y=[0,110],p=NU,rette=[["48+0.8045*(x-50)",'g',"6","94"],["20",'n',"8","36"],["48",'n',"36","64"],["76",'n',"64","92"]],xl=[["8","pochi gelati"],["92","tanti gelati"]],yl=[["100","tanti occhiali da sole"]],leg=[['a','inverno'],['m','primavera'],['c','estate']]),None,None),
 fai('indagine',"","","Tre su cinque.",
  indizi=dict(titolo="I titoli di oggi",righe=[
   ["«Chi fa colazione prende voti più alti»",None,1,""],
   ["«Premio a metà dei venditori, scelti a sorte: hanno venduto di più»",None,0,""],
   ["«I Paesi con più cicogne hanno più nascite»",None,1,""],
   ["«Le aziende che ricomprano le proprie azioni vanno meglio»",None,1,""],
   ["«Chiusa una corsia, la coda raddoppia. Riaperta, torna come prima»",None,0,""]])),
 domanda("In un Paese, per vent'anni, salgono sia il prezzo delle case sia il numero di telefoni. Tra le due linee la correlazione è 0,97. Che cosa vuol dire?",
  [("Da solo, quasi niente: tutti e due salgono con gli anni",1),("I telefoni fanno salire le case","Non lo sai: salgono nello stesso periodo, e basta."),("0,97 è quasi 1: uno dei due muove l'altro","La correlazione non dice chi muove chi.")],
  "Che cosa hanno in comune due linee che salgono ogni anno?","Due cose che salgono negli anni hanno quasi sempre una correlazione alta."),
 nome("Variabile confondente","",
  [("gelati e occhiali, tolto il caldo",r"\A{0}=\dfrac{\B{0{,}81}-\C{0{,}9}\times\D{0{,}9}}{0{,}19}"),("con le lettere",r"\A{\rho}=\dfrac{\B{\rho_{xy}}-\C{\rho_{xz}}\,\D{\rho_{yz}}}{\sqrt{1-\rho_{xz}^2}\,\sqrt{1-\rho_{yz}^2}}")],
  [(r"\rho","la correlazione che resta, tolta la terza cosa. Si legge «ro»"),(r"\rho_{xy}","quella che si vede: gelati con occhiali"),(r"\rho_{xz}","gelati con caldo"),(r"\rho_{yz}","occhiali con caldo"),(r"\sqrt{1-\rho_{xz}^2}","la radice della parte che il caldo non spiega. Qui le due radici sono uguali: una radice per sé stessa ridà il numero di partenza, 0,19")],"Vigili e danni salivano insieme. La terza cosa era la grandezza dell'incendio.",
  esame=[("variabile confondente","confounding variable, confounder"),("correlazione parziale: quella che resta dopo aver tolto la terza cosa","partial correlation"),("correlazione spuria: i due numeri vanno insieme, ma nessuno dei due muove l'altro","spurious correlation"),("la correlazione non implica causalità","correlation does not imply causation")],
  libri=(r"\rho_{xy\cdot z}","si legge «ro di x e y, dato z»: è la correlazione tra x e y dopo aver tolto z")),
 piana=d3("Tra i bambini di una scuola, chi ha le scarpe più grandi legge meglio. Che cosa muove tutte e due le cose?",[("L'età",1),("Le scarpe: aiutano a leggere","Scarpe nuove non insegnano a leggere."),("Niente: è un caso","Un motivo c'è.")],"Crescendo si allungano i piedi e si impara a leggere."),
 tosta=d3("Un chiosco prova cinque prezzi per il gelato: 0, 2, 4, 6 e 8 €. In un giorno ne vende 40, 30, 20, 10 e 0. La correlazione tra prezzo e incasso viene zero. Allora il prezzo non conta?",[("Conta, ma il legame è curvo",1),("Giusto: zero vuol dire nessun legame","Zero vuol dire nessun legame in linea retta."),("Servono più giorni di prova","Il problema è la forma, non quanti sono i dati.")],
  "La correlazione cerca una linea retta. Qui l'incasso prima sale e poi scende.","Calcola i cinque incassi e mettili in fila."),
 fondo=[perche("Perché, tolto il caldo, resta zero?",["x sono i gelati, y gli occhiali, z il caldo","tutto è misurato in **deviazioni standard**, cioè quanto ci si allontana di solito dalla media","e è la parte che il caldo non spiega: non è legata a z"],
   [(r"x=\rho_{xz}\,z+e_x","i gelati: una parte segue il caldo, il resto no"),(r"y=\rho_{yz}\,z+e_y","gli occhiali, allo stesso modo"),(r"\rho_{xy}=\rho_{xz}\,\rho_{yz}+\mathrm{cov}(e_x,e_y)","moltiplichi x per y e fai la media. In queste unità la media di z per z è 1, e quella di z per e è 0. Resta quello che passa dal caldo, più il resto. «cov» è la covarianza, cioè quanto i due resti si muovono insieme"),(r"\mathrm{cov}(e_x,e_y)=\rho_{xy}-\rho_{xz}\,\rho_{yz}","porti il pezzo del caldo dall'altra parte. Se poi dividi per quanto oscillano i due resti, hai la correlazione parziale")],
   "Con i gelati e gli occhiali non resta niente.\n#passa dal caldo|0,9 × 0,9|0,81\n#il resto|0,81 − 0,81|0\nSe la correlazione vista fosse 0,87, un pezzo resterebbe.\n#il resto|0,87 − 0,81|0,06\n#la parte non spiegata|1 − 0,9 × 0,9|0,19\n#la correlazione parziale|0,06 ÷ 0,19|0,32\nVuol dire che, a parità di caldo, un legame più debole tra i due c'è ancora.","Toglie solo la terza cosa che hai misurato, e solo se agisce in linea retta. Se ce n'è una quarta a cui non hai pensato, resta dentro."),
  quandono("Come si trova una causa vera","Un legame è un indizio. Per avere una prova serve altro.",
   [("Tiri a sorte chi riceve la novità","è il modo migliore: prima della novità i gruppi, in media, sono uguali"),("Togli la causa, poi la rimetti","se ogni volta l'effetto la segue, è un indizio forte"),("La causa arriva prima dell'effetto","deve essere così, ma da solo non basta"),("Una correlazione altissima","da sola non prova niente, nemmeno quando è quasi 1")],
   "In finanza tirare a sorte è raro, ma si può. Dall'ottobre 2016 alla fine di settembre 2018 gli Stati Uniti hanno provato una regola nuova sulle azioni di piccole aziende: prezzi a scatti di cinque centesimi di dollaro, non di uno. Tre gruppi da circa quattrocento aziende, sorteggiate, hanno avuto la regola nuova, in tre versioni. Le altre sono rimaste come prima, per confronto. Il sorteggio serve a questo: se poi i gruppi si comportano in modo diverso, è difficile dare la colpa ad altro."),
  spiega(("Che cos'è una variabile confondente?",["una terza cosa che muove le altre due","fa sembrare legate due cose che non si toccano"]),
   ("Perché un legame forte non prova una causa?",["può venire da una terza cosa","può venire dal tempo che passa","può andare al contrario: è la seconda che muove la prima"]),
   ("Quando puoi parlare di causa?",["quando cambi una cosa sola, e l'altra si muove","meglio se chi la riceve è tirato a sorte"]),
   ("Due cose, x e y, hanno una correlazione di 0,56. Con una terza cosa, z, hanno 0,7 e 0,8. Tolta z, quanto resta?",r"0{,}56-0{,}7\times0{,}8","Zero","Il legame veniva tutto da z.\n#passa da z|0,7 × 0,8|0,56\n#quello che resta|0,56 − 0,56|0\nNon serve dividere: zero diviso qualunque numero fa zero."))],
 adesso="Se due cose salgono insieme, cerco la terza.",scena=[['gelato','gelati'],['occhiali','occhiali?',1]],serve="Nu1.5.1",
 vero="Trova un titolo di giornale con «chi fa questo ha più di quello». Scrivi una terza cosa che potrebbe spiegare tutti e due. Poi cerca se qualcuno ha cambiato una cosa sola, o se ha solo guardato.",
 fonti=[CICOGNE,SCATTI,FINE])

# ---- l'ingresso del capitolo e le consegne degli esercizi
racconto('Nu1',5,"La giostra ha due posti, che salgono e scendono. Rally li guarda girare. Vuole capire se si muovono insieme, e se è uno dei due a muovere l'altro.",
 ["calcolare quanto rischio sparisce mescolando", "capire se un legame è una causa", "trovare la terza cosa nascosta"])
consegna('Nu1-5-1',"Abbassa la correlazione finché l'insieme oscilla del 12%","Due azioni, metà e metà. Ognuna oscilla del 24%. Correlazione 1: vanno sempre insieme. Zero: come due azioni slegate. Meno 1: sempre all'opposto.","insieme oscillano del 12%")
consegna('Nu1-5-2',"Tocca i 3 titoli di giornale in cui una terza cosa potrebbe muovere tutto","Mettiamo che i dati siano giusti. Chiediti: qualcuno ha cambiato una cosa sola, oppure ha solo guardato? Le azioni sono pezzetti di un'azienda.")
