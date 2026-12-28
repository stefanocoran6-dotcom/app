"""Pi1, capitolo 7, «Che cosa è successo ai miei soldi?». Il belvedere.
Che cosa invecchia: il 26% su guadagni e dividendi e il bollo dello 0,20% (ogni gennaio), le regole del rendiconto e del foglio dei costi, i dati di Morningstar (escono ogni anno, in estate).
Banca Nespola, Corniolo, il fondo Cinciallegra Azioni Mondo, la telefonata e tutti i prezzi sono inventati: stanno in mappe/Pi1-conti.md, documento D15.
I rendimenti del conto pesati per il tempo (7,34%) e per i soldi (11,12%) nascono dagli stessi numeri: il valore di giugno è contato al prezzo del giorno 8."""
from scrivi import *
VENTISEI=("Agenzia delle Entrate, circolare 19/E del 27 giugno 2014: il 26% su guadagni e dividendi dei fondi","https://agenziaentrate.gov.it/portale/documents/20143/298850/Circolare+n19E+del+27+giugno+2014_Cir19e+del+27+06+14.pdf/429c76f6-6236-4071-79ae-65af4aadd134")
BOLLO=("Agenzia delle Entrate, circolare 48/E del 21 dicembre 2012: il bollo sugli investimenti","https://www.dirittobancario.it/wp-content/uploads/sites/default/files/allegati/circolare_agenzia_delle_entrate_21_dicembre_2012_n._48_e.pdf")
ESTRATTO=("Regolamento delegato (UE) 2017/565, articolo 63: l'elenco di titoli e soldi, almeno ogni tre mesi","https://eur-lex.europa.eu/eli/reg_del/2017/565/2022-08-02")
COSTI=("Consob, raccomandazione 1/2020: i costi, tutti in un foglio, ogni anno","https://www.consob.it/documents/1912911/1979253/racc_20200507_01.pdf/66734fb6-a172-984b-caba-1b2d783ce2a7")
KID=("Regolamento europeo 2017/653, com'è fatto il KID","https://www.dirittobancario.it/wp-content/uploads/sites/default/files/allegati/regolamento_delegato_ue_2017-653.pdf")
NONSANNO=("Glaser e Weber, «Why inexperienced investors do not learn», Finance Research Letters, 2007 (in inglese)","https://ideas.repec.org/p/xrs/sfbmaa/07-70.html")
DIETZ=("PWL Capital, come si calcola il rendimento di un conto con i versamenti (in inglese)","https://pwlcapital.com/calculating-understanding-portfolio-returns/")
DUEMODI=("Kitces, rendimento pesato per il tempo e per i soldi (in inglese)","https://www.kitces.com/blog/twr-dwr-irr-calculations-performance-reporting-software-methodology-gips-compliance/")
DISTANZA=("Morningstar, quanto guadagna chi ha un fondo e quanto il fondo (in inglese)","https://www.morningstar.com/en-us/business/insights/research/mind-the-gap")
CAMBIARE=("Goyal e Wahal, «The Selection and Termination of Investment Management Firms by Plan Sponsors», Journal of Finance, 2008 (in inglese)","https://ideas.repec.org/a/bla/jfinan/v63y2008i4p1805-1847.html")
TROPPI=("Barber e Odean, «Trading Is Hazardous to Your Wealth», Journal of Finance, 2000 (in inglese)","https://faculty.haas.berkeley.edu/odean/Papers%20current%20versions/Individual_Investor_Performance_Final.pdf")

