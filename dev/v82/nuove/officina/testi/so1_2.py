"""So1, capitolo 2, «Ma arrivano tutte adesso, le spese?». La cisterna sul tetto.
Che cosa invecchia: il prezzo medio dell'assicurazione auto (nella 1, ogni gennaio); i tassi medi di conti e depositi (nella 2, ogni febbraio); il tasso medio delle carte revolving (nella 3, ogni tre mesi).
Protagonista è chi legge, con Rally che sbaglia per primo. Nessuna marca e nessuna banca vera: gli importi dei casi sono inventati. Il bollo auto non si usa mai: dal 2027 molte auto non lo pagano."""
from scrivi import *
RCA=("ACI, il prezzo medio dell'assicurazione auto: 422 €, secondo trimestre 2026 (dati IVASS)","https://www.lautomobile.aci.it/attualita/assicurazione-rc-auto-il-premio-sale-a-422-euro/")
SUSS=("Sussman e Alter, «The Exception Is the Rule», Journal of Consumer Research, 2012 (in inglese)","https://ideas.repec.org/a/oup/jconrs/doi10.1086-665833.html")
ABI=("ABI, rapporto mensile di novembre 2026: tassi medi di conti e depositi","https://www.bancaria.it/upl/2026-11.pdf")
VINC=("Facile.it, come funzionano i depositi vincolati","https://www.facile.it/conti/guida/conto-deposito-piu-rendimenti-con-il-vincolo-delle-somme.html")
KVW=("Kaplan, Violante e Weidner, «The Wealthy Hand-to-Mouth», Brookings, 2014 (in inglese)","https://www.brookings.edu/articles/the-wealthy-hand-to-mouth/")
USURA=("Banca d'Italia, i tassi medi da ottobre a dicembre 2026","https://www.bancaditalia.it/media/comunicati/documenti/2026-02/cs-rilevazione-trim-antiusura-30.09.2026.pdf")
ABF=("Diritto Bancario, quando la banca può sospendere la carta (D.Lgs. 11/2010, articolo 6)","https://www.dirittobancario.it/art/sospensione-della-carta-di-credito-e-diligenza-dellintermediario/")
BOSTON=("Greene e Stavins, Federal Reserve di Boston, «Credit Card Debt Puzzle», 2022 (in inglese)","https://www.bostonfed.org/publications/research-department-working-paper/2022/credit-card-debt-puzzle-liquid-assets-to-pay-bills")
DETRAE=("Altroconsumo, la detrazione degli interessi del mutuo","https://www.altroconsumo.it/soldi/730/consigli/detrazione-mutuo")
NBERUK=("NBER, il risparmio in busta paga che parte da solo, Regno Unito, 2024 (in inglese)","https://www.nber.org/papers/w32581")
NBERUS=("NBER, il risparmio automatico su tanti anni, Stati Uniti, 2024 (in inglese)","https://www.nber.org/papers/w32828")
ISTAT=("Istat via Il Sole 24 Ore: a novembre 2026 i prezzi sono saliti del 5,4% in un anno (in inglese)","https://en.ilsole24ore.com/art/istat-inflation-04-per-cent-in-november-54-per-cent-for-the-year-AJ0yoknC")
# ------------------------------------------------------------------ 1. le spese che tornano
def saldi(sp,v,s=0,inizio=1):
    o=[]
    for j in range(12):
        m=(inizio-1+j)%12+1; s+=v-sp.get(m,0); o.append(s)
    return o
