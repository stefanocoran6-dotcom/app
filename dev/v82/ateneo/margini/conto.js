moduli86.push((()=>{
 const f=tex84, t=x=>t84(x,2), it=x=>n84(x,2), k=x=>it(x)+' mila €';
 const pct=(x,r)=>100*x/r;
 const eq=(x,s='')=>(Math.abs(x*100-Math.round(x*100))<1e-8?'=':f`\approx `)+t(x)+s;
 const p=(a,b)=>f`100\cdot\frac{${t(a)}}{${t(b)}}${eq(pct(a,b),'\\%')}`;
 const passi=[
  ['Dal registratore di cassa al bilancio','Il conto economico (income statement) misura un intervallo. Qui una vendita si conta quando il cliente ottiene il controllo della bici, anche se paga dopo. Dalle vendite lorde V togli S, somma di resi e sconti già stimati per lo stesso anno, e ottieni i ricavi netti R (net revenue). Gli importi sono al netto dell’IVA. Parti direttamente da R se resi e sconti sono già sottratti.',f`R=V-S`],
  ['Il costo che segue la vendita','Il costo del venduto C (cost of goods sold, COGS) è il costo attribuito alle sole bici vendute. Una bici in magazzino conserva il suo costo fra le attività. C può includere quote fisse di fabbrica e ammortamenti. L’utile lordo L (gross profit) serve ancora a coprire vendite, amministrazione e altre spese. Il margine di contribuzione segue una logica diversa, perché sottrae tutti i costi variabili, anche quelli commerciali.',f`L=R-C`],
  ['Mettere due imprese sulla stessa scala','Dividi ogni voce X per i ricavi dello stesso periodo e moltiplica per cento. Ottieni un conto economico percentualizzato (common-size income statement). Il margine m di un risultato esprime quanti euro di quel risultato rimangono per cento di ricavo. Se scende mentre il risultato cresce, i ricavi positivi sono cresciuti più in fretta, purché il risultato iniziale fosse positivo.',f`m_X=100\cdot\frac{X}{R}`],
  ['Margine lordo o ricarico?','Il margine lordo percentuale (gross margin) usa come base il prezzo netto di vendita. Il ricarico r (markup) misura quanto aggiungi a cento di costo. Sullo stesso prodotto in utile, il ricarico è più alto perché il costo è minore dei ricavi. Con C nullo il ricarico non si può calcolare.',f`m_L=100\cdot\frac{R-C}{R}\qquad r=100\cdot\frac{R-C}{C}`],
  ['Quale costo pesa su quale risultato?','O indica le altre spese operative, G gli altri proventi operativi. I costi sono dati come importi positivi da sottrarre. Nel caso non ci sono partecipazioni o altri risultati estranei alla gestione. Il risultato operativo E coincide perciò con l’utile prima di interessi e imposte (earnings before interest and taxes, EBIT). Spostare una spesa da C a O alza L, ma lascia E invariato se il costo totale resta uguale.',f`E=R-C-O+G\qquad m_E=100\cdot\frac{R-C-O+G}{R}`],
  ['Come riconoscere una doppia sottrazione','Una macchina può produrre per anni. Ogni anno una quota del costo entra tra le spese. D raccoglie gli ammortamenti di beni materiali e immateriali (depreciation and amortization) già dedotti fra C e O. Per risalire al risultato prima di interessi, imposte e ammortamenti B (EBITDA) aggiungi D una sola volta. Per scendere da B a E lo sottrai. Leggi la definizione dell’impresa e controlla eventuali ulteriori rettifiche.',f`B=E+D\qquad E=B-D\qquad m_B=100\cdot\frac{E+D}{R}`],
  ['Dall’operatività all’ultima riga','Sottrai da E gli interessi passivi netti I e trovi il risultato prima delle imposte P (earnings before tax). L’utile netto U (net income) sottrae anche le imposte di competenza T. Il conto può finire in perdita pur con E positivo. Gli interessi spiegano una differenza di finanziamento, le imposte una differenza di carico fiscale.',f`P=E-I\qquad U=E-I-T`],
  ['Usare l’aliquota corretta','Se è dato T, usa quello. Con un’aliquota ipotetica uniforme t espressa in decimali, imponibile pari a P e P non negativo, T è il prodotto fra t e P. Dunque di ogni euro di P resta la frazione 1 meno t. Il margine ante imposte è m con indice P, quello netto (net profit margin) ha indice U. Nella realtà una perdita può non dare alcun beneficio immediato.',f`T=tP\qquad m_P=100\cdot\frac{P}{R}\qquad m_U=100\cdot\frac{(E-I)(1-t)}{R}`],
  ['Risalire dal traguardo','Un margine netto obiettivo h del 6% si inserisce qui come 6. Ricava prima l’utile richiesto, poi dividi per la quota che sopravvive alle imposte e somma gli interessi. È il minimo EBIT necessario. A ricavi, costo del venduto e altri proventi fissi, ogni euro di O consuma un euro di E. Isolando O ottieni il tetto di spesa. L’aliquota deve essere inferiore al 100%.',f`U_{min}=R\frac{h}{100}\qquad E_{min}=I+\frac{R(h/100)}{1-t}\qquad O_{max}=R-C+G-E_{min}`],
  ['Misurare il cambiamento','Da un periodo 0 a un periodo 1 sottrai i due margini già espressi in percentuale. La distanza è in punti percentuali, abbreviati pp. Per la variazione relativa dividi invece la distanza per il valore iniziale e moltiplica per cento. Quest’ultima lettura richiede prudenza se la base è molto piccola o negativa ed è impossibile da zero. Un punto percentuale equivale a cento punti base.',f`\Delta m=m_1-m_0\qquad g_m=100\cdot\frac{m_1-m_0}{m_0}`],
  ['Spiegare il divario fra due imprese','Per due aziende A e B confrontate nello stesso anno, ogni punto in più di ammortamenti sui ricavi assorbe un punto di margine EBITDA nel passaggio al margine EBIT. Un produttore che possiede macchinari costosi può quindi perdere il primato. Verifica durata utile, età degli impianti e scelta fra produzione propria e acquisti esterni.',f`m_{E,A}-m_{E,B}=(m_{B,A}-m_{B,B})-100\left(\frac{D_A}{R_A}-\frac{D_B}{R_B}\right)`],
  ['Quale risultato può ripetersi?','Per stimare un risultato ordinario (normalized earnings), parti dal dato pubblicato. Qui K è una spesa eccezionale già compresa in O e G è un provento eccezionale. Se entrambi sono documentati e irripetibili, riaggiungi la spesa ed elimina il guadagno. La stella identifica la tua stima. Per il margine normalizzato dividi il risultato rettificato per R e moltiplica per cento, dato che qui né K né G modificano i ricavi netti. Con le stesse ipotesi fiscali per le due voci, la variazione dell’utile netto vale la rettifica moltiplicata per 1 meno t.',f`E^*=E+K-G\qquad U^*=U+(K-G)(1-t)`],
  ['Quando il bonus dipende dal margine','Un incentivo può spingere qualcuno a scartare i costi sfavorevoli e a mantenere i proventi favorevoli. Chiedi documenti e serie storiche. Una spesa chiamata speciale ogni anno può essere il costo normale di restare sul mercato. Mostra separatamente dato pubblicato, rettifiche e stima, e spiega quale ipotesi cambia la decisione. Se una clausola contrattuale definisce il margine, usa la sua definizione per verificare la soglia.','']
 ];
 function simula({c,a,g}){
  const o=470+a,e=2000-c-o+g,b=e+100,pt=e-50,u=pt*.75,h=e+a-g,z=u+(a-g)*.75;
  const delta=pct(h,2000)-13;
  return {dati:[['Periodo e scala','Un anno, in migliaia di euro. Tutti i costi indicati sono positivi.'],['Vendite lorde e riduzioni','2100 di vendite, 100 fra resi e sconti'],['Costo del venduto',k(c)+' compresi 60 di ammortamenti'],['Altre spese operative','470 ordinarie, inclusi 40 di ammortamenti, più '+k(a)+' di spese eccezionali'],['Altri proventi operativi',k(g)+' eccezionali'],['Interessi e imposte','50 di interessi netti, aliquota simulata del 25% su tutto il risultato ante imposte'],['Confronto','Margine EBIT ordinario precedente del 13%. Obiettivo di margine netto pubblicato del 6%.'],['Pedalta nello stesso anno','Ricavi netti di 3600, EBITDA di 576 e ammortamenti di 108. Stessi criteri e perimetro di attività.']],
   passaggi:[
    ['Dalle vendite ai ricavi','Ogni rapporto di margine userà questa base netta in migliaia di euro.',f`R=2100-100=2000`],
    ['L’utile lordo','Il costo delle bici già vendute assorbe '+it(c/20)+' euro su cento. La parte residua deve ancora remunerare la struttura.',f`L=2000-${c}=${2000-c}\qquad m_L=100\cdot\frac{2000-${c}}{2000}${eq((2000-c)/20,'\\%')}`],
    ['Se la base è il costo','Il numeratore è identico. Il denominatore più piccolo dà un ricarico maggiore.',f`r=100\cdot\frac{2000-${c}}{${c}}${eq(pct(2000-c,c),'\\%')}`],
    ['L’EBIT pubblicato','Entrano i costi ordinari e le due componenti eccezionali. Le quote di ammortamento sono già comprese.',f`E=2000-${c}-(470+${a})+${g}=${e}\qquad m_E=${p(e,2000)}`],
    ['Il ritorno all’EBITDA','Riaggiungi sia la quota di fabbrica sia quella della struttura. Il loro peso è di cinque punti sui ricavi.',f`B=${e}+(60+40)=${b}\qquad m_B=${p(b,2000)}`],
    ['Prima delle imposte','I finanziatori assorbono 50 mila euro, cioè due punti e mezzo di margine.',f`P=${e}-50=${pt}\qquad m_P=${p(pt,2000)}`],
    ['Il risultato netto','L’aliquota simulata lascia il 75% del risultato ante imposte. Gli importi restano in migliaia di euro.',f`T=0{,}25\cdot ${pt}=${t(pt*.25)}\qquad U=(${e}-50)(1-0{,}25)=${t(u)}\qquad m_U=${p(u,2000)}`],
    ['Spesa compatibile con l’obiettivo','Per il 6% netto servono 120 mila euro di utile. Il tetto comprende anche la spesa eccezionale. Le altre spese operative effettive di '+k(o)+(o<=1790-c+g?' rispettano':' superano')+' il tetto.',f`O_{max}=2000-${c}+${g}-\left(50+\frac{2000\cdot(6/100)}{1-0{,}25}\right)=${1790-c+g}`],
    ['Rettificare nei due sensi','Isola solo le voci indicate come irripetibili. La differenza tra EBIT pubblicato e ordinario è al lordo delle imposte.',f`E^*=${e}+${a}-${g}=${h}\qquad m_E^*=${p(h,2000)}`],
    ['Controllare anche l’effetto netto','Il trattamento fiscale è identico per ricavi e costi eccezionali in questa simulazione.',f`U^*=${t(u)}+(${a}-${g})(1-0{,}25)=${t(z)}\qquad m_U^*=${p(z,2000)}`],
    ['Rispetto all’anno precedente','La prima differenza è in punti percentuali. La seconda misura la variazione relativa rispetto al 13% iniziale.',f`\Delta m=${t(h/20)}-13=${t(delta)}\ \mathrm{pp}\qquad g_m=100\cdot\frac{${t(h/20)}-13}{13}${eq(100*delta/13,'\\%')}`],
    ['Controllo su un concorrente','Usa il dato pubblicato per entrambe le imprese. Pedalta ha un margine EBITDA del 16% e un margine EBIT del 13%. Sottrai da ciascun margine EBITDA l’incidenza delle rispettive quote e confronta i risultati.',f`m_{B,P}=100\cdot\frac{576}{3600}=16\%\qquad m_{E,P}=100\cdot\frac{576-108}{3600}=13\%`],
    ['La differenza dopo il consumo dei beni','Pedalta impiega tre punti di margine per gli ammortamenti. Velonda ne impiega cinque. Il divario Velonda meno Pedalta diminuisce quindi di due punti. Per estendere il confronto alla gestione ordinaria occorre anche controllare le note di Pedalta.',f`m_{E,V}-m_{E,P}=100\left(\frac{${b}}{2000}-\frac{576}{3600}\right)-100\left(\frac{100}{2000}-\frac{108}{3600}\right)=${t(e/20-13)}\ \mathrm{pp}`]
   ],
   indicatori:[['Margine lordo',(2000-c)/20,'%'],['Margine EBITDA',b/20,'%'],['Margine EBIT',e/20,'%'],['Margine netto',u/20,'%'],['Margine EBIT ordinario',h/20,'%']],
   lettura:'L’EBIT pubblicato '+(a>g?'sottostima':a<g?'sovrastima':'coincide con')+' quello ordinario. Rispetto al 13% precedente, il margine operativo ordinario '+(delta>0?'sale di '+it(delta)+' pp':delta<0?'scende di '+it(-delta)+' pp':'resta invariato')+'. Come controllo, togliendo alla base dei ricavi il costo del venduto e le sole altre spese ordinarie ritrovi '+k(h)+'. La liquidità dipende anche dagli incassi e dagli investimenti.'};
 }

 function calcolo(seconda){
  const [v,s,c]=seconda?[960,60,720]:[780,30,450],r=v-s,l=r-c;
  return {livello:1,tipo:'calcolo',titolo:seconda?'Un lotto di ricambi':'Gli ordini di primavera',
   caso:'Il negozio di Velonda esamina '+(seconda?'i ricambi venduti in settembre':'i caschi venduti in aprile')+'. Il direttore richiede almeno il 25% di margine lordo. Tutti gli importi sono in euro, IVA esclusa.',
   dati:[['Vendite lorde',it(v)+' €'],['Sconti da dedurre',it(s)+' €'],['Costo dei prodotti venduti',it(c)+' €']],
   domanda:'Calcola l’utile lordo, il margine lordo percentuale e il ricarico percentuale. La soglia è rispettata?',
   indizio:'Prima di scegliere il denominatore ricostruisci il prezzo netto pagato dalla clientela.',
   numeri:[['Utile lordo',l,'€','Sottrai prima gli sconti e poi il costo del venduto.'],['Margine lordo',pct(l,r),'%','Metti alla base le vendite dopo gli sconti.'],['Ricarico',pct(l,c),'%','Misura quanto si aggiunge a cento euro di costo.']],
   opzioni:[],soluzione:[
    ['Dati netti','Gli sconti riducono le vendite. La differenza fra ricavo netto e costo forma l’utile lordo in euro.',f`R=${v}-${s}=${r}\qquad L=${v}-${s}-${c}=${l}`],
    ['La misura richiesta','Il direttore ragiona per euro di ricavo. Il margine '+(seconda?'rimane sotto la soglia.':'supera la soglia.'),f`m_L=100\cdot\frac{${v}-${s}-${c}}{${v}-${s}}${eq(pct(l,r),'\\%')}`],
    ['La base alternativa','Il ricarico è più alto, perché lo stesso utile viene diviso per un costo inferiore al ricavo.',f`r=100\cdot\frac{${v}-${s}-${c}}{${c}}${eq(pct(l,c),'\\%')}`]],
   difesa:'Il direttore cambierebbe decisione usando il ricarico alla stessa soglia? Spiega perché.',
   modello:seconda?'Sì. Col 20% sui ricavi la richiesta fallisce, mentre il 25% sul costo basta esattamente. Prima di riconoscere un premio verificherei la base nel regolamento.':'Entrambi gli indici superano il 25%, quindi il verdetto resta favorevole. Un aumento del costo potrebbe far mancare la soglia sul ricavo anche con ricarico ancora sufficiente.'};
 }
 function scelta(restano){
  return {livello:1,tipo:'scelta',titolo:restano?'Le bici rimaste in negozio':'Una fattura da riscuotere',
   caso:'Velonda vende un solo modello in dicembre. Non ha scorte iniziali, resi o sconti. Per le vendite già concluse il prezzo è certo e il credito è esigibile a gennaio. Tutte le bici indicate costano la stessa cifra.',
   dati:restano?[['Bici completate','48'],['Bici consegnate e accettate','30'],['Rimanenza','Le altre bici, ancora di Velonda, sono in negozio.']]:[['Bici completate','64'],['Bici consegnate e accettate','64'],['Incassi di dicembre','Nessuno']],
   domanda:'Il controllo passa alla consegna e i costi unitari sono recuperabili. Qual è la base per il calcolo dell’utile lordo di dicembre?',
   indizio:'Abbina i ricavi dei beni trasferiti ai costi attribuiti proprio a quei beni.',numeri:[],
   opzioni:restano?[
    ['Vendo 30 bici e deduco il costo di 30.','Il cliente controlla 30 bici. Le altre sono ancora scorte dell’impresa.'],
    ['Vendo 30 bici e deduco il costo di 48.','Tratteresti il costo del magazzino ancora vendibile come se fosse già uscito.'],
    ['Rinvio sia i ricavi sia i costi a gennaio.','Il credito verso i clienti esiste già a dicembre anche se sarà pagato in gennaio.']]:[
    ['Rilevo ricavi e costi delle 64 bici.','Controllo trasferito e prezzo certo fanno sorgere ricavi e credito. Ai ricavi corrisponde il costo dei beni usciti.'],
    ['Rinvio ricavi e costi fino all’incasso.','Con questo criterio di cassa il risultato di dicembre non rappresenterebbe i beni trasferiti.'],
    ['Rilevo soltanto i costi delle 64 bici.','Riconosceresti l’uscita dei prodotti ignorando il diritto a ricevere il prezzo.']],
   soluzione:[['La data decisiva',restano?'In dicembre i ricavi e il costo del venduto riguardano solo le 30 bici trasferite. Il valore delle altre resta fra le attività. È possibile registrare un utile e dover ancora finanziare tutte le scorte e i crediti.':'A dicembre il cliente ha le bici e Velonda ha il diritto di ricevere il prezzo. Il pagamento a gennaio sostituirà il credito con liquidità. Non farà sorgere una seconda vendita.','']],
   difesa:'Indica una modifica del contratto che potrebbe spostare il ricavo a gennaio.',
   modello:'Se il destinatario fosse solo un depositario, potesse restituire liberamente i prodotti invenduti e Velonda ne conservasse il controllo sino alla rivendita, la consegna fisica non basterebbe. Verificherei quando il cliente finale prende il controllo.'};
 }
 function errore(seconda){
  const [r,c,o,a,d]=seconda?[1500,930,390,50,40]:[1200,680,360,36,24],b=r-c-o+a+d,e=r-c-o;
  return {livello:2,tipo:'errore',titolo:seconda?'Il foglio dell’ufficio acquisti':'La bozza della filiale',
   caso:'Nella bozza annuale di Velonda, in migliaia di euro, '+(seconda?'il responsabile chiama EBITDA la differenza fra ricavi e le due categorie di costo, senza ulteriori rettifiche.':'la responsabile ricava l’EBIT togliendo dai ricavi le due categorie di costo e poi ancora tutte le quote di ammortamento.')+' Non ci sono altri proventi o costi operativi.',
   dati:[['Ricavi netti',k(r)],['Costo del venduto',k(c)+' di cui '+k(a)+' di ammortamenti'],['Altre spese operative',k(o)+' di cui '+k(d)+' di ammortamenti'],['Pagamenti per nuove attrezzature',seconda?'80 mila €':'110 mila €']],
   domanda:'Trova l’errore e ricava EBIT ed EBITDA corretti.',
   indizio:'“Di cui” indica una quota già contenuta nella riga. Quale indicatore deve sopportare il costo dell’uso dei beni?',
   numeri:[['EBIT',e,'mila €','I due totali contengono già gli ammortamenti. Non sottrarli di nuovo.'],['EBITDA',b,'mila €','Recupera entrambe le quote già addebitate all’EBIT.']],
   opzioni:seconda?[
    ['Ha presentato l’EBIT come EBITDA.','Nella differenza tra ricavi e tutti i costi operativi gli ammortamenti pesano ancora.'],
    ['Ha omesso il prezzo delle attrezzature.','La spesa per acquistare un bene durevole capitalizzato non si sottrae integralmente nel periodo.'],
    ['Ha dedotto due volte gli ammortamenti.','La bozza usa le spese totali una sola volta e non sottrae una seconda quota.']]:[
    ['Ha tolto due volte gli ammortamenti.','Le quote sono già nei due aggregati sottratti ai ricavi.'],
    ['Ha escluso gli ammortamenti di fabbrica.','Sono già nel costo del venduto. In più ha tolto di nuovo tutte le quote.'],
    ['Ha scordato il pagamento per i nuovi beni.','Un acquisto di beni durevoli capitalizzati incide sulla liquidità e poi sul conto economico per quote.']],
   soluzione:[
    ['Il risultato operativo','Usa ogni costo di competenza una volta sola. L’EBIT è in migliaia di euro.',f`E=${r}-${c}-${o}=${e}`],
    ['La riconciliazione','Il divario deve coincidere con il totale delle quote contabilizzate, pari a '+k(a+d)+'. Il prezzo dei beni acquistati è irrilevante per questa somma.',f`B=(${r}-${c}-${o})+(${a}+${d})=${b}`]],
   difesa:'Come verificheresti la correzione se nel prospetto comparisse soltanto la quota di fabbrica?',
   modello:'Verificherei in nota che cosa è già compreso nei costi. Se mancasse solo il dettaglio della quota amministrativa, l’EBIT sarebbe disponibile, ma non potrei ricostruire l’EBITDA completo. Se mancasse proprio il costo, dovrei correggere prima l’EBIT.'};
 }
 function inverso(seconda){
  const [r,c,i,tax,h,budget]=seconda?[1600,920,64,20,10,430]:[2500,1450,90,25,9,640];
  const u=r*h/100,pt=u/(1-tax/100),e=i+pt,o=r-c-e;
  return {livello:2,tipo:'inverso',titolo:seconda?'La sponsorizzazione della squadra':'Lo showroom stagionale',
   caso:'Il piano annuo di Velonda fissa un margine netto minimo. Per decidere se confermare il budget di tutte le altre spese operative, comprensive degli ammortamenti pertinenti, considera le vendite già stimate e nessun altro provento. Il risultato ante imposte è interamente imponibile.',
   dati:[['Ricavi netti',k(r)],['Costo del venduto',k(c)],['Interessi passivi netti',k(i)],['Aliquota simulata',tax+'%'],['Margine netto minimo',h+'%'],['Altre spese operative a budget',k(budget)]],
   domanda:'Ricostruisci l’EBIT minimo e la spesa operativa massima oltre il costo del venduto. Quanto resta del tetto dopo il budget? Indica con segno negativo un eventuale sforamento.',
   indizio:'Il traguardo riguarda l’ultima riga del bilancio. Procedi a ritroso fino alle spese su cui puoi intervenire.',
   numeri:[['EBIT minimo',e,'mila €','Trasforma il margine in utile, dividi per la quota dopo imposte e aggiungi gli interessi.'],['Tetto di altre spese',o,'mila €','Sottrai dai ricavi il costo del venduto e il risultato operativo da preservare.'],['Spazio residuo',o-budget,'mila €','Sottrai il budget dal tetto e conserva il segno.']],
   opzioni:[],soluzione:[
    ['L’utile che deve rimanere','Il margine desiderato, espresso in centesimi di ricavo, determina l’utile netto minimo in migliaia di euro.',f`U_{min}=${r}\cdot\frac{${h}}{100}=${t(u)}`],
    ['Risalire il conto economico','Dopo le imposte rimane il '+(100-tax)+'% del risultato ante imposte. Per remunerare i finanziatori occorre anche la quota interessi.',f`E_{min}=${i}+\frac{${r}\cdot(${h}/100)}{1-${t(tax/100)}}=${t(e)}`],
    ['Il budget','La spesa '+(o>=budget?'rispetta il limite.':'eccede il limite.')+' Un euro in più di costo riduce di un euro il risultato operativo.',f`O_{max}=${r}-${c}-${t(e)}=${t(o)}\qquad ${t(o)}-${budget}=${t(o-budget)}`],
    ['Prova a ricomporre il margine','Spendendo esattamente il tetto, il margine netto torna al valore richiesto.',f`m_U=100\cdot\frac{(${r}-${c}-${t(o)}-${i})(1-${t(tax/100)})}{${r}}=${h}\%`]],
   difesa:'Il risultato cambierebbe se il costo del venduto fosse rivisto? Indica una variazione che ribalti la scelta.',
   modello:seconda?'Il piano supera il tetto di 14 mila euro. A ricavi invariati un risparmio documentato di 20 mila sul costo del venduto basterebbe. Occorre verificare che una qualità inferiore non comprometta le vendite.':'Restano 20 mila euro di spazio. Un rincaro di 30 mila a ricavi invariati porterebbe il piano oltre il tetto. Va controllato se il prezzo concordato col fornitore è davvero fisso.'};
 }

 function confronto(seconda){
  const [r,b,d,w,j,a,prev]=seconda?[2400,408,72,1800,360,162,10]:[3000,600,330,2200,352,88,11];
  const e=b-d,l=j-a,ve=pct(e,r),pe=pct(l,w),v=ve-prev;
  return {livello:3,tipo:'confronto',titolo:seconda?'Un’officina in vendita':'Il catalogo dei fornitori',
   caso:'Confronti Velonda con Pedalta per il comitato industriale. I due produttori hanno esercizi annuali allineati e stessi criteri contabili. Nessuna voce eccezionale. Il mandato premia la migliore redditività per euro venduto dopo il consumo dei beni durevoli, prima di interessi e imposte. Il responsabile commerciale preferisce comunicare solo la misura che favorisce Velonda.',
   dati:[['Velonda · anno corrente','Ricavi netti '+k(r)+', EBITDA '+k(b)+', ammortamenti '+k(d)],['Pedalta · anno corrente','Ricavi netti '+k(w)+', EBITDA '+k(j)+', ammortamenti '+k(a)],['Velonda · anno precedente','Margine EBIT '+prev+'%'],['Interessi passivi netti','Velonda 42 mila €, Pedalta 27 mila €']],
   domanda:'Calcola i due margini EBIT, il divario corrente Velonda meno Pedalta e la variazione relativa del margine EBIT di Velonda sull’anno prima. Scegli la sintesi coerente col mandato.',
   indizio:'Il confronto tra aziende va fatto nello stesso anno. Solo la variazione relativa confronta Velonda con sé stessa.',
   numeri:[['Margine EBIT di Velonda',ve,'%','Sottrai le quote di Velonda dal suo EBITDA e dividi per i suoi ricavi.'],['Margine EBIT di Pedalta',pe,'%','Lascia fuori gli interessi e usa la base di ricavi di Pedalta.'],['Divario corrente',ve-pe,'pp','Sottrai i margini delle due aziende senza dividere per la seconda.'],['Variazione relativa di Velonda',100*v/prev,'%','Usa il margine precedente come base della variazione e conserva il segno.']],
   opzioni:seconda?[
    ['Velonda prevale per EBIT sui ricavi, Pedalta per EBITDA sui ricavi.','Velonda recupera grazie alla minore incidenza delle quote sui ricavi. Per il mandato prevale Velonda.'],
    ['Pedalta prevale per entrambi i margini e quindi nel confronto.','Il vantaggio di Pedalta prima delle quote è inferiore alla maggiore incidenza delle quote.'],
    ['Velonda prevale su entrambe le misure e quindi nel confronto.','Velonda ha l’EBITDA più alto in valore assoluto, ma il rapporto sui ricavi è inferiore.']]:[
    ['Pedalta prevale per EBIT sui ricavi, Velonda per EBITDA sui ricavi.','Il peso degli ammortamenti di Velonda assorbe tutto il vantaggio prima delle quote. Il mandato premia Pedalta.'],
    ['Velonda prevale per entrambi i margini e quindi nel confronto.','Il suo EBIT in euro è più alto, ma rapportato alle maggiori vendite diventa inferiore.'],
    ['Pedalta prevale su entrambe le misure e quindi nel confronto.','Prima delle quote è Velonda a trattenere di più per euro di ricavo.']],
   soluzione:[
    ['La classifica prima degli ammortamenti','Entrambe le imprese usano ricavi netti e includono lo stesso perimetro di attività.',f`m_{B,V}=${p(b,r)}\qquad m_{B,P}=${p(j,w)}`],
    ['Il margine di Velonda','Sottrai le quote di competenza e usa i ricavi correnti. V indica Velonda e P indica Pedalta nei pedici.',f`m_{E,V}=100\cdot\frac{${b}-${d}}{${r}}=${ve}\%`],
    ['Il margine di Pedalta','Gli interessi sono successivi al risultato richiesto e non partecipano alla classifica.',f`m_{B,P}=100\cdot\frac{576}{3600}=16\%\qquad m_{E,P}=100\cdot\frac{${j}-${a}}{${w}}=${pe}\%`],
    ['La verifica del ribaltamento','Il divario finale deve coincidere con il divario fra margini EBITDA meno il divario fra pesi degli ammortamenti.',f`${ve}-${pe}=(${t(pct(b,r))}-${t(pct(j,w))})-100\left(\frac{${d}}{${r}}-\frac{${a}}{${w}}\right)=${ve-pe}\ \mathrm{pp}`],
    ['La dinamica di Velonda','In un anno il margine si è mosso di '+v+' punti percentuali. La base di riferimento per la variazione relativa è il '+prev+'% iniziale.',f`g_m=100\cdot\frac{${ve}-${prev}}{${prev}}${eq(100*v/prev,'\\%')}`]],
   difesa:'Quali dati presenteresti al comitato? Indica l’ipotesi decisiva e un controllo prima di estendere il giudizio al prossimo anno.',
   modello:(seconda?'Indicherei Velonda per il mandato dopo gli ammortamenti. Se il mandato richiedesse la misura prima delle quote, sceglierei Pedalta.':'Indicherei Pedalta nonostante l’EBIT in euro inferiore. Se il mandato richiedesse il margine prima delle quote, sceglierei Velonda.')+' Mostrerei entrambe le graduatorie e segnalerei la pressione commerciale. Impianti vecchi già ammortizzati possono far apparire durevole un vantaggio che svanirà al rinnovo. Verificherei età e investimenti previsti.'};
 }
 function decisione(seconda){
  const [r,e,a,g,i,tax]=seconda?[3000,288,120,18,30,25]:[2400,330,20,110,40,20];
  const h=e+a-g,z=(h-i)*(1-tax/100),m=pct(h,r);
  return {livello:3,tipo:'decisione',titolo:seconda?'La linea smantellata':'Il capannone dismesso',
   caso:'Sei nel comitato remunerazioni. Velonda paga un premio se il margine EBIT ordinario annuo raggiunge il 12%. Il regolamento elimina sia proventi sia oneri documentati come irripetibili e mantiene le spese di produzione abituali. Il direttore, che riceve il premio, propone di sommare all’EBIT il costo di chiusura e la manutenzione, lasciando intatta la plusvalenza.',
   dati:[['Ricavi netti e EBIT pubblicato',k(r)+' di ricavi e '+k(e)+' di EBIT'],['Già nell’EBIT','Provento dalla cessione di un immobile '+k(g)+', costo di chiusura definitiva '+k(a)+'. Entrambi documentati come irripetibili.'],['Altra spesa già dedotta','Manutenzione ordinaria annuale per 36 mila €'],['Dopo il risultato operativo','Interessi passivi netti '+k(i)+', nessun’altra voce. Aliquota simulata del '+tax+'% su tutto il risultato, anche per le rettifiche.']],
   domanda:'Calcola il margine EBIT pubblicato, il margine EBIT ordinario e l’utile netto ordinario. Come ti pronunci sul premio?',
   indizio:'Traccia il segno di ogni componente nel risultato pubblicato e chiediti se il regolamento ne consente l’esclusione.',
   numeri:[['Margine EBIT pubblicato',pct(e,r),'%','Usa il dato prima di tutte le rettifiche.'],['Margine EBIT ordinario',m,'%','Annulla l’onere eccezionale e anche il provento eccezionale. Mantieni la manutenzione.'],['Utile netto ordinario',z,'mila €','Sottrai gli interessi dall’EBIT ordinario e applica il complemento dell’aliquota. La risposta è un importo.']],
   opzioni:seconda?[
    ['Riconosco il premio dopo le due rettifiche simmetriche.','L’onere da neutralizzare supera il provento. Si supera la soglia anche mantenendo il costo normale di manutenzione.'],
    ['Respingo il premio in base al margine pubblicato.','La misura di partenza è sotto soglia ma il contratto richiede di neutralizzare entrambe le voci eccezionali.'],
    ['Riconosco il premio con il metodo del direttore.','Il verdetto coincide per caso. Il metodo esclude una spesa ordinaria e conserva un beneficio irripetibile.']]:[
    ['Respingo il premio dopo le due rettifiche simmetriche.','L’utile operativo include un guadagno irripetibile superiore al costo straordinario. Tolti entrambi si scende sotto soglia.'],
    ['Riconosco il premio in base al margine pubblicato.','La misura pubblicata supera la soglia ma include una plusvalenza esclusa dal regolamento.'],
    ['Riconosco il premio con il metodo del direttore.','Si escluderebbe una spesa ordinaria e si manterrebbe un guadagno irripetibile. Entrambe le scelte gonfiano la misura.']],
   soluzione:[
    ['La misura pubblicata','Questa è la base per tutte le rettifiche.',f`m_E=${p(e,r)}`],
    ['Tornare all’operatività ordinaria','Riaggiungi il costo irripetibile e sottrai la plusvalenza in migliaia di euro. La manutenzione rimane dove si trova.',f`E^*=${e}+${a}-${g}=${h}\qquad m_E^*=100\cdot\frac{${e}+${a}-${g}}{${r}}=${m}\%`],
    ['Il controllo della soglia','Per avere diritto al premio l’EBIT ordinario deve almeno raggiungere il seguente importo in migliaia di euro. Il calcolo pubblicato e quello ordinario danno verdetti opposti.',f`E_{soglia}=${r}\cdot\frac{12}{100}=${r*.12}`],
    ['Il netto ordinario','La base fiscale deve incorporare le medesime rettifiche. Il risultato è in migliaia di euro. Interessi e imposte abbassano il netto rispetto all’EBIT ordinario in questo caso.',f`U^*=(${e}+${a}-${g}-${i})(1-${t(tax/100)})=${t(z)}`]],
   difesa:'Motiva il verbale del comitato, indica il conflitto di interessi e modifica un’ipotesi sufficiente a invertire il verdetto.',
   modello:'Chiederei una verifica indipendente dei documenti e riporterei entrambe le misure con le rettifiche firmate. Il direttore ha un interesse personale nell’esito. '+(seconda?'Il 13% giustifica il premio. Se le chiusure fossero parte ordinaria della strategia, lascerei quel costo fra le spese. Escludendo solo il guadagno, scenderei perfino sotto il margine pubblicato, già insufficiente.':'Il 10% è insufficiente. Se l’impresa avesse come attività abituale la vendita di immobili analoghi e il provento restasse operativo secondo il contratto, neutralizzerei soltanto il costo di chiusura. Supererei il margine pubblicato, già sopra soglia.')};
 }
 return {id:'conto',code:'Bi1',titolo:'Quanto resta di 100 euro di vendite?',tema:'Margini di bilancio',
  chiavi:['basi-5-2','az-2-02','studio-Bi1-1','aula-Bi1-3','studio-Bi1-4','studio27-I-036.4','studio27-I-036.6','studio-Bi2-6'],
  obiettivo:'Ricostruisci i risultati di un produttore, confronta due imprese per euro di vendite e difendi una rettifica davanti al comitato.',
  pre:'Un ricavo è il corrispettivo che l’impresa matura, un costo è il valore delle risorse consumate. Il saldo in banca può muoversi in altre date. Se prendi la parte e la dividi per il totale trovi una frazione. Moltiplicandola per cento la leggi su una base comune. Tieni tutti gli importi nella stessa unità.',
  previsione:'Velonda vende un vecchio capannone con un guadagno. Il margine operativo pubblicato sale, ma il prezzo delle bici e tutti i costi della produzione restano invariati. Diresti che la fabbrica è diventata più efficiente?',
  intuizione:'Immagina che due negozi vendano le stesse bici e che uno solo venda anche il proprio edificio. Se il guadagno sulla vendita dell’immobile entra nel risultato operativo, quel negozio può sembrare più redditizio a parità di lavoro. Per capire che cosa può ripetersi, separa ciò che viene dalla vendita di bici da ciò che viene dalla dismissione.',
  passi,limite:'Con ricavi nulli il margine sui ricavi è indefinito. Con vendite molto basse una sola voce può dominare il rapporto. Una banca che guadagna soprattutto da interessi richiede basi di confronto diverse. Anche fra produttori, EBITDA e flusso di cassa possono divergere se i clienti ritardano i pagamenti, crescono le scorte o occorrono nuovi macchinari.',
  esempio:{c:1200,a:50,g:20},leve:[['c','Costo del venduto',1000,1400,20,'mila €'],['a','Costo eccezionale',0,80,10,'mila €'],['g','Guadagno eccezionale',0,80,10,'mila €']],
  esperimento:'Alza il guadagno eccezionale da 20 a 80. Quale margine rimane stabile dopo le rettifiche? Poi aumenta il costo del venduto da 1200 a 1280. Confronta il margine EBIT ordinario con il 13% dell’anno precedente.',
  simula,prove:[calcolo,scelta,errore,inverso,confronto,decisione].flatMap(fn=>[fn(false),fn(true)])};
})());

