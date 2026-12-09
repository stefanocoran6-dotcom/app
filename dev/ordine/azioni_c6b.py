# Capitolo 6 di «Azioni», parte 2: ordini, orari e costi. Standard di dev/SCRITTURA.md. I numeri (il libro di Velonda, l'asta, i conti di Nora) stanno in azioni_dati.py.
from lezioni_lib import Q, P, G, BK, N, LF

LEZIONI = [
  # ---------------------------------------------------------------------------------------------------
  LF('az-6-04', 'stop', 'Lo stop non è un paracadute', 9, [
    G("Nora ha comprato Velonda a 12 €. Per dormire tranquilla lascia un ordine stop: «se il prezzo scende a 10 €, vendi». Immagina che una sera Velonda annunci un grosso richiamo di bici difettose. La mattina dopo il primo prezzo è 8,50 €. A quanto vende Nora?",
      "Lo stop non è un prezzo di vendita. È un interruttore: quando il prezzo tocca i 10 €, o scende sotto, l'ordine si accende e diventa un ordine a mercato. Vende al primo prezzo che trova: 8,50 €.\n\nNora pensava di rischiare 2 € per azione, 500 € in tutto. Ne perde 3,50: **875 €**.",
      options=["A 10 €: è il prezzo scritto nell'ordine", "A circa 8,50 €: a 10 € l'ordine si accende soltanto", 'Non vende: il prezzo ha saltato lo stop'], ans=1, mossa='trappola'),
    P('Un interruttore, non un prezzo', r'''
Un **ordine stop** dice: «quando il prezzo arriva a questo livello, vendi».

Finché il prezzo resta sopra, l'ordine dorme: nel libro non si vede. Quando uno scambio avviene a quel livello, o sotto, si sveglia. Da lì in poi è un normale ordine a mercato: vende subito, al prezzo che trova.

Si usa per due cose.

• **Fermare una perdita.** Hai comprato a 12 €, metti lo stop a 10 €.
• **Difendere un guadagno.** Hai comprato a 12 €, ora vale 18 €: metti lo stop a 16 €.

Esiste anche lo **stop con limite**. Quando si sveglia diventa un ordine con limite: «se scende a 10 €, vendi, ma non sotto 9,80 €».

Quando scattano, i due si comportano in modo opposto.

• Lo stop vende comunque. Il rischio: vendere molto più in basso.
• Lo stop con limite vende solo dal limite in su. Il rischio: non vendere affatto.

È la scelta della lezione scorsa: o sei sicuro di vendere, o sei sicuro del prezzo.'''),
    P('Perché il prezzo può saltare', r'''
Uno stop funziona solo se, quando scatta, a quel prezzo c'è qualcuno che compra.

Il prezzo di un'azione non scende come un ascensore, un piano alla volta. È soltanto l'ultimo scambio tra due persone. Se tra uno scambio e il successivo arriva una notizia, il prezzo dopo può essere lontano dal prezzo prima.

Succede soprattutto a Borsa chiusa: le aziende pubblicano spesso i conti la sera. Nella notte gli ordini cambiano. Chi voleva comprare a 11 € ritira l'ordine. Chi vuole vendere si mette in fila.

La mattina il primo prezzo è 8,50 €. Tra 12 € e 8,50 € non c'è stato **nessuno scambio**: a 10 € nessuno ha comprato, quindi nessuno ha potuto vendere.

Questo buco si chiama **salto di prezzo**. In inglese: gap.

Lo stop non può vendere a un prezzo a cui nessuno compra. Può solo accorgersi che il prezzo è passato oltre, e vendere a quello che c'è.''', mossa='perche'),
    P('È successo davvero: il lunedì degli stop', r'''
Lunedì 24 agosto 2015 le Borse americane aprono in forte ribasso.

Il fondo che replica le 500 maggiori aziende americane parte al 5,2% sotto la chiusura di venerdì. Cinque minuti dopo tocca il −7,8%. Altri cinque, ed è già risalito sopra il prezzo di apertura. A fine giornata chiude a −4,2%.

Per molti titoli va peggio: quel giorno più di 650, tra azioni e fondi quotati, arrivano a perdere oltre il 20%.

Alla Borsa di New York gli ordini stop scattano in massa. Diventano ordini a mercato e vendono ai prezzi di quei minuti. Chi avesse venduto il fondo nel punto più basso avrebbe perso quasi il doppio di chi quel giorno non ha fatto niente.

A novembre la Borsa di New York annuncia che dal 26 febbraio 2016 non accetterà più ordini stop. La motivazione: molti piccoli investitori li usano come protezione, ma non ne capiscono fino in fondo i rischi.''', mossa='mondo', fonte='stop-agosto-2015'),
    P('Il rovescio: e allora lo stop è inutile?', r'''
No. Gli intermediari lo offrono ancora, e una cosa la fa bene: decide **prima**, a mente fredda, quando ammetti di aver sbagliato. E lavora anche quando non guardi.

Funziona se:

• l'azione è molto scambiata, e sotto il tuo stop ci sono sempre compratori;
• il prezzo scende durante la seduta, un passo alla volta;
• hai comprato per una ragione legata al prezzo, e quel prezzo ti dice che la ragione non c'è più.

Funziona male se:

• l'azione è poco scambiata;
• le notizie arrivano a Borsa chiusa;
• lo stop è così vicino che scatta per un movimento di tutti i giorni.

E c'è un caso in cui lavora contro di te. Nora ha comprato perché 12 € le sembrano un prezzo onesto per Velonda. Se il prezzo scende a 10 € e l'azienda è la stessa di ieri, per lei l'azione è diventata più conveniente. Lo stop la venderebbe proprio allora.''', mossa='rovescio'),
    BK("Che fine fa l'ordine?", ['Vende vicino allo stop', 'Vende molto più in basso', 'Non vende'], [
      ('Stop a 10 €. Il prezzo scende piano durante la seduta: 10,10 €, poi 10,02 €, poi 9,99 €', 0, 'Scatta a 9,99 € e trova compratori lì intorno: è il caso in cui lo stop funziona.'),
      ('Stop a 10 €. Chiusura a 11 €; la mattina dopo, apertura a 8,50 €', 1, 'Scatta in apertura e vende al primo prezzo che trova: 8,50 €.'),
      ('Stop con limite: scatta a 10 €, non vende sotto 9,80 €. Apertura a 8,50 €', 2, 'Si accende, ma sotto 9,80 € non può vendere: resta in attesa, e le azioni restano tue.'),
      ('Stop a 10 €. Il prezzo scende fino a 10,05 € e poi risale', 2, "A 10 € non c'è stato nessuno scambio: l'ordine non si è mai acceso."),
      ("Stop a 10 € su un'azione poco scambiata. A 10 € c'è chi compra solo 20 azioni, poi nessuno fino a 9 €", 1, "L'ordine si accende e, da ordine a mercato, scende nel libro finché trova compratori.")],
      after='Lo stop decide quando parte la vendita. Il prezzo lo decide chi sta comprando in quel momento.'),
    N(r'''
Hai 400 azioni comprate a 25 €. Metti uno stop a 22 €: sei pronto a perdere 3 € per azione.

Dopo una brutta notizia arrivata a Borsa chiusa, il titolo apre a 18 €. Lo stop scatta e vende a 18 €.

Quanti euro hai perso **in più** rispetto a quello che avevi messo in conto?''', 1600, '€',
      r'''
Avevi messo in conto:

$$400 \times (25 - 22) = 1.200 \text{ €}$$

Hai perso:

$$400 \times (25 - 18) = 2.800 \text{ €}$$

La differenza è **1.600 €**: i 4 € del salto, da 22 € a 18 €, per 400 azioni.

Lo stop ha fatto il suo lavoro: ha venduto. Non poteva scegliere il prezzo.''', tol=0),
    P('Quanto dura un ordine', r'''
Ogni ordine ha una scadenza. Si chiama **validità**.

| Validità | Che cosa succede |
|---|---|
| Solo oggi | Se stasera non è stato eseguito, viene cancellato |
| Fino a una data | Resta in attesa, giorno dopo giorno, fino a quella data |

Se non scegli, di solito vale solo per oggi. Quali scadenze puoi usare dipende dal tuo intermediario.

Un ordine lungo è comodo: non devi reinserirlo ogni mattina. Ma è una promessa che resta valida mentre il mondo cambia.

Lasci «compra 250 Velonda a 11 €, valido 30 giorni». Per due settimane, niente. Poi, a metà seduta, esce una brutta notizia e in pochi minuti il prezzo scende a 9 €. Passando da 11 € incontra il tuo ordine: hai comprato a 11 € un'azione che ora ne vale 9.

Più a lungo lasci un ordine nel libro, più è probabile che venga eseguito nel giorno sbagliato.'''),
    Q("Un'azione si muove di solito dell'1,5% al giorno, in su o in giù. La compri a 20 € e metti lo stop a 19,80 €, l'1% sotto. Che cosa è più probabile?",
      ['Che lo stop ti protegga dal prossimo crollo', 'Che scatti nel giro di pochi giorni per un movimento normale, e ti faccia vendere senza che sia successo niente', 'Che non scatti mai'], 1,
      "Uno stop più vicino del movimento di tutti i giorni viene toccato quasi subito. Vendi, il prezzo torna dov'era, e tu hai pagato commissioni e differenza denaro-lettera per uscire da un'azione che volevi tenere. Uno stop va messo oltre il rumore di ogni giorno, oppure non va messo.",
      no=['Dal crollo protegge poco, perché dopo una brutta notizia il prezzo salta. E prima del crollo lo stop sarà già scattato per un ribasso qualunque.', None, "Con un'azione che si muove dell'1,5% al giorno, un ribasso dell'1% arriva quasi ogni settimana."]),
    Q("Lasci un ordine: «compra 300 azioni a 9,00 €, valido 30 giorni». Il titolo è a 9,60 €. Dopo due settimane, a metà seduta, l'azienda annuncia una perdita inattesa: in pochi minuti il prezzo scende a 7 €. Che cosa è successo al tuo ordine?",
      ['È stato cancellato in automatico: la notizia ha cambiato tutto', 'È stato eseguito a 9,00 € mentre il prezzo scendeva: ora hai 300 azioni che valgono 7 €', 'È stato eseguito a 7 €: il prezzo migliore disponibile'], 1,
      "Un ordine con limite non legge le notizie. Scendendo da 9,60 € a 7 €, il prezzo è passato da 9,00 €: lì il compratore eri tu, e chi vendeva di corsa ha preso il tuo ordine. Hai pagato 2.700 € quello che pochi minuti dopo ne vale 2.100.",
      no=['Nessuno cancella i tuoi ordini al posto tuo: restano validi fino alla scadenza che hai scelto, qualunque cosa succeda.', None, 'Il tuo ordine dice 9,00 €, e viene eseguito appena qualcuno vende a quel prezzo. A 7 € il prezzo ci è arrivato dopo, passando da lì.']),
    Q("Nora ha comprato Velonda dopo aver studiato i conti: per lei 12 € sono un prezzo onesto, e vuole tenerla dieci anni. Deve decidere se lasciare uno stop a 10 €. Qual è il ragionamento giusto?",
      ['Sì: così è sicura di non perdere più di 2 € per azione', "No in automatico: se il prezzo scende a 10 € guarda che cosa è cambiato in azienda. Se non è cambiato niente, per lei quel prezzo è un'occasione, non un allarme", 'Sì, ma più vicino, a 11,80 €: così esce prima che la perdita cresca'], 1,
      "Uno stop serve a chi decide guardando il prezzo. Nora decide guardando il valore: ha una stima, e un prezzo più basso con la stessa azienda le dice solo che il mercato la pensa in modo diverso da lei. Il suo vero stop è una domanda da rifarsi ogni volta: i conti sono ancora quelli che ho studiato?",
      no=['Lo stop non fissa la perdita: fissa il momento in cui parte la vendita. Dopo una notizia a Borsa chiusa può vendere molto più in basso di 10 €.', None, 'Uno stop così vicino scatta per i movimenti di tutti i giorni: venderebbe quasi subito, senza che in azienda sia successo niente.'], mossa='decisione'),
  ], "Un ordine stop è un interruttore: quando il prezzo tocca il livello scelto diventa un ordine a mercato e vende a quello che trova. Se il prezzo salta, per esempio dopo una notizia a Borsa chiusa, vende molto più in basso; lo stop con limite, in quel caso, non vende affatto. Funziona meglio su azioni molto scambiate e per chi decide guardando il prezzo. Ogni ordine ha una validità: più resta nel libro, più rischia di essere eseguito nel giorno sbagliato.",
     idea="Con uno stop a 10 € non posso perdere più di 2 € per azione."),

  # ---------------------------------------------------------------------------------------------------
  LF('az-6-05', '9:00', 'Come nasce il prezzo', 10, [
    G("Ieri sera Velonda ha chiuso a 12,00 €. Immagina che nella notte esca una buona notizia: un grande Comune le ha ordinato migliaia di bici. Alle 9:00 la Borsa apre. Da che prezzo riparte Velonda?",
      "Alla Borsa nessuno decide quanto vale una notizia. Prima delle 9:00 chi vuole comprare e chi vuole vendere lascia il suo ordine. Alle 9:00 un calcolo cerca il prezzo a cui passano di mano più azioni possibile: quello è il primo prezzo del giorno.\n\nPuò essere lontano dai 12,00 € della sera. Si chiama **asta di apertura**.",
      options=['Da 12,00 €: riparte da dove si era fermata', 'Dal prezzo che la Borsa fissa dopo aver valutato la notizia', 'Dal prezzo a cui si incontrano più azioni, tra gli ordini arrivati prima delle 9:00'], ans=2, mossa='trappola'),
    P('La giornata di Borsa', r'''
A Borsa Italiana, per le azioni, la giornata ha tre momenti.

| Orario | Fase |
|---|---|
| 7:30 - 9:00 | Asta di apertura |
| 9:00 - 17:30 | Negoziazione continua |
| 17:30 - 17:35 | Asta di chiusura |

Nelle due **aste** nessuno scambia finché la raccolta degli ordini non è finita. Poi, alle 9:00 e alle 17:35, tutti gli scambi possibili avvengono insieme, allo stesso prezzo.

Nella **negoziazione continua** è come nelle lezioni scorse: c'è il libro, e ogni ordine che arriva incontra subito quelli in attesa.

Il prezzo dell'asta di chiusura è il **prezzo di chiusura**: quello che leggi sui giornali, e quello su cui i fondi calcolano ogni sera il proprio valore.

Le altre grandi Borse europee funzionano in modo simile.'''),
    P('8:59, gli ordini in attesa', r'''
Sono le 8:59. Per Velonda sono arrivati questi ordini, tutti con un prezzo limite.

| Limite | Comprano | Vendono |
|---|---|---|
| 12,40 € | 200 azioni | |
| 12,30 € | 300 azioni | 500 azioni |
| 12,20 € | 300 azioni | 300 azioni |
| 12,10 € | 400 azioni | 300 azioni |
| 12,00 € | | 100 azioni |

Chi è disposto a comprare a 12,40 € compra volentieri anche a meno. Chi è disposto a vendere a 12,00 € vende volentieri anche a più.

Il sistema prova i prezzi uno per uno. Prendi 12,10 €.

• Comprano tutti quelli disposti a pagare 12,10 € o più: 200 + 300 + 300 + 400 = **1.200 azioni**.
• Vendono quelli a cui bastano 12,10 € o meno: 300 + 100 = **400 azioni**.

Per ogni azione comprata ne serve una venduta: a 12,10 € se ne scambiano 400.

Tocca a te provare 12,20 €.'''),
    N(r'''
Stessi ordini delle 8:59.

| Limite | Comprano | Vendono |
|---|---|---|
| 12,40 € | 200 | |
| 12,30 € | 300 | 500 |
| 12,20 € | 300 | 300 |
| 12,10 € | 400 | 300 |
| 12,00 € | | 100 |

Se il prezzo d'asta fosse **12,20 €**, quante azioni si scambierebbero?''', 700, '',
      r'''
A 12,20 € comprano quelli disposti a pagare 12,20 € o più:

$$200 + 300 + 300 = 800$$

Vendono quelli a cui bastano 12,20 € o meno:

$$100 + 300 + 300 = 700$$

Si scambia il più piccolo dei due numeri: **700 azioni**. Cento azioni richieste restano senza venditore.''', tol=0),
    P('Un prezzo per tutti', r'''
Ecco tutti i prezzi provati dal sistema.

| Prezzo | Comprano | Vendono | Scambi |
|---|---|---|---|
| 12,10 | 1.200 | 400 | 400 |
| 12,20 | 800 | 700 | **700** |
| 12,30 | 500 | 1.200 | 500 |

Vince 12,20 €: è il prezzo a cui passano di mano più azioni. Alle 9:00 Velonda apre a **12,20 €**, venti centesimi sopra la chiusura di ieri.

Nessuno ha deciso che la notizia valeva venti centesimi. Il numero è uscito dagli ordini.

Tutti scambiano a 12,20 €: anche chi era pronto a pagare 12,40 €, anche chi si sarebbe accontentato di 12,00 €.

Restano fuori chi voleva comprare a meno e chi voleva vendere a più. E restano fuori 100 azioni tra quelle richieste proprio a 12,20 €: i venditori non bastano. Tocca a chi ha inserito l'ordine per ultimo.''', mossa='perche'),
    P("Perché un'asta", r'''
Dopo una notte di notizie nessuno sa qual è il prezzo giusto. Se la Borsa ripartisse dal primo ordine che arriva, il primo prezzo del giorno lo farebbero due persone a caso.

L'asta risolve il problema con tre mosse.

• **Aspetta.** Prima raccoglie gli ordini di tutti, poi calcola.
• **Mette tutti insieme.** Più ordini ci sono, meno pesa quello di uno solo.
• **Dà a tutti lo stesso prezzo.** Nessuno compra meglio di un altro perché è arrivato un millesimo di secondo prima.

Per questo i due prezzi più importanti del giorno, il primo e l'ultimo, nascono da un'asta.

E per questo, a Borsa Italiana, se durante la seduta il prezzo di un titolo si muove oltre certi limiti, la negoziazione continua di quel titolo si ferma e si riparte da un'asta di pochi minuti.'''),
    P('Durante il giorno: prima il prezzo, poi il tempo', r'''
Dalle 9:00 il libro è aperto. Tra gli ordini in attesa vale una regola di precedenza in due parti.

**1. Prima il prezzo migliore.** Tra chi compra passa davanti chi offre di più. Tra chi vende, chi chiede di meno.

**2. A parità di prezzo, chi è arrivato prima.**

Nora mette un ordine di acquisto a 11,98 €. A quel prezzo ci sono già 150 azioni in attesa: lei si mette in coda dietro. Se arriva un venditore per 150 azioni, a lei non tocca niente.

Per passare davanti ha un solo modo: offrire di più. A 11,99 € diventa lei il miglior compratore, e tutto il mercato lo vede.

La regola è la stessa per un fondo che muove milioni e per Nora. Nel libro la precedenza non si compra: si guadagna offrendo un prezzo migliore, cioè facendo un favore a chi sta dall'altra parte.

Ecco chi fa il prezzo: non la Borsa, ma chiunque sia disposto a migliorare l'offerta degli altri.'''),
    P('È successo davvero: mezza giornata negli ultimi minuti', r'''
L'asta di chiusura dura pochi minuti. Viene da pensare che conti poco.

L'autorità che vigila sui mercati francesi ha misurato quanto pesa sulla Borsa di Parigi, per le 40 aziende dell'indice principale.

| Periodo | Scambi fatti nell'asta di chiusura |
|---|---|
| Fino al 2015 | tra il 20% e il 28% |
| 2018 | 36% |
| 2025 | 53% |

Più di metà di quello che si scambia in un giorno su quella Borsa passa dall'asta finale. Contando anche le altre sedi dove si trattano le stesse azioni, è circa un terzo.

Tra le ragioni indicate dall'autorità ci sono i fondi che copiano un indice: il loro valore si calcola sul prezzo di chiusura, e per non scostarsi comprano e vendono proprio a quel prezzo. E dove vanno in tanti, vanno anche gli altri.

C'è un'altra faccia, segnalata dalla stessa autorità: se tutti aspettano la chiusura, nel resto della giornata i libri sono più vuoti.''', mossa='mondo', fonte='asta-chiusura-parigi'),
    P('Il rovescio: dove il libro non c\'è', r'''
Fin qui il prezzo nasce dagli ordini di tutti. Non ovunque è così.

Molte obbligazioni, le valute e tanti altri strumenti si scambiano senza un libro comune. Al suo posto ci sono i **market maker**: intermediari che espongono sempre due prezzi, uno a cui comprano e uno a cui vendono, e scambiano con i propri soldi. Li senti chiamare anche dealer.

In un mercato a ordini il prezzo lo fanno gli ordini di tutti, scambi con un altro investitore, e puoi proporre il tuo prezzo con un ordine con limite.

Con un market maker il prezzo lo fa lui, scambi con lui, e il suo prezzo lo prendi o lo lasci.

Il vantaggio: trovi sempre qualcuno pronto a scambiare. Il costo: la differenza tra i suoi due prezzi è il suo guadagno, e la decide lui.

Anche in Borsa, per molte azioni piccole e per i fondi quotati, ci sono intermediari che si impegnano a tenere sempre un prezzo nel libro. Senza di loro certi libri sarebbero vuoti.''', mossa='rovescio'),
    BK('Dove succede?', ['In asta', 'In fase continua', 'Con un market maker'], [
      ('Tutti gli scambi avvengono nello stesso istante, allo stesso prezzo', 0, "È l'asta: prima si raccolgono gli ordini, poi si scambia tutto insieme."),
      ('Un ordine a mercato viene eseguito appena arriva, salendo nel libro', 1, 'In negoziazione continua ogni ordine incontra subito quelli in attesa.'),
      ('Compri al prezzo esposto da chi ti vende titoli suoi', 2, 'Il market maker scambia in proprio, ai prezzi che espone.'),
      ('Nasce il prezzo su cui i fondi calcolano il proprio valore', 0, "È il prezzo dell'asta di chiusura."),
      ('Chi era pronto a pagare di più paga comunque il prezzo comune', 0, "In asta c'è un prezzo solo, per tutti."),
      ('Il prezzo cambia a ogni scambio, per ore', 1, 'In negoziazione continua ogni scambio può avvenire a un prezzo diverso dal precedente.')]),
    Q("Nell'asta di apertura il prezzo esce a 12,20 €. Avevi lasciato un ordine di acquisto con limite a 12,40 €. Quanto paghi?",
      ['12,40 €: è il prezzo che ho scritto', '12,20 €: in asta tutti scambiano allo stesso prezzo', "12,30 €: a metà tra il mio limite e il prezzo d'asta"], 1,
      "Il limite è il massimo che accetti, non il prezzo che paghi. In asta c'è un solo prezzo per tutti gli ordini eseguiti: 12,20 €. Il tuo limite più alto ti è servito a un'altra cosa: a essere tra i primi serviti.",
      no=['Il limite dice fin dove sei disposto ad arrivare. Se il prezzo comune è più basso, paghi quello.', None, "Nessuna media: l'asta ha un prezzo solo, quello a cui si scambiano più azioni."]),
    Q("Alle 8:15 lasci un ordine a mercato per comprare un'azione che ieri ha chiuso a 20 €. Nella notte è uscita una notizia molto buona. Che cosa rischi?",
      ['Niente: comprerò intorno a 20 €', "Di comprare al prezzo d'asta, qualunque sia: se esce a 24 €, pago 24 €", "Che l'ordine venga rifiutato, perché la Borsa è ancora chiusa"], 1,
      "Prima delle 9:00 gli ordini entrano nell'asta di apertura. Un ordine a mercato non ha limite: accetta il prezzo che uscirà. Dopo una notizia, quel prezzo può essere molto lontano dalla chiusura di ieri. A Borsa chiusa un ordine senza limite è un assegno in bianco.",
      no=['La chiusura di ieri è il passato. Il prezzo di apertura nasce dagli ordini di stamattina, che la notizia la conoscono.', None, "Gli ordini si possono inserire anche prima dell'apertura: vengono raccolti e partecipano all'asta."]),
    Q("Nora vuole comprare 250 Velonda con un ordine con limite. Velonda è un'azienda media, con un libro non molto profondo. Quando le conviene inserire l'ordine?",
      ['Alle 9:00 in punto: prima compra, meglio è', 'Durante la negoziazione continua, a mattina avviata: il libro si è riempito e la differenza denaro-lettera si è stretta', 'È indifferente: a ogni ora il prezzo è quello giusto'], 1,
      "Nei primi minuti dopo l'apertura il mercato sta ancora cercando il prezzo: la differenza denaro-lettera è più larga e il libro più sottile. Più tardi gli ordini in attesa sono di più, e 250 azioni si comprano spostando meno il prezzo. Anche l'asta di chiusura è un momento affollato. Con calma, Nora paga meno.",
      no=['Comprare prima non vale niente, se compri peggio. Appena aperta la Borsa le differenze denaro-lettera sono le più larghe della giornata.', None, "Il prezzo di mezzo può essere giusto a ogni ora. Ma tu non compri al prezzo di mezzo: compri in lettera, e la distanza cambia durante il giorno."], mossa='decisione'),
  ], "Il prezzo non lo fissa la Borsa: nasce dagli ordini. All'apertura e alla chiusura con un'asta: si raccolgono gli ordini e si sceglie il prezzo a cui si scambiano più azioni, uguale per tutti. Durante il giorno con la negoziazione continua: prima il prezzo migliore, poi chi è arrivato prima. Dove non c'è un libro, i prezzi li espongono i market maker, che guadagnano dalla differenza tra denaro e lettera.",
     idea="Il prezzo di un'azione lo fissa la Borsa, e ogni mattina riparte da dove si era fermato."),

  # ---------------------------------------------------------------------------------------------------
  LF('az-6-06', '0 €?', 'Quanto costa comprare', 9, [
    G("Due app per investire. La prima chiede 5 € per ogni ordine. La seconda ha commissioni zero, ma esegue gli ordini a un prezzo in media 3 centesimi per azione peggiore. Nora deve comprare 250 azioni. Con quale spende meno?",
      "Tre centesimi per 250 azioni fanno 7,50 €: più dei 5 € di commissione.\n\nLa commissione la vedi sulla ricevuta. Il prezzo peggiore no: lo paghi dentro al prezzo, e per accorgertene dovresti sapere a quanto avresti comprato altrove. In questa lezione metti in fila tutti i costi di un acquisto: quelli scritti, e quelli no.",
      options=['Con la seconda: zero è meno di 5 €', 'Con la prima: 5 € contro 7,50 €', 'È uguale'], ans=1, mossa='trappola'),
    P('Quattro costi, e non tutti in vista', r'''
Comprare un'azione costa in quattro modi.

**1. La commissione.** Il compenso dell'intermediario. Può essere fissa (5 € a ordine), in percentuale (lo 0,2% di quello che compri), o un misto con un minimo e un massimo.

**2. La differenza denaro-lettera.** Compri un po' sopra il prezzo di mezzo. Venderai un po' sotto.

**3. L'impatto.** Se il tuo ordine è grande per quel libro, sale di livello e sposta il prezzo.

**4. Imposte e cambio.** In alcuni paesi c'è un'imposta sugli acquisti di azioni. E se l'azione è in un'altra valuta, paghi anche il cambio.

| Costo | Sta sulla ricevuta? |
|---|---|
| Commissione | Sì |
| Imposta sugli acquisti | Sì |
| Differenza denaro-lettera | No |
| Impatto | No |
| Cambio | In parte |

Sulla ricevuta c'è solo una parte del conto.'''),
    P('Il conto di Nora', r'''
Nora compra 250 Velonda con un limite a 12,10 €. L'ordine si esegue su tre livelli del libro e le costa 3.012 €. Al prezzo di mezzo, 12,00 €, le stesse azioni valgono 3.000 €.

| Costo | Euro |
|---|---|
| Commissione della sua banca | 5 |
| Differenza denaro-lettera e impatto | 12 |
| Imposta sugli acquisti | 0 |
| **In tutto** | **17** |

$$c = \frac{C}{I}$$

\(C\) = costi, \(I\) = cifra investita.

$$c = \frac{17}{3.000} = 0{,}57\%$$

Il costo più grande, 12 €, non compare in nessun documento.

L'imposta è zero per una ragione precisa. In Italia si paga sugli acquisti di azioni delle società italiane che in Borsa valgono almeno 500 milioni: Velonda ne vale 240. L'aliquota è cambiata più volte (0,1% fino al 2025, 0,2% nel 2026): quella di oggi la trovi tra i costi del tuo intermediario.'''),
    P('Perché conta quante volte lo paghi', r'''
Lo 0,57% sembra niente. Dipende da quante volte lo paghi.

Nora compra una volta e tiene dieci anni. Quando venderà pagherà di nuovo: circa l'1,1% tra andata e ritorno. Diviso su dieci anni è lo **0,1% l'anno**.

Ora pensa a Luca. Stessa cifra, ma ogni mese vende tutto e compra un'altra azione. Ogni giro gli costa l'1,1%. In un anno:

$$1{,}1\% \times 12 = 13\% \text{ circa}$$

Prima di guadagnare un euro, Luca deve recuperare il 13%. Nel lungo periodo le azioni nel mondo hanno reso circa il 5% l'anno più dell'inflazione.

| | Giri l'anno | Costo l'anno |
|---|---|---|
| Nora | 0,1 | 0,1% |
| Luca | 12 | 13% |

Il costo di un ordine è piccolo. Il costo di un'abitudine no.''', mossa='perche'),
    N(r'''
Paghi lo 0,6% per comprare un'azione e lo 0,6% per rivenderla. La tieni 6 anni.

Quanto ti costano, in media ogni anno, l'acquisto e la vendita? Rispondi in percentuale.''', 0.2, '%',
      r'''
Andata e ritorno:

$$0{,}6\% + 0{,}6\% = 1{,}2\%$$

Divisi sugli anni in cui tieni l'azione:

$$\frac{1{,}2\%}{6} = 0{,}2\% \text{ l'anno}$$

Chi rifà lo stesso giro ogni due mesi paga l'1,2% sei volte l'anno: il **7,2%**. Stessi ordini, stessi prezzi: cambia solo il tempo.''', tol=0.01, dec=1),
    P('È successo davvero: il gratis che è costato 34 milioni', r'''
Robinhood è una app americana per investire. Il suo punto di forza: commissioni zero.

I soldi li faceva in un altro modo. Girava gli ordini dei clienti ad alcune società specializzate, che li eseguivano e in cambio pagavano Robinhood. Era la sua prima fonte di ricavi.

Il 17 dicembre 2020 l'autorità americana dei mercati ha chiuso un'indagine. Secondo l'autorità, tra il 2015 e la fine del 2018 gli ordini dei clienti erano stati eseguiti a prezzi peggiori di quelli degli altri intermediari. Il conto: **34,1 milioni di dollari** tolti ai clienti, già contato quello che avevano risparmiato in commissioni.

Robinhood ha pagato 65 milioni di dollari per chiudere il caso, senza ammettere né negare.

Nell'Unione Europea farsi pagare da terzi per eseguire gli ordini dei clienti è vietato. Le ultime eccezioni nazionali sono scadute a metà 2026.''', mossa='mondo', fonte='robinhood-sec-2020'),
    P('Il rovescio: zero non vuol dire fregatura', r'''
Dopo Robinhood viene da pensare: commissioni zero, fregatura sicura. Non è così.

Dipende da che cosa fai. Riprendi le due app della prima domanda: la prima chiede 5 € a ordine, la seconda zero, ma compra 3 centesimi peggio per azione.

| Azioni | Prima app | Seconda app |
|---|---|---|
| 10 | 5,00 € | 0,30 € |
| 250 | 5,00 € | 7,50 € |
| 2.000 | 5,00 € | 60,00 € |

Per chi compra poco alla volta la commissione fissa è il costo più pesante. Chi investe 100 € al mese e paga 5 € a ordine parte ogni mese da −5%.

Per chi muove ordini grandi è il contrario: la commissione sparisce, e conta solo la qualità del prezzo.

Non esiste l'intermediario che costa meno. Esiste quello che costa meno per gli ordini che fai tu.''', mossa='rovescio'),
    BK('Dove lo trovi?', ['Sulla ricevuta', 'Dentro al prezzo'], [
      ('La commissione fissa di 5 €', 0, "È scritta, riga per riga, nella conferma dell'ordine."),
      ("L'imposta sugli acquisti di azioni", 0, "La trattiene l'intermediario, e la trovi nella conferma."),
      ('Aver comprato 2 centesimi sopra il prezzo di mezzo', 1, 'È la tua metà della differenza denaro-lettera: nessuno te la mette in conto.'),
      ('Il prezzo che sale mentre il tuo ordine grande viene eseguito', 1, "È l'impatto: lo scopri solo confrontando il prezzo medio pagato con quello di partenza."),
      ('Un ordine eseguito 3 centesimi peggio che altrove', 1, 'Per vederlo dovresti sapere a quanto si scambiava nello stesso istante sugli altri mercati.')]),
    Q("Giulia investe 100 € al mese e paga 2,50 € a ordine. Marco investe 1.200 € una volta l'anno e paga 5 € a ordine. Quanto pesano le commissioni sui 1.200 € che ognuno investe in un anno?",
      ['Uguale: pagano tutti e due pochi euro', 'Giulia il 2,5%, Marco lo 0,4%: sei volte di meno', 'Giulia lo 0,2%, Marco lo 0,4%'], 1,
      r"Giulia fa dodici ordini: \(12 \times 2{,}50 = 30\) €, il 2,5% di 1.200 €. Marco ne fa uno: 5 €, lo 0,4%. Con una commissione fissa, tanti ordini piccoli costano molto più di uno grande. Chi investe poco alla volta deve cercare commissioni basse o in percentuale, oppure raggruppare gli acquisti.",
      no=['Pochi euro su pochi euro sono tanto. Conta la percentuale: 30 € contro 5 € sulla stessa cifra investita.', None, 'Hai contato un solo ordine di Giulia. Ne fa dodici: 30 € in un anno.']),
    Q("Un intermediario non chiede commissioni ai clienti e viene pagato dalle società che eseguono i loro ordini. Dove nasce il conflitto di interessi?",
      ['Nel fatto che i clienti, non pagando, ordinano troppo spesso', "Nel fatto che guadagna di più mandando l'ordine a chi lo paga meglio, che può non essere chi dà al cliente il prezzo migliore", 'Nel fatto che senza commissioni non può permettersi di eseguire gli ordini grandi'], 1,
      "Chi paga decide. Se a pagare l'intermediario è chi esegue l'ordine, l'ordine tende ad andare dove rende di più all'intermediario. Al cliente resta un prezzo un po' peggiore, che non vede. È il motivo per cui in Europa questa pratica è stata vietata.",
      no=['Può succedere, ma non è un conflitto di interessi: è un effetto del prezzo zero sul comportamento dei clienti.', None, "La dimensione dell'ordine non c'entra. Il punto è da chi arrivano i soldi dell'intermediario."]),
    Q("Marta ha 2.000 €. Due volte al mese vende tutto e compra un'altra azione. Ogni giro le costa 10 € di commissioni (5 € per vendere, 5 € per comprare) e 6 € di differenza denaro-lettera. Vuole spendere meno. Da dove comincia?",
      ["Cerca un intermediario da 4 € a ordine: risparmia 48 € l'anno", "Fa meno giri: oggi spende 384 € l'anno, il 19% dei suoi 2.000 €. Dimezzandoli ne risparmia 192", 'Da nessuna parte: 16 € a giro sono pochi'], 1,
      r"Un giro costa 16 €, lo 0,8% di 2.000 €: sembra poco. Ma i giri sono 24 l'anno: \(24 \times 16 = 384\) €. Per pareggiare, le scelte di Marta devono rendere il 19% in più di chi sta fermo. Cambiare intermediario toglie 48 €. Cambiare abitudine ne toglie centinaia.",
      no=["Risparmierebbe 1 € a ordine, 48 € l'anno su 384. Il problema non è il prezzo di un ordine: è il numero di ordini.", None, 'Sedici euro sono lo 0,8% a giro. Per 24 giri fanno il 19% del suo capitale, ogni anno.'], mossa='decisione'),
  ], "Comprare costa in quattro modi: la commissione, la differenza denaro-lettera, l'impatto sul prezzo, imposte e cambio. Sulla ricevuta ne trovi solo una parte. Commissioni zero non vuol dire costo zero: conta il prezzo a cui l'ordine viene eseguito. Un costo piccolo pagato una volta in dieci anni è trascurabile. Lo stesso costo pagato ogni mese supera quello che le azioni rendono in media.",
     idea="Se le commissioni sono zero, comprare non mi costa niente."),
]
