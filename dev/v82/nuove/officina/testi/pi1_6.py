"""Pi1, capitolo 6, «Vendo: quanti soldi mi arrivano?». Il frutteto.
Che cosa invecchia: il 26% sui guadagni (ogni gennaio), i due giorni del regolamento (dall'11 ottobre 2027 uno solo: nella 1 cambiano le date), l'anno in cui scade una perdita (nella 3: quelle del 2026 finiscono nel 2030).
Banca Nespola, il fondo Cinciallegra Azioni Mondo e tutti i prezzi sono inventati: stanno in mappe/Pi1-conti.md, documento D14. Nella 3 la storia va male apposta: è l'altra versione, con il prezzo a 30,70 €."""
from scrivi import *
VENTISEI=("Agenzia delle Entrate, circolare 19/E del 27 giugno 2014: il 26% sui guadagni dei fondi, e quali perdite si possono togliere","https://agenziaentrate.gov.it/portale/documents/20143/298850/Circolare+n19E+del+27+giugno+2014_Cir19e+del+27+06+14.pdf/429c76f6-6236-4071-79ae-65af4aadd134")
SOLOPREZZI=("Diritto Bancario, come si conta il guadagno di un fondo: le commissioni restano fuori","https://www.dirittobancario.it/art/fia-chiuso-rimborso-parziale-di-quote-e-determinazione-della-base-imponibile/")
ISTANTANEO=("Banca d'Italia, cambiano le regole dei bonifici istantanei","https://economiapertutti.bancaditalia.it/notizie-e-rubriche/notizie/cambiano-le-regole-dei-bonifici-istantanei/")
CONSOBT1=("Consob, dal ciclo di due giorni a quello di un giorno","https://www.consob.it/it/web/area-pubblica/ciclo-di-regolamento-di-t-1")
FIRE=("Coval e Stafford, «Asset Fire Sales (and Purchases) in Equity Markets», Journal of Financial Economics, 2007 (in inglese)","https://ideas.repec.org/a/eee/jfinec/v86y2007i2p479-512.html")
COSTANTINIDES=("Constantinides, «Optimal Stock Trading with Personal Taxes», Journal of Financial Economics, 1984 (in inglese)","https://www.nber.org/papers/w1176")
LOCKIN=("Ivković, Poterba e Weisbenner, «Tax-Motivated Trading by Individual Investors», American Economic Review, 2005 (in inglese)","https://econpapers.repec.org/RePEc:aea:aecrev:v:95:y:2005:i:5:p:1605-1630")
LIFO=("Fisco e Tasse, vendere una parte: gli ultimi comprati, oppure il costo medio con la banca","https://www.fiscoetasse.com/approfondimenti/16993-rivalutazione-partecipazioni-cessione-parziale-e-criteri-di-calcolo.html")
LIFO2=("Teleborsa e Ansa, la tassa sul guadagno delle azioni: costo medio e LIFO, con un esempio","https://teleborsa.ansa.it/notiziario/finanza/capital-gain-su-azioni-significato-e-quando-viene-addebitato/")
MINUS=("Banca d'Italia, quando le perdite sugli investimenti riducono le imposte","https://economiapertutti.bancaditalia.it/notizie-e-rubriche/notizie/minusvalenze-quando-le-perdite-sugli-investimenti-riducono-le-imposte/")
MSCI=("MSCI, le azioni dei Paesi ricchi: −40,71% in dollari nel 2008 (in inglese)","https://www.msci.com/documents/10199/149ed7bc-316e-4b4c-8ea4-43fcb5bd6523")
ODEAN=("Odean, «Are Investors Reluctant to Realize Their Losses?», 1998 (in inglese)","https://faculty.haas.berkeley.edu/odean/papers/disposition/disposition.html")
PIACERE=("Barberis e Xiong, «Realization Utility», Journal of Financial Economics, 2012 (in inglese)","https://www.nber.org/papers/w14440")
CONVINTI=("Ben-David e Hirshleifer, «Are Investors Really Reluctant to Realize Their Losses?», Review of Financial Studies, 2012 (in inglese)","https://bpb-us-e2.wpmucdn.com/sites.uci.edu/dist/c/362/files/2012/07/Are-Investors-Really-Reluctant-to-Realize-their-Losses.pdf")

