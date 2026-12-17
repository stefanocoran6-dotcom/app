moduli86.push((()=>{
 const T=tex84,n=n84,t=(x,d=9)=>t84(x,d),pc=x=>n(100*x,5)+'%',eu=x=>n(x,2)+' €',E='€';
 const passi=[
  ['Tre pagamenti certi','Banca Riva può comprare tre titoli senza cedola (zero-coupon bonds). Ciascuno rimborserà N euro in una sola data T, fra uno, due o tre anni. Scegliamo la stessa valuta, nessuna insolvenza e nessun costo. Il tasso a pronti (spot rate) z per la scadenza T è annuo effettivo. Un euro investito per T anni cresce di un fattore pari a uno più z, ripetuto T volte. Inverti quel fattore per ottenere Z, il prezzo oggi di un euro certo alla scadenza. P è il prezzo in euro del titolo.',T`Z_T=\frac{1}{(1+z_T)^T},\qquad P_T=N Z_T`],
  ['Quanto rende l’ultimo anno?','Dividi il prezzo di un euro alla data T−1 per quello di un euro alla data T. Ottieni il fattore di crescita per il solo anno fra le due date, implicito nei prezzi di oggi. Togli uno per ricavare il tasso a termine (forward rate) f. Se oggi spendi Z della penultima data per comprare il rimborso finale, ogni euro di quel rimborso costa Z della data finale. Il rapporto dice quanti euro finali ottieni rinunciando a un euro alla penultima data. Un valore di f maggiore dello spot finale è possibile su una curva crescente.',T`1+f_{T-1,T}=\frac{Z_{T-1}}{Z_T},\quad f_{T-1,T}=\frac{(1+z_T)^T}{(1+z_{T-1})^{T-1}}-1`],
  ['Dove inizia il ventaglio','Il tasso breve (short rate) del nodo all’anno i vale per un solo anno, da i a i+1. Il primo è noto e deve riprodurre lo zero annuale. All’anno 1 abbiamo un tasso alto A e uno basso B. All’anno 2, salire e poi scendere porta allo stesso nodo M che si raggiunge scendendo e poi salendo. Si dice che l’albero ricombina. Le due strade possono costare diversamente anche se arrivano allo stesso nodo.',T`r_0=\frac{1}{Z_1}-1=z_1`],
  ['Chi stabilisce la distanza?','Scegliamo una struttura lognormale (lognormal tree) a tassi positivi. La volatilità (volatility) σ misura qui la dispersione annua del logaritmo del tasso breve. I due logaritmi possibili per il passo annuale stanno a più e meno σ dal loro centro, con pesi uguali. Il numero e è la base dei logaritmi naturali, circa 2,71828. Dunque la loro distanza è 2σ. Ritornando ai tassi con l’esponenziale, il rapporto R fra due nodi adiacenti vale e elevato a 2σ. Per stimare σ da due nodi usa il logaritmo naturale ln, che disfa l’esponenziale.',T`R=\frac{r_A}{r_B}=e^{2\sigma},\qquad \sigma=\frac{\ln(r_A/r_B)}{2}`],
  ['Un’incognita per colonna','Fissato R, scegli il tasso più basso x della colonna annuale. Moltiplicalo per R per ogni gradino verso l’alto. In una colonna a tre nodi sono necessari due gradini per arrivare al più alto. Durante la calibrazione (calibration) muovi x e da questo ricalcoli gli altri tassi. Una traslazione della stessa quantità in punti percentuali è tipica di un modello additivo e in generale altera il rapporto.',T`r_B=x,\quad r_M=xR,\quad r_A=xR^2`],
  ['Un euro pagato solo in uno stato','Il prezzo di stato (state price) q è quanto pagheresti oggi per ricevere un euro soltanto se si arriva in quel nodo. All’inizio q vale 1. I due pesi neutrali al rischio (risk-neutral weights) di ogni biforcazione valgono un mezzo per ipotesi e servono alla valutazione. Non misurano le frequenze storiche. Al primo bivio sconta ciascuna metà al tasso iniziale. La somma riproduce il prezzo di un euro sicuro fra un anno.',T`q_{1,A}=q_{1,B}=\frac{1}{2(1+r_0)},\qquad q_{1,A}+q_{1,B}=Z_1`],
  ['Fissa il secondo anno','Per arrivare a due anni devi scontare un euro anche nel secondo periodo. Parti da ciascun q al primo anno e dividi per uno più il tasso breve in quel nodo. L’euro è certo alla seconda scadenza, quindi entrambe le destinazioni pagano e i due pesi successivi si sommano a uno. La somma sui nodi di partenza dà il prezzo del modello F. Cerca x che porti F al fattore osservato Z₂.',T`F_2(x)=\frac{q_{1,A}}{1+xR}+\frac{q_{1,B}}{1+x}=Z_2`],
  ['Ricostruisci il nodo centrale','Al centro arrivano due percorsi distinti. Prendi il contributo di ciascun genitore, moltiplica per la probabilità di scegliere il ramo giusto e sconta al tasso di quel genitore. Sommali. Se il contratto promette N euro solo al centro, il prezzo oggi è N volte q centrale. Usare il solo peso di un mezzo del nodo centrale trascura il costo del tempo.',T`q_{2,M}=\frac{q_{1,A}}{2(1+r_A)}+\frac{q_{1,B}}{2(1+r_B)},\qquad P_M=Nq_{2,M}`],
  ['Controlla i due estremi','Solo due rialzi portano in alto e solo due ribassi in basso. Qui A e B nei denominatori sono ancora i tassi del primo bivio. La somma dei tre prezzi di stato deve dare lo zero a due anni per euro. Ogni esito è stato contato una volta.',T`q_{2,A}=\frac{q_{1,A}}{2(1+r_A)},\quad q_{2,B}=\frac{q_{1,B}}{2(1+r_B)},\quad q_{2,A}+q_{2,M}+q_{2,B}=Z_2`],
  ['Il terzo vincolo','Conserva i tassi già trovati e i prezzi di stato che ne derivano. Adesso x rappresenta il tasso più basso del terzo intervallo. Il nuovo prezzo F₃ per euro si ottiene scontando i tre contributi. Per un rimborso N moltiplica per N tutta la somma. Aumentando x crescono tutti i denominatori e il prezzo scende. Questo permette di capire in quale direzione correggere il tentativo.',T`P_3(x)=N F_3(x)=N\left(\frac{q_{2,A}}{1+xR^2}+\frac{q_{2,M}}{1+xR}+\frac{q_{2,B}}{1+x}\right)`],
  ['Trova un intervallo plausibile','Con x zero tutti i tassi della colonna sono zero e il prezzo per euro è Z della data precedente. Se metti x pari al tasso a termine f, i tassi sono almeno f. Il prezzo non supera quindi il bersaglio. Quando f è positivo, il tasso cercato sta fra questi due estremi L e H. A volatilità nulla tutti i nodi coincidono e il tasso cercato è f.',T`L=0,\qquad H=f_{T-1,T}=\frac{Z_{T-1}}{Z_T}-1`],
  ['Dimezza l’intervallo','La bisezione (bisection) prova il punto medio x. Calcola lo scarto E in euro tra il prezzo ottenuto e la quotazione P di mercato. Se E è positivo, serve un tasso più alto, così x diventa il nuovo limite basso. Se E è negativo, x diventa il nuovo limite alto. Ripeti finché lo scarto è trascurabile. Confronta i prezzi prima dell’arrotondamento.',T`x=\frac{L+H}{2},\qquad E=P_T(x)-P_{\mathrm{mercato}}`],
  ['Ricomponi le cedole','Ora considera un prestito ordinario di durata tre anni. Paga C euro a fine anno e restituisce anche N alla fine del terzo. Comprando flussi certi delle stesse dimensioni sulle tre date, ne replichi esattamente i pagamenti. Qui B indica il prezzo dell’obbligazione. Al posto di ogni Z puoi sommare i prezzi di stato alla relativa scadenza. La lettera j distingue i nodi di quella colonna. Alla stessa curva, senza differenze di credito o costi, il prezzo deve coincidere.',T`B=C Z_1+C Z_2+(N+C)Z_3,\qquad Z_T=\sum_j q_{T,j}`],
  ['Due prezzi sul tavolo','Una tolleranza interna τ può servire a intercettare errori di numerica o dati incoerenti. Confronta la differenza in valore assoluto tra albero e curva, in euro per lo stesso nominale. Se la soglia è superata, controlla prima le date, il metodo di capitalizzazione, le unità e i dati in ingresso. Un prezzo entro la soglia non dimostra che la volatilità sia corretta per un’opzione.',T`D=\left|B_{\mathrm{albero}}-B_{\mathrm{curva}}\right|,\qquad D\le\tau`],
  ['Che cosa hai davvero imparato dai prezzi?','La curva fornisce un vincolo per ogni scadenza. Se scegli una volatilità diversa puoi ricalibrare i livelli per ritrovare gli stessi prezzi dei pagamenti certi. Per mettere alla prova la volatilità servono informazioni ulteriori, per esempio prezzi di opzioni liquide sullo stesso mercato. Una promessa il cui pagamento cambia con il percorso non si valuta sostituendo direttamente le tre somme dei prezzi di stato ai suoi flussi incerti.','']
 ];

 const zcb=(x,i)=>T`\frac{1}{(1+${t(x)})^{${i}}}`;
 const col=(q,s,x)=>T`\left(\frac{${t(q[0])}}{1+${t(x)}\cdot e^{4\cdot ${t(s)}}}+\frac{${t(q[1])}}{1+${t(x)}\cdot e^{2\cdot ${t(s)}}}+\frac{${t(q[2])}}{1+${t(x)}}\right)`;
 const riga=(c,w)=>T`${c}\cdot ${t(w[0])}+${c}\cdot ${t(w[1])}+(100+${c})\cdot ${t(w[2])}`;
 const bond=(c,w)=>c*w[0]+c*w[1]+(100+c)*w[2];
 const somma=a=>a.reduce((x,y)=>x+y,0);
 const simula=({z,sigma})=>{
  const s=sigma/100,spot=[.03,.035,z/100],tree=modello89.calibra(spot,s);
  const {r,q,z:w,passi:iter}=tree;
  const [a,b]=r[1],[A,M,B]=r[2],f=w[1]/w[2]-1,Q=q[2],v=q.slice(1).map(somma);
  const ricava=(j,x)=>T`\frac{${t(q[1][j])}}{2(1+${t(x)})}`;
  const tentativo=(i,j)=>{
   const [l,h,x,y]=iter[i][j],err=(y-w[i])*100;
   const prezzo=i===1?T`\left(\frac{${t(q[1][0])}}{1+${t(x)}\cdot e^{2\cdot ${t(s)}}}+\frac{${t(q[1][1])}}{1+${t(x)}}\right)`:col(Q,s,x);
   return [
    ['Anno '+(i+1)+' · tentativo '+(j+1),'I due estremi sono '+pc(l)+' e '+pc(h)+'. Prendi il centro e mantieni il rapporto fra i tassi.',T`x=\frac{${t(l)}+${t(h)}}{2}\approx ${t(x)}`],
    ['Prezzo meno mercato','Il titolo vale '+n(100*y,5)+' €. '+(Math.abs(err)<1e-8?'Il prezzo coincide già con la quotazione alla precisione mostrata.':err>0?'Prezzo troppo alto. Scarta la metà con i tassi inferiori.':'Prezzo troppo basso. Scarta la metà con i tassi superiori.'),T`E\approx 100\cdot ${prezzo}-100\cdot ${zcb(spot[i],i+1)}\approx ${t(err,6)}`]
   ];
  };
  const passaggi=[
   ...spot.map((x,j)=>['Lo zero a '+(j+1)+(j?' anni':' anno'),'Per 100 € di rimborso spendi '+eu(100*w[j])+'. Useremo i valori completi, anche se le righe mostrano solo alcune cifre.',T`Z_{${j+1}}=${zcb(x,j+1)}\approx ${t(w[j])},\quad P_{${j+1}}=100\cdot ${zcb(x,j+1)}\approx ${t(100*w[j],6)}`]),
   ['Distanza fra i tassi','Una volatilità annua del '+n(sigma)+'% implica un rapporto di '+n(Math.exp(2*s),5)+' per gradino.'+(sigma?' Controllalo in senso inverso con il logaritmo.':' Tutti i nodi di una stessa data hanno lo stesso tasso.'),T`R=e^{2\cdot ${t(s)}}\approx ${t(Math.exp(2*s))},\quad \sigma\approx\frac{\ln(${t(Math.exp(2*s))})}{2}\approx ${t(s)}`],
   ['Parti da oggi','Il primo tasso è il 3% annuo. Ogni ramo riceve metà del prezzo del primo zero per euro.',T`q_{1,A}=q_{1,B}=\frac{1}{2(1+0{,}03)}\approx ${t(q[1][0])}`],
   ['Limite per il primo bivio','Considera il rendimento del solo secondo anno implicito nella curva. Il livello del ramo basso non lo può superare.',T`f_{1,2}=\frac{(1+0{,}035)^2}{1+0{,}03}-1\approx ${t(w[0]/w[1]-1)}`],
   ...tentativo(1,0),
   ['Il tasso che riproduce il biennale','Ripeti la bisezione. Il tasso basso si stabilizza a '+pc(b)+' e il tasso alto a '+pc(a)+'. Controlla che la somma riproduca il prezzo desiderato.',T`r_A\approx ${t(b)}e^{2\cdot ${t(s)}}\approx ${t(a)},\quad F_2\approx\frac{${t(q[1][0])}}{1+${t(a)}}+\frac{${t(q[1][1])}}{1+${t(b)}}\approx ${t(w[1])}`],
   ['Due sentieri, un nodo','Sconta separatamente i due arrivi. Un pagamento di 100 € solo nel nodo centrale vale '+eu(100*Q[1])+' oggi.',T`P_M\approx 100\left(${ricava(0,a)}+${ricava(1,b)}\right)\approx ${t(100*Q[1],5)}`],
   ['Tutti i prezzi di stato a due anni','Il prezzo centrale per euro è '+n(Q[1],8)+'. Sugli estremi ciascun contributo compare una sola volta.',T`q_{2,A}\approx ${ricava(0,a)}\approx ${t(Q[0])},\quad q_{2,B}\approx ${ricava(1,b)}\approx ${t(Q[2])}`],
   ['Il nuovo limite','Il tasso a termine del terzo anno è '+pc(f)+'. Per il ramo basso del nuovo intervallo prova prima la metà di questo tasso.',T`f_{2,3}=\frac{(1+${t(z/100)})^3}{(1+0{,}035)^2}-1\approx ${t(f)}`],
   ...tentativo(2,0),...tentativo(2,1),
   ['Ultima colonna di tassi','Continuando a dimezzare l’intervallo ottieni un tasso basso di '+pc(B)+'. Un gradino porta a '+pc(M)+', due a '+pc(A)+'.',T`r_M\approx ${t(B)}e^{2\cdot ${t(s)}}\approx ${t(M)},\quad r_A\approx ${t(B)}e^{4\cdot ${t(s)}}\approx ${t(A)}`],
   ['Il prezzo di controllo','Il prezzo torna a '+eu(100*w[2])+' per 100 € nominali. Abbiamo usato il tasso di ciascun nodo con il suo prezzo di stato.',T`P_3\approx 100\cdot ${col(Q,s,B)}\approx ${t(100*v[2],6)}`],
   ['Stessa cedola, due vie','Il titolo ordinario paga 5 € a fine anno e rimborsa 100 € all’anno 3. Con la curva, i tre pagamenti valgono '+eu(bond(5,w))+' in totale.',T`B_{\mathrm{curva}}=5\cdot ${zcb(.03,1)}+5\cdot ${zcb(.035,2)}+(100+5)\cdot ${zcb(z/100,3)}\approx ${t(bond(5,w),6)}`],
   ['Il controllo dell’albero','Sostituisci a ogni fattore la somma dei prezzi di stato di quella data. I prezzi coincidono ai centesimi. In un controllo con tolleranza 0,01 € questa prova passa.',T`B_{\mathrm{albero}}\approx ${riga(5,v)}\approx ${t(bond(5,v),6)},\quad D\approx\left|${t(bond(5,v),6)}-${t(bond(5,w),6)}\right|=0`]
  ];
  return {dati:[['Tassi a pronti a uno, due e tre anni','3% · 3,5% · '+pc(z/100)],['Volatilità annua',pc(s)],['Tassi al primo bivio',pc(a)+' e '+pc(b)],['Tassi al secondo bivio',pc(A)+' · '+pc(M)+' · '+pc(B)]],
   indicatori:[['Terzo intervallo · alto',100*A,'%'],['Terzo intervallo · basso',100*B,'%'],['Zero triennale per 100 €',100*v[2],E]],passaggi,
   lettura:(sigma===0?'Senza dispersione, il terzo tasso coincide in ogni stato con il tasso a termine di '+pc(f)+'.':'Il tasso a termine di '+pc(f)+' sta tra i due estremi. Cambiando la volatilità cambiano le distanze e i livelli dei nodi.')+' A curva invariata paghi sempre '+eu(100*w[2])+' per il rimborso di 100 € fra tre anni. Se aumenti il tasso a pronti a tre anni, il prezzo scende.'};
 };

 const calcolo=(titolo,z2,z3)=>{
  const P=100/(1+z3)**3,f=100*((1+z3)**3/(1+z2)**2-1);
  return {tipo:'calcolo',livello:1,titolo,caso:'Banca Riva calibra il terzo intervallo partendo dalla curva a pronti. Lo zero triennale garantisce un solo incasso alla scadenza. Tassi annui effettivi.',
   dati:[['Nominale','100 €'],['Spot a due anni',pc(z2)],['Spot a tre anni',pc(z3)]],
   domanda:'Quanto vale oggi lo zero a tre anni? Qual è il tasso a termine annuo implicito fra il secondo e il terzo anno?',
   indizio:'Per il rendimento dell’ultimo anno confronta i fattori di crescita alle due scadenze. Il prezzo invece richiede lo sconto di tutte e tre le annualità.',
   numeri:[['Prezzo dello zero',P,E,'Usa il tasso triennale per tre periodi sul solo rimborso.'],['Tasso a termine',f,'%','Dividi la crescita triennale per quella biennale, sottrai uno ed esprimi il risultato in percentuale.']],opzioni:[],
   soluzione:[['Lo zero','Tasso positivo e prezzo sotto il nominale. L’intero pagamento è al terzo anno.',T`P_3=\frac{100}{(1+${t(z3)})^3}\approx ${t(P,2)}`],
   ['Il tasso dell’ultimo tratto','Il rendimento implicito è '+(z3>z2?'superiore':'inferiore')+' allo spot triennale. Il terzo anno deve '+(z3>z2?'alzare':'abbassare')+' la crescita annualizzata dei primi due.',T`100f_{2,3}=100\left(\frac{(1+${t(z3)})^3}{(1+${t(z2)})^2}-1\right)\approx ${t(f,2)}`]],
   difesa:'Questo tasso è quello che osserverai fra due anni? Quando coincide con tutti i nodi del terzo intervallo?',
   modello:'È il tasso che collega oggi le due scadenze. A volatilità nulla ogni nodo dell’ultimo intervallo vale '+n(f,2)+'%. Con dispersione positiva possono realizzarsi tassi differenti.'};
 };
 const scelta=ferma=>({tipo:'scelta',livello:1,titolo:ferma?'Le quotazioni delle nove':'Il nuovo campione di opzioni',
  caso:'La tesoreria di Velonda aggiorna un modello lognormale a tre anni. I tre prezzi senza cedola sono confermati. I pesi di valutazione restano uguali.',
  dati:[['Volatilità annua iniziale',ferma?'18%':'12%'],['Nuova volatilità assunta',ferma?'0%':'25%'],['Tassi a termine','Tutti positivi']],
  domanda:ferma?'Che forma deve assumere ciascuna colonna dopo la ricalibrazione?':'Che cosa deve rimanere invariato dopo la ricalibrazione?',
  indizio:'Distingui i dati usati come bersaglio dall’ipotesi che determina la distanza tra i nodi.',
  numeri:[],opzioni:ferma?[
   ['Tassi uguali al tasso a termine del relativo intervallo.','Se i tassi possibili coincidono, il prezzo si replica con un unico fattore di sconto per intervallo.'],
   ['Tassi uguali allo spot della scadenza finale.','Lo spot è una misura dalla data iniziale. Il nodo copre un unico anno e la curva non è necessariamente piatta.'],
   ['Tassi nulli, poiché è nulla la volatilità.','Annullare l’incertezza non annulla il valore del tempo. I tassi a termine restano positivi.']
  ]:[
   ['I prezzi degli zero coupon di riferimento.','L’adeguamento dei livelli serve esattamente a riprodurli.'],
   ['La distanza relativa fra i tassi adiacenti.','Il rapporto cresce con la nuova volatilità.'],
   ['Il prezzo di ogni prestito richiamabile.','L’impresa può rimborsare in stati differenti del nuovo albero. I flussi possono cambiare.']
  ],
  soluzione:[['Leggi il vincolo',ferma?'Il rapporto fra tassi adiacenti è uno. Scontando dallo stesso livello in ogni stato, il rapporto tra i fattori di sconto determina l’unico tasso del periodo.':'La volatilità maggiore allarga il rapporto fra i nodi. Ricalibrare significa determinare livelli compatibili con gli stessi prezzi di mercato.',ferma?T`R=e^{2\cdot0}=1`:T`R_{\mathrm{prima}}=e^{2\cdot0{,}12}\approx1{,}27125,\quad R_{\mathrm{dopo}}=e^{2\cdot0{,}25}\approx1{,}64872`]],
  difesa:'Quale dato ulteriore chiederesti per giudicare la nuova ipotesi?',
  modello:'Chiederei prezzi di opzioni liquide con scadenze e sottostanti pertinenti. Una curva dei soli flussi certi può essere riprodotta con volatilità diverse. Se le opzioni sono illiquide espongo l’incertezza della stima.'});
 const errore=(solo,a,b)=>{
  const valore=100*(.48/(2*(1+a))+.48/(2*(1+b)));
  return {tipo:'errore',livello:2,titolo:solo?'Il controllo di metà anno':'Due righe nel registro',
   caso:'Banca Riva valuta un contratto che paga 100 € alla fine dell’anno 2 solo se si raggiunge il nodo centrale. I due percorsi che vi arrivano ricombinano. Ogni biforcazione ha pesi di valutazione uguali.',
   dati:[['Prezzi di stato all’anno 1','0,48 € per euro in ciascun nodo'],['Tassi annuali dal primo al secondo anno','Alto '+pc(a)+' e basso '+pc(b)],['Metodo proposto',solo?'Conta solo il passaggio dal nodo alto al centro.':'In ciascun nodo del primo anno attribuisci al centro tutto il peso uscente.']],
   domanda:'Qual è il valore corretto oggi? Quale effetto ha il metodo proposto?',
   indizio:'Ogni genitore ha due figli possibili. Il contratto paga in un solo figlio di ciascuno.',
   numeri:[['Prezzo della promessa',valore,E,'I 0,48 € includono già il primo sconto. Da ogni nodo arriva al centro metà del peso, scontata ancora per un anno al tasso di quel nodo.']],
   opzioni:[[solo?'Il metodo sottostima il valore.':'Il metodo sovrastima il valore.',solo?'Il percorso dal basso verso l’alto ha anch’esso un valore positivo.':'Così pagherebbero anche i due estremi, esclusi dal contratto.'],
   [solo?'Il metodo sovrastima il valore.':'Il metodo sottostima il valore.',solo?'Omettere un arrivo che contribuisce positivamente può solo ridurre il prezzo.':'Un peso intero invece di metà aumenta il contributo di entrambi i genitori.'],
   ['Il metodo lascia invariato il prezzo.','I nodi di arrivo possono coincidere ma i contributi di percorso restano distinti e condizionati.']],
   soluzione:[['Raccogli i due contributi','L’incasso è subordinato al percorso. Con tassi positivi il prezzo sta sotto i 48 € ottenuti omettendo il solo sconto del secondo anno.',T`P_M=100\left(\frac{0{,}48}{2(1+${t(a)})}+\frac{0{,}48}{2(1+${t(b)})}\right)\approx ${t(valore,2)}`],
   ['Ricrea l’errore',solo?'Manca tutto il secondo contributo.':'Il prezzo proposto raddoppia quello corretto.',solo?T`P_{\mathrm{proposto}}=100\frac{0{,}48}{2(1+${t(a)})}\approx ${t(24/(1+a),2)}`:T`P_{\mathrm{proposto}}=100\left(\frac{0{,}48}{1+${t(a)}}+\frac{0{,}48}{1+${t(b)}}\right)\approx ${t(2*valore,2)}`]],
   difesa:'Che modifica alla promessa renderebbe sensato il metodo proposto?',
   modello:solo?'Il metodo sarebbe adatto a un contratto che paga solo dopo rialzo e ribasso in quest’ordine. Il percorso inverso non varrebbe più nulla.':'Il metodo prezzerebbe un rimborso incondizionato di 100 € a due anni. Qui proprio i due percorsi estremi sono esclusi.'};
 };
 const inverso=(titolo,a,b,x)=>{
  const sigma=50*Math.log(a/b),alto=x*a/b;
  return {tipo:'inverso',livello:2,titolo,caso:'Un modello lognormale usa passi annuali e pesi di un mezzo. Hai perso il parametro di volatilità. Il registro conserva due tassi adiacenti della stessa colonna. Per una nuova prova imposti il tasso inferiore a un altro livello.',
   dati:[['Tassi annui salvati',n(a)+'% e '+n(b)+'%'],['Nuovo tasso inferiore',n(x)+'%']],
   domanda:'Quale volatilità annua implica la coppia originale? Quale tasso superiore conserva quella volatilità?',
   indizio:'Calcola prima quante volte il tasso alto contiene il basso. Mantieni quel numero anche per la seconda coppia.',
   numeri:[['Volatilità annua',sigma,'%','Usa il logaritmo naturale del rapporto fra i tassi, poi dividi per due. Converti in percentuale.'],['Nuovo tasso superiore',alto,'%','Moltiplica il nuovo tasso basso per il rapporto originale. Usare lo stesso spostamento assoluto non conserva la dispersione relativa.']],opzioni:[],
   soluzione:[['Recupera la volatilità','Il rapporto è privo di unità. I fattori di conversione percentuale si annullano.',T`100\sigma=100\frac{\ln(${a}/${b})}{2}\approx ${t(sigma,2)}`],
   ['Mantieni la proporzione','Il nuovo tasso alto è '+n(alto)+'% annuo. Questa è una prova di distanza, ancora da verificare sui prezzi.',T`100r_A=${t(x)}\cdot\frac{${a}}{${b}}=${t(alto)}`]],
   difesa:'La coppia ricostruita garantisce di aver calibrato questa scadenza?',
   modello:'La coppia conserva la volatilità prevista, ma il livello va regolato sul prezzo dello zero. Cambiando durata del passo cambierebbe anche la relazione tra dispersione e volatilità annua.'};
 };

 const confronto=(primo,q,s,l,h,m)=>{
  const x=(l+h)/2,prezzo=v=>100*somma(q.map((a,j)=>a/(1+v*Math.exp(2*(2-j)*s)))),P=prezzo(x),err=P-m;
  return {tipo:'confronto',livello:3,titolo:primo?'Il prezzo all’apertura':'Il verbale di calibrazione',
   caso:'Stai controllando la calibrazione del terzo intervallo di Banca Riva. Le colonne precedenti sono confermate. La volatilità qui indicata è quella che determina i rapporti tra i tassi dell’ultima colonna. Il tasso più basso è compreso fra L e H. Le due estremità producono prezzi ai lati opposti della quotazione.',
   dati:[['Prezzi di stato a due anni, dall’alto al basso',q.map(v=>n(v)).join(' · ')+' € per euro'],['Volatilità annua',pc(s)],['Intervallo iniziale',pc(l)+' – '+pc(h)],['Zero triennale',eu(m)+' per 100 € di rimborso'],['Cedola di un altro titolo',primo?'7%':'3%']],
   domanda:'Valuta lo zero nel punto medio. Calcola lo scarto con segno rispetto al mercato. Quale intervallo tieni per il prossimo passo?',
   indizio:'Se tutti i tassi dell’ultimo anno salissero insieme, il valore attuale del rimborso crescerebbe o diminuirebbe?',
   numeri:[['Valore al punto medio',P,E,'Procedi dall’alto al basso. Applica due volte il rapporto al primo tasso, una al secondo e nessuna al terzo. I prezzi di stato incorporano già i primi due anni.'],['Scarto del modello',err,E,'Sottrai il prezzo di mercato da quello del modello. Mantieni il segno e scarta la cedola estranea.']],
   opzioni:[[primo?pc(x)+' – '+pc(h):pc(l)+' – '+pc(x),primo?'Il prezzo risulta eccessivo. Tassi più alti lo avvicinano al mercato.':'Il prezzo è insufficiente. Tassi più bassi aumentano il valore dei flussi.'],
   [primo?pc(l)+' – '+pc(x):pc(x)+' – '+pc(h),'La relazione tra livello dei tassi e prezzo è decrescente. Questa metà allontana dal bersaglio.'],
   ['Mantieni i limiti e varia la volatilità.','Il parametro di dispersione è vincolato dal mandato. Cambiarlo sposta il problema invece di risolverlo.']],
   soluzione:[['Trova il tasso più basso del tentativo','Il punto medio è '+pc(x)+' annuo. Tutti gli altri tassi della colonna derivano da questo.',T`x=\frac{${t(l)}+${t(h)}}{2}=${t(x)}`],
   ['Tre stati per un pagamento','Il rimborso certo richiede di sommare tutti i contributi. Nessuna cedola va aggiunta.',T`P_3=100\cdot ${col(q,s,x)}\approx ${t(P,2)}`],
   ['Confronto con il prezzo richiesto','Lo scarto di '+eu(err)+' orienta la prossima iterazione.',T`E=100\cdot ${col(q,s,x)}-${t(m)}\approx ${t(err,2)}`]],
   difesa:'Spiega perché lasci ferme le altre colonne. Se il mercato quotasse '+eu(primo?m+1:m-1)+', come cambieresti la ricerca?',
   modello:'Le altre colonne riproducono gli zeri più brevi. Il tasso del terzo anno non sconta quei pagamenti. Con la nuova quotazione il segno cambierebbe. Controllerei che i prezzi estremi la racchiudano ancora e proverei la metà '+(primo?'inferiore.':'superiore.')};
 };
 const decisione=(primo,c,z,v)=>{
  const P=bond(c,z),A=bond(c,v),D=Math.abs(P-A);
  return {tipo:'decisione',livello:3,titolo:primo?'La firma sul collaudo':'Il secondo fornitore',
   caso:'Banca Riva collauda un albero su un titolo con tre cedole annuali e rimborso finale di 100 €. Pagamenti certi, stessa data, nessun costo. Il mandato accetta uno scarto assoluto massimo di 0,02 € per titolo. Il fornitore riceve un premio se passa il controllo e chiede anche la validazione della volatilità per le opzioni. Devi riferire l’incentivo al comitato.',
   dati:[['Cedola annua',eu(c)],['Fattori di mercato a 1, 2 e 3 anni',z.map(x=>n(x)).join(' · ')],['Somme dei prezzi di stato alle stesse date',v.map(x=>n(x)).join(' · ')],['Volatilità proposta',primo?'15%':'22%'],['Premio al fornitore',primo?'3800 €':'5200 €']],
   domanda:'Quanto vale il titolo secondo la curva e secondo l’albero? Calcola anche lo scarto assoluto. Quale verbale rispetta il mandato?',
   indizio:'Tratta ogni euro certo alla sua data. Valuta prima il test sul titolo e poi ciò che tale test consente di affermare sulla dispersione.',
   numeri:[['Prezzo da curva',P,E,'Sconta separatamente le tre cedole. Il capitale rientra insieme all’ultima.'],['Prezzo da albero',A,E,'Ogni somma di prezzi di stato è già il valore odierno di un euro certo. Usa i valori della seconda serie.'],['Scarto assoluto',D,E,'Calcola la distanza fra i due prezzi pieni prima di arrotondarli.']],
   opzioni:[[primo?'Respingo il test. Segnalo l’incentivo e chiedo verifiche separate.':'Accetto il solo test sui flussi certi e segnalo l’incentivo.',primo?'Lo scarto supera la soglia. Controlla prima la replica, poi la volatilità su strumenti adatti.':'Lo scarto è tollerato. Per la volatilità serve un test che dipenda dalla dispersione dei tassi.'],
   [primo?'Accetto il test sui flussi certi perché le prime due date coincidono.':'Respingo il test perché le somme non coincidono alla terza data.',primo?'L’ultimo pagamento include il capitale. Proprio la terza data pesa molto sul prezzo.':'La differenza esiste ma resta entro il limite esplicito, da documentare.'],
   ['Certifico anche la volatilità e tralascio il premio del fornitore.','Il test esamina incassi certi. Non identifica la volatilità e non elimina l’obbligo di indicare l’incentivo.']],
   soluzione:[['Curva di riferimento','Le tre cedole sono uguali. Solo l’ultima data comprende il rimborso.',T`B_{\mathrm{curva}}=${riga(c,z)}=${t(P,5)}`],
   ['Replica con i prezzi di stato','Sostituisci i tre fattori. Il premio commerciale è estraneo al contratto.',T`B_{\mathrm{albero}}=${riga(c,v)}=${t(A,5)}`],
   ['Applica il mandato','Lo scarto è '+n(D,5)+' €, '+(primo?'oltre':'entro')+' il limite di 0,02 €.',T`D=\left|${t(A,5)}-${t(P,5)}\right|=${t(D,5)}`]],
   difesa:'Motiva il verbale. Indica una soglia che cambierebbe il giudizio numerico e un controllo utile prima di prezzare il diritto di Velonda.',
   modello:'Rendo visibile il premio del fornitore. '+(primo?'Con un limite di 0,15 € il test passerebbe.':'Con un limite di 0,005 € il test fallirebbe.')+' In entrambi i casi verifico separatamente la volatilità con opzioni comparabili e prezzi indipendenti prima di usare il modello su pagamenti incerti.'};
 };
 return {id:'calibra',code:'Ob2',titolo:'Tre scadenze, un solo albero',tema:'Calibrazione',chiavi:['studio-Ob2-2','studio27-II-027.4','studio27-II-027.6','studio27-II-027.7','finale-Ob2'],
  obiettivo:'Ricava i tassi di un albero da tre prezzi, verifica un passo di bisezione e giudica se il collaudo basta per usare il modello.',
  pre:'Un tasso annuo del 3% significa 3 € per 100 € in un anno. Nelle formule scrivilo come 0,03. Per risalire al prezzo di oggi dividi il pagamento futuro per il fattore di crescita. Il tempo zero è oggi.',
  previsione:'Banca Riva e il consulente di Velonda usano gli stessi tre prezzi di mercato ma ipotizzano volatilità diverse. Se entrambi calibrano correttamente l’albero, possono ottenere prezzi diversi per lo stesso titolo a cedole certe?',
  intuizione:'Acquista separatamente i rimborsi che ti servono per ricostruire ogni cedola e il capitale. Se i due alberi riproducono quei prezzi, anche il costo del pacchetto deve coincidere. In caso contrario si potrebbe acquistare il pacchetto più economico e vendere quello più caro ricevendo un guadagno immediato. I pagamenti futuri si annullerebbero, assumendo acquisto e vendita senza vincoli. La dispersione dei tassi acquista importanza quando il contratto può cambiare i pagamenti.',
  passi,schede:{calcolo:[0,1],errore:[5,7],inverso:[3,4],confronto:[3,4,9,11],decisione:[12,13]},
  limite:'Una curva può richiedere un tasso a termine negativo. In tal caso la famiglia lognormale positiva non può replicare quella scadenza. Fermati, verifica le quotazioni e valuta una struttura additiva che ammetta tassi negativi. I pesi di un mezzo e il passo annuale sono scelte di questo laboratorio.',
  esempio:{z:4,sigma:20},leve:[['z','Tasso a pronti a tre anni',3.25,5.5,.25,'%'],['sigma','Volatilità annua',0,40,5,'%']],
  esperimento:'I primi due tassi a pronti restano 3% e 3,5%. Porta la volatilità dal 20% a zero e osserva i tre nodi dell’ultimo intervallo. Poi rialzala al 40%. Controlla il prezzo del rimborso. Infine cambia soltanto lo spot triennale.',
  simula,ponte:'Se Velonda può scegliere tra due date di rimborso anticipato, come usi i tassi appena trovati per decidere quali pagamenti restano?',
  prove:[calcolo('Tre anni in un solo incasso',.025,.036),calcolo('Il tratto finale della curva',.052,.041),scelta(true),scelta(false),errore(true,.06,.04),errore(false,.09,.03),inverso('I nodi del mattino',8,4,3),inverso('Il nuovo livello del ramo',6,2,2.5),confronto(true,[.23,.465,.235],.20,.02,.04,88.4),confronto(false,[.22,.45,.23],.15,.02,.06,85.9),decisione(true,4,[.96,.925,.89],[.96,.925,.889]),decisione(false,6,[.97,.94,.90],[.97,.94,.9001])]};
})());

