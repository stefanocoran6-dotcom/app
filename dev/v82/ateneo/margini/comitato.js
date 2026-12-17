// I portafogli sono sottoinsiemi didattici. Le soglie sono interne allo scenario.
const consiglio87=(()=>{
 const T=tex84,n=n84,t=t84,p=par84;
 const unita='mln €',mon=x=>n(x,3)+' mln €',pb=x=>(x>0?'+':'')+n(x)+' pb';
 const esempio={F:100,A:80,L:150,R:40,S:70,x:-100,y:100};
 const piani=['Mantieni la struttura','Passa a raccolta fissa','Paga fisso nello swap'];
 const prezzo=T`\frac{c}{1+z_1}+\frac{1+c}{(1+z_2)^2}`;
 const teoria=[
  ['Come legge i conti il comitato','Il comitato attivo e passivo (asset and liability committee, ALCO) sceglie quali rischi assumere. Un prestito erogato vale per la banca i pagamenti che incasserà. La raccolta è il denaro che dovrà restituire. I tassi cambiano sia quanto incasserà o pagherà sia il valore odierno di quei flussi. Sono due domande diverse.',''],
  ['Una fotografia iniziale','Tutti gli importi sono in milioni di euro. F sono i prestiti a tasso fisso per due anni, rimborsati in blocco a fine anno due. A sono i prestiti a tasso variabile, L le passività variabili. Queste due ultime voci scadono tra un anno e fissano oggi il tasso. Quanto resta ai soci a valori economici iniziali è la differenza tra attività e debiti. Ogni strumento vale il nominale prima dello shock.',T`EVE_0=F+A-L`],
  ['Ferma il tempo prima della revisione','Il tasso iniziale c è il 3% annuo per tutte le scadenze. Immagina di scegliere un piano a questi prezzi e di sottoporlo subito a uno shock, appena prima di fissare la cedola variabile (reset). Lo shock sposta di x punti base il tasso spot a un anno e di y quello a due anni. Un punto base è un centesimo di punto percentuale. I nuovi tassi annui effettivi z₁ e z₂ vanno inseriti in forma decimale.',T`z_1=c+\frac{x}{10\,000},\qquad z_2=c+\frac{y}{10\,000}`],
  ['Quanto rende il primo anno','Il margine di interesse (net interest income, NII) del portafoglio iniziale è dato dagli interessi attivi meno quelli passivi. Alla revisione, gli incassi di A cambiano di A volte il movimento del tasso a un anno. I costi di L cambiano di L volte lo stesso movimento. Le cedole già fisse di F restano uguali. Qui consideriamo anche il regolamento periodico della copertura nella misura gestionale.',T`NII_0=(F+A-L)c,\qquad \Delta NII_0^{senza}=(A-L)\frac{x}{10\,000}`],
  ['Come cambiare la raccolta','Puoi sostituire R di debiti variabili con un debito fisso biennale alla pari al 3%. Il capitale complessivo dovuto resta identico, cambia la scadenza. La parte sensibile sul lato dei costi passa da L a L meno R. Se il tasso a un anno scende, rinunci al risparmio su R.',T`\Delta NII_R=[A-(L-R)]\frac{x}{10\,000}`],
  ['Come usare lo swap','In alternativa il debito resta tutto variabile. S è il nozionale di uno swap biennale con scambi annuali, senza trasferire il capitale. Paghi c fisso e ricevi il tasso variabile a un anno per il primo periodo, che coincide con la durata del debito. Lo swap prosegue per un secondo anno anche se il debito non viene rinnovato. Il primo saldo dopo lo shock è S volte la differenza tra i due tassi. Si somma al margine senza intervento.',T`\Delta NII_S=(A-L)\frac{x}{10\,000}+S(z_1-c)`],
  ['Una sola notazione per i tre piani','Indica con H l’importo reso fisso in termini economici. Usa zero senza intervento, R per la raccolta o S per lo swap. Lo shock sul margine dipende dal divario residuo. Se H è pari a L meno A lo neutralizzi nel primo anno, a condizione che i tassi si adeguino insieme.',T`\Delta NII_H=(A-L+H)\frac{x}{10\,000}`],
  ['Dove va il capitale alla scadenza','Per 1 € di credito fisso ricevi c alla fine dell’anno uno. Alla fine del secondo anno ricevi 1 più c, capitale e cedola. Il prezzo P è la somma dei due valori attuali. Ogni flusso ha il suo tasso spot per tutta la durata. Il secondo esponente è due perché quel tasso è annualizzato. Prima dello shock P vale 1.',T`P=${prezzo}`],
  ['Perché il variabile vale uno','Alla revisione un euro a un anno promette capitale più interesse al nuovo tasso. Lo stesso tasso serve a scontarlo, quindi il valore rimane un euro. Per lo swap si possono aggiungere alle due gambe rimborsi finali uguali che si annullano. Il lato variabile biennale alla revisione vale la pari, perché al prossimo reset varrà ancora la pari oltre alla cedola maturata. Usando una sola curva il valore del pagatore fisso diventa S volte uno meno P.',T`\frac{1+z_1}{1+z_1}=1,\qquad V_{swap}=S(1-P)`],
  ['Somma le posizioni con il loro segno','Il valore economico del patrimonio (economic value of equity, EVE) a bilancio invariato dopo lo shock è F per P più A meno L. Sostituendo R di debito si sottrae R per P al posto di R. Con lo swap si aggiunge il suo valore. Entrambi aggiungono H volte uno meno P. Un debito più economico da riacquistare migliora il saldo per i soci.',T`EVE_H=FP+A-L+H(1-P)`],
  ['Un controllo che rivela il rischio residuo','Sottrai il valore iniziale e raccogli il fattore P meno uno. Se H copre tutto il divario di revisione, ma è inferiore a F, il rischio economico resta. Quando la curva torna al 3% su entrambi i punti, P torna a uno e ogni variazione si annulla. La variazione di EVE è una misura di valore oggi. Sommarle il margine del primo anno conterebbe due volte parte dei flussi.',T`\Delta EVE_H=EVE_H-EVE_0=(F-H)\left(${prezzo}-1\right)`],
  ['Che cosa riferire al consiglio','Disponi i tre piani in ordine di importo H. Controlla prima il requisito sul margine, poi quello sul valore economico. Entrambi devono essere rispettati prima di valutare il piano. I limiti dei dossier sono ipotesi interne. Un premio legato al margine può spingere a omettere il rischio economico. Dichiara il conflitto e fai replicare le stime a chi non riceve quel premio.','']
 ];
 function stima(d){
  const {F,A,L,x,y,R,S}=d,z=0.03+x/10000,w=0.03+y/10000,u=0.03/(1+z),v=1.03/(1+w)**2,P=u+v;
  const righe=[0,R,S].map((H,i)=>({i,H,delta:(A-L+H)*x/10000,eve:(F-H)*(P-1)}));
  return {z,w,u,v,P,righe};
 }
 function quadro(d){
  const {F,A,L,x,y,R,S}=d;
  return [['Crediti fissi F',mon(F)+' · 2 anni'],['Crediti variabili A',mon(A)+' · 1 anno'],['Debiti variabili L',mon(L)+' · 1 anno'],['Raccolta fissa alternativa R',mon(R)+' · 2 anni'],['Swap alternativo S',mon(S)+' · 2 anni'],['Tassi iniziali, cedola fissa e tasso swap','3% annuo'],['Shock a un anno x',pb(x)],['Shock a due anni y',pb(y)]];
 }
 function calcoli(d){
  const {F,A,L,x,y}=d,{z,w,P,righe}=stima(d);
  return [
   ['Da punti base a tassi annui','I due movimenti si applicano allo stesso livello iniziale. Il segno indica se il tasso sale o scende.',T`z_1=0{,}03+\frac{${p(x)}}{10\,000}=${t(z)},\qquad z_2=0{,}03+\frac{${p(y)}}{10\,000}=${t(w)}`],
   ['Prezzo unitario','Il risultato è in euro per euro nominale. Nei passaggi successivi usiamo il prezzo non arrotondato.',T`P=\frac{0{,}03}{1+${t(z)}}+\frac{1{,}03}{(1+${t(w)})^2}\approx ${t(P,7)}`],
   ...righe.flatMap(({H,i,delta,eve})=>[
    [piani[i]+' · margine','La variazione del primo anno è di '+mon(delta)+'. '+(Math.abs(A-L+H)<1e-8?'Il divario si chiude.':'Il divario residuo è '+mon(A-L+H)+'.'),T`\Delta NII_{${H}}=(${A}-${L}+${H})\frac{${p(x)}}{10\,000}=${t(delta)}`],
    [piani[i]+' · valore','Restano '+mon(F-H)+' esposti al prezzo del fisso. La variazione economica è di '+mon(eve)+'.',T`\Delta EVE_{${H}}=(${F}-${H})\left(\frac{0{,}03}{1+${t(z)}}+\frac{1{,}03}{(1+${t(w)})^2}-1\right)\approx ${t(eve,4)}`]
   ])
  ];
 }
 const assunti='Tutti gli importi sono in milioni di euro. Flussi annuali, capitale a scadenza, unica curva, nessuna insolvenza, opzione, imposta, commissione o costo di garanzia. A e L si aggiornano interamente prima del primo anno, dopo lo shock. Il finanziamento fisso sostituisce una parte di L. Lo swap paga fisso, riceve il variabile di L e si rivaluta al reset. I piani sono alternativi e stipulati alle condizioni iniziali.';
 function decisione(d){
  const {titolo,limN,limE,x}=d,{righe}=stima(d);
  const ammesse=righe.filter(r=>r.delta>=limN&&r.eve>=limE);
  if(ammesse.length!==1)throw Error('Mandato non univoco');
  const ok=ammesse[0].i;
  const giudizio=r=>{
   const causa=[r.delta<limN?'la variazione del margine è sotto '+mon(limN):'',r.eve<limE?'la variazione dell’EVE è sotto '+mon(limE):''].filter(Boolean).join(' e ');
   return 'ΔNII '+mon(r.delta)+' e ΔEVE '+mon(r.eve)+'. '+(causa?'Il piano non passa perché '+causa+'.':'Entrambe le variazioni raggiungono il minimo richiesto.');
  };
  return {livello:3,tipo:'decisione',titolo,caso:'Sei nel comitato di Banca Riva. Prima della revisione devi scegliere un solo piano per lo scenario indicato. Il direttore riceve un premio legato al margine annuo e vorrebbe riferire soltanto quel numero. '+assunti,
   dati:[...quadro(d),['Minimo ammesso per ΔNII',mon(limN)],['Minimo ammesso per ΔEVE',mon(limE)],['Budget annuo già speso per consulenze','0,12 mln €, uguale per tutti i piani']],
   domanda:'Calcola le due variazioni per ogni piano rispetto a prima dello shock. Quale rispetta entrambi i minimi, uguaglianza inclusa?',
   indizio:'Crea due colonne. Nella prima guarda quanto debito si aggiorna. Nella seconda sottrai le promesse fisse pagate da quelle incassate.',
   numeri:righe.flatMap(({delta,eve},i)=>[['ΔNII · '+piani[i],delta,unita,'Usa il tasso a un anno. Togli dal debito variabile la quota resa fissa o aggiungi il saldo netto dello swap.'],['ΔEVE · '+piani[i],eve,unita,'Usa i due tassi spot e il capitale dell’anno due. Moltiplica la variazione di prezzo per la sola esposizione fissa netta.']]),
   opzioni:[ok,...[0,1,2].filter(j=>j!==ok)].map(j=>[piani[j],giudizio(righe[j])]),
   soluzione:[...calcoli(d),['Il mandato','Le consulenze già pagate non modificano le differenze tra i tre piani. '+giudizio(ammesse[0]),'']],
   difesa:'Difendi il piano. Indica un limite del modello, un’ipotesi che cambierebbe la scelta e come gestiresti il conflitto.',
   modello:(x>0?'Scelgo lo swap. Neutralizza il divario annuo e contiene la perdita di valore, senza annullarla. Se lo shock fosse nullo, entrambi i limiti sarebbero rispettati anche senza copertura.':'Scelgo la raccolta fissa. Resta parte del vantaggio sul breve e diminuisce la perdita sul lungo. Con il solo vincolo sul margine potrei mantenere la struttura. Con il solo vincolo economico passerebbe anche lo swap.')+' Il costo delle garanzie potrebbe rendere meno conveniente il derivato. Dichiaro l’incentivo del direttore, mostro entrambe le misure e chiedo una verifica indipendente.'
  };
 }

 function integrita(interno){
  const scenario=interno?'Il direttore scrive «Il margine aumenta, quindi il rischio di tasso è sotto controllo». Il suo premio dipende dal margine. Una simulazione convalidata indica una perdita di valore economico oltre la soglia interna.':'Un consulente scrive «Lo swap rispetta il limite di valore economico, quindi va firmato». È pagato solo alla firma. Il contratto richiede garanzie giornaliere e il tesoriere non ha ancora confermato una linea disponibile.';
  const ragione=interno?'La prima affermazione sul flusso è vera. Il giudizio complessivo ignora un limite violato. Occorre riportare lo scenario, le due misure e la violazione al comitato prima del voto.':'La stima economica è valida entro le sue ipotesi. Senza fondi disponibili nel giorno della richiesta di garanzie la banca potrebbe dover chiudere la copertura proprio quando serve.';
  const scelta=interno?'Mostrare la violazione e chiedere una revisione indipendente del piano.':'Sospendere la firma e verificare provvista, scadenze e incentivi.';
  return {livello:3,tipo:'errore',titolo:interno?'La nota per il consiglio':'Un parere prima della firma',
   caso:'Sei responsabile dei controlli di Banca Riva. '+scenario,
   dati:[['Requisito interno',interno?'Ogni violazione richiede un nuovo voto del comitato.':'La tesoreria deve attestare la copertura dei pagamenti prima dell’ordine.'],['Controllo già svolto','I calcoli citati sono corretti. Il documento è ancora una bozza.']],
   domanda:'Come intervieni prima della decisione?',numeri:[],indizio:'Distingui la correttezza del dato dalla completezza del giudizio. Quale controllo può ancora cambiare l’esito?',
   opzioni:[[scelta,ragione],['Mantenere la conclusione aggiungendo una nota sul compenso.','Dichiarare l’incentivo è utile, ma non elimina il requisito interno ancora da soddisfare.'],[interno?'Sostituire il margine con il solo valore economico.':'Scartare ogni swap proposto da un consulente remunerato.','Un controllo indipendente deve considerare tutte le dimensioni pertinenti. La sostituzione di un dato o il rifiuto automatico non misura il rischio residuo.']],
   soluzione:[['Il dato e la conclusione',ragione,''],['Perché conta il compenso','Il premio può orientare quali informazioni vengono messe in evidenza. Conserva la versione iniziale, dichiara l’incentivo e documenta chi verifica le ipotesi prima di decidere. Il compenso da solo non prova una frode.','']],
   difesa:'Riscrivi la raccomandazione per il comitato in due frasi. Indica il conflitto, cosa manca e quando cambieresti parere.',
   modello:interno?'Il responsabile, premiato sul margine, segnala un miglioramento annuo ma lo scenario supera la perdita economica ammessa. Chiedo un nuovo voto dopo aver confrontato le coperture e rivaluterò il piano solo se una verifica indipendente conferma il rispetto di entrambi i limiti.':'Il proponente è remunerato alla firma e il rispetto del limite di valore non dimostra la disponibilità dei fondi. Prima di procedere chiedo un secondo parere e un calendario delle garanzie coperto da risorse effettivamente utilizzabili.'
  };
 }
 return {id:'riva',code:'Mi2',titolo:'Comitato di Banca Riva',tema:'Gestione di attività e passività',
  chiavi:['studio27-II-013.3','studio-Ob2-5','studio-De2-7','aula-Mi2-6'],
  previsione:'I tassi a un anno scendono e quelli a due salgono. Il direttore prevede più margine. Significa che la banca vale di più?',
  pre:'Un tasso spot è il tasso annuo di oggi per un pagamento a una data precisa. Uno swap scambia interessi senza prestare il capitale. Se hai appena iniziato, studia prima i cinque temi del rischio di tasso.',
  obiettivo:'Scegli un piano che rispetti sia il margine di interesse nei prossimi dodici mesi sia il valore economico del patrimonio oggi. Difendi la scelta anche quando il premio del responsabile suggerisce un racconto diverso.',
  intuizione:'Quando la raccolta variabile supera gli impieghi variabili, il taglio dei tassi brevi riduce più costi che ricavi. Intanto un rialzo a due anni può ridurre molto il valore del capitale che la banca riceverà solo alla fine. Conta il calendario dei flussi.',
  passi:teoria,esempio,assunti,calcoli,quadro,stima,piani,
  limite:'A parità di H le due coperture producono lo stesso effetto nel modello. Nella realtà una provvista biennale modifica il rischio di rinnovo. Lo swap lascia il debito da rinnovare e può richiedere garanzie. Con costi di raccolta, curve o date di revisione diversi va rifatto il confronto. L’EVE qui è la stima di un portafoglio isolato, distinta dal patrimonio contabile e dalla capitalizzazione di borsa.',
  schede:{decisione:[2,6,7,10]},
  prove:[
   decisione({F:120,A:60,L:140,R:35,S:80,x:125,y:150,limN:-0.2,limE:-1.5,titolo:'Il rinnovo del credito alle officine'}),
   decisione({F:90,A:55,L:115,R:30,S:60,x:-80,y:125,limN:0.15,limE:-1.6,titolo:'Un mandato per i cantieri'}),
   integrita(true),integrita(false)
  ]
 };
})();
