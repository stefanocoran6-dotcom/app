"""Az1, capitolo 5, «Costa tanto o poco?». La pesa dell'oro: il prezzo si legge, il valore si stima.
Che cosa invecchia: le offerte del 2026 contate da Teleborsa (nella 1), l'utile per azione di Cisco (nella 2, esce ogni agosto), il 26% sui guadagni (nella 1).
Le bici del mercatino, Velonda, Pedalta, Nordciclo, Biscotti Alba, Caffè Lume, Salto, Scatto e tutte le aziende senza nome sono inventate. Offerte, scenari e azioni nuove di Velonda sono ipotesi: Velonda non ha opzioni né prestiti convertibili.
La formula con (r − g) non compare prima della 7: nella 4 e nella 5 la crescita si fa anno per anno."""
from scrivi import *
VENTISEI=("Agenzia delle Entrate, circolare 19/E del 27 giugno 2014: l'aliquota del 26%","https://agenziaentrate.gov.it/portale/documents/20143/298850/Circolare+n19E+del+27+giugno+2014_Cir19e+del+27+06+14.pdf/429c76f6-6236-4071-79ae-65af4aadd134")
OPA26=("Teleborsa su Borsa Italiana, le offerte del 2026 e i loro premi, 21 dicembre 2026","https://www.borsaitaliana.it/borsa/notizie/teleborsa/finanza/piazza-affari-piu-ricca-e-piu-piccola-un-altro-anno-col-segno-piu-mentre-le-opa-svuotano-il-listino-79_2026-12-21_TLB.html?lang=it")
CISCO=("Bloomberg, l'azione Cisco supera il record del 27 marzo 2000, 10 dicembre 2025 (in inglese)","https://www.bloomberg.com/news/articles/2025-12-10/cisco-shares-finally-top-dot-com-record-after-more-than-25-years")
CISCO8=("Financial Times, ripreso da Webull: oltre 200 volte gli utili nel 2000, utile per azione cresciuto di otto volte (in inglese)","https://www.webull.com/news/15889916331344896")
CISCO25=("Cisco, conti dell'anno chiuso a luglio 2025: utile per azione 2,61 dollari (in inglese)","https://investor.cisco.com/news/news-details/2025/CISCO-REPORTS-FOURTH-QUARTER-AND-FISCAL-YEAR-2025-EARNINGS/default.aspx")
IAS33=("IFRS Foundation, IAS 33: come si calcola e dove si scrive l'utile per azione (in inglese)","https://www.ifrs.org/issued-standards/list-of-standards/ias-33-earnings-per-share/")
IFRS16=("IFRS Foundation, IFRS 16 Leases: in vigore dal 1° gennaio 2019","https://www.ifrs.org/issued-standards/list-of-standards/ifrs-16-leases.html")

# ------------------------------------------------------------------ 1. il prezzo e il valore
ck((400-300)/400,.25); ck((16-12)/16,.25); ck((15-12)/12,.25); ck(35*24,840); ck(15*6,90); ck(300*.74,222); ck((20-14)/20,.3); ck((26-20)/20,.3); ck(6/26,.23,.001); ck(40*.85,34)
ck(9.6*50-8*50,80); ck((9.6-8)/8,.2); ck((200-130)/20,3.5)
L('Az1',5,1,
 scommetti("Al mercatino c'è una bici usata. Ieri costava 400 €, oggi 300: il 25% in meno. È la stessa bici.","È un affare?",
  ["Sì: costa un quarto in meno","No: se è scesa, ha qualcosa che non va","Non si può dire: manca un numero"],2,
  "Manca quanto vale quella bici per te. Il prezzo di ieri dice solo quanto costava ieri.",esito="È un affare?"),
 guarda(fig('linee',x=[0,4],y=[4,18],s=[["","l",[[0,16],[1.2,16],[2,12],[4,12]]],["","m",[[2,16],[4,16]]],["","c",[[2,8],[4,8]]]],
   punti=[["0",0,"16 €"],["4",0,"12 €"],["4",1,"vale 16 €"],["4",2,"vale 8 €"]],xl=[["0","un mese fa"],["4","oggi"]],
   leg=[['l',"il prezzo in Borsa"],['m',"quanto vale, se era solo paura"],['c',"quanto vale, se ha perso clienti"]],
   lab="Il prezzo di un'azione scende da 16 a 12 euro. Se era solo paura vale ancora 16, se ha perso clienti vale 8"),None,None),
 fai('scelta',"","","",scelte=dict(opz=[
   ["Una catena di hotel","Un ospite in TV ha detto che gli hotel sono passati di moda. Clienti, incassi e spese sono quelli di prima","Non è cambiato niente di quello che l'azienda ti farà avere. La tua stima resta 20 €.\n#paghi in meno|20 − 14|6 €",1],
   ["Una società di traghetti","Ha perso per sempre la rotta che le dava metà dei guadagni","Metà dei guadagni non torna più, quindi vale circa la metà.\n#la stima nuova|20 × 50%|10 €\n#paghi di troppo|14 − 10|4 €",0],
   ["Una fabbrica di sedie","Ieri ha versato ai soci 6 € per azione, presi dalla sua cassa","I 6 € sono usciti dall'azienda, e li ha presi chi aveva l'azione ieri. A te non arrivano.\n#la stima nuova|20 − 6|14 €\nCosta quello che vale: non è un affare, ed è giusta così.",0]],
  difendi=d3("Rally è contento: «L'hotel vale 20 €, quindi il prezzo torna a 20!» Che cosa gli rispondi?",[("Forse: 20 € è una stima, e può essere sbagliata",1),("Certo: il prezzo torna sempre al valore","Può restare lontano per anni. E il valore lo hai stimato tu: se la stima è sbagliata, non c'è niente a cui tornare."),("No: chi scende continua a scendere","Il calo di ieri non dice che cosa succede domani. Né in giù, né in su.")],"I 20 € li abbiamo stimati noi. Il mercato non li conosce, e non è obbligato ad arrivarci."))),
 domanda("In Borsa un'azione costa 20 €. Un gruppo vuole comprare l'azienda intera, e offre 26 € per ogni azione. Un amico ti dice: «Allora la Borsa sbagliava: ne valeva 26». Che cosa gli rispondi?",
  [("Non è detto: chi compra tutto paga anche il comando",1),("Hai ragione: il prezzo vero era 26 €","-"),("No: è il gruppo che sbaglia, l'azione vale 20 €","-")],"-","-"),
 nome("Valore di un'azione e premio di controllo","-",[("quanto paghi in meno del valore",r"\D{4}=\B{16}-\A{12}"),("con le lettere",r"\D{M}=\B{V}-\A{P}"),("il premio di controllo",r"25\%=\dfrac{\C{15}-\A{12}}{\A{12}}"),("con le lettere",r"\pi=\dfrac{\C{O}-\A{P}}{\A{P}}")],
  [("P","il prezzo in Borsa: si legge"),("V","il valore: si stima"),("O","l'offerta di chi vuole tutta l'azienda"),("M","quanto paghi in meno del valore. Se è sotto zero, paghi di troppo"),("\\pi","il premio di controllo, in percentuale del prezzo di Borsa")],ritorno="Per la bici mancava V. Senza V, un prezzo più basso di ieri non dice se è un affare.",
  esame=[("valore di un'azione: quanto valgono, secondo la tua stima, i soldi che l'azienda ti farà avere","intrinsic value"),("premio di controllo: quanto si paga in più del prezzo di Borsa per comandare","control premium"),("margine di sicurezza: quanto stai sotto la tua stima","margin of safety"),("prezzo obiettivo: la stima scritta da un analista","target price")]),
 piana=d3("Un'azione costava 50 €, e oggi ne costa 42. Hai letto le ultime notizie, e adesso stimi che ne valga 35. Se la compri oggi, com'è?",[("Cara: 7 € più della tua stima",1),("Economica: 8 € meno di prima","-"),("Economica: 15 € meno di prima","-")],"-","-"),
 tosta=d3("Stimi che un'azione valga 40 €. Sai però che le tue stime possono sbagliare del 15%, in più o in meno. Vuoi un prezzo che non sia troppo alto neanche se hai stimato troppo. Fino a quanto puoi pagare?",[("34 €",1),("40 €","-"),("46 €","-")],"-","-"),
 fondo=[perche("Quanto può offrire chi vuole tutta l'azienda?",["V è il valore di un'azione se l'azienda resta com'è, e qui è uguale al prezzo di Borsa P","N sono le azioni","S sono i risparmi che solo quel compratore può ottenere, sommati e contati in soldi di oggi. Si chiamano **sinergie**"],
   [(r"O_{max}=V+\dfrac{S}{N}","l'offerta più alta: quello che vale già, più la parte di risparmi che tocca a ogni azione"),(r"\pi=\dfrac{O-P}{P}","il premio: quanto offre in più, diviso il prezzo di Borsa"),(r"\pi\,P\,N\le S","in tutto paga in più π per P per N. Se supera S, i risparmi non bastano a coprire il premio"),(r"S-\pi\,P\,N","quello che resta a chi compra. Il premio va tutto a chi vende")],
   "Prova con un'azienda che ha 50 milioni di azioni, a 8 € l'una. L'offerta, mettiamo, è 9,60 €.\n#il premio|(9,60 − 8) ÷ 8|20%\n#in tutto paga in più|(9,60 − 8) × 50|80 milioni\nMettiamo che chi compra risparmi 10 milioni l'anno, tolte le tasse.\n#anni per coprire il premio|80 ÷ 10|8\nIn realtà ce ne vogliono di più: un euro che arriva tra otto anni vale meno di un euro di oggi.",
   "Se i risparmi non arrivano, il premio è perso, e lo perdono i soci di chi ha comprato. E chi vince una gara tra tanti compratori spesso è chi ha stimato troppo."),
  quandono("Quale valore, e per chi","La stessa azienda ha più valori, perché le domande sono diverse.",
   [("Continua a lavorare","Vale per i soldi che farà negli anni. Si chiama valore **in continuità**: è quello che cerchiamo in tutto il capitolo."),
    ("Chiude e vende tutto","È il **valore di liquidazione**. Mettiamo che Velonda, vendendo in fretta, incassi 200 milioni, e abbia 130 di debiti, con 20 milioni di azioni.\n#ai soci|200 − 130|70 milioni\n#per azione|70 ÷ 20|3,50 €"),
    ("La compra un gruppo che ha già dei negozi","Per lui vale di più, perché può unire i magazzini e risparmiare. È il **valore di investimento**: vale solo per quel compratore."),
    ("Perde soldi ogni anno","Può valere più chiusa che aperta. Ma chi ha poche azioni non può decidere di chiuderla.")],
   "Per esempio, nelle 29 offerte fatte in Italia nel 2026 si pagava in media il 25,4% in più, e a metà della fila il 16,6%. Le ha contate Teleborsa fino al 21 dicembre, rispetto al prezzo del giorno prima. Poche offerte molto alte tirano su la media."),
  spiega(("Che cos'è il valore di un'azione?",["quanto valgono, secondo la tua stima, i soldi che l'azienda ti farà avere","non è scritto da nessuna parte"]),
   ("Perché un prezzo più basso non è uno sconto?",["il prezzo di ieri non è il valore","se il valore è sceso di più, oggi costa cara"]),
   ("Quando qualcuno paga più della Borsa?",["quando compra anche il comando","e solo lui può ottenere certi risparmi"]),
   ("Un'azienda ha 30 milioni di azioni, a 5 € l'una. Un gruppo offre 6,50 €. Quanto è il premio, e quanto costa in tutto?",r"\dfrac{6{,}50-5}{5}\qquad(6{,}50-5)\times30","30%, 45 milioni","Il premio si misura sul prezzo di Borsa.\n#in più, per azione|6,50 − 5|1,50 €\n#il premio|1,50 ÷ 5|30%\n#in tutto|1,50 × 30|45 milioni"))],
 adesso="Un prezzo sceso non è uno sconto. Prima chiedo: quanto vale?",scena=[['banchetto','ieri 400 €'],['bici','oggi 300 €',1]],serve="Ba2.1.1",
 vero="Prendi una cosa che hai comprato in sconto. Il cartellino diceva quanto costava prima. Tu quanto l'hai usata, e quanto la pagheresti oggi? Quel numero è il valore per te: confrontalo con quello che hai speso.",fonti=[VENTISEI,OPA26])

