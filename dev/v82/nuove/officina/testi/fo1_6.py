"""Fo1, capitolo 6, «Come li metto insieme?». L'orchestra.
Che cosa invecchia: il peso delle prime dieci aziende dell'indice MSCI World (nella 1, al 30 ottobre 2026), il 26% sui guadagni (nella 2, ogni gennaio).
Ottavino, Fagotto, Viola e le altre sono aziende inventate; Concerto, Quartetto, Bolero e Valzer fondi inventati. Nora ha 250 azioni Velonda a 12 €: 3.000 €, come in tutta l'app."""
from scrivi import *
MSCI=("MSCI World, scheda dell'indice al 30 ottobre 2026: 1.248 aziende, le prime dieci pesano il 26,58%","https://www.msci.com/documents/10199/cad25553-6265-4a1b-9942-cb5be891015d")
ART52=("Direttiva 2009/65/CE, articolo 52: quanto può mettere un fondo in una sola azienda (ESMA, Interactive Single Rulebook)","https://www.esma.europa.eu/publications-and-data/interactive-single-rulebook/ucits/article-52")
ART53=("Direttiva 2009/65/CE, articolo 53: il limite più alto per chi copia un indice","https://www.esma.europa.eu/publications-and-data/interactive-single-rulebook/ucits/article-53")
VENTISEI=("Agenzia delle Entrate, circolare 19/E del 27 giugno 2014: il 26% sui guadagni","https://def.finanze.it/DocTribFrontend/getContent.do?id=%7BB9F7D219-734D-4F78-A8DD-16614ECC4890%7D")
MINUS=("Banca d'Italia, quando le perdite sugli investimenti riducono le imposte","https://economiapertutti.bancaditalia.it/notizie-e-rubriche/notizie/minusvalenze-quando-le-perdite-sugli-investimenti-riducono-le-imposte/")

