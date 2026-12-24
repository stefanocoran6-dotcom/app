"""Ba1, capitolo 1, «I soldi nel tempo». La torre dell'orologio. Più il capitolo 2 di De2, «La formula più famosa». La balera.
Le sette lezioni di prova restano com'erano: qui si aggiungono scena, colori nelle formule, domanda corta, domanda difficile e uscita."""
from scrivi import *
import json,os
P={(l['corso'],l['cap'],l['i']):l for l in json.load(open(os.path.join(os.path.dirname(__file__),'..','prime7.json')))}
DOPO={('Ba1',1,1):"La banconota è la stessa. I caffè sono la metà.",
('Ba1',1,2):"Con due sconti che si sommano pagheresti 70 €. Dove sono finiti gli altri 2?",
('Ba1',1,3):"Con 50 € l'anno ti fermeresti a 2.500 €. Da dove arriva il resto?",
('Ba1',1,4):"B cresce di più, ma i prezzi corrono più di lui.",
('De2',2,1):"Oggi non ci guadagni niente, eppure vale. Il conto usa un modello con regole semplici: le trovi in fondo.",
('De2',2,2):"Gli altri 35 li guadagna solo chi la bici ce l'ha già.",
('De2',2,3):"La formula dice 10,45. Ci sei quasi."}
def piu(c,k,i,scena,adesso,piana,tosta,vero,righe=None,esito=None,rally=None,conto=None,mani=None):
    l=P[c,k,i]; pp={p['k']:p for p in l['passi']}
    if (c,k,i) in DOPO: pp['stima']['dopo']=T(DOPO[c,k,i])
    if mani: pp['mani'].clear(); pp['mani'].update({a:(giu(b) if a not in('k','att') else b) for a,b in mani.items()})
    if righe:
        for r,t in zip(pp['formula']['righe'],righe): r[1]=t
    if esito: pp['stima']['esito']=esito
    if rally: pp['disegno']['rally']=rally
    if conto: pp['formula']['conto']=conto
    LEZ.append({**l,'scena':giu(scena),'adesso':T(adesso),'piana':giu(piana),'tosta':giu(tosta),'vero':T(vero)})
ck(20/2.5,8); ck(10000*1.02**10,12189.94)
piu('Ba1',1,1,[['cassetto','100 €'],['tazza','oggi 1 €'],['freccia'],['tazza','poi 2 €',1]],
  "I soldi fermi restano uguali. Quello che comprano, no.",
  d3("Un gelato costa 2 €. Tieni 20 € in tasca per un anno. Adesso il gelato costa 2,50 €. Quanti ne compri?",
    [("8",1),("10","I soldi sono gli stessi, ma ogni gelato ne vuole di più."),("9","Dividi 20 per 2,50.")],
    "20 diviso 2,50 fa 8. Un anno fa erano 10. In tasca non è cambiato niente, fuori sì."),
  d3("Metti via 10.000 € in contanti. I prezzi salgono del 2% l'anno, per dieci anni. Quanto ti servirebbe, alla fine, per comprare le stesse cose?",
    [("12.190 €",1),("12.000 €","Hai sommato dieci volte il 2%. Ma ogni rincaro parte dal prezzo dell'anno prima."),("10.200 €","Questo è quello che serve dopo un anno solo.")],
    "10.000 moltiplicato dieci volte per 1,02 fa 12.189,94 €. Ne hai ancora 10.000: mancano 2.190 € di spesa.","Il secondo rincaro si calcola su un prezzo già salito."),
  "Cerca uno scontrino vecchio, o la foto di un menù di qualche anno fa. Di quanto è salito il prezzo?",
  [r"\B{100} \div \C{2} = \A{50}",r"\text{soldi} \div \text{prezzo}",r"\A{Q} = \B{M} \div \C{p}"],"Ne compri","Guarda che fine fanno i tuoi caffè.","Ne compri")
