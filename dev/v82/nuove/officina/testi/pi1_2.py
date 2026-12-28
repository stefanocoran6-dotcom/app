"""Pi1, capitolo 2, «Come apro il conto, e a chi lo affido?». La portineria: chi entra dice chi è, e chi apre la porta si fa riconoscere.
La storia è una sola per tutto il corso: ogni cifra viene da mappe/Pi1-conti.md. Banca Nespola e Corniolo sono inventate, e così le loro offerte, il tetto del 10% e i documenti.
Che cosa invecchia: il 26% sui guadagni e i quadri del 730 (nella 3, ogni gennaio), i siti oscurati dalla Consob (nella 4: 400 fino al 23 dicembre 2026), le regole sulla verifica del nome (nella 4)."""
from scrivi import *
ALBI=("Banca d'Italia, albi ed elenchi: dove si cerca una banca","https://www.bancaditalia.it/servizi-cittadino/servizi/albi-elenchi/")
IMPRESE=("Consob, albo delle società che possono eseguire ordini e custodire titoli","https://www.consob.it/web/area-pubblica/imprese-di-investimento1")
PALESTRA=("DellaVigna e Malmendier, «Paying Not to Go to the Gym», American Economic Review, 2006 (in inglese)","https://ideas.repec.org/a/aea/aecrev/v96y2006i3p694-719.html")
SCELTA=("MIT, corso di organizzazione industriale 2022: la discriminazione di prezzo (in inglese)","https://live.ocw.mit.edu/courses/14-271-industrial-organization-i-fall-2022/mit14_271_f22_lec3slides.pdf")
CLIENTELA=("Banca d'Italia, domande e risposte sulle regole contro il riciclaggio: perché chiedono chi sei","https://www.bancaditalia.it/compiti/vigilanza/normativa/archivio-norme/riciclaggio-terrorismo/faq/post-2019/index.html")
REG=("Consob, regolamento intermediari: le regole su adeguatezza e appropriatezza","https://www.consob.it/documents/1912911/1950567/reg_consob_2018_20307.html/0d340f14-3d7b-3a71-6ec3-3df50a639f72")
ESMA=("ESMA, orientamenti sull'appropriatezza, nel testo pubblicato dalla Consob","https://www.consob.it/documents/1912911/1949782/esma35-43-3006.pdf/b24bbb15-8997-f4c7-a902-1b6c259772e7")
TAGLIA=("Foerster, Linnainmaa, Melzer e Previtero, «Retail Financial Advice: Does One Size Fit All?», Journal of Finance, 2017 (in inglese)","https://www.nber.org/papers/w20712")
MERTON=("Carroll, appunti sul portafoglio ottimo di Merton e Samuelson (in inglese)","https://www.econ2.jhu.edu/people/ccarroll/public/lecturenotes/AssetPricing/Portfolio-CRRA.pdf")
VENTISEI=("Agenzia delle Entrate, circolare 19/E del 27 giugno 2014: il 26%, e i guadagni dei fondi","https://agenziaentrate.gov.it/portale/documents/20143/298850/Circolare+n19E+del+27+giugno+2014_Cir19e+del+27+06+14.pdf/429c76f6-6236-4071-79ae-65af4aadd134")
DICHIARO=("Moneyviz, che cosa fa chi sceglie il regime dichiarativo","https://blog.moneyviz.it/directa-regime-dichiarativo.md")
MENO=("Banca d'Italia, L'economia per tutti: quando le perdite riducono le imposte","https://economiapertutti.bancaditalia.it/notizie-e-rubriche/notizie/minusvalenze-quando-le-perdite-sugli-investimenti-riducono-le-imposte/")
QUADROM=("Money.it, il quadro M del 730 nel 2026","https://www.money.it/quadro-m-730-2026-quando-e-come-si-compila")
ESTERO=("Altroconsumo, gli investimenti esteri nel 730","https://www.altroconsumo.it/soldi/730/consigli/investimenti-esteri")
QUADROW=("Centro Fiscale, il quadro W del 730 nel 2026","https://centrofiscale.com/quadro-w-730-2026/")
RACCOLTA=("Chaudhuri, Burnham e Lo, «An Empirical Evaluation of Tax-Loss-Harvesting Alpha», Financial Analysts Journal, 2020 (in inglese)","https://ideas.repec.org/a/taf/ufajxx/v76y2020i3p99-108.html")
OSCURATI=("Consob, comunicato del 23 dicembre 2026: i siti oscurati","https://www.consob.it/web/area-pubblica/w/comunicato-stampa-del-23-dicembre-2026")
CINQUE=("Consob, le precauzioni per non cadere nelle trappole: si parte dal registro","https://www.consob.it/web/area-pubblica/le-cinque-precauzioni-per-non-cadere-nelle-trappole-finanziarie")
NOME=("Banca d'Italia, la verifica del nome nei bonifici, dal 9 ottobre 2025","https://www.bancaditalia.it/media/notizia/la-banca-d-italia-fornisce-informazioni-sulla-verifica-del-beneficiario-vop-per-i-bonifici-ordinari-e-istantanei/")
FRODI=("EBA e BCE, rapporto sulle frodi nei pagamenti, dicembre 2025, dati del 2024 (in inglese)","https://www.eba.europa.eu/publications-and-media/press-releases/joint-eba-ecb-report-payment-fraud-strong-authentication-remains-effective-fraudsters-are-adapting")

racconto('Pi1',2,"Siamo in portineria, dove per entrare chiedono chi sei e che cosa vieni a fare. Rally ha fretta: sceglie la porta con scritto «gratis», risponde a caso e dice di essere un esperto. Poi cerca la banca su internet, apre il primo sito che trova e ha già il dito sul bonifico.",
 ["dire quale conto costa meno per come compri tu","rispondere al questionario, e dire chi paga la tassa e quando","controllare a chi stai mandando i soldi prima di farlo"])

