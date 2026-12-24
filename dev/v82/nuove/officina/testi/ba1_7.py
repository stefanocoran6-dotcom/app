"""Ba1, capitolo 7, «Proteggersi». Il faro: rischi, polizze, truffe, reclami e la prova finale dei Fabbri.
DA RIGUARDARE ogni anno: costi e limiti dei tre arbitri, quota di decisioni rispettate, massimali dell'auto, detrazione sulle polizze, rendimento del BTP.
Fonti cercate il 24 dicembre 2026."""
from scrivi import *
RCA=("Codice delle assicurazioni private, articolo 128, testo del 2026 su Brocardi","https://brocardi.it/codice-delle-assicurazioni-private/titolo-x/capo-i/art128.html")
ARROW=("Kenneth Arrow, «Uncertainty and the Welfare Economics of Medical Care», 1963","https://casbs.stanford.edu/sites/default/files/media/file/kenneth-arrow-medical-care.pdf")
BTP=("Il Sole 24 Ore Radiocor, BTP a dieci anni al 4,21%, 21 dicembre 2026","https://www.ilsole24ore.com/radiocor/nRC_21.12.2026_17.34_43110431")
CONSOB=("Consob, «Occhio alle truffe»","https://www.consob.it/web/investor-education/occhio-alle-truffe")
ABI=("Guida ABI 2026 contro le truffe, ripresa da PMI.it","https://www.pmi.it/tecnologia/software-e-web/486858/truffe-ai-banche-guida-abi-2026.html")
UE=("Eurostat, popolazione dell'Unione europea al 1° gennaio 2026: 452 milioni","https://ec.europa.eu/eurostat/web/products-eurostat-news/w/ddn-20260710-3")
QEF=("Banca d'Italia, «Il differenziale di costo tra le polizze unit-linked e i fondi comuni», febbraio 2025","https://www.bancaditalia.it/pubblicazioni/qef/2025-0907/index.html")
VITA730=("Fisco e Tasse, detrazione delle assicurazioni nel 730/2026","https://www.fiscoetasse.com/new-rassegna-stampa/4423-detraibilita-delle-assicurazioni-nel-7302026-per-cosa-spetta.html")
RIORD=("Fisco e Tasse, 730/2026 e riordino delle detrazioni sopra i 75.000 €","https://www.fiscoetasse.com/new-rassegna-stampa/3642-7302026-novita-con-il-riordino-delle-detrazioni.html")
BENEF=("Codice civile, articolo 1920, su Brocardi","https://brocardi.it/codice-civile/libro-quarto/titolo-iii/capo-xx/sezione-iii/art1920.html")
ABF=("Ministero delle Imprese, Arbitro Bancario Finanziario","https://www.mimit.gov.it/it/sceglilalternativa/strumenti/arbitro-bancario-finanziario-abf")
ABFDISP=("Banca d'Italia, disposizioni sull'Arbitro Bancario Finanziario: 20 € al cliente, 200 € alla Banca d'Italia","https://www.bancaditalia.it/compiti/vigilanza/normativa/archivio-norme/disposizioni/disposizioni/SMD_Disposizioni_ABF.pdf")
ABF25=("Banca d'Italia, relazione sull'Arbitro Bancario Finanziario nel 2025, giugno 2026","https://www.bancaditalia.it/pubblicazioni/relazione-abf/2025/index.html")
ACF=("Ministero delle Imprese, Arbitro per le Controversie Finanziarie","https://www.mimit.gov.it/it/sceglilalternativa/strumenti/arbitro-controversie-finanziarie-consob")
AAS=("Ministero delle Imprese, Arbitro Assicurativo","https://www.mimit.gov.it/it/sceglilalternativa/strumenti/arbitro-assicurativo-aas")
AASG=("Ivass, l'Arbitro Assicurativo in parole semplici","https://www.ivass.it/consumatori/imparaconivass/guide/Guida_AAS_in_parole_semplici.pdf")
RECL=("Guida ai reclami: 60 giorni, 15 lavorativi per i pagamenti","https://it.finecobank.com/reclami-ricorsi-conciliazione/")
ARERA=("ARERA, Servizio Conciliazione, domande e risposte","https://www.arera.it/consumatori/conciliazione/servizio-conciliazione-domande-e-risposte")

racconto('Ba1',7,"Siamo al faro. Fuori il mare si alza, e adesso c'è qualcosa da perdere. Rally fa il guardiano: deve decidere che cosa mettere al sicuro per primo.",
 ["scegliere che cosa assicurare e che cosa no","riconoscere una truffa dai suoi segnali","far valere un reclamo senza avvocato"])

