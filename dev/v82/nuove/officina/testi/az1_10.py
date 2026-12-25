"""Az1, capitolo 10, «Posso battere il mercato?». L'osservatorio.
Che cosa invecchia: i dati di S&P sui fondi europei (escono due volte l'anno: qui giugno 2026 e fine 2025), i rendimenti di Berkshire (ogni febbraio), tasse e bollo (ogni gennaio), le pene per l'abuso di informazioni privilegiate.
Sono inventati: Velonda, Cicli Sasso, Caschi Lampo, le regole del gioco nella lezione 3, i prezzi e le persone. Sono fatti: Challenger, i 322 consigli in televisione, i fondi europei, le 97 regole, le 66.465 famiglie, il Nasdaq.
Colori: verde quello che ti resta o il prezzo di Borsa, giallo il valore, arancione i costi, grigio chi è stato eliminato."""
from scrivi import *
BUSSE=("Busse e Green, «Market Efficiency in Real Time», Journal of Financial Economics, 2002","https://econbiz.de/Record/market-efficiency-in-real-time-busse-jeffrey/10006508942")
BUSSE2=("Alpha Architect, i consigli in televisione e i prezzi, secondo per secondo","https://alphaarchitect.com/real-time-market-efficiency/")
MALONEY=("Maloney e Mulherin, la Borsa e il disastro del Challenger, 2003","https://maloney.people.clemson.edu/challenger.pdf")
ROGERS=("NASA, il rapporto della commissione d'inchiesta sul Challenger, giugno 1986","https://www.nasa.gov/history/rogersrep/v4part6.htm")
GROSSMAN=("Grossman e Stiglitz, «On the Impossibility of Informationally Efficient Markets», American Economic Review, 1980","https://econpapers.repec.org/RePEc:aea:aecrev:v:70:y:1980:i:3:p:393-408")
NASDAQ=("NPR, 23 aprile 2015: il Nasdaq torna al massimo del 2000","https://www.npr.org/sections/thetwo-way/2015/04/23/397113284/15-years-after-the-dot-com-bust-nasdaq-closes-at-new-record")
PENA=("Testo unico della finanza, articolo 184: abuso di informazioni privilegiate","https://www.brocardi.it/testo-unico-intermediazione-finanziaria/parte-v/titolo-i-bis/capo-ii/art184.html")
SPIVA=("S&P Dow Jones Indices, SPIVA Europa, metà 2026: fondi attivi e indici, dieci anni fino al 30 giugno 2026","https://www.spglobal.com/spdji/en/spiva/article/spiva-europe/")
PERSIST=("S&P Dow Jones Indices, Europe Persistence Scorecard, fine 2025: chi resta tra i migliori","https://www.spglobal.com/spdji/en/documents/spiva/persistence-scorecard-europe-year-end-2025.pdf")
SHARPE=("Sharpe, «The Arithmetic of Active Management», Financial Analysts Journal, 1991","https://web.stanford.edu/~wfsharpe/art/art.htm")
PEDERSEN=("Pedersen, «Sharpening the Arithmetic of Active Management», Financial Analysts Journal, 2018","https://research-api.cbs.dk/ws/files/60084093/lasse_heje_pedersen_sharpening_the_arithmetic_of_active_management_publishersversion.pdf")
BUFFETT=("CNN, 24 febbraio 2018: la scommessa di Buffett, i risultati finali dal 2008 al 2017","https://money.cnn.com/2018/02/24/investing/warren-buffett-annual-letter-hedge-fund-bet/index.html")
BUFFETT2=("Nasdaq.com, la scommessa di Buffett nella lettera sul 2017","https://www.nasdaq.com/articles/warren-buffett-active-vs-passive-investing-outlines-bet-berkshire-shareholder-letter-2017")
BERKSHIRE=("Nasdaq.com, 2026: i rendimenti di Berkshire Hathaway dal 1965 al 2025","https://www.nasdaq.com/articles/how-berkshire-hathaway-performed-during-buffetts-final-quarter")
MCLEAN=("McLean e Pontiff, «Does Academic Research Destroy Stock Return Predictability?», Journal of Finance, 2016","https://econpapers.repec.org/RePEc:bla:jfinan:v:71:y:2016:i:1:p:5-32")
MCLEAN2=("CFA Institute, riassunto dello studio sulle 97 regole, 2016","https://rpc.cfainstitute.org/research/cfa-digest/2016/06/does-academic-research-destroy-stock-return-predictability-digest-summary")
SULLIVAN=("Sullivan, Timmermann e White, regole sui grafici e caso, Journal of Finance, 1999","https://econpapers.repec.org/RePEc:bla:jfinan:v:54:y:1999:i:5:p:1647-1691")
CRASH=("Daniel e Moskowitz, «Momentum Crashes», bozza NBER del 2014","https://www.nber.org/papers/w20439")
BARBER=("Barber e Odean, «Trading Is Hazardous to Your Wealth», Journal of Finance, 2000","https://econpapers.repec.org/RePEc:bla:jfinan:v:55:y:2000:i:2:p:773-806")
ODEAN=("Odean, «Are Investors Reluctant to Realize Their Losses?», Journal of Finance, 1998","https://faculty.haas.berkeley.edu/odean/papers/disposition/disposition.html")
VENTISEI=("Agenzia delle Entrate, circolare 19/E del 27 giugno 2014: l'aliquota del 26%","https://def.finanze.it/DocTribFrontend/getContent.do?id=%7BB9F7D219-734D-4F78-A8DD-16614ECC4890%7D")
BOLLO=("ItaliaOggi, guida all'imposta di bollo su conti e investimenti","https://www.italiaoggi.it/le-guide-per-tutti/imposta-di-bollo-su-conti-correnti-e-investimenti-quando-si-applica-uvqksh2j")

racconto('Az1',10,"Sei arrivato all'osservatorio. Da quassù Rally guarda i prezzi muoversi, e gli viene un'idea: scegliere meglio di tutti gli altri. Prima di provarci, conviene vedere com'è andata a chi ci ha già provato.",
 ["capire perché una notizia letta oggi è già nel prezzo","distinguere la bravura dalla fortuna, con i numeri","guardare un'azienda in vendita e dire il prezzo massimo"])

