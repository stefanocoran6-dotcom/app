"""Nu1, capitolo 9, «È bravura o fortuna?». Il tiro a segno.
I due errori: «se uno scende, l'altro sale» vale solo con gli stessi dati. Con più dati scendono tutti e due, o uno resta fermo e l'altro scende.
Con il primo errore fermo al 5%, da un lato solo, e un effetto di 0,3 deviazioni standard la potenza è Φ(0,3√n − 1,645): 44% con 25 dati, 91% con 100."""
from scrivi import *
ck(20*.8,16); ck(180*.05,9); ck(9/25,.36); ck(5*12*4,240); ck(240*.05,12); ck(.64*.8,.512); ck(.36*.05,.018); ck(.018/.53,.034,.0001); ck(.025/.425,.0588,.0001); ck(.0495/.0575,.861,.001); ck(.04/.14,.2857,.0001); ck(1-.95**20,.6415,.0001); ck(180/20,9); ck(16/25,.64); ck(1000*.03,30); ck(64*.8+36*.05,53); ck(1.8/53,.034,.0001); ck(.045/(.08+.045),.36)
L('Nu1',9,1,
 stima("Un laboratorio prova 200 idee per guadagnare in Borsa. Venti sono buone. Il controllo ne riconosce 8 su 10, e promuove per sbaglio 5 idee cattive su 100.","Quante idee promosse, su cento, sono sbagliate?",0,100,1,36,8,"",
  "36 su cento. Il controllo sbaglia poco su ogni idea. Ma le idee cattive sono nove volte quelle buone."),
 guarda(fig('griglia',n=200,col=20,gruppi=[[16,'m'],[9,'c'],[4,'g'],[171,'b']],leg=[['m','16 buone, promosse'],['c','9 cattive, promosse'],['g','4 buone, bocciate'],['b','171 cattive, bocciate']]),
  "Il controllo promuove 25 idee: 16 buone e 9 cattive. Nove su venticinque è il 36%. Eppure ha sbagliato solo 5 volte su 100, come diceva di fare.",
  "È lo stesso conto dell'allarme. «Significativo» vuol dire che la campana ha suonato. Per sapere se il guaio c'è, devi sapere quanti guai ci sono in giro.",
  "C'è scritto «significativo». Quindi è vero, no?"),
 fai('indagine',"Una newsletter annuncia: «Comprare azioni di martedì rende di più. Risultato significativo».","Quali righe ti fanno dubitare?",
  "Il numero in grande non era sbagliato. Era uno solo, scelto tra 240.",
  indizi=dict(titolo="Come abbiamo fatto",righe=[
   ["Il caso, da solo, farebbe almeno così bene 3 volte su 100",None,0,"Da sola è una riga onesta. Il problema è quello che c'è intorno."],
   ["Abbiamo provato 5 giorni, 12 mesi e 4 orari",None,1,"Sono 240 combinazioni. Anche se nessuna funziona, una dozzina sembra buona per caso."],
   ["Dati dal 2010 al 2025",None,0,"Tanti anni di dati. Va bene, basta saperlo."],
   ["Funziona solo a marzo, alle dieci",None,1,"Più è stretto il caso, più è facile che sia stato pescato tra tanti."],
   ["I costi di compravendita sono già tolti",None,0,"Bene: di solito il guadagno sparisce proprio lì."],
   ["Non l'abbiamo ancora provato su dati nuovi",None,1,"È la prova che manca. Un'idea buona funziona anche dopo che l'hai trovata."]])),
 domanda("Un gestore investe i soldi degli altri. Un test sulla sua bravura dà p = 0,03. Che cosa vuol dire quel numero?",
  [("Un fortunato farebbe almeno così bene 3 volte su 100",1),("C'è il 3% di probabilità che sia fortuna","È il contrario: il 3% parte dall'ipotesi che sia fortuna. Quanto è probabile la fortuna dipende da quanti gestori bravi ci sono."),("È bravo al 97%","Per dirlo dovresti sapere quanti gestori bravi ci sono in giro.")],
  "Il conto comincia con: «Facciamo finta che sia solo fortuna».","Il valore p dice quanto sarebbe strano il risultato, se non ci fosse nessuna bravura. Non dice se la bravura c'è."),
 nome("Valore p","Quanto spesso il caso, da solo, darebbe un risultato almeno così estremo si chiama **valore p**. Sotto 0,05 si usa dire **significativo**.",
  [("promosse per sbaglio",r"\A{36\%}=\dfrac{\C{9}}{\B{16}+\C{9}}"),("con le lettere",r"\A{F}=\dfrac{\C{\alpha\,(1-b)}}{\B{w\,b}+\C{\alpha\,(1-b)}}")],
  [("F","quante promosse sono sbagliate"),(r"\alpha","quante cattive promuovi: 5%"),("w","quante buone riconosci: 80%. È la **potenza**"),("b","quante idee buone ci sono all'inizio: 10%")],conto="Sono sbagliate, su cento,",
  esame=[("valore p","p-value"),("ipotesi nulla: l'idea non funziona, è solo caso","null hypothesis"),("livello di significatività: la soglia, qui il 5%","significance level"),("quota di scoperte false: qui il 36%","false discovery rate")]),
 piana=d3("Provi 100 idee, e nessuna funziona. Il controllo promuove per sbaglio 5 volte su 100. Quante ne promuovi?",[("Circa 5",1),("Nessuna: non funzionano","Il controllo non lo sa. Ogni tanto il caso assomiglia a un'idea buona."),("Tutte","Ne boccia 95.")],"Cinque idee promosse, zero buone."),
 tosta=d3("Un controllo riconosce 8 idee buone su 10, e promuove per sbaglio 5 cattive su 100. Tra le promosse, 64 su 100 sono buone e 36 no. Le ricontrolli su dati nuovi. Quante sbagliate restano, su cento promosse due volte?",[("Circa 3",1),("Sempre 36: il controllo è lo stesso","Il controllo sì. Ma adesso si parte da 64 buone su 100, non da 10."),("18, la metà","Scendono molto di più: ne passa una su venti, non una su due.")],
  "Da 36 cattive ne passano 1,8. Da 64 buone ne passano 51. Una seconda prova vale più di cento decimali nella prima.","Quante delle 36 cattive passano ancora? E quante delle 64 buone?"),
 fondo=[perche("Da che cosa dipende il conto?",["una parte b delle idee è buona","il controllo ha potenza w ed errore α"],
   [(r"b\,w","idee buone, promosse"),(r"(1-b)\,\alpha","idee cattive, promosse per sbaglio"),(r"F=\dfrac{(1-b)\,\alpha}{b\,w+(1-b)\,\alpha}","le sbagliate, su tutte le promosse"),(r"b=50\%:\ 6\%\qquad b=1\%:\ 86\%","dipende quasi tutto da quante idee buone c'erano")],
   "Mettiamo b = 10%, w = 80%, α = 5%.\n#buone promosse|10% × 80%|8%\n#cattive promosse|(100% − 10%) × 5%|4,5%\n#le sbagliate, tra le promosse|4,5 ÷ (8 + 4,5)|36%","Se b = 0 tutte le promosse sono sbagliate, anche con un controllo severissimo."),
  quandono("Quando «significativo» non basta","",
   [("Hai provato venti cose","due volte su tre almeno una sembra buona per caso"),("Il campione è enorme","anche una differenza inutile diventa significativa"),("p = 0,06","non vuol dire «non funziona»: vuol dire «non lo so ancora»"),("Funziona ancora, su dati nuovi","adesso comincia a valere qualcosa")],
   "La domanda da fare è sempre la stessa: quante altre cose avete provato?"),
  spiega(("Che cos'è il valore p?",["quanto spesso il caso, da solo, darebbe un risultato almeno così estremo","parte dall'ipotesi che l'idea non funzioni"]),
   ("Perché tanti risultati significativi sono falsi?",["le idee cattive sono molte di più","pochi errori su tante fanno tante promosse per sbaglio"]),
   ("Quando un risultato merita fiducia?",["quando si ripete su dati nuovi","quando l'idea era plausibile già prima"]),
   ("Su 100 idee 20 sono buone. Il controllo ne riconosce la metà e sbaglia 5 volte su 100. Quante promosse sono sbagliate?",r"\dfrac{0{,}8\times0{,}05}{0{,}2\times0{,}5+0{,}8\times0{,}05}","29%","#la metà|1 ÷ 2|50%\n#buone promosse|20 × 50%|10\n#cattive promosse|80 × 5%|4\n#le sbagliate|4 ÷ (10 + 4)|29%\nPiù di una su quattro."))],
 adesso="«Significativo» è una campana che suona, non una prova.",scena=[['bersaglio','200 idee'],['lampadina','25 promosse',1]],serve="Nu1.6.1",
 vero="Alla prossima notizia «uno studio dimostra che», cerca due cose: quante persone hanno guardato, e se qualcun altro l'ha già rifatto.")