SP={2:300,4:400,7:1200,10:240,11:260}
assert sum(SP.values())==2400 and saldi(SP,200)==[200,100,300,100,300,500,-500,-300,-100,-140,-200,0]
assert saldi(SP,200,500)==[700,600,800,600,800,1000,0,200,400,360,300,500] and saldi(SP,200,0,8)==[200,400,360,300,500,700,600,800,600,800,1000,0]
assert min(saldi({3:300,5:180,9:240},60))==-180 and min(saldi({6:660,9:540,12:300},125))==-75 and saldi({5:480,11:360},70)[4]==-130 and min(saldi({3:600,9:600},100))==-300
assert min(saldi({2:300,4:400,12:1200,10:240,11:260},200))==0 and saldi({2:300,4:400,9:1200,10:240,11:260},200)[8]==-100
ck(1900/7,271.43); ck(422/12,35.17); ck(saldi({3:300,5:180,9:240},60)[2],-120)
SALDO="200*t-se(t>=2,300,0)-se(t>=4,400,0)-se(t>=7,1200,0)-se(t>=10,240,0)-se(t>=11,260,0)"
L('So1',2,1,
 scommetti("Ogni anno ti aspettano cinque spese: occhiali 300 € a febbraio, gomme 400 ad aprile, vacanza 1.200 a luglio, dentista 240 a ottobre, corso 260 a novembre. Da gennaio metti via 200 € al mese, e parti da zero.","A luglio paghi la vacanza. Che cosa succede?",
  ["Basta: 200 € al mese è la media giusta","Mancano 500 €","Mancano 1.000 €"],1,"Mancano 500 €. La media è giusta, ma la spesa più grossa arriva prima dei soldi.",esito="La risposta è"),
 guarda(fig('colonne',x=["G","F","M","A","M","G","L","A","S","O","N","D"],s=[["","m",[200,100,300,100,300,500,-500,-300,-100,-140,-200,0]]],leg=[['m',"nel barattolo a fine mese"],['c',"mancano"]],lab="I soldi nel barattolo alla fine di ogni mese: sopra zero fino a giugno, a luglio 500 euro sotto"),None,None),
 fai('leva',"","","",ob="il barattolo non va mai sotto zero",
  leva=dict(nome="Nel barattolo, il primo gennaio",min=0,max=1000,step=50,da=0,u='e0',calc=dict(p="x-500",f="x-100"),
   val=[["Il mese più basso","p","e0"],["A dicembre","x","e0"]],ok="p>=0",a=500,
   fig=fig('colonne',n=["1","12"],s=[["","m","x+"+SALDO]],min=-600,max=2000,xl=[["1","gen"],["4","apr"],["7","lug"],["10","ott"]],leg=[['m',"nel barattolo"],['c',"mancano"]],lab="I dodici mesi del barattolo, con la scorta che hai scelto"))),
 domanda("Metti via 60 € al mese, da gennaio. Servono 300 € a marzo per lo scooter, 180 a maggio per il tagliando, 240 a settembre per i libri. Quanti soldi devono esserci già nel barattolo, all'inizio, per non andare mai sotto zero?",
  [("180 €",1),("120 €","-"),("300 €","-")],"-","-"),
 nome("Accantonamento","-",
  [("luglio, con i numeri",r"\A{500}=\B{1.900}-\C{7}\times\D{200}"),("con le lettere",r"\A{S}=\B{U}-\C{m}\times\D{v}")],
  [("S","la scorta: i soldi che devono esserci all'inizio"),("U","tutte le spese dall'inizio fino al mese peggiore, compreso"),("m","quanti mesi sono passati, contando quello"),("v","quanto metti via ogni mese")],"Il mese peggiore è quello in cui la differenza è più grande.",
  esame=[("spesa prevedibile: sai già che arriverà, anche se non ogni mese","irregular but expected expense"),("accantonamento: un po' al mese per una spesa che arriverà","setting aside, provision"),("fondo per una spesa futura","sinking fund"),("preventivo di cassa: le entrate e le uscite mese per mese","cash budget")]),
 piana=d3("Da gennaio metti via 70 € al mese, e parti da zero. A maggio ci sono 480 € da pagare. A novembre altri 360. Quanto ti manca a maggio?",[("130 €",1),("Niente","-"),("410 €","-")],"-","-"),
 tosta=d3("Ti aspettano 660 € a giugno, 540 a settembre e 300 a dicembre. Metti via la media, 125 € al mese, da gennaio. Quanti soldi devono esserci già nel barattolo, all'inizio?",[("75 €",1),("Niente","-"),("90 €","-")],"-","-"),
 fondo=[perche("Quanto è grande la scorta che serve?",["u è la spesa di un mese, e si conosce già","ogni mese metti via v, uguale per tutto l'anno","le spese stanno tutte in dodici mesi e l'anno dopo si ripetono"],
   [(r"v=\dfrac{1}{12}\sum_{i=1}^{12}u_i","\\(u_i\\) è la spesa del mese i, \\(\\sum\\) vuol dire «somma». v è la media: in dodici mesi quello che entra è uguale a quello che esce"),(r"B_t=S+t\,v-\sum_{i=1}^{t}u_i","\\(B_t\\) è quello che c'è nel barattolo alla fine del mese t: la scorta S, più i versamenti, meno le spese fatte fin lì"),(r"S\ge\sum_{i=1}^{t}u_i-t\,v","chiedi che \\(B_t\\) non sia mai sotto zero: la scorta deve coprire la distanza tra spese e versamenti"),(r"S^{*}=\max_{t}\Big(\sum_{i=1}^{t}u_i-t\,v\Big)","deve valere in tutti i mesi, quindi conta la distanza più grande. In un corso è il **fabbisogno massimo cumulato**"),(r"B_{12}=S","a fine anno versamenti e spese si annullano: la scorta è di nuovo lì, e non la rimetti più")],
   "Prova con le cinque spese: la distanza, nei mesi in cui si paga.\n#febbraio|300 − 200 × 2|−100 €\n#aprile|300 + 400 − 200 × 4|−100 €\n#luglio|300 + 400 + 1.200 − 200 × 7|500 €\n#ottobre|300 + 400 + 1.200 + 240 − 200 × 10|140 €\n#novembre|2.400 − 200 × 11|200 €\nLa più grande è 500 €: è la scorta. Dove il numero è negativo, i versamenti sono già avanti.",
   "La formula vuole spese note, con una data. Se una spesa che cade entro il mese peggiore costa di più, e tu versi come prima, la scorta deve crescere di altrettanto. Ma allora v è più bassa della media, e a dicembre la scorta non torna intera: ogni anno se ne consuma un pezzo."),
  quandono("Se non hai la scorta per partire","Tre strade, con le stesse cinque spese: 2.400 € l'anno, 200 al mese.",
   [("Cominci dopo la spesa più grossa","Parti ad agosto da zero. Le prossime spese sono piccole, e la vacanza è lontana dodici mesi.\n#a fine ottobre|200 × 3 − 240|360 €\n#a fine novembre|360 + 200 − 260|300 €\n#a fine giugno|300 + 200 × 7 − 300 − 400|1.000 €\n#a luglio|1.000 + 200 − 1.200|0 €"),
    ("Metti di più fino a luglio","Entro luglio servono i soldi di tre spese.\n#le spese fino a luglio|300 + 400 + 1.200|1.900 €\n#al mese, per sette mesi|1.900 ÷ 7|271,43 €\n#dopo, per cinque mesi|(240 + 260) ÷ 5|100 €"),
    ("Sposti la spesa più grossa","La vacanza va a dicembre.\n#versati, in dodici mesi|200 × 12|2.400 €\n#le altre quattro spese|300 + 400 + 240 + 260|1.200 €\n#a dicembre ci sono|2.400 − 1.200|1.200 €\nBastano giusto. A settembre invece ne mancherebbero ancora 100."),
    ("Un imprevisto non passa da qui","La lavatrice che si ferma non ha una data, quindi non puoi dividerla per i mesi. Per quella serve il **fondo di emergenza**, un barattolo che si tocca di rado.")],
   "Nel 2012 Sussman e Alter hanno chiesto a delle persone quanto avrebbero speso, e poi quanto avevano speso davvero. Sulle spese di tutti i giorni ci andavano vicino. Su quelle «eccezionali» spendevano quasi il doppio del previsto. Una sola sembra rara. Tutte insieme tornano ogni anno: per questo aiuta scriverle in un elenco solo."),
  spiega(("Che cos'è un accantonamento?",["soldi messi da parte un po' al mese","servono per una spesa che arriverà di sicuro"]),
   ("Perché la media dell'anno può non bastare?",["le spese non arrivano tutte a dicembre","se la più grossa arriva presto, i versamenti non l'hanno ancora raggiunta"]),
   ("Quando non serve una scorta di partenza?",["quando la spesa grossa è l'ultima dell'anno","quando cominci a mettere via subito dopo averla pagata"]),
   ("Due spese da 600 €, a marzo e a settembre. Metti via 100 € al mese da gennaio. Quanta scorta serve?",r"600-3\times100","300 €","A marzo hai fatto solo tre versamenti.\n#entro marzo hai messo|100 × 3|300 €\n#mancano|600 − 300|300 €\n#a settembre, la distanza|600 × 2 − 100 × 9|300 €\nI due buchi sono uguali: la scorta è 300 €."))],
 adesso="Prima guardo in che mese arrivano le spese, poi faccio la media.",scena=[['barattoli','200 al mese'],['valigia','a luglio',1]],serve="Ba1.2.1",
 fonti=[RCA,SUSS],
 vero="Apri l'app della banca e scorri dodici mesi. Scrivi le spese che non sono di tutti i mesi, con il mese accanto. Sommale e dividi per 12: è la cifra da mettere via. Poi cerca il mese in cui ne arrivano di più: è quello che ti serve controllare.")

