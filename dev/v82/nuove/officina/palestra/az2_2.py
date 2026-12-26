"""La palestra di Az2, capitolo 2, «Quanto vale una cosa che paga per sempre?»: 4 stampi facili, 4 medi, 4 da esame, il caso lungo e la prova d'esame.
Le lettere sono sempre le stesse: D il dividendo per azione (tra un anno, oppure appena pagato: lo dice il testo), r quello che chiedono i soci, g la crescita, d = r − g,
u l'utile per azione dell'anno prossimo, k la parte di utile che va ai soci, R il ROE. Le percentuali sono già in punti: 9 vuol dire 9%.
vero: lo stesso risultato senza nessun arrotondamento in mezzo. Si tengono solo i numeri per cui le due strade danno la stessa cifra scritta.
altra: la risposta rifatta sommando i dividendi uno per uno, con fila(). Mai la formula della soluzione."""
from stampi import *
from ateneo import tocca,parte,chiede
SOTTO=("quello che chiedono, meno la crescita",r"@r|p@-@g|p@=@d|p@")
# che cosa vuol dire ogni lettera: le stesse parole in tutti gli esercizi. Dove cambia, la coppia si scrive per intero
# l'ordine conta: la prima lettera della legenda è azzurra come \A nella formula, poi \B gialla, \C viola, \D verde, \E pesca
LETTERE={"P_0":"il prezzo di oggi","D_0":"il dividendo appena pagato","D_1":"il dividendo tra un anno","u_1":"l'utile per azione dell'anno prossimo","r":"il rendimento che chiedono i soci","g":"di quanto cresce il dividendo ogni anno","b":"la parte di utile che resta in azienda","ROE":"quanto rende in un anno il patrimonio","PVGO":"gli euro di prezzo che dipendono dalla crescita","n":"quanti anni passano"}
def lettere(*chi): return [(a,LETTERE[a]) if isinstance(a,str) else a for a in chi]

# ------------------------------------------------------------------ facili: tre risposte, le sbagliate sono errori veri
stampo('un-anno',1,"Compri oggi, rivendi tra un anno",1,"modello dei dividendi su un solo periodo, single-period dividend discount model",[
  veste("Tessaluna fa tende da sole. Tra un anno paga {D|e2} di dividendo per azione. Subito dopo pensi di vendere l'azione a {P|e2}. Tu chiedi {r|il} l'anno.","Quanto puoi pagarla oggi, al massimo?"),
  veste("Fontelara imbottiglia acqua di montagna. Tra un anno chi ha un'azione incassa {D|e2} di dividendo, e poi la può vendere a {P|e2}. I soci chiedono {r|il} l'anno.","Quanto vale oggi un'azione?"),
  veste("Una società gestisce parcheggi in dodici città. Il prossimo dividendo arriva tra un anno: {D|e2} per azione. Quel giorno, dopo il dividendo, ci si aspetta un prezzo di {P|e2}. Chi compra chiede {r|il} l'anno.","Quanto vale oggi un'azione?")],
 num=dict(D=(.6,3,.1),P=(8,60,.5),r=(6,12,.5)),primo=dict(D=1.3,P=20.5,r=9),se=["100*D/P>=2","100*D/P<=min(8,r-1)","arr(ris*q,2)==s"],
 calc=dict(q="1+r/100",s="arr(D+P,2)",ris="arr(s/q,2)"),tol="0.01",
 passi=[("Quanto incassi tra un anno","Dividendo e prezzo arrivano lo stesso giorno: si possono sommare.",r"@D|n2@+@P|n2@=@s|n2@","€"),
  ("Quanto vale oggi","Chi paga oggi vuole ritrovarsi {r|il} in più tra un anno. Allora per tornare indietro si divide per {q|x}.",r"@s|n2@\div@q|x@=@ris|n2@","€")],
 errori=[("arr(P/q,2)","Hai riportato a oggi solo il prezzo di vendita. Tra un anno incassi anche il dividendo, {D|e2}."),
  ("arr(D+P/q,2)","Hai aggiunto il dividendo così com'è. Anche lui arriva tra un anno: va riportato a oggi insieme al prezzo."),
  ("arr(s*(1-r/100),2)","Hai tolto {r|il} dalla cifra che incassi tra un anno. Ma quel guadagno si conta su quello che paghi oggi: per tornare indietro si divide."),
  ("s","Hai fatto la somma e ti sei fermato. Quei soldi arrivano tra un anno, e oggi valgono meno."),
  ("arr(s*q,2)","Hai moltiplicato. Così porti i soldi avanti di un anno, non indietro.")],
 forma=[("con le lettere",r"\A{P_0}=\dfrac{\B{D_1}+\D{P_1}}{1+\C{r}}")],legenda=lettere("P_0","D_1","r",("P_1","il prezzo tra un anno, dopo il dividendo")),
 prova=("Paghi {ris|e2} e aspetti un anno. Con {r|il} in più devi ritrovare dividendo e prezzo insieme.",[("dopo un anno",r"@ris|n2@\times@q|x@=@s|n2@","€")]),trucco="Stesso giorno, una somma. Un anno di attesa, una divisione.",
 altra="lineare(lambda x:x*(1+r/100)-D-P)")

stampo('gordon',1,"Un dividendo che cresce per sempre",2,"modello di Gordon, constant-growth dividend discount model",[
  veste("Cartalume fa quaderni. Tra un anno paga {D|e2} di dividendo per azione. Poi il dividendo cresce {g|del} l'anno, per sempre. I soci chiedono {r|il} l'anno.","Quanto vale oggi un'azione?"),
  veste("Una società affitta magazzini. Il prossimo dividendo arriva tra un anno: {D|e2} per azione. Da lì in poi sale {g|del} ogni anno, senza fine. Chi compra chiede {r|il} l'anno.","Quanto vale oggi un'azione?"),
  veste("Farinalta macina grano da ottant'anni. Tra un anno chi ha un'azione riceve {D|e2}. Poi il dividendo sale {g|del} ogni anno, per sempre. I soci chiedono {r|il} l'anno.","Qual è il prezzo giusto di oggi?")],
 num=dict(D=(.5,4,.1),r=(7,12,.5),g=(1,5,.5)),primo=dict(D=2.1,r=10,g=3),se=["r-g>=2.5","arr(D/ris*100,2)==d"],
 calc=dict(d="r-g",ris="arr(D/(d/100),2)"),
 passi=[("Quello che chiedono, meno la crescita","Una parte del guadagno la porta la crescita. Il resto deve arrivare dal dividendo.",r"@r|p@-@g|p@=@d|p@",""),
  ("Dividi il prossimo dividendo","Il dividendo da {D|e2} arriva tra un anno: va sopra così com'è.",r"@D|n2@\div@d|p@=@ris|n2@","€")],
 errori=[("arr(D/(r/100),2)","Hai diviso per {r|il} intero, come se il dividendo restasse sempre uguale. Invece cresce, e la crescita va tolta."),
  ("arr(D*(1+g/100)/(d/100),2)","Hai fatto crescere il dividendo di un anno. Ma {D|e2} è già quello dell'anno prossimo: va sopra così com'è."),
  ("arr(ris/(1+r/100),2)","Hai riportato il risultato indietro di un altro anno. Ma la divisione dà già il valore di oggi."),
  ("arr(ris+D,2)","Hai aggiunto un dividendo incassato subito. Il primo arriva tra un anno, e la divisione lo conta già."),
  ("arr(D/((r+g)/100),2)","Hai sommato la crescita. Va tolta: un dividendo che cresce vale di più di uno fermo, non di meno.")],
 forma=[("con le lettere",r"\A{P_0}=\dfrac{\B{D_1}}{\C{r}-\D{g}}")],legenda=lettere("P_0","D_1","r","g"),
 prova=("Quanto rende un'azione pagata {ris|e2}? Una parte è il dividendo, l'altra è la crescita. Insieme devono fare {r|il}.",[("il dividendo, diviso il prezzo",r"@D|n2@\div@ris|n2@=@d|p2@",""),("con la crescita",r"@d|p@+@g|p@=@r|p@","")]),trucco="Sopra il prossimo dividendo. Sotto quello che chiedono i soci, meno la crescita.",
 altra="fila(D,r,g)")

stampo('appena-pagato',1,"Il dividendo già pagato",3,"modello di Gordon con il dividendo corrente (trailing dividend)",[
  veste("Vetrosera fa bottiglie. Ieri ha pagato il dividendo di quest'anno: {D|e2} per azione. Il dividendo cresce {g|del} l'anno, per sempre. I soci chiedono {r|il} l'anno.","Quanto vale oggi un'azione?"),
  veste("Una catena di librerie ha appena distribuito {D|e2} per azione. Il dividendo si paga una volta l'anno, e ogni volta sale {g|del}, senza fine. Chi compra chiede {r|il} l'anno.","Quanto vale oggi un'azione?"),
  veste("Una società scava pozzi. Sul suo sito leggi che il dividendo di quest'anno è stato pagato stamattina: {D|e2} per azione. Il dividendo cresce {g|del} l'anno, per sempre. I soci chiedono {r|il} l'anno.","Quanto vale oggi un'azione?")],
 num=dict(D=(.5,4,.1),g=(1,5,.5),r=(7,12,.5)),primo=dict(D=3,g=5,r=12),se=["r-g>=2.5","arr(E,2)==E","arr(((F+E)/ris-1)*100,1)==r"],
 calc=dict(d="r-g",E="arr(D*(1+g/100),6)",ris="arr(E/(d/100),2)",F="arr(ris*(1+g/100),2)"),
 passi=[("Il dividendo che arriva tra un anno","Il dividendo da {D|e2} è già uscito: chi compra oggi non lo riceve. Il prossimo è più alto {g|del}.",r"@D|n2@\times@1+g/100|x@=@E|n2@","€"),
  ("Quello che chiedono, meno la crescita","È la parte di guadagno che deve arrivare dal dividendo.",r"@r|p@-@g|p@=@d|p@",""),
  ("Dividi il prossimo dividendo","Adesso sopra c'è il dividendo giusto: arriva tra un anno.",r"@E|n2@\div@d|p@=@ris|n2@","€")],
 errori=[("arr(D/(d/100),2)","Hai messo sopra il dividendo già pagato. Chi compra oggi non lo prende: il primo che riceve è quello dell'anno prossimo, già cresciuto."),
  ("arr(ris+D,2)","Hai aggiunto il dividendo appena pagato. Quei soldi sono già andati a chi aveva l'azione prima."),
  ("arr(E*(1+g/100)/(d/100),2)","Hai fatto crescere il dividendo due volte. Da quello già pagato al prossimo passa un anno solo."),
  ("arr(E/(r/100),2)","Hai diviso per {r|il} intero. Così il dividendo sale una volta sola e poi resta fermo."),
  ("arr(ris/(1+r/100),2)","Hai riportato il risultato indietro di un altro anno. Ma la divisione dà già il valore di oggi.")],
 forma=[("con le lettere",r"\A{P_0}=\dfrac{\B{D_0}\,(1+\D{g})}{\C{r}-\D{g}}")],legenda=lettere("P_0","D_0","r","g"),
 prova=("Tieni l'azione un anno. Il prezzo sale come il dividendo, {g|del}, e in più incassi il dividendo. Devi aver guadagnato {r|il}.",[("il prezzo tra un anno",r"@ris|n2@\times@1+g/100|x@=@F|n2@","€"),("con il dividendo",r"@F|n2@+@E|n2@=@F+E|n2@","€"),("il guadagno, su quanto hai pagato",r"@F+E|n2@\div@ris|n2@-1=@r|p1@","")]),
 trucco="Davanti a un dividendo chiediti: chi compra oggi lo riceve? Se no, fallo crescere di un anno.",
 altra="fila(D*(1+g/100),r,g)")

