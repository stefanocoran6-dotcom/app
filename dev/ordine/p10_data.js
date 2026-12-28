
// =====================================================================================================
// DATI: percorsi, lezioni, figurine, punteggi
// =====================================================================================================
// "Basi della finanza": primo percorso non d'esame. Contenuti originali, brevi, con un esempio numerico per lezione.
// Le lezioni stanno in basi_src.py (che le controlla e scrive basi.json): build.sh le mette qui sopra come BASI_UNITS.
// Quali lezioni valgono nel paese scelto: A = per tutti, B/C/E = regole e fatti italiani (si vedono solo con l'Italia).
// Senza etichetta (app in italiano) valgono tutte. Per gli Stati Uniti la valuta delle lezioni diventa il dollaro: € -> $ nel testo, \text{€} -> \text{\$} nelle formule.
const lessonOk = l => !l.lab || l.lab === 'A' || COUNTRY === 'IT';
function usDollars(x) {
  if (typeof x === 'string') {
    if (x.indexOf('€') < 0) return x;
    const m = [];   // le formule si tengono da parte: lì il dollaro va protetto con la barra
    const t = x.replace(/\$\$[\s\S]*?\$\$|\\\([\s\S]*?\\\)/g, f => { m.push(f.replace(/€/g, '\\$')); return '\u0001' + (m.length - 1) + '\u0002'; });
    return t.replace(/€/g, '$').replace(/\u0001(\d+)\u0002/g, (_, i) => m[+i]);
  }
  if (Array.isArray(x)) return x.map(usDollars);
  if (x && typeof x === 'object') { const o = {}; for (const k in x) o[k] = usDollars(x[k]); return o; }
  return x;
}
// Per gli Stati Uniti ogni lezione passa da usDollars, tranne quelle con una variante americana (campo "us"): sono già scritte in dollari (e in euro dove si parla proprio dell'euro) e prendono il posto dei campi di base.
const usLesson = l => { const b = usDollars(Object.assign({}, l, { us: undefined })); return l.us ? Object.assign(b, l.us) : b; };
const BASI_LIST = LANG === 'en' && COUNTRY === 'US' ? BASI_UNITS.map(u => Object.assign({}, u, { lessons: u.lessons.map(usLesson) })) : BASI_UNITS;
const BASI = {
  id: 'basi', name: 'Basi della finanza', badge: CUR, color: AZ, group: 'basi', ready: true, pace: 48,
  tagline: 'Per chi parte da zero',
  learn: ['Come lavorano interessi, inflazione e tempo', 'Come tenere in ordine entrate, uscite e risparmio', 'Come si leggono la busta paga, il conto e le carte', 'Quanto costano prestiti e mutuo, e i conti da fare prima di comprare casa', 'Come proteggersi da imprevisti e truffe', 'Cosa sono azioni, obbligazioni, fondi ed ETF, e come si investe un po\' alla volta', 'Quali errori fa la nostra testa quando investe', 'Come funzionano pensione, fondi pensione e TFR', 'Come si leggono un bilancio e le notizie di economia'],
  units: BASI_LIST.map(u => ({ id: u.id, name: u.name, sections: [{ id: u.sid, name: u.name, lessons: u.lessons.filter(lessonOk) }] })).filter(u => u.sections[0].lessons.length)
};
// "Azioni": la prima materia a capitoli. Ogni capitolo (un'unità del corso) è una domanda; le lezioni stanno in azioni_src.py e arrivano qui come AZIONI_UNITS.
// I capitoli escono uno alla volta: quelli non ancora scritti si vedono "in arrivo" (i nomi stanno nella mappa, più sotto: è il corso Az1).
// Nella versione inglese AZIONI_UNITS è vuoto finché i capitoli non sono tradotti: il corso non c'è, e nella mappa tutta la materia resta "in arrivo".
const AZIONI = AZIONI_UNITS.length ? {
  id: 'azioni', name: 'Azioni', badge: 'Az', ico: TrendingUp, color: PESCA, group: 'mercati', ready: true, pace: 75, chapters: true,
  tagline: 'Dall\'idea all\'acquisto',
  learn: ['Distinguere il prezzo di un\'azione dal suo valore', 'Calcolare e leggere P/E, P/B, P/S, P/CF ed EV/EBITDA', 'Scontare i dividendi: dal modello di Gordon alle due fasi', 'Stimare un valore per tre strade e concludere con un intervallo'],
  // un capitolo lungo è diviso in parti: ogni parte è una sezione del percorso, con la sua verifica e, se c'è, il suo laboratorio di calcolo (lab)
  units: AZIONI_UNITS.map(u => ({ id: u.id, name: u.name, num: u.num, pre: u.pre || [],
    sections: (u.parts || [{ sid: u.sid, name: u.name, lab: u.lab, lessons: u.lessons }]).map(x => ({ id: x.sid, name: x.name, lab: x.lab || null, lessons: x.lessons })) }))
} : null;
// Parole da toccare nelle lezioni di base: ogni parola in grassetto che sta qui si apre con un tocco e mostra una spiegazione in parole semplici.
// La chiave è la parola in minuscolo, come compare in grassetto nelle lezioni; le forme diverse (singolare, plurale) stanno in GLOSS_ALIAS.
const GLOSS_DEF = {
  // ---- i soldi nel tempo ----
  'mezzo di scambio': ['Mezzo di scambio', 'Uno dei tre lavori dei soldi: li dai in cambio di quello che ti serve, senza dover barattare una cosa con un\'altra.'],
  'unità di conto': ['Unità di conto', 'Uno dei tre lavori dei soldi: fanno da metro per misurare e confrontare i prezzi.'],
  'riserva di valore': ['Riserva di valore', 'Uno dei tre lavori dei soldi: conservano valore nel tempo, così puoi guadagnare oggi e spendere più avanti.'],
  investimenti: ['Investimenti', 'Usare dei soldi oggi per averne di più in futuro, accettando un rischio: per esempio comprando azioni, obbligazioni o quote di un fondo.'],
  capitale: ['Capitale', 'La somma di partenza, senza contare gli interessi: quella che presti, depositi o investi, oppure quella che ti viene prestata e che devi restituire.'],
  interessi: ['Interessi', 'Il compenso per l\'uso dei soldi nel tempo. Li ricevi quando presti o depositi dei soldi, li paghi quando li prendi in prestito. Si calcolano come percentuale della somma.'],
  tasso: ['Tasso', 'L\'interesse espresso in percentuale della somma, di solito per un anno. Un tasso del 5% l\'anno vuol dire 5 € di interesse ogni 100 €, ogni anno.'],
  'interesse semplice': ['Interesse semplice', 'Interesse calcolato sempre e solo sul capitale di partenza. Gli interessi sono uguali ogni anno.'],
  montante: ['Montante', 'La cifra finale: il capitale di partenza più gli interessi maturati.'],
  'interesse composto': ['Interesse composto', 'Interesse calcolato sul capitale più gli interessi già maturati. Gli interessi producono altri interessi, e la cifra cresce sempre più in fretta.'],
  inflazione: ['Inflazione', 'L\'aumento generale dei prezzi nel tempo. Con un\'inflazione del 3% l\'anno, quello che oggi costa 100 € tra un anno costa in media 103 €.'],
  paniere: ['Paniere', 'L\'elenco di beni e servizi che rappresenta la spesa tipica delle famiglie. Si usa per misurare di quanto salgono i prezzi.'],
  'potere d\'acquisto': ['Potere d\'acquisto', 'Quante cose puoi comprare con una certa cifra. Se i prezzi salgono e la cifra resta ferma, il potere d\'acquisto scende.'],
  'tasso nominale': ['Tasso nominale', 'Il tasso scritto sul contratto: dice di quanto cresce la cifra, senza tenere conto dell\'inflazione.'],
  'tasso reale': ['Tasso reale', 'Il tasso al netto dell\'inflazione: dice di quanto cresce davvero quello che puoi comprare. Vale circa tasso nominale meno inflazione.'],
  // ---- entrate e uscite ----
  entrate: ['Entrate', 'I soldi che ti arrivano in un periodo: stipendio, pensione, affitti incassati.'],
  uscite: ['Uscite', 'I soldi che spendi in un periodo, dalle bollette al caffè.'],
  saldo: ['Saldo', 'La differenza tra entrate e uscite. Se è positivo ti avanza qualcosa, se è negativo hai speso più di quanto hai guadagnato.'],
  'spese fisse': ['Spese fisse', 'Le spese che tornano ogni mese con la stessa cifra o quasi, come affitto, bollette e abbonamenti.'],
  'spese variabili': ['Spese variabili', 'Le spese che cambiano da un mese all\'altro e dipendono da quello che fai, come la spesa, le cene fuori e i vestiti.'],
  risparmio: ['Risparmio', 'La parte delle entrate che non spendi e metti da parte.'],
  budget: ['Budget', 'Un piano che decide prima come userai i soldi del mese: quanto alle spese e quanto al risparmio.'],
  bisogni: ['Bisogni', 'Le spese di cui non puoi fare a meno: casa, bollette, cibo, trasporti per andare al lavoro.'],
  desideri: ['Desideri', 'Le spese che rendono la vita più piacevole ma che potresti ridurre: cene fuori, viaggi, abbonamenti.'],
  'fondo di emergenza': ['Fondo di emergenza', 'Una somma tenuta da parte solo per gli imprevisti, di solito pari a 3-6 mesi di spese, su un conto da cui puoi ritirarla subito.'],
  liquido: ['Liquido', 'Si dice di soldi o investimenti che puoi usare in poco tempo e senza perderci. Il conto corrente è liquido, una casa no.'],
  'liquidità': ['Liquidità', 'Quanto in fretta puoi trasformare qualcosa in denaro senza perderci. Si chiamano liquidità anche i soldi pronti da usare.'],
  'conto corrente': ['Conto corrente', 'Il conto di tutti i giorni: serve per incassare lo stipendio e per pagare. Rende poco o niente.'],
  'conto deposito': ['Conto deposito', 'Un conto fatto per lasciare ferma una somma in cambio di un interesse. Può essere libero, se ritiri quando vuoi, oppure vincolato per un certo tempo.'],
  // ---- lo stipendio ----
  ral: ['RAL', 'Retribuzione annua lorda: lo stipendio di un anno prima di contributi e imposte. È la cifra scritta nel contratto.'],
  contributi: ['Contributi', 'La parte dello stipendio versata all\'INPS, da te e dall\'azienda, per pagare la pensione e tutele come malattia e disoccupazione.'],
  'imponibile fiscale': ['Imponibile fiscale', 'Il reddito su cui si calcola l\'IRPEF: la retribuzione lorda meno i contributi.'],
  'imponibile previdenziale': ['Imponibile previdenziale', 'La retribuzione su cui si calcolano i contributi, e quindi la pensione.'],
  irpef: ['IRPEF', 'L\'imposta sul reddito delle persone fisiche. Si paga a scaglioni: ogni parte del reddito ha la sua aliquota.'],
  'irpef lorda': ['IRPEF lorda', 'L\'imposta calcolata sul reddito con gli scaglioni, prima di togliere le detrazioni.'],
  addizionali: ['Addizionali', 'Due imposte sul reddito che si aggiungono all\'IRPEF: una va alla Regione, una al Comune. Cambiano secondo dove vivi.'],
  conguaglio: ['Conguaglio', 'Il ricalcolo dell\'IRPEF sull\'anno intero, fatto dall\'azienda a fine anno: la differenza viene tolta o aggiunta in busta paga.'],
  naspi: ['NASpI', 'L\'indennità di disoccupazione per chi perde il lavoro senza averlo scelto. La paga l\'INPS, per un periodo pari alla metà di quello lavorato negli ultimi quattro anni.'],
  'estratto conto contributivo': ['Estratto conto contributivo', 'L\'elenco, anno per anno, dei contributi versati a tuo nome. Si consulta gratis sul sito dell\'INPS.'],
  'a scaglioni': ['A scaglioni', 'Il reddito viene diviso in fasce, e ogni fascia paga la sua aliquota. Salire di scaglione fa pagare di più solo sulla parte che supera la soglia.'],
  'aliquota media': ['Aliquota media', 'L\'imposta divisa per il reddito: dice quanto pesa l\'imposta su tutto quello che guadagni.'],
  'aliquota marginale': ['Aliquota marginale', 'L\'aliquota che colpisce l\'ultimo euro guadagnato: dice quanto ti resta di un euro in più.'],
  detrazioni: ['Detrazioni', 'Sconti che si tolgono direttamente dall\'imposta da pagare. Molte valgono il 19% di una spesa.'],
  deduzione: ['Deduzione', 'Una spesa che si toglie dal reddito prima di calcolare l\'imposta. Fa risparmiare quanto la tua aliquota marginale.'],
  'taglio del cuneo': ['Taglio del cuneo', 'Uno sconto sulle imposte dei lavoratori dipendenti con redditi fino a 40.000 €, in vigore dal 2025.'],
  tfr: ['TFR', 'Trattamento di fine rapporto: una parte dello stipendio che matura ogni anno e viene pagata quando il rapporto di lavoro finisce.'],
  'tassazione separata': ['Tassazione separata', 'Un modo di tassare le somme maturate in molti anni e pagate tutte insieme, come il TFR: non si sommano al reddito dell\'anno e pagano un\'aliquota media a parte.'],
  // ---- la banca e i pagamenti ----
  'imposta di bollo': ['Imposta di bollo', 'Una tassa in cifra fissa che la banca incassa per lo Stato. Sul conto corrente di una persona è di 34,20 € l\'anno, dovuta solo se la giacenza media supera 5.000 €.'],
  'giacenza media': ['Giacenza media', 'La media dei saldi di tutti i giorni di un periodo: si sommano i saldi di ogni giorno e si divide per il numero dei giorni.'],
  'riepilogo delle spese': ['Riepilogo delle spese', 'Il documento che la banca ti manda una volta l\'anno con tutte le spese che hai pagato per il conto, voce per voce.'],
  'carta di debito': ['Carta di debito', 'Una carta legata al conto corrente: quando paghi o prelevi, i soldi escono quasi subito dal conto.'],
  'carta di credito': ['Carta di credito', 'Una carta con cui paghi usando soldi che la banca ti anticipa, fino a un tetto mensile. Li restituisci il mese dopo tutti insieme, oppure a rate pagando interessi.'],
  prepagata: ['Carta prepagata', 'Una carta che carichi tu in anticipo: puoi spendere solo quello che ci hai messo sopra.'],
  plafond: ['Plafond', 'Un tetto massimo. Per una carta di credito è il massimo che puoi spendere in un mese.'],
  'a saldo': ['A saldo', 'Il modo di usare la carta di credito senza interessi: le spese del mese vengono addebitate tutte insieme il mese dopo.'],
  'pre-autorizzazione': ['Pre-autorizzazione', 'Un blocco temporaneo di una somma sulla carta, usato come cauzione da hotel, noleggi e distributori. I soldi non escono, ma non li puoi usare finché il blocco non viene tolto.'],
  'anticipo di contante': ['Anticipo di contante', 'Il prelievo di contanti fatto con una carta di credito. È un piccolo prestito e ha una commissione a parte.'],
  'bonifico istantaneo': ['Bonifico istantaneo', 'Un bonifico che arriva in dieci secondi, a ogni ora e in ogni giorno dell\'anno. Una volta partito non si può fermare.'],
  iban: ['IBAN', 'Il codice che identifica un conto. In Italia ha 27 caratteri: la sigla del Paese, i caratteri di controllo, la banca, la filiale e il numero del conto.'],
  'orario limite': ['Orario limite', 'L\'ora oltre la quale la banca tratta un ordine come se fosse arrivato il giorno lavorativo seguente.'],
  'verifica del beneficiario': ['Verifica del beneficiario', 'Il controllo che la banca fa prima di un bonifico: confronta il nome che hai scritto con quello a cui è intestato l\'IBAN e ti dice se corrispondono.'],
  'addebito diretto': ['Addebito diretto', 'Un pagamento in cui è l\'azienda a prelevare i soldi dal tuo conto, perché le hai firmato un permesso. Si usa per bollette, rate e abbonamenti.'],
  'fondo di garanzia': ['Fondo di garanzia dei depositi', 'Il fondo, finanziato dalle banche, che rimborsa i depositi quando una banca fallisce: fino a 100.000 € per persona e per banca.'],
  depositi: ['Depositi', 'I soldi affidati a una banca, che la banca deve restituirti: conto corrente, conto deposito, libretto di risparmio.'],
  'istituti di pagamento': ['Istituti di pagamento', 'Società autorizzate a offrire conti e carte per pagare senza essere banche. Devono tenere i soldi dei clienti separati dai propri.'],
  'autenticazione forte': ['Autenticazione forte', 'La conferma di un pagamento con due prove di tipo diverso: qualcosa che sai (il PIN), che hai (la carta, il telefono) o che sei (l\'impronta, il volto).'],
  'colpa grave': ['Colpa grave', 'Una disattenzione seria nel custodire carta e codici: per esempio tenere il PIN insieme alla carta, o dare a qualcuno i codici di conferma. Può far perdere il diritto al rimborso.'],
  chargeback: ['Chargeback', 'La contestazione di un pagamento fatto con la carta, per esempio se la merce non arriva. La apre la tua banca presso il circuito della carta. È una regola dei circuiti, non un diritto scritto nella legge.'],
  // ---- debiti e prestiti ----
  rata: ['Rata', 'La cifra che versi a ogni scadenza per restituire un prestito. Dentro ci sono una parte di interessi e una parte di capitale.'],
  'quota interessi': ['Quota interessi', 'La parte della rata che paga gli interessi di quel periodo. Non fa scendere il debito.'],
  'quota capitale': ['Quota capitale', 'La parte della rata che restituisce un pezzo del prestito. È quella che fa scendere il debito.'],
  'debito residuo': ['Debito residuo', 'Quello che devi ancora restituire in questo momento.'],
  tan: ['TAN', 'Tasso annuo nominale. È il tasso di interesse del prestito, senza contare le spese.'],
  taeg: ['TAEG', 'Tasso annuo effettivo globale. È quanto costa il prestito in un anno, mettendo insieme interessi e spese obbligatorie. È il numero da confrontare tra offerte diverse.'],
  spese: ['Spese', 'I costi di un prestito che non sono interessi: aprire la pratica, incassare le rate, le assicurazioni che la banca ti obbliga a fare.'],
  mutuo: ['Mutuo', 'Il prestito a lunga durata che si chiede per comprare casa. È garantito dalla casa stessa.'],
  ipoteca: ['Ipoteca', 'La garanzia che dai alla banca quando fai un mutuo: se smetti di pagare, la banca può far vendere la casa per riprendersi i soldi.'],
  'tasso fisso': ['Tasso fisso', 'Un tasso che resta uguale per tutta la durata del prestito. Anche la rata non cambia.'],
  'tasso variabile': ['Tasso variabile', 'Un tasso che segue un tasso di riferimento del mercato: quando quello sale o scende, cambia anche la tua rata.'],
  spread: ['Spread', 'La differenza tra due tassi. In un mutuo è la maggiorazione che la banca aggiunge al tasso di riferimento. Nelle notizie è la distanza tra il rendimento dei BTP e quello dei Bund tedeschi.'],
  revolving: ['Carta revolving', 'Una carta di credito che ti fa restituire le spese a rate, pagando interessi sul debito che resta. Il tasso è spesso alto.'],
  'sistemi di informazioni creditizie': ['Sistemi di informazioni creditizie', 'Banche dati in cui banche e finanziarie registrano le richieste di prestito e i pagamenti, puntuali o in ritardo. Le consultano prima di concedere un credito.'],
  'assicurazione obbligatoria': ['Assicurazione obbligatoria', 'Una polizza che la legge o il contratto ti impone. Nella cessione del quinto copre la finanziaria se muori o perdi il lavoro.'],
  // ---- capire le notizie ----
  inattivi: ['Inattivi', 'Le persone che non hanno un lavoro e non lo cercano: studenti, pensionati, chi si occupa della casa, chi ha smesso di cercare. Non contano tra i disoccupati.'],
  'tasso di disoccupazione': ['Tasso di disoccupazione', 'I disoccupati in percentuale di chi lavora o cerca lavoro. Non conta chi un lavoro non lo cerca.'],
  'tasso di occupazione': ['Tasso di occupazione', 'Quante persone lavorano ogni 100 in età da lavoro, di solito tra i 15 e i 64 anni.'],
  'pil pro capite': ['PIL pro capite', 'Il PIL diviso per il numero di abitanti. Serve a confrontare il tenore di vita tra Paesi di dimensioni diverse.'],
  'carrello della spesa': ['Carrello della spesa', 'L\'andamento dei prezzi di alimentari e prodotti per la cura della casa e della persona: gli acquisti più frequenti.'],
  deficit: ['Deficit', 'Quanto lo Stato spende in più di quanto incassa in un anno. Si misura in percentuale del PIL.'],
  'debito pubblico': ['Debito pubblico', 'Tutto quello che lo Stato deve ancora restituire a chi gli ha prestato soldi, per esempio comprando BOT e BTP. Si misura in percentuale del PIL.'],
  'saldo primario': ['Saldo primario', 'La differenza tra le entrate e le spese dello Stato, senza contare gli interessi sul debito. Se è positivo si chiama avanzo primario.'],
  'punti base': ['Punti base', 'Centesimi di punto percentuale: 100 punti base sono l\'1%. Si usano per misurare piccole differenze tra tassi.'],
  rating: ['Rating', 'Il voto che un\'agenzia dà alla capacità di uno Stato o di un\'azienda di restituire i debiti. Va da AAA, il massimo, a D.'],
  'investment grade': ['Investment grade', 'La fascia dei rating più alti, da AAA a BBB−: debito considerato affidabile. Sotto questa linea i titoli si dicono speculativi.'],
  outlook: ['Outlook', 'La direzione attesa. Accanto a un rating può essere positivo, stabile o negativo: dice dove il voto potrebbe muoversi.'],
  capitalizzazione: ['Capitalizzazione', 'Il valore di una società in Borsa: il prezzo di un\'azione moltiplicato per il numero di azioni.'],
  btp: ['BTP', 'Buoni del Tesoro Poliennali: titoli di Stato italiani che durano da 18 mesi a 50 anni e pagano una cedola fissa ogni sei mesi.'],
  bot: ['BOT', 'Buoni Ordinari del Tesoro: titoli di Stato italiani che durano al massimo un anno e non pagano cedole.'],
  bund: ['Bund', 'I titoli di Stato tedeschi. Sono il termine di paragone per misurare il rischio dei titoli degli altri Paesi dell\'area euro.'],
  // ---- la pensione ----
  'a ripartizione': ['Sistema a ripartizione', 'Sistema in cui i contributi versati oggi da chi lavora pagano subito le pensioni di chi è in pensione. Non si accumula un capitale a nome di ciascuno.'],
  'pensione di vecchiaia': ['Pensione di vecchiaia', 'La pensione che si ottiene raggiungendo un\'età minima con almeno 20 anni di contributi. Nel 2026 l\'età è 67 anni.'],
  'pensione anticipata': ['Pensione anticipata', 'La pensione che si ottiene con molti anni di contributi, a qualsiasi età. Nel 2026 servono 42 anni e 10 mesi, un anno in meno per le donne.'],
  'tasso di sostituzione': ['Tasso di sostituzione', 'Quanta parte dell\'ultimo stipendio viene coperta dalla pensione. Se è il 65%, chi guadagnava 2.000 € al mese ne riceve 1.300.'],
  'montante contributivo': ['Montante contributivo', 'La somma dei contributi versati in tutta la carriera, rivalutata ogni anno. È la base su cui si calcola la pensione.'],
  'coefficiente di trasformazione': ['Coefficiente di trasformazione', 'Il numero che trasforma il montante contributivo in pensione annua. Dipende dall\'età: più tardi si esce, più è alto.'],
  'fondo pensione': ['Fondo pensione', 'Uno strumento di risparmio a tuo nome, con vantaggi fiscali, che si ritira quando vai in pensione. Si aggiunge alla pensione pubblica.'],
  'fondi negoziali': ['Fondi negoziali', 'Fondi pensione nati dai contratti collettivi di una categoria di lavoratori. In media sono i meno costosi, e possono ricevere il contributo del datore.'],
  'fondi aperti': ['Fondi aperti', 'Fondi pensione creati da banche, assicurazioni e società di gestione. Può aderire chiunque.'],
  pip: ['PIP', 'Piano individuale pensionistico: una polizza di assicurazione usata come fondo pensione. In media è la forma più costosa.'],
  isc: ['ISC', 'Indicatore sintetico dei costi: dice quanto pesano ogni anno, in percentuale, tutti i costi di un fondo pensione.'],
  covip: ['COVIP', 'L\'autorità pubblica che vigila sui fondi pensione. Sul suo sito pubblica costi e rendimenti di tutti i fondi.'],
  // ---- la casa ----
  anticipo: ['Anticipo', 'La parte del prezzo che paghi con i tuoi risparmi, perché la banca non la finanzia. Per una casa è di norma almeno il 20%.'],
  perizia: ['Perizia', 'La stima del valore della casa fatta da un tecnico scelto dalla banca. Il mutuo si calcola su questa cifra, non sul prezzo concordato.'],
  caparra: ['Caparra', 'Somma versata quando ci si impegna a comprare. Se rinuncia chi l\'ha data, la perde. Se rinuncia chi l\'ha ricevuta, deve restituire il doppio.'],
  'contratto preliminare': ['Contratto preliminare', 'Detto anche compromesso: venditore e compratore si impegnano a firmare la vendita entro una certa data. Di solito si versa una caparra.'],
  garante: ['Garante', 'Chi firma una fideiussione: si impegna a pagare il debito di un altro, con i propri soldi e i propri beni, se quello non paga.'],
  'fondo prima casa': ['Fondo prima casa', 'Il Fondo di garanzia per la prima casa: un fondo dello Stato che garantisce alla banca una parte del mutuo. Permette di ottenere un mutuo anche oltre l\'80% del valore.'],
  'prima casa': ['Prima casa', 'Per il fisco: un\'abitazione non di lusso, nel Comune in cui vivi o lavori, comprata da chi non ne ha altre con lo stesso sconto. Dà diritto a imposte ridotte.'],
  'rendita catastale': ['Rendita catastale', 'Il valore che il catasto attribuisce a un immobile. Si legge nella visura e serve a calcolare le imposte sull\'acquisto e quelle sulla casa.'],
  'prezzo-valore': ['Prezzo-valore', 'Regola per chi compra un\'abitazione da un privato: le imposte si pagano sul valore catastale invece che sul prezzo. Si chiede al notaio.'],
  surroga: ['Surroga', 'Spostare il mutuo in un\'altra banca che offre condizioni migliori. Per legge è gratuita e la vecchia banca non può opporsi. Si chiama anche portabilità.'],
  rinegoziazione: ['Rinegoziazione', 'Accordo con la propria banca per cambiare le condizioni del mutuo, come il tasso o la durata. Non serve il notaio, ma la banca può dire di no.'],
  'sostituzione del mutuo': ['Sostituzione del mutuo', 'Chiudere il mutuo e aprirne uno nuovo, anche per una cifra più alta. A differenza della surroga ha i costi di un mutuo nuovo.'],
  // ---- proteggersi ----
  assicurazione: ['Assicurazione', 'Un accordo in cui paghi una cifra piccola e certa a una compagnia, che in cambio ti risarcisce se subisci un danno previsto dal contratto.'],
  premio: ['Premio', 'Il prezzo dell\'assicurazione: la cifra che paghi alla compagnia, di solito una volta l\'anno.'],
  indennizzo: ['Indennizzo', 'La somma che la compagnia di assicurazione ti paga quando subisci un danno coperto dalla polizza.'],
  polizza: ['Polizza', 'Il contratto di assicurazione. Dice che cosa è coperto, quanto paghi e quanto ricevi in caso di danno.'],
  esclusioni: ['Esclusioni', 'I casi in cui la polizza non paga, scritti nel contratto. Sono la parte da leggere con più attenzione.'],
  franchigia: ['Franchigia', 'La parte fissa di ogni danno che resta a carico tuo. Con una franchigia di 500 €, su un danno di 3.000 € la compagnia ne paga 2.500.'],
  scoperto: ['Scoperto', 'La parte di ogni danno che resta a carico tuo, espressa in percentuale. Con uno scoperto del 10%, su un danno di 3.000 € paghi tu 300 €.'],
  massimale: ['Massimale', 'La cifra più alta che la compagnia paga per un danno. La parte che supera il massimale resta a carico tuo.'],
  'responsabilità civile': ['Responsabilità civile', 'L\'obbligo di risarcire i danni che fai ad altre persone o alle loro cose. L\'assicurazione che la copre si indica con la sigla RC.'],
  'rc auto': ['RC auto', 'L\'assicurazione obbligatoria per chi guida: paga i danni che fai agli altri con il tuo veicolo.'],
  'schema ponzi': ['Schema Ponzi', 'Una truffa in cui non esiste nessun investimento: i guadagni pagati ai primi arrivati sono i soldi versati da chi entra dopo. Quando i nuovi arrivi finiscono, crolla.'],
  phishing: ['Phishing', 'Una mail falsa che imita la banca, un corriere o un ente, per farti aprire un link e inserire dati o codici.'],
  smishing: ['Smishing', 'Il phishing fatto con un SMS o un messaggio in chat. Può comparire nella stessa conversazione dei messaggi veri della banca.'],
  vishing: ['Vishing', 'La truffa fatta al telefono: un finto operatore della banca, o di un altro servizio, ti convince a dare codici o a spostare soldi.'],
  spoofing: ['Spoofing', 'Falsificare il nome del mittente di un messaggio o il numero di chi chiama, così sembra che scriva o telefoni qualcuno di cui ti fidi.'],
  'furto d\'identità': ['Furto d\'identità', 'Usare i dati di un\'altra persona, come documento e codice fiscale, per ottenere prestiti o aprire conti a suo nome.'],
  'temporanea caso morte': ['Temporanea caso morte', 'Polizza che paga un capitale alle persone indicate se l\'assicurato muore entro una certa data. Se alla scadenza è vivo non paga nulla.'],
  'polizza rivalutabile': ['Polizza rivalutabile', 'Polizza vita di investimento legata a una gestione prudente della compagnia. Il capitale cresce piano, di solito con una garanzia scritta nel contratto.'],
  'unit-linked': ['Unit-linked', 'Polizza vita di investimento il cui valore segue quello dei fondi a cui è collegata. Il rischio che i fondi scendano è di chi la sottoscrive.'],
  caricamento: ['Caricamento', 'La parte di ogni versamento che una polizza trattiene per coprire i costi, prima di investire il resto.'],
  kid: ['KID', 'Documento di tre pagine al massimo con le informazioni chiave di un prodotto di investimento: rischi, scenari e costi. Va consegnato prima della firma.'],
  reclamo: ['Reclamo', 'La contestazione scritta mandata a una banca, a un\'assicurazione o a un fornitore. È il primo passo obbligato: senza, non si può ricorrere a un arbitro.'],
  abf: ['ABF', 'Arbitro Bancario Finanziario: decide le controversie con banche e finanziarie su conti, pagamenti e prestiti. Il ricorso costa 20 € e non serve un avvocato.'],
  acf: ['ACF', 'Arbitro per le Controversie Finanziarie, presso la Consob: decide le controversie sugli investimenti. Il ricorso è gratuito.'],
  'arbitro assicurativo': ['Arbitro Assicurativo', 'Organismo presso l\'IVASS che decide le controversie con le compagnie di assicurazione. È attivo dal 15 gennaio 2026 e il ricorso costa 20 €.'],
  // ---- gli strumenti ----
  azioni: ['Azioni', 'Quote di proprietà di un\'azienda. Rendono con i dividendi e con l\'aumento del prezzo, ma niente è garantito.'],
  dividendo: ['Dividendo', 'La parte di utile che un\'azienda distribuisce ai suoi soci, cioè a chi possiede le azioni.'],
  obbligazioni: ['Obbligazioni', 'Prestiti fatti a un\'azienda o a uno Stato. In cambio ricevi interessi a scadenze fisse, le cedole, e il rimborso del capitale alla scadenza.'],
  cedola: ['Cedola', 'L\'interesse che un\'obbligazione paga a scadenze fisse, per esempio una volta l\'anno.'],
  rimborso: ['Rimborso', 'La restituzione del capitale prestato, alla scadenza dell\'obbligazione.'],
  'fondo comune': ['Fondo comune', 'Uno strumento che raccoglie i soldi di tanti risparmiatori e li investe in molti titoli insieme. Chi partecipa possiede quote del fondo.'],
  quote: ['Quote', 'Le parti uguali in cui è diviso un fondo. Chi investe in un fondo compra quote, e il valore di ogni quota cambia nel tempo.'],
  etf: ['ETF', 'Un fondo che si compra e si vende in borsa come un\'azione. Di solito replica un indice, cioè un paniere di titoli scelto con una regola fissa, e costa poco.'],
  // ---- rischio, tempo e costi ----
  rischio: ['Rischio', 'La possibilità che il risultato sia diverso da quello atteso, in meglio o in peggio. Più è alto, più i risultati possono allontanarsi dalla media.'],
  diversificare: ['Diversificare', 'Dividere i soldi tra tanti investimenti diversi, così il guaio di uno solo pesa poco sul totale.'],
  'orizzonte temporale': ['Orizzonte temporale', 'Il tempo che passa prima che i soldi investiti ti servano. Più è lungo, più oscillazioni puoi sopportare.'],
  lordo: ['Lordo', 'Prima di togliere costi e tasse.'],
  netto: ['Netto', 'Quello che resta dopo aver tolto costi e tasse.'],
  // ---- investire passo passo ----
  pic: ['PIC', 'Piano di investimento del capitale: investi una somma in una volta sola.'],
  pac: ['PAC', 'Piano di accumulo del capitale: investi una cifra fissa a scadenze regolari, di solito ogni mese.'],
  'prezzo medio di carico': ['Prezzo medio di carico', 'Quanto ti è costata in media ogni quota o azione: il totale versato diviso il numero di quote che possiedi. È il tuo punto di pareggio.'],
  'asset allocation': ['Asset allocation', 'Come dividi i tuoi soldi tra tipi diversi di investimento, per esempio quanta parte in azioni e quanta in obbligazioni.'],
  ribilanciare: ['Ribilanciare', 'Riportare il portafoglio alla divisione che avevi scelto, vendendo un po\' di quello che è salito e comprando quello che è rimasto indietro.'],
  // ---- la testa dell'investitore ----
  'avversione alle perdite': ['Avversione alle perdite', 'La tendenza a soffrire per una perdita più di quanto si gode per un guadagno della stessa misura: circa il doppio.'],
  fomo: ['FOMO', 'Dall\'inglese fear of missing out: la paura di restare fuori da un guadagno che gli altri stanno facendo.'],
  'effetto gregge': ['Effetto gregge', 'La tendenza a fare una cosa perché la fanno tutti, senza chiedersi se ha senso.'],
  bolla: ['Bolla', 'Una fase in cui i prezzi salgono molto più del valore reale di quello che si compra, spinti dall\'entusiasmo. Finisce con un calo brusco.'],
  'eccesso di fiducia': ['Eccesso di fiducia', 'La tendenza a credersi più bravi o più informati della media. Negli investimenti porta a rischiare troppo e a comprare e vendere troppo spesso.'],
  commissione: ['Commissione', 'Il compenso che paghi a un intermediario per un servizio, per esempio a ogni acquisto o vendita di titoli.'],
  // ---- leggere un'azienda ----
  'stato patrimoniale': ['Stato patrimoniale', 'Il documento che fotografa un\'azienda in un giorno preciso: che cosa possiede, che cosa deve ad altri e che cosa resta ai soci.'],
  'attività': ['Attività', 'Quello che un\'azienda possiede: cassa, magazzino, impianti, crediti verso i clienti.'],
  'passività': ['Passività', 'Quello che un\'azienda deve ad altri: debiti con banche, fornitori, fisco.'],
  'patrimonio netto': ['Patrimonio netto', 'Quello che resta ai soci di un\'azienda una volta pagati tutti i debiti: attività meno passività.'],
  'conto economico': ['Conto economico', 'Il documento che racconta un periodo, di solito un anno: quanto l\'azienda ha incassato, quanto ha speso e quanto le è rimasto.'],
  ricavi: ['Ricavi', 'Quello che un\'azienda incassa vendendo i suoi prodotti o servizi.'],
  costi: ['Costi', 'Quello che si spende per ottenere qualcosa. Per un\'azienda sono materie prime, stipendi, affitti; per chi investe sono commissioni e spese di gestione.'],
  utile: ['Utile', 'Quello che resta a un\'azienda dopo aver tolto i costi dai ricavi.'],
  'margine lordo': ['Margine lordo', 'I ricavi meno il costo dei prodotti venduti. Dice quanto resta prima di pagare stipendi, affitti e le altre spese di struttura.'],
  'risultato operativo': ['Risultato operativo', 'Quello che l\'azienda guadagna dalla sua attività, prima di pagare interessi e imposte.'],
  'utile netto': ['Utile netto', 'Quello che resta all\'azienda dopo aver tolto tutto: costi, interessi e imposte.'],
  'margine netto': ['Margine netto', 'L\'utile netto diviso i ricavi: quanti centesimi restano all\'azienda per ogni euro venduto.'],
  competenza: ['Competenza', 'La regola per cui ricavi e costi si registrano quando nascono, non quando i soldi entrano o escono.'],
  ammortamento: ['Ammortamento', 'La quota del costo di un bene che dura più anni, come un macchinario, contata in ogni anno in cui viene usato.'],
  'rendiconto finanziario': ['Rendiconto finanziario', 'Il documento che mostra i movimenti di cassa veri di un\'azienda: i soldi entrati e quelli usciti.'],
  'p/e': ['P/E', 'Il rapporto tra il prezzo di un\'azione e l\'utile per azione: quanti euro paghi per ogni euro di utile annuo.'],
  // ---- l'economia intorno ----
  'banca centrale': ['Banca centrale', 'L\'istituzione che gestisce la moneta di un Paese o di un\'area, come la BCE per l\'euro. Decide i tassi di riferimento per tenere stabili i prezzi.'],
  'tassi di riferimento': ['Tassi di riferimento', 'I tassi decisi dalla banca centrale. Da questi dipendono, a cascata, i tassi di mutui, prestiti e conti deposito.'],
  'tasso di cambio': ['Tasso di cambio', 'Il prezzo di una moneta espresso in un\'altra. Se il cambio euro/dollaro è 1,10, con 1 € compri 1,10 $.'],
  'rischio di cambio': ['Rischio di cambio', 'Il rischio di guadagnare o perdere perché cambia il valore della moneta in cui hai investito.'],
  pil: ['PIL', 'Prodotto interno lordo: il valore di tutti i beni e i servizi prodotti in un Paese in un anno. È il termometro dell\'economia.'],
  recessione: ['Recessione', 'Una fase in cui l\'economia si restringe. La regola pratica: il PIL scende per due trimestri consecutivi.'],
  // Notizie
  'indice di borsa': ['Indice di borsa', 'Un numero che riassume l\'andamento di un gruppo di azioni. Se l\'indice sale, in media quelle azioni sono salite.'],
  'inflazione di fondo': ['Inflazione di fondo', 'L\'inflazione calcolata lasciando fuori le voci che cambiano prezzo più in fretta, come energia e alimentari. Mostra la tendenza di fondo dei prezzi.'],
  pun: ['PUN', 'Prezzo unico nazionale: il prezzo all\'ingrosso dell\'elettricità in Italia. Molte offerte della luce a prezzo variabile lo seguono.'],
  megawattora: ['Megawattora', 'Mille chilowattora. Una famiglia consuma in media tra 2 e 3 megawattora di elettricità in un anno.'],
  fed: ['Fed', 'La Federal Reserve, la banca centrale degli Stati Uniti. Decide i tassi di interesse del dollaro.'],
  'wall street': ['Wall Street', 'La via di New York dove ha sede la Borsa. Per estensione indica il mercato azionario americano.'],
  // ---- azioni: cos'è un pezzo di azienda? ----
  'società per azioni': ['Società per azioni', 'Un\'azienda la cui proprietà è divisa in parti uguali, le azioni. Per i suoi debiti risponde solo lei, con quello che possiede.'],
  socio: ['Socio', 'Chi possiede azioni di un\'azienda: si dice anche azionista. Ha diritto al voto e alla sua parte di quello che resta dopo aver pagato tutti gli altri.'],
  'responsabilità limitata': ['Responsabilità limitata', 'La regola per cui un socio può perdere al massimo quello che ha pagato per le sue azioni: i debiti dell\'azienda non diventano suoi.'],
  'responsabilità illimitata': ['Responsabilità illimitata', 'Quando i soci rispondono dei debiti dell\'azienda con tutto quello che possiedono. Nelle società per azioni non vale più.'],
  assemblea: ['Assemblea', 'La riunione dei soci di un\'azienda. Approva i conti, sceglie chi la guida e decide se distribuire un dividendo. Di norma, un\'azione vale un voto.'],
  'azioni ordinarie': ['Azioni ordinarie', 'Le azioni di base: un voto ciascuna, il dividendo quando l\'assemblea lo decide, ultime a essere pagate se l\'azienda chiude.'],
  'azioni di risparmio': ['Azioni di risparmio', 'Azioni italiane senza diritto di voto, che in cambio ricevono un dividendo più alto di quello delle ordinarie. Le possono emettere solo le società quotate.'],
  quotazione: ['Quotazione', 'La prima vendita al pubblico delle azioni di un\'azienda. Da quel giorno le azioni si scambiano in Borsa. In inglese: IPO.'],
  prospetto: ['Prospetto', 'Il documento che un\'azienda deve pubblicare per vendere azioni al pubblico: conti, rischi e uso dei soldi raccolti. Lo approva l\'autorità che vigila sui mercati.'],
  'prezzo di collocamento': ['Prezzo di collocamento', 'Il prezzo a cui le azioni vengono vendute alla quotazione, prima che comincino gli scambi in Borsa.'],
  'mercato primario': ['Mercato primario', 'Dove un\'azienda vende azioni nuove e incassa: alla quotazione o con un aumento di capitale.'],
  'mercato secondario': ['Mercato secondario', 'Dove gli investitori si scambiano azioni che esistono già. L\'azienda non incassa niente da questi scambi.'],
  'aumento di capitale': ['Aumento di capitale', 'Quando un\'azienda vende azioni nuove per raccogliere altri soldi dai soci.'],
  'diritto di opzione': ['Diritto di opzione', 'La precedenza dei vecchi soci nel comprare le azioni nuove, in proporzione a quelle che hanno: serve a non farsi restringere la fetta.'],
  'collocamento privato': ['Collocamento privato', 'La vendita di azioni nuove a pochi grandi investitori, senza offrirle a tutti. È veloce, ma diluisce gli altri soci.'],
  'venture capital': ['Venture capital', 'Fondi che comprano quote di aziende giovani e non quotate, spesso ancora in perdita, puntando sulla loro crescita.'],
  'private equity': ['Private equity', 'Fondi che comprano quote di aziende mature e non quotate, per rivenderle dopo alcuni anni.'],
  'doppia quotazione': ['Doppia quotazione', 'Quando le azioni della stessa azienda si scambiano in due Borse, spesso in due monete diverse.'],
  adr: ['ADR', 'Certificato scambiato negli Stati Uniti, in dollari, che rappresenta azioni di un\'azienda straniera tenute in custodia da una banca.'],
  'rendimento totale': ['Rendimento totale', 'Quanto ha reso un\'azione contando tutto: il dividendo incassato più la variazione del prezzo, in percentuale del prezzo pagato.'],
  // ---- azioni: come la compro? ----
  intermediario: ['Intermediario', 'La banca o la società autorizzata che porta i tuoi ordini in Borsa e tiene il tuo conto titoli. In inglese: broker.'],
  'conto titoli': ['Conto titoli', 'Il conto, presso un intermediario, dove sono registrati a tuo nome azioni, obbligazioni e fondi.'],
  'controparte centrale': ['Controparte centrale', 'La società che, appena uno scambio è concluso, si mette in mezzo tra chi compra e chi vende e garantisce che arrivi in fondo anche se uno dei due non mantiene. Si chiama anche cassa di compensazione.'],
  'depositario centrale': ['Depositario centrale', 'Il registro centrale dei titoli. Le azioni sono scritture in questo registro, a nome degli intermediari, che a loro volta le registrano a nome dei clienti.'],
  regolamento: ['Regolamento', 'Lo scambio vero tra soldi e titoli, che completa una compravendita. Arriva qualche giorno lavorativo dopo l\'accordo sul prezzo: in Europa due, uno dall\'11 ottobre 2027.'],
  garanzie: ['Garanzie', 'In Borsa: soldi o titoli che un intermediario deposita presso la controparte centrale per coprire gli scambi non ancora regolati. Si chiamano anche margini.'],
  'libro degli ordini': ['Libro degli ordini', 'L\'elenco, aggiornato ogni istante, di tutti gli ordini di acquisto e di vendita in attesa su un titolo, in ordine di prezzo.'],
  denaro: ['Denaro', 'In Borsa: il prezzo più alto a cui qualcuno è disposto a comprare in questo momento. Chi vuole vendere subito incassa quello. In inglese: bid.'],
  lettera: ['Lettera', 'In Borsa: il prezzo più basso a cui qualcuno è disposto a vendere in questo momento. Chi vuole comprare subito paga quello. In inglese: ask.'],
  'differenza denaro-lettera': ['Differenza denaro-lettera', 'La distanza tra la lettera e il denaro. È un costo per chi scambia subito: compra un po\' sopra il prezzo di mezzo, vende un po\' sotto. Quasi tutti la chiamano spread.'],
  liquida: ['Azione liquida', 'Un\'azione che si compra e si vende facilmente: molti ordini in attesa, differenza denaro-lettera stretta.'],
  'profondità': ['Profondità', 'Quante azioni sono in attesa nel libro degli ordini a ogni livello di prezzo. Più il libro è profondo, meno un ordine grande sposta il prezzo.'],
  'a mercato': ['Ordine a mercato', 'Un ordine senza prezzo: compra o vende subito, al prezzo che trova. Sicura è l\'esecuzione, non il prezzo.'],
  'con limite': ['Ordine con limite', 'Un ordine con un prezzo massimo, se compri, o minimo, se vendi. Sicuro è il prezzo, non l\'esecuzione.'],
  'ordine stop': ['Ordine stop', 'Un ordine che resta spento finché il prezzo non tocca un livello scelto. A quel punto diventa un ordine a mercato: non garantisce il prezzo a cui vende.'],
  'stop con limite': ['Stop con limite', 'Uno stop che, quando si accende, diventa un ordine con limite invece che a mercato: non vende sotto il limite, ma può non vendere affatto.'],
  'salto di prezzo': ['Salto di prezzo', 'Quando il prezzo passa da un livello a un altro senza scambi in mezzo, di solito dopo una notizia arrivata a Borsa chiusa. In inglese: gap.'],
  'validità': ['Validità', 'Per quanto tempo un ordine resta in attesa prima di essere cancellato: di solito solo per oggi, oppure fino a una data.'],
  asta: ['Asta', 'In Borsa: per un certo tempo si raccolgono gli ordini, poi tutti gli scambi possibili avvengono insieme, a un prezzo solo: quello a cui passano di mano più azioni.'],
  'asta di apertura': ['Asta di apertura', 'L\'asta da cui nasce il primo prezzo del giorno. Può essere lontano dalla chiusura del giorno prima.'],
  'negoziazione continua': ['Negoziazione continua', 'La fase della giornata di Borsa in cui ogni ordine viene eseguito appena trova un ordine opposto che lo accetta.'],
  'prezzo di chiusura': ['Prezzo di chiusura', 'Il prezzo ufficiale di fine giornata: nasce dall\'asta di chiusura, ed è quello su cui i fondi calcolano il proprio valore.'],
  'market maker': ['Market maker', 'Un intermediario che espone sempre un prezzo a cui compra e uno a cui vende, e scambia con i propri soldi. Guadagna dalla differenza tra i due. Si dice anche dealer.'],
  'abuso di informazioni privilegiate': ['Abuso di informazioni privilegiate', 'Comprare o vendere usando una notizia precisa, non pubblica e capace di muovere il prezzo, oppure passarla ad altri. È vietato, e in Italia è un reato. In inglese: insider trading.'],
  consob: ['Consob', 'L\'autorità italiana che vigila su mercati, società quotate e intermediari: controlla che siano trasparenti e corretti. Non dice se un investimento conviene.'],
  stacco: ['Stacco del dividendo', 'Il giorno da cui chi compra un\'azione non riceve più il dividendo appena deciso. Quel giorno il prezzo parte più basso, più o meno dell\'importo.'],
  'record date': ['Record date', 'Il giorno in cui si fotografa chi è socio. Per il dividendo è di norma il giorno lavorativo dopo lo stacco; per votare in assemblea, il settimo giorno di Borsa prima.'],
  // ---- azioni: posso battere il mercato? ----
  'mercato efficiente': ['Mercato efficiente', 'Un mercato in cui i prezzi contengono già quello che si sa. Nel grado debole i prezzi passati, nel semi-forte tutto ciò che è pubblico, nel forte anche ciò che è riservato.'],
  'fondo attivo': ['Fondo attivo', 'Un fondo con un gestore che sceglie i titoli per battere un indice. Costa più di un fondo che segue l\'indice, e deve batterlo di più dei suoi costi solo per pareggiare.'],
  'effetto gennaio': ['Effetto gennaio', 'Un\'anomalia studiata negli anni Ottanta: gran parte del guadagno in più delle aziende piccole arrivava a gennaio, soprattutto nei primi giorni.'],
  momentum: ['Momentum', 'Un\'anomalia: le azioni salite di più negli ultimi mesi tendono a salire ancora per qualche mese, quelle scese a scendere.'],
  'effetto disposizione': ['Effetto disposizione', 'L\'abitudine di vendere in fretta le azioni in guadagno e tenere quelle in perdita, sperando che tornino su.'],
  'analisi tecnica': ['Analisi tecnica', 'Lo studio dei grafici dei prezzi e degli scambi passati, con tendenze, supporti, figure, medie mobili e indicatori, per cercare di prevedere i prezzi futuri.'],
  'media mobile': ['Media mobile', 'La media dei prezzi degli ultimi giorni, per esempio 50 o 200, rifatta ogni giorno: il prezzo più vecchio esce dal conto ed entra il nuovo.'],
  // ---- azioni: a leva e al ribasso ----
  'posizione lunga': ['Posizione lunga', 'Avere comprato un\'azione e tenerla: si guadagna se il prezzo sale. Al massimo si perde quello che si è pagato.'],
  'posizione corta': ['Posizione corta', 'Avere venduto azioni prese in prestito, da ricomprare più avanti: si guadagna se il prezzo scende. La perdita non ha un limite.'],
  'vendita allo scoperto': ['Vendita allo scoperto', 'Vendere azioni prese in prestito, per ricomprarle più tardi e restituirle. Chi lo fa scommette sul ribasso, e intanto paga una commissione e i dividendi a chi le ha prestate.'],
  'prestito titoli': ['Prestito titoli', 'Il contratto con cui chi possiede azioni le presta a un altro, in cambio di una commissione e di garanzie. Chi le riceve deve restituirle, e versa i dividendi pagati nel frattempo.'],
  'a margine': ['A margine', 'Comprare a margine vuol dire comprare azioni in parte con soldi prestati dall\'intermediario, che le tiene in garanzia.'],
  'margine iniziale': ['Margine iniziale', 'Quando si compra a margine, la parte del prezzo da pagare con soldi propri. Negli Stati Uniti la legge chiede almeno il 50%.'],
  'margine di mantenimento': ['Margine di mantenimento', 'Quando si compra a margine, la parte del valore delle azioni che i soldi propri devono coprire sempre. Sotto quella soglia arriva il richiamo di margine.'],
  'richiamo di margine': ['Richiamo di margine', 'La richiesta dell\'intermediario di versare altri soldi quando quelli propri scendono sotto il margine di mantenimento. Se non si versa, può vendere le azioni anche senza chiedere.'],
  cfd: ['CFD', 'Contratto per differenza: fa guadagnare o perdere sulle variazioni di un prezzo versando solo una parte del valore. In Europa, per chi non è professionista, la leva ha dei limiti.'],
  // ---- azioni: è più forte delle altre? ----
  'vantaggio competitivo': ['Vantaggio competitivo', 'Quello che permette a un\'azienda di guadagnare più dei concorrenti, per anni, perché loro non riescono a copiarlo in fretta: costi più bassi, un marchio, clienti legati, l\'effetto rete, brevetti.'],
  'effetto rete': ['Effetto rete', 'Quando un prodotto vale di più per ognuno man mano che lo usano altre persone, come un social o un sistema di pagamento. Chi è già grande attira ancora di più.'],
  differenziazione: ['Differenziazione', 'La strada di chi fa qualcosa che i clienti considerano diverso, per qualità, design, marchio o servizio, e lo fa pagare di più. L\'altra strada è avere costi più bassi.'],
  rotazione: ['Rotazione delle attività', 'I ricavi divisi per le attività: quanti euro vende l\'azienda in un anno per ogni euro che possiede. Un supermercato ce l\'ha alta, un\'acciaieria bassa.'],
  leva: ['Leva', 'Quanto si investe in tutto rispetto ai soldi propri. Per un\'azienda: le attività divise per il patrimonio netto. Per chi investe: il valore di quello che compra diviso i soldi suoi. Più è alta, più guadagni e perdite si moltiplicano.'],
  // ---- azioni: in che campo gioca? ----
  settori: ['Settori', 'I gruppi in cui si dividono le aziende quotate secondo quello che fanno. La classificazione più usata ne conta undici, dall\'energia all\'immobiliare.'],
  'beni di consumo non essenziali': ['Beni di consumo non essenziali', 'Il settore delle cose che le famiglie comprano quando possono e rimandano quando non possono: auto, vestiti, viaggi, bici.'],
  cicliche: ['Cicliche', 'Aziende le cui vendite seguono l\'economia: salgono quando va bene, scendono quando va male. Auto, case, viaggi, macchinari, banche.'],
  difensive: ['Difensive', 'Aziende che vendono cose di cui si ha bisogno comunque, come cibo, farmaci, luce e acqua: nelle crisi le loro vendite tengono.'],
  "barriere all'ingresso": ['Barriere all\'ingresso', 'Quello che impedisce a nuovi concorrenti di entrare in un settore: brevetti e licenze, grandezza, capitali, marchio, costi per cambiare fornitore.'],
  concentrato: ['Concentrato', 'Un settore in cui poche aziende si dividono quasi tutto il mercato. Con pochi concorrenti la guerra dei prezzi è più rara.'],
  // ---- azioni: cosa fa e come guadagna? ----
  "modello d'impresa": ['Modello d\'impresa', 'Il modo in cui un\'azienda trasforma quello che fa in soldi: chi paga, per che cosa, quante volte, e quanto resta.'],
  'ricavi ricorrenti': ['Ricavi ricorrenti', 'Ricavi che tornano negli anni dagli stessi clienti, senza doverne trovare di nuovi: abbonamenti, ricambi, assistenza, capsule e cartucce.'],
  'margine di contribuzione': ['Margine di contribuzione', 'I ricavi meno i costi variabili. È quello che resta per pagare i costi fissi, e poi per fare utili.'],
  margine: ['Margine', 'Quanto resta ogni 100 € venduti, a un certo punto del conto: tolti i pezzi, tolti anche i costi fissi, o alla fine, come utile.'],
  'margine operativo': ['Margine operativo', 'Il risultato operativo diviso i ricavi: quanto resta dall\'attività ogni 100 € venduti, prima di interessi e imposte.'],
  'costi variabili': ['Costi variabili', 'I costi che salgono e scendono con le vendite: i pezzi, il montaggio, il trasporto di ogni prodotto.'],
  'costi fissi': ['Costi fissi', 'I costi che si pagano comunque, qualunque sia la quantità venduta: stipendi degli impiegati, affitti, pubblicità, ammortamenti.'],
  'leva operativa': ['Leva operativa', 'Quanto il risultato operativo amplifica le vendite: margine di contribuzione diviso risultato operativo. Con una leva di 5, vendite −10% vuol dire risultato −50%.'],
  'punto di pareggio': ['Punto di pareggio', 'La quantità da vendere perché il margine di contribuzione paghi esattamente i costi fissi: costi fissi diviso quello che resta su ogni pezzo. Sotto si perde, sopra si guadagna.'],
  scenari: ['Scenari', 'Più versioni di una previsione, ognuna con le sue ipotesi: un caso difficile, uno normale, uno buono. Insieme danno una forbice invece di un numero solo.'],
  // ---- azioni: come misuro com'è andata? ----
  'indice di prezzo': ['Indice di prezzo', 'Un indice di Borsa che segue solo i prezzi delle azioni e lascia fuori i dividendi: il giorno in cui un\'azione stacca il dividendo, l\'indice scende con lei. Sono di prezzo il FTSE MIB e l\'S&P 500 che si citano di solito.'],
  'indice a rendimento totale': ['Indice a rendimento totale', 'La versione di un indice che fa come se ogni dividendo venisse subito reinvestito nelle stesse azioni. Dice quanto avrebbe avuto chi teneva tutte le azioni dell\'indice, prima di costi e imposte.'],
  'per capitalizzazione': ['Per capitalizzazione', 'Un modo di pesare le aziende di un indice: ognuna conta quanto vale in Borsa, quindi le più grandi contano di più. Quasi sempre si conta solo il flottante.'],
  'pesi uguali': ['Pesi uguali', 'Un modo di pesare le aziende di un indice: ognuna conta allo stesso modo, piccola o grande. Ogni tanto l\'indice va rimesso in pari, perché i prezzi cambiano i pesi.'],
  'pesato sul prezzo': ['Pesato sul prezzo', 'Un indice in cui conta il prezzo di una singola azione, non quanto vale l\'azienda. È il caso del Dow Jones: un\'azione da 500 dollari pesa dieci volte una da 50.'],
  revisione: ['Revisione', 'Il controllo periodico in cui chi calcola un indice decide, secondo le sue regole, chi entra e chi esce. Il FTSE MIB si rivede ogni tre mesi.'],
  ribilanciamento: ['Ribilanciamento', 'Rimettere i pesi di un indice o di un portafoglio come stabilito: si vende un po\' di quello che è salito e si compra un po\' di quello che è sceso.'],
  paragone: ['Paragone (benchmark)', 'Il rendimento di tutto il mercato in cui hai scelto: quello che avresti avuto senza scegliere. Per essere onesto deve avere lo stesso mercato, le stesse dimensioni, i dividendi e la stessa moneta.'],
  // ---- azioni: cosa mi spetta da socio? ----
  'dividendo straordinario': ['Dividendo straordinario', 'Un dividendo pagato una volta sola, quando l\'azienda ha cassa in più. Non si ripete: non va contato nel rendimento degli anni dopo.'],
  acconto: ['Acconto sul dividendo', 'Una parte del dividendo pagata durante l\'anno, prima che i conti siano approvati. Il resto, il saldo, arriva dopo.'],
  'dividendo in azioni': ['Dividendo in azioni', 'Un dividendo pagato con azioni nuove invece che con soldi. Ricevi più azioni, ma ognuna vale un po\' meno.'],
  riacquisto: ['Riacquisto di azioni', 'Quando un\'azienda usa la sua cassa per ricomprare in Borsa le proprie azioni. Chi vende incassa; chi resta ha una fetta più grande della stessa azienda.'],
  'azioni gratuite': ['Azioni gratuite', 'Azioni nuove date ai soci senza pagare, in proporzione a quelle che hanno. Come un frazionamento: più azioni, ognuna con un prezzo più basso.'],
  resti: ['Resti', 'Le azioni che avanzano in un raggruppamento perché non bastano a farne una nuova. Di solito vengono vendute, e chi le aveva riceve i soldi.'],
  'prezzo teorico': ['Prezzo teorico', 'Il prezzo che un\'azione dovrebbe avere dopo un aumento di capitale con sconto: il valore delle azioni vecchie più i soldi nuovi, diviso tutte le azioni.'],
  delega: ['Delega', 'In assemblea: l\'incarico a un\'altra persona di votare al posto tuo, con le tue istruzioni.'],
  // ---- azioni: costa tanto o poco? ----
  'valore intrinseco': ['Valore intrinseco', 'Quanto vale davvero un\'azione, per quello che l\'azienda darà ai soci nel tempo. Non si legge da nessuna parte: si stima, e stime diverse danno cifre diverse.'],
  sottovalutata: ['Sottovalutata', 'Si dice di un\'azione che costa meno del valore che le è stato stimato.'],
  sopravvalutata: ['Sopravvalutata', 'Si dice di un\'azione che costa più del valore che le è stato stimato.'],
  'margine di sicurezza': ['Margine di sicurezza', 'La distanza tra il valore stimato e il prezzo che paghi, in percentuale del valore stimato. È un cuscinetto contro gli errori della stima.'],
  'valore di liquidazione': ['Valore di liquidazione', 'Quello che resterebbe ai soci se l\'azienda chiudesse, vendesse tutto quello che ha e pagasse tutti i debiti.'],
  'premio di controllo': ['Premio di controllo', 'Quanto in più del prezzo di Borsa paga chi compra un\'intera azienda: insieme alle azioni compra il potere di decidere.'],
  frazionamento: ['Frazionamento', 'Dividere ogni azione in più azioni più piccole. Il numero di azioni sale, il prezzo di ognuna scende e il valore dell\'azienda non cambia.'],
  'large cap': ['Large cap', 'Le aziende quotate con la capitalizzazione più grande. Le soglie cambiano da una Borsa all\'altra.'],
  'mid cap': ['Mid cap', 'Le aziende quotate di capitalizzazione media, tra le grandi e le piccole.'],
  'small cap': ['Small cap', 'Le aziende quotate con una capitalizzazione piccola. Possono crescere in fretta, ma i loro prezzi oscillano di più.'],
  flottante: ['Flottante', 'La parte delle azioni di un\'azienda che circola davvero in Borsa, senza contare quelle tenute ferme da fondatori, famiglie o Stato.'],
  'utile per azione': ['Utile per azione (EPS)', 'L\'utile netto dell\'anno diviso il numero di azioni: quanto utile spetta a ogni azione.'],
  'rendimento degli utili': ['Rendimento degli utili', 'L\'utile per azione diviso il prezzo, in percentuale. È il P/E capovolto.'],
  'valore contabile': ['Valore contabile', 'Il patrimonio netto così come è scritto nei conti: attività meno passività. In inglese book value.'],
  'valore contabile per azione': ['Valore contabile per azione (BVPS)', 'Il patrimonio netto scritto nei conti diviso il numero di azioni.'],
  'p/b': ['P/B', 'Il rapporto tra il prezzo di un\'azione e il valore contabile per azione: quanti euro paghi per ogni euro di patrimonio scritto nei conti.'],
  roe: ['ROE', 'L\'utile netto diviso il patrimonio netto: quanti euro di utile produce in un anno ogni 100 € di patrimonio.'],
  'p/s': ['P/S', 'Il rapporto tra la capitalizzazione e i ricavi di un anno: quanto paghi per ogni euro di vendite.'],
  'valore d\'impresa': ['Valore d\'impresa (EV)', 'Capitalizzazione più debiti finanziari meno cassa: quello che costa comprare tutta l\'attività, debiti compresi.'],
  'debiti finanziari': ['Debiti finanziari', 'I debiti su cui un\'azienda paga interessi: prestiti delle banche e obbligazioni. Non comprendono le fatture da pagare ai fornitori.'],
  'debito netto': ['Debito netto', 'I debiti finanziari meno la cassa. In Italia si chiama spesso posizione finanziaria netta.'],
  'ev/ebitda': ['EV/EBITDA', 'Il valore d\'impresa diviso l\'EBITDA, cioè il risultato operativo a cui si riaggiungono gli ammortamenti.'],
  multipli: ['Multipli', 'I rapporti tra un prezzo e una misura dell\'azienda, come P/E, P/B, P/S o valore d\'impresa diviso risultato operativo. Servono a confrontare aziende di dimensioni diverse.'],
  // ---- valutare un'azione, seconda stesura: valori, diluizione, cassa, simili, dividendi scontati, metodo patrimoniale ----
  'prezzo giusto': ['Prezzo giusto', 'Un prezzo vicino al valore stimato: chi compra non paga né troppo né troppo poco, e può aspettarsi proprio il rendimento che chiede.'],
  'valore in continuità': ['Valore in continuità', 'Il valore di un\'azienda che continua a lavorare: dipende dagli utili che produrrà, non da quanto si ricaverebbe vendendo i suoi beni.'],
  'valore equo': ['Valore equo', 'Il prezzo su cui si accorderebbero un compratore e un venditore informati, nessuno dei due costretto a concludere. In inglese fair value.'],
  'valore d\'investimento': ['Valore d\'investimento', 'Quanto vale un\'azienda per un compratore preciso, contando i vantaggi che solo lui può ottenere.'],
  sinergie: ['Sinergie', 'I risparmi o i guadagni in più che nascono quando due aziende si uniscono: per esempio una sola rete di negozi al posto di due.'],
  raggruppamento: ['Raggruppamento', 'Il contrario del frazionamento: più azioni vecchie diventano una sola azione nuova, che costa di più. Il valore dell\'azienda non cambia.'],
  'azioni in circolazione': ['Azioni in circolazione', 'Le azioni emesse da un\'azienda, meno quelle che ha ricomprato e tiene per sé. Sono quelle che contano per la capitalizzazione e per l\'utile per azione.'],
  'azioni proprie': ['Azioni proprie', 'Le azioni che un\'azienda ha ricomprato e tiene per sé. Non votano e non ricevono dividendi.'],
  diluizione: ['Diluizione', 'Quando nascono azioni nuove, lo stesso utile si divide tra più azioni e a ognuna ne spetta una fetta più piccola. Chi non compra le azioni nuove vede restringersi la sua parte dell\'azienda.'],
  'azioni privilegiate': ['Azioni privilegiate', 'Azioni che ricevono il dividendo prima di quelle ordinarie, di solito in misura fissa. In cambio, di norma, non danno diritto di voto.'],
  opzioni: ['Opzioni', 'Qui: il diritto, dato per esempio ai dirigenti, di comprare azioni dell\'azienda a un prezzo fissato in partenza. Se viene usato, nascono azioni nuove.'],
  'obbligazioni convertibili': ['Obbligazioni convertibili', 'Obbligazioni che chi le possiede può scambiare con azioni dell\'azienda, a condizioni fissate in partenza.'],
  'utile per azione base': ['Utile per azione base', 'L\'utile dei soci ordinari diviso il numero medio di azioni in circolazione nell\'anno.'],
  'utile per azione diluito': ['Utile per azione diluito', 'L\'utile per azione calcolato come se opzioni e obbligazioni convertibili fossero già diventate azioni. Non è mai più alto di quello base.'],
  'p/e passato': ['P/E passato', 'Il P/E calcolato con l\'utile degli ultimi dodici mesi. In inglese trailing P/E.'],
  'p/e atteso': ['P/E atteso', 'Il P/E calcolato con l\'utile previsto per i prossimi dodici mesi. In inglese forward P/E.'],
  'flusso di cassa operativo': ['Flusso di cassa operativo', 'La cassa prodotta in un anno dall\'attività di tutti i giorni: utile netto più ammortamenti, meno i soldi rimasti fermi in più in magazzino e crediti.'],
  'p/cf': ['P/CF', 'Il rapporto tra la capitalizzazione e il flusso di cassa di un anno: quanto paghi per ogni euro di cassa prodotta.'],
  'flusso di cassa per i soci': ['Flusso di cassa per i soci (FCFE)', 'La cassa che resta ai soci dopo gli investimenti: flusso di cassa operativo, meno investimenti, più debiti nuovi.'],
  'rendimento del dividendo': ['Rendimento del dividendo', 'Il dividendo di un anno diviso il prezzo dell\'azione, in percentuale.'],
  'legge del prezzo unico': ['Legge del prezzo unico', 'L\'idea che due cose uguali debbano costare uguale. Se i prezzi sono diversi, o uno è sbagliato o le due cose non sono davvero uguali.'],
  'metodo dei simili': ['Metodo dei simili', 'Stimare il valore di un\'azienda applicandole il multiplo tipico di aziende che le assomigliano.'],
  mediana: ['Mediana', 'Il valore che sta nel mezzo quando metti i numeri in fila. A differenza della media, non si fa trascinare dai casi estremi.'],
  'quote di terzi': ['Quote di terzi', 'La parte di una società controllata che appartiene ad altri soci. Nel valore d\'impresa di un gruppo si aggiunge.'],
  ebitda: ['EBITDA', 'Il risultato operativo a cui si riaggiungono ammortamenti e svalutazioni. In italiano margine operativo lordo.'],
  'ev/ebit': ['EV/EBIT', 'Il valore d\'impresa diviso il risultato operativo.'],
  scontare: ['Scontare', 'Riportare a oggi una cifra futura: la si divide per uno più il rendimento, una volta per ogni anno che manca.'],
  'valore attuale': ['Valore attuale', 'Quanto vale oggi una cifra che arriverà in futuro.'],
  'rendimento richiesto': ['Rendimento richiesto', 'Il rendimento che un investitore chiede per mettere i suoi soldi in un\'azione: quello di un investimento senza rischio, più un premio per il rischio.'],
  'premio per il rischio': ['Premio per il rischio', 'Il rendimento in più, rispetto a un investimento senza rischio, che si chiede per accettare un rischio.'],
  'modello dei dividendi scontati': ['Modello dei dividendi scontati', 'Stima il valore di un\'azione come somma di tutti i dividendi che pagherà, riportati a oggi.'],
  'rendita perpetua': ['Rendita perpetua', 'Una serie di pagamenti uguali che non finisce mai. Vale il pagamento diviso il rendimento richiesto.'],
  'modello di gordon': ['Modello di Gordon', 'Il valore di un\'azione il cui dividendo cresce per sempre allo stesso ritmo: dividendo del prossimo anno diviso la differenza tra rendimento richiesto e crescita.'],
  'utili trattenuti': ['Utili trattenuti', 'La parte di utile che non viene distribuita ai soci e resta in azienda.'],
  payout: ['Payout', 'La quota di utile che un\'azienda distribuisce ai soci come dividendo.'],
  'quota trattenuta': ['Quota trattenuta', 'La quota di utile che resta in azienda: uno meno il payout.'],
  'crescita sostenibile': ['Crescita sostenibile', 'La crescita che un\'azienda può finanziare con i soli utili trattenuti: quota trattenuta per ROE.'],
  'p/e giusto': ['P/E giusto', 'Il P/E atteso che un\'azienda merita per quanto distribuisce, quanto cresce e quanto rischia: payout diviso la differenza tra rendimento richiesto e crescita.'],
  'valore finale': ['Valore finale', 'In un modello a due fasi, il prezzo stimato dell\'azione alla fine della prima fase: racchiude tutti i dividendi successivi.'],
  'metodo patrimoniale': ['Metodo patrimoniale', 'Stima il valore per i soci come attività al valore di oggi meno tutti i debiti.'],
  avviamento: ['Avviamento', 'Quello che un\'azienda in funzione vale in più della somma dei suoi beni: organizzazione, clienti, saper fare.'],
  holding: ['Holding', 'Una società che possiede soprattutto quote di altre società.'],
  nav: ['NAV', 'Il valore netto di quello che una società possiede: attività al valore di oggi meno debiti. In inglese net asset value.']
};
const GLOSS_ALIAS = { ordinarie: 'azioni ordinarie', azionista: 'socio', quotarsi: 'quotazione',
  efficiente: 'mercato efficiente', 'mercati efficienti': 'mercato efficiente', attivo: 'fondo attivo', 'fondi attivi': 'fondo attivo', 'medie mobili': 'media mobile',
  'posizioni lunghe': 'posizione lunga', 'posizioni corte': 'posizione corta', 'vendere allo scoperto': 'vendita allo scoperto', 'vendite allo scoperto': 'vendita allo scoperto',
  'prestito di titoli': 'prestito titoli', 'comprare a margine': 'a margine', 'richiami di margine': 'richiamo di margine',
  'vantaggi competitivi': 'vantaggio competitivo', 'rotazione delle attività': 'rotazione', 'leva finanziaria': 'leva',
  settore: 'settori', ciclica: 'cicliche', difensiva: 'difensive', concentrazione: 'concentrato', 'barriera all\'ingresso': "barriere all'ingresso",
  'costo variabile': 'costi variabili', 'costo fisso': 'costi fissi', scenario: 'scenari', margini: 'margine', 'ricavo ricorrente': 'ricavi ricorrenti', pareggio: 'punto di pareggio',
  'total return': 'indice a rendimento totale', 'a pesi uguali': 'pesi uguali', 'indici di prezzo': 'indice di prezzo', benchmark: 'paragone', revisioni: 'revisione',
  straordinario: 'dividendo straordinario', 'in azioni': 'dividendo in azioni', riacquisti: 'riacquisto', 'riacquisto di azioni': 'riacquisto', 'acconto sul dividendo': 'acconto', deleghe: 'delega', resto: 'resti', 'azione gratuita': 'azioni gratuite',
  intermediari: 'intermediario', broker: 'intermediario', '1 l\'intermediario': 'intermediario', 'cassa di compensazione': 'controparte centrale', '3 la controparte centrale': 'controparte centrale', '4 il depositario centrale': 'depositario centrale',
  'il regolamento': 'regolamento', margini: 'garanzie', libro: 'libro degli ordini', 'ordine a mercato': 'a mercato', 'ordine con limite': 'con limite', stop: 'ordine stop', gap: 'salto di prezzo', aste: 'asta', 'asta di chiusura': 'asta',
  dealer: 'market maker', 'insider trading': 'abuso di informazioni privilegiate', 'data di stacco': 'stacco', '2 la differenza denaro-lettera': 'differenza denaro-lettera', '1 la commissione': 'commissione',
  indice: 'indice di borsa', interesse: 'interessi', rate: 'rata', fisso: 'tasso fisso', variabile: 'tasso variabile', 'interessi sugli interessi': 'interesse composto', azione: 'azioni', obbligazione: 'obbligazioni',
  rc: 'responsabilità civile', 'prezzo/utili': 'p/e', esclusione: 'esclusioni', quota: 'quote', 'schema di ponzi': 'schema ponzi', investimento: 'investimenti', commissioni: 'commissione', 'spesa fissa': 'spese fisse', 'spesa variabile': 'spese variabili',
  'carta prepagata': 'prepagata', 'carte di credito': 'carta di credito', 'carte di debito': 'carta di debito', 'bonifici istantanei': 'bonifico istantaneo', 'addebiti diretti': 'addebito diretto', 'fondo di garanzia dei depositi': 'fondo di garanzia', deposito: 'depositi', 'istituto di pagamento': 'istituti di pagamento',
  detrazione: 'detrazioni', deduzioni: 'deduzione', scaglioni: 'a scaglioni', contributo: 'contributi', addizionale: 'addizionali',
  compromesso: 'contratto preliminare', 'portabilità': 'surroga', 'portabilità del mutuo': 'surroga', garanti: 'garante', 'fondo di garanzia prima casa': 'fondo prima casa', 'fondo di garanzia per la prima casa': 'fondo prima casa',
  'arbitro bancario finanziario': 'abf', 'arbitro per le controversie finanziarie': 'acf', 'reclamo scritto': 'reclamo', 'furto di identità': 'furto d\'identità', 'unit linked': 'unit-linked', tcm: 'temporanea caso morte', 'polizze rivalutabili': 'polizza rivalutabile', caricamenti: 'caricamento',
  ripartizione: 'a ripartizione', 'sistema a ripartizione': 'a ripartizione', 'fondi pensione': 'fondo pensione', 'fondo negoziale': 'fondi negoziali', 'fondo aperto': 'fondi aperti', 'coefficienti di trasformazione': 'coefficiente di trasformazione', 'previdenza complementare': 'fondo pensione',
  inattivo: 'inattivi', 'avanzo primario': 'saldo primario', 'punto base': 'punti base', 'disavanzo': 'deficit', 'capitalizzazione di mercato': 'capitalizzazione',
  eps: 'utile per azione', ev: 'valore d\'impresa', dividendi: 'dividendo', multiplo: 'multipli', bvps: 'valore contabile per azione', 'enterprise value': 'valore d\'impresa',
  'al prezzo giusto': 'prezzo giusto', 'in continuità': 'valore in continuità', 'il premio per il rischio': 'premio per il rischio', fcfe: 'flusso di cassa per i soci', 'azione privilegiata': 'azioni privilegiate' };
