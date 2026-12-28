"""Ba1, capitolo 1, «I soldi nel tempo». La torre dell'orologio. È il primo capitolo dell'app: la prima lezione è la prima cosa che vede chiunque.
L'apertura dell'app fa la stessa domanda della lezione 1 (100 €, il caffè da 1 a 2 €, da 0 a 100, risposta 50): se si cambia qui, si cambia anche là.
Che cosa invecchia: l'imposta del 26% sugli interessi (lezione 4) e la regola dei 30 giorni sugli sconti (lezione 2).
Lezione 5: le banconote e M1 (BCE, ottobre 2026), il limite dei contanti (dal 10 luglio 2027 c'è anche il tetto europeo), a che punto è l'euro digitale."""
from scrivi import *
BCE=("Banca centrale europea, «Cos'è l'inflazione?»","https://www.ecb.europa.eu/ecb-and-you/explainers/tell-me-more/html/what_is_inflation.it.html")
ISTAT=("Istat, «Gli indici dei prezzi al consumo», nota informativa, 23 febbraio 2026","https://www.istat.it/wp-content/uploads/2026/02/NOTA_INFORMATIVA_PANIERE_2026-1.pdf")
SCONTI=("OpenStax, «Contemporary Mathematics», 6.2 Discounts, Markups, and Sales Tax","https://openstax.org/books/contemporary-mathematics/pages/6-2-discounts-markups-and-sales-tax")
TRENTA=("Ministero delle Imprese e del Made in Italy, «Annunci di riduzione di prezzo», domande frequenti","https://www.mimit.gov.it/it/assistenza/domande-frequenti/annunci-di-riduzione-di-prezzo-domande-frequenti-faq")
CORTE=("Corte di giustizia dell'Unione europea, causa C-330/23, comunicato del 26 settembre 2024","https://curia.europa.eu/jcms/upload/docs/application/pdf/2024-09/cp240152it.pdf")
ADULTI=("Banca d'Italia, «Tu e l'economia. Educazione finanziaria per adulti»","https://economiapertutti.bancaditalia.it/documenti/percorsi-formativi/tu-e-leconomia/Tu-e-l-economia-educazione-finanziaria-adulti-x-insegnanti.pdf")
QUADERNI=("Banca d'Italia, quaderni didattici per le superiori, «Tutti per uno, economia per tutti», guida per gli insegnanti","https://www.bancaditalia.it/pubblicazioni/quaderni-didattici/tuttixuno/72447E_GUIDA_INSEGNANTI_SUPERIORI.pdf")
IMPOSTA=("Agenzia delle Entrate, circolare 19/E del 27 giugno 2014","https://www.agenziaentrate.gov.it/portale/documents/20143/298850/Circolare+n19E+del+27+giugno+2014_Cir19e+del+27+06+14.pdf/429c76f6-6236-4071-79ae-65af4aadd134")
ISTR730=("Agenzia delle Entrate, istruzioni del modello 730/2026","https://www.agenziaentrate.gov.it/portale/documents/d/guest/730_2026_istruzioni_agg-13-05-2026")
# le fonti della lezione 5, tutte riviste a dicembre 2026
CONTANTI=("Money.it, «Quanto si può pagare in contanti? I limiti massimi per il 2026»","https://www.money.it/limite-pagamento-contanti-quanto-si-puo-pagare-o-versare")
TETTOUE=("Investire Oggi, «Limite contanti: regole nazionali o UE?», sul regolamento (UE) 2024/1624","https://www.investireoggi.it/limite-contanti-2025-regole-nazionali-o-ue/")
RATE=("Federazione Italiana Pallacanestro, «Limite utilizzo contante 2024»: riporta la risposta del Ministero dell'Economia sulle rate","https://sportellofiscalelegale.fip.it/wp-content/uploads/2024/01/20240110_Fip_News-Limite-utilizzo-contante-2024.pdf")
STIPENDI=("QuiFinanza, «Stipendio pagato in contanti: quando scatta la multa», sulla legge 205/2017 e l'interpello 3/2026","https://quifinanza.it/lavoro/stipendio-contanti-multa-azienda-ministero-lavoro/1024711/")
POS=("Confcommercio, «POS obbligatorio»","https://www.confcommercio.it/-/pos-obbligatorio")
MONETA=("Banca centrale europea, «Che cos'è la moneta?»","https://www.ecb.europa.eu/ecb/educational/explainers/tell-me-more/html/what_is_money.it.html")
BANCONOTE=("BCE, situazione contabile dell'Eurosistema al 13 ottobre 2026: le banconote in circolazione e i soldi che le banche tengono alla banca centrale","https://www.ecb.europa.eu/press/annual-reports-financial-statements/wfs/2026/html/ecb.fst261013.it.html")
MASSE=("BCE, «Andamenti monetari nell'area dell'euro: ottobre 2026»","https://www.ecb.europa.eu/press/stats/md/html/ecb.md2610~4bad1d63b5.it.html")
CENTESIMI=("Banca d'Italia, «Le monete»: il limite di 50 monete per pagamento","https://www.bancaditalia.it/compiti/emissione-euro/monete/index.html")
CAMBIO=("Banca d'Italia, «Cambio di banconote e monete»","https://www.bancaditalia.it/servizi-cittadino/servizi/cambio-banconote/index.html")
SOSPETTE=("Banca d'Italia, «Banconote sospette di falsità»","https://www.bancaditalia.it/servizi-cittadino/servizi/banconote-sospette/index.html")
INGHILTERRA=("Bank of England, McLeay, Radia e Thomas, «Money creation in the modern economy», 2014","https://www.bankofengland.co.uk/quarterly-bulletin/2014/q1/money-creation-in-the-modern-economy")
BUNDESBANK=("Deutsche Bundesbank, «How money is created», aprile 2017","https://www.bundesbank.de/en/tasks/topics/how-money-is-created-667392")
WERNER=("Werner, «Can banks individually create money out of nothing?», International Review of Financial Analysis, 2014","https://ideas.repec.org/a/eee/finana/v36y2014icp1-19.html")
RISERVA=("Banca d'Italia, la riserva obbligatoria nell'Eurosistema","https://www.bancaditalia.it/compiti/polmon-garanzie/riserve-eurosistema/index.html")
FUORI=("BCE, «The international role of the euro», giugno 2021: quante banconote stanno fuori dall'area euro","https://www.ecb.europa.eu/press/other-publications/ire/html/ecb.ire202106~a058f84c61.en.html")
SCOTTI=("Banca d'Italia, intervento di Chiara Scotti, 25 settembre 2026: il contante è la sola moneta della banca centrale che tutti possono usare","https://www.bancaditalia.it/pubblicazioni/interventi-direttorio/int-dir-2026/20260925-scotti/")
DIGITALE=("Commissione europea, l'accordo sull'euro digitale, 10 dicembre 2026","https://ec.europa.eu/commission/presscorner/detail/en/ip_26_2481")
WEIMAR=("Bundestag, «Hyperinflation», sui prezzi in Germania nel 1923","https://www.bundestag.de/parlament/geschichte/100-jahre-weimar/hyperinflation-970722")

