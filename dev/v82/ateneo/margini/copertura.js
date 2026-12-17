moduli86.push((()=>{
 const T=tex84,n=n84,t=t84,p=par84,M='mln €',P='%';
 const e=x=>n(x)+' milioni di euro',bp=x=>n(x)+' punti base';
 const verso=N=>N>0?'paga fisso e riceve variabile':N<0?'riceve fisso e paga variabile':'nessuno swap';
 const anno='Importi in milioni di euro. Confronta dodici mesi con lo scenario iniziale senza shock né nuova operazione. I saldi sono costanti. Le poste sensibili si adeguano da subito e per tutto l’anno. Il resto del bilancio è fisso. Interessi semplici, nessun altro costo, nessun minimo sui tassi.';
 const ipotesi='La gamba fissa e quella variabile dello swap si compensano nello scenario iniziale. I punti base indicano spostamenti annui rispetto a quello scenario.';
 const base=(A,B,D,b,h)=>[['Prestiti sensibili',e(A)],['Debito variabile sul mercato',e(B)],['Depositi',e(D)+' con trasmissione al '+n(b)+'%'],['Movimento del tasso di riferimento',bp(h)]];
 const derivato=(N,s,m=0)=>[['Swap della banca',e(Math.abs(N))+', '+verso(N)],['Movimento dell’indice dello swap',bp(s)],['Primi mesi già fissati',n(m)+' su 12']];
 const alternativa=(F,k)=>['Alternativa a tasso fisso','Sostituisci '+e(F)+' di debito variabile di mercato con un prestito a tasso fisso per tutto l’anno. Costa '+bp(k)+' in più del vecchio tasso prima dello shock.'];
 const gap=(A,B,D,b)=>A-B-D*b/100;
 const tg=(A,B,D,b)=>T`G=${A}-${B}-${D}\cdot ${t(b/100)}=${t(gap(A,B,D,b))}`;
 const d0=(g,h)=>g*h/10000;
 const ds=(N,s,m)=>N*s*(12-m)/120000;
 const sw=(g,h,N,s,m=0)=>d0(g,h)+ds(N,s,m);
 const fisso=(g,h,F,k)=>((g+F)*h-F*k)/10000;
 const prima=(g,h)=>['Senza copertura','La differenza rispetto al margine iniziale è di '+e(d0(g,h))+'. La parte fissa produce ancora interessi, ma qui interessa solo la variazione.',T`\Delta M_0=${p(g)}\cdot\frac{${p(h)}}{10\,000}=${t(d0(g,h))}`];
 const ricevi=(N,s,m=0)=>['Effetto dello scambio','Il movimento della gamba variabile incide per '+(12-m)+' mesi. La gamba fissa conserva il suo tasso. Il saldo aggiuntivo per la banca è di '+e(ds(N,s,m))+'.',T`\Delta S=${p(N)}\cdot\frac{12-${m}}{12}\cdot\frac{${p(s)}}{10\,000}=${t(ds(N,s,m))}`];
 const dopo=(g,h,N,s,m=0)=>['Con lo swap','Il margine annuo cambia di '+e(sw(g,h,N,s,m))+'. '+(Math.abs(sw(g,h,N,s,m))<1e-8?'Nello scenario i due movimenti si annullano.':sw(g,h,N,s,m)>0?'Il risultato supera quello di partenza.':'Resta una perdita rispetto alla base.'),T`\Delta M_S=\frac{${p(g)}\cdot ${p(h)}+${p(N)}\cdot\frac{12-${m}}{12}\cdot ${p(s)}}{10\,000}=${t(sw(g,h,N,s,m))}`];
 const rinnovo=(g,h,F,k)=>['Con la nuova raccolta','Il vecchio debito su '+e(F)+' esce dalla parte variabile. Il sovrapprezzo fisso resta dovuto anche se i tassi non cambiano. Il margine varia di '+e(fisso(g,h,F,k))+'.',T`\Delta M_F=\frac{(${p(g)}+${F})\cdot ${p(h)}-${F}\cdot ${p(k)}}{10\,000}=${t(fisso(g,h,F,k))}`];
 const guidaG='Dividi per cento la quota trasferita ai depositi. I prestiti portano interessi, il debito e i depositi li assorbono.';
 const guidaS='Considera il verso della gamba variabile e il suo indice. Sottrai i mesi già fissati dai dodici disponibili.';
 const guidaM='Somma le due variazioni con il loro segno. Converti i punti base in decimali una volta sola.';
 const guidaF='Escludi dalla raccolta variabile il debito sostituito. Poi addebita il sovrapprezzo sull’intero importo reso fisso.';
 const passi=[
  ['Perché un mutuo pesa sul margine','Banca Riva finanzia Velonda a tasso fisso. Se i depositi e il denaro preso a prestito sul mercato diventano più costosi, il contratto con Velonda continua a rendere la stessa cifra. Il margine d’interesse (net interest income, NII) M è la differenza in euro fra interessi attivi I_A e interessi passivi I_L. In questo modello gestionale aggiungiamo il saldo dello swap S, positivo se incassato. Misuriamo il reddito dei prossimi dodici mesi.',T`M=I_A-I_L+S`],
  ['Scegli una base comune','Indichiamo con h il cambiamento del tasso di mercato in punti base (basis points). Cento punti base equivalgono a un punto percentuale. Se un capitale X in milioni si adegua interamente per un anno, la variazione ΔI degli interessi si misura anch’essa in milioni. Una diminuzione del tasso ha segno negativo.',T`\Delta I=X\cdot\frac{h}{10\,000}`],
  ['I clienti cambiano il risultato','A sono i milioni di prestiti attivi che si aggiornano, B i milioni presi sul mercato a tasso variabile, D i milioni di depositi. A e B seguono per intero il movimento h. Ai depositanti la banca trasferisce solo una quota β (deposit beta), scritta in decimali. Il 40% equivale a 0,40. La concorrenza per trattenere i clienti può far salire questa quota. β descrive il tasso pagato, mentre qui i saldi restano stabili.',T`\Delta I_A=A\frac{h}{10\,000},\qquad\Delta I_L=(B+D\beta)\frac{h}{10\,000}`],
  ['Isola la sensibilità in milioni','Raccogli il movimento comune dei tassi nella differenza fra entrate e uscite. Rimane il divario sensibile G (repricing gap ponderato). Un G negativo significa che a ogni rialzo le uscite crescono più delle entrate. ΔM₀ confronta il margine dopo lo shock, senza interventi, con quello iniziale. Una diminuzione dei costi è una variazione negativa da sottrarre.',T`G=A-B-D\beta,\qquad \Delta M_0=\frac{G h}{10\,000}`],
  ['Quale gamba vuoi ricevere?','Uno swap sui tassi (interest rate swap) scambia interessi senza prestare capitale. Per proteggerti da un rialzo che comprime il margine vuoi incassare il variabile e pagare il fisso. Indica questo verso con un nozionale firmato N positivo. Nel verso opposto, che aiuta se i tassi scendono, N è negativo. Il capitale di riferimento del contratto è sempre il valore assoluto di N, in milioni.',T`|N|=\text{nozionale del contratto}`],
  ['Controlla la data del primo adeguamento','L’indice dello swap si sposta di s punti base. Anche se il mercato si muove oggi, per m mesi il tasso potrebbe essere stato già fissato. I mesi hanno uguale durata. Lo shock permane sulle nuove cedole per la frazione w dell’anno. Se tutti i dodici mesi sono già fissati, questo swap non può proteggere il reddito dell’anno da un nuovo shock.',T`w=\frac{12-m}{12},\qquad\Delta S=N\cdot\frac{12-m}{12}\cdot\frac{s}{10\,000}`],
  ['Somma quantità confrontabili','Qui un nuovo swap scambia in partenza due flussi uguali nello scenario senza shock. Il suo contributo rispetto alla base coincide quindi con ΔS. Se i due flussi previsti in partenza fossero diversi, andrebbe aggiunto anche il loro saldo iniziale. La misurazione gestionale non garantisce uno specifico trattamento contabile.',T`\Delta M_S=\Delta M_0+\Delta S=\frac{G h+N w s}{10\,000}`],
  ['Trova quanto coprire','Per conservare il margine di partenza, poni la variazione uguale a zero. Porta G per h dall’altro lato e dividi per la risposta della gamba variabile. Il risultato N* è in milioni. Se indice e bilancio si muovono insieme per l’anno intero, basta cambiare segno a G. Se w per s è zero, la divisione non è possibile. Un margine già stabile non richiede questo intervento.',T`G h+N^*w s=0,\qquad N^*=-\frac{G h}{w s}\quad(w s\ne0)`],
  ['Lo stesso importo può lasciare rischio','Due tassi possono divergere anche se si aggiornano insieme. È il rischio di base (basis risk). Se avevi scelto N uguale a meno G per l’anno intero, sostituendolo ottieni il residuo qui sotto. Basta che l’indice dello swap salga meno del costo della raccolta per lasciare una perdita quando G è negativo e h è positivo.',T`\Delta M_S=\frac{G(h-s)}{10\,000}\quad (N=-G,\ w=1)`],
  ['Quale ipotesi sui clienti regge?','A swap già firmato, poni di nuovo la variazione a zero ma isola β. Dividi prima per h, poi per i depositi D. Trovi la trasmissione di pareggio β*. Con un rialzo, una quota superiore comprime il margine. Con un ribasso il verso si inverte. Se β* cade fuori dall’intervallo ipotizzato, non è un’ipotesi realistica di equilibrio. Moltiplica per cento per rispondere in percentuale.',T`100\beta^*=100\frac{A-B+N w(s/h)}{D}\quad(D>0,\ h\ne0)`],
  ['Cambia il finanziamento','In alternativa puoi sostituire F milioni del debito B con raccolta a tasso fisso (fixed-rate funding) per tutto l’anno. Il nuovo tasso supera di k punti base il vecchio tasso prima dello shock. Ora solo B meno F si aggiorna. Ricostruisci il nuovo divario e sottrai il costo aggiuntivo. Se i tassi salgono meno di k, l’alternativa può peggiorare il risultato rispetto a non intervenire.',T`\Delta M_F=\frac{[A-(B-F)-D\beta]h-F k}{10\,000}=\frac{(G+F)h-F k}{10\,000}\quad(0\le F\le B)`],
  ['Esempio con ritardo','Immagina un divario di −30 milioni, indice di mercato in rialzo di 120 punti base e indice dello swap in rialzo di 80. Per tre mesi il variabile resta sul vecchio livello. Per pareggiare una perdita di 0,36 milioni servono 60 milioni di nozionale con incasso variabile. Un nozionale uguale alla dimensione del divario coprirebbe solo metà della perdita.',T`N^*=-\frac{(-30)\cdot120}{\frac{12-3}{12}\cdot80}=60`],
  ['Una prova sulla trasmissione','Prosegui l’esempio con A pari a 90, B pari a 60 e D pari a 120 milioni. Con trasmissione del 50% il divario è proprio −30 milioni. Se l’indice dello swap sale solo di 40 punti base, la quota di pareggio scende al 37,5%. Oltre questa quota la banca perde margine.',T`100\beta^*=100\frac{90-60+60\cdot\frac{12-3}{12}\cdot\frac{40}{120}}{120}=37{,}5\%`],
  ['Un credito è diverso da cassa disponibile','Se lo swap vale a tuo favore, il rischio di controparte (counterparty credit risk) comprende la perdita che potresti subire se l’altra parte non adempisse e dovessi sostituire il contratto. Controlla affidabilità, accordi di compensazione e garanzie disponibili. Anche con garanzie può rimanere esposizione tra due aggiornamenti. Il nozionale da solo non misura quella perdita.',''],
  ['La scadenza che conta','Per il rischio di liquidità (liquidity risk), confronta la cassa effettivamente disponibile R con il versamento di garanzia richiesto C alla stessa data, entrambi in milioni. Lo scoperto L è zero se la riserva basta. Una garanzia restituibile assorbe cassa oggi. Non sottrarla come costo dal margine annuo. In questo modello ignoriamo gli interessi sulla garanzia e il costo del suo finanziamento.',T`L=\max(0,C-R)`],
  ['Scegli con un mandato esplicito','Un comitato può voler massimizzare il peggiore risultato (maximin). Escludi prima le strategie che violano i vincoli. Per ciascuna alternativa ammessa, prendi la variazione di margine più bassa tra le ipotesi a e b. Una perdita di 0,1 milioni è preferibile a una perdita di 0,3. Questa regola non richiede probabilità. Comunica i casi esclusi e gli eventuali incentivi personali.',T`W_j=\min(\Delta M_{j,a},\Delta M_{j,b}),\qquad j\in\{S,F\}`]
 ];

 const simula=({N,b,s})=>{
  const g=gap(100,100,200,b),m=sw(g,100,N,s),f=fisso(g,100,80,20),dif=m-f,neutro=100*N*s/20000;
  const lectura=Math.abs(dif)<1e-8?'Per il margine i due piani si equivalgono. Confronta liquidità e rischio di controparte.':(dif>0?'Nello scenario il piano con lo swap':'Nello scenario la raccolta fissa')+' lascia '+e(Math.abs(dif))+' in più.';
  return {
   dati:[...base(100,100,200,b,100),...(N===0?[['Contratto','Nessuno swap']]:derivato(N,s)),alternativa(80,20)],
   indicatori:[['Senza intervento · variazione',d0(g,100),M],['Piano swap · variazione',m,M],['Raccolta fissa · variazione',f,M]],
   lettura:lectura+' '+(N===0||s===0?'Controlla che il piano swap dia lo stesso risultato del bilancio scoperto.':(neutro<10||neutro>90?'La trasmissione di pareggio esce dall’intervallo del simulatore.':'Per controllare il calcolo, porta la trasmissione il più vicino possibile al '+n(neutro)+'%. In quel punto il saldo dello swap compensa lo shock.'))+' '+(Math.abs(m)<1e-8?'Il margine con lo swap torna al livello iniziale.':m>0?'Il margine con lo swap è sopra il livello iniziale.':'Il margine con lo swap è sotto il livello iniziale.'),
   passaggi:[
    ['Dove nasce il rischio','I prestiti e il debito di mercato si bilanciano. Rimane il costo aggiuntivo dei depositi. Il divario è di '+e(g)+'.',tg(100,100,200,b)],prima(g,100),ricevi(N,s),dopo(g,100,N,s),rinnovo(g,100,80,20),
    ['Controllo sul comportamento','Il pareggio richiederebbe una trasmissione del '+n(neutro)+'%. '+(neutro<0||neutro>100?'È fuori dall’intervallo da zero a cento per cento qui considerato plausibile.':'Verifica quale quota hai usato per il preventivo.'),T`100\beta^*=100\frac{100-100+${p(N)}\cdot\frac{12-0}{12}\cdot\frac{${t(s)}}{100}}{200}=${t(neutro)}\%`]
   ]
  };
 };
 const diretto=(A,B,D,b,h,N,s)=>{
  const g=gap(A,B,D,b),a=h>0;
  return {tipo:'calcolo',livello:1,titolo:a?'La filiale del porto':'I mutui del distretto',
   caso:'Banca Riva vuole verificare il saldo di uno swap che si adegua immediatamente. '+anno+' '+ipotesi,
   dati:[...base(A,B,D,b,h),...derivato(N,s)],
   domanda:'Quanto varia il margine prima e dopo lo swap? Isola anche il solo contributo del contratto. Mantieni i segni.',
   indizio:'Confronta il movimento dell’indice ricevuto o pagato con quello del bilancio. Possono essere diversi.',
   numeri:[['Variazione senza swap',d0(g,h),M,guidaG],['Contributo dello swap',ds(N,s,0),M,guidaS],['Variazione con swap',sw(g,h,N,s),M,guidaM]],
   opzioni:[],soluzione:[['Divario sensibile','La trasmissione sui depositi pesa per '+e(D*b/100)+'. Il divario è di '+e(g)+'.',tg(A,B,D,b)],prima(g,h),ricevi(N,s),dopo(g,h,N,s)],
   difesa:'Perché la coincidenza tra nozionale e dimensione del divario non assicura il pareggio?',
   modello:a?'L’indice ricevuto sale meno di quello che fa aumentare i costi della banca. Se salisse anch’esso di 150 punti base la perdita sarebbe compensata esattamente.':'Sul variabile pagato risparmio più di quanto perdo sui prestiti al netto della raccolta. Se i due tassi calassero entrambi di 120 punti base non resterebbe alcun vantaggio.'};
 };
 const scelta=credito=>({
   tipo:'scelta',livello:1,titolo:credito?'Il rapporto prima della firma':'La cassa delle nove',
   caso:credito?'Banca Riva attende un incasso su uno swap di valore positivo. La controparte ha subito un declassamento e non ha ancora costituito tutte le garanzie pattuite. Una presentazione annuncia che il margine stimato è invariato.':'Banca Riva prevede di compensare la perdita annua sugli impieghi con uno swap. In uno scenario di stress deve però versare una garanzia prima che arrivino i rimborsi dei prestiti. Il direttore vuole dichiarare coperta ogni esigenza.',
   dati:credito?[['Orizzonte','Stima annua con incasso integrale'],['Contratto','Bilaterale. Nessuna garanzia di terzi.']]:[['Pagamento','Garanzia da consegnare alle nove'],['Disponibilità','Rimborsi alle quindici. Nessuna linea già impegnata.']],
   domanda:'Prima di approvare il messaggio, quale controllo chiedi?',
   indizio:credito?'Che cosa accade se il credito verso l’altra parte resta insoluto?':'Ricostruisci l’ordine dei pagamenti prima di sommare le cifre.',
   numeri:[],
   opzioni:credito?[
    ['Stimare il costo di sostituzione al netto delle garanzie utilizzabili.','Con un saldo a favore, il mancato incasso può imporre di sostituire lo swap a condizioni peggiori. Contano le garanzie davvero disponibili e gli accordi opponibili.'],
    ['Usare l’intero nozionale come perdita immediata da recuperare.','Il nozionale misura la base degli interessi. Per questo scambio in una sola valuta non viene consegnato alla controparte.'],
    ['Ripetere la stima con tassi invariati e controparte solvente.','Mantenere invariata proprio l’ipotesi di adempimento lascia scoperto il dubbio sul credito.']
   ]:[
    ['Verificare le risorse consegnabili prima della chiamata mattutina.','Il pagamento ha una scadenza vincolante. Il margine annuo non permette di pagare una garanzia nelle prime ore della giornata.'],
    ['Confrontare gli incassi e le uscite totali a chiusura del giorno.','Alle quindici il saldo potrebbe essere positivo dopo che il termine per versare è già passato.'],
    ['Inserire tutta la garanzia tra gli interessi passivi dell’anno.','Un deposito restituibile assorbe liquidità. Gli interessi per finanziarlo sarebbero un’altra voce.']
   ],
   soluzione:credito?[['Da chi dipende il risultato?','L’incasso è una promessa. Verifica esposizione corrente, accordi di compensazione e garanzie, poi simula nuovi spostamenti di mercato tra i regolamenti.','']]:[['Quali fondi arrivano prima?','Segna l’ora della chiamata e considera solo risorse mobilizzabili entro quel termine. Poi misura il fabbisogno residuo e prepara una fonte alternativa.','']],
   difesa:'Come riscriveresti il messaggio senza nascondere la dipendenza critica?',
   modello:credito?'Il margine previsto regge se la controparte paga. Un deposito aggiuntivo già ricevuto e utilizzabile ridurrebbe il costo di sostituzione scoperto. Non estenderei il giudizio al rischio futuro.':'La copertura protegge il margine nello scenario. Il versamento del mattino richiede una riserva o una linea utilizzabile prima delle nove. Solo dopo tale verifica confermerei la disponibilità di cassa.'
 });
 const errore=(g,h,N,s,m)=>{
  const scende=h<0,vecchio=sw(g,h,N,s);
  return {tipo:'errore',livello:2,titolo:scende?'La nota del lunedì':'Il verbale di chiusura',
   caso:'Il tesoriere ha incluso lo swap per l’intero anno. Il contratto usa cedole trimestrali. Il primo tasso è già fissato, le tre cedole successive seguono il nuovo indice. '+anno+' '+ipotesi,
   dati:[['Divario G prima dello swap',e(g)],['Shock del bilancio',bp(h)],...derivato(N,s,m),['Variazione con swap dichiarata',e(vecchio)]],
   domanda:'Ricalcola il contributo dello swap e il cambiamento del margine complessivo. Quale correzione difendi?',
   indizio:'La prima cedola cambia se il suo indice è stato osservato ieri?',
   numeri:[['Contributo effettivo',ds(N,s,m),M,guidaS],['Variazione effettiva del margine',sw(g,h,N,s,m),M,guidaM]],
   opzioni:[
    [scende?'Resta un miglioramento più piccolo.':'La perdita è maggiore di quella dichiarata.','La porzione del beneficio inclusa sui primi tre mesi è fittizia. La correzione sottrae esattamente un quarto del beneficio annuo stimato.'],
    ['Il margine dell’anno resta quello indicato.','Il contratto dura dodici mesi ma la prima cedola non può cambiare. Applicare lo shock a tutte le cedole sovrastima la protezione.'],
    ['Va eliminato ogni beneficio del contratto.','Le cedole che si fissano dopo lo shock reagiscono. Ignorarle sottostima l’effetto per nove mesi.']
   ],
   soluzione:[prima(g,h),ricevi(N,s,m),dopo(g,h,N,s,m),['Controlla lo scarto','La bozza conta in più '+e(ds(N,s,0)-ds(N,s,m))+'. Il bilancio di partenza è lo stesso nelle due stime.',T`\Delta M_{bozza}-\Delta M_S=${p(N)}\cdot\frac{${m}}{12}\cdot\frac{${p(s)}}{10\,000}=${t(vecchio-sw(g,h,N,s,m))}`]],
   difesa:'Quale osservazione del calendario renderebbe corretta la stima originaria?',
   modello:'Chiederei la data di rilevazione del tasso, distinta dalla data in cui gli interessi vengono versati. Se tutte le cedole si fissassero dopo lo shock, l’intero beneficio annuo della bozza sarebbe plausibile.'};
 };
 const inverso=(A,B,D,b,h,s,m,s2)=>{
  const g=gap(A,B,D,b),N=-g*h*12/((12-m)*s),neutro=100*(A-B+N*((12-m)/12)*(s2/h))/D;
  return {tipo:'inverso',livello:2,titolo:h>0?'La gara tra sportelli':'Il rinnovo del contratto',
   caso:'Scegli una copertura che annulli il cambiamento di margine nello scenario di progetto. Poi tieni fermo lo swap e metti in dubbio la trasmissione ai depositi. '+anno+' '+ipotesi,
   dati:[...base(A,B,D,b,h),['Indice swap nel progetto',bp(s)],['Primi mesi già fissati',n(m)],['Nuova ipotesi','Solo l’indice swap si muove di '+bp(s2)+' anziché '+bp(s)+'. Lo shock del bilancio resta '+bp(h)+'. Lascia libera la quota trasmessa ai depositanti.']],
   domanda:'Indica il nozionale firmato iniziale, positivo se incassi il variabile, negativo se lo paghi. Con questo contratto, quale trasmissione in percentuale darebbe pareggio nella nuova ipotesi?',
   indizio:'Prima risolvi per N. Nel secondo passaggio conserva quel segno e risolvi per la quota di trasmissione.',
   numeri:[['Nozionale firmato',N,M,'Cambia il segno del prodotto tra divario e shock del bilancio, poi dividi per il movimento effettivo dell’indice ponderato per il tempo.'],['Trasmissione di pareggio',neutro,P,'Mantieni lo stesso nozionale. Usa il nuovo movimento dello swap, calcola la quota in decimali e infine moltiplica per cento.']],
   opzioni:[],soluzione:[
    ['Esposizione di progetto','Prima del contratto il divario è di '+e(g)+'.',tg(A,B,D,b)],
    ['Risolvi per il nozionale','Su '+e(Math.abs(N))+' la banca '+verso(N)+'. Il segno indica il verso dei pagamenti.',T`N^*=-\frac{${p(g)}\cdot ${p(h)}}{\frac{12-${m}}{12}\cdot ${p(s)}}=${t(N)}`],
    dopo(g,h,N,s,m),
    ['Risolvi per la quota','Con il nuovo movimento dell’indice la soglia è il '+n(neutro)+'% dei punti base trasmessi ai depositanti. Il nuovo divario sarebbe di '+e(gap(A,B,D,neutro))+'.',T`100\beta^*=100\frac{${A}-${B}+${p(N)}\cdot\frac{12-${m}}{12}\cdot\frac{${p(s2)}}{${p(h)}}}{${D}}=${t(neutro)}\%`],
    dopo(gap(A,B,D,neutro),h,N,s2,m)
   ],
   difesa:'Se la quota effettiva superasse la seconda soglia, in quale direzione si muoverebbe il margine?',
   modello:h>0?'Oltre il 52% la raccolta costa più di quanto assorbano gli incassi previsti. Un aumento maggiore dell’indice ricevuto sullo swap potrebbe rialzare la soglia.':'Oltre il 60% risparmierei di più sui depositi e il margine crescerebbe. Un minimo contrattuale sul tasso pagato potrebbe impedire quel risparmio.'};
 };

 const confronto=(A,B,D,b,h,N,s,k)=>{
  const g=gap(A,B,D,b),a=sw(g,h,N,s),f=fisso(g,h,N,k),vince=a>f;
  return {tipo:'confronto',livello:3,titolo:vince?'Il rinnovo della provvista':'Un anno per la rete commerciale',
   caso:'Banca Riva può sottoscrivere lo swap oppure sostituire parte del debito. Entrambi i piani sono autorizzati e finanziabili. L’obiettivo è ottenere il margine più alto nello scenario assegnato. Il responsabile della sala riceve un premio legato al volume degli swap. '+anno+' '+ipotesi,
   dati:[...base(A,B,D,b,h),...derivato(N,s),alternativa(N,k),['Prestiti fissi già erogati a Velonda',e(vince?50:75)+' a tasso invariato']],
   domanda:'Calcola la variazione annua del margine per ciascun piano e scegli quello da proporre. I due piani sono alternativi.',
   indizio:'Confronta il beneficio sull’indice dello swap con il rincaro evitato sul debito, al netto del sovrapprezzo.',
   numeri:[['Piano swap',a,M,guidaM],['Piano raccolta fissa',f,M,guidaF]],
   opzioni:[
    [vince?'Propongo lo swap dopo un confronto indipendente.':'Preferisco la raccolta fissa e documento il confronto.','A parità di importo confronta i '+bp(s)+' dello swap con i '+bp(h-k)+' risparmiati sul debito sostituito. Il beneficio maggiore lascia più margine.'],
    [vince?'Propongo la raccolta perché congela tutto il tasso.':'Preferisco lo swap perché il nozionale copre il divario.',vince?'Il tasso è certo sulla quota sostituita, ma il sovrapprezzo assorbe parte del risparmio. La certezza non è la metrica indicata.':'Il nozionale è uguale al valore assoluto del divario. I diversi indici lasciano comunque una perdita.'],
    ['Giudico i due piani equivalenti a parità di capitale.','L’uguaglianza degli importi non determina i pagamenti. Il differenziale tra gli indici e il sovrapprezzo del fisso possono cambiare la graduatoria.']
   ],
   soluzione:[
    ['Scarta ciò che non cambia','I finanziamenti fissi a Velonda danno lo stesso interesse nei due scenari. Rimane un divario di '+e(g)+'.',tg(A,B,D,b)],dopo(g,h,N,s),rinnovo(g,h,N,k),
    ['Controllo per differenza','Quando F e N coincidono e non esiste ritardo, sottraendo i risultati si cancella il divario iniziale. Il piano swap lascia '+e(a-f)+' rispetto alla raccolta fissa. Il pareggio richiederebbe un movimento dell’indice swap di '+bp(h-k)+'.',T`\Delta M_S-\Delta M_F=\frac{N[s-(h-k)]}{10\,000}=\frac{${N}\cdot[${s}-(${h}-${k})]}{10\,000}=${t(a-f)}`]
   ],
   difesa:'Come gestisci l’incentivo del responsabile? Quale diverso movimento dell’indice dello swap ribalterebbe il giudizio?',
   modello:'Chiederei una verifica indipendente dei due preventivi e dichiarerei il premio sui volumi prima del voto. '+(vince?'Il vantaggio dello swap scomparirebbe sotto 90 punti base di rialzo del suo indice.':'Lo swap diventerebbe preferibile sopra 125 punti base di rialzo del suo indice.')};
 };
 const decisione=(A,B,N,s,k,C,R)=>{
  const D=100,h=100,x=gap(A,B,D,40),y=gap(A,B,D,60),l=Math.max(0,C-R),s1=sw(x,h,N,s),s2=sw(y,h,N,s),f1=fisso(x,h,N,k),f2=fisso(y,h,N,k),ammesso=l===0;
  return {tipo:'decisione',livello:3,titolo:ammesso?'La riunione del venerdì':'La firma prima delle ferie',
   caso:'Il comitato deve scegliere tra swap e raccolta fissa. Escludi qualsiasi piano che lasci un fabbisogno di cassa scoperto durante la prova di liquidità. Fra quelli ammessi massimizza il peggiore cambiamento del margine tra le due ipotesi sui depositi. Il venditore dello swap, pagato a commissione, propone di mostrare solo l’ipotesi favorevole. '+anno+' '+ipotesi,
   dati:[...base(A,B,D,40,h),['Seconda ipotesi','Trasmissione al 60% sullo stesso volume di depositi. Tutto il resto è invariato.'],...derivato(N,s),alternativa(N,k),
    ['Prova separata di liquidità','Solo per il piano swap, in un altro scenario serve una garanzia restituibile di '+e(C)+' entro le ore 10. Cassa disponibile entro le 10 pari a '+e(R)+'. Nessun finanziamento ponte.'],
    ['Incasso alle 12',e(.65)],['Raccolta fissa','Nessun versamento di garanzia. Debito sostituito integralmente per la quota F. Entrambi i piani rispettano i limiti di controparte.']],
   domanda:'Trova la peggiore variazione annua del margine per ciascun piano e lo scoperto di cassa dello swap alle 10. Approva una proposta rispettando l’ordine dei vincoli.',
   indizio:'Tieni distinti il conto del margine annuo e la verifica di cassa in un diverso scenario. Una cifra negativa più lontana da zero è peggiore.',
   numeri:[['Peggiore variazione con swap',Math.min(s1,s2),M,'Applica il movimento ai due livelli di trasmissione. Scegli il saldo inferiore e non sottrarre la garanzia.'],['Peggiore variazione con raccolta fissa',Math.min(f1,f2),M,guidaF],['Scoperto alle 10',l,M,'Confronta la richiesta con la cassa già disponibile. Il fabbisogno non può essere negativo.']],
   opzioni:[
    [ammesso?'Ammetto lo swap e lo scelgo per il risultato peggiore più alto.':'Escludo lo swap e rinnovo la raccolta a tasso fisso.',ammesso?'La copertura della garanzia è esatta. La regola non chiede un cuscinetto ulteriore e lo swap ha la perdita massima inferiore.':'L’indice dello swap offre un buon risultato, ma la scadenza della garanzia precede il nuovo incasso. Manca una fonte già disponibile per la differenza.'],
    [ammesso?'Escludo lo swap perché dopo la garanzia la cassa sarebbe nulla.':'Ammetto lo swap grazie all’incasso di mezzogiorno.',ammesso?'La cassa si esaurirebbe solo nell’ipotesi di stress, senza lasciare scoperti. Richiedere una riserva aggiuntiva cambierebbe la regola di ammissione.':'La cassa in arrivo dopo la scadenza non può coprire un pagamento richiesto entro le 10.'],
    ['Scelgo la raccolta sottraendo la garanzia dal reddito dello swap.','La garanzia è restituibile, e la prova di cassa è distinta dagli scenari di reddito. Anche una scelta finale coincidente per caso non renderebbe corretto il metodo.']
   ],
   soluzione:[
    ['Vincolo di cassa','Lo scoperto è di '+e(l)+'. L’incasso successivo non è utilizzabile in tempo.',T`L=\max(0,${t(C)}-${t(R)})=${t(l)}`],
    ['Quota del 40%','Il divario è di '+e(x)+'.',tg(A,B,D,40)],dopo(x,h,N,s),rinnovo(x,h,N,k),
    ['Quota del 60%','Pagare ai depositanti una quota maggiore del rialzo peggiora entrambi i piani. Il divario passa a '+e(y)+'.',tg(A,B,D,60)],dopo(y,h,N,s),rinnovo(y,h,N,k),
    ['Il voto','La perdita massima con lo swap è minore. '+(ammesso?'La cassa basta esattamente, quindi il piano è ammissibile.':'Il fabbisogno residuo impone di scegliere la raccolta fissa.'),T`W_S=\min(${t(s1)},${t(s2)})=${t(s2)},\qquad W_F=\min(${t(f1)},${t(f2)})=${t(f2)}`]
   ],
   difesa:'Difendi la raccomandazione, tratta l’incentivo del venditore e indica una variazione della cassa che cambierebbe la scelta.',
   modello:'Segnalerei la commissione e mostrerei entrambe le ipotesi, insieme alla prova di liquidità e al rischio di inadempimento. '+(ammesso?'Sceglierei lo swap, ma senza riserva residua. Una richiesta superiore anche di un solo euro alla cassa disponibile lo escluderebbe.':'Sceglierei la raccolta fissa. Con altri '+e(l)+' già disponibili entro le 10, lo swap tornerebbe ammissibile e diventerebbe preferibile secondo il criterio assegnato.')};
 };
 return {
  id:'copertura',code:'De3',titolo:'Uno swap o nuova raccolta?',tema:'Copertura del margine',
  chiavi:['studio-De1-4','mercati-De1-4','mercati-De3-3','studio-De3-3','studio27-II-013.5'],
  obiettivo:'Dimensionare uno swap per il margine di dodici mesi, misurare il rischio di base e confrontare il contratto con un finanziamento fisso sotto un vincolo di cassa.',
  pre:'La banca presta denaro e incassa interessi. Per procurarsi le risorse paga interessi sui depositi e sui prestiti ricevuti. A tasso fisso il contratto conserva il tasso concordato. A tasso variabile si aggiorna alle date previste. Confronta gli interessi su uno stesso periodo, usando il segno positivo per le entrate della banca.',
  previsione:'Il costo del denaro aumenta. Banca Riva copre tutto il divario di 80 milioni con uno swap che paga fisso. Il tasso sul debito sale di un punto percentuale e quello incassato sullo swap di soli 60 punti base. Il margine è salvo? Che cosa cambierebbe bloccando invece il costo di 80 milioni di debito?',
  intuizione:'Su ogni milione esposto la banca perde diecimila euro e ne recupera seimila con il contratto. Resta una perdita anche se gli importi coincidono. Sostituire debito variabile con debito fisso può aiutare, ma occorre conoscere il prezzo offerto per bloccare il tasso.',
  passi,schede:{calcolo:[3,5,6],errore:[3,5,6],inverso:[3,5,7,9],confronto:[3,5,6,10],decisione:[3,5,6,10,14,15]},
  limite:'Azzera il movimento dell’indice dello swap. Aumentare il nozionale non produce interessi aggiuntivi nello scenario, mentre il rischio sul debito resta. Se i clienti spostano i depositi o i prestiti vengono rimborsati in anticipo, occorre rifare i conti sulle nuove quantità e date. Stabilizzare il reddito annuo può ancora lasciare una perdita sul valore attuale dei flussi futuri.',
  esempio:{N:80,b:40,s:60},
  leve:[['N','Nozionale firmato',-50,150,10,M],['b','Trasmissione ai depositi',10,90,10,P],['s','Movimento dell’indice swap',0,150,10,'punti base']],
  esperimento:'Il tasso di mercato sale subito di 100 punti base per un anno. '+anno+' '+ipotesi+' Porta il rialzo dell’indice dello swap da 60 a 100 punti base. Quale piano lascia più margine? Aumenta la trasmissione dal 40 al 60% e cerca il nuovo nozionale di pareggio. Un valore negativo del cursore significa che paghi il variabile.',
  simula,
  prove:[diretto(100,80,120,50,150,40,130),diretto(180,90,100,40,-120,-50,-136),scelta(true),scelta(false),errore(-90,100,90,80,3),errore(50,-100,-50,-160,3),inverso(140,100,200,60,120,100,0,80),inverso(250,100,200,50,-90,-100,3,-60),confronto(80,100,100,60,150,80,100,25),confronto(150,150,100,60,120,60,110,30),decisione(60,120,100,100,20,.55,.55),decisione(100,140,80,90,25,.64,.45)],
  ponte:'Ora porta al comitato attivo-passivo una decisione che concili margine di un anno, valore economico e liquidità.'
 };
})());
