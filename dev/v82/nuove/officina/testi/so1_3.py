"""So1, capitolo 3, «Com'è finito nel carrello?». La via delle vetrine: Rally è cassiere, e ci casca per primo.
Che cosa invecchia: nella 1 le regole sugli sconti e sui 14 giorni (Codice del consumo); nella 2 la spesa media delle famiglie e la soglia di povertà (ISTAT, ogni ottobre); nella 3 il dato sulle vacanze (Eurostat, ogni anno) e le regole AGCOM; nella 4 il cibo buttato (Eurostat, ogni settembre).
Stipendi, prezzi e spese sono inventati, con numeri tondi: lo dicono i testi («mettiamo»)."""
from scrivi import *
TRUCCHI=("Commissione europea, controllo su 399 negozi online, 30 gennaio 2023 (in inglese)","https://ec.europa.eu/commission/presscorner/api/files/document/print/en/ip_23_418/IP_23_418_EN.pdf")
SCONTI=("Ministero delle Imprese, domande e risposte sugli annunci di sconto","https://www.mimit.gov.it/it/assistenza/domande-frequenti/annunci-di-riduzione-di-prezzo-domande-frequenti-faq")
CURIA=("Corte di giustizia dell'Unione europea, causa C-330/23, 26 settembre 2024: anche la percentuale parte dal prezzo più basso dei 30 giorni","https://curia.europa.eu/jcms/upload/docs/application/pdf/2024-09/cp240152en.pdf")
RECESSO=("Ministero delle Imprese, domande e risposte sul diritto di recesso","https://www.mimit.gov.it/it/assistenza/domande-frequenti/diritto-di-recesso-domande-frequenti-faq")
PULSANTE=("Provincia di Trento, le nuove norme europee sugli acquisti online, 2026","https://www.provincia.tn.it/News/Notizie/Notizie-di-altri-enti/Nuove-norme-UE-sugli-acquisti-online")
THALER=("Thaler, «Mental Accounting and Consumer Choice», Marketing Science, 1985 (in inglese)","https://econpapers.repec.org/RePEc:inm:ormksc:v:4:y:1985:i:3:p:199-214")
MANY=("Klein e altri, «Many Labs», Social Psychology, 2014 (in inglese)","https://www.doi.org/10.1027/1864-9335/A000178")
CARTA=("Studio che riunisce 71 ricerche su carta e contanti, Journal of Retailing, 2024 (in inglese)","https://opus.lib.uts.edu.au/handle/10453/187919")
SPESE=("ISTAT, «Spese per consumi delle famiglie», anno 2025, 8 ottobre 2026","https://www.istat.it/comunicato-stampa/spese-per-consumi-delle-famiglie-anno-2025/")
POVERTA=("ISTAT, «La povertà in Italia», anno 2025, 15 ottobre 2026","https://www.istat.it/comunicato-stampa/la-poverta-in-italia-anno-2025/")
STONE=("Fondazione Nobel, premio per l'economia 2015: pagine sullo studio della spesa, da Stone in poi (in inglese)","https://nobelprize.org/uploads/2018/06/advanced-economicsciences2015-1.pdf")
VACANZE=("ISTAT, Rapporto annuale 2026, capitolo 2","https://www.istat.it/wp-content/uploads/2026/05/Capitolo-2.pdf")
VACANZE2=("Orizzonte Scuola, dati Eurostat 2025: il 35,7% non può permettersi una settimana di ferie","https://www.orizzontescuola.it/vacanze-estive-in-italia-il-357-delle-persone-non-puo-permettersi-una-settimana-di-ferie-leuropa-si-attesta-al-275/")
AGCOM=("AGCOM, linee guida per gli influencer, delibera 197/25 del 23 luglio 2025","https://www.agcom.it/sites/default/files/media/allegato/2025/197_25_cons_allegato%20A_linee%20guida.pdf")
ICPEN=("Rete internazionale dei controlli sui consumi (ICPEN), 14 febbraio 2024 (in inglese)","https://icpen.org/news/1350")
FELD=("Feld, «Why Your Friends Have More Friends Than You Do», American Journal of Sociology, 1991 (in inglese)","https://pdodds.w3.uvm.edu/teaching/courses/2009-08UVM-300/docs/others/everything/feld1991a.pdf")
VICINI=("Agarwal, Mikhed e Scholnick, «Peers' Income and Financial Distress», Review of Financial Studies, 2020 (in inglese)","https://www.philadelphiafed.org/consumer-finance/consumer-credit/peers-income-and-financial-distress-evidence-from-lottery-winners-and-neighboring-bankruptcies")
CIBO=("Eurostat, stime sul cibo buttato, anno 2024 (in inglese)","https://ec.europa.eu/eurostat/statistics-explained/index.php/Food_waste_and_food_waste_prevention_-_estimates")
DATE=("EFSA, le date sulle etichette del cibo","https://efsa.europa.eu/it/safe2eat/food-date-labelling")
SVEZIA=("Gravert e Mormann, Scientific Reports, 2025: otto supermercati in Svezia (in inglese)","https://pmc.ncbi.nlm.nih.gov/articles/PMC12102269/")
OLANDA=("van Lin e altri, Journal of Consumer Research, 2023: famiglie olandesi (in inglese)","https://vu.nl/en/news/2023/price-promotions-don-t-necessarily-lead-to-more-food-waste")
ABBONA=("Einav, Klopack e Mahoney, «Selling Subscriptions», American Economic Review, 2025 (in inglese)","https://www.aeaweb.org/doi/10.1257/aer.20231612")

racconto('So1',3,"Nella via delle vetrine tutto è in offerta, e gli orologi corrono all'indietro. Rally sta alla cassa, e il primo carrello pieno è il suo. Un'ora fa non cercava niente.",
 ["capire quando uno sconto è davvero un risparmio", "separare, in una spesa, quello che serve da quello che scegli", "riconoscere chi è pagato per mostrarti una cosa"])