const glossKey = t => { const k = String(t || '').toLowerCase().replace(/[.,;:!?()«»“”]/g, '').replace(/\s+/g, ' ').trim(); return GLOSS_DEF[k] ? k : GLOSS_ALIAS[k] || null; };
const hasTerms = text => (String(text || '').match(/\*\*[^*]+\*\*/g) || []).some(m => glossKey(m.slice(2, -2)));

// ---- La mappa: tutte le materie, sui quattro gradini ----
// MAPPA (dev/ordine/mappa.json, che build.sh mette qui sopra) dice tutto quello che FinLearn insegnerà: cinque categorie, le materie, e per ogni materia
// i suoi corsi, al massimo uno per gradino (Risparmio, Investo, Valuto, Gestisco). Un corso è una fila di capitoli e ogni capitolo è una domanda.
// Quello che c'è già sta nei corsi veri dell'app; MAPPA_APP dice quale corso della mappa è quale corso dell'app:
//   - corso a capitoli (Azioni): il capitolo N della mappa è pronto se nel corso c'è l'unità con num N; gli altri sono «in arrivo»;
//   - corso fatto di unità (le Basi): la mappa dice quali unità del corso vero gli toccano (u); i capitoli sono quelle, con i nomi e l'ordine che hanno lì
//     (così valgono anche in inglese e per paese). Le Basi sulla mappa sono due corsi: «I miei soldi» sul gradino Risparmio, «Prima di investire» su Investo.
// Una materia con un paese (p) si vede solo a chi ha scelto quel paese: «Investire in Italia» non si traduce, si riscrive paese per paese.
// Una materia con una lingua (l) c'è solo in quella: le lezioni nate per l'Italia, in italiano, non compaiono nelle altre versioni finché non sono riscritte.
const MAPPA_APP = { Ba1: 'basi', Ba2: 'basi', Az1: 'azioni' };
const CAT_STILE = { basi: [AZ, Sprout], mercati: [PESCA, TrendingUp], aziende: [MENTA, Briefcase], portafoglio: [LILLA, PieChart], economia: [GIALLO, Scale] };
let MAPPA_MEMO = null;
function mappa() {
  if (MAPPA_MEMO) return MAPPA_MEMO;
  const corsi = {}, mat = [];
  MAPPA.mat.forEach(m => {
    if ((m.p && m.p !== COUNTRY) || (m.l && m.l !== LANG)) return;
    const M = { sig: m.s, nome: m.n, frase: m.f, cat: m.c, color: (CAT_STILE[m.c] || [AZ])[0], corsi: [] };
    m.corsi.forEach((c, k) => {
      const app = courseById(MAPPA_APP[c.k]) || null, C = { code: c.k, g: c.g, title: c.t, fine: c.fine, pre: c.pre, mat: M, num: k + 1, app };
      C.caps = c.u ? (app ? app.units.filter(u => c.u.includes(u.id)) : []).map((u, i) => ({ n: i + 1, q: u.name, parte: '', u, corso: C }))
        : c.ch.map((x, i) => ({ n: i + 1, q: x[0], parte: x[1] || '', u: (app && app.units.find(u => u.num === i + 1)) || null, corso: C }));
      M.corsi.push(C); corsi[c.k] = C;
    });
    mat.push(M);
  });
  const cats = MAPPA.cats.map(c => { const st = CAT_STILE[c.id] || [AZ, Sprout]; return { id: c.id, nome: c.n, frase: c.f, color: st[0], ico: st[1], mat: mat.filter(m => m.cat === c.id) }; }).filter(c => c.mat.length);
  MAPPA_MEMO = { cats, mat, corsi, caps: mat.flatMap(m => m.corsi.flatMap(c => c.caps)), gradini: MAPPA.gradini.map((g, k) => ({ k, nome: g.n, frase: g.f })) };
  return MAPPA_MEMO;
}
// il nome di un corso della mappa: «Azioni 2»; se la materia ha un corso solo basta il nome della materia
const corsoNome = C => (C.mat.corsi.length > 1 ? `${C.mat.nome} ${C.num}` : C.mat.nome);
// un capitolo è fatto quando sono fatte (o segnate «la sai già») tutte le sue lezioni; se non è ancora scritto non può esserlo
const capFatto = x => { const ls = x.u ? unitLessons(x.u) : []; return ls.length > 0 && ls.every(l => isHad(l.key)); };
// il gradino che si sta salendo: il primo con un capitolo ancora da fare. Contano anche i capitoli non ancora scritti: un gradino finisce quando è finito davvero.
function gradinoQui() { const M = mappa(); for (let g = 0; g < M.gradini.length; g++) if (M.caps.some(x => x.corso.g === g && !capFatto(x))) return g; return M.gradini.length - 1; }

