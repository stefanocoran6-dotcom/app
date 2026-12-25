"""Az1, capitolo 2, «Cosa fa e come guadagna?». L'officina delle bici.
Il conto economico di Velonda è uno solo in tutto il capitolo, in milioni: 300 di ricavi, 180 di costi variabili, 90 di costi fissi, 6 di ammortamenti, 4 di interessi, 5 di imposte, 15 di utile.
Colori uguali ovunque: le vendite azzurre, quello che esce arancione, quello che resta verde. I ricambi e i negozi nuovi sono gialli.
Che cosa invecchia: i termini delle relazioni (art. 154-ter del Testo unico della finanza) e l'imposta sui dividendi, ogni gennaio. Il 25% di imposte dell'azienda è un'ipotesi per fare i conti.
Aziende e persone sono inventate. Vere sono solo VanMoof (17 luglio 2023) e lo studio sui direttori finanziari americani (2013)."""
from scrivi import *
TUF154=("Testo unico della finanza, art. 154-ter: le relazioni finanziarie","https://www.brocardi.it/testo-unico-intermediazione-finanziaria/parte-iv/titolo-iii/capo-ii/sezione-v-bis/art154ter.html")
CONSOBREL=("Consob, chi non pubblica in tempo le relazioni finanziarie","https://www.consob.it/it/web/area-pubblica/mancata-pubblicazione-delle-relazioni-finanziarie")
IFRS8=("IFRS Foundation, IFRS 8: i risultati di ogni settore dell'azienda","https://www.ifrs.org/issued-standards/list-of-standards/ifrs-8-operating-segments/")
VANMOOF=("DutchNews, luglio 2023: il fallimento di VanMoof","https://www.dutchnews.nl/2023/07/dutch-bicycle-maker-vanmoof-goes-bust-curators-look-at-restart")
VANMOOF2=("TechCrunch, 18 luglio 2023: VanMoof in fallimento","https://techcrunch.com/2023/07/18/vanmoof-goes-vanpoof-bankruptcy")
VENTISEI=("Agenzia delle Entrate, circolare 19/E del 27 giugno 2014: l'aliquota del 26%","https://agenziaentrate.gov.it/portale/documents/20143/298850/Circolare+n19E+del+27+giugno+2014_Cir19e+del+27+06+14.pdf/429c76f6-6236-4071-79ae-65af4aadd134")
MISCAL=("Ben-David, Graham e Harvey, «Managerial Miscalibration», Quarterly Journal of Economics, 2013","https://econpapers.repec.org/RePEc:oup:qjecon:v:128:y:2013:i:4:p:1547-1584")

