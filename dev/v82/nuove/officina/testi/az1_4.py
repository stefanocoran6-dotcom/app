"""Az1, capitolo 4, «È più forte delle altre?». Il castello: dentro lo stesso settore, perché un'azienda guadagna più delle altre, e per quanto.
Che cosa invecchia: i margini di Hermès e Kering (bilanci di febbraio), il ROE di Apple (bilancio di ottobre), le tasse al 26%.
Bici, zaini, palestra e supermercati sono inventati, come Velonda e Pedalta. Nella 2 i conti del ROE sono senza tasse, ed è scritto."""
from scrivi import *
HERMES=("Hermès, risultati del 2025, 12 febbraio 2026","https://live.euronext.com/en/products/equities/company-news/2026-02-12-hermes-international-2025-full-year-results")
KERING=("Kering, risultati del 2025","https://www.nasdaq.com/press-release/kering-2025-results-sequential-improvement-unlocking-next-phase-sustainable")
GOOGLE=("Bloomberg, i 20 miliardi pagati da Google ad Apple nel 2022, 1° maggio 2024","https://www.bloomberg.com/news/articles/2024-05-01/google-s-payments-to-apple-reached-20-billion-in-2022-cue-says")
APPLE=("Apple, conti dell'anno chiuso il 27 settembre 2025","https://s2.q4cdn.com/470004039/files/doc_earnings/2025/q4/filing/10K-Q4-2025-as-filed.pdf")
NOKIA=("Microsoft, l'accordo per comprare i telefoni di Nokia, 3 settembre 2013","https://news.microsoft.com/source/2013/09/03/microsoft-to-acquire-nokias-devices-services-business-license-nokias-patents-and-mapping-services/")
NOKIAQ=("Reuters, Nokia dal 40% al 15% dei telefoni, settembre 2013","https://www.voanews.com/a/reu-microsoft-swallows-nokia-handset-business-for-7-point-2-billion-dollars/1742333.html")

