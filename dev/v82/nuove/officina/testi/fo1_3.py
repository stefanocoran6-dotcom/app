"""Fo1, capitolo 3, «Che cos'è un ETF?». Il granaio.
I tre numeri della quota hanno sempre lo stesso colore: valore azzurro, prezzo a cui compri arancione, prezzo a cui vendi verde.
Che cosa invecchia: gli orari di Borsa e le forbici medie di Milano (Borsa Italiana, ogni mese), i giorni tra ordine e scambio (dall'11 ottobre 2027 uno invece di due), tasse e bollo (ogni gennaio).
Gli ETF, i prezzi e le persone sono inventati. Il 5,08% del 19 marzo 2020 è un fatto: il nome del prodotto non si scrive."""
from scrivi import *
ORARI=("Borsa Italiana, ETFplus: orari e tipi di ordine","https://www.borsaitaliana.it/etf/perintermediari/negoziazioneetipologiadordini/negoziazioneetipologiadordini.htm")
STRUTTURA=("Borsa Italiana, ETFplus: chi tiene i prezzi, forbice massima e quantità minime","https://www.borsaitaliana.it/etf/formazione/segmentazioneemicrostrutturamercatoetfplus/etfplussegmentazioneemicrostruttura.htm")
FORBICI=("Borsa Italiana, analisi degli spread degli ETF, novembre 2026","https://www.borsaitaliana.it/etf/statistiche/analisideglispread/novembre2026.pdf")
DUEGIORNI=("Regolamento (UE) 2025/2075: dall'11 ottobre 2027 un giorno invece di due","https://eur-lex.europa.eu/eli/reg/2025/2075/oj/eng")
MSCI20=("MSCI, «Bond ETFs and underlying price uncertainty»: lo sconto del 5,08% del 19 marzo 2020","https://www.msci.com/research-and-insights/blog-post/bond-etfs-and-underlying-price-uncertainty")
BRI=("Banca dei regolamenti internazionali, Bulletin n. 6, aprile 2020: prezzi e valori degli ETF di obbligazioni","https://www.bis.org/publ/bisbull06.htm")
SEPARATO=("Consob, i fondi comuni: il patrimonio separato","https://www.consob.it/web/investor-education/fondi-comuni")
OBBLIGHI=("Borsa Italiana, che cosa deve comunicare chi emette un ETF: valore della quota e stima durante il giorno","https://www.borsaitaliana.it/etf/emittenti/obblighiinformativi/obblighiinformativi.en.htm")
MINUS=("Banca d'Italia, «Minusvalenze: quando le perdite sugli investimenti riducono le imposte»","https://economiapertutti.bancaditalia.it/notizie-e-rubriche/notizie/minusvalenze-quando-le-perdite-sugli-investimenti-riducono-le-imposte/")
VENTISEI=("Agenzia delle Entrate, circolare 19/E del 27 giugno 2014: le aliquote del 26% e del 12,5%","https://agenziaentrate.gov.it/portale/documents/20143/298850/Circolare+n19E+del+27+giugno+2014_Cir19e+del+27+06+14.pdf/429c76f6-6236-4071-79ae-65af4aadd134")
BOLLO=("ItaliaOggi, guida all'imposta di bollo su conti e investimenti","https://www.italiaoggi.it/le-guide-per-tutti/imposta-di-bollo-su-conti-correnti-e-investimenti-quando-si-applica-uvqksh2j")