# ------------------------------------------------------------------ 1. il conto economico
ck(300-180-90-6-4,20); ck(20*.25,5); ck(20-5,15); ck(100-60-30-2-1.33,6.67); ck(6.67*.25,1.67); ck(4/300*100,1.33); ck(5/300*100,1.67)
ck(3*(1-.26),2.22); ck(9/300*100,3); ck(400-160-200-12-4,24); ck(24*.25,6); ck(18/400*100,4.5)
ck(120-105-2.5-.5,12); ck(12-3,9); ck(9/120*100,7.5); ck(12.5/120*100,10.42); ck((200*1.01-196)-(4*.25+0),5); ck(200*.01*.75,1.5); ck(4+1.5,5.5)
ck((40*(1-.45)-14-2-1)*.75,3.75)
L('Az1',2,1,
 stima("Velonda è un'azienda inventata che fa bici. In un anno i clienti le pagano 300 milioni. Con quei soldi lei paga i pezzi, gli stipendi, la fabbrica, la banca e le tasse. Quello che resta è dei soci, cioè di chi ha un pezzo dell'azienda.","Su 100 € di vendite, quanti ne restano ai soci?",0,60,1,5,2,"€",
  "5 €. Gli altri 95 sono di chi ha lavorato, di chi ha venduto i pezzi, della banca e dello Stato.",esito="Ai soci restano"),
 guarda(fig('cascata',r=[["Ricavi, le vendite","100",'a'],["Costi variabili","-60",'c'],["Costi fissi","-30",'c'],["Ammortamenti","-2",'c'],["Interessi","-1.33",'c'],["Imposte","-1.67",'c'],["Utile, resta ai soci",'tot','m']],u='e'),None,None),
 fai('fila',"","","",fila=[
  ["Ricavi: 400.000 €","È tutto quello che i clienti hanno pagato in un anno. Si parte sempre da qui."],
  ["Costi variabili: 160.000 €","Farina, luce del forno, sacchetti. Con meno pane ne servono meno. Restano 240.000 €."],
  ["Costi fissi: 200.000 €","Affitto e stipendi: si pagano anche se piove e non entra nessuno. Restano 40.000 €."],
  ["Ammortamenti: 12.000 €","Il forno dura tanti anni. Qui c'è il pezzo di quest'anno. Restano 28.000 €."],
  ["Interessi: 4.000 €","Il costo del prestito per comprare il forno. Restano 24.000 €."],
  ["Imposte: 6.000 €","Qui abbiamo messo un quarto di quello che restava. Per questo vengono dopo tutti gli altri costi."],
  ["Utile: 18.000 €","È di chi possiede la panetteria: 4,50 € ogni 100 € di pane."]]),
 domanda("Questi sono i conti di Pedalta, un'altra azienda inventata di bici. In un anno vende per 120 milioni. Ogni 100 € di vendite, quanti ne restano ai soci, cioè ai proprietari?",
  [("7,50 €",1),("12,50 €","-"),("9 €","-")],"-","-",
  fig=fig('foglio',titolo="Pedalta, un anno, in milioni",righe=[["Ricavi","120"],["Costi variabili e fissi","−105"],["Ammortamenti","−2,5"],["Risultato operativo","12,5",'tot'],["Interessi","−0,5"],["Imposte","−3"],["Utile","9",'tot']])),
 nome("Utile","-",
  [("Velonda, in milioni",r"30=\B{300}-\C{180}-\E{90}"),("tolti gli ammortamenti",r"\D{24}=30-\A{6}"),("poi banca e Stato",r"\A{15}=\D{24}-\B{4}-\C{5}"),("con le lettere",r"\D{O}=\B{R}-\C{V}-\E{F}-\A{A}"),("fino all'utile",r"\A{U}=\D{O}-\B{I}-\C{T}"),("ogni 100 € di vendite",r"5\%=\dfrac{\A{15}}{\B{300}}")],
  [("U","l'utile: quello che resta ai soci"),("R","i ricavi: le vendite di un anno"),("V","i costi variabili: seguono le vendite"),("O","il risultato operativo: quello che resta prima di interessi e tasse"),("F","i costi fissi: restano uguali anche se vendi meno"),("A","gli ammortamenti: il pezzo di quest'anno di macchine e fabbrica"),("I","gli interessi: il costo dei prestiti"),("T","le imposte: le tasse sul guadagno")],conto="Ai soci restano",
  esame=[("conto economico: la tabella dai ricavi all'utile","income statement"),("quello che resta prima di ammortamenti, interessi e tasse","EBITDA"),("risultato operativo: prima di interessi e tasse","operating profit, EBIT"),("margine di guadagno: quanto resta di ogni 100 € di vendite","profit margin")],
  regole=dict(anno=2026,x=["Le aziende italiane quotate in Borsa pubblicano la relazione finanziaria annuale entro quattro mesi dalla fine dell'anno. Dentro c'è il conto economico. Sta sul loro sito, gratis.",
   "Per i primi sei mesi dell'anno c'è una relazione più corta, entro tre mesi. La Consob, che vigila sulla Borsa, pubblica l'elenco di chi è in ritardo."],fonti=[TUF154,CONSOBREL])),
 piana=d3("Un negozio di scarpe vende per 80.000 € in un anno. Scarpe, affitto e stipendi costano 70.000 €. Paga 2.000 € di interessi alla banca e 2.000 € di tasse. Quanto è l'utile, cioè quello che resta al padrone?",[("6.000 €",1),("10.000 €","-"),("8.000 €","-")],"-","-"),
 tosta=d3("Un'azienda ha ricavi per 200 milioni e un utile di 4. L'anno dopo alza tutti i prezzi dell'1%. Vende gli stessi pezzi, e i costi non cambiano. Sul guadagno in più paga il 25% di tasse. Di quanto sale l'utile?",
  [("Da 4 a 5,5 milioni",1),("Da 4 a 4,04 milioni","-"),("Da 4 a 6 milioni","-")],"-","-"),
 fondo=[perche("I tre risultati, uno sotto l'altro",["i costi variabili sono una parte fissa \\(v\\) dei ricavi","le imposte sono una parte \\(t\\) di quello che resta dopo gli interessi","tutte le cifre sono dello stesso anno"],
   [(r"C=R\,(1-v)","quello che resta tolti i costi variabili. Si chiama margine di contribuzione, perché contribuisce a pagare i costi fissi"),
    (r"E=C-F","E è l'EBITDA: quello che resta delle vendite prima di ammortamenti, interessi e tasse"),
    (r"O=E-A","O è il risultato operativo: dice se il mestiere rende, chiunque abbia messo i soldi"),
    (r"U=(O-I)(1-t)","U è l'utile. Prima si toglie la banca, poi lo Stato prende la sua parte"),
    (r"m=\dfrac{U}{R}","il margine di guadagno. Se al posto di U metti E oppure O, ottieni gli altri due margini")],
   "I numeri di Velonda, in milioni.\n#EBITDA|300 × (1 − 60%) − 90|30\n#risultato operativo|30 − 6|24\n#utile|(24 − 4) × (1 − 25%)|15\nE i tre margini.\n#EBITDA|30 ÷ 300|10%\n#risultato operativo|24 ÷ 300|8%\n#utile|15 ÷ 300|5%",
   "Il 25% di imposte è un numero tondo per fare il conto. Quelle vere dipendono dal Paese e da tante regole. E nelle relazioni vere i costi variabili e quelli fissi spesso non sono separati."),
  quandono("Quando un margine da solo inganna","Il margine dice quanto è buono ogni euro di vendite. Non dice quanti sono.",
   [("Nordciclo, inventata, vende per 525 milioni e tiene 4 € ogni 100","Il margine è basso, ma vende tanto. L'utile è più alto di quello di Velonda.\n#Nordciclo|525 × 4%|21 milioni\n#Velonda|300 × 5%|15 milioni"),
    ("L'EBITDA è alto, ma le macchine sono vecchie","Gli ammortamenti qui non si vedono. Le macchine da ricomprare però sì: prima o poi si pagano."),
    ("L'utile sale perché l'azienda ha venduto un palazzo","È successo una volta sola. L'anno dopo quel guadagno non torna."),
    ("Due aziende fanno le stesse bici, una ha tanti debiti","Il risultato operativo è uguale, l'utile no: gli interessi sono diversi.")],
   "Prima di confrontare due aziende, controlla di guardare la stessa riga per tutte e due."),
  spiega(("Che cos'è il conto economico?",["la tabella che parte dalle vendite, toglie i costi uno per volta e arriva all'utile"]),
   ("Perché si toglie una riga per volta?",["ogni riga va a persone diverse: fornitori, lavoratori, banca, Stato","così vedi dove si perdono i soldi"]),
   ("Quando le vendite non bastano?",["quando i costi crescono quanto loro, o di più"]),
   ("Un'azienda ha ricavi per 40 milioni. I costi variabili sono il 45% dei ricavi. I costi fissi sono 14 milioni, gli ammortamenti 2, gli interessi 1. Le tasse sono il 25%. Quanto è l'utile?",r"\bigl(40\times(1-45\%)-14-2-1\bigr)\times(1-25\%)","3,75 milioni","Una riga alla volta, in milioni.\n#tolti i costi variabili|40 × (1 − 45%)|22\n#prima delle tasse|22 − 14 − 2 − 1|5\n#l'utile|5 × (1 − 25%)|3,75"))],
 adesso="Davanti a vendite enormi chiedo: di ogni 100 €, quanti ne restano?",scena=[['registratoreCassa','300 milioni'],['forbici','i costi'],['sacco','ai soci',1]],serve="Az1.1.1",
 vero="Scegli un'azienda quotata che conosci e cerca sul suo sito «relazione finanziaria annuale». Trova la riga dei ricavi e quella dell'utile, e dividi la seconda per la prima.",fonti=[TUF154,CONSOBREL,VENTISEI])

