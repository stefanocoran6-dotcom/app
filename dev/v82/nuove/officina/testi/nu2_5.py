"""Nu2, capitolo 5, «Le macchine imparano?». La scuola dei robot."""
from scrivi import *
import numpy as np
ck(9+1+4,14); ck(0+16+4,20); ck(2**2+5+3,12)
L('Nu2',5,1,
 stima("Un programma studia 5.000 vecchi prestiti, e impara a dire chi pagherà. Su quei 5.000 indovina sempre: 100%. Lanciando una moneta si arriva a 50.","Su clienti mai visti, quante volte su cento indovina?",0,100,1,54,8,"",
  "54. Poco più di una moneta. Aveva imparato i clienti a memoria, non che cosa li fa pagare.",esito="Ne indovina"),
 guarda(barre([["Primo programma, casi studiati",[[100,'n']],"100"],["Primo programma, casi nuovi",[[54,'c']],"54"],["Secondo programma, casi studiati",[[84,'n']],"84"],["Secondo programma, casi nuovi",[[80,'m']],"80"]],max=112),
  "Sui casi studiati il primo sembra un genio. Su quelli nuovi il secondo lo stacca di 26 punti. Il numero grigio dice quanto ha studiato, quello colorato quanto ha capito.",
  "Uno studente impara le risposte del libro, l'altro impara a fare i conti. Al compito con i numeri cambiati si vede subito chi è chi.",
  "Cento su cento! Assunto."),
 fai('indagine',"Un fornitore ti manda la scheda del suo programma per i prestiti.","Quali righe dicono che ha imparato a memoria?",
  "Il segno più chiaro è il salto tra casi studiati e casi nuovi. Se quel secondo numero manca, chiedilo.",
  indizi=dict(titolo="La scheda del fornitore",righe=[
   ["Sui casi studiati indovina il 100%",None,1,"Nei prestiti c'è sempre un po' di sfortuna. Chi la indovina tutta l'ha copiata."],
   ["Indovina anche i clienti con la data di nascita sbagliata",None,1,"Se segue pure gli errori di battitura, non sta seguendo una regola."],
   ["Cambiando dieci clienti cambiano quasi tutte le regole",None,1,"Una cosa capita non cambia per dieci casi su cinquemila."],
   ["Usa sette informazioni su sessanta disponibili",None,0,"Ha scartato: di solito è un buon segno."],
   ["Su clienti nuovi: non provato",None,1,"È l'unica prova che conta, e manca."],
   ["Risponde in due secondi",None,0,"Comodo, ma non dice niente."]])),
 domanda("Un consulente ti mostra un metodo che avrebbe indovinato tutti i rialzi dal 2010 al 2025. Quale prova gli chiedi?",
  [("I risultati da quando l'ha scritto in poi",1),("Altri grafici degli stessi anni","Quegli anni li ha usati per costruirlo: sono il libro delle risposte."),("Una spiegazione più dettagliata","Si può spiegare benissimo anche una coincidenza.")],
  "Quali anni il metodo non ha mai visto?","Conta solo quello che è successo dopo. Tutto il resto è ripasso."),
 nome("Sovradattamento","Imparare a memoria il caso, insieme alla regola, si chiama **sovradattamento**. L'errore sui casi nuovi ha tre pezzi.",
  [("troppo semplice",r"\A{14}=\B{9}+\C{1}+\D{4}"),("sa tutto a memoria",r"\A{20}=\B{0}+\C{16}+\D{4}"),("con le lettere",r"\A{E}=\B{D^2}+\C{V}+\D{\sigma^2}")],
  [("E","l'errore sui casi nuovi, al quadrato"),("D","distorsione: quanto il modello è troppo semplice"),("V","varianza: quanto cambia se cambi gli esempi"),(r"\sigma^2","quello che nessuno può sapere prima")],"Il 100% era distorsione zero. Il prezzo era tutta varianza."),
 piana=d3("Due programmi dicono chi pagherà un prestito. Il primo indovina il 95% dei casi studiati e il 60% dei nuovi. Il secondo il 75% e il 73%. Chi scegli?",[("Il secondo",1),("Il primo: 95 è il voto più alto","È il voto sulle domande che conosceva già."),("Sono pari: la media è quasi uguale","I casi studiati non si contano: li ha già visti.")],"Sui clienti veri indovina 73 contro 60."),
 tosta=d3("Hai solo 100 casi. Se ne tieni 20 da parte per la prova, ne restano pochi per imparare. Come fai a usarli tutti senza barare?",[("A turno: cinque gruppi, ognuno fa da prova una volta",1),("Li uso tutti per imparare, e poi per la prova","Così la prova ha le risposte sul banco."),("Ne copio altri 100 uguali ai primi","Copie degli stessi casi non aggiungono niente.")],
  "Si chiama validazione incrociata. Ogni caso viene previsto una volta da un modello che non l'aveva visto.","E se la parte tenuta da parte cambiasse ogni volta?"),
 fondo=[perche("Da dove vengono i tre pezzi?",["y è la regola vera f più un rumore σ²","la previsione cambia se cambi gli esempi"],
   [(r"\mathbb{E}(y-\hat y)^2=\mathbb{E}(f-\hat y)^2+\sigma^2","il rumore dei casi nuovi non lo può sapere nessuno"),(r"f-\hat y=(f-\mathbb{E}\hat y)+(\mathbb{E}\hat y-\hat y)","aggiungi e togli la previsione media"),(r"\mathbb{E}(f-\hat y)^2=(f-\mathbb{E}\hat y)^2+\mathrm{var}(\hat y)","al quadrato il pezzo misto ha media zero"),(r"\mathbb{E}(y-\hat y)^2=D^2+V+\sigma^2","i tre pezzi")],
   "Troppo semplice: 9 + 1 + 4 = 14. A memoria: 0 + 16 + 4 = 20.","Con infiniti esempi la varianza sparisce, e il modello complicato torna a vincere."),
  quandono("Come ci si difende","",
   [("Regolarizzare","una multa sui pesi grandi: un po' di distorsione, molta meno varianza"),("Più esempi","chi impara a memoria fa più fatica, e capisce prima"),("Dati in fila nel tempo","i gruppi non si mescolano: si prova sempre sul dopo"),("Clienti nuovi diversi dai vecchi","anche una prova fatta bene promette troppo")],
   "Il modello giusto non è il più semplice né il più ricco. È quello che sbaglia meno sui casi nuovi."),
  spiega(("Che cos'è il sovradattamento?",["imparare anche il caso, insieme alla regola","bravissimo sui casi vecchi, scarso sui nuovi"]),
   ("Perché un modello più ricco può sbagliare di più?",["segue ogni esempio, anche quelli strani","se cambi gli esempi cambia tutto"]),
   ("Quando un modello ricco conviene?",["quando gli esempi sono tantissimi","quando la prova sui casi nuovi lo conferma"]),
   ("Distorsione 2, varianza 5, rumore 3. Quanto fa l'errore?",r"2^2+5+3","12","La distorsione va al quadrato."))],
 adesso="Indovinare gli esempi non è capire. Conta il primo caso mai visto.",scena=[['libro','100% a memoria'],['pc','e i casi nuovi?',1]],serve="Nu2.1.2",
 vero="Quando vedi un metodo «provato su vent'anni di Borsa», chiedi in che giorno è stato scritto. Contano i risultati da lì in poi.")

