"""Az1, capitolo 3, «In che campo gioca?». Il campo da gioco: si guarda il settore prima dell'azienda.
Che cosa invecchia: le stime IATA sul 2026 nella 3 (le nuove escono a giugno e a dicembre), l'utile di Ryanair, gli aerei consegnati da Airbus e Boeing,
il numero dei settori nella 1 (cambia qualcosa nel 2028), le tasse al 26%. I numeri del 2008 sono arrotondati apposta: le fonti cambiano di un punto o due.
Le aziende dei conti in piccolo sono inventate. LONGi, Pfizer, Airbus, Boeing e Ryanair sono vere."""
from scrivi import *
CNBC=("CNBC, i settori dell'indice S&P 500 nel 2008 (solo prezzi, senza dividendi), 31 dicembre 2008","https://www.cnbc.com/2008/12/31/how-the-sp-500-sectors-ended-08.html")
GICS=("S&P Dow Jones Indices e MSCI, la classificazione dei settori GICS, 30 novembre 2026","https://press.spglobal.com/2026-11-30-S-P-DOW-JONES-INDICES-AND-MSCI-ANNOUNCE-REVISIONS-TO-THE-GLOBAL-INDUSTRY-CLASSIFICATION-STANDARD-GICS-R-STRUCTURE-IN-2028")
SOLE=("SolarPower Europe, Global Market Outlook 2025-2029, 6 maggio 2025","https://www.solarpowereurope.org/insights/outlooks/global-market-outlook-for-solar-power-2025-2029")
LONGI=("SMM, il bilancio 2024 di LONGi, 30 aprile 2025","https://news.metal.com/newscontent/103305480")
LIPITOR=("Pfizer, conti del terzo trimestre 2012, dal sito della SEC","https://www.sec.gov/Archives/edgar/data/0000078003/000007800312000008/pfe-9302012x10q.htm")
CPI60=("Codice della proprietà industriale, articolo 60: quanto dura un brevetto","https://www.brocardi.it/codice-della-proprieta-industriale/capo-ii/sezione-iv/art60.html")
SPC=("Commissione europea, i certificati che allungano i brevetti dei medicinali","https://single-market-economy.ec.europa.eu/industry/strategy/intellectual-property/patent-protection-eu/supplementary-protection-certificates-pharmaceutical-and-plant-protection-products_en")
IATA=("IATA, l'associazione delle compagnie aeree, stime dell'8 dicembre 2026","https://www.iata.org/en/pressroom/2026-releases/12-08-airline-margins-will-be-squeezed-in-2027/")
RYAN=("Ryanair, risultati dell'anno chiuso il 31 marzo 2026","https://investor.ryanair.com/wp-content/uploads/2026/05/FY26-Ryanair-Results.pdf")
AIRBUS=("Airbus, 793 aerei consegnati nel 2025","https://www.airbus.com/en/newsroom/press-releases/2026-01-airbus-reports-793-commercial-aircraft-deliveries-in-2025")
BOEING=("Manufacturing Dive, le 600 consegne di Boeing nel 2025","https://www.manufacturingdive.com/news/boeing-deliveries-q4-full-year-2025-commercial-airbus/809504/")
BOEING6=("FlightGlobal, i sei anni in perdita di Boeing","https://flightglobal.com/airframers/boeings-2024-results-bring-six-year-losses-to-36bn-as-ceo-eyes-streamlining-of-portfolio/161549.article")
FUSIONI=("Commissione europea, le nuove linee guida sulle fusioni, 7 dicembre 2026","https://competition-policy.ec.europa.eu/mergers/new-merger-guidelines_en")
BANCHE=("Statista, il settore finanziario dell'indice S&P 500 anno per anno","https://www.statista.com/statistics/987400/sandp-500-returns-financial-sector/")
CNN=("CNN Money, com'è finito il 2008 in Borsa, 31 dicembre 2008","https://money.cnn.com/2008/12/31/markets/SP500_year_end/index.htm")
BUFFETT=("CNBC, Warren Buffett e le compagnie aeree, 3 maggio 2020","https://www.cnbc.com/2020/05/03/coronavirus-has-upended-another-warren-buffett-bet-on-airlines.html")

