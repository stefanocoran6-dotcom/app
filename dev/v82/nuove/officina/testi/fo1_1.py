"""Fo1, capitolo 1, «Perché comprare tutto insieme?». Il mercato all'ingrosso.
Che cosa invecchia: le regole sui fondi (direttiva 2009/65/CE, cambiata dalla 2024/927; in Italia decreto legislativo 39 del 13 marzo 2026 e regolamento della Banca d'Italia, aggiornato a dicembre 2026; l'articolo 36 del Testo unico, riscritto dal decreto legislativo 47 del 27 marzo 2026),
la scheda dell'indice MSCI World (30 ottobre 2026) e la stima di State Street sull'S&P 500, le tasse (26% e bollo dello 0,20%), il tetto del Fondo nazionale di garanzia (20.000 €) e quello dei conti correnti (100.000 €). I fondi Porto, Vela e Largo, Pedalta e tutti i numeri degli esercizi sono inventati."""
from scrivi import *
UCITS76=("Direttiva 2009/65/CE, articolo 76: ogni quanto si pubblica il prezzo delle quote (ESMA, Interactive Single Rulebook)","https://www.esma.europa.eu/publications-and-data/interactive-single-rulebook/ucits/article-76")
UCITS18=("Direttiva 2009/65/CE, articolo 18 bis, aggiunto dalla direttiva (UE) 2024/927: gli strumenti per quando in tanti escono (ESMA, Interactive Single Rulebook)","https://www.esma.europa.eu/publications-and-data/interactive-single-rulebook/ucits/article-18a")
DLGS39=("Decreto legislativo 13 marzo 2026, n. 39, Gazzetta Ufficiale n. 72 del 27 marzo 2026","https://www.gazzettaufficiale.it/eli/id/2026/03/27/26G00056/sg")
TUF36=("Testo unico della finanza, articolo 36: ogni fondo è un patrimonio autonomo","https://brocardi.it/testo-unico-intermediazione-finanziaria/parte-ii/titolo-iii/capo-ii/sezione-i/art36.html")
UCITS52=("Direttiva 2009/65/CE, articolo 52: i limiti del 5, 10 e 40% (ESMA, Interactive Single Rulebook)","https://www.esma.europa.eu/publications-and-data/interactive-single-rulebook/ucits/article-52")
UCITS53=("Direttiva 2009/65/CE, articolo 53: i limiti del 20 e 35% per chi copia un indice (ESMA, Interactive Single Rulebook)","https://www.esma.europa.eu/publications-and-data/interactive-single-rulebook/ucits/article-53")
VENTISEI=("Agenzia delle Entrate, circolare 19/E del 27 giugno 2014: le aliquote del 26% e del 12,5%","https://agenziaentrate.gov.it/portale/documents/20143/298850/Circolare+n19E+del+27+giugno+2014_Cir19e+del+27+06+14.pdf/429c76f6-6236-4071-79ae-65af4aadd134")
BOLLO=("ItaliaOggi, guida all'imposta di bollo su conti e investimenti","https://www.italiaoggi.it/le-guide-per-tutti/imposta-di-bollo-su-conti-correnti-e-investimenti-quando-si-applica-uvqksh2j")
UCITS24=("Direttiva 2009/65/CE, articolo 24: che cosa deve ridare il depositario se perde i titoli (ESMA, Interactive Single Rulebook)","https://www.esma.europa.eu/publications-and-data/interactive-single-rulebook/ucits/article-24")
CONSOB=("Consob, educazione finanziaria: i fondi comuni","https://www.consob.it/web/investor-education/fondi-comuni")
FNG=("Regolamento del Fondo nazionale di garanzia, Gazzetta Ufficiale del 5 luglio 2008","https://www.gazzettaufficiale.it/atto/serie_generale/caricaArticolo?art.progressivo=0&art.idArticolo=1&art.versione=1&art.codiceRedazionale=08A04755&art.dataPubblicazioneGazzetta=2008-07-05&art.idGruppo=0&art.idSottoArticolo1=10&art.idSottoArticolo=1&art.flagTipoArticolo=1")
FITD=("Fondo interbancario di tutela dei depositi, opuscolo informativo","https://www.fitd.it/Content/public/FITD_opuscolo_informativo.pdf")
MSCI=("MSCI, scheda dell'indice MSCI World al 30 ottobre 2026: 1.248 titoli, primi dieci al 26,58%","https://www.msci.com/documents/10199/cad25553-6265-4a1b-9942-cb5be891015d")
SSGA=("State Street, «Concentration is up. Diversification isn't gone»: numero effettivo dell'S&P 500","https://www.ssga.com/us/en/intermediary/insights/concentration-is-up-diversification-isnt-gone")

