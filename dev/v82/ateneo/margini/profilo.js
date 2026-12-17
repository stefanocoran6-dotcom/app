moduli86.push((()=>{
 const T=tex84,n=n84,t=t84,p=par84,anno='anni',quadro='anni²',euro='€',pc='%';
 const mon=v=>n(v,2)+' €',pb=b=>(b>0?'+':'')+n(b)+' pb';
 const passi=[
  ['Puoi tenere le cedole?','Se la tua obbligazione paga più del mercato, chi vorrebbe chiuderla? Velonda può rifinanziarsi a meno e rimborsarti nelle date consentite. In un titolo richiamabile (callable bond) decide l’emittente. Per la banca che lo detiene questo può tagliare il guadagno proprio quando il calo dei tassi rende preziose le vecchie cedole.',''],
  ['Quale prezzo cambia?','Prendi il prezzo pieno (full price) di oggi P₀, compresi eventuali interessi maturati. Immagina di abbassare tutti i tassi annui della curva di riferimento dello stesso passo e ottieni P₋. Alzali invece dello stesso passo rispetto a oggi per ottenere P₊. Il pedice indica dove vanno i tassi. I tre prezzi sono in euro per la stessa quantità, alla stessa ora. Nessuna cedola viene pagata tra uno scenario e l’altro.',''],
  ['Rifare anche le scelte','Cambieresti soltanto lo sconto? A ogni spostamento parallelo (parallel shift) ricostruisci l’albero coerente con la nuova curva. Mantieni fermi il metodo, le ipotesi sulle oscillazioni dei tassi e il premio aggiunto ai tassi per riprodurre il prezzo tenendo conto dell’opzione, lo spread corretto per le opzioni (option-adjusted spread, OAS). A ciascuna data ammessa riconsidera il richiamo. La duration modificata (modified duration) tratta invece come fissi i pagamenti usati per misurare la sensibilità al rendimento del titolo.',''],
  ['Quanto vale il passo?','Un punto base (basis point, pb) è un centesimo di punto percentuale. Quanti ne servono per passare dal 3% al 3,50%? Cinquanta. Indica con b l’ampiezza positiva del passo in pb e con h il corrispondente spostamento in decimali. Il mercato potrebbe poi muoversi di s pb, con segno e dimensione diversi. Per questa previsione usa x.',T`h=\frac{b}{10\,000},\qquad x=\frac{s}{10\,000}`],
  ['Separare i due lati','I tassi scendono. Quanto guadagni rispetto al prezzo iniziale? Dividi questa variazione relativa per il passo per avere la duration al ribasso D₋. Sul lato del rialzo, per D₊, usa la perdita relativa per lo stesso passo. Sono duration unilaterali (one-sided durations) in anni. Qui entrambe sono positive quando il prezzo scende al salire dei tassi.',T`D_-=\frac{P_- - P_0}{P_0 h},\qquad D_+=\frac{P_0-P_+}{P_0 h}`],
  ['Perché si divide per due?','Dove si colloca la sensibilità media? Somma le due espressioni. Il prezzo centrale si cancella al numeratore e i tassi distano due passi. La duration effettiva (effective duration) D è la media in anni delle due sensibilità. D pari a 5 suggerisce circa mezzo punto percentuale di perdita per un rialzo di 10 pb. È una misura del rischio, anche quando il rimborso è incerto.',T`D=\frac{D_-+D_+}{2}=\frac{P_- -P_+}{2P_0h}`],
  ['Una differenza tra le pendenze','Che cosa resta se sottrai le sensibilità? Dividendo la differenza per il passo ottieni la convessità effettiva (effective convexity) C, in anni quadrati. Il numeratore confronta il guadagno da ribasso con la perdita da rialzo. Se guadagni meno di quanto perdi, la curva prezzo e tasso si piega verso il basso nel tratto esaminato.',T`C=\frac{D_- -D_+}{h}=\frac{P_-+P_+-2P_0}{P_0h^2}`],
  ['Chi sceglie il rimborso?','Un titolo a cedola fissa senza opzioni, con capitale tutto a scadenza (bullet), ha convessità positiva nel modello usuale di flussi certi positivi. Il richiamo può produrre convessità negativa quando diventa interessante esercitarlo. Se è molto lontano dalla convenienza, il titolo può tornare a comportarsi come quello ordinario. Se il diritto è del creditore (putable bond), restituire il titolo al prezzo pattuito può frenare le perdite sui rialzi.',''],
  ['La riga mancante','Se conosci D, quante quotazioni servono ancora? La duration dà la distanza fra i due prezzi quando conosci P₀ e h. Dalla relazione che definisce D, moltiplica per il denominatore. Per risalire al prezzo nello scenario di rialzo sottrai la distanza dal prezzo in ribasso. Per la direzione opposta aggiungila.',T`P_+=P_- -2P_0hD,\qquad P_-=P_++2P_0hD`],
  ['Dal rischio alla previsione','Un rialzo di s pb causa un guadagno o una perdita? La stima lineare inverte il segno del movimento e lo moltiplica per D. Indichiamo con R la variazione di prezzo in percentuale. Il fattore 100 converte una frazione in percentuale. Con x negativo la previsione lineare è positiva per D positiva.',T`R_{lin}=-100 D x`],
  ['Perché metà convessità?','La retta attribuisce a due shock opposti la stessa oscillazione in valore assoluto. L’effetto di curvatura deve invece sommare, sui due estremi, C per h al quadrato in termini relativi. Assegna metà per lato. Per un movimento x usa lo stesso coefficiente moltiplicato per x al quadrato. Una convessità negativa riduce il guadagno sui ribassi e aggrava la perdita sui rialzi.',T`R_{stima}=100\left(-D x+\frac{C x^2}{2}\right)`],
  ['Stima o dato di scenario?','Per x uguale a più o meno h il calcolo quadratico riproduce i prezzi usati per costruirlo. Per un altro x, soprattutto vicino a una soglia di esercizio, è una stima. Confrontala con la rivalutazione completa (full repricing) Pₛ. Sottrai il prezzo di partenza e dividi per quello stesso prezzo per ottenere variazioni confrontabili su posizioni di importo diverso.',T`R_{mod}=100\frac{P_s-P_0}{P_0}`],
  ['Che cosa va al comitato?','Se il mandato controlla la perdita percentuale nello scenario rivalutato, un guadagno conta come perdita zero. Segnala il superamento quando la perdita L supera il tetto, usando cifre non arrotondate. Dichiara il metodo, lo scenario e le pressioni ricevute. Una cifra favorevole scelta dopo aver visto i risultati nasconde proprio l’incertezza da discutere.',T`L=\max\left(0,-R_{mod}\right)`],
  ['E se si muovesse solo il quinquennale?','La duration parallela confonde le scadenze. Per studiare un singolo nodo della curva definisci prima come muovi i tassi vicini, mantieni fermi gli altri nodi e rifai entrambi i prezzi. Applicando il calcolo direzionale a questi scenari ottieni sensibilità unilaterali per quel nodo. Con opzioni e movimenti ampi il risultato di shock simultanei può differire dalla somma degli effetti isolati.','']
 ];
 // Dati di scenario ipotetici su posizioni iniziali da 100 euro. Colonne da −150 a +150 pb.
 const datiModello=[
  ['Richiamo dell’emittente',105.15,104.7,104.1,103.3,102.4,101.26,100,98.68,97.3,95.85,94.4,92.98,91.58],
  ['Senza opzioni',109.51,107.86,106.23,104.63,103.06,101.51,100,98.51,97.06,95.63,94.22,92.84,91.48],
  ['Rimborso a scelta del creditore',108.32,106.8,105.31,103.87,102.5,101.2,100,98.88,97.9,97.04,96.31,95.7,95.2]
 ];
 const direzione=(a,o,z,b,su)=>{
  const y=su?(o-z)/(o*b/10000):(a-o)/(o*b/10000);
  return [su?'Sul rialzo':'Sul ribasso',(su?'Perdita':'Guadagno')+' di '+mon(su?o-z:a-o)+' in questo scenario. La sensibilità sul lato considerato vale '+n(y,3)+' anni.',T`D_${su?'+':'-'}=\frac{${su?t(o):t(a)}-${su?t(z):t(o)}}{${t(o)}\cdot\frac{${b}}{10\,000}}\approx ${t(y,3)}`];
 };
 const centro=(a,o,z,b)=>{
  const h=b/10000,D=(a-z)/(2*o*h),C=(a+z-2*o)/(o*h*h);
  return [
   ['La sensibilità media','La duration è '+n(D,3)+' anni. Deve trovarsi tra le due misure unilaterali.',T`D=\frac{${t(a)}-${t(z)}}{2\cdot ${t(o)}\cdot\frac{${b}}{10\,000}}\approx ${t(D,3)}`],
   ['La curvatura','Ottieni '+n(C,2)+' anni quadrati. '+(C<0?'Il guadagno sul ribasso è inferiore alla perdita sul rialzo.':'Il guadagno sul ribasso supera la perdita sul rialzo.'),T`C=\frac{${t(a)}+${t(z)}-2\cdot ${t(o)}}{${t(o)}\cdot\left(\frac{${b}}{10\,000}\right)^2}\approx ${t(C,2)}`]
  ];
 };
 const stima=(D,C,s)=>{
  const x=s/10000,l=-100*D*x,r=l+50*C*x*x;
  return [
   ['Traccia la retta','Lo shock è '+pb(s)+'. La variazione lineare è '+n(l,3)+'% del valore della posizione.',T`R_{lin}=-100\cdot ${t(D,9)}\cdot\frac{${p(s)}}{10\,000}\approx ${t(l,3)}\%`],
   ['Correggi per la curvatura','La correzione vale '+n(r-l,3)+' punti percentuali. La variazione stimata complessiva è '+n(r,3)+'%.',T`R_{stima}=100\left(-${t(D,9)}\cdot\frac{${p(s)}}{10\,000}+\frac{${C<0?'('+t(C,9)+')':t(C,9)}}{2}\left(\frac{${p(s)}}{10\,000}\right)^2\right)\approx ${t(r,3)}\%`]
  ];
 };
 const scenario=(o,v)=>['Rivalutazione completa','La variazione secondo il modello è '+n(100*(v-o)/o,3)+'%. Conta la differenza rispetto all’importo iniziale.',T`R_{mod}=100\cdot\frac{${t(v)}-${t(o)}}{${t(o)}}\approx ${t(100*(v-o)/o,3)}\%`];
 const prezzi=(a,o,z,b)=>[['Prezzo di oggi',mon(o)],['Tassi a '+pb(-b),mon(a)],['Tassi a '+pb(b),mon(z)]];
 const simula=({j,b,s})=>{
  const r=datiModello[j-1],a=r[7-b/25],o=r[7],z=r[7+b/25],v=r[7+s/25],h=b/10000,x=s/10000;
  const D=(a-z)/(2*o*h),C=(a+z-2*o)/(o*h*h),R=100*(-D*x+C*x*x/2),M=100*(v-o)/o;
  return {dati:[['Posizione',r[0]],...prezzi(a,o,z,b),['Prezzo di controllo a '+pb(s),mon(v)]],
   indicatori:[['Duration effettiva',D,anno],['Convessità effettiva',C,quadro],['Variazione stimata',R,pc]],
   lettura:r[0]+'. La rivalutazione per '+pb(s)+' dà '+n(M,3)+'%. '+(Math.abs(s)===b?'La stima coincide perché hai scelto uno dei due prezzi usati nel calcolo.':s===0?'Restando al centro, entrambi i metodi devono restituire zero.':'La stima meno la variazione del modello vale '+n(R-M,3)+' punti percentuali. Prova lo stesso shock cambiando solo il passo.')+' '+(C<0?'Guadagni meno in discesa di quanto perdi in salita.':'Il guadagno sul ribasso supera la perdita sul rialzo.'),
   passaggi:[
    ['Unità dei tassi','Passo di misura positivo e movimento da prevedere con il suo segno. I prezzi di partenza sono forniti per ciascuna posizione da 100 €.',T`h=\frac{${b}}{10\,000}=${t(h)},\qquad x=\frac{${p(s)}}{10\,000}=${t(x)}`],
    direzione(a,o,z,b,false),direzione(a,o,z,b,true),...centro(a,o,z,b),
    ['Controllo inverso','Nascondi il prezzo del rialzo. Con la distanza ricavata dalla duration torni a '+mon(z)+'.',T`P_+=${t(a)}-2\cdot ${t(o)}\cdot\frac{${b}}{10\,000}\cdot ${t(D,9)}\approx ${t(z)}`],
    ...stima(D,C,s),scenario(o,v),
    ['Controllo della perdita','Per un mandato basato sullo scenario del modello, la perdita è '+n(Math.max(0,-M),2)+'%.',T`L=\max\left(0,-100\cdot\frac{${t(v)}-${t(o)}}{${t(o)}}\right)=${t(Math.max(0,-M),2)}\%`]
   ]};
 };
 const calcolo=(titolo,a,o,z,b)=>{
  const h=b/10000,C=(a+z-2*o)/(o*h*h);
  return {tipo:'calcolo',livello:1,titolo,caso:'Banca Riva misura il rischio di un prestito che Velonda può rimborsare prima. Il modello aggiorna la scelta a ogni spostamento parallelo, con OAS e volatilità invariati.',dati:prezzi(a,o,z,b),
   domanda:'Calcola la duration effettiva e la convessità effettiva. Quale dei due movimenti pesa di più?',
   indizio:'Confronta il guadagno sul ribasso con la perdita sul rialzo prima di fare le divisioni.',
   numeri:[['Duration effettiva',(a-z)/(2*o*h),anno,'Da un estremo all’altro ci sono due passi. Metti per primo il prezzo con tassi più bassi.'],['Convessità effettiva',C,quadro,'Somma gli estremi e sottrai due volte il centro. Al denominatore eleva al quadrato soltanto il passo in decimali.']],
   opzioni:[],soluzione:[direzione(a,o,z,b,false),direzione(a,o,z,b,true),...centro(a,o,z,b)],
   difesa:'Spiega il segno della convessità. Come potrebbe cambiare?',
   modello:C<0?'Il calo dei tassi fa guadagnare meno di quanto il rialzo faccia perdere. Il richiamo può limitare i rialzi del prezzo. Con tassi molto più alti la facoltà potrebbe valere poco e la convessità tornare positiva.':'Prevale il guadagno sul ribasso. La clausola di richiamo da sola non fissa il segno della convessità. Avvicinandosi alla soglia di esercizio, il guadagno potrebbe ridursi fino a ribaltare il confronto.'};
 };
 const scelta=call=>({tipo:'scelta',livello:1,titolo:call?'La nuova offerta di credito':'Il fondo restituisce i titoli',
  caso:call?'Banca Riva detiene un prestito di Velonda. Una discesa della curva può rendere vantaggioso rifinanziarsi. Il mandato isola il rischio di tasso.':'Un fondo può restituire un titolo al debitore a un prezzo concordato. I tassi salgono e il valore dei flussi residui può scendere sotto quel prezzo. Il mandato isola il rischio di tasso.',
  dati:[['Diritto di esercizio',call?'Dell’emittente fra sei mesi':'Del fondo fra tre mesi'],['Variazione parallela',call?'−70 pb':'+90 pb']],
  domanda:'Quale metodo riflette il contratto e distingue il movimento dei tassi dagli altri rischi?',numeri:[],indizio:'Individua chi può abbandonare il contratto. Mantieni costanti gli altri fattori di rischio.',
  opzioni:[
   [call?'Rivedere il richiamo di Velonda a OAS invariato.':'Rivedere la scelta del fondo a OAS invariato.',call?'La convenienza di Velonda può cambiare e alterare le cedole attese.':'Il fondo può usare il diritto per contenere la perdita, anche se prima prevedeva di aspettare.'],
   [call?'Scontare gli incassi previsti ieri a OAS invariato.':'Fissare oggi il rimborso del fondo come certo.','Bloccare la decisione conserva un solo calendario e trascura l’incertezza alla data di esercizio.'],
   ['Adeguare l’OAS per mantenere il prezzo iniziale.','Cambierebbe un secondo fattore e annullerebbe per costruzione la variazione che vuoi misurare.']],
  soluzione:[['Segui chi decide',call?'Velonda confronta il valore del debito residuo con il costo di estinguerlo. Aggiorna la scelta nei possibili stati futuri.':'Il creditore confronta il prezzo pattuito con il valore di continuazione. La facoltà diventa preziosa quando il secondo scende sotto il primo.','']],
  difesa:'Quale altro dato potrebbe modificare il risultato?',modello:call?'Ricalcolo i pagamenti con la scelta dell’emittente. Una penale elevata potrebbe rendere sconveniente il richiamo.':'Ricalcolo il diritto del creditore. Una soglia molto bassa potrebbe lasciare la protezione inutilizzata anche dopo il rialzo.'});
 const errore=(su,D,C,s)=>{
  const x=s/10000,L=-100*D*x,R=L+50*C*x*x;
  return {tipo:'errore',livello:2,titolo:su?'Il rapporto del venerdì':'La nota sulla curvatura',
   caso:su?'Una collega ha stimato la perdita di un titolo ordinario. Ha usato tutto il prodotto della convessità per lo shock al quadrato come correzione relativa.':'Sul titolo richiamabile un analista sostiene che, se i tassi scendono, la correzione quadratica debba sempre aumentare il guadagno lineare.',
   dati:[['Duration effettiva',n(D)+' anni'],['Convessità effettiva',n(C)+' anni²'],['Curva',pb(s)]],
   domanda:'Trova le variazioni percentuali con segno, prima lineare e poi quadratica. Quale rettifica spieghi al collega?',
   indizio:'La convessità misura il divario tra due lati. La correzione riguarda un solo lato.',
   numeri:[['Variazione lineare',L,pc,'Cambia il segno dello shock in decimali, moltiplica per la duration e converti in percentuale.'],['Variazione quadratica',R,pc,'Somma alla stima lineare metà della convessità con il suo segno per il quadrato dello shock, convertendo anche la correzione in percentuale.']],
   opzioni:[[su?'Dimezzare la correzione e conservare il segno di C.':'Ridurre il guadagno per la curvatura negativa.','Il quadrato elimina il segno del movimento. Rimane il segno della convessità e serve il fattore un mezzo.'],
    ['Invertire il segno di C quando i tassi calano.','Il quadrato è positivo anche con un movimento negativo. Invertire C produrrebbe l’effetto opposto.'],
    ['Dividere per due anche la variazione lineare.','D è già la media delle due misure. Dimezzarla ancora ridurrebbe indebitamente la pendenza.']],
   soluzione:stima(D,C,s),difesa:'Spiega perché il numero finale rimane una stima.',modello:'Con questi dati passerei da '+n(L)+'% a '+n(R)+'%. Oltre il tratto usato per stimare D e C la curvatura può cambiare. Per una soglia vincolante chiederei il prezzo rivalutato.'};
 };
 const inverso=(su,o,b,D,v)=>{
  const w=v+(su?-1:1)*2*o*(b/10000)*D,a=su?v:w,z=su?w:v;
  return {tipo:'inverso',livello:2,titolo:su?'Una cella protetta':'L’allegato tagliato',
   caso:'Nel file di rischio manca uno dei due prezzi. I due scenari sono paralleli e simmetrici. La duration effettiva indicata è esatta.',
   dati:[['Prezzo centrale',mon(o)],['Passo per lato',n(b)+' pb'],['Duration effettiva',n(D)+' anni'],['Prezzo con tassi a '+pb(su?-b:b),mon(v)]],
   domanda:'Ricostruisci il prezzo per '+pb(su?b:-b)+' e poi la convessità effettiva.',
   numeri:[['Prezzo mancante',w,euro,'Il divario tra i prezzi vale due passi in decimali per il prezzo centrale e per D. Verifica da che lato parti.'],['Convessità effettiva',(a+z-2*o)/(o*(b/10000)**2),quadro,'Riparti da entrambi i prezzi estremi. Sottrai due volte il prezzo odierno dalla loro somma e normalizza per prezzo e passo al quadrato.']],
   indizio:'Disegna il prezzo più alto a sinistra e quello più basso a destra.',opzioni:[],
   soluzione:[['Completa i prezzi','Il prezzo cercato è '+mon(w)+'. '+(su?'Deve essere inferiore al prezzo centrale.':'Deve superare il prezzo centrale.'),T`P_${su?'+':'-'}=${t(v)}${su?'-':'+'}2\cdot ${t(o)}\cdot\frac{${b}}{10\,000}\cdot ${t(D)}=${t(w,2)}`],...centro(a,o,z,b)],
   difesa:'Quale debolezza avrebbe la ricostruzione se D fosse arrotondata?',modello:'Una piccola imprecisione sulla distanza cambia il prezzo mancante. Dividendo poi per il passo al quadrato posso amplificare l’errore e persino invertire il segno di una convessità vicina a zero.'};
 };
 const confronto=(su,b,A,B)=>{
  const y=([a,o,z])=>(su?o-z:a-o)/(o*b/10000);
  const fila=([a,o,z])=>[mon(a),mon(o),mon(z)].join(' · ');
  return {tipo:'confronto',livello:3,titolo:su?'Il fondo di garanzia':'Il mandato di crescita',
   caso:'Banca Riva confronta due lotti di diversa dimensione da ridimensionare a parità di denaro investito. A è richiamabile, B ha cedola fissa e rimborso unico senza opzioni. Il collocatore di A ti offre un premio se scegli A. Devi '+(su?'limitare la perdita percentuale nel rialzo.':'massimizzare il guadagno percentuale nel ribasso.')+' Ignora costi, lotti minimi e passaggio del tempo.',
   dati:[['Ordine dei valori',pb(-b)+' · oggi · '+pb(b)],['A',fila(A)],['B',fila(B)],['Cedola annua A',su?'4,6%':'5,2%']],
   domanda:'Calcola per A e B le duration unilaterali sul lato del '+(su?'rialzo':'ribasso')+'. Quale titolo soddisfa meglio il mandato?',
   indizio:'Normalizza ogni variazione per il proprio valore iniziale e il passo. La cedola è già riflessa nei prezzi.',
   numeri:[['Duration di A',y(A),anno,'Servono solo prezzo centrale di A e prezzo nello scenario richiesto. Dividi lo scarto in valore assoluto per il prezzo centrale e per il passo.'],['Duration di B',y(B),anno,'Usa il prezzo iniziale di B. Evita la media con il lato che il mandato non considera.']],
   opzioni:[[su?'A per la minore sensibilità sul rialzo.':'B per la maggiore sensibilità sul ribasso.','Per lo stesso movimento e capitale investito, il confronto corretto usa la variazione relativa sul lato richiesto.'],
    [su?'B per la sua convessità positiva.':'A per la facoltà di richiamo.',su?'Una curvatura favorevole può non bastare se la pendenza è elevata. Il prezzo di scenario incorpora entrambe.':'La facoltà appartiene al debitore. Se viene esercitata può limitare il guadagno del creditore.'],
    ['I dati sono insufficienti senza la cedola di B.','I prezzi includono già il valore dei flussi. Il mandato riguarda una variazione istantanea.']],
   soluzione:[A,B].map((r,i)=>{const [,txt,tex]=direzione(...r,b,su);return ['Titolo '+(i?'B':'A'),txt+' La variazione è '+n((su?-1:1)*b*y(r)/100)+'%.',tex+T`,\quad R_{mod}=100\cdot\frac{${t(r[su?2:0])}-${t(r[1])}}{${t(r[1])}}=${t((su?-1:1)*b*y(r)/100)}\%`]}),
   difesa:'Difendi il confronto, chiarisci cosa faresti del premio e indica quando invertiresti la scelta.',
   modello:'Rifiuto il premio, segnalo il conflitto e richiedo una revisione indipendente. '+(su?'A perde meno per euro. Per massimizzare il guadagno nel ribasso sceglierei B.':'B guadagna di più per euro. Per limitare la perdita nel rialzo sceglierei A.')+' Il verdetto riguarda solo gli scenari forniti.'};
 };
 const decisione=(D,C,s,o,v,tetto)=>{
  const R=-D*s/100+C*s*s/2000000,L=100*(o-v)/o,ko=L>tetto;
  return {tipo:'decisione',livello:3,titolo:ko?'Il verbale di maggio':'Il controllo trimestrale',
   caso:'Il fondo detiene debito richiamabile di Velonda. Il mandato richiede una segnalazione se la perdita percentuale alla rivalutazione completa supera il tetto. Il responsabile propone di pubblicare solo il dato più favorevole. Le sensibilità sono stimate con scosse di 20 pb per lato.',
   dati:[['Valore oggi',mon(o)],['Scossa di controllo',pb(s)],['Valore rivalutato',mon(v)],['Duration effettiva',n(D)+' anni'],['Convessità effettiva',n(C)+' anni²'],['Tetto di perdita',n(tetto)+'%'],['Utile del mese scorso',mon(3100)]],
   domanda:'Calcola la variazione quadratica con segno e la perdita positiva del modello. Quale verbale approvi?',
   indizio:'Separa previsioni con shock locali e prezzo ricalcolato sul movimento richiesto. Leggi la misura indicata nel mandato.',
   numeri:[['Variazione quadratica',R,pc,'Usa la scossa di controllo nella previsione, non il passo usato per stimare D e C. Il termine quadratico mantiene il segno della convessità.'],['Perdita rivalutata',L,pc,'Calcola il calo rispetto al valore iniziale e convertilo in percentuale. Lascia fuori i proventi storici.']],
   opzioni:[[ko?'Segnalare il superamento e mostrare le due misure.':'Confermare il rispetto e mostrare le due misure.','Il mandato dipende dal prezzo rivalutato. Lo scarto è informazione utile e va spiegato.'],
    [ko?'Confermare il rispetto in base alla previsione.':'Segnalare il superamento in base alla previsione.','La curvatura locale è una stima. Usarla come soglia operativa cambierebbe la regola dopo aver visto i risultati.'],
    ['Compensare la perdita con il guadagno passato.','Il risultato del mese scorso appartiene a un altro periodo. Compensarlo altererebbe la misura.']],
   soluzione:[...stima(D,C,s),scenario(o,v),['Verdetto','La perdita del '+n(L)+'% è '+(ko?'oltre':'entro')+' il tetto del '+n(tetto)+'%. La previsione da sola avrebbe portato alla decisione opposta.',T`L=\max\left(0,-100\cdot\frac{${t(v)}-${t(o)}}{${t(o)}}\right)=${t(L)}\%`]],
   difesa:'Scrivi la motivazione. Perché i due metodi divergono? Come gestisci la richiesta del responsabile? Quale soglia invertirebbe il verdetto?',
   modello:'La rivalutazione dà una perdita del '+n(L)+'% contro una previsione di perdita del '+n(-R)+'%. Un movimento ampio può cambiare la probabilità di richiamo. Riporto entrambe le cifre, documento la richiesta e chiedo una verifica indipendente. '+(ko?'Con un tetto del 9% la posizione rientrerebbe.':'Con un tetto del 5% segnalerei il superamento.')};
 };
 return {id:'profilo',code:'Ob3',titolo:'Quando il guadagno si accorcia',tema:'Duration e convessità',
  chiavi:['studio-Ob3-6','mercati-Ob2-3','studio27-I-063.2','studio27-II-028.10','studio27-II-028.11','studio27-II-028.12'],
  obiettivo:'Misura il rischio sui due lati della curva, ricostruisci un prezzo mancante e difendi una scelta quando la stima locale e la rivalutazione danno indicazioni diverse.',
  pre:'Un’obbligazione è un prestito. Una cedola è un pagamento periodico di interessi. Per chi compra, un tasso di mercato più alto fa scendere il valore attuale degli stessi pagamenti futuri. La curva dei tassi indica il tasso di riferimento alle diverse scadenze. Qui i prezzi dei diversi scenari sono dati del problema.',
  previsione:'Velonda può richiamare il debito. Su 100 € di titoli, Banca Riva guadagna 2,40 € se i tassi calano di mezzo punto e perde 2,70 € se salgono altrettanto. Usando una sola sensibilità media, rischi di sottovalutare la perdita?',
  intuizione:'Sì. La media mette insieme un guadagno frenato dalla possibilità di richiamo e una perdita maggiore. La stima lineare basata su quella media è troppo ottimista per il rialzo. Vediamo come misurare la differenza.',
  passi,schede:{calcolo:[3,4,5,6],errore:[3,9,10],inverso:[3,8,6],confronto:[3,4,11],decisione:[3,10,11,12]},
  esempio:{j:1,b:50,s:150},leve:[['j','Contratto',1,3,1,''],['b','Passo per lato',25,150,25,'pb'],['s','Movimento da prevedere',-150,150,25,'pb']],
  esperimento:'I tre archivi di prezzi simulati valgono ciascuno 100 € al centro. Con 1 sceglie Velonda, con 2 nessuno può anticipare, con 3 sceglie la banca. Porta il movimento a +50 pb, poi a −50. Ripeti con il contratto 2. Torna a 1 e confronta la previsione per +150 pb usando passi di 25 e 150 pb.',
  limite:'Il simulatore legge prezzi di scenario ipotetici su posizioni di pari valore iniziale. Il cambio di contratto non stima il premio dell’opzione. Servirebbe lo stesso nominale. Passi molto piccoli amplificano gli arrotondamenti e passi ampi mescolano zone diverse della curva. Un cambiamento simultaneo di spread e tassi richiede altri scenari.',
  ponte:'Ora traduci gli anni di sensibilità in rischio in euro. Se Velonda rimborsa una parte del debito, Banca Riva deve riconsiderare quanto coprire con lo swap.',
  simula,prove:[calcolo('I titoli della filiale',203.6,200,195.6,50),calcolo('Il secondo collocamento',524,500,477.5,100),scelta(true),scelta(false),errore(true,6.2,48,80),errore(false,4.5,-90,-80),inverso(true,400,50,5,409),inverso(false,250,100,3.8,240.75),confronto(true,100,[103200,100000,95600],[210300,200000,190300]),confronto(false,50,[162880,160000,156480],[123036,120000,117036]),decisione(5,-40,150,100000,91250,8.25),decisione(4,-160,125,200000,188600,6)]};
})());