# ------------------------------------------------------------------ 1. due offerte, un anno
ck(1500*.002,3); ck(12*1.5,18); ck(18-5,13); ck(4*5,20); ck(12*5,60); ck(3*5,15); ck(60-18,42); ck(2*4000*.002,16); ck(1500*.003,4.5); ck(1500*.005,7.5); ck(5/.002,2500); ck(18/5,3.6)
L('Pi1',2,1,
 scommetti("Quest'anno mandi un ordine solo, cioè una richiesta di comprare, per 1.500 €. Banca Nespola prende lo 0,20% a ordine, almeno 5 €. L'app Corniolo dice «zero commissioni», e costa 1,50 € al mese. Offerte inventate.","In un anno, quale ti costa meno?",
  ["Corniolo: zero commissioni","Banca Nespola","Costano uguale"],1,"Banca Nespola: 5 € contro 18. «Zero commissioni» non vuol dire gratis: quell'app la paghi ogni mese, anche se non compri.",esito="Costa meno"),
 guarda(barre([["Un ordine, con la banca",[[5,'c',"5 €"]],"5 €"],["Un ordine, con l'app",[[1.5,'g']]*12,"18 €"],["Tre ordini, con la banca",[[5,'c',"5 €"]]*3,"15 €"],["Tre ordini, con l'app",[[1.5,'g']]*12,"18 €"]],max=18,leg=[['c',"un ordine: 5 €"],['g',"un mese di app: 1,50 €"]],nota="Esempio inventato"),None,None),
 fai('conto',"Le offerte sono quelle di prima. Banca Nespola: 0,20% a ordine, almeno 5 €. Corniolo: 0 € a ordine, 1,50 € al mese. Qui conta solo il prezzo.","Trova da quale ordine in poi l'app costa meno","-",ob="l'ordine che cambia la classifica",
  titolo="Il costo di un anno",conto=[
   scrivi("Un'amica compra una volta al mese, per 200 €. Quanto paga in un anno con Banca Nespola?",60,"€",r=["Nespola, dodici ordini","60 €"],ok="Lo 0,20% di 200 è pochi centesimi: vale il minimo.\n#dodici ordini|12 × 5|60 €",no="Su ogni ordine paga il minimo, 5 €. Quanti ordini fa in un anno?"),
   passo("E con Corniolo, quanto paga?",[("18 €",1),("0 €","Zero è la commissione. Ma il conto si paga ogni mese.\n#in un anno|12 × 1,50|18 €"),("1,50 €","È un mese solo.\n#in un anno|12 × 1,50|18 €")],r=["Corniolo, dodici ordini","18 €"],ok="Un ordine o dodici, il conto costa uguale."),
   passo("Da quale ordine l'anno in poi Corniolo costa meno di Banca Nespola?",[("Dal quarto",1),("Dal terzo","Con tre ordini Nespola costa ancora meno.\n#tre ordini|3 × 5|15 €\nSono meno di 18."),("Dal dodicesimo","A dodici l'app è già molto sotto. Prova a contare per 5 finché superi 18.\n#quattro ordini|4 × 5|20 €")],r=["Cambia la classifica","il quarto"],ok="#tre ordini|3 × 5|15 €\n#quattro ordini|4 × 5|20 €\nIn mezzo ci sono i 18 € di Corniolo.")]),
 domanda("Compri due volte in un anno, 750 € alla volta. Banca Nespola prende lo 0,20%, almeno 5 € a ordine. Corniolo non prende niente a ordine, ma 1,50 € al mese. Quale costa meno?",
  [("Banca Nespola, di 8 €",1),("Banca Nespola, di 15 €","-"),("Corniolo, di 10 €","-")],"-","-"),
 nome("Canone e commissione","-",
  [("Corniolo, un ordine",r"\A{18}=\B{12\times 1{,}50}+\C{1}\times\D{0}"),("Banca Nespola, un ordine",r"\A{5}=\B{0}+\C{1}\times\D{5}"),("con le lettere",r"\A{T}=\B{F}+\C{n}\,\D{c}")],
  [("T","quanto paghi in un anno"),("F","i canoni di un anno"),("n","quanti ordini fai"),("c","quanto costa un ordine")],conto="Costa meno",
  fig=fig('tabella',tit="Le due offerte, riga per riga",righe=[["","Banca Nespola","Corniolo"],["Ogni mese","0 €","1,50 €"],["Ogni ordine","0,20%, minimo 5 €","0 €"],["Se cambi valuta","0,30%","0,50%"],["Le tasse","le fa la banca","le dichiari tu"],["Autorizzata","in Italia","estero, UE"]],nota="Esempio inventato"),
  esame=[("canone: quello che paghi ogni mese per avere il conto, anche se non compri niente","account fee"),("intermediario: la banca o la società che manda i tuoi ordini in Borsa e custodisce i titoli","broker"),("conto titoli: il cassetto dove l'intermediario segna i titoli che sono tuoi","securities account"),("tariffa in due parti: una quota fissa più un prezzo per ogni volta","two-part tariff")]),
 piana=d3("Un'app costa 2 € al mese e niente a ordine. In un anno non compri mai. Quanto paghi?",[("24 €",1),("0 €","-"),("2 €","-")],"-","-"),
 tosta=d3("Due ordini in un anno, da 4.000 € l'uno. Banca Nespola: 0,20% a ordine, almeno 5 €. Corniolo: 0 € a ordine, 1,50 € al mese. Quale costa meno?",
  [("Banca Nespola, di 2 €",1),("Banca Nespola, di 8 €","-"),("Corniolo, di 2 €","-")],"-","-"),
 fondo=[perche("Da che ordine cambia la classifica?",["F è il canone di un anno: 12 per quello di un mese","a ogni ordine paghi la parte a di quello che compri, V, ma almeno il minimo k","gli ordini in un anno sono n, tutti uguali"],
   [(r"T_B(n)=n\,\max(k,\;aV)","la banca: max vuol dire «il più grande dei due»"),
    (r"T_A(n)=F","l'app: non dipende da quanti ordini fai"),
    (r"V^*=\dfrac{k}{a}","la cifra dove il minimo smette di contare. Sotto paghi k, sopra paghi la percentuale"),
    (r"n^*=\dfrac{F}{\max(k,\;aV)}","il **punto di pareggio**: gli ordini che rendono uguali le due offerte"),
    (r"\dfrac{T_B}{nV}=\max\!\left(\dfrac{k}{V},\;a\right)","quanto pesa la banca su ogni euro comprato: più l'ordine è piccolo, più il minimo pesa")],
   "Con le offerte dell'esempio.\n#dove finisce il minimo|5 ÷ 0,20%|2.500 €\n#il pareggio, con ordini piccoli|12 × 1,50 ÷ 5|3,6\nTre ordini sono sotto, quattro sopra. Prova con ordini da 6.000 €.\n#un ordine costa|6.000 × 0,20%|12 €\n#il pareggio|18 ÷ 12|1,5\nBastano due ordini grandi. Adesso il peso del minimo su un ordine da 100 €.\n#su ogni euro|5 ÷ 100|5%",
   "Se non compri mai, n è zero: la banca costa zero e l'app costa F. Se compri tantissimo, l'app costa quasi niente a ordine. In mezzo decide n."),
  quandono("Che cosa cambia, oltre al prezzo","Una **tariffa in due parti** ha una quota fissa e un prezzo per ogni volta. È quella delle palestre, dei telefoni e dei conti.",
   [("Compri in un'altra moneta","il cambio può costare più dell'ordine. Per esempio, su 1.500 €.\n#Banca Nespola|1.500 × 0,30%|4,50 €\n#Corniolo|1.500 × 0,50%|7,50 €"),
    ("Banca o società di investimento","la banca può tenere anche i tuoi soldi di tutti i giorni. La **SIM**, società di intermediazione mobiliare, può solo occuparsi di investimenti. Le banche stanno negli albi della Banca d'Italia, le SIM in quello della Consob"),
    ("È autorizzata in un altro Paese UE","può lavorare anche qui, e la trovi negli elenchi italiani come impresa estera. Chi la controlla di più è l'autorità del suo Paese"),
    ("L'intermediario fallisce","i titoli nel conto titoli sono tuoi, separati dai suoi. Per esempio, i soldi sul conto corrente di una banca li copre la garanzia dei depositi, fino a 100.000 €. Se invece a non ridarti soldi o titoli è, per esempio, una società di investimento italiana, c'è un altro fondo, fino a 20.000 €")],
   "Perché un'azienda offre l'abbonamento e anche l'ingresso singolo? Non sa quanto userai il servizio, e lascia che lo dica la tua scelta. All'università è la **discriminazione di prezzo di secondo grado**: stesso servizio, prezzi diversi, e ognuno si mette da solo nel suo gruppo. Con le due offerte di prima, chi fa un ordine l'anno sceglie la banca, chi ne fa dodici l'app. Funziona se ognuno sa quanto userà. Ma le persone sbagliano spesso. Due economisti, nel 2006, hanno studiato i clienti di alcune palestre americane. Per esempio, chi aveva scelto l'abbonamento da più di 70 dollari al mese pagava in media il 70% in più di quanto avrebbe speso a ingresso. Secondo loro credevano di andarci più spesso, e disdire veniva rimandato. Altri pensano che contino anche la comodità e il non doverci pensare."),
  spiega(("Che differenza c'è tra canone e commissione?",["il canone lo paghi ogni mese, anche se non compri","la commissione la paghi a ogni ordine"]),
   ("Come si trova il pareggio tra due offerte?",["dividi il canone di un anno per quello che costa un ordine","sotto conviene chi si fa pagare a ordine, sopra chi ha il canone"]),
   ("Quando il minimo pesa di più?",["quando l'ordine è piccolo","5 € su 100 € sono il 5%, su 2.500 € sono lo 0,20%"]),
   ("Un'app costa 3 € al mese. Una banca prende lo 0,30% a ordine, almeno 9 €. Con ordini da 1.000 €, quanti ordini pareggiano?",r"\dfrac{12\times 3}{\max(9,\;3)}","4 ordini","Lo 0,30% è meno del minimo, quindi un ordine costa 9 €.\n#lo 0,30%|1.000 × 0,30%|3 €\n#un anno di app|12 × 3|36 €\n#il pareggio|36 ÷ 9|4"))],
 adesso="Prima conto quanti ordini farò in un anno. Poi leggo il listino.",scena=[['listino','0 € a ordine'],['banca','minimo 5 €',1]],serve="Fo1.8.2",
 vero="Apri il sito della tua banca e cerca il documento con i costi degli investimenti. Trova tre righe: canone, commissione, minimo a ordine. Poi moltiplica per gli ordini che pensi di fare davvero in un anno, non per quelli che ti piacerebbe fare.",
 fonti=[ALBI,IMPRESE,PALESTRA,SCELTA])

