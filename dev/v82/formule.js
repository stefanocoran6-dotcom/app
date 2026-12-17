// I dati qui riguardano il procedimento, mai la soluzione. Le risposte e i
// punteggi restano nelle lezioni. Per i casi storici distinguiamo anche il passo.
const regoleBase82={
 '1-2/3':['I = C × i × n','2.000 × 0,03 × 1','Cerchi solo gli interessi I. C è il prestito, i è il tasso annuo diviso per 100 e n indica gli anni. Il 3% diventa 0,03.'],
 '1-2/4':['M = C + C × i × n','2.000 + 2.000 × 0,03 × 4','Il montante M comprende il capitale C e gli interessi. Per n anni il tasso i si applica sempre agli stessi 2.000 €.'],
 '1-4/4':['Nuovo prezzo = prezzo × (1 + rincaro)','200 × (1 + 0,05)','L’1 conserva l’intero prezzo di partenza. Lo 0,05 aggiunge il 5% di quel prezzo.'],
 '1-5/3':['Tasso reale ≈ rendimento − inflazione','3,5% − 2%','Qui basta una stima. Sottrai la crescita dei prezzi dal rendimento dello stesso anno. Il segno ≈ indica un valore approssimato.'],
 '7-1/4':['Saldo = entrate − spese totali','1.900 − (1.050 + 620)','Somma le uscite fisse e quelle variabili prima di sottrarle.'],
 '7-2/5':['Desideri = netto mensile × 30%','2.200 × 0,30','Nel criterio proposto il 30% del netto è il tetto per i desideri. Trenta su cento si scrive 0,30.'],
 '7-3/3':['Riserva = spesa mensile × mesi','1.650 × 4','Ogni mese richiede un’altra mensilità di spese. Qui si ipotizzano spese costanti.'],
 '7-4/3':['Quota mensile = cifra mancante ÷ mesi','1.800 ÷ 10','Immagina dieci buste uguali. Qui parti da zero e non conti interessi.'],
 '12-2/3':['Durata ≈ mesi utili ÷ 2','30 ÷ 2','Per la NASpI si conta metà delle settimane di contribuzione utili degli ultimi quattro anni. Qui semplifichiamo usando mesi interi e ipotizziamo che tutti i periodi siano utili.'],
 '12-3/3':['Imposta lorda = somma delle imposte per fascia','28.000 × 0,23 + (40.000 − 28.000) × 0,33','Applica il 23% ai primi 28.000 €. Solo i 12.000 € che superano quella soglia entrano nella seconda fascia.'],
 '12-4/5':['Detrazione = spesa oltre la franchigia × 19%','(829,11 − 129,11) × 0,19','Togli la franchigia una volta dal totale annuo. Nel caso proposto le spese sono ammesse e l’imposta è sufficiente per usare la detrazione.'],
 '12-5/5':['Tetto dell’anticipo = TFR maturato × 70%','26.000 × 0,70','Nel caso ordinario dell’esercizio si ipotizzano soddisfatti i requisiti. Il tetto si calcola sul TFR già accumulato.'],
 '11-1/4':['Media = somma dei saldi mensili ÷ mesi','(7.500 + 3.000 × 2) ÷ 3','Qui i mesi hanno la stessa durata. Il secondo saldo pesa il doppio perché resta sul conto per due mesi.'],
 '11-2/5':['Risparmio = prezzo in euro − costo convertito','129 − 100 × 1,20 × 1,025','Prima cambia le sterline in euro. La banca aggiunge il 2,5%, quindi moltiplica per 1,025.'],
 '4-1/3':['Interessi = debito a inizio anno × tasso','2.310 × 0,10','La prima rata ha già ridotto il debito. Il secondo anno gli interessi maturano su quello che resta.'],
 '4-1/4':['Quota capitale = rata − interessi','1.331 − 121','La rata paga prima gli interessi dell’anno. La parte rimanente riduce il debito.'],
 '4-2/3':['TAEG del caso = costi ÷ prestito × 100','(600 + 150) ÷ 10.000 × 100','Questa scorciatoia vale qui perché incassi tutto subito e rimborsi in un’unica data esattamente dopo un anno, spese incluse. Con più rate servono le date dei flussi.'],
 '4-4/5':['Interessi evitati = debito ridotto × tasso','500 × 0,18','Confronta due saldi che differiscono di 500 € per un anno intero, allo stesso tasso.'],
 '4-6/2':['Addebito del mese = somma delle rate in scadenza','240 ÷ 3 + 180 ÷ 3 + 90 ÷ 3','A novembre cade una rata di ciascun acquisto. Ogni rata vale un terzo del relativo prezzo.'],
 '4-7/5':['Soglia ordinaria = durata × 2/5','120 × 2 ÷ 5','Dividi la durata iniziale in cinque parti uguali e contane due. La domanda riguarda la regola ordinaria del rinnovo.'],
 '13-1/4':['Incidenza = canone annuo ÷ prezzo × 100','750 × 12 ÷ 180.000 × 100','Allinea le durate. Il canone indicato copre un mese, mentre qui serve un anno.'],
 '13-2/4':['Spazio per la rata = netto ÷ 3 − altre rate','3.300 ÷ 3 − 250','Nella regola indicativa proposta, il terzo del reddito deve coprire tutte le rate. Quella dell’auto ne usa già una parte.'],
 '13-3/2':['Fondi propri = prezzo − prestito','240.000 − (230.000 × 0,80)','La banca applica l’80% alla perizia. La differenza si calcola sul prezzo da pagare al venditore.'],
 '13-4/2':['Imposta = valore catastale × 2%','600 × 115,5 × 0,02','Nel caso prezzo-valore, ricava la base dalla rendita. Confronta il risultato con il minimo di 1.000 € e prendi il maggiore.'],
 '8-1/3':['Costo per auto = danni attesi ÷ auto','100 × 3.000 ÷ 5.000','Prima stima il costo complessivo dei sinistri, poi dividilo fra tutte le auto assicurate. Qui sono escluse le spese di gestione.'],
 '8-2/2':['Rimborso = danno − franchigia','1.900 − 250','La compagnia rimborsa la parte sopra la franchigia. Se il danno fosse inferiore alla franchigia, il rimborso sarebbe zero.'],
 '8-2/4':['A tuo carico = danno − rimborso','130.000 − 100.000','Il rimborso si ferma al massimale. Qui il danno lo supera e la parte in eccesso resta a te.'],
 '8-4/3':['Pagamento promesso = raccolta × tasso mensile','200 × 2.000 × 0,05','Calcola prima i soldi raccolti. Il 5% è una promessa dello schema, senza alcuna garanzia di pagamento.'],
 '8-6/3':['Copertura = debito + spesa annua × anni','120.000 + 24.000 × 3','Conta il debito una volta e la spesa per ciascun anno previsto.'],
 '9-1/4':['Versamenti = quota mensile × numero di mesi','150 × 12 × 8','Trasforma gli anni in mesi. Qui conta soltanto quanto è entrato nel piano.'],
 '9-2/2':['Quote totali = somma delle quote acquistate','10 + 12,5 + 8','Le quantità si sommano anche quando cambiano i prezzi di acquisto.'],
 '9-2/4':['Valore attuale = quote × prezzo di oggi','100 × 13','Per calcolare il controvalore oggi bastano quantità e prezzo corrente. Il denaro versato serve se vuoi misurare il guadagno.'],
 '9-3/2':['Anni per il raddoppio ≈ 72 ÷ tasso in %','72 ÷ 3','La regola del 72 dà una stima. Qui il 3% entra come 3 perché la regola usa il tasso in punti percentuali.'],
 '9-3/4':['Anni per il raddoppio ≈ 72 ÷ inflazione in %','72 ÷ 4','Il rincaro si accumula sui prezzi già aumentati. Nella stima del 72 inserisci 4 per il 4%.'],
 '9-4/4':['Vendita = azioni attuali − valore desiderato','14.000 − (20.000 × 0,50)','La metà si calcola sul totale del portafoglio. Vendi solo la parte che supera quel valore.'],
 '10-1/3':['Media attesa = somma degli esiti pesati','0,50 × 300 + 0,50 × (−200)','Supponiamo una moneta equa. Pesa ciascun esito per la sua probabilità e mantieni il segno della perdita.'],
 '10-2/4':['Rialzo in % = (obiettivo ÷ prezzo attuale − 1) × 100','(80 ÷ 20 − 1) × 100','Parti dai 20 € rimasti. Togliendo 1 dal rapporto separi l’aumento dal capitale di partenza.'],
 '10-3/3':['Totale = capitale × fattore di calo × fattore di rialzo','8.000 × 0,75 × 1,40','Dopo il calo resta il 75%. Il rialzo si applica alla somma rimasta.'],
 '10-4/3':['Peso in % = spese annue ÷ capitale × 100','25 × 6 ÷ 5.000 × 100','Somma tutte le commissioni dell’anno prima di dividerle per il capitale.'],
 '14-2/3':['Pensione annua = montante × coefficiente','300.000 × 0,05608','Nel caso contributivo proposto dividi il coefficiente percentuale indicato per 100. Qui si chiede la cifra lorda annua.'],
 '14-3/3':['Risparmio fiscale = deduzione × aliquota marginale','1.500 × 0,33','Qui ipotizziamo che il versamento sia interamente deducibile e che tutta la deduzione ricada nella medesima fascia.'],
 '15-1/2':['Crescita reale ≈ crescita nominale − rincaro','3,5% − 2,7%','Per questa stima togli la quota di crescita dovuta ai prezzi.'],
 '15-2/5':['Interessi sul PIL = debito sul PIL × tasso medio','140 × 0,03','Pensa a 100 € di PIL. Su 140 € di debito il tasso indicato è 3 su 100.'],
 '15-3/2':['Punti base = differenza in punti percentuali × 100','(4,27 − 3,25) × 100','Usa i due rendimenti in percentuale sulla stessa scadenza. Un punto percentuale vale cento punti base.'],
 '15-4/2':['Variazione in % = (nuovo − iniziale) ÷ iniziale × 100','(40.600 − 40.000) ÷ 40.000 × 100','Il guadagno in punti va confrontato con la chiusura del giorno precedente.']
};