# ------------------------------------------------------------------ 2. una volta sola, o ogni anno
ck(3000-2100,900); ck(75*10*.8,600); ck(240*.3,72); ck(60*.8,48); ck(64+32,96); ck(72-64,8); ck(48-32,16); ck(8/24*100,33.33); ck(16/24*100,66.67); ck(24-24,0)
ck(36*5-10,170); ck(15+30*5*.6,105); ck((100+50+25)*40-100*60,1000); ck(60/(1-.9),600)
L('Az1',2,2,
 scommetti("Velonda, azienda inventata, vende bici per 240 milioni l'anno. Vende anche ricambi e riparazioni, per 60 milioni. Poi paga i pezzi, le persone, la fabbrica e le macchine. Restano 24 milioni, prima di interessi e tasse.","Quei 24 milioni da dove arrivano, soprattutto?",
  ["Dalle bici: ne vende per molto di più","Dai ricambi: su quelli resta di più","Metà e metà, più o meno"],1,"Dai ricambi: 16 milioni su 24. Le bici ne lasciano 8, anche se portano quattro volte le vendite.",esito="In realtà"),
 guarda(barre([["Le vendite",[["80",'a',"240"],["20",'g',"60"]],"300 milioni"],["Tolti i pezzi",[["60",'a',"72"],["40",'g',"48"]],"120 milioni"],["Tolte anche fabbrica e persone",[["33.333",'a',"8"],["66.667",'g',"16"]],"24 milioni"]],max=100,leg=[['a',"bici nuove"],['g',"ricambi e riparazioni"]]),None,None),
 fai('secchi',"","","",secchi=["Una volta","Tornano"],scene=[
  ["Le lamette di un rasoio",1,""],["Una cucina nuova",0,""],["Il controllo della caldaia, ogni anno",1,""],["Il vestito da sposa",0,""],["L'abbonamento a una serie di film",1,""],["Un ascensore appena montato",0,""],["La manutenzione di quell'ascensore",1,""]]),
 domanda("Due aziende vendono macchine del caffè. Alla prima, su ogni macchina, restano 40 €, e puoi usare le capsule che vuoi. La seconda su ogni macchina perde 10 €. Però funziona solo con le sue capsule, e su quelle le restano 5 € al mese. Dopo tre anni, quale ha guadagnato di più da un cliente?",
  [("La seconda: 170 € contro 40",1),("La prima: la seconda parte in perdita","-"),("La seconda: 180 € contro 40","-")],"-","-"),
 nome("Ricavi ricorrenti","-",
  [("i ricambi di dieci anni",r"600=\C{10}\times\D{75}\times\E{80\%}"),("più la bici",r"\A{1.500}=\B{900}+600"),("con le lettere",r"\A{V}=\B{b}+\C{n}\cdot\D{c}\cdot\E{m}")],
  [("V","quanto lascia in tutto un cliente, tolti i pezzi"),("b","quello che resta il giorno della vendita"),("n","per quanti anni torna"),("c","quanto spende ogni anno"),("m","la parte che resta, tolti i pezzi")],conto="In realtà",
  esame=[("ricavi ricorrenti: vendite che tornano da sole ogni anno","recurring revenue"),("modello d'impresa: chi paga, per che cosa, quanto resta","business model"),("quello che resta tolti i costi variabili","contribution margin"),("valore di un cliente in tutti gli anni","customer lifetime value")],
  regole=dict(anno=2026,x=["Chi è quotato in Borsa e fa mestieri diversi deve dividere i conti per **settore**: quanto vende e quanto guadagna ognuno. La regola si chiama IFRS 8. Trovi la tabella nella relazione annuale, tra le note."],fonti=[IFRS8])),
 piana=d3("Su una stampante a chi la vende restano 15 €. Poi il cliente compra 30 € di cartucce l'anno, per cinque anni. Su quelle resta il 60%. Quanto lascia in tutto un cliente?",[("105 €",1),("165 €","-"),("90 €","-")],"-","-"),
 tosta=d3("Un'app spende 60 € di pubblicità per ogni cliente nuovo. All'inizio di ogni anno, chi c'è le lascia 40 €. Alla fine dell'anno, però, metà dei clienti se ne va. Ne prende 100 e aspetta tre anni. Com'è andata?",
  [("Ha guadagnato 1.000 €",1),("Ha guadagnato 6.000 €","-"),("Ha perso 2.000 €","-")],"-","-"),
 fondo=[perche("Quanto vale un cliente che ogni anno potrebbe andarsene?",["ogni anno il cliente lascia \\(g\\) euro, tolti i costi variabili","ogni anno resta con probabilità \\(s\\), sempre la stessa","i soldi di domani contano come quelli di oggi"],
   [(r"V=g+g\,s+g\,s^2+\dots","il primo anno c'è di sicuro. Il secondo con probabilità s, il terzo solo se è rimasto due volte"),
    (r"s\,V=g\,s+g\,s^2+\dots","moltiplica tutto per s: è la stessa fila, senza il primo pezzo"),
    (r"V-s\,V=g","togli la seconda riga dalla prima. Resta solo g"),
    (r"V=\dfrac{g}{1-s}","raccogli V e dividi. 1 − s è la parte di clienti che ogni anno se ne va")],
   "Un cliente di Velonda lascia 75 € l'anno di ricambi, e ne restano 60. Mettiamo che ogni anno resti con lei il 90% dei clienti.\n#quanto lascia in media|60 ÷ (1 − 90%)|600 €\nIl 10% se ne va ogni anno: in media un cliente resta dieci anni. Se ne resta l'80%, vale la metà.\n#con l'80%|60 ÷ (1 − 80%)|300 €",
   "Un cliente di domani vale meno di uno di oggi, perché i soldi arrivano dopo. Nei conti veri ogni anno si divide anche per il tasso di interesse. E la parte di clienti che resta cambia: di solito i più affezionati restano."),
  quandono("Quando i soldi che tornano smettono di tornare","Chi investe ama i ricavi ricorrenti, perché si prevedono meglio. Ma non sono garantiti.",
   [("Qualcuno fa lo stesso pezzo e lo vende a metà prezzo","I clienti passano a lui. L'azienda ha venduto la bici, e il guadagno lo prende un altro."),
    ("L'azienda vende meno bici per qualche anno","Dopo un po' ci sono meno bici da riparare. Il calo dei ricambi arriva in ritardo, quando sembra tutto passato."),
    ("L'azienda alza troppo il prezzo dei ricambi","Subito guadagna di più. Alla bici dopo, il cliente cambia marca."),
    ("La bici è regalata, contando sui ricambi","Se i clienti non tornano, lo sconto iniziale non si recupera più.")],
   "La domanda giusta è: che cosa lega il cliente all'azienda, e quanto è facile per un altro portarglielo via?"),
  spiega(("Che cosa sono i ricavi ricorrenti?",["vendite che tornano da sole ogni anno, senza cercare un cliente nuovo"]),
   ("Perché su un ricambio resta di più?",["costa poco da fare","chi ha già la bici ha bisogno proprio di quel pezzo"]),
   ("Quando non bastano?",["quando un altro fa lo stesso pezzo a meno","quando le riparazioni le paga l'azienda, in garanzia"]),
   ("Una palestra spende 90 € per trovare un cliente. Lui le lascia 25 € al mese e resta otto mesi. Quanto ci guadagna la palestra?",r"8\times 25-90","110 €","Prima quello che lascia, poi quello che è costato.\n#in otto mesi|8 × 25|200 €\n#guadagna|200 − 90|110 €"))],
 adesso="Un cliente che torna ogni anno può valere più di una grande vendita.",scena=[['bici','una volta'],['calendario','dieci anni'],['cassettaAttrezzi','i ricambi',1]],serve="Az1.2.1",
 vero="Prendi una cosa che hai in casa e che ti fa ricomprare qualcosa: una stampante, un rasoio, la macchina del caffè. Somma quanto spendi in un anno di ricambi.",fonti=[VANMOOF,VANMOOF2,IFRS8])

