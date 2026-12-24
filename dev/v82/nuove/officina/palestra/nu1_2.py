"""La palestra di Nu1, capitolo 2, «Quanto vale una fila di pagamenti?»: 4 stampi facili, 4 medi, 4 da esame, e il caso lungo.
I tassi mensili hanno al massimo due decimali (il tasso dell'anno è un multiplo di 0,6 o di 1,2): così dividere per 12 non lascia code.
vero: lo stesso risultato senza nessun arrotondamento in mezzo. Si tengono solo i numeri per cui le due strade danno la stessa cifra scritta."""
from stampi import *
MESE="Il tasso scritto è nominale: per averlo di un mese si divide per 12."

# ------------------------------------------------------------------ facili: tre risposte, le sbagliate sono errori veri
stampo('tre-gennaio',1,"Tre versamenti a inizio anno",1,"montante di una rendita anticipata",[
  veste("Metti {C|e0} su un conto ogni 1° gennaio, per tre anni. Il conto rende {r|il} l'anno. Nessuno tocca niente.","Quanto trovi alla fine del terzo anno?"),
  veste("Un nonno mette {C|e0} all'inizio di ogni anno sul libretto del nipote, per tre anni. Il libretto rende {r|il} l'anno.","Quanto c'è sul libretto alla fine del terzo anno?"),
  veste("Un'associazione mette da parte {C|e0} all'inizio di ogni anno, per tre anni. I soldi rendono {r|il} l'anno.","Quanto ha alla fine del terzo anno?")],
 num=dict(C=(200,2000,50),r=(2,8,.5)),primo=dict(C=500,r=4),se=["ris==arr(vero,2)"],
 calc=dict(q="1+r/100",a="arr(C*q^3,2)",b="arr(C*q^2,2)",c="arr(C*q,2)",vero="C*q^3+C*q^2+C*q",ris="arr(a+b+c,2)"),
 passi=[("Il primo versamento rende per tre anni","È sul conto dal primo giorno. Ogni anno si moltiplica per {q|x}.",r"@C|n0@\times@q|x@^{3}=@a|n2@","€"),
  ("Il secondo rende per due anni","Arriva un anno dopo il primo.",r"@C|n0@\times@q|x@^{2}=@b|n2@","€"),
  ("Il terzo rende per un anno","Lo versi all'inizio del terzo anno, quindi rende anche lui.",r"@C|n0@\times@q|x@=@c|n2@","€"),
  ("Adesso li sommi","Sono tutti e tre alla stessa data: la fine del terzo anno.",r"@a|n2@+@b|n2@+@c|n2@=@ris|n2@","€")],
 errori=[("arr(C*q^2+C*q+C,2)","Hai fatto i conti come se versassi a fine anno. Così l'ultimo versamento non rende niente. Qui arriva all'inizio dell'anno, e rende anche lui."),
  ("arr(3*C*q^3,2)","Hai fatto rendere per tre anni tutti e tre i versamenti. Il secondo ha solo due anni, il terzo uno."),
  ("arr(3*C*q,2)","Hai dato a tutti e tre un anno solo di interessi. Il primo versamento ne ha tre."),
  ("arr(ris+C,2)","Hai aggiunto un quarto versamento, appena fatto. Qui sono tre, e alla fine del terzo anno ti fermi.")],
 forma=[("con le lettere",r"\A{F}=\B{C}\cdot\dfrac{(1+\C{r})^{\D{n}}-1}{\C{r}}\cdot(1+\C{r})")],legenda=[("F","quanto trovi alla fine"),("C","ogni versamento"),("r","il tasso di un anno"),("n","quanti versamenti sono")],
 prova="Con la formula: {C|e0} × ({q|x}³ − 1) ÷ {r/100|x} × {q|x}. Viene lo stesso numero.",trucco="Scrivi accanto a ogni versamento per quanti anni rende. A inizio anno: 3, 2, 1. A fine anno: 2, 1, 0.")

stampo('per-sempre',1,"Una fila che non finisce, e cresce",2,"rendita perpetua crescente",[
  veste("Un terreno è affittato. Il prossimo affitto arriva tra un anno: {C|e0}. Poi cresce {g|del} ogni anno, per sempre. Il tasso è {r|il}.","Quanto valgono oggi tutti gli affitti?"),
  veste("Una fondazione vuole pagare una borsa di studio ogni anno, per sempre. La prima è tra un anno: {C|e0}. Poi cresce {g|del} l'anno. I soldi della fondazione rendono {r|il}.","Quanto deve avere da parte oggi?"),
  veste("Un'azienda pagherà un dividendo di {C|e0} tra un anno, a chi ha un certo pacchetto di azioni. Immagina che cresca {g|del} l'anno, per sempre. Il tasso è {r|il}.","Quanto valgono oggi tutti quei dividendi?")],
 num=dict(C=(1000,12000,500),r=(4,9,.5),g=(1,3,.5)),primo=dict(C=6000,r=5,g=2),se=["r-g>=2"],
 calc=dict(d="r-g",ris="arr(C/(d/100),2)"),fm='e0',tol='0.5',
 passi=[("Togli la crescita dal tasso","Il tasso fa valere meno i pagamenti lontani. La crescita li fa valere di più. Conta la differenza.",r"@r|p@-@g|p@=@d|p@",""),
  ("Dividi il prossimo pagamento per la differenza","Il prossimo pagamento è {C|e0}, quello che arriva tra un anno.",r"\dfrac{@C|n0@}{@d/100|x@}=@ris|n2@","€")],
 errori=[("arr(C/(r/100),2)","Hai lasciato fuori la crescita. Così vale solo per un pagamento che resta sempre uguale."),
  ("arr(C*(1+g/100)/(d/100),2)","Hai fatto crescere anche il primo pagamento. Ma {C|e0} è già la cifra dell'anno prossimo."),
  ("arr(ris/(1+r/100),2)","Hai riportato il risultato indietro di un altro anno. Ma la divisione dà già il valore di oggi."),
  ("arr(ris+C,2)","Hai aggiunto un pagamento subito. Il primo arriva tra un anno, e la divisione lo conta già."),
  ("arr(C/((r+g)/100),2)","Hai sommato la crescita al tasso. Va tolta: un pagamento che cresce vale di più, non di meno.")],
 forma=[("con le lettere",r"\A{V}=\dfrac{\B{C}}{\C{r}-\D{g}}")],legenda=[("V","quanto vale oggi"),("C","il pagamento tra un anno"),("r","il tasso"),("g","di quanto cresce ogni anno")],
 prova="Metti {ris|e0} {r|al}: tra un anno ne prendi {C|e0} e ne resta {g|il} in più di prima. L'anno dopo ricominci da capo, e non finisce mai.",trucco="Prima di dividere controlla due cose: il pagamento è quello di domani, e la crescita è più bassa del tasso.")

