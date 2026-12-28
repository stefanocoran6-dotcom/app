"""Ba1, capitolo 2, «Entrate e uscite». La bottega. I Riva: 1.600 € al mese e un quaderno dei conti.
Le spiegazioni, i perché delle risposte e i passaggi stanno in chiare/ba1_2.py: qui i posti vuoti "" li riempie lui.
DA RIGUARDARE: ogni dicembre la commissione media sui conti sotto zero (indagine della Banca d'Italia); ogni gennaio la NASpI. Lezione 5: media e mediana della ricchezza (conti distributivi della Banca d'Italia, ogni tre mesi). Lezione 6: le regole su recesso e disdetta online (dicembre 2026: l'Europa ne discute di nuove)."""
from scrivi import *
COSTI=("Banca d'Italia, «Indagine sul costo dei conti correnti nel 2025», 22 dicembre 2026","https://www.bancaditalia.it/pubblicazioni/indagine-costo-cc/indagine-costo-cc-2026/index.html")
AGI=("AGI, «Bankitalia, cala il costo medio dei conti correnti», 22 dicembre 2026","https://www.agi.it/economia/news/2026-12-22/conti-correnti-costo-bankitalia-40566062/")
SCONFINI=("Banca d'Italia, orientamenti su «Remunerazione di affidamenti e sconfinamenti» (articolo 117-bis del Testo unico bancario, decreto 644 del 2012)","https://www.bancaditalia.it/compiti/vigilanza/normativa/orientamenti-vigilanza/Remunerazione-affidamenti-e-sconfinamenti.pdf")
NASPI13=("INPS, «NASpI: nuovo requisito contributivo», giugno 2025","https://www.inps.it/it/it/inps-comunica/notizie/dettaglio-news-page.news.2025.06.naspi-nuovo-requisito-contributivo.html")
NASPI=("INPS, «NASpI: indennità mensile di disoccupazione»","https://www.inps.it/it/it/dettaglio-scheda.it.schede-servizio-strumento.schede-servizi.50593.naspi-indennit-mensile-di-disoccupazione.html")
CONSOB=("Consob, educazione finanziaria, «La pianificazione finanziaria»","https://www.consob.it/web/investor-education/la-pianificazione-finanziaria")
EDUFIN=("Banca d'Italia, L'economia per tutti, «Risparmiare e pianificare»","https://economiapertutti.bancaditalia.it/notizie-e-rubriche/notizie/risparmiare-e-pianificare-l-importanza-della-prevenzione-per-far-fronte-agli-eventi-inattesi-della-vita-e-agli-shock-finanziari/")
RINNOVO=("Legge 30 dicembre 2023, n. 214, articolo 14: nuovo articolo 65-bis del Codice del consumo","https://www.gazzettaufficiale.it/atto/serie_generale/caricaArticolo?art.versione=1&art.idGruppo=3&art.flagTipoArticolo=0&art.codiceRedazionale=23G00220&art.idArticolo=14&art.idSottoArticolo=1&art.idSottoArticolo1=10&art.dataPubblicazioneGazzetta=2023-12-30&art.progressivo=0")

# le fonti delle lezioni 5 e 6, tutte riviste a dicembre 2026
CONTIDIST=("Banca d'Italia, «Conti distributivi sulla ricchezza delle famiglie italiane», quarto trimestre 2025","https://www.bancaditalia.it/media/notizia/conti-distributivi-sulla-ricchezza-delle-famiglie-italiane-statistiche-aggiornate-al-quarto-trimestre-del-2025/")
TRIM26=("QuiFinanza, media e mediana all'inizio del 2026, sui conti distributivi della Banca d'Italia","https://quifinanza.it/economia/finanza/ricchezza-italia-media-451mila-mediana-178mila/1012971/")
IBF22=("Banca d'Italia, «Indagine sui bilanci delle famiglie italiane» sull'anno 2022, ottobre 2024","https://www.bancaditalia.it/pubblicazioni/indagine-famiglie/bil-fam2022/index.html")
MIAN=("Mian, Rao e Sufi, «Household Balance Sheets, Consumption, and the Economic Slump», Quarterly Journal of Economics, 2013","https://ideas.repec.org/a/oup/qjecon/v128y2013i4p1687-1726.html")
RECEDERE=("Decreto legislativo 31 dicembre 2025, n. 209: nuovo articolo 54-bis del Codice del consumo, su Normattiva","https://www.normattiva.it/eli/id/2026/01/08/26G00002/CONSOLIDATED/")
RECEDERE2=("Altroconsumo, «Diritto di recesso: le novità»: il tasto per recedere, dal 19 giugno 2026","https://www.altroconsumo.it/vita-privata-famiglia/servizi-e-contratti/news/novita-diritto-recesso-online")
ECCEZIONI=("Ministero delle Imprese, «Diritto di recesso: domande frequenti», sugli articoli 57 e 59 del Codice del consumo","https://www.mimit.gov.it/it/assistenza/domande-frequenti/diritto-di-recesso-domande-frequenti-faq")
ECCEZIONI2=("Articolo 59 del Codice del consumo, le eccezioni al recesso, su Brocardi","https://brocardi.it/codice-del-consumo/parte-iii/titolo-iii/capo-i/sezione-ii/art59.html")
SOFATUTOR=("Corte di giustizia dell'Unione europea, causa C-565/22, 5 ottobre 2023: prova gratis e diritto di recesso","https://curia.europa.eu/jcms/upload/docs/application/pdf/2023-10/cp230154en.pdf")
ADDEBITI=("Banca d'Italia, domande frequenti sui pagamenti","https://www.bancaditalia.it/compiti/tutela-educazione/avvisi-comunicazioni/faq-pagamenti/index.html")
ADDEBITI2=("Centro tutela consumatori utenti, sugli addebiti diretti: 8 settimane e 13 mesi","https://www.consumer.bz.it/it/print/pdf/node/16136")
EINAV=("Einav, Klopack e Mahoney, «Selling Subscriptions», American Economic Review, maggio 2025","https://www.aeaweb.org/doi/10.1257/aer.20231612")
EINAV23=("La prima versione dello stesso studio, NBER 31547, 2023","https://www.nber.org/papers/w31547")

