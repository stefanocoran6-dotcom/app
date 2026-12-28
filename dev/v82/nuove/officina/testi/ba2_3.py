"""Ba2, capitolo 3, «Investire passo passo». Il rifugio: si sale a tappe.
Che cosa invecchia: nella 3 l'aumento dei prezzi di novembre 2026 (ISTAT, ogni mese), nella 4 le aliquote sui guadagni (ogni gennaio).
Nella 1 i guadagni non rendono a loro volta: 1.000 € investiti rendono 5 € al mese, così ogni numero si rifà a mano (12.390 €). Con l'interesse composto vengono 12.387 €: è in «A fondo»."""
from scrivi import *
STUDIO=("Vanguard, «Cost averaging: invest now or temporarily hold your cash?», febbraio 2023 (in inglese; è una società che gestisce fondi)","https://corporate.vanguard.com/content/dam/corp/research/pdf/cost_averaging_invest_now_or_temporarily_hold_your_cash.pdf")
PREZZI=("ISTAT, «Prezzi al consumo», novembre 2026","https://www.istat.it/comunicato-stampa/prezzi-al-consumo-novembre-2026/")
VENTISEI=("Agenzia delle Entrate, circolare 19/E del 27 giugno 2014: le aliquote del 26% e del 12,5%","https://agenziaentrate.gov.it/portale/documents/20143/298850/Circolare+n19E+del+27+giugno+2014_Cir19e+del+27+06+14.pdf/429c76f6-6236-4071-79ae-65af4aadd134")
TITOLI=("Ministero dell'Economia, domande e risposte sui BTP Valore, 6 ottobre 2026","https://www.dt.mef.gov.it/it/debito_pubblico/emissioni_retail/btp_valore/btp_valore_faq/")
ART68=("Testo unico delle imposte sui redditi, articolo 68, con commento","https://leggeinchiaro.it/articolo-68-del-tuir/")
i6=1.06**(1/12)-1; D6=sum(1000*(1+i6)**k for k in range(1,13)); ck(D6,12386.53); ck(12000*1.06-D6,333.47)
R1=sum(5*k for k in range(1,13)); ck(R1,390); ck(12*12*5,720); ck(sum(5*k for k in range(1,12)),330)
# il gioco: mesi di lavoro per quello che rendono 1.000 € in un mese
for g,s,r in((15,2160,1170),(-20,-2880,-1560),(8,1152,624),(10,1440,780)): ck(144*g,s); ck(78*g,r)
ck(20*(sum(range(7,13))-sum(range(1,7))),720); ck(2160-2880+1152+0+1440,1872); ck(1170-1560+624+720+780,1734)
L('Ba2',3,1,
 stima("Hai 12.000 € da investire. Mettiamo che ogni 1.000 € investiti rendano 5 € al mese. Sul conto invece non rendono niente. Se li metti tutti subito, dopo un anno ne trovi 12.720.","Se invece ne metti 1.000 all'inizio di ogni mese, quanto trovi dopo un anno?",12000,12800,10,12390,60,"€",
  "12.390 €, cioè 330 in meno. L'ultimo versamento ha reso per un mese solo. Prima era fermo sul conto.",esito="Ne trovi"),
 guarda(fig('colonne',n=["1","12"],s=[["","m","5*(13-t)"],["","c","5*(t-1)"]],max=74,linea=[60,"60 € in un anno intero"],xl=[["1","gennaio"],["12","dicembre"]],leg=[['m','rende'],['c','non rende: aspetta']]),None,None),
 fai('simula',"Cinque anni, ogni volta con 12.000 € nuovi.","Gioca i cinque anni","-",
  simula=dict(stato=dict(t=0,s=0,r=0),mostra=[["Tu","t","+e0"],["Sempre subito","s","+e0"],["Sempre a rate","r","+e0"]],fig=dict(v="t",u="+e0",min=-2400,max=4400),cade=["0>1",""],ok="1>0",no="",turni=[
   dict(t="Primo anno",b="1",x="12.000 €. Tutti subito o mille al mese?",opz=[["Tutti subito",dict(t="t+2160",s="s+2160",r="r+1170"),"In salita: 15 € al mese ogni 1.000. Tutti subito +2.160 €, a rate +1.170 €."],["Mille al mese",dict(t="t+1170",s="s+2160",r="r+1170"),"In salita: 15 € al mese ogni 1.000. A rate +1.170 €, tutti subito +2.160 €."]]),
   dict(t="Secondo anno",b="2",x="Altri 12.000 €. Il primo è andato bene.",opz=[["Tutti subito",dict(t="t-2880",s="s-2880",r="r-1560"),"In discesa: −20 € al mese ogni 1.000. Tutti subito −2.880 €, a rate −1.560 €."],["Mille al mese",dict(t="t-1560",s="s-2880",r="r-1560"),"In discesa: −20 € al mese ogni 1.000. A rate −1.560 €, tutti subito −2.880 €."]]),
   dict(t="Terzo anno",b="3",x="Dopo un anno così, che cosa fai?",opz=[["Tutti subito",dict(t="t+1152",s="s+1152",r="r+624"),"Salita lenta: 8 € al mese ogni 1.000. Tutti subito +1.152 €, a rate +624 €."],["Mille al mese",dict(t="t+624",s="s+1152",r="r+624"),"Salita lenta: 8 € al mese ogni 1.000. A rate +624 €, tutti subito +1.152 €."]]),
   dict(t="Quarto anno",b="4",x="I giornali dicono che arriva una crisi.",opz=[["Tutti subito",dict(t="t",s="s",r="r+720"),"Sei mesi giù, poi sei su. Tutti subito 0 €, a rate +720 €."],["Mille al mese",dict(t="t+720",s="s",r="r+720"),"Sei mesi giù, poi sei su. A rate +720 €, tutti subito 0 €."]]),
   dict(t="Quinto anno",b="5",x="È l'ultimo. Hai altri 12.000 €.",opz=[["Tutti subito",dict(t="t+1440",s="s+1440",r="r+780"),"In salita: 10 € al mese ogni 1.000. Tutti subito +1.440 €, a rate +780 €."],["Mille al mese",dict(t="t+780",s="s+1440",r="r+780"),"In salita: 10 € al mese ogni 1.000. A rate +780 €, tutti subito +1.440 €."]])])),
 domanda("Erediti 60.000 € e li vuoi investire. Di solito, in passato, investire subito ha reso di più. Ma sai che, con un calo del 30% il mese dopo, venderesti tutto. Che cosa ha senso fare?",
  [("Dividerli in poche date, fissate adesso",1),("Aspettare il momento giusto","-"),("Metterli tutti subito, di solito conviene","-")],
  "-","-"),
 nome("Costo dell'attesa","-",
  [("dai due risultati",r"\A{330}=12.720-12.390"),("dai mesi di attesa",r"\A{330}=\B{66}\times\C{5}"),("con le lettere",r"\A{a}=\B{m}\cdot\C{g}")],
  [("a","il costo dell'attesa"),("m","i mesi di attesa di tutti i versamenti, sommati"),("g","quanto rende un versamento in un mese")],conto="Ne trovi",
  esame=[("piano di accumulo del capitale (PAC): versare un po' alla volta","dollar-cost averaging"),("piano di investimento del capitale (PIC): versare tutto subito","lump-sum investing"),("costo della liquidità: quello che perdono i soldi fermi","cash drag")]),
 piana=d3("Ogni 1.000 € investiti rendono 10 € al mese. Anna ne investe 2.000 oggi. Luca ne investe 1.000 oggi. Altri 1.000 li tiene fermi sul conto, e li investe tra sei mesi. Dopo un anno, quanto ha guadagnato in più Anna?",[("60 €",1),("120 €","-"),("Niente, hanno investito la stessa cifra","-")],"-"),
 tosta=d3("Metti via 300 € al mese dal tuo stipendio, e li investi il giorno in cui arrivano. È un piano a rate. Paghi anche tu il costo dell'attesa?",[("No, li investo appena li ho",1),("Sì, dodici versamenti costano sempre","-"),("Sì, ma l'ultimo mese lo recupero","-")],"-","-"),
 fondo=[perche("Quanto costa entrare a rate?",["tutti i mesi rendono uguale: il tasso di un mese è i","n versamenti uguali, uno all'inizio di ogni mese","il regime è **composto**: anche i guadagni rendono"],
   [(r"V_1=C\,(1+i)^n","tutto subito: la cifra C rende per n mesi"),(r"V_2=\dfrac{C}{n}\sum_{k=1}^{n}(1+i)^{k}","a rate: il simbolo grande vuol dire «somma». Ogni pezzo rende per i mesi che gli restano, da n a 1"),(r"S=\dfrac{(1+i)^n-1}{i}\,(1+i)","S è la somma di prima, scritta senza tutti i pezzi. Ognuno è il precedente per (1+i), e per queste somme c'è una formula sola. Quindi V₂ è C diviso n, per S"),(r"V_2\approx C\Big(1+i\,\dfrac{n+1}{2}\Big)","se i è piccolo, (1+i) alla k è quasi 1 + k per i. E i mesi, in media, sono (n+1) diviso 2"),(r"V_1-V_2\approx C\,i\,\dfrac{n-1}{2}","la differenza. Il guadagno di tutto subito è circa C per i per n: con n = 12 ne perdi quasi metà")],
   "12.000 € al 6% l'anno, con i guadagni che rendono anche loro. Il tasso di un mese è quello che, ripetuto 12 volte, dà il 6%. Nella formula, (1+i) alla 12 meno 1 fa proprio 0,06.\n#il tasso di un mese|1,06^(1 ÷ 12) − 1|0,486755%\n#tutti subito|12.000 × 1,06|12.720 €\n#1 € al mese, con la terza formula|0,06 ÷ 0,00486755 × 1,00486755|12,3865 €\n#1.000 € al mese|12,3865 × 1.000|12.387 €\n#la differenza|12.720 − 12.387|333 €\n#con la formula veloce|12.000 × 0,486755% × 11 ÷ 2|321 €\nNella lezione erano 330 €, perché lì i guadagni non rendevano a loro volta.",
   "Se i è zero non perdi niente ad aspettare. Se i prezzi scendono i è negativo, e allora vincono le rate."),
  quandono("Quando dividere l'ingresso è ragionevole","La domanda è che cosa faresti tu, dopo un crollo.",
   [("È una cifra enorme rispetto al resto","dividerla ha senso, se ti aiuta a non vendere"),("Venderesti al primo −20%","investi in modo meno rischioso, oppure tieni più soldi sul conto"),("Hai trent'anni davanti e reggi i cali","in passato, di solito, subito ha reso di più"),("Rimandi da due anni perché «è alto»","non hai un piano: scrivi una data")],
   "Dopo l'ultima rata rischi come chi è entrato subito. Le rate ti riparano nei primi mesi, non per sempre."),
  spiega(("Che cos'è il costo dell'attesa?",["quello che i soldi non guadagnano mentre stanno fermi","con dodici rate, quasi metà del guadagno di un anno"]),
   ("Perché di solito ha vinto investire subito?",["in passato i prezzi sono saliti più spesso di quanto sono scesi","tutti i soldi rendono dal primo giorno"]),
   ("Quando vincono le rate?",["quando i prezzi scendono dopo il primo versamento","quando ti evitano di vendere per paura"]),
   ("24.000 € rendono il 5% l'anno. Tutti subito, quanto hai dopo un anno? E in dodici rate, più o meno?",r"24.000\times1{,}05\quad\text{e}\quad24.000\times(1+0{,}05\times\tfrac{6{,}5}{12})","25.200 € e circa 24.650","La prima rata rende per 12 mesi, l'ultima per uno.\n#in media, i mesi|(12 + 1) ÷ 2|6,5\n#il guadagno di un anno|24.000 × 5%|1.200 €\n#tutti subito|24.000 + 1.200|25.200 €\n#a rate, il guadagno|1.200 × 6,5 ÷ 12|650 €\n#a rate, in tutto|24.000 + 650|24.650 €"))],
 adesso="Se i prezzi salgono, aspettare costa. Le rate servono se un crollo mi farebbe vendere.",scena=[['sacco','12.000 € subito'],['mesi','o mille al mese?',1]],serve="Ba1.1.3",
 fonti=[STUDIO],
 vero="Hai soldi fermi «in attesa del momento giusto»? Scrivi da quanti mesi aspettano, e che cosa dovrebbe succedere per muoverli. Se non lo sai dire, non è un piano.")