# ------------------------------------------------------------------ 2. chi sei, che cosa sai, quanto reggi
ck(50000*.1,5000); ck(5000/6000,.8333,.0001); ck(6000*.1,600); ck(1500/6000,.25); ck(1500/50000,.03); ck(30000*.2,6000); ck(6000/8000,.75); ck(8000/30000,.2667,.0001); ck(20000*.15,3000); ck(1500/5000,.3); ck(750/20000,.0375); ck(50000*.2,10000)
ck(.03/(4*.0256),.293,.0001); ck(.03/(12*.0256),.0977,.0001); ck(.03/(.0256*.8333),1.41)
for w,u in((.2,.0040),(.293,.0044),(.4,.0038)): ck(w*.03-.5*4*.0256*w*w,u,.00005)
L('Pi1',2,2,
 stima("Prima di investire ti chiedono se sai che cos'è un fondo, cioè una cassa comune, e quanti risparmi hai. Rally ha 6.000 €, ma scrive 50.000: «Così non mi bloccano niente». Un consulente legge 50.000 e gli propone di investirne il 10%. Tetto inventato.","Che parte dei suoi soldi veri finisce investita?",0,100,1,83,8,"%",
  "L'83%. Il 10% di 50.000 fa 5.000 €, e lui ne ha 6.000. Con il numero vero gliene avrebbero proposti 600.",esito="È"),
 guarda(fig('foglio',titolo="Banca Nespola",schermo=["Domanda di apertura","5 domande","per conoscerti"],righe=[["Hai già comprato fondi o ETF?","No"],["Sai che cos'è un ETF?","Sì"],["Puoi perdere una parte?","Fino alla metà"],["Quando ti servono i soldi?","Tra almeno 5 anni"],["Reddito e risparmi","dichiarati da te"],["La risposta della banca",None,'sez'],["ETF azioni mondo","puoi comprarlo"],["Prodotto complesso","non appropriato",'meno']],nota="Esempio inventato"),None,None),
 fai('documento',"","","Un sì detto a caso e una cifra gonfiata. Il primo toglie un avviso, il secondo fa crescere quello che ti propongono.",
  parti=[
   dict(x="Rally non ha mai comprato fondi. Ha 6.000 € di risparmi, non gli servono per almeno 5 anni, e se ne perde metà li regge. Queste sono le sue risposte.",meta="Trova le due risposte gonfiate",fatto="Le altre quattro sono vere. Queste due cambiano quello che la banca gli dirà.",
    indizi=dict(titolo="La domanda di Rally",righe=[
     ["Documento","carta d'identità",0,"È sua, ed è valida. Serve a sapere chi è."],
     ["Da dove arrivano i soldi?","Dallo stipendio",0,"È vero. Lo chiede la legge contro il riciclaggio."],
     ["Hai già comprato fondi o ETF?","Sì, spesso",1,"Non ne ha mai comprato uno. Così salta l'avviso."],
     ["Puoi perdere una parte?","Fino alla metà",0,"È la perdita che regge davvero."],
     ["Quando ti servono i soldi?","Tra almeno 5 anni",0,"È vero: prima non gli servono."],
     ["Quanti risparmi hai?","50.000 €",1,"Ne ha 6.000. Chi lo consiglia parte da un numero falso."]])),
   dict(meta="Scopri che cosa fanno succedere quelle due risposte",fatto="Nessuno gli ha mentito: hanno fatto i conti con i numeri che ha scritto lui.",titolo="Che cosa succede dopo",
    conto=[passo("Ha scritto che compra fondi spesso. Poi tocca un prodotto complicato. Che cosa succede?",[("Non gli arriva nessun avviso",1),("La banca glielo vieta","Se compra da solo, la banca al massimo lo avvisa. Qui non fa nemmeno quello, perché lui dice di essere esperto."),("Il prodotto diventa meno rischioso","Il prodotto resta uguale. Cambia solo che nessuno glielo spiega.")],r=["«Sì, spesso»","nessun avviso"],ok="L'avviso sparisce, il rischio resta."),
     scrivi("Un altro consulente si ferma al 20% dei risparmi scritti: 50.000 €. Quanti euro gli propone di investire?",10000,"€",r=["«50.000 €»","proposti 10.000 €"],ok="#gli propone|50.000 × 20%|10.000 €\n#in più di quello che ha|10.000 − 6.000|4.000 €\nNon li ha nemmeno.",no="Prendi il 20% di 50.000: sono 20 € ogni 100.")])]),
 domanda("Un'amica ha 8.000 € e ne scrive 30.000. Il suo consulente si ferma al 20% di quello che legge (tetto inventato), e lei segue il consiglio. Che parte dei suoi soldi veri investe?",
  [("Il 75%",1),("Il 20%","-"),("Il 26,7%","-")],"-","-"),
 nome("Adeguatezza e appropriatezza","-",
  [("con i numeri",r"\A{83\%}=\dfrac{\B{10\%}\times\C{50.000}}{\D{6.000}}"),("con le lettere",r"\A{w}=\dfrac{\B{k}\,\C{W_d}}{\D{W_v}}")],
  [("w","la parte dei tuoi soldi veri che finisce investita"),("k","il tetto di chi ti consiglia"),("W_d","i risparmi che hai dichiarato"),("W_v","i risparmi che hai davvero")],conto="È",
  esame=[("adeguatezza: il controllo di chi ti consiglia. Conosci il prodotto, reggi la perdita, è in linea con i tuoi scopi?","suitability"),("appropriatezza: il controllo più corto, senza consiglio. Conosci questo prodotto e i suoi rischi?","appropriateness"),("adeguata verifica della clientela: sapere chi sei e da dove arrivano i soldi","customer due diligence")],
  regole=dict(anno=2026,x=["Prima di aprire il conto devono riconoscerti: documento, codice fiscale, e una foto, una videochiamata o l'identità digitale.","Chi ti consiglia deve chiederti che cosa sai, quanto puoi perdere, quando ti servono i soldi. Se il prodotto non va bene per te, non può consigliartelo.","Se compri da solo ti chiedono solo che cosa sai. Per un ETF semplice, comprato di tua iniziativa, possono anche non chiederti niente: devono avvisarti.","Di solito si apre da soli a 18 anni. Se ne hai meno, chiedi alla banca insieme a un genitore."],fonti=[CLIENTELA,REG,ESMA])),
 piana=d3("Scegli da solo un prodotto complicato. Sullo schermo leggi: «non appropriato». Che cosa ti stanno dicendo?",[("Che forse non ne conosci i rischi",1),("Che non hai abbastanza soldi","-"),("Che quel prodotto è una truffa","-")],"-","-"),
 tosta=d3("Un amico ha 5.000 €, ma ne scrive 20.000. Il consulente si ferma al 15% e lui investe. Poi il prezzo si dimezza. Che parte dei suoi soldi veri ha perso?",
  [("Il 30%",1),("Il 7,5%","-"),("Il 50%","-")],"-","-"),
 fondo=[perche("Che cosa cerca di misurare il questionario?",["chi consiglia guarda la parte k dei risparmi dichiarati \\(W_d\\)","i risparmi veri sono \\(W_v\\)","\\(\\mu-r_f\\) è quanto rendono in più le azioni rispetto a un investimento sicuro, \\(\\sigma\\) quanto oscillano"],
   [(r"w=k\,\dfrac{W_d}{W_v}","la parte vera che investi: il tetto, per quante volte hai gonfiato"),
    (r"U(w)=w\,(\mu-r_f)-\tfrac12\,\gamma\,\sigma^2w^2","quanto ti va bene una parte w in azioni: il guadagno in più, meno il peso del rischio. \\(\\gamma\\) è l'**avversione al rischio**: più ti pesa rischiare, più è grande"),
    (r"U'(w)=(\mu-r_f)-\gamma\,\sigma^2w=0","cerchi il punto più alto di U. Lì la pendenza, cioè la derivata, è zero"),
    (r"w^*=\dfrac{\mu-r_f}{\gamma\,\sigma^2}","la **quota di Merton**: la parte in azioni che ti va meglio di tutte le altre"),
    (r"\gamma=\dfrac{\mu-r_f}{w\,\sigma^2}","al contrario: da quello che una persona fa si ricava quanto le pesa il rischio")],
   "Prima il numero gonfiato.\n#quante volte|50.000 ÷ 6.000|8,33\n#la parte vera|10% × 8,33|83,3%\nPoi la quota di Merton. Mettiamo che le azioni rendano il 3% in più e oscillino del 16%.\n#l'oscillazione, al quadrato|0,16^2|0,0256\n#se rischiare gli pesa molto, γ = 12|0,03 ÷ (12 × 0,0256)|9,8%\n#se gli pesa meno, γ = 4|0,03 ÷ (4 × 0,0256)|29,3%\nÈ davvero il punto più alto? Prova U con γ = 4, un po' sotto e un po' sopra.\n#con il 20%|0,20 × 3% − 4 × 0,0256 × 0,20^2 ÷ 2|0,40%\n#con il 29,3%|0,293 × 3% − 4 × 0,0256 × 0,293^2 ÷ 2|0,44%\n#con il 40%|0,40 × 3% − 4 × 0,0256 × 0,40^2 ÷ 2|0,38%\nAdesso al contrario, dalla parte investita a γ.\n#se investe l'83,3%, γ è|0,03 ÷ (0,833 × 0,0256)|1,41\nCambiando un numero, il questionario lo scambia per uno a cui rischiare non pesa quasi niente.",
   "Se scrivi il vero, le due cifre sono uguali e w è k. Se scrivi meno di quello che hai, ti propongono troppo poco. La formula di Merton suppone che tu possa cambiare quota in ogni momento, e che \\(\\mu\\) e \\(\\sigma\\) si conoscano: nella realtà si stimano, e male."),
  quandono("Due controlli diversi, e uno che non è per te","Cambia tutto a seconda di chi sceglie.",
   [("Ti consigliano, o gestiscono i soldi per te","**adeguatezza**: che cosa sai, quanto puoi perdere, che cosa vuoi. Se non torna, il prodotto è «non adatto» e non te lo possono consigliare"),
    ("Scegli tu un prodotto complicato","**appropriatezza**: solo che cosa sai. Se non basta leggi «non appropriato», ma l'ordine lo puoi mandare lo stesso"),
    ("Scegli tu un ETF semplice","si chiama **sola esecuzione**: possono non chiederti niente, se la richiesta parte da te e ti avvisano"),
    ("Documento e origine dei soldi","è un altro obbligo, contro il **riciclaggio**: far sembrare puliti dei soldi che vengono da un reato. Vale per tutti, anche per chi apre un conto corrente")],
   "Il questionario funziona? Quattro studiosi, nel 2017, hanno guardato clienti canadesi con un consulente. Le caratteristiche del cliente spiegavano poco. Per capire quante azioni avesse, aiutava di più guardare quante ne aveva il consulente per sé. Per questo si discute se le domande siano troppo vaghe, o se siano i consulenti a dare a tutti la stessa ricetta. Per te cambia poco: se le risposte sono vere, puoi chiedere «perché proprio questo, a me?»."),
  spiega(("Che differenza c'è tra adeguatezza e appropriatezza?",["la prima serve quando ti consigliano: guarda che cosa sai, quanto hai, che cosa vuoi","la seconda quando scegli tu: guarda solo che cosa sai"]),
   ("Perché ti chiedono da dove arrivano i soldi?",["lo impone la legge contro il riciclaggio","non serve a scegliere i tuoi investimenti"]),
   ("Che cosa succede se gonfi le risposte?",["l'avviso sparisce e il rischio resta","chi ti consiglia parte da un numero falso, e ti propone troppo"]),
   ("Hai 12.000 €, ne scrivi 40.000. Il tetto è il 15%. Che parte dei soldi veri investi?",r"\dfrac{0{,}15\times 40.000}{12.000}","50%","Più di tre volte il tetto.\n#ti propongono|40.000 × 15%|6.000 €\n#la parte vera|6.000 ÷ 12.000|50%"))],
 adesso="Rispondo con i numeri veri. Quelle domande proteggono me.",scena=[['pagella','5 domande'],['manichino','su misura',1]],serve="Fo1.1.1",
 vero="Entra nella pagina degli investimenti della tua banca e cerca il tuo profilo, o il questionario che hai già compilato. Rileggi tre risposte: quanto puoi perdere, quando ti servono i soldi, quanti ne hai. Se non sono più vere, puoi aggiornarle.",
 fonti=[CLIENTELA,REG,ESMA,TAGLIA,MERTON])

