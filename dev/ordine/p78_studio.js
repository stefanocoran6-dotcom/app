/* IT78 */
// In italiano le rotte e le materie usano le stesse unità e lo stesso registro di completamento.
function corsiStudio() {
  const lista = [];
  for (const m of MAPPA.mat) for (const c of m.corsi) {
    const casi = CASI78[c.k];
    if (!casi || (m.p && m.p !== COUNTRY) || (m.l && m.l !== LANG)) continue;
    const id = 'studio-' + c.k, [color,ico] = CAT_STILE[m.c];
    MAPPA_APP[c.k] = id;
    const units = c.ch.map(([name],i) => {
      const [title,q,right,wrong,exp,decision,answer] = casi[i];
      const key = id + '-' + (i + 1);
      const ans = Array.from(key + title).reduce((a,b) => a + b.charCodeAt(0),0) % 2;
      const ex = [{type:'mcq',q,options:ans ? [wrong,right] : [right,wrong],ans,exp}];
      if(key==='studio-Nu1-1'){
        ex[0]={type:'mcq',q:'Nora può ricevere 100 € oggi oppure 105 € fra un anno. Può far crescere i suoi soldi del 5% in un anno, senza rischi né spese. Quale offerta vale di più?',
          options:['100 € oggi','105 € fra un anno','Si equivalgono'],ans:2,exp:'Il 5% di 100 € è 5 €. Investendo oggi, fra un anno Nora ha 105 €, proprio quanto riceverebbe aspettando.',
          note:['Ricevere prima dà tempo per investire, ma qui i 5 € in più compensano esattamente quel tempo.','Stai confrontando due importi in date diverse. Porta prima entrambi alla stessa data.',null]};
      }
      const flow = [{type:'ex',i:0},
        {type:'page', t:'Ora decidi tu', x:decision, deep:{t:'Rileggi il caso', x:q+'\n\n'+exp}},
        {type:'page', t:title, x:answer}];
      if(key==='studio-Nu1-1'){
        flow[1]={type:'page',t:'Valgono uguale!',x:ex[0].exp,deep:{t:'Per andare a fondo',x:exp}};
        flow[2].x=decision+'\\n\\n'+answer;
      }
      const l = {key, title, sym:m.s, minutes:2, ex, flow, breve:true, note:exp};
      return {id:key+'-u',num:i+1,name,pre:[],sections:[{id:key+'-s',name:title,lab:null,lessons:[l]}]};
    });
    lista.push({id,name:m.n + (m.corsi.length>1 ? ' ' + c.k.slice(-1) : ''),badge:m.s,ico,color,group:m.c,ready:true,pace:75,chapters:true,tagline:c.t,learn:[c.fine],units});
  }
  return lista;
}

let rotteMemo78;
function rotte78(){
  if (rotteMemo78) return rotteMemo78;
  const M = mappa();
  return rotteMemo78 = PERCORSI78.map(([title,goal,level,plan],id)=>{
    const caps = plan.split(' ').flatMap(token=>{
      const [key,range] = token.split('.'), course = M.corsi[key];
      if (!course) return [];
      if (!range) return course.caps;
      const [start,end=start] = range.split('-').map(Number);
      return course.caps.slice(start-1,end);
    });
    return {title,goal,level,id,caps};
  });
}
function apri78(nav,x,l){
  if (!x || !x.u) return;
  const c=x.corso.app;
  misAddCourse(c.id);
  if (!misUnits(c).includes(x.u)) misAddUnits([x.u.id]);
  if (l) nav.go('lezione',{key:l.key});
  else nav.go('percorso',{course:c.id,unit:x.u.id});
}
const pulisci78 = s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]+/g,' ').trim();
let indice78;
function cerca78(q){
  if(!indice78) indice78=mappa().caps.flatMap(x=>unitLessons(x.u).map(l=>{
    const head=pulisci78([l.title,x.q,x.corso.title,x.corso.mat.nome,x.corso.code,x.corso.mat.sig==='Fi'?'finanza aziendale corporate finance':'',x.corso.mat.sig==='As'?'attuariale attuario':''].join(' '));
    const body=pulisci78([...(l.flow||l.pages||[]).flatMap(p=>[p.t,p.x,p.deep?.x]),...(l.ex||[]).flatMap(p=>[p.q,p.exp])].join(' '));
    const topics=pulisci78(TEMI78[x.corso.code]?.[x.n-1]||'');
    return {x,l,head,body,topics};
  }));
  const words=pulisci78(q).replace('costo medio ponderato del capitale','wacc').split(' ').filter(Boolean);
  return words.length?indice78.filter(e=>words.every(w=>e.head.includes(w)||e.body.includes(w)||e.topics.includes(w))).map(e=>({...e,programma:words.some(w=>!e.head.includes(w)&&!e.body.includes(w))})).sort((a,b)=>Number(a.programma)-Number(b.programma)||words.reduce((v,w)=>v+Number(b.head.includes(w))-Number(a.head.includes(w)),0)):[];
}

function suggerimento78(){
  const cur=currentCourse(), routes=rotte78();
  if (cur && cur!==BASI) {
    const sig=cur===AZIONI?'Az':cur.id.slice(7,9);
    const id={As:13,Fi:8,Ob:10,Az:9,Bi:7,Fo:1,Po:12,Mi:12,Sa:12,Ec:2,Ca:2,Nu:9,IT:1,De:11,Al:8}[sig];
    if (id!=null) return routes[id];
  }
  return routes[misGet().goal==='work'?7:misGet().goal==='invest'?1:0];
}
function Temi78({u}){
  const l=unitLessons(u)[0];
  if (!l?.breve) return null;
  const id=l.key.slice(7), [code,n]=id.split('-');
  const topics=TEMI78[code][n-1];
  return html`<div class="fl78 scope78">
    <strong>${LAB78[id]?'Caso breve con simulatore':'Caso breve'} · ${l.minutes} min</strong>
    <p>${l.title}</p>
    <details key=${id}><summary>Programma del capitolo</summary>
      <small>Il caso sviluppa un esempio. Il programma completo comprende anche questi argomenti.</small>
      <ul>${topics.split(' · ').map(t=>html`<li key=${t}>${t}</li>`)}</ul>
    </details>
  </div>`;
}
function Laboratori78({nav}){
  useS2();
  const M=mappa();
  return html`<${Flow} top=${html`<div class="o-top o-pad o-rowf" style="gap:12px;padding-bottom:12px"><${IBtn} d=${D_BACK} label="Indietro" onClick=${nav.back}/><h1 class="o-h2">Simulatori</h1></div>`}>
    <div class="o-pad fl78 map78"><p class="o-body">Scegli una domanda, cambia un dato e osserva quanto cambia il risultato.</p>
    ${Object.keys(LAB78).map(id=>{
      const [code,n]=id.split('-'), x=M.corsi[code].caps[n-1], l=unitLessons(x.u)[0];
      return html`<details class="sim78" key=${id}><summary>${l.title}<small>${x.corso.mat.nome}</small></summary>
        <${Prova78} id=${id}/><button class="o-link" onClick=${()=>apri78(nav,x,l)}>Apri il caso completo</button>
      </details>`;
    })}
    </div><//>`;
}
SCREENS.laboratori78=p=>html`<${Laboratori78} ...${p}/>`;

const TEMI78 = {
  "Nu1": [
    "Valore attuale e futuro · Tasso effettivo · Capitalizzazione continua · Somma di flussi · Non arbitraggio",
    "Rendite anticipate, posticipate, perpetue e crescenti · Ammortamento del mutuo · Tasso, tempo e crescita impliciti",
    "Rendimenti di periodo e annualizzati · Medie aritmetica, geometrica e armonica · Prezzo di carico · Lordo, netto, reale e a leva · Tempo e capitale",
    "Media, mediana, moda e quantili · Scarto medio, varianza e deviazione standard · Rischio al ribasso · Asimmetria, code grasse e grafici",
    "Covarianza e correlazione · Nuvola di punti · Causalità, anomalie e legami spuri · Portafoglio a due titoli",
    "Eventi e conteggio dei casi · Valore atteso e varianza · Probabilità condizionata · Alberi · Regola di Bayes",
    "Uniforme, binomiale, normale e lognormale · t di Student, chi quadrato e F · Intervalli · Sicurezza prima di tutto · Monte Carlo",
    "Campionamento, selezione e sopravvivenza · Limite centrale · Errore standard e intervalli di confidenza · Bootstrap e jackknife",
    "Ipotesi nulla · Errori di primo e secondo tipo · P-value e potenza · Test su medie, differenze, varianze e correlazioni · Test non parametrici e indipendenza",
    "Regressione lineare semplice · Ipotesi e stima · R² ed errore standard · Coefficienti · ANOVA · Intervalli di previsione e logaritmi"
  ],
  "Nu2": [
    "Regressione multipla · Ipotesi e coefficienti · R² corretto · Test F · AIC e BIC · Variabili binarie",
    "Specificazione · Eteroschedasticità · Autocorrelazione · Multicollinearità · Osservazioni influenti",
    "Regressione logistica · Probabilità di insolvenza e fusione · Odds ratio · Interpretazione dei coefficienti",
    "Serie storiche · Tendenze lineari e logaritmiche · Modelli autoregressivi · Ritorno alla media · Passeggiata casuale e radice unitaria · Stagionalità · ARCH e cointegrazione · Errore di previsione",
    "Apprendimento supervisionato e non supervisionato · Sovradattamento · Convalida incrociata · Penalizzazione · SVM, vicini, alberi, foreste, componenti principali, gruppi, reti neurali e rinforzo",
    "Dati e testi · Pulizia e variabili · Addestramento · Matrice di confusione, precisione, richiamo, F1 e ROC · Fintech",
    "Backtest · Sopravvissuti, anticipazione dei dati e tentativi multipli · Simulazione storica e Monte Carlo · Sensibilità"
  ],
  "Az2": [
    "Valore intrinseco, liquidazione, continuità, mercato e compratore · Modelli assoluti e relativi · Somma delle parti e sconto da conglomerato · Prezzi errati",
    "Dividendi scontati · Gordon e limiti · Azioni privilegiate · Crescita e rendimento impliciti · Opportunità di crescita e P/E giustificato",
    "Rendimento realizzato, atteso e richiesto · Premio storico, implicito e da sondaggi · CAPM · Beta e leva · Fama-French, liquidità, fattori macro · Metodo a mattoncini · Debito più premio · Rischio paese · WACC",
    "Previsioni dall’alto e dal basso · Ricavi, costi, imposte, circolante e investimenti · Orizzonte, inflazione e concorrenza · ROIC",
    "Dividendi a due o tre fasi · Modello H · Crescita sostenibile · Scomposizione del ROE · Rendimento implicito",
    "FCFF e FCFE da utile, EBIT, EBITDA e cassa operativa · Privilegiate · Dividendi, riacquisti e debito · Flussi reali e nominali · Valore per azione",
    "Valore terminale · Crescita perpetua e multiplo di uscita · Sensibilità e scenari",
    "Comparabili · P/E storico e atteso · Normalizzazione · E/P, PEG, P/B, P/S, prezzo su cassa · Dividendi · EV/EBITDA e vendite · Confronti internazionali · Mediana e media armonica · Tassi, sorprese sugli utili e forza relativa",
    "Utile residuo · Valore economico e di mercato aggiunto · Persistenza · P/B giustificato · q di Tobin · Rettifiche contabili",
    "Metodo patrimoniale · Holding, immobili, risorse naturali e liquidazione",
    "Imprese non quotate · Utili normalizzati e flusso capitalizzato · Extra-rendimenti · Transazioni e quotate simili · Premio dimensionale · Controllo, liquidità e standard di valutazione",
    "Confronto dei metodi · Intervallo di valore · Raccomandazione motivata"
  ],
  "Az3": [
    "Crescita, reddito e inflazione · Dimensione, stile, paese e settore · Dividendi, prestito titoli, commissioni · Voto e dialogo societario",
    "Indice · Replica completa, campionaria e ottimizzata · Fondi, ETF e derivati · Scarto e indici a fattori",
    "Gestione fondamentale e quantitativa · Valore, crescita, qualità e momentum · Attivismo, eventi e arbitraggio statistico · Trappole e analisi di stile",
    "Fattori · Tempismo, peso e ampiezza · Quota e rischio attivo · Budget, costi e capacità · Lungo-corto, 130/30 e neutralità",
    "Mandati indicizzato, valore e lungo-corto · Obiettivi, vincoli e misure"
  ],
  "Ob1": [
    "Emittente, nominale, cedola, scadenza e valuta · Stati, enti, banche e aziende · Creditore e socio",
    "Valore attuale · Relazione prezzo-rendimento · Sopra e sotto la pari · Corso secco, rateo e tel quel · Ritorno a 100 · Prezzi per confronto",
    "Rendimento a scadenza, immediato e semplice · Convenzioni · Mercato monetario a sconto · Cedole, reinvestimento e prezzo",
    "Duration di Macaulay, modificata, approssimata ed effettiva · Valore di un punto base · Convessità · Reinvestimento · Portafoglio e scadenze chiave",
    "Insolvenza, perdita attesa e recupero · Rating · Priorità e clausole · Leva e copertura · Stati ed enti locali · Alto rendimento e spread",
    "Curve a pronti, alla pari e a termine · Forme e trasformazioni · Spread G, I e Z",
    "Zero coupon, ammortamento, fondo di rimborso · Variabili, margine di sconto, crescenti e indicizzate · Richiamabili, put, convertibili e CoCo · Rendimento al richiamo e al peggio",
    "Aste, consorzi e collocamenti privati · Fuori Borsa e regolamento · Eurobond e indici · Pronti contro termine, scarto, carta commerciale, certificati e interbancario",
    "Cartolarizzazione, veicolo, tranche e protezioni · Obbligazioni bancarie garantite · Prestiti auto e carte · Mutui residenziali e commerciali · Contrazione, estensione e sequenze · CDO e CLO",
    "Stato, Velonda e alto rendimento · Prezzo, rendimento, duration e spread"
  ],
  "Ob2": [
    "Limiti del rendimento unico · Tassi a pronti e a termine · Cavalcare la curva · Swap spread",
    "Prezzo unico · Albero binomiale calibrato · Valutazione all’indietro e per percorsi · Monte Carlo",
    "Richiamo e diritto di vendita · OAS · Volatilità e curva · Duration e convessità effettive, unilaterali e per scadenza",
    "Tetto e pavimento · Convertibili · Valore di conversione, premio e confronto con l’azione",
    "Aspettative, liquidità, segmentazione e habitat preferito · Livello, pendenza e curvatura · Volatilità · Vasicek, Cox-Ingersoll-Ross, Ho-Lee e Kalotay-Williams-Fabozzi",
    "Esposizione, insolvenza, perdita e CVA · Punteggi e rating · Modelli strutturali e ridotti · Alberi, spread e cartolarizzazioni",
    "CDS · Eventi, regolamento e indici · Premio iniziale e curva di rischio · Base CDS-obbligazione e strategie",
    "Obbligazione richiamabile di Velonda · Curva, albero, opzione e credito"
  ],
  "Ob3": [
    "Mandati e impegni · Rendimento totale, carry, curva, tassi, credito e cambio · Liquidità, leva e tasse",
    "Immunizzazione singola, multipla e condizionata · Flussi, duration, derivati · Rischio di modello, spread e controparte · Fondo pensione",
    "Replica per fattori · Indicizzazione rafforzata · Scaletta, concentrazione e bilanciere",
    "Curva ferma o mobile · Duration, pendenza, farfalla e convessità · Opzioni, future, swap, valute e scenari",
    "Rischio di credito e spread · Emittenti · Liquidità e code · CDS · Credito internazionale, strutturato ed emergente",
    "Mandato · Obiettivo, riferimento, costruzione, copertura e controllo"
  ],
  "Fo1": [
    "Fondi comuni · Quote e valore netto · Gestore, depositario e patrimonio separato · Diversificazione · Fondi aperti, chiusi e armonizzati",
    "Gestione attiva e passiva · Risultati dei gestori · Costi e struttura dell’indice",
    "ETF · Quotazione e valore netto · Replica fisica, sintetica e a campione · Accumulo e distribuzione · ETC ed ETN",
    "Spese correnti · Negoziazione e spread · Scarto medio e variabilità · Prestito titoli · Ingresso, uscita e performance · Costo composto",
    "Indice, dimensione, replica, domicilio, valuta e copertura · Documento informativo KID · Classi di quote",
    "Portafogli da due a cinque ETF · Nucleo e satelliti · PAC e ribilanciamento · Fondi bilanciati, a scadenza e di fondi",
    "Leva giornaliera e posizioni inverse · Tematici · Scambi e controparte · Premi, sconti e chiusura",
    "Il piano di Nora · Tre ETF · Costi, accumulo e ribassi"
  ],
  "Fo2": [
    "Partecipanti autorizzati · Creazione e rimborso in natura · Arbitraggio e liquidità dei sottostanti",
    "Replica, campionamento, costi e liquidità · Dividendi, ritenute, prestito titoli e ribilanciamenti",
    "Spread effettivo · Premi e sconti · Detenzione · Controparte, regolamento, prestito e chiusura",
    "Liquidità e ribilanciamento · Transizione fra gestori · Esposizioni tattiche, fattori e coperture",
    "Investitori e prodotti · Fondi, mandati, hedge fund e private equity · Gestione attiva e passiva"
  ],
  "De1": [
    "Sottostante e derivato · Forward, risultato a scadenza e controparte",
    "Future · Compensazione centrale · Margini, regolamento giornaliero e posizioni aperte · Mercati regolamentati e OTC",
    "Call e put · Premio, esercizio, scadenza europea e americana · Compratore e venditore · Valore intrinseco e temporale",
    "Swap sui tassi · Sequenza di forward · FRA · Swap su cambi e azioni",
    "Replica e non arbitraggio · Costo di mantenimento, dividendi, magazzino e convenienza · Prezzo e valore di forward e future",
    "Determinanti e limiti del prezzo · Parità put-call e forward · Albero binomiale e probabilità neutrali · Azioni e debito come opzioni",
    "Derivati di credito · Protezione con CDS",
    "Copertura, speculazione e arbitraggio · Leva, liquidità, rischio di base, controparte e sistema · Contabilità di copertura",
    "Velonda · Alluminio, dollaro e debito variabile · Costi e rischi residui"
  ],
  "De2": [
    "Albero binomiale multiperiodale · Esercizio anticipato · Opzioni sui tassi",
    "Black-Scholes-Merton · Ipotesi e formula · Dividendi e valute",
    "Greche · Delta, gamma, theta, vega e rho · Copertura dinamica",
    "Volatilità implicita · Sorriso, superficie e indici",
    "Modello di Black · Future, cap, floor e swaption",
    "Costo di mantenimento · Dividendi e cedole · Azioni, indici, valute e tassi · Fattore di conversione e obbligazione da consegnare",
    "Swap sui tassi · Tasso di equilibrio e valore residuo · Swap su valute e azioni",
    "Put su Velonda · Albero, formula, greche e copertura giornaliera"
  ],
  "De3": [
    "Posizioni sintetiche · Call coperta, put protettiva e collare",
    "Spread rialzisti, ribassisti e di calendario · Straddle e strangle · Sorriso e inclinazione della volatilità",
    "Duration con swap, FRA e future su tassi e obbligazioni",
    "Beta con swap, forward e future azionari · Liquidità e passaggi fra classi",
    "Cambio e portafoglio · Politiche di copertura · Carry e volatilità · Forward, opzioni esotiche e combinazioni · Coperture incrociate e a varianza minima · Emergenti",
    "Future sulla volatilità · Swap di varianza · Attese sui tassi ufficiali",
    "Coperture per una famiglia, un fondo pensione e un esportatore"
  ],
  "Al1": [
    "Immobili residenziali e commerciali · Gestione diretta, fondi e REIT · Reddito netto, tasso di capitalizzazione, leva e indici",
    "Materie prime · Future, contango e backwardation · Rinnovo e garanzia · Terreni e foreste",
    "Infrastrutture nuove ed esistenti · Concessioni e partenariati · Flussi e rischio normativo",
    "Venture capital · Crescita e acquisizioni a debito · Uscite · Credito privato, mezzanino, situazioni difficili e finanziamento unico",
    "Hedge fund · Strategie azionarie, su eventi, valore relativo, macro e tendenza · Multi-strategia · Leva e riscatti",
    "Registro distribuito e convalida · Bitcoin, stablecoin, token e finanza decentralizzata · Fondi, future, custodia, frodi e regole",
    "Coinvestimenti · Soci gestori e investitori · Richiami · Commissioni, soglia minima, massimo storico, recupero e restituzione · Cascata dei pagamenti",
    "Curva a J · TIR e multipli · Leva e costi · Perizie, limiti ai rimborsi e distorsioni dei dati",
    "Investimenti alternativi nel portafoglio · Liquidità e diversificazione"
  ],
  "Al2": [
    "Valutazione per reddito, costo e confronto · Verifiche e indici immobiliari",
    "Società immobiliari quotate · Valore netto per azione · FFO e AFFO · Multipli",
    "Valore pre-money e post-money · Diluizione · Venture capital · LBO, clausole, distribuzioni, residuo, TIR e costi",
    "Cicli delle materie prime · Prezzi, magazzino e teorie dei future · Rendimento, swap e indici",
    "Strategie dei fondi speculativi · Leva e liquidità · Analisi per fattori",
    "Acquisizione di Pedalta · Prezzo, leva, uscita e rendimento"
  ],
  "Bi1": [
    "Conto economico · Cinque passi per i ricavi · Competenza, costi e margini · Attività cessate e voci eccezionali · Utile per azione e bilancio percentuale",
    "Rendiconto finanziario · Attività operative, investimenti e finanziamenti · Metodo diretto e indiretto · Cassa libera",
    "Stato patrimoniale · Crediti, magazzino, impianti, intangibili e avviamento · Strumenti finanziari, debiti e capitale netto",
    "Attività, liquidità, solidità e redditività · DuPont e ROE · Confronti storici e settoriali · Previsioni",
    "Rimanenze · FIFO, costo medio, LIFO e riserva · Svalutazioni, margini e indici",
    "Capitalizzazione e spesatura · Ammortamento e vita utile · Perdite di valore, rivalutazioni e cessioni · Beni immateriali",
    "Imposte correnti e differite · Differenze temporanee e permanenti · Attività e passività fiscali · Aliquota effettiva",
    "Obbligazioni, costo ammortizzato e interesse effettivo · Leasing per le due parti · Pensioni",
    "Principi internazionali e statunitensi · Note e relazione sulla gestione · Revisione, giudizi e qualità dei dati · Segnali di manipolazione",
    "Velonda · Lettura incrociata di tre prospetti, indici e giudizio"
  ],
  "Bi2": [
    "Partecipazioni · Strumenti finanziari e società collegate · Patrimonio netto e consolidamento · Avviamento, minoranze, controllo congiunto e veicoli",
    "Prestazione definita · Impegni, attività, costo e ipotesi · Retribuzione in azioni e opzioni",
    "Valuta funzionale · Cambio corrente, metodo temporale e iperinflazione · Effetti su vendite, margini e imposte",
    "Banche · Capitale, attivi, gestione, utili, liquidità e sensibilità · Assicurazioni danni e vita",
    "Qualità di utili, cassa e patrimonio · Competenze anomale · Punteggi di manipolazione e fallimento",
    "Rettifiche per leasing, riserve, costi capitalizzati e voci non ricorrenti · Modello a tre prospetti",
    "Velonda e Pedalta · Utili uguali e cassa diversa"
  ],
  "Fi1": [
    "Valore attuale netto VAN · Tasso interno di rendimento TIR · Tempo di rientro e ROIC · Flussi incrementali · Opzioni reali",
    "Utili, debito e azioni · Leva · Modigliani e Miller · Scudo fiscale, dissesto, compromesso e costi di agenzia · Gerarchia finanziaria e ciclo di vita",
    "Costo di debito e azioni · Pesi di mercato · WACC e rischio del progetto",
    "Capitale circolante · Ciclo di conversione della cassa · Liquidità a breve · Crediti, scorte e fornitori",
    "Dividendi e riacquisti · Teorie, segnali, imposte e politiche distributive · Effetti per azione e sostenibilità",
    "Forme di impresa · Conflitti fra portatori di interesse · Governo societario, assemblea, consiglio, comitati e compensi · Rischi ESG",
    "Stabilimento elettrico · Flussi, tasso, finanziamento e dividendi"
  ],
  "Fi2": [
    "Debito senza rating · Costo delle azioni e premio al rischio · Rischio paese · Imprese non quotate",
    "Fusioni e acquisizioni · Operazioni orizzontali, verticali e conglomerali · Mezzi di pagamento, sinergie, valutazione ed effetti per azione · Difese e concorrenza",
    "Scorpori, cessioni e quotazioni parziali · Ristrutturazioni · Acquisti a debito e creazione di valore",
    "Durate diverse · Capitale razionato e inflazione · Sensibilità, scenari e simulazioni · Reddito economico e contabile",
    "Proprietà e consiglio · Fattori ambientali, sociali e di governo nella valutazione",
    "Velonda e Pedalta · Prezzo, sinergie, pagamento, diluizione e verdetto"
  ],
  "Po1": [
    "Rendimento e varianza di portafoglio · Correlazione · Rischio diversificabile e sistematico",
    "Frontiera efficiente · Titolo senza rischio · Linea del mercato dei capitali · Portafoglio ottimo",
    "Beta, CAPM e linea del mercato dei titoli · Limiti del modello",
    "Capacità e volontà di rischiare · Utilità e curve di indifferenza · Obiettivi e vincoli · Politica di investimento",
    "Allocazione strategica e tattica · 60/40, cento meno l’età e parti uguali · Nucleo e satelliti · Investimento sostenibile, esclusioni, temi e impatto",
    "Ribilanciamento a calendario e a soglie · Imposte e costi · Persone e istituzioni · Pianificazione e controllo",
    "Nora · Profilo, obiettivi, strumenti e regole per i ribassi"
  ],
  "Po2": [
    "Bilancio economico allargato · Capitale umano e impegni · Allocazione per attivi, passività o obiettivi · Classi e fattori",
    "Media-varianza · Sensibilità e concentrazione · Ottimizzazione inversa, Black-Litterman, ricampionamento, vincoli e Monte Carlo · Budget e parità di rischio",
    "Surplus · Copertura e rendimento · Gestione integrata e portafogli per obiettivo",
    "Dimensione, liquidità, tempo e regole · Fiscalità e collocazione degli attivi · Revisione e allocazione tattica · Errori comportamentali",
    "Investimenti alternativi · Rischi sottostanti e stime smussate · Richiami, distribuzioni e impegni",
    "Fondo pensione e famiglia · Confronto fra due allocazioni"
  ],
  "Mi1": [
    "Rendimento pesato per tempo e denaro · Annualizzazione e costi · Indice di riferimento",
    "Sharpe, Treynor, M², alfa di Jensen, indice di informazione e Sortino · Perdita massima e cattura al rialzo e ribasso",
    "Attribuzione di allocazione, selezione e interazione · Fattori · Curva e spread · Macro, micro e rischio",
    "Teoria dell’arbitraggio · Fattori macroeconomici, fondamentali e statistici · Rendimento e rischio attivo",
    "Valore aggiunto e legge fondamentale della gestione attiva · Abilità, ampiezza, libertà, tempismo e selezione",
    "Selezione dei gestori · Campione, errori, stile e perdite · Processo, persone, operatività, veicoli, commissioni e incentivi",
    "Risultato e percorso · Perdita dal picco e prelievi"
  ],
  "Mi2": [
    "Governo, tolleranza e budget · Rischi finanziari e operativi · Misura e mitigazione",
    "Valore a rischio VaR parametrico, storico e Monte Carlo · Perdita di coda Expected Shortfall · VaR incrementale e marginale",
    "Beta, duration e greche · Scenari storici e ipotetici · Stress test e prove inverse",
    "Limiti di posizione e perdita · Capitale a rischio in banche, gestori, fondi pensione e assicurazioni",
    "Esecuzione · Commissioni, spread effettivo, VWAP e scostamento · Algoritmi, frammentazione, mercati opachi, alta frequenza e migliore esecuzione",
    "Ufficio rischi · Sforamento, crisi e rapporto al comitato"
  ],
  "Sa1": [
    "Cliente, patrimonio e tasse · Obiettivi impliciti · Tolleranza al rischio e comunicazione",
    "Capitale necessario · Tassi e simulazioni · Pensione, longevità, prelievi e rendite",
    "Capitale umano · Morte, invalidità, salute, casa e responsabilità · Temporanea, vita intera e rendite immediate o differite",
    "Tipi di imposta · Conti tassati, differiti ed esenti · Rendimento netto, ubicazione e compensazione delle perdite",
    "Rischio di concentrazione · Vendita, copertura, anticipazione, scambio e donazione",
    "Successioni e donazioni · Trust e fondazioni · Legittima, comunione dei beni e sostenibilità",
    "Errori cognitivi ed emotivi · Correzione e adattamento · Clienti, analisti, comitati, bolle e crolli",
    "Fondi pensione a prestazione e a contribuzione definita · Impegni, orizzonte, liquidità, regole e mandato",
    "Fondazioni, dotazioni e fondi sovrani · Spesa sostenibile e modelli di gestione",
    "Banche e assicurazioni · Capitale e durata di attivi e passivi",
    "Famiglia e fondazione · Due politiche di investimento"
  ],
  "Ec1": [
    "PIL per spesa, reddito e valore aggiunto · Reale e nominale · Domanda e offerta aggregate",
    "Fasi del ciclo · Scorte, occupazione, case e credito · Indicatori anticipatori, coincidenti e ritardati · Disoccupazione",
    "Inflazione, deflazione e disinflazione · Paniere · Domanda, costi e attese",
    "Moneta e credito · Obiettivi, strumenti e trasmissione · Tasso neutrale, inflazione e acquisti di titoli",
    "Politica fiscale · Moltiplicatore, deficit, debito e ritardi · Coordinamento monetario",
    "Domanda e offerta · Elasticità al prezzo, al reddito e incrociata · Beni normali e inferiori",
    "Costi, pareggio e chiusura · Concorrenza perfetta e monopolistica, oligopolio e monopolio · Potere di prezzo e concentrazione",
    "Vantaggio comparato · Dazi, quote, sussidi e blocchi commerciali · Bilancia dei pagamenti · Globalizzazione e geopolitica",
    "Notizie e sorprese · Effetti su azioni, obbligazioni e cambi"
  ],
  "Ec2": [
    "Lavoro, capitale e produttività · Teorie classica, neoclassica ed endogena · Convergenza, demografia e rendimenti",
    "Regolamentazione · Autorità, costi, benefici e barriere",
    "Previsioni · Revisioni dei dati, errori, crescita di tendenza e shock",
    "Tassi reali, curva e ciclo · Premi per credito e azioni · Immobili · Regola di Taylor",
    "Rendimenti attesi di obbligazioni, azioni, immobili e valute · Volatilità e correlazioni",
    "Scenario decennale · Coerenza delle ipotesi tra classi di investimento"
  ],
  "Ca1": [
    "Cambio diretto, indiretto e incrociato · Apprezzamento e deprezzamento · Nominale e reale",
    "Mercati a pronti e a termine · Swap, operatori, denaro e lettera · Punti a termine",
    "Cambio fluttuante, fisso e agganciato · Comitato valutario, unione monetaria e valuta estera · Interventi e riserve",
    "Commercio ed elasticità · Condizione di Marshall-Lerner · Curva a J",
    "Rendimento locale e in valuta domestica · Copertura del cambio"
  ],
  "Ca2": [
    "Parità coperta dei tassi · Arbitraggio triangolare · Denaro e lettera sui cambi incrociati e a termine",
    "Parità scoperta, poteri di acquisto ed effetto Fisher internazionale",
    "Carry trade · Differenziale e rischio di crollo",
    "Bilancia dei pagamenti · Mundell-Fleming · Modello monetario e di portafoglio",
    "Controlli sui capitali e interventi · Segnali di crisi valutaria",
    "Velonda vende in dollari · Esposizione, previsione, copertura e costo"
  ],
  "As1": [
    "Rischio puro e speculativo · Frequenza, gravità e mutualità · Legge dei grandi numeri · Assicurabilità",
    "Contraente, assicurato, beneficiario · Premio, massimale, franchigia e scoperto · Esclusioni, carenza, rivalsa, disdetta e rinnovo",
    "Premio puro · Costo medio, caricamenti, margine e imposte · Classi di rischio, tariffe e bonus-malus",
    "Selezione avversa e azzardo morale · Questionari, dichiarazioni, franchigie e incentivi",
    "Rami danni · Responsabilità civile · Sottoassicurazione e proporzionale · Valore a nuovo e catastrofi",
    "Vita intera, temporanea, mista e rendite · Rivalutabile, unit-linked e multiramo · Riscatto, garanzie e costi",
    "Malattia, infortuni, invalidità permanente e non autosufficienza · Pubblico e privato",
    "Denuncia, perizia, liquidazione e tempi · Reclami, prescrizione e frodi",
    "Rischi di una famiglia · Trasferimento, ritenzione e costi"
  ],
  "As2": [
    "Ciclo rovesciato · Risultato tecnico, investimenti e liquidità dei premi",
    "Premi di competenza, loss ratio, expense ratio e combined ratio · Coda corta e lunga",
    "Riserve premi e sinistri · IBNR · Triangoli di sviluppo e chain ladder · Adeguatezza delle riserve",
    "Riserve matematiche vita · Tavole di mortalità e tasso tecnico · Garanzie, riscatti e longevità",
    "Attivi a copertura · Asset liability management · Duration, flussi e reinvestimento · Obbligazioni",
    "Riassicurazione in quota, per eccedente, excess of loss e stop loss · Retrocessione, coassicurazione e cat bond",
    "Conto tecnico e non tecnico · IFRS 17 · Flussi attesi, aggiustamento per il rischio e margine sui servizi contrattuali",
    "Patrimonio, utili e dividendi · Embedded value e nuova produzione · Prezzo su patrimonio e ROE",
    "Confronto danni e vita · Riserve, investimenti e risultato tecnico"
  ],
  "As3": [
    "Solvency II · Tre pilastri · Capitale, riserve e bilancio economico",
    "Migliore stima e margine di rischio · Curva priva di rischio, volatilità, congruità e transizione",
    "SCR e MCR · Formula standard, mercato, controparte, vita, danni, salute, operativo e diversificazione",
    "Parametri specifici · Modello interno totale e parziale · Vigilanza, prova d’uso e rischio di modello",
    "Fondi propri di base e accessori · Tier e limiti · Debito subordinato e indice di solvibilità",
    "Sensibilità a tassi, spread e azioni · Dividendi, capitale, coperture, riassicurazione e prodotti",
    "Governo e funzioni chiave · ORSA · Informativa al pubblico, vigilanza e gruppi",
    "Liquidità e riscatti · Catastrofi e margini · Tesoreria di gruppo e cash pooling",
    "Comitato rischi · Crisi di mercato, catastrofe, indice di solvibilità e azioni"
  ],
  "IT1": [
    "Interessi, dividendi e plusvalenze · Titoli di Stato · Minusvalenze, bollo, regime amministrato e dichiarativo",
    "BOT e BTP per risparmiatori · Buoni e libretti postali, conti deposito e PIR",
    "Fondi pensione aperti e negoziali · PIP, benefici fiscali e TFR",
    "Imposte e prima casa · Mutuo, detrazioni, surroga e garanzie pubbliche",
    "Vigilanza, depositi e investimenti · Adeguatezza, consulenti e albo · Reclami, ABF e ACF",
    "Successioni e donazioni · Quote di legittima, imposte e polizze"
  ]
};