# ------------------------------------------------------------------ 1. la leva delle spese
ck(1600-1440,160); ck(1760-1440,320); ck(500+10+250+90,850); ck(600/12+240/12,70)
L('Ba1',2,1,
 scommetti("Ai Riva entrano 1.600 € al mese. Ne spendono 1.440 e ne mettono via 160. A dicembre entra il 10% in più, e le spese restano uguali.",
  "Quanto mettono via a dicembre?",["176 €, il 10% in più","240 €, la metà in più","320 €, il doppio"],2,
  "Entrano 160 € in più, e nessuna spesa cresce. Quindi finiscono tutti nel risparmio.",esito="Mettono via"),
 guarda(barre([["Mese normale: 1.600 €",[[1440,'c','spese 1.440 €'],[160,'m']],"restano 160 €"],["Dicembre: 1.760 €",[[1440,'c','spese 1.440 €'],[160,'m'],[160,'g']],"restano 320 €"],["Mese magro: 1.440 €",[[1440,'c','spese 1.440 €'],[160,'n']],"restano 0 €"]],max=1760,leg=[['c','le spese'],['m','il risparmio di sempre'],['g','160 € entrati in più'],['n','160 € che mancano']]),None,None),
 fai('secchi',"","","",
  secchi=["Fissa","Variabile","Una volta l'anno"],scene=[
   ["Affitto, 500 € al mese",0,"È uguale tutti i mesi. Per abbassarlo devi cambiare casa."],
   ["Supermercato, circa 250 € al mese",1,"Cambia ogni mese. Puoi spendere un po' meno, ma non zero."],
   ["Assicurazione dell'auto, 600 € a marzo",2,"Si paga una volta sola, tutta insieme. Conviene prepararsi un po' ogni mese."],
   ["Abbonamento del telefono, 10 € al mese",0,"È uguale tutti i mesi. Puoi disdirlo, ma finché ce l'hai costa sempre 10 €."],
   ["Cene fuori, circa 90 € al mese",1,"Cambia ogni mese, ed è la più facile da ridurre."],
   ["Regali di Natale, 240 €",2,"Arrivano solo a dicembre. Però lo sai già da gennaio."]]),
 domanda("Due famiglie prendono 2.000 € al mese e ne mettono via 200. La prima ha 1.700 € di spese fisse, la seconda 900. Un mese entrano 400 € in meno. Chi è costretta a spendere più di quello che entra?",
  [("Solo la prima",1),("Tutte e due: ne risparmiano 200 e ne mancano 400",""),("Nessuna delle due, se stanno attente","")],"",""),
 nome("Leva delle spese","",
  [("a dicembre",r"\A{320}=\B{1.760}-\C{1.440}"),("quanto risparmi, con le lettere",r"\A{R}=\B{E}-\C{U}"),("di quante volte si ingrandisce",r"\B{1.600}\div\A{160}=10")],
  [("R","quello che resta, cioè il risparmio"),("E","quello che entra nel mese"),("U","quello che esce nel mese")],
  "Con quel 10, ogni 1% in più che entra diventa il 10% in più di risparmio.",
  esame=[("costi fissi e costi variabili","fixed costs and variable costs"),("leva operativa: i costi fermi ingrandiscono i cambi","operating leverage"),("grado di leva operativa: quel 10, per un'azienda con tutti i costi fissi","degree of operating leverage"),("elasticità: di quanto cambia, in percentuale, una cosa se un'altra cambia dell'1%","elasticity")]),
 piana=d3("Entrano 1.200 €, ne escono 900. Il mese dopo entra il 5% in meno, cioè 1.140 €. Ne escono ancora 900. Quanto resta?",
  [("240 €",1),("285 €, il 5% in meno",""),("300 €, come prima","")],"",""),
 tosta=d3("Un mese le entrate calano del 10%, e le spese non si muovono. Vuoi che il risparmio al massimo si dimezzi. Quanta parte delle entrate devi mettere via, almeno, in un mese normale?",
  [("Il 20%",1),("Il 15%",""),("Il 5%","")],"",""),
 fondo=[perche("Di quanto si ingrandisce il calo?",["le spese restano ferme quando cambiano le entrate","tutto quello che non spendi lo metti via"],
   [(r"R=E-U","il risparmio è la differenza tra entrate e uscite"),(r"\Delta R=\Delta E","\\(\\Delta\\) vuol dire «quanto cambia». Se le uscite stanno ferme, ogni euro in meno che entra è un euro in meno che resta"),
    (r"\dfrac{\Delta R}{R}=\dfrac{\Delta E}{R}","per avere una percentuale dividi per il risparmio di partenza"),(r"\dfrac{\Delta R}{R}=\dfrac{E}{R}\cdot\dfrac{\Delta E}{E}","moltiplichi e dividi per le entrate. Il primo pezzo, E diviso R, è il numero che ingrandisce")],
   "Immagina 3.000 € di entrate, 2.400 di spese e un calo del 5%.\n#il risparmio, prima|3.000 − 2.400|600 €\n#entrano in meno|3.000 × 5%|150 €\n#il risparmio, dopo|600 − 150|450 €\n#è sceso del|150 ÷ 600|25%\n#con la formula|3.000 ÷ 600 × 5%|25%",
   "Se non spendi niente, R è uguale a E: quel numero è 1, e il risparmio cala quanto le entrate. Se parti da un risparmio di zero la percentuale non esiste, perché dovresti dividere per zero."),
  quandono("Se anche le spese si muovono","Con 100 € le percentuali si leggono subito. Immagina che entrino 100 €, che ne escano 75 e che ne restino 25. Poi le entrate calano del 10%.",
   [("Le spese restano ferme","#entrano|100 − 100 × 10%|90 €\n#restano|90 − 75|15 €\n#il risparmio cala del|(25 − 15) ÷ 25|40%"),("Calano del 10% anche 50 € di spese","#entrano|100 − 100 × 10%|90 €\n#escono|75 − 50 × 10%|70 €\n#restano|90 − 70|20 €\n#il risparmio cala del|(25 − 20) ÷ 25|20%"),("Calano del 10% tutte le spese","#entrano|100 − 100 × 10%|90 €\n#escono|75 − 75 × 10%|67,50 €\n#restano|90 − 67,50|22,50 €\n#il risparmio cala del|(25 − 22,50) ÷ 25|10%")],
   "Vale anche per le aziende. Se i costi sono quasi tutti fissi, un piccolo calo delle vendite diventa un grande calo dell'utile, cioè di quello che resta dopo i costi. Si chiama leva operativa.\n«Fissa» vuol dire ferma per qualche mese. In un anno puoi cambiare casa, o contratto del telefono: su tempi lunghi quasi tutte le spese si muovono."),
  spiega(("Che cosa vuol dire che le spese fanno da leva?",["restano ferme quando le entrate cambiano","un piccolo cambio di quello che entra diventa grande su quello che resta"]),
   ("Perché il risparmio cala più delle entrate?",["ogni euro perso manca tutto dal risparmio","il risparmio è molto più piccolo delle entrate: in percentuale lo stesso euro pesa di più"]),
   ("Quando il risparmio cala solo quanto le entrate?",["quando anche le spese calano della stessa percentuale","per esempio se spendi sempre metà di quello che entra"]),
   ("Entrano 2.500 €, ne metti via 500. Le spese non si muovono. Se le entrate calano del 4%, di quanto cala il risparmio?",r"\dfrac{2.500}{500}\times4\%","Del 20%","Ecco come si fa.\n#entrano in meno|2.500 × 4%|100 €\n#sul risparmio di prima|100 ÷ 500|20%\n#con la formula|2.500 ÷ 500 × 4%|20%\n#il risparmio adesso|500 − 100|400 €"))],
 adesso="Se le spese stanno ferme, basta un piccolo calo per azzerare il risparmio.",scena=[['barattoli','le spese del mese'],['salvadanaio','160 €',1]],
 vero="Apri i movimenti del mese scorso e somma le spese che domani mattina non potresti toccare. Poi dividile per quello che ti è entrato: è la parte che un mese magro non può ridurre.")