# ------------------------------------------------------------------ 1. il potere d'acquisto
ck(100/2,50); ck(1.03**23,1.97); ck(1.03**24,2.03); ck(int(100/1.03**23),50); ck(int(100/1.03**24),49); ck(20/2.5,8); ck(10000*1.02**10,12189.94); ck(1000/1.04**10,675.56); ck((2**(1/20)-1)*100,3.53)
ck(10*2.2+5*4.1,42.5); ck(8*2+6*4,40); ck(8*2.2+6*4.1,42.2); ck(100*(42.5/40-1),6.25); ck(100*(42.2/40-1),5.5)
L('Ba1',1,1,
 stima("Hai 100 € in un cassetto. Un caffè costa 1 €. Immagina che tra vent'anni costi 2 €.","Quanti caffè compri, tra vent'anni?",0,100,5,50,5,"caffè",
  "Ne compri 50. I soldi sono gli stessi, ma ogni caffè costa il doppio.",esito="Ne compri"),
 guarda(fig('tazzine',restano=50),None,None),
 fai('leva',"Hai 100 €, e oggi un caffè costa 1 €. Ogni anno il prezzo sale del 3%: 3 centesimi per ogni euro.","Trascina gli anni finché compri meno di 50 caffè",
  "Dopo 24 anni un caffè costa 2,03 €, e con 100 € ne compri 49.",
  leva=dict(m='caffe',nome='Anni',min=0,max=40,step=1,da=0),ob="meno di 50 caffè"),
 domanda("Quest'anno le pesche costano il doppio: ha grandinato. Pane, affitto e benzina costano come prima. C'è inflazione?",
  [("No, è rincarato un prodotto solo",1),("Sì, un prezzo è raddoppiato","È raddoppiato un prezzo solo."),("Dipende da quante pesche mangi","L'inflazione non guarda la tua spesa.")],
  "Quanti prezzi sono saliti: uno, o quasi tutti?","È salito solo il prezzo delle pesche. Il resto costa come prima."),
 nome("Potere d'acquisto","Il **potere d'acquisto** è quante cose riesci a comprare con i tuoi soldi. Si trova dividendo i soldi per il prezzo. Quando i prezzi salgono e i soldi no, scende.",
  [("tra vent'anni",r"\B{100} \div \C{2} = \A{50}"),("con le parole",r"\text{soldi} \div \text{prezzo}"),("con le lettere",r"\A{Q} = \B{M} \div \C{p}")],
  [("Q","quante cose compri: 50 caffè"),("M","i soldi che hai: 100 €"),("p","il prezzo di una cosa sola: 2 €")],conto="Ne compri",
  esame=[("potere d'acquisto della moneta","purchasing power"),("inflazione: i prezzi salgono in generale, e continuano","inflation"),("indice dei prezzi al consumo: se in un anno sale del 3%, l'inflazione è il 3%","consumer price index, CPI")]),
 piana=d3("Un gelato costa 2 €. Tieni 20 € in tasca per un anno. Adesso il gelato costa 2,50 €. Quanti ne compri?",
  [("8",1),("10","Dieci li compravi un anno fa."),("5","Cinque sono gli euro in più, non i gelati.")],"Dividi 20 per il prezzo nuovo."),
 tosta=d3("Metti via 10.000 € in contanti. I prezzi salgono del 2% l'anno, per dieci anni. Quanto ti servirebbe, alla fine, per comprare le stesse cose?",
  [("12.190 €",1),("12.000 €","Hai sommato dieci volte la stessa cifra."),("10.200 €","Bastano dopo un anno solo.")],"Ogni anno moltiplichi per 1,02.","Il primo anno il 2% si calcola su 10.000 €. E il secondo?"),
 fondo=[perche("Quanto comprano i soldi dopo n anni?",["i prezzi salgono ogni anno della stessa quota \\(\\pi\\): è la lettera greca pi, e qui non vuol dire 3,14","i soldi restano fermi, senza interessi","compri sempre le stesse cose"],
   [(r"p_1=p\,(1+\pi)","dopo un anno il prezzo è salito della quota \\(\\pi\\). Se è il 3%, moltiplichi per 1,03"),(r"p_2=p_1(1+\pi)=p\,(1+\pi)^2","il secondo rincaro parte dal prezzo già salito, quindi moltiplichi un'altra volta"),(r"p_n=p\,(1+\pi)^n","ogni anno succede lo stesso, n volte"),(r"Q_n=\dfrac{M}{p_n}=\dfrac{M/p}{(1+\pi)^n}","dividi gli stessi soldi per il prezzo nuovo")],
   "Il caffè passa da 1 a 2 € in vent'anni. Di quanto sale ogni anno? Il prezzo si moltiplica venti volte per lo stesso numero, e alla fine è 2. Per trovare quel numero elevi 2 alla frazione 1 ÷ 20: è l'operazione contraria di «elevato a 20».\n#il prezzo di un anno, per ogni euro|2^(1 ÷ 20)|1,03526\n#quanto sale in un anno|1,03526 − 1|3,53%\n#la prova: dopo vent'anni|1 × 1,03526^20|2 €\n#quanti caffè|100 ÷ 2|50",
   "Con \\(\\pi=0\\) il prezzo resta fermo, e i caffè sono sempre 100."),
  quandono("I prezzi non salgono tutti insieme","Una famiglia compra 10 pani da 2 € e 5 formaggi da 4 €: spende 40 €. Un anno dopo il pane costa 2,20 € e il formaggio 4,10 €.",
   [("Compra le stesse cose. Il pane passa da 2 a 2,20 €, il formaggio da 4 a 4,10 €","le quantità sono quelle vecchie. Dividi la spesa nuova per quella di prima: «meno 1» toglie la spesa di prima, e lascia solo l'aumento\n#prima|10 × 2 + 5 × 4|40 €\n#adesso|10 × 2,20 + 5 × 4,10|42,50 €\n#quanto è salita la spesa|42,50 ÷ 40 − 1|6,25%"),
    ("Compra 8 pani a 2,20 € e 6 formaggi a 4,10 €, perché il pane è salito di più","si contano le quantità nuove, con tutti e due i prezzi\n#con i prezzi di prima|8 × 2 + 6 × 4|40 €\n#con quelli di adesso|8 × 2,20 + 6 × 4,10|42,20 €\n#quanto è salita la spesa|42,20 ÷ 40 − 1|5,50%"),
    ("Compra solo pane, che passa da 2 a 2,20 €","la sua spesa sale come il pane\n#quanto è salito|2,20 ÷ 2 − 1|10%"),
    ("Compra solo formaggio, che passa da 4 a 4,10 €","la sua spesa sale come il formaggio\n#quanto è salito|4,10 ÷ 4 − 1|2,50%")],
   "L'inflazione è una media su tante famiglie. La tua può essere più alta o più bassa: dipende da che cosa compri. Il primo conto usa le quantità vecchie e si chiama indice di Laspeyres. Il secondo usa quelle nuove e si chiama indice di Paasche. L'Istat usa un indice del primo tipo. Ogni anno aggiorna il paniere, cioè la lista delle cose da contare, e quanto pesa ognuna sulla spesa."),
  spiega(("Che cos'è l'inflazione?",["i prezzi salgono in generale, non uno solo","continuano a salire nel tempo","si misura sulla spesa media delle famiglie"]),
   ("Perché i soldi fermi comprano meno, se nessuno li tocca?",["dividi gli stessi soldi per un prezzo più alto","ogni rincaro parte da un prezzo già salito"]),
   ("Quando la tua spesa sale più dell'inflazione?",["quando compri soprattutto quello che rincara di più","un esempio con i numeri"]),
   ("I prezzi salgono del 4% l'anno. Tra 10 anni 1.000 € fermi compreranno come quanti euro di oggi?",r"\dfrac{1.000}{1{,}04^{10}}","675,56 €","Quello che oggi costa 1 €, tra dieci anni costerà di più. Dividi i tuoi soldi per quel prezzo.\n#1 € di spesa, dopo dieci anni|1 × 1,04^10|1,480244 €\n#quanto comprano i 1.000 €|1.000 ÷ 1,480244|675,56 €\n#quanto hai perso|1.000 − 675,56|324,44 €\nÈ quasi un terzo, e nessuno ha toccato il cassetto."))],
 adesso="I soldi fermi restano uguali. Quello che comprano, no.",scena=[['cassetto','100 €'],['tazza','oggi 1 €'],['freccia'],['tazza','poi 2 €',1]],fonti=[BCE,ISTAT],
 vero="Cerca uno scontrino vecchio, o la foto di un menù di qualche anno fa. Scegli una cosa e guarda quanto costa oggi. Con 20 €, quante ne compravi? E adesso?")