ck(1.3*.7,.91)
piu('Ba1',1,2,[['scarpe','100 €'],['banchetto','poi −10%',1]],
  "Il secondo sconto lavora solo su quello che resta.",
  d3("Una maglia costa 50 €. C'è lo sconto del 20%, e alla cassa la metà di quello che resta. Quanto paghi?",
    [("20 €",1),("15 €","Hai tolto il 70% in un colpo solo. La metà si calcola sui 40 € rimasti."),("25 €","Hai saltato il primo sconto.")],
    "Prima scendi a 40 €, poi ne paghi la metà. Lo sconto vero è del 60%, non del 70%."),
  d3("La sera prima dei saldi un negozio alza i prezzi del 30%. Il giorno dopo mette lo sconto del 30%. Rispetto a due giorni fa, quanto paghi?",
    [("Il 9% in meno",1),("Uguale","Il 30% in meno si calcola su un prezzo più alto, quindi toglie più di quanto era stato aggiunto."),("Il 30% in meno","Lo sconto parte dal prezzo gonfiato, non da quello di due giorni fa.")],
    "1,30 × 0,70 fa 0,91. Sul cartello c'è scritto 30%, il risparmio vero è 9%.","Parti da 100 € e fai i due passi uno alla volta."),
  "Al prossimo «sconto extra alla cassa» fai il conto a mente: prima il primo, poi il secondo su quello che resta.",
  [r"\B{100} \times 0{,}80 \times 0{,}90 = \A{72}",r"1-\C{0{,}20}=0{,}80",r"\A{F} = \B{P} \times (1-\C{a}) \times (1-\D{b})"],"Paghi","Due euro di sconto sono spariti. Vediamo dove.","Paghi",
  fai('indagine',"È arrivato il volantino. Due offerte danno meno di quello che promettono.","Quali due ti fregano?",
    "Due trucchi, un'idea sola: la percentuale si calcola su qualcosa, e quel qualcosa è cambiato mentre guardavi il cartello.",
    indizi=dict(titolo="Offerte della settimana",righe=[
      ["Scarpe da 100 €: −20%, poi −10% alla cassa. «Risparmi il 30%!»","72 €",1,"Risparmi 28 € su 100. Il 30% sarebbe 70 €."],
      ["Pasta: prendi 3, paghi 2","2 €",0,"Ne paghi due su tre: è davvero un terzo in meno."],
      ["Caffè: nuova confezione da 400 g, stesso prezzo di quella da 500","6 €",1,"Al chilo passa da 12 a 15 €. È rincarato del 25%, e sul cartello non c'è scritto."],
      ["Olio da 10 €: il secondo a metà prezzo","15 €",0,"Due bottiglie da 20 € a 15: il 25% in meno, come sembra."]])))
ck(1000*1.05**35,5516.02); ck(2000*1.05**20,5306.6)
piu('Ba1',1,3,[['pilina','oggi'],['freccia'],['pila','tra 30 anni',1]],
  "Dal secondo anno gli interessi lavorano anche loro.",
  d3("Metti 100 € al 10% l'anno e non tocchi niente. Quanto hai dopo due anni?",
    [("121 €",1),("120 €","Hai contato 10 € l'anno. Ma il secondo anno lavorano anche i primi 10."),("110 €","Questo è dopo un anno solo.")],
    "Dopo un anno 110 €. Il secondo anno il 10% si calcola su 110, e fa 11."),
  d3("Anna mette 1.000 € al 5% a 25 anni e si ferma lì. Bruno ne mette 2.000 allo stesso tasso, ma a 40 anni. A 60 anni chi ha di più?",
    [("Anna",1),("Bruno, ha messo il doppio","Al 5% i soldi raddoppiano in poco più di 14 anni. Anna ne ha 15 di vantaggio."),("Hanno la stessa cifra","Ci vanno vicino. Conta gli anni che ha Anna in più, e quanti ne servono per raddoppiare.")],
    "Anna arriva a 5.516 €, Bruno a 5.307 €. Quindici anni in più valgono più del doppio dei soldi.","Quanti anni servono, al 5%, per raddoppiare?"),
  "Guarda quanto rende il tuo conto. Dividi 72 per quel numero: sono gli anni che servono per raddoppiare.",
  [r"\A{1.000} \times \B{1{,}05} \times \B{1{,}05} \times \B{1{,}05}",r"\A{1.000} \times \B{1{,}05}^{\C{3}}",r"\A{C} \times (1+\B{i})^{\C{n}}"],"Ne trovi","E adesso guarda chi lavora.","Dopo 30 anni sono")