# ------------------------------------------------------------------ 1. quante quote per avere 500 €
def netto(q,p,k,c): return q*p-max(round(q*(p-k)*.26,2),0)-c
ck(4*200,800); ck(41.80-38.38,3.42); ck(500/41.80,11.96); ck(netto(12,41.8,38.38,5),485.93); ck(netto(13,41.8,38.38,5),526.84); ck(13*3.42*.26,11.56); ck(12*3.42*.26,10.67); ck(543.4*.26,141.28); ck(11.56+5,16.56); ck(13*.2,2.6)
ck(netto(10,31,27.35,4),296.51); ck(netto(11,31,27.35,4),326.56); ck(netto(17,58,53.10,7),957.34); ck(netto(18,58,53.10,7),1014.07); ck(18*58*.26,271.44); ck(18*58-271.44-7,765.56); ck(netto(10,12,10,3),111.80); ck(26*8-4,204); ck(25*8-4,196)
ck(505/(41.8-.26*3.42),12.34); ck(505/30.7,16.45); ck(17*30.7-5,516.90); ck(16*30.7-5,486.20); ck(11.56/543.40,.0213,.0001); ck((900+6)/(30-.26*10),33.07); ck(netto(34,30,20,6),925.6); ck(netto(33,30,20,6),898.2)
L('Pi1',6,1,
 stima("Per pagare un corso ti servono 500 €. Hai 38 quote di un fondo, pagate 38,38 € l'una. Oggi una quota vale 41,80 €. Vendere costa 5 €, e sul guadagno si paga il 26% di tassa.","Quante quote vendi, per avere in mano almeno 500 €?",8,25,1,13,.4,"quote",
  "13 quote. Con 12 incassi 501,60 €, ma tolte tassa e commissione te ne arrivano 485,93.",esito="Ne vendi"),
 guarda(fig('foglio',titolo="Banca Nespola",schermo=["Conferma di vendita","526,84 €","ti arrivano"],c='m',righe=[["Azioni Mondo USD Dist","13 quote"],["Prezzo","41,80 €"],["Controvalore","543,40 €"],["Prezzo medio di carico","38,38 €"],["Guadagno","44,46 €"],["Imposta 26%","−11,56 €",'meno'],["Commissione","−5,00 €",'meno'],["Ti arrivano","526,84 €",'tot'],["Regolamento","10/06/2026"]]),None,None),
 fai('conto',"-","Trova il numero più piccolo di quote che basta","-",
  titolo="Servono 300 €",conto=[
   scrivi("Quanti euro ha guadagnato ogni quota?",3.65,"€",r=["Guadagno, a quota","3,65 €"],ok="#a quota|31 − 27,35|3,65 €",no="Togli il prezzo pagato dal prezzo di oggi."),
   scrivi("A occhio sembrano bastare 10 quote. Quanti euro incassi, prima di togliere tassa e commissione?",310,"€",r=["Incasso con 10 quote","310 €"],ok="#l'incasso|10 × 31|310 €",no="Moltiplica 10 quote per il prezzo di oggi."),
   scrivi("Quanta tassa paghi su quelle 10? È il 26% del guadagno.",9.49,"€",r=["Tassa","−9,49 €"],ok="Prima il guadagno, poi il 26%.\n#il guadagno|10 × 3,65|36,50 €\n#la tassa|36,50 × 26%|9,49 €",no="Non sull'incasso: solo sul guadagno di 10 quote. Poi moltiplica per 0,26.",tol=.02),
   scrivi("Togli anche i 4 € di commissione. Quanti euro ti arrivano?",296.51,"€",r=["Ti arrivano","296,51 €"],ok="#in mano|310 − 9,49 − 4|296,51 €\n#mancano|300 − 296,51|3,49 €",no="Dall'incasso togli la tassa, poi la commissione.",tol=.02),
   scrivi("Mancano pochi euro. Quante quote vendi, allora?",11,"quote",r=["Ne vendi","11"],ok="Una in più basta.\n#l'incasso|11 × 31|341 €\n#la tassa|11 × 3,65 × 26%|10,44 €\n#in mano|341 − 10,44 − 4|326,56 €",no="Le quote sono intere: prova con una in più.")]),
 domanda("A Lia servono 1.000 €. Vende 18 quote a 58 €, che aveva pagato 53,10 €. La commissione è di 7 €, la tassa è il 26% del guadagno. Quanto le arriva?",
  [("1.014,07 €",1),("1.037 €","-"),("765,56 €","-")],"-","-"),
 nome("Ricavo netto","-",
  [("con i numeri",r"\A{526{,}84}=\B{543{,}40}-\C{11{,}56}-\D{5}"),("con le lettere",r"\A{N}=\B{q\,p}-\C{t\,q\,(p-k)}-\D{c}")],
  [("N","quello che ti arriva"),("q","quante quote vendi"),("p","il prezzo a cui vendi"),("k","il prezzo medio di carico: quanto hai pagato in media ogni quota"),("t","la tassa sul guadagno: 26%. Se p è più basso di k non c'è guadagno, e non c'è tassa"),("c","la commissione")],conto="Ne vendi",
  fig=fig('tempo',tappe=[["Lunedì 8 giugno","Vendi le 13 quote",'g'],["Mercoledì 10","I soldi arrivano sul conto titoli",'a'],["Giovedì 11","Fai il bonifico verso il tuo conto corrente",'l'],["Venerdì 12","I 500 € ci sono, e paghi il corso",'m']]),
  esame=[("ricavo netto della vendita","net proceeds"),("guadagno in conto capitale: prezzo di vendita meno prezzo di carico","capital gain"),("valore dopo le tasse, se vendi oggi","after-tax liquidation value"),("prezzo denaro: quello di chi compra, a cui vendi","bid price")],
  regole=dict(anno=2026,x=["Sul guadagno di un ETF di azioni la tassa è il 26%. La nostra banca la conta sulla differenza tra i due prezzi, senza togliere le commissioni.","Se il conto è in Italia, la tassa la calcola, la trattiene e la versa la banca, qualunque regime fiscale tu abbia scelto. Tu ricevi già il netto.","I soldi di una vendita arrivano dopo due giorni di Borsa aperta. Un bonifico normale di solito impiega un giorno lavorativo, quello istantaneo pochi secondi, e non può costare di più."],fonti=[VENTISEI,SOLOPREZZI,CONSOBT1,ISTANTANEO])),
 piana=d3("Vendi 10 quote a 12 €. Le avevi pagate 10 €. La tassa è il 26% del guadagno, la commissione 3 €. Quanto ti arriva?",[("111,80 €",1),("117 €","-"),("85,80 €","-")],"-"),
 tosta=d3("Ti servono 200 €. Hai delle quote pagate 10 €, che adesso valgono 8 €. Vendere costa 4 €. Quante ne vendi?",[("26",1),("25","-"),("20","-")],"-","-"),
 fondo=[perche("Si può trovare il numero di quote con una divisione sola?",["ti serve la cifra F, dopo tassa e commissione","vendi q quote al prezzo p, pagate k, e p è più alto di k","t è la tassa sul guadagno, c la commissione"],
   [(r"N=q\,p-t\,q\,(p-k)-c","il ricavo netto: incasso, meno tassa, meno commissione"),
    (r"N=q\,\big[p-t\,(p-k)\big]-c","q è in due pezzi: raccoglilo. Fra le parentesi c'è quanto ti lascia una quota sola, dopo la tassa"),
    (r"q\ \ge\ \dfrac{F+c}{p-t\,(p-k)}","chiedi che N sia almeno F, e porta c dall'altra parte. Poi arrotondi in su, al primo numero intero: le quote non si tagliano"),
    (r"\tau=\dfrac{t\,(p-k)}{p}","quanto pesa la tassa sull'incasso intero, e non sul solo guadagno. È piccola se il guadagno è piccolo rispetto al prezzo")],
   "La tua vendita, con la tassa al 26%.\n#una quota ti lascia|41,80 − 26% × (41,80 − 38,38)|40,91 €\n#le quote|(500 + 5) ÷ 40,91|12,34\nSi arrotonda in su: 13.\n#la tassa sull'incasso|26% × (41,80 − 38,38) ÷ 41,80|2,13%\nMettiamo invece che il prezzo sia 30,70 €: c'è una perdita, e la tassa è zero.\n#le quote|(500 + 5) ÷ 30,70|16,45\nSi arrotonda in su, e ne servono quattro in più.",
   "Se il prezzo è più basso di quello di carico, il pezzo della tassa sparisce: non diventa un rimborso. Se la commissione è una percentuale dell'incasso, e non una cifra fissa, va tolta anche lei da quanto ti lascia una quota."),
  quandono("Entro quando vendere, se la data è fissa","Il corso si paga venerdì 12 giugno 2026. Conta all'indietro: prima il bonifico, poi i due giorni della vendita.",
   [("Bonifico normale","Impiega un giorno lavorativo. I soldi devono essere sul conto titoli giovedì 11, quindi vendi entro martedì 9."),
    ("Bonifico istantaneo","Bastano pochi secondi. I soldi servono venerdì mattina, quindi vendi entro mercoledì 10. È l'ultimo giorno possibile: meglio non arrivarci."),
    ("Te ne accorgi giovedì 11","I soldi arrivano dopo due giorni di Borsa aperta, cioè il lunedì dopo. Il corso è già partito."),
    ("Il prezzo è sceso a 30,70 €","Vendi più quote, e te ne restano meno.\n#in mano, con 17 quote|17 × 30,70 − 5|516,90 €\n#restano|38 − 17|21 quote")],
   "Chi è obbligato a vendere non sceglie il prezzo. Con le tue 13 quote non se ne accorge nessuno. Con i fondi grandi sì: Joshua Coval ed Erik Stafford, nel 2007, hanno guardato i fondi americani da cui la gente ritirava i soldi. Dovevano vendere tutti le stesse azioni, e i prezzi scendevano sotto il valore che sembrava giusto. Si chiamano **svendite forzate**. Quanto duri l'effetto, e come misurare il valore giusto, è ancora discusso."),
  spiega(("Che cos'è il ricavo netto?",["quello che ti arriva dalla vendita, tolte tasse e commissione","è più basso del prezzo per le quote"]),
   ("Perché non basta dividere per il prezzo?",["dall'incasso escono due pezzi, la tassa e la commissione","le quote sono intere: si arrotonda in su"]),
   ("Quando la tassa non c'è?",["quando vendi a meno di quanto hai pagato","la commissione, se la tua banca la chiede, resta"]),
   ("Ti servono 900 €. Una quota vale 30 €, l'avevi pagata 20. La tassa è il 26% del guadagno, la commissione 6 €. Quante quote vendi?",r"\dfrac{900+6}{30-0{,}26\,(30-20)}","34","Prima quanto ti lascia una quota, poi la divisione.\n#una quota ti lascia|30 − 26% × (30 − 20)|27,40 €\n#le quote|(900 + 6) ÷ 27,40|33,07\n#con 34, in mano|34 × 27,40 − 6|925,60 €"))],
 adesso="Prima di vendere tolgo tassa e commissione. Conta quello che mi arriva.",scena=[['cappelloLaurea','servono 500 €'],['forbici','quante?',1]],serve="Pi1.5.2",
 fonti=[FIRE],
 vero="Hai già un investimento? Fai la prova senza vendere niente. Prendi il prezzo di oggi e il prezzo medio di carico, togli il 26% del guadagno e la commissione. Quello che resta è quanto avresti in mano davvero. Scrivilo accanto al valore che vedi nell'app.")

