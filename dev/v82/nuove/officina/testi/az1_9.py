"""Az1, capitolo 9: vendere cose prese in prestito, comprare con soldi presi in prestito, fondi che fanno il doppio ogni giorno.
In tutto il capitolo la perdita si dice prima del guadagno. «Leva» vuol dire due cose: leva a debito (9-2) e fondo a leva (9-3). Ogni volta si dice quale.
Che cosa invecchia: le soglie europee per chi vende allo scoperto (0,1% e 0,5%, dal 2022), i limiti sui CFD (2019), la tassa del 26%, la regola americana del 25%.
Che cosa è inventato: la bici, Nordciclo, Velonda e tutti i loro prezzi, il dividendo di 0,30 €, il costo del prestito all'1%, il tasso del 5% e il minimo del 25% della banca di Luca. La discesa di Velonda nella 9-2 è un'ipotesi: nel resto del corso non succede.
Che cosa è vero: Volkswagen, ottobre 2008 (211 € venerdì 24, oltre 1.000 € martedì 28). La perdita totale di chi aveva venduto non si scrive: le stime non vanno d'accordo."""
from scrivi import *
CONSOB=("Consob, le vendite allo scoperto","https://www.consob.it/web/area-pubblica/vendite-allo-scoperto")
PNC=("Consob, l'elenco delle posizioni nette corte","https://www.consob.it/web/area-pubblica/pnc")
UE27=("Regolamento delegato (UE) 2022/27: la soglia dello 0,1%","https://eur-lex.europa.eu/eli/reg_del/2022/27/oj")
VWH=("Harvard Law School Forum, lo short squeeze di Volkswagen, 15 settembre 2021","https://corpgov.law.harvard.edu/2021/09/15/market-efficiency-and-limits-to-arbitrage-evidence-from-the-volkswagen-short-squeeze/")
VWI=("IMD, il caso Volkswagen del 2008","https://www.imd.org/research-knowledge/finance/case-studies/the-volkswagen-short-squeeze/")
WIRE=("ESMA, il divieto temporaneo su Wirecard, febbraio 2019","https://www.esma.europa.eu/node/86915")
CFD=("Consob, delibera 20976 del 2019 sui CFD","https://www.consob.it/documents/1912911/1937993/d20976.pdf/4b9c576d-4b82-4d9a-d008-7aa2c452b57c")
ESMA=("ESMA, le regole sui CFD e i conti in perdita, 27 marzo 2018","https://www.esma.europa.eu/press-news/esma-news/esma-agrees-prohibit-binary-options-and-restrict-cfds-protect-retail-investors")
RT=("Agenzia delle Entrate, quadro RT: i guadagni delle vendite","https://www.agenziaentrate.gov.it/portale/-/4-quadro-rt-45-plusvalenze-di-natura-finanziaria")
FINRA=("FINRA, regola 4210 sui margini","https://www.finra.org/rules-guidance/rulebooks/finra-rules/4210")