# ------------------------------------------------------------------ 2. prezzo = utile per azione × quante volte lo paghi
ck(1*20,20); ck(2*10,20); ck(15/20,.75); ck(12/.75,16); ck(.75*1.2*10,9); ck(80.25/2.61,30.7,.05); ck(24/8,3); ck(36/3,12); ck(30/8*8,30); ck((30-36)/36,-.1667,.0001); ck(6*20/(4*25),1.2)
ck(6/3*14,28); ck(52/4,13); ck(13/10,1.3); ck(1.12*.95,1.064); ck(math.log(1.12),.1133,.0001); ck(math.log(.95),-.0513,.0001); ck(48/40*11,13.2)
L('Az1',5,2,
 stima("Un'azienda è divisa in tante parti uguali, le azioni. Un anno fa guadagnava 1 € per azione, e un'azione costava 20 €: chi comprava pagava 20 volte quel guadagno. Oggi l'azienda guadagna 2 € per azione. Il prezzo è ancora 20 €.","Quante volte il guadagno paga chi compra oggi?",0,40,1,10,1,"volte",
  "10 volte. L'azienda guadagna il doppio, ma chi compra paga ogni euro di guadagno la metà di prima.",esito="Lo paga"),
 guarda(barre([["Un anno fa: 20 volte 1 €",[[5,'a','5']]*4,"20 €"],["Oggi: 10 volte 2 €",[[10,'m','5']]*2,"20 €"],["Se restavano 20 volte 2 €",[[10,'n','5']]*4,"40 €"],["Velonda: 16 volte 0,75 €",[[3,'g','4']]*4,"12 €"],["Velonda: 10 volte 0,90 €",[[4.5,'c','5']]*2,"9 €"]],max=40),None,None),
 fai('conto',"","","",titolo="Un'azienda di zaini",conto=[
  scrivi("Quest'anno guadagna 24 milioni, e ha 8 milioni di azioni. Quanto guadagno tocca a ogni azione?",3,"€",r=["Utile per azione","3 €"],ok="#utile per azione|24 ÷ 8|3 €",no="Dividi il guadagno di tutta l'azienda per il numero di azioni."),
  scrivi("In Borsa un'azione costa 36 €. Quante volte il suo guadagno?",12,"volte",r=["Quante volte lo paghi","12"],ok="#quante volte|36 ÷ 3|12",no="Quante volte ci stanno 3 € in 36?"),
  scrivi("L'anno dopo guadagna 30 milioni. Le azioni sono sempre 8 milioni. E adesso, a ogni azione?",3.75,"€",r=["Utile, un anno dopo","3,75 €"],ok="#utile per azione|30 ÷ 8|3,75 €\nÈ salito del 25%.\n#in più|(3,75 − 3) ÷ 3|25%",no="È la stessa divisione di prima, con 30 al posto di 24.",tol=.006),
  scrivi("Chi compra si aspetta poca altra crescita, e paga solo 8 volte. Quanto costa un'azione?",30,"€",r=["Il prezzo, un anno dopo","30 €",'tot'],ok="#il prezzo|3,75 × 8|30 €\n#prima era||36 €",no="Moltiplica i due pezzi: quanto guadagna, e quante volte lo pagano."),
  passo("Che cosa ha fatto scendere il prezzo?",[("Le volte: sono scese da 12 a 8",1),("Il guadagno: è sceso","Il guadagno per azione è salito, da 3 a 3,75 €."),("Il numero di azioni: è cambiato","Le azioni sono sempre 8 milioni.")],ok="Il guadagno è salito di un quarto, le volte sono scese di un terzo.\n#le volte|(12 − 8) ÷ 12|33%\nHa vinto il calo delle volte.")]),
 domanda("L'utile per azione è il guadagno di un anno che tocca a ogni azione. In un'azienda sale da 4 a 6 €. Intanto chi compra passa dal pagarlo 25 volte al pagarlo 20. Di quanto sale il prezzo?",
  [("Del 20%",1),("Del 50%, come l'utile","-"),("Del 30%","-")],"-","-"),
 nome("Utile per azione","-",[("un anno fa",r"\A{20}=\B{1}\times\C{20}"),("oggi",r"\A{20}=\B{2}\times\C{10}"),("Velonda",r"\A{12}=\B{0{,}75}\times\C{16}"),("con le lettere",r"\A{P}=\B{u}\times\C{M}"),("e l'utile per azione",r"\B{u}=\dfrac{\D{U}}{N}")],
  [("P","il prezzo di un'azione"),("u","l'utile per azione: quanto guadagno tocca a ognuna"),("M","il multiplo degli utili, o P/E: quante volte lo paghi"),("U","l'utile di tutta l'azienda in un anno"),("N","quante azioni esistono")],conto="Oggi lo paga",
  esame=[("utile per azione: l'utile diviso il numero di azioni","earnings per share, EPS"),("multiplo degli utili, rapporto prezzo/utili","price-to-earnings ratio, P/E"),("il multiplo scende: chi compra paga meno volte l'utile","multiple contraction, de-rating"),("il multiplo sale","multiple expansion, re-rating")]),
 piana=d3("Un'azienda guadagna 6 milioni in un anno, e ha 3 milioni di azioni. In Borsa la gente paga 14 volte quel guadagno. Quanto costa un'azione?",[("28 €",1),("84 €","-"),("7 €","-")],"-","-"),
 tosta=d3("L'utile per azione di un'azienda, cioè il guadagno che tocca a ogni azione, scende da 5 a 4 €. Eppure il prezzo sale, da 50 a 52 €. Che cosa è successo a quante volte lo pagano?",
  [("Sono salite del 30%",1),("Sono salite del 4%, come il prezzo","-"),("Sono scese, come l'utile","-")],"-","-"),
 fondo=[perche("Chi ha mosso il prezzo: l'utile o le volte?",["il prezzo è l'utile per azione per il multiplo, e l'utile è sopra zero","g è la crescita dell'utile per azione, m quella del multiplo, nello stesso periodo","i dividendi sono fuori dal conto"],
   [(r"P=u\times M","vale sempre, perché M è definito come P diviso u"),(r"\dfrac{P_1}{P_0}=(1+g)(1+m)","dividi il prezzo di oggi per quello di ieri: ogni pezzo diventa «1 più quanto è cambiato»"),(r"R=g+m+g\,m","R è quanto cambia il prezzo: moltiplichi le parentesi e togli l'1 di partenza. L'ultimo pezzo è piccolo solo se g e m sono piccoli"),(r"\ln\dfrac{P_1}{P_0}={\ln(1+g)}+{\ln(1+m)}","il **logaritmo** (ln) trasforma le moltiplicazioni in somme. Così le due parti si sommano precise, e puoi dire quanto pesa ognuna")],
   "Mettiamo un utile per azione che sale del 12% e un multiplo che scende del 5%.\n#il multiplo resta|1 − 5%|0,95\n#il prezzo|1,12 × 0,95 − 1|6,4%\n#la somma semplice|12% − 5%|7%\n#il pezzo in più|12% × (−5%)|−0,6%\nCon i logaritmi le due parti si sommano.\n#la parte dell'utile|ln(1,12)|0,1133\n#la parte del multiplo|ln(0,95)|−0,0513\n#in tutto|0,1133 − 0,0513|0,0620\n#il controllo|ln(1,064)|0,0620",
   "Se l'utile è vicino a zero il multiplo diventa enorme, e se è sotto zero non dice niente. In quei casi il prezzo si guarda con altri metri: arrivano nella lezione 5."),
  quandono("Quando comandano le volte, e quando l'utile","L'utile lo fa l'azienda. Le volte le fa chi compra e chi vende.",
   [("Guardi pochi mesi","L'utile esce poche volte l'anno. Quasi tutto quello che vedi muoversi, giorno per giorno, sono le volte."),
    ("Guardi vent'anni","Di solito conta di più l'utile: le volte non possono salire per sempre. Ma se parti da un prezzo altissimo, le volte pesano ancora."),
    ("Salgono i tassi","I titoli di Stato, cioè i prestiti fatti a uno Stato, rendono di più. Allora chi compra azioni di solito vuole pagarle meno volte. Può scendere tutto il mercato, anche se le aziende lavorano come prima."),
    ("L'utile sale solo per una vendita","Mettiamo che un'azienda guadagni 10 € per azione, ma 4 vengano da un magazzino venduto. L'anno dopo quei 4 non tornano.\n#l'utile che si ripete|10 − 4|6 €")],
   "Attenzione alla parola «volte»: non è un voto all'azienda. Dice quanto chi compra si aspetta che l'utile cresca, e quanto si fida."),
  spiega(("Di che cosa è fatto il prezzo di un'azione?",["l'utile per azione, per quante volte la gente lo paga"]),
   ("Perché l'utile può salire e il prezzo no?",["chi comprava aveva già pagato quella crescita","adesso ne aspetta di meno, e paga meno volte"]),
   ("Quando il conto non si può fare?",["quando l'azienda perde soldi","quando l'utile è quasi zero"]),
   ("Un'azienda guadagna 48 milioni e ha 40 milioni di azioni. La pagano 11 volte gli utili. Quanto costa un'azione?",r"\dfrac{48}{40}\times11","13,20 €","Prima l'utile di un'azione, poi le volte.\n#utile per azione|48 ÷ 40|1,20 €\n#il prezzo|1,20 × 11|13,20 €"))],
 adesso="Il prezzo ha due pezzi: quanto guadagna, e quante volte lo pagano.",scena=[['pila','utile × 2'],['ancora','prezzo fermo',1]],serve="Ba2.6.3",
 vero="Cerca un'azione che conosci su un sito di finanza. Trova il P/E e l'utile per azione, spesso scritto EPS. Moltiplicali: deve uscire il prezzo, o quasi. Se è molto diverso, il P/E usa l'utile di un altro anno.",fonti=[CISCO,CISCO8,CISCO25])

