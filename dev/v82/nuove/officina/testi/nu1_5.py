"""Nu1, capitolo 5, «Due cose si muovono insieme?». La giostra a due posti."""
from scrivi import *
import random
ck(20*math.sqrt(.5),14.14); ck(math.sqrt((400+0+0+400)/4),14.14); ck(20*math.sqrt((1-.5)/2),10); ck(15*math.sqrt(.5),10.6,.01); ck(math.sqrt((.5*30)**2+(.5*10)**2),15.81); ck(math.sqrt((.1*30)**2+(.9*10)**2),9.49); ck(10*math.sqrt((1+.28)/2),8); ck(-1/2,-.5); ck(-1/10,-.1)
L('Nu1',5,1,
 stima("Due azioni oscillano del 20% l'anno. Quello che fa una non c'entra niente con quello che fa l'altra. Ne compri metà e metà.","Quanto oscilla l'insieme?",0,25,.5,14.1,1.5,"%",
  "Circa il 14%. Slegate non vuol dire opposte: ogni tanto cadono insieme, per puro caso."),
 guarda(fig('tabella',righe=[["La prima","La seconda","Insieme"],["+20","+20","+20"],["+20","−20","0"],["−20","+20","0"],["−20","−20","−20"]]),
  "Fai finta che ognuna faccia +20 o −20, come due monete. I casi sono quattro, tutti ugualmente probabili. In due si annullano, in due no. Il rischio scende, ma non sparisce.",
  "Per annullarsi sempre dovrebbero fare il contrario una dell'altra. Slegate vuol dire solo che non si guardano. Due monete che non si guardano ogni tanto danno croce tutte e due.",
  "Non c'entrano niente tra loro, quindi si annullano. Giusto?"),
 fai('leva',"Il legame va da −1, sempre opposte, a +1, sempre uguali. Lo zero è «non si guardano».","Porta l'oscillazione dell'insieme al 10%",
  "A −0,5 il rischio si dimezza. Per farlo sparire servono due azioni opposte del tutto, e nella vita vera non si trovano quasi mai.",
  leva=dict(nome="Legame",min=-1,max=1,step=.1,da=1,u='n1',calc=dict(r="x",v="20*rad((1+x)/2)"),val=[["Ognuna oscilla del","0.2","%0"],["Insieme oscillano del","v/100","%1"]],ok="x==0-0.5",a=-.5,
   fig=fig('linee',x=[-1,1],s=[["","m","20*rad((1+x)/2)"]],y=[0,23],yl=[["20","20%: come una sola"]],punti=[["r",0,"{20*rad((1+r)/2)|n1}%"]],xl=[["-1","opposte"],["0","non si guardano"],["1","uguali"]]))),
 domanda("Nora ha un fondo che oscilla del 15%. Vorrebbe spostarne metà sull'oro, che oscilla del 15% anche lui e quasi non c'entra con il fondo. Marco dice: «Così hai due rischi». Chi ha ragione?",
  [("Nora: insieme oscillano di meno",1),("Marco: due cose rischiose rischiano di più","Contano insieme, non una per volta. Metà e metà, senza legame, fanno il 10,6%."),("Nessuno: resta il 15%","Resterebbe 15 solo se si muovessero sempre uguali.")],
  "I due movimenti sono legati?","Da 15 a 10,6%. Marco ha contato i rischi. Bisognava guardare se cadono negli stessi giorni."),
 nome("Il rischio di un portafoglio","Tre pezzi: quello che porta la prima, quello che porta la seconda, e quello che dipende dal **legame**, la correlazione.",
  [("metà e metà, senza legame",r"\A{14{,}1\%}=\sqrt{\B{10^2}+\C{10^2}+\D{0}}"),("con le lettere",r"\A{\sigma_p^2}=\B{w_1^2\sigma_1^2}+\C{w_2^2\sigma_2^2}+\D{2w_1w_2\,\rho\,\sigma_1\sigma_2}")],
  [(r"\sigma_p","quanto oscilla l'insieme"),(r"w_1\sigma_1","il peso della prima per la sua oscillazione: metà di 20 fa 10"),(r"w_2\sigma_2","lo stesso per la seconda"),(r"\rho","il legame: se è zero il terzo pezzo sparisce, se è negativo toglie")],conto="Insieme oscillano di circa il"),
 piana=d3("Due azioni uguali si muovono sempre al contrario. Le hai metà e metà. Quanto oscilla l'insieme?",[("Zero",1),("La metà","Quello che perde una lo guadagna l'altra, ogni volta: non resta niente."),("Come una sola","Sarebbe così se si muovessero uguali.")],"È l'unico caso in cui il rischio sparisce del tutto."),
 tosta=d3("Un'azione oscilla del 30%, un'altra del 10%, e non c'entrano niente tra loro. Quale divisione oscilla di meno?",[("10% nella prima, 90 nella seconda",1),("Tutto nella seconda: è la più calma","Sta al 10%. Con un decimo dell'altra si scende al 9,5%."),("Metà e metà","Sale al 15,8%: la prima è troppo agitata per pesare così tanto.")],
  "Aggiungere un pizzico di quella più rischiosa fa scendere il rischio. Sembra assurdo, ma i suoi giorni brutti cadono in giorni diversi.","Prova con i pesi: 0,1 × 30 e 0,9 × 10, al quadrato."),
 fondo=[perche("Tre azioni possono essere tutte opposte?",["n azioni con la stessa oscillazione σ, in parti uguali","ogni coppia ha lo stesso legame ρ"],
   [(r"\sigma_p^2=\dfrac{\sigma^2}{n}+\dfrac{n-1}{n}\,\rho\,\sigma^2","il rischio dell'insieme"),(r"\sigma_p^2\ge0","un'oscillazione non può essere meno di zero"),(r"1+(n-1)\,\rho\ge0","semplifichi σ² e n"),(r"\rho\ge-\dfrac{1}{n-1}","il legame medio ha un pavimento")],
   "Con due azioni si arriva a −1. Con tre ci si ferma a −0,5, con undici a −0,1.","Con tantissime il pavimento è zero. Se A va contro B e B contro C, allora A va con C."),
  quandono("Il legame cambia, e nel momento peggiore","Lo misuri sul passato. Poi arriva un giorno diverso.",
   [("Un crollo generale","quasi tutto scende insieme: il legame va verso 1"),("Due banche dello stesso paese","aggiungi un nome, non una differenza"),("Azioni e obbligazioni quando salgono i tassi","possono scendere tutte e due"),("Un legame misurato su dodici mesi","è poco più di un'impressione")],
   "La diversificazione funziona meglio nei giorni normali che in quelli terribili. Contaci, ma non troppo."),
  spiega(("Che cosa vuol dire che due azioni non sono legate?",["quello che fa una non dice niente sull'altra","non vuol dire che vanno al contrario"]),
   ("Perché mescolare fa scendere il rischio?",["in una parte dei casi si compensano","nei giorni brutti di una l'altra può star bene"]),
   ("Quando il rischio sparisce del tutto?",["solo se sono opposte in tutto e per tutto"]),
   ("Due azioni oscillano del 10%, con legame 0,28. Metà e metà, quanto oscillano?",r"10\%\times\sqrt{\dfrac{1+0{,}28}{2}}","8%","Un quinto in meno, gratis."))],
 adesso="Slegate non vuol dire opposte.",scena=[['grafico','20%'],['grafico','20%',1]],serve="Ba2.2.2",
 vero="Guarda due investimenti che hai, o due che conosci. Nel giorno peggiore dell'ultimo anno, sono scesi tutti e due?")

