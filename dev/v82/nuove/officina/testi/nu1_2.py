"""Nu1, capitolo 2, «Quanto vale una fila di pagamenti?». Il treno delle rate.
Che cosa invecchia: le regole italiane della 4 e della 9 (guida della Banca d'Italia, aggiornata ogni anno). La storia della 7 finisce nel 2035."""
from scrivi import *
GUIDA=("Banca d'Italia, «Il mutuo ipotecario in parole semplici», febbraio 2026","https://www.bancaditalia.it/pubblicazioni/guide-bi/guida-mutuo/Le-guide-della-Banca-d-Italia_Comprare-una-casa_Il-mutuo-ipotecario-in-parole-semplici.pdf")
TUB=("Testo unico bancario, articolo 120-ter, con commento","https://leggeinchiaro.it/articolo-120-ter-del-tub/")
ABI2007=("Accordo tra ABI e associazioni dei consumatori, 2 maggio 2007","https://www.sparkasse.it/wp-content/uploads/Accordo-ABI-Associazione-Consumatori-del-02.05.07.pdf")
VARIABILE=("Cassazione, ordinanza n. 7382 del 19 marzo 2025, su Altalex","https://www.altalex.com/documents/2025/04/14/mutuo-tasso-variabile-ammortamento-francese-capitalizzazione-piena-trasparenza")
SEZIONI=("Cassazione, Sezioni Unite, sentenza n. 15130 del 29 maggio 2024","https://www.cortedicassazione.it/resources/cms/documents/15130_05_2024_civ_oscuramento_noindex.pdf")
fv=lambda r,n:((1+r)**n-1)/r
ck(1000*fv(.05,30),66438.85); ck(1000*fv(.05,30)*1.05,69760.79); ck(1000*fv(.05,30)*.05,3321.94); ck(66439-30000,36439); ck(69761-30000,39761)
for t,v in((0,1000),(6,1340.1),(12,1795.86),(18,2406.62),(24,3225.1),(29,4116.14)): ck(1000*1.05**t,v)
im=1.03**(1/12)-1; pv=800*(1+va(im,11)); ck(9600-pv,128.84); ck(pv,9471.16)
ck(100000/fv(.05,20),3024.26); ck(5000*fv(.05,20),165329.77); ck(100000/1.05**20/20,1884.45); ck(1000*1.21+1000*1.1,2310); ck(500*fv(.04,10),6003.05); ck(fv(.05,30),66.44)
L('Nu1',2,1,
 stima("Metti via 1.000 € l'anno per trent'anni, e rendono il 5% l'anno. Una volta li versi sempre a gennaio, un'altra sempre a dicembre.","Quanti euro in più trovi, alla fine, se versi a gennaio?",0,10000,100,3322,700,"€",
  "3.322 €, con gli stessi soldi versati. Ogni versamento di gennaio ha un anno in più per crescere."),
 guarda(barre([["Versi a dicembre",[[30000,'n'],[36439,'m']],"66.439 €"],["Versi a gennaio",[[30000,'n'],[39761,'m']],"69.761 €"]],max=70000,leg=[['n','i soldi versati'],['m','quelli cresciuti da soli']]),
  "In tutti e due i casi hai versato 30.000 €. Chi versa a gennaio dà a ogni versamento un anno in più per crescere. È il 5% in più su tutto il totale: 66.439 per 1,05.",
  "Guarda solo l'ultimo versamento. Fatto a dicembre del trentesimo anno resta 1.000 €. Fatto a gennaio dello stesso anno diventa 1.050. Agli altri ventinove succede la stessa cosa.",
  "Verso uguale. Che cambia se è gennaio o dicembre?"),
 fai('disegna',"Adesso guarda i versamenti uno per uno, sempre a dicembre. Il trentesimo, l'ultimo, alla fine vale 1.000 €: non ha avuto tempo di crescere.","Disegna quanto valgono, alla fine, quelli fatti prima",
  "Il primo vale più di quattro volte l'ultimo. Il totale è la somma di tutti: per questo i primi anni contano così tanto.",
  disegna=dict(x=["30°","24°","18°","12°","6°","1°"],veri=[1000,1340,1796,2407,3225,4116],noti=1,min=0,max=5000,step=50,u="e0",vicino=450)),
 domanda("Paghi 800 € di affitto al mese. Il proprietario ti dice: «Dammi tutto l'anno a gennaio, 9.600 €. Per te è lo stesso». I tuoi soldi rendono il 3%. Che cosa gli rispondi?",
  [("Allora mi fai 130 € di sconto",1),("Va bene, la cifra non cambia","La cifra no, le date sì: quei soldi smettono di rendere a te e cominciano a rendere a lui."),("Meglio, così non ci penso più","È comodo. Ma paghi la comodità circa 130 €.")],
  "Chi tiene in mano i soldi, tra gennaio e dicembre?","Dodici affitti da 800 €, portati tutti a gennaio al 3%, valgono circa 9.471 €. Pagarne 9.600 subito vuol dire regalargli la differenza."),
 nome("Rendita","Una fila di pagamenti uguali è una **rendita**. Se arrivano alla fine di ogni periodo è **posticipata**, se arrivano all'inizio è **anticipata**.",
  [("a dicembre",r"\A{66.439}=\B{1.000}\times\dfrac{1{,}05^{30}-1}{0{,}05}"),("a gennaio",r"\A{69.761}=66.439\times\C{1{,}05}"),("con le lettere",r"\A{F}=\B{C}\cdot\dfrac{(1+r)^n-1}{r}\cdot\C{(1+r)}")],
  [("F","quanto trovi alla fine"),("C","quanto versi ogni volta"),("(1+r)","in più, solo se versi all'inizio"),("r","il tasso di un anno"),("n","quanti versamenti fai")],conto="In più trovi",
  esame=[("rendita costante posticipata","ordinary annuity"),("rendita costante anticipata","annuity due"),("montante: quanto trovi alla fine","future value"),("costituzione di un capitale: versare per arrivare a una cifra","sinking fund"),("regime composto: anche gli interessi rendono interessi","compound interest")],
  libri=(r"s_{\overline{n}|r}=\dfrac{(1+r)^n-1}{r}",r"si legge «s figurato n al tasso r»: è quanto diventa 1 € versato alla fine di ogni periodo. Con due puntini sopra, \(\ddot{s}\), i versamenti sono all'inizio. Al posto di r trovi spesso i")),
 piana=d3("Versi 1.000 € adesso e altri 1.000 tra un anno. Rendono il 10%. Quanto hai tra due anni?",[("2.310 €",1),("2.100 €","Così il primo versamento lavora un anno solo. Ne ha due."),("2.200 €","Questo è il 10% su 2.000 €, una volta sola.")],"Il primo diventa 1.210 €, il secondo 1.100."),
 tosta=d3("Vuoi avere 100.000 € tra vent'anni. Versi ogni dicembre e i soldi rendono il 5%. Quanto devi versare ogni anno?",[("Circa 3.000 €",1),("5.000 €, cioè 100.000 diviso 20","Così ignori la crescita: arriveresti a 165.000 €."),("Circa 1.900 €","Hai portato i 100.000 € a oggi e li hai divisi per venti. Ma i versamenti non li fai tutti oggi.")],
  "Un euro ogni dicembre, per vent'anni al 5%, diventa 33,07 €. 100.000 diviso 33,07 fa 3.024.","Quanto diventa un solo euro versato ogni anno?"),
 fondo=[perche("Da dove esce quella frazione?",["n versamenti uguali, a fine anno","il tasso r non cambia mai","il regime è **composto**: anche gli interessi rendono interessi"],
   [(r"S=1+q+q^2+\dots+q^{n-1}","quanto vale alla fine un euro versato ogni anno, con q = 1 + r"),(r"q\,S=q+q^2+\dots+q^{n}","moltiplichi tutto per q: ogni pezzo scala di un posto"),(r"q\,S-S=q^{n}-1","sottrai: in mezzo si cancella tutto"),(r"S=\dfrac{(1+r)^n-1}{r}","dividi per q − 1, che è proprio r")],
   "Tre versamenti da 1 € al 5%: q è 1,05.\n#S, sommando i tre pezzi|1 + 1,05 + 1,05^2|3,1525\n#q per S|1,05 × 3,1525|3,310125\n#la differenza|3,310125 − 3,1525|0,157625\n#è proprio q alla terza, meno 1|1,05^3 − 1|0,157625\n#diviso r torna S|0,157625 ÷ 0,05|3,1525","Se r = 0 la frazione è 0 diviso 0, e non si può usare. Ma la somma si vede a occhio: trenta versamenti, trentamila euro."),
  quandono("La stessa formula, girata","Basta sapere quale lettera ti manca.",
   [("So la cifra finale, cerco il versamento","C = F × r ÷ ((1 + r)ⁿ − 1)"),("Ho i soldi oggi e li restituisco dopo","si porta tutto a oggi: è la rata del mutuo"),("Ogni anno verso il 2% in più","la formula cambia, il 2% entra nella somma"),("Il tasso cambia ogni anno","niente formula: si fa un anno alla volta")],
   "Prima di usarla fai un disegno: una linea, le date, una freccia per ogni pagamento. Gli errori sono quasi sempre lì.\nCosì si vede anche in un altro modo la differenza tra gennaio e dicembre. Il 31 dicembre e il 1° gennaio sono quasi lo stesso giorno. Quindi cambiano solo due versamenti: il primo di gennaio e l'ultimo di dicembre.\n#il primo di gennaio, per 30 anni|1.000 × 1,05^30|4.321,94 €\n#l'ultimo di dicembre||1.000 €\n#la differenza|4.321,94 − 1.000|3.321,94 €"),
  spiega(("Che cos'è una rendita?",["una fila di pagamenti a date fisse","per esempio rate, affitti, gli interessi di un titolo"]),
   ("Perché versare all'inizio vale di più?",["ogni versamento ha un periodo in più per crescere","tutto il totale si moltiplica per 1 più il tasso"]),
   ("Quando la differenza sparisce?",["quando il tasso è zero"]),
   ("500 € ogni dicembre per dieci anni, al 4%. Quanto trovi?",r"500\times\dfrac{1{,}04^{10}-1}{0{,}04}","6.003 €","Ecco come si fa.\n#1 € dopo dieci anni|1 × 1,04^10|1,480244 €\n#dieci versamenti da 1 €|(1,480244 − 1) ÷ 0,04|12,0061 €\n#da 500 €|12,0061 × 500|6.003 €\n#ne hai versati|500 × 10|5.000 €\n#gli altri sono interessi|6.003 − 5.000|1.003 €"))],
 adesso="Stessi soldi, versati prima, valgono di più.",scena=[['calendario','1° gennaio'],['calendario','31 dicembre',1]],serve="Nu1.1.1",
 vero="Hai un versamento automatico su un fondo o un salvadanaio? Guarda in che giorno parte. Spostarlo subito dopo lo stipendio non costa niente.")

