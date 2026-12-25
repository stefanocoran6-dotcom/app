"""Fo1, capitolo 8, «Il caso: il primo portafoglio di Nora». Il balcone di Nora.
Che cosa invecchia: le commissioni delle banche (ogni anno: estate 2026, da 0 a circa 4 € per ordine, piano automatico spesso gratis) e il 26% sui guadagni (ogni gennaio).
Nora mette 100 € al mese nei fondi, metà dei suoi 200. Nella 8-2 chi versa 1.000 € al mese è Carla, un'altra persona. I due fondi A e B, il fondo Lanterna e tutti i prezzi sono inventati."""
from scrivi import *
CONFRONTO=("justETF, confronto dei costi di banche e piattaforme in Italia, estate 2026","https://www.justetf.com/it/comparison/online-broker-comparison.html")
COSTI=("Consob, richiamo di attenzione n. 2 del 28 febbraio 2019: il conto dei costi che la banca ti manda ogni anno","https://www.consob.it/documents/1912911/1937993/ra_20190228_n_2.pdf")
MONDO=("MSCI, scheda dell'indice delle Borse del mondo, 30 ottobre 2026: 1.248 aziende","https://www.msci.com/documents/10199/cad25553-6265-4a1b-9942-cb5be891015d")
MINUS=("Banca d'Italia, Economia per tutti: le tasse su guadagni e perdite","https://economiapertutti.bancaditalia.it/notizie-e-rubriche/notizie/minusvalenze-quando-le-perdite-sugli-investimenti-riducono-le-imposte/")
TUF39=("Testo unico della finanza, articolo 39-novies: il rimborso nei fondi chiusi","https://brocardi.it/testo-unico-intermediazione-finanziaria/parte-ii/titolo-iii/capo-ii/sezione-iii/art39novies.html")