Q=100/10+100/5+100/10; ck(Q,40); ck(300/Q,7.5); ck((10+5+10)/3,8.33); ck(600/(200/20+200/25+200/40),26.09); ck((20+25+40)/3,28.33); q5=sum(100/x for x in(10,8,6,4,2)); ck(q5,114.17); ck(500/q5,4.38); ck(q5*2,228.33); ck(2*30*20/50,24); ck((30+20)/2-24,1); ck((30-20)**2/(2*50),1)
ck((10*12+10*6+10*12)/30,10); ck(360/(120/12+120/6+120/12),9); ck(180/(90/9+90/18),12); ck((9+18)/2,13.5)
L('Ba2',3,2,
 scommetti("Un fondo è un insieme di investimenti diviso in parti uguali, le quote. Ogni mese ne compri per 100 €. Una quota costa 10 €, poi 5, poi di nuovo 10: in media fa 8,33 €.","Quanto ti è costata, in media, ogni quota?",
  ["8,33 €, come la media","7,50 €, di meno","9,20 €, di più"],1,"7,50 €. Nel mese in cui costava la metà, con gli stessi 100 € ne hai comprate il doppio.",esito="In media"),
 guarda(fig('griglia',n=40,col=10,forma='moneta',gruppi=[[10,'g'],[20,'m'],[10,'a']],leg=[['g','mese 1, a 10 €'],['m','mese 2, a 5 €'],['a','mese 3, a 10 €']]),None,None),
 fai('conto',"-","Quanto hai pagato in media ogni quota?","-",
  titolo="200 € al mese",conto=[
   scrivi("Primo mese, 20 €. Quante quote compri?",10,"quote",r=["Primo mese","10 quote"],ok="Quante volte 20 ci sta in 200?\n#le quote|200 ÷ 20|10",no="Dividi i soldi che spendi per il prezzo di una quota."),
   scrivi("Secondo mese 25 €, terzo mese 40 €. Quante quote hai in tutto, alla fine?",23,"quote",r=["In tutto","23 quote"],ok="Un mese alla volta, poi la somma.\n#secondo mese|200 ÷ 25|8\n#terzo mese|200 ÷ 40|5\n#in tutto|10 + 8 + 5|23",no="Dividi 200 per 25, poi 200 per 40. Alla fine aggiungi le 10 del primo mese."),
   scrivi("Hai speso 200 € per tre volte, cioè 600 €. Quanto ti è costata, in media, una quota? Scrivi anche i centesimi.",26.09,"€",r=["Prezzo medio pagato","26,09 €"],ok="Tutti i soldi, diviso tutte le quote.\n#una quota|600 ÷ 23|26,09 €",no="Dividi tutti i soldi spesi per tutte le quote che hai.",tol=.06),
   passo("La media dei tre prezzi è 28,33 €. Perché hai pagato meno?",[("Ho comprato più quote quando costavano poco",1),("Ho avuto fortuna con i prezzi","Succede sempre, appena i prezzi sono diversi tra loro."),("I prezzi sono saliti","Anche se fossero scesi, da 40 a 20, le quote sarebbero le stesse: 5, 8 e 10.")],r=["Media dei prezzi","28,33 €"],ok="A 20 € hai preso 10 quote, a 40 € solo 5. Quelle pagate poco sono di più, e abbassano il tuo costo.")]),
 domanda("Versi 100 € al mese per cinque mesi, e il prezzo scende sempre: 10, 8, 6, 4 e 2 €. In media paghi 4,38 € a quota, meno della media dei prezzi, che è 6 €. Oggi una quota vale 2 €. Come stai?",
  [("In perdita: valgono meno di quanto ho speso",1),("In guadagno: ho pagato meno della media","-"),("In pari: il metodo protegge dai cali","-")],
  "-","-"),
 nome("Prezzo medio di carico","-",
  [("con i numeri",r"\A{7{,}50}=\dfrac{\B{300}}{\C{10+20+10}}"),("con le lettere",r"\A{P}=\dfrac{\B{S}}{\C{Q}}")],
  [("P","il prezzo medio che hai pagato"),("S","tutti i soldi spesi"),("Q","tutte le quote comprate, mese dopo mese")],"Con 100 € al mese hai pagato 7,50 € a quota. La media dei prezzi era 8,33 €.",
  esame=[("prezzo medio di carico","average cost per share"),("piano di accumulo del capitale (PAC)","dollar-cost averaging"),("media aritmetica: sommi, e dividi per quanti sono","arithmetic mean"),("media armonica: la media dei prezzi quando spendi sempre la stessa cifra","harmonic mean")],
  libri=(r"P=\dfrac{n}{\frac{1}{P_1}+\dots+\frac{1}{P_n}}",r"è la media armonica: n è il numero dei mesi, \(P_1\) il prezzo del primo mese, \(P_n\) quello dell'ultimo. La cifra che versi sparisce, purché sia sempre la stessa")),
 piana=d3("Spendi 60 € al mese per un fondo. Una quota costa 10 € il primo mese e 20 € il secondo. Quante quote hai in tutto?",[("9",1),("8","-"),("6","-")],"-"),
 tosta=d3("Tu spendi 120 € al mese per un fondo. Tua sorella ne compra 10 quote al mese, qualunque sia il prezzo. Una quota costa 12 €, poi 6, poi 12. Quanto paga lei, in media, ogni quota?",[("10 €, la media dei prezzi",1),("9 €, come te","-"),("12 €, il prezzo più frequente","-")],"-","-"),
 fondo=[perche("Perché chi spende uguale non paga mai più della media?",["due mesi, e ogni volta la stessa cifra c","i prezzi sono a e b, tutti e due sopra zero"],
   [(r"P=\dfrac{2c}{\frac{c}{a}+\frac{c}{b}}=\dfrac{2ab}{a+b}","soldi diviso quote. La cifra c c'è sopra e sotto, e sparisce"),(r"\dfrac{a+b}{2}-\dfrac{2ab}{a+b}","quanto è più alta la media normale dei due prezzi"),(r"=\dfrac{(a+b)^2-4ab}{2(a+b)}","le due frazioni scritte con lo stesso denominatore, cioè lo stesso numero sotto"),(r"a^2-2ab+b^2=(a-b)^2","il pezzo sopra: (a+b) alla seconda fa a² + 2ab + b². Togli 4ab, e resta questo"),(r"=\dfrac{(a-b)^2}{2(a+b)}\ge0","sopra, un numero per se stesso non è mai negativo. Sotto c'è una somma di prezzi, sempre sopra zero. Quindi la differenza non va mai sotto zero")],
   "Due prezzi: 30 € e 20 €.\n#la media normale|(30 + 20) ÷ 2|25 €\n#il prezzo pagato|2 × 30 × 20 ÷ (30 + 20)|24 €\n#la differenza|25 − 24|1 €\n#con l'ultima formula|(30 − 20)^2 ÷ (2 × (30 + 20))|1 €","Se i due prezzi sono uguali la differenza è zero. Senza prezzi che cambiano non c'è nessuno sconto."),
  quandono("Quando lo sconto non basta","Pagare meno della media è aritmetica. Succede anche con un titolo che va a zero.",
   [("Il prezzo scende e poi risale","le quote comprate in basso guadagnano di più"),("Il prezzo scende e basta","perdi, anche se meno di chi ha comprato tutto all'inizio"),("Il prezzo sale sempre","se i soldi li avevi già, conveniva investirli subito"),("Compri le azioni di un'azienda sola mentre crollano","può fallire, e allora le quote in più valgono zero")],
   "Un'azienda sola può arrivare a zero. Migliaia di aziende insieme quasi certamente no, ma possono restare in basso per molti anni. Nessun metodo garantisce un guadagno."),
  spiega(("Che cos'è il prezzo medio di carico?",["tutti i soldi spesi diviso tutte le quote","se vendi sopra guadagni, se vendi sotto perdi, prima di tasse e costi"]),
   ("Perché è più basso della media dei prezzi?",["quando costa poco compri più quote","quelle quote pesano di più nella media"]),
   ("Quando non basta per guadagnare?",["quando il prezzo di oggi è ancora più basso","quello che hai è: quote per prezzo di oggi"]),
   ("Versi 90 € al mese. Una quota costa 9 €, poi 18. Quanto paghi in media?",r"\dfrac{180}{10+5}","12 €","Un mese alla volta, poi soldi diviso quote.\n#il primo mese|90 ÷ 9|10 quote\n#il secondo mese|90 ÷ 18|5 quote\n#hai speso|90 × 2|180 €\n#una quota, in media|180 ÷ (10 + 5)|12 €\n#la media dei prezzi|(9 + 18) ÷ 2|13,50 €"))],
 adesso="Se spendo sempre uguale, compro di più quando costa meno.",scena=[['calendario','100 € al mese'],['grafico','10, 5, 10 €',1]],serve="Ba2.3.1",
 vero="Se hai un piano di accumulo, trova il prezzo medio di carico e mettilo accanto al prezzo di oggi. Se oggi il prezzo è più alto stai guadagnando, prima di tasse e costi.")