# ------------------------------------------------------------------ 1. vendere una cosa presa in prestito
ck(300-450,-150); ck(300-900,-600); ck(1000*4.2,4200); ck(4200-10000,-5800); ck(1000*.3,300); ck(4200*.01,42); ck(5800+300+42,6142); ck(211-1005,-794)
ck(200*15-1000+40,2040); ck(200*14-1000+40<2000,1); ck(50*12+50,650); ck((26-10)*100,1600); ck(10+1200/100,22); ck(40*6+20,260)
L('Az1',9,1,
 scommetti("Un amico ti presta la sua bici per un mese, e ti lascia fare quello che vuoi. Tu pensi che le bici usate stiano per costare meno. Allora la vendi subito, a 300 €. Tra un mese ne ricompri una uguale, e gliela ridai.","Se va male, quanto puoi perdere al massimo?",
  ["300 €, quello che ho incassato","Niente: la bici non era mia","Non c'è un massimo"],2,"Non c'è un massimo. Una bici uguale gliela devi ridare per forza, anche se nel frattempo costa il triplo.",esito="In realtà"),
 guarda(fig('linee',x=[-45,930],s=[["","n",[["0","300"],["300","0"],["450","-150"],["900","-600"]]],["","m",[["0","300"],["300","0"]]],["","c",[["300","0"],["450","-150"]]],["","c",[["450","-150"],["900","-600"]]]],zero=1,punti=[["0",0,"+300 €"],["450",0,"−150 €"],["900",0,"−600 €"]],xl=[["0","gratis"],["450","la ricompri a 450 €"],["900","a 900 €"]],lab="Hai venduto la bici a 300 euro. Se la ricompri a 450 perdi 150 euro, a 900 ne perdi 600. Se fosse gratis ne guadagneresti 300"),None,None),
 fai('leva',"","","",
  leva=dict(nome="Il prezzo di un'azione adesso",min=0,max=30,step=1,da=5,u='e0',calc=dict(r="1000-200*x-40"),
   val=[["Per ricomprarle","200*x","e0"],["Com'è andata","r","+e0"]],ok="r<=-2000 & x<=15",a=15,
   fig=fig('linee',x=[0,30],s=[["","n","960-200*x"]],zero=1,punti=[["x",0,"{r|+e0}"]],xl=[["0","0 €"],["15","15 €"],["30","30 €"]],lab="Il tuo risultato per ogni prezzo dell'azione: più il prezzo sale, più la linea scende"))),
 domanda("Prendi in prestito 50 azioni, cioè 50 pezzi di un'azienda, e le vendi a 20 € l'una. Nel frattempo l'azienda paga ai soci 1 € per azione. Dopo un mese ricompri le 50 azioni a 32 € e le restituisci. Com'è andata, senza contare il costo del prestito?",
  [("Hai perso 650 €",1),("Hai perso 600 €","-"),("Hai perso 550 €","-")],"-","-"),
 nome("Vendita allo scoperto","-",
  [("Ivo, a 10 €",r"\A{5.800}=\B{1.000}\times(\C{10}-\D{4{,}20})"),("con le lettere",r"\A{L}=\B{N}\,(\C{P_1}-\D{P_0})")],
  [("L","quanto perdi. Se viene sotto zero, è un guadagno"),("N","quante azioni hai preso in prestito e venduto"),("P_1","il prezzo a cui le ricompri. Non ha un tetto"),("P_0","il prezzo a cui le hai vendute")],conto="Perde",
  esame=[("vendita allo scoperto","short selling"),("posizione corta: hai venduto titoli che devi restituire","short position"),("posizione lunga: hai comprato, e guadagni se sale","long position"),("ricopertura forzata: chi è corto deve ricomprare in fretta, e spinge su il prezzo","short squeeze")],
  regole=dict(anno=2026,x=["In Europa non puoi vendere azioni se non hai modo di consegnarle. Di solito prima te le fai prestare.",
    "Chi ha venduto allo scoperto almeno lo 0,1% di un'azienda quotata a Milano lo comunica alla Consob, l'autorità che controlla la Borsa. Lo rifà a ogni 0,1% in più.",
    "Dallo 0,5% la posizione diventa pubblica, con il nome di chi ce l'ha."],fonti=[CONSOB,UE27,PNC])),
 piana=d3("Un'amica ti presta una borsa. La vendi a 80 €. Quando gliela devi ridare, una borsa uguale costa 130 €. Quanto perdi?",[("50 €",1),("130 €","-"),("80 €","-")],"-","-"),
 tosta=d3("Ugo prende in prestito 100 azioni e le vende a 10 €. La sua banca ha in garanzia 1.200 € suoi. Quando la perdita arriva a quella cifra, ricompra le azioni al posto di Ugo e chiude tutto. L'azione sale piano fino a 26 €. Un mese dopo crolla a 4 €. Com'è finita per Ugo?",
  [("Ha perso 1.200 €",1),("Ha guadagnato 600 €","-"),("Ha perso 1.600 €","-")],"-","-"),
 fondo=[perche("Perché chi compra ha un limite, e chi vende allo scoperto no?",["N azioni, comprate o vendute allo scoperto allo stesso prezzo","nessuno ti obbliga a chiudere prima","C sono i costi di chi vende allo scoperto: affitto delle azioni e dividendi"],
   [(r"G_{L}=N(P_1-P_0)","il guadagno di chi compra: è la **posizione lunga**. Se viene sotto zero è una perdita"),(r"P_1\ge 0\;\Rightarrow\;G_{L}\ge -N P_0","un prezzo non va sotto zero. Quindi chi compra perde al massimo quello che ha pagato"),(r"G_{C}=N(P_0-P_1)-C","chi vende allo scoperto ha la **posizione corta**: il segno si gira, e i costi restano"),(r"-\infty<G_{C}\le N P_0-C","un prezzo non ha un tetto: la perdita non ha un fondo. Il guadagno invece sì")],
   "Mettiamo 10 azioni a 50 €. Una persona le compra, l'altra le vende allo scoperto. Mettiamo che l'azione arrivi a 170 €.\n#chi ha venduto allo scoperto|10 × (50 − 170)|−1.200 €\n#chi ha comprato|10 × (170 − 50)|1.200 €\nMettiamo invece che l'azienda chiuda, e l'azione vada a 0 €.\n#chi ha comprato|10 × (0 − 50)|−500 €\n#chi ha venduto allo scoperto|10 × (50 − 0)|500 €",
   "C'è un'altra differenza. Quando chi compra sbaglia, la sua scommessa diventa più piccola. Quando sbaglia chi è corto, diventa più grande.\n#le azioni da ridare, all'inizio|10 × 50|500 €\n#le azioni da ridare, dopo|10 × 170|1.700 €"),
  quandono("Quattro cose che succedono a chi è corto","Essere corti vuol dire aver venduto titoli presi in prestito. Qui i numeri sono inventati, i meccanismi no.",
   [("Il prezzo sta fermo","Mettiamo 2.000 azioni a 5 €, un affitto del 2% l'anno e 0,20 € di dividendo per azione.\n#l'affitto|2.000 × 5 × 2%|200 €\n#i dividendi|2.000 × 0,20|400 €\n#perdi, a prezzo fermo|200 + 400|600 €\nSe tanti vogliono le stesse azioni in prestito, l'affitto sale."),
    ("Tutti devono ricomprare insieme","È la **ricopertura forzata**. Mettiamo che ci siano da restituire 8 milioni di azioni, e che in un giorno normale se ne scambino 2 milioni.\n#giorni per ricomprarle tutte|8 ÷ 2|4\nPiù giorni servono, più il prezzo può scappare."),
    ("La stessa azione è prestata due volte","Chi compra un'azione da un venditore allo scoperto ne è il padrone, e può prestarla a sua volta. Così le azioni da restituire possono essere più di quelle che girano in Borsa."),
    ("Corti per proteggersi","Mettiamo che un fondo compri 10.000 € di Velonda, e venda allo scoperto 10.000 € di Nordciclo. Mettiamo che tutte le bici vadano male, e che Velonda perda il 20% e Nordciclo il 25%.\n#perde su Velonda|10.000 × 20%|2.000 €\n#guadagna su Nordciclo|10.000 × 25%|2.500 €\n#gli restano|2.500 − 2.000|500 €\nSe però Velonda scende e Nordciclo sale, il fondo perde da tutte e due le parti.")],
   "E chi presta? Riceve una parte dell'affitto, e una garanzia. Finché l'azione è prestata non vota in assemblea, e al posto del dividendo riceve la stessa cifra da chi l'ha presa. Il rischio è che non gliela ridiano. A volte interviene un'autorità: tra febbraio e aprile 2019 in Germania fu vietato aumentare le vendite allo scoperto su una sola azienda, Wirecard. L'anno dopo Wirecard è fallita: chi scommetteva contro aveva visto giusto."),
  spiega(("Che cosa deve restituire chi vende allo scoperto?",["le azioni, non i soldi","al prezzo che avranno quel giorno"]),
   ("Perché la perdita non ha un massimo?",["un prezzo può salire quanto vuole","il debito è in azioni, quindi cresce con il prezzo"]),
   ("Quando perdi anche se il prezzo sta fermo?",["di solito sempre: l'affitto delle azioni si paga lo stesso","ancora di più se l'azienda versa un dividendo: lo devi tu"]),
   ("Vendi allo scoperto 40 azioni a 25 €. L'azienda paga 0,50 € per azione, poi le ricompri a 31 €. Quanto perdi, senza contare l'affitto?",r"40\times(31-25)+40\times0{,}50","260 €","Prima il prezzo, poi i dividendi che devi a chi ti ha prestato le azioni.\n#il prezzo|40 × (31 − 25)|240 €\n#i dividendi|40 × 0,50|20 €\n#in tutto|240 + 20|260 €"))],
 adesso="Davanti a una scommessa al ribasso chiedo: se sale, chi mi ferma?",scena=[['bici','in prestito'],['contratto','la devo ridare',1]],serve="Az1.1.1",
 fonti=[CONSOB,PNC,UE27,VWH,VWI,WIRE],
 vero="Apri il sito della Consob e cerca «posizioni nette corte». C'è un elenco pubblico: chi scommette contro un'azienda italiana, e per quanta parte. Ci sono solo le scommesse dallo 0,5% in su. Cerca un'azienda che conosci: se non c'è, nessuno arriva a quella soglia.")

