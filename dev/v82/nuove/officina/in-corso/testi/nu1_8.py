"""Nu1, capitolo 8, «Posso fidarmi di un campione?». La cucina grande.
Che cosa invecchia: niente. La storia del 1936 (lezione 1) è chiusa, i valori della campana e della t di Student (lezione 2) sono fissi."""
from scrivi import *
from statistics import NormalDist
# ------------------------------------------------------------------ 1. quanti scontrini
# il ristorante in piccolo: scontrini da 20 o 40 €, metà e metà. Tutti i casi, contati davvero
import itertools
def errore_vero(n): c=[sum(x)/n-30 for x in itertools.product((20,40),repeat=n)]; return math.sqrt(sum(z*z for z in c)/len(c))
ck(errore_vero(1),10); ck(errore_vero(2),7.07); ck(errore_vero(4),5); ck(errore_vero(10),10/math.sqrt(10))
casi4=[round(abs(sum(x)/4-30)) for x in itertools.product((20,40),repeat=4)]; assert (casi4.count(10),casi4.count(5),casi4.count(0))==(2,8,6)
ck(10/5,2); ck((10/.5)**2,400); ck(10/math.sqrt(50),1.41); ck(12/math.sqrt(16),3); ck(12/math.sqrt(80),1.34); ck(12/math.sqrt(144),1); ck(144/2,72); ck((21/1)**2,441); ck((7/1)**2,49); ck(4/math.sqrt(120/30),2); ck(28/math.sqrt(64),3.5); ck((28/1.75)**2,256); ck(28/math.sqrt(256),1.75); ck(.003*3600,10.8); ck(16679683/(27750866+16679683)*100,37.5,.1); ck(2376523/1e7*100,24,.3); ck(15/3,5); ck(15/6,2.5)
ck(1293669/(1293669+972897)*100,57,.1)
# l'imbuto: ogni pallino è la media di un campione. Con 1, 2 e 4 scontrini ci sono tutti i casi possibili, da 25 in poi venti campioni tipici
_mescola=[7,14,2,18,10,5,16,0,12,8,19,3,11,15,1,17,6,13,4,9]
def _colonna(cx,val,k,passo=.2):
    o=[]
    for y in sorted(set(val)):
        n=val.count(y); o+=[[round(cx+(i-(n-1)/2)*passo,3),y,k] for i in range(n)]
    return o
