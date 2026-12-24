"""Nu2, capitolo 1, «Cosa spiega un rendimento?». La sala dei pesi."""
from scrivi import *
ck(1.2*2+.3*-1,2.1); ck(2.4-2.1,.3); ck(1.1*3+.5*2,4.3); ck(4-4.3,-.3); ck(8*4,32); ck(40-32,8); ck(.8*5,4); ck(1.2+.3*.5,1.35); ck(4.6-.9*4-.5*1,.5)
L('Nu2',1,1,
 scommetti("Il mercato fa +2%. Il fondo di Dario fa +2,4%. Però di solito si muove il 20% più del mercato, e segue per tre decimi un settore che ha perso l'1%.","Quanto di quel 2,4% è bravura di Dario?",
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
  [("r","quanto ha reso il fondo"),(r"\alpha","quello che resta: bravura, o fortuna"),(r"\beta_m","quanto segue il mercato"),(r"\beta_s","quanto segue il settore, a mercato fermo")],"Il fondo sembrava avanti di 0,4. Tolto il settore, che andava male, la sua parte è 0,3."),
 piana=d3("Il mercato fa +5%. Un fondo lo segue 0,8 volte, e fa +4%. Quanto ci ha messo il gestore?",[("Niente",1),("−1%: ha reso meno del mercato","Rischia meno del mercato, quindi doveva rendere meno: 4%."),("4%","I 4 punti arrivano tutti dal mercato.")],"0,8 × 5 fa 4. Era già tutto lì."),
 tosta=d3("Un'analista toglie il settore dal conto e tiene solo il mercato. Settore e mercato di solito salgono insieme. Che cosa succede al peso del mercato?",[("Cresce: si prende il merito del settore",1),("Resta 1,2: il mercato è sempre quello","Il mercato sì. Ma adesso nel suo peso finisce anche quello che faceva il settore."),("Scende: c'è una causa in meno","Il settore spingeva nella stessa direzione: il suo merito passa al mercato.")],
  "Si chiama variabile omessa. Se il settore si muove di 0,5 quando il mercato si muove di 1, il peso diventa 1,2 + 0,3 × 0,5 = 1,35.","Quando il mercato sale, che cosa fa di solito il settore?"),
 fondo=[perche("Che cosa succede se dimentichi una causa?",["le cause vere sono due, x e z","nel conto metti solo x"],
   [(r"y=\beta\,x+\gamma\,z+e","la verità: due cause e un po' di caso"),(r"z=\delta\,x+v","quando x si muove di 1, z si muove di δ"),(r"y=(\beta+\gamma\,\delta)\,x+(\gamma\,v+e)","metti la seconda nella prima"),(r"\hat\beta\to\beta+\gamma\,\delta","il peso che leggi ha dentro anche z")],
   "β = 1,2, γ = 0,3 e δ = 0,5: leggi 1,35 invece di 1,2.","Se x e z non hanno niente in comune δ = 0, e dimenticare z non rovina il peso di x."),
  quandono("Quando quello che resta non è bravura","",
   [("Manca una causa importante","il suo merito finisce addosso a chi c'è"),("Pochi mesi di dati","0,3 può essere fortuna: serve anche il suo margine d'errore"),("Il fondo ha cambiato stile","i pesi di ieri non valgono più, e il resto non vuol dire niente"),("Due cause quasi uguali","i pesi ballano: è la prossima casa")],
   "Quello che resta è bravura solo se nel conto hai messo tutto il resto."),
  spiega(("Che cosa dice il peso di una causa?",["quanto cambia il risultato se lei si muove di uno","con le altre cause ferme"]),
   ("Perché battere il mercato non basta?",["chi rischia di più sale di più da solo","si toglie quello che chiunque avrebbe preso"]),
   ("Quando il conto sbaglia?",["quando manca una causa che si muove con le altre","quando i dati sono pochi"]),
   ("Il mercato fa +4%, il settore +1%. Un fondo li segue 0,9 e 0,5 volte, e fa 4,6%. Quanto resta?",r"4{,}6-0{,}9\times4-0{,}5\times1","0,5%","3,6 dal mercato e 0,5 dal settore."))],
 adesso="Prima tolgo quello che chiunque avrebbe preso. Poi parlo di bravura.",scena=[['grafico','il fondo +2,4%'],['bilancia','il mercato +2%',1]],serve="Nu1.10.2",
 vero="Apri la scheda di un fondo e cerca la parola «beta». Se è più di 1, una parte di quello che rende in più è solo rischio in più.")