let COURSES_MEMO = null;
const losMinutes = l => { const c = l.content || {}; const n = (c.introduction || '').length + (c.sections || []).reduce((s, x) => s + (x.content || '').length, 0); return clamp(Math.round(n / 900) + (l.question ? 2 : 1), 2, 20); };
function courses() {
  if (COURSES_MEMO) return COURSES_MEMO;
  COURSES_MEMO = AZIONI ? [BASI, AZIONI] : [BASI];/* IT78 */
  COURSES_MEMO.push(...corsiStudio());/* /IT78 */   // le materie nuove entrano qui come corsi a sé, un capitolo alla volta
  // indici utili
  COURSES_MEMO.forEach(c => { c.lessons = []; c.units.forEach((u, ui) => u.sections.forEach(s => s.lessons.forEach(l => { l.course = c; l.unit = u; l.ui = ui; l.section = s; if (!l.kind) l.kind = 'base'; c.lessons.push(l); }))); });
  return COURSES_MEMO;
}
const courseById = id => courses().find(c => c.id === id);
let LESSON_MAP = null;
const lessonByKey = key => { if (!LESSON_MAP) { LESSON_MAP = {}; courses().forEach(c => c.lessons.forEach(l => { LESSON_MAP[l.key] = l; })); } return LESSON_MAP[key]; };
const isDone = key => s2get().basi.includes(key);
const doneCount = list => list.filter(l => isDone(l.key)).length;
const unitLessons = u => u.sections.flatMap(s => s.lessons);

