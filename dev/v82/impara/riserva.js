// Confronto a perimetro costante. Gli esempi sono ipotetici, in euro.
function RiservaTeoria92(){
 return html`<div class="p84">
  <h3>Stessi telai, costi diversi</h3>
  <p>Per confrontare Velonda USA con un concorrente, Nora vuole esprimere entrambi i bilanci a FIFO. FIFO (first in, first out) attribuisce alle vendite prima i costi più vecchi. LIFO (last in, first out) parte dai più recenti. Cambia il costo assegnato ai telai, anche se le consegne sono identiche.</p>
  <p>La nota di Velonda definisce la <b>riserva LIFO</b> (LIFO reserve) come la differenza di valore delle stesse scorte a FIFO e a LIFO. È uno scarto contabile in euro. La società non accantona denaro.</p>
  <h3>Quanto vale il magazzino?</h3>
  <p>Indichiamo con I le rimanenze (inventory), con F e L i due metodi e con R la riserva. La data t è l’inizio (0) o la fine (1) dell’anno.</p>
  <${Riga90} riga=${[tex84`R_t=I_{F,t}-I_{L,t}`,
    'Riserva alla data t = scorte FIFO meno scorte LIFO alla stessa data.',
    'Per ricostruire il valore FIFO a una data, aggiungi la riserva di quella data alle scorte LIFO.']}/>
  <h3>Quale costo pesa sull’anno?</h3>
  <p>Per un rivenditore, il costo del venduto C (cost of goods sold) è il costo dei beni disponibili meno quanto resta. A indica gli acquisti netti. Usiamo euro, lo stesso perimetro e nessun altro movimento o svalutazione.</p>
  <${Riga90} riga=${[tex84`C=I_0+A-I_1`,
    'Costo del venduto = scorte iniziali + acquisti netti − scorte finali.',
    'Il costo che rimane in magazzino sarà imputato alle vendite future.']}/>
  <${Riga90} riga=${[tex84`C_F=(I_{L,0}+R_0)+A-(I_{L,1}+R_1)`,
    'Costo FIFO = (scorte LIFO iniziali + riserva iniziale) + acquisti − (scorte LIFO finali + riserva finale).',
    'Sostituisci le scorte di entrambe le date. La riserva iniziale entra con il più, quella finale con il meno.']}/>
  <${Riga90} riga=${[tex84`C_F=C_L-(R_1-R_0)`,
    'Costo FIFO = costo LIFO − (riserva finale − riserva iniziale).',
    'Raggruppando le scorte LIFO e gli acquisti ritrovi il costo LIFO. Per correggerlo conta solo la variazione della riserva.']}/>
  <p>Con ricavi annui V positivi, il margine lordo M (gross profit) si esprime in euro. Dividilo per i ricavi per ottenere l’incidenza m (gross profit margin).</p>
  <${Riga90} riga=${[tex84`M=V-C,\qquad m=\frac{V-C}{V}`,
    'Margine lordo = ricavi − costo del venduto. Incidenza = (ricavi − costo del venduto) ÷ ricavi.',
    'A ricavi invariati ogni euro di costo in meno lascia un euro in più di margine.']}/>
  <div class="memo84">
   <h3>Il bilancio di Velonda USA</h3>
   <p>In euro, le scorte LIFO passano da 300 a 400, la riserva da 40 a 70. Gli acquisti sono 800 e i ricavi 1.000.</p>
   <${Riga90} riga=${[tex84`I_{F,0}=300+40=340,\quad I_{F,1}=400+70=470`,
     'Scorte FIFO iniziali = 300 + 40 = 340 €. Finali = 400 + 70 = 470 €.',
     'La differenza di fine anno è 70 €. Di questi, 40 € c’erano già a inizio anno.']}/>
   <${Riga90} riga=${[tex84`C_L=300+800-400=700`,
     'Costo LIFO = 300 + 800 − 400 = 700 €.',
     'Dei 1.100 € disponibili restano in magazzino 400 €.']}/>
   <${Riga90} riga=${[tex84`C_F=700-(70-40)=670`,
     'Costo FIFO = 700 − (70 − 40) = 670 €.',
     'Controllo con le scorte FIFO. Il calcolo 340 + 800 − 470 dà ancora 670 €.']}/>
   <${Riga90} riga=${[tex84`m_L=\frac{1000-700}{1000}=30\%,\quad m_F=\frac{1000-670}{1000}=33\%`,
     'Incidenza LIFO = (1.000 − 700) ÷ 1.000 = 30%. Incidenza FIFO = (1.000 − 670) ÷ 1.000 = 33%.',
     'Il margine passa da 300 a 330 €, ossia tre punti percentuali in più sui ricavi. Vendite e incassi restano identici.']}/>
  </div>
  <h3>Quando cambia la conclusione</h3>
  <p>Se la riserva diminuisce, sottrai una variazione negativa. A FIFO il costo sale e il margine scende rispetto a LIFO.</p>
  <p>Se Velonda vende più telai di quanti ne reintegri, il LIFO può far emergere costi di vecchi lotti, detti strati. È la <b>liquidazione degli strati LIFO</b> (LIFO liquidation). Se quei costi erano inferiori, il margine LIFO può salire temporaneamente. Prima di proiettarlo controlla quantità e note. Anche i soli prezzi in calo possono ridurre la riserva.</p>
  <p>Verifica sempre la definizione nella nota. Una riserva calcolata rispetto al costo medio o di sostituzione non consente da sola di ottenere il valore FIFO.</p>
 </div>`;
}