# ------------------------------------------------------------------ 3. a parità di negozi
ck((590-500)/500*100,18); ck(590-110,480); ck((480-500)/500*100,-4); ck(172+0,172); ck(174+136+98+72,480); ck(180+140+100+80,500); ck(500*.6-4*65,40); ck(590*.6-6*65,-36)
ck((9.6-2-8)/8*100,-5); ck(4.32/4,1.08); ck((4.32-5)/5*100,-13.6); ck((660-78-600)/600*100,-3); ck((36-3.9-30)/30*100,7); ck(1.1/1.25,.88); ck(1.25*.96*1.05,1.26)
L('Az1',2,3,
 stima("Bora è una catena inventata di gelaterie. L'anno scorso aveva quattro negozi e vendeva per 500.000 €. Quest'anno ne apre altri due, e vende per 590.000 €: il 18% in più. Dentro ci sono i 110.000 € dei due negozi nuovi.","Di quanto cambiano le vendite dei quattro negozi vecchi?",-20,20,1,-4,1,"%",
  "Scendono del 4%. Il totale cresce solo perché ci sono due negozi in più.",esito="I vecchi fanno"),
 guarda(fig('colonne',x=["l'anno scorso","quest'anno"],s=[["",'a',["500","480"]],["",'g',["0","110"]]],et='n0',max=640,linea=[500,""],leg=[['a',"i quattro vecchi: prima 500, adesso 480"],['g',"i due nuovi: 110"]],lab="Le vendite di Bora: 500 mila euro l'anno scorso, 590 quest'anno, di cui 110 dei negozi nuovi"),None,None),
 fai('indagine',"","","",indizi=dict(titolo="Palestre, un anno in sei righe",righe=[
  ["Ricavi dell'anno scorso","8 milioni",1,"-"],["Ricavi di quest'anno","9,6 milioni",1,"-"],["Crescita dei ricavi","+20%",0,"-"],["Palestre","18, erano 15",0,"-"],["Ricavi delle 3 palestre nuove","2 milioni",1,"-"],["Persone che ci seguono online","+35%",0,"-"]])),
 domanda("Una catena di dieci librerie vendeva per 5 milioni. Il primo giorno di quest'anno ne chiude una, che da sola faceva 1 milione. Le altre nove adesso vendono per 4,32 milioni. Come vanno i negozi rimasti?",
  [("Bene: +8%",1),("Male: −13,6%","-"),("Male: −10%, come i negozi","-")],"-","-"),
 nome("Crescita a parità di negozi","-",
  [("Bora senza i nuovi, in migliaia di €",r"480=\B{590}-\C{110}"),("contro l\'anno scorso",r"\A{-4\%}=\dfrac{480-\D{500}}{\D{500}}"),("con le lettere",r"\A{g}=\dfrac{\B{R_1}-\C{N}-\D{R_0}}{\D{R_0}}")],
  [("g","la crescita a parità di negozi"),("R_1","i ricavi di quest'anno, cioè tutte le vendite"),("N","quello che hanno venduto i negozi nuovi"),("R_0","i ricavi dell'anno scorso, con gli stessi negozi")],conto="I vecchi fanno",
  esame=[("crescita a parità di negozi","like-for-like growth, same-store sales growth"),("fatturato, ricavi","revenue, sales"),("un negozio nuovo che toglie clienti a uno vecchio","cannibalization"),("quanto cambia l'insieme delle cose vendute","product mix")]),
 piana=d3("Una catena di bar passa da 600 a 660 mila euro di vendite. I bar aperti quest'anno ne hanno fatti 78 mila. Di quanto cambiano i bar vecchi?",[("Scendono del 3%",1),("Salgono del 10%","-"),("Salgono del 13%","-")],"-","-"),
 tosta=d3("Un chiosco vende granite. Quest'anno alza i prezzi del 25%, e le vendite in euro salgono del 10%. Di quanto cambia il numero di granite?",
  [("Scende del 12%",1),("Scende del 15%","-"),("Sale del 10%","-")],"-","-"),
 fondo=[perche("Da dove viene la crescita?",["ogni negozio vende in media \\(q\\) pezzi al prezzo \\(p\\)","i negozi sono \\(n\\)","\\(\\nu,\\kappa,\\pi\\) sono le crescite di negozi, pezzi e prezzo. Si leggono «ni», «cappa» e «pi»"],
   [(r"R=n\cdot q\cdot p","i ricavi: negozi per pezzi per prezzo"),
    (r"1+g={(1+\nu)}{(1+\kappa)}{(1+\pi)}","se ognuno dei tre cresce, le crescite si moltiplicano"),
    (r"1+g_{LFL}=(1+\kappa)(1+\pi)","a parità di negozi il primo pezzo sparisce. LFL sta per «like for like»"),
    (r"\kappa=\dfrac{1+g_{LFL}}{1+\pi}-1","quanti pezzi in più per ogni negozio: la crescita vera, senza i prezzi")],
   "Mettiamo una catena con il 25% di negozi in più, prezzi su del 5% e pezzi per negozio giù del 4%.\n#il totale|(1 + 25%) × (1 − 4%) × (1 + 5%) − 1|26%\n#a parità di negozi|(1 − 4%) × (1 + 5%) − 1|0,8%\nIl titolo sul giornale dice +26%. I negozi vendono meno pezzi.",
   "C'è un quarto pezzo: che cosa si vende. Se i clienti passano dal cono piccolo a quello grande, il prezzo medio sale senza nessun aumento. E un negozio aperto da poco cresce in fretta da solo: per questo di solito entra nel confronto dopo un anno intero."),
  quandono("Quando la crescita a parità di negozi inganna","È un numero utile, ma ogni azienda sceglie come calcolarlo.",
   [("Ha chiuso i negozi peggiori","Restano solo quelli buoni, e la media sale. Il merito è di chi non c'è più."),
    ("Sono saliti tutti i prezzi","Se il listino sale del 6% e le vendite del 6%, i pezzi venduti sono gli stessi."),
    ("L'anno scorso i negozi erano chiusi per lavori","Il confronto è con un anno vuoto. Meglio guardarne due indietro."),
    ("Le vendite online sono contate dentro i negozi","I negozi sembrano pieni, ma i clienti comprano dal divano.")],
   "Cerca la nota che spiega come l'azienda fa il conto, e controlla che sia uguale a quella dell'anno prima."),
  spiega(("Che cosa misura?",["quanto crescono le vendite dei negozi che c'erano già l'anno prima"]),
   ("Perché si tolgono i negozi nuovi?",["aprire un negozio aggiunge vendite sempre, anche se i clienti non sono contenti"]),
   ("Quando il totale basta?",["quando i negozi sono gli stessi in tutti e due gli anni"]),
   ("Una catena di profumerie vendeva per 30 milioni. Ora vende per 36. I negozi nuovi ne hanno fatti 3,9. Quanto crescono i vecchi?",r"\dfrac{36-3{,}9-30}{30}","7%","Togli i nuovi, poi confronta. In milioni.\n#i vecchi, quest'anno|36 − 3,9|32,1\n#in più|32,1 − 30|2,1\n#la crescita|2,1 ÷ 30|7%"))],
 adesso="Davanti a «vendite in crescita» so chiedere: quanto fanno i negozi di prima?",scena=[['giornale','+18%'],['gelato','Bora'],['negozio','due nuovi',1]],serve="Az1.2.1",
 vero="Pensa a una catena che nella tua zona ha aperto da poco. I negozi vecchi sono pieni come prima? Se è quotata, cerca «like-for-like» nei suoi ultimi risultati.",fonti=[])

