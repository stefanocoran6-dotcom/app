"""Nu2, capitolo 2, «Quando il modello mente». Il tendone delle illusioni.
Lezione 1: tutti i numeri del gioco escono dalle dodici case qui sotto, rifacendo il modello senza una casa alla volta.
Lezione 2: (1 − ρ) ÷ (1 + ρ) vale per una **media**. Per la pendenza di una retta conta anche quanto si trascina la causa: se non si trascina, il margine di prima va quasi bene. Si usano gli errori standard di Newey e West."""
from scrivi import *
import numpy as np
ck(1/(1-.99**2),50.25,.01); ck(math.sqrt(50.25),7.09,.01); ck(1/(1-.81),5.26,.01); ck(1/(1-.75),4); ck(1/(1-.9),10)
# dodici case inventate: metri quadri, stanze (quasi gemelle), prezzo in migliaia. I pesi della tabella escono da qui
def ols(X,y):
    X=np.column_stack([np.ones(len(y))]+X); b=np.linalg.solve(X.T@X,X.T@y); e=y-X@b; s=e@e/(len(y)-X.shape[1]); return b,np.sqrt(np.diag(s*np.linalg.inv(X.T@X))),1-e@e/((y-y.mean())@(y-y.mean()))
m=np.array([42,50,58,65,72,80,88,95,104,113,125,140.]); rg=np.random.default_rng(2927); st=np.round(m/22+rg.normal(0,.18,12),1); pr=np.round(20+2.0*m+rg.normal(0,16,12))
b1,s1,r1=ols([m],pr); b2,s2,r2=ols([m,st],pr)
ck(np.corrcoef(m,st)[0,1],.991,.001); ck(b1[1],1.98,.005); ck(s1[1],.21,.005); ck(b2[1],3.30,.005); ck(s2[1],1.61,.005); ck(b2[2],-27.7,.05); ck(s2[2],33.3,.05); ck(r1,.90,.005); ck(r2,.91,.005); ck(s2[1]/s1[1],7.7,.05); ck(22*3.3-27.7,44.9); ck(22*1.98,43.56)
def senza(i):   # il modello rifatto senza la casa i: quanto vale un metro, e di quanto sbaglia sulla casa tolta
    k=[j for j in range(12) if j!=i]; b,*_=ols([m[k],st[k]],pr[k]); return b[1],abs(pr[i]-b@[1,m[i],st[i]])/pr[i]