# ---------------------------------------------------------------- 1
PM=lambda W,Lo,p:W*(1-(1-Lo/W)**p)
ck(200000/1000,200); ck(PM(250000,200000,.001),402,.1); ck(PM(250000,800,.1),80.12); ck(600/20,30); ck(PM(350000,300000,.001),680.4,.1); ck(PM(3e6,300000,.001),316,.1)
L('Ba1',7,1,
 scommetti("Possiedi 250.000 € in tutto, e 200.000 sono la tua casa. Ogni anno brucia una casa su 1.000: in media sono 200 € l'anno a testa. La polizza contro l'incendio ne costa 250.","È un cattivo affare?",
  ["Sì, pago 50 € più del danno medio","No, quel danno io non lo reggo","Sì, in mille anni ci rimetto"],1,"In media ci rimetti 50 € l'anno. Ma se la casa brucia, senza polizza perdi quasi tutto quello che hai.",esito="In realtà"),
 guarda(barre([["Si rompe il telefono, 800 €",[[249200,'m']],"249.200 €"],["Brucia la casa, senza polizza",[[50000,'m'],[200000,'c']],"50.000 €"],["Brucia la casa, con la polizza",[[249750,'m']],"249.750 €"]],leg=[['m','quello che ti resta'],['c','quello che hai perso']]),None,None),
 fai('secchi',"-","-","Guardi il danno peggiore, non quante volte capita.",
  secchi=["Me lo tengo","Lo assicuro"],scene=[
   ["Il computer si rompe: 900 €",0,"900 € ci stanno negli 8.000 che hai da parte. Lo ricompri."],
   ["In auto ferisci delle persone: può costare milioni",1,"Milioni di euro non li ha da parte quasi nessuno. Per questo la polizza dell'auto è obbligatoria."],
   ["La lavatrice si guasta: 500 €",0,"La paghi con quello che hai da parte."],
   ["Un incendio distrugge la tua casa: 180.000 €",1,"Hai 8.000 €. Ne mancherebbero 180.000 − 8.000 = 172.000."],
   ["Muori tu, e il tuo stipendio mantiene due figli piccoli: 20.000 € l'anno",1,"In dieci anni alla famiglia mancherebbero 20.000 × 10 = 200.000 €. Gli 8.000 che hai non bastano."],
   ["Il tuo cane fa cadere un ciclista, che si fa male: 70.000 €",1,"Hai 8.000 €. Una polizza di **responsabilità civile** paga i danni che fai agli altri."],
   ["Ti rubano la bici: 450 €",0,"Dispiace, ma con 8.000 € da parte la ricompri."]]),
 domanda("Hai 6.000 € da parte. Due polizze sulla salute costano uguale. La prima paga tutto, ma si ferma a 1.000 €. Con la seconda i primi 5.000 € li metti tu, poi paga lei fino a 500.000. Quale ti protegge di più?",
  [("La seconda",1),("La prima, perché la uso più spesso","Paga i danni piccoli."),("Nessuna delle due: il prezzo è uguale","Il danno coperto è diverso.")],
  "Un'operazione costa 60.000 €. Quanto resta a te, con ognuna delle due?","La seconda copre il danno che non puoi pagare."),
 nome("Perdita attesa","Quanto costa in media un rischio in un anno.",
  [("il telefono",r"\A{80}=\B{10\%}\times\C{800}"),("la casa",r"\A{200}=\B{0{,}1\%}\times\C{200.000}"),("con le lettere",r"\A{E}=\B{p}\times\C{L}")],
  [("E","la perdita attesa di un anno"),("p","la probabilità: quante volte capita in un anno. Una su mille è lo 0,1%"),("L","quanto perdi, se capita")],"I 50 € in più di premio servono a non perdere mai 200.000 € in un giorno.",
  esame=[("perdita attesa","expected loss"),("premio: quello che paghi alla compagnia","premium"),("premio equo: uguale alla perdita attesa","actuarially fair premium"),("caricamento: quello che paghi in più della perdita attesa","premium loading")],
  regole=dict(anno=2026,x=["Chi ha un'auto deve avere una polizza per i danni che fa agli altri.","Per ogni incidente la polizza deve arrivare almeno a 6.450.000 € per le persone e a 1.300.000 € per le cose."],fonti=[RCA])),
 piana=d3("Ogni anno viene rubata una bici su venti. La tua vale 600 €. Quanto vale la perdita attesa di un anno?",[("30 €",1),("600 €","È il danno intero."),("12.000 €","Hai moltiplicato.")],"In media 30 € l'anno."),
 tosta=d3("Una polizza contro l'incendio costa 400 € l'anno e copre una casa da 300.000 €. Ogni anno ne brucia una su 1.000. Una persona possiede 350.000 € in tutto, un'altra 3 milioni. A chi serve di meno?",[("A chi ha 3 milioni",1),("A chi ha 350.000 €: per lui è più cara","Costa uguale."),("È uguale, perché il rischio è lo stesso","Il rischio sì, le conseguenze no.")],
  "Chi ha 3 milioni reggerebbe il danno da solo.","Se la casa brucia, quanto resta a ognuno dei due?"),
 fondo=[perche("Quanto pagheresti al massimo per non rischiare?",["possiedi W euro, e con probabilità p ne perdi L","la soddisfazione cresce come il logaritmo dei soldi: ogni volta che la ricchezza raddoppia, aumenta della stessa quantità"],
   [(r"p\ln(W-L)+(1-p)\ln W","senza polizza: la soddisfazione media dei due casi, danno e non danno"),(r"\ln(W-P)=p\ln(W-L)+(1-p)\ln W","con la polizza hai di sicuro W − P. P è il prezzo che ti rende uguali le due scelte"),(r"\ln\dfrac{W-P}{W}=p\,\ln\dfrac{W-L}{W}","togli \\(\\ln W\\) da tutte e due le parti"),(r"P=W\left[1-\left(1-\dfrac{L}{W}\right)^{p}\right]","togli i logaritmi e isoli P")],
   "Per la casa della lezione W è 250.000, L è 200.000 e p è 0,001.\n#quello che ti resta|1 − 200.000 ÷ 250.000|0,2\n#elevato a p|0,2^0,001|0,998392\n#il prezzo massimo|250.000 × (1 − 0,998392)|402 €\n#la perdita attesa|200.000 × 0,1%|200 €\nPagheresti fino al doppio della perdita attesa: 250 € vanno bene.",
   "Se il danno è piccolo rispetto a quello che hai, il prezzo massimo scende fin quasi alla perdita attesa. Per il telefono L è 800 e p è 0,1.\n#quello che ti resta|1 − 800 ÷ 250.000|0,9968\n#elevato a p|0,9968^0,1|0,99967954\n#il prezzo massimo|250.000 × (1 − 0,99967954)|80,12 €\n#la perdita attesa|800 × 10%|80 €\nCosì una polizza vera, che costa più di 80,12 €, non ti conviene."),
  quandono("Quando la regola ha un'eccezione","«Assicura quello che non reggi» funziona quasi sempre. Questi sono i casi da guardare a parte.",
   [("La polizza dell'auto","è obbligatoria anche per chi è ricco: protegge le persone che potresti ferire"),("Una spesa quasi certa, come gli occhiali da cambiare","la compagnia ti chiede quella spesa, più i suoi costi. In media ci rimetti"),("Sei già coperto dalla carta o dal lavoro","paghi due polizze, ma lo stesso danno non te lo rimborsano due volte"),("Un danno scritto tra le esclusioni","la compagnia non paga, anche se il premio l'hai versato")],
   "Le **esclusioni** sono i casi in cui la polizza non vale. Sono la prima pagina da leggere."),
  spiega(("Che cos'è la perdita attesa?",["quante volte capita, per quanto perdi","è il costo medio di un rischio in un anno"]),
   ("Perché il premio è più alto della perdita attesa?",["la compagnia deve pagare persone, perizie e uffici","vuole anche un guadagno"]),
   ("Quando non conviene assicurarsi?",["quando il danno lo puoi pagare con i soldi da parte","anche se capita spesso"]),
   ("Un danno da 40.000 € capita una volta ogni 400 anni. La polizza costa 130 €. Quanto paghi in più della perdita attesa?",r"130-\dfrac{40.000}{400}","30 €","Prima la perdita attesa, poi la differenza.\n#la perdita attesa|40.000 ÷ 400|100 €\n#in più|130 − 100|30 €\nSe quei 40.000 € non li hai, 30 € in più sono spesi bene."))],
 adesso="Assicuro quello che non riuscirei a ricomprare.",scena=[['telefonoRotto','uno su dieci'],['casaFuoco','una su mille',1]],
 vero="Fai l'elenco delle polizze che paghi già, comprese quelle dentro carte e abbonamenti. Per ognuna chiediti: questo danno lo reggerei da solo?")

