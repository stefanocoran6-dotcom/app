"""Nu1, capitolo 10, «Una retta tra due variabili». La funivia. Con la prova finale del corso.
Non invecchia: tutti i dati sono inventati, tranne i quattro grafici di Anscombe (1973)."""
from scrivi import *
def reg(P):
    "partenza, pendenza, R quadro, errori al quadrato con la retta, errori al quadrato con la media"
    n=len(P); mx=sum(p[0] for p in P)/n; my=sum(p[1] for p in P)/n
    sxy=sum((x-mx)*(y-my) for x,y in P); sxx=sum((x-mx)**2 for x,y in P); syy=sum((y-my)**2 for x,y in P); b=sxy/sxx; return my-b*mx,b,sxy**2/sxx/syy,syy-b*sxy,syy
ANSCOMBE=("F. J. Anscombe, «Graphs in Statistical Analysis», The American Statistician, 1973: i quattro grafici con la stessa retta","https://doi.org/10.1080/00031305.1973.10478966")
GALTON=("F. Galton, «Regression towards Mediocrity in Hereditary Stature», 1886, il testo sul sito dell'università di York","https://www.york.ac.uk/depts/maths/histstat/galton_reg.htm")

# ------------------------------------------------------------------ 1. la retta e dove finisce
# tredici giorni: i minimi quadrati danno proprio 10 + 3 per grado
PB=[[8,31],[10,38],[12,48],[14,51],[16,61],[17,63],[19,71],[20,72],[22,72],[24,79],[26,91],[28,90],[30,101]]
a_,b_,_r,_e,_t=reg(PB); ck(a_,10,1e-9); ck(b_,3,1e-9); ck(10+3*45,145); ck(10+3*-5,-5); ck(10+3*20,70)
ck(sum((dict(map(tuple,PB))[x]-10-3*x)**2 for x in(10,20,30)),9); ck(sum((dict(map(tuple,PB))[x]-30-2*x)**2 for x in(10,20,30)),269)
ck((88-28)/15,4); ck(88+4*15,148); ck(148-62,86); ck(5+2*4,13); ck(90-2*15,60)
ck((70-40)/(20-10),3); ck(30/3-0,10); ck(100+6*26,256); ck(-6*2,-12); ck(8*2,16)
a3,b3,*_=reg([(1,2),(2,5),(3,5)]); ck(a3,1); ck(b3,1.5)
L('Nu1',10,1,
 scommetti("Un chiosco segna ogni giorno i gradi e le bibite vendute. A 10 gradi ne vende circa 40, a 20 circa 70, a 30 circa 100: tre in più per ogni grado. Più di 30 gradi non ci sono mai stati.","E se un giorno ce ne fossero 45, quante ne venderebbe?",
  ["145: lo dice la regola","Con questi dati non si può dire","Circa 100, come a 30 gradi"],1,
  "Non si può dire. La regola darebbe 145, ma il chiosco non ha mai visto un giorno così. Tra poco vedi che cosa dice la regola sotto zero.",esito="In realtà"),
 guarda(fig('nuvola',x=[-8,47],y=[-24,158],p=[[x,y,'a'] for x,y in PB]+[[-5,-5,'b'],[45,145,'g']],rette=[["10+3*x",'m',"8","30"],["10+3*x",'c',"-8","8"],["10+3*x",'c',"30","47"]],yl=[["145","145 bibite?"]],xl=[["-5","−5°"],["10","10°"],["20","20°"],["30","30°"],["45","45°"]],leg=[['a','giorni veri'],['m','la retta, dentro i dati'],['c','la retta, fuori dai dati'],['g','la domanda']]),None,None),
 fai('disegna',"","","",
  disegna=dict(x=["10°","15°","20°","25°","30°","35°","40°"],veri=[28,48,68,88,108,101,62],noti=4,min=0,max=160,step=1,u="n0",vicino=15)),
 domanda("Il PIL è il valore di tutto quello che un Paese produce in un anno. Un'analista ha visto che, per ogni 1% in più di PIL, un negozio di bici vende il 2% in più. Nei suoi dati il PIL va da −1% a +3%. Per quale previsione ti fidi di più?",
  [("Con il PIL a +2%",1),("Con il PIL a −6%, il caso brutto","-"),("Con il PIL a +8%","-")],"",""),
 nome("Retta di regressione","",
  [("a 20 gradi",r"\A{70}=\B{10}+\C{3}\times\D{20}"),("con le lettere",r"\A{y}=\B{a}+\C{b}\,\D{x}")],
  [("y","le bibite che la retta prevede"),("a","la partenza: quante a zero gradi, secondo la retta"),("b","la pendenza: quante in più per ogni grado"),("x","i gradi")],"A 45 gradi la formula dà 145. Ma da 30 gradi in poi non c'è nessun giorno vero che la confermi.",
  esame=[("retta di regressione, trovata con i minimi quadrati","least squares regression line"),("pendenza, o coefficiente angolare","slope"),("partenza, o intercetta","intercept"),("estrapolare: usare la retta fuori dai dati","extrapolation")],
  libri=(r"\hat y=\hat\beta_0+\hat\beta_1x",r"il cappello su y vuol dire «previsto dalla retta», non misurato. \(\hat\beta_0\), si legge «beta zero», è la partenza. \(\hat\beta_1\), «beta uno», è la pendenza")),
 piana=d3("Marco misura una pianta ogni settimana, per dieci settimane. La retta dice: 5 centimetri, più 2 per ogni settimana. Quanto prevede dopo 4 settimane?",[("13 centimetri",1),("28 centimetri","-"),("8 centimetri","-")],""),
 tosta=d3("Un gestore è chi investe i soldi degli altri. I dieci gestori migliori di un anno, l'anno dopo, fanno quasi sempre un risultato molto più vicino alla media. Qual è la spiegazione più semplice?",[("Il primo anno erano stati anche fortunati",1),("Dopo il successo si sono impegnati meno","-"),("Gli altri gestori li hanno copiati","-")],"",""),
 fondo=[perche("Da dove esce la pendenza?",["la retta passa per il punto medio: la media dei gradi e la media delle bibite","da lì si misurano le distanze: \\(\\Delta x_i\\) in orizzontale, \\(\\Delta y_i\\) in verticale","si cerca la b che rende più piccola la somma degli errori al quadrato"],
   [(r"E(b)=\sum\big(\Delta y_i-b\,\Delta x_i\big)^2","il simbolo Σ vuol dire «somma per tutti i punti». Tra parentesi c'è l'errore di un punto: dove sta davvero, meno dove lo mette la retta"),(r"-2\sum\Delta x_i\big(\Delta y_i-b\,\Delta x_i\big)=0","la derivata dice di quanto cambia E se sposti b di pochissimo. Nel punto più basso è zero: E non scende né a destra né a sinistra"),(r"b=\dfrac{\sum\Delta x_i\,\Delta y_i}{\sum\Delta x_i^2}","dividi per −2, porti da una parte i pezzi con b, e dividi"),(r"b=\dfrac{\mathrm{cov}(x,y)}{\mathrm{var}(x)}","dividi sopra e sotto per il numero dei punti. Sopra c'è la covarianza, cioè quanto x e y si muovono insieme. Sotto c'è la varianza di x, cioè quanto si muove x da sola")],
   "Immagina tre settimane: 1, 2 e 3 cartelli in strada, e 2, 5 e 5 clienti nuovi.\n#la media dei cartelli|(1 + 2 + 3) ÷ 3|2\n#la media dei clienti|(2 + 5 + 5) ÷ 3|4\n#1ª settimana, le due distanze moltiplicate|(1 − 2) × (2 − 4)|2\n#2ª settimana|(2 − 2) × (5 − 4)|0\n#3ª settimana|(3 − 2) × (5 − 4)|1\n#sopra: la somma|2 + 0 + 1|3\n#sotto: le distanze dei cartelli, al quadrato|(1 − 2)^2 + (2 − 2)^2 + (3 − 2)^2|2\n#la pendenza|3 ÷ 2|1,5\n#la partenza: torni indietro di 2 cartelli dalla media|4 − 1,5 × 2|1\nLa retta è 1, più 1,5 clienti per ogni cartello.","Se x non cambia mai, la varianza di x è zero e non si può dividere. Con giorni tutti a 20 gradi non saprai mai che cosa fa un grado in più."),
  quandono("Quattro modi di leggere male una retta","La formula dà sempre un numero. Tocca a te sapere quanto vale.",
   [("La tua domanda sta in mezzo ai punti","si dice **interpolare**. Di solito va bene, se lì vicino ci sono abbastanza punti"),("La tua domanda sta oltre l'ultimo punto","si dice **estrapolare**. La retta continua, ma nessuno sa se la realtà fa lo stesso"),("Un punto è lontanissimo dagli altri","può girare tutta la retta verso di sé, perché il suo errore al quadrato è enorme\n#un errore di 2|2^2|4\n#un errore di 20|20^2|400"),("Vuoi sapere se x fa muovere y","la retta non lo dice. Una terza cosa può muovere tutte e due: d'estate, per esempio, ci sono più gradi e anche più turisti")],
   "La parola «regressione» viene da Francis Galton, 1886. I figli di genitori molto alti erano alti, ma in media più vicini all'altezza media. Lui lo chiamò «regressione verso la media»: oggi si dice **ritorno verso la media**, ed è quello della domanda sui gestori."),
  spiega(("Che cos'è la retta di regressione?",["la retta che, in tutto, sbaglia di meno sui punti che hai","la pendenza dice quanto cambia y per ogni passo di x"]),
   ("Perché fuori dai dati non ci si può fidare?",["lì nessuno ha misurato che cosa succede","la regola può cambiare, e la formula non lo sa"]),
   ("Quando un risultato eccezionale non si ripete?",["quando dentro c'era anche fortuna","la volta dopo, di solito, si torna più vicini alla media"]),
   ("Un bar conta i caffè caldi in giorni da 0 a 25 gradi. La retta dice: 90, meno 2 per ogni grado. Quanti a 15 gradi? E a 50?",r"90-2\times15","60, e a 50 gradi non si può dire","Qui la pendenza è negativa: più fa caldo, meno caffè.\n#quanti in meno, a 15 gradi|2 × 15|30\n#a 15 gradi|90 − 30|60\n#a 50 gradi, con la formula|90 − 2 × 50|−10\n15 gradi sta dentro i dati. 50 sta fuori, e la formula dà un numero impossibile: meno di zero caffè."))],
 adesso="Fuori dai suoi punti, la retta tira a indovinare.",scena=[['termometro','45 gradi?'],['bicchieri','quante bibite?',1]],serve="Nu1.5.2",fonti=[GALTON],
 vero="Cerca un grafico con una linea tratteggiata che continua nel futuro: prezzi, vendite, abitanti. Metti il dito dove finiscono i dati veri. Poi conta: quanti anni di dati ci sono, e quanti anni di linea tratteggiata? Più la linea è lunga, meno il grafico sa.")