# ------------------------------------------------------------------ 2. comprare con soldi presi in prestito
ck(12000/12,1000); ck(10000-6000,4000); ck(4000/10000,.4); ck(2000/8000,.25); ck(6000/(1000*.75),8); ck(7000*.25-1000,750); ck((1200-300)/6000,.15); ck(-1500/6000,-.25); ck(1200*.26,312); ck(900-312,588)
ck(5000*.3-1000,500); ck(8000*.3-1000,1400); ck(6000*.7-3000,1200); ck(600-400,200); ck(4000*.1,400); ck(6000/(500*.75),16)
# il gioco: tutte le strade, per essere sicuri della frase finale
def _strade():
    f=[]
    for n0,d0 in((800,0),(1200,4000),(1600,8000)):
        for a in(0,1):
            n,d,v=n0,d0,0
            if n*8-d<.25*n*8: continue
            if a: n-=400; d-=3200
            if n*6.5-d<.25*n*6.5: continue
            for b in(0,1,2):
                m,e,w=n,d,v
                if b==1: m-=400; e-=2600
                if b==2: e-=1500; w+=1500
                if m and m*5-e<.25*m*5: continue
                e+=max(e,0)*.05; f.append((round(m*10-e-w),n0,a,b))
    return f
ck(max(x[0] for x in _strade()),8000); ck(sum(1 for x in _strade() if x[1]>800 and x[0]>=8000),0); ck(sum(1 for x in _strade() if x[1]==1600)>0,1)
L('Az1',9,2,
 stima("Luca compra 1.000 azioni a 12 € l'una. Metà dei soldi sono suoi, metà glieli presta la banca. Lei vuole una garanzia: almeno un quarto di quello che valgono le azioni dev'essere sempre di Luca. Se non basta più, gli telefona.","Le azioni scendono. A che prezzo arriva la telefonata?",1,12,0.5,8,0.5,"€",
  "8 €. A quel prezzo le azioni valgono 8.000 €. Alla banca ne deve sempre 6.000. Di suo ne restano 2.000: un quarto."),
 guarda(fig('colonne',x=["12 €","10 €","8 €","7 €","5 €"],s=[["","n",[6000,6000,6000,6000,5000]],["","m",[6000,4000,2000,1000,0]],["","c",[0,0,0,0,1000]]],linea=[6000,""],leg=[['n',"della banca: 6.000 €"],['m',"di Luca"],['c',"mancano"]],lab="Il prestito resta di 6.000 euro. La parte di Luca passa da 6.000 euro a 12 euro per azione, a 2.000 euro a 8 euro. A 5 euro mancano 1.000 euro"),None,None),
 fai('simula',"","","",simula=dict(stato=dict(p=10,n=800,d=0,v=0),mostra=[["Un'azione","p","e2"],["Devi alla banca","max(d,0)","e0"],["Di tuo, su 100 €","min(100*(n*p-d)/(n*p),100)","e0"]],fig=dict(v="n*p-d-v",u="e0",min=0,max=9000),
   cade=["n*p-d<0.25*n*p","È arrivata la telefonata. Di tuo resta meno di un quarto, e la banca vende tutto. Se il prezzo risale, tu non ci sei più. Riprova."],ok="n*p-d>0",no="Hai finito i tuoi soldi.",turni=[
   dict(t="Gennaio",b="gen",x="Hai 8.000 €, e un'azione costa 10 €. Quante ne compri?",opz=[
     ["800, solo con i miei soldi",dict(n="800",d="0"),"Nessun debito."],
     ["1.200, con 4.000 € in prestito",dict(n="1200",d="4000"),"Hai 4.000 € da ridare."],
     ["1.600, con 8.000 € in prestito",dict(n="1600",d="8000"),"Hai 8.000 € da ridare."]]),
   dict(t="Aprile",b="apr",prima=dict(p="8"),x="Un'azione è scesa a 8 €. Le tue valgono {n*p|e0}. Tolto il debito, di tuo ci sono {n*p-d|e0}. Che cosa fai?",opz=[
     ["Aspetto che risalga",dict(p="p"),"Hai ancora {n|n0} azioni."],
     ["Vendo 400 azioni, e i soldi vanno alla banca",dict(n="n-400",d="d-3200"),"Vendi a 8 €: 400 × 8 = 3.200 €. Se non hai debiti, restano sul tuo conto."]]),
   dict(t="Luglio",b="lug",prima=dict(p="6.5"),x="Un'azione costa 6,50 €. Le tue valgono {n*p|e0}. Tolto il debito, di tuo ci sono {n*p-d|e0}. Che cosa fai?",opz=[
     ["Aspetto che risalga",dict(p="p"),"Hai ancora {n|n0} azioni."],
     ["Vendo 400 azioni, e i soldi vanno alla banca",dict(n="n-400",d="d-2600"),"Vendi a 6,50 €: 400 × 6,50 = 2.600 €. Se non hai debiti, restano sul tuo conto."],
     ["Verso 1.500 €: erano per le vacanze",dict(d="d-1500",v="v+1500"),"Le azioni restano {n|n0}. Le vacanze no."]]),
   dict(t="Ottobre",b="ott",prima=dict(p="5"),x="Un'azione costa 5 €, la metà di gennaio. Tolto il debito, di tuo ci sono {n*p-d|e0}. Che cosa fai?",opz=[
     ["Aspetto che risalga",dict(p="p"),"Non è arrivata nessuna telefonata."],
     ["Vendo tutto adesso",dict(d="d-5*n",n="0.001"),"Vendi al prezzo più basso dell'anno."]]),
   dict(t="Dicembre",b="dic",prima=dict(p="10",d="d+max(d,0)*0.05"),x="Un'azione è tornata a 10 €. La banca aggiunge gli interessi: il 5% del debito. Tolti il debito e i soldi versati dopo, ti restano {n*p-d-v|e0}. Eri partito da 8.000. Che cosa pensi?",opz=[
     ["Il prezzo è tornato, i miei soldi non per forza",dict(p="p"),"Dipende da quanto dovevi alla banca, e da che cosa hai venduto in basso."],
     ["Bastava aspettare",dict(p="p"),"A chi non aveva debiti, sì. A chi aveva preso 8.000 € e ha solo aspettato, la banca ha venduto tutto a luglio."]])])),
 domanda("Vera compra 8.000 € di azioni: 4.000 € sono suoi, 4.000 li prende in prestito. La sua banca vuole che almeno il 30% del valore sia sempre di Vera. Dopo un mese le azioni valgono 5.000 €. Che cosa succede?",
  [("La banca la chiama: mancano 500 €",1),("Niente: le azioni valgono più del prestito","-"),("La banca la chiama: mancano 1.400 €","-")],"-","-"),
 nome("Leva a debito","-",
  [("il prezzo della telefonata",r"\A{8}=\dfrac{\C{6.000}}{\B{1.000}\times\D{(1-25\%)}}"),("con le lettere",r"\A{P^*}=\dfrac{\C{D}}{\B{N}\,\D{(1-m)}}")],
  [("P^*","il prezzo a cui arriva la telefonata"),("D","quanto devi alla banca"),("N","quante azioni hai"),("m","la parte che dev'essere sempre tua: qui il 25%. Il resto, il 75%, può essere della banca")],conto="Telefona a",
  esame=[("comprare a debito, o a margine","buying on margin"),("margine: i soldi tuoi che fanno da garanzia","margin"),("margine di mantenimento: la parte minima che dev'essere sempre tua","maintenance margin"),("richiamo del margine","margin call")],
  regole=dict(anno=2026,x=["La parte minima la decide ogni banca, e può cambiarla: è scritta nel contratto. Negli Stati Uniti c'è una regola: almeno il 25% per le azioni comprate.",
    "Lo Stato prende il 26% del guadagno della vendita. Gli interessi che paghi sul prestito non si tolgono da quel guadagno.",
    "I **CFD** sono contratti che copiano il prezzo di un'azione. In Europa, con una singola azione, puoi muovere al massimo cinque volte quello che metti. Quando la garanzia si dimezza, la società deve chiudere. Non puoi perdere più di quello che hai sul conto."],fonti=[FINRA,RT,CFD])),
 piana=d3("Compri 6.000 € di azioni: 3.000 sono tuoi, 3.000 te li presta la banca. Le azioni scendono del 30%. Quanto ti resta, dopo aver ridato il prestito?",[("1.200 €",1),("2.100 €","-"),("4.200 €","-")],"-","-"),
 tosta=d3("Hai 5.000 €. Puoi comprare azioni solo con quelli, o fartene prestare altri 5.000 all'8% l'anno. In un anno le azioni salgono del 6%. In quale caso guadagni di più, prima delle tasse?",
  [("Senza prestito: 300 € contro 200 €",1),("Con il prestito: 600 € contro 300 €","-"),("È uguale: 300 € e 300 €","-")],"-","-"),
 fondo=[perche("Da dove esce il prezzo della telefonata?",["il debito D resta fermo: gli interessi sono fuori dal conto","m è la parte minima che dev'essere tua","la banca controlla ogni giorno, al prezzo di Borsa"],
   [(r"E=NP-D","quello che è tuo: le azioni meno il debito"),(r"\dfrac{NP^*-D}{NP^*}=m","la telefonata arriva quando la tua parte, sul totale, è uguale al minimo"),(r"P^*=\dfrac{D}{N(1-m)}","porta D da una parte, e dividi. In \\(P^*\\) la banca ha la parte 1 − m, e quella parte è tutto il debito"),(r"\dfrac{P^*}{P_0}=\dfrac{1-1/L}{1-m}","L è la **leva**: quante volte compri rispetto ai soldi tuoi. Il debito è la parte 1 − 1/L di quello che hai comprato")],
   "Mettiamo che Luca abbia 6.000 €, e ne compri il triplo: L = 3, con il minimo al 25%.\n#compra|6.000 × 3|18.000 €\n#il debito|18.000 − 6.000|12.000 €\n#le azioni, a 12 €|18.000 ÷ 12|1.500\n#telefona a|12.000 ÷ (1.500 × (1 − 25%))|10,67 €\n#la discesa che basta|10,67 ÷ 12 − 1|−11%\nCon il doppio, il prezzo doveva scendere di un terzo.",
   "Mettiamo che di notte il prezzo salti da 12 a 9 €. La telefonata arriva quando è già tardi. La formula dice a che prezzo ti chiamano, non a che prezzo riescono a vendere."),
  quandono("Con i soldi in prestito, quanto rendono i tuoi?","Mettiamo sempre 6.000 € tuoi e 6.000 € al 5% l'anno. Sono 12.000 € di azioni, prima delle tasse.",
   [("Le azioni fanno −10%","#le azioni|12.000 × (0 − 10%)|−1.200 €\n#gli interessi|6.000 × 5%|300 €\n#i tuoi soldi rendono|(−1.200 − 300) ÷ 6.000|−25%"),
    ("Le azioni stanno ferme","#i tuoi soldi rendono|(0 − 300) ÷ 6.000|−5%"),
    ("Le azioni fanno +10%","#i tuoi soldi rendono|(1.200 − 300) ÷ 6.000|15%\nNon è il doppio di 10: un pezzo va alla banca."),
    ("Il mutuo di casa è un'altra cosa","Anche lì compri con soldi prestati. Però nessuno guarda il prezzo della casa ogni giorno. Se la casa vale meno e tu paghi le rate, di regola la banca non ti chiede altri soldi, e non vende.")],
   "La regola in una riga: il prestito aiuta solo se le azioni rendono più di quanto costa il prestito. E aiuta prima che arrivi la telefonata. Con i CFD il meccanismo è lo stesso, più veloce. Nel 2018 l'autorità europea ESMA ha guardato i conti dei piccoli risparmiatori. Su ogni 100 conti, tra 74 e 89 perdevano soldi."),
  spiega(("Che cos'è il richiamo del margine?",["la banca chiede altri soldi in garanzia","se non arrivano, vende le tue azioni"]),
   ("Perché aspettare non basta?",["il debito non scende insieme al prezzo","a un certo prezzo decide la banca, non tu"]),
   ("Quando la telefonata non può arrivare?",["quando compri solo con i tuoi soldi"]),
   ("Compri 500 azioni a 20 €, con 6.000 € in prestito. Almeno il 25% dev'essere sempre tuo. A che prezzo arriva la telefonata?",r"\dfrac{6.000}{500\times(1-25\%)}","16 €","La banca può avere al massimo il 75% del valore.\n#la parte della banca|100% − 25%|75%\n#telefona a|6.000 ÷ (500 × 75%)|16 €\n#basta che scendano del|1 − 16 ÷ 20|20%"))],
 adesso="Prima di comprare con soldi in prestito chiedo: a che prezzo mi chiamano?",scena=[['telefonoFisso','la banca'],['cuscino','i tuoi soldi',1],['sirena','un quarto']],serve="Az1.1.1",
 fonti=[RT,CFD,ESMA,FINRA],
 vero="Se nell'app della tua banca c'è un ordine «a margine» o «a leva», non premerlo. Apri il foglio dei costi e cerca due numeri: il tasso l'anno sul prestito, e il margine, cioè la parte che dev'essere sempre tua.")