# ---------------------------------------------------------------- 2
ck(500/120,4.17,.01); ck(120/500,.24)
L('Ba1',7,2,
 stima("La polizza A costa 300 € l'anno e ripaga tutto il danno. La polizza B ne costa 180, ma i primi 500 € di ogni danno li paghi tu.","Quanti anni ci vogliono perché il risparmio di B copra quei 500 €?",0,12,.2,4.2,.8,"anni",
  "Con B risparmi 120 € l'anno. In poco più di quattro anni hai messo insieme i 500 €.",esito="Ne servono"),
 guarda(barre([["A, con o senza danni",[[1500,'a']],"1.500 €"],["B, nessun danno",[[900,'a']],"900 €"],["B, un danno",[[900,'a'],[500,'c']],"1.400 €"],["B, due danni",[[900,'a'],[1000,'c']],"1.900 €"]],leg=[['a','quello che paghi alla compagnia'],['c','i primi 500 € di ogni danno']]),None,None),
 fai('conto',"-","-","Il massimale ti costa più della franchigia.",
  titolo="Tre danni, una polizza",conto=[
   scrivi("Una finestra rotta: 200 € di danno. Quanto ti rimborsa?",0,"€",r=["Danno da 200 €","0 €"],ok="Il danno è più piccolo della franchigia: lo paghi tutto tu.",no="I primi 250 € di ogni danno li paghi tu. Qui il danno è di 200."),
   scrivi("Un tubo che perde: 3.000 € di danno. Quanto ti rimborsa?",2750,"€",r=["Danno da 3.000 €","2.750 €"],ok="Togli la franchigia: 3.000 − 250 = 2.750. È sotto i 10.000, quindi paga tutto.",no="I primi 250 € li paghi tu, il resto la compagnia. Togli 250 da 3.000."),
   scrivi("Un incendio in cucina: 14.000 € di danno. Quanto ti rimborsa?",10000,"€",r=["Danno da 14.000 €","10.000 €"],ok="Tolta la franchigia: 14.000 − 250 = 13.750. Ma la polizza si ferma a 10.000.",no="Togli la franchigia, poi confronta con il massimale di 10.000 €."),
   passo("Con l'incendio restano da pagare a te 4.000 €. Puoi cambiare un numero solo della polizza. Quale?",[("Alzo il massimale",1),("Tolgo la franchigia","Con la franchigia a zero la polizza si ferma ancora a 10.000 €. A te restano sempre 4.000 €."),("Cerco un premio più basso","Così paghi meno ogni anno, ma quando brucia la cucina ti rimborsano sempre 10.000 €.")],r=["Il numero da guardare per primo","il massimale"])]),
 domanda("Una polizza copre la casa fino a 400.000 €. Un'altra costa 25 € in meno l'anno, ma copre fino a 60.000. Nessuna delle due ha franchigia. Che cosa perdi, se scegli quella che costa meno?",
  [("La copertura dei danni enormi",1),("Quasi niente: danni così sono rari","Rari, ma non li puoi pagare."),("Niente: coprono la stessa casa","Non fino alla stessa cifra.")],
  "Un incendio fa 300.000 € di danni. Quanto paga ognuna delle due?","Con un danno enorme il resto lo paghi tu."),
 nome("Franchigia e massimale","La parte che paghi tu, e il tetto oltre cui la compagnia si ferma.",
  [("l'incendio in cucina",r"\A{10.000}=\min(\C{10.000},\ \B{14.000}-\D{250})"),("con le lettere",r"\A{I}=\min(\C{M},\ \B{L}-\D{F})")],
  [("I","il rimborso, che si chiama indennizzo. Se il danno è più piccolo della franchigia, è zero"),("L","quanto vale il danno"),("F","la franchigia"),("M","il massimale. Qui la franchigia si toglie prima: controlla che anche il tuo contratto faccia così"),(r"\min","il più piccolo dei due numeri tra parentesi")],"Con 120 € di risparmio l'anno, una franchigia da 500 € si recupera in 4,2 anni.",
  esame=[("franchigia","deductible"),("massimale","policy limit"),("scoperto: la percentuale del danno che paghi tu","coinsurance"),("indennizzo: quello che ti rimborsano","claim payment")]),
 piana=d3("Hai un danno di 900 €. La franchigia è di 200 €. Quanto ti rimborsa la compagnia?",[("700 €",1),("900 €","Manca la franchigia."),("200 €","È la parte tua.")],"900 − 200 = 700 €."),
 tosta=d3("Al posto della franchigia c'è uno **scoperto**: paghi tu il 10% del danno, e mai meno di 300 €. Il danno è di 9.000 €. Quanto paghi tu?",[("900 €",1),("300 €, il minimo","Il 10% è più alto."),("8.100 €","È la parte della compagnia.")],
  "Il 10% di 9.000 € è più alto del minimo.","Quanto fa il 10% di 9.000 €? È più o meno di 300?"),
 fondo=[perche("Con quale probabilità di danno conviene la franchigia?",["il premio scende di 120 € l'anno","ogni danno vale almeno 500 €, e ne capita al massimo uno l'anno, con probabilità p","guardi solo la media, senza contare la paura del rischio"],
   [(r"300-180=120","quanto risparmi ogni anno, di sicuro"),(r"500\,p","quanto paghi in più, in media: 500 € per la probabilità che il danno capiti"),(r"120>500\,p","la franchigia conviene se risparmi più di quanto paghi in media"),(r"p<\dfrac{120}{500}=24\%","dividi per 500: serve meno di un danno ogni quattro anni circa")],
   "Mettiamo un danno ogni dieci anni.\n#la probabilità|1 ÷ 10|10%\n#paghi in più, in media|500 × 10%|50 €\n#risparmi sul premio||120 €\n#ogni anno ti restano|120 − 50|70 €","Se il danno capita ogni anno, p è 100% e la franchigia ti costa 500 € l'anno, contro 120 di risparmio. Ma un danno che capita sempre è una spesa fissa: prima o poi la compagnia alza il premio di chi lo ha ogni anno."),
  quandono("Quando la franchigia non conviene","Il conto torna solo se quei 500 € li hai davvero, il giorno del danno.",
   [("Hai 3.000 € da parte","franchigia alta e premio basso: il danno piccolo lo paghi tu"),("Hai 200 € da parte","meglio senza franchigia: per pagarla dovresti fare un debito"),("Ti capita un danno ogni due anni","meglio senza\n#la franchigia, all'anno|500 ÷ 2|250 €\n#il risparmio, all'anno|300 − 180|120 €"),("Hai cinque danni in un anno, tutti da 500 € o più","paghi cinque franchigie, non una\n#in tutto|500 × 5|2.500 €")],
   "Nel 1963 l'economista Kenneth Arrow ha studiato la regola generale. Mettiamo che il premio sia la media dei rimborsi più un ricarico, cioè una cifra in più per i costi e il guadagno. Allora a chi teme il rischio conviene questa polizza: i danni piccoli li tiene, quelli oltre una soglia li copre del tutto."),
  spiega(("Che cosa sono franchigia e massimale?",["la franchigia è la prima parte del danno, e la paghi tu","il massimale è il massimo che paga la compagnia"]),
   ("Perché con una franchigia il premio scende?",["i danni piccoli sono i più frequenti","ognuno porta perizie e pratiche, che qui la compagnia non fa"]),
   ("Quando conviene non averla?",["quando non hai i soldi per pagarla","quando i danni capitano spesso"]),
   ("Danno da 12.000 €, franchigia 1.000, massimale 8.000. Quanto resta a te?",r"12.000-\min(8.000,\ 12.000-1.000)","4.000 €","Prima la franchigia, poi il massimale, poi quello che manca.\n#tolta la franchigia|12.000 − 1.000|11.000 €\n#la compagnia si ferma a||8.000 €\n#resta a te|12.000 − 8.000|4.000 €"))],
 adesso="Tengo per me i danni piccoli, assicuro quelli enormi.",scena=[['polizza','300 o 180 €?'],['grandine','i primi 500 a te',1]],serve="Ba1.7.1",fonti=[ARROW],
 vero="Prendi una polizza di casa o dell'auto. Cerca due numeri: la franchigia e il massimale. Quale dei due hai scelto tu?")