# ------------------------------------------------------------------ 2. R quadro
PR=[(1,22),(3,16),(4,24),(5,34),(7,42),(10,42)]                  # annunci, biciclette
a2,b2,r2_,e1,e0=reg(PR); ck(a2,15,1e-9); ck(b2,3,1e-9); ck(r2_,.75,1e-9); ck(e1,150,1e-9); ck(e0,600,1e-9); ck(sum(y for x,y in PR)/6,30)
ck(math.sqrt(e1/6),5); ck(math.sqrt(e0/6),10); assert all(y!=15+3*x for x,y in PR)
AX=[10,8,13,9,11,14,6,4,12,7,5]; AY=[[8.04,6.95,7.58,8.81,8.33,9.96,7.24,4.26,10.84,4.82,5.68],[9.14,8.14,8.74,8.77,9.26,8.10,6.13,3.10,9.13,7.26,4.74],[7.46,6.77,12.74,7.11,7.81,8.84,6.08,5.39,8.15,6.42,5.73]]; X4=[8]*7+[19]+[8]*3; Y4=[6.58,5.76,7.71,8.84,8.47,7.04,5.25,12.50,5.56,7.91,6.89]
for x,y in [(AX,AY[0]),(AX,AY[1]),(AX,AY[2]),(X4,Y4)]: q=reg(list(zip(x,y))); ck(q[0],3,.01); ck(q[1],.5,.001); ck(q[2],.67,.005); ck(q[3],13.76,.02); ck(q[4],41.27,.05)
q=reg([p for p in zip(AX,AY[2]) if p[0]!=13]); ck(q[1],.35,.005); ck(q[2],1,.001)      # il grafico C senza il punto fuori posto
def pic(x,y): return fig('nuvola',x=[3,20],y=[2,14],p=[[a,b,'a'] for a,b in zip(x,y)],rette=[["3+0.5*x",'m']])
due=lambda e,k:fig('nuvola',x=[0,11],y=[8,50],p=[[x,y,'a'] for x,y in PR],rette=[[e,k]],scarti=1)
# la domanda: i livelli salgono tutti e due, i cambi non c'entrano niente l'uno con l'altro
TE=[10,22,30,42,50]; CA=[100,103,106,113,120]; ck(reg(list(zip(TE,CA)))[2],.946,.001); ck(reg([(12,3),(8,3),(12,7),(8,7)])[2],0,1e-9)
ck(1-20/200,.9); ck(441/900,.49); ck(21/30,.7); ck(13.76/41.27,.3334,.0005); ck(1-6/10,.4); ck(1-3/10,.7);
ck(sum((y-15-3*x)**2 for x,y in PR[:2]),80); ck(sum((y-15-3*x)**2 for x,y in PR[2:]),70); ck(1-144/400,.64); ck(math.sqrt(.49),.7); ck((32-20)/(5-3),6); ck(20-6*3,2); ck(2+6*4,26)
af,bf,rf,ef,tf=reg([(1,5),(2,4),(3,9)]); ck(af,2,1e-9); ck(bf,2,1e-9); ck(ef,6,1e-9); ck(tf,14,1e-9); ck(rf,.5714,.0001); ck(10*math.sqrt(1+1/25),10.2,.002); ck(math.sqrt(150/4),6.12,.005)
L('Nu1',10,2,
 scommetti("Un negozio prova a prevedere le biciclette che venderà, con una retta. Gli dicono: «La retta spiega il 75% delle vendite». Vuol dire che gli errori, moltiplicati per sé stessi, in media sono scesi da 100 a 25.","Quanto sbaglia ancora una previsione, di solito?",
  ["Quasi niente","Un quarto di prima","La metà di prima"],2,
  "La metà di prima. Il 75% conta gli errori moltiplicati per sé stessi. Una previsione sola, di solito, sbaglia ancora parecchio.",esito="Sbaglia"),
 guarda(fig('quadro',f=[["Sempre la media",due("30",'g')],["Con la retta",due("15+3*x",'m')]],leg=[['a','una settimana'],['g','la media'],['m','la retta'],['c','l’errore']]),None,None),
 fai('indagine',"","","",
  fig=fig('quadro',f=[["A",pic(AX,AY[0])],["B",pic(AX,AY[1])],["C",pic(AX,AY[2])],["D",pic(X4,Y4)]]),
  indizi=dict(righe=[
   ["Grafico A",None,0,"I punti stanno un po' sopra e un po' sotto, senza un disegno. Qui la retta li racconta bene."],
   ["Grafico B",None,1,"I punti fanno una curva. La retta sta sotto di loro in mezzo, e sopra di loro ai due lati. Oltre l'ultimo punto lei sale, la curva scende."],
   ["Grafico C",None,1,"Dieci punti sono in fila su una retta più piatta. Uno solo, in alto, ha girato la retta verso di sé."],
   ["Grafico D",None,1,"Dieci punti sono uno sopra l'altro: hanno la stessa x. La direzione della retta la decide un punto solo, quello lontano."]])),
 domanda("Immagina due numeri che salgono da vent'anni: i telefoni e il prezzo delle case. La retta tra i due spiega il 96%. Poi guardi solo di quanto cambiano ogni anno, e la retta spiega il 2%. I telefoni aiutano a prevedere le case del prossimo anno? Quale numero lo dice?",
  [("Il 2%: quasi non aiutano",1),("Il 96%: aiutano moltissimo","-"),("La media dei due, il 49%","-")],"",""),
 nome("R quadro","",
  [("quanto spiega",r"\A{75\%}=1-\dfrac{\B{25}}{\C{100}}"),("quanto sbaglia ancora",r"5=\sqrt{\B{25}}"),("con le lettere",r"\A{R^2}=1-\dfrac{\B{E_1}}{\C{E_0}}")],
  [("R^2","quanta parte degli errori al quadrato toglie la retta"),("E_1","gli errori al quadrato con la retta, in media"),("E_0","gli errori al quadrato di chi dice sempre la media, in media"),(r"\sqrt{\ }","la radice: riporta l'errore da quadrato a biciclette")],"Il 75% di errori al quadrato in meno vuol dire sbagliare ancora la metà di prima.",
  esame=[("coefficiente di determinazione, R quadro","coefficient of determination, R-squared"),("residuo: valore vero meno valore previsto","residual"),("devianza residua: la somma degli errori al quadrato","sum of squared errors, residual sum of squares"),("errore standard della regressione","standard error of the regression")],
  libri=(r"R^2=1-\dfrac{SSE}{SST}",r"SST è la somma degli errori al quadrato di chi dice sempre la media, SSE quella della retta. Sono somme invece di medie, ma il rapporto è lo stesso. Attento alle sigle: in qualche libro SSE vuol dire un'altra cosa")),
 piana=d3("Dicendo sempre la media, gli errori al quadrato fanno 200, in media. Con la retta fanno 20. Quanta parte ne toglie la retta, cioè quanto vale R quadro?",[("Il 90%",1),("Il 10%","-"),("Il 20%","-")],""),
 tosta=d3("Una retta prevede le vendite con una sola informazione, gli annunci. Ne aggiungi altre dieci scelte a caso, che non c'entrano niente. Sui dati che ha già visto, che cosa fa R quadro?",[("Sale un po' lo stesso",1),("Scende, perché sono inutili","-"),("Resta fermo, perché non aiutano","-")],"",""),
 fondo=[perche("Perché gli errori si dividono in due pezzi?",["la retta è quella con gli errori al quadrato più piccoli","la retta ha una partenza libera, non obbligata a zero"],
   [(r"y_i-\bar y=(\hat y_i-\bar y)+(y_i-\hat y_i)",r"\(\bar y\) è la media, \(\hat y_i\) è quello che dice la retta. La distanza dalla media ha due pezzi: quello che la retta prende, e quello che le sfugge"),(r"\textstyle\sum(y_i-\bar y)^2=\sum(\hat y_i-\bar y)^2+\sum(y_i-\hat y_i)^2","al quadrato ci sarebbe anche un pezzo misto. Per la retta migliore fa zero: se no, girandola un po', sbaglierebbe ancora meno"),(r"R^2=1-\dfrac{\sum(y_i-\hat y_i)^2}{\sum(y_i-\bar y)^2}","dividi tutto per il totale: la parte presa è 1 meno la parte che sfugge"),(r"R^2=\rho^2",r"con una sola x, è la correlazione \(\rho\) (si legge «ro») moltiplicata per sé stessa. La correlazione dice quanto x e y si muovono insieme, da −1 a 1")],
   "Tre punti: a 1, 2 e 3 le y vere sono 5, 4 e 9. La media è 6, e la retta migliore dice 4, 6 e 8.\n#il totale|(5 − 6)^2 + (4 − 6)^2 + (9 − 6)^2|14\n#quello che la retta prende|(4 − 6)^2 + (6 − 6)^2 + (8 − 6)^2|8\n#quello che le sfugge|(5 − 4)^2 + (4 − 6)^2 + (9 − 8)^2|6\n#i due pezzi insieme|8 + 6|14\n#il pezzo misto|(4 − 6) × (5 − 4) + (6 − 6) × (4 − 6) + (8 − 6) × (9 − 8)|0\n#R quadro|1 − 6 ÷ 14|57,1%\n#la correlazione: la radice di R quadro|(8 ÷ 14)^(1 ÷ 2)|0,756","Se la retta è piatta dice sempre la media: non toglie niente, e R² = 0. Senza la partenza libera i due pezzi non tornano, e R² può perfino andare sotto zero."),
  quandono("Prevedere la media o prevedere martedì","Immagina 25 giorni di dati, e una retta che di solito sbaglia di 10 biciclette. Guardiamo un giorno proprio al centro dei dati.",
   [("Quante se ne vendono in media, in giorni così?","il caso di tanti giorni si compensa: l'errore si divide per la radice dei giorni\n#la radice di 25, che si scrive anche così|25^(1 ÷ 2)|5\n#l'errore sulla media|10 ÷ 5|2"),("Quante se ne vendono martedì?","c'è anche il caso di quel giorno solo. Gli errori si sommano al quadrato\n#la media e il giorno|2^2 + 10^2|104\n#la radice|104^(1 ÷ 2)|10,2"),("Un giorno lontano dal centro dei dati","l'errore cresce: se la pendenza è un po' sbagliata, più ti allontani più conta"),("I dati sono pochi","per l'**errore di regressione** i libri dividono per n − 2: la retta ha già usato due numeri, partenza e pendenza. Con le sei settimane della lezione viene più alto di 5\n#150 diviso 4, non 6|150 ÷ (6 − 2)|37,5\n#la radice|37,5^(1 ÷ 2)|6,12")],
   "Se devi decidere qualcosa, chiedi l'errore di regressione, in euro o in pezzi. R quadro da solo non te lo dice."),
  spiega(("Che cosa misura R quadro?",["quanta parte degli errori al quadrato toglie la retta, rispetto a dire sempre la media"]),
   ("Perché un R quadro alto può non servire a prevedere?",["due numeri che salgono nel tempo lo fanno alto anche se non c'entrano niente","può nascondere una curva, o un punto solo che gira la retta"]),
   ("Quando ti fidi di più?",["quando hai guardato il grafico","quando la retta funziona anche su dati nuovi"]),
   ("Gli errori al quadrato, in media, scendono da 400 a 144. Quanto vale R quadro? E di quanto scende l'errore di una previsione?",r"1-\dfrac{144}{400}\quad\text{e}\quad1-\dfrac{12}{20}","64% e 40%","Prima R quadro, poi le radici. La radice si scrive anche con 1 ÷ 2 in alto.\n#quello che resta|144 ÷ 400|36%\n#R quadro|100% − 36%|64%\n#l'errore di prima|400^(1 ÷ 2)|20\n#l'errore adesso|144^(1 ÷ 2)|12\n#è sceso di|1 − 12 ÷ 20|40%\nL'errore scende meno di quanto fa pensare R quadro."))],
 adesso="Prima guardo il grafico, poi R quadro.",scena=[['grafico','spiega il 75%'],['lente','quanto sbaglia?',1]],serve="Nu1.10.1",
 fonti=[ANSCOMBE],
 vero="Se al lavoro qualcuno mostra una retta su un grafico, fai una domanda sola: «Di quanto sbaglia, di solito, in euro?». Poi confronta quella cifra con quello che devi decidere. Un errore di 5.000 € conta poco su un'azienda, e tantissimo su un'auto.")

