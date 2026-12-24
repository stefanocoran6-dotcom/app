"""Nu1, capitolo 10, «Una retta tra due variabili». La funivia. Con la prova finale del corso."""
from scrivi import *
ck(10+3*45,145); ck(10+3*-5,-5); ck(10+3*20,70); ck((-10*-30+0+10*30)/200,3); ck(10+3*25,85); ck(5+2*4,13)
def reg(P):
    n=len(P); mx=sum(p[0] for p in P)/n; my=sum(p[1] for p in P)/n
    sxy=sum((x-mx)*(y-my) for x,y in P); sxx=sum((x-mx)**2 for x,y in P); syy=sum((y-my)**2 for x,y in P); b=sxy/sxx; return my-b*mx,b,sxy**2/sxx/syy
PB=[[8,36],[10,38],[12,49],[14,50],[16,60],[17,58],[19,69],[20,68],[22,79],[24,80],[26,90],[28,92],[30,101]]
a_,b_,_r=reg(PB); ck(b_,3,.03); ck(a_,10,.8)
L('Nu1',10,1,
 scommetti("Un chiosco vende 40 bibite a 10 gradi, 70 a 20 e 100 a 30. Tre in più per ogni grado, precise.","A 45 gradi quante ne vende?",
  ["145: la regola è chiara","Non si può dire","100, più di così non si beve"],1,
  "La regola dice 145. Ma a 45 gradi nessuno esce di casa, e il chiosco non li ha mai visti. A −5 la stessa regola prevede −5 bibite."),
 guarda(fig('nuvola',x=[-8,46],y=[-22,155],p=[[x,y,'a'] for x,y in PB],rette=[["10+3*x",'m',"8","30"],["10+3*x",'c',"-8","8"],["10+3*x",'c',"30","46"]],yl=[["145","145 bibite?"]],xl=[["-6","−6°"],["8","8°"],["30","30°"],["45","45°"]],leg=[['m','dove ci sono i punti'],['c','dove si tira a indovinare']]),
  "Dove ci sono i punti, la retta è un buon riassunto. Fuori dai punti è solo una riga che continua. Nessuno ha misurato che cosa succede lì.",
  "«Tre bibite in più per grado» racconta una primavera e un'estate normali. A 45 gradi non cambia solo la temperatura: cambia la gente. Alle undici sono tutti in casa con le tapparelle giù.",
  "Più caldo, più bibite. A 100 gradi compro uno yacht."),
 fai('disegna',"Un gelataio ha segnato quante vaschette vende, fino a 25 gradi. Sale di 15 ogni cinque gradi, preciso.","Disegna come continua, fino a 40 gradi",
  "Fino a 30 la retta regge, poi la gente resta in casa. I numeri di prima non potevano dirlo: a 40 gradi non c'erano mai stati.",
  disegna=dict(x=["10°","15°","20°","25°","30°","35°","40°"],veri=[40,55,70,85,100,92,55],noti=4,min=0,max=150,step=1,u="n0",vicino=15)),
 domanda("Un'analista ha visto che per ogni punto di PIL in più le vendite di Velonda crescono del 2%. I suoi dati vanno da −1% a +3% di PIL. Per quale previsione ti fidi di più?",
  [("Con il PIL a +2%",1),("Con il PIL a −6%, per vedere il caso brutto","È lontanissimo dai suoi dati. In una crisi vera la gente smette di comprare bici, e la regola salta."),("Con il PIL a +8%","Non l'ha mai visto nessuno, in quei dati.")],
  "Quale numero sta dentro quelli che ha misurato?","Tra −1 e +3 la retta l'ha imparata dai dati. Il caso brutto è quello che interessa di più, ed è proprio quello su cui la retta sa meno."),
 nome("Retta di regressione","La retta che passa più vicino a tutti i punti si chiama **retta di regressione**. Quanto sale per ogni passo è la **pendenza**.",
  [("a 20 gradi",r"\A{70}=\B{10}+\C{3}\times\D{20}"),("con le lettere",r"\A{y}=\B{a}+\C{b}\,\D{x}")],
  [("y","le bibite previste"),("a","quante a zero gradi, secondo la retta"),("b","quante in più per ogni grado: la pendenza"),("x","i gradi")],"La regola direbbe 145. Ma vale solo dove ha visto dei punti."),
 piana=d3("Una retta dice: 5 più 2 per ogni ora. Quanto prevede dopo 4 ore?",[("13",1),("28","Hai sommato 5 e 2 prima di moltiplicare. Il 2 va per le ore, il 5 no."),("8","Manca il 5 di partenza.")],"5 più 8."),
 tosta=d3("I dieci gestori migliori di un anno, l'anno dopo fanno in media un risultato normale. Qual è la spiegazione più semplice?",[("In parte erano stati fortunati",1),("Si sono montati la testa","Succede anche con i dadi, che la testa non se la montano."),("Gli altri li hanno copiati","Può darsi. Ma succede anche nei voti a scuola e nelle corse, dove non copia nessuno.")],
  "Chi arriva primo di solito è bravo e fortunato insieme. L'anno dopo la bravura resta, la fortuna no. Si chiama ritorno verso la media.","Che cosa serve, oltre alla bravura, per arrivare primo su mille?"),
 fondo=[perche("Da dove esce la pendenza?",["le distanze si misurano dalle due medie","si paga il quadrato di ogni errore"],
   [(r"E(b)=\sum\big(\Delta y_i-b\,\Delta x_i\big)^2","quanto sono lontani, in tutto, i punti dalla retta"),(r"\sum\Delta x_i\big(\Delta y_i-b\,\Delta x_i\big)=0","nel punto migliore, muovere b non aiuta più"),(r"b=\dfrac{\sum\Delta x_i\,\Delta y_i}{\sum\Delta x_i^2}","isoli b"),(r"b=\dfrac{\mathrm{cov}(x,y)}{\mathrm{var}(x)}","sopra e sotto hanno un nome")],
   "40, 70 e 100 bibite a 10, 20 e 30 gradi: 600 diviso 200 fa 3.","Se la temperatura non cambia mai var(x) = 0: con un solo punto di x non c'è nessuna retta."),
  quandono("Dentro, fuori e al bordo","",
   [("Tra due punti misurati","si dice interpolare: di solito va bene"),("Oltre l'ultimo punto","si dice estrapolare: la retta continua, la realtà no"),("Un risultato eccezionale","la volta dopo torna verso la media, da solo"),("Un punto lontanissimo dagli altri","può girare tutta la retta verso di sé")],
   "Prima di usare una retta chiedi da dove a dove vanno i suoi punti. È la sua zona di garanzia."),
  spiega(("Che cos'è la retta di regressione?",["la retta più vicina a tutti i punti","la pendenza dice quanto cambia y per ogni passo di x"]),
   ("Perché fuori dai dati non ci si può fidare?",["nessuno ha misurato che cosa succede","le regole possono cambiare"]),
   ("Quando un risultato eccezionale non si ripete?",["quando dentro c'era anche fortuna","il ritorno verso la media"]),
   ("La retta dice 10 + 3 per ogni grado. Quante bibite a 25 gradi?",r"10+3\times25","85","25 sta dentro i dati: qui la retta vale."))],
 adesso="Fuori dai suoi punti, la retta tira a indovinare.",scena=[['termometro','30 gradi'],['bicchieri','100 bibite',1]],serve="Nu1.5.2",
 vero="Trova un grafico con una linea tratteggiata che continua nel futuro. Dove finiscono i dati veri? Da lì in poi è un'ipotesi.")

