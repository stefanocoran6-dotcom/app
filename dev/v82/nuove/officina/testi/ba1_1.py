"""Ba1, capitolo 1, «I soldi nel tempo». La torre dell'orologio. È il primo capitolo dell'app: la prima lezione è la prima cosa che vede chiunque.
L'apertura dell'app fa la stessa domanda della lezione 1 (100 €, il caffè da 1 a 2 €, da 0 a 100, risposta 50): se si cambia qui, si cambia anche là.
Che cosa invecchia: l'imposta del 26% sugli interessi (lezione 4) e la regola dei 30 giorni sugli sconti (lezione 2).
Lezione 5: le banconote (BCE, ottobre 2026), M1 (agosto 2026) e M3 (luglio 2026), a che punto è l'euro digitale.
Lezione 6: il limite dei contanti (dal 10 luglio 2027 c'è anche il tetto europeo) e la multa per chi rifiuta la carta. A fine 2026 la legge europea sul corso legale aspetta il voto finale, e il ministero dell'Economia sta riscrivendo le regole antiriciclaggio: da lì viene la multa minima di 1.000 €.
Lezione 7: l'inflazione dei cinque gruppi di famiglie (Istat, terzo trimestre 2026) e quella percepita (BCE, febbraio 2026). L'anno con i quattro rincari è inventato."""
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
# le fonti delle lezioni 5, 6, 7 e 8, tutte riviste a dicembre 2026
CONTANTI=("Money.it, «Quanto si può pagare in contanti? I limiti massimi per il 2026»","https://www.money.it/limite-pagamento-contanti-quanto-si-puo-pagare-o-versare")
TETTOUE=("Investire Oggi, «Limite contanti: regole nazionali o UE?», sul regolamento (UE) 2024/1624","https://www.investireoggi.it/limite-contanti-2025-regole-nazionali-o-ue/")
RATE=("Federazione Italiana Pallacanestro, «Limite utilizzo contante 2024»: riporta la risposta del Ministero dell'Economia sulle rate","https://sportellofiscalelegale.fip.it/wp-content/uploads/2024/01/20240110_Fip_News-Limite-utilizzo-contante-2024.pdf")
STIPENDI=("QuiFinanza, «Stipendio pagato in contanti: quando scatta la multa», sulla legge 205/2017 e l'interpello 3/2026","https://quifinanza.it/lavoro/stipendio-contanti-multa-azienda-ministero-lavoro/1024711/")
POS=("Confcommercio, «POS obbligatorio»","https://www.confcommercio.it/-/pos-obbligatorio")
MONETA=("Banca centrale europea, «Che cos'è la moneta?»","https://www.ecb.europa.eu/ecb/educational/explainers/tell-me-more/html/what_is_money.it.html")
BANCONOTE=("BCE, situazione contabile dell'Eurosistema, 13 ottobre 2026: le banconote in circolazione (1.633 miliardi anche in quella del 3 novembre) e i soldi che le banche tengono alla banca centrale","https://www.ecb.europa.eu/press/annual-reports-financial-statements/wfs/2026/html/ecb.fst261013.it.html")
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
LIVELLI=("BCE, allegato agli andamenti monetari di luglio 2026 (copia della Banque de France): M1 a 11.293 miliardi, M3 a 17.614. Trading Economics dà M1 a 11.293 miliardi anche ad agosto","https://www.banque-france.fr/system/files/2026-08/ecb-monetary-development-202607_annex_en.pdf")
FITD=("Fondo interbancario di tutela dei depositi, opuscolo informativo","https://www.fitd.it/Content/public/FITD_opuscolo_informativo_cosa_facciamo.pdf")
RIFIUTO=("Brocardi, codice penale, articolo 693: rifiuto di monete aventi corso legale","https://www.brocardi.it/codice-penale/libro-terzo/titolo-i/capo-i/sezione-iii/art693.html")
TAGLI=("Commissione europea, raccomandazione 2010/191/UE del 22 marzo 2010: che cosa vuol dire corso legale, e quando si può rifiutare una banconota grande","https://eur-lex.europa.eu/eli/reco/2010/191/oj/eng")
TAGLI2=("EUbusiness, «Legal tender for euro cash», 2010: la buona fede e il resto che manca","https://eubusiness.com/euro/legal-tender-10")
BAUMOL=("Baumol, «The Transactions Demand for Cash», 1952, e Tobin, «The Interest-Elasticity of Transactions Demand for Cash», 1956: il modello è riassunto e provato in Alvarez e Lippi, NBER 13416","https://www.nber.org/papers/w13416")
ALVAREZ=("Alvarez e Lippi, «Financial Innovation and the Transactions Demand for Cash», Econometrica, 2009","https://ideas.repec.org/a/ecm/emetrp/v77y2009i2p363-402.html")
ALVAREZ06=("Alvarez e Lippi, prima versione dello studio, 2006: ogni prelievo è tra 1,1 e 1,4 volte il contante medio, e il modello direbbe 2","https://www.bportugal.pt/sites/default/files/2006cme_alvarez.pdf")
MISTO=("SumUp, «Limite pagamento contanti 2026»: una parte in contanti sotto il limite, il resto con carta o bonifico","https://www.sumup.com/it-it/gestire-attivita/pagamenti/limite-pagamento-contanti/")
FATTOQ=("Il Fatto Quotidiano, 2 novembre 2021: i numeri di «Pecunia olet»","https://www.ilfattoquotidiano.it/2021/11/02/contante-lo-studio-bankitalia-alzare-la-soglia-a-3mila-euro-ha-allargato-leconomia-illegale-renzi-garantiva-non-aiuta-levasione/6375921/")
SECCHI_=("Lippi e Secchi, Banca d'Italia, Temi di discussione 697, dicembre 2008, sulle famiglie italiane dal 1989 al 2004","https://econpapers.repec.org/RePEc:bdi:wptemi:td_697_08")
PECUNIA=("Giammatteo, Iezzi e Zizza, «Pecunia olet», Banca d'Italia, 2021, poi Journal of Economic Behavior & Organization, 2022","https://www.bancaditalia.it/pubblicazioni/qef/2021-0649/index.html")
CARTELLI=("PMI.it, «Euro digitale: obblighi, contanti, commissioni», dicembre 2026: l'accordo europeo sul corso legale di banconote e monete","https://www.pmi.it/economia/mercati/495259/euro-digitale-obblighi-contanti-commissioni.html")
PAGELLA=("Pagella Politica, «Tetto al contante»: le due posizioni","https://pagellapolitica.it/dizionario/tetto-al-contante")
AFFITTI=("PMI.it, «Rivalutazione affitti Istat», dicembre 2026: l'indice FOI, la clausola nel contratto, la cedolare secca","https://www.pmi.it/economia/mercati/373214/istat-e-affitti-scatto-e-calcolo-adeguamento-per-le-locazioni.html")
ISTAT22=("Istat, prezzi al consumo di dicembre 2022: 12,1% per le famiglie con la spesa più bassa, 7,2% per quelle con la più alta","https://www.istat.it/it/files/2023/01/Prezzi-al-consumo_Def_Dic2022.pdf")
ISTAT26=("Istat, prezzi al consumo di settembre 2026: l'inflazione per gruppi di famiglie nel terzo trimestre","https://www.istat.it/comunicato-stampa/prezzi-al-consumo-settembre-2026")
ISTAT26A=("Istat, prezzi al consumo di marzo 2026: l'inflazione per gruppi di famiglie nel primo trimestre","https://www.istat.it/comunicato-stampa/prezzi-al-consumo-marzo-2026-2/")
UNITA=("Brocardi, codice del consumo, articolo 14: il prezzo per unità di misura","https://brocardi.it/codice-del-consumo/parte-ii/titolo-ii/capo-iii/sezione-i/art14.html")
DACUNTO=("D'Acunto, Malmendier, Ospina e Weber, «Exposure to Grocery Prices and Inflation Expectations», Journal of Political Economy, 2021","https://www.nber.org/papers/w26237")
PERCEPITA=("BCE, discorso del 26 febbraio 2026: l'inflazione percepita e quella misurata","https://ecb.europa.eu/press/key/date/2026/html/ecb.sp260226~87d6c12449.en.html")
ARKES=("Arkes e Blumer, «The Psychology of Sunk Cost», 1985","https://cognition.aau.at/bg/BA/Arkes%20%26%20Blumer%201985.pdf")
FERRARO=("Ferraro e Taylor, «Do Economists Recognize an Opportunity Cost When They See One?», 2005","https://ideas.repec.org/a/bpj/bejeap/vcontributions.4y2005i1n7.html")
POTTER=("Potter e Sanders, la risposta a Ferraro e Taylor, Southern Economic Journal, 2012","https://ideas.repec.org/a/wly/soecon/v79y2012i2p248-256.html")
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
ck(100*1633/11300,14.45); ck(11300-1633,9667); ck(100*1633/17600,9.28); ck(1000/.1,10000); ck(1000+900+810,2710); ck(1/.01,100); ck(80+100,180); ck(1200-100,1100); ck(270+20,290); ck(100*40/(40+760),5)
ck(100*1633/9667,16.89); ck((1+.1689)/(.1689+.01),6.53); ck(331.6+1954.7,2286.3); ck(1633+2286.3,3919.3); ck(11300/3919.3,2.88); ck(100*2286.3/9667,23.65); ck(1.1689/(.1689+.2365),2.88)
# la giornata in banca: cassa e debiti verso i clienti, turno per turno
ck(100+50,150); ck(150-30,120); ck(120+100,220); ck(220-120,100); ck(500+400,900); ck(2000+600-300,2300); ck(2000-300,1700)
_banca=lambda c,d,*o: [[t,dict(c=str(c),d=str(d),**(dict(g="g+1") if ok else {})),x] for t,ok,x in o]
L('Ba1',1,5,
 stima("In tasca hai una banconota da 50 €. Sul conto leggi 50 €. Adesso prendi tutti i soldi pronti da spendere nei Paesi dell'euro, in tasca e sui conti, e dividili in gruppi da 100 €.","Di ogni 100 €, quanti sono banconote?",0,100,1,14,6,"€",
  "Circa 14. Gli altri 86 sono numeri scritti sui conti. Non c'è un foglio in cassaforte per ognuno.",esito="Banconote"),
 guarda(fig('griglia',n=100,col=10,forma='moneta',gruppi=[[14,'m'],[86,'a']],leg=[['m','14 € in banconote'],['a','86 € sui conti']],lab="Cento euro pronti da spendere: 14 in banconote, 86 sui conti"),None,None),
 fai('simula',"Per un giorno la banca sei tu. Al mattino hai 100 € di banconote in cassa. E devi 100 € a Ivo, il tuo unico cliente.","Di' ogni volta che cosa succede ai due numeri: indovinane almeno 4 su 6","-",ob="4 risposte giuste su 6",
  simula=dict(stato=dict(c=100,d=100,g=0),mostra=[["Banconote in cassa","c","e0"],["Devi ai clienti","d","e0"]],cade=["c<0",""],ok="g>=4",
   no="Le risposte giuste sono meno di 4. Per ogni turno fatti due domande. Si è mosso un foglio? Allora cambia la cassa. Cambia la somma di tutti i conti? Allora cambia quello che devi.",turni=[
   dict(t="Mattina, primo cliente",b="1",x="Sara apre un conto e versa una banconota da 50 €.",opz=_banca(150,150,
     ["Cassa +50, devi +50",1,"Sì: 100 + 50 = 150 €. Il foglio adesso è tuo, e in cambio li devi a Sara."],
     ["Cassa +50, devi uguale",0,"La cassa sale, ma quei 50 € li devi a Sara: 150 e 150."],
     ["Cassa uguale, devi +50",0,"Li devi a Sara, ma il foglio è entrato in cassa: 150 e 150."])),
   dict(t="Secondo cliente",b="2",x="Ivo preleva 30 €: vuole banconote.",opz=_banca(120,120,
     ["Cassa −30, devi uguale",0,"I fogli escono, ma a Ivo devi anche di meno: 120 e 120."],
     ["Cassa −30, devi −30",1,"Sì: 150 − 30 = 120 €. I fogli escono, e a Ivo devi di meno."],
     ["Cassa uguale, devi −30",0,"Devi di meno, ma i fogli sono usciti: 120 e 120."])),
   dict(t="Un pagamento dal telefono",b="3",x="Sara paga 20 € a Ivo con l'app. Tutti e due hanno il conto da te.",opz=_banca(120,120,
     ["Cassa −20, devi uguale",0,"Nessuno ha preso banconote. I 20 € passano dal conto di Sara a quello di Ivo."],
     ["Cassa −20, devi −20",0,"I 20 € non sono usciti dalla banca. Prima li dovevi a Sara, adesso a Ivo."],
     ["Restano uguali tutti e due",1,"Sì. Cambia solo a chi li devi: prima a Sara, adesso a Ivo."])),
   dict(t="Un prestito",b="4",x="Lea ti chiede 100 € in prestito. Glieli scrivi sul conto.",opz=_banca(120,220,
     ["Cassa uguale, devi +100",1,"Sì: 120 + 100 = 220 €. Quei 100 € prima non c'erano su nessun conto. È moneta nuova."],
     ["Cassa −100, devi uguale",0,"Lea non ha preso banconote. Hai scritto un numero sul suo conto: 120 + 100 = 220 €."],
     ["Cassa −100, devi +100",0,"Devi 100 € in più. Ma dalla cassa non esce niente: restano 120 €."])),
   dict(t="Un pagamento con la carta",b="5",x="Lea compra una lampada da 40 € e paga con la carta. Anche il negozio ha il conto da te.",opz=_banca(120,220,
     ["Cassa −40, devi −40",0,"I 40 € passano da un conto all'altro, e i conti sono tutti e due da te."],
     ["Restano uguali tutti e due",1,"Sì. Dovevi 40 € a Lea, adesso li devi al negozio."],
     ["Cassa uguale, devi −40",0,"Lea ne ha 40 in meno, ma il negozio 40 in più: devi sempre 220 €."])),
   dict(t="La sera",b="6",x="Tutti vogliono i loro soldi in banconote: 220 €. Per quanti euro ce n'è?",opz=_banca(0,100,
     ["Per tutti i 220 €",0,"In cassa ci sono 120 €. Li dai tutti, e devi ancora 220 − 120 = 100 €."],
     ["Per 120 €",1,"Sì. E devi ancora 220 − 120 = 100 €. Sono quelli del prestito: scritti, senza un foglio dietro."],
     ["Per 100 €",0,"In cassa ce ne sono 120. I 100 € sono quelli che mancano: 220 − 120 = 100 €."]))])),
 domanda("Versi 500 € in banconote sul tuo conto. La banca presta 400 € a un'altra persona, e glieli scrive sul conto. Quanti soldi ci sono adesso, in tutto, sui due conti?",
  [("900 €",1),("500 €","-"),("100 €","-")],"-","-"),
 nome("Moneta","-",
  [("nell'area euro, in miliardi di euro",r"\A{11.300}=\B{1.633}+\C{9.667}"),("con le lettere",r"\A{M}=\B{C}+\C{D}")],
  [("M","i soldi pronti da spendere: circa 11.300 miliardi ad agosto 2026"),("C","le banconote, fatte dalla banca centrale: 1.633 miliardi a ottobre 2026"),("D","tutto il resto: quasi solo soldi sui conti, che le banche devono ai clienti")],conto="Sono circa",
  fig=fig('tabella',righe=[["","In tasca","Sul conto"],["Che cos'è","un foglio","un numero"],["Chi lo fa","la banca centrale","la tua banca"],["Se perdi portafoglio e carta","è perso","c'è ancora"],["Se la banca fallisce","non cambia niente","garantito fino a 100.000 €"]]),
  esame=[("moneta a corso legale: per legge si accetta nei pagamenti","legal tender"),("moneta fiduciaria: non si può cambiare in oro","fiat money"),("moneta bancaria: i depositi, cioè i soldi sui conti","bank money, deposits"),("aggregati monetari: M1 sono i contanti più i conti da cui prelevi subito","monetary aggregates")]),
 piana=d3("Sul conto hai 270 €. In tasca hai 30 €, e ne versi 20 allo sportello. Quanto ti deve la banca, adesso?",
  [("290 €",1),("300 €","-"),("250 €","-")],"-"),
 tosta=d3("Una banca ha 2.000 € di banconote in cassa, e deve 2.000 € ai clienti. Presta 600 €, e li scrive sul conto di chi li ha chiesti. Poi un cliente preleva 300 €. Alla fine, quanto ha in cassa e quanto deve ai clienti?",
  [("In cassa 1.700 €, ai clienti ne deve 2.300",1),("In cassa 1.100 €, ai clienti ne deve 2.300","-"),("In cassa 1.700 €, ai clienti ne deve 1.700","-")],"-","-"),
 fondo=[perche("Quanta moneta nasce da 1.000 € versati?",["la banca tiene ferma una quota \\(r\\) di ogni deposito: si chiama riserva","presta tutto il resto","chi riceve i soldi prestati, o chi li incassa dopo, li mette su un conto"],
   [(r"D_1=V","il primo deposito D₁ è il versamento V: per esempio 1.000 €"),(r"D_2=V\,(1-r)","la banca tiene ferma la quota r e presta il resto. Quei soldi finiscono su un altro conto, e lì sono un deposito nuovo"),(r"T=V\,[1+(1-r)+(1-r)^2+\dots]","il giro si ripete, ogni volta un po' più piccolo. T è la somma di tutti i depositi"),(r"T=\dfrac{V}{r}","togli il primo versamento V. I pezzi che restano sono ancora tutto T, ma per (1 − r): quindi T − V = T − rT, cioè rT = V. Dividi per r")],
   "Prova con una riserva del 10%: la banca tiene fermi 10 € ogni 100 e presta gli altri 90.\n#il primo deposito||1.000 €\n#il secondo|1.000 × (1 − 10%)|900 €\n#il terzo|900 × (1 − 10%)|810 €\n#+dopo tre giri|somma|2.710 €\n#con tutti i giri|1.000 ÷ 10%|10.000 €",
   "Con \\(r=1\\) la banca tiene fermo tutto, non presta niente, e i 1.000 € restano 1.000.",
   anche="Il numero \\(1 \\div r\\) si chiama **moltiplicatore**. Nell'area euro la riserva obbligatoria è circa l'1% dei depositi. Se questo racconto bastasse, ogni euro ne farebbe nascere cento.\n#il moltiplicatore|1 ÷ 1%|100\nAll'esame si conta anche chi tiene banconote in tasca. Scrivi \\(c\\) per le banconote divise per i depositi. Tutta la moneta è allora \\(1+c\\) volte i depositi. Banconote e riserve insieme si chiamano **base monetaria**, e sono \\(c+r\\) volte i depositi. Dividi, e il moltiplicatore diventa \\((1+c) \\div (c+r)\\).\n#i depositi, in miliardi|11.300 − 1.633|9.667\n#c, nel 2026|1.633 ÷ 9.667|16,89%\n#con la riserva dell'1%|(1 + 16,89%) ÷ (16,89% + 1%)|6,53\nAdesso i dati veri. Per esempio, a ottobre 2026 le banche avevano alla banca centrale 331,6 miliardi sui conti e 1.954,7 in depositi di un giorno. È molto più dell'obbligo.\n#le riserve, in miliardi|331,6 + 1.954,7|2.286,3\n#la base monetaria|1.633 + 2.286,3|3.919,3\n#il moltiplicatore vero|11.300 ÷ 3.919,3|2,88\nIl libro dice 6,53, i dati 2,88. Prova la formula con le riserve vere, al posto dell'1%.\n#r, nel 2026|2.286,3 ÷ 9.667|23,65%\n#la formula|(1 + 16,89%) ÷ (16,89% + 23,65%)|2,88\nQuindi la formula torna sempre. Quello che non torna è pensare che \\(r\\) stia ferma. La banca centrale ha creato molte riserve comprando titoli, cioè debiti di Stati e aziende. Le banche le hanno tenute, e il moltiplicatore è sceso."),
  quandono("Le banche centrali lo raccontano al contrario","Nel conto dei libri prima arriva il deposito, poi il prestito. La Banca d'Inghilterra nel 2014, e la Bundesbank, cioè la banca centrale tedesca, nel 2017 hanno spiegato che in pratica comincia tutto dal prestito.",
   [("Ti prestano 1.000 €","la banca scrive due numeri nello stesso momento. Non li toglie dal conto di un altro cliente: è moneta nuova\n#hai sul conto||1.000 €\n#devi alla banca||1.000 €"),
    ("Restituisci i 1.000 €","i due numeri si cancellano, e quella moneta non c'è più\n#sul conto|1.000 − 1.000|0 €\n#il debito|1.000 − 1.000|0 €"),
    ("Può crearne quanta ne vuole?","no. Serve qualcuno che chieda un prestito e che possa restituirlo. La banca deve avere abbastanza soldi dei soci per coprire le perdite. E il tasso della banca centrale decide quanto costa")],
   "Nel 2014 l'economista Richard Werner ha guardato i conti di una piccola banca tedesca mentre dava un prestito vero. Nessun altro conto era sceso. È un caso solo, e se ne discute. Quando i soldi vanno a un'altra banca, infatti, la prima deve comunque procurarsi le riserve per pagarla."),
  spiega(("Quali sono i tre mestieri della moneta?",["**mezzo di scambio**: la dai e ricevi una cosa. Senza, chi vende pane e vuole scarpe deve trovare un calzolaio che vuole pane: è la doppia coincidenza dei bisogni","**unità di conto**: tutti i prezzi si scrivono in euro, quindi si confrontano","**riserva di valore**: la tieni e la spendi dopo. Se i prezzi salgono, questo mestiere lo fa peggio"]),
   ("Perché un foglio vale 50 €?",["per legge si accetta, e la banca centrale usa i tassi perché i prezzi salgano poco: la BCE punta al 2% l'anno","ognuno lo prende perché conta che lo prenderanno gli altri","se la fiducia finisce, finisce il valore: in Germania, a novembre 1923, un dollaro costava 4.200 miliardi di marchi"]),
   ("Quando un numero sul telefono sarà della banca centrale?",["con l'**euro digitale**: come il contante, ma sul telefono, e con un limite a quanto puoi tenerne","il 10 dicembre 2026 Parlamento europeo e governi si sono accordati sulle regole. A fine dicembre mancava ancora il voto finale","la prova è prevista dal 2027. L'uso vero non prima del 2029, se la BCE decide di sì"]),
   ("M1 sono i soldi pronti da spendere. M3 aggiunge quelli quasi pronti, come i depositi vincolati per poco: in tutto circa 17.600 miliardi, a luglio 2026. Che parte di M3 sono le banconote?",r"\dfrac{1.633}{17.600}","Circa il 9%","Le banconote sono sempre le stesse. Cresce il numero sotto.\n#su M1|1.633 ÷ 11.300|14%\n#su M3|1.633 ÷ 17.600|9%\nPiù larga è la misura della moneta, meno contano le banconote. Sono conti approssimati: i 1.633 miliardi comprendono i fogli nelle casse delle banche, che M1 e M3 lasciano fuori. E per la BCE tra un terzo e metà delle banconote, circa, sta fuori dai Paesi dell'euro: dentro, la parte di carta è ancora più piccola."))],
 adesso="In tasca ho un foglio della banca centrale. Sul conto ho una promessa della mia banca.",scena=[['portafoglio','in tasca'],['appConto','sul conto',1],['banca','chi li fa?']],fonti=[MONETA,BANCONOTE,FUORI,MASSE,LIVELLI,FITD,INGHILTERRA,BUNDESBANK,WERNER,RISERVA,SCOTTI,DIGITALE,WEIMAR],
 vero="Apri l'app della tua banca e leggi il saldo disponibile. Poi conta i soldi nel portafoglio. Dividi quelli di carta per la somma dei due, e moltiplica per 100. Per esempio, con 40 € in tasca e 760 sul conto viene 5: di ogni 100 € che puoi spendere, 5 sono di carta. Non hai un conto? Allora sono 100 su 100.")