# ------------------------------------------------------------------ 3. più azioni, fetta più piccola
ck(100/10,10); ck(110/12,9.17,.004); ck(110/120,.917,.0004); ck(1-110/120,.083,.0004); ck(15*110/120,13.75); ck(50/25*100,200); ck(54/30*100,180); ck(54/25*100,216); ck(12/6,2)
ck(80/40,2); ck(76/36,2.11,.002); ck(2.11/2-1,.055,.0001); ck(15/21,.714,.0004); ck(15.75/22.5,.7); ck(15/22,.68,.002); ck(1.06/1.10-1,-.036,.0004); ck(40/16,2.5)
L('Az1',5,3,
 stima("Un'azienda guadagna 100 milioni di euro in un anno. È divisa in 100 milioni di parti uguali, le azioni: a ognuna tocca 1 €, cioè 100 centesimi. L'anno dopo guadagna il 10% in più. Intanto, però, ha creato il 20% di azioni in più.","Quanti centesimi toccano adesso a ogni azione?",50,150,1,92,4,"centesimi",
  "Circa 92, l'8,3% in meno. Il guadagno è cresciuto, ma le azioni sono cresciute di più.",esito="A ogni azione toccano"),
 guarda(fig('colonne',x=["prima","dopo","prima","dopo","prima","dopo"],s=[["","a",[100,110,0,0,0,0]],["","l",[0,0,100,120,0,0]],["","m",[0,0,0,0,100,0]],["","c",[0,0,0,0,0,91.7]]],et='n0',max=128,leg=[['a',"l'utile, in milioni"],['l',"le azioni, in milioni"],['m',"centesimi per azione, prima"],['c',"centesimi per azione, dopo"]],lab="L'utile sale da 100 a 110 milioni, le azioni da 100 a 120 milioni. A ogni azione toccavano 100 centesimi, ora circa 92"),None,None),
 fai('secchi',"","","",secchi=["Cresce","Uguale","Si riduce"],scene=[
  ["L'utile sale del 30%. Nessuna azione nuova",0,""],["L'utile sale del 5%, le azioni del 25%",2,""],["L'utile raddoppia, e raddoppiano anche le azioni",1,""],["I dirigenti ricevono azioni nuove in premio. L'utile è fermo",2,""],["Un socio vende le sue azioni a un altro. L'utile è fermo",1,""],["L'azienda ricompra il 10% delle sue azioni e le cancella. L'utile è fermo",0,""],["L'utile scende del 20%. Le azioni sono le stesse",2,""]]),
 domanda("Hai 100 azioni di un'azienda. Quest'anno il suo utile, cioè quello che resta dopo tutti i costi, è 50 milioni, diviso in 25 milioni di azioni. L'anno dopo l'utile è 54 milioni, ma le azioni sono 30 milioni. Quanto utile tocca alle tue 100?",
  [("180 €: 20 € in meno di prima",1),("216 €: 16 € in più di prima","-"),("200 €: come prima, le mie azioni sono le stesse","-")],"-","-"),
 nome("Diluizione","-",[("prima",r"\A{1}=\dfrac{\B{100}}{\C{100}}"),("dopo",r"\A{0{,}917}=\dfrac{\B{110}}{\C{120}}"),("con le lettere",r"\A{u}=\dfrac{\B{U}}{\C{N}}")],
  [("u","l'utile per azione, in euro"),("U","l'utile di tutta l'azienda, in milioni"),("N","quante azioni ci sono, in milioni")],conto="A ogni azione toccano",
  esame=[("diluizione: la tua fetta si riduce perché nascono azioni nuove","dilution"),("utile per azione base: con le azioni che ci sono state nell'anno","basic EPS"),("utile per azione diluito: conta anche le azioni che possono nascere","diluted EPS"),("opzioni date ai dirigenti: il diritto di comprare azioni a un prezzo già scritto","employee stock options")]),
 piana=d3("Un'azienda ha un utile di 12 milioni, diviso in 4 milioni di azioni: 3 € l'una. Crea 2 milioni di azioni nuove, e l'utile resta uguale. Quanto tocca adesso a ogni azione?",[("2 €",1),("3 €","-"),("1,50 €","-")],"-","-"),
 tosta=d3("Un'azienda annuncia: «Utile per azione in crescita». Leggi i conti. L'utile è sceso da 80 a 76 milioni. Le azioni sono scese da 40 a 36 milioni, perché l'azienda ne ha ricomprate e cancellate 4. Come sta andando?",
  [("Guadagna meno, ma divide per meno azioni",1),("Guadagna di più: lo dice l'annuncio","-"),("L'annuncio è falso: se l'utile scende, scende per tutti","-")],"-","-"),
 fondo=[perche("Come si conta un'azione che non c'è ancora?",["U è l'utile dell'anno e N la media delle azioni che ci sono state nell'anno","i dirigenti hanno n **opzioni**: ognuna dà il diritto di comprare un'azione nuova al prezzo K, già scritto","P è il prezzo medio dell'azione nell'anno, più alto di K"],
   [(r"u_{base}=\dfrac{U}{N}","l'**utile base**: conta solo le azioni che ci sono state"),(r"n\,K","se le usano tutte, l'azienda crea n azioni e incassa K per ognuna"),(r"\Delta N=n-\dfrac{n\,K}{P}=n\left(1-\dfrac{K}{P}\right)","si fa finta che con quei soldi ricompri azioni al prezzo P. Restano solo quelle in più. È il **metodo delle azioni proprie**"),(r"u_{dil}=\dfrac{U}{N+\Delta N}","l'**utile diluito**: divide anche per le azioni in più. È il più prudente")],
   "Velonda non ha opzioni: questo caso è inventato. Mettiamo che i suoi dirigenti ne abbiano 3 milioni, a 8 € l'una, con l'azione a 12 €. L'utile è 15 milioni, le azioni 20 milioni.\n#l'azienda incassa|3 × 8|24 milioni\n#ricompra|24 ÷ 12|2 milioni di azioni\n#in più restano|3 − 2|1 milione di azioni\n#utile base|15 ÷ 20|0,75 €\n#utile diluito|15 ÷ (20 + 1)|0,71 €",
   "Se K è più alto di P, nessuno usa le opzioni: comprare in Borsa costa meno. Allora non si contano. Il diluito non è mai più alto del base, perché si contano solo le azioni che riducono la fetta."),
  quandono("Da dove arrivano le azioni in più","Se nascono azioni nuove, la domanda è sempre la stessa: che cosa è entrato in cambio?",
   [("L'azienda vende azioni nuove, e i soldi rendono","L'utile può crescere più delle azioni. Allora la tua fetta è più piccola, ma pesa di più."),
    ("Un prestito che può diventare azioni","È un'**obbligazione convertibile**. Mettiamo per Velonda, che non ne ha, un prestito di 20 milioni al 5%, scambiabile con 2,5 milioni di azioni. Se succede, non paga più gli interessi. Le tasse sono il 25%.\n#interessi risparmiati|20 × 5%|1 milione\n#tolte le tasse|1 × (1 − 25%)|0,75 milioni\n#utile diluito|(15 + 0,75) ÷ (20 + 2,5)|0,70 €"),
    ("Le azioni nuove arrivano a metà anno","Si fa la media. Mettiamo 20 milioni per sei mesi e 24 per altri sei.\n#in media|(20 + 24) ÷ 2|22 milioni\n#utile per azione|15 ÷ 22|0,68 €"),
    ("L'azienda paga i dirigenti con azioni ogni anno","In cassa non esce niente, ma il conto lo pagano gli altri soci: ogni anno la loro fetta è un po' più piccola.")],
   "Se un'azienda ha anche azioni **privilegiate**, che prendono il dividendo prima delle altre, quel dividendo si toglie dall'utile prima di dividere. E quando confronti due aziende usa lo stesso numero per tutte e due: base con base, diluito con diluito."),
  spiega(("Che cos'è la diluizione?",["la tua fetta dell'azienda si riduce perché nascono azioni nuove"]),
   ("Perché l'utile sale e la mia parte no?",["l'utile si divide tra tutte le azioni","se le azioni crescono di più, a ognuna tocca di meno"]),
   ("Quando le azioni nuove non mi fanno male?",["quando i soldi che portano fanno crescere l'utile più delle azioni"]),
   ("L'utile sale del 6% e le azioni del 10%. Di quanto cambia l'utile per azione?",r"\dfrac{1{,}06}{1{,}10}-1","−3,6%","Dividi l'utile nuovo per le azioni nuove, partendo da 1.\n#quello che resta|1,06 ÷ 1,10|0,964\n#il cambiamento|0,964 − 1|−3,6%"))],
 adesso="L'azienda guadagna di più. Prima di festeggiare conto in quanti siamo.",scena=[['torta','più grande'],['tavoloRiunioni','più soci',1]],serve="Az1.5.2",
 vero="Cerca i conti di un'azienda in Borsa. In fondo al conto economico trovi «utile base per azione» e «utile diluito per azione». Guarda di quanto sono diversi, e confronta il numero di azioni con quello dell'anno prima.",fonti=[IAS33])

# ------------------------------------------------------------------ 4. dieci volte o venti: conta quanto cresce
ck(1.2**4,2.0736,1e-6); ck(20/1.2,16.7,.04); ck(20/1.44,13.9,.02); ck(20/1.728,11.6,.03); ck(20/2.0736,9.6,.05); ck(20.736-20,.74,.005); ck(4*.74,2.96); ck((20-14.4)/20,.28)
ck(18/1.09**5,11.7,.01); ck(18/1.08**5,12.25,.01); ck(12*1.15**3,18.25,.01); ck(12*1.15**2,15.87,.01); ck(30/2,15); ck(24/3,8); ck(2*1.25**2*12,37.5); ck(37.5/45-1,-.1667,.0001); ck(.125*.4,.05); ck((126*.125-15)/15,.05)
L('Az1',5,4,
 scommetti("Due aziende inventate guadagnano 1 € per azione, cioè per ogni parte in cui sono divise. Nella prima un'azione costa 10 €, e il guadagno resta fermo. Nella seconda costa 20 €, e il guadagno cresce del 20% l'anno.","Tra quattro anni, quale prezzo sarà più basso, rispetto al guadagno di un anno?",
  ["I 10 € della prima","I 20 € della seconda","Saranno uguali"],1,
  "I 20 € della seconda: 9,6 volte. Quelli della prima restano 10 volte. Ma solo se la crescita dura.",esito="Il più basso sarà"),
 guarda(fig('tabella',righe=[["Quando","Utile","20 € sono","10 € sono"],["oggi","1 €","20","10"],["1 anno","1,20 €","16,7","10"],["2 anni","1,44 €","13,9","10"],["3 anni","1,73 €","11,6","10"],["4 anni","2,07 €","9,6","10"]]),None,None),
 fai('leva',"","","",parti=[
  dict(x="",meta="",fatto="Con il 9% ci vogliono quasi cinque anni. Con meno crescita ce ne vogliono di più, e in cinque anni può succedere di tutto.",
   leva=dict(comandi=[dict(id='g',nome="Crescita ogni anno",min=0,max=25,step=1,da=2,u='+p')],calc=dict(e="(1+g/100)^5",v="18/(1+g/100)^5"),val=[["Utile tra 5 anni","e","e2"],["I tuoi 18 € sono, in volte","v","n1"]],ok="v<=12&g<=9",a=dict(g=9),
    fig=fig('linee',x=[0,5],y=[4,20],s=[["","n",[[0,12],[5,12]]],["","m","18/(1+g/100)^x"]],punti=[[5,1,"{y|n1}"]],xl=[[0,"oggi"],[5,"tra 5 anni"]],leg=[['m',"quante volte l'utile sono i tuoi 18 €"],['n',"l'altra azione: sempre 12 volte"]],lab="Quante volte l'utile sono 18 euro, anno per anno, contro le 12 volte dell'altra azione")))
  ,dict(x="",meta="",fatto="Chi paga 18 volte ha già pagato quasi tre anni di crescita. Se si ferma prima, la perdita è sua.",
   leva=dict(comandi=[dict(id='k',nome="Anni di crescita",min=0,max=6,step=1,da=1,u='n0')],calc=dict(p="12*1.15^k",g="12*1.15^k-18"),val=[["Adesso l'azione costa","p","e2"],["Guadagni o perdi","g","+e2"]],ok="p>=18&k<=3",a=dict(k=3),
    fig=barre([["L'hai pagata",[[18,'n']],"18 €"],["Adesso costa",[["min(p,18)",'m'],["max(0,p-18)",'a'],["max(0,18-p)",'c']],"{p|e2}"]],max=28,leg=[['m',"quello che ti resta"],['c',"quello che perdi"],['a',"quello che guadagni"]])))]),
 domanda("Un'acciaieria guadagna 5 € per azione: è l'anno migliore della sua storia. L'azione costa 30 €. Chi la studia prevede che l'anno prossimo guadagnerà 2 €. Un amico dice: «Costa solo 6 volte l'utile, è regalata». Che cosa gli rispondi?",
  [("Sull'utile previsto sono 15 volte",1),("Hai ragione: sotto 10 volte costa sempre poco","-"),("No: sono 30 volte l'utile","-")],"-","-"),
 nome("P/E atteso","-",[("oggi",r"\C{20}=\dfrac{\A{20}}{\B{1}}"),("sull'utile tra un anno",r"\C{16{,}7}=\dfrac{\A{20}}{\B{1{,}20}}"),("con le lettere",r"\C{M_1}=\dfrac{\A{P}}{\B{u_1}}")],
  [("P","il prezzo di oggi"),("u_1","l'utile per azione previsto per l'anno prossimo"),("M_1","quante volte paghi quell'utile")],ritorno="Tra quattro anni i 20 € saranno 9,6 volte l'utile, contro 10. Solo se la previsione si avvera.",
  esame=[("P/E sull'utile dell'ultimo anno","trailing P/E"),("P/E sull'utile previsto","forward P/E, leading P/E"),("quota distribuita: la parte dell'utile che va ai soci come dividendo","payout ratio"),("quota trattenuta: la parte che resta in azienda","retention ratio"),("crescita che l'azienda si paga da sola","sustainable growth rate")]),
 piana=d3("Un'azione costa 24 €. Quest'anno l'azienda guadagna 2 € per azione. L'anno prossimo, secondo chi la studia, ne guadagnerà 3. Quante volte paghi l'utile dell'anno prossimo?",[("8 volte",1),("12 volte","-"),("4,8 volte","-")],"-","-"),
 tosta=d3("Compri a 45 € un'azione che guadagna 2 € l'anno. L'utile cresce del 25% per due anni, poi si ferma. A quel punto la gente la paga solo 12 volte l'utile. Quanto costa?",[("37,50 €: ne hai persi 7,50",1),("70,31 €: ne hai guadagnati 25,31","-"),("36 €: ne hai persi 9","-")],"-","-"),
 fondo=[perche("Da dove viene la crescita?",["U è l'utile di un anno, B il **patrimonio netto**: quello che resta ai soci, tolti i debiti","b è la **quota trattenuta**: la parte dell'utile che resta in azienda. Il resto va ai soci","il **ROE** è U diviso B. Resta uguale, anche sui soldi nuovi","l'azienda non crea azioni, e i debiti crescono al passo del patrimonio"],
   [(r"\Delta B=b\,U","l'azienda tiene b dell'utile, e i soldi dei soci crescono di quella cifra"),(r"\Delta U=ROE\times b\,U","i soldi nuovi rendono come quelli vecchi: l'anno dopo c'è questo utile in più"),(r"g=\dfrac{\Delta U}{U}=ROE\times b","dividi per l'utile di partenza: è la crescita che l'azienda si paga da sola"),(r"b=1-d","d è la **quota distribuita**, cioè la parte che va in dividendi. Se distribuisci tutto, b è zero e non cresci")],
   "Prova con Velonda, azienda inventata. Mettiamo un utile di 15 milioni e un patrimonio di 120, con il 60% dell'utile versato ai soci.\n#il ROE|15 ÷ 120|12,5%\n#trattiene|15 × (1 − 60%)|6 milioni\n#rendono|6 × 12,5%|0,75 milioni\n#la crescita|0,75 ÷ 15|5%\n#con la formula|12,5% × 40%|5%",
   "Chi cresce di più deve trovare altri soldi: debiti nuovi o azioni nuove. Oppure deve far rendere di più quelli che ha, ma il ROE non può salire per sempre."),
  quandono("Quando un P/E basso inganna","Il P/E ha due numeri, e quello sotto può essere strano. Prima di fidarti, guarda che utile è.",
   [("L'anno migliore di una ciclica","Una **ciclica** vende molto meno quando l'economia va male. Nell'anno buono l'utile è gonfio, e il P/E sembra basso proprio quando sta per scendere."),
    ("Un guadagno che non si ripete","Un'azione costa 36 € e guadagna 9 €, ma 5 vengono da un terreno venduto.\n#come lo leggi|36 ÷ 9|4 volte\n#senza il terreno|36 ÷ (9 − 5)|9 volte"),
    ("Due P/E di anni diversi","Uno usa l'utile dell'anno passato, l'altro quello previsto. Se l'utile cresce, il secondo è sempre più basso: confronta passato con passato, previsto con previsto."),
    ("Una crescita comprata cara","Per far crescere l'utile servono soldi. Se quei soldi rendono meno di quanto chiedono i soci, l'azienda cresce, ma il suo valore può scendere."),
    ("La crescita rallenta","L'utile sale ancora, ma meno di quanto la gente aveva pagato. Il P/E scende, e il prezzo può scendere con lui.")],
   "Anche un P/E alto può ingannare: se l'utile di quest'anno è crollato per un solo brutto anno, il numero esplode, e l'azienda può essere la stessa di prima."),
  spiega(("Che cos'è il P/E atteso?",["il prezzo di oggi diviso l'utile previsto per l'anno prossimo"]),
   ("Perché 20 volte può costare meno di 10?",["se l'utile cresce, lo stesso prezzo pesa ogni anno di meno"]),
   ("Quando un P/E basso è una trappola?",["quando l'utile sta per scendere","quando dentro c'è un guadagno che non torna"]),
   ("Un'azione costa 33 €. L'utile è 2 € e cresce del 10% l'anno. Quante volte paghi l'utile previsto tra un anno?",r"\dfrac{33}{2\times1{,}10}","15 volte","Prima l'utile dell'anno prossimo, poi la divisione.\n#l'utile previsto|2 × 1,10|2,20 €\n#quante volte|33 ÷ 2,20|15"))],
 adesso="Costa poco o tanto? Prima guardo quanto cresce, e per quanti anni.",scena=[['lumaca','sempre 1 €'],['razzo','+20% l\'anno',1]],serve="Az1.5.2",
 vero="Cerca un'azione su un sito di finanza e trova due numeri: il P/E e il P/E atteso, spesso chiamato «forward P/E». Se il secondo è più basso, chi studia l'azienda prevede un utile in crescita.")