PR=[(1,4),(2,5),(3,17),(4,6),(5,13),(6,15),(7,15),(8,24),(9,23),(10,19),(11,20),(12,32)]
a2,b2,r2_=reg(PR); ck(r2_,.75,.001); ck(a2,3,.05); ck(b2,2,.02)
AX=[10,8,13,9,11,14,6,4,12,7,5]; AY=[[8.04,6.95,7.58,8.81,8.33,9.96,7.24,4.26,10.84,4.82,5.68],[9.14,8.14,8.74,8.77,9.26,8.10,6.13,3.10,9.13,7.26,4.74],[7.46,6.77,12.74,7.11,7.81,8.84,6.08,5.39,8.15,6.42,5.73]]; X4=[8]*7+[19]+[8]*3; Y4=[6.58,5.76,7.71,8.84,8.47,7.04,5.25,12.50,5.56,7.91,6.89]
for x,y in [(AX,AY[0]),(AX,AY[1]),(AX,AY[2]),(X4,Y4)]: q=reg(list(zip(x,y))); ck(q[0],3,.01); ck(q[1],.5,.001); ck(q[2],.67,.005)
def pic(x,y): return fig('nuvola',x=[3,20],y=[2,14],p=[[a,b,'a'] for a,b in zip(x,y)],rette=[["3+0.5*x",'m']])
ck(1-25/100,.75); ck(math.sqrt(.25),.5); ck(1-20/200,.9); ck(1-64/100,.36); ck(math.sqrt(.64),.8); ck(.866**2,.75,.001)
L('Nu1',10,2,
 scommetti("Una retta «spiega il 75%» delle vendite. Vuol dire che gli errori, al quadrato, sono scesi da 100 a 25.","E ogni singola previsione, quanto sbaglia rispetto a prima?",
  ["Quasi niente","Un quarto di prima","La metà di prima"],2,
  "La metà. Il 75% conta gli errori al quadrato. Sulla singola previsione ti restano ancora grosse sorprese.",esito="Sbaglia"),
 guarda(fig('nuvola',x=[0,13],y=[0,36],p=[[x,y,'a'] for x,y in PR],rette=[["3+2*x",'m']],scarti=1,xl=[["1","gennaio"],["12","dicembre"]],leg=[['a','le vendite vere'],['m','la retta, 75%']]),
  "I trattini rossi sono gli errori che restano. La retta prende la direzione, e il 75% sembra tanto. Ma guarda marzo e dicembre: il punto vero sta lontano.",
  "Prima, senza retta, sbagliavi di 10 biciclette alla volta. Adesso di 5. È un bel passo avanti. Ma se devi ordinare i pezzi per domani, 5 biciclette sono ancora tante.",
  "75%! È promosso con un bel voto."),
 fai('indagine',"Quattro grafici. La retta è la stessa e «spiega» sempre il 67%.","In quali grafici la retta inganna?",
  "Il 67% era identico in tutti e quattro. Un numero solo non sostituisce un'occhiata al grafico.",
  fig=fig('quadro',f=[["A",pic(AX,AY[0])],["B",pic(AX,AY[1])],["C",pic(AX,AY[2])],["D",pic(X4,Y4)]]),
  indizi=dict(righe=[
   ["Grafico A",None,0,"Punti sparsi intorno alla retta. Qui racconta bene quello che c'è."],
   ["Grafico B",None,1,"È una curva perfetta. La retta sbaglia sempre nello stesso modo: troppo bassa in mezzo, troppo alta ai lati."],
   ["Grafico C",None,1,"Dieci punti in fila perfetta, e uno fuori posto che gira tutta la retta."],
   ["Grafico D",None,1,"Dieci punti sulla stessa verticale. Senza quello lontano non ci sarebbe nessuna retta."]])),
 domanda("Due serie salgono da vent'anni, e la retta tra le due spiega il 96%. Poi guardi solo di quanto cambiano ogni anno: spiega il 2%. Quale numero dice se una aiuta a prevedere l'altra?",
  [("Il 2%",1),("Il 96%: è molto più alto","È alto perché tutte e due salgono nel tempo. Anche con due cose senza parentela viene così."),("La media dei due","Misurano due cose diverse: non si mescolano.")],
  "È il caso delle case e dei telefoni.","Tolta la salita non resta quasi niente. Un numero altissimo tra due cose che crescono non è una scoperta."),
 nome("R quadro","Quanta parte delle oscillazioni prende la retta si chiama **R quadro**. Quanto sbaglia ancora ogni previsione è l'**errore di regressione**, ed è un altro numero.",
  [("le vendite",r"\A{75\%}=1-\dfrac{\B{25}}{\C{100}}"),("con le lettere",r"\A{R^2}=1-\dfrac{\B{E_1}}{\C{E_0}}")],
  [("R^2","quanta parte prende la retta"),("E_1","gli errori al quadrato, con la retta"),("E_0","gli errori al quadrato, senza")],"Il 75% in meno al quadrato vuol dire la metà in meno su ogni previsione."),
 piana=d3("Senza la retta gli errori al quadrato fanno 200. Con la retta 20. Quanto spiega?",[("Il 90%",1),("Il 10%","Questo è quello che resta fuori."),("Il 20%","20 è quanto resta, non la percentuale.")],"Ne ha tolti 180 su 200."),
 tosta=d3("Una retta prevede le vendite da una sola informazione. Ne aggiungi dieci scelte a caso, che non c'entrano niente. Che cosa fa R quadro, la parte spiegata?",[("Sale lo stesso",1),("Scende: sono inutili","Non può scendere: al massimo la retta le ignora."),("Resta fermo","Quasi mai. Per puro caso qualcuna si adatta un po' ai dati vecchi.")],
  "Più manopole hai, meglio copi il passato. Per questo si prova la retta su dati che non ha mai visto: lì le informazioni inutili fanno danni.","Con più manopole da girare è più facile o più difficile avvicinarsi ai punti?"),
 fondo=[perche("Perché si può dividere in due?",["la retta è quella dei minimi quadrati","ha un termine fisso a"],
   [(r"y_i-\bar y=(\hat y_i-\bar y)+(y_i-\hat y_i)","ogni distanza dalla media: un pezzo lo prende la retta, l'altro resta"),(r"\textstyle\sum(y_i-\bar y)^2=\sum(\hat y_i-\bar y)^2+\sum(y_i-\hat y_i)^2","al quadrato il pezzo misto si cancella"),(r"R^2=1-\dfrac{\sum(y_i-\hat y_i)^2}{\sum(y_i-\bar y)^2}","dividi per il totale"),(r"R^2=\rho^2","con una sola x è la correlazione al quadrato")],
   "Correlazione 0,866: R² = 0,75.","Se la retta è piatta non spiega niente: R² = 0."),
  quandono("Prevedere la media o prevedere martedì","",
   [("La media di tutti i giorni a 20 gradi","intervallo stretto"),("Martedì prossimo, 20 gradi","più largo: c'è anche il capriccio del giorno"),("Una temperatura lontana dal centro","si allarga ancora"),("Due serie che salgono nel tempo","R² altissimo, previsione inutile")],
   "Se devi decidere qualcosa chiedi l'errore di regressione, in euro o in pezzi. R quadro da solo non te lo dice."),
  spiega(("Che cosa misura R quadro?",["quanta parte delle oscillazioni prende la retta","conta gli errori al quadrato"]),
   ("Perché un R quadro alto può non servire a prevedere?",["due serie che salgono lo fanno alto da sole","può nascondere una curva o un punto solo"]),
   ("Quando ti fidi?",["quando hai guardato il grafico","quando funziona su dati nuovi"]),
   ("Gli errori al quadrato scendono da 100 a 64. Quanto vale R quadro, e di quanto scende l'errore tipico?",r"1-\dfrac{64}{100}\quad\text{e}\quad1-\sqrt{0{,}64}","36% e 20%","L'errore scende sempre meno di quanto sembra."))],
 adesso="Prima guardo il grafico, poi R quadro.",scena=[['grafico','spiega il 75%'],['lente','prevede bene?',1]],serve="Nu1.10.1",
 fonti=[("F. J. Anscombe, «Graphs in Statistical Analysis», The American Statistician, 1973: i quattro grafici con la stessa retta",None)],
 vero="Se al lavoro qualcuno mostra una retta su un grafico, fai una domanda sola: di quanto sbaglia, di solito, in euro?")

