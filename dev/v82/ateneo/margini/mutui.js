moduli86.push((()=>{
 const T=tex84,t=t84,n=n84,e='€',pc='%',mo='mesi',eur=x=>n(x,2)+' €',pct=x=>n(100*x,2)+'%';
 const passi=[
  ['Gli interessi della rata','Banca Riva ha prestato B euro alle famiglie. Il capitale residuo (outstanding principal) è il debito ancora aperto a inizio mese. Il tasso fisso j è nominale annuo, per esempio 0,048 per il 4,8%. Il contratto lo divide in dodici quote uguali. A fine mese la banca incassa I euro di interessi (interest).',T`i=\frac{j}{12},\qquad I=B\cdot\frac{j}{12}`],
  ['Quanta parte riduce il debito?','Togli gli interessi dalla rata ordinaria R (instalment). Restano Q euro di capitale programmato (scheduled principal). L’ammortamento è il rimborso graduale del debito. Dopo la rata rimangono D euro. I casi assumono pagamenti puntuali, senza spese, con Q compreso tra zero e B.',T`Q=R-B\cdot\frac{j}{12},\qquad D=B-Q`],
  ['Chi decide l’anticipo?','Il contratto permette di restituire X euro in più dopo la rata. Il rimborso anticipato (prepayment) può essere parziale o totale. Chi ottiene un nuovo mutuo a un tasso inferiore può estinguere quello vecchio. Altri vendono casa. Anche con tassi bassi, costi, tempi e accesso al credito possono fermare la sostituzione del mutuo (refinancing).',T`0\le X\le D`],
  ['Due conti che devono tornare','La banca incassa F euro in tutto, di cui K sono capitale. Solo K riduce il credito. Il saldo finale B₁ più il capitale restituito deve ricostruire il saldo iniziale. Il rimborso extra avviene a fine mese, quindi incide sugli interessi dal mese successivo.',T`F=R+X,\quad K=Q+X,\quad B_1=B-K`],
  ['Una percentuale su quale importo?','In un insieme di mutui (pool), il tasso mensile di rimborso anticipato s (single monthly mortality, SMM) misura la quota del capitale ancora estinguibile restituita in anticipo. Dividi X per il saldo dopo la quota programmata. Se la rata ha già azzerato il debito, il tasso non è definito. Escludiamo insolvenze e riacquisti.',T`s=\frac{X}{B-Q},\qquad X=(B-Q)\cdot s`],
  ['Dal mese all’anno','Ogni mese sopravvive all’anticipo la frazione 1 − s della base di quel mese. Ripeti il fattore dodici volte, poi prendi la parte complementare. Ottieni il tasso annuo condizionato di rimborso anticipato c (conditional prepayment rate, CPR). Tiene isolato il ritmo degli extra. Per trovare gli euro incassati durante l’anno servono anche le quote programmate di ciascun mese.',T`c=1-(1-s)^{12}`],
  ['Perché il prodotto conta','Con un SMM dell’1% restano 99 su 100 dopo il primo mese. A parità di velocità, al secondo mese esce l’1% di quei 99. Isolando i soli anticipi, dopo due mesi rimane il 98,01%. Moltiplicare il tasso mensile per dodici sovrastima il ritmo annuo quando s è positivo. Se il ritmo varia, moltiplica i dodici diversi fattori di permanenza.',T`1-(1-0{,}01)^2=0{,}0199`],
  ['Ricostruisci l’extra atteso','Conosci solo c? Ricava il fattore mensile di permanenza elevando 1 − c a un dodicesimo. Togli il risultato da uno e applica il tasso alla base residua. Il mese ottenuto è quello di una velocità costante equivalente. I mesi effettivi possono essere diversi.',T`s=1-(1-c)^{1/12},\quad X=(B-Q)\left[1-(1-c)^{1/12}\right]`],
  ['Un anticipo utile a chi?','La contrazione (contraction risk) si verifica quando il capitale torna prima delle attese. Se i tassi sono scesi, la banca rischia di reinvestirlo a rendimento più basso. Con l’estensione (extension risk) le famiglie rimborsano più lentamente del previsto. Se i tassi salgono, il credito a tasso fisso può restare in bilancio più a lungo proprio quando un nuovo prestito renderebbe di più.',''],
  ['Quale data dare a ogni euro?','La vita media del capitale (weighted average life, WAL) pesa ogni data con il capitale ricevuto in quella data. Misuriamo W in mesi da oggi. Se K torna al mese 1 e tutto il residuo in un unico pagamento al mese m, dai peso K/B alla prima data. Gli interessi remunerano il tempo trascorso e restano fuori dai pesi.',T`W=\frac{1\cdot K+m\cdot(B-K)}{B}`],
  ['Quando la vita media si accorcia','Raccogli B al numeratore. A ogni euro anticipato risparmi m − 1 mesi di attesa su quell’euro. Con K nullo aspetti m mesi, con tutto il capitale subito aspetti un mese. Per rispettare un massimo L, confronta W con L prima di arrotondare. Se ci sono più date, somma i prodotti di ogni data per il capitale pagato e dividi per B.',T`W=m-(m-1)\frac{K}{B},\qquad W\le L`],
  ['La banca può anche comprare i flussi','Con la cartolarizzazione un gruppo di mutui finanzia i pagamenti di titoli. In un titolo ipotecario a ripartizione proporzionale (mortgage pass-through) chi detiene la frazione w riceve w di ogni rimborso. Se la banca detiene un nominale N su B, questo mese le spettano P euro di capitale. I contratti disciplinano separatamente gli interessi.',T`w=\frac{N}{B},\qquad P=\frac{N}{B}\cdot K`],
  ['Se c’è una fila','Un’obbligazione ipotecaria strutturata (collateralized mortgage obligation, CMO) può separare gli incassi nel tempo. Immagina due classi (tranches) in sequenza. La prima ha ancora A euro da ricevere. Prende il minore tra A e K. Il resto C va alla seconda. Anche un mese ricco di rimborsi può lasciare la seconda classe senza capitale incassato.',T`C_1=\min(A,K),\quad C=\max(0,K-A)`],
  ['Confrontare alla pari','Metti a confronto due portafogli alternativi dello stesso nominale. Uno possiede tutta la seconda classe, l’altro una quota proporzionale dei medesimi mutui. Per coprire un esborso H con il solo capitale di questo mese, controlla separatamente P e C. Il prezzo di acquisto, il rendimento complessivo e il rischio di insolvenza richiederebbero altri dati.',T`N=B-A,\qquad P\ge H,\qquad C\ge H`],
  ['La responsabilità del dato','Un tasso di mercato osservato e una stima delle scelte delle famiglie hanno natura diversa. Presenta ipotesi e limiti, conserva lo scenario sfavorevole e dichiara gli incentivi che possono condizionarti. Un ritardo del capitale può causare un problema di liquidità anche se nessuno salta una rata.','']
 ];
 const flusso=(b,q,s)=>T`${t(q)}+(${t(b)}-${t(q)})\cdot ${t(s)}`;
 const vita=(b,k,m)=>T`\frac{1\cdot ${t(k)}+${m}\cdot(${t(b)}-${t(k)})}{${t(b)}}`;
 const rate=(b,j,r)=>[
  ['Interessi maturati','La banca riceve '+eur(b*j/12)+' per aver prestato il denaro durante il mese.',T`I=${t(b)}\cdot\frac{${t(j)}}{12}=${t(b*j/12,2)}`],
  ['Quota programmata','Il resto della rata riduce il debito di '+eur(r-b*j/12)+'.',T`Q=${t(r)}-${t(b)}\cdot\frac{${t(j)}}{12}=${t(r-b*j/12,2)}`]
 ];
 const annuale=(b,q,x)=>['Ritmo annuo','Il CPR equivalente è '+pct(1-(1-x/(b-q))**12)+'. Togli da uno la parte che sopravvive ai dodici mesi.',T`c=1-\left(1-\frac{${t(x)}}{${t(b)}-${t(q)}}\right)^{12}\approx ${t(100*(1-(1-x/(b-q))**12),2)}\%`];
 const classi=(b,k,a)=>[
  ['Ripartizione proporzionale','La quota di nominale è la stessa a ogni riparto nel nostro esempio. Questo mese la banca recupera '+eur((b-a)*k/b)+' di capitale.',T`P=\frac{${t(b)}-${t(a)}}{${t(b)}}\cdot ${t(k)}\approx ${t((b-a)*k/b,2)}`],
  ['Seconda in fila','La prima classe prende '+eur(Math.min(a,k))+'. Alla seconda arrivano '+eur(Math.max(0,k-a))+'. Le due classi insieme ricevono '+eur(k)+'.',T`C=\max(0,${t(k)}-${t(a)})=${t(Math.max(0,k-a),2)}`]
 ];
 const simula=({b,r,v})=>{
  const j=.048,q=r-b*j/12,s=v/100,x=(b-q)*s,k=q+x,m=13,w=m-(m-1)*k/b,a=10000;
  return {dati:[['Tasso nominale annuo fisso','4,8%'],['Capitale dopo il primo mese','Unica scadenza residua al mese 13'],['SMM previsto nel piano','1%'],['In caso di cartolarizzazione','Prima classe di 10000 €']],
   indicatori:[['Capitale incassato nel mese',k,e],['CPR equivalente',100*(1-(1-s)**12),pc],['Vita media',w,mo]],
   lettura:(v===1?'Sei in linea con il piano.':v>1?'Il capitale rientra prima del previsto. A tassi più bassi rischi di reinvestire a condizioni peggiori.':'Il capitale rientra più lentamente del previsto. Il credito resta in bilancio più a lungo.')+' A parità di rata, il confronto usa sempre un SMM previsto dell’1%. '+(k>a?'La seconda classe riceve parte del capitale.':k===a?'Si estingue esattamente la prima classe. La seconda deve aspettare.':'Tutto il capitale di questo mese va alla prima classe.'),
   passaggi:[
    ...rate(b,j,r),
    ['Quanto restituiscono in più?','Sul debito rimasto dopo la rata i clienti restituiscono altri '+eur(x)+'.',T`X=(${t(b)}-${t(q)})\cdot ${t(s)}=${t(x)}`],
    ['Cassa e capitale','Sul conto arrivano '+eur(r+x)+'. Togli gli interessi e ottieni '+eur(k)+' di capitale.',T`F=${t(r)}+${t(x)}=${t(r+x)},\quad K=${flusso(b,q,s)}=${t(k)}`],
    ['Saldo residuo','Alla data finale restano da rimborsare '+eur(b-k)+'. Capitale di oggi e capitale futuro sommano '+eur(b)+'.',T`B_1=${t(b)}-(${flusso(b,q,s)})=${t(b-k)}`],
    ['Dagli euro al tasso mensile','Controlla il cursore. L’extra diviso per la base restituisce '+pct(s)+'.',T`s=\frac{${t(x)}}{${t(b)}-${t(q)}}=${t(v)}\%`],
    annuale(b,q,x),
    ['Prova il percorso inverso','Riparti dal CPR senza arrotondarlo. La radice dodicesima annulla la potenza e ritrovi '+eur(x)+' di extra.',T`X=(${t(b)}-${t(q)})\left[1-\left(1-\left(1-(1-${t(s)})^{12}\right)\right)^{1/12}\right]=${t(x)}`],
    ['La data media di rimborso','La vita media è '+n(w,3)+' mesi, tra la prima e l’ultima data. Il CPR qui serve a confrontare velocità. Nel calendario simulato gli anticipi sono ammessi solo al primo mese.',T`W=${vita(b,k,m)}\approx ${t(w,3)}`],
    ...classi(b,k,a)
   ]};
 };

 const calcolo=(titolo,b,j,r,x)=>{
  const q=r-b*j/12,k=q+x;
  return {tipo:'calcolo',livello:1,titolo,caso:'Una famiglia paga la rata mensile a Banca Riva e subito dopo usa un premio aziendale per restituire altro capitale. Gli interessi maturano sul saldo di inizio mese.',
   dati:[['Debito iniziale',eur(b)],['Tasso nominale annuo',pct(j)],['Rata',eur(r)],['Versamento extra',eur(x)]],
   domanda:'Quanta parte della rata ordinaria rimborsa capitale? A quanto scende il debito dopo entrambi i pagamenti?',
   numeri:[['Quota programmata',q,e,'Dalla rata togli gli interessi di un mese. Lascia fuori il premio.'],['Saldo finale',b-k,e,'Sottrai dal saldo iniziale sia la quota programmata sia il premio. Gli interessi non abbattono il debito.']],
   opzioni:[],indizio:'Sul conto arrivano tre componenti. Solo due diminuiscono il credito.',
   soluzione:[...rate(b,j,r),['Chiudi il mese','Rimangono '+eur(b-k)+' di debito dopo '+eur(k)+' di capitale restituito. La banca ha incassato anche gli interessi.',T`B_1=${b}-\left(${r}-${b}\cdot\frac{${t(j)}}{12}+${x}\right)=${t(b-k)}`]],
   difesa:'Se il premio fosse stato versato all’inizio del mese, che cosa ricontrolleresti?',
   modello:'Oggi gli interessi maturano su '+eur(b)+'. Con accredito anticipato controllerei da quale data il contratto riduce la base degli interessi.'};
 };
 const scelta=giu=>({
  tipo:'scelta',livello:1,titolo:giu?'Le richieste di sostituzione':'I traslochi rinviati',
  caso:'Banca Riva confronta mutui residenziali a tasso fisso con anticipi consentiti dopo ogni rata. I pagamenti ordinari rispettano il piano. I tempi successivi dei rimborsi per ogni euro rimasto restano quelli previsti.',
  dati:[['Tassi sui nuovi mutui',giu?'In calo':'In rialzo'],['Anticipi effettivi',giu?'Più alti del previsto':'Più bassi del previsto'],['Rate insolute','Nessuna']],
  domanda:'Quale rischio spiega meglio quanto accaduto dal lato della banca?',
  numeri:[],opzioni:[giu?['Contrazione e reinvestimento meno redditizio.','Rientra più capitale del previsto mentre i nuovi impieghi rendono meno.']:['Estensione e più tempo al vecchio tasso.','L’incasso regolare può convivere con un ritorno del capitale più lento del previsto.'],
   giu?['Estensione e ritardo nel recupero del capitale.','Anticipi maggiori spostano il capitale verso oggi.']:['Contrazione e reinvestimento anticipato.','È tornato meno capitale di quanto previsto dalla banca.'],
   ['Insolvenza e recupero forzoso sulla casa.','Il piano contrattuale è rispettato. L’incertezza riguarda la parte volontaria.']],
  indizio:'Confronta il capitale effettivamente rientrato con il piano della banca.',
  soluzione:[['Il calendario della banca',giu?'L’extra fa rientrare il denaro prima. Un nuovo impiego a tasso inferiore può comprimere i ricavi futuri.':'A fronte di un rialzo la banca continua a prestare al vecchio tasso su più capitale del previsto.','']],
  difesa:'Basterebbe osservare il movimento dei tassi per prevedere gli anticipi?',
  modello:giu?'Il calo dei tassi può favorire la sostituzione. Se la famiglia non ottiene il nuovo prestito, l’anticipo potrebbe mancare.':'Il rialzo riduce l’incentivo a cambiare prestito. Una vendita della casa potrebbe comunque accelerare il rientro.'});
 const errore=(base,b,q,x)=>{
  const s=x/(b-q),c=1-(1-s)**12;
  return {tipo:'errore',livello:2,titolo:base?'Il foglio del revisore':'La nota di dicembre',
   caso:'Un collega controlla gli anticipi di un gruppo di mutui. '+(base?'Divide l’extra per il saldo prima della rata, poi usa il complemento della dodicesima potenza della quota rimasta.':'Divide l’extra per il saldo dopo la quota programmata, poi moltiplica il tasso per dodici.'),
   dati:[['Saldo iniziale',eur(b)],['Capitale ordinario',eur(q)],['Anticipi',eur(x)]],
   domanda:'Ricostruisci SMM e CPR annualizzato, entrambi in percentuale. Quale modifica serve?',
   numeri:[['SMM',100*s,pc,'La base è il saldo iniziale meno la quota ordinaria. Converti il rapporto in percentuale.'],['CPR',100*c,pc,'Componi dodici permanenze usando il tasso mensile in decimali. Poi prendi il complemento in percentuale.']],
   opzioni:[base?['Ridurre la base del tasso mensile.','La quota programmata è già rimborsata quando si versa l’extra.']:['Comporre le permanenze mensili.','Ogni mese la percentuale si applica al capitale ancora disponibile.'],
    base?['Sommare dodici percentuali mensili.','Il primo errore è nella base. Anche la somma trascurerebbe la riduzione del capitale.']:['Usare il saldo iniziale intero.','Quel saldo include una quota che è già uscita prima degli anticipi.'],
    ['Includere la quota ordinaria fra gli extra.','Mescoleresti il rimborso contrattuale con la facoltà esercitata dal cliente.']],
   indizio:'Controlla prima quando viene misurato il saldo e poi cosa rimane di un euro dopo due mesi.',
   soluzione:[['La base corretta','Del capitale ancora esposto torna in anticipo il '+pct(s)+'.',T`s=\frac{${x}}{${b}-${q}}=${t(100*s)}\%`],annuale(b,q,x)],
   difesa:'Perché evitare di chiamare il CPR una previsione degli incassi annui?',
   modello:'Il '+pct(c)+' annualizza un ritmo. Gli anticipi futuri possono cambiare e le quote ordinarie riducono la base in euro.'};
 };
 const inverso=(titolo,b,q,c)=>{
  const s=1-(1-c)**(1/12),x=(b-q)*s;
  return {tipo:'inverso',livello:2,titolo,caso:'Il sistema della tesoreria fornisce un CPR annualizzato. Per il mese prossimo ipotizza la velocità mensile costante equivalente.',
   dati:[['CPR',pct(c)],['Capitale iniziale',eur(b)],['Capitale programmato del mese',eur(q)]],
   domanda:'Ricava il tasso mensile in percentuale e il solo anticipo in euro. Arrotonda ciascun risultato alla fine.',
   numeri:[['SMM',100*s,pc,'Estrai la radice dodicesima della permanenza annuale e sottraila da uno.'],['Extra atteso',x,e,'Usa il tasso mensile integrale sul saldo dopo il rimborso ordinario.']],
   opzioni:[],indizio:'Quale fattore ripetuto dodici volte riproduce la quota rimasta dopo un anno?',
   soluzione:[['Permanenza mensile','La frazione uscita in anticipo è circa '+pct(s)+'.',T`s=1-(1-${t(c)})^{1/12}\approx ${t(100*s,2)}\%`],
    ['L’importo in euro','Gli anticipi di '+eur(x)+' sono inferiori al capitale rimasto dopo la rata.',T`X=(${b}-${q})\left[1-(1-${t(c)})^{1/12}\right]\approx ${t(x,2)}`]],
   difesa:'Una concentrazione di traslochi il mese prossimo potrebbe cambiare il risultato?',
   modello:'Ho usato una velocità costante. Vendite concentrate potrebbero anticipare più di '+eur(x)+' anche a parità di ritmo sull’intero anno.'};
 };
 const confronto=x=>{
  const b=400000,q=6000,k=q+x,a=12000,p=.97*k,z=Math.max(0,k-a),ok=z>=6000;
  return {tipo:'confronto',livello:3,titolo:ok?'La scadenza del fornitore':'Il pagamento del cantiere',
   caso:'Banca Riva confronta due alternative di pari nominale sui medesimi mutui. Può detenere tutta la seconda classe di una struttura sequenziale oppure un nominale identico in un titolo a ripartizione proporzionale. Il mandato ammette solo il capitale del mese per pagare una fattura.',
   dati:[['Saldo iniziale dei mutui',eur(b)],['Prima classe ancora aperta',eur(a)],['Quota programmata',eur(q)],['Extra',eur(x)],['Interessi del gruppo',eur(1700)],['Fattura',eur(6000)]],
   domanda:'Quanto capitale incassi con ciascuna alternativa? Quale copre la fattura?',
   numeri:[['Con il riparto proporzionale',p,e,'Calcola il peso del nominale della seconda classe sul totale. Moltiplicalo per il solo capitale.'],['Con la seconda classe',z,e,'Paga prima la classe prioritaria fino al suo saldo. Se manca capitale, la seconda aspetta.']],
   opzioni:[ok?['Entrambe coprono la fattura.','Il capitale supera il fabbisogno anche dopo il pagamento della prima classe.']:['Basta solo il riparto proporzionale.','La prima classe assorbe tutto il capitale disponibile.'],
    ok?['Basta solo il riparto proporzionale.','Anche dopo la priorità rimane più di quanto richiesto.']:['Entrambe coprono la fattura.','La seconda classe riceve solo la parte che supera la priorità.'],
    ['Basta solo la seconda classe.','A pari nominale la classe servita per ultima non può ricevere più capitale del riparto proporzionale in questo primo mese.']],
   indizio:'Ricava il nominale della seconda classe dal saldo dei mutui. Separa il problema della quota posseduta da quello della precedenza.',
   soluzione:[['Il capitale da ripartire','Gli interessi esclusi dal mandato non finanziano la fattura.',T`K=${q}+${x}=${k}`],...classi(b,k,a),
    ['Il vincolo di cassa','Il riparto proporzionale basta. '+(ok?'Anche la seconda classe lascia un margine.':'Alla seconda classe il capitale non arriva ancora.'),T`${p}\ge6000,\qquad ${z}${ok?'\\ge':'<'}6000`],
    ['Se gli extra cambiano','Se variano gli anticipi, anche la seconda classe può attraversare la soglia richiesta.',T`C'=\max(0,6000+${ok?3000:13000}-12000)=${ok?0:7000}`]],
   difesa:'Il venditore riceve un premio sulla seconda classe. Quale confronto mostri e come cambierebbe l’esito se gli extra fossero '+eur(ok?3000:13000)+'?',
   modello:'Dichiaro l’incentivo. Confronto incassi di '+eur(p)+' e '+eur(z)+' senza dedurre il rendimento dal solo mese. '+(ok?'Con 3000 € extra si fermano tutti i 9000 € alla prima classe.':'Con 13000 € extra la seconda classe riceve 7000 € e copre la fattura.')};
 };
 const decisione=s=>{
  const b=800000,q=8000,k=q+(b-q)*s,w=(k+13*(b-k))/b,ok=w<=12.7,alt=ok?.005:.025,u=q+(b-q)*alt;
  return {tipo:'decisione',livello:3,titolo:ok?'Il verbale sui mutui':'Il rinnovo del mandato',
   caso:'Nel portafoglio di Banca Riva i rimborsi di capitale avvengono al mese 1 e al mese 13. Gli anticipi sono ammessi solo alla prima data. Il comitato controlla la vita media nello scenario indicato. Un dirigente premiato se il mandato è rispettato propone di omettere il tasso di anticipo dalla relazione.',
   dati:[['Saldo iniziale',eur(b)],['Capitale programmato al mese 1',eur(q)],['SMM di scenario',pct(s)],['Interessi del primo mese',eur(3200)],['Scadenza finale','Mese 13 per tutto il residuo'],['Vita media massima','12,70 mesi']],
   domanda:'Calcola il capitale restituito al mese 1 e la vita media in mesi. Quale conclusione trasmetti?',
   numeri:[['Capitale al mese 1',k,e,'Somma la quota programmata e l’extra sul saldo dopo tale quota.'],['Vita media',w,mo,'I pesi dipendono dal capitale. Usa le due date misurate da oggi ed escludi gli interessi.']],
   opzioni:[ok?['Entro il limite, specificando lo scenario.','L’anticipo accorcia abbastanza l’attesa. La stima dipende dalle famiglie.']:['Oltre il limite, specificando lo scenario.','Troppo capitale è concentrato al mese 13 rispetto al limite.'],
    ok?['Oltre il limite, riportando la scadenza.','La scadenza è l’ultima data. La vita media tiene conto anche del capitale già incassato al primo mese.']:['Entro il limite, contando anche gli interessi.','Gli interessi non sono capitale restituito. Il loro inserimento falserebbe i pesi.'],
    ['Rinviare il controllo fino al mese 13.','Il mandato richiede una misura nello scenario disponibile oggi.']],
   indizio:'Immagina di annotare su ogni euro il mese in cui lo riprendi. Qual è la media delle date?',
   soluzione:[['Primo mese','La quota obbligatoria riduce il saldo su cui si calcola l’extra.',T`K=${flusso(b,q,s)}=${k}`],
    ['La data media','Il capitale attende in media '+n(w,2)+' mesi. La misura resta fra 1 e 13 ed è '+(ok?'entro':'oltre')+' il massimo di 12,70 mesi.',T`W=${vita(b,k,13)}=${t(w,5)}`],
    ['L’ipotesi alternativa','Con il nuovo SMM il capitale anticipato cambia e la vita media passa a '+n(13-12*u/b,2)+' mesi.',T`K'=${flusso(b,q,alt)}=${u},\quad W'=${vita(b,u,13)}=${t(13-12*u/b)}`]],
   difesa:'Rispondi alla richiesta del dirigente. Cambierebbe la conclusione se il tasso mensile passasse '+(ok?'allo 0,5%':'al 2,5% osservato da un’altra banca')+'?',
   modello:'Esplicito lo scenario, dichiaro il conflitto e chiedo una seconda lettura. '+(ok?'Con lo 0,5% il capitale resta più a lungo e la vita media supera il limite.':'Con il 2,5% la vita media rientra. Verificherei la comparabilità dei clienti prima di usare quel dato.')};
 };
 return {id:'mutui',code:'Mi2',titolo:'Quando tornano i soldi dei mutui?',tema:'Anticipi sui mutui',
  chiavi:['studio27-I-069.1','studio27-I-069.2','studio27-I-069.3','studio-Mi2-6','aula-Mi2-3'],
  obiettivo:'Ricostruisci il capitale restituito, passa dal tasso mensile a quello annuo e valuta se i rimborsi arrivano in tempo.',
  pre:'Un mutuo residenziale è un prestito per la casa. La famiglia deve restituire il denaro ricevuto e pagare gli interessi. La banca guarda lo stesso contratto dal lato di chi incassa. Qui un tasso dell’1% significa un euro su cento.',
  previsione:'I nuovi mutui costano meno. Diverse famiglie sostituiscono il vecchio prestito e Banca Riva riceve più denaro del previsto. Che cosa succede all’attesa media e agli interessi che potrà incassare in futuro?',
  intuizione:'L’attesa si accorcia. La banca ha più cassa, ma su ogni euro restituito smette di ricevere il vecchio tasso. Se lo presta di nuovo a condizioni meno redditizie, potrà incassare meno interessi.',
  passi,schede:{calcolo:[0,1,3],errore:[4,5],inverso:[7],confronto:[3,11,12,13],decisione:[3,4,9,10]},
  limite:'Un calo dei tassi con credito più difficile da ottenere può rallentare gli anticipi. Il simulatore isola una sola data facoltativa. Per mutui con molte rate occorre aggiornare il saldo e la quota ordinaria a ogni scadenza.',
  ponte:'Passa ora da famiglie che decidono in modo diverso a un’impresa che sceglie se richiamare un’obbligazione. Su un albero di tassi puoi dare un prezzo a quel diritto.',
  esempio:{b:500000,r:7000,v:1},leve:[['b','Debito iniziale',300000,900000,100000,e],['r','Rata ordinaria',4000,10000,1000,e],['v','SMM del primo mese',0,4,.25,pc]],
  esperimento:'Aumenta l’SMM dall’1% all’1,25%. Guarda chi riceve il capitale dopo la priorità di 10000 €. Azzera gli anticipi. Cosa resta della rata dopo gli interessi?',
  simula,prove:[calcolo('Il premio di produzione',150000,.036,1150,4000),calcolo('La quota del premio',240000,.054,1680,1800),scelta(true),scelta(false),errore(true,250000,5000,4900),errore(false,120000,4000,580),inverso('Il piano di settembre',600000,3000,.18),inverso('Le estinzioni di ottobre',350000,5000,.06),confronto(3000),confronto(13000),decisione(.005),decisione(.025)]};
})());
