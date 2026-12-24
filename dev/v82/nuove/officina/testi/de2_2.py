"""De2, capitolo 2, «La formula più famosa». La balera.
Nessun dato che invecchia: la bici, i tassi e le oscillazioni sono inventati. Le fonti sono i due articoli originali e il comunicato del Nobel, ricontrollati il 24 dicembre 2026.
I numeri della formula sono rifatti due volte: con la curva a campana (bs) e con l'albero di Cox, Ross e Rubinstein (crr)."""
from scrivi import *
BS73=("F. Black e M. Scholes, «The Pricing of Options and Corporate Liabilities», Journal of Political Economy 81(3), 1973, pp. 637-654","https://doi.org/10.1086/260062")
CRR79=("J. Cox, S. Ross e M. Rubinstein, «Option Pricing: A Simplified Approach», Journal of Financial Economics 7(3), 1979, pp. 229-263","https://doi.org/10.1016/0304-405X(79)90015-1")
NOBEL=("Accademia reale svedese delle scienze, comunicato del premio per l'economia, 14 ottobre 1997","https://www.nobelprize.org/prizes/economic-sciences/1997/press-release/")
def crr(S,K,r,s,T,n):
    u=math.exp(s*math.sqrt(T/n)); q=(math.exp(r*T/n)-1/u)/(u-1/u)
    return math.exp(-r*T)*sum(math.comb(n,j)*q**j*(1-q)**(n-j)*max(S*u**(2*j-n)-K,0) for j in range(n+1))
alta=lambda z:(Phi(z)-.5)/z  # l'altezza media della campana tra 0 e z