ck(1.25*.84,1.05); ck(2000*1.25,2500); ck(10500*.84,8820); ck(10000-8820,1180); xn=(-8000+math.sqrt(8000**2+4*2000*8820))/4000; ck(xn,.9,1e-9); ck(xn**2-1,-.19,1e-9); ck(10000*1.05,10500); ck((1.3*.8*1.05)**(1/3)-1,.0298,.0001); ck(1.05/1.03-1,.0194,.0001); ck((1000*1.1+1000)*.9,1890); ck(math.sqrt(8000**2+4*2000*8820),11600)
L('Nu1',10,3,
 stima("Il fondo Aurora fa +25% nel primo semestre e −16% nel secondo. Nora ci mette 2.000 € a gennaio e altri 8.000 a luglio.","A dicembre, di quanto è sotto?",0,3000,20,1180,250,"€",
  "1.180 €. E il fondo ha chiuso l'anno a +5%. Sono veri tutti e due, e tocca a te spiegarlo a Nora."),
 guarda(fig('tabella',righe=[["","Il fondo","I soldi di Nora"],["Gennaio","100","2.000 €"],["Giugno","125","2.500 €"],["Luglio","125","10.500 €"],["Dicembre","105","8.820 €"]]),
  "Il +25% ha lavorato su 2.000 €. Il −16% su 10.500. Il gestore ha fatto lo stesso lavoro per tutti. Nora gli ha dato quasi tutti i soldi appena prima della parte brutta.",
  "Se avesse messo tutti i 10.000 € a gennaio, a dicembre ne avrebbe 10.500. Stesso fondo, stessi soldi, 500 € in più invece di 1.180 in meno. Le date hanno fatto tutto.",
  "Uno dice +5, l'altro −1.180. Uno dei due mente."),
 fai('prova',"Quattro pezzi, con gli attrezzi di tutto il corso.","Ricostruisci l'anno di Nora",
  "Il fondo, i soldi, la media vera, la fortuna. Quattro domande diverse, quattro attrezzi diversi.",
  parti=[
   dict(x="Primo: il lavoro del gestore, senza Nora.",meta="Quanto ha fatto il fondo?",fatto="+5%, per chiunque ci fosse dentro dal primo giorno.",titolo="Fondo Aurora",conto=[
     scrivi("100 € a gennaio. Dopo il +25%, quanti sono?",125,"€",r=["Giugno","125 €"]),scrivi("Poi −16%. Quanti ne restano?",105,"€",r=["Dicembre","105 €","tot"],no="125 per 0,84.")]),
   dict(x="Secondo: i soldi di Nora. Cerca il tasso annuo che porta 2.000 € per un anno, e 8.000 per mezzo, a quello che ha davvero.",meta="Quale tasso fa tornare i conti di Nora?",fatto="−19%. È il suo tasso interno, e non parla del gestore: parla delle sue date.",
     leva=dict(nome="Tasso di un anno",min=-30,max=10,step=1,da=5,u='p',calc=dict(q="1+x/100",v="2000*q+8000*rad(q)"),val=[["Con questo tasso avrebbe","v","e0"],["Ha davvero","8820","e0"]],ok="abs(v-8820)<1",a=-19,
      fig=barre([["Con questo tasso",[["v",'g']],"{v|e0}"],["Davvero",[[8820,'m']],"8.820 €"]],max=10800))),
   d3("Terzo: un altro fondo fa +30, −20 e +5% in tre anni. Quanto è cresciuto davvero ogni anno?",[("Circa il 3%",1),("Il 5%: è la media","15 diviso 3 fa 5, ma le percentuali si moltiplicano."),("Il 15%","Questa è la somma dei tre anni.")],"1,30 × 0,80 × 1,05 fa 1,092. La radice cubica è 1,03."),
   d3("Quarto: Aurora ha battuto l'indice tre anni su tre. Basta per dire che il gestore è bravo?",[("No: anche una moneta a volte ci riesce",1),("Sì, tre su tre non è un caso","Tre teste di fila escono una volta su otto. E i fondi sono migliaia."),("No, ha perso i soldi di Nora","Quelli li hanno persi le date. Il gestore è un'altra domanda.")],"Per distinguere bravura e fortuna servono molti anni, non tre.")]),
 domanda("Un fondo fa +25% entro giugno e −16% dopo. A luglio un consulente dice a Nora di aggiungere 8.000 €, e a dicembre lei è sotto di 1.180. Lui: «Il fondo ha fatto +5%, di che cosa si lamenta?» Che cosa gli risponde?",
  [("Il fondo è andato bene, il suo consiglio no",1),("Il fondo ha mentito sul rendimento","No: +5% è giusto, per chi era dentro da gennaio."),("Niente: +5% è +5%","Per il fondo. Il tasso dei soldi di Nora è −19%, e la data l'ha scelta lui.")],
  "Chi ha deciso la data dei versamenti?","Ognuno risponde di quello che ha deciso. Il gestore dei titoli, chi consiglia dei momenti."),
 nome("Un anno, due rendimenti","Il rendimento **pesato per il tempo** giudica il fondo. Il **tasso interno** racconta i soldi, con le loro date.",
  [("il fondo",r"\A{5\%}=\B{1{,}25}\times\B{0{,}84}-1"),("i soldi di Nora",r"\C{2.000}\,x^2+\C{8.000}\,x=\D{8.820}"),("la soluzione",r"x=0{,}90\ \Rightarrow\ \A{x^2-1=-19\%}")],
  [("x","la crescita di mezzo anno che fa tornare i conti"),("x^2","la crescita di un anno intero"),(r"\D{8.820}","quello che le è rimasto")],conto="È sotto di"),
 piana=d3("Un fondo fa +10%, poi −10%. Chi ha messo i soldi all'inizio e non li ha toccati, come sta?",[("Sotto dell'1%",1),("In pari","1,10 × 0,90 fa 0,99."),("Dipende da quanto ha messo","In euro sì. In percentuale è uguale per tutti.")],"Le percentuali si moltiplicano, non si sommano."),
 tosta=d3("Il fondo Aurora chiude l'anno a +5%, già tolti l'1,5% di costi. Nello stesso anno i prezzi salgono del 3%. Quanto ha guadagnato davvero, in cose che può comprare, chi era dentro da gennaio?",[("Circa il 2%",1),("Lo 0,5%: 5 meno 3 meno 1,5","I costi erano già tolti: così li paghi due volte."),("Il 5%","Questa è la cifra. Ma con quella cifra compri meno di prima.")],
  "1,05 diviso 1,03 fa 1,019. È il tasso reale della torre dell'orologio, nel primo corso.","I costi sono già dentro il 5%. I prezzi no."),
 fondo=[perche("Da dove esce −19%?",["due versamenti, a sei mesi di distanza","x è la crescita di mezzo anno"],
   [(r"2.000\,x^2+8.000\,x=8.820","il primo versamento lavora due semestri, il secondo uno"),(r"x=\dfrac{-8.000+\sqrt{8.000^2+4\cdot2.000\cdot8.820}}{2\cdot2.000}","è un'equazione di secondo grado"),(r"x=\dfrac{-8.000+11.600}{4.000}=0{,}90","si tiene la soluzione positiva"),(r"1+i=x^2=0{,}81","due semestri da 0,90: −19%")],
   "2.000 × 0,81 + 8.000 × 0,90 = 8.820.","Con tre date o più non c'è una formula: si prova un tasso, si guarda se avanza, si corregge."),
  quandono("Come si scrive un giudizio onesto","Quattro righe, e ognuna risponde a una domanda sola.",
   [("Che cosa ha fatto il fondo?","+5%, chiunque ci fosse dentro"),("È tanto o poco?","serve un confronto con un indice simile"),("Che cosa hanno fatto i soldi di Nora?","−19%, per via delle date"),("Il gestore è bravo?","un anno non basta per dirlo")],
   "Se in un giudizio manca una di queste righe, chiedila."),
  spiega(("Che cosa diresti a Nora in due frasi?",["il fondo è salito, ma quasi tutti i tuoi soldi sono arrivati dopo la salita","il fondo ha fatto +5, i tuoi soldi −19"]),
   ("Perché i due numeri sono veri tutti e due?",["rispondono a due domande diverse","uno ignora le date, l'altro no"]),
   ("Quando invece coincidono?",["quando non ci sono versamenti in mezzo"]),
   ("Nora mette 1.000 € a gennaio e 1.000 a luglio. Il fondo fa +10%, poi −10%. Quanto ha a dicembre?",r"(1.000\times1{,}10+1.000)\times0{,}90","1.890 €","Il fondo −1%, lei sotto di 110 €."))],
 adesso="Due numeri diversi, due domande diverse.",scena=[['grafico','il fondo +5%'],['pila','Nora −1.180 €',1]],serve="Nu1.3.2",
 vero="Prova a spiegare a qualcuno, con parole tue, come un fondo può guadagnare mentre un suo cliente perde. Se ci riesci in due frasi, il corso è tuo.")

# ---- l'ingresso del capitolo e le consegne degli esercizi
racconto('Nu1',10,"La funivia va dritta, la montagna no. Finché resta vicina al fianco si vede tutto. Poi il cavo continua, e sotto non c'è più niente.",
 ["disegnare la retta che passa tra i punti", "fermarti dove finiscono i dati", "spiegare a Nora perché il fondo guadagna e lei no"])
consegna('Nu1-10-1',"Trascina i pallini: quante vaschette vende, fino a 40 gradi?","Un gelataio ha segnato le vendite fino a 25 gradi: 15 vaschette in più ogni cinque gradi. Come continua, secondo te?")
consegna('Nu1-10-2',"Tocca i 3 grafici in cui la retta inganna","Quattro grafici. La retta è la stessa, e «spiega» sempre il 67%.")
consegna('Nu1-10-3',"Ricostruisci l'anno di Nora, in quattro pezzi","Usi quello che hai imparato in tutto il corso.")
consegna(('Nu1-10-3', 0),"Calcola quanto ha fatto il fondo")
consegna(('Nu1-10-3', 1),"Abbassa il tasso finché i due numeri sono uguali",None,"i due numeri uguali")