# ------------------------------------------------------------------ 3. chi paga la tassa, e quando
ck(100*.26,26); ck(250*.26,65); ck(250-65,185); ck(60*.26,15.6); ck(300+200*.74,448); ck(500*.74,370); ck(50*.74,37); ck((200-80)*.26,31.2); ck(200*.26,52); ck(400*.26,104); ck(104*.02,2.08); ck(700*.26,182); ck(182*.03,5.46); ck(5000*(1.05**10*.74+.26),7326.91); ck(5000*1.037**10,7190.47); ck(7326.91-7190.47,136.44); ck((7326.91/5000)**.1-1,.039,.0001); ck(1-3.9/5,.22)
L('Pi1',2,3,
 scommetti("Un'**azione** è un pezzo di un'azienda. Ne compri una, poi la rivendi con 100 € di guadagno. Nel 2026 la tassa è il 26%. Quando hai aperto il conto c'era una casella: le tasse le fa la banca, oppure le fai tu. Esempio inventato.","Se le fai tu, quanto risparmi?",
  ["26 €","Circa la metà","Niente: la tassa è uguale"],2,"Niente. Paghi 26 € in tutti e due i casi. Cambia chi fa il conto, e quando escono i soldi.",esito="In realtà"),
 guarda(barre([["Fa la banca: a giugno",[[74,'m',"74 €"],[26,'c',"26 €"]],"ti arrivano 74 €"],["L'anno dopo",[[74,'m',"74 €"]],"hai 74 €"],["Fai tu: a giugno",[[74,'m',"74 €"],[26,'g',"26 €"]],"ti arrivano 100 €"],["L'anno dopo",[[74,'m',"74 €"],[26,'c',"26 €"]],"hai 74 €"]],max=100,leg=[['m',"tuoi"],['c',"allo Stato"],['g',"da tenere fermi"]],nota="Un'azione rivenduta con 100 € di guadagno"),None,None),
 fai('scelta',"Vendi un'azione e guadagni 250 €. Il conto è in Italia. Scegli chi si occupa della tassa e segui i soldi fino all'anno dopo.","Scegli la strada che non ti lascia sorprese","-",
  scelte=dict(opz=[["Faccio io, e intanto li spendo tutti","Oggi arrivano 250 €","Bello, fino all'anno dopo. Poi lo Stato chiede la sua parte, e tu l'hai già spesa.\n#ti chiedono|250 × 26%|65 €",0],
    ["Faccio io, e non dichiaro niente","Tanto nessuno mi ha trattenuto niente","La tassa la devi lo stesso, e in più arrivano una sanzione e gli interessi.\n#la tassa resta|250 × 26%|65 €",0],
    ["Fa la banca","Oggi arriva meno, poi più niente da fare","La banca ha già tolto la tassa e l'ha versata. Quello che vedi è tuo, e l'anno dopo non scrivi niente.\n#arrivano|250 − 250 × 26%|185 €",1]],
   difendi=d3("Un amico ha spuntato l'altra casella, «faccio io». Dice: «A me ne sono arrivati 250, a te 185: ho scelto meglio». Che cosa gli rispondi?",[("Alla fine 185 anche a te: metti via 65 €",1),("Hai ragione, ne hai 65 in più","Li ha solo per un anno. Poi dichiara, e li versa.\n#gli restano|250 − 65|185 €"),("Hai pagato meno tasse di me","La tassa è la stessa per tutti e due. La banca l'ha pagata subito, lui la paga dopo.\n#la tassa|250 × 26%|65 €")],"Va bene anche la sua casella, se mette via la tassa lo stesso giorno.\n#da mettere via|250 × 26%|65 €\n#gli restano|250 − 65|185 €"))),
 domanda("Vendi un'azione e guadagni 60 €. Hai spuntato «dichiarativo»: le tasse le fai tu, al 26%. Quanto metti da parte per l'anno dopo?",
  [("15,60 €",1),("Niente, ci pensa la banca","-"),("44,40 €","-")],"-","-"),
 nome("Regime amministrato e dichiarativo","-",
  [("se fa la banca",r"\A{74}=\B{100}-\C{26}"),("se fai tu",r"\A{74}=\B{100}-\C{26}\;\text{un anno dopo}"),("con le lettere",r"\A{N}=\B{G}-\C{t\,G}")],
  [("N","il guadagno che ti resta"),("G","il guadagno prima della tassa"),("t","la parte che va allo Stato: 26% nel 2026")],conto="In realtà",
  esame=[("regime amministrato: la banca calcola, trattiene e versa le tasse sui tuoi investimenti al posto tuo","tax withheld by the intermediary"),("regime dichiarativo: incassi tutto al lordo, poi calcoli le tasse e le paghi con la dichiarazione dei redditi","self-assessment"),("minusvalenza: la perdita di una vendita, che si toglie da certi guadagni, quell'anno e nei quattro dopo","capital loss"),("differimento d'imposta: pagare la stessa tassa più tardi","tax deferral")],
  regole=dict(anno=2026,x=["Sul guadagno di azioni ed ETF la tassa è il 26%. Per un ETF che dentro ha anche titoli di Stato, cioè prestiti fatti a uno Stato, è un po' meno.","Il guadagno di un ETF la legge lo tratta come un interesse. Se il conto è in Italia lo tassa l'intermediario, con tutte e due le caselle.","Chi usa il dichiarativo scrive guadagni e perdite sulle azioni nella dichiarazione dei redditi, l'anno dopo.","Un conto titoli all'estero di solito si dichiara, anche se non hai guadagnato."],fonti=[VENTISEI,DICHIARO,QUADROM,ESTERO,QUADROW])),
 piana=d3("Hai scelto «amministrato»: fa tutto la banca. Vendi un'azione e guadagni 50 €. La tassa è il 26%. Quanto guadagno ti arriva?",[("37 €",1),("50 €","-"),("13 €","-")],"-","-"),
 tosta=d3("Conto in Italia, casella «dichiarativo». Lo stesso giorno vendi un'azione con 300 € di guadagno e un ETF con 200 €. La tassa è il 26%. Quanti euro di guadagno ti arrivano subito?",
  [("448 €",1),("500 €","-"),("370 €","-")],"-","-"),
 fondo=[perche("Pagare dopo vale qualcosa?",["G sono i guadagni sulle azioni di un anno, L le perdite, t la tassa","i è quanto rendono i soldi che tieni per un anno in attesa di pagarla","r è quanto rende un investimento in un anno, n gli anni"],
   [(r"T=t\,\max(0,\;G-L)","la tassa si calcola sulla differenza. Se L è più grande di G, quell'anno non paghi"),
    (r"D=t\,G\,i","il **differimento**: quanto rende la tassa che paghi un anno più tardi"),
    (r"V_n=C\,\big[(1+r)^n(1-t)+t\big]","se vendi una volta sola, alla fine: la tassa colpisce solo il guadagno"),
    (r"V'_n=C\,\big[1+r(1-t)\big]^n","se vendi e ricompri ogni anno: la tassa esce ogni volta, e quei soldi non rendono più")],
   "Prima la tassa sulla differenza. Mettiamo +200 € su un'azione e −80 € su un'altra, nello stesso anno.\n#la differenza|200 − 80|120 €\n#la tassa|120 × 26%|31,20 €\n#senza contare la perdita|200 × 26%|52 €\nPoi il differimento. Mettiamo 700 € di guadagno, e un conto che rende il 3%.\n#la tassa da pagare tra un anno|700 × 26%|182 €\n#intanto rende|182 × 3%|5,46 €\nÈ poco. Diventa tanto se rimandi la vendita. Mettiamo 5.000 € al 5% l'anno per 10 anni.\n#vendi una volta, alla fine|5.000 × (1,05^10 × (1 − 26%) + 26%)|7.326,91 €\n#vendi e ricompri ogni anno|5.000 × (1 + 5% × (1 − 26%))^10|7.190,47 €\n#la differenza|7.326,91 − 7.190,47|136,44 €\nQuanto pesa la tassa ogni anno, se vendi alla fine? Prima trova la crescita media.\n#ogni anno ti resta|(7.326,91 ÷ 5.000)^(1 ÷ 10) − 1|3,9%\n#la tassa pesa|1 − 3,9% ÷ 5%|22%\nÈ l'**aliquota effettiva**: la legge dice 26%, ma rimandando pesa come un 22% pagato ogni anno. Più anni aspetti, più scende.",
   "Se t è zero i due casi sono uguali. Se r è zero non c'è guadagno, e rimandare non vale niente. La differenza cresce con gli anni e con r."),
  quandono("Quando la casella conta davvero","Per un ETF comprato in Italia cambia poco. Per il resto dipende.",
   [("Vendi un'azione in perdita e una in guadagno","con il dichiarativo metti insieme tutto l'anno, e più intermediari. Con l'amministrato la perdita deve venire prima del guadagno, e vale solo dentro quel conto"),
    ("Perdi con un ETF e guadagni con un altro ETF","non si compensano, in nessuna delle due caselle. La perdita vale per azioni e simili, il guadagno di un ETF è trattato come un interesse"),
    ("L'intermediario è estero e non trattiene","nella dichiarazione dei redditi usi il **quadro M** per guadagni e dividendi degli ETF, il **T** per le azioni e le perdite, il **W** per dire che cosa tieni all'estero e pagare la tassa sul suo valore"),
    ("Affidi i soldi a un gestore","c'è un terzo regime, il **gestito**: la tassa si calcola ogni anno su quanto è cresciuto il tutto, anche se non hai venduto")],
   "Vendere apposta quello che è in perdita, per pagare meno tasse, è un mestiere. Tre studiosi hanno rifatto il conto dal 1926 al 2018. Per esempio, sulle 500 aziende più grandi degli Stati Uniti il vantaggio, prima dei costi, era in media dell'1,08% l'anno. Mettiamoci la regola americana contro chi ricompra subito lo stesso titolo: scende, per esempio, allo 0,82%. E servono altri guadagni da cui togliere le perdite. In Italia, con gli ETF, quel vantaggio in gran parte non c'è."),
  spiega(("Che cosa cambia tra amministrato e dichiarativo?",["chi calcola e versa la tassa: la banca o tu","quando esce: subito, oppure l'anno dopo"]),
   ("Perché con un ETF la casella conta poco?",["il suo guadagno è trattato come un interesse","se il conto è in Italia, la tassa la trattiene l'intermediario in tutti e due i casi"]),
   ("Quando il dichiarativo può convenire?",["quando hai perdite e guadagni su azioni, magari in conti diversi","devi tenere nota di tutto e pagare da solo"]),
   ("In un anno guadagni 500 € su un'azione e ne perdi 350 su un'altra. Con il dichiarativo, quanto paghi al 26%?",r"0{,}26\times(500-350)","39 €","La tassa si calcola sulla differenza.\n#la differenza|500 − 350|150 €\n#la tassa|150 × 26%|39 €"))],
 adesso="La tassa è la stessa. Scelgo chi la calcola, e so quando la pago.",scena=[['timbro','la banca'],['calcolatrice','o fai tu?',1]],serve="Fo1.4.1",
 vero="Se hai già un conto titoli, cerca nel contratto o nel profilo le parole «regime fiscale». Se leggi «amministrato», alle tasse pensa la banca. Se leggi «dichiarativo», cerca il riepilogo fiscale di fine anno: ti servirà per la dichiarazione.",
 fonti=[VENTISEI,DICHIARO,MENO,QUADROM,ESTERO,QUADROW,RACCOLTA])