# ------------------------------------------------------------------ 2. due sconti
ck(100*.8*.9,72); ck(200*.7*.8,112); ck(100*(1-112/200),44); ck(6/.5,12); ck(6/.4,15); ck(80*1.25*.8,80); ck(100*1.3*.7,91); ck(50*.8*.5,20); ck((100-10)*.8,72); ck(100*.8-10,70)
L('Ba1',1,2,
 stima("Le scarpe costano 100 €. Il cartellino dice: sconto del 20%. Alla cassa ti tolgono un altro 10%.","Quanto paghi?",60,100,1,72,0,"€",
  "Paghi 72 €. Se gli sconti si sommassero, ne pagheresti 70.",esito="Paghi"),
 guarda(fig('cartellino'),None,None),
 fai('indagine',"È arrivato il volantino del supermercato. A destra c'è quanto paghi. Fai il conto prima di toccare.","Tocca le 2 offerte che non danno quello che promettono",
  "La percentuale si calcola sempre su qualcosa. In tutte e due le offerte sbagliate quel qualcosa era cambiato.",
  indizi=dict(titolo="Offerte della settimana",righe=[
   ["Giacca da 200 €: sconto del 30%, poi altro 20% alla cassa. «Metà prezzo!»","112 €",1,"Metà prezzo sarebbe 100 €."],
   ["Pasta da 1 € al pacco: ne prendi 3, ne paghi 2. «Un terzo in meno!»","2 €",0,"È vero: ne paghi due su tre."],
   ["Caffè: il pacco da 500 g costava 6 €. Quello nuovo è da 400 g. «Il prezzo non è salito!»","6 €",1,"Al chilo passa da 12 a 15 €."],
   ["Olio da 10 € a bottiglia: la seconda a metà prezzo. «Un quarto in meno su due!»","15 €",0,"È vero: risparmi 5 € su 20."]])),
 domanda("Un prezzo di 80 € sale del 25%. Il mese dopo scende del 20%. Quanto vale alla fine?",
  [("80 €",1),("84 €","Le due percentuali non si possono sottrarre."),("64 €","Hai saltato l'aumento.")],
  "Primo passo: quanto costa dopo l'aumento? Il ribasso si calcola su quel prezzo.","Sale di 20 € e poi scende di 20 €."),
 nome("Base","Il prezzo su cui calcoli la percentuale si chiama **base**. Il primo sconto ha come base 100 €. Il secondo ha come base 80 €, il prezzo che resta dopo il primo.",
  [("che cosa paghi",r"\B{100} \times 0{,}80 \times 0{,}90 = \A{72}"),("da dove viene 0,80",r"1-\C{0{,}20}=0{,}80"),("con le lettere",r"\A{F} = \B{P} \times (1-\C{a}) \times (1-\D{b})")],
  [("F","quanto paghi alla fine: 72 €"),("P","il prezzo di partenza: 100 €"),("a","il primo sconto: il 20%, cioè 0,20"),("b","il secondo sconto: il 10%, cioè 0,10")],conto="Paghi",
  esame=[("sconti successivi, o a catena","chain discounts"),("sconto unico equivalente: qui il 28%","single equivalent discount"),("variazione percentuale","percentage change")],
  regole=dict(anno=2026,x=["Chi annuncia uno sconto deve scrivere anche il prezzo di prima. Vale il prezzo più basso degli ultimi 30 giorni.","La regola non vale per i cibi che vanno a male in fretta."],fonti=[TRENTA,CORTE])),
 piana=d3("Una maglia costa 50 €. C'è lo sconto del 20%. Alla cassa paghi la metà di quello che resta. Quanto paghi?",
  [("20 €",1),("15 €","Hai sommato i due sconti."),("25 €","Hai saltato il primo sconto.")],"Prima togli il 20%, poi fai la metà."),
 tosta=d3("La sera prima dei saldi un negozio alza i prezzi del 30%. Il giorno dopo mette lo sconto del 30%. Rispetto a due giorni fa, quanto paghi?",
  [("Il 9% in meno",1),("Uguale","Le due percentuali hanno basi diverse."),("Il 30% in meno","Lo sconto parte dal prezzo appena alzato.")],"Prima sale, poi scende da più in alto.","Parti da 100 € e fai i due passi uno alla volta."),
 fondo=[perche("Quanto vale lo sconto unico?",["i due sconti sono percentuali","il secondo si calcola sul prezzo già scontato"],
   [(r"P(1-a)","dopo il primo sconto resta questa parte del prezzo"),(r"P(1-a)(1-b)","il secondo sconto si calcola su quello che resta"),(r"P(1-a-b+ab)","fai la moltiplicazione tra le due parentesi"),(r"P\,[\,1-(a+b-ab)\,]","due sconti valgono come uno solo, pari a \\(a+b-ab\\)")],
   "Con il 20% e il 10%:\n#i due sconti sommati|0,20 + 0,10|0,30\n#il 10% del 20% già tolto|0,20 × 0,10|0,02\n#lo sconto unico|0,30 − 0,02|28%\n#quanto paghi|100 − 100 × 28%|72 €",
   "Con \\(b=0\\) il secondo sconto non c'è, e resta solo il primo.",
   anche="Con il pacco di caffè succede il contrario: se il peso scende della quota \\(s\\), il prezzo al chilo sale di \\(s \\div (1-s)\\). Per esempio, il pacco passa da 500 a 400 g, e costa sempre 6 €.\n#il peso scende del|(500 − 400) ÷ 500|20%\n#il prezzo al chilo sale del|0,20 ÷ (1 − 0,20)|25%\n#la prova: al chilo da 12 a 15 €|15 ÷ 12 − 1|25%"),
  quandono("Con un buono fisso l'ordine conta","Le scarpe costano 100 €. Hai uno sconto del 20% e un buono da 10 €.",
   [("Prima il buono, poi lo sconto","lo sconto si calcola su un prezzo più basso\n#tolto il buono|100 − 10|90 €\n#tolto il 20%|90 − 90 × 20%|72 €"),("Prima lo sconto, poi il buono","lo sconto si calcola sul prezzo pieno\n#tolto il 20%|100 − 100 × 20%|80 €\n#tolto il buono|80 − 10|70 €"),
    ("Due percentuali, nei due ordini","il risultato è lo stesso\n#prima il 20%, poi il 10%|100 × 0,80 × 0,90|72 €\n#prima il 10%, poi il 20%|100 × 0,90 × 0,80|72 €")],
   "Con il buono i due ordini danno prezzi diversi. Se usi prima il buono, perdi lo sconto su quei 10 €.\n#il 20% di 10 €|10 × 20%|2 €\n#la differenza|72 − 70|2 €\nQuindi conviene chiedere prima lo sconto, e usare il buono alla fine."),
  spiega(("Che cos'è la base di una percentuale?",["è la cifra su cui la calcoli","cambia dopo ogni sconto e dopo ogni rincaro"]),
   ("Perché 20% più 10% fa 28%?",["il secondo sconto parte dagli 80 € rimasti","manca il 10% dei 20 € già tolti"]),
   ("Quando l'ordine cambia quello che paghi?",["quando uno dei due è una cifra fissa","il conto con i numeri, nei due ordini"]),
   ("Un prezzo scende del 20%. Di quanto deve salire per tornare dov'era?",r"\dfrac{0{,}20}{1-0{,}20}=0{,}25","Del 25%","Parti da un prezzo di 100 €.\n#dopo il ribasso|100 − 20|80 €\n#devi risalire di|100 − 80|20 €\n#rispetto agli 80 € di adesso|20 ÷ 80|25%\nSe scende del 50%, deve raddoppiare.\n#da 50 € a 100 €|50 ÷ 50|100%"))],
 adesso="Il secondo sconto si calcola su quello che resta.",scena=[['scarpe','100 €'],['banchetto','poi −10%',1]],serve="Ba1.1.1",fonti=[SCONTI],
 vero="Al prossimo «sconto extra alla cassa» fai il conto sul telefono, in due passi. Prima togli il primo sconto. Poi calcola il secondo su quello che resta.")