# ---------------------------------------------------------------- 3
ck(1000*1.02**12,1268.24); ck(1000*1.02**120,10765.16); ck(1000*1.042**10,1508.96); ck(1000*1.12**120,805680255,1); ck(1.01**12-1,.1268,.0001); ck(1.03**12-1,.4258,.0001)
L('Ba1',7,3,
 stima("Ti arriva un messaggio: «Il 2% al mese, garantito. Esci quando vuoi».","Se lasci lì gli interessi, quanto fa in un anno?",0,60,1,27,2,"%",
  "Il 26,8%. Un BTP, cioè un prestito allo Stato italiano, a dicembre 2026 rende circa il 4,2% l'anno.",esito="Fa circa"),
 guarda(fig('colonne',x=["2 mesi","4","6","8","10","12 mesi"],s=[["","c",[round(1000*(1.02**m-1),2) for m in(2,4,6,8,10,12)]]],et='e0',linea=["42","un BTP, in un anno: 42 €"]),None,None),
 fai('indagine',"-","-","Fretta, soldi da spostare, segreto.",
  indizi=dict(titolo="Messaggi, ore 18:42",tipo='chat',righe=[
   ["Gentile cliente, abbiamo visto un accesso insolito al suo conto.",None,0,"Da solo potrebbe essere vero: a volte le banche avvisano."],
   ["Ha 20 minuti per rispondere, poi il conto viene bloccato.",None,1,"È la **fretta**. Serve a non farti pensare, e a non farti chiamare nessuno."],
   ["Per proteggere i risparmi li sposti su questo IBAN sicuro.",None,1,"Sono i **soldi da spostare**. L'**IBAN** è il codice di un conto. Nessuna banca ti chiede di mandare i soldi su un altro conto per metterli al sicuro."],
   ["Il suo saldo risulta 8.240 €.",None,0,"Possono averlo rubato, o comprato da chi l'ha rubato. Non dimostra che sono la banca, ma non ti chiede niente."],
   ["Non ne parli in filiale: alcuni colleghi sono sotto indagine.",None,1,"È il **segreto**. Ti vogliono lontano da chi potrebbe fermarti."],
   ["Buona serata, resto a disposizione.",None,0,"Essere gentili non vuol dire essere onesti. Ma questa frase non ti chiede niente."]])),
 domanda("Ti chiama un operatore. Sullo schermo c'è proprio il numero della tua banca. Lui conosce il tuo nome e il tuo saldo, e dice che c'è un bonifico da fermare. Che cosa fai?",
  [("Riaggancio e chiamo io la banca",1),("Mi fido: il numero è quello giusto","Il numero si falsifica."),("Gli faccio una domanda di controllo","Ha già i tuoi dati.")],
  "Il numero, il nome e il saldo li può avere anche un truffatore. Che cosa non può falsificare?","L'unica chiamata sicura è quella che fai tu."),
 nome("Rendimento annuo","Quanto rende una promessa in un anno.",
  [("il 2% al mese",r"\A{26{,}8\%}=(1+\B{2\%})^{\C{12}}-1"),("con le lettere",r"\A{r}=(1+\B{i})^{\C{n}}-1")],
  [("r","il rendimento di un anno"),("i","quello promesso ogni volta: qui ogni mese"),("n","quante volte in un anno: qui dodici"),("-1","toglie i soldi messi all'inizio, e lascia solo il guadagno")],"Alto e garantito insieme: così si riconosce la truffa.",
  esame=[("rendimento annuo effettivo","effective annual rate"),("interesse composto: anche gli interessi rendono interessi","compound interest"),("schema Ponzi: i primi si pagano con i soldi dei nuovi","Ponzi scheme")],
  regole=dict(anno=2026,x=["Chi offre investimenti in Italia deve essere autorizzato. Gli elenchi si leggono sui siti della Consob e della Banca d'Italia.","La Consob è l'autorità che controlla chi vende investimenti."],fonti=[CONSOB])),
 piana=d3("«L'1% al mese, sicuro.» In un anno, con gli interessi lasciati lì, quanto fa?",[("Un po' più del 12%",1),("L'1%","È un mese solo."),("Il 12% preciso","Manca una parte.")],"Fa il 12,7%."),
 tosta=d3("Un sito promette il 5% al mese, garantito. Un amico ci ha messo 2.000 € sei mesi fa. Ogni mese riceve 100 €, e ieri ha ritirato 500 € senza problemi. Che cosa dimostra?",[("Niente: i primi di solito li pagano",1),("Che il sito guadagna davvero il 5% al mese","I pagamenti non dicono da dove vengono i soldi."),("Che è sicuro, almeno fino a 500 €","500 € sono pochi.")],
  "I primi possono essere pagati con i soldi dei nuovi.","Quanto gli hanno dato in tutto? Bastano i soldi che ha messo lui?"),
 fondo=[perche("Perché uno schema Ponzi crolla sempre?",["1.000 iscritti, ognuno con 1.000 €","ogni mese esce il 12% dei soldi messi: il 2% promesso, e il 10% che si prende chi l'ha inventato","nessun investimento vero: i soldi arrivano solo dai nuovi iscritti"],
   [(r"0{,}12\cdot N_t","le quote da 1.000 € che escono in un mese, se gli iscritti sono \\(N_t\\)"),(r"N_{t+1}=N_t+0{,}12\,N_t","ogni nuovo iscritto porta 1.000 €, cioè una quota: ne servono altrettanti, che dal mese dopo vanno pagati anche loro"),(r"N_t=1.000\times1{,}12^{t}","il 12% in più ogni mese: crescono come un interesse composto"),(r"N_{120}\approx806\text{ milioni}","dopo dieci anni, cioè 120 mesi")],
   "Dal primo mese al decimo anno.\n#nuovi iscritti, il primo mese|1.000 × 12%|120\n#iscritti dopo un anno|1.000 × 1,12^12|3.896\n#iscritti dopo dieci anni|1.000 × 1,12^120|805.680.255\nPer esempio, nell'Unione europea vivono 452 milioni di persone: non basterebbero. I nuovi iscritti finiscono molto prima.","Se i vecchi iscritti lasciano lì i soldi, ne escono di meno e lo schema dura di più. Per questo dicono: «Lascia crescere gli interessi»."),
  quandono("E se il messaggio della banca fosse vero?","Può capitare. Ecco dei numeri inventati, per capire. In un mese 10 clienti hanno un problema vero e la banca li avvisa. Altri 200 ricevono un messaggio falso, identico.",
   [("10 messaggi veri e 200 falsi","quelli veri sono pochissimi\n#in tutto|10 + 200|210\n#la parte vera|10 ÷ 210|4,8%\n#cioè uno ogni|210 ÷ 10|21"),("Che cosa fare","chiamare tu la banca va bene in tutti e due i casi")],
   "Conta quanti messaggi falsi girano, non quanto è fatto bene quello che hai ricevuto. Questo modo di ragionare si chiama regola di Bayes."),
  spiega(("Quali sono i segnali di una truffa?",["un guadagno alto e garantito","fretta, segreto, soldi da spostare o codici da dire"]),
   ("Perché un rendimento alto e garantito non può esistere?",["chi può averlo si farebbe prestare i soldi, e terrebbe tutto","un rendimento alto paga un rischio, e un rischio non si può garantire"]),
   ("Quando aver ricevuto dei soldi non dimostra niente?",["quando i primi si pagano con i soldi dei nuovi","ogni pagamento serve a convincere qualcun altro"]),
   ("«Il 3% al mese.» Quanto fa in un anno, con gli interessi lasciati lì?",r"1{,}03^{12}-1","42,6%","Parti da 1 €.\n#dopo dodici mesi|1 × 1,03^12|1,4258 €\n#il guadagno|1,4258 − 1|42,58%\n#quante volte un BTP al 4,2%|42,58 ÷ 4,2|10"))],
 adesso="Non devo riconoscere la voce: riaggancio e chiamo io.",scena=[['telefono','2% al mese'],['raccomandata','garantito',1]],
 fonti=[BTP,ABI,UE],
 vero="Salva in rubrica il numero della tua banca, copiandolo dal retro della carta. Il giorno che serve lo avrai già.")

