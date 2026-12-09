# Capitolo 6 di «Azioni», parte 3: le regole del mercato, e quello che succede dopo il clic. Standard di dev/SCRITTURA.md.
from lezioni_lib import Q, P, G, BK, OR, N, LF

LEZIONI = [
  # ---------------------------------------------------------------------------------------------------
  LF('az-6-07', 'equo', 'Un mercato fatto bene, e chi vigila', 10, [
    G("Un amico lavora in un'azienda quotata. A cena ti dice: «Tra una settimana annunciamo che un gruppo americano ci compra, al 30% sopra il prezzo di oggi. Non lo sa ancora nessuno.» Se domani compri quelle azioni, che cosa stai facendo?",
      "Comprare o vendere usando una notizia precisa, non ancora pubblica, capace di muovere il prezzo, si chiama **abuso di informazioni privilegiate**. È vietato in tutta l'Unione Europea, e in Italia è un reato: per chi usa la notizia, per chi la passa, e per chi la riceve sapendo che cos'è.\n\nSe in Borsa vincesse davvero chi sa le cose prima, nessun altro vorrebbe giocarci. Questa lezione spiega che cosa tiene in piedi un mercato.",
      options=["Un affare: ho un'informazione migliore degli altri", "Un reato. E lo ha commesso anche l'amico, raccontandomelo", "Niente di male: le regole valgono solo per chi lavora nell'azienda"], ans=1, mossa='trappola'),
    P('Che cosa rende un mercato fatto bene', r'''
Un mercato fatto bene non è quello dove i prezzi salgono. È quello dove puoi scambiare con uno sconosciuto senza doverti fidare di lui.

Servono cinque cose.

• **Prezzi in vista.** Tutti vedono gli ordini in attesa prima di scambiare, e i prezzi degli scambi subito dopo.
• **Stessa precedenza per tutti.** Prima il prezzo migliore, poi chi è arrivato prima.
• **Notizie a tutti nello stesso momento.** Una società quotata deve rendere pubblica al più presto ogni notizia che può muovere il suo prezzo. Usarla prima è vietato.
• **Scambi garantiti.** La controparte centrale risponde se uno dei due non mantiene.
• **Freni.** Se i prezzi si muovono troppo in fretta, gli scambi si fermano per qualche minuto.

Tre le hai già incontrate in questo capitolo. Le altre due, le notizie e i freni, sono in questa lezione.'''),
    P('Perché il divieto conviene anche a chi è onesto', r'''
Immagina una Borsa dove usare le notizie riservate è permesso.

Nora lascia un ordine: compra Velonda a 11,98 €. Chi glielo prende? Quasi sempre qualcuno che ha solo bisogno di soldi. Ma ogni tanto qualcuno che sa che domani esce una brutta notizia. Contro di lui Nora perde sempre.

Per difendersi può fare una cosa sola: offrire meno. Non più 11,98 €, ma 11,80 €. Chi vende ragiona allo stesso modo, e chiede di più.

| | Differenza denaro-lettera |
|---|---|
| Mercato di cui ti fidi | 4 centesimi |
| Mercato con le carte segnate | 40 centesimi |

Le cifre sono un esempio, il meccanismo no: più è probabile trovarsi di fronte qualcuno che sa, più tutti allargano i prezzi.

Il conto lo pagano gli onesti, che comprano più caro e vendono peggio. E lo pagano le aziende: azioni più costose da scambiare valgono meno, e raccogliere soldi nuovi diventa più difficile.

Il divieto non serve solo a punire i furbi. Serve a tenere stretti i prezzi per tutti.''', mossa='perche'),
    P('È successo davvero: undici anni', r'''
Raj Rajaratnam aveva fondato Galleon, un grande fondo americano. Comprava e vendeva azioni conoscendo in anticipo notizie riservate, che gli arrivavano da persone dentro le aziende. Secondo l'autorità americana dei mercati, una di loro sedeva nei consigli di amministrazione di due colossi: Goldman Sachs e Procter & Gamble.

Sempre secondo l'autorità, il sistema riguardava le azioni di più di 15 società quotate e aveva fruttato oltre 90 milioni di dollari, tra guadagni e perdite evitate.

Nel 2011 Rajaratnam è stato condannato a **11 anni** di carcere. Tra confische, multe e sanzioni ha dovuto pagare più di 156 milioni di dollari. La sola sanzione dell'autorità, 92,8 milioni, era la più alta mai inflitta a una persona in un caso di questo tipo.

Sapeva le cose prima, e per qualche anno ha vinto. Poi ha dovuto restituire più di quanto aveva vinto, e ha perso la libertà.''', mossa='mondo', fonte='galleon-2011'),
    P('È successo davvero: quattro pause in dieci giorni', r'''
Marzo 2020, i primi giorni della pandemia. Lunedì 9, pochi minuti dopo l'apertura, l'indice delle 500 maggiori aziende americane perde il 7%.

Scatta una regola scritta da tempo: tutti gli scambi di azioni si fermano per 15 minuti. Prima di allora era successo una volta sola, nel 1997.

Nei giorni dopo la pausa scatta ancora: il 12, il 16 e il 18 marzo. Quattro volte in dieci giorni.

| Calo dell'indice nella giornata | Che cosa succede |
|---|---|
| −7% | Pausa di 15 minuti |
| −13% | Un'altra pausa di 15 minuti |
| −20% | Scambi chiusi fino al giorno dopo |

La pausa non fa risalire i prezzi, e non è il suo scopo. Dà a tutti il tempo di leggere le notizie, e agli ordini il tempo di tornare nel libro.

A Borsa Italiana il freno lavora titolo per titolo: se un prezzo si muove oltre certi limiti, quel titolo passa per qualche minuto in asta.''', mossa='mondo', fonte='pause-marzo-2020'),
    P('Chi vigila', r'''
Le regole valgono se qualcuno controlla. In Italia i controllori sono due, con compiti diversi.

| Chi | Che cosa guarda |
|---|---|
| **Consob** | Che mercati, società quotate e intermediari siano trasparenti e corretti |
| **Banca d'Italia** | Che banche e intermediari siano solidi |

Un'autorità europea, l'ESMA, lavora perché le regole siano applicate allo stesso modo in tutta l'Unione.

Che cosa fanno: autorizzano chi può offrire servizi di investimento, guardano gli scambi sospetti, sanzionano chi viola le regole.

Che cosa **non** fanno: non ti dicono se un'azione è un buon affare. Quando approva il prospetto di una quotazione, l'autorità controlla che le informazioni siano complete e comprensibili. Non garantisce che l'investimento renderà.

E non possono proteggerti da chi lavora senza autorizzazione. Gli elenchi di chi è autorizzato sono pubblici, sui siti della Consob e della Banca d'Italia. Chi non c'è sta fuori da tutte le regole di questa lezione.'''),
    P('Il rovescio: regole uguali, armi diverse', r'''
Regole uguali non vuol dire giocatori uguali.

Dall'altra parte del tuo ordine ci sono spesso professionisti. Hanno computer che leggono una notizia e reagiscono in millesimi di secondo. Hanno analisti che studiano un'azienda a tempo pieno. È tutto lecito: le notizie sono pubbliche, loro sono solo più veloci e più preparati.

E il controllo non è perfetto: non ogni abuso viene scoperto.

Un mercato fatto bene ti garantisce due cose: che il prezzo che vedi è vero, e che le regole sono le stesse per tutti. Non ti garantisce di vincere.

Che cosa cambia per te:

• sulla velocità hai già perso: comprare «appena esce la notizia» vuol dire arrivare dopo;
• sul tempo hai un vantaggio: nessuno ti giudica ogni tre mesi, e puoi aspettare dieci anni;
• sui costi decidi tu: meno ordini, meno costi.''', mossa='rovescio'),
    BK('Lecito o vietato?', ['Lecito', 'Vietato'], [
      ("Comprare un'azione dopo aver studiato per settimane i suoi bilanci pubblici", 0, 'È il vantaggio che il mercato premia: lavoro su informazioni che tutti possono avere.'),
      ("Vendere le azioni dell'azienda in cui lavori perché sai che domani annuncerà una perdita", 1, 'È abuso di informazioni privilegiate: la notizia non è pubblica, e muoverebbe il prezzo.'),
      ("Diffondere una notizia falsa su un'azienda per farne salire il prezzo, e poi vendere", 1, 'È manipolazione del mercato.'),
      ('Usare computer più veloci per reagire prima degli altri a una notizia pubblica', 0, 'La notizia è di tutti: la velocità è un vantaggio lecito.'),
      ('Riempire il libro di ordini finti, da cancellare prima che vengano eseguiti, per far credere che tutti vogliano comprare', 1, 'È manipolazione del mercato: il libro deve mostrare intenzioni vere.'),
      ("Comprare perché un parente ti ha rivelato un'acquisizione non ancora annunciata", 1, 'Chi riceve la notizia, e sa che è riservata, commette lo stesso abuso di chi gliela passa.')]),
    Q("Un'azienda si quota. Il suo prospetto è stato approvato dall'autorità di vigilanza. Che cosa ti garantisce questa approvazione?",
      ["Che l'autorità considera l'azione un buon investimento", 'Che le informazioni ci sono tutte e sono comprensibili: decidere se il prezzo è giusto resta compito tuo', 'Che il prezzo non potrà scendere sotto quello di quotazione'], 1,
      "L'autorità controlla il documento, non l'affare: completezza, coerenza, comprensibilità. Dentro un prospetto approvato può esserci scritto, in modo chiarissimo, che l'azienda perde soldi. Il prospetto ti dà il materiale per decidere. La decisione è tua.",
      no=["L'autorità non dà giudizi sulla convenienza. Approva anche prospetti di aziende molto rischiose, purché i rischi siano scritti.", None, 'Nessuno garantisce un prezzo. Dopo la quotazione il prezzo lo fanno gli ordini, in su e in giù.']),
    Q("In un mercato dove chi ha notizie riservate può usarle liberamente, che cosa succede alla differenza denaro-lettera?",
      ['Si stringe: i prezzi contengono più informazioni', 'Si allarga: chi lascia un ordine si protegge dal rischio di trovarsi di fronte qualcuno che sa di più', 'Resta uguale: dipende solo da quante azioni esistono'], 1,
      "Chi lascia un ordine nel libro perde ogni volta che dall'altra parte c'è qualcuno che sa. Se quel rischio cresce, l'unica difesa è offrire meno quando si compra e chiedere di più quando si vende. La differenza si allarga, e scambiare costa di più a tutti.",
      no=['I prezzi conterrebbero più informazioni, è vero. Ma chi lascia ordini nel libro perderebbe sempre contro chi sa, e per restare chiederebbe prezzi molto peggiori.', None, 'La differenza dipende da quanti scambiano e da quanto rischia chi lascia un ordine. Il numero di azioni esistenti non la decide.']),
    Q("L'indice perde il 7% in pochi minuti e gli scambi si fermano per un quarto d'ora. A che cosa serve la pausa?",
      ['A far risalire i prezzi', 'A dare tempo: per leggere le notizie, e perché gli ordini tornino nel libro', 'A cancellare gli scambi fatti prima della pausa'], 1,
      "Nei crolli veloci chi di solito lascia ordini di acquisto li ritira, e il libro si svuota: è quello che hai visto il 6 maggio 2010. La pausa non decide dove andrà il prezzo. Fa in modo che, quando si riparte, dall'altra parte ci sia di nuovo qualcuno.",
      no=['Dopo la pausa i prezzi possono scendere ancora: nel marzo 2020 è successo. Lo scopo non è il livello dei prezzi, è il modo in cui si formano.', None, 'Gli scambi fatti restano validi. La pausa ferma quelli nuovi, per qualche minuto.']),
    Q("Una pubblicità promette una app per comprare azioni con «rendimenti garantiti» e «zero rischi». Prima di aprire il conto, qual è il primo controllo da fare?",
      ['Leggere le recensioni degli altri utenti', "Cercare la società negli elenchi pubblici degli intermediari autorizzati: se non c'è, nessuna regola e nessuna tutela ti copre", 'Confrontare le sue commissioni con quelle delle altre app'], 1,
      "Tutto quello che hai visto in questo capitolo (ordini eseguiti secondo le regole, titoli separati dai beni dell'intermediario, vigilanza) vale solo con un intermediario autorizzato. Chi lavora senza autorizzazione può mostrarti sullo schermo i numeri che vuole. E con le azioni un rendimento garantito non esiste: quella promessa è già un segnale.",
      no=["Le recensioni si comprano e si inventano. Un elenco tenuto da un'autorità pubblica no.", None, 'Le commissioni si confrontano tra intermediari veri. Prima devi sapere se questo lo è.'], mossa='decisione'),
  ], "Un mercato fatto bene ha prezzi in vista, la stessa precedenza per tutti, notizie pubblicate a tutti nello stesso momento, scambi garantiti e freni automatici. Usare notizie riservate è un reato: se fosse permesso, tutti allargherebbero i prezzi per difendersi. Consob e Banca d'Italia vigilano su correttezza e solidità, ma non dicono se un'azione è un buon affare. Regole uguali non rendono uguali i giocatori: sulla velocità vincono i professionisti, sul tempo e sui costi puoi vincere tu.",
     idea="La Borsa è un casinò: vince chi sa le cose prima."),

  # ---------------------------------------------------------------------------------------------------
  LF('az-6-08', 'T+2', 'Dopo il clic', 9, [
    G("Velonda paga un dividendo di 0,45 € per azione. La fotografia di chi è socio, e quindi lo riceve, si fa martedì sera. Nora compra 250 azioni lunedì mattina. Quanto incassa?",
      "Nora compra lunedì, ma lo scambio vero tra soldi e azioni avviene due giorni lavorativi dopo: mercoledì. Martedì sera, nei registri, il socio è ancora chi gliele ha vendute. Il dividendo va a lui.\n\nNora non ci rimette: da lunedì l'azione si scambia senza dividendo, e il prezzo parte più basso, più o meno di 0,45 €. Ma una cosa è chiara: premere «Compra» non basta per essere già socia.",
      options=['112,50 €: da lunedì è socia', 'Niente: le azioni comprate lunedì vengono registrate a suo nome mercoledì, dopo la fotografia', '56,25 €: metà a lei, metà a chi ha venduto'], ans=1, mossa='trappola'),
    P("Due momenti: l'accordo e lo scambio", r'''
Quando il tuo ordine viene eseguito succedono due cose, in due momenti diversi.

**L'accordo.** È immediato. Prezzo e quantità sono fissati, e nessuno può più tirarsi indietro. Da quell'istante guadagni e perdite sono tuoi.

**Il regolamento.** È lo scambio vero: i soldi escono dal tuo conto, le azioni vengono registrate a tuo nome. In Europa avviene due giorni lavorativi dopo.

| Compri | Regolamento |
|---|---|
| Lunedì | Mercoledì |
| Giovedì | Lunedì |
| Venerdì | Martedì |

Sabato e domenica non contano.

Nel frattempo il tuo intermediario ti mostra già le azioni sul conto, e di solito ti lascia rivenderle. Per questo quasi nessuno si accorge dei due giorni.

Ma per i registri, e per i diritti che dipendono dai registri, conta la data del regolamento.'''),
    P('Perché non subito', r'''
Lo scambio potrebbe essere immediato? Per un ordine solo, sì. Per milioni di ordini al giorno conviene aspettare e fare i conti alla fine.

In una giornata la banca di Nora compra Velonda per alcuni clienti e la vende per altri. Invece di muovere soldi e azioni a ogni ordine, a fine giornata si tira la somma e si muove solo la differenza.

| La banca di Nora, in un giorno | Azioni Velonda |
|---|---|
| Comprate per i clienti | 10.000 |
| Vendute per i clienti | 9.200 |
| Da ricevere davvero | 800 |

Poi serve tempo per trovare soldi e titoli, anche tra paesi e fusi orari diversi, e per correggere gli errori.

Ma aspettare costa. Per due giorni restano in giro promesse non ancora mantenute: è il rischio che la controparte centrale copre chiedendo garanzie, come nella prima lezione del capitolo.

Meno giorni di attesa, meno promesse aperte, meno garanzie da versare.''', mossa='perche'),
    P('È successo davvero: da due giorni a uno', r'''
Negli Stati Uniti, dal 2017, il regolamento arrivava due giorni dopo lo scambio.

Dal **28 maggio 2024** arriva dopo un giorno solo: chi compra lunedì ha le azioni martedì.

L'Unione Europea ha fissato la sua data: **11 ottobre 2027**. Da quel giorno anche qui il regolamento passerà da due giorni a uno.

Per chi investe cambia poco: i soldi di una vendita arrivano un giorno prima, e quelli per un acquisto vanno trovati un giorno prima.

Per chi sta in mezzo cambia molto: un giorno in meno di promesse da garantire. È il problema che hai visto con GameStop, quando in poche ore la cassa di compensazione chiese miliardi di garanzie.

Le date di questa lezione, quelle del dividendo comprese, valgono con il regolamento a due giorni: dall'11 ottobre 2027 si accorciano.''', mossa='mondo', fonte='regolamento-un-giorno'),
    P('Le tre date del dividendo', r'''
Ora la domanda di inizio lezione si spiega da sola. Ogni dividendo ha tre date.

| Data | Che cosa succede |
|---|---|
| **Stacco** | Da questo giorno chi compra non riceve il dividendo. Il prezzo parte più basso, più o meno dell'importo |
| **Record date** | Il giorno lavorativo dopo. La sera si fotografa chi è socio |
| **Pagamento** | Di norma il giorno dopo ancora |

A Borsa Italiana lo stacco cade di solito il lunedì. Quindi: record date martedì, pagamento mercoledì.

Conta i giorni. Chi compra venerdì ha il regolamento martedì: è nella fotografia. Chi compra lunedì lo ha mercoledì: è fuori.

La regola pratica: per avere il dividendo devi comprare **entro il giorno di Borsa prima dello stacco**.

E non è un regalo. Chi compra venerdì paga un prezzo che contiene il dividendo. Lunedì l'azione vale meno, più o meno di quell'importo. E sul dividendo incassato si pagano le imposte.'''),
    OR('Nora compra venerdì, prima dello stacco. Metti in ordine quello che succede', ['Venerdì: Nora compra. Il prezzo contiene ancora il dividendo', "Lunedì: stacco. L'azione parte più bassa", "Martedì: regolamento dell'acquisto, e fotografia dei soci. Nora c'è", 'Mercoledì: il dividendo arriva sul conto di Nora'],
       after='Comprando lunedì sarebbe slittato tutto di un giorno di Borsa: regolamento mercoledì, fuori dalla fotografia di martedì.'),
    N(r'''
Un'azione chiude venerdì a 20,00 €. Lunedì stacca un dividendo di 0,80 €.

Se nel fine settimana non arriva nessuna notizia, intorno a che prezzo ti aspetti l'apertura di lunedì?''', 19.2, '€',
      r'''
Da lunedì chi compra non riceve più gli 0,80 €. L'azione vale quindi 0,80 € in meno:

$$20{,}00 - 0{,}80 = 19{,}20 \text{ €}$$

Chi aveva l'azione venerdì non ha perso niente: ha un'azione da 19,20 € e 0,80 € in arrivo sul conto. Un grafico che mostra solo il prezzo, però, quel giorno segna −4%.''', tol=0.01, dec=2),
    P('Il rovescio: i due giorni contano anche quando vendi', r'''
Fin qui i due giorni sembrano un dettaglio da registri. Quando vendi diventano soldi.

Vendi lunedì 3.000 € di azioni. I soldi sono davvero tuoi mercoledì.

• Per comprare altre azioni di solito non devi aspettare: l'intermediario te li lascia usare subito.
• Per portarli fuori, sul conto corrente, di norma devi aspettare il regolamento. Se martedì hai una scadenza da pagare, vendere lunedì è tardi.

E le azioni, dove sono? Non in un cassetto. Sono una riga in due registri: quello del depositario centrale, dove compare il tuo intermediario, e quello dell'intermediario, dove compari tu.

Per legge restano tue, separate dai beni dell'intermediario. Ma se un giorno vuoi cambiare intermediario, quella riga va spostata da un registro all'altro, e può volerci del tempo.

Possedere un'azione vuol dire essere scritti nel registro giusto, nel giorno giusto.''', mossa='rovescio'),
    Q("Compri giovedì. Con il regolamento a due giorni lavorativi, quando le azioni vengono registrate a tuo nome?",
      ['Venerdì', 'Sabato', 'Lunedì'], 2,
      "Due giorni lavorativi dopo giovedì: venerdì è il primo, lunedì il secondo. Sabato e domenica i registri sono fermi. Un acquisto fatto a fine settimana si regola nella settimana dopo.",
      no=['Venerdì è un solo giorno lavorativo dopo giovedì. Ne servono due.', 'Sabato i mercati e i registri sono chiusi: non è un giorno lavorativo.', None]),
    Q("Mercoledì devi fare un bonifico di 3.000 € dal conto corrente. Quei soldi sono investiti in azioni. Con il regolamento a due giorni, qual è l'ultimo giorno utile per vendere?",
      ['Mercoledì mattina: i soldi arrivano subito', 'Martedì: un giorno basta', 'Lunedì: i soldi della vendita arrivano due giorni lavorativi dopo'], 2,
      "Il prezzo si fissa quando vendi, ma i soldi arrivano con il regolamento: lunedì più due giorni lavorativi fa mercoledì. Chi investe soldi che possono servirgli da un giorno all'altro deve contare anche questi due giorni. E non può scegliere a che prezzo vendere.",
      no=['Mercoledì fissi il prezzo, ma i soldi arrivano venerdì. Sullo schermo li vedi, sul conto corrente non ci sono ancora.', 'Martedì più due giorni lavorativi fa giovedì: un giorno di ritardo.', None]),
    Q("È il momento. Nora vuole 250 Velonda. Nel libro la lettera è 12,02 € per 100 azioni; poi ci sono 100 azioni a 12,05 € e 300 a 12,10 €. Lo stacco del dividendo è tra tre settimane. Quale ordine mette insieme quello che ha imparato?",
      ["A mercato, alle 9:00 in punto: l'importante è esserci prima dello stacco", 'Con limite a 12,10 €, valido solo oggi, a mattina avviata: compra subito, ha un tetto al prezzo, e sa già che le costerà circa 17 €', 'Con limite a 11,00 €, valido 30 giorni, e uno stop a 10 € appena eseguito'], 1,
      "Il limite a 12,10 € copre i tre livelli del libro che le servono, e la protegge se il libro si svuota. La validità di un giorno evita l'ordine dimenticato. A mattina avviata la differenza denaro-lettera è più stretta che in apertura. Il costo, 17 €, lo paga una volta in dieci anni. Due giorni lavorativi dopo le 250 azioni sono registrate a suo nome: Nora è socia di Velonda.",
      no=["Tre settimane sono tante: non serve correre. E un ordine a mercato in apertura è il modo più caro di comprare un'azione poco scambiata.", None, 'A 11,00 € forse non comprerà mai. Se compra, sarà in un giorno di brutte notizie. E lo stop, per chi ha scelto guardando il valore, vende proprio quando il prezzo diventa migliore.'], mossa='decisione'),
  ], "L'accordo sul prezzo è immediato. Lo scambio vero tra soldi e azioni, il regolamento, in Europa avviene due giorni lavorativi dopo (uno dall'11 ottobre 2027, come già negli Stati Uniti). Per questo il dividendo va a chi ha comprato entro il giorno di Borsa prima dello stacco, e i soldi di una vendita arrivano due giorni dopo. Le azioni sono righe in due registri, separate per legge dai beni dell'intermediario.",
     idea="Appena premo «Compra», le azioni sono mie."),
]