# ------------------------------------------------------------------ 6. le regole dei contanti
ck(20-12,8); ck(2500*2,5000); ck(40*.5,20); ck(80*.2,16); ck(100-1.2,98.8); ck(30+.04*25,31); ck(30+.04*2,30.08); ck(30+.04*5100,234); ck(3000*2,6000); ck(20*2,40); ck(5400-5000,400); ck(2700*2,5400); ck(5000-4800,200); ck(5350-5000,350); ck(5000-2000,3000)
# Baumol e Tobin: 7.200 € l'anno in contanti, 50 centesimi a prelievo, conto al 2%
_K=lambda n,Y=7200,b=.5,i=.02: b*n+i*Y/(2*n)
ck(math.sqrt(.02*7200/(2*.5)),12); ck(_K(12),12); ck(_K(6),15); ck(_K(24),15); ck(math.sqrt(.5*7200/(2*.02)),300); ck(math.sqrt(.5*7200/(2*.08)),150); ck(math.sqrt(.5*28800/(2*.02)),600)
ck(math.sqrt(.02*2500/(2*1)),5); ck(_K(5,2500,1),10)
L('Ba1',1,6,
 scommetti("Hai un negozio di mobili. Un divano costa 5.000 €, e una cliente mette sul banco 5.000 € in banconote. Sono tutte buone, e siete d'accordo.","Puoi prenderle?",
  ["Sì: i contanti si accettano sempre","Sì: 5.000 € è proprio il limite","No: è vietato"],2,"No. Da 5.000 € in su i contanti sono vietati, e 5.000 € esatti sono già troppi. Con 4.999 € avresti dovuto accettarli.",
  fig=fig('foglio',titolo="Il conto del divano",righe=[["Divano a tre posti","5.000 €"],["Come paga","banconote"]]),esito="La regola"),
 guarda(fig('tempo',tappe=[["Banconote, sotto 5.000 €","le accetti",'m'],["Banconote, da 5.000 € in su","è vietato",'c'],["Più di 50 monete insieme","puoi dire di no",'g'],["Carta, per qualunque cifra","la accetti",'m'],["Strappata o sospetta","puoi dire di no",'g']],leg=[['m','devi accettare'],['g','puoi scegliere'],['c','vietato']]),None,None),
 fai('secchi',"Un quaderno, un armadio, una cucina: tutti pagano in modo diverso. Guarda che cosa ti danno, quanti pezzi sono, e quanti contanti fanno in tutto.","Sei alla cassa: per ogni pagamento tocca che cosa prevede la regola","-",
  secchi=["Lo devo accettare","Posso dire di no","È vietato"],scene=[
   ["Un quaderno da 2 €, pagato con la carta",0,"-"],
   ["60 € in 60 monete da 1 €",1,"-"],
   ["Un armadio: 6.000 € in banconote",2,"-"],
   ["Una banconota da 20 € senza un angolo grande",1,"-"],
   ["Una cucina da 5.100 €, pagata con la carta",0,"-"],
   ["L'armadio da 6.000 €: 3.000 in banconote oggi, 3.000 domani",2,"-"],
   ["40 € con 20 monete da 2 €",0,"-"]]),
 domanda("Vendi il motorino al vicino per 5.400 €. Arriva con tutti i soldi in banconote. Che cosa gli rispondi?",
  [("Va bene, siamo due privati","-"),("Va bene, ma in due giorni: 2.700 e 2.700","-"),("Meglio un bonifico: così è vietato",1)],"-","-"),
 nome("Corso legale","-",
  [("la multa per il libro da 25 €",r"\A{31}=\B{30}+\C{25}\times 4\%"),("con le lettere",r"\A{M}=\B{F}+\C{P}\times 4\%")],
  [("M","la multa per chi rifiuta la carta"),("F","la parte fissa, sempre 30 €"),("P","il prezzo di quello che vendi")],conto="Sono",
  esame=[("corso legale: per legge si accetta nei pagamenti","legal tender"),("domanda di moneta per le transazioni: quanto contante si tiene per fare acquisti","transactions demand for money"),("modello di Baumol e Tobin: quante volte conviene prelevare","Baumol–Tobin model"),("economia sommersa: lavoro e vendite nascosti al fisco","shadow economy")],
  regole=dict(anno=2026,x=["Da 5.000 € in su non si paga in contanti, nemmeno tra privati. Versare o prelevare sul proprio conto non è un pagamento.","Lo stipendio è un caso a parte: l'azienda non può pagarlo in contanti, nemmeno se è basso. Per chi lavora in casa, come colf e badanti, questo divieto non c'è.","I contanti dati per la stessa cosa si sommano, anche se li dividi in più giorni. Le rate vere, scritte in un contratto, di solito sono ammesse.","Dal 10 luglio 2027 ci sarà un tetto europeo di 10.000 € per chi compra da negozi e aziende. Ogni Paese può tenerne uno più basso: in Italia, a dicembre 2026, resta 5.000.","Chi rifiuta la carta rischia 30 € più il 4% della cifra. Non vale se l'apparecchio è davvero guasto.","Chi rifiuta euro buoni senza un motivo rischia fino a 30 €: è l'articolo 693 del codice penale.","La regola sulle banconote grandi è una raccomandazione della Commissione europea, del 2010: è un consiglio, non una legge.","Il 10 dicembre 2026 Parlamento europeo e governi si sono accordati su una legge per i contanti: vieterà ai negozi i cartelli che li escludono. A fine dicembre mancava ancora il voto finale. I limiti dei singoli Paesi restano."],fonti=[CONTANTI,MISTO,STIPENDI,RATE,TETTOUE,POS,RIFIUTO,CARTELLI])),
 piana=d3("Un ragazzo compra uno zaino da 45 €, e ti dà 45 monete da 1 €. Le puoi rifiutare?",
  [("No, sono meno di 50",1),("Sì, sono troppi spiccioli","-"),("Sì, per 45 € servono banconote","-")],"-","-"),
 tosta=d3("Il cane ha mangiato un pezzo della tua banconota da 100 €. Te ne resta il 60%. La porti alla Banca d'Italia. Quanto ti danno?",
  [("100 €",1),("60 €","-"),("Niente: è rovinata","-")],"-","-"),
 fondo=[perche("Quanto contante conviene tenere in tasca?",["in un anno spendi \\(Y\\) € in contanti, un po' ogni giorno e sempre uguale","ogni prelievo ti costa \\(b\\) €, tra tempo e strada","i soldi lasciati sul conto rendono \\(i\\) in un anno","fai \\(n\\) prelievi uguali, e torni a prelevare quando sei a zero"],
   [(r"C=\dfrac{Y}{2n}","C è il contante che hai in tasca in media. Ogni volta prelevi Y ÷ n. Parti da lì e scendi a zero sempre allo stesso ritmo: in media ne hai la metà"),
    (r"K=b\,n+\dfrac{i\,Y}{2n}","K è il costo di un anno. Il primo pezzo sono gli n prelievi, a b € l'uno. Il secondo sono gli interessi che perdi: i sul contante medio"),
    (r"b\,n\times\dfrac{i\,Y}{2n}=\dfrac{b\,i\,Y}{2}","moltiplica i due pezzi: la n sparisce. Quindi il loro prodotto è sempre lo stesso, quanti prelievi fai non conta"),
    (r"(x+y)^2=(x-y)^2+4xy","vale per due numeri qualunque x e y. Se il prodotto xy è fisso, la somma è la più piccola quando x − y è zero, cioè quando sono uguali"),
    (r"b\,n=\dfrac{i\,Y}{2n}\;\Rightarrow\;n=\sqrt{\dfrac{i\,Y}{2b}}","allora metti uguali i due pezzi. Moltiplichi per n, dividi per b, e fai la radice"),
    (r"C=\sqrt{\dfrac{b\,Y}{2i}}","rimetti questa n nella prima riga. Y ÷ 2 entra nella radice come Y² ÷ 4: dentro resta Y² ÷ 4 per 2b ÷ (iY), cioè bY ÷ (2i). È il contante che conviene avere in media")],
   "Per esempio, spendi 7.200 € l'anno in contanti, un prelievo ti costa 0,50 €, e il conto rende il 2%, già tolte le tasse. Il numero che, moltiplicato per sé stesso, dà 144 è 12.\n#dentro la radice|2% × 7.200 ÷ (2 × 0,50)|144\n#la prova|12 × 12|144\n#ogni volta prelevi|7.200 ÷ 12|600 €\n#in media hai in tasca|600 ÷ 2|300 €\nAdesso il costo di un anno, con tre scelte diverse. Per esempio, con 6 prelievi hai in tasca in media 600 €, con 24 ne hai 150.\n#12 prelievi|12 × 0,50 + 2% × 300|12 €\n#6 prelievi|6 × 0,50 + 2% × 600|15 €\n#24 prelievi|24 × 0,50 + 2% × 150|15 €\nCon 12 i due pezzi sono uguali, 6 € e 6 €, e la somma è la più bassa.",
   "Se \\(i=0\\) il conto non rende niente. Tenere contante non costa, e il modello dice di prelevare tutto in una volta: non conta il rischio di perderlo. Se la radice non è un numero intero, provi i due interi più vicini e tieni quello che costa meno.",
   anche="La radice ha un nome all'esame: **elasticità** di −1/2 al tasso. L'elasticità dice di quanto cambia una cosa, in percentuale, quando un'altra sale dell'1%. Il meno vuol dire che una sale e l'altra scende. Se il tasso sale dell'1%, per esempio dal 2% al 2,02%, il contante scende di circa lo 0,5%. Con i cambi grandi si vede bene: per esempio, con un tasso quattro volte più alto il contante si dimezza.\n#con il tasso al 2%|0,50 × 7.200 ÷ (2 × 2%)|90.000\n#la radice|300 × 300|90.000\n#con il tasso all'8%|0,50 × 7.200 ÷ (2 × 8%)|22.500\n#la radice|150 × 150|22.500\nIn media passi da 300 a 150 €. L'idea è di William Baumol, nel 1952, e di James Tobin, nel 1956."),
  quandono("Che cosa fanno davvero le famiglie","Il modello immagina una persona che torna allo sportello solo quando è a zero. Gli economisti l'hanno provato sulle famiglie italiane.",
   [("Prelevano prima di finire i soldi","Fernando Alvarez e Francesco Lippi, 2009. Se passi davanti a uno sportello comodo, prelevi anche con il portafoglio mezzo pieno. Così hai sempre qualcosa per gli imprevisti. Nel modello prelevi il doppio di quello che hai in tasca in media: per esempio, 600 € contro 300. Le famiglie italiane molto meno: per esempio, tra 1,1 e 1,4 volte nella prima versione dello studio"),
    ("Il tasso conta meno di quanto dice la radice","secondo gli stessi studi la reazione è più piccola di 1/2, senza contare il segno. Chi può prelevare spesso e senza fatica tiene già poco contante, con qualunque tasso"),
    ("Contano gli sportelli vicini","Francesco Lippi e Alessandro Secchi, Banca d'Italia, 2008, sulle famiglie italiane dal 1989 al 2004. Quanto contante tieni, e quanto guardi il tasso, dipende da quanto è facile prelevare")],
   "Il modello resta utile. Dice quali cose contano: quanto spendi, quanto ti costa prelevare, quanto rende il conto. Il numero preciso cambia da persona a persona."),
  spiega(("Che cosa vuol dire corso legale?",["per legge chi aspetta dei soldi accetta gli euro, al valore scritto sopra","il debito è pagato, anche se chi li riceve preferiva altro"]),
   ("Perché uno Stato mette un limite ai contanti?",["un bonifico lascia scritto chi ha pagato chi, una banconota no. Chi vuole un limite basso dice che così è più difficile nascondere i guadagni al fisco","nel 2016 l'Italia ha alzato il limite da 1.000 a 3.000 €. Giammatteo, Iezzi e Zizza, della Banca d'Italia, trovano che è cresciuta l'economia sommersa, cioè lavoro e vendite nascosti al fisco: hanno confrontato le province tra il 2015 e il 2017","il metodo si chiama **differenza nelle differenze**: quanto è cambiato il sommerso dove la regola pesava di più, meno quanto è cambiato altrove. Stimano anche che, se l'uso del contante sale dell'1%, il sommerso sale tra lo 0,8% e l'1,8%. Scrivono loro stessi che il metodo ha dei limiti","il governo che dal 2023 l'ha portato a 5.000 € risponde che un limite basso pesa su chi usa poco le banche. E dice che tra i Paesi europei non si vede un legame chiaro tra il limite e le tasse non pagate. Il confronto è ancora aperto"]),
   ("Se spendi quattro volte tanto, tieni quattro volte più contante?",["no, solo il doppio: la spesa è sotto la radice","prelevi due volte più spesso, e ogni volta il doppio","si chiama economia di scala: chi spende di più tiene meno contante per ogni euro speso"]),
   ("Spendi 2.500 € l'anno in contanti. Un prelievo ti costa 1 €, e il conto rende il 2%. Quante volte conviene prelevare?",r"\sqrt{\dfrac{0{,}02\times 2.500}{2\times 1}}","5 volte","Conta prima quello che sta dentro la radice.\n#dentro la radice|2% × 2.500 ÷ (2 × 1)|25\n#la prova|5 × 5|25\n#ogni volta prelevi|2.500 ÷ 5|500 €\n#il costo di un anno|5 × 1 + 2% × 500 ÷ 2|10 €"))],
 adesso="Sotto i 5.000 € li accetto. Da 5.000 in su, niente contanti.",scena=[['registratoreCassa','tu incassi'],['semaforo','li prendi?',1]],serve="Ba1.1.5",fonti=[CONTANTI,TETTOUE,RATE,STIPENDI,POS,CENTESIMI,CAMBIO,SOSPETTE,RIFIUTO,TAGLI,TAGLI2,BAUMOL,ALVAREZ,ALVAREZ06,SECCHI_,PECUNIA,FATTOQ,PAGELLA],
 vero="La prossima volta che paghi, guarda la cassa. C'è scritto che non prendono la carta, o le banconote grandi? Confronta il cartello con le regole che hai letto qui.")

