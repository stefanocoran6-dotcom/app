"""Fo1, capitolo 4, «Quanto mi costa davvero?». La casa del rubinetto.
Che cosa invecchia: i costi medi dei fondi (ESMA ogni primavera, Morningstar ogni anno), le regole su chi può farsi pagare dai fondi (riforma europea bocciata il 12 novembre 2026: ricontrolla), il bollo e le tasse (ogni gennaio).
Le commissioni di 2, 3, 4 e 5 € sono inventate: in Italia, nell'estate 2026, andavano da zero a circa 4 €. I nomi delle banche non si scrivono."""
from scrivi import *
KID=("Regolamento delegato (UE) 2017/653, testo del 1° gennaio 2023: come si scrivono i costi nel documento","https://eur-lex.europa.eu/eli/reg_del/2017/653/2023-01-01")
DOCUMENTI=("Consob, i documenti da leggere prima dell'investimento","https://www.consob.it/web/investor-education/documenti-da-leggere-prima-dell-investimento")
FOGLIO=("Consob, richiamo di attenzione n. 2 del 28 febbraio 2019: il foglio annuale dei costi","https://www.consob.it/documents/1912911/1937993/ra_20190228_n_2.pdf")
FOGLIO2=("Consob, raccomandazione n. 1 del 7 maggio 2020","https://www.consob.it/documents/1912911/1979253/racc_20200507_01.pdf/66734fb6-a172-984b-caba-1b2d783ce2a7")
INTERM=("Consob, regolamento intermediari 20307/2018: incentivi e consulenza indipendente","https://www.consob.it/documents/1912911/1950567/reg_consob_2018_20307.html/0d340f14-3d7b-3a71-6ec3-3df50a639f72")
ESMA=("ESMA, i costi totali dei fondi, 6 novembre 2025","https://www.esma.europa.eu/press-news/esma-news/esma-finds-distribution-costs-account-almost-half-total-costs-paid-invest")
RAPPORTO=("ESMA, rapporto sui costi totali: quanto pesano gli incentivi","https://www.esma.europa.eu/sites/default/files/2025-11/ESMA50-1949966494-3918_Report_on_total_costs_of_investing_in_UCITS_and_AIFs.pdf")
WEW=("We Wealth, lo studio Morningstar sui costi dei fondi, giugno 2026","https://www.we-wealth.com/?p=151653")
MF=("Milano Finanza, lo stesso studio, giugno 2026","https://www.milanofinanza.it/news/fondi-ancora-troppo-cari-2679725")
BOLLO=("ItaliaOggi, guida all'imposta di bollo su conti e investimenti","https://www.italiaoggi.it/le-guide-per-tutti/imposta-di-bollo-su-conti-correnti-e-investimenti-quando-si-applica-uvqksh2j")
BOCCIATA=("Matheson, novembre 2026: il Parlamento europeo boccia la direttiva","https://www.matheson.com/insights/retail-investment-strategy-omnibus-directive-rejected-by-european-parliament/")
NORVEGIA=("Corte Suprema della Norvegia, sentenza HR-2020-475-A","https://www.domstol.no/globalassets/upload/hret/translated-rulings/hr-2020-475-a.pdf")
OXFORD=("Oxford Business Law Blog, marzo 2020: la causa dei 180.000 risparmiatori norvegesi","https://blogs.law.ox.ac.uk/business-law-blog/blog/2020/03/win-180000-norwegian-investors-lawsuit-regarding-closet-indexing")