const LAB78 = {
  'Nu1-1':['Tasso annuo','%',0,15,5,'Valore oggi di 105 € fra un anno','€',r=>105/(1+r/100)],
  'Az2-7':['Crescita annua','%',0,7,2,'Valore di una rendita con primo incasso di 6 € e tasso di sconto dell’8%','€',g=>600/(8-g)],
  'Fo1-4':['Anni investiti','anni',1,40,30,'Differenza su 10.000 € al 6% invece del 5% annuo','€',n=>10000*(1.06**n-1.05**n)],
  'Ob1-4':['Rialzo dei tassi','punti base',0,200,50,'Perdita stimata su 10.000 € con duration modificata 6','€',p=>6*p],
  'Fi1-1':['Costo del capitale','%',0,20,10,'Valore attuale netto di 108 € fra un anno contro 100 € oggi','€',r=>108/(1+r/100)-100],
  'Po1-1':['Correlazione','%',-100,100,0,'Volatilità di due titoli con pesi uguali e volatilità individuale del 20%','%',r=>20*Math.sqrt((1+r/100)/2)],
  'Ec1-3':['Inflazione nel secondo anno','%',-15,15,2,'Prezzo di un paniere da 100 € dopo un primo rincaro del 10%','€',r=>110*(1+r/100)],
  'As1-3':['Sinistri su 2.000 polizze','sinistri',0,250,100,'Premio puro per polizza con costo medio di 1.600 €','€',n=>n*1600/2000],
  'As2-3':['Pagamenti al primo anno','€',50,300,150,'Riserva al primo anno con fattore finale 1,30','€',p=>p*.3],
  'As3-3':['Correlazione','%',0,100,0,'Capitale aggregato per i due rischi da 30 e 40 milioni','milioni di €',r=>Math.sqrt(2500+2400*r/100)],
  'As3-9':['Fondi propri ammissibili','milioni di €',75,225,135,'Copertura con SCR di 125 milioni','%',f=>100*f/125]
};
function Prova78({id}) {
  if(id==="As2-3")return html`<${Riserva79}/>`;
  return html`<${ProvaStandard79} id=${id}/>`;
}
function ProvaStandard79({id}){
  const lab=LAB78[id], source=FONTI78[id];
  const [v,setV]=useState(lab?.[4]||0);
  return html`<div class="fl78">
    ${lab && html`<div class="lab78">
      <div class="o-rowf" style="gap:8px">${Ico(SlidersHorizontal,20)}<strong>Prova a cambiare i numeri</strong></div>
      <label>${lab[0]} · ${v} ${lab[1]}<input type="range" min=${lab[2]} max=${lab[3]} value=${v} onInput=${e=>setV(Number(e.target.value))}/></label>
      <small>${lab[5]}</small><output>${lab[7](v).toLocaleString('it-IT',{maximumFractionDigits:2})} ${lab[6]}</output>
      <button class="o-link" onClick=${()=>setV(lab[4])}>Ripristina</button>
    </div>`}
    ${source&&html`<a class="source78" target="_blank" rel="noopener noreferrer" href=${source[1]}>Leggi la fonte · ${source[0]} ↗</a>`}</div>`;
}

