// Albero a due periodi. Ogni scenario sposta i tre tassi brevi, con pesi invariati.
const bivio88=(()=>{
 const T=tex84,n=n84,t=t84,p=par84;
 const esempio={x:0,c:5,k:100,h:0};
 function curva(x){
  const a=.04+x/1e4,b=.02+x/1e4,u=.06+x/1e4;
  const z=1/(1+a),w=.5*z*(1/(1+b)+1/(1+u));
  return {a,b,u,z,w};
 }
 const base=curva(0),f=(1-base.w)/(base.z+base.w);
 function prezzo({x,c,k}){
  const {a,b,u,z,w}=curva(x);
  const nodi=[b,u].map(r=>{
   const v=(100+c)/(1+r),pari=Math.abs(v-k)<1e-9,call=!pari&&v>k;
   return {r,v,pari,call,m:call?k:v};
  });
  const libero=c*z+(100+c)*w,rich=(c+.5*(nodi[0].m+nodi[1].m))*z;
  const swap=100*(1-w-f*(z+w));
  return {a,b,u,z,w,nodi,libero,rich,swap,diritto:libero-rich,quanti:nodi.filter(o=>o.call).length};
 }
 function calcola(d){
  const z=prezzo(d),prima=prezzo({...d,x:0}),basso=prezzo({...d,x:d.x-50}),alto=prezzo({...d,x:d.x+50});
  const durata=(basso.rich-alto.rich)/(.01*z.rich);
  const conv=(basso.rich+alto.rich-2*z.rich)/(.005**2*z.rich);
  const a=prezzo({...d,x:-1}),b=prezzo({...d,x:1});
  const dv=(a.rich-b.rich)/2,ds=(b.swap-a.swap)/2;
  const hedge=100*dv/ds,delta=z.rich-prima.rich,netto=delta+d.h*z.swap/100;
  return {...z,prima,basso,alto,durata,conv,dv,ds,hedge,delta,netto};
 }
 const passi=[
  ['Chi decide','Banca Riva presta 100 € per due anni all’impresa Velonda. Una cedola C è l’interesse annuale in euro per 100 € di nominale. Alla fine del primo anno la banca incassa C in ogni caso. Subito dopo, l’emittente ha una sola occasione per chiudere il debito versando il prezzo K. È una facoltà di richiamo (call option). Se rinuncia, pagherà capitale e seconda cedola un anno più tardi.',''],
  ['Due futuri possibili','Il tasso annuo effettivo di oggi è a. Fra un anno il tasso per l’anno rimanente può essere basso b o alto u. Partiamo dal 4% oggi, poi dal 2% o dal 6%. Uno spostamento x di 100 punti base (pb) somma 0,01 a ciascun tasso. Muoviamo i tassi brevi dell’albero. La curva dei tassi a pronti risultante non deve muoversi esattamente in parallelo.',T`(a,b,u)=(0{,}04+s,0{,}02+s,0{,}06+s),\quad s=\frac{x}{10000}`],
  ['Scegli dopo aver visto il ramo','Un euro tra un anno vale oggi un euro diviso per uno più il tasso. A fine anno uno, nel ramo con tasso r, continuare costa a Velonda V in valore attuale. Se V supera K, conviene richiamare. Quando V e K coincidono, assumiamo che aspetti. L’importo M è il valore in quel momento dopo la cedola. Se il titolo continua, M è un valore e non un pagamento.',T`V(r)=\frac{100+C}{1+r},\qquad M(r)=\min(K,V(r))`],
  ['Torna a oggi','La banca subisce la scelta più economica per l’emittente in ogni ramo. La media usa i pesi di valutazione neutrali al rischio (risk-neutral probabilities) del modello, metà per ramo. Non esprimono le probabilità storiche. Somma la prima cedola una volta e sconta fino a oggi. Scambiare la media con il minimo impedirebbe all’emittente di reagire al tasso osservato.',T`P=\frac{C+\frac{M(b)+M(u)}{2}}{1+a}`],
  ['Isola il valore del diritto','B è il prezzo senza facoltà di richiamo. Ripeti il calcolo lasciando V in entrambi i rami. La differenza A è quanto cede la banca all’emittente sul prezzo. A non può essere negativa perché il minimo può solo ridurre il valore del ramo. A parità di cedola e di credito verifica anche il prezzo offerto prima di scegliere.',T`B=\frac{C+\frac{V(b)+V(u)}{2}}{1+a},\qquad A=B-P`],
  ['Misura la pendenza','Rivaluta P al centro scelto, poi con tutti i tassi brevi più bassi e più alti di h. Qui h vale 50 pb, cioè 0,005. In ogni scenario torna a decidere sul rimborso. P con il meno è il prezzo al ribasso dei tassi. Il divario diviso per due volte h stima la sensibilità in euro. Dividi ancora per il prezzo centrale e ottieni la duration effettiva (effective duration) in anni rispetto a questo movimento dell’albero.',T`D=\frac{P_{-}-P_{+}}{2Ph}`],
  ['La curva si piega','Se il guadagno al ribasso è inferiore alla perdita al rialzo, la media dei prezzi laterali è sotto quello centrale. La convessità effettiva (effective convexity) in anni quadrati è negativa su questo intervallo. La seconda differenza divide per il quadrato dello spostamento perché un termine quadratico varia con h al quadrato. Vicino al punto di esercizio il numero dipende molto dal passo scelto.',T`G=\frac{P_{-}+P_{+}-2P}{Ph^2}`],
  ['Quanto vale un euro futuro','Per lo swap serve il prezzo di un euro certo a uno e a due anni. Z sconta il primo anno. W sconta il secondo nei due rami e torna a oggi. Lavoriamo con una sola curva, senza insolvenza, costi, garanzie o margini di credito.',T`Z=\frac{1}{1+a},\qquad W=\frac{1}{2(1+a)}\left(\frac{1}{1+b}+\frac{1}{1+u}\right)`],
  ['Il contratto che paga fisso','Nello swap la banca paga ogni anno il tasso fisso F e riceve il variabile, senza scambio del capitale. Valutiamo al momento iniziale prima del primo fissaggio. La gamba variabile per euro vale 1 meno W, come un prestito a tasso variabile alla pari privato del capitale finale. La fissa vale F volte la somma dei fattori. Il tasso equo iniziale pareggia i valori. Il pedice zero indica l’albero di partenza.',T`F=\frac{1-W_0}{Z_0+W_0},\quad S=100\left[1-W-F(Z+W)\right]`],
  ['Protezione locale','S è il valore per 100 € di swap, positivo se prevale la gamba ricevuta. Al centro iniziale, d misura la perdita del titolo in euro per pb (DV01), g il guadagno dello swap per pb. Usa un passo di un solo pb per la copertura. H è il nozionale in euro per 100 € di titolo. Imporre un saldo locale nullo dà H con l’asterisco. Per shock grandi ricalcola i due prezzi.',T`d=\frac{P(-1)-P(1)}{2},\quad g=\frac{S(1)-S(-1)}{2},\quad H^*=100\frac{d}{g}`],
  ['Il controllo del comitato','Lo swap nasce a valore zero e il fisso resta quello iniziale. Il saldo J combina il cambiamento del titolo e il valore dello swap in euro. Il limite interno L misura la perdita massima ammessa in uno scenario. Una violazione richiede J inferiore a meno L. Per un capitale N moltiplica i prezzi per N diviso 100. Distingui sempre la variazione di valore oggi dagli incassi futuri.',T`J=P-P_0+\frac{H}{100}S,\qquad J_N=\frac{N}{100}J`],
  ['Se il debitore è una famiglia','Una famiglia può estinguere solo parte del mutuo, incontrare costi di rifinanziamento o traslocare. Per un portafoglio di mutui stima quanta parte del saldo residuo tornerà prima. Applicare a ogni famiglia la regola di Velonda può produrre una copertura eccessiva o insufficiente.',''],
  ['Tre contratti a confronto','Il titolo ordinario mantiene il piano dei flussi. Nel richiamabile (callable bond) decide l’emittente. Nel titolo con opzione di vendita (putable bond) il creditore può chiedere il rimborso alle condizioni pattuite. A parità di importo investito confronta le duration calcolate con il prezzo di ciascun titolo. Il prezzo da solo non dà una graduatoria del rischio.',T`D_i=\frac{P_{i,-}-P_{i,+}}{2P_{i,0}h}`],
  ['Un confronto numerico','Un titolo ha prezzi 93, 90 e 88 € per 100 € nominali, da un ribasso di 100 pb a un rialzo di 100 pb con il valore iniziale al centro. Un altro ha prezzi 113, 110 e 108 €. La differenza fra gli estremi è identica, ma su 110 € investiti pesa meno che su 90 €. A parità di capitale il secondo è meno sensibile su questo intervallo.',T`D_1=\frac{93-88}{2\cdot90\cdot0{,}01}\approx2{,}78,\quad D_2=\frac{113-108}{2\cdot110\cdot0{,}01}\approx2{,}27`]
 ];
 const formule=(c,k,r)=>T`\frac{100+${t(c)}}{1+${p(r)}}`;
 const eq=(d,libero=false)=>{
  const {b,u,a}=curva(d.x);
  const ramo=r=>libero?formule(d.c,d.k,r):T`\min\left(${t(d.k)},${formule(d.c,d.k,r)}\right)`;
  return T`\frac{${t(d.c)}+\frac{${ramo(b)}+${ramo(u)}}{2}}{1+${p(a)}}`;
 };
 function calcoli(d){
  const z=calcola(d),o={...d,x:0},q=t(z.rich,9),l=t(z.basso.rich,9),u=t(z.alto.rich,9);
  return [
   ['Primo anno e due rami','Conserva i tassi in decimali. Il segno dello spostamento si applica a tutti i nodi.',T`s=\frac{${p(d.x)}}{10000}=${t(d.x/10000)},\quad a=${t(z.a)},\quad b=${t(z.b)},\quad u=${t(z.u)}`],
   ...z.nodi.map((v,i)=>[i?'Ramo alto':'Ramo basso',v.call?'Conviene pagare subito il prezzo di richiamo. Aggiungi la cedola solo quando torni a oggi.':v.pari?'Valori uguali. Per ipotesi il titolo continua.':'Conviene lasciare il titolo in vita. La prima cedola resta dovuta.',T`M(${t(v.r)})=\min\left(${t(d.k)},${formule(d.c,d.k,v.r)}\right)\approx ${t(v.m,6)}`]),
   ['Con e senza richiamo','Entrambi i prezzi sono in euro per 100 € nominali. Il prezzo con richiamo non può superare quello libero.',T`P=${eq(d)}\approx ${q}`],
   ['Prezzo libero e costo del diritto','La differenza è il valore dell’opzione oggi, anche se il rimborso non è certo.',T`B=${eq(d,true)}\approx ${t(z.libero,9)},\qquad A\approx ${t(z.libero,9)}-${q}\approx ${t(z.diritto,4)}`],
   ['Ribasso di altri 50 pb','Ricalcola anche i minimi e mantieni le cifre interne.',T`P_{-}=${eq({...d,x:d.x-50})}\approx ${l}`],
   ['Rialzo di altri 50 pb','I due spostamenti partono dallo stesso scenario centrale.',T`P_{+}=${eq({...d,x:d.x+50})}\approx ${u}`],
   ['Duration e convessità','La prima misura è in anni e la seconda in anni quadrati. Le cifre mostrate sono arrotondate solo per la lettura.',T`D\approx\frac{${l}-${u}}{2\cdot ${q}\cdot0{,}005}\approx ${t(z.durata,4)},\quad G\approx\frac{${l}+${u}-2\cdot ${q}}{${q}\cdot0{,}005^2}\approx ${t(z.conv,3)}`],
   ['La curva iniziale','Prezzi a uno e due anni per euro di rimborso.',T`Z_0=\frac{1}{1+0{,}04}\approx ${t(base.z,9)},\quad W_0=\frac{1}{2(1+0{,}04)}\left(\frac{1}{1+0{,}02}+\frac{1}{1+0{,}06}\right)\approx ${t(base.w,9)}`],
   ['Tasso fisso iniziale','Il fisso annuale vale circa '+n(100*f,4)+'% e resta fermo dopo lo shock.',T`F\approx\frac{1-${t(base.w,9)}}{${t(base.z,9)}+${t(base.w,9)}}\approx ${t(f,9)}`],
   ['Sconto nello scenario','Il tasso fisso contrattuale non cambia al variare dei fattori.',T`Z=\frac{1}{1+${p(z.a)}}\approx ${t(z.z,9)},\quad W=\frac{1}{2(1+${p(z.a)})}\left(\frac{1}{1+${p(z.b)}}+\frac{1}{1+${p(z.u)}}\right)\approx ${t(z.w,9)}`],
   ['Valore del pagatore fisso','Se lo scenario è quello iniziale lo swap vale zero.',T`S\approx100\left[1-${t(z.w,9)}-${t(f,9)}(${t(z.z,9)}+${t(z.w,9)})\right]\approx ${t(z.swap,9)}`],
   ['Punto di partenza','Per confrontare lo stesso contratto mantieni K e la cedola costanti. Cambiano solo i tassi.',T`P_0=${eq(o)}\approx ${t(z.prima.rich,9)}`],
   ['La taglia che neutralizza un punto base','Applica le formule di P e S a −1 e +1 pb rispetto al punto di partenza. Ogni valore è per 100 €. Questo è il nozionale indicato dal pulsante di copertura.',T`H^*\approx100\frac{(${t(prezzo({...o,x:-1}).rich,9)}-${t(prezzo({...o,x:1}).rich,9)})/2}{(${t(prezzo({...o,x:1}).swap,9)}- (${t(prezzo({...o,x:-1}).swap,9)}))/2}\approx ${t(z.hedge,4)}`],
   ['Saldo della scelta attuale','Per la variazione complessiva moltiplica il valore del derivato per il rapporto tra il nozionale scelto e 100.',T`J\approx ${q}-${t(z.prima.rich,9)}+\frac{${t(d.h,8)}}{100}(${t(z.swap,9)})\approx ${t(z.netto,4)}`]
  ];
 }


 function nota(seconda){
  const [a,b,u,c,k]=seconda?[.05,.03,.08,4,102]:[.03,.01,.07,6,101];
  const B=(100+c)/(1+b),U=(100+c)/(1+u),P=(c+.5*(Math.min(k,B)+Math.min(k,U)))/(1+a),L=(c+.5*(B+U))/(1+a);
  const formula=libero=>{
   const M=r=>libero?formule(c,k,r):T`\min\left(${k},${formule(c,k,r)}\right)`;
   return T`\frac{${c}+\frac{${M(b)}+${M(u)}}{2}}{1+${t(a)}}`;
  };
  return {tipo:'errore',livello:3,titolo:seconda?'Un premio nella brochure':'La nota per il cliente',
   caso:'Banca Riva distribuisce una nuova emissione biennale di Velonda e riceve una commissione dall’impresa. L’emittente può richiamare una sola volta, dopo la prima cedola. Il commerciale sostiene che il diritto riduca sempre il prezzo e che la banca possa omettere il compenso perché non entra nel calcolo. Il mandato impone di comunicare i conflitti al cliente prima di proporre il titolo.',
   dati:[['Nominale e cedola annua','100 € e '+c+' €'],['Prezzo di richiamo',k+' €'],['Tassi effettivi annui','Oggi '+n(100*a)+'%, tra un anno '+n(100*b)+'% o '+n(100*u)+'%'],['Pesi neutrali al rischio','50% per ramo, costi e rischio di credito esclusi'],['Rimborso alla scadenza','100 € oltre alla cedola']],
   domanda:'Stima il prezzo richiamabile e il valore del diritto per l’emittente. Quale nota puoi firmare?',
   numeri:[['Titolo richiamabile',P,'€','Tratta la cedola di fine primo anno separatamente dal minimo in ogni nodo.'],['Diritto di richiamo',L-P,'€','Sottrai il prezzo del titolo richiamabile dal valore con i soli flussi originari, prima di arrotondare.']],
   opzioni:[seconda?['Nessun esercizio nel modello. Dichiaro la commissione.','Nemmeno nel ramo basso la prosecuzione costa più del richiamo. Il conflitto resta.']:['Esercizio solo nel ramo basso. Dichiaro la commissione.','Solo in quel ramo si risparmia sul debito. Il mandato richiede comunque trasparenza.'],
    seconda?['Nel ramo basso conviene richiamare. Dichiaro la commissione.','Un tasso sotto la cedola non basta. Controlla se il valore supera anche il premio di richiamo.']:['Nessun esercizio nei due rami. Dichiaro la commissione.','Nel ramo basso il valore della promessa residua supera quanto basta per cancellarla.'],
    ['Espongo entrambi i prezzi e ometto la commissione.','La correttezza aritmetica non soddisfa da sola il mandato. Il compenso può influenzare la raccomandazione.']],
   indizio:'Se fossi Velonda, pagheresti il premio pur di cancellare una promessa che oggi vale meno? Separa la scelta dell’impresa dall’obbligo verso il cliente.',
   soluzione:[['Valore residuo','Confronta ciascun valore con '+k+' €. La prima cedola è già stata staccata.',T`V_b=${formule(c,k,b)}\approx ${t(B,6)},\quad V_u=${formule(c,k,u)}\approx ${t(U,6)}`],
   ['Prezzo con il diritto','I pesi di un mezzo intervengono dopo la scelta.',T`P=${formula(false)}\approx ${t(P,2)}`],
   ['Costo del diritto','La differenza è in euro per 100 € nominali. Qui vale '+n(L-P,2)+' €.',T`A=${formula(true)}-${formula(false)}\approx ${t(L-P,2)}`]],
   difesa:'Riscrivi la nota in due frasi. Rivela il conflitto e indica quale cambiamento del contratto potrebbe invertire la decisione nel ramo basso.',
   modello:'Segnalo che Velonda ci remunera per la distribuzione. '+(seconda?'Il diritto vale zero in questi due stati, ma con richiamo a 100 € diventerebbe conveniente esercitare nel ramo basso.':'La possibilità di chiudere il debito limita il prezzo in questo modello. Con un rimborso a 106 € il ramo basso non giustificherebbe più l’esercizio.')};
 }
 function voto(seconda){
  const [N,P0,P,H,S,L]=seconda?[250000,101,96.2,80,5.25,2000]:[400000,102,104.1,75,-3.6,2000];
  const J=N/100*(P-P0+H*S/100),G=N/100*(P-P0);
  return {tipo:'decisione',livello:3,titolo:seconda?'Il voto del comitato rischi':'Il limite della filiale',
   caso:'Il comitato controlla una posizione diversa dal simulatore. Il desk ha rivalutato un titolo richiamabile e uno swap pagatore fisso nello stesso scenario istantaneo di '+(seconda?'rialzo.':'ribasso.')+' Il contratto swap valeva zero alla partenza. Se la perdita del portafoglio supera il limite, devi avvisare il responsabile e chiedere un riesame. La verifica riguarda soltanto questo scenario.',
   dati:[['Nominale del titolo',n(N)+' €'],['Prezzo iniziale e dopo lo shock',n(P0)+' € e '+n(P)+' € per 100 € nominali'],['Nozionale swap',H+' € per 100 € di titolo'],['Valore finale del pagatore fisso',n(S)+' € per 100 € di swap'],['Perdita massima ammessa',L+' €'],['Ricavi storici del desk','85000 €']],
   domanda:'Calcola la variazione del solo titolo e il saldo complessivo in euro, con segno. Come riferisci l’esito?',
   numeri:[['Variazione del titolo',G,'€','Sottrai il prezzo iniziale e moltiplica per il numero di blocchi di 100 € di nominale.'],['Saldo con lo swap',J,'€','Il derivato è quotato per 100 € di swap. Converti prima il nozionale effettivo e conserva il segno.']],
   opzioni:[seconda?['Entro il limite. Segnalo la perdita e richiedo altri scenari.','Il guadagno del derivato compensa gran parte della perdita. Ripeti il controllo su movimenti diversi.']:['Oltre il limite. Segnalo il saldo e chiedo il riesame.','La perdita dello swap supera il guadagno sul titolo e la tolleranza ammessa.'],
    seconda?['Oltre il limite. Uso la sola perdita dell’obbligazione.','Il vincolo riguarda entrambe le posizioni. Il risultato del pagatore fisso riduce la perdita.']:['Entro il limite. Considero solo il guadagno sul titolo.','Il titolo sale ma il derivato perde. Il mandato richiede il saldo delle due posizioni.'],
    ['Entro il limite. Compenso con i ricavi storici del desk.','Quei ricavi sono esterni allo scenario e al perimetro del mandato.']],
   indizio:'Prima calcola il numero di blocchi di 100 € per ogni strumento. Leggi il limite come una soglia di perdita sul totale.',
   soluzione:[['Titolo in euro','Il prezzo dello scenario incorpora già le nuove scelte di richiamo.',T`\Delta B=\frac{${N}}{100}(${t(P)}-${t(P0)})=${t(G,2)}`],
   ['Somma delle due posizioni','La banca '+(seconda?'rispetta':'supera')+' il limite di '+L+' € di perdita. Il saldo è '+n(J,2)+' €.',T`J_N=\frac{${N}}{100}\left[${t(P)}-${t(P0)}+\frac{${H}}{100}(${p(S)})\right]=${t(J,2)}`]],
   difesa:'Scrivi il verbale indicando la fonte della perdita e un controllo da fare prima di cambiare il nozionale.',
   modello:seconda?'La perdita netta di 1500 € è entro il limite. Lo swap attenua la discesa del titolo. Una soglia di 1000 € imporrebbe il riesame. Prima di aumentare la copertura provo un ribasso che anticipi il rimborso.':'La copertura trasforma il guadagno del titolo in una perdita netta di 2400 €. Segnalo lo sforamento e simulo uno swap più piccolo anche in rialzo. Un limite di 2500 € cambierebbe l’esito del controllo.'};
 }
 function confronto(seconda){
  const dati=seconda?[[97,96,94.2],[102.45,100,97.65],[106,104,103.1]]:[[99.2,98,96.2],[102.45,100,97.65],[104.2,102,100.45]];
  const nomi=['Richiamabile','Ordinario','Con put'];
  const valori=dati.map(([l,p,u])=>(l-u)/(.01*p));
  const i=seconda?2:0,j=2-i;
  return {tipo:'confronto',livello:3,titolo:seconda?'Un posto in portafoglio':'I tre prestiti del distretto',
   caso:'Il fondo della banca può acquistare un solo titolo. Il mandato minimizza la duration effettiva per lo stesso capitale investito. Scadenza, cedole e rischio di credito coincidono. Cambia la facoltà di chiudere il debito. Il modello aggiorna l’esercizio a spread e volatilità invariati. Ogni terna indica il prezzo dopo un ribasso di 50 pb, il prezzo attuale e quello dopo un rialzo di 50 pb, in euro per 100 € di nominale.',
   dati:dati.map((a,i)=>[nomi[i],a.map(x=>n(x,2)+' €').join(' · ')]),
   domanda:'Calcola le tre duration effettive. Quale contratto rispetta meglio il mandato?',
   numeri:valori.map((v,i)=>[nomi[i],v,'anni','Usa il prezzo centrale di questo titolo e il doppio del passo decimale. I tre prezzi centrali sono diversi.']),
   opzioni:[[nomi[i],'La minore sensibilità relativa è '+n(valori[i],2)+' anni. È una proprietà dei prezzi di questo scenario.'],
   [nomi[1],'Il titolo senza opzioni ha flussi certi nel modello, ma qui è quello con la massima sensibilità.'],
   [nomi[j],'La facoltà contrattuale cambia la risposta ai tassi. Qui la sua duration di '+n(valori[j],2)+' anni supera quella del titolo scelto.']],
   indizio:'Confronta sensibilità per euro investito. Due portafogli con la stessa spesa iniziale possono acquistare quantità diverse di nominale.',
   soluzione:dati.map(([l,b,u],i)=>[nomi[i],'La differenza tra i due prezzi laterali è '+n(l-u,2)+' €. Per confrontare capitali uguali la rapporti al prezzo centrale di '+n(b,2)+' €.',T`D\approx\frac{${t(l)}-${t(u)}}{2\cdot ${t(b)}\cdot0{,}005}\approx ${t(valori[i],2)}`]),
   difesa:'Spiega chi controlla l’esercizio del contratto scelto. Se il mandato riguardasse solo il rialzo dei tassi, quale verifica faresti?',
   modello:(seconda?'Scelgo la put. Il creditore può chiedere il rimborso alle condizioni del contratto, limitando la perdita in rialzo.':'Scelgo il richiamabile. La facoltà dell’emittente comprime soprattutto il guadagno al ribasso. La put potrebbe proteggere meglio in rialzo.')+' Per un mandato unilaterale confronterei la perdita percentuale di ciascun titolo nel solo scenario di rialzo. La duration simmetrica riassume entrambe le direzioni.'};
 }

 return {id:'bivio',code:'Ob2',titolo:'Il bivio di Velonda',tema:'Comitato di Banca Riva',chiavi:['studio-Ob2-8','mercati-Ob2-8','studio27-II-028.10','studio-De3-3'],
  pre:'Un titolo è la promessa di pagare cedole e capitale. La banca che lo detiene incassa i flussi. Il suo valore oggi si ottiene riportando ogni euro futuro alla data di valutazione.',
  previsione:'I tassi scendono di due punti percentuali. Chi guadagna di più, la banca che può attendere la scadenza o quella che deve accettare il rimborso anticipato?',
  obiettivo:'Ricostruisci i pagamenti, confronta i prezzi e valuta se lo swap tutela la banca anche per movimenti ampi.',
  intuizione:'Velonda può rifinanziarsi a meno se i tassi scendono. La banca rischia di riavere i soldi quando reinvestirli rende meno. Chi ha venduto questa libertà deve darle un prezzo.',
  limite:'Il modello ha due rami, una sola data di richiamo e pesi fissi. In un albero calibrato sul mercato si ricostruiscono le curve di scenario e si controllano volatilità e spread. La sensibilità calcolata qui vale per gli spostamenti specificati. Un buon abbinamento per un punto base può lasciare una perdita per duecento.',
  esempio,prezzo,calcola,calcoli,passi,schede:{errore:[2,3,4],decisione:[10],confronto:[5,12]},prove:[nota(false),nota(true),voto(false),voto(true),confronto(false),confronto(true)]};
})();