ck(max(senza(i)[0] for i in range(12)),4.49,.005); ck(3300/1610,2.05,.001); ck(np.mean([senza(i)[1] for i in range(12)]),.095,.0005); assert abs(b2[1]/s2[1])<2.26 and abs(b2[2]/s2[2])<2.26   # 2,26: la soglia del test t con 9 dati liberi
L('Nu2',2,1,
 stima("Vuoi sapere quanto vale un metro quadro. Al modello dai i metri quadri e anche il numero di stanze. Le due colonne si somigliano al 99%.","Di quante volte si allarga l'incertezza sul valore di un metro quadro?",1,20,1,7,2,"volte",
  "Sette volte. Hai aggiunto un'informazione, e sai molto meno di prima.",esito="Si allarga di"),
 guarda(fig('tabella',righe=[["","Vale","Balla di"],["Un metro, da solo","+1.980 €","210 €"],["Un metro, con le stanze","+3.300 €","1.610 €"],["Una stanza in più","−27.700 €","33.300 €"]]),
  "Dodici case inventate. Le case grandi hanno più stanze, sempre. Quindi il modello non può vedere che cosa succede quando cresce una cosa sola. Divide il merito a caso, e una stanza in più sembra togliere valore.",
  "Due fratelli lavano sempre i piatti insieme. Quanto ci mette ognuno, da solo? Non lo sai: non li hai mai visti separati. Puoi dire solo quanto ci mettono in due.",
  "Più stanze ha, meno vale? Butto giù un muro!"),
 fai('indagine',"Un'agenzia ti manda il modello dei prezzi di casa. È fatto con metri quadri e stanze.","Quali righe dicono che ci sono due gemelle?",
  "Il segno assurdo, le stime che ballano, e nessuna che conta da sola anche se insieme contano. La previsione, invece, può restare buona.",
  indizi=dict(titolo="Come va il modello",righe=[
   ["Insieme spiegano il 91% dei prezzi",None,0,"Bene così. Le gemelle non rovinano la previsione."],
   ["Una stanza in più toglie 27.700 €",None,1,"Segno assurdo: le stanze stanno correggendo i metri quadri, che si sono presi troppo."],
   ["Da sola, nessuna delle due supera il test",None,1,"Ognuna è coperta dall'altra. Per i metri il test fa 3.300 ÷ 1.610 = 2,05, e con dodici case ne serve almeno 2,26. Insieme contano moltissimo."],
   ["Se tolgo una casa, un metro passa da 3.300 a 4.490 €",None,1,"Un peso che salta così per una casa sola non è un peso: è un equilibrio."],
   ["Sulle case nuove sbaglia in media del 9,5%",None,0,"Per prevedere va bene."],
   ["Metri e stanze si somigliano al 99%",None,1,"Ecco le gemelle."]])),
 domanda("Un modello stima il prezzo delle case da metri e stanze: due colonne gemelle, che salgono sempre insieme. I pesi ballano molto, ma i prezzi li indovina bene. Per che cosa lo puoi usare lo stesso?",
  [("Per stimare il prezzo di una casa normale",1),("Per sapere quanto vale una stanza in più, a parità di metri","È l'unica cosa che non sa: non l'ha mai visto succedere."),("Per decidere se dividere il salotto in due","Dovresti sapere che cosa succede se le stanze aumentano e i metri no.")],
  "In quale caso metri e stanze si muovono insieme, come nei dati?","Finché le gemelle restano gemelle la somma dei due effetti è giusta. Quello che non sa è come dividerla."),
 nome("Multicollinearità","Quando una colonna si ricava quasi del tutto dalle altre si parla di **multicollinearità**. Il **VIF** dice di quante volte cresce la varianza del suo peso.",
  [("due gemelle al 99%",r"\A{50}=\dfrac{1}{1-\B{0{,}99}^2}"),("quanto si allarga l'incertezza",r"\sqrt{\A{50}}\approx7"),("con le lettere",r"\A{VIF_j}=\dfrac{1}{1-\B{R_j^2}}")],
  [("VIF_j","di quante volte cresce la varianza del peso j"),("R_j^2","quanto la colonna j si ricava dalle altre")],"Un'informazione in più, e sette volte più dubbi.",
  esame=[("multicollinearità","multicollinearity"),("fattore di inflazione della varianza, VIF","variance inflation factor"),("coefficiente: il peso di un'informazione","regression coefficient"),("errore standard: di quanto può sbagliare il peso","standard error")]),
 piana=d3("Due termometri nella stessa stanza segnano sempre uguale. Il modello li usa tutti e due per prevedere i gelati venduti. Che cosa non può dirti?",[("Quale dei due conta",1),("Quanti gelati venderai","Quello sì: basta uno dei due."),("Se il caldo fa vendere gelati","Anche questo lo dice: insieme contano.")],"Se vanno sempre insieme, non c'è modo di separarli."),
 tosta=d3("Due colonne si somigliano allo 0,90. Quanto fa il VIF?",[("Circa 5",1),("Circa 10","Hai fatto 1 diviso 1 − 0,90: manca il quadrato."),("Circa 50","È quello delle gemelle allo 0,99.")],"1 diviso 1 − 0,81. Tra 0,90 e 0,99 c'è una differenza enorme: da 5 a 50.","Prima eleva 0,90 al quadrato."),
 fondo=[perche("Da dove esce il VIF?",["gli errori sono slegati tra loro, e hanno tutti la stessa varianza σ²","R₁² dice quanto la prima colonna si ricava dalle altre"],
   [(r"\mathrm{var}(\hat\beta_1)=\dfrac{\sigma^2}{\sum\tilde x_1^2}","conta solo il pezzo di x₁ che le altre non spiegano"),(r"\sum\tilde x_1^2=(1-R_1^2)\sum(x_1-\bar x_1)^2","quel pezzo è quello che resta, tolte le altre"),(r"\mathrm{var}(\hat\beta_1)=\dfrac{\sigma^2}{\sum(x_1-\bar x_1)^2}\cdot\dfrac{1}{1-R_1^2}","metti la seconda nella prima"),(r"R_1=0{,}99\ \Rightarrow\ \dfrac{1}{1-0{,}9801}\approx50","con le due gemelle")],
   "Nelle dodici case la somiglianza vera è un po' più alta: mettiamo 0,991.\n#il VIF|1 ÷ (1 − 0,991^2)|55,8\n#quanto si allarga|55,8^(1 ÷ 2)|7,5\n#nelle dodici case|1.610 ÷ 210|7,7\nIl poco che manca viene dagli arrotondamenti, e dal dato in più che il modello usa per le stanze.","Se una colonna è la copia esatta di un'altra il conto divide per zero: i pesi non esistono."),
  quandono("Che cosa si fa con le gemelle","",
   [("Ti serve solo prevedere","le lasci stare, finché restano gemelle"),("Vuoi sapere quanto conta una","servono casi in cui si muovono separate. Se togli l'altra, il peso le conta tutte e due insieme"),("VIF sotto 5","di solito non ci si pensa"),("VIF sopra 10","guarda il gruppo, non i singoli")],
   "Un gruppo di gemelle può contare moltissimo anche se nessuna, da sola, sembra contare."),
  spiega(("Che cos'è la multicollinearità?",["una colonna si ricava quasi del tutto dalle altre","il modello non sa a chi dare il merito"]),
   ("Perché le stime ballano?",["non ha mai visto muoversi una colonna da sola","resta pochissimo da cui imparare"]),
   ("Quando non è un problema?",["quando vuoi solo prevedere","quando le gemelle continuano a muoversi insieme"]),
   ("Una colonna si ricava dalle altre con R² di 0,75. Di quante volte cresce la varianza del suo peso?",r"\dfrac{1}{1-0{,}75}","4 volte","E l'incertezza raddoppia."))],
 adesso="Se due cose vanno sempre insieme, non posso dire quale delle due conta.",scena=[['casetta','metri quadri'],['chiavi','e stanze',1]],serve="Nu2.1.1",
 vero="Guarda tre annunci di case della tua zona: prezzo, metri, stanze. Riesci a dire quanto vale una stanza in più, a parità di metri?")
