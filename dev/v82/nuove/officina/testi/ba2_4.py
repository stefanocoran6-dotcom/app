"""Ba2, capitolo 4, «La testa dell'investitore». La casa degli specchi.
Che cosa invecchia: il 26% sui guadagni e i quattro anni delle perdite (lezione 1, regole 2026: dal 1° gennaio 2027 il testo unico è il decreto legislativo 117 del 2026, da ricontrollare articolo per articolo); i dati Morningstar (lezione 3) e SPIVA (lezione 4) escono ogni anno."""
from scrivi import *
PESO=("Brown, Imai, Vieider e Camerer, «Meta-analysis of Empirical Estimates of Loss Aversion», Journal of Economic Literature, 2024","https://www.aeaweb.org/doi/10.1257/jel.20221698")
GUARDA=("Shlomo Benartzi, UCLA, quante volte la Borsa americana scende in un giorno e in un anno","https://newsroom.ucla.edu/stories/ucla-faculty-voice-avoid-stock-markets-apps-for-your-phone")
MIOPE=("Benartzi e Thaler, «Myopic Loss Aversion and the Equity Premium Puzzle», NBER, 1993","https://www.nber.org/papers/w4369")
L461=("Decreto legislativo 461 del 1997, le imposte sui guadagni degli investimenti, su Normattiva","https://www.normattiva.it/eli/id/1998/01/03/097G0497/CONSOLIDATED")
ART68=("Testo unico delle imposte sui redditi, articolo 68, valido fino al 31 dicembre 2026, con commento","https://leggeinchiaro.it/articolo-68-del-tuir/")
NUOVO=("Decreto legislativo 117 del 2026, il nuovo testo unico delle imposte sui redditi, su Normattiva","https://www.normattiva.it/eli/id/2026/07/03/26G00131/CONSOLIDATED")
TELEB=("Teleborsa, «Fisco: usare le minusvalenze per ridurre le tasse da pagare», 2025","https://www.teleborsa.it/Guide/2025/08/21/fisco-usare-le-minusvalenze-per-ridurre-le-tasse-da-pagare-1.html")
BHW=("Bikhchandani, Hirshleifer e Welch, «A Theory of Fads, Fashion, Custom, and Cultural Change as Informational Cascades», Journal of Political Economy, 1992","https://snap.stanford.edu/class/cs224w-readings/bikhchandani92fads.pdf")
RASSEGNA=("Bikhchandani, Hirshleifer, Tamuz e Welch, «Information Cascades and Social Learning», NBER, 2021","https://www.nber.org/system/files/working_papers/w28887/w28887.pdf")
CORREGGE=("Goeree, Palfrey, Rogers e McKelvey, «Self-Correcting Information Cascades», Review of Economic Studies, 2007","https://econpapers.repec.org/RePEc:oup:restud:v:74:y:2007:i:3:p:733-762")
GAP=("Morningstar, «US Mind the Gap 2026», i dieci anni fino a dicembre 2025","https://www.morningstar.com/content/cs-assets/v3/assets/blt9415ea4cc4157833/blt852a4301adc2f5db/6a7373d51f7b5ae2da78e1e8/US_Mind_the_Gap_2026.pdf")
CRITICA=("Fulkerson, Jordan, Riley e Yan, «Bad Timing Does Not Cost Investors 15% of Their Funds' Returns», Financial Analysts Journal, 2026","https://rpc.cfainstitute.org/research/financial-analysts-journal/2026/bad-timing-does-not-cost-investors-funds-returns")
CROLLO=("Il Sole 24 Ore, i dieci peggiori crolli di Piazza Affari","https://en.ilsole24ore.com/art/12-march-2020-1692percent-covid-AGTuUPyD")
RIMBALZO=("AGI, le Borse europee il 24 marzo 2020","https://www.agi.it/economia/news/2020-03-24/coronavirus-borse-europee-7799806/")
PERSIST=("S&P Dow Jones Indices, «U.S. Persistence Scorecard», fine 2025","https://www.spglobal.com/spdji/en/documents/spiva/persistence-scorecard-year-end-2025.pdf")
SPIVA=("S&P Dow Jones Indices, «SPIVA Europe», metà 2026","https://www.spglobal.com/spdji/en/documents/spiva/spiva-europe-mid-year-2026.pdf")