# ------------------------------------------------------------------ 2. la liquidità
ck(500+200-1100,-400); ck(-400+5*200,600); ck(900/200,4.5)
b=[400]  # l'anno dell'esercizio, con tutte le spese rimandate: non va mai sotto, neanche dopo aprile
for esce in (350,0,0,350,0,850,0,600): b.append(b[-1]+250-esce)
assert b==[400,300,550,800,700,950,350,600,250],b
S0=[150,-800,300,-100]; ck(-min(sum(S0[:i]) for i in range(1,5)),650)
L('Ba1',2,2,
 stima("Un anno dopo i Riva spendono un po' meno. Entrano 1.600 € al mese e ne escono 1.400, quindi ne avanzano 200. A fine gennaio sul conto ci sono 500 €. A febbraio, però, devono pagare anche l'assicurazione dell'auto: 1.100 €.",
  "Quanti mesi servono, dopo febbraio, per rivedere almeno 500 € sul conto?",0,12,1,5,1,"mesi",
  "A fine febbraio il conto è a −400 €. Una spesa sola, e ci vogliono cinque mesi per tornare dov'erano.",esito="Ne servono"),
 guarda(fig('colonne',x=["gen","feb","mar","apr","mag","giu","lug"],s=[["","g",[500,0,0,0,0,0,0]],["","m",[0,-400,-200,0,200,400,600]]],et='e0',max=760,linea=[500,"500 €: la partenza"],lab="Quanto c'è sul conto alla fine di ogni mese, da gennaio a luglio"),None,None),
 fai('simula',"","","",
  simula=dict(stato=dict(c=150,a=0,g=0,v=0),mostra=[["Sul conto","c","e0"]],fig=dict(v="c",u="e0",min=-150,max=850),cade=["c<0","Sei sotto zero. Da qui paghi interessi, e la banca può anche rifiutare un pagamento. Che cosa potevi spostare?"],ok="c>=0",no="Sei sotto zero.",turni=[
   dict(t="Gennaio",b="gen",prima=dict(c="c+250"),x="A febbraio arriva il conguaglio del condominio, cioè le spese dell'anno ancora da pagare: 700 €. Che cosa fai?",opz=[["Pago tutto a febbraio",dict(a="700"),"A febbraio usciranno 700 €."],["Chiedo due rate: febbraio e maggio",dict(a="350"),"Accettano. Due rate da 350 €, senza costi in più."]]),
   dict(t="Febbraio",b="feb",prima=dict(c="c+250-a"),x="Il telefono funziona, ma è vecchio. Quello nuovo costa 600 €.",opz=[["Lo compro a marzo",dict(g="600"),"A marzo usciranno 600 €."],["Tengo il vecchio fino a settembre",dict(g="0"),"I 600 € usciranno a settembre."]]),
   dict(t="Marzo",b="mar",prima=dict(c="c+250-g"),x="Prenoti la casa delle vacanze: 850 €. Quando la paghi?",opz=[["Tutta ad aprile",dict(v="850"),"Ad aprile usciranno 850 €."],["Chiedo di pagarla a luglio",dict(v="0"),"Il proprietario accetta: pagherai a luglio."]]),
   dict(t="Aprile",b="apr",prima=dict(c="c+250-v"),x="Un amico ti chiede 300 € fino a giugno. Sul conto hai {c|e0}.",opz=[["Glieli presto",dict(c="c-300"),"Te ne restano {c|e0}. A maggio paghi la seconda rata, 350 €: ci stai."],["Questo mese non posso",dict(c="c"),"Sul conto restano {c|e0}."]])])),
 domanda("Un negozio chiude ogni anno in utile, cioè le vendite superano i costi. Paga dopo 30 giorni i fornitori, cioè chi gli vende la merce. I clienti pagano lui dopo 90. Che cosa gli può succedere?",
  [("Restare senza soldi proprio mentre guadagna",1),("Niente, perché è in utile",""),("Avere problemi solo se perde clienti","")],"",""),
 nome("Liquidità","",
  [("febbraio, prima della spesa",r"\B{500}+\C{200}=700"),("febbraio, dopo la spesa",r"\A{-400}=700-\D{1.100}"),("tutto insieme, con le lettere",r"\A{S}=\B{P}+\C{A}-\D{X}")],
  [("S","il saldo alla fine di questo mese"),("P","il saldo alla fine del mese prima"),("A","quello che avanza nel mese: entrate meno uscite di sempre"),("X","la spesa grossa di quel mese, se c'è")],conto="Ne servono",
  esame=[("liquidità: avere i soldi nel giorno in cui servono","liquidity"),("solvibilità: avere, in tutto, più di quello che devi","solvency"),("flusso di cassa: i soldi che entrano meno quelli che escono","cash flow"),("fabbisogno di cassa: quanto manca nel momento peggiore","peak funding requirement")],
  regole=dict(anno=2026,x=["Se il conto va sotto zero senza un accordo, la banca può chiedere due cose. Una sono gli interessi. L'altra è una commissione, detta di istruttoria veloce: nel 2025 è stata in media di 16,40 € per volta.","Un consumatore non paga la commissione se è sotto di 500 € al massimo, e per non più di sette giorni di fila. Questo vale una volta ogni trimestre, cioè ogni tre mesi."],fonti=[COSTI,AGI,SCONFINI])),
 piana=d3("Sul conto hai 300 €. Domani esce una bolletta da 350 €, dopodomani entrano 800 €. Quanto c'è domani sera?",
  [("−50 €",1),("750 €",""),("300 €, si compensano","")],"",""),
 tosta=d3("In un anno entrano 24.000 € e ne escono 24.000, divisi in dodici mesi uguali. Le entrate arrivano l'ultimo giorno del mese, le uscite partono il primo. Quanto deve esserci sul conto il 1° gennaio, prima di pagare, per non andare mai sotto?",
  [("2.000 €",1),("Zero: entrate e uscite sono uguali",""),("24.000 €","")],"",""),
 fondo=[perche("Quanto serve avere all'inizio?",["sai già quanto entra e quanto esce ogni mese","nessuno ti presta niente","in ogni mese i soldi entrano prima di uscire. Se escono prima, serve anche la spesa di quel mese"],
   [(r"S_t=S_0+\sum_{k=1}^{t}(E_k-U_k)","\\(S_t\\) è il saldo dopo t mesi: è quello di partenza, più tutte le entrate e meno tutte le uscite fin qui. \\(\\sum\\) vuol dire «somma, un mese alla volta»: \\(E_k\\) entra nel mese k, \\(U_k\\) esce"),(r"S_t\ge0\quad\text{ogni mese}","non basta l'ultimo mese: deve reggere in tutti"),
    (r"S_0\ge-\sum_{k=1}^{t}(E_k-U_k)","porti la somma dall'altra parte: ogni mese chiede il suo minimo"),(r"S_0^{*}=\max_t\Big[-\sum_{k=1}^{t}(E_k-U_k)\Big]","devi accontentarli tutti, quindi vince il mese che chiede di più. È il fabbisogno")],
   "Mettiamo che in quattro mesi i movimenti siano +150, −800, +300 e −100 €. Sommali partendo da zero.\n#dopo il primo mese|0 + 150|150 €\n#dopo il secondo|150 − 800|−650 €\n#dopo il terzo|−650 + 300|−350 €\n#dopo il quarto|−350 − 100|−450 €\nIl punto più basso è −650 €: all'inizio ne servono 650. La prova, partendo da lì:\n#dopo il primo mese|650 + 150|800 €\n#dopo il secondo|800 − 800|0 €",
   "Se ogni mese entra più di quello che esce, nessuna somma è negativa: la formula dà un numero sotto zero, e puoi partire anche senza niente."),
  quandono("Avere abbastanza e averli oggi sono due cose","Tre famiglie. Solo l'ultima è tranquilla per tutti e due i motivi.",
   [("Avanza 200 € al mese, ma a febbraio è a −400 €","è solvibile, cioè in tutto ha più di quello che deve. Ma a febbraio le manca la liquidità"),("Ogni mese perde 100 €, e ne ha 5.000 da parte","ha liquidità, cioè i soldi per pagare oggi. Ma non per sempre\n#finisce dopo|5.000 ÷ 100|50 mesi"),("Avanza ogni mese, e divide per dodici le spese grosse","ha tutte e due: è solvibile, e ha i soldi nel giorno in cui servono")],
   "Succede anche alle banche. Una banca può avere prestiti che valgono più di quello che deve ai clienti, e non avere contanti il giorno in cui tutti vengono a prelevare."),
  spiega(("Che differenza c'è tra averne abbastanza e averli al momento giusto?",["abbastanza riguarda tutto l'anno","al momento giusto riguarda il giorno peggiore"]),
   ("Perché spostare una data può salvarti senza farti spendere meno?",["la somma delle spese resta la stessa","il punto più basso del conto si alza"]),
   ("Quando spostare le date non basta?",["quando ogni mese esce più di quello che entra","prima o poi finisce anche la riserva"]),
   ("Parti da 800 €. Per tre mesi i movimenti sono +100, −1.000 e +300 €. Qual è il mese peggiore?",r"800+100-1.000","Il secondo: −100 €","Un mese alla volta.\n#dopo il primo mese|800 + 100|900 €\n#dopo il secondo|900 − 1.000|−100 €\n#dopo il terzo|−100 + 300|200 €\nAlla fine hai 200 €. Eppure in mezzo eri sotto."))],
 adesso="Conta il giorno peggiore, non il totale dell'anno.",scena=[['calendario','febbraio'],['polizza','1.100 €',1]],serve="Ba1.2.1",
 fonti=[COSTI,AGI,SCONFINI],
 vero="Scrivi le tre spese più grosse dei prossimi dodici mesi, ognuna con il suo mese. Ce n'è uno in cui cadono insieme?")