# ------------------------------------------------------------------ 1. quanto vale una quota
ck((105000-5000)/2000,50); ck((105000-5000)/10000,10); ck(200/50*50*1.1,220); ck(200/10*10*1.1,220)
ck(60000/1500,40); dopo=lambda p:80000/(1500+20000/p); ck(dopo(20),32); ck(dopo(40),40); ck(1500*dopo(20),48000)
ck(3000000/150000,20); ck(3600000/180000,20); ck((92000-2000)/3000,30); ck((500000-4000*50-3000)/6000,49.5)
ck(dopo(50),42.11); ck(400*dopo(50),16842,1); ck((120000+60000)/(2500+60000/48),48); ck((120000+60000)/(2500+60000/24),36); ck((840000-40000)/32000,25); ck(850000/34000,25)
L('Fo1',1,1,
 scommetti("In tanti mettono i soldi in una cassa comune, e la cassa compra pezzi di aziende per tutti. Due casse hanno dentro le stesse cose e costano uguale. Un pezzo della prima costa 50 €, uno della seconda 10 €. Tu metti 200 €.","Tutte e due salgono del 10%. Con quale guadagni di più?",
  ["Con il pezzo da 10 €: ne compro di più","Con il pezzo da 50 €: sale di più euro","Uguale con tutte e due"],2,"Guadagni 20 € in tutti e due i casi. Con i pezzi piccoli ne hai di più, ma i soldi che hai messo sono gli stessi.",esito="In realtà"),
 guarda(barre([["Che cosa c'è dentro",[[100,'m',"100 € dei clienti"],[5,'c']],"105 €, 5 da pagare"],["Tagliato in 2 quote",[[50,'g',"50 €"],[50,'a',"50 €"]],"50 € l'una"],["Tagliato in 10 quote",[[10,'g' if j%2==0 else 'a',"10"] for j in range(10)],"10 € l'una"]],max=105,leg=[['m',"dei clienti"],['c',"ancora da pagare"]]),None,None),
 fai('leva',"Un fondo vale 60.000 €, tolti i debiti, ed è diviso in 1.500 quote. Arriva un cliente nuovo con 20.000 €, e il fondo crea per lui delle quote nuove. Decidi tu a che prezzo le compra.","Sposta il prezzo finché i vecchi clienti hanno ancora i loro 60.000 €","",ob="i vecchi clienti hanno 60.000 €",
  leva=dict(nome="Il nuovo cliente paga ogni quota",min=20,max=60,step=2,da=20,u='e0',calc=dict(q="20000/x",v="80000/(1500+q)",vecchi="1500*v",nuovo="q*v"),
   val=[["Quote che riceve","q","n0"],["Poi ogni quota vale","v","e2"]],ok="abs(vecchi-60000)<1",a=40,
   fig=barre([["I vecchi clienti",[["vecchi",'m']],"{vecchi|e0}"],["Il nuovo cliente",[["nuovo",'a']],"{nuovo|e0}"]],max=80000,leg=[['m',"1.500 quote"],['a',"le quote nuove"]]))),
 domanda("A marzo un fondo vale 3.000.000 €, tolti i debiti, e ha 150.000 quote. Ad aprile vale 3.600.000 € e ha 180.000 quote. Chi lo gestisce dice: «Siamo cresciuti del 20%». Tu hai sempre avuto 100 quote, e nessuno ti ha dato soldi. Quanto hai guadagnato?",
  [("Niente",1),("400 €","-"),("Ho perso: il fondo è diviso tra più persone","-")],"-","-"),
 nome("Valore della quota","-",
  [("con i numeri",r"\A{50}=\dfrac{\B{105.000}-\C{5.000}}{\D{2.000}}"),("con 10.000 quote",r"\A{10}=\dfrac{\B{105.000}-\C{5.000}}{\D{10.000}}"),("con le lettere",r"\A{q}=\dfrac{\B{A}-\C{D}}{\D{N}}")],
  [("q","quanto vale una quota"),("A","tutto quello che c'è nel fondo: azioni, altri investimenti e soldi in cassa"),("D","i debiti del fondo, cioè i conti ancora da pagare"),("N","quante quote ci sono in tutto")],conto="Una quota vale",
  esame=[("valore della quota","net asset value per share, NAV"),("patrimonio netto del fondo: quello che c'è dentro, meno i debiti","net assets"),("sottoscrizione: comprare quote nuove dal fondo","subscription"),("rimborso: ridare le quote al fondo e riavere i soldi","redemption")],
  regole=dict(anno=2026,x=["Un fondo **aperto** ricompra le tue quote quando lo chiedi, nei giorni scritti nelle sue regole. Se segue le regole europee per i risparmiatori, pubblica il prezzo delle quote ogni volta che ne vende o ne ricompra, e almeno due volte al mese. Di solito lo fa quasi ogni giorno.",
    "Quando esci in guadagno, su un fondo di azioni paghi il 26% di tasse. Di solito le trattiene la banca. Ogni anno c'è anche il bollo, una tassa dello 0,20% su quanto valgono le quote: 40 centesimi ogni 200 €, anche se hai perso. Alcuni fondi fanno pagare anche l'entrata o l'uscita."],fonti=[UCITS76,VENTISEI,BOLLO])),
 piana=d3("In un fondo ci sono azioni e soldi per 92.000 €. Ne deve ancora pagare 2.000. È diviso in 3.000 pezzi uguali, le quote. Quanto vale una quota?",[("30 €",1),("30,67 €","-"),("31,33 €","-")],"-","-"),
 tosta=d3("Un fondo vale 500.000 €, diviso in 10.000 quote da 50 €. Un cliente esce con 4.000 quote e riceve 50 € per ognuna. Per pagarlo, il fondo vende azioni in fretta: tra spese e prezzi più bassi ci perde 3.000 €. Quanto vale la quota di chi resta?",
  [("49,50 €",1),("50 €","-"),("49,70 €","-")],"-","-"),
 fondo=[perche("Qual è il prezzo che non toglie niente a nessuno?",["il nuovo cliente porta soldi, e il fondo gli crea quote nuove","il prezzo di ogni azione dentro il fondo è quello giusto in quel momento","comprare e vendere azioni non costa niente al fondo"],
   [(r"q'=\dfrac{W+C}{N+C/p}","W è il **patrimonio netto**, cioè quello che c'è nel fondo meno i debiti. N sono le quote. Il nuovo cliente porta C euro e paga p ogni quota: ne riceve C diviso p. q′ è il valore di una quota dopo il suo ingresso"),
    (r"\dfrac{W+C}{N+C/p}=\dfrac{W}{N}","chiedi che una quota valga come prima. Prima valeva W diviso N"),
    (r"WN+CN=WN+\dfrac{WC}{p}","moltiplichi tutte e due le parti per i due numeri che stanno sotto: così spariscono le divisioni"),
    (r"N=\dfrac{W}{p}","togli WN da tutte e due le parti: resta CN uguale a WC diviso p. Poi dividi tutto per C"),
    (r"p=\dfrac{W}{N}","adesso scambia di posto N e p: il prezzo giusto è quanto valeva una quota prima. C non c'è più: il prezzo giusto è uguale per chi porta 100 € e per chi porta un milione")],
   "Mettiamo che un fondo valga 120.000 € e abbia 2.500 quote, e che arrivino 60.000 € nuovi.\n#una quota vale|120.000 ÷ 2.500|48 €\n#se paga 48 €, quote nuove|60.000 ÷ 48|1.250\n#una quota, dopo|(120.000 + 60.000) ÷ (2.500 + 1.250)|48 €\n#se paga 24 €, quote nuove|60.000 ÷ 24|2.500\n#una quota, dopo|(120.000 + 60.000) ÷ (2.500 + 2.500)|36 €\n#ogni vecchia quota perde|48 − 36|12 €\n#i vecchi clienti perdono|12 × 2.500|30.000 €\nQuesta perdita di chi c'era già si chiama **diluizione**. Quei soldi non spariscono: li ha guadagnati il nuovo cliente.",
   "Nella realtà comprare e vendere azioni costa. Quando qualcuno entra o esce, il fondo deve farlo, e la spesa ricade su tutti quelli che sono dentro. Con movimenti piccoli quasi non si vede, con quelli grandi sì."),
  quandono("Quando il valore della quota non basta","Il conto è sempre lo stesso. Cambiano il giorno, i costi e il posto in cui compri.",
   [("Paghi un prezzo vecchio","Mettiamo che una quota ieri valesse 50 € e oggi già 52. Se entri a 50 €, la differenza te la danno gli altri clienti.\n#per ogni quota|52 − 50|2 €\nPer questo di solito prima dai l'ordine, e solo dopo si calcola il prezzo."),
    ("In tanti escono nello stesso giorno","Il fondo vende in fretta, e la spesa resta a chi non è uscito. Per evitarlo può spostare un po' il prezzo quel giorno: in inglese si dice **swing pricing**. Oppure può far pagare una piccola spesa a chi esce. Dal 2026 una regola europea chiede ai fondi aperti di scegliere prima almeno due strumenti per quei giorni. Ne basta uno ai fondi che tengono solo prestiti molto brevi, detti monetari. Chi c'era già ha tempo fino ad aprile 2027."),
    ("Compri quote in Borsa","La **Borsa** è il mercato dove si scambiano le azioni. Gli **ETF** sono fondi che si comprano lì, come un'azione. Spesso si comprano solo quote intere. Se versi 100 € al mese e una quota ne costa 120, quel mese non ne prendi nessuna.\n#quanto ti manca|120 − 100|20 €\nQui una quota bassa è davvero più comoda. Ma è comodità, non guadagno."),
    ("Il fondo è chiuso","In un **fondo chiuso** di solito non ridai le quote quando vuoi. Le vendi a un'altra persona, e il prezzo può stare sotto il valore. Mettiamo che una quota valga 80 € e in Borsa ne costi 72. Dividi la differenza per 80, perché vuoi sapere che parte del valore è.\n#la differenza|80 − 72|8 €\n#lo sconto|8 ÷ 80|10%")],
   "Se un fondo dimezza il prezzo della quota e raddoppia le quote, nessuno ha guadagnato o perso. Si chiama **frazionamento**. Nel grafico del prezzo può sembrare un crollo: guarda il grafico che ne tiene conto, di solito detto «rettificato»."),
  spiega(("Che cos'è il valore della quota?",["quello che c'è nel fondo, meno i debiti","diviso per il numero di quote"]),
   ("Perché una quota da 10 € non è un affare?",["è solo un pezzo più piccolo dello stesso fondo","con gli stessi soldi ne compri di più, e il guadagno è uguale"]),
   ("Quando chi entra toglie qualcosa agli altri?",["quando paga meno di quello che una quota vale in quel momento","quando il suo ingresso fa spendere il fondo, e la spesa la pagano tutti"]),
   ("Un fondo ha dentro 840.000 €, 40.000 di debiti e 32.000 quote. Entra un cliente con 50.000 € e paga il valore giusto. Quanto vale una quota, prima e dopo?",r"\dfrac{840.000-40.000}{32.000}","25 €",
    "Prima e dopo vale uguale. Ecco come si vede.\n#tolti i debiti|840.000 − 40.000|800.000 €\n#una quota, prima|800.000 ÷ 32.000|25 €\n#quote del nuovo cliente|50.000 ÷ 25|2.000\n#il fondo, dopo|800.000 + 50.000|850.000 €\n#le quote, dopo|32.000 + 2.000|34.000\n#una quota, dopo|850.000 ÷ 34.000|25 €"))],
 adesso="Una quota che costa poco è solo un pezzo più piccolo.",scena=[['scatolone','un pezzo: 50 €'],['cestino','un pezzo: 10 €',1]],serve="Ba2.6.1",
 vero="Hai già un fondo? Nell'ultimo rendiconto, cioè il foglio che riassume i tuoi investimenti, trovi quante quote hai e quanto vale ognuna. Moltiplica i due numeri. Per esempio, 30 quote da 12 € fanno 30 × 12 = 360 €. È quanto valevano i tuoi soldi quel giorno, prima delle tasse. Il prezzo di una quota da solo non ti dice se il fondo va bene.",
 fonti=[UCITS76,VENTISEI,UCITS18,DLGS39,("Altroconsumo Investi, che cos'è il NAV, con un esempio di calcolo","https://www.altroconsumo.it/investi/lexicon/n/nav")])