ck(.5*150-.5*100,25); ck(.5*150-.5*200,-25); ck(300*.26,78); ck(1000-78,922); ck(400*.26,104)
ck((180-200)/2,-10); ck((360+80+80-400)/4,30); ck(53-2*47,-41); ck(70-2*30,10); ck(.5*240-.5*100,70); ck(.5*240-.5*200,20); ck((190-110)/2,40); ck((190-220)/2,-15)
L('Ba2',4,1,
 stima("Si lancia una moneta. Se esce testa vinci 150 €. Se esce croce perdi 100 €.","In media, quanto guadagni a ogni lancio?",0,100,5,25,5,"€",
  "25 € a lancio. Eppure, negli esperimenti, tanti rifiutano scommesse come questa."),
 guarda(barre([["Vinci 150 €",[[150,'m']],"pesa 150"],["Perdi 100 €",[[100,'c'],[100,'g']],"pesa 200"],["Vinci 200 €",[[200,'m']],"pesa 200"]],max=200,leg=[['m','quello che vinci'],['c','quello che perdi'],['g','il peso in più, dentro']]),None,None),
 fai('scelta',"",None,"",
  scelte=dict(opz=[["Quella pagata 700","è in guadagno di 300 €","È quello che fanno in tanti: incassare un guadagno piace. Ma sul guadagno paghi le tasse, e in mano ti restano meno dei 1.000 € che ti servono.",0],
    ["Quella pagata 1.400","è in perdita di 400 €","Su una perdita non paghi tasse: in mano hai 1.000 € interi. E la perdita può togliere tasse a un guadagno futuro.",1],
    ["Nessuna, chiedo un prestito","così non perdo niente","La perdita c'è già, che tu venda o no: quell'azione oggi vale 1.000 €. In più pagheresti gli interessi del prestito.",0]],
   difendi=d3("Rally protesta: «Ma se vendo quella da 1.400, ammetto di aver sbagliato!» Che cosa gli rispondi?",[("Il passato non cambia: guarda da oggi",1),("Aspetta che torni a 1.400","Il prezzo che hai pagato non spinge l'azione a tornarci. Potrebbe non succedere mai."),("Hai ragione, vendi l'altra","Così paghi 78 € di tasse solo per non vedere una perdita che c'è già.")],"Per decidere serve una domanda sola: se oggi avessi 1.000 € in mano, la comprerei?"))),
 domanda("Un amico ha comprato azioni americane. Guarda quanto valgono ogni mattina, e ci sta male. In media i prezzi scendono in circa 47 giorni su 100, ma solo in circa 30 anni su 100. L'investimento è adatto a lui. Che cosa gli consigli?",
  [("Di guardarli una volta l'anno",1),("Di vendere tutto","—"),("Di guardarli di più, per abituarsi","—")],
  "—","—"),
 nome("Avversione alle perdite","—",
  [("la scommessa alla pari, per la pancia",r"\A{200}=\C{2}\times\B{100}"),("con le lettere",r"\A{G}=\C{\lambda}\cdot\B{L}")],
  [("G","la vincita che serve per accettare"),("L","quello che rischi di perdere"),(r"\lambda","quante volte una perdita pesa più di una vincita. Si legge «lambda»")],"Per i conti basta vincere più di 100 €. Per la pancia ne servono 200.",
  esame=[("avversione alle perdite","loss aversion"),("punto di riferimento: da dove conti guadagni e perdite","reference point"),("teoria del prospetto: guadagni e perdite pesati dal punto di riferimento, con una funzione del valore","prospect theory, value function"),("effetto disposizione: vendere chi sale e tenere chi scende","disposition effect")],
  regole=dict(anno=2026,x=["Se vendi un'azione a più di quanto l'hai pagata, sul guadagno paghi il 26%. La legge chiama il guadagno plusvalenza e la perdita minusvalenza.","Una perdita su un'azione si può togliere dai guadagni di altre vendite, nello stesso anno e nei quattro anni dopo. Così su quei guadagni paghi meno. Se la banca non fa i conti per te, la perdita va scritta nella dichiarazione dei redditi.","Non si toglie da tutto. I dividendi (i guadagni dati ai soci), le cedole (gli interessi sui prestiti) e di solito i guadagni dei fondi seguono altre regole.","Dal 1° gennaio 2027 si applica il nuovo testo unico delle imposte sui redditi, il decreto legislativo 117 del 2026."],fonti=[L461,ART68,NUOVO,TELEB])),
 piana=d3("Moneta: con testa vinci 80 €, con croce ne perdi 50. In media, quanto guadagni a ogni lancio?",[("15 €",1),("30 €","—"),("Zero, è una moneta","—")],"—"),
 tosta=d3("Con testa vinci 180 €, con croce ne perdi 100. Per te una perdita pesa il doppio di una vincita, e un lancio solo lo rifiuti. Ti offrono due lanci di fila, e tu guardi solo il totale. Che cosa cambia?",[("Accetti: in totale perdi più di rado",1),("Niente: è due volte la stessa scommessa","—"),("Peggiora: rischi 200 € invece di 100","—")],
  "—","—"),
 fondo=[perche("Quando una scommessa piace alla pancia?",["vinci G o perdi L, metà delle volte ciascuno","una perdita pesa λ volte una vincita uguale"],
   [(r"\tfrac12\,G-\tfrac12\,L","quello che dice il conto: la media dei soldi"),(r"\tfrac12\,G-\tfrac12\,\lambda\,L","quello che dice la pancia: la perdita vale λ volte tanto"),(r"\tfrac12\,G-\tfrac12\,\lambda L\ge0","la pancia accetta se il totale non è negativo"),(r"G\ge\lambda\,L","moltiplichi tutto per 2: la vincita deve essere almeno λ volte la perdita")],
   "Mettiamo che tu vinca 190 € o ne perda 110, con λ = 2.\n#la media dei soldi|(190 − 110) ÷ 2|40 €\n#quanto pesa la perdita|2 × 110|220\n#la media per la pancia|(190 − 220) ÷ 2|−15\n#la vincita che serve|2 × 110|220 €","Se λ = 1 perdere e vincere pesano uguale. Allora i conti e la pancia danno sempre la stessa risposta. Qui ogni euro pesa come gli altri. Nella teoria completa, più la cifra è grande, meno pesa ogni euro in più."),
  quandono("Quando il doppio non è il doppio","Il doppio è una media, non una legge. Gli studiosi hanno messo insieme 607 misure, prese da 150 ricerche: viene 1,96. Qui lo abbiamo arrotondato a 2.",
   [("Cifre molto piccole","in alcuni esperimenti la differenza quasi sparisce"),("Una perdita che ti mette nei guai","dire di no è ragionevole, non è un errore"),("Tante scommesse, guardate tutte insieme","le perdite in totale sono più rare, e fanno meno paura"),("Due persone diverse","possono avere pesi molto diversi")],
   "Rifiutare un rischio che non puoi reggere è giusto. L'errore è rifiutarne uno piccolo e buono solo perché lo guardi da solo."),
  spiega(("Che cos'è l'avversione alle perdite?",["perdere pesa più che vincere la stessa cifra","in media circa il doppio"]),
   ("Perché il prezzo che hai pagato non dovrebbe contare?",["è già successo e non cambia il futuro","conta solo per le tasse"]),
   ("Quando dire di no è giusto?",["quando la perdita ti metterebbe nei guai","un esempio con una cifra tua"]),
   ("Vinci 240 € o ne perdi 100, metà delle volte ciascuno. Quanto vale in media? E per una pancia con λ = 2?",r"\tfrac12\cdot240-\tfrac12\cdot100\quad\text{e}\quad\tfrac12\cdot240-\tfrac12\cdot200","+70 e +20","Ecco come si fa.\n#la media dei soldi|(240 − 100) ÷ 2|70 €\n#quanto pesa la perdita|100 × 2|200\n#la media per la pancia|(240 − 200) ÷ 2|20\nSono positive tutte e due: accettano i conti e accetta la pancia."))],
 adesso="Prima decide la pancia: io le chiedo i conti.",scena=[['specchio','−100 €'],['cento','+150 €',1]],
 fonti=[PESO,GUARDA,MIOPE,L461,ART68,TELEB],
 vero="Pensa a una cosa che tieni solo perché l'hai pagata cara. La ricompreresti oggi, a quello che vale oggi?")