# ------------------------------------------------------------------ 3. la riserva
ck(4200/950,4.42); ck(4200/1050,4); ck(4200/1000,4.2); ck(4200/800,5.25); ck(3600*(1-1/1.02),70.59); ck(7200*(1-1/1.02),141.18); ck(14400*(1-1/1.02),282.35)
mesi=lambda n,k:[[1,k,str(i+1)] for i in range(n)]
L('Ba1',2,3,
 scommetti("Sara prende 3.000 € al mese e ne ha 9.000 da parte. Luca ne prende 1.500 e ne ha 6.000. Perdono il lavoro lo stesso giorno, e non hanno altri soldi.",
  "Chi va avanti più a lungo?",["Sara: ha più soldi","Luca: ha quattro stipendi, Sara tre","Con questi numeri non si può dire"],2,
  "Manca il numero che conta: quanto spendono ogni mese."),
 guarda(barre([["Sara: ne spende 3.000 al mese",mesi(3,'a'),"3 mesi"],["Luca: ne spende 1.000 al mese",mesi(6,'m'),"6 mesi"],["Sara, se ne spende 1.000",mesi(9,'g'),"9 mesi"]],max=9),None,None),
 fai('leva',"","","",
  leva=dict(comandi=[dict(id='a',nome="Auto e benzina, 250 €",opz=[["la tengo",250],["la fermo",0]],da=250),dict(id='c',nome="Cene e uscite, 200 €",opz=[["le tengo",200],["le fermo",0]],da=200),dict(id='v',nome="Vestiti e abbonamenti, 150 €",opz=[["li tengo",150],["li fermo",0]],da=150)],
   calc=dict(s="800+a+c+v",m="4200/s"),val=[["Spendi al mese","s","e0"],["La riserva dura","m","n1"]],ok="m>4.001",a=dict(a=0,c=0,v=150),
   fig=barre([["Prima",[[3,'n']],"3 mesi"],["Adesso",[["m",'m']],"{m|n1} mesi"]],max=6))),
 domanda("Vuoi una riserva da cinque mesi. Oggi spendi 1.700 € al mese, ma in un'emergenza sapresti scendere a 1.300. Quanto ti serve da parte?",
  [("6.500 €",1),("8.500 €",""),("Cinque stipendi","")],"",""),
 nome("Fondo di emergenza","",
  [("Luca, con i numeri",r"\A{6}=\B{6.000}\div\C{1.000}"),("con le lettere",r"\A{T}=\B{R}\div\C{s}")],
  [("T","per quanti mesi bastano i soldi"),("R","la riserva, cioè quanto hai da parte"),("s","quanto spendi in un mese di emergenza")],"Lo stipendio non compare. Per questo sapere quanto prendevano Sara e Luca non bastava.",
  esame=[("fondo di emergenza","emergency fund"),("risparmio precauzionale: mettere via per gli imprevisti","precautionary saving"),("autonomia di cassa: per quanti mesi bastano i soldi, per un'azienda","cash runway")],
  regole=dict(anno=2026,x=["Chi perde il lavoro senza volerlo può avere un'indennità di disoccupazione, la NASpI. Vale per chi ha un contratto da dipendente. Di solito non spetta a chi dà le dimissioni. Servono almeno 13 settimane di contributi negli ultimi quattro anni: sono i versamenti all'INPS legati al tuo lavoro.","Se però nei dodici mesi prima hai dato le dimissioni da un posto fisso, di solito le 13 settimane si contano solo da quelle dimissioni in poi.","Dura al massimo la metà delle settimane con contributi degli ultimi quattro anni, e mai più di due anni.","Dal sesto mese scende ogni mese: ogni volta è il 3% in meno del mese prima. Per chi ha già 55 anni quando la chiede, scende dall'ottavo."],fonti=[NASPI,NASPI13])),
 piana=d3("Hai 2.400 € da parte e spendi 800 € al mese. Per quanti mesi bastano?",
  [("3",1),("2, al terzo sei già a zero",""),("Dipende da quanto guadagnavi","")],"",""),
 tosta=d3("Perdi il lavoro. Per un anno lo Stato ti dà un'indennità di disoccupazione. Qui contala sempre uguale: 1.000 € al mese. Ne spendi 1.300 al mese e ne hai 1.500 da parte. Per quanti mesi riesci a pagare tutte le spese?",
  [("5 mesi",1),("Poco più di un mese",""),("Finché dura l'indennità, qualunque sia","")],"",""),
 fondo=[perche("E se qualcosa entra ancora?",["ogni mese spendi la stessa cifra","quello che entra è più basso, ma sempre uguale","la riserva resta ferma sul conto, senza interessi"],
   [(r"R_1=R-(s-e)","dopo un mese la riserva scende di quanto le spese s superano le entrate e"),(r"R_T=R-T\,(s-e)","ogni mese succede lo stesso, T volte"),(r"R_T=0","ti fermi quando la riserva è finita"),(r"T=\dfrac{R}{s-e}","ricavi quanti mesi sono passati")],
   "Immagina 5.400 € da parte, 1.500 di spese e 600 di entrate al mese.\n#ogni mese escono dalla riserva|1.500 − 600|900 €\n#durano|5.400 ÷ 900|6 mesi\n#la prova: in sei mesi escono|900 × 6|5.400 €","Se non entra niente, e è zero: torna la divisione di prima. Se le entrate arrivano alle spese il divisore diventa zero, e la riserva non finisce mai. Nel modello tutto resta uguale: nella vita vera le spese e l'indennità cambiano."),
  quandono("Una riserva più grande costa qualcosa","I soldi fermi comprano sempre meno. Mettiamo che i prezzi salgano del 2% l'anno, che tu spenda 1.200 € al mese e che il conto non renda niente. Quello che oggi costa 1 € tra un anno costerà 1,02 €: 1 + 2%. Dividi per 1,02 e vedi quanto compri con gli stessi soldi.",
   [("Tre mesi da 1.200 €, prezzi +2%","#da parte|1.200 × 3|3.600 €\n#tra un anno comprano come|3.600 ÷ 1,02|3.529 €\n#perdi|3.600 − 3.529|71 €"),("Sei mesi da 1.200 €, prezzi +2%","#da parte|1.200 × 6|7.200 €\n#tra un anno comprano come|7.200 ÷ 1,02|7.059 €\n#perdi|7.200 − 7.059|141 €"),("Dodici mesi da 1.200 €, prezzi +2%","#da parte|1.200 × 12|14.400 €\n#tra un anno comprano come|14.400 ÷ 1,02|14.118 €\n#perdi|14.400 − 14.118|282 €")],
   "Quanti mesi tenere? La Consob consiglia di arrivare, un po' alla volta, fino a sei volte le spese di un mese. Il Comitato per l'educazione finanziaria indica una soglia minima: almeno un mese.\nPiù le tue entrate sono incerte, più mesi servono. Con due stipendi in casa ne servono meno, perché è difficile perderli insieme."),
  spiega(("Che cos'è un fondo di emergenza?",["soldi per i mesi senza entrate e per gli imprevisti","si misura in mesi di spese"]),
   ("Perché lo stipendio non serve per calcolarlo?",["quando usi la riserva, lo stipendio non c'è","la riserva paga le spese, e scende di quanto spendi"]),
   ("Quando conviene tenerne meno?",["quando in casa ci sono due entrate","perché i soldi fermi perdono valore"]),
   ("Hai 10.000 € da parte. In emergenza ne usciranno 1.600 al mese e ne entreranno 600. Quanti mesi reggi?",r"\dfrac{10.000}{1.600-600}","10 mesi","Guarda quanto esce dalla riserva.\n#ogni mese|1.600 − 600|1.000 €\n#durano|10.000 ÷ 1.000|10 mesi\n#se non entrasse niente|10.000 ÷ 1.600|6,25 mesi"))],
 adesso="La riserva si misura in mesi di spese, non di stipendio.",scena=[['salvadanaio','la riserva'],['clessidra','quanti mesi?',1]],serve="Ba1.1.1",
 fonti=[NASPI,NASPI13,CONSOB,EDUFIN],
 vero="Somma solo le spese che non potresti fermare. Poi dividi quello che hai da parte per quella cifra: quanti mesi sono?")