ck(500-60,440); ck(60/9,6.67); ck(6/9*60,40); ck((75-60)/75,.2); ck(60+20+32+10,122); ck(60+30+48+30,168)
ck(80+45+30,155); ck(56+27+18,101); ck(155-101,54); ck(101/10,10.1); ck(80-56,24); ck(27+18,45); ck(48/8,6); ck(54/9,6); ck(140/8,17.5)
ck((45-60)+(120-60),45); ck((45-60)+(75-60),0); ck(1440/160,9); ck(1440/180,8); ck(60/8,7.5)
L('So1',3,1,
 scommetti("Sono le undici di sera, e online trovi una giacca. C'è scritto 120 € con una riga sopra, e sotto 60 €. Un orologio dice: «mancano 12 minuti». Un'ora fa non cercavi niente. La compri. Sul conto avevi 500 €.","Che cosa è successo al tuo conto?",
  ["Ho risparmiato: 60 € in più","È sceso: 60 € in meno","Niente: spesa e sconto sono pari"],1,"60 € in meno: erano 500, adesso sono 440. I 120 € scritti sul cartello non sono mai passati di lì.",esito="Sul conto"),
 guarda(fig('foglio',titolo="Il tuo conto",schermo=["Lista movimenti, ore 23:04","440 €","quello che hai adesso"],c='a',righe=[["Alle 22 avevi","500 €"],["Giacca","−60 €",'meno'],["Adesso hai","440 €",'tot'],["Prezzo sbarrato, 120 €","qui non c'è"],["Ore di lavoro, a 9 € l'una","6 ore e 40"]]),None,None),
 fai('scelta',"Nel carrello ci sono tre cose, 101 € in tutto. Le scarpe costano 56 € invece di 80, e le cerchi da una settimana. La lampada costa 27 € invece di 45, il cuscino 18 € invece di 30: li hai visti stasera. L'orologio dice: mancano 4 minuti.","Scegli come chiudere la serata, poi difendi la scelta","-",scelte=dict(opz=[
    ["Compro tutto","Escono 101 €","Per le scarpe avevi già un motivo. Lampada e cuscino li hai decisi stasera.\n#spesi per cose nuove|27 + 18|45 €\nSe ti piacciono e i soldi ci sono, va bene. Ma quei 45 € sono spesi, non risparmiati.",1],
    ["Compro solo le scarpe","Escono 56 €","Le cercavi già, e le avresti pagate 80 €. Quindi qui il risparmio è vero.\n#risparmiati davvero|80 − 56|24 €",1],
    ["Lascio tutto e riguardo domani","Oggi escono 0 €","Se domani le scarpe tornano a prezzo pieno, le paghi di più.\n#il rischio|80 − 56|24 €\nIn cambio hai una notte per capire se lampada e cuscino ti mancano.",1]],
   difendi=d3("Un'amica guarda il carrello: «Se compri tutto, risparmi 54 €». Quando avrebbe ragione?",[("Se ieri le volevo tutte, anche a prezzo pieno",1),("Sempre: c'è scritto sullo scontrino","Lo scontrino confronta due cartelli, non quello che avresti fatto tu. Lampada e cuscino ieri non li volevi: senza sconto avresti speso zero."),("Mai: gli sconti sono tutti finti","Quello sulle scarpe può essere vero. Le cercavi, e le avresti pagate 80 €.\n#risparmiati|80 − 56|24 €")],"Il risparmio si misura su quello che avresti speso davvero.\n#a prezzo pieno|80 + 45 + 30|155 €\n#lo sconto|155 − 101|54 €\nSe ieri volevi solo le scarpe, ne risparmi 24. Lampada e cuscino senza offerta non li compravi."))),
 domanda("Un paio di cuffie costa 48 €. Sopra c'è scritto 96 €, sbarrato. Ieri non le cercavi. In tasca ti restano 8 € per ogni ora di lavoro. Se le compri, che cosa succede?",
  [("Escono 48 €, cioè 6 ore di lavoro",1),("Risparmio 48 €, cioè 6 ore di lavoro","-"),("Escono 96 €, cioè 12 ore di lavoro","-")],"-","-"),
 nome("Acquisto d'impulso","-",
  [("la giacca, in ore",r"\A{6{,}67}=\dfrac{\B{60}}{\C{9}}"),("con le lettere",r"\A{h}=\dfrac{\B{P}}{\C{w}}")],
  [("h","le ore di lavoro che costa una cosa"),("P","il prezzo che paghi, non quello sbarrato"),("w","quanto ti resta in tasca per un'ora di lavoro")],conto="Sul conto",
  esame=[("acquisto d'impulso","impulse buying"),("prezzo di riferimento: quello con cui confronti il prezzo che paghi","reference price"),("effetto ancora: il primo numero letto sposta il giudizio","anchoring effect"),("diritto di recesso, o di ripensamento","right of withdrawal")],
  regole=dict(anno=2026,x=["Quando un negozio annuncia uno sconto, deve partire dal **prezzo più basso degli ultimi 30 giorni**. Anche la percentuale si conta da lì. Restano fuori, tra gli altri, i cibi che scadono in fretta e i prodotti appena usciti.","Se compri a distanza, per esempio online, di regola hai **14 giorni** dalla consegna per annullare senza dire perché. I soldi tornano entro 14 giorni da quando lo comunichi.","In negozio questo diritto non c'è: decide il venditore."],fonti=[SCONTI,CURIA,RECESSO])),
 piana=d3("Uno skateboard costa 54 €, invece di 90. In tasca ti restano 9 € per ogni ora di lavoro. Quante ore di lavoro ti costa?",[("6 ore",1),("4 ore","-"),("10 ore","-")],"-"),
 tosta=d3("Cerchi da mesi una macchina per il caffè, e l'avresti pagata 200 €. Oggi la trovi a 140. In tasca ti restano 8 € per ogni ora di lavoro. Quanto hai risparmiato, e quanto lavoro ti costa?",
  [("60 €, e costa 17 ore e mezza",1),("Niente, e costa 17 ore e mezza","-"),("60 €, e costa 7 ore e mezza","-")],"-","-"),
 fondo=[perche("Perché l'affare piace, anche se la cosa non serve?",["compri una cosa sola","tutto si misura in euro: anche il piacere","è la forma più semplice di un'idea di Richard Thaler, del 1985"],
   [(r"A=V-P","quanto ci guadagni ad avere la cosa. V è quanto varrebbe per te, cioè il massimo che pagheresti. P è il prezzo"),(r"T=R-P","il piacere dell'affare. R è il **prezzo di riferimento**: quello che ti sembra normale, per esempio quello sbarrato"),(r"U=A+T","quello che senti davanti allo scaffale. Compri quando U è sopra zero"),(r"U=V+R-2P","le due righe insieme: P si toglie due volte. Se alzi R, U sale: quindi un numero più alto sul cartello fa comprare di più"),(r"P_{\max}=\dfrac{V+R}{2}","metti U uguale a zero e trova P: è il prezzo più alto a cui compri. Un euro in più sul cartello lo alza di 50 centesimi"),(r"\Delta\,\text{conto}=-P","il conto invece non sa niente di R: scende sempre di P")],
   "La giacca costa 60 €. Mettiamo che per te valga 45 €.\n#ad averla|45 − 60|−15 €\n#l'affare, da 120 €|120 − 60|60 €\n#in tutto senti|60 − 15|45 €\nLa compri. Con quel cartello la compreresti anche a un prezzo più alto.\n#il prezzo più alto|(45 + 120) ÷ 2|82,50 €\nSenza prezzo sbarrato l'affare è zero: resta −15, e non la compri. Se il cartello parte da 75 €, il più basso dei 30 giorni:\n#l'affare, da 75 €|75 − 60|15 €\n#in tutto senti|15 − 15|0 €",
   "Il piacere dell'affare è vero, e non è un errore provarlo. Il modello dice solo che non lo ritrovi sul conto. Qui i due piaceri pesano uguale: è un'ipotesi. Quanto pesi l'affare, cambia da persona a persona."),
  quandono("Che cosa dicono gli studi, e quando puoi ripensarci","Quattro cose che si sentono spesso, con quello che si sa.",
   [("Il primo numero letto sposta il giudizio","è l'**effetto ancora**. L'hanno riprovato nel 2014, per esempio su 36 gruppi, 6.344 persone in tutto. C'è, ed è forte"),("Con la carta si spende di più: 71 studi in 17 Paesi","un po'. È un effetto piccolo, e negli anni si riduce. Gli studi sono stati messi insieme nel 2024"),("I 14 giorni valgono sempre","no. Restano fuori le cose fatte su misura e i cibi che scadono. E anche quelle sigillate per igiene, se le apri, e i biglietti o gli alberghi con una data"),("Restituire è gratis","dipende: prima di comprare leggi chi paga la spedizione di ritorno")],
   "Dal 19 giugno 2026 chi vende online deve mettere un pulsante per annullare il contratto. Prima di allora bastava spiegare come farlo."),
  spiega(("Che cos'è un acquisto d'impulso?",["una cosa decisa in pochi minuti, che prima di vederla non avevi in mente","può andare bene: basta sapere quanto esce dal conto"]),
   ("Perché il prezzo sbarrato fa comprare?",["diventa il prezzo di riferimento, e il confronto sembra un guadagno","sul conto però si vede solo quello che paghi"]),
   ("Quando lo sconto è un risparmio vero?",["quando la volevi già, e l'avresti pagata a prezzo pieno","allora risparmi la differenza tra i due prezzi"]),
   ("In un mese ti restano in tasca 1.440 €, per 160 ore di lavoro. Per andare e tornare viaggi altre 20 ore. Quante ore costa davvero la giacca da 60 €?",r"60:\dfrac{1.440}{160+20}","7 ore e mezza","Il viaggio serve per lavorare: contalo insieme alle ore di lavoro.\n#un'ora, senza viaggio|1.440 ÷ 160|9 €\n#le ore, con il viaggio|160 + 20|180\n#un'ora, con il viaggio|1.440 ÷ 180|8 €\n#la giacca|60 ÷ 8|7,5 ore"))],
 adesso="Lo sconto è scritto sul cartello. Il risparmio si vede solo sul conto.",scena=[['cronometro','mancano 12 min'],['carrello','giacca, 60 €',1]],serve="Ba1.1.2",
 fonti=[TRUCCHI,SCONTI,CURIA,RECESSO,PULSANTE,THALER,MANY,CARTA],
 vero="Apri un carrello che hai lasciato a metà, o guarda gli ultimi tre acquisti. Accanto a ogni cosa scrivi sì o no: il giorno prima la volevo? Poi somma solo i prezzi dei «no».")