ck(.36+.16,.52); ck(.16/.52,.3077,.0001); ck(48*.3077+16,30.8,.05); ck(.64/.68,.9412,.0001); ck(12.8/16,.8); ck(.09/.58,.1552,.0001); ck(.81/.82,.9878,.0001); ck(.4225/.545,.7752,.0001); ck(.147875/.2275,.65)
# la seconda strada: la fila simulata per intero, a coppie
def fila(p,q=1.0,male=0.0):
    for _ in range(200): male+=q*(1-p)**2; q*=2*p*(1-p)
    return male
ck(fila(.6),.3077,.0001); ck(fila(.7),.1552,.0001)
L('Ba2',4,2,
 stima("Due ristoranti, uno buono e uno no. Le persone arrivano una alla volta. Ognuna ha un indizio suo, giusto 6 volte su 10, e vede dove sono entrati gli altri.","Quante volte su 100 la fila finisce in quello sbagliato?",0,60,1,31,6,"",
  "Circa 31 volte su 100. Bastano due indizi sbagliati all'inizio, e da lì in poi copiano tutti.",esito="Circa"),
 guarda(fig('griglia',n=100,col=20,gruppi=[[36,'m'],[33,'a'],[16,'c'],[15,'g']],leg=[['m','36: subito in quello buono'],['a','33: buono, dopo un pareggio'],['c','16: subito in quello sbagliato'],['g','15: sbagliato, dopo un pareggio']],lab="Su 100 file, 69 finiscono nel ristorante buono e 31 in quello sbagliato"),None,None),
 fai('conto',"",None,"",
  titolo="Il ragionamento del terzo",conto=[
   scrivi("Mettiamo che il ristorante buono sia B. Allora i primi due hanno avuto un indizio giusto tutti e due. Su 100 file, quante volte succede? Fai 100 × 0,8 × 0,8.",64,"file",r=["Se è buono B, vedi due B","64 su 100"],ok="100 × 0,8 = 80, e 80 × 0,8 = 64.",no="Parti da 100. Prendi 8 su 10, poi ancora 8 su 10 di quello che resta."),
   scrivi("Adesso mettiamo che sia buono A. Allora hanno sbagliato tutti e due, e un indizio sbaglia 2 volte su 10. Su 100 file, quante volte succede? Fai 100 × 0,2 × 0,2.",4,"file",r=["Se è buono A, vedi due B","4 su 100"],ok="100 × 0,2 = 20, e 20 × 0,2 = 4.",no="Parti da 100. Prendi 2 su 10, poi ancora 2 su 10 di quello che resta."),
   scrivi("Tu hai visto due persone in B. Succede in 64 casi se è buono B, in 4 se è buono A. Quante volte su 100 è buono B? Dividi 64 per la somma dei due, poi fai per 100 e arrotonda.",94,"su 100",r=["Dopo due B, è buono B","94%"],ok="Dividi per tutti i casi in cui avresti visto due B.\n#tutti i casi|64 + 4|68\n#quelli in cui è buono B|64 ÷ 68|94%",no="La somma è 68. Fai 64 ÷ 68, poi per 100.",tol=.6),
   passo("Il tuo indizio dice A, e da solo è giusto 80 volte su 100. Che cosa fai?",[("Entro in B, come i primi due",1),("Entro in A, mi fido del mio","Il tuo indizio ne cancella uno dei loro due. Ne resta uno per B, quindi B è ancora il più probabile."),("Lancio una moneta","Alla pari non sei: due indizi per B, uno per A.")],r=["Il terzo entra in","B"],ok="Due indizi contro uno. Anche contando il tuo, B resta il più probabile.")]),
 domanda("Marco, Luca e Sara hanno comprato la stessa criptovaluta, cioè una moneta digitale. Marco l'ha presa perché l'aveva Luca. Luca perché l'aveva Sara. Sara perché ha visto un video. Quante opinioni indipendenti, cioè non copiate da un amico, hai davanti?",
  [("Una",1),("Tre","—"),("Nessuna","—")],"—","—"),
 nome("Cascata informativa","—",
  [("le file che finiscono male",r"\A{31\%}=\dfrac{\C{0{,}4}^2}{\B{0{,}6}^2+\C{0{,}4}^2}"),("con le lettere",r"\A{E}=\dfrac{\C{(1-p)}^2}{\B{p}^2+\C{(1-p)}^2}")],
  [("E","quante file finiscono in quello sbagliato"),("p","quante volte un indizio è giusto"),("1-p","quante volte è sbagliato")],"Il piccolo 2 in alto vuol dire due indizi di fila: 0,4 × 0,4 = 0,16, le 16 file su 100. E 0,6 × 0,6 = 0,36, le 36 file.",
  esame=[("cascata informativa","information cascade"),("comportamento gregario: fare quello che fanno gli altri","herding"),("segnale privato: l'indizio che hai solo tu","private signal"),("aggiornamento di Bayes: cambiare idea con un indizio nuovo","Bayesian updating")]),
 piana=d3("Davanti a un locale ci sono 30 persone. 28 sono entrate solo perché c'era la fila. Quante hanno scelto con la loro testa?",[("Due",1),("Trenta","—"),("Nessuna","—")],"—"),
 tosta=d3("Stessa storia, con indizi migliori: sono giusti 7 volte su 10. Quante file finiscono nel ristorante sbagliato?",[("Circa 16 su 100",1),("30 su 100","—"),("Nessuna","—")],"—","—"),
 fondo=[perche("Perché il terzo ignora il suo indizio?",["gli indizi sono indipendenti, e giusti con probabilità p","prima di vedere qualcosa, A e B sono alla pari","nel pareggio il secondo si fida del suo indizio"],
   [(r"\dfrac{p^2}{p^2+(1-p)^2}","la probabilità che sia buono B, dopo due scelte B"),(r"\dfrac{p^2(1-p)}{p^2(1-p)+(1-p)^2p}","adesso aggiungi il tuo indizio, che dice A"),(r"=\dfrac{p}{p+(1-p)}=p","dividi sopra e sotto per p(1 − p): il tuo indizio ne cancella uno dei due"),(r"p>\tfrac12\ \Rightarrow\ B","resta un indizio per B: conviene copiare")],
   "Prova con indizi giusti 65 volte su 100.\n#due indizi giusti|0,65 × 0,65|0,4225\n#due indizi sbagliati|0,35 × 0,35|0,1225\n#dopo due scelte B|0,4225 ÷ (0,4225 + 0,1225)|77,5%\n#col tuo indizio contro, se è buono B|0,4225 × 0,35|0,147875\n#col tuo indizio contro, se è buono A|0,1225 × 0,65|0,079625\n#la probabilità di B adesso|0,147875 ÷ (0,147875 + 0,079625)|65%\nÈ proprio quella di un indizio solo.","Se gli indizi sono giusti metà delle volte non dicono niente. Allora copiare o scegliere da soli è uguale."),
  quandono("Perché le cascate si rompono in fretta","Dietro cento persone possono esserci due indizi soli. Basta poco per far cambiare strada a tutti.",
   [("Arriva una notizia vera, e la sanno tutti","la fila può girarsi in un giorno"),("Qualcuno racconta che cosa sapeva, non che cosa ha fatto","tornano a girare informazioni nuove"),("Le persone hanno gusti diversi","copiano meno, e la fila si spezza"),("Le persone si fidano troppo del proprio indizio","negli esperimenti succede spesso: le file durano meno che nel modello")],
   "È un modello, non la Borsa vera. Ma aiuta a capire perché un prezzo può salire a lungo e poi scendere in fretta, anche se è cambiato poco."),
  spiega(("Che cos'è una cascata informativa?",["conviene copiare anche contro il proprio indizio","da lì in poi non entra più informazione"]),
   ("Perché può sbagliare tutta la fila?",["contano solo i primi","se sbagliano loro, gli altri li seguono, e ognuno ragiona bene"]),
   ("Quando una folla è davvero informata?",["quando ognuno decide senza vedere gli altri","quando le fonti sono diverse"]),
   ("Indizi giusti 9 volte su 10. Dopo due scelte uguali, quanto è probabile che siano giuste?",r"\dfrac{0{,}9^2}{0{,}9^2+0{,}1^2}","Il 99%","Ecco come si fa, su 100 file.\n#il primo è giusto|100 × 9 ÷ 10|90\n#anche il secondo|90 × 9 ÷ 10|81\n#il primo è sbagliato|100 ÷ 10|10\n#anche il secondo|10 ÷ 10|1\n#le file decise|81 + 1|82\n#la parte giusta|81 ÷ 82|99%"))],
 adesso="Prima di contare le persone, conto le fonti.",scena=[['banchetto','A, vuoto'],['negozio','B, 40 in fila',1]],serve="Ba2.4.1",
 fonti=[BHW,RASSEGNA,CORREGGE],
 vero="La prossima volta che ti consigliano qualcosa chiedi: «Tu da chi l'hai saputo?» Risali finché trovi il primo.")