# ------------------------------------------------------------------ 5. quando il P/E non funziona: vendite e patrimonio
ck(60/40,1.5); ck(60/-4,-15); ck(60/-1,-60); ck(300/20,15); ck(12/15,.8); ck(120/20,6); ck(12/6,2); ck(60/(40*.1),15); ck(12/4,3); ck(500-460,40); ck(36/40,.9); ck(36/(40-10),1.2); ck((25+15+5-10+10)/5,9); ck(90/9,10); ck(90/25,3.6)
ck(100/(50*.2),10); ck(50/(50*.02),50); ck(42/30,1.4); ck(30/42,.71,.005); ck(90/15,6); ck(6/30,.2); ck(16*.125,2); ck(16*.05,.8); ck(20*.2,4); ck(20*.075,1.5); ck(240/20,12); ck(48/16,3); ck(48/120,.4)
L('Az1',5,5,
 scommetti("Una giovane azienda inventata affitta bici elettriche. Comprarla tutta costa 60 milioni di euro. Quest'anno ha perso 4 milioni: non c'è un guadagno da guardare.","Per capire se 60 milioni sono tanti, con che cosa li confronti?",
  ["Con i soldi che ha perso","Con le sue vendite di un anno","Con quanto costava un anno fa"],1,
  "Con le vendite: quelle ci sono anche quando l'azienda perde. Da sole, però, non bastano.",esito="Li confronti"),
 guarda(fig('foglio',titolo="Velonda",schermo=["20 milioni di azioni","12 €","il prezzo di un'azione"],righe=[["Utile per azione","0,75 €"],["Prezzo ÷ utile, P/E","16",'tot'],["Vendite per azione","15 €"],["Prezzo ÷ vendite, P/S","0,8",'tot'],["Patrimonio per azione","6 €"],["Prezzo ÷ patrimonio, P/B","2",'tot']]),None,None),
 fai('abbina',"","","",coppie=[
  ["Una banca che presta alle famiglie","Quanto possiede, tolti i debiti","La sua merce sono i soldi. Quello che conta è quanti ne ha di suoi, e se i prestiti tornano."],
  ["Un'app nata da due anni, che perde soldi","Le vendite di quest'anno","L'utile non c'è ancora. Le vendite sì, e dicono se qualcuno la vuole."],
  ["Un'acciaieria, un anno ricca e uno in perdita","L'utile medio di tanti anni","Un anno solo inganna: quello ricco la fa sembrare economica, quello brutto non dà un numero."],
  ["Supermercati, quasi lo stesso utile ogni anno","L'utile di quest'anno","Se l'utile è regolare, il P/E funziona bene."],
  ["Un'azienda che chiude e vende i suoi palazzi","Quanto resta, venduto tutto e pagati i debiti","Non guadagnerà più niente. Contano solo i soldi che restano ai soci alla fine."]]),
 domanda("Due aziende vendono per 50 milioni l'anno. Alfa fa programmi per computer: di ogni 100 € che incassa, ne guadagna 20. Beta vende cibo, e ne guadagna 2. Comprare tutta Alfa costa 100 milioni, tutta Beta 50. Quale paghi meno volte il suo guadagno?",
  [("Alfa: 10 volte",1),("Beta: una volta sola","-"),("Uguale: vendono lo stesso","-")],"-","-"),
 nome("P/S e P/B","-",[("prezzo e vendite, Velonda",r"\D{0{,}8}=\dfrac{\A{12}}{\B{15}}"),("con le lettere",r"\D{P/S}=\dfrac{\A{P}}{\B{s}}"),("prezzo e patrimonio, Velonda",r"\D{2}=\dfrac{\A{12}}{\C{6}}"),("con le lettere",r"\D{P/B}=\dfrac{\A{P}}{\C{b}}")],
  [("P","il prezzo di un'azione"),("s","i ricavi per azione: le vendite di un anno, divise per il numero di azioni"),("b","il patrimonio netto per azione: quello che resta ai soci, diviso per il numero di azioni")],ritorno="Per l'azienda in perdita usi le vendite: 60 ÷ 40 = 1,50 € per ogni euro venduto.",
  esame=[("prezzo su patrimonio netto","price-to-book ratio, P/B"),("prezzo su ricavi","price-to-sales ratio, P/S"),("prezzo su cassa","price-to-cash-flow ratio, P/CF"),("patrimonio netto per azione","book value per share")]),
 piana=d3("Tolti i debiti, ai soci di un'azienda resta un patrimonio di 30 € per azione. Un'azione costa 42 €. Quante volte paghi il patrimonio?",[("1,4 volte",1),("12 volte","-"),("0,71 volte","-")],"-","-"),
 tosta=d3("Una giovane azienda in perdita costa 90 milioni e vende per 30 milioni l'anno. Tu pagheresti al massimo 15 volte l'utile. Se le vendite restano queste, quanto dovrà guadagnare di ogni 100 € venduti?",[("20 €",1),("6 €","-"),("33 €","-")],"-","-"),
 fondo=[perche("Perché un'azienda ha un P/B alto e un'altra basso?",["P è il prezzo di un'azione, u l'utile, b il patrimonio netto, s i ricavi: tutti per azione","il **ROE** è u diviso b: quanto rendono i soldi dei soci","il margine m è u diviso s: quanto resta di ogni euro venduto","l'utile è sopra zero"],
   [(r"\dfrac{P}{b}=\dfrac{P}{u}\times\dfrac{u}{b}","moltiplichi e dividi per u: il risultato non cambia"),(r"P/B=P/E\times ROE","chi fa rendere di più i soldi dei soci ha un P/B più alto, a parità di P/E"),(r"\dfrac{P}{s}=\dfrac{P}{u}\times\dfrac{u}{s}","lo stesso trucco, con le vendite al posto del patrimonio"),(r"P/S=P/E\times m","chi tiene di più di ogni euro venduto ha un P/S più alto")],
   "Pedalta e Nordciclo sono inventate come Velonda, e fanno bici. Mettiamo che i soldi dei soci rendano il 12,5% a Velonda, il 20% a Pedalta e il 7% a Nordciclo.\n#Velonda, P/B|16 × 12,5%|2\n#Pedalta, P/B|20 × 20%|4\n#Nordciclo, P/B|10 × 7%|0,7\nAdesso il margine. Mettiamo 5% per Velonda, 7,5% per Pedalta, 4% per Nordciclo.\n#Velonda, P/S|16 × 5%|0,8\n#Pedalta, P/S|20 × 7,5%|1,5\n#Nordciclo, P/S|10 × 4%|0,4\nPedalta costa di più su tutti i metri, ma guadagna di più su ogni euro.",
   "Un P/B alto con un ROE basso è il caso da guardare meglio: paghi tanto un patrimonio che rende poco. Un ROE può però essere alto solo per i tanti debiti."),
  quandono("Quando ogni metro aiuta, e quando inganna","Nessun metro basta da solo. Ognuno nasconde qualcosa.",
   [("P/B, il patrimonio","Aiuta con banche e assicurazioni. Inganna con chi vive di idee: un marchio costruito in casa di solito non è scritto nel patrimonio."),
    ("P/S, le vendite","Aiuta quando l'utile non c'è. Inganna perché non vede i costi e i debiti: due aziende con le stesse vendite possono finire una ricca e una fallita."),
    ("P/CF, i soldi entrati in cassa","È il prezzo diviso la cassa prodotta in un anno dal lavoro dell'azienda. Mettiamo che per Velonda siano 20 milioni, e che tutte le azioni ne costino 240.\n#P/CF|240 ÷ 20|12\nLa cassa è più difficile da abbellire dell'utile. Può però salire per un anno solo, se l'azienda paga i fornitori più tardi."),
    ("Il patrimonio sotto zero","Se i debiti superano quello che l'azienda possiede, il P/B è negativo e non dice niente, come il P/E di chi perde.")],
   "In tutti i casi confronti aziende che fanno lo stesso mestiere. Una banca e un'app non si misurano con lo stesso numero."),
  spiega(("Che cosa dicono P/S e P/B?",["P/S: quanto paghi ogni euro di vendite","P/B: quanto paghi ogni euro di patrimonio"]),
   ("Perché il P/E non va bene per chi perde?",["l'utile è sotto zero","un numero di volte negativo non si può confrontare"]),
   ("Quando un P/S basso inganna?",["quando di ogni euro venduto non resta quasi niente"]),
   ("Un'azienda costa 48 milioni. Vende per 120 e ha un patrimonio di 16. Quanto fanno P/S e P/B?",r"\dfrac{48}{120}\qquad\dfrac{48}{16}","0,4 e 3","Il prezzo sta sempre sopra. Sotto cambia che cosa guardi.\n#P/S|48 ÷ 120|0,4\n#P/B|48 ÷ 16|3"))],
 adesso="Prima guardo che azienda è. Poi scelgo il metro.",scena=[['bici','perde soldi'],['metro','quale uso?',1]],serve="Az1.5.2",
 vero="Cerca una banca e un'azienda di tecnologia su un sito di finanza. Per tutte e due leggi P/E, P/B e P/S. Quale numero è più diverso, e perché? Se il P/E manca, di solito l'azienda ha perso soldi.")

