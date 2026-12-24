"""Ba1, capitolo 5, «Debiti e prestiti». Il ponte di rate.
Che cosa invecchia: nella 3 e nella 5 i tassi medi della Banca d'Italia (ogni trimestre), nella 4 le medie dei mutui (fine ottobre 2026), nella 2 e nella 5 le regole sul credito ai consumatori (in vigore dal 2026)."""
from scrivi import *
MUTUO=("Banca d'Italia, «Il mutuo per la casa in parole semplici», febbraio 2026","https://bancafucino.it/sites/default/files/2026-09/Guida-Il-Mutuo-per-la-casa_Mod_Feb_2026.pdf")
TASSI=("Banca d'Italia, tassi medi per il quarto trimestre 2026, 30 settembre 2026","https://www.bancaditalia.it/media/comunicati/documenti/2026-02/cs-rilevazione-trim-antiusura-30.09.2026.pdf")
CREDITO=("Decreto legislativo 212 del 31 dicembre 2025 sul credito ai consumatori, su Normattiva","https://www.normattiva.it/eli/id/2026/01/09/26G00009/CONSOLIDATED")
an=lambda i:(1+i)**12-1
def card(D,i,R):
    "vive il debito mese per mese: quante rate, quanti interessi, quanto si deve dopo ogni rata"
    d=D;t=0;H=[D]
    while d>1e-9 and len(H)<999: x=d*(1+i);q=min(R,x);t+=q;d=x-q;H.append(d)
    return len(H)-1,t-D,H

# ------------------------------------------------------------------ 1. metà delle rate non è metà del debito
I4=.04/12; R20=rata(100000,I4,240); ck(R20,605.98); ck(residuo(100000,I4,240,120),59852.78); ck(100000*I4,333.33); ck(R20-100000*I4,272.65); ck(residuo(100000,I4,240,143),50153,.5); ck(residuo(100000,I4,240,144),49714,.5)
d=100000.
for k in range(144): d=d*(1+I4)-R20   # la seconda strada: rata per rata
ck(d,49714.22); ck(residuo(100000,.08/12,240,120),68941,.5); ck(100000/240+100000*I4,750); ck(90000*.03/12,225); ck(210*1.1-121,110); ck(110*1.1-121,0)
R5=rata(120000,.05/12,300); ck(R5,701.51); ck(residuo(120000,.05/12,300,132),84634.19); ck(residuo(120000,.05/12,300,144),80350.52)
def extra(C,i,n,m,X):
    "interessi risparmiati con un versamento X dopo m rate, se la rata resta uguale"
    R=rata(C,i,n); a,b,_=card(residuo(C,i,n,m)-X,i,R); return R*(n-m)-(residuo(C,i,n,m)-X+b)-X