# ---------------------------------------------------------------- 4
fv=lambda i,n:1000*((1+i)**n-1)/i*(1+i); ck(fv(.037,20),29936,.5); ck(fv(.02,20),24783,.5); ck(fv(.037,40),91848,.5); ck(fv(.02,40),61610,.5); ck(1-(1.045/1.06)**25,.2997,.0001); ck(1-.985**25,.3147,.0001)
L('Ba1',7,4,
 scommetti("Una polizza vita investe 1.000 € l'anno per 20 anni, e si tiene il 2% l'anno. Un fondo, che investe i soldi di tanti, si tiene lo 0,3%. Prima dei costi rendono tutti e due il 4% l'anno.","Quanto in meno ti lascia la polizza?",["Circa 340 €","Circa 1.700 €","Circa 5.150 €"],2,
  "Con il fondo trovi 29.936 €, con la polizza 24.783. Avevi versato 20.000 €.",esito="In meno"),
 guarda(barre([["Il fondo, costi 0,3%",[[20000,'a'],[9936,'m']],"29.936 €"],["La polizza, costi 2%",[[20000,'a'],[4783,'m'],[5153,'c']],"24.783 €"]],leg=[['a','versati da te'],['m','guadagno'],['c','in meno del fondo']]),None,None),
 fai('scelta',"-","-","Separare i due pezzi dà più protezione.",
  scelte=dict(opz=[["Polizza mista, 100 € al mese","30.000 € ai figli se muori, più un capitale alla fine","Se muori, 30.000 € coprono un anno e mezzo di stipendio: 30.000 ÷ 20.000 = 1,5. I figli però sono piccoli.",0],
    ["Temporanea più fondo, 25 e 75 €","200.000 € ai figli se muori, più 75 € al mese investiti","La protezione copre dieci anni di stipendio: 200.000 ÷ 20.000 = 10. E gli altri 75 € sono investiti con costi bassi.",1],
    ["Solo il fondo, 100 € al mese","tutto investito, nessuna protezione","Se muori dopo due anni, hai versato 100 × 24 = 2.400 €. Ai figli resta più o meno quello.",0]],
   difendi=d3("Rally protesta: «Dopo vent'anni di temporanea non è successo niente. Ho buttato 6.000 €». Che cosa gli rispondi?",[("Hai comprato vent'anni di protezione",1),("È vero: meglio la polizza mista","Con la mista la protezione la paghi lo stesso, ma non ne vedi il prezzo."),("Chiedili indietro alla compagnia","La temporanea paga solo se muori in quegli anni. Per questo costa poco.")],"I 6.000 € escono così.\n#al mese per dodici mesi|25 × 12|300 €\n#per venti anni|300 × 20|6.000 €\nIn cambio, per vent'anni, i figli avrebbero ricevuto 200.000 €."))),
 domanda("Hai 26 anni, vivi da solo e non hai debiti. Nessuno vive con il tuo stipendio. Ti propongono una polizza che paga solo se muori: 15 € al mese per dieci anni. Che cosa rispondi?",
  [("Oggi non mi serve",1),("Sì: da giovani costa meno","Costa meno, ma non protegge nessuno."),("Sì, così risparmio qualcosa","Non è un risparmio.")],
  "Se muori, chi resta senza soldi?","Nessuno dipende dal tuo stipendio."),
 nome("Le tre parti del premio","Protezione, spese e risparmio.",
  [("il tuo premio",r"\A{1.200}=\B{80}+\C{120}+\D{1.000}"),("con le lettere",r"\A{P}=\B{r}+\C{s}+\D{c}")],
  [("P","il premio: quello che versi in un anno"),("r","la protezione, cioè il prezzo del rischio"),("s","le spese che la compagnia toglie subito"),("c","il risparmio, cioè la parte investita")],"Poi, ogni anno, i costi si prendono anche una percentuale di quello che hai investito.",
  esame=[("polizza temporanea caso morte: paga solo se muori entro una data","term life insurance"),("polizza mista: protezione più risparmio","endowment policy"),("polizza unit-linked: il risparmio finisce in fondi","unit-linked policy"),("costi correnti: la percentuale tolta ogni anno","ongoing charges")],
  regole=dict(anno=2026,x=["La parte del premio che copre la morte fa pagare meno imposte: lo sconto è il 19% di quello che spendi, contando al massimo 530 € l'anno.","Il risparmio più alto è quindi 530 × 19% = 100,70 € l'anno. Bisogna pagare con la carta o con un bonifico.","Con un reddito sopra i 75.000 € c'è un limite in più: vale per la somma delle spese che danno uno sconto, e conta le polizze firmate dal 2025."],fonti=[VITA730,RIORD])),
 piana=d3("Versi 900 € l'anno in una polizza. 70 pagano la protezione, 110 sono spese. Quanto viene investito?",[("720 €",1),("900 €","Manca una sottrazione."),("790 €","Manca la protezione.")],"900 − 70 − 110 = 720 €."),
 tosta=d3("Investi sempre 1.000 € l'anno, che rendono il 4% prima dei costi. La polizza si tiene il 2%, il fondo lo 0,3%. In 20 anni la polizza ti lascia 5.153 € in meno. E in 40 anni?",[("Circa 30.000 €, sei volte tanto",1),("Circa 10.300 €, il doppio","I costi crescono."),("Sempre 5.153 €","I costi si pagano ogni anno.")],
  "Il capitale cresce, e i costi si prendono una percentuale di tutto.","I costi sono una percentuale. Dopo trent'anni, su quale cifra si calcolano?"),
 fondo=[perche("Che parte dei tuoi soldi si prendono i costi?",["un solo versamento C, lasciato lì per n anni","prima dei costi rende r ogni anno, e i costi sono c ogni anno"],
   [(r"C\,(1+r-c)^n","quello che trovi alla fine, con i costi"),(r"\dfrac{C\,(1+r-c)^n}{C\,(1+r)^n}=\left(\dfrac{1+r-c}{1+r}\right)^n","lo dividi per quello che troveresti senza costi. C sparisce"),(r"\approx(1-c)^n","se r è piccolo, ogni anno ti resta circa una parte \\(1-c\\)"),(r"\text{persi}\approx1-(1-c)^n","quello che manca alla fine")],
   "Mettiamo che r sia il 6%, c l'1,5% e n 25 anni.\n#senza costi, ogni anno|1 + 6%|1,06\n#con i costi, ogni anno|1 + 6% − 1,5%|1,045\n#il conto esatto|1 − (1,045 ÷ 1,06)^25|30%\n#il conto veloce|1 − (1 − 1,5%)^25|31,5%\nIn venticinque anni se ne va quasi un terzo.","Se c è zero non perdi niente. Con un anno solo perdi poco meno dell'1,5%. Sono gli anni a rendere grandi i costi piccoli."),
  quandono("Quando la polizza mista ha un senso","Costa di più, ma ha qualche regola sua.",
   [("Vuoi lasciare soldi a una persona precisa","la scegli tu: si chiama beneficiario. Di regola quei soldi non passano dall'eredità"),("Muori durante la polizza","sulla somma che paga il rischio di morte la famiglia non versa IRPEF, l'imposta sui redditi. Sul guadagno della parte investita invece l'imposta c'è"),("Vuoi solo far crescere i risparmi","i fondi da soli, di solito, costano meno"),("Da 0,5 a 2,5 punti in più ogni anno","è quanto costano in più le polizze unit-linked rispetto ai fondi che hanno dentro. Lo ha calcolato la Banca d'Italia nel 2025")],
   "Un punto percentuale è un 1% che si aggiunge. Per esempio, se i costi passano dal 2% al 3%, sono saliti di un punto."),
  spiega(("Che cosa c'è dentro una polizza vita con il risparmio?",["una protezione e un investimento","più le spese, che riducono la parte investita"]),
   ("Perché di solito conviene separarle?",["la protezione da sola costa poco","il fondo da solo ha costi più bassi"]),
   ("Quando non servono?",["la protezione, se nessuno vive con il tuo stipendio","l'investimento, se prima hai un debito caro da chiudere"]),
   ("Una temporanea costa 28 € al mese. Quanto spendi in 15 anni?",r"28\times12\times15","5.040 €","Prima un anno, poi quindici.\n#in un anno|28 × 12|336 €\n#in quindici anni|336 × 15|5.040 €\nÈ il prezzo di quindici anni di protezione."))],
 adesso="Prima separo i due pezzi: quanto costa proteggermi, quanto rende il resto.",scena=[['polizza','1.200 € l\'anno'],['forbici','due pezzi',1]],serve="Ba1.7.1",
 fonti=[QEF,BENEF],
 vero="In casa c'è una polizza vita? Cerca nel documento informativo la riga dei costi annui. È una percentuale sola.")