ck(300*va(.05,30),4611.74); ck(6000-300*va(.05,30),1388.26); ck(300/1.05,285.71); ck(300/1.05**30,69.41); ck(300/1.05**60,16.06); ck(300/.03,10000); ck(300/(.05-.02),10000); ck(1200/.04,30000); ck(2/40+.03,.08); ck(300*va(.05,10),2316.52); ck(300/(.05-.045),60000,.01); ck(300/.06,5000); ck(1000/.03,33333.33)
L('Nu1',2,2,
 stima("Una vecchia rendita paga 300 € l'anno, per sempre. Il primo pagamento arriva tra un anno. Con i tassi al 5% vale 6.000 €.","Quanti di quei 6.000 € arrivano dai primi trent'anni?",0,6000,100,4612,500,"€",
  "4.612 €. Tutti i pagamenti dal trentunesimo anno in poi, fino alla fine dei tempi, ne valgono insieme meno di 1.400."),
 guarda(fig('colonne',n=["1","60"],s=[["","m","se(t<=30,300/1.05^t,0)"],["","n","se(t>30,300/1.05^t,0)"]],xl=[["1","1° anno"],["30","30°"],["60","60°"]],leg=[['m','i primi trent’anni'],['n','dal trentunesimo in poi']]),
  "Ogni colonna è un pagamento da 300 €, visto da oggi. Il primo vale 286 €, il trentesimo 69, il sessantesimo 16. Non finiscono mai, ma pesano sempre meno. Sommati tutti, si fermano a 6.000.",
  "Metti 6.000 € su un conto al 5%. Ogni anno rende 300 €, li prendi, e i 6.000 restano lì. Puoi andare avanti per sempre. Quella rendita è proprio questo: un conto da cui prendi solo gli interessi.",
  "Per sempre? Allora vale infinito. Dov'è il trucco?"),
 fai('stima',"Una rendita che non finisce si prezza con una divisione sola: il pagamento diviso il tasso.","Tre rendite senza fine",
  "Una divisione, e hai il prezzo di qualcosa che dura per sempre. È il conto più veloce di tutta la finanza.",
  stime=[dict(q="I tassi scendono al 3%. Quanto vale adesso la stessa rendita da 300 € l'anno?",min=3000,max=15000,step=500,giusto=10000,vicino=1000,unita="€",dopo="Il tasso è più basso, quindi servono più soldi per avere gli stessi 300 €.\n#il pagamento diviso il tasso|300 ÷ 0,03|10.000 €\n#in più di prima|10.000 − 6.000|4.000 €"),
   dict(q="Torniamo al 5%. Il prossimo pagamento è sempre di 300 €, ma poi cresce del 2% ogni anno. Quanto vale?",min=3000,max=15000,step=500,giusto=10000,vicino=1000,unita="€",dopo="Ancora 10.000 €. Conta la distanza tra il tasso e la crescita.\n#il tasso meno la crescita|5% − 2%|3%\n#il pagamento diviso il 3%|300 ÷ 0,03|10.000 €"),
   dict(q="Un posto auto rende 1.200 € l'anno, tolte le spese. Se restasse sempre così, con i tassi al 4% quanto varrebbe?",min=5000,max=60000,step=1000,giusto=30000,vicino=4000,unita="€",dopo="È il primo conto di chi compra per affittare. Se l'affitto sale ogni anno, vale di più.\n#il pagamento diviso il tasso|1.200 ÷ 0,04|30.000 €")]),
 domanda("Un'azione paga 2 € l'anno di dividendo: è la parte dei guadagni che l'azienda dà ai soci. Un amico dice: «Crescerà del 6% l'anno, per sempre». Chi la compra vuole guadagnare il 5% l'anno. Il valore è il dividendo diviso per quel 5% meno la crescita. Quanto fa?",
  [("Il conto non si può fare",1),("200 €: 2 diviso 0,01","5 meno 6 fa −1, non 1. Il segno meno sta dicendo che qualcosa non va."),("Tantissimo: la compro a qualsiasi prezzo","Un'azienda che corre per sempre più dei tassi, un giorno sarebbe più grande di tutta l'economia.")],
  "Che cosa viene fuori, se fai 5 meno 6?","La divisione vale solo se la crescita è più bassa del tasso. Nessuno cresce per sempre più in fretta di tutto quello che ha intorno."),
 nome("Rendita perpetua","Una fila di pagamenti che non finisce si chiama **rendita perpetua**. Vale il pagamento diviso il tasso, meno la crescita se c'è.",
  [("300 € al 5%",r"\A{6.000}=\dfrac{\B{300}}{\C{0{,}05}}"),("se cresce del 2% l'anno",r"\A{10.000}=\dfrac{\B{300}}{\C{0{,}05}-\D{0{,}02}}"),("con le lettere",r"\A{V}=\dfrac{\B{C}}{\C{r}-\D{g}}")],
  [("V","quanto vale oggi"),("C","il primo pagamento, tra un anno"),("r","il tasso"),("g","di quanto cresce ogni anno il pagamento")],"Vale 6.000 €, e 4.612 vengono dai pagamenti dei primi trent'anni.",
  esame=[("rendita perpetua","perpetuity"),("rendita perpetua crescente","growing perpetuity"),("la stessa formula con i dividendi: formula di Gordon","Gordon growth model")],
  libri=(r"a_{\overline{\infty}|r}=\dfrac{1}{r}","si legge «a figurato infinito al tasso r»: è quanto vale oggi 1 € l'anno per sempre")),
 piana=d3("Una rendita paga 100 € l'anno, per sempre. Il primo pagamento arriva tra un anno. Con i tassi al 10%, quanto vale?",[("1.000 €",1),("1.100 €","Hai aggiunto un pagamento da 100 € subito. Ma il primo arriva tra un anno."),("909 €","Hai riportato indietro i 1.000 € di un altro anno. La divisione per il tasso lo fa già.")],"100 ÷ 0,10 = 1.000 €. Infatti 1.000 € al 10% rendono 100 € l'anno, senza consumarsi mai."),
 tosta=d3("Un'azione costa 40 €. Tra un anno paga 2 € di dividendo, che poi crescerà del 3% ogni anno, per sempre. Che rendimento si aspetta chi la compra a quel prezzo?",[("L'8% l'anno",1),("Il 5%, cioè 2 diviso 40","Manca la crescita: anche il prezzo dell'azione sale del 3% l'anno."),("Il 3%","Questa è solo la crescita. Nel frattempo incassi anche il dividendo.")],
  "Giri la formula: r = 2 ÷ 40 + 3%. Il dividendo rende il 5%, la crescita aggiunge il 3.","Isola il tasso nella formula con la crescita."),
 fondo=[perche("Come fa una somma infinita a fermarsi?",["il tasso r è più alto della crescita g","il primo pagamento arriva tra un anno"],
   [(r"V=\dfrac{C}{1+r}+\dfrac{C(1+g)}{(1+r)^2}+\dots","tutti i pagamenti, portati a oggi"),(r"q=\dfrac{1+g}{1+r}<1","ogni pezzo è il precedente per q, che è più piccolo di 1"),(r"V=\dfrac{C}{1+r}\cdot\dfrac{1}{1-q}","come nella prima lezione moltiplichi 1 + q + q² + … per q, e sottrai: resta solo l'1. Quindi la somma fa 1 diviso (1 − q)"),(r"V=\dfrac{C}{r-g}","metti q al suo posto e semplifichi")],
   "Con 300 €, il 5% e una crescita del 2%:\n#q|1,02 ÷ 1,05|0,971429\n#il primo, visto da oggi|300 ÷ 1,05|285,714 €\n#diviso 1 meno q|285,714 ÷ (1 − 0,971429)|10.000 €\n#con la formula|300 ÷ (0,05 − 0,02)|10.000 €","Se g si avvicina a r il valore esplode. Se g = r tutti i pezzi sono uguali, e la somma non si ferma più."),
  quandono("Quando la divisione inganna","È un conto comodo, e proprio per questo lo si usa anche dove non va.",
   [("Il pagamento finisce dopo dieci anni","togli la parte che non arriva\n#300 € l'anno, al 5%|6.000 − 6.000 ÷ 1,05^10|2.317 €"),("La crescita è vicina al tasso","mezzo punto in più, e il valore raddoppia\n#se cresce del 4%|300 ÷ (0,05 − 0,04)|30.000 €\n#se cresce del 4,5%|300 ÷ (0,05 − 0,045)|60.000 €"),("La crescita è uguale al tasso, o più alta","la formula non vale: la somma non si ferma"),("Domani i tassi vanno al 6%","il valore scende, e i pagamenti sono gli stessi\n#al 5%|300 ÷ 0,05|6.000 €\n#al 6%|300 ÷ 0,06|5.000 €")],
   "Se qualcuno valuta un'azienda così, chiedi subito due numeri: che tasso e che crescita ha usato."),
  spiega(("Che cos'è una rendita perpetua?",["un pagamento uguale, ogni anno, senza fine","vale il pagamento diviso il tasso"]),
   ("Perché non vale infinito?",["i pagamenti lontani, visti da oggi, valgono pochissimo","ognuno vale una percentuale fissa in meno di quello prima: così la somma si ferma"]),
   ("Quando la formula non si può usare?",["quando la crescita è uguale o più alta del tasso","quando i pagamenti finiscono"]),
   ("1.000 € tra un anno, poi l'1% in più ogni anno, per sempre. I tassi sono al 4%. Quanto vale?",r"\dfrac{1.000}{0{,}04-0{,}01}","33.333 €","Con la crescita vale molto di più.\n#il tasso meno la crescita|4% − 1%|3%\n#quanto vale|1.000 ÷ 0,03|33.333 €\n#senza la crescita|1.000 ÷ 0,04|25.000 €"))],
 adesso="Per sempre non vuol dire infinito.",scena=[['cento','300 € l’anno'],['clessidra','per sempre',1]],serve="Nu1.2.1",
 fonti=[("YaleNews, 22 settembre 2015","https://news.yale.edu/2015/09/22/living-artifact-dutch-golden-age-yale-s-367-year-old-water-bond-still-pays-interest")],
 vero="Prendi un affitto che conosci e togli spese e tasse. Se vuoi che la casa renda il 4%, dividi quello che resta in un anno per 0,04. Confronta il risultato con il prezzo.")
ck(1000/.04,25000); ck(1000/1.1,909.09)