# ------------------------------------------------------------------ 1. una notizia nel prezzo
ck(12+.6,12.6); ck(12.6-12.2,.4); ck(12.6-12.4,.2); ck((12.8-12.6)*100,20); ck(150*(1-.1*7)-30,15); ck(150*(1-.1*8)-30,0); ck(30/2,15); ck(1.8*20,36); ck(40*1.8/1.6,45); ck(1-250/1000,.75)
consegna('Az1-10-1',"Trova l'ultimo minuto in cui comprare ti lascia ancora un guadagno","Un'azione costa 20 €. Alle 10:00 esce una notizia che vale 1 € in più. Il prezzo sale di 10 centesimi al minuto, fino a 21 €. Tu compri 150 azioni, e tra comprare e vendere spendi 30 €.","l'ultimo minuto con un guadagno")
L('Az1',10,1,
 scommetti("Velonda è un'azienda inventata che fa bici. Una sua azione, cioè una delle parti uguali in cui è divisa, costa 12 €. Alle 11:00 annuncia un grosso ordine: per gli esperti ora ogni azione vale 0,60 € in più. Tu lo leggi alle 11:20 e ne compri subito 100.","Quanto ti fa guadagnare quella notizia?",
  ["60 €: sono 0,60 € per ogni azione","30 €: sono arrivato a metà corsa","Circa zero: il prezzo è già salito"],2,"Circa zero. Alle 11:20 un'azione costa già 12,60 €. Il guadagno lo ha preso chi le azioni le aveva già, e chi ha comprato nei primi minuti."),
 guarda(fig('linee',x=[-8,28],y=[11.8,13],s=[["","g",[[-8,12],[0,12],[0,12.6],[28,12.6]]],["","m",[[-8,12],[0,12],[3,12.2],[6,12.4],[8,12.8],[10,12.6],[20,12.6],[28,12.6]]]],punti=[[0,1,"12 €"],[8,1,"12,80 €"],[20,1,"tu: 12,60 €"]],xl=[[0,"11:00"],[10,"11:10"],[20,"11:20"]],leg=[['g',"quanto vale un'azione, per gli esperti"],['m','quanto costa in Borsa']],lab="Alle 11 il valore passa da 12 a 12,60 euro. Il prezzo lo raggiunge in dieci minuti, dopo una punta a 12,80"),None,None),
 fai('leva',"","","",
  leva=dict(comandi=[dict(id='m',nome="Compri dopo",min=0,max=30,step=1,da=30,u='minuto|minuti')],calc=dict(p="min(21,20+0.1*m)",g="150*(21-p)-30"),
   val=[["Paghi ogni azione","p","e2"],["Valgono di più","150*(21-p)","e0"],["Dopo i 30 € di costi","g","+e0"]],ok="m==7",a=dict(m=7),
   fig=fig('linee',x=[0,30],y=[19.8,21.4],s=[["","g",[[0,21],[30,21]]],["","m","min(21,20+0.1*x)"]],punti=[["m",1,"{p|e2}"]],xl=[[0,"10:00"],[10,"10:10"],[30,"10:30"]],leg=[['g',"quanto vale: 21 €"],['m','quanto costa']],lab="Il prezzo parte da 20 euro e arriva a 21 in dieci minuti"))),
 domanda("Una mattina un'azienda di lampadine dà una buona notizia, e in pochi minuti l'azione passa da 25 a 27 €. Emma ne aveva 40 da un anno. Marco legge la notizia la sera, e ne compra 40 a 27 €. Chi ha guadagnato con la notizia?",
  [("Emma 80 €, Marco niente",1),("Tutti e due, 80 € a testa","-"),("Marco 80 €: lui l'ha letta","-")],"-","-"),
 nome("Mercato efficiente","-",
  [("chi compra subito",r"\A{0{,}60}=\B{12{,}60}-\C{12}"),("chi compra alle 11:20",r"\A{0}=\B{12{,}60}-\C{12{,}60}"),("con le lettere",r"\A{G}=\B{V}-\C{P}")],
  [("G","quanto ti lascia la notizia, su ogni azione"),("V","quanto vale un'azione dopo la notizia"),("P","il prezzo a cui la compri tu")],conto="Ti lascia",
  esame=[("mercato efficiente: le notizie pubbliche entrano subito nel prezzo","efficient market"),("informazione privilegiata: precisa, non pubblica, e capace di muovere il prezzo","inside information"),("sorpresa: la parte che nessuno si aspettava","surprise")],
  regole=dict(anno=2026,x=["Chi conosce un segreto dell'azienda non può comprare, vendere o dirlo a un amico finché non è pubblico. È un reato: chi lo sa per lavoro rischia il carcere da 2 a 12 anni, chi lo ha sentito da un altro da 1 anno e mezzo a 10."],fonti=[PENA])),
 piana=d3("Alle 9:30 un'azienda dice che pagherà una multa. In tre minuti la sua azione scende da 8 a 7 €. Tu lo leggi alle 15, e le azioni le hai già. Vuoi vendere «per evitare il calo». A quanto vendi?",[("Circa a 7 €: il calo c'è già stato",1),("A 8 €: vendo prima che scenda","-"),("A 6 €: scende di un altro euro","-")],"-","-"),
 tosta=d3("L'anno scorso un'azienda ha guadagnato 1,60 € per azione. Per quest'anno tutti si aspettavano 2 €, e pagavano l'azione 40 €: 20 volte quei 2 €. Oggi l'azienda dice che sono 1,80 €. Se la gente paga ancora 20 volte, dove va il prezzo?",
  [("Scende a 36 €: si aspettavano di più",1),("Sale a 45 €: guadagna di più","-"),("Resta a 40 €: lo sapevano già","-")],"-","-"),
 fondo=[perche("Se tutti si fidano del prezzo, chi lo corregge?",["trovare e capire le notizie costa: tempo, dati, persone","se nessuno studia, il primo che lo fa guadagna B","più persone studiano, meno resta a ognuna, in proporzione","ognuno studia finché gli conviene"],
   [(r"g(\lambda)=B\,(1-\lambda)","\\(\\lambda\\) è la parte di persone che studia, e \\(g(\\lambda)\\) quanto guadagna ognuna. Se \\(\\lambda\\) è zero, chi comincia prende B. Se studiano tutti, non resta niente"),(r"B\,(1-\lambda)>c","finché il guadagno supera il costo c, a un'altra persona conviene cominciare"),(r"B\,(1-\lambda^*)=c","la fila si ferma quando il guadagno paga proprio il costo"),(r"\lambda^*=1-\dfrac{c}{B}","ricavi \\(\\lambda^*\\): se studiare costa qualcosa, non studiano mai tutti")],
   "Mettiamo che chi studia da solo guadagni 1.000 € l'anno, e che studiare ne costi 250. Quanti studiano, prima che non convenga più?\n#studia una parte pari a|1 − 250 ÷ 1.000|75%\n#a ognuno restano|1.000 × (1 − 75%)|250 €\nQuei 250 € pagano proprio il costo dello studio, e non avanza niente.",
   "È l'idea di Grossman e Stiglitz, del 1980, in versione semplice. Se i prezzi fossero perfetti, nessuno sarebbe pagato per studiare, e allora nessuno li correggerebbe. Quindi un piccolo errore resta quasi sempre. Ma trovarlo costa più o meno quanto fa guadagnare."),
  quandono("Che cosa c'è già nel prezzo?","Gli studiosi distinguono tre gradi, dal più facile da credere al più difficile. Ogni grado contiene quello prima.",
   [("Debole: ci sono i prezzi del passato","Se è vero, guardare solo il grafico non dà un vantaggio. Le prove a favore sono tante, ma qualche regola sui prezzi passati ha resistito a lungo: ne parla la lezione dopo la prossima."),
    ("Semi-forte: c'è tutto quello che è pubblico","Bilanci, giornali, comunicati. Per le grandi aziende va quasi sempre così. Per quelle piccole, che pochi seguono, il prezzo può metterci di più."),
    ("Forte: ci sono anche i segreti","Di solito non è vero. Chi usa un segreto può guadagnare davvero: per questo è un reato, con il carcere da 2 a 12 anni."),
    ("«Efficiente» non vuol dire «giusto»","Il Nasdaq è un indice americano pieno di aziende tecnologiche. Per esempio, nel marzo 2000 era a 5.048 punti, e nell'ottobre 2002 aveva perso il 78%. A quel livello è tornato solo ad aprile 2015. I prezzi avevano dentro le notizie, ma anche l'entusiasmo.\n#rimasti nel punto più basso, circa|5.048 × (1 − 78%)|1.111 punti")],
   "Il 28 gennaio 1986, dopo il Challenger, gli studiosi hanno cercato anche segni di chi vendeva perché sapeva qualcosa di segreto. Non ne hanno trovati. Come il prezzo sia arrivato all'azienda giusta in poche ore non lo sa ancora nessuno."),
  spiega(("Perché chi legge dopo non guadagna?",["i primi comprano finché il prezzo arriva al valore nuovo","chi arriva dopo paga quel prezzo"]),
   ("Che cosa muove un prezzo?",["la parte che nessuno si aspettava","una buona notizia può farlo scendere, se si aspettavano di più"]),
   ("Quando una notizia ti fa guadagnare?",["quando avevi già le azioni","quando capisci qualcosa che agli altri è sfuggito"]),
   ("Un'azione costa 50 €. Una notizia pubblica vale 4 € in più. Compri quando costa già 53 €, 20 azioni, e alla banca paghi 14 € di commissioni. Che cosa ti lascia la notizia?",r"20\times(54-53)-14","6 €","La parte che resta è piccola, e i costi ne prendono più di metà.\n#il valore nuovo|50 + 4|54 €\n#ogni azione ti lascia|54 − 53|1 €\n#su 20 azioni|20 × 1|20 €\n#dopo i costi|20 − 14|6 €"))],
 adesso="Una buona notizia letta tardi è già dentro il prezzo che pago.",scena=[['megafono','ore 11:00'],['cronometro','11:20',1],['bici']],serve="Az1.6.4",
 fonti=[BUSSE,BUSSE2,MALONEY,ROGERS,GROSSMAN,NASDAQ],
 vero="Scegli una grande azienda italiana e apri la pagina dei comunicati sul suo sito: accanto a ognuno c'è l'ora. Prendi l'ultimo importante, e guarda il grafico del prezzo di quel giorno. In quanti minuti si è mosso?")