ck(.9*.9,.81); ck((.81-.81)/.19,0); ck((.9-.81)/.19,.47,.005)
# la nuvola delle stagioni: dentro ogni stagione nessun legame, tutte insieme sì
random.seed(4); NU=[]
for cx,k in((22,'a'),(50,'m'),(78,'c')):
    for a,b in((-9,2),(-6,-8),(-4,9),(-1,-3),(0,6),(3,-9),(5,3),(6,-4),(8,8),(-7,4),(2,0),(-3,-8)): NU.append([cx+a,cx+b,k])
def cor(P):
    n=len(P); mx=sum(p[0] for p in P)/n; my=sum(p[1] for p in P)/n
    return sum((p[0]-mx)*(p[1]-my) for p in P)/math.sqrt(sum((p[0]-mx)**2 for p in P)*sum((p[1]-my)**2 for p in P))
ck(cor([p for p in NU if p[2]=='c']),0,.06); ck(cor(NU),.92,.03)
L('Nu1',5,2,
 scommetti("Dove arrivano più vigili del fuoco, alla fine ci sono più danni. Mettiamo che i dati di mille incendi lo confermino.","Per avere meno danni conviene mandarne di meno?",
  ["Sì, lo dicono i dati","I dati devono essere sbagliati","No: c'è qualcosa che muove tutti e due"],2,
  "I dati sono giusti. Gli incendi grandi chiamano più vigili e fanno più danni. I due numeri salgono insieme perché un terzo li tira tutti e due.",esito="La risposta è"),
 guarda(fig('nuvola',x=[8,92],y=[8,92],p=NU,xl=[["10","pochi gelati"],["90","tanti gelati"]],yl=[["86","tanti occhiali da sole"]],leg=[['a','inverno'],['m','primavera'],['c','estate']]),
  "Ogni punto è una settimana. Tutti insieme: più gelati, più occhiali da sole. Adesso guarda un colore alla volta. Dentro la stessa stagione il legame non c'è più. Era il caldo a muovere tutti e due.",
  "Regala gelati per una settimana, a gennaio. Se ne mangiano tantissimi, e di occhiali da sole non se ne vende uno in più. Se cambi una cosa e l'altra non si muove, la prima non era la causa.",
  "Io a gennaio regalo gelati. Fidatevi."),
 fai('indagine',"Cinque titoli. Mettiamo che i dati siano giusti: in alcuni la causa potrebbe essere un'altra.","Dove si nasconde una terza cosa?",
  "Tre su cinque. I due buoni hanno qualcosa in comune: qualcuno ha cambiato una cosa sola, e poi ha guardato che cosa succedeva.",
  indizi=dict(titolo="I titoli di oggi",righe=[
   ["«Chi fa colazione prende voti più alti»",None,1,"Le famiglie con più tempo preparano la colazione, e seguono anche i compiti."],
   ["«Premio a metà dei venditori, scelti a sorte: hanno venduto di più»",None,0,"Scelti a sorte: prima del premio i due gruppi erano uguali. Resta solo il premio."],
   ["«Le zone con più cicogne hanno più nascite»",None,1,"Sono le zone di campagna: più tetti, più prati, e famiglie più grandi."],
   ["«Le aziende che ricomprano le proprie azioni vanno meglio»",None,1,"Le ricompra chi ha già tanti soldi in cassa, cioè chi andava già bene prima."],
   ["«Chiusa la corsia, la coda raddoppia. Riaperta, torna come prima»",None,0,"Togli la causa e l'effetto sparisce, la rimetti e torna. Meglio di così si può solo tirare a sorte."]])),
 domanda("Il prezzo delle case e il numero di telefoni nel mondo salgono da vent'anni. Tra i due grafici il legame è 0,97. Che cosa vuol dire?",
  [("Quasi niente: salgono entrambi nel tempo",1),("I telefoni fanno salire le case","Crescono insieme perché passano gli anni, non perché uno spinge l'altro."),("Un legame così forte non può essere un caso","Due serie che salgono, anche senza parentela, danno quasi sempre un legame altissimo.")],
  "Che cosa hanno in comune due linee che salgono sempre?","Guarda le variazioni, non i livelli. Nell'anno in cui i telefoni sono cresciuti di più, sono cresciute di più anche le case? Quasi mai."),
 nome("Variabile nascosta","Una terza cosa che muove le altre due si chiama **variabile confondente**. Il legame che resta dopo averla tolta è la **correlazione parziale**.",
  [("gelati e occhiali, tolto il caldo",r"\A{0}=\dfrac{\B{0{,}81}-\C{0{,}9}\times\D{0{,}9}}{0{,}19}"),("con le lettere",r"\A{\rho}=\dfrac{\B{\rho_{xy}}-\C{\rho_{xz}}\,\D{\rho_{yz}}}{\sqrt{1-\rho_{xz}^2}\,\sqrt{1-\rho_{yz}^2}}")],
  [(r"\rho","il legame che resta, tolta la terza cosa"),(r"\rho_{xy}","quello che si vede: gelati con occhiali"),(r"\rho_{xz}","gelati con caldo"),(r"\rho_{yz}","occhiali con caldo")],"Vigili e danni salivano insieme. La terza cosa era la grandezza dell'incendio."),
 piana=d3("Tra i bambini, chi ha le scarpe più grandi legge meglio. Che cosa c'è in mezzo?",[("L'età",1),("I piedi grandi aiutano a leggere","Compra scarpe più grandi a un bambino di tre anni, e aspetta."),("Niente, è un caso","Succede in tutte le scuole: un motivo c'è.")],"Crescendo si allungano i piedi e si impara a leggere."),
 tosta=d3("Da zero a otto ore di lavoro produci sempre di più. Da otto a sedici, sempre di meno. La correlazione tra ore e risultato viene circa zero. Allora non c'entrano niente?",[("C'entrano, ma il legame è curvo",1),("Giusto: zero vuol dire nessun legame","Zero vuol dire nessun legame in linea retta. Le curve non le vede."),("Servono più dati","Anche con un milione di giornate, una curva che sale e poi scende dà zero.")],
  "La correlazione cerca una linea retta. Prima di fidarti del numero guarda il grafico.","Disegna il risultato al passare delle ore."),
 fondo=[perche("Perché tolto il caldo resta zero?",["x e y dipendono tutti e due da z","tutto è misurato in deviazioni standard"],
   [(r"x=\rho_{xz}\,z+e_x","i gelati: una parte la spiega il caldo, il resto no"),(r"y=\rho_{yz}\,z+e_y","gli occhiali, allo stesso modo"),(r"\rho_{xy}=\rho_{xz}\,\rho_{yz}+\mathrm{cov}(e_x,e_y)","il legame che si vede: quello che passa dal caldo, più quello diretto"),(r"0{,}81-0{,}9\times0{,}9=0","il legame diretto non c'è")],
   "Due legami da 0,9 con il caldo bastano, da soli, a produrre 0,81.","Se il legame fosse 0,90 un pezzo diretto resterebbe: 0,09 diviso 0,19, cioè 0,47."),
  quandono("Come si trova una causa vera","Un legame è un indizio. Per avere una prova serve altro.",
   [("Tirare a sorte chi riceve la novità","il modo migliore: i gruppi partono uguali"),("Togliere la causa e rimetterla","se l'effetto la segue, ci sei quasi"),("La causa arriva prima dell'effetto","serve, ma non basta"),("Un legame altissimo","da solo non dimostra niente")],
   "In finanza esperimenti veri non se ne fanno quasi mai. Per questo sulle cause si litiga tanto."),
  spiega(("Che cos'è una variabile confondente?",["una terza cosa che muove le altre due","fa sembrare legate due cose che non lo sono"]),
   ("Perché un legame forte non prova una causa?",["può venire da una terza cosa","può venire dal tempo che passa"]),
   ("Quando puoi parlare di causa?",["quando cambi una cosa sola e l'altra si muove","meglio se chi la riceve è tirato a sorte"]),
   ("x e y hanno un legame di 0,72. Con z hanno legami di 0,9 e 0,8. Tolta z, quanto resta?",r"0{,}72-0{,}9\times0{,}8","Zero","Era tutto merito di z."))],
 adesso="Se due cose salgono insieme, cerco la terza.",scena=[['gelato','gelati'],['occhiali','occhiali?',1]],serve="Nu1.5.1",
 vero="Trova un titolo di giornale con «chi fa X ha più Y». Prova a scrivere la terza cosa che potrebbe spiegare tutto.")
ck(.72-.9*.8,0)

# ---- l'ingresso del capitolo e le consegne degli esercizi
racconto('Nu1',5,"La giostra ha due posti legati da un filo che non si vede. A volte salgono insieme. A volte uno sale e l'altro no.",
 ["calcolare quanto rischio sparisce mescolando", "capire se un legame è una causa", "trovare la terza cosa nascosta"])
consegna('Nu1-5-1',"Abbassa il legame finché l'insieme oscilla del 10%","Due azioni, metà e metà. Legame 1: si muovono sempre uguali. Zero: non si guardano. Meno 1: sempre opposte.","insieme oscillano del 10%")
consegna('Nu1-5-2',"Tocca i 3 titoli in cui la causa potrebbe essere un'altra","Cinque titoli di giornale. I dati sono giusti, la spiegazione forse no.")