stampo('crescita-roe',1,"Da dove viene la crescita",4,"tasso di crescita sostenibile, sustainable growth rate",[
  veste("Una società fa sciroppi per la tosse. Il patrimonio, cioè i soldi dei soci, rende {R|il} l'anno: è il suo ROE. Ai soci va {k|il} dell'utile, il resto rimane in azienda e rende allo stesso modo. Chi compra le azioni chiede {r|il} l'anno.","Di quanto cresce l'utile, ogni anno?"),
  veste("Una società fa robot da cucina. Con 100 € di patrimonio, cioè di soldi dei soci, fa {R|e0} di utile l'anno. Distribuisce {k|il} dell'utile. Il resto lo reinveste, e rende allo stesso modo. I soci chiedono {r|il} l'anno.","Di quanto crescono utile e dividendo, ogni anno?"),
  veste("Scavalunga scava gallerie. Il suo ROE è {R|il}: è l'utile di un anno diviso i soldi dei soci. Dà ai soci {k|il} dell'utile, e con il resto compra macchine nuove, che rendono come le vecchie. I soci chiedono {r|il} l'anno.","Di quanto cresce l'utile, ogni anno?")],
 num=dict(R=(8,20,1),k=[35,40,45,55,60,65],r=(7,12,.5)),primo=dict(R=14,k=65,r=9),se=["abs(R-r)>=1","ris>=2","ris<=7","r-ris>=2.5"],
 calc=dict(b="100-k",ris="arr(R*b/100,2)"),u='%',fm='p2',tol="0.03",
 passi=[("Quanta parte dell'utile resta in azienda","Ogni 100 € di utile, {k|e0} vanno ai soci. Il resto rimane dentro: è la parte tenuta, b.",r"100\%-@k|p@=@b|p@",""),
  ("Quanto rende la parte che resta","I {b|e0} che restano rendono {R|il}, come i soldi di prima. Così l'anno dopo ci sono {ris|e2} di utile in più ogni 100 €. Quello che chiedono i soci, {r|il}, qui non serve.",r"@R|p@\times@b|p@=@ris|p2@","")],
 errori=[("arr(R*k/100,2)","Hai preso la parte di utile che va ai soci. Quei soldi escono dall'azienda. A farla crescere è la parte che resta: {b|il}."),
  ("arr(r*b/100,2)","Hai usato {r|il}, cioè quello che chiedono i soci. La crescita viene da quello che il patrimonio rende davvero: {R|il}."),
  ("R","Questo è il ROE intero. Crescerebbe così solo un'azienda che tiene tutto l'utile. Questa ne dà una parte ai soci."),
  ("b","Questa è la parte di utile che resta in azienda. Manca quanto rende, una volta reinvestita.")],
 forma=[("con le lettere",r"\A{g}=\B{ROE}\cdot\C{b}")],legenda=lettere(("g","di quanto cresce l'utile ogni anno"),"ROE","b"),
 prova=("Parti da 100 € di patrimonio e vivi due anni.",[("l'utile del primo anno",r"100\times@R|p@=@R|n2@","€"),("la parte che resta dentro",r"@R|n2@\times@b|p@=@ris|n2@","€"),("il patrimonio, l'anno dopo",r"100+@ris|n2@=@100+ris|n2@","€"),("l'utile del secondo anno",r"@100+ris|n2@\times@R|p@=@arr((100+ris)*R/100,4)|n4@","€"),("quanto è cresciuto",r"@arr((100+ris)*R/100,4)|n4@\div@R|n2@-1=@ris|p2@","")]),
 trucco="Quanto rende, per quanto resta. Se l'utile esce tutto, la crescita è zero.",
 altra="(lambda p:100*((p+p*R/100*(100-k)/100)*R/100-p*R/100)/(p*R/100))(250.0)")

# ------------------------------------------------------------------ medi: il numero lo scrivi tu
stampo('prezzo-atteso',2,"Che prezzo hanno in testa",1,"prezzo atteso implicito nel prezzo di mercato",[
  veste("Gelsomaro è una società di traghetti. Oggi un'azione costa {P|e2}, e tra un anno paga {D|e2} di dividendo. Chi la compra a quel prezzo vuole guadagnare {r|il} l'anno.","A che prezzo pensa di rivenderla tra un anno, subito dopo il dividendo?"),
  veste("Una società fa caschi da bici. In Borsa un'azione costa {P|e2}. Tra un anno il dividendo è {D|e2}. Chi compra chiede {r|il} l'anno.","Quale prezzo ci si aspetta tra un anno, appena pagato il dividendo?"),
  veste("Compri oggi un'azione a {P|e2}. Tra un anno incassi {D|e2} di dividendo, e lo stesso giorno la vendi. In tutto vuoi guadagnare {r|il}.","A quanto la devi vendere, almeno?")],
 num=dict(D=(.5,3,.1),P=(10,70,.5),r=(6,13,.5)),primo=dict(D=1,P=20,r=10),se=["100*D/P>=1.5","100*D/P<=min(8,r-1)","arr(P*q,6)==s"],
 calc=dict(q="1+r/100",s="arr(P*q,2)",ris="arr(s-D,2)"),tol="0.01",
 passi=[("Quanto deve avere tra un anno","Chi paga {P|e2} e vuole {r|il} in più deve ritrovarsi una cifra più alta.",r"@P|n2@\times@q|x@=@s|n2@","€"),
  ("Togli il dividendo","Una parte arriva dal dividendo. Il resto lo deve dare la vendita.",r"@s|n2@-@D|n2@=@ris|n2@","€")],
 errori=[("s","Questo è tutto quello che deve avere tra un anno. Una parte è il dividendo, {D|e2}: toglila."),
  ("arr(s+D,2)","Hai aggiunto il dividendo. Ma è già una parte del guadagno: alla vendita resta da coprire di meno."),
  ("arr((P-D)*q,2)","Hai tolto il dividendo dal prezzo di oggi. Arriva tra un anno: prima fai crescere {P|e2}, poi lo togli."),
  ("arr(P/q-D,2)","Hai diviso. Ma qui vai da oggi a tra un anno: i soldi crescono, quindi si moltiplica."),
  ("arr(P*q-D/q,2)","Hai portato a oggi il dividendo. Arriva lo stesso giorno della vendita: si toglie così com'è.")],
 forma=[("con le lettere",r"\D{P_1}=\A{P_0}\,(1+\C{r})-\B{D_1}")],legenda=lettere("P_0","D_1","r",("P_1","il prezzo tra un anno, dopo il dividendo")),
 prova=("Rifai la strada al contrario: dividendo e vendita insieme, riportati a oggi, devono fare {P|e2}.",[("oggi",r"@s|n2@\div@q|x@=@P|n2@","€")]),trucco="Fai crescere quello che paghi, poi togli il dividendo.",
 ind="Quanto deve ritrovarsi in tutto, tra un anno?",altra="P*(1+r/100)-D")

stampo('tra-anni',2,"Il prezzo tra qualche anno",3,"prezzo atteso all'anno n, terminal value",[
  veste("Ferrochiaro fa binari. Tra un anno paga {D|e2} per azione, e poi il dividendo cresce {g|del} l'anno, per sempre. I soci chiedono {r|il} l'anno.","Quale sarà il prezzo giusto tra {n} anni, subito dopo il dividendo di quell'anno?"),
  veste("Compri oggi un'azione di una società di lavanderie. La vuoi vendere tra {n} anni, appena incassato il dividendo di quell'anno. Il prossimo dividendo è {D|e2}, tra un anno, e poi cresce {g|del} l'anno, per sempre. Chi compra chiede {r|il} l'anno.","A quanto la puoi vendere?"),
  veste("Un'azione di una società di navi merci paga {D|e2} tra un anno. Il dividendo sale {g|del} ogni anno, senza fine, e i soci chiedono sempre {r|il}.","Quanto varrà un'azione tra {n} anni, quando il dividendo di quell'anno è già stato pagato?")],
 num=dict(D=(.8,4,.1),g=(2,5,.5),r=(7,12,.5),n=(3,8,1)),primo=dict(D=2.2,g=4,r=12,n=4),se=["r-g>=2.5","ris<=200","ris==arr(vero,2)","arr(Z*k,2)==ris","D*((1+g/100)^n-1-n*g/100)>=0.0125"],
 calc=dict(d="r-g",k="arr((1+g/100)^n,6)",E="arr(D*k,4)",Z="arr(D/(d/100),2)",vero="D*(1+g/100)^n/(d/100)",ris="arr(E/(d/100),2)"),tol="max(0.02,arr(0.5/d,2))",
 passi=[("Il primo dividendo di chi compra allora","Tra {n} anni il dividendo di quell'anno è già andato a chi vende. Chi compra parte da quello dell'anno {n+1}. Dal dividendo dell'anno 1 a quello dell'anno {n+1} ci sono {n} aumenti.",[("{n} aumenti",r"@1+g/100|x@^{@n|n0@}=@k|n6@",""),("il dividendo dell'anno {n+1}",r"@D|n2@\times@k|n6@=@E|n4@","€")]),
  ("Il prezzo, un anno prima di quel dividendo","La formula dà sempre il valore un anno prima del dividendo che metti sopra. Qui è proprio tra {n} anni.",[SOTTO,("il prezzo tra {n} anni",r"@E|n4@\div@d|p@=@ris|n2@","€")])],
 errori=[("arr(D*(1+g/100)^(n-1)/(d/100),2)","Hai messo sopra il dividendo dell'anno {n}. Quello lo prende chi vende. Chi compra parte dal dividendo dopo."),
  ("arr(D*(1+g/100)^(n+1)/(d/100),2)","Hai fatto crescere il dividendo {n+1} volte. Ma {D|e2} è già quello dell'anno prossimo: fino all'anno {n+1} gli aumenti sono {n}."),
  ("arr(Z*(1+r/100)^n,2)","Hai fatto crescere il prezzo di oggi {r|del} l'anno. Ma una parte di quel guadagno esce ogni anno con il dividendo: il prezzo sale solo {g|del}."),
  ("Z","Questo è il prezzo di oggi. Tra {n} anni il dividendo è più alto, e il prezzo sale con lui."),
  ("arr(ris/(1+r/100)^n,2)","Hai riportato il prezzo a oggi. La domanda chiede quanto varrà tra {n} anni, non quanto vale adesso."),
  ("arr(D*(1+n*g/100)/(d/100),2)","Hai sommato {n} volte {g|il}. Ma ogni aumento si calcola sul dividendo dell'anno prima: si moltiplica, non si somma.")],
 forma=[("con le lettere",r"\A{P_n}=\dfrac{\B{D_1}\,(1+\D{g})^{\E{n}}}{\C{r}-\D{g}}")],legenda=lettere(("P_n","il prezzo tra n anni, dopo il dividendo"),"D_1","r","g","n"),
 prova=("C'è anche la strada corta: il prezzo cresce come il dividendo. Parti da quello di oggi.",[("il prezzo di oggi",r"@D|n2@\div@d|p@=@Z|n2@","€"),("dopo {n} anni",r"@Z|n2@\times@k|n6@=@ris|n2@","€")]),trucco="Il prezzo dell'anno {n} guarda avanti: sopra va il dividendo dell'anno {n+1}.",
 ind="Chi compra tra {n} anni, quale dividendo riceve per primo?",altra="(fila(D,r,g)-fila(D,r,g,n))*(1+r/100)**n")

stampo('anni-senza',2,"I primi anni senza dividendi",3,"dividendi differiti, deferred growing perpetuity",[
  veste("Una società fa robot per i magazzini. Per ora investe tutto e non paga niente. Il primo dividendo arriva tra {k} anni: {D|e2} per azione. Poi cresce {g|del} l'anno, per sempre. I soci chiedono {r|il} l'anno.","Quanto vale oggi un'azione?"),
  veste("Un laboratorio prepara un vaccino nuovo. Pagherà il primo dividendo tra {k} anni: {D|e2} per azione. Da lì in poi il dividendo sale {g|del} ogni anno, senza fine. Chi compra chiede {r|il} l'anno.","Quanto vale oggi un'azione?"),
  veste("Un porto per barche a vela è in costruzione. Fino a quando non apre, i soci non ricevono niente. Il primo dividendo è tra {k} anni, {D|e2} per azione, e poi cresce {g|del} l'anno per sempre. I soci chiedono {r|il} l'anno.","Quanto vale oggi un'azione?")],
 num=dict(D=(1,5,.1),k=(3,7,1),g=(1,5,.5),r=(8,13,.5)),primo=dict(D=2.4,k=5,g=3,r=9),se=["r-g>=2.5","ris==arr(vero,2)","arr(ris*h,2)==V"],
 calc=dict(d="r-g",V="arr(D/(d/100),2)",h="arr((1+r/100)^(k-1),6)",vero="D/(d/100)/(1+r/100)^(k-1)",ris="arr(V/h,2)"),tol="max(0.02,arr(ris*0.001,2))",
 passi=[("Il valore un anno prima del primo dividendo","La formula dà il valore un anno prima del dividendo che metti sopra. Il primo arriva tra {k} anni, quindi trovi il valore tra {k-1} anni.",[SOTTO,("il valore tra {k-1} anni",r"@D|n2@\div@d|p@=@V|n2@","€")]),
  ("Riporta quel valore a oggi","Mancano {k-1} anni: si divide {k-1} volte per {1+r/100|x}.",[("{k-1} anni di attesa",r"@1+r/100|x@^{@k-1|n0@}=@h|n6@",""),("il valore di oggi",r"@V|n2@\div@h|n6@=@ris|n2@","€")])],
 errori=[("V","Ti sei fermato a metà. Questo è il valore tra {k-1} anni, non quello di oggi."),
  ("arr(D/(d/100)/(1+r/100)^k,2)","Hai diviso {k} volte. Ma la formula ti porta già a un anno prima del primo dividendo: da lì a oggi mancano {k-1} anni."),
  ("arr(D*(1+g/100)^(k-1)/(d/100)/(1+r/100)^(k-1),2)","Hai fatto crescere il dividendo anche nell'attesa. Ma {D|e2} è già la cifra che arriva tra {k} anni."),
  ("arr(D/(r/100)/(1+r/100)^(k-1),2)","Hai diviso per {r|il} intero, senza togliere la crescita. Così il dividendo resta fermo per sempre."),
  ("arr(V*(1-(k-1)*r/100),2)","Hai tolto {r|il} per ogni anno di attesa. Per tornare indietro nel tempo si divide, non si toglie."),
  ("arr(V/(1+g/100)^(k-1),2)","Hai riportato il valore a oggi con {g|il}, la crescita. Per tornare indietro si usa quello che chiedono i soci: {r|il}.")],
 forma=[("con le lettere",r"\A{P_0}=\dfrac{\B{D_k}}{\C{r}-\D{g}}\cdot\dfrac{1}{(1+\C{r})^{\E{k}-1}}")],legenda=lettere("P_0",("D_k","il primo dividendo, tra k anni"),"r","g",("k","tra quanti anni arriva il primo")),
 prova=("Al contrario: metti via {ris|e2} e falli rendere {r|il} l'anno. Dopo {k-1} anni devi ritrovare il valore di allora.",[("dopo {k-1} anni",r"@ris|n2@\times@h|n6@=@V|n2@","€")]),trucco="Primo dividendo tra {k} anni, {k-1} divisioni: sempre una in meno.",
 ind="La formula dà il valore un anno prima del primo dividendo. Che anno è?",altra="fila(D,r,g,da=k)")