# ------------------------------------------------------------------ 1. due prezzi
ck(40*25.02,1000.8); ck(40*24.98,999.2); ck(40*.04,1.6); ck(1.6/1000.8*100,.16); ck(1.6+4,5.6); ck(40*(25.2-24.8),16)
ck(1000//50.1,19); ck(19*50.1,951.9); ck(951.9+2,953.9); ck(80*12.5,1000); ck(800*12.5,10000); ck(200*10.05-3,2007); ck(200*10.10-3,2017); ck((10*20+20*20.3)/30,20.2)
a_,d_=.05,.4; su_=(1+a_)/2; ck(su_*25.4+(1-su_)*24.6,25.02); ck((1-su_)*25.4+su_*24.6,24.98); ck(2*a_*d_,.04)
consegna('Fo1-3-1',"Compila il tuo ordine, poi trova l'errore in quello di Marco")
L('Fo1',3,1,
 scommetti("Sull'app della banca cerchi un ETF, cioè un fondo che si compra in Borsa. Leggi due prezzi: 24,98 € e 25,02 €. Compri 40 quote, cioè 40 pezzi del fondo, e paghi 1.000,80 €. Un minuto dopo ci ripensi e le rivendi. I due prezzi sono ancora quelli.","Senza contare quello che chiede la banca, quanti soldi ti tornano?",
  ["1.000,80 €: i prezzi non si sono mossi","999,20 €: un po' di meno","1.002,40 €: un po' di più"],1,"999,20 €. Compri al prezzo più alto e vendi a quello più basso, anche se nessuno dei due si è mosso.",esito="Ti tornano"),
 guarda(fig('ordini',vende=[[25.06,240],[25.04,160],[25.02,100]],compra=[[24.98,120],[24.96,180],[24.94,220]],presi=40,nm="la forbice",nq="quante quote",leg=[['c',"a questi prezzi compri"],['m',"a questi prezzi vendi"],['g',"le tue 40"]]),None,None),
 fai('documento',"","","",
  parti=[
   dict(x="Un altro ETF, con altri prezzi. Tu hai 1.000 € e vuoi comprare subito. Il **prezzo massimo** è una casella dell'ordine: sopra quel prezzo la banca non compra.",meta="Compila l'ordine, una casella alla volta",fatto="L'ordine è pronto. In fondo c'è sempre una pagina di riepilogo: è l'ultimo momento per rileggere.",
    sopra=fig('ordini',vende=[[50.20,90],[50.10,60]],compra=[[49.90,70],[49.80,110]],nm="la forbice",nq="quante quote"),titolo="Il tuo ordine",conto=[
     passo("Quale prezzo ti riguarda, se compri subito?",[("50,10 €",1),("49,90 €","È quello che offre chi compra, come te. A 49,90 € non c'è nessuno che vende."),("50 €, la via di mezzo","In mezzo non c'è scritto nessuno. Potresti aspettare qualcuno, ma tu vuoi comprare subito.")],r=["Prezzo a cui compri","50,10 €"],ok="È la richiesta più bassa tra quelle di chi vende."),
     scrivi("Quante quote intere compri con 1.000 €?",19,"quote",r=["Quote","19"],ok="Dividi, perché vuoi sapere quante volte 50,10 sta in 1.000.\n#quante volte|1.000 ÷ 50,10|19,96\nLa ventesima non ci sta tutta: ne prendi 19.",no="Dividi 1.000 per 50,10. Poi tieni solo le quote intere: con quello che avanza non arrivi alla ventesima.",tol=.01),
     passo("Che cosa scrivi come prezzo massimo?",[("50,10 €",1),("49,90 €","A quel prezzo nessuno vende. L'ordine resterebbe fermo ad aspettare."),("Lascio vuoto","Se in quel momento il prezzo salta in su, compri lo stesso, a qualunque prezzo.")],r=["Prezzo massimo","50,10 €"],ok="Così compri subito, e mai a più di quello che hai letto."),
     scrivi("La banca chiede 2 € di commissione, cioè il suo prezzo per ogni ordine. Quanto spendi in tutto?",953.90,"€",r=["In tutto","953,90 €",'tot'],ok="Le quote, più la commissione.\n#le quote|19 × 50,10|951,90 €\n#in tutto|951,90 + 2|953,90 €",no="Moltiplica 19 per 50,10. Poi aggiungi i 2 € della banca.",tol=.011)]),
   dict(x="Marco vuole mettere circa 1.000 € in un ETF che costa 12,50 € a quota. Ha già compilato tutto, e sta per premere «Conferma».",meta="Tocca la riga con l'errore",fatto="Con 800 quote spenderebbe dieci volte tanto. Prima di confermare, moltiplica sempre quote e prezzo.\n#l'ordine di Marco|800 × 12,50|10.000 €\n#le quote giuste|1.000 ÷ 12,50|80",
    indizi=dict(titolo="Riepilogo dell'ordine",righe=[
     ["Operazione","Compra",0,"Giusto: Marco vuole comprare."],
     ["Prezzo a cui compri","12,50 €",0,"Giusto: è la richiesta più bassa di chi vende."],
     ["Quote","800",1,"Uno zero di troppo.\n#così spende|800 × 12,50|10.000 €\n#voleva spendere|80 × 12,50|1.000 €"],
     ["Prezzo massimo","12,50 €",0,"Giusto: sopra quel prezzo non compra."],
     ["Commissione","2 €",0,"È il prezzo della banca per ogni ordine. È giusto così."]]))]),
 domanda("Hai 200 quote di un ETF, cioè di un fondo che si scambia in Borsa. Sullo schermo leggi 10,05 € e 10,10 €. Le vuoi vendere subito. La banca trattiene 3 € di commissione. Quanti soldi ti arrivano?",
  [("2.007 €",1),("2.017 €","-"),("2.012 €","-")],"-","-"),
 nome("Forbice","-",
  [("su una quota",r"\A{0{,}04}=\B{25{,}02}-\C{24{,}98}"),("su 40 quote",r"\D{1{,}60}=40\times\A{0{,}04}"),("con le lettere",r"\A{f}=\B{L}-\C{D}"),("su N quote",r"\D{K}=N\cdot\A{f}")],
  [("f","la forbice: la differenza tra i due prezzi"),("L","lettera: il prezzo a cui compri subito"),("D","denaro: il prezzo a cui vendi subito"),("K","quanto ti costa comprare e poi rivendere, senza commissioni"),("N","quante quote compri")],conto="Ti tornano",
  esame=[("ETF: fondo che si scambia in Borsa","exchange-traded fund"),("forbice denaro-lettera","bid-ask spread"),("lettera: il prezzo a cui compri subito","ask price, offer price"),("chi tiene sempre esposti i due prezzi","market maker")],
  regole=dict(anno=2026,x=["Alla Borsa di Milano gli ETF si scambiano di continuo dalle 9:04 alle 17:30. Prima c'è un'asta per l'apertura, dopo un'asta per la chiusura. In un'asta si raccolgono gli ordini, e poi si fanno tutti insieme allo stesso prezzo. Puoi comprare anche una quota sola.",
    "Per ogni ETF c'è un operatore con un obbligo: tenere esposti i due prezzi. Deve rispettare una forbice massima e una quantità minima.",
    "Come ogni fondo, un ETF è separato dalla società che lo gestisce: se la società fallisce, i suoi creditori non lo possono toccare. Le perdite di Borsa invece sono tutte tue.",
    "I soldi e le quote si scambiano davvero due giorni lavorativi dopo l'ordine. Dall'11 ottobre 2027 il giorno sarà uno."],fonti=[ORARI,STRUTTURA,DUEGIORNI,SEPARATO])),
 piana=d3("Sullo schermo un ETF ha due prezzi: 30,00 € e 30,06 €. Compri 50 quote, cioè 50 pezzi, e le rivendi subito. I prezzi non si muovono e non ci sono commissioni. Quanto perdi?",[("3 €",1),("Niente","-"),("6 €","-")],"-"),
 tosta=d3("Vuoi subito 30 quote di un ETF. Chi vende ne ha 10 a 20 € e altre 20 a 20,30 €. Non hai scritto un prezzo massimo. Quanto paghi in media ogni quota?",
  [("20,20 €",1),("20 €","-"),("20,15 €","-")],"-","-"),
 fondo=[perche("Quanto deve essere larga la forbice?",["una quota vale \\(V\\), ma sta per arrivare una notizia: dopo varrà \\(V+\\delta\\) oppure \\(V-\\delta\\), con la stessa probabilità. \\(\\delta\\) si legge «delta»","una parte \\(\\alpha\\) di chi fa ordini la notizia la sa già. \\(\\alpha\\) si legge «alfa». Gli altri comprano o vendono a caso, metà e metà","chi tiene i prezzi non sa con chi sta parlando, e in media non guadagna e non perde"],
   [(r"p=\alpha+\dfrac{1-\alpha}{2}=\dfrac{1+\alpha}{2}","se qualcuno compra, quanto è probabile che la notizia sia buona? Chi la sa compra solo se è buona. Gli altri ci prendono metà delle volte"),
    (r"L=p\,(V+\delta)+(1-p)(V-\delta)","il prezzo giusto da chiedere: quanto vale la quota in media, sapendo che qualcuno l'ha comprata"),
    (r"L=V+(2p-1)\,\delta","raccogli: V resta una volta sola. \\(\\delta\\) c'è p volte con il più e 1 − p volte con il meno"),
    (r"L=V+\alpha\delta\qquad D=V-\alpha\delta","p è \\((1+\\alpha)/2\\), quindi 2p − 1 è proprio \\(\\alpha\\). Per D, il prezzo a cui vendi, il conto è lo stesso al contrario"),
    (r"f=L-D=2\,\alpha\,\delta","la forbice. Cresce se tanti sanno più di te, o se la notizia può muovere molto il prezzo")],
   "Mettiamo una quota da 25 €, che dopo la notizia varrà 40 centesimi in più o in meno. E mettiamo che il 5% di chi fa ordini la sappia già.\n#se la notizia è buona|25 + 0,40|25,40 €\n#se è cattiva|25 − 0,40|24,60 €\n#buona, se qualcuno compra|(1 + 5%) ÷ 2|52,5%\n#cattiva, se qualcuno compra|1 − 52,5%|47,5%\n#il prezzo da chiedere|52,5% × 25,40 + 47,5% × 24,60|25,02 €\n#il prezzo da offrire|47,5% × 25,40 + 52,5% × 24,60|24,98 €\n#la forbice, con la formula|2 × 5% × 0,40|0,04 €\nSono proprio i due prezzi della lezione.",
   "Il modello spiega solo una parte della forbice. Chi tiene i prezzi ha anche delle spese. E rischia di restare con tante quote in mano mentre il prezzo scende. Il modello è di Glosten e Milgrom, del 1985."),
  quandono("Quando la forbice si allarga","A Milano Borsa Italiana la misura ogni mese: la differenza tra i due prezzi, divisa per il prezzo che sta in mezzo. Qui sotto c'è quanto costa comprare e rivendere 1.000 €.",
   [("Azioni dei Paesi ricchi, novembre 2026: 0,14%","Mettiamo che tu ne compri per 1.000 €.\n#su 1.000 €|1.000 × 0,14%|1,40 €"),
    ("Azioni dell'area del Pacifico, novembre 2026: 0,34%","Di giorno, da noi, molte di quelle Borse sono chiuse. Chi tiene i prezzi non può controllare quanto valgono le azioni dentro, e si tiene più largo. Mettiamo di nuovo 1.000 €.\n#su 1.000 €|1.000 × 0,34%|3,40 €"),
    ("Un ETF che quasi nessuno scambia","Trovi pochi che vendono e pochi che comprano. Prima di comprare guarda i due prezzi: se la distanza è grande, la paghi adesso e anche quando esci."),
    ("I primi minuti e i giorni di paura","I prezzi delle azioni dentro si muovono in fretta. Per non sbagliare, chi tiene i prezzi allarga la forbice.")],
   "La forbice la paghi quando compri e quando vendi, non ogni anno. Se tieni un ETF vent'anni pesa poco. Se lo compri e lo vendi ogni mese pesa molto."),
  spiega(("Che cos'è la forbice?",["la differenza tra il prezzo a cui compri e quello a cui vendi","la perdi se compri e rivendi subito"]),
   ("Perché i prezzi sono due?",["chi vende chiede il più possibile, chi compra offre il meno possibile","chi tiene esposti tutti e due si paga con la differenza"]),
   ("Quando pesa tanto?",["quando compri e vendi spesso","quando l'ETF è poco scambiato, o la Borsa delle azioni dentro è chiusa"]),
   ("Un ETF ha due prezzi: 79,90 € e 80,10 €. Compri 25 quote e le rivendi subito. Ogni ordine costa 3 €. Quanto perdi, in tutto?",r"25\times(80{,}10-79{,}90)+2\times3","11 €",
    "Due costi: la forbice e le commissioni.\n#la forbice, su una quota|80,10 − 79,90|0,20 €\n#su 25 quote|25 × 0,20|5 €\n#i due ordini|2 × 3|6 €\n#in tutto|5 + 6|11 €"))],
 adesso="I prezzi sono due: compro a quello alto e vendo a quello basso.",scena=[['telefono','25,02 o 24,98?',1],['altalena','compri o vendi?']],serve="Fo1.1.1",
 vero="Cerca un ETF sul sito di Borsa Italiana, in un giorno feriale tra le 10 e le 17. Trova i due prezzi: di solito c'è scritto «denaro» o «acquisto» e «lettera» o «vendita». Fai la differenza, poi dividila per il prezzo più alto. Per esempio, 20,02 − 20,00 = 0,02 € e 0,02 ÷ 20,02 = 0,1%. È quanto perderesti comprando e rivendendo subito, senza contare le commissioni.",
 fonti=[ORARI,STRUTTURA,FORBICI,DUEGIORNI,("L. Glosten e P. Milgrom, «Bid, ask and transaction prices in a specialist market with heterogeneously informed traders», Journal of Financial Economics 14(1), 1985","https://doi.org/10.1016/0304-405X(85)90044-3")])

# ------------------------------------------------------------------ 2. prezzo e valore
ck(10*101,1010); ck(10*103-1010,20); ck(1.03/1.01-1,.0198,.0001); ck(1000*(1-.0508),949.2); ck(20*.3,6); ck(20*.03,.6); ck((40.6-40)/40,.015); ck(.1/20,.005); ck(.2/50,.004); ck(200*1.02,204); ck(2/82,.0244,.0001)
L('Fo1',3,2,
 stima("Un ETF è un fondo che si compra in Borsa. Oggi, dentro ogni quota, cioè ogni pezzo del fondo, ci sono azioni per 100 €. In Borsa però la paghi 101 €. Ne compri 10. Dopo un mese le azioni dentro sono salite del 3%, e la quota si vende a quello che vale.","Quanti euro guadagni, senza contare le tasse e quello che chiede la banca?",0,60,1,20,2,"€",
  "20 €, e non 30. Dieci euro li avevi già spesi il primo giorno, pagando la quota più di quello che valeva.",esito="Guadagni"),
 guarda(fig('linee',x=[0,30],y=[98,104.6],s=[["","a",[[0,100],[30,103]]],["","c",[[0,101],[10,101.45],[20,102.3],[30,103]]],["","m",[[30,103]]]],punti=[[0,0,"100 €"],[0,1,"101 €"],[30,2,"103 €"]],xl=[[0,"oggi"],[30,"dopo un mese"]],leg=[['a',"quanto vale"],['c',"il prezzo a cui compri"],['m',"il prezzo a cui vendi"]]),None,None),
 fai('scelta',"Vuoi 20 quote di un ETF con dentro azioni italiane. Le azioni dentro oggi sono ferme: una quota vale 30 € per tutto il giorno. La Borsa di Milano è aperta dalle 9:04 alle 17:30.","Quando mandi l'ordine? Scegli il momento in cui compri al prezzo più vicino al valore","",
  scelte=dict(opz=[
    ["Alle 9:05, appena apre","compri a 30,30 €, vendi a 29,70 €","Le azioni dentro hanno appena cominciato a scambiarsi. Per non sbagliare, chi vende l'ETF chiede di più.\n#in più, per ogni quota|30,30 − 30|0,30 €\n#su 20 quote|20 × 0,30|6 €",0],
    ["A mezzogiorno","compri a 30,03 €, vendi a 29,97 €","I prezzi delle azioni dentro si vedono bene, e i due prezzi dell'ETF sono vicini.\n#in più, per ogni quota|30,03 − 30|0,03 €\n#su 20 quote|20 × 0,03|0,60 €",1],
    ["Alle 20, con calma","la Borsa è chiusa: l'ultimo prezzo è 29,90 €","Quel prezzo è di uno scambio già finito. Alle 20 non vende nessuno: l'ordine aspetta domattina, e il prezzo di domattina non lo sai. Potrebbe essere anche 30,30 €.\n#in più, per ogni quota|30,30 − 30|0,30 €\n#su 20 quote|20 × 0,30|6 €",0]],
   difendi=d3("Rally dice: «È mezzogiorno e il prezzo è buono. Mando l'ordine senza scrivere un prezzo massimo, tanto lo vedo». Che cosa gli rispondi?",[("Tra il tocco e lo scambio può cambiare",1),("Hai ragione, a mezzogiorno è fermo","Oggi sono ferme le azioni dentro, non le persone. Se un cliente grande compra tutte le quote a 30,03 €, tu paghi il prezzo che viene dopo."),("Senza prezzo massimo paghi meno","È il contrario. Senza un massimo compri a qualunque prezzo ci sia in quel momento.")],"Con 30,03 € come prezzo massimo, il caso peggiore è non comprare. Senza, il caso peggiore è comprare a un prezzo che non volevi."))),
 domanda("Due ETF, cioè due fondi che si comprano in Borsa, hanno dentro le stesse azioni e gli stessi costi. Una quota del primo vale 20 €, e in Borsa la paghi 20,10. Una quota del secondo vale 50 €, e la paghi 50,20. Vuoi investire 1.000 €. Con quale paghi meno sopra il valore?",
  [("Con il secondo",1),("Con il primo: sono solo 10 centesimi","-"),("Uguale: hanno le stesse azioni","-")],"-","-"),
 nome("Premio e sconto","-",
  [("con i numeri",r"\A{1\%}=\dfrac{\B{101}-\C{100}}{\C{100}}"),("con le lettere",r"\A{p}=\dfrac{\B{P}-\C{V}}{\C{V}}")],
  [("p","il premio, se è sopra zero. Se è sotto zero è uno sconto"),("P","il prezzo in Borsa"),("V","quanto vale una quota: quello che c'è dentro il fondo, meno i debiti, diviso per le quote")],conto="Guadagni",
  esame=[("premio e sconto sul valore della quota","premium and discount to NAV"),("valore della quota","net asset value, NAV"),("stima del valore durante il giorno","indicative NAV, iNAV"),("ordine con limite di prezzo","limit order")]),
 piana=d3("Una quota di un ETF vale 80 €. In Borsa la paghi 82 €. Di quanto paghi in più, in percentuale del valore?",[("Del 2,5%",1),("Del 2%","-"),("Del 2,44%","-")],"-"),
 tosta=d3("Sono le 10 di mattina. Un ETF ha dentro azioni americane, e la Borsa di New York è ancora chiusa. Il valore della quota è di ieri sera: 200 €. In Borsa a Milano costa 204 €. Nella notte sono uscite buone notizie: tutti si aspettano che quelle azioni riaprano al 2% in più. Quanto paghi sopra il valore vero?",
  [("Quasi niente",1),("Il 2%, cioè 4 € a quota","-"),("Il 4%: il 2 delle notizie più il 2 del prezzo","-")],"-","-"),
 fondo=[perche("Quanto si può allontanare il prezzo dal valore?",["una quota vale \\(V\\) e in Borsa costa \\(P\\)","alcuni grandi operatori possono portare al fondo le azioni giuste e ricevere quote nuove, oppure ridare quote e ricevere azioni. Lo fanno a blocchi di migliaia di quote. In inglese si chiamano authorised participants","farlo costa una parte \\(k\\) del valore: commissioni, tasse, e la distanza tra prezzo d'acquisto e di vendita delle azioni"],
   [(r"G_1=P-V(1+k)","G è il guadagno dell'operatore, se è sopra zero. Qui il prezzo è troppo alto. L'operatore compra le azioni, le porta al fondo, riceve una quota e la vende in Borsa. Vendendo fa scendere P"),
    (r"G_2=V(1-k)-P","qui il prezzo è troppo basso. Compra la quota, la ridà al fondo e vende le azioni che riceve. Comprando fa salire P"),
    (r"-k\;\le\;\dfrac{P-V}{V}\;\le\;k","quando nessuno dei due guadagni c'è più, il premio resta in questa fascia. Quello che fa l'operatore si chiama **arbitraggio**: un guadagno senza rischio, preso da due prezzi che dovrebbero essere uguali"),
    (r"1+R=(1+g)\,\dfrac{1+p_1}{1+p_0}","quanto rende a te. g è quanto rendono le azioni dentro, \\(p_0\\) il premio quando compri, \\(p_1\\) quello quando vendi. Compri a \\(V(1+p_0)\\) e vendi a \\(V(1+g)(1+p_1)\\). Dividi il secondo per il primo: V se ne va")],
   "Mettiamo che il giro costi lo 0,30%, e che una quota valga 100 €.\n#il prezzo più alto|100 × (1 + 0,30%)|100,30 €\n#il prezzo più basso|100 × (1 − 0,30%)|99,70 €\n#a 101 € l'operatore guadagna|101 − 100,30|0,70 €\nAdesso il tuo mese. Compri con un premio dell'1%, vendi con premio zero, le azioni salgono del 3%.\n#per quanto moltiplichi|1,03 ÷ 1,01|1,0198\n#su 1.010 €|1.010 × (1,03 ÷ 1,01 − 1)|20 €",
   "La fascia è stretta solo se le cose dentro si comprano e si vendono facilmente. Se nessuno le scambia, k diventa grande e non si sa più nemmeno quanto vale V."),
  quandono("Quando il valore sullo schermo inganna","Il valore ufficiale di una quota si calcola di solito una volta al giorno. Per molti ETF, durante il giorno, c'è anche una stima: si chiama **iNAV**.",
   [("La Borsa delle azioni dentro è chiusa","La stima usa i prezzi di ieri, mentre chi compra e vende l'ETF conosce già le notizie di oggi. Il premio che vedi può non essere un premio. New York di solito apre alle tre e mezza del pomeriggio, ora italiana."),
    ("Dentro ci sono cose che si scambiano poco","Il 19 marzo 2020 molte obbligazioni non si scambiavano. Il valore pubblicato era fatto con prezzi vecchi, e quello di Borsa era più vicino alla realtà."),
    ("Il fondo smette di creare quote nuove","Se tanti vogliono comprare e le quote non aumentano, il premio può restare alto per settimane. E poi sparire in un giorno."),
    ("Vuoi un affare «a sconto»","Mettiamo che una quota valga 60 € e costi 57. Se lo sconto si chiude guadagni.\n#lo sconto|(60 − 57) ÷ 60|5%\nMa se intanto il valore scende a 55 €, vendi a 55 e perdi.\n#per ogni quota perdi|57 − 55|2 €")],
   "Per un ETF di grandi aziende, a Borse aperte, premio e sconto di solito sono piccoli. Conviene comunque guardarli prima di comprare."),
  spiega(("Che cos'è il premio?",["quanto paghi sopra il valore di quello che c'è dentro","sotto il valore si chiama sconto"]),
   ("Perché di solito è piccolo?",["quando il prezzo è troppo alto, dei grandi operatori creano quote nuove e le vendono","quando è troppo basso, le comprano e le ridanno al fondo"]),
   ("Quando può diventare grande?",["quando le cose dentro non si scambiano","quando la loro Borsa è chiusa, o il fondo non crea più quote"]),
   ("Compri con un premio del 2%. Quando vendi, il prezzo è tornato uguale al valore. Le azioni dentro sono salite del 5%. Quanto hai reso?",r"\dfrac{1{,}05}{1{,}02}-1","2,9%",
    "Prova con una quota che vale 100 €.\n#paghi|100 × 1,02|102 €\n#vendi|100 × 1,05|105 €\n#guadagni|105 − 102|3 €\n#su quello che hai speso|3 ÷ 102|2,9%\nLe azioni hanno reso il 5%, tu meno di tre."))],
 adesso="Prima guardo quanto vale la quota, poi quanto me la fanno pagare.",scena=[['scatolone','dentro: 100 €'],['nastro','fuori: 101 €',1]],serve="Fo1.3.1",
 vero="Sul sito della società di un ETF trovi il valore della quota, scritto NAV, con la sua data. Confrontalo con il prezzo in Borsa a fine giornata, nella stessa data. Fai prezzo meno valore, diviso valore. Per esempio, 50,10 − 50 = 0,10 € e 0,10 ÷ 50 = 0,2%. Sopra zero è un premio, sotto zero uno sconto.",
 fonti=[MSCI20,BRI,ORARI,OBBLIGHI])

# ------------------------------------------------------------------ 3. distribuzione e accumulo
ck(320/4,80); ck(312/4,78); ck(2*.26,.52); ck(78+1.48,79.48); ck(50-1.5,48.5); ck(3-3*.26-1,1.22); ck(2/60,.0333,.0001)
fa=lambda q,n=20,r=.06,t=.26:(lambda g:g**n*(1-t)+t*(1+q*(1-t)*(g**n-1)/(g-1)))(1+r-q*t)
def vivi(q,n=20,r=.06,t=.26):  # la seconda strada: anno per anno
    v=b=1.
    for _ in range(n): x=v*q*(1-t); v,b=v*(1+r-q)+x,b+x
    return v-t*(v-b)
for q,z in((0,4.96),(.02,4.78),(.06,4.44)): ck(fa(q),vivi(q),1e-9); ck((vivi(q)**(1/20)-1)*100,z)
ck(4*50,200); ck(4*(50-40)*.26,10.4); ck(200*.26,52)
L('Fo1',3,3,
 scommetti("Hai una quota di un ETF, cioè un pezzo di un fondo che si compra in Borsa. Ieri sera la quota valeva 80 €. Stamattina vale 78 €. I prezzi delle aziende dentro il fondo non si sono mossi, e il fondo non ha pagato spese.","Dove sono finiti i 2 € che mancano?",
  ["Li ho persi: la quota è scesa","Li ha versati a me il fondo","Li hanno gli altri clienti del fondo"],1,"Li ha versati a te. Sono usciti dal fondo e arrivano sul tuo conto, tolte le tasse. La quota scende proprio per questo.",esito="In realtà"),
 guarda(fig('foglio',titolo="Il tuo ETF",schermo=["hai 1 quota","78 €","quanto vale oggi"],righe=[["Ieri valeva","80 €"],["Versati dal fondo","2 €"],["Tasse, il 26%","−0,52 €","meno"],["Sul tuo conto","1,48 €"],["Quota più conto","79,48 €","tot"]]),None,None),
 fai('secchi',"**A distribuzione** vuol dire che il fondo ti versa i soldi che incassa. **Ad accumulo** vuol dire che li tiene e li reinveste. I due fondi hanno le stesse aziende e gli stessi costi.","Tre persone e tre righe di una scheda: quale dei due fondi?","",
  secchi=["Distribuzione","Accumulo"],scene=[
   ["Una signora in pensione vuole dei soldi sul conto ogni tre mesi, senza mandare ordini",0,"-"],
   ["Un ragazzo non tocca questi soldi per vent'anni. Vuole pagare le tasse il più tardi possibile",1,"-"],
   ["Una donna riceverebbe 30 € l'anno e li reinvestirebbe. Ogni ordine le costa 3 €",1,"-"],
   ["«Il fondo versa i proventi due volte l'anno»",0,"-"],
   ["«I dividendi incassati restano nel fondo»",1,"-"],
   ["Nel nome c'è scritto «Dist»",0,"-"]]),
 domanda("Compri a 60 € una quota di un ETF di azioni. In un anno il fondo ti versa 3 €, che lasci sul conto. Poi vendi la quota a 59 €. Prima delle tasse e delle commissioni, com'è andata?",
  [("Ho guadagnato 2 €",1),("Ho perso 1 €","-"),("Ho guadagnato 3 €","-")],"-","-"),
 nome("Fondo a distribuzione","-",
  [("con i numeri",r"\A{80}=\B{78}+\C{2}"),("con le lettere",r"\A{V}=\B{V'}+\C{d}")],
  [("V","quanto valeva la quota prima del versamento"),("V'","quanto vale subito dopo, a prezzi fermi"),("d","quanto versa il fondo per ogni quota, prima delle tasse")],conto="In realtà",
  esame=[("classe a distribuzione dei proventi","distributing share class, income"),("classe ad accumulazione","accumulating share class"),("stacco: il giorno in cui la quota scende","ex-dividend date"),("rendimento totale: prezzo più soldi versati","total return")],
  regole=dict(anno=2026,x=["Chi vive in Italia paga il 26% su quello che un fondo gli versa, e sul guadagno quando vende la quota. La parte che viene dai titoli di Stato paga il 12,5%. Se il conto è in una banca italiana, di solito le trattiene lei.",
    "Se vendi un ETF in perdita, quella perdita non si toglie dal guadagno di un altro ETF. Si toglie dai guadagni fatti vendendo azioni o obbligazioni, nello stesso anno o nei quattro dopo.",
    "Ogni anno si paga anche il **bollo**: lo 0,20% di quanto valgono i tuoi investimenti. Si paga anche con l'accumulo, e anche in un anno in perdita."],fonti=[MINUS,VENTISEI,BOLLO])),
 piana=d3("Una quota di un fondo vale 50 €. Il fondo versa 1,50 € ai clienti per ogni quota. I prezzi delle aziende dentro restano fermi. Quanto vale la quota subito dopo?",[("48,50 €",1),("50 €","-"),("51,50 €","-")],"-"),
 tosta=d3("La scheda di un ETF dice: «+7% nell'anno, con i dividendi reinvestiti». Nello stesso anno il fondo ha versato ai clienti il 3%. Un collega scrive nella sua tabella: «+10%». Che cosa scrivi tu?",
  [("Il 7%: il 3 c'è già dentro",1),("Il 10%: prezzo più versamenti","-"),("Il 4%: tolgo i soldi usciti","-")],"-","-"),
 fondo=[perche("Quanto vale pagare le tasse più tardi?",["le aziende dentro rendono r ogni anno, contando prezzi e dividendi","la tassa t è la stessa, 26%, su quello che ricevi e sul guadagno quando vendi","chi riceve i soldi li reinveste subito, senza commissioni"],
   [(r"F_1=A-t\,(A-C)","accumulo: A è \\(C(1+r)^n\\), cioè C euro cresciuti interi per n anni. Le tasse si pagano una volta sola, alla fine, e non sui C euro che avevi messo"),
    (r"F_2=C\,\big[1+r(1-t)\big]^n","se il fondo versasse ogni anno tutto il rendimento, le tasse si pagherebbero ogni anno"),
    (r"h=1+r-q\,t","caso di mezzo: il fondo versa una parte q del valore. Ogni anno perdi solo le tasse su quella parte. h è il numero per cui moltiplichi in un anno"),
    (r"B=C+C\,q(1-t)\dfrac{h^n-1}{h-1}","i soldi che le tasse le hanno già pagate: quelli che hai messo, più i versamenti reinvestiti. La frazione somma n versamenti, ognuno h volte quello prima"),
    (r"F_3=C\,h^n-t\,(C\,h^n-B)","alla fine paghi le tasse solo sul resto, cioè su quello che non le ha ancora pagate")],
   "Mettiamo 1.000 € per 20 anni, con un rendimento del 6% l'anno. Prima l'accumulo.\n#prima delle tasse|1.000 × 1,06^20|3.207,14 €\n#le tasse|(3.207,14 − 1.000) × 26%|573,86 €\n#restano|3.207,14 − 573,86|2.633,28 €\n#in un anno, in media|(2.633,28 ÷ 1.000)^(1 ÷ 20) − 1|4,96%\nSe il fondo versasse tutto il 6%, ogni anno:\n#resta, dopo le tasse|6% × (1 − 26%)|4,44%\n#dopo 20 anni|1.000 × 1,0444^20|2.384,17 €\nAdesso il caso di mezzo. Mettiamo che il fondo versi il 2% e che il prezzo salga del 4%.\n#in un anno cresci del|4% + 2% × (1 − 26%)|5,48%\n#dopo 20 anni|1.000 × 1,0548^20|2.906,71 €\n#versamenti reinvestiti il primo anno|1.000 × 2% × (1 − 26%)|14,80 €\n#soldi già tassati, in tutto|1.000 + 14,80 × (1,0548^20 − 1) ÷ 0,0548|1.514,95 €\n#le tasse alla fine|(2.906,71 − 1.514,95) × 26%|361,86 €\n#restano|2.906,71 − 361,86|2.544,85 €\n#in un anno, in media|(2.544,85 ÷ 1.000)^(1 ÷ 20) − 1|4,78%",
   "Il vantaggio è un rinvio: le tasse con l'accumulo si pagano lo stesso, quando vendi. Qui mancano i costi del fondo, le commissioni e il bollo. E un rendimento uguale ogni anno nella realtà non esiste."),
  quandono("Quando la scelta non è scontata","L'accumulo rinvia le tasse. La distribuzione ti dà i soldi senza fare niente. Dipende da te.",
   [("Ti servono 200 €, e hai l'accumulo","Vendi qualche quota. Mettiamo 100 quote comprate a 40 €, che oggi valgono 50. Paghi le tasse solo sul guadagno di quelle che vendi.\n#quote da vendere|200 ÷ 50|4\n#guadagno su 4 quote|4 × (50 − 40)|40 €\n#le tasse|40 × 26%|10,40 €\nCon 200 € versati dal fondo, pagheresti le tasse su tutti e 200.\n#le tasse|200 × 26%|52 €"),
    ("Un ETF guadagna e un altro perde","Mettiamo 500 € guadagnati su uno e 500 € persi sull'altro. In tutto fai zero, ma sul primo paghi lo stesso.\n#le tasse|500 × 26%|130 €\nLa perdita resta da usare con guadagni su azioni o obbligazioni."),
    ("Dentro ci sono titoli di Stato: qui la tassa è il 12,5%","Un titolo di Stato è un prestito a uno Stato. Mettiamo che il fondo versi 100 €, e che vengano tutti da lì.\n#le tasse|100 × 12,5%|12,50 €"),
    ("Il grafico mostra solo il prezzo","Un fondo a distribuzione sembra andare peggio del suo gemello ad accumulo. Cerca il grafico del **rendimento totale**, che conta anche i soldi versati.")],
   "Fino a quando non vendi, con l'accumulo hai in mano anche i soldi delle tasse future. Quando confronti due fondi, ricordati che una parte di quella cifra non è tua."),
  spiega(("Che cosa cambia tra distribuzione e accumulo?",["il primo versa sul tuo conto i soldi che incassa","il secondo li tiene e compra altri titoli"]),
   ("Perché la quota scende quando il fondo versa?",["quei soldi erano dentro il fondo, e adesso sono fuori","il totale resta uguale, prima delle tasse"]),
   ("Quando la quota che scende è una perdita vera?",["quando scende più dei soldi versati","quando non è stato versato niente"]),
   ("Una quota vale 25 €. Il fondo versa 0,50 €. Il giorno dopo la quota è a 24,20 €. Quanto hai perso davvero, prima delle tasse?",r"25-0{,}50-24{,}20","0,30 €",
    "Prima trova dove sarebbe arrivata la quota a prezzi fermi.\n#senza i soldi versati|25 − 0,50|24,50 €\n#invece vale|24,50 − 24,20|0,30 € in meno\nI soldi versati li hai sul conto. Gli altri 0,30 € li hai persi, perché i prezzi dentro sono scesi."))],
 adesso="Prima di dire «ho perso» guardo se i soldi sono sul conto.",scena=[['torta','da 80 a 78 €'],['salvadanaio','e i 2 €?',1]],serve="Fo1.1.1",
 vero="Hai un fondo o un ETF? Leggi il nome per intero: «Dist» o «Inc» vuol dire a distribuzione, «Acc» ad accumulo. Se è a distribuzione, cerca nei movimenti del conto l'ultimo versamento. Controlla quanto era e quanto hanno preso le tasse: per un fondo di azioni, 10 € prima delle tasse diventano 10 − 10 × 26% = 7,40 €.",
 fonti=[MINUS,VENTISEI,BOLLO])

racconto('Fo1',3,"Siamo nel granaio, dove i sacchi si comprano e si vendono al banco. Rally vuole un sacco misto, con un po' di tutto. Sul cartello però i prezzi sono due, e lui è sicuro che uno sia sbagliato.",
 ["leggere i due prezzi di un ETF e compilare un ordine","capire se lo paghi più di quello che c'è dentro","sapere dove finiscono i dividendi, e quando paghi le tasse"])