# ---------------------------------------------------------------- 5
ck(.6*180-.4*20,100); ck(20/(60+20),.25); ck(30000/(30+20+200),120); ck(.5*300-.5*20,140)
L('Ba1',7,5,
 stima("La banca ti ha tolto 180 € che non dovevi, e non ti risponde. Esiste un arbitro che decide proprio su questi casi.","Quanto costa rivolgersi a lui?",0,500,10,20,20,"€",
  "20 €, e te li ridanno se hai ragione. L'avvocato non è obbligatorio.",esito="Costa"),
 guarda(fig('tempo',tappe=[["Oggi: 0 €","Reclamo scritto alla banca","g"],["Entro 60 giorni","La banca deve rispondere","l"],["Entro 12 mesi: 20 €","Ricorso all'arbitro","a"],["Dopo qualche mese","L'arbitro decide","m"]]),None,None),
 fai('fila',"-","-","Prima le prove, poi il reclamo, poi l'attesa, poi l'arbitro.",
  fila=[["Salvo l'estratto conto e il contratto","Sono le prove: senza, è la tua parola contro la loro."],["Mando un reclamo scritto alla banca","Con raccomandata o PEC c'è una data certa. Da lì partono i giorni."],["Aspetto la risposta, al massimo 60 giorni","Se ti ridanno i 95 €, è finita qui."],["Faccio ricorso all'arbitro e pago 20 €","Si può solo dopo il reclamo, ed entro 12 mesi."],["Leggo la decisione e controllo il conto","Se hai ragione devono tornare 95 + 20 = 115 €."]]),
 domanda("In banca un consulente ti ha venduto un fondo rischioso senza spiegarti i rischi. Hai perso 2.000 €. Tre mesi fa hai fatto reclamo scritto, e non ti hanno risposto. A quale arbitro scrivi?",
  [("A quello degli investimenti",1),("A quello delle banche","Conta che cosa hai comprato."),("A quello delle assicurazioni","Un fondo non è una polizza.")],
  "Che cosa hai comprato: un conto, un investimento o una polizza?","Un fondo è un investimento.",
  fig=fig('tabella',righe=[["Il problema","L'arbitro","Costo"],["Conti, carte, prestiti","Bancario Finanziario","20 €"],["Fondi, azioni, consulenza","Controversie Finanziarie","0 €"],["Polizze, dal 2026","Assicurativo","20 €"]])),
 nome("Valore atteso","Quanto ti torna in media.",
  [("se hai ragione 6 volte su 10",r"\A{100}=\B{60\%}\times\C{180}-40\%\times20"),("con le lettere",r"\A{V}=\B{p}\times\C{S}-(1-p)\times20")],
  [("V","quanto ti torna in media"),("p","la probabilità di avere ragione"),("1-p","la probabilità di avere torto"),("S","i soldi che ti devono")],"Rivolgersi all'arbitro costa 20 €, e solo se hai torto.",
  esame=[("valore atteso","expected value"),("risoluzione alternativa delle controversie: decidere senza il giudice","alternative dispute resolution"),("arbitro finanziario","financial ombudsman")],
  regole=dict(anno=2026,x=["La banca risponde al reclamo entro 60 giorni. Se il reclamo riguarda un pagamento, entro 15 giorni lavorativi.","L'arbitro bancario costa 20 €, rimborsati se hai ragione anche solo in parte. Può decidere fino a 200.000 €, su fatti degli ultimi sei anni. Nel 2025 le banche hanno rispettato il 94% delle sue decisioni, senza contare la cessione del quinto, cioè i prestiti ripagati con una parte dello stipendio.","L'arbitro degli investimenti è gratuito, e decide fino a 500.000 €.","L'arbitro delle assicurazioni è nuovo: riceve ricorsi dal 15 gennaio 2026. La compagnia risponde al reclamo entro 45 giorni. Sulle polizze per i danni, come casa o viaggi, decide fino a 25.000 €."],fonti=[ABF,ABFDISP,ABF25,RECL,ACF,AAS,AASG])),
 piana=d3("Hai telefonato alla banca tre volte e non è cambiato niente. Qual è il prossimo passo?",[("Un reclamo scritto",1),("Il ricorso all'arbitro","Prima serve il reclamo."),("Un avvocato","Qui non è obbligatorio.")],"Senza un reclamo scritto l'arbitro non accetta il ricorso."),
 tosta=d3("Ti devono 60 €. Il ricorso costa 20 €, che ti ridanno se hai ragione. Quanto deve essere probabile che tu abbia ragione, perché in media ti convenga?",[("Più del 25%",1),("Più del 33%","Conti i 20 € anche quando vinci."),("Più del 50%","Non serve avere ragione una volta su due.")],
  "Su quattro casi uguali, basta avere ragione una volta per andare in pari.","Immagina quattro casi uguali. Se hai ragione una volta sola, quanto incassi? E quanto perdi nelle altre tre?"),
 fondo=[perche("Perché un arbitro da 20 € protegge anche chi non lo usa?",["una banca toglie 30 € per sbaglio a 1.000 clienti","se un cliente vince, la banca gli ridà i 30 € e gli rimborsa i 20 € del ricorso","per ogni ricorso perso, di regola la banca versa anche 200 € alla Banca d'Italia, per le spese della procedura","è un modello: non conta il tempo dei clienti, né il danno al buon nome della banca"],
   [(r"1.000\times30=30.000","quello che la banca si tiene se nessuno protesta"),(r"500>30","se protestare costasse 500 €, nessuno lo farebbe per riaverne 30"),(r"(30+20+200)\,x","con l'arbitro: quello che la banca paga, se vincono x clienti"),(r"x=\dfrac{30.000}{250}=120","quanti clienti bastano perché l'errore non le convenga più")],
   "Mettiamo che, dei 1.000 clienti, 120 facciano ricorso e vincano.\n#ridà le commissioni|120 × 30|3.600 €\n#rimborsa i ricorsi|120 × 20|2.400 €\n#versa per le procedure|120 × 200|24.000 €\n#+in tutto|somma|30.000 €\n#la parte dei clienti|120 ÷ 1.000|12%\nÈ tutto quello che aveva incassato, e basta che vincano 12 clienti su 100. Alla banca conviene correggere l'errore prima, per tutti.","Se quasi nessuno sa che l'arbitro esiste, i ricorsi restano pochi e il modello non funziona. Per questo le regole vanno conosciute."),
  quandono("Quando l'arbitro non basta","In questi casi l'arbitro non è il primo passo, o non è quello giusto.",
   [("Ti hanno svuotato il conto","prima blocca la carta e il conto, e fai la denuncia. Poi il reclamo: se la banca non ti ridà i soldi, qui l'arbitro serve"),("Chiedi più di 200.000 €","l'arbitro bancario si ferma lì: serve un giudice"),("Il problema è la bolletta di luce, gas o acqua","dopo il reclamo c'è il Servizio Conciliazione dell'ARERA, l'autorità dell'energia. È gratuito"),("Dal reclamo sono passati più di 12 mesi","serve un reclamo nuovo, poi puoi fare ricorso")],
   "Le decisioni dell'arbitro bancario non obbligano la banca come quelle di un giudice. Se non ti convincono, tu e la banca potete ancora andare in tribunale."),
  spiega(("Quali sono i passi, nell'ordine?",["prove e reclamo scritto","fino a 60 giorni di attesa, poi l'arbitro"]),
   ("Perché serve scrivere, e non telefonare?",["c'è una data da cui contare i giorni","resta una prova di che cosa hai chiesto"]),
   ("Quando non ne vale la pena?",["quando ti devono pochissimo e ti serve molto tempo","quando pensi di avere torto"]),
   ("Ti devono 300 €, e la probabilità di avere ragione è 0,5: una volta su due. Quanto vale in media il ricorso da 20 €?",r"0{,}5\times300-0{,}5\times20","140 €","Pesa i due casi.\n#se hai ragione|0,5 × 300|150 €\n#se hai torto|0,5 × 20|10 €\n#in media|150 − 10|140 €\nIn media ti conviene."))],
 adesso="Se ho ragione, per farla valere bastano un reclamo scritto e 20 €.",scena=[['raccomandata','reclamo'],['bilancia','chi ha ragione?',1]],
 fonti=[ARERA],
 vero="Cerca sul sito della tua banca la pagina «Reclami». C'è l'indirizzo a cui scrivere. Salvalo nel telefono.")