stampo('tre-da-oggi',1,"Tre pagamenti visti da oggi",3,"valore attuale di una rendita posticipata",[
  veste("Un cliente ti deve {C|e0} l'anno per tre anni. Il primo pagamento arriva tra un anno. I tuoi soldi rendono {r|il}.","Quanto valgono oggi i tre pagamenti?"),
  veste("Una borsa di studio paga {C|e0} alla fine di ogni anno, per tre anni. Il tasso è {r|il}.","Quanto vale oggi tutta la borsa?"),
  veste("Hai vinto un premio in tre parti: {C|e0} tra un anno, {C|e0} tra due, {C|e0} tra tre. Il tasso è {r|il}.","Quale cifra, avuta subito, vale uguale?")],
 num=dict(C=(200,5000,100),r=(3,10,.5)),primo=dict(C=1000,r=5),se=["ris==arr(vero,2)"],
 calc=dict(q="1+r/100",a="arr(C/q,2)",b="arr(C/q^2,2)",c="arr(C/q^3,2)",vero="C/q+C/q^2+C/q^3",ris="arr(a+b+c,2)"),
 passi=[("Il primo arriva tra un anno","Lo riporti a oggi con una divisione sola.",r"@C|n0@\div@q|x@=@a|n2@","€"),
  ("Il secondo arriva tra due anni","Dividi due volte.",r"@C|n0@\div@q|x@^{2}=@b|n2@","€"),
  ("Il terzo arriva tra tre anni","Dividi tre volte. È quello che oggi vale meno.",r"@C|n0@\div@q|x@^{3}=@c|n2@","€"),
  ("Adesso li sommi","Sono tutti visti da oggi, quindi si possono sommare.",r"@a|n2@+@b|n2@+@c|n2@=@ris|n2@","€")],
 errori=[("arr(3*C/q,2)","Hai riportato indietro tutto di un anno solo. Il secondo pagamento arriva tra due anni, il terzo tra tre."),
  ("arr(3*C/q^3,2)","Hai riportato indietro tutto di tre anni. Solo l'ultimo pagamento arriva tra tre anni."),
  ("arr(C+C/q+C/q^2,2)","Hai contato il primo pagamento come se arrivasse subito. Arriva tra un anno."),
  ("arr(3*C-6*C*r/100,2)","Hai tolto {r|il} per ogni anno di attesa. Per tornare indietro nel tempo si divide, non si toglie.")],
 forma=[("con le lettere",r"\A{V}=\B{C}\cdot\dfrac{1-(1+\C{r})^{-\D{n}}}{\C{r}}")],legenda=[("V","quanto vale oggi"),("C","ogni pagamento"),("r","il tasso di un anno"),("n","quanti pagamenti sono")],
 prova="Metti {ris|e2} su un conto {r|al} e prendi {C|e0} alla fine di ogni anno: dopo tre anni resta zero.",trucco="Il numero di anni che mancano è il numero di volte che dividi.")

stampo('una-rata',1,"Quanto scende il debito",4,"quota interessi, quota capitale, debito residuo",[
  veste("Devi ancora {D|e0} di un prestito {j|al} l'anno, nominale. A fine mese paghi la rata: {R|e0}.","Quanto devi, subito dopo?"),
  veste("Hai comprato una moto a rate. Devi ancora {D|e0}, e il tasso nominale è {j|il} l'anno. A fine mese paghi {R|e0}.","Quanto devi, subito dopo?"),
  veste("Di un mutuo devi ancora {D|e0}. Il tasso nominale è {j|il} l'anno. A fine mese paghi la rata: {R|e0}.","Quanto devi, subito dopo?",
   num=dict(D=(60000,180000,5000),j=[2.4,3,3.6,4.2,4.8],R=(500,1200,50)))],
 num=dict(D=(2000,15000,500),j=[6,7.2,8.4,9,9.6,10.8,12],R=(100,500,10)),primo=dict(D=8000,j=6,R=300),se=["R>=1.5*D*j/1200","R<=0.2*D"],
 calc=dict(i="j/1200",q="arr(D*i,2)",k="arr(R-q,2)",ris="arr(D-k,2)"),
 passi=[("Il tasso di un mese",MESE,r"@j|p@\div12=@j/12|p@",""),
  ("Gli interessi del mese","Si contano su tutto quello che devi, prima di pagare la rata.",r"@D|n0@\times@i|x@=@q|x@","€"),
  ("Il resto della rata toglie debito","Una parte della rata sono interessi. Solo il resto riduce il debito.",r"@R|n0@-@q|x@=@k|n2@","€"),
  ("Il debito nuovo","Togli solo la parte che riduce il debito.",r"@D|n0@-@k|n2@=@ris|n2@","€")],
 errori=[("D-R","Hai tolto tutta la rata dal debito. Ma {q|e2} erano gli interessi del mese."),
  ("arr((D-R)*(1+i),2)","Hai tolto la rata prima di contare gli interessi. Ma per tutto il mese dovevi {D|e0}."),
  ("arr(D-q,2)","Hai tolto dal debito solo gli interessi. È il contrario: gli interessi si pagano e basta, è il resto della rata che toglie debito."),
  ("arr(D+q-k,2)","Hai aggiunto gli interessi e poi tolto solo la parte di debito. Così gli interessi li conti due volte.")],
 forma=[("con le lettere",r"\A{D_1}=\B{D}\cdot(1+\C{i})-\D{R}")],legenda=[("D_1","quanto devi dopo la rata"),("D","quanto devi prima"),("i","il tasso di un mese"),("R","la rata")],
 prova="In un colpo solo: {D|e0} × {1+i|x} − {R|e0}. Viene lo stesso numero.",trucco="Prima gli interessi, poi il debito. Sempre in quest'ordine.")

# ------------------------------------------------------------------ medi: il numero lo scrivi tu
stampo('la-rata',2,"La rata di un prestito",4,"rata costante, ammortamento francese",[
  veste("Per comprare un'auto chiedi {D|e0}. Il tasso nominale è {j|il} l'anno. Restituisci in {A} anni, con rate mensili tutte uguali. La prima è tra un mese.","Quanto è la rata?"),
  veste("Rifai il bagno e chiedi {D|e0} in prestito. Il tasso nominale è {j|il} l'anno, e restituisci in {A} anni. Le rate sono mensili e uguali, la prima tra un mese.","Quanto è la rata?",num=dict(D=(3000,12000,250),j=[6,7.2,8.4,9,9.6,10.8],A=[2,3,4,5])),
  veste("Un mutuo da {D|e0} dura {A} anni. Il tasso nominale è {j|il} l'anno. Le rate sono mensili e uguali, la prima tra un mese.","Quanto è la rata?",num=dict(D=(80000,260000,5000),j=[2.4,3,3.6,4.2,4.8],A=[15,20,25,30]))],
 num=dict(D=(5000,30000,500),j=[4.8,6,7.2,8.4,9],A=[3,4,5,6,7]),primo=dict(D=15000,j=6,A=5),
 calc=dict(i="j/1200",n="A*12",ris="arr(rata(D,i,n),2)"),tol="max(0.02,arr(ris*0.0004,2))",
 passi=[("Il tasso di un mese",MESE,r"@j|p@\div12=@i*100|p@",""),
  ("Il numero delle rate","Dodici all'anno, per {A} anni.",r"@A|n0@\times12=@n|n0@","rate"),
  ("La rata","Il prestito, diviso per quanto vale oggi un euro al mese per {n} mesi. Tutto in un conto solo.",r"\dfrac{@D|n0@\times@i|x@}{1-@1+i|x@^{-@n|n0@}}=@ris|n2@","€")],
 errori=[("arr(rata(D,(1+j/100)^(1/12)-1,n),2)","Hai preso il tasso di un mese con la radice dodicesima. Va bene se quello scritto è effettivo. Questo è nominale: si divide per 12."),
  ("arr(rata(D,j/100,n),2)","Hai usato il tasso di un anno come se fosse di un mese. Prima si divide per 12."),
  ("arr(rata(D,i,n)/(1+i),2)","Questa è la rata se la prima si paga subito. Qui arriva tra un mese."),
  ("arr(rata(D,j/100,A)/12,2)","Hai calcolato la rata di un anno e l'hai divisa per 12. Ma pagando ogni mese il debito scende prima, e gli interessi sono meno."),
  ("arr(D/n+D*i,2)","Questa è solo la prima rata del piano italiano, quello con la rata che scende. Qui la rata è sempre uguale."),
  ("arr(D*(1+j/100*A)/n,2)","Hai contato gli interessi su tutta la cifra per {A} anni. Ma il debito scende a ogni rata."),
  ("arr(D/n,2)","Hai diviso il prestito per il numero di rate. Mancano gli interessi.")],
 forma=[("con le lettere",r"\A{R}=\dfrac{\B{D}\cdot\C{i}}{1-(1+\C{i})^{-\D{n}}}")],legenda=[("R","la rata"),("D","quanto ti prestano"),("i","il tasso di un mese"),("n","quante rate sono")],
 prova="Al contrario: {n} rate da {ris|e2}, riportate a oggi {i*100|al} al mese, devono fare {D|e0}.",trucco="La rata deve stare sopra due numeri: gli interessi del primo mese, {D*i|e2}, e il prestito diviso per le rate, {D/n|e2}.",
 ind="Quanto vale oggi un euro al mese, per tutti i mesi? Poi dividi.")

