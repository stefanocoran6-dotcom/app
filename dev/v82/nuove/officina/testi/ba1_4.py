"""Ba1, capitolo 4, «La banca e i pagamenti». La banca e il caveau. Regole italiane al 2026.
DA RIGUARDARE: ogni dicembre l'indagine della Banca d'Italia sul costo dei conti (94 e 33,20 € sono i dati 2025, usciti il 22 dicembre 2026); il bollo con la legge di bilancio;
ogni trimestre i tassi medi (12,08% e 16,50%, ottobre-dicembre 2026); le regole europee nuove sui pagamenti (votate il 15 dicembre 2026) e sulla garanzia dei depositi (da recepire entro maggio 2028)."""
from scrivi import *
BI=("Banca d'Italia, «Indagine sul costo dei conti correnti nel 2025», 22 dicembre 2026","https://www.bancaditalia.it/pubblicazioni/indagine-costo-cc/indagine-costo-cc-2026/index.html")
SOLE=("Il Sole 24 Ore, «Bankitalia: nel 2025 salito il costo dei conti online e di quelli postali», dicembre 2026","https://www.ilsole24ore.com/art/bankitalia-2025-salito-costo-conti-online-e-quelli-postali-AJyuPCuC")
BOLLO=("Agenzia delle Entrate, circolare 48/E del 2012 sull'imposta di bollo","https://www.dirittobancario.it/wp-content/uploads/sites/default/files/allegati/circolare_agenzia_delle_entrate_21_dicembre_2012_n._48_e.pdf")
TASSI=("Gazzetta Ufficiale n. 227 del 30 settembre 2026, tassi medi per ottobre-dicembre 2026","https://www.bancainvestis.com/wp-content/uploads/2026/10/Tassi-Usura-IV-Trim-2026.pdf")
PRE=("Facile.it, «Preautorizzazione su carta, come funziona»","https://www.facile.it/carta-di-credito/guida/preautorizzazione-su-carta-come-funziona.html")
POMPA=("Autoblog, «Carburante self-service e carta: perché ti bloccano 100 euro»","https://www.autoblog.it/post/carburante-self-service-e-carta-perche-ti-bloccano-100-euro-anche-se-ne-spendi-20")
DLGS=("Decreto legislativo 218 del 2017: rimborsi degli addebiti diretti e dei pagamenti non autorizzati","https://www.bancaditalia.it/compiti/sispaga-mercati/strumenti-pagamento/normativa/Decreto_legislativo_n_218-2017.pdf")
SEPA=("Banca d'Italia, domande frequenti sulla SEPA","https://www.bancaditalia.it/compiti/sispaga-mercati/sepa/faq-sepa/faq-sepa.html")
IST=("Regolamento (UE) 2024/886 sui bonifici istantanei","https://www.dirittobancario.it/wp-content/uploads/2024/03/Regolamento-UE-2024-886.pdf")
CC=("Codice civile, articolo 2033: chi riceve soldi non dovuti deve restituirli","https://www.brocardi.it/codice-civile/libro-quarto/titolo-vii/art2033.html")
CPC=("Codice di procedura civile, articolo 82: davanti al giudice di pace, fino a 1.100 €, si può andare senza avvocato","https://www.brocardi.it/codice-di-procedura-civile/libro-primo/titolo-iii/capo-ii/art82.html")
PSR=("Stibbe, «What changes now that the European Parliament has adopted PSD3 and the PSR», dicembre 2026","https://www.stibbe.com/publications-and-insights/what-changes-now-that-the-european-parliament-has-adopted-psd3-and-the")
FITD=("Fondo interbancario di tutela dei depositi, opuscolo informativo","https://www.fitd.it/Content/public/FITD_opuscolo_informativo_cosa_facciamo.pdf")
TUB96=("Testo unico bancario, articolo 96-bis.1","https://www.brocardi.it/testo-unico-bancario/titolo-iv/capo-i/sezione-iv/art96bis1.html")
DIR804=("Direttiva (UE) 2026/804 sulla garanzia dei depositi","https://eur-lex.europa.eu/eli/dir/2026/804/oj")
CRISI=("Banca d'Italia, «Come sono gestite le crisi bancarie»","https://www.bancaditalia.it/media/approfondimenti/2015/gestione-crisi-bancarie/index.html")
SVB=("Federal Reserve, revisione su Silicon Valley Bank, aprile 2023","https://www.federalreserve.gov/publications/2023-april-svb-executive-summary.htm")
SVB2=("Federal Reserve, «Evolution of Silicon Valley Bank», aprile 2023: il 94% dei depositi","https://www.federalreserve.gov/publications/2023-April-SVB-Evolution-of-Silicon-Valley-Bank.htm")
GAO=("GAO, rapporto GAO-25-107023: la protezione di tutti i depositi nel 2023","https://www.gao.gov/products/gao-25-107023")

