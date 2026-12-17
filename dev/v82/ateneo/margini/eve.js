moduli86.push((()=>{
 const T=tex84,t=t84,p=par84,M='mln €',mon=x=>n84(x,2)+' milioni di euro',pb=x=>(x>0?'+':'')+n84(x)+' punti base';
 const eq=x=>Math.abs(x*100-Math.round(x*100))<1e-8?'='+t(x,2):T`\approx ${t(x,2)}`;
 const passi=[
  ['Due domande, due orizzonti','Banca Riva presta denaro a Velonda e raccoglie fondi dai risparmiatori. La prima domanda riguarda quanto guadagnerà in interessi nell’anno. La seconda riguarda il valore attuale di ciò che incasserà, al netto di ciò che deve pagare lungo tutta la vita dei contratti. Sono due modi di osservare lo stesso rischio di tasso del portafoglio bancario (interest rate risk in the banking book, IRRBB).',''],
  ['Mettere i flussi alla stessa data','Un credito è un’attività, un debito è una passività. Per ogni importo futuro certo F, inclusi interessi e rimborso, trova il capitale V che investito oggi lo riprodurrebbe. Con capitalizzazione composta annua moltiplichi per 1 più il tasso a pronti (spot rate) z per ciascuno dei t anni. Per tornare indietro dividi per lo stesso fattore. I tassi sono decimali, i valori in milioni di euro.',T`F_t=V_t(1+z_t)^t,\qquad V_t=\frac{F_t}{(1+z_t)^t}`],
  ['Ciò che resta ai soci','Il valore economico del patrimonio (economic value of equity, EVE) è qui il valore attuale degli incassi A meno quello delle uscite L. Somma i flussi per data, trattando le uscite come grandezze positive da sottrarre una volta. Eventuali derivati entrerebbero con i propri flussi netti. Escludiamo nuovi affari, premi per il rischio e rettifiche contabili. Il patrimonio è il residuo, quindi non inserire un altro rimborso ai soci.',T`A=\sum_t\frac{F_{A,t}}{(1+z_t)^t},\qquad L=\sum_t\frac{F_{L,t}}{(1+z_t)^t},\qquad E=A-L`],
  ['Cambia il mercato, ferma il calendario','Rivaluta oggi le stesse posizioni prima e dopo uno spostamento istantaneo (shock). I pedici 0 e 1 identificano scenari, non anni. Un punto base (basis point, pb) è un centesimo di punto percentuale. Se la curva iniziale è piatta al tasso y e tutte le scadenze si spostano di h punti base, usa il nuovo tasso su ogni data. Uno shock negativo entra con il segno meno.',T`x=\frac{h}{10\,000},\qquad y_1=y+x,\qquad \Delta E=(A_1-L_1)-(A_0-L_0)`],
  ['Una passività che perde valore','Una diminuzione del valore attuale del debito rende il residuo più grande a parità di attività. Perciò devi sottrarre la variazione della passività con il suo segno. Per la variazione percentuale g usa il patrimonio economico iniziale se positivo. Se è molto piccolo, un effetto modesto sull’attivo si amplifica in percentuale. Se è nullo, il rapporto è indefinito.',T`\Delta E=\Delta A-\Delta L,\qquad g=100\frac{\Delta E}{E_0}`],
  ['Un tasso che riparte oggi','Immagina un credito variabile che scade fra un anno. Il tasso viene fissato oggi subito dopo lo shock e coincide con il tasso di mercato per quell’anno. Per un capitale C, scontando insieme interessi e rimborso ottieni C. Anche la raccolta variabile funziona così nel modello. Un margine contrattuale, un tetto o una data di revisione successiva possono rompere questa equivalenza.',T`V_0=\frac{C(1+y)}{1+y}=C,\qquad V_1=\frac{C(1+y+x)}{1+y+x}=C`],
  ['La fotografia dei due blocchi','Nelle prove trovi un incasso fisso F a t anni e un pagamento fisso B a u anni, senza cedole intermedie. I due capitali variabili appena descritti sono a per l’attività e b per la passività. Con una curva piatta r, il loro contributo netto a meno b è uguale nei due scenari. Se mancano, poni a e b uguali a zero.',T`E(r)=\frac{F}{(1+r)^t}+a-\frac{B}{(1+r)^u}-b,\qquad\Delta E=E(y+x)-E(y)`],
  ['Il margine corre su un altro orologio','Il margine d’interesse (net interest income, NII) sottrae gli interessi passivi da quelli attivi di un periodo. Qui ogni tasso variabile si aggiorna per dodici mesi interi. Su a incassi in più a per x, su b paghi in più b per x. Le poste fisse conservano gli interessi originari. Nessuna scade prima della fine dell’anno. Ignoriamo modifiche di volume e nuove operazioni.',T`NII=I_A-I_L,\qquad\Delta NII=ax-bx=(a-b)\frac{h}{10\,000}`],
  ['Perché i due segnali possono divergere','Con più attività a revisione immediata che debiti variabili, il rialzo aiuta il margine annuale. Se però la banca ha bloccato per anni i tassi dei finanziamenti più lunghi, gli incassi fissi possono svalutarsi più delle uscite. Così un flusso annuo migliora mentre il patrimonio economico arretra. Sommarli conterebbe due volte parte degli stessi interessi. Una perdita economica di scenario non implica da sola una perdita contabile immediata. Verifica a parte la liquidità. Anche un patrimonio economico positivo non assicura denaro disponibile oggi per rimborsare i depositanti.',''],
  ['Dal tempo alla sensibilità','Per un pagamento fisso unico, il prezzo si divide per 1 più il tasso tante volte quanti sono gli anni t. Un aumento piccolissimo x del tasso riduce ogni fattore di sconto di circa x diviso 1 più y in termini relativi. I t effetti di primo ordine si sommano. La durata modificata (modified duration) D in anni misura la sensibilità relativa al tasso annuo. A sinistra trovi il rapporto esatto e a destra la stima lineare.',T`\frac{V_1-V_0}{V_0}=\left(\frac{1+y}{1+y+x}\right)^t-1\approx-\frac{t}{1+y}x=-Dx`],
  ['Dal singolo titolo al portafoglio','Per piccoli movimenti paralleli moltiplica D per il valore attuale V. Ottieni sensibilità monetaria, in milioni di euro per unità di tasso annuo. Per una raccolta di posizioni con lo stesso shock sommi i prodotti e dividi per il valore totale. I capitali che si aggiornano subito alla pari hanno qui sensibilità nulla. Il peso di ciascun V è quello di oggi.',T`\Delta V\approx-VDx,\qquad D=\frac{\sum_i V_i D_i}{\sum_i V_i}`],
  ['Il divario fra le due sensibilità','Con A e L valori attuali interi e D con il relativo pedice durata modificata del blocco, togli la sensibilità monetaria dei debiti da quella delle attività. Chiama il risultato G. La variazione di E ha segno opposto al prodotto di G per x. Il divario di durata corretto per la leva (duration gap) divide G per A. La semplice differenza tra le durate trascura l’entità diversa delle due masse.',T`G=AD_A-LD_L,\qquad D_{gap}=D_A-\frac{L}{A}D_L,\qquad\Delta E\approx-G\frac{h}{10\,000}`],
  ['Rifare la stima dai soli pagamenti','Se hai un solo incasso fisso F e un’uscita fissa B, inserisci i due valori scontati moltiplicati per le rispettive durate. Le due poste variabili del nostro esempio hanno contributo zero. Per un flusso con scadenza t, l’ulteriore divisione per 1 più y nella durata porta l’esponente da t a t più uno.',T`\Delta E_{lin}=-\left(\frac{Ft}{(1+y)^{t+1}}-\frac{Bu}{(1+y)^{u+1}}\right)\frac{h}{10\,000}`],
  ['Quanto pesa un punto base?','Il valore monetario netto per punto base (dollar value of one basis point, DV01) indica qui la perdita stimata per un rialzo di un punto base. Può essere negativo se il rialzo favorisce il patrimonio. Per esprimerlo in euro partendo da G in milioni, prima dividi per diecimila, poi moltiplica per un milione. La variazione di valore ha segno opposto alla perdita.',T`DV01_{netto}=G\frac{1\,000\,000}{10\,000}\quad\text{in euro per pb}`],
  ['Invertire il ragionamento','Quale durata modificata dei debiti annulla il primo effetto sul patrimonio? Imponi che G sia zero e dividi per L positivo. Usiamo l’ipotesi didattica di poter sostituire i debiti senza variare il loro valore totale. Rimangono scoperti spostamenti non paralleli e movimenti grandi.',T`0=AD_A-LD_L^*,\qquad D_L^*=\frac{AD_A}{L}`],
  ['La regola del comitato','Nel nostro regolamento fittizio il limite K riguarda la perdita economica nello scenario specificato. Sottrai al limite la perdita, posta a zero se c’è un guadagno. Una disponibilità residua S negativa impone di avvisare il comitato. Vale la rivalutazione completa. La sensibilità lineare ignora la curvatura del prezzo (convexity), quindi può produrre una conclusione diversa anche con flussi certi.',T`S=K-\max(0,-\Delta E)`],
  ['Esempio inverso','Con 160 milioni di attività, durata modificata 2,1 anni, e 120 milioni di debiti con durata di 2,5 anni, la perdita stimata al punto base è 3.600 €. Per annullarla a valori invariati la durata della raccolta deve salire a 2,8 anni. La scelta può anche cambiare il costo della raccolta.',T`DV01_{netto}=(160\cdot2{,}1-120\cdot2{,}5)\frac{1\,000\,000}{10\,000}=3600,\qquad D_L^*=\frac{160\cdot2{,}1}{120}=2{,}8`],
  ['Esempio di controllo','Le attività perdono 1,4 milioni, le passività 0,9 milioni. Il patrimonio iniziale di 10 milioni diminuisce di mezzo milione. Un limite interno ipotetico di 0,6 milioni lascia ancora centomila euro di spazio.',T`\Delta E=-1{,}4-(-0{,}9)=-0{,}5,\quad g=100\frac{-1{,}4-(-0{,}9)}{10}=-5\%,\quad S=0{,}6-\max(0,0{,}5)=0{,}1`]
 ];
 const pv=(f,d,r)=>f/(1+r)**d;
 const fix=(f,d,r)=>T`\frac{${t(f)}}{(1+${t(r)})^{${d}}}`;
 const bloc=(f,d,b,u,r,a,l)=>fix(f,d,r)+'+'+t(a)+'-'+fix(b,u,r)+'-'+t(l);
 const calcul=(f,d,b,u,y,h,a,l)=>{
  const x=h/10000,r=y+x;
  const e0=pv(f,d,y)+a-pv(b,u,y)-l,e1=pv(f,d,r)+a-pv(b,u,r)-l;
  const delta=e1-e0,flusso=(a-l)*x,stima=-(f*d/(1+y)**(d+1)-b*u/(1+y)**(u+1))*x;
  const original=bloc(f,d,b,u,y,a,l),nuovo=bloc(f,d,b,u,r,a,l),variabile=a!==0||l!==0;
  const sol=[
   ['Converti lo shock','Ogni tasso è annuo. Aggiungi la variazione in forma decimale al tasso iniziale.',T`y_1=${t(y)}+\frac{${p(h)}}{10\,000}=${t(r)}`],
   ['Prima dello shock',variabile?'Valore residuo in milioni di euro. Sottrai sia il rimborso fisso attualizzato sia il debito variabile alla pari.':'Sconta il pagamento e l’incasso a partire dalle rispettive scadenze. Il risultato è il valore netto in milioni. Entrambe le poste variabili valgono zero.',T`E_0=${original}${eq(e0)}`],
   ['Dopo lo shock',variabile?'Rivaluta alla medesima data con il nuovo tasso. Le due poste a revisione immediata continuano a valere il capitale.':'Il nuovo tasso si applica a tutti i flussi. Il valore della posta più lontana cambia di più in termini percentuali.',T`E_1=${nuovo}${eq(e1)}`],
   ['La variazione esatta',(variabile?'I blocchi a revisione immediata si cancellano. ':'')+'Sottrai il valore iniziale dal nuovo valore mantenendo tutte le cifre.',T`\Delta E=\left(${nuovo}\right)-\left(${original}\right)${eq(delta)}`]
  ];
  const lin=['La verifica lineare','La stima di primo ordine in milioni non incorpora la curvatura dei due prezzi. Confrontala con la variazione esatta.',T`\Delta E_{lin}=-\left(\frac{${f}\cdot ${d}}{(1+${t(y)})^{${d}+1}}-\frac{${b}\cdot ${u}}{(1+${t(y)})^{${u}+1}}\right)\frac{${p(h)}}{10\,000}${eq(stima)}`];
  const nii=['Un anno di interessi','In milioni, applica il movimento annuo al saldo netto che segue subito il mercato. Nessuna rivalutazione del capitale entra nel margine.',T`\Delta NII=(${a}-${l})\frac{${p(h)}}{10\,000}${eq(flusso)}`];
  return {e0,e1,delta,flusso,stima,sol,lin,nii,original,nuovo}
 };
 const dati=(f,d,b,u,y,h,a,l)=>[
  ['Credito fisso','Incasso unico di '+mon(f)+' fra '+d+(d===1?' anno':' anni')],
  ['Debito fisso','Pagamento unico di '+mon(b)+' fra '+u+(u===1?' anno':' anni')],
  ['Poste variabili','Crediti per '+mon(a)+', debiti per '+mon(l)+'. Si aggiornano oggi al tasso dello scenario e scadono tra un anno.'],
  ['Curva piatta',n84(100*y)+'% annuo effettivo, spostamento immediato di '+pb(h)+' su tutte le scadenze.']
 ];
 const vincoli='I flussi fissi includono già il rimborso. Nessun altro flusso, rischio di credito, opzione o variazione dei volumi. La revisione del tasso variabile è integrale e vale per i prossimi dodici mesi.';
 function simula({h,u,a}){
  const k=calcul(150,4,112,u,.04,h,a,60);
  const parole=v=>Math.abs(v)<1e-9?'resta invariato':v>0?'sale':'scende';
  const verifica=h===0?'Se il mercato non si muove, ogni variazione deve essere zero.':a===60?'Le poste che si aggiornano subito sono uguali. L’effetto annuo si annulla, anche se le scadenze fisse possono lasciare un rischio di valore.':k.delta*k.flusso<0?'I due segni sono opposti. Le scadenze fisse governano il valore, i saldi a revisione immediata governano il margine.':'I segni coincidono. Prova a cambiare la scadenza della raccolta o a portare i crediti variabili dall’altro lato dei 60 milioni.';
  return {dati:dati(150,4,112,u,.04,h,a,60).concat([['Ipotesi',vincoli]]),
   indicatori:[['Variazione EVE',k.delta,M],['Variazione NII annuo',k.flusso,M],['Stima lineare EVE · variazione',k.stima,M]],
   lettura:'Il patrimonio economico '+parole(k.delta)+' e il margine '+parole(k.flusso)+'. '+verifica+' La differenza fra valore esatto e stima lineare è '+mon(k.delta-k.stima)+'.',
   passaggi:[
    ['La posta variabile','Al tasso iniziale il prestito vale il capitale. Dopo la revisione, sia il prestito sia il debito restano alla pari.',T`V_{A,0}=\frac{${a}(1+0{,}04)}{1+0{,}04}=${a},\quad V_{A,1}=\frac{${a}(1+${t(.04+h/10000)})}{1+${t(.04+h/10000)}}=${a},\quad V_{L,1}=\frac{60(1+${t(.04+h/10000)})}{1+${t(.04+h/10000)}}=60`],
    ...k.sol,k.lin,k.nii,
    ['Controllo sul debito','Calcola separatamente le due variazioni delle poste fisse e sottrai la seconda. Il risultato deve coincidere con il primo conto.',T`\Delta A-\Delta L=\left(${fix(150,4,.04+h/10000)}-${fix(150,4,.04)}\right)-\left(${fix(112,u,.04+h/10000)}-${fix(112,u,.04)}\right)${eq(k.delta)}`]
   ]};
 }
 const diretto=(titolo,f,d,b,u,y,h)=>{
  const k=calcul(f,d,b,u,y,h,0,0);
  return {tipo:'calcolo',livello:1,titolo,
   caso:'Banca Riva separa due contratti a tasso fisso. Calcola il valore economico netto delle sole posizioni indicate. Nessuna cedola intermedia e nessuna posta variabile.',
   dati:dati(f,d,b,u,y,h,0,0).filter((_,j)=>j!==2),
   domanda:'Quanto valgono oggi le posizioni nette prima e dopo lo shock? Calcola anche la variazione con il suo segno.',
   numeri:[['Valore economico iniziale',k.e0,M,'Dividi ciascun flusso per il proprio fattore di capitalizzazione.'],['Valore dopo lo shock',k.e1,M,'Applica il nuovo tasso anche al finanziamento ricevuto.'],['Variazione EVE',k.delta,M,'Sottrai il valore di partenza da quello di scenario prima di arrotondare.']],
   opzioni:[],indizio:'Esamina le due scadenze. Quale dei due importi richiede più anni di sconto?',
   soluzione:k.sol,difesa:'Quale flusso spiega il segno del risultato? Cosa accadrebbe invertendo le scadenze?',
   modello:k.delta<0?'Il credito lungo perde più valore del debito breve. Qui il saldo peggiora. Scambiando le scadenze il debito diventerebbe più sensibile e il saldo migliorerebbe.':'Il debito lungo perde più valore del credito breve. Il saldo migliora. Se il credito fosse quello lungo, a questi importi prevarrebbe la perdita dell’attivo.'}
 };
 const scelta=credito=>({
   tipo:'scelta',livello:1,titolo:credito?'Il rinnovo di Velonda':'Il nuovo tasso sul debito',
   caso:'La curva sale. '+(credito?'Riva ha prestato fondi a Velonda e riceverà capitale e interessi tra un anno.':'Riva ha preso fondi in prestito e restituirà capitale e interessi tra un anno.')+' Un collega vuole registrare un effetto positivo sul patrimonio economico perché gli interessi cambiano.',
   dati:[['Revisione','Oggi al nuovo tasso di mercato per l’intero anno'],['Valutazione','Tasso di sconto identico al nuovo tasso contrattuale, nessun altro costo'],['Perimetro','Tutte le altre posizioni sono escluse.']],
   domanda:'Come cambiano il contributo al margine annuo e quello al valore economico, dal punto di vista della banca?',
   numeri:[],opzioni:[
    [credito?'Margine in aumento, valore invariato.':'Margine in calo, valore invariato.',credito?'Il cliente pagherà più interessi. Il maggiore sconto compensa il maggiore incasso.':'La banca pagherà più interessi. Il nuovo tasso sconta il maggior pagamento riportandolo al capitale.'],
    [credito?'Margine in calo, valore invariato.':'Margine in aumento, valore invariato.',credito?'L’aumento del costo riguarda il cliente. La banca incassa gli interessi.':'Gli interessi costituiscono un costo per chi riceve il finanziamento. Qui è la banca.'],
    [credito?'Margine e valore entrambi in aumento.':'Margine e valore entrambi in calo.','Hai aggiornato il flusso finale lasciando invariato il tasso usato per lo sconto.']
   ],indizio:'Identifica prima chi paga. Poi guarda se il tasso per scontare è cambiato insieme a quello del contratto.',
   soluzione:[['Lo stesso tasso al numeratore e al denominatore','Il rimborso del capitale più gli interessi cresce nella stessa proporzione del fattore che serve a scontarlo. Il valore della posta oggi resta pari al capitale, mentre il nuovo interesse '+(credito?'sarà un ricavo più alto.':'sarà un costo più alto.'),'']],
   difesa:'Quale dettaglio contrattuale farebbe venir meno questa compensazione?',
   modello:'Chiederei conferma della data di revisione. Se il tasso fosse già fissato per tutto il prossimo anno, al rialzo il flusso rimarrebbe fermo e il valore attuale della '+(credito?'somma da incassare scenderebbe.':'somma da pagare scenderebbe, favorendo il patrimonio.')} );
 const errore=(titolo,A,L,da,dl)=>{
  const e=A-L,de=da-dl,g=100*de/e;
  return {tipo:'errore',livello:2,titolo,
   caso:'Nel verbale di Riva un assistente ha sommato le due variazioni e diviso per le attività iniziali. Sostiene che il patrimonio economico sia sceso del '+n84(-100*(da+dl)/A,2)+'%.',
   dati:[['Valori attuali iniziali','Attività '+mon(A)+', passività '+mon(L)],['Variazione delle attività',mon(da)],['Variazione del valore dei debiti',mon(dl)+' sul loro valore positivo'],['Patrimonio contabile',mon(e+6)]],
   domanda:'Correggi il verbale. Quali sono la variazione economica in milioni e la sua incidenza percentuale sul valore economico iniziale?',
   indizio:'Se cala solo il valore del debito, il residuo dei soci diventa maggiore o minore?',
   numeri:[['Variazione EVE',de,M,'Sottrai la variazione del valore positivo del debito, compreso il suo segno.'],['Variazione relativa',g,'%','Usa il residuo economico iniziale e moltiplica il rapporto per cento.']],
   opzioni:[],soluzione:[
    ['Controllo sul residuo','Questa è la base economica corretta in milioni.',T`E_0=${A}-${L}=${e}`],
    ['Correggi il segno','Ogni milione in meno sul debito compensa un milione di perdita sul credito.',T`\Delta E=${p(da)}-${p(dl)}${eq(de)}`],
    ['Correggi la scala','Misuri il movimento a carico dei soci rispetto al loro valore iniziale.',T`g=100\frac{${p(da)}-${p(dl)}}{${A}-${L}}${eq(g)}\%`]
   ],difesa:'Che cosa cambieresti nel rapporto per evitare che la direzione confonda valore economico e fondi contabili?',
   modello:'Indicherei separatamente importi, segno delle uscite e base del confronto. '+(de<0?'La riduzione del debito attenua il calo. Una passività più sensibile potrebbe rovesciare il risultato.':'La riduzione del debito più che compensa il calo degli attivi. Una raccolta più breve potrebbe cambiare il segno.')+' Per la contabilità occorre conoscere come è misurata ciascuna voce.'}
 };
 const inverso=(titolo,A,L,d,u)=>{
  const g=A*d-L*u,dur=A*d/L;
  return {tipo:'inverso',livello:2,titolo,
   caso:'Puoi rinegoziare la composizione della raccolta di Riva lasciando fermi il suo valore attuale complessivo e tutte le attività. La direzione vuole azzerare la sensibilità netta al primo ordine per piccoli spostamenti paralleli.',
   dati:[['Attività',mon(A)+' di valore attuale, durata modificata '+n84(d)+' anni'],['Debiti',mon(L)+' di valore attuale, durata modificata '+n84(u)+' anni'],['Convenzione','DV01 con segno positivo se un rialzo di un punto base provoca una perdita netta.']],
   domanda:'Calcola il DV01 netto di oggi in euro per punto base e la durata modificata richiesta ai debiti.',
   numeri:[['DV01 netto',100*g,'€/pb','La sensibilità è in milioni. Per un punto base e per passare in euro, moltiplica il divario monetario per 100.'],['Nuova durata dei debiti',dur,'anni','Per pareggiare la sensibilità delle attività dividi il loro valore per quello dei debiti e moltiplica per la durata delle attività.']],
   opzioni:[],indizio:'La durata da sola confronta movimenti relativi. Quali valori la trasformano in sensibilità monetaria?',
   soluzione:[
    ['La perdita stimata per punto base','Con il segno adottato, il rialzo di un punto base '+(g>0?'riduce':'aumenta')+' il patrimonio economico iniziale.',T`DV01_{netto}=(${A}\cdot ${t(d)}-${L}\cdot ${t(u)})\frac{1\,000\,000}{10\,000}${eq(100*g)}`],
    ['La durata richiesta','Per uguagliare le sensibilità monetarie occorre '+(g>0?'allungare':'accorciare')+' la durata dei debiti.',T`D_L^*=\frac{${A}\cdot ${t(d)}}{${L}}${eq(dur)}`],
    ['Prova inversa','Rimoltiplica per il valore dei debiti. Il divario si annulla.',T`G^*=${A}\cdot ${t(d)}-${L}\cdot\frac{${A}\cdot ${t(d)}}{${L}}=0`]
   ],difesa:'Il consiglio può considerare risolto il rischio di tasso dopo la modifica?',
   modello:'Il primo effetto parallelo si annulla a valori invariati. Verificherei di nuovo i flussi se scendessero solo i tassi brevi o se i depositanti uscissero prima. Chiederei anche il costo della sostituzione.'}
 };
 const confronta=(titolo,h)=>{
  const A=300,L=250,d=3.2;
  const sez=(nome,u,a,b)=>({nome,u,a,b,e:-(A*d-L*u)*h/10000,r:(a-b)*h/10000});
  const m=sez('Molo',2,90,30),v=sez('Vela',4.4,35,75);
  const pos=h>0;
  return {tipo:'confronto',livello:3,titolo,
   caso:'Due unità di Riva hanno gli stessi valori attuali e la stessa durata modificata dell’attivo. Entrambe devono essere valutate sul medesimo movimento parallelo. Il capo dell’unità che migliora il margine chiede di pubblicare solo quel dato per ottenere il premio.',
   dati:[['In ciascuna unità','Attivi 300 milioni, durata modificata 3,2 anni. Passivi 250 milioni. Le durate di ciascun blocco includono già il variabile.'],['Molo','Durata modificata dei debiti 2 anni. A revisione immediata 90 milioni attivi e 30 passivi.'],['Vela','Durata modificata dei debiti 4,4 anni. A revisione immediata 35 milioni attivi e 75 passivi.'],['Shock',pb(h)+' per tutto l’anno. Si aggiorna integralmente solo la parte variabile. Saldi invariati.'],['Ricavi da commissioni','1,6 milioni per unità, invariati.']],
   domanda:'Stima la variazione del valore economico al primo ordine e quella del margine su dodici mesi per ciascuna unità. Quale comunicazione difendi?',
   numeri:[m,v].flatMap(z=>[['Variazione EVE di '+z.nome,z.e,M,'Sottrai le sensibilità monetarie dei blocchi completi e applica il segno meno.'],['Variazione NII di '+z.nome,z.r,M,'Considera solo la parte a revisione immediata e conserva il segno del movimento.']]),
   opzioni:[
    ['Mostrare entrambi i dati. '+(pos?'Molo':'Vela')+' guadagna margine e perde valore.','Le sensibilità nette hanno segno opposto tra unità. Il margine reagisce alle sole poste che cambiano tasso. Dichiara anche l’incentivo a selezionare un dato favorevole.'],
    ['Mostrare entrambi i dati. '+(pos?'Vela':'Molo')+' guadagna margine e perde valore.','Hai invertito il verso dello shock o scambiato il punto di vista della banca con quello del cliente.'],
    ['Sommare le due variazioni e pubblicare un saldo per unità.','Il margine fotografa un anno. Il valore sconta l’insieme dei flussi. Un totale mescola gli orizzonti e può contare due volte gli stessi interessi.']
   ],indizio:'Per il valore usa i blocchi completi. Per il reddito chiediti quali tassi si aggiornano.',
   soluzione:[m,v].flatMap(z=>[
    [z.nome+' · Tutte le scadenze','Variazione stimata in milioni. I capitali a revisione immediata sono già inclusi nella sensibilità fornita.',T`\Delta E\approx-(300\cdot3{,}2-250\cdot ${t(z.u)})\frac{${p(h)}}{10\,000}${eq(z.e)}`],
    [z.nome+' · Dodici mesi','Le commissioni non sono interessi. I saldi sensibili contano per un anno intero.',T`\Delta NII=(${z.a}-${z.b})\frac{${p(h)}}{10\,000}${eq(z.r)}`]
   ]),
   difesa:'Difendi la scelta davanti al consiglio. Indica l’incentivo in conflitto con il mandato e uno scenario che cambierebbe la conclusione.',
   modello:'Mostrerei entrambi gli orizzonti e chiederei una revisione indipendente del premio. '+(pos?'Molo ha più credito a revisione immediata, ma perde valore sui flussi lontani.':'Vela risparmia sul debito variabile, ma il valore attuale delle uscite sale più di quello delle entrate.')+' Un movimento parallelo opposto inverte i risultati del modello lineare.'}
 };
 const sceltaComitato=(titolo,F,B,h,a,b)=>{
  const k=calcul(F,4,B,1,.04,h,a,b);
  const K=7.3,s=K-Math.max(0,-k.delta),ok=s>=0;
  return {tipo:'decisione',livello:3,titolo,
   caso:'Devi firmare il rapporto di Banca Riva. Il responsabile riceve un premio legato al margine annuo e suggerisce di dedurre il maggior margine dalla perdita economica. '+vincoli,
   dati:[...dati(F,4,B,1,.04,h,a,b),['Mandato del comitato','Segnalazione formale se la perdita EVE supera 7,30 milioni. Fa fede la rivalutazione esatta. La stima lineare serve da controllo.'],['Utile contabile precedente','11 milioni di euro']],
   domanda:'Calcola le due stime della variazione EVE, la variazione del margine e lo spazio residuo con segno sul limite interno. Come procedi?',
   numeri:[
    ['Variazione EVE esatta',k.delta,M,'Metti in rapporto con i tassi sia l’incasso a quattro anni sia il pagamento a un anno. Le poste mobili restano alla pari.'],
    ['Variazione EVE lineare',k.stima,M,'Per ogni importo finale usa la scadenza al numeratore e la scadenza più uno come esponente del denominatore.'],
    ['Variazione NII',k.flusso,M,'Il margine dipende dai saldi variabili. I valori economici rivalutati non vanno conteggiati nel reddito annuale.'],
    ['Spazio residuo',s,M,'Sottrai la perdita esatta positiva dal limite, senza compensarla col reddito. Lo spazio negativo indica uno sforamento.']
   ],
   opzioni:[
    [ok?'Comunico il rischio. La perdita esatta rientra nel limite.':'Segnalo lo sforamento in base alla perdita esatta.',ok?'La stima lineare supera la soglia ma non decide il voto. Il residuo effettivo è positivo, seppure modesto.':'La rivalutazione esatta lascia spazio negativo. L’incremento di margine non riduce la perdita rilevante.'],
    [ok?'Segnalo lo sforamento perché prevale il calcolo lineare.':'Rinvio la segnalazione finché la perdita non è contabilizzata.',ok?'Il calcolo lineare ignora la curvatura. Il mandato indica espressamente la rivalutazione completa.':'Lo scenario riguarda il valore economico oggi. L’utile contabile precedente non cambia il mandato.'],
    ['Compenso la perdita col maggior margine prima del voto.','La crescita del margine è utile al consiglio, ma ha un orizzonte diverso. La compensazione non è prevista e favorirebbe il responsabile interessato.']
   ],
   indizio:'Se le due valutazioni danno segnali diversi, quale criterio è stato concordato prima di conoscere i risultati?',
   soluzione:[...k.sol,k.lin,k.nii,
    ['Il margine sul limite','Lo spazio residuo è in milioni di euro. '+(ok?'Resta una riserva positiva.':'La banca supera il limite interno.'),T`S=7{,}30-\max\left(0,-\left[\left(${k.nuovo}\right)-\left(${k.original}\right)\right]\right)${eq(s)}`]
   ],
   difesa:'Presenta il tuo voto, il conflitto da dichiarare e una variazione del mandato che invertirebbe la decisione senza cambiare i tassi.',
   modello:(ok?'Nessuna segnalazione formale per superamento. Mostro quanto poco spazio resta e verifico uno scenario più severo. Con un limite di 7 milioni scatterebbe la segnalazione.':'Segnalo ora, presentando anche il maggiore margine su dodici mesi. Se il limite concordato fosse stato di 8,5 milioni, la perdita esatta sarebbe rientrata.')+' Rendo esplicito il premio e chiedo che una persona indipendente convalidi il calcolo. Non cambio il limite dopo aver visto il risultato.'}
 };
 return {
  id:'eve',code:'Mi2',titolo:'Più interessi, meno patrimonio?',tema:'Valore economico del patrimonio',
  chiavi:['mercati-Ob1-4','studio-Ob3-3','aula-Bi2-4','studio27-II-041.7','aula-Mi2-3','studio-Mi2-6','aula-Sa1-10'],
  obiettivo:'Ricostruisci l’EVE dai pagamenti, confronta il calcolo esatto con la stima di durata e difendi una decisione quando il margine annuale manda un segnale diverso.',
  pre:'I clienti devono restituire i prestiti alla banca. La banca deve rimborsare i propri debiti. Per confrontare importi che arrivano in anni diversi, li riporti alla stessa data. Il valore di oggi dipende sia dall’importo sia dall’attesa. Tutte le cifre sono simulate.',
  previsione:'Velonda ha ottenuto un prestito a tasso fisso per quattro anni. Riva si finanzia a tasso fisso per un solo anno. Sulle altre posizioni a revisione immediata la banca presta più di quanto prende in prestito. Se tutti i tassi salgono, il margine di quest’anno e il valore economico dei soci si muoveranno insieme?',
  intuizione:'Prima di votare, separa i flussi che cambiano importo da quelli che cambiano solo valore. Un pagamento fisso lontano si sconta per più anni. Il maggior interesse su un prestito appena aggiornato può invece arrivare già entro dodici mesi.',
  passi,limite:'Una curva che ruota può colpire due portafogli con identico divario di durata in modi diversi. Occorre rivalutare per scadenza. Se i clienti estinguono prima un prestito o spostano depositi a vista, ricalcola anche gli importi e le date dei flussi. Il modello non misura la solvibilità né l’intero valore commerciale della banca.',
  esempio:{h:100,u:1,a:80},leve:[['h','Spostamento parallelo',-200,200,25,'pb'],['u','Scadenza del debito fisso',1,8,1,'anni'],['a','Crediti a revisione immediata',50,100,10,M]],
  esperimento:'Parti dal rialzo di 100 punti base. Allunga la scadenza del debito da uno a sette anni mantenendo identico il pagamento finale. Quale indicatore cambia segno? Poi riporta il debito a un anno e riduci i crediti variabili a 50 milioni. Ogni configurazione è un bilancio alternativo con una propria base prima dello shock.',
  simula,schede:{calcolo:[1,2,3,6],errore:[2,4],inverso:[11,13,14],confronto:[7,11],decisione:[3,6,7,12,15]},
  prove:[
   diretto('Il credito per il magazzino',135,3,108,1,.04,100),diretto('Il prestito di fine stagione',115,1,98,4,.03,100),
   scelta(true),scelta(false),
   errore('Un segno nel verbale',250,225,-8,-3),errore('Il prospetto per i soci',360,320,-4,-7),
   inverso('La richiesta della tesoreria',400,300,2.7,2.8),inverso('Un nuovo piano di emissioni',500,400,2.4,3.8),
   confronta('I risultati delle due unità',50),confronta('Due direttori davanti al consiglio',-75),
   sceltaComitato('Il voto di primavera',148,119,200,90,35),sceltaComitato('Il fascicolo di fine anno',152,117,220,85,40)
  ],
  ponte:'Se non puoi sostituire i prestiti esistenti, puoi scambiare interessi fissi e variabili. Nella prossima tappa scegli il lato dello swap e controlla quale rischio resta.'
 }
})());
