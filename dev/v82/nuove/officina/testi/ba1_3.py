"""Ba1, capitolo 3, «Lo stipendio». L'ufficio paghe. Marco: 30.000 € lordi, 13 mensilità, abita a Milano, nessun familiare a carico, regole 2026.
DA RIGUARDARE OGNI GENNAIO: contributi, scaglioni, detrazioni, addizionali, TFR.
Al 24 dicembre 2026 la manovra 2027 è passata alla Camera (22 dicembre) e aspetta il voto del Senato: porta il secondo scaglione da 50.000 a 55.000 €, solo per il 2027.
Il costo per l'azienda è 39.215 € e non 39.365: lo 0,5% che si toglie dal TFR è già dentro il 23,81% di contributi, quindi contarlo nel TFR lo conterebbe due volte. Così il TFR è 2.072 € in tutto il corso.
Lezioni 5 e 6: durata dei contratti a termine e della prova, aliquote di apprendisti e collaboratori, NASpI; imposta dell'1% sui premi e limite di 1.000 o 2.000 € per i benefit, che valgono fino al 2027; buoni pasto.
Lezione 7: scaglioni e detrazioni del cedolino, rate delle addizionali, scadenza del conguaglio, sentenze sui cinque anni per chiedere i soldi che mancano."""
from scrivi import *
CONTRIBUTI=("Centro Fiscale, «Contributi INPS in busta paga 2026»","https://centrofiscale.com/contributi-inps-busta-paga-2026/")
DETRAZIONI=("Ipsoa, «Detrazioni lavoro dipendente: come si calcolano»","https://www.ipsoa.it/guide/detrazioni-lavoro-dipendente-calcolano")
L207=("Legge 30 dicembre 2024, n. 207, articolo 1, commi 4-9, su Normattiva","https://www.normattiva.it/eli/stato/LEGGE/2024/12/30/207/CONSOLIDATED")
REGIONI=("PMI.it, tabella delle addizionali regionali 2026 del ministero dell'Economia","https://www.pmi.it/card/addizionali-irpef-regionali-per-ogni-scaglione-di-reddito")
MILANO=("Il Giorno, le addizionali a Milano: esente chi sta sotto i 23.000 €","https://www.ilgiorno.it/milano/economia/ricerca-addizionale-irpef-nbh4sgj3")
MILANO23=("Comune di Milano, «Esenzioni addizionale comunale IRPEF»","https://servizicrm.comune.milano.it/centro-supporto/KA-01737/Esenzioni-addizionale-comunale-IRPEF")
OCSE=("OCSE, «Taxing Wages 2026», aprile 2026","https://www.oecd.org/en/publications/taxing-wages-2026_3a5169ef-en.html")
MANOVRA=("Milano Finanza, «Manovra, via libera della Camera», 22 dicembre 2026","https://www.milanofinanza.it/news/manovra-via-libera-della-camera-con-210-voti-favorevoli-il-testo-ora-passa-al-senato-tutte-le-novita-202612222202577230")
IRPEF26=("Informazione Fiscale, «IRPEF 2026, scaglioni e aliquote»","https://www.informazionefiscale.it/IRPEF-scaglioni-aliquote-calcolo")
RINNOVI=("Fisco e Tasse, «Imposta sostitutiva 5% sugli aumenti contrattuali», sulla circolare 2/E del 2026 dell'Agenzia delle Entrate","https://www.fiscoetasse.com/new-rassegna-stampa/3608-imposta-sostitutiva-5-sugli-aumenti-contrattuali-chiarimenti-agenzia.html")
MEDICHE=("Informazione Fiscale, «Detrazione spese mediche»","https://www.informazionefiscale.it/detrazione-spese-mediche-sanitarie-modello-730")
DEDUZIONE=("Fiscozen, «Previdenza complementare: cosa cambia dal 2026»","https://www.fiscozen.it/news/previdenza-complementare-cosa-cambia-dal-2026-tra-adesione-automatica-portabilita-del-contributo-datoriale-e-nuovo-limite-di-deducibilita/")
L297=("Legge 29 maggio 1982, n. 297, sul TFR, su Normattiva","https://www.normattiva.it/eli/stato/LEGGE/1982/05/29/297/CONSOLIDATED")
FOI22=("ANCE, «TFR: indice Istat di dicembre 2022», gennaio 2023","https://ance.it/2023/01/legge-29-maggio-1982-n-297-tfr-indice-istat-relativo-al-mese-di-dicembre-2022")
IMPOSTA17=("Money.it, «Imposta sostitutiva TFR», dicembre 2026","https://www.money.it/tfr-imposta-sostitutiva-del-17-scadenze-di-dicembre-2026-e-febbraio-2027-e-come-calcolare-l-acconto")
COVIP=("COVIP, comunicato sulla Relazione per il 2025, 10 giugno 2026","https://www.covip.it/sites/default/files/comunicatistampa/Comunicato%20stampa%20COVIP%20RA2025.pdf")
TESORERIA=("INPS, «Fondo di Tesoreria: nuove soglie dal 2026»","https://www.inps.it/it/it/inps-comunica/notizie/dettaglio-news-page.news.2026.02.fondo-di-tesoreria-nuove-soglie-dimensionali-dal-2026.html")
AUTOMATICA=("Ministero del Lavoro, «Dal 1° luglio 2026 l'adesione automatica alla previdenza complementare»","https://lavoro.gov.it/previdenza-complementare/comunicazione/notizie/dal-1deg-luglio-2026-entra-vigore-ladesione-automatica-alla-previdenza-complementare")
TASSATFR=("Partitaiva.it, «Tassazione TFR: in azienda o in un fondo pensione»","https://www.partitaiva.it/tassazione-tfr/")
TREDICI=("Studio Cataldi, «Tredicesima e quattordicesima»","https://www.studiocataldi.it/articoli/30746-tredicesima-e-quattordicesima.asp")
# le fonti delle lezioni 5 e 6, tutte riviste a dicembre 2026
SCRITTO=("Ministero del Lavoro, «Lavoro trasparente», sul decreto legislativo 104/2022","https://www.lavoro.gov.it/temi-e-priorita/rapporti-di-lavoro-e-relazioni-industriali/focus-on/Lavoro-trasparente-D-lgs-n-104-2022/Pagine/default.aspx")
ISPETTORATO=("Ispettorato del Lavoro, circolare 4/2022: che cosa va scritto, ed entro quando","https://www.ispettorato.gov.it/files/2023/01/INL-circolare-4-2022-chiarimenti-decreto-trasparenza.pdf")
TERMINE=("Informazione Fiscale, «Contratti a termine: durata e causali nel 2026»","https://www.informazionefiscale.it/causali-flessibili-contratti-termine-come-funziona-2026")
PROVA6=("EC News, «Decreto Trasparenza: come cambia il periodo di prova»","https://www.ecnews.it/lavoro/speciale-della-settimana/decreto-trasparenza-cambia-periodo-prova/")
PROVA15=("EC News, «Collegato lavoro: la prova per i contratti a termine», sulla legge 203/2024","https://www.ecnews.it/lavoro/news-del-giorno/collegato-lavoro-la-prova-contratti-termine/")
ANNUNCI=("Ipsoa, «Trasparenza retributiva: nuove regole in vigore dal 7 giugno», sul decreto legislativo 96/2026","https://www.ipsoa.it/documents/quotidiano/2026/06/03/trasparenza-retributiva-parita-nuove-regole-vigore-7-giugno")
DIVISORE=("Legge in Chiaro, «CCNL metalmeccanici: orario e straordinari», sul divisore 173","https://leggeinchiaro.it/ccnl-metalmeccanici-industria-orario-lavoro-straordinari/")
CNEL=("Il Foglio, sui 1.052 contratti nazionali depositati al CNEL a fine 2025, 10 aprile 2026","https://www.ilfoglio.it/economia/2026/04/10/news/pochi-pirati-nella-giungla-dei-ccnl--268948")
GARNERO=("Garnero, «The dog that barks doesn't bite: coverage and compliance of sectoral minimum wages in Italy», IZA, 2017","https://docs.iza.org/dp10511.pdf")
HART=("Premio Nobel per l'economia 2016 a Oliver Hart e Bengt Holmström, comunicato stampa","https://www.nobelprize.org/prizes/economic-sciences/2016/press-release/")
APPRENDISTI=("Money.it, «Contributi per apprendistato, come funzionano e aliquote INPS»","https://www.money.it/contributi-apprendistato-come-funzionano-aliquote-inps")
SEPARATA=("INPS, «Gestione separata: le aliquote contributive per il 2026»","https://www.inps.it/it/it/inps-comunica/notizie/dettaglio-news-page.news.2026.02.gestione-separata-le-aliquote-contributive-per-il-2026.html")
NASPI=("Informazione Fiscale, «NASpI: domanda, requisiti e importo»","https://www.informazionefiscale.it/Naspi-domanda-indennita-disoccupazione-inps-requisiti-importo")
PREAVVISO=("Money.it, «Preavviso di dimissioni: calcolo, giorni e sanzioni»","https://www.money.it/preavviso-dimissioni-calcolo-giorni-sanzioni")
ANTICIPATE=("Fisco e Tasse, «Il preavviso nel contratto a tempo determinato»","https://www.fiscoetasse.com/approfondimenti/16988-il-preavviso-nel-contratto-a-tempo-determinato-regole-eccezioni-e-rischi.html")
PREMIO1=("Ipsoa, «Imposte sostitutive per i dipendenti: come applicarle in busta paga», 25 febbraio 2026","https://www.ipsoa.it/documents/quotidiano/2026/02/25/imposte-sostitutive-dipendenti-applicarle-busta-paga")
PREMIO5=("Fiscomania, «Premi di risultato: detassazione»","https://fiscomania.com/premi-di-risultato-detassazione/")
WELFARE=("QuiFinanza, «Premi di risultato 2026, il tetto da 5.000 € vale anche per il welfare», sulla risoluzione 22/E del 9 giugno 2026","https://quifinanza.it/lavoro/premi-risultato-welfare-aziendale-2026/997992/")
BENEFIT=("Fisco e Tasse, «Fringe benefit 2026: regole confermate»","https://www.fiscoetasse.com/new-rassegna-stampa/3355-fringe-benefit-2026-regole-confermate-novita-facsimile.html")
GRADINO=("Italia Oggi, «La soglia dei fringe benefit: il superamento fa scattare la tassazione sull'intero importo»","https://www.italiaoggi.it/native-content/la-soglia-dei-fringe-benefit-il-superamento-fa-scattare-la-tassazione-sullintero-importo-l967byg0")
PASTO=("Informazione Fiscale, «Buoni pasto: che cosa cambia con la legge di bilancio 2026»","https://www.informazionefiscale.it/Buoni-pasto-novita-legge-bilancio-2026-cosa-cambia")
COEFF=("Centro Fiscale, «Coefficienti di trasformazione 2027»","https://centrofiscale.com/coefficienti-di-trasformazione-2027-pensioni/")
KLEVEN=("Kleven e Waseem, «Using Notches to Uncover Optimization Frictions and Structural Elasticities», Quarterly Journal of Economics, 2013","https://ideas.repec.org/a/oup/qjecon/v128y2013i2p669-723.html")
WALDFOGEL=("American Economic Association, su «The Deadweight Loss of Christmas» di Waldfogel, 1993","https://www.aeaweb.org/research/did-holiday-gift-giving-just-create-loss")
# le fonti della lezione 7, riviste a dicembre 2026
PROSPETTO=("Legge 5 gennaio 1953, n. 4, sul prospetto di paga, su Normattiva","https://www.normattiva.it/eli/stato/LEGGE/1953/01/05/4/CONSOLIDATED")
PROSPETTO2=("EC News, «La consegna del prospetto di paga»","https://www.ecnews.it/lavoro/speciale-della-settimana/consegna-prospetto-paga/")
CONGUAGLIO=("Quotidianopiù, «Conguaglio fiscale 2026»","https://www.quotidianopiu.it/dettaglio/16860523/conguaglio-fiscale-2026-il-reddito-da-assoggettare")
CONGUAGLIO2=("PMI.it, «Conguaglio di fine anno in busta paga: regole e scadenze»","https://www.pmi.it/economia/lavoro/348063/conguaglio-fine-anno-busta-paga-regole-scadenze.html")
RATE=("INPS, «Addizionali IRPEF regionali e comunali»","https://www.inps.it/it/it/dettaglio-approfondimento.schede-informative.53546.pensioni-addizionali-irpef-regionali-e-comunali.html")
RATE2=("Legge in Chiaro, «Addizionali IRPEF in busta paga»","https://leggeinchiaro.it/addizionali-irpef-regionali-comunali-busta-paga/")
CINQUEANNI=("Ipsoa, «Crediti di lavoro: la prescrizione decorre dalla fine del rapporto», sulla sentenza 26246/2022 della Cassazione","https://www.ipsoa.it/documents/quotidiano/2023/01/09/crediti-lavoro-prescrizione-decorre-cessazione-rapporto-lavoro")
CINQUEANNI2=("Fisco e Tasse, «Prescrizione dei crediti dei dipendenti»","https://www.fiscoetasse.com/rassegna-stampa/32907-prescrizione-crediti-dei-dipendenti-scatta-dalla-fine-del-rapporto-di-lavoro.html")
LEGGERE=("Il Post, «Come si legge una busta paga», 13 giugno 2025","https://www.ilpost.it/2025/06/13/come-si-legge-busta-paga/")
LEGGERE2=("Money.it, «Come leggere la busta paga»","https://www.money.it/Come-leggere-la-busta-paga")
VENTISEI=("Money.it, «Perché in busta paga ci sono 26 giorni lavorativi»","https://www.money.it/busta-paga-sai-perche-ci-sono-solo-26-giorni-lavorativi")
VENTISEI2=("Leggi Oggi, «Busta paga: permessi e assenze»","https://www.leggioggi.it/busta-paga-permessi-assenze/")
JONES=("Jones, «Inertia and Overwithholding», American Economic Journal: Economic Policy, 2012","https://econpapers.repec.org/RePEc:aea:aejpol:v:4:y:2012:i:1:p:158-85")