// ---- su misura: l'obiettivo scelto alla registrazione decide che cosa c'è nell'app ----
// Un obiettivo porta un percorso di partenza: un corso intero, oppure una scelta ordinata delle sue unità più quelle ancora da scrivere ("in arrivo").
// Tutte le schede leggono da qui.
const MIS_SOON = {
  azob: ['Azioni e obbligazioni', 'tutti i tipi di azioni, BOT, BTP e obbligazioni societarie, ognuno con un esempio in cifre'],
  fondi: ['Fondi ed ETF', 'fondi attivi e indicizzati, ad accumulo o a distribuzione, con i costi in cifre'],
  'w-salute': ['Capire se un\'azienda sta bene', 'margini, EBITDA, ROE, debito'],
  'w-cassa': ['La cassa', 'crediti, magazzino, fornitori'],
  'w-costi': ['Costi, prezzi e margini', 'punto di pareggio, budget'],
  'w-invest': ['Decidere un investimento', 'VAN, TIR, tempo di rientro'],
  'w-finanz': ['Finanziare l\'azienda', 'debito o capitale, banca, leasing'],
  'w-valuta': ['Valutare un\'azienda', 'i multipli e l\'idea del DCF']
};
// una riga su cosa c'è dentro ogni unità delle Basi (schermata "Ecco la tua FinLearn")
const MIS_SUB = { 'basi-u1': 'Interessi, inflazione, tasso reale', 'basi-u7': 'Budget, fondo di emergenza, obiettivi', 'basi-u11': 'Conto, carte, bonifici, garanzia dei depositi', 'basi-u12': 'Busta paga, IRPEF, detrazioni, TFR', 'basi-u4': 'Prestiti, TAN e TAEG, mutuo', 'basi-u13': 'Affitto o acquisto, mutuo, costi, surroga', 'basi-u14': 'Pensione pubblica, fondi pensione, TFR', 'basi-u15': 'PIL, debito pubblico, spread, indici di Borsa', 'basi-u8': 'Assicurazioni, truffe, polizze vita, reclami', 'basi-u2': 'Azioni, obbligazioni, fondi, conti',
  'basi-u3': 'Rendimento, diversificare, orizzonte temporale', 'basi-u9': 'Un po\' alla volta, regola del 72', 'basi-u10': 'Paura di perdere, seguire la massa', 'basi-u5': 'Bilancio, utile, cassa, prezzo e valore', 'basi-u6': 'Banche centrali, cambi, ciclo economico' };