# ------------------------------------------------------------------ 2. quanti sono liberi domani
ck(2800-600-300,1900); ck(1900-400,1500); ck(1500/20,75); ck(1900+3200+3000,8100); ck(600*.16/12,8); ck(3000*.023*8/12,46); ck(46*.74,34.04); ck(3000*.16*8/12,320); ck(34.04/320,.1064,.0001)
ck(1700-500,1200); ck(1200+1500,2700); ck(3400-1100,2300); ck(3400+4100+5000,12500); ck(1700+1500+2800,6000)
from datetime import date as _d,timedelta as _t
assert _d(2027,3,10)+_t(32)==_d(2027,4,11)
L('So1',2,2,
 stima("L'app della banca dice 9.000 €. Sul conto ce ne sono 2.800. Altri 3.200 sono in un deposito che li ridà 32 giorni dopo che li chiedi. Gli ultimi 3.000 sono fermi per 8 mesi. Stanno per partire 600 € di affitto e 300 tra bollette e carta.","Quanti puoi usarne domani?",0,9000,100,1900,200,"€",
  "1.900 €. Sono tutti tuoi, ma gli altri o sono già promessi, o arrivano più tardi.",esito="Puoi usarne"),
 guarda(fig('foglio',titolo="Le tue banche",schermo=["In tutto","9.000 €","conto e depositi"],righe=[["Sul conto","2.800 €"],["Affitto, parte domani","−600 €",'meno'],["Bollette e carta, in arrivo","−300 €",'meno'],["Liberi domani","1.900 €",'tot'],["Deposito, preavviso 32 giorni","3.200 €"],["Deposito fermo per 8 mesi","3.000 €"]]),None,None),
 fai('indagine',"","","",parti=[
  dict(x="",meta="",fatto="Quattro righe su sei parlano di soldi che domani non puoi usare. Restano il saldo del conto e gli interessi, che ci sono già dentro.",
   indizi=dict(titolo="La tua app, stasera",righe=[
    ["Conto, saldo di oggi","1.700 €",0,"Questi ci sono. È il numero da cui si parte."],
    ["Affitto, parte domani","500 €",1,"Stasera sono ancora sul conto, ma hanno già una destinazione."],
    ["Deposito con 32 giorni di preavviso","1.500 €",1,"Li puoi chiedere anche adesso. Arrivano tra 32 giorni."],
    ["Interessi già pagati","9 €",0,"Sono già dentro il saldo. Il conto non cambia."],
    ["Deposito fermo per 5 mesi","2.800 €",1,"Prima della scadenza questo contratto non li ridà."],
    ["Stipendio, il 27 del mese","1.300 €",1,"Non è ancora arrivato. Lo conti il giorno in cui lo vedi."]])),
  dict(x="",meta="",fatto="1.200 € domani, 2.700 tra 32 giorni, gli altri tra cinque mesi. Ogni cifra ha la sua data.",titolo="Quanti, e quando?",conto=[
   scrivi("Quanti euro puoi usare domani?",1200,"€",r=["Domani","1.200 €"],ok="Dal saldo togli l'affitto che parte.\n#domani|1.700 − 500|1.200 €",no="Parti dal saldo del conto, e togli solo quello che è già promesso."),
   scrivi("Chiedi adesso i soldi con il preavviso. Quanti ne avrai tra 32 giorni, senza contare lo stipendio?",2700,"€",r=["Tra 32 giorni","2.700 €"],ok="#tra 32 giorni|1.200 + 1.500|2.700 €",no="A quelli di domani aggiungi il deposito con il preavviso."),
   passo("Se li chiedi il 10 marzo, in che giorno arrivano?",[("L'11 aprile",1),("Il 10 aprile","Un mese non è sempre uguale. Marzo ha 31 giorni.\n#dal 10 al 31 marzo|31 − 10|21\n#gli altri, ad aprile|32 − 21|11"),("Il 2 aprile","Il 32 si conta dal giorno in cui li chiedi, non dal primo del mese.")],r=["La data","11 aprile",'tot'],ok="Prima i giorni che restano a marzo, poi quelli di aprile.\n#dal 10 al 31 marzo|31 − 10|21\n#gli altri, ad aprile|32 − 21|11")])]),
 domanda("Hai 12.500 € in banca. Sul conto ce ne sono 3.400, e 1.100 partono domani per l'affitto e una rata. Altri 4.100 € si riprendono con 32 giorni di preavviso. Gli ultimi 5.000 sono fermi per un anno. Quanti puoi usarne domani?",
  [("2.300 €",1),("3.400 €","-"),("6.400 €","-")],"-","-"),
 nome("Liquidità disponibile","-",
  [("con i numeri",r"\A{1.900}=\B{2.800}-\C{900}"),("con le lettere",r"\A{L}=\B{C}-\C{P}"),("tra 32 giorni",r"\A{1.900}+\D{3.200}=5.100"),("tra 32 giorni, in lettere",r"\A{L}+\D{D}")],
  [("L","i soldi liberi domani"),("C","quello che c'è sul conto"),("P","quello che è già promesso: addebiti e pagamenti in arrivo"),("D","i soldi che arrivano dopo il preavviso")],"Il numero grande dell'app risponde a «quanto ho». Questo risponde a «quanto posso usare».",
  esame=[("liquidità disponibile: quello che puoi usare subito","available liquidity"),("preavviso: i giorni tra quando chiedi i tuoi soldi e quando li hai","notice period"),("deposito vincolato: soldi fermi fino a una data","time deposit"),("premio di liquidità: quanto ti pagano per aspettare","liquidity premium")],
  regole=dict(anno=2026,x=["A ottobre 2026 un conto corrente rendeva in media lo 0,40% l'anno, un nuovo deposito a durata fissa il 2,72%. Sono medie, prima delle tasse.","Sugli interessi si paga il 26%.","Se un deposito fermo si può chiudere prima lo decide il contratto. Alcuni lo permettono, con circa un mese di preavviso e meno interessi. Altri no."],fonti=[ABI,VINC])),
 piana=d3("Sul conto hai 900 €. Domani partono 350 € di affitto. In un deposito fermo per sei mesi ce ne sono altri 200. Quanti euro puoi usare domani?",[("550 €",1),("900 €","-"),("750 €","-")],"-","-"),
 tosta=d3("Sul conto hai 2.000 €, e 700 sono già promessi. In un deposito con 32 giorni di preavviso ce ne sono 4.000. Tra 20 giorni devi pagare 1.800 € per la caldaia. Che cosa fai?",[("Chiedi il deposito oggi, e 12 giorni in più per pagare",1),("Chiedi il deposito tra 20 giorni, quando arriva il conto da pagare","-"),("Niente: 2.000 € bastano per pagarne 1.800","-")],"-","-"),
 fondo=[perche("Quanto ti paga la banca per aspettare?",["C sono i soldi che puoi tenere liberi, oppure fermare per m mesi","\\(r_f\\) è il tasso di un anno se li fermi, \\(r_l\\) se li tieni liberi","\\(\\tau\\), la lettera greca tau, è la tassa sugli interessi. p è la probabilità che i soldi ti servano prima"],
   [(r"G=C\,(r_f-r_l)\,\dfrac{m}{12}","G è quello che guadagni in più, prima delle tasse: la differenza tra i due tassi, per i mesi in cui i soldi stanno fermi"),(r"G_n=G\,(1-\tau)","togli la tassa sugli interessi: \\(G_n\\) è il **premio di liquidità** che ti resta"),(r"A=C\,i\,\dfrac{m}{12}","se i soldi ti servono e non li hai, li prendi in prestito al tasso i. A è quanto costa, nel caso peggiore: subito, e per tutti i mesi"),(r"p\,A<G_n","fermarli conviene se il costo, contato con la sua probabilità, è più piccolo del premio"),(r"p^{*}=\dfrac{G_n}{A}","p* è la probabilità di pareggio: se pensi che i soldi ti servano più spesso di così, tienili liberi")],
   "Prova con 3.000 € per 8 mesi, al 2,7% se li fermi e allo 0,4% se li tieni liberi. Mettiamo il 26% di tassa e un prestito al 16%.\n#in più, prima delle tasse|3.000 × (2,7% − 0,4%) × 8 ÷ 12|46 €\n#in più, dopo le tasse|46 × (1 − 26%)|34,04 €\n#un prestito uguale, per 8 mesi|3.000 × 16% × 8 ÷ 12|320 €\n#la probabilità di pareggio|34,04 ÷ 320|10,6%\nSe c'è più di una possibilità su dieci che ti servano, il premio è poco.",
   "Qui il prestito c'è sempre. Se invece nessuno ti presta quei soldi, il danno non sono 320 €: è l'auto ferma o l'affitto non pagato. E non tutta la differenza tra i due tassi paga la tua attesa: dentro c'è anche quello che le banche si aspettano dai tassi di domani. Nei corsi questa parte si studia con la **struttura a termine dei tassi**."),
  quandono("Soldi tuoi che non sono pronti","Non tutto quello che possiedi diventa un pagamento nello stesso tempo.",
   [("Il deposito che si può chiudere prima","Dipende dal contratto. Di solito aspetti circa un mese, e perdi una parte degli interessi. La parola da cercare sul foglio è «svincolo»."),
    ("Fondi e azioni","Si vendono in pochi giorni, ma al prezzo di quel giorno. Mettiamo 3.000 € in azioni che hanno perso il 20%.\n#se vendi adesso|3.000 × (1 − 20%)|2.400 €\nSono soldi veloci, non soldi sicuri."),
    ("La carta di credito","Il limite della carta non è tuo: è un prestito già pronto. Aiuta per un giorno, ma non si conta tra i soldi liberi."),
    ("Un incasso promesso","Lo stipendio di fine mese o il bonifico di un amico si contano quando arrivano. Prima, sono una previsione.")],
   "Kaplan, Violante e Weidner (2014) hanno guardato le famiglie di otto Paesi. Negli Stati Uniti circa una su tre arriva a fine mese quasi senza soldi liberi. Ma più di due su tre, tra queste, possiedono altro: una casa, una pensione. Li chiamano «ricchi che vivono alla giornata». In Italia quelle senza soldi liberi erano meno di quindici su cento. I dati sono intorno al 2010."),
  spiega(("Che cos'è la liquidità disponibile?",["i soldi che puoi usare subito","tolti quelli già promessi ad altri"]),
   ("Perché il totale dell'app non basta?",["conta anche i soldi fermi o con un preavviso","conta anche quelli che stanno per uscire"]),
   ("Quando conviene fermare dei soldi?",["quando è molto difficile che ti servano prima","quando ne hai altri liberi per un guaio improvviso"]),
   ("Hai 4.000 € sul conto, 1.300 già promessi, e 2.500 con 32 giorni di preavviso. Quanti ne hai liberi domani, e quanti tra 32 giorni?",r"4.000-1.300","2.700 € domani","Prima togli i promessi, poi aggiungi quelli che arrivano.\n#domani|4.000 − 1.300|2.700 €\n#tra 32 giorni|2.700 + 2.500|5.200 €"))],
 adesso="Non chiedo quanto ho. Chiedo quanti posso usarne domani.",scena=[['telefono','9.000 €'],['lucchetto','8 mesi'],['auto','si ferma',1]],serve="Ba1.2.2",
 fonti=[ABI,VINC,USURA,KVW],
 vero="Apri l'app della banca. Dal saldo togli i pagamenti che partono prima del prossimo stipendio, e la cifra che vuoi tenere per gli imprevisti. Dividi per i giorni che mancano: è quanto ti resta, al giorno. Con la paghetta funziona uguale. Se le tue entrate cambiano, conta fino al prossimo incasso sicuro.")

