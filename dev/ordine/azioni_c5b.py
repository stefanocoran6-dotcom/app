# Capitolo 5 di «Azioni», parte 2 (prima metà): capitalizzazione, utile per azione, P/E.
from lezioni_lib import Q, P, F, TACCHE, G, LV, BK, OR, N, LF
from azioni_dati import scheda

LEZIONI = [
  # ---------------------------------------------------------------------------------------------------
  LF('az-5-04', 'CAP', 'La capitalizzazione', 9, [
    G("Hai 1.000 € e guardi due aziende di biciclette. Un'azione Pedalta costa 45 €, un'azione Nordciclo 4,20 €. Un amico ti dice: «Prendi Nordciclo: costa un decimo, ha più spazio per salire». Ha ragione?",
      "Per raddoppiare, tutte e due devono fare la stessa strada: l'azienda deve arrivare a valere il doppio.\n\nE c'è di più. Fatti i conti, in Borsa Nordciclo costa **più** di Pedalta: 210 milioni contro 180. All'amico manca un dato: **quante azioni** ha ciascuna.",
      options=['Sì: passare da 4 € a 8 € è più facile che da 45 € a 90 €', "No: il prezzo di un'azione non dice quanto costa l'azienda", 'A metà: costa meno, ma è anche più rischiosa'], ans=1, mossa='trappola'),
    P('Il prezzo di tutte le azioni insieme', r'''
Un'azienda è divisa in tante parti uguali, le azioni. Il prezzo che leggi in Borsa è il prezzo di **una sola** parte.

Per sapere quanto vale in Borsa tutta l'azienda si moltiplica il prezzo per il numero di azioni. Il risultato si chiama **capitalizzazione**:

$$\text{Cap} = P \times N$$

\(P\) = prezzo di un'azione, \(N\) = numero di azioni, \(\text{Cap}\) = capitalizzazione.

[fig]

Per Velonda:

$$\text{Cap} = 12 \times 20 \text{ milioni} = 240 \text{ milioni}$$

Comprare tutte le azioni Velonda al prezzo di oggi costerebbe 240 milioni di euro. È questo il numero che dice quanto è grande un'azienda in Borsa.

Pedalta ha 4 milioni di azioni da 45 €: \(45 \times 4 = 180\) milioni.''',
      fig=scheda("Prezzo di un'azione", 'Numero di azioni')),
    N(r'''
Nordciclo: un'azione costa 4,20 € e le azioni sono 50 milioni.

Quanto vale la capitalizzazione di Nordciclo, in milioni di euro?''', 210, 'mln €',
      r'''
$$\text{Cap} = P \times N$$

\(P\) = prezzo di un'azione (4,20 €), \(N\) = numero di azioni (50 milioni).

$$\text{Cap} = 4{,}20 \times 50 = 210$$

Nordciclo vale in Borsa **210 milioni di euro**: più di Pedalta, anche se la sua azione costa dieci volte meno.'''),
    P('Tre aziende a confronto', r'''
Ecco le tre aziende una sotto l'altra.

[fig]

L'azione più cara, quella di Pedalta, appartiene all'azienda più piccola. L'azione che costa meno, quella di Nordciclo, appartiene a un'azienda che vale più di Pedalta.

Il prezzo di una singola azione dipende da una scelta arbitraria: in quante parti l'azienda è stata divisa. Per questo **non si confrontano mai i prezzi di due azioni diverse**.

Si confrontano le capitalizzazioni, per dire chi è più grande. E per dire chi è più cara si usano i rapporti che vedrai nelle prossime lezioni.''',
      fig=F([('Velonda', '240 milioni', [(240, "Un'azione: 12 €", 'az')]), ('Nordciclo', '210 milioni', [(210, "Un'azione: 4,20 €", 'menta')]), ('Pedalta', '180 milioni', [(180, "Un'azione: 45 €", 'pesca')])],
            cap='La lunghezza della barra è la capitalizzazione.'), mossa='perche'),
    P('La stessa azienda, tagliata in più parti', r'''
Per convincerti, immagina che Pedalta decida di dividere ogni sua azione in dieci azioni più piccole. Si chiama **frazionamento**.

| | Prima | Dopo |
|---|---|---|
| Numero di azioni | 4 milioni | 40 milioni |
| Prezzo di un'azione | 45 € | 4,50 € |
| Capitalizzazione | 180 milioni | 180 milioni |

L'azienda è la stessa: stesse fabbriche, stessi utili. Chi aveva un'azione da 45 € ora ne ha dieci da 4,50 €, che insieme valgono sempre 45 €. Nessuno è diventato più ricco o più povero.

Esiste anche l'operazione contraria, il **raggruppamento**: dieci azioni vecchie diventano una sola, che costa dieci volte tanto. Anche lì il valore non cambia.

Il prezzo dell'azione può scendere del 90% senza che sia successo niente. Ecco perché, da solo, quel prezzo non dice se un'azienda è cara.'''),
    P('È successo davvero: Nvidia, giugno 2024', r'''
Nvidia progetta i chip più richiesti per l'intelligenza artificiale. All'inizio di giugno 2024 una sua azione costa più di **1.200 dollari**, e tutta l'azienda vale in Borsa circa 3.000 miliardi.

Venerdì 7 giugno, a mercato chiuso, ogni socio riceve nove azioni in più per ognuna che possiede. Lunedì 10 un'azione costa circa **122 dollari**.

Nessuno ha perso il 90%. Chi aveva un'azione da 1.200 dollari ne ha dieci da 120: la sua fetta di Nvidia è la stessa, e l'azienda vale quanto prima.

Perché farlo, allora? Nvidia lo ha spiegato così: rendere le azioni più accessibili a dipendenti e investitori. Un'azione da 120 dollari è più comoda da comprare di una da 1.200. Più comoda, non più conveniente.''', mossa='mondo', fonte='nvidia-frazionamento-2024'),
    OR('Dalla più grande alla più piccola in Borsa', ['Velonda: 12 € per 20 milioni di azioni', 'Nordciclo: 4,20 € per 50 milioni di azioni', 'Pedalta: 45 € per 4 milioni di azioni'],
       x='Fai il conto della capitalizzazione, poi tocca le aziende dalla più grande alla più piccola.',
       after='240, 210 e 180 milioni. Se avessi guardato il prezzo di una azione, avresti messo Pedalta al primo posto.'),
    P('Quali azioni si contano', r'''
Nel conto della capitalizzazione entrano le **azioni in circolazione**: tutte quelle emesse, meno quelle che l'azienda ha ricomprato e tiene per sé. Queste si chiamano **azioni proprie**: non votano e non ricevono dividendi.

Un'azienda ha emesso 100 milioni di azioni e ne ha ricomprate 5: in circolazione ce ne sono 95 milioni.

C'è poi un'altra distinzione. Non tutte le azioni in circolazione cambiano mano in Borsa: una parte sta ferma per anni nelle mani dei fondatori, di una famiglia o dello Stato. Le azioni che circolano davvero si chiamano **flottante**.

La famiglia Rinaldi, che ha fondato Velonda, tiene fermo il 60% delle azioni. Il flottante è il 40%: 8 milioni di azioni, che a 12 € valgono 96 milioni. La capitalizzazione resta 240 milioni. Ma molti indici di Borsa, per decidere quanto pesa un'azienda, contano solo il flottante.'''),
    P('Grandi, medie e piccole', r'''
In base alla capitalizzazione le aziende quotate si dividono in tre taglie, che troverai scritte in inglese:

• **large cap**: le grandi
• **mid cap**: le medie
• **small cap**: le piccole

Agli estremi ci sono le **mega cap**, i giganti come Nvidia, e le **micro cap**, le piccolissime.

Non esiste una soglia uguale per tutti: ogni Borsa e ogni indice fissa le sue. Conta l'idea. Le grandi di solito sono più stabili, e le loro azioni si comprano e si vendono in un attimo. Le piccole possono crescere più in fretta, ma i prezzi ballano di più e a volte è difficile trovare subito qualcuno con cui scambiare.

Con 240 milioni, Velonda è una piccola. E la capitalizzazione non sta ferma: se domani il prezzo sale del 10%, sale del 10% anche lei.'''),
    P('Il conto non è ancora finito', r'''
La capitalizzazione dice quanto costano tutte le azioni. Non dice ancora quanto costa davvero l'azienda: chi la compra tutta si prende anche i suoi debiti, e la sua cassa.

| | Pedalta | Velonda | Nordciclo |
|---|---|---|---|
| Cap. (mln €) | 180 | 240 | 210 |
| Debiti (mln €) | 10 | 80 | 200 |
| Cassa (mln €) | 20 | 20 | 30 |

Tutte le azioni di Nordciclo costano 210 milioni, ma dentro l'azienda ci sono 200 milioni di debiti da ripagare. Tutte quelle di Pedalta costano 180, e in cassa ci sono più soldi dei debiti.

Chi guarda solo la capitalizzazione direbbe che le due aziende costano quasi uguale. Non è così. Il conto completo si chiama valore d'impresa: lo trovi nella parte 3.''', mossa='rovescio'),
    Q("Hai circa 900 € e due scelte: 20 azioni Pedalta (45 € l'una, l'azienda vale 180 milioni) oppure 214 azioni Nordciclo (4,20 € l'una, l'azienda vale 210 milioni). Con quale possiedi una fetta più grande dell'azienda?",
      ['Con Nordciclo: 214 azioni contro 20', "Con Pedalta: gli stessi euro comprano una fetta più grande di un'azienda più piccola", 'È uguale: ho speso gli stessi 900 €'], 1,
      r"Conta quanti euro metti rispetto a quanto vale tutta l'azienda. \(\dfrac{900}{180 \text{ milioni}}\) è più grande di \(\dfrac{900}{210 \text{ milioni}}\): con Pedalta hai una fetta più grande. Il numero di azioni non dice niente: 214 fette piccole possono pesare meno di 20 fette grandi.",
      no=["Stai contando le azioni come se fossero tutte uguali. Un'azione Nordciclo è un cinquantamilionesimo dell'azienda, un'azione Pedalta un quattromilionesimo.", None, 'Hai speso lo stesso, ma le due aziende non costano uguale: gli stessi 900 € sono una fetta più grande di quella che costa meno.']),
    Q('Azienda X: 2 miliardi di azioni a 1,50 €. Azienda Y: 10 milioni di azioni a 120 €. Un sito scrive: «Y vale 80 volte X». Che cosa ha sbagliato?',
      ['Niente: 120 diviso 1,50 fa 80', "Ha confrontato i prezzi di un'azione: in Borsa X vale 3 miliardi e Y 1,2", 'Doveva confrontare il numero di azioni: X ne ha 200 volte di più'], 1,
      r"\(2 \text{ miliardi} \times 1{,}50 = 3\) miliardi per X. \(10 \text{ milioni} \times 120 = 1{,}2\) miliardi per Y. È X a valere due volte e mezzo Y. Il prezzo di un'azione dipende da in quante parti è stata tagliata l'azienda: confrontare due prezzi è confrontare due tagli.",
      no=['La divisione è giusta, ma confronta due fette tagliate in modo diverso. Per sapere chi vale di più serve la torta intera: prezzo per numero di azioni.', None, 'Nemmeno il numero di azioni, da solo, dice qualcosa: va moltiplicato per il prezzo.']),
    Q("Un'azienda ha 50 milioni di azioni in circolazione, a 10 € l'una. Il fondatore ne possiede 30 milioni e non le vende. Quanto vale il flottante?", ['500 milioni di €', '300 milioni di €', '200 milioni di €'], 2,
      r"Il flottante sono le azioni che circolano davvero: \(50 - 30 = 20\) milioni, che a 10 € valgono **200 milioni di €**.",
      no=['È la capitalizzazione: conta tutte le azioni, anche quelle che il fondatore non vende.', 'È la quota del fondatore: proprio la parte che in Borsa non circola.', None]),
    Q("Hai 10 azioni di un'azienda, a 300 € l'una. L'azienda divide ogni azione in dieci. Il giorno dopo vedi il prezzo a 30 €. Che cosa fai?",
      ['Niente: ho 100 azioni da 30 €, la stessa fetta di prima', "Compro: a 30 € è diventata un'occasione", 'Vendo: ha perso il 90% in un giorno'], 0,
      "Prima avevi 10 azioni da 300 €: 3.000 €. Ora ne hai 100 da 30 €: 3.000 €. L'azienda è la stessa, tagliata in fette più piccole. Un frazionamento non è una notizia sul valore: non è un motivo per comprare né per vendere.",
      no=[None, 'A 30 € non costa meno di prima: compri un decimo di quello che compravi con 300 €. Il prezzo per fetta di azienda è identico.', 'Il prezzo è sceso del 90%, ma le tue azioni sono diventate dieci volte tante. Il valore di quello che possiedi non si è mosso.'], mossa='decisione'),
  ], "La capitalizzazione è il prezzo di un'azione per il numero di azioni in circolazione: dice quanto costano in Borsa tutte le azioni. Il prezzo di una sola azione non dice niente: dipende da in quante parti è stata tagliata l'azienda. E nemmeno la capitalizzazione è tutto il conto: mancano i debiti e la cassa.",
     idea="Un'azione da 4 € costa meno di una da 45 €, e ha più spazio per salire."),

  # ---------------------------------------------------------------------------------------------------
  LF('az-5-05', 'EPS', "L'utile per azione, fino in fondo", 11, [
    G("Quest'anno l'utile di un'azienda è salito del 10%. Nello stesso anno l'azienda ha emesso il 20% di azioni in più. Tu avevi le tue azioni dall'inizio. Che cosa è successo alla tua fetta di utile?",
      "Fai il conto: 110 di utile diviso 120 azioni fa 0,92. L'utile dell'azienda è salito del 10%, la tua fetta è scesa dell'8%.\n\nChi ha un'azione non possiede l'utile: possiede l'utile **diviso per il numero di azioni**. E quel numero cambia. Quando sale, si chiama **diluizione**.",
      options=["È salita del 10%, come l'utile", 'È scesa: più utile, ma diviso tra molte più azioni', 'È rimasta uguale'], ans=1, mossa='trappola'),
    P("L'utile per azione", r'''
Per confrontare il prezzo di un'azione con gli utili serve sapere quanto utile spetta a ogni azione.

Si prende l'**utile netto** dell'anno e lo si divide per il numero di azioni. Il risultato è l'**utile per azione**, che troverai scritto **EPS** (dall'inglese earnings per share):

$$\text{EPS} = \frac{U}{N}$$

\(U\) = utile netto dell'anno, \(N\) = numero di azioni.

[fig]

Per Velonda:

$$\text{EPS} = \frac{15 \text{ milioni}}{20 \text{ milioni}} = 0{,}75$$

A ogni azione Velonda spettano **0,75 €** dell'utile di quest'anno. Per Pedalta, 9 milioni di utile e 4 milioni di azioni: 2,25 €.

Non vuol dire che Nora li incassa: l'azienda decide quanta parte distribuire come dividendo e quanta tenere per crescere.''',
      fig=scheda('Utile netto', 'Numero di azioni')),
    P('Due precisazioni', r'''
La formula completa ha due dettagli in più.

**L'utile è quello dei soci ordinari.** Alcune aziende hanno anche **azioni privilegiate**: azioni che ricevono un dividendo, di solito fisso, prima di tutte le altre. Quel dividendo va tolto dall'utile, perché non spetta ai soci ordinari.

**Le azioni sono quelle medie dell'anno.** Se durante l'anno il numero di azioni cambia, si fa la media pesata per i mesi.

$$\text{EPS} = \frac{U - \text{Div}_{\text{priv}}}{N_{\text{medio}}}$$

\(\text{Div}_{\text{priv}}\) = dividendi delle azioni privilegiate, \(N_{\text{medio}}\) = numero medio di azioni nell'anno.

Un esempio. Se a metà anno Velonda emettesse 4 milioni di azioni nuove, le azioni sarebbero 20 milioni per sei mesi e 24 per gli altri sei: in media 22. L'utile per azione sarebbe \(\dfrac{15}{22} = 0{,}68\) €.'''),
    N(r'''
Un'azienda ha un utile netto di 50 milioni. Paga 5 milioni di dividendi alle azioni privilegiate. Le azioni ordinarie sono state 15 milioni per tutto l'anno.

Quanto vale l'utile per azione?''', 3, '€',
      r'''
Prima si toglie quello che spetta alle privilegiate, poi si divide.

$$\text{EPS} = \frac{50 - 5}{15} = 3$$

L'utile per azione è **3 €**. Con 3,33 € avresti lasciato dentro i dividendi delle privilegiate, che non sono dei soci ordinari.''', tol=0.005, dec=2),
    P('Le azioni che potrebbero nascere', r'''
Le azioni di domani possono essere più di quelle di oggi. Succede quando l'azienda ha emesso strumenti che danno diritto ad avere azioni nuove:

• **opzioni** date ai dirigenti come premio: il diritto di comprare azioni a un prezzo fissato in partenza
• **obbligazioni convertibili**: prestiti che chi li ha comprati può scambiare con azioni

Se quei diritti vengono usati, nascono azioni nuove e lo stesso utile si divide tra più fette.

Per questo le aziende quotate pubblicano due numeri:

• **utile per azione base**: con le azioni che esistono oggi
• **utile per azione diluito**: fa finta che quei diritti siano già stati usati

Il diluito è il conto più prudente: mostra che cosa resterebbe a ogni azione se tutte quelle azioni nuove nascessero davvero.''', mossa='perche'),
    P('Il conto con un prestito convertibile', r'''
Velonda non ha né opzioni né prestiti convertibili. Per vedere come funziona il conto, un'ipotesi.

Tra i suoi debiti c'è un prestito convertibile da 20 milioni, con interessi al 5%. Chi lo possiede può scambiarlo con 2,5 milioni di azioni nuove.

Se lo fa, cambiano due cose.

• **Sotto**, le azioni: \(20 + 2{,}5 = 22{,}5\) milioni.
• **Sopra**, l'utile: Velonda non paga più 1 milione di interessi. Tolte le imposte al 25%, l'utile sale di 0,75 milioni e arriva a 15,75.

$$\text{EPS diluito} = \frac{15{,}75}{22{,}5} = 0{,}70$$

Da 0,75 a 0,70 €: la conversione toglierebbe a ogni azione 5 centesimi di utile.'''),
    P('Il conto con le opzioni', r'''
Con le opzioni il conto è diverso, perché chi le usa **paga** le azioni nuove.

Un'ipotesi: i dirigenti di Velonda hanno 3 milioni di opzioni, ciascuna per comprare un'azione a 8 €. In Borsa, nell'anno, l'azione è costata in media 12 €.

• Se le usano tutte, Velonda emette 3 milioni di azioni e incassa \(3 \times 8 = 24\) milioni.
• Con 24 milioni, a 12 € l'una, potrebbe ricomprare in Borsa \(\dfrac{24}{12} = 2\) milioni di azioni.
• Le azioni in più, al netto, sono \(3 - 2 = 1\) milione.

$$\text{EPS diluito} = \frac{15}{20 + 1} = 0{,}71$$

Contano solo le opzioni con un prezzo più basso di quello di Borsa. Nessuno usa un'opzione per pagare 15 € un'azione che in Borsa ne costa 12.'''),
    N(r'''
Un'azienda ha un utile netto di 22 milioni e 10 milioni di azioni. I dirigenti hanno 2 milioni di opzioni, ciascuna per comprare un'azione a 10 €. Nell'anno l'azione è costata in media 20 €.

Quanto vale l'utile per azione diluito?''', 2, '€',
      r'''
Tre passi.

• Usando le opzioni l'azienda incassa \(2 \times 10 = 20\) milioni.
• Con 20 milioni, a 20 € l'una, ricompra \(\dfrac{20}{20} = 1\) milione di azioni.
• Le azioni in più, al netto, sono \(2 - 1 = 1\) milione.

$$\text{EPS diluito} = \frac{22}{10 + 1} = 2$$

L'utile per azione diluito è **2 €**, contro i 2,20 € di quello base.''', tol=0.005, dec=2),
    P('Il contrario: quando le azioni diminuiscono', r'''
Fin qui le azioni aumentavano. Ma possono anche diminuire: un'azienda può usare la sua cassa per ricomprare le proprie azioni in Borsa. Quelle azioni escono dal conto. Si chiama **riacquisto**.

Un'ipotesi: Velonda spende 12 dei suoi 20 milioni di cassa e ricompra 1 milione di azioni, a 12 € l'una. L'utile resta 15 milioni, le azioni scendono a 19.

$$\text{EPS} = \frac{15}{19} = 0{,}79$$

Da 0,75 a 0,79 €: più 5%, senza aver venduto una bici in più.

Non è un trucco: a ogni socio rimasto spetta davvero una fetta più grande. Ma chi legge «utile per azione in crescita» deve farsi una domanda: sta crescendo l'utile, o stanno diminuendo le azioni? Sono due notizie diverse.''', mossa='rovescio'),
    P('È successo davvero: Apple, dal 2015 al 2023', r'''
Tra il 2015 e il 2023 l'utile annuo di Apple passa da 53 a 97 miliardi di dollari: più 82%.

Nello stesso periodo l'utile per azione sale da 2,31 a 6,13 dollari: più 165%, il doppio della crescita dell'utile.

La differenza non viene dai telefoni venduti. In quegli anni Apple ha continuato a ricomprare le proprie azioni: nel 2023 erano circa un terzo in meno che nel 2015. Più utile, diviso tra molte meno azioni.

Per chi è rimasto socio è una buona notizia: la sua fetta è cresciuta davvero. Ma chi guardasse solo l'utile per azione penserebbe che gli affari di Apple siano cresciuti del 165%. Sono cresciuti dell'82%.

(Il dato del 2015 è riportato alle azioni di oggi, dopo il frazionamento del 2020.)''', mossa='mondo', fonte='apple-riacquisti-2015-2023'),
    P('Quale si usa', r'''
Tre regole per orientarsi.

**Il diluito non è mai più alto del base.** Uno strumento che farebbe salire l'utile per azione non si conta: il conto diluito serve a essere prudenti, non ottimisti.

**Chi fa i conti sul serio guarda il diluito.** Se la distanza dal base è piccola, poco male. Se è grande, vuol dire che una bella fetta dell'azienda è già promessa a qualcun altro.

**Mai mescolare.** Quando confronti due aziende, usa lo stesso tipo di utile per tutte e due.

Velonda non ha strumenti di questo tipo: base e diluito coincidono, **0,75 €**. È il numero che useremo nel resto del capitolo.'''),
    BK('Può far nascere azioni nuove?', ['Sì', 'No'], [
      ('Opzioni ai dirigenti per comprare a 8 € azioni che in Borsa ne costano 12', 0, 'Conviene usarle: nasceranno azioni nuove.'),
      ('Obbligazioni che si possono scambiare con azioni', 0, 'Se vengono convertite, il prestito diventa azioni nuove.'),
      ('Un normale prestito della banca', 1, 'Un prestito si ripaga con i soldi: non diventa mai azioni.'),
      ('Opzioni per comprare a 20 € azioni che in Borsa ne costano 12', 1, 'Nessuno le usa finché comprare in Borsa costa meno.'),
      ('Un socio vende le sue azioni a un altro investitore', 1, 'Le azioni cambiano proprietario, ma il loro numero resta lo stesso.')],
      after="Prima di fidarti di un utile per azione, guarda quante azioni potrebbero aggiungersi a quelle di oggi."),
    Q("A inizio anno un'azienda ha 10 milioni di azioni. Il 1° luglio ne emette altri 2 milioni. L'utile netto dell'anno è 22 milioni. Quanto vale l'utile per azione base?", ['2,20 €', '2 €', '1,83 €'], 1,
      r"Per sei mesi le azioni sono state 10 milioni e per sei mesi 12: in media 11. \(\dfrac{22}{11} =\) **2 €**.",
      no=['Hai usato le azioni di inizio anno. Ma per sei mesi sono state 12 milioni: si fa la media pesata per i mesi.', None, 'Hai usato le azioni di fine anno. Ma per i primi sei mesi erano 10 milioni: si fa la media pesata per i mesi.']),
    Q("Un'azienda dichiara un utile per azione base di 1,50 € e diluito di 1,20 €. Che cosa dice questa distanza?", ["Che l'anno prossimo l'utile scenderà del 20%", 'Che molti strumenti possono diventare azioni nuove', "Che l'azienda ha sbagliato i conti"], 1,
      "Il diluito conta anche le azioni che nascerebbero da opzioni e prestiti convertibili. Se è il 20% più basso del base, le azioni in arrivo sono tante: chi compra oggi deve sapere che la sua fetta può restringersi.",
      no=["Il diluito non è una previsione sull'utile: usa l'utile di quest'anno e cambia solo il numero di azioni con cui dividerlo.", None, 'Nessun errore: le aziende quotate devono pubblicarli tutti e due. La distanza è un\'informazione, non uno sbaglio.']),
    Q("Due aziende annunciano lo stesso risultato: «utile per azione +10%». Nella prima l'utile è salito del 10% e le azioni sono le stesse. Nella seconda l'utile è fermo e l'azienda ha ricomprato circa il 9% delle azioni. Cerchi quella i cui affari crescono. Quale scegli?",
      ['La prima: è la sua attività a guadagnare di più', 'La seconda: ricomprare azioni vale quanto crescere', "Una vale l'altra: +10% è +10%"], 0,
      r"Nella seconda il +10% viene tutto dal numero sotto la frazione: \(\dfrac{1}{0{,}91} \approx 1{,}10\). L'attività non è cresciuta di un euro. Per i soci non è una cattiva notizia, ma è un'altra notizia: un riacquisto si fa con la cassa che c'è, una crescita degli affari può continuare.",
      no=[None, "Per il socio la fetta cresce in tutti e due i casi. Ma la domanda era sugli affari: nella seconda l'utile è fermo.", "Il numero finale è lo stesso, la causa no. Nella prima l'azienda vende e guadagna di più, nella seconda divide lo stesso utile tra meno azioni."], mossa='decisione'),
  ], "L'utile per azione è l'utile dei soci ordinari diviso il numero medio di azioni: conta l'utile, e conta il numero sotto. Se le azioni aumentano la tua fetta si diluisce: l'utile diluito mette in conto quelle che potrebbero nascere da opzioni e prestiti convertibili, ed è il più prudente. Se le azioni diminuiscono, l'utile per azione sale anche con gli affari fermi.",
     idea="Se l'utile dell'azienda sale, sale anche la parte che spetta a me."),

  # ---------------------------------------------------------------------------------------------------
  LF('az-5-06', 'P/E', 'Il P/E: il prezzo contro gli utili', 10, [
    G("Tre aziende di biciclette. Per ogni euro di utile che fanno in un anno, oggi il mercato chiede 10 € per Nordciclo, 16 € per Velonda e 20 € per Pedalta. Quale delle tre è l'affare?",
      "Quasi tutti rispondono Nordciclo. È l'errore più comune in Borsa, e questa lezione serve a non farlo più.\n\nQuel numero si chiama **P/E**. Dice quanto paghi gli utili di **oggi**. Ma chi compra un'azione compra gli utili di **domani**, e quelli nelle tre aziende non sono uguali.",
      options=['Nordciclo: lo stesso euro di utile costa la metà', 'Pedalta: se il mercato la paga di più, vale di più', 'Con questi soli numeri non si può dire'], ans=2, mossa='trappola'),
    P('Il conto, e la lettura che inganna', r'''
Il conto è una divisione: il prezzo di un'azione diviso l'utile per azione. È il rapporto **prezzo/utili**, per tutti **P/E** (price/earnings).

$$\text{P/E} = \frac{P}{\text{EPS}}$$

\(P\) = prezzo di un'azione, \(\text{EPS}\) = utile per azione.

Per Velonda:

$$\text{P/E} = \frac{12}{0{,}75} = 16$$

[fig]

Con le cifre di tutta l'azienda esce lo stesso numero: \(\dfrac{240}{15} = 16\).

È il multiplo più usato: l'utile è quello che alla fine spetta ai soci, e il P/E di qualunque azione si trova in un attimo.

Di solito si legge così: «con gli utili di oggi servono 16 anni per ripagare il prezzo». È la lettura che porta fuori strada, perché gli utili non restano fermi.''',
      fig=TACCHE(16, "Prezzo di un'azione", '12 €', '16 tacche da 0,75 €: una per ogni anno di utile', cap='Solo se gli utili restassero fermi per sempre servirebbero 16 anni di utili per fare il prezzo.')),
    LV('Il prezzo resta fermo, il P/E no',
       "Pedalta costa 45 € e ha un P/E di 20: il doppio di Nordciclo. Tieni fermo il prezzo e fai crescere gli utili: guarda il P/E calcolato sugli utili di quell'anno.",
       'pecresc', dict(P=45, E=2.25),
       [dict(id='g', label='Crescita degli utili ogni anno', min=0, max=25, step=1, start=0, unit='%'), dict(id='anni', label='Anni che passano', min=0, max=10, step=1, start=0, unit='anni')],
       [dict(label='Con la crescita che il mercato si aspetta (15% o meno), porta il P/E di Pedalta sotto 10: dove sta Nordciclo oggi', cond=[['g', '<=', 15], ['pe10', '<', 100]], hint='Metti la crescita al 15% e aggiungi un anno alla volta.'),
        dict(label="Ora quasi dimezza la crescita: all'8% (o meno), quanti anni servono per scendere sotto 10?", cond=[['g', '<=', 8], ['pe10', '<', 100]], hint="Abbassa la crescita all'8% e porta gli anni fino in fondo.")],
       "Con il 15% l'anno bastano 5 anni perché il prezzo di oggi diventi un prezzo da Nordciclo. Con l'8% ne servono 10. Con il 2%, dopo dieci anni il P/E sarebbe ancora 16,4. Chi paga un P/E di 20 non paga caro: paga in anticipo. Se la crescita arriva, ha fatto un affare. Se non arriva, ha strapagato.", mossa='perche'),
    P('Dentro un P/E: crescita e fiducia', r'''
Un P/E è una previsione schiacciata in un numero. Dentro ci sono soprattutto due cose.

| | Pedalta | Velonda | Nordciclo |
|---|---|---|---|
| P/E | 20 | 16 | 10 |
| Crescita | 15% | 8% | 2% |
| Debiti (mln €) | 10 | 80 | 200 |

• **Quanta crescita** degli utili il mercato si aspetta. Più ne aspetta, più paga gli utili di oggi.
• **Quanto si fida.** Debiti alti, utili che ballano, un solo grande cliente: meno fiducia, P/E più basso.

Nordciclo non costa 10 perché il mercato si è distratto. Costa 10 perché cresce del 2% e ha 200 milioni di debiti: quasi quanto vale tutta in Borsa.

Per questo «il P/E è alto o basso?» è la domanda sbagliata. Quella giusta è: **la crescita che questo prezzo dà per scontata arriverà davvero?**

E per questo un P/E si confronta solo tra aziende **simili**: stesso settore, crescita e debiti paragonabili.'''),
    P('Il P/E capovolto, e i tassi', r'''
C'è un terzo ingrediente, che non dipende dall'azienda: **i tassi**.

Capovolgi il P/E e ottieni il **rendimento degli utili**: l'utile per azione diviso il prezzo.

$$\frac{\text{EPS}}{P} = \frac{0{,}75}{12} = 6{,}25\%$$

Si legge come un tasso: a ogni 100 € spesi in azioni Velonda corrispondono 6,25 € di utili l'anno.

Scritto così, si può mettere accanto a quello che rende un titolo di Stato. Se i titoli di Stato passano dal 2% al 5%, chi investe pretende di più anche dalle azioni: per gli stessi utili è disposto a pagare meno.

È uno dei motivi per cui, quando i tassi salgono, i P/E di tutto il mercato di solito scendono insieme. Nessuna azienda è cambiata: è cambiato il confronto.'''),
    P("Quando è l'utile a ingannare", r'''
Un P/E inganna anche in un altro modo: quando è sbagliato l'utile che c'è sotto. Tre controlli.

**C'è un guadagno di una volta sola?** Un'ipotesi: Velonda vende un vecchio magazzino e guadagna 5 milioni in più. L'utile sale a 20 e il P/E scende a \(\dfrac{240}{20} = 12\). Sembra un affare, ma quel guadagno non torna: il P/E vero resta 16.

**L'utile c'è?** In perdita il P/E è negativo e non dice niente. Con un utile vicino a zero diventa enorme, e non dice niente lo stesso.

**L'anno è normale?** Chi produce acciaio o automobili segue l'economia. Nell'anno migliore ha utili gonfi e un P/E bassissimo, proprio quando gli utili stanno per scendere. Per queste aziende il P/E più basso arriva spesso nel momento peggiore per comprare.

Poi contano le scelte di chi scrive i conti, come la durata degli ammortamenti, e i debiti. Per questi casi servono altri multipli: sono le prossime lezioni.''', mossa='rovescio'),
    BK('Finto affare, finta cara o numero onesto?', ['Finto affare', 'Finta cara', 'Numero onesto'], [
      ("Ha venduto la sede storica: quest'anno l'utile è il doppio del solito", 0, "L'utile contiene un guadagno che non si ripete: il P/E sembra la metà di quello vero."),
      ("Anno di crisi per tutto il settore: utili quasi a zero, P/E a 90", 1, 'Utili al minimo del ciclo: se tornano normali, lo stesso prezzo vale un P/E molto più basso.'),
      ("Produce acciaio e ha appena chiuso l'anno migliore del decennio", 0, 'Utili al massimo del ciclo: il P/E è basso proprio quando gli utili stanno per scendere.'),
      ("Vende acqua minerale: utili quasi uguali da dieci anni, nessuna sorpresa", 2, 'Utili stabili e ripetibili: qui il P/E misura davvero quanto paghi.'),
      ("Ha pagato una multa che non si ripeterà: quest'anno l'utile è dimezzato", 1, "L'utile è schiacciato da un costo di una volta sola: il P/E sembra il doppio di quello vero."),
    ], after="Prima di chiederti se un P/E è alto o basso, guarda l'utile che c'è sotto: è ripetibile? È un anno normale?"),
    P('È successo davvero: Cisco, marzo 2000', r'''
Marzo 2000. Cisco costruisce gli apparecchi su cui viaggia internet, e in Borsa è l'azienda che vale di più al mondo: più di 550 miliardi di dollari. Il suo P/E è intorno a **200**.

Non era una truffa, né un'azienda vuota. Da allora i suoi utili sono più che triplicati: da meno di 3 miliardi di dollari l'anno a più di 10.

Eppure chi ha comprato in quel marzo ha rivisto il suo prezzo solo il **10 dicembre 2025**: più di 25 anni dopo. Anche contando i dividendi incassati, ha aspettato più di vent'anni per tornare in pari.

L'azienda è andata bene. L'investimento no, perché un P/E di 200 dava già per scontata una crescita che nessuna azienda così grande poteva mantenere.

Un'ottima azienda, comprata a un prezzo che pretende troppo, può essere un pessimo investimento.''', mossa='mondo', fonte='cisco-2000'),
    P('Passato o atteso', r'''
Ultimo controllo: **quali utili** ci sono sotto. Di P/E ne esistono due, e danno numeri diversi.

• Il **P/E passato** usa l'utile degli ultimi dodici mesi, già scritto nei conti. In inglese trailing.
• Il **P/E atteso** usa l'utile previsto per i prossimi dodici mesi. In inglese forward.

Gli analisti si aspettano che l'utile per azione di Velonda salga dell'8%, da 0,75 a 0,81 €.

$$\text{P/E atteso} = \frac{12}{0{,}81} = 14{,}8$$

| | Pedalta | Velonda | Nordciclo |
|---|---|---|---|
| P/E passato | 20 | 16 | 10 |
| P/E atteso | 17,4 | 14,8 | 9,8 |

Il primo parte da un fatto, il secondo da una previsione, che può essere sbagliata. Se gli utili crescono, quello atteso è il più basso dei due: è quello che usa chi vuole far sembrare conveniente un'azione.

Quando senti «ha un P/E di 12», la prima domanda è: **su quali utili?**'''),
    N(r'''
Un'azione costa 30 €. Negli ultimi dodici mesi l'utile per azione è stato 2 €. Per i prossimi dodici mesi gli analisti si aspettano una crescita del 25%.

Quanto vale il P/E atteso?''', 12, '',
      r'''
Prima l'utile per azione atteso, poi il rapporto con il prezzo.

$$\text{EPS atteso} = 2 \times 1{,}25 = 2{,}50$$

$$\text{P/E atteso} = \frac{30}{2{,}50} = 12$$

Il P/E atteso è **12**. Quello passato è \(\dfrac{30}{2} = 15\): stessa azione, stesso prezzo, due numeri. Chi li confonde sbaglia del 25%.'''),
    Q(r"Due aziende dello stesso settore, con gli stessi debiti. Alfa ha un P/E di 8 e utili che scendono del 10% l'anno. Beta ha un P/E di 24 e utili che crescono del 25% l'anno. Se i prezzi restano fermi, quale delle due avrà il P/E più basso tra quattro anni? Ti servono \(0{,}9^4 \approx 0{,}66\) e \(1{,}25^4 \approx 2{,}44\).",
      ['Alfa: parte da 8 e resta la più economica', 'Beta: i suoi utili crescono abbastanza da scendere sotto Alfa', 'Nessuna delle due cambia: a prezzo fermo il P/E resta uguale'], 1,
      r"Alfa: gli utili scendono a 0,66 volte quelli di oggi e il P/E sale a \(\dfrac{8}{0{,}66} \approx 12\). Beta: gli utili salgono a 2,44 volte e il P/E scende a \(\dfrac{24}{2{,}44} \approx 9{,}8\). In quattro anni la più cara è diventata la più economica, senza che il prezzo si muovesse.",
      no=["Stai guardando solo il numero di oggi. Con gli utili che scendono del 10% l'anno, lo stesso prezzo diventa ogni anno più caro.", None, 'Il P/E ha due pezzi: il prezzo sopra e gli utili sotto. Se il prezzo sta fermo e gli utili cambiano, il P/E cambia.']),
    Q("Un sito di Borsa mostra per un'azienda un P/E di 6. Leggendo i conti scopri che metà dell'utile di quest'anno viene dalla vendita di un terreno. Con quale P/E la confronti con le concorrenti?",
      ['6', '12', '3'], 1,
      r"Togli il guadagno che non si ripete: l'utile ripetibile è la metà, quindi lo stesso prezzo vale il doppio delle volte, \(6 \times 2 = 12\). Il P/E serve a dire quanto paghi gli utili che l'azienda sa rifare ogni anno.",
      no=["È il numero che trovi ovunque, ed è quello sbagliato: conta come utile un guadagno che l'anno prossimo non ci sarà.", None, "Hai corretto nel verso sbagliato. Se togli una parte dell'utile, il numero sotto la frazione diventa più piccolo e il P/E sale."]),
    Q("Un produttore di acciaio ha appena chiuso l'anno migliore della sua storia e ha un P/E di 5. Un amico ti dice: «A cinque volte gli utili è regalata». Qual è l'obiezione più forte?",
      ['Nessuna: sotto 10 un P/E è sempre un affare', 'Gli utili sono al massimo del ciclo: se tornano normali, lo stesso prezzo vale un P/E molto più alto', 'Per chi produce acciaio il P/E non si può calcolare'], 1,
      "L'acciaio segue l'economia: dopo un anno record gli utili di solito scendono. Se si dimezzano, lo stesso prezzo vale 10 volte gli utili; se tornano a un terzo, 15. Un P/E bassissimo su utili da record è spesso un avviso, non un regalo.",
      no=["È la trappola di questa lezione. Un P/E basso dice che il mercato non si fida di quegli utili: prima di comprare bisogna capire perché.", None, "Si calcola benissimo. Il problema non è il conto: è l'utile che ci metti sotto, che in un anno record non è quello normale."]),
    Q("Beta ha un P/E di 22. Decidi di comprarla solo se tra cinque anni, al prezzo di oggi, il suo P/E sarà sceso a 11. Di quanto devono crescere gli utili perché succeda?",
      ["Di quasi il 15% l'anno: devono raddoppiare", 'Del 50% in tutto', "Del 22% l'anno, come il P/E"], 0,
      r"Perché il P/E si dimezzi a prezzo fermo, gli utili devono **raddoppiare**. Raddoppiare in cinque anni vuol dire crescere di quasi il 15% l'anno (con la regola del 72: \(72 : 5 = 14{,}4\)). Ora la domanda è concreta: Beta può crescere del 15% l'anno per cinque anni? Così si legge un P/E alto: si tira fuori la crescita che c'è dentro, e si decide se crederci.",
      no=[None, r"Con utili più alti del 50% il P/E scende a \(\dfrac{22}{1{,}5} \approx 14{,}7\), non a 11. Per dimezzare il P/E gli utili devono raddoppiare.", "Il P/E non è un tasso di crescita: sono due numeri di natura diversa. Qui serve il raddoppio degli utili in cinque anni."], mossa='decisione'),
  ], "Il P/E è il prezzo diviso l'utile per azione. Non dice se un'azione è cara: dice quanta crescita e quanta fiducia ci sono dentro il prezzo. Uno basso può essere una trappola (utili gonfiati, anno record, crescita che non c'è), uno alto può essere un affare se la crescita arriva. Prima di usarlo: utili puliti, anno normale, passato o atteso, aziende simili.",
     idea="Un P/E basso vuol dire che l'azione costa poco: è un affare."),
]
