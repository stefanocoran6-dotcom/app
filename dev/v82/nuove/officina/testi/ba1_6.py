"""Ba1, capitolo 6, «La casa». Il cantiere dei Riva: casa da 200.000 €. Fonti controllate il 24 dicembre 2026.
DA RIGUARDARE ogni gennaio: imposte sull'acquisto, agevolazione prima casa, detrazione degli interessi.
La legge di bilancio 2027 (il 24 dicembre 2026 manca ancora il voto del Senato) porta a due anni i 18 mesi per la residenza e l'anno per il riacquisto: quando è in vigore, aggiornare regole e «Quando non vale» della 3. Varrà anche per chi al 1° gennaio 2027 ha i vecchi termini ancora aperti."""
from scrivi import *
GUIDA=("Banca d'Italia, «Il mutuo ipotecario in parole semplici», 2026","https://www.bancaditalia.it/pubblicazioni/guide-bi/guida-mutuo/Le-guide-della-Banca-d-Italia_Comprare-una-casa_Il-mutuo-ipotecario-in-parole-semplici.pdf")
MANUT=("Immobiliare.it, stima della manutenzione: circa l'1% del valore l'anno","https://www.immobiliare.it/news/progettare-casa/manutenzione-e-pulizia/")
DETRAE=("Altroconsumo, la detrazione degli interessi del mutuo","https://www.altroconsumo.it/soldi/730/consigli/detrazione-mutuo")
LIMITE=("ECNews, mutuo fondiario: l'80% del valore e le garanzie in più","https://www.ecnews.it/legale/diritto-civile/diritto-bancario/credito-fondiario-percentuale-concessione-garanzie-integrative/")
ENTRATE=("Agenzia delle Entrate, guida «Acquisto casa: imposte e agevolazioni»","https://www.agenziaentrate.gov.it/portale/documents/20143/3949367/Guida_acquisto__Casa_imposte_e_agevolazioni.pdf/2acccb92-af1e-e9ed-1cb8-754a3b8c5a1e")
SPESE=("Dokicasa, spese per comprare casa nel 2026: esempio completo","https://dokicasa.it/servizi/spese-acquisto-immobile")
CAPARRA=("Codice civile, articolo 1385, su Brocardi","https://www.brocardi.it/codice-civile/libro-quarto/titolo-ii/capo-v/sezione-ii/art1385.html")
CLAUSOLA=("QuiFinanza, che cosa succede se il mutuo viene negato","https://quifinanza.it/mercato-immobiliare/mutuo-negato-effetti-compravendita/1019497/")
DECADE=("ECNews, quando si perde l'agevolazione prima casa","https://www.ecnews.it/fiscale/fisco-e-patrimonio/imposte-indirette/cause-di-decadenza-dallagevolazione-prima-casa/")
DUEANNI=("Edotto, due anni per vendere la prima casa precedente","https://edotto.com/articolo/prima-casa-piu-tempo-per-vendere-limmobile-precedente")
MANOVRA=("Edotto, prima casa e disegno di legge di bilancio 2027","https://edotto.com/articolo/prima-casa-e-ddl-bilancio-2027-termini-estesi-a-due-anni")
SENATO=("Orizzonte Scuola, la manovra 2027 passa al Senato, 22 dicembre 2026","https://www.orizzontescuola.it/manovra-2027-si-della-camera-con-210-voti-favorevoli-e-139-contrari-ora-tocca-al-senato/")
FISCO=("FISCOeTASSE, prima casa: dal 2027 più tempo per la residenza","https://www.fiscoetasse.com/approfondimenti/17535-prima-casa-dal-2027-piu-tempo-per-trasferire-la-residenza-le-novita-in-arrivol")
NOMUTUO=("NotaiOnline, mutuo non concesso dopo il compromesso: che fine fa la caparra","https://notaionline.it/guida/mutuo-non-concesso-preliminare-cosa-succede/")
PRELIM=("Agenzia delle Entrate, il contratto preliminare di compravendita","https://www.agenziaentrate.gov.it/portale/contratto-preliminare-di-compravendita/infogen-contratto-preliminare-di-compravendita-imprese")
PORTA=("Banca d'Italia, L'economia per tutti: il mutuo ipotecario e la portabilità","https://economiapertutti.bancaditalia.it/aree-tematiche/prestiti/mutuo-ipotecario/index.html")
SURROGA=("Testo unico bancario, articolo 120-quater, su Brocardi","https://www.brocardi.it/testo-unico-bancario/titolo-vi/capo-i/art120quater.html")
BNL=("BNL, guida alla surroga: la nuova banca può dire di no","https://bnl.it/it/Individui-e-Famiglie/Guide/Mutui/tipologie-mutuo/surroga-mutuo")
RINEG=("Facile.it, rinegoziazione e surroga: le differenze","https://www.facile.it/mutui/guida/rinegoziazione-e-surroga-attenzione-alle-differenze.html")
r_=lambda C,t,a:rata(C,t/12,a*12)

racconto('Ba1',6,"I Riva hanno trovato casa: costa 200.000 €. Rally imbianca le pareti, in mezzo agli scatoloni. Intanto sul tavolo ci sono tre fogli: il mutuo, il notaio, l'affitto di adesso.",
 ["confrontare affitto e acquisto con i numeri veri","trovare la rata che reggi anche in un mese brutto","sapere quanti soldi servono prima delle chiavi"])

