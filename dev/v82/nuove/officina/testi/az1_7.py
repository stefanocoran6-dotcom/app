"""Az1, capitolo 7, «Cosa mi spetta da socio?». La sala dei soci.
Che cosa invecchia: l'aliquota del 26% (ogni gennaio), le date dei dividendi (ogni aprile; dall'11 ottobre 2027 un giorno invece di due), le soglie delle offerte, 30% e 90%, in vigore dal 29 aprile 2026, gli esempi datati (Stellantis, Unipol, Recordati), i riacquisti americani (una volta l'anno).
Velonda, Nordciclo, Pedalta, le altre aziende e le persone sono inventate. Il riacquisto, l'aumento di capitale e l'offerta su Velonda sono ipotesi: i Rinaldi di norma non vendono.
Colori: verde i soldi che arrivano o i posti vinti dagli altri soci, giallo la parte tua, blu quello che resta nell'azienda, lilla la famiglia Rinaldi."""
from scrivi import *
VENTISEI=("Agenzia delle Entrate, circolare 19/E del 27 giugno 2014: l'aliquota del 26%","https://agenziaentrate.gov.it/portale/documents/20143/298850/Circolare+n19E+del+27+giugno+2014_Cir19e+del+27+06+14.pdf/429c76f6-6236-4071-79ae-65af4aadd134")
STACCO=("Borsa Italiana, le date del dividendo","https://www.borsaitaliana.it/notizie/sotto-la-lente/calendario-societario-dividendi.htm")
UNGIORNO=("Regolamento (UE) 2025/2075: dall'11 ottobre 2027 un giorno invece di due","https://eur-lex.europa.eu/eli/reg/2025/2075/oj")
STLA1=("Stellantis, il dividendo pagato nel 2025","https://www.stellantis.com/en/investors/stock-and-shareholder-info/distribution-information/2025-ordinary-distribution")
STLA2=("Stellantis, risultati del 2025: gli oneri e niente dividendo nel 2026","https://www.stellantis.com/it/news/comunicati-stampa/2026/febbraio/risultati-dell-esercizio-2025")
STLA4=("SoldiOnline, il dividendo di Stellantis nel 2025: l'8,2% sul prezzo di 8,291 € del 17 aprile","https://www.soldionline.it/notizie/azioni-italia/dividendo-stellantis-2025-rendimento-calendario")
STLA3=("QuiFinanza, la Borsa del 6 febbraio 2026","https://quifinanza.it/dirette/borse-ultime-notizie-6-febbraio-2026/956591/")
PROPRIE=("Codice civile, articolo 2357: l'azienda che compra le proprie azioni","https://www.brocardi.it/codice-civile/libro-quinto/titolo-v/capo-v/sezione-v/art2357.html")
SPX=("S&P Dow Jones Indices, 18 dicembre 2025: riacquisti e dividendi delle grandi aziende americane","https://press.spglobal.com/2025-12-18-S-P-500-Q3-2025-Buybacks-Post-Modest-6-2-Gain-to-249-0-Billion-After-Declining-20-1-Amidst-Uncertainty-in-Q2-Q4-2025-Expenditures-Expected-to-Post-Similar-Growth%2C-As-2025-Anticipates-a-Record-1-Trillion")
OPZIONE=("Codice civile, articolo 2441: il diritto di opzione","https://www.brocardi.it/codice-civile/libro-quinto/titolo-v/capo-v/sezione-x/art2441.html")
UNIPOL=("Soldionline, le caratteristiche dell'aumento di capitale di Unipol, ottobre 2026","https://www.soldionline.it/notizie/azioni-italia/caratteristiche-aumento-capitale-unipol-2026")
UNIPOL2=("Teleborsa, 26 ottobre 2026: com'è finito il periodo di Unipol","https://www.teleborsa.it/News/2026/10/26/unipol-aumento-di-capitale-sottoscritto-al-98-42percent-per-2-46-miliardi-251.html")
NUOVE=("Borsa Italiana, la riforma del 2026: più scelta per chi entra in Borsa, anche sul voto di lista","https://www.borsaitaliana.it/azioni/quotarsi-in-borsa-italiana/semplificazione-mercati-capitali/tuf/home.htm")
NUOVE2=("Diritto Bancario, che cosa può scegliere nello statuto chi entra in Borsa","https://www.dirittobancario.it/art/le-opzioni-statutarie-per-gli-emittenti-di-nuova-quotazione/")
CORRELATE=("Consob, regolamento 17221 del 2010: gli affari con chi controlla l'azienda","https://www.consob.it/documents/1912911/1950567/reg_consob_2010_17221.pdf/5b82aec5-2165-1081-8831-04ace57d0bd9?download=true")
LISTE=("Testo unico della finanza, articolo 147-ter: le liste e il posto della minoranza","https://miolegale.it/testi-unici/finanza/art-147-ter/")
RIFORMA=("Diritto Bancario, la riforma delle regole dei mercati, in vigore dal 29 aprile 2026","https://www.dirittobancario.it/art/la-riforma-del-tuf-e-le-novita-per-i-mercati-dei-capitali/")
RIFORMA2=("Euroconference Legal, le novità del decreto legislativo 47/2026","https://www.ecnews.it/legale/societa-e-crisi-di-impresa/diritto-e-reati-societari/riforma-del-tuf-e-legge-capitali-le-novita-del-d-lgs-n-47-2026/")
RECORDATI=("Teleborsa, 13 novembre 2026: l'offerta su Recordati","https://www.borsaitaliana.it/borsa/notizie/teleborsa/finanza/opa-recordati-l-offerente-sale-al-919-squeezeout-a-53-euro-e-delisting-dal-24-novembre-221_2026-11-13_TLB.html")

racconto('Az1',7,"Nora ha 250 azioni di Velonda, l'azienda di bici inventata per questo corso. Le ha pagate 12 € l'una. Una mattina trova 83,25 € sul conto, e il prezzo dell'azione è sceso. Poi cominciano ad arrivare le lettere: ognuna chiede una scelta.",
 ["leggere un dividendo, e dire che cosa ti resta in tasca","fare il conto di ogni strada davanti a una lettera ai soci, anche quella di non fare niente","dire quando il tuo voto pesa, e quando un'offerta ti può portare via le azioni"])

