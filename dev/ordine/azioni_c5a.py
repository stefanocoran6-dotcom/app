# Capitolo 5 di «Azioni», parte 1: prezzo e valore. Le lezioni si scrivono qui; azioni_src.py le mette insieme.
# Dalla versione 61 seguono lo standard di dev/SCRITTURA.md: ogni lezione dichiara l'idea che rovescia e ha le cinque mosse.
from lezioni_lib import Q, P, F, G, BK, N, LF
from azioni_dati import scheda

LEZIONI = [
  # ---------------------------------------------------------------------------------------------------
  LF('az-5-01', 'P≠V', 'Prezzo e valore non sono la stessa cosa', 8, [
    G("Ieri un'azione Velonda costava 12 €. Oggi costa 9 €: il 25% in meno, e sull'azienda non è uscita nessuna notizia. È diventata un affare?",
      "Le prime due risposte sono le più comuni, e sbagliano per lo stesso motivo: guardano solo il **prezzo**.\n\nUn prezzo, da solo, non è né caro né economico. Lo diventa quando lo metti accanto a un altro numero, che sullo schermo non c'è: il **valore**.",
      options=['Sì: la stessa azienda costa un quarto in meno', "No: se è scesa così tanto, un motivo c'è", 'Non si può dire: manca un numero'], ans=2, mossa='trappola'),
    P('Nora e la sua bici', r'''
Nora ha 29 anni e va al lavoro in bici elettrica. La sua bici è una **Velonda**: un'azienda italiana che produce bici da città, quotata in Borsa.

Nora ha messo da parte 3.000 € e sta pensando di comprare azioni Velonda. Ha già guardato che cosa produce l'azienda, in che settore lavora e come se la cava contro i concorrenti. Le piace.

Resta la domanda più difficile. Oggi un'azione Velonda costa **12 €**: è tanto o poco?

[fig]

Per rispondere le serve il numero che manca: quanto **vale** un'azione Velonda. In questo capitolo impari a stimarlo come fa chi valuta le aziende di mestiere. Questa è la scheda di Velonda: la ritroverai in ogni lezione.

Velonda e i suoi concorrenti sono inventati per questo corso. I metodi sono quelli veri.''',
      fig=scheda("Prezzo di un'azione", tutta=True)),
    P('Il prezzo lo leggi, il valore lo stimi', r'''
Di un'azione esistono due numeri diversi.

Il **prezzo** è la cifra a cui l'azione si scambia in Borsa in questo momento. Nasce dall'incontro tra chi compra e chi vende, e cambia di continuo. Lo leggi su uno schermo.

Il **valore intrinseco** è quanto vale l'azione per quello che l'azienda darà ai suoi soci negli anni: utili, dividendi, crescita. Non è scritto da nessuna parte: va **stimato**, facendo i conti.

| | Prezzo | Valore |
|---|---|---|
| Dove sta | Sullo schermo | In una stima |
| Chi lo fa | Il mercato | Chi fa i conti |
| Si muove | Di continuo | Piano |

Sul prezzo non si discute: è un fatto. Sul valore sì: due persone serie possono arrivare a due cifre diverse.

Chi investe guadagna o perde sulla distanza tra questi due numeri.'''),
    P('Perché i due numeri si allontanano', r'''
Il valore dipende dagli utili dei prossimi dieci o vent'anni: da un giorno all'altro cambia pochissimo. Il prezzo nasce ogni minuto da chi, in quel minuto, vuole comprare o vendere.

[fig]

E chi compra o vende lo fa anche per motivi che con l'azienda c'entrano poco:

• la paura dopo una brutta giornata di Borsa
• l'entusiasmo per un settore di moda
• un grande fondo che deve vendere in fretta

Benjamin Graham, il maestro di Warren Buffett, lo diceva più o meno così: nel breve il mercato è una macchina che conta i voti, nel lungo è una bilancia che pesa.

Quanto in fretta il prezzo torni vicino al valore è una delle grandi discussioni della finanza. La trovi nel capitolo 10, «Posso battere il mercato?».''',
      fig=F([('Lunedì', '12,00 €', [(12, 'Prezzo', 'az')]), ('Martedì', '10,80 €', [(10.8, 'Prezzo', 'az')]), ('Mercoledì', '11,70 €', [(11.7, 'Prezzo', 'az')]), ('Giovedì', '12,60 €', [(12.6, 'Prezzo', 'az')]), ('Venerdì', '11,90 €', [(11.9, 'Prezzo', 'az')])],
            cap='Cinque giorni, cinque prezzi. Le bici vendute in quei cinque giorni sono le stesse.'), mossa='perche'),
    P('È successo davvero: 19 ottobre 1987', r'''
Lunedì 19 ottobre 1987 il Dow Jones, l'indice di trenta grandi aziende americane, perde il **22,6%** in una sola seduta. È ancora oggi la sua giornata peggiore.

Quel lunedì non esce nessuna notizia capace di togliere più di un quinto del valore a tutte quelle aziende in poche ore. Le fabbriche sono le stesse del venerdì, i clienti anche. A spingere giù i prezzi sono le vendite stesse: più i prezzi scendono, più i programmi automatici dei grandi fondi vendono.

In due sedute l'indice recupera più di metà della caduta. In meno di due anni la Borsa americana è sopra i massimi di prima.

Quel giorno è crollato il prezzo. Il valore, se è sceso, è sceso di molto meno.''', mossa='mondo', fonte='lunedi-nero-1987'),
    P('Il margine di sicurezza', r'''
Tutto il gioco sta nel confrontare i due numeri. Se il valore stimato è più alto del prezzo l'azione è **sottovalutata**, se è più basso è **sopravvalutata**, se sono vicini è **al prezzo giusto**.

Un analista stima che un'azione Velonda valga 15 €. In Borsa costa 12 €.

[fig]

Per lui è sottovalutata. Ma una stima può sbagliare: un altro analista, più prudente, potrebbe arrivare a 11 €. Per questo chi investe vuole un cuscinetto tra la sua stima e il prezzo che paga: il **margine di sicurezza**.

$$M = \frac{V - P}{V}$$

\(V\) = valore stimato, \(P\) = prezzo, \(M\) = margine di sicurezza.

$$M = \frac{15 - 12}{15} = 20\%$$

Quanto margine serve? Poco per un'azienda stabile, con utili regolari. Molto di più per un'azienda giovane, dove ogni previsione è incerta.''',
      fig=F([('Valore stimato', '15 €', [(15, "Stima dell'analista", 'menta')]), ('Prezzo in Borsa', '12 €', [(12, 'Prezzo', 'az')])])),
    N(r'''
Un'analista stima che un'azione valga 40 €. In Borsa l'azione costa 30 €.

Quanto vale il margine di sicurezza, in percentuale del valore stimato?''', 25, '%',
      r'''
$$M = \frac{V - P}{V}$$

\(V\) = valore stimato (40 €), \(P\) = prezzo (30 €).

$$M = \frac{40 - 30}{40} = 25\%$$

Il prezzo è il **25%** sotto la stima. Attenzione a dividere per il valore stimato e non per il prezzo: con il prezzo uscirebbe 33%.'''),
    P('E se a sbagliare sei tu?', r'''
Hai fatto i conti e la tua stima è più alta del prezzo. Viene da pensare che il mercato sbagli. Ma il mercato sono migliaia di persone che fanno i tuoi stessi conti, spesso con più informazioni. Prima di fidarti, quattro domande.

**1. Quanto è grande la distanza?** Un 5% sta dentro l'errore di qualunque stima. Un 40% merita attenzione.

**2. Quanto sono solide le ipotesi?** Cambiale un po' e guarda se la conclusione resta in piedi.

**3. Quanti stanno guardando?** Una grande azienda è studiata ogni giorno da decine di analisti: è difficile che abbiano sbagliato tutti. Una piccola, seguita da pochi, ha più spesso un prezzo lontano dal valore.

**4. Perché il prezzo dovrebbe muoversi?** Se nessun altro se ne accorge, un'azione sottovalutata può restarlo per anni.

Prezzo e valore sono due numeri diversi. Non vuol dire che il tuo sia quello giusto.''', mossa='rovescio'),
    BK('Che cosa ti dice questa frase?', ['È cara', 'È un affare', 'Ancora niente'], [
      ('Costa 30 €. La tua stima, fatta con ipotesi prudenti, è 45 €', 1, 'Prezzo molto sotto il valore stimato: è sottovalutata, con un margine del 33%.'),
      ('Un anno fa costava 80 €, oggi 30 €', 2, 'Il prezzo di un anno fa non è un valore: forse allora era troppo alto.'),
      ('Costa 30 €. La tua stima è 22 €', 0, 'Prezzo sopra il valore stimato: è sopravvalutata.'),
      ('Costa solo 2 € ad azione', 2, 'Un prezzo basso in euro non dice niente: conta che cosa compri con quei 2 €. Lo vedi nella lezione sulla capitalizzazione.'),
      ('Ha appena toccato il prezzo più alto della sua storia', 2, 'Può essere cara, o può valere ancora di più: senza una stima del valore non lo sai.')],
      after='Solo due frasi su cinque dicevano qualcosa: quelle con un valore accanto al prezzo.'),
    Q("Un'azione è scesa del 60% in un anno. Un amico ti dice: «Adesso è a sconto». Che cosa manca al suo ragionamento?",
      ['Niente: dopo un calo così è difficile perdere ancora', 'Una stima del valore: il prezzo di un anno fa non è un punto di riferimento', 'Il prezzo di due anni fa, per vedere la tendenza'], 1,
      "«A sconto» ha senso solo rispetto a un valore. Il prezzo di un anno fa non lo è: forse allora l'azione era troppo cara, forse nel frattempo gli utili sono crollati. Un'azione scesa del 60% può scendere di un altro 60%.",
      no=["Un'azione scesa del 60% può perdere ancora il 60% di quello che resta. Un calo passato non mette nessun pavimento sotto il prezzo.", None, 'Altri prezzi passati non aiutano: sono sempre prezzi. Serve un numero di natura diversa, il valore stimato.']),
    Q("Stimi che un'azione valga 50 €. In Borsa costa 48 €. Che cosa conclude un investitore prudente?",
      ['Che è un affare: costa meno di quanto vale', "Che la distanza è troppo piccola: sta dentro l'errore della stima", 'Che il mercato ha sbagliato il prezzo'], 1,
      r"Il margine di sicurezza è \(\dfrac{50 - 48}{50} = 4\%\). Un cuscinetto così sottile sparisce al primo errore nelle ipotesi. Per chi è prudente questa azione è al prezzo giusto, non sottovalutata.",
      no=["Sarebbe un affare se la tua stima fosse esatta al centesimo. Nessuna stima lo è: con un errore del 5% l'affare sparisce.", None, "Con due euro di distanza su cinquanta è molto più probabile che l'errore stia nella stima, che è tua, e non nel prezzo, che è di tutti."]),
    Q('Per quale azienda è più facile che il prezzo sia lontano dal valore?',
      ['Una grande azienda, seguita ogni giorno da quaranta analisti', 'Una piccola azienda, seguita da un solo analista', 'È uguale: il mercato sbaglia allo stesso modo con tutte'], 1,
      "Più persone studiano un'azienda, più in fretta le notizie e i conti finiscono nel prezzo. Le aziende piccole e poco seguite sono quelle dove un prezzo sbagliato può restare lì più a lungo. Vale anche al contrario: lì è più facile che a sbagliare sia tu.",
      no=['Quaranta persone che rifanno gli stessi conti ogni giorno lasciano pochi errori in giro: le notizie finiscono nel prezzo in fretta.', None, 'Il mercato non è uguale dappertutto: dove guardano in pochi, un prezzo sbagliato resta lì più a lungo.']),
    Q('Hai stimato che un\'azione valga 20 €. La tua regola: compri solo con un margine di sicurezza di almeno il 25%. Oggi costa 17 €. A quale prezzo scatta il tuo acquisto?',
      ['15 €', '12,75 €', '13,60 €'], 0,
      r"Il margine si misura sul valore stimato: \(20 \times (1 - 0{,}25) = 15\). A 17 € il margine è solo \(\dfrac{20 - 17}{20} = 15\%\): per la tua regola non basta. Aspetti, oppure rifai i conti. È così che una stima diventa una decisione: un prezzo scritto prima, a mente fredda.",
      no=[None, 'Hai tolto il 25% dal prezzo di oggi, 17 €. Il margine si misura sul valore stimato: 20 € meno un quarto.', 'Hai diviso il prezzo per 1,25. Il margine di sicurezza parte dal valore stimato: un quarto di 20 fa 5, e 20 meno 5 fa 15.'], mossa='decisione'),
  ], "Il prezzo lo leggi, il valore lo stimi: sono due numeri diversi, e un prezzo da solo non è né caro né economico. Se la stima è più alta del prezzo l'azione è sottovalutata. Ma una stima può sbagliare: serve un margine di sicurezza, più largo quanto più la stima è incerta, e una risposta alla domanda «perché dovrei avere ragione io?».",
     idea="Il prezzo di Borsa dice quanto vale un'azienda: se scende vale meno, e se è sceso tanto è un affare."),

  # ---------------------------------------------------------------------------------------------------
  LF('az-5-02', 'V?', 'Di quale valore parliamo?', 8, [
    G("In Borsa un'azione Velonda costa 12 €. Un grande gruppo di biciclette offre 15 € per ogni azione, a patto di comprarle tutte. Chi dei due sta sbagliando il prezzo?",
      "In Borsa compri un pezzetto di Velonda, senza comandare. Il gruppo compra **tutta** Velonda: decide lui, e può unirla alla propria azienda. Stessa azione, due valori.\n\nPrima di chiedersi quanto vale una cosa bisogna chiedersi: **per chi**, e **per farne che cosa**.",
      options=['Il gruppo: paga 15 € una cosa che ne vale 12', 'La Borsa: se qualcuno offre 15 €, il prezzo giusto era 15', 'Nessuno dei due: stanno comprando cose diverse'], ans=2, mossa='trappola'),
    P("Un'azienda che continua a lavorare", r'''
Quasi sempre chi valuta un'azienda dà per scontato che continuerà a lavorare: a produrre, a vendere, a guadagnare. È il **valore in continuità**.

In questo caso l'azienda vale per gli utili che produrrà negli anni, non per le cose che possiede. Fabbriche, magazzino e marchio contano perché insieme fanno guadagnare.

È l'ipotesi che sta dietro a quasi tutti i metodi di questo capitolo. Quando Nora si chiede se 12 € sono tanti o pochi, sta pensando a una Velonda che tra dieci anni fa ancora bici.

Non è però l'unica ipotesi possibile.'''),
    P("Se l'azienda chiudesse domani", r'''
Il **valore di liquidazione** è quello che resterebbe ai soci se l'azienda chiudesse, vendesse tutto quello che ha e pagasse tutti i debiti.

Per Velonda, un'ipotesi:

• vendendo in fretta fabbriche, magazzino e marchio si incassano 200 milioni
• i debiti da pagare, tutti, sono 130 milioni
• ai soci restano \(200 - 130 =\) **70 milioni**

Le azioni sono 20 milioni: \(\dfrac{70}{20} =\) **3,50 € per azione**.

In Borsa l'azione ne costa 12. Il motivo è semplice: un'azienda che funziona vale più dei suoi pezzi venduti uno per uno, perché ogni anno produce utili.

Di solito, quindi, il valore di liquidazione fa da pavimento. Ma non sempre: un'azienda che perde soldi ogni anno può valere più chiusa che aperta. Quando succede, ai soci converrebbe venderne i pezzi.''', mossa='rovescio'),
    N(r'''
Un'azienda in difficoltà sta per chiudere. Vendendo tutto quello che ha incasserebbe 90 milioni. I debiti da pagare sono 60 milioni e le azioni sono 10 milioni.

Quanto vale il valore di liquidazione, in euro per azione?''', 3, '€',
      r'''
Prima quello che resta ai soci, poi la divisione per il numero di azioni.

$$\frac{90 - 60}{10} = 3$$

Ai soci restano 30 milioni: **3 € per azione**. Prima si pagano i debiti, e solo quello che avanza va ai soci.'''),
    P('Il valore per chiunque e il valore per uno solo', r'''
C'è una seconda distinzione: per **chi** vale.

Il **valore equo** (in inglese fair value) è il prezzo su cui si metterebbero d'accordo un compratore e un venditore qualunque, tutti e due informati e nessuno dei due costretto a concludere. È il valore per chiunque.

Il **valore d'investimento** è quanto vale l'azienda per un compratore preciso, con i suoi progetti. Può essere più alto.

Un esempio. Un grande gruppo di biciclette compra Velonda e unisce le due reti di negozi: risparmia 6 milioni di costi l'anno. Quei risparmi si chiamano **sinergie**, e li può ottenere solo lui. Per quel gruppo Velonda vale più che per Nora o per chiunque altro.'''),
    P('Che cosa compra chi paga di più', r'''
Il gruppo offre 15 € per un'azione che in Borsa ne costa 12. La differenza si chiama **premio di controllo**:

$$\frac{15 - 12}{12} = 25\%$$

Sono 3 € per 20 milioni di azioni: **60 milioni** più del prezzo di Borsa. Che cosa compra con quei 60 milioni?

• **Il comando.** Nora, con le sue poche azioni, non decide niente. Chi le ha tutte sceglie i dirigenti, cambia la strategia, decide i dividendi.
• **Le sinergie.** Con 6 milioni di risparmi l'anno, in dieci anni il premio è ripagato.

Il premio non dice che il prezzo di Borsa fosse sbagliato. In Borsa si scambiano piccole quote, senza comando: è un'altra merce.''', mossa='perche'),
    P('Quattro domande, quattro valori', r'''
Ecco le cifre di Velonda viste fin qui, una sotto l'altra.

[fig]

| Valore | La domanda |
|---|---|
| Di liquidazione | Quanto resta se chiude? |
| In continuità | Quanto vale se va avanti? |
| Equo | Quanto vale per chiunque? |
| D'investimento | Quanto vale per quel compratore? |

Nel resto del capitolo cerchiamo il valore di Velonda **in continuità**, per una piccola socia come Nora. È la domanda di chi compra azioni in Borsa.''',
      fig=F([('Se chiude e vende tutto', '3,50 €', [(3.5, 'Liquidazione', 'giallo')]), ('In Borsa, oggi', '12 €', [(12, 'Prezzo', 'az')]), ('Per il gruppo che la vuole tutta', '15 €', [(15, 'Offerta', 'pesca')])])),
    P('È successo davvero: HP e Autonomy', r'''
Agosto 2011. Il gruppo americano HP annuncia che comprerà Autonomy, una società inglese di programmi per le aziende: circa 10 miliardi di dollari, con un premio intorno al 60% sul prezzo di Borsa.

Novembre 2012, quindici mesi dopo. HP toglie dal proprio bilancio **8,8 miliardi** di dollari di quel valore: gran parte di quello che aveva pagato. Dice che più di 5 dipendono da conti gonfiati da chi vendeva. Seguono anni di cause.

Comunque sia andata, il punto è questo: il valore per un compratore preciso è una stima come le altre, fatta in più con la fretta di chi vuole chiudere l'affare. Se la stima è sbagliata, il premio è il primo a sparire.

E quando i compratori sono più d'uno, la gara la vince chi ha fatto la stima più alta. Cioè, spesso, chi ha sbagliato di più.''', mossa='mondo', fonte='hp-autonomy-2011'),
    BK('Quale valore serve?', ['Continuità', 'Liquidazione', 'Compratore'], [
      ("Nora compra cento azioni di un'azienda sana", 0, "Un'azienda sana continuerà a lavorare: vale per gli utili che farà."),
      ("Un tribunale vende i macchinari di un'azienda fallita", 1, "L'azienda non lavora più: conta solo quanto si ricava vendendo i pezzi."),
      ('Un concorrente calcola quanto risparmia unendo le due reti di negozi', 2, 'Sono sinergie: valgono solo per quel compratore.'),
      ('Un fondo valuta una catena di negozi che apre nuove sedi', 0, "Un'azienda che cresce si valuta in continuità."),
      ('Una fabbrica chiude e mette in vendita il capannone', 1, "Quando l'attività si ferma si guarda al valore di liquidazione."),
      ('Un gruppo straniero paga di più per entrare in un nuovo paese', 2, "Quel vantaggio vale solo per lui: è un valore d'investimento.")],
      after='Prima di chiedersi quanto vale, bisogna chiedersi: per chi, e per farne che cosa.'),
    Q("Un gruppo offre 26 € per azione per comprare un'intera azienda, che in Borsa quota 20 €. Quanto vale il premio di controllo?", ['6%', '23%', '30%'], 2,
      r"Il premio si misura sul prezzo di Borsa: \(\dfrac{26 - 20}{20} =\) **30%**. Chi vende confronta l'offerta con quello che ha in mano oggi.",
      no=['Sei è la differenza in euro. Il premio è quella differenza divisa per il prezzo di Borsa.', "Hai diviso per il prezzo offerto. Chi vende confronta l'offerta con quello che ha in mano oggi: si divide per il prezzo di Borsa.", None]),
    Q("In Borsa un'azione costa 5 €. Se l'azienda chiudesse oggi e vendesse tutto, ai soci resterebbero 8 € per azione. Che cosa sta dicendo il mercato?",
      ["Che ha sbagliato i conti: un'azienda non può valere di più da chiusa", "Che si aspetta altre perdite: restando aperta, l'azienda consuma quel patrimonio anno dopo anno", 'Che comprare a 5 € è un guadagno sicuro di 3 €'], 1,
      "Succede alle aziende che perdono soldi: ogni anno di attività mangia un pezzo di quello che possiedono. Il mercato non paga gli 8 € di oggi: paga quello che ne resterà. I 3 € di differenza si incassano solo se qualcuno decide di chiudere, e un piccolo socio non può deciderlo.",
      no=["Può, eccome: basta che ogni anno perda soldi. Allora da aperta distrugge valore, e vale più ferma che in movimento.", None, "Sarebbe sicuro solo se l'azienda chiudesse domani e incassasse davvero 8 €. Finché resta aperta e perde, quel patrimonio si assottiglia."]),
    Q("Hai cento azioni di un'azienda. Con i tuoi conti stimi che, restando com'è, valga 13 € per azione. Un gruppo offre 15 € a tutti i soci. Che cosa fai?",
      ['Accetto: 15 € è più di quanto vale nelle mie mani', 'Rifiuto: se lui offre 15 €, per me ne vale almeno 15', 'Rifiuto: prima o poi la Borsa arriverà a 15 € da sola'], 0,
      "Per il gruppo l'azienda vale più di 15 €, perché avrà il comando e le sinergie. Per te, che hai cento azioni e non decidi niente, vale quello che vale restando com'è: 13 €. L'offerta ti paga 2 € più di quello che hai in mano. Ogni valore ha il suo padrone: quello del gruppo non è il tuo.",
      no=[None, "Quel 15 contiene il comando e le sinergie, che sono del gruppo. Se l'offerta sparisce, a te restano azioni che secondo i tuoi stessi conti valgono 13 €.", "In Borsa si scambiano quote senza comando. Senza l'offerta il prezzo non ha motivo di salire sopra il valore che tu stesso hai stimato."], mossa='decisione'),
  ], "La parola valore ha più significati: in continuità o in liquidazione, per chiunque o per un compratore preciso. Chi compra tutta un'azienda paga di solito un premio, per il comando e le sinergie: e se ha sbagliato i conti è il primo a perderlo. In Borsa si cerca il valore in continuità, per un piccolo socio.",
     idea="Un'azienda ha un solo valore, e il prezzo più alto che qualcuno offre è quello giusto."),

  # ---------------------------------------------------------------------------------------------------
  LF('az-5-03', '1·2·3', 'Tre strade per stimare il valore', 7, [
    G("Tre analisti seri valutano un'azione Velonda partendo dagli stessi conti. Il primo dice 9 €, il secondo 12 €, il terzo 15 €. Che cosa è più probabile?",
      "A scuola un problema ha una soluzione sola. Il valore di un'azienda no: si stima per tre strade, e ogni strada risponde a una domanda diversa.\n\nChi valuta di mestiere non cerca la strada giusta: ne percorre più di una e guarda **dove le cifre si avvicinano**.",
      options=['Almeno due su tre hanno sbagliato i conti', 'Hanno preso strade diverse, e nessuno ha per forza sbagliato', 'Ha ragione chi è arrivato più vicino al prezzo di Borsa'], ans=1, mossa='trappola'),
    P('Tre domande diverse', r'''
Le strade per stimare un valore sono tre, e ognuna parte da una domanda.

| La strada e la sua domanda | Su Velonda |
|---|---|
| I soldi che arriveranno: quanto mi darà negli anni? | circa 12 € |
| Il confronto: quanto si pagano le aziende simili? | da 11 a 12,50 € |
| I pezzi: quanto vale quello che possiede? | 8 € |

Le cifre di Velonda sono quelle a cui arriverai tu, alla fine del capitolo.

Guarda la terza: 8 €, un terzo meno delle altre. Non è un errore. Quella strada conta capannoni, magazzino e cassa, ma non vede la cosa che per Velonda vale di più: la capacità di guadagnarci sopra ogni anno.

Tre domande diverse danno tre numeri diversi. Capire **perché** sono diversi vale più di ognuno dei tre.''', mossa='perche'),
    P('Prima strada: i soldi che arriveranno', r'''
Un'azione vale per i soldi che darà a chi la possiede: i **dividendi**, e il prezzo a cui un giorno verrà rivenduta.

Quei soldi arrivano in futuro, e un euro tra un anno vale meno di un euro oggi. Quindi si prevedono i soldi che arriveranno e li si riporta a oggi: è il conto dell'interesse composto che hai visto nelle Basi, fatto al contrario.

È la strada più completa, perché guarda proprio quello che interessa a un socio. È anche la più delicata. Su Velonda, se prevedi che i dividendi crescano del 5% l'anno il conto dà 12 €. Con il 4% dà 9,60 €. Con il 6% dà 16 €. Un solo punto di crescita sposta il valore anche di un terzo.

Va bene per aziende stabili, di cui si possono fare previsioni ragionevoli. La percorri nella parte 4, «I soldi che arriveranno».'''),
    P('Seconda strada: il confronto', r'''
La seconda strada non prevede il futuro: guarda **quanto paga oggi il mercato per aziende simili**.

Funziona come con le case. Per capire se un appartamento è caro si guarda il prezzo al metro quadro di quelli vicini. Per un'azienda si guarda quanto costa ogni euro di utile, di vendite o di patrimonio. Questi rapporti si chiamano **multipli**: il più famoso è il P/E.

È la strada più veloce e la più usata: è quella che trovi ogni giorno sui giornali. Ha un limite serio: se in quel momento tutte le aziende simili sono care, la stima esce cara anche lei, e nessun conto te lo segnala.

Va bene quando esistono aziende simili quotate in Borsa. La percorri nelle parti 2 e 3, «I multipli» e «Il valore d'impresa».'''),
    P('Terza strada: i pezzi', r'''
La terza strada guarda quello che l'azienda **possiede**: si stima quanto valgono oggi tutte le sue attività, una per una, e si tolgono tutti i debiti.

È la strada giusta quando il valore sta nelle cose: una società che possiede palazzi, o quote di altre società, o un'azienda che sta per chiudere.

È la meno adatta a un'azienda che vale per quello che sa fare. Un produttore di bici non è la somma di capannoni e magazzino: vale perché con quei capannoni guadagna. Per questo su Velonda dà la cifra più bassa.

La percorri nella parte 5, subito prima del caso finale.'''),
    P('È successo davvero: WeWork, 2019', r'''
WeWork affitta interi palazzi, li arreda e li riaffitta una scrivania alla volta. A gennaio 2019 chi la finanzia la valuta **47 miliardi** di dollari.

A settembre deve quotarsi in Borsa, e i nuovi investitori fanno i loro conti. L'azienda perde soldi e non si vede quando smetterà. Si comincia a parlare di **10-12 miliardi**: circa un quarto. La quotazione viene rinviata, poi ritirata.

In otto mesi i palazzi erano gli stessi. Era cambiato chi faceva i conti, e che cosa metteva al centro: i nuovi investitori guardavano le perdite.

Una valutazione non è una misura, come il peso. È la risposta a una domanda. Cambia la domanda, cambia il numero.''', mossa='mondo', fonte='wework-2019'),
    BK('Quale strada regge meglio?', ['Soldi futuri', 'Confronto', 'Pezzi'], [
      ('Una società che possiede solo palazzi affittati', 2, 'Il valore sta nelle cose, e i palazzi hanno un prezzo che si può stimare.'),
      ('Un acquedotto: incassi stabili da trent\'anni, nessuna azienda simile in Borsa', 0, 'Flussi prevedibili e nessun simile da guardare: si riportano a oggi i soldi che arriveranno.'),
      ('Un\'azienda giovane senza utili, con tre concorrenti quotate', 1, 'Senza utili le previsioni sono un salto nel buio: restano i prezzi delle aziende simili.'),
      ('Un\'azienda che sta per chiudere e vendere tutto', 2, 'Non produrrà più utili: conta quanto si ricava dai pezzi, tolti i debiti.'),
      ('Un ponte a pedaggio: incassi regolari per vent\'anni, niente di simile in Borsa', 0, 'Incassi prevedibili e niente con cui confrontarla: è il terreno dei soldi futuri.'),
      ('Una catena di pizzerie in perdita quest\'anno, con cinque catene simili in Borsa', 1, 'Un anno in perdita rende fragili le previsioni: i prezzi delle catene simili danno un riferimento.')]),
    P('Mai una strada sola', r'''
Chi valuta un'azienda di mestiere usa almeno due strade: una per ragionare, l'altra per controllare.

Se le cifre sono vicine, la stima è più solida. Ma non è una prova: se dentro due strade c'è la stessa ipotesi troppo ottimista, sbagliano insieme.

Se le cifre sono lontanissime, non si fa la media. Si cerca l'ipotesi che le separa: è lì che c'è qualcosa da capire.

In ogni caso il risultato non è un numero secco. È un **intervallo**: «tra 11 e 13 €» è una risposta più onesta di «12,37 €».

Alla fine del capitolo avrai percorso tutte e tre le strade su Velonda, e metterai le stime una accanto all'altra.''', mossa='rovescio'),
    Q("È il 2000. Un analista valuta una società internet con il confronto: applica i multipli delle altre società internet e conclude che il prezzo «è in linea con il settore». Dov'è il punto debole?",
      ['Se tutto il settore è troppo caro, il confronto dice solo che è cara quanto le altre', 'Il confronto richiede previsioni su molti anni', 'Per le società internet il confronto non si può usare'], 0,
      "Il confronto prende per buoni i prezzi delle aziende simili. Se in quel momento il mercato le paga troppo, l'errore passa pari pari nella stima: «in linea con il settore» non vuol dire «al prezzo giusto». Per accorgersene serve un'altra strada, che non parta dai prezzi degli altri.",
      no=[None, 'Le previsioni lontane sono il punto debole della prima strada, i soldi che arriveranno. Il confronto non prevede niente: guarda i prezzi di oggi.', 'Si può usare, ed è proprio quello che si faceva. Il problema non è lo strumento: è che misura tutto con un metro che in quel momento era sbagliato.']),
    Q("Un'azienda giovane non ha ancora utili e non paga dividendi, ma in Borsa sono quotate tre aziende molto simili. Qual è la strada più praticabile?",
      ['I soldi che arriveranno: basta prevedere i dividendi', 'Il confronto, usando un multiplo delle vendite', 'I pezzi: conta quello che possiede'], 1,
      "Senza utili e senza dividendi le previsioni sono un salto nel buio, e un'azienda giovane di solito possiede poco. Restano le aziende simili: si guarda quanto il mercato paga le loro vendite e si applica quel multiplo. È una stima grezza, ma parte da prezzi veri.",
      no=["Un'azienda giovane non paga dividendi e nessuno sa quando comincerà: la previsione sarebbe un salto nel buio.", None, "Un'azienda giovane di solito possiede poco: qualche computer, un ufficio in affitto. Il suo valore sta in quello che potrà diventare."]),
    Q('Hai due stime per la stessa azione: 11 € con il confronto e 19 € con i soldi che arriveranno. Che cosa fai?',
      ['Faccio la media: 15 €', "Cerco l'ipotesi che le allontana, prima di fidarmi di una delle due", 'Tengo la più alta: viene dalla strada più completa'], 1,
      "Due strade così lontane dicono che una delle ipotesi non regge: forse una crescita troppo generosa nella prima, forse aziende poco simili nella seconda. La media nasconde il problema invece di risolverlo. Trovata l'ipotesi, le due cifre si avvicinano: l'intervallo che resta è la tua risposta.",
      no=['La media di una stima giusta e di una sbagliata è una stima sbagliata a metà. Prima va capito perché sono così lontane.', None, 'Più completa non vuol dire più giusta: è anche la strada dove un punto di crescita in più sposta il valore di un terzo.'], mossa='decisione'),
  ], "Il valore si stima per tre strade: i soldi che arriveranno riportati a oggi, il confronto con aziende simili, il valore dei pezzi. Danno numeri diversi perché rispondono a domande diverse, e ognuna ha un punto in cui cede. Chi valuta sul serio ne usa almeno due, cerca l'ipotesi che le separa e conclude con un intervallo.",
     idea="Esiste un metodo che dà il valore giusto: se due stime sono diverse, una è sbagliata."),
]