# ------------------------------------------------------------------ 1. +900
ck(25*39.16+73.76,1052.76); ck(45*41.63+79.41,1952.76); ck(1952.76-1052.76,900); ck(25*2.47,61.75); ck(41.63-39.16,2.47); ck(41.63-39.28,2.35); ck(20*2.35,47); ck(61.75+47-5-3.75,100); ck(25*41.80+36.56+526.84,1608.40); ck(900/1052.76,.8549,.0001); ck(100/1852.76,.0540,.0001); ck(100/1452.76,.0688,.0001); ck(100/1052.76,.0950,.0001)
ck(3150-2000-1000,150); ck(1720-2200+600,120); ck(204/(3000-450),.08,.0001)
L('Pi1',7,1,
 scommetti("Il 30 settembre il tuo conto titoli valeva 1.052,76 €. Il 31 dicembre vale 1.952,76 €: sono 900 € in più. Il 1° ottobre ci hai versato 800 €.","Quanto hai guadagnato in quei tre mesi?",
  ["900 €","800 €","100 €"],2,"Dei 900 € in più, 800 ce li hai messi tu. Il resto è il guadagno, già tolti commissione e bollo.",esito="Guadagnati"),
 guarda(barre([["30 settembre",[[1052.76,'a',"c'erano già"]],"1.052,76 €"],["31 dicembre",[[1052.76,'a',"c'erano già"],[800,'g',"versati"],[100,'m']],"1.952,76 €"],["Giugno, prima",[[1608.40,'a',"c'erano già"]],"1.608,40 €"],["Giugno, dopo",[[1108.40,'a',"ci sono ancora"],[500,'l',"presi da te"]],"1.108,40 €"]],max=1960,leg=[['a',"soldi che c'erano"],['g',"messi da te"],['m',"guadagnati: 100 €"],['l',"presi da te"]]),None,None),
 fai('secchi',"-","Metti ogni movimento nel suo secchio","-",
  secchi=["Soldi tuoi, messi o presi","Guadagni e costi"],scene=[
   ["Bonifico dalla tua banca, +700 €",0,"Erano già tuoi: hanno solo cambiato conto."],
   ["Le quote sono salite, +158 €",1,"Questi non li hai messi tu: li ha fatti il prezzo."],
   ["Tua zia ti regala dei soldi, li versi: +300 €",0,"È un bel regalo, ma non l'ha fatto l'investimento. Per il conto è un versamento."],
   ["Commissione di un ordine, −8 €",1,"Investire ti è costato 8 €: abbassa il guadagno."],
   ["Riporti dei soldi sul conto corrente",0,"Il conto titoli scende, ma quei soldi sono sull'altro tuo conto. Non li hai persi."],
   ["Arriva un dividendo",1,"È una parte dei guadagni di un'azienda, che la dà ai suoi soci: l'ha prodotta l'investimento."]]),
 domanda("Tre mesi fa il conto di un'amica valeva 2.200 €. Adesso vale 1.720 €. In mezzo ha prelevato 600 €. Com'è andata?",
  [("Ha guadagnato 120 €",1),("Ha perso 480 €","-"),("Ha perso 1.080 €","-")],"-","-"),
 nome("Versamenti e prelievi","-",
  [("con i numeri",r"\A{100}=\B{1.952{,}76}-\C{1.052{,}76}-\D{800}"),("a giugno",r"\A{0}=\B{1.108{,}40}-\C{1.608{,}40}+\D{500}"),("con le lettere",r"\A{G}=\B{V_1}-\C{V_0}-\D{F}")],
  [("G","il risultato: quanto hai guadagnato o perso nel periodo"),("V_1","quanto vale il conto alla fine"),("V_0","quanto valeva all'inizio"),("F","i versamenti meno i prelievi. Se hai preso più di quanto hai messo è un numero negativo, e toglierlo vuol dire aggiungere")],conto="Guadagnati",
  esame=[("versamenti e prelievi: i movimenti decisi da te","external cash flows, contributions and withdrawals"),("risultato del periodo","investment gain or loss"),("rendimento con i movimenti pesati per i giorni, o metodo Dietz modificato","modified Dietz return"),("rendiconto","account statement")],
  regole=dict(anno=2026,x=["La banca ti manda l'elenco di titoli e soldi almeno ogni tre mesi. Oppure lo tiene sempre visibile online, dove lo puoi salvare."],fonti=[ESTRATTO])),
 piana=d3("Un conto passa da 100 a 160 €. In mezzo hai versato 50 €. Quanto hai guadagnato?",[("10 €",1),("60 €","-"),("110 €","-")],"-"),
 tosta=d3("Un conto passa da 4.000 a 4.900 €. In quei mesi hai versato 1.200 € e ne hai prelevati 500. Com'è andata?",[("Hai guadagnato 200 €",1),("Hai perso 300 €","-"),("Hai guadagnato 900 €","-")],"-","-"),
 fondo=[perche("Che rendimento è, se i soldi arrivano a metà strada?",["V₀ è il valore all'inizio, V₁ quello alla fine","Fᵢ è un movimento: positivo se versi, negativo se prelevi","wᵢ è la parte del periodo in cui quei soldi sono rimasti sul conto: 1 se arrivano il primo giorno, 0 se arrivano l'ultimo"],
   [(r"G=V_1-V_0-\sum F_i","il guadagno in euro. Il segno \\(\\sum\\) vuol dire «sommali tutti»"),
    (r"w_i=\dfrac{D-d_i}{D}","D sono i giorni del periodo, \\(d_i\\) quelli già passati quando il movimento arriva"),
    (r"M=V_0+\sum w_i\,F_i","il **capitale medio**: quanti soldi hanno lavorato, in media. Un versamento dell'ultimo giorno non conta quasi niente"),
    (r"r=\dfrac{G}{M}","il rendimento. Si chiama **metodo Dietz modificato**: basta una calcolatrice")],
   "Mettiamo i tuoi numeri: 1.052,76 € all'inizio, 800 € versati il primo giorno del trimestre.\n#il capitale medio|1.052,76 + 1 × 800|1.852,76 €\n#il rendimento|100 ÷ 1.852,76|5,40%\n#senza contare il versamento|900 ÷ 1.052,76|85,49%\nE se per esempio gli 800 € fossero arrivati a metà, cioè con peso 0,5?\n#il capitale medio|1.052,76 + 0,5 × 800|1.452,76 €\n#il rendimento|100 ÷ 1.452,76|6,88%",
   "È un'approssimazione: va bene se i movimenti sono piccoli e il prezzo non salta. Con un versamento enorme, e un mercato che sale e scende molto, può allontanarsi dal rendimento vero."),
  quandono("È un versamento, oppure no?","Il conto cambia per tante ragioni. La domanda è sempre una: i soldi sono arrivati da fuori, o li ha prodotti l'investimento?",
   [("Ti arriva un dividendo, e resta sul conto","Non è un versamento. L'ha prodotto l'investimento, quindi è guadagno."),
    ("Lo stesso dividendo lo sposti sul conto corrente","Sono due movimenti: prima un guadagno, poi un prelievo della stessa cifra. Il conto torna com'era, ma il guadagno c'è stato."),
    ("Sposti le quote in un'altra banca","Nel primo conto sembra un prelievo, nel secondo un versamento. Non hai perso e non hai guadagnato."),
    ("Prelevi a metà del periodo","Il capitale medio scende. Mettiamo 900 € presi a metà, cioè con peso 0,5, partendo da 3.000 e finendo a 2.304.\n#il guadagno|2.304 − 3.000 + 900|204 €\n#il capitale medio|3.000 − 0,5 × 900|2.550 €\n#il rendimento|204 ÷ 2.550|8%")],
   "Sbagliare questo conto è comune, anche tra chi investe da anni. Markus Glaser e Martin Weber, nel 2007, hanno chiesto a circa duecento clienti di una banca online quanto avevano guadagnato. Poi hanno guardato i conti veri. Tra le due risposte non c'era quasi nessun legame. Chi ha più esperienza sbaglia di meno. Quanto questo errore faccia prendere scelte sbagliate dopo è ancora da capire."),
  spiega(("Che cos'è il risultato di un periodo?",["quanto è cambiato il conto, tolti versamenti e prelievi","può essere positivo anche se il conto è sceso"]),
   ("Perché un versamento non è un guadagno?",["i soldi erano già tuoi","hanno solo cambiato conto"]),
   ("Quando un numero più basso non è una perdita?",["quando hai prelevato più di quanto manca","quei soldi li hai tu"]),
   ("Un conto passa da 5.000 a 5.300 €. Hai versato 1.000 € e prelevato 400 €. Quanto hai guadagnato o perso?",r"5.300-5.000-1.000+400","−300 €","Prima i movimenti decisi da te, poi il resto.\n#versati meno prelevati|1.000 − 400|600 €\n#il risultato|5.300 − 5.000 − 600|−300 €\nIl conto è salito, e hai perso."))],
 adesso="Prima tolgo quello che ho messo io. Quello che resta è il risultato.",scena=[['salvadanaio','+900 €'],['binocolo','da dove vengono?',1]],serve="Pi1.6.2",
 fonti=[NONSANNO,DIETZ],
 vero="Prendi due saldi del tuo conto titoli, o di un salvadanaio, a tre mesi di distanza. Fai la differenza tra i due. Togli quello che hai messo tu, e aggiungi quello che hai preso: quello che resta è il guadagno. Se non hai investimenti, provalo sul conto corrente: lì il guadagno sono solo gli interessi.")