# ------------------------------------------------------------------ 2. fortuna o bravura
ck(1000/2**5,31.25); ck(408*.16,65,.5); ck(24/2**3,3); ck(5000/2**10,4.88,.01); ck(800/2**3,100); ck(480/2**4,30); ck(2400/2**4,150); ck((7-.3*7)/.7,7); ck(10000*(.1+.018),1180)
consegna('Az1-10-2',"Metti in gara almeno 1.000 gestori che scelgono a caso, e guarda l'ultima colonna","Ogni prova è un gestore che sceglie a caso per cinque anni. Ogni anno ha una possibilità su due di fare meglio della media. Le colonne contano quanti anni ha vinto.","almeno 1.000 gestori in gara")
L('Az1',10,2,
 stima("1.000 gestori, cioè persone che investono i soldi degli altri, scelgono le azioni a caso. Ogni anno ognuno ha una possibilità su due di fare meglio della media, come quando si lancia una moneta.","Quanti fanno meglio della media per cinque anni di fila?",0,300,1,31,12,"gestori",
  "Circa 31. Ogni anno ne resta la metà. Quei 31 sembrano bravissimi, eppure hanno scelto a caso come tutti gli altri.",esito="In media"),
 guarda(fig('colonne',x=["inizio","1 anno","2","3","4","5 anni"],s=[["","m",[1000,500,250,125,62,31]]],et='n0',max=1080,leg=[['m','chi ha vinto tutti gli anni, fin lì']],lab="Da 1.000 gestori si passa a 500, 250, 125, 62 e infine 31: ogni anno ne resta la metà"),None,None),
 fai('lancia',"","","",
  lancia=dict(nomi=["0 anni","1","2","3","4","5 su 5"],calc=dict(k="somma(i,1,5,caso()<0.5)"),esito="k",quanti=[1,10,1000],verbo="Prova",forti=[5],
   val=[["Gestori in gara","n","n0"],["Cinque su cinque","f5","n0"],["Ogni mille","1000*f5/n","n0"]],ok="n>=1000",attesi=[31,156,313,313,156,31])),
 domanda("Una banca ha aperto 24 **fondi**, cioè casse comuni che comprano azioni. Dopo tre anni ne pubblicizza 3: hanno battuto il mercato tre anni su tre. Il caso, da solo, ogni anno fa vincere un fondo su due. Quei 3 dicono che la banca sa scegliere?",
  [("No: 3 su 24 li fa anche il caso",1),("Sì: tre su tre non è fortuna","-"),("Sì: a caso ne vincerebbe solo 1","-")],"-","-"),
 nome("Gestione attiva","-",
  [("dopo cinque anni",r"\A{31{,}25}=\dfrac{\B{1.000}}{2^{\C{5}}}"),("con le lettere",r"\A{F}=\dfrac{\B{N}}{2^{\C{n}}}")],
  [("F","quanti vincono sempre, in media, per puro caso"),("N","quanti erano alla partenza"),("n","gli anni di fila"),("2","ogni anno il caso ne lascia uno su due")],conto="Ne restano",
  esame=[("gestione attiva: scegliere i titoli per fare meglio dell'indice","active management"),("gestione passiva: copiare l'indice","passive management"),("persistenza: chi è stato bravo lo è ancora dopo","performance persistence")]),
 piana=d3("Allo stadio 800 persone provano a indovinare testa o croce, per tre volte. Quante, in media, indovinano sempre?",[("100",1),("400","-"),("267","-")],"-","-"),
 tosta=d3("Dieci anni fa c'erano 5.000 gestori. Oggi 5 di loro hanno battuto il mercato dieci anni su dieci. Il caso, da solo, ogni anno ne fa vincere uno su due. Che cosa ti dicono quei 5?",
  [("Niente: il caso ne lascia circa 5",1),("Sono bravi: a caso succede 1 volta su 1.024","-"),("Uno è fortunato, gli altri 4 sono bravi","-")],"-","-"),
 fondo=[perche("Perché la media dei gestori non può battere il mercato?",["ogni azione è di qualcuno: o di chi copia l'indice, o di chi sceglie","chi copia l'indice ha tutte le azioni, nelle stesse parti del mercato","in quell'anno nessuna azione entra o esce dal mercato","chi sceglie costa di più di chi copia"],
   [(r"M=w\,P+(1-w)\,A","il rendimento del mercato M è la media dei due gruppi: w è la parte di soldi che copia, P quanto rende, A quanto rende chi sceglie"),(r"P=M","chi copia ha le stesse azioni del mercato: prima dei costi rende uguale"),(r"A=\dfrac{M-w\,M}{1-w}=M","metti P = M nella prima riga e ricava A: anche chi sceglie, in media, rende M"),(r"A-c_A<P-c_P","adesso togli i costi. Quelli di chi sceglie sono più alti, quindi in media resta indietro")],
   "Mettiamo che il mercato faccia il 7%, e che il 30% dei soldi lo copi e paghi lo 0,2%. Mettiamo che l'altro 70% scelga e paghi l'1,4%. Dei 7 punti, togli quelli di chi copia. Quello che avanza si divide sul 70% che sceglie.\n#i punti di chi copia|30% × 7|2,1\n#ne avanzano|7 − 2,1|4,9\n#chi sceglie, prima dei costi|4,9 ÷ 70%|7\n#a chi copia resta|7% − 0,2%|6,8%\n#a chi sceglie, in media|7% − 1,4%|5,6%",
   "È il ragionamento di William Sharpe, premio Nobel, del 1991. Parla della media: qualcuno batte il mercato, e qualcun altro perde altrettanto. Nel 2018 Lasse Pedersen ha notato un limite. Il mercato cambia: nascono azioni nuove, e chi copia l'indice deve comprarle da qualcuno. Lì chi sceglie può guadagnare qualcosa."),
  quandono("Allora nessuno batte il mercato?","Qualcuno sì. Il difficile è dirlo prima, e distinguerlo da chi ha avuto fortuna.",
   [("Warren Buffett, per sessant'anni","La sua società si chiama Berkshire Hathaway. Per esempio, dal 1965 al 2025 l'azione è cresciuta del 19,7% l'anno, contro il 10,5% delle 500 grandi aziende americane, dividendi compresi. Una serie così lunga il caso non la spiega bene. Ma nel 2025 è rimasta indietro anche lei."),
    ("La scommessa di Buffett","Nel 2008 scommise che un fondo che copia l'indice avrebbe battuto cinque fondi scelti da un esperto. Dopo dieci anni, per esempio, il primo era salito in tutto del 125,8%, gli altri in media di circa il 36%, tolti i costi. Ecco quanto diventano 100 dollari.\n#con l'indice, circa|100 × (1 + 125,8%)|226 dollari\n#con i cinque fondi, circa|100 × (1 + 36%)|136 dollari\nI soldi vinti andarono in beneficenza."),
    ("Quanti anni servono per esserne sicuri","Con 1.000 gestori a caso, dopo dieci anni in media ne resta uno.\n#dopo dieci anni, circa|1.000 ÷ 2^10|1\nDieci anni perfetti, da soli, non bastano ancora."),
    ("Se tutti copiassero l'indice","I prezzi non li correggerebbe più nessuno. Chi sceglie serve: è il suo lavoro a mettere le notizie nel prezzo. Ma lo paghi tu, e in media il vantaggio non copre il costo.")],
   "In poco tempo i fondi che restano dietro sono meno. Per esempio, nei sei mesi fino a giugno 2026, in Europa, erano il 65%. In dieci anni sono il 94%. Più passa il tempo, più i costi si sommano, e più fondi restano indietro. L'indice, poi, è solo un calcolo: costi non ne paga."),
  spiega(("Perché qualcuno vince anche per caso?",["quando provano in tanti, una serie fortunata capita a qualcuno","ogni anno ne resta la metà: dopo cinque anni, uno ogni 32"]),
   ("Perché la media dei gestori resta indietro?",["prima dei costi, tutti insieme rendono come il mercato","dopo, si tolgono i costi"]),
   ("Quale domanda fai davanti a un vincitore?",["quanti erano alla partenza?","e com'è andata dopo, non prima, che lo hai scelto?"]),
   ("2.400 gestori scelgono a caso. In media, quanti battono la media quattro anni su quattro?",r"\dfrac{2.400}{2^4}","150","Ogni anno ne resta la metà, per quattro volte.\n#due, quattro volte|2^4|16\n#ne restano|2.400 ÷ 16|150"))],
 adesso="Davanti a un vincitore chiedo quanti erano alla partenza.",scena=[['gara','in 1.000'],['dadi','a caso'],['coppa','in quanti?',1]],serve="Ba2.4.4",
 fonti=[SPIVA,PERSIST,SHARPE,PEDERSEN,BUFFETT,BUFFETT2,BERKSHIRE],
 vero="Cerca «miglior fondo azionario» e apri una classifica di cinque anni fa. Prendi i primi tre, e guarda dove sono nella classifica di quest'anno. Quanti sono ancora in cima?")