# ------------------------------------------------------------------ 4. la leva operativa
ck(270*.6,162); ck(270-162-90,18); ck((30-18)/30*100,40); ck(120/30,4); ck((18-6-4)*.75,6); ck((15-6)/15*100,60); ck(330*.4-90,42); ck(330*.6,198); ck((90+6+4)/.4,250); ck(250*.6,150); ck(250-150-90,10); ck(10-6-4,0); ck((90+6)/.4,240); ck(90/.4,225); ck(225*.4-90-6,-6); ck(225*.4-90-6-4,-10); ck((300-250)/300*100,16.67); ck(100/6,16.67)
ck(6000*8-40000,8000); ck(40000/8,5000); ck(1000/6000*100,16.67); ck(3000*1600-8e6,-3.2e6); ck(3000/3,1000); ck(2000/3,666.67); ck(300*.3-60,30); ck(270*.3-60,21); ck(120/20,6)
L('Az1',2,4,
 scommetti("Velonda, azienda inventata, vende bici e ricambi per 300 milioni. Pagati i pezzi, le persone e la fabbrica, gliene restano 30. Non è ancora l'utile: poi toglie 6 per le macchine, 4 per la banca, e le tasse. L'anno dopo vende il 10% in meno, agli stessi prezzi.","Di quanto scendono quei 30 milioni?",
  ["Del 10%, come le vendite","Di meno: calano anche i costi","Del 40%, quattro volte tanto"],2,"Del 40%: da 30 a 18 milioni. I pezzi si comprano solo se servono, ma la fabbrica costa come prima.",esito="In realtà"),
 guarda(barre([["Oggi",[["180",'c',"180"],["90",'n',"90"],["30",'m',"30"]],"300 di vendite"],["Vendite −10%",[["162",'c',"162"],["90",'n',"90"],["18",'m',"18"]],"270"],["Vendite +10%",[["198",'c',"198"],["90",'n',"90"],["42",'m',"42"]],"330"],["Il pareggio",[["150",'c',"150"],["90",'n',"90"],["10",'m',"10"]],"250, ne restano 10"]],max=330,leg=[['c',"pezzi"],['n',"fabbrica e persone"],['m',"resta per macchine, banca, tasse e soci"]]),None,None),
 fai('leva',"","","",
  leva=dict(nome="Spettatori in un mese",min=3000,max=6000,step=250,da=6000,u='n0',calc=dict(i="10*x",v="2*x",r="8*x-40000",c="(6000-x)/6000"),
   val=[["Spettatori in meno","c","%0"],["Resta al cinema","r","e0"]],ok="abs(r)<1",a=5000,
   fig=barre([["Entrano",[["i",'a']],"{i|e0}"],["Escono",[["v",'c'],["40000",'n']],"{v+40000|e0}"],["Resta",[["max(0,r)",'m']],"{r|e0}"]],max=60000,leg=[['c',"costi variabili"],['n',"costi fissi"]]))),
 domanda("Pedalta, azienda inventata, apre un reparto di bici da corsa. Vende ogni bici a 4.000 € e ne spende 2.400 di pezzi. Il reparto costa 8 milioni l'anno, macchine comprese, comunque vada. Quest'anno ne vende 3.000. Com'è andata?",
  [("Perde 3,2 milioni",1),("Guadagna 4 milioni","-"),("Guadagna 4,8 milioni","-")],"-","-"),
 nome("Leva operativa","-",
  [("Velonda",r"\A{4}=\dfrac{\B{120}}{\B{120}-\C{90}}"),("con le lettere",r"\A{L}=\dfrac{\B{M}}{\B{M}-\C{F}}"),("il pareggio di Velonda",r"\D{250}=\dfrac{\C{90}+6+4}{\E{40\%}}"),("il pareggio, con le lettere",r"\D{P}=\dfrac{\C{F}+A+I}{\E{m}}")],
  [("L","la leva operativa: quante volte il risultato si muove più delle vendite"),("M","quello che resta delle vendite, tolti i costi variabili"),("F","i costi fissi, senza ammortamenti e interessi"),("P","il pareggio dell'azienda: le vendite che bastano a coprire tutti i costi. Senza I è il **pareggio operativo**"),("A","gli ammortamenti: il pezzo di quest'anno delle macchine"),("I","gli interessi, che vanno alla banca"),("m","la parte di ogni euro che resta, tolti i costi variabili")],conto="In realtà",
  esame=[("leva operativa","operating leverage, degree of operating leverage"),("costi fissi e costi variabili","fixed and variable costs"),("pareggio dell'azienda; senza gli interessi, pareggio operativo","break-even point; operating break-even point"),("quanto possono scendere le vendite prima del pareggio","margin of safety")]),
 piana=d3("Un chiosco ha 3.000 € al mese di costi fissi, tutti compresi: affitto, stipendi, macchine e banca. Vende un panino a 5 €, e gli ingredienti costano 2 €. Quanti panini deve vendere al mese per non perdere?",[("1.000",1),("600","-"),("1.500","-")],"-","-"),
 tosta=d3("Una bottega vende borse a 100 €. Cuoio e filo costano 60 €. I costi fissi, tutti compresi, sono 20.000 € al mese: servono 500 borse per non perdere. Fa uno sconto del 10%. Adesso quante ne servono?",
  [("667",1),("550","-"),("Sempre 500","-")],"-","-"),
 fondo=[perche("Perché la leva operativa è proprio quel rapporto?",["i costi variabili sono una parte fissa dei ricavi, quindi di ogni euro resta \\(m\\)","i costi fissi \\(F\\) non si muovono","i prezzi restano gli stessi"],
   [(r"E=m\,R-F","E è quello che resta prima di ammortamenti, interessi e tasse"),
    (r"\Delta E=m\,\Delta R","se i ricavi cambiano di ΔR, i costi fissi spariscono dal conto. Δ si legge «delta» e vuol dire «di quanto cambia»"),
    (r"\dfrac{\Delta E}{E}=\dfrac{m\,R}{m\,R-F}\cdot\dfrac{\Delta R}{R}","dividi per E, poi moltiplica e dividi per R. Il primo pezzo è la leva operativa"),
    (r"L=\dfrac{M}{M-F}","con M = mR. Se F è zero la leva è 1. Se F si avvicina a M, la leva cresce senza limite"),
    (r"L_U=\dfrac{M}{M-F-A-I}","la leva sull'utile, o **leva totale**. Ammortamenti A e interessi I sono altri costi che non scendono. Le imposte, in percentuale, non cambiano il rapporto"),
    (r"P=\dfrac{F+A+I}{m}","il **pareggio dell'azienda**. Lì quello che resta tolti i pezzi, mP, paga tutti i costi fermi, e non avanza niente. L'utile è zero, quindi non ci sono imposte. Senza I è il **pareggio operativo**")],
   "Velonda, con le vendite giù del 10%.\n#la leva operativa|120 ÷ (120 − 90)|4\n#prima degli ammortamenti|10% × 4|40%\n#la leva sull'utile|120 ÷ (120 − 90 − 6 − 4)|6\n#l'utile|10% × 6|60%\nSono gli stessi cali che hai trovato una riga alla volta. Adesso il pareggio, in milioni di vendite. Dipende da quali costi ci metti.\n#solo fabbrica e persone|90 ÷ 40%|225\n#con le macchine, il pareggio operativo|(90 + 6) ÷ 40%|240\n#con la banca, il pareggio dell'azienda|(90 + 6 + 4) ÷ 40%|250\nChi si ferma a 225 crede di essere in pari, e invece perde.\n#il risultato operativo|225 × 40% − 90 − 6|−6 milioni\n#prima delle tasse|−6 − 4|−10 milioni\nDa 300 a 250 c'è un sesto. Se le vendite scendono di più, Velonda perde.\n#il margine di sicurezza|(300 − 250) ÷ 300|16,7%\nTorna anche con la leva. L'utile cala sei volte più delle vendite: per azzerarlo basta un sesto.\n#uno diviso la leva sull'utile|1 ÷ 6|16,7%",
   "La leva vale per un movimento a partire da oggi. Dopo un anno cattivo è già cambiata: le vendite sono 270 milioni.\n#tolti i costi variabili|270 × (1 − 60%)|108\n#la leva, dopo il calo|108 ÷ (108 − 90)|6\nPiù ti avvicini al pareggio, più diventa lunga.\nMolti libri contano anche gli ammortamenti tra i costi fissi, e guardano il risultato operativo. Prima di confrontare due leve, controlla come sono fatte.\n#la leva di Velonda, fatta così|120 ÷ (120 − 90 − 6)|5"),
  quandono("Quando i costi fissi si possono muovere","Fissi non vuol dire per sempre. Vuol dire: fermi per un po', mentre le vendite cambiano.",
   [("Velonda fa montare le bici a un'altra azienda","Mettiamo che i costi fissi scendano a 60 milioni e i variabili salgano al 70%. Oggi resta lo stesso. Con le vendite giù del 10%, il calo è più piccolo.\n#oggi|300 × 30% − 60|30 milioni\n#con 270 di vendite|270 × 30% − 60|21 milioni\n#il calo|(30 − 21) ÷ 30|30%"),
    ("Le vendite crescono tanto","A un certo punto serve una seconda fabbrica. I costi fissi salgono tutti insieme, come un gradino."),
    ("L'azienda taglia un reparto","Il costo scende, ma dopo mesi. E chiudere costa."),
    ("L'azienda fa sconti per vendere di più","Resta meno su ogni pezzo, quindi il pareggio si allontana.")],
   "Pochi costi fissi vuol dire meno paura negli anni cattivi, e meno guadagno in quelli buoni."),
  spiega(("Che cos'è la leva operativa?",["quante volte il risultato si muove più delle vendite, perché i costi fissi restano fermi"]),
   ("Perché amplifica?",["quando vendi meno, i costi fissi non scendono con te","quando vendi di più, non salgono"]),
   ("Quando è pericolosa?",["quando sei vicino al pareggio: basta poco per andare in perdita"]),
   ("Un'azienda vende per 50 milioni. I costi variabili sono il 40% e i costi fissi 24 milioni. Se le vendite salgono del 10%, di quanto sale quello che resta?",r"\dfrac{50\times60\%}{50\times60\%-24}\times10\%","50%","In milioni.\n#tolti i costi variabili|50 × 60%|30\n#resta|30 − 24|6\n#la leva|30 ÷ 6|5\n#quello che resta sale del|10% × 5|50%"))],
 adesso="Se le vendite calano, conto prima i costi che restano fermi.",scena=[['altalena','in bilico'],['fabbrichetta','costa uguale',1]],serve="Az1.2.1",
 vero="Prendi il bar o il negozio dove vai più spesso. Scrivi tre costi che paga anche in un giorno senza clienti, e tre che paga solo se vende.",fonti=[])