# ------------------------------------------------------------------ 1. affitto o acquisto
ck(r_(160000,.035,25),801,.01); ck((160000*.035+200000*.01+40000*.03)/12,733.33); ck(160000*.035/12,466.67); ck(801-466.67,334.33); ck(.065/(.045-.044),65,.01); ck(.065/(.045-.034),5.91); ck(.065/(.045-.029),4.06); ck(.065/(.045-.024),3.1)
ck((801-466.67)-((801+166.67-750)+100),750-733.33,.02)   # la seconda strada: chi compra mette da parte 334 €, chi affitta e risparmia la differenza 318. Lo scarto è 750 − 733
ck(600*24,14400); ck(560*24+10000,23440); ck(10000/(600-560),250); ck((120000*.01+120000*.03)/12,400); ck(180000*.01/12,150); ck(150000*.03/12,375)
L('Ba1',6,1,
 stima("I Riva comprano una casa da 200.000 €. Mettono 40.000 € loro, che altrove renderebbero il 3% l'anno. Gli altri 160.000 li presta la banca al 3,5%, con una rata di 801 € al mese. La manutenzione costa 2.000 € l'anno. In affitto la casa costa 750 € al mese.","Il primo mese da proprietari, quanti euro non torneranno mai a loro?",0,1200,25,733,100,"€",
  "733 € il primo mese, quasi quanto l'affitto. Sono gli interessi della banca, la manutenzione e quello che i 40.000 € avrebbero reso altrove.",esito="Sono"),
 guarda(barre([["Chi affitta",[[750,'c']],"750 €"],["Chi compra: gli interessi",[[466.67,'a']],"467 €"],["+ la manutenzione",[[466.67,'n'],[166.67,'l']],"633 €"],["+ i 40.000 € fermi",[[633.33,'n'],[100,'g']],"733 €"],["+ il debito che scende",[[733.33,'n'],[334.33,'m']],"1.068 €"]],leg=[['n','già contati'],['m','diventa casa loro']]),None,None),
 fai('secchi',"","","",
  secchi=["Torna a me","Non torna"],scene=[
   ["Il pezzo di rata che fa scendere il debito",0,""],["Gli interessi del mutuo",1,""],["La cauzione dell'affitto",0,""],
   ["Agenzia, notaio e imposte",1,""],["La caldaia nuova al posto di quella rotta",1,""],["Quello che i tuoi risparmi avrebbero reso altrove",1,""]]),
 domanda("Ti trasferisci in una città per due anni. Puoi affittare a 600 € al mese. Oppure comprare: 10.000 € tra agenzia, notaio e imposte, più 560 € al mese che non tornano. I prezzi delle case restano fermi. Che cosa costa meno?",
  [("L'affitto",1),("Comprare, così non butto 14.400 € di affitto",""),("È uguale, tanto poi rivendo la casa","")],"",""),
 nome("Costo d'uso","",
  [("i Riva, in un anno",r"\A{8.800}=\B{5.600}+\C{2.000}+\D{1.200}"),("al mese",r"8.800\div12=733"),("con le lettere, in un anno",r"\A{U}=\B{D\,i}+\C{P\,m}+\D{A\,r}")],
  [("U","il costo d'uso di un anno"),(r"D\,i","gli interessi: debito D per tasso del mutuo i"),(r"P\,m","la manutenzione: prezzo P per la parte m che spendi, qui l'1%"),(r"A\,r","il rendimento perso: i soldi tuoi A, per quanto renderebbero altrove, r. Qui è il 3%")],conto="Sono",
  esame=[("costo d'uso dell'abitazione","user cost of housing"),("costo opportunità: quello a cui rinunci","opportunity cost"),("rapporto tra prezzo e affitto","price-to-rent ratio")],
  regole=dict(anno=2026,x=["Se il mutuo serve a comprare la casa in cui abiti, di solito togli dalle imposte il 19% degli interessi. Si contano al massimo 4.000 € di interessi l'anno, in tutto, anche se il mutuo è di due persone.","Lo sconto più alto è quindi 4.000 × 19% = 760 € l'anno. Nei conti della lezione non c'è."],fonti=[DETRAE])),
 piana=d3("Una casa da 120.000 €, pagata tutta con soldi tuoi. La manutenzione costa l'1% del prezzo l'anno. Altrove quei soldi renderebbero il 3% l'anno. Quanto ti costa viverci, ogni mese?",[("400 €",1),("Niente, è già pagata",""),("100 €","")],"","Trova i due costi di un anno, poi dividi per 12."),
 tosta=d3("Abitare in una casa da 180.000 € costa al proprietario 650 € al mese che non tornano. Se quella casa sale di prezzo dell'1% l'anno, e conti anche questo guadagno, quanto diventa il costo?",[("500 € al mese",1),("643,50 € al mese: l'1% in meno",""),("Zero: guadagna 1.800 € l'anno","")],"",""),
 fondo=[perche("Dopo quanti anni comprare batte affittare?",["prezzo della casa P, affitto di un anno pari a una parte a del prezzo","c è il costo dei soldi, cioè interessi più rendimento perso; m la manutenzione, g la crescita del prezzo: tutti in percentuale di P, all'anno","spese d'acquisto K, pagate una volta sola","senza imposte sul guadagno e senza spese per rivendere"],
   [(r"U=P\,(c+m-g)","il costo d'uso di un anno: il costo dei soldi, più la manutenzione, meno quanto sale il prezzo"),(r"P\,(c+m-g)+\dfrac{K}{T}=a\,P","sei in pari quando in un anno comprare costa come affittare. A sinistra il costo d'uso, più le spese d'acquisto divise per i T anni. A destra l'affitto"),(r"\dfrac{K}{T}=P\,\big(a-(c+m-g)\big)","togli il costo d'uso da tutte e due le parti: a destra resta quanto risparmia ogni anno chi compra"),(r"T=\dfrac{K/P}{a-(c+m-g)}","dividi le spese per il risparmio di un anno: ti dà quanti anni servono")],
   "Prendi la casa dei Riva. Mettiamo 13.000 € di spese d'acquisto, e prezzi che salgono dell'1,5% l'anno.\n#il costo dei soldi, in un anno|5.600 + 1.200|6.800 €\n#c, in percentuale del prezzo|6.800 ÷ 200.000|3,4%\n#c più m meno g|3,4% + 1% − 1,5%|2,9%\n#a, l'affitto di un anno|750 × 12 ÷ 200.000|4,5%\n#ogni anno chi compra risparmia|4,5% − 2,9%|1,6%\n#K diviso P|13.000 ÷ 200.000|6,5%\n#T, gli anni|6,5% ÷ 1,6%|4,1\nNel modello, dopo quattro anni e qualche settimana le due scelte sono costate uguale.",
   "Se l'affitto costa meno del costo d'uso, sotto la frazione c'è un numero negativo: comprare non recupera mai. E se rivendere costa, gli anni aumentano."),
  quandono("Un'ipotesi sola decide tutto","È sempre la casa dei Riva, con lo stesso mutuo e lo stesso affitto. Cambia solo di quanto si muovono i prezzi delle case ogni anno.",
   [("Prezzi fermi, 13.000 € di spese d'acquisto","Ogni anno chi compra perde 8.800 €, chi affitta perde 12 affitti. La differenza copre un po' alla volta le spese d'acquisto.\n#il vantaggio di chi compra|750 × 12 − 8.800|200 €\n#gli anni per andare in pari|13.000 ÷ 200|65"),("Prezzi su dell'1% l'anno, stesse spese da 13.000 €","#la casa guadagna|200.000 × 1%|2.000 €\n#il vantaggio di chi compra|750 × 12 − 8.800 + 2.000|2.200 €\n#gli anni per andare in pari|13.000 ÷ 2.200|5,9"),("Prezzi su del 2%, stesse spese da 13.000 €","#la casa guadagna|200.000 × 2%|4.000 €\n#il vantaggio di chi compra|750 × 12 − 8.800 + 4.000|4.200 €\n#gli anni per andare in pari|13.000 ÷ 4.200|3,1"),("Prezzi giù dell'1% l'anno","#la casa perde|200.000 × 1%|2.000 €\n#il vantaggio di chi compra|750 × 12 − 8.800 − 2.000|−1.800 €\nChi compra perde ogni anno: non si va mai in pari.")],
   "Chi dice «conviene di sicuro» ha già scelto quel numero, e nessuno lo conosce prima. Chiedi quale crescita ha usato."),
  spiega(("Che cos'è il costo d'uso di una casa?",["interessi, manutenzione e rendimento perso","è quello che non torna, anche se la casa è tua"]),
   ("Perché l'affitto non è buttato?",["paga un posto dove vivere","anche chi compra ha costi che non tornano"]),
   ("Quando comprare di solito non conviene?",["quando resti pochi anni","le spese d'acquisto si dividono su pochi mesi"]),
   ("Casa da 150.000 €, tutta con soldi tuoi. Manutenzione 1%, altrove renderebbero il 2%. Quanto costa al mese?",r"\dfrac{150.000\times(0{,}01+0{,}02)}{12}","375 €","Non c'è nessun mutuo, eppure un costo c'è.\n#la manutenzione|150.000 × 1%|1.500 €\n#il rendimento perso|150.000 × 2%|3.000 €\n#+in un anno|somma|4.500 €\n#in un mese|4.500 ÷ 12|375 €"))],
 adesso="Anche chi compra paga qualcosa che non torna.",scena=[['chiavi','comprare'],['calendario','750 € al mese',1]],serve="Ba1.4.1",
 fonti=[GUIDA,MANUT,DETRAE],
 vero="Prendi una casa che conosci: moltiplica l'affitto per 12 e dividi per il prezzo. Per i Riva fa 9.000 diviso 200.000, cioè il 4,5%. La tua quanto fa? Più è bassa, più l'affitto costa poco rispetto al prezzo.")

