"""Fo1, capitolo 2, «Chi sceglie i titoli: una persona o un indice?». Il pilota automatico.
Che cosa invecchia: il dato sui fondi attivi sotto l'indice (S&P, SPIVA Europa, dieci anni fino al 30 giugno 2026: esce due volte l'anno), i costi medi dell'ESMA (dati 2024, usciti il 3 marzo 2026),
il 26% di tasse e i limiti del 20 e 35% per chi copia un indice. Brezza, Tegola, Aquila, Volpe e Specchio e tutti i loro numeri sono inventati."""
from scrivi import *
SPIVA=("S&P Dow Jones Indices, SPIVA Europa, metà 2026: fondi attivi e indici, dieci anni fino al 30 giugno 2026","https://www.spglobal.com/spdji/en/spiva/article/spiva-europe/")
ESMAC=("ESMA, costi e rendimenti dei prodotti per i risparmiatori, 3 marzo 2026 (dati 2024)","https://www.esma.europa.eu/sites/default/files/2026-03/ESMA50-1949966494-4065_Market_Report_-_Costs_and_Performance_of_EU_Retail_Investment_Products.pdf")
VENTISEI=("Agenzia delle Entrate, circolare 19/E del 27 giugno 2014: le aliquote del 26% e del 12,5%","https://agenziaentrate.gov.it/portale/documents/20143/298850/Circolare+n19E+del+27+giugno+2014_Cir19e+del+27+06+14.pdf/429c76f6-6236-4071-79ae-65af4aadd134")
SHARPE=("William Sharpe, The Arithmetic of Active Management, 1991","https://web.stanford.edu/~wfsharpe/art/active/active.htm")
PEDERSEN=("Lasse Pedersen, Sharpening the Arithmetic of Active Management, Financial Analysts Journal, 2018","https://doi.org/10.2469/faj.v74.n1.4")
SCOMMESSA=("Nasdaq, la scommessa del 2008-2017 tra un fondo che copia l'indice e cinque fondi scelti da esperti","https://www.nasdaq.com/articles/warren-buffett-active-vs-passive-investing-outlines-bet-berkshire-shareholder-letter-2017")
MSCIREV=("MSCI, le revisioni dell'indice: febbraio, maggio, agosto e novembre","https://www.msci.com/eqb/gimi/stdindex/index_review.html")
UCITS53=("Direttiva 2009/65/CE, articolo 53: i limiti del 20 e 35% per chi copia un indice (ESMA, Interactive Single Rulebook)","https://www.esma.europa.eu/publications-and-data/interactive-single-rulebook/ucits/article-53")