# ------------------------------------------------------------------ 1. la distanza
ck(900-700,200); ck(700-400,300); ck(700-150-400,150); ck(900-150-700,50); ck(700-200-400,100); ck(900-200-700,0)
ck(120-35-90,-5); ck(80-35-40,5); ck(100-35-75,-10); ck(420-(500-450)-10-260,100); ck(420-60-260,100)
ck(80-30-40,10); ck(160-30-110,20); ck(110-30-85,-5)
L('Az1',4,1,
 scommetti("Due aziende inventate fanno bici. Per quella bellissima un cliente pagherebbe fino a 900 €, e farla costa 700 €. Per quella semplice pagherebbe fino a 700 €, e farla costa 400 €.","Le due aziende si contendono gli stessi clienti. Quale è più forte?",
  ["Quella della bici bellissima","Quella della bici semplice","Sono forti uguale"],1,
  "Quella della bici semplice. Tra il costo e quanto il cliente pagherebbe ci sono 300 €. Per la bella sono 200.",esito="È più forte"),
 guarda(barre([["Bici bella",[[700,'n','700'],[200,'g','200']],"900 €"],["Bici semplice",[[400,'n','400'],[300,'g','300']],"700 €"],["Bella a 750 €: le restano 50",[[700,'n','700'],[50,'m','50'],[150,'a','150']],"900 €"],["Semplice a 550 €: le restano 150",[[400,'n','400'],[150,'m','150'],[150,'a','150']],"700 €"]],max=900,
   leg=[['n',"farla costa"],['g',"la distanza"],['m',"resta all'azienda"],['a',"risparmia il cliente"]]),None,None),
 fai('scelta',"","","",scelte=dict(opz=[
   ["Alfa, lo zaino più bello","Il cliente pagherebbe fino a 120 €. Farlo costa 90 €","Per lasciare 35 € al cliente deve scendere sotto il suo costo.\n#il prezzo|120 − 35|85 €\n#le resta|85 − 90|−5 €",0],
   ["Beta, lo zaino semplice","Il cliente pagherebbe fino a 80 €. Farlo costa 40 €","Può lasciare 35 € al cliente, e guadagna ancora.\n#il prezzo|80 − 35|45 €\n#le resta|45 − 40|5 €",1],
   ["Gamma, la via di mezzo","Il cliente pagherebbe fino a 100 €. Farlo costa 75 €","Non è la più bella, e non è quella che costa meno.\n#il prezzo|100 − 35|65 €\n#le resta|65 − 75|−10 €",0]],
  difendi=d3("Rally protesta: «Ma il più bello è quello di Alfa!» Che cosa gli rispondi?",[("Beta ha più soldi da dividere",1),("A Beta basta costare poco","Costare poco non basta. Se il cliente pagasse al massimo 45 € per quello zaino, ci sarebbero solo 5 € da dividere: molto meno dei 35 che il rivale lascia al cliente.\n#la distanza sarebbe|45 − 40|5 €"),("Ai clienti non importa della bellezza","Importa eccome: per Alfa pagherebbero di più. Ma farlo costa ancora di più.")],"Prima guarda quanto c'è da dividere, poi come si divide.\n#Alfa|120 − 90|30 €\n#Beta|80 − 40|40 €\n#Gamma|100 − 75|25 €"))),
 domanda("Tre aziende guadagnano bene. Un rivale con tantissimi soldi vuole portare via i loro clienti. Quale vantaggio gli costa di più copiare?",
  [("Il programma dove i clienti tengono dieci anni di conti",1),("Uno sconto del 10% su tutto il catalogo","-"),("Un colore nuovo che quest'anno piace a tutti","-")],"-","-"),
 nome("Vantaggio competitivo","-",[("la bici semplice",r"\A{300}=\B{700}-\C{400}"),("la bici bella",r"\A{200}=\B{900}-\C{700}"),("con le lettere",r"\A{D}=\B{V}-\C{C}"),("D si divide in due",r"(V-P)+(P-C)")],
  [("D","la distanza: quanto c'è da dividere"),("V","il prezzo più alto che il cliente pagherebbe"),("C","quanto costa farla"),("P","il prezzo di vendita. Sopra c'è il risparmio del cliente, sotto il guadagno dell'azienda")],ritorno="La bici semplice ha 100 € in più da dividere. Può lasciarne di più al cliente, e guadagnare lo stesso.",
  esame=[("disponibilità a pagare: il prezzo massimo del cliente","willingness to pay"),("vantaggio competitivo che dura, detto anche fossato","economic moat"),("vincere costando meno","cost leadership"),("vincere valendo di più","differentiation"),("restare a metà strada","stuck in the middle")]),
 piana=d3("Per un tavolo un cliente pagherebbe fino a 300 €. Farlo costa 180 €, e il negozio lo vende a 250 €. Quanto resta al negozio?",[("70 €",1),("120 €","-"),("50 €","-")],"-","-"),
 tosta=d3("Per una lampada di Alfa i clienti pagherebbero fino a 500 €, e il prezzo è 450 €. Per quella di Beta pagherebbero fino a 420 €, e a Beta farla costa 260 €. Beta vuole i clienti di Alfa: deve far risparmiare a ognuno 10 € in più di quanto risparmia con Alfa. Quanto resta a Beta su ogni lampada?",
  [("100 €",1),("160 €","-"),("180 €","-")],"-","-"),
 fondo=[perche("Perché a metà strada si guadagna poco?",["i clienti scelgono dove risparmiano di più, rispetto al loro prezzo massimo","il risparmio lo decide il rivale più generoso: è S","costi e prezzi massimi non cambiano mentre si fa il conto"],
   [(r"V-P\ge S","il cliente compra da te solo se risparmia almeno S. V è il suo prezzo massimo, P il tuo prezzo"),(r"P=V-S","il prezzo più alto che puoi chiedere"),(r"P-C=(V-C)-S","quello che ti resta: la tua distanza, meno il risparmio che devi lasciare"),(r"V-C>S","guadagni solo se la distanza è più grande di S. Puoi arrivarci con C basso o con V alto. Chi non ha né l'uno né l'altro resta sotto")],
   "Prova con tre aziende e un risparmio S di 30 €. La prima costa poco: V vale 80 € e C 40 €. La seconda vale tanto: per esempio V fa 160 € e C 110 €. La terza sta a metà: mettiamo V a 110 € e C a 85 €.\n#la prima|80 − 40 − 30|10 €\n#la seconda|160 − 110 − 30|20 €\n#quella a metà|110 − 85 − 30|−5 €",
   "Stare a metà non è vietato: se costi quasi come la prima e vali quasi come la seconda, vinci tu. Succede di rado, perché le due strade chiedono scelte opposte."),
  quandono("Da dove può nascere un vantaggio","Di solito nasce da qui. La prova è sempre la stessa: quanto costerebbe a un rivale ricco averlo anche lui?",
   [("Costi più bassi","una fabbrica enorme, o un modo di lavorare che gli altri non sanno copiare"),("Un marchio","il cliente paga di più per lo stesso oggetto, perché si fida o perché lo vuole mostrare"),("Clienti legati, o più utili se sono tanti","cambiare costa tempo e soldi. Una chat senza amici dentro non serve a nessuno"),("Una cosa rara","una licenza, un brevetto, una miniera: ce n'è una sola")],
   "Un vantaggio si può anche pagare. Nel 2022, per esempio, Google versa ad Apple 20 miliardi di dollari. In cambio è il motore di ricerca già scelto quando accendi un iPhone. Chi non cambia impostazioni, e sono tanti, usa Google.\nQuindi quando vedi un vantaggio chiediti due cose: quanto costerebbe copiarlo, e quanto costa difenderlo. E un'azienda forte può avere un'azione troppo cara: il prezzo si guarda a parte."),
  spiega(("Che cos'è un vantaggio competitivo?",["il motivo per cui un'azienda guadagna più delle rivali, e per molto tempo","la distanza tra il costo e quanto il cliente pagherebbe è più grande"]),
   ("Perché non basta il prodotto migliore?",["se costa troppo farlo, resta poco da dividere"]),
   ("Quando un vantaggio dura?",["quando copiarlo costa troppo anche a un rivale ricco"]),
   ("Un cliente pagherebbe fino a 60 € per un casco. Farlo costa 35 €. Il rivale gli lascia un risparmio di 15 €. Quanto puoi guadagnare al massimo?",r"60-15-35","10 €","Prima il prezzo più alto che puoi chiedere, poi il costo.\n#il prezzo|60 − 15|45 €\n#ti resta|45 − 35|10 €"))],
 adesso="Vince chi ha più distanza tra quanto costa e quanto il cliente pagherebbe.",scena=[['bici','la bellissima',1],['metro','la distanza'],['castello']],serve="Az1.3.3",
 vero="Pensa a una cosa che ricompri sempre dalla stessa marca. Quanto dovrebbe costare in meno quella di un'altra, per farti cambiare? Quella cifra è il vantaggio della marca.",fonti=[HERMES,KERING,GOOGLE])

