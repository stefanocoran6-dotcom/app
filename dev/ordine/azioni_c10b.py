# Capitolo 10 di «Azioni», parte 2: regole, errori e grafici. Standard di dev/SCRITTURA.md. I numeri stanno in azioni_dati.py.
from lezioni_lib import Q, P, G, BK, N, LF

LEZIONI = [
  # ---------------------------------------------------------------------------------------------------
  LF('az-10-03', '58%', 'Le anomalie', 10, [
    G("Due studiosi raccolgono 97 regole che, secondo ricerche pubblicate, permettevano di battere il mercato. Che cosa succede ai loro guadagni dopo la pubblicazione?",
      "**Scendono di più della metà**: in media del 58%. Già negli anni dopo quelli studiati, prima della pubblicazione, rendevano il 26% in meno. Dopo la pubblicazione, quando tutti le conoscono, il calo più che raddoppia.\n\nUn'anomalia è un comportamento dei prezzi che l'efficienza non si aspetta. Molte esistono davvero, ma appena si scoprono, chi le sfrutta le consuma. In questa lezione vedi le più famose, e perché seguirle non è facile come sembra.",
      options=['Restano uguali: una regola è una regola', 'Crescono: le usano più persone', 'Scendono di più della metà'], ans=2, mossa='trappola'),
    P('Le anomalie più famose', r'''
Guardando i prezzi del passato, gli studiosi hanno trovato regole che battevano il mercato.

• **Effetto gennaio**: circa metà del guadagno in più delle aziende piccole arrivava a gennaio, e buona parte nei primi giorni dell'anno.
• **Momentum**: le azioni salite di più negli ultimi 3-12 mesi continuavano a salire per qualche mese; quelle scese, a scendere.
• **Valore**: le azioni che costano poco rispetto al loro patrimonio rendevano più di quelle care.
• **Aziende piccole**: le aziende piccole rendevano più delle grandi.

Ogni anomalia ha due spiegazioni possibili. O è il premio per un rischio, e allora chi la segue guadagna di più perché rischia di più. O è un errore degli investitori, e allora dura finché qualcuno non lo corregge.''', mossa='perche'),
    P('È successo davvero: 97 regole, prima e dopo', r'''
Nel 2016 due studiosi, David McLean e Jeffrey Pontiff, prendono 97 regole che ricerche pubblicate indicavano come capaci di battere il mercato. Per ognuna guardano tre periodi: gli anni studiati, gli anni dopo ma prima della pubblicazione, gli anni dopo la pubblicazione.

| Periodo | Guadagno |
|---|---|
| Anni studiati | 100 |
| Dopo, prima di pubblicare | 74 |
| Dopo la pubblicazione | 42 |

Una parte del calo arriva subito: alcune regole erano in parte fortuna, trovate cercando tra tanti dati. Il resto arriva quando la regola diventa nota: sulle azioni indicate gli scambi aumentano, e il guadagno si assottiglia.

In media le regole pubblicate restano positive, ma molto più piccole.''', mossa='mondo', fonte='mclean-pontiff-2016'),
    P('Il rovescio: le anomalie che restano', r'''
Allora le anomalie spariscono tutte, appena si scoprono? Non tutte. Alcune restano perché seguirle è difficile, o fa paura.

Comprare le aziende che costano poco vuol dire spesso comprare quelle che tutti evitano: in crisi, con notizie brutte, a volte per anni. Seguire il momentum vuol dire comprare quello che è già salito e vendere in fretta, con costi alti e cadute improvvise quando il vento gira.

Un guadagno in più che dura, di solito, si paga: con un rischio, con anni difficili, o con la fatica di fare il contrario di tutti. Se fosse comodo, qualcuno lo avrebbe già preso.''', mossa='rovescio'),
    BK('Quale anomalia segue?', ['Momentum', 'Valore', 'Aziende piccole'], [
      ("Comprare le azioni salite di più nell'ultimo anno", 0, 'Scommette che chi è salito continui a salire.'),
      ('Comprare le aziende con il P/E più basso del settore', 1, 'Compra quello che costa poco rispetto agli utili.'),
      ('Comprare aziende che valgono poche decine di milioni', 2, 'Punta sulla dimensione, non sul prezzo.'),
      ('Vendere le azioni scese di più negli ultimi mesi', 0, 'È lo stesso momentum, al ribasso.'),
      ('Comprare aziende che costano meno del loro patrimonio', 1, 'Prezzo basso rispetto al patrimonio: è la regola del valore.')]),
    N(r'''
Una regola rendeva il 6% l'anno più del mercato negli anni studiati. Dopo la pubblicazione il guadagno scende del 58%, come nella media delle 97 regole.

Quanto resta, in punti percentuali l'anno?''', 2.52, '%',
      r'''
$$6 \times (1 - 58\%) = 6 \times 0{,}42 = 2{,}52$$

Restano **2,52 punti** l'anno. E se seguire la regola costa 2 punti l'anno di compravendite, ne resta mezzo.''', tol=0.05, dec=2),
    Q("Una regola ha battuto il mercato dal 1950 al 2000, negli studi. Perché potrebbe non funzionare più?",
      ['I mercati cambiano a caso, ogni anno', 'Era in parte fortuna, e ora la usano in tanti', 'Ogni regola funziona al massimo cinquanta anni'], 1,
      "Tra tante regole provate sui dati del passato, qualcuna batte il mercato per caso. E quelle vere, una volta pubblicate, vengono usate da molti investitori, che comprano e vendono prima degli altri e assottigliano il guadagno. È quello che hanno misurato McLean e Pontiff.",
      no=["Non è il caso: il motivo si può misurare, ed è che chi conosce la regola la sfrutta.", None, "Non c'è una scadenza: una regola si consuma quando diventa nota, non dopo un numero di anni."]),
    Q("Nora vede la pubblicità di una strategia che, calcolata a ritroso, avrebbe battuto il mercato del 5% l'anno per trent'anni. Costa 300 € l'anno. Che cosa deve chiedersi?",
      ["Niente: trent'anni sono una prova solida", 'Se ha funzionato anche dopo, con soldi e costi veri', 'Quanti clienti ha già il sito che la vende'], 1,
      "Calcolare a ritroso è facile: tra migliaia di regole provate, qualcuna avrà battuto il mercato per caso. Conta che cosa è successo dopo che la regola è stata trovata, con soldi veri, costi veri e tasse. E se la strategia funzionasse davvero, a chi la vende converrebbe usarla, non venderla a 300 € l'anno.",
      no=["Trent'anni calcolati dopo non sono trent'anni vissuti: la regola è stata scelta proprio perché il passato le dava ragione.", None, "Tanti clienti dicono che la pubblicità funziona, non la strategia."], mossa='decisione'),
  ], "Un'anomalia è un comportamento dei prezzi che l'efficienza non si aspetta: l'effetto gennaio, il momentum, il valore, le aziende piccole. Può essere il premio per un rischio o un errore degli investitori. McLean e Pontiff, su 97 regole pubblicate, trovano che il guadagno cala del 26% fuori dagli anni studiati e del 58% dopo la pubblicazione. Le anomalie che restano, di solito, sono quelle scomode da seguire. Una strategia calcolata a ritroso dice com'era il passato.",
     idea="Se una regola ha battuto il mercato per decenni, continuerà a batterlo."),

  # ---------------------------------------------------------------------------------------------------
  LF('az-10-04', '11,4', 'Gli errori che costano', 10, [
    G("Due studiosi guardano i conti di 66.465 famiglie americane, dal 1991 al 1996. Il mercato rende il 17,9% l'anno. Quanto rendono le famiglie che comprano e vendono di più?",
      "**L'11,4% l'anno**, contro il 17,9% del mercato. La famiglia media fa il 16,4%: anche lei peggio del mercato, ma meno.\n\nNon perché sappiano poco: le spese delle tante compravendite, e la sicurezza di saperne più degli altri, si mangiano il risultato. Nelle Basi hai visto i nomi di questi errori. Qui vedi quanto costano.",
      options=['Più del mercato: chi si muove coglie le occasioni', "L'11,4% l'anno", 'Come il mercato, il 17,9%'], ans=1, mossa='trappola'),
    P('Errori che non vengono dall\'ignoranza', r'''
Molti errori di chi investe non dipendono da quanto sa, ma da come è fatto. Tre li hai già incontrati nelle Basi:

• l'**avversione alle perdite**: una perdita pesa più di un guadagno uguale;
• l'**eccesso di fiducia**: ci si crede più bravi della media;
• l'**effetto gregge**: si fa quello che fanno tutti.

Insieme ne producono un altro, molto studiato: si vendono in fretta le azioni in guadagno, per incassare il guadagno, e si tengono quelle in perdita, sperando che tornino su. Si chiama **effetto disposizione**.

Conoscerli non basta a evitarli: li fa anche chi ne sa molto. Ma si possono misurare, e si possono contenere con delle regole.''', mossa='perche'),
    P('È successo davvero: 66.465 famiglie', r'''
Brad Barber e Terrance Odean, due studiosi americani, ottengono i conti di 66.465 famiglie clienti di un grande intermediario a basso costo, dal 1991 al 1996, e guardano ogni acquisto e ogni vendita.

| | Ogni anno |
|---|---|
| Il mercato | 17,9% |
| La famiglia media | 16,4% |
| Le più attive | 11,4% |

Le famiglie che comprano e vendono di più fanno peggio di tutte. La spiegazione degli autori: l'eccesso di fiducia fa muovere troppo, e ogni movimento costa.

In un altro studio, su 10.000 conti, Odean trova che chi investe vende molto più volentieri le azioni in guadagno che quelle in perdita. E quello che succede dopo non dà ragione a questa scelta.''', mossa='mondo', fonte='barber-odean-2000'),
    P("Il rovescio: l'istinto non sbaglia sempre", r'''
Allora l'istinto sbaglia sempre? Non sempre. La stessa paura che fa vendere nel panico tiene molti lontani dalla leva e dalle scommesse più rischiose, quelle del capitolo «A leva e al ribasso».

E l'effetto gregge, a volte, ha ragione: se tutti comprano una cosa, spesso c'è un motivo. Il problema è che non dice quando il motivo è finito.

Per questo chi investe bene non cerca di non avere istinti. Si dà delle regole prima di averne bisogno: quanto investire, quando ribilanciare, quando non toccare niente. E le scrive, perché nel panico o nell'euforia sono più difficili da ricordare.''', mossa='rovescio'),
    BK('Quale errore è?', ['Paura di perdere', 'Troppa fiducia', 'Gregge'], [
      ("Tenere un'azione in perdita finché non torna su", 0, 'Vendere vorrebbe dire accettare la perdita.'),
      ("Fare 50 operazioni l'anno, sicuri di capire il mercato", 1, 'Ci si crede più bravi degli altri, e ogni operazione costa.'),
      ("Comprare un'azione perché ne parlano tutti", 2, 'Si fa quello che fanno gli altri.'),
      ("Vendere subito un'azione salita del 10%, per non perdere il guadagno", 0, 'Si incassa in fretta per paura che il guadagno sparisca.'),
      ("Mettere tutto su un'azione che si crede di conoscere bene", 1, 'Ci si fida troppo di quello che si sa.')]),
    N(r'''
Investi 10.000 € per 5 anni. Il mercato rende il 17,9% l'anno; chi si muove di più, come nello studio, l'11,4%.

Quanti euro in meno ha alla fine chi si muove di più?''', 5624, '€',
      r'''
$$10.000 \times 1{,}179^{5} = 22.781 \text{ €}$$

$$10.000 \times 1{,}114^{5} = 17.156 \text{ €}$$

**5.624 €** in meno in cinque anni: più di metà dei soldi di partenza, persi per essersi mossi troppo.''', tol=5),
    Q("Nora ha due azioni: una è salita del 30%, l'altra è scesa del 30%. Le servono soldi e ne deve vendere una. Che cosa dovrebbe guardare?",
      ['Vende quella salita: incassa un guadagno', 'Quale delle due vale di più del suo prezzo', 'Vende quella scesa: così non la vede più'], 1,
      "Quello che ha pagato non conta più: conta quale delle due, da oggi, promette di più rispetto a quanto costa. Vendere la vincente per incassare il guadagno, e tenere la perdente sperando che torni, è l'effetto disposizione. E quello che succede dopo, negli studi, non gli dà ragione.",
      no=["Incassare un guadagno fa piacere, ma è l'effetto disposizione: la domanda è quale azione vale di più da oggi.", None, "Liberarsi della perdente per non vederla più è l'emozione al posto del conto."]),
    Q("Un giorno le Borse perdono il 30% in un mese. Nora ha un piano scritto: investire ogni mese e non vendere per dieci anni. Un'amica le dice di vendere tutto. Che cosa fa?",
      ['Vende tutto: meglio fermarsi', 'Segue il piano, scritto per momenti così', 'Investe tutti i risparmi: è un affare'], 1,
      "Un piano scritto a mente fredda serve proprio quando la mente è calda. Vendere dopo un calo vuol dire realizzare la perdita e rischiare di perdere la risalita; investire tutto in un colpo vuol dire scommettere sul momento giusto. Se il piano era sensato quando l'ha scritto, un mese di panico non lo cambia.",
      no=["Vendere dopo un calo trasforma una perdita sulla carta in una perdita vera, e spesso fa perdere la risalita.", None, "Anche comprare tutto subito è una scommessa sul momento: il piano esiste per non doverle fare."], mossa='decisione'),
  ], "Molti errori di chi investe vengono da come siamo fatti: avversione alle perdite, eccesso di fiducia, effetto gregge, e l'effetto disposizione, che fa vendere le azioni in guadagno e tenere quelle in perdita. Barber e Odean, su 66.465 famiglie dal 1991 al 1996, trovano che chi compra e vende di più rende l'11,4% l'anno, contro il 17,9% del mercato. Conoscere gli errori non basta: servono regole scritte prima, da seguire quando arrivano il panico o l'euforia.",
     idea="Chi perde in Borsa sbaglia perché sa poco."),

  # ---------------------------------------------------------------------------------------------------
  LF('az-10-05', '∿', 'E i grafici?', 10, [
    G("Tre studiosi provano 7.846 regole basate sui grafici dell'indice Dow Jones, con dati dal 1897. La migliore batte il mercato fino al 1986. Che cosa succede dal 1987 al 1996?",
      "**Non lo batte più.** Fino al 1986 la regola migliore aveva fatto davvero meglio del mercato, anche tenendo conto che era stata scelta tra migliaia. Ma negli anni dopo, quelli che nessuno aveva usato per trovarla, il vantaggio sparisce.\n\nLeggere i grafici per prevedere i prezzi si chiama **analisi tecnica**. È molto popolare, ed è facile trovare regole che avrebbero funzionato in passato. In questa lezione vedi i suoi strumenti, e che cosa dicono le prove.",
      options=['Non lo batte più', 'Continua a batterlo, come prima', 'Lo batte ancora di più, con i computer'], ans=0, mossa='trappola'),
    P('Gli strumenti dei grafici', r'''
L'analisi tecnica guarda solo i prezzi e gli scambi passati, e cerca forme che si ripetono.

• **Tendenze**: un prezzo che sale, o scende, per mesi. L'idea è che continui.
• **Supporti e resistenze**: livelli dove in passato il prezzo si è fermato, scendendo o salendo.
• **Figure**: disegni del grafico con nomi come testa e spalle, doppio minimo, triangolo.
• **Medie mobili**: la media dei prezzi degli ultimi giorni, per esempio 200. Quando il prezzo la supera, molti lo leggono come un segnale per comprare.
• **Indicatori**: conti sui prezzi recenti che dicono, per esempio, se un'azione è salita troppo in fretta.

Tutti partono dalla stessa idea: che i prezzi passati dicano qualcosa su quelli futuri. È proprio quello che il grado debole di efficienza nega.''', mossa='perche'),
    P('È successo davvero: 7.846 regole', r'''
Nel 1992 tre studiosi, Brock, Lakonishok e LeBaron, provano 26 regole semplici, come le medie mobili, su quasi un secolo di dati del Dow Jones, l'indice storico delle grandi aziende americane. Trovano che funzionano.

Nel 1999 altri tre, Sullivan, Timmermann e White, si chiedono: e se fosse fortuna? Provando tante regole, qualcuna batte il mercato per caso. Allargano la prova a 7.846 regole e correggono il conto per questo.

Fino al 1986 la regola migliore batte davvero il mercato, anche dopo la correzione. Ma dal 1987 al 1996, negli anni dopo, ci sono poche prove che le regole tecniche servano a qualcosa.

Una regola trovata guardando indietro dice com'era il passato. Per il futuro conta come va negli anni che nessuno ha usato per trovarla.''', mossa='mondo', fonte='regole-tecniche-1999'),
    P('Il rovescio: perché i grafici a volte funzionano', r'''
Allora i grafici non servono a niente? Non proprio. Il momentum, che hai visto nella lezione sulle anomalie, è in fondo una regola sui prezzi passati, ed è una delle anomalie più studiate.

E c'è un motivo per cui supporti e medie mobili, a volte, funzionano: se tanti li guardano, comprano e vendono agli stessi livelli, e per un po' il prezzo fa davvero quello che il grafico diceva. Una profezia che si avvera da sola, finché dura.

Ma un vantaggio che si vede guardando un grafico lo vedono tutti. E chi compra e vende spesso, seguendo i segnali, paga ogni volta dei costi. Per chi investe per anni, il grafico dice com'è andata, non come andrà.''', mossa='rovescio'),
    BK('Grafici o conti?', ['Grafici', 'Conti'], [
      ('Il prezzo ha superato la media degli ultimi 200 giorni', 0, 'Usa solo i prezzi passati.'),
      ('Il margine operativo cresce da tre anni', 1, "Guarda come guadagna l'azienda."),
      ('Il prezzo si è fermato tre volte a 10 €', 0, 'È un supporto: una forma del grafico.'),
      ('Il P/E è sotto quello dei concorrenti', 1, 'Confronta il prezzo con gli utili.'),
      ('Una figura a testa e spalle', 0, 'È un disegno del grafico.'),
      ('Il debito è sceso a metà del patrimonio', 1, 'Viene dal bilancio, non dal grafico.')]),
    N(r'''
Gli ultimi 5 prezzi di chiusura di Velonda sono 11,80 €, 12,00 €, 12,20 €, 12,10 € e 12,40 €.

Qual è la media mobile a 5 giorni, in euro?''', 12.1, '€',
      r'''
La somma dei cinque prezzi è 60,50 €:

$$\frac{60{,}50}{5} = 12{,}10 \text{ €}$$

**12,10 €**. Domani il prezzo più vecchio esce dal conto e entra quello nuovo: per questo si chiama mobile.''', tol=0.005, dec=2),
    Q("Il prezzo di Velonda supera la sua media degli ultimi 200 giorni. Un sito scrive: segnale di acquisto. Che cosa ti dice, davvero?",
      ['Che Velonda salirà nei prossimi mesi', 'Che il prezzo è salito di recente, e basta', 'Che Velonda vale più del suo prezzo'], 1,
      "Una media superata dice com'è andato il prezzo, non quanto vale l'azienda né dove andrà. Le prove dicono che, negli anni recenti, regole come questa non hanno battuto il mercato. Se Velonda è un buon acquisto, lo dicono i conti e il prezzo, non la linea.",
      no=["Sarebbe vero se i prezzi passati dicessero dove vanno quelli futuri: le prove recenti dicono di no.", None, "La media mobile non sa niente del valore: è solo un conto sui prezzi."]),
    Q("Ivo vuole usare un programma che compra e vende Velonda seguendo i segnali dei grafici, una decina di volte al mese. Ogni operazione costa 5 €. Che cosa dovrebbe chiedersi?",
      ['Niente: il programma è veloce e preciso', "Se rende più dei 600 € l'anno che costa", 'Se il programma ha molte recensioni positive'], 1,
      "Dieci operazioni al mese a 5 € sono 600 € l'anno, prima ancora delle tasse sui guadagni e della differenza tra denaro e lettera. I segnali dovrebbero rendere più di tutto questo, e più di quello che Ivo avrebbe tenendo le azioni ferme. Le prove dicono che, negli anni recenti, regole così raramente ci riescono.",
      no=["Veloce non vuol dire che guadagna: un programma esegue in fretta anche le regole che non funzionano.", None, "Le recensioni dicono se il programma piace, non se batte il mercato dopo i costi."], mossa='decisione'),
  ], "L'analisi tecnica legge i grafici: tendenze, supporti e resistenze, figure, medie mobili, indicatori. Parte dall'idea che i prezzi passati dicano qualcosa sul futuro, proprio quello che il grado debole di efficienza nega. Sullivan, Timmermann e White provano 7.846 regole sul Dow Jones: fino al 1986 la migliore batte il mercato, dal 1987 al 1996 quasi niente. Alcune regole funzionano per un po', se le seguono in tanti. Ma chi compra e vende spesso paga ogni volta dei costi.",
     idea="Le figure dei grafici dicono dove andrà il prezzo."),
]