# ------------------------------------------------------------------ 2. il rendiconto
ck(2300-500+44.46+128.25+14-15-15.20-3.75,1952.76); ck(1952.76-2300,-347.24); ck(1952.76+500-2300,152.76); ck(44.46+128.25+14,186.71); ck(15+15.20+3.75,33.95); ck(33.95/186.71,.1818,.0001); ck((25*38.38+20*39.28)/45,38.78); ck(45*(41.63-38.78),128.25); ck(1873.35*.002,3.75); ck(14*.26,3.64); ck(11.56+3.64,15.2); ck(15+2.69,17.69); ck(128.25*.26,33.35)
ck(62+14-3.64-8-2.10,62.26); ck(-95+22-5.72-12-3.81,-94.53); ck(152.76/1373.15,.1112,.0001); ck(1608.4/1500*1052.76/1108.4*1952.76/1852.76-1,.0734,.0001); ck(100*357/365+1400*353/365-500*203/365+800*91/365,1373.15)
L('Pi1',7,2,
 stima("In un anno hai versato 2.300 €. A giugno ne hai ripresi 500. Il 31 dicembre il conto vale 1.952,76 €.","Quanto hai guadagnato o perso, in un anno?",-400,400,5,152.76,8,"€",
  "Hai guadagnato 152,76 €. Ai 1.952,76 € del conto aggiungi i 500 che hai preso, poi togli i 2.300 versati.",esito="Il risultato è"),
 guarda(fig('foglio',titolo="Rendiconto 2026",schermo=["Banca Nespola","1.952,76 €","al 31 dicembre"],c='a',righe=[["Versamenti","2.300,00 €"],["Prelievi","−500,00 €",'meno'],["Guadagni da vendita","44,46 €"],["Variazione dei prezzi","128,25 €"],["Dividendi","14,00 €"],["Cedole","0,00 €"],["Commissioni","−15,00 €",'meno'],["Imposte","−15,20 €",'meno'],["Bollo","−3,75 €",'meno'],["Saldo finale","1.952,76 €",'tot']]),None,None),
 fai('documento',"-","Rimetti insieme il risultato, riga dopo riga","-",
  titolo="Il rendiconto di un'amica",conto=[
   passo("Prima riga: «Versamenti 800 €». Dove va?",[("Soldi suoi",1),("Prodotti dall'investimento","Li ha messi lei: prima erano sul conto corrente."),("Andati via","Non sono spariti: sono sul conto titoli.")],r=["Soldi suoi","800 €"],ok="Li ha messi lei. Non sono un guadagno."),
   scrivi("«Variazione dei prezzi 62 €», «Dividendi 14 €». Quanti euro ha prodotto l'investimento?",76,"€",r=["Prodotti","76 €"],ok="#prodotti|62 + 14|76 €",no="Somma le due righe: vengono tutte e due dal fondo."),
   scrivi("Sul dividendo di 14 € c'è la tassa del 26%. Quanti euro sono?",3.64,"€",r=["Imposte","−3,64 €"],ok="#la tassa|14 × 26%|3,64 €",no="Moltiplica 14 per 0,26. Sui prezzi saliti non paga ancora: non ha venduto.",tol=.02),
   passo("«Bollo 2,10 €». Dove va?",[("Soldi suoi","I soldi suoi sono quelli che versa o preleva. Questo lo prende lo Stato."),("Prodotti dall'investimento","È una tassa: abbassa quello che resta."),("Andati via",1)],r=["Bollo","−2,10 €"],ok="È lo 0,20% l'anno sul valore. Si paga anche quando si perde."),
   scrivi("C'è anche «Commissioni 8 €». Quanti euro sono andati via in tutto?",13.74,"€",r=["Andati via","−13,74 €"],ok="#andati via|3,64 + 2,10 + 8|13,74 €",no="Somma tassa, bollo e commissioni.",tol=.02),
   scrivi("Quanti euro ha guadagnato, alla fine?",62.26,"€",r=["Risultato","62,26 €"],ok="#il risultato|76 − 13,74|62,26 €\n#la prova: il saldo|800 + 62,26|862,26 €",no="Da quello che ha prodotto togli quello che è andato via. Gli 800 € non c'entrano.",tol=.02)]),
 domanda("Un amico ha versato 1.000 € in un anno. Il suo rendiconto dice: variazione dei prezzi −95 €, dividendi 22 €, imposte 5,72 €, commissioni 12 €, bollo 3,81 €. Qual è il risultato?",
  [("−94,53 €",1),("−73 €","-"),("905,47 €","-")],"-","-"),
 nome("Rendiconto","-",
  [("dal saldo",r"\A{152{,}76}=\B{1.952{,}76}+\C{500}-\D{2.300}"),("dalle righe",r"\A{152{,}76}=\B{186{,}71}-\C{33{,}95}")],
  [("152{,}76","il risultato del periodo: viene uguale dalle due strade"),("1.952{,}76","quanto vale il conto alla fine"),("500","i prelievi: li hai tu, quindi si aggiungono"),("2.300","i versamenti"),("186{,}71","quello che gli investimenti hanno prodotto"),("33{,}95","commissioni, imposte e bollo")],conto="Il risultato è",
  fig=fig('cascata',tit="Che cosa ha mosso il conto",r=[["Versati da te",2300,'a'],["Ripresi da te",-500,'a'],["Prodotti",186.71,'m'],["Andati via",-33.95,'c'],["Saldo finale",'tot','a']],u='e2'),
  esame=[("rendimento pesato per il tempo: giudica l'investimento","time-weighted return, TWR"),("rendimento pesato per i soldi: racconta quello che è successo a te","money-weighted return, MWR"),("tasso interno di rendimento","internal rate of return, IRR"),("cedola e dividendo","coupon, dividend")],
  regole=dict(anno=2026,x=["Una volta l'anno chi ti offre investimenti ti manda un foglio con tutti i costi, in euro e in percentuale. Dentro ci sono anche quelli del fondo.","Sui dividendi di un ETF di azioni si paga il 26%, come sui guadagni. Il bollo è lo 0,20% l'anno sul valore, anche in perdita."],fonti=[COSTI,VENTISEI,BOLLO])),
 piana=d3("Hai versato 300 € e ne hai ripresi 100. Adesso il conto vale 230 €. Com'è andata?",[("Hai guadagnato 30 €",1),("Hai perso 70 €","-"),("Hai guadagnato 130 €","-")],"-"),
 tosta=d3("Hai 40 quote. In un anno il prezzo scende da 50 a 49,20 €. Il fondo paga un dividendo di 1 € a quota, tassato al 26%. Commissioni e bollo lasciali fuori. Com'è andata?",[("Hai perso 2,40 €",1),("Hai perso 32 €","-"),("Hai guadagnato 8 €","-")],"-","-"),
 fondo=[perche("Lo stesso anno, due rendimenti: 7,34% e 11,12%",["il conto riceve versamenti e prelievi durante l'anno","i **pezzi** sono i periodi tra un movimento e l'altro","per ogni pezzo serve il valore del conto subito prima e subito dopo il movimento"],
   [(r"1+r_k=\dfrac{V_k^{\text{prima}}}{V_{k-1}^{\text{dopo}}}","il rendimento del pezzo numero k. Parte dal valore dopo l'ultimo movimento, arriva a quello prima del successivo. Così i versamenti non entrano mai"),
    (r"1+r_T=(1+r_1)(1+r_2)\cdots(1+r_n)","moltiplichi i pezzi. È il **rendimento pesato per il tempo**: ogni pezzo conta per quanto è cresciuto. Quanti soldi c'erano dentro non conta"),
    (r"r_M=\dfrac{G}{\sum F_i\,w_i}","il guadagno diviso i soldi che c'erano in media: \\(F_i\\) sono i movimenti, \\(w_i\\) la parte d'anno in cui sono rimasti. È il **rendimento pesato per i soldi**, con il metodo Dietz modificato"),
    (r"\sum F_i\,(1+R)^{w_i}=V_n","la versione esatta: R è il tasso che fa crescere ogni versamento fino al valore finale. È il **tasso interno di rendimento**. Non ha una formula: si trova provando"),
    (r"r_M-r_T","la differenza viene da **quando**, e quanto, hai messo e tolto. Positiva se ne avevi di più nei mesi buoni")],
   "Mettiamo 1.500 € versati a gennaio. Mettiamo che il conto valesse 1.608,40 € prima del prelievo di giugno e 1.108,40 dopo. Mettiamo che valesse 1.052,76 € prima del versamento di ottobre e 1.852,76 dopo.\n#fino a giugno|1.608,40 ÷ 1.500 − 1|7,23%\n#da giugno a settembre|1.052,76 ÷ 1.108,40 − 1|−5,02%\n#da ottobre a dicembre|1.952,76 ÷ 1.852,76 − 1|5,40%\n#i primi due pezzi|1.608,40 ÷ 1.500 × 1.052,76 ÷ 1.108,40|1,0184\n#pesato per il tempo|1,0184 × 1.952,76 ÷ 1.852,76 − 1|7,34%\nAdesso per i soldi: conta i giorni che restano nell'anno. Mettiamo 357 giorni per i primi 100 €, 353 per gli altri 1.400, 203 per il prelievo di 500 e 91 per gli 800 di ottobre.\n#prova di gennaio, 100 €|100 × 357 ÷ 365|97,81 €\n#il resto di gennaio|1.400 × 353 ÷ 365|1.353,97 €\n#il prelievo|−500 × 203 ÷ 365|−278,08 €\n#il versamento di ottobre|800 × 91 ÷ 365|199,45 €\n#+in media c'erano|somma|1.373,15 €\n#pesato per i soldi|152,76 ÷ 1.373,15|11,12%\nIl secondo è più alto: nei mesi in discesa avevi meno soldi, in quelli in salita di più. Il tasso interno, per esempio, qui viene 11,16%.",
   "Se fai un versamento solo, all'inizio, e non tocchi più niente, i due rendimenti sono uguali. Qui il valore di giugno è contato al prezzo del giorno della vendita, tre giorni prima del prelievo."),
  quandono("Quale rendimento guardare","Nessuno dei due è quello giusto sempre. Dipende dalla domanda.",
   [("Il fondo è stato bravo?","Quello pesato per il tempo: chi lo gestisce non decide quando versi tu. È quello che trovi nelle schede dei fondi."),
    ("E a me com'è andata?","Quello pesato per i soldi: dentro ci sono anche le tue scelte sui giorni."),
    ("Quanto è salita la quota?","È un terzo numero, senza i tuoi costi. Mettiamo da 38,38 a 41,63 €, con 0,56 € di dividendo.\n#la quota|41,63 ÷ 38,38 − 1|8,47%\n#con il dividendo|(41,63 + 0,56) ÷ 38,38 − 1|9,93%"),
    ("L'app dà una percentuale sola","Cerca la parola «ponderato», «time-weighted» o «money-weighted». Se non c'è, chiedi: due app con conti diversi non si confrontano.")],
   "I due numeri possono allontanarsi per anni. Morningstar, nel 2026, ha guardato i fondi americani nei dieci anni fino al 2025. I fondi, per esempio, avevano reso il 9,9% l'anno, i soldi di chi c'era dentro l'8,7%. Non tutta la distanza è un errore: chi versa ogni mese ha pochi soldi all'inizio, e basta questo a separare i due numeri. Quanto pesino le scelte sbagliate, e quanto solo il calendario, è ancora discusso."),
  spiega(("Che cosa c'è in un rendiconto?",["versamenti e prelievi, guadagni, dividendi e cedole","commissioni, imposte e bollo, poi il saldo finale"]),
   ("Perché i prelievi si aggiungono?",["quei soldi li hai tu","non sono spariti: erano già usciti dal conto"]),
   ("Quando la riga delle cedole non è zero?",["quando hai obbligazioni, o un fondo di obbligazioni che le paga","le azioni pagano dividendi"]),
   ("Metti 1.000 €, diventano 1.100. Ne aggiungi 1.100, poi tutto scende del 5%. Quanto è il rendimento pesato per il tempo, e quanti euro hai guadagnato?",r"1{,}10\times0{,}95-1","4,5%, ma hai perso 10 €","Per esempio, +10% vuol dire per 1,10, e −5% per 0,95. Moltiplichi i pezzi, poi conti i soldi.\n#pesato per il tempo|1,10 × 0,95 − 1|4,5%\n#il conto, alla fine|(1.100 + 1.100) × 0,95|2.090 €\n#in euro|2.090 − 1.000 − 1.100|−10 €\nAvevi più soldi proprio nel pezzo in discesa."))],
 adesso="Il saldo da solo non basta. Conta quanto ho messo e quanto ho preso.",scena=[['raccoglitori','un anno intero'],['lente','ho perso?',1]],serve="Pi1.7.1",
 fonti=[DUEMODI,DISTANZA],
 vero="Cerca l'ultimo rendiconto, nell'app o tra le lettere della banca. Segna con tre colori: i soldi tuoi, quelli prodotti, quelli andati via. Poi rifai il risultato in due modi, dal saldo e dalle righe. Se non hai investimenti, fallo con l'estratto del conto corrente.")