stampo('quanto-devi',2,"Quanto devi ancora",4,"debito residuo, metodo prospettivo",[
  veste("Hai avuto {D|e0} in prestito {j|al} l'anno, nominale: {n} rate mensili da {R|e2}. Ne hai già pagate {k}.","Vuoi chiudere tutto oggi. Quanto devi?",num=dict(D=(5000,30000,500),j=[4.8,6,7.2,8.4,9,9.6],A=[3,4,5,6,7],k=(6,72,1))),
  veste("Un mutuo da {D|e0}, di {A} anni {j|al} l'anno, nominale, ha rate mensili da {R|e2}. Sono passati {k/12} anni, e hai pagato {k} rate.","Quanto devi ancora?")],
 num=dict(D=(80000,260000,5000),j=[2.4,3,3.6,4.2,4.8],A=[15,20,25,30],k=(24,240,12)),primo=dict(D=180000,j=3.6,A=20,k=60,_v=1),se=["k<=A*12-12","arr(ris,0)==arr(vero,0)"],
 calc=dict(i="j/1200",n="A*12",R="arr(rata(D,i,n),2)",m="n-k",vero="D*(1+i)^k-R*((1+i)^k-1)/i",ris="arr(R*va(i,m),2)"),fm='e0',tol="max(2,arr(ris*0.00005,0))",
 passi=[("Le rate che mancano","Tutte, meno quelle già pagate.",r"@n|n0@-@k|n0@=@m|n0@","rate"),
  ("Il tasso di un mese",MESE,r"@j|p@\div12=@i*100|p@",""),
  ("Quanto valgono oggi le rate che mancano","Il debito di oggi è proprio questo: le {m} rate che mancano, riportate a oggi con il tasso del prestito.",r"@R|n2@\times\dfrac{1-@1+i|x@^{-@m|n0@}}{@i|x@}=@ris|n2@","€")],
 errori=[("arr(R*m,2)","Hai sommato le rate che mancano. Dentro ci sono anche gli interessi dei prossimi mesi: se chiudi oggi non li paghi."),
  ("arr(D*m/n,2)","Hai tolto dal prestito la stessa parte ogni mese. Ma all'inizio la rata toglie poco debito, perché ci sono più interessi."),
  ("arr(D-R*k,2)","Hai tolto dal prestito tutte le rate pagate. Una parte di quelle rate erano interessi."),
  ("arr(R*va(i,m+1),2)","Hai contato una rata in più di quelle che mancano."),("arr(R*va(i,m-1),2)","Hai contato una rata in meno di quelle che mancano."),
  ("arr(R*va(i,k),2)","Hai riportato a oggi le rate già pagate. Servono quelle che mancano: {m}.")],
 forma=[("con le lettere",r"\A{D_k}=\B{R}\cdot\dfrac{1-(1+\C{i})^{-(\D{n}-k)}}{\C{i}}")],legenda=[("D_k","quanto devi dopo k rate"),("R","la rata"),("i","il tasso di un mese"),("n","quante rate sono in tutto"),("k","quante ne hai già pagate")],
 prova="C'è anche la strada che guarda indietro: il prestito cresciuto per {k} mesi, meno le rate pagate con i loro interessi. Fa {vero|e0}, lo stesso numero.",trucco="Il passato non conta. Guarda solo le rate che mancano, e portale a oggi con il tasso del prestito.",
 ind="Il debito di oggi è quanto valgono oggi le rate che mancano, al tasso del prestito.")

stampo('metti-via',2,"Quanto mettere via ogni mese",1,"costituzione di un capitale",[
  veste("Tra {A} anni ti servono {F|e0} per l'anticipo di una casa. Metti via la stessa cifra alla fine di ogni mese. I soldi rendono {t|il} al mese.","Quanto devi mettere via ogni mese?"),
  veste("Tra {A} anni l'auto sarà da cambiare: servono {F|e0}. Metti via la stessa cifra alla fine di ogni mese, e i soldi rendono {t|il} al mese.","Quanto devi mettere via ogni mese?",num=dict(F=(8000,25000,500),A=[3,4,5,6],t=[.1,.15,.2,.25])),
  veste("Un'azienda deve restituire {F|e0} tra {A} anni, tutti insieme. Per arrivarci mette via la stessa cifra alla fine di ogni mese. I soldi rendono {t|il} al mese.","Quanto deve mettere via ogni mese?",num=dict(F=(100000,500000,10000),A=[4,5,8,10],t=[.15,.2,.25,.3]))],
 num=dict(F=(20000,60000,1000),A=[5,6,8,10,12],t=[.1,.15,.2,.25,.3]),primo=dict(F=30000,A=8,t=.2),se=["ris==arr(vero,2)"],
 calc=dict(i="t/100",n="A*12",s="arr(((1+i)^n-1)/i,4)",vero="F*i/((1+i)^n-1)",ris="arr(F/s,2)"),tol="max(0.02,arr(ris*0.0004,2))",
 passi=[("Il numero dei versamenti","Dodici all'anno, per {A} anni.",r"@A|n0@\times12=@n|n0@","versamenti"),
  ("Quanto diventa un euro al mese","Versi 1 € alla fine di ogni mese. Dopo {n} mesi, con gli interessi, hai {s|e2}.",r"\dfrac{@1+i|x@^{@n|n0@}-1}{@i|x@}=@s|n4@",""),
  ("Dividi la cifra che ti serve","Se 1 € al mese diventa {s|e2}, per avere {F|e0} ne servono tanti quante volte ci sta.",r"@F|n0@\div@s|n4@=@ris|n2@","€")],
 errori=[("arr(F/n,2)","Hai diviso la cifra per i mesi. Così non conti gli interessi: alla fine avresti più del necessario."),
  ("arr(F/(1+i)^n/n,2)","Hai portato la cifra a oggi e poi l'hai divisa per i mesi. Ma i versamenti non li fai tutti oggi."),
  ("arr(rata(F,i,n),2)","Questa è la rata di un prestito: lì i soldi li hai subito, e li restituisci dopo. Qui li vuoi alla fine."),
  ("arr(F/s/(1+i),2)","Così il primo versamento sarebbe subito, all'inizio del mese. Qui versi a fine mese."),
  ("arr(F/(((1+i*12)^A-1)/(i*12))/12,2)","Hai fatto il conto con gli anni e poi diviso per 12. I versamenti sono mensili: servono i mesi e il tasso di un mese.")],
 forma=[("con le lettere",r"\A{C}=\B{F}\cdot\dfrac{\C{i}}{(1+\C{i})^{\D{n}}-1}")],legenda=[("C","quanto versi ogni mese"),("F","la cifra che vuoi alla fine"),("i","il tasso di un mese"),("n","quanti versamenti fai")],
 prova="Al contrario: {ris|e2} × {s|n4} fa {F|e0}. Di tuo ci metti {n} volte {ris|e2}, cioè {ris*n|e0}. Il resto sono interessi.",trucco="La risposta sta sempre sotto la divisione semplice, {F/n|e2}: gli interessi ti danno una mano.",
 ind="Quanto diventa un euro versato ogni mese? Poi dividi la cifra che ti serve.")

