"""Fo1, capitolo 7, «Cosa può andare storto?». Il pronto intervento.
Che cosa invecchia: il tetto di 2× dei fondi europei (ogni anno), le tasse sui fondi e le perdite (ogni gennaio). La Borsa a +25% e −20%, il fondo di palazzi, il fondo Cortile e tutti i prezzi sono inventati.
La storia vera è una sola: il prodotto a tre volte al ribasso azzerato il 6 ottobre 2025. Era un titolo di debito, non un fondo, e nel testo non ha nome."""
from scrivi import *
TETTO=("Deutsche Börse, i nuovi fondi a leva in Borsa: 2×, il massimo per un fondo europeo (in inglese)","https://live.deutsche-boerse.com/news/six-new-etfs")
ZERO=("Bloomberg, 9 ottobre 2025: un prodotto a tre volte al ribasso va a zero in un giorno (in inglese)","https://www.bloomberg.com/news/articles/2025-10-09/amd-product-s-total-wipeout-offers-warning-as-firms-seek-3x-etfs")
KIDUNO=("Documento con le informazioni chiave (KID) di un fondo europeo 2×, 16 aprile 2025: «periodo di detenzione raccomandato: 1 giorno»","https://www.amundietf.it/pdfDocuments/kid-priips/FR0010755611/ITA/ITA/20250416")
MINUS=("Banca d'Italia, Economia per tutti: minusvalenze, quando le perdite riducono le imposte","https://economiapertutti.bancaditalia.it/notizie-e-rubriche/notizie/minusvalenze-quando-le-perdite-sugli-investimenti-riducono-le-imposte/")
TUF39=("Testo unico della finanza, articolo 39-novies: il rimborso nei fondi chiusi","https://brocardi.it/testo-unico-intermediazione-finanziaria/parte-ii/titolo-iii/capo-ii/sezione-iii/art39novies.html")
PALAZZI=("Banca d'Italia, «Focus sull'industria dei fondi immobiliari retail», 2017","https://www.bancaditalia.it/media/approfondimenti/2017/fondi-immobiliari-retail/index.html")
QEF59=("Banca d'Italia, Questioni di Economia e Finanza n. 59, 2009: lo sconto dei fondi immobiliari quotati","https://www.bancaditalia.it/pubblicazioni/qef/2009-0059/QEF_59.pdf")

# ------------------------------------------------------------------ 1. il doppio di un giorno
ck(100*1.25*.8,100); ck(100*1.5*.6,90); ck(100*1.1*1.1,121); ck(100*1.2*1.2,144)
def fondo2(giri,L=2,C=100):
    "la seconda strada: ogni sera il prestito si rifà, e si contano gli euro"
    for r in giri: C+=C*L*r
    return C
ck(fondo2([.25,-.2]),90); ck(fondo2([.1,.1]),144); ck(fondo2([.05,-.05]*10),90.44); ck(fondo2([.05,-.05]*10,1),97.53); ck(fondo2([.04,.04]),116.64); ck(fondo2([.35,-.2]),102); ck(100*1.35*.8,108); ck(fondo2([-.25,1/3]),83.33); ck(fondo2([.04,-.04]*10),93.78); ck(fondo2([.05,.04],2,500),594)
def giorno(j,L):
    "quanto valgono 100 € la sera del giorno j: un giorno su e uno giù del x%"
    return f"100*(1-({L}*x/100)^2)^{j//2}"+(f"*(1+{L}*x/100)" if j%2 else "")