lr=lambda r,k=2:math.log(k)/math.log(1+r)
ck(lr(.03),23.45); ck(lr(.04),17.67); ck(lr(.054),13.18); ck(lr(.18),4.19); ck(lr(.2),3.8); ck(72/5.4,13.33); ck(2**(1/12)-1,.0595,.0001); ck(lr(.08),9.01); ck(lr(.12),6.12); ck(lr(.02),35); ck(lr(1.07/1.02-1),14.48); ck(100*1.049**14,195.4,.1); ck(100*1.049**15,204.9,.1); ck(lr(.042),16.85); ck(lr(.01),69.66); ck(lr(.5),1.71); ck(lr(.08,3)*8,114.2)
L('Ba2',3,3,
 stima("Un conto rende il 3% l'anno. Tu lasci lì anche gli interessi, e non aggiungi altro. Tasse e costi qui non li contiamo.","Dopo quanti anni i tuoi soldi raddoppiano?",5,50,.5,23.5,2,"anni",
  "Circa 23 anni e mezzo. Senza gli interessi sugli interessi ne servirebbero più di 33.",esito="Ne servono"),
 guarda(fig('linee',x=[0,36],s=[["","c","100+3*x"],["","m","100*1.03^x"]],y=[90,300],yl=[["200","200 €, il doppio"]],punti=[["23.45",1,"23 anni e mezzo"],["33.33",0,"33 anni"]],xl=[["0","oggi: 100 €"],["36","36 anni"]],leg=[['c','interessi fermi'],['m','che rendono']]),None,None),
 fai('stima',"-","Tre raddoppi","-",
  stime=[dict(q="Un investimento rende il 4% l'anno. In quanti anni raddoppia?",min=1,max=40,step=1,giusto=18,vicino=1,unita="anni",dopo="Dividi 72 per il tasso. Per la prova, il 4% in più vuol dire per 1,04, una volta per ogni anno.\n#con la regola|72 ÷ 4|18 anni\n#la prova, con 100 €|100 × 1,04^18|202,58 €"),
   dict(q="A novembre 2026 i prezzi erano saliti del 5,4% in un anno. Se andassero avanti così, in quanti anni raddoppierebbero?",min=1,max=40,step=1,giusto=13,vicino=2,unita="anni",dopo="Quando i prezzi sono il doppio, con gli stessi soldi compri la metà.\n#con la regola|72 ÷ 5,4|13,3 anni\n#una spesa da 100 €, dopo 13 anni|100 × 1,054^13|198 €\nÈ quasi il doppio: per arrivarci basta poco più."),
   dict(q="Un debito cresce del 18% l'anno, e tu non paghi niente. In quanti anni raddoppia?",min=1,max=20,step=1,giusto=4,vicino=1,unita="anni",dopo="Bastano quattro anni per dovere quasi il doppio.\n#con la regola|72 ÷ 18|4 anni\n#un debito da 100 €, dopo 4 anni|100 × 1,18^4|193,88 €")]),
 domanda("Uno zio ti dice: «In dodici anni i soldi nel mio fondo sono raddoppiati, senza aggiungere altro». Quanto ha reso, più o meno, ogni anno?",
  [("Il 6%",1),("L'8,3%","-"),("Il 100%","-")],
  "-","-"),
 nome("Regola del 72","-",
  [("dal tasso agli anni",r"\A{24}=\dfrac{72}{\B{3}}"),("dagli anni al tasso",r"\B{6}=\dfrac{72}{\A{12}}"),("con le lettere",r"\A{n}\approx\dfrac{72}{\B{r}}")],
  [("n","gli anni per raddoppiare"),("r","il tasso di un anno, senza il segno %: 3 per il 3%")],conto="Ne servono",
  esame=[("regola del 72","rule of 72"),("tempo di raddoppio","doubling time"),("interesse composto: gli interessi rendono altri interessi","compound interest"),("tasso reale: quanto cresce quello che puoi comprare","real rate of return")]),
 piana=d3("I tuoi soldi crescono del 2% l'anno, interessi compresi. In quanti anni raddoppiano, più o meno?",[("36",1),("50","-"),("72","-")],"-"),
 tosta=d3("Un investimento rende il 7% l'anno. I prezzi salgono del 2% l'anno. In quanti anni raddoppia quello che ci puoi comprare?",[("Circa 14 e mezzo",1),("Circa 10","-"),("Circa 36","-")],
  "-","-"),
 fondo=[perche("Da dove viene il 72?",["il tasso i è lo stesso tutti gli anni","si scrive come numero: per l'8%, i è 0,08. In «Ricorda» r era 8","gli interessi restano investiti"],
   [(r"(1+i)^n=2","cerchi dopo quanti anni 1 € ne vale 2"),(r"n=\dfrac{\ln 2}{\ln(1+i)}","il logaritmo è il tasto ln. Se lo prendi da tutte e due le parti, n scende davanti: n per ln(1+i) = ln 2. Poi dividi"),(r"\ln(1+i)\approx i-\dfrac{i^2}{2}","è un numero quasi giusto, quando i è piccolo"),(r"n\approx\dfrac{0{,}693}{i}\Big(1+\dfrac i2\Big)","0,693 è il logaritmo di 2. Sotto c'è i per (1 − i/2), e dividere per (1 − i/2) è quasi come moltiplicare per (1 + i/2)")],
   "Prova con l'8%, che si scrive 0,08.\n#il logaritmo di 2|ln(2)|0,693\n#la parentesi|1 + 0,08 ÷ 2|1,04\n#quello che sta sopra|0,693 × 1,04|0,72\n#gli anni|0,72 ÷ 0,08|9\n#con la regola|72 ÷ 8|9\n#il conto preciso|ln(2) ÷ ln(1,08)|9,01","Con tassi vicini a zero la parentesi vale quasi 1, e il numero giusto è 69,3. Si usa 72 perché si divide bene per 2, 3, 4, 6, 8, 9 e 12.\n#da dove esce 69,3|ln(2) × 100|69,3"),
  quandono("Dove la regola sbaglia","È quasi perfetta intorno all'8%. Più ti allontani, più sbaglia.",
   [("Al tasso dell'1%","la regola dà troppi anni\n#con la regola|72 ÷ 1|72 anni\n#il conto preciso|ln(2) ÷ ln(1,01)|69,7 anni"),("Al tasso del 20%","la regola ne dà un po' pochi\n#con la regola|72 ÷ 20|3,6 anni\n#il conto preciso|ln(2) ÷ ln(1,20)|3,8 anni"),("Al tasso del 50%","l'errore diventa grande\n#con la regola|72 ÷ 50|1,44 anni\n#il conto preciso|ln(2) ÷ ln(1,50)|1,71 anni"),("Un rendimento che cambia ogni anno","serve il rendimento medio composto: il tasso fisso che porta alla stessa cifra finale")],
   "Per quadruplicare servono due raddoppi di fila. Per triplicare si usa 114.\n#per quadruplicare|72 + 72|144\n#per triplicare, all'8%|ln(3) ÷ ln(1,08)|14,27 anni\n#per 8, come si fa con il 72|14,27 × 8|114"),
  spiega(("Che cosa dice la regola del 72?",["anni per raddoppiare: circa 72 diviso il tasso","vale per guadagni, prezzi e debiti"]),
   ("Perché al 3% bastano 23 anni e mezzo, e non 33?",["gli interessi rendono altri interessi","con gli anni quelli pesano sempre di più"]),
   ("Quando la regola sbaglia di più?",["con tassi molto alti","quando il tasso cambia ogni anno"]),
   ("Un titolo rende il 4,2% l'anno, e reinvesti tutto allo stesso tasso. Senza tasse, in quanti anni raddoppi, a mente?",r"\dfrac{72}{4{,}2}","Circa 17","Il conto preciso dà quasi lo stesso numero.\n#con la regola|72 ÷ 4,2|17,1 anni\n#il conto preciso|ln(2) ÷ ln(1,042)|16,8 anni"))],
 adesso="72 diviso il tasso: ecco gli anni per raddoppiare.",scena=[['uovo','oggi'],['uova','quando?',1]],serve="Ba1.1.3",
 fonti=[PREZZI],
 vero="Prendi il tasso di un tuo debito o di un tuo risparmio, e dividi 72 per quel numero. Sai in quanti anni raddoppia, se non lo tocchi.")