stampo('promessa',2,"Quanto del prezzo è una promessa",5,"valore attuale delle opportunità di crescita, PVGO (present value of growth opportunities)",[
  veste("Nidolce fa culle. Ha {N} milioni di azioni, e in Borsa ognuna costa {P|e0}. L'anno prossimo farà {U|n} milioni di euro di utile, e ne darà ai soci {k|il}. I soci chiedono {r|il} l'anno.","Quale parte del prezzo dipende dalla crescita, in percentuale?"),
  veste("Una società di strumenti per barche ha {N} milioni di azioni. Ognuna si compra a {P|e0}. L'utile atteso per l'anno prossimo è di {U|n} milioni di euro: ai soci ne andrà {k|il}. Chi compra chiede {r|il} l'anno.","Quale parte del prezzo dipende dalla crescita che deve ancora arrivare, in percentuale?"),
  veste("Una società di videochiamate dà ai soci {k|il} dell'utile, e usa il resto per crescere. L'anno prossimo farà {U|n} milioni di euro di utile. Le azioni sono {N} milioni, e in Borsa costano {P|e0} l'una. I soci chiedono {r|il} l'anno.","Se la società smettesse di crescere, e desse ai soci tutto l'utile, quale parte del prezzo sparirebbe, in percentuale?")],
 num=dict(P=(15,120,1),N=[10,20,25,40,50],u=(1,6,.1),k=[40,50,60,70,80],r=(7,12,.5)),primo=dict(P=96,N=20,u=5.7,k=70,r=9.5),se=["abs(P-100)>=1","abs(ris-50)>=1","ris>=10","ris<=70","100*D/P>=2.5","gm>=1","gm<=7","100*gm/(100-k)<=30","ris==arr(vero,2)","arr(P*ris/100,2)==w"],
 calc=dict(U="arr(N*u,2)",D="arr(u*k/100,2)",v="arr(u/(r/100),2)",w="arr(P-v,2)",gm="r-100*D/P",vero="100*(1-u/(r/100)/P)",ris="arr(w/P*100,2)"),u='%',fm='p2',tol="0.1",
 passi=[("L'utile di ogni azione","L'utile del testo è di tutta la società. Si divide per il numero di azioni. I milioni stanno sopra e sotto la divisione: si possono togliere.",r"@U|n@\div@N|n0@=@u|n2@","€"),
  ("Il valore senza crescita","Immagina che la società dia ai soci tutto l'utile, ogni anno. Non resta niente da investire, e l'utile rimane {u|e2} per azione, per sempre.",r"@u|n2@\div@r|p@=@v|n2@","€"),
  ("Il resto del prezzo è crescita","Chi compra paga di più. Quel di più è quanto aggiungono, oggi, i progetti che la società farà, tolto il loro costo.",r"@P|n0@-@v|n2@=@w|n2@","€"),
  ("La parte sul prezzo","Dividi per quanto costa l'azione.",r"@w|n2@\div@P|n0@=@ris|p2@","")],
 errori=[("arr(100*v/P,2)","Questa è la parte che resterebbe anche senza crescita. La domanda chiede l'altra."),
  ("arr(100*(1-D/(r/100)/P),2)","Hai usato il dividendo al posto dell'utile. Ma una società che non cresce non ha niente da investire: può dare ai soci tutto l'utile."),
  ("arr(100*w/v,2)","Hai diviso per il valore senza crescita. La domanda chiede una parte del prezzo: si divide per {P|e0}."),
  ("w","Questi sono gli euro che dipendono dalla crescita. Manca l'ultimo passo: dividerli per il prezzo."),
  ("arr(gm,2)","Questa è la crescita di ogni anno che il prezzo dà per vera. Qui si chiede quanta parte del prezzo dipende da lei.")],
 forma=[("gli euro di crescita",r"\D{PVGO}=\A{P_0}-\dfrac{\B{u_1}}{\C{r}}"),("la parte sul prezzo",r"\dfrac{\D{PVGO}}{\A{P_0}}")],legenda=lettere("P_0","u_1","r","PVGO"),
 prova=("Le due parti insieme devono rifare il prezzo.",[("la parte che dipende dalla crescita",r"@P|n0@\times@ris|p2@=@w|n2@","€"),("con il valore senza crescita",r"@w|n2@+@v|n2@=@P|n0@","€")]),trucco="Utile diviso quello che chiedono i soci: è il prezzo di chi sta fermo. Tutto il resto è una promessa.",
 ind="Quanto varrebbe l'azione, se l'utile restasse uguale per sempre?",altra="100*(1-fila(U/N,r,0)/P)")

stampo('multiplo',2,"Quanto pagare un euro di utile",5,"P/E giustificato dai fondamentali, justified forward P/E",[
  veste("Una società gestisce autostrade. Il patrimonio, cioè i soldi dei soci, rende {R|il} l'anno, anche quello nuovo. Ai soci va {k|il} dell'utile, il resto si reinveste. I soci chiedono {r|il} l'anno.","Quanto è giusto pagare per ogni euro di utile dell'anno prossimo? È il P/E, cioè il prezzo diviso l'utile."),
  veste("Una banca ha un ROE {R|del}: è l'utile di un anno diviso i soldi dei soci. Non cambierà. La banca distribuisce {k|il} dell'utile, e chi compra chiede {r|il} l'anno.","Per ogni euro di utile dell'anno prossimo, quanti euro vale l'azione? È il P/E giusto, cioè il prezzo diviso l'utile."),
  veste("Gelimbo fa gelati. Ogni anno dà ai soci {k|il} dell'utile e tiene il resto. Quello che tiene rende {R|il}, come tutto il patrimonio, cioè i soldi dei soci. I soci chiedono {r|il} l'anno.","Se la società promette 1 € di utile per azione tra un anno, quanto vale l'azione? È il suo P/E, cioè il prezzo diviso l'utile.")],
 num=dict(k=[30,35,40,45,55,60,65,70],R=(7,20,1),r=(7,12,.5)),primo=dict(k=70,R=10,r=8),se=["g>=1","g<=7","d>=2.5","ris>=4","ris<=30","abs(R-r)>=1","arr(X/10,2)==ris"],
 calc=dict(b="100-k",g="arr(R*b/100,2)",d="arr(r-g,2)",ris="arr(k/d,2)",X="arr(k/10/(d/100),2)"),tol="0.05",
 passi=[("Di quanto cresce l'utile","In azienda resta {b|il} dell'utile, e rende {R|il}.",r"@R|p@\times@b|p@=@g|p2@",""),
  ("Quello che chiedono, meno la crescita","È quello che va sotto la divisione.",r"@r|p@-@g|p2@=@d|p2@",""),
  ("Il prezzo di 1 € di utile","Di quell'euro ne arrivano ai soci {k/100|e2}: è il dividendo, e va sopra.",r"@k/100|n2@\div@d|p2@=@ris|n2@","€")],
 errori=[("arr(100/d,2)","Hai messo sopra tutto l'utile. Ma ai soci ne arriva {k|il}: il resto serve per crescere."),
  ("arr(b/d,2)","Hai messo sopra la parte che resta in azienda. Il prezzo viene da quello che arriva ai soci: {k|il}."),
  ("arr(k/r,2)","Hai dimenticato la crescita. L'azienda tiene una parte dell'utile, e quella parte lo fa salire."),
  ("arr(100/r,2)","Questo è il P/E di chi dà via tutto l'utile e non cresce mai. Qui {b|il} dell'utile resta dentro."),
  ("arr(k*(1+g/100)/d,2)","Questo è il P/E sull'ultimo utile, quello già fatto. Qui si divide per l'utile dell'anno prossimo."),
  ("arr(k/(r-R*k/100),2)","Hai trovato la crescita con la parte che va ai soci. A far crescere l'utile è la parte che resta: {b|il}.")],
 forma=[("con le lettere",r"\dfrac{\A{P_0}}{\E{u_1}}=\dfrac{1-\B{b}}{\C{r}-\D{ROE}\cdot\B{b}}")],legenda=lettere("P_0","b","r","ROE","u_1"),
 prova=("Prova con un'azione che farà 10 € di utile. Dividi il suo prezzo per 10: devi ritrovare il prezzo di 1 € di utile.",[("il dividendo",r"10\times@k|p@=@k/10|n2@","€"),("il prezzo",r"@k/10|n2@\div@d|p2@=@X|n2@","€"),("ogni euro di utile",r"@X|n2@\div10=@ris|n2@","€")]),trucco="Il P/E giusto è un prezzo come gli altri: quello di un'azione che fa 1 € di utile.",
 ind="Di 1 € di utile, quanto arriva ai soci? E di quanto cresce ogni anno?",altra="fila(k/100,r,((100/R+1-k/100)/(100/R)-1)*100)")