ck(1.02/1.06-1,-.0377,.0001)
piu('Ba1',1,4,[['bancomat','A rende il 2%'],['carrello','chi lo riempie?',1],['bancomat','B rende il 5%']],
  "Non conta quanto rende il conto. Conta se batte i prezzi.",
  d3("Il conto rende il 3% e i prezzi salgono dell'1%. A fine anno con i tuoi soldi compri di più o di meno?",
    [("Di più",1),("Di meno","Succede quando i prezzi corrono più del conto."),("Uguale","Sarebbe uguale se i due numeri fossero gli stessi.")],
    "Il conto batte i prezzi di circa due punti. Quei due punti sono tuoi."),
  d3("Hai un debito al 2% fisso. I prezzi e il tuo stipendio salgono del 6% l'anno. Che cosa succede al peso del debito?",
    [("Si alleggerisce, anno dopo anno",1),("Cresce, perché sale tutto","Il tasso è fisso: la rata resta quella, mentre lo stipendio sale."),("Resta uguale, il tasso è fisso","La rata resta uguale, ma lo stipendio sale. Quindi pesa sempre meno.")],
    "Il tasso reale è circa −3,8%. Chi ha prestato i soldi ne riceve indietro di più leggeri.","Confronta la rata con lo stipendio, un anno dopo."),
  "Cerca due numeri di oggi: quanto rende il tuo conto e l'ultima inflazione dell'Istat. Chi vince?",
  [r"\B{1{,}05} \div \C{1{,}06} = 0{,}99",r"0{,}99 - 1 = \A{-1\%}",r"1+\A{r} = (1+\B{n}) \div (1+\C{\pi})"],None,"Riempiamo i carrelli e lo scopriamo.")
ck(bs(100,100,.01,.2,1),8.43)
piu('De2',2,1,[['bici','oggi 100 €'],['biglietto','quanto vale?',1]],
  "Un diritto che oggi non rende niente può valere 10 €.",
  d3("Hai pagato 10 € per poter comprare la bici a 100 €. Tra un anno la bici costa 130 €. Quanto ci guadagni in tutto?",
    [("20 €",1),("30 €","Trenta è quello che risparmi sulla bici. Togli i 10 € pagati all'inizio."),("Niente","Sarebbe zero se la bici costasse 110 €.")],
    "Paghi 100 una cosa che ne vale 130, quindi 30 €. Meno i 10 già spesi fa 20."),
  d3("Due diritti uguali in tutto, tranne il tasso: 5% per il primo, 1% per il secondo. Quale vale di più?",
    [("Quello con il tasso al 5%",1),("Quello con il tasso all'1%","Con un tasso alto i 100 € da pagare tra un anno pesano meno oggi. Per chi compra è un vantaggio."),("Valgono uguale","Con la bici il tasso non c'entra. C'entra con i 100 € che pagherai solo tra un anno.")],
    "10,45 € contro 8,43. Paghi dopo: più il tasso è alto, meno costa mettere da parte oggi quei 100 €.","Quando li paghi, quei 100 €?"),
  "Cerca il prezzo di un'opzione su un titolo che conosci. Quanto costa in più aspettare altri tre mesi?",
  [r"63{,}68-53{,}23=10{,}45",r"\A{100}\times0{,}6368\;-\;\C{95{,}12}\times0{,}5596",r"\A{S}\,N(d_1)-\C{Ke^{-rT}}N(d_2)"],"Vale circa","Eppure la bici oggi costa proprio 100 €.","Il modello dice")