# ------------------------------------------------------------------ 3. debito e risparmi insieme
K=lambda q,i,r,t=0:q*(i-r*(1-t))
ck(K(1000,.16,.01),150); ck(150/12,12.5); ck(K(1000,.16,.01,.26),152.6); ck(K(700,.16,.01),105); ck(K(1500,.12,.005),172.5); ck(K(800,.18,.01),136); ck(K(2000,.16,.01),300); ck(700*.16,112); ck(160-3,157); ck(K(1000,.165,.004),161); ck(1000*(.03-.0272*.74),9.87)
L('So1',2,3,
 scommetti("In un salvadanaio hai 1.000 €. La banca ti dà 1 € l'anno ogni 100. Sulla carta hai un debito di 1.000 €. Lì paghi 16 € l'anno ogni 100. I risparmi non li tocchi, e il debito resta aperto.","Dopo un anno, quanto ti è costato tenerli insieme?",
  ["Niente: 1.000 e 1.000 si pareggiano","15 €","150 €"],2,"150 €. Le due cifre sono uguali, i due tassi no: ricevi 10 € e ne paghi 160.",esito="Ti è costato"),
 guarda(barre([["Il salvadanaio ti dà",[[10,'m']],"10 €"],["Il debito ti chiede",[[160,'c']],"160 €"],["Paghi tu la differenza",[[10,'n'],[150,'g']],"150 €"]],max=160,leg=[['m',"soldi che ricevi"],['c',"soldi che paghi"],['g',"quanto ci perdi in un anno"],['n',"coperti dal salvadanaio"]]),None,None),
 fai('trattativa',"","","",parti=[
  dict(x="",meta="",fatto="La spesa è pagata e il debito è più piccolo. La rete l'hai scelta tu.",tratta=dict(chi="Rally",metro=dict(nome="Rally tiene da parte",da=2000,u="e0"),ok="m>=0 & m<1300 & abs(m-giu(m))<0.0001",
   no="Non ancora. Se il salvadanaio è sotto zero, hai pagato pochissimi interessi, ma oggi il bonifico non parte. Se segna 1.300 €, la spesa è pagata, ma il debito è ancora tutto lì. Se hai scelto la carta, la spesa è da pagare.",giri=[
   dict(dice="Ho 2.000 € da parte e 2.000 € di debito. I risparmi non si toccano: ci ho messo due anni!",opz=[
     ["Chiudi subito tutto il debito.","0","Fatto. Il debito è a zero, e anche il salvadanaio."],
     ["Insieme ti costano 300 € l'anno. Comincia con 500.",-500,"Trecento euro? Non li avevo mai contati. Va bene, 500 vanno al debito."],
     ["Hai ragione, non toccarli.",0,"Lo sapevo. Però ogni mese pago lo stesso, e non capisco dove vanno."]]),
   dict(dice="Quelli che tengo mi costano ancora {m*0.15|e0} l'anno. Ne tolgo altri?",opz=[
     ["Sì, altri 500 €.","max(0,m-500)","Adesso ho {m|e0} da parte. Mi costano {m*0.15|e0} l'anno."],
     ["Sì, altri 800 €.","max(0,m-800)","Adesso ho {m|e0} da parte. Mi costano {m*0.15|e0} l'anno."],
     ["No, fermati qui.",0,"Va bene: {m|e0} restano da parte."]]),
   dict(dice="È arrivata una spesa da 700 €. Vogliono un bonifico oggi: la carta non la prendono.",opz=[
     ["Digli che paghi con la carta.","m+0.001","Non la prendono. La spesa è ancora lì."],
     ["Fai il bonifico dal salvadanaio.","m-700","Tolti i 700, il salvadanaio segna {m|e0}. Se è sotto zero, il bonifico non parte."]])])),
  d3("Quanto costa in un anno tenere 700 € da parte, all'1%, quando hai anche 700 € di debito al 16%?",[("105 €",1),("112 €","È solo quello che paghi. Mancano i 7 € che ricevi.\n#paghi|700 × 16%|112 €\n#ricevi|700 × 1%|7 €"),("7 €","È quello che ricevi dalla banca, non quello che ti costa.\n#ricevi|700 × 1%|7 €")],"Per ogni 100 € ne perdi 15.\n#in un anno|700 × (16% − 1%)|105 €\nCon 1.000 € di rete sarebbero 150 €. Più rete, più costo. Quanta, lo decidi tu.","Togli quello che ricevi da quello che paghi.")]),
 domanda("Hai 1.500 € da parte, che rendono lo 0,5% l'anno, e 1.500 € di debito al 12%. Quanto ti costa, in un anno, tenerli insieme? Le tasse sugli interessi non contarle.",
  [("172,50 €",1),("180 €","-"),("187,50 €","-")],"-","-"),
 nome("Priorità","-",
  [("i due tassi",r"15\%=\C{16\%}-\D{1\%}"),("con i numeri",r"\A{150}=\B{1.000}\times15\%"),("con le lettere",r"\A{C}=\B{K}\times(\C{i}-\D{r})")],
  [("C","quanto costa in un anno tenerli insieme"),("K","i soldi che hai sia da parte sia come debito"),("i","il tasso del debito: quello che paghi tu"),("r","il tasso dei risparmi: quello che paga la banca a te")],"Se i è più grande di r, ogni 100 € spostati dal salvadanaio al debito ti fanno risparmiare.",
  esame=[("priorità: quello che paghi per primo, quando i soldi non bastano per tutto","priority"),("fondo di emergenza","emergency fund"),("differenza tra due tassi","spread"),("avere insieme debiti sulla carta e risparmi","credit card debt puzzle")],
  regole=dict(anno=2026,x=["Tra ottobre e dicembre 2026 il credito revolving, cioè la carta che restituisci a rate e si ricarica, costa in media il 16,50% l'anno. Per legge non può superare il 24,50%.","La banca può bloccare una carta con un fido, cioè con un prestito dentro. Può farlo nei casi scritti nel contratto, e deve dirti perché."],fonti=[USURA,ABF])),
 piana=d3("Hai 800 € da parte all'1% l'anno, e 800 € di debito al 18%. Quanto ti costa in un anno tenerli insieme?",[("136 €",1),("144 €","-"),("152 €","-")],"-","-"),
 tosta=d3("Hai 3.000 € da parte all'1%, e 3.000 € di debito al 16%. Lasci una rete di 1.000 €, e con gli altri riduci il debito. In un anno, quanto smetti di perdere?",[("300 €",1),("320 €","-"),("450 €","-")],"-","-"),
 fondo=[perche("Quanto rende chiudere un debito?",["K sono i soldi che hai da parte, e il debito è almeno grande così","i è il tasso del debito, r quello dei risparmi, tutti e due di un anno","\\(\\tau\\), la lettera greca tau, è la tassa sugli interessi che ricevi: il 26%"],
   [(r"E=K\,r\,(1-\tau)","E è quello che entra dai risparmi, dopo le tasse"),(r"U=K\,i","U è quello che esce per la stessa cifra di debito. Gli interessi che paghi sulla carta non si scaricano dalle tasse"),(r"C=K\,\big[i-r\,(1-\tau)\big]","U meno E è il costo di un anno. Dipende da K e dalla distanza tra i due tassi"),(r"C=0\ \Leftrightarrow\ r=\dfrac{i}{1-\tau}","il punto di pareggio: i risparmi dovrebbero rendere più del debito, perché su di loro paghi la tassa"),(r"R=i","R è il rendimento di chi chiude: non paga più i. È come un investimento che rende i, netto e sicuro")],
   "Prova con 1.000 €, un debito al 16%, risparmi all'1% e una tassa del 26%.\n#entrano|1.000 × 1% × (1 − 26%)|7,40 €\n#escono|1.000 × 16%|160 €\n#il costo di un anno|160 − 7,40|152,60 €\n#il pareggio, in %|16 ÷ (1 − 26%)|21,62\nPer pareggiare, il salvadanaio dovrebbe rendere il 21,62% l'anno.",
   "La formula conta solo gli interessi. Non dice che cosa succede il giorno in cui serve un bonifico e il salvadanaio è vuoto. Con i soli numeri chiudere tutto vince quasi sempre. La rete si tiene per un altro motivo: comprare la sicurezza di poter pagare."),
  quandono("Quando l'ordine cambia","L'idea è sempre quella: guardare i due tassi, e che cosa succede se i soldi finiscono.",
   [("Un debito a tasso zero","Mettiamo 2.500 € senza interessi e senza spese, e risparmi al 2%.\n#se aspetti, in un anno ricevi|2.500 × 2%|50 €\nQui non c'è fretta di chiuderlo. Basta pagare ogni rata il giorno giusto."),
    ("La carta che si ricarica","Prova con i tassi medi della fine del 2026, 16,50% per la carta e 0,40% per il conto.\n#paghi, su 1.000 €|1.000 × 16,50%|165 €\n#ricevi|1.000 × 0,40%|4 €\n#ti costa|165 − 4|161 €"),
    ("Un debito che costa poco","Prova con un mutuo al 3% e un deposito a durata fissa al 2,72%, con la tassa del 26%.\n#ricevi, su 1.000 €|1.000 × 2,72% × (1 − 26%)|20,13 €\n#paghi|1.000 × 3%|30 €\n#ti costa|30 − 20,13|9,87 €\nPer meno di 10 € l'anno, tenersi 1.000 € da parte può valere la pena. E sul mutuo della prima casa c'è di solito uno sconto sulle tasse, che qui non è contato."),
    ("Hai già chiuso tutto","Allora la rete si rifà subito, prima degli altri obiettivi. I soldi della vecchia rata adesso sono liberi: ogni mese mettili lì.")],
   "Avere insieme debito e risparmi sembra strano, e gli economisti lo chiamano «enigma». Greene e Stavins (Federal Reserve, 2022) hanno guardato un gruppo di americani: nel 2019 più di quattro su dieci avevano tutti e due. Una spiegazione è semplice: quei soldi servono per le bollette del mese. Se sia prudenza o abitudine è ancora discusso."),
  spiega(("Che cos'è la priorità?",["quello che paghi per primo","serve quando i soldi non bastano per tutto"]),
   ("Perché tenere risparmi e debito insieme costa?",["il debito ti chiede molto più di quanto il risparmio ti dà","paghi tu la differenza tra i due tassi"]),
   ("Quando conviene tenerli tutti e due?",["quando una spesa si può pagare solo con soldi veri","quando il debito è a tasso zero o quasi"]),
   ("Hai 2.000 € da parte allo 0,5% e 2.000 € di debito al 14%. Quanto costa tenerli insieme per un anno, senza le tasse?",r"2.000\times(14\%-0{,}5\%)","270 €","Prima la differenza tra i tassi, poi i soldi.\n#la differenza|14% − 0,5%|13,5%\n#in un anno|2.000 × 13,5%|270 €\n#in un mese|270 ÷ 12|22,50 €"))],
 adesso="La rete ha un prezzo. Quanta tenerne lo scelgo io.",scena=[['salvadanaio','ti dà 1%'],['bilancia','1.000 e 1.000'],['carta','ti chiede 16%',1]],serve="Ba1.2.3",
 fonti=[USURA,ABF,ABI,DETRAE,BOSTON],
 vero="Se hai una carta a rate o un prestito, cerca sul contratto o nell'estratto conto la sigla TAEG: è quanto costa in un anno, spese comprese. Accanto scrivi quanto rende il tuo conto. Se il primo numero è più grande, decidi quanta rete vuoi lasciare. Se non hai debiti, scrivi solo la rete.")