# ------------------------------------------------------------------ 2. contano i pesi, non i nomi
ck(1000*.12*.25,30); ck(1000*.03*.25,7.5); ck(1000/200*.25,1.25); neff=lambda w:1/sum(x*x for x in w)
ck(neff([.12]+[.88/199]*199),54.67); ck(neff([.03]+[.97/39]*39),39.96); ck(neff([.5]+[.05]*10),3.64); ck(neff([.4,.3,.2,.1]),3.33)
ck(12*.05*.4*2000,480); ck(3000*.08*.5,120); ck((.3+.7/1000)**.5,.55); ck(.2658*.25,.0664,.0001)
L('Fo1',1,2,
 stima("Metti 1.000 € nel fondo Porto, che è inventato. Raccoglie i soldi di tante persone e li divide tra 200 aziende. Il 12% va a una sola: Pedalta, inventata anche lei, che fa biciclette. Un giorno Pedalta perde un quarto del suo valore. Le altre 199 restano ferme.","Quanti euro perdi?",0,100,1,30,5,"€",
  "30 €. Le aziende sono 200, ma in quella che è scesa c'erano 120 dei tuoi 1.000 €.",esito="Perdi"),
 guarda(fig('quadro',f=[["Porto: 200",fig('griglia',n=100,col=10,forma='moneta',gruppi=[[12,'c'],[88,'m']],lab="Fondo Porto: 12 monete su 100 sono in Pedalta")],["Vela: 40",fig('griglia',n=100,col=10,forma='moneta',gruppi=[[3,'c'],[97,'m']],lab="Fondo Vela: 3 monete su 100 sono in Pedalta")]],leg=[['c','in Pedalta'],['m','nelle altre']]),None,None),
 fai('indagine',"Il fondo Largo, inventato, copia un elenco di aziende già fatto. La pubblicità dice: «300 aziende: con noi non dipendi da nessuno».","Tocca le tre righe che smentiscono la pubblicità","",
  indizi=dict(titolo="Scheda del fondo Largo",righe=[
   ["Aziende nel fondo","300",0,"-"],
   ["Costo ogni anno","0,20%",0,"-"],
   ["La più grande pesa","18%",1,"-"],
   ["Una quota, cioè un pezzo del fondo, costa","8 €",0,"-"],
   ["Le prime cinque, insieme, pesano","52%",1,"-"],
   ["Paesi in cui hanno la sede","9",0,"-"],
   ["In aziende che vendono tutte alla stessa catena di negozi","40%",1,"-"]])),
 domanda("Un fondo ha 20 aziende, tutte con lo stesso peso: il 5% dei soldi ciascuna. Dodici lavorano per la stessa fabbrica di auto. La fabbrica chiude, e ognuna delle dodici perde il 40% del suo valore. Le altre otto restano ferme. Tu avevi messo 2.000 €. Quanto perdi?",
  [("480 €",1),("40 €","-"),("800 €","-")],"-","-"),
 nome("Peso in portafoglio","-",
  [("nel fondo Porto",r"\A{3\%}=\B{12\%}\times\C{25\%}"),("nel fondo Vela",r"\A{0{,}75\%}=\B{3\%}\times\C{25\%}"),("con le lettere",r"\A{L}=\B{w}\times\C{c}")],
  [("L","quanto perde tutto il fondo, se le altre aziende restano ferme"),("w","il peso: la parte dei soldi del fondo che sta in quell'azienda"),("c","di quanto cala quell'azienda")],conto="Perdi",
  esame=[("peso in portafoglio: la parte dei soldi messa in un'azienda","portfolio weight"),("rischio specifico: quello di una sola azienda","specific risk, idiosyncratic risk"),("rischio di concentrazione: troppi soldi in poche cose","concentration risk"),("numero effettivo di titoli: a quante aziende con pesi uguali somiglia il fondo","effective number of constituents")],
  regole=dict(anno=2026,x=["Un fondo che segue le regole europee per i risparmiatori si chiama **OICVM**: organismo di investimento collettivo in valori mobiliari. In inglese la sigla è UCITS. Se sceglie da solo le aziende, può mettere in una sola al massimo il 10% dei soldi. Quelle sopra il 5%, tutte insieme, non possono superare il 40%.",
    "Se il fondo copia un indice, cioè un elenco di aziende già fatto con i loro pesi, il limite sale al 20% per azienda. In casi eccezionali, e per una sola azienda, arriva al 35%. E la regola del 40% per lui non vale. Il fondo Porto può avere il 12% in Pedalta solo se copia un indice."],fonti=[UCITS52,UCITS53])),
 piana=d3("Hai 3.000 € in un fondo, cioè una cassa comune che compra pezzi di tante aziende. Una pesa l'8%: vuol dire che lì c'è l'8% dei soldi. Quell'azienda perde metà del suo valore, le altre restano ferme. Quanto perdi?",[("120 €",1),("240 €","-"),("1.500 €","-")],"-","-"),
 tosta=d3("Marco ha comprato da solo pezzi di 11 aziende. In una ha messo il 50% dei soldi, nelle altre dieci il 5% ciascuna. A quante aziende con pesi uguali somigliano le sue? Per saperlo scrivi ogni peso con la virgola, moltiplicalo per sé stesso e somma i risultati. Poi dividi 1 per la somma.",
  [("Tra 3 e 4",1),("A 11","-"),("A 2","-")],"-","-"),
 fondo=[perche("Perché 200 aziende ne valgono 55?",["tutte le aziende oscillano uguale, cioè il loro valore si allontana dalla media della stessa misura","ognuna si muove per conto suo","il peso \\(w_i\\) è la parte dei soldi messa nell'azienda numero i. Tutti i pesi insieme fanno 1"],
   [(r"\sigma_F^2=\sigma^2\sum_i w_i^2","\\(\\sigma\\) è quanto oscilla una sola azienda, \\(\\sigma_F\\) quanto oscilla il fondo. Quando ognuna si muove per conto suo si sommano i quadrati. \\(\\sum\\) vuol dire «somma su tutte le aziende»"),
    (r"\sigma_F^2=\dfrac{\sigma^2}{n}","se le aziende fossero n, tutte con lo stesso peso, ogni peso sarebbe 1 diviso n. La somma di n quadrati uguali fa 1 diviso n. Con 5 aziende, per esempio, 5 × 0,20 × 0,20 = 0,20, cioè un quinto"),
    (r"\dfrac{1}{n}=\sum_i w_i^2","chiedi quante aziende uguali oscillano come il tuo fondo: metti uguali le due righe, e \\(\\sigma^2\\) se ne va"),
    (r"n_{\text{eff}}=\dfrac{1}{\sum_i w_i^2}","si chiama **numero effettivo** di titoli")],
   "Il fondo Porto ha il 12% in Pedalta. Mettiamo che le altre 199 aziende si dividano il resto in parti uguali. Un peso al quadrato è il peso moltiplicato per sé stesso.\n#Pedalta, al quadrato|0,12^2|0,0144\n#ognuna delle altre pesa|(1 − 0,12) ÷ 199|0,004422\n#i loro quadrati, tutti insieme|199 × 0,004422^2|0,003891\n#la somma dei quadrati|0,0144 + 0,003891|0,018291\n#numero effettivo di Porto|1 ÷ 0,018291|54,67\nÈ come avere quasi 55 aziende uguali. Adesso Vela, che ha 40 aziende: Pedalta al 3%, le altre 39 in parti uguali.\n#Pedalta, al quadrato|0,03^2|0,0009\n#ognuna delle altre pesa|(1 − 0,03) ÷ 39|0,024872\n#i loro quadrati, tutti insieme|39 × 0,024872^2|0,024126\n#la somma dei quadrati|0,0009 + 0,024126|0,025026\n#numero effettivo di Vela|1 ÷ 0,025026|39,96\nSono quasi 40, cioè tutte quelle che ha: lì i pesi sono quasi uguali.",
   "Nell'insieme Porto resta più diviso di Vela: 55 contro 40. Però, se a scendere è proprio Pedalta, Porto perde quattro volte tanto. Il numero effettivo riassume tutti i pesi, il peso più grande dice il colpo peggiore da una sola azienda. Servono tutti e due."),
  quandono("Quando i pesi non bastano","I pesi dicono dove sono i soldi. Non dicono se le aziende cadono insieme.",
   [("Le aziende si muovono insieme","La **correlazione** dice quanto due cose si muovono insieme. Va da 1, sempre insieme, a −1, sempre all'opposto. Zero vuol dire che non tendono ad andare né insieme né all'opposto. Mettiamo mille aziende con pesi uguali, che oscillano uguale, e correlazione 0,3. La parte in comune, 0,3, resta tutta. Solo il resto si divide per mille.\n#il resto|1 − 0,3|0,7\n#diviso tra mille|0,7 ÷ 1.000|0,0007\n#con la parte in comune|0,3 + 0,0007|0,3007\nQuesto numero è un quadrato, come nella formula qui sopra. Per tornare indietro si fa la radice, cioè una potenza con esponente un mezzo.\n#un mezzo|1 ÷ 2|0,5\n#quanto oscilla il fondo, se una sola oscilla 1|0,3007^0,5|0,55\nIl fondo oscilla ancora più di metà di una sola azienda. Quello che resta è il **rischio di mercato**: colpisce tutte insieme, e non si toglie aggiungendo aziende."),
    ("Cinquecento che ne valgono cinquanta","Per esempio l'**S&P 500**, che raccoglie circa 500 grandi aziende americane, nel 2026 somiglia a circa 50 aziende con pesi uguali. Lo stima State Street, una società che gestisce fondi. Altre stime dello stesso anno sono un po' più basse. State Street aggiunge però che l'elenco resta ben diviso."),
    ("Conosci poco le aziende dentro","Due aziende con nomi e mestieri diversi possono avere lo stesso fornitore, lo stesso porto o lo stesso cliente. Nella scheda del fondo questo di solito non è scritto: va cercato nei bilanci delle aziende.")],
   "Un fondo con poche aziende non è per forza sbagliato. Basta sapere che cosa stai comprando, e quanto dei tuoi soldi dipende da ognuna."),
  spiega(("Che cosa vuol dire che un'azienda pesa il 12%?",["ogni 100 € messi nel fondo, 12 sono in quell'azienda"]),
   ("Perché contare le aziende non basta?",["il danno dipende da quanti soldi ci sono in quella che scende","tante aziende possono dipendere dalla stessa cosa, e scendere insieme"]),
   ("Quando il numero di aziende dice tutto?",["quando hanno tutte lo stesso peso","e quando ognuna va per conto suo"]),
   ("Quattro aziende pesano 40, 30, 20 e 10%. Qual è il numero effettivo?",r"\dfrac{1}{0{,}4^2+0{,}3^2+0{,}2^2+0{,}1^2}","3,33",
    "Le aziende sono quattro, ma oscillano come poco più di tre uguali.\n#la prima, al quadrato|0,4^2|0,16\n#la seconda|0,3^2|0,09\n#la terza|0,2^2|0,04\n#la quarta|0,1^2|0,01\n#+la somma|somma|0,30\n#numero effettivo|1 ÷ 0,30|3,33"))],
 adesso="Conto quanti soldi ci sono in ogni azienda, non quante aziende ci sono.",scena=[['scaffale','200 aziende'],['bici','a lei il 12%',1]],serve="Ba2.2.2",
 vero="Apri la scheda di un fondo e cerca le «prime dieci posizioni», cioè le dieci aziende più grandi. Somma i loro pesi. Poi dividi per quattro: è circa quanto perderebbe il fondo se tutte e dieci scendessero di un quarto e le altre restassero ferme. Per esempio, se insieme pesano il 36%, fai 36 ÷ 4 = 9: il fondo perderebbe il 9%.",
 fonti=[UCITS52,UCITS53,MSCI,SSGA,("Advisor Perspectives, il numero effettivo dell'S&P 500, novembre 2026","https://www.advisorperspectives.com/smart-beta-content-hub/how-effective-n-reveals-true-portfolio-diversification")])