stampo('rata-che-scende',2,"La rata che scende",9,"ammortamento italiano, a quote capitale costanti",[
  veste("Un prestito da {D|e0} {j|al} l'anno, nominale, in {n} rate mensili. Ogni mese restituisci la stessa parte di debito.","Quanto paghi con la rata numero {k}?"),
  veste("Un mutuo da {D|e0} {j|al} l'anno, nominale, dura {n/12} anni. Il piano è quello italiano: ogni mese la stessa parte di debito.","Quanto paghi con la rata numero {k}?",num=dict(c=(300,700,50),n=[180,240,300],j=[2.4,3,3.6,4.2,4.8],k=(13,170,1)))],
 num=dict(c=(100,500,25),n=[24,36,48,60],j=[4.8,6,7.2,8.4,9],k=(4,22,1)),primo=dict(c=250,n=48,j=6,k=20),
 calc=dict(D="c*n",i="j/1200",e="D-(k-1)*c",q="arr(e*i,2)",ris="arr(c+q,2)"),tol="0.05",
 passi=[("La parte di debito di ogni rata","Il debito, diviso per il numero di rate. Non cambia mai.",r"@D|n0@\div@n|n0@=@c|n0@","€"),
  ("Quanto devi, prima di pagarla","Prima della rata numero {k} ne hai pagate {k-1}. Ognuna ha tolto {c|e0}.",r"@D|n0@-@k-1|n0@\times@c|n0@=@e|n0@","€"),
  ("Gli interessi di quel mese","Il tasso di un mese è {j|p} diviso 12, cioè {i*100|p}. Si conta sul debito che resta.",r"@e|n0@\times@i|x@=@q|x@","€"),
  ("La rata","Parte di debito più interessi.",r"@c|n0@+@q|x@=@ris|n2@","€")],
 errori=[("arr(c+(D-k*c)*i,2)","Hai tolto dal debito anche la parte della rata numero {k}. Gli interessi si contano prima di pagarla."),
  ("arr(c+D*i,2)","Questa è la prima rata: gli interessi sono contati su tutto il prestito. Alla rata numero {k} devi molto meno."),
  ("arr(rata(D,i,n),2)","Questa è la rata del piano francese, quella sempre uguale. Qui è uguale la parte di debito."),("arr(c+e*j/100,2)","Hai usato il tasso di un anno come se fosse di un mese. Prima si divide per 12."),
  ("c","Questa è solo la parte di debito. Mancano gli interessi del mese."),("q","Questi sono solo gli interessi del mese. Manca la parte di debito.")],
 forma=[("con le lettere",r"\A{R_k}=\B{\dfrac{D}{n}}+\C{\left(D-(k-1)\dfrac{D}{n}\right)\cdot i}")],legenda=[("R_k","la rata numero k"),(r"\frac{D}{n}","la parte di debito, uguale ogni volta"),(r"D-(k-1)\frac{D}{n}","quanto devi prima della rata k"),("D","quanto ti prestano"),("n","quante rate sono"),("i","il tasso di un mese")],
 prova="Ogni mese la rata scende di {c*i|e2}. Parti dalla prima, {c+D*i|e2}, e scendi {k-1} volte.",trucco="Per la rata numero {k} conta {k-1} rate già pagate, non {k}.",
 ind="Quante rate hai già pagato, prima di quella? E quanto devi ancora?")

# ------------------------------------------------------------------ da esame: più conti in fila, e il numero lo scrivi tu
stampo('cambiare-mutuo',3,"Cambiare mutuo",4,"debito residuo, e valore di un prestito a un altro tasso. Il valore delle sole quote interessi si chiama usufrutto, quello delle quote capitale nuda proprietà",[
  veste("Mutuo di {D|e0}, {A} anni, rate mensili costanti, tasso nominale annuo {j|p}. Dopo {a} anni un'altra banca offre {h|il} per i {A-a} che restano, con {S|e0} di spese.","Quanto ci guadagni, in valore di oggi al tasso nuovo?"),
  veste("Da {a} anni una fabbrica con 60 operai paga un prestito di {D|e0}: {A} anni, rate mensili costanti, tasso nominale annuo {j|p}. Un'altra banca offre {h|il} per i {A-a} anni che restano. Tra penale e pratiche si pagano {S|e0}.","Quanto ci guadagna la fabbrica, in valore di oggi al tasso nuovo?",num=dict(D=(100000,400000,10000),A=[8,10,12],a=[2,3,4],j=[6,6.6,7.2,7.8,8.4],h=[4.2,4.8,5.4],S=(500,2500,100)))],
 num=dict(D=(100000,260000,5000),A=[15,20,25,30],a=(3,12,1),j=[3.6,4.2,4.8,5.4],h=[2.4,3,3.6],S=(500,3000,100)),primo=dict(D=180000,A=20,a=8,j=4.2,h=3,S=2000,_v=0),
 se=["j-h>=0.6","A-a>=5","ris>=500","arr(ris,0)==arr(vero,0)"],
 calc=dict(i="j/1200",n="A*12",m="(A-a)*12",z="h/1200",R="arr(rata(D,i,n),2)",E="arr(R*va(i,m),2)",N="arr(rata(E,z,m),2)",d="arr(R-N,2)",V="arr(d*va(z,m),2)",vero="rata(D,i,n)*(va(z,m)-va(i,m))-S",ris="arr(V-S,2)"),fm='e0',tol="max(3,arr(m*0.02,1))",
 passi=[("La rata di adesso","Il tasso di un mese è {j|p} diviso 12, cioè {i*100|p}. I mesi sono {A} per 12, cioè {n}.",r"\dfrac{@D|n0@\times@i|x@}{1-@1+i|x@^{-@n|n0@}}=@R|n2@","€"),
  ("Quanto devi ancora","Mancano {A-a} anni: {m} rate. Il debito di oggi sono quelle rate, riportate a oggi al tasso vecchio.",r"@R|n2@\times\dfrac{1-@1+i|x@^{-@m|n0@}}{@i|x@}=@E|n2@","€"),
  ("La rata nuova","Stesso debito, stessi {m} mesi, tasso nuovo: {h|p} diviso 12, cioè {z*100|p} al mese.",r"\dfrac{@E|n2@\times@z|x@}{1-@1+z|x@^{-@m|n0@}}=@N|n2@","€"),
  ("Quanto risparmi ogni mese","La differenza tra le due rate.",r"@R|n2@-@N|n2@=@d|n2@","€"),
  ("Quanto vale oggi quel risparmio","Lo ricevi un po' ogni mese, per {m} mesi. Lo riporti a oggi al tasso nuovo.",r"@d|n2@\times\dfrac{1-@1+z|x@^{-@m|n0@}}{@z|x@}=@V|n2@","€"),
  ("Togli le spese","Quelle le paghi subito, quindi valgono quanto c'è scritto.",r"@V|n2@-@S|n0@=@ris|n2@","€")],
 errori=[("V","Hai dimenticato le spese: {S|e0} da pagare subito."),
  ("arr(d*m-S,2)","Hai sommato i risparmi di tutti i mesi, senza riportarli a oggi. L'ultimo arriva tra {A-a} anni."),
  ("arr(d*m,2)","Hai sommato i risparmi di tutti i mesi: vanno riportati a oggi, e mancano le spese."),
  ("arr(d*va(i,m)-S,2)","Hai riportato a oggi il risparmio con il tasso vecchio. La domanda chiede il tasso nuovo."),
  ("arr((R-rata(D*m/n,z,m))*va(z,m)-S,2)","Hai preso come debito una parte uguale per ogni anno. Ma nei primi anni la rata toglie poco debito: oggi devi {E|e0}."),
  ("arr((R-rata(D,z,n))*va(z,m)-S,2)","Hai calcolato la rata nuova sul prestito di partenza e su tutti gli anni. Si riparte dal debito di oggi, {E|e0}, e da {m} mesi."),
  ("d","Questo è il risparmio di un mese solo.")],
 forma=[("il guadagno",r"\A{G}=(\B{R}-\C{R'})\cdot\dfrac{1-(1+\D{i'})^{-m}}{\D{i'}}-S"),("la rata nuova",r"\C{R'}=\dfrac{D_k\cdot\D{i'}}{1-(1+\D{i'})^{-m}}")],
 legenda=[("G","quanto guadagni, visto da oggi"),("R","la rata di adesso"),("R'","la rata nuova"),("i'","il tasso di un mese, quello nuovo"),("m","le rate che mancano"),("D_k","quanto devi ancora"),("S","le spese")],
 prova="Un'altra strada. Le {m} rate vecchie, viste da oggi al tasso nuovo, valgono {R*va(z,m)|e0}. Devi solo {E|e0}. La differenza è il guadagno. Togli le spese: {vero|e0}, lo stesso numero.",
 trucco="Tre domande, sempre in fila: quanto pago adesso, quanto devo ancora, quanto pagherei. Poi si riporta tutto a oggi.",ind="Prima la rata di adesso, poi quanto devi ancora. Il resto viene da lì.",
 nota=("In Italia chi ha un mutuo per la casa può spostarlo in un'altra banca senza spese: è la surroga (2026). Qui le spese ci sono, perché si apre un mutuo nuovo.","Banca d'Italia, guida al mutuo, febbraio 2026","https://www.bancaditalia.it/pubblicazioni/guide-bi/guida-mutuo/Le-guide-della-Banca-d-Italia_Comprare-una-casa_Il-mutuo-ipotecario-in-parole-semplici.pdf"))