# ------------------------------------------------------------------ 1. il piano di Nora
ck(3*2*12,72); ck(6/94,.0638,.00005); ck(2/300,.0067,.00005); ck((1200-8)*.7,834.4)
def costo(k,f,m,i): return f/k+m*i*(k-1)/2      # al mese: la commissione divisa per i mesi, più l'attesa
ck(min(range(1,13),key=lambda k:costo(k,2,100,.05/12)),3); ck(min(range(1,13),key=lambda k:costo(k,2,250,.004)),2); ck(math.sqrt(4/(100*.05/12)),3.098,.001)
ck(sum(range(12))*100*.05/12,27.5); ck(sum(range(6))*200*.06/12,15); ck(30*16+90,570); ck(5*4+100*.05/12*3*4,25); ck(5+27.5,32.5); assert min((4*12,'4'),(32.5,'dic'),(12,'mese'),(25,'trim'))[1]=='mese'
ck(10*10+10*20,300); ck(300/20,15); ck(300/(150/10+150/20),13.33)
L('Fo1',8,1,
 stima("Nora mette da parte 100 € al mese. Ogni mese vorrebbe comprare tre **fondi**, cioè tre casse comuni che comprano pezzi di tante aziende. Ogni volta che compra un fondo, la banca prende 2 €.","In un anno, quanto paga alla banca?",0,144,6,72,6,"€",
  "72 €: tre acquisti al mese, per dodici mesi. Ogni 100 € che mette, 6 se ne vanno prima di cominciare.",esito="Paga"),
 guarda(fig('colonne',x=["3 al mese","1 al mese","1 ogni 3 mesi"],s=[["","c",[72,0,0]],["","g",[0,24,0]],["","m",[0,0,8]]],et='e0',max=84,lab="Quanto paga Nora alla banca in un anno con tre piani diversi: 72, 24 e 8 euro"),None,None),
 fai('scelta',"Nora cambia banca. Qui l'acquisto automatico di ogni mese costa 1 € per fondo. Un ordine fatto a mano costa 5 €. Mette sempre 100 € al mese. Mettiamo che i soldi nel fondo rendano il 5% l'anno, e fermi sul conto niente.","Scegli il piano che a Nora costa meno, contando la banca e l'attesa","-",
  scelte=dict(opz=[["Quattro fondi, ogni mese","Automatico, 25 € per ciascuno","Un euro sembra poco, ma lo paga quattro volte al mese.\n#ogni mese|4 × 1|4 €\n#in un anno|4 × 12|48 €",0],
    ["Un fondo mondiale, a dicembre","A mano, 1.200 € in una volta sola","Alla banca dà solo 5 €, meno di tutti. Ma i soldi di gennaio restano fermi undici mesi, quelli di febbraio dieci, e così via. L'attesa le costa più degli ordini.",0],
    ["Un fondo mondiale, ogni mese","Automatico, 100 € alla volta","Paga poco, e nessun euro resta fermo.\n#ogni volta|1 ÷ 100|1%\n#in un anno|1 × 12|12 €",1],
    ["Un fondo mondiale, ogni tre mesi","A mano, 300 € alla volta","Con la banca di prima andava bene. Qui quattro ordini a mano costano più di dodici automatici.\n#gli ordini|5 × 4|20 €",0]],
   difendi=d3("Ivo, un amico di Nora, protesta: «Un fondo solo? Se va male perdi tutto. Prendine tre». Che cosa gli risponde Nora?",
    [("Quel fondo ha già dentro più di mille aziende",1),("Un fondo mondiale non scende mai","Scende eccome. In un anno brutto può perdere un terzo, o anche di più."),("Con tre fondi perderei un terzo","Se i tre fondi hanno le stesse aziende, scendono insieme. Tre pezzi della stessa cosa perdono come un pezzo solo.")],
    "Il fondo può scendere, anche tanto. Ma per perdere tutto dovrebbero sparire più di mille aziende insieme. Se invece fallisce la società che lo gestisce, le azioni non sono sue: sono tenute a parte, in una banca."))),
 domanda("Teo mette 200 € al mese in un fondo, e ogni acquisto gli costa 1 €. Vuole aspettare sei mesi e comprare una volta sola. Mettiamo che nel fondo i soldi rendano il 6% l'anno. Gli conviene?",
  [("No, aspettare gli costa più del risparmio",1),("Sì, paga un acquisto invece di sei","-"),("È uguale, i soldi sono gli stessi","-")],"-","-"),
 nome("Commissione fissa","-",
  [("tre fondi al mese",r"\A{6\%}=\dfrac{\B{3}\times\C{2}}{\D{100}}"),("un fondo ogni tre mesi",r"\A{0{,}7\%}=\dfrac{\B{1}\times\C{2}}{\D{300}}"),("con le lettere",r"\A{p}=\dfrac{\B{n}\times\C{f}}{\D{M}}")],
  [("p","la parte che se ne va prima di investire"),("n","quanti ordini fai ogni volta"),("f","la commissione di un ordine: 2 €"),("M","quanto metti ogni volta")],"Con tre fondi ogni mese paghi 72 € l'anno. Con uno, ogni tre mesi, 8.",
  esame=[("commissione di negoziazione: quello che paghi per ogni ordine","trading commission, brokerage fee"),("piano di accumulo: la stessa cifra, a date fisse","regular savings plan"),("prezzo medio di carico: quanto ti è costata in media una quota","average purchase price"),("frequenza ottima dei versamenti: ogni quanto comprare","optimal contribution frequency")],
  regole=dict(anno=2026,x=["In un confronto dell'estate 2026, comprare un fondo in Borsa costava da 0 a circa 4 € per ordine. Alcune banche online non fanno pagare gli acquisti automatici di ogni mese. Guarda il prezzo della tua: può cambiare.",
    "Se vendi un fondo di azioni in guadagno, paghi il 26% di quanto è salito il fondo."],fonti=[CONFRONTO,MINUS])),
 piana=d3("Metti 60 € in un fondo. La banca prende 3 € per l'acquisto. Che parte dei tuoi soldi se ne va?",[("Il 5%",1),("Il 3%","-"),("Il 20%","-")],"-","-"),
 tosta=d3("Nora ha 30 quote di un fondo, comprate in media a 20 €. Oggi si vendono a 16 €. Sul conto ha 90 €. Domani deve pagare 600 € per una spesa improvvisa. Mettiamo che vendere non costi niente, e che i soldi arrivino subito. Le bastano?",
  [("No, le mancano 30 €",1),("Sì, le avanzano 90 €","-"),("No, le mancano 120 €","-")],"-","-"),
 fondo=[perche("Ogni quanto conviene comprare?",["ogni mese metti da parte m euro, e ogni ordine costa f euro","i soldi fermi non rendono, quelli nel fondo rendono i ogni mese: è un'ipotesi","compri ogni k mesi"],
   [(r"\dfrac{f}{k}","la commissione, divisa per i mesi che copre: più aspetti, meno pesa"),
    (r"m\,i\,(1+2+\dots+(k-1))=m\,i\,\dfrac{k(k-1)}{2}","quello che non guadagni. Il primo versamento aspetta k − 1 mesi, l'ultimo non aspetta"),
    (r"C(k)=\dfrac{f}{k}+\dfrac{m\,i\,(k-1)}{2}","quanto costa ogni mese: dividi il secondo pezzo per k, e sommi"),
    (r"C'(k)=-\dfrac{f}{k^2}+\dfrac{m\,i}{2}=0","nel punto più basso la derivata è zero: allungare di un poco non toglie e non aggiunge niente"),
    (r"k^*=\sqrt{\dfrac{2f}{m\,i}}","è il numero di mesi che costa meno. L'asterisco vuol dire: il migliore")],
   "I numeri di Nora, con il 5% l'anno.\n#il rendimento di un mese, in euro|100 × 5% ÷ 12|0,4167 €\n#due volte la commissione|2 × 2|4 €\n#la divisione|4 ÷ 0,4167|9,6\n#la radice|9,6^(1 ÷ 2)|3,1\nTre mesi. Prova: quanto costa ogni mese, con tre scelte.\n#comprando ogni mese|2 ÷ 1|2 €\n#ogni tre mesi|2 ÷ 3 + 0,4167 × (3 − 1) ÷ 2|1,08 €\n#ogni sei mesi|2 ÷ 6 + 0,4167 × (6 − 1) ÷ 2|1,38 €",
   "Se la commissione è zero, la formula dà zero: compra appena hai i soldi. E se il fondo scende mentre aspetti, l'attesa ti fa risparmiare. Nessuno sa prima quale dei due casi capita."),
  quandono("Che cosa può cambiare il piano","La regola «meno ordini» vale con una commissione fissa. Guarda che cosa cambia nel tuo caso.",
   [("L'acquisto automatico è gratis","Allora compri ogni mese. L'unico costo che resta è quello annuo. Mettiamo 1.200 € in un fondo da 0,20% e in uno da 1,80%.\n#il primo costa|1.200 × 0,20%|2,40 €\n#il secondo|1.200 × 1,80%|21,60 €"),
    ("Vuoi davvero due fondi diversi","Per esempio uno di azioni e uno di obbligazioni, cioè prestiti a Stati e aziende. Ha senso: si muovono in modo diverso. Compra a turno quello rimasto indietro rispetto al piano. Così fai un ordine alla volta."),
    ("Compri sempre la stessa cifra","Una quota costa 10 € un mese, e 20 € quello dopo. Lia ne compra dieci tutte e due le volte. Mettiamo che Teo spenda 150 € ogni volta.\n#Lia spende|10 × 10 + 10 × 20|300 €\n#in media, a quota|300 ÷ 20|15 €\n#Teo ne compra|150 ÷ 10 + 150 ÷ 20|22,5\n#in media, a quota|300 ÷ 22,5|13,33 €\nCon la stessa cifra compri più quote quando costano meno."),
    ("Guardi solo il prezzo medio","Il prezzo medio racconta il passato. Non dice se guadagnerai, e non paga una spesa di domani: per quella conta il prezzo di oggi.")],
   "Il numero migliore di fondi non è scritto da nessuna parte. Per ognuno chiediti: che cosa c'è dentro che gli altri non hanno?"),
  spiega(("Che cosa rende pesante una commissione fissa?",["comprare poco alla volta","comprare tanti fondi invece di uno"]),
   ("Perché tre fondi non dividono il rischio per tre?",["possono avere dentro le stesse aziende","allora salgono e scendono insieme"]),
   ("Quando conviene comprare ogni mese?",["quando l'acquisto automatico è gratis","quando la cifra è grande rispetto alla commissione"]),
   ("Metti da parte 250 € al mese. Ogni ordine costa 2 €, e nel fondo i soldi rendono lo 0,4% al mese. Ogni quanti mesi conviene comprare?",r"k^*=\sqrt{\dfrac{2\times2}{250\times0{,}4\%}}","ogni 2 mesi",
    "Trova i due pezzi, poi la radice.\n#sopra|2 × 2|4\n#sotto, quanto rende un mese|250 × 0,4%|1\n#la divisione|4 ÷ 1|4\n#la radice|4^(1 ÷ 2)|2\nCon una cifra più grande di quella di Nora conviene comprare più spesso."))],
 adesso="Ogni fondo in più è un altro ordine da pagare.",scena=[['salvadanaio','100 € al mese'],['forbici','in tre pezzi?',1]],serve="Fo1.4.1",
 vero="Apri il listino della tua banca, il foglio con i prezzi, e cerca «commissione» accanto a ETF o fondi. Poi dividi quel numero per quanto metteresti ogni volta. Se c'è un piano automatico, guarda se è gratis.",
 fonti=[CONFRONTO,MONDO,MINUS])