# ---------------------------------------------------------------- 6
ck(850+550+300+140,1840); ck(1100+1590-1840,850); ck(850+1590-1840-500,100); ck(100+1590-1840,-150); ck(1100+3*1590-3*1840-500,-150); ck(-150+400,250); ck(6000-3*1900-1200,-900); ck(800-200-200-450-200,-250); ck(500+140*2,780)
# la simulazione, mossa per mossa: (attività, auto tutta a febbraio) → il saldo di marzo. A rate si pagano 250 € a febbraio e 250 ad agosto: la RC auto non si può rimandare
for k,auto,fine in((140,500,-150),(140,0,100),(70,500,60),(70,0,310)): ck(1100-3*110-3*k-(500 if auto else 250),fine)
L('Ba1',7,6,
 stima("Per tre mesi, da gennaio a marzo, in casa Fabbri entra uno stipendio solo: 1.590 € al mese. Sul conto ci sono 1.100 €. Le spese sono 1.840 € al mese, più 500 di auto a febbraio. Un rimborso di 400 € arriva solo ad aprile.","Quanto c'è sul conto a fine marzo?",-1000,1000,50,-150,50,"€",
  "Il conto va sotto zero di 150 €. Ad aprile arriva un rimborso, ma marzo viene prima.",esito="C'è"),
 guarda(fig('colonne',x=["inizio","gen","feb","mar","apr"],s=[["","m",[1100,850,100,-150,250]]],et='e0'),None,None),
 fai('prova',"-","-","Bastava una mossa sola, fatta presto.",
  parti=[
   dict(x="Primo passo: capire che cosa si può muovere.",meta="In quale colonna va ogni spesa?",fatto="Si muovono solo l'auto e le attività dei ragazzi. Il resto è fermo.",
    secchi=["Resta com'è","Si può spostare","Si può ridurre"],scene=[["Casa, 850 € al mese",0,"Sono l'affitto e le bollette: per tre mesi non cambiano."],["Assicurazione dell'auto, 500 €",1,"Si può chiedere di pagarla in due volte."],["Rata del prestito, 300 €",0,"Se la salti paghi altri interessi, e può restare una segnalazione a tuo nome."],["Attività dei ragazzi, 140 € al mese",2,"Per tre mesi se ne può tenere una sola: 70 €."],["Cibo, 550 € al mese",0,"I Fabbri lo hanno già ridotto al minimo."]]),
   dict(x="Adesso i tre mesi veri. Ogni mese entrano 1.590 €. Tra casa, cibo e rata ne escono 850 + 550 + 300 = 1.700.",meta="Arriva alla fine di marzo senza andare sotto",fatto="Ce l'hai fatta con lo stesso stipendio. Hai cambiato solo una data, o una spesa da 70 € al mese.",
    simula=dict(stato=dict(c=1100,k=140),mostra=[["Sul conto","c","e0"]],fig=dict(v="c",u="e0",min=-300,max=1200),cade=["c<0","Il conto è sotto zero. Il rimborso di aprile arriverà, ma la rata passa oggi. Quale spesa potevi muovere prima?"],ok="c>=0",no="Il conto è sotto zero.",turni=[
     dict(t="Gennaio",b="gen",prima=dict(c="c-110"),x="Le attività dei ragazzi costano 140 € al mese. Che cosa fai?",opz=[["Le lascio tutte",dict(k="140",c="c-140"),"140 € al mese, fino a marzo."],["Ne tengo una sola",dict(k="70",c="c-70"),"70 € al mese, fino a marzo."]]),
     dict(t="Febbraio",b="feb",prima=dict(c="c-110-k"),x="Scade l'assicurazione dell'auto: 500 €.",opz=[["La pago tutta adesso",dict(c="c-500"),"Pagata: 500 € in un colpo."],["Chiedo due rate, adesso e ad agosto",dict(c="c-250"),"Hanno detto di sì: 250 € adesso e 250 ad agosto. Spesso a rate si paga un po' di più, qui no."]]),
     dict(t="Marzo",b="mar",prima=dict(c="c-110-k"),x="Il rimborso di 400 € slitta ad aprile. Quanto c'è sul conto lo leggi qui sopra. Come passi il mese?",opz=[["Aspetto, il conto regge",dict(c="c"),"Il conto resta sopra zero fino ad aprile."],["Chiedo 300 € di anticipo al lavoro",dict(c="c+300"),"Te li tolgono dallo stipendio di aprile."]])])),
   d3("Il rimborso potrebbe non arrivare. Quale numero dice ai Fabbri se il piano regge lo stesso?",[("Il saldo più basso dei tre mesi",1),("Quanto resta a fine anno","Dice se in un anno guadagnano abbastanza. Non dice se a marzo la rata passa."),("Quanto spendono in media","La media nasconde febbraio, che costa 500 € in più degli altri mesi.")],"Il saldo è quanto c'è sul conto. Se il più basso è sopra zero anche senza il rimborso, il piano regge comunque.")]),
 domanda("Un fotografo parte da zero. A marzo incassa 6.000 €, poi niente fino a luglio. Da marzo a maggio spende 1.900 € al mese. Il 1° giugno deve pagare 1.200 € per l'affitto dello studio. Quanti gliene mancano, quel giorno?",
  [("900 €",1),("Niente: ha incassato 6.000 €","Tre mesi di spese."),("1.200 €","Qualcosa gli è rimasto.")],
  "Quanto ha speso da marzo a maggio? Quanto gli è rimasto?","Gli restano 300 €, e gliene servono 1.200."),
 nome("Piano di cassa","Quanto ci sarà sul conto alla fine di ogni mese.",
  [("i Fabbri a fine marzo",r"\A{-150}=\B{1.100}-\C{250}\times3-500"),("con le lettere",r"\A{S_n}=\B{S_0}-\C{D}\,n-X")],
  [("S_n","il saldo dopo n mesi, cioè quanto c'è sul conto"),("S_0","il saldo di partenza"),("D","quanto manca ogni mese: quello che esce meno quello che entra"),("n","quanti mesi sono passati"),("X","la spesa grossa: qui l'auto")],"Il numero da cercare è il saldo più basso, non l'ultimo.",
  esame=[("piano di cassa, o budget di cassa","cash budget"),("saldo","balance"),("fabbisogno: i soldi che mancano nel mese peggiore","funding need"),("liquidità: avere i soldi nel giorno in cui servono","liquidity")]),
 piana=d3("Hai 500 €. Ogni mese ne entrano 1.200 e ne escono 1.400. In quale mese vai sotto zero?",[("Nel terzo",1),("Mai: 500 € bastano","Dopo tre mesi no."),("Nel primo","Ne hai ancora.")],"Ogni mese ne mancano 200."),
 tosta=d3("Hai 800 €. Per tre mesi ne entrano 1.300 e ne escono 1.500. Il secondo mese c'è anche una spesa da 450 €. Quanto dovresti avere all'inizio, per non andare mai sotto zero?",[("1.050 €",1),("4.500 €, tre mesi di spese","Uno stipendio entra."),("850 €","Il mese peggiore viene dopo.")],
  "Nel mese peggiore il conto arriva a −250 €.","Scrivi il saldo di ogni mese. Qual è il più basso?"),
 fondo=[perche("Quanti mesi dura quello che hai da parte?",["entrate e uscite sono uguali ogni mese","una spesa grossa X da pagare lungo la strada","ogni mese esce più di quello che entra"],
   [(r"D=U-E","quanto manca ogni mese: U è quello che esce, E è quello che entra"),(r"S_n=S_0-X-n\,D","il saldo scende della spesa grossa, poi di D ogni mese"),(r"S_n\ge0","il saldo non deve andare sotto zero"),(r"n\le\dfrac{S_0-X}{D}","isoli n: sono i mesi che reggi")],
   "Con i numeri dei Fabbri.\n#manca ogni mese|1.840 − 1.590|250 €\n#tolta la spesa dell'auto|1.100 − 500|600 €\n#i mesi che reggono|600 ÷ 250|2,4\nGennaio e febbraio passano, marzo no.","Se entra quanto esce, D è zero: il saldo non scende più, e i soldi da parte durano finché non arriva una spesa grossa."),
  quandono("Quanti mesi di spese tenere da parte?","Non c'è un numero giusto per tutti. Queste sono abitudini, non leggi: più è incerto lo stipendio, più mesi servono.",
   [("In casa entrano due stipendi fissi","circa tre mesi di spese"),("Entra uno stipendio solo","circa sei mesi"),("Si guadagna a mesi alterni","da nove a dodici mesi"),("C'è un debito caro, come quello della carta a rate","prima un mese di spese, poi si chiude il debito")],
   "Conta i mesi di spese, non di stipendio. Sono le spese che dovrai pagare. E guarda anche i giorni. Se la rata parte a inizio mese e lo stipendio arriva alla fine, il conto può andare sotto zero a metà mese."),
  spiega(("Che cos'è un piano di cassa?",["il saldo di ogni mese, scritto prima","si cerca il numero più basso"]),
   ("Perché conviene muoversi presto?",["una spesa si sposta solo prima che scada","una piccola riduzione conta per più mesi"]),
   ("Quando il numero più basso non basta?",["quando un'entrata è incerta","quando i problemi vanno oltre i mesi che hai scritto"]),
   ("Hai 3.200 €. Ogni mese ne mancano 300, e devi pagare una spesa da 800 €. Quanti mesi reggi?",r"\dfrac{3.200-800}{300}","8 mesi","Prima togli la spesa, poi dividi per quello che manca ogni mese.\n#tolta la spesa|3.200 − 800|2.400 €\n#i mesi che reggi|2.400 ÷ 300|8"))],
 adesso="Se alla fine i conti tornano, un mese può essere andato sotto zero lo stesso.",scena=[['cedolino','uno stipendio solo'],['mesi','tre mesi',1]],serve="Ba1.2.2",
 vero="Prendi un foglio e scrivi i prossimi tre mesi: quanto entra, quanto esce, quanto resta. Cerchia il numero più basso.")