stampo('prima-poi',3,"Prima metti via, poi prendi",8,"montante di una rendita crescente, poi rendita temporanea",[
  veste("Per {a} anni versi alla fine di ogni anno: {C|e0} il primo, poi {g|il} in più ogni anno. I soldi rendono {r|il}. Poi smetti, e li sposti dove rendono {s|il}. Da lì prendi ogni anno la stessa cifra, per {b} anni. La prima volta è un anno dopo l'ultimo versamento.","Quanto puoi prendere ogni anno?"),
  veste("Due genitori mettono via soldi per l'università. Per {a} anni versano alla fine di ogni anno: {C|e0} il primo, poi {g|il} in più ogni anno. I soldi rendono {r|il}. Poi li spostano dove rendono {s|il}, e prendono la stessa cifra ogni anno, per {b} anni. La prima volta è un anno dopo l'ultimo versamento.","Quanto possono prendere ogni anno?",num=dict(C=(500,2500,100),a=[12,15,18],g=[1,2,3],r=[3,4,5],b=[3,4,5],s=[1,1.5,2,2.5]))],
 num=dict(C=(800,4000,100),a=[15,20,25,30],g=[1,2,3],r=[3,4,5,6],b=[10,15,20],s=[1.5,2,2.5,3]),primo=dict(C=2000,a=25,g=2,r=5,b=20,s=3,_v=0),se=["r-g>=1","s<r","arr(ris,0)==arr(vero,0)"],
 calc=dict(x="r/100",y="g/100",z="s/100",A="arr((1+x)^a,6)",B="arr((1+y)^a,6)",F="arr(C*(A-B)/(x-y),2)",vero="rata(C*((1+x)^a-(1+y)^a)/(x-y),z,b)",ris="arr(rata(F,z,b),2)"),fm='e0',tol="max(2,arr(ris*0.0008,1))",
 passi=[("Due potenze che servono","Quanto cresce un euro in {a} anni: una volta al tasso, una volta con gli aumenti.",[r"@1+x|x@^{@a|n0@}=@A|n6@",r"@1+y|x@^{@a|n0@}=@B|n6@"],""),
  ("Quanto hai alla fine dei versamenti","I versamenti crescono sempre della stessa percentuale. Prendi la distanza tra le due potenze e la dividi per la differenza tra i tassi.",r"@C|n0@\times\dfrac{@A|n6@-@B|n6@}{@x|x@-@y|x@}=@F|n2@","€"),
  ("Quanto puoi prendere ogni anno","È come la rata di un prestito, al contrario: i soldi sono tuoi, e in {b} anni devono finire. Il tasso adesso è {s|il}.",r"\dfrac{@F|n2@\times@z|x@}{1-@1+z|x@^{-@b|n0@}}=@ris|n2@","€")],
 errori=[("arr(rata(C*((1+x)^a-1)/x,z,b),2)","Hai lasciato fuori gli aumenti: così versi {C|e0} tutti gli anni."),
  ("arr(F/b,2)","Hai diviso i soldi per gli anni. Ma quelli che restano continuano a rendere, quindi puoi prendere di più."),
  ("arr(rata(F,x,b),2)","Hai usato {r|il} anche nella seconda parte. Dopo l'ultimo versamento i soldi rendono {s|il}."),
  ("arr(rata(F,z,b)/(1+z),2)","Così prendi la prima cifra subito, il giorno dell'ultimo versamento. Qui passa un anno."),
  ("arr(rata(F*(1+x),z,b),2)","Hai fatto rendere un anno in più tutti i versamenti, come se fossero a inizio anno. Sono a fine anno."),
  ("F","Questo è quanto hai alla fine dei versamenti. Manca l'ultimo passo: quanto prendere ogni anno."),
  ("arr(C*(B-1)/y/b,2)","Hai sommato i versamenti e li hai divisi per gli anni, senza interessi.")],
 forma=[("alla fine dei versamenti",r"\A{F}=\B{C}\cdot\dfrac{(1+\C{r})^{a}-(1+g)^{a}}{\C{r}-g}"),("quanto prendi ogni anno",r"\D{P}=\dfrac{\A{F}\cdot s}{1-(1+s)^{-b}}")],
 legenda=[("F","quanto hai alla fine dei versamenti"),("C","il primo versamento"),("r","il tasso mentre versi"),("P","quanto prendi ogni anno"),("g","di quanto cresce ogni versamento"),("s","il tasso mentre prendi"),(r"a,\ b","quanti anni versi e quanti anni prendi")],
 prova="Al contrario: {b} volte {ris|e2}, riportate al giorno dell'ultimo versamento {s|al}, fanno {ris*va(z,b)|e0}. È quanto avevi quel giorno.",trucco="Due file di pagamenti, una data in mezzo. Porta tutto a quel giorno: quello che hai versato deve valere quello che prenderai.",
 ind="Dividi il problema in due. Quanto hai il giorno dell'ultimo versamento?")

