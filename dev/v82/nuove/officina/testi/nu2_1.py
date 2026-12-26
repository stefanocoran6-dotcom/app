"""Nu2, capitolo 1, «Cosa spiega un rendimento?». La sala dei pesi.
L'R² corretto sale quando il t della variabile in più è sopra 1 o sotto −1 (per un gruppo: F sopra 1). Non prova che serva: a una variabile inutile capita circa 32 volte su 100.
La linea grigia della figura e la leva sono la media di tante prove: cinque colonne a caso portano dal 60 al 67,7%. Il 61% del programma è un caso raro: un punto solo, o meno, capita una volta su cento.
La stima accetta da 60 a 68, cioè da «come prima» alla media. Il cursore parte da 60: sulle case già viste non si può scendere.
La domanda usa il 95% e non il 98%: con il 98% l'R² corretto insegnato qui sceglieva il modello con dieci informazioni (78% contro 63%)."""
from scrivi import *
ck(1.2*2+.3*-1,2.1); ck(2.4-2.1,.3); ck(1.1*3+.5*2,4.3); ck(4-4.3,-.3); ck(8*4,32); ck(40-32,8); ck(.8*5,4); ck(1.2+.3*.5,1.35); ck(4.6-.9*4-.5*1,.5); ck(.3*.5,.15); ck(.9*4,3.6); ck(.1/2,.05)
L('Nu2',1,1,
 scommetti("Il mercato fa +2%. Il fondo di Dario fa +2,4%. Però di solito si muove il 20% più del mercato, e segue per tre decimi un settore che ha perso l'1%.","Quanto di quel 2,4% può essere bravura di Dario?",
  ["Tutto: ha battuto il mercato","0,4%, la differenza con il mercato","0,3%"],2,
  "0,3%. Un fondo fatto così avrebbe reso il 2,1% da solo, anche con Dario in vacanza."),
 guarda(fig('cascata',r=[["Mercato, preso 1,2 volte",2.4],["Settore, preso 0,3 volte",-.3],["Quello che resta",.3],["Il fondo di Dario","tot"]],u='n1'),
  "Quando il mercato fa 1, questo fondo fa 1,2. Quindi 2,4 punti arrivano dal mercato. Il settore ne toglie 0,3. Fanno 2,1: quello che manca per arrivare a 2,4 è la sua parte.",
  "Due taxi ti portano in centro. Uno ci mette meno perché ha preso l'autostrada, che costa di più. Prima di dire che guida meglio, togli l'autostrada.",
  "Ha battuto il mercato! Facciamogli una statua."),
 fai('conto',"Un altro mese. Il mercato fa +3%, il settore +2%. Il fondo di Nora segue il mercato 1,1 volte e il settore 0,5 volte. Ha fatto +4%.","Trova la parte del gestore",
  "Ha fatto un punto più del mercato, e la sua parte è −0,3. Con quei rischi doveva rendere il 4,3%.",titolo="Il fondo di Nora",conto=[
   scrivi("Quanti punti arrivano dal mercato?",3.3,"punti","1,1 × 3 = 3,3","Più del mercato, perché rischia di più.","Moltiplica quanto lo segue per quanto ha fatto."),
   scrivi("E dal settore?",1,"punti","0,5 × 2 = 1","Un punto preso senza scegliere niente.","Metà di quello che ha fatto il settore."),
   passo("Quanto doveva rendere, allora?",[("4,3%",1),("3%, come il mercato","Rischia più del mercato: deve rendere di più quando va bene."),("5%, 3 più 2","Li segue in parte, non per intero.")],"3,3 + 1 = 4,3"),
   passo("Ha reso il 4%. Qual è la parte del gestore?",[("−0,3%",1),("+1%, contro il mercato","Quel punto l'ha preso con il rischio in più."),("+4%","Quasi tutto è arrivato da mercato e settore.")],"4 − 4,3 = −0,3")]),
 domanda("Un chiosco cambia insegna, e a luglio vende il 40% in più. Però faceva 8 gradi più di luglio scorso, e ogni grado porta da solo il 4% in più. Quanto può essere merito dell'insegna?",
  [("L'8%",1),("Il 40%: prima l'insegna non c'era","Il caldo c'era. Da solo ne spiega 32."),("Niente, è stato il caldo","Il caldo ne spiega 32 su 40. Ne restano 8.")],
  "Quanto avrebbe venduto in più, con l'insegna vecchia?","8 gradi per 4 fanno 32. Quello che avanza può essere l'insegna, o qualcosa che non hai ancora messo nel conto."),
 nome("Regressione multipla","Dare a ogni causa il suo peso, tenendo **ferme le altre**, si chiama **regressione multipla**.",
  [("il fondo di Dario",r"\A{2{,}4}=\B{0{,}3}+\C{1{,}2}\times2-\D{0{,}3}\times1"),("con le lettere",r"\A{r}=\B{\alpha}+\C{\beta_m}\,r_m+\D{\beta_s}\,r_s")],
  [("r","quanto ha reso il fondo"),(r"\alpha","quello che resta: bravura, o fortuna"),(r"\beta_m","quanto segue il mercato"),(r"\beta_s","quanto segue il settore, a mercato fermo")],"Il fondo sembrava avanti di 0,4. Contati mercato e settore, la sua parte è 0,3.",
  esame=[("regressione lineare multipla","multiple linear regression"),("coefficiente: il peso di una causa, a parità delle altre","partial regression coefficient"),("alfa: quello che resta","alpha"),("distorsione da variabile omessa","omitted variable bias")]),
 piana=d3("Il mercato fa +5%. Un fondo lo segue 0,8 volte, e fa +4%. Quanto ci ha messo il gestore?",[("Niente",1),("−1%: ha reso meno del mercato","Rischia meno del mercato, quindi doveva rendere meno: 4%."),("4%","I 4 punti arrivano tutti dal mercato.")],"0,8 × 5 fa 4. Era già tutto lì."),
 tosta=d3("Un fondo segue il mercato 1,2 volte e il settore 0,3. Un'analista toglie il settore dal conto e tiene solo il mercato. Settore e mercato di solito salgono insieme. Che cosa succede al peso del mercato?",[("Cresce: si prende il merito del settore",1),("Resta 1,2: il mercato è sempre quello","Il mercato sì. Ma adesso nel suo peso finisce anche quello che faceva il settore."),("Scende: c'è una causa in meno","Il settore spingeva nella stessa direzione: il suo merito passa al mercato.")],
  "Si chiama variabile omessa. Se il settore si muove di 0,5 quando il mercato si muove di 1, il peso diventa 1,2 + 0,3 × 0,5 = 1,35.","Quando il mercato sale, che cosa fa di solito il settore?"),
 fondo=[perche("Che cosa succede se dimentichi una causa?",["le cause vere sono due, x e z","nel conto metti solo x","\\(e\\) e \\(v\\) sono caso: non si muovono insieme a x"],
   [(r"y=\beta\,x+\gamma\,z+e","la verità: due cause e un po' di caso"),(r"z=\delta\,x+v","quando x si muove di 1, z si muove di δ"),(r"y=(\beta+\gamma\,\delta)\,x+(\gamma\,v+e)","metti la seconda nella prima"),(r"\hat\beta\to\beta+\gamma\,\delta","il peso che leggi ha dentro anche z")],
   "Mettiamo β = 1,2, γ = 0,3 e δ = 0,5.\n#il peso che leggi|1,2 + 0,3 × 0,5|1,35\nQuello vero è 1,2.","Se x e z non hanno niente in comune δ = 0, e dimenticare z non rovina il peso di x."),
  quandono("Quando quello che resta non è bravura","",
   [("Manca una causa importante","il suo merito finisce addosso a chi c'è"),("Pochi mesi di dati","0,3 può essere fortuna: serve anche il suo margine d'errore"),("Il fondo ha cambiato stile","i pesi di ieri non valgono più, e il resto non vuol dire niente"),
    ("Non hai tolto il **tasso sicuro**","È quello che rende un prestito quasi senza rischi, per esempio allo Stato per tre mesi. Nei conti veri si toglie prima da tutti: fondo, mercato e settore. Mettiamo che in quel mese sia lo 0,2%.\n#il fondo|2,4 − 0,2|2,2\n#il mercato|2 − 0,2|1,8\n#il settore|(−1) − 0,2|−1,2\n#la parte di Dario|2,2 − 1,2 × 1,8 − 0,3 × (−1,2)|0,4\nPrima veniva 0,3. Un decimo al mese, in un anno, fa più di un punto."),("Due cause quasi uguali","i pesi ballano: è la prossima casa")],
   "Quello che resta è bravura solo se nel conto hai messo tutto il resto."),
  spiega(("Che cosa dice il peso di una causa?",["quanto cambia il risultato se lei si muove di uno","con le altre cause ferme"]),
   ("Perché battere il mercato non basta?",["chi rischia di più sale di più da solo","si toglie quello che chiunque avrebbe preso"]),
   ("Quando il conto sbaglia?",["quando manca una causa che si muove con le altre","quando i dati sono pochi"]),
   ("Il mercato fa +4%, il settore +1%. Un fondo li segue 0,9 e 0,5 volte, e fa 4,6%. Quanto resta?",r"4{,}6-0{,}9\times4-0{,}5\times1","0,5%","#dal mercato|0,9 × 4|3,6\n#dal settore|0,5 × 1|0,5\n#resta|4,6 − 3,6 − 0,5|0,5"))],
 adesso="Prima tolgo quello che chiunque avrebbe preso. Poi parlo di bravura.",scena=[['grafico','il fondo +2,4%'],['bilancia','il mercato +2%',1]],serve="Nu1.10.2",
 vero="Apri la scheda di un fondo e cerca la parola «beta». Se è più di 1, una parte di quello che rende in più è solo rischio in più.")

