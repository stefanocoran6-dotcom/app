// Calendari di pagamento ipotetici. Tutti gli importi sono dal lato dell’obbligazionista.
moduli86.push((()=>{
 const T=tex84,t=t84,n=n84,e='€',pc='%',eur=x=>n(x,2)+' €',pct=x=>n(x*100,2)+'%';
 const passi=[
  ['Chi può interrompere il prestito?','Velonda si finanzia emettendo un’obbligazione. Banca Riva la compra. Con un titolo ordinario senza opzioni (straight bond) il calendario è fisso. Con una facoltà di richiamo (call) può decidere Velonda. Una clausola di restituzione (put) darebbe invece la scelta a Riva. Cerca il titolare del diritto, la finestra utile, il preavviso e l’importo dovuto.',''],
  ['Due date, una scelta','Il contratto qui dura due anni. Alla fine del primo, data 1, Velonda paga gli interessi e può chiudere per intero il debito. È la prima e unica data utile (call date). Se manca un avviso valido entro il termine concordato, il titolo prosegue fino alla data 2, la scadenza (maturity). Assumiamo pagamenti puntuali in euro, senza imposte o spese.',''],
  ['Quanto rende il prestito in euro?','La cedola (coupon) annuale C è il compenso per un anno sul capitale nominale N. Moltiplica N in euro per il tasso cedolare c espresso in decimali. Per esempio, per passare dal 6% a 0,06 dividi per cento. Cambiare il prezzo al quale Riva compra il titolo lascia invariata la cedola.',T`C=N\cdot c`],
  ['Leggi il prezzo di richiamo','Un prezzo di 102 per 100 di nominale significa capitale più due euro per ogni cento. Il premio di richiamo (call premium) è la maggiorazione contrattuale, p in decimali per ogni euro di N. Il totale K (call price) esclude la cedola e include già il capitale. A parità di nominale, aumentando il premio quanto cresce K?',T`K=N+N\cdot p=N(1+p)`],
  ['Il calendario col richiamo','Segna gli incassi del titolo alle date 1 e 2 come F₁ e F₂. Velonda paga prima la cedola maturata, poi rimborsa. Alla seconda data il credito è già estinto. L’eventuale interesse che Riva ottiene altrove è un’entrata separata.',T`F_1=C+K,\quad F_2=0`],
  ['Il calendario senza richiamo','Che cosa avrebbe ricevuto Riva se il prestito fosse arrivato alla scadenza naturale? La prima cedola da sola. Un anno dopo la seconda cedola e il capitale alla pari, cioè esattamente il nominale. Qui non matura alcun premio di richiamo.',T`F_1=C,\quad F_2=C+N`],
  ['Il premio basta a guadagnare?','Riva paga oggi P euro per il titolo, senza interessi già maturati. In caso di richiamo dopo un anno esatto, il rendimento annuo al richiamo (yield to call) confronta tutto l’incasso a un anno con la spesa iniziale. Sottrarre uno toglie il capitale investito. Moltiplica il tasso decimale per cento per leggerlo in percentuale.',T`y_R=\frac{C+K}{P}-1`],
  ['Porta tutto alla stessa data','Per il bilancio di fine anno 2 serve il montante (future value) W, cioè il denaro disponibile a quella data. Ogni euro incassato alla data 1 viene subito reinvestito per un anno al tasso effettivo r. Alla data 2 diventa un euro più r euro di interesse. L’incasso alla data 2 arriva già a destinazione.',T`W=F_1(1+r)+F_2`],
  ['Due futuri possibili','Inserisci i due calendari. Se il titolo viene richiamato, lavora per un anno tutto il primo incasso. Se prosegue, lavora soltanto la prima cedola. Le lettere R e S indicano rispettivamente richiamo e scadenza naturale. Supponi lo stesso r per entrambe le alternative.',T`W_R=(C+K)(1+r),\quad W_S=C(1+r)+C+N`],
  ['Quanto pesa la scelta di Velonda?','La differenza Δ si legge in euro alla data 2. La prima cedola, investita alle stesse condizioni, compare da entrambi i lati e si cancella. Resta il confronto tra il rimborso anticipato con gli interessi e il pagamento finale perduto. Il segno positivo favorisce il richiamo dal punto di vista di Riva.',T`\Delta=W_R-W_S=K(1+r)-(N+C)`],
  ['Trova il tasso che ribalta il giudizio','Nel punto di pareggio (break-even rate) i montanti coincidono. Poni la differenza uguale a zero. Dividi il pagamento perduto per K, positivo, e togli uno. Sopra questa soglia il richiamo produce più denaro alla data 2. Se il premio supera la cedola in euro, la soglia è addirittura negativa.',T`r^{*}=\frac{N+C}{K}-1=\frac{1+c}{1+p}-1`],
  ['Una prova di buon senso','Se il premio è nullo, K coincide con il nominale. Per sostituire la seconda cedola serve proprio il tasso cedolare per un anno. Un premio positivo riduce il rendimento da cercare. Con più cedole ancora da ricevere, considera anche il reinvestimento di quelle che perderesti.',''],
  ['Che cosa puoi promettere?','Se la banca deve pagare B euro alla data 2, prova entrambi i calendari al tasso concordato. La riserva M è quanto resta nel peggiore dei due, dopo il pagamento. Una riserva negativa misura il disavanzo con segno meno. Il vincolo è rispettato anche a zero. Controlla se r è davvero disponibile e dichiara ogni incentivo a mostrare soltanto il calendario più favorevole.',T`M=\min(W_R,W_S)-B`],
  ['Perché il richiamo può arrivare nel momento peggiore','Se il credito costa meno, Velonda può avere convenienza a sostituire il prestito, tenuto conto del premio e dei costi. Nello stesso momento Riva può incontrare rendimenti più bassi sul denaro restituito (reinvestment risk). Il tasso accessibile a Riva può differire dal costo di finanziamento di Velonda. La soglia di Riva misura l’effetto dell’esercizio sul suo patrimonio. Per prevedere la scelta di Velonda occorre analizzare anche le sue alternative.','']
 ];
 function calcola(N,c,p,r){
  const C=N*c,K=N*(1+p),A=C+K,S=C+N,R=A*(1+r),V=C*(1+r)+S,D=R-V,H=S/K-1;
  const fc=T`${N}\cdot ${t(c)}`,fk=T`${N}(1+${t(p)})`,fa=T`(${fc}+${fk})`,fs=T`(${fc}+${N})`,fr=T`${fa}(1+${t(r)})`,fv=T`${fc}(1+${t(r)})+${fs}`;
  const flussi=[
   ['Interesse di un anno','Calcola la cedola sul nominale. Riva incassa '+eur(C)+' ogni anno in cui il titolo è ancora in essere alla data della cedola.',T`C=${fc}=${t(C)}`],
   ['Somma da restituire','Ai '+eur(N)+' di capitale aggiungi '+eur(K-N)+' di premio solo in caso di richiamo.',T`K=${fk}=${t(K)}`],
   ['Con richiamo','La prima data chiude il contratto. Riva incassa '+eur(A)+' quel giorno. Il titolo non paga più nulla.',T`F_1=${fc}+${fk}=${t(A)},\quad F_2=0`],
   ['Senza richiamo','Il capitale resta in prestito per un altro anno. La seconda cedola si aggiunge al rimborso alla pari.',T`F_1=${fc}=${t(C)},\quad F_2=${fc}+${N}=${t(S)}`]
  ];
  const orizzonte=[
   ['Richiamo e reinvestimento','Il nuovo impiego frutta '+eur(A*r)+' su tutto il rimborso e sulla cedola. Alla fine hai '+eur(R)+'.',T`W_R=${fr}=${t(R)}`],
   ['Scadenza naturale','Soltanto la prima cedola frutta altri '+eur(C*r)+'. L’incasso alla seconda data resta in euro di quella data.',T`W_S=${fv}=${t(V)}`],
   ['Effetto del richiamo','Togli il montante a scadenza naturale da quello col richiamo. '+(Math.abs(D)<1e-8?'I due percorsi coincidono in valore finale.':'Alla data 2 il richiamo lascia '+eur(Math.abs(D))+(D>0?' in più.':' in meno.')),T`\Delta=${fk}(1+${t(r)})-${fs}=${t(D)}`]
  ];
  const soglia=['Soglia di Riva','Per arrivare ai '+eur(S)+' del secondo pagamento con i '+eur(K)+' ricevuti prima serve un tasso annuo pari a '+pct(H)+' circa. Confronta i tassi prima di arrotondarli.',T`100r^{*}=100\left(\frac{${N}+${fc}}{${fk}}-1\right)\approx ${t(100*H,2)}`];
  const rendimento=P=>['Un anno effettivo','Il risultato in euro è '+eur(A-P)+'. Rapportalo al prezzo pagato da Riva e converti in percentuale.',T`100y_R=100\left(\frac{${fc}+${fk}}{${P}}-1\right)\approx ${t(100*(A/P-1),2)}`];
  const margine=B=>['Il pagamento previsto','Confronta il minore dei due montanti con '+eur(B)+'. Il margine di sicurezza vale '+eur(Math.min(R,V)-B)+'.',T`M=\min(${fr},${fv})-${B}=${t(Math.min(R,V)-B)}`];
  return {C,K,A,S,R,V,D,H,flussi,orizzonte,soglia,rendimento,margine};
 }
 const dati=(N,c,p,r)=>[['Nominale',eur(N)],['Tasso cedolare annuo',pct(c)],['Richiamo',n(100*(1+p))+' per 100 di nominale, oltre alla cedola'],...(r===undefined?[]:[['Reinvestimento annuo',pct(r)]])];
 const simula=({c,p,r})=>{
  const z=calcola(1000,c/100,p/100,r/100),eq=Math.abs(z.D)<1e-8;
  return {dati:[...dati(1000,c/100,p/100,r/100),['Prezzo pagato oggi','1090 €'],['Impegno alla data 2','1100 €']],
   indicatori:[['Con richiamo',z.R,e],['Senza richiamo',z.V,e],['Differenza',z.D,e]],
   lettura:(eq?'I due montanti coincidono.':('Il tasso di reinvestimento ('+n(r)+'%) è '+(z.D<0?'sotto':'sopra')+' la soglia del '+pct(z.H)+'. Il richiamo lascia '+eur(Math.abs(z.D))+(z.D<0?' in meno.':' in più.')))+' '+(Math.min(z.R,z.V)>=1100-1e-8?'In entrambi i casi Riva può pagare 1100 €.':'Almeno un calendario lascia scoperta parte dei 1100 €.')+' '+(p===0?'Senza premio la soglia coincide con il tasso cedolare.':'Il premio porta la soglia sotto il tasso cedolare.'),
   passaggi:[...z.flussi,z.rendimento(1090),...z.orizzonte,z.soglia,z.margine(1100)]};
 };
 const regole=' Durata di due anni, cedole annuali. Il richiamo integrale è possibile soltanto subito dopo la prima cedola. A scadenza il rimborso è alla pari. Pagamenti puntuali, nessun costo o imposta.';
 const calcolo=(titolo,N,c,p,P)=>{
  const z=calcola(N,c,p,0);
  return {tipo:'calcolo',livello:1,titolo,caso:'Banca Riva compra il prestito di Velonda alla data iniziale. Un anno dopo, con il preavviso richiesto, Velonda lo richiama.'+regole,
   dati:[...dati(N,c,p),['Prezzo pagato',eur(P)]],
   domanda:'Quanto incassa Riva in totale alla prima data? Che rendimento annuo realizza al richiamo, in percentuale?',
   numeri:[['Incasso alla prima data',z.A,e,'Trasforma la quotazione per cento in euro sul nominale e aggiungi la cedola maturata.'],['Rendimento al richiamo',100*(z.A/P-1),pc,'Rapporta il guadagno o la perdita al prezzo di acquisto. Moltiplica per cento e conserva il segno.']],
   opzioni:[],indizio:'Distingui la base su cui calcoli gli interessi dalla somma spesa per acquistare il titolo.',
   soluzione:[...z.flussi.slice(0,3),z.rendimento(P)],difesa:'Che cosa determina il segno del rendimento, anche se il rimborso supera il nominale?',
   modello:'Confronto '+eur(z.A)+' con i '+eur(P)+' pagati. '+(z.A>P?'Ho guadagnato. Pagando più di ':'Ho perso denaro. Pagando meno di ')+eur(z.A)+' il giudizio cambierebbe. Il conto vale per un solo anno esatto.'};
 };
 const scelta=call=>({tipo:'scelta',livello:1,titolo:call?'La lettera di Velonda':'La finestra di uscita',
  caso:'Riva presta a Velonda per due anni. Il contratto ammette una sola opzione, valida subito dopo la prima cedola. Occhio a chi può esercitarla.',
  dati:[['Clausola',call?'Velonda può richiamare l’intera emissione a 101 per 100.':'Riva può restituire i titoli a Velonda a 99 per 100.'],['Avviso',call?'Velonda ha inviato un avviso di esercizio valido.':'Riva ha lasciato scadere il termine senza inviare avvisi.'],['Scadenza naturale','Rimborso alla pari con la seconda cedola']],
  domanda:'Che cosa può registrare Riva nel calendario degli incassi, supponendo pagamenti puntuali?',
  numeri:[],opzioni:call?[
   ['Prima cedola e rimborso a 101. Poi il credito si estingue.','La call spetta a Velonda e l’avviso è valido. Il rimborso conclude il prestito dopo la cedola.'],
   ['Prima cedola e rimborso a 101 solo se Riva accetta.','La facoltà appartiene a Velonda. Riva non dispone di un secondo voto.'],
   ['Rimborso a 101 alla prima data, senza alcuna cedola.','L’ordine dei pagamenti protegge la prima cedola già maturata.']
  ]:[
   ['Una cedola per anno. Alla seconda si aggiunge il capitale alla pari.','Il diritto spettava a Riva e il termine è passato. Restano le due cedole annuali e il rimborso finale.'],
   ['Una cedola e rimborso a 99 se Velonda lo decide.','Una put permette al possessore di uscire. Velonda non ha ottenuto una call.'],
   ['Una cedola e rimborso automatico a 99 alla prima data.','La prima data è una possibilità. Per usarla occorreva l’avviso della banca.']
  ],indizio:'Segui il soggetto del verbo «può» e verifica se ha inviato l’avviso.',
  soluzione:[[call?'Facoltà dell’emittente':'Facoltà del possessore',call?'Velonda si è avvalsa della call. La banca riceve gli interessi di un anno e il rimborso pattuito. Alla seconda data non rimangono crediti.':'La put è scaduta senza esercizio. Riva incassa la prima cedola, poi la seconda insieme al capitale alla pari.','']],
  difesa:'Come cambierebbe la cronologia se l’avviso fosse '+(call?'mancato?':'arrivato in tempo?'),
  modello:call?'Senza avviso il contratto proseguirebbe per il secondo anno. Un rimborso obbligatorio per contratto avrebbe effetti diversi.':'Con un avviso valido di Riva il debito si chiuderebbe dopo la prima cedola a 99 per 100. Il diritto spetta solo alla banca.'});

 const errore=(troppo,N,c,p,r)=>{
  const z=calcola(N,c,p,r),falso=troppo?z.R+z.C:z.K*(1+r);
  return {tipo:'errore',livello:2,titolo:troppo?'Il totale del tesoriere':'La distinta del secondo anno',
   caso:'Velonda ha richiamato il titolo. La banca reinveste subito tutti gli incassi fino alla seconda data. Controlla il prospetto di un collega.'+regole,
   dati:[...dati(N,c,p,r),['Prospetto da verificare',troppo?'Alla prima data investo cedola e rimborso. Alla seconda sommo al nuovo saldo una cedola di Velonda.':'Alla prima data investo il solo prezzo di richiamo. Alla seconda registro il saldo di quel conto come unica disponibilità.'],['Montante indicato',eur(falso)]],
   domanda:'Qual è il saldo corretto al termine del secondo anno? Dove si trova l’errore?',
   numeri:[['Saldo corretto',z.R,e,'Distingui i pagamenti di Velonda dagli interessi sul conto. Verifica quanti euro entrano nel conto alla prima data.']],
   opzioni:troppo?[
    ['Aggiunge una cedola che non spetta più.','Il rimborso interrompe gli interessi di Velonda. Resta il nuovo conto.'],
    ['Reinveste per un solo anno invece che per due.','Alla prima data è già trascorso un anno. Ne resta uno.'],
    ['Somma al rimborso la cedola della prima data.','La cedola è dovuta prima dell’esercizio e fa parte del reinvestimento.']
   ]:[
    ['Dimentica la prima cedola e i suoi interessi.','Il prezzo di richiamo esclude la cedola. L’intero incasso deve lavorare per un anno.'],
    ['Dimentica di sommare il nominale al rimborso.','K comprende già il nominale insieme al premio.'],
    ['Dimentica la cedola dovuta alla seconda data.','Il richiamo integrale ha estinto il titolo alla prima data.']
   ],indizio:'Disegna due colonne, una per Velonda e una per il nuovo conto. Segna il passaggio del denaro alla fine del primo anno.',
   soluzione:[...z.flussi.slice(0,3),z.orizzonte[0],['Riconcilia lo scarto',troppo?'Il totale presentato supera il saldo di una cedola intera.':'Il totale presentato è inferiore al saldo per la cedola e per gli interessi che avrebbe prodotto.',T`${t(falso)}-${t(z.R)}=${t(falso-z.R)}`]],
   difesa:'Come verificheresti la correzione senza fare affidamento sul totale presentato?',
   modello:'Incrocerei l’avviso di richiamo con l’accredito complessivo di '+eur(z.A)+' e l’estratto del reinvestimento. '+(troppo?'Senza richiamo una seconda cedola sarebbe dovuta, ma il capitale non sarebbe rientrato al primo anno.':'Se la cedola fosse stata spesa, il saldo del solo conto sarebbe corretto. Il mandato impone di investire tutto.')};
 };
 const inverso=(titolo,N,c,p,r)=>{
  const z=calcola(N,c,p,r);
  return {tipo:'inverso',livello:2,titolo,caso:'Prima della decisione di Velonda, Riva cerca il tasso annuo di reinvestimento che renderebbe identico il patrimonio finale con o senza richiamo. La tesoreria propone anche un tasso da confrontare con questa soglia.'+regole,
   dati:[...dati(N,c,p),['Tasso proposto per tutti gli incassi della prima data',pct(r)]],
   domanda:'Qual è il tasso di pareggio in percentuale, anche se negativo? A quanto ammonta la differenza finale al tasso proposto, con richiamo meno senza richiamo?',
   numeri:[['Tasso annuo di pareggio',100*z.H,pc,'Togli la prima cedola che lavora in entrambi i percorsi. Trova il tasso che trasforma K nel pagamento finale perduto.'],['Differenza al tasso proposto',z.D,e,'Usa il tasso proposto, che può differire dalla soglia appena calcolata. Conserva il segno.']],
   opzioni:[],indizio:'Ragiona come se la prima cedola fosse stata accantonata su un conto separato, identico nei due casi.',
   soluzione:[...z.flussi,z.soglia,...z.orizzonte],difesa:'Che cosa puoi dedurre sul titolare del diritto dalla convenienza di Riva?',
   modello:'Con un tasso pari a '+pct(r)+' il richiamo per Riva è '+(z.D>0?'favorevole':'sfavorevole')+'. Il giudizio si inverte se il tasso passa dall’altra parte della soglia, pari a circa '+pct(z.H)+'. Decide Velonda, che considera i propri costi e il proprio accesso al credito.'};
 };
 const confronto=(titolo,N,c,p,r,r2)=>{
  const z=calcola(N,c,p,r),b=calcola(N,c,p,r2),vant=z.D>0;
  return {tipo:'confronto',livello:3,titolo,caso:'Riva detiene già il titolo di Velonda. Il direttore commerciale, che riceve un premio per i rinnovi, vuole presentare solo il calendario con il saldo maggiore. Esamina entrambi i calendari sullo stesso titolo. Il contratto di reinvestimento si applica a tutto l’incasso del primo anno, qualunque sia il calendario.'+regole,
   dati:[...dati(N,c,p,r),['Prezzo storico del titolo',eur(N*1.03)],['Seconda ipotesi di reinvestimento',pct(r2)]],
   domanda:'Con il primo tasso calcola i due saldi alla fine dell’anno 2. Quale calendario lascia più denaro al primo tasso e quale lo fa alla seconda ipotesi?',
   numeri:[['Saldo con richiamo',z.R,e,'Capitalizza anche il premio e la prima cedola per un anno. Il prezzo storico è già stato pagato.'],['Saldo senza richiamo',z.V,e,'Aggiungi alla prima cedola reinvestita il pagamento alla scadenza naturale.']],
   opzioni:[
    [vant?'Prima il richiamo, poi la scadenza naturale.':'Prima la scadenza naturale, poi il richiamo.','I due tassi cadono su lati opposti della soglia. Confronta il rendimento esterno con il tasso di pareggio.'],
    [vant?'Prima la scadenza naturale, poi il richiamo.':'Prima il richiamo, poi la scadenza naturale.','Un tasso più alto avvantaggia il calendario che mette prima a disposizione più denaro.'],
    [vant?'Resta avanti il richiamo in entrambi i casi.':'Resta avanti la scadenza in entrambi i casi.','La prima graduatoria è corretta. La seconda ipotesi supera la soglia nella direzione opposta.']
   ],indizio:'Separa il prezzo già pagato dalle somme disponibili da oggi in avanti. Uno dei due calendari reagisce di più al cambio di tasso.',
   soluzione:[...z.flussi,...z.orizzonte,z.soglia,['Seconda ipotesi · '+pct(r2),'Applica il nuovo tasso a entrambi i calendari. La scelta di Velonda rimane incerta.',''],...b.orizzonte],
   difesa:'Spiega al direttore perché hai incluso o escluso il prezzo storico e come tratteresti il suo incentivo.',
   modello:'Lo stesso prezzo iniziale è comune ai due percorsi. Servirebbe per calcolare il rendimento dell’acquisto. Con il primo tasso ('+pct(r)+') il richiamo modifica il saldo di '+eur(z.D)+', con il secondo ('+pct(r2)+') di '+eur(b.D)+'. Presenterei entrambe le ipotesi, dichiarando l’incentivo del direttore e ricordando che il tasso effettivamente ottenibile può cambiare.'};
 };
 const decisione=(titolo,N,c,p,r,B,r2)=>{
  const z=calcola(N,c,p,r),b=calcola(N,c,p,r2),M=Math.min(z.R,z.V)-B,ok=M>=0;
  return {tipo:'decisione',livello:3,titolo,caso:'Con il solo titolo di Velonda la banca vuole finanziare un pagamento alla data 2. Il mandato richiede copertura con entrambi i calendari al tasso base fissato oggi per tutti gli incassi della prima data. Una seconda offerta sostituirebbe quel tasso. Chi propone il contratto riceve una commissione se la banca firma e chiede di omettere il calendario meno favorevole.'+regole,
   dati:[...dati(N,c,p),['Pagamento alla data 2',eur(B)],['Tasso base annuo',pct(r)],['Tasso alternativo annuo',pct(r2)],['Prezzo di acquisto già pagato',eur(N*1.01)]],
   domanda:'Al tasso base, quanti euro restano dopo il pagamento nel peggiore dei due calendari? Quale parere rispetta il mandato? Nella motivazione considera anche la seconda offerta.',
   numeri:[['Riserva minima con segno',M,e,'Usa il minore dei due saldi al tasso base, poi sottrai l’impegno. Se mancano fondi inserisci un numero negativo.']],
   opzioni:[
    [ok?'Vincolo rispettato. Espongo entrambi i saldi.':'Vincolo violato. Segnalo i fondi mancanti.','La regola richiede che il saldo minore basti. Il giudizio deve poter essere ricostruito con i due calendari.'],
    [ok?'Vincolo violato. Escludo tutti gli interessi.':'Vincolo rispettato. Considero solo la scadenza.','Il mandato include gli interessi contrattuali e impone di esaminare entrambi i calendari.'],
    ['Decido sul saldo medio dei due calendari.','Una media nasconde eventuali ammanchi e attribuisce lo stesso peso ai due esiti senza una base.']
   ],indizio:'Il pagamento ha una data precisa. In quale dei due calendari il denaro disponibile quel giorno è minore?',
   soluzione:[...z.flussi,...z.orizzonte,z.margine(B),['Seconda offerta · '+pct(r2),'Rifai entrambe le proiezioni prima di sostituire l’accordo.',''],...b.orizzonte.slice(0,2),b.margine(B)],
   difesa:'Qual è il calendario più debole? Come cambia il tuo parere con l’altra offerta? Come rispondi alla pressione commerciale?',
   modello:'Con il tasso base ('+pct(r)+') il richiamo lascia '+eur(z.R)+' contro '+eur(z.V)+' a scadenza. '+(ok?'Il primo contratto copre il pagamento.':'Chiederei una riserva aggiuntiva di '+eur(-M)+'.')+' Con la seconda offerta ('+pct(r2)+') la riserva diventa '+eur(Math.min(b.R,b.V)-B)+' e il giudizio si inverte. Rendo nota la commissione e chiedo una seconda verifica sui due calendari. La conclusione presuppone che le controparti paghino.'};
 };
 return {id:'richiamo',code:'Ob1',titolo:'Quando Velonda restituisce i soldi',tema:'Il diritto di richiamo',
  chiavi:['studio-Ob1-1','studio-Ob1-3','mercati-Ob1-3','studio-Ob1-7'],
  obiettivo:'Ricostruisci i pagamenti di un titolo richiamabile, confronta i montanti alla stessa data e trova il tasso che annulla il vantaggio del richiamo.',
  pre:'L’emittente è chi prende a prestito. L’obbligazionista presta denaro acquistando il titolo e incassa gli interessi previsti. Leggi i flussi dalla sua parte. Il prezzo che paga oggi può differire dal capitale promesso al rimborso.',
  previsione:'Riva detiene un titolo biennale di Velonda da 1000 € al 6% annuo. Dopo la prima cedola Velonda può rimborsare 1020 €. Se Riva può reinvestire soltanto all’1%, quei 20 € in più bastano a compensare la cedola che perde?',
  intuizione:'La prima cedola arriva in entrambi i casi. Concentrati sul resto. Riva ha un anno per far crescere i 1020 € fino ai 1060 € che avrebbe incassato alla fine. All’1% recupera appena 10,20 € di interessi. Le mancano ancora 29,80 €. Con un reinvestimento abbastanza redditizio il risultato cambia segno.',
  passi,schede:{calcolo:[2,3,4,6],errore:[2,3,4,7],inverso:[2,3,9,10],confronto:[2,3,8,9,10],decisione:[2,3,8,12]},
  limite:'Il confronto misura gli incassi su due anni a parità di titolo già detenuto. Le due ipotesi non sono quotazioni di mercato. Se confronti acquisti diversi devi includere i prezzi iniziali, il rischio di credito e le condizioni del reinvestimento. Con più date utili occorre rivalutare anche le scelte future.',
  ponte:'Passa alle famiglie che rimborsano il mutuo in anticipo. Questa volta può tornare alla banca soltanto una parte del capitale.',
  esempio:{c:6,p:2,r:1},leve:[['c','Tasso cedolare',2,8,1,pc],['p','Premio sul nominale',0,5,1,pc],['r','Reinvestimento annuo',0,8,1,pc]],
  esperimento:'Porta il reinvestimento dall’1% al 4% e osserva se i 1100 € da pagare sono coperti. Poi azzera il premio e porta il reinvestimento al 6%. Perché i saldi coincidono?',
  simula,prove:[
   calcolo('Il primo accredito',2000,.04,.01,2070),calcolo('Il prestito della nuova linea',1500,.05,.02,1650),scelta(true),scelta(false),
   errore(true,3000,.05,.01,.02),errore(false,4000,.045,.02,.03),inverso('L’offerta della tesoreria',5000,.07,.02,.035),inverso('La seconda emissione',2500,.03,.04,.01),
   confronto('La relazione per il consiglio',10000,.05,.01,.02,.05),confronto('Il preventivo di rinnovo',8000,.04,.02,.03,.01),
   decisione('Il debito verso il fornitore',20000,.05,.01,.01,21800,.03),decisione('La scadenza del leasing',15000,.06,.02,.03,16600,.01)
  ]};
})());