# ------------------------------------------------------------------ 3. l'interesse composto
ck(1000*1.05**30,4321.94); ck(4322-2500,1822); ck(1000*1.05**35,5516.02); ck(2000*1.05**20,5306.6); ck(1000*1.05**15,2078.93); ck(1000*1.25*.85,1062.5); ck(100*((1.25*.85)**.5-1),3.08); ck(1000*(1+.05/12)**360,4467.74); ck(math.log(2)/math.log(1.05),14.21); ck(1.05**14,1.98); ck(1.05**15,2.08); ck(3000*.04,120); ck(3120*.04,124.8); ck(2880*.04,115.2)
g4=lambda n:2000*1.04**n-2000-80*n
ck(g4(32),2456.12); ck(g4(33),2656.76); assert g4(32)<80*32 and g4(33)>80*33
L('Ba1',1,3,
 scommetti("Lasci 1.000 € su un conto. Ogni anno la banca aggiunge il 5% di quello che c'è sopra. Per 30 anni non tocchi niente.","Quanto trovi, a occhio?",
  ["2.500 €: sono 50 € l'anno","3.000 €, un po' di più","4.322 €, molto di più"],2,"Trovi 4.322 €. Con 50 € fissi l'anno ti fermeresti a 2.500 €.",esito="Trovi"),
 guarda(barre([["Se ogni anno togli gli interessi",[[1000,'m'],[1500,'a']],"2.500 €"],["Se li lasci sul conto",[[1000,'m'],[1500,'a'],[1822,'g']],"4.322 €"]],max=4322,leg=[['m','i 1.000 € messi'],['a','interessi su quelli'],['g','interessi sugli interessi']]),None,None),
 fai('leva',"Metti 2.000 € su un conto al 4%, e li lasci lì. Verde: i tuoi soldi. Azzurro: gli interessi sui tuoi soldi. Giallo: gli interessi sugli interessi.","Trascina gli anni finché il giallo supera l'azzurro",
  "All'anno 33 il giallo supera l'azzurro.",
  leva=dict(nome="Anni",min=1,max=40,step=1,da=1,u='anno|anni',calc=dict(a="80*x",g="2000*1.04^x-2000-80*x"),val=[["I tuoi soldi","2000","e0"],["Interessi su quelli","a","e0"],["Interessi sugli interessi","g","e0"]],ok="g>a",a=33,
   fig=fig('colonne',n=["1","40"],fino="x",s=[["","m","2000"],["","a","80*t"],["","g","2000*1.04^t-2000-80*t"]],xl=[["1","anno 1"],["40","anno 40"]],leg=[['m','i tuoi soldi'],['a','interessi su quelli'],['g','interessi sugli interessi']])),ob="giallo più grande dell'azzurro"),
 domanda("Metti 3.000 € su un conto al 4% l'anno. Alla fine del primo anno prendi tutti gli interessi e li chiudi in un cassetto. Quanti interessi arrivano il secondo anno?",
  [("120 €, come il primo anno",1),("124,80 €, un po' di più","Gli interessi del primo anno non sono più sul conto."),("115,20 €, un po' di meno","Hai tolto solo gli interessi, non i tuoi soldi.")],
  "Quanti soldi ci sono sul conto, all'inizio del secondo anno?","Sul conto ci sono di nuovo 3.000 €."),
 nome("Interesse composto","Si parla di **interesse composto** quando gli interessi restano sul conto e rendono anche loro. Se il conto rende il 5%, ogni anno moltiplichi per 1,05: quello che hai, più il 5%.",
  [("dopo tre anni",r"\A{1.157{,}63} = \B{1.000} \times \C{1{,}05} \times \C{1{,}05} \times \C{1{,}05}"),("più corto",r"\A{1.157{,}63} = \B{1.000} \times \C{1{,}05}^{\D{3}}"),("con le lettere",r"\A{M} = \B{C} \times \C{(1+i)}^{\D{n}}")],
  [("M","quanto trovi alla fine: 1.157,63 €"),("C","i soldi che metti all'inizio: 1.000 €"),("i","il tasso, cioè quanto crescono in un anno: il 5%, che è 0,05"),("n","quanti anni aspetti: 3")],"Dopo trent'anni i 1.000 € sono diventati 4.322 €.",
  esame=[("interesse composto","compound interest"),("interesse semplice: solo sui soldi messi all'inizio","simple interest"),("montante: quanto trovi alla fine","future value"),("capitale: i soldi che metti all'inizio","principal")]),
 piana=d3("Metti 100 € al 10% l'anno e non tocchi niente. Quanto hai dopo due anni?",
  [("121 €",1),("120 €","Hai contato 10 € l'anno per due anni."),("110 €","Questo è dopo un anno solo.")],"Il secondo anno il 10% si calcola su 110 €."),
 tosta=d3("Anna mette 1.000 € al 5% a 25 anni e si ferma lì. Bruno ne mette 2.000, sempre al 5%, ma a 40 anni. A 60 anni chi ha di più?",
  [("Anna",1),("Bruno, ha messo il doppio","Conta anche il tempo."),("Hanno la stessa cifra","Ci vanno vicino.")],"Anna ha quindici anni in più.","Quanto ha già Anna, il giorno in cui Bruno comincia?"),
 fondo=[perche("Perché la formula vale dopo qualsiasi numero di anni?",["il tasso \\(i\\), cioè la percentuale di un anno, non cambia mai","gli interessi restano sul conto","non ci sono altri versamenti, spese o imposte"],
   [(r"M_1=C+iC=C(1+i)","dopo un anno hai i soldi che hai messo, più gli interessi"),(r"M_2=M_1(1+i)=C(1+i)^2","il secondo anno rende tutto quello che c'è sul conto"),(r"M_{k+1}=C(1+i)^k(1+i)=C(1+i)^{k+1}","se la formula vale dopo k anni, vale anche l'anno dopo"),(r"M_n=C(1+i)^n","quindi vale sempre. Questo modo di ragionare si chiama induzione")],
   "Con i nostri numeri:\n#1 € dopo trent'anni|1 × 1,05^30|4,32194 €\n#1.000 € dopo trent'anni|1.000 × 4,32194|4.321,94 €",
   "Se il conto non rende niente, \\(i=0\\) e resta \\(C\\)."),
  quandono("Se il tasso non è sempre uguale","Metti 1.000 €, e in media rendono il 5% l'anno. Ma la media non basta per sapere quanto trovi. Un investimento, per esempio, un anno può salire e l'anno dopo scendere.",
   [("Due anni al 5%","tutti e due gli anni moltiplichi per 1,05\n#dopo due anni|1.000 × 1,05^2|1.102,50 €"),
    ("Un anno +25%, l'altro −15%","la media è sempre il 5%, ma alla fine trovi meno: il −15% si calcola su 1.250 €\n#la media|(25% − 15%) ÷ 2|5%\n#dopo il primo anno|1.000 × 1,25|1.250 €\n#dopo il secondo|1.250 − 1.250 × 15%|1.062,50 €"),
    ("Il 5% l'anno, ma pagato un pezzo ogni mese","gli interessi cominciano prima a rendere. Il 5% è 0,05: ogni mese la banca ne paga un dodicesimo, perché i mesi sono 12\n#quanti mesi|30 × 12|360\n#ogni mese, per 360 mesi|1.000 × (1 + 0,05 ÷ 12)^360|4.467,74 €\n#pagati una volta l'anno|1.000 × 1,05^30|4.321,94 €\n#in più|4.467,74 − 4.321,94|145,80 €")],
   "Quando il tasso cambia serve la media geometrica: il tasso fisso che porta alla stessa cifra. Con due anni è una radice quadrata: cerchi il numero che, moltiplicato per sé stesso, dà la crescita dei due anni. Per esempio, nel secondo caso 1.000 € diventano 1.062,50 €.\n#ogni euro diventa|1.062,50 ÷ 1.000|1,0625 €\n#la radice quadrata|1,0625^(1 ÷ 2)|1,0308\n#la media geometrica|1,0308 − 1|3,08%"),
  spiega(("Che cos'è l'interesse composto?",["gli interessi restano sul conto","l'anno dopo rendono anche loro"]),
   ("Perché la formula vale dopo qualsiasi numero di anni?",["ogni anno moltiplichi per lo stesso numero","se vale dopo k anni, vale anche l'anno dopo"]),
   ("Un investimento fa +25% e l'anno dopo −15%. In media fa +5%. Perché 1.000 € diventano 1.062,50 € e non 1.102,50 €?",["il tasso non è uguale ogni anno: salta una condizione","il −15% si calcola su un totale più alto","il conto, con i numeri"]),
   ("Al 5% l'anno, in quanti anni i soldi raddoppiano?",r"n=\dfrac{\ln 2}{\ln 1{,}05}","14,21 anni","Il tasto ln della calcolatrice serve a trovare quante volte moltiplicare. Qui: quante volte per 1,05 per arrivare a 2.\n#quanti anni|ln(2) ÷ ln(1,05)|14,21\n#la prova|1 × 1,05^14,21|2 €\nSe gli interessi arrivano una volta l'anno, dopo 14 anni non ci sei ancora. Superi il doppio con il quindicesimo.\n#dopo 14 anni|1 × 1,05^14|1,98 €\n#dopo 15 anni|1 × 1,05^15|2,08 €\nA mente c'è la regola del 72: dividi 72 per il tasso.\n#la scorciatoia|72 ÷ 5|14,4"))],
 adesso="Dal secondo anno guadagni anche sugli interessi.",scena=[['pilina','oggi'],['freccia'],['pila','tra 30 anni',1]],serve="Ba1.1.2",fonti=[ADULTI],
 vero="Guarda quanto rende il tuo conto in un anno. Dividi 72 per quel numero: viene più o meno in quanti anni i soldi raddoppiano. All'1% sono 72 anni. Se rende zero, non raddoppiano mai.")