R2c=lambda r,n,k:1-(1-r)*(n-1)/(n-k-1)
ck(R2c(.60,30,3),.55,.005); ck(R2c(.61,30,8),.46,.005); ck(29/26,1.1154,.0001); ck(1-.4*21/26,.677,.001); ck(.4/26,.0154,.0001); ck(R2c(.72,30,8),.613,.001); ck(R2c(.5,25,4),.40)
vec=lambda x:1-.4*(26-x)/26; s2=.4*29/26; nuo=lambda x:1-s2*31*28/(30*(25-x))
ck(vec(0),.60); ck(vec(13),.80); ck(nuo(0),.48,.005); assert nuo(12)>0>nuo(13)
ck(R2c(.60,30,3),.554,.0005); ck(R2c(.61,30,8),.461,.0005); ck(vec(5),.677,.0005); ck(5*.4/26,.077,.0005); ck(10/11,.91,.005); ck(2/11,.18,.005); ck(1-.5*24/20,.40)
def codaF(f,a,b,n=4000):   # quante volte il caso supera f, con a informazioni aggiunte e b dati liberi. Con a = 1 è il quadrato del test t
    x=b/(b+a*f); p,q=b/2,a/2; c=math.exp(math.lgamma(p+q)-math.lgamma(p)-math.lgamma(q)); h=x/n
    return c*h*sum(((i+.5)*h)**(p-1)*(1-(i+.5)*h)**(q-1) for i in range(n))