# ------------------------------------------------------------------ 1. dal costo dell'azienda al netto
RAL=30000; CI=.0919*RAL; IMP=RAL-CI; DLAV=1910+1190*(28000-IMP)/13000+65; IRP=.23*IMP-DLAV-1000; ADD=15000*.0123+(IMP-15000)*.0158+IMP*.008; NET=IMP-IRP-ADD; CA=.2381*RAL; TF=RAL/13.5-.005*RAL; K=RAL+CA+TF
ck(CI,2757); ck(IMP,27243); ck(DLAV,2044.29); ck(.23*IMP,6265.89); ck(IRP,3221.6); ck(ADD,595.88); ck(IRP+ADD,3817.48); ck(NET,23425.52); ck(CA,7143); ck(TF,2072.22); ck(K,39215,.5); ck(NET/K,.597,.0005); ck((CI+CA+TF)/K,.305,.0005); ck((IRP+ADD)/K,.097,.0005); ck(1-NET/K,.403,.0005)
ck(RAL/13,2308,.5); ck(CI/13,212,.5); ck(IRP/13,248,.5); ck(ADD/13,46,.5); ck(NET/13,1802,.5); ck(2308-212-248-46,1802); ck(CA/13,549,.5); ck(TF/13,159,.5); ck(212+549+159,920)
ck(1+.2381+1/13.5-.005,1.3072,.0001); ck(40000/1.3072,30600,.5); ck(40000*(1-.3072),27712); ck(round(100*CA/K),18); ck(round(100*TF/K),5); ck(round(100*CI/K),7); ck(round(100*(IRP+ADD)/K),10); ck(round(100*NET/K),60); ck((50000-28500)/50000,.43); ck(1600-147-121,1332); ck(100*RAL/K,77,.6); ck(100*(1/13.5-.005),6.91,.005); ck(1600*.0919,147,.5)
L('Ba1',3,1,
 stima("Marco ha un contratto da 30.000 € lordi l'anno. **Lordo** vuol dire prima di togliere contributi e tasse. All'azienda però costa di più: almeno 39.215 € l'anno.","Su 100 € spesi dall'azienda, quanti arrivano sul conto di Marco?",0,100,5,60,5,"€",
  "Circa 60. Degli altri 40, circa 30 servono per la sua pensione e per dei soldi che avrà quando lascia il lavoro. Circa 10 sono tasse.",esito="Ne arrivano"),
 guarda(fig('barre',max=100,r=[["Costo: spende l'azienda",[[77,'n','lordo'],[18,'a','18'],[5,'l','5']],"100 €"],["Lordo: nel contratto",[[60,'n','netto'],[7,'g','7'],[10,'c','10']],"77 €"],["Netto: arriva a Marco",[[60,'m','60']],"60 €"]],leg=[['a',"contributi dell'azienda"],['l','TFR'],['g','contributi di Marco'],['c','imposte']]),None,None),
 fai('documento',"","","Le tre righe insieme fanno 920 € al mese.",
  indizi=dict(titolo="Busta paga di Marco, in media",righe=[
   ["Stipendio lordo","2.308 €",0,""],
   ["Contributi INPS, 9,19%","−212 €",1,""],
   ["IRPEF","−248 €",0,""],
   ["Imposte di Regione e Comune","−46 €",0,""],
   ["Netto in busta","1.802 €",0,""],
   ["Contributi pagati dall'azienda","549 €",1,""],
   ["TFR maturato","159 €",1,""]])),
 domanda("Un'azienda può spendere 40.000 € l'anno per una persona. Ci devono stare il lordo, i contributi dell'azienda (23,81% del lordo) e il TFR (circa 6,91% del lordo). Che lordo può scrivere nel contratto?",
  [("Circa 30.600 €",1),("40.000 €","Quella è la spesa."),("Circa 27.700 €","Hai tolto la percentuale dalla spesa.")],
  "Quanto costa all'azienda 1 € di lordo? Aggiungi contributi e TFR.","Ogni euro di lordo costa all'azienda circa 1,31 €."),
 nome("Cuneo fiscale","-",
  [("quello che non arriva subito",r"\B{39.215}-\C{23.426}=15.789"),("diviso per la spesa",r"15.789\div\B{39.215}\approx\A{40{,}3\%}"),("con le lettere",r"\A{k}=\dfrac{\B{K}-\C{N}}{\B{K}}")],
  [("k","il cuneo: la parte che non ti arriva subito"),("K","quanto spende l'azienda in un anno: 39.215 €"),("N","il netto di un anno: 23.426 €")],conto="Ne arrivano",
  esame=[("cuneo fiscale","tax wedge"),("costo del lavoro: quanto spende l'azienda","labour cost"),("stipendio lordo","gross pay"),("stipendio netto","net pay, o take-home pay")],
  regole=dict(anno=2026,x=["Il netto cambia con la città, la famiglia e il contratto. Marco abita a Milano, non ha familiari a carico e lavora tutto l'anno per un'azienda piccola.","Chi lavora versa per la pensione il 9,19% del lordo, l'azienda il 23,81%.","L'azienda paga anche contributi più piccoli: malattia, disoccupazione, infortuni. Cambiano con il settore, e qui non ci sono.","Le imposte di Regione e Comune si trattengono quasi tutte l'anno dopo. La tredicesima netta è più bassa degli altri mesi, perché gli sconti per chi lavora sono già divisi sugli altri dodici. Per questo i 1.802 € sono una media."],fonti=[CONTRIBUTI,DETRAZIONI,L207,REGIONI,MILANO])),
 piana=d3("Il lordo di un mese è 1.600 €. I contributi di chi lavora sono 147 €, le imposte 121 €. Quanto arriva sul conto?",
  [("1.332 €",1),("1.453 €","Mancano le imposte."),("1.600 €","È il lordo.")],"Dal lordo si tolgono i contributi e poi le imposte."),
 tosta=d3("Marco ha un lordo di 30.000 €, e all'azienda costa 39.215 €. Una legge taglia di 1.000 € i contributi che l'azienda paga per lui. Non cambia altro. Il netto di Marco sale?",
  [("No, finché il contratto resta com'è",1),("Sì, di 1.000 € l'anno","Li risparmia l'azienda."),("Sì, di circa 600 € l'anno","È il 60% di 1.000.")],
  "Il risparmio è dell'azienda. Marco lo vede solo se gli alzano il lordo.","Chi pagava i contributi che sono stati tagliati?"),
 fondo=[perche("Dalla spesa al netto, in quattro righe",["regole italiane del 2026, a Milano","un solo lavoro, tutto l'anno, 30.000 € lordi","tra i contributi dell'azienda, solo quelli per la pensione"],
   [(r"K=1{,}3072\,L","l'azienda paga il lordo L, più 0,2381 per i contributi e 0,0691 per il TFR. Lo 0,0691 è 1 diviso 13,5, meno 0,005"),(r"I=L\,(1-0{,}0919)","dal lordo si tolgono i contributi di Marco. Quello che resta si chiama **imponibile**: è la cifra su cui si calcolano le imposte"),
    (r"T=0{,}23\,I-D","l'IRPEF è il 23% dell'imponibile, meno le detrazioni D"),(r"N=I-T-A","tolte anche le addizionali A, cioè le imposte di Regione e Comune, resta il netto")],
   "Mancano due conti: le detrazioni e le addizionali di Marco. Il suo imponibile è 27.243 €. Per esempio, la detrazione di chi lavora parte da 1.910 €. Se hai un reddito tra 15.000 e 28.000 €, si aggiunge una parte di 1.190 €: più ti avvicini ai 28.000, più cala. Ne resta quanto ti manca ai 28.000, diviso tutta la distanza tra le due soglie.\n#a Marco mancano|28.000 − 27.243|757 €\n#la distanza tra le due soglie|28.000 − 15.000|13.000 €\n#la parte che resta|1.190 × 757 ÷ 13.000|69,29 €\nPoi ci sono due sconti fissi. Se hai un reddito tra 25.000 e 35.000 € sono 65 €. Se hai un reddito tra 20.000 e 32.000 € sono 1.000 €.\n#+tutte le detrazioni|1.910 + 69,29 + 65 + 1.000|3.044,29 €\nLe addizionali cambiano da città a città. Per esempio, la Lombardia chiede l'1,23% fino a 15.000 € e l'1,58% da lì a 28.000 €, e Milano lo 0,8%.\n#Regione, sui primi 15.000 €|15.000 × 1,23%|184,50 €\n#Regione, sul resto|(27.243 − 15.000) × 1,58%|193,44 €\n#Comune di Milano|27.243 × 0,8%|217,94 €\n#+in tutto|somma|595,88 €","Senza contributi, imposte e TFR il netto sarebbe uguale alla spesa, e il cuneo zero."),
  quandono("Chi paga davvero i contributi?","Sulla busta i contributi sono divisi tra azienda e lavoratore. Ma chi fa il versamento conta poco. Il peso vero dipende da chi può rinunciare all'accordo.",
   [("Lavoratori difficili da trovare","l'azienda non può abbassare la paga: il peso resta più a lei"),("Lavoratori facili da sostituire","l'azienda offre stipendi più bassi: il peso passa a chi lavora"),("Il cuneo dell'Italia secondo l'OCSE, che riunisce quasi quaranta Paesi: 45,8% nel 2025, contro il 35,1% in media","non è il numero di Marco: vale per chi ha lo stipendio medio, e conta voci diverse")],
   "Gli economisti la chiamano **incidenza**: chi versa una tassa e chi la sopporta possono essere persone diverse. Se i contributi salgono, di solito l'azienda non taglia le paghe. Dà aumenti più piccoli per qualche anno, e sulla busta non si vede."),
  spiega(("Che cos'è il cuneo fiscale?",["la distanza tra la spesa dell'azienda e il netto","dentro ci sono contributi, imposte e, nel nostro conto, il TFR"]),
   ("Perché non è tutto perso?",["i contributi danno diritto alla pensione","il TFR è stipendio che arriva dopo","le imposte pagano servizi per tutti"]),
   ("Quando un taglio dei contributi non arriva al lavoratore?",["quando il contratto resta com'è","dipende da chi ha più forza nella trattativa"]),
   ("L'azienda spende 50.000 €, il netto è 28.500 €. Quanto vale il cuneo?",r"\dfrac{50.000-28.500}{50.000}=0{,}43","Il 43%","Ecco come si fa.\n#non arrivano subito|50.000 − 28.500|21.500 €\n#sulla spesa|21.500 ÷ 50.000|43%\nSu 100 € spesi, 43 non arrivano subito. Una parte torna più avanti."))],
 adesso="Non è tutto perso: una parte torna a me, più avanti.",scena=[['cento','spende l\'azienda'],['freccia'],['cedolino','quanti a te?',1]],fonti=[OCSE],
 vero="Prendi la tua ultima busta paga, o quella di chi vuoi. Cerca tre righe: il lordo, i contributi INPS e il TFR. Poi guarda quanto è arrivato davvero sul conto.")

