moduli86.push((()=>{
 const T=tex84,n=n84,t=t84,p=par84,M='mln €',U='€/pb',E='€';
 const mil=x=>n(x)+' mln €',bp=x=>n(x)+' pb',risk=x=>n(x)+' €/pb';
 const passi=[
  ['Un debito si può chiudere prima','Un prestito a tasso fisso promette interessi per anni. Se il debitore lo estingue oggi, Banca Riva riceve denaro ma perde quelle promesse. Finché resta in cassa quel denaro ha sensibilità nulla nel modello. Lo swap stipulato con un’altra banca è un contratto distinto. Continua fino a scadenza, a meno di accordi specifici. Quale dei due contratti reagirà al prossimo ribasso?',''],
  ['Quanto perde il portafoglio','Il valore di un punto base (dollar value of a basis point, DV01) qui misura la perdita stimata per un rialzo uniforme di un punto base, cioè 0,01 punti percentuali. V è il valore di mercato della posizione in milioni di euro. La duration effettiva D, in anni, dà il calo relativo approssimativo per unità di rialzo dei tassi annui in decimali. Moltiplica per gli euro esposti e per 0,0001. Ottieni A in euro per punto base. La rivalutazione che ha prodotto D tiene già conto delle opzioni ancora vive.',T`A=V\cdot 10^6\cdot D\cdot\frac{1}{10000}=100VD`],
  ['La banca paga il fisso','Con lo swap sui tassi (interest rate swap) la banca paga un tasso fissato e riceve uno variabile. Se i tassi salgono, pagare il vecchio fisso diventa più conveniente rispetto a un nuovo contratto. Definisci s come guadagno locale dello swap pagatore di fisso per un rialzo di un punto base e per un milione di nozionale. Qui s è positivo. N è il nozionale in milioni, la base di calcolo degli interessi. Perché la perdita dello swap ha segno negativo?',T`A_{swap}=-sN`],
  ['Prima somma le perdite','R è il DV01 netto in euro per punto base. Qui credito e swap si muovono rispetto allo stesso piccolo spostamento dei tassi. Con R positivo la banca perde sul rialzo. Se R è negativo ha più copertura del necessario (overhedging) rispetto al traguardo zero. Un ribasso allora può costare denaro.',T`R=A+A_{swap}=100VD-sN`],
  ['Che dimensione serve?','Per azzerare R imponi che il guadagno dello swap compensi esattamente il calo dell’attivo. Dividi per s. Il risultato N* è il nozionale totale desiderato in milioni. Con uno swap poco sensibile occorre un contratto più grande. Con s nullo questa leva non funziona.',T`0=100VD-sN\quad\Rightarrow\quad N^*=\frac{100VD}{s}`],
  ['Che cosa è rimasto esposto?','V₀ è il valore in milioni prima dell’incasso. q è la percentuale del valore che esce oggi dal portafoglio. V è il nuovo valore esposto, ipotizzando prezzi invariati per ciò che resta. Se i prezzi cambiano, usa direttamente il valore aggiornato. Una quota del capitale nominale rimborsata non equivale sempre alla stessa quota di valore.',T`V=V_0\left(1-\frac{q}{100}\right)`],
  ['Correggi solo la differenza','Rimisura D sul portafoglio superstite e s sullo swap esistente. Qui puoi aumentarne o ridurne il nozionale alle stesse sensibilità unitarie correnti. Per passare da N al nuovo obiettivo N* aggiungi ΔN se positivo, riduci di quanto indica il valore assoluto se negativo. Anche dopo alcuni rimborsi la durata dei crediti rimasti potrebbe aumentare. Se il nuovo contratto ha sensibilità diversa, dividi R per la sensibilità del nuovo contratto.',T`\Delta N=N^*-N=\frac{100VD}{s}-N=\frac{R}{s}`],
  ['Da rischio a guadagno o perdita','h è il movimento comune dei tassi, già in punti base. Moltiplicando la perdita unitaria per h e cambiando segno ottieni la variazione locale del valore complessivo in euro. Un risultato negativo indica una perdita. Non dividere ancora per diecimila. Si tratta di una variazione di valore oggi, distinta dal margine d’interesse annuo.',T`\Delta P\approx -Rh=-(100VD-sN)h`],
  ['Cerca il rimborso di equilibrio','Congela D, s e il nozionale N già in essere. A quale percentuale q* di uscita la sensibilità residua cambia segno? Per azzerare R deve restare una frazione sN diviso il rischio a portafoglio intero. Sottraila da uno e converti in percentuale. Richiedi V₀ e D positivi. Fuori da zero e cento per cento il pareggio è irraggiungibile con questi rimborsi.',T`100V_0\left(1-\frac{q^*}{100}\right)D=sN\quad\Rightarrow\quad q^*=100\left(1-\frac{sN}{100V_0D}\right)`],
  ['Due curve possono separarsi','Il rischio di base (basis risk) nasce quando le curve si muovono diversamente. Indica con x il movimento in punti base della curva dell’attivo e con y quello della curva swap. Applica a ciascuna posizione il proprio shock. Se x e y coincidono ritrovi il caso comune. Anche con R nullo può restare una perdita se la curva dell’attivo sale più dell’altra.',T`\Delta P\approx -100VDx+sNy`],
  ['Quale ipotesi ti danneggia di più?','Con due previsioni plausibili delle estinzioni future cambia la duration effettiva. Chiama D e B le due durate in anni a parità di valore corrente. Per ciascun nozionale N calcola il rischio residuo in entrambi i modelli. Il valore assoluto tratta allo stesso modo un eccesso e un difetto di copertura. Il peggiore dei due, W, si misura in euro per punto base. Se il mandato richiede il minor rischio nel caso peggiore scegli il W minore.',T`W(N)=\max\left(\lvert100VD-sN\rvert,\lvert100VB-sN\rvert\right)`],
  ['Scrivi il limite prima del risultato','Se il mandato usa la sola perdita di scenario L, un guadagno conta come perdita zero. Confronta L con il massimale in euro sullo scenario prescritto. Superarlo richiede le azioni previste dal mandato. I ricavi passati non modificano la perdita calcolata sui valori di oggi. Documenta sia la scelta delle curve sia gli incentivi a omettere uno scenario.',T`L=\max(0,-\Delta P)\approx\max(0,100VDx-sNy)`],
  ['Controllo sul contratto','Ridurre lo swap richiede un accordo di chiusura parziale o un’operazione opposta. Chiudere può comportare un pagamento legato al valore corrente, oltre ai costi di negoziazione. Un secondo contratto che riceve il fisso può ridurre la sensibilità netta lasciando in piedi due esposizioni verso controparti. Nelle prove trascuriamo i costi e ipotizziamo nozionali divisibili.','']
 ];


 const calc=(v,d)=>100*v*d;
 const a=(v,d)=>T`100\cdot ${t(v)}\cdot ${t(d)}`;
 const aStep=(v,d)=>['Il valore che reagisce','Per un rialzo di un punto base il solo attivo perde circa '+n(calc(v,d))+' €. Usa il valore di mercato in euro.',T`A=${t(v)}\cdot 10^6\cdot ${t(d)}\cdot \frac{1}{10000}=${t(calc(v,d))}`];
 const sRow=s=>['Swap pagatore di fisso','Guadagna '+risk(s)+' per milione di nozionale sul rialzo.'];
 const vin=(v,d)=>[['Valore esposto',mil(v)],['Duration effettiva',n(d)+' anni']];
 const hedge=(s,N)=>[sRow(s),['Nozionale già in essere',mil(N)]];
 const target=(v,d,s)=>['Nozionale obiettivo','Con questo totale la sensibilità dello swap bilancia quella dell’attivo. Unità in milioni di euro.',T`N^*=\frac{${a(v,d)}}{${t(s)}}=${t(calc(v,d)/s)}`];
 const gap=(v,d,s,N)=>{const k=calc(v,d)/s-N;return ['Ordine da impartire',k<-1e-8?'Riduci di '+mil(-k)+'. Un segno meno indica una riduzione del vecchio contratto.':k>1e-8?'Aggiungi '+mil(k)+' pagando il fisso.':'Mantieni il contratto. La sensibilità netta è già nulla.',T`\Delta N=\frac{${a(v,d)}}{${t(s)}}-${t(N)}=${t(k)}`]};
 const rem=(V,q)=>['Dopo il rimborso','La liquidità incassata esce dal calcolo. Restano investiti '+mil(V*(1-q/100))+'.',T`V=${t(V)}\left(1-\frac{${t(q)}}{100}\right)=${t(V*(1-q/100))}`];
 const net=(v,d,s,N)=>{const R=calc(v,d)-s*N;return ['Esposizione netta',R<-1e-8?'Perdi su un ribasso. Il guadagno eventuale dell’attivo non compensa la perdita sullo swap.':R>1e-8?'Perdi sul rialzo. La copertura è inferiore alla sensibilità dell’attivo.':'Le due sensibilità si compensano per piccoli movimenti comuni.',T`R=${a(v,d)}-${t(s)}\cdot ${t(N)}=${t(R)}`]};
 const pnl=(v,d,s,N,h)=>['Movimento comune','Stima in euro prima di modificare lo swap. '+(h<0?'Sul ribasso il segno della variazione coincide con quello del DV01 netto.':h>0?'Sul rialzo il segno della variazione è opposto a quello del DV01 netto.':'Senza movimenti la variazione è nulla.'),T`\Delta P\approx-\left(${a(v,d)}-${t(s)}\cdot ${t(N)}\right)\cdot ${p(h)}=${t(-(calc(v,d)-s*N)*h)}`];
 const threshold=(V,d,s,N)=>['Quota di pareggio','Con duration e swap fermi, oltre questa percentuale l’attivo reagisce meno dello swap. Il portafoglio diventa sovracoperto.',T`q^*=100\left(1-\frac{${t(s)}\cdot ${t(N)}}{100\cdot ${t(V)}\cdot ${t(d)}}\right)=${t(100*(1-s*N/calc(V,d)),2)}\%`];
 const score=(v,d,b,s,N)=>Math.max(Math.abs(calc(v,d)-s*N),Math.abs(calc(v,b)-s*N));
 const worst=(v,d,b,s,N)=>['Con '+mil(N)+' di swap','Le due esposizioni sono '+risk(calc(v,d)-s*N)+' e '+risk(calc(v,b)-s*N)+'. Confronta le ampiezze senza segno.',T`W(${t(N)})=\max\left(\lvert${a(v,d)}-${t(s)}\cdot ${t(N)}\rvert,\lvert${a(v,b)}-${t(s)}\cdot ${t(N)}\rvert\right)=${t(score(v,d,b,s,N))}`];
 const split=(v,d,s,N,x,y)=>{
  const P=-calc(v,d)*x+s*N*y;
  return [['Due movimenti distinti','L’attivo varia di '+n(-calc(v,d)*x)+' € e lo swap di '+n(s*N*y)+' €. La somma stima la variazione complessiva in euro.',T`\Delta P\approx -${a(v,d)}\cdot ${p(x)}+${t(s)}\cdot ${t(N)}\cdot ${p(y)}=${t(P)}`],
   ['Perdita di scenario','Il valore da confrontare con il limite è '+n(Math.max(0,-P))+' €. Un guadagno non dà una perdita negativa.',T`L\approx\max\left(0,${a(v,d)}\cdot ${p(x)}-${t(s)}\cdot ${t(N)}\cdot ${p(y)}\right)=${t(Math.max(0,-P))}`]];
 };
 const simula=({q,d,h})=>{
  const v=12*(100-q)/100,R=calc(v,d)-3600,N=calc(v,d)/300,k=N-12;
  const w=score(v,d,d+1,300,12),z=score(v,d,d+1,300,N);
  return {dati:[['Ieri','12 mln € in mutui alla pari con duration di 3,5 anni. Lo swap pagatore di fisso guadagnava 350 €/pb per milione.'],['Oggi','Esce il '+n(q)+'% del valore. I prestiti rimasti quotano ancora alla pari, con duration di '+n(d)+' anni. Lo swap guadagna ora 300 €/pb per milione.'],['Verifiche','Confronta anche una durata più lunga di un anno. Nella prova di base la curva dei mutui sale di 8 pb, quella dello swap di 3 pb.']],
   indicatori:[['DV01 prima di correggere',R,U],['Variazione con lo swap iniziale',-R*h,E],['Correzione del nozionale',k,M]],
   lettura:(R<-1e-8?'La banca è sovracoperta e perde se i tassi scendono.':R>1e-8?'Il contratto è insufficiente e la banca perde se i tassi salgono.':'Il rischio lineare comune è già bilanciato.')+' Dopo la correzione il totale sarebbe '+mil(N)+'. '+(q===100?'Resta soltanto lo swap finché non lo chiudi.':'Se le curve si muovono in misura diversa, anche lo swap corretto può lasciare una perdita.'),
   passaggi:[aStep(12,3.5),target(12,3.5,350),rem(12,q),aStep(v,d),net(v,d,300,12),pnl(v,d,300,12,h),threshold(12,d,300,12),target(v,d,300),gap(v,d,300,12),
    ['Verifica dopo la correzione','La nuova sensibilità dello swap in euro per punto base uguaglia quella dei prestiti ancora in essere.',T`R=${a(v,d)}-300\cdot ${t(N)}=0`],
    worst(v,d,d+1,300,12),worst(v,d,d+1,300,N),
    ['Se la durata si allunga di un anno','Il rischio peggiore tra i due modelli '+(w>z+1e-8?'diminuisce correggendo il nozionale.':w<z-1e-8?'è minore tenendo lo swap iniziale.':'è identico fra le due strategie.')+' Un diverso obiettivo può cambiare la scelta.',''],
    ...split(v,d,300,N,8,3)]};
 };


 const mR='Usa il valore rimasto. Dal DV01 dei crediti sottrai il guadagno dello swap per punto base su tutto il nozionale.';
 const mN='Dividi il rischio in euro per punto base per quanto compensa ogni milione di swap. Il risultato è in milioni.';
 const mH='Lo shock è già in punti base. Moltiplica per la perdita unitaria e cambia segno per avere la variazione di valore.';
 function calcolo(titolo,v,d,s){
  return {tipo:'calcolo',livello:1,titolo,caso:'Banca Riva finanzia officine con prestiti a tasso fisso estinguibili in anticipo. Nessuna copertura è ancora attiva. Il modello incorpora le estinzioni attese.',
   dati:[...vin(v,d),sRow(s)],domanda:'Di quanto scende il valore dei prestiti per un punto base di rialzo? Quanti milioni di swap servono per neutralizzare questa sensibilità?',
   numeri:[['DV01 dei prestiti',calc(v,d),U,'Trasforma milioni in euro prima di applicare un decimillesimo alla sensibilità monetaria.'],['Nozionale totale',calc(v,d)/s,M,mN]],opzioni:[],
   indizio:'Confronta la perdita del portafoglio intero con il beneficio di un solo milione di copertura.',
   soluzione:[aStep(v,d),target(v,d,s),net(v,d,s,calc(v,d)/s)],
   difesa:'Perché il nozionale differisce dal valore dei prestiti? Quale dato cambierebbe la conclusione?',
   modello:'Ogni milione dello swap reagisce '+(s>d*100?'più':'meno')+' di un milione di prestiti. Per questo uso un nozionale '+(s>d*100?'inferiore':'superiore')+' all’attivo. Se le due sensibilità unitarie coincidessero basterebbe pareggiare gli importi. Il calcolo è locale.'};
 }
 function scelta(tutto){
  const msg=tutto?'Il solo swap pagatore di fisso perde se la curva scende. Va concordata la chiusura o costruita una posizione opposta.':'Se l’attivo si allunga reagisce di più. Serve ulteriore sensibilità opposta per compensare i rialzi.';
  return {tipo:'scelta',livello:1,titolo:tutto?'La telefonata di Velonda':'La finestra si chiude',caso:'Banca Riva detiene un titolo di Velonda richiamabile dall’emittente. Lo swap pagatore di fisso prima compensava tutto il DV01. La banca vuole ancora DV01 netto nullo.',
   dati:[['Evento',tutto?'Velonda richiama l’intero titolo. La banca conserva il ricavato in cassa.':'Velonda rinuncia al richiamo. Il valore esposto resta invariato, la duration effettiva sale.'],['Contratto','Swap indipendente, sensibilità per milione invariata, nessuna cancellazione automatica.']],
   domanda:'Come modifichi l’esposizione allo swap?',numeri:[],opzioni:[
    [tutto?'Azzerare la posizione pagatrice di fisso.':'Aumentare la posizione pagatrice di fisso.',msg],
    ['Lasciare intatto il contratto originario.',tutto?'La cassa non compensa il derivato, che ora resta da solo.':'A parità di importo investito il DV01 aumenta con la duration.'],
    [tutto?'Aumentare la posizione pagatrice di fisso.':'Azzerare la posizione pagatrice di fisso.',tutto?'Rafforzeresti l’unico rischio rimasto.':'Il titolo con vita più lunga rimarrebbe del tutto esposto al rialzo.']],
   indizio:'Confronta gli incassi fissi ancora da ricevere con il fisso che continui a pagare.',
   soluzione:[['Cosa resta vivo',msg,'']],difesa:'Quale ipotesi ti farebbe rivedere la scelta?',
   modello:tutto?'Riducendo a zero elimino il rischio dello swap isolato. Se reinvestissimo il ricavato in un altro titolo a tasso fisso, misurerei il nuovo DV01 prima di chiudere.':'Aumento il nozionale per compensare la maggiore sensibilità. Se anche il guadagno unitario dello swap crescesse nella stessa proporzione, manterrei il contratto.'};
 }
 function errore(titolo,V,q,d,s,N,h){
  const v=V*(100-q)/100,R=calc(v,d)-s*N;
  return {tipo:'errore',livello:2,titolo,caso:'Dopo le estinzioni di oggi un collega sostiene che basti tagliare il nozionale dello swap nella stessa proporzione. I prezzi dei crediti rimasti sono invariati. La cassa non ha sensibilità.',
   dati:[['Prima dell’uscita',mil(V)],['Quota del valore uscita',n(q)+'%'],['Duration dei superstiti',n(d)+' anni'],...hedge(s,N),['Shock comune',bp(h)]],
   domanda:'Prima di negoziare, misura il DV01 netto con segno e la variazione di valore sullo shock. Quale correzione in milioni azzera il DV01? Indica con il meno una riduzione.',
   numeri:[['DV01 netto',R,U,mR],['Variazione di valore',-R*h,E,mH],['Variazione di nozionale',R/s,M,'Trova il totale desiderato e sottrai il nozionale già in essere.']],
   opzioni:[],indizio:'La quota uscita modifica soltanto i prestiti. Un milione di ciascun contratto può reagire diversamente.',
   soluzione:[rem(V,q),aStep(v,d),net(v,d,s,N),pnl(v,d,s,N,h),target(v,d,s),gap(v,d,s,N)],
   difesa:'Qual è l’ipotesi nascosta nella regola del collega?',
   modello:'Presuppone una copertura iniziale esatta e un rapporto invariato tra le sensibilità per milione. Oggi il DV01 netto è '+risk(R)+', quindi devo '+(R<0?'ridurre':'aumentare')+' lo swap di '+mil(Math.abs(R/s))+'. Se entrambe le ipotesi valessero, il taglio proporzionale funzionerebbe.'};
 }
 function inverso(titolo,V,d,s,N,q){
  const v=V*(100-q)/100,R=calc(v,d)-s*N,k=100*(1-s*N/calc(V,d));
  return {tipo:'inverso',livello:2,titolo,caso:'Per pianificare le uscite, la banca considera prestiti identici a prezzo invariato. Si modifica soltanto la quota estinta. Duration per il portafoglio superstite e sensibilità unitaria dello swap restano costanti.',
   dati:[...vin(V,d),...hedge(s,N),['Uscita prevista',n(q)+'% del valore iniziale']],
   domanda:'Quale quota percentuale dovrebbe uscire per azzerare il DV01? Con la quota prevista, quale movimento comune farebbe perdere valore?',
   numeri:[['Quota di pareggio',k,'%','Trova prima la frazione di rischio che deve restare, poi ricava il complemento in percentuale.']],
   opzioni:[[R<0?'Una discesa dei tassi.':'Una salita dei tassi.',R<0?'L’uscita supera il pareggio. Lo swap domina e perde sul ribasso.':'L’uscita è inferiore al pareggio. Prevale l’attivo e perde sul rialzo.'],
    [R<0?'Una salita dei tassi.':'Una discesa dei tassi.',R<0?'Sul rialzo lo swap guadagna più di quanto perda il credito residuo.':'Sul ribasso il credito guadagna più di quanto perda lo swap.'],
    ['Nessuno dei due movimenti.','Il rischio lineare si annulla soltanto alla quota di equilibrio.']],
   indizio:'Quanti crediti identici devono rimanere per controbilanciare lo swap?',
   soluzione:[threshold(V,d,s,N),rem(V,q),net(v,d,s,N)],
   difesa:'Spiega la soglia e il limite dell’ipotesi sui prestiti.',
   modello:'Con il '+n(k)+'% di uscite le sensibilità si compensano. Il '+n(q)+'% previsto si trova '+(R<0?'sopra':'sotto')+' la soglia. Se restassero soltanto i mutui più lunghi, potrebbero servire più estinzioni per raggiungere il pareggio.'};
 }


 function confronto(titolo,v,d,b,s,N){
  const N2=calc(v,d)/s,w=score(v,d,b,s,N),z=score(v,d,b,s,N2),keep=w<z;
  const hint='Calcola due DV01 netti con questo stesso nozionale. Confronta le ampiezze anche quando i segni sono opposti.';
  return {tipo:'confronto',livello:3,titolo,caso:'Dopo un’ondata di rimborsi la tesoriera deve scegliere tra mantenere lo swap o azzerare il DV01 del modello centrale. Il mandato minimizza il peggiore DV01 assoluto tra due modelli. Il consulente guadagna se la banca modifica lo swap e suggerisce di escludere il secondo modello.',
   dati:[['Portafoglio attuale',mil(v)+' in entrambi i modelli'],['Duration centrale',n(d)+' anni'],['Estinzioni future più lente','Duration di '+n(b)+' anni'],...hedge(s,N),['Cedola media annua','4,1%']],
   domanda:'Calcola il nuovo totale richiesto dal modello centrale e il rischio peggiore per ciascuna alternativa. Quale rispetta meglio il mandato?',
   numeri:[['Totale proposto',N2,M,mN],['Rischio peggiore mantenendo',w,U,hint],['Rischio peggiore modificando',z,U,hint]],
   opzioni:[[keep?'Tenere lo swap attuale.':'Adottare il nuovo totale.','Il rischio massimo tra i due modelli è il più basso tra le soluzioni ammesse.'],
    [keep?'Adottare il nuovo totale.':'Tenere lo swap attuale.',keep?'Il pareggio nel modello centrale lascia più esposizione se la durata si allunga.':'Il vecchio contratto lascia una sovracopertura nel modello centrale più ampia del peggior rischio alternativo.'],
    ['Le due scelte si equivalgono.','Il rendimento cedolare resta lo stesso. Cambia però la sensibilità in euro per punto base.']],
   indizio:'Prepara due colonne per i contratti e due righe per le durate. In ogni colonna cerca il numero più distante da zero.',
   soluzione:[target(v,d,s),worst(v,d,b,s,N),worst(v,d,b,s,N2)],
   difesa:'Difendi la scelta con entrambi i risultati. Dichiara il conflitto e indica quale ipotesi capovolgerebbe il verdetto.',
   modello:'Scelgo di '+(keep?'mantenere':'modificare')+' lo swap. Confronto '+risk(w)+' mantenendo con '+risk(z)+' adeguando. '+(keep?'Se la seconda durata coincidesse con quella centrale, modificherei il contratto.':'Se la seconda durata salisse a 5 anni, terrei la copertura esistente.')+' Documenterei la commissione e chiederei una verifica indipendente dei due modelli. La cedola è già riflessa nella valutazione.'};
 }
 function decisione(titolo,v,d,s,N,x,y,L){
  const P=-calc(v,d)*x+s*N*y,loss=Math.max(0,-P),flag=loss>L;
  return {tipo:'decisione',livello:3,titolo,caso:'Un titolo è stato richiamato e Banca Riva ha adattato lo swap al portafoglio rimasto. La direzione ha un premio legato all’assenza di violazioni. Chiede di mostrare solo il movimento comune. Il mandato interno richiede invece di riportare lo scenario a due curve e segnalare ogni perdita lineare superiore al limite.',
   dati:[...vin(v,d),...hedge(s,N),['Curva dell’attivo',bp(x)],['Curva swap',bp(y)],['Limite',n(L)+' €'],['Interessi già incassati','38000 €']],
   domanda:'Controlla il DV01 netto comune. Stima con segno la variazione di valore nello scenario prescritto e la perdita da confrontare con il limite. Quale nota firmi?',
   numeri:[['DV01 comune',calc(v,d)-s*N,U,mR],['Variazione nello scenario',P,E,'Applica il movimento della curva giusta a ciascuna esposizione e somma i contributi con il loro segno.'],['Perdita per il limite',loss,E,'Se il valore scende riporta l’importo perso come numero positivo. Se sale la perdita è nulla.']],
   opzioni:[[flag?'Riporto lo scenario e segnalo lo sforamento.':'Riporto lo scenario senza segnalare violazioni.',flag?'La perdita sulle due curve supera il limite anche a DV01 comune nullo.':'Lo scenario produce un guadagno. Il limite sul solo calo di valore è rispettato.'],
    [flag?'Compenso la perdita con gli interessi passati.':'Segnalo perché la variazione assoluta supera il limite.',flag?'Il mandato considera il valore attuale a rischio, senza compensazioni con incassi storici.':'Il limite riguarda la perdita. Un guadagno ampio ha segno opposto.'],
    ['Presento solo il test a movimento comune.','Il test uniforme nasconde il rischio di base e omette lo scenario previsto.']],
   indizio:'Leggi quale scenario è obbligatorio. Un equilibrio con movimenti identici può non sopravvivere a uno scarto fra le curve.',
   soluzione:[net(v,d,s,N),...split(v,d,s,N,x,y)],
   difesa:'Motiva la nota, indica come gestisci la pressione e spiega che cosa cambierebbe scambiando i movimenti delle due curve.',
   modello:'La variazione stimata di '+n(P)+' € implica una perdita di '+n(loss)+' €, '+(flag?'superiore al':'entro il')+' limite. Con sensibilità uguali e opposte, invertire i movimenti inverte il risultato e il verdetto. Registro la richiesta legata al premio e porto entrambi i test a un revisore indipendente. Per movimenti ampi chiederei una rivalutazione completa.'};
 }
 return {id:'ribilancia',code:'De3',tema:'Ricalibrare lo swap',titolo:'Il prestito finisce, lo swap continua',
  chiavi:['mercati-De3-3','studio-De3-3'],
  obiettivo:'Dimensiona la copertura in euro per punto base, ricalibra lo swap dopo un rimborso e difendi il rischio residuo in due scenari.',
  pre:'Un prestito a tasso fisso vale quanto i suoi pagamenti futuri riportati a oggi. Quando salgono i tassi usati per scontarli, oggi quei pagamenti valgono meno. Una copertura (hedge) aggiunge un contratto che reagisce in senso opposto. Ci interessa come cambia il valore di queste due posizioni oggi.',
  previsione:'Ieri uno swap compensava esattamente il rischio di tasso dei prestiti di Banca Riva. Stamattina tutti i clienti hanno restituito il capitale. La banca tiene i soldi in cassa. Se adesso i tassi scendono, la banca è ancora protetta?',
  intuizione:'La banca continua a pagare il vecchio fisso quando un nuovo contratto costerebbe meno. Lo swap perde valore. I prestiti che avrebbero guadagnato sul ribasso sono già estinti. Per capire quanto correggere quando esce soltanto una parte, confronta gli euro che reagiscono a un piccolo movimento.',
  passi,schede:{calcolo:[1,4],errore:[5,3,7,6],inverso:[8,5,3],confronto:[4,10],decisione:[3,9,11]},
  limite:'Un DV01 nullo vale vicino ai tassi di oggi e per il movimento ipotizzato. I due contratti possono reagire diversamente a grandi spostamenti per la diversa curvatura del prezzo. Se cambia la probabilità di richiamo, rivaluta tutti i flussi. Controlla anche le singole scadenze, le garanzie richieste sullo swap e la capacità della controparte di pagare.',
  ponte:'Entra nel comitato di Banca Riva. Decidi come coprire un titolo richiamabile e quale rischio segnalare se Velonda sceglie di rimborsare.',
  esempio:{q:40,d:4,h:-10},leve:[['q','Valore rimborsato',0,100,5,'%'],['d','Duration residua ipotizzata',3,6,1,'anni'],['h','Movimento comune',-20,20,5,'pb']],
  esperimento:'Ieri la banca ha azzerato il DV01 di 12 milioni di mutui. Lo swap è ancora intero. Con durata di quattro anni prova il 25% di rimborsi, poi il 40%. Inverti il movimento comune. Aumenta la durata a sei anni e infine porta i rimborsi al 100%. Segui il segno della correzione.',
  simula,prove:[calcolo('Le officine',18,2.5,300),calcolo('I produttori di telai',14,4.5,350),scelta(true),scelta(false),
   errore('Un ordine in attesa',20,25,2,250,16,-8),errore('Il portafoglio superstite',25,20,4.5,375,20,12),
   inverso('Il nozionale di settembre',20,3.5,350,14,50),inverso('Le uscite di ottobre',16,5,300,16,25),
   confronto('La stima del consulente',15,2,4,300,14),confronto('Il secondo modello',12,2.5,3,250,16),
   decisione('Il rapporto del lunedì',10,3,250,12,-4,-10,15000),decisione('Il verbale di venerdì',16,2.5,320,12.5,3,8,12000)]};
})());