# ------------------------------------------------------------------ 4. il tasso reale
ck(102/101,1.0099,.0001); ck(105/106,.9906,.0001); ck(100*(1.02/1.06-1),-3.77); ck(300/(1500*1.06**10),.1117,.0001); ck(100*(1.05/1.02-1),2.94); ck(100*(1.5/1.4-1),7.14); ck(100*(1.05/1.04-1),.96); ck(100*(1+.05*.74)/1.04-100,-.29); ck(100*(1.03/1.08-1),-4.63)
for a,b,v in((4,1,3),(2,5,-3),(0,2,-2),(6,3,3),(7,9,-2),(1,0,1)): ck(round(100*((1+a/100)/(1+b/100)-1)),v)
L('Ba1',1,4,
 scommetti("Due conti, in due anni diversi. Per ognuno vedi quanto rende, cioè quanto aggiunge la banca ai tuoi soldi. Accanto, quanto salgono i prezzi nello stesso anno.","Con quale, a fine anno, compri più cose?",
  ["Con il conto A","Con il conto B","È uguale"],0,"Con il conto A. Il conto B rende di più, ma quell'anno i prezzi salgono ancora di più.",
  fig=fig('tabella',righe=[["","il conto","i prezzi"],["Conto A","+2%","+1%"],["Conto B","+5%","+6%"]]),esito="Compri di più"),
 guarda(fig('carrelli'),None,None),
 fai('secchi',"Se il conto rende più di quanto salgono i prezzi, compri di più. Se rende meno, compri di meno.","Per ogni conto tocca: con quei soldi compri di più o di meno?",
  "Il primo numero, da solo, non basta mai. Conta se è più alto del secondo.",
  secchi=["Compri di più","Compri di meno"],scene=[["Conto +4%, prezzi +1%",0,""],["Conto +2%, prezzi +5%",1,""],["Conto 0%, prezzi +2%",1,""],["Conto +6%, prezzi +3%",0,""],["Conto +7%, prezzi +9%",1,""],["Conto +1%, prezzi fermi",0,""]]),
 domanda("Prendi 1.500 € al mese. Lo stipendio sale del 3%, e nello stesso anno anche i prezzi salgono del 3%. Quante cose puoi comprare?",
  [("Più o meno le stesse",1),("Il 3% in più","Hai più euro, ma ogni cosa costa di più."),("Il 3% in meno","Succederebbe con lo stipendio fermo.")],
  "Confronta i due aumenti. Uno è più grande dell'altro?","I due aumenti sono uguali."),
 nome("Tasso reale","Il **tasso reale** dice di quanto cresce quello che puoi comprare. Dividi la crescita dei tuoi soldi per la crescita dei prezzi, poi togli 1.",
  [("il conto B",r"\B{1{,}05} \div \C{1{,}06} = 0{,}9906"),("togli 1",r"0{,}9906 - 1 = \A{-0{,}94\%}"),("con le lettere",r"1+\A{r} = (1+\B{n}) \div (1+\C{\pi})")],
  [("r","il tasso reale: per il conto B è −0,94%"),("n","quanto rende il conto: 5%, cioè 0,05"),(r"\pi","quanto salgono i prezzi: 6%, cioè 0,06. È la lettera greca pi, e qui non vuol dire 3,14")],
  "Con il conto A compri circa l'1% in più. Con il conto B circa l'1% in meno.",
  esame=[("tasso nominale: quello scritto sul conto","nominal interest rate"),("tasso reale: quello che conta per la spesa","real interest rate"),("equazione di Fisher: la formula che li lega","Fisher equation")],
  regole=dict(anno=2026,x=["Sugli interessi di un conto in Italia si paga un'imposta del 26%: è la parte che va allo Stato. La trattiene la banca: a te arriva il resto.","Su 5 € di interessi l'imposta è 5 × 26% = 1,30 €. Te ne restano 5 − 1,30 = 3,70 €."],fonti=[IMPOSTA,ISTR730])),
 piana=d3("Il conto rende il 3% e i prezzi salgono dell'1%. A fine anno, con i tuoi soldi compri di più o di meno?",
  [("Di più",1),("Di meno","Succede quando i prezzi salgono più del conto."),("Uguale","Sarebbe uguale con due numeri uguali.")],"Il 3% è più alto dell'1%."),
 tosta=d3("Hai un debito al 2% fisso. Ogni mese paghi una rata di 300 €, sempre uguale. Il tuo stipendio è 1.500 € al mese. I prezzi e lo stipendio salgono del 6% l'anno. Quanto pesa la rata sullo stipendio, anno dopo anno?",
  [("Sempre di meno",1),("Sempre di più, perché sale tutto","La rata non sale."),("Sempre uguale, il tasso è fisso","La rata è uguale, lo stipendio no.")],"La rata resta ferma, lo stipendio sale.","Tra un anno la rata è uguale. E lo stipendio?"),
 fondo=[perche("Perché si divide e non si sottrae?",["il rendimento del conto e i prezzi riguardano lo stesso anno","i prezzi sono quelli delle cose che compri tu","non ci sono spese né imposte"],
   [(r"1+n","gli euro che hai a fine anno, per ogni euro messo"),(r"1+\pi","gli euro che servono per comprare quello che prima costava 1 €"),(r"1+r=\dfrac{1+n}{1+\pi}","quante volte riesci a comprarlo: per questo si divide"),(r"r=n-\pi-r\pi","porti il divisore dall'altra parte, fai la moltiplicazione e isoli r. La sottrazione dimentica solo l'ultimo pezzo")],
   "Con un conto al 5% e i prezzi al 2%:\n#la divisione|1,05 ÷ 1,02 − 1|2,94%\n#la sottrazione|5% − 2%|3%\n#di quanto sbaglia|3% − 2,94%|0,06%\n#è il pezzo dimenticato|2,94% × 2%|0,06%\nLa differenza tra due percentuali si conta in **punti percentuali**: qui la sottrazione sbaglia di 0,06 punti.",
   "Se i prezzi restano fermi, \\(\\pi=0\\) e il tasso reale è proprio quello del conto."),
  quandono("Quando la sottrazione inganna","Con numeri piccoli la sottrazione va bene. Con quelli grandi sbaglia parecchio. E poi ci sono le imposte.",
   [("Conto 50%, prezzi 40%","la differenza tra i due conti è grande\n#con la sottrazione|50% − 40%|10%\n#con la divisione|1,50 ÷ 1,40 − 1|7,14%"),
    ("Conto 5%, prezzi 4%","senza imposta compri un po' di più\n#il tasso reale|1,05 ÷ 1,04 − 1|0,96%"),
    ("Lo stesso conto, con l'imposta del 26% sugli interessi","con l'imposta compri un po' di meno. Il 3,70% in più vuol dire per 1,037\n#quello che ti resta|5% − 5% × 26%|3,70%\n#il tasso reale|1,037 ÷ 1,04 − 1|−0,29%")],
   "L'imposta si paga su tutti gli interessi in euro. Si paga anche quando servono solo a coprire l'aumento dei prezzi."),
  spiega(("Che cos'è il tasso reale?",["quanto cresce quello che puoi comprare","non è la percentuale che leggi sul conto"]),
   ("Perché si divide, e la sottrazione è solo una scorciatoia?",["quello che ti avanza si spende ai prezzi nuovi","con numeri piccoli la differenza quasi non si vede"]),
   ("Quando un conto al 5% ti fa perdere?",["quando i prezzi salgono di più","anche prima, se ci sono imposte o spese"]),
   ("Il conto rende il 3%, i prezzi salgono dell'8%. Qual è il tasso reale esatto?",r"\dfrac{1{,}03}{1{,}08}-1","−4,63%","Parti da 100 € e da un carrello che costa 100 €.\n#i tuoi soldi, a fine anno|100 × 1,03|103 €\n#il carrello, a fine anno|100 × 1,08|108 €\n#quanta parte ne compri|103 ÷ 108|0,9537\n#il tasso reale|0,9537 − 1|−4,63%\n#con la sottrazione|3% − 8%|−5%"))],
 adesso="Non conta quanto rende il conto. Conta se rende più dei prezzi.",scena=[['bancomat','A rende il 2%'],['carrello','chi lo riempie?',1],['bancomat','B rende il 5%']],serve="Ba1.1.3",fonti=[QUADERNI],
 vero="Cerca due numeri di oggi: quanto rende il tuo conto in un anno, tolta l'imposta, e l'ultima inflazione sul sito dell'Istat. Fai la sottrazione. Viene sopra o sotto zero?")