stampo('tasso-vero',3,"Il tasso vero, con le spese",7,"TAEG, trovato con l'interpolazione lineare",[
  veste("Chiedi {D|e0}. La banca trattiene subito {S|e0} di spese e ti dà il resto. Restituisci {n} rate mensili da {R|e2}, la prima tra un mese. Il tasso nominale scritto sul foglio è {j|il}.","Qual è il tasso vero, all'anno, contando le spese? È il TAEG."),
  veste("Un negozio ti fa pagare una cucina da {D|e0} in {n} rate mensili da {R|e2}, la prima tra un mese. Alla firma paghi {S|e0} di spese per la pratica. Il tasso nominale scritto sul foglio è {j|il}.","Qual è il tasso vero, all'anno, contando le spese? È il TAEG.")],
 num=dict(D=(2000,12000,250),n=[12,18,24,36],j=[4.8,6,7.2,8.4,9,9.6],S=(50,400,10)),primo=dict(D=5000,n=24,j=7.2,S=150,_v=0),se=["S>=0.015*D","S<=0.05*D","ris-t0>=1","ris<=30","U-P>=0.5","P-W>=0.5","ris==arr(vero,2)"],
 calc=dict(i="j/1200",R="arr(rata(D,i,n),2)",P="D-S",e="tasso(P,R,n)",l="giu(e*10000)/10000",h="l+0.0001",U="arr(R*va(l,n),2)",W="arr(R*va(h,n),2)",x="arr(l+0.0001*(U-P)/(U-W),6)",t0="((1+i)^12-1)*100",vero="((1+e)^12-1)*100",ris="arr(((1+x)^12-1)*100,2)"),u='%',fm='p2',tol="0.1",aiuto=dict(conto="R*va(x,n)",dice="Le {n} rate, viste da oggi, valgono"),
 passi=[("Quanto ti prestano davvero","Le spese le paghi subito. È come se ti prestassero solo il resto.",r"@D|n0@-@S|n0@=@P|n0@","€"),
  ("Prova due tassi di un mese","Con {l*100|il} al mese le {n} rate, viste da oggi, valgono {U|e2}: troppo. Con {h*100|il} valgono {W|e2}: troppo poco. Il tasso sta in mezzo.",r"@W|n2@<@P|n0@<@U|n2@",""),
  ("Quanto in mezzo","Tra i due tassi c'è lo 0,01%. Ne prendi la stessa parte che manca tra le due cifre: si chiama interpolazione lineare.",r"@l*100|n2@+0{,}01\times\dfrac{@U|n2@-@P|n0@}{@U|n2@-@W|n2@}=@x*100|n4@","% al mese"),
  ("Da un mese a un anno","Gli interessi di ogni mese rendono anche nei mesi dopo. Quindi si fa la potenza, non per dodici.",r"@1+x|n6@^{12}-1=@ris/100|n4@",", cioè {ris|p2}")],
 errori=[("arr(t0,2)","Hai lasciato fuori le spese. Questo è il tasso di un anno se le spese fossero zero."),
  ("arr(x*1200,2)","Hai moltiplicato per 12 il tasso di un mese. Così perdi gli interessi che si aggiungono di mese in mese."),
  ("arr(x*100,2)","Questo è il tasso di un mese. La domanda chiede quello di un anno."),("j","Questo è il tasso scritto sul foglio: non conta né le spese né gli interessi di mese in mese."),
  ("arr(((1+i)^12-1)*100+S/D*100,2)","Hai aggiunto le spese al tasso tutte in un anno. Ma le tieni sulle spalle per {n} mesi, e intanto il debito scende."),
  ("arr(((n*R+S)/D-1)*100,2)","Questo è quanto paghi in più in tutto, rispetto a {D|e0}. Non dice in quanto tempo, quindi non è un tasso.")],
 forma=[("il tasso di un mese",r"\B{D}-\C{S}=\D{R}\cdot\dfrac{1-(1+x)^{-n}}{x}"),("il tasso di un anno",r"\A{\text{TAEG}}=(1+x)^{12}-1")],
 legenda=[(r"\text{TAEG}","il tasso vero di un anno"),("D","quanto chiedi"),("S","le spese che paghi subito"),("R","la rata"),("x","il tasso di un mese che cerchi"),("n","quante rate sono")],
 prova="Con {x*100|p4} al mese, le {n} rate da {R|e2} oggi valgono {R*va(x,n)|e0}: proprio quello che ti prestano davvero.",trucco="Le spese pesano di più sui prestiti corti: si dividono su meno mesi.",
 ind="Il tasso vero è quello che fa valere le rate, viste da oggi, quanto ti prestano davvero. Le spese vanno tolte.")

stampo('ultima-rata',3,"L'ultima rata, quella più piccola",6,"numero di rate non intero e rata finale",[
  veste("Devi {D|e0} {j|al} l'anno, nominale. Paghi una rata da {R|e0} alla fine di ogni mese. Alla fine resta meno di una rata: la paghi un mese dopo l'ultima intera.","Quanto è quell'ultima rata?"),
  veste("Hai {D|e0} da parte, e rendono {j|il} l'anno, nominale. Alla fine di ogni mese ne prendi una rata da {R|e0}. Alla fine resta meno di una rata: la prendi un mese dopo l'ultima intera.","Quanto è quell'ultima rata?",num=dict(D=(20000,90000,1000),j=[1.2,1.8,2.4,3,3.6],R=(400,1500,50)))],
 num=dict(D=(3000,20000,500),j=[6,7.2,8.4,9,9.6,10.8,12],R=(100,500,10)),primo=dict(D=8000,j=8.4,R=400,_v=0),se=["R>=1.3*D*j/1200","v>=15.3","v<=120","v-k>=0.2","v-k<=0.9","r*i>=0.3","abs((v-k)*R-ris)>=0.2","ris==arr(vero,2)"],
 calc=dict(i="j/1200",v="-ln(1-D*i/R)/ln(1+i)",k="giu(v)",r="arr(D*(1+i)^k-R*((1+i)^k-1)/i,2)",vero="(D*(1+i)^k-R*((1+i)^k-1)/i)*(1+i)",ris="arr(r*(1+i),2)"),tol="0.1",
 passi=[("Quante rate servono","Il tasso di un mese è {j|p} diviso 12, cioè {i*100|p}. Il numero di rate sta all'esponente, e il logaritmo lo tira giù.",r"-\dfrac{\ln\left(1-\frac{@D|n0@\times@i|x@}{@R|n0@}\right)}{\ln@1+i|x@}=@v|n2@","rate"),
  ("Quante sono intere","Solo la parte prima della virgola: {k}. Dopo ne resta una più piccola.",r"@k|n0@<@v|n2@<@k+1|n0@",""),
  ("Quanto resta dopo le rate intere","La cifra di partenza cresciuta per {k} mesi, meno le {k} rate con i loro interessi.",r"@D|n0@\times@1+i|x@^{@k|n0@}-@R|n0@\times\dfrac{@1+i|x@^{@k|n0@}-1}{@i|x@}=@r|n2@","€"),
  ("Passa ancora un mese","L'ultima si paga un mese dopo, quindi si aggiunge un mese di interessi.",r"@r|n2@\times@1+i|x@=@ris|n2@","€")],
 errori=[("arr((v-k)*R,2)","Hai moltiplicato la rata per la parte dopo la virgola. È una buona stima, ma non è il conto giusto: gli interessi non crescono in linea retta."),
  ("r","Hai dimenticato l'ultimo mese di interessi. Questa cifra è quello che resta subito dopo la rata numero {k}."),
  ("arr(D*(1+i)^(k+1)-R*((1+i)^(k+1)-1)/i,2)","Hai tolto una rata intera di troppo. Le rate intere sono {k}."),
  ("arr(D-giu(D/R)*R,2)","Hai diviso la cifra per la rata, senza contare gli interessi."),("arr(R-ris,2)","Hai calcolato quanto manca per arrivare a una rata intera."),("arr(R-r,2)","Hai calcolato quanto manca per arrivare a una rata intera.")],
 forma=[("quante rate",r"\A{n}=-\dfrac{\ln\left(1-\frac{\B{D}\cdot\C{i}}{\D{R}}\right)}{\ln(1+\C{i})}"),("quanto resta dopo k rate intere",r"D_k=\B{D}(1+\C{i})^{k}-\D{R}\cdot\dfrac{(1+\C{i})^{k}-1}{\C{i}}"),("l'ultima rata",r"U=D_k\cdot(1+\C{i})")],
 legenda=[("n","quante rate servono, con la virgola"),("D","la cifra di partenza"),("i","il tasso di un mese"),("R","la rata"),("k","le rate intere"),("D_k","quanto resta dopo le rate intere"),("U","l'ultima, più piccola")],
 prova="Un'altra strada: dopo {k} rate mancano ancora {v-k|n4} rate. Riportate a oggi, con la stessa formula di sempre, danno {R*va(i,v-k)|e2}: quanto resta dopo quelle intere.",trucco="La parte dopo la virgola ti dice a occhio quanto è grande l'ultima: qui circa {arr((v-k)*10,0)|n0} decimi della rata.",
 ind="Prima trova quante rate intere servono. Poi conta quanto resta. Nelle potenze tieni almeno sei cifre dopo la virgola.")

# ------------------------------------------------------------------ il caso lungo: un foglio inventato, fatto come quelli veri
# prezzo 22.900, contanti 21.400, anticipo 5.900, istruttoria 350 nel prestito, 35 rate da 199 più la maxirata al 36° mese, TAN 6%, 4 € di incasso a rata. I tuoi soldi rendono lo 0,25% al mese
COMUNE=dict(D="P-A+S",o="arr(R*va(i,35),2)",f="arr(D-o,2)",M="arr(f*(1+i)^36,2)",tot="A+35*(R+s)+M+s",u="arr((R+s)*va(y,35),2)",w="arr((M+s)/(1+y)^36,2)",piu="arr(A+u+w-K,2)",net="K-A",
 e="tasso(net,R+s,35,M+s,36)",l="giu(e*10000)/10000",h="l+0.0001",U="arr((R+s)*va(l,35)+(M+s)/(1+l)^36,2)",W="arr((R+s)*va(h,35)+(M+s)/(1+h)^36,2)",x="arr(l+0.0001*(U-net)/(U-W),6)",vero="arr(((1+x)^12-1)*100,2)",taeg="((1+tasso(P-A,R+s,35,M+s,36))^12-1)*100")