# ------------------------------------------------------------------ 1. quanto vale il diritto
ck(bs(100,100,.05,.2,1),10.45); ck(bs(100,100,.05,.2,1,put=True),5.57); ck(crr(100,100,.05,.2,1,1000),10.45); ck(bs(100,100,.05,.2,2),16.13); ck(bs(100,100,.01,.2,1),8.43); ck(bs(60,60,.03,.35,1),9.13); ck(bs(60,60,.03,.30,1),7.97); ck(bs(50,55,.03,.25,.5),1.95)
ck(Phi(.35),.6368,.00005); ck(Phi(.15),.5596,.00005); ck(alta(.35),.3909,.00006); ck(alta(.15),.3974,.00006); ck(bs(100,80,.05,.2,1,put=True),.69); ck(bs(100,80,.05,.3,1,put=True),2.56); ck(bs(100,100,.05,1e-6,1),4.88); ck(100*math.exp(.05),105.13); ck(math.exp(.05),1.0513,.00005); ck((105.13-100)/math.exp(.05),4.88)
L('De2',2,1,
 stima("Una bici costa 100 €. Paghi qualcosa oggi per poterla comprare a 100 € tra un anno. Se nel frattempo scende, lasci perdere. In un anno il prezzo si muove di circa il 20%, in su o in giù. In banca i soldi rendono il 5%.","Quanto vale oggi questo diritto?",0,40,1,10.45,3,"€",
  "Circa 10 €. Oggi usarlo non ti farebbe guadagnare niente, eppure vale."),
 guarda(fig('colonne',x=["60","70","80","90","100","110","120","130","140"],s=[["","m",[0,0,0,0,0,10,20,30,40]],["","n",[-40,-30,-20,-10,0,0,0,0,0]]],neg='n',et='n0',leg=[['m','quello che ti dà il diritto'],['n','quello che perde chi è obbligato a comprare']]),None,None),
 fai('leva',"","","",
  leva=dict(comandi=[dict(id='s',nome="Quanto si muove il prezzo in un anno",min=10,max=40,step=5,da=10,u='p')],calc=dict(v="bs(60,60,0.03,s/100,1)",alto="60*exp(s/100)",basso="60*exp(-s/100)"),
   val=[["In alto arriva a","alto","e0"],["In basso a","basso","e0"],["Il diritto vale","v","e2"]],ok="v>9",a=35,
   fig=fig('linee',x=[0,12],y=[34,96],s=[["","m","60*exp(s/100*rad(x/12))"],["","c","60*exp(-s/100*rad(x/12))"]],yl=[[60,""]],punti=[[12,0,"{y|e0}"],[12,1,"{y|e0}"]],xl=[[0,"oggi, 60 €"],[12,"tra un anno"]],leg=[['m','le salite, che sfrutti'],['c','le discese, che non ti toccano']]))),
 domanda("Una bici costa 100 €, il tasso è il 5% e il prezzo si muove del 20% l'anno. Il diritto di comprarla a 100 € tra un anno vale 10,45 €. Te ne offrono uno uguale, che dura due anni. Quanto vale?",
  [("Uguale: la bici si paga sempre 100 €","-"),("Di più, ma non il doppio",1),("Il doppio","-")],"-","-"),
 nome("Opzione call","-",
  [("con i numeri",r"\A{10{,}45}=\B{63{,}68}-\C{53{,}23}"),("da dove arrivano",r"\A{10{,}45}=\B{100}\times0{,}6368-\C{95{,}12}\times0{,}5596"),("con le lettere",r"\A{C}=\B{S}\,N(d_1)-\C{Ke^{-rT}}N(d_2)")],
  [("C","quanto vale oggi il diritto"),("S","quanto costa la bici oggi: 100 €"),("Ke^{-rT}","i 100 € da pagare tra un anno, visti da oggi: 95,12 €"),("K","il prezzo fissato oggi: 100 €"),("r,\\,T","il tasso, e gli anni che mancano: 5% e 1"),("N(d_1),\\,N(d_2)","i due pesi: 0,6368 e 0,5596. Dentro c'è l'oscillazione, che si scrive \\(\\sigma\\) e si legge «sigma»")],conto="Vale",
  esame=[("opzione call europea: si può usare solo l'ultimo giorno","European call option"),("prezzo di esercizio: quello fissato oggi","strike price"),("premio: quanto si paga l'opzione","option premium"),("volatilità: quanto si muove il prezzo in un anno","volatility")],
  libri=(r"C_0=S_0\,\Phi(d_1)-Ke^{-rT}\,\Phi(d_2)",r"è la formula di Black e Scholes, a volte detta anche di Merton. \(\Phi\) si legge «fi» ed è la stessa cosa di N: la parte di curva a campana che sta a sinistra di un numero")),
 piana=d3("Hai pagato 10 € per poter comprare una bici a 100 €. Tra un anno la bici costa 130 €. Quanto ci guadagni in tutto?",[("20 €",1),("30 €","-"),("Niente","-")],"-","-"),
 tosta=d3("Una bici costa 100 € e il prezzo si muove del 20% l'anno. Con il tasso al 5%, il diritto di comprarla a 100 € tra un anno vale 10,45 €. E con il tasso all'1%?",
  [("Di meno: circa 8,43 €",1),("Di più: circa 12,50 €","-"),("Sempre 10,45 €: la bici è la stessa","-")],"-","-"),
 fondo=[perche("Da dove vengono i due pesi?",["il prezzo si muove di continuo e a caso, senza salti","la curva a campana vale per i movimenti contati in ogni istante, non per i prezzi: un prezzo non va sotto zero. Un prezzo così si dice **lognormale**","l'oscillazione \\(\\sigma\\) e il tasso restano fermi. \\(\\sigma\\) è la deviazione standard di quei movimenti in un anno, cioè quanto si allontanano di solito dalla media","si può comprare, vendere e farsi prestare soldi a quel tasso, sempre, anche per un pezzo di bici, senza costi","la bici non paga niente nel frattempo","nessuno può guadagnare a colpo sicuro"],
   [(r"d_1=\dfrac{\ln(S/K)+(r+\sigma^2/2)\,T}{\sigma\sqrt T}=\dfrac{0+0{,}07}{0{,}20}=0{,}35","quanto la bici è in vantaggio sul prezzo fissato, diviso per l'oscillazione. Lo 0,07 è il tasso, 0,05, più metà del quadrato di 20%, 0,02. \\(\\ln(S/K)\\) misura il vantaggio di oggi: qui è zero, perché i due prezzi sono uguali"),
    (r"d_2=d_1-\sigma\sqrt T=0{,}35-0{,}20=0{,}15","togli l'oscillazione. È lo stesso che scrivere \\(r-\\sigma^2/2\\) al posto di \\(r+\\sigma^2/2\\)"),
    (r"N(d_1)=0{,}6368\qquad N(d_2)=0{,}5596","N dice quanta parte della curva a campana sta a sinistra di quel numero"),
    (r"C=100\times0{,}6368-95{,}12\times0{,}5596=10{,}45","metti tutto insieme")],
   "L'altezza media della curva si calcola così. Prova con 3,1416 al posto di pi greco. I numeri con le potenze sono i primi pezzi di una somma senza fine: vicino allo zero bastano.\n#altezza al centro|1 ÷ (2 × 3,1416)^0,5|0,3989\n#altezza media fino a 0,35|0,3989 × (1 − 0,35^2 ÷ 6 + 0,35^4 ÷ 40)|0,3909\n#altezza media fino a 0,15|0,3989 × (1 − 0,15^2 ÷ 6 + 0,15^4 ÷ 40)|0,3974\nLa **put** è il diritto di vendere a 100 €. Usa le parti di campana che restano a destra.\n#la put|95,12 × (1 − 0,5596) − 100 × (1 − 0,6368)|5,57 €\n#la call meno la put|10,45 − 5,57|4,88 €\n#la bici meno il pagamento|100 − 95,12|4,88 €\nLe due differenze devono essere uguali: si chiama **parità put-call**.",
   "Se l'oscillazione fosse zero non ci sarebbero sorprese: la bici crescerebbe come i soldi in banca, e tra un anno costerebbe 100 × 1,0513 = 105,13 €. La call varrebbe 100 − 95,12 = 4,88 €: solo il vantaggio di pagare tra un anno. Se il prezzo fissato fosse zero, varrebbe quanto la bici."),
  quandono("Il mercato non usa un'oscillazione sola","La formula vuole una sola \\(\\sigma\\) per tutte le opzioni sulla stessa bici. Nei mercati veri, chi si protegge da un crollo di solito paga di più, come se il prezzo si muovesse di più. Guarda il diritto di vendere la bici a 80 €.",
   [("Protezione a 80 €, con \\(\\sigma\\) al 20%","Immagina due rettangoli alti 0,31381 e 0,29244.\n#per il peso sugli 80 €|(ln(100 ÷ 80) + 0,05 − 0,02) ÷ 0,20|1,26572\n#per il peso sulla bici|1,26572 + 0,20|1,46572\n#il peso sugli 80 €|0,5 − 1,26572 × 0,31381|0,1028\n#il peso sulla bici|0,5 − 1,46572 × 0,29244|0,07136\n#80 €, visti da oggi|80 ÷ e^0,05|76,10 €\n#quanto vale|76,10 × 0,1028 − 100 × 0,07136|0,69 €"),
    ("La stessa, con \\(\\sigma\\) al 30%","Immagina due rettangoli alti 0,36361 e 0,33526.\n#metà del quadrato di 30%|0,30^2 ÷ 2|0,045\n#per il peso sugli 80 €|(ln(100 ÷ 80) + 0,05 − 0,045) ÷ 0,30|0,76048\n#per il peso sulla bici|0,76048 + 0,30|1,06048\n#il peso sugli 80 €|0,5 − 0,76048 × 0,36361|0,22348\n#il peso sulla bici|0,5 − 1,06048 × 0,33526|0,14446\n#80 €, visti da oggi|80 ÷ e^0,05|76,10 €\n#quanto vale|76,10 × 0,22348 − 100 × 0,14446|2,56 €")],
   "I pesi si trovano come nella lezione, con due differenze. Il prezzo fissato è 80 €, e ln misura quanto la bici è sopra. E qui guadagni se la bici scende: per questo i rettangoli si tolgono da 0,5.\nSe metti in un disegno la \\(\\sigma\\) che il mercato usa per ogni prezzo fissato, viene una curva: si chiama **sorriso della volatilità**. Per le azioni di solito è più alta dal lato dei crolli: in inglese si dice **skew**.\nCade anche un'altra condizione. Una notizia nella notte può portare la bici da 100 a 80 € in un colpo, senza passare dai prezzi in mezzo."),
  spiega(("Perché un diritto che oggi non conviene vale qualcosa?",["la bici può ancora salire, e la compreresti al prezzo vecchio","se scende puoi dire di no"]),
   ("Che cosa dicono i due pezzi della formula?",["il primo è quello che puoi ricevere","il secondo è quello che pagherai, visto da oggi"]),
   ("Quale condizione cade per prima, nella realtà?",["l'oscillazione non resta ferma","per esempio: un salto nella notte, o una protezione pagata di più"]),
   ("Bici da 50 €, prezzo fissato 55 €, sei mesi, tasso 3%, oscillazione 25%. Quanto vale la call?",r"d_1=\dfrac{\ln(50/55)+(0{,}03+0{,}03125)\times0{,}5}{0{,}25\times\sqrt{0{,}5}}","1,95 €",
    "Ecco come si fa. Alla fine usi due rettangoli: immagina che siano alti 0,3902 e 0,3802.\n#mezzo anno|6 ÷ 12|0,5\n#i 55 €, visti da oggi|55 ÷ e^(0,03 × 0,5)|54,18 €\n#il vantaggio di oggi|ln(50 ÷ 55)|−0,0953\n#metà del quadrato di 25%|0,25^2 ÷ 2|0,03125\n#l'oscillazione in mezzo anno|0,25 × 0,5^0,5|0,1768\n#per il primo peso|(−0,0953 + (0,03 + 0,03125) × 0,5) ÷ 0,1768|−0,3658\n#per il secondo|−0,3658 − 0,1768|−0,5426\n#il primo peso|0,5 − 0,3658 × 0,3902|0,3573\n#il secondo peso|0,5 − 0,5426 × 0,3802|0,2937\n#la call|50 × 0,3573 − 54,18 × 0,2937|1,95 €\nOggi mancano 5 € perché convenga. Per questo costa così poco."))],
 adesso="Un diritto che oggi non rende niente può valere 10 €.",scena=[['bici','oggi 100 €'],['biglietto','quanto vale?',1]],serve="De1.6.2",
 vero="Cerca il prezzo di un'opzione su un'azienda che conosci. Confronta quella che scade tra un mese con quella che scade tra sei: quanto costa in più il tempo?",
 fonti=[BS73,NOBEL])