# ------------------------------------------------------------------ 1. chi cade di più
ck(100-38.49,62,.5); ck(100-17.66,82,.5); ck(100-56.95,43,.5); ck(18/82,.22,.003)
ck(98*.4-30,9.2); ck((10-9.2)/10,.08); ck(80*.4-30,2); ck((10-2)/10/.2,4); ck(40/10,4)
ck(240*.3+60*.8-90,30); ck(240*.8*.3+60*.8-90,15.6); ck(240*.8*.3+60*.8*.8-90,6); ck((50*.84-30-4)/(50-30-4),.5); ck(50/16*.16,.5)
ck(300*.26,78)
L('Az1',3,1,
 stima("In una crisi molti rimandano l'auto nuova, ma il detersivo lo comprano ancora. È il 2008. Chi mette 100 $ in **azioni**, cioè in pezzi di aziende, comprando tutte le 500 più grandi d'America, a fine anno ne ritrova circa 62.","E chi li mette solo in quelle che vendono cibo e detersivi?",0,150,1,82,7,"$",
  "Circa 82 $. Perde anche lui, ma meno della metà di chi le ha comprate tutte.",esito="Ne ritrova"),
 guarda(barre([["Detersivi: vendite",[[98,'a'],[2,'n']],"98"],["Detersivi: guadagno",[[92,'m'],[8,'n']],"92"],["Bici: vendite",[[80,'a'],[20,'n']],"80"],["Bici: guadagno",[[20,'c'],[80,'n']],"20"],
   ["Azioni 2008: tutte le 500",[[62,'l'],[38,'n']],"62"],["Azioni 2008: cibo e detersivi",[[82,'g'],[18,'n']],"82"]],max=100,leg=[['n',"quello che si perde"]]),None,None),
 fai('abbina',"","","",coppie=[
   ["Fa dentifrici","Vende quasi come prima","I denti si lavano anche con meno soldi. È una difensiva."],
   ["Fa auto nuove","I clienti aspettano un anno","L'auto vecchia va ancora. È una ciclica."],
   ["Ripara auto vecchie","Può lavorare anche di più","Chi non cambia l'auto la deve far durare. La crisi di uno può essere il lavoro di un altro."],
   ["Ha dei supermercati","Vende, ma le marche che costano meno","La spesa si fa lo stesso, scegliendo prodotti più economici. Il guadagno può scendere un po'."],
   ["Fa macchinari per fabbriche","Gli ordini si fermano","Se una fabbrica vende meno, non ne compra di nuovi. È tra le più cicliche."]]),
 domanda("Nora ha delle azioni, cioè dei pezzi, di Velonda, un'azienda inventata che fa biciclette. In una crisi le bici si rimandano. Nora vuole aggiungere una seconda azienda che, proprio in quei mesi, soffra poco. Quale sceglie?",
  [("Una piccola azienda che fa dentifrici",1),("Una che fa macchine per le fabbriche di dentifrici","-"),("La più grande casa di automobili del mondo","-")],"-","-"),
 nome("Cicliche e difensive","-",[("l'azienda di bici",r"\A{80\%}=\B{20\%}\times\C{4}"),("da dove viene il 4",r"\C{4}=\dfrac{100-60}{10}"),("con le lettere",r"\A{\Delta G}=\B{\Delta V}\times\C{L}")],
  [("\\Delta G","di quanto scende il guadagno, in percentuale"),("\\Delta V","di quanto scendono le vendite, in percentuale"),("L","la **leva operativa**: quante volte il calo si ingrandisce. È quello che resta dopo i materiali, diviso il guadagno")],conto="Ne ritrova",
  esame=[("titoli ciclici e titoli difensivi","cyclical and defensive stocks"),("grado di leva operativa: la L","degree of operating leverage, DOL"),("beni di prima necessità e beni non essenziali","consumer staples, consumer discretionary"),("classificazione per settori","sector classification, GICS")]),
 piana=d3("Un'azienda fa cucine. Per ogni 1% di vendite in meno, il suo guadagno scende del 3%. Arriva una crisi, e le vendite scendono del 15%. Di quanto scende il guadagno?",[("Del 45%",1),("Del 15%","-"),("Del 5%","-")],"-","-"),
 tosta=d3("Velonda, un'azienda inventata, incassa 240 milioni dalle bici e 60 dai ricambi. Pagati i costi che seguono le vendite, le restano 30 centesimi per ogni euro di bici e 80 per ogni euro di ricambi. Le spese fisse sono 90 milioni. In una crisi le vendite di bici scendono del 20%, quelle di ricambi no. Quanto le resta, prima di togliere gli ammortamenti (cioè le macchine che si consumano), gli interessi e le tasse?",
  [("15,6 milioni",1),("6 milioni","-"),("24 milioni","-")],"-","-"),
 fondo=[perche("Lo stesso colpo, ingrandito due volte",["i materiali seguono le vendite, le spese fisse no","gli interessi sui debiti non cambiano","i prezzi restano uguali, e c'è ancora un guadagno su cui pagare le imposte"],
   [(r"\Delta G=\Delta V\times L_1\times L_2","il primo colpo è \\(\\Delta V\\), cioè quanto scendono le vendite. Dipende da che cosa vendi. Poi si ingrandisce due volte"),(r"L_1=\dfrac{M}{M-F}","la **leva operativa**. M è quello che resta delle vendite dopo i materiali, F sono le spese fisse"),(r"L_2=\dfrac{M-F}{M-F-I}","la **leva finanziaria**: l'effetto dei debiti. I sono gli interessi"),(r"L_1\times L_2=\dfrac{M}{M-F-I}","la leva totale: moltiplicando, M − F si semplifica. Le imposte non cambiano niente, perché tolgono la stessa parte prima e dopo")],
   "Prova con un'azienda dove M vale 50 milioni, F 30 e I 4. Mettiamo che le vendite scendano del 16%.\n#leva operativa|50 ÷ (50 − 30)|2,5\n#leva finanziaria|(50 − 30) ÷ (50 − 30 − 4)|1,25\n#leva totale|2,5 × 1,25|3,125\n#il guadagno scende del|16% × 3,125|50%\nAdesso rifacciamo i conti dall'inizio, per vedere se torna.\n#guadagno prima|50 − 30 − 4|16\n#delle vendite resta|100% − 16%|84%\n#guadagno dopo|50 × 84% − 30 − 4|8\n#è sceso del|(16 − 8) ÷ 16|50%",
   "La leva dipende da dove parti: se le vendite cambiano, cambia M, e il numero va rifatto. Se l'azienda guadagna quasi zero, il divisore va verso zero e la leva diventa enorme."),
  quandono("Quando l'etichetta inganna","Il settore dice dove guardare. Poi si guardano i conti di quella azienda.",
   [("Vende cibo, ma ha tanti debiti e adesso paga più interessi","il guadagno cade anche se le vendite tengono. Mettiamo che prima degli interessi guadagni 10 €\n#prima, con 2 € di interessi|10 − 2|8 €\n#dopo, con 6 € di interessi|10 − 6|4 €"),("Fa auto, ma guadagna soprattutto dai ricambi","una parte si comporta da difensiva"),("È difensiva, ma il prezzo dell'azione è già altissimo","può scendere lo stesso, se chi l'ha comprata si aspettava di più"),("La crisi colpisce proprio lei","nel 2020 restano a terra gli aerei, non le consegne a casa")],
   "La divisione in settori più usata si chiama GICS, dall'inglese «classificazione globale dei settori»: 11 settori, divisi in rami sempre più piccoli. Le bici stanno nei beni di consumo **non essenziali**, i detersivi in quelli **di prima necessità**.\nChi investe misura la stessa cosa sui prezzi. Il **beta** dice quanto si muove di solito un'azione quando tutto il mercato si muove, per esempio, dell'1%. Le cicliche di solito stanno sopra 1, le difensive sotto. Un anno solo non basta per calcolarlo, ma dà un'idea.\n#banche e assicurazioni, 2008|57 ÷ 38|1,5\n#cibo e detersivi, nel 2008|18 ÷ 38|0,47\nBanche e assicurazioni sono scese una volta e mezza il mercato, cibo e detersivi meno della metà."),
  spiega(("Che cos'è un'azienda ciclica?",["vende cose che si possono rimandare","quando l'economia va male, vende molto meno"]),
   ("Perché il guadagno scende più delle vendite?",["le spese fisse si pagano lo stesso","anche gli interessi sui debiti"]),
   ("Quando una difensiva delude?",["quando ha troppi debiti","quando il suo prezzo era già troppo alto"]),
   ("Dopo i materiali restano 80 €, le spese fisse sono 60 €. Le vendite scendono del 5%. Di quanto scende il guadagno?",r"5\%\times\dfrac{80}{80-60}","20%","Prima la leva, poi il calo.\n#la leva|80 ÷ (80 − 60)|4\n#il guadagno scende del|5% × 4|20%\nLa prova, rifacendo i conti.\n#prima|80 − 60|20 €\n#delle vendite resta|100% − 5%|95%\n#dopo|80 × 95% − 60|16 €\n#è sceso del|(20 − 16) ÷ 20|20%"))],
 adesso="In una crisi conta che cosa vendi: quello che si può rimandare cade di più.",scena=[['carrello','la spesa'],['auto','quella nuova',1],['tornado']],serve="Az1.2.3",
 vero="Guarda le spese di casa dell'ultimo mese. Dividile in due: quelle che faresti anche con pochi soldi, e quelle che rimanderesti. Accanto a ognuna scrivi chi la vende.",fonti=[CNBC,CNN,BANCHE,GICS])