# ------------------------------------------------------------------ 3. valore attuale di una fila che finisce
ck(1200*va(.04,10),9733.07); ck(1200/.04,30000); ck(30000/1.04**10,20266.92); ck(1200/1.04,1153.85); ck(1200/1.04**10,810.68); ck(12000/1.04,11538.46); ck(1200*va(.04,18),15191.16); ck(30000-15191.16,14808.84); ck(1200*va(.04,17),14598.8,.01)
ck(500*va(.05,4),1772.98); ck(2000/1.05,1904.76); ck(500/1.05+500/1.05**2+500/1.05**3+500/1.05**4,1772.98); ck(9733.07/1.04**3,8652.66); ck(1200*va(.04,7),7202.47); ck(121/1.1+121/1.21,210); ck(242/1.1,220); ck(242*.9,217.8); ck(300*va(.03,5),1373.91)
L('Nu1',2,3,
 scommetti("Hai un garage e lo dai in affitto: 1.200 € alla fine di ogni anno. Un signore ti dice: «Ti pago oggi i prossimi dieci anni, tutti insieme». I tuoi soldi renderebbero il 4% l'anno.","Quanto deve darti, perché per te sia uguale?",
  ["12.000 €, dieci affitti","Circa 11.500 €","Circa 9.700 €"],2,
  "9.733 €. L'affitto del decimo anno, visto da oggi, vale solo 811 €.",esito="Bastano"),
 guarda(fig('colonne',n=["1","40"],s=[["","m","se(t<=10,1200/1.04^t,0)"],["","n","se(t>10,1200/1.04^t,0)"]],xl=[["1","1° anno"],["10","10°"],["40","40°"]],leg=[['m','i tuoi dieci anni'],['n','quelli dopo, che non ti paga']]),None,None),
 fai('leva',"","","Bastano 18 anni. Al 4%, i primi 18 affitti valgono più di tutti quelli che vengono dopo, per sempre.",
  leva=dict(nome="Anni di affitto",min=1,max=40,step=1,da=5,u='anno|anni',calc=dict(a="1200*va(0.04,x)",b="30000-a"),val=[["I tuoi anni valgono","a","e0"],["Tutti quelli dopo","b","e0"]],ok="a>=b & x<=18",a=18,
   fig=fig('colonne',n=["1","60"],s=[["","m","se(t<=x,1200/1.04^t,0)"],["","n","se(t>x,1200/1.04^t,0)"]],xl=[["1","1° anno"],["60","60°"]],leg=[['m','i tuoi anni'],['n','quelli dopo, che non finiscono mai']]))),
 domanda("Un cliente ti deve 500 € l'anno per 4 anni, il primo tra un anno. Oggi ti offre 1.850 € per chiudere tutto. I tuoi soldi rendono il 5%. Che cosa ti conviene?",
  [("Accettare: oggi le quattro rate valgono 1.773 €",1),("Rifiutare: quattro rate da 500 fanno 2.000 €","È la somma, ma l'ultima rata arriva tra quattro anni. Oggi vale solo 411 €."),("Rifiutare: 2.000 diviso 1,05 fa 1.905 €","Hai riportato tutto indietro di un anno solo. Solo la prima rata arriva tra un anno.")],
  "Riporta a oggi una rata alla volta: la prima divisa per 1,05 una volta, la seconda due volte.",
  "476 + 454 + 432 + 411 = 1.773 €. Te ne offre 1.850: 77 in più di quanto valgono oggi le quattro rate."),
 nome("Valore attuale di una rendita","È quanto vale oggi una fila di pagamenti uguali. Se la fila a un certo punto finisce, la rendita è **temporanea**. Se comincia più tardi, è **differita**.",
  [("dieci affitti al 4%",r"\A{9.733}=\B{1.200}\times\dfrac{1-1{,}04^{-\D{10}}}{\C{0{,}04}}"),("con le lettere",r"\A{V}=\B{C}\cdot\dfrac{1-(1+\C{r})^{-\D{n}}}{\C{r}}")],
  [("V","quanto vale oggi tutta la fila"),("C","ogni pagamento"),("r","il tasso di un periodo"),("n","quanti pagamenti sono"),("(1+r)^{-n}","vuol dire 1 diviso (1 + r) alla n: riporta a oggi una cifra che arriva tra n anni")],"I dieci affitti oggi valgono 9.733 €, non 12.000.",
  esame=[("valore attuale di una rendita temporanea","present value of an annuity"),("rendita differita","deferred annuity"),("rendita immediata: comincia dal primo periodo","immediate annuity. Attento: «annuity-immediate» è la posticipata")],
  libri=(r"a_{\overline{n}|r}=\dfrac{1-(1+r)^{-n}}{r}",r"si legge «a figurato n al tasso r»: è quanto vale oggi 1 € alla fine di ogni periodo, per n periodi. Se la rendita è differita di m periodi si scrive \({}_{m|}a_{\overline{n}|r}\)")),
 piana=d3("Ti daranno 121 € tra un anno e altri 121 tra due. I tuoi soldi rendono il 10%. Quanto valgono oggi, in tutto?",[("210 €",1),("220 €","Hai diviso tutti i 242 € per 1,10. Ma i secondi 121 arrivano tra due anni: vanno divisi due volte."),("217,80 €","Hai tolto il 10% da 242. Per tornare indietro nel tempo si divide, non si sottrae.")],"121 ÷ 1,10 = 110. 121 ÷ 1,21 = 100. In tutto 210 €."),
 tosta=d3("Un garage rende 1.200 € l'anno per dieci anni. Al 4%, se il primo affitto arriva tra un anno, oggi valgono 9.733 €. E se il primo arriva tra quattro anni?",[("Circa 8.650 €",1),("Circa 7.200 €: ne perdi tre","Gli affitti sono sempre dieci. Arrivano solo più tardi."),("Circa 9.730 €: sono sempre dieci","Sono dieci, ma ognuno arriva tre anni dopo. Quindi oggi vale meno.")],
  "Tutta la fila si sposta in là di tre anni, quindi dividi per 1,04 tre volte: \\(9.733\\div1{,}04^{3}=8.653\\) €.","Di quanti anni si sposta ogni affitto?"),
 fondo=[perche("Da dove esce la frazione?",["pagamenti uguali, uno ogni periodo","il primo arriva tra un periodo","il tasso r non cambia, e il regime è composto"],
   [(r"\dfrac{C}{r}","la fila senza fine che parte adesso"),(r"\dfrac{C}{r}\cdot\dfrac{1}{(1+r)^{n}}","la stessa fila, ma che parte dopo n anni, vista da oggi"),(r"V=\dfrac{C}{r}-\dfrac{C}{r}\cdot\dfrac{1}{(1+r)^{n}}","la prima meno la seconda: restano i primi n pagamenti"),(r"V=C\cdot\dfrac{1-(1+r)^{-n}}{r}","raccogli C e il tasso")],
   "Con i dieci affitti da 1.200 €, al 4%:\n#senza fine|1.200 ÷ 0,04|30.000 €\n#la parte dopo dieci anni|30.000 ÷ 1,04^10|20.267 €\n#la differenza|30.000 − 20.267|9.733 €\n#con la formula|1.200 × (1 − 1,04^(−10)) ÷ 0,04|9.733 €","Se n cresce senza fine, il pezzo che togli va a zero e resta C diviso r. Se r = 0 vale n × C: la somma, e basta."),
  quandono("Quando la formula va cambiata","Vuole pagamenti uguali, a distanze uguali, e il primo tra un periodo.",
   [("Il primo arriva subito","moltiplica per 1 + r"),("Il primo arriva k anni più tardi del solito","dividi per (1 + r) alla k"),("Alla fine c'è anche una cifra più grossa","riportala a oggi da sola, poi aggiungila"),("I pagamenti sono mensili","usa il tasso di un mese e conta i mesi")],
   "Tasso e pagamenti devono avere lo stesso passo: anno con anno, mese con mese. Prima di fare il conto, scrivi accanto al tasso «al mese» o «all'anno»."),
  spiega(("Che cos'è il valore attuale di una rendita?",["quanto vale oggi una fila di pagamenti","ogni pagamento va riportato a oggi"]),
   ("Perché vale meno della somma?",["i pagamenti arrivano dopo, e intanto i soldi potrebbero rendere","i più lontani perdono di più"]),
   ("Quando vale proprio quanto la somma?",["quando il tasso è zero"]),
   ("300 € l'anno per 5 anni, il primo tra un anno, al 3%. Quanto valgono oggi?",r"300\times\dfrac{1-1{,}03^{-5}}{0{,}03}","1.373,91 €","Ecco come si fa.\n#1 € l'anno, senza fine|1 ÷ 0,03|33,3333 €\n#la parte dopo cinque anni|33,3333 ÷ 1,03^5|28,7536 €\n#restano cinque anni|33,3333 − 28,7536|4,5797 €\n#con 300 € l'anno|4,5797 × 300|1.373,91 €\n#sommati così come sono|300 × 5|1.500 €"))],
 adesso="Una fila di pagamenti oggi vale meno della sua somma.",scena=[['casetta','un garage'],['calendario','10 affitti',1]],serve="Nu1.2.2",
 vero="Pensa a una cosa che paghi ogni anno, come un'assicurazione. Moltiplica la cifra per 8: al 4%, è più o meno quanto valgono oggi i prossimi dieci anni.")