// stops: le unità del percorso in ordine; "+nome" è un'unità in arrivo. null = tutto il corso.
// (un oggetto senza le voci "di serie": il nome dell'obiettivo arriva anche dai dati salvati, e una parola come "constructor" non deve valere come percorso)
const MIS_PATHS = Object.assign(Object.create(null), {
  zero: { goal: 'Capire la finanza da zero', name: 'Basi della finanza', pill: 'Per chi parte da zero', course: 'basi', color: AZ, stops: null },
  invest: { goal: 'Investire i miei risparmi', name: 'Investire i miei risparmi', pill: 'Per chi vuole investire', course: 'basi', color: PESCA, ico: TrendingUp, stops: ['basi-u1', 'basi-u2', 'basi-u3', '+azob', '+fondi', 'basi-u9', 'basi-u10'] },
  work: { goal: 'Usarla al lavoro', name: 'Finanza per il lavoro', pill: 'Per chi la usa al lavoro', course: 'basi', color: MENTA, ico: Briefcase, stops: ['basi-u5', '+w-salute', '+w-cassa', '+w-costi', 'basi-u1', '+w-invest', '+w-finanz', 'basi-u6', '+w-valuta'] }
});
// Chi usava l'app prima di "su misura": l'obiettivo si ricava da quello che aveva scelto o iniziato, e i percorsi iniziati restano tutti.
function misDerive(s) {
  const ob = s.onboard || {}, st = new Set(s.started || []), done = s.basi || [];
  // chi aveva scelto il percorso d'esame (che non c'è più) riparte dalle basi: l'obiettivo si può cambiare da Profilo
  const basi = st.has('basi') || done.length > 0;
  const goal = MIS_PATHS[ob.goal] ? ob.goal : 'zero', P = MIS_PATHS[goal], add = [];
  if (basi && P.course !== 'basi') add.push('basi');
  const more = P.stops ? BASI.units.filter(u => !P.stops.includes(u.id) && unitLessons(u).some(l => done.includes(l.key))).map(u => u.id) : [];
  return { goal, level: ob.start === 'some' ? 'some' : 'zero', known: [], more, add, t: 0 };
}
let MIS_MEMO = null, MIS_DRAFT = null;   // MIS_DRAFT: la registrazione mostra il percorso prima di salvarlo
function misGet() {
  if (MIS_DRAFT) return MIS_DRAFT;
  const s = s2get(); if (s.mis && MIS_PATHS[s.mis.goal]) return s.mis;
  const n = (K && (K.losProgress || []).length) || 0;
  if (!MIS_MEMO || MIS_MEMO.s !== s || MIS_MEMO.n !== n) MIS_MEMO = { s, n, m: misDerive(s) };
  return MIS_MEMO.m;
}
const misP = () => MIS_PATHS[misGet().goal];
function misCourses() { const ids = [misP().course, ...(misGet().add || [])]; return ids.filter((x, i) => ids.indexOf(x) === i).map(id => courseById(id)).filter(Boolean); }
const inMyApp = id => misCourses().some(c => c.id === id);
// le unità di un corso che fanno parte del percorso, in ordine (per i corsi aggiunti interi: tutte)
function misUnits(c) {
  if (!c) return [];
  const P = misP(); if (c.id !== P.course || !P.stops) return c.units;
  const ids = P.stops.filter(x => x[0] !== '+'), more = misGet().more || [];
  return [...ids, ...c.units.map(u => u.id).filter(x => more.includes(x) && !ids.includes(x))].map(id => c.units.find(u => u.id === id)).filter(Boolean);
}
const misLessons = c => misUnits(c).flatMap(unitLessons);
// i capitoli di un corso a capitoli in ordine, come li dice la mappa, con quelli ancora da scrivere al loro posto: [{ u }] oppure [{ soon: { id, name, num } }]
function chapterStops(c) {
  const C = Object.values(mappa().corsi).find(x => x.app === c);
  const out = C ? C.caps.map(x => (x.u ? { u: x.u } : { soon: { id: c.id + '-c' + x.n, name: x.q, num: x.n } })) : [];
  c.units.forEach(u => { if (!out.some(x => x.u === u)) out.push({ u }); });
  return out;
}
// come misUnits, ma con le unità "in arrivo" al loro posto: [{ u }] oppure [{ soon: { id, name, sub } }]
function misStops(c) {
  if (!c) return [];
  if (c.chapters) return chapterStops(c);
  const P = misP(); if (c.id !== P.course || !P.stops) return c.units.map(u => ({ u }));
  const out = P.stops/* IT78 */.filter(x=>x[0]!=='+')/* /IT78 */.map(x => (x[0] === '+' ? { soon: { id: x.slice(1), name: MIS_SOON[x.slice(1)][0], sub: MIS_SOON[x.slice(1)][1] } } : { u: c.units.find(u => u.id === x) })).filter(x => x.soon || x.u);
  const more = misGet().more || []; c.units.forEach(u => { if (more.includes(u.id) && !P.stops.includes(u.id)) out.push({ u }); });
  return out;
}
const misRest = c => { const inP = misUnits(c); return c.units.filter(u => !inP.includes(u)); };   // unità del corso che il percorso non usa
const misName = c => (c && c.id === misP().course ? misP().name : c ? c.name : '');
const misIcon = (c, size = 22) => (c && c.id === misP().course && misP().ico ? Ico(misP().ico, size) : c ? (c.ico ? Ico(c.ico, size) : c.badge) : null);
const misAll = () => misCourses().flatMap(misLessons);
// le lezioni pronte del percorso di un obiettivo (per dire quante sono prima di cambiare)
const misGoalLessons = goal => { const P = MIS_PATHS[goal], c = courseById(P.course); return (P.stops ? P.stops.filter(x => x[0] !== '+').map(id => c.units.find(u => u.id === id)).filter(Boolean) : c.units).flatMap(unitLessons); };
// unità segnate "la sai già" dalle 5 domande della registrazione: contano come fatte nel percorso, ma la figurina si prende solo facendo la lezione
let KNOWN_MEMO = { k: null, set: new Set() };
function knownKeys() {
  const k = misGet().known || null;
  if (KNOWN_MEMO.k !== k) { const set = new Set(); if (k && k.length) courses().forEach(c => c.units.forEach(u => { if (k.includes(u.id)) unitLessons(u).forEach(l => set.add(l.key)); })); KNOWN_MEMO = { k, set }; }
  return KNOWN_MEMO.set;
}
const isHad = key => isDone(key) || knownKeys().has(key);
const hadCount = list => list.filter(l => isHad(l.key)).length;
const coursePct = c => { const ls = misLessons(c); return ls.length ? Math.round(hadCount(ls) / ls.length * 100) : 0; };
// cambia obiettivo: cambia quello che si vede, non quello che si è fatto. Le unità "la sai già" restano solo se stanno nel nuovo percorso.
function misSetGoal(goal) {
  const P = MIS_PATHS[goal]; if (!P) return;
  s2set(s => { const old = misGet(), c = courseById(P.course), keep = P.stops ? P.stops : c.units.map(u => u.id);
    return { mis: Object.assign({}, old, { goal, known: (old.known || []).filter(id => keep.includes(id)), more: P.stops ? BASI.units.filter(u => !P.stops.includes(u.id) && unitLessons(u).some(l => isDone(l.key))).map(u => u.id) : [], add: (old.add || []).filter(id => id !== P.course), t: Date.now() }), cur: P.course }; });
}
const misAddCourse = id => s2set(s => { const m = misGet(); return m.add.includes(id) || MIS_PATHS[m.goal].course === id ? {} : { mis: Object.assign({}, m, { add: [...m.add, id] }) }; });
const misAddUnits = ids => s2set(s => { const m = misGet(); return { mis: Object.assign({}, m, { more: Array.from(new Set([...(m.more || []), ...ids])) }) }; });
const fmtDur = min => { if (min < 60) return `${min} minuti`; const h = Math.floor(min / 60), m = min % 60; return `${h} ${h === 1 ? 'ora' : 'ore'}${m ? ` e ${m} minuti` : ''}`; };
// domande di una lezione (LOS: la domanda d'esame; basi: gli esercizi a scelta)
function lessonQuestions(l) {
  if (l.kind === 'los') return l.los.question ? [{ key: l.key, q: l.los.question.q, options: l.los.question.options, ans: l.los.question.ans, exp: l.los.question.exp, lang: 'en', lesson: l }] : [];
  return (l.ex || []).filter(e => e.type === 'mcq').map((e, i) => ({ key: l.key + (i ? '#' + i : ''), q: e.q, options: e.options, ans: e.ans, exp: e.exp, note: e.note, lesson: l }));
}
const allQuestions = (list) => list.flatMap(lessonQuestions);
// pagine di una lezione, in ordine
function lessonSteps(l) {
  const steps = [];
  if (l.kind === 'los') {
    const c = l.los.content || {};
    if ((c.introduction || '').trim()) steps.push({ k: 'page', title: l.title, text: c.introduction, first: true });
    (c.sections || []).forEach((s, i) => steps.push({ k: 'page', title: String(s.title || '').replace(/^\d+\.\s*/, ''), text: s.content, first: !steps.length && i === 0, head: l.title }));
    const kp = l.los.keyPoints || [], et = l.los.examTips || [];
    if (kp.length || et.length) steps.push({ k: 'recap', points: kp, tips: et });
    lessonQuestions(l).forEach(q => steps.push({ k: 'q', q }));
  } else if (l.flow) {
    // lezione a passi corti: pagine brevi alternate a cose da fare; "In breve" chiude l'ultima pagina
    const qs = lessonQuestions(l), lastPage = l.flow.map(s => s.type).lastIndexOf('page');
    l.flow.forEach((s, i) => {
      if (s.type === 'page') steps.push({ k: 'page', title: s.t, text: s.x, widget: s.widget, fig: s.fig, deep: s.deep, first: !steps.length, note: i === lastPage ? l.note : null });
      else if (s.type === 'ex') { const e = l.ex[s.i]; if (e.type === 'match') steps.push({ k: 'match', pairs: e.pairs }); else steps.push({ k: 'q', q: qs[l.ex.slice(0, s.i).filter(x => x.type === 'mcq').length] }); }
      else steps.push(Object.assign({}, s, { k: s.type, n: i }));
    });
  } else {
    (l.pages || []).forEach((p, i) => steps.push({ k: 'page', title: p.t, text: p.x, widget: p.widget, first: i === 0, note: i === l.pages.length - 1 ? l.note : null }));
    let qi = 0;
    (l.ex || []).forEach(e => { if (e.type === 'match') steps.push({ k: 'match', pairs: e.pairs }); else { steps.push({ k: 'q', q: lessonQuestions(l)[qi] }); qi++; } });
  }
  return steps;
}
// percorso attuale e prossima lezione
// i percorsi dell'utente sono quelli del suo obiettivo più quelli aggiunti: il primo è sempre quello dell'obiettivo
function startedCourses() { const s = s2get(); const out = new Set(s.started || []); if (s.basi.length) out.add('basi'); return misCourses().filter(c => out.has(c.id)); }
function currentCourse() {
  const s = s2get(); const mine = misCourses();
  return mine.find(c => c.id === s.cur) || mine[0] || null;
}
function nextLesson(c, unitId) {
  const s = s2get(); const album = K.albumLoad(), units = misUnits(c);
  let u = unitId ? c.units.find(x => x.id === unitId) : null;
  if (!u) {
    const lastKey = s.seen && s.seen[c.id]; const ll = lastKey && lessonByKey(lastKey);
    if (ll && ll.course === c && units.includes(ll.unit)) u = ll.unit;
    else { // unità della figurina presa più di recente
      let best = null; misLessons(c).forEach(l => { const a = album[l.key]; if (a && (!best || a.t > best.t)) best = { t: a.t, u: l.unit }; }); u = best ? best.u : units[0];
    }
  }
  const order = [u, ...units.filter(x => x !== u)];
  for (const x of order) { const l = unitLessons(x).find(z => !isHad(z.key)); if (l) return l; }
  return null;
}
function markSeen(l) { s2set(s => ({ cur: l.course.id, started: Array.from(new Set([...(s.started || []), l.course.id])), seen: Object.assign({}, s.seen, { [l.course.id]: l.key }) })); }