def quanto_ti_prestano(): stampo('caso-1',3,"Su quanto paghi gli interessi",4,None,[veste("Leggi il foglio. Una parte la paghi subito, e una spesa finisce dentro il prestito.","Su quale cifra paghi gli interessi?")],{},{},
 dict(ris="D"),fm='e0',tol="0.5",
 passi=[("Togli l'anticipo dal prezzo","Paghi a rate, quindi conta il prezzo pieno: {P|e0}. L'anticipo lo versi subito.",r"@P|n0@-@A|n0@=@P-A|n0@","€"),
  ("Aggiungi le spese di istruttoria","È quello che chiedono per aprire la pratica. Il foglio dice che si aggiunge al prestito: ci pagherai sopra gli interessi.",r"@P-A|n0@+@S|n0@=@D|n0@","€")],
 errori=[("P-A","Manca l'istruttoria. Il foglio dice che si aggiunge al prestito."),("K-A+S","Sei partito dal prezzo in contanti. Ma quello vale solo per chi paga tutto subito."),("K-A","Sei partito dal prezzo in contanti, che vale solo per chi paga tutto subito. E manca l'istruttoria."),("P","Questo è il prezzo. L'anticipo lo paghi tu, subito."),("P+S","Hai aggiunto l'istruttoria, ma non hai tolto l'anticipo.")],
 prova="Al contrario: {D|e0} di prestito, meno {S|e0} di spese, più {A|e0} di anticipo, fanno {D-S+A|e0}: il prezzo.",trucco="Guarda sempre che cosa succede alle spese: le paghi subito, entrano nel prestito, o si aggiungono a ogni rata.",ind="Prezzo, anticipo, istruttoria: due si sommano, uno si toglie.",poi="C'è dentro anche l'istruttoria, e ci paghi gli interessi.")
def la_maxirata(): stampo('caso-2',3,"La maxirata sotto la macchia",4,None,[veste("Una macchia di caffè copre la maxirata. Ti prestano {D|e0}, e il tasso è il 6% l'anno, nominale. Paghi 35 rate da {R|e0}, la prima tra un mese. La maxirata arriva un mese dopo l'ultima, al 36° mese, e chiude il debito.","Quanto è la maxirata?")],{},{},
 dict(ris="M"),tol="2",
 passi=[("Quanto valgono oggi le 35 rate","Il tasso di un mese è 6% diviso 12, cioè 0,5%.",r"@R|n0@\times\dfrac{1-@1+i|x@^{-35}}{@i|x@}=@o|n2@","€"),
  ("Quanto prestito resta scoperto","Le rate piccole ne coprono solo una parte.",r"@D|n0@-@o|n2@=@f|n2@","€"),
  ("Portalo al mese 36","La maxirata si paga tra 36 mesi, e intanto gli interessi corrono.",r"@f|n2@\times@1+i|x@^{36}=@M|n2@","€")],
 errori=[("D-35*R","Hai tolto le rate dal prestito senza contare gli interessi. In tre anni pesano parecchio."),("f","Questo è quanto resta scoperto oggi. Ma la maxirata si paga tra 36 mesi: va portato avanti."),("arr(f*(1+i)^35,2)","L'hai portato avanti di 35 mesi. La maxirata arriva al mese 36."),
  ("arr((P-A-o)*(1+i)^36,2)","Sei partito da {P-A|e0}. Il prestito è {D|e0}: c'è dentro anche l'istruttoria."),("arr(residuo(D,i,36,35)*(1+i),2)","Questa sarebbe l'ultima rata di un prestito con 36 rate uguali. Qui le prime 35 sono molto più piccole.")],
 prova="L'altra strada: il prestito cresciuto per 36 mesi fa {D*(1+i)^36|e0}. Le 35 rate, portate alla stessa data, fanno {R*((1+i)^35-1)/i*(1+i)|e0}. La differenza è la maxirata.",trucco="Una rata piccola vuol dire che il debito scende poco. Quello che non paghi prima lo trovi alla fine.",ind="Porta tutto a oggi: quanta parte del prestito coprono le 35 rate?",poi="È più della metà del prezzo, e arriva tutta insieme tra tre anni.")
def in_tutto(): stampo('caso-3',3,"Quanto esce in tutto",4,None,[veste("Paghi l'anticipo, le 35 rate e la maxirata, e l'auto resta tua. Attento alle scritte piccole: ogni rata costa anche {s|e0} di incasso, maxirata compresa.","Quanti euro escono dalle tue tasche, in tutto?")],{},{},
 dict(ris="tot"),fm='e0',tol="1.5",
 passi=[("Le 35 rate, con l'incasso","Ogni volta paghi {R|e0} più {s|e0}.",r"35\times@R+s|n0@=@35*(R+s)|n0@","€"),
  ("La maxirata, con l'incasso","Anche qui ci sono {s|e0} in più.",r"@M|n2@+@s|n0@=@M+s|n2@","€"),
  ("Tutto insieme","Anticipo, rate, maxirata.",r"@A|n0@+@35*(R+s)|n0@+@M+s|n2@=@tot|n2@","€")],
 errori=[("A+35*R+M","Mancano i {s|e0} di incasso di ogni rata: in tutto {36*s|e0}."),("A+35*(R+s)+M","Manca l'incasso della maxirata: anche lei costa {s|e0} in più."),("35*(R+s)+M+s","Manca l'anticipo: {A|e0}."),("A+35*(R+s)","Manca la maxirata. È la parte più grossa."),("A+36*(R+s)+M+s","Hai contato 36 rate piccole. Sono 35: la trentaseiesima è la maxirata.")],
 prova="Conta a parte gli incassi: 36 volte {s|e0}, cioè {36*s|e0}. Poi {A|e0} di anticipo, {35*R|e0} di rate e {M|e2} di maxirata. La somma è {tot|e2}, la stessa.",trucco="Fai l'elenco delle date: oggi, ogni mese, l'ultimo mese. Così non dimentichi niente.",ind="Tre voci: quello che paghi oggi, quello che paghi ogni mese, quello che paghi alla fine.",poi="Sono {tot-K|e0} più dei contanti. Ma non escono tutti oggi: il confronto giusto è il prossimo.")