# ------------------------------------------------------------------ 4. cifra, data, soldi al mese
ck(7200/24,300); ck(7200/40,180); ck(7200-180*24,2880); ck(7200-300*21,900); ck(7200/240,30); ck(7200*1.03**2,7638.48); ck(7638.48/24,318.27); ck(7200*1.03**(40/12),7945.54); ck(7945.54/40,198.64)
ck(9600/150,64); ck(9600-150*40,3600); ck(2880/18,160); ck(8+(7200-1200)/300,28); ck(8+(2400-800)/200,16); fa=(1.002**24-1)/.002; ck(fa,24.56); ck(7638.48/24.56,311.01)
L('So1',2,4,
 stima("Vuoi un'auto usata che costa 7.200 €. Se la vuoi tra 24 mesi devi mettere via 300 € al mese, e non ce la fai. Allora sposti la data: 40 mesi.","Quanto devi mettere via al mese, adesso?",50,300,5,180,15,"€",
  "180 €. L'auto costa uguale. Hai cambiato la data, e la cifra al mese è scesa da sola.",esito="Metti via"),
 guarda(fig('linee',x=[0,44],y=[0,8800],s=[["","m",[[0,0],[24,7200]]],["","a",[[0,0],[24,4320],[40,7200]]]],punti=[[24,0,"24 mesi"],[24,1,"4.320 €"],[40,1,"40 mesi"]],yl=[["7200","7.200 €"]],xl=[[0,"oggi"],[24,"24"],[40,"40 mesi"]],leg=[['m',"300 € al mese"],['a',"180 € al mese"]],lab="Due strade per arrivare a 7.200 euro: 300 al mese in 24 mesi, 180 al mese in 40"),None,None),
 fai('leva',"","","",parti=[
  dict(x="",meta="",fatto="Con 30 mesi servono proprio 240 € al mese. Hai spostato la data, e l'obiettivo è lo stesso.",ob="la cifra al mese entra nei tuoi 240 €",
   leva=dict(nome="Tra quanto la compri",min=6,max=60,step=1,da=12,u='mese|mesi',calc=dict(c="7200/x"),val=[["Al mese","c","e0"],["Ti avanzano","240","e0"]],ok="c<=240",a=30,
    fig=barre([["Ti servono",[["c",'g']],"{c|e0}"],["Ti avanzano",[[240,'m']],"240 €"]],max=1200))),
  d3("Metti via 300 € al mese. Ti servono 400 € per le gomme, entro due mesi. E vorresti un viaggio da 1.800 €, senza una data. Che cosa fai prima?",[("Le gomme, poi tutto al viaggio",1),("Metà e metà, tutti i mesi","Così tra due mesi le gomme non le paghi.\n#per le gomme, in due mesi|300 ÷ 2 × 2|300 €\n#mancano|400 − 300|100 €"),("Il viaggio, che costa di più","Costa di più, ma può aspettare. Le gomme hanno una data.\n#il viaggio, da solo|1.800 ÷ 300|6 mesi")],"Prima quello che ha una data vicina. L'altro aspetta poco.\n#in due mesi hai|300 × 2|600 €\n#tolte le gomme|600 − 400|200 €\n#mancano per il viaggio|1.800 − 200|1.600 €\n#altri mesi|1.600 ÷ 300|5,3\nIn pratica sei mesi.","Quale dei due non può aspettare?")]),
 domanda("Per rifare il bagno servono 9.600 €. Pensavi di farlo tra 40 mesi, con 240 € al mese. Ma puoi metterne via solo 150. Se la cifra resta 9.600 €, tra quanti mesi lo rifai?",
  [("64 mesi",1),("40 mesi","-"),("24 mesi","-")],"-","-"),
 nome("Orizzonte","-",
  [("con i numeri",r"\A{180}=\dfrac{\B{7.200}}{\C{40}}"),("con le lettere",r"\A{v}=\dfrac{\B{P}}{\C{n}}"),("la data",r"\C{n}=\dfrac{\B{P}}{\A{v}}"),("la cifra",r"\B{P}=\A{v}\times\C{n}")],
  [("v","quanto metti via al mese"),("P","la cifra dell'obiettivo"),("n","quanti mesi mancano")],"È sempre la stessa uguaglianza, girata tre volte: due le scegli, la terza esce da sola.",
  esame=[("orizzonte: il tempo che manca a quando ti servono i soldi","time horizon"),("obiettivo di risparmio","savings goal"),("bonifico ripetuto: parte da solo, nel giorno e per la cifra che scegli tu","standing order"),("iscrizione automatica: parti dentro, e se non vuoi esci","automatic enrolment")]),
 piana=d3("Un corso costa 2.880 €. In 12 mesi servirebbero 240 € al mese. Se lo sposti a 18 mesi, quanto metti via al mese?",[("160 €",1),("240 €","-"),("180 €","-")],"-","-"),
 tosta=d3("Metti via 200 € al mese. Tra 8 mesi ti servono 800 € per un corso. Vuoi anche un divano da 2.400 €. Per 8 mesi dividi: 100 e 100. Poi metti tutto sul divano. In quale mese lo compri?",[("Il mese 16",1),("Il mese 24","-"),("Il mese 12","-")],"-","-"),
 fondo=[perche("Aspettare abbassa la cifra al mese. E il prezzo?",["P è il prezzo di oggi, n i mesi che mancano","g è quanto sale il prezzo in un anno: è un'ipotesi, nessuno la conosce prima","j è quanto rendono i risparmi in un mese, e versi alla fine di ogni mese"],
   [(r"v=\dfrac{P}{n}","se il prezzo non cambia, la cifra al mese è una divisione"),(r"P_n=P\,(1+g)^{n/12}","\\(P_n\\) è il prezzo tra n mesi. n diviso 12 dice quanti anni passano"),(r"v_n=\dfrac{P\,(1+g)^{n/12}}{n}","la cifra al mese vera. Il numero sotto cresce di uno ogni mese, quello sopra di pochissimo: per questo aspettare aiuta quasi sempre, ma meno di quanto sembri"),(r"\dfrac{\ln(1+g)}{12}=\dfrac{1}{n}","fino a quando aiuta? Con un mese in più il prezzo cresce della parte a sinistra, i versamenti aumentano di 1 su n. Quando le due parti sono uguali la cifra al mese è la più bassa. ln è il logaritmo naturale"),(r"n^{*}=\dfrac{12}{\ln(1+g)}","giri l'uguaglianza: dopo n* mesi la cifra al mese risale"),(r"v\,\dfrac{(1+j)^{n}-1}{j}=P_n","se i risparmi rendono, i primi versamenti crescono più a lungo. La frazione conta quanti «versamenti pieni» hai alla fine"),(r"v=\dfrac{P_n\,j}{(1+j)^{n}-1}","giri l'uguaglianza. In un corso è la rata di **costituzione di un capitale**, in inglese sinking fund")],
   "Prova con 7.200 € che salgono del 3% l'anno.\n#il prezzo tra 24 mesi|7.200 × 1,03^2|7.638,48 €\n#al mese|7.638,48 ÷ 24|318,27 €\n#il prezzo tra 40 mesi|7.200 × 1,03^(40 ÷ 12)|7.945,54 €\n#al mese|7.945,54 ÷ 40|198,64 €\n#la cifra scende fino al mese|12 ÷ ln(1 + 3%)|406\n#se il prezzo sale del 20% l'anno|12 ÷ ln(1 + 20%)|66\nMettiamo poi che i risparmi rendano lo 0,2% al mese, per 24 mesi.\n#il numero per cui moltiplichi|1 + 0,2%|1,002\n#i versamenti pieni|(1,002^24 − 1) ÷ 0,2%|24,56\n#al mese|7.638,48 ÷ 24,56|311,01 €",
   "Il 3% è un'ipotesi. Per esempio, a novembre 2026 i prezzi in Italia erano saliti del 5,4% in un anno, e quello di un'auto usata può fare altro. Se il prezzo corre, la cifra al mese scende poco, e il totale da pagare cresce sempre. Per questo il conto si rifà ogni anno."),
  quandono("Più obiettivi, e i soldi che partono da soli","Con due obiettivi e gli stessi soldi, la data di uno sposta la data dell'altro.",
   [("La patente e l'auto, in fila","Mettiamo 300 € al mese, una patente da 1.200 € tra 8 mesi e un'auto da 7.200 €.\n#alla patente, al mese|1.200 ÷ 8|150 €\n#all'auto, in 8 mesi|(300 − 150) × 8|1.200 €\n#mancano all'auto|7.200 − 1.200|6.000 €\n#altri mesi|6.000 ÷ 300|20\n#l'auto arriva al mese|8 + 20|28\nDa sola arrivava al mese 24."),
    ("L'obiettivo che non ha una data","Senza una data la cifra al mese non esce, e di solito si rimanda. Mettine una provvisoria: si può sempre spostare."),
    ("Il risparmio in busta paga","In due grandi aziende del Regno Unito, con i dipendenti divisi a caso in gruppi, il risparmio partiva in automatico dalla busta paga, e chi non voleva lo spegneva. Dopo nove mesi, ogni 100 persone, ne partecipavano 48 in più rispetto a chi doveva chiederlo."),
    ("E dopo tanti anni?","Un altro studio, sulle pensioni americane, trova molto meno: ogni 100 € di reddito, circa 60 centesimi di risparmio in più. Con il tempo gli altri recuperano, e molti ritirano i soldi prima.")],
   "Sono tutti e due studi del 2024, e non si contraddicono. Il bonifico automatico fa partire chi non partiva. Da solo, però, non decide quanto avrai tra vent'anni: quello dipende da quanto resta lì."),
  spiega(("Che cos'è l'orizzonte?",["il tempo che manca a quando ti servono i soldi","insieme alla cifra decide quanto mettere via"]),
   ("Perché spostare la data abbassa la cifra al mese?",["il totale è lo stesso","lo dividi per più mesi"]),
   ("Quando aspettare non aiuta?",["quando il prezzo sale in fretta e la data è già lontana","quando la spesa ha una data che non puoi spostare"]),
   ("Vuoi 3.000 € e puoi mettere via 125 € al mese. Quanti mesi ti servono? E se salti due mesi?",r"\dfrac{3.000}{125}","24 mesi","Dividi la cifra per quello che metti via.\n#i mesi|3.000 ÷ 125|24\n#se ne salti due, mancano|125 × 2|250 €\n#arrivi al mese|24 + 2|26"))],
 adesso="Se la cifra al mese è troppa, sposto la data. L'obiettivo resta.",scena=[['auto','7.200 €'],['mappaCarta','24 o 40 mesi',1]],serve="Ba1.2.3",
 fonti=[NBERUK,NBERUS,ISTAT],
 vero="Scegli una cosa che vuoi, anche piccola. Scrivi tre numeri: quanto costa, tra quanti mesi, quanto al mese. Se il terzo è troppo alto, cambia la data. Poi apri l'app della banca, cerca «bonifico ripetuto» o «ricorrente», e guarda com'è fatto: il giorno migliore è quello dopo lo stipendio. Quello che resta, tolti obiettivi e pagamenti in arrivo, è ciò che hai fino allo stipendio dopo.")