# ------------------------------------------------------------------ 1. quanto costa un conto gratis
ck(5000-5000/1.02,98.04); ck(12000-12000/1.02,235.29); ck(33.2+98.04,131.24); ck(94+98.04,192.04); ck(235.29+34.2,269.49); ck(5100/1.02,5000); ck(100/1.02,98.04)
ck(10400/1.04,10000); ck(2600/1.04,2500); ck(400+34.2,434.2); ck(434.2/140,3.1,.01); ck(8000*.015+34.2-.002*8000,138.2); ck(math.sqrt(2*18000/.03),1095.45); ck(math.sqrt(2*20000/.04),1000); ck(34.2+12000*.02,274.2); ck(24+34.2+7000*.03,268.2)
costo=lambda Q:18000/Q+Q/2*.03
assert costo(1100)<costo(900) and costo(1100)<costo(1300); ck(costo(1100),32.86); ck(costo(50),360.75); ck(costo(18000),271)
L('Ba1',4,1,
 stima("Hai 5.000 € sul conto e per un anno non li tocchi. Il conto è gratis. Intanto i prezzi salgono del 2%.","Dopo un anno, quanta spesa non riesci più a fare con quei soldi?",0,300,2,98,12,"€",
  "La cifra sul conto è la stessa. Ma con quei soldi compri meno cose.",esito="Ne perdi"),
 guarda(barre([["Gratis, con 5.000 €",[[98.04,'c','fermi']],"98 €"],["Online, con 5.000 €",[[33.2,'a'],[98.04,'c','fermi']],"131 €"],["Allo sportello, con 5.000 €",[[94,'a','spese'],[98.04,'c','fermi']],"192 €"],["Gratis, con 12.000 €",[[34.2,'l'],[235.29,'c','fermi']],"269 €"]],
  leg=[['c','quello che perdono i soldi fermi'],['a','spese della banca'],['l','bollo dello Stato']]),None,None),
 fai('conto',"I prezzi salgono del 4%. Ada paga 40 € l'anno di conto e ci tiene sempre 2.600 €. Bruno ha un conto gratis e ci tiene sempre 10.400 €.","Fai i conti, uno alla volta: chi paga di più?","",
  titolo="Il costo di un anno",conto=[
   passo("Il bollo è di 34,20 € l'anno. Si paga se in media tieni più di 5.000 €. Chi lo paga?",[("Solo Bruno",1),("Tutti e due","Ada tiene 2.600 €: è sotto i 5.000."),("Nessuno","Il bollo non dipende da quanto costa il conto. Dipende da quanti soldi ci tieni, e Bruno supera i 5.000 €.")],r=["Bruno: bollo","34,20 €"],ok="Bruno tiene 10.400 €, più di 5.000. Ada ne tiene 2.600, quindi non lo paga."),
   scrivi("Quanto valgono i 10.400 € di Bruno, ai prezzi di un anno fa?",10000,"€",r=["Bruno: ai prezzi di prima","10.000 €"],ok="Il 4% in più vuol dire per 1,04. Per tornare ai prezzi di prima dividi.\n#ai prezzi di un anno fa|10.400 ÷ 1,04|10.000 €",no="Il 4% in più vuol dire per 1,04. Per tornare indietro dividi per 1,04.",tol=2),
   scrivi("Quanto ha perso Bruno, tenendoli fermi?",400,"€",r=["Bruno: soldi fermi","400 €"],ok="Ha ancora 10.400 €, ma ci compra quello che prima comprava con 10.000.\n#quanto ha perso|10.400 − 10.000|400 €",no="Dai 10.400 € togli quello che valgono ai prezzi di un anno fa.",tol=2),
   scrivi("Quanto costa a Bruno il conto gratis, in tutto?",434.2,"€",r=["Bruno, in tutto","434,20 €","tot"],ok="Sommi le due cose che lo riguardano.\n#il bollo e i soldi fermi|34,20 + 400|434,20 €",no="Somma il bollo e quello che perdono i soldi fermi.",tol=2),
   scrivi("Adesso Ada. Quanto perdono i suoi 2.600 €?",100,"€",r=["Ada: soldi fermi","100 €"],ok="È lo stesso conto di Bruno, con meno soldi.\n#ai prezzi di un anno fa|2.600 ÷ 1,04|2.500 €\n#quanto ha perso|2.600 − 2.500|100 €",no="Dividi 2.600 per 1,04, poi guarda quanto manca per arrivare a 2.600.",tol=2),
   passo("Ada paga anche 40 € di conto. Alla fine chi paga di più?",[("Bruno, circa tre volte tanto",1),("Ada: il suo conto si paga","Il suo conto si paga, ma ci tiene fermi pochi soldi.\n#Ada, in tutto|40 + 100|140 €\nBruno ne paga 434,20."),("Pagano quasi uguale","Fai la somma di Ada, poi confrontala con i 434,20 € di Bruno.\n#Ada, in tutto|40 + 100|140 €")],r=["Ada, in tutto","140 €","tot"],ok="Per vedere quante volte tanto, dividi.\n#Ada, in tutto|40 + 100|140 €\n#Bruno paga|434,20 ÷ 140|3,1 volte")]),
 domanda("Sul conto hai 11.000 € fermi, e paghi 34,20 € di bollo. Sotto i 5.000 € non si paga. Ne sposti 8.000 su un conto deposito: rende l'1,5% l'anno, tasse già tolte, e il bollo è lo 0,2%. Dopo un anno, quanti euro in più hai rispetto a non spostarli?",
  [("Circa 138 €",1),("120 €","Questi sono solo gli interessi."),("165 €","Hai contato gli interessi su tutti gli 11.000 €.")],
  "Fai tre conti: gli interessi, il bollo che non paghi più, il bollo nuovo.",""),
 nome("Costo opportunità","",
  [("5.000 € fermi, conto gratis",r"\B{0}+\C{5.000\times2\%}=\A{100}"),("12.000 € fermi: il 2% è 240 €",r"\B{34{,}20}+\C{240}=\A{274{,}20}"),("con le lettere",r"\A{C}=\B{S}+\C{M\times r}")],
  [("C","il costo vero di un anno"),("S","quello che paghi: spese e bollo"),("M","i soldi che tieni fermi"),("r","quanto renderebbero in un anno, da un'altra parte")],"Rinunci a 100 €, che avresti a fine anno. Ai prezzi di prima sono 98 €: la risposta dell'inizio. Allo stesso modo i 240 € diventano 235.",
  esame=[("costo opportunità","opportunity cost"),("potere d'acquisto: quante cose compri con i tuoi soldi","purchasing power"),("domanda di moneta a scopo transattivo: i soldi che tieni pronti per le spese. Modello di Baumol e Tobin","transactions demand for money, Baumol–Tobin model")],
  regole=dict(anno=2026,x=["Il bollo sul conto di una persona è di 34,20 € l'anno. Non si paga se in media ci tieni fino a 5.000 €.","I conti intestati allo stesso modo nella stessa banca si sommano. Se insieme superano i 5.000 €, il bollo si paga su ognuno.","Sul conto deposito il bollo è lo 0,2% l'anno, senza soglia."],fonti=[BOLLO])),
 piana=d3("Un conto costa 60 € l'anno e ha i prelievi gratis. Un altro è gratis, ma ogni prelievo costa 2 €. Tu prelevi 4 volte al mese. Quale costa meno, in un anno?",
  [("Quello da 60 €",1),("Quello gratis","Il conto è gratis, ma i prelievi no."),("Costano uguale","Conta quanti prelievi fai in un anno.")],""),
 tosta=d3("Spendi 18.000 € l'anno, un po' ogni giorno. Li tieni su un deposito che rende il 3%, e ogni tanto ne sposti una parte sul conto. Ogni spostamento costa 1 €. Quanto conviene spostare ogni volta?",
  [("Circa 1.100 €",1),("Circa 50 €, quelli di un giorno","Paghi troppi spostamenti."),("Tutti e 18.000 all'inizio","Tieni troppi soldi fermi.")],"",""),
 fondo=[perche("Quanto conviene tenere sul conto?",["spendi la stessa cifra ogni giorno","ogni spostamento costa sempre uguale","quando il conto arriva a zero, sposti di nuovo la stessa cifra"],
   [(r"\text{costo}(Q)=b\,\dfrac{S}{Q}+r\,\dfrac{Q}{2}","Q è quanto sposti ogni volta, S quanto spendi in un anno. Fai S diviso Q spostamenti, e ognuno costa b. In media resta fermo metà di Q. Su quei soldi perdi r, il tasso di un anno: per esempio 3%, cioè 0,03"),(r"-\dfrac{b\,S}{Q^2}+\dfrac{r}{2}=0","è la derivata: dice di quanto cambia il costo se Q cresce un po'. Nel punto più basso vale zero"),
    (r"Q^2=\dfrac{2\,b\,S}{r}","porti il primo pezzo dall'altra parte, poi moltiplichi per Q² e per 2, e dividi per r"),(r"Q=\sqrt{\dfrac{2\,b\,S}{r}}","fai la radice: il numero che, per sé stesso, dà quello che c'è dentro")],
   "Immagina di spendere 20.000 € l'anno, con spostamenti da 1 € e soldi che renderebbero il 4%.\n#il 4%, scritto con la virgola|4 ÷ 100|0,04\n#Q per Q|2 × 1 × 20.000 ÷ 0,04|1.000.000\n#la radice, cioè Q|1.000.000^(1 ÷ 2)|1.000 €\n#la prova: Q per Q|1.000 × 1.000|1.000.000\n#le spese|20.000 ÷ 1.000 × 1|20 €\n#gli interessi persi|1.000 ÷ 2 × 4%|20 €\nNel punto migliore le due spese sono uguali.","Se spostare non costa niente, b è zero e anche Q è zero. Conviene tenere sul conto solo la spesa di oggi."),
  quandono("Quando i soldi fermi servono","Una riserva per gli imprevisti deve essere pronta. Quello che perde stando ferma è il prezzo per non dover chiedere un prestito. Ecco 4.000 €, in tre casi.",
   [("4.000 € fermi sul conto un anno, con i prezzi a +2%","perdi circa 78 €\n#ai prezzi di prima|4.000 ÷ 1,02|3.921,57 €\n#quanto perdi|4.000 − 3.921,57|78,43 €"),("4.000 € chiesti in prestito al 12,08%, e restituiti tutti dopo un anno","paghi circa 483 € tra interessi e spese\n#interessi e spese|4.000 × 12,08%|483,20 €"),("4.000 € su un conto deposito che puoi svuotare quando vuoi. Rende il 2%, tasse già tolte, e il bollo è lo 0,2%","se i prezzi salgono del 2%, perdi solo il bollo\n#quello che costa in più la stessa spesa|4.000 × 2%|80 €\n#gli interessi, che la pagano|4.000 × 2%|80 €\n#il bollo|4.000 × 0,2%|8 €")],
   "Il tasso del prestito è quello medio dei prestiti personali in Italia, spese comprese, per ottobre-dicembre 2026."),
  spiega(("Che cos'è il costo opportunità?",["quello a cui rinunci quando scegli una cosa invece di un'altra","per i soldi fermi, quanto renderebbero da un'altra parte"]),
   ("Perché un conto gratis può costare più di uno a pagamento?",["il costo dei soldi fermi non è scritto da nessuna parte","più soldi ci tieni, più cresce"]),
   ("Quando è giusto lasciarli fermi?",["quando sono la riserva per gli imprevisti","quando spostarli costa più di quanto rendono"]),
   ("Tieni 7.000 € fermi per un anno. Altrove renderebbero il 3%, tasse già tolte. Il conto costa 24 € e il bollo 34,20 €. Quanto ti costa in tutto?",r"24+34{,}20+7.000\times3\%","268,20 €","Quello che leggi è molto meno di quello che paghi davvero.\n#quello che leggi|24 + 34,20|58,20 €\n#quello a cui rinunci|7.000 × 3%|210 €\n#in tutto|58,20 + 210|268,20 €"))],
 adesso="Anche i soldi fermi hanno un costo.",scena=[['carta','canone 0 €'],['clessidra','5.000 € fermi',1]],serve="Ba1.1.1",
 fonti=[BI,SOLE,BOLLO,TASSI],
 vero="Nell'app della banca cerca «riepilogo delle spese». Esce una volta l'anno, e in un numero solo dice quanto hai pagato.")