# ------------------------------------------------------------------ 6. tutta l'azienda: azioni, più debiti, meno cassa
ck(20*12+80-20,300); ck(300/30,10); ck(210+200-30,380); ck(380/47.5,8); ck((16-10)/10,.6); ck((10-8)/8,.25); ck((210-(380*.8-170))/210,.362,.0001); ck(90+30+16-10,126); ck(126/18,7); ck(90/18,5)
ck((60+70-10)/15,8); ck(60/10,6); ck(60/5,12); ck(65+25-5,85); ck((450-120+30)/20,18); ck((300+250-30)/40,13); ck((24-200*.05)*.75,10.5); ck(300-200+20,120); ck(120/10.5,11.43,.005); ck((9.67*30-60)/20,11.5,.006); ck(170/15,11.33,.004); ck((150+60-30)/20,9)
L('Az1',5,6,
 stima("Vuoi comprare tutta Velonda, azienda inventata che fa bici. Tutte le sue parti, le **azioni**, costano insieme 240 milioni di euro. Velonda deve 80 milioni alle banche, e ha 20 milioni in cassa.","Quanti milioni ti costa davvero?",200,400,10,300,5,"milioni",
  "300 milioni. Paghi le azioni e ti prendi i debiti. Però anche i soldi in cassa diventano tuoi.",esito="Ti costa"),
 guarda(fig('cascata',r=[["Le azioni",240,'a'],["I debiti con le banche",80,'c'],["Azioni e debiti",'tot','l'],["I soldi in cassa",-20,'m'],["Il conto vero",'tot','g']],u='n0'),None,None),
 fai('documento',"","","",parti=[
  dict(x="",meta="",fatto="Due prestiti si aggiungono, la cassa si toglie. Tutto il resto fa parte del lavoro di ogni giorno.",
   indizi=dict(titolo="Biscotti Alba, i conti di fine anno",righe=[
    ["Prestito della banca","30 milioni",1,"Ci paga gli interessi, e chi compra l'azienda se lo prende. Si aggiunge."],
    ["Fatture dei fornitori","9 milioni",0,"Sono farina e burro da pagare. Niente interessi: si saldano con i biscotti che vende."],
    ["Obbligazioni","16 milioni",1,"Sono un prestito anche queste, diviso tra tanti investitori. Si aggiungono."],
    ["Forni e capannone","35 milioni",0,"Servono a fare i biscotti. Chi compra le azioni li sta già pagando."],
    ["Soldi sul conto","10 milioni",1,"Diventano di chi compra. Si tolgono."],
    ["Stipendi del mese","2 milioni",0,"Sono una spesa di tutti i giorni, non un prestito."]])),
  dict(x="",meta="",fatto="Con le azioni allo stesso prezzo, chi ha più debiti costa di più.",titolo="Comprare tutta Biscotti Alba",conto=[
   scrivi("Quanti milioni deve in tutto, tra banca e obbligazioni?",46,"milioni",r=["Debiti finanziari","46 milioni"],ok="#i due prestiti, in milioni|30 + 16|46",no="Somma i due prestiti che hai trovato nella pagina."),
   scrivi("Le azioni costano 90 milioni, e in cassa ce ne sono 10. Quanto costa tutta l'azienda?",126,"milioni",r=["Tutta l'azienda","126 milioni",'tot'],ok="#in milioni|90 + 46 − 10|126",no="Parti dalle azioni. Aggiungi i 46 milioni di debiti, poi togli la cassa."),
   scrivi("Prima di ammortamenti, interessi e tasse guadagna 18 milioni l'anno: è l'EBITDA. Quante volte lo paghi?",7,"volte",r=["Quante volte l'EBITDA","7"],ok="#quante volte|126 ÷ 18|7",no="Quante volte ci stanno 18 milioni in 126?"),
   passo("Una rivale ha azioni per 90 milioni e lo stesso EBITDA, 18 milioni. Non ha debiti e non ha cassa. Quale paghi di meno?",[("La rivale: 5 volte l'EBITDA",1),("Uguale: le azioni costano lo stesso","Le azioni sì. Ma con Biscotti Alba ti prendi anche i debiti."),("Biscotti Alba: ha soldi in cassa","Ha 10 milioni in cassa, ma ne deve 46.\n#in più, da coprire|46 − 10|36")],ok="La rivale costa solo le sue azioni.\n#quante volte|90 ÷ 18|5")])]),
 domanda("Salto e Scatto hanno palestre. Le azioni costano 60 milioni, 12 volte l'utile, per tutte e due. Prima di ammortamenti, interessi e tasse Salto guadagna 10 milioni, senza debiti né cassa. Scatto 15, ma ha 70 milioni di debiti e 10 in cassa. Con i debiti, chi costa meno volte quel guadagno?",
  [("Salto: 6 volte",1),("Scatto: 4 volte","-"),("Uguale: 12 volte tutte e due","-")],"-","-"),
 nome("Valore d'impresa","-",[("tutta Velonda, in milioni",r"\A{300}=\B{240}+\C{80}-\D{20}"),("con le lettere",r"\A{EV}=\B{E}+\C{D}-\D{C}"),("quante volte l'EBITDA",r"\E{10}=\dfrac{\A{300}}{30}"),("con le lettere",r"\E{m}=\dfrac{\A{EV}}{EBITDA}")],
  [("EV","il valore d'impresa, dall'inglese «enterprise value»"),("E","quanto costano tutte le azioni"),("D","i debiti finanziari: quelli su cui si pagano interessi"),("C","i soldi in cassa"),("m","quante volte paghi l'EBITDA, il guadagno prima di ammortamenti, interessi e tasse")],conto="Ti costa",
  esame=[("valore d'impresa","enterprise value, EV"),("debito netto: i debiti finanziari meno la cassa","net debt"),("multiplo dell'EBITDA","EV/EBITDA"),("aziende simili, usate per il confronto","comparables, peer group")]),
 piana=d3("Tutte le azioni di un'azienda costano 65 milioni di euro. L'azienda ha 25 milioni di prestiti e 5 milioni in cassa. Quanto costa comprarla tutta, contando anche debiti e cassa?",[("85 milioni",1),("95 milioni","-"),("45 milioni","-")],"-","-"),
 tosta=d3("Stimi che un'azienda intera, debiti compresi e tolta la cassa, valga 450 milioni di euro. Deve 120 milioni alle banche, e ne ha 30 in cassa. Le azioni sono 20 milioni. Quanto vale una sola azione, secondo la tua stima?",[("18 €",1),("22,50 €","-"),("15 €","-")],"-","-"),
 fondo=[perche("Perché i debiti spostano il P/E e non l'altro numero?",["V è quanto vale l'attività intera, e qui non cambia se cambiano i debiti","D sono i debiti finanziari, C la cassa, i il tasso di interesse","O è il **risultato operativo**: quello che resta delle vendite dopo costi e ammortamenti, prima di interessi e tasse","t è l'aliquota delle tasse"],
   [(r"E=V-D+C","ai soci resta il valore dell'attività, meno i debiti, più la cassa"),(r"U=(O-i\,D)(1-t)","l'utile è quello che resta dopo gli interessi e le tasse"),(r"\dfrac{E}{U}=\dfrac{V-D+C}{(O-i\,D)(1-t)}","è il P/E: D sta sopra e sotto, quindi se cambiano i debiti cambia anche lui"),(r"\dfrac{E+D-C}{EBITDA}=\dfrac{V}{EBITDA}","sopra i debiti si cancellano. Questo rapporto non dipende da chi ha messo i soldi")],
   "Prova con Velonda. Mettiamo che l'attività valga sempre 300 milioni, con un risultato operativo di 24, interessi al 5% e tasse al 25%. Velonda prende altri 120 milioni in prestito e li dà ai soci. I debiti salgono da 80 a 200, la cassa resta 20.\n#le azioni valgono|300 − 200 + 20|120\n#gli interessi|200 × 5%|10\n#l'utile|(24 − 10) × (1 − 25%)|10,5\n#il P/E|120 ÷ 10,5|11,4\n#il valore d'impresa sull'EBITDA|(120 + 200 − 20) ÷ 30|10\nIl P/E scende da 16 a 11,4, e l'azienda fa le stesse bici.",
   "È un modello. Nella realtà gli interessi fanno pagare meno tasse, e questo alza un po' il valore. Troppi debiti però lo abbassano, perché l'azienda può fallire. Quindi anche V si muove, ma molto meno del P/E."),
  quandono("Come si sceglie con chi confrontarla, senza barare","Il numero di volte serve solo se lo metti accanto a quello di aziende simili. E le simili le scegli tu.",
   [("Scegli solo la rivale che ti fa comodo","Mettiamo che Pedalta, altra azienda inventata di bici, costi 11,33 volte l'EBITDA, e Nordciclo 8. Velonda ne ha 30 milioni, e 60 di debiti tolta la cassa.\n#solo con Pedalta|(11,33 × 30 − 60) ÷ 20|14 €\n#solo con Nordciclo|(8 × 30 − 60) ÷ 20|9 €\nPrima si scrive la lista, poi si guardano i numeri."),
    ("Una delle simili ha un numero strano","Prova con cinque aziende a 7, 8, 9, 10 e 41 volte.\n#la media|(7 + 8 + 9 + 10 + 41) ÷ 5|15\nNessuna delle prime quattro ci somiglia. Meglio la **mediana**, il numero che sta a metà della fila: 9."),
    ("Le macchine si consumano in fretta","L'EBITDA non toglie gli ammortamenti. Chi deve rifare gli impianti ogni tre anni sembra economico, e non lo è. Allora si divide per il risultato operativo.\n#Velonda|300 ÷ 24|12,5"),
    ("Ci sono altri che vengono prima di te","Alcune aziende hanno azioni privilegiate, pagate prima delle altre, o soci esterni in una società che controllano. Anche quelle parti si aggiungono. Prova con 500 di azioni, 150 di debiti, 30 di privilegiate, 20 dei soci esterni e 50 in cassa.\n#in milioni|500 + 150 + 30 + 20 − 50|650"),
    ("L'azienda paga affitti lunghi","Dal 2019, nei conti scritti con le regole internazionali, gli affitti oltre i dodici mesi di solito compaiono tra i debiti. Una catena di negozi sembra più indebitata di prima: usa le stesse regole per tutte."),
    ("È una banca","Per lei i debiti sono la merce: raccoglie soldi e li presta. Il valore d'impresa qui non si usa.")],
   "Sopra e sotto devono esserci le stesse persone. Il prezzo delle azioni va con l'utile, che è dei soci. Il valore d'impresa va con l'EBITDA, che paga soci e banche."),
  spiega(("Che cos'è il valore d'impresa?",["quanto costano le azioni, più i debiti finanziari, meno i soldi in cassa"]),
   ("Perché si toglie la cassa?",["chi compra l'azienda si prende anche quei soldi","può usarli subito per ridare una parte dei debiti"]),
   ("Quando il P/E inganna?",["quando confronti due aziende con debiti molto diversi"]),
   ("Le azioni di un'azienda costano 150 milioni, i debiti finanziari sono 60, la cassa 30, l'EBITDA 20. Quante volte paghi l'EBITDA?",r"\dfrac{150+60-30}{20}","9 volte","Prima quanto costa tutta, poi la divisione.\n#tutta l'azienda|150 + 60 − 30|180\n#quante volte|180 ÷ 20|9"))],
 adesso="Azioni, più prestiti, meno cassa: così so quanto costa tutta.",scena=[['fabbrichetta','azioni: 240'],['banca','debiti: 80'],['cassaforte','cassa: 20',1]],serve="Az1.5.4",
 vero="Cerca un'azienda che conosci su un sito di finanza. Trova la capitalizzazione e il «valore d'impresa», spesso scritto «Enterprise Value». Se il secondo è molto più alto, l'azienda ha più debiti che soldi in cassa. Se è più basso, è il contrario.",fonti=[IFRS16])