piu('De2',2,2,[['biglietto','10,45 €'],['bici','+1 €',1]],
  "Un diritto si muove come un pezzo di bici.",
  d3("Un diritto ha delta 0,40. Il titolo sale di 1 €. Di quanto sale il diritto, più o meno?",
    [("Di 40 centesimi",1),("Di 1 €","Un euro intero lo guadagna solo chi ha il titolo."),("Di 60 centesimi","Quelli sono i centesimi che non prendi.")],
    "Delta dice quanta parte del movimento passa al diritto. Qui 0,40 di un euro."),
  d3("Hai venduto dieci call, ognuna su un'azione e con delta 0,60. Quante azioni compri per non sentire i piccoli movimenti?",
    [("6",1),("10","Dieci coprirebbero un euro per azione, ma le call ne sentono solo 60 centesimi."),("4","Quattro è quello che resterebbe scoperto comprandone sei.")],
    "Dieci per 0,60 fa 6. Se il titolo sale di 1 € perdi 6 € sulle call e ne guadagni 6 sulle azioni.","Di quanto si muovono, tutte insieme, le dieci call?"),
  "Nella pagina di un'opzione vera cerca la voce «delta». Se è vicina a 1, si muove quasi come il titolo.",None,"Sale di",mani=
  fai('disegna',"La bici oggi costa 100 € e il diritto vale 10,45 €. Trascina i punti gialli: quanto vale il diritto se la bici cambia prezzo?","Disegna la curva prima di vederla",
    "Non è una retta. Da 100 a 120 € guadagni 15,72 €, da 100 a 80 ne perdi 8,59. In salita corre, in discesa frena.",
    disegna=dict(x=["80 €","90 €","100 €","110 €","120 €"],veri=[1.86,5.09,10.45,17.66,26.17],noti=0,min=0,max=30,step=.5,u='n1',vicino=2.5)))
ck(bs(80,100,.05,.2,1),1.86);ck(bs(90,100,.05,.2,1),5.09);ck(bs(110,100,.05,.2,1),17.66);ck(bs(120,100,.05,.2,1),26.17);ck(26.17-10.45,15.72);ck(10.45-1.86,8.59)
piu('De2',2,3,[['dadi','su o giù'],['bici','100 €',1]],
  "Tanti piccoli bivi, messi in fila, fanno la formula.",
  d3("Una bici da 100 € può andare a 110 o a 90. Il diritto di comprarla a 100 varrà 10 € o niente. Quanta bici serve per copiarlo?",
    [("Mezza",1),("Una intera","Una bici intera si muove di 20 €, il diritto di 10."),("Un decimo","Un decimo di bici si muove di 2 € soltanto.")],
    "Tra il caso buono e quello cattivo il diritto cambia di 10 €, la bici di 20. Mezza bici cambia di 10, come lui."),
  d3("Due persone guardano la stessa bici. Per la prima salirà quasi di sicuro, per la seconda è testa o croce. Con il bivio, che prezzo trovano per il diritto?",
    [("Lo stesso",1),("Più alto la prima","La copia usa i due prezzi possibili e il tasso. Quanto è probabile salire non entra nel conto."),("Più alto la seconda","L'incertezza sulle probabilità non entra nel conto. Contano i due prezzi possibili.")],
    "La copia costa uguale per tutte e due. Chi è sicura che salga compra più bici, non paga di più il diritto.","Quali numeri hai usato per costruire la copia?"),
  "Prendi un foglio e disegna tre bivi per un prezzo che conosci. In quanti punti puoi finire?",None,"Vale")

# ---- l'ingresso del capitolo e le consegne degli esercizi
consegna('Ba1-1-1',"Trascina gli anni finché restano meno di 50 caffè","Hai sempre 100 €. Ogni anno il caffè costa il 3% in più.","meno di 50 caffè")
consegna('Ba1-1-2',"Tocca le 2 offerte che ti fregano","È arrivato il volantino del supermercato. Due offerte danno meno di quello che promettono.")
consegna('Ba1-1-3',"Trascina gli anni finché il giallo supera l'azzurro","Metti 1.000 € e li lasci lì. Verde: i tuoi soldi. Azzurro: i loro interessi. Giallo: gli interessi sugli interessi.","giallo più grande dell'azzurro")
consegna('Ba1-1-4',"Per ogni conto tocca: con quei soldi compri di più o di meno?","Se il conto rende più di quanto salgono i prezzi, compri di più. Se rende meno, compri di meno.")
secchi_di('Ba1-1-4',["Compri di più", "Compri di meno"],{"4% e 1%": "Conto +4%, prezzi +1%", "2% e 5%": "Conto +2%, prezzi +5%", "0% e 2%": "Conto 0%, prezzi +2%", "6% e 3%": "Conto +6%, prezzi +3%", "7% e 9%": "Conto +7%, prezzi +9%", "1% e 0%": "Conto +1%, prezzi fermi"})