# ------------------------------------------------------------------ 3. la prova finale
ck(1.25*.84,1.05); ck((2000*1.25+8000)*.84,8820); ck(10000-8820,1180); xn=(-8000+math.sqrt(8000**2+4*2000*8820))/4000; ck(xn,.9,1e-9); ck(xn**2-1,-.19,1e-9); ck(2000*.95**2+8000*.95,9405); ck(1180/6000,.1967,.0001)
ck(.8*1.2,.96); ck((1000*.8+2500)*1.2,3960); xm=(-2500+math.sqrt(2500**2+4*1000*3960))/2000; ck(xm,1.1,1e-9); ck(xm**2-1,.21,1e-9); ck(1000*.96+2500*.96**.5,3409.5,.05)
ck((5000*1.3+20000)*.8,21200); ck(1.3*.8,1.04); ck(1.06/1.02-1,.0392,.0001); ck((1000*1.2+2000)*.85,2720); ck(1.2*.85,1.02); ck(.5**4*800,50); ck(1.5*.8,1.2); ck(10000*1.05,10500); ck(5000*1.04,5200); ck((100*1.5+900)*.8,840)
L('Nu1',10,3,
 stima("Un fondo raccoglie i soldi di tante persone e li investe. Il fondo Aurora, inventato, fa +25% da gennaio a giugno, poi −16% da luglio a dicembre. Nora ci mette 2.000 € a inizio gennaio e altri 8.000 a inizio luglio.","A fine anno, quanti euro ha perso?",0,3000,20,1180,250,"€",
  "1.180 €. Eppure il fondo ha chiuso l'anno a +5%. Sono veri tutti e due i numeri, e tocca a te spiegarlo a Nora.",esito="Ha perso"),
 guarda(barre([["Gennaio: versa 2.000 €",[[2000,'a']],"2.000 €"],["Giugno: +25%",[[2000,'a'],[500,'m']],"2.500 €"],["Luglio: aggiunge 8.000 €",[[2500,'a'],[8000,'g']],"10.500 €"],["Dicembre: −16%",[[8820,'a'],[1680,'c']],"8.820 €"]],max=10500,leg=[['a','quello che ha'],['g','versato a luglio'],['m','guadagnato'],['c','perso']]),None,None),
 fai('prova',"","","",
  parti=[
   dict(x="",meta="",fatto="Il fondo ha perso il 4%: vale per chi c'era dentro dal primo giorno, e non ha versato altro.",titolo="Il fondo Boreale",conto=[
     scrivi("Metti 100 € a gennaio. Il fondo fa −20%. Quanti euro restano a giugno?",80,"€",r=["Giugno","80 €"],ok="Il 20% in meno vuol dire tenere l'80%.\n#quanto resta|100 × 0,80|80 €",no="Il 20% di 100 € sono 20 €. Toglili."),
     scrivi("Poi il fondo fa +20%. Quanti euro sono a dicembre?",96,"€",r=["Dicembre","96 €","tot"],ok="Il 20% adesso si calcola su 80 €, non su 100.\n#il 20% in più|80 × 1,20|96 €\n#il fondo ha fatto|96 − 100|−4 €\n4 € persi su 100 sono il 4%.",no="Il 20% si calcola su 80 €. Poi aggiungilo a 80.")]),
   dict(x="",meta="",fatto="Marco ha guadagnato 460 €, mentre il fondo perdeva. La discesa ha toccato 1.000 €, la salita 3.300.",titolo="I soldi di Marco",conto=[
     scrivi("Quanto valgono a giugno i primi 1.000 €, dopo il −20%?",800,"€",r=["Giugno","800 €"],ok="Come prima, ne resta l'80%.\n#quanto resta|1.000 × 0,80|800 €",no="Togli il 20% di 1.000 €, cioè 200 €."),
     scrivi("A luglio Marco aggiunge 2.500 €. Poi il fondo fa +20%. Quanto ha a dicembre?",3960,"€",r=["Dicembre","3.960 €"],ok="Prima aggiungi il versamento, poi fai salire tutto.\n#a luglio ha|800 + 2.500|3.300 €\n#il 20% in più|3.300 × 1,20|3.960 €",no="Prima somma 800 e 2.500. Poi aggiungi il 20% a tutto."),
     scrivi("In tutto ha versato 1.000 € e 2.500 €. Quanto ha guadagnato?",460,"€",r=["Marco guadagna","460 €","tot"],ok="Quello che ha, meno quello che ha versato.\n#ha versato|1.000 + 2.500|3.500 €\n#il guadagno|3.960 − 3.500|460 €",no="Somma i due versamenti e toglili da 3.960 €.")]),
   dict(x="",meta="",fatto="+21% l'anno: è il tasso interno di Marco. In mezzo anno 1 € diventa 1,10 €, e in un anno 1,10 × 1,10 = 1,21 €.",
     leva=dict(nome="Tasso di un anno",min=-10,max=40,step=1,da=-4,u='p',calc=dict(q="1+x/100",v="1000*q+2500*rad(q)"),val=[["Con questo tasso avrebbe","v","e0"],["Marco ha davvero","3960","e0"]],ok="abs(v-3960)<1",a=21,
      fig=barre([["Con questo tasso avrebbe",[["v",'g']],"{v|e0}"],["Marco ha davvero",[[3960,'m']],"3.960 €"]],max=4200))),
   d3("La Borsa è il mercato dove si comprano pezzi di aziende, e un indice ne segue tante insieme. Un altro fondo ha fatto meglio dell'indice per quattro anni su quattro. Basta per dire che il suo gestore, cioè chi decide dove investire, è bravo?",[("No, può anche essere fortuna",1),("Sì, quattro su quattro non è mai un caso","Può esserlo. Se ogni anno fosse come una moneta, quattro teste di fila uscirebbero una volta su sedici. Con tanti fondi, a qualcuno capita."),("Sì, se i suoi clienti hanno guadagnato","Il guadagno dei clienti dipende anche da quando hanno versato. Il gestore è un'altra domanda.")],
    "Quattro anni buoni possono capitare anche a chi tira a caso. Servono molti più anni.","Se 800 fondi lanciassero una moneta ogni anno, quanti farebbero quattro teste?",
    passi=[["Immagina 800 fondi che tirano a caso","Ogni anno metà batte l'indice, solo per fortuna.\n#dopo un anno|800 ÷ 2|400\n#dopo due anni|400 ÷ 2|200\n#dopo tre anni|200 ÷ 2|100\n#dopo quattro anni|100 ÷ 2|50\nCinquanta fondi avrebbero quattro anni perfetti senza nessuna bravura."]])]),
 domanda("Un fondo fa +30% entro giugno e −20% dopo. La famiglia Riva ha dentro 5.000 € da gennaio. A luglio un consulente le dice di aggiungerne 20.000, e lei lo fa. A dicembre ha perso 3.800 €. Lui: «Il fondo ha fatto +4%, perché vi lamentate?» Che cosa gli risponde?",
  [("Il +4% è del fondo, non dei nostri soldi",1),("Il +4% del fondo è un numero falso","-"),("Ha ragione lei: +4% è +4%","-")],"",""),
 nome("Un anno, due rendimenti","",
  [("il fondo",r"\A{5\%}=\B{1{,}25}\times\B{0{,}84}-1"),("i soldi di Nora",r"\C{2.000}\,x^2+\C{8.000}\,x=\D{8.820}"),("la soluzione",r"x=0{,}90\ \Rightarrow\ x^2-1=\A{-19\%}")],
  [("x","quanto diventa 1 € di Nora in mezzo anno"),("x^2","quanto diventa in un anno intero, cioè in due mezzi anni"),(r"\C{2.000},\ \C{8.000}","i versamenti: il primo resta dentro due mezzi anni, il secondo uno"),(r"\D{8.820}","quello che le è rimasto"),("-1","toglie l'euro di partenza e lascia solo il cambiamento")],conto="Ha perso",
  esame=[("rendimento pesato per il tempo","time-weighted return"),("rendimento pesato per il denaro","money-weighted return"),("tasso interno di rendimento, in breve TIR","internal rate of return, in breve IRR"),("rendimento reale: tolto l'aumento dei prezzi","real return")],
  libri=(r"\prod_k(1+r_k)-1\qquad\sum_k\dfrac{F_k}{(1+\text{TIR})^{t_k}}=0",r"a sinistra il fondo: \(\prod\) vuol dire «moltiplica» i pezzi dell'anno. A destra i soldi: \(F_k\) sono i movimenti, con il meno quelli che versi, e \(t_k\) è la data in anni")),
 piana=d3("Un fondo fa +10% il primo anno e −10% il secondo. Chi ha messo i soldi all'inizio, e non li ha più toccati, come sta?",[("Ha perso l'1%",1),("È in pari","-"),("Dipende da quanto ha messo","-")],""),
 tosta=d3("Un altro fondo chiude l'anno a +6%, già tolti i costi dell'1,5%. Nello stesso anno i prezzi salgono del 2%. Chi era dentro da gennaio, quante cose in più può comprare?",[("Quasi il 4% in più",1),("Il 2,5% in più: 6 meno 2 meno 1,5","-"),("Il 6% in più","-")],"",""),
 fondo=[perche("Da dove esce −19%?",["due versamenti, a sei mesi di distanza","x è quanto diventa 1 € in mezzo anno, uguale nei due semestri"],
   [(r"2.000\,x^2+8.000\,x-8.820=0","il primo versamento resta due semestri, il secondo uno. Insieme devono fare 8.820: lo porti dall'altra parte, e resta zero"),(r"x=\dfrac{-8.000+\sqrt{8.000^2+4\cdot2.000\cdot8.820}}{2\cdot2.000}","è un'equazione di secondo grado, con la sua formula. L'altra soluzione è negativa: 1 € non può diventare meno di zero"),(r"x=\dfrac{-8.000+11.600}{4.000}=0{,}90","la radice viene precisa: qui sotto c'è il conto"),(r"1+\text{TIR}=x^2=0{,}81","in un anno ci sono due semestri. 0,81 vuol dire il 19% in meno")],
   "I conti della formula, uno alla volta.\n#il primo pezzo sotto la radice|8.000^2|64.000.000\n#il secondo|4 × 2.000 × 8.820|70.560.000\n#la somma|64.000.000 + 70.560.000|134.560.000\n#la radice, scritta con 1 ÷ 2 in alto|134.560.000^(1 ÷ 2)|11.600\n#sotto la frazione|2 × 2.000|4.000\n#x|(11.600 − 8.000) ÷ 4.000|0,90\n#in un anno|0,90^2 − 1|−19%","Con versamenti in tante date diverse di solito non c'è una formula. Si prova un tasso, si guarda quanto verrebbe, e si corregge: lo fa il computer."),
  quandono("Come si scrive un giudizio onesto","Sono quattro domande. Ognuna ha la sua risposta, e nessuna sostituisce le altre.",
   [("Che cosa ha fatto il fondo?","+5%, per chi era dentro da gennaio. Nora ha versato in due volte, quindi per lei non vale"),("È tanto o è poco?","serve un indice, cioè la media di investimenti simili. Mettiamo che un indice simile abbia fatto +7%\n#la differenza|5% − 7%|−2%\nIn quel caso il fondo è salito, ma 2 € in meno degli altri ogni 100"),("Che cosa hanno fatto i soldi di Nora?","−1.180 €, e un tasso interno di −19%: dipende anche dalle date"),("Il gestore è bravo?","un anno non basta per dirlo. E la perdita di Nora non dice niente su di lui: la data non l'ha scelta il gestore")],
   "Se in un giudizio manca una di queste domande, falla tu."),
  spiega(("Che cosa diresti a Nora in due frasi?",["il fondo è salito quando avevi dentro 2.000 €, ed è sceso quando ne avevi 10.500","il +5% racconta il fondo, il −19% racconta i tuoi soldi"]),
   ("Perché i due numeri sono veri tutti e due?",["rispondono a due domande diverse","il primo ignora quanto e quando versi, il secondo lo conta"]),
   ("Quando invece coincidono?",["quando in mezzo non entrano e non escono soldi","anche con i versamenti, se il fondo cresce sempre allo stesso ritmo"]),
   ("Metti 1.000 € a gennaio e 2.000 a luglio. Il fondo fa +20% fino a giugno, poi −15%. Quanto hai a dicembre?",r"(1.000\times1{,}20+2.000)\times0{,}85","2.720 €","Un semestre alla volta. Il 20% in più vuol dire per 1,20.\n#il 15% in meno|1 − 15%|0,85\n#a giugno|1.000 × 1,20|1.200 €\n#a luglio|1.200 + 2.000|3.200 €\n#a dicembre|3.200 × 0,85|2.720 €\n#hai versato|1.000 + 2.000|3.000 €\n#hai perso|3.000 − 2.720|280 €\n#il fondo|1,20 × 0,85 − 1|2%\nIl fondo ha fatto +2%, tu hai perso 280 €."))],
 adesso="Due numeri diversi, due domande diverse.",scena=[['grafico','il fondo: +5%'],['pila','e Nora?',1]],serve="Nu1.3.2",
 vero="Spiega a qualcuno, con parole tue, come un fondo può guadagnare mentre un suo cliente perde. Usa i numeri di Nora: 2.000 € prima della salita, 10.500 prima della discesa. Se l'altro ti sa ripetere il perché, il corso è tuo.")