# ------------------------------------------------------------------ 2. il ROE e i debiti
ck((10-60*.05)/40*100,17.5); ck(10/100*100,10); ck((2-3)/40*100,-2.5); ck(2/100*100,2); ck(40*.1+60*.05,7)
ck((16-.04*100)/(200-100)*100,12); ck((16-.04*95)/(105)*100,11.62,.01); ck(5-.04*125,0); ck((16-.04*110)/90*100,12.89,.01); ck((5-.04*110)/90*100,.67,.01)
ck((8-80*.05)/20,.2); ck(15/300*300/250*250/120,.125); ck(9/120*120/80*80/45,.2); ck(9/120,.075); ck(80/45,1.78); ck(250/120,2.08); ck(112/73.7,1.52,.001); ck(5*.26,1.3)
L('Az1',4,2,
 scommetti("Due aziende hanno 100 € di macchine e merce ciascuna. Prima di pagare la banca guadagnano 10 € l'anno. La prima usa solo soldi dei **soci**, cioè dei proprietari, e a loro rende il 10%. La seconda ha 60 € prestati al 5%, e ai soci rende il 17,5%.","Quale delle due lavora meglio?",
  ["La seconda: ai soci rende di più","La prima: non ha debiti","Nessuna delle due: lavorano uguale"],2,
  "Lavorano uguale: stesse cose, stessi 10 €. Il 17,5% nasce dal prestito, e in un anno cattivo diventa una perdita.",esito="Lavora meglio"),
 guarda(fig('colonne',x=["buono","buono","cattivo","cattivo"],s=[["","a",[10,0,2,0]],["","l",[0,17.5,0,-2.5]]],et='p',max=20,min=-5,leg=[['a',"solo soldi dei soci"],['l',"con 60 € di debiti"],['c',"con i debiti, i soci perdono"]],lab="Quanto rendono i soldi dei soci. Anno buono: 10% senza debiti, 17,5% con i debiti. Anno cattivo: 2% senza debiti, meno 2,5% con i debiti"),None,None),
 fai('leva',"","","",leva=dict(nome="Debiti",min=0,max=150,step=5,da=0,u='e0',calc=dict(s="200-x",b="(16-0.04*x)/s",k="(5-0.04*x)/s"),
   val=[["Soldi dei soci","s","e0"],["ROE, anno buono","b","%1"],["ROE, anno cattivo","k","%1"]],ok="b>=0.12&k>=0",a=110,
   fig=fig('colonne',x=["anno buono","anno cattivo"],s=[["","l",["100*b","100*k"]]],et='p1',max=22,min=-4,linea=[12,"12%"],lab="Quanto rendono i soldi dei soci nell'anno buono e in quello cattivo"))),
 domanda("Due supermercati usano 100 € ciascuno, tra scaffali e merce. Alfa: 20 € dei soci e 80 prestati al 5%. Prima degli interessi guadagna 8 €, e il suo ROE è il 20%. Beta: 100 € dei soci, nessun debito, guadagna 12 €. Quale lavora meglio?",
  [("Beta: guadagna 12 € ogni 100 usati, Alfa 8",1),("Alfa: il suo ROE è il 20%, quello di Beta il 12%","-"),("Uguale: usano 100 € tutti e due","-")],"-","-"),
 nome("ROE","-",[("senza debiti",r"\A{10\%}=\dfrac{\B{10}}{\C{100}}"),("con i debiti",r"\A{17{,}5\%}=\dfrac{\B{10-3}}{\C{40}}"),("con le lettere",r"\A{ROE}=\dfrac{\B{U}}{\C{P}}"),("quanto pesano i debiti",r"\D{L}=\dfrac{100}{40}=2{,}5")],
  [("ROE","quanto rendono in un anno i soldi dei soci"),("U","l'utile: quello che resta dopo tutti i costi, interessi compresi"),("P","il patrimonio netto: i soldi dei soci"),("L","la **leva dell'azienda**: quante volte quello che possiede è più grande dei soldi dei soci. Senza debiti è 1")],ritorno="La seconda ha un utile più piccolo, 7 € invece di 10. Ma lo divide per 40 € dei soci, non per 100. Per questo il ROE sale, e l'azienda è uguale.",
  esame=[("ROE, redditività del capitale proprio","return on equity"),("leva dell'azienda: attivo diviso patrimonio","financial leverage, equity multiplier"),("rendimento del capitale investito","return on invested capital, ROIC"),("scomposizione di DuPont","DuPont analysis")]),
 piana=d3("I soci hanno messo 50 € in un'azienda. In un anno l'utile è 6 €. Quanto fa il ROE?",[("12%",1),("6%","-"),("8,3%","-")],"-","-"),
 tosta=d3("Velonda e Pedalta sono due aziende inventate di bici. Velonda possiede 250 milioni, di cui 120 dei soci, e ha 15 di utile: ROE 12,5%. Pedalta possiede 80 milioni, di cui 45 dei soci, e ha 9 di utile: ROE 20%. È merito dei debiti?",
  [("No: Pedalta ne usa meno di Velonda",1),("Sì: un ROE più alto viene dai debiti","-"),("Sì: possiede di più, rispetto ai soldi dei soci","-")],"-","-"),
 fondo=[perche("Da dove viene un ROE?",["U è l'utile, R i ricavi, A tutto quello che l'azienda possiede, P i soldi dei soci","D sono i debiti con le banche, i il tasso che chiedono","r è quanto rendono tutti i soldi usati, prima degli interessi. Nell'ultima riga i conti sono senza tasse, e tutti i debiti pagano interessi"],
   [(r"ROE=\dfrac{U}{R}\times\dfrac{R}{A}\times\dfrac{A}{P}","è l'**analisi DuPont**. Moltiplicando, R e A si semplificano e resta U diviso P"),(r"\dfrac{U}{R}\quad\text{e}\quad\dfrac{R}{A}","quanto resta di ogni euro di vendite, e quante vendite fa ogni euro posseduto. Queste due parlano di come lavora"),(r"\dfrac{A}{P}","la leva dell'azienda: parla solo di debiti"),(r"ROE=r+(r-i)\,\dfrac{D}{P}","i debiti alzano il ROE finché r è più grande di i. Se r scende sotto i, lo abbassano")],
   "Prova con Velonda, che per esempio ha 15 milioni di utile, 300 di ricavi, 250 di cose possedute, 120 dei soci.\n#di ogni euro venduto resta|15 ÷ 300|5%\n#vendite per euro posseduto|300 ÷ 250|1,2\n#la leva dell'azienda|250 ÷ 120|2,08\n#il ROE|5% × 1,2 × 2,08|12,5%\nE con l'azienda della lezione, quella con 60 € di debiti.\n#debiti per ogni euro dei soci|60 ÷ 40|1,5\n#anno buono|10% + (10% − 5%) × 1,5|17,5%\n#anno cattivo|2% + (2% − 5%) × 1,5|−2,5%",
   "Il confronto onesto è un altro: quanto rendono tutti i soldi usati, contro quanto renderebbero altrove con lo stesso rischio. Il primo si chiama **rendimento del capitale investito**, il secondo **costo del capitale**. L'azienda crea valore solo se il primo è più alto."),
  quandono("Quando il ROE inganna","Un ROE alto può venire da un'azienda brava, da tanti debiti, o da un patrimonio piccolo.",
   [("L'azienda ha appena preso un grosso prestito","il ROE sale prima che sia cambiato qualcosa nel lavoro"),("Anni di perdite hanno mangiato il patrimonio","basta un piccolo utile per fare un ROE enorme"),("Il patrimonio è sotto zero","il ROE non vuol dire più niente"),("È una banca","le banche hanno sempre tanti debiti: si confrontano solo tra loro")],
   "Apple, nell'anno chiuso a settembre 2025, per esempio, ha 112 miliardi di dollari di utile e circa 73,7 di patrimonio.\n#il ROE|112 ÷ 73,7|152%\nGuadagna tanto davvero. Ma il ROE è così alto anche per un altro motivo. Da anni usa molti soldi per ricomprare le proprie azioni: escono dalla cassa, e il patrimonio diventa più piccolo. Dividendo per un numero piccolo, viene un numero grande."),
  spiega(("Che cos'è il ROE?",["l'utile di un anno diviso i soldi dei soci"]),
   ("Perché i debiti lo fanno salire?",["i soci mettono meno soldi","la banca vuole meno di quanto i suoi soldi rendono nell'azienda"]),
   ("Quando i debiti lo fanno scendere?",["quando l'azienda rende meno degli interessi"]),
   ("Un'azienda usa 300 €: 100 dei soci e 200 prestati al 6%. Prima degli interessi guadagna 27 €. Quanto fa il ROE, senza tasse?",r"\dfrac{27-200\times6\%}{100}","15%","Prima paghi la banca, poi dividi per i soldi dei soci.\n#gli interessi|200 × 6%|12 €\n#ai soci|27 − 12|15 €\n#il ROE|15 ÷ 100|15%\n#senza debiti sarebbe|27 ÷ 300|9%"))],
 adesso="Un ROE alto può venire dai debiti: guarda sempre quanti ce ne sono.",scena=[['bilancia','soci e banca',1],['molla'],['specchio','identiche']],serve="Az1.4.1",
 vero="Cerca un'azienda che conosci su un sito di finanza. Trova il ROE, e accanto i debiti. Poi fai lo stesso con una rivale: il più alto dei due ha anche più debiti?",fonti=[APPLE])