# ------------------------------------------------------------------ da esame: più conti in fila, e il numero lo scrivi tu
stampo('due-velocita',3,"Tre anni di corsa, poi piano",3,"modello a due stadi, two-stage dividend discount model",[
  veste("Una società installa colonnine per auto elettriche. Ha appena pagato {D|e2} di dividendo per azione. Per i prossimi tre anni il dividendo cresce {G|del} l'anno. Dal quarto anno in poi cresce {g|del}, per sempre. I soci chiedono {r|il} l'anno.","Quanto vale oggi un'azione?"),
  veste("Una società ha un'app per imparare le lingue. L'ultimo dividendo, pagato ieri, è di {D|e2} per azione. I prossimi tre, uno all'anno, saranno ogni volta più alti {G|del}. Dal quarto in poi la crescita scende {g|al} l'anno, e resta quella. Chi compra chiede {r|il} l'anno.","Quanto vale oggi un'azione?")],
 num=dict(D=(.5,3,.1),G=[6,8,10,12,15,20],g=(2,4,.5),r=(8,12,.5)),primo=dict(D=1,G=10,g=3,r=9,_v=0),se=["r-g>=2.5","G-g>=3","ris>=8","ris<=150","ris==arr(vero,2)","arr(Y3,2)==V"],
 calc=dict(d="r-g",q="1+r/100",m="1+G/100",a="arr(D*m,4)",b="arr(a*m,4)",c="arr(b*m,4)",e="arr(c*(1+g/100),4)",V="arr(e/(d/100),2)",A="arr(a/q,4)",B="arr(b/q^2,4)",C="arr((c+V)/q^3,4)",vero="D*m/q+D*m^2/q^2+D*m^3/q^3*(1+(1+g/100)/(d/100))",ris="arr(A+B+C,2)",Y1="arr(ris*q-a,4)",Y2="arr(Y1*q-b,4)",Y3="Y2*q-c"),tol="max(0.03,arr(0.5/d,2))",
 passi=[("I dividendi dei tre anni di corsa","Ognuno è quello prima, più alto {G|del}.",[("tra un anno",r"@D|n2@\times@m|x@=@a|n4@","€"),("tra due anni",r"@a|n4@\times@m|x@=@b|n4@","€"),("tra tre anni",r"@b|n4@\times@m|x@=@c|n4@","€")]),
  ("Il primo dividendo della crescita lenta","È il quarto. Da qui in poi la crescita è {g|il}, e non cambia più.",r"@c|n4@\times@1+g/100|x@=@e|n4@","€"),
  ("Quanto valgono, tra tre anni, tutti quelli dopo","Adesso la crescita è regolare e la formula si può usare. Sopra va il quarto dividendo, quindi il valore è quello di tre anni da oggi.",[SOTTO,("il valore tra tre anni",r"@e|n4@\div@d|p@=@V|n2@","€")]),
  ("Tutto riportato a oggi","Il terzo dividendo e quel valore hanno la stessa data: prima si sommano, poi si dividono insieme.",[("il primo dividendo",r"@a|n4@\div@q|x@=@A|n4@","€"),("il secondo",r"@b|n4@\div@q|x@^{2}=@B|n4@","€"),("il terzo, con tutto quello che viene dopo",r"(@c|n4@+@V|n2@)\div@q|x@^{3}=@C|n4@","€")]),
  ("Il prezzo di oggi","I pezzi sono tutti visti da oggi: si possono sommare.",r"@A|n4@+@B|n4@+@C|n4@=@ris|n2@","€")],
 errori=[("arr(A+B+c/q^3+V,2)","Hai aggiunto il valore di fine corsa senza riportarlo a oggi. È il valore tra tre anni: va diviso anche lui tre volte."),
  ("arr(A+B+(c+c/(d/100))/q^3,2)","Nella formula hai messo sopra il terzo dividendo. Ma quello l'hai già contato a parte. Sopra va il quarto, il primo della crescita lenta."),
  ("arr(A+B+c/q^3+V/q^4,2)","Hai diviso quattro volte il valore trovato con la formula. Sopra c'è il quarto dividendo, ma il valore è quello di un anno prima: tre divisioni."),
  ("arr(V/q^3,2)","Hai dimenticato i dividendi dei primi tre anni. Chi compra oggi incassa anche quelli."),
  ("arr(D*(1+g/100)/(d/100),2)","Hai usato la crescita lenta da subito. Per tre anni il dividendo sale {G|del}, e quei pezzi si contano uno per uno."),
  ("arr(A+B+(c+c*m/(d/100))/q^3,2)","Hai fatto crescere {G|del} anche il quarto dividendo. La corsa dura tre anni: dal quarto si usa {g|il}."),
  ("arr(vero/m,2)","Hai contato il dividendo appena pagato come se fosse il primo da incassare. Il primo arriva tra un anno, ed è già più alto {G|del}.")],
 forma=[("il prezzo di oggi",r"\A{P_0}=\dfrac{\B{D_1}}{1+\C{r}}+\dfrac{\B{D_2}}{(1+\C{r})^{2}}+\dfrac{\B{D_3}+\E{P_3}}{(1+\C{r})^{3}}"),("il valore di fine corsa",r"\E{P_3}=\dfrac{\B{D_3}\,(1+\D{g})}{\C{r}-\D{g}}")],
 legenda=lettere("P_0",(r"D_1,\ D_2,\ D_3","i dividendi dei tre anni di corsa"),"r",("g","la crescita lenta, quella che resta"),("P_3","il valore tra tre anni, dopo il terzo dividendo")),
 prova=("Vivi i tre anni. Paghi {ris|e2}, ogni anno la cifra cresce {r|del} e incassi un dividendo. Alla fine deve restare il valore di allora.",[("dopo il primo anno",r"@ris|n2@\times@q|x@-@a|n4@=@Y1|n4@","€"),("dopo il secondo",r"@Y1|n4@\times@q|x@-@b|n4@=@Y2|n4@","€"),("dopo il terzo",r"@Y2|n4@\times@q|x@-@c|n4@=@V|n2@","€")]),
 trucco="Conta a mano finché la crescita cambia. La formula si usa una volta sola, dal primo anno in cui la crescita è quella di sempre.",
 ind="Disegna gli anni: tre dividendi veloci, poi tutti gli altri. A quale data la formula raccoglie quelli dopo?",altra="fila(D*(1+G/100),r,G,3)+fila(D*(1+G/100)**3*(1+g/100),r,g,da=4)")

stampo('trattenere',3,"Tenere più utili conviene?",4,"creazione e distruzione di valore, con un ROE sotto il rendimento richiesto",[
  veste("Una fabbrica di stampanti ha un ROE {R|del}: ogni 100 € dei soci fanno {R|e0} di utile l'anno. I soldi nuovi renderanno lo stesso. I soci chiedono {r|il}. Tra un anno l'utile sarà {u|e2} per azione, e {k|il} va ai soci. Il nuovo capo vuole reinvestire di più: dal prossimo dividendo darà ai soci solo {h|il}.","Di quanti euro cambia il valore di un'azione? Scrivi solo la cifra, senza segno."),
  veste("Grandiluna gestisce sale da bowling. Il patrimonio, cioè i soldi dei soci, rende {R|il} l'anno. Chi compra le azioni chiede {r|il}. L'utile dell'anno prossimo è {u|e2} per azione, e ai soci ne va {k|il}. Per aprire altre sale, che renderanno come quelle di oggi, la società vuole scendere {h|al} già dal prossimo dividendo.","Di quanti euro cambia il valore di un'azione? Scrivi solo la cifra, senza segno.")],
 num=dict(u=(1,6,.1),R=(4,7,1),r=(8,12,.5),k=[70,80,90],h=[30,40,50,60]),primo=dict(u=3,R=5,r=8,k=90,h=40,_v=0),se=["R<=r-2","ris>=0.8","ris==arr(vero,2)","abs(D1/(d2/100)-P1-ris)>=0.5","abs(P2-ris)>=0.5"],
 calc=dict(g1="arr(R*(100-k)/100,2)",d1="arr(r-g1,2)",D1="arr(u*k/100,2)",P1="arr(D1/(d1/100),2)",g2="arr(R*(100-h)/100,2)",d2="arr(r-g2,2)",D2="arr(u*h/100,2)",P2="arr(D2/(d2/100),2)",V0="arr(u/(r/100),2)",vero="u*k/d1-u*h/d2",ris="arr(P1-P2,2)"),tol="0.05",
 passi=[("Quanto vale con il piano di oggi","In azienda resta {100-k|il} dell'utile: è la parte che la fa crescere.",[("la crescita",r"@R|p@\times@100-k|p@=@g1|p2@",""),("il dividendo tra un anno",r"@u|n2@\times@k|p@=@D1|n2@","€"),("quello che chiedono, meno la crescita",r"@r|p@-@g1|p2@=@d1|p2@",""),("il valore",r"@D1|n2@\div@d1|p2@=@P1|n2@","€")]),
  ("Quanto vale con il piano nuovo","Adesso in azienda resta {100-h|il} dell'utile. La crescita sale, ma il dividendo scende.",[("la crescita",r"@R|p@\times@100-h|p@=@g2|p2@",""),("il dividendo tra un anno",r"@u|n2@\times@h|p@=@D2|n2@","€"),("quello che chiedono, meno la crescita",r"@r|p@-@g2|p2@=@d2|p2@",""),("il valore",r"@D2|n2@\div@d2|p2@=@P2|n2@","€")]),
  ("L'azienda cresce di più, e vale meno","Ogni euro trattenuto rende {R|il}. I soci, su quell'euro, chiedono {r|il}.",r"@P1|n2@-@P2|n2@=@ris|n2@","€")],
 errori=[("arr(D1/(d2/100)-P1,2)","Hai alzato la crescita e lasciato il dividendo di prima. Ma per crescere di più l'azienda tiene più utile, e il dividendo scende."),
  ("arr(P1-D2/(d1/100),2)","Hai abbassato il dividendo e lasciato la crescita di prima. L'utile in più che resta dentro la fa salire {g2|al}."),
  ("P2","Questo è il valore con il piano nuovo. Manca il confronto con quello di oggi."),
  ("arr(abs(u*k/(r-R*k/100)-u*h/(r-R*h/100)),2)","Hai trovato la crescita con la parte che va ai soci. A far crescere l'utile è la parte che resta."),
  ("arr(100*ris/P1,2)","Questo è il calo in percentuale. La domanda lo chiede in euro."),
  ("arr(D1-D2,2)","Questa è la differenza tra i due dividendi dell'anno prossimo. Ma il prezzo conta tutti i dividendi, non uno solo.")],
 forma=[("il valore, con ogni piano",r"\A{P_0}=\dfrac{(1-\E{b})\,\B{u_1}}{\C{r}-\D{ROE}\cdot\E{b}}")],legenda=lettere(("P_0","il valore di oggi"),"u_1","r","ROE","b"),
 prova=("Se i soldi trattenuti rendono meno di quello che chiedono i soci, il valore più alto si ha dando ai soci tutto l'utile. A tutti e due i piani deve mancare qualcosa per arrivarci, e di più a quello nuovo.",[("tutto l'utile ai soci",r"@u|n2@\div@r|p@=@V0|n2@","€"),("quanto manca con il piano di oggi",r"@V0|n2@-@P1|n2@=@V0-P1|n2@","€"),("quanto manca con quello nuovo",r"@V0|n2@-@P2|n2@=@V0-P2|n2@","€")]),
 trucco="Prima di tutto confronta il ROE con quello che chiedono i soci. Se è più alto, crescere crea valore. Se è più basso, lo toglie. Se è uguale, non cambia niente.",
 ind="Fai due volte lo stesso conto: con la parte che va ai soci oggi, e con quella nuova.",altra="(lambda V:V(k/100)-V(h/100))(lambda p:fila(u*p,r,100*((50+50*R/100*(1-p))/50-1)))")

stampo('patrimonio',3,"Quanto vale un euro di patrimonio",5,"P/B giustificato dai fondamentali, justified price-to-book",[
  veste("Una banca di provincia ha {B|e0} di patrimonio per azione: sono i soldi dei soci. Ogni anno il patrimonio rende {R|il} e cresce {g|del}. I soci chiedono {r|il} l'anno. Poi arriva un concorrente. Da quest'anno il patrimonio renderà solo {S|il}, e crescerà come prima.","Di quanti euro scende il prezzo giusto di un'azione?"),
  veste("Un'assicurazione ha un ROE {R|del}: è l'utile di un anno diviso il patrimonio, cioè i soldi dei soci. Il patrimonio è {B|e0} per azione. Una legge nuova le farà guadagnare meno: da adesso il ROE sarà {S|il}. Utili e dividendi continueranno a crescere {g|del} l'anno. I soci chiedono {r|il}.","Di quanti euro scende il prezzo giusto di un'azione?")],
 num=dict(B=(8,40,1),R=(12,20,1),S=(7,16,1),g=(2,5,1),r=(7,12,.5)),primo=dict(B=16,R=13,S=9,g=3,r=8,_v=0),se=["R-S>=2","R-S<=8","S-g>=2","r-g>=2.5","x<=3","arr(x,2)==x","arr(y,2)==y","P<=200","abs(P-100)>=1","abs(Q-ris)>=0.5","ris==arr(vero,2)"],
 calc=dict(d="r-g",x="arr((R-g)/d,4)",y="arr((S-g)/d,4)",P="arr(B*x,2)",Q="arr(B*y,2)",W="arr(B*g/100,2)",vero="B*(R-S)/d",ris="arr(P-Q,2)"),tol="0.05",
 passi=[("Quanto vale prima 1 € di patrimonio","È il P/B giusto, cioè il prezzo diviso il patrimonio. Una parte di quello che il patrimonio rende resta dentro, per crescere {g|del}. Ai soci arriva il resto, e il resto va sopra.",[("quello che arriva ai soci",r"@R|p@-@g|p@=@R-g|p@",""),SOTTO,("1 € di patrimonio vale",r"@R-g|p@\div@d|p@=@x|n2@","€")]),
  ("Quanto vale dopo","Il patrimonio rende {S|il}, ma per crescere serve la stessa cifra. A scendere è la parte dei soci.",[("quello che arriva ai soci",r"@S|p@-@g|p@=@S-g|p@",""),("1 € di patrimonio vale",r"@S-g|p@\div@d|p@=@y|n2@","€")]),
  ("I due prezzi","Ogni azione ha {B|e0} di patrimonio.",[("prima",r"@B|n0@\times@x|n2@=@P|n2@","€"),("dopo",r"@B|n0@\times@y|n2@=@Q|n2@","€")]),
  ("Di quanto scende","La differenza tra i due prezzi.",r"@P|n2@-@Q|n2@=@ris|n2@","€")],
 errori=[("Q","Questo è il prezzo dopo. Manca la differenza con quello di prima."),
  ("arr(B*(R-S)/r,2)","Hai diviso per {r|il} intero, senza togliere la crescita. Ma il patrimonio cresce {g|del} ogni anno."),
  ("arr(P*(1-S/R),2)","Hai fatto scendere il prezzo quanto il ROE. Ma per crescere serve sempre la stessa cifra: i dividendi scendono di più, e il prezzo con loro."),
  ("arr(x-y,2)","Questo è quanto perde 1 € di patrimonio. Un'azione ne ha {B|e0}."),
  ("arr(B*(R-S)/100,2)","Questo è l'utile che manca in un anno solo. Il prezzo conta tutti gli anni."),
  ("arr(100*ris/P,2)","Questo è il calo in percentuale. La domanda lo chiede in euro.")],
 forma=[("il P/B giusto",r"\dfrac{\A{P_0}}{\E{B_0}}=\dfrac{\B{ROE}-\D{g}}{\C{r}-\D{g}}")],legenda=lettere("P_0","ROE","r",("g","di quanto cresce il patrimonio ogni anno"),("B_0","il patrimonio per azione, oggi")),
 prova=("Rifai i prezzi con i dividendi. Il primo anno l'azienda tiene {W|e2} per azione, per crescere {g|del}. Il resto dell'utile va ai soci.",[("il dividendo, prima",r"@B|n0@\times@R|p@-@W|n2@=@B*(R-g)/100|n2@","€"),("il prezzo, prima",r"@B*(R-g)/100|n2@\div@d|p@=@arr(B*(R-g)/d,2)|n2@","€"),("il dividendo, dopo",r"@B|n0@\times@S|p@-@W|n2@=@B*(S-g)/100|n2@","€"),("il prezzo, dopo",r"@B*(S-g)/100|n2@\div@d|p@=@arr(B*(S-g)/d,2)|n2@","€")]),
 trucco="Se il ROE è uguale a quello che chiedono i soci, il P/B è 1. Se è più alto sta sopra 1, se è più basso sta sotto.",
 ind="Di quello che il patrimonio rende, una parte serve per crescere. Ai soci arriva solo il resto.",altra="fila(B*R/100-B*g/100,r,g)-fila(B*S/100-B*g/100,r,g)")

