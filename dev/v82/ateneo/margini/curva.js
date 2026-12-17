moduli86.push((()=>{
 const T=tex84,n=n84,t=t84,p=par84,EUR='€',BP='pb',D='anni';
 const mon=x=>n(x,2)+' €',mov=x=>(x>0?'+':'')+n(x)+' pb';
 const valore=(a,b,z,w)=>a/(1+z)+b/(1+w)**2;
 const formula=(a,b,z,w)=>T`\frac{${t(a)}}{1+${p(z)}}+\frac{${t(b)}}{(1+${p(w)})^2}`;
 const dopo=(a,b,z,w,h,k)=>T`\frac{${t(a)}}{1+${p(z)}+\frac{${p(h)}}{10\,000}}+\frac{${t(b)}}{(1+${p(w)}+\frac{${p(k)}}{10\,000})^2}`;
 const nodo=(a,z,j)=>T`\frac{${j}\cdot ${t(a)}}{(1+${p(z)})^{${j+1}}}`;
 const stima=(a,b,z,w,h,k)=>T`-\frac{${nodo(a,z,1)}\cdot ${p(h)}+${nodo(b,w,2)}\cdot ${p(k)}}{10\,000}`;
 const differenza=(P,a,b,h,k)=>T`-${t(P)}\cdot\frac{${t(a)}\cdot ${p(h)}+${t(b)}\cdot ${p(k)}}{10\,000}`;
 const passi=[
  ['Dal futuro a oggi','Se investi un euro al tasso annuo z e reinvesti gli interessi ogni anno, tra j anni avrai (1 + z) elevato a j. Per ottenere un incasso F alla data j fai il percorso inverso. Dividi per quel fattore. V è il valore attuale (present value) in euro. Scrivi il 3% come 0,03.',T`V_j(1+z_j)^j=F_j,\qquad V_j=\frac{F_j}{(1+z_j)^j}`],
  ['Quale tasso corrisponde a una data?','Un titolo senza cedole (zero-coupon bond) paga una volta sola. Il suo rendimento annuo da oggi fino a quella data j è il tasso a pronti (spot rate). Lo indichiamo con z e il numero di anni in basso. È un rendimento annuo effettivo con capitalizzazione annuale. La curva a pronti raccoglie questi tassi per diverse scadenze. Ogni data quotata è un nodo. Fino all’ultimo anno n della serie di incassi, a pari rischio e senza costi di scambio, replicare ciascun incasso certo col suo titolo senza cedole deve costare in totale lo stesso prezzo P del pacchetto. Altrimenti si potrebbe vendere la versione cara e acquistare la meno cara con gli stessi flussi futuri.',T`P=\sum_{j=1}^{n}\frac{F_j}{(1+z_j)^j}`],
  ['Una cedola e un rimborso','In un titolo biennale di capitale N e tasso cedolare annuo c ricevi una cedola C in euro a ogni fine anno. Alla seconda si aggiunge il capitale. Qui compri appena dopo lo stacco o all’emissione. Non vi sono interessi maturati da aggiungere. Un tasso unico che riproduce il prezzo è il rendimento a scadenza (yield to maturity). Usare invece il solo tasso a due anni per tutti i pagamenti equivale a imporre lo stesso tasso alle due date.',T`C=Nc,\quad P=\frac{Nc}{1+z_1}+\frac{N(1+c)}{(1+z_2)^2}`],
  ['Quando la curva ruota','Un punto base (basis point, pb) vale un centesimo di punto percentuale. Se h è il movimento in pb, aggiungi h diviso diecimila al tasso in decimali. La pendenza S qui è il tasso lungo b meno il breve a, in pb. Può essere negativa. Se il lungo aumenta meno del breve, S diminuisce. Δ indica il valore finale meno quello iniziale. Con shock uguali il movimento è parallelo. Con soli due nodi non puoi vedere una gobba intermedia.',T`z'_j=z_j+\frac{h_j}{10\,000},\qquad \Delta S=h_b-h_a`],
  ['Rifare il prezzo','Tieni ferma la data di oggi. Applica la nuova curva agli stessi flussi per ottenere P′. La rivalutazione completa (full repricing) misura esattamente il cambiamento nel modello. ΔP è in euro. Un valore positivo è un guadagno per chi ha il titolo. Se sale soltanto z₁, cala solo la parte di prezzo che compra il pagamento del primo anno.',T`P'=\frac{F_1}{1+z_1+h_1/10\,000}+\frac{F_2}{(1+z_2+h_2/10\,000)^2},\qquad\Delta P=P'-P`],
  ['Quanto pesa un singolo nodo?','Fai due copie della curva. Muovi un solo tasso di u punti base in giù e poi in su, lasciando fermi gli altri. Misura il prezzo maggiore P⁻ e quello minore P⁺ per un titolo a flussi positivi. Il dislivello su due passi approssima la pendenza in valore assoluto. Dividi anche per il prezzo iniziale per confrontare portafogli diversi. Ottieni la duration per nodo (key rate duration) K in anni. I segni in alto indicano come hai mosso il tasso.',T`K_j\approx\frac{P_j^{-}-P_j^{+}}{2P(u/10\,000)}`],
  ['Come ricavarla direttamente','Con un flusso fisso alla data j, aumentare poco il tasso modifica ognuno dei j fattori di sconto. Per un fattore la variazione relativa è circa meno la variazione di tasso divisa per 1 + z. Per j fattori sommi i j effetti al primo ordine. Il contributo al prezzo totale pesa quanto la quota V diviso P. Indichiamo con M la sensibilità monetaria (money duration), cioè il prezzo moltiplicato per K. Se conosci F e z puoi ricavare M senza conoscere K.',T`K_j=\frac{V_j}{P}\frac{j}{1+z_j},\qquad M_j=PK_j=\frac{j F_j}{(1+z_j)^{j+1}}`],
  ['Dagli anni agli euro','Il valore di un punto base (dollar value of a basis point, DV01) qui indica la perdita lineare in euro per un rialzo di un pb. Moltiplica ogni DV01 per lo shock in pb del suo nodo e somma con segno negativo. L’indice «lin» indica la stima lineare. Le lettere a e b identificano le due scadenze, anche quando sono diverse da uno e due anni. Conserva le cifre fino alla fine.',T`DV01_j=\frac{M_j}{10\,000},\quad\Delta P_{lin}=-P\frac{K_a h_a+K_b h_b}{10\,000}=-\frac{M_a h_a+M_b h_b}{10\,000}`],
  ['Quando puoi sommare le duration','Per due soli nodi che si spostano dello stesso h, raccogli h fuori dalla somma. Resta D, la duration aggregata rispetto a un movimento parallelo della curva spot. Questa sensibilità può differire dalla duration modificata (modified duration) rispetto al rendimento unico a scadenza. Due portafogli con identico D e uguale prezzo reagiscono allo stesso modo al primo ordine se il movimento è parallelo. Per prevedere l’effetto di una rotazione devi conservare le singole esposizioni.',T`D=K_a+K_b,\qquad\Delta P_{lin}=-PD\frac{h}{10\,000}`],
  ['Quale movimento renderebbe vera la stima?','Se conosci l’effetto lineare X, cioè la variazione stimata di prezzo in euro con il suo segno, moltiplica entrambi i lati della stima per meno diecimila diviso P. Sottrai il contributo noto del nodo a. Dividi per K del nodo b solo se diverso da zero. Con un’esposizione minima, anche un piccolo errore su X rende poco affidabile lo shock ricostruito.',T`h_b=\frac{-10\,000 X/P-K_a h_a}{K_b}`],
  ['Sotto o sopra il limite?','Se il mandato controlla la perdita di scenario, L è la parte positiva del calo in euro. Se il prezzo sale, L è zero. Confronta L con il massimale senza arrotondare prima. Il metodo lineare segue la retta tangente al prezzo. Con flussi fissi positivi e tassi superiori a meno 100%, la curva è convessa e sta sopra la tangente. La stima lineare può quindi segnalare una perdita eccessiva. Con obbligazioni rimborsabili in anticipo vanno riconsiderati anche i flussi.',T`L=\max(0,P-P'),\qquad L_{lin}=\max(0,-\Delta P_{lin})`],
  ['Prova rapida · Due quotazioni','Un portafoglio vale 200 €. Spostando il solo tasso breve di 10 pb verso il basso ottieni 200,12 €, verso l’alto 199,88 €. Il divario di 0,24 € riguarda venti pb. Per un solo pb sono circa 0,012 €.',T`K_a\approx\frac{200{,}12-199{,}88}{2\cdot200\cdot(10/10\,000)}=0{,}60,\quad DV01_a\approx\frac{200\cdot0{,}60}{10\,000}=0{,}012`],
  ['Prova rapida · Il dato mancante','Nello stesso esempio usa K breve pari a 0,6 e K lunga pari a 1,2. Se il tasso breve sale di 40 pb, quale shock lungo azzera il risultato lineare? Bastano 20 pb di discesa perché il nodo lungo pesa il doppio.',T`h_b=\frac{-10\,000\cdot0/200-0{,}6\cdot40}{1{,}2}=-20`],
  ['Un titolo con cedola','Per 500 € di capitale al 6% annuo ricevi 30 € e poi 530 €. Con tassi a pronti del 2% e del 4%, il prezzo supera il capitale. La cedola rende più dei due tassi di riferimento.',T`P=\frac{500\cdot0{,}06}{1+0{,}02}+\frac{500(1+0{,}06)}{(1+0{,}04)^2}\approx ${t(valore(30,530,.02,.04),2)}`]
 ];
 const simula=({a,h,k})=>{
  const b=1000-a,z=.03,w=.04,P=valore(a,b,z,w),R=valore(a,b,z+h/10000,w+k/10000);
  const x=a/(1+z)**2,y=2*b/(1+w)**3,X=-(h*x+k*y)/10000;
  const segno=v=>Math.abs(v)<1e-8?'resta fermo':v>0?'sale':'scende';
  return {dati:[['Primo pagamento',mon(a)+' tra un anno, tasso iniziale 3%'],['Secondo pagamento',mon(b)+' tra due anni, tasso iniziale 4%'],['Curva dopo lo shock',n(3+h/100)+'% a un anno e '+n(4+k/100)+'% a due anni']],
   indicatori:[['Valore dopo il movimento',R,EUR],['Variazione esatta',R-P,EUR],['Stima lineare',X,EUR]],
   lettura:'Il prezzo '+segno(R-P)+'. '+(h===k?'I nodi si muovono insieme. La durata aggregata basta per la stima lineare.':'La pendenza cambia di '+mov(k-h)+'. Il nodo con sensibilità monetaria maggiore è quello a '+(x>y?'un anno.':'due anni.'))+' '+(h===0&&k===0?'Senza shock ritrovi il valore iniziale.':'La variazione esatta supera quella lineare di '+n(R-P-X,5)+' € per la convessità del prezzo.'),
   passaggi:[
    ['Valore iniziale','Sconta separatamente i due pagamenti in euro. Il prezzo iniziale è inferiore alla loro somma di 1000 € perché i due tassi sono positivi.',T`P=${formula(a,b,z,w)}\approx ${t(P,2)}`],
    ['Sensibilità a un anno','La quota breve perde circa '+n(x/10000,4)+' € per pb di rialzo.',T`M_1=${nodo(a,z,1)}\approx ${t(x,4)},\quad K_1=\frac{${nodo(a,z,1)}}{${formula(a,b,z,w)}}\approx ${t(x/P,4)}`],
    ['Sensibilità a due anni','Qui lo sconto agisce per due periodi. Il valore per pb di rialzo è circa '+n(y/10000,4)+' €.',T`M_2=${nodo(b,w,2)}\approx ${t(y,4)},\quad K_2=\frac{${nodo(b,w,2)}}{${formula(a,b,z,w)}}\approx ${t(y/P,4)}`],
    ['Previsione locale','Il fattore diecimila converte i due movimenti in variazioni decimali. Il risultato è in euro.',T`\Delta P_{lin}=${stima(a,b,z,w,h,k)}\approx ${t(X,2)}`],
    ['Nuovo prezzo','Rifai il conto con i due tassi aggiornati senza spostare la data di valutazione.',T`P'=${dopo(a,b,z,w,h,k)}\approx ${t(R,2)}`],
    ['Effetto esatto','Sottrai il valore iniziale in euro. Il risultato è una variazione di valore oggi, anche se non hai venduto i titoli.',T`\Delta P=${dopo(a,b,z,w,h,k)}-\left(${formula(a,b,z,w)}\right)\approx ${t(R-P,2)}`]
   ]};
 };

 const semplice=' Tassi a pronti effettivi annui. Flussi certi in euro, senza opzioni, commissioni né imposte. La data di valutazione resta ferma.';
 const calcolo=(nome,N,c,z,w)=>{
  const P=valore(N*c,N*(1+c),z,w);
  return {tipo:'calcolo',livello:1,titolo:nome,caso:'Alla prima emissione Banca Riva valuta un titolo biennale a tasso fisso. Paga alla fine di ogni anno e rimborsa tutto il capitale alla seconda data.'+semplice,
   dati:[['Nominale',mon(N)],['Cedola annua',n(c*100)+'%'],['Curva',n(z*100)+'% a un anno e '+n(w*100)+'% a due anni']],
   domanda:'Quanto incassi alla seconda data? Quanto vale oggi l’intera obbligazione?',
   numeri:[['Incasso finale',N*(1+c),EUR,'Alla scadenza rientrano capitale e una sola cedola.'],['Prezzo totale',P,EUR,'Abbina il tasso breve alla prima cedola e quello biennale al secondo flusso. Il secondo denominatore va elevato al quadrato.']],
   opzioni:[],indizio:'Disegna due date. Alla seconda c’è un pagamento in più.',
   soluzione:[
    ['Cedola e capitale','Il primo incasso è la sola cedola di '+mon(N*c)+'. L’ultima data aggiunge il capitale.',T`F_2=${N}(1+${t(c)})=${t(N*(1+c))}`],
    ['Prezzo in euro','Il prezzo è '+(P>N?'sopra':'sotto')+' il nominale. Il tasso cedolare è '+(P>N?'più alto':'più basso')+' di entrambi i tassi a pronti.',T`P=\frac{${N}\cdot ${t(c)}}{1+${t(z)}}+\frac{${N}(1+${t(c)})}{(1+${t(w)})^2}\approx ${t(P,2)}`]
   ],
   difesa:'Spiega il verso dello scarto dal nominale. Cosa potrebbe invertirlo?',
   modello:'Oggi pagherei '+mon(P)+'. Per tutti e due gli anni il tasso cedolare è '+(P>N?'maggiore':'minore')+' del corrispondente tasso di mercato. Se entrambi i tassi passassero '+(P>N?'sopra':'sotto')+' la cedola, il prezzo si sposterebbe '+(P>N?'sotto':'sopra')+' la pari. Il ragionamento richiede pagamenti certi.'};
 };
 const scelta=breve=>({tipo:'scelta',livello:1,titolo:breve?'La verifica di gennaio':'Due estratti a giugno',
  caso:'La banca ha due titoli senza cedole nella stessa valuta. Il primo paga soltanto tra un anno, il secondo soltanto tra due anni. Entrambi gli incassi sono positivi.'+semplice,
  dati:[['Tasso a un anno',breve?'Aumenta':'Invariato'],['Tasso a due anni',breve?'Invariato':'Diminuisce'],['Valuta','Euro']],
  domanda:'Che cosa succede oggi ai prezzi dei due titoli?',numeri:[],indizio:'Confronta la data dell’unico incasso di ogni titolo con la data del tasso che si è mosso.',
  opzioni:[breve?['Scende soltanto il prezzo del primo.','Per ottenere lo stesso euro tra un anno oggi basta investire meno. Il secondo tasso resta fermo.']:['Sale soltanto il prezzo del secondo.','Per ricevere lo stesso rimborso biennale con un tasso più basso occorre investire di più oggi.'],
   breve?['Scendono i prezzi di entrambi.','Usando il nuovo tasso annuale su ogni periodo cambieresti anche il valore del titolo biennale malgrado il suo tasso sia fermo.']:['Salgono i prezzi di entrambi.','Il flusso annuale conserva lo stesso tasso di sconto. La discesa del biennale da sola non lo modifica.'],
   breve?['Sale soltanto il prezzo del primo.','Il tasso più alto è il nuovo costo opportunità. Il denaro contrattuale ricevuto resta uguale.']:['Scende soltanto il prezzo del secondo.','Stai riducendo anche l’incasso del titolo. Qui il pagamento è fisso e si riduce solo il fattore al denominatore.']],
  soluzione:[['Cerca il pagamento',breve?'Il titolo annuale ha il denominatore più alto di prima, il biennale conserva lo stesso. Il primo prezzo scende, il secondo resta fermo.':'La riduzione del secondo tasso riduce il denominatore al quadrato. Il prezzo biennale sale, quello annuale resta fermo.','']],
  difesa:'Come cambierebbe l’analisi per un biennale che paga anche una cedola annuale?',
  modello:breve?'La prima cedola perderebbe valore perché la sconto al nuovo tasso breve. Anche il biennale con cedola scenderebbe.':'La prima cedola resterebbe invariata in valore attuale. Solo il pagamento finale aumenterebbe di valore e il prezzo complessivo salirebbe.'});
 const errore=(primo,P,u,meno,piu)=>{
  const K=(meno-piu)/(2*P*u/10000),dv=P*K/10000;
  return {tipo:'errore',livello:2,titolo:primo?'La verifica del nodo triennale':'Il verbale di fine giornata',
   caso:'Un collega ha mosso solo il tasso a '+(primo?'tre':'cinque')+' anni. I prezzi forniti sono esatti per l’esercizio. La banca indica il DV01 come perdita lineare su un rialzo di un pb.',
   dati:[['Valore iniziale',mon(P)],['Con ribasso di '+u+' pb',mon(meno)],['Con rialzo di '+u+' pb',mon(piu)],['Conclusione del collega',primo?'Il divario tra le prove copre un passo di '+u+' pb.':'Perdo denaro al rialzo, dunque la mia duration è negativa.']],
   domanda:'Calcola la duration per nodo col metodo simmetrico e il DV01 del nodo. Come correggi la nota?',
   indizio:'Conta la distanza complessiva fra lo shock negativo e quello positivo. Confronta il prezzo alto con quello basso.',
   numeri:[['Duration per nodo',K,D,'Metti il prezzo con tasso più basso per primo. La distanza in decimali è due volte il passo diviso diecimila.'],['DV01 del nodo',dv,'€/pb','Con la convenzione di perdita positiva, dividi la differenza di prezzo tra i due lati per il numero totale di punti base.']],
   opzioni:[primo?['La distanza vale due passi.','Dal ribasso allo zero c’è un passo e dallo zero al rialzo un altro.']:['La sensibilità è positiva.','La definizione di duration cambia il segno alla pendenza relativa del prezzo. Il calo di prezzo al rialzo corrisponde quindi a una duration positiva.'],
   primo?['La distanza vale un passo.','Con un solo passo al denominatore raddoppi la pendenza in valore assoluto.']:['La sensibilità è negativa.','Confondi il segno della variazione di prezzo con quello della duration.'],
   ['La scadenza basta per stimarla.','Quel termine temporale da solo ignora il peso dei pagamenti su altre date e il prezzo iniziale.']],
   soluzione:[
    ['Un unico nodo','La distanza totale è '+2*u+' pb. La duration locale è circa '+n(K,2)+' anni. È positiva perché il prezzo con tasso in calo è maggiore.',T`K\approx\frac{${t(meno)}-${t(piu)}}{2\cdot ${P}\cdot(${u}/10\,000)}=${t(K,2)}`],
    ['Una variazione minima','Una salita di un punto base costa circa '+mon(dv)+'. Il prezzo potrebbe reagire diversamente per movimenti più ampi.',T`DV01\approx ${P}\frac{${t(meno)}-${t(piu)}}{2\cdot ${P}\cdot(${u}/10\,000)}\frac{1}{10\,000}=${t(dv,2)}`]],
   difesa:'È una stima del rischio totale? Motiva il segno e dichiara cosa manca.',
   modello:'Misuro una perdita di '+mon(dv)+' per ciascun pb di rialzo isolato. Se salgono anche gli altri tassi vanno inclusi i rispettivi nodi, se lo shock è grande rivaluto tutti i flussi.'};
 };
 const inverso=(P,a,b,h,X)=>{
  const k=(-10000*X/P-a*h)/b;
  return {tipo:'inverso',livello:2,titolo:X===0?'Una compensazione da ricostruire':'La riga mancante del rapporto',
   caso:'Il rapporto di Banca Riva perde l’ultima colonna. Il modello lineare considera soltanto i nodi a due e cinque anni. Le duration per nodo sono esatte per il calcolo.',
   dati:[['Valore iniziale',mon(P)],['Due anni','K pari a '+n(a)+(a===1?' anno':' anni')+' e shock di '+mov(h)],['Cinque anni','K pari a '+n(b)+' anni'],['Variazione lineare di prezzo',mon(X)]],
   domanda:'Quale movimento sul quinto anno è compatibile con il rapporto? Indica il segno.',
   indizio:'Riporta prima la variazione monetaria al prodotto tra duration e pb. Rimuovi il contributo noto prima di dividere.',
   numeri:[['Shock del nodo a cinque anni',k,BP,'Ricorda il meno davanti alla variazione monetaria e dividi per la sola duration del nodo mancante.']],opzioni:[],
   soluzione:[
    ['Isola il nodo lungo','Lo shock richiesto è '+mov(k)+'. Il verso è '+(k>0?'un rialzo.':'un ribasso.'),T`h_5=\frac{-10\,000\cdot ${p(X)}/${P}-${t(a)}\cdot ${p(h)}}{${t(b)}}=${t(k)}`],
    ['Controprova','La sostituzione nella stima lineare ricostruisce i '+mon(X)+' riportati.',T`\Delta P_{lin}=${differenza(P,a,b,h,k)}=${t(X)}`]],
   difesa:'Il movimento ricostruito è l’unica spiegazione possibile in un portafoglio reale?',
   modello:'Con solo due nodi e un’unica incognita trovo '+mov(k)+'. Se anche un terzo nodo con esposizione positiva si fosse mosso, la stessa variazione potrebbe derivare da più combinazioni.'};
 };

 const confronto=(P,h,k)=>{
  const cal=(a,b)=>-P*(a*h+b*k)/10000;
  const A=cal(.7,1.5),B=cal(1.5,.7),vince=A>B?'A':'B';
  const giusta=vince==='A'?'A beneficia di più del calo lungo.':'B beneficia di più del calo breve.';
  return {tipo:'confronto',livello:3,titolo:h>0?'Le riserve della filiale':'Il fondo per il nuovo impianto',
   caso:'Velonda mette a confronto due portafogli per la propria riserva. Vuole quello con la maggiore variazione di valore nello scenario indicato. Banca Riva distribuisce A e incassa una commissione solo se lo colloca. Il contratto impone di dichiararlo. Analizza i valori lordi di oggi con il modello lineare a due nodi.',
   dati:[['Valore di ogni portafoglio',mon(P)],['A · duration per nodo','0,7 anni sul biennale e 1,5 sul quinquennale'],['B · duration per nodo','1,5 anni sul biennale e 0,7 sul quinquennale'],['Shock per scadenza','Due anni '+mov(h)+', cinque anni '+mov(k)],['Rendimento passato','A +3,1% e B +2,6% nell’anno appena concluso']],
   domanda:'Calcola le due variazioni lineari con il segno. Quale conclusione spieghi a Velonda?',
   indizio:'Identifica per ogni portafoglio il nodo che aiuta e quello che penalizza. Con quale peso entrano nel calcolo?',
   numeri:[['Variazione di A',A,EUR,'A è più sensibile al quinto anno. Moltiplica ogni shock per la duration dello stesso nodo e ricorda il segno meno.'],['Variazione di B',B,EUR,'In B la maggiore esposizione è sul primo dei due nodi. Usa il valore di B senza sommare quello di A.']],
   opzioni:[[giusta,'Il guadagno sul nodo in calo supera la perdita sull’altro nodo nel portafoglio '+vince+'.'],
    ['I due risultati coincidono.','Con pari valore e duration aggregata avresti parità per uno spostamento parallelo, ma i due nodi si muovono in direzioni opposte.'],
    [vince==='A'?'B beneficia di più del rialzo breve.':'A beneficia di più del rialzo lungo.','Un nodo con duration positiva subisce una perdita quando il suo tasso sale.']],
   soluzione:[
    ['Un’informazione insufficiente','Le due duration aggregate valgono entrambe 2,2 anni. L’uguaglianza da sola non risponde al mandato.',T`D_A=0{,}7+1{,}5=1{,}5+0{,}7=D_B=2{,}2`],
    ['La proposta A','Il suo valore cambia di '+mon(A)+'. I rendimenti storici non entrano nello scenario.',T`\Delta P_A\approx ${differenza(P,.7,1.5,h,k)}=${t(A,2)}`],
    ['La proposta B','La variazione di B è '+mon(B)+'. Preferisci '+vince+' nello scenario indicato e rendi trasparente l’incentivo a collocare A.',T`\Delta P_B\approx ${differenza(P,1.5,.7,h,k)}=${t(B,2)}`]],
   difesa:'Scrivi la risposta alla tesoriera. Dichiara il conflitto, escludi il dato irrilevante e indica uno scenario che ribalterebbe la graduatoria.',
   modello:'La banca guadagna solo distribuendo A. Per il vostro criterio sceglierei '+vince+'. Le variazioni stimate sono '+mon(A)+' per A e '+mon(B)+' per B. Il risultato passato non misura questa esposizione. Invertendo entrambi i movimenti, a parità di pesi, si inverte il giudizio lineare. Prima di operare esaminerei anche i costi.'};
 };
 const decisione=(a,b,z,w,h,k,L)=>{
  const P=valore(a,b,z,w),R=valore(a,b,z+h/10000,w+k/10000),loss=P-R;
  const app=(a*h/(1+z)**2+2*b*k/(1+w)**3)/10000;
  const sfora=loss>L;
  return {tipo:'decisione',livello:3,titolo:sfora?'Il premio del responsabile':'Il limite della nuova riserva',
   caso:'Gestisci il controllo del rischio di Banca Riva. Un portafoglio di titoli senza cedole produce due incassi. Il mandato richiede una segnalazione se la perdita da rivalutazione completa supera il limite. Il bonus del responsabile dipende dall’assenza di segnalazioni. Ti chiede di trovare il modo di evitare l’allarme.'+semplice,
   dati:[['Un anno',mon(a)+' con tasso iniziale '+n(z*100)+'% e shock '+mov(h)],['Due anni',mon(b)+' con tasso iniziale '+n(w*100)+'% e shock '+mov(k)],['Prezzo totale iniziale',mon(P)],['Limite',mon(L)],['Stima lineare di perdita',mon(app)],['Utile del trimestre precedente','900 €']],
   domanda:'Ricalcola il prezzo totale e la perdita positiva con i nuovi tassi. Quale decisione rispetta il mandato?',
   indizio:'Separa il prezzo di oggi dal risultato trimestrale. Controlla se è la tangente o il nuovo prezzo a determinare l’obbligo.',
   numeri:[['Prezzo nello scenario',R,EUR,'Aggiorna i due tassi separatamente. Sconta il secondo incasso per due anni interi al nuovo tasso biennale.'],['Perdita da rivalutazione',loss,EUR,'Sottrai il nuovo prezzo da quello iniziale senza sottrarre profitti passati. Una perdita si inserisce qui come numero positivo.']],
   opzioni:[sfora?['Segnalare lo sforamento effettivo.','Il prezzo rivalutato implica una perdita superiore al massimale. Il bonus non cambia la regola.']:['Documentare la stima senza dichiarare uno sforamento.','La perdita da rivalutazione rientra nel limite anche se la stima locale lo supera.'],
    [sfora?'Evitare l’allarme grazie all’utile già maturato.':'Segnalare lo sforamento perché la stima supera il limite.',sfora?'L’utile di un periodo passato non riduce la perdita di scenario definita dal mandato.':'Il superamento riguarda la stima lineare. Il contratto richiede esplicitamente la rivalutazione.'],
    ['Pubblicare la media fra le due perdite.','La media non corrisponde al criterio approvato. Confondere una previsione locale e una valutazione completa impedisce di misurare l’errore di stima.']],
   soluzione:[
    ['Controllo dei dati','In euro, gli incassi scontati ai vecchi tassi tornano al prezzo iniziale.',T`P=${formula(a,b,z,w)}=${t(P,2)}`],
    ['Il rischio stimato','La perdita lineare di '+mon(app)+' è un avvertimento. La forma della relazione prezzo e tasso può incidere sulla decisione.',T`L_{lin}=\max\left(0,-\left(${stima(a,b,z,w,h,k)}\right)\right)\approx ${t(app,2)}`],
    ['Rivalutazione completa','Ottieni '+mon(R)+'. Invocare un utile storico mescolerebbe periodi e misure differenti.',T`P'=${dopo(a,b,z,w,h,k)}\approx ${t(R,2)}`],
    ['Decisione sul rischio','Perdita di '+mon(loss)+', '+(sfora?'oltre':'entro')+' il limite di '+mon(L)+'. È inferiore alla perdita lineare, come atteso per questi flussi fissi positivi.',T`L=\max\left(0,${t(P,2)}-\left(${dopo(a,b,z,w,h,k)}\right)\right)\approx ${t(loss,2)}`]],
   difesa:'Redigi la nota per il comitato. Come gestisci la richiesta del responsabile? Quale diverso limite cambierebbe la decisione?',
   modello:'Comunicherei sia la perdita lineare di '+mon(app)+' sia la perdita rivalutata di '+mon(loss)+'. '+(sfora?'Segnalo il superamento. Con un limite di 350 € rientreremmo.':'Il mandato è rispettato. Con un limite di 420 € scatterebbe la segnalazione.')+' Documenterei la pressione legata al premio e chiederei una revisione indipendente, senza scegliere il metodo in base al bonus.'};
 };
 return {id:'curva',code:'Ob2',titolo:'Il tasso breve sale, il lungo scende',tema:'Curva dei tassi',
  chiavi:['studio-Ob2-1','studio-Ob2-5','mercati-Ob2-5','studio27-II-026.10'],
  obiettivo:'Ricostruisci il prezzo per scadenza, misura la sensibilità a un nodo e individua quando una duration aggregata può nascondere una perdita.',
  pre:'Un’obbligazione è un prestito. Chi la compra ha diritto ai pagamenti previsti. Il nominale è il capitale promesso al rimborso, la cedola è il pagamento periodico di interessi. Per confrontare importi futuri riporta ciascuno a oggi. Qui i pagamenti sono certi e non cambiano con i tassi.',
  previsione:'Banca Riva deve ricevere 400 € tra un anno e 600 € tra due. Il tasso a un anno passa dal 3% al 4%, quello a due anni dal 4% al 3,25%. Il pacchetto acquista o perde valore oggi? Su quale incasso punteresti per spiegare il risultato?',
  intuizione:'Quando il rendimento richiesto sale, oggi basta meno denaro per ottenere uno stesso pagamento futuro. La prima promessa perde valore. Sulla seconda il tasso cala e lo sconto si riduce per due anni. Qui prevale il guadagno sul pagamento lontano. Spostando abbastanza denaro sulla prima data il risultato cambia segno.',
  passi,schede:{calcolo:[1,2],errore:[5,6,7],inverso:[7,9],confronto:[3,7,8],decisione:[1,3,4,6,7,10]},
  limite:'Il modello assegna un tasso indipendente a ogni data di incasso. Con flussi tra due nodi devi dichiarare come stimi i tassi intermedi e come propaghi gli spostamenti. Anche due nodi estremi invariati possono nascondere una variazione al centro. In presenza di rischio di credito, opzioni o rimborsi anticipati devi aggiornare anche premi e pagamenti attesi.',
  ponte:'Ora ricostruisci il valore di ciò che la banca incassa e di ciò che deve pagare. La differenza aiuta a capire il rischio sul patrimonio economico.',
  esempio:{a:400,h:100,k:-75},leve:[['a','Pagamento a un anno',100,900,100,'€'],['h','Movimento a un anno',-150,150,25,BP],['k','Movimento a due anni',-150,150,25,BP]],
  esperimento:'I due incassi sommano sempre 1000 €. Aumenta il primo da 400 a 800 € a parità di shock e osserva il cambio di segno. Poi allinea i due movimenti a +100 pb. Azzera entrambi per controllare il valore di partenza.',
  simula,prove:[calcolo('Le officine del porto',1000,.05,.03,.04),calcolo('Il prestito della cooperativa',2000,.02,.05,.035),scelta(true),scelta(false),errore(true,100000,10,100121,99881),errore(false,40000,5,40046.2,39954.2),inverso(50000,.5,1.25,50,0),inverso(80000,1,1.5,-30,-240),confronto(100000,50,-30),confronto(150000,-20,40),decisione(5100,10816,.02,.04,100,200,425),decisione(3060,8820,.02,.05,-75,250,340)]};
})());