# ------------------------------------------------------------------ 2. preso o sulla carta
ck(38*3.42,129.96); ck(13*3.42,44.46); ck(25*3.42,85.50); ck(25*.52,13); ck(25*(36-38.38),-59.50); ck(44.46-11.56-5,27.90); ck(85.5-13,72.5); ck(29*3.65,105.85); ck(11*3.65,40.15); ck(18*3.65,65.70); ck(36*4.9,176.40); ck(18*4.9,88.20); ck(88.20+18*2,124.20)
r20=1.05**20; ck(r20,2.6533,.0001); ck(1000*(r20*.74+.26),2223.44,.05); ck(1000*1.037**20,2068.12,.6); ck((r20*.74+.26)**.05-1,.04076,.00001); ck(1-((r20*.74+.26)**.05-1)/.05,.1848,.0001); ck((1.05**2*.74+.26)-(1+.05*.74)**2,.05**2*.26*.74,1e-9); ck(50*(13-10),150); ck(50*(13-12),50)
L('Pi1',6,2,
 scommetti("Hai 38 quote di un fondo, pagate 38,38 € l'una. Oggi valgono 41,80 €, e lo schermo scrive «guadagno +129,96 €». Ne vendi 13.","Quanto di quel guadagno è davvero preso?",
  ["129,96 €: lo dice lo schermo","44,46 €: solo le 13 vendute","Niente, finché non vendo tutto"],1,"44,46 €, prima della tassa. Gli altri 85,50 € stanno su 25 quote che hai ancora: domani possono essere di più, o di meno.",esito="Presi"),
 guarda(barre([["Prima di vendere",[[129.96,'g',"sulla carta"]],"129,96 €"],["Ne vendi 13",[[44.46,'m',"44,46 €"],[85.50,'g',"85,50 €"]],"restano 25 quote"],["Il prezzo va a 38,90 €",[[44.46,'m',"44,46 €"],[13,'g']],"sulla carta 13 €"],["Il prezzo va a 38,38 €",[[44.46,'m',"44,46 €"]],"sulla carta zero"],["Il prezzo va a 36 €",[[44.46,'m',"44,46 €"],[59.50,'c',"−59,50 €"]],"sotto di 59,50 €"]],max=130,leg=[['m',"preso"],['g',"sulla carta"],['c',"in perdita"]]),None,None),
 fai('leva',"-","Trova il prezzo che cancella il guadagno sulla carta","-",ob="sulla carta non resta niente",
  leva=dict(nome="Una quota vale",min=24,max=34,step=.05,da=31,u='e2',calc=dict(v="18*(x-27.35)"),
   val=[["Presi","40.15","e2"],["Sulla carta","v","+e2"]],ok="abs(v)<.4",a=27.35,
   fig=barre([["Presi, su 11 quote",[[40.15,'m']],"40,15 €"],["Sulla carta, su 18 quote",[["max(v,0)",'g'],["max(0-v,0)",'c']],"{v|+e2}"]],max=120,leg=[['m',"preso"],['g',"sulla carta"],['c',"in perdita"]]))),
 domanda("Un amico ha pagato 36 quote 53,10 € l'una. Ne vende 18 a 58 €. Poi il prezzo scende a 55,10 €. Quanto ha guadagnato in tutto, tra preso e sulla carta, prima di tasse e commissioni?",
  [("124,20 €",1),("176,40 €","-"),("72 €","-")],"-","-"),
 nome("Guadagno realizzato","-",
  [("con i numeri",r"\A{44{,}46}=\B{13}\times(\C{41{,}80}-\D{38{,}38})"),("sulla carta",r"\A{85{,}50}=\B{25}\times(\C{41{,}80}-\D{38{,}38})"),("con le lettere",r"\A{G}=\B{q}\,(\C{p}-\D{k})")],
  [("G","il guadagno: preso, se le quote le hai vendute; sulla carta, se le hai ancora"),("q","quante quote: le vendute, oppure quelle rimaste"),("p","il prezzo: quello a cui hai venduto, oppure quello di oggi"),("k","il prezzo medio di carico. Vendere una parte non lo cambia")],conto="Presi",
  esame=[("guadagno realizzato, o plusvalenza realizzata","realised gain"),("guadagno sulla carta, o plusvalenza latente","unrealised gain, paper gain"),("rinvio della tassa: la paghi solo quando vendi","tax deferral"),("effetto lock-in, cioè di blocco: non vendere per non pagare la tassa","lock-in effect")],
  regole=dict(anno=2026,x=["La tassa del 26% si paga sul guadagno realizzato, nel giorno in cui vendi. Su quello sulla carta non paghi niente.","Se il conto è in Italia, la banca la trattiene dai soldi della vendita, qualunque regime fiscale tu abbia scelto. Il guadagno di un ETF non si può ridurre con le perdite di altri investimenti."],fonti=[VENTISEI,MINUS])),
 piana=d3("Hai 20 quote pagate 5 €. Oggi valgono 7 €. Ne vendi 5. Quanto guadagno è preso?",[("10 €",1),("40 €","-"),("30 €","-")],"-"),
 tosta=d3("Hai 10 quote di un ETF, pagate 10 € l'una. Ne vendi 5 a 14 €. Poi il prezzo scende a 6 €, e le altre 5 le tieni. La tassa è il 26% del guadagno preso. Quanta ne paghi?",[("5,20 €",1),("Niente: in tutto sono in pari","-"),("10,40 €","-")],"-","-"),
 fondo=[perche("Quanto vale pagare la tassa dopo?",["metti la cifra C, che rende r all'anno, per n anni","t è la tassa sul guadagno, sempre uguale","nel primo caso vendi solo alla fine, nel secondo vendi e ricompri ogni anno"],
   [(r"V_1=C\,\big[(1+r)^n\,(1-t)+t\big]","una vendita sola, alla fine. La tassa prende t del guadagno, cioè della cifra finale meno C"),
    (r"V_2=C\,\big[1+r\,(1-t)\big]^n","una vendita all'anno. Ogni anno la tassa si prende un pezzo del rendimento, e quel pezzo non cresce più"),
    (r"V_1-V_2=C\,r\,t\times r\,(1-t)","la prova con due anni. Svolgi i quadrati e togli: resta questo. C per r per t è la tassa del primo anno, quella rinviata. L'altro pezzo è quanto rende nel secondo, dopo le tasse. È come un prestito dello Stato, senza interessi. Se r è positivo e gli anni sono di più, la distanza cresce"),
    (r"t_{\text{eff}}=1-\dfrac{(V_1/C)^{1/n}-1}{r}","l'**aliquota effettiva** di un anno: quanto pesa davvero la tassa, se la paghi una volta sola in fondo. È più bassa di t")],
   "Mettiamo 1.000 € al 5% l'anno per 20 anni, con la tassa al 26%.\n#senza tasse|1.000 × 1,05^20|2.653,30 €\n#una vendita alla fine|2.653,30 − (2.653,30 − 1.000) × 26%|2.223,44 €\n#di ogni anno ti resta|5% × (1 − 26%)|3,7%\n#una vendita all'anno|1.000 × 1,037^20|2.068,12 €\n#la differenza|2.223,44 − 2.068,12|155,32 €\n#quanto rende all'anno, con una vendita sola|(2.223,44 ÷ 1.000)^(1 ÷ 20) − 1|4,076%\n#l'aliquota effettiva|1 − 4,076% ÷ 5%|18,5%\nStesso fondo, stessa tassa: cambia solo quando la paghi.",
   "Ogni vendita costa anche una commissione, che qui non c'è. E la tassa può cambiare: chi rinvia si prende il rischio di trovarla più alta."),
  quandono("Le quote rimaste, dopo una vendita","Vendere una parte non tocca il resto. Vale anche nei casi che sembrano strani.",
   [("Vuoi sapere il nuovo prezzo di carico","È lo stesso di prima. Togli quote e togli il loro costo, nella stessa proporzione.\n#il costo delle 38|38 × 38,38|1.458,44 €\n#il costo delle 13|13 × 38,38|498,94 €\n#a quota, dopo|(1.458,44 − 498,94) ÷ 25|38,38 €"),
    ("Poi ne compri altre","Allora cambia: è la media di tutte. Mettiamo 25 quote a 40 €.\n#il nuovo prezzo|(25 × 38,38 + 25 × 40) ÷ 50|39,19 €"),
    ("Vendi per prendere il guadagno, poi ricompri","Hai pagato la tassa adesso invece che dopo, più due commissioni. Il guadagno l'hai fissato, ma il rischio è quello di prima."),
    ("Hai azioni, e la tassa la dichiari tu","Il conto cambia: non vale la media, si considerano vendute per prime le ultime comprate. Si chiama **LIFO**. Mettiamo 50 azioni a 8 €, poi 50 a 12 €. Ne vendi 50 a 13 €.\n#la media|(50 × 8 + 50 × 12) ÷ 100|10 €\n#guadagno, se fa i conti la banca|50 × (13 − 10)|150 €\n#guadagno, se dichiari tu|50 × (13 − 12)|50 €\nNon è uno sconto: sulle altre 50 il guadagno sarà più alto.")],
   "Rinviare la tassa conviene, e chi studia lo sa da tempo: George Constantinides, nel 1984, ha descritto la tassa come una scelta sul tempo: di regola prendi presto le perdite e rinvii i guadagni. Vale se la perdita abbassa davvero la tassa: in Italia, tra due ETF, non succede. Le persone lo fanno? Zoran Ivković, James Poterba e Scott Weisbenner, nel 2005, hanno confrontato conti americani tassati e conti senza tasse delle stesse persone. Nei conti tassati i guadagni si tengono più a lungo, soprattutto quelli grandi. Quanto spesso convenga tenere un titolo solo per la tassa è discusso: il risparmio è certo, il prezzo di domani no."),
  spiega(("Che cos'è un guadagno realizzato?",["quello fissato con la vendita","è l'unico su cui paghi la tassa"]),
   ("Perché quello sulla carta non è ancora tuo?",["dipende dal prezzo di domani","può crescere, sparire o diventare una perdita"]),
   ("Quando i due si muovono insieme?",["mai: il primo è fermo dal giorno della vendita","quando vendi il resto, tutto diventa preso"]),
   ("Compri 60 quote a 20 €. Ne vendi 20 a 23 €. Poi il prezzo scende a 19 €. Quanto hai guadagnato in tutto, prima delle tasse?",r"20\,(23-20)+40\,(19-20)","20 €","Un pezzo preso, un pezzo sulla carta.\n#preso|20 × (23 − 20)|60 €\n#sulla carta|40 × (19 − 20)|−40 €\n#+in tutto|somma|20 €"))],
 adesso="Il guadagno preso è fermo. Quello sulla carta cambia ogni giorno.",scena=[['cestino','13 vendute'],['albero','e il resto?',1]],serve="Pi1.6.1",
 fonti=[COSTANTINIDES,LOCKIN,LIFO,LIFO2],
 vero="Nella tua app cerca due parole: «realizzato» e «sulla carta», a volte scritto «latente» o «non realizzato». Se ne vedi una sola, chiedi quale delle due è. Prima di contare su quei soldi, guarda da che parte stanno.")