// Nelle 52 lezioni pratiche il suggerimento è già specifico dell’esercizio.
const regoleCasi82={
 rate:['Extra = spese iniziali + numero di rate × costo per rata','15 + 10 × 3'],
 scadenze:['Ammanco = uscite in scadenza − saldo disponibile','(190 + 160) − 310'],
 riserva:['Mesi coperti = riserva residua ÷ spesa mensile','(4.500 − 900) ÷ 900'],
 abbonamento:['Mesi di pareggio = costo annuale ÷ costo mensile','126 ÷ 14'],
 spesa:['Costo al kg = prezzo ÷ grammi × 1.000','2,40 ÷ 200 × 1.000'],
 casa:['Saldo = disponibilità iniziale − uscite','4.200 − 850 − 1.700 − 250'],
 stipendio:['Lordo per pagamento = lordo annuo ÷ mensilità','28.000 ÷ 14'],
 prenotazione:['Disponibile = saldo − blocchi − nuovi addebiti','620 − 100 − 45'],
 franchigia:['Rimborso per sinistro = danno oltre la franchigia','(300 − 100) + (480 − 100)'],
 sconto:['Prezzo finale = prezzo × (1 − sconto 1) × (1 − sconto 2)','200 × 0,75 × 0,90'],
 quota:['Valore per quota = (attività − debiti) ÷ quote','(101.000 − 5.000) ÷ 4.000'],
 commissioni:['Costo in % = totale commissioni ÷ acquisti × 100','6 × 3 ÷ 900 × 100'],
 ribilancia:['Da aggiungere = nuovo totale × peso desiderato − azioni già in portafoglio','(800 + 200) × 0,50 − 450'],
 ancora:['Recupero in % = (obiettivo − prezzo) ÷ prezzo × 100','(120 − 75) ÷ 75 × 100'],
 pensione:['Divario = spese annue − entrate annue','1.600 × 12 − 1.400 × 13'],
 fattura:['Credito residuo = fattura × (1 − quota incassata)','1.200 × (1 − 0,25)'],
 cambio:['Euro = dollari ÷ dollari per euro','750 ÷ 1,25'],
 titolo:['Punti base = differenza in punti percentuali × 100','(3,85 − 3,20) × 100'],
 'sconto-tempo':['C = M ÷ (1 + i)ⁿ','882 ÷ 1,05²','M è la cifra futura, C il valore di oggi, i il tasso per periodo e n il numero di periodi. Dividi per 1,05 una volta per ogni anno da percorrere all’indietro.'],
 effettivo:['I = C × [(1 + i)ⁿ − 1]','2.000 × (1,05² − 1)','C è il capitale. Qui i è il 5% per semestre e n vale 2 semestri. Togli 1 dal fattore finale perché la domanda chiede solo gli interessi I.'],
 rendita:['Saldo = primo versamento × (1 + tasso) + secondo versamento','200 × 1,05 + 200'],
 perpetua:['Valore = prima borsa ÷ (tasso − crescita)','240 ÷ (0,06 − 0,02)','Questa formula richiede pagamenti perpetui a crescita costante, il primo fra un anno, e un tasso di sconto superiore alla crescita.'],
 montagne:['Saldo = capitale × fattore del primo anno × fattore del secondo','400 × 1,25 × 0,90'],
 flussi:['Rendimento in % = (fattore 1 × fattore 2 − 1) × 100','[(220 ÷ 200) × (525 ÷ 500) − 1] × 100'],
 mediana:['Mediana con dati pari = somma dei due centrali ÷ 2','(12 + 18) ÷ 2'],
 dispersione:['Deviazione standard = √(media degli scarti al quadrato)','√[((12 − 18)² + (24 − 18)²) ÷ 2]'],
 correlazione:['Correlazione = covarianza ÷ prodotto delle deviazioni standard','12 ÷ (4 × 6)'],
 coppia:['Volatilità con correlazione zero = √[(peso A × volatilità A)² + (peso B × volatilità B)²]','√[(0,5 × 6)² + (0,5 × 8)²]'],
 atteso:['Valore atteso = somma di ogni incasso × la sua probabilità','100 × 0,30 + 20 × 0,70'],
 bayes:['Quota in % = veri allarmi ÷ tutti gli allarmi × 100','18 ÷ (18 + 12) × 100'],
 binomiale:['Probabilità in % = casi favorevoli ÷ casi equiprobabili × 100','4 ÷ 16 × 100'],
 coda:['z = (valore − media) ÷ deviazione standard','(55 − 40) ÷ 5'],
 campione:['Errore standard = deviazione standard ÷ √(numero di dati)','36 ÷ √81'],
 intervallo:['Limite superiore = media + fattore × errore standard','120 + 1,96 × 5'],
 test:['Probabilità in % = sequenze estreme ÷ sequenze equiprobabili × 100','(1 + 1) ÷ 32 × 100'],
 potenza:['Tasso di rilevamento in % = anomalie trovate ÷ anomalie reali × 100','(250 − 50) ÷ 250 × 100'],
 retta:['Residuo = valore osservato − previsione','82 − (10 + 3 × 20)'],
 rquadro:['R² in % = (1 − somma residua dei quadrati ÷ somma totale dei quadrati) × 100','(1 − 100 ÷ 500) × 100'],
 multipla:['Previsione = intercetta + somma dei contributi','0,2 + 1,2 × 3 + 0,5 × (−2)'],
 corretto:['R² corretto = 1 − (1 − R²) × (n − 1) ÷ (n − k − 1)','[1 − (1 − 0,55) × 20 ÷ 18] × 100','n è il numero di dati e k quello delle variabili esplicative senza l’intercetta. Moltiplica per 100 soltanto per scrivere il risultato in percentuale.'],
 ventaglio:['Rapporto = media dei quadrati B ÷ media dei quadrati A','[(144 + 144) ÷ 2] ÷ [(9 + 9) ÷ 2]'],
 gemelle:['VIF = 1 ÷ (1 − R² ausiliario)','1 ÷ (1 − 0,90)'],
 odds:['Probabilità = odds ÷ (1 + odds)','[(1 ÷ 3 × 3) ÷ (1 + 1 ÷ 3 × 3)] × 100','Prima moltiplica gli odds iniziali di 1 a 3 per il fattore 3. Trasformali in probabilità, poi moltiplica per 100.'],
 soglia:['Soglia in % = costo del controllo ÷ perdita evitata × 100','6 ÷ 60 × 100'],
 autoregressione:['Previsione successiva = base + coefficiente × ultimo valore','30 + 0,5 × (30 + 0,5 × 100)'],
 stagionale:['MAE = somma degli errori assoluti ÷ numero di errori','(40 + 20 + 30) ÷ 3'],
 alberi:['Divario in punti = accuratezza iniziale in % − accuratezza di verifica in %','96 − (170 ÷ 200 × 100)'],
 cluster:['Distanza = √(scarto orizzontale² + scarto verticale²)','√(3² + 4²)'],
 matrice:['Richiamo in % = anomalie rilevate ÷ anomalie reali × 100','27 ÷ (27 + 9) × 100'],
 futuro:['Media = somma dei dati di addestramento ÷ numero dei dati usati','(10 + 12 + 20) ÷ 3'],
 sopravvissuti:['Perdita = capitale iniziale − ricavo complessivo','3 × 100 − (120 + 110 + 40)'],
 backtest:['Probabilità di almeno un allarme = 1 − probabilità di nessun allarme','(1 − 0,90²) × 100','Per le due prove indipendenti moltiplica tra loro le probabilità di evitare l’allarme. Togli il prodotto da 1 e passa alla percentuale.']
};
const metodoNum82=(l,st)=>{
 if(l.mercato82)return [l.schedaMercato82[2],st.soluzione,st.hint];
 if(l.key==='basi-1-3'&&st.n===4)return composto82(2000,10,2);
 if(!l.caso82)return l.key.startsWith('basi-')?regoleBase82[l.key.slice(5)+'/'+st.n]:null;
 const [rule,calc,tip]=regoleCasi82[l.key.slice(8)]||[];
 if(!rule)return null;
 return [rule,calc,tip||st.hint];
};