# ------------------------------------------------------------------ 1. il dividendo
ck(9/20,.45); ck(231/20,11.55); ck(250*11.55,2887.5); ck(250*.45,112.5); ck(112.5*.26,29.25); ck(2887.5+83.25,2970.75); ck(45*.74,33.3)
ck(300*14,4200); ck(300*.5,150); ck(150*.26,39); ck(300*13.5+111,4161); ck(100*7.8+20*.74,794.8)
consegna('Az1-7-1',"Segui 300 azioni prima e dopo il dividendo, fino all'ultimo euro","Rosa ha 300 azioni di un'azienda che fa occhiali. Domani l'azienda versa ai soci 0,50 € per azione. Non arriva nessun'altra notizia.")
L('Az1',7,1,
 scommetti("Nora ha 250 azioni di Velonda, un'azienda inventata: ieri costavano 12 € l'una. Oggi l'azienda divide un po' di soldi tra i suoi soci. Sul conto di Nora arrivano 83,25 €. Non ci sono altre notizie.","Tra azioni e conto, Nora ha più soldi di ieri?",["Sì, ha 83,25 € in più","No, ne ha un po' meno","Ha esattamente gli stessi"],1,
  "Ne ha 29,25 in meno. I soldi sono usciti dall'azienda, quindi le azioni valgono meno. E su quello che arriva c'è una tassa."),
 guarda(fig('foglio',titolo="Nora, 250 azioni Velonda",righe=[["La sera prima",None,'sez'],["250 azioni a 12 €","3.000,00 €"],["La mattina dopo",None,'sez'],["250 azioni a 11,55 €","2.887,50 €"],["Dividendo","112,50 €"],["Tassa del 26%","−29,25 €",'meno'],["In tutto","2.970,75 €",'tot']]),None,None),
 fai('conto',"","","",titolo="Rosa, 300 azioni",conto=[
   scrivi("Stasera un'azione costa 14 €. Quanto valgono le sue 300?",4200,"€",r=["La sera prima","4.200 €"],ok="#le azioni|300 × 14|4.200 €",no="Moltiplica il prezzo di un'azione per quante ne ha."),
   passo("Domani l'azienda versa 0,50 € per azione. Senza altre notizie, a quanto apre?",[("13,50 €",1),("14 €","Dall'azienda sono usciti 0,50 € per azione. Chi la compra domani quei soldi non li trova più."),("14,50 €","Hai aggiunto il dividendo. Ma quei soldi escono dall'azienda, non ci entrano.\n#il tuo conto|14 + 0,50|14,50 €")],r=["Il prezzo dopo","13,50 €"],ok="#senza quei soldi|14 − 0,50|13,50 €"),
   scrivi("Quanto le tocca di dividendo, prima delle tasse?",150,"€",r=["Dividendo","150 €"],ok="#300 azioni|300 × 0,50|150 €",no="Ogni azione riceve 0,50 €, e lei ne ha 300."),
   scrivi("La tassa è il 26% di tutto il dividendo. Quanti euro sono?",39,"€",r=["Tassa","−39 €",'meno'],ok="#la tassa|150 × 26%|39 €",no="26 € ogni 100. Quanto fa su 150?"),
   scrivi("Metti insieme le azioni di domani e i soldi che arrivano. Quanto ha in tutto?",4161,"€",r=["In tutto","4.161 €",'tot'],ok="#le azioni|300 × 13,50|4.050 €\n#sul conto|150 − 39|111 €\n#+in tutto|4.050 + 111|4.161 €",no="Le azioni adesso valgono 13,50 €. Poi aggiungi il dividendo, meno la tassa.")]),
 domanda("Hai 100 azioni, e stasera costano 8 € l'una. Domani l'azienda versa ai soci 0,20 € per azione, e lo Stato ne prende il 26%. Non arrivano altre notizie. Domani, tra azioni e soldi sul conto, quanto hai?",
  [("794,80 €",1),("814,80 €","-"),("800 €","-")],"-","-"),
 nome("Data di stacco","-",
  [("il prezzo dopo",r"\A{11{,}55}=\B{12}-\C{0{,}45}"),("Nora, dopo le tasse",r"\D{2.970{,}75}=250\,(\B{12}-\E{26\%}\cdot\C{0{,}45})"),("con le lettere",r"\D{W}=N\,(\B{P}-\E{t}\,\C{d})")],
  [("W","quanto hai in tutto, tra azioni e conto"),("N","quante azioni hai"),("P","il prezzo la sera prima dello stacco"),("d","il dividendo di un'azione"),("t","la tassa, in Italia il 26%")],conto="Nora ha in tutto",
  esame=[("dividendo","dividend"),("data di stacco","ex-dividend date, ex-date"),("data di pagamento","payment date"),("rendimento totale: prezzo più dividendi","total return")],
  regole=dict(anno=2026,x=["Il dividendo è tassato al 26% su tutta la cifra, senza togliere niente. Con una banca italiana la tassa la trattiene e la versa lei: a te arriva già il resto.",
    "Se hai perso soldi vendendo altre azioni, quella perdita non fa scendere la tassa sul dividendo. Fa scendere quella sui guadagni di altre vendite. Vale anche per chi compra la sera prima dello stacco e rivende il giorno dopo.",
    "Tante aziende italiane nel 2026 hanno staccato lunedì 20 aprile e pagato mercoledì 22. Prendeva il dividendo chi aveva comprato entro venerdì 17."],fonti=[VENTISEI,STACCO])),
 piana=d3("Un'azione costa 30 €. Domani mattina stacca un dividendo di 1,20 €: chi compra da domani non lo riceve. Non ci sono altre notizie. Intorno a che prezzo ti aspetti che apra?",[("28,80 €",1),("30 €","-"),("31,20 €","-")],"-","-"),
 tosta=d3("La sera un'azione costa 40 €. La mattina dopo stacca un dividendo di 2 €, e apre a 38,50 €. Che cosa hanno pensato quella notte dell'azienda quelli che comprano e vendono?",
  [("Che vale un po' di più",1),("Che vale 1,50 € in meno","-"),("Niente: è solo il dividendo","-")],"-","-"),
 fondo=[perche("Perché da solo il dividendo non ti arricchisce?",["non ci sono tasse, commissioni o altre notizie","hai \\(N\\) azioni, e la sera prima costano \\(P\\)","l'azienda versa \\(d\\) per ogni azione, con soldi che ha in cassa"],
   [(r"W_0=N\,P","quanto hai la sera prima: solo azioni"),
    (r"P_1=P-d","l'azienda ha perso \\(d\\) per azione, quindi ogni azione vale \\(d\\) di meno"),
    (r"W_1=N\,(P-d)+N\,d","dopo hai le azioni, più i soldi sul conto"),
    (r"W_1=N\,P=W_0","i due pezzi con \\(d\\) si cancellano: hai quello di prima")],
   "Puoi farti un dividendo da solo. Mettiamo 75 azioni da 10 €, di un'azienda che non versa niente. Ti servono 30 €, e vendi 3 azioni.\n#ti restano|72 × 10|720 €\n#con i soldi in mano|720 + 30|750 €\nCon un dividendo di 30 € è uguale.\n#per azione|30 ÷ 75|0,40 €\n#il prezzo dopo|10 − 0,40|9,60 €\n#+in tutto|75 × 9,60 + 30|750 €",
   "Le tasse rompono il pareggio. Il dividendo è tassato per intero. Quando vendi, è tassato solo il guadagno. E a chi vende ogni volta costa una commissione."),
  quandono("Non tutti i dividendi sono uguali","La parola è una, i casi sono diversi. Prima di contarci, guarda quale ti è arrivato.",
   [("Quello di ogni anno","È l'ordinario. L'assemblea dei soci lo vota di solito in primavera, e può anche decidere di non darlo."),
    ("Quello che capita una volta","È lo straordinario: per esempio l'azienda ha venduto un palazzo e divide l'incasso. L'anno dopo non torna."),
    ("In due volte","Tante aziende versano un acconto in autunno e il resto in primavera. Le date di stacco sono due, e il prezzo scende due volte."),
    ("In azioni invece che in soldi","Ricevi azioni nuove. Nella cassa dell'azienda resta tutto, ma le parti sono di più, quindi ognuna vale meno.")],
   "Il prezzo quasi mai apre proprio dove dice il conto. Quella notte arrivano anche altre notizie, e il resto della Borsa si muove."),
  spiega(("Che cos'è il rendimento totale?",["quanto è cambiato il prezzo, più i dividendi ricevuti","è il numero giusto per sapere com'è andata"]),
   ("Perché il dividendo piace lo stesso?",["ti dà soldi senza vendere azioni","toglie dall'azienda soldi che non sa come usare"]),
   ("Quando conviene ricomprare azioni con quei soldi?",["quando non ti servono, e quell'azienda la compreresti anche oggi","se la commissione è piccola rispetto alla cifra"]),
   ("Ada e Leo hanno la stessa azione. Ricevono 200 € a testa di dividendi, già senza tasse, e ricomprano. Ada paga 25 € per azione, Leo aspetta e paga 20. Quante azioni prende in più Leo?",r"\dfrac{200}{20}-\dfrac{200}{25}","2 azioni",
    "#Ada|200 ÷ 25|8 azioni\n#Leo|200 ÷ 20|10 azioni\nPiù il prezzo è basso, più azioni compra lo stesso dividendo. Ma se il prezzo è sceso, valgono meno anche tutte quelle che Leo aveva già."))],
 adesso="Il dividendo non è un regalo: esce dal prezzo, e ci pago la tassa.",scena=[['salvadanaio','la cassa'],['sacco','a Nora',1]],serve="Az1.1.1",
 vero="Cerca un'azienda che conosci e il suo ultimo dividendo. Trova la data di stacco. Poi guarda sul grafico il prezzo della sera prima e quello di apertura: la differenza è vicina al dividendo? Se no, quella notte è arrivata un'altra notizia, o si è mossa tutta la Borsa.",
 fonti=[STACCO,VENTISEI,UNGIORNO])