# ------------------------------------------------------------------ 1. la stessa azienda, due volte
ck(50*.04+50*.20,12); ck(12/4,3); ck(80*.04+20*.20,7.2); ck(3000*.06+1000*.16,340); ck(.4*.05+.6*.1,.08); ck((3000+2000*.05)/5000,.62)
VP=(.12*.4)**2+2*.6*.12*.4*.88*.16+(.88*.16)**2; ck(VP,.03024,.00001); ck(((.12*.4)**2+.6*.12*.4*.88*.16)/VP,.21,.001)
L('Fo1',6,1,
 stima("Hai un fondo che compra azioni, cioè pezzi di aziende, di tutto il mondo. Di ogni 100 € ne mette 4 in Ottavino, che fa programmi per computer. Ne aggiungi uno che compra solo tecnologia, e in Ottavino ne mette 20. Dividi i tuoi soldi a metà.","Adesso, di ogni 100 € tuoi, quanti sono in Ottavino?",0,40,1,12,1,"€",
  "12 €, contro i 4 di prima. Hai aggiunto un fondo, e dipendi tre volte tanto dalla stessa azienda.",esito="Sono"),
 guarda(barre([["Solo il fondo mondo",[[4,'a'],[96,'n',"altre aziende"]],"4 €"],["Solo il fondo tecnologia",[[20,'l',"20"],[80,'n',"altre aziende"]],"20 €"],["Metà e metà",[[2,'a'],[10,'l'],[88,'n',"altre aziende"]],"12 €"],["80 € e 20 €",[[3.2,'a'],[4,'l'],[92.8,'n',"altre aziende"]],"7,20 €"]],max=100,leg=[['a',"in Ottavino, dal fondo mondo"],['l',"in Ottavino, dal fondo tecnologia"]]),None,None),
 fai('indagine',"Hai metà dei soldi nel fondo Bolero. Le sue aziende più grandi: Fagotto 5%, Viola 4%, Arpa 3%, Cembalo 2%. Stai per comprare anche il fondo Valzer. Un'azienda può avere due tipi di azioni, con un nome un po' diverso.","Tocca le aziende di Valzer che hai già dentro Bolero","",
  indizi=dict(titolo="Fondo Valzer · le aziende più grandi",righe=[
   ["Fagotto","12%",1,"-"],["Timpano","9%",0,"-"],["Viola, azioni di classe C","8%",1,"-"],["Arpa","6%",1,"-"],["Violoncello","5%",0,"-"],["Cembalo","4%",1,"-"],["Organo","3%",0,"-"]])),
 domanda("Hai 3.000 € in un fondo dove una banca pesa il 6%, e 1.000 € in un altro dove la stessa banca pesa il 16%. Quanti dei tuoi euro sono in quella banca?",
  [("340 €",1),("440 €","-"),("880 €","-")],"-","-"),
 nome("Sovrapposizione","-",
  [("con i numeri",r"\A{12}=\B{50\times4\%}+\C{50\times20\%}"),("con le lettere",r"\A{E}=\B{V_1\,p_1}+\C{V_2\,p_2}")],
  [("E","quanti dei tuoi euro sono in quella azienda"),(r"V_1\,p_1","i soldi nel primo fondo, per il peso dell'azienda lì dentro"),(r"V_2\,p_2","lo stesso conto per il secondo fondo")],conto="Sono",
  esame=[("sovrapposizione: la parte di due fondi che sta nelle stesse aziende","overlap"),("peso: la parte dei soldi che sta in un'azienda","weight"),("prime dieci posizioni: le dieci cose in cui il fondo ha messo più soldi","top 10 holdings"),("concentrazione: tanti soldi in poche aziende","concentration")]),
 piana=d3("Metti 200 €: metà in un fondo, metà in un altro. La stessa azienda pesa il 5% nel primo e il 15% nel secondo. Quanti euro sono in lei?",[("20 €",1),("40 €","-"),("10 €","-")],"-","-"),
 tosta=d3("Nora ha 250 azioni di Velonda, un'azienda inventata che fa bici, a 12 € l'una. Per dividere i soldi compra anche 2.000 € di un fondo. Ma il 5% di quel fondo è in Velonda. Quanta parte dei suoi soldi dipende da Velonda?",
  [("Il 62%",1),("Il 60%","-"),("Il 65%","-")],"-","-"),
 fondo=[perche("Quanta parte del rischio viene da una sola azienda?",["w è il **peso** di Ottavino: la parte dei tuoi soldi che sta lì. Il resto pesa 1 meno w","\\(\\sigma_A\\) è quanto oscilla Ottavino in un anno, \\(\\sigma_R\\) quanto oscilla tutto il resto","\\(\\rho\\) è la **correlazione**: quanto si muovono insieme, da −1 a 1"],
   [(r"r_P=w\,r_A+(1-w)\,r_R","il rendimento di tutto è la media dei due, con i loro pesi"),
    (r"a=w\,\sigma_A,\quad b=(1-w)\,\sigma_R","a e b dicono quanto fa oscillare ogni pezzo, contando i soldi che ha dentro"),
    (r"\sigma_P^2=a^2+2\rho\,ab+b^2","il quadrato dell'oscillazione totale. Il pezzo in mezzo c'è perché si muovono insieme"),
    (r"c_A=\dfrac{a^2+\rho\,ab}{\sigma_P^2}","a Ottavino tocca il suo pezzo, più metà di quello in comune. È il suo **contributo al rischio**")],
   "Ottavino pesa il 12%. Mettiamo che oscilli del 40% l'anno, il resto del 16%, con una correlazione di 0,6.\n#Ottavino, a|12% × 40%|0,048\n#il resto, b|(1 − 12%) × 16%|0,1408\n#a al quadrato|0,048^2|0,0023\n#metà del pezzo in comune|0,6 × 0,048 × 0,1408|0,0041\n#tutto insieme|0,0023 + 2 × 0,0041 + 0,1408^2|0,0303\n#la parte di Ottavino|(0,0023 + 0,0041) ÷ 0,0303|21%\nHa il 12% dei soldi, e porta un quinto del rischio.",
   "Se Ottavino oscillasse come il resto, e sempre insieme al resto, il suo contributo sarebbe uguale al suo peso. Se invece va per conto suo, porta meno rischio: è il motivo per cui dividere funziona."),
  quandono("Quando contare i nomi non basta","I doppioni con lo stesso nome sono i più facili da trovare. Gli altri vanno cercati.",
   [("Vuoi un numero solo per i due fondi","Per ogni azienda in comune prendi il peso più piccolo, poi somma. Per esempio, nei due fondi una pesa il 6 e il 9%, un'altra il 5 e il 2%.\n#la sovrapposizione|6% + 2%|8%\nSe fa 100% i due fondi sono uguali. Se fa 0 non hanno niente in comune."),
    ("Una scommessa nascosta","Il fondo mondo mette il 4% in Ottavino, tu sei al 12%. È come aver detto: Ottavino andrà meglio delle altre.\n#in più del mondo|12 − 4|8 punti\nSi chiama **posizione attiva**: ce l'hai anche se non l'hai decisa."),
    ("Nomi diversi, stesso destino","Due aziende diverse possono avere lo stesso cliente, o lo stesso mestiere. Allora scendono insieme. Oltre ai nomi, somma i settori e i Paesi."),
    ("Vuoi tenerli tutti e due","Cambia le parti. Con 75 € nel fondo mondo e 25 nell'altro:\n#in Ottavino|75 × 4% + 25 × 20%|8 €\nScende da 12 a 8, e il secondo fondo lo tieni.")],
   "La legge europea mette un tetto a ogni fondo. In una sola azienda può mettere al massimo il 10% dei soldi. Se copia un indice, cioè un elenco già fatto, il 20%, e in casi particolari un po' di più. Ma il tetto vale fondo per fondo: nessuno controlla la somma dei tuoi."),
  spiega(("Che cos'è la sovrapposizione?",["la parte di due fondi che sta nelle stesse aziende","si vede confrontando gli elenchi, non i nomi dei fondi"]),
   ("Perché due fondi possono dividere meno di uno?",["il secondo può mettere più soldi in un'azienda che hai già","quello che conta è quanti euro finiscono in ogni azienda"]),
   ("Quando il secondo fondo aiuta davvero?",["quando compra aziende che il primo non ha","quando quelle aziende non scendono insieme alle altre"]),
   ("Metti il 40% dei soldi in un fondo dove un'azienda pesa il 5%, e il 60% in uno dove pesa il 10%. Quanto pesa in tutto?",r"0{,}40\times0{,}05+0{,}60\times0{,}10","8%","Un pezzo per ogni fondo, poi la somma.\n#dal primo|40% × 5%|2%\n#dal secondo|60% × 10%|6%\n#in tutto|2% + 6%|8%"))],
 adesso="Due fondi non bastano. Conto quanti euro finiscono in ogni azienda.",scena=[['mondo','qui il 4%'],['chip','e qui il 20%',1]],serve="Ba2.2.2",
 vero="Hai due fondi? Apri le due schede e cerca «prime dieci posizioni». Segna i nomi che ci sono in tutte e due. Per ognuno fai: soldi nel fondo per peso. Con 600 € e un peso del 5% sono 600 × 5% = 30 €. Poi somma i due fondi.",
 fonti=[MSCI,ART52,ART53])