// ---- punti, giorni di fila ----
const weekKey = (d = new Date()) => { const x = new Date(d); x.setHours(0, 0, 0, 0); x.setDate(x.getDate() - ((x.getDay() + 6) % 7)); return dayKey(x); };
function addXp(n) { if (!n) return; try { K.setStats(s => Object.assign({}, s, { xp: (s.xp || 0) + n })); } catch (e) {} const wk = weekKey(); s2set(s => { const x = (s.xp || {})[wk]; return { xp: { [wk]: (typeof x === 'number' && isFinite(x) && x > 0 ? x : 0) + n } }; }); }   // si tiene solo la settimana in corso (serve alla lega)
function streakDays() {
  const a = K.flActLoad(); let n = 0; const d = new Date();
  if (!K.flStudied(a[dayKey(d)])) d.setDate(d.getDate() - 1);
  while (K.flStudied(a[dayKey(d)])) { n++; d.setDate(d.getDate() - 1); }
  return n;
}
const todayMinutes = () => { const a = K.flActLoad()[dayKey()] || {}; return a.min || 0; };
function examDays() { const e = LS.raw('finlearn_exam_date'); if (!e) return null; const n = Math.ceil((new Date(e + 'T09:00:00') - new Date()) / DAY); return isNaN(n) ? null : n; }