# ------------------------------------------------------------------ 2. il settore che cresce
ck(25*20,500); ck(35*10,350); ck(35*20,700); ck(4*35,140); ck(150/500,.3); ck(30*20,600)
ck(1.33*.70,.931); ck(10.75+8.62,19.37); ck(1.25*.8,1); ck(15*.4/30,.2); ck(5*14000-50000,20000)
ck(1500-100*8,700); ck((700-500)*1000/2e6,.10); ck((1500-500-500)*1000/2e6,.25)
def padel(q):
    "le strade del gioco, rifatte in Python: quanti euro restano"
    c,o,k=120000,2,0; m=q[0]; c-=40000*m; o=7; g=lambda:m*1000*(24-2*(m+k+o))+15000*k
    c+=g(); 
    if q[1]=='altro': c-=40000; m+=1
    if q[1]=='tetto': c-=10000; m-=1; k=1
    o+=2
    if c<0: return None
    c+=g()
    if q[2]: c-=10000; m+=1; o-=1
    o-=3
    if c<0: return None
    c+=g()
    if q[3]: c-=40000; m+=1
    return c+g()
STRADE={(a,b,d,e):padel((a,b,d,e)) for a in(1,2,3) for b in('altro','tetto','niente') for d in(0,1) for e in(0,1)}
VINCE={k for k,v in STRADE.items() if v and v>120000}
assert VINCE and all(k[0]==1 and not k[3] for k in VINCE),VINCE
ck(padel((1,'tetto',1,0)),133000); ck(padel((1,'tetto',0,0)),123000)
G='(24-2*(m+k+o))'; UT=f'm*1000*{G}+15000*k'
L('Az1',3,2,
 scommetti("In un Paese la gente compra 100 pannelli solari l'anno. Li fanno quattro aziende, 25 a testa: insieme sono il **settore**. Ora la gente ne vuole 120. Ognuna vede la crescita, e si prepara a farne 10 in più.","Il settore cresce del 20%. Che cosa succede al guadagno di ogni azienda?",
  ["Sale: vende più pannelli","Resta uguale","Scende: vende più pannelli e guadagna meno"],2,
  "Scende, da 500 a 350 €. Le aziende hanno preparato troppi pannelli, e per venderli tutti il prezzo cala.",esito="Il guadagno"),
 guarda(barre([["Prima: la gente ne vuole",[[100,'a']],"100"],["Prima: le aziende ne fanno",[[100,'l']],"100"],["Ora: la gente ne vuole",[[120,'a']],"120"],["Ora: le aziende ne fanno",[[120,'l'],[20,'c','20']],"140"],
   ["Ognuna guadagnava",[[100,'m']],"500 €"],["Ora ognuna guadagna",[[70,'m'],[30,'n']],"350 €"]],max=140,leg=[['c',"i pannelli di troppo"]]),None,None),
 fai('simula',"","","",
  simula=dict(stato=dict(c=120000,m=0,k=0,o=2),mostra=[["I tuoi soldi","c","e0"],["I campi in città","m+k+o","n0"]],fig=dict(v="c",u="e0",min=0,max=140000),cade=["c<0","Hai finito i soldi. Prova a costruire di meno all'inizio."],ok="c>120000",
   no="Hai meno soldi di quando sei partito. Costruisci meno, e cerca qualcosa che gli altri non possono copiare subito.",turni=[
   dict(t="Anno 1",b="1°",x="In città ci sono 2 campi. Un'ora costa 40 € a chi gioca, e a te ne costa 20 tra luce e pulizie. Ogni campo lavora 1.000 ore l'anno: 1.000 × (40 − 20) = 20.000 € di guadagno. Costruirne uno costa 40.000 €. Quanti ne costruisci?",opz=[
     ["Uno",dict(c="c-40000",m="1",o="7"),"Un campo. Costruiscono anche i tre rivali: tra loro ne aprono 5."],
     ["Due",dict(c="c-80000",m="2",o="7"),"Due campi. Costruiscono anche i tre rivali: tra loro ne aprono 5."],
     ["Tre",dict(c="c-120000",m="3",o="7"),"Tre campi. Costruiscono anche i tre rivali: tra loro ne aprono 5."]]),
   dict(t="Anno 2",b="2°",prima=dict(c="c+"+UT),x="Adesso i campi sono {m+k+o|n0}. Per riempirli tutti, un'ora scende a {44-2*(m+k+o)|e0}. Quest'anno hai guadagnato {"+UT+"|e0}. In TV dicono che il padel crescerà ancora. Che cosa fai?",opz=[
     ["Costruisco un altro campo: 40.000 €",dict(c="c-40000",m="m+1",o="o+2"),"Un campo in più per te, e altri due per i rivali."],
     ["Copro un mio campo con un tetto: 10.000 €",dict(c="c-10000",m="m-1",k="1",o="o+2"),"È l'unico coperto in città: una scuola lo prenota per tre anni a 35 € l'ora. Guadagna 1.000 × (35 − 20) = 15.000 € l'anno. I rivali aprono altri due campi scoperti."],
     ["Tengo quello che ho",dict(o="o+2"),"I rivali aprono altri due campi."]]),
   dict(t="Anno 3",b="3°",prima=dict(c="c+"+UT),x="I campi sono {m+k+o|n0}. In quelli scoperti un'ora costa {44-2*(m+k+o)|e0}. Quest'anno hai guadagnato {"+UT+"|e0}. Un rivale è stanco e vende il suo campo a 10.000 €. Che cosa fai?",opz=[
     ["Lo compro",dict(c="c-10000",m="m+1",o="o-4"),"Lo paghi un quarto di uno nuovo. Intanto altri tre campi chiudono."],
     ["Lo lascio a lui",dict(o="o-3"),"Intanto altri tre campi chiudono."]]),
   dict(t="Anno 4",b="4°",prima=dict(c="c+"+UT),x="I campi sono {m+k+o|n0}, e un'ora scoperta vale {44-2*(m+k+o)|e0}. Quest'anno hai guadagnato {"+UT+"|e0}. Resta solo il quinto anno: poi i campi saranno da rifare, e non varranno più niente. Che cosa fai?",opz=[
     ["Costruisco un altro campo: 40.000 €",dict(c="c-40000+(m+1)*1000*(24-2*(m+1+k+o))+15000*k"),"Con un anno solo davanti, il campo non fa in tempo a ripagarsi."],
     ["Vado avanti così",dict(c="c+"+UT),"Passa anche il quinto anno, e incassi ancora."]])])),
 domanda("Un'azienda vende stampanti 3D. In un anno il settore vende il 25% di pezzi in più. Intanto arrivano nuovi produttori, e il prezzo scende del 20%. Quanto incassa in più tutto il settore?",
  [("Niente: incassa come prima",1),("Il 5% in più","-"),("Il 25% in più","-")],"-","-"),
 nome("Barriere all'ingresso","-",[("prima",r"\A{500}=\B{25}\times(\C{100}-\D{80})"),("dopo",r"\A{350}=\B{35}\times(\C{90}-\D{80})"),("con le lettere",r"\A{G}=\B{q}\,(\C{P}-\D{v})")],
  [("G","il guadagno di un'azienda"),("q","quanti pezzi vende"),("P","il prezzo di un pezzo"),("v","quanto costa farlo")],ritorno="q è salito da 25 a 35. Ma P è sceso da 100 a 90 €, e su ogni pannello resta la metà. Una barriera serve a questo: tenere alto P.",
  esame=[("barriere all'ingresso","barriers to entry"),("troppe fabbriche per i clienti che ci sono","excess capacity"),("rendimento del capitale investito, cioè dei soldi spesi: di solito dopo le imposte","return on invested capital, ROIC"),("costi irrecuperabili: quelli già spesi","sunk costs")],
  regole=dict(anno=2026,x=["Un **brevetto** vieta agli altri di copiare un'invenzione. In Italia dura 20 anni dal giorno della domanda, e non si può rinnovare (articolo 60 del codice della proprietà industriale).","Per i medicinali un certificato, previsto dalle regole europee, può aggiungere fino a 5 anni. Se il farmaco è stato studiato anche per i bambini, possono arrivare altri 6 mesi."],fonti=[CPI60,SPC])),
 piana=d3("In un Paese la gente vuole comprare 50.000 friggitrici. Cinque aziende vedono la crescita, e ognuna ne prepara 14.000 senza sapere delle altre. Quante restano nei magazzini?",[("20.000",1),("Nessuna: il settore cresce","-"),("36.000","-")],"-","-"),
 tosta=d3("Un'azienda è l'unica a poter vendere un farmaco. Lo vende a 50 €, e farlo le costa 20 €. Vende 1.000.000 di scatole l'anno. Poi il brevetto scade, e altri possono copiarlo. Il prezzo scende a 35 € e a lei restano 40 clienti su 100. Di quanto scende il guadagno su quel farmaco?",
  [("Dell'80%",1),("Del 30%, come il prezzo","-"),("Del 50%","-")],"-","-"),
 fondo=[perche("Quando smettono di aprire fabbriche?",["le fabbriche sono tutte uguali e fanno q pezzi l'anno","ogni fabbrica in più fa scendere il prezzo di b, e per semplicità le fabbriche non si consumano","chiunque può entrare. Entra finché guadagna più di quanto chiede chi mette i soldi: è il **costo del capitale**"],
   [(r"r=\dfrac{q\,(P-v)}{K}","quanto rende una fabbrica ogni anno. P è il prezzo, v la spesa per ogni pezzo, K il costo della fabbrica"),(r"r>c\ \Rightarrow\ \text{entra un altro}","c è il costo del capitale: quanto renderebbero gli stessi soldi altrove, con lo stesso rischio. Se la fabbrica rende di più, conviene aprirne una"),(r"P=a-b\,N","N sono le fabbriche, a il prezzo da cui si parte: ogni entrata lo abbassa"),(r"P^*=v+\dfrac{c\,K}{q}","ci si ferma quando r = c. Il cliente paga le spese, più quanto basta a chi ha messo i soldi. Niente di più")],
   "Prova con una fabbrica da 2.000.000 € che fa 1.000 pezzi. Spende 500 € per pezzo, e chi ci mette i soldi chiede il 10%. Mettiamo che il prezzo sia 1.500 € meno 100 € per ogni fabbrica.\n#con 5 fabbriche, il prezzo|1.500 − 100 × 5|1.000 €\n#la fabbrica rende|1.000 × (1.000 − 500) ÷ 2.000.000|25%\nÈ più del 10%, quindi ne aprono altre. Chi ha messo i soldi vuole 200.000 € l'anno, divisi su 1.000 pezzi.\n#quanto vuole, in un anno|2.000.000 × 10%|200.000 €\n#cioè, su ogni pezzo|200.000 ÷ 1.000|200 €\n#il prezzo a cui ci si ferma|500 + 200|700 €\n#quante fabbriche|(1.500 − 700) ÷ 100|8\n#la prova, con 8 fabbriche|1.000 × (700 − 500) ÷ 2.000.000|10%",
   "Nella realtà non ci si ferma al numero giusto. Una fabbrica si decide oggi e apre tra due anni. Così ne arrivano troppe, il rendimento scende sotto c, e ci vogliono anni prima che qualcuno chiuda."),
  quandono("Quando la crescita arriva anche ai soci","Serve qualcosa che tenga lontani gli altri. E bisogna sapere quanto dura.",
   [("Un brevetto","protegge finché non scade: la data si conosce prima"),("Clienti che per cambiare spendono tempo e soldi","restano anche se un rivale costa un po' meno"),("Una fabbrica enorme, con spese più basse per pezzo","chi parte piccolo spende di più e perde"),("Un settore fermo, dove nessuno vuole entrare","può rendere bene: non c'è da costruire, e i soldi tornano ai soci")],
   "Il Lipitor era un farmaco contro il colesterolo. Il 30 novembre 2011 in America scade la protezione del brevetto, e arrivano le copie. Tra luglio e settembre 2012 negli Stati Uniti incassa circa l'87% in meno di un anno prima. Il farmaco era lo stesso: era sparita la barriera.\n#ogni 100 $ di prima diventano|100 − 87|13 $\nPer questo, se un'azienda guadagna tanto, la prima domanda è: che cosa ferma gli altri, e fino a quando?"),
  spiega(("Che cos'è una barriera all'ingresso?",["quello che impedisce a un nuovo concorrente di entrare in un mercato","brevetti, licenze, marchio, grandezza, clienti che non cambiano"]),
   ("Perché la crescita può rovinare i guadagni?",["la vedono tutti, e tutti costruiscono","per vendere tutto il prezzo deve scendere"]),
   ("Quando i soci guadagnano davvero?",["quando chi vuole entrare resta fuori a lungo"]),
   ("Una fabbrica costa 800.000 € e guadagna 120.000 € l'anno. Arrivano dei rivali, e il guadagno scende a 40.000 €. Quanto rendeva, e quanto rende?",r"\dfrac{120.000}{800.000}\qquad\dfrac{40.000}{800.000}","15%, poi 5%","Dividi per il costo, per sapere quanto rende ogni euro speso.\n#prima|120.000 ÷ 800.000|15%\n#dopo|40.000 ÷ 800.000|5%"))],
 adesso="Un settore che cresce attira tutti. Conta che cosa tiene fuori gli altri.",scena=[['pannelloSolare','richiesti'],['gru','si costruisce',1],['fabbrichetta']],serve="Az1.2.1",
 vero="Pensa a un negozio che negli ultimi anni è spuntato dappertutto: poke, sigarette elettroniche, padel. Conta quanti ce ne sono vicino a te, e quanti hanno già chiuso.",fonti=[SOLE,LONGI,LIPITOR])

