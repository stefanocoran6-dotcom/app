"""Pi1, capitolo 1, «Quanti soldi posso mettere in gioco?». Il treno lungo: prima di salire si decide quanti soldi restano a bordo.
La storia è una sola per tutto il corso: ogni cifra viene da mappe/Pi1-conti.md. Qui 6.000 € sul conto, 1.500 da impegnare, fine dicembre 2025.
Che cosa invecchia: il 26% sui guadagni (nella 2, ogni gennaio) e il tasso medio dei prestiti personali (nella 2, ogni tre mesi).
Il debito di 1.000 € al 9% è un caso a parte: nella storia non ci sono debiti. La crescita del 5% l'anno (nella 2 e nella 4) è la stessa ipotesi in tutto il corso; il 6% promesso da un'app, nella prova della 2, è un esempio staccato."""
from scrivi import *
FEDS=("Bhutta, Blair e Dettling, Federal Reserve, novembre 2021: quanti mesi di spese hanno da parte le famiglie americane (in inglese)","https://www.federalreserve.gov/econres/feds/the-smart-money-is-in-cash-financial-literacy-and-liquid-savings-among-us-families.htm")
CARROLL=("Carroll, «Buffer-Stock Saving and the Life Cycle/Permanent Income Hypothesis», Quarterly Journal of Economics, 1997 (in inglese)","https://ideas.repec.org/a/oup/qjecon/v112y1997i1p1-55..html")
KROFT=("Kroft, Lange e Notowidigdo, «Duration Dependence and Labor Market Conditions», Quarterly Journal of Economics, 2013 (in inglese)","https://www.nber.org/papers/w18387")
KIMBALL=("Kimball, «Precautionary Saving in the Small and in the Large», Econometrica, 1990, nella versione di lavoro (in inglese)","https://www.nber.org/papers/w2848")
DOMAR=("Domar e Musgrave, «Proportional Income Taxation and Risk-Taking», Quarterly Journal of Economics, 1944 (in inglese)","https://ideas.repec.org/a/oup/qjecon/v58y1944i3p388-422..html")
PEROLD=("Black e Perold, «Theory of constant proportion portfolio insurance», Journal of Economic Dynamics and Control, 1992 (in inglese)","https://scilit.com/publications/c684aa88126e2eabc182c129581eaa26")
VITA=("Samuelson, «Lifetime Portfolio Selection by Dynamic Stochastic Programming», 1969 (in inglese)","https://econpapers.repec.org/RePEc:wsi:wschap:9789814293501_0031")
TASSI=("Banca d'Italia, tassi medi dei prestiti in vigore da ottobre a dicembre 2026: prestiti personali al 12,08%","https://www.bancaditalia.it/media/comunicati/documenti/2026-02/cs-rilevazione-trim-antiusura-30.09.2026.pdf")
CHIUDERE=("Testo unico bancario, chiudere prima un prestito: quando si paga e quanto al massimo","https://miolegale.it/testi-unici/bancario/art-125-sexies/")
CHIUDERE2=("Brocardi, la stessa regola con il commento","https://brocardi.it/testo-unico-bancario/titolo-vi/capo-ii/art125sexies.html")
VENTISEI=("Agenzia delle Entrate, circolare 19/E del 27 giugno 2014: le aliquote del 26% e del 12,5%","https://agenziaentrate.gov.it/portale/documents/20143/298850/Circolare+n19E+del+27+giugno+2014_Cir19e+del+27+06+14.pdf/429c76f6-6236-4071-79ae-65af4aadd134")
AMROMIN=("Amromin, Huang e Sialm, chi chiude il mutuo in anticipo e chi risparmia per la pensione, Journal of Public Economics, 2007 (in inglese)","https://www.nber.org/papers/w12502")
MSCI=("MSCI, scheda dell'indice delle azioni dei Paesi ricchi, in euro: il calo dal 19 febbraio al 23 marzo 2020","https://www.msci.com/documents/10199/890dd84d-3750-4656-87f2-1229ed5a5d6e")
MSCI08=("MSCI, lo stesso indice in dollari: il 2008","https://www.msci.com/documents/10199/149ed7bc-316e-4b4c-8ea4-43fcb5bd6523")
HOFFMANN=("Hoffmann, Post e Pennings, «Individual investor perceptions and behavior during the financial crisis», Journal of Banking & Finance, 2013 (in inglese)","https://econpapers.repec.org/RePEc:eee:jbfina:v:37:y:2013:i:1:p:60-74")
SAMUELSON=("Samuelson, «Risk and Uncertainty: A Fallacy of Large Numbers», 1963 (in inglese)","https://www.casact.org/pubs/forum/94sforum/94sf049.pdf")
TRENTANNI=("Anarkulova, Cederburg e O'Doherty, «Stocks for the long run?», Journal of Financial Economics, 2022 (in inglese)","https://econpapers.repec.org/RePEc:eee:jfinec:v:143:y:2022:i:1:p:409-433")

TRENTANNI2=("Harvard Law School, gli autori riassumono lo studio: 39 Paesi, dal 1841 al 2019 (in inglese)","https://corpgov.law.harvard.edu/2021/12/13/stocks-for-the-long-run-evidence-from-a-broad-sample-of-developed-markets")
NIKKEI=("Al Jazeera, la Borsa di Tokyo supera il massimo del 1989, febbraio 2024 (in inglese)","https://www.aljazeera.com/economy/2024/2/26/japans-stock-market-hits-new-high-after-topping-1989-peak")
racconto('Pi1',1,"Siamo alla stazione, davanti alla biglietteria. Rally vuole partire subito e mette sul banco tutti i 6.000 € che ha. Poi gli ricordano l'assicurazione, il dentista e la vacanza già prenotata. Il viaggio è lungo, e chi scende in fretta può rimetterci: prima di salire deve capire quanti soldi possono restare a bordo.",
 ["togliere dal saldo le spese in arrivo e tre mesi di spese","confrontare un debito con quello che speri di guadagnare, dopo le tasse","trasformare un calo in euro, e dire se il tuo obiettivo può aspettare la risalita"])