# ------------------------------------------------------------------ 1. scritto e pagato
ck(sum(100*(12-m)/12*.002 for m in range(12)),1.3); ck((100+1200)/2*.002,1.3); ck(1.3+24,25.3); ck(25.3/1200,.021,.0002); ck(1200*.0006,.72); ck(30000*.0138,414)
ck(100*.04+10+2000*.003+100*.04,24); ck(24/2004,.012,.0001); ck(200+30*10,500); ck(3/(1.25-.5),4); ck(10000*(1.06**30-1.05**30),14215,1)
L('Fo1',4,1,
 stima("Un fondo raccoglie i soldi di tanti e compra pezzi di tante aziende. Il suo documento dice: «costo annuo 0,20%». Ogni mese ci metti 100 €, per un anno. La tua banca vuole 2 € per ogni acquisto. Mettiamo che i prezzi restino fermi.","Quanti euro ti prendono, in un anno, fondo e banca insieme?",0,50,1,25,3,"€",
  "Circa 25 €. Al fondo va poco più di un euro. Tutti gli altri sono i 2 € della banca, dodici volte.",esito="Paghi circa"),
 guarda(fig('colonne',x=["al fondo","alla banca","in tutto"],s=[["","c",[1.3,24,25.3]]],et='e2',min=0,max=30),None,None),
 fai('documento',"Hai comprato 100 quote di un ETF, cioè di un fondo che si scambia in Borsa. Le tieni un anno e poi le vendi. Mettiamo che il valore di una quota resti sempre 20 €. Così il risultato non dipende dalla Borsa, e restano solo i costi.","Trova quanto ti è costato tutto, una riga alla volta","",
  sopra=fig('foglio',titolo="I tuoi due ordini",righe=[["Comprate","100 quote a 20,04 €"],["Vendute","100 quote a 19,96 €"],["Valore di una quota","20 €"],["Commissione a ordine","5 €"],["Costo annuo del fondo","0,30%"]]),
  titolo="Quanto è costato",conto=[
   scrivi("Una quota vale 20 €, e l'hai pagata 20,04. Quanto hai speso in più, su 100 quote?",4,"€",r=["In più, comprando","4 €"],ok="#una quota|20,04 − 20|0,04 €\n#cento quote|100 × 0,04|4 €",no="Togli 20 da 20,04. Poi moltiplica per 100."),
   passo("La banca vuole 5 € a ordine. Quante volte li paghi?",[("Due: compro e vendo",1),("Una: quando compro","Anche la vendita è un ordine. La commissione torna."),("Dodici: ogni mese","Qui non versi ogni mese. Gli ordini sono solo due.")],r=["Commissioni","10 €"],ok="#due ordini|2 × 5|10 €"),
   scrivi("Il fondo si tiene lo 0,30% in un anno. Le quote valgono 100 × 20 = 2.000 €. Quanti euro sono?",6,"€",r=["Al fondo","6 €"],ok="Li toglie un po’ ogni giorno, senza mandarti un conto.\n#in un anno|2.000 × 0,30%|6 €",no="Fai 2.000 diviso 100, poi per 0,30."),
   scrivi("Vendi a 19,96 € quello che vale 20. Metti insieme tutto: quanto è costato?",24,"€",r=["In meno, vendendo","4 €"],ok="Anche vendendo lasci qualche centesimo.\n#in meno, vendendo|100 × (20 − 19,96)|4 €\n#in tutto|4 + 10 + 6 + 4|24 €",no="Prima trova quanto perdi vendendo: 4 centesimi per 100 quote. Poi somma le quattro righe."),
   passo("Il documento del fondo diceva 0,30%. E tu quanto hai pagato, su 2.004 € spesi per le quote?",[("Circa l'1,2%",1),("Lo 0,30%","Quella è solo la parte del fondo: 6 € su 24."),("Il 24%","Hai preso gli euro per una percentuale. Dividi 24 per 2.004.")],r=["In tutto, 24 €","1,2%",'tot'],ok="Quattro volte quello che c’era scritto.\n#in percentuale|24 ÷ 2.004|1,2%")]),
 domanda("Hai 10.000 € da tenere in un fondo per dieci anni. Il primo fondo prende il 2% quando entri, poi lo 0,30% ogni anno. Il secondo non prende niente all'entrata, poi l'1% ogni anno. Dentro hanno le stesse aziende. Mettiamo che i soldi restino sempre 10.000. Con quale paghi meno?",
  [("Con il primo",1),("Con il secondo: entrare è gratis","-"),("Dipende da come va la Borsa","-")],"-","-"),
 nome("Costo totale","-",
  [("con i numeri",r"\A{25{,}30}=\B{1{,}30}+\C{2}\times\D{12}"),("con le lettere",r"\A{K}=\B{F}+\C{c}\cdot\D{N}")],
  [("K","il costo totale in un anno, in euro"),("F","quello che si tiene il fondo"),("c","la commissione per ogni ordine"),("N","quanti ordini fai in un anno")],conto="Paghi circa",
  esame=[("costo totale di possesso","total cost of ownership"),("costi correnti","ongoing charges, TER"),("spese di ingresso e di uscita","entry and exit costs"),("KID: il documento con le informazioni chiave","key information document")],
  regole=dict(anno=2026,x=["Ogni fondo ha un documento breve, al massimo tre pagine, che si chiama **KID**. Chi te lo vende deve dartelo prima che compri. Dice quanto prende all'entrata, quanto all'uscita e quanto ogni anno.",
    "Il costo di ingresso scritto lì è il massimo. La tua banca può chiederti meno: chiedi.",
    "Una volta l'anno la banca ti manda il conto di tutto quello che hai pagato, in euro e in percentuale.",
    "Il bollo è una tassa: lo 0,20% l'anno di quanto valgono i tuoi investimenti."],fonti=[KID,DOCUMENTI,FOGLIO,BOLLO])),
 piana=d3("Compri quote di un fondo per 500 €. La banca prende 4 € di commissione. Che percentuale è?",[("Lo 0,8%",1),("Il 4%","-"),("Lo 0,08%","-")],"-"),
 tosta=d3("Due fondi hanno dentro le stesse aziende. Uno prende il 3% all'entrata, poi lo 0,50% l'anno. L'altro non prende niente all'entrata, poi l'1,25% l'anno. Mettiamo che i prezzi stiano fermi. Dopo quanto tempo hai pagato la stessa cifra?",
  [("Dopo 4 anni",1),("Dopo 2 anni e mezzo","-"),("Dopo 6 anni","-")],"-","-"),
 fondo=[perche("Quanto costa, in base a quanto lo tieni?",["metti C euro una volta sola, e il valore resta fermo","paghi una parte e quando entri, una parte u quando esci e una parte a ogni anno","tieni il fondo per n anni"],
   [(r"K=C\,(e+u+a\,n)","tutto quello che paghi, in euro. Entrata e uscita si pagano una volta, il costo annuo n volte"),
    (r"k=\dfrac{K}{C\,n}=a+\dfrac{e+u}{n}","il costo per ogni anno, in percentuale. Entrata e uscita si dividono tra gli anni: più tieni il fondo, meno pesano"),
    (r"n^*=\dfrac{e_1-e_2}{a_2-a_1}","il tempo in cui due fondi sono costati uguale, se uscire è gratis. Scrivi che la spesa è la stessa, \\(e_1+a_1n=e_2+a_2n\\), e trova n. Prima conviene quello che costa meno all'entrata, dopo quello che costa meno ogni anno"),
    (r"k_c=\dfrac{c}{m}","una commissione fissa c su ogni versamento di m euro. Se versi il doppio, pesa la metà")],
   "Mettiamo l'1,5% per entrare, lo 0,5% per uscire e lo 0,40% ogni anno, su 5.000 €.\n#entrata e uscita|1,5% + 0,5%|2%\n#se esci dopo 1 anno, l'anno|0,40% + 2% ÷ 1|2,40%\n#dopo 10 anni, l'anno|0,40% + 2% ÷ 10|0,60%\n#in 10 anni paghi|5.000 × (2% + 0,40% × 10)|300 €\nAdesso mettiamo una commissione di 3 €, su versamenti da 150 € e da 600 €.\n#su 150 € versati|3 ÷ 150|2%\n#su 600 € versati|3 ÷ 600|0,5%",
   "Nella realtà il valore cambia, e il costo annuo si prende su quello che c'è. Se il fondo cresce, la parte annua in euro cresce con lui. Per questo su tanti anni pesa ancora di più."),
  quandono("Dove il conto cambia","Il costo totale dipende da quanto metti, da quante volte compri e da quanto aspetti.",
   [("Trent'anni, e l'1% in più ogni anno","Mettiamo 10.000 € che rendono il 6% l'anno. Oppure il 5%, perché un altro fondo costa l'1% in più.\n#con il 6%|10.000 × 1,06^30|57.434,91 €\n#con il 5%|10.000 × 1,05^30|43.219,42 €\n#la differenza|57.434,91 − 43.219,42|14.215,49 €\nPerdi i costi, e anche quello che quei soldi avrebbero reso."),
    ("Il rendimento scritto è già senza i costi del fondo","Se la scheda dice +4%, il costo annuo è già stato tolto. Non toglierlo un'altra volta. Le commissioni della tua banca invece non ci sono."),
    ("La tua banca non fa pagare gli ordini mensili","Alcune hanno questa offerta. Guarda quando finisce, per quali fondi vale, e quanto sono lontani i due prezzi: comprare e rivendere resta un costo."),
    ("Quanto costa in Europa, tutto compreso","L'autorità europea dei mercati ha fatto il conto nel 2025. Per esempio, su 10.000 € in un anno si va da circa 50 € per i fondi di obbligazioni che copiano un indice, a circa quattro volte tanto per i fondi di azioni scelte da un gestore.\n#quattro volte|50 × 4|200 €")],
   "Il costo si conosce prima, il rendimento no. Un fondo che costa poco può andare male lo stesso: il costo basso non protegge dalle perdite."),
  spiega(("Che cos'è il costo totale?",["tutto quello che paghi per comprare, tenere e vendere","in euro, sugli anni in cui lo tieni"]),
   ("Perché il documento del fondo non basta?",["la società non sa quale banca usi e quante volte compri","mancano le commissioni, la distanza tra i due prezzi, le tasse"]),
   ("Quando pesano di più le commissioni?",["quando versi poco e spesso","quando compri e vendi tante volte"]),
   ("Versi 250 € ogni tre mesi in un fondo. La banca vuole 3 € a ordine. Il fondo in un anno si tiene 1,25 €. Quanto paghi in un anno?",r"4\times3+1{,}25","13,25 €",
    "In un anno i versamenti sono quattro.\n#gli ordini|4 × 3|12 €\n#in tutto|12 + 1,25|13,25 €\n#hai versato|4 × 250|1.000 €\n#in percentuale|13,25 ÷ 1.000|1,3%"))],
 adesso="Il documento dice il costo del fondo. La banca è a parte.",scena=[['iceberg','scritto: 0,20%'],['registratoreCassa','e in banca?',1]],serve="Ba2.2.4",
 vero="Apri l'app della tua banca e cerca «commissioni» o «costi». Quanto prende per un ordine su un ETF? Dividilo per quello che versi ogni volta. Per esempio, 3 ÷ 200 = 1,5%. Se è più alto del costo annuo del fondo, prova il conto con meno versamenti, più grandi.",
 fonti=[KID,DOCUMENTI,ESMA,WEW,MF,BOLLO])