# ------------------------------------------------------------------ 2. il rendimento alto
ck(600/12000,.05); ck(600/8000,.075); ck(.3/6,.05); ck(.3/4.2,.0714,.0001); ck(15/21,.714,.001); ck(15/12,1.25); ck(1000*(4.2-3.57),630); ck(.68/8.29,.082,.0001); ck(.5625/45,.0125); ck(2.25/9,.25)
ck(44/40,1.1); ck(20/50,.4); ck(18/30,.6); ck(.9/.75,1.2); ck(2.4/40,.06); ck(2.4/24,.10); ck(.06*24/40,.036)
consegna('Az1-7-2',"Scopri quale dei tre dividendi rischia di più, e perché")
consegna(('Az1-7-2',0),"Calcola quanta parte del guadagno versa ognuna, poi scegli la più a rischio","Tre aziende inventate. Sul prezzo di oggi il dividendo di Duna rende l'8%, quello di Golfo il 6%, quello di Faggio il 3%.")
consegna(('Az1-7-2',1),"Tocca le tre righe che dicono che il dividendo di Duna può scendere","Questa è la scheda di Duna, quella che rende l'8%. Per ogni riga chiediti: cambia i soldi che può versare?")
L('Az1',7,2,
 stima("Nordciclo è un'azienda inventata, in Borsa. Ogni anno versa ai soci 0,30 € per azione. Due anni fa l'azione costava 6 €: chi la comprava riceveva il 5% l'anno. Chi la compra oggi, con gli stessi 0,30 €, riceve circa il 7%.","Quanto costa oggi l'azione?",3,9,.1,4.2,.4,"€",
  "Costa 4,20 €. I soldi versati sono gli stessi. La percentuale è salita solo perché il prezzo è sceso.",esito="Costa"),
 guarda(fig('quadro',f=[["Il prezzo",barre([["due anni fa",[[6,'a']],"6 €"],["un anno fa",[[5,'a']],"5 €"],["oggi",[[4.2,'a']],"4,20 €"]],max=6)],["Quanto rende",barre([["due anni fa",[[5,'g']],"5%"],["un anno fa",[[6,'g']],"6%"],["oggi",[[7.1,'g']],"7,1%"]],max=7.1)]],leg=[['a',"prezzo di un'azione"],['g',"rendimento del dividendo"]]),None,None),
 fai('indagine',"","","",parti=[
  dict(x="",meta="",fatto="Duna versa più di quanto guadagna, ed è quella che rende di più. Adesso cerca il perché nella sua scheda.",titolo="Quanta parte del guadagno versa?",conto=[
   scrivi("Duna ha guadagnato 40 milioni e ne versa 44. Quale percentuale è?",110,"%",r=["Duna","110%"],ok="Più di 100: versa più di quello che guadagna.\n#Duna|44 ÷ 40|110%",no="Dividi quello che versa per quello che guadagna."),
   scrivi("Golfo ha guadagnato 30 milioni e ne versa 18. Quale percentuale è?",60,"%",r=["Golfo","60%"],ok="#Golfo|18 ÷ 30|60%",no="Dividi 18 per 30."),
   scrivi("Faggio ha guadagnato 50 milioni e ne versa 20. Quale percentuale è?",40,"%",r=["Faggio","40%"],ok="#Faggio|20 ÷ 50|40%",no="Dividi 20 per 50."),
   passo("Se l'anno prossimo guadagnano tutte e tre il 20% in meno, chi non ha abbastanza guadagno per versare gli stessi soldi?",[("Solo Duna",1),("Duna e Golfo","Golfo ha ancora margine.\n#guadagna|30 − 30 × 20%|24\n#versa||18"),("Tutte e tre","Un 20% in meno non basta a fermare Faggio.\n#guadagna|50 − 50 × 20%|40\n#versa||20")],r=["La più a rischio","Duna",'tot'],ok="Non le basta neanche il guadagno di oggi.\n#guadagna|40 − 40 × 20%|32\n#dovrebbe versare||44")]),
  dict(x="",meta="",fatto="Troppo versato, pochi incassi, un prestito da ridare. Nessuna delle tre righe è l'8%: quello dice solo che il prezzo è basso.",
   indizi=dict(titolo="Duna, la scheda",righe=[
    ["Versa 44 milioni","ne guadagna 40",1,"I 4 milioni che mancano li prende dai soldi messi da parte. Non può farlo per sempre."],
    ["Il dividendo rende","8%",0,"Dice quanto è alto il dividendo rispetto al prezzo. Non dice se l'azienda potrà versarlo ancora."],
    ["I clienti pagano tardi","incassati 25",1,"Il dividendo si paga con i soldi in cassa, non con le fatture da incassare. Qui ne sono entrati solo 25 milioni."],
    ["Persone che ci lavorano","900",0,"Quante sono non dice, da solo, se i soldi bastano."],
    ["A giugno ridà alla banca","60 milioni",1,"La banca viene prima dei soci. Quei soldi non possono diventare dividendi."],
    ["Versa un dividendo","da 12 anni",0,"Racconta il passato. Nessuna legge la obbliga a farlo anche quest'anno."]]))]),
 domanda("Due aziende, Abete e Betulla. Le azioni costano 10 € l'una. Abete versa 0,90 € l'anno per azione, e ne guadagna 0,75. Betulla versa 0,40 €, e ne guadagna 0,80. Vuoi un dividendo che possa durare. Su questi numeri, quale parte meglio?",
  [("Betulla: versa metà di quello che guadagna",1),("Abete: rende il 9%","-"),("Uguale: costano tutte e due 10 €","-")],"-","-"),
 nome("Rendimento da dividendo","-",
  [("Nordciclo, oggi",r"\A{7{,}1\%}=\dfrac{\B{0{,}30}}{\C{4{,}20}}"),("la quota distribuita",r"\D{71\%}=\dfrac{\B{15}}{\E{21}}"),("con le lettere",r"\A{r}=\dfrac{\B{d}}{\C{P}}\qquad \D{q}=\dfrac{\B{D}}{\E{U}}")],
  [("r","il rendimento da dividendo"),("d","il dividendo di un anno, per azione"),("P","il prezzo dell'azione"),("q","la quota distribuita: che parte dell'utile va ai soci"),("D","tutti i dividendi dell'anno"),("U","l'utile dell'anno: quello che resta dopo tutti i costi")],ritorno="Nordciclo rende il 7,1%, e per versare quei soldi usa il 71% dell'utile. Il primo numero dipende dal prezzo, il secondo da quanto può durare.",
  esame=[("rendimento da dividendo","dividend yield"),("quota distribuita","payout ratio"),("copertura del dividendo","dividend cover, coverage ratio"),("taglio del dividendo","dividend cut")]),
 piana=d3("Un'azione costa 40 € e versa 2,40 € l'anno ai soci: rende il 6%. Poi il prezzo scende a 24 €, e il dividendo resta 2,40. Quanto rende adesso, sul prezzo nuovo?",[("Il 10%",1),("Il 6%","-"),("Il 3,6%","-")],"-","-"),
 tosta=d3("Per un anno tieni 100 azioni di Lampo e 100 di Menta. Le hai pagate tutte 50 €. Lampo versa 4 € per azione, e scende a 44 €. Menta versa 1 €, e sale a 52 €. Prima delle tasse, quale ti ha fatto guadagnare di più?",
  [("Menta: +300 €, contro −200",1),("Lampo: +400 €, contro +100","-"),("Menta: +200 €, contro −600","-")],"-","-"),
 fondo=[perche("Da dove viene il 7,1%?",["\\(d\\) è il dividendo di un'azione, \\(u\\) è l'utile di un'azione, \\(P\\) il prezzo","\\(P/u\\) è il **P/E**: quante volte la gente paga l'utile di un anno","\\(d/u\\) è la quota distribuita"],
   [(r"r=\dfrac{d}{P}","il rendimento, come lo leggi nelle app"),
    (r"r=\dfrac{d}{u}\times\dfrac{u}{P}","dividi e moltiplichi per l'utile: non cambia niente"),
    (r"r=\dfrac{d/u}{P/u}","la quota distribuita, divisa per il P/E"),
    (r"r\ \text{sale se}\ d/u\ \text{sale o}\ P/u\ \text{scende}","è alto perché l'azienda versa tanto, o perché la gente la paga poco")],
   "Mettiamo un'azienda che versa il 60% dell'utile, e costa 15 volte l'utile.\n#rende|60% ÷ 15|4%\nPoi la gente si spaventa, e la paga 10 volte.\n#rende|60% ÷ 10|6%\nL'azienda non ha cambiato niente.",
   "L'utile è quello dell'anno passato. Se quest'anno scende, la quota vera è più alta di quella che leggi."),
  quandono("Quando 100% non basta per spaventarsi","La quota distribuita è un segnale, non un verdetto. Guarda sempre il perché.",
   [("Un anno storto","L'utile cala per una spesa che non si ripete, e l'azienda ha soldi da parte. Può versare per un anno più di quanto guadagna."),
    ("Chi affitta palazzi","Spesso, nei conti, toglie ogni anno una parte del valore dei muri. Ma quei soldi non escono, e la cassa può essere più grande dell'utile."),
    ("Un dividendo gonfiato","Se quest'anno ne ha versato uno straordinario, il rendimento che leggi conta soldi che non torneranno."),
    ("Un rendimento basso","Non è una promessa di sicurezza. Anche chi versa poco può tagliare, o costare troppo.")],
   "Le aziende di solito odiano tagliare il dividendo, perché chi investe lo legge come una brutta notizia. Per questo qualcuna aspetta troppo, e lo paga con i debiti."),
  spiega(("Che cosa copre un dividendo?",["l'utile dell'anno","prima ancora, i soldi entrati davvero in cassa"]),
   ("Perché guardare la cassa?",["l'utile conta anche le fatture non ancora incassate","macchine e prestiti si pagano prima dei soci"]),
   ("Quando un dividendo è solido?",["l'utile e la cassa bastano, con margine","è bastato anche negli anni cattivi"]),
   ("Un'azienda ha incassato dal suo lavoro 90 milioni. Ne spende 50 per macchine nuove, e vuole versarne 32 ai soci. Quante volte i soldi rimasti coprono il dividendo?",r"\dfrac{90-50}{32}","1,25 volte",
    "Prima togli le macchine, poi dividi.\n#restano|90 − 50|40\n#coprono|40 ÷ 32|1,25\nPer ogni euro versato ce n'è 1,25: basta, ma con poco margine."))],
 adesso="Rende tanto? Guardo se è sceso il prezzo, e se l'utile basta.",scena=[['telefono','rende il 7,1%'],['bici','Nordciclo',1]],serve="Az1.7.1",
 vero="Cerca «dividend yield» sulla pagina di tre azioni italiane. Prendi la più alta. Guarda il grafico degli ultimi due anni: il prezzo è salito o sceso? Poi cerca quanta parte dell'utile versa.",
 fonti=[STLA1,STLA4,STLA2,STLA3])