# ------------------------------------------------------------------ 3. la società fallisce
ck(20*50,1000); ck(1000/3,333.33); ck(98000/2000*20,980); ck(1000*.8,800); ck(50*36*.9,1620); ck(1940000/10000*15,2910); ck(5000*.15,750); ck(5000*.04,200); ck(5000000/200000*90,2250)
A_,D_,W_=200000,600000,400000; ck(W_*(1-(A_+W_)/(D_+W_)),160000); ck(W_*(D_-A_)/(D_+W_),160000)
L('Fo1',1,3,
 scommetti("Hai 20 pezzi di un fondo, da 50 € l'uno: in tutto 1.000 €. Il fondo è una cassa comune, e una società decide che cosa comprare. La società fallisce: deve ancora pagare 3 milioni di euro. Quel giorno le cose dentro il fondo non cambiano prezzo.","Dei tuoi 1.000 €, quanto ti resta?",
  ["Niente: servono a pagare i debiti","Una parte: mi metto in fila con gli altri","Tutti i 1.000 €"],2,"Tutti i 1.000 €. La cassa del fondo non è della società, e chi aspetta soldi da lei non la può toccare.",esito="Ti restano"),
 guarda(barre([["Prestati alla società",[[333,'m',"333 €"],[667,'c']],"ne tornano 333 €"],["In un fondo: fallisce la società",[[1000,'m']],"1.000 €"],["In un fondo: fallisce chi custodisce",[[1000,'m']],"1.000 €"],["In un fondo: i prezzi scendono",[[800,'m',"800 €"],[200,'c']],"800 €"]],max=1000,leg=[['m',"ti resta"],['c',"hai perso"]]),None,None),
 fai('secchi',"Hai 5.000 € in quote di un fondo e 3.000 € sul conto corrente, nella stessa banca.","Un guaio alla volta: che cosa succede ai tuoi soldi?","",
  secchi=["Resta tutto","Paga una garanzia","Perdi"],scene=[
   ["Fallisce la società che decide che cosa compra il fondo",0,"-"],
   ["I titoli dentro il fondo perdono il 15%",2,"-"],
   ["Fallisce la banca che custodisce i titoli del fondo. Ci sono tutti",0,"-"],
   ["Fallisce la tua banca, e i 3.000 € del conto sono bloccati",1,"-"],
   ["La tua banca è fallita, e non riesce a ridarti quote per 2.000 €",1,"-"],
   ["Va a zero un'azienda che pesa il 4% nel fondo",2,"-"]]),
 domanda("Hai 50 quote di un fondo, da 36 € l'una. La società che lo gestisce fallisce, con 8 milioni di debiti. Nello stesso mese i titoli dentro il fondo perdono il 10%. Quanto valgono adesso le tue quote?",
  [("1.620 €",1),("0 €","-"),("1.800 €","-")],"-","-"),
 nome("Patrimonio separato","-",
  [("fallisce la società",r"\A{1.000}=\B{20}\times\C{50}"),("i titoli perdono il 20%",r"\A{800}=\B{20}\times\C{40}"),("con le lettere",r"\A{V}=\B{n}\times\C{q}")],
  [("V","quanto valgono le tue quote"),("n","quante quote hai: non cambia se la società fallisce"),("q","il valore di una quota: cambia solo con le cose che ci sono dentro")],"Nella formula i debiti della società non ci sono: ai suoi creditori, dal fondo, vanno 0 €.",
  esame=[("patrimonio separato, o autonomo","segregated assets"),("società di gestione del risparmio, SGR: quella che decide","management company"),("banca depositaria, o depositario: quella che custodisce","depositary"),("creditore: chi deve ricevere dei soldi","creditor")],
  regole=dict(anno=2026,x=["Ogni fondo comune è separato dalla società che lo gestisce, dalla banca che lo custodisce e da ogni altro fondo. I creditori delle due non lo possono toccare.",
    "Se la tua banca fallisce e non riesce a ridarti soldi o titoli che le avevi affidato per investire, c'è il **Fondo nazionale di garanzia**: fino a 20.000 € per persona. Va chiesto, entro 180 giorni. Non copre i prezzi che scendono.",
    "I soldi sul conto corrente hanno un'altra garanzia: 100.000 € per persona e per banca. Le quote dei fondi sono fuori."],fonti=[TUF36,FNG,FITD])),
 piana=d3("Hai 30 quote di un fondo, cioè 30 pezzi di una cassa comune, da 15 € l'uno. Fallisce la società che lo gestisce. Le cose dentro il fondo non cambiano prezzo. Quanto valgono le tue quote?",[("450 €",1),("0 €","-"),("Dipende da quanti debiti ha la società","-")],"-","-"),
 tosta=d3("La tua banca fallisce. Avevi lì quote di fondi per 60.000 €. Una parte passa a un'altra banca. Ma ne mancano per 26.000 €, e nessuno riesce a ridartele. Quanto può darti, al massimo, il Fondo nazionale di garanzia?",
  [("20.000 €",1),("26.000 €","-"),("Niente: copre solo i conti correnti","-")],"-","-"),
 fondo=[perche("Quanto perderesti con una cassa sola?",["la società ha A euro suoi e D euro di debiti, e A è più piccolo di D","il fondo ha W euro, e i prezzi non cambiano","chi aspetta soldi riceve la stessa parte di ogni euro: nessuno passa davanti","le spese del fallimento non si contano"],
   [(r"r=\dfrac{A+W}{D+W}","immagina una cassa sola: dentro ci sono A più W euro. I clienti sono in fila con gli altri, quindi in tutto si devono D più W euro. r è quanto torna per ogni euro"),
    (r"P=W-rW=W(1-r)","P è quanto perdono i clienti: quello che avevano, meno quello che torna"),
    (r"1-r=\dfrac{D+W}{D+W}-\dfrac{A+W}{D+W}=\dfrac{D-A}{D+W}","scrivi 1 come una frazione con lo stesso numero sotto. Sopra, W se ne va"),
    (r"P=W\,\dfrac{D-A}{D+W}","è la parte dei debiti scoperti che finirebbe addosso ai clienti"),
    (r"r'=\dfrac{W}{W}=1","con due casse divise, in quella del fondo ci sono W euro e se ne devono W. Torna tutto, qualunque sia D")],
   "Mettiamo che la società abbia 200.000 € suoi e 600.000 € di debiti, e che il fondo abbia 400.000 €.\n#in una cassa sola|200.000 + 400.000|600.000 €\n#da ridare in tutto|600.000 + 400.000|1.000.000 €\n#torna, per ogni euro|600.000 ÷ 1.000.000|0,60 €\n#i clienti perdono|400.000 × (1 − 0,60)|160.000 €\n#con la formula|400.000 × (600.000 − 200.000) ÷ 1.000.000|160.000 €\nCon le casse divise ne perdono 0. La separazione, qui, vale 160.000 €.",
   "Se A è uguale a D i debiti sono coperti, e la cassa sola non farebbe perdere niente. Se il fondo è minuscolo, torna circa A diviso D: come a chi ha prestato soldi alla società."),
  quandono("Dove la separazione non arriva","Ti protegge dai debiti di chi gestisce e di chi custodisce. Non da tutto il resto.",
   [("Chi custodisce perde dei titoli","Deve ridarne al fondo di uguali, o il loro valore, anche se li aveva affidati a un'altra banca. Non paga solo se dimostra che è stato un fatto esterno, che non poteva evitare."),
    ("Fallisce un'azienda dentro il fondo","Lì il fondo è un socio, o uno che ha prestato soldi, come tutti gli altri. Mettiamo che tu abbia 6.000 € nel fondo, che l'azienda pesi il 3% e che vada a zero.\n#perdi|6.000 × 3%|180 €"),
    ("Vuoi uscire proprio in quei giorni","In casi eccezionali un fondo può fermare per un po' i rimborsi, cioè i pagamenti a chi ridà le quote. Serve a non svendere i titoli. Le quote restano tue, ma i soldi non arrivano subito."),
    ("Hai tanti soldi fermi sul conto","Non sono quote. Se la banca fallisce li copre la garanzia dei conti, fino a 100.000 € per persona e per banca. Mettiamo che tu ne abbia 130.000.\n#oltre il limite|130.000 − 100.000|30.000 €")],
   "Tutto questo vale per un fondo autorizzato. Prima di versare, cerca la società negli elenchi di chi controlla, Banca d'Italia e Consob: chi vende un fondo finto non separa niente."),
  spiega(("Di chi sono i titoli di un fondo?",["dei clienti, tutti insieme, in proporzione alle quote","non della società che decide, né della banca che custodisce"]),
   ("Perché decide una e custodisce un'altra?",["chi sceglie i titoli non li può portare via","chi li custodisce controlla che le regole siano rispettate"]),
   ("Quando perdi lo stesso?",["quando scende il prezzo delle cose dentro il fondo","quando il fondo non è autorizzato, e la separazione non c'è"]),
   ("Una società fallisce con 900.000 € di debiti e 300.000 € suoi. Il fondo che gestiva vale 5.000.000 € e ha 200.000 quote. Tu ne hai 90. Quanto valgono, se i prezzi non cambiano?",r"\dfrac{5.000.000}{200.000}\times90","2.250 €",
    "I debiti della società non entrano nel conto.\n#una quota|5.000.000 ÷ 200.000|25 €\n#le tue|25 × 90|2.250 €"))],
 adesso="Chi sceglie i titoli non ne è il padrone.",scena=[['vasoRotto','la società fallisce'],['cassaforte','i tuoi 1.000 €',1]],serve="Ba2.1.2",
 vero="Scegli un fondo qualsiasi sul sito di una banca, e apri il suo documento con le informazioni chiave. Trova due nomi: la società che decide, e chi custodisce (la parola è «depositario»). Se un giorno avrai quote tue, scrivi accanto anche quante sono. Ti serviranno se una di queste società va male.",
 fonti=[TUF36,UCITS24,CONSOB,FNG,FITD,UCITS18])

racconto('Fo1',1,"Siamo al mercato all'ingrosso, dove si compra a casse intere. Rally spinge un carrello e vuole un pezzo di ogni azienda. Prende la cassa con il prezzo più basso e l'etichetta più lunga, sicuro di aver scelto bene.",
 ["calcolare quanto vale una quota di un fondo","vedere quanto perdi se va male una sola azienda del fondo","dire che cosa resta tuo se fallisce la società che lo gestisce"])