# ------------------------------------------------------------------ 7. un euro domani, un euro ogni anno, un euro che cresce
ck(1/1.1,.91); ck(1/1.21,.83); ck(1/1.331,.75); ck(1/1.1**10,.39); ck(1/.1,10); ck(1/(.10-.05),20); ck(1/(.10-.04),16.67); ck(.48/(.09-.05),12); ck(.48/(.09-.04),9.6); ck(.48/.09,5.33); ck((20-16.67)/20,.167,.0006)
ck(sum(1.05**(k-1)/1.10**k for k in range(1,1500)),20); ck(sum(.48*1.05**(k-1)/1.09**k for k in range(1,1500)),12)   # la seconda strada: sommando gli anni uno per uno
ck(2/(.08-.04),50); ck(2/(.08-.055),80); ck(2/(.08-.045),57.14); ck(2/.08,25); ck(2/(.08-.005),26.67); ck(2/(.08-.06),100); ck(2.4/(.08-.02),40); ck(2.4/.08,30); ck(2.4/.10,24); ck(4.9/.07,70); ck(4.9*7,34.3); ck(4.9/1.07,4.58); ck(.07-1/25,.03); ck(1500/.06,25000); ck(1500/.08,18750); ck(2/.10,20); ck(1/.04,25)
ck(.48/1.09,.4404,.0001); ck(1.05/1.09,.9633,.0001); ck(.6*15/.6,15); ck(.60/(.09-.05),15); ck(.60/(.09-.03),10); ck(1.05**100,131.5,.01); ck(1.02**100,7.24,.01); ck(.45*1.05/.04,11.81); ck(2.7/.09,30); ck(.48/.05,9.6); ck(.48/.06,8)
L('Az1',5,7,
 stima("Immagina un foglio che ti paga 1 € tra un anno. Poi ti paga ogni anno, per sempre, e ogni volta il 5% in più. Tu, con altri investimenti rischiosi uguali, puoi guadagnare il 10% l'anno.","Quanti euro lo paghi al massimo, oggi?",0,50,1,20,2,"€",
  "20 €. Se ti pagasse sempre 1 €, senza crescere, ne varrebbe 10. La crescita raddoppia il prezzo.",esito="Vale"),
 guarda(barre([["1 € una volta sola, tra un anno",[[.91,'l']],"0,91 €"],["1 € ogni anno, sempre uguale",[[10,'a']],"10 €"],["1 € che cresce del 4%",[[10,'a'],[6.67,'g']],"16,67 €"],["1 € che cresce del 5%",[[10,'a'],[10,'g']],"20 €"],["Velonda, se cresce del 5%",[[5.33,'a'],[6.67,'g']],"12 €"],["Velonda, se cresce del 4%",[[5.33,'a'],[4.27,'g']],"9,60 €"]],max=20,leg=[['l',"un pagamento solo"],['a',"quanto vale senza crescita"],['g',"quanto paghi la crescita"]]),None,None),
 fai('leva',"","","",parti=[
  dict(x="",meta="",fatto="Chi spende 50 € deve credere a una crescita del 4% l'anno, per sempre. Il prezzo da solo non lo dice.\n#con il 4%|2 ÷ (8% − 4%)|50 €",
   leva=dict(comandi=[dict(id='g',nome="Crescita ogni anno",min=0,max=6.5,step=.5,da=0,u='p1')],calc=dict(d="8-g",v="200/(8-g)"),val=[["8% meno la crescita","d","p1"],["Oggi l'azione vale","v","e2"]],ok="v>=50&g<=4",a=dict(g=4),
    fig=fig('linee',x=[0,6.5],y=[0,140],s=[["","g","200/(8-x)"]],yl=[[50,"quello che costa: 50 €"]],punti=[["g",0,"{y|e0}"]],xl=[[0,"cresce 0%"],[3,"3%"],[6.5,"6,5%"]],leg=[['g',"quanto vale oggi, per ogni crescita"]],lab="Il valore di un'azione che paga 2 euro, per ogni crescita da 0 a 6,5 per cento: sale piano, poi sempre più in fretta")))
  ,dict(x="",meta="",fatto="È bastato un punto di crescita in meno.\n#con il 4,5%|2 ÷ (8% − 4,5%)|57,14 €\n#hai perso|80 − 57,14|22,86 €",
   leva=dict(comandi=[dict(id='g',nome="Crescita vera",min=0,max=6.5,step=.5,da=5.5,u='p1')],calc=dict(v="200/(8-g)",q="80-v"),val=[["Oggi l'azione vale","v","e2"],["Hai perso","max(0,q)","e2"]],ok="q>=20&g>=4.5",a=dict(g=4.5),
    fig=barre([["L'hai pagata",[[80,'n']],"80 €"],["Oggi vale",[["min(v,80)",'m'],["max(0,v-80)",'a'],["max(0,80-v)",'c']],"{v|e2}"]],max=134,leg=[['m',"quello che ti resta"],['c',"quello che hai perso"],['a',"quello che guadagni"]])))]),
 domanda("Un'azione pagherà 2,40 € tra un anno: è il dividendo, la parte degli utili che va ai soci. Mettiamo che poi cresca del 2% l'anno, per sempre. Tu vuoi guadagnare l'8% l'anno. Quanto la paghi, al massimo?",
  [("40 €",1),("30 €","-"),("24 €","-")],"-","-"),
 nome("Rendimento richiesto e valore attuale","-",[("1 € tra un anno",r"\A{0{,}91}=\dfrac{\B{1}}{1+\C{10\%}}"),("1 € fisso, per sempre",r"\A{10}=\dfrac{\B{1}}{\C{10\%}}"),("1 € che cresce",r"\A{20}=\dfrac{\B{1}}{\C{10\%}-\D{5\%}}"),("con le lettere",r"\A{P}=\dfrac{\B{D_1}}{\C{r}-\D{g}}")],
  [("P","quanto lo paghi oggi, al massimo"),("D_1","il pagamento che arriva tra un anno"),("r","il rendimento richiesto: quanto vuoi guadagnare in un anno"),("g","di quanto cresce il pagamento, ogni anno e per sempre")],conto="Vale",
  esame=[("valore attuale; portare una somma a oggi si dice scontare","present value, discounting"),("rendimento richiesto","required return, cost of equity"),("rendita perpetua: un pagamento che non finisce mai","perpetuity, growing perpetuity"),("modello di Gordon: il dividendo cresce sempre uguale","Gordon growth model")]),
 piana=d3("Un foglio ti paga 4,90 € ogni anno, per sempre, sempre la stessa cifra. Con quel rischio vuoi guadagnare il 7% l'anno. Quanto lo paghi, al massimo?",[("70 €",1),("34,30 €","-"),("4,58 €","-")],"-","-"),
 tosta=d3("Un'azione costa 25 €. Tra un anno paga 1 € ai soci, poi il pagamento cresce ogni anno, per sempre. Chi la compra vuole guadagnare il 7% l'anno. A quale crescita sta credendo, se la paga 25 €?",[("Al 3% l'anno",1),("Al 4% l'anno","-"),("All'11% l'anno","-")],"-","-"),
 fondo=[perche("Da dove viene quella divisione?",[r"\(D_1\) è il primo pagamento, tra un anno. Poi cresce di g ogni anno, per sempre","r è il rendimento richiesto, uguale tutti gli anni","g è più piccolo di r"],
   [(r"P=\dfrac{D_1}{1+r}+\dfrac{D_1(1+g)}{(1+r)^2}+\dots","ogni pagamento portato a oggi: si divide per 1 + r una volta per ogni anno di attesa"),(r"q=\dfrac{1+g}{1+r}<1","ogni pezzo è quello prima per q. Siccome q è sotto 1, i pezzi si rimpiccioliscono"),(r"P-q\,P=\dfrac{D_1}{1+r}","scrivi P, togli la stessa somma moltiplicata per q: resta solo il primo pezzo"),(r"1-q=\dfrac{r-g}{1+r}\ \Rightarrow\ P=\dfrac{D_1}{r-g}","metti insieme le due righe: 1 + r si cancella"),(r"\dfrac{P}{u_1}=\dfrac{d}{r-g}","se il dividendo è una parte fissa dell'utile, \\(D_1=d\\,u_1\\), dividi tutto per l'utile dell'anno prossimo, \\(u_1\\): trovi il **P/E giusto**")],
   "Prova con Velonda: il primo pezzo, poi quanto si rimpicciolisce ogni volta.\n#il primo pezzo|0,48 ÷ 1,09|0,4404 €\n#ogni pezzo, sul precedente|1,05 ÷ 1,09|0,9633\n#la somma di tutti|0,4404 ÷ (1 − 0,9633)|12 €\nAdesso il P/E giusto, sull'utile dell'anno prossimo. Mettiamo che ai soci ne vada il 60%:\n#con crescita 5%|60% ÷ (9% − 5%)|15\n#con crescita 3%|60% ÷ (9% − 3%)|10\nPer questo un'azienda che cresce poco ha un P/E più basso, e non è un regalo.",
   "Se g arriva a r, i pezzi non si rimpiccioliscono più e la somma non finisce. E d, r, g non sono indipendenti: per crescere di più, di solito l'azienda deve tenersi più utile, e allora d scende."),
  quandono("Quando questo conto inganna","È comodo perché ha solo tre numeri. Due però sono previsioni, e uno è una previsione per sempre.",
   [("L'azienda cresce più di quanto chiedi","Prova con Pedalta, che è piccola e inventata: cresce del 15%, e Nora chiede l'11%.\n#quello che resta|11% − 15%|−4%\nUn prezzo negativo non esiste. Nessuno cresce del 15% per sempre: i primi anni si fanno uno per uno."),
    ("Il 5% per sempre è tanto","Mettiamo che i prezzi e l'economia crescano insieme del 2% l'anno. In cento anni si moltiplica cento volte.\n#l'azienda, al 5%|1,05^100|131,5\n#tutto il resto, al 2%|1,02^100|7,2\nPrima o poi l'azienda sarebbe più grande del suo Paese. Con il 3%, Velonda varrebbe molto meno.\n#con il 3%|0,48 ÷ (9% − 3%)|8 €"),
    ("Usi il dividendo sbagliato","Sopra va quello che arriva **tra un anno**. Mettiamo che l'ultimo pagato fosse 0,45 €: prima lo fai crescere.\n#tra un anno|0,45 × (1 + 5%)|0,4725 €\n#vale|0,4725 ÷ (9% − 5%)|11,81 €"),
    ("I titoli di Stato rendono di più","Allora anche da un'azione chiedi di più. Mettiamo il 10% al posto del 9.\n#vale|0,48 ÷ (10% − 5%)|9,60 €\nL'azienda è la stessa, e l'azione vale il 20% in meno."),
    ("L'azienda non paga dividendi","Non vuol dire che vale zero. Si guarda quanto potrebbe pagare: lo fa la prossima lezione, in «A fondo».")],
   "Chi lo usa sul serio prova più crescite e più rendimenti, e scrive tra quali due prezzi sta il valore. Una cifra con due decimali sembra precisa, ma non lo è."),
  spiega(("Che cos'è il valore attuale?",["quanto vale oggi una somma che arriva dopo"]),
   ("Perché si toglie la crescita da quello che chiedi?",["una parte del rendimento resta dentro, e fa crescere il pagamento","solo il resto lo puoi prendere ogni anno"]),
   ("Quando il conto non si può fare?",["quando la crescita è uguale o più alta di quello che chiedi","quando i pagamenti non crescono in modo regolare"]),
   ("Un'azione paga 2,70 € tra un anno, poi cresce del 2% l'anno. Chiedi l'11%. Quanto vale?",r"\dfrac{2{,}70}{11\%-2\%}","30 €","Prima la sottrazione, poi la divisione.\n#puoi prendere|11% − 2%|9%\n#vale|2,70 ÷ 9%|30 €"))],
 adesso="Tolgo la crescita da quello che chiedo, poi divido il primo euro.",scena=[['clessidra','tra un anno'],['pianta','+5% ogni anno',1]],serve="Az1.5.1",
 vero="Prendi una cosa che paghi ogni anno, per esempio un abbonamento. Dividi la spesa di un anno per il 5%: è quanto dovresti avere da parte, al 5% l'anno, perché si pagasse da sola per sempre. Quanto ti fa?")