ck(78/118,.661,.0001); ck(78/.6-118,12); ck((40+12)/130,.4); ck(118*.6,70.8); ck(46/107,.4299,.0001); ck(46/112,.4107,.0001); ck(46/115,.4); ck(50/104,.4808,.0001); ck(46/.4-100,15); ck(42/72,.5833,.0001)
ck(50*1.2*1.2+50,122); ck((50*1.2+50)/2*1.2+55,121); ck(50*1.2*.8+50,98); ck(55*.8+55,99); ck(50*1.5*.6+50,95); ck(62.5*.6+62.5,100); ck(900*25/75-260,40)
# la trattativa: il numero in alto si muove di un tanto fisso per ogni frase. In tutti e 27 i giochi deve essere la percentuale vera, arrotondata
for a in((46,107,-3),(46,100,0),(50,104,2)):
    for b in((0,5,-2),(0,0,0),(4,4,2)):
        for c in((0,3,-1),(0,0,0)): ck(round((a[0]+b[0])/(a[1]+b[1])*100),46+a[2]+b[2]); ck(round((a[0]+b[0])/(a[1]+b[1]+c[1])*100),46+a[2]+b[2]+c[2])
ck(500-50*2,400); ck(12*20*6,1440)
L('Ba2',3,4,
 stima("Nora aveva 60 € in azioni, cioè pezzetti di aziende, e 40 € in obbligazioni, cioè prestiti ad aziende e Stati. In un anno le azioni salgono del 30%. Le obbligazioni restano ferme.","Ogni 100 € che Nora ha adesso, quanti sono in azioni?",50,80,1,66,2,"€",
  "66 €. Nora non ha toccato niente, eppure adesso rischia più di prima.",esito="Adesso sono"),
 guarda(barre([["Il piano",[[60,'g','60 €'],[40,'a','40 €']],"60 su 100"],["Dopo un anno",[[78,'g','78 €'],[40,'a','40 €']],"66 su 100"],["Con 12 € nuovi",[[78,'g','78 €'],[40,'a','40 €'],[12,'m','12']],"60 su 100"]],leg=[['g','azioni'],['a','obbligazioni'],['m','obbligazioni nuove']]),None,None),
 fai('trattativa',"-","Convinci Marco a tornare vicino a 40","-",
  tratta=dict(chi="Marco",metro=dict(nome="In azioni, ogni 100 €",da=46,u="n0"),ok="m<=41",no="Marco è rimasto lontano dal suo piano. Se provi a indovinare i prezzi, lui risponde che non lo sai. Prova a parlare di quello che aveva deciso, e di dove mettere i soldi nuovi.",giri=[
   dict(dice="Le azioni sono salite tanto. E io dovrei toccarle proprio adesso?",opz=[["Non venderle. Metti i primi 7 € in obbligazioni.",-3,"Così va bene: non vendo niente."],["Vendile, perché stanno per scendere.",0,"E tu come lo sai? Non lo sa nessuno."],["Hai ragione: metti 4 € in azioni.",2,"Vedi? Lo dicevo."]]),
   dict(dice="Però, se continuano a salire, guadagno di meno.",opz=[["Ne hai ancora tante: se salgono, guadagni. Metti 5 € in obbligazioni.",-2,"È vero, le azioni che ho restano mie."],["Non saliranno.",0,"Anche questo non lo puoi sapere."],["Allora metti 4 € in azioni.",2,"Così mi piace di più!"]]),
   dict(dice="E se invece crollano?",opz=[["Per questo avevi scelto 40. Metti 3 € in obbligazioni.",-1,"Già. Il 40 lo avevo scelto apposta."],["Tanto poi risalgono.",0,"Allora le tengo tutte così."],["Vendi tutto, per sicurezza.",0,"No, adesso esageri."]])])),
 domanda("La famiglia Riva vuole tenere 70 € su 100 in azioni di tante aziende, e 30 in obbligazioni. Le azioni perdono il 40%, le obbligazioni restano ferme. Che cosa dice di fare il loro piano?",
  [("Comprare azioni",1),("Vendere azioni, stanno scendendo","-"),("Aspettare che risalgano","-")],
  "-","-"),
 nome("Ribilanciare","-",
  [("quanto aggiungere",r"\A{12}=\dfrac{\B{78}}{\C{60\%}}-\D{118}"),("con le lettere",r"\A{x}=\dfrac{\B{A}}{\C{w}}-\D{V}")],
  [("x","quanto mettere, tutto in obbligazioni"),("A","quanto valgono adesso le azioni"),("w","la parte di azioni decisa nel piano"),("V","quanto hai adesso in tutto: azioni e obbligazioni")],"78 € sono il 60% di 130 €. Nora ne ha 118: ne mancano 12.",
  esame=[("ribilanciamento del portafoglio","portfolio rebalancing"),("allocazione del portafoglio: come dividi i soldi tra azioni, obbligazioni e altro","asset allocation"),("fascia di tolleranza: quanto ti puoi allontanare dal piano prima di agire","tolerance band"),("comprare e non toccare più niente","buy and hold")],
  regole=dict(anno=2026,x=["Se vendi azioni a un prezzo più alto di quello che hai pagato, sul **guadagno** paghi un'imposta del 26%. Con 500 € di guadagno: 500 × 26% = 130 €.","Se negli ultimi quattro anni hai venduto azioni in perdita, puoi togliere quella perdita dal guadagno. Ci torna la lezione «Croce perdi 100 €. Giochi?».","Sui titoli di Stato italiani l'imposta è del 12,5%.","Se metti soldi nuovi, senza vendere, questa imposta per ora non la paghi."],fonti=[VENTISEI,ART68,TITOLI])),
 piana=d3("Il tuo piano è metà azioni e metà obbligazioni. Adesso hai 120 € in azioni e 100 € in obbligazioni. Dove metti i prossimi 20 €?",[("Nelle obbligazioni",1),("Nelle azioni, vanno meglio","-"),("Metà e metà","-")],"-"),
 tosta=d3("Marco e sua sorella hanno 50 € in azioni e 50 € sul conto, che non rende niente. Le azioni salgono del 20% per due anni di fila. Dopo il primo anno lui torna a metà e metà. Lei non tocca niente. Chi ha più soldi alla fine?",[("La sorella",1),("Marco, ribilanciare rende di più","-"),("Hanno la stessa cifra","-")],
  "-","-"),
 fondo=[perche("Quanto rende ribilanciare?",["due anni, metà azioni e metà soldi sul conto","le azioni fanno +u e poi −d, oppure +u due volte","una volta, tra i due anni, torni a metà e metà"],
   [(r"\text{fermo: }\tfrac12(1+u)(1-d)+\tfrac12","le azioni vanno per conto loro, i soldi sul conto restano lì"),(r"\Big(1+\tfrac u2\Big)\Big(1-\tfrac d2\Big)","ribilanciato: ogni anno riparti da metà e metà, quindi conta metà della variazione"),(r"1+\tfrac u2-\tfrac d2-\tfrac{ud}2","la prima riga, con le parentesi aperte: è chi resta fermo"),(r"1+\tfrac u2-\tfrac d2-\tfrac{ud}4","la seconda riga, con le parentesi aperte: è chi ribilancia. Cambia solo l'ultimo pezzo"),(r"\text{differenza: }\tfrac{ud}{4}","se prima sale e poi scende, chi ribilancia ha di più"),(r"\text{con }+u,+u:\ -\tfrac{u^2}{4}","se sale due volte, al posto di −d metti +u: chi ribilancia ha di meno")],
   "Metti 100 €. Le azioni fanno +50%, poi −40%.\n#fermo: le azioni|50 × 1,50 × 0,60|45 €\n#fermo: in tutto|45 + 50|95 €\n#ribilanciato: dopo un anno|50 × 1,50 + 50|125 €\n#metà per parte|125 ÷ 2|62,50 €\n#dopo due anni|62,50 × 0,60 + 62,50|100 €\n#la differenza|100 − 95|5 €\n#con la formula|100 × 50% × 40% ÷ 4|5 €","Se le azioni non si muovono, non c'è niente da ribilanciare. E prima nessuno sa quale dei due casi arriverà."),
  quandono("Ogni quanto si ribilancia?","Troppo spesso costa. Mai, e il rischio può allontanarsi molto dal piano.",
   [("Una data fissa, una volta l'anno","semplice, e non devi decidere ogni volta"),("Una soglia: quando ti allontani di 5 punti","per esempio, se il 60 diventa 65 o 55"),("Con i nuovi versamenti","non vendi, quindi non paghi tasse sul guadagno"),("Tutti i giorni","tanti costi e tante tasse, per tenere fermo un numero che si muove poco")],
   "Più hai investito, meno bastano i versamenti nuovi. Immagina che Nora avesse cominciato con 100.000 €, e non con 100. Per ribilanciare senza vendere ne servirebbero tanti.\n#quante volte di più|100.000 ÷ 100|1.000\n#i soldi nuovi|12 × 1.000|12.000 €\nSe non ci sono, si vende una parte, e si mettono in conto le tasse."),
  spiega(("Che cosa vuol dire ribilanciare?",["riportare le parti alle proporzioni del piano","serve a tenere fermo il rischio"]),
   ("Perché usare i versamenti nuovi?",["non devi vendere","quindi non paghi tasse sul guadagno, né il costo della vendita"]),
   ("Quando ribilanciare fa guadagnare meno?",["quando un prezzo continua a salire","hai tolto soldi troppo presto da quella parte"]),
   ("Il piano è 75 e 25. Adesso hai 900 € in azioni e 260 € in obbligazioni. Quanto aggiungi alle obbligazioni?",r"\dfrac{900}{75\%}-(900+260)","40 €","I 900 € devono diventare il 75% del totale.\n#il totale che serve|900 ÷ 75%|1.200 €\n#quello che hai|900 + 260|1.160 €\n#aggiungi|1.200 − 1.160|40 €\n#la prova|900 ÷ (1.160 + 40)|75%"))],
 adesso="Ribilancio per tenere fermo il rischio, non per guadagnare di più.",scena=[['bilancia','60 e 40'],['pila','+30%',1]],serve="Ba2.2.2",
 vero="Se hai degli investimenti, scrivi quale parte volevi in azioni. Poi dividi quelle che hai per il totale. Vedi subito di quanto ti sei allontanato.")