# ------------------------------------------------------------------ 1. a che cosa servono già i soldi sul conto
ck(480+350+370,1200); ck(3*1100,3300); ck(6000-1200-3300,1500); ck(6000*.7,4200); ck(4500-4200,300); ck(6*1100,6600)
ck(4200-650-2*850,1850); ck(9500-2300-3*1300,3300); ck(9500/2-3300,1450); ck(2900-400-3*900,-200)
ck(.7**3,.343); ck(.7**6,.1176,.0001); ck(math.log(.1)/math.log(.7),6.46); ck(.7**7,.0824,.0001); ck(7*(1100-500),4200); ck(1/(1000-74.46),(1/674.46+1/1474.46)/2,.0000001)
L('Pi1',1,1,
 stima("È fine dicembre 2025, e sul conto hai 6.000 €. Tra poco paghi 480 € di assicurazione dell'auto, 350 di dentista e 370 di vacanza. Un tuo mese costa 1.100 €: ne vuoi tre da parte, per gli imprevisti. Esempio inventato.","Quanti euro puoi investire?",0,6000,100,1500,200,"€",
  "1.500 €, uno su quattro. Gli altri 4.500 hanno già un compito: pagano le spese in arrivo e tre mesi della tua vita.",esito="Restano"),
 guarda(fig('cascata',r=[["Sul conto",6000,'a'],["Spese in arrivo",-1200,'c'],["Tre mesi di spese",-3300,'g'],["Puoi investire",'tot','m']],u='e0'),None,None),
 fai('secchi',"Sono i tuoi 6.000 €, divisi in sette pezzi. Per ognuno chiediti a che cosa serve. Hai finito quando i primi due secchi sono pieni e nel terzo c'è quello che puoi investire.","Metti ogni pezzo dei 6.000 € nel suo secchio","-",
  secchi=["Spese in arrivo","Tre mesi di spese","Da investire"],scene=[["480 € per l'assicurazione dell'auto, che scade tra poco",0,"-"],["1.100 € per vivere un mese, se lo stipendio si ferma",1,"-"],["1.000 € che non hai promesso a nessuno",2,"-"],["370 € per la vacanza che hai prenotato",0,"-"],["2.200 € per viverne altri due",1,"-"],["500 € liberi. Se si rompe la lavatrice, paghi con i tre mesi da parte",2,"-"],["350 € per il dentista: l'appuntamento è preso",0,"-"]]),
 domanda("Mettiamo che tu abbia 4.200 €. Tra un mese paghi 650 € per il trasloco. Un tuo mese costa 850 €. Vivi con altri due che guadagnano, e a te bastano due mesi da parte. Quanto puoi investire?",
  [("1.850 €",1),("2.700 €","-"),("3.550 €","-")],"-","-"),
 nome("Fondo di emergenza","-",
  [("con i tuoi numeri",r"\A{1.500}=\B{6.000}-\C{1.200}-\D{3\times 1.100}"),("con le lettere",r"\A{I}=\B{C}-\C{D}-\D{m\,S}")],
  [("I","quanto puoi investire. Se viene sotto zero, per ora niente"),("C","i soldi che hai sul conto"),("D","le spese in arrivo, già decise"),("m","quanti mesi vuoi da parte"),("S","quanto costa un tuo mese")],conto="Restano",
  esame=[("fondo di emergenza: i soldi che tieni da parte per gli imprevisti e per i mesi in cui non entra niente","emergency fund"),("risparmio precauzionale: quello che metti via perché non sai quanto entrerà domani","precautionary saving"),("liquidità: avere i soldi nel giorno in cui servono","liquidity")]),
 piana=d3("Hai 900 € sul conto. Tra due settimane ne paghi 300 al meccanico, e vuoi tenerne 500 per gli imprevisti. Quanti ne puoi investire?",[("100 €",1),("400 €","-"),("600 €","-")],"-","-"),
 tosta=d3("Un'amica ha 9.500 €. Ha già ordinato una cucina da 2.300 €. Un suo mese costa 1.300 €, e ne vuole tre da parte. Le hanno detto: «Investi metà di quello che hai». Se lo fa, di quanto va oltre quello che può investire?",
  [("1.450 €",1),("2.450 €","-"),("Di niente: metà è prudente","-")],"-","-"),
 fondo=[perche("Quanti mesi servono davvero?",["ogni mese spendi S, e Y ti entra lo stesso: un altro stipendio in casa, un sussidio","se perdi il lavoro, ogni mese hai la stessa probabilità p di trovarne un altro","vuoi restare senza soldi al massimo in una parte α dei casi: per esempio uno su dieci"],
   [(r"R=m\,(S-Y)","R sono i soldi da parte. Ogni mese devono coprire solo la parte che manca"),
    (r"P(\text{più di }m\text{ mesi})=(1-p)^m","per restare fermo m mesi devi non trovare lavoro ogni volta. Le probabilità di mesi diversi si moltiplicano"),
    (r"(1-p)^m\le\alpha","è quello che vuoi: che succeda di rado"),
    (r"m\ge\dfrac{\ln\alpha}{\ln(1-p)}","il logaritmo ln tira giù l'esponente. Dividi per un numero negativo, quindi il verso si gira. I mesi sono interi: prendi il primo che basta")],
   "Mettiamo che ogni mese tu abbia il 30% di probabilità di trovare lavoro. Quanto spesso tre mesi non bastano?\n#non trovi, in un mese|1 − 30%|0,7\n#tre mesi senza trovare|0,7^3|34,3%\n#sei mesi senza trovare|0,7^6|11,8%\nCirca una volta su tre, e una su otto. Eppure in media si aspetta 1 diviso p.\n#la media dell'attesa|1 ÷ 30%|3,33 mesi\nCoprire più o meno la media non basta: contano i casi lunghi. Adesso al contrario. Mettiamo che tu voglia scendere al 10%.\n#i mesi che servono|ln(0,10) ÷ ln(0,70)|6,46\n#con sette mesi interi resta|0,7^7|8,2%\n#da parte|7 × 1.100|7.700 €\nMettiamo che in casa entri anche uno stipendio, e che copra 500 € al mese. Ne servono molti meno.\n#sette mesi|7 × (1.100 − 500)|4.200 €",
   "Se p è alta bastano pochi mesi. Se è bassa ne servono molti di più. E p può cambiare con il tempo: in uno studio del 2013 negli Stati Uniti, chi era fermo da più mesi veniva richiamato meno, soprattutto nei primi otto."),
  quandono("Quando tre mesi non sono il numero giusto","Tre è un punto di partenza. Il tuo numero dipende da quanto è sicuro quello che entra.",
   [("Lavori in proprio, a chiamata o a stagione","conta i mesi in cui l'anno scorso è entrato poco o niente. C'è chi ne tiene sei, chi dodici.\n#dodici mesi|12 × 1.100|13.200 €"),
    ("Hai figli, o uno stipendio solo in casa","se si ferma quello, si ferma tutto: di solito si sta più vicino a sei"),
    ("Hai due stipendi, o vivi con i tuoi","conta solo la parte che resterebbe scoperta. A volte bastano due mesi"),
    ("Vendi perché ti servono i soldi, proprio nel giorno del calo","mettiamo che ti servano 1.000 € e che i prezzi siano scesi del 30%. Dividi, per sapere quanto valevano prima i pezzi che vendi.\n#di ogni euro resta|1 − 30%|0,70\n#vendi pezzi che valevano|1.000 ÷ 0,70|1.428,57 €\nQuei pezzi non risalgono più insieme agli altri"),
    ("Domani potresti guadagnare di meno, o di più","l'incertezza da sola fa mettere via. Mettiamo 1.000 € oggi, e domani 600 o 1.400, con la stessa probabilità: in media sempre 1.000. Quello che metti via non rende niente. Un euro in più vale di più quando ne spendi pochi: mettiamo 1 diviso quello che spendi. Metti via finché un euro vale uguale oggi e domani. Prova con 74,46 €.\n#un euro oggi|1 ÷ (1.000 − 74,46)|0,00108\n#un euro domani, in media|(1 ÷ (600 + 74,46) + 1 ÷ (1.400 + 74,46)) ÷ 2|0,00108\nCon 1.000 € sicuri anche domani, metteresti via zero")],
   "All'università si chiama **risparmio precauzionale**. Il valore di un euro in più è l'**utilità marginale**. Se sale sempre più in fretta quando spendi poco, chi è incerto mette via di più: Kimball, nel 1990, la chiama **prudenza**. L'economista Carroll, nel 1997, lo descrive come una scorta: chi ha entrate incerte ne tiene una e cerca di riportarla sempre allo stesso livello. Non averla è comune. Negli Stati Uniti, secondo uno studio della banca centrale del 2021, anche nel quarto di famiglie che guadagna di più, quasi una su quattro non ha tre mesi di spese a portata di mano. Su quanti mesi siano giusti gli studiosi discutono ancora: più ne tieni, meno rischi, ma quei soldi non crescono."),
  spiega(("Come si trova quanto puoi investire?",["parti dal saldo e togli le spese già decise","togli i mesi di spese che vuoi da parte"]),
   ("Perché non basta dire «investo il 50%»?",["la percentuale non sa quali spese hai in arrivo","con lo stesso saldo, due persone possono investire cifre molto diverse"]),
   ("Che cosa rischia chi investe anche la riserva?",["di dover vendere proprio quando i prezzi sono bassi","la perdita, che sulla carta poteva rientrare, diventa definitiva"]),
   ("Ogni mese hai il 20% di probabilità di trovare lavoro. Quanto spesso resti fermo più di 5 mesi?",r"(1-0{,}20)^5","32,8%","Quasi una volta su tre.\n#non trovi, in un mese|1 − 20%|0,80\n#per cinque mesi di fila|0,80^5|32,8%"))],
 adesso="Prima do un compito a ogni euro. Investo solo quelli rimasti senza.",scena=[['auto','480 €'],['salvagente','tre mesi'],['portafoglio','6.000 €',1]],serve="Ba1.2.3",
 vero="Apri l'app della tua banca e cerca i movimenti degli ultimi tre mesi. Somma quello che è uscito e dividi per tre: è quanto costa un tuo mese. Poi scrivi le spese che hai già deciso. Con questi due numeri e il saldo, il conto è fatto.",
 fonti=[FEDS,KIMBALL,CARROLL,KROFT])