# ------------------------------------------------------------------ 2. saldo contabile e disponibile
ck(600-150,450); ck(500-450,50); ck(1000-150,850); ck(820-90-100-28,602); ck(1500-350,1150); ck(930-350,580); ck(800-580,220); ck(930-800,130); ck(240-100,140); ck(28+15,43); ck(1000*.02*30/365,1.64); ck((44+15)/2,29.5); ck(730*.02*30/365,1.2); ck(1.2*12,14.4); ck(1200*.165,198); ck(1300-260-110-970,-40)
L('Ba1',4,2,
 scommetti("Sei in albergo. Sul conto hai 600 €. L'albergo ha bloccato 150 € di cauzione sulla tua carta di debito, quella che paga con i soldi del conto. Stasera la cena costa 500 €, e la paghi con la stessa carta.","La carta passa?",
  ["Sì, ho 600 € sul conto","No, posso usarne 450","Sì, e la cauzione si annulla"],1,"I 150 € sono ancora tuoi e sono ancora sul conto. Ma sono bloccati: per adesso non li puoi usare.",esito="In realtà"),
 guarda(barre([["Conto, con la carta di debito",[[450,'g','li puoi usare'],[150,'n']],"600 €"],["La cena",[[500,'c','da pagare']],"500 €"],["Conto, con la carta di credito",[[600,'g','li puoi usare']],"600 €"],["Plafond della carta di credito",[[850,'a','ti resta'],[150,'n']],"1.000 €"]],leg=[['g','tuoi e liberi'],['n','bloccati per la cauzione'],['a','prestati dalla banca']]),None,None),
 fai('indagine',"È venerdì sera, e il saldo contabile dice 820 €. Alcune righe sono già contate in quella cifra, altre no. «Contabilizzato» e «accreditato» vuol dire già registrato.","Tocca le 3 righe da togliere ancora dagli 820 €","",
  indizi=dict(titolo="Movimenti, venerdì sera",righe=[
   ["Supermercato, contabilizzato","−42 €",0,"«Contabilizzato» vuol dire già registrato. È già stato tolto: gli 820 € sono quello che resta dopo."],
   ["Hotel Miramare, autorizzato","−90 €",1,"«Autorizzato» vuol dire bloccato. I soldi sono ancora sul conto, ma non li puoi usare."],
   ["Stipendio, accreditato","+1.500 €",0,"È già arrivato: dentro gli 820 € c'è già."],
   ["Distributore self-service, autorizzato","−100 €",1,"Hai fatto 35 € di benzina, ma il distributore ne blocca 100 finché non arriva il conto vero."],
   ["Bolletta della luce, contabilizzata","−64 €",0,"È già stata tolta dal saldo."],
   ["Biglietto del treno, in elaborazione","−28 €",1,"L'hai pagato oggi, ma verrà tolto dal saldo lunedì. Intanto quei soldi non li puoi usare."]])),
 domanda("Noleggi un'auto e chiedono 350 € di cauzione. Sul conto hai 930 €, e domani la banca paga l'affitto da 800. Hai anche una carta di credito, con un plafond di 1.500 €. Con quale carta lasci la cauzione?",
  [("Con quella di credito",1),("Con quella di debito, tanto me la ridanno","Te la ridanno, ma dopo."),("È uguale","Cambia di chi sono i soldi bloccati.")],
  "",""),
 nome("Saldo disponibile","",
  [("con i numeri",r"\B{600}-\C{150}=\A{450}"),("con le lettere",r"\A{D}=\B{S}-\C{P}")],
  [("D","quello che puoi usare adesso"),("S","il saldo contabile"),("P","quello che è bloccato")],"La cena costa 500 € e ne puoi usare 450. Mancano 50 €: la carta non passa.",
  esame=[("saldo contabile","ledger balance"),("saldo disponibile","available balance"),("preautorizzazione: il blocco di una cifra sulla carta","authorization hold"),("plafond, o massimale della carta di credito","credit limit")]),
 piana=d3("Sul conto hai 240 €. Il distributore di benzina ne ha bloccati 100. Quanti ne puoi usare adesso?",[("140 €",1),("240 €","Questo è il saldo contabile."),("100 €","Questi sono quelli bloccati.")],""),
 tosta=d3("Il 3 maggio compri un divano da 900 € con la carta di credito. La banca mette insieme tutte le spese di maggio e te le toglie dal conto il 15 giugno, senza interessi. Per quanti giorni ti ha prestato i 900 €?",
  [("43",1),("15","Conta dal giorno in cui hai comprato."),("Nessuno, li hai pagati subito","Il negozio li ha avuti subito, ma dalla banca.")],
  "",""),
 fondo=[perche("Quanto vale il credito gratis di una carta?",["a scadenza paghi sempre tutto","intanto i soldi restano su un deposito al 2%","contiamo mesi di 30 giorni"],
   [(r"g=(30-a)+15","g sono i giorni di credito, se compri il giorno a. Le spese si chiudono il giorno 30, e la banca le toglie dal conto 15 giorni dopo"),(r"\bar g=\dfrac{44+15}{2}=29{,}5\approx30","chi compra il giorno 1 ha 29 + 15 giorni, cioè 44. Chi compra il giorno 30 ne ha 15. Se compri un po' ogni giorno, in media ne hai quasi 30"),
    (r"I=S\cdot r\cdot\dfrac{\bar g}{365}","la spesa S resta sul deposito per quei giorni, e rende il tasso di un anno r, preso solo per la parte di anno che passa"),(r"I=1.000\cdot0{,}02\cdot\dfrac{30}{365}\approx1{,}64","è quanto guadagni per ogni 1.000 € spesi")],
   "Immagina di spendere 730 € ogni mese, con i soldi al 2%.\n#in un mese|730 × 2% × 30 ÷ 365|1,20 €\n#in un anno|1,20 × 12|14,40 €\nSe la carta costa più di 14,40 € l'anno, il credito gratis non la ripaga.","Con la carta di debito i giorni sono zero, quindi anche il guadagno è zero."),
  quandono("Quando il credito smette di essere gratis","Un frigorifero da 1.200 €, pagato con la carta di credito. E poi un prelievo, sempre con quella carta.",
   [("Restituisci tutto alla prima scadenza","non paghi interessi"),("Con una carta a rate aspetti, e restituisci i 1.200 € tutti insieme dopo un anno, al 16,50%","paghi 198 € tra interessi e spese\n#interessi e spese|1.200 × 16,50%|198 €"),("Prelevi 200 € in contanti. La commissione è quello che la banca chiede per farlo: mettiamo il 4%","la paghi anche se restituisci tutto in tempo\n#la commissione|200 × 4%|8 €")],
   "Quel tasso è la media del credito revolving, cioè quello delle carte a rate. Conta anche le spese, e vale per ottobre-dicembre 2026."),
  spiega(("Che differenza c'è tra saldo contabile e disponibile?",["il contabile conta i movimenti già registrati","il disponibile toglie anche i soldi bloccati"]),
   ("Perché con la carta di credito il conto resta libero?",["il blocco cade sul plafond","il plafond è il massimo che la banca ti presta","con una prepagata, invece, il blocco cade sui soldi che ci hai caricato"]),
   ("Quando il blocco diventa un problema?",["quando sul conto ci sono pochi soldi","quando nei giorni dopo arriva una spesa fissa"]),
   ("Il saldo contabile è 1.300 €. Un albergo ne ha bloccati 260 e un'auto a noleggio 110. Domani paghi 970 € di affitto. Quanto manca?",r"970-(1.300-260-110)","Mancano 40 €","Il saldo contabile, da solo, ti farebbe credere che bastino.\n#il saldo contabile, dopo l'affitto|1.300 − 970|330 €\n#quelli che puoi usare davvero|1.300 − 260 − 110|930 €\n#quelli che mancano|970 − 930|40 €"))],
 adesso="Se sono bloccati, adesso non li posso usare.",scena=[['valigia','cauzione 150 €'],['bancomat','saldo 600 €',1]],
 fonti=[PRE,POMPA,TASSI],
 vero="Apri l'app della banca e trova due numeri: saldo contabile e saldo disponibile. Se sono diversi, cerca la riga che fa la differenza.")