# ------------------------------------------------------------------ 5. che cos'è la moneta
ck(100*1633/11381,14.35); ck(11381-1633,9748); ck(30+.04*2,30.08); ck(30+.04*5100,234); ck(20*2,40); ck(100*1633/17764,9.19); ck(1000/.1,10000); ck(1000+900+810,2710); ck(1/.01,100); ck(80+100,180); ck(1200-100,1100); ck(270+20,290); ck(30+.04*25,31); ck(100*40/(40+760),5); ck(100*1633/9748,16.75); ck((1+.1675)/(.1675+.01),6.58); ck(331.6+1954.7,2286.3); ck(1633+2286,3919); ck(11381/3919,2.904); ck(100*2286/9748,23.45); ck((1+.1675)/(.1675+.2345),2.904)
_tre=lambda a,b,c: [["Devo accettarlo",*a],["Posso dire di no",*b],["È vietato",*c]]
L('Ba1',1,5,
 stima("In tasca hai una banconota da 50 €. Sul conto leggi 50 €. Adesso prendi tutti i soldi pronti da spendere nei Paesi dell'euro, in tasca e sui conti, e dividili in gruppi da 100 €.","Di ogni 100 €, quanti sono banconote?",0,100,1,14,6,"€",
  "Circa 14. Gli altri 86 sono numeri scritti sui conti. Non c'è un foglio in cassaforte per ognuno.",esito="Banconote"),
 guarda(fig('griglia',n=100,col=10,forma='moneta',gruppi=[[14,'m'],[86,'a']],leg=[['m','14 € in banconote'],['a','86 € sui conti']],lab="Cento euro pronti da spendere: 14 in banconote, 86 sui conti"),None,None),
 fai('simula',"Per un giorno la cassa della bottega è tua. Arrivano sette pagamenti. Per ognuno di' che cosa prevede la regola.","Indovina la regola in tutti e 7 i pagamenti","-",ob="7 regole su 7",
  simula=dict(stato=dict(r=0,k=0),mostra=[["Regole giuste","r","n0"],["Soldi persi","k","e2"]],fig=dict(v="r",u="n0",min=0,max=7),cade=["r<0",""],ok="r>=7",
   no="Le regole giuste non sono ancora 7. I numeri da ricordare sono tre: 5.000 € per i contanti, 50 monete, più di metà foglio. Rigioca: i pagamenti sono gli stessi.",turni=[
   dict(t="Pagamento 1",b="1",x="Una ragazza compra un quaderno da 2 € e vuole usare la carta.",opz=_tre(
     [dict(r="r+1"),"Sì. Chi vende deve accettare la carta per qualunque cifra."],
     [dict(k="k+30.08"),"Invece devi. Rischi una multa: 30 + 4% × 2 = 30,08 €."],
     [dict(k="k+30.08"),"Anzi, devi. Rischi una multa: 30 + 4% × 2 = 30,08 €."])),
   dict(t="Pagamento 2",b="2",x="Un signore ha svuotato il salvadanaio: paga 60 € con 60 monete da 1 €.",opz=_tre(
     [dict(r="r"),"Non proprio. Le puoi prendere, ma non sei obbligato: sono più di 50 monete."],
     [dict(r="r+1"),"Sì. Oltre 50 monete puoi rifiutare. Vi accordate: 50 monete e una banconota da 10."],
     [dict(k="k+60"),"Vietato no: se vuoi, le prendi. Perdi una vendita da 60 €."])),
   dict(t="Pagamento 3",b="3",x="Una cliente compra un armadio e mette sul banco 6.000 € in banconote.",opz=_tre(
     [dict(k="k+1000"),"Da 5.000 € in su i contanti sono vietati. La multa parte da 1.000 €, per te e per lei."],
     [dict(r="r"),"Non puoi scegliere: da 5.000 € in su è vietato, anche se siete d'accordo."],
     [dict(r="r+1"),"Sì. Da 5.000 € in su serve un bonifico o la carta."])),
   dict(t="Pagamento 4",b="4",x="Un ragazzo paga con una banconota da 20 €. Manca un angolo grande.",opz=_tre(
     [dict(r="r"),"Se la prendi, tocca a te portarla a cambiare. Ma potevi chiederne un'altra."],
     [dict(r="r+1"),"Sì. Lui non perde niente: con più di metà foglio, la Banca d'Italia gliela cambia."],
     [dict(k="k+20"),"Quella banconota vale ancora. Perdi una vendita da 20 €."])),
   dict(t="Pagamento 5",b="5",x="Una coppia compra una cucina da 5.100 € e vuole pagarla con la carta.",opz=_tre(
     [dict(r="r+1"),"Sì. Il limite dei 5.000 € vale solo per i contanti."],
     [dict(k="k+234"),"Invece devi. La multa: 30 + 4% × 5.100 = 234 €."],
     [dict(k="k+234"),"Il limite dei 5.000 € è per i contanti. La multa: 30 + 4% × 5.100 = 234 €."])),
   dict(t="Pagamento 6",b="6",x="Torna la cliente dell'armadio: «3.000 € in banconote oggi e 3.000 domani, così stiamo sotto il limite».",opz=_tre(
     [dict(k="k+1000"),"L'armadio è uno e costa 6.000 €. La multa parte da 1.000 €."],
     [dict(r="r"),"Non puoi scegliere: l'armadio è uno e costa 6.000 €."],
     [dict(r="r+1"),"Sì. L'armadio è uno e costa 6.000 €: dividere il pagamento non cambia la regola."])),
   dict(t="Pagamento 7",b="7",x="Una signora paga 40 € con 20 monete da 2 €.",opz=_tre(
     [dict(r="r+1"),"Sì. Conta quante sono, non quanto valgono: 20 è meno di 50."],
     [dict(k="k+40"),"Fino a 50 monete devi. Perdi una vendita da 40 €."],
     [dict(k="k+40"),"Fino a 50 monete devi prenderle. Perdi una vendita da 40 €."]))])),
 domanda("Vendi il motorino al vicino per 5.400 €. Arriva con tutti i soldi in banconote. Che cosa gli rispondi?",
  [("Va bene, siamo due privati","-"),("Va bene, ma in due giorni: 2.700 e 2.700","-"),("Meglio un bonifico: così è vietato",1)],"-","-"),
 nome("Moneta","-",
  [("nell'area euro, in miliardi di euro",r"\A{11.381}=\B{1.633}+\C{9.748}"),("con le lettere",r"\A{M}=\B{C}+\C{D}")],
  [("M","i soldi pronti da spendere, a ottobre 2026"),("C","le banconote, fatte dalla banca centrale"),("D","tutto il resto: quasi solo soldi sui conti, che le banche devono ai clienti")],conto="Sono circa",
  fig=fig('tabella',righe=[["","In tasca","Sul conto"],["Che cos'è","un foglio","un numero"],["Chi lo fa","la banca centrale","la tua banca"],["Se perdi portafoglio e carta","è perso","c'è ancora"],["Per pagare 5.000 €","vietato","si può"]]),
  esame=[("moneta a corso legale: per legge si accetta nei pagamenti","legal tender"),("moneta fiduciaria: non si può cambiare in oro","fiat money"),("moneta bancaria: i depositi, cioè i soldi sui conti","bank money, deposits"),("aggregati monetari: M1 sono i contanti più i conti da cui prelevi subito","monetary aggregates")],
  regole=dict(anno=2026,x=["Da 5.000 € in su non si paga in contanti, nemmeno tra privati. Versare o prelevare sul proprio conto non è un pagamento.","Lo stipendio è un caso a parte: l'azienda non può pagarlo in contanti, nemmeno se è basso. Per chi lavora in casa, come colf e badanti, questo divieto non c'è.","Dividere apposta un pagamento non aiuta: conta il prezzo intero. Le rate vere, scritte in un contratto, di solito sono ammesse.","Dal 10 luglio 2027 ci sarà un tetto europeo di 10.000 € per chi compra da negozi e aziende. Ogni Paese può tenerne uno più basso: in Italia, a dicembre 2026, resta 5.000.","Chi rifiuta la carta rischia 30 € più il 4% della cifra. Non vale se l'apparecchio è davvero guasto."],fonti=[CONTANTI,STIPENDI,RATE,TETTOUE,POS])),
 piana=d3("Sul conto hai 270 €. In tasca hai 30 €, e ne versi 20 allo sportello. Quanto ti deve la banca, adesso?",
  [("290 €",1),("300 €","-"),("250 €","-")],"-"),
 tosta=d3("Il cane ha mangiato un pezzo della tua banconota da 100 €. Te ne resta il 60%. La porti alla Banca d'Italia. Quanto ti danno?",
  [("100 €",1),("60 €","-"),("Niente: è rovinata","-")],"-","-"),
 fondo=[perche("Quanta moneta nasce da 1.000 € versati?",["la banca tiene ferma una quota \\(r\\) di ogni deposito: si chiama riserva","presta tutto il resto","chi riceve i soldi prestati, o chi li incassa dopo, li mette su un conto"],
   [(r"D_1=V","il primo deposito D₁ è il versamento V: per esempio 1.000 €"),(r"D_2=V\,(1-r)","la banca tiene ferma la quota r e presta il resto. Quei soldi finiscono su un altro conto, e lì sono un deposito nuovo"),(r"T=V\,[1+(1-r)+(1-r)^2+\dots]","il giro si ripete, ogni volta un po' più piccolo. T è la somma di tutti i depositi"),(r"T=\dfrac{V}{r}","togli il primo versamento V. I pezzi che restano sono ancora tutto T, ma per (1 − r): quindi T − V = T − rT, cioè rT = V. Dividi per r")],
   "Prova con una riserva del 10%: la banca tiene fermi 10 € ogni 100 e presta gli altri 90.\n#il primo deposito||1.000 €\n#il secondo|1.000 × (1 − 10%)|900 €\n#il terzo|900 × (1 − 10%)|810 €\n#+dopo tre giri|somma|2.710 €\n#con tutti i giri|1.000 ÷ 10%|10.000 €",
   "Con \\(r=1\\) la banca tiene fermo tutto, non presta niente, e i 1.000 € restano 1.000.",
   anche="Il numero \\(1 \\div r\\) si chiama **moltiplicatore**. Nell'area euro la riserva obbligatoria è circa l'1% dei depositi. Se questo racconto bastasse, ogni euro ne farebbe nascere cento.\n#il moltiplicatore|1 ÷ 1%|100\nAll'esame si conta anche chi tiene banconote in tasca. Scrivi \\(c\\) per le banconote divise per i depositi. Tutta la moneta è allora \\(1+c\\) volte i depositi. Banconote e riserve insieme si chiamano **base monetaria**, e sono \\(c+r\\) volte i depositi. Dividi, e il moltiplicatore diventa \\((1+c) \\div (c+r)\\).\n#i depositi, in miliardi|11.381 − 1.633|9.748\n#c, a ottobre 2026|1.633 ÷ 9.748|16,75%\n#con la riserva dell'1%|(1 + 16,75%) ÷ (16,75% + 1%)|6,58\nAdesso i dati veri. Per esempio, a ottobre 2026 le banche avevano alla banca centrale 331,6 miliardi sui conti e 1.954,7 in depositi di un giorno. È molto più dell'obbligo.\n#le riserve, in miliardi|331,6 + 1.954,7|2.286,3\n#la base monetaria|1.633 + 2.286,3|3.919,3\n#il moltiplicatore vero|11.381 ÷ 3.919,3|2,9\nIl libro dice 6,58, i dati 2,9. Le banche hanno tante riserve in più, e non per questo prestano di più."),
  quandono("Le banche centrali lo raccontano al contrario","Nel conto dei libri prima arriva il deposito, poi il prestito. La Banca d'Inghilterra nel 2014, e la Bundesbank, cioè la banca centrale tedesca, nel 2017 hanno spiegato che in pratica comincia tutto dal prestito.",
   [("Ti prestano 1.000 €","la banca scrive due numeri nello stesso momento. Non li toglie dal conto di un altro cliente: è moneta nuova\n#hai sul conto||1.000 €\n#devi alla banca||1.000 €"),
    ("Restituisci i 1.000 €","i due numeri si cancellano, e quella moneta non c'è più\n#sul conto|1.000 − 1.000|0 €\n#il debito|1.000 − 1.000|0 €"),
    ("Può crearne quanta ne vuole?","no. Serve qualcuno che chieda un prestito e che possa restituirlo. La banca deve avere abbastanza soldi dei soci per coprire le perdite. E il tasso della banca centrale decide quanto costa")],
   "Nel 2014 l'economista Richard Werner ha guardato i conti di una piccola banca tedesca mentre dava un prestito vero. Nessun altro conto era sceso. È un caso solo, e se ne discute. Quando i soldi vanno a un'altra banca, infatti, la prima deve comunque procurarsi le riserve per pagarla."),
  spiega(("Quali sono i tre mestieri della moneta?",["**mezzo di scambio**: la dai e ricevi una cosa. Senza, chi vende pane e vuole scarpe deve trovare un calzolaio che vuole pane: è la doppia coincidenza dei bisogni","**unità di conto**: tutti i prezzi si scrivono in euro, quindi si confrontano","**riserva di valore**: la tieni e la spendi dopo. Se i prezzi salgono, questo mestiere lo fa peggio"]),
   ("Perché un foglio vale 50 €?",["per legge si accetta, e la banca centrale usa i tassi perché i prezzi salgano poco: la BCE punta al 2% l'anno","ognuno lo prende perché conta che lo prenderanno gli altri","se la fiducia finisce, finisce il valore: in Germania, a novembre 1923, un dollaro costava 4.200 miliardi di marchi"]),
   ("Quando un numero sul telefono sarà della banca centrale?",["con l'**euro digitale**: come il contante, ma sul telefono, e con un limite a quanto puoi tenerne","il 10 dicembre 2026 Parlamento europeo e governi si sono accordati sulle regole. A fine dicembre mancava ancora il voto finale","la prova è prevista dal 2027. L'uso vero non prima del 2029, se la BCE decide di sì"]),
   ("M1 sono i soldi pronti da spendere. M3 aggiunge quelli quasi pronti, come i depositi vincolati per poco: in tutto circa 17.764 miliardi. Che parte di M3 sono le banconote?",r"\dfrac{1.633}{17.764}","Circa il 9%","Le banconote sono sempre le stesse. Cresce il numero sotto.\n#su M1|1.633 ÷ 11.381|14%\n#su M3|1.633 ÷ 17.764|9%\nPiù larga è la misura della moneta, meno contano le banconote. E per la BCE tra un terzo e metà delle banconote, circa, sta fuori dai Paesi dell'euro: dentro, la parte di carta è ancora più piccola."))],
 adesso="In tasca ho un foglio della banca centrale. Sul conto ho una promessa della mia banca.",scena=[['portafoglio','in tasca'],['telefono','sul conto',1],['banca','chi li fa?']],fonti=[MONETA,BANCONOTE,FUORI,MASSE,CENTESIMI,CAMBIO,SOSPETTE,INGHILTERRA,BUNDESBANK,WERNER,RISERVA,SCOTTI,DIGITALE,WEIMAR],
 vero="Apri l'app della tua banca e leggi il saldo disponibile. Poi conta i soldi nel portafoglio. Dividi quelli di carta per la somma dei due, e moltiplica per 100. Per esempio, con 40 € in tasca e 760 sul conto viene 5: di ogni 100 € che puoi spendere, 5 sono di carta.")

racconto('Ba1',1,"Siamo alla torre dell'orologio. Le lancette girano, e intanto i prezzi cambiano. Rally tiene 100 € in un cassetto, ed è sicuro che varranno sempre uguale.",
 ["dire quante cose comprano i tuoi soldi, oggi e tra vent'anni","calcolare due sconti, uno dopo l'altro","vedere quanto crescono i soldi su un conto, e se crescono più dei prezzi"])