# ------------------------------------------------------------------ 2. gli scaglioni
imp=lambda x:.23*min(x,28000)+.33*max(0,min(x,50000)-28000)+.43*max(0,x-50000)
ck(imp(27000),6210); ck(29000*.33-6210-2000,1360); ck(2000*.67,1340); ck(imp(29000),6770); ck(2000-560,1440); ck(imp(28001),6440.33); ck(6770/29000,.2334,.0001); ck(imp(35000),8750); ck(8750/35000,.25); ck(29000*.33-6210,3360)
ck(1910+1190*1000/13000+65,2066.54); ck(1910*21000/22000+65,1888.18); ck(1440-(2066.54-1888.18),1261.64); ck(imp(53000)-imp(48000),1950); ck(5000-1950,3050); ck(5000*.57,2850); ck(2000*.33,660); ck(.19*(2000-129.11),355.47); ck(2000*.19,380); ck(imp(31000),7430); ck(7430/31000,.24,.0005); ck(imp(40000)/40000,.26); ck(1910/22000,.0868,.0001); ck(.33+.125+.0868,.5418); ck(330/1000,.33); ck(23000*.008,184)
L('Ba1',3,2,
 scommetti("Marco paga le tasse su 27.000 € l'anno. In Italia fino a 28.000 € si paga il 23%, da lì in su il 33%. Gli offrono 2.000 € in più, già tolti i contributi, e lui rifiuta: «Supero i 28.000 e ci rimetto».","Di quei 2.000 €, quanti gliene resterebbero?",
  ["Niente: ci rimette, paga il 33% su tutto","1.440 €","1.340 €"],1,"1.440 €, contando solo queste percentuali. Il 33% si paga solo sulla parte che supera i 28.000 €. Su tutto il resto non cambia niente.",esito="Gliene restano"),
 guarda(fig('barre',max=100,r=[["I 27.000 € di prima",[[23,'c','23%'],[77,'m','a Marco']],"come prima"],["I primi 1.000 € in più",[[23,'c','23%'],[77,'m','a Marco']],"restano 770 €"],["Gli altri 1.000 €",[[33,'c','33%'],[67,'m','a Marco']],"restano 670 €"]],leg=[['c','va in imposta'],['m','resta a Marco']]),None,None),
 fai('leva',"","","-",
  leva=dict(nome="Reddito tassato",min=15000,max=60000,step=1000,da=20000,u='e0',calc=dict(t="0.23*min(x,28000)+0.33*max(0,min(x,50000)-28000)+0.43*max(0,x-50000)",md="t/x",mg="se(x<28000,0.23,se(x<50000,0.33,0.43))"),
   val=[["Imposta","t","e0"],["In media","md","%1"],["Sul prossimo euro","mg","%0"]],ok="md>=0.25",a=35000,fig=fig('bicchieri',versi="x",b=[[28000,"23%","{q|e0}"],[22000,"33%","{q|e0}"],[30000,"43%","{q|e0}"]]))),
 domanda("Il reddito di Nora è 48.000 €. Le offrono 5.000 € in più. Fino a 50.000 € si paga il 33%, da lì in su il 43%. Contando solo queste percentuali, quanto le resta dell'aumento?",
  [("3.050 €",1),("2.850 €","Hai usato il 43% su tutto l'aumento."),("Niente: ci rimette","Il 43% non tocca i soldi di prima.")],
  "Dividi l'aumento in due pezzi: quello fino a 50.000 € e quello sopra.","Il primo pezzo paga il 33%, solo il secondo il 43%."),
 nome("Aliquota marginale","-",
  [("la marginale, sopra i 28.000 €",r"330\div1.000=\A{33\%}"),("la media, a 29.000 €",r"6.770\div29.000\approx\B{23{,}3\%}"),("la marginale, con le lettere",r"\A{M}=\Delta T\div\Delta R"),("la media, con le lettere",r"\B{m}=T\div R")],
  [("M","l'aliquota marginale"),("m","l'aliquota media"),("T","tutta l'imposta di un anno"),("R","tutto il reddito su cui si calcola"),(r"\Delta","quanto cambia: ΔT è l'imposta in più, ΔR è il reddito in più")],conto="Gliene restano",
  esame=[("aliquota marginale","marginal tax rate"),("aliquota media","average tax rate"),("scaglione","tax bracket"),("imposta progressiva: chi guadagna di più paga una parte più grande","progressive tax")],
  regole=dict(anno=2026,x=["Gli scaglioni sono tre: 23% fino a 28.000 €, 33% da lì a 50.000 €, 43% sopra.","Alcuni aumenti nel 2026 pagano solo il 5%: quelli decisi dai rinnovi dei contratti nazionali firmati dal 2024 al 2026. Vale nelle aziende private, per chi nel 2025 non ha superato 33.000 € di reddito da lavoro.","Per il 2027 la Camera ha votato di portare la soglia dei 50.000 € a 55.000. Il 24 dicembre 2026 manca ancora il voto del Senato."],fonti=[IRPEF26,RINNOVI,MANOVRA])),
 piana=d3("Fino a 28.000 € si paga il 23%, sopra il 33%. Il tuo reddito è 28.300 €. Su quanti euro paghi il 33%?",
  [("300 €",1),("Tutti e 28.300 €","I primi 28.000 € restano al 23%."),("Nessuno","Hai superato la soglia.")],"Il 33% si paga solo sulla parte sopra la soglia."),
 tosta=d3("Il tuo reddito è 35.000 €: la parte sopra i 28.000 paga il 33%. Hai 2.000 € da spendere. Se li versi a un fondo pensione, che li investe e te li ridà quando vai in pensione, si tolgono dal reddito prima di calcolare l'imposta. Se li spendi dal dentista, l'imposta scende del 19% della parte sopra i 129,11 €. Contando solo queste percentuali, quanto risparmi di imposta nel primo caso e nel secondo?",
  [("660 € e 355 €",1),("380 € e 380 €","È il 19% di 2.000 €."),("660 € e 660 €","Il 33% vale solo per il fondo.")],
  "Il primo si chiama **deduzione** e vale quanto la tua aliquota più alta. Il secondo si chiama **detrazione**, e per le spese mediche è il 19% per tutti.","Chi abbassa il reddito, e chi abbassa direttamente l'imposta?"),
 fondo=[perche("Perché la media resta sotto l'ultima aliquota?",["le aliquote salgono da uno scaglione all'altro","le detrazioni non si contano"],
   [(r"T=t_1q_1+t_2q_2+\dots","l'imposta T è la somma dei pezzi: quanti euro ci sono in ogni scaglione (q), per la sua aliquota (t)"),(r"m=t_1\dfrac{q_1}{R}+t_2\dfrac{q_2}{R}+\dots","dividi T per il reddito R, e trovi la media m: ogni aliquota conta quanto la parte di reddito che la paga"),
    (r"\dfrac{q_1}{R}+\dfrac{q_2}{R}+\dots=1","le parti sommate fanno uno, cioè il 100%, perché insieme sono tutto il reddito"),(r"m\le t_{\text{ultima}}","quindi m è una media pesata delle aliquote, cioè una media in cui chi ha più euro conta di più. Una media non può superare il numero più grande che contiene")],
   "Prova con un reddito di 40.000 €.\n#la parte che paga il 23%|28.000 ÷ 40.000|70%\n#gli euro sopra la soglia|40.000 − 28.000|12.000 €\n#la parte che paga il 33%|12.000 ÷ 40.000|30%\n#la media pesata|23% × 70% + 33% × 30%|26%\n#la prova: l'imposta|28.000 × 23% + 12.000 × 33%|10.400 €\n#divisa per il reddito|10.400 ÷ 40.000|26%","Se il reddito sta tutto nel primo scaglione, media e marginale sono uguali: 23%."),
  quandono("Quando un aumento può far perdere soldi","Con gli scaglioni non succede mai. Può succedere con uno sconto o un aiuto che sparisce tutto insieme.",
   [("Gli scaglioni dell'IRPEF","di ogni euro in più te ne resta sempre una parte: al massimo se ne vanno 43 centesimi\n#ne restano almeno|1 − 0,43|0,57 €"),
    ("Lo sconto di Marco con 27.000 €: sono 1.910 €, più una parte di 1.190 € che sparisce tra 15.000 e 28.000 € di reddito, più altri 65 €. Lo sconto da 1.000 € della lezione prima non cambia fino a 32.000 €, quindi qui non lo contiamo","la parte da 1.190 € è quasi finita\n#quanto ne resta|1.190 × (28.000 − 27.000) ÷ (28.000 − 15.000)|91,54 €\n#lo sconto|1.910 + 91,54 + 65|2.066,54 €"),
    ("Lo sconto di Marco con 29.000 €: adesso sono i 1.910 € che spariscono piano, tra 28.000 e 50.000 € di reddito. Restano gli altri 65 €","cala, ma l'aumento conviene lo stesso\n#quanto ne resta|1.910 × (50.000 − 29.000) ÷ (50.000 − 28.000)|1.823,18 €\n#lo sconto|1.823,18 + 65|1.888,18 €"),
    ("Due sconti che calano insieme: 1.000 € che spariscono tra 32.000 e 40.000 € di reddito, e 1.910 € che spariscono tra 28.000 e 50.000 €","ne resta meno, ma ne resta. Per ogni euro in più:\n#persi con il primo sconto|1.000 ÷ (40.000 − 32.000)|0,125 €\n#persi con il secondo|1.910 ÷ (50.000 − 28.000)|0,087 €\n#con l'aliquota del 33%|0,33 + 0,125 + 0,087|0,542 €"),
    ("Un aiuto da 500 € l'anno solo per chi sta sotto i 20.000 €, e tu passi da 19.900 a 20.100 € (esempio inventato)","qui ci perdi\n#guadagni in più, lordi|20.100 − 19.900|200 €\n#senza l'aiuto|200 − 500|−300 €")],
   "Con due sconti che calano, di ogni euro in più ne sparisce più di metà. È l'aliquota marginale vera: quella dello scaglione, più gli sconti che perdi. Resta quasi sempre qualcosa. Ma ci sono piccoli scalini, dove uno sconto sparisce tutto insieme. Per esempio, appena sopra i 35.000 € di reddito perdi i 65 €. Un altro scalino è a Milano: se hai un reddito fino a 23.000 € non paghi l'imposta del Comune. Se hai un reddito appena più alto, paghi lo 0,8% su tutto.\n#l'imposta che compare|23.000 × 0,8%|184 €\nPer superare lo scalino basta un aumento di qualche centinaio di euro."),
  spiega(("Che differenza c'è tra aliquota media e marginale?",["la media è tutta l'imposta divisa per tutto il reddito","la marginale riguarda solo l'ultimo euro"]),
   ("Perché superare uno scaglione non fa perdere soldi?",["l'aliquota alta si paga solo sulla parte sopra la soglia","il resto paga come prima"]),
   ("Quando invece un aumento può fare danni?",["quando fa sparire un aiuto tutto insieme","un esempio con i numeri"]),
   ("Reddito 31.000 €. Quanta imposta, prima delle detrazioni?",r"28.000\times23\%+3.000\times33\%","7.430 €","Ecco come si fa.\n#la parte sopra la soglia|31.000 − 28.000|3.000 €\n#i primi 28.000 €|28.000 × 23%|6.440 €\n#gli altri|3.000 × 33%|990 €\n#in tutto|6.440 + 990|7.430 €\n#in media|7.430 ÷ 31.000|24%\nSull'ultimo euro paghi il 33%, in media il 24%."))],
 adesso="L'aliquota alta si paga solo sulla parte sopra la soglia.",scena=[['bicchieri','23, 33 e 43%'],['cedolino','+2.000 €',1]],serve="Ba1.3.1",
 fonti=[DETRAZIONI,L207,MILANO23,MEDICHE,DEDUZIONE],
 vero="Cerca sulla busta paga la riga «imponibile fiscale». Moltiplicala per le tue mensilità: trovi quasi il reddito di un anno. Sta sotto o sopra i 28.000 €?")