ck(extra(160000,.0025,300,24,6000),5737,1); ck(extra(160000,.0025,300,240,6000),899,1)
ck(rata(80000,.0025,120),772.49); ck(rata(80000,.0025,240),443.68); ck(443.68*240-772.49*120,13784.4)
L('Ba1',5,1,
 stima("Un mutuo, cioè un prestito per comprare casa, da 100.000 €. Costa il 4% l'anno, un tasso che non cambia mai. Dura 20 anni: 240 rate tutte uguali, da 605,98 € al mese.","Dopo quanti anni avrai restituito metà dei 100.000 €?",1,20,1,12,1,"anni",
  "Dodici anni, non dieci. Le prime rate restituiscono poco debito, perché dentro ci sono tanti interessi.",esito="Ne servono"),
 guarda(fig('colonne',n=["1","20"],s=[["","m","100000-residuo(100000,0.04/12,240,12*t)"],["","c","residuo(100000,0.04/12,240,12*t)"]],linea=["50000","metà"],xl=[["1","1°"],["12","12° anno"],["20","20°"]],leg=[['m','già restituito'],['c','devi ancora']]),None,None),
 fai('leva',"","","-",
  leva=dict(nome="Anno del mutuo",min=1,max=25,step=1,da=1,u='n0',calc=dict(a="residuo(120000,0.05/12,300,12*(x-1))",b="residuo(120000,0.05/12,300,12*x)",q="a-b",i="12*rata(120000,0.05/12,300)-q"),
   val=[["Interessi","i","e0"],["Debito restituito","q","e0"]],ok="q>i & x==12",a=12,fig=fig('colonne',n=["1","25"],fino="x",s=[["","m","residuo(120000,0.05/12,300,12*(t-1))-residuo(120000,0.05/12,300,12*t)"],["","c","12*rata(120000,0.05/12,300)-residuo(120000,0.05/12,300,12*(t-1))+residuo(120000,0.05/12,300,12*t)"]],xl=[["1","1°"],["12","12° anno"],["25","25°"]],leg=[['c','interessi'],['m','debito restituito']]))),
 domanda("Anna e Bea hanno lo stesso mutuo: 160.000 € al 3% in 25 anni. Tutte e due versano 6.000 € in più, una volta sola. Anna all'inizio del 3° anno, Bea all'inizio del 21°. La rata resta uguale, e il mutuo finisce prima. Chi risparmia più interessi?",
  [("Anna, molto di più",1),("Bea, perché alla fine il debito è piccolo","-"),("Uguale: sono sempre 6.000 €","-")],"-","-"),
 nome("Piano di ammortamento","-",
  [("la prima rata",r"\A{605{,}98}=\B{333{,}33}+\C{272{,}65}"),("dopo dieci anni",r"\A{605{,}98}=\B{199{,}50}+\C{406{,}48}"),("con le lettere",r"\A{R}=\B{i\,D}+\C{K}")],
  [("R","la rata, sempre uguale"),(r"i\,D","gli interessi del mese"),("K","il capitale: quanto scende il debito"),("i","il tasso di un mese: quello dell'anno diviso 12"),("D","quanto devi ancora prima di pagare la rata")],conto="Ne servono",
  esame=[("piano di ammortamento","amortization schedule"),("quota interessi e quota capitale","interest portion and principal portion"),("debito residuo: quanto devi ancora","outstanding balance"),("ammortamento francese: la rata è sempre uguale","level-payment loan")],
  regole=dict(anno=2026,x=["Un mutuo preso per comprare o ristrutturare la casa si può restituire prima, tutto o in parte, senza penali. Per quelli firmati prima di aprile 2007 può esserci una penale, con un limite massimo: controlla il contratto."],fonti=[MUTUO,("Facile.it, l'estinzione anticipata del mutuo","https://www.facile.it/mutui/guida/estinzione-anticipata-mutuo-parziale-e-completa.html")])),
 piana=d3("Devi ancora 72.000 € al 5% l'anno. Quanti interessi ci sono nella rata del mese prossimo?",[("300 €",1),("3.600 €","-"),("Nessuno, li hai già pagati","-")],"-"),
 tosta=d3("Chiedi 80.000 € al 3%. In 10 anni la rata è di 772,49 €, in 20 anni scende a 443,68 €. Se scegli 20 anni, quanti interessi paghi in più, in tutto?",[("Circa 13.800 €",1),("Niente: il tasso è lo stesso","-"),("Circa 2.400 €: il 3% di 80.000","-")],"-","-"),
 fondo=[perche("Da dove viene la rata?",["il tasso di un mese, i, non cambia","le n rate sono tutte uguali, una alla fine di ogni mese"],
   [(r"C=\dfrac{R}{1+i}+\dfrac{R}{(1+i)^2}+\dots+\dfrac{R}{(1+i)^n}","il prestito C vale quanto tutte le rate, viste da oggi: ognuna si divide per 1 + i, una volta per ogni mese di attesa"),(r"(1+i)\,C=R+\dfrac{R}{1+i}+\dots+\dfrac{R}{(1+i)^{n-1}}","moltiplichi tutto per 1 + i: ogni pezzo scala di un posto"),
    (r"i\,C=R-\dfrac{R}{(1+i)^n}","togli la prima riga dalla seconda: in mezzo si cancella tutto, restano il primo pezzo e l'ultimo"),(r"R=\dfrac{i\,C}{1-(1+i)^{-n}}","raccogli R e dividi")],
   "Il mutuo della lezione: 100.000 € al 4%, 240 rate.\n#sopra: gli interessi del primo mese|100.000 × 4% ÷ 12|333,33 €\n#sotto la frazione|1 − (1 + 4% ÷ 12)^(−240)|0,550073\n#la rata|333,33 ÷ 0,550073|605,97 €\nUn centesimo di differenza, per gli arrotondamenti: la rata esatta è 605,98 €.",
   "Se le rate fossero infinite, sotto la frazione resterebbe 1. La rata sarebbe solo gli interessi, per sempre.",
   "E il debito a metà delle rate? Chiama q quanto diventa 1 € in quel tempo. Senza rate, il prestito C diventerebbe C per q. Le rate già pagate, cresciute anche loro, ne tolgono una parte:\n\\(Cq-\\dfrac{C\\,q^2}{q+1}=\\dfrac{C\\,q}{q+1}\\)\nDevi ancora il prestito, per q, diviso q più 1. Nella spiegazione veniva 59.850 €, per gli arrotondamenti.\n#q, dopo dieci anni|(1 + 4% ÷ 12)^(10 × 12)|1,490833\n#devi ancora|100.000 × 1,490833 ÷ (1,490833 + 1)|59.853 €"),
  quandono("Quando a metà strada sei davvero a metà","Sempre 100.000 € in 20 anni. Quanto devi ancora dopo dieci?",
   [("Tasso zero","ogni rata è tutta debito, quindi metà delle rate è metà del prestito\n#una rata|100.000 ÷ 240|416,67 €\n#devi ancora|100.000 − 416,67 × 10 × 12|50.000 €"),("Al 4%, rata uguale","è la lezione: quasi 60.000 €"),("All'8%, rata uguale","più il tasso è alto, più il debito scende tardi. Chiama q quanto diventa 1 € in dieci anni, come sopra\n#q, dopo dieci anni|(1 + 8% ÷ 12)^(10 × 12)|2,21964\n#devi ancora|100.000 × 2,21964 ÷ (2,21964 + 1)|68.941 €"),("Al 4%, stesso pezzo di debito ogni mese","il debito scende dritto, e dopo dieci anni ne devi metà. Ma la prima rata è più alta\n#il pezzo di debito|100.000 ÷ 240|416,67 €\n#la prima rata|416,67 + 333,33|750 €")],
   "L'ultimo caso si chiama ammortamento **italiano**. In tutto paghi meno interessi, perché il debito scende prima. Però le rate più pesanti arrivano all'inizio."),
  spiega(("Che cosa c'è dentro una rata?",["gli interessi sul debito che resta","il capitale, cioè il debito che restituisci"]),
   ("Perché all'inizio il debito scende piano?",["gli interessi si calcolano su un debito ancora grande","della rata resta poco per il capitale"]),
   ("Quando a metà rate hai restituito metà?",["a tasso zero","quando ogni mese restituisci lo stesso pezzo di debito"]),
   ("Devi 90.000 € al 3% l'anno e la rata è di 500 €. Di quanto scende il debito con la prossima rata?",r"500-90.000\times\dfrac{0{,}03}{12}","275 €","Prima gli interessi del mese, poi il debito.\n#gli interessi|90.000 × 3% ÷ 12|225 €\n#il resto toglie debito|500 − 225|275 €"))],
 adesso="All'inizio pago soprattutto interessi, alla fine soprattutto debito.",scena=[['calendario','20 anni di rate'],['bilancia','a metà quando?',1]],
 fonti=[MUTUO],
 vero="Se in casa c'è un mutuo, chiedi il piano di ammortamento: è la tabella con tutte le rate. Trova la prima riga in cui il capitale supera gli interessi. Se il tasso è basso può essere già la prima.")