# ------------------------------------------------------------------ 3. il riacquisto
ck(40/20,2); ck(40*.05,2); ck((20-2)/(10-2),2.25); ck(20/8,2.5); ck(18/10,1.8); ck((8-2)/8,.75); ck(8/10,.8)
ck(9/12,.75); ck(231/19.25,12); ck(15/19.25,.78,.001); ck(191/19.25,9.92,.003); ck(200/20,10)
ck((10000-2600)/800,9.25); ck((10000-1600)/800,10.5); ck(300+50+0,350); ck((60-9)/9,5.67,.004); ck(50-40/8,45); ck(28.5/9,3.17,.004)
consegna('Az1-7-3',"Rispondi alle tre offerte, e finisci con almeno 350 € in più","Hai 100 azioni di un'azienda che costruisce barche. Ne esistono 1.000. Hai fatto i conti: ognuna vale 10 €, tutte insieme 10.000. Per tre anni il direttore ne vuole ricomprare 200 e cancellarle, e tu parti ogni volta da qui. I soldi escono dalla cassa.")
L('Az1',7,3,
 scommetti("Mettiamo che Velonda, un'azienda inventata, abbia 9 milioni da dare ai suoi soci. Non li divide. Li usa per comprare in Borsa le proprie azioni, al prezzo giusto di 12 €, e le cancella. Nora ne ha 250 e non le vende.","Che cosa cambia per Nora?",["Niente: i soldi vanno a chi vende","Ha una fetta più grande dell'azienda","Riceve anche lei la sua parte in soldi"],1,
  "Ha sempre 250 azioni, ma in giro ce ne sono meno. La sua parte dell'azienda è cresciuta, senza che lei facesse niente."),
 guarda(fig('quadro',f=[["Prima: la tua è 1 su 10",fig('griglia',n=10,col=5,gruppi=[[1,'g'],[9,'a']],lab="Dieci parti uguali, una è la tua")],["Dopo: 1 su 8",fig('griglia',n=10,col=5,gruppi=[[1,'g'],[7,'a'],[2,'n']],lab="Restano otto parti, due sono cancellate")]],leg=[['g',"la tua parte: 1.000 €"],['a',"le altre parti"],['n',"ricomprate e cancellate"]]),None,None),
 fai('trattativa',"","","",
  tratta=dict(chi="Il direttore",metro=dict(nome="Quanto ci guadagni",da=0,u="e0"),ok="m>=349",no="Non hai scelto ogni volta la strada migliore. Confronta il prezzo offerto con i 10 € che vale un'azione: se ti offrono di più, vendi. Se offrono di meno, vendano gli altri.",giri=[
   dict(dice="Primo anno. Ricompro 200 azioni a 13 € l'una. Vendi le tue 100 o resti socio?",opz=[
     ["Vendo: 13 € per una cosa che ne vale 10.",300,"Tre euro in più per ognuna: 100 × 3 = 300 €. Li hanno pagati quelli che restano."],
     ["Resto: così la mia fetta cresce.",-75,"Cresce, ma l'azienda ha speso troppo: 200 × 13 = 2.600 €. Restano 800 azioni: (10.000 − 2.600) ÷ 800 = 9,25 €. Ogni tua azione ha perso 0,75 €."],
     ["Ne vendo metà e metà le tengo.",112.5,"Sulle 50 vendute hai preso 50 × 3 = 150 € in più. Le altre valgono 9,25 €: hai perso 50 × 0,75 = 37,50 €."]]),
   dict(dice="Secondo anno. Ci riprovo: 200 azioni, ma adesso in Borsa costano 8 €. Vendi o resti?",opz=[
     ["Vendo: l'anno scorso è andata bene.",-200,"L'anno scorso prendevi più del valore. Adesso dai per 8 € una cosa che ne vale 10: perdi 100 × 2 = 200 €."],
     ["Resto: a 8 € sta facendo un affare lui, e anche io.",50,"L'azienda ha speso poco: 200 × 8 = 1.600 €. Restano 800 azioni: (10.000 − 1.600) ÷ 800 = 10,50 €. Mezzo euro in più per ogni azione che hai tenuto."],
     ["Ne vendo metà, per prudenza.",-75,"Sulle 50 vendute perdi 50 × 2 = 100 €. Le 50 tenute valgono 10,50 €: guadagni 50 × 0,50 = 25 €."]]),
   dict(dice="Terzo anno. Ricompro a 10 €. Con meno azioni in giro, ognuna varrà 12: te ne vendo altre 100 a 12 €?",opz=[
     ["No, grazie. Meno azioni, ma anche meno soldi in cassa.",0,"È vero: ho speso 200 × 10 = 2.000 €, e (10.000 − 2.000) ÷ 800 = 10 €. Al prezzo giusto il valore di un'azione non si muove."],
     ["Sì: meno azioni, quindi valgono di più.",-200,"Valgono ancora 10 €, perché dalla cassa sono usciti 2.000 €. Hai pagato 2 € di troppo, cento volte."],
     ["Vendo le mie a 9 €, prima che scendano.",-100,"Non scendono: valgono 10 €. Ne hai lasciato uno per ogni azione."]])])),
 domanda("Un'azienda vale davvero 60 milioni, soldi in cassa compresi. Le azioni sono 10 milioni: 6 € l'una. In Borsa però costano 9 €. A quel prezzo l'azienda ne ricompra un milione, e le cancella. Tu non vendi. Quanto vale adesso ogni tua azione?",
  [("Circa 5,67 €",1),("Circa 6,67 €","-"),("9 €","-")],"-","-"),
 nome("Riacquisto di azioni","-",
  [("Velonda, a 12 €",r"\A{12}=\dfrac{\B{240}-\C{9}}{\D{20}-\C{9}/\E{12}}"),("se valesse 200",r"\A{9{,}92}\approx\dfrac{\B{200}-\C{9}}{\D{20}-\C{9}/\E{12}}"),("con le lettere",r"\A{v'}=\dfrac{\B{V}-\C{S}}{\D{N}-\C{S}/\E{p}}")],
  [("v'","quanto vale un'azione dopo"),("V","quanto vale l'azienda prima, in milioni"),("S","i soldi spesi per ricomprare, in milioni"),("N","quante azioni ci sono prima, in milioni"),("p","il prezzo a cui l'azienda ricompra")],conto="Ogni azione vale",
  esame=[("riacquisto di azioni","share buyback, share repurchase"),("azioni proprie, comprate dall'azienda stessa","treasury shares"),("utile per azione","earnings per share, EPS")],
  regole=dict(anno=2026,x=["In Italia l'azienda ha bisogno del sì dell'assemblea, la riunione dei soci. Il voto fissa quante azioni al massimo, per quanto tempo e tra quale prezzo minimo e massimo. L'autorizzazione dura al massimo 18 mesi.",
    "Può usare solo utili che potrebbe dividere e riserve disponibili, cioè soldi che non deve tenere da parte per legge.",
    "È un permesso, non un obbligo. L'azienda può ricomprarne meno, o nessuna."],fonti=[PROPRIE])),
 piana=d3("Un'azienda ha 50 milioni di azioni. Spende 40 milioni di euro per ricomprarne un po' a 8 € l'una, e le cancella. Quante azioni restano?",[("45 milioni",1),("10 milioni","-"),("42 milioni","-")],"-","-"),
 tosta=d3("Un'azienda guadagna 20 milioni l'anno, con 10 milioni di azioni. La banca le presta 40 milioni al 5% l'anno. Li usa tutti per ricomprare azioni, a 20 € l'una, e le cancella. Senza contare le tasse, quanto guadagno tocca adesso a ogni azione?",
  [("2,25 €",1),("2,50 €","-"),("1,80 €","-")],"-","-"),
 fondo=[perche("Quando chi resta non guadagna e non perde?",["l'azienda vale \\(V\\), e ha \\(N\\) azioni: ognuna vale \\(v=V/N\\)","spende \\(S\\) per ricomprare al prezzo \\(p\\), e cancella quelle azioni","non ci sono tasse né commissioni"],
   [(r"n=\dfrac{S}{p}","quante azioni spariscono"),
    (r"v'=\dfrac{V-S}{N-S/p}","meno soldi in cassa, meno azioni"),
    (r"p=v\ \Rightarrow\ v'=\dfrac{Nv-S}{N-S/v}=v","al prezzo giusto sopra e sotto scendono della stessa parte"),
    (r"p>v\ \Rightarrow\ v'<v","se paga più del valore, chi resta ci perde. Se paga meno, ci guadagna")],
   "Mettiamo un'azienda che vale 500 €, con 100 azioni da 5 €. Mettiamo che spenda 100 €, e prova con 5, 10 e 4 € ad azione.\n#a 5 €|(500 − 100) ÷ (100 − 20)|5 €\n#a 10 €, circa|(500 − 100) ÷ (100 − 10)|4,44 €\n#a 4 €, circa|(500 − 100) ÷ (100 − 25)|5,33 €",
   "Il valore vero non lo conosce nessuno con precisione: è una stima. Per questo due soci onesti possono giudicare lo stesso riacquisto in modo opposto."),
  quandono("Quando il riacquisto non ti dà niente","La notizia è la stessa, «l'azienda ricompra». Cambia che cosa fa dopo, e con quali soldi.",
   [("Le azioni vanno ai dirigenti","L'azienda le ricompra e poi le dà a chi la guida, come premio. In giro ne restano quante prima, e la tua fetta non cresce."),
    ("I soldi sono presi in prestito","Restano meno azioni, e più debiti. Se le vendite scendono, gli interessi si pagano lo stesso."),
    ("Ricompra quando tutto va bene","Negli anni buoni la cassa è piena, e le azioni sono care. È il momento in cui è più facile pagare troppo."),
    ("Il premio dipende dall'utile per azione","Se il direttore prende di più quando quel numero sale, il riacquisto lo alza anche a utile fermo.")],
   "Un vantaggio c'è: il riacquisto si può fermare senza spaventare nessuno. Un dividendo tagliato, invece, è una brutta notizia."),
  spiega(("Che differenza c'è con il dividendo?",["il dividendo arriva a tutti i soci, in soldi","con il riacquisto i soldi vanno a chi vende, e chi resta ha una fetta più grande"]),
   ("Perché può far pagare meno tasse?",["il dividendo è tassato subito, per intero","chi non vende non paga niente finché non vende, e poi solo sul guadagno"]),
   ("Quando conviene a chi resta?",["quando il prezzo pagato è più basso del valore","e quando l'azienda non aveva un uso migliore per quei soldi"]),
   ("Un'azienda guadagna 24 milioni e ha 12 milioni di azioni: 2 € per azione. Ne ricompra 2 milioni e l'utile non cambia. Quanto diventa l'utile per azione?",r"\dfrac{24}{12-2}","2,40 €",
    "#azioni rimaste, in milioni|12 − 2|10\n#per azione|24 ÷ 10|2,40 €\nIl 20% in più per azione, e l'azienda vende le stesse cose di prima."))],
 adesso="Se resto socio, guardo che l'azienda non paghi troppo le sue azioni.",scena=[['offerte','ricompra'],['torta','meno fette',1]],serve="Az1.7.1",
 vero="Cerca il nome di una grande azienda italiana con «acquisto di azioni proprie». Trova quante ne può comprare, entro quando e a quale prezzo massimo. Poi cerca se le cancella o se le dà ai dipendenti.",
 fonti=[PROPRIE,SPX])