# ------------------------------------------------------------------ 4. il pareggio
ck(12*va(.035,11),108.02); ck(1.035**12-1,.511,.0005); ck(35/1.75,20)
ck(10*va(.0162,11),100,.03); ck(1.0162**12-1,.213,.0005); ck((72-9*6)*2,36); ck(9*12-72,36)
for m in(180,144,156,120): assert m>100 and m*5/12<=100  # nella trattativa servono i mesi indietro: gli sconti da soli non bastano
L('Ba1',2,4,
 stima("La palestra costa 12 € al mese, e smetti quando vuoi. Oppure paghi subito 120 € per tutto l'anno. Se smetti prima, però, non ti ridanno niente.","Dopo quanti mesi hai speso uguale nei due modi?",1,12,1,10,1,"mesi",
  "Dieci mesi da 12 € fanno 120 €. Prima di allora ha speso meno chi paga un mese alla volta.",esito="Vanno in pari dopo"),
 guarda(fig('colonne',x=[str(i) for i in range(1,13)],s=[["","m",[12*t if t<10 else 0 for t in range(1,13)]],["","g",[120 if t==10 else 0 for t in range(1,13)]],["","c",[12*t if t>10 else 0 for t in range(1,13)]]],et='n0',max=150,linea=[120,"annuale: 120 €"],leg=[['m','mensile: hai speso meno'],['g','uguale'],['c','mensile: hai speso di più']],lab="Quanti euro hai speso con il mensile, mese dopo mese, contro i 120 dell'annuale"),None,None),
 fai('trattativa',"","","",
  tratta=dict(chi="Toni",metro=dict(nome="Per 5 mesi paghi in tutto",da=180,u="e0"),ok="m<=100",no="Con il mensile spenderesti 100 €: questo contratto costa di più. Gli sconti da soli non bastano. Che cosa puoi chiedere per i mesi che non userai?",giri=[
   dict(dice="Con l'annuale risparmi 60 €. Firmi?",opz=[["Li risparmio solo se resto un anno. Tra cinque mesi cambio città.",-36,"Ho capito. Allora ti tolgo 36 €."],["60 € sono tanti, mi hai convinto.",0,"È la nostra offerta migliore."],["Quanto costa un mese solo?",0,"20 €. Ma quasi tutti prendono l'annuale."]]),
   dict(dice="Il prezzo dell'annuale è questo, però.",opz=[["Allora comincio con il mensile, e poi vedo.",-24,"Aspetta. Ti tolgo altri 24 €."],["Capisco.",0,"Grazie della pazienza."],["È caro.",0,"Le altre piscine costano di più."]]),
   dict(dice="Allora, affare fatto?",opz=[["Sì, se mi ridai i mesi che non uso.","m*5/12","Va bene. Se smetti dopo 5 mesi, ne paghi 5 su 12."],["Sì, dove firmo?",0,"Qui. Se smetti prima non ti rimborso."],["Sì, se mi regali la cuffia.",0,"Certo, eccola. Se smetti prima, però, non ti rimborso."]])])),
 domanda("Un corso di lingua costa 320 € subito, oppure 40 € al mese per dodici mesi. Se paghi ogni mese puoi smettere quando vuoi, e non devi più niente. Chi si iscrive, in media, smette dopo sei mesi. Se non sai quanto durerai, che cosa scegli?",
  [("Pagare ogni mese",1),("Subito: risparmio 160 €",""),("È uguale","")],"",""),
 nome("Punto di pareggio","",
  [("con i numeri",r"\A{10}=\B{120}\div\C{12}"),("con le lettere",r"\A{n^{*}}=\B{A}\div\C{m}")],
  [("n^{*}","i mesi che servono per andare in pari"),("A","quanto costa pagare tutto insieme"),("m","quanto costa un mese")],conto="Vanno in pari dopo",
  esame=[("punto di pareggio","break-even point"),("costo irrecuperabile: soldi già spesi che non tornano, come i 120 €","sunk cost"),("tasso interno di rendimento: il tasso nascosto nello sconto","internal rate of return (IRR)")],
  regole=dict(anno=2026,x=["Un abbonamento a un servizio, con una scadenza, può rinnovarsi da solo. In quel caso devono avvisarti trenta giorni prima: ti dicono entro quando puoi disdire.","Se non ti avvisano puoi uscire senza spese, fino alla scadenza dopo. Vale per chi compra come consumatore."],fonti=[RINNOVO])),
 piana=d3("La tessera del bus costa 35 € al mese. Un biglietto costa 1,75 €. Da quanti viaggi al mese conviene la tessera?",
  [("Da più di 20",1),("Da più di 10",""),("Sempre","")],"",""),
 tosta=d3("Un giornale costa 110 € l'anno pagati subito, oppure 10 € all'inizio di ogni mese. Pagare subito è come prestare soldi al giornale. Quanto rende quel prestito, cioè che percentuale ci guadagni, se lo leggi tutto l'anno?",
  [("Circa l'1,6% al mese",1),("Il 9% in un anno, cioè 10 diviso 110",""),("Niente, è solo uno sconto","")],"",""),
 fondo=[perche("Che tasso c'è dentro lo sconto?",["ci vai per tutti i dodici mesi","il mensile si paga all'inizio di ogni mese","se smetti non ti ridanno niente"],
   [(r"120-12=108","il primo mese lo paghi comunque: quelli che anticipi davvero sono 108 €"),(r"108=\dfrac{12}{1+i}+\dots+\dfrac{12}{(1+i)^{11}}","in cambio non paghi 12 € per undici mesi. Riporti a oggi ogni pagamento: lo dividi per 1 + i, una volta per ogni mese che manca. Poi cerchi il tasso i che pareggia i conti"),
    (r"108=12\cdot\dfrac{1-(1+i)^{-11}}{i}","è la stessa somma: quando i pagamenti sono tutti uguali si può scrivere così, più corta"),(r"i\approx3{,}5\%","è il tasso di un mese, e si trova per tentativi: con il 3,5% la parte a destra fa 108,02")],
   "Prova con il 3,5% al posto di i. Vuol dire dividere per 1,035 ogni mese. Nel tasso di un anno il − 1 toglie i soldi di partenza.\n#gli undici pagamenti, visti da oggi|12 × (1 − 1,035^(−11)) ÷ 0,035|108,02 €\n#il tasso di un anno|1,035^12 − 1|51%\nÈ un tasso altissimo, ma su una cifra piccola: in tutto guadagni 24 €. E li prendi solo se arrivi in fondo.",
   "Se l'annuale costasse 144 €, come dodici mesi da 12, lo sconto sparirebbe e il tasso sarebbe zero."),
  quandono("Quando lo sconto non basta","Un'app per la musica costa 9 € al mese, oppure 72 € subito per un anno. Cambia solo per quanti mesi la usi.",
   [("Smetti dopo 3 mesi","#con il mensile|9 × 3|27 €\n#l'annuale costa in più|72 − 27|45 €"),("Smetti dopo 6 mesi","#con il mensile|9 × 6|54 €\n#l'annuale costa in più|72 − 54|18 €"),("Arrivi a 12 mesi","#con il mensile|9 × 12|108 €\n#l'annuale costa in meno|108 − 72|36 €")],
   "Se non sei sicuro, conta quanto è probabile smettere. Immagina di iscriverti tre volte: due ti fermi al sesto mese, una arrivi in fondo.\n#le due volte che ti fermi, con l'annuale perdi|18 × 2|36 €\n#la volta che arrivi in fondo, guadagni|108 − 72|36 €\nPerdite e guadagni sono uguali: in media le due scelte costano lo stesso. Se ti fermi al sesto mese più spesso di così, conviene il mensile."),
  spiega(("Che cos'è il punto di pareggio?",["il momento in cui due scelte sono costate uguale","prima conviene una, dopo l'altra"]),
   ("Perché chi paga prima sta facendo un prestito?",["dà i soldi oggi per una cosa che riceve a pezzi","lo sconto è il suo interesse"]),
   ("Quando l'annuale è un cattivo affare anche con uno sconto grande?",["quando smetti prima del pareggio","quando non puoi avere indietro i mesi che restano"]),
   ("Un programma costa 90 € l'anno o 15 € al mese. Ti serve per quattro mesi. Quanto risparmi con il mensile?",r"90-4\times15","30 €","Ecco i passaggi.\n#con il mensile|15 × 4|60 €\n#risparmi|90 − 60|30 €\n#vai in pari dopo|90 ÷ 15|6 mesi"))],
 adesso="L'annuale conviene solo se arrivo oltre il punto di pareggio.",scena=[['tessera','120 € subito'],['calendario','o 12 al mese',1]],serve="Ba1.2.3",fonti=[RINNOVO],
 vero="Guarda un abbonamento che paghi già, o che vuoi fare. Dividi il prezzo dell'anno per il prezzo di un mese. Lo usi per più mesi di così?")

