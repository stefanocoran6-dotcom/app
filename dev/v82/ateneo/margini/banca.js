moduli86.push((()=>{
 const M='mln €',P='%',PP='punti %',T=tex84,n=n84,t=t84,p=par84;
 const mon=x=>n(x)+' mln €',pct=x=>n(x)+'%',pb=x=>n(x)+' punti base';
 const rounded=x=>Math.abs(x*100-Math.round(x*100))<1e-8?'='+t(x,2):T`\approx ${t(x,2)}`;
 const tassi='I tassi sono annui, in forma decimale nelle formule. Salvo diversa indicazione, i saldi sono costanti per dodici mesi e gli interessi semplici. Gli importi sono in milioni di euro.';
 const stress='Lo shock è immediato e dura un anno. I saldi in milioni di euro restano costanti, i mesi hanno uguale durata. Il prestito si adegua integralmente dopo i mesi indicati, il debito interbancario subito e per intero. I depositi reagiscono subito con la quota indicata. Le altre poste sono fisse. Nessuna copertura.';
 const alfa=m=>(12-m)/12;
 const peso=(a,m,b,d,beta)=>a*alfa(m)-b-d*beta/100;
 const effetti=(a,m,b,d,beta,h)=>peso(a,m,b,d,beta)*h/10000;
 const calcoloImpatto=(a,m,b,d,beta,h)=>T`\left(${a}\cdot\frac{12-${m}}{12}-${b}-${d}\cdot ${t(beta/100)}\right)\cdot\frac{${p(h)}}{10\,000}`;
 const conf=(a,m,b,d,beta)=>mon(a)+' di prestiti con attesa di '+m+' mesi, '+mon(b)+' di debito interbancario, '+mon(d)+' di depositi con trasmissione al '+pct(beta)+'.';
 const simula=({h,m,beta})=>{
   const g=peso(320,m,80,400,beta),dn=effetti(320,m,80,400,beta,h),dA=320*alfa(m)*h/10000,dL=(80+400*beta/100)*h/10000;
   const k=(320*alfa(m)-80)/400,nii=22+dn, nim=nii/6;
   const lettura=Math.abs(dn)<1e-9?(h===0?'Con shock nullo il margine resta quello iniziale, qualunque sia il calendario.':'Ricavi e costi cambiano dello stesso importo. Il margine resta fermo su questo orizzonte.'):(dn>0?'Il margine aumenta di ':'Il margine diminuisce di ')+mon(Math.abs(dn))+'. '+(h>0?(dn>0?'Il maggior ricavo supera il maggior costo.':'Il rincaro della raccolta supera i ricavi aggiuntivi.'):(dn>0?'Il risparmio sulla raccolta supera i ricavi persi.':'Sui prestiti si perde più di quanto si risparmia sulla raccolta.'));
   return {
    dati:[['Impieghi','600 mln € al 5% di partenza. Dei 600, 280 restano fissi e 320 si aggiornano dopo '+m+' mesi.'],
     ['Fonti','400 mln € di depositi all’1,5%, 80 mln € presi in prestito da un’altra banca al 2,5%, 120 mln € di patrimonio.'],
     ['Scenario','Variazione di '+pb(h)+', trasmessa ai depositi per il '+pct(beta)+'. '+stress+' Nessun minimo sui tassi.']],
    passaggi:[
     ['Attivi medi e interessi','Il saldo fruttifero è 600 in entrambi i semestri. Ogni 100 euro di prestiti producono 5 euro all’anno.',T`\bar A=\frac{600+600}{2}=600,\quad I_A=600\cdot0{,}05=30`],
     ['Il prezzo della raccolta','I depositi costano 6 milioni e il finanziamento interbancario 2. Il capitale dei soci non comporta interessi contrattuali.',T`I_L=400\cdot0{,}015+80\cdot0{,}025=8`],
     ['Margine in euro e per cento','Prima dello shock restano 22 milioni, circa 3,67 euro per ogni 100 di attivi fruttiferi medi.',T`NII_0=30-8=22,\quad NIM_0=100\cdot\frac{30-8}{600}\approx3{,}67\%`],
     ['Il confronto tra tassi','Distribuisci il costo sugli effettivi 480 milioni di debito oneroso. Il differenziale è di 3,33 punti. Il NIM è maggiore perché i 600 di attività richiedono solo 480 di raccolta onerosa.',T`S=100\left(\frac{30}{600}-\frac{8}{400+80}\right)\approx3{,}33`],
     ['Quanto cambia il ricavo','I 280 milioni a tasso fisso continuano a produrre interessi. La loro variazione è zero. Sui 320 variabili il nuovo tasso vale per '+(12-m)+' mesi.',T`\Delta I_A=320\cdot\frac{12-${m}}{12}\cdot\frac{${p(h)}}{10\,000}=${t(dA)}`],
     ['Quanto cambia la spesa','Per i depositi il movimento è di '+pb(h*beta/100)+'. Il costo del debito verso l’altra banca segue il movimento intero.',T`\Delta I_L=(80+400\cdot ${t(beta/100)})\cdot\frac{${p(h)}}{10\,000}=${t(dL)}`],
     ['La differenza fra i due effetti','L’esposizione ponderata è di '+mon(g)+'. Sottrai la variazione della spesa, con il suo segno.',T`\Delta NII=${calcoloImpatto(320,m,80,400,beta,h)}=${t(dn)}`],
     ['Il conto dopo dodici mesi','Il totale fruttifero resta pari a 600. Controlla se il numero in percentuale si sposta nello stesso verso del margine in euro.',T`NII_1=22+${p(dn)}=${t(nii)},\quad NIM_1=100\cdot\frac{22+${p(dn)}}{600}${rounded(nim)}\%`],
     ['Quanto rialzo si può trasferire?','Per uno shock positivo, la quota che mantiene invariato il margine è '+pct(100*k)+'. '+(k<0?'Il risultato è fuori dall’intervallo dei cursori. Anche congelando i depositi, la revisione del debito costa troppo.':'Una quota più alta riduce il margine rispetto alla base. Per uno shock negativo senza vincoli il verso si inverte.'),T`100\beta^*=100\cdot\frac{320\cdot\frac{12-${m}}{12}-80}{400}=${t(100*k)}\%`]
    ],
    indicatori:[['Variazione del margine',dn,M],['Margine annuo',nii,M],['NIM annuo',nim,P]],
    lettura:lettura+' Per controllare, ricostruisci i due totali dopo lo shock. I ricavi di '+mon(30+dA)+' meno i costi di '+mon(8+dL)+' lasciano '+mon(nii)+'.'
   };
 };
 const diretto=(nome,a1,a2,ia,d,r,b,c)=>{
   const a=(a1+a2)/2,il=(d*r+b*c)/100,nii=ia-il,nim=100*nii/a;
   return {livello:1,tipo:'calcolo',titolo:'Il bilancio di '+nome,
    caso:'Nel primo semestre e nel secondo, di pari durata, '+nome+' mantiene saldi fruttiferi diversi. Il rendiconto fornisce già gli interessi attivi maturati nell’intero anno. La raccolta indicata resta costante e non ci sono altri interessi passivi.',
    dati:[['Attivi fruttiferi','Primo semestre '+mon(a1)+', secondo '+mon(a2)],['Interessi attivi annui',mon(ia)],['Depositi',mon(d)+' al '+pct(r)+' annuo'],['Debito interbancario',mon(b)+' al '+pct(c)+' annuo'],['NIM annuo del concorrente','3,50%']],
    domanda:'Ricostruisci il margine di interesse annuo e il NIM di '+nome+'.',
    indizio:'Quale importo è già un flusso annuo? Quali sono invece capitali da moltiplicare per i rispettivi tassi?',
    numeri:[['Margine annuo',nii,M,'Sottrai sia il costo dei depositi sia quello dei fondi presi a prestito.'],['NIM',nim,P,'I due saldi fruttiferi sono rimasti in essere per metà anno ciascuno.']],opzioni:[],
    soluzione:[['Esposizione media','I due semestri pesano allo stesso modo.',T`\bar A=\frac{${a1}+${a2}}{2}=${a}`],
    ['Costo della raccolta','Applica i due tassi ai rispettivi debiti per un anno.',T`I_L=${d}\cdot ${t(r/100)}+${b}\cdot ${t(c/100)}=${t(il)}`],
    ['Il margine in valore','Per ogni milione di costo in più resta un milione di margine in meno.',T`NII=${ia}-(${d}\cdot ${t(r/100)}+${b}\cdot ${t(c/100)})=${t(nii)}`],
    ['Il rapporto','Il NIM è inferiore al rendimento lordo perché la raccolta costa.',T`NIM=100\cdot\frac{${ia}-(${d}\cdot ${t(r/100)}+${b}\cdot ${t(c/100)})}{(${a1}+${a2})/2}${rounded(nim)}\%`]],
    difesa:'Chi trattiene più interessi ogni 100 euro impiegati? Puoi concludere che abbia un utile maggiore?',
    modello:nome+(nim>3.5?' supera':' non raggiunge')+' il 3,50% del concorrente. Per confrontare gli utili servono anche volumi, commissioni, costi e perdite su crediti. Crediti rischiosi possono rendere di più ma perdere anche più capitale.'};
 };
 const versa=riceve=>({
   livello:1,tipo:'scelta',titolo:riceve?'La tesoreria cerca fondi':'La tesoreria ha cassa disponibile',
   caso:riceve?'Banca Diga riceve fondi da una seconda banca, deve restituirli e si impegna a pagarle un interesse.':'Banca Diga trasferisce fondi a una seconda banca, che dovrà restituirli e pagarle un interesse.',
   dati:[['Scadenza',riceve?'Nove mesi':'Sei mesi'],['Revisione del contratto','Immediata e integrale'],['Scenario',riceve?'Rialzo di 75 punti base':'Rialzo di 50 punti base'],['Resto del bilancio','Tassi fissi e saldi invariati. Nessun minimo sui tassi.']],
   domanda:'Come classifichi il contratto fra le due banche e come cambia il margine di Diga finché resta in essere?',
   indizio:'Chi ha diritto a ricevere indietro il capitale? Distingui il contratto dalla cassa che si muove il primo giorno.',
   numeri:[],opzioni:riceve?[
    ['Passività, il margine diminuisce.','Il debito è di Diga e la revisione aumenta gli interessi passivi.'],
    ['Attività, il margine aumenta.','Entra liquidità, ma il contratto impone a Diga di restituirla con interessi.'],
    ['Passività, il margine aumenta.','Hai individuato il debitore. Se il tasso sale, però, aumenta il suo costo.']]:[
    ['Attività, il margine aumenta.','Diga ha un credito e il nuovo tasso le dà maggiori interessi attivi.'],
    ['Passività, il margine diminuisce.','La liquidità uscita è stata scambiata con un credito verso l’altra banca.'],
    ['Attività, il margine diminuisce.','Un tasso superiore fa salire i ricavi del prestatore. Il costo aggiuntivo ricade sul debitore.']],
   soluzione:[['Segui la promessa',riceve?'Diga è debitrice. Il capitale ricevuto entra nella cassa e crea un debito dello stesso importo. L’aumento del costo di quel debito comprime il margine.':'Diga è creditrice. La cassa prestata diventa un credito. Il rialzo del tasso aumenta gli interessi che le spettano e quindi il margine.','']],
   difesa:'Che cosa cambierebbe con un contratto a tasso fisso fino alla scadenza?',
   modello:'La posizione di Diga resterebbe '+(riceve?'una passività':'un’attività')+'. Prima della scadenza gli interessi sul contratto resterebbero invariati. Il tasso di mercato conterebbe per una nuova operazione al rinnovo.'
 });
 const errore=(a,l,ia,il,altre)=>{
  const nim=100*(ia-il)/a,s=100*(ia/a-il/l),alto=nim>s;
  return {livello:2,tipo:'errore',titolo:alto?'Una percentuale nel comunicato':'Le note alla presentazione',
   caso:'Un analista scrive «Il NIM della banca coincide con la differenza tra rendimento degli attivi e costo del debito». Tutti gli importi sono annui per i flussi e medi per le consistenze. Il resto delle fonti è patrimonio netto.',
   dati:[['Attivi fruttiferi',mon(a)],['Altre attività prive di interessi',mon(altre)],['Passività onerose',mon(l)],['Interessi attivi',mon(ia)],['Interessi passivi',mon(il)]],
   domanda:'Calcola il differenziale tra i due tassi e il NIM. Qual è l’effetto dell’errore sul NIM comunicato?',
   indizio:'Confronta i due denominatori ai quali è rapportato lo stesso costo in euro.',
   numeri:[['Differenziale',s,PP,'Dividi la spesa per la raccolta onerosa e il ricavo per gli attivi fruttiferi.'],['NIM',nim,P,'Usa una base comune per il flusso netto. Le attività infruttifere sono escluse.']],
   opzioni:[
    [alto?'Lo sottostima.':'Lo sovrastima.',alto?'Distribuendo il costo sulla base più piccola, l’analista lo fa pesare troppo.':'Ripartendo il costo sull’intero debito, l’analista lo fa pesare troppo poco per ogni euro fruttifero.'],
    [alto?'Lo sovrastima.':'Lo sottostima.',alto?'Il patrimonio finanzia parte degli impieghi. A parità di tassi il costo per euro fruttifero è più basso.':'Una parte dei fondi presi a prestito resta infruttifera. Ogni euro fruttifero deve sopportare più costo.'],
    ['Lo riporta esattamente.','Con interessi passivi positivi, l’identità richiede uguali attivi fruttiferi e passività onerose.']],
   soluzione:[['Due basi diverse','Si confrontano ricavi per euro investito e costo per euro preso a prestito.',T`S=100\left(\frac{${ia}}{${a}}-\frac{${il}}{${l}}\right)${rounded(s)}`],
   ['Una base comune','Il margine in euro viene ripartito solo sulle attività fruttifere.',T`NIM=100\cdot\frac{${ia}-${il}}{${a}}${rounded(nim)}\%`],
   ['Correzione in punti percentuali','Il segno della correzione dipende dalla dimensione relativa delle due basi.',T`NIM-S=100\cdot\frac{${t(il)}}{${l}}\left(1-\frac{${l}}{${a}}\right)${rounded(nim-s)}`]],
   difesa:'Come potrebbe annullarsi la differenza, anche con due basi diverse?',
   modello:'Se gli interessi passivi scendessero a zero, entrambi gli indicatori coinciderebbero con il rendimento degli attivi. Occorre mantenere positive le due basi per poterli calcolare.'};
 };
 const inverso=(a,m,b,d,h)=>{
  const k=(a*alfa(m)-b)*100/d,delta=effetti(a,m,b,d,45,h);
  return {livello:2,tipo:'inverso',titolo:m===3?'Il contratto in rinnovo':'La promessa ai depositanti',
   caso:'La banca valuta quale quota del rialzo trasferire ai depositanti. Il comitato vuole evitare che il margine peggiori nei prossimi dodici mesi. '+stress,
   dati:[['Rialzo',pb(h)],['Attività e passività interessate',conf(a,m,b,d,45)],['Quota proposta','45%, modificabile tra 0 e 100%']],
   domanda:'Qual è la quota massima che lascia il margine almeno invariato? Quanto cambierebbe il margine con la proposta del 45%?',
   indizio:'A parità di shock, da quanto guadagni sui prestiti togli prima il maggior costo interbancario. Ciò che rimane può remunerare i depositi.',
   numeri:[['Trasmissione massima',k,P,'Dividi il saldo ponderato disponibile per i depositi e trasformalo in percentuale.'],['Variazione con la proposta',delta,M,'Applica il 45% solo ai depositi. Poi moltiplica l’esposizione netta per la variazione del tasso in decimali.']],
   opzioni:[],soluzione:[
    ['Pareggio','Per un rialzo positivo il costo dei depositi cresce con la quota. Il massimo consentito si ha all’uguaglianza.',T`100\beta^*=100\cdot\frac{${a}\cdot\frac{12-${m}}{12}-${b}}{${d}}=${t(k)}\%`],
    ['Proposta','Il 45% è '+(k>45?'sotto la soglia e lascia un guadagno.':'oltre la soglia e riduce il margine.'),T`\Delta NII=${calcoloImpatto(a,m,b,d,45,h)}=${t(delta)}`]],
   difesa:'Questa soglia sarebbe ancora un massimo se il tasso di riferimento scendesse?',
   modello:'Con un calo e nessun minimo contrattuale, il segno dello shock si inverte. Per proteggere il margine la trasmissione al costo dei depositi dovrebbe raggiungere almeno la soglia. Se i clienti ritirano i fondi, occorre anche stimare il costo di sostituirli.'};
 };
 const confronto=(h,x,y,base)=>{
   const dx=effetti(...x,h),dy=effetti(...y,h),uno=dx>dy;
   return {livello:3,tipo:'confronto',titolo:h>0?'Le due reti dopo il rialzo':'Il taglio e il premio di filiale',
    caso:'Due reti hanno lo stesso margine iniziale e gli stessi attivi fruttiferi medi. L’ufficio premi vuole pubblicare una graduatoria in base al margine annuo dopo lo shock. Suggerisce di ordinare le reti per volume dei prestiti a tasso variabile. '+stress+' Nessun minimo sui tassi.',
    dati:[['Movimento',pb(h)],['Per ciascuna rete',mon(base)+' di margine iniziale annuo e 800 mln € di attivi fruttiferi.'],['Rete Molo',conf(...x)],['Rete Faro',conf(...y)],['Commissioni nette attese','Molo 3 mln €, Faro 5 mln €. Le commissioni restano stabili.']],
    domanda:'Di quanto varia il margine di ciascuna rete nei dodici mesi? Quale conclusione puoi sottoscrivere?',
    indizio:'Applica a ciascuna rete il suo calendario di revisione. Quale voce non rientra tra gli interessi?',
    numeri:[['Variazione Molo',dx,M,'Pesa i prestiti per i mesi al nuovo tasso e i depositi per la loro sensibilità. Mantieni il segno dello shock.'],['Variazione Faro',dy,M,'Il debito interbancario recepisce tutto lo shock. Applica la quota parziale solo ai depositi.']],
    opzioni:[
     [uno?'Molo chiude con il NIM più alto.':'Faro chiude con il NIM più alto.','Il denominatore e il margine iniziale sono uguali. La variazione migliore determina il primato.'],
     [uno?'Faro chiude con il NIM più alto.':'Molo chiude con il NIM più alto.',uno?'Faro ha un volume maggiore di prestiti variabili ma li aggiorna più tardi. Il costo della raccolta cresce subito.':'Il calo dei tassi favorisce la rete in cui si riducono di più gli oneri rispetto ai ricavi. Molo perde ricavi netti.'],
     ['La graduatoria richiede le commissioni.','Le commissioni contribuiscono al risultato complessivo. Il NIM confronta soltanto il flusso netto di interessi con gli attivi fruttiferi medi.']],
    soluzione:[
     ['Rete Molo','Il prestito sensibile si aggiorna per '+(12-x[1])+' mesi.',T`\Delta NII_M=${calcoloImpatto(...x,h)}=${t(dx)}`],
     ['Rete Faro',h<0?'La revisione più tarda limita a '+(12-y[1])+' mesi il calo degli interessi attivi. Gli oneri della raccolta diminuiscono da subito.':'La revisione più tarda lascia solo '+(12-y[1])+' mesi per compensare i costi della raccolta.',T`\Delta NII_F=${calcoloImpatto(...y,h)}=${t(dy)}`],
     ['Controllo su basi uguali','Lo scarto di NIM fra Molo e Faro, in punti base, conserva il segno della differenza tra i due margini finali.',T`10\,000\left(\frac{${base}+${p(dx)}}{800}-\frac{${base}+${p(dy)}}{800}\right)${rounded((dx-dy)*10000/800)}`]],
    difesa:'Il vincitore merita automaticamente il premio? Indica il dato da pubblicare per correttezza e una condizione che ribalterebbe il confronto.',
    modello:'Pubblicherei la graduatoria sul solo NIM con orizzonte, tempi di revisione e quote di trasmissione, separandola dal merito dei responsabili. Lo shock può favorire una rete per contratti firmati anni prima. Se lo shock cambiasse segno, a comportamento identico e senza vincoli, vincerebbe l’altra rete.'};
 };
 const decisione=(a,m,b,d,r,beta,h)=>{
  const grezza=h*beta/100,vera=Math.max(-100*r,grezza),delta=((a*alfa(m)-b)*h-d*vera)/10000;
  const stima=effetti(a,m,b,d,beta,h),sotto=delta<0;
  return {livello:3,tipo:'decisione',titolo:sotto?'La relazione al consiglio':'Un modello da convalidare',
   caso:'Se il margine di interesse scende anche di poco, il mandato interno richiede l’apertura di una revisione delle coperture. Il direttore, premiato per la stabilità del margine, vuole inviare al consiglio la stima lineare senza menzionare il vincolo sui depositi. '+stress+' Solo i depositi hanno un minimo contrattuale dello 0%.',
   dati:[['Shock del tasso di riferimento',pb(h)],['Sensibilità prima di applicare il minimo',conf(a,m,b,d,beta)],['Tassi annui iniziali','Prestiti 4%, debito interbancario 3%, depositi '+pct(r)],['Informazione aggiuntiva','Una nuova piattaforma costa 0,25 mln € annui di servizi.']],
   domanda:'Calcola la variazione del tasso sui depositi in punti base e quella del margine annuo in milioni. Quale proposta rispetta il mandato e consente al consiglio di ricostruire la stima?',
   indizio:'Porta tasso iniziale e variazione nella stessa unità. Confronta il livello finale con il minimo prima di ricalcolare la spesa.',
   numeri:[['Movimento effettivo dei depositi',vera,'punti base','Inserisci la variazione con il segno. Per arrivare a zero puoi perdere al massimo il tasso iniziale.'],['Variazione del margine',delta,M,'La spesa sui depositi diminuisce meno del previsto. Per prestiti e debito interbancario lo shock è pieno.']],
   opzioni:[
    [sotto?'Rettificare, spiegare il limite e aprire la revisione.':'Rettificare, spiegare il limite e non aprire la revisione.','La regola dipende dal segno della variazione corretta. L’informazione sul vincolo è rilevante anche se la soglia non viene superata.'],
    [sotto?'Rettificare, spiegare il limite e non aprire la revisione.':'Rettificare, spiegare il limite e aprire la revisione obbligatoria.',sotto?'La perdita corretta attiva il mandato anche se modesta.':'Il margine corretto aumenta. Un controllo volontario è possibile ma qui non scatta l’obbligo.'],
    ['Inviare la stima lineare e precisare il vincolo a fine anno.','La scelta di copertura avviene oggi. Rimandare la comunicazione può falsare il giudizio sul rischio.']],
   soluzione:[
    ['Proiezione senza vincolo','Questa stima tratta la trasmissione come lineare.',T`\Delta NII_{lin}=${calcoloImpatto(a,m,b,d,beta,h)}=${t(stima)}`],
    ['Il limite contrattuale','Il calo teorico sarebbe di '+pb(-grezza)+'. Il tasso finale è zero. Rispetto alla partenza si perdono solo '+pb(-vera)+'.',T`\Delta h_D=\max(-10\,000\cdot ${t(r/100)},${t(beta/100)}\cdot ${p(h)})=${t(vera)}`],
    ['Decisione sul margine','La piattaforma è una spesa per servizi. Il risparmio di interessi consentito dal minimo è inferiore a quello teorico.',T`\Delta NII=\left(${a}\cdot\frac{12-${m}}{12}-${b}\right)\cdot\frac{${p(h)}}{10\,000}-${d}\cdot\frac{${p(vera)}}{10\,000}=${t(delta)}`]],
   difesa:'Come gestiresti l’incentivo del direttore? Indica una circostanza che cambierebbe la decisione.',
   modello:'Presenterei entrambe le stime, il vincolo contrattuale e il conflitto di interessi a chi convalida il modello. '+(sotto?'Se il minimo fosse assente e i depositanti accettassero tassi negativi, il modello lineare darebbe un aumento. La revisione non scatterebbe.':'Se i depositanti non accettassero alcuna riduzione, verrebbe meno tutto il risparmio sui depositi. Il calo dei ricavi sui prestiti supererebbe il risparmio interbancario e la revisione scatterebbe.')};
 };
 return {id:'banca',code:'Bi2',titolo:'Tassi in rialzo, margine in calo?',tema:'Margine di interesse',
  chiavi:['studio27-II-013.1','studio27-II-013.3','studio27-II-013.5','basi-6-1'],
  obiettivo:'Ricostruire gli interessi netti, distinguerli dal differenziale tra tassi e decidere se la banca è esposta a un rialzo o a un taglio nel prossimo anno.',
  pre:'Segui sempre i conti della banca. Ogni 100 euro prestati al 5% per un anno generano 5 euro di interessi. Se il nuovo tasso resta valido solo tre mesi, conta per tre dodicesimi. Un punto percentuale vale 100 punti base. '+tassi,
  previsione:'Velonda ha ottenuto un prestito che resterà al vecchio tasso per sei mesi. La sua banca si finanzia anche a brevissimo termine. Se i tassi salgono di un punto percentuale, la banca incasserà per forza più interessi netti nei prossimi dodici mesi?',
  intuizione:'Le date di revisione dei tassi sui prestiti stabiliscono quando cambieranno i ricavi. Quelle sui depositi e sugli altri debiti determinano quando varieranno i costi. Anche se il tasso sui prestiti sale quanto il costo dei fondi, sei mesi di ricavi extra possono non compensare un anno di costi più alti.',
  passi:[
   ['Chi deve restituire il denaro?','Per Velonda il prestito è un debito. Per la banca è un credito, quindi un’attività. Il deposito di un cliente e i fondi che la banca prende a prestito da un’altra banca sono passività, perché vanno restituiti. Se invece la banca presta fondi sul mercato interbancario, ha un’attività. Il termine interbancario identifica le controparti. Il verso del prestito determina il segno.',''],
   ['Dal capitale al flusso','Per un capitale C al tasso annuo r, gli interessi semplici I sono proporzionali ai mesi u. Il rimborso del capitale estingue il credito. Solo gli interessi maturati producono ricavo. Se un tasso cambia, separa i mesi al vecchio tasso da quelli al nuovo.',T`I=C\cdot r\cdot\frac{u}{12}`],
   ['Quanto resta in euro','Il margine di interesse (net interest income, NII) sottrae agli interessi attivi I_A gli interessi passivi I_L, espressi come costo positivo. Con depositi D al tasso r_D e debito interbancario B al tasso r_B, entrambi per un anno, calcola i due costi separatamente. Commissioni, rettifiche su crediti e imposte incidono sul risultato complessivo, ma qui sono fuori dal margine.',T`NII=I_A-I_L=I_A-(D r_D+B r_B)`],
   ['Su quale base misurarlo?','Per il margine di interesse percentuale (net interest margin, NIM) usa gli attivi fruttiferi medi (average earning assets). Includi per esempio prestiti e titoli che producono interessi. Escludi gli immobili aziendali. Se il saldo è A₁ per sei mesi e A₂ per altri sei, ciascuno pesa la metà. Se i periodi differiscono, pesa ogni saldo per il tempo effettivo.',T`\bar A=A_1\frac{6}{12}+A_2\frac{6}{12}=\frac{A_1+A_2}{2}`],
   ['Euro per cento euro','Dividendo il flusso netto di un anno per il capitale medio che lo ha generato ottieni una quota. Moltiplicala per cento per esprimerla in percentuale. Un saldo finale molto alto dopo un’espansione a dicembre può far apparire troppo bassa la redditività di tutto l’anno. Lavoriamo senza rettifiche fiscali.',T`NIM=100\cdot\frac{I_A-I_L}{\bar A}`],
   ['Perché il differenziale può essere diverso','Il differenziale dei tassi (net interest spread) S, in punti percentuali, sottrae al rendimento degli impieghi il costo medio della raccolta onerosa. Per quest’ultimo usa il debito medio oneroso L, cioè le fonti su cui si pagano interessi. Il costo può quindi avere una base diversa rispetto al NIM.',T`S=100\left(\frac{I_A}{\bar A}-\frac{I_L}{L}\right)`],
   ['Una verifica algebrica','Sottrai i due indicatori. Il ricavo si cancella. Raccogli il costo per euro di debito. Se gli interessi passivi sono positivi e L è minore degli attivi fruttiferi, quel costo si distribuisce su più euro nel NIM. Il NIM supera così il differenziale. L’ordine si inverte quando il debito oneroso supera gli attivi fruttiferi. Servono due basi positive.',T`NIM-S=100\cdot\frac{I_L}{L}\left(1-\frac{L}{\bar A}\right)`],
   ['Il divario di revisione','Il divario di revisione (repricing gap) confronta attività e passività che aggiornano il tasso nell’orizzonte. Chiamiamo Aᵥ la parte dei prestiti che si aggiorna. Se tutto reagisce subito e per intero per un anno, la variazione del margine è il divario per il movimento di mercato h in punti base diviso per diecimila. Un divario positivo aiuta in un rialzo, uno negativo espone a perdita.',T`\Delta NII=(A_v-B-D)\cdot\frac{h}{10\,000}`],
   ['Correggi il calendario','Se il prestito si adegua dopo m mesi, il nuovo tasso dura per 12 meno m mesi. La quota di trasmissione (pass-through) sui depositi, detta beta dei depositi (deposit beta), misura quanta parte del movimento di mercato arriva al tasso offerto. Una quota del 40% applicata a un rialzo di 100 punti base significa un aumento di 40 punti base. Il debito B si adegua subito e integralmente.',T`\Delta NII=\left(A_v\frac{12-m}{12}-B-D\beta\right)\frac{h}{10\,000}`],
   ['Dal cambiamento al nuovo margine','Il simbolo Δ indica la variazione rispetto allo scenario senza shock. Per passare al livello dopo lo shock sommala al margine di partenza. Per confrontare due NIM in punti base confronta i rapporti in forma decimale e moltiplica la differenza per diecimila.',T`NII_1=NII_0+\Delta NII,\quad NIM_1=100\frac{NII_0+\Delta NII}{\bar A}`],
   ['La quota di pareggio','Con h diverso da zero, trasmissione lineare e D positivo, imponi variazione nulla. Dividi per lo shock e porta la parte dei depositi dall’altro lato. Per un rialzo ottieni la quota massima che non comprime il margine. Per un calo diventa la quota minima. Se la soglia è fuori dai valori ammessi, verifica direttamente gli estremi.',T`\beta^*=\frac{A_v(12-m)/12-B}{D}`],
   ['Quando il tasso non può scendere oltre','Un minimo contrattuale (floor) allo 0% impedisce di trasferire ai depositanti un taglio superiore al tasso iniziale. Scrivi r_D in decimali e il movimento effettivo dei depositi Δh_D in punti base. Prendi il maggiore fra due movimenti negativi, cioè il taglio meno profondo.',T`\Delta h_D=\max(-10\,000\,r_D,\ \beta h)`],
   ['Usa il movimento effettivo','Applica lo shock pieno ai prestiti sensibili e al debito interbancario. Sottrai la variazione effettiva del costo dei depositi. Il beta è già incluso nel movimento Δh_D. Riapplicarlo attenuerebbe due volte il taglio.',T`\Delta NII=\left(A_v\frac{12-m}{12}-B\right)\frac{h}{10\,000}-D\frac{\Delta h_D}{10\,000}`],
   ['Un taglio con un minimo','In un esempio separato il tasso sui depositi parte dallo 0,40%. Con taglio di 100 punti base e trasmissione del 70%, il minimo allo zero limita il calo a 40 punti base.',T`\Delta h_D=\max(-10\,000\cdot0{,}004,\ 0{,}70\cdot(-100))=-40`],
   ['Il risultato con il minimo','Su 100 milioni di prestiti rivisti dopo tre mesi, 15 di debito interbancario e 90 di depositi, i ricavi persi superano il risparmio. La variazione è negativa per 0,24 milioni. Senza minimo i depositi consentirebbero un risparmio maggiore e cambierebbe il segno.',T`\Delta NII=\left(100\cdot\frac{12-3}{12}-15\right)\frac{-100}{10\,000}-90\frac{-40}{10\,000}=-0{,}24`]
  ],
  limite:'Queste formule mantengono costanti i saldi e usano un solo movimento dei tassi. In pratica i depositanti possono spostare i fondi e i mutuatari rimborsare prima. Se cambiano le quantità, proietta interessi e saldi medi mese per mese. Per misurare il valore economico del patrimonio (economic value of equity, EVE) servono i flussi futuri attualizzati di attività e passività su tutta la vita residua. Il margine di un anno può crescere anche mentre il valore economico scende.',
  esempio:{h:100,m:6,beta:50},
  leve:[['h','Shock del tasso',-100,200,25,'punti base'],['m','Attesa per i prestiti',0,12,3,'mesi'],['beta','Trasmissione ai depositi',0,100,10,'%']],
  esperimento:'Parti dal rialzo di 100 punti base. Porta l’attesa da sei mesi a zero mantenendo la quota al 50%. Poi torna a sei mesi e cerca la quota di pareggio. Infine simula un taglio di 100 punti base. Spiega perché gli effetti cambiano segno.',
  simula,
  prove:[diretto('Argine',360,440,22,300,2,60,3),diretto('Sorgente',450,550,24,360,1.5,100,2.5),versa(true),versa(false),
   errore(750,600,45,21,30),errore(400,440,20,11,80),inverso(240,3,30,300,120),inverso(300,6,50,250,80),
   confronto(120,[400,3,50,400,50],[500,6,120,300,60],12),confronto(-100,[360,3,70,400,40],[480,6,96,300,60],14),
   decisione(320,6,50,300,.5,60,-150),decisione(280,9,40,200,.75,80,-200)]
 };
})());
