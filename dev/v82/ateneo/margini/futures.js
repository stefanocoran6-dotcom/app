// I prezzi, le dimensioni dei contratti e le regole del conto sono ipotesi didattiche.
moduli86.push((()=>{
 const euro=x=>n84(x)+' €',prezzi=p=>p.map(x=>n84(x)).join(' → ')+' €/t';
 const lato=s=>s===1?'acquisto (long)':'vendita (short)';
 const regola='Controllo alla fine di ogni giornata finché la posizione rimane aperta. Solo sotto la soglia si torna subito al margine iniziale. Nessun prelievo, interesse o costo.';
 const scheda=(s,n,q,i,h)=>[
  ['Posizione',n+' contratti in '+lato(s)+' da '+q+' t ciascuno'],
  ['Garanzie per contratto',euro(i)+' iniziali, '+euro(h)+' di mantenimento']];
 function conto(s,n,q,i,h,p){
  const Q=n*q,I=n*i,H=n*h;
  let B=I,C=0;
  const righe=p.slice(1).map((f,j)=>{
   const F=p[j],v=s*Q*(f-F),b=B+v,c=b<H?I-b:0,a=b+c;
   const r={F,f,B,v,b,c,a,j:j+1};B=a;C+=c;return r;
  });
  return {s,n,q,i,h,p,Q,I,H,B,C,righe};
 }
 const garanzie=({Q,I,H,n,q,i,h})=>['Il conto all’apertura','I contratti si sommano. La posizione copre '+Q+' t. Depositi '+euro(I)+' e controlli il saldo complessivo rispetto a '+euro(H)+'.',tex84`Q=${n}\cdot ${q}=${Q},\quad I=${n}\cdot ${i}=${I},\quad H=${n}\cdot ${h}=${H}`];
 function diario(o,tag=''){
  return o.righe.flatMap(({F,f,B,v,b,c,a,j})=>[
   [tag+'Giorno '+j+' · Regolamento',v===0?'Il prezzo è fermo. Nessun trasferimento.':(v>0?'Accredito di ':'Addebito di ')+euro(Math.abs(v))+' sul conto. Il movimento si calcola dal prezzo precedente.',tex84`V_{${j}}=${par84(o.s)}\cdot ${o.n}\cdot ${o.q}\cdot(${f}-${F})=${v}`],
   [tag+'Giorno '+j+' · Verifica della soglia',b===o.H?'Il saldo tocca la soglia. Con la regola pattuita puoi lasciare invariata la garanzia.':c?'Scendi sotto '+euro(o.H)+'. Prima del giorno successivo devi tornare a '+euro(o.I)+'.':'Rimani sopra la soglia di '+euro(o.H)+'. Il saldo resta sul conto.',tex84`A_{${j}}=${B}+${par84(v)}=${b}${c?'<':b===o.H?'=':'>'}${o.H}`],
   [tag+'Giorno '+j+' · Versamento e saldo',c?'Il fabbisogno aumenta di '+euro(c)+'. Il versamento sposta denaro della tesoreria sul conto.':'La tesoreria non versa altro. Il conto apre domani con '+euro(a)+'.',tex84`C_{${j}}=${c?o.I+'-'+par84(b)+'=':''}${c},\quad B_{${j}}=${b}+${c}=${a}`]
  ]);
 }
 const cumulato=(o,tag='')=>[tag+'Cassa aggiuntiva','Il deposito iniziale è già finanziato. Somma tutte le integrazioni finché non puoi prelevare.',tex84`L=${o.righe.map(r=>r.c).join('+')}=${o.C}`];
 const disavanzo=(L,R)=>['Scoperto da finanziare','Il denaro utilizzabile in tempo è '+euro(R)+'. Una riserva eccedente lascia lo scoperto a zero.',tex84`D=\max(0,${L}-${R})=${Math.max(0,L-R)}`];
 const pareggio=(o,j)=> {
  const {F,B}=o.righe[j-1],v=F+(o.H-B)/(o.s*o.Q);
  return ['Prezzo di confine','Il saldo prima del possibile richiamo è esattamente pari alla soglia a '+n84(v)+' €/t. '+(o.s>0?'Sotto':'Sopra')+' questo prezzo scatta la richiesta.',tex84`F^*=${F}+\frac{${o.H}-${B}}{${par84(o.s)}\cdot ${o.n}\cdot ${o.q}}=${t84(v)}`];
 };
 function chiudi(o,z){
  const prev=o.p[o.p.length-1],v=o.s*o.Q*(z-prev),g=o.s*o.Q*(z-o.p[0]),b=o.B+v;
  return [
   ['Chiusura · Ultimo regolamento','Chiudi i contratti. In questa simulazione la posizione è ormai estinta e il saldo viene liquidato senza chiedere una nuova garanzia.',tex84`V_T=${par84(o.s)}\cdot ${o.n}\cdot ${o.q}\cdot(${z}-${prev})=${v}`],
   ['Somma liquidata','Il conto restituisce '+euro(b)+', inclusi i versamenti che ti appartengono.',tex84`B_T=${o.B}+${par84(v)}=${b}`],
   ['Controllo del risultato','Sottrai dal rimborso sia il deposito iniziale sia le integrazioni. Il risultato deve coincidere con la variazione cumulata dei contratti.',tex84`G=${b}-${o.I}-${o.C}=${par84(o.s)}\cdot ${o.Q}\cdot(${z}-${o.p[0]})=${g}`],
   ['Costo dopo la copertura','Consegna fisica acquistata separatamente al prezzo finale. Dall’importo pagato al fornitore sottrai il risultato dei futures, con il suo segno.',tex84`K=${o.Q}\cdot ${z}-${par84(g)}=${o.Q*z-g}`]
  ];
 }
 function simula({uno,due,riserva}){
  const o=conto(1,2,5,1000,700,[2300,uno,due]),z=2360,fin=o.B+o.Q*(z-due),m=Math.max(...o.righe.map(r=>r.c));
  const gap=Math.max(0,o.C-riserva);
  return {
   dati:[['Velonda','Copertura di 10 t di alluminio. Tutti gli importi sono simulati.'],...scheda(1,2,5,1000,700),['Prezzi dal giorno 0 al giorno 3',prezzi([...o.p,z])],['Regole',regola+' Il giorno 3 si chiude e il prezzo fisico coincide con quello finale del future.'],['Riserva oltre il deposito',euro(riserva)+'. Se manca denaro, per seguire tutto il percorso immaginiamo di reperirlo subito e gratuitamente.']],
   passaggi:[garanzie(o),pareggio(o,1),...diario(o),cumulato(o),['Cassa totale immobilizzata o versata','Includi il deposito iniziale una volta sola. Qui interessa tutto il denaro trasferito dalla tesoreria prima del rimborso.',tex84`I+L=${o.I}+${o.C}=${o.I+o.C}`],disavanzo(o.C,riserva),...chiudi(o,z)],
   indicatori:[['Integrazioni cumulate',o.C,'€'],['Scoperto oltre la riserva',gap,'€'],['Rimborso alla chiusura',fin,'€'],['Costo coperto',o.Q*o.p[0],'€']],
   lettura:(gap?'Senza altri '+euro(gap)+' la copertura rischia di interrompersi. ':'La riserva basta in questo percorso. ')+(o.C>m?'La maggiore richiesta singola è '+euro(m)+'. La prima integrazione resta indisponibile, quindi considerare solo il massimo sottostima il fabbisogno. ':'Qui c’è al massimo una richiesta. ')+'Il rimborso finale eccede la cassa versata di 600 €, proprio quanto il rincaro di 60 €/t sulle 10 t. Variare i prezzi intermedi cambia i tempi dei flussi anche quando il costo resta 23000 €.'
  };
 }
 const diretto=(s,n,q,i,h,F,f)=>{
  const o=conto(s,n,q,i,h,[F,f]),r=o.righe[0];
  return {livello:1,tipo:'calcolo',titolo:s>0?'Il fabbisogno dell’officina':'La fonderia apre il conto',
   caso:(s>0?'L’officina deve acquistare metallo fra un mese.':'La fonderia venderà metallo fra un mese.')+' Calcola l’effetto del primo giorno sui futures. Il deposito iniziale è già sul conto. '+regola,
   dati:[...scheda(s,n,q,i,h),['Apertura e primo regolamento',prezzi([F,f])]],
   domanda:'Quanto vale il regolamento di oggi, con segno dal tuo punto di vista? Quanto devi versare in aggiunta? Indica zero se non serve integrare.',
   indizio:'Scrivi prima il numero totale di tonnellate. Confronta il saldo dopo il movimento con il mantenimento per tutta la posizione.',
   numeri:[['Regolamento giornaliero',r.v,'€','Moltiplica la variazione del prezzo per le tonnellate e applica il verso della posizione.'],['Integrazione',r.c,'€','Controlla se superi al ribasso la soglia, poi calcola quanto manca al deposito iniziale.']],
   opzioni:[],soluzione:[garanzie(o),...diario(o)],
   difesa:'Puoi già misurare il costo o il ricavo effettivo della consegna?',
   modello:'Oggi conosci il flusso sul conto. Per giudicare l’operazione nel suo insieme servono il prezzo fisico alla consegna e il risultato cumulato dei futures. Qualità o piazze diverse possono lasciare uno scarto.'};
 };
 const copertura=(acquista)=>{
  const cerca=acquista?'Acquista futures sulla quantità prevista.':'Vendi futures sulla quantità prevista.';
  const opposto=acquista?'Vendi futures sulla quantità prevista.':'Acquista futures sulla quantità prevista.';
  return {livello:1,tipo:'scelta',titolo:acquista?'La commessa dei telai':'Il produttore di tubi',
   caso:acquista?'Una commessa ha prezzo fisso. I tubi necessari saranno comprati a prezzo variabile. Il tesoriere vuole limitare l’impatto di un rincaro.':'Un produttore ha costi già fissati. Venderà tubi al prezzo di mercato. Il tesoriere vuole limitare l’impatto di un ribasso.',
   dati:[['Consegna',acquista?'30 t fra due mesi':'45 t fra tre mesi'],['Contratto','Il future segue esattamente il prezzo dei tubi per la data concordata. Disponi della liquidità per i margini.']],
   domanda:'Quale scelta genera un guadagno sul derivato proprio nel movimento di prezzo temuto?',
   indizio:'Immagina il movimento che danneggia l’attività industriale. Quale lato del future riceve un accredito in quel caso?',
   numeri:[],opzioni:[[cerca,acquista?'Il rialzo aumenta il costo dei tubi ma produce accrediti sulla posizione lunga.':'Il ribasso riduce gli incassi fisici e produce accrediti sulla posizione corta.'],[opposto,acquista?'Con la vendita subiresti anche una perdita sul derivato se il prezzo salisse.':'Con l’acquisto perderesti sul derivato proprio mentre cala il ricavo.'],['Deposita una garanzia e resta senza contratti.','Una garanzia da sola non crea un flusso collegato al prezzo dei tubi.']],
   soluzione:[['Parti dalla fattura',acquista?'Più paghi al fornitore, più deve rendere la copertura. Una posizione lunga ha questa direzione.':'Quando ricavi meno dalla vendita, la copertura deve rendere di più. Una posizione corta ha questa direzione.','']],
   difesa:'Se la consegna venisse annullata, manterresti la stessa posizione?',
   modello:'Rivaluterei l’esposizione prima di mantenerla. Senza la consegna, le variazioni del derivato non compensano più una fattura e i pagamenti giornalieri continuano.'};
 };

 const errore=(alLimite)=>{
  const s=alLimite?1:-1,n=3,q=4,i=800,h=600,F=1750,f=alLimite?1700:1810;
  const o=conto(s,n,q,i,h,[F,f]),r=o.righe[0],proposto=alLimite?600:120;
  return {livello:2,tipo:'errore',titolo:alLimite?'Verifica l’ordine di bonifico':'La bozza del nuovo tesoriere',
   caso:'Un collega predispone un bonifico di '+euro(proposto)+' per il primo giorno di copertura. Verifica la sua istruzione. '+regola,
   dati:[...scheda(s,n,q,i,h),['Prezzo iniziale e regolamento',prezzi([F,f])],['Saldo all’apertura','Esattamente il margine iniziale complessivo.']],
   domanda:'Qual è il saldo dopo il regolamento, prima del bonifico? Quanto trasferiresti davvero? Individua il passaggio da correggere.',
   indizio:'Separa il livello che attiva il bonifico da quello da raggiungere dopo l’eventuale pagamento.',
   numeri:[['Saldo prima del bonifico',r.b,'€','Parti dalla garanzia complessiva e somma la variazione con segno.'],['Bonifico corretto',r.c,'€','L’uguaglianza è ammessa. Sotto soglia devi ripristinare il livello iniziale.']],
   opzioni:alLimite?
   [['Ha incluso il caso di uguaglianza.','Il mantenimento è il minimo ammesso. A parità esatta puoi proseguire senza versare.'],['Ha omesso il moltiplicatore del contratto.','I 600 € corrispondono alla perdita su tutte e dodici le tonnellate. Il moltiplicatore è già incluso.'],['Ha trattato l’acquisto come vendita.','Con una vendita il ribasso avrebbe generato un accredito. Qui il saldo è effettivamente diminuito.']]:
   [['Ha ripristinato soltanto la soglia.','I 120 € coprono la distanza dal mantenimento. Il contratto richiede di tornare più in alto.'],['Ha usato una soglia per un contratto solo.','Con una soglia di 600 € confrontata con il saldo complessivo non avrebbe disposto il bonifico.'],['Ha sommato due volte la perdita.','Un doppio addebito farebbe crescere il fabbisogno. La sua richiesta è invece troppo piccola.']],
   soluzione:[garanzie(o),...diario(o),[alLimite?'Da dove vengono i 600 €':'Ricostruisci i 120 €',alLimite?'Ha confuso la perdita già addebitata con una nuova richiesta.':'Ha sottratto il saldo dalla soglia di mantenimento.',alLimite?tex84`2400-1800=600`:tex84`1800-1680=120`]],
   difesa:'Quale clausola alternativa renderebbe corretta la proposta?',
   modello:alLimite?'Se il contratto imponesse il reintegro anche all’uguaglianza, servirebbero 600 € per tornare a 2400 €. Controlla la clausola prima di autorizzare.':'Sarebbero sufficienti 120 € con una clausola che impone di ripristinare solo il mantenimento. Qui la differenza rispetto al livello iniziale rimarrebbe scoperta.'};
 };
 const inverso=(s)=>{
  const n=s>0?4:3,q=s>0?3:5,i=s>0?900:1200,h=s>0?600:900;
  const F=s>0?2120:1840,B=s>0?3960:3300;
  const conf=F+(n*h-B)/(s*n*q);
  return {livello:2,tipo:'inverso',titolo:s>0?'Configura l’avviso sui prezzi':'Il livello di allerta del venditore',
   caso:'Il sistema di tesoreria chiede il prezzo di confine per il prossimo regolamento. La posizione è aperta da una settimana. '+regola,
   dati:[...scheda(s,n,q,i,h),['Saldo attuale dopo i movimenti precedenti',euro(B)],['Ultimo prezzo di regolamento',n84(F)+' €/t']],
   domanda:'Quale prossimo prezzo porta il saldo esattamente al mantenimento? In quale regione scatterebbe l’integrazione?',
   indizio:'Imponi che saldo attuale più variazione giornaliera sia uguale alla soglia complessiva. Isola il prezzo successivo.',
   numeri:[['Prezzo di confine',conf,'€/t','Usa il saldo effettivo, comprensivo di variazioni precedenti. Il segno cambia tra acquisto e vendita.']],
   opzioni:[[s>0?'Solo sotto il prezzo di confine.':'Solo sopra il prezzo di confine.',s>0?'Il compratore perde quando il prezzo scende. Alla soglia esatta non integra.':'Il venditore perde quando il prezzo sale. Alla soglia esatta non integra.'],[s>0?'Anche al prezzo di confine e sotto.':'Anche al prezzo di confine e sopra.','Per ipotesi il controllo consente la parità.'],[s>0?'Solo sopra il prezzo di confine.':'Solo sotto il prezzo di confine.','Questo è il lato sfavorevole per la posizione opposta.']],
   soluzione:[['Mantieni il saldo effettivo','La soglia riguarda tutti i contratti. Il saldo corrente può superare o restare sotto il margine iniziale.',tex84`H=${n}\cdot ${h}=${n*h}`],pareggio({s,n,q,H:n*h,Q:n*q,righe:[{F,B}]},1),['Prova a ritroso','Inserisci il prezzo trovato. Il saldo coincide con il minimo consentito.',tex84`A=${B}+${par84(s)}\cdot ${n}\cdot ${q}\cdot(${conf}-${F})=${n*h}`]],
   difesa:'Un avviso impostato solo sul prezzo è sufficiente?',
   modello:'Se il deposito richiesto cambia, lo stesso prezzo può diventare critico. Aggiornerei l’avviso dopo ogni regolamento e a ogni modifica delle garanzie.'};
 };
 const confronto=(prima)=>{
  const n=2,q=4,i=950,h=750,z=2050,R=prima?900:850;
  const A=conto(1,n,q,i,h,prima?[2000,1925,1850]:[2000,1960,1990]);
  const B=conto(1,n,q,i,h,prima?[2000,1970,1985]:[2000,1910,1830]);
  const x=prima?A:B,gap=x.C-R;
  return {livello:3,tipo:'confronto',titolo:prima?'Due percorsi per la stessa fattura':'Il controllo sul piano di copertura',
   caso:'Velonda compra 8 t di alluminio a fine giornata 3. Valuta due percorsi alternativi. La fattura del metallo ha un budget separato. Per la verifica della liquidità considera le sole garanzie. Il prezzo fisico coincide con il prezzo finale dei futures. Alla partenza il conto contiene soltanto il deposito iniziale già pagato. '+regola+' Al giorno 3 si chiude senza reintegrare. Per confrontare i costi finali assumi disponibile un eventuale prestito ponte gratuito.',
   dati:[...scheda(1,n,q,i,h),['A · Apertura fino alla chiusura',prezzi([...A.p,z])],['B · Apertura fino alla chiusura',prezzi([...B.p,z])],['Riserva destinata alle integrazioni',euro(R)],['Valore contabile del magazzino','64000 €, senza possibilità di vendita nei tre giorni.']],
   domanda:'Calcola i versamenti aggiuntivi cumulati per ciascun percorso, lo scoperto massimo oltre la riserva e il costo coperto comune. Quale percorso richiede nuova finanza?',
   indizio:'Quando integri, parti il giorno seguente dal saldo ricostituito. Conta tutti i versamenti della tesoreria prima di confrontarli con la riserva.',
   numeri:[['Integrazioni A',A.C,'€','Ricostruisci le due chiusure intermedie di A. Non aggiungere il deposito iniziale.'],['Integrazioni B',B.C,'€','Usa i soli prezzi di B, sempre a partire da 2000 €/t.'],['Scoperto peggiore',gap,'€','Scegli il percorso più oneroso. La riserva è unica per i due giorni, i percorsi sono alternativi.'],['Costo coperto comune',n*q*A.p[0],'€','Sottrai il guadagno finale alla fattura del fornitore. I depositi restituiti non sono un costo.']],
   opzioni:[[prima?'Serve un ponte solo in A.':'Serve un ponte solo in B.','Due richiami consecutivi assorbono più della riserva disponibile.'],['Nessun ponte nei due percorsi.','La maggiore singola chiamata è coperta, ma al secondo richiamo il primo versamento è ancora vincolato.'],['Serve un ponte in entrambi.','In uno dei percorsi le flessioni restano entro il cuscinetto. La fattura finale ha un budget separato.']],
   soluzione:[garanzie(A),...diario(A,'A · '),cumulato(A,'A · '),...diario(B,'B · '),cumulato(B,'B · '),disavanzo(x.C,R),...chiudi(x,z),['Perché il costo coincide','Per entrambi i percorsi la variazione fra apertura e chiusura è la stessa. Al netto dei depositi restituiti, il risultato dei futures dipende solo da questi estremi.',tex84`G_A=G_B=1\cdot 2\cdot4\cdot(2050-2000)=400`]],
   difesa:'Il direttore vuole comunicare solo il costo finale al comitato. Quale dato includeresti e quale ipotesi potrebbe cambiare la raccomandazione?',
   modello:'Mostrerei entrambi i calendari e lo scoperto di '+euro(gap)+'. Ometterlo darebbe l’impressione che la copertura si sostenga da sola. Con una linea irrevocabile erogabile in tempo il ponte sarebbe già coperto. Se fosse oneroso, anche i costi economici dei due percorsi potrebbero divergere.'};
 };
 const decisione=(inTempo)=>{
  const o=conto(-1,4,5,850,650,inTempo?[1500,1550,1610]:[1500,1560,1630]);
  const ris=inTempo?1200:1400,linea=inTempo?1100:1600,r=ris+(inTempo?linea:0),d=Math.max(0,o.C-r);
  return {livello:3,tipo:'decisione',titolo:inTempo?'Il limite autorizzato':'La promessa della banca',
   caso:'Fornace vende 20 t di metallo fra un mese. Ha già finanziato il deposito e valuta uno stress di due giorni sulla copertura corta. '+regola+' La garanzia di partenza coincide con il margine iniziale. I saldi successivi ai versamenti sono proiezioni valide solo se si reperiscono tutti i fondi in tempo. Il mandato consente di mantenere la posizione solo se entrambe le integrazioni sono integralmente finanziabili alla scadenza con fondi certi. Se emerge un deficit va segnalato e coperto prima di procedere.',
   dati:[...scheda(-1,4,5,850,650),['Apertura e due regolamenti',prezzi(o.p)],['Cassa libera dal giorno 1',euro(ris)],['Linea impegnata, senza costi nello scenario',euro(linea)+(inTempo?' disponibili prima del secondo richiamo.':' disponibili soltanto il mattino del terzo giorno.')],['Margine industriale previsto','5300 € da incassare fra un mese.']],
   domanda:'Nel percorso ipotizzato calcola le integrazioni cumulate e quanto manca al secondo richiamo dopo l’uso dei fondi disponibili in tempo. Quale parere consegni?',
   indizio:'Verifica il primo pagamento con la sola cassa. Poi confronta quanto resta e ciò che puoi prelevare entro il secondo pagamento con la nuova richiesta.',
   numeri:[['Integrazioni cumulate',o.C,'€','Per chi vende il rialzo comporta un addebito. Dopo ciascun richiamo riparti dal margine iniziale.'],['Scoperto alla seconda scadenza',d,'€','Contano soltanto i fondi accessibili entro il secondo controllo. Inserisci zero se bastano.']],
   opzioni:[[inTempo?'Mandato rispettato, documenta il ricorso alla linea.':'Segnala il deficit e chiedi fondi più tempestivi.',inTempo?'La cassa copre il primo richiamo. La linea arriva prima del secondo e completa la copertura.':'La linea arriva dopo il secondo termine. Il totale promesso non risolve il ritardo.'],['Procedi usando il margine industriale previsto.','Il profitto operativo arriverà soltanto il mese prossimo. Non esiste un anticipo disponibile.'],[inTempo?'Segnala un deficit escludendo tutta la linea.':'Approva il piano con la linea già impegnata.',inTempo?'Il mandato ammette fondi certi disponibili al momento del pagamento. Non è necessario averli già al giorno 1.':'Avere il diritto di ricevere denaro più avanti non consente di pagare oggi.']],
   soluzione:[garanzie(o),...diario(o),cumulato(o),['Dopo il primo controllo','La cassa iniziale basta senza la linea. Quanto avanza può finanziare il giorno 2.',tex84`R_1=${ris}-${o.righe[0].c}=${ris-o.righe[0].c}`],['Fondi cumulati disponibili in tempo',inTempo?'La linea è utilizzabile entro il termine.':'La disponibilità al terzo giorno è tardiva. Escludila dal calcolo.',tex84`R=${ris}+${inTempo?linea:0}=${r}`],disavanzo(o.C,r)],
   difesa:'Il responsabile propone un rapporto con la sola liquidità di fine mese. Scrivi la tua raccomandazione e identifica l’evento che la cambierebbe.',
   modello:inTempo?'Autorizzerei il piano per questo stress indicando separatamente il ricorso al credito e le sue scadenze. Un rinvio dell’erogazione al terzo giorno imporrebbe di reperire altri fondi. Il saldo mensile nasconde questa dipendenza.':'Documenterei lo scoperto di '+euro(d)+' e chiederei di anticipare l’erogazione prima della seconda scadenza. La linea intera, se disponibile in tempo, basterebbe. Il saldo mensile non è una prova del rispetto del mandato.'};
 };

 return {
  id:'futures',code:'De1',titolo:'Il metallo costa meno. Chi versa oggi?',tema:'Margini sui futures',
  chiavi:['studio-De1-2','mercati-De1-2','studio27-I-075.2','studio27-I-070.2','finale-De1'],
  obiettivo:'Ricostruisci i flussi giornalieri di un future, trova il confine oltre il quale serve un reintegro e verifica se puoi sostenere la copertura fino alla consegna.',
  pre:'Un contratto future (futures contract) scambiato in borsa fissa impegni su una quantità standard di un bene. Qui i contratti vengono chiusi in denaro e la fattura del metallo si paga separatamente. Una tonnellata è indicata con t. Un aumento di 1 €/t vale 5 € su cinque tonnellate.',
  previsione:'Velonda compra alluminio fra tre giorni e acquista oggi futures per proteggersi da un rincaro. Domani il prezzo scende. Il tesoriere dovrà versare soldi anche se la materia prima sta diventando più conveniente?',
  intuizione:'È possibile. La fattura più bassa aiuterebbe solo quando acquisterai il metallo. Intanto il future acquistato perde sulla discesa e quella perdita viene regolata subito. Se il conto scende sotto la soglia concordata, la tesoreria deve trovare denaro. Tenere distinti i due calendari è il primo passo per capire la copertura.',
  passi:[
   ['Chi guadagna se il prezzo sale?','Chi acquista futures assume una posizione lunga (long), con segno s uguale a +1. Un rialzo genera un guadagno, utile a chi dovrà comprare il bene. Chi vende assume una posizione corta (short), con s uguale a −1. Un ribasso genera un guadagno, utile a chi dovrà vendere il bene. Una copertura (hedge) sceglie il verso che compensa il rischio della fattura.',''],
   ['La quantità che si muove','N indica il numero di contratti, q il moltiplicatore (contract multiplier) in tonnellate per contratto. Tutti insieme rappresentano Q tonnellate. Quando il prezzo cambia di un euro per tonnellata, il risultato cambia di Q euro in valore assoluto. La garanzia depositata non entra in questa moltiplicazione.',tex84`Q=N\cdot q`],
   ['Perché esistono due soglie','La controparte centrale (central counterparty) si interpone fra le parti. Le garanzie limitano la sua esposizione durante la gestione di un eventuale inadempimento. Nel conto simulato, i indica il margine iniziale (initial margin) e h il margine di mantenimento (maintenance margin), entrambi in euro per contratto. I e H sono i corrispondenti totali. Apri con saldo B₀ uguale a I. Il deposito resta a garanzia e può essere assorbito dalle perdite.',tex84`B_0=I=N\cdot i,\qquad H=N\cdot h`],
   ['Il prezzo viene aggiornato ogni giorno','F₀ è il prezzo iniziale. Fⱼ è il prezzo ufficiale di regolamento (settlement price) del giorno j, in €/t. Con il regolamento giornaliero (mark to market) la differenza dal riferimento precedente si trasforma in denaro. Il margine di variazione (variation margin) Vⱼ è un flusso con segno in euro. Confrontare sempre con F₀ addebiterebbe di nuovo quanto già regolato.',tex84`V_j=s\cdot N\cdot q\cdot(F_j-F_{j-1})`],
   ['Prima il regolamento, poi la richiesta','Al saldo precedente B aggiungi il flusso V per ottenere il saldo provvisorio A. La perdita è già transitata sul conto. Solo ora verifica la necessità di un reintegro (margin call) C. Nelle nostre condizioni si versa per tornare a I solo se A è strettamente inferiore a H.',tex84`A_j=B_{j-1}+V_j`],
   ['Il bonifico necessario','Se A è uguale o superiore a H, C vale zero. Se A è inferiore a H, C deve colmare la distanza da I. Bⱼ è il saldo dopo il bonifico. Manteniamo tutti gli accrediti sul conto. La regola viene applicata ai giorni intermedi.',tex84`C_j=I-A_j\ \text{se } A_j<H,\qquad B_j=A_j+C_j`],
   ['Segno e scala · Un venditore','Un produttore vende due futures da 3 t l’uno. Se il prezzo sale da 1620 a 1660 €/t, perde 40 € su ciascuna delle 6 t. Il segno negativo esprime l’addebito di 240 € sul conto.',tex84`V_1=(-1)\cdot2\cdot3\cdot(1660-1620)=-240`],
   ['Segno e scala · Il bonifico','Sul conto del venditore ci sono inizialmente 900 € in tutto, con soglia complessiva di 700 €. Il saldo scende sotto il minimo. Per ricostituire il deposito servono 240 €. Fermarsi a 700 € lascerebbe incompleto il reintegro.',tex84`A_1=900+(-240)=660<700,\quad C_1=900-660=240`],
   ['Quanto può muoversi il prezzo?','Alla frontiera F* il saldo provvisorio coincide con H. Sottrai il saldo precedente da H per trovare la variazione monetaria necessaria, poi dividi per l’esposizione con segno. Per una posizione lunga si integra sotto F*, per una corta sopra. Alla parità, qui, il richiamo non scatta.',tex84`F^*=F_{j-1}+\frac{H-B_{j-1}}{s\cdot N\cdot q}`],
   ['La cassa va controllata per data','Lⱼ somma le integrazioni fino al giorno j. Il denaro versato in totale è I più Lⱼ. Oltre al deposito iniziale, Rⱼ comprende la riserva disponibile e le linee certe utilizzabili entro il termine, senza contare due volte quanto già impiegato. Dⱼ è lo scoperto cumulato in euro. Se la linea arriva domani, oggi devi escluderla. Verifica ciascuna scadenza, anche se il saldo finale appare sufficiente.',tex84`L_j=\sum_{k=1}^{j}C_k,\qquad D_j=\max(0,L_j-R_j)`],
   ['Un ultimo accredito non è tutto guadagno','Alla chiusura T regola l’ultima variazione. Il saldo finale B_T torna in tesoreria se positivo. Un saldo negativo richiede di pagare la differenza. Per ottenere il guadagno netto dei soli contratti G, sottrai i versamenti al saldo finale. La somma delle variazioni di prezzo elimina i prezzi intermedi perché ciascuno entra prima col più e poi col meno.',tex84`G=B_T-I-L_{T-1}=sQ(F_T-F_0)`],
   ['Dalla copertura alla fattura','Velonda acquista esattamente Q tonnellate al prezzo fisico S_T in €/t. Il costo coperto K equivale alla fattura meno G. Se la posizione è lunga e i due prezzi finali coincidono, resta il costo al prezzo iniziale. Un divario fra prezzo fisico e future genera rischio di base (basis risk). Con un contratto bilaterale a termine (forward) regolato solo alla fine e senza garanzie intermedie mancherebbero i richiami giornalieri, ma cambierebbe l’esposizione alla controparte.',tex84`K=Q S_T-Q(F_T-F_0)=Q(F_0+S_T-F_T)`]
  ],
  limite:'Il conto cliente è simulato in euro. Regole, scadenze e soglie dipendono dall’intermediario. Nei mercati reali i requisiti possono aumentare, possono esserci richieste infragiornaliere e una posizione può essere liquidata. Qui non ci sono commissioni, interessi o prelievi. Se finanziare un richiamo costa, anche a uguale prezzo finale il percorso può cambiare il costo economico.',
  esempio:{uno:2210,due:2130,riserva:1000},
  leve:[['uno','Primo regolamento',2100,2400,10,'€/t'],['due','Secondo regolamento',2100,2400,10,'€/t'],['riserva','Riserva disponibile',0,2000,100,'€']],
  esperimento:'Porta il primo prezzo a 2240 €/t. Poi scendi di 10 €/t e osserva quanto versi. Infine imposta entrambi i prezzi a 2300 €/t. Come cambiano il bisogno di cassa e il costo finale? Il terzo prezzo resta 2360 €/t.',
  simula,
  prove:[diretto(1,3,6,720,540,1910,1870),diretto(-1,5,2,520,400,1680,1645),copertura(true),copertura(false),errore(true),errore(false),inverso(1),inverso(-1),confronto(true),confronto(false),decisione(true),decisione(false)]
 };
})());