# ------------------------------------------------------------------ 2. tasso zero, costo vero
i0=tir([(0,940)]+[(t,-100) for t in range(1,11)]); ck(i0*100,1.1411,.0001); ck(an(i0),.1459,.0001); ck(60/940*12/5.5,.1393,.0001); ck(1.01**12-1,.1268,.0001)
# credito finalizzato, fine 2026: soglia di usura 18,125%. Tutti i TAEG degli esempi stanno sotto
iL=tir([(0,872)]+[(t,-151.5) for t in range(1,7)]); ck(iL*100,1.2004,.0001); ck(an(iL),.1539,.0001); ck(an(tir([(0,485)]+[(t,-100) for t in range(1,6)])),.13,.0001); ck(1.013**12-1,.1677,.0001)
ck(an(tir([(0,1410)]+[(t,-100) for t in range(1,16)])),.0982,.0001); ck(rata(1500,.005,15),104.05); ck(an(.005),.0617,.0001)
ck(an(tir([(0,1152)]+[(t,-200) for t in range(1,7)])),.151,.0001); ck(an(tir([(0,1152)]+[(t,-100) for t in range(1,13)])),.0788,.0001)
ck((1000/940)**12-1,1.101,.001); ck(40/760*24/9,.1404,.0001); iF=tir([(0,760)]+[(t,-100) for t in range(1,9)]); ck(iF*100,1.15414,.0001); ck(an(iF),.1476,.0001)
L('Ba1',5,2,
 stima("Compri un telefono da 1.000 € a «tasso zero»: dieci rate da 100 €, la prima tra un mese. Alla firma però paghi 60 € di spese.","Se quei 60 € fossero interessi, che tasso sarebbe, in un anno?",0,30,.2,14.6,2,"%",
  "Sembrano il 6%. Ma i soldi non li tieni un anno: ogni mese ne restituisci 100 €. Così lo stesso costo cade su pochi mesi.",esito="Sarebbe circa"),
 guarda(fig('colonne',n=["1","12"],s=[["","m","se(t<=10,940*1.011411^(t-1)-100*(1.011411^(t-1)-1)/0.011411,0)"],["","n","940-se(t<=10,940*1.011411^(t-1)-100*(1.011411^(t-1)-1)/0.011411,0)"]],xl=[["1","1° mese"],["10","10°"],["12","12°"]],leg=[['m','li hai ancora tu'],['n','già restituiti']]),None,None),
 fai('indagine',"","","-",
  indizi=dict(titolo="Lavatrice, sei rate da 150 €",righe=[
   ["TAN","0%",0,"-"],
   ["Spese di istruttoria","12 €",1,"-"],
   ["Incasso di ogni rata","1,50 €",1,"-"],
   ["Assicurazione facoltativa","4 € al mese",0,"-"],
   ["Bollo sul contratto","16 €",1,"-"],
   ["Interessi se paghi in ritardo","10%",0,"-"],
   ["Prezzo della lavatrice","900 €",0,"-"]])),
 domanda("Due offerte per lo stesso computer da 1.500 €, in 15 rate mensili. La prima: rate da 100 €, più 90 € di spese alla firma. TAN 0%, TAEG 9,8%. La seconda: rate da 104,05 € e nessuna spesa. TAN 6%, TAEG 6,2%. Quale costa meno?",
  [("La seconda",1),("La prima: ha il TAN a zero","-"),("La prima: 0 + 9,8 è meno di 6 + 6,2","-")],"-","-"),
 nome("TAEG","-",
  [("il telefono",r"\A{14{,}6\%}=(1+\B{0{,}011411})^{12}-1"),("con le lettere",r"\A{t}=(1+\B{i})^{12}-1")],
  [("t","il TAEG, cioè il costo di un anno"),("i","il tasso di un mese, qui 1,1411%: porta a zero il debito dopo l'ultima rata, contando anche le spese"),("12","i mesi di un anno")],"Tasso zero, con 60 € di spese: 14,6% l'anno.",
  esame=[("TAN, tasso annuo nominale","nominal annual rate"),("TAEG, tasso annuo effettivo globale","annual percentage rate of charge, APRC"),("costo totale del credito: interessi più spese","total cost of credit"),("tasso interno di rendimento: il tasso che mette in pari entrate e uscite","internal rate of return, IRR")],
  regole=dict(anno=2026,x=["Se la pubblicità di un prestito scrive un tasso, una rata o un altro costo, deve dare anche il TAEG. E niente nell'annuncio può essere più in vista del TAEG.","Un decreto del 31 dicembre 2025 estende queste regole a molti pagamenti «compra ora, paga dopo». Il termine per adeguarsi era il 20 novembre 2026. Ma se le istruzioni della Banca d'Italia arrivano dopo, il termine diventa novanta giorni da quando entrano in vigore."],fonti=[("Testo unico bancario, articolo 123, con commento","https://leggeinchiaro.it/articolo-123-del-tub/"),("Decreto CICR del 9 luglio 2026 sulla pubblicità dei prestiti","https://www.dirittodelrisparmio.it/wp-content/uploads/2026/08/CICR_decreto9luglio2026.pdf"),CREDITO,("Diritto Bancario, sul termine per adeguarsi alle nuove regole","https://www.dirittobancario.it/art/sul-termine-per-ladeguamento-alla-ccd2/")])),
 piana=d3("Ti prestano 500 €. Ne restituisci 500 in cinque rate, più 15 € di spese. È gratis?",[("No, costa 15 €",1),("Sì, il tasso è zero","-"),("No, costa il 15%","-")],"-"),
 tosta=d3("Un divano da 1.200 € a tasso zero, con 48 € di spese alla firma. In 6 rate da 200 € il TAEG è il 15,1%. Che cosa succede se le rate diventano 12, da 100 €?",[("Scende al 7,9%, circa la metà",1),("Resta uguale: le spese sono le stesse","-"),("Sale: paghi per più mesi","-")],"-","-"),
 fondo=[perche("Perché una spesa fissa pesa di più su un prestito corto?",["il prestito è C, e le spese F si pagano all'inizio","n rate uguali, una al mese","il risultato è a occhio, non esatto"],
   [(r"\dfrac{F}{C-F}","il costo, diviso i soldi che ricevi davvero"),(r"\bar m=\dfrac{1+2+\dots+n}{n}=\dfrac{n+1}{2}","in media ogni euro lo tieni per questo numero di mesi: la prima rata un mese, l'ultima n mesi"),(r"t\approx\dfrac{F}{C-F}\cdot\dfrac{12}{\bar m}","quante volte quel periodo ci sta in un anno: moltiplichi per 12 diviso i mesi"),(r"t\approx\dfrac{F}{C-F}\cdot\dfrac{24}{n+1}","metti la seconda riga nella terza: con più rate dividi per un numero più grande, e il tasso scende")],
   "Il telefono: F = 60, C = 1.000, n = 10.\n#il costo su quello che ricevi|60 ÷ (1.000 − 60)|0,0638\n#a occhio, in un anno|0,0638 × 24 ÷ (10 + 1)|13,9%\n#il conto esatto|1,011411^12 − 1|14,6%",
   "Una rata sola, dopo un mese: ricevi 940 € e ne restituisci 1.000.\n#per un mese|1.000 ÷ 940|1,06383\n#in un anno|1,06383^12 − 1|110%\nÈ un caso limite, per capire: la legge vieta tassi così alti."),
  quandono("Quando lo zero è vero","Lo stesso telefono da 1.000 €, senza nessuna riga di spese.",
   [("Dieci rate da 100 €, e in contanti costa uguale","il tasso è davvero zero"),("Dieci rate da 100 €, ma in contanti costa 940 €","il costo è lo sconto che perdi, e il tasso è come nella lezione: 14,6%\n#lo sconto che perdi|1.000 − 940|60 €"),("Il negozio aspetta 30 giorni, gratis","il tasso è zero. Se il tempo te lo dà il negozio da solo, senza una finanziaria, per le nuove regole sul credito non è nemmeno un prestito: vale fino a 50 giorni, 14 per i grandi siti online")],
   "Prima di firmare un tasso zero chiedi il prezzo in contanti. Se è più basso, la differenza è il costo del prestito."),
  spiega(("Che differenza c'è tra TAN e TAEG?",["il TAN guarda solo gli interessi sulle rate","il TAEG conta anche tutte le spese obbligatorie"]),
   ("Perché 60 € su 1.000 fanno il 14,6% e non il 6%?",["i soldi li restituisci un po' ogni mese","in media li tieni meno di mezzo anno"]),
   ("Quando un tasso zero è davvero gratis?",["quando non ci sono spese","quando in contanti il prezzo è lo stesso"]),
   ("Un frigo da 800 € in 8 rate da 100 €, con 40 € di spese. A occhio, quanto fa in un anno?",r"\dfrac{40}{760}\cdot\dfrac{24}{9}","Circa il 14%","Dividi il costo per quello che ricevi, poi portalo a un anno.\n#quello che ricevi|800 − 40|760 €\n#il costo su quello che ricevi|40 ÷ 760|0,0526\n#a occhio, in un anno|0,0526 × 24 ÷ (8 + 1)|14%\nIl conto esatto si fa per tentativi. Provando con l'1,154% al mese, il debito finisce all'ottava rata.\n#il TAEG|1,01154^12 − 1|14,8%"))],
 adesso="Tasso zero non vuol dire gratis: guardo il TAEG.",scena=[['telefono','10 rate da 100 €'],['zero','il tasso',1]],
 fonti=[("Diritto Bancario, che cosa entra nel TAEG","https://www.dirittobancario.it/art/sulla-composizione-del-taeg/"),("Testo unico bancario, articolo 122, i prestiti esclusi","https://brocardi.it/testo-unico-bancario/titolo-vi/capo-ii/art122.html"),CREDITO],
 vero="Trova una pubblicità con scritto «tasso zero». Cerca il TAEG: se c'è una rata o un tasso, per legge deve esserci anche lui.")