def _nube(cx,sd,k): return [[round(cx+(_mescola[i]-9.5)*.034,3),round(30+NormalDist().inv_cdf((i+.5)/20)*sd,3),k] for i in range(20)]
IMBUTO=_colonna(.95,[20,40],'c')+_colonna(1.75,[20,30,30,40],'g')+_colonna(2.9,[sum(x)/4 for x in itertools.product((20,40),repeat=4)],'l')+_nube(4.2,2,'a')+_nube(5.2,1,'b')+_nube(6.25,.5,'m')
def giro(t,b,x): return dict(t=t,b=b,x=x,opz=[["Ne leggo altri 32",dict(n="n+32"),"{n|n0} conti: errore {12/rad(n)|e2}, spesi {n/2|e0}."],["Ne leggo altri 64",dict(n="n+64"),"{n|n0} conti: errore {12/rad(n)|e2}, spesi {n/2|e0}."],["Mi fermo qui",dict(n="n"),"Resti a {n|n0} conti: errore {12/rad(n)|e2}."]])
L('Nu1',8,1,
 stima("Un ristorante vuole sapere quanto spende in media un cliente. Di solito uno scontrino è 10 € sopra o sotto la media. Se ne leggi 25, presi a caso, la media che trovi sbaglia di circa 2 €.","Quanti scontrini servono, in tutto, per sbagliare solo di 50 centesimi?",25,500,25,400,50,"",
  "400. Per dimezzare l'errore servono quattro volte gli scontrini. E da 2 € a 50 centesimi si dimezza due volte: prima 100 scontrini, poi 400."),
 guarda(fig('nuvola',x=[-.05,7.3],y=[17,42],p=IMBUTO,rette=[["30",'n',.62,7.3]],yl=[["40","40 €"],["30","30 €"],["20","20 €"]],xl=[["0.95","1"],["1.75","2"],["2.9","4"],["4.2","25"],["5.2","100"],["6.25","400"]],leg=[['n','la media vera, 30 €']],lab="Ogni pallino è la media di un campione. Con 1 scontrino sta a 20 o a 40 €, con 25 tra 26 e 34, con 400 tra 29 e 31"),None,None),
 fai('simula',"","","",
  simula=dict(stato=dict(n=16),mostra=[["Letti","n","n0"],["Errore","12/rad(n)","e2"],["Speso","n/2","e0"]],fig=dict(v="12/rad(n)",u="e2",min=0,max=3.4),ok="12/rad(n)<=1.001 & n/2<=75",no="Hai finito i giri. L'errore è ancora sopra 1 €, oppure hai speso più di 75 €. L'errore è 12 diviso la radice dei conti letti. Quale radice serve per arrivare a 1?",turni=[
   giro("Primo giro","1°","Con {n|n0} conti l'errore è {12/rad(n)|e2}. Quanti ne leggi adesso?"),
   giro("Secondo giro","2°","Hai letto {n|n0} conti, l'errore è {12/rad(n)|e2}. Vai avanti?"),
   giro("Ultimo giro","3°","Hai letto {n|n0} conti, l'errore è {12/rad(n)|e2}. Ne servono altri?")])),
 domanda("Un sito chiede: «Quante ore di sport fai a settimana?». Risponde un milione di persone, tutte iscritte a una palestra: in media fanno 5 ore. Tu vuoi sapere quanto sport fanno, in media, tutti gli italiani. Ti fidi di quel 5?",
  [("No: ha risposto solo chi va in palestra",1),("Sì: un milione di risposte sono tantissime","-"),("No: un milione è poco per tutto il Paese","-")],"-","-"),
 nome("Errore standard","-",
  [("con 400 scontrini",r"\A{0{,}50}=\dfrac{\B{10}}{\sqrt{\C{400}}}"),("con le lettere",r"\A{e}=\dfrac{\B{s}}{\sqrt{\C{n}}}"),("al contrario: quanti ne servono",r"\C{400}=\left(\dfrac{\B{10}}{\A{0{,}50}}\right)^2"),("al contrario, con le lettere",r"\C{n}=\left(\dfrac{\B{s}}{\A{e}}\right)^2")],
  [("e","l'errore standard: di quanto sbaglia, di solito, la media"),("s","la distanza tipica di uno scontrino dalla media, cioè la deviazione standard: qui 10 €"),("n","quanti scontrini hai letto"),(r"\sqrt{\ }","la radice: il numero che, per se stesso, dà quello scritto sotto"),(r"(\ )^2","il quadrato: per se stesso. 10 ÷ 0,50 = 20, e 20 × 20 = 400")],conto="Ne servono",
  esame=[("errore standard della media","standard error of the mean"),("numerosità del campione: quanti dati hai","sample size"),("campione casuale semplice","simple random sample"),("distorsione da selezione: il campione è storto","selection bias")],
  libri=(r"\sigma_{\bar X}=\dfrac{\sigma}{\sqrt n}",r"si legge «sigma di X segnato». \(\bar X\) è la media del campione, \(\sigma\) la deviazione standard di tutti i dati. Se \(\sigma\) non la conosci usi s, quella del campione")),
 piana=d3("Vuoi sapere quanti minuti si aspetta, in media, dal medico. Con 30 pazienti presi a caso la media sbaglia di circa 4 minuti. Con 120?",[("Di circa 2 minuti",1),("Di circa 1 minuto","-"),("Sempre di 4 minuti","-")],"-"),
 tosta=d3("Vuoi sapere quanto spende in media un cliente, sbagliando di 1 €. Al bar uno scontrino, di solito, è a 7 € dalla media: ne bastano 49. Al ristorante accanto è a 21 € dalla media. Lì quanti ne servono?",[("441",1),("147, il triplo","-"),("49: l'errore è sempre 1 €","-")],"-","-"),
 fondo=[perche("Perché proprio la radice?",["n scontrini presi a caso","ognuno non dipende dagli altri","tutti hanno la stessa deviazione standard: σ, si legge «sigma»"],
   [(r"\mathrm{var}(x_1+\dots+x_n)=n\,\sigma^2","var è la varianza, cioè il quadrato della deviazione standard. Se gli scontrini non dipendono uno dall'altro, le varianze si sommano"),(r"\mathrm{var}(\bar x)=\dfrac{n\,\sigma^2}{n^2}=\dfrac{\sigma^2}{n}","la media è la somma divisa per n. La varianza ha i quadrati, quindi si divide per n al quadrato"),(r"e=\sqrt{\dfrac{\sigma^2}{n}}=\dfrac{\sigma}{\sqrt n}","la radice riporta dai quadrati agli euro"),(r"n=\left(\dfrac{\sigma}{e}\right)^2","al contrario: quanti dati servono per l'errore che vuoi")],
   "Con i due scontrini da 20 o 40 € della spiegazione.\n#la varianza di uno scontrino|10^2|100\n#la varianza della somma di due|100 × 2|200\n#la varianza della media|200 ÷ 2^2|50\nÈ lo stesso 50 trovato contando i quattro casi, uno per uno. La sua radice è 7,07 €.",
   "Con n = 1 l'errore standard è proprio σ: un dato solo, di solito, sta lontano dalla media quanto uno scontrino qualsiasi.",
   r"Di solito \(\sigma\) non la conosci. La stimi dal campione, e la stima si chiama s: \(s=\sqrt{\dfrac{\sum(x_i-\bar x)^2}{n-1}}\). Il segno ∑ vuol dire «somma». Si divide per n − 1, e non per n, perché le distanze le misuri dalla media del campione, che ai suoi dati è già un po' più vicina di quella vera."),
  quandono("Quando altri dati non bastano","Nel 1936 la rivista americana Literary Digest spedì circa dieci milioni di schede, per sapere chi sarebbe diventato presidente degli Stati Uniti. Tornarono quasi 2,4 milioni di risposte: 2,4 ÷ 10 = 24%. Eppure sbagliò. Il primo caso qui sotto dice perché.",
   [("Il campione è storto: 1.293.669 risposte per Landon e 972.897 per Roosevelt. Nelle elezioni vere: 16,7 milioni di voti per il primo e 27,8 milioni per il secondo","rispose circa una persona su quattro, e chi voleva Landon, il candidato repubblicano, rispose di più. Gli indirizzi, poi, venivano soprattutto dagli elenchi del telefono e dai registri delle auto\n#le risposte per i due|1.293.669 + 972.897|2.266.566\n#la parte di Landon|1.293.669 ÷ 2.266.566|57%\n#la sua parte nei voti veri|16,7 ÷ (16,7 + 27,8)|37,5%\nVinse Roosevelt. Landon prese solo due Stati"),
    ("Leggi solo gli scontrini del sabato","anche un milione di sabati dice solo quanto si spende di sabato"),
    ("Dieci amici allo stesso tavolo, che ordinano tutti la stessa cosa","contano come uno scontrino solo: la regola vuole dati che non dipendono uno dall'altro"),
    ("Ogni tanto arriva un conto enorme: qui uno da 3.030 €","un solo scontrino può spostare tutta la media\n#99 scontrini da 30 € e uno enorme|(99 × 30 + 3.030) ÷ 100|60 €\nÈ il doppio di quanto spendono gli altri 99"),
    ("Li hai letti quasi tutti: 400, scelti a caso tra 500","l'errore è più piccolo di quello della regola. Si moltiplica per la radice della parte non letta\n#quelli non letti, su tutti meno uno|(500 − 400) ÷ (500 − 1)|0,2004\n#la sua radice|0,2004^(1 ÷ 2)|0,4477\n#l'errore, corretto|0,50 × 0,4477|0,22 €")],
   "C'è anche un fatto che aiuta. Se i campioni sono grandi, le loro medie seguono quasi sempre la curva a campana: molte vicine alla media vera, poche lontane. Succede anche se gli scontrini non la seguono. È il **teorema del limite centrale**, e serve nella prossima lezione."),
  spiega(("Che cos'è l'errore standard?",["di quanto sbaglia, di solito, la media di un campione","è la distanza tipica di un dato dalla media, divisa per la radice di quanti dati hai"]),
   ("Perché con il doppio dei dati non sei preciso il doppio?",["gli errori si cancellano solo in parte","l'errore si divide per la radice, e la radice di 2 è solo 1,41"]),
   ("Quando un campione enorme non serve a niente?",["quando è storto: mancano sempre le stesse persone","quando i dati sono copie uno dell'altro"]),
   ("Le piante di un campo sono, di solito, a 28 cm dall'altezza media. Ne misuri 64, prese a caso. Di quanto sbaglia la tua media, di solito?",r"\dfrac{28}{\sqrt{64}}","3,5 cm","Ecco come si fa.\n#la radice di 64 è 8: la prova|8 × 8|64\n#l'errore standard|28 ÷ 8|3,5 cm\n#per dimezzarlo ne misuri|64 × 4|256\n#la radice di 256 è 16: la prova|16 × 16|256\n#l'errore, dimezzato|28 ÷ 16|1,75 cm"))],
 adesso="Per sbagliare la metà servono quattro volte i dati, presi a caso.",scena=[['carta','25 scontrini'],['tazza','30 € in media',1]],serve="Nu1.7.3",
 fonti=[("Literary Digest, «Landon, 1,293,669; Roosevelt, 972,897», 31 ottobre 1936, su History Matters (George Mason University)","https://historymatters.gmu.edu/d/5168"),("Archivi nazionali degli Stati Uniti, risultati del 1936 Stato per Stato","https://www.archives.gov/electoral-college/1936"),("The American Presidency Project (Università della California), i voti del 1936","https://www.presidency.ucsb.edu/statistics/elections/1936"),("S. Lohr e J. M. Brick, «Roosevelt Predicted to Win: Revisiting the 1936 Literary Digest Poll», Statistics, Politics and Policy, 2017","https://www.degruyter.com/view/j/spp.2017.8.issue-1/spp-2016-0006/spp-2016-0006.xml?lang=en"),("D. Lusinchi, «President Landon and the 1936 Literary Digest Poll», Social Science History, 2012","https://www.cambridge.org/core/journals/social-science-history/article/president-landon-and-the-1936-literary-digest-poll/E360C38884D77AA8D71555E7AB6B822C")],
 vero="Prendi gli scontrini della spesa dell'ultimo mese. Somma le cifre e dividi per quanti sono: è la media. Poi togli lo scontrino più alto e rifai il conto. Per esempio: se passa da 40 a 30 €, uno scontrino solo la sposta di 10 €. Vuol dire che sono troppo pochi per fidarti.")