const FONTI78 = {"IT1-1":["Banca d’Italia","https://economiapertutti.bancaditalia.it/aree-tematiche/risparmio-e-investimenti/i-titoli-di-stato/index.html?com.dotmarketing.htmlpage.language=1"],"IT1-2":["Ministero dell’Economia e delle Finanze","https://www.dt.mef.gov.it/export/sites/sitodt/modules/documenti_it/debito_pubblico/titoli_di_stato/BOT_-_Buoni_Ordinari_del_Tesoro_.pdf#page=1"],"IT1-3":["COVIP","https://www.covip.it/per-il-cittadino/educazione-previdenziale/faq/trattamento-fiscale"],"IT1-4":["Agenzia delle Entrate","https://www1.agenziaentrate.gov.it/web_app_entrate/guida_acquisto_casa.html/1000"],"IT1-5":["Arbitro Bancario Finanziario","https://www.arbitrobancariofinanziario.it/abf/arbitro-controversie-finanziarie/index.html?com.dotmarketing.htmlpage.language=1"],"IT1-6":["Consiglio Nazionale del Notariato","https://notariato.it/sites/default/files/Le_guide_per_il_cittadino_Successioni_tutelate_set_14.pdf#page=17"],"As3-2":["EIOPA · Articolo 77","https://www.eiopa.europa.eu/rulebook/solvency-ii-single-rulebook/article-2160_en"],"As3-3":["EIOPA · Articolo 101","https://www.eiopa.europa.eu/rulebook/solvency-ii-single-rulebook/article-2188_en"],"As3-7":["EIOPA · Articolo 45","https://www.eiopa.europa.eu/rulebook/solvency-ii-single-rulebook/article-2128_en"],"Ec1-4":["Banca centrale europea","https://www.ecb.europa.eu/mopo/intro/transmission/html/index.en.html"],"Bi1-5":["IFRS Foundation · IAS 2","https://www.ifrs.org/issued-standards/list-of-standards/ias-2-inventories/"],"Ca2-1":["Banca dei regolamenti internazionali","https://www.bis.org/publications/qr-201609/covered-interest-parity-lost-understanding-cross-currency-basis"],"Fi1-3":["OpenStax · Costo medio del capitale","https://openstax.org/books/principles-finance/pages/17-3-calculating-the-weighted-average-cost-of-capital"]};
// Titolo, domanda, soluzione, alternativa, spiegazione, decisione, ragionamento.
const CASI78 = {
  Pi1: [
    ["6.000 € fermi sul conto. Li investi tutti?", "Hai 6.000 €. Entro l’anno ne spendi 1.200, e tre mesi di spese fanno 3.300. Quanti ne puoi impegnare?", "1.500 €", "4.800 €", "6.000 − 1.200 − 3.300 = 1.500. Chi dice 4.800 ha tolto le spese e si è scordato i tre mesi da tenere pronti. Senza quelli, un imprevisto ti fa vendere nel giorno sbagliato.", "Hai 1.500 € liberi e un debito di 1.000 € al 9%. Li investi tutti?", "Il debito costa 90 € l’anno, sicuri. Un investimento al 6%, dopo le tasse, ne darebbe 44,40, e solo se va bene. Di solito si chiude prima il debito, che a questa cifra non ha penale se lo chiudi tutto, e si parte con i 500 € che restano."],
    ["Un ordine l’anno: quale conto costa meno?", "Fai un ordine solo da 1.500 € in un anno. Conto A: 0,20%, minimo 5 €. Conto B: zero commissioni, 1,50 € al mese. Quale costa meno?", "Il conto A: 5 € contro 18", "Il conto B: zero commissioni vuol dire gratis", "0,20% di 1.500 fa 3 €, quindi paghi il minimo, 5 €. Il conto B costa 1,50 × 12 = 18 €, anche se non compri niente. Dal quarto ordine l’anno la classifica si rovescia.", "Cerchi la tua banca su internet. Trovi una pagina con il nome quasi uguale, che per aprire il conto ti chiede un bonifico a «Servizi Clienti Srl». Che cosa fai?", "Non mandi niente. Cerchi la banca nel registro ufficiale e apri il sito scritto lì: nome e indirizzo devono essere uguali, non quasi. Il conto su cui versi deve essere intestato a te. Quando tutto torna mandi 100 € di prova, e il resto solo dopo averli visti arrivare."],
    ["Quattro nomi quasi uguali", "Due fondi hanno lo stesso nome fino all’ultima parola. Che cosa guardi per essere sicuro di prendere quello giusto?", "Il codice ISIN: 12 caratteri, diversi per ogni versione", "Il prezzo: quello giusto è il più vicino a quello che ricordavi", "Il codice ISIN indica un titolo solo in tutto il mondo. Due versioni dello stesso fondo hanno due codici diversi. Il prezzo cambia ogni momento e non dice chi è.", "Il KID dice: rischio 4 su 7, stress a un anno da 10.000 a 4.350 €. Tu hai 1.500 € che ti servono tra un anno. Compri?", "1.500 × 4.350 ÷ 10.000 = 652,50 €: è quello che ti resterebbe in un anno molto brutto. Il foglio chiede almeno cinque anni. Se i soldi servono tra uno, il prodotto può essere buono, ma non per questi soldi."],
    ["1.500 € a 38,40 l’una: quante quote?", "Hai 1.500 €. Una quota costa 38,40 € e la commissione è 5 €. Quante ne puoi comprare?", "38 quote: servono 1.464,20 €", "39 quote: 39 × 38,40 fa 1.497,60, meno di 1.500", "39 quote costano 1.497,60, ma con i 5 € si arriva a 1.502,60. La commissione si toglie prima: 1.495 ÷ 38,40 = 38,9, cioè 38 quote. Ti avanzano 35,80 €.", "È domenica. Vuoi comprare 38 quote e il venerdì il prezzo era 38,40 €. Lasci un ordine al mercato o metti un prezzo massimo?", "Con l’ordine al mercato, se lunedì apre a +5% la quota costa 40,32 € e ti servono 1.537,16 €: non li hai. Con un prezzo massimo di 38,40 non paghi di più, ma puoi restare senza quote. Se non hai fretta, il limite ti toglie la sorpresa peggiore."],
    ["Hai premuto. Hai comprato?", "Hai ordinato 38 quote a 38,40 € al massimo. Lo schermo dice: eseguite 19. Quante quote hai?", "19. Le altre aspettano, e tengono fermi i loro soldi", "38: l’ordine è partito, quindi sono tutte mie", "Hai solo le quote eseguite. Le altre 19 aspettano qualcuno che venda a 38,40 € o meno. Finché aspettano, 729,60 € restano fermi e non li puoi usare.", "È pomeriggio, hai 19 quote su 38 e il prezzo è salito sopra il tuo limite. Alzi il limite o aspetti?", "Se alzi il limite compri subito, ma paghi di più. Se aspetti, stasera l’ordine scade e domani un nuovo ordine costa altri 5 €. Per pochi centesimi a quota alzare può costare meno; se il prezzo è scappato, puoi anche tenere le 19."],
    ["Ti servono 500 €: quante quote vendi?", "Una quota vale 41,80 € e l’avevi pagata 38,38. Vendere costa 5 €, e sul guadagno paghi il 26%. Per avere 500 € in tasca bastano 12 quote?", "No: con 12 arrivano 485,93 €. Ne servono 13", "Sì: 12 × 41,80 fa 501,60", "501,60 è l’incasso, non quello che ti arriva. Togli 5 € di commissione e 10,67 di tassa sul guadagno. Con 13 quote restano 526,84 €.", "Hai pagato una quota 38,38 € e oggi vale 30,70. Vendi o aspetti di tornare in pari?", "Il prezzo che hai pagato il mercato non lo conosce. Guarda quando ti servono i soldi: se è tra pochi mesi, non sono soldi da Borsa, anche in perdita. Se hai molti anni e il motivo dell’acquisto è ancora vero, puoi tenerla. Se non è il prodotto giusto per te, aspettare non lo fa diventare giusto."],
    ["Il conto sale di 900 €. È tutto guadagno?", "Il tuo conto passa da 1.052,76 a 1.952,76 €. Nel frattempo hai versato 800 €. Quanto hai guadagnato?", "100 €", "900 €", "Il conto è salito di 900 €, ma 800 li hai messi tu. Il guadagno è quello che resta: 100 €. Con un prelievo si fa il contrario: si aggiunge quello che hai tolto.", "Ti chiamano: «un fondo che ha fatto +12%, si chiude oggi». Costa il 2% per entrare e l’1,80% l’anno. Il tuo costa lo 0,22%. Che cosa rispondi?", "Che al telefono non si decide. Chiedi il codice, il KID e i costi in euro. Vendere e rientrare ti costa 75,05 € il primo giorno, e poi circa 28 € in più ogni anno. Il +12% è dell’anno scorso; i costi sono di tutti gli anni."]
  ],
  So1: [
    ["Il cliente ti ha pagato. Quanto è tuo?", "Con la partita IVA incassi 2.400 €. Lo Stato ne conta il 78%, i contributi sono il 26,07% di quella parte e l’imposta è il 15% del resto. Quanto ti resta, arrotondando all’euro, prima delle spese di lavoro?", "1.704 €", "2.040 €, cioè 2.400 meno il 15%", "Il 78% di 2.400 € è 1.872 €: contributi e imposta si calcolano su questa parte. I contributi sono 488 €, l’imposta è il 15% di 1.384, cioè 208 €. Chi toglie solo il 15% da tutto l’incasso dimentica i contributi, che pesano più dell’imposta.", "Un cliente ti offre 1.500 € con pagamento a 60 giorni. Un altro ti offre 1.450 € con metà subito e metà alla consegna. Sul conto hai 1.400 € e ne spendi 1.300 al mese. Quale scegli?", "Con questi numeri, il secondo: i primi 725 € arrivano prima che i tuoi 1.400 finiscano, e i 50 € in meno sono il prezzo di quella sicurezza. Se avessi già da parte tre mesi di spese, il primo lavoro ti darebbe 50 € in più senza metterti in difficoltà. In tutti e due i casi scrivi prima importo, anticipo e giorno del pagamento."],
    ["200 € al mese bastano. E a luglio?", "Ogni anno paghi 480 € a maggio e 360 € a novembre. Metti via 70 € al mese da gennaio, partendo da zero. Quanti soldi ti mancano a maggio?", "130 €", "Niente: 70 per 12 fa proprio 840 €", "Il conto dell’anno torna: 480 + 360 = 840, cioè 70 al mese. Ma a maggio ne hai messi via solo cinque volte 70, cioè 350 €. Mancano 130 €: è la scorta che serviva a gennaio.", "Hai 1.500 € da parte, un debito di 1.500 € al 16% e spese per 900 € al mese. Che cosa fai con i 1.500 €?", "Una strada ragionata: tieni circa un mese di spese, 900 €, e con gli altri 600 abbassi il debito. Risparmi 96 € di interessi in un anno e, se domani si rompe qualcosa, hai ancora dei soldi. Con i soli numeri costa meno chiudere tutto il debito: resti però senza rete, e devi essere sicuro di poter pagare lo stesso una spesa improvvisa."],
    ["Da 120 a 60 €: quanto hai risparmiato?", "Uno zaino passa da 96 a 48 € e lo compri. Guadagni 8 € netti l’ora. Che cosa è successo al tuo conto?", "Sono usciti 48 €: 6 ore di lavoro", "Ci ho guadagnato 48 €: 6 ore di lavoro in più", "Il conto è sceso di 48 €, non è salito. A 8 € l’ora sono 6 ore di lavoro. I 48 € in meno sul cartellino sono risparmiati solo se lo zaino lo avresti comprato anche a 96.", "Sono le undici di sera. Nel carrello hai scarpe da 70 € che non cercavi, e un orologio dice «ancora 10 minuti». Che cosa fai?", "Dipende da due cose che puoi controllare: se ieri le volevi e quanto le useresti. Se le volevi e le metti spesso, 70 € per 100 volte sono 70 centesimi a volta: prenderle può essere giusto. Se non lo sai, l’orologio non è un buon motivo: in un controllo europeo del 2023, 42 negozi online su 399 ne avevano uno falso. Se compri a distanza, di regola hai 14 giorni per ripensarci, con alcune eccezioni."],
    ["10 € a settimana o 40 € al mese?", "Ti offrono 20 € a settimana oppure 85 € al mese. In un anno quale ti dà di più, e di quanto?", "20 € a settimana: 20 € in più in un anno", "85 € al mese: 5 € in più ogni mese, perché quattro settimane fanno 80 €", "In un anno ci sono 52 settimane: 20 per 52 fa 1.040 €. Con 85 € al mese, per 12 mesi, sono 1.020 €. Un mese non è quattro settimane: in media sono 4,33.", "Prendi 1.650 € al mese e hai 3.000 € da parte. Una casa costa 600 € al mese e per entrare ne servono 3.604. Un’altra costa 550, senza agenzia e con due mesi di deposito: per entrare 2.116. È un po’ più lontana, e l’autobus costa 40 € in più al mese. Che cosa guardi prima di decidere?", "Due conti diversi: il primo giorno e ogni mese. Per la prima casa i tuoi 3.000 € non bastano. Nella seconda entri e ti restano 884 €, e ogni mese risparmi 50 € di affitto ma ne spendi 40 di autobus: 10 € di differenza. Con questi numeri è la spesa d’ingresso a decidere, non l’affitto. Poi conta anche il tempo di viaggio: quello lo pesi tu."]
  ],
  Nu1: [
    ["Il prezzo dell’attesa", "Al 5% annuo certo, meglio 100 € oggi o 105 fra un anno, senza costi?", "Si equivalgono", "105 € fra un anno", "Oggi 100 × 1,05 dà 105. Inverti il viaggio con VA = importo futuro / (1 + tasso)ⁿ. Per più incassi somma i valori attuali. Flussi identici per rischio e data devono avere lo stesso prezzo in assenza di arbitraggio.", "Un 6% nominale con due accrediti semestrali rende il 6%?", "Due fattori 1,03 danno 1,0609. Con m accrediti il tasso effettivo è (1 + r/m)ᵐ − 1. In continuo diventa eʳ − 1."],
    ["Quando cade la prima rata?", "Due rate da 110 €, a fine anno per due anni. Al 10% quanto valgono oggi?", "190,91 €", "200 €", "La seconda rata viaggia due anni. Somma 110/1,1 e 110/1,1². Per n rate costanti R usa R × [1 − (1+i)⁻ⁿ]/i. Anticiparle di un periodo moltiplica il risultato per 1+i.", "Su 190,91 € di mutuo, quanto capitale restituisce la prima rata?", "Tolti 19,09 di interessi restano 90,91. Per trovare i o n cerca il valore che pareggia prezzo e rate. Perpetuità crescente con prima rata tra un anno e crescita g inferiore a i? Vale R/(i−g)."],
    ["Il rendimento che resta", "Velonda guadagna il 50% poi perde il 50%. Partendo da 100, dove arrivi?", "75", "100", "100 × 1,5 × 0,5 = 75. La media aritmetica è zero, la geometrica annualizzata su due anni è √0,75 − 1. A parità di euro investiti, il prezzo medio è la media armonica dei prezzi.", "Come valuti il gestore se Nora versa altri soldi a metà anno?", "Concatena i fattori dei sottoperiodi per isolare i versamenti. Il TIR pesa invece le somme e le date. Per il risultato reale dividi il fattore netto di costi, imposte e finanziamento della leva per quello d’inflazione."],
    ["Il valore tipico", "Quattro stipendi da 1.500 e uno da 9.000 €. Quanto prende la persona centrale?", "1.500 €", "3.000 €", "La media di 3.000 risente della coda. La mediana divide il gruppo in due, la moda è il valore più frequente. I quantili individuano soglie. Lo scarto medio assoluto tratta gli scarti linearmente, la varianza li eleva al quadrato.", "Come distingui oscillazioni favorevoli e perdite?", "La deviazione standard è la radice della varianza. Per il ribasso considera solo gli scarti sotto un obiettivo. Verifica asimmetria, eventi estremi e assi del grafico prima di confrontare due serie."],
    ["Due titoli insieme", "Due azioni hanno volatilità 20% e correlazione zero. A metà per ciascuna la volatilità è…", "Circa 14,1%", "Zero", "La covarianza misura il movimento comune. Dividila per il prodotto delle deviazioni standard per ottenere ρ. Con pesi a e b, la varianza è a²σ₁² + b²σ₂² + 2abρσ₁σ₂. I rendimenti attesi invece si sommano con i pesi.", "Basta una correlazione elevata per attribuire una causa?", "Disegna le coppie di dati. Un valore anomalo o una tendenza comune possono creare il legame. Con ρ = 1 il portafoglio dell’esempio torna al 20%."],
    ["La notizia cambia le probabilità", "Su 100 imprese, 10 falliscono. Un allarme segnala 8 fallimenti e 12 imprese sane. Se suona, qual è il rischio?", "40%", "80%", "Il ramo giusto contiene 20 segnalazioni e 8 fallimenti. Bayes inverte il condizionamento. P(F dato A) = P(A dato F) × P(F) / P(A). Conta le foglie dell’albero con le loro probabilità.", "Se la perdita è 50 in caso di fallimento e zero altrimenti, quanto vale dopo il segnale?", "La media attesa è 20. La varianza è 0,4 × 30² + 0,6 × 20² = 600. Contare i casi senza pesi funziona solo per esiti equiprobabili."],
    ["Scegliere una distribuzione", "In due passi indipendenti equiprobabili, qual è la probabilità di un solo rialzo?", "50%", "Un terzo", "Nell’albero binomiale due dei quattro percorsi portano al centro. Nell’uniforme continua intervalli ugualmente lunghi hanno la stessa probabilità. Per una normale circa il 95% cade entro 1,96 deviazioni dalla media. Una lognormale resta positiva.", "Come confronti il rischio di scendere sotto 90?", "Simula molti scenari Monte Carlo e conta le violazioni. Con rendimenti normali il criterio di sicurezza massimizza (media − soglia)/volatilità. La t ammette code più pesanti. Chi quadro e F servono anche a studiare varianze e loro rapporti."],
    ["La precisione di un campione", "Quadruplichi osservazioni indipendenti con la stessa dispersione. L’errore standard della media si riduce a…", "Metà", "Un quarto", "Errore standard stimato = s/√n. Il limite centrale giustifica, sotto condizioni, intervalli approssimati come media ± 1,96 errori standard. Un campione enorme dei soli fondi sopravvissuti resta distorto.", "Quale prova faresti con pochi dati?", "Con il bootstrap ricampioni con reinserimento, con il jackknife escludi un caso per volta. Selezione, dipendenza temporale e molti tentativi sugli stessi dati richiedono correzioni a parte."],
    ["Una prova contro il caso", "Un test produce p = 0,03. Significa che l’ipotesi nulla ha il 3% di probabilità di essere vera?", "No", "Sì", "Assumendo vera l’ipotesi nulla, risultati almeno così estremi hanno probabilità 3% secondo il test. Rifiutare una nulla vera è errore di primo tipo. Non rifiutarne una falsa è il secondo. Potenza = 1 − probabilità del secondo errore.", "Un extra annuo significativo dello 0,1% copre lo 0,4% di costi?", "No. Scegli il test in base a media, differenza, varianza, correlazione o indipendenza. Controlla se i dati sono appaiati. I test sui ranghi aiutano quando le ipotesi parametriche sono fragili."],
    ["Leggere la retta", "Vendite stimate = 20 + 3 × negozi. Con 10 negozi quante vendite prevedi?", "50", "30", "La pendenza è l’incremento stimato per negozio. L’intercetta è 20. I minimi quadrati minimizzano la somma dei residui al quadrato. R² indica la quota di variabilità spiegata nel campione.", "La previsione di un nuovo negozio è precisa quanto la media prevista?", "Il singolo esito include anche il rumore individuale. Guarda l’intervallo di previsione, i residui e gli errori standard. La tabella ANOVA separa variazione spiegata e residua. Con logaritmi su entrambi gli assi la pendenza è un’elasticità."],
  ],
  Nu2: [
    ["A parità di condizioni", "Aggiungendo una variabile inutile, l’R² ordinario di una regressione sugli stessi dati può scendere?", "No", "Sì", "Con gli stessi dati i minimi quadrati possono darle peso zero. L’R² corretto penalizza parametri extra. Un coefficiente misura l’effetto stimato a parità delle altre variabili. Una variabile 0/1 sposta il livello rispetto alla categoria di riferimento.", "Come confronti due modelli?", "Test F per restrizioni congiunte su modelli annidati. AIC e BIC più bassi sono preferibili per modelli confrontabili. Verifica anche l’errore su dati nuovi."],
    ["Le impronte nei residui", "Due variabili quasi identiche rendono necessariamente più precise le loro singole stime?", "No", "Sì", "La multicollinearità rende difficile separare gli effetti. Se i residui si aprono a ventaglio sospetta eteroschedasticità. Se una sorpresa segue l’altra cerca autocorrelazione.", "Bastano errori standard robusti?", "Aiutano l’inferenza, anche con correzioni per dipendenza temporale. Non riparano una variabile omessa. Confronta specificazioni e misura quanto cambiano le stime togliendo i punti influenti."],
    ["Dalle probabilità alle quote", "Il rischio passa dal 20% a quote di insolvenza doppie. Qual è la nuova probabilità?", "Un terzo", "40%", "Le quote sono p/(1−p). Da 0,25 passano a 0,5. Torna indietro con p = quote/(1 + quote). Nella regressione logistica un aumento unitario moltiplica le quote per e elevato al coefficiente.", "Lo stesso coefficiente aumenta sempre la probabilità di dieci punti?", "No. Il cambiamento dipende dalla probabilità iniziale. Verifica la calibrazione confrontando frequenze osservate e probabilità previste per fascia."],
    ["Il passato e la previsione", "In una passeggiata casuale senza deriva un prezzo sale da 90 a 100. Qual è la previsione a un passo?", "100", "95", "Con radice unitaria lo shock persiste. Un modello autoregressivo stabile può invece tornare alla media. Una tendenza lineare aggiunge importi, una log-lineare moltiplica livelli. Prima di stimare controlla stagionalità e stazionarietà.", "Due prezzi crescenti bastano a giustificare la previsione?", "Cerca cointegrazione, cioè una combinazione stabile. Un modello ARCH lega la varianza agli shock passati. Confronta gli errori facendo avanzare nel tempo la finestra di verifica."],
    ["Imparare senza memorizzare", "Un albero senza limiti indovina tutti gli esempi di addestramento. È il modello migliore?", "Non lo sappiamo", "Sì", "Un albero profondo può memorizzare rumore. Confronta penalizzazione, vicini, macchine a vettori di supporto, foreste e reti neurali su dati separati. La convalida incrociata misura il compromesso tra distorsione e variabilità.", "Mancano le etichette dei clienti. Cosa puoi stimare?", "Raggruppa profili simili o riduci le dimensioni con componenti principali. Prevedere insolvenze richiede esiti noti. Nell’apprendimento per rinforzo le scelte ricevono ricompense nel tempo."],
    ["Contare gli errori utili", "Il sistema segnala 20 frodi, ne confermi 12 e ne perde 3. Qual è il richiamo?", "80%", "60%", "La matrice di confusione separa casi veri e falsi. Richiamo = 12/15. Precisione = 12/20. F1 è la loro media armonica, qui circa 69%. La curva ROC confronta veri e falsi positivi al variare della soglia.", "Come provi il sistema di una fintech?", "Ordina per data e pulisci transazioni e testi, costruisci le variabili solo con informazioni disponibili alla decisione. Separa addestramento, scelta della soglia e prova finale. Pesa il costo degli errori."],
    ["Una strategia troppo bella", "Provi 100 strategie senza vantaggio reale con test al 5%. Quanti falsi segnali positivi ti aspetti?", "5", "Nessuno", "In media 100 × 0,05. Scegliere il vincitore dopo aver visto i risultati gonfia la prova sul passato. Includi aziende scomparse, dati disponibili alla data giusta e costi effettivi.", "Come proveresti la robustezza?", "Blocca le regole prima del periodo di prova. Ripeti scenari storici, simula percorsi Monte Carlo e modifica i parametri. Se basta spostare di un giorno gli acquisti per annullare il vantaggio, indaga."],
  ],
  Az2: [
    ["Due prezzi per Pedalta", "Pedalta vale 80 da sola e fa risparmiare a Velonda altri 12 in valore attuale. Tetto teorico senza altri costi?", "92", "80", "Il valore per chi compra include i vantaggi esclusivi. A 92 tutto il vantaggio va al venditore.", "E se integrare le fabbriche costa 7 oggi?", "Il tetto scende a 85. Confronta anche il ricavo netto della vendita dei pezzi separati."],
    ["Una rendita che cresce", "Primo dividendo fra un anno 3, crescita perpetua 2%, rendimento richiesto 8%. Valore?", "50", "37,50", "Gordon somma dividendi scontati. Dividi il primo per la differenza fra rendimento e crescita. A crescita nulla otterresti 37,50.", "Se la crescita sale all’8%?", "La serie non converge. Stima gli anni eccezionali separatamente e scegli una crescita sostenibile per la fase stabile."],
    ["Il rischio pagato", "Tasso sicuro 3%, premio di mercato 5%, beta 1,4. Quanto chiede il socio secondo il CAPM?", "10%", "8%", "Il beta misura la sensibilità al mercato. Moltiplica 5 per 1,4 e aggiungi 3.", "È il tasso per tutta Velonda?", "Per la cassa prima dei pagamenti ai finanziatori combina costo del capitale proprio e debito dopo le imposte, con pesi di mercato."],
    ["La bici che ruba vendite", "Velonda vende 300 bici elettriche, ma 90 clienti avrebbero comprato il modello classico. Quante vendite in più?", "210", "300", "Sottrai ciò che avresti venduto comunque. La differenza fra i due scenari misura l’effetto del lancio.", "Margini unitari di 200 e 120 € rispettivamente. Cosa resta?", "300 × 200 − 90 × 120 = 49.200 € prima di costi fissi e investimenti."],
    ["L’anno del passaggio", "Dividendo previsto al secondo anno 4. Dal terzo cresce del 2% perpetuo. Al 10% quanto vale a fine secondo anno dopo lo stacco?", "51", "50", "Il primo pagamento della fase stabile è 4,08. Dividilo per 0,08.", "Come torni a oggi?", "Aggiungi i primi due dividendi scontati e 51/1,10². Una transizione graduale richiede ipotesi intermedie."],
    ["La cassa dei soci", "Flusso operativo dopo interessi 80, investimenti 30, nuovo debito netto 10. Cassa disponibile ai soci?", "60", "50", "La cassa per gli azionisti include i finanziamenti netti. Al flusso operativo togli gli investimenti e aggiungi 10.", "Quanto può durare?", "Controlla la leva. Se occorre nuovo debito ogni anno per pagare i dividendi, proietta anche i rimborsi."],
    ["L’ultimo anno pesa", "Flusso perpetuo iniziale 6, tasso 8%. Se la crescita passa dal 2 al 3%, quanto sale il valore?", "20%", "1%", "6/0,06 vale 100. Con un denominatore di 0,05 vale 120. Un punto cambia tutta la serie futura.", "Quale dato metti in evidenza?", "Mostra quanto del prezzo deriva dagli anni lontani. Varia anche il tasso e indica l’intervallo."],
    ["Una vendita irripetibile", "Prezzo 60, utile per azione 6 di cui 3 da una cessione unica. Multiplo sull’utile ricorrente?", "20 volte", "10 volte", "Dividi 60 per l’utile che può ripetersi. Applica la stessa pulizia ai concorrenti.", "E con utili negativi?", "Un P/E negativo non ordina la convenienza. Confronta ricavi e margini insieme oppure usa flussi prospettici."],
    ["Il conto dei soci", "Patrimonio iniziale 500, utile 40, rendimento richiesto 10%. Utile residuo?", "−10", "40", "I soci chiedono 50 sul capitale impiegato. Restano 40 − 50 anche se il conto economico è positivo.", "Basta un anno per giudicare?", "Stima la durata dello scarto e verifica se il patrimonio contabile misura bene il capitale investito."],
    ["Quanto resta della fabbrica", "Impianti rivendibili a 200, costi di chiusura 35, debiti 130. Ai soci quanto resta?", "35", "70", "In liquidazione sottrai i costi per vendere e chiudere oltre ai debiti.", "E se mancano acquirenti per sei mesi?", "Aggiungi custodia e spese del periodo. Riporta a oggi il ricavo differito."],
    ["Due sconti in fila", "Quota di partenza 100. Due sconti successivi ipotetici del 20% e 10%. Valore?", "72", "70", "La seconda riduzione agisce sugli 80 rimasti. Controllo e facilità di rivendita sono diritti diversi.", "Li applicheresti sempre?", "Controlla i prezzi di confronto. Potrebbero già riguardare quote di minoranza difficili da vendere."],
    ["Il prezzo di Velonda", "Attività operative 900, cassa extra 120, debito 300, 60 azioni. Quanto vale un’azione?", "12", "15", "Ai soci spettano 900 + 120 − 300 = 720. Dividi per le 60 azioni.", "Un confronto coi concorrenti dà 9 e il prezzo è 11. Verdetto?", "Il prezzo cade fra le stime. Verifica quali margini giustificano 12 e se i concorrenti hanno la stessa crescita."],
  ],
  Az3: [
    ["Reddito e capitale", "Nora incassa 4 di dividendo e il titolo scende da 100 a 94. Risultato lordo?", "−2%", "+4%", "Somma incasso e variazione di prezzo, poi dividi per 100.", "Il mandato richiede reddito stabile. Cosa controlli?", "Verifica copertura dei dividendi con cassa, concentrazione settoriale e liquidità per i prelievi."],
    ["Un indice in miniatura", "Indice con 500 titoli. Un fondo ne replica i rischi con 120. Può seguire una strategia passiva?", "Sì", "Solo con 500", "La replica a campione cerca di seguire pesi e caratteristiche a costi inferiori.", "Cosa accade se manca il miglior titolo?", "Misura lo scarto periodico dall’indice e quanto varia. Confrontalo col risparmio sulle negoziazioni."],
    ["Valore o trappola", "Un titolo a 40 guadagnava 8 per azione. Ora si stimano 2. P/E atteso?", "20", "5", "Il prezzo può sembrare basso usando il vecchio utile. Verifica se il calo è ciclico o strutturale.", "Che prova cerchi in Velonda?", "Confronta ordini, prezzi e margini dei nuovi modelli con i concorrenti prima di ipotizzare un recupero."],
    ["Quanto si discosta il fondo", "Due titoli pesano 70/30 nel fondo e 50/50 nell’indice. Quota attiva?", "20%", "40%", "Somma gli scarti assoluti e dividi per due. I 20 spostati compaiono sia in entrata sia in uscita.", "È anche una misura del rischio attivo?", "Se i titoli si muovono insieme lo scarto di rendimento può restare minimo. Servono volatilità e correlazioni."],
    ["Tre mandati", "Un gestore ha 130 in acquisti e 30 in vendite allo scoperto su capitale 100. Esposizione lorda?", "160%", "100%", "Somma gli importi assoluti. La differenza misura invece l’esposizione netta.", "Come valuti i tre gestori?", "Per chi replica guarda lo scarto dall’indice. Per chi compra valore controlla lo stile. Per il lungo-corto verifica leva, beta e costo dei prestiti."],
  ],
  Ob1: [
    ["Il primo prestito a Velonda", "Obbligazione da 1.000 €, cedola annua 4%, durata cinque anni. Quanto arriva l’ultimo anno se paga tutto?", "1.040 €", "1.200 €", "Le prime quattro cedole da 40 sono già arrivate. L’ultima accompagna il rimborso del nominale.", "Vendite doppie, cedola doppia?", "A tasso fisso resta 40. Il creditore ha una promessa contrattuale, il socio partecipa al risultato residuo."],
    ["Il prezzo sullo schermo", "Prezzo senza interessi maturati 96 su 100, rateo 1,5. Quanto versa Nora al venditore?", "97,50", "96", "Al corso secco aggiungi il rateo per ottenere il prezzo completo. Nora riceverà la cedola intera.", "Perché pagare meno di 100?", "Se il mercato chiede più della cedola, il prezzo scende per rendere competitivi i pagamenti promessi."],
    ["La cedola inganna", "Paghi 95 e fra un anno ricevi 100 più 4. Rendimento lordo se tutto va bene?", "9,47% circa", "4,21% circa", "Dividi 4 + 5 per 95. Contare solo la cedola dà il rendimento immediato.", "E su cinque anni?", "Cerca il tasso che eguaglia prezzo e valore attuale dei pagamenti. Il risultato composto finale dipende anche dal reinvestimento."],
    ["Uno scatto dei tassi", "Duration modificata 6, rendimento in aumento di mezzo punto percentuale. Variazione stimata del prezzo?", "−3%", "−6%", "Moltiplica −6 per 0,005. Su 10.000 € sono circa 300 € di perdita di valore.", "E se i tassi salgono di tre punti?", "La relazione è curva. Aggiungi la correzione di convessità o ricalcola il prezzo dai flussi."],
    ["Il recupero", "Credito 1.000, probabilità annua di insolvenza 2%, recupero in quel caso 40%. Perdita attesa annua?", "12", "20", "In caso di insolvenza perdi 600. Pesando per 0,02 ottieni 12.", "Quanto può perdere il singolo creditore?", "Nello scenario descritto 600. Verifica garanzie e priorità di rimborso, oltre al rating."],
    ["Il secondo anno nascosto", "Tasso annuo a un anno 2%, a due anni 3% composto. Quale tasso a termine pareggia il secondo anno?", "Circa 4,01%", "3%", "Due anni rendono un fattore 1,03². Dividi per 1,02 e togli uno.", "È una previsione certa?", "È il tasso implicito nei prezzi di oggi. Premi per il rischio e liquidità possono separarlo dalle attese."],
    ["La cedola che finisce presto", "Titolo a cinque anni richiamabile a 100 dopo due. Nora paga 106. Se viene richiamato, quanta perdita in conto capitale?", "6", "Zero", "Il rimborso anticipato lascia meno cedole per assorbire il sovrapprezzo.", "Cosa confronti prima dell’acquisto?", "Calcola i rendimenti alle varie date di richiamo e a scadenza. Anche il minore presume pagamenti regolari."],
    ["Una notte di liquidità", "Garanzia da 100 con scarto del 3%. Quanta cassa riceve oggi chi si finanzia con un pronti contro termine?", "97", "103", "Lo scarto riduce il finanziamento rispetto al valore del titolo consegnato.", "Se domani la garanzia vale 90?", "A scarto invariato sostiene 87,30. Il contratto può richiedere altra garanzia o un rimborso."],
    ["Chi assorbe la prima perdita", "Prestiti per 100 divisi in una fetta subordinata da 8 e una prioritaria da 92. Perdite per 11. Quanto perde la prioritaria?", "3", "11", "I primi 8 consumano lo strato subordinato. La protezione si esaurisce lì.", "Mutui rimborsati in anticipo vanno sempre bene?", "Accorciano i tempi. Se i tassi scendono, la cassa può tornare quando reinvestirla rende meno."],
    ["Tre prestiti per Nora", "Fra un anno servono 100. Tre titoli rimborsano 100 fra uno, cinque e sette anni. Quale elimina la necessità di rivendere se paga?", "Quello a un anno", "Quello con cedola maggiore", "Allineare il rimborso alla spesa evita di dipendere dal prezzo di vendita.", "Velonda rende due punti in più dello Stato. Basta?", "Confronta scadenze omogenee, rischio di credito, facilità di vendita e perdita se l’emittente manca il pagamento."],
  ],
  Ob2: [
    ["Scontare data per data", "Ricevi 102 fra un anno e 108,16 fra due. Tassi annui a pronti 2% e 4%. Prezzo?", "200", "202", "102/1,02 + 108,16/1,04² = 200. Ogni data usa il suo tasso.", "Quando basta il rendimento unico?", "Riassume un prezzo noto. Per simulare movimenti diversi delle scadenze conserva la curva."],
    ["Risali l’albero", "Fra un anno i valori possibili sono 98 e 106. Pesi neutrali al rischio uguali, tasso odierno 2%. Prezzo oggi senza cedole?", "100", "102", "Media ponderata 102, poi dividi per 1,02. Ripeti a ogni nodo andando indietro.", "Come controlli l’albero?", "Riprezza i titoli senza opzioni usati per costruire la curva. I pesi di valutazione non sono frequenze osservate."],
    ["Il tetto invisibile", "A una data di richiamo il titolo senza opzione vale 109. L’emittente può rimborsare a 101 senza spese. Valore con esercizio ottimale?", "101", "109", "In quel nodo l’emittente sceglie il minore tra continuare e rimborsare.", "Come cambia il confronto fra spread?", "Separa il costo del diritto di richiamo. Lo spread corretto per l’opzione dipende dal modello dei tassi."],
    ["Diventare soci", "Un’obbligazione convertibile si scambia con 4 azioni da 24. Vale 110 sul mercato. Valore di conversione immediata?", "96", "110", "Moltiplica il rapporto di conversione per il prezzo del titolo. Convertire subito sacrifica 14 rispetto alla vendita.", "Cosa sostiene la differenza?", "Valuta il prestito senza conversione e la possibilità di scegliere più avanti. Controlla eventuali richiami."],
    ["Una curva che ruota", "Il tasso a due anni sale dal 2 al 3%. Quello a dieci resta al 4%. Differenziale finale?", "1 punto", "2 punti", "Il tratto breve sale da solo. La pendenza misurata fra i due punti si dimezza.", "Basta la duration totale?", "Misura la sensibilità nei singoli tratti. Uno spostamento parallelo avrebbe lasciato invariata la pendenza."],
    ["Una promessa esposta", "Esposizione positiva attesa 50, insolvenza 4%, recupero 25%. In un periodo senza sconto e con indipendenza, rettifica per credito?", "1,50", "2", "La rettifica riduce il valore di 50 × 0,04 × 0,75.", "Se l’esposizione aumenta proprio nella crisi?", "Modella insieme credito ed esposizione. La media incondizionata rischia di sottostimare la perdita."],
    ["Protezione sul credito", "Protezione CDS su un milione, premio annuo 150 punti base. Costo annuo a regime senza anticipo?", "15.000", "1.500", "Cento punti base valgono un punto percentuale. Moltiplica il nozionale per 1,5%.", "Evento coperto e recupero 35%. Quanto paga la protezione in contanti?", "In questo esempio 650.000 prima dei premi dovuti. Verifica definizione dell’evento e modalità di regolamento."],
    ["Il richiamo di Velonda", "Prestito ordinario 104, diritto di richiamo dell’emittente 5. Stima del titolo richiamabile?", "99", "109", "Il socio della società emittente beneficia della facoltà. Il creditore la cede e riceve un titolo che vale meno.", "Sul mercato costa 98. Lo scarto è robusto?", "Ricalcola con volatilità e spread diversi. Se l’opzione vale 7, la stima scende a 97 e il verdetto si inverte."],
  ],
  Ob3: [
    ["Oltre le cedole", "Cedole 4, perdita di prezzo 6, interessi reinvestiti 0,2 su capitale iniziale 100. Risultato?", "−1,8%", "4,2%", "Somma tutti i contributi. Un mandato di rendimento totale include anche il prezzo finale.", "Quale dato manca per un titolo estero?", "Il movimento della valuta e il costo di eventuali coperture."],
    ["Un pagamento inderogabile", "Devi versare 110 fra un anno. Un titolo senza cedola certo rende 10%. Quanto serve oggi?", "100", "99", "110/1,10 replica la spesa. Sottrarre il 10% da 110 usa la base sbagliata.", "Con molti impegni?", "Allinea i flussi quando possibile. Se pareggi solo valore e duration, verifica movimenti non paralleli e ribilancia."],
    ["L’indice impossibile da comprare", "Due fondi hanno duration 5. Uno ha solo titoli a cinque anni, l’altro scadenze brevi e lunghe. Reagiscono sempre allo stesso modo?", "No", "Sì", "La sensibilità media può coincidere pur distribuendosi su tratti diversi della curva.", "Come costruisci un campione?", "Abbina esposizioni per scadenza, settore e qualità di credito. Confronta gli scarti con i costi di replica."],
    ["Un movimento relativo", "Portafoglio lungo sul decennale e corto sul biennale con uguale sensibilità in euro. Sale solo il tasso biennale. Effetto iniziale?", "Guadagno", "Perdita", "Il prezzo breve scende e favorisce la vendita allo scoperto. La posizione lunga resta ferma nell’ipotesi.", "Cos’altro pesa sul risultato?", "Costo di finanziamento, rendimento nel tempo e variazione della sensibilità possono erodere il vantaggio."],
    ["Il premio assorbito", "Spread iniziale 2% annuo, duration sullo spread 4. Allargamento immediato di 0,5 punti. Impatto di prezzo stimato?", "−2%", "−0,5%", "Moltiplica −4 per 0,005. La perdita assorbe circa un anno di premio.", "Perché confrontare anche la liquidità?", "Vendere durante una crisi può costare più del prezzo indicativo usato nel calcolo."],
    ["Controllare un mandato", "Limite di perdita stimata 40.000 per un rialzo di 100 punti base. Il portafoglio perde 500 per punto. Rientra?", "No", "Sì", "La stima lineare è 50.000. La sensibilità massima ammessa è 400 per punto.", "Dopo una copertura di 120 per punto?", "Restano 380, ossia 38.000 nello scenario. Verifica anche credito, margini e rischio di base."],
  ],
  Fo1: [
    ["Quante quote hai?", "Fondo con attività 105.000 €, debiti 5.000 e 2.000 quote. Valore netto per quota?", "50 €", "52,50 €", "Sottrai i debiti prima di dividere. Ogni quota partecipa al patrimonio netto del fondo.", "Con 200 € quante aziende possiedi indirettamente?", "Dipende dal portafoglio. Quattro quote dello stesso fondo replicano le stesse esposizioni."],
    ["Il vantaggio che sparisce", "Gestore attivo +7% prima di spese per 1,5 punti. Indice +6%, fondo indicizzato costa 0,2 punti. Chi vince?", "L’indicizzato", "Il gestore attivo", "Nel confronto semplificato restano 5,8% e 5,5%. Il vantaggio lordo era inferiore al costo aggiuntivo.", "Basta un anno?", "Controlla rischio, indice scelto e risultati su più periodi incluse le gestioni chiuse."],
    ["Due prezzi per una quota", "ETF comprabile a 101 con patrimonio netto stimato per quota di 100. A che premio compri?", "1%", "Zero", "Il prezzo negoziato nasce dagli ordini. Dividi lo scarto di 1 per il valore della quota.", "L’indice estero è a mercato chiuso. Che cosa cambia?", "La stima può usare vecchi prezzi mentre gli ordini incorporano nuove informazioni."],
    ["Pagare ogni anno", "10.000 € crescono per 30 anni al 5% netto anziché al 6%. Differenza finale circa?", "14.215 €", "3.000 €", "Confronta 10.000 × 1,06³⁰ e 10.000 × 1,05³⁰. Rinunci anche alla crescita sui costi passati.", "Sottrai di nuovo le spese dal rendimento già netto?", "Le conteresti due volte. Aggiungi solo le spese esterne ancora escluse."],
    ["La valuta sulla schermata", "ETF comprato in euro, azioni solo in dollari senza copertura. Dollaro −10% in euro e azioni ferme in dollari. Rendimento in euro?", "−10%", "Zero", "Ogni dollaro di patrimonio compra meno euro. La valuta di negoziazione indica come regoli l’ordine.", "Dove cerchi conferma?", "Leggi indice, politica di cambio e classe nella scheda e nel documento con le informazioni chiave."],
    ["Due fondi, una posizione", "Metà capitale in ciascun fondo. Velonda pesa 10% nel primo e 30% nel secondo. Peso totale?", "20%", "40%", "Somma 0,5 × 10% e 0,5 × 30%. Conta ciò che i fondi possiedono.", "Come riduci il peso al 15% con quei fondi?", "Porta il primo al 75% e il secondo al 25%. Verifica anche le altre concentrazioni."],
    ["La leva si azzera ogni sera", "Indice +10% poi −10%. ETF con leva doppia giornaliera ideale, capitale 100. Quanto resta?", "96", "98", "100 × 1,20 × 0,80 = 96. L’indice finisce a 99. Ogni giorno la leva riparte da una base diversa.", "Cosa cerchi nel documento?", "La frequenza di azzeramento e l’obiettivo giornaliero. Simula anche due giorni di rialzo consecutivo."],
    ["Il piano di Nora", "Nora versa 100 € al mese. Tre ordini costano 2 € ciascuno. Quanto del versamento parte in commissioni?", "6%", "2%", "Tre ordini assorbono 6 €. Su importi piccoli il costo fisso pesa molto.", "Può tenere tre ETF facendo un ordine al mese?", "Può destinare il versamento alla componente più sotto il peso previsto. Controlla importo minimo e scostamenti."],
  ],
  Fo2: [
    ["Creare nuove quote", "Un paniere costa 10.000 e le quote equivalenti si vendono a 10.080. Creazione e scambi costano 95. Margine netto?", "−15", "80", "Un partecipante autorizzato può consegnare titoli in cambio di quote. Lo scarto deve coprire l’intera operazione.", "Perché il premio può restare?", "Mercati chiusi e titoli illiquidi rendono più costoso replicare il paniere."],
    ["Un ritardo regolare", "Fondo sempre 0,3 punti sotto l’indice in ogni anno osservato. Deviazione standard degli scarti annuali?", "Zero", "0,3 punti", "Uno scarto costante ha media negativa e variabilità nulla. Sono due misure distinte.", "Che cosa cerchi nei conti?", "Confronta commissioni, ritenute, liquidità, campionamento e ricavi da prestito titoli."],
    ["Il tempo di possesso", "Costo di andata e ritorno 0,4% e spese annue 0,2%. Costo semplice per sei mesi?", "0,5%", "0,3%", "Dimezzi solo la spesa annuale. All’ingresso e all’uscita sostieni comunque lo scarto di negoziazione.", "E su cinque anni?", "Circa 1,4% cumulato senza capitalizzazione. Confronta fondi sulla durata prevista."],
    ["Una settimana fra due gestori", "Un fondo aspetta sette giorni con 2 milioni liquidi. Indice +3%. Quanto rialzo perde rispetto all’indice?", "60.000 €", "6.000 €", "La liquidità ferma crea uno scarto di 2 milioni × 0,03 rispetto al mandato investito.", "Un ETF ponte elimina ogni rischio?", "Riduce il tempo fuori mercato. Restano scarto dall’indice, doppia negoziazione e rischio di tempi sbagliati."],
    ["Una regola per un solo cliente", "Una fondazione vuole escludere un singolo titolo già nel fondo comune. Può cambiare da sola quel paniere?", "No", "Sì", "La politica del fondo vale per l’insieme dei partecipanti. Un mandato separato può accogliere vincoli specifici.", "Come confronti le alternative?", "Misura il costo di personalizzare, i minimi di capitale e la distanza dal riferimento."],
  ],
  De1: [
    ["Il prezzo bloccato", "Velonda si impegna a comprare 10 tonnellate a 2.000 € ciascuna. A scadenza il prezzo è 1.800. Differenza rispetto al mercato?", "Paga 2.000 € in più", "Può rinunciare gratis", "Il forward obbliga entrambe le parti. Moltiplica la differenza di 200 per dieci.", "È una copertura fallita?", "Se l’obiettivo era fissare il costo a 20.000 €, è raggiunto. Restano consegna e rischio della controparte."],
    ["Il conto di domani", "Un future lungo su 50 unità scende da 110 a 106. Quanto viene addebitato nel regolamento giornaliero?", "200", "4", "Moltiplica 4 per 50. Il margine iniziale è una garanzia e può richiedere integrazioni.", "L’acquisto fisico avverrà fra due mesi. Quale rischio resta?", "La materia prima costerà forse meno, ma la cassa per i margini serve oggi."],
    ["Esercitare e perdere", "Nora paga 5 una call con prezzo di esercizio 40. A scadenza il titolo vale 43. Risultato netto?", "−2", "+3", "Il diritto di comprare a 40 vale 3. Esercitarlo recupera parte del premio pagato.", "Quando torna in pari?", "A 45. Sotto 40 lascia scadere il diritto e perde il premio."],
    ["Cambiare il debito", "Velonda paga indice più 2%. Con uno swap riceve lo stesso indice e paga 3%. Costo totale?", "5%", "3%", "Le due gambe variabili si annullano con date e importi identici. Resta anche il margine del prestito.", "E se il prestito usa un indice diverso?", "La differenza fra gli indici continua a muoversi. Si chiama rischio di base."],
    ["Comprare oggi e conservare", "Bene a 100, finanziamento annuo 4%, magazzino 3 pagato a fine anno. Nessun altro beneficio. Prezzo a termine teorico?", "107", "104", "Comprare a credito e conservare fino alla consegna costa 104 + 3. Confronta questa alternativa col contratto.", "Se il bene paga 2 a fine anno?", "Il possessore riceve 2. A parità di condizioni il termine scende a 105."],
    ["Due strade per lo stesso risultato", "Azione senza dividendi a 50, esercizio 50, tasso zero, call europea a 6. Put europea identica per data e strike?", "6", "Zero", "A scadenza azione più put vale quanto call più 50 in contanti. Oggi i due pacchetti devono costare uguale senza attriti.", "Con esercizio a 55 e call a 3?", "La put vale 3 + 55 − 50 = 8. Verifica sempre le date."],
    ["Pagare prima della crisi", "Un CDS costa 2% annuo su 500.000. Nessun evento coperto nel primo anno. Quanto ha pagato chi si protegge?", "10.000", "Zero", "Il premio remunera il rischio trasferito anche quando non scatta la protezione.", "Un declassamento basta per incassare?", "Leggi gli eventi previsti. Un rating più basso da solo può cambiare il prezzo senza far scattare il pagamento."],
    ["Il rischio cambia lato", "Velonda venderà 300 bici in dollari e vende a termine i dollari previsti per 500 bici allo stesso prezzo unitario. Quante bici equivalenti sono scoperte in eccesso?", "200", "Zero", "L’impegno di consegnare valuta supera gli incassi. Per colmare la differenza deve procurarsi dollari.", "Cosa verifichi prima di firmare?", "Distingui ordini confermati e previsioni, poi simula cancellazioni e ritardi."],
    ["Tre rischi in fabbrica", "Velonda incasserà 800.000 dollari e ne pagherà 300.000 nello stesso giorno. Esposizione netta?", "500.000 dollari", "1.100.000 dollari", "Le uscite in valuta assorbono parte degli incassi. Coprire tutto il fatturato crea un eccesso.", "E per alluminio e debito?", "Confronta quantità e date dei future con gli acquisti. Per lo swap abbina indice e capitale residuo del prestito."],
  ],
  De2: [
    ["Quando fermarsi", "In un nodo una put americana vale 7 se esercitata e 5 se mantenuta. Valore nel nodo?", "7", "5", "A ogni passaggio confronta esercizio immediato e valore attuale della continuazione. Scegli il maggiore.", "E per una put europea prima della scadenza?", "Il contratto impedisce l’esercizio in quel nodo. Resta il valore di continuazione, 5."],
    ["Dentro Black e Scholes", "Per una call europea senza dividendi, S × N(d₁) vale 64 e K × e⁻ʳᵀ × N(d₂) vale 58. Prezzo?", "6", "122", "Dal valore ponderato dell’azione sottrai quello dell’esborso futuro. S è il prezzo, K lo strike e N la distribuzione normale cumulata.", "Perché due pesi?", "Il prezzo dell’azione varia proprio negli scenari di esercizio. Il modello base assume volatilità e tasso costanti."],
    ["La copertura si muove", "100 opzioni su una azione ciascuna, delta 0,6. Quante azioni vendere per neutralizzare il primo movimento?", "60", "100", "Il delta traduce un piccolo movimento del sottostante in variazione di prezzo. Somma i delta delle posizioni.", "Se il delta sale a 0,7?", "Servono altre 10 azioni vendute. Il gamma descrive la variazione del delta al muoversi del prezzo."],
    ["Leggere il premio al contrario", "Una call quota 7. A volatilità 20% il modello dà 6, al 25% dà 7. Volatilità implicita?", "25%", "20%", "Cerca la volatilità che riproduce il prezzo osservato, mantenendo fermi gli altri dati.", "La realizzerai sicuramente?", "È un parametro ricavato dal mercato. Verifica come cambia fra scadenze e prezzi di esercizio."],
    ["Un tetto sul prestito", "Tasso variabile 6%, tetto 4%, capitale 100.000 per mezzo anno. Quanto compensa il singolo caplet a fine periodo?", "1.000", "2.000", "Prendi la parte positiva di 6% − 4% e moltiplica per capitale e frazione d’anno.", "Quanto vale oggi prima di conoscere il tasso?", "Il modello di Black usa tasso a termine, volatilità, scadenza e sconto. Il premio copre più scenari."],
    ["Un contratto già firmato", "Nora ha un forward lungo a 90. Il nuovo prezzo a termine per la stessa data è 98. Tasso residuo zero. Valore del vecchio contratto?", "8", "98", "Con un forward opposto bloccherebbe 98 − 90 alla consegna. A tassi positivi va scontata la differenza.", "E se il bene distribuisce cedole?", "Nel prezzo a termine considera solo quelle che spettano a chi detiene il bene prima della consegna."],
    ["Rifare lo swap", "Valore attuale dei pagamenti da ricevere 102, di quelli da versare 97. Valore dello swap per Nora?", "5", "199", "Sottrai il valore della gamba pagata da quello della gamba ricevuta.", "Perché all’inizio poteva valere zero?", "Il tasso fisso iniziale pareggiava le due gambe. La curva di mercato nel frattempo è cambiata."],
    ["Una put su Velonda", "Nora possiede 100 put, ciascuna su un’azione con delta −0,35. Per neutralizzare il delta deve comprare o vendere?", "Comprare 35 azioni", "Vendere 35 azioni", "Le put equivalgono localmente a −35 azioni. Una posizione positiva compensa il movimento iniziale.", "Il modello e l’albero divergono. Cosa controlli?", "Allinea dividendi, volatilità, date ed esercizio anticipato. Aumenta i passi e misura i costi della copertura."],
  ],
  De3: [
    ["Il pavimento ha un costo", "Azione pagata 100 e put con strike 95 pagata 3. A scadenza il titolo vale 60. Perdita complessiva?", "8", "5", "La put porta l’incasso a 95 contro un esborso totale di 103.", "Come riduci il premio netto?", "Vendere una call può finanziarne una parte. Nel collare rinunci al rialzo oltre lo strike della call."],
    ["Una scommessa sul movimento", "Call e put allo stesso strike 50 costano insieme 8. Il titolo finisce a 56. Risultato dello straddle comprato?", "−2", "+6", "Incassi 6 dalla call e perdi 8 di premi. Il movimento dev’essere abbastanza grande in una direzione.", "Dove sono i pareggi?", "A 42 e 58 a scadenza, prima dei costi."],
    ["Ridurre la sensibilità", "Perdita per punto base 700 da portare a 400. Un future venduto riduce la sensibilità di 60. Quanti contratti?", "5", "7", "Riduci il rischio di 700 − 400 = 300 per punto base. Dividi per la riduzione di 60 offerta da un contratto.", "Il portafoglio contiene obbligazioni societarie. Cosa resta?", "Un future governativo può ridurre il rischio di tasso lasciando aperto lo spread di credito."],
    ["Portare il beta a uno", "Portafoglio da 2 milioni, beta 0,7. Future da 100.000 con beta 1. Quanti comprare per arrivare a 1?", "6", "14", "L’esposizione mancante è 0,3 × 2 milioni. Dividi 600.000 per il nozionale unitario.", "Il beta storico basta?", "Controlla stabilità dei pesi e correlazioni. Ricalcola dopo flussi o movimenti ampi."],
    ["Una parte resta aperta", "Attività per un milione di dollari, vendita a termine di 700.000 dollari. Valore delle attività fermo. Esposizione residua?", "300.000 dollari", "700.000 dollari", "La copertura assorbe il 70% dell’importo iniziale.", "Se le attività crollano a 600.000 dollari?", "Ora la vendita supera le attività di 100.000. Rivedi il rapporto di copertura e la liquidità."],
    ["Varianza e volatilità", "Volatilità realizzata 30%, strike di volatilità 20%. Differenza fra varianze in decimali?", "0,05", "0,10", "Calcola 0,30² − 0,20². Un contratto sulla varianza pesa molto i movimenti estremi.", "Basta prevedere la direzione del mercato?", "Contano i movimenti lungo tutto il percorso e la convenzione di calcolo del contratto."],
    ["Tre coperture diverse", "Famiglia con 1.000 azioni. Ogni put copre 100 azioni. Quante per fissare un pavimento a scadenza su tutta la posizione?", "10", "100", "Dividi la quantità posseduta per quella contrattuale. Il premio riduce la protezione economica netta.", "Useresti lo stesso strumento per tutti?", "Per l’esportatore conta il cambio all’incasso. Per il fondo pensione conta la sensibilità degli impegni ai tassi."],
  ],
  Al1: [
    ["Il canone che resta", "Capannone da 400.000, affitto annuo 30.000, spese operative 10.000. Tasso di capitalizzazione?", "5%", "7,5%", "Dividi il reddito operativo netto di 20.000 per il prezzo. Considera anche i periodi senza inquilino.", "E con un mutuo?", "Calcola separatamente la cassa dopo le rate e confrontala col capitale proprio impiegato."],
    ["Rinnovare il contratto", "Un future sul grano vale 110 e a scadenza converge a un prezzo a pronti rimasto a 100. Risultato per unità acquistata?", "−10", "Zero", "Il contratto più caro del prezzo corrente può perdere valore avvicinandosi alla consegna. Questa curva è in contango sul tratto considerato.", "Cosa manca al rendimento complessivo?", "Aggiungi il rendimento della garanzia e considera le condizioni a ogni rinnovo."],
    ["Il ponte a pedaggio", "Transiti annui 2 milioni, pedaggio 3 €, costi 4 milioni. Margine operativo prima degli ammortamenti?", "2 milioni", "6 milioni", "I ricavi coprono prima i costi della rete. Con costi fissi il traffico amplifica il risultato.", "Se i transiti calano del 25%?", "Restano 4,5 milioni di ricavi e 0,5 di margine a costi invariati. Verifica eventuali minimi garantiti."],
    ["Una crescita a debito", "Pedalta costa 100, pagata con 60 di debito e 40 di capitale. Rivenduta a 110 con debito invariato. Rendimento dei soci senza altri flussi?", "25%", "10%", "Dopo il rimborso restano 50. Il guadagno di 10 si divide per 40.", "Se il prezzo scende a 80?", "Restano 20. Perdi metà del capitale prima di interessi e costi."],
    ["Un fondo quasi neutrale", "Fondo lungo 100 su Velonda e corto 100 su Pedalta. Velonda cala del 12%, Pedalta del 5%. Risultato prima dei costi?", "−7", "Zero", "La perdita di 12 supera i 5 guadagnati sulla posizione corta. Importi uguali lasciano il rischio relativo.", "Cosa potrebbe impedire di aspettare?", "Richieste di margine, ritiro dei titoli prestati e riscatti dei clienti."],
    ["La parità promessa", "Un token promette 1 dollaro. Ne esistono 100 milioni, riserve liquidabili subito per 70 milioni. Quota coperta subito?", "70%", "100%", "Dividi il valore realizzabile oggi per le promesse. Le altre riserve potrebbero richiedere tempo.", "Prima di credere alla parità cosa controlli?", "Diritti di rimborso, custode, verifica delle riserve e condizioni per sospendere i prelievi."],
    ["Il massimo precedente", "Fondo sceso da 100 a 80 e risalito a 105. Commissione del 20% solo sopra il precedente massimo di 100. Quanto paga?", "1", "5", "Il recupero fino a 100 resta escluso. Il 20% si applica ai 5 eccedenti.", "E con un nuovo massimo di 105 e valore finale 102?", "Nessuna nuova commissione di risultato con questa regola. Restano eventuali spese fisse."],
    ["Il tempo nel multiplo", "Due fondi raddoppiano il capitale senza pagamenti intermedi, uno in tre anni e uno in dieci. Stesso rendimento annuo?", "No", "Sì", "Il multiplo è 2 per entrambi. La crescita composta è 2 elevato a 1/anni meno uno, circa 26% contro 7,2%.", "Con più richiami?", "Inserisci date e segni di ogni pagamento. Verifica quanto del valore finale è ancora stimato."],
    ["L’impegno nascosto", "Nora ha 30 liquidi, impegni residui con un fondo di 25 e una spesa certa di 12. Se coincidono, cosa manca?", "7", "Zero", "Le richieste possibili sommano a 37. Il patrimonio investito potrebbe essere bloccato.", "Come valuti una nuova quota?", "Simula richiami anticipati insieme a distribuzioni rinviate e mercati in calo."],
  ],
  Al2: [
    ["Un punto sui mattoni", "Reddito operativo stabile 60.000, tasso di capitalizzazione dal 5 al 6%. Nuova stima?", "1 milione", "1,2 milioni", "Dividi il reddito annuo per 0,06. Senza perdere un euro di affitto il valore cala di 200.000.", "Quando abbandoni questa scorciatoia?", "Con lavori o contratti in scadenza stima anno per anno e verifica i prezzi di immobili comparabili."],
    ["La società immobiliare", "Immobili a valore corrente 900, debiti 500, nessun’altra voce, 20 azioni. Patrimonio netto per azione?", "20", "45", "Solo 400 spettano ai soci. A un prezzo di 16 lo sconto sul valore patrimoniale è del 20%.", "È un affare automatico?", "Verifica perizie, scadenze dei debiti e cassa dopo le manutenzioni ricorrenti."],
    ["Il primo investitore", "Startup valutata 8 milioni prima di un aumento di capitale da 2 milioni. Quota dei nuovi soci?", "20%", "25%", "Dopo il versamento il valore teorico è 10. Il nuovo denaro compra 2/10.", "E se i fondatori vendono quote proprie?", "La cassa va ai venditori. A valutazione 8, acquistare 2 di quote esistenti corrisponde al 25%."],
    ["Il valore della scorta", "Metallo a 100, finanziamento 5, custodia 4, beneficio di disponibilità 6. Costo a termine in un modello additivo?", "103", "109", "Alla spesa di 109 sottrai il valore di avere il metallo pronto in fabbrica.", "Cosa succede se mancano scorte?", "Evitare il fermo produzione può valere molto. Il premio per la disponibilità immediata può invertire la curva."],
    ["Il rischio della fusione", "Offerta a 50, titolo a 48, prezzo se salta 30. Probabilità di successo ipotizzata 90%. Valore atteso senza sconto?", "48", "50", "0,9 × 50 + 0,1 × 30 = 48. Una rottura costa quanto nove successi rendono.", "Se l’esito tarda un anno?", "Considera il capitale immobilizzato, il costo del finanziamento e la dipendenza fra operazioni in crisi."],
    ["Il fondo rivende Pedalta", "Acquisto a 120 con 80 di debito. Uscita a 150 con 50 residui. Multiplo dei soci senza altri flussi?", "2,5 volte", "1,25 volte", "Investono 40 e incassano 100. Dei 60 guadagnati, 30 derivano dal prezzo e 30 dal debito rimborsato.", "Che cosa spiega il rimborso?", "Ricostruisci la cassa operativa, gli investimenti rinviati e le eventuali dismissioni."],
  ],
  Bi1: [
    ["La bici non è ancora partita", "Velonda incassa 900 € a dicembre. Il cliente ottiene il controllo della bici solo a gennaio. In quale mese registra il ricavo di questa vendita?", "Gennaio", "Dicembre", "L’anticipo crea un obbligo verso il cliente. La consegna trasferisce il controllo secondo il contratto dell’esempio.", "Se il prezzo comprende manutenzione per due anni?", "Separa le prestazioni distinte e ripartisci il prezzo in base ai prezzi di vendita autonomi. La quota di assistenza segue il servizio."],
    ["Il cliente paga fra tre mesi", "Utile 60, ammortamenti 15, crediti commerciali aumentati di 40. Nessun altro aggiustamento. Cassa operativa?", "35", "115", "Riaggiungi il costo senza uscita e togli i ricavi ancora da incassare. È il metodo indiretto.", "Con 25 di investimenti pagati?", "Restano 10 di cassa operativa dopo gli investimenti. Controlla se bastano per il debito in scadenza."],
    ["La fabbrica a credito", "Velonda compra un impianto a credito per 80. Variazione immediata del patrimonio netto senza altri effetti?", "Zero", "+80", "Compare un’attività e nasce un debito uguale. Il patrimonio netto è ciò che resta sottraendo le passività.", "Fra un anno cosa cambia?", "L’ammortamento riduce il risultato. Il pagamento del capitale riduce insieme cassa e debito."],
    ["Un ROE spettacolare", "Utile 12, attività medie 200, patrimonio medio 60. Rendimento del capitale proprio?", "20%", "6%", "Dividi 12 per 60. Il 6% rapporta l’utile alle attività. La leva moltiplica l’effetto sui soci.", "Quale impresa è più efficiente?", "Scomponi il ROE in margine netto × rotazione delle attività × attività su patrimonio. Isola il contributo del debito."],
    ["I telai rincarano", "Compri un telaio a 80 e uno a 120, poi ne vendi uno. Con FIFO quanto resta in magazzino?", "120", "100", "Esce contabilmente il più vecchio. Al costo medio rimarrebbe 100 e il costo del venduto salirebbe di 20.", "Se il valore netto realizzabile è 90?", "Con i principi internazionali riduci da 120 a 90. Il costo storico può superare ciò che recupererai."],
    ["Il costo della pressa", "Pressa da 110, valore residuo 10, vita utile cinque anni. Ammortamento annuo lineare?", "20", "22", "Distribuisci solo 110 − 10 sui cinque anni di utilizzo.", "Dopo due anni il valore recuperabile è 50. Che succede?", "Restano 70 in bilancio. Se il valore recuperabile è confermato, rileva una perdita di 20."],
    ["Le imposte rinviate", "Macchina iscritta a 80, valore fiscale 60. Differenza imponibile, aliquota ipotetica 25%. Passività differita?", "5", "20", "I 20 sono la base temporanea. Moltiplicali per l’aliquota applicabile al recupero.", "E per un costo mai deducibile?", "La differenza permanente non si riversa in futuro. Non genera da sola imposte differite."],
    ["Il debito sotto la pari", "Obbligazione emessa a 95, cedola 3, interesse effettivo del primo anno 5%. Oneri di competenza?", "4,75", "3", "Applica il tasso effettivo al debito iniziale. La parte oltre la cedola aumenta il debito contabile di 1,75.", "Cosa riconcili a fine anno?", "95 + 4,75 − 3 = 96,75. Distingui sempre esborso e costo maturato."],
    ["Vendite sospette", "Vendite da 100 a 110, crediti da 20 a 44. Quale voce cresce più rapidamente?", "I crediti", "Le vendite", "Le vendite aumentano del 10%, i crediti del 120%. Può essere cambiato il tempo concesso ai clienti.", "È una prova di frode?", "Verifica incassi successivi, resi, condizioni commerciali e note del revisore prima di concludere."],
    ["I tre prospetti di Velonda", "Cassa iniziale 30, flusso operativo +45, investimenti −60, finanziamenti +20. Saldo finale?", "35", "15", "30 + 45 − 60 + 20 = 35. I 20 raccolti compensano il disavanzo operativo dopo gli investimenti.", "Il consiglio propone dividendi per 30. Quale dubbio sollevi?", "Resterebbero 5. Confronta scadenze immediate, credito disponibile e tempi degli incassi prima del voto."],
  ],
  Bi2: [
    ["Il pezzo degli altri", "Velonda controlla una società posseduta all’80% che vende 100 a terzi. Ricavi inclusi nel consolidato integrale?", "100", "80", "Il controllo porta nel gruppo tutte le vendite esterne. La quota dei terzi emerge separatamente nel patrimonio e nel risultato.", "E se 30 di quei 100 fossero vendite interne?", "Elimina i 30 infragruppo. Restano 70 di vendite a clienti esterni."],
    ["Una pensione promessa", "Valore attuale degli impegni 150, attività dedicate 120. Disavanzo del piano?", "30", "150", "Confronta impegni e risorse alla stessa data. Il costo annuale comprende componenti diverse dal versamento.", "Se il tasso di sconto scende?", "A parità di prestazioni il valore degli impegni sale. Rivaluta anche gli investimenti del piano."],
    ["La fattura in dollari", "Credito di 120 dollari. Cambio iniziale 1,20 dollari per euro, finale 1,00. Variazione in euro?", "+20", "−20", "Il credito passa da 100 a 120 €. Per ottenere euro dividi i dollari per la quotazione indicata.", "È come convertire un’intera controllata?", "Distingui una partita in valuta dalla traduzione dei prospetti di una società con propria valuta funzionale."],
    ["Due bilanci speciali", "Banca con 40 di prestiti deteriorati lordi su 1.000 di prestiti lordi. Incidenza?", "4%", "40%", "Usa il portafoglio prestiti come denominatore. Le rettifiche indicano quanto rischio è già stato assorbito in bilancio.", "Per una compagnia danni useresti lo stesso indicatore?", "Guarda sinistri e spese sui premi di competenza e valuta l’adeguatezza delle riserve."],
    ["L’utile che corre solo", "Utile 90, cassa operativa 35, attività medie 500. Scarto fra utile e cassa su attività?", "11%", "18%", "Dividi 55 per 500. Uno scarto persistente merita un controllo delle componenti stimate.", "Come distingui crescita e manipolazione?", "Segui incassi, scorte e svalutazioni negli anni successivi. Un punteggio anomalo è un indizio da verificare."],
    ["Mettere sullo stesso piano", "Risultato operativo 80 incluso un guadagno unico di 15 e una spesa irripetibile di 5. Risultato normalizzato?", "70", "60", "Togli il guadagno e riaggiungi la spesa. Per ogni rettifica cerca una voce equivalente nei concorrenti.", "La ristrutturazione si ripete ogni anno. Cosa cambi?", "Se il costo ricorre, mantienilo nella previsione. In quel caso il risultato scende a 65."],
    ["Pari utili, diverse casse", "Velonda e Pedalta guadagnano 50 ciascuna. Cassa operativa 65 e 30, investimenti 25 e 5. Chi genera più cassa dopo gli investimenti?", "Velonda", "Pedalta", "Restano 40 contro 25. Gli investimenti bassi di Pedalta da soli non compensano gli incassi deboli.", "Che prova chiedi?", "Controlla se Pedalta ha rinviato manutenzioni e se Velonda ha accelerato incassi solo a fine anno."],
  ],
  Fi1: [
    ["Il progetto che sembra redditizio", "Investi 100 oggi e ricevi 108 fra un anno. Costo del capitale 10%. Valore attuale netto?", "Circa −1,82", "+8", "108/1,10 − 100 misura il valore creato oggi rispetto all’alternativa di pari rischio. Un rendimento dell’8% non supera la soglia.", "Uno studio da 6 è già stato pagato. Lo togli ancora?", "È irrecuperabile. Conta solo ciò che cambia se approvi il progetto, incluso l’uso alternativo degli spazi."],
    ["Il beneficio del debito", "Interessi deducibili 20 e aliquota ipotetica 25%, utile imponibile sufficiente. Risparmio fiscale?", "5", "20", "La deduzione riduce la base di 20. L’imposta scende di 20 × 0,25.", "Conviene indebitarsi senza limite?", "Simula vendite deboli. Interessi fissi, vincoli e costi di dissesto possono assorbire il vantaggio."],
    ["Il prezzo dei finanziamenti", "60% capitale proprio al 10%, 40% debito al 5%, aliquota 25% con piena deducibilità. Costo medio ponderato?", "7,5%", "8%", "WACC = 0,6 × 10% + 0,4 × 5% × 0,75. Usa i pesi di mercato coerenti col progetto.", "E per un prodotto molto più rischioso?", "Cerca imprese con rischio operativo simile e adegua la leva. Il tasso medio della casa può essere troppo basso."],
    ["Quanti giorni finanziare", "Scorte per 50 giorni, incasso in 40, pagamento fornitori in 30. Ciclo di cassa?", "60 giorni", "120 giorni", "50 + 40 − 30. I fornitori finanziano una parte del tempo che separa acquisti e incassi.", "Con 2.000 € al giorno di fabbisogno uniforme, dieci giorni in meno quanto liberano?", "Circa 20.000 €. Valuta se ridurre le scorte può causare consegne mancate."],
    ["L’utile per azione sale da solo", "Utile invariato 90, azioni da 100 a 90 dopo un riacquisto. Nuovo utile per azione?", "1", "0,90", "Lo stesso utile si divide fra meno azioni. L’aumento non dimostra crescita delle vendite.", "Cosa chiedi al consiglio?", "Quanto ha pagato rispetto al valore stimato, come ha finanziato l’acquisto e a quali progetti ha rinunciato."],
    ["Chi controlla la decisione", "Un amministratore propone un fornitore di famiglia a 105. Un concorrente offre lo stesso servizio a 100. Sovraccosto rispetto al concorrente?", "5%", "Circa 4,76%", "Il termine di confronto è 100. Un conflitto può spostare valore dai soci al fornitore.", "Quale procedura proponi?", "Rendi visibile il legame, chiedi una valutazione indipendente e documenta offerte e motivazione della scelta."],
    ["La fabbrica elettrica", "Investimento iniziale 500. Valore attuale degli incassi netti 560, compresa la vendita finale. Un terreno usato si potrebbe vendere oggi a 90. VAN?", "−30", "+60", "Rinunciare alla vendita costa 90. Il valore creato diventa 560 − 500 − 90.", "Quanto devono valere i flussi per riaprire il dossier?", "Oltre 590 per un VAN positivo. Verifica prima se una linea più piccola permette di conservare il terreno."],
  ],
  Fi2: [
    ["Il costo marginale", "Debito storico al 2%, nuovo prestito equivalente al 6%, aliquota 20% e interessi deducibili. Costo marginale netto?", "4,8%", "1,6%", "Per finanziare oggi usa il tasso disponibile oggi. Moltiplica 6% per 0,80.", "Manca un rating. Da dove parti?", "Confronta emittenti simili per copertura degli interessi, leva, durata, valuta e garanzie."],
    ["Chi prende le sinergie", "Pedalta vale 100 da sola. Sinergie nette attualizzate 30. Velonda offre 125. Valore creato per chi compra?", "5", "30", "Il premio di 25 trasferisce ai venditori gran parte dei benefici attesi.", "Se si realizza solo metà delle sinergie?", "Il valore per chi compra diventa −10. Valuta un pagamento legato ai risultati."],
    ["La divisione ceduta", "Incasso netto dalla vendita 90. Valore attuale della divisione mantenuta 85. Costi centrali aggiuntivi dopo la vendita, attualizzati 8. Conviene?", "No, si perdono 3", "Sì, si guadagnano 5", "Confronta 90 − 8 con 85. Alcuni servizi centrali non si riducono quando esce la divisione.", "Quale costo renderebbe indifferenti?", "Cinque. Negozia il trasferimento di servizi oppure rivedi il piano dei costi."],
    ["Un budget stretto", "Budget 100. Un progetto costa 100 con VAN 18. Due progetti indipendenti costano 50 ciascuno con VAN 11 ciascuno. Quale combinazione crea più valore?", "I due piccoli", "Il grande", "I due piccoli insieme generano 22 contro 18 alla stessa spesa iniziale.", "Se condividono clienti e il VAN congiunto perde 6?", "Scendono a 16. Il progetto grande torna preferibile."],
    ["Una multa già prevista", "Rischio di sanzione del 20% per 50 fra un anno. Costo atteso prima dello sconto?", "10", "50", "Moltiplica probabilità per danno. Il costo nello scenario avverso resta 50.", "Lo hai incluso nei flussi. Alzi anche il tasso per gli stessi 10?", "Evita di conteggiare due volte la perdita attesa. Valuta a parte l’esposizione ai rischi di mercato."],
    ["Velonda compra Pedalta?", "Valore autonomo 160, benefici attualizzati 40, integrazione 15, offerta 190. Saldo per Velonda?", "−5", "+10", "160 + 40 − 15 − 190 = −5. Il prezzo massimo a saldo zero è 185.", "Se paga in azioni cambia il giudizio?", "Stima il valore delle quote cedute e la diluizione. Un aumento dell’utile per azione da solo non risolve il deficit."],
  ],
  Po1: [
    ["Metà e metà", "Due titoli con volatilità annua 20%, correlazione zero e pesi uguali. Volatilità del portafoglio?", "Circa 14,1%", "10%", "Somma le varianze pesate 0,5² × 0,2² due volte e prendi la radice. Il termine incrociato qui è zero.", "Se la correlazione sale a uno?", "La volatilità torna al 20%. La diversificazione può indebolirsi quando i titoli iniziano a muoversi insieme."],
    ["Una scelta dominata", "Due portafogli hanno rendimento atteso 6% e volatilità 9% oppure 13%. Quale è efficiente fra i due secondo media e varianza?", "Quello al 9%", "Quello al 13%", "A pari rendimento atteso il primo richiede meno rischio misurato dalla volatilità. Scartare le alternative dominate aiuta a costruire la frontiera.", "E se il primo blocca i soldi dieci anni?", "Introduci la liquidità fra i vincoli prima di ottimizzare."],
    ["Il beta di Nora", "Tasso sicuro 2%, rendimento atteso del mercato 8%, beta 0,5. Rendimento richiesto dal CAPM?", "5%", "4%", "Somma al 2% metà del premio di mercato, cioè metà di 6 punti.", "Un titolo può avere beta basso e perdere molto?", "Sì. Una crisi specifica dell’emittente può colpirlo anche se si muove poco col mercato."],
    ["Il rischio sopportabile", "Nora ha 20.000 € e deve pagarne 18.000 domani. Nessun altro incasso. Qual è la perdita massima compatibile col pagamento?", "2.000 €", "18.000 €", "La capacità di rischiare dipende dagli impegni. Anche una persona tranquilla durante i crolli deve coprire la spesa.", "Cosa scrivi nella politica di investimento?", "Importo, data, liquidità necessaria e perdita tollerabile sul resto. Distingui ciò che può permettersi da ciò che desidera."],
    ["Cosa pesa davvero", "Il 60% azionario perde il 20%. Il 40% obbligazionario resta fermo. Perdita totale?", "12%", "20%", "Il contributo azionario è 0,60 × −20%. La quota di capitale non indica da sola la quota di rischio.", "E se anche le obbligazioni perdono il 10%?", "Aggiungi −4 punti. Una regola 60/40 non assicura una perdita massima."],
    ["Usare i nuovi versamenti", "Azioni 66, obbligazioni 34. Arrivano 10 da investire. Obiettivo 60/40. Quanto va alle obbligazioni?", "10", "4", "Con 110 il peso voluto delle azioni vale già 66. Portare le obbligazioni a 44 ristabilisce il rapporto.", "Perché usare prima gli incassi?", "Puoi ridurre vendite e commissioni. Se i flussi sono piccoli definisci soglie di intervento."],
    ["Un piano per due date", "Nora ha 50.000 e riserva 10.000 per il prossimo anno. Sul resto vuole metà azioni. Quanto investe in azioni?", "20.000", "25.000", "Applica il peso al capitale libero dopo la riserva. Sul totale le azioni pesano il 40%.", "Dopo un calo del 25% delle azioni e resto fermo?", "Nella parte a lungo termine restano 15.000 e 20.000. Per tornare alla metà sposta 2.500 senza usare la riserva."],
  ],
  Po2: [
    ["Il patrimonio che non vedi", "Attività finanziarie 100, valore attuale del lavoro futuro 300, impegni attualizzati 250. Saldo economico?", "150", "−150", "Somma capitale umano e finanziario, poi togli gli impegni. Il reddito futuro è incerto e difficile da vendere.", "Nora lavora in Velonda e ne possiede azioni. Quale rischio emerge?", "Una crisi della stessa azienda può colpire insieme stipendio e investimenti."],
    ["Pesi fragili", "Un aumento di 0,1 punti nel rendimento stimato sposta il peso ottimo dal 10 al 70%. Quanto cambia il peso?", "60 punti", "6 punti", "Un piccolo errore nella stima genera una posizione enorme. Ripeti il calcolo con campioni e ipotesi diverse.", "Quale rimedio provi?", "Imponi limiti motivati e confronta i pesi con quelli impliciti nei prezzi di mercato. Misura il risultato fuori campione."],
    ["Il surplus si riduce", "Attività da 120 a 125, impegni da 100 a 110. Variazione del surplus?", "−5", "+5", "La differenza fra attività e impegni scende da 20 a 15. Un portafoglio in crescita può coprire meno bene gli impegni.", "Come separi i compiti?", "Costruisci una componente sensibile agli stessi fattori degli impegni. Assegna al resto un obiettivo di rendimento."],
    ["Il costo della correzione", "Ribilanciare oggi vale 900 di beneficio stimato ma implica 300 di commissioni e 800 di imposte incrementali. Saldo atteso?", "−200", "+600", "Sottrai entrambi gli oneri al vantaggio previsto. Stima separatamente il costo dell’attesa.", "E se è stato violato un limite vincolante?", "Il limite restringe le alternative ammesse. Cerca il modo meno costoso di rientrare."],
    ["Liquidità sotto pressione", "Disponibilità 40, richiami previsti 30, distribuzioni attese 20, spese 25. Se le distribuzioni slittano, saldo?", "−15", "+5", "Le uscite restano 55 contro 40 disponibili. Un flusso atteso non equivale a cassa certa.", "Aumenti gli impegni illiquidi?", "Prima simula richiami concentrati e tempi di vendita. Verifica anche se le perizie smussano la volatilità osservata."],
    ["Stessi soldi, calendari diversi", "Due patrimoni da 100 devono pagare rispettivamente 40 domani e 40 fra vent’anni. A chi serve più liquidità immediata?", "Al primo", "A entrambi uguale", "Importo e data definiscono insieme l’impegno. La famiglia potrebbe avere inoltre spese impreviste.", "Che cosa chiedi al fondo pensione?", "Calendario delle prestazioni, contributi attesi, sensibilità ai tassi e regole di copertura prima di assegnare rischio."],
  ],
  Mi1: [
    ["Il versamento cambia il giudizio", "100 salgono a 110. Nora aggiunge 90 e i 200 scendono a 180. Rendimento concatenato?", "−1%", "−5,26% circa", "Moltiplica 1,10 per 0,90 e togli uno. Il versamento separa i due periodi. In euro Nora perde 10 su 190 versati.", "Per misurare l’esperienza di Nora?", "Usa date e importi dei flussi per calcolare il tasso interno. Per confrontare gestori separa l’effetto dei versamenti."],
    ["Un punto per unità di rischio", "Rendimento medio 8%, tasso sicuro 2%, volatilità dei rendimenti in eccesso 12%, stessa frequenza. Sharpe?", "0,5", "0,67", "Dividi il premio di 6 punti per 12. Il rapporto tratta anche gli scostamenti positivi come variabilità.", "Se il cliente teme soprattutto i crolli?", "Misura perdita massima dal picco e variabilità sotto una soglia. Guarda anche quanto dura il recupero."],
    ["La scelta del settore", "Fondo 40% bici contro 30% dell’indice. Settore +8%, indice totale +3%. Effetto allocazione secondo Brinson-Fachler?", "+0,5 punti", "+0,8 punti", "Moltiplica il sovrappeso di 10 punti per il vantaggio di 5 punti del settore sul mercato.", "E se i titoli scelti fanno solo il 6%?", "La selezione penalizza il risultato. Distingui il peso del settore dalla scelta delle imprese."],
    ["Il rendimento spiegato", "Fondo +9% oltre il tasso sicuro, esposizione al mercato 1,2 e premio di mercato 6%. Residuo nel modello a un fattore?", "1,8 punti", "3 punti", "Il mercato spiega 1,2 × 6 = 7,2 punti. Sottrai il contributo dal risultato osservato.", "È prova di abilità?", "Controlla altri fattori come dimensione e stile. Un solo periodo mescola capacità e fortuna."],
    ["Molte idee simili", "Un gestore fa 100 operazioni identiche sulla stessa notizia. Quante idee indipendenti ha espresso?", "Una", "Cento", "L’ampiezza utile conta decisioni indipendenti. Moltiplicare gli ordini non diversifica l’errore di previsione.", "Cosa limita il valore aggiunto?", "Accuratezza delle previsioni, indipendenza, costi e libertà di trasformare segnali in posizioni."],
    ["Il vincitore scelto dopo", "Su 100 gestori senza abilità, un test segnala per errore il 5% in media. Quanti sembrano bravi per caso in media?", "5", "Zero", "100 × 0,05 = 5 falsi positivi attesi. Cercare il vincitore fra molti cambia la forza della prova.", "Quale verifica chiedi?", "Usa un periodo nuovo e un indice coerente. Controlla se persone, processo e costi sono rimasti gli stessi."],
    ["Stesso traguardo, due strade", "Due fondi da 100 finiscono a 110. Il primo passa prima da 70, il secondo da 102. Perdita massima osservata del primo?", "30%", "10%", "Misura la discesa dal massimo precedente al minimo successivo. Il rendimento finale nasconde il percorso.", "Quale dato interessa a chi deve prelevare nel mezzo?", "Simula il numero di quote vendute al minimo. Dopo un prelievo le due strade non portano più allo stesso saldo."],
  ],
  Mi2: [
    ["Il limite aggregato", "Tre uffici rischiano 4 ciascuno sullo stesso evento. Perdono tutti insieme. Perdita complessiva nello scenario?", "12", "4", "Una divisione organizzativa non separa il fattore di rischio. Somma le perdite dello scenario comune.", "Chi deve agire?", "Assegna responsabilità per il limite complessivo e definisci chi interviene quando più uffici lo consumano insieme."],
    ["La coda oltre la soglia", "In 100 scenari equiprobabili le cinque perdite peggiori sono 6, 8, 10, 12 e 24. Perdita media nel peggior 5%?", "12", "6", "Somma 60 e dividi per cinque. L’Expected Shortfall guarda quanto si perde dentro la coda.", "Il valore a rischio al 95% dà lo stesso dato?", "Il VaR individua una soglia della distribuzione. Non misura la gravità media degli esiti che la superano."],
    ["Partire dalla rottura", "Il fondo può perdere 900. Perde circa 15 per punto base di rialzo. Quale shock esaurisce il margine nel modello lineare?", "60 punti base", "135 punti base", "900/15 = 60. Una prova inversa cerca lo shock che rende il piano insostenibile.", "Come la rendi credibile?", "Ricalcola le posizioni non lineari e combina tassi, spread, vendite forzate e richieste di garanzie."],
    ["Un limite quasi pieno", "Limite 200, uso attuale 170. Un ordine aggiunge 45 di rischio misurato dopo compensazioni. Sforamento?", "15", "45", "Il nuovo totale è 215. Solo 30 erano ancora disponibili.", "Cosa registri prima di decidere?", "Misura, fonte, orario, responsabile e azione prevista. Rivaluta l’intero portafoglio per un ordine ridotto."],
    ["Il prezzo della lentezza", "Decisione di comprare 100 azioni a 20. Eseguite tutte a 20,08 con commissioni totali 3. Costo rispetto alla decisione?", "11", "8", "Somma 100 × 0,08 e 3. Lo scarto di esecuzione comprende più delle sole commissioni.", "Se ne compri solo 70 e il prezzo poi sale?", "Stima anche il guadagno perso sulle 30 mancanti rispetto al prezzo di decisione."],
    ["Il rapporto al comitato", "Limite di stress 5 milioni. Perdita simulata 6,4 milioni. Una copertura la riduce di 1,1. Si rientra?", "No", "Sì", "La perdita resta 5,3 milioni. Manca una riduzione di almeno 300.000.", "Cosa porti in riunione?", "Indica causa, scarto residuo, liquidità necessaria e scadenza per il rientro. Assegna un responsabile e ripeti la prova."],
  ],
  Sa1: [
    ["La cifra già impegnata", "Una famiglia ha 200.000 €. Fra sei mesi ne deve versare 80.000 per una casa. Nessun altro incasso. Quanto resta per obiettivi più lontani prima della riserva?", "120.000 €", "200.000 €", "Separa le date prima di chiedere quanto rischio vuole correre. Il saldo corrente comprende denaro già destinato.", "Quale domanda cambia il piano?", "Chiedi quali altre spese sono inderogabili e quali sono rinviabili, poi concorda la priorità."],
    ["La durata del prelievo", "Spese reali annue 30.000, pensione reale 22.000, durata esatta 25 anni, rendimento reale zero. Capitale necessario?", "200.000", "750.000", "Il capitale finanzia solo la differenza di 8.000 all’anno. Moltiplica per 25.", "E se la pensione dura 35 anni?", "Occorrono altri 80.000 in queste ipotesi. Simula anche cattivi rendimenti nei primi anni di prelievo."],
    ["Il lavoro da proteggere", "Se manca un reddito, spese future attualizzate 400.000 e risorse disponibili 250.000. Fabbisogno residuo?", "150.000", "400.000", "La protezione cerca di colmare il divario economico dei superstiti. Verifica quali risorse sono davvero accessibili.", "Quando ripeti il conto?", "Alla nascita di un figlio, alla riduzione del mutuo o se cambia il reddito dell’altra persona."],
    ["Il prelievo fiscale", "Guadagno 1.000 su 10.000. Imposta ipotetica del 20% solo sul guadagno. Rendimento netto?", "8%", "10%", "Tolti 200 restano 800 su 10.000. Il capitale iniziale non entra nella base dell’esempio.", "Se il pagamento è rinviato?", "Proietta le due date e il rendimento della somma temporaneamente disponibile. Verifica le regole del paese."],
    ["L’azienda di famiglia", "Patrimonio 1 milione, impresa familiare 700.000. L’impresa perde il 40%, il resto è stabile. Calo totale?", "28%", "40%", "Il contributo è 70% × −40%. Se lo stipendio dipende dall’impresa può diminuire anche il reddito futuro.", "Come riduci la dipendenza senza vendere subito?", "Simula destinazioni diverse dei nuovi risparmi e scenari di cessione graduale. Verifica vincoli di controllo e costi."],
    ["Un dono sostenibile", "Attività liquide 500, riserva necessaria 320 e spese imminenti ulteriori 60. Quanto resta al massimo prima di costi e vincoli giuridici?", "120", "180", "Proteggi riserva e pagamenti prima di calcolare la disponibilità economica per una donazione.", "Questa cifra coincide con la quota disponibile per legge?", "Sono calcoli diversi. Ricostruisci famiglia, donazioni passate e regime patrimoniale con un professionista."],
    ["La cifra a cui sei legato", "Prezzo di acquisto 80, oggi 50. Per tornare a 80 che rialzo serve?", "60%", "37,5%", "La perdita era 30 su 80. Il recupero richiesto è 30 su 50. Il vecchio prezzo può diventare un’ancora mentale.", "Cosa chiedi al cliente?", "Se oggi avesse 50 in contanti, comprerebbe quel titolo considerando alternative, costi e obiettivi?"],
    ["Il fondo in pensione", "Fondo a prestazione definita con attività 900 e impegni attualizzati 1.000. Copertura?", "90%", "110%", "Dividi le attività per gli impegni. Un disavanzo di 100 impone di esaminare contributi e rendimento necessario.", "In un piano a contribuzione definita cosa cambia?", "Il risultato dell’investimento influenza direttamente il montante dell’aderente. Verifica eventuali garanzie."],
    ["Spendere senza impoverire", "Fondazione con patrimonio 100 e spesa annua 5 a fine anno. Inflazione 3%. Che rendimento serve per finire con patrimonio reale invariato, senza costi?", "8%", "5%", "Devi chiudere a 103 dopo aver erogato 5. Il patrimonio deve arrivare prima a 108.", "Il rendimento è molto variabile. Come stabilizzi le erogazioni?", "Simula una regola di spesa basata su valori medi pluriennali e controlla la liquidità nelle crisi."],
    ["Un bilancio da difendere", "In uno scenario le attività perdono 12 e le passività calano di 15. Variazione del patrimonio economico?", "+3", "−27", "Il patrimonio è attività meno passività. Sottrarre una variazione negativa compensa la perdita sugli investimenti.", "Perché serve anche un piano di cassa?", "Riscatti e ritiri possono arrivare prima di poter vendere le attività senza forti sconti."],
    ["Due politiche scritte", "Una famiglia da 500 deve pagare 100 domani. Una fondazione da 500 deve erogare 20 domani. Chi ha l’impegno immediato maggiore in percentuale?", "La famiglia", "La fondazione", "La famiglia deve rendere disponibile il 20%, la fondazione il 4%.", "Cosa scrivi di diverso nei due mandati?", "Per la famiglia indica spese e redditi futuri. Per la fondazione definisci regola di erogazione, poteri del consiglio e tutela del capitale reale."],
  ],
  Ec1: [
    ["La bici contata due volte", "Nell’anno un fornitore nazionale produce da zero un telaio da 200 e Velonda lo trasforma in una bici venduta al consumatore per 700. Nessun altro input. Contributo al PIL?", "700", "900", "Il fornitore crea 200. Velonda aggiunge 500. Il telaio è già incluso nel prezzo finale.", "Se il telaio fosse interamente importato?", "Il valore aggiunto interno scenderebbe a 500. Le importazioni si sottraggono dalla spesa complessiva."],
    ["Il magazzino anticipa la frenata", "Velonda produce 1.000 bici e ne vende 800. Variazione delle scorte?", "+200", "−200", "La produzione supera le vendite. Se l’accumulo è involontario può ridurre gli ordini successivi ai fornitori.", "Quale dato cerchi prima di parlare di recessione?", "Confronta nuovi ordini, occupazione e vendite di più settori. Una singola impresa può avere problemi propri."],
    ["I prezzi rallentano", "Un paniere da 100 rincara del 10% e poi del 2%. Prezzo finale?", "112,20", "102", "Il secondo rincaro si applica a 110. Quando il tasso positivo rallenta si parla di disinflazione.", "Quando torni a 100 da 110?", "Serve un calo di circa 9,09%. Una diminuzione diffusa del livello dei prezzi è deflazione."],
    ["Dalla banca centrale alla rata", "Su un debito di 100.000 a interesse variabile il tasso applicato aumenta di un punto per un anno, capitale costante. Interessi aggiuntivi?", "1.000", "100", "100.000 × 0,01 = 1.000. Una variazione dei tassi ufficiali passa attraverso mercato, banche e contratto.", "E per un prestito a tasso fisso già firmato?", "La rata contrattuale rimane invariata durante il periodo fisso. Il costo dei nuovi prestiti può cambiare."],
    ["Un deficit più piccolo", "Debito iniziale 100 e deficit annuo 3 contro i 5 dell’anno prima. Senza altre variazioni, debito finale?", "103", "98", "Un deficit minore continua ad aggiungersi allo stock. Il saldo annuale e il debito misurano cose diverse.", "Il rapporto debito/PIL può scendere?", "Con PIL da 100 a 110 il rapporto passa dal 100% a circa il 93,6%."],
    ["Il rincaro conveniente", "Prezzo di una bici da 100 a 110, quantità vendute da 100 a 80. Cosa succede ai ricavi?", "Scendono di 1.200", "Salgono di 1.000", "I ricavi passano da 10.000 a 8.800. La risposta percentuale delle quantità supera il rincaro.", "Anche l’utile scende sicuramente?", "Con costo variabile unitario 80 il margine totale sale da 2.000 a 2.400 a costi fissi invariati."],
    ["Quanti concorrenti contano", "Due imprese hanno quote 80% e 20%. Indice di concentrazione dato dalla somma dei quadrati delle quote in punti percentuali?", "6.800", "5.000", "80² + 20² = 6.800. Con due quote identiche avresti 5.000. Il peso della prima impresa conta molto.", "Il numero prova abuso di mercato?", "Serve definire mercato, alternative per i clienti e barriere all’ingresso. La concentrazione da sola non basta."],
    ["Il costo di fare tutto", "In un’ora un paese produce 2 bici oppure 6 telai, l’altro 1 bici oppure 2 telai. Chi sacrifica meno telai per una bici?", "Il secondo", "Il primo", "Il primo rinuncia a 3 telai per bici. Il secondo a 2. Il vantaggio comparato dipende dalla rinuncia relativa.", "Il commercio conviene ancora con dazi e trasporto?", "Confronta il risparmio di risorse con il costo di consegna e le barriere effettive."],
    ["Una notizia, tre effetti", "Il mercato si aspettava un taglio di mezzo punto. La banca centrale taglia di un quarto. Rispetto alle attese la decisione è più o meno restrittiva?", "Più restrittiva", "Meno restrittiva", "Il tasso scende ma resta 0,25 punti sopra il livello atteso. I prezzi incorporavano già una previsione.", "Come rileggi le quotazioni del giorno?", "Confronta la nuova curva con la precedente, aggiorna il tasso di sconto delle azioni e valuta il differenziale con l’estero."],
  ],
  Ec2: [
    ["Crescita per lavoratore", "Produzione reale +6%, lavoratori +2%. Quanto cresce la produzione per lavoratore?", "Circa 3,92%", "6%", "Dividi 1,06 per 1,02 e sottrai uno. Più occupati spiegano una parte della crescita.", "Quanta è pura efficienza?", "Verifica ore lavorate e capitale per addetto. La produttività del lavoro incorpora anche nuovi macchinari."],
    ["Il costo di una regola", "Nuovo controllo obbligatorio da 10.000 annui per impresa. Una vende 1.000 pezzi, l’altra 10.000. Costo unitario per la piccola?", "10", "1", "Il costo fisso si distribuisce su meno unità. Per la grande è un solo euro per pezzo.", "Come valuti l’effetto netto?", "Stima danni evitati, costo di conformità e possibili ostacoli all’ingresso per le imprese piccole."],
    ["Prevedere con dati disponibili", "Un modello di marzo usa il PIL di gennaio corretto solo a giugno. La prova riproduce una previsione fatta a marzo?", "No", "Sì", "La revisione successiva introduce informazione che all’epoca mancava. Archivia ogni pubblicazione con la sua data.", "Quale confronto imposti?", "Ripeti la previsione su finestre successive usando i dati allora disponibili e confronta l’errore con una regola semplice."],
    ["Il rendimento reale atteso", "Rendimento nominale 5% e inflazione attesa 3%. Tasso reale atteso composto nell’ipotesi di inflazione certa?", "Circa 1,94%", "8%", "1,05/1,03 − 1. La sottrazione di due punti è una buona approssimazione per tassi contenuti.", "Se le attese salgono al 4% e il nominale resta fermo?", "Il tasso reale scende a circa 0,96%. Verifica come reagiscono domanda di credito e premi al rischio."],
    ["Gli utili crescono, il prezzo cala", "Utile per azione +10%, multiplo da 20 a 16. Senza dividendi come varia il prezzo?", "−12%", "−10%", "Il fattore di prezzo è 1,10 × 16/20 = 0,88. Crescita e variazione del multiplo si moltiplicano.", "Come stimi il rendimento complessivo?", "Aggiungi i dividendi al risultato di prezzo e verifica se il multiplo finale è sostenibile."],
    ["Dieci anni nello scenario", "Ipotesi di crescita nominale composta del 5% annuo per dieci anni. Capitale 100. Valore finale circa?", "163", "150", "100 × 1,05¹⁰ dà 162,89. Specifica se la previsione è composta o una media aritmetica.", "Come difendi le ipotesi per classi diverse?", "Per azioni separa dividendi, utili e multiplo. Per obbligazioni usa tassi, credito e reinvestimento. Rendi coerenti cambio e inflazione."],
  ],
  Ca1: [
    ["Girare la quotazione", "Un euro passa da 1,25 a 1 dollaro. Quanto guadagna il dollaro misurato in euro?", "25%", "20%", "Inverti entrambi i cambi. Il dollaro passa da 0,80 a 1 €. Il guadagno di 0,20 si divide per 0,80.", "E l’euro in dollari?", "Perde il 20%. Le percentuali usano basi di partenza diverse."],
    ["Il lato giusto dello sportello", "La banca compra euro a 1,08 dollari e li vende a 1,10. Nora vende 100 euro. Quanti dollari riceve senza altre spese?", "108", "110", "Nora vende e la banca compra. Il prezzo da usare è quello a cui la banca acquista euro.", "Se torna subito in euro?", "Con 108 dollari compra circa 98,18 €. La differenza fra i due prezzi pesa anche col mercato fermo."],
    ["Difendere la parità", "Una banca centrale vende 4 miliardi di riserve estere per acquistare la propria moneta. Partiva da 30. Riserve dopo l’intervento, senza altri movimenti?", "26 miliardi", "34 miliardi", "Acquistare valuta nazionale sul mercato consuma le riserve estere usate come pagamento.", "Per quanto può ripetere l’intervento?", "A ritmo invariato restano sei operazioni complete da 4. Flussi di capitale e credibilità possono cambiare il ritmo."],
    ["Le importazioni rincarano", "Un importatore deve pagare 100 dollari. Il dollaro passa da 0,90 a 1,05 euro. Variazione della fattura in euro?", "+15 €", "−15 €", "A quantità bloccate il costo sale subito. Ci vuole tempo per cambiare fornitore o consumi.", "Perché la bilancia commerciale può peggiorare all’inizio?", "I prezzi variano prima delle quantità. Un miglioramento successivo richiede una risposta sufficiente di esportazioni e importazioni."],
    ["Due rendimenti nella stessa azione", "Titolo americano +10% in dollari, dollaro −10% in euro. Risultato in euro senza copertura?", "−1%", "Zero", "1,10 × 0,90 = 0,99. Il cambio agisce anche sul guadagno in dollari.", "Una copertura iniziale protegge anche i guadagni futuri?", "Se fissi solo il capitale iniziale, il valore maturato in più resta esposto."],
  ],
  Ca2: [
    ["Il cambio implicito", "Cambio 1,10 dollari per euro, tassi annui dollaro 5% ed euro 2%. Cambio a termine teorico a un anno senza attriti?", "Circa 1,1324", "Circa 1,0686", "Confronta due depositi coperti. Moltiplica 1,10 per 1,05/1,02 per ottenere dollari per euro a termine.", "Uno scarto è denaro gratis?", "Usa i prezzi effettivi di acquisto e vendita e i costi reali di finanziamento, garanzia e bilancio."],
    ["Il carrello oltreconfine", "Stesso paniere a 100 euro e 130 dollari. Cambio di parità dei poteri d’acquisto in dollari per euro?", "1,30", "0,77", "Dividi il prezzo in dollari per il prezzo in euro. È un confronto di potere d’acquisto.", "Il cambio di domani deve arrivare lì?", "Servizi locali, trasporti e differenze fiscali possono mantenere distanze persistenti. La parità è un riferimento di lungo periodo."],
    ["Il rendimento sparisce al cambio", "Prendi 100 a prestito al 2%, investi in valuta estera al 7%. La valuta estera perde il 6%. Saldo dopo il rimborso?", "−1,42", "−1", "Riconverti 107 × 0,94 = 100,58 e restituisci 102. Il differenziale positivo non protegge dal cambio.", "Cosa succede con molta leva?", "Una piccola perdita sul nozionale può assorbire gran parte del capitale proprio e forzare la chiusura."],
    ["Il finanziamento estero", "Un paese paga all’estero 120 e riceve 100 nelle partite correnti. Senza altri trasferimenti, fabbisogno netto da coprire?", "20", "220", "Al disavanzo corrispondono movimenti finanziari come maggiore debito verso l’estero o riduzione di attività estere.", "È un segnale sufficiente di crisi?", "Guarda destinazione dei fondi, durata, valuta di rimborso e credibilità del regime di cambio."],
    ["Le riserve e le scadenze", "Riserve utilizzabili 60, debiti esteri in scadenza entro un anno 80. Copertura?", "75%", "133%", "Dividi 60 per 80. Se nessuno rinnova servono altre fonti per 20.", "Il cambio fisso è destinato a cadere?", "Esamina esportazioni, accesso a nuovi fondi e impegni fuori bilancio. Un rapporto isolato non assegna una data alla crisi."],
    ["Velonda incassa in dollari", "Incasso certo di 110.000 dollari fra tre mesi. Vendita a termine a 1,10 dollari per euro. Euro bloccati?", "100.000", "121.000", "Dividi per i dollari richiesti per un euro. Prezzo e data del contratto fissano l’incasso in euro se entrambe le parti pagano.", "Se il cliente paga solo 88.000 dollari?", "Mancano 22.000 dollari per onorare il termine. Distingui il rischio commerciale dal rischio di cambio."],
  ],
  As1: [
    ["Un guaio raro e costoso", "1.000 case indipendenti, ciascuna con probabilità annua 1% di un unico danno da 20.000 €. Costo medio atteso per casa?", "200 €", "20 €", "In media prevedi dieci danni, ossia 200.000 € complessivi da dividere per mille case. Il singolo proprietario può perdere 20.000.", "Se tutte si trovano sullo stesso argine?", "Un’alluvione può colpirle insieme. La media può restare uguale ma il totale diventa più incerto."],
    ["La parte a tuo carico", "Danno coperto 3.000 €, franchigia assoluta 400 €, nessun altro limite. Indennizzo?", "2.600 €", "3.000 €", "Sottrai la cifra fissa che resta all’assicurato. Uno scoperto del 10% al posto della franchigia lascerebbe a carico 300 €.", "Con franchigia di 400 e danno di 250?", "Non c’è indennizzo. Controlla se la polizza usa una franchigia assoluta oppure relativa."],
    ["Il prezzo prima delle spese", "Su 2.000 polizze annuali si osservano 100 sinistri da 1.600 € in media. Premio puro stimato per polizza?", "80 €", "16 €", "Frequenza 100/2.000 = 0,05. Moltiplica per il costo medio. Aggiungi poi spese, margine e imposte applicabili.", "Se i costi medi salgono del 15% a frequenza invariata?", "Il premio puro sale a 92 €. Verifica se anche il mix dei clienti è cambiato."],
    ["Chi compra per primo", "Metà clienti ha rischio 1%, metà 5%. Restano solo quelli al 5%. Di quanto sale la probabilità media?", "2 punti", "4 punti", "Il gruppo iniziale aveva media 3%. Se aderiscono soprattutto i più esposti si ha selezione avversa.", "E se dopo la firma diminuisce la prudenza?", "È azzardo morale. Una parte del danno a carico del cliente può modificare gli incentivi."],
    ["La casa assicurata a metà", "Casa assicurabile per 200.000, somma assicurata 100.000. Danno 30.000, clausola proporzionale senza deroghe. Quanto riceve Nora?", "15.000", "30.000", "Il rapporto assicurato/reale è 50%. Applicalo al danno anche se questo è sotto la somma assicurata.", "Quale clausola cambierebbe il risultato?", "Con primo rischio assoluto e nessuna altra limitazione il danno rientrerebbe per intero nel limite."],
    ["Protezione per vent’anni", "Una temporanea caso morte pura dura 20 anni. L’assicurato è vivo alla scadenza, nessuna restituzione prevista. Capitale liquidato?", "Zero", "Tutti i premi", "Il premio ha pagato la copertura nell’intervallo pattuito. La prestazione dipende dall’evento assicurato.", "Una polizza legata a fondi garantisce il capitale?", "Leggi garanzie e valori di riscatto. Il valore delle quote può diminuire mentre i costi continuano."],
    ["Quando inizia la copertura", "Polizza con 90 giorni di carenza per una malattia, senza eccezioni. La malattia e la spesa avvengono al giorno 60. Spesa coperta?", "No", "Sì", "La carenza rinvia l’efficacia della garanzia indicata. Avere già versato il premio non basta.", "Come valuti una copertura per non autosufficienza?", "Cerca quali attività quotidiane devono risultare compromesse, per quanto tempo e chi lo certifica."],
    ["Il preventivo non è la liquidazione", "Riparazione preventivata a 4.000, danno riconosciuto 3.200, franchigia assoluta 200. Quanto liquida la compagnia in assenza di altri limiti?", "3.000", "3.800", "La franchigia si applica al danno riconosciuto. La differenza iniziale da chiarire è di 800.", "Che cosa raccogli per contestarla?", "Conserva denuncia, fotografie, preventivi e motivazione della perizia. Verifica procedura e termini del contratto."],
    ["La riserva di Nora", "Nora può assorbire 1.500 €. Due rischi alternativi comportano una perdita di 300 o 30.000. Quale supera da solo la riserva?", "Il secondo", "Entrambi", "Per il danno grande rimarrebbero 28.500 € scoperti. La gravità conta anche se l’evento è raro.", "Una polizza con franchigia 2.000 risolve tutto?", "Anche se copre il resto, rimane un divario di 500. Verifica massimale, esclusioni e possibili danni simultanei."],
  ],
  As2: [
    ["Premi incassati in anticipo", "Il primo ottobre una compagnia riceve 1.200 € per dodici mesi di rischio uniforme. Quanti sono di competenza fino a dicembre incluso?", "300 €", "1.200 €", "Tre mesi su dodici assegnano 300 all’esercizio. Gli altri 900 riguardano il periodo successivo nel modello semplificato.", "Può investire i 1.200 a dieci anni?", "Prima stima quando dovrà pagare i sinistri. L’incasso anticipato crea liquidità temporanea con impegni futuri."],
    ["Un euro di premio basta?", "Premi di competenza 500, sinistri di competenza 380, spese 140. Combined ratio usando lo stesso denominatore?", "104%", "76%", "Il rapporto sinistri/premi vale 76%, le spese pesano 28%. La somma supera il 100% e la gestione tecnica perde 20.", "Se gli investimenti rendono 35?", "Il saldo semplificato è +15. La tariffa resta da esaminare perché la sola gestione tecnica perde."],
    ["Il triangolo dei sinistri", "Due generazioni di sinistri hanno pagamenti cumulati a 12 mesi di 80 e 120, a 24 mesi di 100 e 160. Fattore di sviluppo ponderato?", "1,30", "1,25", "Dividi la somma a 24 mesi per quella a 12. Il metodo della catena applica 260/200 alle generazioni più recenti.", "Una nuova generazione ha già pagato 150 a 12 mesi. Se a 24 mesi tutto è chiuso, quale riserva stimare?", "Costo ultimo 150 × 1,30 = 195. Restano 45. Un’accelerazione nella gestione dei sinistri può invalidare il fattore storico."],
    ["Leggere una tavola di mortalità", "Di 10.000 persone vive oggi una tavola ne prevede 9.800 vive fra un anno. Prestazione di 1.000 solo ai superstiti. Media per assicurato prima dello sconto?", "980", "20", "La probabilità di sopravvivenza è 9.800/10.000. Pesa con questa probabilità il pagamento di 1.000.", "Con tasso annuo 2% cosa vale oggi la prestazione attesa?", "980/1,02 = 960,78 circa. Per una rendita somma ogni rata ponderata e scontata. Più longevità aumenta il costo."],
    ["Durate a confronto", "Attivi e passivi valgono 100 ciascuno, duration modificate 5 e 8. Tassi in calo di un punto. Variazione approssimata del patrimonio?", "−3", "+3", "Gli attivi aumentano di 5 e gli impegni di 8. Il valore netto scende di 3.", "Come riduci il divario?", "Verifica durata in denaro e flussi per scadenza. Allungare gli attivi può aiutare, ma serve liquidità per i riscatti."],
    ["Quanto passa al riassicuratore", "Copertura di 4 milioni in eccesso a 2 milioni per evento. Danno 9 milioni. Quanto rimborsa il riassicuratore?", "4 milioni", "7 milioni", "Oltre la soglia restano 7, ma lo strato coperto si ferma a 4. La compagnia trattiene 2 iniziali più 3 finali.", "Con una cessione proporzionale del 50%?", "Il riassicuratore avrebbe sostenuto 4,5 milioni nelle ipotesi indicate. Cambiano anche premi ceduti e costi."],
    ["Un utile da distribuire nel tempo", "Margine sui servizi contrattuali iniziale 90, tre periodi con unità di copertura uguali e nessun altro effetto. Quanto si libera il primo periodo nel modello semplificato?", "30", "90", "Il margine rappresenta utile futuro sui servizi. In questo esempio IFRS 17 la quota segue un terzo delle unità di copertura.", "Se le unità dei tre periodi sono 2, 1 e 1?", "Il primo assorbe metà del totale e libera 45. Verifica anche le variazioni delle stime e l’aggiustamento per il rischio."],
    ["Patrimonio e redditività", "Compagnia valutata 900 con patrimonio contabile 600. Multiplo prezzo su patrimonio?", "1,5", "0,67", "Il mercato paga 1,50 per ogni euro contabile. Per giudicarlo confronta redditività sostenibile e costo del capitale.", "Nella vita cosa cerchi oltre al patrimonio?", "Valore attuale degli utili futuri delle polizze in essere e contributo dei nuovi contratti. Verifica le ipotesi sui riscatti."],
    ["Danni contro vita", "Compagnia danni con combined ratio 96% su premi 500. Risultato tecnico semplificato?", "20", "480", "Il 96% finanzia sinistri e spese. Resta il 4% di 500. Una revisione delle riserve di 25 cancellerebbe l’utile.", "Come confronti la compagnia vita?", "Esamina garanzie, persistenza dei contratti e sensibilità ai tassi. Confronta poi capitale e redditività delle due imprese."],
  ],
  As3: [
    ["Quando le riserve non bastano", "Attività a valori correnti 125, riserve tecniche 100 e altri debiti 10. Eccedenza economica?", "15", "25", "Sottrai tutte le passività. Le riserve misurano impegni verso gli assicurati. L’eccedenza può assorbire scostamenti avversi.", "Basta per dichiararsi solvibili?", "Controlla ammissibilità dei fondi propri e requisiti. Solvency II comprende anche governo dei rischi e informativa."],
    ["Il costo della promessa", "Migliore stima delle passività 95 e margine di rischio 6. Riserve tecniche con componenti separate?", "101", "89", "Nel calcolo separato somma i flussi futuri attesi attualizzati e il margine di rischio. La migliore stima è già 95.", "Se la curva di sconto scende?", "A parità di uscite future positive e senza entrate, il valore attuale sale. Simula anche i cambiamenti di comportamento."],
    ["Un capitale per due rischi", "Due moduli da 30 e 40, correlazione zero nel modello quadratico semplificato. Capitale aggregato?", "50", "70", "Prendi la radice di 30² + 40². Con correlazione ρ aggiungi sotto radice 2 × ρ × 30 × 40. Qui il beneficio è 20.", "È l’intero SCR?", "È solo un esempio di aggregazione. Il requisito di solvibilità considera altri rischi e aggiustamenti, con riferimento al 99,5% su un anno."],
    ["Un modello da dimostrare", "Formula standard 120, modello interno 90. Basta il risultato più basso per adottarlo a fini regolamentari?", "No", "Sì", "Lo scarto di 30 richiede spiegazioni. Servono approvazione, verifiche e prova dell’uso nelle decisioni effettive.", "Quale verifica proporresti?", "Confronta perdite stimate e osservate, esamina dati estremi e controlla la sensibilità alle dipendenze fra rischi."],
    ["Capitale utilizzabile", "Fondi propri totali 180, di cui 30 non ammissibili per lo SCR. SCR 120. Indice di solvibilità?", "125%", "150%", "Usa 150/120. I livelli di qualità e i limiti di ammissibilità possono ridurre il numeratore.", "Usi lo stesso numeratore per il requisito minimo?", "Verifica separatamente le condizioni di copertura del requisito minimo MCR. Possono essere più restrittive."],
    ["Il dividendo e l’indice", "Fondi ammissibili 200, SCR 125. Distribuzione aggiuntiva di 25 non ancora dedotta, SCR invariato. Nuovo indice?", "140%", "135%", "175/125 = 140%. Il calo è di 20 punti percentuali rispetto al 160% iniziale.", "Se lo SCR sale anche a 140?", "Il rapporto scende al 125%. Verifica separatamente cosa muove numeratore e denominatore."],
    ["Una soglia interna", "Soglia di gestione 140%, copertura attuale 150%, previsione in stress 125%. Scarto previsto dalla soglia interna?", "15 punti sotto", "25 punti sotto", "La caduta totale è 25 punti, ma il divario rispetto al limite interno è 15.", "Cosa porti nella valutazione interna dei rischi e della solvibilità?", "Descrivi scenario, fabbisogno futuro, azioni possibili e tempi. Distingui limiti interni e requisiti regolamentari."],
    ["Solvente ma senza cassa", "Cassa 12, titoli liquidabili oggi al netto degli sconti 18, riscatti 25 e margini da versare 9 oggi. Saldo immediato?", "−4", "+5", "Le uscite sono 34 contro 30 disponibili. Un buon indice di solvibilità non paga le scadenze di oggi.", "Quali linee conti nel piano di emergenza?", "Verifica disponibilità contrattuale, valuta, garanzie richieste e orario di accredito. Evita di contare due volte gli stessi titoli."],
    ["La riunione dopo la tempesta", "Dopo lo shock i fondi ammissibili scendono da 180 a 135 e lo SCR sale da 100 a 125. Nuova copertura?", "108%", "135%", "Calcola 135/125. Il calo combina perdite sugli attivi, crescita degli impegni e un requisito maggiore.", "Con obiettivo interno 130%, quanto manca a SCR invariato?", "Servono 162,5, quindi mancano 27,5. Confronta raccolta di capitale e riduzione dei rischi, verificando subito la cassa."],
  ],
  IT1: [
    ["Il guadagno che rimane", "Nora riceve 200 € di interessi su un titolo di Stato italiano. Nell’esempio si applica il 12,5%, senza altri oneri. Quanto resta?", "175 €", "148 €", "L’imposta è 200 × 0,125 = 25 €. Applicare il 26% darebbe 148. Il tipo di strumento cambia il calcolo.", "È già il guadagno finale sul conto?", "Controlla commissioni, eventuale bollo e prezzo pagato. Per le perdite verifica la categoria fiscale dei redditi e il regime scelto."],
    ["Un BOT senza cedola", "Nora paga 980 € un BOT e riceve 1.000 a scadenza. Rendimento lordo del periodo, prima di spese e imposte?", "Circa 2,04%", "2%", "Il guadagno è 20 €. Dividilo per i 980 iniziali. Il BOT remunera tramite lo scarto fra prezzo di acquisto e rimborso.", "È confrontabile direttamente con un tasso annuo?", "Solo a parità di durata e convenzione. Usa le date effettive e confronta i ricavi netti sullo stesso periodo."],
    ["Il TFR nel fondo", "Versamenti personali deducibili entro il limite applicabile 1.200 €, TFR conferito 2.000 €, nessun altro contributo. Quanto deduci nell’esempio?", "1.200 €", "3.200 €", "Il TFR aumenta la posizione nel fondo e resta escluso dalla deduzione dei contributi. Dedurre 1.200 riduce il reddito imponibile.", "Con aliquota marginale ipotetica del 30% su tutta la deduzione, quanto risparmi?", "360 € nel calcolo semplificato. Controlla capienza, contributi aziendali e limite vigente per l’anno fiscale."],
    ["La base dell’imposta", "Acquisto da privato con sistema prezzo-valore richiesto e applicabile. Prezzo 210.000 €, valore catastale già calcolato 120.000 €. Base dell’imposta di registro?", "120.000 €", "210.000 €", "Con questo sistema l’imposta è calcolata sul valore catastale. Nell’atto va dichiarato il prezzo reale di compravendita.", "La vendita è soggetta a IVA. Riusi il conto?", "Cambia il regime. Verifica venditore, tipo di operazione e requisiti prima casa prima di inserire le imposte nel budget."],
    ["A chi porti il reclamo?", "Nora contesta le informazioni ricevute dalla banca quando ha comprato un fondo. Dopo il reclamo, quale arbitro valuta per competenza sui servizi di investimento?", "ACF", "ABF", "L’Arbitro per le Controversie Finanziarie tratta controversie sui servizi di investimento nei limiti previsti. È il servizio contestato a orientare la scelta.", "E per un addebito sul conto corrente?", "Verifica la competenza dell’Arbitro Bancario Finanziario. Conserva reclamo, risposta, contratto e movimenti. Controlla requisiti e termini prima del ricorso."],
    ["Il patrimonio da ricostruire", "Per il calcolo civilistico della legittima ipotizza beni per 300, debiti per 40 e donazioni da riunire fittiziamente per 60. Massa di riferimento?", "320", "260", "Sottrai i debiti ai beni e aggiungi il valore delle donazioni rilevanti. La riunione fittizia è un calcolo, non un trasferimento automatico.", "Puoi applicare direttamente a 320 un’aliquota fiscale?", "Prima distingui quota riservata e disponibile, beneficiari e regole fiscali. Fai verificare atti, rapporti familiari e valori alla data pertinente."],
  ],
};
const PERCORSI78 = [["Da zero", "Capire i propri soldi senza conoscenze iniziali.", "BB−", "Ba1 Ba2"], ["Il mio primo investimento", "Partire dai risparmi e scegliere gli strumenti.", "verso BBB−", "Ba1.1 Ba2.1-2 Fo1.1-7 Ob1.1-4 Az1.1 Po1.4-6 Ba2.3-4 Az1.6 IT1.1"], ["Capire le notizie", "Collegare spread, PIL e tassi alle proprie scelte.", "BB+", "Ba2.7-8 Ec1.1-5 Ob1.5-6 Ca1.1 Ca1.3 Az1.8 Ec1.8-9"], ["Casa e mutuo", "Valutare l’acquisto di una casa e confrontare mutui.", "B+", "Ba1.5-6 Nu1.1-2 Ec1.4 Ob1.6 Al1.1 IT1.4"], ["La mia pensione", "Stimare il reddito futuro e prepararsi per tempo.", "BB+", "Ba2.5 Ba2.3 Nu1.2 Fo1.1-6 Po1.4-6 Sa1.2-3 IT1.3"], ["Difendersi dall’inflazione", "Capire quanto si perde in potere d’acquisto.", "BB", "Ba1.1 Ec1.3-4 Ob1.4 Ob1.7 Al1.1-2 Az1.2 Po1.5"], ["Cripto senza fumo", "Capire gli strumenti e i rischi prima di scegliere.", "BB", "Ba1.7 Ba2.2 Ba2.4 Al1.6 De1.2 Az1.9 Po1.5"], ["Finanza per il lavoro", "Leggere i numeri che si discutono in riunione.", "BBB", "Ba2.6 Bi1.1-4 Fi1.1-4 Az1.2 Az1.5 Ec1.6-7 Ca1.1 Ca1.5"], ["La mia azienda", "Decidere come finanziare e far crescere un’impresa.", "BBB", "Ba2.6 Fi1.4 Fi1.1-3 Bi1.1-4 Az2.11 Al1.4 Fi2.2"], ["Analista di azioni", "Valutare un’impresa partendo dai conti.", "A", "Nu1.1-3 Az1 Bi1 Az2 Bi2.5-6 Fi2.1"], ["Analista di obbligazioni e credito", "Misurare rendimento e rischio di chi presta denaro.", "A", "Nu1.1-4 Ob1 Bi1.1-4 Bi1.8 Ob2 De1.4 De1.7"], ["Pronto per il colloquio", "Allenarsi sulle domande tecniche di finanza.", "BBB+", "Bi1.1-4 Az1.5 Az2.3 Az2.6-8 Fi1.1-3 Fi2.2 Ob1.2-4 De1.3 De1.6"], ["Gestore di portafoglio", "Dare obiettivi e regole alla gestione di un patrimonio.", "AA+", "Po1 Mi1 Ec2 Po2 Az3 Ob3 De3 Mi2 Sa1"], ["Dalla polizza al calcolo attuariale", "Stimare premi e riserve e mettere alla prova la solvibilità di una compagnia.", "", "As1 Nu1.1-2 Nu1.4-8 Bi1.1-4 Ob1.1-4 As2 Po1.1 Mi1.1-2 Mi2.2-3 As3"]];
PERCORSI78.push(
  ['Organizzare le spese','Costruire un budget e gestire le spese di ogni mese.','','Ba1.2-5'],
  ['Proteggermi dagli imprevisti','Capire quali rischi assicurare e riconoscere le truffe.','','Ba1.7 As1'],
  ['Finanza d’impresa','Valutare gli investimenti, il capitale e le operazioni straordinarie.','','Ba2.6 Nu1.1-2 Bi1.1-4 Fi1 Az2.3 Fi2'],
  ['Gestione del rischio','Misurare le perdite e costruire un piano di controllo.','','Nu1.3-7 Po1 Mi1 De1 Mi2'],
  ['Finanza quantitativa','Dai calcoli di base alle simulazioni e ai modelli statistici.','','Nu1 Nu2']
);
const ORDINE78 = [["Ba1", "So1"], ["Ba2", "Nu1", "Az1", "Pi1", "Fo1", "Ob1", "Po1", "Bi1", "Ec1", "De1", "Al1", "Ca1", "Fi1", "As1", "IT1"], ["Nu2", "Bi2", "Az2", "Fi2", "Ob2", "De2", "Fo2", "Al2", "Ec2", "Ca2", "Mi1", "As2"], ["Po2", "Az3", "Ob3", "De3", "Mi2", "Sa1", "As3"]];
import { Home as Home79Icon, Factory as Factory79, Activity as Activity79, Sigma as Sigma79, MessageSquare as Message79, Globe as Globe79, BookOpen as Book79, Landmark as Landmark79, Hourglass as Hourglass79, ListOrdered as List79, ArrowRight as Arrow79, Search as Search79 } from 'lucide-react';
// FinLearn 79 · un solo percorso attivo. Gli identificativi delle lezioni restano quelli della 78.
const LIVELLI79 = ['Fondamentale','Intermedio','Avanzato','Professionale'];
const COLORI79 = [MENTA,AZ,PESCA,LILLA];
const AREE79 = {
  basi:['Fondamenta','Soldi, risparmio e numeri'],
  mercati:['Mercati e investimenti','Azioni, ETF, obbligazioni e altro'],
  aziende:['Aziende','Bilancio e finanza d’impresa'],
  portafoglio:['Portafoglio e rischio','Strategie, risultati e clienti'],
  economia:['Economia e regole','Economia, cambi e assicurazioni']
};
const OBIETTIVI79 = [
  ['Parto da zero',Sprout,MENTA,0],
  ['Gestire i miei soldi',Wallet,AZ,[
    ['Organizzare le spese',Coins,MENTA,14,'Entrate, budget e risparmi'],
    ['Casa e mutuo',Home79Icon,PESCA,3,'Affitto, acquisto e rate'],
    ['Preparare la pensione',CalendarDays,LILLA,4,'Contributi, TFR e previdenza'],
    ['Proteggermi dagli imprevisti',Shield,GIALLO,15,'Assicurazioni e truffe'],
    ['Capire le notizie',FileText,AZ,2,'Prezzi, tassi ed economia'],
    ['Difendermi dall’inflazione',Scale,ROSA,5,'Prezzi e potere d’acquisto']
  ]],
  ['Iniziare a investire',TrendingUp,PESCA,[
    ['Il mio primo investimento',Sprout,MENTA,1,'Dai risparmi ai primi acquisti'],
    ['Fondi ed ETF',PieChart,AZ,'Fo1','Scegliere e combinare i fondi'],
    ['Azioni',TrendingUp,PESCA,'Az1','Dall’idea all’acquisto'],
    ['Obbligazioni',FileText,LILLA,'Ob1','Capire prezzo, rendimento e rischio'],
    ['Cripto senza fumo',Coins,GIALLO,6,'Strumenti, rischi e truffe']
  ]],
  ['Capire le aziende',Factory79,GIALLO,[
    ['Finanza per il lavoro',Briefcase,MENTA,7,'Capire i numeri in riunione'],
    ['La mia azienda',Factory79,PESCA,8,'Prendere decisioni con i numeri'],
    ['Leggere un bilancio',Book79,AZ,'Bi1','Utili, cassa, debiti e margini'],
    ['Finanza d’impresa',Coins,LILLA,16,'Investimenti e finanziamenti']
  ]],
  ['Studiare o lavorare in finanza',GraduationCap,LILLA,[
    ['Analisi finanziaria',BarChart3,PESCA,9,'Azioni e valutazione delle aziende'],
    ['Obbligazioni e credito',FileText,AZ,10],
    ['Finanza d’impresa',Briefcase,MENTA,16],
    ['Gestione di portafoglio',PieChart,AZ,12],
    ['Gestione del rischio',Activity79,ROSA,17],
    ['Finanza quantitativa',Sigma79,LILLA,18],
    ['Assicurazioni e attuariato',Shield,GIALLO,13],
    ['Preparazione al colloquio',Message79,MENTA,11]
  ]],
  ['Imparare tutto',Globe79,ROSA,'all']
];
let elenco79;
function rotte79(){
  if(elenco79) return elenco79;
  const M=mappa(), all=ORDINE78.flat().map(k=>M.corsi[k]).filter(Boolean);
  const singoli=all.map(c=>({id:c.code,title:c.title,goal:c.mat.nome,caps:c.caps,course:c}));
  elenco79=[...rotte78(),...singoli,{id:'all',title:'Imparare tutto',goal:'I corsi in ordine, dai primi risparmi alla gestione professionale.',caps:all.flatMap(c=>c.caps)}];
  return elenco79;
}
function rotta79(id){return rotte79().find(r=>r.id===id)||rotte79()[0]}
function attiva79(){
  const s=s2get(), pin=rotte79().find(r=>r.title===s.rotta78);
  if(pin) return pin;
  const cur=currentCourse(), last=lessonByKey(s.seen?.[cur?.id]);
  const start=suggerimento78();
  if(last&&!start.caps.some(x=>x.u===last.unit)){
    return rotte79().find(r=>r.course&&r.caps.some(x=>x.u===last.unit))||start;
  }
  return start;
}
function stato79(r){
  const lessons=r.caps.flatMap(x=>unitLessons(x.u)), total=lessons.length, done=hadCount(lessons);
  const s=s2get(), last=s.seen?.[s.cur], resume=s.focus79?.[r.title];
  const pending=lessons.filter(l=>!isHad(l.key));
  const next=pending.find(l=>l.key===resume)||pending.find(l=>l.key===last)||pending[0];
  const after=pending[pending.indexOf(next)+1]||pending.find(l=>l!==next);
  const active=next&&r.caps.find(x=>x.u===next.unit);
  return {lessons,total,done,next,after,active,percent:total?Math.round(done*100/total):0};
}
function titolo79(r){return r.id===13?'Dalla polizza al calcolo attuariale':r.title}
function memorizza79(l){
  const r=attiva79();
  if(r.caps.some(x=>x.u===l.unit)) s2set(s=>({focus79:{...s.focus79,[r.title]:l.key}}));
}
function fissa79(nav,r,open=false){
  const {next,active}=stato79(r);
  const mis=misGet(), course=next?.course||r.caps[0].corso.app;
  const goal=r.materia?({mercati:'invest',portafoglio:'invest',aziende:'work'})[MATERIE100.materie[r.materia-1].area]||'zero':[1,5,6,'Az1','Ob1','Fo1'].includes(r.id)?'invest':(typeof r.id==='number'&&(r.id>=7&&r.id<=13||r.id>=16))||r.course?.mat.cat==='aziende'?'work':'zero';
  const keep=BASI.units.filter(u=>unitLessons(u).some(l=>isHad(l.key))||r.caps.some(x=>x.u===u));
  const add=course===BASI?mis.add||[]:Array.from(new Set([...(mis.add||[]),course.id]));
  s2set({rotta78:r.title,cur:course.id,mis:{...mis,goal,add,more:Array.from(new Set([...(mis.more||[]),...keep.map(u=>u.id)]))}});
  nav.tab('home');
  if(open&&next) apri78(nav,active,next);
}
const capitoli79=n=>plural(n,'capitolo','capitoli');
const lezioni79=n=>plural(n,'lezione','lezioni');
const esito79=x=>{
  const lessons=unitLessons(x.u), n=hadCount(lessons);
  return n===lessons.length?(doneCount(lessons)===n?'Completato':'Già acquisito'):n?n+' di '+lezioni79(lessons.length):lessons[0]?.breve?'Caso breve · 2 min':lezioni79(lessons.length);
};
function openLesson79(nav,l){
  const x=mappa().caps.find(x=>x.u===l.unit);
  if(x) apri78(nav,x,l);
}
function Meter79({done,total}){
  return html`<div class="meter79" role="progressbar" aria-label="Lezioni completate" aria-valuenow=${done} aria-valuemax=${total}>
    <span style=${{width:(done/Math.max(1,total)*100)+'%',borderRight:done&&done<total?'2px solid':0}}></span></div>`;
}
function Item79({icon,color=AZ,title,sub,click,card=false,selected,detail,small=false}){
  return html`<button type="button" class=${'item79'+(card?' card79':'')+(selected?' chosen79':'')+(small?' small79':'')}
    onClick=${click} disabled=${!click} aria-pressed=${selected}>
    ${icon&&html`<span class="icon79" style=${{background:color}}>${typeof icon==='number'?icon:Ico(icon,21)}</span>`}
    <span class="grow79"><strong>${title}</strong>${sub&&html`<small>${sub}</small>`}</span>
    ${detail|| (selected?html`<span class="tick79">${Ico(Check,16,3)}</span>`:click&&Ico(ChevronRight,18,2.7))}
  </button>`;
}
function Page79({nav,title,back,children,color=AZ,pose='indica',pill,foot,tabs=false,wide=false,tag}){
  return html`<div class=${'o-scr page79'+(wide?' wide79':'')} style=${{background:color}}>
    <div class="o-scroll"><div class="o-col wrap79">
      <header class="o-top head79">
        <div class="pair79"><${IBtn} d=${D_BACK} label="Indietro" onClick=${back||nav.back}/>${tag&&html`<b>${tag}</b>`}</div>
        <h1 class=${title.length>23?'long79':''}>${title}</h1>
        ${pill&&html`<${Pill}>${pill}<//>`}
        <${Rally} pose=${pose} w=${184}/>
      </header>
      <section class="o-sheet body79">${children}${tabs&&html`<div class="o-tabpad"></div>`}</section>
    </div></div>
    ${foot&&html`<div class="o-foot foot79">${foot}</div>`}
    ${tabs&&html`<div class="nav79"><${TabBar} tab="home" go=${nav.tab}/></div>`}
  </div>`;
}
function Oggi79({nav}){
  const g=giornoStato(), played=g.r.length>=GIORNO_N;
  const p=profilo80();
  const review=()=>p.rip.length?ripasso80(nav,p):nav.tab('allenati');
  return html`<div><h2>Oggi</h2><div class="o-home-actions">
    <${Btn} cls="sm" bg=${MENTA} onClick=${review}>${Ico(p.rip.length?History:Dumbbell,18)} ${p.rip.length?'Ripasso':'Allenati'}<//>
    <${Btn} cls="sm" bg=${PESCA} onClick=${()=>played?nav.tab('sfide'):nav.go('pratica',{mode:'a_giorno'})}>
    ${PathIco(D_TABS.sfide,18)}${played?'Sfida · '+g.r.filter(Boolean).length+'/'+GIORNO_N:'Sfida del giorno'}<//>
  </div></div>`;
}

function Stages79({nav,r,compact=false}){
  const {active,next}=stato79(r), index=r.caps.indexOf(active);
  const a=compact?Math.max(0,Math.min(index-2,r.caps.length-8)):0;
  const list=compact?r.caps.slice(a,a+8):r.caps;
  return html`<div class="stages79">
    ${list.map((x,j)=>{
      const ls=unitLessons(x.u), ready=capFatto(x), current=x===active, single=ls.length===1;
      const label=current?next.title:single?ls[0].title:x.q;
      const sub=current?(s2get().seen?.[next.course.id]===next.key||r.caps.some(capFatto)?'Riprendi':'Inizia')+' · '+next.minutes+' min':
        ready?(doneCount(ls)===ls.length?lezioni79(ls.length)+(single?' completata':' completate'):'Già acquisito'):single?null:esito79(x);
      return html`<div class="step79" key=${x.u.id}>
        <button type="button" class=${'item79'+(current?' card79 chosen79':'')} onClick=${()=>apri78(nav,x,current?next:single?ls[0]:null)}>
          <span class="dot79" style=${{background:ready?MENTA:current?AZ:'#fff'}}>${ready?Ico(Check,18,3):j+a+1}</span>
          <span class="grow79"><strong>${label}</strong>${sub&&html`<small>${sub}</small>`}</span>
          ${current?Ico(Play,19):!ready&&single?html`<small>${ls[0].minutes} min</small>`:Ico(ChevronRight,17)}
        </button>
      </div>`;
    })}
  </div>`;
}
function Home79({nav}){
  const state=useS2();useTick();
  const r=attiva79(), {lessons,total,done,next,after,active}=stato79(r);
  const name=userName(), streak=streakDays(), xp=K.stats?.xp||0;
  const last=lessonByKey(state.seen?.[state.cur]);
  const start=!done&&!last&&r.id===0;
  const path=()=>nav.go('tappe79',{rid:r.id});
  const go=()=>openLesson79(nav,next||lessons[0]);
  const today=next||lessons[0];
  const outside=last&&!isHad(last.key)&&!lessons.includes(last);
  const chapters=r.caps.length;
  return html`<div class="o-scr page79 wide79" style=${{background:AZ}}>
    <div class="o-scroll"><div class="o-col wrap79">
      <header class="o-top hello79">
        <${Rally} pose="saluta" alt="Rally saluta"/>
        <div class="stats79"><${StatPill} streak=${streak} xp=${xp}/></div>
        <h1 class=${name.length>9?'long79':''}>Ciao${name?html`<span>,<br/>${name}!</span>`:'!'}</h1>
        <${Pill}>${streak>1?streak+' giorni di fila':'Giorno 1'}<//>
      </header>
      <section class="o-sheet body79">
        <div class="columns79">
          <div class="main79">
            <div class="between79"><span class="muted79">Il mio percorso</span>
             <button class="o-link pair79" onClick=${()=>nav.go('catalogo')}>${Ico(Compass,19)} Esplora</button>
            </div>
            <div class="between79 title79">
              <button class="pair79" onClick=${path}>${titolo79(r)} ${Ico(ChevronDown,21)}</button>
              <small>${done} di ${lezioni79(total)}</small>
            </div>
            <${Meter79} done=${done} total=${total}/>
            ${!next&&html`<h2 class="gap79">Percorso completato!</h2><button class="o-link" onClick=${()=>nav.go('obiettivo79')}>Scegli un altro obiettivo</button>`}
            <div class=${start?'':'mobile79'}>
              ${start&&html`<h2 class="gap79">Inizia da qui</h2>`}
              <button type="button" class="item79 card79 chosen79 focus79" onClick=${go}>
                <span class="icon79" style=${{background:AZ}}>${Ico(start?Coins:Hourglass79,23)}</span>
                <span class="grow79"><strong>${today.title}</strong><small>${next?start?'Prima lezione':done||last===next?'Riprendi':'Inizia':'Ripassa'} · ${today.minutes} min</small></span>
                ${Ico(Play,19)}
              </button>
              ${after&&html`<${Item79} small=${true} icon=${CalendarDays} color="#fff" title=${after.title} sub=${'A seguire · '+after.minutes+' min'} click=${()=>openLesson79(nav,after)}/>`}
            </div>
            ${!start&&html`<div class="tablet79"><${Stages79} nav=${nav} r=${r} compact=${true}/></div>`}
            ${start&&html`<h2 class="gap79">Le tue tappe</h2>${['Ba1','Ba2'].map((k,i)=>{
              const c=mappa().corsi[k];
              return html`<${Item79} key=${k} icon=${i?TrendingUp:Wallet} color=${i?PESCA:MENTA} title=${c.title}
               sub=${capitoli79(c.caps.length)+' · '+lezioni79(c.caps.flatMap(x=>unitLessons(x.u)).length)} click=${()=>nav.go('corso79',{code:k})}/>`;
            })}`}
            <button type="button" class="all79 pair79" onClick=${path}>${Ico(List79,19)} <strong class="grow79">Tutte le tappe</strong><small>${capitoli79(chapters)}</small>${Ico(ChevronRight,17)}</button>
          </div>
          <div class="extras79">
            <${Oggi79} nav=${nav}/>
            <div class="o-home-news"><${NewsTicker} nav=${nav}/></div>
            ${outside&&html`<${Item79} icon=${History} color=${LILLA} title=${last.title} sub="Riprendi fuori dal percorso" click=${()=>openLesson79(nav,last)}/>`}
            <${Item79} icon=${Book79} color="#fff" title="Lezioni e verifiche" sub=${(active||r.caps[0]).q} click=${()=>apri78(nav,active||r.caps[0])}/>
            <${NewsHomeRow} nav=${nav}/>
            <${Item79} icon=${Compass} color=${GIALLO} title="Cambia obiettivo" sub="Conservi i tuoi progressi." click=${()=>nav.go('obiettivo79')}/>
          </div>
        </div><div class="o-tabpad"></div>
      </section>
    </div></div><div class="nav79"><${TabBar} tab="home" go=${nav.tab}/></div>
  </div>`;
}
function Scelta79({nav,back,onChoose,initial}){
  const [a,setA]=useState(initial?.a??0), [b,setB]=useState(initial?.b??0), [sub,setSub]=useState(false);
  const first=OBIETTIVI79[a], list=sub?first[3]:OBIETTIVI79, id=sub?list[b][3]:first[3];
  const next=()=>{
    if(Array.isArray(id)){setSub(true);return}
    if(onChoose)onChoose({id,a,b});
    else nav.go('tappe79',{rid:id,preview:true});
  };
  return html`<${Page79} key=${sub?'detail':'goal'} nav=${nav} back=${sub?()=>setSub(false):back||nav.back}
    title=${sub?first[0]:'Cosa vuoi imparare?'} pose=${!sub?'saluta':a===4?'insegna':'pensa'}
    tag=${sub?'':'Il tuo obiettivo'} color=${sub?first[2]:AZ}
    foot=${html`<${Btn} cls="lg" bg=${sub?first[2]:AZ} onClick=${next}>${Ico(sub?Compass:Arrow79,21)} ${sub&&!onChoose?'Vedi il percorso':'Continua'}<//>`}>
    <h2>${!sub?'Scegli da dove partire.':a===4?'Cosa vuoi approfondire?':'Cosa ti serve adesso?'}</h2>
    ${!sub&&html`<p class="muted79">Puoi cambiare idea in qualsiasi momento.</p>`}
    <div class="choices79">${list.map(([title,icon,color,,desc],i)=>html`<${Item79} key=${title} card=${true} small=${!desc} selected=${i===(sub?b:a)}
      icon=${icon} color=${color} title=${title} sub=${desc} click=${()=>{if(sub)setB(i);else{setA(i);setB(0)}}}/>`)}</div>
    ${sub&&html`<p class="muted79 center79">Le lezioni già fatte restano tue.</p>`}
  <//>`;
}
function Gruppi79({r,nav}){
  const groups=r.id===13?[
    ['Come funziona una polizza',Shield,GIALLO,9],['Statistica e probabilità',Sigma79,AZ,7],
    ['Bilanci e obbligazioni',Book79,MENTA,8],['Dentro una compagnia',Landmark79,LILLA,9],
    ['Portafoglio e rischio',PieChart,PESCA,5],['Solvibilità e capitale',Scale,ROSA,9]
  ]:LIVELLI79.map((t,i)=>[t,i+1,COLORI79[i],r.caps.filter(x=>x.corso.g===i).length]);
  let start=0;
  return html`<div class="group79">${groups.map(([t,ico,bg,size],i)=>{
    const from=start;start+=size;
    const sub=r.id===13?capitoli79(size):plural(ORDINE78[i].length,'corso','corsi')+' · '+capitoli79(size);
    return html`<${Item79} key=${t} icon=${ico} title=${t} color=${bg} small=${true} sub=${sub}
      click=${()=>nav.go('gruppo79',{rid:r.id,from,size,i,title:t,color:bg})}/>`;
  })}</div>`;
}
function Gruppo79({nav,rid,from,size,i,title,color}){
  useS2();
  const caps=rotta79(rid).caps.slice(from,from+size);
  return html`<${Page79} nav=${nav} title=${title} color=${color} pill=${capitoli79(caps.length)}>
    ${rid==='all'?ORDINE78[i].map(code=>html`<${CourseRow79} key=${code} nav=${nav} course=${mappa().corsi[code]}/>`):
      caps.map(x=>html`<${Item79} key=${x.u.id} title=${x.q} sub=${x.corso.mat.nome+' · '+esito79(x)} click=${()=>apri78(nav,x)}/>`)}
  <//>`;
}
function Tappe79({nav,rid,preview=false,full=false}){
  useS2();
  const r=rotta79(rid), {lessons,total,done,percent,next}=stato79(r), active=attiva79(), changing=preview&&active!==r;
  const groups=!full&&(rid===13||rid==='all'), credit=changing&&done>0&&!full&&!groups;
  const go=()=>{if(preview)fissa79(nav,r,true);else openLesson79(nav,next||lessons[0])};
  const activate=()=>fissa79(nav,r);
  const more=()=>nav.go('tappe79',{rid,full:true,preview});
  const exact=done*3===total*2;
  const c=credit?MENTA:rid===13?LILLA:rid==='all'?ROSA:AZ;
  const recognised=r.caps.filter(x=>unitLessons(x.u).some(l=>isHad(l.key)));
  const title=credit?(exact?'Hai già fatto due terzi!':done===total?'Hai già finito!':percent<=1||percent>=99?'Sei già avanti!':'Hai già fatto il '+percent+'%!'):titolo79(r);
  const caption=next?(changing?(done?'Continua da qui':'Inizia il percorso'):'Riprendi'):(changing?'Scegli questo percorso':'Ripassa');
  return html`<${Page79} nav=${nav} title=${title} pose=${credit?'festa-grad':rid===13?'insegna':'indica'}
    pill=${!credit&&(!changing?'Il mio percorso':capitoli79(r.caps.length))} tag=${credit?titolo79(r):null} color=${c}
    foot=${preview&&html`<${Btn} cls="lg" bg=${c} onClick=${go}>${Ico(Play,20)} ${caption}<//>
      <button class="o-link" onClick=${activate}>Usa come percorso in home</button>`} tabs=${!preview}>
    <div class="between79 stageInfo79"><h2>${done} di ${lezioni79(total)}</h2>
      ${preview?html`<strong>${percent}%</strong>`:html`<button class="o-link" onClick=${()=>nav.go('obiettivo79')}>Cambia obiettivo</button>`}
    </div>
    <${Meter79} done=${done} total=${total}/>
    ${credit?html`<p class="copy79">${done===1?'Una lezione già acquisita vale':done+' lezioni già acquisite valgono'} anche per «${titolo79(r)}». Conservi tutti i tuoi progressi.</p>
      ${recognised.slice(0,4).map(x=>html`<${Item79} key=${x.u.id} icon=${Check} color=${MENTA} title=${x.q} sub=${capFatto(x)?lezioni79(unitLessons(x.u).length)+' · '+esito79(x):esito79(x)} click=${()=>apri78(nav,x)}/>`)}
      ${next&&html`<div class="notice79"><strong>${total-done===1?'Ti resta una lezione':'Ti restano '+lezioni79(total-done)}</strong><p>Si riparte da «${next.title}».</p></div>`}
      <button class="o-link" onClick=${more}>Vedi tutte le tappe</button>`:
      html`${(groups||preview)&&html`<p class="copy79">${r.goal}</p>`}
      ${groups?html`<${Gruppi79} r=${r} nav=${nav}/>
        ${rid===13&&html`<button class="o-link pair79" onClick=${()=>nav.go('sim79',{id:'As2-3'})}>${Ico(SlidersHorizontal,18)} Prova il simulatore delle riserve</button>`}
        <button class="o-link" onClick=${more}>Vedi tutte le tappe</button>`:html`<${Stages79} r=${r} nav=${nav}/>`}`}
  <//>`;
}