# ------------------------------------------------------------------ 4. la rata
R4=rata(10000,.005,48); ck(R4,234.85); ck(va(.005,48),42.58); ck(R4*48-10000,1272.81); ck(10000*.06*4,2400); ck(R4-50,184.85); ck(R4/1.005,233.68); ck(R4-R4/1.005,1.17); ck(residuo(10000,.005,48,24),5298.9); ck(va(.005,24),22.56); ck(24*R4,5636.41)
ck(300*va(.005,60),15517.67); ck(va(.005,60),51.73); ck(18000*.7,12600); ck(2000*1.01-180,1840); ck(1820*1.01,1838.2); ck(5000*.01/(1-1.01**-12),444.24); ck(444.24*12-5000,330.88); ck(1/1.1+1/1.21,1.736,.0006); ck(100/1.7355372,57.62); ck(57.62*2,115.24); ck((R4-50)*1.005**24,208.36); ck(10000*.005+10000/fv(.005,48),R4)
ck(1331*va(.1,3),3310); ck(3310*.1,331); ck(1331-331,1000); ck(3310-1000,2310); ck(2310*.1,231); ck(1331-231,1100); ck(2310-1100,1210); ck(1210*1.1,1331)
L('Nu1',2,4,
 stima("Chiedi 10.000 € in prestito al 6% l'anno. Li restituisci in 4 anni, con una rata uguale ogni mese.","Quanti interessi paghi, in tutto?",0,3000,50,1273,200,"€",
  "1.273 €, non 2.400. Il 6% si paga solo sul debito che resta, e il debito scende ogni mese.",esito="Paghi"),
 guarda(fig('colonne',n=["1","48"],s=[["","m","residuo(10000,0.005,48,t-1)-residuo(10000,0.005,48,t)"],["","c","residuo(10000,0.005,48,t-1)*0.005"]],xl=[["1","1ª rata"],["48","48ª"]],leg=[['m','debito che restituisci'],['c','interessi']]),None,None),
 fai('conto',"","","Gli interessi scendono: 331, 231, 121. Il debito restituito sale ogni volta del 10%, proprio il tasso: 1.000, 1.100, 1.210. La rata resta uguale e alla fine non devi più niente.",
  titolo="Uno scooter da 3.310 €, in tre rate",conto=[
   scrivi("Primo anno. Quanti interessi ci sono nella rata?",331,"€",r=["1ª rata: interessi","331 €"],ok="Gli interessi si contano su tutto quello che devi.\n#il 10% di 3.310 €|3.310 × 10%|331 €",no="È il 10% di quello che devi: 3.310 €."),
   scrivi("La rata è 1.331 €. Quanto toglie dal debito?",1000,"€",r=["1ª rata: debito","1.000 €"],ok="Quello che non va in interessi toglie debito.\n#la rata meno gli interessi|1.331 − 331|1.000 €",no="Togli gli interessi dalla rata."),
   scrivi("Quanto devi ancora?",2310,"€",r=["Devi ancora","2.310 €","tot"],ok="Gli interessi non tolgono debito: conta solo la parte restituita.\n#il debito di prima, meno quella parte|3.310 − 1.000|2.310 €",no="Parti da 3.310 e togli solo la parte di debito."),
   scrivi("Secondo anno. Quanti interessi ci sono nella rata?",231,"€",r=["2ª rata: interessi","231 €"],ok="Sono meno di prima, perché devi 1.000 € in meno.\n#il 10% di quello che devi adesso|2.310 × 10%|231 €\n#in meno di prima|331 − 231|100 €",no="È il 10% di quello che devi adesso: 2.310 €."),
   passo("La rata è sempre 1.331 €. Quanto toglie dal debito, questa volta?",[("1.100 €",1),("1.000 €, come prima","Gli interessi sono scesi di 100 €. Quei 100 € adesso vanno al debito."),("1.331 €","Dentro la rata ci sono ancora 231 € di interessi.")],r=["2ª rata: debito","1.100 €"],ok="E la terza rata porta il debito a zero.\n#la rata meno gli interessi|1.331 − 231|1.100 €\n#devi ancora|2.310 − 1.100|1.210 €\n#gli interessi del terzo anno|1.210 × 10%|121 €\n#proprio la terza rata|1.210 + 121|1.331 €")]),
 domanda("Hai un prestito da 10.000 € al 6% l'anno: 48 rate da 234,85 €. Ne hai pagate 24 e vuoi chiudere tutto oggi. Quanto devi ancora?",
  [("Circa 5.300 €",1),("5.000 €, la metà","All'inizio una parte più grande della rata sono interessi. A metà strada hai restituito meno di metà debito."),("5.636 €, le 24 rate che mancano","Dentro quelle rate ci sono gli interessi dei prossimi due anni. Se chiudi oggi non li paghi.")],
  "Il debito di oggi è quanto valgono oggi le rate che mancano, al tasso del prestito.",
  "Il debito di oggi sono le 24 rate che mancano, riportate a oggi con il tasso del prestito. Un euro al mese per 24 mesi, allo 0,5%, oggi vale 22,56 €: 234,85 × 22,56 = 5.298 €."),
 nome("Ammortamento","**Ammortamento** vuol dire restituire un debito un po' alla volta. Se la rata è sempre uguale si chiama **francese**. Quello che devi ancora si chiama **debito residuo**.",
  [("la rata",r"\A{234{,}85}=\dfrac{\B{10.000}\times\C{0{,}005}}{1-1{,}005^{-\D{48}}}"),("con le lettere",r"\A{R}=\dfrac{\B{D}\cdot\C{i}}{1-(1+\C{i})^{-\D{n}}}"),("il debito dopo k rate",r"D_k=\A{R}\cdot\dfrac{1-(1+\C{i})^{-(\D{n}-k)}}{\C{i}}")],
  [("R","la rata"),("D","quanto ti prestano"),("i","il tasso di un mese: quello nominale dell'anno, diviso 12"),("n","quante rate sono"),("k","quante ne hai già pagate")],conto="Sono",
  esame=[("ammortamento francese, a rata costante","level-payment loan"),("quota interessi e quota capitale","interest portion and principal portion"),("debito residuo: quanto devi ancora","outstanding balance"),("debito estinto: quanto hai già restituito","principal repaid"),("piano di ammortamento","amortization schedule")],
  libri=(r"R=C_k+I_k","la rata è quota capitale più quota interessi. Nel francese la quota capitale, a ogni rata, si moltiplica per 1 + i: per questo \\(C_k=C_1(1+i)^{k-1}\\)"),
  regole=dict(anno=2026,x=["Un mutuo preso per comprare o ristrutturare un'abitazione si può chiudere prima, tutto o in parte, senza penali. Se è stato firmato prima del 2 febbraio 2007 per la prima casa, o del 3 aprile 2007 per le altre, una penale può ancora esserci.","Si può anche spostare in un'altra banca senza spese: è la portabilità, o surroga."],fonti=[GUIDA,TUB,ABI2007])),
 piana=d3("Devi 2.000 € all'1% al mese. A fine mese paghi una rata da 180 €. Quanto devi ancora?",[("1.840 €",1),("1.820 €","Hai tolto tutta la rata dal debito. Ma 20 € erano gli interessi del mese."),("1.838,20 €","Hai tolto la rata prima di contare gli interessi. Ma per tutto il mese dovevi 2.000 €.")],"Gli interessi del mese sono l'1% di 2.000 €: 20 €. Al debito vanno 180 − 20 = 160 €. Restano 1.840 €."),
 tosta=d3("Puoi pagare 300 € al mese per 5 anni. La banca chiede il 6% l'anno, cioè lo 0,5% al mese. Quanto puoi chiedere in prestito?",[("Circa 15.500 €",1),("18.000 €: 300 per 60","Questi sono tutti i soldi che restituisci. Dentro ci sono anche gli interessi."),("Circa 12.600 €: 18.000 meno il 30%","Hai tolto il 6% per cinque anni su tutta la cifra. Ma il debito scende a ogni rata.")],
  "Il prestito è il valore di oggi delle tue rate. Un euro al mese per 60 mesi, allo 0,5%, oggi vale 51,726 €: 300 × 51,726 = 15.518 €.","Quanto valgono oggi le tue 60 rate?"),
 fondo=[perche("Perché il debito che resta è il valore delle rate che mancano?",["rate uguali","il tasso i non cambia, e il regime è composto"],
   [(r"D_k=D(1+i)^k-R\,\dfrac{(1+i)^k-1}{i}","il debito cresciuto per k mesi, meno le rate pagate con i loro interessi"),(r"D=R\cdot\dfrac{1-(1+i)^{-n}}{i}","all'inizio il debito è il valore di oggi di tutte le rate"),(r"D_k=\dfrac{R}{i}\left[1-(1+i)^{-(n-k)}\right]","metti la seconda dentro la prima: i pezzi uguali si cancellano"),(r"D_k=R\cdot\dfrac{1-(1+i)^{-(n-k)}}{i}","è la formula di una rendita: le n − k rate che mancano")],
   "10.000 € al 6% in 48 rate, dopo 24 rate. Le due strade danno lo stesso debito.\n#il debito, cresciuto per 24 mesi|10.000 × 1,005^24|11.272 €\n#le rate pagate, con i loro interessi|234,85 × (1,005^24 − 1) ÷ 0,005|5.973 €\n#guardando indietro|11.272 − 5.973|5.299 €\n#guardando avanti: le rate che mancano|234,85 × (1 − 1,005^(−24)) ÷ 0,005|5.299 €","Se k = n non mancano rate, e il debito è zero.","La prima strada guarda indietro, e si chiama **retrospettiva**. L'ultima guarda avanti, e si chiama **prospettiva**."),
  quandono("Quando la rata non resta questa","Il conto vale se tasso, durata e rate non cambiano.",
   [("Il tasso è variabile","la rata si rifà sul debito che resta"),("Per un anno paghi solo interessi","il debito non scende: si chiama preammortamento"),("Restituisci tutto alla fine","ogni mese solo interessi, poi il debito intero: è l'ammortamento **americano**"),("Il tasso scritto è effettivo, non nominale","per un mese fai la radice dodicesima di 1 + r, e togli 1")],
   "Nell'americano di solito metti via ogni mese i soldi per la fine. Ogni mese ti escono \\(D\\,i+\\dfrac{D}{s}\\), con s della prima lezione. Se i soldi messi via rendono come il prestito, è proprio la rata francese:\n#gli interessi di un mese|10.000 × 0,5%|50 €\n#1 € al mese, dopo 48 mesi|(1,005^48 − 1) ÷ 0,005|54,0978 €\n#quanto metti via ogni mese|10.000 ÷ 54,0978|184,85 €\n#in tutto, ogni mese|50 + 184,85|234,85 €\nSe le rate sono più di una all'anno, nei libri la rendita si chiama **frazionata**. Il conto è lo stesso: tasso di un periodo, numero di periodi."),
  spiega(("Che cosa c'è dentro una rata?",["gli interessi del mese, contati sul debito che resta","una parte di debito che restituisci"]),
   ("Perché la parte di debito cresce ogni mese?",["la rata è fissa e gli interessi scendono","quello che risparmi di interessi va al debito"]),
   ("Quando la rata non basta?",["quando è più bassa degli interessi del mese","allora il debito cresce"]),
   ("Un prestito allo 0,5% al mese, a rata fissa. Nella prima rata la quota capitale, cioè la parte che toglie debito, è 184,85 €. Quanto è nella rata numero 25?",r"184{,}85\times1{,}005^{24}","208,36 €","Cresce dello 0,5% a ogni rata. Dalla prima alla venticinquesima sono 24 volte.\n#moltiplichi 24 volte per 1,005|1,005^24|1,12716\n#la quota capitale|184,85 × 1,12716|208,36 €"))],
 adesso="Gli interessi si pagano sul debito che resta, non su tutto il prestito.",scena=[['contratto','10.000 €'],['calendario','48 rate',1]],serve="Nu1.2.3",
 vero="Prendi un prestito, tuo o di qualcuno in famiglia. Debito che resta × tasso dell'anno ÷ 12: sono gli interessi della prossima rata. Controlla se nel piano c'è lo stesso numero.",
 fonti=[GUIDA])

# ------------------------------------------------------------------ 5. la stanza diversa: una trattativa
pv=lambda a,r,n,q:a+r*va(.005,n)/1.005**(q-1)
ck(pv(0,200,48,12),8061.43); ck(9000-8061.43,938.57); ck(200*48,9600)
for lim,top in(((1500,260,36,6),9835.97),((1000,200,48,6),9306.32),((3000,300,24,12),9407.5),((2000,240,36,6),9694.74)): ck(pv(*lim),top)
ck(60*va(.005,36),1972.26); ck(60*36,2160); ck(2160*.94,2030.4); ck(22*va(.01,24),467.35); ck(280*(1.01**-25+1.01**-26),434.51); ck(22*24,528); ck(va(.005,36),32.87)
L('Nu1',2,5,
 dict(k='patto',chi='Marco',cosa='auto',prezzo=9000,i=.005,
  x="Vendi la tua auto: vale 9.000 €. Hai un prestito al 6% l'anno, quindi un euro che arriva un mese prima ti fa risparmiare lo 0,5%. Qui facciamo finta che chi compra paghi sempre.",
  apre="Ciao! La tua auto mi piace. 9.000 € adesso non li ho, ma te ne do 9.600: 48 rate da 200 €, la prima tra un anno.",
  firma="Affare fatto: sono 600 € in più",conta="Aspetta, faccio due conti",
  dopofirma="Per fortuna non hai ancora firmato. Quei soldi arrivano un po' alla volta, tra uno e cinque anni. Guarda quanto valgono oggi, al tuo tasso.",
  dopoconta="Hai fatto bene. Quei soldi arrivano un po' alla volta, tra uno e cinque anni. Guarda quanto valgono oggi, al tuo tasso.",
  conto="#1 € al mese per 48 mesi: lo sai dalla lezione della rata||42,58 €\n#le rate da 200 €, se partissero tra un mese|200 × 42,58|8.516 €\n#ma partono 11 mesi più tardi|8.516 ÷ 1,005^11|8.061 €\n#+in meno dell'auto|9.000 − 8.061|939 €",
  consegna="Arriva ad almeno 9.000 € di oggi. I limiti di Marco li scopri provando.",ancora="Nuova partita: i limiti di Marco sono cambiati. Arriva ad almeno 9.000 € di oggi.",
  offerta=dict(a=0,r=200,n=48,q=12),leve=dict(a=dict(nome="Subito",min=0,max=3000,step=100),r=dict(nome="Ogni mese",min=100,max=400,step=10),n=dict(nome="Quante rate",opz=[12,24,36,48]),q=dict(nome="Prima rata tra",opz=[1,6,12])),
  limiti=[dict(a=1500,r=260,n=36,q=6),dict(a=1000,r=200,n=48,q=6),dict(a=3000,r=300,n=24,q=12),dict(a=2000,r=240,n=36,q=6)],pazienza=7,
  dice=dict(q="Così presto non posso. Cambio lavoro: la prima rata riesco a pagarla tra {q|mese|mesi}.",n="{n|rata|rate} sono troppe. Voglio finire in {m|rata|rate}.",
   r="{r|e0} al mese sono troppi: non arrivo alla fine del mese.",rq="Ci siamo quasi. {r|e0} al mese sono ancora un po' troppi.",a="{a|e0} subito non ce li ho.",aq="Subito ho quasi {a|e0}, ma non proprio tutti.",
   si="Mi sembra giusto. Firmiamo!",svelto="Ci sto! Firmo subito!",via="Mi sa che non ci troviamo. Ne guardo un'altra."),
  occhio="Oggi questa offerta vale {v|e0}: {9000-v|e0} meno dell'auto. Marco ha detto sì in fretta perché conviene a lui.",
  andato="Marco se n'è andato. Però adesso conosci qualche suo limite: riprova, e parti da lì.",
  quindi="Un'offerta a rate si pesa con il suo valore di oggi. Nell'offerta contano quattro cose: quanto arriva subito, quanto è la rata, quante rate sono e quando arriva la prima. La quinta è tua: il tasso dei tuoi soldi.",
  errore="Guardare quanto fa in tutto. Una rata lontana e una vicina hanno lo stesso numero scritto sopra, ma oggi non valgono uguale.",
  trucco="Prima di dire sì, chiediti: se mi dessero tutto adesso, quanti soldi sarebbero?"),
 diversa="La trattativa",invito="Vendi un'auto da 9.000 €. Ti offrono 48 rate da 200 €, la prima tra un anno. Accetti?",
 domanda=domanda("Vendi una bici da 2.000 €. Ti offrono 36 rate da 60 €, la prima tra un mese: 2.160 € in tutto. I tuoi soldi rendono lo 0,5% al mese, e un euro al mese per 36 mesi oggi vale 32,87 €. Che cosa fai?",
  [("Rifiuto: oggi valgono 1.972 €",1),("Accetto: sono 160 € in più del prezzo","In tutto sono di più, ma arrivano un po' alla volta, in tre anni. Riportale a oggi, poi confronta con 2.000."),("Accetto: 2.160 meno il 6% fa 2.030 €","Hai tolto il 6% una volta sola. Ma le rate arrivano in tre anni, non in uno.\n#il tuo conto|2.160 − 2.160 × 6%|2.030,40 €")],
  "Riporta le rate a oggi: 60 × 32,87.","Oggi valgono meno della bici. Puoi chiedere una rata un po' più alta, oppure qualcosa subito.",
  passi=[["Quanto valgono oggi le 36 rate","Ogni euro di rata, visto da oggi, ne vale 32,87.\n#le rate da 60 €|60 × 32,87|1.972 €\n#in meno del prezzo|2.000 − 1.972|28 €"],["Da dove esce 32,87","È la fila senza fine, meno la parte che viene dopo.\n#1 € al mese, senza fine|1 ÷ 0,005|200 €\n#la parte dopo 36 mesi|200 ÷ 1,005^36|167,13 €\n#restano 36 mesi|200 − 167,13|32,87 €"],["Quale rata chiedere","Quella che, vista da oggi, vale 2.000 €. Quante volte ci sta 32,87?\n#la rata giusta|2.000 ÷ 32,87|60,85 €"]]),
 piana=d3("Ti offrono 1.000 € adesso oppure 1.030 € tra un anno. I tuoi soldi rendono il 5% l'anno. Che cosa scegli?",[("1.000 € adesso",1),("1.030 € tra un anno: sono di più","Ma i tuoi 1.000 €, intanto, rendono.\n#dopo un anno|1.000 × 1,05|1.050 €"),("È uguale: 30 € sono gli interessi di un anno","Gli interessi di un anno sono di più.\n#il 5% di 1.000 €|1.000 × 5%|50 €")],"Se li prendi subito e li metti via, tra un anno ne hai di più dei 1.030.",
  passi=[["Porta le due cifre alla stessa data","I 1.030 € arrivano tra un anno. Allora guarda quanti sono i 1.000 € tra un anno.\n#con gli interessi|1.000 × 1,05|1.050 €\n#in più dell'altra offerta|1.050 − 1.030|20 €"]]),
 tosta=d3("Vendi una moto: 24 rate da 280 €, la prima tra un mese. Il compratore può aggiungere una cosa sola. I tuoi soldi rendono l'1% al mese. Che cosa vale di più, oggi?",[("500 € subito, alla firma",1),("22 € in più su ogni rata: 528 in tutto","In tutto sono di più, ma arrivano un po' alla volta, per due anni. Oggi valgono meno di 500 €."),("Altre due rate alla fine: 560 in tutto","In tutto sono di più, ma arrivano tra più di due anni. Oggi valgono meno di 500 €.")],
  "Quello che arriva subito vale quanto c'è scritto. Le altre due proposte in tutto fanno di più, ma arrivano tardi.","Riporta ogni proposta a oggi. Quale non ha bisogno di nessun conto?",
  passi=[["500 € subito valgono 500 €","Li hai in mano oggi: non c'è niente da riportare."],["22 € in più al mese ne valgono 467","Quanto vale oggi 1 € al mese per 24 mesi, all'1%? Poi moltiplichi.\n#1 € al mese, senza fine|1 ÷ 0,01|100 €\n#la parte dopo 24 mesi|100 ÷ 1,01^24|78,76 €\n#restano 24 mesi|100 − 78,76|21,24 €\n#con 22 € al mese|22 × 21,24|467 €"],["Due rate in più, alla fine, ne valgono 435","Arrivano dopo 25 e dopo 26 mesi. Dividi per 1,01, una volta per ogni mese di attesa.\n#la numero 25|280 ÷ 1,01^25|218,34 €\n#la numero 26|280 ÷ 1,01^26|216,17 €\n#+insieme|somma|434,51 €"]]),
 fondo=[],adesso="Di un'offerta guardo quanto vale oggi, non quanto fa in tutto.",scena=[['auto','9.000 €'],['telefono','ti scrive Marco',1]],serve="Nu1.2.3",
 vero="Alla prossima offerta a rate, tua o di altri, scrivi quattro numeri: quanto subito, quanto al mese, per quanti mesi, da quando. Se ne manca uno, chiedilo.")