# ------------------------------------------------------------------ 5. tre futuri
ck(10*.25+15*.5+22*.25,15.5); ck(10*.4*.75,3); ck(5/3*10,16.7,.04); ck(7/3*10,23.3,.04); ck(283.3*.6*0+300-16.7,283.3); ck(10/20*250,125); ck(22/20*250,275); ck(15/20*250,187.5)
ck(6500*.25+8000*.5+9500*.25,8000); ck(4*.5+8*.3+20*.2,8.4); ck(32/3,10.67); ck(10*.6-5*.4,4); ck(90*.3-20,7); ck(100*.25-20,5); ck(18.25**.5,4.27); ck(283.3/2,141.65)
L('Az1',2,5,
 stima("Nora ha azioni di Velonda, azienda inventata. Si chiede quanto guadagnerà l'anno prossimo. Immagina tre futuri: 10 milioni in 25 casi su 100, 15 in 50 casi, 22 negli altri 25. In media fanno 15,5 milioni.","In quanti casi su 100 Velonda guadagna meno di 15,5?",0,100,5,75,5,"casi",
  "In 75 casi su 100. La media sta in mezzo ai numeri, non in mezzo ai casi. E 15,5 non succede mai.",esito="Succede in"),
 guarda(fig('griglia',n="100",col=20,forma='punto',gruppi=[["25",'c'],["50",'a'],["25",'m']],leg=[['c',"10 milioni"],['a',"15 milioni"],['m',"22 milioni"]],lab="Cento anni possibili: 25 da 10 milioni, 50 da 15, 25 da 22"),None,None),
 fai('scelta',"","","",scelte=dict(opz=[
   ["8.417 notti","Il numero esatto, uscito da un programma","Sembra seria perché è precisa. Ma negli ultimi anni le notti sono andate da 6.000 a 9.500: nessuno sa l'ultima cifra. Se sbaglia, non ti ha detto di quanto.",0],
   ["Tra 0 e 50.000 notti","Così non sbagli mai","È vero, non sbaglia. Ma non serve: con 0 notti non assumi nessuno, con 50.000 ti serve un altro campeggio.",0],
   ["8.800 notti, sicuro","L'anno scorso è cresciuto del 10%, quindi ancora","Un anno buono non dice che il prossimo è uguale. E «sicuro» toglie la domanda più utile: che cosa fai se va male?\n#il suo conto|8.000 × 1,10|8.800",0],
   ["6.500, 8.000 o 9.500 notti","In 25, 50 e 25 casi su 100. Con meno di 2.000 prenotazioni a maggio, vale la prima","Dice che cosa può succedere, quanto spesso, e quando cambiare idea. Assumi le persone per 6.500 notti. Le altre le chiami solo se a maggio le prenotazioni ci sono.",1]],
  difendi=d3("Rally protesta: «Tre numeri? Allora non sai quante notti venderai!» Che cosa gli rispondi?",[("Vero, ma so che cosa fare in ognuno",1),("Hai ragione, scelgo quello di mezzo","Il numero di mezzo esce in 50 casi su 100. Negli altri 50 saresti senza un piano."),("La media è 8.000: succederà quello","La media serve per confrontare. Non è una promessa: in 50 casi su 100 le notti sono molte di meno o molte di più.")],"Una previsione serve a decidere adesso. Per farlo ti basta sapere che cosa fai se va male, se va normale e se va bene."))),
 domanda("Un'azienda di giochi aspetta il Natale. In 50 casi su 100 guadagna 4 milioni, in 30 casi 8, in 20 casi 20. Quanto guadagna in media?",
  [("8,4 milioni",1),("10,7 milioni","-"),("4 milioni","-")],"-","-"),
 nome("Scenario","-",
  [("un futuro, per i suoi casi",r"\C{10}\times\B{25\%}=2{,}5"),("la media di Velonda",r"\A{15{,}5}=2{,}5+7{,}5+5{,}5"),("con le lettere",r"\A{E}=p_1U_1+p_2U_2+p_3U_3")],
  [("E","la media dei futuri, ognuno con il suo peso"),("p_1, p_2, p_3","in quanti casi su 100 succede ogni futuro. In tutto fanno 100"),("U_1, U_2, U_3","l'utile in ogni futuro")],conto="Succede in",
  esame=[("scenario: un futuro possibile, con la sua probabilità","scenario analysis"),("media pesata dei futuri, valore atteso","expected value"),("cambiare un dato per volta e vedere quanto si muove l'utile","sensitivity analysis"),("quante volte una cosa è successa agli altri","base rate")]),
 piana=d3("Una bancarella al mercato, se c'è il sole, guadagna 100 €. Se piove perde 50 €. Il sole c'è in 60 giorni su 100. Quanto guadagna in media al giorno?",[("40 €",1),("80 €","-"),("25 €","-")],"-","-"),
 tosta=d3("Un'azienda vende per 100 milioni. I pezzi costano il 70% delle vendite, la fabbrica 20 milioni. Restano 10 milioni. Quale errore di previsione le farebbe più male?",
  [("I pezzi costano il 75% e non il 70%",1),("Le vendite sono 90 e non 100","-"),("Uguale: in tutti e due i casi −5","-")],"-","-"),
 fondo=[perche("Quanto è larga una forchetta?",["ogni futuro \\(i\\) ha un utile \\(U_i\\) e una probabilità \\(p_i\\), e le probabilità fanno 1","i costi variabili seguono i ricavi, i fissi no","le imposte sono una parte \\(t\\) di quello che resta"],
   [(r"E=\sum_i p_i\,U_i","la media pesata. \\(\\sum\\) vuol dire «somma tutti i casi»"),
    (r"\Delta U=m\,(1-t)\,\Delta R","la sensibilità: quanto cambia l'utile se i ricavi cambiano di ΔR. m è la parte di ogni euro che resta tolti i costi variabili"),
    (r"\Delta R=\dfrac{\Delta U}{m\,(1-t)}","girata al contrario: quanto devono muoversi le vendite per arrivare a un certo utile"),
    (r"\sigma=\sqrt{\sum_i p_i\,(U_i-E)^2}","quanto i futuri stanno lontani dalla media. Si chiama deviazione standard, e si legge «sigma»")],
   "Quanto devono muoversi le vendite di Velonda per passare da 10 a 22 milioni di utile?\n#di ogni euro, tolti i pezzi|1 − 60%|40%\n#tolte anche le tasse|40% × (1 − 25%)|30%\n#la forchetta delle vendite|(22 − 10) ÷ 30%|40 milioni\nE quanto stanno lontani i tre futuri dalla media.\n#il primo|25% × (10 − 15,5)^2|7,5625\n#il secondo|50% × (15 − 15,5)^2|0,125\n#il terzo|25% × (22 − 15,5)^2|10,5625\n#la deviazione standard|(7,5625 + 0,125 + 10,5625)^(0,5)|4,27",
   "I tre futuri sono una semplificazione: in mezzo ce ne sono infiniti altri. E le probabilità le hai scelte tu. Se cambi quelle, cambia la media."),
  quandono("Perché le forchette sono quasi sempre troppo strette","Uno studio del 2013 ha raccolto più di 13.000 previsioni di direttori finanziari americani sulla Borsa. Dovevano dare una forchetta giusta 8 volte su 10. È stata giusta 36 volte su 100.",
   [("Parti dagli altri, non dalla tua azienda","Mettiamo che, su 50 aziende che volevano raddoppiare l'utile, ci siano riuscite in 5. Prima di dire «la mia ce la farà», parti da lì. Si chiama tasso di base.\n#quante volte succede|5 ÷ 50|10%"),
    ("Cambia un dato per volta","Prima le vendite, poi il costo dei pezzi. Scopri quale sposta di più l'utile, e su quello cerca più notizie."),
    ("Allarga","Pensa al caso peggiore che ti viene in mente, e poi vai un po' più in là."),
    ("Scrivi la data e i numeri","Tra un anno rileggi. È l'unico modo per sapere se le tue forchette sono troppo strette.")],
   "Una buona previsione non è quella che indovina. È quella che ti prepara anche al caso brutto."),
  spiega(("Che cos'è uno scenario?",["un futuro possibile, con la sua probabilità"]),
   ("Perché farne tre?",["uno solo non dice di quanto puoi sbagliare","il futuro brutto ti fa preparare qualcosa prima"]),
   ("Quando tre futuri non bastano?",["quando può succedere una cosa mai vista, come un incendio o una legge nuova"]),
   ("In 20 casi su 100 un'azienda perde 5 milioni, in 50 ne guadagna 6, in 30 ne guadagna 12. Quanto fa in media?",r"20\%\times(-5)+50\%\times6+30\%\times12","5,6 milioni","Ogni risultato per i suoi casi, in milioni. La perdita va con il meno.\n#il futuro brutto|20% × (−5)|−1\n#quello normale|50% × 6|3\n#quello buono|30% × 12|3,6\n#+in media|somma|5,6"))],
 adesso="Un numero solo non mi basta: voglio anche l'anno brutto e quello buono.",scena=[['sferaCristallo','15,5'],['bivio','tre futuri',1]],serve="Az1.2.4",
 vero="Prova con una spesa tua, come la prossima bolletta. Scrivi tre cifre e in quanti casi su 100 aspetti ognuna. Quando arriva la bolletta, rileggi.",fonti=[MISCAL])

