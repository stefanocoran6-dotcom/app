# Capitolo 9 di «Azioni», parte 2: a leva. Standard di dev/SCRITTURA.md. I numeri stanno in azioni_dati.py.
from lezioni_lib import Q, P, G, BK, N, LF

LEZIONI = [
  # ---------------------------------------------------------------------------------------------------
  LF('az-9-03', '25%', 'Comprare a margine', 10, [
    G("Nora compra 1.000 azioni Velonda a 12 €: 6.000 € li mette lei, 6.000 glieli presta il suo intermediario. L'intermediario vuole che i soldi di Nora restino sempre almeno il 25% del valore delle azioni. Sotto quale prezzo le chiede altri soldi?",
      "**8 €.** A 8 € le azioni valgono 8.000 €. Il debito resta 6.000, quindi i soldi di Nora sono 2.000 €: proprio il 25% di 8.000. Basta un calo del 33%.\n\nSotto quella soglia l'intermediario le chiede di versare altri soldi, o vende lui le azioni. Comprare con soldi prestati toglie a chi investe la cosa più preziosa che ha: il tempo. In questa lezione vedi perché.",
      options=['9 €: quando le azioni hanno perso il 25%', '8 €', '6 €: quando Nora ha perso tutti i suoi soldi'], ans=1, mossa='trappola'),
    P('Comprare con soldi prestati', r'''
Comprare **a margine** vuol dire comprare azioni in parte con soldi prestati dall'intermediario, che tiene le azioni in garanzia. Ci sono due soglie.

• Il **margine iniziale**: la parte del prezzo che devi mettere tu all'inizio.
• Il **margine di mantenimento**: la parte del valore delle azioni che i tuoi soldi devono coprire sempre, anche dopo.

I tuoi soldi, qui, sono il valore delle azioni meno il debito. Il debito resta fermo; il valore no. Se le azioni scendono, tutta la perdita esce dai tuoi soldi.

Negli Stati Uniti la legge chiede almeno il 50% all'inizio e almeno il 25% di mantenimento, e molti intermediari chiedono di più. In Europa ogni intermediario fissa le sue soglie.'''),
    P('Quando arriva il richiamo', r'''
Quando i tuoi soldi scendono sotto il margine di mantenimento arriva il **richiamo di margine**: l'intermediario ti chiede di versare altri soldi, o altri titoli, in fretta.

Il prezzo sotto cui succede:

$$P^* = P_0 \times \frac{1 - m_i}{1 - m_m}$$

\(P_0\) = prezzo d'acquisto, \(m_i\) = margine iniziale, \(m_m\) = margine di mantenimento.

Per Nora:

$$P^* = 12 \times \frac{1 - 0{,}5}{1 - 0{,}25} = 8 \text{ €}$$

Se non versa, l'intermediario può vendere le sue azioni anche senza chiederle niente, al prezzo che trova. E se le azioni valgono meno del debito, la differenza la deve lei: a margine si può perdere più di quello che si è messo.''', mossa='perche'),
    P('È successo davvero: Archegos', r'''
Archegos era la società d'investimento privata di Bill Hwang. Prendeva posizioni enormi in azioni con soldi delle banche, attraverso contratti che permettono di farlo versando pochi soldi all'inizio.

A marzo 2020 aveva circa 1,5 miliardi di dollari e posizioni per 10. Un anno dopo, più di 36 miliardi e posizioni per 160, concentrate in poche aziende.

$$\frac{36}{160} = 22{,}5\%$$

Bastava che quelle azioni perdessero il 22,5% perché i soldi di Archegos sparissero. A fine marzo 2021 alcune scendono, arrivano i richiami, e Archegos non riesce a pagarli. Le banche vendono in pochi giorni più di 20 miliardi di dollari di azioni, e perdono in tutto circa 10 miliardi: 5,5 solo Credit Suisse.

Nel 2024 Hwang è stato condannato a 18 anni di carcere per frode.''', mossa='mondo', fonte='archegos-2021'),
    P('Il rovescio: il richiamo protegge chi presta', r'''
Allora basta un intermediario con soglie più basse? No: il richiamo non è fatto per proteggere te, ma chi ti presta i soldi. E un margine iniziale più basso vuol dire più debito, e un richiamo che arriva dopo un calo più piccolo.

Il richiamo arriva quando i prezzi sono già scesi, e lascia due scelte cattive: mettere altri soldi in un investimento che sta andando male, o vendere nel momento peggiore.

Chi ha comprato senza debiti, nello stesso calo, può aspettare. Se Velonda scende a 7 € e poi torna a 12, Nora senza debiti non ha perso niente. Nora a margine, se ha dovuto vendere a 7 €, ha perso 5.000 dei suoi 6.000 €, e la risalita la guarda da fuori.''', mossa='rovescio'),
    BK('Nora ha 1.000 Velonda pagate 12 €, metà a debito, con il 25% di mantenimento. Arriva il richiamo?', ['Richiamo', 'Niente richiamo'], [
      ('Velonda scende a 10 €', 1, 'I soldi di Nora sono 4.000 € su 10.000: il 40%, sopra il 25%.'),
      ('Velonda scende a 8,50 €', 1, 'Sono 2.500 € su 8.500: il 29%, ancora sopra la soglia.'),
      ('Velonda scende a 7,50 €', 0, 'Sono 1.500 € su 7.500: il 20%, sotto il 25%.'),
      ('Velonda scende a 5 €', 0, 'Le azioni valgono meno del debito: i soldi di Nora sono finiti, e lei deve 1.000 €.'),
      ("Velonda a 9 €, ma il mantenimento sale al 40%", 0, 'Ora la soglia è 12 × 0,5 / 0,6 = 10 €: a 9 € arriva il richiamo.')]),
    N(r'''
Velonda scende a 7 €. Nora ha 1.000 azioni e 6.000 € di debito.

Quanti euro deve versare, almeno, per tornare al 25% di mantenimento?''', 750, '€',
      r'''
Le azioni valgono 7.000 €, i soldi di Nora sono 7.000 − 6.000 = 1.000 €. Per il 25% gliene servono:

$$7.000 \times 25\% - 1.000 = 1.750 - 1.000 = 750 \text{ €}$$

**750 €** subito. E se Velonda scende ancora, ne servono altri.''', tol=0),
    Q("Un intermediario offre di comprare a margine mettendo solo il 20% all'inizio, con il 15% di mantenimento. Rispetto al 50% e al 25%, che cosa cambia?",
      ['È più comodo: le soglie sono più basse', 'Il richiamo arriva dopo un calo molto più piccolo', 'Il richiamo arriva dopo un calo più grande'], 1,
      "Con il 20% iniziale il debito è l'80% del valore, e i soldi propri devono restarne almeno il 15%. Il richiamo arriva quando il prezzo scende sotto 0,80 / 0,85 di quello d'acquisto, cioè il 94%: basta un calo di circa il 6%, invece del 33%. Meno soldi propri vuol dire più leva, e meno spazio per sbagliare.",
      no=["Soglie più basse vogliono dire più debito: il rischio arriva prima, non dopo.", None, "Il mantenimento è più basso, ma con l'80% di debito la leva è 5, e ogni calo pesa cinque volte sui soldi propri."]),
    Q("Velonda scende a 7,50 € e a Nora arriva il richiamo: deve versare 375 € entro due giorni. Che cosa deve chiedersi?",
      ['Niente: versa subito, prima o poi risale', 'Se oggi la ricomprerebbe, a 7,50 €, con soldi suoi', "Niente: aspetta, l'intermediario non vende davvero"], 1,
      "Versare altri soldi vuol dire puntare ancora su Velonda, con un debito sopra. Ha senso solo se Nora la comprerebbe comunque oggi, con soldi suoi. Se no, è meglio ridurre la posizione adesso, finché le restano soldi da salvare. Aspettare non è una strada: se non versa, l'intermediario vende quando vuole lui.",
      no=["Prima o poi può arrivare dopo un altro richiamo: chi versa per abitudine rischia di perdere anche i soldi nuovi.", None, "L'intermediario può vendere senza avvisare: aspettare vuol dire lasciargli scegliere prezzo e momento."], mossa='decisione'),
  ], "Comprare a margine vuol dire comprare in parte con soldi prestati dall'intermediario. Il margine iniziale è la parte che metti tu; quello di mantenimento è la parte del valore che i tuoi soldi devono coprire sempre. Sotto quella soglia arriva il richiamo: versi altri soldi, o l'intermediario vende, anche senza chiedere. Con 50% e 25% il richiamo arriva dopo un calo del 33%. Archegos, con 36 miliardi propri e 160 di posizioni, nel 2021 è crollata in pochi giorni. Chi non ha debiti può aspettare; chi è a margine no.",
     idea="Se compro con soldi prestati e l'azione scende, posso aspettare che risalga."),

  # ---------------------------------------------------------------------------------------------------
  LF('az-9-04', '×2', 'La leva nei due sensi', 10, [
    G("Nora compra azioni Velonda con 6.000 € suoi e 6.000 presi in prestito al 5% l'anno. In un anno Velonda sale del 10%. Quanto guadagna Nora sui suoi 6.000 €?",
      "**Il 15%.** Le azioni passano da 12.000 a 13.200 €: 1.200 € in più. Ma il prestito costa 300 € di interessi. Restano 900 € su 6.000: il 15%, non il 20%.\n\nE se Velonda scende del 10%? Nora perde 1.200 €, più i 300 di interessi: 1.500 € su 6.000, il 25%. La leva moltiplica nei due sensi, e gli interessi pesano sempre dalla stessa parte. In questa lezione vedi quanto.",
      options=['Il 15%', 'Il 20%: con la leva 2, il doppio', "Il 10%, come l'azione"], ans=0, mossa='trappola'),
    P('Il conto della leva', r'''
La **leva** è il valore di quello che compri diviso i soldi tuoi. Con 12.000 € di azioni e 6.000 € suoi, Nora ha leva 2.

$$R_{\text{tuo}} = \frac{R \times V - i \times D}{C}$$

\(R\) = rendimento dell'azione, \(V\) = valore comprato, \(i\) = tasso del prestito, \(D\) = debito, \(C\) = soldi tuoi.

| Velonda | Senza leva | Leva 2 |
|---|---|---|
| +20% | +20% | +35% |
| +10% | +10% | +15% |
| 0% | 0% | −5% |
| −10% | −10% | −25% |
| −20% | −20% | −45% |

Con la leva 2 si guadagna il doppio meno gli interessi, e si perde il doppio più gli interessi. E anche quando l'azione sta ferma, chi ha la leva perde.''', mossa='perche'),
    P('Perdere, poi recuperare', r'''
La leva fa più male nei cali per una ragione semplice: dopo una perdita, per tornare pari serve un guadagno più grande.

• Se perdi il 25%, per tornare pari ti serve il 33%.
• Se perdi il 50%, ti serve il 100%.
• Se perdi tutto, non torni più.

Con la leva 2, un calo del 25% di Velonda porta via a Nora più della metà dei suoi soldi. Con la leva 4, la stessa discesa li cancella tutti.

Per questo, anche con un'idea giusta, chi ha più leva resiste a meno cali: il mercato può dargli ragione quando lui non c'è più.'''),
    P('È successo davvero: i CFD in Europa', r'''
I **CFD** sono contratti che si comprano online e che fanno guadagnare o perdere sulle variazioni di un prezzo, di un'azione, di una valuta o dell'oro, versando solo una parte del valore. Sono leva allo stato puro.

Nel 2018 l'ESMA, l'autorità europea dei mercati, raccoglie i dati delle autorità nazionali: tra il 74% e l'89% dei conti dei piccoli investitori perde soldi con i CFD.

Così, nello stesso anno, fissa dei limiti per chi non è professionista:

• leva al massimo 30 sulle valute principali, 5 sulle singole azioni, 2 sulle criptovalute;
• la posizione si chiude da sola quando i soldi sul conto scendono a metà del margine richiesto;
• non si può perdere più di quello che c'è sul conto.

E chi vende CFD deve scrivere, ben in vista, quanti dei suoi clienti perdono soldi.''', mossa='mondo', fonte='esma-cfd-2018'),
    P('Il rovescio: la leva che usano quasi tutti', r'''
Allora la leva va sempre evitata? Chi compra casa con un mutuo usa la leva: con 40.000 € suoi e 160.000 di mutuo compra una casa da 200.000, leva 5. Lo fanno molte famiglie, e spesso va bene.

La differenza non sta nella leva, ma in due domande.

• **Chi presta può costringerti a vendere?** Se la casa perde valore, la banca non chiede indietro il mutuo finché paghi le rate. Chi compra azioni a margine riceve il richiamo.
• **Quanto costa, rispetto a quanto rende?** Se il prestito costa più di quanto rende quello che compri, la leva lavora contro di te, anche senza crolli.

La leva da sola non è buona o cattiva. È pericolosa quando qualcuno può scegliere per te il momento di vendere.''', mossa='rovescio'),
    BK('Qualcuno ti può costringere a vendere?', ['Sì', 'No'], [
      ('Azioni comprate a margine', 0, "Se scendono troppo arriva il richiamo, e l'intermediario può vendere."),
      ('Un CFD con leva 5', 0, 'A metà del margine richiesto la posizione si chiude da sola.'),
      ('Un mutuo per la casa, con le rate pagate', 1, 'Se la casa vale meno, la banca non chiede indietro il prestito.'),
      ('Azioni comprate tutte con soldi tuoi', 1, 'Nessuno ti obbliga a vendere: puoi aspettare.'),
      ('Una vendita allo scoperto', 0, 'Chi ha prestato può chiedere indietro le azioni, e se il prezzo sale arrivano i richiami.')]),
    N(r'''
Ugo compra azioni con 10.000 € suoi e 10.000 presi in prestito al 4% l'anno. In un anno l'azione scende del 15%.

Quanto perde Ugo, in percentuale sui suoi soldi?''', 34, '%',
      r'''
Perde il 15% di 20.000 €, più gli interessi su 10.000:

$$20.000 \times 15\% + 10.000 \times 4\% = 3.400 \text{ €}$$

$$\frac{3.400}{10.000} = 34\%$$

**34%**: più del doppio del 15% dell'azione.''', tol=0),
    Q("Lia e Ugo comprano la stessa azione, che in un anno resta ferma. Lia la paga tutta con soldi suoi; Ugo ha leva 3, con un prestito al 6%. Com'è andato l'anno?",
      ["Pari per tutti e due: l'azione è ferma", 'Lia pari, Ugo perde il 12% dei suoi soldi', 'Ugo guadagna di più: ha più azioni'], 1,
      "Con leva 3 Ugo ha preso in prestito il doppio dei suoi soldi. Al 6%, gli interessi valgono il 12% di quello che ha messo lui, e l'azione ferma non gli dà niente per pagarli. Lia non ha debiti, e non perde niente.",
      no=["L'azione è ferma, ma il prestito di Ugo costa lo stesso: gli interessi si pagano comunque.", None, "Più azioni servono solo se l'azione sale: ferma, restano solo gli interessi da pagare."]),
    Q("Nora vede una pubblicità: «Investi su Velonda con leva 5: con 1.000 € muovi 5.000 €». Che cosa deve guardare per prima cosa?",
      ['Quanto guadagnerebbe se Velonda salisse del 10%', 'Quale calo di Velonda le chiude la posizione', 'Se il contratto si compra anche dal telefono'], 1,
      "Con leva 5, un calo del 10% di Velonda le porta via 500 €, metà dei suoi soldi: con le regole europee è lì che la posizione si chiude da sola. Poi c'è l'avvertenza obbligatoria, con la quota dei clienti di quel venditore che perdono soldi. Il guadagno possibile è la parte della pubblicità; il rischio è la parte da leggere.",
      no=["È quello che la pubblicità mette in vista: un +10% diventa +50%, ma un −10% si porta via metà dei soldi.", None, "Comprare dal telefono è facile; la domanda è quanto basta per perdere."], mossa='decisione'),
  ], "La leva è il valore di quello che compri diviso i soldi tuoi. Moltiplica guadagni e perdite, e gli interessi pesano sempre contro: con leva 2 e il 5% di interessi, un +10% dell'azione diventa +15%, un −10% diventa −25%. Dopo una perdita serve un guadagno più grande per tornare pari, e con abbastanza leva un calo cancella tutto. Nel 2018 l'ESMA ha trovato che tra il 74% e l'89% dei piccoli investitori perde con i CFD, e ne ha limitato la leva. La leva è pericolosa quando qualcuno può costringerti a vendere.",
     idea="Con la leva 2 guadagno il doppio di chi non ha debiti."),
]