stampo('implicito',3,"Il rendimento nascosto nel prezzo",6,"rendimento implicito, implied cost of equity. La crescita media composta si chiama CAGR",[
  veste("Un'azione di una società di spazzaneve costa {P|e0}. Il dividendo appena pagato è {D|e2} per azione. Quello di {n} anni fa era {E|e2}. Immagina che continui a crescere allo stesso ritmo, per sempre.","Quale rendimento all'anno si aspetta chi compra a questo prezzo?"),
  veste("Sul giornale leggi: Orologeria Quarzana, prezzo {P|e0}, dividendo appena pagato {D|e2}. In {n} anni il dividendo è salito da {E|e2} a {D|e2}. Chi compra pensa che andrà avanti così per sempre.","Quale rendimento all'anno c'è dentro quel prezzo?")],
 num=dict(E=(.5,2,.05),D=(.6,3,.05),n=[4,5,6,8,10],P=(12,90,1)),primo=dict(E=1,D=1.25,n=5,P=30,_v=0),se=["D/E>=1.1","g>=2","g<=7","y>=2.5","y<=7","y-100*D/P>=0.1","ris==arr(vero,2)","arr(a/(y/100),0)==P"],
 calc=dict(z="arr(D/E,6)",x="arr(z^(1/n),6)",g="arr((x-1)*100,2)",a="arr(D*x,4)",y="arr(a/P*100,2)",vero="100*((D/E)^(1/n)*(1+D/P)-1)",ris="arr(y+g,2)"),u='%',fm='p2',tol="0.05",
 passi=[("Di quanto è cresciuto il dividendo, in tutto","In {n} anni è passato da {E|e2} a {D|e2}. La divisione dice per quanto si è moltiplicato.",r"@D|n2@\div@E|n2@=@z|x@",""),
  ("Di quanto è cresciuto in un anno","Sono {n} aumenti uguali, uno dopo l'altro, e insieme fanno {z|x}. Per trovarne uno solo si eleva a 1 diviso {n}: è una radice.",[("un anno di crescita",r"@z|x@^{1/@n|n0@}=@x|n6@",""),("in percentuale",r"@x|n6@-1=@g|p2@","")]),
  ("Il dividendo che arriva tra un anno","Il dividendo da {D|e2} è già uscito. Chi compra oggi riceve il prossimo.",r"@D|n2@\times@x|n6@=@a|n4@","€"),
  ("Quanto rende il dividendo","Lo dividi per il prezzo che paghi oggi.",r"@a|n4@\div@P|n0@=@y|p2@",""),
  ("Dividendo e crescita, insieme","Anche il prezzo cresce come il dividendo. Chi compra prende tutte e due le cose.",r"@y|p2@+@g|p2@=@ris|p2@","")],
 errori=[("arr(100*D/P+g,2)","Hai diviso per il prezzo il dividendo già pagato. Chi compra oggi incassa il prossimo, che è più alto."),
  ("arr((1+(D/E-1)/n)*D/P*100+(D/E-1)*100/n,2)","Hai diviso la crescita totale per {n} anni. Ma ogni aumento si calcola sul dividendo dell'anno prima: serve la radice, non la divisione. Se la radice l'hai fatta, tienine almeno quattro cifre dopo la virgola: {x|n4}."),
  ("arr(100*((D/E)^(1/(n-1))*(1+D/P)-1),2)","Hai contato {n-1} aumenti. Da {n} anni fa a oggi ce ne sono {n}."),
  ("y","Questo è solo il dividendo diviso il prezzo. Chi compra conta anche sulla crescita: {g|il} l'anno."),
  ("g","Questa è solo la crescita. Manca quello che incassi ogni anno: il dividendo diviso il prezzo.")],
 forma=[("il rendimento",r"\C{r}=\dfrac{\B{D_0}\,(1+\D{g})}{\A{P_0}}+\D{g}"),("la crescita di un anno",r"\D{g}=\left(\dfrac{\B{D_0}}{\E{D_{-n}}}\right)^{\frac{1}{n}}-1")],
 legenda=lettere("P_0","D_0",("r","il rendimento che il mercato si aspetta"),"g",("D_{-n}","il dividendo di n anni fa"),("n","quanti anni sono passati")),
 prova=("Al contrario: se i soci chiedono {ris|il}, la formula deve ridarti il prezzo.",[("quello che chiedono, meno la crescita",r"@ris|p2@-@g|p2@=@y|p2@",""),("il prezzo",r"@a|n4@\div@y|p2@=@P|n0@","€")]),
 trucco="Il rendimento ha due pezzi: il prossimo dividendo diviso il prezzo di oggi, e la crescita.",
 ind="Prima trova di quanto è cresciuto il dividendo ogni anno. Poi usa quello che arriva tra un anno.",altra="(lambda c:100*(P*c+D*c-P)/P)(math.exp((math.log(D)-math.log(E))/n))")

# ------------------------------------------------------------------ il caso lungo: un foglio inventato, fatto come le schede che si trovano in rete
# utile atteso 2,40, patrimonio 20 (ROE 12%), ai soci il 65%, i soci chiedono l'8,5%, prezzo in Borsa 52. L'ultimo dividendo, 1,50, cresciuto del 4,2% fa 1,56: è il 65% di 2,40
# le schede finali non fanno conti: i loro numeri si rifanno qui. Crescita 8,5 − 1,56 ÷ 52; quanto devono rendere i soldi tenuti, crescita ÷ 35%; quanto rende con la crescita di oggi, 3 + 4,2; valore 1,56 ÷ 4,3%
assert [round(x,y) for x,y in((8.5-156/52,2),((8.5-156/52)/.35,1),(156/52+4.2,1),(1.56/.043,2))]==[5.5,15.7,7.2,36.28]
COMUNE=dict(roe="arr(u/B*100,2)",b="100-k",g="arr(roe*b/100,2)",D="arr(u*k/100,2)",d="arr(r-g,2)",V="arr(D/(d/100),2)",v0="arr(u/(r/100),2)",w="arr(P-v0,2)",y="arr(D/P*100,2)",gm="arr(r-y,2)")
def onda_roe(): stampo('onda-roe',3,"Il ROE, sotto la macchia",4,None,[veste("Il ROE è coperto da una macchia. Ma si ritrova con altre due righe del foglio: è l'utile di un anno, diviso i soldi dei soci.","Quanto rende in un anno il patrimonio di Ondafredda, in percentuale?")],{},{},
 dict(ris="roe"),u='%',fm='p2',tol="0.05",
 passi=[("L'utile diviso il patrimonio","Sul foglio sono tutti e due per azione, quindi si possono dividere.",r"@u|n2@\div@B|n0@=@ris|p2@","")],
 errori=[("arr(u/P*100,2)","Hai diviso l'utile per il prezzo in Borsa. Così trovi quanto utile compri con ogni euro di prezzo. Il ROE guarda invece i soldi che sono dentro l'azienda."),("arr(D/B*100,2)","Hai usato il dividendo. Il ROE guarda tutto l'utile, anche la parte che resta in azienda."),
  ("arr(Z/B*100,2)","Hai usato l'ultimo dividendo. Il ROE guarda l'utile: {u|e2} per azione."),("r","Questo è quello che i soci chiedono. Il ROE è quello che l'azienda rende davvero."),("arr(D/P*100,2)","Questo è il dividendo diviso il prezzo. Il ROE mette sopra l'utile e sotto il patrimonio.")],
 prova=("Al contrario: {B|e0} di patrimonio, al {ris|p}, devono fare l'utile del foglio.",[("l'utile",r"@B|n0@\times@ris|p@=@u|n2@","€")]),trucco="Il ROE parla dei soldi che stanno dentro l'azienda. Il prezzo in Borsa non c'entra.",ind="Ti servono due righe: l'utile per azione e il patrimonio per azione.",poi="Rende più di quello che chiedono i soci. Allora tenere una parte dell'utile può creare valore.",forma=[("con le lettere",r"\A{ROE}=\dfrac{\B{u_1}}{\C{B_0}}")],legenda=lettere("ROE","u_1",("B_0","il patrimonio per azione, oggi")),
 altra="lineare(lambda x:B*(1+x/100)-B-u)")
def onda_crescita(): stampo('onda-crescita',3,"La crescita, sotto la macchia",4,None,[veste("Ai soci va {k|il} dell'utile. Il resto rimane in azienda, e rende come il patrimonio di oggi: {roe|il}.","Di quanto crescono ogni anno utile e dividendo, in percentuale?")],{},{},
 dict(ris="g"),u='%',fm='p2',tol="0.05",
 passi=[("Quanta parte dell'utile resta dentro","Quella che non va ai soci.",r"100\%-@k|p@=@b|p@",""),("Quanto rende la parte che resta","Sono soldi nuovi che lavorano come i vecchi.",r"@roe|p@\times@b|p@=@ris|p2@","")],
 errori=[("arr(roe*k/100,2)","Hai preso la parte che va ai soci. Quei soldi escono: a far crescere l'azienda è la parte che resta."),("arr(r*b/100,2)","Hai usato quello che chiedono i soci. Conta quello che l'azienda rende davvero: {roe|il}."),
  ("roe","Questo è il ROE intero. Crescerebbe così solo se tenesse tutto l'utile."),("arr(roe-r,2)","Hai tolto dal ROE quello che chiedono i soci. Quella differenza dice se crescere conviene, non di quanto si cresce."),("b","Questa è la parte di utile che resta dentro. Manca quanto rende.")],
 prova=("Vivi un anno. Il patrimonio parte da {B|e0} per azione, e ci resta dentro una parte dell'utile.",[("resta dentro",r"@u|n2@\times@b|p@=@arr(u*b/100,2)|n2@","€"),("quanto cresce il patrimonio",r"@arr(u*b/100,2)|n2@\div@B|n0@=@ris|p2@","")]),trucco="Quanto rende, per quanto resta.",ind="Quale parte dell'utile non va ai soci? E quanto rende?",poi="È la crescita che Ondafredda regge senza vendere azioni nuove, se i debiti salgono allo stesso passo.",forma=[("con le lettere",r"\A{g}=\B{ROE}\cdot\C{b}")],legenda=lettere("g","ROE","b"),
 altra="100*((B+u-u*k/100)*(u/B)/u-1)")
