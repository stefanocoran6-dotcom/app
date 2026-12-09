# Capitolo 6 di «Azioni», parte 1: la strada di un ordine. Standard di dev/SCRITTURA.md. I numeri del libro degli ordini di Velonda stanno in azioni_dati.py.
from lezioni_lib import Q, P, F, G, BK, OR, N, LF
from azioni_dati import scheda

LEZIONI = [
  # ---------------------------------------------------------------------------------------------------
  LF('az-6-01', 'chi?', 'Chi c\'è tra te e la Borsa', 9, [
    G("Nora ha deciso: compra 250 azioni Velonda. Apre la app della sua banca, cerca Velonda, preme «Compra». Da chi sta comprando le azioni?",
      "Non dalla banca, e non dalla Borsa. Le compra da **un altro investitore**, che in quel momento ha deciso di vendere. Nora non saprà mai chi è.\n\nLa banca porta l'ordine. La Borsa fa incontrare chi compra e chi vende. E tra i due, senza che si veda, lavorano altri due soggetti. In questa lezione li conosci tutti, e scopri perché servono.",
      options=['Dalla sua banca, che le ha in magazzino', 'Dalla Borsa', 'Da un altro investitore, che non conoscerà mai'], ans=2, mossa='trappola'),
    P('Nora ha deciso', r'''
Nora ha 29 anni, va al lavoro in bici elettrica e ha 3.000 € da parte. La sua bici è una **Velonda**: un'azienda italiana di bici da città, quotata in Borsa.

Ha studiato l'azienda e ha fatto i conti: per lei 12 € ad azione sono un prezzo onesto. Non un affare, ma le va bene.

[fig]

Adesso viene la parte che sembra banale: comprare. Si preme un tasto, no?

Sì. Ma dietro quel tasto c'è una strada lunga, e lungo quella strada si possono perdere soldi senza accorgersene: nel prezzo, nel tipo di ordine, nei costi. Questo capitolo la percorre tutta.

Velonda e le altre aziende della storia sono inventate per questo corso. Le regole dei mercati sono quelle vere.''',
      fig=scheda("Prezzo di un'azione", 'Numero di azioni')),
    P('Quattro soggetti in fila', r'''
Tra Nora e chi le vende le azioni ci sono quattro soggetti, ognuno con un compito.

**1. L'intermediario.** La banca, o una società specializzata che in inglese si chiama broker. Solo lui può portare ordini in Borsa. Riceve l'ordine di Nora, lo trasmette, e tiene il suo **conto titoli**.

**2. Il mercato.** La Borsa: il sistema dove gli ordini di chi compra incontrano quelli di chi vende.

**3. La controparte centrale.** Si chiama anche cassa di compensazione. Appena due ordini si incontrano, si mette in mezzo: compra da chi vende e vende a chi compra.

**4. Il depositario centrale.** È il registro dei titoli. Le azioni non sono fogli di carta: sono scritture in questo registro, a nome degli intermediari, che a loro volta le registrano a nome dei clienti.

Nessuno dei quattro possiede le azioni che Nora compra. Sono la strada, non il venditore.'''),
    P('Perché serve qualcuno in mezzo', r'''
Lo scambio vero, soldi contro azioni, non avviene nell'istante in cui Nora preme il tasto. Avviene dopo: oggi in Europa **due giorni lavorativi** più tardi. Si chiama **regolamento**.

In quei due giorni Nora e il venditore sono legati da una promessa. E non si conoscono.

E se il venditore, nel frattempo, fallisce? O se il prezzo sale a 14 € e lui ci ripensa?

Qui entra la **controparte centrale**. Dal momento dello scambio, per Nora il venditore è lei, e per il venditore la compratrice è lei. Se uno dei due non mantiene, paga la controparte centrale.

Per poterlo fare chiede **garanzie** agli intermediari: soldi da depositare ogni giorno, tanto più alti quanto più i prezzi si muovono.

Senza questo meccanismo, per comprare un'azione dovresti fidarti di uno sconosciuto. Con lui, ti basta fidarti del sistema.''', mossa='perche'),
    OR("Metti in ordine la strada dell'ordine di Nora", ['Nora dà l\'ordine alla sua banca', 'La banca lo trasmette alla Borsa', "In Borsa l'ordine incontra quello di un venditore", 'La controparte centrale si mette in mezzo e garantisce lo scambio', 'Due giorni dopo: i soldi al venditore, le azioni sul conto titoli di Nora'],
       after="L'accordo sul prezzo è immediato. Lo scambio vero arriva due giorni dopo."),
    P('È successo davvero: il giorno in cui si poteva solo vendere', r'''
Gennaio 2021. Moltissimi piccoli investitori comprano azioni GameStop, una catena americana di negozi di videogiochi. A inizio mese l'azione valeva meno di 20 dollari. Il 27 gennaio chiude a 347,51.

Con prezzi così agitati, la cassa di compensazione americana ha bisogno di più garanzie. Quel giorno, fuori programma, ne chiede a 36 intermediari: **6,9 miliardi di dollari** in tutto.

Il 28 gennaio alcuni intermediari decidono che su GameStop i clienti possono **solo vendere**. Comprare, no. Tra loro c'è Robinhood, una app molto usata dai piccoli investitori. Spiegheranno la scelta proprio con le garanzie da versare.

Quel giorno l'azione tocca 483 dollari e chiude a 193,60.

Chi voleva comprare aveva i soldi sul conto. A fermarlo non è stato il mercato, ma un pezzo della strada che non sapeva nemmeno di percorrere.''', mossa='mondo', fonte='gamestop-garanzie-2021'),
    P('Il rovescio: garantito lo scambio, non il resto', r'''
La catena garantisce una cosa precisa: che uno scambio concluso arrivi in fondo. Non garantisce altro.

**Non garantisce il prezzo.** Se compri a 12 € e il giorno dopo l'azione vale 10 €, lo scambio va a buon fine lo stesso. A 12 €.

**Non garantisce che tu possa sempre operare.** Il tuo intermediario può fermarsi: per un guasto, per le sue regole interne o, come nel 2021, per le garanzie che gli vengono chieste.

**Non ti mette al riparo dalla scelta dell'intermediario.** Per legge le azioni che tiene per te restano tue, separate dai suoi beni: se fallisce, non finiscono ai suoi creditori. Ma riaverle può richiedere tempo.

Per questo l'intermediario non si sceglie solo dal prezzo. Conta anche che cosa succede nei giorni difficili, che sono quelli in cui ti serve di più.''', mossa='rovescio'),
    BK('Chi fa che cosa?', ['La banca di Nora', 'La Borsa', 'Chi fa da garante'], [
      ("Riceve l'ordine di Nora", 0, "È l'intermediario: il solo che parla con il cliente."),
      ('Fa incontrare gli ordini di chi compra e di chi vende', 1, 'È il lavoro del mercato.'),
      ('Si mette in mezzo e paga se una delle due parti non mantiene', 2, 'È la controparte centrale: permette di scambiare tra sconosciuti.'),
      ('Tiene il conto titoli di Nora', 0, "Le azioni sono registrate a suo nome presso l'intermediario."),
      ('Chiede garanzie più alte quando i prezzi si agitano', 2, 'Più i prezzi si muovono, più rischia la controparte centrale.'),
      ('Rende pubblici i prezzi a cui si è scambiato', 1, 'I prezzi nascono lì, e lì diventano visibili a tutti.')]),
    Q("Nora compra lunedì 250 azioni a 12 €. Martedì il prezzo sale a 14 €. Il venditore vorrebbe tirarsi indietro. Che cosa succede?",
      ['Lo scambio salta: non era ancora stato regolato', 'Niente: lo scambio è concluso, e la controparte centrale garantisce che arrivi in fondo a 12 €', 'Nora deve pagare 14 €'], 1,
      "Il prezzo si è fissato lunedì, nel momento in cui i due ordini si sono incontrati. I due giorni servono solo a completare lo scambio. Se il venditore non consegna, ci pensa la controparte centrale: è per questo che esiste.",
      no=["Il regolamento arriva dopo, ma l'accordo è già chiuso. Se si potesse ripensarci, nessuno saprebbe mai a che prezzo ha comprato.", None, 'Il prezzo è quello di lunedì. Quello che succede dopo riguarda Nora da proprietaria: il guadagno è suo.']),
    Q("Perché, in un periodo di prezzi molto agitati, la controparte centrale chiede più garanzie agli intermediari?",
      ['Per guadagnare di più dalle commissioni', 'Perché tra lo scambio e il regolamento il prezzo può muoversi molto: se qualcuno non mantiene, coprire il buco costa di più', 'Per scoraggiare i piccoli investitori'], 1,
      "Se un compratore sparisce dopo aver comprato a 300 e il prezzo è sceso a 200, per chiudere lo scambio mancano 100 per azione. Più il prezzo salta, più grande può essere il buco. Le garanzie servono a coprirlo: per questo salgono quando i prezzi si agitano.",
      no=['Le garanzie non sono un guadagno: sono soldi degli intermediari, depositati e poi restituiti. Servono a coprire i buchi.', None, "La richiesta arriva agli intermediari, e dipende solo da quanto si muovono i prezzi. Che poi siano i clienti piccoli a sentirne l'effetto è una conseguenza."]),
    Q("Due intermediari. Il primo costa pochissimo, ma nei giorni più agitati ha già bloccato gli acquisti dei clienti. Il secondo costa qualcosa in più e non l'ha mai fatto. Nora vuole comprare Velonda e tenerla dieci anni. Che peso dà a questa differenza?",
      ['Decisivo: deve scegliere il secondo', 'Poco: compra una volta e tiene, e un blocco di qualche ora non cambia il suo risultato. Lo peserebbe molto di più se comprasse e vendesse spesso', 'Nessuno: gli intermediari sono tutti uguali'], 1,
      "Il rischio che l'intermediario si fermi pesa su chi deve operare proprio in quel momento. Nora compra una volta e tiene: per lei contano di più la solidità e i costi nel tempo. Ogni rischio va pesato su quello che devi fare tu, non in astratto.",
      no=['Sarebbe decisivo per chi compra e vende ogni giorno. Per chi compra una volta e tiene dieci anni, un blocco di qualche ora è un fastidio, non un danno.', None, "Non sono uguali: cambiano i costi, i servizi e quello che succede nei giorni difficili. La domanda è quanto ognuna di queste differenze pesa per te."], mossa='decisione'),
  ], "Chi compra un'azione in Borsa la compra da un altro investitore. In mezzo ci sono quattro soggetti: l'intermediario che porta l'ordine, la Borsa che fa incontrare gli ordini, la controparte centrale che garantisce lo scambio, il depositario che registra chi possiede. Lo scambio vero arriva due giorni dopo l'accordo. La catena garantisce che lo scambio vada a buon fine, non il prezzo, e non che tu possa sempre operare.",
     idea="Quando compro un'azione, me la vende la mia banca, o la Borsa."),

  # ---------------------------------------------------------------------------------------------------
  LF('az-6-02', 'D·L', 'Due prezzi, non uno', 8, [
    G("Sullo schermo: Velonda 12,00 €. Nora compra 250 azioni e, un secondo dopo, cambia idea e le rivende. Sullo schermo c'è ancora scritto 12,00 €. Lasciando stare le commissioni, quanto ha perso?",
      "Il numero sullo schermo è l'**ultimo prezzo** a cui qualcuno ha scambiato. Ma per comprare subito Nora paga il prezzo di chi vende, 12,02 €. E per vendere subito incassa il prezzo di chi compra, 11,98 €.\n\n4 centesimi per 250 azioni: **10 €**, spariti in un secondo senza che il prezzo si muovesse. Ogni azione ha due prezzi, non uno.",
      options=['Niente: il prezzo non si è mosso', '10 €', '250 €'], ans=1, mossa='trappola'),
    P('Il libro degli ordini', r'''
In Borsa non c'è un cartellino. C'è un elenco, aggiornato ogni istante, di tutti gli ordini in attesa: il **libro degli ordini**. Ecco quello di Velonda in questo momento.

| Chi compra | Prezzo | Chi vende |
|---|---|---|
| | 12,10 € | 300 azioni |
| | 12,05 € | 100 azioni |
| | 12,02 € | 100 azioni |
| 150 azioni | 11,98 € | |
| 200 azioni | 11,95 € | |
| 400 azioni | 11,90 € | |

Il prezzo più alto a cui qualcuno è disposto a comprare si chiama **denaro**: 11,98 €. Il più basso a cui qualcuno è disposto a vendere si chiama **lettera**: 12,02 €.

Chi vuole comprare **subito** paga la lettera. Chi vuole vendere **subito** incassa il denaro. Tra i due non c'è nessuno: lì, in questo momento, non si scambia.'''),
    P('La differenza è un costo', r'''
La distanza tra lettera e denaro si chiama **differenza denaro-lettera**. Quasi tutti usano la parola inglese: spread.

$$spread = Let - Den$$

\(Let\) = lettera, \(Den\) = denaro.

$$spread = 12{,}02 - 11{,}98 = 0{,}04 \text{ €}$$

Per confrontare azioni diverse si guarda in percentuale del prezzo di mezzo:

$$\frac{0{,}04}{12{,}00} = 0{,}33\%$$

È un costo che non compare in nessuna ricevuta. Chi compra e rivende lo paga tutto. Chi compra soltanto ne paga metà subito, perché entra due centesimi sopra il prezzo di mezzo, e l'altra metà il giorno che vende.

Perché esiste? Perché chi lascia un ordine in attesa offre un servizio: permette agli altri di scambiare quando vogliono. E si prende un rischio: che arrivi una notizia prima che lui possa ritirare l'ordine. Lo spread è la sua paga.''', mossa='perche'),
    P('Che cosa allarga la differenza', r'''
Lo spread non è uguale per tutte le azioni, e nemmeno per la stessa azione in ogni momento.

È **stretto** quando molti vogliono scambiare e l'incertezza è poca: grandi aziende, ore centrali della giornata, giornate tranquille.

È **largo** quando pochi scambiano, o quando nessuno sa bene quanto vale l'azione: piccole aziende, i primi minuti dopo l'apertura, i momenti di panico, l'attesa di una notizia.

| | Spread tipico |
|---|---|
| Grande azienda, molto scambiata | Pochi centesimi su 100 € |
| Piccola azienda, poco scambiata | Anche l'1% o il 2% |

Un'azione che si compra e si vende facilmente, con uno spread stretto, si dice **liquida**. La liquidità non compare nei conti dell'azienda. Ma chi compra un'azione poco liquida parte già in perdita del suo spread.'''),
    P('È successo davvero: quando i prezzi andavano a sedicesimi', r'''
Fino al 2001 le Borse americane non contavano in centesimi, ma in frazioni di dollaro. Dal 1997 il passo più piccolo, per quasi tutte le azioni, era **un sedicesimo**: 6,25 centesimi.

Sotto quella misura lo spread non poteva scendere. Tra il prezzo di chi comprava e quello di chi vendeva c'erano almeno 6,25 centesimi, anche per l'azione più scambiata d'America.

Entro aprile 2001 tutte le Borse americane passano ai decimali: il passo più piccolo diventa **un centesimo**. Molti studi fatti dopo trovano la stessa cosa: in media gli spread sono scesi.

Nessuna azienda era cambiata. Era cambiata una regola del mercato, e per chi comprava poche azioni scambiare costava meno.

C'è un seguito, meno noto. Al prezzo migliore, dopo il 2001, c'erano in attesa meno azioni di prima. Per chi muoveva ordini grandi il conto finale è meno chiaro. Tienilo a mente per la prossima pagina.

Lo spread non è una legge di natura: dipende anche da come è fatto il mercato.''', mossa='mondo', fonte='decimali-2001'),
    P('Il rovescio: stretto, ma per quante azioni?', r'''
Uno spread di 4 centesimi sembra dire: comprare Velonda costa poco. Torna al libro.

A 12,02 € ci sono in vendita **100 azioni**. Nora ne vuole 250. Le altre le trova a 12,05 € e a 12,10 €.

Lo spread vale solo per la quantità che c'è al primo prezzo. Quante azioni ci sono a ogni livello si chiama **profondità** del libro.

• Libro profondo: puoi comprare o vendere tanto senza spostare il prezzo.
• Libro sottile: basta un ordine un po' più grande per farlo saltare.

Per chi compra 10 azioni di una grande azienda conta solo lo spread. Per chi ne compra 250 di un'azienda media, come Nora, o 50.000, come un fondo, conta soprattutto la profondità.

Due azioni con lo stesso spread possono costare molto diverso da comprare. Dipende da quanto compri.''', mossa='rovescio'),
    N(r'''
Un'azione ha il denaro a 19,90 € e la lettera a 20,10 €.

Quanto vale lo spread, in percentuale del prezzo di mezzo?''', 1, '%',
      r'''
$$spread = Let - Den$$

\(Let\) = lettera (20,10 €), \(Den\) = denaro (19,90 €).

$$spread = 20{,}10 - 19{,}90 = 0{,}20 \text{ €}$$

Il prezzo di mezzo è 20,00 €:

$$\frac{0{,}20}{20{,}00} = 1\%$$

Chi compra e rivende subito perde l'**1%**, prima ancora delle commissioni.'''),
    BK('Dove ti aspetti la differenza più larga?', ['Stretta', 'Larga'], [
      ('Una delle aziende più grandi del paese, a metà mattina', 0, 'Molti compratori e molti venditori: i prezzi si avvicinano.'),
      ('Una piccola azienda con pochi scambi al giorno', 1, 'Pochi ordini in attesa: tra denaro e lettera resta molta distanza.'),
      ("Il primo minuto dopo l'apertura", 1, 'Nessuno sa ancora bene dove si fermerà il prezzo: chi lascia ordini si protegge.'),
      ('Dieci minuti prima di una notizia molto attesa', 1, 'Chi lascia un ordine in attesa rischia di essere colto dalla notizia: chiede di più.'),
      ("Un'azione molto scambiata, in una giornata tranquilla", 0, 'Tanti scambi e poca incertezza.')]),
    Q("Denaro 11,98 €, lettera 12,02 €. Nora vuole 250 azioni subito. In lettera, a 12,02 €, ce ne sono 100. Che cosa le dice lo spread di 4 centesimi?",
      ['Quanto le costa comprare tutte e 250 le azioni', 'Quanto le costano le prime 100: per le altre conta che cosa c\'è più su nel libro', 'Niente: lo spread riguarda solo chi vende'], 1,
      "Lo spread misura la distanza tra i due prezzi migliori, e vale per la quantità che c'è a quei prezzi. Oltre le prime 100 azioni Nora deve salire nel libro: è la profondità a decidere quanto pagherà in tutto.",
      no=['Varrebbe per tutte se a 12,02 € ci fossero almeno 250 azioni. Ce ne sono 100: le altre costano di più.', None, 'Lo spread lo paga chiunque voglia scambiare subito: chi compra paga la lettera, chi vende incassa il denaro.']),
    Q("Due azioni costano entrambe 10 €. La prima ha denaro 9,99 e lettera 10,01. La seconda ha denaro 9,90 e lettera 10,10. Compri 500 azioni e le rivendi tra un anno. Quanto ti costa in più la seconda, solo di spread?",
      ['Niente: il prezzo è lo stesso', '90 €', '9 €'], 1,
      r"Chi compra e poi rivende paga tutto lo spread. Prima azione: \(0{,}02 \times 500 = 10\) €. Seconda: \(0{,}20 \times 500 = 100\) €. La differenza è **90 €**: quasi il 2% dei 5.000 € investiti, prima ancora di sapere com'è andata l'azienda.",
      no=["Il prezzo sullo schermo è lo stesso, ma tu non compri a quel prezzo: compri in lettera e vendi in denaro.", None, 'Hai moltiplicato per 50 azioni, oppure hai contato metà spread. Lo spread si paga su tutte le 500 azioni, e per intero tra andata e ritorno.']),
    Q("Un fondo deve vendere 50.000 azioni di una piccola azienda. Lo spread è di 2 centesimi, ma in denaro ci sono in tutto 3.000 azioni nei primi cinque livelli del libro. Qual è il suo vero problema?",
      ['Lo spread: 2 centesimi su 50.000 azioni fanno 1.000 €', 'La profondità: per vendere tutto subito dovrebbe scendere molto di prezzo, quindi venderà a pezzi, in più giorni', 'Nessuno: con uno spread così stretto vende in un attimo'], 1,
      "Con 3.000 azioni in acquisto nei primi livelli, un ordine da 50.000 svuoterebbe il libro e farebbe crollare il prezzo. Lo spread stretto vale per piccole quantità. Chi muove tanto guarda la profondità, e di solito divide l'ordine nel tempo.",
      no=['I 1.000 € di spread sono il costo minore. Il costo vero è il prezzo che crolla mentre vende, perché in acquisto non c\'è abbastanza.', None, 'Lo spread stretto dice che le prime azioni si vendono bene. Le altre 47.000 non hanno nessuno che le compri a quel prezzo.'], mossa='decisione'),
  ], "Il prezzo sullo schermo è l'ultimo scambio. Per comprare subito si paga la lettera, per vendere subito si incassa il denaro: la differenza, lo spread, è un costo che non compare in nessuna ricevuta. È stretta per le azioni molto scambiate e larga per quelle piccole o nei momenti incerti. E vale solo per la quantità che c'è al primo prezzo: oltre, conta la profondità del libro.",
     idea="Un'azione ha un prezzo solo: quello che vedo sullo schermo."),

  # ---------------------------------------------------------------------------------------------------
  LF('az-6-03', 'lim', 'A mercato o con limite', 9, [
    G("Sullo schermo: Velonda, ultimo prezzo 12,00 €. Nora dà l'ordine più semplice che c'è: «compra 250 azioni, subito». Quanto spende?",
      "Un ordine «subito» compra da chi vende in quel momento, al suo prezzo, e poi dal successivo, finché non ha finito.\n\nNel libro di Velonda ci sono 100 azioni a 12,02 €, 100 a 12,05 €, poi 300 a 12,10 €. Nora spende **3.012 €**: 12 € in più di quanto pensava. E il conto finale lo scopre solo dopo.",
      options=['3.000 €: 250 azioni per 12 €', 'Qualcosa in più di 3.000 €: dipende da chi vende in quel momento', 'Qualcosa in meno di 3.000 €'], ans=1, mossa='trappola'),
    P('Due modi di dare un ordine', r'''
Ogni ordine dice tre cose: compro o vendo, quante azioni, e **a quali condizioni**. È la terza che fa la differenza.

Un ordine **a mercato** (o «al meglio») dice: fallo subito, al prezzo che c'è. Sei sicuro di comprare. Non sei sicuro di quanto paghi.

Un ordine **con limite** dice: fallo, ma non oltre questo prezzo. «Compra 250 azioni, al massimo a 12,02 €.» Sei sicuro del prezzo. Non sei sicuro di comprare.

| Ordine | Che cosa sai, che cosa rischi |
|---|---|
| A mercato | Compri subito. Il prezzo lo scopri dopo: puoi pagare troppo |
| Con limite | Il prezzo lo decidi tu. Forse non compri, o solo in parte: puoi restare senza |

Non puoi avere tutte e due le sicurezze. Ogni ordine sceglie a quale rinunciare.'''),
    P("Che cosa fa l'ordine dentro il libro", r'''
Segui l'ordine a mercato di Nora, 250 azioni, mentre sale nel libro. A ogni prezzo: quante azioni ci sono, quante ne prende, quanto spende.

| Prezzo | Azioni | Prende | Spende |
|---|---|---|---|
| 12,02 € | 100 | 100 | 1.202 € |
| 12,05 € | 100 | 100 | 1.205 € |
| 12,10 € | 300 | 50 | 605 € |

In tutto 3.012 €. Diviso per le azioni:

$$\frac{3.012}{250} = 12{,}048 \text{ €}$$

In media ha pagato quasi 5 centesimi sopra l'ultimo prezzo.

Ora lo stesso ordine con un limite a 12,02 €. Nora compra subito le prime 100 azioni. Le altre 150 non trovano nessuno a quel prezzo: il suo ordine resta **nel libro**, in attesa. Adesso è lei il miglior compratore, a 12,02 €.

Con il limite Nora è passata dall'altra parte: non prende più il prezzo degli altri, offre il suo.''', mossa='perche'),
    P('È successo davvero: venti minuti, 6 maggio 2010', r'''
Giovedì 6 maggio 2010, primo pomeriggio. Le Borse americane sono già in calo di oltre il 4%. Poi, in pochi minuti, perdono un altro 5 o 6%, e quasi altrettanto in fretta lo recuperano.

In quei minuti i libri degli ordini si svuotano: chi di solito lascia ordini di acquisto li ritira. Chi aveva dato ordine di vendere «a mercato» non trova compratori ai prezzi normali. Il suo ordine scende nel libro finché trova qualcuno.

Più di 20.000 scambi, su oltre 300 titoli, vengono eseguiti a prezzi lontani più del 60% da quelli di pochi istanti prima. Alcuni a **un centesimo**.

Le Borse annullarono quegli scambi. Ma la regola era stata rispettata alla lettera: un ordine a mercato non dice a quale prezzo. Dice solo «subito».''', mossa='mondo', fonte='flash-crash-2010'),
    P('Il rovescio: anche il limite ha un prezzo', r'''
Dopo il 6 maggio viene da dire: mai più ordini a mercato. Ma il limite non è gratis.

**Puoi restare senza.** Metti un limite a 12,00 € per risparmiare 2 centesimi ad azione: 5 € in tutto. Il prezzo sale a 12,30 € e non torna più. Se a quel punto compri, hai speso 70 € in più per provare a risparmiarne 5.

**Vieni eseguito quando conviene meno.** Il tuo limite in acquisto viene preso proprio quando il prezzo sta scendendo: spesso perché è uscita una notizia che tu non hai ancora letto.

La scelta dipende da che cosa ti costa di più: pagare qualche centesimo in più, o non comprare.

Un compromesso usato da molti: un limite **poco sopra la lettera**. Per Nora, 12,10 €. Compra subito quasi come a mercato, ma con un tetto: se il libro si svuota all'improvviso, l'ordine si ferma lì.''', mossa='rovescio'),
    N(r'''
Nel libro di un'azione sono in vendita 200 azioni a 5,00 € e, subito sopra, 300 azioni a 5,10 €.

Dai un ordine a mercato per comprare 400 azioni. Quanti euro spendi in tutto?''', 2020, '€',
      r'''
L'ordine prende prima tutte le azioni al prezzo migliore, poi sale.

$$200 \times 5{,}00 + 200 \times 5{,}10 = 2.020 \text{ €}$$

In media hai pagato \(\dfrac{2.020}{400} = 5{,}05\) € per azione, non 5,00 €.''', tol=0),
    BK('Quale ordine?', ['A mercato', 'Con limite'], [
      ('Devi vendere oggi, qualunque cosa succeda', 0, "Solo l'ordine a mercato è sicuro di essere eseguito, finché c'è qualcuno dall'altra parte."),
      ('Compri una piccola azienda con pochi ordini nel libro', 1, 'In un libro sottile un ordine a mercato può salire di molto.'),
      ('Hai deciso che sopra 12,10 € non ti interessa', 1, 'Il limite è esattamente questo: un prezzo oltre il quale non vai.'),
      ('Dai un ordine la sera, a Borsa chiusa, per il giorno dopo', 1, "Non sai a che prezzo aprirà: senza un limite compri a qualunque prezzo."),
      ('Compri 5 azioni di una grande azienda, molto scambiata', 0, 'Libro profondo e ordine piccolo: il prezzo sarà quello che vedi, o quasi.')],
      after="Più il libro è sottile e più l'ordine è grande, più serve un limite."),
    Q("Dai un ordine con limite per comprare 300 azioni a 8,00 €. In vendita a 8,00 € ce ne sono 120; le altre sono più care. Che cosa succede?",
      ["L'ordine viene rifiutato: non ci sono abbastanza azioni", 'Compri 120 azioni a 8,00 €; per le altre 180 il tuo ordine resta in attesa nel libro', 'Compri tutte e 300 le azioni, le ultime a un prezzo più alto'], 1,
      "Un ordine con limite si esegue per la parte che trova al prezzo indicato, o migliore. Il resto resta nel libro, come offerta di acquisto a 8,00 €. Può essere eseguito più tardi, se qualcuno decide di vendere a quel prezzo, oppure mai.",
      no=['Un ordine può essere eseguito anche solo in parte: compra quello che trova e aspetta per il resto.', None, 'Questo è quello che farebbe un ordine a mercato. Il limite serve proprio a non pagare più di 8,00 €.']),
    Q("Vuoi comprare un'azione che costa 20 €. Per risparmiare metti un limite a 19,90 €. Il prezzo sale subito a 21 € e ci resta. Com'è andata?",
      ['Bene: non hai pagato troppo', 'Hai risparmiato 10 centesimi che non hai mai incassato, e ti è costato 1 € per azione: non hai comprato', "L'ordine verrà eseguito comunque a 21 €"], 1,
      "Il limite ti ha protetto dal prezzo, ma ti ha lasciato fuori. Se l'azione ti interessava a 20 €, il vero costo del limite è la differenza tra 20 e 21. Un limite troppo stretto è una scommessa: che il prezzo torni indietro.",
      no=['Non hai pagato troppo perché non hai pagato affatto. Se volevi quell\'azione, adesso costa 1 € in più.', None, 'Un ordine di acquisto con limite a 19,90 € non compra mai sopra 19,90 €: resta in attesa finché il prezzo non scende fin lì.']),
    Q("Vuoi 2.000 azioni di una piccola azienda. In vendita ci sono 300 azioni a 3,00 €, poi 500 a 3,20 €, poi 1.500 a 3,60 €. L'ultimo prezzo è 3,00 €. Come ti muovi?",
      ['Ordine a mercato: così sono sicuro di comprarle tutte', 'Ordine con limite vicino a 3,00 €, anche a costo di comprarne solo una parte oggi: a mercato pagherei in media 3,41 €', 'Aspetto che qualcuno ne metta in vendita 2.000 a 3,00 €'], 1,
      r"A mercato: \(300 \times 3{,}00 + 500 \times 3{,}20 + 1.200 \times 3{,}60 = 6.820\) €, cioè 3,41 € in media: il 14% sopra l'ultimo prezzo. Con un libro così sottile conviene un limite e un po' di pazienza: comprare a pezzi, lasciando al libro il tempo di riempirsi.",
      no=["Le compreresti tutte, ma le ultime 1.200 a 3,60 €: il 20% sopra l'ultimo prezzo. Il tuo stesso ordine avrebbe spostato il mercato.", None, 'Potresti aspettare per sempre. Un limite fa lo stesso lavoro in modo attivo: mette nel libro il tuo prezzo, e chi vuole vendere lo vede.'], mossa='decisione'),
  ], "Un ordine a mercato compra subito, al prezzo che trova: sei sicuro dell'esecuzione, non del prezzo. Un ordine con limite fissa il prezzo massimo: sei sicuro del prezzo, non di comprare. Un ordine grande in un libro sottile sale di livello in livello e sposta il prezzo. Un limite poco sopra la lettera dà quasi la stessa velocità, con un tetto.",
     idea="Per comprare basta premere «Compra»: pago il prezzo che vedo sullo schermo."),
]