# ------------------------------------------------------------------ 6. quanto durano
q3=1.0025; ck(-math.log(1-100000*.0025/500)/math.log(q3),277.6,.05); ck(100000/500/12,16.67); ck(277.6/12,23.13); ck(100000*.0025,250); ck(100000*q3**180-500*(q3**180-1)/.0025,43256.7,1); ck(43257*.0025,108.14)
for R,m in((1000,115.2),(700,177),(400,392.8)): ck(-math.log(1-250/R)/math.log(q3),m,.06)
ck(-math.log(1-1000*.1/200)/math.log(1.1),7.27); ck(-math.log(1-8000*.0075/200)/math.log(1.0075),47.73); ck(8000*1.09/200,43.6); ck(1200*1.01-100,1112); ck(1100*1.01,1111); ck(100000/400,250)
L('Nu1',2,6,
 scommetti("Hai 100.000 € da parte, che rendono il 3% l'anno. Alla fine di ogni mese ne prendi 500. Qui non contiamo tasse e prezzi che salgono.","Per quanto tempo bastano?",
  ["Quasi 17 anni","Circa 23 anni","Per sempre"],1,
  "Ventitré anni, non diciassette. Mentre ne prendi una parte, tutti gli altri continuano a rendere.",esito="Bastano per"),
 guarda(fig('linee',x=[0,24],s=[["","m","max(0,100000*1.0025^(12*x)-500*(1.0025^(12*x)-1)/0.0025)"],["","n","max(0,100000-6000*x)"]],y=[0,106000],yl=[["100000","100.000 €"]],xl=[["0","oggi"],["16.67","quasi 17"],["23.13","23 anni"]],leg=[['m','se rendono il 3%'],['n','se stanno fermi']]),None,None),
 fai('abbina',"","","Da 1.000 a 500 € al mese prendi la metà, ma i soldi durano più del doppio. A 250 € prendi solo gli interessi, e non finiscono mai.",
  coppie=[["1.000 € al mese","Meno di 10 anni","115 mesi: prendi molto più di quello che rendono."],["700 € al mese","Quasi 15 anni","177 mesi."],["500 € al mese","Circa 23 anni","278 mesi. Il primo mese metà sono interessi, poi sempre meno."],["400 € al mese","Quasi 33 anni","393 mesi."],["250 € al mese","Per sempre","Sono proprio gli interessi del mese: i 100.000 € non si toccano."]]),
 domanda("Con 100.000 € al 3% l'anno, prendendone 500 al mese, i soldi durano circa 23 anni. Una coppia ha 200.000 €, sempre al 3%, e ne prende 1.000 al mese. Quanto le durano?",
  [("23 anni anche a loro",1),("46 anni: hanno il doppio dei soldi","Hanno il doppio, ma prendono anche il doppio. Le due cose si pareggiano."),("Meno di 12 anni: prendono il doppio","Prendono il doppio, ma hanno anche il doppio dei soldi, che rendono il doppio.")],
  "Immagina di dividere tutto in due parti uguali: soldi e prelievo.",
  "È come avere due volte lo stesso caso: 100.000 € e 500 al mese. Conta quale parte prendi: lo 0,5% al mese in tutti e due i casi."),
 nome("Numero di rate","È la formula della rata, girata: sai quanti soldi ci sono e quanto prendi, e cerchi **quanti mesi**. Il numero dei mesi sta in alto, all'**esponente**. Per tirarlo giù serve il **logaritmo**.",
  [("100.000 € al 3%, 500 al mese",r"\A{277{,}6}=-\dfrac{\ln\left(1-\frac{\B{100.000}\times\C{0{,}0025}}{\D{500}}\right)}{\ln 1{,}0025}"),("con le lettere",r"\A{n}=-\dfrac{\ln\left(1-\frac{\B{D}\cdot\C{i}}{\D{R}}\right)}{\ln(1+\C{i})}")],
  [("n","quanti mesi durano i soldi"),("D","i soldi che hai all'inizio"),("i","il tasso di un mese"),("R","quanto prendi ogni mese"),(r"\ln","il logaritmo: trova l'esponente. Sulla calcolatrice è il tasto ln")],"277,6 mesi: 277 prelievi interi e uno più piccolo.",
  esame=[("numero delle rate, durata della rendita","number of periods"),("prendere ogni mese una cifra dal capitale","systematic withdrawals; per le pensioni, income drawdown")]),
 piana=d3("Hai 1.200 € che rendono l'1% al mese. Alla fine del mese ne prendi 100. Quanto resta?",[("1.112 €",1),("1.100 €","Hai dimenticato gli interessi del mese: 12 €."),("1.111 €","Hai tolto i 100 € prima di contare gli interessi. Ma sono rimasti lì tutto il mese.")],"1.200 + 12 di interessi − 100 = 1.112 €."),
 tosta=d3("Devi 8.000 € al 9% l'anno, cioè lo 0,75% al mese. Paghi 200 € al mese. Quante rate ti servono per finire?",[("48",1),("40: 8.000 diviso 200","Così non conti gli interessi: solo il primo mese sono 60 €."),("44: aggiungo il 9% e divido per 200","Il 9% l'hai aggiunto una volta sola, ma il debito dura quattro anni.")],
  "8.000 × 0,0075 ÷ 200 = 0,3. Poi −ln(0,7) ÷ ln(1,0075) = 47,7: sono 47 rate intere e un'ultima più piccola.","Il primo mese, quanti dei 200 € vanno al debito?"),
 fondo=[perche("Come si tira fuori n dall'esponente?",["prendi ogni mese la stessa cifra R","R è più alta degli interessi del primo mese"],
   [(r"D=R\cdot\dfrac{1-(1+i)^{-n}}{i}","i soldi di oggi sono il valore di oggi di tutti i prelievi"),(r"(1+i)^{-n}=1-\dfrac{D\,i}{R}","lascia da sola la potenza"),(r"-n\,\ln(1+i)=\ln\left(1-\dfrac{D\,i}{R}\right)","il logaritmo porta giù l'esponente"),(r"n=-\dfrac{\ln\left(1-\frac{D\,i}{R}\right)}{\ln(1+i)}","dividi")],
   "Con 100.000 € allo 0,25% al mese, e 500 € presi ogni mese:\n#D per i, diviso R|100.000 × 0,0025 ÷ 500|0,5\n#1 meno quel numero|1 − 0,5|0,5\n#quanti mesi|−ln(0,5) ÷ ln(1,0025)|277,6","Se R è uguale agli interessi, dentro il logaritmo c'è zero. Il numero non esiste: i soldi non finiscono."),
  quandono("Perché nella vita vera possono finire prima","Il conto usa un tasso fisso e una cifra fissa.",
   [("I prezzi salgono","per comprare le stesse cose devi prendere di più ogni anno"),("I primi anni vanno male","quello che prendi non può più recuperare"),("Ci sono tasse sugli interessi","il tasso vero è più basso di quello scritto"),("Viene un numero con la virgola","conta le rate intere, poi calcola l'ultima da sola")],
   "Se i prezzi salgono del 2% l'anno e i soldi rendono il 3%, conta quello che resta. Con 500 € di oggi al mese:\n#i prezzi, in un mese|1,02^(1 ÷ 12) − 1|0,1652%\n#il tasso di un mese, tolti i prezzi|1,0025 ÷ 1,001652 − 1|0,0847%\n#per sempre ne servirebbero|500 ÷ 0,000847|590.319 €\n#te ne mancano|590.319 − 100.000|490.319 €\n#quanti mesi|ln(590.319 ÷ 490.319) ÷ ln(1,000847)|219,2\n#in anni|219,2 ÷ 12|18,3\nSenza i prezzi erano 23,1."),
  spiega(("Che cosa decide quanto durano i soldi?",["quale parte ne prendi ogni volta","quanto rendono"]),
   ("Perché durano più della divisione?",["quelli che restano continuano a rendere","ogni mese gli interessi ne rimettono un po'"]),
   ("Quando non finiscono mai?",["quando prendi solo gli interessi, o meno"]),
   ("Hai 50.000 € che rendono lo 0,3% al mese. Quanto puoi prendere al mese, senza toccarli mai?",r"50.000\times0{,}003","150 €","Sono gli interessi di un mese. Un euro in più, e prima o poi finiscono.\n#lo 0,3% di 50.000 €|50.000 × 0,3%|150 €"))],
 adesso="Quelli che non prendo continuano a rendere, e i soldi durano di più.",scena=[['salvadanaio','100.000 €'],['mesi','500 al mese',1]],serve="Nu1.2.4",
 vero="Il 3% l'anno è lo 0,25% al mese: 1 € ogni 400. Dividi per 400 quello che hai da parte: è quanto potresti prendere ogni mese senza toccarlo, prima di tasse e prezzi che salgono.")