# ------------------------------------------------------------------ 3. in perdita
ck(30.70/38.38-1,-.2001,.0001); ck(38.38/30.70-1,.2502,.0001); ck(38*7.68,291.84); ck(38*30.70-5,1161.60); ck(1166.6*.8-5,928.28); ck(1166.6*1.25-5,1453.25); ck((1161.60-928.28)/(1453.25-928.28),.4444,.0001); ck(30.7*1.2,36.84); ck(13*7.68,99.84); ck(99.84*.26,25.96); ck(150-99.84,50.16); ck(50.16*.26,13.04); ck(150*.26,39)
ck(38*38.38+5,1463.44); ck(1463.44-1161.60,301.84); ck(29*3,87); ck(29*24.35-4,702.15); ck(27.35/24.35-1,.1232,.0001); ck(36*6.10,219.60); ck(47/53.10-1,-.1149,.0001); ck(53.10/47-1,.1298,.0001); ck(47*1.115,52.41); ck(53.10*1.115,59.21)
L('Pi1',6,3,
 stima("Hai pagato delle quote 38,38 € l'una. Adesso valgono 30,70 €: hanno perso il 20%.","Di quanto devono salire, da qui, per tornare a 38,38 €?",0,50,1,25,1.5,"%",
  "Del 25%. Il 20% l'hai perso su 38,38 €. Per risalire parti da 30,70, che è di meno.",esito="Devono salire del"),
 guarda(fig('colonne',x=["pagata","adesso","+20%","+25%"],s=[["",'a',[38.38,0,0,0]],["",'c',[0,30.70,0,0]],["",'g',[0,0,36.84,0]],["",'m',[0,0,0,38.38]]],et='e2',max=46,lab="Una quota pagata 38,38 euro scende a 30,70. Con il 20 per cento in più arriva a 36,84, con il 25 torna a 38,38",leg=[['c',"dopo il calo"],['g',"non basta"],['m',"di nuovo pari"]]),None,None),
 fai('scelta',"","","",parti=[
  dict(x="**Primo caso.** Con quei soldi devi pagare un conto tra tre mesi.",meta="Quale domanda viene per prima?",fatto="Quando c'è una data, la prima domanda è sulla data. La risposta la conosci solo tu.",
   scelte=dict(opz=[["Posso trovarne ancora di meno?","guarda la data","Sono soldi con una data, e tra tre mesi il prezzo può essere più basso o più alto. Se è più basso, il conto arriva lo stesso: con che cosa lo paghi?",1],
    ["Quanto li avevo pagati?","guarda il passato","Il conto da pagare è lo stesso, qualunque cifra tu abbia pagato. Il prezzo di allora non cambia che cosa succede tra tre mesi.",0],
    ["Quando torna a 38,38 €?","guarda il grafico","Non lo sa nessuno. Può non succedere entro tre mesi, e il conto arriva comunque.",0]])),
  dict(x="**Secondo caso.** Quei soldi non ti servono per dieci anni.",meta="Quale domanda viene per prima?",fatto="Con tanto tempo davanti, la domanda è sul tuo piano. Due persone possono rispondere in modo diverso, e avere ragione tutte e due.",
   scelte=dict(opz=[["Tornerò almeno in pari?","guarda il prezzo pagato","Dieci anni sono tanti, ma nessuno lo promette. E 38,38 € è un numero che conosci solo tu: il mercato non lo sa.",0],
    ["Oggi ci metterei 1.161,60 €?","guarda il piano","È la domanda giusta: tenerle, senza le commissioni, è come ricomprarle oggi. Se le compreresti, il tuo piano regge ancora. Se no, chiediti che cosa è cambiato.",1],
    ["Che cosa fanno gli altri?","guarda la folla","Gli altri hanno date e bisogni diversi dai tuoi. Non sanno quando ti servono i soldi.",0]])),
  dict(x="**Terzo caso.** Leggi meglio il codice: compra solo aziende di tecnologia. Tu volevi quelle di tutto il mondo.",meta="Quale domanda viene per prima?",fatto="Quando il prodotto è un altro, il prezzo non c'entra. Conta che cosa vuoi avere da domani.",
   scelte=dict(opz=[["Quanto ci perdo, se cambio?","guarda la perdita","La perdita c'è già, che tu cambi o no. Cambiare costa due commissioni: 5 € per vendere, 5 per ricomprare.",0],
    ["E se poi risale?","guarda il futuro","Può risalire anche quello che volevi tu. Il futuro non dice quale dei due è il tuo.",0],
    ["Che cosa voglio avere da domani?","guarda il prodotto","È un prodotto diverso da quello che avevi scelto, con un altro rischio. In perdita o in guadagno, la domanda è la stessa.",1]],
    difendi=d3("Rally ti ferma: «Ma finché non vendi non hai perso!» Che cosa gli rispondi?",[("La perdita c'è: oggi valgono meno",1),("Hai ragione, aspetto di tornare in pari","Il fondo non sa a quanto hai comprato, e niente lo riporta lì. Può succedere, o no."),("Allora vendo, e la perdita sparisce","Vendendo la perdita diventa fissa. Non sparisce, e non nasce in quel momento.")],"Hai 38 quote che valgono 291,84 € in meno di quanto le hai pagate, che tu venda o no. Vendere fissa quella cifra, tenere la lascia aperta: in su e in giù.")))]),
 domanda("Un'amica ha pagato 29 quote 27,35 € l'una. Adesso valgono 24,35 €. Dice: «Non ho venduto, quindi non ho perso niente». Quanto valgono in meno, già oggi?",
  [("87 €",1),("Niente, finché non vende","-"),("3 €","-")],"-","-"),
 nome("Perdita sulla carta e realizzata","-",
  [("con i numeri",r"\A{25\%}=\dfrac{\B{20\%}}{1-\B{20\%}}"),("con le lettere",r"\A{r}=\dfrac{\B{d}}{1-\B{d}}"),("quanto manca",r"\C{291{,}84}=38\times(38{,}38-30{,}70)")],
  [("r","quanto deve salire il prezzo per tornare dov'era"),("d","di quanto è sceso: 20%, cioè 0,20")],conto="Devono salire del",
  fig=fig('foglio',titolo="La tua lista",schermo=["Sul tuo telefono","6 di 7","righe pronte"],c='g',righe=[["1 · I soldi","5 anni, reggo il calo"],["2 · A chi li do","è nel registro"],["3 · Che cosa","codice del KID"],["4 · L'ordine","sette righe"],["5 · Dopo","la conferma"],["6 · Prima di vendere","il netto",'nuova']]),
  esame=[("perdita sulla carta, o minusvalenza latente","unrealised loss, paper loss"),("minusvalenza: la perdita fissata con una vendita","capital loss, realised loss"),("costo sommerso: soldi già spesi, che nessuna scelta ti ridà","sunk cost"),("effetto disposizione: vendere volentieri i guadagni e poco le perdite","disposition effect")],
  regole=dict(anno=2026,x=["Se vendi in perdita non paghi tasse. La banca segna la perdita: si chiama minusvalenza.","Una perdita del 2026 si può togliere da certi guadagni fino al 31 dicembre 2030. Vanno bene, per esempio, quelli sulle azioni. Non vanno bene i guadagni di fondi ed ETF, i dividendi e le cedole."],fonti=[VENTISEI,MINUS])),
 piana=d3("Una quota scende da 10 € a 5 €. Di quanto deve salire, da lì, per tornare a 10?",[("Del 100%",1),("Del 50%","-"),("Del 200%","-")],"-"),
 tosta=d3("Una quota scende da 53,10 € a 47 €: ha perso l'11,5%. Poi sale proprio dell'11,5%. Dove arriva?",[("A 52,41 €, ancora sotto",1),("A 53,10 €, di nuovo pari","-"),("A 59,21 €, sopra","-")],"-","-"),
 fondo=[perche("Quanto vale davvero una perdita fissata?",["L è la perdita realizzata, e scade dopo quattro anni dalla fine di quello in cui l'hai presa","G è un guadagno futuro. Può venire da azioni, oppure da un fondo o un ETF","t è la tassa: 26% per tutti e due"],
   [(r"T_{\text{azioni}}=t\,\max(G-L,\,0)","la tassa su un guadagno di azioni: prima togli la perdita. Se L è più grande di G la tassa è zero, e quello che avanza resta per dopo"),
    (r"T_{\text{ETF}}=t\,G","la tassa su un guadagno di ETF: la perdita non entra. Per la legge italiana sono due famiglie di redditi: **diversi** le azioni, **di capitale** i fondi"),
    (r"S=t\,\min(G,\,L)","quanto risparmi con le azioni. Al massimo t per L, e solo se il guadagno arriva davvero"),
    (r"S_0=\dfrac{S}{(1+i)^n}","quanto vale oggi un risparmio che arriva tra n anni, se i tuoi soldi rendono i. Più aspetti, meno vale")],
   "Mettiamo di vendere 13 quote a 30,70 €, con la tassa al 26%. Poi, per esempio, guadagni 150 €.\n#la perdita|13 × (38,38 − 30,70)|99,84 €\n#la tassa, se sono azioni|(150 − 99,84) × 26%|13,04 €\n#la tassa, se è un ETF|150 × 26%|39 €\n#il risparmio, con le azioni|39 − 13,04|25,96 €\nPer riavere 25,96 € ne hai persi 99,84. E se in quattro anni non arriva nessun guadagno di azioni, il risparmio è zero.",
   "Vale per chi investe da privato in Italia, con le regole del 2026. Se i conti li fa la banca, la perdita deve venire prima del guadagno. Con altri Paesi, o con una polizza, il conto cambia."),
  quandono("I conti dei due casi, senza sapere il futuro","Nessuno può dirti che cosa farà il prezzo. I conti dicono che cosa stai accettando. Parti dalle tue 38 quote, a 30,70 €.",
   [("Aspetti, e scende ancora del 20%","Se vendi oggi hai in mano una cifra sola, e la conosci. Se aspetti, mettiamo che succeda questo.\n#oggi|38 × 30,70 − 5|1.161,60 €\n#dopo il calo|38 × 30,70 × (1 − 20%) − 5|928,28 €"),
    ("Aspetti, e sale del 25%","Mettiamo invece questo: sei tornato quasi a quello che avevi speso. Se i futuri fossero solo questi due, con quale probabilità della salita aspettare vale, **in media**, come vendere oggi?\n#in mano|38 × 30,70 × (1 + 25%) − 5|1.453,25 €\n#la probabilità|(1.161,60 − 928,28) ÷ (1.453,25 − 928,28)|44,4%"),
    ("Ma la media ti basta?","Quella probabilità vera non la conosce nessuno. E dipende dalla data. Chi ha un conto da pagare non incassa la media: se va male, i soldi mancano. Chi ha dieci anni può dare più peso alla media."),
    ("È già successo di peggio?","Sì. Nel 2008, per esempio, le azioni dei Paesi ricchi persero il 40,71% in un anno, in dollari. Chi aveva bisogno dei soldi in quei mesi non ha potuto aspettare.\n#per tornare pari serve|40,71% ÷ (1 − 40,71%)|68,66%")],
   "Che le persone tengano le perdite e vendano i guadagni si sa almeno dal 1998. Sul perché si litiga ancora. Nicholas Barberis e Wei Xiong, nel 2012, spiegano che incassare un guadagno piace, e fissare una perdita fa male. Itzhak Ben-David e David Hirshleifer, nello stesso anno, trovano altro: intorno allo zero, chi perde poco e chi guadagna poco vendono con la stessa frequenza. Per loro conta di più che cosa la gente crede del futuro."),
  spiega(("Che cos'è una perdita sulla carta?",["quello che le tue quote valgono in meno, oggi, di quanto le hai pagate","c'è già: vendendo la fissi"]),
   ("Perché per tornare pari serve di più?",["la salita si calcola su un prezzo più basso","dopo un −50% serve un +100%"]),
   ("Quando il prezzo pagato conta?",["per la tassa, se vendi in guadagno","per la minusvalenza, se vendi in perdita. Per decidere, no"]),
   ("Un fondo perde il 36%. Di quanto deve salire per tornare dov'era?",r"\dfrac{0{,}36}{1-0{,}36}","56,25%","La perdita, diviso quello che resta.\n#ti resta|1 − 36%|0,64\n#deve salire del|0,36 ÷ 0,64|56,25%"))],
 adesso="Non chiedo quanto ho pagato. Chiedo quando mi servono i soldi, e a che cosa.",scena=[['dirupo','−20%'],['bivio','e adesso?',1]],serve="Ba2.2.1",
 fonti=[MSCI,ODEAN,PIACERE,CONVINTI],
 vero="Hai qualcosa in perdita? Prendi un foglio e rispondi per iscritto. Quando mi servono questi soldi? Se oggi li avessi in mano, comprerei la stessa cosa? È ancora quello che volevo? Rileggilo domani. Poi aggiungi alla lista sul telefono: «**Prima di vendere.** Perché vendo? Quanto mi resta in tasca, tolte tasse e commissione?»")