# ------------------------------------------------------------------ 3. regole che funzionavano
ck(2000*.05,100); ck(100*(1-.26),74); ck(100*(1-.58),42); ck(12*3,36); ck(6000*.05,300); ck(300*.42,126); ck(126-300,-174); ck(80*.42,33.6); ck((10+10.2+10.4+10.6+10.8)/5,10.4); ck(1-.95**20,.64,.005); ck(1000*(1+1.63),2630); ck(1-.9975**20,.05,.002)
consegna('Az1-10-3',"Tocca le tre regole che avevano avuto solo fortuna","Queste sei regole sono inventate. Il primo numero dice di quanti punti l'anno battevano il mercato mentre le cercavano. Il secondo, com'è andata dopo, su prezzi che nessuno aveva ancora visto.","tre regole fortunate")
L('Az1',10,3,
 stima("Una regola dice quali azioni comprare ogni mese. Con i prezzi del passato ti dava 100 € l'anno più del mercato, prima dei costi. Poi due studiosi la pubblicano su una rivista, e la può leggere chiunque.","In media, quanti di quei 100 € restano dopo?",0,120,1,42,9,"€",
  "42 €. Un pezzo, almeno in parte, era fortuna. Un altro pezzo sparisce dopo la pubblicazione, quando la regola la usano in tanti.",esito="In media"),
 guarda(barre([["Mentre la cercavano",[[100,'m',"100 €"]]],["Prima dell'uscita, su prezzi nuovi",[[74,'m',"74 €"],[26,'n',"sparito"]]],["Dopo la pubblicazione",[[42,'m',"42 €"],[58,'n',"sparito"]]]],max=100,leg=[['m',"quanto resta del vantaggio"],['n',"quanto non c'è più"]]),None,None),
 fai('indagine',"","","",indizi=dict(titolo="Sei regole, prima e dopo",righe=[
  ["Compra chi è salito di più in un anno","+6, poi +3",0,"Si è dimezzata, ma c'è ancora. Un motivo possibile: le notizie buone entrano nel prezzo un po' alla volta."],
  ["Compra le aziende che iniziano con la M","+7, poi −1",1,"Dopo non resta niente. La prima lettera del nome non cambia i guadagni di un'azienda."],
  ["Compra chi costa poco rispetto agli utili","+5, poi +2",0,"Ne resta meno di metà, ma resta. L'utile è quello che l'azienda guadagna: un motivo c'è."],
  ["Compra il giorno dopo la pioggia a Milano","+8, poi 0",1,"Sembrava fortissima, e dopo fa zero. Cercando tra tanti giorni, uno fortunato si trova."],
  ["Compra le aziende piccole","+4, poi +1",0,"È rimasto un quarto. Le piccole rischiano di più, e chi le compra vuole essere pagato per quel rischio."],
  ["Compra chi ha il logo blu","+9, poi −2",1,"Era la più bella di tutte, e dopo è la peggiore. Il colore del logo non c'entra con i guadagni."]])),
 domanda("Una regola ha battuto il mercato di 5 punti l'anno, cioè del 5%. È stata appena pubblicata, e un sito te la vende a 300 € l'anno. Tu hai 6.000 €. Se il vantaggio scende del 58%, come succede in media, come vai in un anno, rispetto a chi tiene tutto il mercato?",
  [("174 € in meno di lui",1),("126 € in più di lui","-"),("Uguale a lui","-")],"-","-"),
 nome("Anomalia","-",
  [("dopo la pubblicazione",r"\A{42}=\B{100}\times(1-\C{58\%})"),("con le lettere",r"\A{V_d}=\B{V}\times(1-\C{s})")],
  [("V_d","il vantaggio che resta dopo, in euro o in punti"),("V","il vantaggio sui dati del passato"),("s","la parte che sparisce")],conto="Restano",
  esame=[("anomalia: una regola che ha battuto il mercato, e nessuno sa bene perché","market anomaly"),("prova su dati mai visti","out-of-sample test"),("cercare nei dati finché qualcosa funziona","data mining, data snooping"),("prova sul passato","backtest")]),
 piana=d3("Una regola dava 80 € l'anno più del mercato. Dopo la pubblicazione il vantaggio scende del 58%. Quanto resta?",[("33,60 €",1),("46,40 €","-"),("22 €","-")],"-","-"),
 tosta=d3("Negli ultimi cinque giorni un'azione costava 10 €, poi 10,20 €, 10,40 €, 10,60 € e oggi 10,80 €. La **media mobile** a cinque giorni è la media di questi prezzi, e si rifà ogni giorno. Il prezzo di oggi è sopra la media. Che cosa ti dice?",
  [("Che negli ultimi giorni è salita",1),("Che domani sale ancora","-"),("Che domani torna a 10,40 €","-")],"-","-"),
 fondo=[perche("Quante regole false sembrano vere?",["provi n regole, e nessuna funziona davvero","ognuna ha una possibilità \\(\\alpha\\) di sembrare buona per caso","il risultato di una non dipende da quello delle altre"],
   [(r"P(\text{una sembra buona})=\alpha","di solito si accetta \\(\\alpha\\) = 5%: si sbaglia una volta su 20"),(r"P(\text{nessuna})=(1-\alpha)^n","devono andare male tutte: si moltiplica una volta per ogni regola"),(r"P(\text{almeno una})=1-(1-\alpha)^n","tutto il resto. Cresce in fretta con n"),(r"\alpha'=\dfrac{\alpha}{n}","il rimedio più semplice: se provi n regole, chiedi a ognuna una prova n volte più severa")],
   "Mettiamo 20 regole inutili, ognuna con il 5% di possibilità di sembrare buona.\n#una non sembra buona|1 − 5%|0,95\n#nessuna sembra buona|0,95^20|36%\n#almeno una|1 − 0,95^20|64%\n#la prova più severa|5% ÷ 20|0,25%\n#così, almeno una, circa|1 − (1 − 0,25%)^20|5%",
   "Di solito le regole provate si somigliano: se una funziona per caso, spesso funzionano anche le vicine. Allora il calcolo è troppo severo, e scarta anche regole buone. Il numero da chiedere resta lo stesso: quante ne hanno provate, prima di trovare questa?"),
  quandono("Le regole più famose, una per una","Alcune hanno un motivo, altre no. Tutte hanno avuto anni brutti.",
   [("Le figure sui grafici: medie, soglie, disegni","Nel 1999 tre studiosi provarono quasi ottomila regole su cento anni di Borsa americana. Alcune, all'inizio, sembravano buone. Negli ultimi dieci anni dei dati, tra il 1987 e il 1996, il vantaggio quasi non c'era più."),
    ("Comprare chi è salito: in inglese momentum","È una delle regole più studiate. Ma quando la Borsa risale dopo un crollo, spesso va malissimo. Tra marzo e maggio 2009 chi era caduto di più è salito molto più di tutti gli altri."),
    ("Comprare chi costa poco: in inglese value","L'idea è che i prezzi bassi nascondano aziende dimenticate. A volte sono bassi per un buon motivo: l'azienda va male davvero."),
    ("Comprare a gennaio, o prima delle feste","Se tutti sanno che a gennaio si sale, comprano a dicembre. E la salita si sposta, finché non c'è più.")],
   "I due studiosi delle 97 regole dicono due cose insieme. Il vantaggio medio scende molto dopo la pubblicazione, ma non sparisce del tutto. Altri lavori trovano un calo più piccolo. Tutti questi numeri sono prima dei costi di chi compra e vende."),
  spiega(("Perché una regola va peggio dopo?",["una parte del vantaggio era fortuna","quando la usano in tanti, il prezzo si muove prima"]),
   ("Come riconosci una regola fortunata?",["non c'è un motivo per cui dovrebbe funzionare","su prezzi mai visti il vantaggio sparisce"]),
   ("Che cosa chiedi a chi la vende?",["quante ne hai provate?","com'è andata dopo che l'hai scelta?","e tolti i costi?"]),
   ("Provi 10 regole inutili. Ognuna ha il 5% di possibilità di sembrare buona. Qual è la possibilità che almeno una sembri buona?",r"1-(1-5\%)^{10}","40%","Prima trovi la possibilità che nessuna sembri buona, poi prendi il resto.\n#una non sembra buona|1 − 5%|0,95\n#nessuna|0,95^10|60%\n#almeno una|1 − 0,95^10|40%"))],
 adesso="Di una regola chiedo com'è andata dopo, su prezzi mai visti.",scena=[['libro','la regola'],['pc','sul passato'],['imbuto','e dopo?',1]],serve="Az1.10.2",
 fonti=[MCLEAN,MCLEAN2,SULLIVAN,CRASH],
 vero="Cerca la pubblicità di un corso o di un programma che promette di battere il mercato. Trova la data del grafico: è di prima o di dopo la scelta della regola? Se non c'è scritto, hai già la risposta che ti serve.")