ck((.72-.60)/5,.024,.0001); ck(.28/21,.0133,.0001); ck(.024/(.28/21),1.8); ck(codaF(2.685,5,21),.05,.0002); ck(codaF(1.8,5,21),.156,.001); ck(codaF(1,5,21),.442,.001); ck(math.erfc(1/math.sqrt(2)),.32,.005); ck(codaF(1,1,25),.327,.001)
ck(1-codaF((.01/5)/(.39/21),5,21),.0106,.0003)   # cinque a caso che portano un punto solo, o meno: una volta su cento
ck(R2c(.95,12,10),.45); ck(R2c(.70,12,2),.633,.0005); assert R2c(.98,12,10)>R2c(.70,12,2)>R2c(.95,12,10); ck(codaF(1.9,10,1),.515,.005)   # dieci a caso su dodici trimestri: il 95% o più, una volta su due
ck(R2c(.44,40,4),.376); ck(R2c(.58,40,9),.454); ck((.14/5)/(.42/30),2); ck(codaF(2.534,5,30),.05,.0002); ck(codaF(2,5,30),.107,.001); ck(codaF(1,5,30),.435,.001)   # la domanda difficile
aic=lambda S,k,n=30:n*math.log(S/n)+2*(k+1); bic=lambda S,k,n=30:n*math.log(S/n)+(k+1)*math.log(n)
ck(aic(40,3),16.6,.05); ck(aic(39,8),25.9,.05); ck(bic(40,3),22.2,.05); ck(bic(39,8),38.5,.05); assert math.log(7)<2<math.log(8)
ck((2.4-.2)-1.2*(2-.2)-.3*(-1-.2),.4)   # lezione 1: la parte di Dario, tolto il tasso sicuro
L('Nu2',1,2,
 stima("Un modello usa tre informazioni per spiegare il prezzo di trenta case, e ne spiega il 60%. Ne aggiungi cinque a caso: la targa del venditore, il suo numero di scarpe…","Quanto spiega adesso, di quei trenta prezzi?",60,100,1,61,7,"%",
  "Il 61%. Sui prezzi che ha già visto, nessuna informazione sembra inutile. È questo il trucco. Quasi sempre cinque a caso portano anche di più: in media si arriva al 68%.",esito="Spiega il"),
 guarda(fig('linee',x=[0,20],s=[["","n",[[x,100*vec(x)] for x in range(0,21)]],["","c",[[x,max(-5,100*nuo(x))] for x in range(0,21)]]],y=[-5,100],yl=[["0","niente"]],xl=[["0","nessuna"],["20","20 colonne inutili"]],leg=[['n','sulle case già viste, in media'],['c','su case nuove, in media']]),
  "La linea grigia sale sempre: ogni colonna in più è una manopola da girare per avvicinarsi ai prezzi vecchi. Quella arancione dice quanto indovina su case nuove. Scende da subito.",
  "Vuoi copiare un disegno con dei bastoncini. Con tre fai la forma, con trenta copi anche le macchie di caffè sul foglio. Al disegno dopo le macchie non ci sono.",
  "Il numero di scarpe conta! L'ha detto il modello."),
 fai('leva',"Sempre trenta case, e tre informazioni buone. Aggiungi colonne inutili, una alla volta.","Quante bastano perché sulle case nuove non indovini più niente?",
  "Ne bastano 13. Sulle case vecchie spiega l'80%, su quelle nuove zero. Chi ti mostra solo il primo numero non sta mentendo: sta tacendo.",
  leva=dict(nome="Colonne inutili",min=0,max=20,step=1,da=0,u='n0',calc=dict(v="100*(1-0.4*(26-x)/26)",n="100*(1-0.4*29/26*31*28/(30*(25-x)))"),val=[["Sulle case vecchie","v/100","%0"],["Su case nuove","max(0,n)/100","%0"]],ok="x==13",a=13,
   fig=barre([["Case già viste",[["v",'n']],"{v/100|%0}"],["Case nuove, in media",[["max(0,n)",'c']],"{max(0,n)/100|%0}"]],max="100"))),
 domanda("Per prevedere le vendite di Velonda hai dodici trimestri. Un modello usa dieci informazioni e spiega il 95% del passato. Un altro ne usa due e spiega il 70%. Quale scegli per il prossimo trimestre?",
  [("Quello con due",1),("Quello con dieci: spiega quasi tutto","Con dieci manopole e dodici numeri si copia quasi qualsiasi passato, anche uno inventato."),("La media dei due","Il primo tira a indovinare: mescolarlo peggiora il secondo.")],
  "Dieci manopole per dodici numeri: quante cose restano da spiegare?","95% su dodici dati con dieci informazioni non dice quasi niente: anche a caso ci si arriva una volta su due. Il 70% con due è molto più difficile da ottenere per caso."),
 nome("R quadro corretto","Un R quadro che toglie punti per ogni informazione usata si dice **corretto**. Sale quando quella in più aiuta più di quanto farebbe, in media, una a caso.",
  [("con tre informazioni",r"\A{55\%}=1-\B{0{,}40}\times\dfrac{29}{30-\C{3}-1}"),("con otto",r"\A{46\%}=1-\B{0{,}39}\times\dfrac{29}{30-\C{8}-1}"),("con le lettere",r"\A{\bar R^2}=1-\B{e}\,\dfrac{n-1}{n-\C{k}-1}")],
  [(r"\bar R^2","quanto spiega, corretto"),("e","quello che resta da spiegare: 1 − R²"),("n","quanti casi hai: 30"),("k","quante informazioni usi")],"Il 61% sembrava meglio del 60. Corretto, è sceso da 55 a 46.",
  esame=[("R quadro corretto","adjusted R-squared"),("coefficiente di determinazione: l'R quadro","coefficient of determination, R-squared"),("gradi di libertà: i dati liberi","degrees of freedom"),("sovradattamento: imparare a memoria i dati vecchi","overfitting")]),
 piana=d3("Aggiungi a un modello un'informazione che non c'entra niente. Sui dati che ha già visto, quanto spiega?",[("Uguale, o un po' di più",1),("Di meno","Non può scendere: al massimo il modello la ignora."),("Niente","Le altre informazioni ci sono ancora.")],"È per questo che il numero, da solo, inganna."),
 tosta=d3("Quaranta casi. A usa 4 informazioni e spiega il 44%. B ne aggiunge altre 5, e spiega il 58%. Corretti, fanno 38 e 45. Con questi numeri, per fidarsi si chiede che le aggiunte aiutino almeno 2,5 volte il caso. Che cosa dici?",[("B è avanti, ma può essere ancora il caso",1),("Meglio B: la correzione lo prova","Il corretto sale appena le aggiunte superano l'aiuto medio del caso. Non basta per fidarsi."),("Meglio A: ne usa cinque di meno","Usarne di meno non prova che le altre cinque siano inutili.")],
  "Il corretto è salito, ma le cinque aiutano solo 2 volte il caso. Servono più casi, o casi nuovi.","Quanto porta in più ognuna delle cinque? E quanto ne porterebbe, in media, una a caso?"),
 fondo=[perche("Perché R quadro non scende mai, e quando sale quello corretto?",["si cercano i pesi che sbagliano meno sui dati visti","si aggiunge una colonna, con peso c","t è il **test t** della colonna nuova: il suo peso, diviso il suo margine d'errore"],
   [(r"S(b,\,0)=S_k","con peso zero sulla colonna nuova torni al modello di prima"),(r"S_{k+1}=\min_{b,\,c}S(b,c)\le S(b,0)","il minimo su più scelte non può essere più alto"),(r"R^2_{k+1}=1-\dfrac{S_{k+1}}{S_0}\ge R^2_k","errori più piccoli, R² più grande"),(r"\mathbb{E}\big[R^2_{k+1}-R^2_k\big]=\dfrac{1-R^2_k}{n-k-1}","quanto regala, in media, una colonna presa a caso"),(r"\bar R^2=1-\dfrac{S/(n-k-1)}{S_0/(n-1)}","quello corretto divide ogni errore per i suoi dati liberi. Sale solo se S/(n − k − 1) scende"),(r"t^2=\dfrac{S_k-S_{k+1}}{S_{k+1}/(n-k-2)}","il quadrato di t: quanto toglie la colonna nuova, diviso l'errore che resta per ogni dato libero"),(r"\bar R^2_{k+1}>\bar R^2_k\ \Longleftrightarrow\ t^2>1","metti insieme le ultime due: il corretto sale solo se t è sopra 1 o sotto −1")],
   "Nella spiegazione le cinque colonne aggiungono un punto. A caso, in media, ne aggiungono di più: per questo il corretto scende.\n#quanto aggiungono qui|61% − 60%|1%\n#cinque a caso, in media|5 × (100% − 60%) ÷ 26|7,7%\nE quanto spesso una colonna inutile lo fa salire? Con tanti dati il suo t segue la campana. Immagina la campana, con il 68% dei casi tra −1 e 1.\n#fuori da −1 e 1|100% − 68%|32%\nCirca 32 volte su 100 il corretto sale, e la colonna non serve a niente.","Con tante colonne quanti sono i casi meno uno R² fa 100%, con qualunque numero."),
  quandono("Quando neanche la correzione basta","",
   [("Il corretto è salito","non è una prova: basta un t sopra 1, o sotto −1. Per dire che una colonna serve, di solito si chiede un t sopra 2, o sotto −2"),("Ne hai provate cento e ne mostri tre","la correzione ne conta tre: le altre novantasette non le vede"),("Vuoi prevedere","si usa **AIC**, o meglio ancora una prova su dati nuovi"),("Vuoi il modello più semplice","si usa **BIC**: da 8 casi in su la sua multa è più alta di quella di AIC"),
    ("AIC e BIC, con le lettere","\\(AIC=n\\ln\\frac{S}{n}+2(k+1)\\)\n\\(BIC=n\\ln\\frac{S}{n}+(k+1)\\ln n\\)\nS è l'errore del modello: la somma degli sbagli, ognuno al quadrato. n sono i casi e k le informazioni. ln è un tasto della calcolatrice, il **logaritmo**. Vince il numero più basso.\nProva con le trenta case. Mettiamo che ci sia 100 da spiegare: con 3 informazioni resta un errore di 40, con 8 di 39.\n#AIC, con 3 informazioni|30 × ln(40 ÷ 30) + 2 × 4|16,6\n#AIC, con 8 informazioni|30 × ln(39 ÷ 30) + 2 × 9|25,9\n#BIC, con 3 informazioni|30 × ln(40 ÷ 30) + 4 × ln(30)|22,2\n#BIC, con 8 informazioni|30 × ln(39 ÷ 30) + 9 × ln(30)|38,5\nTutti e due scelgono il modello con 3, come l'R quadro corretto."),
    ("Un modello spiega i prezzi, l'altro il logaritmo dei prezzi","misurano due cose diverse: i loro R² non si confrontano")],
   "AIC e BIC fanno lo stesso mestiere: un voto per quanto sbagli, una multa per ogni informazione."),
  spiega(("Che cosa fa la correzione?",["toglie punti per ogni informazione usata","sale quando quella in più aiuta più di una a caso, in media: non è una prova"]),
   ("Perché sui dati vecchi niente sembra inutile?",["ogni colonna è una manopola in più","per caso si adatta un po' a quello che è già successo"]),
   ("Quando la correzione non basta?",["quando hai provato molte più cose di quelle che mostri","quando i dati nuovi sono diversi"]),
   ("25 casi, 4 informazioni, R² del 50%. Quanto fa corretto?",r"1-0{,}50\times\dfrac{24}{20}","40%","#dati liberi|25 − 4 − 1|20\n#da spiegare|100% − 50%|50%\n#corretto|1 − 50% × 24 ÷ 20|40%\nDieci punti in meno."))],
 adesso="Sui dati già visti niente sembra inutile. La prova si fa su quelli nuovi.",scena=[['lente','spiega il 60%'],['barattoli','più 5 a caso',1]],serve="Nu1.10.2",
 vero="Quando qualcuno ti dice «il mio modello spiega il 95%», chiedi due numeri: quanti casi aveva, e quante informazioni ha usato.")

# ---- l'ingresso del capitolo e le consegne degli esercizi
racconto('Nu2',1,"Ogni rendimento entra in questa sala e sale sulla bilancia, un pezzo alla volta. Prima il mercato, poi il settore. Quello che resta sul piatto è poco, e tutti lo chiamano bravura.",
 ["separare la bravura dal rischio preso", "accorgerti quando nel conto manca una causa", "capire se un'informazione in più serve davvero"])
consegna('Nu2-1-1',"Calcola quanto è merito del gestore","Il mercato fa +3%, il settore +2%. Il fondo di Nora segue il mercato 1,1 volte e il settore 0,5 volte. Ha fatto +4%.")
consegna('Nu2-1-2',"Aggiungi colonne inutili finché sulle case nuove non indovina più niente","Il modello ha studiato trenta case, con tre informazioni buone. Con ogni colonna inutile sembra più bravo, ma solo sulle case vecchie.","0% sulle case nuove")