# ------------------------------------------------------------------ 1. chi sceglie contro chi copia
ck(1000*(.07-.015),55); ck(1000*(.06-.002),58); ck(1000*(.09+.015),105); ck(1000*(.10+.002),102); ck(55*.74,40.7); ck(58*.74,42.92)
ck(2000*(.09-.024),132); ck(2000*(.082-.009),146); ck(2000*(.075-.001),148); ck(7.4+2.4,9.8); ck(5-.3+1.8,6.5); ck(500*.06,30); ck(6/25,.24); ck(4000*(.085-.019),264)
ck(1000*1.055**10,1708.14,.01); ck(1000*1.058**10,1757.34,.01); ck((80000-24000)/700000,.08)
L('Fo1',2,1,
 scommetti("Due fondi, cioè due casse comuni, comprano pezzi di aziende. Nel primo li sceglie una squadra di esperti: quest'anno +7%. Il secondo copia un elenco già fatto: +6%. Ogni 100 € il primo si tiene 1,50 € l'anno, il secondo 0,20. Metti 1.000 € in ognuno.","Tolti i costi, chi ti lascia di più?",
  ["Il primo: +7% batte +6%","Il secondo, per poco","Pari: la differenza se la mangiano i costi"],1,"Il secondo, per 3 €. Il primo ha fatto un punto in più, ma ne è costato 1,3 in più.",esito="In realtà"),
 guarda(fig('colonne',x=["chi sceglie","ti lascia","chi copia","ti lascia"],s=[["","m",[55,55,58,58]],["","c",[15,0,2,0]]],et='e0',max=70,leg=[['m','resta a te'],['c','costi']],lab="Con 1.000 €: chi sceglie guadagna 70 € e te ne lascia 55, chi copia ne guadagna 60 e te ne lascia 58"),None,None),
 fai('conto',"Mettiamo che tu abbia 2.000 € in ognuno di tre fondi, inventati. Prima dei costi la classifica è: Aquila, Volpe, Specchio.","Rifai la classifica, dopo i costi","-",
  titolo="Che cosa ti lasciano in un anno",conto=[
   scrivi("Aquila: degli esperti scelgono le aziende. Fa +9% prima dei costi, e costa il 2,4%. Quanto ti lascia?",132,"€",r=["Aquila, +9%","132 €"],ok="Prima il guadagno, poi il costo. Tutti e due sui 2.000 € che hai messo.\n#guadagna|2.000 × 9%|180 €\n#costa|2.000 × 2,4%|48 €\n#ti lascia|180 − 48|132 €",no="Trova il 9% di 2.000, poi togli il 2,4% di 2.000."),
   scrivi("Volpe: anche qui scelgono degli esperti. Fa +8,2% e costa lo 0,9%. Quanto ti lascia?",146,"€",r=["Volpe, +8,2%","146 €"],ok="Ha guadagnato meno di Aquila, ma te ne lascia di più.\n#guadagna|2.000 × 8,2%|164 €\n#costa|2.000 × 0,9%|18 €\n#ti lascia|164 − 18|146 €",no="Trova l'8,2% di 2.000, poi togli lo 0,9% di 2.000."),
   scrivi("Specchio copia l'elenco. Fa +7,5% e costa lo 0,1%. Quanto ti lascia?",148,"€",r=["Specchio, +7,5%","148 €"],ok="Era ultimo, adesso è primo.\n#guadagna|2.000 × 7,5%|150 €\n#costa|2.000 × 0,1%|2 €\n#ti lascia|150 − 2|148 €",no="Trova il 7,5% di 2.000, poi togli lo 0,1% di 2.000."),
   scrivi("Quanto doveva fare Aquila, prima dei costi, per lasciarti come Specchio?",9.8,"%",r=["Ad Aquila serviva","+9,8%"],ok="Parti da quello che Specchio ti lascia, e rimetti il costo di Aquila.\n#Specchio ti lascia il|7,5% − 0,1%|7,4%\n#ad Aquila serviva|7,4% + 2,4%|9,8%",no="Quanto ti lascia Specchio, in percentuale? Poi aggiungi il costo di Aquila.")]),
 domanda("Un fondo dove si sceglie costa l'1,8% l'anno. Un altro copia un elenco di aziende, e costa lo 0,3%. Quest'anno l'elenco sale del 5%. Quanto deve fare il primo, prima dei costi, per lasciarti la stessa cifra?",
  [("6,5%",1),("5%","-"),("6,8%","-")],"-","-"),
 nome("Fondo attivo e fondo indicizzato","-",
  [("chi sceglie",r"\A{5{,}5\%}=\B{7\%}-\C{1{,}5\%}"),("chi copia",r"\A{5{,}8\%}=\B{6\%}-\C{0{,}2\%}"),("con le lettere",r"\A{n}=\B{r}-\C{c}")],
  [("n","quanto ti lascia il fondo, dopo i costi"),("r","quanto fa il fondo, prima dei costi"),("c","il costo di un anno")],conto="Ti lascia",
  esame=[("fondo attivo, o a gestione attiva","active fund"),("fondo indicizzato, o passivo","index fund, passive fund"),("rendimento netto: quello dopo i costi","net return"),("extra-rendimento: quanto fa in più del suo indice","excess return")],
  regole=dict(anno=2026,x=["Nell'Unione europea i fondi di azioni attivi costano in media circa l'1,2% l'anno. Gli **ETF**, cioè i fondi che si comprano in Borsa, circa lo 0,2%: quasi tutti copiano un indice. Sono dati del 2024."],fonti=[ESMAC])),
 piana=d3("Metti 500 € in un fondo, cioè in una cassa comune che investe per tanti. In un anno fa +8% prima dei costi, e costa il 2%. Quanto ti lascia?",[("30 €",1),("40 €","-"),("10 €","-")],"-","-"),
 tosta=d3("Dieci anni fa una banca aveva 25 fondi, dove degli esperti sceglievano le aziende. Alcuni sono andati peggio del loro indice, cioè dell'elenco con cui si confrontano, e li ha chiusi. Ne restano 10, e di questi 6 l'hanno battuto. La pubblicità dice: «6 su 10 battono l'indice». Se dieci anni fa ne prendevi uno a caso, quante probabilità avevi di prenderne uno che batte l'indice?",
  [("24%",1),("60%","-"),("40%","-")],"-","-"),
 fondo=[perche("Perché chi sceglie, in media, resta indietro?",["tutte le azioni del mercato sono in mano a due gruppi: chi copia e chi sceglie","chi copia le tiene nelle stesse proporzioni del mercato","durante l'anno i due gruppi non si vendono azioni tra loro"],
   [(r"R=a\,R_a+(1-a)\,R_c","R è quanto sale il mercato intero, prima dei costi. Chi sceglie ha la parte a delle azioni e guadagna \\(R_a\\), chi copia ha il resto e guadagna \\(R_c\\)"),
    (r"R_c=R","chi copia ha un pezzetto di tutto, quindi sale come il mercato"),
    (r"a\,R_a=R-(1-a)\,R=a\,R","metti la seconda riga nella prima. Quello che resta a chi sceglie è la sua parte del mercato, né più né meno"),
    (r"R_a=R","dividi per a: prima dei costi, anche chi sceglie sale in media come il mercato"),
    (r"(R_c-c_c)-(R_a-c_a)=c_a-c_c","togli a ognuno i suoi costi. In media chi sceglie resta indietro proprio di quanto costa in più")],
   "Mettiamo che tutte le azioni valgano 1.000.000 €, e che in un anno salgano dell'8%. Mettiamo che chi copia ne abbia 300.000, e chi sceglie 700.000. Mettiamo che copiare costi lo 0,1%, e scegliere l'1,7%.\n#guadagnano tutti insieme|1.000.000 × 8%|80.000 €\n#va a chi copia|300.000 × 8%|24.000 €\n#resta a chi sceglie|80.000 − 24.000|56.000 €\n#in percentuale|56.000 ÷ 700.000|8%\n#chi copia, dopo i costi|8% − 0,1%|7,9%\n#chi sceglie, dopo i costi|8% − 1,7%|6,3%\n#la distanza|7,9% − 6,3%|1,6%\nÈ la differenza tra i due costi.",
   "È una media fatta sugli euro investiti, non sul numero dei fondi. Qualcuno che sceglie batte il mercato, ma i soldi in più li prende da altri che scelgono. E nella realtà la terza condizione vale solo circa. Le aziende nascono, l'elenco cambia, e chi copia deve comprare e vendere. In quei momenti chi sceglie può guadagnarci qualcosa."),
  quandono("Quando il conto cambia","Togliere i costi basta se i due numeri sono presi allo stesso modo. Controlla queste cose.",
   [("Il +7% è già dopo i costi","Il fondo si toglie il costo un po' ogni giorno. Se la crescita è misurata sul prezzo delle quote, cioè dei pezzi in cui è diviso, il costo non c'è già più. Non toglierlo due volte: chiedi quale numero è."),
    ("Ti confrontano con l'indice sbagliato","Mettiamo che un fondo di piccole aziende faccia +12%. L'indice delle grandi fa +9%, quello delle piccole +14%.\n#contro le grandi|12 − 9|3 punti in più\n#contro le piccole|14 − 12|2 punti in meno\nQuello giusto è il secondo. E deve contare anche i dividendi, cioè i guadagni che le aziende pagano ai soci."),
    ("Non è un anno, sono dieci","Mettiamo che i due fondi della lezione facciano sempre così: 5,5% e 5,8%.\n#chi sceglie|1.000 × 1,055^10|1.708 €\n#chi copia|1.000 × 1,058^10|1.757 €\n#la differenza|1.757 − 1.708|49 €\nIl vantaggio di chi sceglie deve coprire il costo in più ogni anno, non una volta."),
    ("Una scommessa vera, dal 2008 al 2017","Un investitore americano scommise che un fondo che copia le più grandi aziende americane avrebbe battuto cinque fondi scelti da esperti. Quei cinque compravano altri fondi, quindi i costi si pagavano due volte. Per esempio, con 1.000 dollari in chi copiava, salito del 125,8%, e 1.000 nel migliore dei cinque, salito dell'87,7%:\n#chi copiava, in dollari|1.000 × (1 + 125,8%)|2.258\n#il migliore dei cinque|1.000 × (1 + 87,7%)|1.877\nIl peggiore, in dieci anni, non arrivò nemmeno al 3%.")],
   "Pagare di più ha senso se in cambio ricevi qualcosa che chi copia non ti dà, e se sai dire che cosa. «Quest'anno ha fatto meglio» non basta: per un anno può essere fortuna."),
  spiega(("Che differenza c'è tra un fondo attivo e uno indicizzato?",["nel primo delle persone scelgono le aziende, per fare meglio dell'indice","il secondo copia l'indice, cioè un elenco già fatto, e costa meno"]),
   ("Perché +7% può lasciarti meno di +6%?",["quello che conta è quanto resta dopo i costi","se scegliere costa 1,3 punti in più, deve rendere più di 1,3 punti in più"]),
   ("Quando non ti fidi di «abbiamo battuto l'indice»?",["quando il numero è prima dei costi, o l'indice non è quello giusto","quando mancano i fondi chiusi nel frattempo"]),
   ("Un fondo fa +8,5% prima dei costi, e costa l'1,9%. Metti 4.000 €. Quanto ti lascia dopo un anno?",r"4.000\times(0{,}085-0{,}019)","264 €",
    "Prima il guadagno, poi il costo.\n#guadagna|4.000 × 8,5%|340 €\n#costa|4.000 × 1,9%|76 €\n#ti lascia|340 − 76|264 €"))],
 adesso="Prima tolgo i costi, poi faccio la classifica.",scena=[['coppa','sceglie: +7%'],['specchio','copia: +6%',1]],serve="Ba2.2.4",
 vero="Cerca su internet un fondo «azioni internazionali», di una banca qualsiasi. Nel documento con le informazioni chiave, il KID, trova il costo di ogni anno. Nella scheda trova il nome dell'indice, se ce n'è uno. Poi confronta quanto hanno fatto tutti e due negli ultimi dieci anni: di solito il numero del fondo è già dopo i suoi costi.",
 fonti=[SPIVA,ESMAC,VENTISEI,SHARPE,PEDERSEN,SCOMMESSA])