# ---- l'ingresso del capitolo e le consegne degli esercizi
racconto('Nu1',10,"La funivia va dritta, la montagna no. Finché il cavo sta vicino al fianco, Rally vede la roccia e si fida. Poi il cavo continua, sempre dritto, e sotto c'è solo nebbia.",
 ["disegnare la retta che riassume tanti punti", "dire dove quella retta smette di valere", "spiegare a Nora perché il fondo guadagna e lei no"])
consegna('Nu1-10-1',"Trascina i tre pallini gialli: quante vaschette vende a 30, 35 e 40 gradi?","Un gelataio ha segnato le vendite fino a 25 gradi: sono i pallini neri. Oltre i 25 gradi non ha dati. Metti i pallini dove pensi tu, poi confronta con le vendite vere.")
consegna('Nu1-10-2',"Tocca i 3 grafici in cui la retta inganna","In tutti e quattro la retta è la stessa, e R quadro è il 67%. Se i punti sono sparsi a caso, un po' sopra e un po' sotto, la retta va bene. Se fanno un altro disegno, inganna.")
consegna('Nu1-10-3',"Ricostruisci l'anno di Marco, in quattro prove","Adesso tocca a Marco, in un altro fondo. Usi quello che hai imparato in tutto il corso.")
consegna(('Nu1-10-3', 0),"Calcola che cosa ha fatto il fondo, senza guardare Marco","Il fondo Boreale fa −20% da gennaio a giugno, e +20% da luglio a dicembre.")
consegna(('Nu1-10-3', 1),"Adesso segui i soldi di Marco","Marco mette 1.000 € a inizio gennaio e 2.500 € a inizio luglio.")
consegna(('Nu1-10-3', 2),"Alza il tasso finché le due barre sono uguali","Cerchi il tasso interno: quello che, tenuto fisso tutto l'anno, porta i versamenti di Marco proprio a 3.960 €. Parti dal −4% del fondo.","le due barre uguali")