ck(600/24,25); ck(240/24,10); S_=[200,40,25,45,10,0]; C_=[60,70,35,0,15,26]; ck(sum(S_),320); ck(sum(C_),206); ck(sum(S_)+sum(C_),526); ck(206*12,2472); ck(20*1.3,26); ck(206/26,7.92); ck(130/26,5)
ck(1000-550-320,130); ck(206-130,76); ck(70/2*12,420); ck((400-250)*12,1800); ck(9*210+3*60,2070); ck(70/206,.3398,.0001); ck(.34*130,44.2); ck((300-120)/36,5)
L('So1',3,2,
 stima("Un telefono da 600 € lo tieni 24 mesi. Per quello che ti serve, cioè chiamare, mappe, banca e lavoro, ne basta uno da 240 €, che dura uguale.","Ogni mese, quanti euro paghi perché vuoi proprio quel telefono?",0,30,1,15,2,"€",
  "15 €. Il telefono costa 25 € al mese: 10 per quello che serve, 15 per averlo più bello.",esito="Ogni mese"),
 guarda(barre([["Supermercato",[[200,'a','200'],[60,'g','60']],"260 €"],["Pranzi fuori",[[40,'a','40'],[70,'g','70']],"110 €"],["Vestiti e scarpe",[[25,'a','25'],[35,'g','35']],"60 €"],["Treno per il lavoro",[[45,'a','45']],"45 €"],["Caffè al bar",[[26,'g','26']],"26 €"],["Telefono",[[10,'a'],[15,'g']],"10 + 15 €"]],leg=[['a','serve'],['g','scelto per piacere']]),None,None),
 fai('secchi',None,"Dividi il mese di Rally, poi trova 400 € in un anno","-",parti=[
  dict(x="È un mese di Rally, affitto a parte. Ogni spesa è già divisa in pezzi. Il confine è il suo: il tuo può essere diverso.",meta="Metti i dieci pezzi al loro posto: serve, o scelto per piacere",fatto="Nel secondo secchio ci sono 206 € al mese. Non sono sprecati: sono la parte che Rally può spostare.\n#scelto per piacere|60 + 15 + 70 + 35 + 26|206 €",
   secchi=["Serve","Scelto per piacere"],scene=[
    ["Pasta, frutta, sapone: 200 €",0,"Senza, non si mangia e non ci si lava."],
    ["Dolci, bibite, piatti pronti: 60 €",1,"Buoni e comodi. Ma si mangia anche senza."],
    ["Un telefono che fa tutto: 10 € al mese",0,"Serve per la banca, per il lavoro, per chiamare."],
    ["La differenza per l'ultimo modello: 15 €",1,"Fa le stesse cose, più in fretta e con foto più belle."],
    ["Il treno per andare al lavoro: 45 €",0,"Senza treno non ci arriva."],
    ["Il pranzo portato da casa: 40 €",0,"Quando si lavora bisogna pur mangiare."],
    ["La differenza per mangiare fuori: 70 €",1,"Paga la compagnia, il posto e il tempo che non cucina."],
    ["Scarpe che tengono l'acqua: 25 €",0,"Quelle di prima erano bucate."],
    ["Un'altra felpa: 35 €",1,"Nell'armadio ne ha già cinque."],
    ["Venti caffè al bar: 26 €",1,"Gli piacciono. Tutti parlano di questi, ma sono 26 € su 206."]]),
  dict(x="Rally vuole mettere via 400 € in un anno cambiando una cosa sola. Scelti per piacere ci sono: supermercato 60 €, telefono 15, pranzi fuori 70, felpa 35, caffè 26.",meta="Trova quanto sceglie in un anno, poi la cosa che basta cambiare",fatto="Mangiare fuori la metà delle volte vale più di tutti i caffè dell'anno.\n#metà dei pranzi fuori|35 × 12|420 €\n#tutti i caffè|26 × 12|312 €",titolo="Scelto per piacere",conto=[
    scrivi("Quanto sceglie per piacere in un mese?",206,"€",r=["In un mese","206 €"],ok="Le cinque cifre del secondo secchio.\n#la somma|60 + 15 + 70 + 35 + 26|206 €",no="Somma le cinque cifre che vedi sopra."),
    scrivi("E in un anno?",2472,"€",r=["In un anno","2.472 €"],ok="In un anno ci sono dodici mesi uguali.\n#in un anno|206 × 12|2.472 €",no="Moltiplica la cifra di un mese per 12."),
    passo("Quale cambiamento, da solo, vale almeno 400 € in un anno?",[("Mangiare fuori la metà delle volte",1),("Togliere tutti i caffè al bar","Manca poco, ma non ci arrivi.\n#in un anno|26 × 12|312 €"),("Tenersi un telefono semplice","Non arrivi nemmeno a metà di 400 €.\n#in un anno|15 × 12|180 €")],r=["Metà pranzi fuori","420 €"],ok="Dimezzi i 70 € al mese, poi conti un anno.\n#in un mese|70 ÷ 2|35 €\n#in un anno|35 × 12|420 €")])]),
 domanda("Tra cibo e uscite spendi 400 € al mese. Per mangiare bene a casa ne basterebbero 250. In un anno, quanto scegli per piacere?",
  [("1.800 €",1),("3.000 €","-"),("4.800 €","-")],"-","-"),
 nome("Bisogno e desiderio","-",
  [("il telefono, in un mese",r"\A{25}=\B{10}+\C{15}"),("con le lettere",r"\A{S}=\B{N}+\C{D}"),("il di più del telefono, in un anno",r"\C{15}\times12=180")],
  [("S","quanto spendi in un mese"),("N","il bisogno: la parte che serve"),("D","il desiderio: la parte che scegli per piacere")],conto="Ogni mese",
  esame=[("bene necessario: se il reddito cresce del 10%, quella spesa cresce di meno del 10%","necessity good"),("bene di lusso: se il reddito cresce del 10%, quella spesa cresce di più del 10%","luxury good"),("sistema lineare di spesa","linear expenditure system"),("povertà assoluta: non arrivare al prezzo delle cose essenziali","absolute poverty")]),
 piana=d3("Per andare al lavoro noleggi uno scooter: 90 € al mese. L'autobus, per 35 € al mese, ti porterebbe lì lo stesso. Quanta parte della spesa è scelta per piacere?",[("55 €",1),("90 €","-"),("35 €","-")],"-"),
 tosta=d3("Affitto a parte, spendi 690 € al mese: 480 servono, 210 li scegli. Per tre mesi dell'anno entrano 150 € in meno, e tu tocchi solo la parte che scegli. In un anno, quanto hai scelto per piacere?",
  [("2.070 €",1),("2.520 €","-"),("720 €","-")],"-","-"),
 fondo=[perche("Che cosa cala, quando entrano meno soldi?",["prima si paga quello che serve, poi si divide il resto","il resto si divide sempre nelle stesse parti, e i prezzi stanno fermi","è il **sistema lineare di spesa**, provato da Richard Stone nel 1954"],
   [(r"R=m-\sum_i N_i","quello che resta. m sono i soldi del mese. Il simbolo grande vuol dire «somma»: qui somma i bisogni N di tutte le spese"),(r"S_i=N_i+\beta_i\,R","ogni spesa, per esempio i pranzi, è il suo bisogno più una fetta del resto. La fetta è \\(\\beta_i\\), si legge «beta»"),(r"\sum_i\beta_i=1","le fette, insieme, fanno tutto il resto"),(r"\Delta S_i=\beta_i\,\Delta m","se i soldi cambiano di \\(\\Delta m\\), ogni spesa cambia solo della sua fetta. Il bisogno non si muove"),(r"\eta_i=\dfrac{\beta_i\,m}{S_i}","l'**elasticità al reddito**: di quanto per cento cambia la spesa, se i soldi cambiano dell'1%. \\(\\eta\\) si legge «eta». Sotto 1 la spesa è un bene necessario, sopra 1 è un bene di lusso")],
   "In un mese normale hai 526 € oltre all'affitto. Ne servono 320. I pranzi fuori sono 40 di bisogno e 70 scelti.\n#il resto|526 − 320|206 €\n#la fetta dei pranzi|70 ÷ 206|34%\nMettiamo che poi arrivi un mese con 450 € invece di 526.\n#il resto|450 − 320|130 €\n#i pranzi|40 + 130 × 34%|84,20 €\nPrima erano 110 €. I 40 che servono non si sono mossi. Adesso confronta i pranzi con il supermercato, dove spendi 260 € e ne scegli 60.\n#la fetta del supermercato|60 ÷ 206|29%\n#elasticità dei pranzi|34% × 526 ÷ 110|1,63\n#del supermercato|29% × 526 ÷ 260|0,59\nMettiamo che i soldi calino del 10%.\n#i pranzi, in meno|10% × 1,63|16,3%\n#il supermercato, in meno|10% × 0,59|5,9%\nQui i pranzi fuori sono un lusso, il supermercato no.",
   "Nel modello nessuna spesa scende quando entrano più soldi. Nella realtà capita: chi compra l'auto prende meno l'autobus. E se i soldi non bastano per i bisogni, il resto va sotto zero e il modello smette di funzionare. È il mese in cui non c'è niente da tagliare: serve un aiuto, non un consiglio."),
  quandono("Chi decide che cosa serve?","Non c'è una risposta sola. Dipende da chi fa il conto, e perché.",
   [("L'ISTAT, per misurare la povertà","mette in un **paniere** le cose essenziali, e dà loro un prezzo. Cambia con l'età, le persone e il luogo"),("Una persona sola tra 30 e 59 anni, a Torino: 933,04 € al mese","è il prezzo di quel paniere nel 2025"),("La famiglia media: 2.782 € al mese nel 2025, di cui 552 per il cibo","è quanto si spende, non quanto serve"),("La famiglia a metà della fila: 2.338 €","è la **mediana**: metà spende di più, metà di meno. La media è più alta perché pochi spendono moltissimo"),("Tu, con le tue spese","il confine lo metti tu. Un cibo senza glutine è un bisogno per chi è celiaco")],
   "Chi non arriva al prezzo del paniere vive in **povertà assoluta**. Per esempio, nel 2025 in Italia erano 5,4 milioni di persone, il 9,3%. Per loro separare bisogni e desideri non basta: mancano i soldi."),
  spiega(("Che differenza c'è tra bisogno e desiderio?",["il bisogno è la parte senza cui non vivi, non ti curi, non studi o non lavori","il desiderio è la parte che scegli perché ti piace"]),
   ("Perché dividere ogni spesa, e non fare due liste?",["quasi tutte le spese hanno dentro tutti e due i pezzi","così sai quanto puoi spostare senza rinunciare a niente che serve"]),
   ("Quando questa divisione non basta?",["quando i soldi non coprono nemmeno quello che serve","quando il confine lo mette un altro al posto tuo"]),
   ("Hai 700 € al mese oltre all'affitto. Ne servono 500, e alle uscite va il 30% del resto. Un mese ne entrano 100 in meno. Quanto spendi per le uscite?",r"0{,}30\times(700-100-500)","30 €","Si paga prima quello che serve, poi si divide il resto.\n#in un mese normale|(700 − 500) × 30%|60 €\n#il resto, nel mese corto|700 − 100 − 500|100 €\n#per le uscite|100 × 30%|30 €\nAlle uscite togli 30 €. Gli altri 70 vengono dalle altre cose che scegli."))],
 adesso="Quasi ogni spesa ha due pezzi: quello che serve, e quello che scelgo.",scena=[['telefono','quello da 600'],['bivio','o quello da 240',1]],serve="So1.3.1",
 fonti=[SPESE,POVERTA,STONE],
 vero="Apri gli ultimi dieci movimenti della carta. Accanto a ognuno scrivi due numeri: quanto serviva, quanto hai scelto. Prendi il più grande dei secondi: se quella spesa torna ogni mese, moltiplicalo per 12.")