function riservaCasi92(giro=0){
 const indice=Number.isSafeInteger(giro)&&giro>=0?giro%3:0;
 if(indice===0)return [
  {q:'Un rivenditore espone un costo del venduto LIFO di 905 €. La differenza fra scorte FIFO e LIFO passa da 23 a 58 € nell’anno. A parità di acquisti e senza altre rettifiche, qual è il costo del venduto FIFO?',
   opzioni:[
    ['847 €','Hai sottratto l’intera riserva finale di 58 €. Recupera i 23 € che esistevano già all’apertura.'],
    ['870 €','Dei 58 € di differenza finale, solo 35 € si sono formati quest’anno. A FIFO rimangono nelle scorte e riducono il costo.'],
    ['940 €','Hai sommato l’aumento della riserva. Le scorte finali sono sottratte dai beni disponibili, quindi l’aumento riduce il costo FIFO.']
   ],corretta:1,
   soluzione:[tex84`C_F=905-(58-23)=870`,'Costo FIFO = 905 − (58 − 23) = 870 €.','Il costo FIFO è inferiore di 35 €. A ricavi identici il margine lordo in euro è maggiore dello stesso importo.']},
  {q:'L’anno dopo i volumi venduti sono stabili. Un ritardo nelle forniture fa scendere le quantità in magazzino. La nota segnala che le vendite hanno assorbito strati LIFO acquistati a prezzi molto bassi. Come tratti l’aumento del margine nelle previsioni?',
   opzioni:[
    ['Lo attribuisco a una maggiore produttività.','Lo stesso volume di vendite può assorbire costi storici inferiori senza alcun guadagno di efficienza. Verifica prima i costi dei nuovi acquisti.'],
    ['Proietto lo stesso aumento finché i volumi venduti restano costanti.','A vendite costanti, la ripresa degli acquisti può esaurire il vantaggio dei vecchi costi. Contano anche i reintegri.'],
    ['Stimo a parte il beneficio dei vecchi costi e verifico quanto durerà.','La liquidazione ha ridotto il costo del venduto. Per stimare il margine ricorrente servono i futuri prezzi di rifornimento e le quantità da acquistare.']
   ],corretta:2,soluzione:null}
 ];
 if(indice===1)return [
  {q:'Un’impresa ha ricavi di 1.800 € e un costo annuo LIFO del venduto di 1.260 €. La riserva, definita come FIFO meno LIFO, scende da 80 a 26 €. Cambia solo il metodo. Quanto vale il margine lordo in percentuale dei ricavi a FIFO?',
   opzioni:[
    ['27%','La riserva scende di 54 €. Il costo FIFO sale di 54 € e il margine scende di tre punti percentuali.'],
    ['30%','Hai usato il costo LIFO così com’è. Per passare a FIFO controlla il segno della variazione della riserva.'],
    ['33%','Hai sottratto 54 € dal costo LIFO. La variazione è negativa e sottrarla aumenta il costo.']
   ],corretta:0,
   soluzione:[tex84`m_F=\frac{1800-[1260-(26-80)]}{1800}=27\%`,'Incidenza FIFO = (1.800 − [1.260 − (26 − 80)]) ÷ 1.800 = 27%.','Il costo FIFO è 1.314 €. Dei ricavi rimangono 486 € di margine, contro 540 € a LIFO.']},
  {q:'Il direttore vede la riserva in calo e conclude che sono stati liquidati strati LIFO. Le note indicano prezzi d’acquisto in discesa. Mancano i dati sulle quantità. Quale conclusione puoi difendere?',
   opzioni:[
    ['Il calo conferma che sono stati utilizzati i lotti più vecchi.','Lo scarto di valore può ridursi anche per un calo dei prezzi. Cerca un riscontro sulle quantità e sugli strati.'],
    ['Occorre verificare quantità e strati prima di attribuire la causa.','La riserva misura uno scarto in euro. Prezzi minori possono ridurlo anche senza liquidazioni. Servono altre evidenze.'],
    ['I prezzi in calo escludono una riduzione dei vecchi strati.','Prezzi in calo e uscite superiori agli acquisti possono coesistere. Verifica le quantità nelle note.']
   ],corretta:1,soluzione:null}
 ];
 return [
  {q:'A fine anno il magazzino vale 480 € a LIFO. Lo scarto FIFO meno LIFO è di 55 € a fine anno e di 35 € all’inizio. Quale valore delle scorte riporti a FIFO alla chiusura?',
   opzioni:[
    ['500 €','Hai aggiunto la variazione di 20 €. Per il valore alla chiusura serve tutto lo scarto a quella data.'],
    ['425 €','Hai sottratto lo scarto da LIFO. Se FIFO meno LIFO è positivo, le scorte FIFO devono valere di più.'],
    ['535 €','Sommando il saldo finale della riserva alle scorte LIFO ottieni il magazzino FIFO alla stessa data.']
   ],corretta:2,
   soluzione:[tex84`I_{F,1}=480+55=535`,'Scorte FIFO finali = 480 + 55 = 535 €.','Controllo inverso. La differenza fra 535 e 480 è proprio la riserva finale di 55 €.']},
  {q:'Nell’esercizio successivo lo scarto FIFO meno LIFO resta uguale a 55 € sia all’apertura sia alla chiusura. A parità di vendite e acquisti, senza altre rettifiche, che cosa rimane diverso tra i bilanci?',
   opzioni:[
    ['Le scorte finali differiscono, il margine lordo annuo coincide.','La riserva è positiva ma la sua variazione è nulla. Si compensano le rettifiche delle scorte iniziali e finali nel costo del venduto.'],
    ['Il margine lordo FIFO è maggiore di 55 €.','Stai trasferendo al margine annuo uno scarto già esistente a inizio anno. Confronta i due saldi della riserva.'],
    ['Le scorte finali e il margine lordo coincidono.','Una riserva costante rende uguali i costi dell’anno. Per avere scorte finali identiche servirebbe una riserva finale nulla.']
   ],corretta:0,soluzione:null}
 ];
}