# ------------------------------------------------------------------ 2. un ordine o dodici, e la prova del corso
def media(v): return sum(v)/len(v)
M=[1000*k for k in range(1,13)]; ck(media(M),6500); ck(12*3+6500*.001,42.5); ck(6500*.0035,22.75); ck(3+12000*.001,15); ck(12000*.0035,42)
ck(sum(3+m*.001/12 for m in M),42.5); ck(sum(m*.0035/12 for m in M),22.75)      # la seconda strada: mese per mese
ck((42.5-22.75)/30*12,7.9); ck(42.5+12,54.5); ck(22.75+42,64.75); ck(media([3000]*6+[6000]*6),4500); ck(8+4500*.002,17); ck(4500*.005,22.5); ck((260+3)/30,8.77)
A2=[[0,0]]+[[k,round(3*k+k*(k+1)/2/12,2)] for k in range(1,13)]+[[24,54.5]]
B2=[[0,0]]+[[k,round(3.5/12*k*(k+1)/2,2)] for k in range(1,13)]+[[24,64.75]]
SCHEDA=fig('foglio',titolo="Fondo Lanterna",schermo=["Presta ad aziende","8% l'anno","è l'obiettivo"],righe=[["Dura","7 anni, forse 9"],["Ti rimborsa","solo alla fine"],["All'ingresso paghi","3%"],["Ogni anno paghi","2%"],["Puoi perdere","tutto"]])
L('Fo1',8,2,
 scommetti("Carla mette 1.000 € all'inizio di ogni mese, per un anno. Due **fondi**, cioè due casse comuni, comprano le stesse aziende. A costa 3 € ogni volta che compri, più lo 0,10% l'anno. B solo lo 0,35% l'anno.","Il primo anno, quale costa meno a Carla?",
  ["Il fondo A: percentuale più bassa","Il fondo B: comprare è gratis","Costano uguale"],1,"B: 22,75 € contro 42,50. Con A paga dodici volte 3 €, e il primo anno i soldi dentro sono ancora pochi.",esito="Costa meno"),
 guarda(fig('linee',x=[0,25],y=[0,74],s=[["","a",A2],["","l",B2]],punti=[[12,0,"42,50 €"],[12,1,"22,75 €"],[24,1,"64,75 €"],[24,0,"54,50 €"]],xl=[[0,"oggi"],[12,"1 anno"],[24,"2 anni"]],leg=[['a','A: 3 € e 0,10%'],['l','B: 0 € e 0,35%']]),None,None),
 fai('prova',"","","Hai letto una proposta mai vista con sei domande. L'obiettivo era scritto grande. Quello che decideva era una riga piccola: «solo alla fine».",
  fig=SCHEDA,
  parti=[
   dict(x="Questo fondo è inventato. Lo propongono a Carla, che ha 10.000 €. Tra tre anni le servono per rifare il tetto.",meta="Leggi la scheda e abbina ogni domanda alla sua risposta",fatto="Le risposte ci sono tutte. Adesso si tratta di vedere se vanno bene per Carla.",
    coppie=[["Che cosa ho in mano?","Una quota: una fetta dei prestiti","Il fondo raccoglie i soldi e li presta."],
     ["Da dove viene il guadagno?","Dagli interessi delle aziende","Le aziende pagano per avere i soldi. L'obiettivo di guadagno non è una promessa."],
     ["Quanto posso perdere?","Tutto, se non restituiscono","La perdita è di chi ha le quote."],
     ["Quanto mi costa?","Il 3% subito, il 2% ogni anno","Il 2% si paga finché resti dentro."],
     ["Quando riprendo i soldi?","Tra sette anni, o anche nove","È un **fondo chiuso**: prima della fine non ti rimborsa. Devi trovare tu chi compra."],
     ["Chi c'è dall'altra parte?","Chi vende il fondo, e prende il 3%","Guadagna quando Carla entra, non quando il fondo va bene. Non è un trucco, ma va saputo."]]),
   dict(x="Carla mette 10.000 € nel fondo Lanterna. All'ingresso paga il 3%. Poi, ogni anno, il 2% di quello che è dentro.",meta="Conta i costi del primo anno",fatto="In un anno Carla paga quasi 500 €. I prestiti devono rendere almeno quella cifra, solo per tornare in pari.\n#in tutto|300 + 194|494 €\n#sui soldi nel fondo|494 ÷ 9.700|5,1%",titolo="Il primo anno",
    conto=[scrivi("Quanti euro paga all'ingresso?",300,"€",ok="#per entrare|10.000 × 3%|300 €",no="Il 3% vuol dire 3 € ogni 100. Quante volte sta 100 in 10.000?"),
     scrivi("Quanti euro entrano davvero nel fondo?",9700,"€",ok="#nel fondo|10.000 − 300|9.700 €",no="Togli da 10.000 € quello che ha pagato all'ingresso."),
     scrivi("Quanti euro costa il primo anno, con il 2%?",194,"€",ok="#il primo anno|9.700 × 2%|194 €",no="Il 2% si prende su quello che è dentro: 9.700 €, non 10.000.")]),
   d3("Dopo tre anni Carla deve pagare il tetto. Le sue quote valgono 9.500 €. Il fondo non rimborsa, e chi compra le vuole con il 20% di sconto. Quanto incassa?",[("7.600 €",1),("9.500 €","È il valore scritto nei conti del fondo. Ma i soldi arrivano da chi compra, e lui paga di meno.\n#lo sconto|9.500 × 20%|1.900 €"),("10.000 €","È quello che ha messo tre anni prima. Il fondo non lo garantisce, e prima della fine non rimborsa.")],
    "Lo sconto lo fa Carla, perché ha fretta.\n#lo sconto|9.500 × 20%|1.900 €\n#incassa|9.500 − 1.900|7.600 €\n#per il tetto le mancano|10.000 − 7.600|2.400 €"),
   d3("Ultima decisione. Il fondo Lanterna va bene per Carla?",[("No: i soldi le servono tra tre anni",1),("Sì: con l'8% il tetto si paga da solo","L'8% è un obiettivo. E anche se arrivasse, i soldi tornano dopo sette anni: il tetto è tra tre."),("No: i fondi chiusi sono una truffa","No. Possono andare bene per chi non ha bisogno di quei soldi per dieci anni, e può sopportare di perderli.")],
    "La domanda che decide è la quinta: quando riprendo i soldi? Il fondo dura almeno sette anni, a Carla servono tra tre. Le altre risposte contano, ma questa basta per dire di no.",fig=SCHEDA)]),
 domanda("Teo mette 3.000 € in un fondo il primo gennaio, e altri 3.000 il primo luglio. Il fondo Mirtillo costa 4 € per acquisto, più lo 0,20% l'anno. Il fondo Ribes solo lo 0,50% l'anno. Quale costa meno, quest'anno?",
  [("Mirtillo, con 17 €",1),("Mirtillo, con 20 €","-"),("Ribes, perché comprare è gratis","-")],"-","-"),
 nome("Costo totale e pareggio","-",
  [("A, il primo anno",r"\A{42{,}50}=\B{12}\times\C{3}+\D{6.500\times0{,}10\%}"),("B, il primo anno",r"\A{22{,}75}=\D{6.500\times0{,}35\%}"),("con le lettere",r"\A{C}=\B{n}\times\C{f}+\D{c\times \bar V}")],
  [("C","il costo totale di un anno"),("n","quante volte compri"),("f","quanto paghi ogni volta"),("c","il costo annuo, in percentuale"),(r"\bar V","quanti soldi hai dentro, in media: la lineetta vuol dire media")],conto="Costa",
  esame=[("costo totale di possesso: comprare, tenere, vendere","total cost of ownership"),("punto di pareggio: dove due scelte costano uguale","break-even point"),("capitale medio investito","average invested capital"),("conflitto di interessi: chi ti consiglia guadagna se compri","conflict of interest")],
  regole=dict(anno=2026,x=["Prima di comprare, i costi del fondo sono nel **KID**, il documento con le informazioni chiave. Dopo, una volta l'anno, la banca ti deve mandare il conto di tutto quello che hai pagato: in euro e in percentuale.",
    "In un fondo chiuso i soldi tornano alla fine, nei modi scritti nelle sue regole. Leggi la data, e se si può spostare."],fonti=[COSTI,TUF39])),
 piana=d3("Per sei mesi hai 2.000 € in un fondo, per altri sei ne hai 4.000. Il fondo costa lo 0,30% l'anno. Quanto paghi in quest'anno?",[("9 €",1),("12 €","-"),("6 €","-")],"-","-"),
 tosta=d3("Dopo qualche anno Carla ha 12.000 € in B, e 1.000 sono guadagno. Non versa più. Ogni anno A costa lo 0,10%, B lo 0,35%. Per passare ad A vende B, paga il 26% di tasse sul guadagno, e poi 3 € per l'acquisto. Dopo quanto il cambio si ripaga?",
  [("Dopo circa nove anni",1),("Dopo circa un mese","-"),("Subito: A costa di meno","-")],"-","-"),
 fondo=[perche("Da quale cifra vince la percentuale più bassa?",["A costa \\(f_A\\) per ogni ordine e \\(c_A\\) l'anno, B costa \\(f_B\\) e \\(c_B\\)","fai n ordini in un anno, uguali per tutti e due","i due fondi rendono uguale, prima dei costi. \\(\\bar V\\) è quanto hai dentro in media"],
   [(r"C_A=n f_A+c_A\,\bar V\qquad C_B=n f_B+c_B\,\bar V","il costo totale dei due: gli ordini, più la percentuale sulla media"),
    (r"C_A=C_B\iff n(f_A-f_B)=(c_B-c_A)\,\bar V","sono pari quando quello che A chiede in più per gli ordini è uguale a quello che risparmi ogni anno"),
    (r"\bar V^*=\dfrac{n\,(f_A-f_B)}{c_B-c_A}","la cifra di pareggio. Sopra vince A, sotto vince B"),
    (r"\bar V=\dfrac1{12}\sum_{m=1}^{12}V_m","la media vera: sommi quanto c'è dentro ogni mese, e dividi per dodici. Il simbolo grande vuol dire somma")],
   "I numeri di Carla.\n#A in più, per ordine|3 − 0|3 €\n#A in meno, ogni anno|0,35% − 0,10%|0,25%\n#con un ordine, il pareggio è a|1 × 3 ÷ 0,25%|1.200 €\n#con dodici ordini|12 × 3 ÷ 0,25%|14.400 €\nCon un ordine solo ha dentro 12.000 €, sopra 1.200: vince A. Con dodici ha in media 6.500 €, sotto 14.400: vince B.",
   "Se B costasse meno sia per ordine sia ogni anno, il pareggio non esisterebbe: vincerebbe sempre B. Se n è zero, conta solo la percentuale. Per questo A vince quando smetti di versare."),
  quandono("Che cosa il conto non dice","Il costo si calcola prima. Tutto il resto si scopre dopo.",
   [("I prezzi si muovono molto di più","Tra A e B, il primo anno, ballano 19,75 €. Ma basta che le Borse scendano dell'1%.\n#la media di Carla|6.500 × 1%|65 €\nIl costo conta perché è sicuro e si ripete, non perché è grande."),
    ("I due fondi non copiano uguale","Mettiamo che in un anno l'indice, cioè la lista da copiare, faccia +7%, e che il fondo B resti indietro solo dello 0,20%. Succede: alcuni fondi guadagnano qualcosa prestando le azioni.\n#il costo scritto|6.500 × 0,35%|22,75 €\n#quello che ti manca davvero|6.500 × 0,20%|13 €"),
    ("Chi vende guadagna dagli ordini","Con A la banca prende 3 € ogni volta. Più compri, più guadagna lei.\n#dodici ordini|3 × 12|36 €\n#quattro ordini|3 × 4|12 €\nChiedi sempre quanto costerebbe comprare meno spesso."),
    ("Un giorno venderai","Anche vendere di solito è un ordine, e con A costa altri 3 €. Se poi c'è un guadagno, paghi le tasse. Il costo totale finisce quando i soldi sono di nuovo sul tuo conto.")],
   "La percentuale più bassa resta un buon punto di partenza per chi tiene un fondo tanti anni. Diventa un errore quando è l'unico numero che guardi."),
  spiega(("Che cosa c'è dentro il costo totale?",["comprare, tenere e vendere","le commissioni sono in euro, il costo annuo è una percentuale"]),
   ("Perché si usa la media dei soldi, e non il totale versato?",["i soldi arrivano un po' alla volta","il costo annuo si paga solo sui mesi in cui sono dentro"]),
   ("Quando la percentuale più bassa vince?",["quando fai pochi ordini","quando la cifra è grande, o la tieni per anni"]),
   ("Fai quattro ordini l'anno. Il fondo E costa 5 € per ordine e lo 0,10%. Il fondo F non ha commissioni e costa lo 0,30%. Sopra quale cifra media vince E?",r"\bar V^*=\dfrac{4\times5}{0{,}30\%-0{,}10\%}","10.000 €",
    "Cerchi dove il risparmio di ogni anno paga gli ordini.\n#gli ordini di E|4 × 5|20 €\n#E in meno, ogni anno|0,30% − 0,10%|0,20%\n#la cifra di pareggio|20 ÷ 0,20%|10.000 €\n#la prova, con E|20 + 10.000 × 0,10%|30 €\n#con F|10.000 × 0,30%|30 €"))],
 adesso="Conto tutto: quante volte compro, quanto ci metto, quanto lo tengo.",scena=[['calendario','un ordine'],['mesi','o dodici?',1]],serve="Fo1.8.1",
 vero="Prendi una proposta che hai ricevuto, o la pubblicità di un fondo. Scrivi le sei domande su un foglio e cerca le risposte. Se una manca, chiedila per scritto prima di firmare.",
 fonti=[COSTI,CONFRONTO,TUF39,MINUS])

consegna('Fo1-8-2',"Leggi la proposta, conta i costi e decidi per Carla")
racconto('Fo1',8,"Dal balcone di Nora si vede tutto il quartiere. Rally dipinge la ringhiera, lei scrive il suo piano: 100 € al mese, un fondo, poche cose da pagare. Poi arriva una proposta mai vista.",
 ["costruire un piano da 100 € al mese","contare il costo totale di un fondo","leggere da solo una proposta mai vista"])