# ------------------------------------------------------------------ 2. chi paga il consiglio
ck(20000*.018,360); ck(360/2*10,1800); ck(20000*.002+200,240); ck(5000*.002+200,210); ck(5000*.018,90); ck(80+20+64,164); ck(164/8000,.0205); ck(8000*.015,120); ck(8000*.002,16); ck(420/(.015-.003),35000); ck(35000*.015,35000*.003+420)
ck(20000*(1.05*.982)**20,36902,1); ck(20000*(1.05*.991)**20,44288,1); ck((.982/.991)**20,.8332,.0001); ck(350e6/180000,1944,1)
L('Fo1',4,2,
 stima("In banca un consulente ti propone un fondo, cioè una cassa comune che investe i soldi di tanti. Dice: «Il mio consiglio è gratis». Il fondo costa l'1,8% l'anno. La metà di quel costo va alla banca. Tu ci metti 20.000 €. Mettiamo che restino sempre 20.000.","In dieci anni, quanti euro arrivano alla banca?",0,4000,50,1800,200,"€",
  "1.800 €, cioè 180 € ogni anno. Li paghi tu, dentro il costo del fondo. Nessuno ti manda una fattura, e così sembra gratis.",esito="Alla banca"),
 guarda(fig('barre',max=400,r=[["Il fondo ti prende",[[360,'g','360']],"360 €"],["Dove vanno i 360 €",[[180,'n','fondo'],[180,'c','banca']],"180 + 180"],["Se il consiglio lo paghi tu",[[40,'n',''],[200,'l','consulente']],"240 €"]],leg=[['g',"quello che paghi in un anno"],['n',"alla società del fondo"],['c',"alla banca che lo vende"],['l',"al consulente"]]),None,None),
 fai('indagine',"È il foglio che la banca manda una volta l'anno. Quest'anno hai messo 8.000 € in un fondo, comprato con il suo consiglio. Un **pagamento da terzi** è un pagamento che arriva da un altro: qui, dal fondo.","Quali sono i soldi andati alla banca? Trova tutte le righe","",
  indizi=dict(titolo="I tuoi costi del 2026",righe=[
   ["Consulenza","0 €",0,"-"],
   ["Spese di ingresso","80 €",1,"-"],
   ["Esecuzione degli ordini","20 €",1,"-"],
   ["Costi del fondo, in tutto","120 €",0,"-"],
   ["Di cui: pagamenti da terzi","64 €",1,"-"],
   ["Imposta di bollo","16 €",0,"-"]])),
 domanda("Il consulente della banca ti mostra due fondi. Dentro hanno le stesse aziende. Uno costa l'1,6% l'anno, l'altro lo 0,3%. Ti consiglia il primo. Quale domanda ti aiuta di più a capire perché?",
  [("Quanto riceve la banca da ognuno dei due?",1),("Quale dei due è salito di più l'anno scorso?","-"),("Quale dei due comprano di più gli altri clienti?","-")],"-","-"),
 nome("Incentivo","-",
  [("con i numeri",r"\A{180}=\B{20.000}\times\C{1{,}8\%}\times\D{50\%}"),("con le lettere",r"\A{R}=\B{C}\cdot\C{a}\cdot\D{q}")],
  [("R","quanto riceve in un anno chi ti ha venduto il fondo"),("C","quanti soldi hai nel fondo"),("a","il costo annuo del fondo"),("q","la parte di quel costo che torna a chi vende")],conto="Alla banca",
  esame=[("incentivo, o retrocessione","inducement, trailer fee"),("conflitto di interessi: chi consiglia guadagna di più con una scelta","conflict of interest"),("consulenza indipendente","independent advice")],
  regole=dict(anno=2026,x=["In Italia la banca può ricevere soldi dal fondo che ti vende. Deve però dirtelo, e il servizio per te deve essere migliore.",
    "Chi fa **consulenza indipendente** non può tenersi soldi dai fondi. Lo stesso vale per chi gestisce i tuoi soldi e decide al posto tuo.",
    "La banca ti manda il conto dei costi almeno una volta l'anno. I soldi ricevuti da altri stanno su una riga a parte.",
    "L'Unione europea voleva regole più severe. Il 12 novembre 2026 il Parlamento europeo ha bocciato quella parte della riforma: valgono ancora le regole di prima."],fonti=[INTERM,FOGLIO,FOGLIO2,BOCCIATA])),
 piana=d3("Un fondo costa il 2% l'anno. La metà va alla banca che te lo ha venduto. Hai 5.000 € nel fondo. Quanto riceve la banca in un anno?",[("50 €",1),("100 €","-"),("25 €","-")],"-"),
 tosta=d3("Prima possibilità: un fondo all'1,5% l'anno, con il consiglio «gratis». Seconda: un fondo allo 0,3% l'anno, più 420 € l'anno a un consulente che paghi tu. Da quale cifra in su la seconda costa meno?",
  [("Da 35.000 €",1),("Da 28.000 €","-"),("Da 140.000 €","-")],"-","-"),
 fondo=[perche("Quanto pesa l'incentivo in tanti anni?",["il fondo rende r ogni anno, prima dei costi","con l'incentivo costa a ogni anno. Senza, costerebbe b, cioè a − i","i soldi restano dentro per n anni, senza altri versamenti"],
   [(r"F_1=C\,\big[(1+r)(1-a)\big]^n","quanto trovi alla fine con il fondo che paga l'incentivo"),
    (r"F_0=C\,\big[(1+r)(1-b)\big]^n","quanto troveresti con lo stesso fondo senza incentivo"),
    (r"\dfrac{F_1}{F_0}=\Big(\dfrac{1-a}{1-b}\Big)^n","il rapporto tra i due. Il rendimento r è sparito: la parte che perdi non dipende da come va la Borsa"),
    (r"1-\dfrac{F_1}{F_0}\approx i\,n","se i è piccolo e gli anni sono pochi, la parte che perdi è circa i per n. Il segno ≈ vuol dire «circa uguale»")],
   "Mettiamo i 20.000 € della lezione per 20 anni, con un rendimento del 5% prima dei costi. L'incentivo i è metà dell'1,8%.\n#l'incentivo|1,8% ÷ 2|0,9%\n#con l'incentivo|20.000 × (1,05 × (1 − 1,8%))^20|36.902 €\n#senza|20.000 × (1,05 × (1 − 0,9%))^20|44.288 €\n#la differenza|44.288 − 36.902|7.386 €\n#che parte è|7.386 ÷ 44.288|16,7%\n#la stima veloce|0,9% × 20|18%\nLa stima veloce è un po' più alta del conto preciso.",
   "Il conto dice quanto costa il consiglio, non quanto vale. Se ti impedisce di vendere tutto in un giorno di paura, può valere più di quello che costa. Per giudicarlo devi prima sapere il prezzo."),
  quandono("Quando la riga non basta","Un consiglio pagato dal fondo non è per forza cattivo. E un consiglio pagato da te non è per forza buono.",
   [("Hai comprato da solo, senza consigli","Se il fondo è fatto per essere venduto in banca, spesso nel costo c'è lo stesso la parte per chi vende. Cerca se esiste una versione più economica, o un ETF che fa la stessa cosa."),
    ("Quanto pesa in Europa","Nel 2025 l'autorità europea dei mercati ha contato gli incentivi. Dove ci sono, per esempio, su 360 € di costo annuo in media sono il 45%.\n#a chi vende|360 × 45%|162 €\nLa metà della lezione è un numero tondo, ma ci va vicino."),
    ("Paghi un gestore che copia","In Norvegia una società prendeva l'1,8% l'anno per scegliere le azioni, ma il fondo quasi copiava l'indice, cioè un elenco di aziende già fatto. I clienti pagavano una scelta che quasi non c'era. Per esempio, nel 2020 la Corte Suprema ha dato ragione a 180.000 clienti: la società ha dovuto ridare circa 350 milioni di corone, la moneta norvegese."),
    ("Il consulente lo paghi tu, ma lavora poco","Mettiamo 200 € l'anno per una telefonata di dieci minuti. Non c'è conflitto, ma il servizio è scarso. Chiedi che cosa fa per te in un anno, e ogni quanto vi sentite.")],
   "Chiedi sempre due numeri in euro: quanto pago in un anno, e quanto di questo va a te. Chi lavora bene sa rispondere."),
  spiega(("Che cos'è l'incentivo?",["la parte del costo del fondo che va a chi te lo ha venduto","la paghi tu, dentro il costo annuo"]),
   ("Perché può cambiare il consiglio?",["chi consiglia guadagna di più con un fondo che con un altro","la banca può essere onesta, ma ha un motivo per scegliere quello"]),
   ("Quando il consulente lo paghi solo tu?",["quando fa consulenza indipendente","in quel caso non può tenersi soldi dai fondi"]),
   ("Hai 30.000 € in un fondo che costa l'1,4% l'anno. Il 40% di quel costo va a chi te lo ha venduto. Quanto riceve in un anno?",r"30.000\times1{,}4\%\times40\%","168 €",
    "Prima quanto paghi, poi la parte che torna indietro.\n#paghi|30.000 × 1,4%|420 €\n#a chi vende|420 × 40%|168 €\n#alla società del fondo|420 − 168|252 €"))],
 adesso="Chiedo: quanto pago in euro, e quanto di questo va a te?",scena=[['tavoloRiunioni','«È gratis»'],['fontana',"dove va l'1,8%?",1]],serve="Fo1.4.1",
 vero="Hai un fondo comprato in banca? Cerca nell'app il documento «costi e oneri» dell'ultimo anno. Trova la riga «pagamenti ricevuti da terzi» o «incentivi». Dividila per quanto hai investito. Per esempio, 70 ÷ 10.000 = 0,7%. È quanto è costato il consiglio, anche se nessuno te lo ha detto.",
 fonti=[INTERM,FOGLIO,FOGLIO2,RAPPORTO,BOCCIATA,NORVEGIA,OXFORD])

racconto('Fo1',4,"Siamo nella casa del rubinetto, sotto la pioggia, vicino alla diga. Rally fa il meccanico e deve scoprire da dove perde l'acqua. Il tubo grosso è a posto: goccia da due rubinetti che nessuno guarda.",
 ["contare tutti i costi di un fondo, in euro","capire quando pesa la commissione e quando la percentuale","chiedere quanto va a chi ti dà il consiglio"])