# ------------------------------------------------------------------ 5. quello che hai meno quello che devi
ck(180000+12000+2000,194000); ck(150000+9000,159000); ck(194000-159000,35000); ck(5000+30000+5000,40000); ck(rata(9000,.05/12,36),269.74); ck(36*269.74,9710.64); ck(9710.64-9000,710.64); ck(180000-150000,30000); ck(194/35,5.54); ck(1-17/35,.514,.0005); ck(35/180,.194,.0005); ck(194/35*18/194,18/35)
ck(1200+1800+150+2500,5650); ck(4000+350,4350); ck(5650-4350,1300); ck(8000+3000-5000,6000); ck(20*270,5400); ck(900+400-250,1050); ck(9000-2000,7000); ck((20+60+180+300+1690)/5,450); ck(49500-28500,21000); ck(450767/178262,2.53)
L('Ba1',2,5,
 stima("Lei ha comprato casa: vale 180.000 €. Ha un'auto da 12.000 € e 2.000 € sul conto. Alla banca deve ancora 150.000 € per la casa e 9.000 per l'auto. Lui vive in affitto, ha 40.000 € e nessun debito.","Se oggi lei vendesse tutto e pagasse tutti i debiti, quanto le resterebbe?",0,200000,1000,35000,5000,"€",
  "35.000 €. In tutto ha cose per 194.000 €, ma 159.000 servono per chiudere i debiti. Qui non contiamo i costi per vendere.",esito="Le restano"),
 guarda(barre([["Lei: tutto quello che ha",[[180,'a','casa 180.000'],[12,'l'],[2,'g']],"194.000 €"],["Lei: tolti i debiti",[[159,'c','da ridare 159.000'],[35,'m']],"35.000 €"],["Lui: non ha debiti",[[40,'m']],"40.000 €"]],max=194,leg=[['a','la casa'],['l',"l'auto"],['g','i soldi sul conto'],['c','i debiti'],['m','quello che è suo']]),None,None),
 fai('secchi',"","","",
  secchi=["Ce l'ho","Lo devo","Non c'entra"],scene=[
   ["Sul conto: 1.200 €",0,""],
   ["Stipendio del mese prossimo",2,""],
   ["Prestito per gli studi: 4.000 € da ridare",1,""],
   ["Motorino: oggi lo venderebbe a 1.800 €",0,""],
   ["Carta di credito: 350 € già spesi, da pagare",1,""],
   ["Un'amica deve ridargli 150 €",0,""],
   ["Affitto del mese prossimo",2,""],
   ["TFR già messo da parte in azienda: 2.500 €",0,""]]),
 domanda("Elisa ha un'auto che oggi vale 8.000 € e 3.000 € sul conto. Per l'auto deve ancora pagare 20 rate da 270 €. Nell'app legge: «debito residuo 5.000 €». Domani le arriva lo stipendio, 1.500 €. Qual è oggi il suo patrimonio netto?",
  [("6.000 €",1),("5.600 €",""),("7.500 €","")],"",""),
 nome("Patrimonio netto","",
  [("lei",r"\A{35.000}=\B{194.000}-\C{159.000}"),("lui",r"\A{40.000}=\B{40.000}-\C{0}"),("con le lettere",r"\A{W}=\B{A}-\C{D}")],
  [("W","il patrimonio netto: quello che è tuo davvero"),("A","quanto vale oggi tutto quello che hai"),("D","quanto serve oggi per chiudere tutti i debiti")],conto="Le restano",
  esame=[("patrimonio netto di una famiglia, o ricchezza netta","net worth, net wealth"),("attività e passività: quello che hai e quello che devi","assets and liabilities"),("debito residuo: quanto serve per chiudere il debito oggi","outstanding balance"),("grandezza in un giorno e grandezza in un periodo","stock and flow")]),
 piana=d3("Hai 900 € sul conto e una bici che oggi vale 400 €. A tuo fratello devi ancora 250 €. Qual è il tuo patrimonio netto?",
  [("1.050 €",1),("1.300 €",""),("1.550 €","")],"",""),
 tosta=d3("Hai 9.000 € sul conto e un debito di 2.000 €. Oggi prendi 2.000 € dal conto e lo chiudi, senza altri costi. Che cosa succede oggi al tuo patrimonio netto?",
  [("Resta 7.000 €",1),("Sale a 9.000 €",""),("Scende a 5.000 €","")],"",""),
 fondo=[perche("Come cambia da un anno all'altro?",["il patrimonio netto si misura in un giorno: è uno **stock**, cioè quanto c'è","entrate e spese si misurano in un periodo: sono **flussi**, cioè quanto passa","nessuno ti regala niente, e nessuno ti cancella un debito"],
   [(r"W_0=A_0-D_0","il patrimonio netto a inizio anno, \\(W_0\\): le cose che hai, \\(A_0\\), meno i debiti, \\(D_0\\)"),(r"S=Y-C","quello che metti via, S: le entrate dell'anno Y meno le spese C. Gli interessi pagati stanno tra le spese"),
    (r"D_1=D_0+N","i debiti di fine anno, \\(D_1\\). N sono i debiti nuovi, meno quelli che hai ridato: se ne hai ridati di più, N è sotto zero"),
    (r"A_1=A_0+S+N+R","le cose di fine anno, \\(A_1\\). Hai in più quello che metti via e i soldi presi in prestito. R è di quanto cambia il prezzo delle cose che avevi già"),
    (r"W_0+S+N-N+R","adesso fai \\(A_1\\) meno \\(D_1\\): dalle cose di fine anno togli i debiti di fine anno. N compare due volte, una col più e una col meno: sparisce. Un prestito nuovo non ti rende più ricco, e ridarlo non ti rende più povero"),
    (r"W_1=W_0+S+R","il patrimonio di fine anno, \\(W_1\\), è quello di inizio anno più i due pezzi che restano. Può crescere anche senza mettere via niente, se salgono i prezzi")],
   "Mettiamo un inizio anno con 50.000 € di cose, tra cui un'auto, e 30.000 € di debiti.\n#a inizio anno|50.000 − 30.000|20.000 €\nPer esempio, in un anno entrano 22.000 € e se ne spendono 20.000, interessi compresi. Mettiamo che l'auto perda 1.000 € di valore.\n#messi via|22.000 − 20.000|2.000 €\n#con la formula|20.000 + 2.000 − 1.000|21.000 €\nProva a ricontare tutto. Mettiamo che, dei 2.000 € messi via, 1.500 riducano il debito: N è −1.500.\n#le cose|50.000 + 2.000 − 1.500 − 1.000|49.500 €\n#i debiti|30.000 − 1.500|28.500 €\n#a fine anno|49.500 − 28.500|21.000 €",
   "Se non metti via niente e i prezzi stanno fermi, S e R sono zero: il patrimonio resta quello di prima, anche con uno stipendio alto.",
   anche="**Pagare una parte del mutuo è mettere via.** Una rata ha due pezzi. Il **capitale** riduce il debito: esce dal conto, ma toglie la stessa cifra da quello che devi. Gli **interessi** sono il prezzo del prestito, e quelli non tornano. Mettiamo una rata di 800 €, con 500 € di interessi.\n#capitale, cioè messo via|800 − 500|300 €\nPer questo due famiglie con le stesse uscite possono avere, dopo dieci anni, patrimoni molto diversi."),
  quandono("I debiti ingrandiscono ogni cambio di prezzo","Lei ha 194.000 € di cose e 35.000 € di suo. Il rapporto tra i due si chiama **leva**.\n#la leva|194.000 ÷ 35.000|5,54\nI debiti non cambiano con i prezzi. Quindi, se tutto quello che ha perdesse l'1%, il suo patrimonio netto perderebbe il 5,54%: la leva moltiplica la percentuale. Ecco che cosa succede se cambia solo il prezzo della casa.",
   [("La casa perde il 10%","il debito resta uguale, quindi la perdita è tutta sua\n#la casa scende di|180.000 × 10%|18.000 €\n#di suo restano|35.000 − 18.000|17.000 €\n#in meno|18.000 ÷ 35.000|51,4%"),
    ("Lo stesso conto, con la leva","la casa è solo una parte delle sue cose. Per esempio, prendi il calo di 18.000 € e la leva di 5,54. Dividi il calo per tutto quello che ha, poi moltiplica per la leva\n#le sue cose calano del|18.000 ÷ 194.000|9,28%\n#per la leva|9,28% × 5,54|51,4%"),
    ("La casa sale del 10%","funziona anche al contrario\n#la casa sale di|180.000 × 10%|18.000 €\n#di suo diventano|35.000 + 18.000|53.000 €\n#in più|18.000 ÷ 35.000|51,4%"),
    ("La casa perde il 19,4%","è il calo che cancella tutto quello che ha di suo. Dividi i suoi 35.000 € per il prezzo della casa, e vedi che parte sono\n#arriva a zero con|35.000 ÷ 180.000|19,4%"),
    ("Una casa uguale, senza debiti, perde il 10%","la percentuale è quella del prezzo, e basta\n#la casa scende di|180.000 × 10%|18.000 €\n#in meno|18.000 ÷ 180.000|10%")],
   "Finché lei paga le rate e non vende, quel calo resta sulla carta. Ma può cambiare le sue scelte. Mian, Rao e Sufi, nel 2013, hanno studiato gli Stati Uniti della crisi, tra il 2006 e il 2009. Dove le famiglie erano più povere e avevano più debiti, lo stesso calo del valore delle case ha tagliato di più le spese. In media, per ogni dollaro perso sulla casa, le famiglie hanno speso da 5 a 7 centesimi in meno."),
  spiega(("Quanto ha una famiglia italiana?",["la Banca d'Italia, per l'inizio del 2026, calcola in media quasi 451.000 € di ricchezza netta: è un altro nome del patrimonio netto","ma la **mediana** è circa 178.000 €: metà delle famiglie ha di meno, metà di più","a fine 2025 il 10% più ricco aveva il 60,6% di tutto, la metà meno ricca il 7,2%"]),
   ("Perché media e mediana sono così lontane?",["la media divide tutto in parti uguali: poche famiglie con molto la tirano in su","la mediana guarda chi sta a metà della fila, e non si accorge di quanto ha l'ultimo","per questo stare sotto la media è normale: ci sta molto più di metà delle famiglie"]),
   ("Che cosa è ancora discusso?",["quanto è concentrata la ricchezza. Nell'indagine a interviste sul 2022 il 10% più ricco ne aveva circa il 52%, nei conti di fine 2025 il 60,6%","sono anni e metodi diversi: con le interviste i più ricchi sono difficili da raggiungere, e i conti provano a correggere. La Banca d'Italia li chiama ancora sperimentali","anche che cosa contare: qui la pensione pubblica che riceverai non c'è"]),
   ("Cinque famiglie hanno 20, 60, 180, 300 e 1.690 mila euro. Quanto fa la media, e quanto la mediana?",r"\dfrac{20+60+180+300+1.690}{5}","450 mila e 180 mila","Per la media sommi e dividi per cinque.\n#in tutto|20 + 60 + 180 + 300 + 1.690|2.250\n#la media|2.250 ÷ 5|450\nPer la mediana le metti in fila e prendi quella in mezzo, la terza: 180. Quattro famiglie su cinque stanno sotto la media."))],
 adesso="Quello che ho, meno quello che devo: è questo che è mio.",scena=[['casetta','lei'],['bilancia'],['portafoglio','lui',1]],serve="Ba1.2.4",
 fonti=[CONTIDIST,TRIM26,IBF22,MIAN],
 vero="Se hai un prestito, apri l'app della banca e cerca «debito residuo». Se non ne hai, somma quello che c'è sul conto e quello che gli altri ti devono: è già il tuo patrimonio netto, o quasi.")