# ------------------------------------------------------------------ 3. il doppio di ogni giorno
ck(90*1.1,99); ck(80*1.2,96); ck(160*.1,16); ck(80*(1+2*10/90),97.78,.01); ck(100*.9999**125,98.76,.01); ck(100*.9996**125,95.12,.01); ck(.99*1.01,.9999); ck(.98*1.02,.9996)
ck(95*.95,90.25); ck(90*.9,81); ck(70*1.3,91); ck(1000*.9*1.1,990); ck(500*.94,470); ck(88*1.25,110); ck(76*1.5,114); ck(85*1.15,97.75)
L('Az1',9,3,
 stima("Un indice è un numero che segue i prezzi di tante aziende. Oggi scende del 10%, domani sale del 10%. Tu hai 100 € in un fondo, cioè una cassa comune che compra azioni. Questo promette, ogni giorno, il doppio dell'indice.","Quanti euro hai, dopo i due giorni?",80,120,1,96,1,"€",
  "96 €. Il primo giorno perdi il 20% di 100. Il secondo guadagni il 20%, ma di 80. L'indice intanto è a 99."),
 guarda(fig('tabella',righe=[["","L'indice","Il fondo"],["Parte da","100","100 €"],["1° giorno","−10","−20 €"],["Resta","90","80 €"],["2° giorno","+9","+16 €"],["Arriva a","99","96 €"]]),None,None),
 fai('conto',"","","",
  titolo="L'indice arriva a 99, per due strade",conto=[
   scrivi("Prima strada, con le scosse. L'indice scende del 10%. Il fondo fa il triplo. Quanto resta dei tuoi 100 €?",70,"€",r=["Con le scosse, 1° giorno","70 €"],ok="#il fondo perde|10% × 3|30%\n#ti restano|100 − 30|70 €",no="Il triplo di 10% è 30%. Toglilo da 100 €.",tol=.011),
   scrivi("Il giorno dopo l'indice sale del 10%, e arriva a 99. Quanto hai?",91,"€",r=["Con le scosse, 2° giorno","91 €"],ok="Il 30% si prende su 70 €, non più su 100.\n#guadagni|70 × 30%|21 €\n#hai|70 + 21|91 €",no="Il fondo guadagna il 30% dei 70 € che ti restano. Poi li sommi.",tol=.011),
   scrivi("Seconda strada, tranquilla. L'indice scende dell'1%, e il giorno dopo sta fermo. Anche così arriva a 99. Quanto hai?",97,"€",r=["Tranquilla","97 €"],ok="#il fondo perde|1% × 3|3%\n#ti restano|100 − 3|97 €",no="Il triplo di 1% è 3%. Il secondo giorno non succede niente.",tol=.011),
   passo("L'indice arriva a 99 in tutti e due i casi. Che cosa ha cambiato il risultato?",[("Quanto è andato su e giù lungo la strada",1),("Il punto di arrivo dell'indice","Il punto di arrivo è lo stesso: 99."),("Il numero dei giorni","I giorni sono due in tutti e due i casi.")],r=["Le scosse sono costate","6 €",'tot'],ok="#le scosse sono costate|97 − 91|6 €\nPiù l'indice si muove, più il fondo resta indietro."),
   passo("E se l'indice prima sale del 10%, e poi scende del 10%? Quanto hai?",[("Sempre 91 €",1),("Di più: 109 €","Prima sali, ma poi il 30% si prende su una cifra più grande.\n#prima hai|100 + 30|130 €\n#perdi|130 × 30%|39 €\n#hai|130 − 39|91 €"),("Sempre 100 €","Più 30% e meno 30% non si annullano: il secondo si prende su una cifra diversa.")],ok="#il primo giorno|100 × 30%|30 €\n#hai|100 + 30|130 €\n#poi perdi|130 × 30%|39 €\n#resta|130 − 39|91 €\nL'ordine non cambia niente. Le scosse sì.")]),
 domanda("Hai 1.000 € in un fondo che ogni giorno fa il doppio di un indice. Oggi l'indice scende del 5%, domani sale del 5%. Quanto hai alla fine, senza contare i costi?",
  [("990 €",1),("1.000 €","-"),("995 €","-")],"-","-"),
 nome("Fondo a leva","-",
  [("i due giorni",r"\A{96}=\B{100}\times\C{(1-20\%)}\times\D{(1+20\%)}"),("con le lettere",r"\A{V}=\B{V_0}\,\C{(1+L\,r_1)}\,\D{(1+L\,r_2)}")],
  [("V","quanto hai alla fine"),("V_0","quanto avevi messo"),("L","la leva del fondo: 2 se fa il doppio, 3 se fa il triplo"),("r_1","quanto fa l'indice il primo giorno: qui −10%"),("r_2","quanto fa il secondo giorno: qui +10%")],conto="Hai",
  esame=[("fondo a leva","leveraged fund, leveraged ETF"),("ricalcolo giornaliero: ogni sera il fondo torna al doppio","daily rebalancing, daily reset"),("perdita da oscillazione","volatility drag, volatility decay"),("fondo inverso: fa il contrario dell'indice, ogni giorno","inverse fund")]),
 piana=d3("Hai 500 € in un fondo che ogni giorno fa il doppio di un indice. Oggi l'indice scende del 3%. Quanto hai stasera?",[("470 €",1),("485 €","-"),("530 €","-")],"-","-"),
 tosta=d3("Un fondo fa ogni giorno il doppio di un indice. Il primo giorno l'indice scende del 12%, il secondo sale del 25%. In tutto l'indice ha guadagnato il 10%. Avevi messo 100 €. Quanto hai?",
  [("114 €",1),("120 €","-"),("126 €","-")],"-","-"),
 fondo=[perche("Quanto costa ogni scossa?",["l'indice scende di x un giorno, e sale di x il giorno dopo","il fondo fa ogni giorno il doppio esatto","costi e interessi sono fuori dal conto"],
   [(r"(1-x)(1+x)=1-x^2","l'indice, nei due giorni, perde x al quadrato: con x = 10% è l'1%"),(r"(1-2x)(1+2x)=1-4x^2","il fondo, negli stessi giorni, perde quattro volte tanto"),(r"-4x^2-(-2x^2)=-2x^2","il doppio dell'indice sarebbe perdere 2 volte x al quadrato. Il fondo ne perde altrettanto in più"),(r"\text{in più, al giorno}\approx-\sigma^2","sono due giorni, quindi x al quadrato al giorno. \\(\\sigma\\) è quanto oscilla l'indice, cioè la **volatilità**: qui è x")],
   "Mettiamo che l'indice si muova del 2% al giorno: un giorno giù, un giorno su.\n#l'indice, in due giorni|(1 − 2%) × (1 + 2%) − 1|−0,04%\n#il fondo, in due giorni|(1 − 4%) × (1 + 4%) − 1|−0,16%\n#quante volte tanto|0,16 ÷ 0,04|4",
   "Vale per la leva 2. In generale la perdita è circa \\(\\tfrac{L(L-1)}{2}\\sigma^2\\): tripla con la leva 3. Mettiamo una volatilità del 20% in un anno, con la leva 2.\n#perdita da oscillazione|20% × 20%|4%\nCon l'indice fermo, il fondo perde circa il 4% in un anno."),
  quandono("Non sempre fa meno del doppio","Il fondo a leva mantiene la promessa ogni giorno. Su più giorni può fare meno del doppio, o più.",
   [("L'indice scende sempre","Mettiamo −4% per due giorni di fila.\n#l'indice|(1 − 4%) × (1 − 4%) − 1|−7,84%\n#ogni giorno il fondo fa|4% × 2|8%\n#il fondo|(1 − 8%) × (1 − 8%) − 1|−15,36%\n#il doppio dell'indice|7,84% × 2|15,68%\nIl fondo perde un po' meno del doppio."),
    ("L'indice sale sempre","Mettiamo +4% per due giorni di fila.\n#l'indice|(1 + 4%) × (1 + 4%) − 1|8,16%\n#ogni giorno il fondo fa|4% × 2|8%\n#il fondo|(1 + 8%) × (1 + 8%) − 1|16,64%\n#il doppio dell'indice|8,16% × 2|16,32%\nIl fondo guadagna un po' più del doppio."),
    ("Il fondo che fa il contrario","Mettiamo un fondo che ogni giorno fa l'opposto. L'indice scende del 10%, poi sale del 10%.\n#il fondo|100 × (1 + 10%) × (1 − 10%)|99\nPerde 1 anche lui, come l'indice. Le scosse costano anche a chi scommette al contrario."),
    ("Un giorno solo può bastare","Mettiamo un fondo che fa il triplo, e un indice che in un giorno perde un terzo.\n#di 100 € il fondo perde|3 × 100 ÷ 3|100 €\nCioè tutto. Il giorno dopo, su zero, non risale niente.")],
   "In più ci sono i costi, che il fondo toglie anche quando perde: quelli di gestione, e gli interessi sui soldi che si fa prestare. Per questo di solito è pensato per chi lo tiene un giorno, non anni. Molti fondi, invece di un prestito, firmano contratti che hanno lo stesso effetto: il conto non cambia. In Europa un fondo arriva al massimo al doppio. I prodotti «3x» che trovi in Borsa sono titoli di debito, cioè prestiti a chi li ha creati."),
  spiega(("Che cosa promette un fondo a leva?",["il doppio, o il triplo, del movimento di ogni giorno","non il doppio di un anno intero"]),
   ("Perché le scosse fanno perdere?",["dopo un calo i soldi sono meno","la stessa percentuale, su meno soldi, ridà meno"]),
   ("Quando fa il doppio esatto?",["in un giorno solo, prima dei costi"]),
   ("Un fondo fa ogni giorno il triplo di un indice. L'indice scende del 5%, poi sale del 5%. Avevi 100 €. Quanto hai?",r"100\times(1-15\%)\times(1+15\%)","97,75 €","Moltiplichi per tre ogni giorno, poi metti in fila i due giorni.\n#in un giorno il fondo si muove del|5% × 3|15%\n#dopo il primo|100 × (1 − 15%)|85 €\n#dopo il secondo|85 × (1 + 15%)|97,75 €"))],
 adesso="Davanti a «fa il doppio» chiedo: il doppio di un giorno, o di un anno?",scena=[['freccia','−10%, +10%'],['molla','il doppio',1]],serve="Ba2.2.1",
 fonti=[("Deutsche Börse, i nuovi fondi a leva in Borsa: 2×, il massimo per un fondo europeo (in inglese)","https://live.deutsche-boerse.com/news/six-new-etfs"),("SEC e FINRA, i rischi dei fondi a leva per chi li tiene a lungo","https://www.sec.gov/files/investor/pubs/leveragedetfs-alert.htm")],
 vero="Cerca un fondo con «2x» o «daily» nel nome. Metti il suo grafico di un anno accanto a quello dell'indice che segue. Prendi la crescita dell'indice e raddoppiala: è il numero del fondo? Più l'indice è andato su e giù, più sono lontani.")

