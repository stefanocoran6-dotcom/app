"""Ba1, capitolo 3, «Lo stipendio». L'ufficio paghe. Marco: 30.000 € lordi, 13 mensilità, abita a Milano, nessun familiare a carico, regole 2026.
DA RIGUARDARE OGNI GENNAIO: contributi, scaglioni, detrazioni, addizionali, TFR.
Al 24 dicembre 2026 la manovra 2027 è passata alla Camera (22 dicembre) e aspetta il voto del Senato: porta il secondo scaglione da 50.000 a 55.000 €, solo per il 2027.
Il costo per l'azienda è 39.215 € e non 39.365: lo 0,5% che si toglie dal TFR è già dentro il 23,81% di contributi, quindi contarlo nel TFR lo conterebbe due volte. Così il TFR è 2.072 € in tutto il corso."""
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

# ---- l'ingresso del capitolo e le consegne degli esercizi
racconto('Ba1',3,"Marco ha un contratto da 30.000 € l'anno. Sul conto gli arrivano in media 1.802 €, per 13 stipendi. Sale all'ufficio paghe, dove lavora Rally, a chiedere dov'è finito il resto.",
 ["passare da quanto spende l'azienda a quanto arriva a te","calcolare quanto ti resta di un aumento","confrontare due offerte con mensilità diverse"])
consegna('Ba1-3-1',"Tocca le 3 righe che Marco ritroverà più avanti","È la sua busta paga di un mese: ogni cifra è quella di un anno, divisa per 13 stipendi. Tre righe non arrivano sul conto adesso. Le ritroverà come pensione, o quando lascia il lavoro.")
consegna('Ba1-3-2',"Alza il reddito finché, in media, Marco paga il 25%","Il reddito riempie un bicchiere alla volta, e ogni bicchiere ha la sua percentuale. La media è tutta l'imposta, divisa per tutto il reddito.","in media 25%")
consegna('Ba1-3-3',"Trova tre numeri, uno alla volta","Fai il conto, poi porta il cursore vicino al risultato: dopo il terzo numero hai finito. Il TFR di un anno è il lordo diviso 13,5, meno lo 0,5% del lordo. Poi cresce ogni anno: 1,5%, più tre quarti dell'aumento dei prezzi.")
consegna('Ba1-3-4',"Scegli che cosa dire, e porta l'offerta ad almeno 21.000 €","Ti offrono 1.500 € netti al mese per 13 mensilità: 19.500 € l'anno. Stai parlando con l'ufficio del personale. Devi rispondere tre volte: dopo la terza guarda se l'offerta di un anno è arrivata a 21.000 €.")