# ------------------------------------------------------------------ 2. rimettere a posto con i soldi nuovi
ck(700/1400,.5); ck(200*(700-300)/700*.26,29.71); ck(.4*9800-3020,900); ck(.4*7500-1800,1200); ck(500/2200,.227,.001); ck(4200/.6-6000,1000); ck(.4*2700-930,150)
L('Fo1',6,2,
 scommetti("Hai un piano: metà in azioni, cioè pezzi di aziende, che salgono e scendono tanto. Metà in obbligazioni, cioè prestiti a Stati e aziende, che si muovono meno. Le azioni sono salite. Adesso hai 700 € in azioni e 300 in obbligazioni. E da parte hai 400 € nuovi.","Puoi tornare a metà e metà senza vendere niente?",
  ["No: devo vendere delle azioni","Sì, con 200 € di qua e 200 di là","Sì, con tutti i 400 € in obbligazioni"],2,"Sì. Con i soldi nuovi il totale fa 1.400 €. Metà sono 700, e le azioni ci sono già.",esito=""),
 guarda(fig('colonne',x=["Azioni","Obbligazioni"],s=[["","m",[700,0]],["","a",[0,300]],["","g",[0,400]]],et='€',max=900,linea=[700,"la metà di 1.400 €"],leg=[['m',"azioni"],['a',"obbligazioni"],['g',"i 400 € nuovi"]],lab="Azioni 700 euro. Obbligazioni 300 euro più 400 nuovi: 700"),None,None),
 fai('conto',"Hai 5.580 € in azioni e 3.020 in obbligazioni. Il piano dice 60% e 40%. Nei prossimi dodici mesi versi 100 € al mese, e ogni volta scegli dove. Mettiamo che i prezzi restino fermi.","Quanti dei dodici versamenti vanno in obbligazioni?","",
  titolo="Dodici versamenti da 100 €",conto=[
   scrivi("Quanto avrai in tutto, dopo i dodici versamenti?",9800,"€",r=["In tutto","9.800 €"],ok="#hai già|5.580 + 3.020|8.600 €\n#versi|12 × 100|1.200 €\n#in tutto|8.600 + 1.200|9.800 €",no="Somma azioni, obbligazioni e dodici volte 100 €."),
   scrivi("Il piano vuole il 40% in obbligazioni. Quanti euro sono?",3920,"€",r=["Obbligazioni, secondo il piano","3.920 €"],ok="Il 40% si prende sul totale nuovo, non su quello di oggi.\n#il 40%|9.800 × 40%|3.920 €",no="Prendi il 40% di 9.800."),
   scrivi("In obbligazioni hai già 3.020 €. Quanto manca?",900,"€",r=["Ne mancano","900 €"],ok="È la cifra che devi mandare lì.\n#mancano|3.920 − 3.020|900 €",no="Togli 3.020 da 3.920."),
   passo("Ogni versamento è di 100 €. Come li dividi?",[("9 in obbligazioni, 3 in azioni",1),("5 in obbligazioni, 7 in azioni","È il 40% dei versamenti, più o meno. Così le obbligazioni restano indietro.\n#in obbligazioni|3.020 + 5 × 100|3.520 €\nIl piano ne vuole 3.920."),("12 in obbligazioni, 0 in azioni","Così vai oltre.\n#in obbligazioni|3.020 + 12 × 100|4.220 €\nIl piano ne vuole 3.920.")],r=["In obbligazioni","9 versamenti su 12"])]),
 domanda("Hai 4.200 € in azioni e 1.800 in obbligazioni. Il tuo piano dice: 60% in azioni, 40% in obbligazioni. Arrivano 1.500 € nuovi. Come li dividi, per tornare al piano senza vendere?",
  [("1.200 € in obbligazioni, 300 in azioni",1),("600 € in obbligazioni, 900 in azioni","-"),("Tutti i 1.500 € in obbligazioni","-")],"-","-"),
 nome("Ribilanciare","-",
  [("con i numeri",r"\A{400}=\B{50\%\times1.400}-\C{300}"),("con le lettere",r"\A{x}=\B{w\,(V+N)}-\C{B}")],
  [("x","quanti soldi nuovi mandi dalla parte rimasta indietro"),(r"w\,(V+N)","quanto dovrebbe esserci lì: la parte decisa nel piano, per i soldi che hai più quelli nuovi"),("B","quanto c'è già")],conto="La risposta",
  esame=[("ribilanciare: riportare le parti alle proporzioni del piano","rebalancing"),("ribilanciare con i versamenti, senza vendere","cash flow rebalancing"),("quanto metti in azioni, quanto in obbligazioni e quanto in altro","asset allocation"),("banda: di quanto lasci spostare le parti prima di agire","tolerance band")],
  regole=dict(anno=2026,x=["Quando vendi azioni o quote di un fondo e ci guadagni, paghi il 26% del guadagno. Sulla parte di un fondo messa in titoli di Stato il conto si alleggerisce: per quella l'imposta è del 12,5%.",
    "Se invece vendi e perdi, la perdita può ridurre le tasse di altri guadagni, fino al quarto anno dopo. Ma non quelle sui guadagni dei fondi."],fonti=[VENTISEI,MINUS])),
 piana=d3("Vuoi stare a metà e metà. Hai 500 € in azioni e 300 in obbligazioni. Arrivano 200 € nuovi. Dove li metti?",[("200 € in obbligazioni",1),("100 € di qua e 100 di là","-"),("200 € in azioni","-")],"-","-"),
 tosta=d3("Hai 2.000 €, e solo 300 sono in obbligazioni. Il piano ne vuole il 40%. Hai 200 € nuovi, e non vuoi vendere. Che cosa fai, per avvicinarti il più possibile?",
  [("Tutti in obbligazioni: arrivo al 22,7%",1),("80 € in obbligazioni: arrivo al 40%","-"),("Niente: 200 € non cambiano nulla","-")],"-","-"),
 fondo=[perche("Quanti soldi nuovi servono per non vendere?",["S è la parte che è cresciuta troppo, B quella rimasta indietro. V è la somma","il piano vuole la parte w in B, e quindi 1 meno w in S","N sono i soldi nuovi. Mentre li versi i prezzi non cambiano"],
   [(r"B+x=w\,(V+N)","dopo il versamento, in B deve esserci la parte decisa nel piano"),
    (r"x=w\,(V+N)-B","porti B dall'altra parte: x è quanto mandi lì"),
    (r"x\le N\ \Rightarrow\ S\le(1-w)(V+N)","non puoi mandare più soldi di quelli che hai. Vuol dire che S, da sola, non deve superare la sua parte del totale nuovo"),
    (r"N\ge\dfrac{S}{1-w}-V","dividi per 1 meno w, e togli quello che hai già. È il minimo che serve")],
   "Mettiamo 4.200 € in azioni, 1.800 in obbligazioni, e un piano al 40% di obbligazioni.\n#la parte delle azioni|100% − 40%|60%\n#il totale che serve|4.200 ÷ 60%|7.000 €\n#hai già|4.200 + 1.800|6.000 €\n#il minimo di soldi nuovi|7.000 − 6.000|1.000 €\nMettiamo proprio 1.000 €, tutti in obbligazioni.\n#le obbligazioni pesano|(1.800 + 1.000) ÷ 7.000|40%",
   "Se il piano è già rispettato, il minimo è zero: ogni versamento si divide come dice il piano. Se il piano vuole pochissimo in S, il minimo diventa enorme: lì i versamenti non bastano, e si deve vendere."),
  quandono("Quando i versamenti non bastano","Il metodo funziona finché i soldi nuovi sono abbastanza, rispetto a quelli che hai già.",
   [("Hai già tanti soldi","Mettiamo 70.000 € in azioni e 30.000 in obbligazioni, metà e metà nel piano, e 400 € al mese.\n#mancano|70.000 − 30.000|40.000 €\n#mesi che servono|40.000 ÷ 400|100\nSono più di otto anni. Qui una parte si vende."),
    ("Il rischio di oggi è troppo alto per te","Se un calo ti farebbe perdere soldi che ti servono, non aspetti i prossimi versamenti. Le tasse costano meno di un rischio che non reggi."),
    ("La data o la soglia?","Alcuni controllano una volta l'anno, sempre nello stesso mese. Altri quando una parte si sposta di molto. Per esempio con un piano al 50% e una soglia di 5 punti:\n#agisci sopra|50% + 5%|55%\n#o sotto|50% − 5%|45%\nCorreggere ogni piccola oscillazione costa e serve a poco."),
    ("Aspettare a pagare le tasse vale qualcosa","Le tasse le paghi quando vendi, non spariscono. Ma intanto quei soldi restano investiti. Mettiamo 100 € di tasse rimandate, dieci anni al 4%.\n#guadagno in più, prima delle tasse|100 × (1,04^10 − 1)|48 €")],
   "Se vendi per ribilanciare, puoi cominciare da quello che è in perdita, o che ha guadagnato poco: paghi meno tasse. E se arrivano dividendi o cedole, cioè i pagamenti delle azioni e delle obbligazioni, mandali dalla parte rimasta indietro: sono soldi nuovi anche quelli."),
  spiega(("Che cosa vuol dire ribilanciare?",["riportare le parti dei tuoi investimenti alle proporzioni decise nel piano","serve a tenere fermo il rischio, non a guadagnare di più"]),
   ("Perché farlo con i soldi nuovi?",["non vendi, quindi non paghi adesso le tasse sul guadagno","paghi meno commissioni"]),
   ("Quando devi vendere lo stesso?",["quando quello che manca è molto più dei soldi nuovi","quando il rischio di oggi è troppo alto per te"]),
   ("Hai 2.400 €, e 930 sono in obbligazioni. Arrivano 300 €, e il piano vuole il 40% in obbligazioni. Quanti ne mandi lì?",r"0{,}40\times(2.400+300)-930","150 €","Il 40% si prende sul totale nuovo.\n#in tutto|2.400 + 300|2.700 €\n#in obbligazioni, secondo il piano|2.700 × 40%|1.080 €\n#ne mancano|1.080 − 930|150 €\nGli altri 150 € vanno in azioni."))],
 adesso="Prima di vendere, guardo dove mandare i soldi nuovi.",scena=[['bilancia','700 e 300'],['portafoglio','400 € nuovi',1]],serve="Ba2.3.4",
 vero="Se versi ogni mese, controlla una volta l'anno quanto pesa ogni parte. Dividi i soldi di quella parte per il totale. Con 1.300 € in azioni su 2.000, fa 1.300 ÷ 2.000 = 65%. Se il piano diceva 60, il prossimo versamento va dall'altra parte.",
 fonti=[VENTISEI,MINUS])

racconto('Fo1',6,"Stasera all'orchestra ci sono dieci violini e un solo flauto. Rally vuole più musica, e assume altri due violini. Il suono è più forte. Ma se i violini sbagliano, sbagliano quasi tutti.",
 ["trovare la stessa azienda dentro due fondi, e contare i tuoi euro","capire se un secondo fondo divide davvero i soldi","rimettere a posto le parti senza vendere e senza tasse"])