# ------------------------------------------------------------------ 6. i pagamenti che partono da soli
SETTE=[9.99,10.99,2.99,29.90,9.99,4.99,6.99]
ck(sum(SETTE),75.84); ck(75.84*12,910.08); ck(910.08+39.99,950.07); ck(6.99*12,83.88); ck(2.99*12,35.88); ck(950.07/12,79.17); ck(10.50+24+4.50,39); ck(39*12,468); ck((6+30+4)*12+30,510); ck(1/.1*6.99,69.9); ck(1/.5*6.99,13.98); ck(69.9-13.98,55.92); ck((1-.9**12)/.1,7.18); ck((1-.9**24)/.1,9.2); ck((1-.9**60)/.1,9.98); ck(1/.275,3.64); ck((2+20)/2,11)
L('Ba1',2,6,
 stima("Dal conto di Adele partono da soli sette pagamenti al mese: film 9,99 €, musica 10,99, spazio per le foto 2,99, palestra 29,90, telefono 9,99, un gioco online 4,99, un'app di lingue 6,99. Una volta l'anno c'è anche un antivirus: 39,99 €.","In un anno, quanti euro escono senza che lei tocchi niente?",0,2000,10,950,100,"€",
  "950 €, per la precisione 950,07. Ogni pagamento sembra piccolo. Ma sette tornano dodici volte, e uno torna una volta.",esito="Escono circa"),
 guarda(fig('foglio',titolo="La mia banca",schermo=["Marzo, partiti da soli","−75,84 €","in un mese"],righe=[["Film · pagamento ricorrente","−9,99 €"],["Musica · pagamento ricorrente","−10,99 €"],["Foto · pagamento ricorrente","−2,99 €"],["Palestra · addebito diretto","−29,90 €"],["Telefono · addebito diretto","−9,99 €"],["Gioco · pagamento ricorrente","−4,99 €"],["Lingue · pagamento ricorrente","−6,99 €"],["Solo a gennaio: antivirus","−39,99 €",'sez']]),None,None),
 fai('documento',None,"Trova i pagamenti che tornano da soli, poi conta un anno","-",parti=[
  dict(x="Sono i movimenti di Ines, settembre e ottobre. Per ogni riga chiediti: è partita da sola, o quel giorno Ines ha pagato lei? Leggi le scritte e confronta i due mesi.",meta="Tocca i cinque pagamenti che partono senza che Ines faccia niente",
   fatto="Musica e palestra si vedono due volte, con lo stesso giorno e la stessa cifra. L'app di disegno si vede solo a ottobre, perché prima era in prova gratis.",
   indizi=dict(titolo="Settembre e ottobre",righe=[
    ["1 set · Stipendio","+1.450,00 €",0,"Torna ogni mese, ma sono soldi che entrano. Qui cerchi quelli che escono."],
    ["4 set · Musica, pagamento ricorrente","−10,50 €",1,"Guarda ottobre: stesso giorno, stessa cifra."],
    ["8 set · Supermercato","−54,30 €",0,"Ci è andata lei, e la cifra cambia ogni volta."],
    ["10 set · Palestra, addebito diretto","−24,00 €",1,"La palestra prende i soldi dal conto, con il permesso che Ines ha firmato."],
    ["18 set · Bar","−3,20 €",0,"L'ha pagato lei, quel giorno. Se non ci va, non esce niente."],
    ["1 ott · Stipendio","+1.450,00 €",0,"È un'entrata, come a settembre."],
    ["4 ott · Musica, pagamento ricorrente","−10,50 €",1,"È tornato, un mese dopo il primo."],
    ["9 ott · Supermercato","−61,80 €",0,"Torna spesso, ma ogni volta decide lei che cosa compra."],
    ["10 ott · Palestra, addebito diretto","−24,00 €",1,"Di nuovo il giorno 10, di nuovo 24 €."],
    ["18 ott · App di disegno, pagamento ricorrente","−4,50 €",1,"A settembre non c'era: era in prova gratis. Da adesso torna ogni mese."],
    ["23 ott · Bar","−2,40 €",0,"L'ha pagato lei, al banco. Non parte da solo."]])),
  dict(x="Da ottobre in poi, ogni mese partono da soli: musica 10,50 €, palestra 24, app di disegno 4,50.",meta="Trova quanto esce in un anno, poi scegli come fermare l'app",
   fatto="In un anno partono 468 €. Fermare solo l'app di disegno ne lascia sul conto 54.\n#l'app, in un anno|4,50 × 12|54 €",titolo="Partono da soli",conto=[
    scrivi("Quanto esce da solo in un mese?",39,"€",r=["In un mese","39 €"],ok="Sommi le tre cifre.\n#in un mese|10,50 + 24 + 4,50|39 €",no="Somma musica, palestra e app di disegno."),
    scrivi("E in un anno?",468,"€",r=["In un anno","468 €"],ok="I mesi sono dodici, tutti uguali.\n#in un anno|39 × 12|468 €",no="Moltiplica la cifra di un mese per 12."),
    passo("Ines l'app di disegno non la usa più. Che cosa ferma il pagamento?",[("Disdire l'abbonamento, dalla pagina degli abbonamenti",1),("Cancellare l'app dal telefono","L'app sparisce dallo schermo, ma l'abbonamento resta attivo. Anche il pagamento."),("Non aprirla più","Il pagamento non guarda se la usi. Parte lo stesso, finché non disdici.")],r=["Per fermarla","disdire"],ok="Serve la disdetta: è il messaggio con cui dici che non vuoi continuare.")])]),
 domanda("Dal conto di Pietro partono da soli ogni mese musica 6 €, piscina 30 € e un giornale 4 €. A gennaio parte anche l'assicurazione della bici: 30 €, una volta l'anno. Quanto esce in un anno?",
  [("510 €",1),("480 €",""),("840 €","")],"",""),
 nome("Pagamenti ricorrenti","",
  [("Adele, in un anno",r"\A{950{,}07}=12\times\B{75{,}84}+\C{39{,}99}"),("con le lettere",r"\A{A}=12\times\B{M}+\C{U}")],
  [("A","quanto esce da solo in un anno"),("M","la somma dei pagamenti che tornano ogni mese"),("U","la somma di quelli che tornano una volta l'anno")],conto="Escono in un anno",
  esame=[("pagamento ricorrente, o abbonamento","recurring payment, subscription"),("addebito diretto: chi vende prende i soldi dal conto, con il tuo permesso","direct debit"),("inerzia: chi non decide resta dov'è","inertia, inattention"),("probabilità di smettere in un mese","hazard rate")],
  regole=dict(anno=2026,x=["Recesso: per un contratto fatto a distanza, per esempio online, di regola hai 14 giorni per ripensarci, senza dire perché. Per i contratti fatti dal 19 giugno 2026 il sito deve avere un tasto per farlo.","Attenzione: se hai chiesto di cominciare subito, di solito paghi i giorni già usati. Per un contenuto digitale, come un film, il diritto può finire appena comincia, se l'hai accettato.","Se inizia con una prova gratis e ti hanno detto chiaro il prezzo di dopo, i 14 giorni si contano una volta sola, dall'inizio della prova.","Addebito diretto che avevi autorizzato: puoi chiedere i soldi alla banca entro 8 settimane. Se non l'avevi autorizzato, entro 13 mesi. Vale per le persone; le aziende possono avere regole diverse.","Il rimborso della banca non chiude il contratto: per quello serve la disdetta."],fonti=[RECEDERE,RECEDERE2,ECCEZIONI,ECCEZIONI2,SOFATUTOR,ADDEBITI,ADDEBITI2])),
 piana=d3("Un'app costa 8 € al mese, e la usi volentieri. Quanto spendi in un anno?",
  [("96 €",1),("80 €",""),("20 €","")],"",""),
 tosta=d3("Tre settimane fa una palestra ti ha preso 45 € con un addebito diretto. Il permesso l'avevi firmato tu, ma la cifra è sbagliata: dovevano essere 25. Che cosa puoi fare con la banca?",
  [("Chiedere il rimborso: sei in tempo",1),("Niente: l'avevi autorizzato",""),("Chiedere il rimborso, e così disdire","")],"",""),
 fondo=[perche("Quante volte paghi, se te ne dimentichi?",["un abbonamento non lo usi più, e il primo pagamento parte subito","poi, prima di ogni pagamento, ti ricordi di disdire con la stessa probabilità, che chiamiamo q","se te ne ricordi disdici davvero, e non paghi più"],
   [(r"E","E è il numero di pagamenti che fai in media, prima di ricordarti. È quello che cerchiamo"),(r"1","il primo pagamento parte di sicuro: vale 1"),(r"(1-q)\,E","poi, con probabilità \\(1-q\\), te ne dimentichi. In quel caso sei di nuovo al punto di partenza, e ti aspettano in media altri E pagamenti"),
    (r"E=1+(1-q)\,E","metti insieme i due pezzi: E sta da tutte e due le parti"),(r"E-(1-q)\,E=1","porti a sinistra il pezzo con E. A sinistra resta \\(q\\,E\\), perché da una E intera ne togli una parte \\(1-q\\)"),(r"E=\dfrac{1}{q}","dividi tutto per q: il numero medio di pagamenti è 1 diviso la probabilità di ricordarti")],
   "Prova con l'app di lingue, 6,99 € al mese, e q uguale al 10%: ogni mese te ne ricordi una volta su dieci.\n#i pagamenti, in media|1 ÷ 10%|10\n#in euro|10 × 6,99|69,90 €\nAdesso controlla contando i mesi. Il secondo pagamento parte solo se te ne sei dimenticato. Il terzo, se te ne sei dimenticato due volte di fila, e così via.\n#te ne dimentichi|1 − 10%|0,9\n#i primi tre mesi|1 + 0,9 + 0,9^2|2,71\nPer sommare tanti mesi c'è una scorciatoia. Chiama M la somma dei tre mesi, e moltiplicala per 0,9: ogni pezzo diventa quello dopo. Se togli questa somma da M, i pezzi uguali spariscono. Restano solo il primo, 1, e l'ultimo, 0,9 alla terza, cioè 0,9 × 0,9 × 0,9.\n#M meno 0,9 volte M|2,71 − 0,9 × 2,71|0,271\n#il primo pezzo meno l'ultimo|1 − 0,9^3|0,271\nQuindi 0,271 è un decimo di M: per trovare M dividi per 0,1, che è q. Con più mesi cambia solo l'esponente.\n#con tre mesi, la prova|(1 − 0,9^3) ÷ 0,1|2,71\n#in un anno|(1 − 0,9^12) ÷ 0,1|7,18\n#in due anni|(1 − 0,9^24) ÷ 0,1|9,20\n#in cinque anni|(1 − 0,9^60) ÷ 0,1|9,98\nLa somma sale verso 10, come dice la formula.",
   "Se q è il 100% ti ricordi subito, e paghi una volta sola. Se q si avvicina a zero, E cresce senza limite.",
   anche="**Un promemoria vale 56 €.** Mettiamo una sveglia sul telefono, che porta q al 50%.\n#i pagamenti, in media|1 ÷ 50%|2\n#in euro|2 × 6,99|13,98 €\n#in meno|69,90 − 13,98|55,92 €\nNei libri il numero di pagamenti segue la **distribuzione geometrica**: conta i tentativi fino al primo che riesce."),
  quandono("La stessa media nasconde persone diverse","La formula vuole una q uguale ogni mese, e uguale per tutti. Nella realtà non è così.",
   [("Due persone diverse","per esempio, una se ne ricorda con il 50% e l'altra con il 5%. Prima conti i pagamenti di ognuna, poi fai la media\n#la prima|1 ÷ 50%|2\n#la seconda|1 ÷ 5%|20\n#in media|(2 + 20) ÷ 2|11"),
    ("La media fatta prima","se fai prima la media delle due q, per esempio 50% e 5%, il risultato è troppo basso. Chi se ne ricorda poco paga tante volte, e la media delle q non lo vede\n#la q media|(50% + 5%) ÷ 2|27,5%\n#i pagamenti|1 ÷ 27,5%|3,64"),
    ("Un mese dopo, tra chi è rimasto","per esempio, prendi 100 persone con q al 50% e 100 con q al 5%. I più distratti restano quasi tutti, quindi pesano di più, e la q media scende da sola\n#del primo tipo restano|100 × (1 − 50%)|50\n#del secondo tipo restano|100 × (1 − 5%)|95\n#chi si ricorda, adesso|50 × 50% + 95 × 5%|29,75\n#in tutto|50 + 95|145\n#la nuova q media|29,75 ÷ 145|20,5%"),
    ("La carta scade dopo tre mesi","bisogna rimettere i dati, e chi non lo usava si ferma lì. Per esempio, con q al 10%\n#te ne dimentichi|1 − 10%|0,9\n#i pagamenti|1 + 0,9 + 0,9^2|2,71"),
    ("Chi l'abbonamento lo usa","resta perché gli piace. Il suo pagamento parte da solo, ma non è una dimenticanza")],
   "Einav, Klopack e Mahoney, nel 2025, hanno guardato i pagamenti con carta di dieci abbonamenti, negli Stati Uniti. Nei mesi in cui la carta viene sostituita, molti più clienti smettono. Loro provano due spiegazioni: la distrazione e la fatica di disdire. Così, in media, chi vende incassa circa il doppio, a parità di iscritti."),
  spiega(("Che cos'è un pagamento ricorrente?",["un pagamento che si ripete a date fisse, senza che tu faccia niente","il permesso lo dai una volta sola, e vale finché non disdici"]),
   ("Perché una prova gratis porta clienti anche se pochi la scelgono dopo?",["chi non fa niente diventa un cliente che paga","in economia si chiama **inerzia**: si resta sulla scelta già fatta, perché cambiarla costa tempo e attenzione"]),
   ("Che cosa è ancora discusso?",["quanto dipende dalla distrazione, e quanto dalla fatica di trovare il tasto per disdire: lo studio fa il conto con due modelli, uno per ciascuna","quanto è grande l'effetto: nella prima versione, del 2023, gli incassi in più andavano dal 14% a oltre il 200%, a seconda dell'abbonamento"]),
   ("Un abbonamento costa 9 € al mese. Ogni mese ti ricordi di disdire con probabilità 25%. Quanto spendi, in media, prima di fermarlo?",r"\dfrac{1}{0{,}25}\times9","36 €","Prima trovi i pagamenti, poi li moltiplichi per il prezzo.\n#i pagamenti, in media|1 ÷ 25%|4\n#in euro|4 × 9|36 €"))],
 adesso="Li guardo a un anno, tutti insieme. Poi scelgo quali tenere.",scena=[['telefono','sette pagamenti'],['rubinetto','ogni mese',1]],serve="Ba1.2.4",
 fonti=[EINAV,EINAV23],
 vero="Apri l'app della banca e cerca «ricorrente» o «addebito diretto» nell'ultimo mese. Somma quello che trovi e moltiplica per 12. La cifra ti sembra giusta per quello che usi? Allora va bene così.")

