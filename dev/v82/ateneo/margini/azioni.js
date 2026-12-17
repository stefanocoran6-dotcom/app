moduli86.push((()=>{
 const T=tex84,n=n84,t=x=>t84(x,9),eu=x=>n(x,2)+' €',u=1.25,d=.8;
 const esempio={spot:100,k:105,r:5};
 function albero({spot,k,r},tipo='put',americana=true){
  const R=1+r/100;
  if(!(d<R&&R<u&&spot>0&&k>0)||!['put','call'].includes(tipo))throw Error('Servono prezzi positivi, una put o call e un fattore certo tra i due moltiplicatori.');
  const q=(R-d)/(u-d),livelli=[[],[],[]],segno=tipo==='put'?1:-1;
  for(let i=2;i>=0;i--)for(let j=0;j<=i;j++){
   const s=spot*u**(i-j)*d**j;
   const e=Math.max(0,segno*(k-s)),figli=livelli[i+1];
   const v=i===2?e:(q*figli[j].m+(1-q)*figli[j+1].m)/R;
   const stop=i<2&&americana&&e>v+1e-10;
   livelli[i].push({s,v,m:stop?e:v,e,stop});
  }
  return {p:livelli[0][0].m,q,livelli};
 }
 const passi=[
  ['Un diritto per una sola azione','Il prezzo corrente (spot price) S è il costo di un’azione. Una put ti dà il diritto di venderla a K, il prezzo di esercizio (strike price). Una call ti permette di comprarla a K. Se conviene di più negoziare sul mercato puoi rinunciare. Perciò il valore di esercizio (intrinsic value) E, in euro per azione, ha un minimo di zero. Il premio pagato per acquistare il diritto è un costo distinto.',T`E_{put}=\max(K-S,0),\qquad E_{call}=\max(S-K,0)`],
  ['Leggi le colonne da sinistra','Oggi è la data 0. Ogni ramo dura un anno. L’azione senza dividendi può moltiplicarsi per u in rialzo o d in ribasso. Il pedice U indica un rialzo, D una discesa. I valori nella seconda colonna sono nuovi punti di partenza. Un rialzo seguito da un ribasso e i movimenti in ordine inverso arrivano allo stesso valore. È un albero ricombinante (recombining tree).',T`S_U=S_0u,\quad S_D=S_0d,\quad S_{UU}=S_0u^2,\quad S_{UD}=S_{DU}=S_0ud,\quad S_{DD}=S_0d^2`],
  ['Il confronto con una somma certa','Un euro investito per un anno al tasso effettivo privo di rischio r, in forma decimale, diventa R euro. R è il fattore di capitalizzazione. Se la crescita certa fosse almeno pari al rialzo massimo, potresti vendere l’azione allo scoperto e investire l’incasso, guadagnando in almeno uno stato senza rischiare perdite. Nel caso opposto potresti prendere a prestito e comprare l’azione. Escludiamo queste opportunità di arbitraggio.',T`R=1+r,\qquad d<R<u`],
  ['Da dove vengono i pesi?','Un portafoglio che paga quanto l’azione in entrambi i rami deve avere oggi il prezzo dell’azione. Cerchiamo due pesi positivi che, dopo lo sconto al tasso certo, prezzino sia un euro certo sia l’azione. Il primo vincolo fa sommare i pesi a uno. Nel secondo dividi per S, isola il termine con q e ottieni il peso neutrale al rischio (risk-neutral probability) del rialzo. La frequenza storica dei rialzi è una stima diversa.',T`S=\frac{qSu+(1-q)Sd}{R},\quad R=d+q(u-d),\quad q=\frac{1+r-d}{u-d}`],
  ['Perché funzionano anche per la put?','Con due stati bastano azioni e un conto al tasso certo per riprodurre i due importi futuri X_U e X_D. Sottrai le equazioni dei due rami. Il conto scompare e rimane la quantità di azioni Δ, detta delta. B è quanto investire oggi nel conto. Se B è negativo si prende denaro a prestito. Se Δ è negativo si vende allo scoperto. Il modello permette frazioni di azioni e operazioni senza costi.',T`\Delta=\frac{X_U-X_D}{S(u-d)},\qquad B=\frac{X_D-\Delta Sd}{R}`],
  ['Torna indietro di un solo anno','Il valore di continuazione (continuation value) V è il costo della replica. Sostituisci B e raccogli ΔS. Il coefficiente di X_U diventa il peso q diviso per R. Il risultato è la media dei due valori successivi scontata per un anno. Ai nodi di scadenza parti dal pagamento finale (payoff) E, perché dopo non restano diritti.',T`V=\Delta S+B=\frac{X_D+\Delta S(R-d)}{R}=\frac{qX_U+(1-q)X_D}{1+r}`],
  ['Segui entrambi i percorsi centrali','Un’opzione europea si esercita solo alla scadenza. Applica due volte la media scontata ai pagamenti E della data 2. Il nodo centrale appare in due percorsi distinti. Con pesi identici a ogni passo sommi i due contributi e il termine misto raddoppia. Il prezzo europeo P è in euro oggi. Lo sconto copre due anni.',T`P_{euro}=\frac{q^2E_{UU}+2q(1-q)E_{UD}+(1-q)^2E_{DD}}{(1+r)^2}`],
  ['Il confronto che cambia il cammino','L’opzione americana ammette l’esercizio anche prima della scadenza. Il nostro albero approssima questa libertà confrontando le alternative solo alle date 0, 1 e 2. Nello stesso nodo confronta l’incasso immediato E con V, già scontato a quella data. Per l’europea conservi V prima della scadenza. Per l’americana riporti al nodo precedente il maggiore dei due. In parità scegliamo di aspettare.',T`M_{euro}=V,\qquad M_{amer}=\max(E,V)`],
  ['Non sommare due alternative','Se si esercita alla data 1, il diritto termina in quel ramo. Lo stesso nodo di scadenza può però restare raggiungibile da un altro ramo. A oggi calcola anche l’eventuale esercizio immediato. M_U e M_D sono i valori scelti dopo il primo passo. I due rami hanno pesi di valutazione q e uno meno q.',T`P_{amer}=\max\left(E_0,\frac{qM_U+(1-q)M_D}{1+r}\right)`],
  ['Quanto vale poter scegliere prima?','Confronta opzioni della stessa natura sullo stesso titolo, a condizioni uguali salvo le date di esercizio. Il valore aggiuntivo A è in euro per azione. Non può essere negativo, perché chi possiede l’americana può sempre replicare il comportamento di chi aspetta la scadenza. Un A nullo è possibile.',T`A=P_{amer}-P_{euro}\ge 0`],
  ['Una call senza dividendi','Con un anno residuo il pagamento della call è almeno S finale meno K. Scontando ottieni un limite inferiore di continuazione pari a S meno il valore attuale di K. Per r positivo, quando la call è esercitabile in guadagno, aspettare consente di pagare K più tardi e conservare la protezione dal ribasso. Lo stesso ragionamento vale risalendo l’albero. Dividendi o tassi negativi impongono una nuova verifica.',T`V_{call}\ge S-\frac{K}{1+r}\ge S-K\quad (r\ge 0)`],
  ['Perché una put può fare il contrario','Se entrambe le foglie della put danno un pagamento positivo, la media scontata con un solo anno residuo diventa il valore attuale di K meno S. Incassare subito permette invece di ottenere K senza attendere. Il vantaggio cresce con il tasso. Se la foglia alta finisce sopra K, la possibilità di rinunciare alla vendita rende più preziosa l’attesa.',T`E_{put}-V_{put}=(K-S)-\left(\frac{K}{1+r}-S\right)=K\frac{r}{1+r}`],
  ['Ricostruisci il dato mancante','Conosci il peso di rialzo q? Ricava il tasso dalla relazione per R. Se conosci invece V, il suo valore prima dello sconto è V per R. Sottrai il contributo del ramo alto e dividi per il peso basso. Con l’americana serve la continuazione V. Se si esercita, il valore scelto M può nasconderla.',T`r=d+q(u-d)-1,\qquad X_D=\frac{V(1+r)-qX_U}{1-q}`],
  ['Un parere per il cliente','Se l’americana costa H euro in più, il vantaggio netto G del passaggio è il valore aggiuntivo meno il sovrapprezzo. Per l’acquisto di una sola opzione confronta invece il valore P con il costo complessivo L. Un mandato può richiedere un margine strettamente positivo. Indica eventuali compensi della banca e i limiti del modello.',T`G=P_{amer}-P_{euro}-H,\qquad J=P-L`]
 ];


 const righe=dati=>[['Azione oggi',eu(dati.spot)],['Prezzo di esercizio',eu(dati.k)],['Tasso annuo certo',n(dati.r)+'%'],['Fattori per anno','u = 1,25 e d = 0,80']];
 const contratto=' Due passi annuali, azioni Velonda senza dividendi, tasso effettivo costante, un diritto per azione. Ignora costi e imposte, salvo gli importi espressamente indicati.';
 function calcoli(z,tipo,americana,esteso=true){
  const put=tipo==='put',A=albero(z,tipo,americana),[oggi,rami,foglie]=A.livelli;
  const {spot,k,r}=z,R=1+r/100,rr=t(r/100),q=T`\frac{1+${rr}-0{,}80}{1{,}25-0{,}80}`;
  const fatt=x=>put?T`\max(${k}-${t(x)},0)`:T`\max(${t(x)}-${k},0)`;
  const formula=(a,b)=>T`\frac{${q}\cdot ${t(a)}+\left(1-${q}\right)${t(b)}}{1+${rr}}`;
  const nomi=['UU','UD','DD'],tit=tipo+' '+(americana?'americana':'europea');
  const primo=[
   ['I prezzi dell’azione','Moltiplica una volta per ogni anno. Il centro è raggiungibile in due ordini e il valore dell’azione coincide con quello iniziale.',T`S_U=${spot}\cdot1{,}25=${t(rami[0].s)},\quad S_D=${spot}\cdot0{,}80=${t(rami[1].s)}`],
   ['Tre prezzi finali','Sono prezzi in euro alla data 2. Sono ancora da stabilire i pagamenti dell’opzione.',T`S_{UU}=${spot}\cdot1{,}25^2=${t(foglie[0].s)},\quad S_{UD}=${spot}\cdot1{,}25\cdot0{,}80=${spot},\quad S_{DD}=${spot}\cdot0{,}80^2=${t(foglie[2].s)}`],
   ['Il peso del rialzo','Il fattore certo è '+n(R)+', tra 0,80 e 1,25. Il peso di ribasso è '+n(100*(1-A.q),4)+'%. Mantieni la frazione esatta durante i calcoli.',T`q=${q}\approx ${t(A.q)},\quad 100q\approx ${t84(100*A.q,4)}\%`]
  ];
  const paga=['A scadenza · '+tit,put?'Sottrai il prezzo dell’azione dal prezzo di esercizio. Dove la differenza è negativa, rinuncia alla vendita.':'Sottrai il prezzo di esercizio dal prezzo dell’azione. Se comprare sul mercato costa meno, rinuncia al diritto.',foglie.map((x,i)=>T`E_{${nomi[i]}}=${fatt(x.s)}=${t(x.e)}`).join(T`,\quad `)];
  const nodo=(x,l,a,b)=>{
   const pari=Math.abs(x.v-x.e)<1e-10;
   return [
    ['Attesa · '+l,'Usa i due valori successivi. La media va divisa per '+n(R)+' per ottenere euro alla data di questo nodo.',T`V\approx ${formula(a,b)}\approx ${t(x.v)}`],
    ['Decisione · '+l,(americana?(x.stop?'L’esercizio è migliore. Il contratto si chiude qui.':pari?'Parità. Nel disegno lasciamo aperto il contratto.':'L’attesa vale di più. Mantieni il diritto.'): 'L’europea si può esercitare solo alla scadenza. Conserva il valore di continuazione.')+' Il valore della '+tit+' è '+eu(x.m)+'.',americana?T`M\approx\max\left(${fatt(x.s)},${t(x.v)}\right)\approx ${t(x.m)}`:T`M=V\approx ${t(x.m)}`]
   ];
  };
  return [...esteso?primo:[],paga,...nodo(rami[0],'rialzo al primo anno',foglie[0].m,foglie[1].m),...nodo(rami[1],'ribasso al primo anno',foglie[1].m,foglie[2].m),...nodo(oggi[0],'oggi',rami[0].m,rami[1].m)];
 }
 function europea(z,tipo){
  const A=albero(z,tipo,false),[a,b,c]=A.livelli[2].map(x=>t(x.e)),q=t(A.q);
  return ['Controllo della '+tipo+' europea','I due cammini misti pesano entrambi, anche se il valore finale è lo stesso. Usa il peso esatto e arrotonda solo il risultato in euro. Qui mostriamo al massimo nove decimali nei passaggi.',T`P_{euro}\approx\frac{${q}^2\cdot ${a}+2\cdot ${q}(1-${q})\cdot ${b}+(1-${q})^2\cdot ${c}}{(1+${t(z.r/100)})^2}\approx ${t(A.p)}`];
 }
 const extra=(a,e)=>['Il valore della libertà','La differenza è '+eu(a-e)+' per azione. A parità di clausole aggiungere un diritto non penalizza il compratore.',T`A\approx ${t(a)}-${t(e)}\approx ${t(a-e)}`];
 function simula(z){
  const A=albero(z),E=albero(z,'put',false),C=albero(z,'call'),i=A.livelli[1][1],rad=A.livelli[0][0],q=A.q;
  const costo=z.k/100;
  const lettura=rad.stop?'La put americana viene esercitata subito. I nodi successivi mostrano cosa accadrebbe mantenendola aperta.':i.stop?'Dopo il ribasso, esercitare la put vale '+eu(i.e)+' contro '+eu(i.v)+' di attesa.':Math.abs(i.e-i.v)<1e-10?'Dopo il ribasso i due valori della put coincidono. In questo nodo l’esercizio anticipato non aggiunge nulla.':'Dopo il ribasso l’attesa vale '+eu(i.v)+' e supera gli '+eu(i.e)+' di esercizio.';
  const [a,b]=A.livelli[2].slice(1).map(x=>x.e),delta=(a-b)/(i.s*(u-d)),conto=(b-delta*i.s*d)/(1+z.r/100);
  return {dati:[...righe(z),['Durata','Due anni senza dividendi'],['Sovrapprezzo illustrativo per l’americana',eu(costo)]],
   indicatori:[['Put americana',A.p,'€'],['Put europea',E.p,'€'],['Call americana ed europea',C.p,'€']],
   lettura:lettura+' Oggi la put americana vale '+eu(A.p-E.p)+' in più dell’europea. Per la call i due stili coincidono con queste ipotesi.',
   passaggi:[...calcoli(z,'put',true),europea(z,'put'),extra(A.p,E.p),
    ['Quanto pagare in più?','Con un sovrapprezzo ipotetico di '+eu(costo)+', il vantaggio netto dell’americana è '+eu(A.p-E.p-costo)+'. Il confronto richiede offerte per le stesse scadenze.',T`G\approx ${t(A.p)}-${t(E.p)}-${t(costo)}\approx ${t(A.p-E.p-costo)}`],
    ['Verifica a ritroso · il tasso','Ricostruisci il tasso annuo in percentuale con il peso esatto, qui mostrato fino a nove decimali.',T`100r\approx100\left[0{,}80+${t(q)}(1{,}25-0{,}80)-1\right]\approx ${t(z.r)}\%`],
    ['Verifica a ritroso · la foglia bassa','Nel nodo basso della put usa la continuazione. Se l’esercizio conviene, sostituirla con il valore di esercizio altera la foglia ricostruita.',T`X_D\approx\frac{${t(i.v)}(1+${t(z.r/100)})-${t(q)}\cdot ${t(a)}}{1-${t(q)}}\approx ${t(b)}`],
    ['Replica della continuazione nel nodo basso','Trova le azioni da detenere e il saldo in euro del conto per riprodurre le due foglie della put. Se Δ è negativo, la replica vende azioni allo scoperto.',T`\Delta=\frac{${t(a)}-${t(b)}}{${t(i.s)}(1{,}25-0{,}80)}\approx ${t(delta)},\quad B\approx\frac{${t(b)}-(${t(delta)})\cdot ${t(i.s)}\cdot0{,}80}{1+${t(z.r/100)}}\approx ${t(conto)}`],
    ['Controllo con la replica','Il costo della replica coincide con il valore dell’attesa in euro.',T`V\approx(${t(delta)})\cdot ${t(i.s)}+${t(conto)}\approx ${t(i.v)}`],
    ...calcoli(z,'call',true,false),europea(z,'call'),
    ['Un’offerta per la call','Se il costo complessivo fosse 12 €, il margine del modello in euro sarebbe '+eu(C.p-12)+'. Un margine positivo riguarda il prezzo stimato e non garantisce il guadagno finale.',T`J\approx ${t(C.p)}-12\approx ${t(C.p-12)}`]
   ]};
 }


 const campo=(label,y,h,u='€')=>[label,y,u,h];
 const calcolo=(prima,z)=>{
  const A=albero(z),x=A.livelli[1][1];
  return {tipo:'calcolo',livello:1,titolo:prima?'La vendita al primo controllo':'L’offerta dopo un ribasso',
   caso:'Un fondo ha una put americana. Al primo controllo l’azione è scesa. Valuta il diritto proprio in quel nodo, prima di decidere.'+contratto,dati:righe(z),diagramma:{...z,tipo:'put',americana:true},
   domanda:'Quale peso percentuale ha il rialzo? Quanto valgono l’attesa e la put nel ramo basso alla data 1?',
   numeri:[campo('Peso del rialzo',100*A.q,'Usa il fattore certo e sottrai d prima di dividere per u meno d. Moltiplica infine per 100.','%'),campo('Valore di continuazione',x.v,'Nel ramo basso i due prezzi finali sono quello centrale e quello minimo. Calcola i due pagamenti e scontali di un solo anno.'),campo('Valore della put nel ramo basso',x.m,'Confronta l’attesa già scontata con il diritto di vendere a K subito.')],
   opzioni:[],indizio:'Dopo un primo ribasso puoi ancora risalire al prezzo iniziale. Quali due pagamenti restano possibili?',
   soluzione:calcoli(z,'put',true).slice(0,8),
   difesa:'Per quale motivo il fondo dovrebbe esercitare o aspettare in quel ramo?',
   modello:x.stop?'Esercizio a '+eu(x.e)+' contro '+eu(x.v)+' di attesa. Se il contratto fosse europeo dovrei rinviare la scelta.':'Aspetterei. I '+eu(x.e)+' di esercizio non compensano la rinuncia a un’altra possibile discesa. Uno strike superiore potrebbe rovesciare il confronto.'};
 };
 const scelta=put=>({tipo:'scelta',livello:1,titolo:put?'La data sulla conferma':'Le azioni nel cassetto',
  caso:put?'Una cliente ha una put europea con un anno residuo. Oggi il titolo è sceso sotto lo strike e il broker offre anche un prezzo per riacquistare il contratto sul mercato secondario.':'Un cliente possiede una call americana su Velonda senza dividendi. L’azione vale più dello strike, resta un anno e il tasso è positivo. Si applicano le ipotesi ideali del modello.',
  dati:put?[['Diritto','Vendere il titolo solo alla scadenza'],['Mercato secondario','Vendita del contratto possibile oggi']]:[['Diritto','Comprare il titolo anche oggi'],['Mercato','Nessun costo o vincolo di negoziazione']],
  domanda:put?'Quale azione rispetta la distinzione tra esercizio e negoziazione?':'Quale scelta conserva tutto il valore teorico della call?',
  numeri:[],opzioni:put?[
   ['Può vendere la put e rinunciare al diritto futuro.','Vendere il contratto trasferisce il diritto al compratore. La regola di esercizio rimane invariata.'],
   ['Può consegnare subito l’azione allo strike.','La discesa rende lo strike interessante ma non anticipa la data contrattuale.'],
   ['Deve mantenere la put fino alla scadenza.','Lo stile europeo disciplina l’esercizio. Il mercato secondario del caso permette la vendita.']]:[
   ['Mantenerla e rinviare il pagamento dello strike.','Resta la possibilità di rinunciare se il titolo scende. Inoltre lo strike può maturare interessi fino alla scadenza.'],
   ['Esercitarla per bloccare il valore intrinseco.','Il valore di attesa supera quello intrinseco qui. L’esercizio elimina anche la protezione dal ribasso.'],
   ['Esercitarla perché il tasso è positivo.','Più il denaro rende, più pesa rinunciare subito alla somma necessaria a pagare lo strike.']],
  indizio:put?'Distingui il bene che venderesti nelle due operazioni.':'Chi incassa il prezzo di esercizio di una call?',
  soluzione:[['Il vincolo decisivo',put?'Oggi si può vendere l’opzione a chi la compra sul mercato. La consegna dell’azione allo strike richiede invece di arrivare alla scadenza.':'Il compratore della call dovrebbe pagare lo strike. Il rinvio lascia il capitale disponibile e non fa perdere dividendi dato che qui non ce ne sono.','']],
  difesa:'Quale modifica delle ipotesi richiederebbe un altro controllo?',
  modello:put?'In assenza di mercato secondario potrebbe mancare un acquirente per la put. L’esercizio europeo resterebbe vincolato alla scadenza.':'Se fosse previsto un dividendo imminente, confronterei l’incasso del dividendo tramite acquisto anticipato con il valore dell’attesa.'});
 const errore=(prima,z,p)=>{
  const A=albero(z,'put',false),[a,b,c]=A.livelli[2].map(x=>x.e),err=(p*p*a+2*p*(1-p)*b+(1-p)**2*c)/(1+z.r/100)**2;
  const troppo=err>A.p;
  return {tipo:'errore',livello:2,titolo:prima?'La serie delle primavere':'Il foglio dell’ufficio rischi',
   caso:'Un collega prezza una put europea usando come peso di rialzo in entrambi gli anni la frequenza osservata in passato. Il resto del foglio è corretto.'+contratto,
   dati:[...righe(z),['Frequenza storica del rialzo',n(100*p)+'%']],diagramma:{...z,tipo:'put',americana:false},
   domanda:'Calcola il prezzo europeo coerente con la replica e stabilisci la direzione dell’errore.',
   numeri:[campo('Prezzo corretto',A.p,'Ricava il peso dal tasso certo e dai moltiplicatori. Il pagamento centrale entra attraverso due percorsi. Sconta per due anni.')],
   opzioni:[[troppo?'Il collega sovrastima la put.':'Il collega sottostima la put.',troppo?'La frequenza scelta assegna un peso eccessivo ai ribassi, favorevoli alla put.':'Il collega attribuisce troppo peso ai rialzi, nei quali la put paga meno.'],
    [troppo?'Il collega sottostima la put.':'Il collega sovrastima la put.','Controlla quale ramo favorisce chi ha il diritto di vendere. Il suo pagamento cresce quando l’azione scende.'],
    ['Il prezzo non cambia.','Usare gli stessi importi terminali con pesi diversi ne modifica il valore attuale.']],
   indizio:'Confronta i due pesi di rialzo. A chi giova un rialzo a scadenza, al possessore di una put o di una call?',
   soluzione:[...calcoli(z,'put',false).slice(0,4),europea(z,'put'),['Il foglio da correggere','I pesi storici portano a '+eu(err)+' contro '+eu(A.p)+' del modello di replica.',T`P_{foglio}=\frac{${t(p)}^2\cdot ${t(a)}+2\cdot ${t(p)}(1-${t(p)})\cdot ${t(b)}+(1-${t(p)})^2\cdot ${t(c)}}{(1+${t(z.r/100)})^2}\approx ${t(err)}`]],
   difesa:'Spiega quando i pesi storici potrebbero risultare utili.',
   modello:'Per stimare con quali frequenze il fondo potrebbe incassare uso probabilità previsive motivate. Per replicare il contratto verifico che i pesi riproducano il prezzo dell’azione. I calcoli coinciderebbero se coincidessero i pesi.'};
 };
 function inverso(prima,q,X,V,E){
  const r=d+q*(u-d)-1,Y=(V*(1+r)-q*X)/(1-q),ferma=E>V;
  return {tipo:'inverso',livello:2,titolo:prima?'Il campo cancellato':'Un pagamento senza etichetta',
   caso:'Su un albero di un diritto americano a incassi variabili manca il pagamento finale in caso di discesa. Ti servono il tasso e il flusso per controllare il foglio. Rimane un anno. Le somme sono per un solo contratto. Il modello si basa sullo stesso titolo senza dividendi.',
   dati:[['Fattori azionari','u = 1,25 e d = 0,80'],['Peso neutrale di rialzo',n(100*q)+'%'],['Pagamento se sale',eu(X)],['Continuazione oggi',eu(V)],['Esercizio oggi',eu(E)]],
   domanda:'Ricostruisci il tasso annuo in percentuale e il pagamento del ramo basso. Qual è la scelta di maggior valore oggi?',
   numeri:[campo('Tasso annuo',100*r,'Il fattore certo è la media ponderata dei moltiplicatori. Togli uno prima di esprimerlo in percentuale.','%'),campo('Pagamento basso',Y,'Usa il valore di attesa prima del confronto con l’esercizio. Riportalo alla data finale e dividi la parte residua per il peso basso.')],
   opzioni:[[ferma?'Esercitare oggi.':'Aspettare fino a scadenza.',ferma?'Il diritto immediato supera l’attesa valutata alla stessa data.':'L’attesa vale più dell’importo incassabile subito.'],
    [ferma?'Aspettare fino a scadenza.':'Esercitare oggi.','Confronta le due alternative a oggi. Il pagamento massimo di domani è solo uno dei due esiti.'],
    ['Sospendere il giudizio fino alla stima storica.','Il foglio fornisce già i valori alla stessa data e il peso di valutazione.']],
   indizio:'Ricostruisci prima R. Nell’equazione dell’attesa, quale contributo è già noto?',
   soluzione:[['Il tasso','Usa il peso di rialzo in forma decimale. Il tasso è '+n(100*r)+'% annuo.',T`100r=100[0{,}80+${t(q)}(1{,}25-0{,}80)-1]=${t(100*r)}\%`],
    ['Il pagamento mancante','Il pagamento di '+eu(Y)+' appartiene alla data finale. Oggi confronti '+eu(E)+' di esercizio con '+eu(V)+' di attesa.',T`X_D=\frac{${t(V)}(1+${t(r)})-${t(q)}\cdot ${t(X)}}{1-${t(q)}}\approx ${t(Y)}`]],
   difesa:'Il prezzo americano osservato basterebbe sempre a recuperare il pagamento?',
   modello:'Solo se sapessi che coincide con la continuazione. Quando l’esercizio prevale il prezzo osservato può nascondere più valori di attesa inferiori.'};
 }


 function confronto(prima,z,H){
  const A=albero(z),E=albero(z,'put',false),g=A.p-E.p-H;
  return {tipo:'confronto',livello:3,titolo:prima?'Il costo di uscire prima':'Una clausola nella proposta',
   caso:'Il fondo possiede una put europea. Il gestore può sostituirla con una put americana identica, pagando oggi H in più. Il mandato ammette il cambio solo se il vantaggio teorico netto è strettamente positivo. Chi propone il cambio percepisce un incentivo personale per ogni sostituzione. Il regolamento impone di dichiararlo e di affidare la decisione a un collega indipendente.'+contratto,
   dati:[...righe(z),['Differenza richiesta H',eu(H)],['Rendimento passato del fondo','8%']],diagramma:{...z,tipo:'put',americana:true},
   domanda:'Calcola i due prezzi e il vantaggio netto del cambio. Quale parere invii al collega indipendente?',
   numeri:[campo('Put europea',E.p,'Pesa il nodo centrale due volte e usa lo sconto di due anni.'),campo('Put americana',A.p,'Riparti dalle foglie. Scegli in ciascun nodo, poi ripeti il confronto oggi.'),campo('Vantaggio netto',g,'Sottrai prima il prezzo europeo da quello americano e poi il costo incrementale, senza arrotondare i due prezzi.')],
   opzioni:[[g>0?'Cambio ammissibile. Dichiaro l’incentivo.':'Mantengo l’europea. Dichiaro l’incentivo.',g>0?'La libertà guadagnata vale più del costo del cambio. Il collega indipendente deve poter controllare la proposta.':'Il prezzo della clausola supera il suo valore stimato. Il regolamento continua ad applicarsi anche se il cambio è respinto.'],
    [g>0?'Mantengo l’europea. Dichiaro l’incentivo.':'Cambio ammissibile. Dichiaro l’incentivo.','Verifica se la differenza tra i due prezzi teorici copre davvero H. Il rendimento storico non entra nella replica.'],
    ['Seguo il calcolo e ometto l’incentivo.','Un calcolo documentato non elimina l’interesse personale nella proposta. Il regolamento richiede entrambe le cautele.']],
   indizio:'Confronta il costo di sostituire la put con il solo diritto aggiuntivo. Separa il criterio finanziario dalla procedura.',
   soluzione:[...calcoli(z,'put',true),europea(z,'put'),extra(A.p,E.p),['Il contributo netto','Dopo il prezzo aggiuntivo restano '+eu(g)+' per azione. Serve il controllo indipendente.',T`G\approx ${t(A.p)}-${t(E.p)}-${t(H)}\approx ${t(g)}`]],
   difesa:'Indica la soglia per il cambio e spiega che cosa registrare prima della decisione.',
   modello:'Chiederei una differenza strettamente inferiore al valore aggiuntivo di circa '+n(A.p-E.p,4)+' €. Ai fini del limite userei le cifre complete. Registrerei il compenso del proponente e il controllo del collega. Più date di esercizio potrebbero cambiare la soglia.'};
 }
 function decisione(prima,z,L){
  const C=albero(z,'call'),marg=C.p-L;
  return {tipo:'decisione',livello:3,titolo:prima?'Il preventivo di Banca Riva':'La copertura con una put',
   caso:'Banca Riva valuta per un cliente una call americana per acquistare un’azione Velonda. Una proposta è ammissibile soltanto con un valore di modello superiore al costo totale. Il venditore sostiene che la facoltà anticipata garantisca un guadagno rispetto a una call europea dello stesso strike. Il cliente chiede un giudizio scritto sulla promessa e sul preventivo.'+contratto,
   dati:[...righe(z),['Costo totale per azione',eu(L)],['Obiettivo di prezzo dell’analista','160 € a due anni']],diagramma:{...z,tipo:'call',americana:true},
   domanda:'Valuta la call americana e il margine rispetto al preventivo. Quale nota rispetta il mandato?',
   numeri:[campo('Call americana',C.p,'La call paga la parte positiva del prezzo finale meno lo strike. Usa q, poi sconta a ogni passo e verifica l’eventuale esercizio.'),campo('Margine sul costo',marg,'Sottrai il costo totale dal valore del contratto. L’obiettivo di prezzo non è il payoff della call.')],
   opzioni:[[marg>0?'Ammissibile. Tolgo la promessa di guadagno.':'Fuori limite. Tolgo la promessa di guadagno.',marg>0?'Il margine è positivo. La call europea ha però lo stesso valore nel modello.':'Il costo supera la stima. L’esercizio anticipato non aggiunge valore in questo caso.'],
    [marg>0?'Fuori limite. Tolgo la promessa di guadagno.':'Ammissibile. Tolgo la promessa di guadagno.','Per il limite conta la differenza tra il prezzo del modello e il costo. La coincidenza tra i due stili non decide il segno del margine.'],
    ['Ammissibile. Confermo il guadagno certo.','Nessun diritto garantisce qui un guadagno netto. Se l’azione resta sotto lo strike a scadenza, una call non esercitata termina senza pagamento.']],
   indizio:'Chi ha la call deve anticipare il pagamento dello strike se esercita. Chiediti cosa incasserebbe nel frattempo possedendo il titolo.',
   soluzione:[...calcoli(z,'call',true),europea(z,'call'),['Parere sul prezzo','Il margine è '+eu(marg)+' per diritto. Anche un valore di modello superiore al costo non garantisce il risultato finale.',T`J\approx ${t(C.p)}-${t(L)}\approx ${t(marg)}`]],
   difesa:'Motiva il parere e indica quale informazione nuova chiedere prima di estenderlo ad altre azioni.',
   modello:'Il margine di '+eu(marg)+(marg>0?' soddisfa':' non soddisfa')+' il criterio del cliente. Con tassi positivi e nessun dividendo conservare la call permette di rimandare K. Chiederei se sono previsti dividendi, che possono cambiare la convenienza dell’esercizio. Toglierei la promessa di profitto.'};
 }
 return {id:'azioni',code:'De2',titolo:'Quando vendere le azioni?',tema:'Opzioni su azioni',
  chiavi:['studio-De2-1','mercati-De2-1','studio27-II-032.2','studio-De2-8'],
  obiettivo:'Ricostruisci i prezzi nei sei nodi, calcola il peso di valutazione e difendi il momento in cui conviene esercitare una put. Confronta il risultato con la call.',
  pre:'Un’azione è una quota di un’impresa. Una put consente di venderla a un prezzo concordato. Una call consente di comprarla. Il titolare può rinunciare, mentre la controparte deve rispettare la scelta consentita dal contratto. Confronta sempre importi riferiti alla stessa data.',
  previsione:'Un’azione Velonda da 100 € scende a 80 € dopo un anno. Puoi venderla subito a 105 € con la put americana oppure mantenerla ancora un anno. Il titolo potrà salire del 25% o scendere del 20%. Al tasso certo del 5%, quale scelta pensi valga di più?',
  intuizione:'Vendere subito incassa lo strike in anticipo ma elimina un anno di protezione. Qui anche il rialzo porta l’azione solo a 100 €, sotto lo strike. Rinviare la data di incasso di 105 € ha un costo. Per misurarlo, parti dai pagamenti futuri e torna al nodo della decisione.',
  limite:'Il modello ha due passi, tasso costante, possibilità di prendere a prestito e vendere allo scoperto, nessun dividendo o costo. Un’opzione americana reale può avere molte più date utili. Un divieto di vendita allo scoperto limita la replica. Con R fuori dall’intervallo aperto fra d e u occorre rivedere l’albero. Forzare il peso tra zero e uno nasconderebbe un’incoerenza.',
  ponte:'Sposta la scelta dai titolari delle opzioni azionarie ai sottoscrittori di una protezione sui tassi. Quale variabile cambia a ogni nodo e quando si incassa il pagamento?',
  passi,albero,simula,esempio,
  leve:[['spot','Azione oggi',80,120,5,'€'],['k','Prezzo di esercizio',80,130,5,'€'],['r','Tasso annuo certo',0,10,1,'%']],
  esperimento:'I fattori sono 1,25 e 0,80 per ciascuno dei due anni. Con azione a 100 € e strike a 105 €, porta il tasso dal 5% a zero. Osserva il ramo basso della put. Poi confronta i due stili della call. Il confronto numerico sotto il disegno include sempre tutti e quattro i contratti.',
  schede:{calcolo:[0,1,3,5,7],scelta:[7,10],errore:[0,1,3,6],inverso:[7,12],confronto:[0,1,3,5,6,7,8,9,13],decisione:[0,1,3,5,7,8,10,13]},
  prove:[
   calcolo(true,{spot:96,k:110,r:7}),calcolo(false,{spot:120,k:100,r:4}),scelta(true),scelta(false),
   errore(true,{spot:88,k:95,r:7},.75),errore(false,{spot:110,k:105,r:4},.25),
   inverso(true,.6,3,12,15),inverso(false,.5,4,14,10),
   confronto(true,{spot:104,k:110,r:4},2.2),confronto(false,{spot:112,k:115,r:7},2.2),
   decisione(true,{spot:92,k:95,r:7},14),decisione(false,{spot:116,k:110,r:3},21)
  ]};
})());