R6=(-.06,-.15,.17,.11,-.03,.08); S=1
for r in R6: S*=1+r
ck(10000*S,10870.5,.6); ck(10000*S/1.17,9291.1,.1); ck(10000*.8*1.3,10400); ck(8000/104,76.92,.01); ck(8000/70,114.29,.01); ck(1000*1.3+9000,10300); ck(10300*.9,9270); ck(.7*.7,.49); ck(1-.3*.3,.91); ck(.71*.71,.5041); ck(5000*.7*1.4,4900)
ck(9.9-8.7,1.2); ck(.6**6,.0467,.0001); ck(math.sqrt(.5),.7071,.0001)
def tr(r): return [["Dentro",dict(t=f"t*{1+r}",s=f"s*{1+r}"),None],["Fuori",dict(t="t",s=f"s*{1+r}"),None]]
def turno(nome,b,x,r,d,f): o=tr(r); o[0][2]=d; o[1][2]=f; return dict(t=nome,b=b,x=x,opz=o)
L('Ba2',4,3,
 scommetti("Compri azioni, cioè pezzetti di aziende, per 10.000 €. Prima i prezzi scendono del 20%, poi risalgono del 30%. Tu esci dopo il calo e pensi di rientrare «quando si calma», cioè dopo la risalita.","Quanto hai, alla fine, rispetto a chi non ha toccato niente?",
  ["Uguale: il calo c'è stato per tutti","2.400 € in meno","Di più: ho evitato altri rischi"],1,
  "Tu hai 8.000 €, chi è rimasto 10.400. Il calo lo avete preso tutti e due. La risalita solo lui.",esito="Hai"),
 guarda(fig('linee',x=[0,2],s=[["","m",[[0,10000],[1,8000],[2,10400]]],["","c",[[1,8000],[2,8000]]]],y=[7000,11200],punti=[["0",0,"10.000 €"],["2",0,"10.400 €"],["2",1,"8.000 €"]],xl=[["0","oggi"],["1","dopo il calo"],["2","dopo la risalita"]],leg=[['m','chi resta'],['c','chi esce dopo il calo']],lab="Chi resta arriva a 10.400 euro, chi esce dopo il calo resta a 8.000"),None,None),
 fai('simula',"",None,"",
  simula=dict(stato=dict(t=10000,s=10000),mostra=[["Tu","t","e0"],["Chi non tocca niente","s","e0"]],fig=dict(v="t",u="n0",min=0,max=14500),cade=["0>1",""],ok="t>s",no="Chi non ha toccato niente ha 10.871 €, e tu non di più. I titoli dei giornali arrivavano dopo i prezzi. Puoi rigiocare: adesso sai già come va.",turni=[
   turno("Gennaio","gen","«Borse ai massimi, l'economia corre»",-.06,"I prezzi scendono del 6%.","I prezzi scendono del 6%. Eri fuori."),
   turno("Marzo","mar","«Piccola correzione, gli esperti: è un'occasione»",-.15,"Non era finita: −15%.","−15%. Eri fuori."),
   turno("Maggio","mag","«Panico sui mercati, miliardi in fumo»",.17,"Risalita del 17%, con i giornali che parlano ancora di panico.","Risalita del 17%. Eri fuori."),
   turno("Luglio","lug","«Risalita ingannevole, il peggio deve arrivare»",.11,"Il peggio era già passato: +11%.","+11%. Eri fuori."),
   turno("Settembre","set","«Torna la fiducia, comprano tutti»",-.03,"−3%.","−3%. Eri fuori."),
   turno("Novembre","nov","«Incertezza: meglio aspettare»",.08,"+8%.","+8%. Eri fuori.")])),
 domanda("Un fondo ha reso, cioè ha guadagnato, in media il 7% l'anno. I suoi clienti, in media, solo il 5%. Le spese sono già tolte da tutti e due i numeri. Da dove vengono i 2 punti che mancano?",
  [("Dalle date in cui hanno comprato e venduto",1),("Dalle commissioni, che paga il cliente","—"),("Da un errore: il fondo è uno solo","—")],"—","—"),
 nome("Rendimento dell'investitore","—",
  [("chi resta",r"\A{10.400}=\B{10.000}\times\C{0{,}80}\times\D{1{,}30}"),("chi esce dopo il calo",r"\A{8.000}=\B{10.000}\times\C{0{,}80}"),("con le lettere",r"\A{V}=\B{C}\,\C{(1+r_1)}\,\D{(1+r_2)}")],
  [("V","quello che hai alla fine"),("C","quello che hai messo"),("(1+r_1)","il calo: qui 1 − 20% = 0,80"),("(1+r_2)","la risalita: qui 1 + 30% = 1,30. C'è solo per chi è ancora dentro")],"Chi è uscito dopo il calo ha 10.400 − 8.000 = 2.400 € in meno.",
  esame=[("rendimento ponderato per il denaro: conta quando versi e quanto","money-weighted return"),("rendimento ponderato per il tempo: quello del fondo","time-weighted return"),("indovinare quando entrare e uscire","market timing")]),
 piana=d3("Hai 1.000 €. I prezzi scendono del 10% e tu vendi. Poi risalgono del 15%. Quanto hai?",[("900 €",1),("1.035 €","—"),("1.050 €","—")],"—"),
 tosta=d3("Per fare meglio di chi sta fermo devi indovinare l'uscita e anche il rientro. Sei bravo: ogni mossa la indovini 7 volte su 10, e una mossa non aiuta l'altra. Quante volte ti riescono tutte e due?",[("Circa 49 su 100",1),("Circa 70 su 100","—"),("Circa 91 su 100","—")],"—","—"),
 fondo=[perche("Quanto bravo devi essere?",["ogni mossa è giusta con probabilità p","servono giuste sia l'uscita sia il rientro, e l'una non aiuta l'altra"],
   [(r"p\cdot p=p^2","la probabilità di un giro intero giusto: uscita e rientro"),(r"p^2\ge\tfrac12","quello che vuoi: riuscirci almeno una volta su due"),(r"p\ge\sqrt{\tfrac12}","fai la radice quadrata, cioè il numero che moltiplicato per sé dà ½"),(r"p\ge0{,}707","circa 71 volte su 100, a ogni mossa")],
   "Mettiamo che tu indovini 6 mosse su 10.\n#una mossa giusta|6 ÷ 10|0,6\n#un giro giusto|0,6 × 0,6|36%\n#due giri di fila|0,36 × 0,36|12,96%\n#tre giri di fila|0,1296 × 0,36|4,67%\nAdesso prova con il 71%, cioè 0,71.\n#un giro giusto|0,71 × 0,71|50,41%","Contare i giri giusti non basta per sapere quanto guadagni. Un giro sbagliato, che ti fa saltare una grande risalita, può costare più di quanto rendono due giri giusti."),
  quandono("Quando uscire è giusto","Quanto costa sbagliare le date è discusso. Morningstar, una società che studia i fondi, ha guardato quelli americani nei dieci anni fino al 2025. Stima l'8,7% l'anno ai clienti contro il 9,9% dei fondi: 1,2 punti in meno. Uno studio del 2026 ha rifatto in un altro modo il conto che Morningstar aveva pubblicato nel 2025: le date sbagliate costano circa 0,1 punti l'anno. In ogni caso, restare non è un obbligo. Ci sono motivi buoni per vendere, e non dipendono dai prezzi.",
   [("I soldi ti servono presto","vendi: è cambiata la data"),("Hai scoperto che rischi più di quanto reggi","riduci una volta sola, con un piano"),("Hai trovato un fondo uguale che costa la metà","puoi cambiare, dopo aver contato le tasse"),("I giornali fanno paura","non è un motivo")],
   "Chiediti se venderesti anche con i prezzi fermi. Se sì, il motivo è buono. Se no, probabilmente è paura."),
  spiega(("Che cos'è il rendimento dell'investitore?",["quanto ha reso a te, con le tue date","può essere diverso da quello del fondo"]),
   ("Perché chi esce dopo un calo resta indietro?",["il calo lo ha già preso","la risalita non la prende più"]),
   ("Quando vendere ha senso?",["quando cambia la tua vita, non il prezzo","quando rischi più di quanto reggi"]),
   ("5.000 € scendono del 30% e poi risalgono del 40%. Quanto ha chi resta? E chi esce dopo il calo?",r"5.000\times0{,}70\times1{,}40\quad\text{e}\quad5.000\times0{,}70","4.900 € e 3.500 €","Ecco come si fa.\n#la parte che resta|100% − 30%|70%\n#dopo il calo|5.000 × 0,70|3.500 €\n#chi resta, dopo la risalita|3.500 × 1,40|4.900 €\n#chi esce resta indietro di|4.900 − 3.500|1.400 €\n#a chi resta mancano ancora|5.000 − 4.900|100 €\nIl 40% si conta su 3.500 €, quindi non basta a ripagare il 30% di 5.000."))],
 adesso="Il calo lo vedo sempre. Il rimbalzo solo se resto.",scena=[['grafico','−20%'],['scarpe','esco?',1]],serve="Ba2.2.1",
 fonti=[GAP,CRITICA,CROLLO,RIMBALZO],
 vero="Scrivi adesso, con calma, che cosa farai se i tuoi investimenti perdono il 20%. Tieni il foglio dove lo ritroverai.")