# ---- l'ingresso del capitolo e le consegne degli esercizi
racconto('Ba2',3,"Dal rifugio la cima sembra vicina. Rally vorrebbe salire tutto in una volta. La guida gli chiede solo una cosa: a che passo riesci ad arrivarci?",
 ["scegliere se investire subito o un po' alla volta", "calcolare a mente quando i soldi raddoppiano", "rimettere in equilibrio i tuoi investimenti senza vendere"])
consegna('Ba2-3-1',"Ogni anno scegli: tutti subito o mille al mese?","Cinque anni, ogni volta con 12.000 € nuovi. Prima scegli, poi scopri com'è andato l'anno. A dicembre ritiri tutto, e a gennaio riparti. In alto vedi quanto hai guadagnato o perso. Hai finito dopo il quinto anno.")
consegna('Ba2-3-2',"Calcola quanto ti è costata, in media, una quota","Versi 200 € al mese per tre mesi. Una quota costa 20 €, poi 25, poi 40. Sono quattro domande: conta le quote, poi trova il prezzo medio.")
consegna('Ba2-3-3',"Calcola a mente in quanti anni si raddoppia","Il trucco è 72 diviso il tasso. Fai il conto, metti il cursore sugli anni e conferma. I casi sono tre.")
consegna('Ba2-3-4',"Scegli che cosa dire a Marco, e riportalo a 40 o 41","Marco ha 100 €: 46 in azioni e 54 in obbligazioni. Il suo piano è 40 e 60. Di vendere non vuole sentir parlare, ma ha 15 € nuovi da investire. In alto vedi quanti euro su 100 sono in azioni.")