# ------------------------------------------------------------------ 3. la rata che non finisce mai
n,t,H=card(2000,.015,50); ck(n,62); ck(t,1077.25); ck(H[40],914.64); ck(H[61],26.84); ck(H[20],1537.53); ck(H[60],75.71); ck(2000*.015,30); ck(1.015**12-1,.1956,.0001)
n,t,_=card(1600,.015,48); ck(n,47); ck(t,634.75); n,t,_=card(1600,.015,32); ck(n,94); ck(t,1379.58)
n,t,_=card(5000,.018,120); ck(n,78); n,t,_=card(5000,.009,120); ck(n,53); ck(math.log(2.5)/math.log(1.015),61.54); ck(4000*1.01**60-40*(1.01**60-1)/.01,4000)
L('Ba1',5,3,
 scommetti("Devi 2.000 € su una carta che costa l'1,5% al mese. Smetti di usarla, e paghi 50 € al mese.","Dopo quanti mesi hai finito?",["40","50","62"],2,
  "2.000 diviso 50 fa 40. Ma ogni mese una parte dei 50 € va in interessi, quindi ne servono altri 22.",esito="Ne servono"),
 guarda(barre([["1ª rata",[[30,'c','interessi'],[20,'m','debito']],"50 €"],["21ª rata",[[23.06,'c','interessi'],[26.94,'m','debito']],"50 €"],["41ª rata",[[13.72,'c','inter.'],[36.28,'m','debito']],"50 €"],["61ª rata",[[1.14,'c'],[48.86,'m','debito']],"50 €"]],leg=[['c','vanno in interessi'],['m','fanno scendere il debito']]),None,None),
 fai('leva',"","","-",
  leva=dict(nome="Rata al mese",min=20,max=150,step=5,da=100,u='e0',calc=dict(r="x",d="max(0,4000*1.01^60-x*(1.01^60-1)/0.01)",p="60*x"),
   val=[["Interessi, 1° mese","40","e0"],["Paghi al massimo","p","e0"],["Devi ancora","d","e0"]],ok="x==40",a=40,
   fig=fig('linee',x=[0,60],s=[["","c","max(0,4000*1.01^x-r*(1.01^x-1)/0.01)"]],y=[0,6000],yl=[["4000","4.000 €"]],xl=[["0","oggi"],["60","5 anni"]]))),
 domanda("Devi 1.600 € su una carta all'1,5% al mese. Il servizio clienti ti propone di scendere da 48 a 32 € al mese, «per respirare». Che cosa succede agli interessi che pagherai in tutto?",
  [("Più che raddoppiano",1),("Restano uguali: il debito è lo stesso","-"),("Scendono: pago 16 € in meno al mese","-")],"-","-"),
 nome("Rata minima utile","-",
  [("la soglia della carta",r"\A{30}=\B{2.000}\times\C{1{,}5\%}"),("con le lettere",r"\A{R}>\B{D}\cdot\C{i}")],
  [("R","la rata: deve essere più alta della soglia"),("D","quanto devi"),("i","il tasso di un mese")],"Con 50 € al mese finisci in 62 mesi. Con 30 € non finisci mai.",
  esame=[("credito revolving, o rotativo","revolving credit"),("pagamento minimo","minimum payment"),("ammortamento negativo: la rata non copre gli interessi, e il debito cresce","negative amortization"),("numero di rate, o durata","number of payments, term")],
  regole=dict(anno=2026,x=["Da ottobre a dicembre 2026 il costo medio di queste carte è il 16,50% l'anno, spese comprese. Sopra il 24,50% il tasso è **usurario**: la legge lo vieta."],fonti=[TASSI])),
 piana=d3("Devi 1.000 € su una carta all'1,5% al mese, e paghi 15 € al mese. Quanto devi dopo un anno?",[("Ancora 1.000 €",1),("820 €","-"),("1.180 €","-")],"-"),
 tosta=d3("Devi 5.000 € su una carta all'1,8% al mese e paghi 120 € al mese. Finisci in 78 rate. Un prestito ti dà 5.000 € allo 0,9% al mese, senza spese e con la stessa rata. Se lo usi per chiudere la carta, quanto prima finisci?",[("Circa 25 mesi prima",1),("Niente: la rata è uguale","-"),("39 mesi prima: il tasso è la metà","-")],"-","-"),
 fondo=[perche("Quanti mesi servono?",["il tasso di un mese, i, e la rata R non cambiano","sulla carta non compri più niente"],
   [(r"D_{t+1}=(1+i)\,D_t-R","ogni mese il debito cresce degli interessi e cala della rata"),(r"(1+i)^n D-R\,\dfrac{(1+i)^n-1}{i}=0","lo ripeti n volte, e chiedi che alla fine sia zero"),(r"(1+i)^n=\dfrac{R}{R-i\,D}","porti a sinistra tutto quello che contiene n"),(r"n=\dfrac{\ln\frac{R}{R-iD}}{\ln(1+i)}","il **logaritmo**, ln, trova l'esponente: quante volte moltiplicare per 1 + i per arrivare a quel numero")],
   "La carta della lezione: D = 2.000, i = 1,5%, R = 50.\n#dentro il logaritmo|50 ÷ (50 − 2.000 × 1,5%)|2,5\n#il numero di mesi|ln(2,5) ÷ ln(1,015)|61,54\nServono 61 rate intere e un'ultima più piccola. Con la seconda riga trovi il debito in ogni momento:\n#dopo 40 rate|2.000 × 1,015^40 − 50 × (1,015^40 − 1) ÷ 0,015|914,64 €\n#dopo 61 rate|2.000 × 1,015^61 − 50 × (1,015^61 − 1) ÷ 0,015|26,84 €",
   "Se R scende verso iD, dividi per un numero vicino a zero: i mesi crescono senza fine. Se R è uguale a iD o più bassa, n non esiste."),
  quandono("Quando non c'è fretta di chiudere","Hai 1.000 € in più. Li usi per il debito o li tieni?",
   [("Carta all'1,5% al mese","chiudi il debito. Se hai 1.000 € da usare, ecco quanti interessi eviti\n#in un anno|1.000 × 1,015^12 − 1.000|195,62 €"),("Mutuo al 3%, conto deposito al 2%","chiudere un pezzo di mutuo dà un po' di più. Se hai 1.000 € da usare, in un anno\n#risparmi sul mutuo|1.000 × 3%|30 €\n#avresti sul conto, prima delle tasse|1.000 × 2%|20 €"),("Rate a tasso zero, senza spese","tienili: restituire prima non fa risparmiare niente"),("Nessun soldo per gli imprevisti","tieni prima quelli: se no, al primo guasto devi usare di nuovo la carta")],
   "Restituire un debito rende quanto il suo tasso, ed è sicuro. Per questo prima si guarda il debito più caro."),
  spiega(("Qual è la rata sotto cui un debito cresce?",["gli interessi del mese","cioè quanto devi, per il tasso del mese"]),
   ("Perché abbassare la rata allunga così tanto il debito?",["gli interessi si prendono la loro parte per primi","al debito va solo quello che avanza"]),
   ("Quando una rata bassa non è un problema?",["quando il tasso è zero e non ci sono spese","quando è comunque ben sopra gli interessi"]),
   ("Devi 1.200 € all'1,5% al mese. Sotto quale rata il debito cresce?",r"1.200\times0{,}015","18 €","Sono gli interessi del primo mese.\n#la soglia|1.200 × 1,5%|18 €\n#con 25 € al mese, al debito vanno|25 − 18|7 €"))],
 adesso="Se la rata copre solo gli interessi, il debito non finisce.",scena=[['carta','2.000 €'],['calendario','50 € al mese',1]],serve="Ba1.5.1",
 fonti=[TASSI,("Nexi, copia della stessa tabella","https://www.nexi.it/content/dam/nexinew/download/trasparenza/privati-aziende/tassi-usura/cs-ril-trim-antiusura-30092026.pdf")],
 vero="Se usi una carta a rate, moltiplica il debito per il tasso del mese. Poi confronta il risultato con la rata che paghi.")