# ------------------------------------------------------------------ 2. il debito costa di sicuro, l'investimento forse rende
ck(1000*.09,90); ck(1000*.05,50); ck(50*.26,13); ck(50-13,37); ck(90-37,53); ck(37-90,-53); ck(90/.74,121.62); ck(9/.74,12.16); ck(-200-90,-290); ck(1500-1000,500)
ck(500*.05*.74,18.5); ck(-45+18.5,-26.5); ck(500*.06*.74,22.2); ck(-100-45,-145); ck(7.4/.74,10); ck(2000*.12-2000*.07*.74,136.4); ck(7/.74,9.46); ck(7*1.26,8.82); ck(1300*6*.10/12,65); ck((30*.74-20)/2,1.1); ck((30*.74-20*.74)/2,3.7); ck(5*.74,3.7)
L('Pi1',1,2,
 scommetti("Hai un debito di 1.000 € che costa il 9% l'anno, e 1.000 € da parte. Mettiamo che investiti rendano il 5%. Sul guadagno lo Stato prende il 26%. Esempio inventato.","Dopo un anno, quanti euro in più ti lascia chiudere il debito?",
  ["40 €: il 9% meno il 5%","53 €","Quasi niente: le due cose si compensano"],1,"53 €. Il debito ti costa 90 €. L'investimento ne dà 50, ma te ne restano 37. E poteva anche scendere.",esito="Sono"),
 guarda(barre([["Il debito al 9% ti costa",[[90,'c',"90 €"]],"90 €"],["Investire al 5% ti lascia",[[37,'m',"37 €"],[13,'g',"13 €"]],"37 €"],["Per pareggiare, al 12,16%",[[90,'m',"90 €"],[31.62,'g',"31,62 €"]],"90 €"]],max=121.62,leg=[['c',"interessi"],['m',"ti resta"],['g',"tasse"]]),None,None),
 fai('scelta',"Hai 1.000 € e un debito di 1.000 € al 9%. Se investi, può arrivare un anno buono, +5%, o uno cattivo, −20%. Tocca una scelta e guarda come finiscono tutti e due gli anni.","Scegli dove mettere i 1.000 €, poi trova il pareggio","-",
  scelte=dict(opz=[["Investo tutti i 1.000 €","Il debito resta lì, e lo pago piano piano","Nell'anno buono, dopo la tassa, guadagni 37 € e ne paghi 90 di interessi. In quello cattivo perdi 200 € e ne paghi altri 90.\n#anno buono|37 − 90|−53 €\n#anno cattivo|−200 − 90|−290 €",0],
    ["Metà e metà","500 € sul debito, 500 investiti","Metà debito costa 45 €. Metà investimento, dopo le tasse, dà 18,50 €.\n#anno buono|18,50 − 45|−26,50 €\n#anno cattivo|−100 − 45|−145 €",0],
    ["Chiudo il debito","Tutti i 1.000 € vanno lì","Non paghi più interessi, e non rischi niente. L'anno buono e quello cattivo finiscono uguali: non guadagni e non perdi.",1]],
   difendi=d3("Un amico dice: «Il mio debito costa solo il 7,4%». Quanto deve rendergli un investimento per pareggiare, dopo le tasse del 26%?",[("Il 10%",1),("Il 7,4%","È il pareggio solo se sul guadagno non paghi tasse.\n#gli resterebbe|7,4% × 0,74|5,48%"),("Il 9,32%","Hai aggiunto il 26% a 7,4. Ma la tassa si toglie dal guadagno, che è più grande.\n#gli resterebbe|9,32% × 0,74|6,9%")],"Di ogni euro guadagnato ne restano 74 centesimi. Dividi, per sapere quanti euro servono.\n#per pareggiare|7,4% ÷ 0,74|10%"))),
 domanda("Hai 2.000 € e un prestito di 2.000 € al 12%. Un'amica ti dice: «Investili, rendono il 7%». Mettiamo che abbia ragione, e che la tassa sul guadagno sia il 26%. In un anno, quanto ti lascia in più chiudere il prestito?",
  [("136,40 €",1),("100 €","-"),("203,60 €","-")],"-","-"),
 nome("Tasso di pareggio","-",
  [("con i numeri",r"\A{12{,}16\%}=\dfrac{\B{9\%}}{1-\C{26\%}}"),("con le lettere",r"\A{r^*}=\dfrac{\B{d}}{1-\C{t}}")],
  [("r*","quanto deve rendere l'investimento, prima delle tasse, per pareggiare"),("d","quanto costa il debito in un anno"),("t","la parte del guadagno che va allo Stato: 26% nel 2026")],conto="Sono",
  esame=[("rendimento netto: quello che resta dopo le tasse","after-tax return"),("tasso di pareggio: quello che rende uguali due scelte","break-even rate"),("estinzione anticipata: chiudere un debito prima della scadenza","early repayment")],
  regole=dict(anno=2026,x=["Sul guadagno di azioni e fondi lo Stato prende il 26%. Per i titoli di Stato, cioè i prestiti che fai allo Stato, è il 12,5%.","Un prestito al consumo lo puoi chiudere quando vuoi. Se lo chiudi tutto in una volta, e sono al massimo 10.000 €, la penale è zero. La **penale** è quello che la banca può chiederti perché chiudi prima.","Se chiudi prima ti spetta anche una riduzione delle spese pagate all'inizio, in proporzione al tempo che manca. Le imposte restano fuori.","Sopra i 10.000 € la penale è al massimo l'1% di quello che ridai. Scende allo 0,5% se manca un anno o meno.","In media, da ottobre a dicembre 2026, un prestito personale costa il 12,08% l'anno."],fonti=[VENTISEI,CHIUDERE,CHIUDERE2,TASSI])),
 piana=d3("Hai un debito di 400 € al 10% l'anno. Lo chiudi oggi, invece che tra un anno. Quanti euro di interessi non paghi?",[("40 €",1),("10 €","-"),("400 €","-")],"-","-"),
 tosta=d3("Hai un debito di 500 € al 7%. Un'app ti propone un investimento «che rende il 6% senza rischi». La tassa sul guadagno è il 26%. Quanto dovrebbe rendere, prima delle tasse, per pareggiare il debito?",
  [("Il 9,46%",1),("Il 7%","-"),("L'8,82%","-")],"-","-"),
 fondo=[perche("Da dove viene il 12,16%?",["il debito resta intero per un anno, e costa la parte d","l'investimento rende la parte r, e sul guadagno paghi la parte t","per ora non c'è rischio: r si sa già"],
   [(r"C\,d","C sono i tuoi soldi. Chiudendo il debito risparmi questa cifra, e sul risparmio non paghi tasse"),
    (r"C\,r\,(1-t)","investendo ti resta questa: il guadagno, meno la tassa"),
    (r"C\,r^*(1-t)=C\,d","il pareggio è il punto in cui le due cifre sono uguali"),
    (r"r^*=\dfrac{d}{1-t}","C sparisce: il pareggio è lo stesso con 100 € o con 100.000"),
    (r"E(r)\,(1-t)-d>0","con il rischio non basta: E(r) è il rendimento medio che ti aspetti. La differenza deve pagarti anche per il rischio")],
   "Prova con le azioni, tassate al 26%, e con i titoli di Stato, al 12,5%.\n#prestito al 9%, contro azioni|9% ÷ 0,74|12,16%\n#prestito al 9%, contro titoli di Stato|9% ÷ (1 − 12,5%)|10,29%\n#mutuo al 3%, contro azioni|3% ÷ 0,74|4,05%\nCon il rischio il conto peggiora ancora. Mettiamo due anni ugualmente probabili, uno a +30% e uno a −20%.\n#la media, prima delle tasse|(30% − 20%) ÷ 2|5%\n#l'anno buono, dopo la tassa|30% × 0,74|22,2%\n#la media, dopo la tassa|(22,2% − 20%) ÷ 2|1,1%\n#se il 5% fosse sicuro|5% × 0,74|3,7%\nLa tassa arriva quando guadagni. Quando perdi, nessuno te la ridà subito. Per questo il 5% medio lascia l'1,1% e non il 3,7%.",
   "Con t = 0 il pareggio è il tasso del debito. Più la tassa è alta, più il pareggio sale. E se lo Stato ti ridesse il 26% anche delle perdite? L'anno cattivo peserebbe meno.\n#l'anno cattivo|−20% × 0,74|−14,8%\n#la media|(22,2% − 14,8%) ÷ 2|3,7%\nLo Stato prenderebbe una parte del guadagno e una parte del rischio. Domar e Musgrave lo mostrarono nel 1944: una tassa così può perfino spingere a rischiare di più."),
  quandono("Quando tenere il debito può avere senso","Chiudere un debito al 9% vale come un guadagno del 9%, senza rischio e senza tasse. Sotto certi tassi cambia.",
   [("Un mutuo al 3%","il pareggio è più basso.\n#deve rendere|3% ÷ 0,74|4,05%\nInvestire può rendere di più, ma non è sicuro: qui conta quanto rischio vuoi"),
    ("Per chiuderlo useresti la riserva","di solito meglio di no. Se poi si rompe qualcosa, rischi di chiedere un prestito nuovo, forse più caro"),
    ("C'è una penale","mettila nel conto. Mettiamo un debito di 15.000 € e una penale dell'1%.\n#la penale|15.000 × 1%|150 €\n#un anno di interessi al 9%|15.000 × 9%|1.350 €"),
    ("Hai più debiti","si parte da quello con il tasso più alto, non da quello più grande"),
    ("È un prestito a tasso zero","non risparmi niente a chiuderlo prima. Controlla solo che non ci siano spese")],
   "A volte chiudere un debito in anticipo costa. Negli Stati Uniti tre economisti hanno guardato chi versava soldi in più sul mutuo invece di metterli in un piano pensione con lo sconto sulle tasse. Per circa 38 su 100 di quelle famiglie era la scelta sbagliata. Per esempio, su ogni dollaro spostato perdevano da 11 a 17 centesimi. Decide il confronto tra i tassi, dopo le tasse. Resta aperta una domanda: quanto vale la tranquillità di non avere debiti? Quella nessuna formula la misura."),
  spiega(("Come si confrontano un debito e un investimento?",["quanto costa il debito in un anno, contro quanto resta dell'investimento dopo le tasse","il primo è certo, il secondo no"]),
   ("Che cos'è il tasso di pareggio?",["quanto deve rendere l'investimento perché le due scelte finiscano uguali","è il tasso del debito diviso 1 meno la tassa"]),
   ("Perché con il rischio il pareggio non basta?",["la tassa colpisce i guadagni, e non ti ridà subito niente sulle perdite","chi rischia vuole essere pagato per farlo"]),
   ("Un prestito costa il 5%. La tassa sul guadagno è il 12,5%. Quanto deve rendere un titolo di Stato per pareggiare?",r"\dfrac{5}{1-0{,}125}","5,71%","Il titolo di Stato paga meno tasse, quindi il pareggio è più basso.\n#di ogni euro resta|1 − 12,5%|0,875\n#il pareggio|5% ÷ 0,875|5,71%"))],
 adesso="Guardo il tasso del debito. Per batterlo devo guadagnare di più, e dopo le tasse.",scena=[['contratto','debito al 9%'],['grafico','o la Borsa?',1]],serve="Ba1.5.1",
 vero="Prendi il contratto di un prestito, o l'estratto conto della carta di credito. Cerca la sigla **TAN**: dice quanti interessi paghi in un anno. Dividilo per 0,74, e sai quanto dovrebbe rendere un investimento per batterlo.",
 fonti=[TASSI,CHIUDERE,CHIUDERE2,VENTISEI,AMROMIN,DOMAR])