racconto('Az1',9,"Siamo alle montagne russe. Rally ha pagato un biglietto e ne ha fatti altri tre a credito. Il vagoncino è in cima, e adesso scende.",
 ["dire quanto può perdere chi scommette al ribasso","trovare il prezzo a cui la banca ti chiama","spiegare perché il doppio di ogni giorno non è il doppio di un anno"])
consegna('Az1-9-1',"Alza il prezzo finché hai perso il doppio di quello che avevi incassato","Hai preso in prestito 200 azioni e le hai vendute a 5 €: hai incassato 1.000 €. Intanto l'azienda ha pagato 0,20 € per azione, e quei 40 € li devi a chi te le ha prestate.","almeno 2.000 € persi, al primo prezzo che basta")
consegna('Az1-9-2',"Arriva a dicembre senza che la banca venda le tue azioni","Hai 8.000 €. Puoi comprare di più con soldi presi in prestito. Ma se di tuo resta meno di un quarto di quello che valgono le azioni, la banca le vende tutte.","dodici mesi, e nessuna telefonata")
consegna('Az1-9-3',"Porta l'indice a 99 per due strade, e scopri quanto ti resta","Hai 100 € in un fondo americano a leva 3: ogni giorno fa il triplo dell'indice, in giù e in su.","cinque conti, e due strade a confronto")