# ------------------------------------------------------------------ 3. quanto dura
ck(100*.9**5,59.05); ck(100*.9**3,72.9); ck(100*.9**4,65.61); ck(100*.95**5,77.38); ck(59+7+7+8+9+10,100); ck(100*.8**5,32.77); ck(100*.95**10,59.87); ck(100*.9**12,28.24)
ck(200*.8,160); ck(200*.9,180); ck(20*300-4000,2000); ck(200*.81-200*.64,34); ck(1000000+300000-1050000,250000); ck((1000-120-50+250)/1000,1.08); ck(200*.81,162); ck(10+20/2**3,12.5)
L('Az1',4,3,
 stima("Una palestra ha 100 iscritti. Ogni anno se ne va 1 su 10 di quelli rimasti, e non si iscrive nessuno di nuovo.","Quanti ne restano dopo 5 anni?",0,100,1,59,5,"iscritti",
  "Circa 59. Ogni anno se ne va 1 su 10, ma di un gruppo sempre più piccolo.",esito="Ne restano"),
 guarda(fig('griglia',n=100,col=10,forma='persona',gruppi=[[59,'m'],[7,'n'],[7,'a'],[8,'l'],[9,'g'],[10,'c']],leg=[['c',"via il 1° anno: 10"],['g',"2°: 9"],['l',"3°: 8"],['a',"4°: 7"],['n',"5°: 7"],['m',"restano: 59"]],lab="Cento iscritti: 10 vanno via il primo anno, 9 il secondo, 8 il terzo, 7 il quarto, 7 il quinto. Ne restano 59"),None,None),
 fai('stima',"","","",parti=[
   dict(x="",meta="",fatto="Sembrano numeri piccoli, 1 su 10 o 1 su 20. Ripetuti tante volte, portano via quasi tutti. Conta anche ogni quanto si ripetono: un mese o un anno.",stime=[
     dict(q="Un'app ha 100 clienti, e ogni anno ne perde 2 su 10. Quanti ne restano dopo 5 anni?",min=0,max=100,step=1,giusto=33,vicino=6,unita="clienti",dopo="Ne restano 8 su 10, cioè 0,80, per cinque volte.\n#dopo 5 anni|100 × 0,80^5|32,77"),
     dict(q="Una banca ha 100 clienti, e ogni anno ne perde solo 1 su 20. Quanti ne restano dopo 10 anni?",min=0,max=100,step=1,giusto=60,vicino=7,unita="clienti",dopo="Ogni anno ne esce la metà che dalla palestra. Così per scendere a 60 ci vuole circa il doppio degli anni.\n#ne restano, ogni anno|1 − 1 ÷ 20|95%\n#dopo 10 anni|100 × 0,95^10|59,87"),
     dict(q="Un sito di film ha 100 abbonati, e ne perde 1 su 10 ogni mese. Quanti ne restano dopo un anno?",min=0,max=100,step=1,giusto=28,vicino=6,unita="abbonati",dopo="Sono mesi, non anni: 0,90 si moltiplica dodici volte.\n#dopo 12 mesi|100 × 0,90^12|28,24")]),
   dict(x="",meta="",fatto="Trattenere i clienti conviene due volte: pagano ancora, e l'anno dopo ne hai di più da cui partire.",titolo="La palestra, con e senza corso",conto=[
     scrivi("Senza il corso, quanti iscritti restano dopo un anno?",160,"iscritti",r=["Senza corso","160"],ok="#vanno via|200 × 20%|40\n#restano|200 − 40|160",no="Ne perdi 2 su 10. Quanti sono su 200?"),
     scrivi("E con il corso?",180,"iscritti",r=["Con il corso","180"],ok="#vanno via|200 × 10%|20\n#restano|200 − 20|180",no="Ne perdi 1 su 10. Quanti sono su 200?"),
     scrivi("Il corso è costato 4.000 €. Gli iscritti in più pagano 300 € l'uno. Quanto ti resta in più?",2000,"€",r=["In più, tolto il corso","2.000 €"],ok="#iscritti in più|180 − 160|20\n#pagano|20 × 300|6.000 €\n#tolto il corso|6.000 − 4.000|2.000 €",no="Trova gli iscritti in più, moltiplica per 300, poi togli il corso."),
     scrivi("Passa un altro anno, uguale al primo. Quanti iscritti in più hai adesso, grazie al corso?",34,"iscritti",r=["In più, dopo due anni","34",'tot'],ok="La differenza cresce da sola.\n#con il corso|180 × 90%|162\n#senza|160 × 80%|128\n#in più|162 − 128|34\n#tolto il corso, il secondo anno|34 × 300 − 4.000|6.200 €",no="Dai 180 ne perdi 1 su 10. Dai 160 ne perdi 2 su 10.")])]),
 domanda("Un'app di musica festeggia: «Quest'anno 300.000 nuovi abbonati!». A gennaio ne aveva 1.000.000, a dicembre 1.050.000. I nuovi sono rimasti tutti. Quanti abbonati di gennaio se ne sono andati, su 100?",
  [("25",1),("5","-"),("30","-")],"-","-"),
 nome("Tasso di abbandono","-",[("dopo 5 anni",r"\A{59}=\B{100}\times\C{0{,}90}^{5}"),("con le lettere",r"\A{N_n}=\B{N_0}\,(1-\C{a})^{n}")],
  [("N_n","quanti clienti restano dopo n anni"),("N_0","quanti erano all'inizio"),("a","il tasso di abbandono: 10%, quindi 1 − a fa 0,90"),("n","quanti anni passano")],conto="Ne restano",
  esame=[("tasso di abbandono","churn rate"),("quanto pagano oggi i clienti di un anno fa","net revenue retention, NRR"),("quanto dura un vantaggio","competitive advantage period"),("valore di un cliente per tutto il tempo che resta","customer lifetime value")]),
 piana=d3("Un giornale ha 200 abbonati. Ogni anno ne perde 1 su 10, e non ne arrivano di nuovi. Quanti ne ha dopo due anni?",[("162",1),("160","-"),("180","-")],"-","-"),
 tosta=d3("I clienti di un programma l'anno scorso hanno pagato in tutto 1.000.000 €. Quest'anno alcuni se ne vanno: 120.000 € in meno. Altri riducono: 50.000 € in meno. Altri comprano di più: 250.000 €. Su 100 € dell'anno scorso, quanti ne pagano oggi gli stessi clienti?",
  [("108 €",1),("88 €","-"),("125 €","-")],"-","-"),
 fondo=[perche("Quanto vale un cliente che resta?",["ogni anno se ne va una parte a dei clienti rimasti, sempre la stessa","ogni cliente lascia m euro di guadagno l'anno, dall'anno in cui arriva","si contano gli euro di oggi e quelli di domani come uguali"],
   [(r"N_n=N_0\,(1-a)^n","quelli che restano dopo n anni"),(r"1+(1-a)+(1-a)^2+\dots=\dfrac{1}{a}","sommando la parte che resta anno dopo anno: è la durata media di un cliente, in anni"),(r"W=\dfrac{m}{a}","quanto lascia in tutto un cliente: il guadagno di un anno per gli anni che resta"),(r"a\to\dfrac{a}{2}\ \Rightarrow\ W\to2W","se l'abbandono si dimezza, ogni cliente vale il doppio")],
   "Prova con un cliente che lascia 60 € l'anno.\n#con l'abbandono al 10%, resta anni|1 ÷ 10%|10\n#in tutto lascia|10 × 60|600 €\n#con l'abbandono al 5%, resta anni|1 ÷ 5%|20\n#in tutto lascia|20 × 60|1.200 €",
   "Nella realtà i clienti nuovi se ne vanno più in fretta di quelli vecchi, quindi la parte a non è sempre la stessa. E un euro tra dieci anni vale meno di un euro di oggi."),
  quandono("Quando i clienti rimasti pagano di più","Contare le persone non basta. Conta anche quanto paga chi resta.",
   [("Pochi vanno via, e chi resta compra di più","l'azienda cresce anche senza clienti nuovi"),("Pochi vanno via, ma tutti riducono","i clienti ci sono, i soldi scendono"),("Un cliente solo fa quasi metà delle vendite","se se ne va lui, la media non serviva a niente"),("I clienti restano perché non possono andarsene","se una legge o un rivale apre la porta, escono tutti insieme")],
   "Un vantaggio si consuma anche nei guadagni: i rivali copiano, e la differenza si riduce. Mettiamo che un'azienda tenga 30 € ogni 100 di vendite, e le rivali 10 €. Mettiamo che ogni anno la differenza si dimezzi.\n#la differenza, oggi|30 − 10|20 €\n#dopo un anno|20 ÷ 2|10 €\n#dopo due|10 ÷ 2|5 €\n#dopo tre|5 ÷ 2|2,50 €\n#l'azienda tiene|10 + 2,50|12,50 €\nPer questo le aziende forti spendono ogni anno per restare forti: prodotti nuovi, negozi, persone brave. Chi compra un'azione paga per i guadagni di tanti anni. Se ha pagato per dieci anni di vantaggio, e ne dura tre, ha pagato troppo."),
  spiega(("Che cos'è il tasso di abbandono?",["quanti clienti su cento se ne vanno in un anno"]),
   ("Perché dopo 5 anni non ne mancano 50?",["ogni anno il 10% si calcola su chi è rimasto","il gruppo è più piccolo, quindi escono in meno"]),
   ("Quando un vantaggio finisce?",["quando i clienti trovano di meglio, e andarsene costa poco"]),
   ("Un negozio online ha 1.000 clienti, e ne perde il 30% l'anno. Quanti ne restano dopo tre anni?",r"1.000\times0{,}70^3","343","Se ne perde il 30%, ne resta il 70%.\n#ne resta|100% − 30%|70%\n#dopo un anno|1.000 × 70%|700\n#dopo due|700 × 70%|490\n#dopo tre|490 × 70%|343"))],
 adesso="Un vantaggio dura quanto durano i clienti: guarda quanti se ne vanno.",scena=[['secchio','un buco piccolo',1],['clessidra','5 anni'],['porta']],serve="Az1.4.1",
 vero="Apri l'elenco dei tuoi abbonamenti: telefono, film, palestra. Per ognuno chiediti da quanti anni resti, e che cosa ti fa restare: ti piace, o cambiare è una fatica?",fonti=[NOKIA,NOKIAQ])