# ------------------------------------------------------------------ 2. un titolo raddoppia
ck(20/110,.1818,.0001); ck(40/130,.3077,.0001); ck(50/150,1/3); ck(5000*.04*1.5,300); ck(300/5100,.0588,.0001); ck(300*8/(300*8+7600),.24); ck(1000*(.29-.20),90); ck(14/94,.149,.0002); ck(.06*1.8/(1+.06*.8),.103,.0002); ck(.2*1.25/(1+.2*.25),.238,.0002); ck(290*.09,26.1)
ba=lambda n,p,a,e:[n,[[10*p,'c',"Brezza" if p>1 else ""],[90,'m',"le altre nove"]],e]
L('Fo1',2,2,
 scommetti("Un indice è un elenco di aziende: più una vale, più conta. Qui sono dieci e oggi valgono uguale, il 10% l'una. Un fondo copia l'elenco, e ha un'azione, cioè un pezzo, di ognuna. Brezza, inventata, raddoppia di prezzo. Le altre restano ferme.","Per copiare ancora l'elenco, il fondo che cosa deve fare?",
  ["Comprare altre azioni di Brezza","Venderne un po', per tornare al 10%","Niente"],2,"Niente. Brezza passa da sola dal 10 al 18%, nell'elenco e nel fondo: il fondo ha sempre la stessa azione.",esito="Deve fare"),
 guarda(barre([ba("L'indice, prima",1,0,"Brezza 10%"),ba("L'indice, dopo",2,0,"Brezza 18%"),ba("Il fondo, prima",1,1,"1 azione"),ba("Il fondo, dopo",2,1,"ancora 1 azione")],max=110,leg=[['c',"Brezza"],['m',"le altre nove"]]),None,None),
 fai('leva',"Sei aziende, tutte da 20 €. Un fondo copia il loro elenco, e ha un'azione di ognuna. Muovi il prezzo di una sola, Tegola. Le altre cinque restano a 20 €.","Alza il prezzo finché Tegola pesa un terzo del fondo","",ob="Tegola pesa un terzo",
  leva=dict(nome="Il prezzo di Tegola",min=20,max=80,step=5,da=20,u='e0',calc=dict(w="x/(x+100)",q="1"),
   val=[["Tegola pesa, nel fondo e nell'elenco","w","%1"],["Azioni di Tegola nel fondo","q","n0"]],ok="abs(w-0.33333)<0.004",a=50,
   fig=barre([["Nell'elenco",[["x",'c'],["100",'m']],"{w|%1}"],["Nel fondo",[["x",'c'],["100",'m']],"{w|%1}"]],max=180,leg=[['c',"Tegola"],['m',"le altre cinque"]]))),
 domanda("Un fondo copia un indice dove le aziende contano per quanto valgono in tutto. Dentro ha 5.000 €. Un'azienda pesa il 4%. Il suo prezzo sale del 50%, le altre restano ferme. Che cosa deve comprare o vendere il fondo?",
  [("Niente",1),("Deve comprarne per altri 100 €","-"),("Deve venderne per 100 €","-")],"-","-"),
 nome("Peso per capitalizzazione","-",
  [("Brezza prima",r"\A{10\%}=\dfrac{\B{10}}{\B{10}+\C{90}}"),("Brezza dopo",r"\A{18{,}2\%}=\dfrac{\B{20}}{\B{20}+\C{90}}"),("con le lettere",r"\A{w}=\dfrac{\B{p\,N}}{\B{p\,N}+\C{A}}")],
  [("w","il peso dell'azienda, nell'indice e nel fondo che lo copia"),(r"p\,N","quanto vale l'azienda: il prezzo di un'azione, per quante azioni ci sono"),("A","quanto valgono tutte le altre aziende dell'indice")],"Cambia solo il prezzo. Il numero di azioni resta fermo, nell'indice e nel fondo.",
  esame=[("capitalizzazione: il valore di tutte le azioni di un'azienda","market capitalisation"),("indice pesato per capitalizzazione","cap-weighted index"),("replica: copiare l'indice","index replication"),("revisione dell'indice: il giorno in cui cambia l'elenco","index rebalancing, index review")],
  regole=dict(anno=2026,x=["Un fondo che segue le regole europee per i risparmiatori, se copia un indice, può avere in una sola azienda al massimo il 20% dei soldi. In casi eccezionali, e per una sola, il 35%. Se una cresce fino a lì, il peso non può più salire da solo."],fonti=[UCITS53])),
 piana=d3("Un'azienda ha 300 azioni, cioè è divisa in 300 pezzi, da 8 € l'uno. Le altre aziende dell'indice, cioè dell'elenco, valgono insieme 7.600 €. Che peso ha nell'indice?",[("24%",1),("31,6%","-"),("8%","-")],"-","-"),
 tosta=d3("Un altro indice ha una regola diversa: cinque aziende, sempre con lo stesso peso. Ogni tre mesi si rimettono tutte al 20%. Oggi è quel giorno, e una pesa il 29%. Un fondo da 1.000 € copia l'indice. Che cosa fa con quell'azienda?",
  [("Ne vende per 90 €",1),("Niente: i pesi cambiano da soli","-"),("Ne vende per 26,10 €","-")],"-","-"),
 fondo=[perche("Perché basta restare fermi?",["l'indice pesa le aziende per capitalizzazione, cioè per quanto valgono tutte le loro azioni","il fondo ha la stessa parte k delle azioni di ogni azienda. Per esempio, una ogni milione","nessuna azienda crea o cancella azioni"],
   [(r"w=\dfrac{p\,N}{M}","il peso nell'indice: p è il prezzo di un'azione, N quante sono, M quanto vale tutto l'elenco"),
    (r"w_F=\dfrac{k\,p\,N}{k\,M}=w","il peso nel fondo: k sta sopra e sotto, e se ne va. Vale per qualsiasi prezzo, quindi anche dopo un rialzo"),
    (r"M'=M+g\,p\,N=M\,(1+w\,g)","il prezzo sale di g. L'elenco vale di più solo per quell'azienda, e p per N è w per M"),
    (r"w'=\dfrac{p\,(1+g)\,N}{M\,(1+w\,g)}=w\,\dfrac{1+g}{1+w\,g}","è il peso nuovo, nell'indice e nel fondo")],
   "Mettiamo un'azienda che pesa il 6%, e che sale dell'80%.\n#sopra|0,06 × (1 + 0,80)|0,108\n#sotto|1 + 0,06 × 0,80|1,048\n#il peso nuovo|0,108 ÷ 1,048|10,3%\nNon è salito dell'80%, perché anche il totale è cresciuto.",
   "Se il prezzo va a zero, g è −1 e il peso è zero. Se sale senza fine, il peso si avvicina a 1: l'elenco diventa quasi una sola azienda. In mezzo il fondo non dà nemmeno un ordine."),
  quandono("Quando chi copia deve muoversi","Restare fermi funziona se cambiano solo i prezzi. Se cambia altro, il fondo compra e vende.",
   [("Cambia l'elenco","Mettiamo che entri un'azienda che pesa lo 0,5%, e che il fondo valga 2 milioni.\n#deve comprarne per|2.000.000 × 0,5%|10.000 €\nPer esempio, l'indice mondiale MSCI World si rivede quattro volte l'anno. Il cambio si annuncia prima, e tanti fondi comprano negli stessi giorni. Il prezzo può salire proprio per questo."),
    ("Ci sono più azioni in vendita","Molti indici contano solo il **flottante**: le azioni che si possono comprare davvero, senza quelle che i fondatori non vendono. Mettiamo che di 1.000.000 di azioni se ne contassero 600.000, e che i fondatori ne vendano 150.000.\n#adesso se ne contano|600.000 + 150.000|750.000\n#in più|150.000 ÷ 600.000|25%\nIl prezzo è fermo, ma il peso cresce: il fondo deve comprare."),
    ("La regola è un'altra","Negli indici a pesi uguali, a ogni revisione si vende chi è salito e si compra chi è sceso. Anche qui nessuno sceglie, ma gli ordini sono tanti, e costano."),
    ("Entrano o escono clienti","Con i soldi nuovi il fondo compra un po' di tutto, nelle stesse parti. Mettiamo che Brezza pesi il 18%, e che arrivino 5.000 €.\n#ne vanno in Brezza|5.000 × 18%|900 €\nSe i clienti escono, vende allo stesso modo.")],
   "Chi copia non sceglie le aziende. Però sceglie l'indice, e con l'indice la regola che decide quando comprare e vendere."),
  spiega(("Che cosa fa un fondo che copia un indice, se un prezzo raddoppia?",["niente: tiene le stesse azioni","il peso sale da solo, nell'indice e nel fondo"]),
   ("Perché il peso passa dal 10 al 18% e non al 20?",["l'azienda vale il doppio, da 10 a 20","ma anche il totale è salito, da 100 a 110"]),
   ("Quando invece deve comprare?",["quando un'azienda entra nell'elenco","quando arrivano soldi di clienti nuovi"]),
   ("Un'azienda pesa il 20% dell'indice. Il suo prezzo sale del 25%, le altre restano ferme. Quanto pesa dopo?",r"\dfrac{20\times1{,}25}{20\times1{,}25+80}","23,8%",
    "Fai finta che l'indice valga 100 €.\n#l'azienda, dopo|20 × 1,25|25 €\n#le altre|100 − 20|80 €\n#tutto|25 + 80|105 €\n#il peso|25 ÷ 105|23,8%"))],
 adesso="Chi copia non insegue i prezzi: sta fermo, e i pesi si muovono.",scena=[['palaEolica','Brezza, da 10 a 20'],['carrello','comprarla?',1]],serve="Ba2.8.4",
 vero="Prendi la scheda di un fondo che copia un indice, e quella di qualche mese prima. Guarda la prima delle «prime dieci posizioni». Se il suo peso è cambiato, cerca di quanto si è mosso il suo prezzo rispetto agli altri: di solito il motivo è quello.",
 fonti=[MSCIREV,UCITS53])

racconto('Fo1',2,"Nell'hangar ci sono due aerei. Uno ha un pilota ai comandi, l'altro vola con il pilota automatico. Rally sale sul primo, sicuro che una mano esperta arrivi più lontano. Poi gli danno il conto del viaggio.",
 ["togliere i costi e dire chi ha fatto meglio davvero","capire quando «ho battuto l'indice» non vuol dire niente","dire quando un fondo che copia deve comprare, e quando no"])