def onda_valore(): stampo('onda-valore',3,"Quanto vale con i dividendi",3,None,[veste("Immagina che Ondafredda vada avanti così per sempre: stessa crescita, stessa parte di utile ai soci, stesso rendimento richiesto.","Quanto vale oggi un'azione?")],{},{},
 dict(ris="V"),tol="0.1",
 passi=[("Il dividendo tra un anno","L'utile del foglio è già quello dell'anno prossimo. Ai soci ne va {k|il}.",r"@u|n2@\times@k|p@=@D|n2@","€"),("Quello che chiedono, meno la crescita","È la parte di guadagno che deve arrivare dal dividendo.",r"@r|p@-@g|p@=@d|p@",""),("Il valore di oggi","Il primo dividendo è tra un anno, quindi la formula dà proprio il valore di oggi.",r"@D|n2@\div@d|p@=@ris|n2@","€")],
 errori=[("arr(u/(d/100),2)","Hai messo sopra tutto l'utile. Ma ai soci ne arriva {k|il}: il resto serve per crescere."),("arr(D*(1+g/100)/(d/100),2)","Hai fatto crescere il dividendo di un anno. Ma viene dall'utile dell'anno prossimo: è già quello giusto."),
  ("arr(Z/(d/100),2)","Hai usato l'ultimo dividendo, {Z|e2}. Quello è già stato pagato: chi compra oggi riceve il prossimo."),("arr(D/(r/100),2)","Hai diviso per {r|il} intero. La crescita va tolta."),("v0","Questo è il valore se l'azienda desse via tutto l'utile e non crescesse mai. Ondafredda ne tiene una parte.")],
 prova=("Quanto rende un'azione pagata {ris|e2}? Dividendo e crescita, insieme, devono fare quello che chiedono i soci.",[("il dividendo, diviso il prezzo",r"@D|n2@\div@ris|n2@=@d|p2@",""),("con la crescita",r"@d|p@+@g|p@=@r|p@","")]),trucco="Sopra quello che arriva ai soci tra un anno. Sotto quello che chiedono, meno la crescita.",ind="Prima il dividendo dell'anno prossimo: una parte dell'utile atteso.",poi="In Borsa però costa {P|e0}. Da dove viene la differenza?",forma=[("con le lettere",r"\A{P_0}=\dfrac{(1-\E{b})\,\B{u_1}}{\C{r}-\D{g}}")],legenda=lettere("P_0","u_1","r","g","b"),
 altra="fila(u*k/100,r,100*((B+u*(1-k/100))/B-1))")
def onda_promessa(): stampo('onda-promessa',3,"La parte di prezzo che è crescita",5,None,[veste("In Borsa un'azione costa {P|e0}. Una parte di quel prezzo reggerebbe anche con un utile fermo per sempre, dato tutto ai soci. Il resto è crescita che deve ancora arrivare.","Quanti euro del prezzo di Borsa dipendono dalla crescita?")],{},{},
 dict(ris="w"),tol="0.05",
 passi=[("Il valore senza crescita","Se l'azienda non investe più, può dare ai soci tutto l'utile: {u|e2} ogni anno, sempre uguale.",r"@u|n2@\div@r|p@=@v0|n2@","€"),("Il resto del prezzo","Quello che si paga in più è il valore della crescita futura: il PVGO.",r"@P|n0@-@v0|n2@=@ris|n2@","€")],
 errori=[("arr(V-v0,2)","Sei partito dal valore che hai calcolato tu. La domanda parte dal prezzo di Borsa: {P|e0}."),("arr(P-D/(r/100),2)","Hai usato il dividendo. Ma un'azienda che non cresce può dare ai soci tutto l'utile: {u|e2}."),("v0","Questa è la parte che reggerebbe senza crescita. La domanda chiede l'altra."),
  ("arr(P-V,2)","Questa è la distanza tra la Borsa e il tuo valore. Ma anche nel tuo valore c'è già un po' di crescita."),("P-B","Hai tolto il patrimonio. Il valore senza crescita è un'altra cosa: l'utile di sempre, diviso quello che chiedono i soci.")],
 prova=("Le due parti devono rifare il prezzo.",[("insieme",r"@v0|n2@+@ris|n2@=@P|n0@","€")]),trucco="Utile diviso quello che chiedono i soci: è il prezzo di chi sta fermo. Il resto è una promessa.",ind="Quanto varrebbe l'azione, con {u|e2} di utile all'anno e basta?",poi="È il {arr(w/P*100,0)|p} del prezzo. Nel tuo conto la crescita valeva solo {V-v0|e2}.",forma=[("con le lettere",r"\D{PVGO}=\A{P_0}-\dfrac{\B{u_1}}{\C{r}}")],legenda=lettere("P_0","u_1","r","PVGO"),
 altra="P-fila(u,r,0)")
def onda_mercato(): stampo('onda-mercato',3,"La crescita che il mercato si aspetta",6,None,[veste("Per te un'azione vale {V|e2}. In Borsa costa {P|e0}. Tieni fermi il dividendo dell'anno prossimo, {D|e2}, e quello che chiedono i soci, {r|il}. Allora cambia una cosa sola: la crescita.","Quale crescita all'anno c'è dentro il prezzo di {P|e0}?")],{},{},
 dict(ris="gm"),u='%',fm='p2',tol="0.05",
 passi=[("Quanto rende il dividendo, a quel prezzo","È il primo pezzo del guadagno di chi compra oggi.",r"@D|n2@\div@P|n0@=@y|p2@",""),("Il resto deve venire dalla crescita","I soci chiedono {r|il}. Quello che il dividendo non dà, lo deve dare la crescita.",r"@r|p@-@y|p2@=@ris|p2@","")],
 errori=[("y","Questo è il dividendo diviso il prezzo. La crescita è quello che manca per arrivare {r|al}."),("arr(r-u/P*100,2)","Hai usato l'utile. Ma chi compra incassa solo il dividendo: {D|e2}."),("arr(r-Z/P*100,2)","Hai usato l'ultimo dividendo, già pagato. Chi compra oggi riceve il prossimo: {D|e2}."),
  ("g","Questa è la crescita che l'azienda regge senza vendere azioni nuove. Con quella il prezzo giusto è {V|e2}, non {P|e0}."),("arr(r+y,2)","Hai sommato. Il guadagno dei soci ha due pezzi: se sai il totale e uno dei due, l'altro si trova togliendo.")],
 prova=("Rimetti questa crescita nella formula: deve ridarti il prezzo di Borsa.",[("quello che chiedono, meno la crescita",r"@r|p@-@ris|p2@=@y|p2@",""),("il prezzo",r"@D|n2@\div@y|p2@=@P|n0@","€")]),trucco="Il guadagno ha due pezzi, dividendo e crescita. Sai il totale e ne conosci uno: l'altro è la differenza.",ind="Quanto rende il dividendo, se paghi {P|e0}? Il resto che chiedono i soci da dove viene?",poi="Tu avevi trovato {g|il}. La differenza sembra piccola, ma dura per sempre.",forma=[("con le lettere",r"\D{g}=\C{r}-\dfrac{\B{D_1}}{\A{P_0}}")],legenda=lettere("P_0","D_1","r","g"),
 altra="lineare(lambda c:P*(1+c/100)+D-P*(1+r/100))")
caso(t="52 € per un'azione",x="Ondafredda fa frigoriferi per i negozi. In Borsa un'azione costa 52 €, e un amico ti chiede se è tanto. Hai solo questo foglio, e due numeri sono sotto una macchia. Cinque domande, una legata all'altra: ci vogliono 15 o 20 minuti. Puoi fermarti e riprendere quando vuoi.",
 foglio=dict(finto="Foglio inventato per questo esercizio",titolo="Ondafredda, frigoriferi",numero="52 €",sotto="il prezzo di un'azione in Borsa",
  righe=[["Utile per azione, tra un anno","{u|e2}"],["Patrimonio per azione, oggi","{B|e0}"],["ROE","{roe|p}",1],["Parte dell'utile ai soci","{k|p}"],["Crescita all'anno","{g|p}",2],["Rendimento richiesto","{r|p}"]],
  piccolo="Ultimo dividendo, appena pagato: {Z|e2} per azione. Il prossimo arriva tra un anno. La parte di utile ai soci e il ROE non cambiano da anni."),
 parole=[["Utile per azione","Quanto guadagna l'azienda in un anno, diviso il numero di azioni."],["Patrimonio per azione","I soldi dei soci che sono dentro l'azienda, divisi per il numero di azioni."],["ROE","L'utile di un anno diviso il patrimonio. Dice quanto rendono i soldi dei soci."],["Parte dell'utile ai soci","Quella che esce come dividendo. Il resto rimane in azienda."],["Rendimento richiesto","Quanto vuole guadagnare in un anno chi compra, per accettare il rischio di quell'azione."]],
 base=dict(u=2.4,B=20,k=65,r=8.5,P=52,Z=1.5),calc=COMUNE,domande=[onda_roe,onda_crescita,onda_valore,onda_promessa,onda_mercato],
 fine=dict(titolo="Il foglio diceva 52. Ecco che cosa c'è dentro",
  righe=[["Quanto rende il patrimonio","{roe|p}"],["La crescita senza vendere azioni nuove","{g|p}"],["Quanto vale con quei numeri","{V|e2}"],["Quanto del prezzo di Borsa è crescita","{w|e2}"],["La crescita che il mercato si aspetta","{gm|p}"]],
  schede=[["quindi","Quindi","Chi paga 52 € crede in una crescita del 5,5% l'anno, per sempre. Se Ondafredda tiene sempre il 35% dell'utile, quei soldi devono rendere il 15,7%, non il 12% di oggi. Oppure chi compra si accontenta del 7,2% l'anno, invece dell'8,5%."],
   ["scheda errore","L'errore più comune","Vedere 36,28 € contro 52 € e dire che la Borsa sbaglia. Il tuo numero vale quanto le tue ipotesi: qui basta poco più di un punto di crescita per passare dall'uno all'altro."],
   ["scheda facile","Come si ragiona","Cerca le prove, da tutte e due le parti. Il ROE sta salendo? Ci sono negozi nuovi da servire? I concorrenti quanto rendono? Se le prove ci sono, 52 € è un prezzo che si spiega. Se mancano, una parte del prezzo è solo speranza."],
   ["scheda trucco","Per ricordarlo","Non chiederti se il prezzo è alto. Chiediti che cosa deve succedere perché sia giusto. Poi decidi se ci credi."]]))

leggi("Azioni e obbligazioni: caratteristiche e stime del valore","Massimo Mariani, Università di Bari. Diapositive di finanza aziendale, capitolo 14.","La formula di Gordon, come si stimano crescita e rendimento, e il valore delle opportunità di crescita: con i nomi che si usano in un corso italiano. Gratis.",
 "https://www.uniba.it/it/corsi/mec/m.-mariani-1/CAPITOLO14AZIONIOBBLIGAZIONI.pdf")
leggi("Equities, cioè le azioni","Andrew Lo, MIT, autunno 2008. Lezione 7: 23 diapositive, in inglese.","La stessa strada di questo capitolo: dividendi, crescita, utile che resta in azienda, PVGO. Nel sito del corso ci sono anche il video della prima parte e gli esercizi con le soluzioni. Gratis.",
 "https://ocw.mit.edu/courses/15-401-finance-theory-i-fall-2008/1aea40b063cad5a335e980ecf30d84b7_MIT15_401F08_lec07.pdf")