# ------------------------------------------------------------------ 4. fisso o variabile
q=lambda r,C=150000,n=300:rata(C,r/1200,n)
ck(q(3),711.32); ck(q(5),876.89); ck(q(5)-q(3),165.57); ck(q(3.6),759); ck(q(2),635.78); ck(711.32-375,336.32); ck(876.89-625,251.89)
ck(q(3,120000,240),665.52); ck(q(5,120000,240),791.95); ck(q(3.6,120000,240),702.13); ck(q(3.6,120000,120),1192.26); ck(1950-1180,770)
ck(q(3,200000,240),1109.2); ck(q(5,200000,240),1319.91); ck(q(3.6,200000,240),1170.22); ck(residuo(150000,.0025,300,120),103002.59); ck(rata(103002.59,.05/12,180),814.54); ck(math.sqrt(1.03*1.04)-1,.035,.0001)
L('Ba1',5,4,
 stima("Un mutuo da 150.000 € in 25 anni, a tasso variabile. Oggi il tasso è al 3% e la rata è di 711 €. Subito dopo la firma il tasso sale al 5%.","Quanti euro in più paghi ogni mese?",0,400,2,166,25,"€",
  "La rata passa da 711 a 877 €. Se in famiglia ogni mese ne avanzavano 150, adesso non bastano.",esito="Circa"),
 guarda(fig('linee',x=[1,7],s=[["","c","rata(150000,x/1200,300)"],["","m",[[1,759],[7,759]]]],y=[500,1100],punti=[["3",0,"711 €"],["5",0,"877 €"],["7",1,"759 €"]],xl=[["1","tasso 1%"],["3","3%"],["5","5%"],["7","7%"]],leg=[['c','rata del variabile'],['m','rata del fisso']]),None,None),
 fai('scelta',"","","-",
  scelte=dict(opz=[["Variabile, in 20 anni","oggi 666 € al mese, ma può salire","Oggi avanzano più di 100 € al mese. Ma con il tasso al 5% la rata diventa 792 €, e i Rossi ne hanno 770.\n#ogni mese|770 − 792|−22 €\nPossono coprirli con i risparmi, finché durano. E il tasso può salire ancora.",0],
    ["Fisso, in 20 anni","702 € al mese, fino alla fine","Resta un margine, qualunque cosa facciano i tassi.\n#ogni mese avanzano|770 − 702|68 €\nIn cambio pagano di più del variabile di oggi.\n#in più al mese|702 − 666|36 €",1],
    ["Fisso, in 10 anni","1.192 € al mese, finisci prima","In tutto pagherebbero meno interessi. Ma la rata è più alta di quello che hanno, già dal primo mese.\n#ogni mese|770 − 1.192|−422 €",0]],
   difendi=d3("Rally ti chiede: «Ma il variabile oggi costa meno. Perché no?» Che cosa gli rispondi?",[("Se il tasso sale, i Rossi non arrivano a pagarlo",1),("I tassi saliranno di sicuro","Nessuno lo sa. Quello che si può sapere è che cosa succede ai Rossi se salgono."),("Alla fine il fisso costa sempre meno","A volte sì e a volte no: dipende da che cosa faranno i tassi. Si scopre solo dopo.")],"La domanda giusta è quanto aumento riesci a pagare, non che cosa faranno i tassi."))),
 domanda("Giulia guadagna 4.000 € al mese, ne spende 1.600 e ne ha 70.000 da parte. Il suo mutuo variabile oggi costa 1.109 € al mese. Con il tasso due punti più in alto costerebbe 1.320 €. Il fisso costerebbe 1.170 €. Lei vuole solo evitare di restare senza soldi a fine mese. Le serve il fisso?",
  [("No: anche con la rata più alta le avanza molto",1),("Sì: il fisso è sempre la scelta più sicura","-"),("Sì: con 1.320 € al mese non ce la farebbe","-")],"-","-"),
 nome("Premio per il rischio","-",
  [("nella lezione",r"\A{3{,}6\%}=\B{3\%}+\C{0{,}6\%}"),("con le lettere",r"\A{f}=\B{v}+\C{a}")],
  [("f","il tasso fisso"),("v","il variabile di oggi"),("a","la differenza: quello che il mercato si aspetta per i prossimi anni, più il premio per il rischio")],"Se il tasso sale al 5% sono circa 166 € in più al mese. Con il fisso la rata non cambia.",
  esame=[("mutuo a tasso fisso","fixed-rate mortgage"),("mutuo a tasso variabile","adjustable-rate mortgage, variable-rate mortgage"),("rischio di tasso: che i tassi cambino","interest rate risk"),("premio per il rischio","risk premium"),("variabile con un tetto","capped rate, cap")],
  regole=dict(anno=2026,x=["Se cambi idea, puoi spostare il mutuo in un'altra banca senza spese: si chiama **surroga**. Puoi passare anche da variabile a fisso, ma al tasso di quel giorno."],fonti=[MUTUO])),
 piana=d3("Hai un mutuo variabile. Dopo la rata di 700 € ti restano 100 € al mese. Se i tassi salgono, la rata sale di 150 €. Che cosa succede?",[("Ogni mese mancano 50 €",1),("Niente: la rata è sempre la stessa","-"),("Ogni mese ne avanzano 50","-")],"-"),
 tosta=d3("A ottobre 2024, nelle offerte online, un mutuo fisso costava in media il 2,78% e uno variabile il 4,31%. Come può il fisso costare meno?",[("Ci si aspettavano tassi più bassi",1),("Le banche regalavano la sicurezza","-"),("Era per forza un errore dei dati","-")],"-","-"),
 fondo=[perche("Il fisso contiene già le attese",["due anni soltanto, e un euro solo da restituire alla fine","\\(v_1\\) è il tasso variabile di quest'anno, \\(v_2^{e}\\) quello che ci si aspetta per il prossimo","la banca vuole incassare uguale, in media, con le due formule"],
   [(r"(1+v_1)(1+v_2)","con il variabile paghi il tasso di quest'anno, poi quello del prossimo, che oggi nessuno conosce"),(r"(1+f)^2=(1+v_1)(1+v_2^{e})","la banca cerca il fisso che le rende uguale, usando il tasso che si aspetta"),(r"f\approx\dfrac{v_1+v_2^{e}}{2}","se i tassi sono piccoli, il fisso è circa la media dei due"),(r"f\approx\dfrac{v_1+v_2^{e}}{2}+p","più un premio p, perché adesso il rischio di sbagliare è suo")],
   "Immagina il 3% oggi e il 4% atteso per il prossimo anno.\n#il variabile, in due anni|1,03 × 1,04|1,0712\n#il fisso che rende uguale|1,0712^(1 ÷ 2) − 1|3,5%\n#la media dei due tassi|(3% + 4%) ÷ 2|3,5%\nA questo 3,5% la banca aggiunge il premio.",
   "Se ci si aspettano tassi fermi, la media è il variabile di oggi. Allora la differenza tra fisso e variabile è tutta premio."),
  quandono("Quando il variabile si regge meglio","Lo stesso mutuo, in situazioni diverse.",
   [("Il tasso sale dopo dieci anni","l'aumento pesa meno, perché il debito è più piccolo. Prima trovi quanto devi ancora, come nella prima lezione\n#i mesi passati|10 × 12|120\n#il pezzo di debito|336,32 × (1 + 3% ÷ 12)^120|453,81 €\n#gli interessi del mese|711,32 − 453,81|257,51 €\n#devi ancora|257,51 × 12 ÷ 3%|103.004 €\n#gli interessi, al 5%|103.004 × 5% ÷ 12|429,18 €\n#le rate che mancano|15 × 12|180\n#la rata nuova|429,18 ÷ (1 − (1 + 5% ÷ 12)^(−180))|814,54 €\n#in più di prima|814,54 − 711,32|103,22 €"),("La rata è piccola rispetto alle entrate","un aumento si copre senza toccare i risparmi"),("Pensi di vendere la casa tra pochi anni","c'è meno tempo perché i tassi cambino"),("Paghi un po' di più per avere un tetto","è il variabile con **cap**: sopra un certo tasso la rata non sale")],
   "Per esempio, a fine ottobre 2026 uno dei siti che confrontano i mutui dava in media il 2,94% per il variabile e il 3,62% per il fisso, cioè 0,68 punti in più. Altri siti danno medie diverse. La differenza cambia ogni mese, e qualche volta si rovescia."),
  spiega(("Che cosa compri quando scegli il fisso?",["una rata che non cambia","il rischio dei tassi passa alla banca"]),
   ("Perché il fisso di solito parte più alto?",["la banca si fa pagare il rischio","dentro c'è anche quello che ci si aspetta per i prossimi anni"]),
   ("Quando può essere più basso del variabile?",["quando ci si aspettano tassi in discesa","è successo nel 2024"]),
   ("Entrate 1.800 €, spese 1.150 €, rata 500 € che può salire a 620 €. Quanto resta nei due casi?",r"650-500\quad\text{e}\quad650-620","150 € e 30 €","Togli le spese, poi la rata.\n#prima della rata|1.800 − 1.150|650 €\n#con la rata di oggi|650 − 500|150 €\n#con la rata più alta|650 − 620|30 €\nLa rata si paga ancora, ma 30 € non bastano per un imprevisto."))],
 adesso="Con il variabile il rischio lo tengo io. Con il fisso lo pago.",scena=[['dadi','variabile'],['ombrello','fisso',1]],serve="Ba1.5.1",
 fonti=[("Teleborsa, tassi medi dei mutui a ottobre 2026, 9 novembre 2026","https://www.teleborsa.it/DettaglioNews/129_2026-11-09_TLB/Mutui-a-ottobre-Tan-medio-del-fisso-al-362-e-del-variabile-al-294.html"),("Facile.it, i tassi medi dei mutui a ottobre 2024","https://www.facile.it/mutui/news/la-media-aggiornata-dei-tassi-sui-mutui-a-ottobre-2024.html"),MUTUO],
 vero="Chiedi a chi ha un mutuo se è fisso o variabile. Poi chiedi quanto pagava tre anni fa: con il variabile la risposta cambia.")