consegna('Pi1-6-1',"Trova il numero più piccolo di quote che basta","Un altro fondo, con un'altra banca. Ti servono 300 €. Una quota vale 31 €, l'avevi pagata 27,35. Vendere costa 4 €, la tassa è il 26% del guadagno.")
consegna('Pi1-6-2',"Trova il prezzo che cancella il guadagno sulla carta","Avevi 29 quote pagate 27,35 € l'una. Ne hai vendute 11 a 31 €: su quelle hai preso 40,15 €. Muovi il prezzo delle 18 rimaste, e guarda quale delle due barre si sposta.",ob="sulla carta non resta niente")
consegna('Pi1-6-3',"Tre casi, gli stessi 1.161,60 €: scegli la prima domanda da farti","Le quote sono in perdita del 20%. Se vendi, in mano hai 1.161,60 €. Nessuna risposta dice «vendi» o «aspetta»: quello lo decidi tu.")
racconto('Pi1',6,"Nel frutteto Rally conta le mele: quelle nel cestino e quelle ancora sull'albero. Oggi gliene serve qualcuna, e deve decidere quante coglierne. La storia, i nomi e i prezzi sono inventati.",
 ["trovare quante quote vendere per avere in mano una certa cifra","distinguere il guadagno preso da quello che può ancora sparire","farti le domande giuste quando sei in perdita, invece di guardare il prezzo pagato"])