# ------------------------------------------------------------------ 3. cambiare fondo
ck(500/1500,.3333,.0001); ck(1500/2,750); ck(1952.76/2,976.38); ck(500/200,2.5); ck(12*1.5-3*5,3); ck(11.56+5+5,21.56); ck(12*1.5,18); ck(1873.35-33.35-5,1835); ck(1835*.02,36.70); ck(33.35+5+36.70,75.05); ck(1835-36.70,1798.30); ck(1798.30*.0158,28.41); ck(5000-156-5,4839); ck(4839*.01,48.39); ck(156+5+48.39,209.39); ck(1195*.03,35.85); ck(4000-5,3995); ck(3995*.01+5,44.95); ck(75.05+28.41,103.46)
_f=1873.35*1.05**5*.74+.26*1745.10; ck(_f,2223.01); _G=((_f/1798.30)-.26)/.74; ck(_G,1.3192,.0001); ck(_G**.2-1,.0570,.0001); ck(75.05/1873.35,.0401,.0001)
L('Pi1',7,3,
 stima("Le tue quote valgono 1.873,35 €, con 128,25 € di guadagno. Al telefono ti propongono un altro fondo: l'anno scorso ha fatto +12%. Per entrare chiede il 2%. Vendere ti costa 5 €, più il 26% di tassa sul guadagno.","Se cambi, di quanto sei sotto il primo giorno?",0,200,5,75.05,8,"€",
  "75,05 €: 33,35 di tassa, 5 di commissione e 36,70 per entrare. Tutto prima che il fondo nuovo si muova.",esito="Sei sotto di"),
 guarda(fig('cascata',r=[["Tassa sul guadagno",33.35,'c'],["Commissione",5,'l'],["Per entrare, il 2%",36.70,'g'],["Il primo giorno",'tot','a'],["Costi in più, un anno",28.41,'c'],["Dopo un anno",'tot','a']],u='e2'),None,None),
 fai('trattativa',"-","Chiudi la chiamata sapendo quattro cose, senza dire sì","-",ob="quattro risposte, nessun sì",
  tratta=dict(chi="La voce al telefono",metro=dict(nome="Cose che sai",da=0,u="n0"),ok="m>=4",no="Ti manca qualche risposta. Le quattro cose da avere sono il codice, il documento dei costi, il conto in euro e il tempo per leggerli. Un sì al telefono le chiude tutte.",giri=[
   dict(dice="Buongiorno! L'anno scorso questo fondo ha fatto +12%. È molto richiesto. Vuole entrare anche lei?",opz=[
     ["Il 12%? Mi interessa, mi racconti.",0,"Volentieri, è un fondo bellissimo! Come si chiama? Ah già, non gliel'ho detto."],
     ["Mi dà il codice, e mi manda il KID?",2,"Certo. Le detto i 12 caratteri, e le mando il documento: tre pagine con rischio, costi e durata."],
     ["E quest'anno quanto farà?",0,"Chi può dirlo? Ma guardi l'anno scorso, che numeri!"]]),
   dict(dice="I costi? Piccoli: l'1% per entrare, e poi quelli normali.",opz=[
     ["L'1% è poco.",0,"Appunto! Ah, poi c'è la tassa per uscire dall'altro fondo. Di quella parliamo dopo."],
     ["Quanto paga chi ha 1.000 €?",0,"10 € per entrare. Lei però ha altri numeri."],
     ["In euro, con i miei 5.000 €? Compresa la tassa di uscita.",1,"Vediamo: 156 € di tassa sui 600 di guadagno, 5 di commissione e 48,39 per entrare. Sono 209,39 €."]]),
   dict(dice="L'offerta si chiude oggi. Se mi dice sì adesso, faccio tutto io.",opz=[
     ["Sì, così non ci penso più.","0","Fatto! Il codice, il KID e i costi li leggerà con calma, dopo."],
     ["Leggo con calma, e poi richiamo io.",1,"Come vuole. Un fondo che va bene per dieci anni va bene anche domani."],
     ["Mi lascia dieci minuti?",0,"Dieci minuti, d'accordo. Anche se, per tre pagine e un conto, sono pochi."]])])),
 domanda("Un fondo di un'amica vale 1.200 €, ed è in perdita. Le propongono di cambiarlo. Vendere costa 5 €, entrare nel nuovo il 3%. Quanto le costa il primo giorno?",
  [("40,85 €",1),("36 €","-"),("5 €","-")],"-","-"),
 nome("Costo per cambiare fondo","-",
  [("con i numeri",r"\A{75{,}05}=\B{33{,}35}+\C{5}+\D{36{,}70}"),("con le lettere",r"\A{C}=\B{t\,G}+\C{c}+\D{e\,(V-tG-c)}")],
  [("C","quanto ti costa cambiare, il primo giorno"),("t","la tassa sul guadagno, 26%"),("G","il guadagno che hai adesso. Se è una perdita, vale zero"),("c","la commissione per vendere"),("e","la commissione d'ingresso del fondo nuovo, 2%"),("V","quanto valgono le tue quote")],conto="Sei sotto di",
  fig=fig('tempo',tappe=[["1 · I soldi","Non mi servono per almeno 5 anni. Se ne perdo metà, sono … €, e li reggo.",'g'],["2 · A chi li do","È nel registro ufficiale. Il sito e l'IBAN li ho presi da lì o dal contratto.",'g'],["3 · Che cosa compro","I 12 caratteri sono quelli del KID che ho letto. Moneta e Borsa sono quelle che volevo.",'g'],["4 · L'ordine, sette righe","Compra o vendi · nome e codice · Borsa e moneta · quante quote · prezzo massimo · fino a quando · totale con la commissione.",'g'],["5 · Dopo","Quante ne ha comprate davvero? La conferma è uguale all'ordine?",'a'],["6 · Prima di vendere","Perché vendo? Quanto mi resta in tasca, tolte tasse e commissione?",'c'],["7 · Una volta l'anno","Quanto ho versato io, quanto vale, quanto è costato.",'m']]),
  esame=[("costo per passare da un prodotto a un altro","switching cost"),("commissione d'ingresso: si paga una volta sola","entry charge, front-end load"),("inseguire i rendimenti: comprare quello che è già salito","return chasing, performance chasing"),("vendere e ricomprare spesso","turnover, churning")],
  regole=dict(anno=2026,x=["Di regola il KID te lo devono dare prima che tu compri. Dentro ci sono i costi per entrare, per uscire e per ogni anno.","La tassa sul guadagno di un ETF si paga il giorno in cui vendi. Se il conto è in Italia la trattiene la banca, qualunque regime fiscale tu abbia scelto. Se passi a un altro fondo vendendo il primo, la paghi quel giorno."],fonti=[KID,VENTISEI])),
 piana=d3("Il tuo fondo vale 1.000 €, con 100 € di guadagno. Vendere costa 2 €, più il 26% sul guadagno. Entrare nel nuovo è gratis. Quanto ti costa cambiare?",[("28 €",1),("2 €","-"),("262 €","-")],"-"),
 tosta=d3("Il tuo fondo è in perdita, vale 4.000 € e costa lo 0,30% l'anno. Te ne propongono uno che costa l'1,30%, senza ingresso. Vendere costa 5 €. Se i prezzi stanno fermi, quanto paghi in più nel primo anno?",[("Circa 45 €",1),("5 €","-"),("Circa 52 €","-")],"-","-"),
 fondo=[perche("Quanto deve rendere in più il fondo nuovo, per pareggiare?",["V è quanto valgono le quote, K quanto le hai pagate, C quanto costa cambiare il primo giorno","r è il rendimento all'anno di quello che hai, g quello del nuovo, tutti e due dopo i costi del fondo","t è la tassa. Dopo n anni vendi in ogni caso: così il confronto è alla pari. La commissione di quel giorno è uguale nei due casi, e resta fuori"],
   [(r"T=V(1+r)^n\,(1-t)+t\,K","se tieni: il valore cresce, e alla fine paghi la tassa su quello che supera K"),
    (r"S=(V-C)\,\big[(1+g)^n\,(1-t)+t\big]","se cambi: riparti da meno. Il tuo nuovo prezzo di carico è V meno C, perché la tassa vecchia l'hai già pagata"),
    (r"(1+g)^n=\dfrac{\dfrac{T}{V-C}-t}{1-t}","metti S uguale a T e lascia g da solo. È il **rendimento di pareggio**"),
    (r"x=(g-r)+(k_1-k_0)","quanto deve essere più bravo chi gestisce il fondo nuovo, prima dei costi: il pareggio, più la differenza tra i due costi annui, k₁ e k₀")],
   "Mettiamo 5 anni, un rendimento del 5% l'anno, che è solo un'ipotesi, e quote pagate 1.745,10 € in tutto.\n#riparti da|1.873,35 − 75,05|1.798,30 €\n#se tieni|1.873,35 × 1,05^5 × (1 − 26%) + 26% × 1.745,10|2.223,01 €\n#il nuovo deve crescere di|(2.223,01 ÷ 1.798,30 − 26%) ÷ (1 − 26%)|1,3192 volte\n#cioè, ogni anno|1,3192^(1 ÷ 5) − 1|5,7%\n#la differenza dei costi|1,80% − 0,22%|1,58%\n#deve fare meglio di|5,7% − 5% + 1,58%|2,28%\nPiù di due punti, ogni anno, per cinque anni. Solo per pareggiare.",
   "Con più anni l'ingresso pesa meno, ma i costi annui restano. Se sei in perdita la tassa è zero. E la tassa pagata oggi non è tutta persa: alla fine ne paghi di meno."),
  quandono("Quando cambiare può avere senso","Il costo da solo non dice mai di no. Dice quanto deve valere il motivo.",
   [("Il fondo nuovo costa meno","Il risparmio arriva ogni anno, il costo una volta. Mettiamo lo 0,50% in meno, senza ingresso, su 1.835 €.\n#risparmi ogni anno|1.835 × 0,50%|9,18 €\n#per uscire|33,35 + 5|38,35 €\n#vai in pari dopo|38,35 ÷ 9,18|4,2 anni"),
    ("Sei in perdita","La tassa non c'è, e cambiare costa meno. Resta da chiedersi se il nuovo è quello che vuoi."),
    ("È cambiato il tuo piano","Se i soldi ti servono prima, il rischio di prima può essere troppo. Il motivo sei tu, non il rendimento dell'anno scorso."),
    ("Il fondo l'anno scorso ha fatto +12%","È già successo, e a chi c'era. Tu compreresti il prezzo di adesso.")],
   "Chi cambia dopo aver visto un buon risultato di solito non lo ritrova. Amit Goyal e Sunil Wahal, nel 2008, hanno guardato 3.400 grandi investitori americani, per esempio fondi pensione, tra il 1994 e il 2003. Sceglievano gestori che erano andati molto bene, e dopo la scelta il vantaggio in media spariva. Brad Barber e Terrance Odean, nel 2000, hanno guardato le famiglie. Quelle che cambiavano di più, per esempio, avevano reso l'11,4% l'anno, il mercato il 17,9%. Se qualche gestore sia bravo davvero, e si possa riconoscere prima, è una discussione aperta."),
  spiega(("Che cosa paghi quando cambi fondo?",["la tassa sul guadagno e la commissione per uscire","l'ingresso nel nuovo, e poi i suoi costi ogni anno"]),
   ("Perché il +12% dell'anno scorso non basta?",["l'ha preso chi c'era già","non dice niente di sicuro sull'anno prossimo"]),
   ("Quando cambiare può avere senso?",["quando il nuovo costa meno, e hai tanti anni davanti","quando sono cambiati i tuoi piani"]),
   ("Un fondo vale 3.000 €, con 500 € di guadagno. Vendere costa 10 €, la tassa è il 26% del guadagno, l'ingresso nel nuovo l'1%. Quanto costa cambiare?",r"0{,}26\times500+10+0{,}01\,(3.000-130-10)","168,60 €","Prima l'uscita, poi l'ingresso su quello che resta.\n#la tassa|500 × 26%|130 €\n#resta|3.000 − 130 − 10|2.860 €\n#l'ingresso|2.860 × 1%|28,60 €\n#in tutto|130 + 10 + 28,60|168,60 €"))],
 adesso="Prima il codice, il KID, i costi in euro e il tempo. Poi, forse, il sì.",scena=[['telefonoFisso','+12%!'],['trappola','quanto costa?',1]],serve="Pi1.7.2",
 fonti=[CAMBIARE,TROPPI],
 vero="Apri le note del telefono, dove tieni la lista da guardare prima di comprare, e aggiungi l'ultima riga: «**Una volta l'anno.** Quanto ho versato io, quanto vale, quanto è costato.» Poi scrivi le quattro cose da chiedere a chi ti propone un cambio: codice, KID, costi in euro, tempo.")