ck(1/(1-.991**2),55.8,.1); ck(math.sqrt(55.8),7.5,.05)

ck(2.5/math.sqrt(3),1.44,.01); ck(120/3,40); ck(1.5/.5,3); ck(2.5*math.sqrt(3),4.33,.01); ck(240*(2/3)/(4/3),120); ck((50+1500)/2,775); ck((1+.5)/(1-.5),3); ck(1550/2-50,725); ck(2/math.sqrt(3),1.15,.005); ck(2*(1-Phi(2/math.sqrt(3))),.25,.005); ck(2*(1-Phi(2)),.05,.005)   # il test non corretto promuove una strategia che non vale niente 25 volte su 100, non 5
rg=np.random.default_rng(5); X=np.arange(1,29); na=rg.normal(0,1,28); nb=rg.normal(0,1,28); nd=rg.normal(0,1,28)
ar=[0.6]
for z in rg.normal(0,1,27): ar.append(.86*ar[-1]+.52*z)
ar=np.array(ar); cu=2.2*((X-14.5)/13.5)**2*1.6-1.35+.45*nd
def dis(e,k='a'): return fig('nuvola',x=[0,29],y=[-3.2,3.2],p=[[int(x),round(float(max(-3,min(3,v))),2),k] for x,v in zip(X,e)],rette=[["0*x",'n']])
A_=dis(na*.95); B_=dis(nb*X/13); C_=dis((ar-ar.mean())/ar.std()*1.35); D_=dis(cu-cu.mean())
L('Nu2',2,2,
 scommetti("Una strategia ha 120 mesi di storia. Il test sul suo rendimento medio dà 2,5: sopra 2 passa. Però metà dell'errore di ogni mese si trascina in quello dopo.","Quanto vale davvero quel 2,5?",
  ["Sempre 2,5: il conto è giusto","Circa 1,4","Zero"],1,
  "Circa 1,4. Sembrava una prova, adesso non basta più. Il rendimento medio è lo stesso: era falsa la sicurezza.",esito="Vale"),
 guarda(fig('quadro',f=[["Errori normali",A_],["Errori che si trascinano",C_]]),
  "A destra, dopo un errore in su ne arriva quasi sempre un altro in su. Ogni mese ripete metà di quello che sai già. Così 120 mesi valgono come 40.",
  "Chiedi un parere a tre persone. Se la seconda ha appena parlato con la prima, e la terza con la seconda, non hai tre pareri. Ne hai poco più di uno.",
  "Dieci anni di dati! Non si discute."),
 fai('secchi',"Quattro modelli, e i disegni di quanto hanno sbagliato mese per mese. Lo zero è la riga in mezzo.","Che cosa non va in ognuno?",
  "Prima si guarda il disegno, poi si crede ai test. Se c'è una forma, il modello ha ancora qualcosa da imparare.",
  fig=fig('quadro',f=[["A",A_],["B",B_],["C",C_],["D",D_]]),secchi=["A posto","Si allargano","Si ripetono"],scene=[
   ["Disegno A",0,"Sopra e sotto a caso, sempre della stessa misura. È così che deve essere."],
   ["Disegno B",1,"Un ventaglio: all'inizio sbaglia di poco, alla fine di tanto."],
   ["Disegno C",2,"Va a onde. Se oggi sbaglia in su, domani anche."],
   ["Disegno D",2,"Prima tutti sopra, poi tutti sotto, poi di nuovo sopra. Al modello manca una curva."]]),
 domanda("Prevedi quanto spende una famiglia in vacanze, dal suo reddito. Con chi guadagna 1.000 € sbagli di 50 €, con chi ne guadagna 8.000 sbagli di 1.500. In media non sbagli né in più né in meno. Che cosa c'è di falso?",
  [("Il margine d'errore, unico per tutti",1),("Il peso del reddito","In media è giusto. È la sicurezza che dichiari a non esserlo."),("Niente: i ricchi variano di più","È vero, ed è proprio per questo che un margine solo non basta.")],
  "Che cosa diresti a una famiglia da 1.000 €: «sbaglio di 50» o «sbaglio di 700»?","Gli errori si allargano con il reddito. I pesi restano buoni, i margini vanno calcolati in un altro modo."),
 nome("Errori robusti","Errori che si allargano: **eteroschedasticità**. Errori che si trascinano: **autocorrelazione**. I pesi restano, i margini si rifanno: si dicono **robusti**.",
  [("il test su una media, rifatto",r"\A{1{,}4}\approx\B{2{,}5}\times\sqrt{\dfrac{1-\C{0{,}5}}{1+\C{0{,}5}}}"),("con le lettere",r"\A{t^{*}}=\B{t}\,\sqrt{\dfrac{1-\C{\rho}}{1+\C{\rho}}}"),("quanti mesi valgono",r"120\times\dfrac{1-\C{0{,}5}}{1+\C{0{,}5}}=40")],
  [("t^{*}","il test con il margine giusto"),("t","il test fatto come se gli errori fossero slegati"),(r"\rho","quanta parte di un errore passa al mese dopo")],"Il 2,5 era giusto per 120 mesi slegati. Questi ne valgono 40.",
  esame=[("eteroschedasticità","heteroskedasticity"),("autocorrelazione, o correlazione seriale","serial correlation"),("errori standard robusti all'autocorrelazione, di Newey e West","HAC (Newey–West) standard errors"),("test di Breusch–Godfrey","Breusch–Godfrey test")]),
 piana=d3("Una strategia sembra buona. Per crederci vuoi un test di almeno 2. Il primo conto dice 3. Tenendo conto degli errori che si trascinano fa 1,5. Ci credi?",[("No, non ancora",1),("Sì, il primo conto diceva 3","Diceva 3 con un'ipotesi falsa."),("Sì: in media fa 2,25","Un conto è giusto e l'altro no: la media non aiuta.")],"Vale il conto con le ipotesi giuste."),
 tosta=d3("Il test sul rendimento medio di una strategia dice 2,5, come se gli errori dei mesi fossero slegati. Invece si alternano: se un mese sbaglia in su, quello dopo sbaglia in giù della metà. Quanto viene il test giusto?",[("Più alto, circa 4,3",1),("Più basso, circa 1,4","Sarebbe così se si trascinassero sempre dalla stessa parte."),("Resta 2,5","Gli errori non sono slegati nemmeno qui.")],
  "Qui gli errori si cancellano a vicenda: 120 mesi valgono come 360. Succede di rado.","Due errori opposti si sommano o si cancellano?"),
 fondo=[perche("Perché i mesi che si somigliano valgono meno?",["si cerca una **media**, non la pendenza di una retta","ogni errore ha varianza σ²","ogni errore passa una quota ρ a quello dopo","i mesi sono tanti"],
   [(r"\mathrm{var}(\bar u)=\dfrac{1}{n^2}\sum_{i,j}\mathrm{cov}(u_i,u_j)","nella media di n errori contano anche tutte le coppie"),(r"\mathrm{cov}(u_i,u_j)=\sigma^2\rho^{|i-j|}","più sono vicini, più si somigliano"),(r"\mathrm{var}(\bar u)\approx\dfrac{\sigma^2}{n}\,(1+2\rho+2\rho^2+\cdots)","per ogni errore, i vicini prima e dopo"),(r"\mathrm{var}(\bar u)\approx\dfrac{\sigma^2}{n}\cdot\dfrac{1+\rho}{1-\rho}","la somma della serie")],
   "Nella strategia ρ è 0,5.\n#quante volte cresce la varianza|(1 + 0,5) ÷ (1 − 0,5)|3\n#mesi che valgono davvero|120 ÷ 3|40\nE se non correggi? Mettiamo una strategia che non rende niente. Il suo primo test passa la soglia di 2, in su o in giù, già quando quello giusto passa 1,15.\n#la soglia, sul test giusto|2 ÷ 3^(1 ÷ 2)|1,15\nImmagina la tabella della campana, dove fuori da −1,15 e 1,15 sta il 25% dei casi. Il primo test dà un falso allarme una volta su quattro, e non una su venti.","Con ρ = 0 torna σ²/n. Con ρ vicino a 1 i mesi nuovi non aggiungono quasi niente. Per la pendenza di una retta conta anche quanto si trascina la causa: se la causa non si trascina, il margine di prima va quasi bene."),
  quandono("A ogni forma il suo rimedio","",
   [("Gli errori si allargano","test di Breusch–Pagan, e margini robusti di White"),("Gli errori si trascinano","test di Breusch–Godfrey. Per una media c'è la formula con ρ. Per la pendenza di una retta, gli errori standard di Newey e West: vanno bene anche per una media"),("Nel modello c'è il valore di ieri","qui possono sbagliare anche i pesi, non solo i margini"),("Manca una curva","si aggiunge la curva: nessun margine robusto la sostituisce")],
   "Prima il disegno, poi il test, poi il rimedio."),
  spiega(("Che cosa sono gli errori robusti?",["margini calcolati senza far finta che gli errori siano slegati e uguali","i pesi non cambiano"]),
   ("Perché un test può sembrare troppo sicuro?",["conta come nuovi dei dati che ripetono i vecchi","quindi crede di sapere più di quanto sa"]),
   ("Quando i margini robusti non bastano?",["quando manca una curva o una causa","quando nel modello c'è il valore di ieri"]),
   ("240 mesi, e un terzo di ogni errore passa a quello dopo. Per una media, a quanti mesi slegati equivalgono?",r"240\times\dfrac{1-\frac13}{1+\frac13}","120","#quanto vale ogni mese|(1 − 1 ÷ 3) ÷ (1 + 1 ÷ 3)|0,5\n#mesi slegati|240 × 0,5|120\nLa metà."))],
 adesso="Se gli errori si trascinano, dieci anni di dati ne valgono poco più di tre.",scena=[['grafico','test 2,5'],['molla','errori a catena',1]],serve="Nu1.8.2",
 vero="Segui le previsioni del tempo per una settimana. Quando sbagliano, guarda il giorno dopo: sbagliano di nuovo dalla stessa parte?",
 fonti=[("Newey e West, «A Simple, Positive Semi-Definite, Heteroskedasticity and Autocorrelation Consistent Covariance Matrix», Econometrica, vol. 55, n. 3, maggio 1987, pp. 703-708","https://econometricsociety.org/publications/econometrica/1987/05/01/notes-and-comments-simple-positive-semi-definite")])

