moduli86.push((()=>{
 const T=tex84,n=n84,t=t84,EUR='€',pc=x=>n(100*x)+'%',eu=x=>n(x,2)+' €';
 const esempio={k:5,sposta:0},N=10000;
 const albero=({k,sposta},tipo='caplet')=>{
  const segno=tipo==='caplet'?1:-1;
  const livelli=[[4],[6,3],[8,5,2]].map(riga=>riga.map(x=>({r:(100*x+sposta)/N,m:0,f:0})));
  for(const z of livelli[2]){
   z.f=Math.max(0,segno*(Math.round(z.r*N)-100*k));
   z.m=z.f/(1+z.r);
  }
  for(let i=1;i>=0;i--)livelli[i].forEach((z,j)=>{
   z.m=(livelli[i+1][j].m+livelli[i+1][j+1].m)/(2*(1+z.r));
  });
  return {p:livelli[0][0].m,livelli};
 };
 const passi=[
  ['Disegna quattro date','Velonda deve pagare interessi a Banca Riva. Oggi, data zero, può comprare protezione. A un anno può ancora cambiare la previsione. A due anni la rilevazione del tasso (fixing) determina quanti interessi dovrà versare. A tre anni paga e incassa l’eventuale compenso. Al secondo anno conosci già la somma, ma il denaro sarà disponibile solo un anno dopo.',''],
  ['Quale tasso conta?','Il tasso breve r in ogni nodo vale per il periodo successivo. Sulla destra dell’albero R è il tasso fissato al secondo anno. Un punto base (basis point, pb) vale un centesimo di punto percentuale. Se sposti tutti i tassi brevi di x pb, aggiungi lo stesso incremento decimale a ciascun tasso iniziale. È un nuovo scenario ipotetico.',T`r'=r+\frac{x}{10000}`],
  ['Il tetto di chi paga','Un caplet è un tetto per un solo periodo. Velonda lo acquista per contenere il costo dell’indice variabile sopra la soglia K (strike). N è il capitale di riferimento in euro, o nozionale (notional). La frazione di anno δ vale uno in questo albero. Gli interessi sull’indice sono N per δ per R. Sottrai gli interessi alla soglia e poni a zero una differenza negativa. Il pagamento F è in euro al terzo anno. R e K sono decimali annui.',T`F_C=N\delta\max(R-K,0)`],
  ['Il pavimento di chi incassa','Un floorlet garantisce per un periodo un minimo a chi incassa il tasso variabile. Se il tasso scende, il pagamento compensa la parte mancante. Si inverte la sottrazione. Quando R coincide con K entrambi i diritti pagano zero. Per coprire più rate si possono combinare più diritti con fissaggi diversi in un cap o in un floor.',T`F_F=N\delta\max(K-R,0)`],
  ['Il denaro fra un anno','Un deposito di V euro al secondo anno diventa V per uno più R dopo un anno. Per replicare F dividi il flusso per lo stesso fattore. V₂ è il valore in euro alla rilevazione. Nell’esempio il medesimo tasso serve a fissare gli interessi e a scontare, con frazione di anno pari a uno. Nei contratti reali le due curve possono essere diverse.',T`V_2=\frac{F}{1+R\delta}`],
  ['Due rami che si incontrano','Chiamiamo A il ramo alto e B quello basso. Salire e poi scendere porta al nodo centrale AB. Anche scendere e poi salire porta allo stesso nodo BA. Entrambi vedono lo stesso R e lo stesso V₂. Prima hanno attraversato tassi diversi, perciò ciascun percorso avrà il suo fattore di sconto.',''],
  ['Un passo a ritroso','La probabilità neutrale al rischio q (risk-neutral probability) è il peso di valutazione del ramo alto. Qui vale metà a ogni bivio. Si usa il modello per valutare pagamenti incerti in modo coerente con i prezzi dei titoli di riferimento. Le frequenze osservate servono ad altre domande, per esempio a pianificare la liquidità. Nel nodo al tempo i prendi i valori dei due figli A e B alla data successiva. Ponderali e sconta la media al tasso annuo del nodo di partenza.',T`V_i=\frac{qV_{i+1,A}+(1-q)V_{i+1,B}}{1+r_i}`],
  ['Il prezzo di oggi','V₂ alto, centrale e basso sono valori già scontati di un anno. Calcola i due valori a un anno, poi riportali al tempo zero. La media a un anno coinvolge anche il nodo centrale se vale zero. La sua probabilità resta positiva. P è il premio teorico in euro pagabile oggi. Applica la funzione massimo prima di fare le medie, altrimenti rami sotto soglia cancellerebbero compensi dovuti altrove.',T`P=\frac{\frac{V_{2,AA}+V_{2,AB}}{2(1+r_{1,A})}+\frac{V_{2,AB}+V_{2,BB}}{2(1+r_{1,B})}}{2(1+r_0)}`],
  ['Controlla il foglio percorso per percorso','La probabilità di ciascuna sequenza di due passi è un quarto. Per il solo centro riparti da V₂ centrale e somma i contributi C delle due strade. Se il foglio ha saltato una strada, aggiungi il suo contributo. Se l’ha registrata due volte, sottrailo una volta. Mantieni i fattori di sconto corretti per ciascuna strada.',T`C_{AB}=\frac{V_{2,AB}}{4(1+r_0)(1+r_{1,A})},\qquad C_{BA}=\frac{V_{2,AB}}{4(1+r_0)(1+r_{1,B})}`],
  ['Recupera la soglia','Da un valore V₂ strettamente positivo ricavi prima F moltiplicando per il fattore di crescita. Dividi per nozionale e durata. Il risultato è lo scarto fra indice e soglia. Per un caplet sottrai lo scarto da R, per un floorlet aggiungilo. Se V₂ è zero conosci solo una disuguaglianza. Moltiplica la soglia decimale per cento per scriverla in percentuale.',T`K_C=R-\frac{V_2(1+R\delta)}{N\delta},\qquad K_F=R+\frac{V_2(1+R\delta)}{N\delta}`],
  ['Il costo della protezione aggiuntiva','Due caplet coprono la stessa rata. A ha soglia più bassa, quindi paga almeno quanto B in ogni stato. Il suo valore teorico è almeno pari a quello di B. Se il maggior premio richiesto oggi è Q, confrontalo con il beneficio aggiuntivo P di A meno P di B. Il margine G misura gli euro di vantaggio secondo il modello. Valuta il vincolo di cassa a parte.',T`G=P_A-P_B-Q`],
  ['Come finanziare il tetto','Per ridurre il premio iniziale il debitore può comprare un caplet a soglia alta H e vendere un floorlet a soglia bassa L. La combinazione è un collar su un periodo. A prezzi teorici il premio netto J è positivo se il debitore versa denaro oggi. Un valore negativo indica un incasso iniziale, con un impegno futuro se il tasso scende.',T`J=P_C(H)-P_F(L),\qquad L<H`],
  ['La rata nascosta nel pavimento','Il debitore paga gli interessi sull’indice, riceve F del tetto e versa F del pavimento. Rimane il costo I in euro per l’indice, premio escluso. Il massimo pagamento del solo pavimento nell’albero si ha al tasso più basso. Una rata composta anche da un margine bancario o da rimborsi di capitale richiede di aggiungere tali voci. Verifica che il debitore possa sopportare l’obbligo e comunica ogni incentivo del venditore.',T`I=N\delta R-N\delta\max(R-H,0)+N\delta\max(L-R,0)`],
  ['Un esempio a ritroso','Un floorlet su 12000 € per un anno vale 300 € al fissaggio. Con indice al 4% l’incasso successivo è 312 €. Dividi per il nozionale e aggiungi lo scarto all’indice. La soglia è 6,6%, maggiore del tasso osservato come deve essere quando il diritto paga.',T`K_F=0{,}04+\frac{300(1+0{,}04\cdot1)}{12000\cdot1}=0{,}066=6{,}6\%`],
  ['Un esempio di controllo','Il valore al nodo centrale è 210 €, il tasso iniziale è 3% e quello nel ramo basso a un anno è 2%. Se dimentichi la strada dal basso verso il centro, il prezzo risulta inferiore di 49,97 € circa. Stai perdendo soltanto una delle due strade.',T`C_{BA}=\frac{210}{4(1+0{,}03)(1+0{,}02)}\approx ${t(210/(4*1.03*1.02),2)}`],
  ['Un preventivo','Due protezioni valgono 145 € e 110 € oggi. Il fornitore chiede 31 € in più per la prima. Il modello stima 4 € di beneficio aggiuntivo al netto del maggior premio. Se quest’ultimo superasse 35 €, la conclusione cambierebbe.',T`G=145-110-31=4`],
  ['Il prezzo del risparmio iniziale','Su un anno e 15000 €, il tetto al 6% costa 80 € e la vendita del pavimento al 3% fa incassare 65 €. Con indice al 2%, si versano 150 € per il pavimento oltre ai 300 € di interessi. I 15 € iniziali appartengono a un’altra data.',T`J=80-65=15,\quad I=15000\cdot1\left[0{,}02-\max(0{,}02-0{,}06,0)+\max(0{,}03-0{,}02,0)\right]=450`]
 ];
 const titolo=['alto','centrale','basso'];
 const tabella=livelli=>[['Nozionale e durata','10000 € per un anno'],['Tasso di oggi',pc(livelli[0][0].r)],['A un anno · A e B',livelli[1].map(z=>pc(z.r)).join(' e ')],['A due anni · AA, AB e BB',livelli[2].map(z=>pc(z.r)).join(' · ')],['Peso per ramo','50%']];
 const valuta=(d,tipo='caplet')=>{
  const {p,livelli}=albero(d,tipo),cap=tipo==='caplet',k=d.k/100;
  const [a,b]=livelli[1],r0=livelli[0][0].r;
  const paga=z=>T`10000\cdot1\cdot\max(${cap?t(z.r)+'-'+t(k):t(k)+'-'+t(z.r)},0)`;
  const scheda=livelli[2].map((z,i)=>['Nodo '+titolo[i]+' · '+pc(z.r),tipo+' con soglia '+pc(k)+'. '+(z.f?'Il flusso di '+eu(z.f)+' a tre anni vale '+eu(z.m)+' alla rilevazione.':'Nessun flusso in questo nodo. Il suo valore resta nella media con peso invariato.'),T`F=${paga(z)}=${t(z.f)},\qquad V_2=\frac{${paga(z)}}{1+${t(z.r)}\cdot1}\approx ${t(z.m,6)}`]);
  const media=i=>T`\frac{${t(livelli[2][i].m,9)}+${t(livelli[2][i+1].m,9)}}{2(1+${t(livelli[1][i].r)})}`;
  const genitori=[a,b].map((z,i)=>['A un anno · '+(i?'ramo basso':'ramo alto'),'Usa il nodo '+(i?'centrale e quello basso.':'alto e quello centrale.')+' Il valore è '+eu(z.m)+' alla fine del primo anno.',T`V_{1,${i?'B':'A'}}\approx ${media(i)}\approx ${t(z.m,6)}`]);
  const prezzo=['Oggi · '+tipo+' al '+pc(k),'Il premio teorico è '+eu(p)+'. Usa valori non arrotondati nei calcoli. Per la lettura mostriamo fino a nove decimali nei passaggi.',T`P\approx\frac{${media(0)}+${media(1)}}{2(1+${t(r0)})}\approx ${t(p,2)}`];
  return {p,livelli,diagramma:{...d,tipo},passaggi:[...scheda,...genitori,prezzo],dati:[...tabella(livelli),['Soglia del '+tipo,pc(k)]]};
 };
 const simula=(d,tipo='caplet')=>{
  const cap=tipo==='caplet',v=valuta(d,tipo),alt=cap?'floorlet':'caplet',w=albero(d,alt);
  const nodi=v.livelli[2],attivi=nodi.filter(z=>z.f>0).length;
  return {dati:v.dati,passaggi:[['Tassi spostati','Lo stesso spostamento in punti base si applica al tasso di oggi e ai tassi di tutti i nodi.',T`r'_0=0{,}04+\frac{${par84(d.sposta)}}{10000}=${t(v.livelli[0][0].r)}`],...v.passaggi],indicatori:[['Valore del '+tipo,v.p,EUR],['Valore del '+alt,w.p,EUR],['Flusso al centro a tre anni',nodi[1].f,EUR]],
   lettura:attivi===0?'Il '+tipo+' non paga in alcun ramo e vale zero in questo albero. Un tasso esterno alla griglia potrebbe cambiare l’esito.':'Il '+tipo+' paga in '+attivi+' nod'+(attivi===1?'o':'i')+' su tre. '+(nodi[1].f>0?'Al centro il pagamento passa per due strade.':'Al centro non c’è un pagamento, anche se il nodo è raggiungibile da due direzioni.')+' Oggi il diritto vale al massimo il flusso più grande di '+eu(Math.max(...nodi.map(z=>z.f)))+' perché i tassi dell’esempio sono tutti non negativi.'};
 };

 const standard=' Fissaggio a due anni, pagamento a tre anni. Tassi annui effettivi. Indice e tasso di sconto coincidono in ogni nodo.';
 const numP=(v,nome='Premio oggi')=>[nome,v.p,EUR,'Sconta il pagamento fino al fissaggio. Poi risali entrambi i bivi al tasso del nodo di partenza.'];
 const calcolo=x=>{
  const tipo=x?'caplet':'floorlet',v=valuta(x?{k:5.5,sposta:125}:{k:4,sposta:-125},tipo),m=v.livelli[2][1];
  return {tipo:'calcolo',diagramma:v.diagramma,livello:1,titolo:x?'Il macchinario di Velonda':'La liquidità di Riva',caso:'Stai valutando il '+tipo+' acquistato da '+(x?'Velonda per il suo debito.':'Banca Riva per un impiego a tasso variabile.')+standard,dati:v.dati,
   domanda:'Nel nodo centrale quanto sarà versato a tre anni e quanto vale quel pagamento a due anni? Quanto vale oggi l’intera opzione?',
   indizio:'Distingui il valore nel ramo centrale dal prezzo del diritto prima di conoscere il percorso.',
   numeri:[['Incasso a tre anni',m.f,EUR,'Applica al nozionale solo la differenza favorevole rispetto alla soglia.'],['Valore a due anni',m.m,EUR,'Il compenso arriva un anno dopo. Scontalo al tasso del nodo centrale.'],numP(v)],opzioni:[],soluzione:v.passaggi,
   difesa:'Il ramo centrale riceve un pagamento. Che cosa lo azzererebbe?',
   modello:x?'Un tetto almeno pari al 6,25% annullerebbe il compenso nel mezzo. Il ramo alto potrebbe ancora pagare.':'Un pavimento al 3,75% o più basso eliminerebbe il compenso nel mezzo. Il nodo basso potrebbe restare attivo.'};
 };
 const scelta=x=>({tipo:'scelta',livello:1,titolo:x?'La telefonata della tesoriera':'Il fondo con raccolta fissa',
  caso:x?'Velonda vuole limitare gli interessi su un debito a indice variabile senza rinunciare al risparmio sotto la soglia.':'Un fondo presta a tasso variabile e vuole garantire un ricavo minimo sull’indice continuando a beneficiare dei rialzi.',
  dati:[['Indice',x?'Annuale più margine di 1,4 punti':'Annuale, senza margine'],['Anno coperto','Dal secondo al terzo'],['Obiettivo',x?'Massimo 5% sul solo indice':'Minimo 3% sul solo indice']],
  domanda:'Quale contratto acquisti per quella rata e quando incassi un eventuale compenso?',indizio:'Individua quale movimento del tasso ti danneggia. Distingui poi osservazione e pagamento.',
  numeri:[],opzioni:[[x?'Caplet, a fine terzo anno.':'Floorlet, a fine terzo anno.',x?'La parte di indice sopra il tetto è compensata insieme alla rata.':'La differenza sotto il minimo si incassa alla fine del periodo.'],
   [x?'Floorlet, a fine terzo anno.':'Caplet, a fine terzo anno.',x?'Il pavimento paga quando i tassi scendono, proprio quando il debito costa meno.':'Il tetto paga quando il rendimento variabile è già alto.'],
   [x?'Caplet, a fine secondo anno.':'Floorlet, a fine secondo anno.','Hai scelto il verso corretto, ma la rilevazione stabilisce solo quanto riceverai alla data successiva.']],
  soluzione:[['Esposizione e calendario',x?'Chi paga si protegge dal rialzo. La rilevazione precede di un anno l’incasso compensativo. Il margine bancario rimane scoperto.':'Chi incassa teme un ribasso. Osserva il tasso al secondo anno, riceve il compenso al terzo.','']],
  difesa:'Spiega una circostanza che lascerebbe una parte del rischio aperta.',
  modello:x?'Il tetto copre il solo indice. Una revisione del margine o un aumento del debito potrebbe ancora alzare la spesa.':'Una diversa data di rilevazione o un indice differente potrebbe ridurre gli incassi del fondo senza attivare il pavimento.'});
 const errore=x=>{
  const tipo=x?'caplet':'floorlet',v=valuta(x?{k:4.5,sposta:50}:{k:5.5,sposta:-50},tipo);
  const a=v.livelli[0][0].r,b=v.livelli[1][1].r,z=v.livelli[2][1],c=z.m/(4*(1+a)*(1+b));
  return {tipo:'errore',diagramma:v.diagramma,livello:2,titolo:x?'Una cella nel riepilogo':'Il controllo del revisore',
   caso:'Il foglio di Riva somma quattro contributi, uno per ciascun percorso. Il collega ha inserito AA, AB e BB una volta ciascuno. '+(x?'Ha lasciato a zero BA perché AB arriva allo stesso nodo.':'Ha inserito BA due volte perché al centro arrivano due rami.')+standard,dati:v.dati,
   domanda:'Trova il contributo di BA al prezzo di oggi e il prezzo corretto dell’intero diritto. Come correggi il totale?',
   indizio:'Il primo passo di BA scende. Quale tasso devi usare per tornare dal secondo anno al primo?',
   numeri:[['Contributo BA',c,EUR,'Il peso di un solo percorso è un quarto. Per BA usa il tasso a un anno del ramo basso.'],numP(v)],
   opzioni:[[x?'Aggiungo BA una volta.':'Tolgo BA una volta.',x?'Raggiungere lo stesso tasso per due strade non cancella la seconda.':'AB e BA bastano. Il terzo contributo centrale non ha un percorso corrispondente.'],
    [x?'Aggiungo una seconda copia di AB.':'Tolgo AB e tengo entrambe le BA.','Il tasso intermedio cambia il fattore di sconto, anche se la rata finale coincide.'],
    ['Mantengo il totale attuale.','Ogni percorso deve comparire una volta. Un solo prezzo di nodo può avere due percorsi distinti.']],
   soluzione:[...v.passaggi,['La strada dal basso','Questo importo compare una sola volta nel prezzo corretto.',T`C_{BA}\approx\frac{${t(z.m,9)}}{4(1+${t(a)})(1+${t(b)})}\approx ${t(c,2)}`]],
   difesa:'Quando l’errore diventerebbe invisibile nel totale?',modello:'Con un compenso centrale nullo il peso improprio non cambierebbe la somma. Uno spostamento della soglia potrebbe renderlo visibile.'};
 };
 const inverso=x=>{
  const tipo=x?'caplet':'floorlet',r=x?.08:.02,V=x?250:300,F=V*(1+r),k=r+(x?-1:1)*F/N;
  return {tipo:'inverso',livello:2,titolo:x?'La soglia nel contratto':'Il documento smarrito',
   caso:'Conosci il valore del '+tipo+' subito dopo il fissaggio. Il contratto riporta una soglia illeggibile. Nessuna commissione.'+standard,
   dati:[['Nozionale','10000 €'],['Tasso osservato',pc(r)],['Valore alla rilevazione',eu(V)]],
   domanda:'Ricostruisci il compenso futuro e la soglia contrattuale in percentuale annua.',
   indizio:'Prima riporta il denaro verso il futuro. Poi decidi se la soglia deve stare sopra o sotto il tasso osservato.',
   numeri:[['Compenso a tre anni',F,EUR,'Capitalizza il valore per un anno al tasso osservato.'],['Soglia annua',k*100,'%','Ricava lo scarto in decimali, scegli il segno secondo il diritto e converti il totale in percentuale.']],
   opzioni:[],soluzione:[['Un anno dopo','Il pagamento supera il valore al fissaggio perché il tasso è positivo.',T`F=${V}(1+${t(r)}\cdot1)=${t(F)}`],
   ['Soglia annua','Un '+tipo+' con compenso positivo richiede una soglia '+(x?'inferiore':'superiore')+' all’indice.',T`100K=100\left(${t(r)}${x?'-':'+'}\frac{${V}(1+${t(r)}\cdot1)}{10000\cdot1}\right)=${t(100*k)}`]],
   difesa:'Se il valore fosse nullo, potresti ancora risalire a una sola soglia?',
   modello:'No. Un valore nullo sarebbe compatibile con qualsiasi soglia '+(x?'almeno pari all’8%.':'non superiore al 2%.')};
 };
 const confronto=x=>{
  const sposta=x?75:-75,A=valuta({sposta,k:4.5}),B=valuta({sposta,k:6}),Q=x?65:45,G=A.p-B.p-Q;
  return {tipo:'confronto',diagramma:A.diagramma,secondo:B.diagramma,livello:3,titolo:x?'Due preventivi per il forno':'Il progetto del nuovo telaio',
   caso:'Velonda deve comprare uno di due caplet. Entrambi sono ammissibili. Il contratto A costa Q euro in più di B oggi. Il mandato accetta A se il beneficio aggiuntivo stimato dal modello copre Q. Il consulente riceve una commissione solo per A e deve dichiararla nel parere.'+standard,
   dati:[...tabella(A.livelli),['Soglie','A al 4,5% e B al 6%'],['Maggior premio Q',eu(Q)],['Frequenza storica dei rialzi',x?'36%':'72%']],
   domanda:'Stima i due valori teorici e il margine aggiuntivo con segno. Quale tetto rispetta la regola di scelta?',
   indizio:'Usa gli stessi pesi per le due proposte. Il confronto riguarda importi pagabili oggi.',
   numeri:[numP(A,'Valore di A'),numP(B,'Valore di B'),['Margine G',G,EUR,'Dal beneficio teorico aggiuntivo di A togli il sovrapprezzo richiesto.']],
   opzioni:[[x?'A supera la soglia di convenienza.':'B evita un sovrapprezzo eccessivo.',x?'Il vantaggio di A supera la differenza di costo.':'Il tetto inferiore protegge di più, ma il beneficio non ripaga Q secondo il criterio assegnato.'],
    [x?'B perché ha il premio minore.':'A perché protegge a un tasso più basso.','Il mandato confronta anche ciò che si riceve per il premio aggiuntivo.'],
    ['Manca il prezzo assoluto di B.','Per il confronto incrementale è sufficiente la differenza di prezzo, se entrambe le proposte sono ammissibili.']],
   soluzione:[...A.passaggi,...B.passaggi,['Beneficio aggiuntivo netto','Usa la differenza dei premi teorici e deduci il maggior prezzo richiesto.',T`G\approx ${t(A.p,9)}-${t(B.p,9)}-${Q}\approx ${t(G,2)}`]],
   difesa:'Firma una raccomandazione dichiarando il conflitto, i pesi usati e una condizione che ribalterebbe il giudizio.',
   modello:'Segnalo che il consulente è remunerato solo per A. Con i pesi neutrali del modello scelgo '+(x?'A':'B')+'. Le frequenze storiche non sostituiscono quei pesi. Un sovrapprezzo di '+(x?'90':'20')+' € invertirebbe la scelta.'};
 };
 const decisione=x=>{
  const sposta=x?100:-50,A=valuta({sposta,k:5.5}),B=valuta({sposta,k:3.5},'floorlet'),J=A.p-B.p;
  const z=B.livelli[2][2],I=N*z.r+z.f;
  return {tipo:'decisione',diagramma:A.diagramma,secondo:B.diagramma,livello:3,titolo:x?'La proposta per i freni':'La soglia del comitato prestiti',
   caso:'Velonda paga l’indice su un prestito. Riva offre un collar al valore teorico. Velonda compra il caplet e vende il floorlet. Il comitato può accettare soltanto con premio netto iniziale al massimo di 90 € e versamento sul floorlet al massimo di 150 € in ogni stato dell’albero. Un venditore premiato sulle adesioni propone di omettere il secondo vincolo dalla scheda.'+standard,
   dati:[...tabella(A.livelli),['Tetto e pavimento','5,5% e 3,5%'],['Prestito','Stesso indice, nozionale e date, senza margine'],['Contratti conclusi ieri',x?'14':'28']],
   domanda:'Calcola il premio netto oggi, positivo per una spesa, il massimo versamento sul floorlet e gli interessi netti del prestito nel nodo più basso, escluso il premio. Come voti?',
   indizio:'Il diritto ceduto riduce il costo iniziale. Cerca poi il tasso che massimizza il pagamento dovuto al compratore del pavimento.',
   numeri:[['Premio netto J',J,EUR,'Sottrai il valore del diritto venduto da quello del diritto comprato. Un incasso richiede il segno meno.'],['Massimo sul floorlet',z.f,EUR,'Usa il tasso minimo al fissaggio. Il limite è sul pagamento a tre anni, prima dello sconto.'],['Interessi netti nel nodo basso',I,EUR,'Aggiungi il pagamento del pavimento agli interessi del debito, escludendo il premio iniziale.']],
   opzioni:[[x?'Ammissibile, riporto entrambi i limiti.':'Non ammissibile per il rischio sul pavimento.',x?'Entrambi i vincoli sono soddisfatti negli stati ipotizzati.':'Nel nodo basso l’obbligo supera il massimo consentito anche se il contratto genera un incasso oggi.'],
    [x?'Non ammissibile per il solo costo del tetto.':'Ammissibile perché genera un incasso oggi.','Devi confrontare il costo netto con il budget e il pagamento sul floorlet con il suo limite separato.'],
    ['Non ammissibile perché la rata supera 150 €.','Quel limite riguarda solo il pagamento del derivato venduto. Gli interessi del prestito sono una voce distinta.']],
   soluzione:[...A.passaggi,...B.passaggi,['Esborso di oggi','Valore del tetto meno valore del pavimento, in euro.',T`J\approx ${t(A.p,9)}-${t(B.p,9)}\approx ${t(J,2)}`],
    ['Esposizione al terzo anno','Il debitore versa '+eu(z.f)+' sul diritto ceduto. Il tetto non paga nel ramo basso.',T`F_F=10000\cdot1\cdot\max(0{,}035-${t(z.r)},0)=${t(z.f)}`],
    ['Interessi dopo la copertura','L’indice scende sotto il pavimento. La rata di soli interessi si ferma al minimo contrattuale.',T`I=10000\cdot1\left[${t(z.r)}-\max(${t(z.r)}-0{,}055,0)+\max(0{,}035-${t(z.r)},0)\right]=${t(I)}`]],
   difesa:'Scrivi il parere sul comportamento del venditore e indica il limite di questa simulazione.',
   modello:'Rifiuto l’omissione, dichiaro il premio sulle adesioni e riporto entrambi i vincoli. '+(x?'La proposta passa nell’albero. Un tasso sotto il 2% violerebbe il limite sul floorlet.':'La proposta fallisce per il versamento di 200 €. Un limite elevato a 210 € cambierebbe la decisione nei tre stati.')+' La griglia non esaurisce gli scenari reali.'};
 };
 return {id:'caplet',code:'De2',titolo:'Chi paga la rata fra tre anni?',tema:'Caplet e floorlet',chiavi:['studio-De2-5','mercati-De2-5','studio27-II-032.5'],
  obiettivo:'Ricostruisci il valore di una protezione sull’indice dai due bivi e verifica se puoi finanziarla cedendo una parte dei benefici del ribasso.',
  pre:'Il debitore versa interessi, il creditore li riceve. Su 10000 € per un anno, un punto percentuale vale 100 €. Il tasso è espresso in centesimi del capitale. Il 5% corrisponde a 0,05 per ogni euro.',
  previsione:'Velonda si protegge sopra il 5%. Fra due anni l’indice potrà valere 8%, 5% o 2%. Se il compenso arriva un anno dopo la rilevazione, quanto varrà nel ramo alto appena saprai che ti spetta? E oggi?',
  intuizione:'Nel ramo alto la banca deve a Velonda tre punti di interessi. Aspettare il versamento costa tempo. Oggi c’è anche incertezza, perché due dei tre nodi finali non pagano. Prima valuta la singola promessa, poi torna indietro usando entrambi i rami.',
  passi,schede:{calcolo:[2,3,4,6,7],errore:[2,3,4,6,7,8],inverso:[4,9],confronto:[2,4,6,7,10],decisione:[2,3,4,6,7,11,12]},
  limite:'Il contratto didattico osserva un tasso all’inizio e regola il compenso un anno dopo. Se la rilevazione fosse a fine periodo, con un indice composto giorno per giorno, conoscere il primo tasso non basterebbe. Il modello richiederebbe i dati dell’intero percorso.',
  ponte:'Quali prezzi deve riprodurre questo albero per risultare coerente con le obbligazioni di mercato?',
  esempio,leve:[['k','Soglia annua',1,9,.5,'%'],['sposta','Spostamento dei tassi',-200,200,25,'pb']],
  esperimento:'Parti dal tetto al 5%. Sposta i tassi di 100 pb verso l’alto. Quale nuovo nodo paga? Riporta poi lo spostamento a zero e cambia la soglia. Controlla se i valori del tetto e del pavimento si muovono in direzioni opposte.',
  albero,simula,prove:[calcolo(true),calcolo(false),scelta(true),scelta(false),errore(true),errore(false),inverso(true),inverso(false),confronto(true),confronto(false),decisione(true),decisione(false)]};
})());