# ------------------------------------------------------------------ 3. il TFR
ck(30000/13.5-150,2072.22); ck(1.09,1.015+.075); ck(1.5/.25,6); ck(1.5+.75*11.3,9.975,.001); ck(1.5+.75*11.29943503,9.974576,1e-5); ck(1.075/1.08,.9954,.0001); ck(1.245/.3775,3.298,.001); ck(.83*(1.5+.75*3.3),3.3,.01); ck(21600/13.5-108,1492); ck(1.5+.75*3,3.75); ck(1.5+.75*12,10.5); ck(1.5+.75*1,2.25); ck(1000*1.045,1045); ck(10000*(1.015+.0375),10525); ck(2072*5,10360)
L('Ba1',3,3,
 scommetti("Ogni anno l'azienda mette da parte un pezzo dello stipendio di Marco, e glielo dà quando lui lascia il lavoro. Si chiama **TFR**, cioè trattamento di fine rapporto. Marco ha un lordo di 30.000 € l'anno.","Mentre Marco lavora, di chi sono quei soldi?",
  ["Dell'azienda, che glieli regalerà","Di Marco, li ha già guadagnati","Dello Stato, che li custodisce"],1,"Sono stipendio, pagato più tardi. Con 30.000 € lordi l'anno sono 2.072 € ogni anno. E mentre aspettano, crescono.",esito="Sono"),
 guarda(fig('barre',max=10.5,r=[["Primo caso: i prezzi",[[2,'c']],"+2%"],["Primo caso: il TFR",[[1.5,'a','1,5'],[1.5,'m','1,5']],"+3%"],["Secondo caso: i prezzi",[[10,'c']],"+10%"],["Secondo caso: il TFR",[[1.5,'a','1,5'],[7.5,'m','7,5']],"+9%"]],leg=[['c','prezzi'],['a','parte fissa'],['m','tre quarti dei prezzi']]),None,None),
 fai('stima',"","","-",
  stime=[dict(q="Nora ha un lordo di 21.600 € l'anno. Quanto TFR matura, cioè diventa suo, in un anno?",min=0,max=4000,step=50,giusto=1492,vicino=200,unita="€",dopo="È quasi uno stipendio di un mese, messo da parte ogni anno.\n#il lordo diviso 13,5|21.600 ÷ 13,5|1.600 €\n#lo 0,5% del lordo|21.600 × 0,5%|108 €\n#il TFR di un anno|1.600 − 108|1.492 €"),
   dict(q="I prezzi salgono del 3%. Di quanto cresce il TFR già messo da parte?",min=0,max=8,step=.25,giusto=3.75,vicino=.5,unita="%",dopo="È più del 3% dei prezzi: il TFR va più veloce.\n#tre quarti del 3%|0,75 × 3%|2,25%\n#più la parte fissa|2,25% + 1,5%|3,75%"),
   dict(q="I prezzi salgono del 12%. E adesso di quanto cresce?",min=0,max=16,step=.5,giusto=10.5,vicino=1,unita="%",dopo="È cresciuto tanto, ma i prezzi di più: resta indietro.\n#tre quarti del 12%|0,75 × 12%|9%\n#più la parte fissa|9% + 1,5%|10,5%")]),
 domanda("In un anno i prezzi salgono dell'8%. Marco dice: «Il mio TFR ha fatto +7,5%, ci ho guadagnato». Che cosa gli rispondi?",
  [("Adesso ci compri un po' meno di prima",1),("Hai ragione: adesso sono più euro","I prezzi sono saliti di più."),("Hai ragione: i conti rendono meno","Il confronto è con i prezzi.")],
  "Prendi 100 € di TFR e una spesa da 100 €. Quanto valgono dopo un anno?","Gli euro sono di più, ma la stessa spesa costa ancora di più."),
 nome("Rivalutazione","-",
  [("con i prezzi al 2%",r"\B{1{,}5\%}+0{,}75\times\C{2\%}=\A{3\%}"),("con le lettere",r"\A{g}=\B{1{,}5\%}+0{,}75\times\C{\pi}")],
  [("g","di quanto cresce il TFR in un anno"),(r"1{,}5\%","la parte fissa, che c'è sempre"),(r"\pi","di quanto salgono i prezzi. È la lettera greca pi, e qui non vuol dire 3,14"),(r"0{,}75","tre quarti")],"Il TFR è di Marco dal giorno in cui lavora, anche se lo prende dopo.",
  esame=[("trattamento di fine rapporto (TFR)","severance pay"),("rivalutazione: qui legata ai prezzi","indexation"),("inflazione: quanto salgono i prezzi","inflation"),("tasso reale: circa la crescita meno i prezzi","real rate")],
  regole=dict(anno=2026,x=["Sulla crescita del TFR si paga ogni anno un'imposta del 17%. Quando lo prendi, sul resto paghi un'imposta calcolata a parte: di solito almeno il 23%.","Una parte la puoi chiedere anche prima di andare via: fino al 70%, dopo otto anni nella stessa azienda, per esempio per comprare la prima casa o per cure importanti.","Nelle aziende grandi, nel 2026 di solito da 60 dipendenti in su, il TFR lo tiene l'INPS. Per chi lavora le regole sono le stesse.","Dal 1° luglio 2026 chi comincia il suo primo lavoro in un'azienda privata entra in un fondo pensione, che investe i soldi fino alla pensione. Ci vanno il suo TFR e, se il contratto li prevede, i contributi suoi e dell'azienda. Ha 60 giorni per dire di no."],fonti=[L297,IMPOSTA17,TESORERIA,AUTOMATICA,TASSATFR])),
 piana=d3("Il TFR cresce ogni anno dell'1,5%, più tre quarti dell'aumento dei prezzi. I prezzi salgono dell'1%. Di quanto cresce il TFR?",[("Del 2,25%",1),("Dello 0,75%","Manca la parte fissa."),("Del 2,5%","Hai aggiunto tutto l'aumento dei prezzi.")],"Tre quarti dell'1%, più la parte fissa."),
 tosta=d3("Il TFR cresce dell'1,5%, più tre quarti dell'aumento dei prezzi. Su quella crescita si paga un'imposta del 17%. Fino a quale aumento dei prezzi il TFR riesce ancora a stare al passo?",
  [("Circa il 3,3%",1),("Il 6%","Così non conti l'imposta."),("Circa l'1,2%","Così conti solo la parte fissa.")],
  "Dopo l'imposta il confine scende dal 6% a circa il 3,3%.","Di ogni euro di crescita, tolto il 17%, te ne restano 83 centesimi."),
 fondo=[perche("Dov'è il punto in cui smette di vincere?",["il TFR resta in azienda, o all'INPS","non si conta l'imposta del 17%"],
   [(r"g=0{,}015+0{,}75\,\pi","è la regola scritta nella legge: 0,015 è l'1,5%"),(r"0{,}015+0{,}75\,\pi=\pi","cerchi l'aumento dei prezzi per cui TFR e prezzi crescono uguale"),(r"0{,}015=0{,}25\,\pi","togli 0,75 π da tutte e due le parti: la parte fissa deve coprire il quarto che manca"),(r"\pi=0{,}06","dividi per 0,25")],
   "Prova con i prezzi al 5%, poi al 7%: un po' sotto il confine, e un po' sopra.\n#prezzi al 5%, il TFR fa|1,5% + 0,75 × 5%|5,25%\n#il TFR è avanti di|5,25% − 5%|0,25%\n#prezzi al 7%, il TFR fa|1,5% + 0,75 × 7%|6,75%\n#il TFR è indietro di|7% − 6,75%|0,25%\nSotto il 6% vince il TFR, sopra vincono i prezzi.","Con i prezzi fermi il TFR cresce lo stesso, dell'1,5%."),
  quandono("In azienda non è l'unica strada","Il TFR può andare anche in un fondo pensione. Lì non segue una regola fissa: segue i mercati, cioè sale e scende.",
   [("In azienda, dal 2016 al 2025: circa +2,5% l'anno","cresce tutti gli anni, secondo la regola"),("Nei fondi pensione con più azioni, stessi anni: circa +5% l'anno","cresce di più, ma ci sono stati anni in perdita"),("L'imposta quando lo prendi dall'azienda: di solito dal 23% in su","dipende dal tuo reddito degli ultimi anni"),("L'imposta quando lo prendi dal fondo, alla pensione: di solito dal 15% al 9%","scende con gli anni di iscrizione")],
   "Il passato non dice quanto renderanno domani. E la scelta non è pari: dall'azienda al fondo puoi passare quando vuoi, dal fondo all'azienda no. Se ne riparla nel capitolo sulla pensione."),
  spiega(("Che cos'è il TFR?",["un pezzo di stipendio messo da parte ogni anno","si prende quando finisce il rapporto di lavoro"]),
   ("Perché batte i prezzi quando salgono poco?",["ha una parte fissa dell'1,5%","i prezzi li segue per tre quarti"]),
   ("Quando perde?",["quando i prezzi salgono più del 6%","dopo l'imposta, già sopra il 3,3%"]),
   ("Hai 10.000 € di TFR e i prezzi salgono del 5%. Quanto diventa, prima dell'imposta?",r"10.000\times(1+0{,}015+0{,}75\times0{,}05)","10.525 €","Ecco come si fa.\n#di quanto cresce|1,5% + 0,75 × 5%|5,25%\n#in euro|10.000 × 5,25%|525 €\n#in tutto|10.000 + 525|10.525 €\n#per stare al passo con i prezzi|10.000 × 5%|500 €\nHai 25 € in più di quelli che servivano.\n#la differenza|525 − 500|25 €"))],
 adesso="Il TFR è stipendio mio, pagato più tardi.",scena=[['barattoloTfr','ogni mese un po\''],['calendario','quando vai via',1]],serve="Ba1.1.4",
 fonti=[FOI22,COVIP],
 vero="Sulla busta paga cerca «TFR maturato» o «fondo TFR». È il pezzo di stipendio che non ti è ancora arrivato.")