# ------------------------------------------------------------------ 4. il registro, e la prova da 100 €
ck(31+28+31+30+31+30+31+31+30+31+30+23,357); ck(400/357,1.12); ck(100/1500,.0667,.0001); ck(50/800,.0625); ck(20/300,.0667,.0001); ck(30/600,.05); ck(.2*.5/(.2*.5+.8),.1111,.0001); ck(.02*1500,30); ck(.02*100,2); ck(1400*.03/365,.12)
SCHEDA=fig('foglio',titolo="Dal registro ufficiale",righe=[["Nome","Banca Nespola"],["Sito","quello scritto nell'albo"],["Può","custodire titoli"],["E anche","eseguire ordini"]],nota="Esempio inventato")
L('Pi1',2,4,
 stima("Per comprare titoli devi mandare i soldi su un conto nuovo. Cerchi la banca su internet e trovi una pagina con il logo giusto. La **Consob**, l'autorità che controlla i mercati, fa oscurare i siti di chi raccoglie soldi senza permesso.","Quanti ne ha fatti oscurare nel 2026, fino al 23 dicembre?",0,600,10,400,60,"siti",
  "400: più di uno al giorno. E sono solo quelli già scoperti. Per questo non basta che una pagina sia fatta bene.",esito="Sono"),
 guarda(fig('foglio',titolo="Nuovo bonifico",schermo=["Il tuo conto corrente","100 €","la prova"],c='m',righe=[["Intestato a","nome tuo"],["IBAN","IT00 N999 … 0260 101"],["Causale","versamento"],["Importo","100 €"]],tasti=["Controlla","Invia"],nota="Esempio inventato"),None,None),
 fai('indagine',"","","Il bonifico non è partito. Hai perso cinque minuti e hai ancora tutti i tuoi soldi.",
  parti=[
   d3("Vuoi aprire il conto con Banca Nespola. Questa è la sua scheda nel registro. Che cosa ti dice?",[("Il nome preciso, il sito, e che cosa può fare",1),("Che con lei non si perdono soldi","No. Dice che è autorizzata e controllata. I prodotti che compri possono scendere lo stesso."),("Quanto costa ogni ordine","I costi stanno nel suo listino. Il registro dice chi è, non quanto prende.")],"È la carta da tenere accanto: ogni altra pagina si confronta con questa.",fig=SCHEDA),
   dict(x="Il registro dice: Banca Nespola, il sito scritto nell'albo, può custodire titoli ed eseguire ordini. Accanto hai la pagina trovata cercando su internet.",meta="Tocca le tre righe che non tornano",fatto="Nome, sito e intestatario: tre cose su tre portano a un'altra società.",
    indizi=dict(titolo="La pagina trovata su internet",righe=[
     ["Nome","Banca Nespola Invest",1,"Nel registro «Invest» non c'è. Una parola in più è un altro nome."],
     ["Primo versamento","100 €",0,"Cominciare con poco va bene. Lo faresti anche con la banca vera."],
     ["Sito","una parola in più dell'albo",1,"L'indirizzo deve essere identico a quello del registro."],
     ["IBAN","LT00 9999 … 1017",0,"Comincia per LT, cioè è lituano. Un IBAN estero, da solo, non è un segnale."],
     ["Conto intestato a","Servizi Clienti Srl",1,"Non sei tu e non è la banca. Chi è? Nel registro non c'è."]])),
   d3("Il modulo è già compilato. Manca solo il tasto «Invia 100 €». Che cosa fai?",[("Non lo mando, e riparto dal registro",1),("Ne mando 20, giusto per provare","La prova serve quando nome, sito e intestatario tornano. Qui non tornano: anche 20 € andrebbero a uno sconosciuto."),("Chiamo il numero scritto sulla pagina","Ti risponde chi ha fatto la pagina. Il numero si prende dal sito del registro.")],"Una pagina può essere scritta bene. Il registro no, non lo può cambiare.")]),
 domanda("Un'amica apre un conto e vuole versarci 800 €. La società è nel registro. Prima manda una prova da 50 €. Se l'IBAN fosse sbagliato, che parte dei suoi soldi rischierebbe?",
  [("Il 6,25%",1),("Il 16%","-"),("Il 50%","-")],"-","-"),
 nome("Verifica del nome","-",
  [("con i numeri",r"\A{6{,}7\%}=\dfrac{\B{100}}{\C{1.500}}"),("con le lettere",r"\A{q}=\dfrac{\B{x}}{\C{I}}")],
  [("q","la parte dei soldi che rischi con la prova"),("x","la cifra della prova"),("I","tutto quello che vuoi versare")],conto="Sono",
  fig=fig('foglio',titolo="La tua lista",schermo=["Prima di premere «compra»","2 di 7","righe pronte"],c='g',righe=[["1 · I soldi","5 anni, reggo il calo"],["2 · A chi li do","è nel registro","nuova"]]),
  esame=[("verifica del nome: la banca controlla se il nome che scrivi è quello del conto con quell'IBAN","verification of payee"),("albo: l'elenco ufficiale di chi ha il permesso di fare quel lavoro","public register"),("passaporto europeo: chi è autorizzato in un Paese UE può lavorare anche negli altri","EU passport"),("probabilità condizionata: quanto è probabile una cosa, sapendone già un'altra","conditional probability")],
  regole=dict(anno=2026,x=["Dal 9 ottobre 2025 le banche dei Paesi che usano l'euro controllano il nome sui bonifici in euro, normali e istantanei. È gratis.","Se ti avvisa che il nome non corrisponde e tu confermi lo stesso, di solito non risponde del danno.","Il bonifico normale arriva entro il giorno lavorativo dopo. Quello istantaneo in 10 secondi, e di solito non torna indietro."],fonti=[NOME])),
 piana=d3("Cerchi una società tra i siti oscurati e non la trovi. Puoi mandarle i soldi?",[("Non ancora: guardo se è nel registro",1),("Sì: se non è lì, è a posto","-"),("Sì, se la pagina ha il logo giusto","-")],"-","-"),
 tosta=d3("La società è nel registro. La prova da 20 € è arrivata, e hai versato in tutto 300 €. Compri un fondo e il prezzo scende del 10%. Chi ti ridà i 30 €?",
  [("Nessuno: autorizzata non vuol dire che non si perde",1),("La garanzia dei depositi, fino a 100.000 €","-"),("La Consob, perché la società è nel suo registro","-")],"-","-"),
 fondo=[perche("Quanto vale «non è tra i siti oscurati»?",["p è la parte di pagine false tra quelle che potresti trovare","s è la parte di pagine false che sono già state scoperte e chiuse","le pagine vere non vengono oscurate mai","b è la probabilità che l'IBAN sia sbagliato, x la prima cifra che mandi"],
   [(r"P(\text{falsa e non oscurata})=p\,(1-s)","falsa, e per ora nessuno se n'è accorto"),
    (r"P(\text{non oscurata})=p\,(1-s)+(1-p)","le false non scoperte, più tutte quelle vere"),
    (r"P(\text{falsa}\mid\text{non oscurata})=\dfrac{p(1-s)}{p(1-s)+1-p}","la **regola di Bayes**: la prima riga divisa per la seconda. La barra si legge «sapendo che»"),
    (r"E(\text{perdita})=b\,x","la perdita media se l'IBAN è sbagliato. È un altro rischio: la società può essere vera")],
   "Mettiamo che su 100 pagine 20 siano false, e che il 50% di queste sia già chiuso.\n#false ancora aperte|20 × 50%|10\n#pagine che vedi|100 − 10|90\n#false tra quelle che vedi|10 ÷ 90|11,1%\nPrima di guardare l'elenco era il 20%. Aiuta, ma una su nove è ancora falsa. Adesso la prova, con una società vera. Mettiamo che l'IBAN sia sbagliato 2 volte su 100.\n#in media perdi, mandando tutto|1.500 × 2%|30 €\n#in media perdi, con la prova|100 × 2%|2 €\n#la prova salva, in media|30 − 2|28 €\nIn cambio il resto parte dopo. Mettiamo che renda il 3% l'anno.\n#un giorno di attesa costa|1.400 × 3% ÷ 365|0,12 €\nSono dodici centesimi, contro 28 €. Contro una società finta invece la prova non basta: i 100 € arrivano, e poi mandi il resto.",
   "Se s è zero, l'elenco non dice niente e resta p. Se s è 1, tutte le false sono chiuse e puoi fidarti. Nella realtà s non lo conosce nessuno. Il registro ragiona al contrario: elenca chi ha il permesso, e chi manca non ce l'ha."),
  quandono("Quando un segnale non è una prova","Un solo indizio inganna, in un senso e nell'altro.",
   [("L'IBAN è estero","da solo non vuol dire niente. Una società seria può avere il conto in un altro Paese dell'area euro"),
    ("Il nome non corrisponde del tutto","può essere un secondo nome dimenticato. Ma se è un'altra persona o un'altra società, ti fermi e controlli"),
    ("È autorizzata in un altro Paese UE","va bene: è il **passaporto europeo**. Deve comparire negli elenchi italiani tra le imprese estere"),
    ("La prova è arrivata sul conto","dice che l'IBAN è quello giusto. Se la società è finta, però, può farti vedere un saldo inventato: per questo il registro viene prima")],
   "Quanto conta? Per esempio, nel 2024, in Europa, circa l'85% delle perdite per frode sui bonifici è rimasto a carico di chi pagava. Lo dicono l'autorità bancaria europea e la Banca centrale europea, in un rapporto del dicembre 2025. Più della metà del valore veniva da truffe in cui era la vittima a premere il tasto. Si discute se le banche debbano rimborsare di più: alcuni dicono che le spingerebbe a controllare meglio, altri che le persone farebbero meno attenzione."),
  spiega(("Che cosa guardi prima di mandare i soldi?",["che il nome sia nel registro ufficiale, uguale parola per parola","che sito e intestatario del conto siano quelli giusti"]),
   ("Perché non basta l'elenco dei siti oscurati?",["contiene solo quelli già scoperti","il registro invece dice chi ha il permesso"]),
   ("Che cosa fa e che cosa non fa la prova da 100 €?",["limita la perdita se l'IBAN è sbagliato","non dice se la società è seria"]),
   ("Su 100 pagine 10 sono false, e 6 sono già chiuse. Che parte di quelle che vedi è falsa?",r"\dfrac{10-6}{100-6}","4,3%","Restano aperte poche pagine false, ma ci sono.\n#false ancora aperte|10 − 6|4\n#pagine che vedi|100 − 6|94\n#la parte falsa|4 ÷ 94|4,3%"))],
 adesso="Prima il registro, poi una prova piccola, poi il resto.",scena=[['raccoglitori','il registro'],['maschera','chi c’è dietro?',1]],serve="Ba1.4.3",
 vero="Scegli una banca o un'app che usi già. Cerca il suo nome negli albi della Banca d'Italia, o in quello della Consob. Controlla che il sito sia lo stesso. Poi apri le note del telefono, dove tieni la lista da guardare prima di comprare, e aggiungi: «**A chi li do.** È nel registro ufficiale. Il sito e l'IBAN li ho presi da lì o dal contratto.»",
 fonti=[OSCURATI,CINQUE,ALBI,IMPRESE,NOME,FRODI])
consegna('Pi1-2-2',"Trova le risposte gonfiate, poi scopri che cosa provocano")
consegna('Pi1-2-4',"Confronta la pagina con il registro prima di mandare i soldi")