// ---- figurine ----
// stato: 'manca' | 'viva' | 'sbiadisce' | 'dorata'
function stickerState(l, album, now) {
  const a = album[l.key]; if (!a) return 'manca';
  if (s2get().gold[l.section.id]) return 'dorata';
  return now < a.due ? 'viva' : 'sbiadisce';
}
function dueLessons() { const album = K.albumLoad(), now = Date.now(); return misCourses().flatMap(c => c.lessons).filter(l => stickerState(l, album, now) === 'sbiadisce').sort((x, y) => album[x.key].due - album[y.key].due); }
const stickerSym = l => l.sym || l.code || '?';
const lessonEmoji = l => { if (l.kind !== 'los') return null; const ic = ((l.los.content && l.los.content.sections) || []).map(x => x.icon).find(Boolean); return ic && !String(ic).startsWith('data:') ? ic : null; };

// ---- risposte e punti deboli ----
// Ogni risposta finisce nelle statistiche storiche dell'app e, con la data, nella memoria nuova (ultime 8 per domanda).
function recordAnswer(q, ok) {
  const key = q.key.split('#')[0];
  try { K.qStatsRecord(key, ok); } catch (e) {}
  s2set(s => { const cur = (s.ans[q.key] || []).slice(-7); cur.push([Date.now(), ok ? 1 : 0]); return { ans: Object.assign({}, s.ans, { [q.key]: cur }) }; });
}
// Punteggio 0-100 per argomento: media delle risposte pesata sul tempo (una risposta di 14 giorni fa vale la metà di una di oggi),
// con due risposte "neutre" di partenza così poche domande non danno giudizi estremi. Senza ripasso il punteggio scivola verso 50.
function topicScores(c) {
  const s = s2get(), st = K.qStatsLoad(), now = Date.now(), out = [];
  c.units.forEach(u => u.sections.forEach(sec => {
    let w = 0, wok = 0, n = 0, nok = 0;
    sec.lessons.forEach(l => lessonQuestions(l).forEach(q => {
      const log = s.ans[q.key];
      if (log && log.length) log.forEach(([t, ok]) => { const k = Math.pow(0.5, (now - t) / (14 * DAY)); w += k; wok += k * ok; n++; nok += ok; });
      else { const r = st[q.key]; if (r && r.n) { const k = 0.5 * Math.min(r.n, 3); w += k; wok += k * (r.ok / r.n); n += r.n; nok += r.ok; } }
    }));
    if (n) out.push({ id: sec.id, name: sec.name, unit: u, section: sec, n, nok, score: Math.round((wok + 1) / (w + 2) * 100) });
  }));
  return out.sort((a, b) => a.score - b.score);
}
// ---- spiegazioni gratis al giorno ----
const FREE_EXPL = 3;
function explState() { const s = s2get(); const today = dayKey(); const n = s.expl && s.expl.d === today ? s.expl.n : 0; return { n, left: Math.max(0, FREE_EXPL - n), pro: !!K.isPro }; }
function spendExplanation() { const today = dayKey(); s2set(s => ({ expl: { d: today, n: (s.expl && s.expl.d === today ? s.expl.n : 0) + 1 } })); }