# ---- l'ingresso del capitolo e le consegne degli esercizi
racconto('So1',2,"Sul tetto c'è la cisterna, e Rally le fa la guardia. A gennaio la riempie piano piano, ed è contento. A luglio aprono tutti il rubinetto insieme, e lui corre a guardare quanta ne resta.",
 ["trovare il mese in cui i soldi messi via non bastano","dire quanti dei tuoi soldi puoi usare domani","scegliere quanta rete tenere, e per quando un obiettivo"])
consegna('So1-2-1',"Trova la scorta di gennaio più piccola che basta tutto l'anno","Le spese sono 300 € a febbraio, 400 ad aprile, 1.200 a luglio, 240 a ottobre e 260 a novembre. Metti via 200 € al mese. La **scorta** sono i soldi già nel barattolo il primo gennaio. Muovi il cursore finché nessun mese va sotto zero.")
consegna('So1-2-2',"Scopri quanti soldi puoi usare domani, e quando arrivano gli altri")
consegna(('So1-2-2',0),"Tocca i soldi che domani non puoi usare","L'app della tua banca conta 6.000 € in tutto. Leggi ogni riga e chiediti: domani mattina posso usarli?")
consegna(('So1-2-2',1),"Scrivi quanti soldi hai domani, e quanti tra 32 giorni","Sul conto ci sono 1.700 €, e domani ne partono 500 per l'affitto. Altri 1.500 € si riprendono con 32 giorni di preavviso.")
consegna('So1-2-3',"Aiuta Rally a scegliere quanti risparmi tenere accanto al debito")
consegna(('So1-2-3',0),"Convinci Rally, e poi pagate insieme una spesa da bonifico","Rally ha 2.000 € da parte, all'1% l'anno, e 2.000 € di debito, al 16%. Ogni euro che toglie da una parte chiude un euro dall'altra. Hai vinto se il debito scende e la spesa finale si paga.")
consegna(('So1-2-3',1),"Calcola quanto costa la rete in un anno","La **rete** sono i soldi che lasci da parte per un guaio improvviso, anche se hai ancora un debito.")
consegna('So1-2-4',"Sposta la data, poi scegli quale obiettivo va prima")
consegna(('So1-2-4',0),"Trova la prima data in cui l'auto entra nei tuoi 240 € al mese","L'auto usata costa 7.200 €. A fine mese ti avanzano 240 €, e non di più. Muovi la data finché la cifra al mese ci sta.")
consegna(('So1-2-4',1),"Scegli quale spesa va prima","Due obiettivi, e gli stessi soldi ogni mese.")