function Materie79({nav,cat}){
  return html`<section class="cluster79">
    <button class="pair79 category79" style=${{background:cat.color}} onClick=${()=>nav.go('area79',{id:cat.id})}>
      ${Ico(cat.ico,20)}<strong class="grow79">${AREE79[cat.id][0]}</strong>${Ico(ChevronRight,17)}
    </button>
    ${cat.mat.map(m=>{
      const caps=m.corsi.flatMap(c=>c.caps);
      const click=m.corsi.length===1?()=>nav.go('corso79',{code:m.corsi[0].code}):()=>nav.go('area79',{id:cat.id,sig:m.sig});
      return html`<${Item79} key=${m.sig} small=${true} title=${m.nome} click=${caps.length?click:null}
       sub=${!caps.length?'In progettazione':plural(m.corsi.length,'corso','corsi')+' · '+capitoli79(caps.length)}/>`;
    })}
  </section>`;
}
function Esplora79({nav}){
  useS2();
  const M=mappa(), [q,setQ]=useState(''), [limit,setLimit]=useState(12);
  const hits=useMemo(()=>cerca78(q),[q]), show=hits.slice(0,limit);
  const count=M.mat.length+' materie · '+Object.keys(M.corsi).length+' corsi';
  const change=html`<${Item79} icon=${Compass} color=${GIALLO} title="Cambia obiettivo" sub="Conservi i tuoi progressi." card=${true} click=${()=>nav.go('obiettivo79')}/>`;
  return html`<${Page79} nav=${nav} title="Esplora" wide=${true} tabs=${true} pill=${count}>
    <div class="search79 pair79">${Ico(Search79,21)}
      <input type="search" aria-label="Cerca nel programma" placeholder="Cerca mutuo, ETF, WACC…" value=${q} onChange=${e=>{setQ(e.target.value);setLimit(12)}}/>
      ${q&&html`<button aria-label="Cancella ricerca" onClick=${()=>setQ('')}>${Ico(X,20)}</button>`}
    </div>
    ${q.trim()?html`<div class="between79"><h2>${pulisci78(q)==='wacc'?'Costo medio ponderato del capitale':'Risultati'}</h2><small role="status">${plural(hits.length,'risultato','risultati')}</small></div>
      ${!hits.length&&html`<p class="copy79">Prova un’altra parola, per esempio «mutuo», «ETF» o «riserve».</p>`}
      ${[false,true].map(program=>{
        const list=show.filter(hit=>hit.programma===program);
        return list.length?html`<section key=${program?'topics':'lessons'}><h3 class="gap79">${program?'Nel programma':'Nelle lezioni'}</h3>
         ${list.map(({x,l})=>html`<${Item79} key=${l.key} icon=${CAT_STILE[x.corso.mat.cat][1]} color=${x.corso.mat.color}
           title=${program?x.q:l.title} sub=${x.corso.mat.nome+' · '+(program?x.corso.title:(l.breve?'Caso breve · ':'')+l.minutes+' min')}
           click=${()=>apri78(nav,x,program?null:l)}/>`)}
        </section>`:null;
      })}
      ${hits.length>limit&&html`<button class="o-link" onClick=${()=>setLimit(n=>n+20)}>Mostra altri risultati</button>`}
    `:html`<div class="between79"><h2>Tutte le materie</h2><small>${capitoli79(M.caps.length)}</small></div>
      <div class="mobile79">
        ${M.cats.map(cat=>html`<${Item79} key=${cat.id} icon=${cat.ico} title=${AREE79[cat.id][0]} color=${cat.color} sub=${AREE79[cat.id][1]} click=${()=>nav.go('area79',{id:cat.id})}/>`)}
        <div class="gap79">${change}</div>
      </div>
      <div class="tablet79 directory79">
        ${[M.cats.slice(0,3),M.cats.slice(3)].map((cats,k)=>html`<div key=${k}>${cats.map(c=>html`<${Materie79} key=${c.id} nav=${nav} cat=${c}/>`)}${k===1&&change}</div>`)}
      </div>`}
  <//>`;
}
function CourseRow79({course:c,nav}){
  const n=c.caps.filter(capFatto).length;
  return html`<${Item79} small=${true} title=${c.title}
   sub=${LIVELLI79[c.g]+' · '+(n?n+' di ':'')+capitoli79(c.caps.length)}
   click=${()=>nav.go('corso79',{code:c.code})}/>`;
}
function Area79({nav,id,sig}){
  useS2();
  const cat=mappa().cats.find(c=>c.id===id), mats=cat.mat.filter(m=>!sig||m.sig===sig);
  const cs=mats.flatMap(m=>m.corsi), size=cs.flatMap(c=>c.caps).length;
  return html`<${Page79} nav=${nav} color=${cat.color} title=${sig?mats[0].nome:AREE79[id][0]} tag="Esplora"
    pill=${plural(cs.length,'corso','corsi')+' · '+capitoli79(size)} tabs=${true}>
    ${mats.map(m=>html`<section key=${m.sig} class="subject79">
      <h2 class="pair79">${Ico(cat.ico,20)} ${m.nome}</h2>
      ${!m.corsi.length&&html`<p class="muted79">In progettazione</p>`}
      ${m.corsi.map(c=>html`<${CourseRow79} key=${c.code} course=${c} nav=${nav}/>`)}
    </section>`)}
  <//>`;
}
function Corso79({nav,code}){
  useS2();
  const c=mappa().corsi[code], r=rotta79(code), {done,total,active}=stato79(r);
  return html`<${Page79} nav=${nav} title=${c.title} tag=${c.mat.nome} color=${c.mat.color} pill=${LIVELLI79[c.g]} tabs=${true}>
    <div class="between79"><h2>${capitoli79(c.caps.length)}</h2><small>${done} di ${lezioni79(total)}</small></div>
    <${Meter79} done=${done} total=${total}/>
    <div class="course79">
      ${c.caps.map((x,j)=>html`<section key=${x.n}>
        ${x.parte&&x.parte!==c.caps[j-1]?.parte&&html`<h3 class="gap79">${x.parte}</h3>`}
        <${Item79} small=${true} icon=${capFatto(x)?Check:x.n} color=${capFatto(x)?MENTA:x===active?AZ:'#fff'} title=${x.q}
         sub=${esito79(x)+(LAB78[c.code+'-'+x.n]?' · Simulatore':'')} click=${()=>apri78(nav,x)}/>
      </section>`)}
    </div>
    <button class="o-link" onClick=${()=>nav.go('tappe79',{rid:code,preview:true})}>Segui questo corso in home</button>
    <button class="o-link" onClick=${()=>nav.go('schedaMateria',{id:c.mat.sig,corso:code})}>Obiettivi e prerequisiti</button>
  <//>`;
}
function Riserva79(){
  const [v,setV]=useState(150), euro=n=>n.toLocaleString('it-IT',{maximumFractionDigits:2})+' €';
  const ris=LAB78['As2-3'][7](v), tot=v+ris;
  return html`<div class="reserve79"><h2>Quanto accantoni?</h2>
    <p class="copy79">Per ogni 100 € pagati nel primo anno, la compagnia stima di pagarne 130 in tutto. Quanto deve ancora versare?</p>
    <label class="slide79"><span class="between79"><b>Pagato nel primo anno</b><strong>${euro(v)}</strong></span>
      <input type="range" min="50" max="300" step="1" value=${v} onInput=${e=>setV(Number(e.target.value))} aria-label="Pagato nel primo anno" aria-valuetext=${euro(v)}/>
      <span class="between79"><small>50 €</small><small>300 €</small></span></label>
    <div class="between79"><h3>Costo totale stimato</h3><strong>${euro(tot)}</strong></div>
    <div class="split79"><b style=${{width:v/tot*100+'%'}}>${euro(v)}</b><b>${euro(ris)}</b></div>
    <div class="between79"><small>Già pagati</small><small>Riserva</small></div>
    <div class="between79 result79"><b>Riserva stimata</b><output aria-live="polite">${euro(tot)} − ${euro(v)} = ${euro(ris)}</output></div>
    <${Btn} cls="lg" bg=${LILLA} onClick=${()=>setV(v===150?200:150)}>${Ico(SlidersHorizontal,18)} Prova con ${v===150?'200':'150'} €<//>
  </div>`;
}
function laboratorio79(id){
  const [k,n]=id.split('-'),x=mappa().corsi[k].caps[n-1], l=unitLessons(x.u)[0];
  return {x,l,id};
}
function Sim79({nav,id}){
  const {x,l}=laboratorio79(id);
  return html`<${Page79} nav=${nav} title=${l.title} pose="insegna" color=${id==='As2-3'?LILLA:x.corso.mat.color}>
    <${Prova78} id=${id}/>
    <button class="o-link" onClick=${()=>apri78(nav,x,l)}>Apri il caso completo</button>
  <//>`;
}
Object.assign(SCREENS,{
  catalogo:p=>html`<${Esplora79} ...${p}/>`,
  obiettivo79:p=>html`<${Scelta79} ...${p}/>`,
  tappe79:p=>html`<${Tappe79} ...${p}/>`,
  area79:p=>html`<${Area79} ...${p}/>`,
  corso79:p=>html`<${Corso79} ...${p}/>`,
  gruppo79:p=>html`<${Gruppo79} ...${p}/>`,
  sim79:p=>html`<${Sim79} ...${p}/>`
});