L('Fo1',7,1,
 stima("Un **fondo** è una cassa comune che compra pezzi di tante aziende. Questo promette ogni giorno il doppio di quello che fa la Borsa. Ci metti 100 €. Lunedì la Borsa sale del 25%. Martedì scende del 20%, e torna dov'era domenica.","Martedì sera, quanto valgono i tuoi 100 €?",0,200,5,90,5,"€",
  "90 €. La Borsa è tornata al punto di partenza, tu no.",esito="Valgono"),
 guarda(fig('linee',x=[-.1,5.2],y=[74,168],s=[["","n",[[0,100],[1,125],[2,100]]],["","c",[[0,100],[1,150],[2,90]]],["","n",[[3,100],[4,110],[5,121]]],["","m",[[3,100],[4,120],[5,144]]]],
   punti=[[1,0,"125"],[1,1,"150 €"],[2,0,"100"],[2,1,"90 €"],[5,2,"121"],[5,3,"144 €"]],xl=[[1,"su e poi giù"],[4,"su e ancora su"]],leg=[['n','la Borsa'],['c','il fondo, se va male'],['m','il fondo, se va bene']]),None,None),
 fai('leva',"Venti giorni di Borsa: uno su e uno giù, sempre della stessa percentuale. Metti 100 € in un fondo normale, che fa come la Borsa. Altri 100 € nel fondo 2×.","Alza il movimento di ogni giorno, finché il fondo 2× ha perso almeno 9 €","-",ob="il fondo 2× ha perso 9 €",obc="100-d",
  leva=dict(nome="Ogni giorno la Borsa si muove del",min=1,max=6,step=1,da=1,u='p',calc=dict(i="100*(1-(x/100)^2)^10",d="100*(1-(2*x/100)^2)^10"),
   val=[["Nel fondo normale","i","e2"],["Nel fondo 2×","d","e2"]],ok="d<=91",a=5,
   fig=fig('linee',x=[0,20],y=[80,115],s=[["","n",[[j,giorno(j,1)] for j in range(21)]],["","c",[[j,giorno(j,2)] for j in range(21)]]],yl=[[100,""]],punti=[[20,1,"{y|e2}"]],xl=[[0,"oggi: 100 €"],[20,"dopo 20 giorni"]],leg=[['n','fondo normale'],['c','fondo 2×']]))),
 domanda("In un anno la Borsa ha fatto +8%. Marco aveva 100 € in un fondo che ogni giorno fa il doppio della Borsa. Dice: «Allora ho guadagnato almeno 16 €». Costi e tasse non li contiamo. Ha ragione?",
  [("Non si può dire, senza i giorni in mezzo",1),("Sì, il doppio di 8 è 16","-"),("No, un fondo così fa sempre meno del doppio","-")],"-","-"),
 nome("Fondo a leva","-",
  [("una salita e una discesa",r"\A{90}=\B{100}\times\C{1{,}50}\times\D{0{,}60}"),("due salite",r"\A{144}=\B{100}\times\C{1{,}20}\times\D{1{,}20}"),("con le lettere",r"\A{V}=\B{C}\times\C{(1+L\,r_1)}\times\D{(1+L\,r_2)}")],
  [("V","quanto hai dopo due giorni"),("C","quanto hai messo: 100 €"),("L","per quanto moltiplica il fondo: qui 2"),("r_1,\\,r_2","quanto fa la Borsa il primo e il secondo giorno: +25% e −20%")],conto="Valgono",
  esame=[("fondo a leva","leveraged fund"),("ricalcolo giornaliero della leva: ogni sera il fondo rimette il doppio","daily reset, daily rebalancing"),("dipendenza dal percorso: conta la strada, non solo l'arrivo","path dependence"),("perdita da oscillazione: quello che costa andare su e giù","volatility drag, volatility decay")],
  regole=dict(anno=2026,x=["I fondi europei per i risparmiatori hanno la sigla **UCITS**. Arrivano al massimo a 2×. I prodotti «3×» che trovi in Borsa sono titoli di debito: presti soldi a una società. Se la società fallisce, puoi perderli anche se avevi ragione sulla Borsa.",
    "Se vendi un fondo in guadagno, sul guadagno paghi il 26%. Se vendi in perdita, puoi togliere quella perdita da guadagni su altre cose, per esempio azioni. Hai tempo fino alla fine del quarto anno dopo. Dai guadagni di un altro fondo non la puoi togliere."],fonti=[TETTO,MINUS])),
 piana=d3("Un fondo fa ogni giorno il doppio della Borsa. Oggi la Borsa perde il 15%. Stamattina nel fondo avevi 200 €. Quanti ne hai stasera?",[("140 €",1),("170 €","-"),("60 €","-")],"-","-"),
 tosta=d3("Un fondo fa ogni giorno il doppio della Borsa, e tu ci hai messo 100 €. Il primo giorno la Borsa perde il 25%. Il secondo risale, fino a tornare dov'era. Quanto hai adesso?",
  [("Circa 83 €",1),("100 €","-"),("75 €","-")],"-","-"),
 fondo=[perche("Perché andare su e giù costa?",["ogni giorno la Borsa fa r, e il fondo fa L volte r","per ora niente costi e niente interessi sul prestito","\\(\\sigma\\) è l'**oscillazione**: di quanto la Borsa si allontana di solito dalla sua media, in un anno. T sono gli anni"],
   [(r"(1+u)(1-u)=1-u^2","la Borsa sale di u e poi scende di u. Le manca u moltiplicato per sé stesso"),
    (r"(1+Lu)(1-Lu)=1-L^2u^2","lo stesso per il fondo. Con L uguale a 2 gli manca quattro volte tanto, non due"),
    (r"\ln(1+Lr)\approx Lr-\tfrac12\,L^2r^2","tanti giorni si moltiplicano. Con i logaritmi, il tasto ln, i prodotti diventano somme. Per movimenti piccoli vale questa approssimazione"),
    (r"\dfrac{V}{C}\approx\Big(\dfrac{I_1}{I_0}\Big)^{L}\,e^{-\frac{L^2-L}{2}\,\sigma^2T}","sommi tutti i giorni. \\(I_0\\) e \\(I_1\\) sono la Borsa all'inizio e alla fine. Il primo pezzo premia chi va sempre dalla stessa parte. Il secondo toglie quello che costa oscillare")],
   "Con L uguale a 2, la frazione nell'esponente fa 1. Mettiamo un'oscillazione del 20% in un anno, normale per le azioni, e la Borsa ferma, a +10% o a +30%.\n#la frazione|(2^2 − 2) ÷ 2|1\n#quello che lascia l'oscillazione|e^(−0,20^2)|0,9608\n#se la Borsa è ferma|0,9608 − 1|−3,92%\n#se fa +10%|1,10^2 × 0,9608 − 1|16,26%\n#il doppio sarebbe|10% × 2|20%\n#se fa +30%|1,30^2 × 0,9608 − 1|62,38%\n#il doppio sarebbe|30% × 2|60%\nCon una salita piccola perde l'oscillazione, con una grande vince la strada dritta.",
   "Se la Borsa salisse ogni giorno della stessa misura, \\(\\sigma\\) sarebbe zero. Resterebbe solo il primo pezzo, e con +10% il fondo farebbe 1,10 × 1,10 − 1 = 21%: più del doppio."),
  quandono("Che cosa cambia nei prodotti veri","Il conto della lezione è pulito. Nei prodotti veri ci sono altre voci.",
   [("Il prestito costa","Mettiamo interessi del 3% l'anno sui 100 € presi a prestito, e un costo annuo dello 0,6% sui tuoi 100.\n#gli interessi|100 × 3%|3 €\n#il costo del fondo|100 × 0,6%|0,60 €\n#in un anno|3 + 0,60|3,60 €\nLi paghi anche se la Borsa sta ferma."),
    ("Il prodotto al ribasso","Con «−1×» guadagni l'1% quando la Borsa perde l'1%. Anche lui riparte ogni sera. Prova con la Borsa a +25% e poi −20%.\n#lunedì|1 − 25%|0,75\n#martedì|1 + 20%|1,20\n#in tutto|0,75 × 1,20 − 1|−10%\nLa Borsa è ferma, e perde anche lui."),
    ("Il prodotto a tre volte","Va a zero con un solo giorno a −33,3%, perché 100% ÷ 3 = 33,3%. Su un'azienda sola succede. Su tutta la Borsa è molto più raro."),
    ("Un giorno solo","Se compri la sera e vendi la sera dopo, il doppio c'è davvero, meno i costi. È il caso per cui questi prodotti sono fatti.")],
   "Di solito il fondo non va in banca a chiedere un prestito. Firma un contratto con una banca, che gli paga il doppio del movimento. I conti sono gli stessi, ma c'è un rischio in più: che la banca non paghi."),
  spiega(("Che cosa promette un fondo 2×?",["il doppio del movimento di un giorno","sia quando la Borsa sale, sia quando scende"]),
   ("Perché su più giorni il doppio non torna?",["ogni sera riparte da una cifra diversa","i risultati dei giorni si moltiplicano, non si sommano"]),
   ("Quando fa meglio del doppio?",["quando la Borsa va quasi sempre dalla stessa parte","anche in discesa: con due giorni a −10% perde il 36%, meno del doppio di 19"]),
   ("La Borsa fa +10% e poi −10%. Quanto resta di 100 € in un fondo normale, in uno 2× e in un prodotto 3×?",r"100\times(1+0{,}10\,L)\times(1-0{,}10\,L)","99, 96 e 91 €",
    "Metti L uguale a 1, a 2 e a 3.\n#fondo normale|100 × (1 + 10%) × (1 − 10%)|99 €\n#2×|100 × (1 + 2 × 10%) × (1 − 2 × 10%)|96 €\n#3×|100 × (1 + 3 × 10%) × (1 − 3 × 10%)|91 €\nLe perdite sono 1, 4 e 9: crescono come L moltiplicato per sé stesso."))],
 adesso="Il doppio vale un giorno alla volta, non per un mese intero.",scena=[['montagneRusse','+25%, poi −20%'],['megafono','fai il doppio!',1]],serve="Ba2.2.1",
 vero="Nell'app della tua banca cerca i fondi con «2×», «leveraged» o «daily» nel nome. Apri il KID, il foglio con rischi e costi, e leggi per quanto tempo consiglia di tenerli. Non serve comprare niente: serve a riconoscerli.",
 fonti=[ZERO,KIDUNO,TETTO,MINUS])