ck(300*2,600); ck(600/52,11.54); ck(600/12,50); ck(300/50,6); ck(300*.357,107.1); ck(50*.1,5); ck(5*400,2000); ck(150/7,21.43); ck(240/36,6.67); ck(80*.15*250,3000); ck(12/300,.04); ck(200/52,3.85)
ck((9+1+1+1)/6,2); ck(6/4,1.5); ck(12/4-1.5**2,.75); ck(1.5+.75/1.5,2); ck((16+4)/8,2.5); ck(8/5,1.6)
L('So1',3,3,
 stima("Sul telefono segui 300 persone. Mettiamo che ognuna faccia 2 settimane di vacanza all'anno, sparse in tutti i mesi. Apri la bacheca, e vedi solo spiagge.","In una settimana qualsiasi, quante di loro sono in vacanza?",0,300,1,12,8,"persone",
  "11 o 12 su 300. Le altre 288 sono a casa, e di solito non lo pubblicano.",esito="Sono circa"),
 guarda(fig('griglia',n=300,col=25,forma='persona',gruppi=[[12,'g'],[288,'l']],leg=[['g','12 in vacanza: le vedi'],['l','288 a casa: non le vedi']],lab="300 persone: 12 in vacanza, 288 a casa"),None,None),
 fai('simula',"È marzo, e segui 300 persone. Ogni settimana fai una cosa sola. Alla fine devi sapere quante sono via, e avere scoperto almeno un post pagato. Comprare si può: ma prima guarda chi paga.","Finisci le quattro settimane sapendo quanti sono via, e chi era pagato","-",
  simula=dict(stato=dict(s=200,e=150,v=0,b=0),mostra=[["I tuoi soldi","s","e0"],["In vacanza, credo","e","n0"],["Post pagati scoperti","v","n0"]],fig=dict(v="e",u="n0",min=0,max=300),
   cade=["b>v","Hai comprato senza guardare chi paga. Lo zaino può andare bene: ma chi lo mostra prende una parte del prezzo, e non lo sapevi. Riprova, e cerca prima la scritta."],
   ok="(e<=12)&(v>=1)",no="Ti manca un pezzo. O non hai contato quanti sono su 300, o non hai scoperto chi era pagato. Riprova: ogni settimana puoi contare, oppure cercare la scritta.",turni=[
   dict(t="Prima settimana",b="1",x="Lunedì sera, a marzo. Otto foto di spiagge di fila. Ti sembra che siano via in {e|n0}.",opz=[
     ["Continuo a scorrere",dict(e="min(e+50,300)"),"Altre spiagge, spesso delle stesse persone. Adesso ti sembrano di più."],
     ["Conto le persone, su 300",dict(e="12"),"Otto foto, ma le persone sono tre. Guardi tutto l'elenco: 12 sono via, 288 non hanno scritto niente."],
     ["Cerco la scritta «pubblicità»",dict(e="e"),"Questa settimana non c'è: sono vacanze pagate da chi le fa."]]),
   dict(t="Seconda settimana",b="2",x="Un ragazzo che segui è in montagna: «Uso solo questo zaino». Costa 50 €, e c'è un codice sconto.",opz=[
     ["Cerco la scritta «pubblicità»",dict(v="1"),"C'è, piccola, in fondo. Prende 5 € per ogni zaino venduto. Può piacergli davvero, ma adesso sai chi paga."],
     ["Lo compro subito",dict(s="s-50",b="b+1"),"Hai speso 50 €."],
     ["Continuo a scorrere",dict(e="min(e+30,300)"),"Montagne, terme, aeroporti. Sembrano sempre di più."]]),
   dict(t="Terza settimana",b="3",x="Lo zaino torna: lo mostrano altre due persone. «Ce l'hanno tutti», pensi.",opz=[
     ["Guardo chi l'ha pagato",dict(v="1"),"Una ha la scritta «pubblicità». L'altra è una tua amica, e l'ha comprato lei. Con il ragazzo in montagna fanno tre zaini su 300 persone."],
     ["Lo compro, mi serve",dict(s="s-50",b="b+1"),"Hai speso 50 €. Se prima hai guardato chi era pagato, l'hai scelto sapendolo."],
     ["Conto quanti sono via, su 300",dict(e="11"),"Questa settimana sono 11. La settimana scorsa erano altre persone."]]),
   dict(t="Quarta settimana",b="4",x="Un'amica scrive: «Sono tutti via tranne noi». Tu quanti pensi che siano?",opz=[
     ["Rispondo: quasi tutti",dict(e="250"),"Le hai dato ragione, ma nessuno dei due ha contato."],
     ["Conto prima di rispondere",dict(e="12"),"Sono 12 su 300. Le scrivi: «Siamo in 288 a casa»."],
     ["Cerco chi è pagato nelle foto",dict(v="1"),"Una foto d'albergo ha la scritta «pubblicità». Le altre no."]])])),
 domanda("Segui 150 persone. Mettiamo che ognuna mangi fuori una sera a settimana. Stasera sulla bacheca vedi 21 foto di ristoranti, di 21 persone diverse. Che cosa puoi dire?",
  [("È una sera come le altre",1),("Sono fuori quasi tutti","-"),("Escono tutti più di me","-")],"-","-"),
 nome("Confronto sociale","-",
  [("in vacanza, ogni settimana",r"\A{11{,}5}=\dfrac{\B{300}\times\C{2}}{52}"),("con le lettere",r"\A{v}=\dfrac{\B{n}\cdot\C{s}}{52}")],
  [("v","quante persone sono in vacanza in una settimana"),("n","quante persone segui"),("s","le settimane di vacanza di ognuna, in un anno")],conto="Sono circa",
  esame=[("confronto sociale","social comparison"),("campione non rappresentativo: vedi solo una parte, e non a caso","selection bias"),("consumo vistoso: spendere in cose che gli altri notano","conspicuous consumption"),("pubblicità nascosta","surreptitious advertising")],
  regole=dict(anno=2026,x=["Chi è pagato per mostrare qualcosa **deve dirlo**, in modo chiaro. Vale anche per chi ha pochi follower, cioè poche persone che lo seguono.","Chi ne ha almeno 500.000, o in media un milione di visualizzazioni al mese, sta in un elenco pubblico e segue un codice di condotta. Lo tiene l'AGCOM, l'autorità che controlla le comunicazioni."],fonti=[AGCOM])),
 piana=d3("Segui 240 persone. Mettiamo che ognuna cambi telefono ogni 3 anni, cioè ogni 36 mesi. In un mese, quante ne vedi con un telefono nuovo?",[("6 o 7",1),("20","-"),("80","-")],"-"),
 tosta=d3("Un video mostra cuffie da 80 €, con un codice. Chi lo fa prende il 15% di ogni vendita. Comprano in 250. Lo seguono in 3.000, e sotto non c'è scritto che è pagato. Quanto ha incassato, e doveva dirlo?",
  [("3.000 €, e doveva dirlo",1),("3.000 €, ma con pochi follower non serve","-"),("20.000 €, e doveva dirlo","-")],"-","-"),
 fondo=[perche("Perché i tuoi amici hanno più amici di te?",["ci sono n persone. La persona i ha \\(k_i\\) contatti","i contatti valgono nei due sensi: se io ho te, tu hai me","l'ha mostrato il sociologo Scott Feld nel 1991"],
   [(r"\mu=\dfrac{1}{n}\sum_i k_i","quanti contatti ha in media una persona. Il simbolo grande vuol dire «somma»; \\(\\mu\\) si legge «mu»"),(r"M=\dfrac{\sum_i k_i\times k_i}{\sum_i k_i}","quanti ne hanno in media le persone che **vedi**. Chi ha 100 contatti sta in 100 elenchi, quindi conta 100 volte"),(r"\sigma^2=\dfrac{1}{n}\sum_i k_i^2-\mu^2","la **varianza**: quanto le persone sono diverse tra loro. Il quadrato è un numero per sé stesso: fai la media dei quadrati, poi togli il quadrato della media"),(r"M=\dfrac{\sigma^2+\mu^2}{\mu}=\mu+\dfrac{\sigma^2}{\mu}","nella seconda riga dividi sopra e sotto per n. Sopra resta \\(\\sigma^2+\\mu^2\\), sotto \\(\\mu\\)"),(r"M>\mu","la varianza non è mai negativa. Appena qualcuno ha più contatti di altri, chi vedi ne ha in media più del normale")],
   "Mettiamo quattro persone. Anna conosce le altre tre, e le altre conoscono solo Anna: i contatti sono 3, 1, 1 e 1.\n#i contatti, sommati|3 + 1 + 1 + 1|6\n#la media vera|6 ÷ 4|1,5\n#la media che si vede|(3 × 3 + 1 + 1 + 1) ÷ 6|2\n#la varianza|(3 × 3 + 1 + 1 + 1) ÷ 4 − 1,5 × 1,5|0,75\n#con la formula|1,5 + 0,75 ÷ 1,5|2\nTre persone su quattro vedono un'amica con più contatti di loro.\nQui la media è fatta contatto per contatto. Puoi farla anche persona per persona: Anna vede amiche con 1 contatto, le altre tre vedono Anna, che ne ha 3.\n#persona per persona|(1 + 3 + 3 + 3) ÷ 4|2,5\nI due conti danno numeri diversi, ma tutti e due stanno sopra 1,5.",
   "Vale per il numero di contatti. Per i viaggi o i soldi vale solo se chi ha molti contatti ne ha anche di più: può succedere, ma non è una legge."),
  quandono("Che cosa dicono gli studi e i controlli","Quanto pesa il confronto, e quanto è chiara la pubblicità.",
   [("Se un vicino vince alla lotteria (Canada, 2020)","più è grande la vincita, più crescono i debiti e i fallimenti dei vicini. Per esempio, ogni 1.000 dollari canadesi in più di vincita i fallimenti salgono di circa il 2,4%. Mettiamo che prima fossero 500\n#dopo|500 + 500 × 2,4%|512\nMa partono da pochissimi casi: quasi tutti i vicini non falliscono"),("Nel 2024, su 576 persone seguite in Europa, il 97% mostrava cose da vendere","solo una su cinque diceva sempre di essere pagata"),("Chi mostra una cosa mente?","non per forza. Può piacergli davvero. Sapere che è pagato ti dice solo che ha un motivo in più"),("In Italia, nel 2025: 35,7% delle persone dai 16 anni in su","non poteva permettersi una settimana di vacanza"),("Nell'Unione europea: 27,5%","la stessa domanda, fatta in tutti i Paesi")],
   "Le vacanze degli altri sono vere. È il conto che inganna: vedi chi parte, non chi resta."),
  spiega(("Che cos'è il confronto sociale?",["giudicare come stai tu guardando gli altri","lo fanno tutti: diventa un guaio se guardi solo chi si mostra"]),
   ("Perché sembra che siano tutti in vacanza?",["chi parte pubblica, chi resta a casa di solito no","chi ha molti contatti compare in molti elenchi, quindi lo vedi più spesso"]),
   ("Quando la bacheca non inganna?",["quando conti le persone, non le foto","quando sai chi è pagato e chi no"]),
   ("In un gruppo di cinque, una persona ne conosce 4, e le altre conoscono solo lei. Quanti contatti ha in media una persona? E in media chi si vede?",r"\dfrac{4+4\times1}{5}\quad\text{e}\quad\dfrac{4\times4+4\times1}{8}","1,6 e 2,5","Prima la media normale, poi quella in cui ognuno conta tante volte quanti sono i suoi contatti.\n#i contatti, sommati|4 + 1 + 1 + 1 + 1|8\n#la media normale|8 ÷ 5|1,6\n#la media di chi si vede|(4 × 4 + 1 + 1 + 1 + 1) ÷ 8|2,5"))],
 adesso="Quello che vedo l'ha scelto chi lo mostra. Chi resta a casa di solito non pubblica.",scena=[['aereo','tutti in viaggio'],['casetta','e tu?',1]],serve="So1.3.1",
 fonti=[VACANZE,VACANZE2,AGCOM,ICPEN,FELD,VICINI],
 vero="Apri la bacheca e guarda dieci post, cioè dieci messaggi. Conta quante persone diverse sono, e quanti hanno scritto «pubblicità». Se non usi i social, conta le pubblicità in dieci minuti di tv.")