# ------------------------------------------------------------------ 8. nove, dodici, quindici: tre domande
ck(5000/.10,50000); ck(2000/.10,20000); ck(150+30+110+20,310); ck((310-130)/20,9); ck(6/.10,60); ck(60/20,3); ck(310/20,15.5); ck((9+12+15)/3,12); ck((9+12+18)/3,13); ck(.8/(.09-.05),20); ck(.8/(.09-.04),16); ck((20+13)/2,16.5)
ck((6+10+20)/3,12); ck((90-35)/5,11); ck(90/5,18); ck((90+35)/5,25); ck(.10-1.5/25,.04); ck(.10-1.5/30,.05); ck(600/.04,15000); ck((12-4)/(9-4),1.6); ck(100-40,60); ck(1.3/.065,20); ck(8/.08/4,25)
ck(.48/1.09+.51/1.09**2+(.54+.567/.04)/1.09**3,12.23)
L('Az1',5,8,
 scommetti("Tre persone stimano quanto vale un'**azione** di Velonda, cioè una delle parti uguali dell'azienda. Velonda è inventata, e fa bici. Hanno letto gli stessi conti. La prima dice 9 €, la seconda 12, la terza 15.","Chi ha sbagliato?",
  ["Almeno due su tre","Chi è più lontano dal prezzo di Borsa","Può darsi nessuno"],2,
  "Può darsi nessuno. Ognuna può aver risposto a una domanda diversa. Adesso vediamo quali.",esito="Ha sbagliato"),
 guarda(fig('colonne',x=["vendo i pezzi","la tengo","la voglio tutta"],s=[["","l",[9,0,0]],["","a",[0,12,12]],["","g",[0,0,3]]],et='e0',max=17,leg=[['l',"le cose di Velonda, meno i debiti"],['a',"i soldi che darà negli anni"],['g',"i risparmi di chi compra tutto"]],lab="Quanto vale un'azione: 9 euro se vendi i pezzi, 12 se la tieni, 15 per chi vuole tutta l'azienda"),None,None),
 fai('trattativa',"","","",
  tratta=dict(chi="Tito e Ida",metro=dict(nome="La tua stima",da=20,u="e2"),ok="abs(m-16)<0.01",no="La tua stima non torna. Chiediti ogni volta: mi stanno mostrando un numero sbagliato nel mio conto, o stanno rispondendo a un'altra domanda? Solo nel primo caso si cambia.",giri=[
   dict(dice="Sono Tito. Ho sommato le navi e gli uffici, poi ho tolto i debiti: 13 € per azione. La tua è troppo alta.",opz=[
     ["Tu vendi i pezzi, io tengo l'azione. Sono due domande.",0,"È vero. Io guardo che cosa resta se la società chiude."],
     ["Facciamo la media: 16,50 €.",-3.5,"Contento tu. Ma 16,50 € non risponde né a me né a te."],
     ["Allora scrivo 13 € anch'io.",-7,"Però tu non vuoi chiuderla, vuoi tenerla."]]),
   dict(dice="Sono Ida. Nel tuo conto il dividendo cresce del 5% l'anno. Ma la società ha appena scritto che crescerà del 4%.",opz=[
     ["È un dato nuovo. Rifaccio il conto: 0,80 ÷ (9% − 4%).",-4,"Ecco. Un punto in meno di crescita, e sono 4 € in meno."],
     ["Lascio il 5%: la mia stima mi piace così.",0,"Se il dato è cambiato, la stima vecchia non vale più."],
     ["Un punto è poco: tolgo l'1% dal prezzo.",-.2,"L'1% di crescita non è l'1% di prezzo. Il conto va rifatto."]]),
   dict(dice="Ancora Ida. Un gruppo offre 24 € per ogni azione, se le compra tutte. Alza la tua stima!",opz=[
     ["Lui paga anche il comando. Io compro 50 azioni.",0,"Giusto. Con 50 azioni non comandi niente."],
     ["Hai ragione, la alzo di 8 €.",8,"E se l'offerta salta? Tu avrai pagato un comando che non hai."],
     ["Vado a metà strada: più 4 €.",4,"Metà strada tra due domande non è una risposta."]])])),
 domanda("Hai 50 azioni di un'azienda di gelati, e vuoi tenerle per anni. Trovi tre stime. 6 €: vendere le macchine e pagare i debiti. 10 €: i dividendi, cioè i soldi che darà ai soci nei prossimi anni. 20 €: quanto può pagare chi la vuole tutta. Da quale parti?",
  [("Da 10 €: è la mia domanda",1),("Da 20 €: è la più alta","-"),("Da 12 €: è la media","-")],"-","-"),
 nome("Valore patrimoniale","-",[("se vendo i pezzi",r"\A{9}=\dfrac{\B{310}-\C{130}}{\D{20}}"),("con le lettere",r"\A{V}=\dfrac{\B{A}-\C{T}}{\D{N}}"),("se la tengo",r"12=\dfrac{0{,}48}{9\%-5\%}"),("se la voglio tutta",r"15=12+\dfrac{60}{\D{20}}")],
  [("V","il valore patrimoniale di un'azione"),("A","quanto valgono oggi tutte le cose dell'azienda, in milioni"),("T","tutti i debiti, anche quelli con i fornitori, in milioni"),("N","quante azioni ci sono, in milioni")],ritorno="Tre stime, tre domande. Prima di scegliere un numero, chiedi qual era la domanda.",
  esame=[("valore patrimoniale","net asset value, asset-based valuation"),("stima con i soldi che arriveranno","discounted cash flow, DCF"),("stima con il confronto tra aziende simili","relative valuation, comparables"),("sinergie: i risparmi di chi unisce due aziende","synergies")]),
 piana=d3("Una società possiede solo palazzi, che oggi valgono 90 milioni di euro. Ha 35 milioni di debiti e 5 milioni di azioni. Se vende tutto e paga i debiti, quanto resta per ogni azione?",[("11 €",1),("18 €","-"),("25 €","-")],"-","-"),
 tosta=d3("Due analisti stimano la stessa azione. Tutti e due contano un dividendo di 1,50 € tra un anno, e tutti e due vogliono il 10% l'anno. Il primo scrive 25 €, il secondo 30 €. Su che cosa non sono d'accordo?",[("Sulla crescita: 4% contro 5%",1),("Sulla crescita: 6% contro 5%","-"),("Su niente: uno ha sbagliato","-")],"-","-"),
 fondo=[perche("Quanto patrimonio merita di essere pagato?",["B è il **patrimonio netto** per azione: quello che resta ai soci, tolti i debiti","il **ROE** è l'utile dell'anno prossimo diviso B. Resta uguale anche sui soldi nuovi","r è il rendimento richiesto, g la crescita, più piccola di r","il **P/B** è il prezzo diviso B"],
   [(r"D_1=B\,(ROE-g)","l'utile è B per ROE. Una parte, B per g, resta in azienda per farla crescere. Il resto è il dividendo"),(r"P=\dfrac{B\,(ROE-g)}{r-g}","il prezzo è il primo dividendo diviso r meno g"),(r"\dfrac PB=\dfrac{ROE-g}{r-g}","dividi per B: è il **P/B giusto**"),(r"ROE=r\ \Rightarrow\ \dfrac PB=1","se i soldi dei soci rendono proprio quello che chiedono, l'azienda vale quanto il suo patrimonio. Conviene pagarla di più solo se rende di più")],
   "Prova con un'azienda che ha un ROE del 12% e cresce del 4%, mentre i soci chiedono il 9%.\n#sopra|12% − 4%|8%\n#sotto|9% − 4%|5%\n#il P/B giusto|8 ÷ 5|1,6\nOgni euro di patrimonio può valere 1,60 €. Se il ROE scendesse al 7%:\n#il P/B giusto|(7 − 4) ÷ (9 − 4)|0,6\nUn P/B sotto 1, qui, è il prezzo giusto di soldi che rendono poco.",
   "Vale se ROE, crescita e rendimento richiesto restano fermi per sempre. Se il ROE è alto solo per un anno fortunato, il P/B giusto è molto più basso."),
  quandono("Altre strade, per altre aziende","La domanda «quanto mi darà, se la tengo?» si fa in modi diversi, secondo l'azienda.",
   [("Prima corre, poi rallenta","Si fanno **due fasi**: i primi anni uno per uno, poi un valore finale. Mettiamo che Velonda paghi 0,48, 0,51 e 0,54 €, e poi cresca del 5%.\n#il quarto dividendo|0,54 × 1,05|0,567 €\n#il valore tra tre anni|0,567 ÷ (9% − 5%)|14,175 €\nAdesso porti tutto a oggi.\n#il primo|0,48 ÷ 1,09|0,440 €\n#il secondo|0,51 ÷ 1,09^2|0,429 €\n#il terzo|0,54 ÷ 1,09^3|0,417 €\n#il valore finale|14,175 ÷ 1,09^3|10,946 €\n#+in tutto|somma|12,23 €\nQuasi tutto viene da quello che succede dopo il terzo anno."),
    ("Non paga dividendi","Si guarda quanto **potrebbe** pagare. Mettiamo 8 milioni l'anno che crescono del 2%, 4 milioni di azioni, e che tu chieda il 10%.\n#tutta l'azienda|8 ÷ (10% − 2%)|100\n#per azione|100 ÷ 4|25 €"),
    ("Un'azione privilegiata","Prende il dividendo prima delle altre, di solito fisso. È un pagamento che resta uguale ogni anno. Mettiamo 1,30 € e un rendimento chiesto del 6,5%.\n#vale|1,30 ÷ 6,5%|20 €"),
    ("Una società che ha solo palazzi","Qui i pezzi raccontano quasi tutto. Mettiamo palazzi per 100 milioni e debiti per 40.\n#ai soci|100 − 40|60"),
    ("Il confronto con aziende simili","Risponde a un'altra domanda ancora: quanto le paga la gente, oggi? È veloce. Ma se tutto il settore costa troppo, anche la stima esce troppo alta.")],
   "Chi lo fa di mestiere usa almeno due strade. Se le stime sono lontane non fa la media: cerca quale ipotesi le separa."),
  spiega(("Che cos'è il valore patrimoniale?",["quanto valgono oggi le cose di un'azienda, meno i suoi debiti"]),
   ("Perché tre stime oneste possono essere diverse?",["rispondono a domande diverse","oppure partono da ipotesi diverse"]),
   ("Quando una stima è sbagliata davvero?",["quando un numero è falso o vecchio","quando manca un pezzo, per esempio i debiti"]),
   ("Una società ha cose che oggi valgono 260 milioni, debiti per 140 e 15 milioni di azioni. Quanto vale un'azione, a pezzi?",r"\dfrac{260-140}{15}","8 €","Prima ai soci, poi a ogni azione.\n#ai soci, in milioni|260 − 140|120\n#per azione|120 ÷ 15|8 €"))],
 adesso="Prima di dire che una stima è sbagliata, chiedo: a quale domanda risponde?",scena=[['magazzino','9 €'],['calendario','12 €'],['poltrona','15 €',1]],serve="Az1.5.7",
 vero="Pensa a una cosa tua: un'auto, una bici, un telefono. Quanto vale se la vendi oggi? Quanto vale per te, se la tieni due anni? Quanto la pagherebbe uno a cui serve proprio quella? Scrivi i tre numeri.")