# ------------------------------------------------------------------ 2. quanto mutuo reggi
q55=1-(1+.055/12)**-300; ck(q55*100,74.6365,.0001); ck(r_(160000,.055,25),982.54); ck(160000*.055/12/q55,982.54); ck(r_(140000,.055,25),859.72); ck(r_(150000,.055,25),921.13); ck(982.54/160,6.14); ck(2400-1500-860,40)
ck(750/2000,.375,.0001); ck(135000/150000,.9,.0001); ck(r_(120000,.03,20),665.52); ck(665.52*va(.0025,300),140343,1.5); ck(140342-120000,20342); ck(665.52*60,39931.2); ck(100*.1/(1-1/1.21),57.62); ck(100*1.1-57.62,52.38); ck(52.38*1.1,57.62)
L('Ba1',6,2,
 scommetti("Due famiglie pagano la stessa rata, 750 € al mese. I Neri guadagnano 2.000 € e ne spendono 900. I Bianchi ne guadagnano 3.000 e ne spendono 2.300, rata esclusa.","Chi non arriva a fine mese?",
  ["I Neri: la rata è più di un terzo","I Bianchi, che guadagnano di più","Nessuno dei due"],1,"Ai Neri restano 350 €. Ai Bianchi ne mancano 50. Lo stipendio da solo non dice se una rata si regge.",esito="In realtà"),
 guarda(barre([["Neri: entrano",[[2000,'m']],"2.000 €"],["Neri: escono",[[900,'a','spese'],[750,'c','rata']],"1.650 €"],["Bianchi: entrano",[[3000,'m']],"3.000 €"],["Bianchi: escono",[[2300,'a','spese'],[750,'c','rata']],"3.050 €"]],max=3050,leg=[['m','stipendi'],['a','spese'],['c','rata']]),None,None),
 fai('leva',"","","",
  leva=dict(nome="Quanto chiedono",min=60000,max=200000,step=10000,da=160000,u='e0',calc=dict(o="rata(x,0.035/12,300)",b="rata(x,0.055/12,300)",m="900-b"),
   val=[["Rata di oggi","o","e0"],["Rata al 5,5%","b","e0"],["Resta nel mese brutto","m","e0"]],ok="b<=900 & rata(x+10000,0.055/12,300)>900",a=140000,
   fig=barre([["Oggi, al 3,5%",[["1500",'a','spese'],["o",'c','rata'],["max(0,900-o)",'m']],"{900-o|e0}"],["Se sale al 5,5%",[["1500",'a','spese'],["b",'c','rata'],["max(0,900-b)",'m']],"{900-b|e0}"]],max="2700",leg=[['a','spese'],['c','rata'],['m','quello che avanza']]))),
 domanda("Una casa costa e vale 150.000 €. Hai 15.000 € e chiedi un mutuo di 135.000. La rata la reggi bene, eppure la banca vuole una garanzia in più. Perché?",
  [("Se la casa scende di prezzo, non copre il debito",1),("Perché non crede che il mio stipendio basti",""),("Per farmi pagare un tasso più alto","")],"",""),
 nome("Rata sostenibile","",
  [("i Neri",r"\A{350}=\B{2.000}-\C{900}-\D{750}"),("con le lettere",r"\A{M}=\B{E}-\C{U}-\D{R}")],
  [("M","il margine: quello che avanza"),("E","quello che entra in un mese"),("U","le spese, senza la rata. Per il mese brutto aggiungi una spesa improvvisa"),("R","la rata. Per il mese brutto usa la più alta che può arrivare")],None,
  esame=[("rapporto tra rata e reddito","debt service-to-income ratio (DSTI)"),("rapporto tra prestito e valore della casa","loan-to-value ratio (LTV)"),("prova di stress: il conto nel mese brutto","stress test")],
  regole=dict(anno=2026,x=["La Banca d'Italia consiglia di guardare quanto resta dopo le spese di ogni mese, e di non superare con la rata un terzo del reddito disponibile. È un consiglio, non una legge.","Di norma il mutuo per la casa arriva all'80% del valore. Per andare oltre la banca chiede altre garanzie."],fonti=[GUIDA,LIMITE])),
 piana=d3("Ogni mese entrano 1.800 € e ne spendi 1.000. La rata oggi è 610 €, ma può salire a 730. Quanto resta nel mese brutto?",[("70 €",1),("190 €",""),("800 €","")],"","Usa la rata più alta, non quella di oggi."),
 tosta=d3("Per un mutuo di 120.000 € al 3% in 20 anni la rata è 665,52 €. Se paghi la stessa rata per 25 anni, quanto puoi chiedere in più?",[("Circa 20.000 €",1),("Circa 40.000 €, cinque anni di rate",""),("Niente, la rata è uguale","")],"",""),
 fondo=[perche("Come nasce una rata sempre uguale?",["debito C, tasso di un mese i, n rate uguali da R","ogni rata paga prima gli interessi del mese, poi il debito","il tasso non cambia"],
   [(r"q_n\,(1+i)=R","q è il pezzo di debito dentro una rata. L'ultima rata paga l'ultimo pezzo e i suoi interessi di un mese"),(r"q_{t+1}=q_t\,(1+i)","ogni mese devi q in meno, quindi risparmi i per q di interessi. Quel risparmio va al debito"),(r"q_1=\dfrac{R}{(1+i)^{n}}","torni dall'ultima rata alla prima. Dividi una volta per il passo 1, e n − 1 volte per il passo 2: in tutto n volte"),(r"R=\dfrac{C\,i}{1-(1+i)^{-n}}","nella prima rata gli interessi sono C per i. Sono anche R meno q₁, cioè R per la parte che sta sotto la frazione. Dividi, e hai R. Con −n si scrive 1 diviso la potenza")],
   "In piccolo: per esempio 100 € al 10% per ogni periodo, in due rate.\n#la parte di interessi nella prima rata|1 − 1 ÷ 1,10^2|17,355%\n#la rata|100 × 10% ÷ 17,355%|57,62 €\n#devi ancora, dopo la prima|100 + 100 × 10% − 57,62|52,38 €\n#con gli interessi del secondo periodo|52,38 × 1,10|57,62 €\nÈ proprio la seconda rata: il debito finisce.",
   "Con il tasso a zero la frazione diventa 0 diviso 0 e non si può usare. La rata è il debito diviso i mesi. E se il tasso cambia, la rata si ricalcola sul debito che resta."),
  quandono("Due rapporti, due domande diverse","La banca ne guarda due. Rispondono a domande diverse, e puoi essere a posto con uno e non con l'altro.",
   [("Entrano 3.200 €, la rata è 960 €","Dice se riesci a pagare. Di solito la banca vuole circa un terzo al massimo.\n#rata diviso reddito|960 ÷ 3.200|30%"),("Casa da 250.000 €, mutuo di 200.000 €","Dice quanto recupera la banca se non paghi. Di norma arriva all'80%.\n#prestito diviso valore|200.000 ÷ 250.000|80%"),("Rata al 20% del reddito, mutuo al 95% del valore","Tu paghi bene, ma se la casa scende la banca è scoperta."),("Rata al 45% del reddito, mutuo al 40% del valore","La banca è coperta dalla casa. Tu invece rischi di non farcela.")],
   "Attento all'ultimo caso: la casa protegge la banca, non te. E nessuno dei due rapporti conta le tue spese."),
  spiega(("Che cos'è il margine?",["quello che resta dopo spese e rata","si calcola nel mese brutto"]),
   ("Perché la cifra concessa non basta per decidere?",["la banca guarda se recupera i suoi soldi","non sa quanto spendi davvero"]),
   ("Quando un terzo del reddito è troppo?",["quando le altre spese sono alte","quando il tasso può salire"]),
   ("Entrano 2.800 €, ne spendi 1.900. La rata è 700 €, ma può salire a 830. Se in quel mese si rompe un vetro da 120 €, che cosa resta?",r"2.800-1.900-830-120","−50 €","La rata più alta da sola si regge. Insieme al vetro, no.\n#con la rata più alta|2.800 − 1.900 − 830|70 €\n#dopo il vetro|70 − 120|−50 €\nServe una riserva, oppure un mutuo più piccolo."))],
 adesso="Conta quello che mi resta nel mese brutto.",scena=[['chiavi','160.000 € concessi'],['bilancia','li reggi?',1]],serve="Ba1.5.4",
 fonti=[GUIDA,LIMITE],
 vero="Scrivi quanto entra e quanto esce in un mese normale. Poi togli 200 €, come se si rompesse qualcosa. Quello che resta è la rata più alta che reggi. Se oggi paghi un affitto, non contarlo tra le uscite: la rata prende il suo posto.")