ck(8/3,2.67); ck(8/2,4); ck(12-8,4); ck(200/100,2); ck(40/5,8); ck(200/8,25); ck(200/26,7.69); ck(200/5,40); ck((12+10+9)*12,372); ck(11/30,.37); ck(13/6,2.17); ck(8*12,96); ck((15-5)*12,120)
ck(90/300,.3); ck(30/60,.5); ck(9/4,2.25); ck(9/3,3); ck(3/.5,6); ck(1.8/.5,3.6); ck(1-8/12,.333,.001); ck(1-9/12,.25); ck(80/4,20); ck(1-10/15,.333,.001); ck(1-15/18,.1667,.0001)
L('So1',3,4,
 scommetti("Un vasetto di yogurt costa 4 €. Oggi c'è un'offerta vera: ne prendi tre e ne paghi due, 8 € in tutto. Li compri. Due li mangi, il terzo scade e lo butti.","Quanto ti è costato ogni vasetto mangiato?",
  ["2,67 €: un terzo in meno","4 €: come senza offerta","8 €: il doppio"],1,"4 €, come senza offerta. Hai pagato 8 €, e ne hai mangiati due.",esito="Ti è costato"),
 guarda(fig('colonne',x=["uno solo","3 usati","2 usati","1 usato"],s=[["","n",["4","0","0","0"]],["","m",["0","2.67","0","0"]],["","g",["0","0","4","0"]],["","c",["0","0","0","8"]]],et='e2',max=9.6,leg=[['n','senza offerta'],['m','offerta, tutti usati'],['g','uno buttato'],['c','due buttati']]),None,None),
 fai('leva',None,"Scegli che cosa disdire, poi trova quando la cosa cara conviene","-",parti=[
  dict(x="Nell'app della banca ci sono i pagamenti che tornano ogni mese. Accanto a ognuno c'è quanto l'hai usato ad aprile. In edicola un numero della rivista costa 5 €.",meta="Tocca i due abbonamenti che conviene disdire",
   fatto="Due righe si possono disdire. Le altre due le usi, e le singole volte costano poco.\n#il corso di lingue, in un anno|8 × 12|96 €\n#la rivista, in un anno|(15 − 5) × 12|120 €\n#in tutto|96 + 120|216 €",
   indizi=dict(titolo="Pagamenti di ogni mese",righe=[
    ["Musica, 11 €","30 giorni di ascolto",0,"Lo usi ogni giorno.\n#a giorno|11 ÷ 30|0,37 €"],
    ["Lingue, 8 €","0 lezioni aperte",1,"Usi: zero. Non puoi nemmeno dividere: è tutto spreco.\n#in un anno|8 × 12|96 €"],
    ["Film, 13 €","6 film visti",0,"A film spendi poco.\n#a film|13 ÷ 6|2,17 €"],
    ["Rivista, 15 €","1 numero letto",1,"Ne leggi uno, e in edicola costa meno.\n#in più ogni mese|15 − 5|10 €\n#in un anno|10 × 12|120 €"]])),
  dict(x="Gli scarponi da 200 € durano anni. Quelli da 40 € dopo 5 uscite si sono rotti, e sono costati 8 € a uscita. Per ora con quelli da 200 hai fatto 5 uscite.",meta="Muovi le uscite finché, a uscita, i due paia costano uguale",ob="8 € a uscita",
   fatto="Con 25 uscite sono pari. Dalla ventiseiesima quelli da 200 € costano meno.\n#il punto di pareggio|200 ÷ 8|25 uscite\n#con una uscita in più|200 ÷ 26|7,69 €",
   leva=dict(nome="Uscite con gli scarponi da 200 €",min=1,max=100,step=1,da=5,u="n0",calc=dict(c="200/x"),val=[["Costo a uscita","c","e2"]],ok="x==25",a=25,fig=barre([["Quelli da 200 €",[["c",'g']],"{c|e2}"],["Quelli da 40 €",[["8",'a']],"8 €"]],max="40")))]),
 domanda("Un paio di scarpe costa 90 €, e lo porti 300 giorni. Un altro costa 30 €, e dopo 60 giorni si rompe. Quale ti costa meno, ogni giorno che lo porti?",
  [("Quello da 90 €",1),("Quello da 30 €","-"),("Costano uguale","-")],"-","-"),
 nome("Costo per uso","-",
  [("due vasetti mangiati",r"\A{4}=\dfrac{\B{8}}{\C{2}}"),("con le lettere",r"\A{c}=\dfrac{\B{P}}{\C{n}}")],
  [("c","il costo di una volta"),("P","quello che hai pagato in tutto"),("n","le volte che la usi davvero, non quelle che pensavi")],conto="Ti è costato",
  esame=[("costo medio: la spesa in tutto, divisa per le unità. Qui contano quelle che usi","average cost"),("costo marginale: quanto aggiunge un'unità in più","marginal cost"),("punto di pareggio: da qui in poi conviene l'altra scelta","break-even point"),("inerzia: tenere una cosa solo perché disdirla costa fatica","consumer inertia")]),
 piana=d3("La marmellata costa 3 € al vasetto. L'offerta è: ne prendi quattro e ne paghi tre, 9 € in tutto. Ne usi tre, una la butti. Quanto ti è costata ogni marmellata usata?",[("3 €",1),("2,25 €","-"),("9 €","-")],"-"),
 tosta=d3("Un chilo di carote costa 3 €, mezzo chilo costa 1,80 €. Di solito ne mangi mezzo chilo, e il resto lo butti. Quale confezione ti conviene?",
  [("Mezzo chilo: 3,60 € al chilo mangiato",1),("Un chilo: 3 € al chilo invece di 3,60","-"),("È uguale: ne mangi mezzo chilo comunque","-")],"-","-"),
 fondo=[perche("Quanto puoi buttare, prima che l'offerta non convenga più?",["un pezzo da solo costa p","con l'offerta prendi q pezzi e paghi P in tutto","ne butti una parte s: con s = 20% ne butti uno su cinque","senza offerta compreresti solo quelli che usi"],
   [(r"c=\dfrac{P}{q\,(1-s)}","il **costo medio** di un pezzo usato: quello che paghi, diviso i pezzi che usi"),(r"c<p","l'offerta conviene se un pezzo usato costa meno che da solo"),(r"\dfrac{P}{q\,p}<1-s","sostituisci c, poi porta p sotto e (1 − s) dall'altra parte. Sono tutti numeri sopra zero, quindi il verso non cambia"),(r"s<1-\dfrac{P}{q\,p}","a destra c'è lo **sconto**: la parte che non paghi. L'offerta conviene finché butti una parte più piccola dello sconto")],
   "I vasetti costano 4 € l'uno, e ne prendi tre a 8 €.\n#a prezzo pieno|3 × 4|12 €\n#lo sconto|1 − 8 ÷ 12|33%\nLo sconto è un terzo. Se ne butti uno su tre sei pari, come hai visto. Mettiamo adesso cinque pezzi al prezzo di quattro, a 2,50 € l'uno.\n#paghi|4 × 2,50|10 €\n#a prezzo pieno|5 × 2,50|12,50 €\n#lo sconto|1 − 10 ÷ 12,50|20%\nSei pari se ne butti uno su cinque. Vale per tutte le offerte che regalano l'ultimo pezzo: basta buttarne uno, e sei tornato al prezzo pieno.",
   "Il **costo marginale** del terzo vasetto, cioè quanto aggiunge alla spesa, è zero: per questo sembra regalato. Ma se ti serviva un vasetto solo, il confronto giusto è 4 € contro 8."),
  quandono("Le offerte fanno sprecare? Gli studi non sono d'accordo","E chi vende abbonamenti guadagna con chi dimentica?",
   [("Svezia, 2025: verdure in otto supermercati, quasi il 20% di pezzi in più","sì, un po'. Le offerte su più pezzi vendevano di più dello stesso sconto su un pezzo solo. E in un sondaggio quel cibo finiva più spesso nel cestino"),("Olanda, 2023: otto cibi freschi","no. Chi comprava in offerta non buttava di più. Forse perché sapeva di averne tanti, e ci stava attento"),("Stati Uniti, 2025: abbonamenti","quando la banca cambia la carta, e bisogna riscrivere i dati, le disdette diventano circa quattro volte tante. Molti pagavano senza pensarci"),("Perché al negozio conviene regalarti il terzo","si chiama **discriminazione di prezzo di secondo grado**: il prezzo cambia con la quantità, e scegli tu quanta. Mettiamo che per te il primo vasetto valga 4 €, il secondo 3, il terzo 2. A 4 € l'uno ne compri uno solo. Tre a 8 € li prendi, perché per te valgono di più\n#per te valgono|4 + 3 + 2|9 €\nMettiamo che ogni vasetto costi al negozio 1 €.\n#guadagna, vendendone uno|4 − 1|3 €\n#guadagna, vendendone tre|8 − 3 × 1|5 €\nTu ci guadagni se il secondo e il terzo li mangi davvero"),("La cosa cara che dura","il costo per uso è più basso, ma i 200 € servono tutti il primo giorno. Se non ci sono, la scelta è un'altra")],
   "Per esempio, nel 2024 nelle case dell'Unione europea sono finiti nella spazzatura 69 kg di cibo a testa, con bucce e ossa. I due studi guardano Paesi e prodotti diversi. Per te vale una prova: per un mese guarda che cosa butti."),
  spiega(("Che cos'è il costo per uso?",["il prezzo diviso per le volte in cui usi la cosa","per il cibo: il prezzo diviso i pezzi che mangi"]),
   ("Perché un'offerta vera può non convenire?",["il prezzo si divide per quello che usi, non per quello che prendi","se butti una parte grande come lo sconto, sei pari a prima"]),
   ("Quando conviene la cosa più cara?",["quando la usi più volte del punto di pareggio","e quando i soldi per comprarla ci sono"]),
   ("Un succo costa 3 €. L'offerta è sei succhi a 15 €. Quanti ne puoi buttare restando pari?",r"s=1-\dfrac{15}{6\times3}","Uno su sei","Trova lo sconto: è la parte che puoi buttare restando pari.\n#a prezzo pieno|6 × 3|18 €\n#non paghi|18 − 15|3 €\n#che parte è|3 ÷ 18|16,7%\n#quanti succhi|6 × 16,7%|1\n#la prova, con cinque|15 ÷ 5|3 €"))],
 adesso="Divido il prezzo per le volte che la uso, non per quante ne prendo.",scena=[['barattoli','3 al prezzo di 2'],['secchio','uno buttato',1]],serve="So1.3.1",
 fonti=[CIBO,DATE,SVEZIA,OLANDA,ABBONA],
 vero="Apri l'app della banca, o la pagina «abbonamenti» del telefono. Accanto a ogni pagamento che torna scrivi quante volte l'hai usato nell'ultimo mese. Dove c'è zero, decidi oggi se tenerlo.")