# ------------------------------------------------------------------ 4. due offerte
ck(1750*13,22750); ck(1200*14-1250*13,550); ck(220/5*2,88); ck(1650*14,23100); ck(23100/13,1776.92); ck(1300*14/13,1400); ck(1400*13,1300*14); ck(1500*14-1600*13,200); ck(1700*13+1200-1900*12,500); ck(1900*12-1700*13,700); ck(80*225/60,300); ck((21400-20500)/300,3); ck(900/150,6); ck(1550*13+.75*1600,21350); ck(1.5*20000,30000); ck(14/13-1,.0769,.0001); ck(5*220,1100); ck(90*6,540); ck(19500+700+1100+540,21840)
L('Ba1',3,4,
 stima("Due offerte di lavoro. A dà 1.750 € netti al mese, per 13 mensilità: cioè 13 stipendi in un anno. B dà 1.650 € netti al mese, per 14 mensilità.","Quanto dovrebbe dare A, al mese, per pareggiare B?",1650,1900,1,1777,8,"€","1.777 €. In un anno intero B paga 23.100 €. A si ferma a 22.750 €, anche se al mese dà di più.",esito="Servirebbero"),
 guarda(barre([["Offerta A: 1.750 € × 13",[[21000,'a','12 mesi'],[1750,'g','+1']],"22.750 €"],["Offerta B: 1.650 € × 14",[[19800,'a','12 mesi'],[3300,'g','+2']],"23.100 €"]],leg=[['a','i dodici mesi'],['g','le mensilità in più']]),None,None),
 fai('trattativa',"","","-",
  tratta=dict(chi="Ilaria, personale",metro=dict(nome="Offerta, in un anno",da=19500,u="e0"),ok="m>=21000",no="Si è chiusa sotto i 21.000 €. Che cos'altro vale qualcosa in un anno, oltre alla paga del mese?",giri=[
   dict(dice="Allora, 1.500 € netti al mese ti vanno bene?",opz=[["Ne ho un'altra da 20.300 € l'anno. Quanto potete avvicinarvi?",700,"Posso arrivare a 20.200 € l'anno. Sulla paga, di più non riesco."],["Sì, mi sembra tanto.",0,"Perfetto, allora procediamo."],["Vorrei di più.",150,"Capisco. Aggiungo 150 € l'anno."]]),
   dict(dice="Sulla paga siamo al limite, davvero.",opz=[["E fuori dalla paga? I buoni pasto?",1100,"Quelli sì: 5 € per ogni giorno di lavoro. Sono 1.100 € l'anno di pranzi."],["Va bene così.",0,"D'accordo."],["Allora non vengo.",0,"Mi dispiace. Pensaci, però."]]),
   dict(dice="Il posto è a quaranta minuti da casa tua, lo sai?",opz=[["Con due giorni a casa faccio 90 viaggi in meno, da 6 € l'uno tra andata e ritorno. Si può?",540,"Due giorni a settimana, sì. Sono 540 € l'anno di benzina."],["Lo so, pazienza.",0,"Bene."],["Mi rimborsate la benzina?",200,"Un piccolo aiuto, sì: 200 € l'anno."]])])),
 domanda("Prima offerta: 1.900 € netti al mese per 12 mensilità. Seconda: 1.700 € netti per 13, più un premio sicuro di 1.200 € netti ogni dicembre. Quale paga di più in un anno?",
  [("La seconda, di 500 €",1),("La prima, di 700 €","Manca il premio."),("La prima, di 200 € al mese","Il mese non basta.")],
  "Porta tutte e due a un anno intero. Nella seconda, che cosa va sommato?","In un anno la seconda paga 23.300 €, la prima 22.800 €."),
 nome("Retribuzione annua","-",
  [("offerta A",r"\B{1.750}\times\C{13}=\A{22.750}"),("offerta B",r"\B{1.650}\times\C{14}=\A{23.100}"),("con le lettere",r"\A{R}=\B{m}\times\C{n}")],
  [("R","quanto prendi in un anno"),("m","quanto vale una mensilità"),("n","quante mensilità ci sono")],conto="Servirebbero",
  esame=[("retribuzione annua lorda (RAL)","gross annual salary"),("tredicesima e quattordicesima","13th and 14th month pay"),("retribuzione complessiva: paga, premi e tutto il resto","total compensation"),("valore atteso: quanto arriva in media, se il premio è incerto","expected value")],
  regole=dict(anno=2026,x=["La tredicesima spetta a tutti i dipendenti, e di solito arriva a dicembre.","La quattordicesima c'è solo se la prevede il contratto. Di solito arriva tra giugno e luglio.","Sulla tredicesima e sulla quattordicesima gli sconti di imposta per chi lavora di solito non ci sono: il netto è un po' più basso degli altri mesi."],fonti=[TREDICI])),
 piana=d3("Un lavoro dà 1.500 € per 14 mensilità, un altro 1.600 € per 13. Quale paga di più in un anno?",
  [("Il primo, di 200 €",1),("Il secondo, di 1.300 €","Il primo ha una mensilità in più."),("Pagano uguale","I due totali sono diversi.")],"Moltiplica ogni mensilità per quante volte arriva."),
 tosta=d3("A paga 20.500 € netti l'anno ed è a 20 minuti da casa. B ne paga 21.400 ed è a un'ora. Lavori 225 giorni l'anno, andata e ritorno. Quanto ti paga B per ogni ora di viaggio in più?",
  [("Circa 3 €",1),("Circa 900 €","È la differenza di un anno."),("Circa 6 €","Hai contato solo l'andata.")],
  "B paga 900 € in più, ma chiede 300 ore di viaggio in più.","Quante ore di viaggio in più fai, in un anno?"),
 fondo=[perche("Quanto vale una mensilità in più?",["stesso lavoro e stesso orario","le mensilità sono tutte uguali e arrivano ogni anno"],
   [(r"R=m\,n","in un anno prendi la mensilità m, per il numero di mensilità n. Vale per A e per B"),(r"m_A\,n_A=m_B\,n_B","cerchi la mensilità di A che pareggia B"),(r"m_A=m_B\cdot\dfrac{n_B}{n_A}","dividi per le mensilità di A"),(r"\dfrac{m_A}{m_B}-1=\dfrac{n_B}{n_A}-1","dividi per la mensilità di B: vedi quante volte la mensilità di A contiene quella di B. Togli 1, cioè la mensilità di B, e resta solo la parte in più")],
   "Prova con numeri nuovi: B paga 1.300 € per 14 mensilità, A ne ha 13.\n#B in un anno|1.300 × 14|18.200 €\n#la mensilità di A che pareggia|1.300 × 14 ÷ 13|1.400 €\n#la prova: A in un anno|1.400 × 13|18.200 €\n#in più ogni mese, in percentuale|14 ÷ 13 − 1|7,7%\nUna quattordicesima vale quanto una paga del mese più alta del 7,7%.","Se le mensilità sono le stesse, basta confrontare il mese."),
  quandono("Quando un anno solo non basta","Due contratti pagano 20.000 € netti l'anno. Il primo non ha scadenza. Il secondo dura un anno, e viene rinnovato una volta su due. Se non lo rinnovano, il secondo anno non prendi niente.",
   [("Senza scadenza: 20.000 € l'anno, per due anni","sono due stipendi interi\n#in tutto|20.000 × 2|40.000 €"),("Con scadenza: 20.000 € il primo anno, e il secondo solo nel 50% dei casi","una volta su due vuol dire che in media il secondo anno vale la metà\n#il secondo anno, in media|20.000 × 50%|10.000 €\n#in tutto, in media|20.000 + 10.000|30.000 €")],
   "In media vuol dire se la stessa scelta capitasse a tante persone. A te arriveranno due stipendi interi, oppure uno solo. Un lavoro incerto deve pagare di più per valere uguale. Lo stesso ragionamento torna con le obbligazioni, cioè i prestiti alle aziende: chi potrebbe non pagare deve promettere di più."),
  spiega(("Che cos'è la RAL?",["quanto prendi in un anno prima di togliere contributi e imposte","conta tutte le mensilità"]),
   ("Perché si confronta l'anno e non il mese?",["il numero di mensilità cambia da un contratto all'altro","una mensilità in più vale quasi l'8%"]),
   ("Quando l'offerta più alta all'anno non è la migliore?",["quando una parte è un premio incerto","quando il viaggio costa soldi e ore"]),
   ("1.550 € per 13 mensilità, più un premio di 1.600 € che arriva tre anni su quattro. Quanto vale in media un anno?",r"1.550\times13+0{,}75\times1.600","21.350 €","Tre anni su quattro sono 75 anni ogni 100, cioè il 75%.\n#la parte sicura|1.550 × 13|20.150 €\n#il premio, in media|1.600 × 75%|1.200 €\n#in tutto|20.150 + 1.200|21.350 €\nLa parte sicura resta sicura. I 1.200 € sono una media: un anno ne prendi 1.600, un altro niente."))],
 adesso="Prima porto tutto a un anno, poi confronto.",scena=[['offerte','13 o 14?'],['cedolino','quale firmi?',1]],serve="Ba1.3.2",
 vero="Prendi uno stipendio che conosci e portalo a un anno intero: mensilità, premi, buoni pasto. Poi togli quanto costa andare al lavoro.")