racconto('Az1',4,"Rally è il re di un castello, e tutti vogliono entrare. Un muro alto non basta: conta quanto costa scavalcarlo, e per quanti anni resta in piedi. Con le aziende si fanno le stesse domande.",
 ["capire perché il prodotto migliore può perdere","leggere quanto rende un'azienda ai soci, senza farti ingannare dai debiti","stimare quanto dura il vantaggio di un'azienda"])
consegna('Az1-4-1',"Scegli l'azienda che guadagna ancora","Tre aziende fanno zaini. Arriva un rivale straniero, e a ogni cliente fa risparmiare 35 € rispetto al suo prezzo massimo. Per non perdere clienti, le altre devono fare lo stesso. Quale guadagna ancora?")
consegna('Az1-4-2',"Trova quanti debiti portano il ROE almeno al 12%, senza perdite nell'anno cattivo","Un'azienda usa 200 €, tra soldi dei soci e debiti al 4%. Prima degli interessi guadagna 16 € nell'anno buono e 5 € in quello cattivo. Il **ROE** è l'utile diviso i soldi dei soci.","ROE almeno 12%, e mai sotto zero")
consegna('Az1-4-3',"Stima quanti clienti restano, poi prova a trattenerli")
consegna(('Az1-4-3',0),"Fai tre stime a occhio: quanti restano?","Tre aziende perdono clienti, ognuna con il suo ritmo. Non arriva nessuno di nuovo.")
consegna(('Az1-4-3',1),"Scopri se conviene spendere per trattenerli","Una palestra ha 200 iscritti, e ognuno paga 300 € l'anno. Ne perde 2 su 10 l'anno. Con un corso gratis ne perderebbe solo 1 su 10. Il corso costa 4.000 € l'anno.")