# ------------------------------------------------------------------ la prova d'esame: tre compiti e due domande di teoria. da: la lezione da rivedere, se la risposta è sbagliata
GIOSTRE=tocca("La società di giostre","Una società di giostre, inventata, ha appena pagato {D|e2} di dividendo per azione. Il dividendo cresce {g|del} l'anno, per sempre. I soci chiedono {r|il} l'anno.",
 num=dict(D=(.8,4,.1),g=(2,5,.5),r=(7,12,.5),n=(3,7,1)),primo=dict(D=1.4,g=3,r=8,n=5),
 se=["r-g>=2.5","P>=15","M<=200","M==arr(D*(1+g/100)^(n+1)/(d/100),2)","S==arr(100*(1-(1+f/100)/(1+g/100)*d/(d+1)),2)","arr(E/P*100,2)==d","arr(H/(d/100),2)==M","arr(P*(1-S/100),2)==N","abs(P*(1+n*g/100)-M)>=max(0.1,0.8/d)","abs(P-N-S)>=0.5"],
 base=dict(d="r-g",E="arr(D*(1+g/100),6)",P="arr(E/(d/100),2)",k="arr((1+g/100)^n,6)",M="arr(P*k,2)",H="arr(E*k,4)",f="g-1",F="arr(D*(1+f/100),6)",N="arr(F/((d+1)/100),2)",S="arr((P-N)/P*100,2)"),parti=[
  parte('giostre-oggi',"Il prezzo di oggi","Quanto vale oggi un'azione?",dict(ris="P"),
   [("Il dividendo tra un anno","Il dividendo da {D|e2} è già uscito. Il prossimo è più alto {g|del}.",r"@D|n2@\times@1+g/100|x@=@E|n4@","€"),("Il prezzo","Sotto va quello che chiedono i soci, meno la crescita.",[SOTTO,("il prezzo di oggi",r"@E|n4@\div@d|p@=@ris|n2@","€")])],
   [("arr(D/(d/100),2)","Hai messo sopra il dividendo già pagato. Chi compra oggi riceve il prossimo, che è già cresciuto."),("arr(E*(1+g/100)/(d/100),2)","Hai fatto crescere il dividendo due volte. Fino al prossimo passa un anno solo."),
    ("arr(E/(r/100),2)","Hai diviso per {r|il} intero. La crescita va tolta."),("arr(P+D,2)","Hai aggiunto il dividendo appena pagato. Quello è andato a chi aveva l'azione prima.")],
   prova=("Il prossimo dividendo diviso il prezzo di oggi, più la crescita, deve fare quello che chiedono i soci.",[("il dividendo, diviso il prezzo",r"@E|n4@\div@ris|n2@=@d|p2@",""),("con la crescita",r"@d|p@+@g|p@=@r|p@","")]),trucco="Appena pagato vuol dire: fallo crescere di un anno.",
   ind="Il dividendo da {D|e2} arriva a chi compra oggi?",tol="0.05",forma=[("con le lettere",r"\A{P_0}=\dfrac{\B{D_0}\,(1+\D{g})}{\C{r}-\D{g}}")],legenda=lettere("P_0","D_0","r","g"),altra="fila(D*(1+g/100),r,g)",da=3,esame="modello di Gordon con il dividendo corrente"),
  parte('giostre-dopo',"Il prezzo tra qualche anno","Quale sarà il prezzo tra {n} anni, subito dopo il dividendo di quell'anno?",dict(ris="M"),
   [("Anche il prezzo cresce come il dividendo","Tra {n} anni la fila dei dividendi è la stessa, ma ogni pezzo è più alto. Tutto è cresciuto {n} volte {g|del}.",[("{n} aumenti",r"@1+g/100|x@^{@n|n0@}=@k|n6@",""),("il prezzo tra {n} anni",r"@P|n2@\times@k|n6@=@ris|n2@","€")])],
   [("arr(P*(1+r/100)^n,2)","Hai fatto crescere il prezzo {r|del} l'anno. Una parte di quel guadagno esce con i dividendi: il prezzo sale solo {g|del}."),("arr(P*(1+g/100)^(n+1),2)","Hai contato un aumento di troppo. Il prezzo di oggi guarda già il dividendo dell'anno prossimo: fino all'anno {n} gli aumenti sono {n}."),
    ("arr(P*(1+g/100)^(n-1),2)","Hai contato un aumento in meno. Da oggi a quel giorno passano {n} anni."),("arr(P*(1+n*g/100),2)","Hai sommato {n} volte {g|il}. Ogni aumento si calcola sul prezzo dell'anno prima: si moltiplica.")],
   prova=("Rifai il conto dal dividendo dell'anno {n+1}, il primo che riceve chi compra allora. Deve venire lo stesso prezzo.",[("il dividendo dell'anno {n+1}",r"@E|n4@\times@k|n6@=@H|n4@","€"),("il prezzo, un anno prima",r"@H|n4@\div@d|p@=@M|n2@","€")]),trucco="Crescita costante: prezzo, utile e dividendo salgono tutti allo stesso passo.",
   ind="Se il dividendo cresce sempre allo stesso modo, che cosa fa il prezzo?",tol="max(0.05,arr(0.5/d,2))",forma=[("con le lettere",r"\A{P_n}=\B{P_0}\,(1+\D{g})^{\C{n}}")],legenda=lettere(("P_n","il prezzo tra n anni, dopo il dividendo"),"P_0","n","g"),altra="(fila(D*(1+g/100),r,g)-fila(D*(1+g/100),r,g,n))*(1+r/100)**n",da=3,esame="prezzo atteso all'anno n"),
  parte('giostre-meno',"Un punto di crescita in meno","Se la crescita fosse di un punto più bassa, cioè {f|il}, di quanto scenderebbe il prezzo di oggi, in percentuale?",dict(ris="S"),
   [("Il prezzo con la crescita più bassa","Cambiano due cose. Il prossimo dividendo è un po' più piccolo, e sotto la divisione c'è un punto in più.",[("il dividendo tra un anno",r"@D|n2@\times@1+f/100|x@=@F|n4@","€"),("quello che chiedono, meno la crescita",r"@r|p@-@f|p@=@d+1|p@",""),("il prezzo",r"@F|n4@\div@d+1|p@=@N|n2@","€")]),
    ("Di quanto scende, sul prezzo di prima","La differenza si divide per il prezzo da cui sei partito.",[("la differenza",r"@P|n2@-@N|n2@=@P-N|n2@","€"),("in percentuale",r"@P-N|n2@\div@P|n2@=@ris|p2@","")])],
   [("arr(100*(1-d/(d+1)),2)","Hai cambiato solo la divisione. Con meno crescita è più basso anche il prossimo dividendo."),("arr((P/N-1)*100,2)","Hai diviso la differenza per il prezzo nuovo. Un calo si misura sul prezzo di partenza."),
    ("arr(100*N/P,2)","Questa è la parte di prezzo che resta. La domanda chiede quella che va via."),("arr(P-N,2)","Questi sono gli euro. La domanda chiede la percentuale."),("1","Il prezzo non scende di un punto. Il punto sta sotto la divisione, dove i numeri sono piccoli: per questo pesa tanto.")],
   prova=("Togli questa percentuale dal prezzo di partenza: devi trovare quello nuovo.",[("il prezzo nuovo",r"@P|n2@\times(100\%-@ris|p2@)=@N|n2@","€")]),trucco="Più è piccola la differenza tra quello che chiedono e la crescita, più un punto pesa.",
   ind="Rifai il prezzo da capo con la crescita nuova. Quali numeri cambiano?",u='%',fm='p2',tol="0.1",forma=[("il prezzo con la crescita nuova",r"\A{P'}=\dfrac{\B{D_0}\,(1+\D{g'})}{\C{r}-\D{g'}}"),("quanto scende",r"\dfrac{\E{P_0}-\A{P'}}{\E{P_0}}")],legenda=lettere(("P'","il prezzo con la crescita nuova"),"D_0","r",("g'","la crescita nuova, un punto più bassa"),"P_0"),altra="100*(1-fila(D*(1+(g-1)/100),r,g-1)/fila(D*(1+g/100),r,g))",da=6,esame="sensibilità del prezzo alla crescita")])
SERRATURE=tocca("La società di serrature","Una società di serrature, inventata, farà tra un anno {u|e2} di utile per azione. Ne dà ai soci {k|il} e reinveste il resto. Il patrimonio rende {R|il} l'anno, anche quello nuovo: è il ROE. I soci chiedono {r|il} l'anno. Va avanti così per sempre.",
 num=dict(u=(1,8,.1),k=[40,45,55,60,65,70],R=(10,20,1),r=(7,12,.5)),primo=dict(u=3.6,k=55,R=10,r=7.5),
 se=["R>=r+2","g>=2","g<=7","d>=2.5","P<=200","D*100==u*k","abs(R*k/100-r)>=0.5","w==arr(D/(d/100)-u/(r/100),2)","arr(D/P*100,2)==d","abs(v-w)>=0.5","abs(100*w/P-w)>=0.5"],
 base=dict(b="100-k",g="arr(R*b/100,2)",d="arr(r-g,2)",D="arr(u*k/100,2)",P="arr(D/(d/100),2)",v="arr(u/(r/100),2)",w="arr(P-v,2)",Q="arr(D*(1+g/100),4)"),parti=[
  parte('serrature-cresce',"La crescita","Di quanto cresce l'utile ogni anno, in percentuale?",dict(ris="g"),
   [("La parte di utile che resta","Quella che non va ai soci.",r"100\%-@k|p@=@b|p@",""),("Quanto rende","I soldi nuovi rendono come i vecchi, {R|il}.",r"@R|p@\times@b|p@=@ris|p2@","")],
   [("arr(R*k/100,2)","Hai usato la parte che va ai soci. A far crescere l'utile è quella che resta: {b|il}."),("arr(r*b/100,2)","Hai usato quello che chiedono i soci. Conta quello che il patrimonio rende davvero: {R|il}."),("R","Questo è il ROE intero. Vale per chi tiene tutto l'utile.")],
   prova=("Parti da 100 € di patrimonio: l'utile è {R|e0}. Se l'anno dopo il patrimonio è più alto {ris|del}, lo è anche l'utile.",[("resta dentro",r"@R|n2@\times@b|p@=@ris|n2@","€"),("l'anno dopo",r"100+@ris|n2@=@100+ris|n2@","€")]),trucco="Quanto rende, per quanto resta.",ind="Quale parte dell'utile non va ai soci?",u='%',fm='p2',tol="0.05",forma=[("con le lettere",r"\A{g}=\B{ROE}\cdot\C{b}")],legenda=lettere(("g","di quanto cresce l'utile ogni anno"),"ROE","b"),
   altra="100*((80+80*R/100*(1-k/100))/80-1)",da=4,esame="crescita sostenibile, sustainable growth rate"),
  parte('serrature-prezzo',"Il prezzo di oggi","Quanto vale oggi un'azione?",dict(ris="P"),
   [("Il dividendo tra un anno","Ai soci va {k|il} dell'utile atteso.",r"@u|n2@\times@k|p@=@D|n2@","€"),("Il prezzo","Sotto va quello che chiedono i soci, meno la crescita.",[("quello che chiedono, meno la crescita",r"@r|p@-@g|p2@=@d|p2@",""),("il prezzo di oggi",r"@D|n2@\div@d|p2@=@ris|n2@","€")])],
   [("arr(u/(d/100),2)","Hai messo sopra tutto l'utile. Ma ai soci ne arriva {k|il}: il resto serve per crescere."),("arr(Q/(d/100),2)","Hai fatto crescere il dividendo di un anno. Ma viene dall'utile dell'anno prossimo: è già quello giusto."),
    ("arr(D/(r/100),2)","Hai diviso per {r|il} intero. La crescita va tolta."),("v","Questo è il valore di una società che dà via tutto l'utile e non cresce mai. È quello che serve nella prossima domanda.")],
   prova=("Dividendo e crescita, insieme, devono fare quello che chiedono i soci.",[("il dividendo, diviso il prezzo",r"@D|n2@\div@ris|n2@=@d|p2@",""),("con la crescita",r"@d|p2@+@g|p2@=@r|p@","")]),trucco="Sopra quello che arriva ai soci, non tutto l'utile.",ind="Prima il dividendo, poi la formula.",tol="max(0.05,arr(0.5/d,2))",forma=[("con le lettere",r"\A{P_0}=\dfrac{(1-\E{b})\,\B{u_1}}{\C{r}-\D{ROE}\cdot\E{b}}")],legenda=lettere("P_0","u_1","r","ROE","b"),
   altra="fila(u*k/100,r,100*((80+80*R/100*(1-k/100))/80-1))",da=4,esame="modello di Gordon con crescita da ROE e parte tenuta"),
  parte('serrature-crescere',"Quanto vale la crescita","Quanti euro del prezzo di oggi dipendono dalla crescita?",dict(ris="w"),
   [("Il valore senza crescita","Se la società desse ai soci tutto l'utile, resterebbe ferma a {u|e2} per sempre.",r"@u|n2@\div@r|p@=@v|n2@","€"),("La differenza","Il prezzo che hai trovato, meno quello di chi sta fermo.",r"@P|n2@-@v|n2@=@ris|n2@","€")],
   [("arr(P-D/(r/100),2)","Hai usato il dividendo. Ma una società ferma può dare ai soci tutto l'utile: {u|e2}."),("v","Questo è il valore senza crescita. La domanda chiede quello che c'è in più."),("arr(100*w/P,2)","Questa è la parte in percentuale. La domanda la chiede in euro.")],
   prova=("Le due parti devono rifare il prezzo.",[("insieme",r"@v|n2@+@ris|n2@=@P|n2@","€")]),trucco="Se il ROE supera quello che chiedono i soci, questa differenza è positiva.",ind="Quanto varrebbe, con lo stesso utile ogni anno?",tol="max(0.05,arr(0.5/d,2))",forma=[("con le lettere",r"\D{PVGO}=\A{P_0}-\dfrac{\B{u_1}}{\C{r}}")],legenda=lettere("P_0","u_1","r","PVGO"),
   altra="fila(u*k/100,r,100*((80+80*R/100*(1-k/100))/80-1))-fila(u,r,0)",da=5,esame="valore attuale delle opportunità di crescita, PVGO")])