# ------------------------------------------------------------------ 3. la percentuale tradotta in euro
ck(1500*.3,450); ck(300/.3,1000); ck(1500*.5,750); ck(1500*(1-.3376),993.6); ck(1500*.3376,506.4); ck(240/.4,600); ck(600/.5,1200); ck(15/.3,50); ck(10+23,33); ck(450/200,2.25)
ck(1-90/120,.25); ck(1-84/120,.3); ck(8000*.3/200,12); ck(500/.6,833.33); ck((300-1000*.1)/.3,666.67)
L('Pi1',1,3,
 scommetti("Hai 1.500 € che non ti servono per almeno 5 anni. Li metti in azioni di tutto il mondo, cioè in piccoli pezzi di tante aziende. Il prezzo di quei pezzi cambia ogni giorno. Un mese dopo apri l'app e leggi: −30%. Esempio inventato.","Quanti euro sono spariti?",
  ["30 €","150 €","450 €"],2,"450 €. Sul telefono erano 1.500, adesso sono 1.050. È più di due mesi di risparmi, se metti via 200 € al mese.",esito="Sono"),
 guarda(barre([["Oggi",[[1500,'m',"1.500 €"]],""],["Cala del 30%",[[1050,'m',"1.050 €"],[450,'c']],"perdi 450 €"],["Marzo 2020",[[993.6,'m',"993,60 €"],[506.4,'c']],"perdi 506,40 €"],["Si dimezza",[[750,'m',"750 €"],[750,'c']],"perdi 750 €"]],max=1500,leg=[['m',"quello che resta"],['c',"quello che perdi"]]),None,None),
 fai('leva',"Mettiamo che tu regga una perdita di 300 € e non di più. Le azioni scendono del 30%. Quanto puoi investire al massimo? Parti da tutti i 1.500 €. Hai vinto quando la perdita sta tra 295 e 300 €.","Abbassa la cifra finché la perdita è quella che reggi","-",ob="perdita tra 295 e 300 €",
  leva=dict(nome="Investi",min=0,max=1500,step=10,da=1500,u='e0',calc=dict(p="x*0.3"),val=[["Se scende del 30%, perdi","p","e0"],["Restano sul conto","1500-x","e0"]],ok="abs(p-297.5)<2.6",a=1000,
   fig=barre([["Investi",[["x-p",'m'],["p",'c']],"{x|e0}"],["Se scende della metà, perdi",[["x/2",'c']],"{x/2|e0}"]],max=1500,leg=[['m',"quello che resta"],['c',"quello che perdi"]]))),
 domanda("Un'amica regge una perdita di 240 €. Prima di investire vuole contare un calo del 40%. Quanto può investire al massimo?",
  [("600 €",1),("400 €","-"),("96 €","-")],"-","-"),
 nome("Perdita sostenibile","-",
  [("con i numeri",r"\A{1.000}=\dfrac{\B{300}}{\C{0{,}30}}"),("con le lettere",r"\A{I}=\dfrac{\B{L}}{\C{D}}")],
  [("I","quanto investi al massimo"),("L","quanti euro reggi di perdere"),("D","il calo che vuoi contare: 0,30 è il 30%")],conto="Sono",
  esame=[("perdita sostenibile: i soldi che puoi perdere senza dover cambiare la tua vita","capacity for loss"),("tolleranza al rischio: quanto calo riesci a guardare senza vendere","risk tolerance"),("calo massimo: la discesa più grande da un punto alto al punto basso che viene dopo","maximum drawdown")]),
 piana=d3("Investi 800 €. Il prezzo scende del 25%. Quanti euro perdi?",[("200 €",1),("25 €","-"),("600 €","-")],"-","-"),
 tosta=d3("Hai 2.000 € liberi. Una parte la metti in azioni, il resto lo lasci sul conto. Vuoi che, se le azioni perdono metà, ti restino in tutto almeno 1.400 €. Quanto metti in azioni, al massimo?",
  [("1.200 €",1),("700 €","-"),("1.000 €","-")],"-","-"),
 fondo=[perche("Come si misura un calo?",["\\(P_t\\) è il prezzo nel giorno t","il calo si conta dal prezzo più alto visto fino a quel giorno, non da quello di partenza","C sono tutti i soldi che hai liberi, L la perdita più grande che reggi"],
   [(r"D_t=1-\dfrac{P_t}{\max_{s\le t}P_s}","il calo nel giorno t: quanto manca al punto più alto toccato prima"),
    (r"D=\max_t D_t","il **calo massimo**: il più grande di tutti quelli del periodo"),
    (r"I\cdot D\le L","quello che investi, per il calo, non deve superare la perdita che reggi"),
    (r"I=\dfrac{L}{D}","la cifra massima"),
    (r"w=\dfrac{I}{C}=\dfrac{L}{C\,D}","la stessa cosa come parte dei tuoi soldi: w è il peso delle azioni")],
   "Mettiamo cinque prezzi di fila, cioè 100, 120, 90, 108 e 84.\n#dal punto alto, 120, a 90|1 − 90 ÷ 120|25%\n#dal punto alto, 120, a 84|1 − 84 ÷ 120|30%\nIl calo massimo è il 30%, anche se dalla partenza hai perso molto meno.\n#dalla partenza|1 − 84 ÷ 100|16%\nAdesso il peso. Mettiamo 2.500 € liberi e una perdita di 300 €.\n#quanto investi|300 ÷ 0,30|1.000 €\n#il peso delle azioni|1.000 ÷ 2.500|40%",
   "Se D è 1, cioè perdi tutto, investi al massimo L. È il caso prudente per un'azienda sola, che può fallire. Più D è piccolo più la formula ti fa investire: per questo non si usa un calo troppo ottimista."),
  quandono("Reggere con il portafoglio, reggere con la testa","Sono due cose diverse, e vale la più piccola.",
   [("Capacità: quanto puoi perdere","è un conto. Dipende da stipendio, riserva e date"),
    ("Tolleranza: quanto calo sopporti","è un carattere. C'è chi ha tanti soldi e per un calo piccolo non dorme"),
    ("Capacità alta, tolleranza bassa","puoi permettertelo, ma venderesti. Investi quanto ti fa dormire"),
    ("Tolleranza alta, capacità bassa","non hai paura, ma quei soldi ti servono. Decide il conto, non il coraggio"),
    ("Perché il 2008 fu peggio del 2020","nel 2020 il calo durò poco più di un mese. Dal 2007 al 2009 durò più di un anno, con le banche in crisi. Per esempio, le azioni dei Paesi ricchi persero il 40,71% solo nel 2008, contate in dollari"),
    ("Se rifai il conto a ogni calo","diventa la **protezione a proporzione costante**. In azioni tieni sempre quello che puoi ancora perdere, diviso il calo. Mettiamo 1.000 € in azioni, 300 da perdere, e un primo calo del 10%.\n#in azioni ti restano|1.000 − 1.000 × 10%|900 €\n#puoi ancora perdere|300 − 100|200 €\n#in azioni puoi tenere|200 ÷ 0,30|666,67 €\nQuindi vendi mentre scende. E se il calo arriva tutto insieme? Mettiamo il 40%: la protezione si rompe, perché puoi perderne solo 300.\n#perdi|1.000 × 40%|400 €")],
   "La tolleranza si sposta. Da aprile 2008 a marzo 2009, nel pieno di una grande crisi, tre studiosi hanno chiesto ogni mese a un gruppo di investitori olandesi quanto rischio volevano. Nei mesi peggiori la risposta scendeva, poi tornava su. In media però non ridussero il rischio dei loro investimenti. Si discute ancora se la tolleranza sia un tratto stabile o un umore del momento. Una cosa puoi farla comunque: scrivi la tua cifra in un giorno tranquillo."),
  spiega(("Che cos'è la perdita sostenibile?",["i soldi che puoi perdere senza dover cambiare la tua vita","si dice in euro, non in percentuale"]),
   ("Perché il calo si conta dal punto più alto?",["perché è quello che vede chi ha comprato in quel momento","contarlo dalla partenza può nascondere una discesa grande"]),
   ("Che differenza c'è tra capacità e tolleranza?",["la capacità è un conto sui tuoi soldi, la tolleranza è quanto calo sopporti","vale la più piccola delle due"]),
   ("I prezzi sono 50, 80, 60, 72. Quanto è il calo massimo?",r"1-\dfrac{60}{80}","25%","Il punto più alto è 80, il più basso dopo è 60.\n#il calo|1 − 60 ÷ 80|25%\nDalla partenza invece il prezzo è salito: da 50 a 72."))],
 adesso="Ogni percentuale la traduco in euro. Poi decido quanto investire.",scena=[['montagneRusse','−30%'],['metro','quanti euro?',1]],serve="Ba2.2.1",
 vero="Cerca su internet la scheda di un fondo di azioni, cioè una cassa comune che ne compra tante. Apri il grafico più lungo che c'è. Trova un punto alto e il punto più basso che viene dopo. Leggi la percentuale tra i due, e moltiplicala per la cifra che pensavi di investire. Quella è una perdita già successa a qualcuno.",
 fonti=[MSCI,MSCI08,HOFFMANN,PEROLD])