# ------------------------------------------------------------------ 5. la cessione del quinto
i9=1.099**(1/12)-1; i7=1.07**(1/12)-1; C=300*va(i9,120); ck(C,23206.65); ck(36000-23207,12793); ck(rata(C,i7,120),266.88); ck(rata(C,i7,120)*120,32026,.5); ck(32026-23207,8819); ck(12793-8819,3974)
ck(an(tir([(0,20000)]+[(t,-250) for t in range(1,121)])),.0904,.0001); ck(an(tir([(0,20000)]+[(t,-300) for t in range(1,85)])),.0703,.0001); ck((1.03-.05*.4)/.95-1,.0632,.0001); ck((1.03-.01*.8)/.99-1,.0323,.0001); ck(180*60-8000,2800)
c2=250*va(i9,120); ck(c2-residuo(c2,i9,120,48),5650,.5)   # con 4.000 € in mano, la differenza se ne va in costi nuovi
L('Ba1',5,5,
 stima("Un prestito con la rata tolta dallo stipendio: 300 € al mese per dieci anni. In mano ricevi 23.207 €, e costa il 9,9% l'anno, spese comprese. Un'altra banca ti darebbe la stessa cifra, per gli stessi anni, al 7%, sempre spese comprese.","Quanto pagheresti in meno, in tutto?",0,10000,100,3974,600,"€",
  "Circa 4.000 €. Tre punti sembrano pochi, ma si pagano ogni anno, per dieci anni, su tutto quello che devi ancora.",esito="Circa"),
 guarda(barre([["Al 9,9%",[[23207,'m','ricevi'],[12793,'c','costo']],"36.000 €"],["Al 7%",[[23207,'m','ricevi'],[8819,'c','costo']],"32.026 €"]],leg=[['m','quanto ricevi oggi'],['c','quanto restituisci in più']]),None,None),
 fai('conto',"","","-",
  titolo="Due offerte per 20.000 €",conto=[
   scrivi("Quanto restituisci in tutto alla banca A?",30000,"€",r=["A: restituisci","30.000 €"],ok="La rata si ripete 120 volte.\n#250 € per 120 mesi|250 × 120|30.000 €",no="Moltiplica la rata per il numero di mesi: 250 × 120."),
   scrivi("Quanto costa A, cioè quanto restituisci in più di quello che ricevi?",10000,"€",r=["A costa","10.000 €"],ok="Il resto sono i soldi che ti hanno prestato.\n#il totale meno quello che ricevi|30.000 − 20.000|10.000 €",no="Togli dai 30.000 € i 20.000 € che hai ricevuto."),
   scrivi("Quanto restituisci in tutto alla banca B?",25200,"€",r=["B: restituisci","25.200 €"],ok="La rata è più alta, ma le rate sono di meno.\n#300 € per 84 mesi|300 × 84|25.200 €",no="Moltiplica la rata per il numero di mesi: 300 × 84."),
   scrivi("E quanto costa B?",5200,"€",r=["B costa","5.200 €"],ok="Quasi la metà di A.\n#il totale meno quello che ricevi|25.200 − 20.000|5.200 €\n#in meno di A|10.000 − 5.200|4.800 €",no="Togli dai 25.200 € i 20.000 € che hai ricevuto."),
   passo("La rata di B è più alta di 50 €. Quando ha senso scegliere A?",[("Quando con B non arrivo a fine mese",1),("Sempre: la rata è più bassa","Costa di più in tutto. Se riesci a pagare la rata di B, è una spesa che puoi evitare.\n#A costa in più|10.000 − 5.200|4.800 €"),("Mai: in tutto costa di più","Se la rata di B ti lascia senza soldi ogni mese, il risparmio non serve: dovresti chiedere un altro prestito.")],r=["La rata dice","se ci riesci"],ok="La rata dice se riesci a pagare. Il costo totale e il TAEG dicono quale prestito costa meno.")]),
 domanda("Hai una cessione del quinto da 250 € al mese per dieci anni. Ne hai già pagati quattro. Ti chiamano: «Rinnoviamo: riparti da dieci anni con la stessa rata, e ti diamo subito 4.000 €». Dov'è il problema?",
  [("Aggiungo 12.000 € di rate per averne 4.000",1),("Non c'è: sono 4.000 € in più, e la rata è uguale","-"),("Per legge, a ogni rinnovo il tasso raddoppia","-")],"-","-"),
 nome("Costo totale del credito","-",
  [("al 9,9%",r"\A{12.793}=\B{36.000}-\C{23.207}"),("con le lettere",r"\A{I}=\B{R\cdot n}-\C{C}")],
  [("I","quanto costa il prestito, in euro"),(r"R\cdot n","la rata per il numero di mesi"),("C","quanto ricevi davvero")],conto="Circa",
  esame=[("costo totale del credito","total cost of credit"),("importo totale dovuto: tutte le rate insieme","total amount payable"),("cessione del quinto","salary-backed loan"),("estinzione anticipata: chiudere prima","early repayment")],
  regole=dict(anno=2026,x=["La rata di una cessione è al massimo un quinto dello stipendio netto, e il prestito dura al massimo dieci anni. Il prestito deve avere un'assicurazione: il suo costo sta nel TAEG.","Una cessione di dieci anni si può rinnovare solo dopo quattro anni.","Se chiudi prima ti spetta una riduzione di tutti i costi, anche di quelli pagati all'inizio, in proporzione al tempo che manca. Restano fuori le imposte e certe spese pagate direttamente ad altri. Chi presta può chiederti un indennizzo: al massimo l'1% di quello che restituisci in anticipo."],fonti=[("DPR 180 del 1950, la legge sulla cessione del quinto","https://miolegale.it/norme/cessione-del-quinto-dpr-180-1950/"),("INPS, messaggio 85 del 10 gennaio 2025 sui rinnovi","https://www.informazionefiscale.it/IMG/pdf/15774_messaggio-numero-85-del-10-01-2025.pdf"),("Testo unico bancario, articolo 125-sexies","https://www.tidona.com/normativa/tub-articolo-125-sexies/")])),
 piana=d3("Ricevi 10.000 €. Paghi 200 € al mese per 60 mesi. Quanto ti costa il prestito?",[("2.000 €",1),("12.000 €","-"),("200 €","-")],"-"),
 tosta=d3("Nella cessione del quinto la rata la versa il datore di lavoro. Se perdi il lavoro, il **TFR**, cioè i soldi che l'azienda ti deve alla fine, serve a ripagare chi ha prestato. In teoria, il tasso dovrebbe essere più alto o più basso di un prestito normale?",[("Più basso: chi presta rischia meno",1),("Più alto: è un servizio in più","-"),("Uguale: lo decide la legge","-")],"-","-"),
 fondo=[perche("Quanto dovrebbe costare un prestito sicuro?",["il prestito dura un anno solo, ed è di 1 €","t è il tasso, p la probabilità che chi deve non paghi, g la parte che si recupera","chi presta vuole guadagnare in media il 3%, come senza rischio"],
   [(r"(1-p)(1+t)+p\,g","quanto incassa in media: tutto con probabilità 1 − p, solo la parte g con probabilità p"),(r"(1-p)(1+t)+p\,g=1{,}03","in media gli deve tornare quanto con un prestito senza rischio"),(r"1+t=\dfrac{1{,}03-p\,g}{1-p}","togli p per g dai due lati, poi dividi per 1 − p"),(r"t=\dfrac{1{,}03-p\,g}{1-p}-1","togli 1, cioè l'euro prestato: resta il tasso")],
   "Immagina che 5 persone su 100 non paghino, che da loro si recuperi il 40%, e che chi presta voglia guadagnare il 3%.\n#sopra la frazione|1,03 − 5% × 40%|1,01\n#il tasso|1,01 ÷ (1 − 5%) − 1|6,3%\nOra immagina una garanzia, così non paga una persona su 100 e da lei si recupera l'80%.\n#sopra la frazione|1,03 − 1% × 80%|1,022\n#il tasso|1,022 ÷ (1 − 1%) − 1|3,2%",
   "Se p è zero il tasso torna al 3%. Nella realtà ci sono anche i costi di chi presta e il suo guadagno: il modello mostra solo l'effetto del rischio."),
  quandono("Quanto costano in media questi prestiti","Costo di un anno, spese comprese, nelle tabelle della Banca d'Italia per la fine del 2026.",
   [("Cessione, oltre 15.000 €: 9,88%","è la più bassa delle quattro, perché chi presta rischia poco"),("Prestito personale: 12,08%","la rata la paghi tu, senza garanzie"),("Cessione, fino a 15.000 €: 14,23%","più cara del prestito personale: su cifre piccole le spese fisse pesano di più"),("Carta a rate: 16,50%","la più cara delle quattro: chi presta non ha garanzie, e la cifra è piccola")],
   "Sono medie: la tua offerta può stare sopra o sotto. Servono a capire se vale la pena chiederne un'altra."),
  spiega(("Che cos'è la cessione del quinto?",["un prestito con la rata tolta dallo stipendio o dalla pensione","la rata è al massimo un quinto del netto"]),
   ("Perché la rata da sola non basta per scegliere?",["una rata bassa può durare molti più mesi","il costo è il totale meno quello che ricevi"]),
   ("Quando ha senso la rata più bassa?",["quando con l'altra non arrivi a fine mese","sapendo quanto costa in più"]),
   ("Ricevi 8.000 € e paghi 180 € al mese per 60 mesi. Quanto costa il prestito?",r"180\times60-8.000","2.800 €","Prima il totale, poi togli quello che hai ricevuto.\n#restituisci|180 × 60|10.800 €\n#il costo|10.800 − 8.000|2.800 €"))],
 adesso="La rata comoda non è la rata conveniente.",scena=[['cedolino','300 € in meno'],['cento','quanti te ne danno?',1]],serve="Ba1.5.2",
 fonti=[TASSI,("Facile.it, l'assicurazione obbligatoria nella cessione del quinto","https://www.facile.it/prestiti/guida/assicurazione-cessione-del-quinto.html")],
 vero="Alla prossima offerta di prestito chiedi una cosa sola: «Quanto restituisco in tutto?» Poi togli quello che ti danno.")