d9=2.3256+.8416; Ho=lambda t:9980*(1-Phi(t)); Mi=lambda t:20*Phi(t-3.167)
ck(Ho(2.3256),100,.1); ck(20-Mi(2.3256),16,.02); ck(100/16,6.25); ck(9980-100,9880)
K9=lambda x:15*Ho(3.5-.1*x)+300*Mi(3.5-.1*x); assert min(range(0,17),key=K9)==9; ck(K9(9),2410,15); ck(Mi(2.6),5.7,.05); ck(Ho(2.6),46.5,.2); ck(15*100+300*4,2700)
K10=lambda t:15*Ho(t)+3000*Mi(t); tb=min([i/100 for i in range(100,350)],key=K10); ck(tb,1.87,.02); ck(Ho(tb),307,8); ck(Mi(tb),1.95,.08); ck(15*9980/(300*20),24.95)
ck(46.5*15+5.707*300,2410,.5); ck(Ho(1.9),286.6,.05); ck(Mi(1.9),2.05,.005); ck(286.6*15+2.05*300,4914); ck(50*15+6*3000,18750); ck(300*15+2*3000,10500); ck(50*15+6*300,2550); ck(300*15+2*300,5100)
Pot=lambda n,d=.3,z=1.645:Phi(d*math.sqrt(n)-z); ck(Pot(25),.44,.005); ck(Pot(100),.91,.005); ck(1-Phi(1.645),.05,.0001); ck(.3*5-1.645,-.145); ck(.3*10-1.645,1.355); ck(1-Phi(2.326),.01,.0001); ck(3-2.326,.674); ck(Pot(100,z=2.326),.75,.005)   # la potenza, un lato solo: soglia al 5% e all'1%
L('Nu1',9,2,
 scommetti("Un controllo guarda 10.000 pagamenti, e 20 sono frodi. Ne ferma 116 e trova 16 frodi su 20.","Quante persone oneste ha bloccato per ogni frode trovata?",
  ["Nessuna: è un controllo severo","Circa una","Più di sei"],2,
  "Cento persone oneste per 16 frodi: più di sei a testa. E se lo rendi più severo, peggiora."),
 guarda(fig('tabella',righe=[["","Era una frode","Era tutto a posto"],["Bloccato","16","100"],["Passato","4","9.880"]]),
  "Si può sbagliare in due modi: fermare chi è onesto, o far passare chi non lo è. Con gli stessi dati, se stringi il controllo il primo errore sale e il secondo scende. Non c'è una soglia che li toglie tutti e due.",
  "Il controllo più severo blocca tutti: zero frodi, e zero clienti. Il più morbido fa passare tutti: nessuna telefonata di scuse, e venti furti. Il posto giusto sta in mezzo, e dipende da quanto costa ogni errore.",
  "Blocchiamo tutti! Zero frodi! ...Zero clienti?"),
 fai('leva',"Un cliente onesto bloccato costa 15 € di telefonate e scuse. Una frode che passa ne costa 300. I pagamenti sono sempre 10.000, con 20 frodi.","Trova la severità che costa meno",
  "Il punto migliore lascia passare quasi 6 frodi su 20. Prenderle tutte costerebbe molto di più, in clienti trattati da ladri.",
  leva=dict(nome="Severità",min=0,max=16,step=1,da=16,u='n0',calc=dict(t="3.5-0.1*x",h="9980*(1-N(t))",m="20*N(t-3.167)",c="15*h+300*m"),val=[["Onesti bloccati","h","n0"],["Frodi trovate su 20","20-m","n0"],["Costo in tutto","c","e0"]],ok="x==9",a=9,
   fig=barre([["Onesti bloccati, 15 € l'uno",[["15*h",'a']],"{15*h|e0}"],["Frodi passate, 300 € l'una",[["300*m",'c']],"{300*m|e0}"]],max=4400))),
 domanda("Un esame può dire «malato» a chi è sano, o «sano» a chi è malato. La malattia è grave, la cura è leggera. Come regoli la soglia?",
  [("Severa: meglio qualche falso allarme",1),("Morbida: i falsi allarmi spaventano","Qui un falso allarme costa poco. Un malato mandato a casa costa tantissimo."),("Nel punto dove sbaglia meno in tutto","Contare gli errori non basta: qui i due errori non costano uguale.")],
  "Quale dei due errori fa più male?","La soglia giusta non dipende solo dall'esame. Dipende da che cosa succede dopo ognuno dei due errori."),
 nome("Due tipi di errore","Fermare chi è innocente è un errore di **primo tipo**. Lasciar passare chi è colpevole è di **secondo tipo**. Quanti colpevoli trovi è la **potenza**.",
  [("onesti bloccati",r"\B{1\%}=\dfrac{100}{9.980}"),("frodi trovate",r"\C{80\%}=\dfrac{16}{20}"),("quanto costa, con le lettere",r"\A{K}=\B{\alpha}\,n_o\,c_1+(1-\C{w})\,n_f\,c_2")],
  [("K","quanto costano tutti gli errori"),(r"\alpha","quanti onesti blocchi, su cento"),("w","quante frodi trovi, su cento: la potenza"),("n_o,\\ n_f","quanti onesti e quante frodi ci sono"),("c_1,\\ c_2","quanto costa ognuno dei due errori")],"Cento onesti per 16 frodi. Più severo non voleva dire migliore.",
  esame=[("errore di primo tipo: un falso allarme","type I error"),("errore di secondo tipo: non vedere quello che c'è","type II error"),("potenza del test: 100% meno il secondo errore","power of a test"),("livello di significatività: il primo errore che accetti","significance level")]),
 piana=d3("Rendi più severo il controllo che ferma i pagamenti sospetti. I dati su ogni pagamento restano gli stessi. Che cosa succede?",[("Più ladri presi, più innocenti fermati",1),("Più ladri presi, e nessun altro effetto","Per prenderli abbassa la soglia, e ci finisce dentro anche qualche onesto."),("Ferma meno innocenti","È il contrario: più severo vuol dire fermarne di più.")],"Con gli stessi dati, se un errore scende l'altro sale."),
 tosta=d3("Un controllo ferma i pagamenti sospetti. Una frode che passava costava 300 €, adesso 3.000. Bloccare un onesto costa sempre 15. Dove si sposta la severità migliore?",[("Verso l'alto: più blocchi",1),("Verso il basso: meno blocchi","Se una frode costa dieci volte tanto, vale la pena disturbare più onesti."),("Resta lì: il controllo è uguale","Il controllo sì, i costi no. E la soglia dipende dai costi.")],
  "Adesso conviene bloccare circa 300 onesti pur di far passare solo 2 frodi. Quando cambiano i costi, cambia il giusto.","Che cosa costa di più, adesso, rispetto a prima?"),
 fondo=[perche("Dove sta la soglia migliore?",["si blocca chi ha un punteggio sopra t","i due errori costano c₁ e c₂"],
   [(r"K(t)=c_1n_o\,P_o(t)+c_2n_f\,\big(1-P_f(t)\big)","onesti sopra la soglia, frodi sotto"),(r"c_1n_o\,f_o(t)=c_2n_f\,f_f(t)","nel punto migliore, spostarsi di poco costa quanto fa risparmiare"),(r"\dfrac{f_f(t)}{f_o(t)}=\dfrac{c_1\,n_o}{c_2\,n_f}","il rapporto tra le due curve è uguale a quello tra i costi"),(r"\dfrac{15\times9.980}{300\times20}\approx25","blocca solo se quel punteggio è 25 volte più frequente tra le frodi")],
   "Mettiamo i costi dell'esercizio, 15 € per un onesto bloccato e 300 per una frode che passa. Mettiamo poi la severità 9, che in media blocca 46,5 onesti e lascia passare 5,707 frodi.\n#il costo|46,5 × 15 + 5,707 × 300|2.410 €\nIl controllo della banca blocca 100 onesti, e fa passare 4 frodi.\n#il costo|100 × 15 + 4 × 300|2.700 €","Se una frode non costa niente, il controllo migliore è nessun controllo. E tutto il conto vale con gli stessi dati. Con più dati le due curve si separano meglio, e i due errori possono scendere insieme."),
  quandono("Lo stesso ragionamento, con due medie","Chiedersi se due gruppi sono diversi vuol dire mettere una soglia. Il **test t** divide la differenza per il suo errore.",
   [("Differenza 2, errore 1","t = 2: al limite, se i dati sono tanti"),("Differenza 2, errore 0,5","t = 4: il caso non basta a spiegarla"),("Pochi dati, molto sparsi","la potenza è bassa: puoi non vedere una differenza che c'è"),("Vuoi vedere di più, senza più falsi allarmi","Servono più dati. Mettiamo un gestore che in media batte gli altri dello 0,3% al mese. Il suo vantaggio però oscilla dell'1%. Dividi, per sapere quanto è grande rispetto a quanto oscilla.\n#il vantaggio, in oscillazioni|0,3% ÷ 1%|0,3\nIl test cresce con la radice dei mesi. Mettiamo che promuova sopra 1,645: per caso ci si arriva 5 volte su 100. Conta un lato solo, chi fa meglio.\n#la radice di 25 mesi|25^(1 ÷ 2)|5\n#il suo test, in media|0,3 × 5|1,5\n#rispetto alla soglia|1,5 − 1,645|−0,145\n#la radice di 100 mesi|100^(1 ÷ 2)|10\n#il suo test, in media|0,3 × 10|3\n#rispetto alla soglia|3 − 1,645|1,355\nNella tabella della campana, sotto −0,145 sta il 44% dei casi, e sotto 1,355 il 91%. È la **potenza**: quante volte su 100 lo riconosci.\nCon le lettere \\(w=\\Phi(\\delta\\sqrt{n}-z)\\) dove δ è 0,3, n sono i mesi e z è la soglia. Φ dice quanta campana sta sotto quel numero. Il conto fa finta di sapere già quanto oscilla: se lo stimi da pochi mesi, la potenza è un po' più bassa."),
    ("Passi dalla soglia del 5% a quella dell'1%","Attento: in un test «più severo» vuol dire promuovere di **meno**. Scende il primo errore e sale il secondo. Prova con i 100 mesi di prima, e la soglia a 2,326: per caso ci si arriva 1 volta su 100.\n#rispetto alla soglia|3 − 2,326|0,674\nImmagina la tabella della campana, dove sotto 0,674 sta il 75% dei casi. Con gli stessi dati, la potenza è scesa dal 91 al 75%."),("I due gruppi erano diversi già prima","il test risponde bene alla domanda sbagliata")],
   "Il test t vuole dati slegati tra loro. Se sono pochi, anche una forma vicina alla campana. Quello classico vuole anche due gruppi che oscillano uguale: se no si usa il test di **Welch**."),
  spiega(("Quali sono i due errori possibili?",["fermare un innocente","lasciar passare un colpevole"]),
   ("Perché, con gli stessi dati, non scendono tutti e due?",["se stringi cresce il primo","se allarghi cresce il secondo","con più dati invece possono scendere insieme"]),
   ("Quando conviene essere severi?",["quando lasciar passare costa molto","quando disturbare un innocente costa poco"]),
   ("Un controllo blocca 100 onesti, a 15 € l'uno, e lascia passare 4 frodi da 300 €. Quanto costa in tutto?",r"100\times15+4\times300","2.700 €","Il punto migliore dell'esercizio, per esempio, costava 2.410 €.\n#in più|2.700 − 2.410|290 €"))],
 adesso="Con gli stessi dati, più severo vuol dire anche più innocenti fermati.",scena=[['tessera','10.000 pagamenti'],['scudo','116 bloccati',1]],serve="Nu1.9.1",
 vero="Ti hanno mai bloccato la carta per un acquisto normale? Era un errore di primo tipo. Qualcuno ha deciso che valeva la pena.")

# ---- l'ingresso del capitolo e le consegne degli esercizi
racconto('Nu1',9,"Al tiro a segno c'è sempre qualcuno che fa centro. Il proprietario del banco non dice mai quanti hanno provato.",
 ["capire che cosa vuol dire «significativo»", "dare un costo a ogni tipo di errore", "scegliere una soglia che conviene"])
consegna('Nu1-9-1',"Tocca le 3 righe che ti fanno dubitare","Una newsletter annuncia: «Comprare azioni di martedì rende di più. Risultato significativo».")
consegna('Nu1-9-2',"Abbassa la severità finché il costo in tutto è il più basso possibile","Un controllo cerca 20 frodi in 10.000 pagamenti. Bloccare un cliente onesto costa 15 €. Lasciar passare una frode ne costa 300.","il costo più basso")