# ------------------------------------------------------------------ 4. quanti anni servono per risalire
ck(30/70,.4286,.0001); ck(1050*1.05**7,1477.46); ck(1050*1.05**8,1551.33); ck(math.log(1/.7)/math.log(1.05),7.31); ck(1050*1.05**2,1157.63); ck(1500-1157.63,342.37); ck(1050*1.05**10,1710.34)
ck(math.log(1/.8)/math.log(1.04),5.69); ck(math.log(2)/math.log(1.05),14.21); ck(1000*.8*1.04**5,973.32); ck(800*1.04**6,1012.26); ck(1000*1.05**10,1628.89); ck(1000*1.05**14,1979.93); ck(1000*1.05**15,2078.93)
ck(5000*.7*1.05**3,4051.69); ck(5000-4051.69,948.31); ck(948.31/200,4.74)
for T,z,p in((1,-.3125,.377),(10,-.988,.162),(30,-1.712,.043)): ck(-.05*T/(.16*T**.5),z,.001); ck(Phi(z),p,.001)
TRATTO=lambda a,z:[[round(a+(z-a)*i/8,4),round(1050*1.05**(a+(z-a)*i/8),2)] for i in range(9)]
ck(100*math.exp(.05-2.33*.16),72.41,.02); ck(100*math.exp(1.5-2.33*.16*30**.5),58.16); ck(math.log(1/.7)/math.log(1.05/1.02),12.3)
L('Pi1',1,4,
 stima("Investi 1.500 € in azioni di tutto il mondo, e perdono subito il 30%: sul telefono leggi 1.050 €. Mettiamo che da lì in poi crescano del 5% ogni anno, senza altri cali. È un'ipotesi dell'esempio, non una promessa.","Dopo quanti anni rivedi i tuoi 1.500 €?",1,15,.5,7.3,1,"anni",
  "Più di sette. Non sei, cioè 30 diviso 5: il 30% era su 1.500 €, il 5% si conta su 1.050.",esito="Ce ne vogliono"),
 guarda(fig('linee',x=[0,10],y=[900,1800],s=[["","c",TRATTO(0,2)],["","g",TRATTO(2,7.3128)],["","m",TRATTO(7.3128,10)]],yl=[[1500,"i tuoi 1.500 €"]],punti=[[0,0,"1.050 €"],[2,0,"dopo 2 anni"],[7.3128,1,"in pari: 7,3 anni"],[10,2,"1.710 €"]],xl=[[0,"oggi"],[2,"2"],[5,"5"],[10,"10 anni"]],lab="Da 1.050 euro, al 5 per cento l'anno, si torna a 1.500 dopo più di sette anni"),None,None),
 fai('abbina',"Quattro obiettivi, quattro posti dove tenere i soldi intanto. Guarda quanto manca al giorno in cui ti servono. Hai vinto con quattro coppie giuste.","Dai a ogni obiettivo il posto dove i soldi aspettano","-",
  coppie=[["La patente, tra 10 mesi","Il conto corrente: li usi un po' alla volta","Le guide e l'esame si pagano a pezzi, e presto. Sul conto li prendi quando vuoi."],["Un viaggio, tra due anni","Un conto deposito che scade prima: li ritrovi interi","Tieni i soldi fermi fino a una data. Se scade prima del viaggio, li hai tutti, con un po' di interesse."],["L'anticipo per la casa, tra quattro anni","Un titolo di Stato che finisce tra tre: la cifra che ti ridà è scritta","Finisce un anno prima della casa. Se lo tieni fino in fondo, sai già quanto ti ridà."],["La pensione, tra trent'anni","Azioni di tutto il mondo: scendono, ma c'è tempo","In trent'anni un calo ha molto tempo per rientrare. Non è sicuro, ma è successo spesso."]]),
 domanda("Metti 1.000 € in un fondo e perde il 20%. Mettiamo che poi cresca del 4% ogni anno. Quando torni a 1.000 €?",
  [("Tra il quinto e il sesto anno",1),("Al quinto anno preciso","-"),("Tra il quarto e il quinto anno","-")],"-","-"),
 nome("Orizzonte","-",
  [("quanto hai dopo un po'",r"\A{1.551{,}33}=\B{1.050}\times\C{1{,}05}^{\D{8}}"),("con le lettere",r"\A{V}=\B{P}\,\C{(1+g)}^{\D{n}}")],
  [("V","quanto hai dopo n anni"),("P","quanto ti è rimasto dopo il calo"),("g","quanto cresce in un anno: 5% in questo esempio"),("n","gli anni che passano")],conto="Ce ne vogliono",
  esame=[("orizzonte: il tempo che manca a quando ti servono i soldi","time horizon"),("tempo di recupero: quanto ci vuole per tornare alla cifra di partenza","recovery time"),("diversificazione nel tempo: l'idea che tanti anni rendano sicure le azioni","time diversification")]),
 piana=d3("Avevi 200 €, ne restano 160. Di quanto devono crescere, per tornare a 200?",[("Del 25%",1),("Del 20%","-"),("Del 40%","-")],"-","-"),
 tosta=d3("Ti servono 2.000 € tra dieci anni. Li investi e perdono subito metà. Mettiamo che poi crescano del 5% ogni anno. Tra dieci anni ci sono tutti?",
  [("No, mancano circa 371 €",1),("No, mancano 500 €","-"),("Sì: dieci anni al 5% fanno il 50%","-")],"-","-"),
 fondo=[perche("Quanti anni servono per risalire?",["c è il calo: 0,30 vuol dire −30%","dopo il calo i soldi crescono ogni anno della stessa parte g, sempre","non aggiungi e non togli niente. Costi e tasse sono fuori dal conto"],
   [(r"V_0(1-c)(1+g)^n=V_0","\\(V_0\\) sono i soldi di partenza. Cerchi gli anni n che li riportano lì"),
    (r"(1+g)^n=\dfrac{1}{1-c}","dividi per \\(V_0\\): il risultato non dipende da quanti soldi hai"),
    (r"n=\dfrac{\ln\frac{1}{1-c}}{\ln(1+g)}","il logaritmo ln tira giù l'esponente, e n resta da solo"),
    (r"P(R_T<0)=\Phi\!\left(-\dfrac{\mu\sqrt T}{\sigma}\right)","se la crescita non è sempre uguale serve la probabilità. \\(R_T\\) è la crescita di T anni, misurata con il logaritmo: così gli anni si sommano. \\(\\mu\\) è la crescita media di un anno, \\(\\sigma\\) quanto oscilla, T gli anni, \\(\\Phi\\) l'area sotto la curva a campana")],
   "Prova con −30% e 5% l'anno, con −20% e 4%, con −50% e 5%.\n#−30%, poi 5% l'anno|ln(1 ÷ (1 − 30%)) ÷ ln(1,05)|7,31 anni\n#−20%, poi 4% l'anno|ln(1 ÷ (1 − 20%)) ÷ ln(1,04)|5,69 anni\n#−50%, poi 5% l'anno|ln(1 ÷ (1 − 50%)) ÷ ln(1,05)|14,21 anni\nAdesso l'ultima riga. Mettiamo una crescita media del 5% che oscilla del 16%.\n#dopo un anno|0,05 ÷ 0,16|0,3125\n#dopo 30 anni|0,05 × 30^(1 ÷ 2) ÷ 0,16|1,71\nPer esempio, sotto −0,3125 c'è il 37,7% dell'area della campana, sotto −1,71 il 4,3%. Sono le probabilità di essere in perdita. Scendono, ma non arrivano a zero.",
   "Se g è zero non torni mai pari. La campana suppone anni indipendenti e crisi rare: nella realtà i crolli grandi capitano più spesso."),
  quandono("Il tempo rende sicure le azioni?","È una delle discussioni più lunghe della finanza. Hanno ragione un po' tutti e due.",
   [("Sì, perché perdere diventa meno probabile","per esempio, con i numeri di prima si passa dal 37,7% di un anno al 4,3% di trenta"),
    ("No, perché se perdi puoi perdere di più","più anni vuol dire anche più tempo per allontanarsi. Mettiamo la stessa campana, che sale in media del 5% e oscilla del 16%. Per esempio, il caso peggiore su cento sta 2,33 oscillazioni sotto la media.\n#la crescita di un anno|0,05 − 2,33 × 0,16|−0,323\n#di 100 € ne restano|100 × e^(−0,323)|72,40 €\n#la crescita di 30 anni|30 × 0,05 − 2,33 × 0,16 × 30^(1 ÷ 2)|−0,542\n#di 100 € ne restano|100 × e^(−0,542)|58,16 €\nIl numero e, quello dei logaritmi ln, riporta la crescita in euro. L'economista Samuelson lo disse nel 1963: ripetere una scommessa rischiosa non la rende sicura"),
    ("Con più anni conviene avere più azioni?","nel modello di Samuelson del 1969 no. Se gli anni sono indipendenti, e la paura di rischiare non cambia con la ricchezza, la parte giusta è la stessa a 1 anno e a 30. Chi non è d'accordo risponde che un giovane ha davanti tanti stipendi, e può recuperare lavorando"),
    ("Che cosa dicono i dati","per esempio, in uno studio del 2022 su 39 Paesi ricchi, chi tiene per 30 anni le azioni del proprio Paese finisce circa nel 12% dei casi con meno potere d'acquisto di prima. Guardando solo gli Stati Uniti succede molto meno"),
    ("Quindi dieci anni bastano?","spesso sono bastati, non sempre. In Giappone l'indice delle grandi aziende, senza contare i dividendi, è tornato al massimo del 1989 solo nel 2024. Chi ha una data fissa si avvicina con meno azioni"),
    ("Sei di nuovo a 1.500 €, ma i prezzi sono saliti","con gli stessi euro compri meno cose. Mettiamo che, dopo lo stesso −30%, i prezzi salgano del 2% l'anno.\n#la crescita vera|1,05 ÷ 1,02 − 1|2,94%\n#gli anni|ln(1 ÷ (1 − 30%)) ÷ ln(1,05 ÷ 1,02)|12,3\nPer ricomprare le stesse cose servono più di dodici anni, non sette")],
   "Su un punto sono d'accordo: se la data è vicina, un calo grande può non fare in tempo a rientrare. Per questo i documenti dei fondi di azioni di solito consigliano di tenerli almeno cinque anni."),
  spiega(("Che cos'è l'orizzonte?",["il tempo che manca a quando ti servono i soldi","ogni obiettivo ha il suo"]),
   ("Perché −30% e poi 5% l'anno non fanno sei anni?",["il 30% si calcola sulla cifra di prima, il 5% su quella rimasta","serve un +42,9%, non un +30%"]),
   ("Il tempo toglie il rischio delle azioni?",["perdere diventa meno probabile, ma non impossibile","se perdi, la perdita può essere più grande"]),
   ("Perdi il 40%. Poi cresci del 6% ogni anno. Quanti anni servono?",r"\dfrac{\ln(1/0{,}6)}{\ln 1{,}06}","8,77 anni","#ti resta|1 − 40%|60%\n#gli anni|ln(1 ÷ 60%) ÷ ln(1,06)|8,77\nPer la prova, mettiamo 1.000 €.\n#dopo il calo|1.000 − 1.000 × 40%|600 €\n#dopo 9 anni|600 × 1,06^9|1.013,69 €"))],
 adesso="Prima scrivo quando mi servono. Poi scelgo dove tenerli.",scena=[['calendario','tra 2 anni'],['montagna','tra 10 anni',1]],serve="Ba2.1.4",
 vero="Apri le note del telefono e scrivi: «**I soldi.** Non mi servono per almeno 5 anni. Se ne perdo metà, sono … €, e li reggo.» Metti la tua cifra al posto dei puntini. È la prima riga della lista da guardare prima di premere «compra»: se ti servono prima, la riga non torna, e quei soldi non sono da azioni.",
 fonti=[SAMUELSON,VITA,TRENTANNI,TRENTANNI2,NIKKEI])