R2c=lambda r,n,k:1-(1-r)*(n-1)/(n-k-1)
ck(R2c(.60,30,3),.55,.005); ck(R2c(.61,30,8),.46,.005); ck(29/26,1.1154,.0001); ck(1-.4*21/26,.677,.001); ck(.4/26,.0154,.0001); ck(R2c(.72,30,8),.613,.001); ck(R2c(.5,25,4),.40)
vec=lambda x:1-.4*(26-x)/26; s2=.4*29/26; nuo=lambda x:1-s2*31*28/(30*(25-x))
ck(vec(0),.60); ck(vec(13),.80); ck(nuo(0),.48,.005); assert nuo(12)>0>nuo(13)
L('Nu2',1,2,
 stima("Un modello usa tre informazioni per spiegare il prezzo di trenta case, e ne spiega il 60%. Ne aggiungi cinque a caso: la targa del venditore, il suo numero di scarpe…","Quanto spiega adesso, di quei trenta prezzi?",0,100,1,61,3,"%",
  "Il 61%. Sui prezzi che ha già visto, nessuna informazione sembra inutile. È questo il trucco.",esito="Spiega il"),
 guarda(fig('linee',x=[0,20],s=[["","n",[[x,100*vec(x)] for x in range(0,21)]],["","c",[[x,max(-5,100*nuo(x))] for x in range(0,21)]]],y=[-5,100],yl=[["0","niente"]],xl=[["0","nessuna"],["20","20 colonne inutili"]],leg=[['n','sulle case già viste'],['c','su case nuove, in media']]),
  "La linea grigia sale sempre: ogni colonna in più è una manopola da girare per avvicinarsi ai prezzi vecchi. Quella arancione dice quanto indovina su case nuove. Scende da subito.",
  "Vuoi copiare un disegno con dei bastoncini. Con tre fai la forma, con trenta copi anche le macchie di caffè sul foglio. Al disegno dopo le macchie non ci sono.",
  "Il numero di scarpe conta! L'ha detto il modello."),
 fai('leva',"Sempre trenta case, e tre informazioni buone. Aggiungi colonne inutili, una alla volta.","Quante bastano perché sulle case nuove non indovini più niente?",
  "Ne bastano 13. Sulle case vecchie spiega l'80%, su quelle nuove zero. Chi ti mostra solo il primo numero non sta mentendo: sta tacendo.",
  leva=dict(nome="Colonne inutili",min=0,max=20,step=1,da=0,u='n0',calc=dict(v="100*(1-0.4*(26-x)/26)",n="100*(1-0.4*29/26*31*28/(30*(25-x)))"),val=[["Sulle case vecchie","v/100","%0"],["Su case nuove","max(0,n)/100","%0"]],ok="x==13",a=13,
   fig=barre([["Case già viste",[["v",'n']],"{v/100|%0}"],["Case nuove, in media",[["max(0,n)",'c']],"{max(0,n)/100|%0}"]],max="100"))),
 domanda("Per prevedere le vendite di Velonda hai dodici trimestri. Un modello usa dieci informazioni e spiega il 98% del passato. Un altro ne usa due e spiega il 70%. Quale scegli per il prossimo trimestre?",
  [("Quello con due",1),("Quello con dieci: spiega quasi tutto","Con dieci manopole e dodici numeri si copia qualsiasi passato, anche uno inventato."),("La media dei due","Il primo tira a indovinare: mescolarlo peggiora il secondo.")],
  "Dieci manopole per dodici numeri: quante cose restano da spiegare?","98% su dodici dati con dieci informazioni non dice quasi niente. Il 70% con due è molto più difficile da ottenere per caso."),
 nome("R quadro corretto","Un R quadro che toglie punti per ogni informazione usata si dice **corretto**. Sale solo se quella in più vale quello che costa.",
  [("con tre informazioni",r"\A{55\%}=1-\B{0{,}40}\times\dfrac{29}{30-\C{3}-1}"),("con otto",r"\A{46\%}=1-\B{0{,}39}\times\dfrac{29}{30-\C{8}-1}"),("con le lettere",r"\A{\bar R^2}=1-\B{e}\,\dfrac{n-1}{n-\C{k}-1}")],
  [(r"\bar R^2","quanto spiega, corretto"),("e","quello che resta da spiegare: 1 − R²"),("n","quanti casi hai: 30"),("k","quante informazioni usi")],"Il 61% sembrava meglio del 60. Corretto, è sceso da 55 a 46."),
 piana=d3("Aggiungi a un modello un'informazione che non c'entra niente. Sui dati che ha già visto, quanto spiega?",[("Uguale, o un po' di più",1),("Di meno","Non può scendere: al massimo il modello la ignora."),("Niente","Le altre informazioni ci sono ancora.")],"È per questo che il numero, da solo, inganna."),
 tosta=d3("Trenta casi. A usa 3 informazioni e spiega il 60%. B ne usa 8 e spiega il 72%. Corretti, fanno 55 e 61. Che cosa dici?",[("Meglio B, anche dopo la correzione",1),("Meglio A: ne usa cinque di meno","Meno è meglio se spiegano quasi uguale. Qui la multa è già stata tolta, e B resta davanti."),("Sono pari, tolta la multa","6 punti restano, dopo la correzione.")],
  "Non è che più informazioni siano sempre un male. Devono portare più di quanto porterebbe il caso.","La correzione ha già tolto la multa per le cinque in più."),
 fondo=[perche("Perché R quadro non scende mai?",["si cercano i pesi che sbagliano meno sui dati visti","si aggiunge una colonna, con peso c"],
   [(r"S(b,\,0)=S_k","con peso zero sulla colonna nuova torni al modello di prima"),(r"S_{k+1}=\min_{b,\,c}S(b,c)\le S(b,0)","il minimo su più scelte non può essere più alto"),(r"R^2_{k+1}=1-\dfrac{S_{k+1}}{S_0}\ge R^2_k","errori più piccoli, R² più grande"),(r"\mathbb{E}\big[R^2_{k+1}-R^2_k\big]=\dfrac{1-R^2_k}{n-k-1}","quanto regala, in media, una colonna presa a caso")],
   "0,40 diviso 26 fa 1,5 punti a colonna: cinque colonne a caso porterebbero in media dal 60 al 68%. Il 61% è perfino meno del caso, e per questo il corretto scende.","Con tante colonne quanti sono i casi meno uno R² fa 100%, con qualunque numero."),
  quandono("Quando neanche la correzione basta","",
   [("Ne hai provate cento e ne mostri tre","la correzione ne conta tre: le altre novantasette non le vede"),("Vuoi prevedere","si usa AIC, o meglio ancora una prova su dati nuovi"),("Vuoi il modello più semplice","BIC mette multe più alte, quando i dati sono tanti"),("Un modello spiega i prezzi, l'altro i logaritmi","i loro R² non si confrontano")],
   "AIC e BIC fanno lo stesso mestiere: un voto per quanto sbagli, una multa per ogni informazione."),
  spiega(("Che cosa fa la correzione?",["toglie punti per ogni informazione usata","sale solo se quella in più serve davvero"]),
   ("Perché sui dati vecchi niente sembra inutile?",["ogni colonna è una manopola in più","per caso si adatta un po' a quello che è già successo"]),
   ("Quando la correzione non basta?",["quando hai provato molte più cose di quelle che mostri","quando i dati nuovi sono diversi"]),
   ("25 casi, 4 informazioni, R² del 50%. Quanto fa corretto?",r"1-0{,}50\times\dfrac{24}{20}","40%","Dieci punti in meno."))],
 adesso="Sui dati già visti niente sembra inutile. La prova si fa su quelli nuovi.",scena=[['lente','spiega il 60%'],['barattoli','più 5 a caso',1]],serve="Nu1.10.2",
 vero="Quando qualcuno ti dice «il mio modello spiega il 95%», chiedi due numeri: quanti casi aveva, e quante informazioni ha usato.")

# ---- l'ingresso del capitolo e le consegne degli esercizi
racconto('Nu2',1,"Ogni rendimento entra in questa sala e sale sulla bilancia, un pezzo alla volta. Prima il mercato, poi il settore. Quello che resta sul piatto è poco, e tutti lo chiamano bravura.",
 ["separare la bravura dal rischio preso", "accorgerti quando nel conto manca una causa", "capire se un'informazione in più serve davvero"])
consegna('Nu2-1-1',"Calcola quanto è merito del gestore","Il mercato fa +3%, il settore +2%. Il fondo di Nora segue il mercato 1,1 volte e il settore 0,5 volte. Ha fatto +4%.")
consegna('Nu2-1-2',"Aggiungi colonne inutili finché sulle case nuove non indovina più niente","Il modello ha studiato trenta case, con tre informazioni buone. Con ogni colonna inutile sembra più bravo, ma solo sulle case vecchie.","0% sulle case nuove")