// Allenati genera sempre i propri numeri e il conto specifico. L’etichetta
// sopra il conto spiega quale operazione si sta eseguendo.
const regoleAllenati82={
 rate:['Totale = rata × mesi','Rata = totale ÷ mesi','Costo = totale rate + spese − prestito ricevuto'],
 budget:['Saldo = entrate − spese','Quota mensile = cifra mancante ÷ mesi','Risparmio medio = entrate mensili − uscite mensili − spesa annua ÷ 12'],
 tempo:['Interessi di un anno = capitale × tasso','M = C × (1 + i)ⁿ','C = M ÷ (1 + i)ⁿ'],
 reale:['Prezzo finale = prezzo × (1 + rincaro)','Prezzo finale = prezzo iniziale × (1 + rincaro)ⁿ','Tasso reale in % = [(1 + rendimento) ÷ (1 + inflazione) − 1] × 100'],
 premio:['Frequenza su 100 = sinistri ÷ polizze × 100','Premio puro = sinistri × costo medio ÷ polizze','Premio puro = sinistri × costo medio aggiornato ÷ polizze'],
 riserva:['Riserva = costo finale − pagato','Riserva = pagato × (fattore − 1)','Variazione = pagamenti + riserva finale − riserva iniziale'],
 margini:['Risultato operativo = ricavi − costi operativi','Margine in % = risultato operativo ÷ ricavi × 100','Margine in % = (ricavi − costi variabili − costi fissi) ÷ ricavi × 100'],
 costi:['Costo = patrimonio medio × aliquota','Risparmio = patrimonio medio × differenza tra aliquote','Saldo = capitale × (1 + rendimento) × (1 − costo percentuale)'],
 titoli:['Cedola = nominale × tasso cedolare','Rendimento immediato in % = cedola annua ÷ prezzo × 100','Prezzo = flusso 1 ÷ (1 + tasso) + flusso 2 ÷ (1 + tasso)²'],
 azioni:['Utile per azione = utile ordinario ÷ azioni','P/E = prezzo ÷ utile per azione','Valore per azione = utile per azione × multiplo'],
 portafoglio:['Valore azioni = patrimonio × peso azioni','Rendimento = peso A × rendimento A + peso B × rendimento B','Valore finale = somma dei capitali finali delle due parti'],
 valuta:['Dollari = euro × cambio in dollari per euro','Euro = dollari ÷ cambio in dollari per euro','Perdita = euro pagati − euro recuperati'],
 dati:['Media = somma dei rendimenti ÷ numero di dati','Rendimento in % = (fattore 1 × fattore 2 − 1) × 100','Tasso annuo in % = [√(fattore 1 × fattore 2) − 1] × 100'],
 opzioni:['Valore della call = maggiore tra zero e prezzo meno esercizio','Profitto = valore della call − premio','Profitto = contratti × azioni per contratto × (valore della put − premio)'],
 immobili:['Canone annuo = affitto mensile × 12','Reddito netto = canone annuo − spese operative','Valore = reddito netto annuo ÷ tasso di capitalizzazione'],
 imposta:['Imposta = interessi × aliquota','Netto = lordo × (1 − aliquota)','Lordo = netto ÷ (1 − aliquota)']
};
const regoleScelta82={
 'basi-1-2':'Interessi semplici = capitale × tasso × anni',
 'basi-1-4':'Tasso reale ≈ rendimento − inflazione',
 'basi-1-5':'Tasso reale ≈ rendimento − inflazione',
 'basi-1-5#1':'Tasso reale ≈ rendimento − inflazione',
 'basi-7-1':'Saldo = entrate − uscite','basi-7-2':'Risparmio = reddito × quota per il risparmio',
 'basi-7-3':'Riserva = spese essenziali mensili × mesi coperti',
 'basi-7-4':'Risparmio mensile = cifra mancante ÷ mesi',
 'basi-12-2':'Contributi = imponibile × aliquota contributiva totale',
 'basi-12-3':'IRPEF lorda = somma delle imposte su ciascuno scaglione',
 'basi-12-4':'Risparmio nella stessa fascia = deduzione × aliquota marginale',
 'basi-12-5#1':'Rivalutazione annua lorda = 1,5% + 0,75 × inflazione',
 'basi-4-1':'Interessi del primo anno = debito iniziale × tasso',
 'basi-13-2':'Stima con la regola del terzo = netto mensile ÷ 3 − altre rate',
 'basi-8-2#1':'Rimborso = danno oltre la franchigia, minimo zero',
 'basi-2-1':'Quota in % = azioni possedute ÷ azioni totali × 100',
 'basi-2-4':'Valore di una quota = patrimonio netto ÷ quote',
 'basi-2-5':'Riserva = spesa mensile × mesi',
 'basi-3-2':'Rendimento = somma dei rendimenti moltiplicati per i rispettivi pesi',
 'basi-3-3':'Recupero in % = (prezzo iniziale ÷ prezzo attuale − 1) × 100',
 'basi-3-4':'Rendimento netto stimato ≈ rendimento lordo − costi in %',
 'basi-9-2':'Prezzo medio = spesa totale ÷ quote totali',
 'basi-9-3':'Tasso annuo in % ≈ 72 ÷ anni per il raddoppio',
 'basi-9-3#1':'Anni per il raddoppio ≈ 72 ÷ tasso annuo in %',
 'basi-5-1':'Patrimonio netto = attività − passività',
 'basi-5-2':'Margine netto in % = (ricavi − costi totali) ÷ ricavi × 100',
 'basi-5-3':'In questo caso, variazione di cassa = utile − vendite ancora da incassare',
 'basi-5-4':'P/E = prezzo ÷ utile per azione',
 'basi-6-2':'Euro = dollari ÷ dollari per euro',
 'studio-Nu1-1':'Cifra futura = cifra di oggi × (1 + tasso)',
 'studio-Nu1-2':'Valore oggi = rata 1 ÷ (1 + tasso) + rata 2 ÷ (1 + tasso)²',
 'studio-Nu1-3':'Saldo = capitale × (1 + rialzo) × (1 − calo)',
 'studio-Nu1-4':'Posizione centrale = (numero dispari di dati + 1) ÷ 2',
 'studio-Nu1-5':'A correlazione zero, volatilità = √[(peso A × volatilità A)² + (peso B × volatilità B)²]',
 'studio-Nu1-6':'Probabilità in % = veri allarmi ÷ segnalazioni × 100',
 'studio-Nu1-10':'Previsione = base + coefficiente × numero di negozi',
 'studio-Nu2-3':'Odds = probabilità ÷ (1 − probabilità). Poi usa probabilità = nuovi odds ÷ (1 + nuovi odds)',
 'studio-Nu2-6':'Richiamo in % = frodi rilevate ÷ frodi reali × 100',
 'studio-Nu2-7':'Falsi segnali attesi = test senza effetto reale × livello del test',
 'pratica-rate':'Costo extra = apertura + numero rate × costo di ogni addebito',
 'pratica-scadenze':'Saldo alla data = saldo iniziale + accrediti ricevuti − addebiti avvenuti',
 'pratica-riserva':'Autonomia = riserva ÷ spesa mensile',
 'pratica-abbonamento':'Mesi di pareggio = costo annuale ÷ costo mensile',
 'pratica-spesa':'Prezzo al chilo = prezzo ÷ grammi × 1.000',
 'pratica-spesa#1':'Prezzo al litro = prezzo ÷ millilitri × 1.000',
 'pratica-abbonamento#1':'Risparmio = costo annuo − mesi usati × costo mensile',
 'pratica-casa':'Liquidità richiesta = canone + deposito',
 'pratica-casa#1':'Spesa definitiva = deposito − rimborso',
 'pratica-stipendio':'Lordo annuo = lordo per mensilità × mensilità',
 'pratica-prenotazione':'Disponibile = saldo precedente − somma bloccata',
 'pratica-franchigia':'Rimborso = danno oltre la franchigia, minimo zero',
 'pratica-franchigia#1':'Rimborso = danno oltre la franchigia, minimo zero',
 'pratica-sconto':'Prezzo finale = prezzo × (1 − primo sconto) × (1 − secondo sconto)',
 'pratica-sconto#1':'Prezzo finale = prezzo × (1 + rialzo) × (1 − calo)',
 'pratica-quota':'Valore unitario = patrimonio netto ÷ quote',
 'pratica-commissioni#1':'Spese annue = costo mensile × 12 + costo per ordine × ordini',
 'pratica-commissioni':'Costo in % = commissione ÷ ordine × 100',
 'pratica-ribilancia':'Somma da spostare = azioni attuali − valore desiderato',
 'pratica-ancora':'Rialzo in % = (obiettivo ÷ prezzo attuale − 1) × 100',
 'pratica-pensione':'Divario annuo = spese annue − entrate annue',
 'pratica-fattura':'Variazione di cassa = incassi effettivi − pagamenti effettivi',
 'pratica-cambio':'Euro = dollari ÷ dollari per euro',
 'pratica-titolo':'Variazione relativa in % = differenza ÷ valore iniziale × 100',
 'pratica-titolo#1':'Nuovo tasso in % = vecchio tasso in % − punti base di calo ÷ 100',
 'pratica-sconto-tempo':'Valore attuale = importo futuro ÷ (1 + tasso annuo)²',
 'pratica-effettivo#1':'Tasso annuo = (1 + tasso semestrale)² − 1',
 'pratica-rendita':'Valore finale = prima rata × (1 + tasso)² + seconda rata × (1 + tasso) + terza rata',
 'pratica-perpetua':'Valore attuale = rata annua costante ÷ tasso annuo',
 'pratica-montagne':'Saldo = capitale × fattore anno 1 × fattore anno 2',
 'pratica-montagne#1':'Tasso annuo = √(saldo finale ÷ capitale iniziale) − 1',
 'pratica-flussi':'Guadagno = saldo finale − capitale iniziale − versamenti',
 'pratica-mediana':'Posizione centrale = (numero dispari di dati + 1) ÷ 2',
 'pratica-atteso':'Premio medio = somma dei premi pesati per la loro probabilità',
 'pratica-bayes':'Probabilità in % = false segnalate ÷ tutte le segnalate × 100',
 'pratica-binomiale':'Sequenze = numero di modi di collocare l’unico errore',
 'pratica-coda':'z = (valore − media) ÷ deviazione standard',
 'pratica-campione':'Errore standard = deviazione standard ÷ √(numero di dati)',
 'pratica-intervallo':'Estremi = stima centrale ± margine di errore',
 'pratica-test':'Probabilità in % = casi favorevoli ÷ casi equiprobabili × 100',
 'pratica-potenza#1':'Potenza = 1 − probabilità di errore di secondo tipo',
 'pratica-retta#1':'Valore osservato = previsione + residuo',
 'pratica-rquadro':'R² = 1 − errore quadratico residuo ÷ errore quadratico iniziale',
 'pratica-multipla':'Previsione = 0,2 + 1,2 × mercato + 0,5 × settore',
 'pratica-multipla#1':'Variazione prevista = coefficiente del settore × variazione del settore',
 'pratica-odds':'Odds = eventi ÷ non eventi',
 'pratica-odds#1':'Probabilità = odds ÷ (1 + odds)',
 'pratica-autoregressione':'Previsione = base + coefficiente × ultimo valore',
 'pratica-autoregressione#1':'Livello stabile = base ÷ (1 − coefficiente)',
 'pratica-matrice':'Accuratezza in % = decisioni corrette ÷ casi totali × 100',
 'pratica-sopravvissuti':'Media osservata = somma dei rendimenti visibili ÷ numero di fondi visibili',
 'pratica-backtest':'Falsi successi attesi = prove prive di vantaggio × probabilità di falso allarme'
};
const corsiBase82=['Ba1','Ba2','Nu1','Nu2'];
const contaLezioni82=c=>c.caps.reduce((tot,x)=>tot+(x.u?unitLessons(x.u).length:0),0);
const superscritti82=s=>s.replace(/\^(\d+)/g,(_,n)=>[...n].map(x=>'⁰¹²³⁴⁵⁶⁷⁸⁹'[x]).join(''));
const cifraF82=(n,min=0)=>n.toLocaleString('it-IT',{useGrouping:'always',minimumFractionDigits:min,maximumFractionDigits:2});
const importo82=n=>cifraF82(n,2)+' €';
function composto82(C,p,n,periodo='anno'){
 const i=p/100, fattore=(1+i).toLocaleString('it-IT',{minimumFractionDigits:2,maximumFractionDigits:5});
 const P=p.toLocaleString('it-IT')+'%', N=n===1?periodo:periodo==='anno'?'anni':'semestri';
 return ['M = C × (1 + i)ⁿ',superscritti82(cifraF82(C)+' × (1 + '+i.toLocaleString('it-IT',{minimumFractionDigits:2,maximumFractionDigits:5})+')^'+n),
   'La parentesi conserva il capitale e aggiunge il rendimento. L’esponente '+n+' conta i periodi in cui maturano gli interessi. Arrotonda solo il risultato finale.',
   {C,p,n,fattore,first:importo82(C*(1+i)),periodo,steps:[
    ['C',cifraF82(C)+' €','capitale iniziale'],
    ['i',P+' = '+i.toLocaleString('it-IT',{minimumFractionDigits:2,maximumFractionDigits:5}),'tasso per '+periodo],
    ['n',n+' '+N,'numero di periodi'],
    ['M','?','capitale finale, interessi inclusi']
   ]}];
}
// Le stime su dati storici e le domande di conoscenza restano senza
// formule. Nelle altre si può vedere il metodo e poi tentare una previsione.
const stime82={
 '1-1':['Caffè acquistabili = soldi disponibili ÷ prezzo futuro','100 ÷ 2','I soldi nel cassetto restano gli stessi. Il prezzo da usare è quello del giorno in cui andrai al bar.'],
 '1-2':['Interessi = capitale × tasso annuo × anni','1.000 × 0,05 × 3','Il 5% è 5 su 100, cioè 0,05. Ogni anno ricevi la stessa cifra. I 1.000 € che ti tornano alla fine erano già tuoi.'],
 '1-4':['Potere d’acquisto = somma ÷ (1 + rincaro annuo)ⁿ','1.000 ÷ 1,03¹⁰','n conta gli anni. Per esprimere il valore in prezzi di oggi dividi per 1,03 dieci volte, una per ogni rincaro.'],
 '7-1':['Spesa annua = costo al giorno × giorni di lavoro','6 × 220','Conta solo i giorni in cui Giulia va al bar. Il prezzo comprende sia il caffè sia il panino.'],
 '7-2':['Risparmio mensile = stipendio × quota da mettere da parte','1.600 × 0,20','Su ogni 100 € ne metti da parte 20. Per usare la quota nel calcolo dividi 20 per 100.'],
 '7-3':['Mesi necessari = riserva desiderata ÷ risparmio mensile','(1.400 × 3) ÷ 150','La riserva deve pagare tre mesi di spese. Una volta trovato il totale, conta quanti versamenti da 150 € lo coprono.'],
 '7-4':['Risparmio mensile = obiettivo ÷ mesi','6.000 ÷ (2 × 12)','Ogni anno comprende dodici versamenti. Dividi la cifra da raccogliere in parti uguali perché qui gli interessi sono zero.'],
 '12-1':['Netto medio per mensilità = (lordo annuo − trattenute annue) ÷ 13','(30.000 − trattenute annue) ÷ 13','La sola RAL non determina il netto. Stima quanto rimarrà dopo contributi e imposte. Il risultato successivo è un esempio per Marco.'],
 '12-2':['Costo del caso ≈ lordo + contributi a carico dell’azienda + quota TFR','30.000 + 30.000 × 0,2381 + 30.000 ÷ 13,5','Usa le ipotesi semplificate della lezione. Il costo effettivo dipende anche dal contratto e dalle altre voci a carico dell’azienda.'],
 '12-5':['Quota TFR del caso = retribuzione utile ÷ 13,5 − contributo','30.000 ÷ 13,5 − 30.000 × 0,005','Qui ipotizziamo che tutta la retribuzione sia utile al TFR e si applichi il contributo dello 0,5%. Le due operazioni partono dalla stessa base.'],
 '4-1':['Interessi totali = rata annua × anni − prestito','Rata = 3.310 × 0,10 ÷ (1 − 1,10⁻³)','Con tre rate uguali a fine anno la rata si trova dividendo gli interessi del primo anno per il fattore tra parentesi. 1,10⁻³ equivale a 1 ÷ 1,10³. Sottrai il prestito dal totale delle tre rate.'],
 '4-3':['Aumento = rata al 5% − rata al 3%','Rata = 150.000 × i ÷ [1 − 1 ÷ (1 + i)³⁰⁰]','Per rate costanti a fine mese, i è il tasso mensile. Prova prima 0,05 ÷ 12 e poi 0,03 ÷ 12. In 25 anni paghi 300 rate. Confronta le due rate senza arrotondarle prima.'],
 '4-4':['Interessi versati = debito × tasso annuo × anni','2.000 × 0,18 × 5','Pagando solo gli interessi lasci il debito invariato. Il 18% si calcola sempre sugli stessi 2.000 €.'],
 '4-5':['Costo totale = prezzo + spese iniziali + spese sulle rate','1.200 + 30 + 12 × 2','Paghi la pratica una volta sola e la commissione dodici volte, anche con un tasso di interesse pari a zero.'],
 '4-7':['Rata massima nel caso = netto mensile medio ÷ 5','1.500 ÷ 5','Un quinto significa una parte su cinque uguali. Qui la media mensile data nell’esempio comprende la tredicesima.'],
 '13-2':['Capitale = rata × [1 − 1 ÷ (1 + i)ⁿ] ÷ i','(3.000 ÷ 3) × [1 − 1 ÷ (1 + i)³⁰⁰] ÷ i','La regola indicativa del caso usa un terzo del netto. Le rate sono a fine mese. i vale 0,035 ÷ 12 e n conta i 300 mesi. Escludiamo spese e altri debiti.'],
 '13-3':['Fondi propri = prezzo − prestito','200.000 − 190.000 × 0,80','Il prestito copre l’80% del valore della perizia. Per trovare quanto manca usa invece il prezzo concordato con il venditore.'],
 '13-4':['Spese extra = imposte + agenzia + notaio + spese del mutuo','1.948 + 7.320 + 2.500 + 1.200','Sono cifre ipotetiche di questo acquisto. L’anticipo copre una parte del prezzo della casa e va tenuto separato dalle spese extra.'],
 '8-1':['Quota per famiglia = danno annuo medio ÷ famiglie','(2 × 100.000) ÷ 1.000','Somma il costo medio dei due incendi, poi ripartiscilo tra tutte le famiglie che partecipano.'],
 '8-2':['Rimborso = parte del danno oltre la franchigia','3.000 − 500','I primi 500 € sono a carico di Anna. Se il danno fosse inferiore alla franchigia, il rimborso sarebbe zero.'],
 '9-1':['Saldo = versamento × [(1 + i)ⁿ − 1] ÷ i','200 × [(1 + i)²⁴⁰ − 1] ÷ i','Ipotizza un 5% annuo effettivo costante e versamenti a fine mese. i è il tasso mensile equivalente, cioè 1,05 elevato a 1/12 meno 1. n conta 240 versamenti. Il primo cresce per 239 mesi, l’ultimo per zero.'],
 '9-3':['Anni per il raddoppio ≈ 72 ÷ tasso in percentuale','72 ÷ 6','Con la regola del 72 inserisci 6 per indicare il 6%. È una stima del tempo necessario a raddoppiare, se reinvesti gli interessi.'],
 '9-4':['Peso in % = valore delle azioni ÷ nuovo totale × 100','6.000 × 1,30 ÷ (6.000 × 1,30 + 4.000) × 100','Aggiorna il valore delle azioni anche al denominatore. Le obbligazioni valgono ancora 4.000 €.'],
 '10-1':['Valore atteso = somma dei risultati pesati per la loro probabilità','150 × 0,50 − 100 × 0,50','Con una moneta equa ogni esito pesa per metà. Il segno meno indica quanto perdi se esce croce.'],
 '10-2':['Perdita in % = (prezzo pagato − prezzo finale) ÷ prezzo pagato × 100','(40 − 16) ÷ 40 × 100','Luca ha comprato a 40 €. L’aumento precedente al suo acquisto non rientra nel suo risultato.'],
 '10-3':['Differenza = saldo dopo il recupero − ricavo della vendita','10.000 × 0,70 × 1,50 − 10.000 × 0,70','Dopo il calo resta il 70% della somma. Solo chi rimane investito, nello scenario descritto, beneficia del successivo rialzo.'],
 '10-4':['Costo = operazioni annue × costo unitario × anni','40 × 8 × 10','Prima trova quanto costano le commissioni di un anno. Poi ripeti quella spesa per dieci anni.'],
 '14-2':['Pensione mensile lorda ≈ montante contributivo × coefficiente ÷ 13','Contributi accumulati × coefficiente all’età di uscita ÷ 13','Nel modello contributivo della lezione il montante comprende i contributi rivalutati. Il coefficiente trasforma quel totale in pensione annua. Senza conoscere la storia dei versamenti si può solo fare una stima.']
};
function metodoStima82(l,st){
 if(!l?.key.startsWith('basi-')||st.options)return null;
 return l.key==='basi-1-3'?composto82(1000,5,30):stime82[l.key.slice(5)];
}
function metodoAllenati82(q){
 if(q.id==='tempo'&&q.liv===1&&q.capitalizzazione82){
   const {C,p,n}=q.capitalizzazione82;
   return composto82(C,p,n);
 }
 const t=regoleAllenati82[q.id]?.[q.liv];
 if(!t)return null;
 return [t,superscritti82(q.formula),ragiona82[q.id][q.liv]];
}
// Confronto tra operazioni simili. Lo stesso testo aiuta prima del conto
// e spiega il perché nella correzione, anche dopo una risposta corretta.
const ragiona82={
 rate:[
 'Un anno contiene dodici rate mensili. Moltiplica gli anni per 12, poi conta una rata per ciascun mese.',
 'Il totale include già gli interessi. Dividilo in tante parti uguali quanti sono i mesi del prestito.',
 'Somma tutte le rate e le spese iniziali. Togli i soldi ricevuti in prestito perché restituire il capitale non è un costo.'],
 budget:[
 'Parti da ciò che entra. Sottrai sia il costo della casa sia le altre spese. Il resto è la parte dello stipendio ancora disponibile.',
 'Togli dal traguardo ciò che hai già. Dividi solo la differenza per i mesi che hai a disposizione.',
 'La spesa annuale arriva una volta sola. Dividila per 12 per capire quanto pesa in un mese medio, poi toglila dal risparmio mensile.'],
 tempo:[
 'Il tasso indica quanti euro maturano su 100 € in un anno. Dividilo per 100 e moltiplica per la somma depositata. Qui cerchi solo gli interessi.',
 'Ogni anno gli interessi entrano nel capitale. Moltiplica il saldo aggiornato per lo stesso fattore, una volta per anno.',
 'M è l’incasso futuro. Per trovare C, il suo valore oggi, torna indietro di n anni. A ogni passo dividi per 1 più il tasso annuo i in decimale.'],
 reale:[
 'Il prezzo di partenza vale il 100%. Aggiungi il rincaro al 100%, poi dividi per 100 per ottenere il fattore da moltiplicare per il prezzo.',
 'Il rincaro del secondo anno si calcola sul prezzo già aumentato. L’esponente n conta gli anni in cui ripeti la moltiplicazione.',
 'Confronta quanto crescono i tuoi soldi con quanto cresce il costo del paniere. Il rapporto dice quanti panieri puoi acquistare rispetto a prima. Togli 1 per trovare la variazione.'],
 premio:[
 'Dividendo i sinistri per le polizze trovi quanti sinistri si verificano in media per polizza. Moltiplica per 100 per riferire la frequenza a cento polizze.',
 'Stima la spesa totale per i sinistri e ripartiscila fra tutte le polizze. In questo esempio il premio puro copre il costo atteso dei sinistri.',
 'Aumenta prima il costo medio di ogni sinistro. Moltiplicalo per il numero di sinistri attesi e distribuisci la spesa su tutte le polizze.'],
 riserva:[
 'Il costo finale comprende anche quanto è già stato pagato. Sottrai i pagamenti per isolare quanto resta da coprire.',
 'Moltiplicando il pagato per il fattore trovi il costo finale. Togliendo 1 dal fattore elimini la parte già pagata e ottieni solo la quota residua.',
 'Pagamenti e riserva residua formano la nuova stima di quanto occorreva all’inizio. Confrontala con la riserva iniziale per misurare la revisione del costo.'],
 margini:[
 'I ricavi misurano le vendite. Per capire quanto resta all’attività sottrai le spese operative dello stesso periodo.',
 'Prima trova quanto resta dopo i costi. Poi confrontalo con i ricavi. Moltiplicare per 100 ti dice quanti euro restano su ogni 100 € di vendite.',
 'Trova quanto lascia ogni bici dopo il suo costo variabile. Moltiplica per le bici vendute e sottrai i costi fissi una volta sola. Dividi per le vendite in euro e passa alla percentuale.'],
 costi:[
 'Dividi l’aliquota per 100 prima di applicarla al patrimonio medio. Ad esempio lo 0,2% corrisponde a 0,002.',
 'I due fondi hanno la stessa base. Sottrai l’aliquota minore da quella maggiore, poi applica la differenza al patrimonio medio.',
 'Aumenta prima il capitale del rendimento. Il costo si calcola su quel nuovo importo. Un costo dello 0,4% lascia il 99,6% del saldo.'],
 titoli:[
 'La cedola annua è calcolata sul valore nominale indicato nel contratto. Converti il tasso cedolare in decimale e moltiplica.',
 'Qui ti interessa la cedola rispetto a quanto paghi per acquistare il titolo. Il rendimento immediato lascia fuori la differenza tra prezzo e rimborso finale.',
 'Riporta a oggi i due incassi separatamente. Dividi il primo per il fattore di un anno e il secondo per quel fattore due volte. Solo ora puoi sommarli.'],
 azioni:[
 'Ripartisci l’utile disponibile per i soci ordinari fra le azioni ordinarie. Nell’esercizio il loro numero resta costante per tutto l’anno.',
 'Il P/E indica quanti euro di prezzo corrispondono a un euro di utile annuo per azione. Dividi due numeri entrambi riferiti a una singola azione.',
 'Dividi prima l’utile totale per il numero di azioni. Poi applica il multiplo proposto a quell’utile per azione. Il risultato è una stima.'],
 portafoglio:[
 'Il peso dice quanta parte del totale appartiene alle azioni. Dividi il peso percentuale per 100 e moltiplicalo per il patrimonio.',
 'Al secondo fondo va il peso che manca per arrivare al 100%. Moltiplica ogni rendimento per il rispettivo peso e somma i due contributi.',
 'Dividi idealmente il capitale in due quote. Applica la crescita alla prima e la perdita alla seconda. Somma i valori finali delle due quote.'],
 valuta:[
 'Il cambio dice quanti dollari ricevi per un euro. Ogni euro dà lo stesso numero di dollari, quindi moltiplichi.',
 'Il cambio indica quanti dollari servono per un euro. Dividi i dollari per quel numero per sapere quanti euro puoi ottenere.',
 'Per ogni operazione dividi i dollari per il cambio del momento. La perdita in euro è la differenza tra la spesa iniziale e il ricavo finale.'],
 dati:[
 'Ciascuna osservazione conta una volta. Somma i tre valori percentuali e distribuisci il totale su tre osservazioni.',
 'Il secondo rendimento si applica al saldo del primo anno. Moltiplica i due fattori di crescita e togli 1 per separare il guadagno dal capitale iniziale.',
 'Cerchi il tasso costante che porterebbe allo stesso saldo in due anni. Moltiplica i fattori e fai la radice quadrata per tornare a un anno. Sottrai 1 e passa alla percentuale.'],
 opzioni:[
 'La call dà il diritto di comprare al prezzo di esercizio. A scadenza il vantaggio è quanto risparmi rispetto al mercato, con un minimo di zero.',
 'Calcola il vantaggio di acquistare al prezzo di esercizio. Per trovare il guadagno netto togli anche il premio pagato per il diritto.',
 'La put dà il diritto di vendere al prezzo di esercizio. Calcola il vantaggio per azione, con un minimo di zero, e togli il premio. Moltiplica per tutte le azioni coperte dai contratti.'],
 immobili:[
 'La domanda dice che sono state incassate tutte le mensilità. Un anno intero vale quindi dodici canoni mensili.',
 'Trasforma l’affitto mensile in un incasso annuo. Le spese sono già annuali e vanno sottratte una sola volta.',
 'Ricava il reddito netto di un anno. Dividilo per il tasso espresso in decimale. Nel modello proposto quel reddito equivale a una quota costante del valore stimato.'],
 imposta:[
 'L’aliquota ipotetica si applica solo agli interessi. Converti la percentuale in decimale prima di moltiplicare.',
 'Togli l’aliquota dal 100% per trovare la quota che rimane. Moltiplica il lordo per questa quota espressa in decimale.',
 'Parti dal netto. Per risalire al lordo dividi per la quota rimasta dopo l’imposta. Aggiungere al netto la stessa percentuale userebbe una base più piccola.']
};
function esitoConto82(q){
 const dati=q.capitalizzazione82;
 if(!dati)return ragiona82[q.id][q.liv];
 const {C,p,n}=dati, totale=C*(1+p/100)**n;
 return 'Il saldo finale è '+importo82(totale)+'. Il primo anno maturano '+importo82(C*p/100)+'. Il secondo anno questi interessi producono a loro volta '+importo82(C*(p/100)**2)+'. Il tasso è lo stesso. Cresce la somma su cui lo applichi. Arrotonda solo il risultato finale.';
}
// Per le partite generate la correzione completa (dati, passaggi e motivo
// dell’errore) è già prodotta dal generatore a partire dallo stesso problema.
const regolePartita82={
 semplice:'Interessi = capitale × tasso annuo × anni',
 attuale:'Valore oggi = somma futura ÷ (1 + tasso annuo)ⁿ, con n pari agli anni',
 reale:'Tasso reale in % = [(1 + rendimento) ÷ (1 + inflazione) − 1] × 100',
 variazione:'Variazione in % = (prezzo finale − iniziale) ÷ iniziale × 100',
 recupero:'Recupero in % = (prezzo iniziale ÷ prezzo dopo il calo − 1) × 100',
 raddoppio:'Anni ≈ 72 ÷ tasso in percentuale. Per il calcolo esatto usa ln(2) ÷ ln(1 + tasso in decimale).',
 dividendo:'Rendimento in % = dividendo annuo ÷ prezzo × 100',
 cedola:'Rendimento immediato in % = cedola annua ÷ prezzo × 100',
 portafoglio:'Rendimento = peso azioni × rendimento azioni + peso obbligazioni × rendimento obbligazioni',
 totale:'Rendimento in % = (prezzo finale − prezzo iniziale + dividendo) ÷ prezzo iniziale × 100',
 margine:'Margine in % = (ricavi − costi) ÷ ricavi × 100',
 capz:'Capitalizzazione = prezzo × numero di azioni',
 eps:'Utile per azione = utile netto ÷ numero di azioni',
 pe:'P/E = prezzo ÷ utile per azione',
 petot:'P/E = prezzo × numero di azioni ÷ utile netto',
 ey:'Rendimento degli utili in % = utile per azione ÷ prezzo × 100',
 pb:'P/B = prezzo × numero di azioni ÷ patrimonio netto',
 ps:'P/S = prezzo × numero di azioni ÷ ricavi',
 ev:'EV = valore in Borsa + debiti finanziari − cassa',
 confronto:'Valore per azione = media dei P/E × utile per azione',
 evebit:'EV/EBIT = (valore in Borsa + debiti finanziari − cassa) ÷ risultato operativo',
 margsic:'Margine di sicurezza in % = (valore stimato − prezzo) ÷ valore stimato × 100',
 epsdil:'Utile diluito per azione = utile ÷ (azioni + azioni da opzioni − azioni riacquistabili con l’incasso)',
 peatt:'P/E atteso = prezzo ÷ [utile per azione attuale × (1 + crescita)]',
 pcf:'P/CF = valore in Borsa ÷ (utile + ammortamenti − aumento del capitale circolante operativo)',
 fcfe:'Flusso per i soci = cassa operativa − investimenti + debito netto emesso',
 evpieno:'EV = valore in Borsa + debiti finanziari + privilegiate + quote di terzi − cassa',
 evebitda:'EV/EBITDA = (valore in Borsa + debiti finanziari − cassa) ÷ (risultato operativo + ammortamenti)',
 evprezzo:'Valore per azione = (multiplo × EBITDA − debiti finanziari + cassa) ÷ azioni',
 unanno:'Valore = (dividendo + prezzo di vendita) ÷ (1 + rendimento richiesto)',
 dueanni:'Valore = dividendo 1 ÷ (1 + tasso) + (dividendo 2 + prezzo finale) ÷ (1 + tasso)²',
 gordon:'Valore = dividendo prossimo ÷ (rendimento richiesto − crescita)',
 gordon0:'Valore = dividendo pagato × (1 + crescita) ÷ (rendimento richiesto − crescita)',
 rimpl:'Rendimento = dividendo prossimo ÷ prezzo + crescita',
 gsost:'Crescita sostenibile = ROE × (1 − quota di utili distribuita)',
 pegiusto:'P/E atteso giustificato = quota distribuita ÷ (rendimento richiesto − crescita)',
 priv:'Valore = dividendo annuo fisso ÷ rendimento richiesto',
 duefasi:'Valore = dividendo 1 ÷ (1 + tasso) + (dividendo 2 + valore al secondo anno) ÷ (1 + tasso)². Il valore al secondo anno è il dividendo 3 diviso per la differenza tra tasso e crescita.'
};
function metodoQuiz82(q){
 if(q.capitalizzazione82){
  const {C,p,n}=q.capitalizzazione82;
  return composto82(C,p,n);
 }
 if(q.key?.startsWith('gen:')){
   const rule=regolePartita82[q.key.split(':')[1]];
   return rule?[rule]:null;
 }
 if(q.key==='basi-1-3')return null; // La prima domanda verifica il concetto.
 if(q.key==='basi-1-3#1')return composto82(2000,4,3);
 if(q.key==='pratica-effettivo')return composto82(1000,6,2,'semestre');
 if(q.key==='pratica-sconto-tempo')return ['C = M ÷ (1 + i)ⁿ','1.210 ÷ (1 + 0,10)²','M è il premio futuro, i il tasso di un anno e n il numero di anni. Dividi per 1,10 due volte per risalire al capitale C di oggi.'];
 if(q.key==='basi-1-2'&&!q.variant)return ['I = C × i × n','5.000 × 0,02 × 3','C è il capitale prestato. Usa il tasso i in decimale e moltiplica per gli anni n. Si chiedono solo gli interessi I.'];
 const rule=regoleScelta82[q.key];
 return rule?[rule]:null;
}
// La formula appartiene alla spiegazione o a un aiuto aperto di proposito.
// I dati del problema restano fuori da questa scheda.
function Formula82({metodo,title='Formula',modello,esempio}){
 if(!metodo)return null;
 const [formula]=metodo;
 const {regola}=datiMetodo82(metodo);
 return html`<section class="metodo82" aria-label="Formula da usare">
   <div class="regola82"><span class="titoloF82">${title}</span>
    <div class="testoF82">${equazione82(modello?.regola||regola,formula)}</div>
    ${modello?.legenda&&html`<span class="sottoF82">${modello.legenda}</span>`}
    ${modello&&esempio&&html`<${React.Fragment}>
      <p>${esempio}</p><strong class="esempioEq82">${equazione82(modello.esempio)}</strong>
    <//>`}
   </div>
 </section>`;
}
function indizioConto82(l,st,val){
 if(l.key==='basi-1-3'){
   if(val===2400)return 'Su quale cifra hai calcolato gli interessi del secondo anno? Controlla se hai incluso ciò che hai guadagnato nel primo.';
   if(val===420||val===400)return 'Stai cercando il saldo del conto. Che fine fanno i soldi che avevi depositato all’inizio?';
   if(val===2200)return 'Hai fatto crescere il deposito per un anno. Quanto tempo manca alla data che ti interessa?';
   return 'Alla fine del primo anno lasci tutto sul conto. Qual è la base di partenza del secondo anno?';
 }
 return st.hint||metodoNum82(l,st)?.[2]||'Quale grandezza devi trovare? Controlla in quale unità esprimerla.';
}
function spiegaSaldo82(val){
 if(val===2400)return 'Hai calcolato il 10% due volte sul deposito iniziale, come nell’interesse semplice.';
 if(val===420||val===400)return 'Il saldo comprende anche i 2.000 € che avevi depositato.';
 if(val===2200)return 'Ti sei fermato alla fine del primo anno.';
 return 'Per il secondo anno parti dal saldo aggiornato.';
}
function indizioQuiz82(q){
 if(q.lesson?.mercato82)return q.lesson.ex[q.key.endsWith('#1')?1:0].hint;
 if(q.key==='basi-1-3')return 'Immagina due conti. Dopo il trasferimento, quali soldi restano sul conto che paga gli interessi?';
 if(q.key==='basi-1-3#1')return 'Segna sul calendario ogni fine anno. Quante volte cambia il saldo prima di arrivare alla scadenza?';
 const richiamo={
   'basi-1-2':'Devi indicare il guadagno oppure il denaro che ritrovi alla fine? Prova a descrivere la differenza.',
   'basi-1-2#1':'Immagina che il capitale sia di cento euro. Che cosa significa la parola «annuo»?',
   'basi-1-4':'Pensa a quanti beni potevi comprare all’inizio e a quanti puoi comprarne alla fine.',
   'basi-3-3':'Parti da cento euro e immagina di perderne la metà. Su quale somma misuri il recupero?',
   'pratica-quota':'Immagina di ricostruire il fondo partendo dal valore che hai scelto per una singola quota. Ritorni al patrimonio iniziale?',
   'pratica-campione':'Se la numerosità cambia, di quanto cambia la sua radice quadrata?',
   'pratica-rate':'Traccia una linea del tempo. Quali somme escono subito e quali paghi a ogni scadenza?',
   'pratica-commissioni':'La commissione è in euro. Rispetto a quale importo vuoi misurarne il peso?',
   'pratica-effettivo':'Alla fine del primo semestre, dove finiscono gli interessi appena accreditati?',
   'pratica-binomiale':'Prova a disegnare una casella per ogni tiro. In quanti posti puoi mettere l’unico errore?',
   'pratica-matrice':'Quali pagamenti vengono classificati correttamente se il modello risponde sempre «regolare»?',
   'pratica-potenza':'Guarda prima se il pagamento era regolare, poi decidi se il controllo ha fatto scattare un allarme.',
   'pratica-potenza#1':'Immagina cento prove in cui il segnale esiste. Dividile fra quelle in cui lo vedi e quelle in cui ti sfugge.'
 };
 if(richiamo[q.key])return richiamo[q.key];
 if(metodoQuiz82(q))return 'Rileggi che cosa devi trovare. Controlla la grandezza di partenza e in quali unità sono espresse le alternative.';
 return 'Quale dettaglio della situazione rende una delle risposte più adatta delle altre? Se vuoi, rileggi la teoria prima di scegliere.';
}
function Riprova82({consiglio,riprova,soluzione}){
 return html`<${BSheet} label="Un indizio" onClose=${riprova}>
   <div class="o-col" style="gap:12px">
     <span class="o-lab">Un indizio</span>
     <h2 style="font-size:26px;line-height:30px">Riproviamo insieme?</h2>
     <p style="font-size:17px;line-height:24px">${consiglio}</p>
     <${Btn} cls="lg" bg=${MENTA} onClick=${riprova}>Riprova<//>
     <button type="button" class="o-link" onClick=${soluzione}>Vedi la spiegazione</button>
   </div>
 <//>`;
}
function PrimoComposto82(){
 const [anno,cambia]=useState(1);
 const inizio=1000*1.05**(anno-1), interessi=inizio*0.05, saldo=inizio+interessi, extra=interessi-50;
 return html`<section class="anno82">
   <div class="annoScelta82" role="group" aria-label="Scegli un anno">
     ${[1,2,3].map(n=>html`<button type="button" key=${n} aria-pressed=${n===anno} onClick=${()=>cambia(n)}>Anno ${n}</button>`)}
   </div>
   <div aria-live="polite">
    <div class="riga82"><span>All’inizio</span><strong>${importo82(inizio)}</strong></div>
    <div class="riga82"><span>Interessi al 5%</span><strong>+ ${importo82(interessi)}</strong></div>
    <div class="riga82 totF82"><span>A fine anno</span><strong>${importo82(saldo)}</strong></div>
    <p>${anno===1?'Il 5% di 1.000 € è 50 €. Se li lasci sul conto, anche quei 50 € matureranno interessi.':
     'Dei '+importo82(interessi)+' di quest’anno, 50 € vengono dai 1.000 € iniziali. Gli altri '+importo82(extra)+' sono il 5% di '+importo82(inizio-1000)+', gli interessi accumulati prima.'}</p>
   </div>
 </section>`;
}
// Manteniamo chiavi e ordine dei passi perché la lezione è già nei profili.
function riscriviComposto82(){
 const l=BASI_UNITS.flatMap(u=>u.lessons).find(l=>l.key==='basi-1-3');
 if(!l)return;
 const [stima,primo,grafico,teoria,num]=l.flow;
 stima.q='Lasci 1.000 € sul conto per 30 anni al 5% fisso annuo. Gli interessi restano investiti. Senza costi, imposte o altri movimenti, a quanto arrivi? Prova a stimarlo.';
 stima.after='Se guadagnassi sempre 50 € all’anno arriveresti a 2.500 €. La differenza nasce perché ogni anno anche gli interessi precedenti producono nuovi interessi.';
 primo.t='Segui i primi tre anni';
 primo.x='Parti dai 1.000 € della tua stima. Passa dall’anno 1 all’anno 2 e confronta le righe **All’inizio** e **Interessi al 5%**. Perché cambiano gli interessi se la percentuale è la stessa?';
 primo.widget='primoComposto82';delete primo.fig;
 grafico.x='Fai scorrere gli anni. In bianco trovi il deposito iniziale. Le due fasce azzurre separano gli interessi sul deposito da quelli sugli interessi già maturati.';
 teoria.t='Saldo o guadagno?';
 teoria.x='Immagina di chiudere il conto e riprendere tutto il denaro. Quello che la banca ti restituisce è il **montante**, cioè il saldo finale.\n\nOra separa i soldi che avevi versato. In assenza di altri movimenti, costi e imposte, ciò che resta è quanto hai **guadagnato** in interessi.';
 l.note='Quando leggi «quanto hai in totale?», includi il deposito. Quando leggi «quanto hai guadagnato?», conta solo la crescita.';
 num.q='Depositi 2.000 € al 10% annuo composto. Lasci gli interessi sul conto. Quanto hai in totale dopo 2 anni, senza costi né imposte?';
 num.exp='Il primo anno guadagni 200 €. Il secondo anno il 10% si applica ai 2.200 € sul conto e produce 220 €. Dei 420 € di interessi complessivi, gli ultimi 20 € nascono proprio dai primi 200 € reinvestiti.';
 Object.assign(l.ex[0],{
   q:'Alla fine del primo anno trasferisci tutti gli interessi su un conto che non rende. Sul conto iniziale lasci il deposito, allo stesso tasso positivo. Rispetto al primo anno, quanti interessi maturano nel secondo?',
   options:['Di più','La stessa cifra','Zero'],ans:1,
   note:['Gli interessi trasferiti sono fuori dal conto che paga il rendimento.','','Il capitale iniziale è ancora sul conto che rende.'],
   exp:'All’inizio dei due anni la banca trova sul conto la stessa cifra. A parità di tasso, paga lo stesso interesse. È il reinvestimento che fa crescere la base di calcolo.'
 });
 l.ex[1].note=['Il 4% si applica al saldo aggiornato, che aumenta dopo ogni anno.','Ti sei fermato al secondo anno. Per il terzo usa come base 2.163,20 €.',''];
 l.ex[1].exp='Gli interessi si aggiungono al saldo per tre anni. Dopo due anni hai 2.163,20 €. È su questa cifra che matura il rendimento del terzo anno. Arrotonda solo il risultato finale.';
}
riscriviComposto82();