# ------------------------------------------------------------------ 3. i soldi del rogito
ck(800*115.5,92400); ck(92400*.02,1848); ck(1848+100+7320+2500+1200,12968); ck(200000*.03*1.22,7320); ck(160000*.0025+800,1200); ck(40000+12968,52968); ck(12968/200000,.0648,.0001); ck(52968-20000-7320,25648); ck(1.05*110,115.5)
ck(1000*115.5*.02,2310); ck(400*115.5*.02,924); ck(900*115.5*.02+100,2179); ck(250000*.04+600,10600); ck(10600-2179,8421); ck(130000*.8,104000); ck(110000*.02,2200); ck(600*126*.09-600*115.5*.02,5418); ck(5418*1.3,7043.4)
L('Ba1',6,3,
 stima("I Riva comprano la loro prima casa: costa 200.000 €, la vende un privato e se ne occupa un'agenzia. La banca ne presta 160.000, cioè l'80%. La casa diventa loro il giorno del rogito, cioè della firma dal notaio.","Quanti euro devono avere loro, in tutto?",20000,100000,1000,53000,3000,"€",
  "40.000 € di anticipo e quasi 13.000 di spese. Nel nostro esempio quelle spese la banca non le presta.",esito="Circa"),
 guarda(fig('cascata',r=[["Anticipo",40000,'a'],["Agenzia",7320,'c'],["Notaio",2500,'g'],["Imposte",1948,'l'],["Spese del mutuo",1200,'n'],["Servono ai Riva","tot"]],u='e0'),None,None),
 fai('fila',"","","",
  fila=[["Chiedo alla banca quanto mi presta","Prima di guardare le case: così sai quali puoi pagare."],["Firmo la proposta, valida solo se arriva il mutuo","È la tua offerta scritta a chi vende. Se la banca dice di no, con quella frase riprendi i soldi."],["Firmo il compromesso e verso la caparra","È il contratto che promette la vendita: ci riscrivi la stessa frase sul mutuo. Da qui chi si tira indietro ci rimette."],["La banca manda il perito e dà il sì definitivo","Il perito stima proprio la casa che hai bloccato."],["Dal notaio: rogito, mutuo e chiavi","La casa passa a te, e paghi quello che manca."]]),
 domanda("Hai firmato il compromesso, cioè il contratto che promette la vendita. E hai versato 15.000 € di caparra, cioè di garanzia. Nel contratto il mutuo non è nominato. Un mese dopo la banca dice di no, e non puoi più comprare. Che cosa rischi?",
  [("Di perdere i 15.000 €",1),("Niente: il no è della banca, non mio",""),("Di perdere 30.000 €, il doppio","")],"",""),
 nome("Liquidità al rogito","",
  [("la casa dei Riva",r"\A{52.968}=\B{40.000}+\C{12.968}"),("con le lettere",r"\A{S}=\B{(P-M)}+\C{K}")],
  [("S","i soldi tuoi che servono"),("P-M","l'anticipo: prezzo meno mutuo"),("K","le spese: agenzia, notaio, imposte, mutuo")],conto="Circa",
  esame=[("anticipo: la parte di prezzo che metti tu","down payment"),("costi di transazione: le spese per comprare","transaction costs"),("caparra confirmatoria","earnest money"),("valore catastale","cadastral value")],
  regole=dict(anno=2026,x=["Prima casa da un privato: imposta di registro del 2% sul valore del catasto, con un minimo di 1.000 €. In più 50 € di imposta ipotecaria e 50 di catastale. Per usare il valore del catasto va chiesto al notaio.","Prima casa dal costruttore, quando la vendita ha l'IVA: 4% sul prezzo, più tre imposte da 200 €.","Lo sconto vale se hai la residenza in quel Comune, o la prendi entro 18 mesi. Il disegno di legge di bilancio 2027 propone due anni: il 24 dicembre 2026 il Senato deve ancora votarlo.","Lo sconto non vale per le case di lusso, cioè categorie catastali A/1, A/8 e A/9. E di norma non vale se hai già un'altra casa nello stesso Comune.","Registrare il compromesso costa 200 € fissi, più lo 0,5% della caparra. Lo 0,5% si toglie poi dall'imposta del rogito. Nel conto della lezione i 200 € non ci sono."],fonti=[ENTRATE,PRELIM,MANOVRA,SENATO])),
 piana=d3("Una casa da 130.000 €. La banca presta 104.000 €. Le spese per comprare sono 9.000 €. Quanto devi avere tu?",[("35.000 €",1),("26.000 €",""),("9.000 €","")],"","Trova prima l'anticipo, poi aggiungi le spese."),
 tosta=d3("Compri la prima casa da un privato a 110.000 €. Il catasto le dà una rendita di 400 €. L'imposta di registro è il 2% della rendita per 115,5, ma non può scendere sotto i 1.000 €. Quanto paghi?",[("1.000 €",1),("924 €",""),("2.200 €, il 2% del prezzo","")],"",""),
 fondo=[perche("Da un privato o dal costruttore?",["prima casa, prezzo 250.000 € in tutti e due i casi","rendita del catasto 900 €","il costruttore vende con l'IVA"],
   [(r"V=900\times115{,}5=103.950","V è il valore del catasto: rendita per 115,5. Lo decide una regola, non il mercato"),(r"T_{\text{privato}}=2\%\times V+100=2.179","T sono le imposte. Da un privato: il 2% di V, più due imposte fisse da 50 €"),(r"T_{\text{impresa}}=4\%\times P+600=10.600","dal costruttore: l'IVA del 4% sul prezzo vero P, più tre imposte fisse da 200 €"),(r"T_{\text{impresa}}-T_{\text{privato}}=8.421","a parità di prezzo, dal costruttore paghi più imposte")],
   "Mettiamo una casa da 250.000 €, con una rendita di 900 €. Se paghi al costruttore, l'IVA è il 4% e ci sono tre imposte da 200 €.\n#il valore del catasto|900 × 115,5|103.950 €\n#il registro|103.950 × 2%|2.079 €\n#con le due imposte da 50 €|2.079 + 50 + 50|2.179 €\n#l'IVA del costruttore|250.000 × 4%|10.000 €\n#con le tre imposte da 200 €|10.000 + 200 × 3|10.600 €\n#la differenza|10.600 − 2.179|8.421 €",
   "Se hai lo sconto prima casa, la legge aumenta la rendita del 5% e la moltiplica per 110.\n#per ogni euro di rendita|1,05 × 110|115,5\nSe paghi l'imposta piena, il 5% resta ma si moltiplica per 120, e il registro è il 9%.\n#per ogni euro di rendita|1,05 × 120|126"),
  quandono("Quando lo sconto prima casa si perde","Senza sconto l'imposta di registro è il 9%, non il 2%. Se perdi lo sconto paghi la differenza, più il 30% di quella differenza, più gli interessi.",
   [("Non prendi la residenza nel Comune entro 18 mesi","Di norma lo perdi. C'è qualche eccezione, per esempio se in quel Comune ci lavori."),("Rivendi entro 5 anni e non ricompri un'altra prima casa entro un anno","Lo perdi."),("Hai già una casa comprata con lo sconto","Hai due anni di tempo per venderla."),("Quanto costa, con una rendita di 600 €","Se paghi l'imposta piena la rendita si moltiplica per 126, il registro è il 9%, e la multa è il 30% della differenza.\n#pagato con lo sconto|600 × 115,5 × 2%|1.386 €\n#dovuto senza sconto|600 × 126 × 9%|6.804 €\n#la differenza|6.804 − 1.386|5.418 €\n#il 30% in più|5.418 × 30%|1.625 €\n#in tutto, senza interessi|5.418 + 1.625|7.043 €")],
   "Sono le regole del 2026. Il disegno di legge di bilancio 2027 porta a due anni sia i 18 mesi sia l'anno per ricomprare, anche per chi il 1° gennaio è ancora in tempo. Prima di firmare chiedi al notaio quali valgono quel giorno."),
  spiega(("Quali soldi servono oltre all'anticipo?",["agenzia, notaio, imposte, spese del mutuo","nel nostro esempio, il 6,5% del prezzo"]),
   ("Perché di solito la banca non li presta?",["presta una parte del valore della casa","le spese non aumentano quel valore"]),
   ("Quando puoi perdere la caparra?",["quando ti tiri indietro dopo il compromesso","anche se il mutuo non arriva, quando non l'hai scritto"]),
   ("Rendita del catasto 1.000 €, prima casa da un privato. Quanto fa l'imposta di registro?",r"1.000\times115{,}5\times0{,}02","2.310 €","Il prezzo della casa non entra nel conto.\n#il valore del catasto|1.000 × 115,5|115.500 €\n#l'imposta|115.500 × 2%|2.310 €"))],
 adesso="Oltre all'anticipo mi servono altri 13.000 €.",scena=[['rogito','200.000 €'],['salvadanaio','ne bastano 40.000?',1]],
 fonti=[GUIDA,SPESE,ENTRATE,PRELIM,CAPARRA,CLAUSOLA,NOMUTUO,DECADE,DUEANNI,MANOVRA,FISCO],
 vero="Prendi un annuncio di una casa. Calcola il 20% del prezzo per l'anticipo e, come per i Riva, il 6,5% per le spese. Poi somma. È una prima idea di quanto dovresti avere da parte.")