// ---- le 5 domande della registrazione: servono a saltare le unità che si sanno già ----
// Una domanda per unità (di più se le unità sono poche).
function placementFor(goal) {
  const P = MIS_PATHS[goal], c = courseById(P.course), sh = K.flShuffle;
  const units = (P.stops ? P.stops.filter(x => x[0] !== '+').map(id => c.units.find(u => u.id === id)) : c.units).filter(Boolean);
  const pick = units.slice(0, 5), items = [];
  for (let i = 0; i < 5; i++) { const u = pick[Math.floor(i * pick.length / 5)], used = items.map(x => x.q.key); const q = sh(allQuestions(unitLessons(u))).find(x => !used.includes(x.key)); if (q) items.push({ q, u }); }
  return { course: c, units, items };
}
// le unità iniziali con tutte le risposte giuste sono "la sai già"; ne resta sempre almeno una da fare
function placementKnown(pl, res) {
  const known = [];
  for (const u of pl.units) { const mine = pl.items.map((x, i) => [x, res[i]]).filter(([x]) => x.u === u); if (!mine.length || !mine.every(([, ok]) => ok)) break; known.push(u.id); }
  return known.slice(0, Math.max(0, pl.units.length - 1));
}

// ---- test ----
// kind: 'unit' (verifica di una sezione), 'level' (test di livello), 'mock' (simulazione), 'weak' (allenamento punti deboli), 'mix' (quiz misto)
function buildTest(kind, c, sec) {
  const sh = K.flShuffle;
  if (kind === 'unit') { const qs = sh(allQuestions(sec.lessons)).slice(0, 10); return { id: 'unit:' + sec.id, kind, course: c, section: sec, title: 'Verifica: ' + sec.name, qs, secs: qs.length * c.pace, pass: Math.ceil(qs.length * 0.7), timed: true }; }
  if (kind === 'level') { const qs = sh(allQuestions(misLessons(c))).slice(0, 5); return { id: 'level:' + c.id, kind, course: c, title: 'Test di livello', qs, secs: qs.length * c.pace, pass: Math.ceil(qs.length * 0.6), timed: true }; }
  if (kind === 'mock') { const qs = sh(allQuestions(c.lessons)).slice(0, 44); return { id: 'mock:' + c.id, kind, course: c, title: 'Simulazione d\'esame', qs, secs: qs.length * 180, pass: Math.ceil(qs.length * 0.7), timed: true }; }
  return null;
}
function saveTest(t, res, secs) {
  const ok = res.filter(r => r && r.ok).length; const passed = ok >= t.pass; const per = {};
  t.qs.forEach((q, i) => { const sec = q.lesson.section; per[sec.id] = per[sec.id] || { name: sec.name, ok: 0, n: 0 }; per[sec.id].n++; if (res[i] && res[i].ok) per[sec.id].ok++; });
  const rec = { ok, n: t.qs.length, secs, t: Date.now(), passed, title: t.title };
  s2set(s => ({ tests: Object.assign({}, s.tests, { [t.id]: Object.assign({}, rec, { best: Math.max(ok, (s.tests[t.id] && s.tests[t.id].best) || 0), passedEver: passed || !!(s.tests[t.id] && s.tests[t.id].passedEver) }), _last: Object.assign({ id: t.id }, rec) }) }));
  if (passed && t.kind === 'unit') { // figurine dorate: quelle già prese non sbiadiscono per il periodo più lungo
    s2set(s => ({ gold: Object.assign({}, s.gold, { [t.section.id]: Date.now() }) }));
    try { const a = K.albumLoad(), now = Date.now(); let ch = false; t.section.lessons.forEach(l => { if (a[l.key]) { a[l.key].step = K.FL_STEPS.length - 1; a[l.key].due = now + K.FL_STEPS[K.FL_STEPS.length - 1] * DAY; ch = true; } }); if (ch) K.albumSave(a); } catch (e) {}
  }
  return Object.assign({ per: Object.values(per) }, rec);
}

// ---- lega e sfide: avversari simulati finché non ci sono gli account online ----
const RIVALS = ['Giulia', 'Luca', 'Marco', 'Sara', 'Paolo', 'Elena', 'Davide', 'Chiara', 'Matteo'];
const seedRnd = seed => { let x = 0; for (let i = 0; i < seed.length; i++) x = (x * 31 + seed.charCodeAt(i)) >>> 0; return () => { x = (x * 1664525 + 1013904223) >>> 0; return x / 4294967296; }; };
function league() {
  const wk = weekKey(), start = new Date(wk + 'T00:00:00').getTime(), frac = clamp((Date.now() - start) / (7 * DAY), 0.02, 1);
  const miei = (s2get().xp || {})[wk], mine = typeof miei === 'number' && isFinite(miei) && miei > 0 ? Math.min(Math.round(miei), 1e7) : 0;   // i punti salvati si rileggono dentro i loro limiti
  const rows = RIVALS.map((name, i) => { const r = seedRnd(wk + name); const target = 180 + Math.round(r() * 640); return { name, xp: Math.round(target * Math.pow(frac, 0.85) / 2) * 2 }; });
  rows.push({ name: 'Tu', xp: mine, me: true });
  rows.sort((a, b) => b.xp - a.xp || (a.me ? -1 : 1));
  rows.forEach((r, i) => { r.pos = i + 1; });
  return { rows, me: rows.find(r => r.me), name: 'Lega Azzurra' };
}
function duelRival() { const wk = weekKey(), r = seedRnd(wk + 'duel' + (s2get().duel.w + s2get().duel.l)); return RIVALS[Math.floor(r() * RIVALS.length)]; }