racconto('Az1',2,"Siamo nell'officina delle bici. Un cliente ha appena pagato 3.000 €, e Rally guarda la cassa come se fosse tutta sua. Nora prende una matita, gira lo scontrino e comincia a togliere, una riga per volta.",
 ["leggere i conti di un'azienda, dalle vendite all'utile","capire da dove arriva davvero il guadagno","prevedere che cosa succede se le vendite scendono"])
consegna('Az1-2-1',"Metti in fila le righe, dalle vendite all'utile","Sono i conti di una panetteria inventata, in un anno. Prima i costi che seguono le vendite, poi quelli che restano fermi. Alla fine la banca e lo Stato. Hai finito quando le sette righe sono al loro posto.")
consegna('Az1-2-2',"Una volta sola, o tornano ogni anno?","Mettiti dalla parte di chi vende. Dopo questa vendita lo stesso cliente torna a pagare, senza che tu debba cercarne uno nuovo?","Sette vendite, due secchi")
consegna('Az1-2-3',"Trova i tre numeri che dicono come vanno le palestre vecchie","Una catena inventata di palestre scrive ai soci: «Un anno da record». Le palestre nuove hanno aperto tutte quest'anno. Tocca solo le righe che ti servono per il conto.")
consegna('Az1-2-4',"Togli spettatori finché al cinema non resta più niente","Un cinema inventato vende 6.000 biglietti al mese, a 10 €. Per ognuno ne paga 2 a chi ha fatto il film. Affitto, stipendi e macchine costano 40.000 € al mese, comunque vada. Debiti non ne ha.","al cinema non resta niente")
consegna('Az1-2-5',"Scegli la previsione che ti aiuta di più a decidere","È marzo. Un campeggio inventato deve decidere quante persone assumere per l'estate. L'anno scorso ha venduto 8.000 notti. Negli ultimi cinque anni è andato da 6.000 a 9.500.")