# ------------------------------------------------------------------ 2. che cosa vuol dire 95%
SC=[.3,-.8,1.1,-1.5,.6,.1,-.4,1.7,-1.0,.9,2.4,-.2,.5,-1.2,0,1.3,-.7,.4,-1.8,.8]
assert sum(abs(c)>1.96 for c in SC)==1 and len(SC)==20 and SC[10]==2.4
ck(2*Phi(1.96)-1,.95,.0001); ck(2*Phi(2.576)-1,.99,.0001); ck(2.576/1.96,1.314,.001); ck(30.3-1.96,28.34); ck(30.3+1.96,32.26); ck(32.4-1.96,30.44); ck(32.4+1.96,34.36); ck(1.96*5,9.8); ck(72-9.8,62.2); ck(72+9.8,81.8); ck(1.96*200/math.sqrt(64),49); ck(100*.95**20,35.85); ck(1.96*math.sqrt(101),19.70); ck(200/math.sqrt(100),20); ck(5-2.06*3,-1.18); ck(5+2.06*3,11.18); ck(100-35.85,64.15); ck((2.58/1.96)**2,1.73); ck((NormalDist().inv_cdf(.995)/NormalDist().inv_cdf(.975))**2*100,173,.5)
def _coda_t(q,g,m=40000):
    "quanta parte della t di Student con g gradi sta tra −q e q (somma di Simpson)"
    k=math.gamma((g+1)/2)/(math.sqrt(g*math.pi)*math.gamma(g/2)); f=lambda x:k*(1+x*x/g)**(-(g+1)/2); h=q/m
    return 2*h/3*(f(0)+f(q)+sum((4 if i%2 else 2)*f(i*h) for i in range(1,m)))