ck(alta(1.265718),.31381,.000006); ck(alta(1.465718),.29244,.000006); ck(alta(.760479),.36361,.000006); ck(alta(1.060479),.33526,.000006)
ck(alta(.3658),.3902,.00006); ck(alta(.5427),.3802,.00006)

# ------------------------------------------------------------------ 2. i due pesi
ck(bs(101,100,.05,.2,1)-bs(100,100,.05,.2,1),.65); ck(Phi((math.log(1.01)+.07)/.2),.6553,.00006); ck(100*Phi(.35)*math.exp(.05)/Phi(.15),119.63); ck(bs(110,100,.05,.2,1)-bs(100,100,.05,.2,1),7.21); ck(Phi(.3),.62)
ck(alta(1.261608),.31425,.000006); ck(alta(1.061608),.33515,.000006); ck(alta(.765718),.36316,.000006); ck(alta(.965718),.34473,.000006); ck(2*bs(100,100,.05,.2,1),20.90)
for s,v in((160,3.72),(180,10.18),(200,20.9),(220,35.33),(240,52.34)): ck(bs(s,200,.05,.2,1),v)
L('De2',2,2,
 stima("Hai il diritto di comprare una bici a 100 € tra un anno. Oggi la bici costa 100 € e il diritto vale 10,45 €. Il tasso è il 5% e il prezzo si muove di circa il 20% l'anno. All'improvviso la bici rincara di 1 €.","Di quanti centesimi sale il diritto?",0,100,5,65,10,"centesimi",
  "Di circa 65 centesimi. L'euro intero lo guadagna solo chi la bici ce l'ha già."),
 guarda(fig('linee',x=[60,140],y=[0,46],s=[["","n","max(x-100,0)"],["","g",[[84,.26],[126,27.01]]],["","m","bs(x,100,0.05,0.2,1)"]],punti=[[100,2,"{y|e2}"]],xl=[[60,"60 €"],[100,"bici a 100 €"],[140,"140 €"]],leg=[['m','quanto vale oggi il diritto'],['g','come si muoverebbero 0,64 di bici'],['n','quanto varrebbe se scadesse subito']]),None,None),
 fai('disegna',"","","",disegna=dict(x=["160 €","180 €","200 €","220 €","240 €"],veri=[3.72,10.18,20.90,35.33,52.34],noti=1,min=0,max=60,step=1,u="e0",vicino=5)),
 domanda("Una **call** è il diritto di comprare un'azione a un prezzo fissato oggi. Quella di Nora ha il primo peso a 0,62 e il secondo a 0,52. Che cosa le puoi dire?",
  [("La userà 62 volte su 100","-"),("La call sale di circa 6 centesimi, se l'azione sale di 10",1),("La call sale di circa 5 centesimi, se l'azione sale di 10","-")],"-","-"),
 nome("Delta","-",
  [("con i numeri",r"1\text{ €}\times\A{0{,}64}=0{,}64\text{ €}"),("con le lettere",r"\A{\Delta}=\B{N(d_1)}=0{,}64"),("il secondo peso",r"\C{N(d_2)}=0{,}56")],
  [(r"\Delta","si legge «delta»: quanta bici c'è già dentro il diritto"),("N(d_1)","il primo peso della formula: 0,6368"),("N(d_2)","il secondo peso: 0,5596. Quanto è probabile usare il diritto, nel mondo del modello")],conto="Sale di",
  esame=[("delta di un'opzione","option delta"),("copertura in delta: tenere azioni per non sentire i piccoli movimenti","delta hedging"),("probabilità neutrale al rischio","risk-neutral probability"),("gamma: quanto cambia il delta quando il prezzo si muove di 1 €","option gamma")],
  libri=(r"\Delta=\dfrac{\partial C}{\partial S}=N(d_1)",r"si legge «derivata di C rispetto a S»: di quanto cambia C se S cambia di pochissimo e tutto il resto sta fermo")),
 piana=d3("Il **delta** dice quanta azione c'è dentro un diritto di comprare. Il tuo ha delta 0,40. L'azione sale di 1 €. Di quanto sale il diritto, più o meno?",[("Di 40 centesimi",1),("Di 1 €","-"),("Di 60 centesimi","-")],"-","-"),
 tosta=d3("Hai venduto dieci call: se le azioni salgono, sei tu che perdi. Ogni call è su un'azione sola, e ha delta 0,60. Quante azioni compri per non sentire i piccoli movimenti?",
  [("6",1),("10","-"),("4","-")],"-","-"),
 fondo=[perche("Perché delta è proprio il primo peso?",["tutte le condizioni della lezione prima","si muove solo il prezzo della bici, e di pochissimo"],
   [(r"C=S\,N(d_1)-Ke^{-rT}N(d_2)","parti dalla formula"),
    (r"\dfrac{\partial C}{\partial S}=N(d_1)+\dfrac{S\,\varphi(d_1)-Ke^{-rT}\varphi(d_2)}{S\sigma\sqrt T}","muovi \\(S\\) di pochissimo: cambiano anche i due pesi. \\(\\varphi\\) (si legge «fi») è l'altezza della curva a campana in quel punto"),
    (r"S\,\varphi(d_1)=Ke^{-rT}\varphi(d_2)","sopra la frazione ci sono due pezzi uguali, che si annullano"),
    (r"\Delta=\dfrac{\partial C}{\partial S}=N(d_1)","resta solo il primo peso")],
   "I due pezzi uguali, con i nostri numeri. Prova con 3,1416 al posto di pi greco.\n#altezza al centro|1 ÷ (2 × 3,1416)^0,5|0,3989\n#altezza a 0,35|0,3989 × e^(−0,35^2 ÷ 2)|0,3752\n#altezza a 0,15|0,3989 × e^(−0,15^2 ÷ 2)|0,3944\n#il primo pezzo|100 × 0,3752|37,52\n#il secondo pezzo|95,12 × 0,3944|37,52\n#la differenza|37,52 − 37,52|0",
   "Se la bici costa tantissimo, delta si avvicina a 1 e il diritto si muove come la bici. Se costa pochissimo, si avvicina a 0."),
  quandono("Quando 0,64 non basta","Delta vale per movimenti piccoli. Con quelli grandi sbaglia, perché cambia mentre il prezzo si muove. Quanto cambia si chiama **gamma**.",
   [("La bici sale di 10 €: secondo delta","#il diritto sale di|10 × 0,6368|6,37 €"),
    ("La bici sale di 10 €: con la formula, a 110 €","Immagina due rettangoli alti 0,3578 e 0,3743.\n#per il primo peso|(ln(110 ÷ 100) + 0,05 + 0,02) ÷ 0,20|0,82655\n#per il secondo|(ln(110 ÷ 100) + 0,05 − 0,02) ÷ 0,20|0,62655\n#il primo peso|0,5 + 0,82655 × 0,3578|0,79574\n#il secondo peso|0,5 + 0,62655 × 0,3743|0,73452\n#il diritto|110 × 0,79574 − 95,12 × 0,73452|17,66 €\n#sale di|17,66 − 10,45|7,21 €"),
    ("Quanto è probabile che la bici finisca sopra 100 €, nel modello","#il secondo peso|0,5 + 0,15 × 0,3974|56%"),
    ("Lo stesso, se la bici cresce in media dell'8% l'anno","Al posto del 5% c'è l'8%. Immagina un rettangolo alto 0,3930.\n#quanto è in vantaggio|(0,08 − 0,02) ÷ 0,20|0,3\n#la probabilità|0,5 + 0,3 × 0,3930|62%")],
   "Il secondo peso non è una previsione. Il modello fa i conti in un mondo dove tutti si accontentano del 5%, anche per una cosa rischiosa.\nNel caso piccolo della lezione il pezzo di bici della copia è 0,5 e il primo peso è 0,6. Sono due numeri diversi perché il prezzo si muove una volta sola. Con tanti movimenti piccoli si avvicinano, e nella formula diventano lo stesso."),
  spiega(("Che cosa vuol dire delta 0,64?",["per ogni euro di rialzo piccolo, il diritto sale di 64 centesimi","è come avere già 0,64 di bici"]),
   ("Perché il secondo peso è più piccolo del primo?",["il secondo conta solo quanto è probabile pagare","il primo conta anche che, quando usi il diritto, la bici vale tanto"]),
   ("Quando 0,56 non è la probabilità vera?",["quando la bici in media cresce più del tasso, o meno","il modello non prevede: serve a dare un prezzo"]),
   ("Bici a 90 €, prezzo fissato 100 €. Un euro tra un anno ne vale 0,90 oggi. I pesi sono 0,55 e 0,45. Quanto vale la call?",r"90\times0{,}55-100\times0{,}90\times0{,}45","9 €",
    "Ecco come si fa.\n#quello che puoi ricevere|90 × 0,55|49,50 €\n#i 100 €, visti da oggi|100 × 0,90|90 €\n#quello che pagherai|90 × 0,45|40,50 €\n#la call|49,50 − 40,50|9 €\nL'errore più comune è moltiplicare per 0,90 anche i 90 € della bici. Ma quelli sono già euro di oggi."))],
 adesso="Un diritto si muove come un pezzo di bici.",scena=[['biglietto','10,45 €'],['bici','+1 €',1]],serve="De2.2.1",
 vero="Nella pagina di un'opzione vera cerca la voce «delta». Se è vicina a 1, si muove quasi come l'azione. Se è vicina a 0, quasi non la sente.",
 fonti=[BS73])