ck((20/2)/(100/47),4.7,.001); ck(1/(100/47),.47,.001); ck(2/(100/47),.94,.001); ck(1-.95**20,.64,.005); ck((18/3)/(80/40),3); ck(100/47,2.13,.005); ck((120-100)/2,10); ck(10/2.13,4.7,.01); ck(3*200/60,10); assert 2/(100/47)>1/(100/47)   # i giornali hanno il test più alto, non la radio
L('Nu2',2,3,
 scommetti("Velonda fa pubblicità alla radio e sui giornali, sempre negli stessi mesi. In un modello delle vendite nessuna delle due, da sola, supera il test.","Le togli tutte e due. L'errore del modello che cosa fa?",
  ["Quasi non cambia: non contavano","Sale, e parecchio","Scende: c'è meno confusione"],1,
  "Sale da 100 a 120. Una alla volta sembravano inutili. Insieme contano, e tanto."),
 guarda(barre([["Con tutte e due",[[100,'n']],"100"],["Senza la radio",[[101,'g']],"101"],["Senza i giornali",[[102,'g']],"102"],["Senza nessuna",[[120,'c']],"120"]],max=130),
  "Se togli la radio, i giornali fanno anche la sua parte: l'errore si muove appena. Se togli i giornali, li copre la radio. Quando le togli tutte e due non resta nessuno a coprire.",
  "In una casa ci sono due mazzi di chiavi. Perderne uno non cambia niente, perderne l'altro nemmeno. Non vuol dire che le chiavi non servano.",
  "Inutile la radio, inutili i giornali. Via tutto!"),
 fai('scelta',"Il capo vuole un modello più semplice, e ti chiede che cosa togliere.","Scegli, poi difendi la scelta",
  "Togliere una gemella è gratis, toglierle tutte e due costa. Il test da fare era sul gruppo.",
  scelte=dict(opz=[["Le tolgo tutte e due","due informazioni in meno","L'errore va da 100 a 120. Hai buttato via una cosa vera, perché guardavi una alla volta.",0],
    ["Ne tengo una sola","una in meno, l'errore va a 102 al massimo","Il modello è più semplice e sbaglia quasi come prima. Quella che resta parla per tutte e due.",1],
    ["Le tengo, e dico che contano di più i giornali","i giornali hanno il test più alto","Il test più alto resta sotto la soglia. Quale delle due conti di più, qui, non si può dire.",0]],
   difendi=d3("Il capo: «Ma se nessuna delle due passava il test!» Che cosa gli rispondi?",[("Passano se le provi insieme",1),("Il test era sbagliato","Era giusto. Rispondeva a un'altra domanda: serve questa, se c'è già l'altra?"),("Ne tengo una per sicurezza","Il motivo c'è: senza nessuna delle due l'errore sale del 20%.")],"Ogni test diceva solo che una basta."))),
 domanda("Un'azienda ha due fornitori di energia. Se ne salta uno, l'altro copre e si perdono 1.000 €. Se saltano tutti e due se ne perdono 80.000. Un consulente guarda i costi di ognuno e dice: «Nessuno dei due è essenziale». Che cosa fai?",
  [("Ne tengo almeno uno",1),("Li tolgo: l'ha detto il conto","Il conto li guardava uno alla volta, con l'altro ancora al suo posto."),("Li tengo tutti e due per forza","Puoi anche farlo, ma il conto dice solo che uno serve.")],
  "Quanto si perde se non ce n'è nessuno?","«Inutile, visto che c'è l'altro» non vuol dire inutile."),
 nome("Test F","Confrontare l'errore con e senza un gruppo intero si chiama **test F**. Se il gruppo non serve sta intorno a 1.",
  [("le due pubblicità",r"\A{4{,}7}=\dfrac{(\B{120}-\C{100})\,/\,\D{2}}{\C{100}\,/\,47}"),("con le lettere",r"\A{F}=\dfrac{(\B{S_r}-\C{S})\,/\,\D{q}}{\C{S}\,/\,(n-k-1)}")],
  [("F","quante volte il gruppo rende più del caso"),("S_r","l'errore senza il gruppo"),("S","l'errore con tutte le informazioni"),("q","quante ne hai tolte"),("n-k-1","i dati che restano liberi: qui 47")],"4,7 volte quello che farebbe il caso. Il caso, da solo, supera 3,2 una volta su venti.",
  esame=[("test F","F-test"),("ipotesi congiunta: il gruppo intero non serve","joint hypothesis"),("modelli annidati: uno sta dentro l'altro","nested models"),("somma dei quadrati dei residui: l'errore del modello","residual sum of squares")]),
 piana=d3("Un modello ha 60 mesi di dati. Togli insieme tre informazioni, e l'errore passa da 200 a 201. Che cosa fai?",[("Le tolgo",1),("Le tengo: l'errore è salito","Di 1 su 200, per tre informazioni: è quello che toglierebbe anche il caso."),("Ne tolgo una sola","Insieme non portano quasi niente: puoi toglierle tutte.")],"L'errore sale sempre un po'. Qui è un'inezia."),
 tosta=d3("Venti informazioni inutili. Puoi farci venti test separati, con la soglia del 5%, oppure un test F su tutte insieme. Con quale ti sbagli più spesso?",[("Con i venti test separati",1),("Con il test F: ne guarda troppe","Ne guarda tante, ma fa una domanda sola: sbaglia 5 volte su 100."),("È uguale: la soglia è la stessa","La soglia sì. Ma venti domande sono venti occasioni di sbagliare.")],
  "Almeno uno dei venti passa per caso 64 volte su 100. Il test F, 5 volte su 100.","Quante occasioni di sbagliare hai, in un caso e nell'altro?"),
 fondo=[perche("Da dove esce F?",["il modello piccolo sta dentro quello grande","gli errori sono a campana, larghi uguale e slegati tra loro"],
   [(r"S_r-S\ge0","togliendo qualcosa l'errore non può scendere"),(r"\mathbb{E}\Big[\dfrac{S_r-S}{q}\Big]=\sigma^2","se il gruppo è inutile, ogni colonna tolta costa in media σ²"),(r"\mathbb{E}\Big[\dfrac{S}{n-k-1}\Big]=\sigma^2","anche l'errore che resta, diviso per i dati liberi, vale σ²"),(r"F=\dfrac{(S_r-S)/q}{S/(n-k-1)}\approx1","quindi un gruppo inutile dà un rapporto intorno a 1")],
   "Con la radio e i giornali.\n#ogni colonna tolta costa|(120 − 100) ÷ 2|10\n#una inutile costerebbe|100 ÷ 47|2,13\n#quante volte il caso|10 ÷ 2,13|4,7","Se togli una colonna sola, F è il quadrato del suo test."),
  quandono("Quando il test F non va","",
   [("I due modelli non stanno uno dentro l'altro","si confrontano con AIC, BIC o dati nuovi"),("Gli errori si allargano o si trascinano","serve la versione robusta"),("Una passa, il gruppo no","l'hai annegata tra tante inutili"),("Il gruppo passa, nessuna da sola","sono gemelle: tienine una")],
   "Il gruppo si sceglie prima di guardare i risultati, non dopo."),
  spiega(("A quale domanda risponde il test F?",["serve almeno una di queste informazioni?","si guardano tutte insieme"]),
   ("Perché possono contare insieme e non da sole?",["ognuna copre l'altra","togliendone una, il merito passa alla vicina"]),
   ("Quando non si può usare?",["quando un modello non sta dentro l'altro","quando gli errori hanno una forma"]),
   ("Togli 3 informazioni e l'errore passa da 80 a 98. I dati liberi sono 40. Quanto fa F?",r"\dfrac{(98-80)/3}{80/40}","3","#ogni informazione tolta costa|(98 − 80) ÷ 3|6\n#una inutile costerebbe|80 ÷ 40|2\n#F|6 ÷ 2|3"))],
 adesso="Prima di buttare via tutto, provo a togliere tutto insieme.",scena=[['megafono','la radio'],['giornale','i giornali',1]],serve="Nu2.2.1",
 vero="Hai due abbonamenti che fanno quasi la stessa cosa? Chiediti che cosa succede senza il primo, senza il secondo, e senza tutti e due.")

# ---- l'ingresso del capitolo e le consegne degli esercizi
racconto('Nu2',2,"Sotto il tendone gli specchi sono tutti un po' storti. Un numero preciso, qui, può essere sbagliato con eleganza. Il mago sorride: lui lo sa.",
 ["riconoscere due informazioni che dicono la stessa cosa", "leggere il disegno degli errori", "provare un gruppo di cause tutto insieme"])
consegna('Nu2-2-1',"Tocca le 4 righe che tradiscono due colonne gemelle","Un'agenzia ti manda il modello dei prezzi di casa. È fatto con metri quadri e stanze.")
consegna('Nu2-2-2',"Per ogni disegno tocca che cosa non va","Ogni puntino è quanto ha sbagliato il modello in un mese. La riga in mezzo è zero errori.")
consegna('Nu2-2-3',"Tocca che cosa togliere, poi difendi la scelta","Il capo vuole un modello più semplice, e ti chiede quale informazione si può buttare.")