im=1.0025/1.02**(1/12)-1; ck(im,.000847,.000001); ck(-math.log(1-100000*im/500)/math.log(1+im),219.2,.1); ck(-math.log(1-100000*im/500)/math.log(1+im)/12,18.3,.05)

# ------------------------------------------------------------------ 7. storia vera: il tasso nascosto
B7=1193248.20; ck(B7*va(.08,25)/1.08**10,5900000,1); ck(5.9*1.08**11,13.76); ck(5.9*1.08**11-B7/1e6,12.56); ck(12.56*.08,1.0,.01); ck(B7*25,29831205); ck(B7/1.08**11,511764,1); ck(B7/1.08**35,80705,1); ck(B7*va(.15,25)/1.15**10/1e6,1.91)
ck(60/1.1+60/1.21,104.13); ck(60/1.15+60/1.15**2,97.54); t7=tir([(0,-100),(1,60),(2,60)],0,1); ck(t7,.1307,.0001)
j7=tir([(0,-1200)]+[(k,110) for k in range(1,13)],0,.2); ck(j7,.015,.0001); ck((1+j7)**12-1,.195,.001)
for R,n,g in((52,12,.076),(26.5,24,.058)): ck((1+tir([(0,-600)]+[(k,R) for k in range(1,n+1)],0,.2))**12-1,g,.0006)
ck(1000*1.1**2,1210); ck(1000/950-1,.0526,.0001)
L('Nu1',2,7,
 stima("Nel 2000 la squadra di baseball dei New York Mets deve 5,9 milioni di dollari a un suo ex giocatore, Bobby Bonilla. Si accordano così: niente fino al 2011, poi 1,19 milioni ogni 1° luglio, per 25 anni. In tutto quasi 30 milioni.","Che tasso c'è dentro, all'anno?",0,40,1,8,2,"%",
  "L'8%. Il primo pagamento arriva dopo undici anni, l'ultimo dopo trentacinque.",esito="Il tasso è"),
 guarda(fig('linee',x=[2000,2035],s=[["","c","se(x<2011,5.9*1.08^(x-2000),5.9*1.08^(x-2000)-1.1932482*(1.08^(x-2010)-1)/0.08)"]],y=[0,16],punti=[["2000",0,"5,9 milioni"],["2010.99",0,"13,8"],["2035",0,"zero"]],xl=[["2000","2000"],["2011","2011"],["2035","2035"]],leg=[['c','quanto deve la squadra, in milioni di dollari']]),None,None),
 fai('leva',"","","Con l'8% i 25 pagamenti, visti dal 2000, valgono 5,9 milioni: proprio il debito. Con il 15% ne varrebbero solo 1,9.",
  leva=dict(nome="Tasso all'anno",min=0,max=20,step=1,da=2,u='p',calc=dict(v="1.1932482*va(x/100,25)/(1+x/100)^10"),val=[["I 25 pagamenti","v","n1"],["Il debito","5.9","n1"]],ok="abs(v-5.9)<0.01",a=8,
   fig=barre([["Il debito, nel 2000",[["5.9",'n']],"5,9 milioni"],["I 25 pagamenti, visti dal 2000",[["v",'m']],"{v|n1} milioni"]],max=30))),
 domanda("Un divano costa 1.200 €. Il negozio propone 12 rate da 110 €, la prima tra un mese: 1.320 € in tutto, il 10% in più. Che tasso è davvero, in un anno?",
  [("Quasi il 20%",1),("Il 10%","Varrebbe se tenessi i 1.200 € per un anno intero. Ma ne restituisci un po' ogni mese."),("Circa il 5%, perché restituisco a rate","È il contrario: se tieni i soldi per meno tempo, lo stesso costo pesa di più.")],
  "Per quanto tempo, in media, hai in mano quei soldi?",
  "In media li tieni sei mesi e mezzo, non dodici. Stesso costo in metà tempo: il tasso quasi raddoppia. Il conto esatto dà quasi l'1,5% al mese: in un anno il 19,5%."),
 nome("Tasso interno di rendimento","È il tasso che fa valere uguale quello che ricevi e la fila dei pagamenti. La sigla è **TIR**. In un prestito, contando anche le spese, è il **TAEG**. Di solito non c'è una formula: si prova un tasso e si corregge.",
  [("Bonilla, in milioni",r"{\B{5{,}9}=\dfrac{\C{1{,}19}}{(1+\A{0{,}08})^{\D{11}}}+\dots+\dfrac{\C{1{,}19}}{(1+\A{0{,}08})^{\D{35}}}}"),("con le lettere",r"\B{V}=\sum_{k=1}^{n}\dfrac{\C{R_k}}{(1+\A{x})^{\D{t_k}}}")],
  [("x","il tasso che cerchi"),("V","quanto ricevi all'inizio"),("R_k","il pagamento numero k"),("t_k","dopo quanti anni arriva"),("n","quanti pagamenti sono"),(r"\sum","la somma di tutti i pagamenti")],conto="Il tasso è",
  esame=[("tasso interno di rendimento, TIR","internal rate of return, IRR"),("tasso annuo effettivo globale, TAEG","annual percentage rate of charge, APRC"),("per approssimazioni: bisezione, interpolazione lineare","trial and error: bisection, linear interpolation")]),
 piana=d3("Ti prestano 1.000 €. Tra due anni ne restituisci 1.210, tutti insieme. Che tasso è, all'anno?",[("Il 10%",1),("Il 10,5%","Hai diviso il 21% per due. Ma il secondo anno paghi interessi anche su quelli del primo."),("Il 21%","È quanto paghi in più in due anni, non in uno.")],"1.000 × 1,10 = 1.100. Poi 1.100 × 1,10 = 1.210 €. È il 10% ogni anno."),
 tosta=d3("Un telefono da 600 €. Con la prima offerta paghi 12 rate mensili da 52 €: 624 in tutto. Con la seconda 24 rate mensili da 26,50 €: 636 in tutto. La prima rata è sempre tra un mese. Quale offerta ha il tasso più alto?",[("La prima",1),("La seconda: costa 12 € in più","Costa di più in tutto, ma tieni i soldi quasi il doppio del tempo."),("È quasi uguale: cambia solo la durata","La durata decide proprio il tasso: lo stesso costo in meno tempo è un tasso più alto.")],
  "Nella prima paghi 24 € e tieni i soldi in media sei mesi e mezzo: è il 7,6% l'anno. Nella seconda ne paghi 36, ma li tieni in media dodici mesi e mezzo: è il 5,8%.","Per quanto tempo tieni i soldi, in media, nelle due offerte?"),
 fondo=[perche("Come si trova un tasso che non si può isolare?",["prima ricevi, poi paghi","i soldi cambiano verso una volta sola"],
   [(r"f(x)=\sum_{k=1}^{n}\dfrac{R_k}{(1+x)^{t_k}}-V","quanto valgono i pagamenti, meno quello che hai ricevuto"),(r"f(0)=\sum_{k=1}^{n}R_k-V>0","con il tasso a zero è quanto restituisci in più"),(r"x\uparrow\ \Rightarrow\ f(x)\downarrow","se il tasso sale, ogni pagamento futuro vale meno"),(r"f(a)>0>f(b)\ \Rightarrow\ a<x<b","se tra a e b il segno cambia, il tasso sta lì in mezzo: dividi a metà e riprova. È la **bisezione**")],
   "Bonilla, in milioni di dollari. Con il 7% i pagamenti valgono troppo, con il 9% troppo poco: il tasso sta in mezzo.\n#con il 7% valgono|1,193 × (1 − 1,07^(−25)) ÷ 0,07 ÷ 1,07^10|7,07\n#in più del debito|7,07 − 5,9|1,17\n#con il 9% valgono|1,193 × (1 − 1,09^(−25)) ÷ 0,09 ÷ 1,09^10|4,95\n#in meno del debito|5,9 − 4,95|0,95","Se f(0) è già zero, il tasso è zero: restituisci quello che hai avuto.","Siccome f scende sempre, di tassi così ce n'è uno solo."),
  quandono("Quando il TIR inganna","Il TIR è un numero solo, e certe cose non le dice.",
   [("Prima paghi, poi ricevi, poi paghi ancora","possono esserci due tassi, o nessuno"),("Confronti 500 € e 50.000 €","non dice quanti euro costano"),("Le rate sono mensili","trovi il tasso di un mese: per l'anno fai 1 + i alla dodicesima, e togli 1"),("Ci sono spese all'inizio","toglile da quello che ricevi: così trovi il TAEG")],
   "Per confrontare il prezzo di due prestiti guarda il TAEG. Poi controlla di riuscire a pagare la rata. Quanti euro paghi in tutto, da solo, non dice quale costa meno."),
  spiega(("Che cos'è il tasso nascosto?",["il tasso che fa valere uguali i soldi ricevuti e i pagamenti","si trova provando"]),
   ("Perché restituire cinque volte tanto può essere solo l'8%?",["perché passano tanti anni","ogni anno l'8% si aggiunge anche sugli interessi"]),
   ("Quando il TIR può essere due numeri diversi?",["quando i soldi cambiano verso più di una volta"]),
   ("Ricevi 950 € e ne restituisci 1.000 tra un anno. Che tasso è?",r"\dfrac{1.000}{950}-1","5,26%","Gli interessi si confrontano con i 950 € che hai avuto, non con 1.000.\n#gli interessi|1.000 − 950|50 €\n#sui 950 € ricevuti|50 ÷ 950|5,26%"))],
 adesso="Conta il tasso, non quante volte restituisco la cifra.",scena=[['contratto','5,9 milioni'],['calendario','ogni 1° luglio',1]],serve="Nu1.2.4",storia="Storia vera, dal 2000 al 2035",
 vero="Trova un'offerta in 12 rate. Dividi quanto paghi in più per la cifra prestata, poi raddoppia, perché i soldi li tieni in media mezzo anno. È una stima veloce del tasso vero.",
 fonti=[("ESPN e Associated Press, dicembre 2026","https://www.espn.com/mlb/story/_/id/50678462/carson-benge-aj-ewing-get-mets-deferred-money-2050"),("CBS Sports, luglio 2026","https://www.cbssports.com/mlb/news/bobby-bonilla-day-why-the-mets-still-owe-former-mlb-all-star-more-than-1m-per-year-on-july-1/")])
ck(B7*va(.07,25)/1.07**10/1e6-5.9,1.17); ck(B7*va(.09,25)/1.09**10/1e6-5.9,-.95)

# ------------------------------------------------------------------ 8. pagamenti che crescono
F8=1000*(1.05**30-1.03**30)/.02; ck(F8,94734,.1); ck(1000*1.03**29,2356.57); ck(1000*fv(.03,30),47575.42); ck(47575.42-30000,17575.42); ck(94734-66438.85,28295.15); ck(28295.15-17575.42,10719.73); ck(1000*1.05**30,4321.94); ck(1000*1.03**30,2427.26); ck((4321.94-2427.26)/.02,94734); ck(66438.85*1.03,68432.02); ck(94734/66438.85,1.426,.001)
ck(100*(1.44-1.21)/.1,230); ck(1500*fv(.05,30),99658.27); ck(99658-94734,4924); ck(47575-45000,2575); ck(12000/.03*(1-(1.02/1.05)**10),100657.27); ck(12000*va(.05,10),92660.82); ck(12000*fv(.02,10),131396.65); ck(1000*1.1+1100,2200)
A8=(1+.04/12)**72; S8=(A8-1)/(.04/12)
def giri(c):
    T_=0; v=100
    for x in c: v+=60*x; T_=T_*A8+v*S8
    return T_
