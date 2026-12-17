moduli86.push((()=>{
 const f=tex84,n=n84,t=t84,p=par84,eur=x=>n(x,2)+' €',pc=x=>n(100*x,2)+'%';
 const eq=(x,u='')=>(Math.abs(x*100-Math.round(x*100))<1e-6?'=':f`\approx `)+t(x,2)+u;
 const passi=[
  ['Due impegni, un capitale di riferimento','Banca Riva finanzia Velonda. Paga interessi variabili sulla propria raccolta ma incassa un fisso sulle bici finanziate. Se il primo tasso sale, il margine si comprime. Con uno scambio di tassi (interest rate swap, IRS) può ricevere interessi variabili e pagarne di fissi a una controparte. In questa versione semplice (plain vanilla) in euro il nozionale N è la base del calcolo. Le due parti si scambiano interessi, senza prestarsi N.',''],
  ['L’orologio del contratto','Ogni serie di pagamenti si chiama gamba (leg). Qui il tasso fisso K rimane uguale. All’inizio del periodo i si determina il variabile Rᵢ (fixing), valido fino alla revisione successiva (reset). Il pagamento è alla fine. Usa tassi annui in decimali e la frazione di anno αᵢ prevista dal contratto. Con giorni effettivi su 360 (Actual/360), gᵢ giorni valgono gᵢ diviso 360 anni. Un punto base (basis point, pb) vale 0,0001 in decimali.',f`\alpha_i=\frac{g_i}{360},\qquad I_{f,i}=NK\alpha_i,\quad I_{v,i}=NR_i\alpha_i`],
  ['Scrivi il nome di chi incassa','Guarda il conto dal lato di chi paga fisso (payer). Il regolamento netto Xᵢ (net settlement) è la differenza tra l’importo variabile incassato e quello fisso pagato, in euro. Le date e frazioni coincidono. Chi riceve il fisso (receiver) ha il segno opposto. Con tassi uguali il saldo è zero. Una nuova quotazione dopo la rilevazione non modifica la rata già determinata.',f`X_i=N\alpha_i(R_i-K),\qquad X_{r,i}=N\alpha_i(K-R_i)=-X_i`],
  ['Combina debito e derivato','Sul debito B si paga l’indice L più un margine fisso s (spread). Sottrai al costo il saldo ricevuto pagando fisso nello swap. Con stesso indice, stesse date e B uguale a N il costo netto C si stabilizza a K più il margine, per la frazione di anno. Per stabilizzare un ricavo variabile fai il contrario, paghi l’indice che incassi e ricevi fisso.',f`C=B\alpha(L+s)-N\alpha(R-K),\quad C_{B=N,\,L=R}=B\alpha(K+s)`],
  ['Metti le rate sulla stessa data','Un euro lontano e uno domani impegnano somme diverse oggi. Il fattore di sconto Dᵢ (discount factor) è il valore odierno di un euro dovuto alla data i. Con tasso a pronti zᵢ (spot rate) composto annualmente e tᵢ anni residui, investi Dᵢ per arrivare a uno. D₀ vale uno alla data di valutazione.',f`D_i(1+z_i)^{t_i}=1,\qquad D_i=\frac{1}{(1+z_i)^{t_i}}`],
  ['Il prezzo implicito del secondo periodo','Se un’unica curva serve sia per scontare sia per stimare l’indice, investire un euro dalla data precedente alla successiva deve essere coerente con i due prezzi di oggi. Dividili, togli il capitale e annualizza. Ottieni il tasso a termine Fᵢ (forward rate) per quel periodo. È un tasso implicito, la rilevazione futura può essere diversa.',f`1+\alpha_iF_i=\frac{D_{i-1}}{D_i},\qquad F_i=\frac{D_{i-1}/D_i-1}{\alpha_i}`],
  ['Quanto pesa un punto di fisso?','Considera n pagamenti residui. Ogni euro di nozionale genera K volte la frazione di anno a ogni data. Scontando e sommando ottieni il valore attuale della gamba fissa P_f in euro. La somma A (swap annuity) misura quanti anni di pagamenti pesano oggi. Se K varia di un punto base a curva ferma, P_f cambia di NA diviso diecimila.',f`A=\sum_{i=1}^{n}\alpha_iD_i,\qquad P_f=NKA`],
  ['Ricostruisci la gamba variabile','Ogni tasso implicito si applica al periodo corrispondente. Moltiplica per la durata e il nozionale, poi sconta. Il valore P_v in euro somma i contributi. Un contratto a termine per ogni intervallo può replicare i differenziali se regola alla stessa data finale e usa lo stesso fisso K. Presi singolarmente, contratti nuovi alla pari avrebbero invece i diversi tassi Fᵢ.',f`P_v=N\sum_{i=1}^{n}\alpha_iD_i F_i`],
  ['Perché resta solo l’ultimo sconto','Alla partenza o subito dopo il pagamento e il reset, con indice coerente con la stessa curva e senza maggiorazioni, sostituisci Fᵢ nella formula. Ogni periodo pesa la differenza tra due fattori consecutivi. I termini intermedi si cancellano. Nessuno scambia il nozionale. È un’identità tra prezzi.',f`\alpha_iD_iF_i=D_{i-1}-D_i,\quad P_v=N\sum_{i=1}^{n}(D_{i-1}-D_i)=N(1-D_n)`],
  ['Un fisso che mette d’accordo le parti','Il tasso alla pari S (par swap rate) rende uguali le due gambe, quindi il valore iniziale è zero senza anticipi. Risolvi per S dividendo P_v per NA. È una media dei tassi impliciti con pesi positivi αᵢDᵢ. Deve stare tra il minimo e il massimo. Con una sola curva puoi sostituire il numeratore come nel passaggio precedente.',f`S=\frac{P_v}{NA}=\frac{\sum_{i=1}^{n}\alpha_iD_iF_i}{\sum_{i=1}^{n}\alpha_iD_i},\qquad S_{unica}=\frac{1-D_n}{A}`],
  ['Quanto vale oggi il vecchio contratto?','Il fisso K della firma resta quello. Lo swap equivalente oggi partirebbe a S per le sole date residue. Il valore corrente V di chi paga K è la gamba ricevuta meno quella pagata. Se S supera K, pagare il vecchio fisso è vantaggioso. Un saldo negativo alla prossima data può convivere con un valore totale positivo. Il valore è una stima economica in euro, separata dalla cassa della prossima rata.',f`V=P_v-P_f=NA(S-K),\qquad V_r=-V`],
  ['La firma mancante','Conosci V dal lato di chi paga fisso, il nozionale e la curva. Sposta NA volte K a sinistra e V a destra, poi dividi per NA. Ottieni il fisso contrattuale in decimali. Per un valore riferito a chi riceve fisso devi prima cambiarne il segno.',f`K=\frac{P_v-V}{NA}=S-\frac{V}{NA}`],
  ['Quando servono due curve','Se per stimare l’indice si usa una curva di proiezione e per scontare una curva diversa, usa i tassi a termine della prima e i fattori della seconda. Con due pagamenti annuali e frazioni unitarie il valore si calcola così. Il solo ultimo fattore può perfino suggerire il segno sbagliato. Tra due reset, una rata già fissata entra con il suo tasso noto al posto del tasso implicito.',f`V=N\left[D_1(F_1-K)+D_2(F_2-K)\right]`],
  ['Che rischio resta?','Con indici diversi il costo dipende da come si muovono entrambi. È il rischio di base (basis risk). Mantieni costanti nozionali, margine e fisso. Sottrai il costo di partenza a quello dello scenario per il prossimo periodo da fissare. ΔL è il cambiamento dell’indice del debito, ΔR quello dello swap. Un aumento del costo è positivo e penalizza il margine della banca.',f`\Delta C=\alpha(B\Delta L-N\Delta R)`],
  ['Una copertura da difendere','Per azzerare la variazione di costo in un solo scenario, se ΔR è diverso da zero, isola N. Se N richiesto supera il debito, il mandato può impedirlo. Per confrontare due proposte scegli il criterio prima di vedere i risultati. Un obiettivo di stabilità confronta le variazioni in valore assoluto. Un costo in calo può segnalare un’esposizione che ha cambiato segno. Dichiara eventuali incentivi a proporre contratti più grandi.',f`N^*=B\frac{\Delta L}{\Delta R},\qquad \Delta R\neq 0`]
 ];
 const unico='Una sola curva, nozionale costante, due anni residui con pagamenti annuali e frazioni unitarie. Valuta subito dopo il pagamento e il reset, senza costi, maggiorazioni sull’indice né rischio di credito.';
 function simula({d,k,q}){
  const a=.97,b=d/100,K=k/100,B=1000000,N=B*q/100,F=1/a-1,G=a/b-1,A=a+b,S=(1-b)/A,V=N*(1-b-K*A),X=N*(F-K),C=B*(F+.006)-X,dc=B*.012-N*.015;
  const segno=Math.abs(V)<.000001?'Il contratto è alla pari.':V>0?'Il fisso contrattuale è sotto il tasso alla pari. Pagare fisso ha valore positivo.':'Il fisso contrattuale supera il tasso alla pari. Pagare fisso ha valore negativo.';
  return {
   dati:[['Swap esistente',unico],['Posizione della banca','Paga '+pc(K)+' fisso e riceve variabile su '+eur(N)+'.'],['Sconto','D₁ = 0,97 e D₂ = '+n(b)+'.'],['Raccolta','Un milione di euro al medesimo indice più 60 pb, date allineate.'],['Prova separata','Per il prossimo anno da fissare immagina invece due indici diversi. L’indice del debito sale di 120 pb e quello dello swap di 150 pb.']],
   indicatori:[['Prima rata netta dello swap',X,'€'],['Nuovo tasso alla pari',100*S,'%'],['Valore per chi paga fisso',V,'€'],['Variazione di costo con indici diversi',dc,'€']],
   lettura:segno+' '+(V*X<0?'La rata più vicina e il valore complessivo hanno segno opposto. La seconda rata attesa pesa abbastanza da ribaltare il saldo.':'Controlla se il valore cambierebbe segno al variare del fisso.')+' '+(Math.abs(dc)<1e-6?'Con indici diversi la copertura compensa esattamente questo scenario.':dc>0?'Nel test a due indici il costo aumenta.':'Nel test a due indici l’incasso aggiuntivo supera l’aumento del costo.'),
   passaggi:[
    ['Un periodo breve, a parte','Prima di usare il contratto annuale, immagina di ricevere il 3% fisso e pagare l’indice al 2,4% su 600.000 € per 75 giorni su 360. Il differenziale annuo è positivo. Incassi solo la parte dei 75 giorni, cioè 750 €.',f`X_r=600000\cdot\frac{75}{360}(0{,}03-0{,}024)=750`],
    ['Dai prezzi ai tassi','Il primo tasso è già fissato al reset. Il secondo è implicito. Controlla che il tasso alla pari si trovi fra i due.',f`F_1=\left(\frac{1}{0{,}97}-1\right)${eq(100*F,'\\%')},\quad F_2=\left(\frac{0{,}97}{${t(b)}}-1\right)${eq(100*G,'\\%')}`],
    ['Il saldo del primo anno','Usa il rapporto esatto. Un risultato negativo è un pagamento della banca.',f`X_1=${N}\cdot 1\left(\frac{1}{0{,}97}-1-${t(K)}\right)${eq(X)}`],
    ['Costo netto della raccolta','Il prestito di un milione resta soggetto al margine di 60 punti base. Un saldo positivo dello swap riduce la spesa annua.',f`C=1000000\left(\frac{1}{0{,}97}-1+0{,}006\right)-${N}\left(\frac{1}{0{,}97}-1-${t(K)}\right)${eq(C)}`],
    ['Le due scadenze','La somma dei fattori pesa i pagamenti fissi. Le due differenze tra prezzi ricostruiscono la gamba variabile.',f`A=1\cdot0{,}97+1\cdot${t(b)}=${t(A)},\quad P_v=${N}[(1-0{,}97)+(0{,}97-${t(b)})]=${t(N*(1-b))}`],
    ['Tasso equo','Dividi la gamba variabile per il nozionale e il peso delle date. Moltiplica per cento per la percentuale.',f`S=\frac{1-${t(b)}}{0{,}97+${t(b)}}${eq(100*S,'\\%')}`],
    ['Valore ora','Al valore della gamba variabile sottrai le due rate fisse scontate. Il risultato è in euro.',f`V=${N}\left[(1-${t(b)})-${t(K)}(0{,}97+${t(b)})\right]=${t(V,2)}`],
    ['Ricostruisci la firma','Risalendo dal valore al tasso devi ritrovare il fisso scelto nel cursore.',f`K=\frac{${N}(1-${t(b)})-${p(V)}}{${N}(0{,}97+${t(b)})}${eq(k,'\\%')}`],
    ['Due curve, esempio distinto','Se un altro indice proietta 3% e 4% annui e i fattori di sconto restano quelli indicati, cambia il valore. Ricostruisci le rate una per una.',f`V=${N}\left[0{,}97(0{,}03-${t(K)})+${t(b)}(0{,}04-${t(K)})\right]=${t(N*(a*(.03-K)+b*(.04-K)),2)}`],
    ['La prova sul costo','In questo stress separato un contratto da 800.000 € annullerebbe la variazione ipotizzata per un anno. L’esito in euro va ricontrollato con scenari diversi.',f`\Delta C=1(1000000\cdot0{,}012-${N}\cdot0{,}015)=${t(dc)},\quad N^*=1000000\frac{0{,}012}{0{,}015}=800000`]
   ]
  };
 }

 const calcolo=(N,g,K,R,r)=>{
  const x=N*(g/360)*(r?K-R:R-K);
  return {tipo:'calcolo',livello:1,titolo:r?'Il pagamento di metà anno':'Il primo trimestre del prestito',
   caso:'Un contratto in euro prevede due gambe con date identiche, interessi semplici e un solo saldo netto. La cedola variabile si fissa all’inizio e si paga alla fine del periodo. '+(r?'Banca Riva riceve fisso e paga variabile.':'Banca Riva paga fisso e riceve variabile.'),
   dati:[['Nozionale',eur(N)],['Giorni effettivi',g+' su 360'],['Fisso annuo',pc(K)],['Indice all’inizio del periodo',pc(R)],['Indice oggi, alla fine',r?'2,8%':'2,2%']],
   domanda:'Qual è il saldo dello swap per la banca in euro a fine periodo? Usa un segno negativo per un esborso.',
   indizio:'Scrivi prima il tasso incassato e controlla la data della rilevazione.',
   numeri:[['Saldo netto',x,'€','Usa il tasso fissato in anticipo e moltiplica la differenza annua per i giorni effettivi divisi per 360.']],opzioni:[],
   soluzione:[['Interessi delle due gambe','Entrambi gli importi sono in euro. La quotazione odierna non sostituisce il tasso osservato all’inizio.',f`I_f=${N}\cdot${t(K)}\cdot\frac{${g}}{360}${eq(N*K*g/360)},\quad I_v=${N}\cdot${t(R)}\cdot\frac{${g}}{360}${eq(N*R*g/360)}`],
   ['Incasso meno pagamento','Banca Riva '+(r?'versa ':'riceve ')+eur(Math.abs(x))+'. La controparte registra l’opposto.',f`X${r?'_r':''}=${N}\cdot\frac{${g}}{360}(${t(r?K:R)}-${t(r?R:K)})${eq(x)}`]],
   difesa:'Perché scarti una delle due osservazioni? Che cosa potrebbe cambiare il segno?',
   modello:'Il contratto usa il valore di inizio periodo. La rilevazione finale potrebbe incidere sulla rata successiva. Invertendo il lato dello swap si inverte il saldo.'};
 };
 const scelta=b=>({tipo:'scelta',livello:1,titolo:b?'La raccolta per lo stabilimento':'Una linea alla rete di negozi',
  caso:b?'Banca Riva paga un indice più un margine sulla raccolta e incassa fisso dal finanziamento a Velonda. Vuole stabilizzare il costo della raccolta.':'Banca Riva incassa un indice più un margine dai prestiti ai negozi. La raccolta è fissa. Vuole stabilizzare il ricavo dei prestiti.',
  dati:[['Contratti','Saldo costante, nessun minimo né massimo. Stesse date e stesso indice X nello swap.'],['Obiettivo','Eliminare la sensibilità a X per tutto il capitale e per tutta la durata.']],
  domanda:'Quale swap affianchi alla posizione della banca?',indizio:'Cerca una gamba che annulli esattamente il flusso legato a X.',numeri:[],
  opzioni:[b?['Pagare fisso e ricevere X su tutto il saldo','L’incasso di X compensa il costo variabile. Restano fisso e margine.']:['Ricevere fisso e pagare X su tutto il saldo','Il pagamento di X cancella il ricavo variabile. Restano fisso e margine.'],
  b?['Ricevere fisso e pagare X su tutto il saldo','Pagheresti X due volte, sulla raccolta e sullo swap.']:['Pagare fisso e ricevere X su tutto il saldo','Riceveresti X due volte, sullo swap e sui prestiti.'],
  [b?'Ricevere X e pagare fisso su metà saldo':'Pagare X e ricevere fisso su metà saldo','La direzione è corretta ma rimane variabile metà del saldo.']],
  soluzione:[['Segui la parte variabile',b?'Ogni euro di interessi aggiuntivi su X esce dalla banca e rientra attraverso lo swap.':'Ogni euro di interessi aggiuntivi su X entra nella banca e riesce attraverso lo swap.','']],
  difesa:'Quali controlli prima della firma potrebbero farti cambiare scelta?',
  modello:'Verifico scadenze, date di revisione, indice e piano di rimborso. Se il capitale scende in anticipo, uno swap a nozionale invariato può superare l’esposizione.'});
 const errore=(N,a,b,K)=>{
  const S=(1-b)/(a+b),V=N*((1-b)-K*(a+b)),X=N*(1/a-1-K);
  return {tipo:'errore',livello:2,titolo:V>0?'La nota sul prossimo addebito':'Una cedola favorevole',
   caso:'Riva paga fisso e riceve variabile. Un collega sostiene che il segno del prossimo saldo basti a dire se chiudere oggi lo swap comporti un incasso o un esborso. '+unico,
   dati:[['Nozionale',eur(N)],['Fisso firmato',pc(K)],['Fattori a uno e due anni',n(a)+' e '+n(b)]],
   domanda:'Calcola il nuovo fisso alla pari in percentuale, il primo saldo e il valore dello swap in euro per Riva. Chi incassa alla chiusura teorica oggi?',
   indizio:'La prima rata usa la prima scadenza. La seconda può cambiare il risultato complessivo.',
   numeri:[['Tasso alla pari',100*S,'%','Il denominatore è la somma dei fattori. Converti il rapporto in percentuale.'],['Prossimo saldo',X,'€','Il tasso del primo periodo è il reciproco del primo fattore meno uno. Tieni tutte le cifre.'],['Valore del contratto',V,'€','Sconta entrambe le rate e sottrai la gamba fissa. Evita di usare il tasso alla pari arrotondato.']],
   opzioni:[[V>0?'Incassa Riva':'Incassa la controparte','L’incasso di chi chiude spetta alla parte per cui le entrate residue valgono di più delle uscite.'],[V>0?'Incassa la controparte':'Incassa Riva','Il prossimo regolamento ha proprio questo verso, ma non comprende la seconda data.'],['Nessun flusso di chiusura','Si aggiorna l’indice, il fisso firmato resta diverso dal nuovo tasso di mercato.']],
   soluzione:[
   ['Condizioni attuali','Questa percentuale annua azzererebbe il valore di uno swap nuovo con le due date residue.',f`S=\frac{1-${t(b)}}{${t(a)}+${t(b)}}${eq(100*S,'\\%')}`],
   ['Una sola rata','Il prossimo flusso in euro deriva dal tasso appena fissato.',f`X_1=${N}\cdot1\left(\frac{1}{${t(a)}}-1-${t(K)}\right)${eq(X)}`],
   ['Tutto lo swap','Il valore di '+eur(V)+' ha segno opposto alla rata. Il contributo della seconda data è decisivo.',f`V=${N}\left[(1-${t(b)})-${t(K)}(${t(a)}+${t(b)})\right]${eq(V)}`]],
   difesa:'Correggi la nota del collega. Quando basterebbe osservare l’unico saldo noto?',
   modello:'La nota ignora il secondo pagamento. Se restasse una sola rata già fissata, con sconto positivo e senza costi, il valore avrebbe il suo stesso segno. Anche allora gli importi potrebbero differire.'};
 };
 const inverso=(N,a,b,K,r)=>{
  const W=(r?-1:1)*N*(1-b-K*(a+b)),V=r?-W:W,S=(1-b)/(a+b);
  return {tipo:'inverso',livello:2,titolo:K<.04?'La conferma della controparte':'Il contratto archiviato',
   caso:'Manca il fisso firmato nella scheda della tesoreria. '+unico,
   dati:[['Nozionale',eur(N)],['Fattori a uno e due anni',n(a)+' e '+n(b)],['Valore per chi '+(r?'riceve':'paga')+' fisso',eur(W)]],
   domanda:'Trova il valore dal lato di chi paga fisso, il tasso alla pari e il fisso della firma. Esprimi entrambi i tassi in percentuale.',
   indizio:'Accertati che il valore abbia il verso richiesto dalla formula inversa.',
   numeri:[['Valore di chi paga fisso',V,'€','I due valori sono opposti. Leggi il lato indicato nel prospetto.'],['Fisso alla pari',100*S,'%','Sconta tutte le date e usa il valore della gamba variabile in curva unica.'],['Fisso della firma',100*K,'%','Sottrai il valore dal lato pagatore alla gamba variabile e dividi per nozionale e rendita.']],opzioni:[],
   soluzione:[['Il lato del contratto','Il prospetto indica il valore di chi '+(r?'riceve':'paga')+' fisso.',f`V=${r?'-':''}${p(W)}=${t(V)}`],
    ['Il contratto nuovo','Usa la curva attuale per il tasso equo residuo.',f`S=\frac{1-${t(b)}}{${t(a)}+${t(b)}}${eq(100*S,'\\%')}`],
    ['Il fisso originario','Il contratto vale '+eur(V)+' dal lato del pagatore, perché il suo fisso è '+(V>0?'inferiore':'superiore')+' a quello di mercato.',f`K=\frac{${N}(1-${t(b)})-${p(V)}}{${N}(${t(a)}+${t(b)})}${eq(100*K,'\\%')}`]],
   difesa:'Come verificheresti il dato ricostruito e quale limite segnaleresti?',
   modello:'Ricalcolo i pagamenti fissi a quel tasso e sottraggo il loro valore alla gamba variabile. Il controllo dipende dalla curva e dal lato del prospetto. Con costi di uscita inclusi nel prezzo occorre separarli.'};
 };

 const confronta=(N,a,b,K,F,G)=>{
  const S=(a*F+b*G)/(a+b),V=N*(a*(F-K)+b*(G-K)),U=N*((1-b)-K*(a+b));
  return {tipo:'confronto',livello:3,titolo:V>0?'Le proiezioni per la filiale':'Due valori nel verbale',
   caso:'Un tesoriere vuole scontare lo swap di Riva come se l’indice fosse generato dalla curva di sconto. Il mandato impone due curve distinte. All’inizio del primo anno la prima rata è appena fissata. Restano due pagamenti annuali con frazioni unitarie, nessun altro costo. Riva paga fisso.',
   dati:[['Nozionale',eur(N)],['Fisso contrattuale',pc(K)],['Fattori di sconto',n(a)+' e '+n(b)],['Indice fissato anno 1 e proiezione anno 2',pc(F)+' e '+pc(G)],['Fisso di un contratto triennale',pc(K+.007)]],
   domanda:'Calcola il tasso equo con le due curve, il valore corretto per Riva e quello ottenuto forzando una curva unica sui soli fattori di sconto. Quale valutazione riporti?',
   indizio:'Se la curva di sconto non genera l’indice, ogni pagamento fluttuante deve essere ricostruito separatamente.',
   numeri:[['Tasso equo con due curve',100*S,'%','Media i due tassi indicati usando come pesi i rispettivi fattori di sconto.'],['Valore con due curve',V,'€','Per ciascun anno sconta la differenza tra variabile e fisso di quel contratto.'],['Valore forzando una sola curva',U,'€','Per simulare l’errore sostituisci i tassi assegnati con quelli impliciti nei soli prezzi di sconto.']],
   opzioni:[[V>0?'Una posizione a favore di Riva':'Una posizione a favore della controparte','Proiezione e sconto separati rendono coerente il segno con il nuovo fisso equo.'],[V>0?'Una posizione a favore della controparte':'Una posizione a favore di Riva','Il modello a una curva produce il segno opposto perché sostituisce anche l’indice della prima rata.'],['La media dei due valori in euro','Dare uguale peso a un calcolo incompatibile con il mandato non riduce il rischio di modello.']],
   soluzione:[
    ['Media con i pesi giusti','Il tasso triennale ha una data in più. Il tasso cercato cade tra i due tassi dell’indice.',f`S=\frac{${t(a)}\cdot${t(F)}+${t(b)}\cdot${t(G)}}{${t(a)}+${t(b)}}${eq(100*S,'\\%')}`],
    ['Valore da riportare','Usa il fissato per la prima rata e la proiezione per la seconda. Il risultato è '+eur(V)+'.',f`V=${N}\left[${t(a)}(${t(F)}-${t(K)})+${t(b)}(${t(G)}-${t(K)})\right]${eq(V)}`],
    ['Replica dell’errore','Ignorando le indicazioni sui tassi si ottiene '+eur(U)+'. Il segno cambia, quindi è importante segnalare la discrepanza.',f`V_{unica}=${N}\left[(1-${t(b)})-${t(K)}(${t(a)}+${t(b)})\right]${eq(U)}`]],
   difesa:'Spiega la differenza al comitato. Che cosa dovrebbe valere per accettare la scorciatoia?',
   modello:'La curva di sconto serve a pesare le rate. Sostituire anche l’indice fissato ne altererebbe l’importo. Accetterei la formula breve al reset se indice e tassi impliciti della curva di sconto coincidessero per tutti i periodi e non ci fossero maggiorazioni.'};
 };
 const decidi=(B,l,r)=>{
  const A=B*(l-r)/10000,H=B*(l-.8*r)/10000,N=B*l/r,intero=Math.abs(A)<Math.abs(H);
  return {tipo:'decisione',livello:3,titolo:intero?'Il rifinanziamento di Riva':'La revisione delle fonti',
   caso:'Sei nel comitato rischi di Riva. Per il prossimo periodo di un anno da fissare hai due swap alternativi, entrambi pagano fisso e ricevono l’indice R. Devi minimizzare la variazione assoluta del costo netto della raccolta nel solo scenario indicato. Margini e tassi fissi restano invariati, date e frazioni coincidono. Il tuo premio cresce col nozionale.',
   dati:[['Debito a indice L',eur(B)],['Variazione di L',l+' pb'],['Variazione di R',r+' pb'],['Contratto A',eur(B)],['Contratto B',eur(.8*B)],['Utile dello scorso anno','470000 €']],
   domanda:'Calcola le due variazioni di costo con segno e il nozionale che azzererebbe lo scarto nel singolo scenario. Quale proposta rispetta il mandato?',
   indizio:'Confronta le distanze da zero. Un risparmio elevato può indicare che si è invertito il rischio.',
   numeri:[['Variazione di costo con A',A,'€','Sottrai la variazione di quanto ricevi a quella di quanto paghi. Converti entrambi i movimenti da punti base.'],['Variazione di costo con B',H,'€','Il debito ha lo stesso importo. Solo la gamba incassata dello swap è ridotta.'],['Nozionale di equilibrio',N,'€','Dividi la variazione dell’onere sul debito per il movimento dell’indice ricevuto, usando unità coerenti.']],
   opzioni:[[intero?'Contratto A':'Contratto B','La variazione di costo è nulla nel test indicato. Occorre ripetere il confronto con altri movimenti.'],[intero?'Contratto B':'Contratto A','Questa strategia lascia uno scarto dal costo di partenza. La stabilità è il criterio dichiarato.'],['Nessuno dei due','Senza swap rimarrebbe l’intera variazione di costo sul debito. Uno dei due contratti compensa lo scenario.']],
   soluzione:[
    ['Contratto A','Un segno positivo indica un costo maggiore. Con l’intero debito coperto il costo cambia di '+eur(A)+'.',f`\Delta C_A=1\left(${B}\frac{${p(l)}}{10000}-${B}\frac{${p(r)}}{10000}\right)${eq(A)}`],
    ['Contratto B','Il debito da finanziare resta identico, cambia il nozionale dello swap. Lo scarto è '+eur(H)+'.',f`\Delta C_B=1\left(${B}\frac{${p(l)}}{10000}-${.8*B}\frac{${p(r)}}{10000}\right)${eq(H)}`],
    ['Pareggio circoscritto','I punti base si semplificano nel rapporto. Il nozionale di '+eur(N)+' coincide con il contratto '+(intero?'A':'B')+'.',f`N^*=${B}\frac{${p(l)}/10000}{${p(r)}/10000}${eq(N)}`]],
   difesa:'Prepara una raccomandazione scritta. Dichiara il conflitto e proponi un movimento che ribalti la scelta.',
   modello:'Preferisco '+(intero?'A. Se L salisse di 80 pb e R di 100 pb, B compenserebbe esattamente il movimento.':'B. Se entrambi gli indici calassero di 60 pb, A compenserebbe esattamente il movimento.')+' Dichiaro il legame del premio al volume e chiedo una valutazione indipendente prima del voto. La stabilità di un singolo periodo non garantisce il valore del patrimonio o la disponibilità di cassa.'};
 };
 return {id:'swap',code:'De2',titolo:'Quanto vale lo swap oggi?',tema:'Swap sui tassi',chiavi:['studio-De1-4','mercati-De1-4','studio27-I-076.1','studio-De2-7','mercati-De2-7','mercati-De3-3'],
  obiettivo:'Ricostruisci i regolamenti, il tasso alla pari e il valore residuo di uno swap. Scegli come stabilizzare il costo della raccolta e individua un rischio che rimane.',
  pre:'Il debito di una banca è il denaro che dovrà restituire. Per finanziarsi oggi accetta un costo in interessi. Un indice è il tasso di riferimento che fa variare quel costo. Un tasso del 4% entra nei calcoli come 0,04. Una variazione da 4% a 5% vale 100 punti base.',
  previsione:'Riva pagherà denaro alla prossima scadenza dello swap. Il direttore conclude che, chiudendo il contratto oggi, la banca dovrebbe pagare per uscirne. Potrebbe invece incassare?',
  intuizione:'Una rata racconta un intervallo. Il valore di uscita dipende da quanto valgono oggi tutte le rate residue. Se la prima è sfavorevole ma le successive sono abbastanza favorevoli, si può avere un credito oggi pur dovendo pagare alla prossima scadenza.',
  passi,schede:{calcolo:[1,2],errore:[2,5,6,8,9,10],inverso:[6,8,9,10,11],confronto:[6,8,9,12],decisione:[13,14]},
  limite:'Il modello usa importi costanti e interessi semplici di periodo. Con un indice overnight composto durante il periodo la rata può essere ignota fino a ridosso del pagamento. Scadenze diverse, rimborso anticipato, garanzie e rischio della controparte possono cambiare il valore o la liquidità necessaria. Prima di proporre la copertura controlla il contratto effettivo.',
  esempio:{d:91,k:4,q:100},leve:[['d','Prezzo oggi di 100 € a due anni',88,96,1,'€'],['k','Fisso della firma',2,6,.5,'%'],['q','Quota del debito coperta',50,100,10,'%']],
  esperimento:'Varia il prezzo a due anni tenendo fermo quello a un anno. Controlla se cambia la prima rata e se si inverte il valore del contratto. Poi trova una quota che stabilizzi il costo nel test a due indici.',
  ponte:'Ora confronta il rischio residuo dello swap con quello di una raccolta che cambia scadenza o tasso.',
  simula,prove:[calcolo(2400000,90,.037,.046,false),calcolo(1800000,180,.029,.035,true),scelta(true),scelta(false),errore(1200000,.98,.90,.04),errore(800000,.94,.93,.05),inverso(1500000,.965,.905,.045,true),inverso(2000000,.975,.945,.0375,true),confronta(900000,.98,.94,.04,.03,.06),confronta(1400000,.96,.89,.05,.04,.045),decidi(2400000,100,100),decidi(3000000,-60,-75)]};
})());