# ------------------------------------------------------------------ 7. l'inflazione personale: quattro voci, quattro rincari, un anno inventato
_w=dict(casa=.06,cibo=.03,tras=.01,lib=-.02); _s=lambda a,b,c,d: a*.06+b*.03+c*.01-d*.02
ck(_s(250,250,250,250),20); ck(_s(600,250,50,100),42); ck(42*12,504); ck(_s(100,300,300,300),12); ck(100*1.1,110); ck(50*1.1+50,105); ck(250*.06+250*.03,22.5); ck(250*.01-250*.02,-2.5); ck(42-20,22); ck(22*12,264); ck(42-12,30); ck(450*.04-50*.1,13); ck(13/500,.026)
ck(3/.3,10); ck(3/.25,12); ck(2*2*12,48)
# il gioco: si parte da 9 €, la casa a 400 basta per il 3%; nella seconda, con 400 € d'affitto, il minimo è 22 €
ck(_s(100,300,200,400),9); ck(_s(400,300,200,100),33); ck(_s(350,300,200,150),29); ck(_s(400,350,150,100),34); ck(_s(400,200,100,300),25); ck(_s(400,200,0,400),22)
ck(500*.08,40); ck(40/800,.05); ck(800*.03,24); ck(800*.08,64); ck(200*.04,8); ck(2000*.05,100); ck(2000*.4*.08,64); ck((100-64)/1200,.03); ck(.05-.4*.08,.018)
ck(.6*.06+.25*.03+.05*.01-.1*.02,.042); ck(4000*.01+1000*.05,90); ck(90/5000,.018); ck((1+5)/2,3); ck(.35*.06+.45*.04-.2*.01,.037)
_LEG7=[['c',"casa e bollette, +6%"],['g',"cibo, +3%"],['a',"trasporti, +1%"],['m',"tempo libero e telefono, −2%"]]
_fig7=barre([["La tua spesa",[["h",'c'],["f",'g'],["t",'a'],["r",'m']],"{p|+%1}"],["La spesa media",[[250,'c'],[250,'g'],[250,'a'],[250,'m']],"+2%"]],max=1000,leg=_LEG7)
L('Ba1',1,7,
 stima("Immagina un anno in cui i prezzi salgono in media del 2%. Quelli della casa, però, salgono del 6%. Zoe spende 1.000 € al mese, e 600 se ne vanno tra affitto e bollette.","Quanti euro in più spende ogni mese, per comprare le stesse cose?",0,100,1,42,6,"€",
  "42 €, cioè il 4,2%. Il 2% di 1.000 sarebbero 20 €: è la media di tutti, e Zoe spende in un altro modo.",esito="In più al mese"),
 guarda(barre([["La spesa media",[[250,'c'],[250,'g'],[250,'a'],[250,'m']],"+2%"],["Zoe",[[600,'c'],[250,'g'],[50,'a'],[100,'m']],"+4,2%"],["Ivo",[[100,'c'],[300,'g'],[300,'a'],[300,'m']],"+1,2%"]],max=1000,leg=_LEG7),None,None),
 fai('leva',"","","",parti=[
  dict(x="",meta="",fatto="Hai spostato i soldi sulla voce che rincara di più. I prezzi non li hai toccati: è cambiato solo quello che compri.",
   leva=dict(comandi=[dict(id='h',nome="Casa e bollette",min=0,max=500,step=50,da=100,u='e0'),dict(id='f',nome="Cibo",min=0,max=300,step=50,da=300,u='e0'),dict(id='t',nome="Trasporti",min=0,max=200,step=50,da=200,u='e0')],
    calc=dict(r="1000-h-f-t",e="h*0.06+f*0.03+t*0.01-r*0.02",p="e/1000"),val=[["Tempo libero e telefono","r","e0"],["In più ogni mese","e","+e2"]],ok="e>=30",a=dict(h=400,f=300,t=200),fig=_fig7)),
  dict(x="",meta="",fatto="Hai messo i soldi dove i prezzi scendono, e li hai tolti da cibo e trasporti.",
   leva=dict(comandi=[dict(id='f',nome="Cibo",min=200,max=400,step=50,da=350,u='e0'),dict(id='t',nome="Trasporti",min=0,max=200,step=50,da=150,u='e0')],
    calc=dict(h="400",r="600-f-t",e="24+f*0.03+t*0.01-r*0.02",p="e/1000"),val=[["Tempo libero e telefono","r","e0"],["In più ogni mese","e","+e2"]],ok="e<=25",a=dict(f=200,t=100),fig=_fig7))]),
 domanda("In un anno i prezzi salgono in media del 3%. Tu spendi 800 € al mese: 500 di affitto, che sale dell'8%, e 300 in cose che non cambiano prezzo. Di quanto sale la tua spesa ogni mese?",
  [("40 €",1),("24 €","-"),("64 €","-")],"-","-"),
 nome("Inflazione personale","-",
  [("per Zoe",r"\A{4{,}2\%}=\B{42}\div\C{1.000}"),("con le lettere",r"\A{\pi}=\B{D}\div\C{S}")],
  [(r"\pi","la tua inflazione. È la lettera greca pi, e qui non vuol dire 3,14"),("D","quanti euro in più ti servono per le stesse cose"),("S","quanto spendevi prima")],
  "Zoe spende il 4,2% in più. Ivo, nello stesso anno, l'1,2% in più.",
  esame=[("indice dei prezzi al consumo: segue il costo di un elenco fisso di cose","consumer price index (CPI)"),("quota di spesa: la parte della tua spesa che va in una voce","expenditure share"),("indice plutocratico: conta di più chi spende di più","plutocratic index"),("indice democratico: ogni famiglia conta uguale","democratic index")],
  regole=dict(anno=2026,x=["L'Istat pubblica l'inflazione ogni mese: è una media su tutte le famiglie.","Per aggiornare gli affitti si usa di solito un suo indice, il FOI: segue la spesa delle famiglie di operai e impiegati.","L'affitto sale con quell'indice solo se è scritto nel contratto. Se chi affitta ha scelto la cedolare secca, un'imposta fissa sull'affitto, l'aggiornamento non può chiederlo.","Anche un pacco che si rimpicciolisce è un rincaro. Lo vedi dal prezzo per unità, cioè al chilo o al litro: di regola è sul cartellino dello scaffale. Biscotti a 3 €, da 300 a 250 grammi: al chilo passi da 3 ÷ 0,3 = 10 € a 3 ÷ 0,25 = 12 €. Sono 2 € in più al chilo: con 2 chili al mese, 2 × 2 × 12 = 48 € in un anno."],fonti=[ISTAT,AFFITTI,UNITA])),
 piana=d3("Spendi 400 € al mese. Metà va in cibo, che rincara del 4%. L'altra metà in cose che restano ferme. Quanto spendi in più ogni mese?",
  [("8 €",1),("16 €","-"),("4 €","-")],"-","-"),
 tosta=d3("Rita spende 2.000 € al mese, e la sua spesa è salita del 5%. L'affitto è il 40% della spesa, ed è salito dell'8%. Di quanto è salito in media tutto il resto?",
  [("Del 3%",1),("Del 2%","-"),("Dell'1,8%","-")],"-","-"),
 fondo=[perche("Perché l'inflazione è una media pesata?",["compri le stesse quantità prima e dopo","la cosa numero \\(j\\) costa \\(p_j\\), e ne compri \\(q_j\\)","il suo prezzo sale di \\(\\pi_j\\)"],
   [(r"S_0=\sum_j p_j\,q_j","la spesa di partenza. Il segno Σ vuol dire «somma»: per ogni cosa fai prezzo per quantità, poi sommi tutto"),
    (r"S_1=\sum_j p_j(1+\pi_j)\,q_j","la spesa dopo. Ogni prezzo cresce del suo rincaro, e le quantità restano le stesse"),
    (r"S_1-S_0=\sum_j p_j\,q_j\,\pi_j","togli la prima dalla seconda. Restano solo gli euro in più, voce per voce"),
    (r"\pi=\dfrac{S_1-S_0}{S_0}=\sum_j \dfrac{p_j\,q_j}{S_0}\,\pi_j","l'inflazione è quanto spendi in più, diviso quanto spendevi. Dividi ogni pezzo della somma"),
    (r"\pi=\sum_j w_j\,\pi_j","w è la quota di spesa: quanto va in quella voce, diviso il totale. È il peso, e tutti i pesi insieme fanno 1. Con le quantità di partenza, come qui, all'esame si chiama indice di Laspeyres")],
   "La prova con Zoe: ogni quota per il suo rincaro.\n#casa e bollette|600 ÷ 1.000 × 6%|3,6%\n#cibo|250 ÷ 1.000 × 3%|0,75%\n#trasporti|50 ÷ 1.000 × 1%|0,05%\n#tempo libero e telefono|100 ÷ 1.000 × (−2%)|−0,2%\n#+la sua inflazione|somma|4,2%",
   "Se tutti i prezzi salgono della stessa percentuale, i pesi non contano: l'inflazione è uguale per tutti.",
   anche="E la media di tutte le famiglie? Dipende da come le pesi. Per esempio, una famiglia spende 4.000 € al mese e i suoi prezzi salgono dell'1%. L'altra ne spende 1.000, e i suoi salgono del 5%.\n#la prima spende in più|4.000 × 1%|40 €\n#la seconda spende in più|1.000 × 5%|50 €\n#se ogni euro conta uguale|(40 + 50) ÷ (4.000 + 1.000)|1,8%\n#se ogni famiglia conta uguale|(1% + 5%) ÷ 2|3%\nIl primo si chiama indice **plutocratico**: chi spende quattro volte tanto conta quattro volte. Il secondo si chiama **democratico**. In lettere, \\(S_h\\) è la spesa della famiglia numero \\(h\\), \\(S\\) la spesa di tutte, \\(H\\) quante sono. Il plutocratico è \\(\\sum_h (S_h \\div S)\\,\\pi_h\\), il democratico \\(\\sum_h \\pi_h \\div H\\). Sono uguali se tutte spendono la stessa cifra, o se tutte hanno la stessa inflazione. L'inflazione ufficiale è del primo tipo, perché usa la spesa di tutte le famiglie sommata."),
  quandono("Chi paga di più, quando i prezzi salgono","L'Istat divide le famiglie in cinque gruppi, dalla spesa più bassa alla più alta. Poi calcola un'inflazione per ognuno.",
   [("2022: molto peggio per chi spende meno","rincaravano soprattutto energia e cibo, che pesano di più su chi spende poco. Per esempio, il gruppo con la spesa più bassa ha avuto il 12,1%, quello con la più alta il 7,2%\n#la distanza, in punti|12,1 − 7,2|4,9"),
    ("Inizio 2026: il contrario","nei primi tre mesi salivano di più i prezzi di chi spende tanto: per esempio, 1,6% contro 1%\n#la distanza, in punti|1 − 1,6|−0,6\nSotto zero vuol dire che chi spende meno ha avuto rincari più piccoli"),
    ("Estate 2026: di nuovo come nel 2022","tra luglio e settembre chi spende meno ha avuto, per esempio, il 4,4%, e chi spende di più il 2,9%\n#la distanza, in punti|4,4 − 2,9|1,5")],
   "Non c'è una regola fissa. Dipende da che cosa rincara. E la formula ha un limite: se una cosa rincara, molti ne comprano meno, e la loro spesa sale un po' meno di così."),
  spiega(("Che differenza c'è tra la tua inflazione e quella ufficiale?",["i rincari sono gli stessi","cambiano i pesi: quanta parte della spesa va in ogni voce"]),
   ("Perché l'inflazione ci sembra più alta di quella ufficiale?",["guardiamo i prezzi che paghiamo spesso. D'Acunto, Malmendier, Ospina e Weber, 2021, sulle famiglie americane: chi fa la spesa si fa un'idea dell'inflazione da quei cartellini","un aumento si nota più di un ribasso uguale","la BCE lo misura nell'area euro: dal 2020 l'inflazione percepita è stata in media 1,2 punti sopra quella misurata"]),
   ("Quando un solo numero per tutti racconta poco?",["quando i prezzi si muovono in modo molto diverso tra loro","quando chi spende poco e chi spende tanto comprano cose diverse, come nel 2022"]),
   ("L'affitto è il 35% della spesa e sale del 6%. Il cibo è il 45% e sale del 4%. Il resto è il 20% e scende dell'1%. Qual è l'inflazione?",r"0{,}35\times 6\%+0{,}45\times 4\%-0{,}20\times 1\%","3,7%","Ogni quota per il suo rincaro, poi sommi.\n#affitto|35% × 6%|2,1%\n#cibo|45% × 4%|1,8%\n#il resto|20% × (−1%)|−0,2%\n#+in tutto|somma|3,7%"))],
 adesso="Il 2% è una media. La mia inflazione dipende da che cosa compro.",scena=[['giornale','dice 2%'],['casetta','affitto +6%',1],['pane','cibo +3%']],serve="Ba1.1.1",fonti=[ISTAT,ISTAT22,ISTAT26A,ISTAT26,AFFITTI,DACUNTO,PERCEPITA],
 vero="Guarda i movimenti del conto dell'ultimo mese. Somma casa e bollette, e dividi per tutto quello che hai speso. Poi cerca sul sito dell'Istat di quanto sono salite quest'anno. Moltiplica i due numeri: se la casa è il 40% della spesa e rincara del 5%, da sola alza la spesa di 40% × 5% = 2%.")