# ---- l'ingresso del capitolo e le consegne degli esercizi
racconto('Ba1',5,"Sul ponte si passa subito, e si paga un pezzo ogni mese. Rally ha in mano tre offerte di prestito. Di ognuna guarda solo la rata.",
 ["dire quanta parte di una rata sono interessi","confrontare due prestiti con un numero solo","riconoscere una rata che non finisce mai"])
consegna('Ba1-5-1',"Vai avanti un anno alla volta, finché il verde supera l'arancione","Un altro mutuo: 120.000 € al 5%, in 25 anni. Arancione: gli interessi che paghi in quell'anno. Verde: il debito che restituisci.","verde più grande dell'arancione")
consegna('Ba1-5-2',"Tocca le 3 righe che fanno salire il TAEG","È il contratto di una lavatrice da 900 €, in sei rate da 150 €. Il **TAEG** conta tutto quello che sei obbligato a pagare per avere il prestito.")
consegna('Ba1-5-3',"Abbassa la rata finché il debito smette di scendere","Devi 4.000 € su una carta che costa l'1% al mese. La linea è quanto dovrai nei prossimi cinque anni.","la linea resta piatta")
consegna('Ba1-5-4',"Tocca il mutuo che i Rossi riescono a pagare anche se i tassi salgono","Chiedono 120.000 €. Guadagnano 1.950 € al mese e ne spendono 1.180, mutuo escluso: per la rata ne restano 770. Da parte hanno 1.500 €. Oggi il variabile è al 3%, ma potrebbe salire al 5%.")
consegna('Ba1-5-5',"Fai i conti, uno alla volta: quale banca costa meno?","Ti servono 20.000 €. La banca A chiede 250 € al mese per 120 mesi. La B ne chiede 300 per 84 mesi.")