// Il corso storico ha già il richiamo generale nella scheda iniziale.
// Nei punti in cui ripeteva la stessa relazione, leggiamo invece i dati.
// Manteniamo il resto della pagina, inclusi grafici e formule diverse.
function applicazioni82(){
 const lezioni=BASI_UNITS.flatMap(u=>u.lessons);
 const aggiorna=(id,n,da,a)=>{
   const p=lezioni.find(l=>l.key==='basi-'+id)?.flow?.[n];
   if(p?.type==='page')p.x=p.x.replace(da,()=>a);
 };
 aggiorna('1-2',2,/Il conto si può scrivere in una riga:[\s\S]*$/,
   'Per distinguere gli interessi dal montante, guarda la parte che si aggiunge ogni anno. Ogni fetta vale 50 €. Dopo tre anni ne hai tre uguali.');
 aggiorna('1-5',1,/Per i conti di tutti i giorni basta una sottrazione:[\s\S]*?(?=\[fig\])/,
   'Guarda come cambia il potere d’acquisto se a parità di rendimento cambiano i prezzi.\n\n');
 aggiorna('7-4',1,/sì: basta una divisione\.[\s\S]*?al mese\./,
   'sì. Elena parte da zero e mette via la stessa somma ogni mese. Senza interessi, la sua quota mensile è\n\n$$\\frac{6.000}{24}=250\\,\\text{€}$$');
 aggiorna('12-5',1,/Ogni anno matura così:[\s\S]*?(?=Tre cose)/,
   'La quota che matura durante l’anno dipende dalla retribuzione utile ai fini del TFR. La rivalutazione riguarda invece le somme accumulate negli anni precedenti.\n\n');
 aggiorna('9-2',3,/Si chiama \*\*prezzo medio di carico\*\*:[\s\S]*?a quota\./,
   'Per trovare il **prezzo medio di carico**, dai a ciascuna delle 30,5 quote la stessa parte dei 300 € versati.\n\n$$\\frac{300}{30{,}5}\\approx 9{,}84\\,\\text{€}$$');
 aggiorna('9-3',1,/^\*\*Per sapere[\s\S]*?(?=Il tasso si scrive)/,
   'La **regola del 72** stima il tempo di raddoppio con un tasso positivo costante. È una scorciatoia, quindi il risultato è indicativo.\n\n');
 aggiorna('14-2',2,/\$\$[^$]+\$\$\n\nIl risultato è la pensione lorda di un anno. Il coefficiente dipende solo dall'età a cui esci\./,
   'Nella tabella, a ciascuna età corrisponde una percentuale. A parità di montante, un coefficiente più alto dà una pensione annua lorda più alta.');
 aggiorna('15-3',1,/\$\$[^$]+\$\$/,'Confronta titoli della stessa durata. In caso contrario, una parte della differenza potrebbe dipendere dal tempo che manca al rimborso.');
 aggiorna('15-4',1,/Il suo valore si esprime in punti[\s\S]*?\$\$[^$]+\$\$/,
   'Un aumento di 100 punti pesa molto di più su un indice che parte da 1.000 che su uno che parte da 10.000. La variazione percentuale permette di confrontare i due movimenti.');
}
applicazioni82();