BATTERIE=tocca("La società di batterie","Una società di batterie, inventata, pagherà {D|e2} per azione tra un anno e {E|e2} tra due anni. Dal terzo anno il dividendo cresce {g|del} l'anno, per sempre. I soci chiedono {r|il} l'anno.",
 num=dict(D=(.4,2,.1),E=(.6,3,.1),g=(2,5,.5),r=(8,12,.5)),primo=dict(D=1.2,E=1.7,g=5,r=10),
 se=["E/D>=1.2","E/D<=1.9","r-g>=2.5","P>=8","P==arr(D/q+E/q^2*(1+(1+g/100)/(d/100)),2)","S==arr(100*(1+g/100)/(d/100)*E/q^2/(D/q+E/q^2*(1+(1+g/100)/(d/100))),2)","arr(F/V*100,2)==d","arr(Y1*q-E,2)==V","arr(100*(A+T)/P,2)==arr(100-S,2)"],
 base=dict(d="r-g",q="1+r/100",F="arr(E*(1+g/100),6)",V="arr(F/(d/100),2)",A="arr(D/q,4)",B="arr((E+V)/q^2,4)",P="arr(A+B,2)",W="arr(V/q^2,4)",S="arr(W/P*100,2)",Y1="arr(P*q-D,4)",T="arr(E/q^2,4)"),parti=[
  parte('batterie-dopo',"Il valore tra due anni","Quanto varrà un'azione tra due anni, subito dopo il secondo dividendo?",dict(ris="V"),
   [("Il terzo dividendo","È il primo della crescita regolare: quello prima, più alto {g|del}.",r"@E|n2@\times@1+g/100|x@=@F|n4@","€"),("Il valore, un anno prima","Sopra va il terzo dividendo, quindi il risultato è il valore tra due anni.",[SOTTO,("il valore tra due anni",r"@F|n4@\div@d|p@=@ris|n2@","€")])],
   [("arr(E/(d/100),2)","Hai messo sopra il secondo dividendo. Ma tra due anni è già stato pagato: chi compra allora parte dal terzo."),("arr(F*(1+g/100)/(d/100),2)","Hai fatto crescere il dividendo due volte. Dal secondo al terzo passa un anno solo."),("arr(F/(r/100),2)","Hai diviso per {r|il} intero. La crescita va tolta.")],
   prova=("Chi compra quel giorno guadagna il dividendo dopo, più la crescita. Insieme devono fare {r|il}.",[("il dividendo, diviso il prezzo",r"@F|n4@\div@ris|n2@=@d|p2@",""),("con la crescita",r"@d|p@+@g|p@=@r|p@","")]),trucco="Dopo il secondo dividendo, il primo che conta è il terzo.",ind="Quale dividendo riceve per primo chi compra tra due anni?",tol="max(0.03,arr(0.5/d,2))",forma=[("con le lettere",r"\A{P_2}=\dfrac{\B{D_2}\,(1+\D{g})}{\C{r}-\D{g}}")],legenda=lettere(("P_2","il prezzo tra due anni, dopo il secondo dividendo"),("D_2","il secondo dividendo"),"r",("g","la crescita dal terzo anno in poi")),
   altra="(fila(E,r,g,da=2)-E/(1+r/100)**2)*(1+r/100)**2",da=3,esame="valore terminale, terminal value"),
  parte('batterie-oggi',"Il prezzo di oggi","Quanto vale oggi un'azione?",dict(ris="P"),
   [("Tutto riportato a oggi","Il secondo dividendo e il valore di quel giorno hanno la stessa data: si sommano prima.",[("il primo dividendo",r"@D|n2@\div@q|x@=@A|n4@","€"),("il secondo, con tutto quello che viene dopo",r"(@E|n2@+@V|n2@)\div@q|x@^{2}=@B|n4@","€")]),("La somma","Sono visti da oggi tutti e due.",r"@A|n4@+@B|n4@=@ris|n2@","€")],
   [("arr(B,2)","Hai dimenticato il dividendo del primo anno."),("arr(A+E/q^2+V,2)","Hai aggiunto il valore di allora senza riportarlo a oggi. È lontano due anni: si divide due volte."),("arr(A+E/q^2+V/q^3,2)","Hai diviso tre volte il valore trovato con la formula. Ma quello è già il valore tra due anni: due divisioni."),
    ("arr(D/(d/100),2)","Hai usato la formula dal primo dividendo. Ma tra il primo e il secondo la crescita è diversa: la formula si usa solo da quando è regolare.")],
   prova=("Vivi i due anni: la cifra cresce {r|del}, e ogni volta incassi un dividendo. Alla fine resta il valore di allora.",[("dopo il primo anno",r"@ris|n2@\times@q|x@-@D|n2@=@Y1|n4@","€"),("dopo il secondo",r"@Y1|n4@\times@q|x@-@E|n2@=@V|n2@","€")]),trucco="Conta a mano finché la crescita cambia, poi una divisione sola.",ind="Che cosa incassi tra un anno? E tra due, se poi vendi?",tol="max(0.03,arr(0.5/d,2))",forma=[("con le lettere",r"\A{P_0}=\dfrac{\B{D_1}}{1+\C{r}}+\dfrac{\B{D_2}+\D{P_2}}{(1+\C{r})^{2}}")],legenda=lettere("P_0",(r"D_1,\ D_2","i primi due dividendi"),"r",("P_2","il prezzo tra due anni, dopo il secondo dividendo")),
   altra="D/(1+r/100)+fila(E,r,g,da=2)",da=1,esame="modello a due stadi, two-stage dividend discount model"),
  parte('batterie-parte',"Quanto arriva dopo","Quale parte del prezzo di oggi viene dai dividendi dopo il secondo, in percentuale?",dict(ris="S"),
   [("I dividendi dopo il secondo, visti da oggi","Tra due anni valgono {V|e2}. Si riportano a oggi con due divisioni.",r"@V|n2@\div@q|x@^{2}=@W|n4@","€"),("La parte sul prezzo","Dividi per il prezzo che hai appena trovato.",r"@W|n4@\div@P|n2@=@ris|p2@","")],
   [("arr(100*V/P,2)","Hai diviso il valore tra due anni per il prezzo di oggi. Sono due date diverse: prima si riporta tutto a oggi."),("arr(100-S,2)","Questa è la parte dei primi due dividendi. La domanda chiede il resto."),("arr(100*B/P,2)","Hai contato anche il secondo dividendo. La domanda parte da quello dopo.")],
   prova=("I primi due dividendi, visti da oggi, devono fare la parte che manca a 100.",[("il primo",r"@D|n2@\div@q|x@=@A|n4@","€"),("il secondo",r"@E|n2@\div@q|x@^{2}=@T|n4@","€"),("la loro parte sul prezzo",r"(@A|n4@+@T|n4@)\div@P|n2@=@100-S|p2@","")]),trucco="Quasi tutto il prezzo sta negli anni lontani. Per questo la crescita di lungo periodo pesa così tanto.",ind="Porta prima quel valore a oggi.",u='%',fm='p2',tol="0.1",forma=[("con le lettere",r"\dfrac{\B{P_2}}{(1+\C{r})^{2}}\div\A{P_0}")],legenda=lettere("P_0",("P_2","il prezzo tra due anni, dopo il secondo dividendo"),"r"),
   altra="100*fila(E*(1+g/100),r,g,da=3)/(D/(1+r/100)+fila(E,r,g,da=2))",da=2,esame="peso del valore terminale sul prezzo")])
appello("Quanto vale un'azione","È fatto come un compito vero: tre aziende da valutare e due domande di teoria. Tieni vicino carta e penna. Scrivi i risultati con due cifre dopo la virgola. Nei passaggi, invece, tieni tutte quelle della calcolatrice.",[GIOSTRE,SERRATURE,BATTERIE],[
 chiede("Dimostri che il prezzo di un'azione è la somma dei dividendi futuri, portati a oggi. Quale condizione serve?",[
   ("Chi tiene l'azione un anno incassa il dividendo e il prezzo di vendita: P₀ = (D₁ + P₁) ÷ (1 + r)",18),
   ("Chi compra tra un anno chiede lo stesso r e fa lo stesso conto: P₁ = (D₂ + P₂) ÷ (1 + r). Quindi si può sostituire",18),
   ("Arrivati all'anno n ci sono n dividendi scontati, più il prezzo dell'anno n diviso (1 + r)ⁿ",27),
   ("La condizione: quell'ultimo pezzo va a zero quando n cresce. Succede, per esempio, se il prezzo cresce a un tasso fisso più basso di r",27),
   ("Il prezzo non dipende da quanto tempo ogni socio tiene l'azione",30),
   ("Se la condizione salta resta una bolla: una parte di prezzo che cresce di r l'anno, e che nessun dividendo sostiene",30)],
  "Parto da chi compra oggi e vende tra un anno. Incassa D₁ e P₁, e chiede r. Quindi P₀ = (D₁ + P₁) ÷ (1 + r).\nMa P₁ è il prezzo che paga chi compra tra un anno. Suppongo che tutti chiedano lo stesso r, ogni anno: allora P₁ = (D₂ + P₂) ÷ (1 + r). Lo metto al posto di P₁. Poi faccio lo stesso con P₂, e così via.\nArrivato all'anno n ho la somma dei primi n dividendi scontati, più Pₙ ÷ (1 + r)ⁿ.\nFaccio crescere n. Suppongo che l'ultimo pezzo vada a zero. Succede, per esempio, se il prezzo cresce a un tasso fisso più basso di r. Allora l'ultimo pezzo sparisce, e resta solo la somma di tutti i dividendi scontati. È questa la condizione.\nIl risultato non dipende da quanto tengo l'azione. Anche chi la tiene un anno solo conta tutti i dividendi dopo: stanno dentro il prezzo a cui la rivende.",
  incalza=("Nella dimostrazione ha usato la crescita costante?","No. Vale per qualsiasi fila di dividendi: fermi, che saltano un anno, che calano. La crescita costante serve solo dopo, per passare dalla somma alla formula di Gordon."),
  traccia="parti da chi compra oggi e rivende tra un anno.",da=1),
 chiede("Un'azienda decide di trattenere più utili per crescere di più. Il prezzo della sua azione sale sempre? Spieghi perché.",[
   ("La crescita viene dagli utili che restano in azienda: g = ROE × b, dove b è la parte tenuta",18),
   ("Trattenere di più alza la crescita, ma abbassa il prossimo dividendo",18),
   ("Il prezzo sale solo se i soldi trattenuti rendono più di r, scende se rendono meno",18),
   ("Se rendono proprio r il prezzo non cambia: è sempre l'utile dell'anno prossimo diviso r",27),
   ("Il valore attuale delle opportunità di crescita (PVGO), cioè P₀ − u₁ ÷ r, può essere anche negativo",27),
   ("Conta il rendimento dei progetti nuovi, non quello medio del passato",30),
   ("Chi non ha progetti che rendono più di r fa meglio a dare gli utili ai soci",30)],
  "No, non sempre. La crescita è il ROE per la parte di utile tenuta. Se l'azienda trattiene di più, la crescita sale ma il prossimo dividendo scende. Sono due effetti contrari.\nChi vince dipende da un confronto: quanto rendono i soldi trattenuti e quanto chiedono i soci, r.\nFaccio un esempio. L'utile atteso è 3 € per azione e i soci chiedono il 10%. Se l'azienda distribuisce tutto, l'azione vale 30 €. Adesso trattiene il 40% dell'utile, e il dividendo scende a 1,80 €. Se quei soldi rendono il 15%, la crescita è il 6%: 1,80 diviso 4% fa 45 €. Se rendono il 5%, la crescita è il 2%: 1,80 diviso 8% fa 22,50 €. Se rendono il 10%, la crescita è il 4%: 1,80 diviso 6% fa ancora 30 €.\nQuindi crescere crea valore solo quando i progetti nuovi rendono più di quello che chiedono i soci. Se rendono meno, l'azienda diventa più grande e l'azione vale meno.",
  incalza=("E se l'azienda cresce vendendo azioni nuove, invece di trattenere utili?","Il confronto è lo stesso, se le azioni nuove si vendono al prezzo giusto. I soldi nuovi creano valore solo se rendono più di r. Cambia da dove arrivano, non quanto devono rendere."),
  traccia="parti da dove viene la crescita, poi confronta ROE e r.",da=4)],minuti=40)