ck(alta(.3),.3930,.00006)

# ------------------------------------------------------------------ 3. dall'albero alla formula
for n,v in((1,12.16),(2,9.54),(3,11.04),(4,9.97),(100,10.43)): ck(crr(100,100,.05,.2,1,n),v)
ERR=[round(100*(crr(100,100,.05,.2,1,n)-bs(100,100,.05,.2,1))) for n in(1,2,3,4,10,20,50,100)]; assert ERR==[171,-91,59,-48,-20,-10,-4,-2],ERR
ck(.5378**4,.08365,.00001); F50=bs(50,50,.05,.3,1); ck(F50,7.12); ck(crr(50,50,.05,.3,1,1),8.48); assert abs(crr(50,50,.05,.3,1,28)-F50)>.05>abs(crr(50,50,.05,.3,1,29)-F50); assert all(abs(crr(50,50,.05,.3,1,n+2)-F50)<abs(crr(50,50,.05,.3,1,n)-F50) for n in range(1,39))
L('De2',2,3,
 scommetti("Hai il diritto di comprare una bici da 100 € allo stesso prezzo, tra un anno. La formula dice che vale 10,45 €. Se invece in un anno il prezzo si muovesse una volta sola, in su o in giù, varrebbe 12,16 €. Il tasso è il 5%, l'oscillazione il 20%.","E con cento movimenti più piccoli?",
  ["12,16 €: in un anno si muove uguale","10,43 €: quasi la formula","Più di 13 €: rischia di più"],1,
  "10,43 €. Più movimenti metti, più ti avvicini a quello che dice la formula.",esito="Vale"),
 guarda(fig('albero',livelli=[[["100 €","9,54"]],[["115,19 €","17,66"],["86,81 €","0"]],[["132,69 €","32,69"],["100 €","0"],["75,36 €","0"]]],nota="In alto il prezzo della bici, in basso quanto vale il diritto in quel momento."),None,None),
 fai('dimostra',"","","",
  leva=dict(comandi=[dict(id='n',nome="Quanti bivi in un anno",min=1,max=40,step=1,da=1,u='bivio|bivi')],
   calc=dict(p="exp(0.3/rad(n))",q="(exp(0.05/n)-1/p)/(p-1/p)",v="exp(-0.05)*somma(j,0,n,exp(somma(k,1,j,ln((n-k+1)/k)))*q^j*(1-q)^(n-j)*max(50*p^(2*j-n)-50,0))",e="arr(100*v)-arr(100*bs(50,50,0.05,0.3,1))"),
   val=[["Il diritto vale","v","e2"],["Lontano dalla formula","abs(e)","centesimo|centesimi"]],ok="abs(e)<5",a=29,
   fig=fig('linee',x=[1,40],y=[6.2,8.8],s=[["","a",[[n,round(crr(50,50,.05,.3,1,n),4)] for n in range(1,41)]]],yl=[[round(F50,4),""]],punti=[["n",0,"{y|e2}"]],xl=[[1,"1 bivio"],[40,"40 bivi"]],leg=[["a","quanto vale con l'albero"],["n","linea tratteggiata: la formula, 7,12 €"]]))),
 domanda("Un anno si può dividere in uno, due o tre bivi. Il diritto di comprare la bici a 100 € vale prima 12,16 €, poi 9,54 €, poi 11,04 €. La bici parte da 100 € e si muove del 20% l'anno. Perché il valore salta?",
  [("Ogni bivio in più rende la bici più rischiosa","-"),("I prezzi finali sono pochi, e aggiungerne uno cambia tutto",1),("A ogni prova la bici parte da un prezzo diverso","-")],"-","-"),
 nome("Modello binomiale","-",
  [("un bivio",r"12{,}16"),("cento bivi",r"10{,}43"),("senza fine",r"\A{10{,}45}"),("con le lettere",r"\A{C}=\B{S}\,N(d_1)-\C{Ke^{-rT}}N(d_2)")],
  [("C","quanto vale oggi il diritto"),("S","quanto costa la bici oggi: 100 €"),("Ke^{-rT}","il prezzo fissato, visto da oggi: 95,12 €"),("N(d_1),\\,N(d_2)","i due pesi della formula: 0,6368 e 0,5596")],conto="Sono",
  fig=fig('colonne',x=["1","2","3","4","10","20","50","100"],s=[["","a",ERR]],et='n0',leg=[['a','l’albero dà un po’ di più'],['c','l’albero dà un po’ di meno']],tit="Di quanti centesimi sbaglia l’albero, per ogni numero di bivi"),
  esame=[("modello binomiale","binomial model, or Cox-Ross-Rubinstein"),("probabilità neutrali al rischio","risk-neutral probabilities"),("portafoglio di replica: la copia","replicating portfolio"),("assenza di arbitraggio: nessuno guadagna a colpo sicuro","no arbitrage")],
  libri=(r"C=e^{-r\,\Delta t}\,[\,qC_u+(1-q)C_d\,]",r"è il conto di un bivio. \(C_u\) e \(C_d\) sono quanto vale il diritto se sale (up) e se scende (down), q è il peso della salita e \(\Delta t\) la durata del bivio")),
 piana=d3("Un'azione costa 100 €. Tra un anno può costare 110 o 90 €. Il diritto di comprarla a 100 € varrà 10 € oppure niente. Quanta azione serve per copiarlo?",[("Mezza",1),("Una intera","-"),("Un decimo","-")],"-","-"),
 tosta=d3("Un'azione costa 40 €. Tra un anno ne costerà 50 o 30. Gli interessi sono zero. Per Marco salirà 9 volte su 10, per Nora 5 volte su 10. Quanto vale il diritto di comprarla a 40 €?",
  [("5 € per tutti e due",1),("9 € per Marco, 5 € per Nora","-"),("10 € per Marco, 5 € per Nora","-")],"-","-"),
 fondo=[perche("Un bivio, senza scommettere",["a ogni bivio il prezzo può fare solo due cose","puoi comprare anche un pezzo di bici e farti prestare soldi al 5%","due cose che danno sempre gli stessi soldi costano uguale"],
   [(r"122{,}14\,\Delta-1{,}0513\,B=22{,}14","la bici sale. Un pezzo \\(\\Delta\\) di bici, meno il prestito \\(B\\) da restituire, deve dare quanto il diritto. Al 5%, contato in ogni istante, per ogni euro ne restituisci \\(e^{0{,}05}=1{,}0513\\)"),
    (r"81{,}87\,\Delta-1{,}0513\,B=0","la bici scende: deve restare zero"),
    (r"\Delta=\dfrac{22{,}14}{122{,}14-81{,}87}=0{,}5498","togli la seconda riga dalla prima: il prestito sparisce"),
    (r"B=\dfrac{81{,}87\,\Delta}{1{,}0513}=42{,}82","trovi il prestito dalla seconda riga"),
    (r"C=100\,\Delta-B=12{,}16","ecco quanto spendi oggi per avere la stessa cosa")],
   "La copia dà gli stessi soldi del diritto, in tutti e due i casi.\n#se la bici sale|122,14 × 0,5498 − 45,01|22,14 €\n#se la bici scende|81,87 × 0,5498 − 45,01|0 €\nPerché con due bivi il movimento si moltiplica per una radice: quando i movimenti non dipendono l'uno dall'altro, si sommano i loro quadrati.\n#i quadrati di due movimenti|0,14142^2 + 0,14142^2|0,04\n#la radice è l'oscillazione dell'anno|0,04^0,5|0,20",
   "Rifai il conto a ogni bivio, con movimenti sempre più piccoli, di \\(\\sigma\\sqrt{T/n}\\). Quando i bivi \\(n\\) crescono senza fine, il numero delle salite segue la curva a campana. I prezzi no: non vanno mai sotto zero, e le salite li spingono più in là delle discese. Rifacendo la media trovi la formula di Black e Scholes."),
  quandono("Con tre strade la copia non riesce","Aggiungi una terza possibilità: tra un anno la bici può costare anche 110 €. Il diritto di comprarla a 100 € ti darebbe 10 €. La copia è sempre quella: 0,5498 di bici, e 45,01 € da restituire.",
   [("Con la bici a 110 €, il diritto","#ti dà|110 − 100|10 €"),("Con la bici a 110 €, la copia","#ti dà|110 × 0,5498 − 45,01|15,47 €")],
   "Con una bici e un prestito fai tornare due casi, non tre. L'albero con due strade funziona perché puoi aggiustare la copia a ogni bivio.\nNella realtà cade prima un'altra condizione: il prezzo non si muove sempre allo stesso modo. Ci sono mesi calmi e giorni di salti."),
  spiega(("Che cosa vuol dire copiare un diritto?",["tenere un pezzo di bici e un prestito","avere gli stessi soldi sia se sale sia se scende"]),
   ("Perché non serve sapere quanto è probabile che la bici salga?",["la copia funziona in tutti e due i casi","se costassero diverso, qualcuno guadagnerebbe a colpo sicuro","quello che la gente si aspetta è già dentro il prezzo di oggi della bici"]),
   ("Quando la copia non riesce?",["quando il prezzo può fare più di due cose","quando salta e non fai in tempo ad aggiustarla"]),
   ("Una bici da 50 € può andare a 60 o a 45 €. Prezzo fissato 50 €, tasso zero. Quanto vale la call con un bivio?",r"\Delta=\tfrac{10}{15},\quad B=45\,\Delta=30,\quad C=50\,\Delta-30","3,33 €",
    "Ecco come si fa.\n#il diritto cambia di|(60 − 50) − 0|10 €\n#la bici cambia di|60 − 45|15 €\n#quanta bici|10 ÷ 15|0,6667\n#il prestito|45 × 0,6667|30 €\n#la call|50 × 0,6667 − 30|3,33 €\nAnche qui nessuno ti ha detto quanto è probabile che salga."))],
 adesso="Tanti piccoli bivi, messi in fila, fanno la formula.",scena=[['dadi','su o giù'],['bici','100 €',1]],serve="De2.2.2",
 vero="Prendi un foglio e disegna tre bivi per un prezzo che conosci, sempre con lo stesso movimento in su e in giù. Poi conta in quanti punti puoi finire, e con quante strade. Se trovi 4 punti e 8 strade, è giusto.",
 fonti=[CRR79,BS73])