ck(_coda_t(2.776,4),.95,.0001); ck(_coda_t(2.262,9),.95,.0001); ck(_coda_t(2.064,24),.95,.0001)
L('Nu1',8,2,
 scommetti("Venti persone vogliono sapere quanto si spende, in media, in un ristorante. Ognuna legge 100 scontrini diversi, presi a caso. Poi scrive due numeri: «La media vera, quella di tutti gli scontrini, sta qui in mezzo, al 95%». Si sbaglia chi la lascia fuori.","In media, quante di loro si sbagliano?",
  ["Nessuna: sono sicure al 95%","Una","Dieci"],1,
  "Una su venti, in media. E non lo sa: sul suo foglio c'è scritto «al 95%», come su tutti gli altri.",esito="In media"),
 guarda(fig('intervalli',v=[[30+c-1.96,30+c+1.96] for c in SC],vero=30,x=[24.5,35.5],xl=[["26","26 €"],["30","media vera, 30 €"],["34","34 €"]],leg=[['m','l’ha presa'],['c','l’ha mancata']]),None,None),
 fai('lancia',"","","",
  lancia=dict(vero=50,esito="50+2*gauss()",mezzo="3.92",x=[39,61],xl=[["42","42 min"],["50","media vera"],["58","58 min"]],quanti=[1,20,100],verbo="Prova",val=[["Intervalli","n","n0"],["Mancati","n-s","n0"],["Ogni cento","100*(n-s)/n","n1"]],ok="n>=200",attesi=[50+2*c for c in reversed(SC)],leg=[['m','l’ha presa'],['c','l’ha mancata']])),
 domanda("Un fondo mette insieme i soldi di tante persone e li investe. In 25 anni ha guadagnato in media il 5% l'anno, cioè 5 € ogni 100. L'errore standard di questa media è 3 punti percentuali, cioè 3 € ogni 100. Un foglio dice: «Intervallo al 95%: da −0,9% a 10,9%». Che cosa vuol dire?",
  [("Il guadagno medio vero può essere sotto zero",1),("Ogni anno il fondo guadagna tra −0,9% e 10,9%","-"),("Il fondo guadagna di sicuro: 5% è sopra zero","-")],"-","-"),
 nome("Intervallo di confidenza","-",
  [("il primo numero",r"\A{28{,}34}=\B{30{,}30}-\C{1{,}96}\times\D{1}"),("il secondo",r"\A{32{,}26}=\B{30{,}30}+\C{1{,}96}\times\D{1}"),("con le lettere",r"\A{I}=\B{\bar x}\pm\C{z}\cdot\D{e}")],
  [("I","l'intervallo: i due numeri"),(r"\bar x","la media del campione"),("z","quanti errori standard: 1,96 per il 95%, 2,58 per il 99%"),("e","l'errore standard: qui 1 €"),(r"\pm","una volta togli, una volta aggiungi")],"Venti intervalli al 95%: in media uno manca la media vera.",
  esame=[("intervallo di confidenza","confidence interval"),("livello di confidenza: il 95%","confidence level"),("margine di errore: la parte dopo il ±","margin of error"),("distribuzione t di Student, per pochi dati","Student's t distribution")],
  libri=(r"\bar x\pm z_{\alpha/2}\,\dfrac{\sigma}{\sqrt n}",r"si legge «zeta alfa mezzi». \(\alpha\) è la parte di volte in cui il metodo manca il valore vero: 5%, metà da un lato e metà dall'altro")),
 piana=d3("Un metodo prende il valore vero 90 volte su 100. Lo usi 40 volte. Quante volte lo manca, in media?",[("4",1),("10","-"),("36","-")],"-"),
 tosta=d3("Un intervallo al 95% manca la media vera una volta su venti. Tu vuoi mancarla solo una volta su cento, con gli stessi dati: un intervallo al 99%. Che cosa succede ai due estremi?",[("Si allontanano: l'intervallo è più largo di circa un terzo",1),("Si avvicinano: il risultato è più preciso","-"),("Restano dove sono: cambia solo la fiducia","-")],"-","-"),
 fondo=[perche("Da dove esce quel 95%?",["tanti dati presi a caso, così la media segue la curva a campana","conosci l'errore standard, che qui si chiama e"],
   [(r"Z=\dfrac{\bar x-\mu}{e}","\\(\\mu\\) è la media vera. Z, maiuscola, dice a quanti errori standard sei da lei: cambia da un campione all'altro. La z di «Ricorda» invece è ferma, 1,96. Z segue sempre la stessa campana, qualunque sia \\(\\mu\\): si chiama quantità pivotale"),(r"P(|Z|<1{,}96)=95\%","|Z| è Z senza il segno, e P la probabilità. Z sta tra −1,96 e 1,96 il 95% delle volte. Restano fuori due code, del 2,5% l'una"),(r"-1{,}96<\dfrac{\bar x-\mu}{e}<1{,}96","scrivi Z per esteso"),(r"\bar x-1{,}96\,e<\mu<\bar x+1{,}96\,e","moltiplichi tutto per e, poi lasci \\(\\mu\\) da sola in mezzo. Lei sta ferma. A cambiare, da un campione all'altro, sono i due estremi")],
   "Prendi due persone della spiegazione, con errore standard 1 €.\n#Z della prima|(30,30 − 30) ÷ 1|0,30\n#Z dell'undicesima|(32,40 − 30) ÷ 1|2,40\nLa prima sta sotto 1,96, e prende la media vera. L'undicesima sta sopra, e la manca.",
   "Con pochi dati anche l'errore standard è stimato male, e 1,96 non basta. Se i dati seguono più o meno la campana, si usa la **t di Student** con n − 1 gradi di libertà: quanti dati hai, meno uno. Per esempio 2,78 con 5 dati, 2,26 con 10 e 2,06 con 25. Il fondo della domanda ha 25 anni di dati. Con 2,06 si va avanti e indietro di 2,06 × 3 = 6,18 punti, un po' più di prima. L'intervallo va da 5 − 6,18 = −1,18% a 5 + 6,18 = 11,18%: lo zero resta dentro."),
  quandono("Quando il 95% non è 95%","Il conto è sempre lo stesso, ma vale solo se il campione è preso a caso e se guardi un intervallo solo.",
   [("Fai venti intervalli, e poi mostri solo il più sorprendente","può essere proprio quello che ha mancato. Se non dipendono uno dall'altro, moltiplichi 0,95 per se stesso venti volte\n#tutti e venti giusti|0,95^20|36%\n#almeno uno sbagliato|100% − 36%|64%"),
    ("Il campione è storto","con tanti dati l'intervallo diventa stretto, ma attorno al numero sbagliato"),
    ("Vuoi sapere quanto spenderà il prossimo cliente, con i 100 scontrini della spiegazione","serve un **intervallo di previsione**: conta anche quanto è diverso un cliente dall'altro. Se gli scontrini seguono la campana, si sommano i quadrati\n#di uno scontrino e della media|10^2 + 1^2|101\n#la radice di 101|101^(1 ÷ 2)|10,05\n#avanti e indietro di|1,96 × 10,05|19,70 €"),
    ("Vuoi la probabilità che la media vera sia nel tuo intervallo","serve un altro metodo: parte da quello che pensavi prima dei dati e dà un **intervallo di credibilità**")],
   "Confidenza e credibilità spesso danno numeri simili, ma rispondono a domande diverse. La prima dice quante volte riesce il metodo. La seconda dice quanto credi che il valore sia lì, dopo aver visto i dati."),
  spiega(("Che cosa vuol dire «al 95%»?",["il metodo prende il valore vero 95 volte su 100","non dice se il tuo intervallo è uno di quelli buoni"]),
   ("Perché per mancare meno spesso bisogna allargare?",["un intervallo più largo prende anche le medie venute male","con gli stessi dati non c'è altro modo"]),
   ("Quando 1,96 non va bene?",["quando i dati sono pochi: serve un numero più grande","quando vuoi una fiducia diversa dal 95%"]),
   ("Media 72 €, errore standard 5 €. Qual è l'intervallo al 95%?",r"72\pm1{,}96\times5","da 62,20 a 81,80 €","Ecco come si fa.\n#1,96 errori, in euro|1,96 × 5|9,80 €\n#il primo numero|72 − 9,80|62,20 €\n#il secondo|72 + 9,80|81,80 €\nPer averlo largo la metà servono quattro volte i dati.\n#l'errore standard scende a|5 ÷ 2|2,50 €\n#avanti e indietro di|1,96 × 2,50|4,90 €"))],
 adesso="Il 95% parla del metodo, non del mio intervallo.",scena=[['bersaglio','20 intervalli'],['lente','quanti sbagliano?',1]],serve="Nu1.8.1",
 fonti=[("NIST, manuale di statistica: gli intervalli di confidenza per la media","https://www.itl.nist.gov/div898/handbook/eda/section3/eda352.htm"),("NIST, tavola dei valori della t di Student","https://www.itl.nist.gov/div898/handbook/eda/section3/eda3672.htm"),("Pew Research Center, come si legge il margine di errore nei sondaggi elettorali, 2016","https://www.pewresearch.org/short-reads/2016/09/08/understanding-the-margin-of-error-in-election-polls/")],
 vero="Al prossimo sondaggio cerca la scritta «margine di errore». Se è di 3 punti e un partito è dato al 50%, il numero vero sta di solito tra il 47%, cioè 50 − 3, e il 53%, cioè 50 + 3. Per la distanza tra due partiti il margine è più grande: può arrivare al doppio, cioè 2 × 3 = 6 punti. Se la distanza è più piccola di quel margine, non puoi dire chi è avanti. E il margine conta solo il caso: se il campione è storto, l'errore è più grande.")

# ---- l'ingresso del capitolo e le consegne degli esercizi
racconto('Nu1',8,"Nella cucina grande Rally vuole sapere se il brodo è salato. Non lo beve tutto: ne assaggia un cucchiaio. Ma prima deve mescolare bene, se no quel cucchiaio non dice niente del resto.",
 ["decidere quanti dati servono", "capire quando un campione inganna", "leggere un intervallo al 95%"])
consegna('Nu1-8-1',"Fai scendere l'errore a 1 €, senza spendere più di 75 €","Una pizzeria vuole sapere quanto spende in media un tavolo. Di solito un conto è 12 € sopra o sotto la media. Far leggere un conto costa 50 centesimi. I primi 16 sono già letti: 8 €, compresi nei 75. In ognuno dei tre giri scegli quanti aggiungerne.")
consegna('Nu1-8-2',"Fai almeno 200 prove: quanti intervalli mancano la linea?","Un autobus ci mette in media 50 minuti: è la linea. A ogni prova cronometri un campione di viaggi, e l'errore standard è 2 minuti. L'intervallo al 95% cerca di prendere la linea. Poi guarda «Ogni cento»: quanti la mancano su 100.","200 prove")