ck(giri((1,1,0,0,0)),139983,1); ck(giri((1,0,1,0,0)),129983,1); ck(giri((1,1,1,1,1)),174858,1)
CR="(1+0.04/12)^72"; SV=lambda v:f"T*{CR}+{v}*({CR}-1)/(0.04/12)"
via=["Lo metto via",dict(v="v+60",T=SV("(v+60)")),"Adesso versi {v|e0} al mese, e alla fine dei sei anni hai {T|e0}."]; mio=["Lo tengo per me",dict(p="p+1",T=SV("v")),"60 € in più al mese per te. Continui a versare {v|e0}, e alla fine dei sei anni hai {T|e0}."]
L('Nu1',2,8,
 stima("Versi 1.000 € alla fine di ogni anno, per trent'anni, al 5%: trovi 66.439 €. Adesso ogni anno versi il 3% in più dell'anno prima: 1.000, poi 1.030, poi 1.061, e così via.","Quanto trovi, alla fine?",60000,130000,1000,94734,6000,"€",
  "94.734 €. L'ultimo anno versi 2.357 €, più del doppio del primo.",esito="Trovi"),
 guarda(fig('colonne',n=["1","30"],s=[["","n","1000"],["","m","1000*1.03^(t-1)-1000"]],xl=[["1","1° anno"],["30","30°"]],leg=[['n','1.000 € ogni anno'],['m','gli aumenti del 3%']]),None,None),
 fai('simula',"","","Un aumento messo via subito rende per trent'anni. Uno messo via dopo 24 anni rende solo per sei. Se ne vuoi tenere qualcuno per te, tieni gli ultimi.",
  simula=dict(stato=dict(v=100,T=0,p=0),mostra=[["Versi al mese","v","e0"],["Aumenti per te","p","n0"]],fig=dict(v="T",u="e0",min=0,max=180000),cade=["T<0",""],ok="p>=3 & T>=135000",no="Non ci siamo: servono 3 aumenti per te e almeno 135.000 € alla fine. Un indizio: un aumento messo via presto rende per più anni.",turni=[
   dict(t="Primo aumento",b="6 anni",x="Lo stipendio sale di 60 € al mese. Da adesso in poi, che cosa ne fai?",opz=[via,mio]),
   dict(t="Secondo aumento",b="12",x="Altri 60 € al mese. Mancano 24 anni alla fine.",opz=[via,mio]),
   dict(t="Terzo aumento",b="18",x="Altri 60 € al mese. Mancano 18 anni.",opz=[via,mio]),
   dict(t="Quarto aumento",b="24",x="Altri 60 € al mese. Mancano 12 anni.",opz=[via,mio]),
   dict(t="Ultimo aumento",b="30",x="Altri 60 € al mese. Mancano solo sei anni.",opz=[via,mio])])),
 domanda("Per trent'anni, al 5%, puoi scegliere: 1.500 € ogni anno, sempre uguali, oppure 1.000 € il primo anno e poi il 3% in più ogni anno. Con 1.000 € fissi troveresti 66.439 €, con gli aumenti 94.734. Con quale scelta trovi di più?",
  [("1.500 € fissi, per poco",1),("Gli aumenti: alla fine verso 2.357 € l'anno","I versamenti più grossi sono gli ultimi, e hanno pochi anni per rendere."),("Gli aumenti: in tutto verso di più","È vero, versi 47.575 € invece di 45.000. Ma li versi più tardi.")],
  "Con 1.500 € fissi trovi una volta e mezza quello che trovi con 1.000.",
  "66.439 × 1,5 = 99.658 €: quasi 5.000 in più, anche se in tutto versi 2.575 € in meno. I soldi messi all'inizio rendono per più anni."),
 nome("Rendita che cresce","È una fila di pagamenti che salgono ogni volta della stessa percentuale. In matematica si dice che crescono in **progressione geometrica**.",
  [("con il 3% in più ogni anno",r"\A{94.734}=\B{1.000}\times\dfrac{1{,}05^{30}-1{,}03^{30}}{\C{0{,}05}-\D{0{,}03}}"),("con le lettere, alla fine",r"\A{F}=\B{C}\cdot\dfrac{(1+\C{r})^n-(1+\D{g})^n}{\C{r}-\D{g}}"),("vista da oggi",r"V=\dfrac{\B{C}}{\C{r}-\D{g}}\left[1-\left(\dfrac{1+\D{g}}{1+\C{r}}\right)^{n}\right]")],
  [("F","quanto trovi alla fine"),("V","quanto vale oggi tutta la fila"),("C","il primo versamento, alla fine del primo anno"),("r","il tasso"),("g","di quanto cresce ogni volta il versamento"),("n","quanti versamenti fai")],conto="Trovi",
  esame=[("rendita in progressione geometrica","growing annuity"),("rendita in progressione aritmetica: cresce ogni volta degli stessi euro","increasing annuity")]),
 piana=d3("Alla fine di quest'anno versi 1.000 €, alla fine del prossimo 1.100. Rendono il 10%. Quanto hai subito dopo il secondo versamento?",[("2.200 €",1),("2.310 €","Hai fatto rendere anche il secondo versamento. Ma l'hai appena messo."),("2.100 €","Hai sommato i due versamenti. Il primo però ha già reso per un anno: 100 €.")],"1.000 × 1,10 = 1.100 €, più i 1.100 appena versati: 2.200 €."),
 tosta=d3("Il primo affitto di un locale arriva tra un anno: 12.000 €. Poi sale del 2% ogni anno. Al 5%, quanto valgono oggi i primi dieci affitti?",[("Circa 100.700 €",1),("Circa 92.700 €","È il valore senza gli aumenti: 12.000 € fissi per dieci anni."),("Circa 131.400 €","È la somma di tutti gli affitti, senza riportarli a oggi.")],
  "Ogni affitto cresce del 2% e va riportato a oggi al 5%. 1,02 ÷ 1,05 alla decima fa 0,74836. Poi 12.000 ÷ 0,03 × (1 − 0,74836) = 100.656 €.","Usa la formula vista da oggi: C = 12.000, r = 5%, g = 2%."),
 fondo=[perche("Da dove esce la differenza tra due potenze?",["ogni versamento cresce della stessa percentuale g","r e g sono diversi"],
   [(r"C\,(1+r)^{n-1}","quanto diventa alla fine il primo versamento: cresce per n − 1 anni"),(r"q=\dfrac{1+g}{1+r}","alla fine ogni versamento vale il precedente per q: parte più alto della percentuale g, ma cresce per un anno in meno"),(r"F=C\,(1+r)^{n-1}\cdot\dfrac{1-q^{n}}{1-q}","somma di n pezzi che si moltiplicano sempre per q"),(r"F=C\cdot\dfrac{(1+r)^n-(1+g)^n}{r-g}","metti q al suo posto e semplifica")],
   "Con i tre versamenti della spiegazione: 1.000 €, il 5% e il 3%.\n#il primo versamento, alla fine|1.000 × 1,05^2|1.102,50 €\n#q|1,03 ÷ 1,05|0,98095238\n#la somma dei tre pezzi|1.102,50 × (1 − 0,98095238^3) ÷ (1 − 0,98095238)|3.244,90 €\n#con la formula|1.000 × (1,05^3 − 1,03^3) ÷ (0,05 − 0,03)|3.244,90 €","Se g = r la frazione diventa 0 diviso 0. Allora i pezzi sono tutti uguali: n × C × (1 + r) alla n − 1.","Se g è più alto di r la formula vale lo stesso: con un numero finito di pagamenti la somma si ferma. Senza fine, no."),
  quandono("Quando la formula è un'altra","Funziona se l'aumento è sempre la stessa percentuale.",
   [("Ogni anno 50 € in più, non il 3%","è una progressione **aritmetica**: la formula è qui sotto"),("Il primo versamento è subito","moltiplica per 1 + r"),("L'aumento è uguale al tasso","alla fine trovi n × C × (1 + r) alla n − 1"),("Non finisce mai","visto da oggi vale C ÷ (r − g), e solo se g è più basso di r")],
   "Se ogni volta aggiungi Δ euro, alla fine trovi \\(C\\,s+\\dfrac{\\Delta}{r}\\,(s-n)\\), con s della prima lezione. Per esempio 1.000 €, e 50 in più ogni anno, per trent'anni al 5%:\n#s, dalla prima lezione|(1,05^30 − 1) ÷ 0,05|66,4388\n#i 1.000 € fissi|1.000 × 66,4388|66.439 €\n#gli aumenti|50 ÷ 0,05 × (66,4388 − 30)|36.439 €\n#in tutto|66.439 + 36.439|102.878 €\nSe i numeri cambiano senza una regola, porti ogni pagamento alla stessa data e sommi."),
  spiega(("Che cos'è una rendita che cresce?",["una fila di pagamenti che salgono sempre della stessa percentuale"]),
   ("Perché un piccolo aumento pesa tanto?",["resta in tutti i versamenti che vengono dopo","e quei versamenti rendono"]),
   ("Quando 1.500 € fissi battono 1.000 € che crescono del 3%?",["quando gli anni non sono troppi: al 5%, fino al trentacinquesimo","quando il tasso è molto più alto degli aumenti"]),
   ("500 € alla fine del primo anno, poi il 4% in più ogni anno. Dieci anni al 6%. Quanto trovi?",r"500\times\dfrac{1{,}06^{10}-1{,}04^{10}}{0{,}06-0{,}04}","7.765 €","Ecco come si fa.\n#500 € al 6%, per dieci anni|500 × 1,06^10|895,42 €\n#500 € al 4%|500 × 1,04^10|740,12 €\n#la distanza, divisa per 0,02|(895,42 − 740,12) ÷ 0,02|7.765 €\n#con 500 € sempre uguali|500 × (1,06^10 − 1) ÷ 0,06|6.590 €"))],
 adesso="Un aumento piccolo resta in tutti i versamenti dopo, e alla fine pesa.",scena=[['calendario','1.000 €'],['scala','+3% ogni anno',1]],serve="Nu1.2.1",
 vero="Se hai un versamento automatico, scegli un giorno dell'anno in cui alzarlo un po', per esempio quando cambia lo stipendio. Il 3% di 100 € sono 3 €.")
ck(1000*fv(.05,30)+50/.05*(fv(.05,30)-30),102877.7,.1); ck(sum((1000+50*k)*1.05**(29-k) for k in range(30)),102877.7,.1); assert 1500*fv(.05,35)>1000*(1.05**35-1.03**35)/.02 and 1500*fv(.05,36)<1000*(1.05**36-1.03**36)/.02; ck(sum(1000*1.03**(k-1)-1000 for k in range(21,31))/17575.42,.61,.01)
ck(500*(1.06**10-1.04**10)/.02,7765.09); ck(500*fv(.06,10),6590.4); ck((1.02/1.05)**10,.74836,.00001); ck(12000/.03*(1-.74836),100656)