# ------------------------------------------------------------------ 4. la lettera
ck((5*12+9)/6,11.5); ck((240+36)/24,11.5); ck((11.5-9)/5,.5); ck(300*11.5-450,3000); ck(250*11.5+125,3000); ck(300*8,2400); ck(3000+450-2400,1050)
ck((3*8+4)/4,7); ck(400*7-400,2400); ck(300*7+300,2400); ck((4*20+10)/5,18); ck((2*9+6)/3,8); ck((4*10+6)/5,9.2); ck(140*9.2-120+32,1200)
consegna('Az1-7-4',"Calcola le tre strade di Teo, poi scegli la sua")
consegna(('Az1-7-4',0),"Riempi il conto: quanto vale un'azione dopo, e che cosa perde chi non fa niente","Teo ha 300 azioni da 8 €, di un'azienda che fa sedie. L'azienda ne crea di nuove. Ogni socio ne può comprare una ogni tre che ha, a 4 €. Può anche vendere quel diritto.")
consegna(('Az1-7-4',1),"Scegli la strada che non fa perdere soldi a Teo e gli lascia i 400 €","Per comprare tutte le azioni nuove servono 400 €. Teo li ha, ma tra un mese deve pagarci il dentista. Prima di commissioni e tasse.")
L('Az1',7,4,
 stima("Mettiamo che Velonda, azienda inventata, crei azioni nuove. Ogni socio ne può comprare una ogni cinque che ha, a 9 €. Oggi in Borsa costano 12. Nora ne ha 250. Mette la lettera in un cassetto e se la dimentica.","Quanti euro perde?",0,300,5,125,20,"€",
  "Perde 125 €: mezzo euro per ogni azione. Le azioni nuove costano meno, e abbassano il valore di quelle che aveva già.",esito="Perde"),
 guarda(fig('tabella',righe=[["","Conto","Vale"],["5 vecchie","5 × 12","60 €"],["1 nuova","1 × 9","9 €"],["le sei","60 + 9","69 €"],["una sola","69 ÷ 6","11,50 €"],["compra","3.450 − 450","3.000 €"],["vende","2.875 + 125","3.000 €"],["ignora","2.875 + 0","2.875 €"]]),None,None),
 fai('scelta',"","","",parti=[
  dict(x="",meta="",fatto="Comprare e vendere il diritto lasciano a Teo gli stessi 2.400 €. Lasciarlo scadere costa 300 €.",titolo="Teo, 300 azioni da 8 €",conto=[
   scrivi("Metti insieme 3 azioni vecchie da 8 € e una nuova da 4. Quanto vale ognuna, dopo?",7,"€",r=["Un'azione, dopo","7 €"],ok="#le tre vecchie|3 × 8|24 €\n#con la nuova|24 + 4|28 €\n#ognuna|28 ÷ 4|7 €",no="Somma tre volte 8 e una volta 4. Poi dividi per quante sono."),
   passo("Quanto vale il diritto attaccato a ogni azione vecchia?",[("1 €: quello che l'azione ha perso",1),("4 €: lo sconto intero","Lo sconto è su un'azione nuova, e per comprarla servono tre diritti. Poi la nuova vale 7 €, non 8.\n#un diritto|(7 − 4) ÷ 3|1 €"),("Niente: è solo una lettera","Con tre diritti compri a 4 € una cosa che ne vale 7. Qualcuno è disposto a pagarli.")],r=["Un diritto","1 €"],ok="#per differenza|8 − 7|1 €"),
   scrivi("Teo compra le 100 azioni nuove, a 4 €. Tolti i soldi che ci mette, quanto gli resta?",2400,"€",r=["Se compra","2.400 €"],ok="#ha 400 azioni|400 × 7|2.800 €\n#ne ha spesi|100 × 4|400 €\n#gli resta|2.800 − 400|2.400 €",no="Dopo ha 400 azioni da 7 €. Togli i 400 € che ha pagato."),
   scrivi("Teo vende i 300 diritti a 1 €. Quanto ha, tra azioni e soldi?",2400,"€",r=["Se vende i diritti","2.400 €"],ok="#le azioni|300 × 7|2.100 €\n#i diritti|300 × 1|300 €\n#+in tutto|2.100 + 300|2.400 €",no="Le azioni restano 300, ma valgono 7 €. Poi aggiungi i diritti."),
   scrivi("Teo non fa niente. Quanto ha?",2100,"€",r=["Se ignora","2.100 €",'tot'],ok="#le azioni|300 × 7|2.100 €\n#ha perso|2.400 − 2.100|300 €",no="Ha solo le sue 300 azioni, e adesso valgono 7 €.")]),
  dict(x="",meta="",fatto="Vendere il diritto non gli fa perdere niente, e gli lascia i soldi per il dentista.",scelte=dict(opz=[
    ["Comprare le azioni nuove","mette 400 €, ha 400 azioni","Il conto torna, ma i 400 € del dentista adesso sono in azioni. Se tra un mese il prezzo è sceso, vende in perdita.",0],
    ["Vendere i 300 diritti","incassa 300 €, tiene 300 azioni","Ha azioni per 2.100 € e 300 € in più sul conto. I 400 € del dentista non li ha toccati.",1],
    ["Lasciar scadere tutto","non fa niente","Gli restano 2.100 €. Ne ha buttati 300, solo per non aver risposto.",0]],
   difendi=d3("Un amico dice a Teo: «Vendi i diritti? Così la tua fetta dell'azienda diventa più piccola». È vero?",[("Sì, ma per quella fetta è stato pagato",1),("No: ha sempre 300 azioni","Le sue sono 300, ma in giro ce ne sono di più: 4 dove prima ce n'erano 3."),("Sì, e quindi ha perso soldi","La parte è più piccola, ma di un'azienda che ha più soldi. E ha incassato i diritti.\n#in tutto|2.100 + 300|2.400 €")],"Meno fetta, più soldi: chi ha comprato i diritti ha pagato a Teo proprio quella differenza.","Quante azioni ci sono in giro, prima e dopo? E i 300 € da dove vengono?")))]),
 domanda("Hai 80 azioni da 20 €. L'azienda ne crea di nuove: ogni socio ne può comprare una ogni quattro, a 10 €. Dopo, ogni azione vale 18 €. Tu non compri niente, e non vendi il tuo diritto. Quanto hai perso?",
  [("160 €",1),("Niente: ho sempre 80 azioni","-"),("800 €","-")],"-","-"),
 nome("Diritto di opzione","-",
  [("il prezzo dopo",r"\A{11{,}50}=\dfrac{\B{5}\times\C{12}+\D{9}}{\B{5}+1}"),("il diritto",r"\E{0{,}50}=\C{12}-\A{11{,}50}"),("con le lettere",r"\A{T}=\dfrac{\B{n}\,\C{P}+\D{s}}{\B{n}+1}\qquad \E{D}=\C{P}-\A{T}")],
  [("T","il prezzo teorico dopo, cioè quello che esce dal conto"),("n","quante azioni vecchie servono per averne una nuova"),("P","il prezzo prima"),("s","il prezzo dell'azione nuova"),("D","quanto vale il diritto di un'azione vecchia")],ritorno="Per Nora sono 250 diritti da 0,50 €: 125 €. O li usa, o li vende, o li perde.",
  esame=[("aumento di capitale con diritto di opzione","rights issue, rights offering"),("prezzo teorico dopo lo stacco del diritto","theoretical ex-rights price, TERP"),("diritto di opzione dei soci","subscription right, pre-emptive right"),("frazionamento, raggruppamento","stock split, reverse split")],
  regole=dict(anno=2026,x=["La legge italiana offre le azioni nuove prima ai soci, in proporzione a quelle che hanno. Ci sono eccezioni, per esempio quando si pagano con un'altra azienda invece che con soldi.",
    "I diritti che nessuno ha usato, nelle aziende in Borsa, l'azienda li offre sul mercato. L'incasso va all'azienda, non a chi li ha dimenticati.",
    "I diritti si smettono di scambiare prima della scadenza. Con Unipol, nell'ottobre 2026, si potevano usare fino al 26, ma vendere in Borsa solo fino al 20."],fonti=[OPZIONE,UNIPOL,UNIPOL2])),
 piana=d3("Un'azione costa 9 €. L'azienda ne crea di nuove: una ogni due vecchie, a 6 €. Metti insieme le tre azioni. Quanto vale ognuna, dopo?",[("8 €",1),("7,50 €","-"),("9 €","-")],"-","-"),
 tosta=d3("Hai 120 azioni da 10 €, cioè 1.200 €. Con 4 diritti ne compri una nuova a 6 €. Dopo, un'azione vale 9,20 € e un diritto 0,80. Hai solo 120 €: compri 20 azioni nuove, e vendi i diritti che ti avanzano. Contando i 120 € spesi, com'è finita?",
  [("Come prima: 1.200 €",1),("Ho perso 32 €","-"),("Ho guadagnato 88 €","-")],"-","-"),
 fondo=[perche("Perché usare il diritto o venderlo è uguale?",["servono \\(n\\) azioni vecchie per una nuova, che costa \\(s\\)","il prezzo prima è \\(P\\), e \\(s\\) è più basso di \\(P\\)","non ci sono tasse né commissioni, e il prezzo segue il conto"],
   [(r"T=\dfrac{nP+s}{n+1}","il valore di tutte, diviso quante sono"),
    (r"D=P-T=\dfrac{P-s}{n+1}","quello che perde ogni azione vecchia: è il valore del diritto"),
    (r"n\,(T+D)=n\,P","se vendi: azioni più diritti fanno quanto avevi"),
    (r"(n+1)\,T-s=n\,P","se compri: una in più, meno quello che hai speso. È lo stesso numero")],
   "Mettiamo 9 azioni da 30 €, e una nuova a 15 €.\n#prima|9 × 30|270 €\n#dopo, ognuna|(270 + 15) ÷ 10|28,50 €\n#il diritto|30 − 28,50|1,50 €\n#se vendi i diritti|9 × 28,50 + 9 × 1,50|270 €\n#se compri|10 × 28,50 − 15|270 €",
   "Il prezzo vero può andare altrove. Se la gente pensa che quei soldi saranno spesi male, scende sotto il prezzo teorico. Se pensa il contrario, sale."),
  quandono("Quando cambia solo il numero di azioni","A volte la lettera dice che avrai più azioni, o meno, e non ti chiede soldi. Conta sempre quanto hai in tutto.",
   [("Frazionamento","Ogni azione diventa due, o dieci. È come avere due banconote da 10 al posto di una da 20. Serve a rendere il prezzo più comodo."),
    ("Raggruppamento","Dieci azioni diventano una. Il prezzo si moltiplica per dieci, e tu ne hai dieci volte meno. Spesso lo fa chi è sceso a pochi centesimi."),
    ("Azioni gratis","L'azienda te ne dà una ogni dieci senza chiedere niente. Nella cassa non è entrato un euro: le parti sono di più, e ognuna vale meno."),
    ("Il P/E non si muove","Se le azioni raddoppiano, si dimezzano il prezzo e anche l'utile di ognuna. Il rapporto resta uguale. I grafici di solito vengono corretti, per non mostrare un crollo finto.")],
   "Se ti restano pezzi di azione, la banca di solito te li paga in soldi. Controlla l'avviso."),
  spiega(("Che cosa puoi fare di un diritto?",["usarlo, e comprare le azioni nuove","venderlo, tutto o in parte","lasciarlo scadere: è l'unica strada che ti costa"]),
   ("Perché l'azienda fa uno sconto?",["senza sconto nessuno avrebbe fretta di comprare","il diritto serve a non farlo pagare ai soci"]),
   ("Quando non mettere altri soldi?",["quando ti servono per altro, o dovresti chiederli in prestito","quando l'azienda li usa solo per coprire perdite, e oggi non la compreresti"]),
   ("Hai 20 azioni da 90 €. L'azienda le divide: tre al posto di ognuna. Quanto dovrebbe costare ognuna, e quanto hai in tutto?",r"60\times\dfrac{90}{3}","1.800 €",
    "#azioni|20 × 3|60\n#ognuna|90 ÷ 3|30 €\n#in tutto|60 × 30|1.800 €\nSono gli stessi 1.800 € di prima: 20 × 90."))],
 adesso="Quel diritto vale soldi: o lo uso, o lo vendo, prima che scada.",scena=[['raccomandata','da Velonda'],['sveglia','sta scadendo',1]],serve="Az1.7.1",
 vero="Cerca «aumento di capitale in opzione» nelle notizie di Borsa. Trova tre dati: quante azioni nuove ogni quante vecchie, a quale prezzo, e fino a quando si scambiano i diritti. Poi rifai il conto del prezzo dopo.",
 fonti=[OPZIONE,UNIPOL,UNIPOL2])