# ------------------------------------------------------------------ 4. la surroga
R4=round(r_(100000,.04,15),2); R3=round(r_(100000,.03,15),2); ck(R4,739.69); ck(R3,690.58); ck((R4-R3)*180,8839.8); ck(R4*180-100000,33144.2); ck(R3*180-100000,24304.4)
o_=r_(100000,.04,15); D=lambda a:o_*va(.04/12,12*a)          # quanto devi ancora quando mancano a anni
def risp(a): return (R4-round(r_(D(a),.03,a),2))*12*a
for a,b in((15,8840),(10,4108),(5,1079),(3,399),(1,48)): ck(risp(a),b,.7)
for a in(10,5,3): ck(D(a),residuo(100000,.04/12,180,180-12*a),.01)
ck(D(10),73059,.2); ck(D(5),40164,.4); ck(D(3),25053.80); ck(sum((r_(100000,.04,15)-r_(100000,.03,15))*12 for _ in range(15)),8839.1,.1)
ck(r_(30000,.04,4),677.37); ck(r_(30000,.03,10),289.68); ck(677*48-30000,2496); ck(290*120-30000,4800)
d1=residuo(100000,.04/12,180,12); ck(d1,95033,.5); ck(rata(d1,.02/12,168),649.03); ck((739.69-649.03)*168,15230.88); d2=residuo(100000,.03/12,180,12); ck(d2,94640,.5); ck(rata(d2,.02/12,168),646.34); ck((690.58-646.34)*168,7432.32); ck(8840+7432/2,12556); ck((15231-5000)/2,5115.5); ck(3840+(7432-5000)/2,5056)
_i=lambda t:f"(12*rata(100000,{t}/12,180)-residuo(100000,{t}/12,180,12*(t-1))+residuo(100000,{t}/12,180,12*t))"
L('Ba1',6,4,
 stima("Devi ancora 100.000 € di mutuo, da ridare in 15 anni al 4% l'anno. Un'altra banca ti offre il 3%, per gli stessi 15 anni. Spostare il mutuo non costa niente.","Di quanto scende la rata di ogni mese?",0,250,1,49,10,"€",
  "Da circa 740 a circa 691 € al mese. Sembra poco, ma sono 180 rate: in tutto risparmi 8.840 €.",esito="Scende di"),
 guarda(fig('colonne',n=["1","15"],s=[["","c",_i('0.03')],["","m",_i('0.04')+"-"+_i('0.03')]],xl=[["1","1° anno"],["8","8°"],["15","15°"]],leg=[['m','interessi che risparmi: 8.840 €'],['c','interessi che paghi lo stesso: 24.304 €']]),None,None),
 fai('stima',"","","",
  disegna=dict(x=["15 anni","10","5","3","1"],veri=[8840,4108,1079,399,48],noti=1,min=0,max=10000,step=100,u="e0",vicino=900)),
 domanda("Del tuo mutuo al 4% mancano 4 anni: devi 30.000 € e la rata è 677 €. Una banca ti dice: «Passi da noi al 3% e ripartiamo da 10 anni: la rata scende a 290 €». Che cosa succede?",
  [("Pago meno al mese e di più in tutto",1),("Risparmio 387 € al mese, per dieci anni",""),("Risparmio, perché il tasso è più basso","")],"",""),
 nome("Surroga","",
  [("ogni mese",r"49{,}11=\B{739{,}69}-\C{690{,}58}"),("in 15 anni",r"\A{8.840}=49{,}11\times180"),("con le lettere",r"\A{G}=(\B{R_v}-\C{R_n})\cdot n")],
  [("G","quanto risparmi in tutto"),("R_v","la rata vecchia"),("R_n","la rata nuova, con gli stessi mesi"),("n","i mesi che mancano")],conto="Scende di",
  esame=[("surroga, o portabilità del mutuo: cambi banca","mortgage refinancing with a new lender"),("rinegoziazione: stessa banca, condizioni nuove","loan modification"),("diritto di chiudere prima il mutuo","prepayment option")],
  regole=dict(anno=2026,x=["Spostare il mutuo con la surroga non ti costa niente: notaio, perizia e pratica li paga la banca nuova.","La tua banca non può impedirlo. La banca nuova invece può dire di no: decide lei se prenderti come cliente."],fonti=[PORTA,SURROGA,BNL])),
 piana=d3("Sposti il mutuo in un'altra banca: la rata scende da 600 a 560 €, e mancano 5 anni. Quanto risparmi in tutto?",[("2.400 €",1),("40 €",""),("480 €","")],"","Quanti mesi ci sono in 5 anni?"),
 tosta=d3("Hai un mutuo a tasso fisso al 2%: per tutta la durata il tasso non cambia. Oggi i mutui nuovi costano il 4%. La legge ti lascia spostarlo gratis. Che cosa conviene fare?",[("Niente: tengo il 2%",1),("Spostarlo, così è aggiornato",""),("Muovermi prima che la banca lo alzi","")],"",""),
 fondo=[perche("Conviene aspettare un tasso ancora migliore?",["oggi il 3%, tra un anno il 2% o il 4%, metà e metà","spostare il mutuo è gratis e si può rifare","contiamo gli euro risparmiati, anche quelli lontani, senza riportarli a oggi"],
   [(r"\text{sposto adesso: }8.840","il risparmio dal 4 al 3%, sicuro"),(r"\text{aspetto: }\tfrac12\times15.231+\tfrac12\times0=7.616","se tra un anno trovi il 2% risparmi di più. Se trovi il 4%, cioè il tasso che paghi già, non risparmi niente. Metà e metà"),(r"8.840>7.616","già così conviene adesso"),(r"8.840+\tfrac12\times7.432=12.556","sposto oggi, e di nuovo se il tasso scende: la prima mossa non toglie la seconda")],
   "Mettiamo che tu aspetti un anno, e che il tasso scenda al 2%. Restano 14 anni. Il debito cresce con gli interessi di 12 mesi. Poi togli le 12 rate pagate, ognuna con gli interessi che ha fatto risparmiare.\n#devi ancora|100.000 × 1,00333333^12 − 739,69 × (1,00333333^12 − 1) ÷ 0,00333333|95.033,32 €\n#i mesi|14 × 12|168\n#il tasso di un mese|2% ÷ 12|0,166667%\n#la rata al 2%|95.033,32 × 2% ÷ 12 ÷ (1 − 1 ÷ 1,00166667^168)|649,03 €\n#risparmi|(739,69 − 649,03) × 168|15.231 €\nAdesso l'altro caso: sposti oggi al 3%, e di nuovo tra un anno al 2%.\n#devi ancora|100.000 × 1,0025^12 − 690,58 × (1,0025^12 − 1) ÷ 0,0025|94.640 €\n#la rata al 2%|94.640 × 2% ÷ 12 ÷ (1 − 1 ÷ 1,00166667^168)|646,34 €\n#risparmi ancora|(690,58 − 646,34) × 168|7.432 €",
   "Mettiamo che spostare costi 5.000 € ogni volta. Allora aspettare vince.\n#sposto solo adesso|8.840 − 5.000|3.840 €\n#adesso, e di nuovo se scende|3.840 + (7.432 − 5.000) ÷ 2|5.056 €\n#aspetto|(15.231 − 5.000) ÷ 2|5.116 €\nÈ il costo che rende preziosa l'attesa. Con la surroga gratuita quel motivo sparisce."),
  quandono("Quando la surroga serve a poco","Un punto in meno vale circa l'1% del debito che resta, ogni anno. Se il debito è piccolo, anche il risparmio è piccolo.",
   [("Devi ancora 90.000 €","#un punto in meno, in un anno|90.000 × 1%|900 €\nUn po' meno, perché durante l'anno il debito scende."),("Devi ancora 5.000 €","#un punto in meno, in un anno|5.000 × 1%|50 €"),("Vuoi anche altri 20.000 € per i lavori","La surroga sposta solo il debito che hai. Per averne di più serve un mutuo nuovo, con le sue spese."),("La tua banca ti abbassa il tasso","Si chiama rinegoziazione: resti dove sei e cambi le condizioni. Non serve un'altra banca.")],
   "Prima di spostare puoi mostrare alla tua banca l'offerta scritta dell'altra. Non è obbligata ad abbassarti il tasso, ma può farlo."),
  spiega(("Che cos'è la surroga?",["spostare il mutuo in un'altra banca","stesso debito, tasso nuovo, nessun costo per te"]),
   ("Perché rende poco verso la fine?",["gli interessi che mancano sono pochi","il tasso più basso riduce solo quelli"]),
   ("Quando una rata più bassa costa di più?",["quando la durata si allunga","paghi interessi per più anni, anche se il tasso è minore"]),
   ("La rata passa da 520 a 495 € e mancano 7 anni. Quanto risparmi in tutto?",r"(520-495)\times84","2.100 €","Prima il risparmio di un mese, poi tutti i mesi.\n#in un mese|520 − 495|25 €\n#i mesi che mancano|7 × 12|84\n#in tutto|25 × 84|2.100 €"))],
 adesso="Un tasso più basso conviene se mancano tanti interessi.",scena=[['casaScambio','dal 4 al 3%'],['mesi','15 anni ancora',1]],serve="Ba1.5.1",
 fonti=[PORTA,SURROGA,BNL,RINEG],
 vero="Se in casa c'è un mutuo, cerca sul contratto tre numeri: il tasso, quanto resta da pagare, quanti anni mancano. Con quei tre puoi chiedere un confronto a un'altra banca.")

# ---- le consegne degli esercizi
consegna('Ba1-6-1',"Per ogni spesa tocca: quei soldi tornano a te o no?","Sono spese di chi compra casa, o di chi sta in affitto. «Torna» vuol dire che un giorno li ritrovi: quando vendi, o quando lasci la casa.")
consegna('Ba1-6-2',"Trova il mutuo più grande che reggono anche al 5,5%","I Riva guadagnano 2.400 € e ne spendono 1.500. La banca concede 160.000 € in 25 anni. Oggi il tasso è 3,5%, ma è variabile: può salire.","il più grande, senza andare sotto zero")
consegna('Ba1-6-3',"Tocca i passi nell'ordine giusto, dalla banca alle chiavi","Tocca prima quello che si fa per primo, poi gli altri. Hai finito quando tutti e cinque sono in fila. Nell'ordine sbagliato rischi di perdere migliaia di euro.")
consegna('Ba1-6-4',"Trascina i pallini: quanto risparmi, se al mutuo mancano meno anni?","Sposti lo stesso mutuo dal 4 al 3%, ma più tardi. Con 15 anni davanti risparmi 8.840 €: è il primo pallino. Gli altri quattro mettili dove pensi tu, poi guarda quelli veri.")