# ------------------------------------------------------------------ 5. la lettera di assunzione
ck(20/40,.5); ck(30000*.5,15000); ck(15000/13,1154,.5); ck(365/15,24.3,.05); ck(1900*14,26600); ck(1900*13,24700); ck(26000*30/40,19500); ck(19500/13,1500); ck(26000/13,2000); ck(19500/12,1625); ck(24000*.75,18000); ck(24960/(40*52),12); ck(20800/(30*52),13.33); ck(24960-20800,4160)
ck(30000/13,2308,.5); ck(52*40/12,173.3,.05); ck(2307.69/173.33,13.31); ck(1153.85/86.67,13.31); ck(2307.69/168,13.74); ck(30000/2080,14.42); ck(1000*.0584,58.4); ck(1000*.3503/3,116.77); ck(1650/30*18,990); ck(100*13,1300)
L('Ba1',3,5,
 stima("Hai risposto a un annuncio da 30.000 € lordi l'anno, cioè prima di togliere contributi e tasse. Nella lettera da firmare leggi: «30.000 € a tempo pieno, cioè 40 ore a settimana. Il tuo orario: 20 ore».","Quanti euro lordi prendi in un anno?",0,40000,1000,15000,1000,"€",
  "15.000. I 30.000 € sono la paga di chi lavora 40 ore. Tu ne lavori la metà.",esito="Ne prendi"),
 guarda(fig('foglio',titolo="La tua lettera di assunzione",righe=[["Orario","20 ore a settimana"],["Paga a tempo pieno","30.000 € l'anno"],["Durata","12 mesi"],["Periodo di prova","24 giorni di lavoro"],["Livello","4°"]]),None,None),
 fai('indagine',"","","-",fig=fig('chat',m=[["Ufficio del personale","Ci vediamo lunedì, nella sede in centro! Contratto senza scadenza, 40 ore. 1.900 € lordi al mese per 14 mensilità, 3° livello. E buoni pasto da 8 €."]]),
  indizi=dict(titolo="La lettera di assunzione",righe=[
   ["Primo giorno","lunedì",0,""],
   ["Sede","in centro",0,""],
   ["Durata","12 mesi",1,""],
   ["Orario","40 ore",0,""],
   ["Paga di un mese","1.900 € lordi",0,""],
   ["Mensilità","13",1,""],
   ["Livello","4°",1,""],
   ["Buoni pasto","8 € al giorno",0,""]])),
 domanda("Un annuncio dice 26.000 € lordi l'anno, a tempo pieno: 40 ore. Tu firmi per 30 ore a settimana, con 13 mensilità. Quanto prendi, lordo, ogni mese?",
  [("2.000 €","-"),("1.500 €",1),("1.625 €","-")],"-","-"),
 nome("Contratto di lavoro","-",
  [("la tua paga",r"\A{15.000}=\B{30.000}\times\dfrac{\C{20}}{\D{40}}"),("con le lettere",r"\A{R}=\B{P}\times\dfrac{\C{h}}{\D{H}}")],
  [("R","quanto prendi in un anno, prima di contributi e tasse"),("P","la paga scritta per chi lavora a tempo pieno"),("h","le tue ore a settimana"),("H","le ore del tempo pieno: di solito 40, a volte meno")],conto="Ne prendi",
  esame=[("contratto a tempo indeterminato, cioè senza scadenza, e a termine","permanent and fixed-term contract"),("tempo parziale: la paga segue le ore","part-time, pro rata pay"),("contratto collettivo nazionale di lavoro, CCNL","national collective agreement"),("periodo di prova","probation period")],
  regole=dict(anno=2026,x=["L'azienda deve darti le condizioni per iscritto, su carta o in digitale. Le principali al più tardi sette giorni dopo l'inizio, le altre entro un mese.","Un contratto a termine dura fino a 12 mesi. Fino a 24 serve un motivo scritto. Alcuni contratti nazionali hanno regole diverse.","La prova dura al massimo sei mesi, o meno se lo dice il contratto nazionale. In un contratto a termine è un giorno di lavoro ogni 15 giorni di calendario.","Dal 7 giugno 2026 gli annunci devono dire la paga iniziale, oppure da quanto a quanto, e il contratto nazionale. E chi assume non può chiederti quanto prendevi prima."],fonti=[SCRITTO,ISPETTORATO,TERMINE,PROVA6,PROVA15,ANNUNCI])),
 piana=d3("La paga a tempo pieno è 24.000 € lordi l'anno. Tu firmi per il 75% delle ore. Quanto prendi in un anno?",
  [("24.000 €","-"),("18.000 €",1),("6.000 €","-")],"-"),
 tosta=d3("Lavoro A: 40 ore a settimana, 24.960 € lordi l'anno. Lavoro B: 30 ore, 20.800 €. Un anno ha 52 settimane. Quale paga di più ogni ora?",
  [("B, di 1,33 €",1),("A: dà 4.160 € in più","-"),("Pagano uguale","-")],"-","-"),
 fondo=[perche("Quanto vale un'ora del tuo lavoro?",["ogni mese ha la stessa paga, e ogni settimana le stesse ore","la **RAL**, cioè la paga lorda di un anno, è divisa in \\(n\\) mensilità","contiamo anche le ore di ferie, che sono pagate"],
   [(r"m=\dfrac{R}{n}","la paga di un mese m: la RAL, cioè R, divisa per le mensilità"),(r"q=\dfrac{52\,h}{12}","le ore di un mese q: 52 settimane per le ore di una settimana h, divise in 12 mesi"),(r"w=\dfrac{m}{q}","la paga di un'ora w: dividi i soldi del mese per le ore del mese"),(r"w=\dfrac{12\,R}{52\,n\,h}","metti insieme le tre righe: la paga oraria sale con la RAL e scende con le ore")],
   "Prova con 30.000 € l'anno, 13 mensilità e 40 ore.\n#la paga di un mese|30.000 ÷ 13|2.307,69 €\n#le ore di un mese|52 × 40 ÷ 12|173,33 ore\n#la paga di un'ora|2.307,69 ÷ 173,33|13,31 €\nAdesso con 15.000 € e 20 ore.\n#la paga di un mese|15.000 ÷ 13|1.153,85 €\n#le ore di un mese|52 × 20 ÷ 12|86,67 ore\n#la paga di un'ora|1.153,85 ÷ 86,67|13,31 €",
   "Se le ore e la RAL si dimezzano insieme, la paga di un'ora non cambia.",
   anche="Le ore di un mese scritte nel contratto nazionale si chiamano **divisore orario**. Per esempio, per 40 ore a settimana i metalmeccanici usano 173 e il commercio 168. Con lo stesso mese, il divisore più piccolo dà un'ora più cara: conta quando ti pagano gli straordinari, cioè le ore in più.\n#con 168|2.307,69 ÷ 168|13,74 €\nSe invece dividi tutta la RAL per le ore di un anno, viene di più. Lì dentro c'è anche la tredicesima, che la paga oraria del contratto non conta.\n#le ore di un anno|52 × 40|2.080 ore\n#con la tredicesima|30.000 ÷ 2.080|14,42 €"),
  quandono("Chi versa i contributi, e che cosa succede alla fine","Immagina 1.000 € lordi con tre contratti diversi. I **contributi** sono i soldi versati all'INPS per la pensione e per quando resti senza lavoro. Una parte la versi tu, un'altra l'azienda.",
   [("Dipendente, senza scadenza o a termine","quello senza scadenza finisce se te ne vai tu, o se l'azienda ha un motivo ammesso dalla legge. Di solito chi chiude avvisa prima: i giorni in mezzo sono il **preavviso**. Quello a termine finisce da solo, alla data scritta. Per esempio, su 1.000 € la tua parte è il 9,19%\n#trattenuti a te|1.000 × 9,19%|91,90 €"),
    ("Apprendistato: lavori e intanto impari","alla fine della formazione tu o l'azienda potete fermarvi, avvisando prima. Se nessuno dice niente, il lavoro continua senza scadenza. Per esempio, su 1.000 € la tua parte è il 5,84%\n#trattenuti a te|1.000 × 5,84%|58,40 €"),
    ("Collaborazione: non sei un dipendente","finisce alla data scritta, e di solito non ci sono ferie pagate, TFR e tredicesima. Per esempio, su 1.000 € i contributi sono il 35,03%: un terzo lo versi tu, due terzi chi ti paga\n#in tutto|1.000 × 35,03%|350,30 €\n#trattenuti a te|350,30 ÷ 3|116,77 €")],
   "Il giorno dopo la fine di un lavoro da dipendente puoi chiedere all'INPS la **NASpI**, l'indennità di disoccupazione. Servono almeno 13 settimane di contributi negli ultimi quattro anni. Se hai i requisiti, fai la domanda entro 68 giorni. Di solito non spetta a chi se ne va di sua scelta. E se nell'anno prima hai lasciato tu un lavoro senza scadenza, le 13 settimane si contano da lì."),
  spiega(("Che cos'è il contratto nazionale, o CCNL?",["un accordo tra sindacati e imprese di un settore: paghe minime, livelli, orari","dentro ci sono gli **scatti**: piccoli aumenti che arrivano con gli anni di lavoro","riempie i buchi della tua lettera. Nessun contratto può prevedere tutto: gli economisti lo chiamano **contratto incompleto**. Nel 2016 Oliver Hart ha avuto il Nobel per averlo studiato","i contratti nazionali registrati, a fine 2025, erano 1.052: per questo lo stesso lavoro può avere minimi diversi"]),
   ("Perché conviene confrontare il minimo con la busta paga?",["Andrea Garnero ha studiato l'Italia dal 2008 al 2015: circa un lavoratore su dieci prendeva meno del minimo del suo settore","in media, un quinto in meno. Succedeva di più al Sud, nelle imprese piccole, alle donne e nei contratti a termine"]),
   ("Quando andarsene costa dei soldi?",["senza scadenza: se non dai il preavviso, cioè i giorni che lavori ancora dopo averlo detto","a termine: se te ne vai prima della data. L'azienda può chiederti i danni","mai, se c'è una giusta causa: per esempio, se la paga non arriva"]),
   ("Prendi 1.650 € lordi al mese. Il preavviso è di 30 giorni, ma tu te ne vai dopo 12. Quanto ti trattengono, più o meno?",r"\dfrac{1.650}{30}\times(30-12)","990 €","Conta i giorni che mancano, e quanto vale un giorno.\n#mancano|30 − 12|18 giorni\n#un giorno vale|1.650 ÷ 30|55 €\n#ti trattengono|55 × 18|990 €\nLa cifra vera può contare anche un pezzo di tredicesima. Se l'azienda è d'accordo a lasciarti andare prima, non ti trattiene niente."))],
 adesso="Prima le ore e la paga, insieme. Poi durata, prova e livello.",scena=[['contratto','lunedì firmi'],['lente','che cosa leggi?',1],['timbro']],serve="Ba1.3.4",fonti=[DIVISORE,CNEL,GARNERO,APPRENDISTI,HART,SEPARATA,NASPI,PREAVVISO,ANTICIPATE],
 vero="Prendi un contratto o un annuncio, tuo o di qualcuno che conosci. Cerca cinque righe: ore, paga, durata, prova, livello. Quale manca?")

# ------------------------------------------------------------------ 6. aumento, premio, benefit
def _netto(R):
    "il netto di Marco con un altro lordo: le stesse regole della lezione 1, anche sopra i 28.000 € di imponibile (Lombardia 1,72%)"
    I=R*(1-.0919); d=(1910+1190*(28000-I)/13000 if I<=28000 else 1910*(50000-I)/22000)+65+1000
    return I-(.23*min(I,28000)+.33*max(0,I-28000)-d)-(15000*.0123+(min(I,28000)-15000)*.0158+max(0,I-28000)*.0172+I*.008)