# ------------------------------------------------------------------ 5. il voto
ck(12/20,.6); ck(8*9,72); ck(12*9,108); ck(108/7,15.43,.002); ck(108/6,18); ck(72/9,8); ck(3*.4,1.2)
ck(30*5,150); ck(350/5,70); ck(40*5/2,100); ck(300/4,75); ck(26*3,78); ck(74*3/3,74); ck(1000*2/8,250)
consegna('Az1-7-5',"Conquista almeno 4 posti in tutto, votando quattro volte con regole diverse","Un'azienda che fa tende ha 100 azioni, e un consiglio di 5 persone. Tu hai 30 azioni. Gli altri 70 votano sempre insieme, contro di te, e dividono i voti nel modo migliore per loro.")
L('Az1',7,5,
 stima("Velonda è un'azienda inventata. La famiglia Rinaldi ha il 60% delle azioni, tutti gli altri soci insieme il 40%. Devono scegliere 9 consiglieri, le persone che controllano chi dirige. Si vota un posto alla volta: ogni azione è un voto, e vince il più votato.","Quanti dei 9 posti vincono gli altri soci?",0,9,1,0,0,"posti",
  "Nessuno. A ogni voto è 60 contro 40, nove volte di fila. Con un'altra regola, le stesse azioni ne vincono almeno 3.",esito="Ne vincono"),
 guarda(barre([["Un posto alla volta",[[9,'l','9']],"0 agli altri"],["Voti concentrati",[[3,'m','3'],[6,'l','6']],"3 agli altri"],["Per liste, in Italia",[[1,'m','1'],[8,'l','8']],"almeno 1"]],max=9,leg=[['m',"gli altri soci, 40%"],['l',"i Rinaldi, 60%"]]),None,None),
 fai('simula',"","","",simula=dict(stato=dict(k=0),mostra=[["Posti vinti finora","k","n0"]],fig=dict(v="k",u="n0",min=0,max=6),cade=["k<0","Hai perso tutto."],ok="k>3.5",
   no="Troppo pochi. Quando puoi concentrare i voti, mettili su pochi nomi: tanti quanti ne puoi far passare. E se un altro socio la pensa come te, unite i voti.",turni=[
   dict(t="Voto 1: un posto alla volta",b="1°",x="Ogni posto si vota da solo, un voto per azione. Che cosa fai con le tue 30?",opz=[
     ["Le do tutte e cinque le volte allo stesso nome",dict(k="k"),"È 30 contro 70, cinque volte. 0 posti."],
     ["Cambio nome a ogni posto",dict(k="k"),"Il nome non conta: è sempre 30 contro 70. 0 posti."]]),
   dict(t="Voto 2: puoi concentrare",b="2°",x="Adesso ogni azione ha 5 voti, uno per posto, e puoi darli a chi vuoi. Tu ne hai 30 × 5 = 150, gli altri 70 × 5 = 350. Vincono i 5 nomi più votati. Come li usi?",opz=[
     ["30 voti a ognuno di cinque nomi",dict(k="k"),"Gli altri danno 70 voti a ognuno dei loro cinque: 350 ÷ 5. Con 30 non ne passa nessuno."],
     ["50 voti a ognuno di tre nomi",dict(k="k"),"Ancora poco: i loro cinque ne hanno 70 a testa. 0 posti."],
     ["Tutti i 150 su un nome solo",dict(k="k+1"),"Per batterlo servono cinque nomi sopra 150, e gli altri hanno 350 voti in tutto. Un posto è tuo."]]),
   dict(t="Voto 3: arriva un alleato",b="3°",x="Stessa regola. Un socio con 10 azioni la pensa come te. Insieme avete 40 × 5 = 200 voti, gli altri 60 × 5 = 300. Che cosa fai?",opz=[
     ["Da solo, i miei 150 su un nome",dict(k="k+1"),"Un posto, come prima. I voti dell'altro socio vanno persi."],
     ["Con lui, 100 voti a ognuno di due nomi",dict(k="k+2"),"Per togliervene uno gli altri devono far passare quattro nomi: 300 ÷ 4 = 75 voti a testa. Voi ne avete 100. Due posti."],
     ["Con lui, 40 voti a ognuno di cinque nomi",dict(k="k"),"Gli altri ne danno 300 ÷ 5 = 60 a testa. Voti sparsi, 0 posti."]]),
   dict(t="Voto 4: le liste",b="4°",x="L'azienda va in Borsa in Italia, e sceglie il voto per liste di nomi. Almeno un posto va alla lista di minoranza più votata. Che cosa fai?",opz=[
     ["Presento una lista con l'altro socio",dict(k="k+1"),"Vince la lista dei 60. Ma la vostra è la seconda, e un posto è suo."],
     ["Niente: tanto comandano loro",dict(k="k"),"Il posto della minoranza c'era, ma nessuno ha presentato una lista per prenderlo. 0 posti."]])])),
 domanda("Un'azienda ha 100 azioni e sceglie 3 consiglieri. Ogni azione ha 3 voti, e ognuno può darli tutti a un nome solo. Vincono i 3 più votati. Tu hai 26 azioni, gli altri 74 votano contro di te. Se giochi bene, quanti posti sono tuoi di sicuro?",
  [("Uno",1),("Nessuno: ho meno di metà","-"),("Tre: ho 78 voti","-")],"-","-"),
 nome("Voto cumulativo","-",
  [("i voti degli altri soci, in milioni",r"\A{72}=\B{8}\times\C{9}"),("su 3 candidati",r"\D{24}=\dfrac{\A{72}}{3}\;>\;\dfrac{108}{7}\approx 15{,}43"),("quante azioni servono, con le lettere",r"\B{m}>\dfrac{\E{k}}{\C{n}+1}\,S")],
  [("m","le azioni che servono"),("k","quanti posti vuoi"),("n","quanti posti si votano"),("S","tutte le azioni")],ritorno="Per 3 posti su 9 serve più di 3 ÷ 10, il 30%. Per 4 più del 40%: con il 40% esatto si pareggia, e per questo i posti sicuri sono 3.",
  esame=[("voto cumulativo","cumulative voting"),("maggioranza semplice, un posto alla volta","straight voting"),("voto di lista","slate voting"),("delega di voto","proxy")],
  regole=dict(anno=2026,x=["Nelle aziende italiane in Borsa, di regola, i consiglieri si votano per liste. Almeno uno deve venire dalla lista di minoranza più votata, che non abbia legami con chi ha vinto.",
    "Lo dice l'articolo 147-ter del testo unico della finanza. Lo statuto, cioè le regole scritte dell'azienda, può dare alla minoranza più posti.",
    "Una lista la può presentare solo chi ha abbastanza azioni. Quante, lo dice l'avviso che convoca l'assemblea.",
    "C'è un'eccezione dal 29 aprile 2026. Chi entra in Borsa può scrivere nello statuto un'altra regola, per esempio il voto cumulativo."],fonti=[LISTE,NUOVE,NUOVE2])),
 piana=d3("Un'azienda sceglie 6 consiglieri con il voto cumulativo: ogni azione ha un voto per ogni posto. Hai 70 azioni. Quanti voti puoi dare, al massimo, a una persona sola?",[("420",1),("70","-"),("Circa 12","-")],"-","-"),
 tosta=d3("Si votano 7 consiglieri, e ognuno può dare tutti i suoi voti a chi vuole. Le azioni sono 1.000. Quante te ne servono, come minimo, per essere sicuro di averne 2?",
  [("251",1),("286","-"),("501","-")],"-","-"),
 fondo=[perche("Quante azioni servono per k posti?",["ci sono \\(S\\) azioni e \\(n\\) posti, e ogni azione ha \\(n\\) voti","tu hai \\(m\\) azioni, e tutti gli altri votano contro di te","dividi i tuoi voti in parti uguali tra \\(k\\) nomi"],
   [(r"\dfrac{n\,m}{k}","i voti che dai a ognuno dei tuoi"),
    (r"\dfrac{n\,(S-m)}{n-k+1}","per toglierti un posto gli altri devono far passare n − k + 1 nomi: ecco i voti per ognuno"),
    (r"\dfrac{m}{k}>\dfrac{S-m}{n-k+1}","ognuno dei tuoi deve averne di più. La n si cancella"),
    (r"m>\dfrac{k}{n+1}\,S","raccogli m: serve più di k parti su n + 1")],
   "Mettiamo 100 azioni e 4 posti: per averne uno serve più di 100 ÷ 5 = 20 azioni. Con 21:\n#i tuoi voti|21 × 4|84\n#gli altri, su quattro nomi|79 × 4 ÷ 4|79\nCon 20 si pareggia.\n#i tuoi voti|20 × 4|80\n#gli altri|80 × 4 ÷ 4|80",
   "Vale se voti bene e tutti gli altri si mettono d'accordo contro di te. Se si dividono, puoi farcela con meno."),
  quandono("Che cosa decide chi","Il voto dei soci non arriva dappertutto. Quasi tutto il resto lo decide il consiglio.",
   [("I soci, in assemblea","Votano i conti dell'anno, il dividendo, i consiglieri, chi controlla i conti e i cambi alle regole dell'azienda."),
    ("Il consiglio","Sceglie chi dirige, approva i progetti grandi e controlla che tutto sia in ordine."),
    ("Gli affari con chi comanda","Di regola, un'azienda in Borsa che compra dalla famiglia che la controlla chiede prima il parere di consiglieri indipendenti. Per gli affari più grandi le serve il loro sì."),
    ("Chi vota per te","Puoi dare la delega: un altro vota al tuo posto, come gli dici tu. Se hai un fondo, le azioni sono sue e vota lui."),
    ("Chi ha venduto ieri","Per votare conta chi aveva le azioni in un giorno preciso, scritto nell'avviso, qualche giorno prima dell'assemblea.")],
   "Un consigliere solo non vince i voti in consiglio. Però vede le carte, fa domande e può raccontare ai soci che cosa non va."),
  spiega(("Che cosa cambia con il voto cumulativo?",["le azioni sono le stesse","puoi spostare tutti i voti su pochi nomi"]),
   ("Perché serve qualcuno della minoranza?",["chi comanda può fare affari con l'azienda a suo vantaggio","una persona dentro vede i documenti prima"]),
   ("Quando il tuo voto pesa davvero?",["quando lo unisci a quello di altri soci","quando la regola non dà tutto al primo"]),
   ("Si votano 4 consiglieri con il voto cumulativo. Che parte delle azioni ti serve superare per averne 3 di sicuro?",r"\dfrac{3}{4+1}","60%",
    "#la soglia|3 ÷ (4 + 1)|60%\nCon più del 60% ne hai 3 su 4. Il quarto lo può vincere un gruppo più piccolo."))],
 adesso="Quanto pesa il mio voto lo decide la regola, non solo le azioni.",scena=[['poltrona','9 posti'],['urna','60 contro 40',1]],serve="Az1.1.2",
 vero="Sul sito di una grande azienda italiana cerca «nomina del consiglio di amministrazione». Trova quante liste c'erano, chi le ha presentate e quanti posti ha preso la seconda.",
 fonti=[LISTE,NUOVE,NUOVE2,CORRELATE])