# ---- l'ingresso del capitolo e le consegne degli esercizi
racconto('Ba1',2,"Siamo nella bottega. Sul banco c'è il quaderno dei conti dei Riva: 1.600 € al mese, segnati riga per riga. Rally è sicuro: chi guadagna un po' meno, risparmia un po' meno.",
 ["dire quanto ti resta se un mese entra di più, o di meno","vedere in anticipo il mese in cui il conto va sotto zero, e per quanti mesi bastano i soldi","contare che cosa è tuo davvero, tolti i debiti, e quanto esce da solo in un anno"])
consegna('Ba1-2-1',"Per ogni spesa tocca che tipo è","Sono le spese di chi vive da solo e ha un'auto. Fissa: uguale tutti i mesi. Variabile: cambia, e un po' la decidi tu. Una volta l'anno: arriva tutta insieme.")
consegna('Ba1-2-2',"Decidi quando pagare, e arriva a fine aprile senza andare sotto zero","Stavolta il conto è il tuo. A fine gennaio hai 400 €, e ogni mese ne avanzano 250. Devi pagare 700 € di condominio, 600 di telefono e 850 di vacanze: quando, lo scegli tu.")
consegna('Ba1-2-3',"Ferma qualche spesa, finché la riserva dura più di 4 mesi","I Riva hanno 4.200 € da parte e spendono 1.400 € al mese. Affitto e cibo, 800 €, non si toccano. Poi ci sono 250 € di auto, 200 di cene, 150 di vestiti e abbonamenti.","più di 4 mesi")
consegna('Ba1-2-4',"Rispondi a Toni, e firma solo se per 5 mesi paghi al massimo 100 €","La piscina costa 20 € al mese, oppure 180 € l'anno subito. Tu tra 5 mesi cambi città: con il mensile spenderesti 5 × 20 = 100 €.")
consegna('Ba1-2-5',"Metti ogni riga al suo posto, per sapere quanto è suo","Tommaso ha 24 anni e lavora da quasi due. Vuole sapere quanto è suo oggi, tolti i debiti. Per ogni riga chiediti: ce l'ha già, lo deve già, oppure deve ancora succedere? Il TFR è paga già guadagnata, che riceverà quando lascia il lavoro.")