def piu_dei_contanti(): stampo('caso-4',3,"Rate o contanti, visti da oggi",3,None,[veste("I {K|e0} per pagare in contanti li hai: sono su un conto che rende lo 0,25% al mese. A rate paghi {A|e0} oggi, poi 35 volte {R+s|e0}, la prima tra un mese, e {M+s|e2} al mese 36.","Visto da oggi, quanto costa in più pagare a rate?")],{},{},
 dict(ris="piu"),fm='e0',tol="2",
 passi=[("L'anticipo è già a oggi","{A|e0} pagati subito valgono quanto c'è scritto."),
  ("Le 35 rate, viste da oggi","Qui conta quanto rendono i tuoi soldi, lo 0,25% al mese. Non il tasso della finanziaria.",r"@R+s|n0@\times\dfrac{1-@1+y|x@^{-35}}{@y|x@}=@u|n2@","€"),
  ("La maxirata, vista da oggi","Arriva tra 36 mesi: si divide 36 volte.",r"@M+s|n2@\div@1+y|x@^{36}=@w|n2@","€"),
  ("Somma, e togli i contanti","Adesso tutto è alla stessa data, e si può confrontare.",r"@A|n0@+@u|n2@+@w|n2@-@K|n0@=@piu|n2@","€")],
 errori=[("tot-K","Hai confrontato la somma di tutti i pagamenti con i contanti. Ma i pagamenti arrivano in tre anni: vanno riportati a oggi."),("arr(A+arr((R+s)*va(i,35),2)+arr((M+s)/(1+i)^36,2)-K,2)","Hai usato il tasso della finanziaria, lo 0,5% al mese. Per te conta quanto rendono i tuoi soldi: lo 0,25%."),("arr(A+u+w-P,2)","Hai confrontato con il prezzo pieno. Chi paga in contanti spende {K|e0}."),("arr(u+w-K+A-(M+s)/(1+y)^36+(M+s)/(1+y)^35,2)","La maxirata arriva al mese 36, non al 35."),("arr(A+u+w,2)","Questo è quanto costano le rate, viste da oggi. Manca il confronto con i contanti.")],
 prova="Lascia {K|e0} sul conto, e paga da lì anticipo, rate e maxirata. Alla fine il conto è sotto di {piu*(1+y)^36|e0}. Visti da oggi, sono proprio {piu|e0}.",trucco="Per scegliere tra due modi di pagare: tutto alla stessa data, con il tasso dei tuoi soldi.",ind="Riporta a oggi ogni pagamento, con lo 0,25% al mese. Poi confronta con {K|e0}.",poi="Le rate costano di più, anche contando quello che intanto ti rendono i soldi rimasti sul conto.")
def il_tasso_vero(): stampo('caso-5',3,"Il tasso che il foglio non dice",7,None,[veste("In contanti spenderesti {K|e0}. A rate, oggi ne metti {A|e0}: è come se ti prestassero la differenza. In cambio paghi 35 volte {R+s|e0} e poi {M+s|e2} al mese 36. Sul foglio c'è scritto TAEG 7,4%.","Contando lo sconto che perdi, che tasso paghi davvero in un anno?")],{},{},
 dict(ris="vero"),u='%',fm='p2',tol="0.1",aiuto=dict(conto="(R+s)*va(x,35)+(M+s)/(1+x)^36",dice="Tutti i pagamenti, visti da oggi, valgono"),
 passi=[("Quanto ti prestano davvero","È quello che oggi non devi tirare fuori.",r"@K|n0@-@A|n0@=@net|n0@","€"),
  ("Prova due tassi di un mese","Con {l*100|il} al mese i pagamenti, visti da oggi, valgono {U|e2}: troppo. Con {h*100|il} valgono {W|e2}: troppo poco.",r"@W|n2@<@net|n0@<@U|n2@",""),
  ("Quanto in mezzo","Tra i due tassi c'è lo 0,01%. Ne prendi la stessa parte che manca tra le due cifre: si chiama interpolazione lineare.",r"@l*100|n2@+0{,}01\times\dfrac{@U|n2@-@net|n0@}{@U|n2@-@W|n2@}=@x*100|n4@","% al mese"),
  ("Da un mese a un anno","Gli interessi di ogni mese rendono anche nei mesi dopo: si fa la potenza.",r"@1+x|n6@^{12}-1=@vero/100|n4@",", cioè {vero|p2}")],
 errori=[("arr(x*1200,2)","Hai moltiplicato per 12 il tasso di un mese. Così perdi gli interessi che si aggiungono di mese in mese."),("arr(x*100,2)","Questo è il tasso di un mese. La domanda chiede quello di un anno."),("arr(taeg,2)","Questo è il TAEG del foglio. Parte da {P-A|e0}, cioè dal prezzo pieno: non sa dello sconto per chi paga in contanti."),("6","Questo è il TAN: non conta né le spese né lo sconto."),("arr(((1+tasso(D,R+s,35,M+s,36))^12-1)*100,2)","Sei partito da {D|e0}, il prestito scritto sul foglio. Ma se pagassi in contanti spenderesti solo {K|e0}.")],
 prova="Con {x*100|p4} al mese, tutti i pagamenti visti da oggi valgono {(R+s)*va(x,35)+(M+s)/(1+x)^36|e0}: proprio la cifra che ti prestano davvero.",trucco="Uno sconto per chi paga subito è un interesse per chi paga dopo.",ind="Il prestito vero è quello che oggi non tiri fuori: {K|e0} meno l'anticipo.",poi="È quasi il doppio del TAN scritto sul foglio.")
caso(t="199 € al mese",x="Un concessionario ti dà questo foglio. Il numero grande è 199. Quelli che contano sono scritti piccolo, e uno è sotto una macchia. Cinque domande, una legata all'altra: ci vogliono 15 o 20 minuti. Puoi fermarti e riprendere quando vuoi.",
 foglio=dict(finto="Foglio inventato per questo esercizio",titolo="Auto nuova, tua da",numero="199 €",sotto="al mese",
  righe=[["Prezzo","{P|e0}"],["Prezzo in contanti","{K|e0}"],["Anticipo","{A|e0}"],["35 rate mensili","{R|e0}"],["Maxirata, al 36° mese","{M|e2}",2]],
  piccolo="Istruttoria {S|e0}, aggiunta al prestito. Incasso {s|e0} per ogni rata, maxirata compresa. La prima rata è tra un mese. TAN fisso 6%, TAEG 7,4%."),
 parole=[["Anticipo","Quello che paghi subito, di tasca tua."],["Istruttoria","Quanto costa aprire la pratica del prestito."],["Maxirata","L'ultima rata, molto più grande delle altre."],["Incasso","Una piccola spesa ogni volta che paghi."],["TAN","Il tasso annuo nominale. Diviso 12, è quello di un mese. Le spese non ci sono."],["TAEG","Il costo di un anno in percentuale, spese comprese."]],
 base=dict(P=22900,K=21400,A=5900,S=350,R=199,s=4,i=.005,y=.0025),calc=COMUNE,domande=[quanto_ti_prestano,la_maxirata,in_tutto,piu_dei_contanti,il_tasso_vero],
 fine=dict(titolo="Il foglio diceva 199. Ecco gli altri numeri",
  righe=[["Su quanto paghi gli interessi","{D|e0}"],["La maxirata","{M|e0}"],["Quanto esce in tutto","{tot|e0}"],["Quanto costa in più dei contanti, visto da oggi","{piu|e0}"],["Il tasso vero, in un anno","{vero|p1}"]],
  schede=[["quindi","Quindi","Una rata piccola dice solo quanto esce ogni mese. Per confrontare due modi di pagare porta tutto alla stessa data. Vale anche per un leasing: anticipo, canoni, e riscatto alla fine."],
   ["scheda errore","L'errore più comune","Guardare il TAEG e fermarsi lì. Quello del foglio parte dal prezzo pieno: dello sconto che perdi non dice niente."],
   ["scheda facile","Quando è il contrario","Certe offerte fanno lo sconto solo a chi prende il prestito. Altre hanno tasso e spese a zero. Allora a rate può costare meno: rifai lo stesso confronto."],
   ["scheda trucco","Per ricordarlo","Quattro domande davanti a ogni foglio: quanto oggi, quanto ogni mese, quanto alla fine, e quanto se pagassi subito."]]))

leggi("Il mutuo in parole semplici","Banca d'Italia, febbraio 2026. Capitolo «Quanto costa il mutuo», pagine 8-10.","La rata, gli interessi e il piano di ammortamento, con un esempio in tabella. Gratis, si legge in un quarto d'ora.",
 "https://www.bancaditalia.it/pubblicazioni/guide-bi/guida-mutuo/Le-guide-della-Banca-d-Italia_Comprare-una-casa_Il-mutuo-ipotecario-in-parole-semplici.pdf")
leggi("Dispense di Matematica Finanziaria","Arsen Palestini, Sapienza Università di Roma, 2016-17. Capitolo 3, «Rendite», pagine 39-57.","Le stesse formule scritte come all'università, con le dimostrazioni. Gratis.",
 "https://memotef.web.uniroma1.it/sites/default/files/Dispense%20di%20MATEMATICA%20FINANZIARIA%20-%20Arsen%20Palestini_0.pdf")