ck(fondo2([-.1,-.1]),64); ck(fondo2([.25,-.2],-1),90); ck(1.1**2*math.exp(-.04)-1,.1626,.00005); ck(1.3**2*math.exp(-.04)-1,.6238,.0001)

# ------------------------------------------------------------------ 2. lo sconto
ck(90*.8,72); ck(18/90,.2); ck(90*.9,81); ck(60*.8,48); ck(60*.9,54); ck((40-34)/40,.15); ck(.9*(.8/.9)-1,-.2); ck((1/.9)**.2-1,.0213,.00005); ck(1-.98**5,.0961,.00005); ck(1.2**(1/3)-1,.0627,.00005)
L('Fo1',7,2,
 scommetti("Un fondo possiede palazzi. Una **quota**, cioè una sua fetta, vale 100 €. In Borsa te la vendono a 90, e tu compri. Dopo un anno ti servono i soldi. Adesso la quota vale 90 €, ma chi compra la vuole pagare il 20% in meno.","Quanto perdi su ogni quota?",
  ["Niente: vale i 90 € che ho pagato","9 €","18 €"],2,"18 €, perché ne incassi 72. Lo sconto che hai avuto comprando, adesso lo devi fare tu a chi compra. E si è allargato.",esito="Perdi"),
 guarda(barre([["Oggi: compri a 90 €",[[90,'a',"paghi 90 €"],[10,'n']],"vale 100 €"],["Va male: vendi a 72 €",[[72,'c',"incassi 72 €"],[18,'n',"sconto"]],"vale 90 €"],["Va bene: aspetti la fine",[[100,'m',"incassi 100 €"]],"vale 100 €"]],max=100,leg=[['a','quello che paghi'],['n','lo sconto']]),None,None),
 fai('indagine',"Vorresti comprare 500 quote del fondo Cortile, inventato. Possiede palazzi, e in Borsa costa meno del suo valore. Chi te lo propone dice: «È in saldo».","Tocca le 4 righe che trasformano il saldo in un avviso","-",
  indizi=dict(titolo="Scheda del fondo Cortile",righe=[
   ["Prezzo in Borsa","64 €",0,"-"],
   ["Valore di una quota","80 €",0,"-"],
   ["Il valore è stato calcolato","sei mesi fa",1,"-"],
   ["Che cosa possiede","uffici e negozi",0,"-"],
   ["Quote scambiate ieri in Borsa","20",1,"-"],
   ["Costo ogni anno","1,5%",0,"-"],
   ["Debiti, ogni 100 € di palazzi","60 €",1,"-"],
   ["Fine del fondo","rimandata 2 volte",1,"-"]])),
 domanda("Hai comprato una quota di un fondo a 45 €, quando ne valeva 50. Oggi ne vale 60, e in Borsa la vendi a 48. Costi e tasse non li contiamo. Com'è andata?",
  [("Guadagni 3 €, ma lo sconto è raddoppiato",1),("Perdi 12 €: vendi sotto il valore","-"),("Guadagni 10 €, quanto è salito il valore","-")],"-","-"),
 nome("Fondo chiuso","-",
  [("lo sconto quando compri",r"\A{10\%}=\dfrac{\B{100}-\C{90}}{\B{100}}"),("quanto incassi quando vendi",r"\C{72}=\B{90}-\B{90}\times\A{20\%}"),("con le lettere",r"\A{s}=\dfrac{\B{V}-\C{P}}{\B{V}}")],
  [("s","lo sconto, in percentuale del valore"),("V","il valore di una quota: quello che c'è nel fondo, meno i debiti, diviso per le quote"),("P","il prezzo di una quota in Borsa")],"Hai pagato 90 € e ne incassi 72: il valore è sceso, e lo sconto si è allargato.",
  esame=[("fondo chiuso","closed-end fund"),("sconto sul valore della quota","discount to net asset value, NAV discount"),("rischio di liquidità: non riuscire a vendere in fretta a un prezzo giusto","liquidity risk"),("catalizzatore: il fatto che può chiudere lo sconto, come la fine del fondo","catalyst")],
  regole=dict(anno=2026,x=["In un fondo chiuso italiano il rimborso arriva alla fine, nei modi scritti nelle sue regole. Se le quote sono in Borsa puoi venderle prima, al prezzo che trovi.",
    "La fine si può spostare. Nel 2017 in Italia c'erano 26 fondi di palazzi venduti ai risparmiatori. Sei avevano allungato la loro durata, con una regola speciale del 2014 e il voto di chi aveva le quote."],fonti=[TUF39,PALAZZI])),
 piana=d3("Una quota di un fondo vale 40 €. In Borsa costa 34 €. Di quanto è lo sconto, in percentuale del valore?",[("15%",1),("17,6%","-"),("6%","-")],"-","-"),
 tosta=d3("Un **ETF** è un fondo che si compra in Borsa come un'azione. Questo ha dentro aziende americane. Il suo valore, 100 €, è di ieri sera. Nella notte arriva una brutta notizia. Stamattina a Milano costa 94 €, e a New York la Borsa è ancora chiusa. Che sconto è?",
  [("Forse nessuno: il valore è vecchio",1),("Il 6%: è un'occasione","-"),("Il 6%, ma domani si chiude da solo","-")],"-","-"),
 fondo=[perche("Quanto rende davvero uno sconto?",["compri con lo sconto \\(s_0\\) e dopo n anni vendi con lo sconto \\(s_1\\)","il valore di una quota passa da \\(V_0\\) a \\(V_1\\)","nel frattempo il fondo non ti paga niente. Costi e tasse non li contiamo"],
   [(r"P_0=V_0\,(1-s_0)\qquad P_1=V_1\,(1-s_1)","il prezzo è il valore meno lo sconto, all'inizio e alla fine"),
    (r"1+R=\dfrac{P_1}{P_0}=\dfrac{V_1}{V_0}\times\dfrac{1-s_1}{1-s_0}","dividi quello che incassi per quello che hai pagato. R è il guadagno in tutto. Il primo pezzo è il valore, il secondo è lo sconto"),
    (r"1+R=\dfrac{1}{1-s_0}","il caso migliore: valore fermo, e fondo che alla fine ti dà tutto. Allora \\(s_1\\) è zero"),
    (r"r=(1+R)^{1/n}-1","r è il guadagno di un anno: quello che, ripetuto n volte, dà R. Più anni aspetti, più è piccolo")],
   "Prima il caso della lezione.\n#il valore|90 ÷ 100|0,90\n#lo sconto|(1 − 20%) ÷ (1 − 10%)|0,8889\n#in tutto|0,90 × 0,8889 − 1|−20%\nAdesso il caso migliore, con lo stesso sconto del 10% all'inizio.\n#in tutto|1 ÷ (1 − 10%) − 1|11,11%\n#ogni anno, se ne aspetti 5|1,1111^(1 ÷ 5) − 1|2,13%\n#ogni anno, se ne aspetti 10|1,1111^(1 ÷ 10) − 1|1,06%\nLo stesso sconto rende la metà, se ci vuole il doppio del tempo.",
   "Se lo sconto alla fine è uguale a quello dell'inizio, il secondo pezzo vale 1. Allora aver comprato a sconto non ti ha dato niente: conta solo il valore."),
  quandono("Uno sconto può essere il prezzo giusto","Prima di chiamarlo affare, chiediti da dove viene.",
   [("Il fondo costa tanto ogni anno","Mettiamo un costo del 2% l'anno, e cinque anni alla fine.\n#ogni anno resta|1 − 2%|0,98\n#dopo cinque anni resta|0,98^5|0,9039\n#se ne va in costi|1 − 0,9039|9,61%\nUno sconto del 10% copre appena i costi che pagherai."),
    ("Il valore è una stima","I palazzi non hanno un prezzo ogni giorno. Il valore lo calcola un esperto, ogni tanto. Se il fondo deve vendere in fretta, può incassare di meno."),
    ("La fine è vicina e c'è una data","Mettiamo che i palazzi siano già venduti, e i soldi già in cassa. Allora lo sconto ha un motivo per chiudersi: la data. La Banca d'Italia ha studiato i fondi di palazzi italiani in Borsa tra il 2003 e il 2008. Lo sconto tendeva a ridursi verso la fine."),
    ("Il fondo è un ETF","Alcune banche possono portare quote al fondo e avere in cambio le azioni che ci sono dentro. Se la quota costa meno, ci guadagnano, e comprando la riavvicinano al valore. Per questo di solito la differenza è piccola. In un fondo chiuso questa porta non c'è.")],
   "Il contrario dello sconto si chiama **premio**. Mettiamo che tu paghi 105 € quello che ne vale 100. Qui premio non vuol dire regalo. Vuol dire che paghi di più."),
  spiega(("Che cos'è lo sconto di un fondo?",["quanto il prezzo in Borsa sta sotto il valore di una quota","in percentuale del valore"]),
   ("Perché può non chiudersi mai?",["il fondo non ricompra le quote, e chi compra decide il prezzo","la fine può essere lontana, o rimandata"]),
   ("Quando può diventare un guadagno?",["quando c'è una data vicina in cui il fondo restituisce i soldi","e quando nel frattempo il valore non scende troppo"]),
   ("Una quota vale 200 €, e la compri con lo sconto del 25%. Dopo tre anni il fondo finisce e ti dà 180 €. Quanto hai guadagnato ogni anno, prima delle tasse?",r"\Big(\dfrac{180}{150}\Big)^{1/3}-1","6,27%",
    "Il valore è sceso, ma lo sconto era più grande.\n#paghi|200 − 200 × 25%|150 €\n#guadagni|180 − 150|30 €\n#in tutto|30 ÷ 150|20%\n#ogni anno|1,20^(1 ÷ 3) − 1|6,27%"))],
 adesso="Prima di comprare a sconto chiedo: come esco, e quando?",scena=[['condominio','vale 100 €'],['targhetta','lo paghi 90 €',1]],serve="Fo1.1.1",
 vero="La prossima volta che leggi «a sconto», cerca tre cose: di che giorno è il valore, quante quote si scambiano ogni giorno, quando finisce il fondo. Se ne manca una, non sai ancora se è un affare.",
 fonti=[PALAZZI,QEF59,TUF39,MINUS])

racconto('Fo1',7,"Al pronto intervento arrivano i prodotti che sembravano semplici. Rally, vestito da pompiere, ne ha comprati due: uno promette il doppio, l'altro è in saldo. Suona la sirena per tutti e due.",
 ["dire quanto puoi perdere con un prodotto 2×","capire perché due giorni non fanno il doppio","leggere uno sconto e chiederti come uscirai"])