# ------------------------------------------------------------------ 6. l'offerta
ck(15/12-1,.25); ck(250*15,3750); ck(750*.26,195); ck(250*14.8,3700); ck(18/20,.9); ck(250*11,2750)
ck(9.6/8-1,.2); ck(500*9.6,4800); ck(500*3.6*.26,468); ck(500*9.9,4950); ck(37/40,.925); ck(48/50,.96); ck(46/40-1,.15); ck((9.4-7)/(10-7),.8)
consegna('Az1-7-6',"Leggi il documento, fai i conti e decidi che cosa fare di 500 azioni")
consegna(('Az1-7-6',0),"Tocca le quattro righe che ti servono per decidere","Hai 500 azioni di una fonderia inventata. Le hai pagate 6 €, e prima della notizia in Borsa costavano 8. Un gruppo vuole comprare tutti e 40 i milioni di azioni.")
consegna(('Az1-7-6',1),"Calcola quanto ti resta in tasca, e che cosa succede se non rispondi","Hai 500 azioni pagate 6 €. L'offerta è di 9,60 €, e prima costavano 8. Del guadagno lo Stato prende il 26%. Le commissioni qui non le contiamo.")
L('Az1',7,6,
 scommetti("Mettiamo che un gruppo voglia comprare tutta Velonda, azienda inventata. Offre 15 € per azione a ogni socio. In Borsa costa 12. Nora ha 250 azioni e non vuole venderle, quindi non risponde. Alla fine il gruppo ha il 92% dell'azienda.","Che cosa succede alle azioni di Nora?",["Restano sue, come prima","Il gruppo le può comprare lo stesso, a 15 €","Da quel giorno non valgono più niente"],1,
  "Dal 90% in su, in Italia, chi ha fatto l'offerta può comprare anche quelle di chi non ha risposto. Allo stesso prezzo."),
 guarda(fig('foglio',titolo="Offerta su tutte le azioni Velonda",righe=[["Prezzo offerto","15 €"],["In Borsa, prima","12 €"],["Si aderisce fino al","20 novembre"],["Tutte le azioni","20 milioni"],["Quante ne raccoglie?",None,'sez'],["Meno di 11 milioni","salta tutto"],["Da 11 a 18 milioni","puoi restare"],["18 milioni o più, il 90%","compra le tue"]]),None,None),
 fai('documento',"","","",parti=[
  dict(x="",meta="",fatto="Prezzo, date, soglia minima e che cosa succede al 90%: con queste quattro righe puoi decidere.",
   indizi=dict(titolo="Documento d'offerta",righe=[
    ["Prezzo","9,60 € in contanti",1,"È quanto ricevi per ogni azione. Va confrontato con quanto costava prima e con quanto costa adesso in Borsa."],
    ["Chi offre ha sede a","Rotterdam",0,"Può interessarti, ma non cambia quanto ricevi né quando."],
    ["Si aderisce","dal 5 al 23 ottobre",1,"Dopo l'ultimo giorno il tuo sì non vale più. La banca può chiederlo anche prima."],
    ["L'offerta vale se raccoglie","almeno 27 milioni",1,"Sotto quella soglia chi offre si può ritirare. Le azioni ti tornano, e il prezzo può scendere."],
    ["La fonderia è nata nel","1961",0,"È la storia dell'azienda. Per scegliere non ti serve."],
    ["Se arriva al 90%","compra anche le altre",1,"È la riga che riguarda chi non risponde: a quel punto le azioni le può prendere lo stesso."],
    ["Pagine del documento","84",0,"Sono tante, ma quello che decide sta in poche righe."]])),
  dict(x="",meta="",fatto="Prima di rispondere a un'offerta guarda il prezzo in Borsa: qualche volta lì ti pagano di più.",titolo="500 azioni, tre strade",conto=[
   scrivi("Quanto offre in più rispetto agli 8 € di prima, in percentuale?",20,"%",r=["In più","20%"],ok="#in più|9,60 − 8|1,60 €\n#sul prezzo di prima|1,60 ÷ 8|20%",no="Trova la differenza, poi dividila per il prezzo di prima."),
   scrivi("Se aderisci con tutte e 500, quanto incassi?",4800,"€",r=["Incassi","4.800 €"],ok="#incassi|500 × 9,60|4.800 €",no="Moltiplica il prezzo dell'offerta per le tue azioni."),
   scrivi("Le avevi pagate 6 €. Quanto ti resta dopo la tassa del 26% sul guadagno?",4332,"€",r=["Dopo le tasse","4.332 €",'tot'],ok="#il guadagno|500 × (9,60 − 6)|1.800 €\n#la tassa|1.800 × 26%|468 €\n#ti restano|4.800 − 468|4.332 €",no="La tassa si paga solo sul guadagno: 500 volte la differenza tra 9,60 e 6. Toglila dai 4.800 €."),
   passo("Il 20 ottobre in Borsa qualcuno paga 9,90 €. Vuoi vendere tutto. Dove prendi di più?",[("In Borsa: 150 € in più",1),("Aderendo: il prezzo è garantito","È garantito solo se l'offerta riesce, ed è più basso.\n#aderendo|500 × 9,60|4.800 €\n#in Borsa|500 × 9,90|4.950 €"),("È uguale: l'azione è la stessa","L'azione sì, il prezzo no. Sono 0,30 € per ognuna.\n#la differenza|500 × 0,30|150 €")],r=["In Borsa, invece","4.950 €"],ok="#in Borsa|500 × 9,90|4.950 €\n#in più|4.950 − 4.800|150 €\nSe pagano più dell'offerta, forse si aspettano che salga."),
   passo("Non hai fatto niente. Il gruppo ha raccolto 37 milioni di azioni su 40. Che cosa può fare con le tue?",[("Comprarle a 9,60 €",1),("Niente: non ho aderito","Ha superato il 90%, e dopo un'offerta su tutte le azioni la legge glielo permette.\n#ha raccolto|37 ÷ 40|92,5%"),("Comprarle a 8 €, il prezzo di prima","Il prezzo per chi non ha risposto è quello dell'offerta, non quello vecchio.")],r=["Se non rispondi","9,60 € l'una"],ok="#ha raccolto|37 ÷ 40|92,5%\n#la soglia|40 × 90%|36 milioni")])]),
 domanda("Un gruppo offre 22 € per ogni azione di un'azienda italiana in Borsa. Prima costava 18 €. Le azioni sono 50 milioni, e la soglia di legge è il 90%. Tu ne hai 100 e non rispondi. Alla fine il gruppo ne ha 48 milioni. Che cosa può succedere alle tue?",
  [("Le può comprare, a 22 €",1),("Le tengo, e non cambia niente","-"),("Le può comprare, a 18 €","-")],"-","-"),
 nome("Offerta pubblica di acquisto","-",
  [("quanto offre in più",r"\A{25\%}=\dfrac{\B{15}-\C{12}}{\C{12}}"),("la soglia del 90%, in milioni",r"\D{18}=\E{20}\times 90\%"),("con le lettere",r"\A{g}=\dfrac{\B{O}-\C{P}}{\C{P}}"),("la soglia, con le lettere",r"\D{S}=\E{N}\times 90\%")],
  [("g","quanto offre in più, in percentuale"),("O","il prezzo dell'offerta"),("P","il prezzo in Borsa prima della notizia"),("S","quante azioni bastano per poter comprare anche le altre"),("N","tutte le azioni dell'azienda")],ritorno="Offre il 25% in più. Se arriva a 18 milioni di azioni, può comprare anche quelle di Nora.",
  esame=[("offerta pubblica di acquisto, OPA","tender offer, takeover bid"),("acquisto forzato delle azioni rimaste","squeeze-out"),("uscita dalla Borsa","delisting"),("premio di controllo","control premium")],
  regole=dict(anno=2026,x=["Chi supera il 30% di un'azienda in Borsa deve offrire a tutti gli altri di comprare le loro azioni. È l'offerta obbligatoria. Il prezzo non può essere più basso del più alto che ha pagato lui negli ultimi 6 mesi.",
    "Chi con un'offerta su tutte le azioni arriva almeno al 90% può comprare anche quelle che mancano. Prima serviva il 95%.",
    "Sono le regole in vigore dal 29 aprile 2026, con il decreto legislativo 47. Ci sono eccezioni: leggi sempre il documento d'offerta."],fonti=[RIFORMA,RIFORMA2])),
 piana=d3("Un'azione costa 40 €. Un gruppo ne offre 46 a tutti i soci. Quanto offre in più, in percentuale sul prezzo di prima?",[("Il 15%",1),("Il 6%","-"),("Circa il 13%","-")],"-","-"),
 tosta=d3("Un'azione costava 7 €. Un gruppo la vuole pagare 10, ma se raccoglie troppo poco si ritira, e il prezzo torna a 7. Oggi in Borsa costa 9,40 €. Secondo questo prezzo, quante probabilità ha l'offerta di riuscire?",
  [("Circa 8 su 10",1),("Il 94%","-"),("Circa 1 su 2","-")],"-","-"),
 fondo=[perche("Che cosa dice il prezzo in Borsa durante un'offerta?",["se l'offerta riesce, prendi \\(O\\). Se salta, il prezzo torna a \\(P\\)","\\(q\\) è la probabilità che riesca","trascuri il tempo che aspetti e il rischio che corri"],
   [(r"B=q\,O+(1-q)\,P","il prezzo di oggi è la media dei due finali, pesata con le probabilità"),
    (r"B-P=q\,(O-P)","togli P da tutte e due le parti"),
    (r"q=\dfrac{B-P}{O-P}","la parte di strada già fatta, dal prezzo vecchio all'offerta"),
    (r"B>O\ \Rightarrow\ q>1","è impossibile: vuol dire che la gente si aspetta un'offerta più alta")],
   "Mettiamo un'offerta a 25 €, su un'azione che costava 20. In Borsa adesso costa 23.\n#strada fatta|23 − 20|3 €\n#strada intera|25 − 20|5 €\n#probabilità|3 ÷ 5|60%",
   "È una stima. Chi compra a 23 vuole anche essere pagato per il rischio e per l'attesa, quindi la probabilità vera può essere un po' più alta."),
  quandono("Un'offerta, tanti tipi","Le offerte non sono tutte uguali. Prima di rispondere guarda di quale si tratta.",
   [("Volontaria","Chi compra sceglie prezzo e condizioni, per esempio una soglia minima. Se non la raggiunge, può ritirarsi."),
    ("Obbligatoria","Scatta quando qualcuno supera il 30%. Serve a dare un'uscita a tutti i soci, quando cambia chi comanda."),
    ("Pagata in azioni","Al posto dei soldi ricevi azioni di chi compra. Allora il valore dell'offerta cambia ogni giorno, con il loro prezzo."),
    ("Conclusa a metà","Chi offre controlla l'azienda, ma non arriva al 90%. Resti socio, con poche azioni in giro e la possibilità che lasci la Borsa.")],
   "A volte, dopo il primo risultato, i termini si riaprono per qualche giorno. Nel frattempo chi era indeciso ha visto com'è finita."),
  spiega(("Che cos'è l'uscita dalla Borsa?",["le azioni non si comprano più con un clic","resti socio, ma per vendere devi trovare tu qualcuno"]),
   ("Perché chi compra paga di più?",["vuole comandare, e deve convincere tanti soci","spera di guadagnarci unendo le due aziende"]),
   ("Quando può convenire non aderire?",["se in Borsa pagano più dell'offerta","se pensi che l'azione valga di più, e accetti che il prezzo torni giù"]),
   ("Un gruppo ha appena superato il 30% e deve fare un'offerta. Negli ultimi 6 mesi ha comprato azioni a 8 €, poi a 9,20, poi a 8,50. Qual è il prezzo minimo che può offrire?",r"\max(8;\ 9{,}20;\ 8{,}50)","9,20 €",
    "Conta il più alto dei tre, non la media.\n#la media sarebbe, circa|(8 + 9,20 + 8,50) ÷ 3|8,57 €\nCosì i piccoli soci non ricevono meno di chi ha venduto per primo."))],
 adesso="Davanti a un'offerta cerco prezzo, scadenza, soglia e il prezzo in Borsa.",scena=[['contratto','offrono 15 €'],['porta','e se resti?',1]],serve="Az1.5.8",
 vero="Cerca «opa» nelle notizie di Borsa di quest'anno e scegline una. Trova prezzo, premio, scadenza e quante azioni ha raccolto. Poi guarda se l'azione è ancora in Borsa.",
 fonti=[RIFORMA,RIFORMA2,RECORDATI])