# dodici clienti inventati: età, risparmi
CL=[(25,2500),(27,3000),(29,5000),(31,4000),(45,24000),(47,24000),(50,21000),(52,26000),(65,8000),(67,6500),(68,5000),(70,7000)]
def km(P,k):
    P=np.array(P,float); best=None
    for s in range(200):
        r=np.random.default_rng(s); C=P[r.choice(len(P),k,replace=False)]
        for _ in range(60):
            g=((P[:,None]-C)**2).sum(2).argmin(1); C=np.array([P[g==j].mean(0) if (g==j).any() else C[j] for j in range(k)])
        J=((P-C[g])**2).sum()
        if best is None or J<best[0]-1e-9: best=(J,g)
    return best[1]
def sil(P,g):
    P=np.array(P,float); D=np.sqrt(((P[:,None]-P)**2).sum(2)); s=[]
    for i in range(len(P)):
        a=D[i][(g==g[i])&(np.arange(len(P))!=i)]; s.append(0 if len(a)==0 else (min(D[i][g==j].mean() for j in set(g)-{g[i]})-a.mean())/max(a.mean(),min(D[i][g==j].mean() for j in set(g)-{g[i]})))
    return np.mean(s)
MI=[(a,b/1000) for a,b in CL]; Se=[sil(CL,km(CL,k)) for k in(2,3,4,5)]; Sm=[sil(MI,km(MI,k)) for k in(2,3,4,5)]
assert Se.index(max(Se))==0 and Sm.index(max(Sm))==1,(Se,Sm)
ge=km(CL,2); gm=km(MI,3); COL='amcg'
def pt(g,P):
    o=[]; mm={}
    for (a,b),j in zip(P,g): mm.setdefault(int(j),COL[len(mm)]); o.append([a,round(b/1000,1),mm[int(j)]])
    return o