# ---- l'ingresso del capitolo e le consegne degli esercizi
racconto('De2',2,"Alla balera il prezzo di una bici cambia di continuo. Più si muove, più vale il diritto di comprarla a 100 € tra un anno. Rally vuole sapere quanto.",
 ["dire quanto vale il diritto di comprare a un prezzo deciso oggi","leggere i due pezzi della formula più famosa","passare da un albero di bivi alla formula"])
consegna('De2-2-1',"Alza l'oscillazione finché il diritto vale più di 9 €","Una bici costa 60 €. Hai il diritto di comprarla a 60 € tra un anno, con il tasso al 3%. Circa due volte su tre il prezzo resta dentro il ventaglio.","il diritto vale più di 9 €")
consegna('De2-2-2',"Trascina i pallini: quanto vale il diritto, se la bici cambia prezzo?","Una bici costa 200 €. Il diritto di comprarla a 200 € tra un anno vale 20,90 €. Se la bici scende a 160 €, vale 3,72 €: quel punto è già a posto. Sposta i quattro pallini gialli dove pensi tu, poi premi il tasto e guarda la curva vera.")
consegna('De2-2-3',"Aggiungi bivi finché l'albero arriva a meno di 5 centesimi dalla formula","Una bici costa 50 € e si muove del 30% l'anno, con il tasso al 5%. Per il diritto di comprarla a 50 € la formula dice 7,12 €.","meno di 5 centesimi dalla formula")
