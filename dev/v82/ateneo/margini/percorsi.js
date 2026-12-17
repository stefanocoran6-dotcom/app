moduli86.push((()=>{
 const T=tex84,n=n84,t=t84,EUR='€',e=x=>n(x,2)+' €',pc=x=>n(100*x,5)+'%',a=x=>t(x,9);
 const tree=modello89.calibra([.03,.035,.04],.20);
 const passi=[
  ['Una scadenza, due uscite','Banca Riva compra un titolo triennale di Velonda da 100 € nominali. La cedola C è un importo in euro pagato alla fine di ogni anno finché il prestito è in vita. Negli anni 1 e 2, subito dopo aver pagato C, Velonda può chiuderlo versando K euro. Questo richiamo (call) cancella tutte le promesse successive. Alla scadenza, se il prestito arriva fin lì, paga capitale e ultima cedola.',T`F_3=100+C\quad\text{se il titolo resta in vita}`],
  ['Disegna quattro storie','Segui il tasso breve, cioè il tasso che vale da un nodo al successivo per un anno. A indica un passo verso il ramo alto e B verso quello basso. Nel nostro albero ricombinante (recombining tree) AB e BA raggiungono lo stesso tasso al secondo anno. Cambia però il tasso attraversato al primo anno. E lungo una delle strade il prestito potrebbe già essere finito.',T`r_{AB}=r_{BA}=r_M`],
  ['Quanta strada rimane?','Con due rami equiprobabili nella misura neutrale al rischio (risk-neutral measure), ogni passaggio ha peso un mezzo. Moltiplica i pesi dei passaggi successivi. Per due movimenti ci sono quattro sequenze. Il tasso al nodo centrale si può quindi osservare con peso un mezzo. Per incassare la cedola in quel nodo occorre anche che il titolo ci arrivi. Questi sono pesi per dare un prezzo, non previsioni sulle scelte reali.',T`w_{AA}=w_{AB}=w_{BA}=w_{BB}=\frac{1}{2}\cdot\frac{1}{2}=\frac{1}{4}`],
  ['Il prezzo di un anno','Aggiungiamo al tasso breve r un differenziale costante (spread) s. I due sono tassi annui in decimali. Dividi i punti base b per diecimila. Un euro investito per un anno al tasso complessivo diventa 1 + r + s. Per tornare indietro dividi per quel fattore. Con spread positivo il valore odierno di un incasso positivo diminuisce, a flusso invariato.',T`s=\frac{b}{10000},\quad D(r)=1+r+s`],
  ['Anno 2 · comincia dalla fine','A fine anno 2 hai già ricevuto la seconda cedola. Se il titolo continua rimangono solo capitale e ultima cedola. Il loro valore ora è il valore di continuazione (continuation value) V. Per un nodo j usa il suo tasso r. Il pedice 2 indica la data a cui stai dando il prezzo. Il tasso al tempo 2 copre l’intervallo fra gli anni 2 e 3.',T`V_{2,j}=\frac{100+C}{1+r_{2,j}+s}`],
  ['La decisione del debitore','Velonda sceglie la strada meno costosa. Se per cancellare un debito del valore V occorrono meno euro K, richiama. Quando K è uguale a V, in questo modello attende. M è il valore per la banca subito dopo la cedola, tenendo conto della decisione. Se Velonda richiama, M è il rimborso immediato. Se attende, M è il prezzo della promessa rimasta.',T`M_{t,j}=\min\left(K,V_{t,j}\right),\quad t\in\{1,2\}`],
  ['Incasso e valore non coincidono sempre','In un nodo raggiunto all’anno 1 o 2 indica con I il numero 1 se Velonda richiama, 0 se aspetta. L’incasso F della banca in quel momento comprende la cedola e, soltanto se avviene il richiamo, K. Se il titolo era già estinto l’incasso successivo è zero. Un titolo conservato in portafoglio non diventa denaro solo perché ne conosci il prezzo.',T`F=C+I\cdot K\quad\text{nel nodo raggiunto}`],
  ['Anno 1 · due figli per nodo','Torna al primo anno. Nel ramo A guarda AA e il centro, nel ramo B guarda il centro e BB. Chiamiamo X e Y i due valori M già calcolati per il secondo anno. Velonda può richiamare anche allora, perciò servono i valori dopo quella scelta. In entrambi i rami aggiungi la cedola successiva una sola volta. Sconta la media al tasso del nodo più lo spread e confronta ancora V con K.',T`V_1=\frac{(C+X)/2+(C+Y)/2}{1+r_1+s}=\frac{C+\frac{X+Y}{2}}{1+r_1+s},\quad M_1=\min(K,V_1)`],
  ['Oggi · l’ultimo passo','Nel nodo iniziale non c’è ancora alcuna facoltà di richiamo. Il prezzo P nasce dalla prima cedola e dalla media dei due valori M di fine anno 1. Sconta una sola volta perché ciascun M contiene già il valore dei flussi più lontani. Hai appena fatto un’induzione a ritroso (backward induction).',T`P=\frac{C+\frac{M_A+M_B}{2}}{1+r_0+s}`],
  ['Il tasso che cambia la scelta','Fissa i due prezzi figli e lo spread. Per quale tasso breve r* del primo anno il costo di continuare uguaglia K? Poni V uguale a K, moltiplica per il fattore annuo, dividi per K e sottrai 1 e lo spread. Se il tasso osservato è più basso, dividere per un numero più piccolo fa salire V e conviene richiamare. La soglia è locale. Muovendo tutta la curva potresti cambiare anche i figli.',T`K(1+r^*+s)=C+\frac{X+Y}{2},\quad r^*_{\%}=100\left(\frac{C+\frac{X+Y}{2}}{K}-1-s\right)`],
  ['Il centro può perdere una strada','Per contare gli incassi riparti da oggi, seguendo soltanto le strade rimaste aperte. Scrivi L con pedice A o B uguale a 1 se il titolo continua in quel ramo al primo anno, 0 se finisce. Il peso attivo W del centro somma le due sequenze AB e BA, ciascuna con peso un quarto se ancora viva. Il contributo J del centro all’incasso medio dell’anno 2 è in euro di quell’anno, prima dello sconto.',T`W_M=\frac{L_A+L_B}{4},\quad W_{M,\%}=100W_M,\quad J_M=W_M(C+I_M K)`],
  ['Quanto pesa la scadenza?','Per ciascuna sequenza indica con H il numero 1 se il prestito prosegue fino al terzo anno e 0 se c’è già stato un richiamo. Conta le sequenze vive e dividi per quattro. Una sequenza è viva se il prestito supera entrambe le decisioni. Per la terza cedola non serve un’ulteriore divisione in due perché ogni possibile esito finale paga lo stesso importo.',T`W_3=\frac{H_{AA}+H_{AB}+H_{BA}+H_{BB}}{4},\quad W_{3,\%}=100W_3`],
  ['Un secondo metodo · segui i pagamenti','Ora conosci le decisioni ottimali. Per un percorso ij, con i e j pari ad A o B, riporta ogni incasso alla data di oggi usando solo i tassi incontrati fino al pagamento. U è la somma in euro di oggi lungo quella strada prima di applicare il peso. Anche se AB e BA hanno lo stesso ultimo tasso, i primi due fattori di sconto possono differire. Dopo un richiamo azzera tutti gli incassi successivi.',T`U_{ij}=\frac{F_1}{D(r_0)}+\frac{F_2}{D(r_0)D(r_i)}+\frac{F_3}{D(r_0)D(r_i)D(r_{ij})}`],
  ['Due prezzi da riconciliare','La valutazione per percorsi (pathwise valuation) media i quattro U. Se il rimborso avviene subito in B, BA e BB registrano lo stesso incasso all’anno 1. Contarli ciascuno per un quarto restituisce il peso del ramo B. Confronta la media con il prezzo a ritroso. Se divergono rivedi le date, i flussi e lo sconto di ogni strada. Usare una media dei tassi prima di scontare può alterare il prezzo.',T`P=\frac{U_{AA}+U_{AB}+U_{BA}+U_{BB}}{4}`],
  ['Dall’albero all’offerta','Se Q è il prezzo richiesto in euro per 100 € nominali, lo scarto G è il valore stimato meno quanto pagheresti. Con un mandato che vieta di spendere più del valore di modello passa soltanto un prezzo con G almeno nullo. Presenta ipotesi e interessi economici personali. Uno scarto positivo non garantisce il guadagno futuro.',T`G=P-Q`]
 ];
 const v2=(c,r,s)=>T`\frac{100+${t(c)}}{1+${a(r)}+${t(s)}}`;
 const v1=(c,x,y,r,s)=>T`\frac{${t(c)}+\frac{${a(x)}+${a(y)}}{2}}{1+${a(r)}+${t(s)}}`;
 const soglia=(c,x,y,k,s)=>T`100\left(\frac{${t(c)}+\frac{${a(x)}+${a(y)}}{2}}{${t(k)}}-1-${t(s)}\right)`;
 const azione=(stop,v,k)=>stop?'Conviene richiamare perché il debito residuo vale più di '+e(k)+'.':Math.abs(v-k)<1e-10?'A parità di costo assumiamo che il prestito continui.':'Continuare costa meno di '+e(k)+'.';
 const media=arr=>T`\frac{${arr.map(a).join('+')}}{4}`;
 const simula=({c,k,s:b})=>{
  const s=b/10000,{p:P,livelli:l}=modello89.valuta(tree,{c,k,s,tipo:'call'});
  const [inizio,primi,secondi]=l,[A,B]=primi,[,m,bb]=secondi,W=m.peso;
  const esiti=['AA','AB','BA','BB'].map((nome,j)=>{
   const i=Math.floor(j/2),x=primi[i],y=secondi[i+j%2];
   const F=[c+(x.stop?k:0),x.stop?0:c+(y.stop?k:0),x.stop||y.stop?0:100+c];
   const r=[inizio[0].r,x.r,y.r],D=r.map(z=>1+z+s);
   const u=F[0]/D[0]+F[1]/(D[0]*D[1])+F[2]/(D[0]*D[1]*D[2]);
   const denom=r.map(z=>T`(1+${a(z)}+${t(s)})`);
   const formula=F.map((f,h)=>T`\frac{${t(f)}}{${denom.slice(0,h+1).join('')}}`).join('+');
   return {nome,u,h:Number(F[2]>0),passo:['Storia '+nome+' · incassi nelle tre date','Riva riceve '+F.map(e).join(', quindi ')+'. '+(x.stop?'Il primo richiamo chiude il contratto.':y.stop?'Il titolo si ferma al secondo anno.':'Il prestito arriva alla scadenza.'),T`U_{${nome}}=${formula}\approx ${a(u)}`]};
  });
  const w3=esiti.reduce((t,z)=>t+z.h,0)/4,la=+!A.stop,lb=+!B.stop,i=+m.stop;
  const permesso=W===0?'Le due strade si fermano prima del centro.':W===.25?'Rimane una sola strada verso il centro.':'Entrambe le strade raggiungono il centro.';
  const passi2=secondi.map((v,j)=>{
   const id=['AA','M','BB'][j];
   return ['Anno 2 · '+(j===1?'centro condiviso':id),azione(v.stop,v.v,k)+' '+(v.raggiungibile?'Il peso attivo è '+pc(v.peso)+'.':'È un calcolo condizionale. Nessuna strada attiva arriva qui.'),T`V_{${id}}=${v2(c,v.r,s)}\approx ${a(v.v)},\quad M_{${id}}\approx\min(${k},${a(v.v)})\approx ${a(v.m)}`];
  });
  const passi1=primi.map((v,j)=>['Anno 1 · ramo '+(j?'B':'A'),azione(v.stop,v.v,k)+' Incasso immediato di '+e(c+(v.stop?k:0))+'.',T`V_{${j?'B':'A'}}\approx ${v1(c,secondi[j].m,secondi[j+1].m,v.r,s)}\approx ${a(v.v)},\quad M_{${j?'B':'A'}}\approx\min(${k},${a(v.v)})\approx ${a(v.m)}`]);
  const U=esiti.map(o=>o.u);
  return {dati:[['Nominale','100 €'],['Tassi a pronti a 1, 2 e 3 anni','3%, 3,5% e 4%'],['Volatilità lognormale annua','20%'],['Tassi brevi, dal più alto al più basso','Oggi 3%. Anno 1 '+primi.map(v=>pc(v.r)).join(' e ')+'. Anno 2 '+secondi.map(v=>pc(v.r)).join(', ')+'.'],['Regole','Un mezzo per ramo. Richiamo dopo la cedola agli anni 1 e 2.']],
   indicatori:[['Prezzo di oggi',P,EUR],['Peso attivo al centro',W*100,'%'],['Peso alla scadenza',w3*100,'%']],
   lettura:permesso+' Al terzo anno arriva il '+pc(w3)+' del peso iniziale. '+(A.stop&&B.stop?'Verifica il prezzo scontando soltanto la somma della prima cedola e del rimborso.':'Confronta le quattro storie sotto il diagramma con il prezzo ottenuto tornando indietro.'),
   passaggi:[
    ['Dati di partenza','L’albero è già calibrato sui tre tassi a pronti. Lo spread si aggiunge ai tassi brevi. Il pagamento a scadenza vale '+e(c+100)+' se il titolo è ancora in vita. Manteniamo tutte le cifre nel calcolo.',T`s=\frac{${b}}{10000}=${t(s)},\quad F_3=100+${c}=${100+c}`],
    ...passi2,...passi1,
    ['Soglia di esercizio in B','A valori dei figli invariati, confronta '+pc(B.r)+' con la soglia '+pc((c+(m.m+bb.m)/2)/k-1-s)+'.',T`r^*_{B,\%}\approx ${soglia(c,m.m,bb.m,k,s)}\approx ${t(100*((c+(m.m+bb.m)/2)/k-1-s),6)}`],
    ['Prezzo oggi','Alla prima cedola aggiungi la media dei due valori dopo le rispettive scelte.',T`P\approx ${v1(c,A.m,B.m,inizio[0].r,s)}\approx ${a(P)}`],
    ['Peso attivo e contributo del centro',permesso+' Il contributo del centro all’incasso medio del secondo anno è '+e(W*(c+i*k))+'.',T`W_M=\frac{${la}+${lb}}{4}=${t(W)},\quad J_M=\frac{${la}+${lb}}{4}(${c}+${i}\cdot ${k})=${t(W*(c+i*k))}`],
    ...esiti.map(r=>r.passo),
    ['Quanto rimane al terzo anno','Conta le sole storie con un pagamento alla terza data.',T`W_{3,\%}=100\frac{${esiti.map(o=>o.h).join('+')}}{4}=${100*w3}`],
    ['Controllo per percorsi','La media restituisce il valore iniziale di '+e(P)+'. Anche le storie terminate prima conservano il proprio peso.',T`P\approx ${media(U)}\approx ${a(P)}`],
    ['Se la banca pagasse 102 €','Lo scarto di '+e(P-102)+' è espresso per 100 € di nominale. '+(P>=102?'Il prezzo rispetta il tetto del modello.':'Il prezzo è sopra il tetto del modello.'),T`G\approx ${a(P)}-102\approx ${t(P-102,4)}`]
   ]};
 };

 const regole='Banca Riva finanzia Velonda per tre anni. I tassi sono annui effettivi. Ogni ramo ha peso un mezzo. Il richiamo può avvenire dopo la cedola degli anni 1 e 2. A parità il titolo continua. ';
 const calcolo=(titolo,c,k,r,b)=>{
  const s=b/10000,v=(100+c)/(1+r+s),stop=v>k,h=+stop;
  return {titolo,tipo:'calcolo',livello:1,caso:regole+'Sei nel nodo alto del secondo anno appena prima della cedola. Il titolo è ancora in vita.',
   dati:[['Nominale',e(100)],['Cedola annua',e(c)],['Richiamo dopo la cedola',e(k)],['Tasso breve in questo nodo',pc(r)],['Spread',b+' pb']],
   domanda:'Quanto vale continuare dopo la cedola? Quanto incassa davvero la banca in tutto alla data di oggi, anno 2?',
   numeri:[['Valore di continuazione',v,EUR,'Sconta soltanto il pagamento dell’anno 3. Anche lo spread entra nel tasso.'],['Incasso alla data 2',c+h*k,EUR,'La cedola arriva sempre. Aggiungi K solo se Velonda richiama. Un valore di mercato non è un versamento.']],
   opzioni:[],indizio:'Scrivi prima la somma che dovrà pagare Velonda fra un anno se aspetta. Confrontane il valore con il costo di uscita.',
   soluzione:[['Valore della promessa residua','Tra oggi e la scadenza manca un solo anno. '+azione(stop,v,k),T`V_2=${v2(c,r,s)}\approx ${t(v,2)}`],
   ['Denaro ricevuto',stop?'Il rimborso si somma alla seconda cedola e cancella la terza.':'Riva incassa solo la cedola e conserva il titolo.',T`F_2=${c}+${h}\cdot ${k}=${c+h*k}`]],
   difesa:'Per quale motivo il valore residuo e il denaro ricevuto descrivono grandezze diverse?',
   modello:stop?'Riva incassa il rimborso contrattuale, oltre alla cedola, perché continuare costerebbe di più a Velonda. Un K superiore al valore residuo lascerebbe in vita il debito.':'Velonda paga soltanto la cedola, perché attendere costa meno. Una discesa sufficiente dei tassi potrebbe rendere più conveniente il richiamo.'};
 };
 const scelta=x=>({titolo:x?'L’archivio delle due strade':'La data del primo incasso',tipo:'scelta',livello:1,caso:regole+'Due sequenze di tassi, AB e BA, arrivano allo stesso nodo centrale al secondo anno. A indica un passo alto, B un passo basso.',
  dati:[['Primo anno',x?'Rimborso in B, prosecuzione in A':'Il debito continua in A e in B'],['Tassi del primo anno','A e B sono diversi'],['Secondo anno','Al centro conviene aspettare']],
  domanda:'Quale regola deve applicare chi costruisce il registro della seconda cedola?',
  numeri:[],opzioni:x?[
   ['Conta AB e conserva il valore condizionale al centro.','AB arriva con un titolo vivo. In BA il debito è stato chiuso al primo anno.'],
   ['Conta entrambe perché il nodo finale coincide.','Il tasso centrale può ancora verificarsi anche per BA, ma il contratto è terminato.'],
   ['Escludi il centro perché il ramo B è chiuso.','Elimineresti anche AB, che passa per A al primo anno.']]:[
   ['Conta entrambe e sconta lungo ciascuna strada.','Il contratto arriva vivo per entrambe le strade. I tassi del primo anno sono distinti.'],
   ['Conta solo AB perché il centro è un nodo unico.','La ricombinazione dei tassi non cancella la seconda strada ancora viva.'],
   ['Conta entrambe e sconta al solo tasso centrale.','Il tasso centrale copre l’anno successivo alla seconda cedola. Non ricostruisce gli intervalli precedenti.']],
  indizio:'Prima di arrivare al centro controlla se il titolo era ancora in vita dopo la prima cedola.',
  soluzione:[['Leggi la prima lettera',x?'In BA la prima lettera B ferma il contratto. In AB il prestito rimane aperto.':'A e B lasciano entrambi in vita il titolo. Le due storie si incontrano ma attraversano tassi diversi.',x?T`W_M=\frac{1+0}{4}=0{,}25`:T`W_M=\frac{1+1}{4}=0{,}50`]],
  difesa:'Che cosa cambierebbe se al centro Velonda richiamasse?',
  modello:'Le strade attive pagherebbero ancora la seconda cedola. Si aggiungerebbe K e da quel nodo non si arriverebbe alla terza cedola. Il richiamo al centro non modifica il peso in entrata.'});
 const errore=(x,c,k)=>{
  const w=x ? .25 : .5,h=x?0:1,J=w*(c+h*k);
  return {titolo:x?'Il foglio dell’ufficio titoli':'La distinta dei rami attivi',livello:2,tipo:'errore',
   caso:regole+'Il responsabile vuole il contributo del solo centro all’incasso medio dell’anno 2, prima dello sconto. '+(x?'Il foglio assegna metà del peso al centro.':'Il foglio elimina BA perché il centro figura già in AB.'),
   dati:[['Cedola',e(c)],['Richiamo',e(k)],['Al primo anno',x?'Continua solo A':'Continuano sia A sia B'],['Al centro dell’anno 2',x?'Velonda continua':'Velonda richiama']],
   domanda:'Qual è il peso attivo del centro in percentuale? Quanti euro aggiunge all’incasso medio? Come cambia la stima del collega?',
   numeri:[['Peso attivo del centro',100*w,'%','Conta AB e BA soltanto se arrivano al secondo anno con il prestito aperto. Esprimi il peso su cento.'],['Contributo del centro',J,EUR,'Moltiplica il peso in decimali per l’incasso del nodo. Controlla se è dovuto anche K.']],
   opzioni:[x?['Va ridotta perché BA non porta incassi.','Il contratto è cessato in B. Il foglio manteneva per errore il peso di BA.']:['Va aumentata perché BA porta incassi.','AB e BA portano ciascuna un quarto del peso e la banca riceve anche K.'],
    x?['Va aumentata perché AB paga anche K.','La traccia specifica che al centro il contratto continua.']:['Va ridotta perché il centro chiude il contratto.','Il richiamo al centro elimina solo le cedole successive.'],
    ['Va mantenuta perché i tassi si ricombinano.','La ricombinazione dà un solo valore condizionale. Il contributo richiede il peso di tutte e sole le strade vive.']],
   indizio:'Per ciascuna delle due strade scrivi il pagamento del secondo anno. Includi zero per una strada già chiusa.',
   soluzione:[['Arrivi al centro',x?'Solo AB arriva con un titolo.':'Entrambi gli arrivi portano un titolo attivo.',T`W_{M,\%}=100\frac{1+${x?0:1}}{4}=${100*w}`],
    ['Contributo in euro',x?'L’unica strada attiva incassa la cedola.':'Il pagamento include anche il richiamo dopo la cedola.',T`J_M=\frac{1+${x?0:1}}{4}(${c}+${h}\cdot ${k})=${t(J)}`]],
   difesa:'Perché non basta scontare questo contributo al tasso del nodo centrale?',
   modello:'Il tasso centrale è quello futuro fra le date 2 e 3. Per tornare da 2 a oggi servono i tassi già attraversati da ogni strada. Li potrei accorpare con un unico sconto solo se coincidessero i relativi fattori.'};
 };
 const inverso=(titolo,c,k,x,y,b,r)=>{
  const s=b/10000,h=(c+(x+y)/2)/k-1-s,V=(c+(x+y)/2)/(1+r+s),stop=V>k;
  return {titolo,livello:2,tipo:'inverso',caso:regole+'Nel nodo B del primo anno ricostruisci il tasso che renderebbe Velonda indifferente. Tieni fermi i valori dei figli già corretti per la decisione al secondo anno.',
   dati:[['Cedola annua',e(c)],['Prezzo di richiamo',e(k)],['Centro e ramo BB dopo la cedola',e(x)+' e '+e(y)],['Spread',b+' pb'],['Tasso breve osservato in B',pc(r)]],
   domanda:'Qual è il tasso breve di pareggio in percentuale? Al tasso osservato quanto vale il titolo subito dopo la cedola, tenendo conto della decisione di Velonda?',
   numeri:[['Tasso breve di pareggio',100*h,'%','Eguaglia K al valore scontato dei due figli con la prossima cedola. Sottrai anche lo spread e converti in percentuale.'],['Valore dopo la scelta',Math.min(V,k),EUR,'Usa il tasso osservato e il minore tra costo di continuare e rimborso. La cedola già staccata non entra nel valore.']],
   opzioni:[],indizio:'Parti dal costo di estinzione K e chiediti quanto dovrebbe produrre in un anno per eguagliare la media degli impegni.',
   soluzione:[['Soglia locale','Lo spread è già incluso nel fattore di crescita. Isola il solo tasso breve.',T`r^*_{\%}=${soglia(c,x,y,k,s)}\approx ${t(h*100,2)}`],
    ['Prezzo nel ramo B',azione(stop,V,k),T`M_B=\min\left(${k},${v1(c,x,y,r,s)}\right)\approx ${t(Math.min(k,V),2)}`]],
   difesa:'Da che lato della soglia si trova il tasso osservato? Quando dovresti rifare i conti anche sui figli?',
   modello:'Il tasso osservato è '+(stop?'sotto la soglia e il richiamo conviene.':'sopra la soglia e il prestito continua.')+' Se cambia tutta la curva, i figli possono cambiare valore e scelta. Ricostruirei anche i nodi del secondo anno.'};
 };

 const confronto=(titolo,c,k,r,x,y,A)=>{
  const z=(c+k)/(1+r),P=(x+y+2*z)/4,G=P-A,passa=G>=0;
  const u=T`\frac{${t(c)}+${t(k)}}{1+${t(r)}}`,f=T`\frac{${t(x)}+${t(y)}+${u}+${u}}{4}`;
  return {titolo,tipo:'confronto',livello:3,
   caso:regole+'Il fondo interno esamina un acquisto. Accetta per la fase successiva solo offerte al massimo pari al valore stimato. Il registro riporta i valori attuali U di tutti gli incassi di AA e AB, già comprensivi della prima cedola, prima di applicare i pesi. In B Velonda ha convenienza a richiamare al primo anno. Un intermediario pagato alla conclusione propone di omettere BA e BB dalla media.',
   dati:[['Cedola annua e richiamo',e(c)+' e '+e(k)],['Tasso di oggi e spread',pc(r)+' e 0 pb'],['U di AA e AB',e(x)+' e '+e(y)],['Prezzo richiesto',e(A)],['Anno 2, tasso BB','1,25%']],
   domanda:'Qual è il valore attuale degli incassi di BA prima dei pesi? Calcola il prezzo per percorsi e indica l’esito secondo il mandato.',
   numeri:[['Valore attuale di BA',z,EUR,'Se il titolo si estingue nel ramo B, sconta soltanto la somma del primo anno per un periodo.'],['Prezzo per percorsi',P,EUR,'AA e AB sono già attualizzati. La strada B compare in BA e BB con il medesimo valore attuale.']],
   opzioni:[passa?['Ammetti alla prossima fase e documenta il compenso.','Il prezzo è entro il tetto. Il compenso crea un incentivo da comunicare prima di procedere.']:['Respingi l’offerta e documenta il compenso.','Il valore di modello non copre il prezzo chiesto. Rendi visibile anche l’incentivo del proponente.'],
   ['Elimina BA e BB e usa la media dei restanti.','Quei due percorsi pagano prima. Escluderli significa ignorare metà del peso e il rimborso iniziale.'],
   ['Sconta di nuovo tutti e quattro i valori.','I valori U sono già riferiti a oggi. Ripetere lo sconto toglie valore due volte.']],
   indizio:'Se chiudi il prestito al primo anno, quale tasso del secondo anno può ancora modificare il suo incasso?',
   soluzione:[['Stesso inizio, stesso incasso','In B Velonda versa la cedola e K. Ogni pagamento successivo è zero sia in BA sia in BB.',T`U_{BA}=U_{BB}=${u}\approx ${t(z,2)}`],
   ['Valore di modello','Le quattro storie restano equiponderate.',T`P=${f}\approx ${t(P,2)}`],
   ['Confronto con l’offerta',passa?'Lo scarto rispetta la condizione per il riesame.':'Lo scarto è negativo, l’offerta non supera il controllo.',T`G=${f}-${t(A)}\approx ${t(G,2)}`]],
   difesa:'Spiega il trattamento delle strade chiuse, l’incentivo dell’intermediario e il prezzo che invertirebbe l’esito.',
   modello:'Una chiusura anticipata sposta il pagamento senza eliminare il peso della strada. Segnalo l’interesse a concludere e conservo il registro completo. Con uno scarto di '+e(G)+' '+(passa?'ammetto la proposta alla verifica. A 105 € la respingerei.':'respingo la proposta. A 100 € passerebbe alla verifica.')};
 };
 const decisione=(titolo,c,k,b,r,u,d,U,M,L,A)=>{
  const s=b/10000,H=(c+(U+M)/2)/(1+u+s),B=(c+(M+L)/2)/(1+d+s),da=H>k,db=B>k;
  const P=(c+(Math.min(k,H)+Math.min(k,B))/2)/(1+r+s),G=P-A;
  const mb=(j,x,y,z,V)=>['Anno 1 · '+j,azione(V>k,V,k),T`M_{${j}}=\min\left(${k},${v1(c,x,y,z,s)}\right)\approx ${t(Math.min(k,V),6)}`];
  return {titolo,tipo:'decisione',livello:3,
   caso:regole+'Sei al comitato di Banca Riva. Il regolamento vieta di pagare più del valore di modello. Il desk consegna i valori M dell’anno 2 già corretti per l’eventuale richiamo e al netto della cedola di quella data. Il direttore riceve un premio se si compra e chiede che la nota ometta il proprio incentivo.',
   dati:[['Cedola e richiamo',e(c)+' e '+e(k)],['Tasso di oggi',pc(r)],['Tassi al primo anno','A '+pc(u)+' e B '+pc(d)],['Spread',b+' pb'],['M di AA, centro e BB',[U,M,L].map(e).join(' · ')],['Richiesta del venditore',e(A)],['Frequenza storica del ramo A','65%']],
   domanda:'Calcola i valori dopo la scelta al primo anno e il prezzo di oggi. Quale parere invii?',
   numeri:[['Ramo A',Math.min(k,H),EUR,'Usa AA e il centro, aggiungi la cedola del secondo anno, sconta nel ramo A e verifica il richiamo.'],['Ramo B',Math.min(k,B),EUR,'Usa il centro e BB. Applica prima il tasso con spread, poi il confronto con K.'],['Prezzo oggi',P,EUR,'Ai due valori del primo anno assegna i pesi di valutazione. Aggiungi la prima cedola e sconta una volta.']],
   opzioni:[G>=0?['Prezzo ammissibile. Segnalo il premio e chiedo verifica.','Il modello supera la richiesta. L’incentivo richiede una valutazione indipendente prima di deliberare.']:['Prezzo eccessivo. Segnalo il premio e respingo la proposta.','Il modello vale meno della richiesta. L’incentivo non cambia il tetto di spesa.'],
    G>=0?['Prezzo eccessivo. Rifiuto e segnalo il premio.','Il prezzo richiesto è sotto il valore stimato. La questione del premio resta separata dal calcolo.']:['Prezzo ammissibile. Segnalo il premio e chiedo verifica.','Il limite è già stato superato. Controlla lo spread e la data delle cedole.'],
    ['Ricalcolo con le frequenze storiche e ometto il premio.','La frequenza osservata non sostituisce i pesi di valutazione. L’incentivo del direttore va dichiarato.']],
   indizio:'Disegna i due collegamenti del nodo centrale. I due genitori lo usano entrambi per valutare la propria alternativa.',
   soluzione:[mb('A',U,M,u,H),mb('B',M,L,d,B),
    ['Prezzo iniziale','La prima data è tra un anno. Usiamo i valori prima dell’arrotondamento.',T`P\approx ${v1(c,Math.min(k,H),Math.min(k,B),r,s)}\approx ${t(P,2)}`],
    ['Prezzo meno richiesta','Lo scarto è '+e(G)+' per 100 € di nominale. '+(db?'La scelta in B blocca la strada BA.':'Anche BA raggiunge il centro.'),T`G\approx ${a(P)}-${t(A)}\approx ${t(G,2)}`]],
   difesa:'Spiega come cambia il numero di strade aperte verso il centro, quale conflitto segnali e a quale nuovo prezzo invertiresti il parere economico.',
   modello:(da?'Il ramo A si ferma. ':'In A il prestito continua. ')+(db?'Il richiamo in B elimina BA, ma AB raggiunge il centro. ':'In B il prestito continua e il centro ha due ingressi. ')+'Documento il premio e chiedo un controllo indipendente. '+(G>=0?'La proposta passa il solo test di prezzo. A 106 € lo fallirebbe.':'La proposta fallisce il test di prezzo. A 99 € lo passerebbe.')};
 };
 return {id:'percorsi',code:'Ob2',titolo:'Chi arriva alla terza cedola?',tema:'Percorsi e richiamo',
  chiavi:['studio27-II-027.7','mercati-Ob2-8','studio27-II-027.6'],
  obiettivo:'Ricava il prezzo del titolo da tre colonne di tassi. Verificalo ripercorrendo gli incassi e individua i percorsi interrotti dal rimborso.',
  pre:'Un nodo è la situazione in cui ti trovi a una data. Un ramo collega due nodi successivi. La banca presta oggi e incassa interessi ogni anno. L’impresa può restituire il prestito prima, con un prezzo concordato. Il confronto si fa sempre fra somme riferite alla stessa data.',
  previsione:'Velonda può restituire 101 € subito dopo la prima cedola. Se lo fa solo nel ramo basso, la banca riceverà la seconda cedola da entrambe le strade che raggiungono il tasso centrale?',
  intuizione:'Puoi arrivare allo stesso tasso passando per due storie diverse. Se Velonda ha chiuso il prestito nella prima discesa, il tasso può ancora risalire ma la banca non ha più un credito. Nel centro resta solo la strada che prima sale e poi scende.',
  passi,schede:{calcolo:[3,4,5,6],scelta:[1,2],errore:[6,10],inverso:[3,7,9],confronto:[3,6,12,13,14],decisione:[3,5,7,8,14]},
  limite:'Un albero di soli tassi basta se la decisione dipende dallo stato corrente e da diritti ancora identici. Con diritti diversi a seconda della storia servono stati distinti anche a parità di tasso. Ritardi di preavviso, costi e insolvenza sono esclusi. La scelta ottimale vale alle due sole date previste.',
  ponte:'E se conoscessi il prezzo di mercato anziché lo spread? Prova più differenziali finché il prezzo dell’albero coincide con la quotazione.',
  esempio:{c:6,k:101,s:100},leve:[['c','Cedola annua',3,9,1,EUR],['k','Prezzo di richiamo',99,106,1,EUR],['s','Spread',0,200,25,'pb']],
  esperimento:'Alza il prezzo di richiamo da 101 a 104 €. Segui le due strade che portano al centro. Poi riduci K a 99 € e porta la cedola a 9 €. Quanti rami arrivano alla terza cedola?',
  simula,prove:[calcolo('Il conto alla seconda data',8,102,.03,50),calcolo('La ricevuta di novembre',4,103,.055,75),scelta(true),scelta(false),errore(true,7,103),errore(false,4,99),
   inverso('Il tasso del ramo B',7,102,99,101,50,.03),inverso('Il confine sul debito',5,101,98,100,75,.04),
   confronto('La proposta del consorzio',5,101,.03,98,101,101.5),confronto('Il registro dei percorsi',7,102,.04,101.6,103.2,103),
   decisione('Il voto sui tre nodi',7,102,50,.025,.055,.015,97,101,102,103),decisione('La relazione di fine trimestre',5,103,100,.03,.05,.03,96,99,102,101)]
 };
})());