ck(_netto(30000),NET); AUM=_netto(31000)-NET; ck(AUM,579.89); ck(_netto(31050)-NET,605.23); ck(1000*.9081*(1-.3614),579.9,.02); ck(_netto(31830)-NET,1000.45); ck(1830*(1-.4533),1000.46); ck(1050*.4236,444.78); ck(1000*.9081*.99,899.02); ck(500*.9081*.99,449.51); ck(500*.9081*(1-.3614),290,.1); ck(1050-605,445)
ck(1000*.33,330); ck(330*.05514,18.2); ck(1000/13.5-5,69.07); ck(580+69.07+18.2*20,1013.07); ck(1000+238.1+69.07,1307.17); ck(580*5,2900); ck(2000*.9081*.99,1798.04); ck(1798.04/580,3.1); ck((12-10)*200,400); ck(100*580/1307.17,44.37); ck(100*(39215-23426)/39215,40.26)
ck(_netto(31000)-NET,1000*.9081-328.2,.02); ck(28151.1-27243,908.1); ck(1910+69.29,1979.29); ck(1050*.9081*(1-.365)-605,0,.6)
L('Ba1',3,6,
 scommetti("L'azienda vuole dare 1.000 € in più a Marco. Lui vive a Milano, non ha figli e guadagna 30.000 € lordi l'anno, cioè prima di contributi e tasse.","In quale modo gli resta di meno?",
  ["Con l'aumento","Con i buoni spesa","È uguale: sono 1.000 €"],0,"Con l'aumento: gliene restano circa 580. Con un premio di risultato ne restano 899. Con i buoni 1.000, ma da spendere solo in certi posti.",esito="Gli resta di meno"),
 guarda(fig('quadro',f=[["Aumento: 580 €",fig('griglia',n=100,col=20,gruppi=[[58,'m'],[33,'c'],[9,'l']],lab="Aumento: di 100 parti ne restano 58")],["Premio: 899 €",fig('griglia',n=100,col=20,gruppi=[[90,'m'],[1,'c'],[9,'l']],lab="Premio: di 100 parti ne restano 90")],["Buoni: 1.000 €",fig('griglia',n=100,col=20,gruppi=[[100,'g']],lab="Buoni: restano tutte e 100 le parti")]],leg=[['m','in tasca'],['g','in buoni'],['c','imposte'],['l','contributi']]),None,None),
 fai('secchi',"","","-",
  secchi=["Arriva intero","Quasi tutto","Poco più di metà"],scene=[["Bollette rimborsate: 300 €",0,""],["Aumento di 1.000 € lordi",2,""],["Premio di risultato: 800 €",1,""],["Buoni pasto sul telefono: 8 € al giorno",0,""],["Regalo di Natale: un buono da 150 €",0,""],["L'anno dopo: 1.050 € di buoni spesa",2,""]]),
 domanda("Non hai figli, quindi il tuo limite è 1.000 € l'anno. L'azienda ti ha già rimborsato 700 € di bollette. A dicembre ti dà altri 400 € in buoni spesa. Su quanti euro paghi contributi e tasse?",
  [("Su 100 €, la parte in più","-"),("Su tutti e 1.100 €",1),("Su niente: sono buoni","-")],"-","-"),
 nome("Fringe benefit","-",
  [("l'aumento",r"1.000\times0{,}9081\times\C{0{,}6386}=\A{580}"),("il premio",r"1.000\times0{,}9081\times\C{0{,}99}=\A{899}"),("con le lettere",r"\A{N}=L\times(1-\B{c})\times(1-\C{t})")],
  [("N","quello che resta a te"),("L","la cifra che ti danno, prima di togliere contributi e tasse"),("c","la parte che va in contributi: 9,19%, e zero per i buoni entro il limite"),("t","la parte che va in imposte: per Marco circa 36% sull'aumento, 1% sul premio, zero sui buoni")],
  "Gli stessi 1.000 € diventano 580, 899 o 1.000. Dipende da come te li danno.",
  esame=[("retribuzione in natura: cose e servizi al posto dei soldi","fringe benefits, benefits in kind"),("premio di risultato: arriva se si raggiunge un obiettivo","performance bonus"),("imposta sostitutiva: prende il posto dell'IRPEF","substitute tax"),("gradino: passi una soglia di poco e perdi molto","notch")],
  regole=dict(anno=2026,x=["Qui l'aumento lo decide l'azienda. Se arriva dal rinnovo di un contratto nazionale, nel 2026 può pagare solo il 5%, al posto dell'IRPEF. Vale per chi nel 2025 non ha superato 33.000 € di reddito da lavoro.","Premio di risultato: imposta dell'1% per quelli pagati nel 2026 e nel 2027, fino a 5.000 € lordi. Serve un accordo aziendale, e l'anno prima devi aver guadagnato al massimo 80.000 €.","Lo stesso premio si può prendere in servizi, il **welfare**. Il tetto di 5.000 € è uno solo.","Buoni e rimborsi: niente contributi né tasse fino a 1.000 € l'anno, fino al 2027. Con figli a carico 2.000, se lo dichiari all'azienda. Se superi il limite, paghi su tutto.","Buoni pasto: fuori da quel limite. Niente tasse fino a 10 € al giorno se sono elettronici, 4 € se sono di carta."],fonti=[RINNOVI,PREMIO1,PREMIO5,WELFARE,BENEFIT,GRADINO,PASTO])),
 piana=d3("Ti danno un premio di risultato di 500 € lordi. Togli il 9,19% di contributi, poi l'1% di imposta su quello che resta. Quanto arriva?",
  [("500 €","-"),("Circa 450 €",1),("Circa 290 €","-")],"-"),
 tosta=d3("L'azienda ti dà buoni pasto elettronici da 12 €, per 200 giorni di lavoro. Fino a 10 € al giorno non si paga niente. Qui, sopra il limite, si paga solo sulla parte in più. Su quanti euro all'anno paghi?",
  [("400 €",1),("2.400 €","-"),("Zero","-")],"-","-"),
 fondo=[perche("Buoni oggi, o pensione domani?",["gli stessi 1.000 € possono essere un aumento, oppure buoni","i contributi per la pensione sono il 33% del lordo: il 9,19% lo versi tu, il 23,81% l'azienda. Sui buoni non ci sono","non contiamo quanto crescono i contributi e il TFR con gli anni","1 € che arriva tra molti anni qui conta come 1 € di oggi"],
   [(r"C=0{,}33\,L","i contributi C sull'aumento lordo L. Finiscono sul tuo conto all'INPS"),(r"p=k\,C","la pensione in più di un anno, p. La lettera k è il **coefficiente di trasformazione**: la parte dei contributi che ricevi ogni anno. A 67 anni, dal 2027, è il 5,514%"),(r"T=\dfrac{L}{13{,}5}-0{,}005\,L","il **TFR** T: la parte di stipendio che ricevi quando lasci il lavoro. Lo 0,5% tolto va all'INPS"),(r"V=N+T+a\,p","quanto vale l'aumento in tutto: il netto di oggi N, il TFR, e la pensione in più moltiplicata per a, gli anni in cui la ricevi")],
   "Prova con 1.000 € di aumento, 580 € netti, e 20 anni di pensione. Per esempio, i contributi sono il 33% e il coefficiente il 5,514%. Per il TFR prova con il lordo diviso 13,5 meno lo 0,5% del lordo.\n#i contributi|1.000 × 33%|330 €\n#la pensione in più, ogni anno|330 × 5,514%|18,20 €\n#il TFR in più|1.000 ÷ 13,5 − 1.000 × 0,5%|69,07 €\n#+in tutto|580 + 69,07 + 18,20 × 20|1.013,07 €\nPiù o meno come 1.000 € di buoni. Ma una parte arriva dopo tanti anni, e ci si pagano le imposte.",
   "Chi conta solo i soldi di oggi mette \\(T=0\\) e \\(p=0\\): l'aumento vale 580 €, i buoni 1.000.",
   anche="Anche l'azienda fa i suoi conti. Per esempio, su un aumento paga il 23,81% di contributi e il TFR. Sui buoni entro il limite no.\n#+l'aumento le costa|1.000 + 1.000 × 23,81% + 69,07|1.307,17 €\n#i buoni le costano||1.000 €\n#risparmia|1.307,17 − 1.000|307,17 €\nGuarda anche quanto arriva a Marco, di quello che l'azienda spende per l'aumento.\n#arriva subito|580 ÷ 1.307,17|44%\n#manca|100% − 44%|56%\nQuesto 56% è il **cuneo marginale**, cioè quello dell'ultimo aumento. Sullo stipendio intero di Marco è più basso. Per esempio, l'azienda spende 39.215 € in un anno, e a lui ne arrivano 23.426.\n#il cuneo medio|(39.215 − 23.426) ÷ 39.215|40,3%\nManca un conto: perché le imposte prendono 328 € dell'aumento. Per esempio, Marco paga le imposte su 27.243 €, e con l'aumento si aggiungono 908,10 €. Se hai un reddito fino a 28.000 € l'IRPEF è il 23%, e da lì in su il 33%.\n#il nuovo reddito tassato|27.243 + 908,10|28.151,10 €\n#la parte al 23%|(28.000 − 27.243) × 23%|174,11 €\n#la parte al 33%|(28.151,10 − 28.000) × 33%|49,86 €\n#l'IRPEF in più|174,11 + 49,86|223,97 €\nPer esempio, lo sconto di Marco per chi lavora era 1.979,29 €. Se hai un reddito sopra i 28.000 € parte da 1.910 €, cala piano, e a 50.000 è zero.\n#la distanza tra le due soglie|50.000 − 28.000|22.000 €\n#lo sconto di dopo|1.910 × (50.000 − 28.151,10) ÷ 22.000|1.896,88 €\n#cala di|1.979,29 − 1.896,88|82,41 €\nPer esempio, la Lombardia chiede l'1,58% fino a 28.000 € e l'1,72% da lì in su, Milano lo 0,8%.\n#in più, sotto i 28.000 €|28.000 − 27.243|757 €\n#in più, sopra|28.151,10 − 28.000|151,10 €\n#Regione|757 × 1,58% + 151,10 × 1,72%|14,56 €\n#Comune|908,10 × 0,8%|7,26 €\n#+in tutto|223,97 + 82,41 + 14,56 + 7,26|328,20 €"),
  quandono("50 € in più, e ne perdi 395","Marco, senza figli, può ricevere fino a 1.000 € l'anno in buoni e rimborsi senza pagare niente. Se supera il limite, contributi e tasse si contano su tutto. Gli economisti lo chiamano **gradino**, in inglese notch.",
   [("Riceve 1.000 €","è al limite, e non paga niente\n#gli restano||1.000 €"),
    ("Riceve 1.050 €","a Marco tolgono 445 €, tra contributi e tasse: il conto è in «Capisci»\n#gli restano|1.050 − 445|605 €\n#rispetto a prima|605 − 1.000|−395 €"),
    ("Riceve 1.830 €","torna al punto di prima solo qui. Per esempio, se a Marco tolgono il 45,33%. È più di prima, perché una parte più grande paga l'aliquota più alta\n#gli restano|1.830 × (1 − 45,33%)|1.000 €")],
   "Nel 2013 Kleven e Waseem hanno guardato le dichiarazioni dei redditi in Pakistan, dove le tasse avevano dei gradini. Molti si fermavano appena sotto. Altri restavano appena sopra, con meno soldi in tasca. Non sempre si può cambiare la cifra, o si sa che il gradino c'è."),
  spiega(("Che cos'è un fringe benefit?",["una cosa o un rimborso che l'azienda ti dà oltre alla paga","bollette, buoni spesa, buoni benzina, un regalo di Natale: contano tutti nello stesso limite"]),
   ("Perché un aumento può battere un premio?",["il premio arriva una volta, l'aumento resta ogni anno","in cinque anni l'aumento lascia a Marco 580 × 5 = 2.900 €, un premio solo 899 €","l'aumento fa salire anche tredicesima, TFR e pensione"]),
   ("Quando un buono vale meno della cifra scritta sopra?",["quando scade, o compra cose che non ti servono","nel 1993 Joel Waldfogel chiese a studenti americani quanto valevano per loro i regali di Natale: tra un decimo e un terzo in meno del prezzo. Studi venuti dopo trovano perdite più piccole"]),
   ("Un premio di risultato di 2.000 € lordi, una volta sola. Oppure un aumento che lascia 580 € netti ogni anno. In quale anno l'aumento passa davanti?",r"\dfrac{2.000\times0{,}9081\times0{,}99}{580}","Nel quarto anno","Prima trova quanto resta del premio.\n#tolti i contributi|2.000 × (1 − 9,19%)|1.816,20 €\n#tolta l'imposta|1.816,20 × (1 − 1%)|1.798,04 €\n#quanti anni di aumento|1.798,04 ÷ 580|3,1\nDopo tre anni è ancora avanti il premio. Nel quarto passa davanti l'aumento.\n#tre anni|580 × 3|1.740 €\n#quattro anni|580 × 4|2.320 €"))],
 adesso="Non chiedo solo quanto. Chiedo come me lo danno.",scena=[['cento','aumento?'],['coppa','premio?',1],['regalo','buoni?']],serve="Ba1.3.5",fonti=[COEFF,KLEVEN,WALDFOGEL],
 vero="Chiedi all'ufficio del personale quanti benefit hai già ricevuto quest'anno, e qual è il tuo limite. Se non lavori, chiedilo a qualcuno che ha un contratto.")

