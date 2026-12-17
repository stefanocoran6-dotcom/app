moduli86.push((()=>{
 const T=tex84,n=n84,t=t84,p=par84,EUR='€',BP='pb',e=x=>n(x,2)+' €',pt=x=>n(x,2)+' pb',pct=x=>n(x,4)+'%';
 const esempio={prezzo:102,sigma:20},spot=[.03,.035,.04],titolo={c:6,k:101,tipo:'call'};
 const passi=[
  ['Dal prezzo al premio','Immagina che due imprese paghino la stessa cedola. Una può chiudere il debito in anticipo proprio quando la banca vorrebbe continuare a incassare interessi. Per accettare quel diritto la banca può chiedere di pagare meno. Una differenza di prezzo da sola non distingue l’effetto dell’opzione da quello della qualità del debitore.',''],
  ['L’unità che evita un errore di cento volte','Uno spread è una differenza fra tassi. Un punto base (basis point, pb) è un centesimo di punto percentuale. Qui usiamo tassi annui effettivi per passi di un anno. Se b è il numero di punti base, il tasso decimale s si aggiunge al tasso breve r in ogni nodo. Con 80 pb e r del 3% il fattore annuo è 1,038.',T`s=\frac{b}{10000},\qquad b=10000s,\qquad 1+r+s=1+r+\frac{b}{10000}`],
  ['La domanda inversa','Lo spread corretto per le opzioni (option-adjusted spread, OAS) è il valore costante s che fa coincidere il prezzo teorico P con il prezzo osservato A in euro per 100 € di nominale. Entrambi includono gli interessi maturati. Valutiamo appena dopo lo stacco o all’emissione, quindi il rateo è zero. Cerchiamo lo zero dello scarto E. Se E è positivo il modello valuta troppo il titolo.',T`P(s)=A,\qquad E(s)=P(s)-A`],
  ['Una data prima della scadenza','A scadenza, se il prestito è ancora vivo, arrivano capitale N e cedola annua C, entrambi in euro. Un anno prima, dopo lo stacco, il valore di continuazione V è quanto basta investire al tasso r più lo spread s per ottenere quel flusso. Moltiplica per il fattore di crescita per controllare il calcolo.',T`V(1+r+s)=N+C,\qquad V=\frac{N+C}{1+r+b/10000}`],
  ['Il prezzo di chi può uscire','Il richiamo (call) dà a Velonda il diritto di rimborsare a K euro dopo la cedola. Sceglie la via meno costosa. M è il valore che resta alla banca. Se V supera K, la banca riceve K e il percorso termina. Se V è più basso conserva il titolo. A parità ipotizziamo prosecuzione. Una facoltà di vendita (put) della banca darebbe il massimo, perché a decidere sarebbe il creditore.',T`M_{call}=\min\left(K,\frac{N+C}{1+r+b/10000}\right),\qquad M_{put}=\max(K,V)`],
  ['Dai figli al genitore','I due nodi raggiungibili fra un anno hanno valori dopo la cedola U e D, ramo alto e basso. I pesi neutrali al rischio sono metà ciascuno per ipotesi. La cedola futura C spetta in entrambi i rami. Aggiungila una sola volta alla media e sconta il tutto al tasso di questo nodo. Nelle date di esercizio applica il minimo a V. Oggi, senza esercizio, V è il prezzo. A ogni nuovo s rivaluta tutte le decisioni.',T`V=\frac{C+\frac{U+D}{2}}{1+r+b/10000},\qquad P(s)=V_0`],
  ['Come trovare lo spread per bisezione','Con incassi positivi e fattori di sconto positivi, alzare s riduce il valore di continuazione. Il minimo con K può appiattire un nodo, ma il primo incasso resta positivo e lo sconto da oggi fa scendere il prezzo. Trova due estremi L e H in pb tali che il prezzo al primo sia almeno A e al secondo al massimo A. Prova il punto medio m. Se il valore resta alto, alza il limite inferiore a m. Se è basso, abbassa il superiore. Se coincide, fermati. Ripeti finché lo scarto è trascurabile.',T`m=\frac{L+H}{2},\qquad E(m/10000)=\frac{C+\frac{U+D}{2}}{1+r_0+m/10000}-A`],
  ['Puoi risolverlo senza tentativi?','Se l’impresa richiamerà in tutti i rami alla prima data, la banca tra un anno riceverà C più K. Moltiplica il prezzo per il fattore di crescita, dividi per A e sottrai uno e il tasso breve iniziale. È un’ipotesi da verificare. In un prestito biennale calcola V al tasso più alto del secondo anno. Se anche il V più basso supera K, il rimborso anticipato è coerente in tutti gli stati. Altrimenti ricostruisci i rami.',T`A=\frac{C+K}{1+r_0+s},\quad b=10000\left(\frac{C+K}{A}-1-r_0\right)`],
  ['Un premio negativo è possibile','Quando il prezzo osservato supera il valore a spread zero il modello deve scontare meno per raggiungerlo. Il segno negativo può segnalare una curva di confronto poco adatta, un prezzo elevato o ipotesi da rivedere. Non significa che l’impresa abbia una probabilità di insolvenza negativa.',''],
  ['Il confronto con lo Z-spread','Lo spread statico (zero-volatility spread, Z-spread) z aggiunge lo stesso scarto ai tassi a pronti a uno, due e tre anni, indicati con y. Qui usiamo i flussi promessi fino alla scadenza anche se il titolo è richiamabile. Ciascun tasso sconta per il numero dei suoi anni. Trovi z ancora per bisezione. Questo confronto misura quanto cambia la lettura del prezzo se ignori la decisione di richiamo.',T`A=\frac{C}{1+y_1+z}+\frac{C}{(1+y_2+z)^2}+\frac{N+C}{(1+y_3+z)^3}`],
  ['Dove si nasconde il costo del diritto','Indica con B il prezzo del titolo ordinario sullo stesso albero e allo stesso spread s. Sottrai il prezzo del richiamabile e ottieni il valore O del diritto in euro, che non può essere negativo. Z meno OAS è invece uno scarto in punti base. Qui sommiamo s ai tassi brevi e z ai tassi a pronti con capitalizzazione annuale. Le due procedure possono differire di poco anche se nessun ramo esercita il diritto.',T`O=B(s)-P(s),\qquad g=10000(z-s)`],
  ['Muovi una sola ipotesi','La volatilità σ misura qui la dispersione annua dei logaritmi dei tassi brevi. Più σ separa i rami. A ogni variazione ricostruisci l’albero con gli stessi prezzi dei titoli senza cedole. A spread fisso il richiamo può diventare più prezioso per Velonda, riducendo il prezzo per la banca. Per tornare allo stesso A occorre allora abbassare l’OAS. Con una put più preziosa l’effetto si inverte. Se il contratto termina con certezza al primo anno l’apertura dei rami successivi non conta.',''],
  ['Il confronto tra due offerte','Usa la stessa curva, la stessa data e ipotesi compatibili. Se i premi in pb di due titoli sono b₁ e b₂, la differenza R misura il vantaggio del primo nella graduatoria. Verifica che il segno resista a un secondo scenario. Una banca che esige un premio minimo T in entrambi i casi controlla la distanza J del minore dei due premi del singolo titolo, iniziale e rivisto, dalla soglia. Se J è negativo il requisito fallisce.',T`R=b_1-b_2,\qquad J=\min(b_{iniziale},b_{rivisto})-T`],
  ['Il verbale di Riva','Un rapporto trasparente presenta le ipotesi sia favorevoli sia sfavorevoli. Una variazione dell’OAS al cambiare di σ non prova una variazione del merito creditizio. Lo spread può riflettere anche liquidità e limiti del modello. Distinguere il compenso della banca dal beneficio per il cliente è parte della decisione.',''],
  ['Prova rapida · Due rami attivi','In un titolo biennale C è 5 €, K è 100 €, il tasso iniziale è 2%. Al tasso più alto del secondo anno, 3%, con uno spread di 120 pb continuare vale 100,77 €. Anche nel ramo più sfavorevole costa più di K. Il prezzo è 101,74 €. Se il tasso alto salisse al 6%, la stessa scorciatoia fallirebbe.',T`V=\frac{100+5}{1+0{,}03+120/10000}\approx100{,}77,\quad P=\frac{5+100}{1+0{,}02+120/10000}\approx101{,}74`],
  ['Prova rapida · Quale passa?','Due titoli hanno spread iniziali di 135 e 118 pb. Nella verifica diventano 110 e 115 pb. Con un minimo richiesto di 112 pb il secondo resiste in entrambi i casi. Il primo passa dall’essere avanti di 17 pb a restare indietro di 5 pb.',T`R_0=135-118=17,\quad R_1=110-115=-5,\quad J_1=\min(135,110)-112=-2,\quad J_2=\min(118,115)-112=3`]
 ];
 const statico=A=>{
  let l=-.05,h=.2;
  for(let i=0;i<60;i++){
   const x=(l+h)/2;
   const val=spot.reduce((v,r,j)=>v+(j===2?106:6)/(1+r+x)**(j+1),0);
   if(val>A)l=x;else h=x;
  }
  return (l+h)/2;
 };
 const cifra=x=>x<0?'('+t(x,10)+')':t(x,10);
 const simula=({prezzo,sigma})=>{
  const tree=modello89.calibra(spot,sigma/100);
  const sol=modello89.trova(tree,titolo,prezzo),s=sol.s,bs=s*1e4,z=statico(prezzo),bz=z*1e4;
  const {p:P,livelli:L}=modello89.valuta(tree,{...titolo,s});
  const B=modello89.valuta(tree,{...titolo,tipo:'fisso',s}).p;
  const primi=L[1].filter(o=>o.stop).length;
  const mov=sol.passi.slice(0,3).map(([a,b,m,p0],i)=>[
   'Tentativo '+(i+1)+' · '+pt(m*1e4),
   'Ricalcolando l’albero a questo spread ottieni '+n(p0,5)+' €. '+(Math.abs(p0-prezzo)<1e-10?'Prezzo raggiunto.':p0>prezzo?'Il modello quota troppo. Tieni la metà superiore degli spread.':'Il modello quota troppo poco. Tieni la metà inferiore degli spread.'),
   T`m=\frac{${t(a*1e4)}+${cifra(b*1e4)}}{2}=${t(m*1e4)},\quad E\approx ${t(p0,8)}-${t(prezzo)}\approx ${t(p0-prezzo,5)}`
  ]);
  const righe=[2,1,0].flatMap(i=>L[i].map(({v,m,r,stop,raggiungibile},j)=>{
   const a=L[i+1][j].m,b=L[i+1][j+1].m;
   const formula=i===2?T`\frac{100+6}{1+${t(r,10)}+${cifra(s)}}`:T`\frac{6+\frac{${t(a,8)}+${t(b,8)}}{2}}{1+${t(r,10)}+${cifra(s)}}`;
   return [i===0?'Oggi · Verifica sul prezzo':'Anno '+i+' · '+(j===0?'alto':j===i?'basso':'centrale'),
    i===0?'Il valore ottenuto è '+e(P)+', come il prezzo di partenza. I calcoli interni conservano tutte le cifre.':(raggiungibile?'':'Se il titolo fosse ancora in vita, cosa converrebbe fare? Questo ramo è già chiuso. ')+
      'Continuare vale '+n(v,4)+' € dopo la cedola. '+(stop?'Conviene rimborsare a 101 €.':'Il debito può restare aperto.'),
    i===0?T`P\approx ${formula}\approx ${t(P,7)}`:T`M\approx\min\left(101,${formula}\right)\approx ${t(m,8)}`];
  }));
  return {
   dati:[['Nominale e cedola','100 € e 6 € ogni anno'],['Richiamo di Velonda','101 € subito dopo la cedola degli anni 1 e 2'],['Tassi a pronti annui','3%, 3,5% e 4%'],['Pesi di valutazione','Un mezzo per ramo'],['Volatilità dei tassi',pct(sigma)],['Prezzo osservato',e(prezzo)]],
   indicatori:[['OAS',bs,BP],['Z-spread',bz,BP],['Diritto di richiamo',Math.abs(B-P)<1e-9?0:B-P,EUR]],
   lettura:(s<0?'Lo spread è negativo. Al prezzo di mercato serve uno sconto più leggero di quello della curva. ':'Il prezzo richiesto è sotto il valore a spread zero. ')+
    (primi===2?'Il richiamo chiude entrambi i rami già al primo anno.':primi===1?'Nel ramo basso Velonda chiude il prestito al primo anno. Nel ramo alto si va avanti.':B-P<1e-9?'Qui nessun richiamo conviene. Il costo del diritto è nullo.':'Il primo anno il prestito resta aperto. Il richiamo diventa conveniente solo più avanti.')+
    ' A prezzo fisso muovi la volatilità. I flussi dello Z-spread rimangono gli stessi.',
   passaggi:[
    ['Prima della ricerca','L’albero è ricalibrato sulla stessa curva. Gli estremi iniziali sono −500 e +2000 pb. Verifica che i due prezzi comprendano la quotazione voluta. Ogni tentativo richiede il calcolo completo dei nodi mostrato sotto per lo spread finale.',T`P(-0{,}05)=\frac{6+101}{1+0{,}03-0{,}05}\approx ${t(modello89.valuta(tree,{...titolo,s:-.05}).p,6)},\quad P(0{,}20)\approx ${t(modello89.valuta(tree,{...titolo,s:.2}).p,6)}`],
    ...mov,
    ['Dopo '+sol.passi.length+' tentativi','Con il prezzo di '+e(prezzo)+' ottieni '+pt(bs)+'. Controlla ora lo spread senza arrotondarlo, partendo dagli ultimi tre nodi. A scadenza il capitale più l’ultima cedola vale 106 € se il titolo è ancora in vita.',T`b\approx10000\cdot ${cifra(s)}\approx ${t(bs,5)},\quad F_3=100+6=106`],
    ...righe,
    ['Flussi promessi fino alla scadenza','La ricerca statica porta a '+pt(bz)+' sulla stessa quotazione. La capitalizzazione segue la data di ogni pagamento.',T`\frac{6}{1+0{,}03+${cifra(z)}}+\frac{6}{(1+0{,}035+${cifra(z)})^2}+\frac{106}{(1+0{,}04+${cifra(z)})^3}\approx ${t(prezzo)}`],
    ['Prezzo del diritto','Il titolo senza richiamo, rivalutato sullo stesso albero con lo stesso OAS, vale '+n(B,5)+' €. La prima differenza è in euro per 100 € nominali, la seconda in punti base.',T`O\approx ${t(B,9)}-${t(P,9)}\approx ${t(B-P,5)},\quad g\approx10000(${cifra(z)}-${cifra(s)})\approx ${t(bz-bs,5)}`]
   ]
  };
 };

 const calcolo=(nome,C,K,r,b)=>{
  const V=(100+C)/(1+r/100+b/1e4),M=Math.min(V,K),f=T`\frac{100+${C}}{1+${t(r/100)}+${b}/10000}`,stop=V>K;
  return {tipo:'calcolo',livello:1,titolo:nome,caso:'Alla fine del secondo anno Velonda ha appena versato la cedola. Può chiudere il prestito ora a K oppure attendere la scadenza fra un anno. La banca valuta il ramo con lo spread di prova indicato.',
   dati:[['Nominale e cedola annua','100 € e '+e(C)],['Tasso breve annuo',pct(r)],['Spread di prova',pt(b)],['K dopo lo stacco',e(K)]],
   domanda:'Quanto vale continuare? Quanto vale il titolo per la banca in questo nodo dopo la scelta di Velonda?',
   numeri:[['Valore di continuazione',V,EUR,'Resta un rimborso più una cedola. Aggiungi lo spread in decimali al tasso del nodo.'],['Valore dopo la scelta',M,EUR,'Prendi il minore tra il valore di continuazione e K. La cedola già incassata è fuori dal confronto.']],
   opzioni:[],indizio:'Tieni una colonna per il debito se resta aperto e una per il costo di estinguerlo ora.',
   soluzione:[['Un anno da scontare','Il valore di continuazione è '+e(V)+'.',T`V=${f}\approx ${t(V,2)}`],
   ['Valore alla banca',stop?'Velonda rimborsa. Non arriverà più la cedola successiva.':'Velonda aspetta. La banca conserva il credito, senza incassare oggi anche il suo valore.',T`M=\min\left(${K},${f}\right)\approx ${t(M,2)}`]],
   difesa:'Quale variazione del tasso potrebbe cambiare la scelta?',
   modello:stop?'Il rimborso fa risparmiare Velonda. Un tasso breve più alto ridurrebbe il costo attuale della prosecuzione e potrebbe farla attendere.':'Oggi conviene aspettare. A un tasso breve abbastanza basso la promessa residua potrebbe valere più del prezzo di richiamo.'};
 };
 const scelta=statica=>({tipo:'scelta',livello:1,titolo:statica?'Le due colonne del rapporto':'La clausola in appendice',
  caso:'Un collega mostra due misure per la stessa obbligazione richiamabile. Puoi scegliere un solo procedimento per replicare il dato richiesto.',
  dati:[['Prezzo completo',statica?'99,60 €':'102,40 €'],['Facoltà dell’emittente',statica?'Due date':'Tre date'],['Informazione richiesta',statica?'Premio uniforme sui tassi a pronti con pagamenti promessi fino a scadenza':'Premio uniforme sui tassi brevi che riproduce il prezzo con esercizio ottimale']],
  domanda:'Quale procedimento soddisfa la richiesta del rapporto?',
  numeri:[],opzioni:[
   statica?['Calcola lo Z-spread sui flussi promessi.','La colonna richiesta tiene fisso il calendario e somma lo scarto ai tassi a pronti.']:['Ricalcola l’esercizio per ogni OAS di prova.','A ogni tentativo i valori residui possono cambiare abbastanza da far scattare il richiamo.'],
   statica?['Trova l’OAS rivedendo il richiamo a ogni nodo.','È utile per valutare la clausola. Qui il rapporto chiede di conservare tutti i flussi promessi.']:['Applica lo Z-spread ai flussi promessi.','Ignoreresti proprio la scelta che rende variabile il calendario.'],
   ['Blocca la prima data di rimborso possibile.','La prima data è solo una facoltà. Questo percorso fisserebbe un calendario diverso da entrambi quelli richiesti.']],
  indizio:'Identifica prima se il calendario dei flussi può cambiare durante il calcolo.',
  soluzione:[['La base del confronto',statica?'Per ogni scadenza sconta il flusso promesso con il suo tasso a pronti aumentato dello stesso scarto.':'Inizia dalla scadenza, aggiungi lo scarto ai tassi di ciascun nodo, prendi il minimo a ogni data di scelta e confronta il prezzo con la quotazione.','']],
  difesa:'Perché non basta sottrarre il tasso di un unico titolo di riferimento?',
  modello:'Un solo tasso non riproduce necessariamente l’intera curva. Inoltre la decisione di richiamo dipende dallo stato in cui si trova Velonda. Con una sola scadenza certa e nessuna opzione la distinzione sarebbe meno importante.'});
 function errore(seconda){
  const [C,r,L,H,U,D,A]=seconda?[5,4,60,160,98,102,100.10]:[4,2,40,140,99,100,100.35];
  const m=(L+H)/2,P=(C+(U+D)/2)/(1+r/100+m/1e4),E=P-A;
  const formula=T`\frac{${C}+\frac{${U}+${D}}{2}}{1+${t(r/100)}+${m}/10000}`;
  const lato=E>0?'superiore':'inferiore';
  return {tipo:'errore',livello:2,titolo:seconda?'Un passaggio nel registro':'Il controllo di metà intervallo',
   caso:'La ricerca dell’OAS di un titolo di Velonda parte da estremi già verificati. Il foglio ricalcola i due valori residui al primo anno con lo spread di metà intervallo. Ognuno esclude la prima cedola e tiene già conto delle scelte di richiamo. Un collega vuole tenere la metà '+(E>0?'inferiore':'superiore')+' dell’intervallo.',
   dati:[['Estremi iniziali',pt(L)+' e '+pt(H)],['Tasso del primo anno',pct(r)],['Prima cedola',e(C)],['Valori U e D alla metà',e(U)+' e '+e(D)],['Pesi neutrali','Un mezzo ciascuno'],['Prezzo osservato',e(A)]],
   domanda:'Calcola lo spread di metà intervallo e lo scarto del modello rispetto al prezzo osservato, con segno. Quale intervallo tieni al controllo?',
   numeri:[['Punto medio',m,BP,'Somma i due estremi in punti base e dividi per due.'],['Scarto del modello',E,EUR,'Prima sconta la cedola e la media dei due valori allo stesso tasso comprensivo di spread. Poi sottrai la quotazione.']],
   opzioni:[['Da '+n(E>0?m:L)+' a '+pt(E>0?H:m)+'.','La metà '+lato+' contiene la radice perché il prezzo scende quando aumenti lo spread.'],
   ['Da '+n(E>0?L:m)+' a '+pt(E>0?m:H)+'.','Il collega inverte la relazione tra prezzo e spread. La sua scelta allontana dal prezzo osservato.'],
   ['Concludi la ricerca al punto medio.','La bisezione ha trovato un tentativo, ma lo scarto supera un centesimo.']],
   indizio:'Se stessi valutando troppo il prestito, quale movimento dello spread farebbe scendere il prezzo?',
   soluzione:[['Il tentativo','Il punto medio è in pb. Nel denominatore lo trasformi in decimali.',T`m=\frac{${L}+${H}}{2}=${m}`],
    ['Il valore attuale','Il primo incasso certo va aggiunto una sola volta. Il valore di oggi è '+e(P)+'.',T`P=${formula}\approx ${t(P,5)}`],
    ['Direzione della correzione','Lo scarto di '+e(E)+' porta alla metà '+lato+'. Ricalcola i figli al prossimo tentativo.',T`E=${formula}-${t(A)}\approx ${t(E,2)}`]],
   difesa:'Perché al prossimo tentativo i valori U e D vanno aggiornati?',
   modello:'Sono prezzi residui, non importi di rimborso certi. Cambiare lo spread modifica lo sconto nei nodi successivi e può cambiare la data di chiusura. Se entrambi fossero bloccati a K per tutto l’intervallo resterebbero uguali.'};
 }
 function inverso(seconda){
  const [A,C,u,d]=seconda?[104,6,5.5,3.5]:[101,7,3.5,1.5],s=(C+100)/A-1-.03;
  const V=(100+C)/(1+u/100+s),f=T`\frac{${C}+100}{${A}}-1-0{,}03`;
  return {tipo:'inverso',livello:2,titolo:seconda?'L’offerta di fine trimestre':'La data che manca',
   caso:'Un prestito biennale di Velonda può essere richiamato a 100 € subito dopo la prima cedola. Il desk ipotizza esercizio al primo anno in entrambi i rami. Assumi esercizio ottimale, assenza di costi e capitalizzazione annuale.',
   dati:[['Nominale e cedola annua','100 € e '+e(C)],['Prezzo oggi',e(A)],['Tasso breve iniziale','3%'],['Tassi del secondo anno',pct(u)+' e '+pct(d)]],
   domanda:'Ricava l’OAS implicito nell’ipotesi del desk. Controllala calcolando il valore di continuazione nel ramo alto.',
   numeri:[['OAS ipotizzato',s*1e4,BP,'Dividi la somma incassata alla prima data per il prezzo, poi togli uno e il tasso iniziale prima di passare ai punti base.'],['Continuazione nel ramo alto',V,EUR,'Applica al tasso alto lo spread con il suo segno. Riporta il flusso finale alla prima data.']],
   opzioni:[],indizio:'Se il primo pagamento estingue ogni percorso, il prezzo si comporta come quello di una sola somma fra un anno.',
   soluzione:[['Isola il premio','Lo spread è '+pt(s*1e4)+'. '+(s<0?'Il prezzo è sopra il valore calcolato a spread nullo.':'Il prezzo è sotto il valore calcolato a spread nullo.'),T`b=10000\left(${f}\right)\approx ${t(s*1e4,2)}`],
    ['Prova nel ramo meno favorevole','Anche qui il debito residuo vale '+e(V)+', più di 100 €. Nell’altro ramo il tasso è ancora più basso. Entrambi i richiami sono coerenti.',T`V_u=\frac{100+${C}}{1+${t(u/100)}+\left(${f}\right)}\approx ${t(V,2)}`]],
   difesa:'Che cosa faresti se nel ramo alto convenisse proseguire?',
   modello:'Scarterei la scorciatoia. Il flusso a un anno non sarebbe più l’intera posizione in ogni ramo. Risolverei di nuovo il prezzo con la bisezione e le due decisioni rivalutate.'};
 }

 function confronto(seconda){
  const [a,b]=seconda?[[102.75,102,102.89,58.49],[101.50,101,148.34,100.09]]:[[101.25,100,139.24,79.34],[101.75,101,138.10,86.47]];
  const R=a[2]-b[2],R1=a[3]-b[3],scheda=([P,K,x,y])=>e(P)+', K di '+e(K)+', OAS '+pt(x)+' e '+pt(y);
  return {tipo:'confronto',livello:3,titolo:seconda?'Il prospetto per le filiali':'Il confronto del venerdì',
   caso:'Banca Riva confronta due titoli triennali di Velonda con cedola annua di 6 € e possibile richiamo dopo la prima o la seconda cedola. Prezzi e curva a pronti restano fermi. La banca ricalibra l’albero con volatilità del 10% e poi del 35%. La graduatoria provvisoria favorisce il maggiore OAS. Per il confronto usa gli spread in pb pubblicati nel prospetto come dati esatti.',
   dati:[['Titolo A',scheda(a)],['Titolo B',scheda(b)],['Curva annuale','3%, 3,5%, 4%'],['Incentivo del distributore',seconda?'Più alto sul titolo B':'Più alto sul titolo A']],
   domanda:'Calcola OAS di A meno OAS di B in ciascuno scenario. Quale graduatoria puoi sostenere?',
   numeri:[['Scarto al 10%',R,BP,'Usa il primo OAS di ciascuna riga, prima A poi B.'],['Scarto al 35%',R1,BP,'Sottrai il secondo OAS di B dal secondo di A. I prezzi in euro sono già incorporati.']],
   opzioni:[seconda?['B precede A in entrambi i casi.','Lo scarto resta negativo in tutti e due gli scenari.']:['Prima A, poi B.','Il vantaggio di A diventa uno svantaggio con la seconda ipotesi.'],
    seconda?['Prima A, poi B.','Il prezzo maggiore di A non implica un premio maggiore. Guarda la prima coppia di OAS.']:['A precede B in entrambi i casi.','Il vantaggio iniziale non resiste alla nuova volatilità.'],
    ['I premi coincidono perché il debitore è lo stesso.','Liquidità, prezzi e clausole possono distinguere due titoli dello stesso emittente.']],
   indizio:'Confronta i titoli colonna per colonna. Il compenso commerciale potrebbe influenzare chi presenta la classifica.',
   soluzione:[['Stessa volatilità iniziale','Il segno favorisce '+(R>0?'A':'B')+'. Lo scarto è '+pt(R)+'.',T`R_0=${t(a[2])}-${t(b[2])}=${t(R,2)}`],
   ['Nuova ipotesi','B offre un premio maggiore di '+pt(-R1)+'. Il segno '+(R>0?'cambia.':'resta negativo.'),T`R_1=${t(a[3])}-${t(b[3])}=${t(R1,2)}`]],
   difesa:'Come presenteresti il compenso e il limite della classifica prima di proporre un’offerta?',
   modello:'Dichiaro l’incentivo sul titolo '+(seconda?'B':'A')+' e faccio verificare i risultati da chi non riceve quel compenso. '+(seconda?'B precede A nei due scenari, ma un diverso costo di vendita potrebbe assorbire il vantaggio.':'La graduatoria si inverte. Prima di scegliere discuterei l’intervallo di volatilità difendibile e la liquidità dei due prestiti.')};
 }
 function decisione(seconda){
  const [A,K,x,y,Tm]=seconda?[101.50,101,141.09,120.24,119]:[101.25,100,128.62,105.36,110];
  const J=Math.min(x,y)-Tm;
  return {tipo:'decisione',livello:3,titolo:seconda?'La revisione del lunedì':'Il verbale di collocamento',
   caso:'La banca che colloca il triennale di Velonda guadagna una commissione. Il mandato ammette alla verifica del credito solo un titolo con OAS almeno pari al minimo in entrambi gli scenari. Richiede di comunicare il compenso e le due stime. Cambia soltanto la volatilità dei tassi. Il modello si ricalibra sulla stessa curva. Usa come esatti gli OAS esposti.',
   dati:[['Prezzo e richiamo',e(A)+' oggi, K di '+e(K)],['OAS con volatilità al 15%',pt(x)],['OAS con volatilità al 25%',pt(y)],['Minimo interno',pt(Tm)],['Commissione',seconda?'0,40% del collocato':'0,30% del collocato']],
   domanda:'Calcola il margine del peggiore dei due premi rispetto alla soglia. Che cosa firmi?',
   numeri:[['Margine sulla soglia',J,BP,'Prendi il minore dei due OAS e togli il minimo interno. Il compenso commerciale non è uno spread del titolo.']],
   opzioni:[seconda?['Passa al controllo del credito. Espongo entrambe le stime e il compenso.','Il margine è positivo. L’ammissione al controllo non autorizza ancora l’acquisto.']:['Sospendo il passaggio. Espongo entrambe le stime e il compenso.','Una delle due stime è insufficiente. Nascondere il caso sfavorevole violerebbe il mandato.'],
    seconda?['Sospendo il passaggio perché il calo dimostra maggior rischio di credito.','Il calo dipende dalla diversa volatilità. Nessuna nuova informazione sul credito è stata fornita.']:['Passa al controllo del credito. Espongo la media e il compenso.','Una media favorevole può nascondere la violazione in un singolo scenario.'],
    ['Mostro solo la stima prudente e ometto la commissione.','Una misura prudente non elimina il conflitto e non sostituisce le due stime richieste.']],
   indizio:'Quale dato decide quando devono essere soddisfatte due condizioni insieme? Il verbale ha anche obblighi di trasparenza.',
   soluzione:[['Il vincolo più stretto','Il margine è '+pt(J)+'. '+(J>=0?'Il titolo può proseguire alla verifica.':'Il titolo si ferma prima della verifica.'),T`J=\min(${t(x)},${t(y)})-${Tm}=${t(J,2)}`],
   ['Che cosa ha mosso il risultato','Il prezzo del titolo è invariato. Con la seconda ipotesi il modello attribuisce più valore alla possibilità di rimborso dell’impresa e ricava un premio inferiore. Il rapporto deve dichiarare l’ipotesi e il compenso.','']],
   difesa:'Scrivi il parere distinguendo la decisione di oggi da un giudizio sul credito. Quale soglia invertirebbe la decisione?',
   modello:'Riporto i due risultati e dichiaro la commissione della banca. '+(seconda?'Ammetto la pratica alla verifica. Con un minimo di 121 pb la fermerei.':'Il requisito non è rispettato. Con un minimo di 105 pb la pratica potrebbe proseguire.')+' La variazione di un’ipotesi sul mercato dei tassi non dimostra un cambiamento della solvibilità di Velonda.'};
 }
 return {id:'spread',code:'Ob2',titolo:'Quale spread spiega il prezzo?',tema:'OAS e volatilità',
  chiavi:['studio27-II-028.7','studio27-II-028.8','studio27-II-027.4','studio-Ob2-8'],
  pre:'Un’obbligazione promette capitale e interessi. Per trovare il valore di oggi di una somma futura la dividi per il fattore di crescita. Il tasso a pronti (spot rate) vale da oggi alla data scelta. Il tasso breve di ciascun nodo vale per il solo anno successivo. Calibrare un albero significa far coincidere i prezzi di riferimento che ricava con quelli della curva osservata.',
  previsione:'Velonda può richiamare il debito. Due analisti osservano lo stesso prezzo di 102 € e la stessa curva. Uno immagina tassi futuri poco dispersi, l’altro molto distanti. Ricaveranno lo stesso premio?',
  intuizione:'Se i tassi scendono molto, Velonda può chiudere il debito che le costa troppo. Se salgono, può lasciarlo aperto. Più possibilità di risparmio per l’impresa possono ridurre il valore del titolo per chi lo compra. Per spiegare lo stesso prezzo il secondo analista potrebbe dover ridurre lo sconto.',
  obiettivo:'Ricava il premio che riconcilia prezzo e albero, verifica l’esercizio e distingui il rischio di modello da una notizia sul credito.',
  passi,schede:{calcolo:[1,3,4],errore:[1,2,5,6],inverso:[1,3,7],confronto:[12],decisione:[12]},
  esempio,leve:[['prezzo','Prezzo osservato',99,104,.25,EUR],['sigma','Volatilità dei tassi',0,40,5,'%']],
  esperimento:'Fissa il prezzo a 102 €. Passa dal 10% al 35% di volatilità. Quale dei due spread resta fermo? Poi prova 104 € con volatilità del 10% e osserva se la seconda data è ancora raggiungibile.',
  limite:'Il risultato dipende da curva, volatilità, convenzione di sconto e strategia di esercizio. Qui i pagamenti sono annuali, la scelta è ottimale e senza costi, e non modelliamo direttamente insolvenza e recupero. Una famiglia che estingue un mutuo potrebbe seguire regole diverse.',
  ponte:'Ora fai ramificare il prezzo di un’azione. Chi può esercitare il diritto e quando cambia la scelta?',simula,
  prove:[calcolo('L’ultima cedola di marzo',4,101,1,60),calcolo('Il conto di fine estate',5,100,5.5,125),scelta(true),scelta(false),errore(false),errore(true),inverso(false),inverso(true),confronto(false),confronto(true),decisione(false),decisione(true)]};
})());