consegna('Pi1-7-1',"Metti ogni movimento nel suo secchio","Le prime quattro righe sono di un conto passato da 2.000 a 3.150 €. Le ultime due vengono da un altro conto. Per ogni riga chiediti: questi soldi li ha messi o presi una persona, oppure li ha fatti l'investimento?")
consegna('Pi1-7-2',"Rimetti insieme il risultato, riga dopo riga","Un'amica ha versato 800 € a gennaio e non ha mai prelevato. Il suo rendiconto ha cinque righe. Dalle il risultato dell'anno.")
consegna('Pi1-7-3',"Chiudi la chiamata sapendo quattro cose, senza dire sì","Hai un fondo che vale 5.000 €, con 600 di guadagno. Suona il telefono. Chi parla può essere onestissimo: ti servono comunque codice, KID, costi in euro e tempo.",ob="quattro risposte, nessun sì")
racconto('Pi1',7,"Dal belvedere Rally guarda un anno intero, con il binocolo: quanto è salito, quanto è costato, da dove è partito. Poi squilla un telefono. La storia, i nomi e i prezzi sono inventati.",
 ["separare i soldi che hai messo tu da quelli guadagnati","rifare il risultato di un anno, leggendo un rendiconto riga per riga","contare quanto costa cambiare fondo, prima di rispondere a chi te lo propone"])