# ------------------------------------------------------------------ 9. italiano e francese
D9=120000; i9=.04/12; R9=rata(D9,i9,240); ck(R9,727.18); ck(R9*240,174522.33); ck(R9*240-D9,54522.33); ck(D9*i9*241/2,48200); ck(54522-48200,6322); ck(D9/240,500); ck(D9*i9,400); ck(500*(1+i9),501.67); ck(residuo(D9,i9,240,120),71823.34); ck(sum((500+(D9-500*(k-1))*i9)/(1+i9)**k for k in range(1,241)),D9)
ck(500+(D9-500*60)*i9,800); ck(1000+(24000-12000)*.005,1060); ck(1000+24000*.005,1120); ck(1000+11000*.005,1055); ck(500+60,560); ck(60/1.1+55/1.21,100); ck(57.62*2-100,15.24); ck(6000*.01*13/2,390)
L('Nu1',2,9,
 scommetti("Due mutui da 120.000 € al 4%, per 20 anni. Nel primo la rata è sempre 727 €. Nel secondo parte da 900 € e scende ogni mese. Con il secondo, in tutto, paghi 6.322 € di interessi in meno.","Visto da oggi, al tasso del mutuo, quale dei due costa meno?",
  ["Il secondo, di 6.322 €","Il primo: la rata è più bassa","Nessuno dei due"],2,
  "Il prezzo dei soldi è lo stesso: il 4%. Nel secondo paghi meno interessi perché restituisci prima.",esito="La risposta"),
 guarda(fig('linee',x=[1,240],s=[["","a","727.18"],["","m","500+(120000-500*(x-1))*0.04/12"]],y=[0,1000],punti=[["1",1,"900 €"],["240",1,"502 €"],["60",0,"727 €"]],xl=[["1","1ª rata"],["240","240ª"]],leg=[['a','rata sempre uguale'],['m','rata che scende']]),None,None),
 fai('secchi',"","","Cambia quando restituisci il debito. Il tasso è lo stesso, quindi anche il prezzo.",
  secchi=["Francese","Italiano","Tutti e due"],scene=[
   ["La rata è sempre uguale",0,"Nel francese la rata non cambia mai, se il tasso è fisso."],
   ["Ogni mese restituisci la stessa parte di debito",1,"Nell'italiano sono 500 € al mese: 120.000 diviso 240."],
   ["Gli interessi si contano sul debito che resta",2,"Vale sempre: sui soldi già restituiti non paghi niente."],
   ["La prima rata è la più alta",1,"Nell'italiano gli interessi scendono, e la rata con loro."],
   ["A metà strada devi ancora più di metà",0,"Nel francese dopo dieci anni devi 71.823 €. Nell'italiano proprio 60.000."],
   ["Le rate, viste da oggi al tasso del mutuo, valgono 120.000 €",2,"È la cifra che ti hanno prestato: le rate si calcolano così, in tutti e due."]]),
 domanda("Un amico deve scegliere tra due mutui da 120.000 €, tutti e due al 4% per 20 anni. Con il primo paga sempre 727 € al mese. Con il secondo parte da 900 € e scende. Ogni mese gli avanzano 800 €. Che cosa gli dici?",
  [("Scegli la rata fissa",1),("Scegli quella che scende: paghi meno interessi","Ne paghi meno perché restituisci prima. Ma per cinque anni la rata supera gli 800 € che ha."),("È indifferente: il prezzo è lo stesso","Il prezzo sì. Ma 900 € al mese, all'inizio, lui non li ha.")],
  "Il prezzo è lo stesso. Allora che cosa cambia per lui, ogni mese?",
  "Il prezzo è lo stesso, quindi decide quanto può pagare ogni mese. La rata che scende resta sopra gli 800 € per i primi cinque anni."),
 nome("Ammortamento italiano","A ogni rata restituisci la stessa parte di debito, cioè la **quota capitale** è costante. La rata scende perché scendono gli interessi. Nel **francese**, invece, è la rata a restare uguale.",
  [("la prima rata",r"\A{900}=\B{\dfrac{120.000}{240}}+\C{120.000\times\dfrac{0{,}04}{12}}"),("la rata numero k",r"\A{R_k}=\B{\dfrac{D}{n}}+\C{\left(D-(k-1)\dfrac{D}{n}\right)\cdot i}"),("tutti gli interessi",r"I=\dfrac{D\cdot i\cdot(n+1)}{2}")],
  [("R_k","la rata numero k"),(r"\frac{D}{n}","la parte di debito, uguale ogni volta"),(r"D-(k-1)\frac{D}{n}","il debito che resta prima di pagare la rata k"),("D","quanto ti prestano"),("n","quante rate sono"),("i","il tasso di un mese"),("I","gli interessi di tutto il prestito")],"A parità di tasso, e senza spese, nessuno dei due costa meno.",
  esame=[("ammortamento italiano, a quote capitale costanti","constant principal payment loan"),("ammortamento francese, a rata costante","level-payment loan"),("ammortamento americano: solo interessi, e tutto il debito alla fine","bullet loan")],
  regole=dict(anno=2026,x=["Il piano più diffuso è quello francese.","Nel 2024 la Cassazione ha deciso su un mutuo a tasso fisso con il piano francese. Il contratto resta valido anche se non scrive che tipo di piano è. Nel 2025 ha detto la stessa cosa anche per i mutui a tasso variabile."],fonti=[GUIDA,SEZIONI,VARIABILE])),
 piana=d3("Devi restituire 6.000 € in 12 mesi, ogni mese la stessa parte di debito. Gli interessi sono l'1% al mese. Quanto paghi il primo mese?",[("560 €",1),("500 €","Questa è solo la parte di debito. Mancano gli interessi: l'1% di 6.000 €."),("505 €","L'1% si conta su tutto quello che devi, 6.000 €, non sulla parte che restituisci.")],"Debito: 6.000 ÷ 12 = 500 €. Interessi: l'1% di 6.000 = 60 €. In tutto 560 €."),
 tosta=d3("Un prestito da 24.000 € al 6% l'anno, nominale, in 24 rate mensili, con l'ammortamento italiano. Quanto paghi con la rata numero 13?",[("1.060 €",1),("1.120 €","Hai contato gli interessi su tutti i 24.000 €. Dopo 12 rate però ne devi 12.000."),("1.055 €","Hai tolto anche la parte di debito della tredicesima. Gli interessi si contano prima di pagarla, su 12.000 €.")],
  "Debito: 24.000 ÷ 24 = 1.000 € a rata. Dopo 12 rate devi ancora 12.000 €, e lo 0,5% è 60 €. La tredicesima è 1.060 €.","Quanto devi ancora, prima di pagare la tredicesima?"),
 fondo=[perche("Perché tutti i piani valgono uguale?",["stesso debito D, stesso tasso i","si riporta a oggi con il tasso del prestito","ogni mese gli interessi si contano sul debito che resta"],
   [(r"D_k=D_{k-1}(1+i)-R_k","il debito dopo la rata k: vale per qualsiasi piano"),(r"\dfrac{D_k}{(1+i)^k}=\dfrac{D_{k-1}}{(1+i)^{k-1}}-\dfrac{R_k}{(1+i)^k}","dividi tutto per (1 + i) alla k: è la stessa cosa, vista da oggi"),(r"\dfrac{D_n}{(1+i)^n}=D-\sum_{k=1}^{n}\dfrac{R_k}{(1+i)^k}","somma tutti i mesi: i pezzi in mezzo si cancellano"),(r"\sum_{k=1}^{n}\dfrac{R_k}{(1+i)^k}=D","alla fine il debito è zero, quindi le rate valgono D")],
   "Immagina 100 € al 10% in due anni, con l'italiano: 60 € il primo anno e 55 il secondo.\n#il debito dopo il primo anno|100 × 1,10 − 60|50 €\n#dopo il secondo|50 × 1,10 − 55|0 €\n#le due rate, viste da oggi|60 ÷ 1,10 + 55 ÷ 1,10^2|100 €","Vale anche con rate a caso, se l'ultima porta il debito a zero.","All'università: le parti di debito che sommano a D sono la **chiusura elementare**, le rate scontate che valgono D la **chiusura finanziaria**."),
  quandono("Quando uno dei due conviene a te","Il prezzo è lo stesso, ma i tuoi soldi possono rendere di più o di meno del mutuo.",
   [("I tuoi soldi rendono meno del tasso del mutuo","meglio restituire prima: l'italiano"),("I tuoi soldi rendono di più, al netto delle tasse","meglio restituire tardi: il francese"),("All'inizio hai poco margine","il francese, che parte più basso"),("Forse chiudi prima della fine","a parità di tasso non cambia niente: con l'italiano devi meno, ma hai già pagato di più")],
   "Per confrontare due mutui guarda il TAEG, non la somma degli interessi. Quella dipende anche da quanto a lungo tieni i soldi."),
  spiega(("Che differenza c'è tra italiano e francese?",["nel francese è fissa la rata","nell'italiano è fissa la parte di debito"]),
   ("Perché con l'italiano paghi meno interessi in tutto?",["restituisci prima","quindi tieni meno soldi per meno tempo"]),
   ("Quando pagare meno interessi non è un affare?",["quando il tasso è lo stesso: hai solo restituito prima"]),
   ("6.000 € in 12 mesi all'1% al mese, piano italiano. Quanti interessi paghi in tutto?",r"\dfrac{6.000\times0{,}01\times13}{2}","390 €","Gli interessi scendono sempre dello stesso passo, quindi basta la media tra il primo mese e l'ultimo.\n#il debito di ogni mese|6.000 ÷ 12|500 €\n#gli interessi del primo mese|6.000 × 1%|60 €\n#gli interessi dell'ultimo|500 × 1%|5 €\n#in media|(60 + 5) ÷ 2|32,50 €\n#per 12 mesi|32,50 × 12|390 €"))],
 adesso="Meno interessi vuol dire che restituisco prima, non che il prestito costa meno.",scena=[['contratto','rata fissa'],['contratto','rata che scende',1]],serve="Nu1.2.4",
 vero="Nel piano di un prestito guarda la colonna della quota capitale. Se è sempre uguale il piano è italiano, se cresce è francese.",
 fonti=[GUIDA,SEZIONI])
ck(6000*13/24,3250)

# ---- l'ingresso del capitolo e le consegne degli esercizi
racconto('Nu1',2,"Il treno ha trenta vagoni tutti uguali, uno per anno. Rally guarda il primo e l'ultimo, e giura che pesano lo stesso.",
 ["dire quanto vale oggi una fila di pagamenti", "calcolare una rata, e quanto devi ancora", "trovare il tasso nascosto in un'offerta a rate"])
consegna('Nu1-2-1',"Trascina i pallini: quanto vale, alla fine, ogni versamento?","Versi 1.000 € ogni dicembre, per trent'anni. L'ultimo vale 1.000 €, perché non ha avuto tempo di crescere. Gli altri mettili dove pensi tu.")
consegna('Nu1-2-2',"Indovina quanto valgono tre rendite senza fine","Il trucco è una divisione: quanto paga ogni anno, diviso il tasso.")
consegna('Nu1-2-3',"Trova il primo anno in cui il verde vale più di tutto il grigio","Un garage rende 1.200 € l'anno, al 4%. Il verde sono gli anni che ti pagano. Il grigio sono tutti quelli dopo, e non finiscono mai.","il verde vale più del grigio, con meno anni possibile")
consegna('Nu1-2-4',"Compila il piano, una casella alla volta, finché il debito arriva a zero","Ti prestano 3.310 € al 10% l'anno. Li restituisci in tre rate da 1.331 €, una all'anno.")
consegna('Nu1-2-6',"Per ogni cifra tocca quanto durano i soldi","Parti sempre da 100.000 € al 3% l'anno. Il primo mese rendono 250 €.")
consegna('Nu1-2-7',"Alza il tasso finché i 25 pagamenti valgono quanto il debito","Con il tasso a zero valgono 29,8 milioni: è la somma. Più alzi il tasso, meno valgono visti dal 2000.","i 25 pagamenti valgono 5,9 milioni")
consegna('Nu1-2-8',"Decidi che cosa fare di cinque aumenti: tienine almeno tre per te, e arriva a 135.000 €","Oggi versi 100 € al mese, che rendono il 4% l'anno. Ogni sei anni lo stipendio sale di 60 € al mese.")
consegna('Nu1-2-9',"Per ogni frase tocca di quale piano parla","Francese: la rata è fissa. Italiano: è fissa la parte di debito che restituisci ogni mese.")