# ------------------------------------------------------------------ 3. le cinque forze
ck(1214/5,243,.3); ck(438/1.18/5,74,.4); ck((1214-47)/5-74.2,160,1); ck((47-21.6)/5,5,.1); ck(21.6/5,4.3,.03); ck(4.3/243,.0177,.0001)
ck(100-20-10-10-20-30,10); ck(2170/208.4,10.41); ck(3000-2100-150,750); ck(16/20,.8); ck(.25,25/100); ck(25/40,.625)
ck(60**2+40**2,5200); ck(40**2+35**2+25**2,3450); ck(3450-1600+800,2650); ck(3450-(2*20**2+35**2+25**2),800); ck(10000/3450,2.9,.005); ck(793/1393,.569,.0005); ck(56.9**2+43.1**2,5095.22)
L('Az1',3,3,
 stima("Nel 2026 le compagnie aeree di tutto il mondo portano circa 5 miliardi di passeggeri. Per ognuno incassano in media 243 $, contando anche bagagli e merci. Poi pagano aerei, carburante, stipendi, aeroporti e tutto il resto.","Alla fine, quanti dollari restano per ogni passeggero?",0,100,1,4,4,"$",
  "Circa 4 $, per l'esattezza 4,30. Lo stima a dicembre 2026 la IATA, l'associazione delle compagnie.",esito="Restano"),
 guarda(fig('cascata',r=[["Ti resta su un gelato",100,'a'],["I rivali",-20,'c'],["Chi entra adesso",-10,'c'],["Le granite",-10,'c'],["Chi ti vende il latte",-20,'c'],["Il cliente grosso",-30,'c'],["Adesso ti resta",'tot']],u='n0',leg=[['c',"chi si prende un pezzo, in centesimi"]]),None,None),
 fai('conto',"","","",titolo="Quanto resta, per ogni cliente",conto=[
   scrivi("Il volo. Vendi un biglietto a 120 € e ne spendi 100. Un rivale parte alla stessa ora e chiede 110 €. I clienti confrontano, quindi scendi anche tu a 110. Quanto ti resta?",10,"€",r=["Volo: dopo il rivale","10 €"],ok="Un rivale uguale a te ti ha tolto metà del guadagno.\n#prima|120 − 100|20 €\n#adesso|110 − 100|10 €",no="Togli le spese dal prezzo nuovo: 110 €."),
   passo("L'aeroporto chiede 6 € in più a passeggero, a te e al rivale. Il treno veloce fa la stessa strada e costa 110 €. Puoi alzare il prezzo?",[("No, i clienti prendono il treno",1),("Sì: lo alza anche il rivale","Il rivale sì, il treno no. Chi deve solo arrivare sceglie quello che costa meno.")],ok="Il treno è un **sostituto**: è un’altra cosa, ma risolve lo stesso problema. Il prezzo resta 110 €."),
   scrivi("Allora i 6 € li paghi tu. Quanto ti resta su ogni biglietto?",4,"€",r=["Volo: dopo l'aeroporto","4 €"],ok="#le nuove spese|100 + 6|106 €\n#ti resta|110 − 106|4 €",no="Le spese salgono da 100 a 106 €. Il prezzo resta 110."),
   scrivi("Il programma. Vendi ai dentisti un programma con dentro tutti i loro pazienti: 120 € al mese, e ne spendi 80. Un rivale chiede 110 €. Quanto risparmia in un anno un dentista che passa a lui?",120,"€",r=["Dentista: risparmia in un anno","120 €"],ok="#al mese|120 − 110|10 €\n#in un anno|10 × 12|120 €",no="Trova il risparmio di un mese, poi moltiplica per 12."),
   passo("Spostare tutti i pazienti nel programma nuovo gli costa 300 € e una settimana di lavoro. Che cosa fa di solito il dentista?",[("Resta con te",1),("Passa al rivale, che costa meno","In un anno risparmia 120 €, ma ne spende subito 300.\n#gli servono|300 ÷ 120|2,5 anni\nSolo per tornare in pari.")],ok="Per recuperare la spesa ci vorrebbero anni.\n#per tornare in pari|300 ÷ 120|2,5 anni"),
   scrivi("Quindi non devi abbassare il prezzo. Quanto ti resta, ogni mese, per ogni dentista?",40,"€",r=["Programma: resta","40 €"],ok="#ti resta|120 − 80|40 €",no="Il prezzo è ancora 120 €, le spese 80."),
   scrivi("Quante volte i 4 € del volo?",10,"volte",r=["Rispetto al volo","10 volte","tot"],ok="All’inizio incassavi 120 € in tutti e due i casi.\n#quante volte|40 ÷ 4|10",no="Dividi 40 per 4.")]),
 domanda("Velonda, un'azienda inventata, vende le sue bici in media a 3.000 €, e ne spende 2.100. I motori li compra da pochissimi fornitori, e tutti chiedono 150 € in più. I clienti confrontano le bici online: se Velonda alza il prezzo, vanno altrove. A chi vanno quei 150 €?",
  [("Ai fornitori: a Velonda ne restano 750 per bici",1),("Ai clienti: a Velonda ne restano 750 per bici","-"),("A nessuno: a Velonda ne restano sempre 900","-")],"-","-"),
 nome("Le cinque forze","-",[("le compagnie aeree nel 2026",r"\A{1{,}8\%}=\dfrac{\B{4{,}30}}{\C{243}}"),("con le lettere",r"\A{m}=\dfrac{\B{U}}{\C{R}}")],
  [("m","il **margine netto**: quanta parte dell'incasso resta ai soci"),("U","l'utile: quello che resta dopo tutte le spese"),("R","i ricavi: quello che incassi")],conto="Restano",
  esame=[("le cinque forze di Porter","Porter's five forces"),("potere contrattuale di fornitori e clienti","bargaining power of suppliers and buyers"),("prodotti sostitutivi","threat of substitutes"),("costi di cambio: quanto costa lasciare un fornitore","switching costs")],
  regole=dict(anno=2026,x=["Se due rivali vogliono unirsi, e sono abbastanza grandi, serve il sì di un'autorità: la Commissione europea, o in Italia l'Autorità garante della concorrenza (AGCM).","Il 7 dicembre 2026 la Commissione ha approvato nuove linee guida. Valgono per le unioni comunicate dal 1° gennaio 2027.","Tra le cose che guarda c'è quanto il mercato è in mano a poche aziende. In «A fondo» vedi il numero che lo misura."],fonti=[FUSIONI])),
 piana=d3("Una compagnia di pullman incassa 80 € a passeggero e ne spende 77. Un fornitore chiede 2 € in più, e il prezzo del biglietto non può salire. Di quanto scende il guadagno?",[("Del 67%, cioè di due terzi",1),("Del 2,5%","-"),("Del 33%, cioè di un terzo","-")],"-","-"),
 tosta=d3("Su un'isola arrivano 100 viaggi al giorno: 60 in aereo, 25 con i traghetti Alfa e 15 con i traghetti Beta. I camion possono andare solo in traghetto. Sono 20 al giorno: 16 con Alfa e 4 con Beta, e pagano un biglietto tutto loro. Un camionista teme che Alfa alzi il prezzo dei camion. Quanta parte del mercato che conta per lui è in mano ad Alfa?",
  [("L'80%",1),("Il 25%","-"),("Il 62,5%","-")],"-","-"),
 fondo=[perche("Quanto è in mano a pochi un mercato?",["la **quota** di un'azienda è la sua parte delle vendite di tutti","le quote si scrivono come numeri: 40% è 40","la somma di tutte le quote fa 100"],
   [(r"H=s_1^2+s_2^2+\dots+s_n^2","l'**indice di Herfindahl-Hirschman**, HHI: ogni quota moltiplicata per sé stessa, poi la somma. Così le grandi pesano di più"),(r"H=n\cdot\left(\dfrac{100}{n}\right)^2=\dfrac{10.000}{n}","con n aziende uguali. Con una sola fa 10.000: è il massimo"),(r"2\left(\dfrac{s}{2}\right)^2=\dfrac{s^2}{2}","se un'azienda con quota s si divide in due parti uguali, il suo pezzo si dimezza"),(r"\Delta H=2\,s_1 s_2","se due aziende si uniscono succede il contrario. L'indice sale di due volte una quota per l'altra")],
   "Se un'azienda è sola ha 100 clienti su 100.\n#HHI, da sola|100^2|10.000\nSe invece sono dieci, tutte uguali, l'indice è basso.\n#HHI, con dieci aziende|10.000 ÷ 10|1.000\nAdesso prova con due bar: uno ha il 60% dei clienti della via, l'altro il 40%.\n#HHI dei due bar|60^2 + 40^2|5.200\nPoi tre aziende, con il 40, il 35 e il 25% del mercato.\n#HHI|40^2 + 35^2 + 25^2|3.450\n#è come averne, tutte uguali|10.000 ÷ 3.450|2,9 aziende\nLa prima si divide in due aziende rivali da 20.\n#il suo pezzo, prima|40^2|1.600\n#il suo pezzo, dopo|20^2 + 20^2|800\n#il nuovo HHI|3.450 − 1.600 + 800|2.650\n#è sceso di|3.450 − 2.650|800",
   "Il numero dipende da dove metti i confini del mercato. E da solo non basta. Due aziende sole possono farsi la guerra sui prezzi, e tante aziende possono avere clienti che non cambiano mai."),
  quandono("Quando il settore non decide tutto","Le cinque forze dicono quanto è difficile il campo. Chi vince lo decide anche l'azienda.",
   [("Settore durissimo, ma spese più basse di tutti","si può guadagnare. Ryanair, per esempio, nell'anno chiuso a marzo 2026 tiene circa 10 € a passeggero"),("Solo due grandi rivali, ma tanti errori","si può perdere lo stesso. Boeing, per esempio, ha perso circa 36 miliardi di dollari dal 2019 al 2024"),("Stesso margine oggi, forze diverse intorno","quello di chi ha clienti legati di solito dura di più"),("Margine basso, ma la merce gira in fretta","un supermercato tiene pochi centesimi per ogni euro, ma rivende lo scaffale tante volte l'anno. Rispetto ai soldi che ci ha messo, può rendere bene")],
   "Gli aerei di linea grandi li fanno quasi solo Airbus e Boeing. Nel 2025, per esempio, ne consegnano 793 e 600. Contiamo solo loro due.\n#in tutto|793 + 600|1.393\n#la quota di Airbus|793 ÷ 1.393|56,9%\n#la quota di Boeing|600 ÷ 1.393|43,1%\n#HHI|56,9^2 + 43,1^2|5.095\nÈ un mercato in mano a pochissimi. Per una compagnia aerea vuol dire poca scelta. Per Boeing non è bastato a guadagnare.\nAnche chi conosce bene queste forze può sbagliare. Warren Buffett, un investitore americano molto famoso, scrive all'inizio del 2008 che le compagnie aeree sono un pozzo senza fondo per chi ci mette i soldi. Nel 2016 compra azioni di quattro compagnie americane. Nel 2020, con la pandemia, le vende tutte in perdita."),
  spiega(("Quali sono le cinque forze?",["i rivali di oggi e quelli che possono arrivare","i sostituti","i fornitori e i clienti"]),
   ("Perché un prodotto che piace può non rendere?",["i clienti confrontano, e il prezzo non sale","chi vende i pezzi alza il suo"]),
   ("Quando le forze sono deboli?",["quando i clienti non cambiano facilmente","quando entrare costa molto"]),
   ("Tre aziende hanno il 50, il 30 e il 20% del mercato. Quanto vale l'HHI?",r"50^2+30^2+20^2","3.800 punti","Ogni quota va moltiplicata per sé stessa, poi si somma.\n#la prima|50^2|2.500\n#la seconda|30^2|900\n#la terza|20^2|400\n#+in tutto|somma|3.800"))],
 adesso="Piacere a tutti non basta: guarda chi può alzare il prezzo e chi no.",scena=[['aereo','tutti a bordo'],['biglietto','243 $',1],['pompaBenzina']],serve="Az1.3.2",
 vero="Pensa all'ultima cosa che hai comprato online. Quanti altri vendevano la stessa cosa? Poi pensa alla tua banca: quanto ti costerebbe cambiarla, in tempo e fatica?",fonti=[IATA,RYAN,AIRBUS,BOEING,BOEING6,BUFFETT])

