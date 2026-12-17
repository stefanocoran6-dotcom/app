moduli86.push((()=>{
 const T=tex84,n=n84,t=t84,p=par84,M='mln €',P='%';
 const mon=x=>n(x)+' mln €',pct=x=>n(x)+'%',rate=x=>t(x/100),eq=x=>Math.abs(x*100-Math.round(x*100))<1e-8?'='+t(x,2):T`\approx ${t(x,2)}`;
 const base='Orizzonte di dodici mesi uguali, tassi annui, interessi semplici. Importi in milioni di euro. Le altre poste non cambiano.';
 const mov='Quote distinte sul saldo iniziale. Il vincolo e i fondi sostitutivi partono quando si spostano i depositi e durano fino a fine anno. I prestiti restano in essere.';
 const passi=[
  ['Un deposito, due bilanci','Per Velonda il conto a vista (demand deposit) è un’attività. Per Banca Riva è un debito verso l’impresa. La banca raccoglie fondi (funding) e li usa, per esempio, per finanziare prestiti. La raccolta può cambiare forma o lasciare la banca prima che i prestiti vengano rimborsati.',''],
  ['Che cosa vuoi misurare?','Il margine di interesse (net interest income, NII) è la differenza fra gli interessi attivi I e quelli passivi J, maturati nello stesso periodo. Confronta il nuovo scenario 1 con una base 0 senza alcun cambiamento. Δ significa “nuovo meno precedente”. Un incremento dei costi riduce il margine a parità di ricavi. Le grandezze sono flussi di dodici mesi in milioni di euro.',T`NII_0=I_0-J_0,\quad\Delta NII=(I_1-I_0)-(J_1-J_0)`],
  ['Mettere il tempo nella formula','Gli interessi semplici su un capitale A sono A per il tasso annuo r per la frazione di anno. Un tasso del 3% diventa 0,03. Cento punti base (basis points, pb) sono un punto percentuale. Se la variazione di tasso è h punti base, usa h diviso 10.000. Dopo m mesi interi restano 12 meno m mesi. La quota di anno rimasta è τ(m).',T`\tau(m)=\frac{12-m}{12},\quad I=A\cdot r\cdot\tau(m),\quad\Delta r=\frac{h}{10\,000}`],
  ['Una parte dei prestiti si aggiorna','La revisione del tasso (repricing) modifica il ricavo solo sui contratti coinvolti. Su A milioni di prestiti potenzialmente rivedibili, la frazione α si aggiorna dopo a mesi. I rimanenti restano invariati. Ogni contratto rivisto recepisce tutti gli h punti base. Moltiplica la parte interessata per la variazione annua e per il tempo restante.',T`\Delta I=A\alpha\cdot\frac{h}{10\,000}\cdot\frac{12-a}{12}`],
  ['Una quota di clienti o di tasso?','Un’altra banca ci presta B milioni al tasso variabile, che si aggiorna subito di h punti base. Sui D milioni a vista il tasso passa subito da r₀ a rₛ. Il coefficiente di trasmissione (deposit beta, β) misura quale frazione del movimento di mercato è trasferita al tasso sul conto. È un’ipotesi sui prezzi, distinta dalla quota di saldi che cambierà prodotto.',T`r_s=r_0+\beta\frac{h}{10\,000},\qquad \Delta C_B=B\frac{h}{10\,000}`],
  ['Ferma il film prima dei prelievi','Per isolare l’effetto dei tassi, immagina che i fondi a vista restino fermi tutto l’anno. Pagheresti D volte il rincaro unitario sul conto. Chiama G la variazione del margine in questo scenario provvisorio. Puoi usarla direttamente quando è già fornita nel caso.',T`G=\Delta I-B\frac{h}{10\,000}-D(r_s-r_0)`],
  ['Tre destinazioni, un solo capitale','Dopo m mesi la frazione x dei depositi iniziali passa a un deposito a termine (term deposit) nella stessa banca. La frazione y esce verso altre banche (deposit outflow). Le frazioni, espresse in decimali, sono disgiunte. Il residuo S resta a vista, T è vincolato e F esce. Riva sostituisce F con un nuovo debito dello stesso importo. I depositi della clientela scendono a S più T.',T`S=D(1-x-y),\quad T=Dx,\quad F=Dy,\quad S+T+F=D`],
  ['Il prezzo di ogni destinazione','Per isolare il costo C dei soli fondi originari e di quelli che li rimpiazzano, paga rₛ su tutto D per i primi m mesi. Per il periodo restante paga rₛ sulla parte rimasta, rₜ sui vincoli e r_w, sul prestito sostitutivo all’ingrosso (wholesale funding). Usa il tasso complessivo di ciascuna fonte, senza capitalizzare gli interessi. Per ottenere J aggiungi anche il costo del debito interbancario preesistente.',T`C=D r_s\frac{m}{12}+(S r_s+T r_t+F r_w)\frac{12-m}{12}`],
  ['Il costo che si aggiunge davvero','Prima hai già incluso in G un anno di interessi a vista su D. Sottrai quel costo da C. I primi m mesi si cancellano. Per ogni euro spostato rimane solo la differenza fra il nuovo tasso e quello a vista, per il tempo residuo. Questo costo aggiuntivo K può anche essere negativo.',T`K=C-D r_s=D\left[x(r_t-r_s)+y(r_w-r_s)\right]\frac{12-m}{12}`],
  ['Dal movimento al risultato finale','Togli K da G per ottenere la variazione totale. Aggiungila al margine iniziale per ritrovare il livello previsto. Se tutti i canali hanno lo stesso tasso oppure se lo spostamento avviene a fine anno, il costo aggiuntivo di composizione è zero. I volumi da rimborsare possono comunque essere elevati.',T`\Delta NII=G-K,\qquad NII_1=NII_0+G-K`],
  ['Quanti fondi puoi perdere?','Vuoi che il margine non scenda rispetto alla base. Alla soglia G copre esattamente K. Fissa la quota interna x e isola y. Prima togli da G il costo del passaggio a termine. Dividi il resto per il costo di sostituire tutto D per il periodo residuo. Moltiplica per cento per rispondere in percentuale.',T`y^*=\frac{G-Dx(r_t-r_s)\tau(m)}{D(r_w-r_s)\tau(m)},\qquad F^*=D y^*`],
  ['Una soglia può essere impossibile','La formula dà un massimo se D è positivo, m è inferiore a 12 e r_w supera rₛ. Una soglia negativa indica che già a deflusso nullo il margine scende. Se supera 1 meno x, il vincolo reale è il saldo rimasto. Con tassi uguali il deflusso non modifica il margine. Se sostituire costa meno, il verso della disuguaglianza si inverte.',T`0\le y\le 1-x`],
  ['Il prezzo per trattenere i clienti','Due offerte applicano lo stesso tasso ai saldi rimasti a vista. Per ciascuna calcola K con le sue quote e i suoi prezzi. Se anche G è uguale, il piano A supera B sul margine di un importo pari al costo di B meno il costo di A. Se cambia il tasso a vista, ricostruisci anche G per ciascun piano.',T`\Delta NII_A-\Delta NII_B=(G_A-K_A)-(G_B-K_B)`],
  ['Una fonte promessa può arrivare tardi','La linea di credito (credit line) è un accordo per ottenere fondi. Conta solo l’importo L effettivamente disponibile alla data del pagamento. Senza altre riserve il fabbisogno scoperto U è la parte positiva di F meno L. Un margine interessante, calcolato assumendo il rifinanziamento completo, rimane ipotetico se quei soldi mancano.',T`U=\max(0,D y-L)`],
  ['Proteggere chi affida i risparmi','Prima di confermare una proposta indica durata, remunerazione e condizioni di uscita dal vincolo. Un cliente che deve pagare gli stipendi può preferire l’accesso immediato. Se il tuo premio dipende dai saldi trattenuti, dichiaralo e chiedi un riesame indipendente. Separa i risultati osservati dalle previsioni sui comportamenti.','']
 ];
 const simula=({quota,uscita,mese})=>{
  const a=quota/100,y=uscita/100,di=4.8*a,g=di-2.6,k=(1+12*y)*(12-mese)/12,d=g-k,fin=22+d;
  const s=320-400*y,f=400*y,c=7+k;
  const sog=mese===12?null:(g-(12-mese)/12)/(12*(12-mese)/12),soglia=mese===12?'Nell’anno non resta tempo per maturare il differenziale.':sog< -1e-9?'Anche senza deflussi, qui il margine cala.':sog>.8?'Il margine cresce anche sostituendo tutti i saldi non vincolati.':'Il limite per conservare il margine è pari a circa '+pct(nRound(100*sog))+' dei depositi iniziali.';
  const passaggi=[
   ['Il bilancio di partenza','Riva ha 600 milioni di prestiti al 5%. Li finanzia con 400 di depositi all’1,50%, 80 di debiti interbancari al 2,50% e 120 di patrimonio. Maturano 30 milioni di ricavi e 8 di interessi passivi.',T`NII_0=600\cdot0{,}05-(400\cdot0{,}015+80\cdot0{,}025)=22`],
   ['Tre mesi di attesa sui prestiti','Sui 320 milioni candidati alla revisione, '+mon(320*a)+' recepiscono tutto il rialzo. Aumentano i ricavi per nove mesi.',T`\Delta I=320\cdot ${t(a)}\cdot\frac{200}{10\,000}\cdot\frac{12-3}{12}=${t(di)}`],
   ['Il primo giorno','Il 12,5% del rialzo di 200 punti base passa al conto. Il suo tasso aumenta di 25 punti base. Gli 80 milioni interbancari assorbono invece il rialzo completo.',T`r_s=0{,}015+0{,}125\cdot\frac{200}{10\,000}=0{,}0175,\qquad\Delta C_B=80\cdot\frac{200}{10\,000}=1{,}6`],
   ['Prima degli spostamenti','I 400 milioni a vista costerebbero un milione in più su dodici mesi. Deducilo insieme al maggior costo del debito tra banche.',T`G=${t(di)}-80\cdot\frac{200}{10\,000}-400(0{,}0175-0{,}015)=${t(g)}`],
   ['Dopo '+mese+' mesi','Il 20% di 400 resta nella banca sotto forma di deposito a termine. Riva sostituisce i '+mon(f)+' usciti con un prestito di pari ammontare. Dopo il movimento il saldo a vista è '+mon(s)+'.',T`S=400(1-0{,}20-${t(y)})=${t(s)},\quad T=400\cdot0{,}20=80,\quad F=400\cdot ${t(y)}=${t(f)}`],
   ['Da quando paghi di più?','Rimangono '+(12-mese)+' mesi a un prezzo diverso. Il vincolo paga il 3% e la raccolta sostitutiva costa il 4,75% annuo.',T`C=400\cdot0{,}0175\frac{${mese}}{12}+(${t(s)}\cdot0{,}0175+80\cdot0{,}03+${t(f)}\cdot0{,}0475)\frac{12-${mese}}{12}=${t(c)}`],
   ['Controlla per differenza','La differenza fra '+mon(c)+' e i 7 milioni dovuti sui conti senza trasferimenti è '+mon(k)+'. Ritrovi lo stesso importo usando solo i differenziali.',T`K=400\left[0{,}20(0{,}03-0{,}0175)+${t(y)}(0{,}0475-0{,}0175)\right]\frac{12-${mese}}{12}=${t(k)}`],
   ['Due modi per chiudere il conto','La variazione è '+mon(d)+'. I debiti interbancari preesistenti ora costano il 4,50%. Verifica il totale ricostruendo interessi attivi e passivi.',T`\Delta NII=${t(g)}-${t(k)}=${t(d)},\quad NII_1=22+${p(d)}=(30+${t(di)})-(80\cdot0{,}045+${t(c)})=${t(fin)}`]
  ];
  if(mese<12)passaggi.push(['La soglia teorica',soglia,T`100y^*=100\frac{${t(g)}-400\cdot0{,}2(0{,}03-0{,}0175)\frac{12-${mese}}{12}}{400(0{,}0475-0{,}0175)\frac{12-${mese}}{12}}${eq(100*sog)}\%`]);
  passaggi.push(['La prova di liquidità','Con 60 milioni disponibili alla data di uscita, il fabbisogno scoperto sarebbe '+mon(Math.max(0,f-60))+'. Il conto economico appena ricostruito suppone invece la sostituzione integrale.',T`U=\max(0,400\cdot ${t(y)}-60)=${t(Math.max(0,f-60))}`]);
  return {dati:[['Base','600 mln € di prestiti al 5%, 400 a vista all’1,50%, 80 interbancari al 2,50%, 120 di capitale proprio.'],
   ['Rialzo','Subito +200 pb sull’interbancario, +25 pb a vista. Dopo tre mesi +200 pb sul '+pct(quota)+' dei 320 mln € rivedibili. Gli altri prestiti restano fissi.'],
   ['Nuova raccolta','Dopo '+mese+' mesi il 20% dei depositi iniziali si vincola al 3%. Deflusso esterno pari al '+pct(uscita)+'. Sostituzione integrale al 4,75%. '+base]],
   passaggi,indicatori:[['Variazione prima dei trasferimenti',g,M],['Costo aggiuntivo dei trasferimenti',k,M],['Variazione finale del margine',d,M]],
   lettura:(Math.abs(d)<1e-8?'Il margine resta invariato.':d>0?'Il maggior ricavo supera i rincari della raccolta.':'La raccolta assorbe più dell’incremento dei ricavi.')+' Il nuovo margine è '+mon(fin)+'. '+soglia+' Controlla che i saldi dopo il movimento sommino ancora a 400 milioni.'};
 };
 const nRound=x=>Math.round(x*100)/100;

 const direct=(titre,A,alpha,a,h,B)=>{
  const di=A*alpha/100*h/10000*(12-a)/12,dc=B*h/10000,g=di-dc;
  return {tipo:'calcolo',livello:1,titolo:titre,caso:'Sei alla tesoreria di Banca Riva. Il rialzo del tasso di riferimento si trasmette solo a una parte dei prestiti a imprese. Il costo dei depositi rimane fermo e i clienti non spostano i soldi. '+base,
   dati:[['Portafoglio rivedibile',mon(A)],['Contratti aggiornati',pct(alpha)+' del capitale dopo '+a+' mesi, con trasmissione integrale'],['Debito interbancario',mon(B)+', revisione integrale immediata'],['Rialzo persistente',h+' punti base a inizio anno']],
   domanda:'Calcola la variazione degli interessi attivi, quella del costo interbancario e la variazione del margine annuo.',
   indizio:'Confronta per quanti mesi si applica il rialzo sui due lati del bilancio.',
   numeri:[['Ricavi aggiuntivi',di,M,'Applica il rialzo solo sulla quota aggiornata e per i mesi successivi alla revisione.'],['Costo aggiuntivo',dc,M,'La revisione del debito è immediata. Esponi il rincaro come costo positivo.'],['Variazione del margine',g,M,'Dal maggior ricavo sottrai l’aumento del costo interbancario. Conserva il segno.']],opzioni:[],
   soluzione:[['Prestiti','Si aggiornano '+mon(A*alpha/100)+' per '+(12-a)+' mesi. Il maggior ricavo è '+mon(di)+'.',T`\Delta I=${A}\cdot ${rate(alpha)}\cdot\frac{${h}}{10\,000}\cdot\frac{12-${a}}{12}=${t(di)}`],
   ['Debito','Paga il nuovo tasso per tutti i dodici mesi. Il maggior costo è '+mon(dc)+'.',T`\Delta C_B=${B}\cdot\frac{${h}}{10\,000}=${t(dc)}`],
   ['Confronto','Dopo il peso del tempo il capitale esposto sul lato attivo equivale a '+mon(A*alpha/100*(12-a)/12)+' per un anno. È '+(g>0?'superiore':'inferiore')+' al debito sensibile di '+mon(B)+'.',T`\Delta NII=${A}\cdot ${rate(alpha)}\cdot\frac{${h}}{10\,000}\cdot\frac{12-${a}}{12}-${B}\cdot\frac{${h}}{10\,000}=${t(g)}`]],
   difesa:'Quale errore rischi confrontando solo i capitali iniziali?',modello:'Un prestito conta per la quota realmente aggiornata e per i mesi in cui rende di più. Qui il margine '+(g>0?'sale. Un ulteriore ritardo di tre mesi lo farebbe scendere.':'scende. Un adeguamento immediato della stessa quota lo farebbe salire.')};
 };
 const scelta=interno=>({
  livello:1,tipo:'scelta',titolo:interno?'Il messaggio del direttore':'Il bonifico del distretto',
  caso:'Banca Riva dichiara che la raccolta complessiva è invariata. Il direttore aggiunge che i depositi complessivi della clientela sono stabili e il costo dei fondi non è cambiato. Devi correggere la seconda affermazione usando solo gli eventi descritti.',
  dati:[['Conti a vista','Saldo diminuito a metà anno'],['Destinazione',interno?'Gli stessi clienti hanno spostato tutto il calo su depositi a termine di Riva, più remunerati.':'I clienti hanno trasferito tutto il calo a un concorrente. Il nuovo debito verso un’altra banca è di pari importo e più caro.'],['Altre operazioni','Nessuna variazione']],
  domanda:'Quale sintesi invii al comitato?',
  indizio:'Chi ha diritto a ricevere quei soldi dalla banca dopo il movimento?',
  numeri:[],opzioni:[
   interno?['I depositi dei clienti tengono, ma aumenta il costo.','I saldi sono passati da un prodotto all’altro nella stessa banca. Sul vincolo maturano interessi più alti.']:['Cala la raccolta dai clienti e il costo totale sale.','A coprire il buco è un’altra banca. I volumi totali nascondono un cambio di finanziatore e un costo maggiore.'],
   interno?['Cala la raccolta dai clienti e il costo totale sale.','I depositi vincolati appartengono ancora ai clienti di Riva. La flessione dei soli conti a vista non misura il deflusso esterno.']:['I depositi dei clienti tengono, ma aumenta il costo.','Il debito interbancario sostitutivo contribuisce al totale. Non è un deposito della clientela considerata.'],
   ['La raccolta totale è stabile e il costo resta fermo.','Ogni euro spostato paga più interessi nel secondo semestre. Un saldo identico può avere un prezzo diverso.']],
  soluzione:[['Ricostruisci il percorso del denaro',interno?'È una migrazione interna. Il maggior tasso riconosciuto è il prezzo della diversa composizione della raccolta.':'È un deflusso. La sostituzione integrale evita di ridurre i prestiti ma cambia il prezzo delle passività.','']],
  difesa:'Che cosa mostreresti assieme al totale della raccolta?',modello:'Mostrerei importi distinti per controparte, prodotto, costo e data. Se il nuovo canale pagasse lo stesso tasso del vecchio, cambierebbe la composizione senza l’aumento degli interessi descritto qui.'});
 const piano=(D,m,x,y,s,r,w,g)=>{
  const K=D*(x*(r-s)+y*(w-s))/10000*(12-m)/12,Z=g-K;
  const formula=T`${D}\left[${rate(x)}(${rate(r)}-${rate(s)})+${rate(y)}(${rate(w)}-${rate(s)})\right]\frac{12-${m}}{12}`;
  return {K,Z,formula,spiega:(label='')=>[
   ['Il costo della nuova composizione'+label,'Per '+(12-m)+' mesi '+mon(D*x/100)+' passano al vincolo e '+mon(D*y/100)+' richiedono sostituzione. Al costo a vista già incluso aggiungi '+mon(K)+'.',T`K=${formula}=${t(K)}`],
   ['Conseguenza sul margine'+label,'La variazione annua rispetto alla base è '+mon(Z)+'.',T`\Delta NII=${t(g)}-${formula}=${t(Z)}`]
  ]};
 };
 const info=(D,m,x,y,s,r,w,g)=>[['Depositi iniziali',mon(D)],['Dopo '+m+' mesi',pct(x)+' al vincolo'+(y==null?', quota esterna da trovare':', '+pct(y)+' fuori dalla banca')],['Tassi annui','Vista '+pct(s)+', vincolo '+pct(r)+', fondi sostitutivi '+pct(w)],['G prima degli spostamenti','Aumento del margine di '+mon(g)+' con tutto D a vista per dodici mesi al nuovo tasso']];
 const errore=(troppo,D,m,x,y,s,r,w,g)=>{
  const b=piano(D,m,x,y,s,r,w,g),stima=D*(troppo?x*r+y*w:y*(w-s))/10000*(12-m)/12;
  return {tipo:'errore',livello:2,titolo:troppo?'La revisione del preventivo':'La stima del responsabile di zona',
   caso:'Un collega prevede un costo aggiuntivo di '+mon(stima)+' rispetto al caso senza spostamenti. '+mov+' '+base,
   dati:[...info(D,m,x,y,s,r,w,g),['Nota di calcolo',troppo?'Ho sommato tutti gli interessi sui due nuovi canali e li ho tolti da G.':'Ho sottratto da G il solo rincaro sulla parte uscita dalla banca.']],
   domanda:'Ricalcola il costo aggiuntivo e la variazione del margine. Quale distorsione introduce il collega nella variazione del margine?',
   indizio:'Ricostruisci il tasso che ogni gruppo di fondi avrebbe pagato nel piano di partenza.',
   numeri:[['Costo aggiuntivo',b.K,M,'Sui due importi spostati conta solo la differenza dal tasso a vista, per i mesi rimanenti.'],['Variazione del margine',b.Z,M,'G contiene già il rincaro dei conti a vista. Sottrai solo il costo aggiuntivo.']],
   opzioni:[troppo?['Sottostima la variazione.','Sui saldi trasferiti addebita sia il costo a vista già in G sia tutti gli interessi ai nuovi tassi.']:['Sovrastima la variazione.','I soldi passati al vincolo restano nella banca, ma rendono di più al cliente. Trascurare il rincaro gonfia il risultato.'],
    troppo?['Sovrastima la variazione.','Il costo è contato in eccesso. Un costo troppo alto riduce il margine previsto.']:['Sottostima la variazione.','Ha dimenticato un maggior costo. Sottrarre troppo poco migliora la previsione.'],
    ['La variazione è corretta.','Per ciascuna destinazione devi conteggiare una volta il costo al tasso applicabile. La nota viola questa regola.']],
   soluzione:[...b.spiega(),['Ricostruisci il foglio errato','Il foglio fa prevedere '+mon(g-stima)+'. L’errore arriva a invertire il segno della variazione.',T`\Delta NII_{foglio}=${t(g)}-${t(stima)}=${t(g-stima)}`]],
   difesa:'Come verificheresti il calcolo senza ripetere la stessa formula?',modello:'Ricostruirei gli interessi per gruppo, prima e dopo il movimento. Toglierei poi la spesa annua ipotizzata su tutti i conti a vista. Se i movimenti avvenissero solo a fine anno, entrambi i conteggi darebbero un differenziale nullo.'};
 };
 const inverso=(nome,D,m,x,s,r,w,g)=>{
  const z=(g/(D*((12-m)/12))-x*(r-s)/10000)/((w-s)/100),j=100*z,F=D*z;
  const linea=T`\frac{${t(g)}-${D}\cdot ${rate(x)}(${rate(r)}-${rate(s)})\frac{12-${m}}{12}}{${D}(${rate(w)}-${rate(s)})\frac{12-${m}}{12}}`;
  return {tipo:'inverso',livello:2,titolo:nome,caso:'La tesoreria vuole conservare almeno il margine di partenza. I prestatori esterni possono fornire tutto il necessario alle condizioni indicate. '+mov+' '+base,
   dati:[...info(D,m,x,null,s,r,w,g),['Previsione della filiale','Uscita del 12% dei depositi iniziali']],
   domanda:'Trova la massima quota di deflusso compatibile con l’obiettivo e il suo importo. Come si colloca il piano della filiale?',
   indizio:'Prima della sostituzione esterna, quanta parte del beneficio G viene assorbita dalla migrazione interna?',
   numeri:[['Deflusso massimo',j,P,'Isola la quota dei depositi iniziali. Convertila in percentuale moltiplicando per cento.'],['Importo massimo',F,M,'Moltiplica la quota decimale per tutti i depositi iniziali.']],
   opzioni:[j>12?['Rientra nell’obiettivo.','Il deflusso previsto è inferiore al massimo e la sostituzione esterna costa più dei conti originari.']:['Supera il deflusso sostenibile.','La quota prevista oltrepassa il massimo e spinge il margine sotto la base.'],
   j>12?['Supera il deflusso sostenibile.','Confronta la previsione con la soglia già espressa in percentuale del totale iniziale.']:['Rientra nell’obiettivo.','La disponibilità dei fondi garantisce la sostituzione ma non basta a mantenere il margine.'],
   ['Manca il margine iniziale.','Per mantenere il margine devi imporre una variazione pari almeno a zero. Il livello assoluto si elimina nel confronto.']],
   soluzione:[['Azzera la variazione','La soglia è interna all’intervallo possibile, da zero al '+pct(100-x)+'. Ogni euro in più trasferito fuori peggiora il risultato.',T`100y^*=100\cdot ${linea}=${t(j)}\%`],
   ['Ritorna al capitale','Alla soglia la banca deve trovare '+mon(F)+' altrove.',T`F^*=${D}\cdot ${linea}=${t(F)}`],
   ...piano(D,m,x,12,s,r,w,g).spiega(' · piano della filiale')],
   difesa:'Che cosa cambia se i fondi sostitutivi costano quanto i conti a vista?',modello:'La quota in uscita smette di determinare il margine, a parità di prestiti. Conta ancora il passaggio al vincolo. Bisogna comunque avere la liquidità alla scadenza.'};
 };
 const confronta=w=>{
  const a=piano(400,3,20,5,1.5,3.5,w,2),b=piano(400,3,5,15,1.5,3.5,w,2),prima=a.Z>b.Z;
  return {tipo:'confronto',livello:3,titolo:prima?'La proposta per le officine':'Le condizioni della banca partner',
   caso:'Banca Riva finanzia Velonda e i suoi fornitori. Due piani alternativi assicurano i pagamenti e mantengono gli stessi prestiti. Il mandato è massimizzare il margine dei prossimi dodici mesi. I clienti hanno ricevuto le condizioni complete. '+mov+' '+base,
   dati:[['Conti a vista','400 mln € al nuovo tasso dell’1,50%'],['Variazione G senza spostamenti','+2 mln € per entrambi i piani'],['Piano A dopo tre mesi','20% al vincolo e 5% in uscita'],['Piano B dopo tre mesi','5% al vincolo e 15% in uscita'],['Prezzi per entrambi','Vincolo al 3,50%, sostituzione al '+pct(w)],['Costo della ricerca','0,3 mln € già pagati, identici fra i due piani']],
   domanda:'Calcola le due variazioni del margine rispetto alla stessa base e il vantaggio di A su B con il suo segno. Quale piano rispetta meglio il mandato?',
   indizio:'Se A trattiene più denaro, quanto costa remunerare i clienti che passano al vincolo?',
   numeri:[['Variazione con A',a.Z,M,'Applica il tasso del vincolo al 20% e quello esterno al 5%. Calcola i due differenziali per nove mesi.'],['Variazione con B',b.Z,M,'Per B i due pesi sono 5% e 15%. Togli i costi incrementali dalla variazione provvisoria.'],['A meno B',a.Z-b.Z,M,'Sottrai la variazione con B da quella con A, con le parentesi se una è negativa.']],
   opzioni:[prima?['A massimizza il margine.','Il risparmio sulle sostituzioni esterne supera il maggior esborso sui vincoli.']:['B massimizza il margine.','Il prezzo della sostituzione è uguale a quello del vincolo. Con B si sposta verso i due canali una quota complessiva minore.'],
   prima?['B massimizza il margine.','B vincola meno saldi, ma deve sostituire più fondi a un costo molto elevato.']:['A massimizza il margine.','Trattenere più saldi non garantisce il maggior reddito se per farlo remuneri molti più vincoli.'],
   ['Il margine è uguale.','G coincide, ma le due variazioni nella composizione della raccolta hanno costi diversi.']],
   soluzione:[...a.spiega(' · A'),...b.spiega(' · B'),['Sottrai nello stesso ordine','Il costo della ricerca non è un interesse ed è comune alle due alternative. Il divario con segno è '+mon(a.Z-b.Z)+'.',T`\Delta NII_A-\Delta NII_B=(2-${t(a.K)})-(2-${t(b.K)})=${t(a.Z-b.Z)}`]],
   difesa:'Difendi la scelta e indica un cambiamento di prezzo capace di invertirla. Quali condizioni vanno rese visibili ai clienti?',modello:(prima?'Scelgo A. Se il costo esterno scendesse al 3,50%, il minor volume complessivo spostato renderebbe B preferibile.':'Scelgo B. Se il costo esterno salisse al 5,50%, A proteggerebbe meglio il margine perché richiede meno sostituzioni.')+' Ai clienti mostrerei durata, tasso effettivamente riconosciuto e limiti di svincolo prima dell’adesione.'};
 };
 const decidi=y=>{
  const b=piano(300,6,20,y,2,3,5,1.5),F=300*y/100,U=Math.max(0,F-40),ok=U===0;
  return {tipo:'decisione',livello:3,titolo:ok?'La comunicazione sui deflussi':'Il giorno degli stipendi',
   caso:'Le imprese del distretto prelevano fondi nello stesso giorno. La direzione ha scritto «La raccolta totale rimane invariata». Riceverai un premio se si conferma il piano. Per procedere, il mandato richiede sia un margine almeno invariato sia copertura di tutte le uscite alla data prevista. Le condizioni del vincolo devono essere esposte prima del consenso. '+base+' '+mov,
   dati:[...info(300,6,20,y,2,3,5,1.5),['Fondi esterni disponibili','40 mln € impegnati e utilizzabili il giorno dei prelievi al tasso indicato. Nessun’altra riserva, nessuna commissione sulla quota inutilizzata.'],['Offerta successiva','Altri 30 mln € il mese seguente'],['Dato storico','Nessun insoluto negli ultimi due mesi']],
   domanda:'Calcola il deflusso esterno, il fabbisogno scoperto quel giorno e la variazione teorica del margine ipotizzando di sostituire subito tutto il deflusso al 5%. Quale parere consegni?',
   indizio:'Fai due controlli separati. Un saldo in pareggio ai prezzi ipotizzati è anche finanziabile alla data del pagamento?',
   numeri:[['Deflusso esterno',F,M,'Un vincolo interno non richiede un bonifico verso un’altra banca.'],['Fabbisogno scoperto',U,M,'Conta solo la linea già disponibile e ferma il fabbisogno a zero se c’è un avanzo.'],['Variazione teorica del margine',b.Z,M,'Per questo calcolo ipotizza la copertura integrale. Usa entrambi i differenziali solo per il secondo semestre.']],
   opzioni:[ok?['Proseguire con le tutele, indicando la fonte dei fondi.','La linea disponibile copre le uscite e il margine migliora. Comunica il ricorso all’interbancario, il conflitto e la natura simulata dei saldi.']:['Sospendere il piano e cercare fondi per la data utile.','Il margine teorico migliora ma la linea non basta. La frase sui saldi richiede una sostituzione ancora da assicurare.'],
   ok?['Sospendere perché la linea impegnata è insufficiente.','Stai includendo anche depositi trasferiti all’interno della banca. Serve solo la quota destinata a uscire.']:['Proseguire includendo la linea del mese successivo.','Il denaro che arriva più tardi non consente di pagare le imprese quando prelevano.'],
   ['Approvare senza precisazioni poiché il margine sale.','Il margine è una proiezione condizionata. Riferisci separatamente copertura della cassa, rischio di deflussi congiunti e conflitto sul premio.']],
   soluzione:[['Cassa necessaria','Escono '+mon(F)+'. Lo spostamento al vincolo mantiene i fondi all’interno della banca.',T`F=300\cdot ${rate(y)}=${F}`],
    ['Alla data corretta','La linea tardiva vale zero per questa decisione. Il deficit è '+mon(U)+'. La puntualità dei debitori non sostituisce una fonte di cassa disponibile.',T`U=\max(0,300\cdot ${rate(y)}-40)=${U}`],
    ...b.spiega(' · ipotesi di sostituzione integrale')],
   difesa:'Come riscrivi la frase della direzione? Esplicita il conflitto, una tutela per i clienti e una circostanza che invertirebbe la raccomandazione.',
   modello:(ok?'La raccolta totale può rimanere invariata grazie a 30 milioni di nuovo debito. I depositi della clientela scendono. Procederei. Una linea inferiore a 30 milioni imporrebbe lo stop.':'Per mantenere la raccolta mancano 20 milioni il giorno dei bonifici. Sospenderei. Una linea di 60 milioni già utilizzabile allo stesso tasso permetterebbe di procedere.')+' Dichiaro il premio e chiedo un riesame indipendente. Prima del consenso mostro le condizioni di uscita e il vincolo di durata a chi deve pagare stipendi.'};
 };
 return {id:'raccolta',code:'Bi2',titolo:'Quando i depositi cambiano strada',tema:'Costo della raccolta',
  chiavi:['studio27-II-013.1','studio27-II-013.3','studio27-II-013.5'],
  obiettivo:'Ricostruire il margine su dodici mesi dopo revisioni parziali, vincoli e deflussi. Calcolare quanto si può sostituire e distinguere il risultato previsto dai fondi disponibili oggi.',
  pre:'Un credito è una somma che puoi chiedere indietro, un debito è denaro da restituire. Gli interessi sono il prezzo per usare quei soldi nel tempo. Un interesse del 2% annuo su 100 € vale 2 € per un anno e 1 € per sei mesi con il calcolo semplice. Ogni previsione qui è uno scenario simulato.',
  previsione:'I prestiti di Banca Riva rendono di più. Velonda lascia una parte dei soldi sul conto, ne vincola una seconda parte e trasferisce il resto per pagare i fornitori. Se Riva sostituisce subito i fondi usciti, il suo margine annuale è al sicuro?',
  intuizione:'Riva può ritrovarsi con lo stesso totale dei fondi e pagare più interessi. Per capirlo segui ogni euro fino alla sua destinazione. Poi conta per quanti mesi ciascun nuovo tasso modifica i ricavi o le spese.',
  passi,limite:'Un trasferimento il 31 dicembre può lasciare intatti gli interessi dell’anno e mettere in crisi la liquidità lo stesso giorno. Le quote dei clienti sono scenari. Se dipendono dal tasso offerto, occorre ristimarle per ogni politica di prezzo. Se un prestito scade e viene rimborsato, ricostruisci i saldi prima di riutilizzare queste formule.',
  ponte:'Qui hai seguito i pagamenti di un anno. Passa alla curva dei tassi per vedere come cambiano i valori di oggi quando il costo del denaro si muove in direzioni diverse a scadenze diverse.',
  esempio:{quota:75,uscita:20,mese:6},leve:[['quota','Prestiti rivisti sui 320 milioni',0,100,5,'%'],['uscita','Depositi in uscita',0,80,5,'%'],['mese','Mesi prima dei trasferimenti',0,12,3,'mesi']],
  esperimento:'Ritarda i trasferimenti dal sesto al nono mese. Il deflusso resta uguale. Perché la variazione del margine cambia segno? Poi ferma l’orologio al mese 12 e prova a far uscire l’80% dei depositi.',
  schede:{calcolo:[2,3,4,5],errore:[8,9],inverso:[2,10,11],confronto:[8,9,12],decisione:[6,8,9,13]},
  simula,prove:[direct('Il foglio della filiale',240,75,4,150,100),direct('Revisioni in due tempi',300,40,6,120,90),scelta(true),scelta(false),errore(true,200,6,25,20,2,3,4,1),errore(false,300,4,25,10,1,2,3,.5),inverso('L’obiettivo di settembre',250,4,15,1.5,2.7,4.5,1.05),inverso('La soglia per il distretto',400,6,20,2,3,4,.8),confronta(5.5),confronta(3.5),decidi(20),decidi(10)]};
})());
