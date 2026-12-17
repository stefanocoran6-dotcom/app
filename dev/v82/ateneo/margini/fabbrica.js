moduli86.push((()=>{
 const T=tex84, euro=x=>n84(x,2)+' €', pezzi=q=>n84(q,0)+' bici';
 const ratio=(n,d)=>((n*100)%d===0?'=':T`\approx `)+t84(n/d,2);
 const passi=[
  ['Conta le bici che vendi','Ragiona su un mese. Velonda produce e vende Q bici identiche, senza variazioni di magazzino. P è il prezzo netto per bici in euro. Per trovare i ricavi R moltiplica quel prezzo per le unità vendute. In queste simulazioni ignoriamo IVA, interessi e imposte.',T`R=P\cdot Q`],
  ['Segui il comportamento del costo','Il costo variabile unitario v (variable cost per unit) comprende sia la produzione a sia il costo commerciale b che scatta a ogni vendita, in euro per bici. I costi fissi F (fixed costs) di fabbrica e commerciali, rispettivamente Fp e Fc, sono invece euro al mese. Se produci meno, ciascuna bici assorbe una quota maggiore di F anche a canone mensile invariato.',T`v=a+b,\qquad F=F_p+F_c`],
  ['Quanto lascia la prossima vendita?','Il margine di contribuzione unitario m (unit contribution margin) misura quanto rimane del prezzo dopo tutti i costi che seguono la singola bici. Se m è positivo, ogni bici aggiunge m euro al fondo disponibile per pagare i fissi. C è la contribuzione totale in euro. Dividendo C per i ricavi ottieni la quota di ogni euro di vendite che contribuisce a coprire i fissi e a generare utile.',T`m=P-v,\quad C=Q(P-v),\quad \frac{C}{R}=\frac{P-v}{P}`],
  ['Perché esistono due margini','Il margine lordo (gross profit), qui espresso come importo G, sottrae il costo industriale del venduto. Supponiamo inclusi tutti i fissi industriali ed esclusi i costi di vendita. Per passare da G a C riaggiungi Fp e togli la spesa commerciale variabile. Se i fissi industriali superano tale spesa, C supera G. Nel caso opposto, si inverte il confronto.',T`G=Q(P-a)-F_p,\qquad C=G+F_p-Qb`],
  ['Dove finiscono i fissi','Sottrai da C tutti i fissi del mese. Ottieni l’utile operativo U (operating profit), qui pari al risultato prima di interessi e imposte, EBIT. Partendo da G sottrai invece solo i costi commerciali, perché i costi industriali sono già stati scalati. Con i dati del caso le due strade devono concordare.',T`U=Q(P-v)-F=G-Qb-F_c`],
  ['La quantità che copre i costi','Al punto di pareggio (break-even point) U vale zero. Perciò il contributo di tutte le bici deve uguagliare F. Dividi F per m solo se m è positivo. Trovi una quantità teorica Q* in bici. Le parentesi con il bordo in alto indicano che per trovare il primo numero vendibile senza perdita si arrotonda sempre per eccesso.',T`Q^*(P-v)=F,\quad Q^*=\frac{F}{P-v},\quad Q_{\min}=\left\lceil\frac{F}{P-v}\right\rceil`],
  ['Quanto possono calare le vendite?','Il margine di sicurezza (margin of safety) è la distanza tra Q e Q* teorico. Rapportala alle vendite attuali Q, positive, per esprimerla come frazione S. Moltiplica per cento per leggerla in percentuale. Se S è negativo sei già in perdita. Per ricavare il rialzo necessario fino al pareggio usa il suo valore assoluto, a prezzi e costi invariati.',T`S=\frac{Q-Q^*}{Q}=\frac{Q(P-v)-F}{Q(P-v)}=\frac{U}{C}`],
  ['Quanto è sensibile l’utile?','A prezzo, costo unitario e fissi invariati, una variazione ΔQ delle unità cambia U di m per ΔQ. Dividi questa variazione per l’utile di partenza e poi per il tasso di variazione delle unità. Ottieni il grado di leva operativa L (degree of operating leverage), un moltiplicatore senza unità. L’amplificazione sopra il pareggio nasce dai fissi industriali e commerciali anche se il debito è zero.',T`\Delta U=(P-v)\Delta Q,\quad L=\frac{\Delta U/U}{\Delta Q/Q}=\frac{Q(P-v)}{U}=\frac{1}{S}`],
  ['Il confronto cambia vicino a zero','Il rapporto di variazioni richiede un cambiamento di volume e una base diversa da zero. Con U positivo e C positivo, meno distanza dal pareggio significa più leva. Al pareggio L è indefinito. In perdita un L negativo riflette il denominatore negativo e può confondere. Usa allora la variazione in euro. Se superare la capacità attiva un costo aggiuntivo K, ricalcola l’utile U′ alle nuove quantità Q′ e sottrai K una volta sola. Sotto soglia K vale zero. Per misurare la variazione percentuale dell’utile confronta la differenza tra nuovo e vecchio risultato con il risultato di partenza.',T`U'=Q'(P-v)-F-K,\quad Q'=Q\left(1+\frac{g}{100}\right)`],
  ['Controlla il segno e la base','Il simbolo g indica la variazione percentuale delle unità. Con U positivo, una variazione percentuale negativa segnala un peggioramento. Una percentuale inferiore a −100% indica il passaggio da utile a perdita. Se K è nullo e varia solo il volume, moltiplicare g per L dà lo stesso risultato.',T`100\frac{U'-U}{U}=100\frac{(P-v)(Q'-Q)-K}{U}=Lg-100\frac{K}{U}`],
  ['Risalire dal risultato all’ordine','Per un obiettivo di utile T in euro, la contribuzione totale deve coprire F e anche T. Se conosci il prezzo, trova il numero minimo di pezzi Q_T con margine positivo. Se hai un ordine di Q pezzi, imponi Q per il margine uguale a F più T e isola il prezzo minimo P_T. Se puoi quotare solo centesimi e la soglia è fra due centesimi, arrotonda verso l’alto.',T`Q_T=\left\lceil\frac{F+T}{P-v}\right\rceil,\quad P_T=v+\frac{F+T}{Q}`],
  ['Un vincolo di prezzo reale','Una cifra sotto soglia, anche di un millesimo di euro, manca l’obiettivo. Moltiplicare per cento converte la soglia in centesimi. Prendi il primo centesimo intero che la copre e dividi per cento per tornare agli euro.',T`P_{\min}=\frac{\left\lceil100\left(v+\frac{F+T}{Q}\right)\right\rceil}{100}`],
  ['Quando conviene automatizzare?','L’impianto A costa di più ogni mese, ma riduce il costo per unità rispetto a B. Con lo stesso prezzo, i ricavi si cancellano nel confronto. Il risparmio per pezzo deve recuperare la differenza di fissi. La quantità di indifferenza Qx, in bici, uguaglia due utili che possono anche essere entrambi negativi. Sopra Qx, A prevale se vA è minore di vB. Con costi variabili uguali prevale la soluzione con minori fissi a ogni volume.',T`U_A-U_B=Q(v_B-v_A)-(F_A-F_B),\quad Q_x=\frac{F_A-F_B}{v_B-v_A}`],
  ['Che cosa sacrifichi per una commessa?','Un ordine speciale di N pezzi richiede h ore per pezzo sulla sola risorsa scarsa. Le H ore libere sono già disponibili e prive di altri usi. Se devi rinunciare ad altri ordini per D ore, perdi il loro margine orario r. Dividi la contribuzione ordinaria per pezzo mₒ per le ore hₒ assorbite da quel pezzo. Ottieni euro per ora. Questo costo opportunità (opportunity cost) presuppone che le ore sostituite siano utilizzabili esattamente e gli ordini sacrificati siano vendibili.',T`D=\max(0,Nh-H),\qquad r=\frac{m_o}{h_o}`],
  ['Ricostruisci i due futuri','Confronta l’utile se accetti con quello se rifiuti. Indica con Ps il prezzo speciale e con vs il costo variabile per pezzo, entrambi in euro. Sottrai il costo fisso evitabile K, dovuto solo accettando, e il margine perduto sulle altre vendite. Un canone fisso invariato si cancella. Un costo già sostenuto e irrecuperabile (sunk cost) resta identico nei due futuri. Se ΔU è positivo l’ordine migliora l’utile operativo del mese. Il prezzo di indifferenza P₀ si ottiene imponendo ΔU uguale a zero.',T`\Delta U=N(P_s-v_s)-K-Dr,\quad P_0=v_s+\frac{K+Dr}{N}`],
  ['Prendi posizione davanti al comitato','Un premio basato sulle quantità può spingere a tacere il costo di un ordine perso. Dichiara gli incentivi, rendi verificabili le ipotesi e chiedi un riscontro indipendente su ore libere e ordini sacrificati. Prima di firmare controlla gli obblighi contrattuali, i possibili effetti sui prezzi abituali e le conseguenze per i clienti. Un utile incrementale positivo da solo può essere insufficiente per giustificare la scelta.','']
 ];
 function simula({Q,P,H}){
  const m=P-270,C=m*Q,U=C-18000,G=Q*(P-230)-12000,B=18000/m,S=100*U/C;
  const D=Math.max(0,40-H),delta=20*(390-270)-500-D*60,obb=Math.ceil(20600/m),ps=270+(500+D*60)/20;
  const dati=[['Linea A · mese simulato',pezzi(Q)+' a '+euro(P)+' ciascuna'],['Per bici','230 € di fabbrica e 40 € di vendita'],['Fissi del mese','12000 € di fabbrica e 6000 € commerciali'],['Due ipotesi alternative','Obiettivo di utile di 2600 € oppure passaggio alla linea B con fissi di 12000 € e costo variabile di 330 € per bici, stesso prezzo.'],['Caso separato · reparto accessori','20 kit speciali a 390 € ciascuno, 270 € variabili per kit e avvio dedicato di 500 €. Due ore per kit, '+H+' ore libere. Ogni kit ordinario lascia 120 € in due ore. Puoi sostituire i kit ordinari senza penali.']];
  const passaggi=[
   ['Dalla singola bici al mese','I costi variabili unitari sommano a 270 €. La differenza rispetto al prezzo resta disponibile per ogni bici venduta.',T`m=${P}-(230+40)=${m},\quad C=${Q}(${P}-270)=${C}`],
   ['Quota dei ricavi','Ogni euro di ricavo lascia circa '+n84(m/P*100,2)+' centesimi per coprire i fissi e poi generare utile.',T`100\frac{C}{R}=100\frac{${Q}(${P}-270)}{${Q}\cdot${P}}${ratio(100*m,P)}`],
   ['Verifica dal margine lordo','Il costo industriale include il canone di fabbrica. Recuperalo e sottrai il costo commerciale variabile per ritrovare C.',T`G=${Q}(${P}-230)-12000=${G},\quad C=${G}+12000-${Q}\cdot40=${C}`],
   ['Utile operativo','I fissi assorbono 18000 € anche quando le vendite calano.',T`U=${Q}(${P}-270)-(12000+6000)=${U}`],
   ['Pareggio mensile','La soglia teorica è '+n84(B,2)+' bici circa. Per evitare perdite occorrono almeno '+pezzi(Math.ceil(B))+'.',T`Q_{\min}=\left\lceil\frac{18000}{${P}-270}\right\rceil=${Math.ceil(B)}`],
   ['Distanza dalla soglia',U===0?'Alla soglia manca qualsiasi riserva.':U>0?'Questa è la flessione percentuale sostenibile sui volumi continui.':'Il segno negativo indica vendite inferiori alla soglia.',T`100S=100\frac{${Q}-\frac{18000}{${P}-270}}{${Q}}${ratio(100*U,C)}`],
   ['Leva e calo delle vendite','Se i volumi scendono del 10%, il contributo perso è '+euro(C/10)+'. '+(U>0?'Il calo percentuale dell’utile è '+n84(10*C/U,2)+'%.':U?'Usa la variazione in euro per interpretare la perdita.':'La leva è indefinita perché il denominatore è zero.'),T`L=\frac{${C}}{${U}}${U?ratio(C,U):T`\ \text{indefinita}`},\quad \Delta U=(${P}-270)(-${Q/10})=${-C/10}`],
   ['Conto dopo il calo','Con '+pezzi(Q*0.9)+' vendute il risultato è '+euro(U-C/10)+'. '+(U>0?'La variazione percentuale usa come base l’utile prima del calo.':'Qui la variazione in euro resta il confronto più utile.'),T`U'=${Q}\left(1-\frac{10}{100}\right)(${P}-270)-18000=${t84(U-C/10)}${U>0?T`,\quad100\frac{\Delta U}{U}=100\frac{${t84(U-C/10)}-${U}}{${U}}${ratio(-10*C,U)}`:''}`],
   ['Un obiettivo più ambizioso','Trova le bici per guadagnare almeno 2600 € a prezzo invariato oppure, a volume invariato, il prezzo teorico da richiedere per ciascuna. La quotazione al centesimo che basta è '+euro(Math.ceil(100*(270*Q+20600)/Q)/100)+'.',T`Q_T=\left\lceil\frac{18000+2600}{${P}-270}\right\rceil=${obb},\quad P_T=270+\frac{18000+2600}{${Q}}${ratio(270*Q+20600,Q)}`],
   ['Da una soglia alla quotazione','Arrotondare al centesimo più vicino potrebbe lasciare l’utile sotto l’obiettivo. Riparti dal valore esatto prima di scegliere i centesimi.',T`P_{\min}=\frac{\left\lceil100\left(270+\frac{18000+2600}{${Q}}\right)\right\rceil}{100}=${t84(Math.ceil(100*(270*Q+20600)/Q)/100)}`],
   ['Due linee, stesso prezzo',Q===100?'A e B danno lo stesso utile.':Q>100?'Con queste vendite A recupera i fissi maggiori.':'B assorbe meno costi fissi. Il risparmio per pezzo di A non basta.',T`Q_x=\frac{18000-12000}{330-270}=100,\quad U_A-U_B=${Q}(330-270)-(18000-12000)=${60*Q-6000}`],
   ['Accessori · ore sacrificate','Lavoriamo ora nel reparto kit. Ogni ora sottratta alla linea abituale costa 60 € di contribuzione.',T`D=\max(0,20\cdot2-${H})=${D},\quad r=\frac{120}{2}=60`],
   ['Accessori · effetto della commessa','Il prezzo di indifferenza è '+euro(ps)+' per kit. '+(delta>0?'Il prezzo proposto lo supera.':delta<0?'Il prezzo proposto è insufficiente.':'Il prezzo offerto lascia invariato il risultato.'),T`\Delta U=20(390-270)-500-${D}\cdot60=${delta},\quad P_0=270+\frac{500+${D}\cdot60}{20}=${t84(ps)}`]
  ];
  return {dati,passaggi,indicatori:[['Contribuzione',C,'€'],['Utile operativo',U,'€'],['Sicurezza',S,'%'],['Ordine di kit · effetto',delta,'€']],lettura:'La linea A '+(U===0?'pareggia':U>0?'guadagna '+euro(U):'perde '+euro(-U))+'. Controllo dal margine lordo di '+euro(G)+'. Tolti '+euro(40*Q+6000)+' di costi commerciali, ritrovi '+euro(U)+'. Per i kit, oltre le 40 ore libere ulteriori ore non migliorano questa offerta. Il suo vantaggio massimo è 1900 €.'};
 }

 function calcolo(seconda){
  const [Q,P,a,b,Fp,Fc]=seconda?[80,560,380,20,9500,4900]:[90,620,370,50,10000,5000];
  const C=Q*(P-a-b),U=C-Fp-Fc,G=Q*(P-a)-Fp;
  return {livello:1,tipo:'calcolo',titolo:seconda?'Un mese in collina':'Il lotto per la costa',
   caso:'Velonda vende in un mese tutte le bici che produce. Nessuna scorta iniziale. Il capo reparto include nei costi industriali anche i fissi di produzione. La commissione al negozio è una spesa commerciale.',
   dati:[['Vendite',pezzi(Q)+' a '+euro(P)+' ciascuna'],['Per bici',euro(a)+' di produzione variabile e '+euro(b)+' di commissione'],['Fissi mensili',euro(Fp)+' industriali e '+euro(Fc)+' commerciali']],
   domanda:'Calcola i tre importi mensili in euro. Mantieni il segno anche se uno è negativo.',indizio:'Per il margine lordo segui il reparto nel quale nasce il costo. Per la contribuzione segui il comportamento del costo al variare delle vendite.',
   numeri:[['Margine lordo',G,'€','Includi tutti i fissi industriali nel costo del venduto. Escludi i costi commerciali.'],['Contribuzione totale',C,'€','Anche la commissione cambia con il numero di bici. I fissi restano fuori.'],['Utile operativo',U,'€','Sottrai entrambi i costi fissi dalla contribuzione totale.']],opzioni:[],
   soluzione:[
    ['Costo industriale','Il costo di fabbrica include i fissi di produzione una volta per mese.',T`G=${Q}(${P}-${a})-${Fp}=${G}`],
    ['Costi legati alle unità','Ogni bici contribuisce per '+euro(P-a-b)+' prima dei costi fissi.',T`C=${Q}(${P}-${a}-${b})=${C}`],
    ['Controllo incrociato','Per passare dal lordo all’utile restano da togliere solo le spese commerciali. Le due ricostruzioni coincidono.',T`U=${C}-${Fp}-${Fc}=${G}-${Q}\cdot${b}-${Fc}=${U}`]],
   difesa:'Che cosa succederebbe se sparissero le commissioni mantenendo invariate le vendite?',
   modello:seconda?'Risparmieresti 1600 € e raggiungeresti il pareggio. Il lordo industriale resterebbe identico. Senza l’incentivo, però, anche una bici venduta in meno riporterebbe il conto in perdita.':'L’utile salirebbe di 4500 € a 7500 €. Il margine lordo resterebbe identico. Se i negozi reagissero ritirando il modello, andrebbe stimata anche la contribuzione persa.'};
 }
 function scelta(seconda){
  const stato=seconda?'Velonda paga una quota fissa per il laboratorio di verniciatura. Dal mese prossimo la quota scompare e il fornitore chiederà un corrispettivo per ogni bici verniciata.':'Per ogni bici venduta il negozio riceve una commissione. Dal mese prossimo il negozio riceverà soltanto un compenso fisso mensile.';
  return {livello:1,tipo:'scelta',titolo:seconda?'Il contratto del verniciatore':'Il nuovo accordo con la rete',
   caso:stato+' Il totale della fattura resta uguale al volume previsto. Il prezzo finale e ogni altra voce rimangono invariati.',
   dati:[['Previsione mensile',seconda?'240 bici':'150 bici'],['Variazione da esaminare',seconda?'Una bici in meno':'Una bici in più']],
   domanda:'Rispetto al vecchio accordo, come cambiano il risultato operativo al volume previsto e il contributo di una singola bici?',
   indizio:'Confronta prima la fattura per l’intero piano di vendita. Poi verifica quale contratto modifica il costo di una sola bici.',
   numeri:[],opzioni:[
    [seconda?'Stesso utile previsto, contributo unitario inferiore.':'Stesso utile previsto, contributo unitario superiore.','A volume previsto la spesa complessiva coincide. Ogni vendita sposta invece una spesa variabile diversa.'],
    ['Stesso utile previsto, stesso contributo unitario.','Due contratti possono costare uguale soltanto al volume previsto. Controlla se paghi un importo anche sull’ultima unità.'],
    [seconda?'Più utile previsto, contributo unitario superiore.':'Meno utile previsto, contributo unitario inferiore.','Hai conteggiato il cambiamento dei costi fissi senza compensarlo con l’effetto opposto sui costi variabili al volume previsto.']],
   soluzione:[
    ['Utile al volume previsto',seconda?'La quota fissa eliminata equivale esattamente al nuovo compenso complessivo sulle 240 bici.':'Il compenso fisso equivale alla somma delle commissioni che Velonda avrebbe riconosciuto sulle 150 bici.',T`\Delta U=0`],
    ['Effetto della vendita',seconda?'Con un costo unitario maggiore la bici persa riduce l’utile di meno. La mancata verniciatura consente ora un risparmio.':'Una bici in più lascia l’intero importo della vecchia commissione in aggiunta al precedente margine unitario.',T`m=P-v`]],
   difesa:'Per quale andamento dei volumi il nuovo contratto sarebbe preferibile?',
   modello:seconda?'Con volumi sotto le 240 bici il costo ora variabile scende. Sopra questa quantità converrebbe il vecchio fisso, finché la capacità basta e il prezzo per pezzo resta costante.':'Sopra le 150 bici la spesa fissa evita ulteriori commissioni. Sotto tale volume il compenso pesa comunque sul conto. La conclusione richiede che il diverso incentivo non modifichi le vendite.'};
 }
 function errore(seconda){
  const [Q,P,v,F,g,K]=seconda?[100,460,300,14400,10,2100]:[90,420,300,9000,-10,0];
  const C=Q*(P-v),U=C-F,L=C/U,newQ=Q*(100+g)/100,newU=newQ*(P-v)-F-K;
  return {livello:2,tipo:'errore',titolo:seconda?'Un turno da autorizzare':'Il mese delle disdette',
   caso:seconda?'Il responsabile prevede un raddoppio dell’utile. Ha applicato la leva attuale all’aumento degli ordini. Dalla bici numero 106 in poi serve un turno aggiuntivo, con canone unico per il mese.':'Il direttore scrive che con il 10% di vendite in meno anche l’utile scenderà del 10%. Ha previsto un risparmio proporzionale su tutte le voci di costo. Il canone non è rinegoziabile.',
   dati:[['Base mensile',pezzi(Q)+' a '+euro(P)+' ciascuna'],['Costo variabile per bici',euro(v)],['Fissi iniziali al mese',euro(F)],['Nuovo piano',seconda?'+10% di pezzi, turno extra a 2100 €':'−10% di pezzi, stessi fissi'],['Ipotesi','Prezzi e costi variabili unitari invariati. Tutta la produzione è venduta.']],
   domanda:'Calcola la leva al volume iniziale, il nuovo utile operativo e la variazione percentuale rispetto all’utile iniziale. Qual è il difetto della previsione?',
   indizio:'Scrivi i due conti economici da zero. Confronta in particolare gli importi fissi totali.',
   numeri:[['Leva iniziale',L,'volte','Dividi la contribuzione totale iniziale per l’utile iniziale.'],['Nuovo utile operativo',newU,'€','Prima fissa il nuovo numero di pezzi. Controlla poi se scatta il turno.'],['Variazione dell’utile',100*(newU-U)/U,'%','Usa la variazione in euro e dividila per l’utile precedente. Un calo ha segno negativo.']],
   opzioni:[
    [seconda?'La leva iniziale trascura il nuovo canone.':'La previsione riduce anche i fissi.','La contribuzione segue i pezzi a prezzo invariato. Occorre poi sottrarre i costi fissi effettivamente dovuti.'],
    [seconda?'La vendita aggiuntiva erode il prezzo unitario.':'Vanno ridotti soltanto i ricavi mensili.','Il prezzo e il costo variabile per pezzo sono dati. Cambiano sia i ricavi totali sia i costi variabili totali.'],
    [seconda?'Il turno va imputato per ogni bici oltre soglia.':'Il canone mensile si moltiplica per i pezzi.','Un costo del mese va contato una volta sola. La soglia può attivare un nuovo costo mensile.']],
   soluzione:[
    ['Punto di partenza','Utile iniziale di '+euro(U)+'. La contribuzione di '+euro(C)+' è '+L+' volte tale importo.',T`L=\frac{${Q}(${P}-${v})}{${Q}(${P}-${v})-${F}}=${L}`],
    ['Nuovo volume',seconda?'Con 110 pezzi superi il limite di 105. Il turno scatta una volta.':'Il minor numero di vendite lascia intatto il canone.',T`Q'=${Q}\left(1+\frac{${par84(g)}}{100}\right)=${newQ}`],
    ['Risultato rivisto','Parti dalle bici effettivamente vendute e sottrai i fissi dovuti nel nuovo scenario.',T`U'=${newQ}(${P}-${v})-${F}-${K}=${newU}`],
    ['Verifica',seconda?'Le vendite crescono, ma la contribuzione delle bici aggiuntive non assorbe il nuovo costo.':'La diminuzione percentuale dell’utile è sei volte quella delle unità.',T`100\frac{\Delta U}{U}=100\frac{${newU}-${U}}{${U}}=${t84(100*(newU-U)/U)}`]],
   difesa:'Quale ipotesi cambieresti per rendere credibile la previsione iniziale?',
   modello:seconda?'Se una riorganizzazione consentisse di produrre le dieci bici in più senza costi aggiuntivi oltre ai variabili, la contribuzione salirebbe di 1600 € e l’utile raddoppierebbe davvero. Verificherei ore e sicurezza.':'Un contratto che facesse calare tutte le spese del 10% insieme al volume renderebbe corretta la previsione. Qui servirebbero 900 € di risparmio anche sul canone.'};
 }

 const inversi=[
  {livello:2,tipo:'inverso',titolo:'Quante prenotazioni chiedere?',
   caso:'Un grossista prenoterà le bici se Velonda indicherà oggi un minimo mensile. Il prezzo è concordato e non ci sono altri clienti per questa linea. I costi fissi mensili sono gli stessi fino a 140 bici.',
   dati:[['Per bici','585 € di ricavo e 410 € variabili'],['Fissi','15700 € al mese'],['Utile operativo desiderato','3000 € al mese']],
   domanda:'Trova il minimo numero intero di bici da vendere per raggiungere l’obiettivo. Calcola poi il margine di sicurezza percentuale a quel volume rispetto al pareggio teorico.',
   indizio:'Per il minimo devi coprire anche l’utile desiderato. Per la sicurezza la soglia è invece l’utile nullo.',
   numeri:[['Minimo contrattuale',107,'bici','Arrotonda il fabbisogno all’intera bici successiva.'],['Margine di sicurezza',100*(107*175-15700)/(107*175),'%','Usa il pareggio senza arrotondarlo e dividi la distanza per le unità della prenotazione minima.']],opzioni:[],
   soluzione:[
    ['Obiettivo','Servono 18700 € di contribuzione. Ogni bici ne dà 175.',T`Q_T=\left\lceil\frac{15700+3000}{585-410}\right\rceil=107`],
    ['Una bici fa la differenza','Con 106 bici mancano 150 €. La vendita successiva lascia un utile di 3025 €.',T`U_{106}=106(585-410)-15700=2850,\quad U_{107}=107(585-410)-15700=3025`],
    ['Rischio di perdita','Il margine di sicurezza riguarda le vendite che puoi perdere prima del pareggio. Su pezzi indivisibili puoi perderne 17, arrivando a 90.',T`100S=100\frac{107-\frac{15700}{585-410}}{107}${ratio(100*3025,107*175)}`]],
   difesa:'Il grossista può cancellare una bici mantenendo l’utile obiettivo?',
   modello:'Una cancellazione porta l’utile a 2850 €, sotto l’obiettivo benché resti positivo. Se il grossista riconoscesse una penale netta di almeno 150 €, l’obiettivo sarebbe ancora raggiungibile.'},
  {livello:2,tipo:'inverso',titolo:'Che prezzo proporre al consorzio?',
   caso:'Un consorzio ordina l’intera produzione mensile, che non può aumentare. Il prezzo unico va indicato al centesimo. Un revisore chiede che la proposta garantisca almeno l’utile richiesto anche dopo l’arrotondamento.',
   dati:[['Capacità impegnata','135 bici'],['Costi','315 € variabili per bici e 17200 € fissi mensili'],['Utile operativo minimo','2802 € nel mese']],
   domanda:'Qual è il prezzo unitario minimo fatturabile? Calcola anche l’utile operativo effettivo a quel prezzo.',
   indizio:'Isola il prezzo incognito. Se il prezzo arrotondato per difetto lascia l’utile sotto l’obiettivo, aggiungi un centesimo.',
   numeri:[['Quotazione minima',463.17,'€/bici','Distribuisci fissi e utile su tutti i pezzi, poi aggiungi il costo variabile unitario.'],['Utile effettivo',2802.95,'€','Moltiplica usando il prezzo realmente fatturabile. Il risultato può superare leggermente la soglia.']],opzioni:[],
   soluzione:[
    ['Prezzo teorico','Per ogni bici devi recuperare il costo variabile e una quota del fabbisogno mensile.',T`P_T=315+\frac{17200+2802}{135}\approx463{,}16296`],
    ['Scelta in centesimi','Il primo prezzo che copre il vincolo è 463,17 € per bici. Arrotondi verso l’alto in centesimi, poi torni in euro.',T`P=\frac{\left\lceil100\left(315+\frac{17200+2802}{135}\right)\right\rceil}{100}=463{,}17`],
    ['Controllo del minimo','Un centesimo in meno per bici toglierebbe 1,35 € nel mese e porterebbe il risultato a 2801,60 €.',T`U=135(463{,}17-315)-17200=2802{,}95`]],
   difesa:'Quale rischio rimane se il consorzio può ridurre le consegne?',
   modello:'La quotazione recupera fissi e utile su 135 bici. La perdita di una sola bici cancella 148,17 € di contribuzione. Chiederei un impegno minimo di acquisto o una compensazione se il consorzio ritira meno pezzi.'}
 ];
 function confronto(seconda){
  const [Q,P,vA,vB,FA,FB]=seconda?[200,610,340,420,24400,12400]:[150,550,300,370,21800,12000];
  const q=Q*0.8,A=q*(P-vA)-FA,B=q*(P-vB)-FB,X=(FA-FB)/(vB-vA);
  const a=Q*(P-vA)-FA,b=Q*(P-vB)-FB;
  return {livello:3,tipo:'confronto',titolo:seconda?'Gara per la consegna invernale':'Il contratto delle flotte',
   caso:'Sei nel comitato di Velonda. Devi scegliere per un mese tra due linee in affitto. A ha più automazione, B usa lavorazioni esterne. Il responsabile che ha negoziato A riceverà un premio se verrà scelta. Chiede di esporre soltanto il piano base. Il comitato vuole massimizzare l’utile nella prova di tenuta con domanda ridotta del 20%.',
   dati:[['Piano base',pezzi(Q)+' a '+euro(P)+' ciascuna'],['Linea A',euro(FA)+' fissi e '+euro(vA)+' variabili per bici'],['Linea B',euro(FB)+' fissi e '+euro(vB)+' variabili per bici'],['Capacità','250 bici per linea. Nessun costo di passaggio. Prezzi unitari immutati.'],['Studio tecnico comune','2300 € già pagati e spesati nel mese scorso, senza rimborso.']],
   domanda:'Quante vendite mensili rendono equivalenti le linee? Calcola l’utile di entrambe nella prova di tenuta. Quale proposta presenteresti al comitato?',
   indizio:'La differenza dei ricavi è zero a qualsiasi volume comune. Confronta il risparmio per pezzo con i maggiori fissi e usa poi il volume ridotto.',
   numeri:[['Quantità di indifferenza',X,'bici','Dividi la differenza di fissi per il risparmio unitario di A.'],['Utile di A dopo il calo',A,'€','Riduci il numero di bici e lascia invariato il prezzo.'],['Utile di B dopo il calo',B,'€','Applica i costi della linea esterna soltanto al volume effettivamente venduto. Escludi lo studio già spesato.']],
   opzioni:[
    [seconda?'Propongo A, documento entrambi gli scenari e segnalo il premio.':'Propongo B, documento entrambi gli scenari e segnalo il premio.','È il risultato migliore con la domanda ridotta. Rendere esplicito l’incentivo permette di chiedere una verifica indipendente.'],
    [seconda?'Propongo B per i minori fissi e segnalo entrambi gli scenari.':'Propongo A per i minori variabili e segnalo entrambi gli scenari.','Guardare una sola voce di costo trascura l’altra componente. Serve il confronto dei due utili al volume richiesto.'],
    ['Propongo A sulla sola previsione base e rinvio l’esame del premio.','Un risultato favorevole al piano base non giustifica l’omissione della prova richiesta o dell’incentivo.']],
   soluzione:[
    ['Volume di indifferenza','Risparmi '+euro(vB-vA)+' per bici su A. Servono '+pezzi(X)+' per compensarne i maggiori costi fissi.',T`Q_x=\frac{${FA}-${FB}}{${vB}-${vA}}=${X}`],
    ['Scenario di partenza','Lo studio comune ha già inciso sul mese scorso. Nel piano base A produce '+euro(a)+' e B produce '+euro(b)+'.',T`U_A=${Q}(${P}-${vA})-${FA}=${a},\quad U_B=${Q}(${P}-${vB})-${FB}=${b}`],
    ['Il calo richiesto','Il prezzo resta fermo. Riduci le quantità del 20% per entrambi i piani.',T`Q'=${Q}\left(1-\frac{20}{100}\right)=${q}`],
    ['Verifica della scelta','La linea '+(A>B?'A':'B')+' prevale per '+euro(Math.abs(A-B))+'. Il risultato è coerente con la posizione delle vendite rispetto alla soglia.',T`U'_A=${q}(${P}-${vA})-${FA}=${A},\quad U'_B=${q}(${P}-${vB})-${FB}=${B}`]],
   difesa:'Difendi la scelta con una cifra, indica quale volume cambierebbe la raccomandazione e come tuteleresti il comitato.',
   modello:(seconda?'Con 160 biciclette A lascia 800 € più di B. Sotto 150 vendite preferirei B.':'Con 120 biciclette B lascia 1400 € più di A. Oltre 140 vendite preferirei A.')+' Farei controllare le stime da chi è estraneo al premio e mostrerei anche la previsione scartata. Un diverso prezzo di vendita tra le linee richiederebbe di ricalcolare la soglia.'};
 }

 function decisione(seconda){
  const [N,h,H,v,p,K]=seconda?[32,4,68,310,415,800]:[30,3,64,280,360,900];
  const D=N*h-H,cost=D*50,delta=N*(p-v)-K-cost;
  return {livello:3,tipo:'decisione',titolo:seconda?'Un’offerta per i rifugi':'La gara dei corrieri',
   caso:'Dirigi il reparto batterie di Velonda. Un nuovo cliente propone un ordine indivisibile, con consegna questo mese. Solo il collaudo ha capacità limitata. Il resto delle ore necessarie si può ottenere sospendendo ordini ordinari revocabili, senza penali. Ogni unità sospesa è una vendita persa. Il venditore ha promesso al cliente che le ore sarebbero bastate e chiede di evitare tracce scritte del taglio agli altri ordini.',
   dati:[['Ordine speciale',N+' batterie a '+euro(p)+' ciascuna'],['Per batteria speciale',euro(v)+' di costi variabili, '+h+' ore di collaudo'],['Collaudo',H+' ore libere. Ogni batteria ordinaria occupa due ore e dà 100 € di contribuzione. La domanda ordinaria copre tutte le ore già prenotate.'],['Costi fissi',euro(K)+' di attrezzaggio soltanto se si accetta. Affitto mensile di 3400 € identico in entrambi i casi.'],['Orizzonte','Ignora effetti successivi al mese per il conto numerico. La procedura impone di registrare gli ordini sacrificati e informare i clienti prima della conferma.']],
   domanda:'Quante ore sottrai alla produzione ordinaria? Calcola la contribuzione persa come valore positivo, la variazione dell’utile e il prezzo teorico di indifferenza per batteria. Quale parere invii?',
   indizio:'Sottrai prima le ore libere. Per quelle mancanti ricava quanto lascia una batteria ordinaria per ogni ora di collaudo. Controlla se pagheresti comunque l’affitto.',
   numeri:[['Ore sottratte',D,'ore','Moltiplica ore per batteria e pezzi, poi sottrai la capacità libera.'],['Contribuzione persa',cost,'€','In due ore produci una batteria ordinaria. Moltiplica le unità mancanti per 100 €.'],['Effetto sull’utile',delta,'€','Sottrai dal contributo dell’ordine la preparazione e il margine sacrificato. L’affitto rimane invariato.'],['Prezzo di indifferenza',v+(K+cost)/N,'€/batteria','Distribuisci tutti i costi incrementali e la contribuzione perduta sulle batterie speciali. Il valore è teorico, arrotondato a due decimali.']],
   opzioni:[
    [seconda?'Rinegozio il prezzo e registro gli ordini che perderebbero il posto.':'Propongo di accettare dopo aver registrato e comunicato i tagli.','La decisione usa tutti gli effetti incrementali e conserva una traccia verificabile dell’impatto sugli altri clienti.'],
    [seconda?'Accetto dopo aver documentato il solo costo di attrezzaggio.':'Rifiuto dopo aver aggiunto l’intero canone del reparto al preventivo.',seconda?'La preparazione è solo uno dei sacrifici. Mancano le vendite perdute e la comunicazione agli altri clienti.':'Il contratto di locazione impone lo stesso canone sia accettando sia rifiutando.'],
    ['Confermo subito e descrivo il taglio come capacità inizialmente libera.','Trattare ore già impegnate come libere nasconde una rinuncia economica e viola la procedura del caso.']],
   soluzione:[
    ['Capacità disponibile','Il fabbisogno supera le ore libere. Rinunci a '+(D/2)+' batterie ordinarie.',T`D=\max(0,${N}\cdot${h}-${H})=${D}`],
    ['Costo opportunità','Ogni ora sacrificata costa 50 € di contribuzione. Il canone resta lo stesso nei due futuri.',T`Dr=${D}\cdot\frac{100}{2}=${cost}`],
    ['Variazione mensile','La commessa '+(delta>0?'aggiunge ':'toglie ')+euro(Math.abs(delta))+' all’utile dopo attrezzaggio e rinunce.',T`\Delta U=${N}(${p}-${v})-${K}-${D}\cdot\frac{100}{2}=${delta}`],
    ['Soglia di prezzo',seconda?'La proposta è sotto soglia. A 428,75 € per batteria si avrebbe indifferenza nel mese.':'La proposta supera la soglia teorica. Per evitare perdite con quotazioni al centesimo servono almeno 353,34 €.',T`P_0=${v}+\frac{${K}+${D}\cdot\frac{100}{2}}{${N}}${ratio(N*v+K+cost,N)}`]],
   difesa:'Giustifica il tuo parere al direttore indicando un elemento capace di invertirlo. Come rispondi alla pressione del venditore?',
   modello:(seconda?'Perdiamo 440 €. Se fossero disponibili altre dieci ore davvero gratuite, il margine perso si ridurrebbe di 500 € e l’ordine aggiungerebbe 60 €.':'Restano 200 €. Se la perdita futura attesa sugli altri clienti valesse più di 200 € di oggi, rifiuterei o chiederei un prezzo superiore.')+' Conserverei il piano di collaudo originale e la versione modificata. Segnalerei la pressione al responsabile e chiederei conferma documentata delle comunicazioni prima di impegnare l’azienda.'};
 }
 return {
  id:'fabbrica',code:'Fi1',titolo:'Quante bici prima di guadagnare?',tema:'Margine di contribuzione',
  chiavi:['studio-Fi1-1','aula-Fi1-2','aula-Fi1-6','az-2-03','az-2-04'],
  obiettivo:'Ricostruire il margine di contribuzione, stimare quanto utile si perde al calare degli ordini e decidere se destinare ore di lavoro a una nuova commessa.',
  pre:'Un dato unitario riguarda una bici. Un importo totale riguarda il mese. Per passare da una quota a una percentuale moltiplica per cento. Qui g indica la variazione percentuale delle quantità. Per esempio, un calo del 10% si scrive g uguale a −10.',
  previsione:'Velonda vende 120 bici al mese. Ogni bici lascia 180 € dopo le spese legate alla vendita. L’officina e gli uffici costano 18000 € al mese. Se gli ordini scendono del 10%, di quanto pensi che scenderà l’utile? L’azienda ha debiti pari a zero.',
  intuizione:'Quando perdi una vendita puoi risparmiare un telaio, ma devi ancora pagare l’affitto. Le bici vendute oltre la soglia che copre i fissi generano tutto l’utile. Se quel gruppo è piccolo, basta perdere pochi clienti per cancellarne una parte grande. Nell’esempio il calo percentuale dell’utile è sei volte quello dei pezzi.',
  passi,
  limite:'Il modello lineare vale nell’intervallo di attività (relevant range) in cui il prezzo, il costo unitario variabile e i fissi totali restano stabili. Con più modelli di bici serve una composizione costante delle vendite o un conto distinto per prodotto. Se il margine unitario è nullo o negativo e i fissi sono positivi, aumentare i volumi non porta al pareggio. Una perdita da sola non impone la chiusura. Confronta la contribuzione che perderesti fermandoti con le sole spese che riusciresti a evitare.',
  esempio:{Q:120,P:450,H:10},leve:[['Q','Bici vendute nel mese',60,180,10,'bici'],['P','Prezzo della bici',390,510,20,'€/bici'],['H','Ore libere nel reparto accessori',0,50,2,'ore']],
  esperimento:'A prezzo invariato porta le vendite a 100 bici e poi a 90. Osserva il margine di sicurezza e cerca il punto in cui la leva smette di essere definita. Nel reparto accessori, separato dalla linea bici, passa da dieci a otto ore libere e poi a sei. In quale passaggio cambia la scelta?',
  simula,prove:[calcolo(false),calcolo(true),scelta(false),scelta(true),errore(false),errore(true),...inversi,confronto(false),confronto(true),decisione(false),decisione(true)]
 };
})());