function verifica79(r){
  const units=r.caps.slice(0,5).map(x=>x.u), items=[];
  for(const u of units){
    const q=K.flShuffle(allQuestions(unitLessons(u)))[0];
    if(q)items.push({q,u});
  }
  // Se il percorso è corto, completa la verifica senza ripetere una domanda.
  for(const q of K.flShuffle(allQuestions(units.flatMap(unitLessons)))){
    if(items.length>=5)break;
    if(!items.some(it=>it.q.key===q.key))items.push({q,u:q.lesson.unit});
  }
  return {course:r.caps[0].corso.app,units,items};
}
function Pronta79({r,onBack,create,err,busy}){
  const {next,done,total}=stato79(r);
  return html`<${Page79} back=${onBack} title=${r.title} tag="Il tuo percorso" color=${MENTA} pose="festa-grad"
   foot=${html`<${Btn} cls="lg" bg=${MENTA} disabled=${busy} onClick=${create}>${busy?'Un attimo…':'Vai alla mia home'}<//>`}>
    <h2>${capitoli79(r.caps.length)} · ${lezioni79(total)}</h2>
    <p class="copy79">${r.goal}</p>
    ${done>0&&html`<p class="muted79">${lezioni79(done)} già acquisite</p>`}
    ${next&&html`<div class="notice79"><strong>Inizia da qui</strong><p>${next.title} · ${next.minutes} min</p></div>`}
    <h3 class="gap79">Le prime tappe</h3>
    ${r.caps.slice(0,4).map((x,i)=>html`<${Item79} key=${x.u.id} icon=${capFatto(x)?Check:i+1} color=${capFatto(x)?MENTA:AZ} title=${x.q} sub=${esito79(x)}/>`)}
    ${err&&html`<p role="alert">${err}</p>`}
  <//>`;
}
function Esempio79({id}){
  const bike=id==='basi-1-1';
  return html`<div class="notice79">
    <strong>${bike?'Confrontare i prezzi':'Lo stesso valore'}</strong>
    <div class="between79 gap79"><b>${bike?'300 €':'100 €'}</b><span>${bike?'+30 €':'+5%'}</span>${Ico(Arrow79,23)}<b>${bike?'330 €':'105 €'}</b></div>
    <p>${bike?'Stessa bici, due negozi. Prima ancora di pagare sai che nel secondo spenderesti 30 € in più. Hai già usato l’euro come unità di conto.':'E se il tasso fosse il 3%? I 100 € diventerebbero 103 €. Aspettando, Nora avrebbe 2 € in più.'}</p>
  </div>`;
}
function Intro79({onDone}){
  const [picked,setPicked]=useState(null), [solved,setSolved]=useState(false);
  const answers=['A pagare la bici','A confrontare i due prezzi','A conservare i risparmi'];
  const notes=['Non hai ancora pagato nessuno. La moneta serve da mezzo di scambio quando compri.','Hai confrontato le offerte prima ancora di tirare fuori il portafoglio.','Conservare il valore serve a spendere più avanti. Qui stai confrontando due prezzi oggi.'];
  return html`<div class="o-pad intro79">
    <div class="question79"><div><${Pill} bg=${solved?MENTA:GIALLO}>${solved?'I due negozi':'Prima di leggere'}<//>
    <h1>${solved?'Hai già usato i soldi!':'Una bici, un prezzo.'}</h1></div><${Rally} pose=${solved?'indica':'pensa'} w=${155}/></div>
    ${solved?html`<p>${notes[picked]}</p><${Esempio79} id="basi-1-1"/>`:
    html`<p>Una bici costa 300 € in un negozio e 330 € in un altro. Non l’hai ancora comprata. A cosa ti sono già serviti i soldi?</p>
      <div class="choices79">${answers.map((answer,i)=>html`<button key=${answer} type="button" class=${'o-opt'+(i===picked?' sel':'')} aria-pressed=${i===picked} onClick=${()=>setPicked(i)}>
        <span class="dot79">${i===picked?Ico(Check,18):i+1}</span> ${answer}</button>`)}</div>`}
    <${Btn} cls="lg" bg=${solved?AZ:MENTA} disabled=${picked==null} onClick=${solved?onDone:()=>setSolved(true)}>${solved?'Continua':'Controlla'}<//>
  </div>`;
}
function Domanda79({id,question,sel,onSel,locked}){
  const costo=id==='studio-Fi1-3';
  return html`<div class="o-pad intro79">
    <div class="question79"><div><${Pill} bg=${GIALLO}>Prima di leggere<//>
      <h1>${costo?'Quanto costa il capitale?':'Cosa scegli?'}</h1></div>
      <${Rally} pose="pensa" w=${152}/></div>
    ${costo?html`<p>Velonda finanzia un nuovo stabilimento. I pesi sono quelli di mercato.</p>
      <table class="wacc79"><thead><tr><th>Fonte</th><th>Peso</th><th>Costo</th></tr></thead><tbody>
      <tr><td>Capitale proprio</td><td>60%</td><td>10%</td></tr>
      <tr><td>Debito</td><td>40%</td><td>5%</td></tr></tbody></table>
      <p>Con un’aliquota del 25% e interessi interamente deducibili, qual è il costo medio ponderato del capitale?</p>`:html`<p>${question.q}</p>`}
    <${Options} q=${question} sel=${sel} onSel=${onSel} locked=${locked}/>
  </div>`;
}

function album79(album){
  const active=attiva79().caps.map(x=>x.u);
  const extra=mappa().caps.map(x=>x.u).filter(u=>!active.includes(u)&&unitLessons(u).some(l=>album[l.key]));
  return [...active,...extra].map(u=>({id:u.id,name:u.name,lessons:unitLessons(u)}));
}
function suggerimenti79(){
  const r=attiva79(), next=stato79(r).next;
  return {lead:'Stai seguendo «'+r.title+'». Chiedi a Rally un esempio o mettiti alla prova.',
    ask:[next?'Spiegami «'+next.title+'» con un esempio':'Ripassiamo «'+r.title+'» insieme',
    'Quali errori si fanno più spesso in «'+r.title+'»?', 'Fammi tre domande su «'+r.title+'»']};
}
/* /IT78 */