# ------------------------------------------------------------------ 3. bonifici e addebiti
ck(120-40,80); ck(8*7,56); ck(13*365/12/7,56.5,.1); ck(.5/800,.000625,1e-9); ck(1/.000625,1600); ck(.5/5,.1); ck(30*.6,18); ck(18/360,.05); ck(360/18,20)
L('Ba1',4,3,
 stima("La palestra prende 40 € al mese dal tuo conto, perché le hai dato il permesso. Questo mese però ha preso 120 €.","Per quante settimane puoi chiedere alla banca di ridarteli?",0,20,1,8,1,"settimane",
  "Otto settimane dal giorno in cui sono usciti, senza spiegare perché. Se i soldi li avessi mandati tu con un bonifico, questo diritto non ci sarebbe.",esito="Ne hai"),
 guarda(barre([["Bonifico fatto da te",[[395,'b','serve il sì di chi li ha']],"0 settimane"],["Addebito con il tuo sì",[[56,'g'],[339,'b','poi è tardi']],"8 settimane"],["Addebito senza il tuo sì",[[395,'m','ma avvisa subito la banca']],"13 mesi"]],max=395,
  leg=[['g','avevi dato il permesso'],['m','permesso mai dato'],['b','la banca non è obbligata']]),None,None),
 fai('fila',"L'idraulico ti scrive: «Ho cambiato IBAN, manda lì i 1.000 €». Potrebbe essere lui, o qualcuno che si finge lui.","Tocca i 5 passi nell'ordine giusto: comincia dal primo","",
  fila=[["Chiamo l'idraulico al numero che avevo già","Se il messaggio è falso, può essere falso anche il numero scritto lì. Vai avanti solo se lui te lo conferma a voce."],["Scrivo nome, IBAN e importo","Il nome serve: è quello che la banca controlla."],["Leggo la risposta della banca sul nome","Dal 9 ottobre 2025 la banca controlla, gratis, se quel nome è proprio quello del conto."],["Se il nome non corrisponde, mi fermo","Se vai avanti lo stesso, la responsabilità è tua."],["Premo «conferma»","Solo se il nome corrisponde. Da qui, se è istantaneo, bastano dieci secondi."]]),
 domanda("Vendi la bici a uno sconosciuto. Sul telefono ti mostra una schermata: «bonifico eseguito». È un bonifico normale, non istantaneo. Quando gli dai la bici?",
  [("Quando i soldi sono sul mio conto",1),("Subito: la schermata è la prova","Una schermata si può falsificare."),("Domani, comunque vada","Domani è il giorno in cui guardare il conto.")],
  "",""),
 nome("Pagamenti spinti e tirati","",
  [("chi ha deciso la cifra: tu",r"\A{0}\ \text{settimane}"),("chi incassa, con il tuo permesso",r"\B{8}\ \text{settimane}=8\times7=56\ \text{giorni}"),("nessun permesso",r"\C{13}\ \text{mesi}")],
  [("0","il bonifico: per riavere i soldi serve il sì di chi li ha ricevuti"),("8","l'addebito che avevi permesso: la banca te lo ridà, se lo chiedi in tempo"),("13","il pagamento mai permesso: è il limite massimo, ma avvisa subito")],"La palestra ha preso i soldi con un addebito che avevi permesso. Quindi hai 8 settimane.",
  esame=[("bonifico","credit transfer"),("addebito diretto","direct debit"),("mandato: il permesso scritto che dai a chi incassa","mandate"),("verifica del beneficiario: il controllo sul nome","verification of payee")],
  regole=dict(anno=2026,x=["Per un addebito che avevi permesso puoi chiedere il rimborso entro 8 settimane, senza spiegare perché. Non vale per gli addebiti tra aziende, detti B2B.","Per un pagamento mai permesso avvisi la banca appena te ne accorgi, e al massimo entro 13 mesi.","Se la banca sbaglia il controllo del nome e i soldi finiscono alla persona sbagliata, li rimborsa lei.","Chi riceve soldi per sbaglio deve restituirli: è l'articolo 2033 del Codice civile. Se rifiuta, però, decide un giudice, non la banca. Fino a 1.100 € puoi andare dal giudice di pace senza avvocato."],fonti=[DLGS,SEPA,IST,CC,CPC])),
 piana=d3("Hai mandato 200 € con un bonifico istantaneo alla persona sbagliata. Chi può ridarteli?",[("La persona che li ha ricevuti",1),("La banca, entro 8 settimane","Le 8 settimane valgono per gli addebiti."),("Nessuno, in nessun caso","Una strada c'è.")],
  ""),
 tosta=d3("Prima di un bonifico la banca ti avvisa: «il nome non corrisponde all'IBAN». Tu confermi lo stesso, e i soldi finiscono a un truffatore. Di regola, chi ci rimette?",[("Tu: la banca ti aveva avvisato",1),("La banca: è una truffa","La banca aveva fatto il controllo."),("Metà tu e metà la banca","La regola non divide a metà.")],
  "",""),
 fondo=[perche("Quanto vale fermarsi un minuto?",["una parte delle richieste di soldi è falsa","se è falsa, perdi tutto l'importo","se controlli, te ne accorgi sempre"],
   [(r"\text{controllare costa}\ c","una telefonata, sempre, anche quando la richiesta era vera"),(r"\text{non controllare costa}\ p\cdot S","p è la parte di richieste false: se è falsa 1 su 100, p è 0,01. S è l'importo. Il prodotto è quanto perdi in media a ogni richiesta"),(r"p\cdot S>c","conviene controllare quando perdi, in media, più di quanto costa la telefonata"),(r"p>\dfrac{c}{S}","dividi per l'importo. Più è grande, meno truffe bastano perché controllare convenga")],
   "Mettiamo che il tuo minuto valga 0,50 €, e che il bonifico sia di 800 €.\n#basta che ne sia falsa una parte così|0,50 ÷ 800|0,000625\n#cioè una richiesta ogni|1 ÷ 0,000625|1.600\nDividi 1 per quella parte, perché vuoi sapere ogni quante richieste ne capita una falsa. Basta una richiesta falsa ogni 1.600, e controllare conviene già.","Se mandi 5 € a un amico, il conto cambia.\n#la parte di richieste false che serve|0,50 ÷ 5|0,1\nÈ una richiesta su dieci. Se tra i tuoi amici le false sono di meno, la telefonata costa più di quello che rischi."),
  quandono("Quando i soldi tornano davvero","Quattro modi di perdere 300 €, e che cosa succede dopo.",
   [("Un addebito che avevi permesso, ma troppo alto","la banca te li ridà tutti, se li chiedi entro 8 settimane. Poi paghi la cifra giusta"),("Un addebito che non avevi mai permesso","la banca te li ridà, se la avvisi subito e al massimo entro 13 mesi"),("Un bonifico fatto da un ladro con il tuo telefono","la banca di regola te li ridà entro il giorno lavorativo dopo che l'hai avvisata. Non sempre, se avevi dato tu i codici a qualcuno"),("Un bonifico fatto da te, perché un truffatore ti ha convinto","quasi mai: l'ordine l'hai dato tu")],
   "Per l'ultimo caso c'è una regola europea nuova, votata il 15 dicembre 2026. Se il truffatore si finge la tua banca, la banca dovrà rimborsarti, se la avvisi e fai denuncia. Però non varrà prima della fine del 2028."),
  spiega(("Che differenza c'è tra un bonifico e un addebito diretto?",["il bonifico lo fai partire tu: è un pagamento spinto","l'addebito lo fa partire chi incassa: è un pagamento tirato"]),
   ("Perché la banca non può annullare un bonifico arrivato?",["ha eseguito un ordine che le hai dato tu","i soldi sono già sul conto di un altro: deve ridarteli lui, o un giudice glielo deve ordinare"]),
   ("Quando invece deve ridarteli?",["quando l'ordine non l'hai dato tu","quando ti ha detto che il nome corrispondeva, e non era vero"]),
   ("Fai 30 bonifici l'anno, in media da 360 €. Ogni controllo ti costa 0,60 € di tempo. Quanto spendi in controlli?",r"30\times0{,}60","18 € l'anno","È poco, rispetto a un solo bonifico finito alla persona sbagliata.\n#i controlli di un anno|30 × 0,60|18 €\n#rispetto a un bonifico medio|18 ÷ 360|5%\n#gli anni di controlli che paghi con 360 €|360 ÷ 18|20"))],
 adesso="Un bonifico parte e non torna: controllo prima.",scena=[['cronometro','10 secondi'],['telefono','conferma?',1]],
 fonti=[DLGS,SEPA,IST,CC,CPC,PSR],
 vero="Nell'app della banca cerca il limite dei bonifici istantanei. Mettilo a una cifra che non ti metterebbe nei guai, se sbagliassi.")