# ------------------------------------------------------------------ 4. muovere tanto
ck(6000*.002,12); ck(12*(10+12),264); ck(264/6000,.044); ck(6000*.07-264,156); ck(156*.26,40.56); ck(420-264-40.56-12,103.44); ck(10000*.114,1140); ck(10000*.179,1790); ck(8*4*12/4000,.096)
ck(10000*(1+.06*.74)**20,23840,20); ck(10000*(1+(1.06**20-1)*.74),26333,20); ck(150-100+120+130,300); ck(60-60+50-50,0); ck(60-40,20)
def turno(t,b,x,base,extra,bene,male):
    su=lambda n:f"c+{n}" if n>=0 else f"c-{-n}"
    return dict(t=t,b=b,x=x,opz=[["Cambio tutto: costa 40 €",dict(c=su(base+extra-40),f=su(base).replace('c','f')),bene],["Sto fermo",dict(c=su(base),f=su(base).replace('c','f')),male]])
consegna('Az1-10-4',"Arriva alla fine dell'anno con almeno 5.300 €","Hai 5.000 € in azioni. Ogni tre mesi qualcuno ti dice di cambiarle tutte. Ogni cambio costa 40 €, tra commissioni e differenza di prezzo.","almeno 5.300 € alla fine dell'anno")
L('Az1',10,4,
 scommetti("Tra il 1991 e il 1996 due studiosi seguirono 66.465 famiglie americane che compravano azioni. Chi teneva 10.000 € su tutto il mercato ne guadagnava, in un anno medio, 1.790.","E con 10.000 €, quanto guadagnava chi comprava e vendeva più di tutti?",
  ["2.400 €: seguiva le notizie","1.790 €: come il mercato","1.140 €: molto meno"],2,"1.140 €. Sceglieva azioni come quelle degli altri, ma ogni scambio aveva un costo. E ne faceva tantissimi.",esito="In un anno medio"),
 guarda(fig('cascata',r=[["Le azioni rendono il 7%",420,'a'],["Commissioni, 12 cambi",-120,'c'],["Differenza di prezzo, 12 cambi",-144,'c'],["Tasse e bollo",-52.56,'c'],["A Luca restano",'tot','m']],u='e0'),None,None),
 fai('simula',"","","",
  simula=dict(stato=dict(c=5000,f=5000),mostra=[["Tu","c","e0"],["Chi sta sempre fermo","f","e0"]],fig=dict(v="c",u="e0",min=4600,max=5500),cade=["c<0",""],ok="c>=5300",no="Sei sotto i 5.300 €. Chi è rimasto fermo ci è arrivato, anche con un trimestre brutto. Puoi rigiocare.",turni=[
   turno("Marzo","mar","Un amico: «Vendi tutto, il futuro sono i robot». Le tue azioni, intanto, vanno come il mercato.",150,60,"Buona scelta: +210 € invece di +150. Ma il cambio ne costa 40, e in tasca te ne restano solo 20 in più.","Le tue azioni fanno +150 €. Quelle dei robot +210, ma cambiare costava 40 €."),
   turno("Giugno","giu","In TV: «La Borsa corre: passate alle aziende più veloci». Lo sentono in milioni, insieme a te.",-100,-60,"La Borsa scende, e le più veloci scendono di più: −160 €. E il cambio ne costa 40.","Trimestre brutto: −100 €. Le più veloci hanno fatto peggio, −160."),
   turno("Settembre","set","L'app ti manda un avviso: «Le tue azioni sono indietro. Guarda queste, sono salite del 30%».",120,50,"Va bene ancora: +170 € invece di +120. Tolti i 40 del cambio, te ne restano 10 in più.","Le tue fanno +120 €. Le altre +170, ma cambiare costava 40 €."),
   turno("Dicembre","dic","Ultimo trimestre. Un sito: «Ecco le dieci azioni da avere entro Natale».",130,-50,"Le dieci azioni fanno solo +80 €, e il cambio ne costa 40.","Le tue fanno +130 €. Le dieci del sito, +80.")])),
 domanda("Un programma compra e vende al posto tuo: manda 8 ordini al mese, e ogni ordine costa 4 €. Tu ci hai messo 4.000 €. Che percentuale deve guadagnare in un anno, solo per pagare gli ordini?",
  [("Il 9,6%",1),("Lo 0,8%","-"),("L'1,2%","-")],"-","-"),
 nome("Rotazione","-",
  [("i costi di Luca",r"\A{264}=\B{12}\times\C{22}"),("con le lettere",r"\A{C}=\B{T}\times\C{c}")],
  [("C","quanto paghi in un anno per cambiare"),("T","la rotazione: quante volte in un anno cambi tutto"),("c","quanto costa un cambio: due commissioni e la forbice")],conto="Luca paga",
  esame=[("rotazione: quanta parte degli investimenti compri e vendi in un anno","turnover"),("eccesso di fiducia: credersi più bravi di quanto si è","overconfidence"),("effetto disposizione: vendere chi sale e tenere chi scende","disposition effect"),("costi di transazione: commissioni e forbice","transaction costs")],
  regole=dict(anno=2026,x=["Quando vendi azioni e hai guadagnato, lo Stato prende il 26% del guadagno, tolte le commissioni. Il bollo è lo 0,20% l'anno sul valore di quello che hai, anche se è sceso. Se hai una banca italiana, di solito ci pensa lei."],fonti=[VENTISEI,BOLLO])),
 piana=d3("Hai 3.000 € in azioni. Cambiarle tutte costa 15 €, e quest'anno lo hai fatto 4 volte. Quale parte dei tuoi soldi hai speso?",[("Il 2%",1),("Lo 0,5%","-"),("Il 6%","-")],"-","-"),
 tosta=d3("Due persone mettono 10.000 € che rendono il 6% l'anno, per 20 anni. Una ogni anno vende e ricompra, e paga il 26% sul guadagno di quell'anno. L'altra vende solo alla fine, e paga il 26% su tutto. Senza altri costi, chi ha di più?",
  [("Chi vende alla fine: circa 2.500 € in più",1),("Hanno uguale: il 26% è lo stesso","-"),("Chi paga ogni anno: si toglie il peso prima","-")],"-","-"),
 fondo=[perche("Di quanto devi essere più bravo per cambiare spesso?",["un cambio vuol dire vendere tutto e ricomprare altro","ogni cambio costa sempre la stessa parte c dei tuoi soldi","prima dei costi, le azioni che scegli rendono \\(\\alpha\\) punti più del mercato","le tasse non sono contate"],
   [(r"R=M+\alpha-T\,c","quanto ti resta: il mercato, più la tua bravura, meno i costi. T è quante volte cambi in un anno"),(r"R\ge M\ \Rightarrow\ \alpha\ge T\,c","per non restare indietro, la bravura deve coprire tutti i costi"),(r"\alpha^*=T\,c","è il minimo: sotto, stare fermi rende di più"),(r"T^*=\dfrac{\alpha}{c}","al contrario: se sai quanto sei bravo, trovi quante volte al massimo puoi cambiare")],
   "Luca paga 22 € a cambio, su 6.000 €.\n#un cambio costa|22 ÷ 6.000|0,37%\n#dodici cambi|12 × 22 ÷ 6.000|4,4%\nMettiamo che sia davvero bravo, e che batta il mercato di 2 punti l'anno.\n#cambi possibili, senza rimetterci|2 ÷ 0,37|5,4\nCinque cambi l'anno, non dodici.",
   "La bravura qui è un numero fisso, nella vita no: un anno c'è, l'anno dopo forse no. I costi, invece, ci sono tutti gli anni. E battere il mercato di 2 punti ogni anno è raro anche tra chi lo fa di mestiere."),
  quandono("Quando muoversi ha senso, e quando no","Stare fermi non è una regola sacra. Conta il motivo.",
   [("Vendere chi sale, tenere chi scende","Ti fa sentire bravo, e ti fa evitare di ammettere un errore. Si chiama **effetto disposizione**. Nel 1998 uno studio su 10.000 conti americani lo trovò in tutti i mesi, tranne a dicembre: lì chi vende in perdita paga meno tasse."),
    ("È cambiato un fatto sull'azienda","Ha perso il cliente più grosso, o si è riempita di debiti. Il motivo per cui l'avevi comprata non c'è più. Questo è un buon motivo per vendere, che il prezzo sia salito o sceso."),
    ("Una sola azienda pesa troppo","Mettiamo che un'azione sia salita tanto, e che adesso sia 7.000 € sui 10.000 che hai.\n#pesa|7.000 ÷ 10.000|70%\nVenderne una parte riduce il danno, se quell'azienda va male."),
    ("I soldi ti servono","Tra poco rifai il tetto, o paghi l'università. Un prezzo che scende proprio allora ti farebbe male: è giusto uscire prima, e un poco alla volta.")],
   "Un rimedio semplice è scrivere il motivo quando compri: «La tengo finché…». Quando ti viene voglia di vendere, rileggi. Se il motivo c'è ancora, e i soldi non ti servono, la voglia di solito passa. E hai risparmiato un cambio."),
  spiega(("Perché chi si muove tanto rende meno?",["ogni cambio ha due commissioni e la forbice","le tasse arrivano prima"]),
   ("Perché si muove lo stesso?",["si crede più bravo di quanto è","ogni costo, da solo, sembra piccolo"]),
   ("Quando cambiare ha senso?",["quando è cambiato un fatto","quando una sola azienda pesa troppo","quando i soldi servono"]),
   ("Hai 8.000 €. Un cambio completo costa 30 €, e ne fai 8 in un anno. Di quanto devi battere il mercato per andare in pari?",r"\dfrac{8\times30}{8.000}","3%","Trovi quanto spendi, poi che parte è dei tuoi soldi.\n#i costi di un anno|8 × 30|240 €\n#sui tuoi soldi|240 ÷ 8.000|3%"))],
 adesso="Prima di cambiare azioni conto quanto mi costa il cambio.",scena=[['ruota','dodici giri'],['forbici','i costi',1],['poltrona','ferma']],serve="Az1.6.2",
 fonti=[BARBER,ODEAN,VENTISEI,BOLLO],
 vero="Apri l'app della tua banca, o chiedi a qualcuno che compra azioni, e conta gli ordini dell'ultimo anno. Moltiplicali per la commissione, poi dividi per i soldi investiti. È la parte che è servita solo a muoversi.")