# ---- le consegne degli esercizi
consegna('Ba1-7-1',"Per ogni rischio tocca: te lo tieni o lo assicuri?","Hai 8.000 € da parte. Non guardare quante volte capita: guarda se il danno lo puoi pagare da solo.")
consegna('Ba1-7-2',"Calcola quanto ti rimborsa la polizza, in tre danni diversi","I primi 250 € li paghi sempre tu: è la **franchigia**. Oltre 10.000 € la compagnia non paga più: è il **massimale**. Prima si toglie la franchigia, poi si guarda il massimale.")
consegna('Ba1-7-3',"Tocca i 3 messaggi che ti dicono: è una truffa","Ti scrive la «banca», e il numero è proprio il suo. Ma il numero di chi scrive o chiama si può falsificare.")
consegna('Ba1-7-4',"Tocca la strada che sceglieresti","Hai due figli piccoli. In casa entra solo il tuo stipendio: 20.000 € l'anno. Puoi spendere 100 € al mese. Una **temporanea** è una polizza che paga solo se muori entro una data. I prezzi sono inventati.")
consegna('Ba1-7-5',"Tocca i passi nell'ordine giusto: comincia dal primo","Sul conto trovi 95 € tolti per una carta che non hai mai chiesto. Hai ragione tu, ma devi dimostrarlo.")
consegna('Ba1-7-6',"Porta i Fabbri a fine marzo senza andare mai sotto zero","Sono tre prove, una dopo l'altra. Dividi le spese, decidi che cosa spostare, poi controlli il piano.")
consegna(('Ba1-7-6', 0),"Per ogni spesa tocca: resta, si sposta o si riduce?")
consegna(('Ba1-7-6', 1),"Decidi mese per mese, e arriva a fine marzo senza andare sotto zero")