# ------------------------------------------------------------------ 4. se la banca fallisce
ck((220000/2-100000)*2,20000); ck((360000/3-100000)*3,60000); ck(85000+30000-100000,15000); ck(220000+50000,270000); ck(270000-200000-50000,20000); ck(100*1000,100000); ck(200*500,100000); ck(75000/500,150)
L('Ba1',4,4,
 stima("Anna e Luca hanno un conto insieme, con 220.000 €. La loro banca fallisce: non riesce più a pagare quello che deve. Un fondo ridà i soldi, fino a 100.000 € per persona.","Quanti euro restano fuori da questa garanzia?",0,220000,5000,20000,5000,"€",
  "La garanzia conta le persone, non i conti. Anna e Luca hanno 100.000 € protetti a testa.",esito="Restano fuori"),
 guarda(barre([["La metà di Anna",[[100000,'m','li ridà il fondo'],[10000,'c']],"110.000 €"],["La metà di Luca",[[100000,'m','li ridà il fondo'],[10000,'c']],"110.000 €"],["I BTP di Anna",[[50000,'a','restano suoi']],"50.000 €"]],leg=[['m','garantiti'],['c','oltre il limite'],['a','la banca li custodisce soltanto']]),None,None),
 fai('secchi',"Con un'azione sei proprietario di una piccola parte di un'azienda. Con un'obbligazione le presti dei soldi. Garantito: il fondo te lo ridà. Tuo comunque: non è mai stato della banca. A rischio: puoi perderlo, tutto o in parte.","La tua banca è fallita: per ogni cosa tocca che fine fa","",
  secchi=["Garantito","Tuo comunque","A rischio"],scene=[
   ["30.000 € sul conto corrente",0,"È un conto: il fondo te li ridà entro 7 giorni lavorativi."],
   ["45.000 € di BTP, che la banca custodisce",1,"Li hai prestati allo Stato, non alla banca. Passano a un'altra banca e restano tuoi."],
   ["10.000 € di obbligazioni della tua banca",2,"Un'obbligazione è un prestito. Questi soldi li hai prestati alla banca, e non sono un conto: il fondo non li copre."],
   ["20.000 € su un conto deposito",0,"Anche il conto deposito è garantito. Si somma al conto corrente."],
   ["2.000 € in azioni della tua banca",2,"Con le azioni sei uno dei proprietari della banca. Quando fallisce, i proprietari sono i primi a perdere."],
   ["Una collana nella cassetta di sicurezza",1,"La banca ti affittava solo lo spazio. La collana è sempre stata tua."]]),
 domanda("Da solo hai 130.000 € di risparmi, e li vuoi tutti garantiti. Come li sistemi?",[("80.000 in una banca e 50.000 in un'altra",1),("Due conti da 65.000 nella stessa banca","Nella stessa banca i conti si sommano."),("Tutti nella banca più grande che c'è","Il limite è uguale per tutte le banche.")],
  "",""),
 nome("Garanzia dei depositi","",
  [("fuori, a testa",r"\B{220.000}\div\C{2}-100.000=10.000"),("fuori, in due",r"10.000\times\C{2}=\A{20.000}"),("con le lettere",r"\A{F}=\left(\dfrac{\B{D}}{\C{n}}-L\right)\times\C{n}")],
  [("F","quello che resta fuori. Se viene sotto zero, non resta fuori niente"),("D","i soldi sul conto"),("n","quante persone hanno quel conto"),("L","il limite per ogni persona: 100.000 €")],conto="Restano fuori",
  esame=[("garanzia dei depositi","deposit insurance"),("conto cointestato: di più persone insieme","joint account"),("corsa agli sportelli: tutti ritirano insieme","bank run"),("azzardo morale: chi è protetto dalle perdite sta meno attento ai rischi","moral hazard")],
  regole=dict(anno=2026,x=["Sono garantiti conti correnti, conti deposito e libretti di risparmio, fino a 100.000 € per persona e per banca. Il fondo paga entro 7 giorni lavorativi dall'inizio della liquidazione, cioè da quando la banca viene chiusa.","Un conto di più persone si divide in parti uguali, se il contratto non dice altro. La tua parte si somma agli altri conti che hai in quella banca.","I soldi arrivati a una persona dalla vendita di un'abitazione sono protetti anche oltre il limite, per nove mesi da quando arrivano.","Una direttiva europea del 2026 cambia alcune di queste regole. L'Italia ha tempo fino a maggio 2028 per adeguarsi."],fonti=[FITD,TUB96,DIR804])),
 piana=d3("Nella stessa banca hai 85.000 € sul conto e 30.000 su un conto deposito. Sei da solo. Quanto resta fuori dalla garanzia?",[("15.000 €",1),("Niente, ognuno è sotto i 100.000","Nella stessa banca si sommano."),("30.000 €","Si guarda la somma, non un conto alla volta.")],""),
 tosta=d3("Due mesi fa hai venduto casa tua, e i 300.000 € sono arrivati sul conto. Adesso la banca fallisce. Quanto è garantito?",[("Tutto: sono arrivati da meno di nove mesi",1),("100.000 €, come sempre","Per i soldi di una casa venduta c'è un'eccezione."),("200.000 €, se la casa era di due persone","Conta di chi è il conto adesso.")],
  "",""),
 fondo=[perche("Perché la garanzia serve anche se non paga mai?",["100 persone hanno messo in banca 1.000 € a testa","con quei soldi la banca ha fatto prestiti. Se aspetta la scadenza incassa 110.000 €","se deve venderli oggi, di fretta, ne ricava 80.000"],
   [(r"\text{se aspettano tutti: }110.000>100.000","la banca incassa più di quello che deve. È sana, e i soldi bastano per ognuno"),(r"\text{se ritirano tutti: }80.000<100.000","vendere di fretta costa. Adesso i soldi non bastano per tutti"),(r"\text{chi arriva tardi}\to0","quindi, se penso che gli altri ritirino, mi conviene ritirare per primo. Così può fallire anche una banca sana"),(r"\text{con la garanzia}\to1.000\text{ comunque}","chi aspetta non rischia più niente. Nessuno corre, e la banca resta sana")],
   "Immagina 200 persone con 500 € a testa in un'altra banca, che vendendo di fretta ricava 75.000 €. Dividi per 500, per sapere quante persone riesce a pagare.\n#la banca deve|200 × 500|100.000 €\n#quanti riesce a pagare|75.000 ÷ 500|150 persone\n#quanti restano senza|200 − 150|50 persone\nCon la garanzia, in questo modello, nessuno corre, e il fondo non spende un euro.","Se quasi tutti i soldi superano il limite, la garanzia non calma nessuno. È il caso qui sotto."),
  quandono("Quando la garanzia non basta","Marzo 2023, Stati Uniti: Silicon Valley Bank. Circa il 94% dei depositi non era garantito. In un giorno i clienti ritirarono più di 40 miliardi di dollari, e il giorno dopo la banca fu chiusa. Servì una decisione straordinaria per proteggere tutti. Ecco altri tre casi da conoscere.",
   [("Una banca di un altro paese dell'Unione europea","il limite è lo stesso, ma paga il fondo di quel paese"),("Un'app di pagamenti che non è una banca","nessun fondo ti rimborsa: i tuoi soldi devono stare separati da quelli dell'azienda"),("Un fondo comune, comprato in banca","non è un fondo di garanzia: raccoglie i soldi di tante persone e li investe. È separato dalla banca: se lei fallisce, resta di chi l'ha comprato")],
   "La garanzia ha anche un difetto. Se i clienti sono protetti, guardano meno come lavora la banca. Anche per questo le banche sono controllate dalla Banca d'Italia e dalla Banca centrale europea."),
  spiega(("Che cosa copre la garanzia dei depositi?",["conti correnti, conti deposito e libretti","fino a 100.000 € per persona e per banca"]),
   ("Perché i titoli in custodia non c'entrano?",["sono tuoi, la banca li custodisce soltanto","a doverti i soldi è chi li ha emessi, per esempio lo Stato"]),
   ("In che ordine si perde, se la banca fallisce?",["prima chi ha le sue azioni, poi chi ha le sue obbligazioni","dopo di loro, la parte dei conti oltre i 100.000 € a testa"]),
   ("Tre fratelli hanno un conto insieme, con 360.000 €. Quanto resta fuori?",r"\left(\dfrac{360.000}{3}-100.000\right)\times3","60.000 €","Prima dividi per le persone, poi togli il limite di ognuno.\n#a testa|360.000 ÷ 3|120.000 €\n#oltre il limite, a testa|120.000 − 100.000|20.000 €\n#in tre|20.000 × 3|60.000 €"))],
 adesso="Fino a 100.000 € a testa sono protetti, e i titoli restano miei.",scena=[['cassaforte','220.000 €'],['ombrello','quanto copre?',1]],
 fonti=[FITD,TUB96,DIR804,CRISI,SVB,SVB2,GAO],
 vero="Somma quello che hai nella stessa banca: conto, conto deposito, libretto. Confrontalo con il limite di 100.000 €.")

# ---- l'ingresso del capitolo
racconto('Ba1',4,"Lo stipendio di Marco è arrivato in banca e sembra fermo lì. Rally guarda il caveau, la stanza blindata dei soldi. È sicuro che un conto gratis non costi niente, e che lì dentro sia tutto protetto.",
 ["sommare tutto quello che costa un conto","capire perché il saldo e i soldi che puoi usare sono diversi","sapere che cosa rischi se sbagli un bonifico, o se la banca fallisce"])