# ------------------------------------------------------------------ 5. la prova di tutto il corso
ck((750000-30000)*.75/450000,1.2); ck((630000-30000)*.75/450000,1); ck(18/1.5,12); ck(.6/.05,12); ck(.6/.06,10); ck(100*(14.5-10),450); ck(22/2.75,8); ck(22/(2.75-.55),10); ck(22/(2.75+.55),6.67,.01); ck(8*.8,6.4); ck(16*1,16)
ck((2.6-.8+.2)/2.5,.8); ck(2.6/2.5,1.04); ck((2.6-.8)/2.5*10,7.2); ck(200*(9.6-8),320); ck((200-10)*.74,140.6); ck((3-.6)*15,36); ck(28/14,2); ck(2/1.5-1,1/3); ck(1.1*9,9.9); ck((40000-28000)*4,48000); ck((.6*12+.4*10)*.9,10.08); ck((6-1)/2*8,20)
LAMPO=fig('foglio',titolo="Caschi Lampo",schermo=["2,5 milioni di azioni","9,60 €","per comprarne una"],righe=[["Utile di quest'anno","2,6 milioni"],["Aiuto dello Stato, una volta sola","+0,8 milioni"],["Multa, una volta sola","−0,2 milioni"],["Le aziende simili costano","10 volte l'utile"],["Se la rivendi subito, ricevi","9,40 €"]])
consegna('Az1-10-5',"Leggi la scheda di Caschi Lampo, e difendi il prezzo più alto che pagheresti")
L('Az1',10,5,
 stima("Cicli Sasso è un'azienda inventata che fa bici. Quest'anno guadagna 1,20 € per azione. Le aziende simili costano 12 volte il guadagno: fa 14,40 €, e in Borsa la trovi a 14,50. Da gennaio, però, l'affitto sale, e toglie 0,20 € a ogni azione.","Qual è il prezzo più alto che ha senso pagare per un'azione?",5,20,.5,12,1,"€",
  "12 €. Tu compri gli anni che vengono: da gennaio ogni azione guadagna 1,20 − 0,20 = 1 €. E 12 × 1 = 12 €."),
 guarda(fig('foglio',titolo="Cicli Sasso",schermo=["450.000 azioni","14,50 €","per comprarne una"],righe=[["Risultato operativo","750.000 €"],["Affitto in più","−120.000 €"],["Interessi e tasse","−180.000 €"],["Utile nuovo","450.000 €",'tot'],["Utile per azione","1 €",'tot'],["Prezzo, 12 volte","12 €",'tot']]),None,None),
 fai('prova',"","","Hai guardato un'azienda mai vista, e hai detto un prezzo con i tuoi conti. Se domani in Borsa costa meno, sai perché compri. Se costa di più, sai perché aspetti.",
  fig=LAMPO,
  parti=[
   dict(x="Caschi Lampo è inventata, e fa caschi per la bici. L'**utile** è quello che resta delle vendite dopo tutti i costi. Qui vedi solo alcune righe del bilancio. Cerca che cosa, l'anno prossimo, non si ripete.",meta="Tocca le due righe che valgono solo per quest'anno",fatto="L'aiuto gonfiava l'utile: si toglie. La multa lo abbassava: quei soldi si rimettono.",
    indizi=dict(titolo="Caschi Lampo, che cosa c'è nell'utile",righe=[
     ["Caschi venduti nei negozi","+30 milioni",0,"È il suo lavoro: li vendeva l'anno scorso, e li venderà il prossimo."],
     ["Aiuto dello Stato per le bollette care","+0,8 milioni",1,"Lo Stato lo ha dato per quest'anno soltanto. L'anno prossimo questi soldi non arrivano."],
     ["Stipendi degli operai","−9 milioni",0,"Gli operai lavorano anche l'anno prossimo, e vanno pagati."],
     ["Affitto, con il contratto fino al 2034","−1 milione",0,"Il contratto dura ancora anni: il costo resta lo stesso."],
     ["Multa per un macchinario fuori regola","−0,2 milioni",1,"È già pagata, e il macchinario è stato sistemato. L'anno prossimo questo costo non c'è."]])),
   dict(x="L'utile di quest'anno è 2,6 milioni. Dentro c'è l'aiuto dello Stato, 0,8 milioni in più, e la multa, 0,2 milioni in meno, con le tasse già contate. Le azioni sono 2,5 milioni. Le aziende simili costano 10 volte l'utile.",meta="Trova il prezzo massimo, un passo alla volta",fatto="Il prezzo massimo è 8 €. In Borsa ne chiedono 9,60.\n#in più, per azione|9,60 − 8|1,60 €",titolo="Dall'utile al prezzo",
    conto=[scrivi("Quanti milioni di utile si ripetono?",2,"milioni",ok="#l'utile che si ripete|2,6 − 0,8 + 0,2|2 milioni",no="Togli l'aiuto, che non torna. Poi rimetti i soldi della multa, che non si pagherà più."),
     scrivi("Quanti euro di utile per ogni azione?",.8,"€",ok="#per azione|2 ÷ 2,5|0,80 €",no="Dividi i 2 milioni di utile per i 2,5 milioni di azioni."),
     scrivi("Quanti euro vale un'azione, a 10 volte l'utile?",8,"€",ok="#il prezzo massimo|10 × 0,80|8 €",no="Chi compra aziende simili paga 10 volte l'utile. Fai lo stesso con 0,80 €.")]),
   dict(x="Vuoi 200 azioni. Se le compri oggi a 9,60 € e il prezzo torna a 8, perdi. Se invece aspetti, compri a 8 e un giorno vendi a 9, guadagni. Tra comprare e vendere paghi 10 € di commissioni, e sul guadagno il 26% di tasse.",meta="Conta quanto puoi perdere, e quanto ti resta in tasca",fatto="Se invece compri a 8 € e scende a 7, perdi 210 €. Anche un prezzo giusto può scendere.\n#il prezzo|200 × (8 − 7)|200 €\n#con le commissioni|200 + 10|210 €",titolo="I soldi",
    conto=[scrivi("Compri a 9,60 € e torna a 8. Quanti euro perdi, senza le commissioni?",320,"€",ok="#perdi|200 × (9,60 − 8)|320 €",no="Quanto perdi su un'azione? Poi moltiplica per 200."),
     scrivi("Compri a 8 € e vendi a 9. Quanti euro guadagni, tolte le commissioni?",190,"€",ok="#il guadagno|200 × (9 − 8) − 10|190 €",no="Un euro per 200 azioni. Poi togli i 10 € di commissioni."),
     scrivi("E dopo il 26% di tasse, quanti euro ti restano?",140.6,"€",ok="#le tasse|190 × 26%|49,40 €\n#ti restano|190 − 49,40|140,60 €",no="Trova il 26% di 190 €, e toglilo.",tol=.6)]),
   dict(x="Prima di comprare qualsiasi cosa, sei domande. Eccole con le risposte per Caschi Lampo.",meta="Abbina ogni domanda alla sua risposta",fatto="Se a una di queste non sai rispondere, non sei pronto a comprare.",
    coppie=[["Che cosa ho?","Un pezzo di un'azienda che fa caschi","Un'azione è una delle parti uguali in cui è divisa l'azienda. Chi ce l'ha è un socio."],
     ["Da dove vengono i soldi?","Dagli utili, e da chi la comprerà","Una parte degli utili può arrivarti come dividendo. Il resto lo fa il prezzo di vendita."],
     ["Quanto posso perdere?","Tutto, se l'azienda fallisce","Con 200 azioni a 8 €, sono 1.600 €.\n#puoi perdere|200 × 8|1.600 €"],
     ["Quanto costa?","Commissioni, 20 centesimi, tasse","I 20 centesimi sono la **forbice**: compri a 9,60 e rivendi a 9,40.\n#la forbice|9,60 − 9,40|0,20 €"],
     ["Quando li riprendo?","Quando qualcuno compra da me","L'azienda non rimborsa. Vendi in Borsa, al prezzo che trovi quel giorno."],
     ["Chi c'è dall'altra parte?","Uno che a 9,60 € vuole vendere","Forse sa qualcosa che ti è sfuggito. Prima di comprare, cercalo."]]),
   d3("Un amico dice: «Un'altra azienda di caschi costa 22 € e guadagna 2,75 € per azione. Sono 8 volte l'utile, non 10: Caschi Lampo vale 6,40 €». Ma 0,55 di quei 2,75 € vengono da un magazzino venduto. Chi ha ragione?",[("Tu: l'altra costa 10 volte",1),("Lui: l'altra costa 8 volte","Hai diviso per l'utile intero. Il magazzino si vende una volta sola: anche il suo utile va corretto, come quello di Caschi Lampo.\n#il tuo conto|22 ÷ 2,75|8 volte\n#senza il magazzino|22 ÷ (2,75 − 0,55)|10 volte"),("Nessuno: l'altra costa 6,7 volte","Hai aggiunto i soldi del magazzino. Nei 2,75 € ci sono già, e vanno tolti.\n#il tuo conto|22 ÷ (2,75 + 0,55)|6,7 volte\n#senza il magazzino|22 ÷ (2,75 − 0,55)|10 volte")],
    "Prima di usare il numero di un'altra azienda, correggi anche il suo utile.\n#l'utile che si ripete|2,75 − 0,55|2,20 €\n#quante volte lo paghi|22 ÷ 2,20|10 volte\n#il tuo prezzo resta|10 × 0,80|8 €",fig=LAMPO)]),
 domanda("Un'azienda ha un utile, cioè un guadagno, di 3 € per azione. Di questi, 0,60 vengono da un terreno venduto quest'anno. Le aziende simili costano 15 volte l'utile. Fino a quanto pagheresti un'azione?",
  [("36 €",1),("45 €","-"),("54 €","-")],"-","-"),
 nome("Prezzo massimo","-",
  [("Cicli Sasso",r"\A{12}=\B{12}\times\C{1{,}00}"),("con le lettere",r"\A{P_{max}}=\B{m}\times\C{u}")],
  [("P_{max}","il prezzo più alto che pagheresti per un'azione"),("m","il multiplo: quante volte l'utile costano le aziende simili"),("u","l'utile per azione che si ripete, non quello di un anno fortunato")],conto="Paghi al massimo",
  esame=[("multiplo degli utili: il prezzo diviso l'utile di un anno","price-to-earnings ratio, P/E"),("utile senza le cose di una volta sola","normalized earnings"),("aziende simili usate per il confronto","comparable companies"),("ordine con limite","limit order")]),
 piana=d3("Hai fatto i conti: per te un'azione vale al massimo 9,90 €. In Borsa costa 11 €. Quale ordine mandi?",[("Compra, ma a non più di 9,90 €",1),("Compra, ma a non più di 11 €","-"),("Compra subito, al prezzo che trovi","-")],"-","-"),
 tosta=d3("Secondo te un'azienda guadagnerà 1,50 € per azione, e vale 14 volte tanto: 21 €. In Borsa costa 28 €. Se chi compra usa lo stesso 14, quale guadagno si aspetta?",
  [("2 € per azione: un terzo più di te",1),("1,50 € per azione: lo stesso tuo","-"),("7 € per azione: la differenza","-")],"-","-"),
 fondo=[perche("Quanto togliere, se non sei sicuro?",["hai due valori: uno se va bene, \\(V_b\\), uno se va male, \\(V_m\\)","p è quanto credi probabile che vada bene","il prezzo, prima o poi, arriva a uno dei due: quanto ci mette non lo contiamo"],
   [(r"p\,(V_b-P)-(1-p)\,(P-V_m)\ge 0","quello che puoi guadagnare, pesato, deve bastare a coprire quello che puoi perdere, pesato"),(r"P\le p\,V_b+(1-p)\,V_m","sposti P da una parte sola: è la media dei due valori, pesata"),(r"P_{max}=(1-s)\,\bigl[p\,V_b+(1-p)\,V_m\bigr]","ai tuoi conti puoi credere fino a un certo punto. Togli ancora una parte s: è il **margine di sicurezza**")],
   "Cicli Sasso vale 12 € se il dividendo cresce del 4%, 10 € se cresce del 3%. Mettiamo il 60% di possibilità per il primo caso, e un margine del 10%.\n#il secondo caso|1 − 60%|40%\n#la media pesata|60% × 12 + 40% × 10|11,20 €\n#con il margine|11,20 × (1 − 10%)|10,08 €",
   "La p la scegli tu, e nessuno la conosce davvero. La formula non trova la verità: ti fa vedere quanto cambia il prezzo se cambi idea. Se con p un po' più bassa il prezzo crolla, il tuo prezzo sta su una cosa sola, e va controllata meglio."),
  quandono("Come si scrive un parere su un'azienda","Prova a scriverlo in dieci righe, anche solo per te. Se lo rileggi dopo un anno, vedi dove avevi sbagliato.",
   [("Prima il prezzo, poi le ragioni","«Al massimo 12 € per azione», e accanto la data di oggi. Un parere senza prezzo e senza data non si può controllare."),
    ("La riga che cambia tutto","Per Cicli Sasso è l'affitto. Scrivi quale numero, se fosse sbagliato, ti farebbe cambiare idea.\n#senza l'aumento dell'affitto|12 × 1,20|14,40 €"),
    ("Se le azioni le hai già, dillo","Chi ha già comprato spera che salga, e vede solo le ragioni buone. Vale per te, e vale per chi ti dà consigli: chiedigli se ce le ha."),
    ("Se il mercato non è d'accordo","Il prezzo di Borsa mette insieme quello che sanno in tanti. Se è lontano dal tuo, prima cerca che cosa ti manca. Solo dopo puoi pensare di avere ragione tu.")],
   "Le due strade di questa lezione non sono due prove separate. Usano la stessa azienda e lo stesso utile: se l'utile è sbagliato, sbagliano insieme. Per questo il tempo migliore è quello passato sulle note del bilancio, non sulla formula."),
  spiega(("Perché si corregge l'utile?",["compri gli anni che vengono","aiuti, multe e vendite di una volta sola non tornano"]),
   ("Perché si corregge anche il multiplo?",["pure l'utile dell'azienda simile può essere gonfiato","se l'utile è troppo alto, il multiplo sembra troppo basso"]),
   ("Che cosa fai se il prezzo è più alto del tuo?",["scrivi il tuo prezzo in un ordine con limite, o aspetti","ricontrolli i tuoi conti"]),
   ("Un'azienda ha 2 milioni di azioni e 6 milioni di utile, ma 1 milione viene da una causa vinta. Le aziende simili costano 8 volte l'utile. Qual è il prezzo massimo?",r"8\times\dfrac{6-1}{2}","20 €","La causa si vince una volta sola: quel milione si toglie.\n#l'utile che si ripete|6 − 1|5 milioni\n#per azione|5 ÷ 2|2,50 €\n#il prezzo massimo|8 × 2,50|20 €"))],
 adesso="Decido il mio prezzo massimo prima di guardare quello di Borsa.",scena=[['fabbrichetta','Cicli Sasso'],['contratto','fino a dicembre',1],['calcolatrice']],serve="Az1.5.4",
 fonti=[VENTISEI],
 vero="Scegli un'azienda in Borsa che conosci. Nel suo ultimo bilancio cerca le parole «non ricorrente» o «una tantum»: sono i soldi di una volta sola. Quanto cambia l'utile, se li togli?")
