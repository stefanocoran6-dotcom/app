"""Az1, capitolo 5, «Costa tanto o poco?». La pesa dell'oro: il prezzo si legge, il valore si stima.
Che cosa invecchia: le offerte del 2026 contate da Teleborsa (nella 1), l'utile per azione di Cisco (nella 2, esce ogni agosto), il 26% sui guadagni (nella 1).
Le bici del mercatino, Velonda, Pedalta, Nordciclo e tutte le aziende senza nome sono inventate. Offerte, scenari e azioni nuove di Velonda sono ipotesi: Velonda non ha opzioni né prestiti convertibili.
La formula con (r − g) non compare prima della 7: nella 4 e nella 5 la crescita si fa anno per anno."""
from scrivi import *
VENTISEI=("Agenzia delle Entrate, circolare 19/E del 27 giugno 2014: il 26% su guadagni e dividendi","https://def.finanze.it/DocTribFrontend/getContent.do?id=%7BB9F7D219-734D-4F78-A8DD-16614ECC4890%7D")
OPA26=("Teleborsa su Borsa Italiana, le offerte del 2026 e i loro premi, 21 dicembre 2026","https://www.borsaitaliana.it/borsa/notizie/teleborsa/finanza/piazza-affari-piu-ricca-e-piu-piccola-un-altro-anno-col-segno-piu-mentre-le-opa-svuotano-il-listino-79_2026-12-21_TLB.html?lang=it")
CISCO=("Bloomberg, l'azione Cisco supera il record del 27 marzo 2000, 10 dicembre 2025 (in inglese)","https://www.bloomberg.com/news/articles/2025-12-10/cisco-shares-finally-top-dot-com-record-after-more-than-25-years")
CISCO8=("Financial Times, ripreso da Webull: oltre 200 volte gli utili nel 2000, utile per azione cresciuto di otto volte (in inglese)","https://www.webull.com/news/15889916331344896")
CISCO25=("Cisco, conti dell'anno chiuso a luglio 2025: utile per azione 2,61 dollari (in inglese)","https://investor.cisco.com/news/news-details/2025/CISCO-REPORTS-FOURTH-QUARTER-AND-FISCAL-YEAR-2025-EARNINGS/default.aspx")
IAS33=("IFRS Foundation, IAS 33: come si calcola e dove si scrive l'utile per azione (in inglese)","https://www.ifrs.org/issued-standards/list-of-standards/ias-33-earnings-per-share/")