racconto('Az1',3,"Rally fa l'arbitro in un campo in salita. La squadra che gioca in discesa segna di più, anche se non è la più forte. Alle aziende succede lo stesso. Il loro campo è il settore, cioè il gruppo di aziende che fanno lo stesso mestiere.",
 ["capire chi soffre di più in una crisi, e perché","scoprire dove finisce la crescita di un settore","trovare chi si prende i soldi dei clienti"])
consegna('Az1-3-1',"Unisci ogni azienda a quello che le succede","C'è una crisi. Le famiglie rinviano gli acquisti, le fabbriche anche. Per ogni azienda scegli la conseguenza. Hai finito quando sono tutte e cinque abbinate.")
consegna('Az1-3-2',"Apri campi da padel e chiudi con più soldi di quando sei partito","Hai 120.000 € e cinque anni. Altri tre in città hanno la tua stessa idea. Ogni campo in più fa scendere il prezzo di un'ora di 2 €, per tutti. Alla fine i campi non valgono più niente: contano solo i soldi.","Più di 120.000 € alla fine")
consegna('Az1-3-3',"Fai i conti a due aziende che incassano 120 €","Una vende voli, l'altra un programma per dentisti. A ogni domanda arriva una forza che spinge. Hai finito quando sai a chi resta di più, e quante volte.")