# ------------------------------------------------------------------ 9. il caso intero
ck(15/20,.75); ck(12/.75,16); ck(.75*15,11.25); ck((11.33+8)/2,9.67); ck((9.67*30-80+20)/20,11.5); ck(.48/.03,16); ck(250*12,3000); ck(250*.48,120); ck(270*.74,199.8); ck((12-8)*250,1000)
ck(15/10,1.5); ck(21/1.5,14); ck(1.5*12,18); ck(210+50-20,240); ck(240/40,6); ck(210/42,5); ck(.68/(.08-.04),17); ck(.68/(.08-.05),22.67); ck(.75*14,10.5)
ck(45/2.25,20); ck(2.25*1.15**4,3.94,.006); ck(45/3.94,11.4,.03); ck(12-.48/1.09,11.56); ck(26-21,5); ck((18+20+22)/3,20); ck(4000*8,32000); ck(4000/.12,33333,1); ck(40000-33333,6667); ck(.48/(.09-.051),12.31); ck(.48/14,.0343,.0001); ck(33/3,11); ck(.09-.6/15,.05)
CAFFE=fig('foglio',titolo="Caffè Lume",schermo=["un'azione costa","21 €","in Borsa"],righe=[["Azioni","10 milioni"],["Utile di un anno","15 milioni"],["EBITDA","40 milioni"],["Debiti con le banche","50 milioni"],["Cassa","20 milioni"],["Dividendo tra un anno","0,68 €"],["Crescita prevista","4% l'anno"]])
L('Az1',5,9,
 scommetti("Velonda, azienda inventata, fa bici. Un'**azione**, cioè una delle sue parti uguali, costa 12 €: 16 volte quello che guadagna in un anno. Due rivali costano 20 e 10 volte il loro guadagno: in media 15.","Velonda costa troppo?",
  ["Sì: 16 è più di 15","No: 16 è meno di 20","Dipende da quanto crescerà"],2,
  "Dipende da quanto crescerà. A 12 € stai già pagando una crescita del 5% l'anno, per sempre.",esito="Costa troppo?"),
 guarda(barre([["Il prezzo in Borsa",[[12,'g']],"12 €"],["A pezzi, meno i debiti",[[9,'l']],"9 €"],["Pagata come le rivali",[[11.5,'a']],"circa 11,50 €"],["Dividendi che crescono del 4%",[[9.6,'a']],"9,60 €"],["Dividendi che crescono del 5%",[[12,'a']],"12 €"],["Dividendi che crescono del 6%",[[16,'a']],"16 €"],["Per chi la vuole tutta",[[15,'l']],"15 €"]],max=16,leg=[['g',"quanto costa"],['a',"quanto vale, se la tieni"],['l',"le altre due domande"]]),None,None),
 fai('prova',"","","",fig=CAFFE,parti=[
  dict(x="",meta="",fatto="Pagata come le rivali costerebbe 18 €. In Borsa costa 21.",titolo="Caffè Lume e le rivali",conto=[
   scrivi("Guadagna 15 milioni, e ha 10 milioni di azioni. Quanto utile tocca a ogni azione?",1.5,"€",r=["Utile per azione","1,50 €"],ok="#utile per azione|15 ÷ 10|1,50 €",no="Dividi l'utile di un anno per il numero di azioni.",tol=.006),
   scrivi("L'azione costa 21 €. Quante volte l'utile?",14,"volte",r=["P/E","14"],ok="#quante volte|21 ÷ 1,50|14",no="Quante volte ci sta 1,50 € in 21?"),
   scrivi("Le rivali costano in media 12 volte l'utile. Quanto costerebbe un'azione di Caffè Lume, a 12 volte?",18,"€",r=["Come le rivali","18 €",'tot'],ok="#a 12 volte|1,50 × 12|18 €",no="Moltiplica l'utile per azione per le volte delle rivali.",tol=.006)]),
  dict(x="",meta="",fatto="Le rivali costano in media 5 volte l'EBITDA. Anche contando i debiti, Caffè Lume costa un po' più delle altre.",titolo="Tutta l'azienda, debiti compresi",conto=[
   scrivi("Le azioni sono 10 milioni, a 21 € l'una: 210 milioni. Aggiungi 50 di debiti, togli 20 di cassa. Quanti milioni fa?",240,"milioni",r=["Valore d'impresa","240 milioni"],ok="#in milioni|210 + 50 − 20|240",no="Parti da 210, somma i debiti, poi togli la cassa."),
   scrivi("L'EBITDA è 40 milioni. Quante volte lo paghi?",6,"volte",r=["Quante volte l'EBITDA","6"],ok="#quante volte|240 ÷ 40|6",no="Dividi 240 per 40.")]),
  dict(x="",meta="",fatto="Chi paga 21 € deve credere a una crescita più alta del 4%.",titolo="I dividendi, se la tieni",conto=[
   scrivi("Vuoi guadagnare l'8% l'anno, e il dividendo cresce del 4%. Quanto resta, se togli la crescita?",4,"%",r=["8% meno la crescita","4%"],ok="#quello che resta|8% − 4%|4%",no="Togli la crescita da quello che chiedi."),
   scrivi("Tra un anno il dividendo è 0,68 €. Quanto vale oggi un'azione?",17,"€",r=["Valore di un'azione","17 €",'tot'],ok="#vale|0,68 ÷ 4%|17 €",no="Cerchi la somma di cui 0,68 € è il 4%: dividi.")]),
  d3("Hai due stime per un'azione di Caffè Lume: 17 € con i dividendi, 18 € come le rivali. In Borsa costa 21 €. Che cosa scrivi a chi ti chiede un parere?",[("Cara, con queste ipotesi",1),("Economica: solo 14 volte l'utile","Le rivali, che le somigliano, costano 12 volte."),("Giusta: tanto le stime sbagliano","Possono sbagliare. Ma il prezzo sta sopra tutte e due.")],
   "Il prezzo è più alto della stima più alta.\n#sopra la più alta|21 − 18|3 €\n#sopra la più bassa|21 − 17|4 €\nSe le ipotesi cambiano, si rifà il conto.")]),
 domanda("Pedalta, rivale inventata di Velonda, costa 45 € e guadagna 2,25 € per azione. Il suo dividendo cresce del 15% l'anno. Nora vuole guadagnare l'11%. Un amico fa la sottrazione, 11% − 15%, e gli viene un prezzo sotto zero. Che cosa vuol dire?",
  [("Che qui quel conto non si può usare",1),("Che Pedalta non vale niente","-"),("Che i due numeri vanno scambiati","-")],"-","-"),
 nome("Il caso intero, in quattro righe","-",[("come le rivali",r"\A{11{,}25}=0{,}75\times15"),("con i dividendi",r"\A{12}=\dfrac{\C{0{,}48}}{\D{9\%}-\E{5\%}}"),("con le lettere",r"\A{V}=\dfrac{\C{D_1}}{\D{r}-\E{g}}"),("la crescita dentro il prezzo",r"\E{g}=\D{r}-\dfrac{\C{D_1}}{\B{P}}")],
  [("V","la tua stima del valore di un'azione"),("P","il prezzo in Borsa"),("D_1","il dividendo che arriva tra un anno"),("r","il rendimento richiesto: quanto vuoi guadagnare in un anno"),("g","la crescita del dividendo, ogni anno e per sempre")],ritorno="A 12 € il prezzo è giusto per chi crede al 5% l'anno. Per chi crede al 4% è caro.",
  esame=[("forchetta di valore: le stime più bassa e più alta","valuation range"),("analisi di sensibilità: cambio un'ipotesi e guardo il risultato","sensitivity analysis"),("crescita implicita nel prezzo","market-implied growth rate"),("margine di sicurezza","margin of safety")]),
 piana=d3("Hai tre stime per la stessa azione, tutte adatte a chi vuole tenerla: 18, 20 e 22 €. In Borsa costa 27 €. Com'è il prezzo, con queste stime?",[("Alto: 5 € sopra la stima più alta",1),("Giusto: le stime non sono precise","-"),("Alto: 9 € sopra ogni stima","-")],"-","-"),
 tosta=d3("Per te un'azione Velonda vale 12 €: il primo dividendo è 0,48 € tra un anno, vuoi il 9%, crescita 5%. Si allaga un magazzino. Il prossimo dividendo salta, poi tutto torna come previsto. In Borsa il prezzo cade a 9 €. Di quanto scende la tua stima?",[("Di circa 0,44 €",1),("Di 3 €, come il prezzo","-"),("Di 12 €: niente dividendo, niente valore","-")],"-","-"),
 fondo=[perche("Quanta crescita c'è dentro un prezzo?",[r"P è il prezzo di oggi, \(D_1\) il dividendo tra un anno","r è il rendimento richiesto, g la crescita, uguali tutti gli anni","g è più piccola di r"],
   [(r"P=\dfrac{D_1}{r-g}","il valore di un dividendo che cresce sempre uguale. Al posto del valore metti il prezzo di Borsa"),(r"r-g=\dfrac{D_1}{P}","scambi P con r − g: a destra c'è quanto rende il dividendo sul prezzo"),(r"g=r-\dfrac{D_1}{P}","è la **crescita implicita**: quella a cui deve credere chi paga P"),(r"\dfrac{\Delta P}{P}\approx\dfrac{\Delta g}{r-g}","se g cambia di poco, il prezzo cambia di tante volte di più. Il segno ≈ vuol dire «circa»")],
   "Prova con Velonda.\n#il dividendo sul prezzo|0,48 ÷ 12|4%\n#la crescita implicita|9% − 4%|5%\nMettiamo che la crescita salga dello 0,1%, dal 5 al 5,1%.\n#il prezzo sale di circa|0,1% ÷ 4%|2,5%\n#il conto preciso|0,48 ÷ (9% − 5,1%)|12,31 €\n#in più|(12,31 − 12) ÷ 12|2,6%",
   "La crescita implicita dipende dal rendimento che scegli tu: chi chiede l'8% legge nello stesso prezzo solo il 4%. Serve a fare una domanda: «è credibile?». Non dice che il mercato ha ragione."),
  quandono("Una stima scritta in una pagina","Se la scrivi così, tra un anno puoi controllare dove hai sbagliato.",
   [("Il metodo","Quali strade usi, e perché. Per chi tiene un'azione Velonda: i dividendi e il confronto con le rivali. I pezzi solo come controllo."),
    ("Le ipotesi","Tutte, con il numero accanto. Dividendo 0,48 €, crescita 5%, rendimento richiesto 9%. Di ognuna scrivi da dove viene."),
    ("La forchetta","Cambia un'ipotesi alla volta, in su e in giù. Il rendimento richiesto conta quanto la crescita.\n#se chiedi il 10%|0,48 ÷ (10% − 5%)|9,60 €\n#se chiedi l'8%|0,48 ÷ (8% − 5%)|16 €"),
    ("Che cosa ti farebbe cambiare idea","Due o tre fatti che si possono vedere, scritti prima di comprare. «Il prezzo è sceso» non è uno di quelli."),
    ("Chi c'è dall'altra parte","Chi ti vende a quel prezzo pensa che valga di meno, oppure gli servono i soldi. Che cosa può sapere che tu non hai guardato?")],
   "Quando un parere scrive una cifra sola, senza ipotesi, non puoi controllarlo. Chiedi sempre la crescita e il rendimento che ha usato."),
  spiega(("Che cosa vuol dire «costa tanto»?",["costa più di quanto stimi che ti darà","la stima dipende dalle tue ipotesi"]),
   ("Perché si usa più di una strada?",["ognuna ha un punto debole diverso","se danno numeri vicini, la stima è più solida"]),
   ("Quando una stima non basta?",["quando non sai dire a quale crescita crede","quando non hai scritto che cosa ti farebbe cambiare idea"]),
   ("Un'azione costa 15 €. Il dividendo tra un anno è 0,60 €. Chiedi il 9%. A quale crescita sta credendo chi la compra?",r"9\%-\dfrac{0{,}60}{15}","5% l'anno","Prima quanto rende il dividendo, poi la sottrazione.\n#il dividendo sul prezzo|0,60 ÷ 15|4%\n#la crescita|9% − 4%|5%"))],
 adesso="Non chiedo più «è cara?». Chiedo: a quale crescita devo credere?",scena=[['raccoglitori','i conti'],['bilancia','cara a 12 €?',1]],serve="Az1.5.7",
 vero="Scegli un'azienda quotata che conosci. Su un foglio scrivi quattro cose: il P/E suo e di due rivali, i debiti e la cassa, quanto cresce il dividendo, e un fatto che ti farebbe cambiare idea. Non serve comprare niente.",fonti=[VENTISEI])

racconto('Az1',5,"Rally ha una bilancia per l'oro, ma sul piatto mette una bici usata, poi un'azienda intera. Il prezzo lo legge subito. Quanto vale, invece, lo deve stimare: e la bilancia non lo fa al posto suo.",
 ["distinguere il prezzo di un'azione da quanto vale","scegliere il metro giusto per ogni azienda, e capire quando inganna","stimare quanto vale, e dire a quale crescita crede chi la compra"])
consegna('Az1-5-1',"Trova l'azione che oggi paghi meno di quanto vale","Tre azioni sono scese da 20 a 14 €, il 30% in meno. Prima del calo la tua stima era 20 € per tutte e tre. Leggi perché sono scese, e rifai la stima.")
consegna('Az1-5-2',"Ricostruisci il prezzo di un'azione, quest'anno e il prossimo","Ti servono due pezzi: quanto guadagno tocca a ogni azione, e quante volte la gente lo paga. Hai finito quando sai che cosa ha mosso il prezzo.")
consegna('Az1-5-3',"Dividi la torta: a ogni azione tocca di più o di meno?","La torta è l'utile, cioè quello che resta all'azienda dopo tutti i costi. Gli invitati sono le azioni. Per ogni caso di' che cosa succede alla fetta di una azione.")
consegna('Az1-5-4',"Scopri quanta crescita stai pagando, e che cosa perdi se si ferma")
consegna(('Az1-5-4',0),"Trova la crescita più bassa che in cinque anni ti porta a 12 volte l'utile","Due azioni guadagnano 1 € l'anno. Una costa 12 €, e il suo utile resta fermo. L'altra costa 18 €, e il suo utile cresce.","Al massimo 12 volte, con meno crescita possibile")
consegna(('Az1-5-4',1),"Trova quanti anni deve durare la crescita perché tu non perda","Hai pagato 18 € un'azione con 1 € di utile, che cresce del 15% l'anno. Quando si ferma, la gente la paga solo 12 volte l'utile.","Almeno 18 €, con meno anni possibile")
consegna('Az1-5-5',"Unisci ogni azienda alla cosa con cui confrontare il suo prezzo","Vuoi capire se cinque aziende costano tanto o poco. Per ognuna chiediti: che cosa racconta davvero quanto è grande e quanto guadagna?")
consegna('Az1-5-6',"Fai la spesa al posto di chi compra tutta l'azienda")
consegna(('Az1-5-6',0),"Tocca le tre righe che cambiano il conto di chi compra","Vuoi comprare tutta Biscotti Alba, azienda inventata. Le azioni costano in tutto 90 milioni. Qui c'è quello che ha e quello che deve.")
consegna(('Az1-5-6',1),"Trova quanto costa tutta, e quante volte paghi il suo guadagno","Usa le righe che hai trovato: due prestiti, da 30 e 16 milioni, e 10 milioni in cassa.")
consegna('Az1-5-7',"Muovi la crescita di mezzo punto alla volta, e guarda il prezzo scappare")
consegna(('Az1-5-7',0),"Trova la crescita più bassa per cui l'azione vale 50 €","Un'azione inventata paga 2 € tra un anno, poi il pagamento cresce sempre uguale. Tu vuoi guadagnare l'8% l'anno. In Borsa costa 50 €.","Almeno 50 €, con meno crescita possibile")
consegna(('Az1-5-7',1),"Abbassa la crescita finché hai perso almeno 20 €","Hai pagato la stessa azione 80 €, perché credevi al 5,5% l'anno. Poi l'azienda delude, e la crescita vera è più bassa.","Almeno 20 € persi, fermandoti appena ci arrivi")
consegna('Az1-5-8',"Difendi la tua stima: cambiala solo se è sbagliato un numero","Vuoi tenere per anni 50 azioni di una società di traghetti, inventata. Dividendo tra un anno 0,80 €, crescita 5%, tu chiedi il 9%: 0,80 ÷ (9% − 5%) = 20 €. Altri due analisti ti criticano. Hai finito quando hai risposto a tutti.")
consegna('Az1-5-9',"Studia Caffè Lume da solo, e scrivi se 21 € sono tanti")
consegna(('Az1-5-9',0),"Trova quanto costerebbe, se la pagassero come le rivali","Caffè Lume è un'azienda inventata, mai vista prima. I dati sono tutti nella sua pagina.")
consegna(('Az1-5-9',1),"Conta anche i debiti, poi confronta","Il valore d'impresa sono le azioni, più i debiti con le banche, meno la cassa. L'EBITDA è il guadagno prima di ammortamenti, interessi e tasse.")
consegna(('Az1-5-9',2),"Stima quanto vale per chi la tiene","Togli la crescita da quello che chiedi, poi dividi il primo dividendo. Tu vuoi guadagnare l'8% l'anno.")