ck(sum(math.comb(10,k) for k in(8,9,10)),56); ck(math.comb(10,8),45); ck(56/1024,.0547,.0001); ck(56*56/1024,3.06,.01); ck(100/32,3.125); ck((2*6/2)**2,36); ck((2*10/4)**2,25); ck((2*5/1)**2,100); ck(32*32,1024); ck(80/2**4,5); ck(80/4,20); ck(730/10000,.073); ck((6*9+14*1)/20,3.4)
L('Ba2',4,4,
 stima("1.024 persone lanciano una moneta dieci volte ciascuna. È solo fortuna: nessuno può essere bravo a fare testa.","In media, quante fanno almeno otto teste su dieci?",0,300,2,56,14,"persone",
  "56 persone sembrano bravissime, per puro caso. E in media una di loro fa dieci teste su dieci.",esito="In media"),
 guarda(fig('colonne',x=["0","1","2","3","4","5","6","7","8","9","10"],s=[["","m",[1,10,45,120,210,252,210,120,0,0,0]],["","c",[0,0,0,0,0,0,0,0,45,10,1]]],et='n0',max=270,leg=[['c','otto teste o più: 56 persone'],['m','tutti gli altri']],lab="Quante persone fanno 0, 1, 2 e fino a 10 teste, in media, su 1.024"),None,None),
 fai('indagine',"",None,"",
  indizi=dict(titolo="Fondo Stella, la scheda",righe=[
   ["Primo su 100 fondi, nel 2025",None,1,"—"],
   ["Ha battuto l'indice 5 anni su 5",None,1,"—"],
   ["Costa lo 0,2% l'anno",None,0,"—"],
   ["I fondi che gestiamo oggi hanno reso in media il 9%",None,1,"—"],
   ["Contiene 1.500 aziende di 23 paesi",None,0,"—"],
   ["In un anno il valore si sposta di circa il 15%",None,0,"—"]])),
 domanda("Un sito vende previsioni. Un lunedì scrive a 8.000 persone: a metà dice che un'azione salirà, a metà che scenderà. Ogni lunedì riscrive, allo stesso modo, solo a chi ha ricevuto quella giusta. Dopo tre settimane che cosa pensano gli ultimi 1.000?",
  [("Che non sbaglia mai: tre su tre",1),("Che tira a indovinare","—"),("Che indovina metà delle volte","—")],"—","—"),
 nome("Errore dei sopravvissuti","—",
  [("chi fa dieci teste su dieci",r"\A{1}=\dfrac{\B{1.024}}{2^{\C{10}}}"),("con le lettere",r"\A{F}=\dfrac{\B{N}}{2^{\C{n}}}")],
  [("F","quanti ci riescono sempre, in media, per puro caso"),("N","quanti hanno provato"),("n","quante volte di fila è andata bene")],"Il 2 c'è perché, come con la moneta, a ogni prova ci riesce circa metà delle persone.",
  esame=[("errore dei sopravvissuti","survivorship bias"),("alfa: quanto fai meglio del mercato, a parità di rischio","alpha"),("statistica t: il vantaggio diviso il caso","t-statistic"),("eccesso di fiducia: credersi più bravi di quanto si è","overconfidence")]),
 piana=d3("80 persone lanciano una moneta quattro volte. In media, quante fanno quattro teste su quattro?",[("Cinque",1),("Nessuna, è troppo difficile","—"),("Venti","—")],"—"),
 tosta=d3("Un gestore, cioè chi investe i soldi degli altri, batte il mercato in media di 2 punti l'anno: il 2% in più. Ma ogni anno il caso sposta il suo risultato di circa 6 punti, in su o in giù. Dopo quanti anni il vantaggio è il doppio di quello che può fare il caso?",[("Circa 36",1),("Circa 9","—"),("Circa 4","—")],"—","—"),
 fondo=[perche("Quanti anni per distinguere bravura e fortuna?",["un vantaggio medio α ogni anno","il caso sposta il risultato di σ ogni anno, in su o in giù","quello che succede un anno non dipende dagli altri"],
   [(r"\alpha\,T","il vantaggio si somma: dopo T anni è T volte tanto"),(r"\sigma\sqrt{T}","il caso cresce con la radice degli anni: quelli buoni e quelli cattivi in parte si cancellano"),(r"\dfrac{\alpha T}{\sigma\sqrt T}=\dfrac{\alpha\sqrt T}{\sigma}\ge2","chiedi che il vantaggio sia almeno il doppio del caso"),(r"T\ge\left(\dfrac{2\,\sigma}{\alpha}\right)^2","isoli gli anni: moltiplichi per σ, dividi per α, fai il quadrato")],
   "Mettiamo che α sia 4 punti e σ 10 punti.\n#due volte sigma|2 × 10|20\n#diviso alfa|20 ÷ 4|5\n#al quadrato: gli anni|5^2|25\nLa prova, dopo 25 anni.\n#il vantaggio|4 × 25|100\n#il caso: la radice di 25 è 5|10 × 5|50\n#quante volte tanto|100 ÷ 50|2","Il 2 è una scelta. Vuol dire che, senza nessuna bravura, un vantaggio così grande esce circa 2 volte su 100. Ma se guardi mille gestori, una ventina ci arriva lo stesso per caso."),
  quandono("Quando il passato dice qualcosa","Non tutto è caso, ma restare in cima è raro. Negli Stati Uniti, prendi i fondi azionari che nel 2021 erano tra i migliori 25 su 100. Quasi nessuno è rimasto in quel gruppo ogni anno, fino alla fine del 2025. In Europa, in dieci anni, circa quattro fondi azionari su dieci sono stati chiusi o uniti ad altri.",
   [("I costi","chi costa tanto oggi, di solito costa tanto anche domani"),("Quanto si muove il valore","di solito resta simile da un anno all'altro"),("L'ultimo posto, per colpa dei costi","tende a ripetersi: i costi si pagano ogni anno"),("Il primo posto","si ripete molto di rado")],
   "Il passato aiuta più a scartare i peggiori che a trovare i migliori."),
  spiega(("Che cos'è l'errore dei sopravvissuti?",["guardare solo chi è rimasto","chi è andato male è sparito dai dati"]),
   ("Perché un risultato eccezionale può essere solo fortuna?",["se provano in tanti qualcuno ci riesce","in media uno su 2 alla n"]),
   ("Quando un successo dice qualcosa?",["quando le prove sono tantissime","quando sai quanti hanno provato"]),
   ("Un gestore batte il mercato di 1 punto l'anno, e il caso ne sposta 5. Quanti anni servono perché il vantaggio sia il doppio?",r"\left(\dfrac{2\times5}{1}\right)^2","100 anni","Ecco come si fa.\n#due volte il caso|2 × 5|10\n#diviso il vantaggio|10 ÷ 1|10\n#al quadrato|10^2|100\nCon un vantaggio così piccolo una carriera intera non basta."))],
 adesso="Prima di stupirmi chiedo quanti hanno provato.",scena=[['dadi','1.024 persone'],['corona','un genio?',1]],serve="Ba2.2.4",
 fonti=[PERSIST,SPIVA],
 vero="Alla prossima storia di successo fatti una domanda: quanti hanno fatto la stessa cosa, e nessuno li ha intervistati?")