ck(math.hypot(41,2000),2000,.5); ck(math.hypot(41,2),41,.06); ck(math.hypot(20,21000),21000,.05); ck(math.hypot(20,21),29); ck(math.hypot(4,3),5)
L('Nu2',5,2,
 scommetti("Di dodici clienti sai l'età e i risparmi. Un programma li divide in gruppi di simili. Poi qualcuno scrive i risparmi in migliaia di euro, invece che in euro.","I gruppi cambiano?",
  ["No: i clienti sono gli stessi","Sì","Solo se prima erano sbagliati"],1,
  "Sì. In euro ne venivano due, in migliaia ne vengono tre. I clienti non si sono mossi: è cambiato il metro."),
 guarda(fig('quadro',f=[["Risparmi in euro",fig('nuvola',x=[20,75],y=[-2,30],p=pt(ge,CL),xl=[["27","27 anni"],["66","66"]])],["Risparmi in migliaia",fig('nuvola',x=[20,75],y=[-2,30],p=pt(gm,CL),xl=[["27","27 anni"],["66","66"]])]]),
  "In euro due persone distano 41 anni e 2.000 €: l'età non si vede nemmeno. Contano solo i risparmi, e i giovani finiscono con i pensionati. In migliaia distano 41 e 2: adesso comanda l'età.",
  "Per dire quali città sono vicine puoi usare i chilometri o le ore di treno. Con i chilometri Milano è vicina a Lugano, con le ore di treno a Bologna. Le città sono le stesse.",
  "I gruppi c'erano già. Bastava trovarli!"),
 fai('secchi',"Adesso i gruppi li fai tu, con l'età e i risparmi insieme.","Metti ogni cliente nel suo gruppo",
  "Ida e Rina hanno quasi gli stessi risparmi e quarant'anni di differenza. Con il metro sbagliato erano gemelle.",
  secchi=["Comincia adesso","Mette da parte","Usa i risparmi"],scene=[
   ["Ida, 27 anni, 3.000 €",0,"Ha appena cominciato."],
   ["Rina, 68 anni, 5.000 €",2,"Poco più di Ida, ma alla fine del percorso."],
   ["Ugo, 47 anni, 24.000 €",1,"Nel pieno."],
   ["Leo, 29 anni, 5.000 €",0,"Gli stessi soldi di Rina, un'altra vita."],
   ["Mara, 50 anni, 21.000 €",1,"Ancora anni di lavoro davanti."],
   ["Elio, 65 anni, 8.000 €",2,"Sta per smettere di lavorare."]]),
 domanda("Una banca chiede a un programma di fare cinque gruppi di clienti, e a ognuno manda una pubblicità diversa. Come capisce se i gruppi servono?",
  [("Guarda se rispondono in modo diverso",1),("Controlla che siano davvero cinque","Gliene ha chiesti cinque: li farebbe anche con numeri a caso."),("Guarda se riesce a dare un nome a ognuno","Un nome si trova sempre, anche per un gruppo che non c'è.")],
  "Che cosa cambia, per la banca, se i gruppi sono finti?","Un gruppo è utile se ci fai qualcosa di diverso. Altrimenti è solo una riga tirata in mezzo a dei punti."),
 nome("k-medie","Dividere i punti in k gruppi intorno a k centri si chiama **k-medie**. Tutto dipende da come misuri la **distanza**.",
  [("Ida e Rina, in euro",r"\A{2.000}\approx\sqrt{\B{41}^2+\C{2.000}^2}"),("in migliaia",r"\A{41}\approx\sqrt{\B{41}^2+\C{2}^2}"),("con le lettere",r"\A{d}=\sqrt{\B{\Delta x}^2+\C{\Delta y}^2}")],
  [("d","quanto sono lontani due clienti"),(r"\Delta x","la differenza di età"),(r"\Delta y","la differenza di risparmi, nell'unità che hai scelto")],"Cambiando unità cambia chi è vicino a chi, e quindi i gruppi."),
 piana=d3("Vuoi che età e risparmi contino uguale. Che cosa fai prima di raggruppare?",[("Li metto sulla stessa scala",1),("Tolgo l'età","Allora non conta più per niente."),("Niente: ci pensa il programma","Il programma vede solo numeri: 20.000 è più grande di 47.")],"Si divide ogni misura per quanto oscilla di solito."),
 tosta=d3("Un programma divide dodici clienti in gruppi di simili. Più gruppi fa, più ognuno sta vicino al suo centro. Allora quanti ne fai?",[("Mi fermo quando uno in più non aiuta quasi più",1),("Il più possibile: dodici","Dodici gruppi da uno sono la lista dei clienti."),("Sempre due: più facili da spiegare","A volte sono tre, e uno finisce nel gruppo sbagliato.")],
  "Si guarda quanto scende la distanza a ogni gruppo in più. All'inizio crolla, poi quasi si ferma: lì c'è un gomito.","Il guadagno di ogni gruppo in più è sempre uguale?"),
 fondo=[perche("Perché k-medie prima o poi si ferma?",["J è la somma delle distanze dai centri, al quadrato","si alternano due mosse"],
   [(r"J=\sum_j\sum_{i\in C_j}\|x_i-m_j\|^2","quanto è disordinata la divisione"),(r"c(i)=\arg\min_j\|x_i-m_j\|^2","prima mossa: ognuno va dal centro più vicino, e J non può salire"),(r"m_j=\dfrac{1}{|C_j|}\sum_{i\in C_j}x_i","seconda mossa: il centro va nella media, e J scende ancora"),(r"J_{t+1}\le J_t","i modi di dividere sono finiti: a un certo punto non si muove più")],
   "Con i dodici clienti si ferma in pochi giri.","Si ferma in un buon punto, non per forza nel migliore: si riprova partendo da altri centri."),
  quandono("Quando i gruppi ingannano","",
   [("Misure con unità diverse","prima si portano sulla stessa scala"),("Gruppi lunghi, o a ciambella","k-medie li taglia a fette: gli piacciono rotondi"),("Dati senza nessun gruppo","te ne dà lo stesso, quanti ne chiedi"),("Partenza diversa","può dare gruppi diversi")],
   "Nessuno gli ha detto qual è la risposta giusta. Si chiama apprendimento non supervisionato."),
  spiega(("Che cosa fa k-medie?",["divide i punti in k gruppi","ognuno sta con il centro più vicino"]),
   ("Perché cambiando unità cambiano i gruppi?",["la distanza somma cose diverse","chi ha i numeri più grandi comanda"]),
   ("Quando i gruppi non servono?",["quando non cambia niente in quello che fai","quando vengono fuori anche da numeri a caso"]),
   ("30 anni e 10 mila €, contro 34 anni e 13 mila €. Quanto distano, in anni e migliaia?",r"\sqrt{4^2+3^2}","5","In euro sarebbero 3.000."))],
 adesso="I gruppi li decide anche chi sceglie il metro.",scena=[['salvadanaio','Ida, 27 anni'],['occhiali','Rina, 68 anni',1]],serve="Nu1.4.2",
 vero="Dividi in gruppi le tue ultime venti spese. Poi rifallo guardando quando le hai fatte, e non che cosa hai comprato.")

# ---- l'ingresso del capitolo e le consegne degli esercizi
racconto('Nu2',5,"In questa scuola i robot prendono tutti dieci. Poi esce una domanda che non era sul libro, e in classe cala il silenzio.",
 ["riconoscere chi ha imparato a memoria", "provare un modello su dati che non ha visto", "scegliere il metro prima di fare i gruppi"])
consegna('Nu2-5-1',"Tocca le 4 righe che dicono: ha imparato a memoria","Un fornitore ti manda la scheda del suo programma per i prestiti.")
consegna('Nu2-5-2',"Per ogni cliente tocca il suo gruppo","Adesso i gruppi li fai tu, guardando insieme l'età e i risparmi.")