# ------------------------------------------------------------------ 7. il cedolino
# il mese col permesso: si rifà il conto dell'anno con 177,51 € di lordo in meno, e tutta la differenza va in questo mese. Le cifre stampate sono in euro tondi
GIORNO=RAL/13/26; ck(GIORNO,88.76); ck(NET-_netto(RAL-2*GIORNO),105.53,.02); ck(NET/13,1802,.1); ck(2308/26,88.77); ck(88.77*2,177.54)
ck(2308-178,2130); ck(2130*.0919,196,.5); ck(2308*.0919,212,.5); ck(2130-196,1934); ck(1934*.23,445,.5); ck((1910+1190*(28000-IMP)/13000+1065)/13,234,.5); ck(2308-212-482+234-46,1802); ck(1934-445+249-42,1696); ck(482-234+46,294); ck(445-249+42,238); ck(178-16-56,106); ck(2130/13.5-2130*.005,147,.5); ck(2308/173,13.34); ck(13.34*8,106.72)
ck(1900*.0919,175,.5); ck(1900-175,1725); ck(1725*.23,397,.5); ck((1910+1190*(28000-1900*13*.9081)/13000+1000)/13,263,.5); ck(1900-175-397+263,1591); ck(1591-27,1564); ck(1900/13.5-1900*.005,131,.5); ck(131*11,1441); ck(1441+3*131,1834)
ck(1560/26,60); ck(180*.9081*(1-.23-1190/13000-.0158),108.3,.1); ck(200*13-2480,120); ck(28000*.23+12000*.33-2*4600,1200); ck(28000*.23+5000*.33-33000*.23,500)
L('Ba1',3,7,
 scommetti("A Marco arrivano in media 1.802 € al mese. A maggio ne arrivano 1.696, cioè 106 in meno. Quel mese ha preso due giorni di permesso non pagato.","Quanto gli ha tolto l'azienda dal lordo, cioè dalla paga prima di contributi e tasse?",
  ["Circa 60 €","Proprio 106 €","Circa 178 €"],2,"Circa 178 €. Se il lordo scende, scendono anche contributi e tasse. Per questo in tasca ne mancano solo 106.",esito="Dal lordo mancano"),
 guarda(fig('foglio',titolo="Cedolino di maggio",schermo=["Marco · livello 4 · 40 ore","1.696 €","netto"],righe=[["Retribuzione","2.308 €"],["Permesso, 2 giorni","−178 €",'meno'],["Contributi, su 2.130 €","−196 €",'sez'],["IRPEF, su 1.934 €","−445 €"],["Detrazioni","+249 €"],["Addizionali","−42 €"],["Netto","1.696 €",'tot'],["TFR del mese","147 €"],["Ferie che restano","14 giorni"]]),None,None),
 fai('documento',None,"Trova le righe giuste sul cedolino di Tullio","-",parti=[
  dict(x="Tullio ha cominciato a lavorare l'anno scorso. A gennaio gli arrivano 27 € in meno di novembre. Ogni riga ha due cifre: prima novembre, poi gennaio.",meta="Tocca la riga che ha fatto scendere il netto",
   fatto="Sono le addizionali, le imposte per Regione e Comune. Si pagano l'anno dopo, a rate. Nel suo primo anno di lavoro non c'erano, da gennaio sì.",
   indizi=dict(titolo="Novembre → gennaio",righe=[
    ["Retribuzione del mese","1.900 → 1.900",0,"È uguale: nessuna assenza e nessuno straordinario."],
    ["Contributi INPS","−175 → −175",0,"La retribuzione è la stessa, quindi anche i contributi."],
    ["IRPEF","−397 → −397",0,"È uguale: l'imposta sul reddito non è cambiata."],
    ["Detrazioni","+263 → +263",0,"Lo sconto sull'imposta è lo stesso."],
    ["Addizionali","0 → −27",1,"Prima era zero. È l'unica riga nuova.\n#il netto scende di|1.591 − 1.564|27 €"],
    ["Netto","1.591 → 1.564",0,"È cambiato, ma è il risultato. La causa sta in una riga più in alto."]])),
  dict(x="Adesso guarda solo gennaio. Tullio vuole sapere tre cose: quanti giorni di ferie ha ancora, quanto TFR ha messo via questo mese, e su che cifra paga l'IRPEF.",meta="Tocca le tre righe che rispondono a Tullio",
   fatto="Ha ancora 11 giorni di ferie, 131 € di TFR del mese, e paga l'IRPEF su 1.725 €. Le righe con un nome simile dicono un'altra cosa.",
   indizi=dict(titolo="Gennaio",righe=[
    ["Imponibile previdenziale","1.900 €",0,"Su questa cifra si contano i contributi. L'IRPEF si conta dopo averli tolti."],
    ["Contributi INPS","−175 €",0,"È quello che va all'INPS per la pensione."],
    ["Imponibile fiscale","1.725 €",1,"È quello che resta tolti i contributi. Su questo si conta l'IRPEF.\n#tolti i contributi|1.900 − 175|1.725 €"],
    ["Netto","1.564 €",0,"È quello che arriva sul conto."],
    ["Ferie prese nel mese","2 giorni",0,"Questi li ha già usati."],
    ["Ferie che restano","11 giorni",1,"Sono i giorni che può ancora prendere."],
    ["TFR del mese","131 €",1,"È la parte messa via a gennaio: la riceve quando lascia il lavoro."],
    ["TFR messo via finora","1.834 €",0,"È la somma di tutti i mesi, non solo di gennaio."]]))]),
 domanda("Nadia guadagna 1.560 € lordi al mese. Prende tre giorni di permesso non pagato. Nel suo contratto la paga di un giorno è quella del mese divisa per 26. Il netto scende di 108 €. Il conto torna?",
  [("Sì: dal lordo ne mancano 180",1),("Sì: dal lordo ne mancano 108","-"),("No: dovevano mancarne 180","-")],"-","-"),
 nome("Cedolino","-",
  [("maggio",r"\A{1.696}=\B{2.130}-\C{196}-\C{238}"),("con le lettere",r"\A{N}=\B{L}-\C{C}-\C{T}")],
  [("N","il netto: quello che arriva sul conto"),("L","il lordo del mese, dopo assenze e straordinari"),("C","i contributi che paghi tu"),("T","le imposte: IRPEF meno detrazioni, più addizionali")],
  "Se il lordo cambia, cambiano anche le altre tre righe.",
  esame=[("cedolino, busta paga, prospetto di paga","payslip, pay statement"),("imponibile: la cifra su cui si conta un'imposta o un contributo","taxable base"),("trattenute: quello che l'azienda toglie e versa per te","withholdings, deductions"),("conguaglio di fine anno","year-end tax adjustment")],
  regole=dict(anno=2026,x=["L'azienda deve darti il cedolino quando ti paga, su carta o online.","Conguaglio: l'azienda lo fa entro il 28 febbraio dell'anno dopo, quasi sempre a dicembre. Se lasci il lavoro prima, lo fa con l'ultima paga.","Addizionali: quelle dell'anno prima si pagano a rate, di solito undici, da gennaio a novembre. Il Comune può chiedere anche un anticipo, da marzo.","I soldi che mancano si possono chiedere per 5 anni. Per molti contratti delle aziende private si contano da quando lasci il lavoro, dice la Cassazione dal 2022. Prima lo scrivi, più è facile."],fonti=[PROSPETTO,PROSPETTO2,CONGUAGLIO,CONGUAGLIO2,RATE,RATE2,CINQUEANNI,CINQUEANNI2])),
 piana=d3("Sul cedolino leggi: retribuzione 1.200 €, contributi 110 €, imposte 90 €. Quanto ti arriva sul conto?",
  [("1.000 €",1),("1.090 €","-"),("1.400 €","-")],"-"),
 tosta=d3("L'azienda ti ha trattenuto 200 € di imposta per ognuno dei 13 stipendi. A dicembre rifà il conto: l'imposta giusta dell'anno è 2.480 €. Che cosa trovi sul cedolino?",
  [("120 € in più",1),("120 € in meno","-"),("Niente: hai già pagato","-")],"-","-"),
 fondo=[perche("Perché a dicembre il netto cambia?",["ci sono solo gli **scaglioni**: fino a una soglia si paga poco, su quello che passa la soglia si paga di più","ogni mese l'azienda conta l'imposta come se tutti i mesi fossero uguali a quello","l'imposta vera però si conta una volta sola, sulla somma dell'anno"],
   [(r"T(Y)","l'imposta di un anno, T, quando in un anno guadagni Y. Ogni euro in più paga la stessa percentuale di prima, o una più alta: una funzione così si chiama **convessa**"),
    (r"\dfrac{T(12\,x_m)}{12}","la trattenuta del mese m. L'azienda prende il tuo mese, \\(x_m\\), lo ripete dodici volte, conta l'imposta di quell'anno immaginario e ne prende un dodicesimo"),
    (r"T(z)\ge T(Y)+t\,(z-Y)","chiama z uno di questi anni immaginari, cioè dodici volte un mese, e t la percentuale sull'ultimo euro di Y. Se z è più alto di Y, i nuovi euro pagano almeno t. Se è più basso, gli euro che togli pagavano al massimo t"),
    (r"\frac{1}{12}\sum z_m=Y","fai la media dei dodici mesi. In media i dodici anni immaginari fanno proprio Y, quindi il pezzo con \\(z-Y\\) si annulla"),
    (r"\frac{1}{12}\sum T(12\,x_m)\ge T(Y)","la somma delle dodici trattenute è uguale o più grande dell'imposta dell'anno. È la **disuguaglianza di Jensen**: la differenza torna con il conguaglio")],
   "Prova con un anno di due mesi soli. Per esempio, ogni mese si paga il 10% fino a 1.000 € e il 30% su quello che passa. In un anno così la soglia è 2.000 €. Mettiamo un mese da 500 € e uno da 1.500.\n#il primo mese|500 × 10%|50 €\n#il secondo mese|1.000 × 10% + 500 × 30%|250 €\n#+trattenuti in tutto|50 + 250|300 €\nAdesso rifai il conto sull'anno intero: non passa la soglia.\n#guadagnati|500 + 1.500|2.000 €\n#l'imposta giusta|2.000 × 10%|200 €\n#tornano indietro|300 − 200|100 €",
   "Se i due mesi fossero uguali, 1.000 € e 1.000 €, non tornerebbe niente. E lo stesso quando sono diversi ma restano nello stesso scaglione, per esempio 400 € e 800.\n#mese per mese|400 × 10% + 800 × 10%|120 €\n#sull'anno|(400 + 800) × 10%|120 €",
   anche="**Nella realtà il conguaglio può anche chiedere soldi.** Qui ci sono solo gli scaglioni. Sul cedolino vero ci sono anche le detrazioni, che scendono quando il reddito sale. Se durante l'anno te ne hanno date troppe, a dicembre una parte la restituisci."),
  quandono("Due aziende, e nessuna vede l'altra","Il conguaglio funziona se una sola azienda vede tutto il tuo anno. Mettiamo due lavori, con 20.000 € tassabili ciascuno. Nel 2026 l'IRPEF è il 23% fino a 28.000 €, poi il 33%. Contiamo solo gli scaglioni.",
   [("Quello che vedono le due aziende","ognuna vede metà del reddito, per esempio 20.000 €, e si ferma al primo scaglione, al 23%\n#ogni azienda trattiene|20.000 × 23%|4.600 €\n#in tutto|4.600 × 2|9.200 €"),
    ("Quello che vede lo Stato","un reddito solo, che passa la soglia: per esempio due volte 20.000 €, con il 23% fino a 28.000 € e il 33% sopra\n#in tutto|20.000 × 2|40.000 €\n#fino alla soglia|28.000 × 23%|6.440 €\n#sopra la soglia|(40.000 − 28.000) × 33%|3.960 €\n#l'imposta giusta|6.440 + 3.960|10.400 €"),
    ("Quello che manca","si paga con la dichiarazione dei redditi, l'anno dopo. Per esempio, qui l'imposta giusta è 10.400 € e ne hanno trattenuti 9.200\n#da pagare|10.400 − 9.200|1.200 €"),
    ("Hai cambiato azienda a metà anno","succede la stessa cosa. Ma puoi dare alla nuova la **CU**, il foglio con quello che ti ha pagato la vecchia, e chiedere un conguaglio solo")],
   "In più, le due aziende possono darti tutte e due lo stesso sconto per chi lavora: anche quello in parte si restituisce. Se hai due lavori, metti da parte qualcosa ogni mese. Così l'anno dopo i soldi ci sono."),
  spiega(("Che cos'è il conguaglio?",["il conto dell'anno rifatto alla fine, tutto insieme","se hai pagato troppo ti torna una parte, se hai pagato poco ti tolgono la differenza"]),
   ("Perché mese per mese si può pagare troppo?",["un mese ricco sembra un anno ricco, e paga la percentuale più alta","un mese povero paga poco, ma non restituisce quello che il mese ricco ha pagato in più"]),
   ("Che cosa è ancora discusso?",["se convenga pagare troppo durante l'anno. Il rimborso fa piacere, ma è un prestito senza interessi allo Stato","negli Stati Uniti Damon Jones, nel 2012, ha contato che più di tre contribuenti su quattro ricevono un rimborso. Pochi correggono subito la trattenuta: per lui conta molto l'inerzia, cioè restare dove si è","altri la vedono come un modo per mettere via soldi senza pensarci"]),
   ("Due lavori nello stesso anno: 15.000 € e 18.000 € tassabili. Ogni azienda trattiene il 23%. Sopra i 28.000 € l'aliquota è il 33%. Quanto resta da pagare, contando solo gli scaglioni?",r"(33.000-28.000)\times(0{,}33-0{,}23)","500 €","Prima somma i due redditi, poi confronta.\n#insieme|15.000 + 18.000|33.000 €\n#hanno trattenuto|33.000 × 23%|7.590 €\n#sopra la soglia|33.000 − 28.000|5.000 €\n#l'imposta giusta|28.000 × 23% + 5.000 × 33%|8.090 €\n#da pagare|8.090 − 7.590|500 €"))],
 adesso="Se il netto cambia, parto dalle righe in mezzo.",scena=[['cedolino','maggio'],['calcolatrice','mancano 106 €',1]],serve="Ba1.3.6",fonti=[LEGGERE,LEGGERE2,VENTISEI,VENTISEI2,DIVISORE,JONES],
 vero="Prendi il tuo ultimo cedolino, o fattene mostrare uno. Trova tre righe: il netto, le ferie che restano, il TFR del mese. Se una non la trovi, scrivi all'ufficio paghe e chiedi come si chiama lì.")

# ---- l'ingresso del capitolo e le consegne degli esercizi
racconto('Ba1',3,"Marco ha un contratto da 30.000 € l'anno. Sul conto gli arrivano in media 1.802 €, per 13 stipendi. Sale all'ufficio paghe, dove lavora Rally, a chiedere dov'è finito il resto.",
 ["passare da quanto spende l'azienda a quanto arriva a te, e trovare la riga giusta sul cedolino","calcolare quanto ti resta di un aumento","confrontare due offerte con mensilità diverse"])
consegna('Ba1-3-1',"Tocca le 3 righe che Marco ritroverà più avanti","È la sua busta paga di un mese: ogni cifra è quella di un anno, divisa per 13 stipendi. Tre righe non arrivano sul conto adesso. Le ritroverà come pensione, o quando lascia il lavoro.")
consegna('Ba1-3-2',"Alza il reddito finché, in media, Marco paga il 25%","Il reddito riempie un bicchiere alla volta, e ogni bicchiere ha la sua percentuale. La media è tutta l'imposta, divisa per tutto il reddito.","in media 25%")
consegna('Ba1-3-3',"Trova tre numeri, uno alla volta","Fai il conto, poi porta il cursore vicino al risultato: dopo il terzo numero hai finito. Il TFR di un anno è il lordo diviso 13,5, meno lo 0,5% del lordo. Poi cresce ogni anno: 1,5%, più tre quarti dell'aumento dei prezzi.")
consegna('Ba1-3-4',"Scegli che cosa dire, e porta l'offerta ad almeno 21.000 €","Ti offrono 1.500 € netti al mese per 13 mensilità: 19.500 € l'anno. Stai parlando con l'ufficio del personale. Devi rispondere tre volte: dopo la terza guarda se l'offerta di un anno è arrivata a 21.000 €.")
consegna('Ba1-3-5',"Trova le 3 righe diverse dal messaggio","Sopra c'è il messaggio con quello che ti hanno promesso. Sotto, la lettera da firmare. Tocca solo le righe che dicono un'altra cosa.","3 righe su 3")
consegna('Ba1-3-6',"Metti ognuna delle 6 proposte al suo posto","Ti chiedi quanto arriva a te, non quanto c'è scritto. Lo stipendio è quello di Marco: 30.000 € lordi, senza figli. Il limite per buoni e rimborsi è 1.000 € l'anno. I buoni pasto stanno fuori dal limite, e sono liberi fino a 10 € al giorno.")