# ---- l'ingresso del capitolo e le consegne degli esercizi
racconto('Ba2',4,"Rally entra nella casa degli specchi. In uno sembra più alto, in un altro più bravo di com'è. Con i soldi succede lo stesso: quello che senti e quello che dicono i conti non sono uguali.",
 ["accorgerti quando decide la paura", "contare le fonti invece delle persone", "distinguere la fortuna dalla bravura"])
consegna('Ba2-4-1',"Tocca l'azione che venderesti","Ti servono 1.000 €. Hai due azioni, cioè pezzetti di due aziende. Oggi valgono 1.000 € tutte e due. Una l'avevi pagata 700, l'altra 1.400. Per il futuro sono uguali. Se vendi in guadagno, sul guadagno paghi il 26% di tasse. Quale vendi?")
consegna('Ba2-4-2',"Fai i conti, uno alla volta: segui il tuo indizio o la fila?","Due ristoranti, A e B, uno buono e uno no. All'inizio sono alla pari: può essere buono A o B. Sei il terzo della fila. I primi due sono entrati in B, il tuo indizio dice A. Ogni indizio è giusto 8 volte su 10.")
consegna('Ba2-4-3',"Dentro o fuori? Prova a fare meglio di chi non tocca niente","Parti con 10.000 €. Sono dodici mesi, sei decisioni. Leggi il giornale e scegli se tenere i soldi in Borsa per i due mesi dopo. Com'è andata lo scopri dopo. Vinci se alla fine hai più di chi non tocca niente.")
consegna('Ba2-4-4',"Tocca le 3 righe che sembrano bravura, ma non la dimostrano","Un fondo ti si presenta così. Tre righe vantano un risultato che può venire dal caso, o da come è fatto il conto. L'indice dice come vanno, in media, le aziende in Borsa: batterlo vuol dire fare meglio del mercato.")