# ------------------------------------------------------------------ 1. il prezzo e il valore
ck((400-300)/400,.25); ck((12-9)/12,.25); ck((15-12)/12,.25); ck(300*.74,222); ck((20-14)/20,.3); ck((26-20)/20,.3); ck(6/26,.23,.001); ck(40*.85,34)
ck(9.6*50-8*50,80); ck((9.6-8)/8,.2); ck((200-130)/20,3.5); ck(250*36,9000)
L('Az1',5,1,
 scommetti("Al mercatino c'è una bici usata. Ieri costava 400 €, oggi 300: il 25% in meno. È la stessa bici.","È un affare?",
  ["Sì: costa un quarto in meno","No: se è scesa, ha qualcosa che non va","Non si può dire: manca un numero"],2,
  "Manca quanto vale quella bici per te. Il prezzo di ieri dice solo quanto costava ieri.",esito="È un affare?"),
 guarda(fig('linee',x=[0,4],y=[0,17],s=[["","l",[[0,12],[1.2,12],[2,9],[4,9]]],["","m",[[2,12],[4,12]]],["","c",[[2,6],[4,6]]],["","g",[[2,15],[4,15]]]],
   punti=[["0",0,"12 €"],["2",0,"9 €"],["4",1,"vale 12 €"],["4",2,"vale 6 €"],["4",3,"offre 15 €"]],xl=[["0","ieri"],["2","oggi"]],
   leg=[['l',"il prezzo in Borsa"],['m',"quanto vale, se era solo paura"],['c',"quanto vale, se ha perso clienti"],['g',"chi vuole tutta l'azienda"]],
   lab="Il prezzo di un'azione scende da 12 a 9 euro. Se era solo paura vale ancora 12, se ha perso clienti vale 6. Chi vuole tutta l'azienda offre 15"),None,None),
 fai('scelta',"","","",scelte=dict(opz=[
   ["Una catena di hotel","Un ospite in TV ha detto che gli hotel sono passati di moda. Clienti, incassi e spese sono quelli di prima","Non è cambiato niente di quello che l'azienda ti farà avere. La tua stima resta 20 €.\n#paghi in meno|20 − 14|6 €",1],
   ["Una società di traghetti","Ha perso per sempre la rotta che le dava metà dei guadagni","Metà dei guadagni non torna più, quindi vale circa la metà.\n#la stima nuova|20 × 50%|10 €\n#paghi di troppo|14 − 10|4 €",0],
   ["Una fabbrica di sedie","Ieri ha versato ai soci 6 € per azione, presi dalla sua cassa","I 6 € sono usciti dall'azienda, e li ha presi chi aveva l'azione ieri. A te non arrivano.\n#la stima nuova|20 − 6|14 €\nCosta quello che vale: non è un affare, ed è giusta così.",0]],
  difendi=d3("Rally è contento: «L'hotel vale 20 €, quindi il prezzo torna a 20!» Che cosa gli rispondi?",[("Forse: 20 € è una stima, e può essere sbagliata",1),("Certo: il prezzo torna sempre al valore","Può restare lontano per anni. E il valore lo hai stimato tu: se la stima è sbagliata, non c'è niente a cui tornare."),("No: chi scende continua a scendere","Il calo di ieri non dice che cosa succede domani. Né in giù, né in su.")],"Chi l'ha scritto quel 20 €, il mercato o noi?"))),
 domanda("In Borsa un'azione costa 20 €. Un gruppo vuole comprare l'azienda intera, e offre 26 € per ogni azione. Un amico ti dice: «Allora la Borsa sbagliava: ne valeva 26». Che cosa gli rispondi?",
  [("Non è detto: chi compra tutto paga anche il comando",1),("Hai ragione: il prezzo vero era 26 €","-"),("No: è il gruppo che sbaglia, l'azione vale 20 €","-")],"-","-"),
 nome("Valore di un'azione e premio di controllo","-",[("quanto paghi in meno del valore",r"\D{3}=\B{12}-\A{9}"),("con le lettere",r"\D{M}=\B{V}-\A{P}"),("il premio di controllo",r"25\%=\dfrac{\C{15}-\A{12}}{\A{12}}"),("con le lettere",r"\pi=\dfrac{\C{O}-\A{P}}{\A{P}}")],
  [("P","il prezzo in Borsa: si legge"),("V","il valore: si stima"),("M","quanto paghi in meno del valore. Se è sotto zero, paghi di troppo"),("O","l'offerta di chi vuole tutta l'azienda"),("\\pi","il premio di controllo, in percentuale del prezzo di Borsa")],ritorno="Per la bici mancava V. Senza V, un prezzo più basso di ieri non dice se è un affare.",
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
   "Il premio cambia tanto da caso a caso. Al 21 dicembre 2026 Teleborsa conta 29 offerte in Italia nell'anno. In media pagano il 25,4% più del giorno prima. Però quella che sta a metà della fila offre il 16,6%: poche offerte molto alte tirano su la media."),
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
 guarda(barre([["Un anno fa: 20 volte 1 €",[[1,'a']]*20,"20 €"],["Oggi: 10 volte 2 €",[[2,'m']]*10,"20 €"],["Se restavano 20 volte 2 €",[[2,'n']]*20,"40 €"],["Velonda: 16 volte 0,75 €",[[.75,'g']]*16,"12 €"],["Velonda: 10 volte 0,90 €",[[.9,'c']]*10,"9 €"]],max=40),None,None),
 fai('conto',"","","",titolo="Un'azienda di zaini",conto=[
  scrivi("Quest'anno guadagna 24 milioni, e ha 8 milioni di azioni. Quanto guadagno tocca a ogni azione?",3,"€",r=["Utile per azione","3 €"],ok="#utile per azione|24 ÷ 8|3 €",no="Dividi il guadagno di tutta l'azienda per il numero di azioni."),
  scrivi("In Borsa un'azione costa 36 €. Quante volte il suo guadagno?",12,"volte",r=["Quante volte lo paghi","12"],ok="#quante volte|36 ÷ 3|12",no="Quante volte ci stanno 3 € in 36?"),
  scrivi("L'anno dopo guadagna 30 milioni. Le azioni sono sempre 8 milioni. E adesso, a ogni azione?",3.75,"€",r=["Utile, un anno dopo","3,75 €"],ok="#utile per azione|30 ÷ 8|3,75 €\nÈ salito del 25%.\n#in più|(3,75 − 3) ÷ 3|25%",no="È la stessa divisione di prima, con 30 al posto di 24.",tol=.006),
  scrivi("Chi compra si aspetta poca altra crescita, e paga solo 8 volte. Quanto costa un'azione?",30,"€",r=["Il prezzo, un anno dopo","30 €",'tot'],ok="#il prezzo|3,75 × 8|30 €\n#prima era||36 €",no="Moltiplica i due pezzi: quanto guadagna, e quante volte lo pagano."),
  passo("Che cosa ha fatto scendere il prezzo?",[("Le volte: sono scese da 12 a 8",1),("Il guadagno: è sceso","Il guadagno per azione è salito, da 3 a 3,75 €."),("Il numero di azioni: è cambiato","Le azioni sono sempre 8 milioni.")],ok="Il guadagno è salito di un quarto, le volte sono scese di un terzo.\n#le volte|(12 − 8) ÷ 12|33%\nHa vinto il calo delle volte.")]),
 domanda("L'utile per azione è il guadagno di un anno che tocca a ogni azione. In un'azienda sale da 4 a 6 €. Intanto chi compra passa dal pagarlo 25 volte al pagarlo 20. Di quanto sale il prezzo?",
  [("Del 20%",1),("Del 50%, come l'utile","-"),("Del 30%","-")],"-","-"),
 nome("Utile per azione","-",[("un anno fa",r"\A{20}=\B{1}\times\C{20}"),("oggi",r"\A{20}=\B{2}\times\C{10}"),("Velonda",r"\A{12}=\B{0{,}75}\times\C{16}"),("con le lettere",r"\A{P}=\B{u}\times\C{M}\qquad\B{u}=\dfrac{U}{N}")],
  [("P","il prezzo di un'azione"),("u","l'utile per azione: quanto guadagno tocca a ognuna"),("M","il multiplo degli utili, o P/E: quante volte lo paghi"),("U","l'utile di tutta l'azienda in un anno"),("N","quante azioni esistono")],conto="Oggi lo paga",
  esame=[("utile per azione: l'utile diviso il numero di azioni","earnings per share, EPS"),("multiplo degli utili, rapporto prezzo/utili","price-to-earnings ratio, P/E"),("il multiplo scende: chi compra paga meno volte l'utile","multiple contraction, de-rating"),("il multiplo sale","multiple expansion, re-rating")]),
 piana=d3("Un'azienda guadagna 6 milioni in un anno, e ha 3 milioni di azioni. In Borsa la gente paga 14 volte quel guadagno. Quanto costa un'azione?",[("28 €",1),("84 €","-"),("7 €","-")],"-","-"),
 tosta=d3("L'utile per azione di un'azienda, cioè il guadagno che tocca a ogni azione, scende da 5 a 4 €. Eppure il prezzo sale, da 50 a 52 €. Che cosa è successo a quante volte lo pagano?",
  [("Sono salite del 30%",1),("Sono salite del 4%, come il prezzo","-"),("Sono scese, come l'utile","-")],"-","-"),
 fondo=[perche("Chi ha mosso il prezzo: l'utile o le volte?",["il prezzo è l'utile per azione per il multiplo, e l'utile è sopra zero","g è la crescita dell'utile per azione, m quella del multiplo, nello stesso periodo","i dividendi sono fuori dal conto"],
   [(r"P=u\times M","vale sempre, perché M è definito come P diviso u"),(r"\dfrac{P_1}{P_0}=(1+g)(1+m)","dividi il prezzo di oggi per quello di ieri: ogni pezzo diventa «1 più quanto è cambiato»"),(r"R=g+m+g\,m","R è quanto cambia il prezzo: moltiplichi le parentesi e togli l'1 di partenza. L'ultimo pezzo è piccolo solo se g e m sono piccoli"),(r"\ln\dfrac{P_1}{P_0}=\ln(1+g)+\ln(1+m)","il **logaritmo** (ln) trasforma le moltiplicazioni in somme. Così le due parti si sommano precise, e puoi dire quanto pesa ognuna")],
   "Mettiamo un utile per azione che sale del 12% e un multiplo che scende del 5%.\n#il prezzo|1,12 × 0,95 − 1|6,4%\n#la somma semplice|12% − 5%|7%\n#il pezzo in più|12% × (−5%)|−0,6%\nCon i logaritmi le due parti si sommano.\n#la parte dell'utile|ln(1,12)|0,1133\n#la parte del multiplo|ln(0,95)|−0,0513\n#in tutto|0,1133 − 0,0513|0,0620\n#il controllo|ln(1,064)|0,0620",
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
