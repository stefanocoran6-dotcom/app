// I parametri degli esempi sono gli stessi dei cursori LAB78.
// Ogni primo caso cambia un dato. Il secondo mette alla prova un presupposto.
const esperimenti91=(()=>{
 const T=String.raw;
 const prova=(domanda,corretta,e1,e2,soluzione)=>({domanda,scelte:[corretta,e1,e2],soluzione});
 const os=(cap)=>['OpenStax · Principles of Finance','https://openstax.org/books/principles-finance/pages/'+cap+'-summary'];
 return {
 'Nu1-1':{
  titolo:'Quanto offriresti oggi?',
  previsione:'Nora riceverà 105 € fra un anno. Se oggi può ottenere lo stesso incasso investendo meno, quale prezzo le sembrerà equo?',
  idea:'Il valore attuale (present value) V₀ è il capitale che, investito oggi al tasso annuo effettivo r, produce la somma futura F fra un anno. Confronta incassi di pari rischio, senza costi. Per risalire al capitale dividi per il fattore di crescita.',
  formula:T`V_0=\frac{F}{1+r}`,
  esempio:T`V_0=\frac{105}{1+0{,}05}=100\text{ €}`,
  lettura:'Con il 5% scritto come 0,05, i 100 € di oggi generano 5 € di interessi. Alza il tasso col cursore e controlla che il prezzo scenda.',
  fonte:os(7),
  casi:[
   prova('Il pagamento resta di 105 € e il tasso sale al 12%. Qual è il nuovo valore attuale?',
    ['Meno di 100 €','Al 12% ogni euro di oggi produce di più. Per raggiungere 105 € bastano 93,75 €.'],
    ['Sempre 100 €','Il pagamento futuro resta uguale. Cambia la somma da investire per ottenerlo.'],
    ['Più di 100 €','Hai seguito l’effetto del tasso su un capitale che cresce. Qui stai tornando indietro di un anno.'],
    T`V_0=\frac{105}{1+0{,}12}=93{,}75\text{ €}`),
   prova('Il tasso scende a zero. Il pagamento sicuro viene spostato dalla fine del primo anno alla fine del secondo. Se anche il secondo anno rende zero, cosa succede oggi?',
    ['Il valore resta 105 €','Senza interessi né costi, un anno di attesa in più non cambia il valore calcolato.'],
    ['Il valore si dimezza','Il numero di anni è un esponente del fattore di crescita. Dividere per due supporrebbe un fattore totale di due.'],
    ['Il valore si azzera','Con tasso zero si annullano gli interessi. Il capitale rimane.'],
    T`V_0=\frac{105}{(1+0)^2}=105\text{ €}`)
  ]},
 'Az2-7':{
  titolo:'Il prezzo di una crescita perpetua',
  previsione:'Velonda promette 6 € per azione fra un anno. I dividendi poi cresceranno ogni anno per sempre. Se la crescita si avvicina al rendimento richiesto, il prezzo si stabilizza?',
  idea:'Nel modello di Gordon (Gordon growth model) D₁ è il primo dividendo futuro in euro, r il rendimento annuo richiesto e g la crescita annua costante. Ogni dividendo attualizzato è il precedente moltiplicato per (1 + g)/(1 + r). La somma converge se quel rapporto è sotto uno, qui con g minore di r.',
  formula:T`V_0=\frac{D_1}{r-g},\quad g<r`,
  esempio:T`V_0=\frac{6}{0{,}08-0{,}02}=100\text{ €}`,
  lettura:'Il prezzo di 100 € implica il 6% di dividendo iniziale. Con il 2% di crescita si ritrova l’8% richiesto. Aumenta g e osserva quanto diventa sensibile la stima.',
  fonte:os(11),
  casi:[
   prova('A rendimento richiesto invariato dell’8%, la crescita passa dal 2% al 5%. Quale prezzo dà il modello per il primo dividendo di 6 €?',
    ['200 €','La differenza fra i tassi passa dal 6% al 3%. Dimezzando il divisore, il prezzo raddoppia. Il modello qui tiene fermo il primo dividendo: nella realtà, per crescere di più, spesso se ne paga uno più basso.'],
    ['103 €','I tre punti in più agiscono su tutti i pagamenti futuri. Aggiungere il 3% al vecchio prezzo trascura questo effetto.'],
    ['210 €','I 6 € sono già il dividendo del primo anno. Moltiplicarli ancora per 1,05 anticipa la crescita di un anno.'],
    T`V_0=\frac{6}{0{,}08-0{,}05}=200\text{ €}`),
   prova('Un analista ipotizza g e r entrambi all’8% per sempre. Come giudichi la stima?',
    ['Serve un’altra ipotesi di lungo periodo','Ogni termine attualizzato resta positivo e costante. Puoi modellare una fase di crescita elevata e poi una crescita sostenibile inferiore a r.'],
    ['Il titolo vale zero','Il denominatore si annulla, mentre i dividendi rimangono positivi. La somma non ha un valore finito.'],
    ['Basta fermare il cursore al 7%','Il limite grafico impedisce una divisione per zero. La scelta del tasso richiede comunque una motivazione economica.'],
    T`\frac{1+g}{1+r}=\frac{1+0{,}08}{1+0{,}08}=1`)
  ]},
 'Fo1-4':{
  titolo:'Quanto costa un punto all’anno?',
  previsione:'Due fondi partono da 10.000 €. Per ipotesi, dopo i costi rendono il 6% e il 5% ogni anno. Il divario cresce sempre di 100 €?',
  idea:'Con la capitalizzazione composta (compounding), il rendimento di ogni anno si applica al saldo aggiornato. Investi una volta il capitale C, reinvesti i proventi per n anni e trascuri imposte, versamenti e prelievi. Sottrai i due montanti per misurare la differenza Δ in euro.',
  formula:T`\Delta=C\big[(1+r_A)^n-(1+r_B)^n\big]`,
  esempio:T`\Delta=10000\big[(1+0{,}06)^2-(1+0{,}05)^2\big]=211\text{ €}`,
  lettura:'I tassi annui netti rₐ e rᵦ producono 11.236 € e 11.025 € dopo due anni. Prova prima un anno e poi trenta. In un fondo reale il rendimento può cambiare.',
  fonte:['SEC · Understanding Fees','https://www.investor.gov/introduction-investing/getting-started/understanding-fees'],
  casi:[
   prova('Ai medesimi tassi, dopo tre anni quanto separa i due saldi?',
    ['333,91 €','Il fondo con il rendimento superiore reinveste anche il vantaggio accumulato ogni anno.'],
    ['300 €','Hai sommato tre differenze da 100 €. Questo equivale ad applicare il divario sempre al capitale iniziale.'],
    ['100 €','Questa è la differenza al termine del primo anno. Mancano due anni di reinvestimento.'],
    T`\Delta=10000\big[(1+0{,}06)^3-(1+0{,}05)^3\big]=333{,}91\text{ €}`),
   prova('Ora ciascun fondo distribuisce ogni anno tutti i guadagni in contanti. Il denaro distribuito resta fermo a tasso zero e il capitale investito resta di 10.000 €. Come cambia il divario dopo tre anni?',
    ['Scende a 300 €','Il vantaggio di 100 € l’anno rimane in contanti. Il capitale che produce rendimento è identico ogni anno.'],
    ['Resta 333,91 €','Quel risultato presuppone che tutti i guadagni siano reinvestiti al tasso del rispettivo fondo.'],
    ['Si annulla','I capitali investiti sono uguali ma i pagamenti distribuiti ogni anno sono differenti.'],
    T`\Delta=3\cdot10000\cdot(0{,}06-0{,}05)=300\text{ €}`)
  ]},
 'Ob1-4':{
  titolo:'Una stima del rischio di tasso',
  previsione:'Un’obbligazione a flussi fissi vale 10.000 €. Se sale il rendimento richiesto, quali condizioni rendono meno affidabile una stima lineare della perdita?',
  idea:'La durata finanziaria modificata (modified duration) D misura la sensibilità del prezzo P al rendimento annuo y. Più il tasso sale, più si scontano gli stessi incassi futuri. Con D pari a 6 e una variazione di b punti base, usa Δy = b/10.000. Un punto base vale 0,01 punti percentuali.',
  formula:T`\Delta P\approx-P\cdot D\cdot\frac{b}{10000}`,
  esempio:T`\Delta P\approx-10000\cdot6\cdot\frac{50}{10000}=-300\text{ €}`,
  lettura:'Il segno meno indica un calo. Il simulatore esprime la perdita come importo positivo, qui 300 €, pari al 3% del valore iniziale. Mantieni fermi flussi e data di valutazione.',
  fonte:['FINRA · Duration','https://syndication.finra.org/content/duration-what-interest-rate-hike-could-do-your-bond-portfolio'],
  casi:[
   prova('Con lo stesso titolo e un rialzo di 75 punti base, quale variazione di prezzo stimi?',
    ['−450 €','Il rendimento sale di 0,0075 in decimali. Moltiplicato per 6 dà una perdita stimata del 4,5%.'],
    ['+450 €','Il cursore mostra la perdita in valore assoluto. La variazione di prezzo richiesta ha segno negativo.'],
    ['−75 €','Hai applicato direttamente la variazione del rendimento al valore del titolo. Manca il fattore di sensibilità 6.'],
    T`\Delta P\approx-10000\cdot6\cdot\frac{75}{10000}=-450\text{ €}`),
   prova('Dopo un rialzo di 200 punti base il simulatore indica una perdita di 1.200 €. Per conoscere il prezzo teorico con il nuovo rendimento, cosa faresti?',
    ['Attualizzerei di nuovo tutti i flussi','La relazione prezzo-rendimento è curva. La duration usa la pendenza iniziale e l’errore può crescere con l’ampiezza dello shock.'],
    ['Userei 8.800 € come prezzo esatto','Quella è una stima lineare. La sensibilità può cambiare lungo la curva.'],
    ['Ridurrei le cedole del 12%','I pagamenti contrattuali restano fissi. Cambia il tasso con cui li riporti a oggi.'],
    T`\Delta P\approx-10000\cdot6\cdot\frac{200}{10000}=-1200\text{ €}`)
  ]},
 'Fi1-1':{
  titolo:'Il progetto ripaga l’attesa?',
  previsione:'Velonda investe 100 € oggi per ricevere 108 € fra un anno. È sufficiente incassare 8 € in più per creare valore?',
  idea:'Il valore attuale netto (net present value, VAN) misura il guadagno in euro di oggi rispetto a un’alternativa di pari rischio. Attualizza l’incasso F al costo annuo del capitale r e sottrai l’investimento iniziale I, già espresso a oggi. Qui il progetto ha un solo incasso.',
  formula:T`VAN=\frac{F}{1+r}-I`,
  esempio:T`VAN=\frac{108}{1+0{,}10}-100\approx-1{,}82\text{ €}`,
  lettura:'L’alternativa al 10% porterebbe 100 € a 110 €. Il progetto paga 2 € in meno fra un anno, equivalenti a 1,82 € oggi. Cerca sul cursore il tasso che annulla il VAN.',
  fonte:os(16),
  casi:[
   prova('Il costo del capitale è ora il 4%. Flussi e date sono invariati. Quanto valore crea il progetto oggi?',
    ['Circa 3,85 €','Fra un anno guadagni 4 € oltre l’alternativa al 4%. A oggi, quei 4 € valgono un po’ meno.'],
    ['4 €','È il vantaggio fra un anno. Devi ancora attualizzarlo.'],
    ['8 €','Hai sottratto importi riferiti a due date diverse, ignorando quanto potrebbe rendere l’alternativa.'],
    T`VAN=\frac{108}{1+0{,}04}-100\approx3{,}85\text{ €}`),
   prova('Al costo dell’8% annuo il progetto era in pareggio. L’incasso di 108 € slitta di un anno. Cosa succede?',
    ['Il VAN diventa negativo','Il capitale resta impegnato un anno in più senza alcun incasso aggiuntivo.'],
    ['Il VAN resta nullo','All’8% il pareggio vale per una durata di un anno. Ora il fattore di sconto si applica due volte.'],
    ['Il VAN diventa positivo','Il tempo in più farebbe maturare interessi se la somma aumentasse. L’incasso resta di 108 €.'],
    T`VAN=\frac{108}{(1+0{,}08)^2}-100\approx-7{,}41\text{ €}`)
  ]},
 'Po1-1':{
  titolo:'Due rischi che si compensano',
  previsione:'Nora investe metà in ciascuno di due titoli. Entrambi hanno volatilità annua del 20%. Basta che i rendimenti siano incorrelati per annullare il rischio?',
  idea:'La volatilità (volatility) σ misura la dispersione dei rendimenti. La correlazione (correlation) ρ descrive quanto si muovono insieme. Con pesi uguali e volatilità uguali, la varianza del portafoglio è la somma di due contributi pari a σ²/4 e di un termine comune ρσ²/2. Estrai la radice per tornare alla volatilità annua σₚ.',
  formula:T`\sigma_p=\sigma\sqrt{\frac{1+\rho}{2}}`,
  esempio:T`\sigma_p=0{,}20\sqrt{\frac{1+0}{2}}\approx14{,}14\%`,
  lettura:'Con correlazione nulla rimane parte del rischio di entrambi i titoli. Sul cursore −50% indica ρ = −0,50. Confronta gli estremi assumendo parametri stabili.',
  fonte:os(15),
  casi:[
   prova('Con ρ = −0,50, quali oscillazioni annue stimi per il portafoglio?',
    ['10%','La varianza scende a un quarto di quella del singolo titolo. La volatilità si dimezza.'],
    ['5%','Hai applicato direttamente il fattore della varianza. Per la volatilità devi estrarne la radice.'],
    ['0%','Il movimento opposto è parziale. Per la compensazione perfetta, in questo modello, serve ρ = −1.'],
    T`\sigma_p=0{,}20\sqrt{\frac{1+(-0{,}50)}{2}}=10\%`),
   prova('La correlazione diventa −1, ma i pesi cambiano al 75% e 25% con la stessa volatilità del 20%. La compensazione resta perfetta?',
    ['No, resta il 10% di volatilità','I due contributi si oppongono ma hanno ampiezza diversa. Rimane il valore assoluto della loro differenza.'],
    ['Sì, perché la correlazione è −1','Per annullarsi le oscillazioni devono anche avere lo stesso peso dopo aver incluso la volatilità.'],
    ['No, resta il 20% di volatilità','La compensazione parziale riduce ancora il rischio. Sommare le esposizioni corrisponderebbe a correlazione positiva perfetta.'],
    T`\sigma_p=\lvert0{,}75\cdot0{,}20-0{,}25\cdot0{,}20\rvert=10\%`)
  ]},
 'Ec1-3':{
  titolo:'Il prezzo torna indietro?',
  previsione:'Un paniere di beni da 100 € rincara del 10%. Se l’anno dopo i prezzi aumentano più lentamente, la spesa scende?',
  idea:'L’inflazione (inflation) è la variazione percentuale del livello dei prezzi. In questo esempio semplificato compri lo stesso paniere ogni anno. P₀ è il costo iniziale in euro, π₁ e π₂ sono i tassi dei due anni in decimali. Il secondo tasso si applica al prezzo del primo anno.',
  formula:T`P_2=P_0(1+\pi_1)(1+\pi_2)`,
  esempio:T`P_2=100(1+0{,}10)(1+0{,}02)=112{,}20\text{ €}`,
  lettura:'Il 2% si calcola su 110 €. La crescita rallenta, ma spendi altri 2,20 €. Prova sul cursore prima zero e poi un tasso negativo.',
  fonte:['BCE · Misurare l’inflazione','https://www.ecb.europa.eu/stats/macroeconomic_and_sectoral/hicp/html/index.en.html'],
  casi:[
   prova('Dopo il rincaro del 10%, il secondo anno porta un calo dei prezzi del 10%. Quanto spendi?',
    ['99 €','L’aumento era di 10 € e la riduzione è di 11 €, perché parte da una base più alta.'],
    ['100 €','Sommare le due percentuali trascura che si applicano a prezzi diversi.'],
    ['90 €','Hai applicato il calo del 10% al costo iniziale anziché ai 110 € del primo anno.'],
    T`P_2=100(1+0{,}10)(1-0{,}10)=99\text{ €}`),
   prova('Dopo il primo rincaro, quale calo percentuale riporta esattamente il costo da 110 € a 100 €, prima degli arrotondamenti?',
    ['10/110, circa il 9,09%','La riduzione richiesta è 10 €. Dividi per la base da cui si scende, cioè 110 €.'],
    ['10/100, cioè il 10%','100 € è la base del primo aumento. Ora il paniere costa 110 €.'],
    ['Zero, basta fermare l’inflazione','Con prezzi invariati il paniere resta a 110 €. Per tornare a 100 € serve una riduzione.'],
    T`\pi_2=\frac{P_2}{P_1}-1=\frac{100}{110}-1\approx-9{,}09\%`)
  ]},
 'As1-3':{
  titolo:'Il costo atteso di una polizza',
  previsione:'Su 2.000 polizze annuali simili sono attesi 100 sinistri. Se raddoppiano sia il numero di polizze sia i sinistri, come cambia il costo per cliente?',
  idea:'Il premio puro (pure premium) P ripartisce il costo atteso dei sinistri su E polizze esposte per un intero anno. Moltiplica la frequenza attesa N/E, in sinistri per polizza, per il costo medio S in euro per sinistro. Trascuriamo spese, margini, imposte e attualizzazione.',
  formula:T`P=\frac{N}{E}\cdot S`,
  esempio:T`P=\frac{100}{2000}\cdot1600=80\text{ €}`,
  lettura:'Su 2.000 polizze, 80 € ciascuna coprono in media 160.000 € di danni. Il totale effettivo può essere molto diverso. Nel simulatore cambia solo il numero atteso di sinistri.',
  fonte:['Casualty Actuarial Society · Distributions for Actuaries','https://www.casact.org/sites/default/files/database/monographs_papers_02-bahnemann.pdf#page=175'],
  casi:[
   prova('Su 2.000 polizze i sinistri attesi salgono a 150, sempre da 1.600 € in media. Quale premio puro annuo risulta?',
    ['120 €','Il costo atteso di 240.000 € viene suddiviso fra tutte le polizze.'],
    ['1.600 €','Questa è la severità media, ossia il costo per sinistro. La polizza può non generare alcun sinistro.'],
    ['240.000 €','Questo è il costo atteso dell’intero portafoglio. Dividilo per le 2.000 esposizioni annuali.'],
    T`P=\frac{150}{2000}\cdot1600=120\text{ €}`),
   prova('Ora ci sono 4.000 polizze e 200 sinistri attesi, sempre da 1.600 €. Il premio puro per polizza cambia rispetto all’esempio iniziale?',
    ['Resta 80 €','I due conteggi raddoppiano insieme. La frequenza e il costo medio restano uguali.'],
    ['Sale a 160 €','Raddoppia il costo complessivo, ma raddoppiano anche le esposizioni che lo sostengono.'],
    ['Scende a 40 €','Divideresti lo stesso costo per il doppio delle polizze. Anche il costo atteso totale è raddoppiato.'],
    T`P=\frac{200}{4000}\cdot1600=80\text{ €}`)
  ]},
 'As2-3':{
  titolo:'Quanto rimane da pagare?',
  previsione:'Una compagnia ha già pagato parte dei sinistri di un anno. Se accelera i pagamenti, è ancora sensato usare lo stesso fattore storico?',
  idea:'Il fattore di sviluppo (development factor) f moltiplica i pagamenti cumulati P per stimare il costo finale. La riserva residua R in questo modello semplificato, in euro e senza attualizzazione, copre solo i pagamenti futuri. Sottrai quindi dal costo finale quanto è già uscito.',
  formula:T`R=P\cdot f-P=P(f-1)`,
  esempio:T`R=150\cdot1{,}30-150=45\text{ €}`,
  lettura:'Se 150 € sono già usciti e ne prevedi altri 45 €, la stima finale è 195 €. Usa il cursore per cambiare il pagato mantenendo f costante, poi chiediti se i tempi di pagamento sono comparabili.',
  fonte:['Casualty Actuarial Society · Claim Reserving','https://www.casact.org/sites/default/files/presentation/clrs_2009_handouts_gs1claimreserving.pdf#page=18'],
  casi:[
   prova('Il pagato cumulato di un altro gruppo è 200 € e il fattore resta 1,30. Quanto manca?',
    ['60 €','Dai 260 € di costo finale togli i 200 € già liquidati.'],
    ['260 €','Questa è la stima finale comprensiva dei pagamenti già effettuati.'],
    ['30 €','È il residuo su 100 € pagati. Qui la base è doppia.'],
    T`R=200\cdot1{,}30-200=60\text{ €}`),
   prova('La compagnia anticipa le liquidazioni. Su sinistri con identico costo finale di 260 € ora ha già pagato 240 €. Che errore produce il vecchio fattore 1,30?',
    ['Sovrastima il residuo','Il fattore storico proietta 72 € ancora da pagare, mentre ne restano 20 €. Il pagamento anticipato ha cambiato il profilo temporale.'],
    ['Sottostima il residuo','Con più pagato a parità di costo finale il residuo scende. Il vecchio modello lo farebbe crescere.'],
    ['Nessun errore perché il costo finale è stabile','Per usare lo stesso fattore serve stabilità anche nella frazione già pagata.'],
    T`R_{\text{storico}}=240(1{,}30-1)=72\text{ €},\quad R_{\text{effettivo}}=260-240=20\text{ €}`)
  ]},
 'As3-3':{
  titolo:'Il beneficio di diversificazione',
  previsione:'Due rischi richiedono separatamente 30 e 40 milioni di euro. In quali condizioni il capitale complessivo raggiunge la loro somma?',
  idea:'In questo modello didattico a due rischi A e B sono i capitali singoli in milioni di euro. La correlazione (correlation) ρ pesa il termine comune. La radice riporta il risultato K alla stessa unità dei capitali. Per un calcolo regolamentare servono i moduli e i coefficienti applicabili.',
  formula:T`K=\sqrt{A^2+B^2+2\rho AB}`,
  esempio:T`K=\sqrt{30^2+40^2+2\cdot0\cdot30\cdot40}=50\text{ milioni di €}`,
  lettura:'Con correlazione nulla risparmi 20 milioni rispetto alla somma di 70. Il cursore usa percentuali per rappresentare la correlazione, quindi 50% indica ρ = 0,50.',
  fonte:['EIOPA · Coefficienti di correlazione','https://www.eiopa.europa.eu/rulebook/solvency-ii-single-rulebook/article-5756_en'],
  casi:[
   prova('Se ρ sale a 0,50 con capitali invariati, quanto capitale richiede il modello?',
    ['Circa 60,83 milioni','Il termine comune aggiunge 1.200 sotto la radice. Il capitale sale e rimane inferiore alla somma.'],
    ['50 milioni','Questo è il risultato ottenuto eliminando il termine comune, come se ρ fosse zero.'],
    ['70 milioni','Sommi i capitali come se la correlazione fosse pari a uno.'],
    T`K=\sqrt{30^2+40^2+2\cdot0{,}50\cdot30\cdot40}\approx60{,}83\text{ milioni di €}`),
   prova('Con ρ = 1 quanto capitale risparmi per diversificazione?',
    ['Zero','Il radicando è il quadrato della somma. L’aggregazione coincide con i 70 milioni richiesti separatamente.'],
    ['20 milioni','Questo beneficio corrisponde a correlazione nulla. A correlazione perfetta scompare.'],
    ['70 milioni','Quello è il capitale richiesto. Il beneficio è la differenza fra la somma e il requisito aggregato.'],
    T`A+B-K=30+40-\sqrt{30^2+40^2+2\cdot1\cdot30\cdot40}=0`)
  ]},
 'As3-9':{
  titolo:'Quanta copertura rimane?',
  previsione:'Un’impresa assicurativa ha fondi propri ammissibili per 135 milioni di euro. Può peggiorare la copertura anche se conserva tutti i fondi?',
  idea:'Il rapporto di copertura (solvency ratio) confronta i fondi propri ammissibili F con il requisito patrimoniale di solvibilità (Solvency Capital Requirement, SCR). Entrambi sono in milioni di euro alla stessa data. Il rapporto percentuale dice quanti euro ammissibili ci sono per ogni 100 € richiesti.',
  formula:T`C=\frac{F}{SCR}\cdot100\%`,
  esempio:T`C=\frac{135}{125}\cdot100\%=108\%`,
  lettura:'Qui il margine è di 10 milioni, pari all’8% del requisito. Il cursore tiene fermo lo SCR. In uno scenario di stress possono muoversi entrambe le grandezze. Questa misura da sola non descrive la liquidità disponibile.',
  fonte:['UE · Solvibilità II, art. 100 · 17 dicembre 2026','https://www.eiopa.europa.eu/rulebook/solvency-ii-single-rulebook/article-2187_en'],
  casi:[
   prova('I fondi ammissibili scendono a 120 milioni e lo SCR rimane 125. Come leggi il nuovo rapporto?',
    ['96%, mancano 5 milioni','Per raggiungere i 125 milioni richiesti servono altri 5 milioni ammissibili, mantenendo lo SCR fermo.'],
    ['104,17%, rimane un margine','Hai invertito numeratore e denominatore. Misura i fondi in rapporto al requisito.'],
    ['95%, mancano 5 punti','La carenza di 5 milioni è pari al 4% di 125 milioni. Non puoi sottrarre milioni da una percentuale.'],
    T`C=\frac{120}{125}\cdot100\%=96\%`),
   prova('I fondi restano 135 milioni ma lo SCR sale da 125 a 150 milioni. Che cosa conclude il comitato?',
    ['Copertura al 90% con carenza di 15 milioni','Cresce il denominatore e i fondi ammissibili ora risultano inferiori al nuovo requisito.'],
    ['Copertura al 108% perché i fondi sono invariati','Stai mantenendo fermo anche il denominatore, che invece è cambiato.'],
    ['Copertura al 111,11%','Dividere 150 per 135 descrive il requisito per euro disponibile, il reciproco della misura richiesta.'],
    T`C=\frac{135}{150}\cdot100\%=90\%`)
  ]}
 };
})();
function Esperimento91({nav,id}){
 const s=useS2(),m=esperimenti91[id],r=s.esperimenti91?.[id]||{},ref=useRef(null);
 if(!m)return null;
 const giro=r.giro||0,c=m.casi[giro%2],ordine=ordine84(id,giro);
 const salva=p=>s2set(st=>({esperimenti91:{...st.esperimenti91,[id]:{...st.esperimenti91?.[id],...p}}}));
 const invia=()=>{if(r.scelta!=null&&!r.consegnata)salva({ok:r.scelta===0||!!r.ok,consegnata:true})};
 const altro=()=>{
  salva({giro:giro+1,scelta:null,consegnata:false});
  requestAnimationFrame(()=>ref.current?.scrollIntoView({block:'start'}));
 };
 return html`<${Page79} nav=${nav} title=${m.titolo} pose="insegna" pill="Esperimento" color="#caf0d8">
  <div class="p84 percorso86">
    <div class="problema84"><small>Fai una previsione</small><h2>${m.previsione}</h2></div>
    <p>${m.idea}</p>
    <${Equazione84} tex=${m.formula}/>
    <div><h3>Esempio svolto</h3><${Equazione84} tex=${m.esempio}/></div>
    <p>${m.lettura}</p>
    <${Prova78} id=${id}/>
    <div ref=${ref} class="p84">
     <small>${giro%2?'Cambia un’ipotesi':'Applica il metodo'}</small>
     <h2>${c.domanda}</h2>
     ${ordine.map((j,k)=>html`<div key=${j} class="p84">
       <button type="button" class="opz84" disabled=${!!r.consegnata} aria-pressed=${r.scelta===j} onClick=${()=>salva({scelta:j})}>
        <b>${['A','B','C'][k]}</b><span>${c.scelte[j][0]}</span></button>
       ${r.consegnata&&html`<div class=${'nota84'+(j===0?' giusta84':j===r.scelta?' errore84':'')}>
        <b>${j===0?'Risposta corretta':j===r.scelta?'La tua risposta':'Dove si sbaglia'}</b><p>${c.scelte[j][1]}</p></div>`}
     </div>`)}
     ${!r.consegnata?html`<button type="button" class="btn84" disabled=${r.scelta==null} onClick=${invia}>Controlla la risposta</button>`:html`<div class="p84">
      <div role="status"><h3>${r.scelta===0?'Hai centrato il punto':'Rivedi il ragionamento'}</h3>
       <${Equazione84} tex=${c.soluzione}/></div>
      <button type="button" class="btn84 soft84" onClick=${altro}>${r.scelta===0?'Cambia scenario':'Riprova con un altro caso'}</button>
     </div>`}
    </div>
    <a class="source78" target="_blank" rel="noopener noreferrer" href=${m.fonte[1]}>Leggi la fonte · ${m.fonte[0]} ↗</a>
  </div>
 <//>`;
}