# ------------------------------------------------------------------ 8. il costo opportunità
ck(4*9,36); ck(2*15,30); ck(36+30,66); ck(3000*.02,60); ck(500*12,6000); ck(5*8,40); ck(40+55,95); ck(55+25,80); ck(55-40,15); ck(70*12,840); ck((70+55)*12,1500); ck(5000*.025-5000*.005,100); ck(50-40,10)
ck(90000-66000,24000); ck(60000*.03,1800); ck(21000+1800,22800); ck(24000-22800,1200); ck(50000-32000,18000); ck(20000*.04,800); ck(18000-17800,200); ck(12*5,60); ck(8*5,40); ck(60/40,1.5); ck(4.11-3.32,.79); ck(4.11-3.29,.82)
L('Ba1',1,8,
 scommetti("Ti regalano un biglietto per il concerto di sabato sera. La stessa sera potevi lavorare al bar: 4 ore a 9 € l'una. Oppure dare due ripetizioni da 15 € l'una. Puoi fare una cosa sola.","Quanto ti costa andare al concerto?",
  ["Niente: è un regalo","36 €","66 €"],1,"36 €. Dal portafoglio non esce niente, ma lasci il turno al bar: 4 × 9 = 36 €. Le ripetizioni non si sommano, perché la sera è una sola.",esito="Ti costa"),
 guarda(fig('schema',nodi=[["sabato sera",0,1,'g'],["concerto\n0 €",1,0,'m'],["turno al bar\n36 €",1,1,'c'],["ripetizioni\n30 €",1,2,'n']],frecce=[[0,1,""],[0,2,""],[0,3,""]],leg=[['m','quello che scegli'],['c','la cosa migliore che lasci'],['n','non la conti']],lab="Sabato sera si divide in tre strade: concerto, turno al bar da 36 euro, ripetizioni da 30 euro"),None,None),
 fai('trattativa',"Mira ti invita al lago, e paga tutto lei. Poi arrivano altre tre proposte per lo stesso sabato. Puoi fare una cosa sola.","Dopo ogni proposta, di' quanto ti costa davvero il lago","-",ob="Alla fine il costo giusto",
  tratta=dict(chi="Mira",metro=dict(nome="Il lago ti costa",da=0,u="e0"),ok="abs(m-55)<0.01",no="Il costo non torna. Ogni volta chiediti: se non andassi al lago, che cosa farei? Una cosa sola, quella che vale di più.",giri=[
   dict(dice="Sabato andiamo al lago, offro io! Per ora non hai altro da fare. Quanto ti costa venire?",opz=[
     ["0 €: non lascio niente di pagato.",  "0","Giusto. Se non perdi altro, è gratis davvero."],
     ["20 €: quello che spendi tu per me.","20","Quei 20 € escono dal mio portafoglio, non dal tuo."],
     ["Non lo so: gratis non esiste.","0","Qualche volta esiste. Dipende da che cosa lasci."]]),
   dict(dice="Aspetta: al mercatino cercano una persona per sabato. 5 ore a 8 € l'una. Se vieni al lago, quanto lasci?",opz=[
     ["40 €: sono 5 × 8.","40","Sì. Se vieni con me, quei 40 € non arrivano."],
     ["8 €: è la paga.","8","8 € è la paga di un'ora. Le ore sono 5."],
     ["Sempre 0 €: il lago lo offri tu.","0","Io offro il lago. Ma i soldi del mercatino li perdi lo stesso."]]),
   dict(dice="E mio zio cerca aiuto per un trasloco, sempre sabato: dà 55 € in tutto. E adesso?",opz=[
     ["95 €: 40 più 55.","95","Ma sabato è uno solo. Non puoi fare il mercatino e il trasloco insieme."],
     ["40 €: resto alla prima.","40","Ma il trasloco paga di più. Se non vieni, sceglieresti quello."],
     ["55 €: conta solo la migliore.","55","Sì. Se non venissi al lago, faresti il trasloco. Il mercatino lo lasceresti comunque."]]),
   dict(dice="Ultima: la vicina ti dà 25 € per stare con i suoi due gatti, sabato. Cambia qualcosa?",opz=[
     ["Sì, aggiungo 25 €.",25,"Per sommarli ti servirebbero due sabati."],
     ["No: c'è già una proposta che vale di più.",0,"Esatto. I gatti non sono la migliore, quindi il conto non si muove."],
     ["Sì, adesso è 25 €: è l'ultima arrivata.","25","Non conta l'ordine in cui arrivano. Conta quella che vale di più."]]),
   dict(dice="Allora, che cosa fai sabato?",opz=[
     ["Vengo al lago: per me vale quei soldi.",0,"Che bello! Per te questa giornata vale almeno 55 €."],
     ["Faccio il trasloco: il lago un'altra volta.",0,"Va benissimo. A te costa la giornata al lago, a me la tua compagnia."],
     ["Vado al mercatino: mi piace di più.",0,"Ci sta. Lasci 55 € per prenderne 40: il piacere di starci ti costa 15 €."]])])),
 domanda("Hai un garage vuoto. Un vicino te lo affitterebbe a 70 € al mese, un altro a 55. Tu lo tieni vuoto, perché ti fa comodo. Quanto ti costa in un anno, prima delle tasse?",
  [("840 €",1),("1.500 €","-"),("Niente: il garage è già tuo","-")],"-","-"),
 nome("Costo opportunità","-",
  [("per il concerto",r"\A{36}=\max(\B{36},\;\C{30})"),("con le lettere",r"\A{C}=\max(\B{A_1},\;\C{A_2})")],
  [("C","il costo opportunità di quello che scegli"),("A_1, A_2","quanto ti resterebbe con ognuna delle altre cose, tolto quello che pagheresti per farla"),(r"\max","il più grande della lista: non la somma")],conto="Il costo è",
  esame=[("costo opportunità","opportunity cost"),("costo sommerso: già pagato, non torna più qualunque cosa tu scelga","sunk cost"),("profitto contabile: ricavi meno spese pagate","accounting profit"),("profitto economico: quello contabile, meno ciò a cui rinunci","economic profit")]),
 piana=d3("Hai 5.000 € su un conto che rende lo 0,5% l'anno. Un altro conto, con le stesse garanzie, rende il 2,5%. Sono numeri già senza tasse. Se non li sposti, quanti euro in meno hai dopo un anno?",
  [("100 €",1),("125 €","-"),("Niente: sono sempre 5.000 €","-")],"-","-"),
 tosta=d3("Ti regalano un biglietto per un concerto, e non puoi rivenderlo. L'unica altra cosa che faresti è andare alla partita: il biglietto costa 40 €, e per te quella serata ne vale 50. Contando anche i soldi che non spendi, quanto ti costa il concerto?",
  [("10 €",1),("50 €","-"),("Niente: è un regalo","-")],"-","-"),
 fondo=[perche("Un bar in guadagno conviene sempre?",["il bar è di una persona sola, che ci lavora tutto l'anno","se lo chiudesse, troverebbe un lavoro da dipendente per \\(L\\) € l'anno","nel bar ha messo \\(K\\) € suoi, che altrove renderebbero \\(i\\), con lo stesso rischio","tutti i numeri sono prima delle tasse"],
   [(r"\Pi_c=R-S","il profitto contabile, quello dei registri: gli incassi R, meno le spese pagate S. Π è la lettera greca pi, maiuscola"),
    (r"O=L+i\,K","quello a cui rinuncia: lo stipendio L, più gli interessi sui soldi suoi"),
    (r"\Pi_e=\Pi_c-O","il profitto economico: toglie anche quello che non si paga, ma si perde"),
    (r"\Pi_e>0\iff\Pi_c>L+i\,K","è sopra zero solo se il bar rende più dell'alternativa migliore. I due segni insieme, la doppia freccia, vogliono dire «è lo stesso che dire»")],
   "Per esempio, un bar incassa 90.000 € e ne spende 66.000. Mettiamo che chi lo tiene aperto prenderebbe 21.000 € da dipendente, e che i suoi 60.000 € altrove renderebbero il 3%.\n#profitto contabile|90.000 − 66.000|24.000 €\n#gli interessi che lascia|60.000 × 3%|1.800 €\n#a cui rinuncia, in tutto|21.000 + 1.800|22.800 €\n#profitto economico|24.000 − 22.800|1.200 €\nIl bar rende 1.200 € in più dell'altra vita possibile. Sono pochi, ma sono sopra zero.",
   "Se \\(\\Pi_e=0\\) il bar rende proprio quanto l'alternativa. I libri lo chiamano profitto normale: non è un cattivo affare, è un pareggio.",
   anche="La stessa idea si disegna. Un forno in un'ora fa 12 focacce, oppure 8 pizze. In 5 ore può fare tutte focacce, tutte pizze, o un misto.\n#tutte focacce|12 × 5|60\n#tutte pizze|8 × 5|40\n#ogni pizza costa, in focacce|60 ÷ 40|1,5\nMetti le pizze in orizzontale e le focacce in verticale. La linea tra i due estremi si chiama **frontiera delle possibilità produttive**. La sua pendenza, senza il segno meno, è il costo opportunità di una pizza: una focaccia e mezza. Nei libri la linea è spesso curva: più pizze fai, più ognuna costa. Succede perché cominci dai forni e dalle persone più adatti alla pizza, poi devi usare gli altri."),
  quandono("I soldi già spesi non sono un costo","Il costo opportunità guarda avanti: che cosa posso ancora fare? Quello che hai già pagato, e che non torna, è lo stesso in ogni caso. Si chiama **costo sommerso**.",
   [("Il film che non ti piace","hai pagato 9 €, e dopo mezz'ora vorresti uscire. I 9 € non tornano né se resti né se esci. Conta solo che cosa faresti nell'ora che rimane\n#se resti, hai speso||9 €\n#se esci, hai speso||9 €"),
    ("Gli abbonamenti a teatro","Hal Arkes e Catherine Blumer, 1985. Un teatro universitario americano vendette lo stesso abbonamento a prezzi diversi, dati a caso: per esempio, c'era chi pagava 15 dollari, chi 13 e chi 8. Nella prima metà della stagione i primi usarono in media, per esempio, 4,11 biglietti, gli altri 3,32 e 3,29. Gli spettacoli erano gli stessi. Nella seconda metà la differenza non è più chiara. E il teatro era uno solo, con 60 persone\n#15 dollari contro 13|4,11 − 3,32|0,79\n#15 dollari contro 8|4,11 − 3,29|0,82"),
    ("La domanda che confonde gli economisti","Paul Ferraro e Laura Taylor, 2005. Chiesero il costo opportunità di un concerto gratis, con quattro risposte tra cui scegliere. Gli economisti erano 199, e di ogni 100 risposero bene circa 22\n#tirando a caso|1 ÷ 4|25%")],
   "Su quella domanda si discute ancora. Nel 2012 Joel Potter e Shane Sanders hanno scritto che mancavano dei dati, e che più di una risposta si può difendere: dipende da come conti quello che non spendi. Per questo, in un esame, di' sempre che cosa stai contando. Anche i nostri 36 € contano solo la paga: se lavorare quella sera ti pesa, il turno per te vale meno, e il concerto costa meno."),
  spiega(("Che cos'è il costo opportunità?",["quanto vale la migliore tra le cose a cui rinunci","una sola, non la somma"]),
   ("Perché un bar può guadagnare 24.000 € e valere poco la pena?",["chi lo tiene aperto rinuncia a uno stipendio e agli interessi sui suoi soldi","il profitto economico li toglie, quello contabile no"]),
   ("Quando un costo non va contato?",["quando è già pagato e non torna: è un costo sommerso","quando lo pagheresti uguale con tutte le scelte"]),
   ("Un negozio incassa 50.000 € e ne spende 32.000. Chi lo gestisce prenderebbe 17.000 € da dipendente, e ci ha messo 20.000 € che altrove renderebbero il 4%. Qual è il profitto economico?",r"(50.000-32.000)-(17.000+20.000\times 4\%)","200 €","Prima il profitto contabile, poi quello a cui rinuncia.\n#profitto contabile|50.000 − 32.000|18.000 €\n#gli interessi che lascia|20.000 × 4%|800 €\n#a cui rinuncia, in tutto|17.000 + 800|17.800 €\n#profitto economico|18.000 − 17.800|200 €"))],
 adesso="Ogni scelta costa quanto la cosa migliore che lascio. Una sola.",scena=[['regalo','il biglietto'],['bivio','sabato sera',1],['tazza','turno al bar']],fonti=[QUADERNI,ARKES,FERRARO,POTTER],
 vero="Apri l'app della banca e cerca la voce «tasso» o «interessi»: è quanto rende il tuo conto. Poi cerca lo stesso numero sul foglio informativo di un altro conto. Moltiplica la differenza per i soldi che non ti servono subito: l'1% di 2.000 € sono 20 € l'anno. Adesso ai soldi che hai fino al prossimo stipendio sai fare tre domande: quanto comprano, dove stanno, a che cosa rinunci se li lasci fermi.")
consegna('Ba1-1-7',"Sposta i soldi tra le voci: prima fai salire la tua inflazione, poi falla scendere")
consegna(('Ba1-1-7',0),"Fai salire la tua inflazione almeno al 3%","Spendi 1.000 € al mese, e i prezzi sono quelli dell'anno inventato. Quello che non metti nelle prime tre voci va in tempo libero e telefono.","Almeno il 3%")
consegna(('Ba1-1-7',1),"Fai scendere la tua inflazione al 2,5% o meno","Adesso paghi 400 € di affitto e bollette, e non puoi cambiarli. Puoi spostare solo gli altri 600. Il cibo non scende sotto i 200 €.","Al massimo il 2,5%")


racconto('Ba1',1,"Siamo alla torre dell'orologio. Le lancette girano, e intanto i prezzi cambiano. Rally tiene 100 € in un cassetto, ed è sicuro che varranno sempre uguale.",
 ["capire quante cose comprano i tuoi soldi quando i prezzi salgono, con la tua spesa e non con quella media","fare il conto giusto su sconti, interessi e scelte: che cosa risparmi, che cosa guadagni, a che cosa rinunci","dire che cosa c'è davvero in tasca e sul conto, e quando i contanti si possono usare"])
