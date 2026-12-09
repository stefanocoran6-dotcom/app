# Capitolo 10 di «Azioni», parte 1: il mercato sa già? Standard di dev/SCRITTURA.md. I numeri stanno in azioni_dati.py.
from lezioni_lib import Q, P, G, BK, N, LF

LEZIONI = [
  # ---------------------------------------------------------------------------------------------------
  LF('az-10-01', '⚡', 'Quanto sa il mercato', 10, [
    G("28 gennaio 1986, ore 11:39 in Florida: lo Space Shuttle Challenger esplode 73 secondi dopo il lancio. Quattro aziende quotate ne avevano costruito pezzi importanti. Quando la Borsa ha indicato di chi era la colpa?",
      "**In poche ore, quello stesso giorno.** In una ventina di minuti le azioni delle quattro aziende scendono tutte. Ma su Morton Thiokol, che aveva costruito i razzi laterali, arrivano così tanti ordini di vendita che gli scambi vengono sospesi. A fine giornata Thiokol perde il 12%, le altre hanno recuperato buona parte del calo.\n\nA giugno la commissione d'inchiesta dà la colpa alle guarnizioni dei razzi di Thiokol. In questa lezione vedi quanto in fretta i prezzi contano quello che si sa, e che cosa vuol dire per chi vuole battere il mercato.",
      options=["Dopo l'inchiesta, a giugno", 'In poche ore, quello stesso giorno', 'Dopo qualche settimana, con le prime notizie'], ans=1, mossa='trappola'),
    P('Il prezzo mette insieme quello che si sa', r'''
Nora ha azioni di Velonda, un'azienda italiana di bici. Velonda e le altre aziende della storia sono inventate per questo corso; i casi «È successo davvero» sono reali.

Ogni giorno migliaia di persone comprano e vendono Velonda: analisti, fondi, piccoli investitori. Ognuno sa qualcosa, e lo mette nel prezzo comprando o vendendo. Se qualcuno scopre una buona notizia, compra, e il prezzo sale finché la notizia non vale più niente.

Un mercato si dice **efficiente** quando i prezzi contengono già quello che si sa. Allora battere il mercato vuol dire sapere qualcosa che il prezzo non contiene ancora, prima o meglio degli altri. È più difficile di quanto sembra.'''),
    P('Tre gradi di efficienza', r'''
Gli studiosi distinguono tre gradi, secondo che cosa il prezzo contiene già.

• **Debole**: i prezzi passati. Se vale, studiare i grafici non basta a battere il mercato.
• **Semi-forte**: tutto quello che è pubblico, come bilanci, notizie, annunci. Se vale, leggere i bilanci non dà un vantaggio: quando li leggi, il prezzo li ha già contati.
• **Forte**: anche quello che è riservato. Questo non vale: chi conosce in anticipo i conti di un'azienda può guadagnarci. Per questo usare informazioni riservate per comprare o vendere è vietato, ed è un reato.

Nei mercati grandi gli studi trovano spesso qualcosa di vicino al grado semi-forte: le notizie pubbliche entrano nei prezzi in fretta, a volte in minuti.''', mossa='perche'),
    P('È successo davvero: Challenger', r'''
Il 28 gennaio 1986, alle 11:39 ora della Florida, lo Space Shuttle Challenger esplode 73 secondi dopo il lancio. Quattro aziende quotate ne avevano costruito pezzi importanti: Lockheed, Martin Marietta, Rockwell e Morton Thiokol.

In circa venti minuti le azioni di tutte e quattro scendono, tra il 3 e il 6%. Su Thiokol, che aveva costruito i razzi laterali, gli ordini di vendita sono tanti che gli scambi vengono sospesi. A fine giornata Thiokol perde il 12%; le altre recuperano buona parte del calo.

A giugno la commissione d'inchiesta stabilisce la causa: le guarnizioni dei razzi di Thiokol.

Quel giorno nessuno lo aveva annunciato. Ma migliaia di persone, ognuna con un pezzo di informazione, avevano messo nel prezzo la risposta giusta, in poche ore.''', mossa='mondo', fonte='challenger-1986'),
    P('Il rovescio: efficiente non vuol dire giusto', r'''
Allora il prezzo è sempre quello giusto? No. Efficiente vuol dire difficile da battere, non infallibile.

Il Nasdaq, l'indice delle aziende tecnologiche americane, il 10 marzo 2000 tocca 5.048 punti. In 31 mesi perde il 78%. Torna sopra quel record solo nell'aprile 2015, quindici anni dopo.

Nel 2000 i prezzi contenevano tutto quello che si sapeva, e anche un ottimismo che poi si è rivelato sbagliato. Saperlo dopo è facile. Saperlo prima, e sapere anche quando sarebbe finita, è un'altra cosa.

Un mercato può sbagliare di molto, e restare difficile da battere: per guadagnare non basta vedere l'errore, bisogna vederlo prima degli altri e reggere finché gli altri non lo vedono.''', mossa='rovescio'),
    BK('Quale grado di efficienza mette alla prova?', ['Debole', 'Semi-forte', 'Forte'], [
      ('Comprare dopo tre giorni di rialzo', 0, 'Usa solo i prezzi passati.'),
      ('Comprare appena esce un bilancio migliore del previsto', 1, 'Usa una notizia pubblica.'),
      ("Comprare prima di un annuncio che si conosce per lavoro", 2, "Usa un'informazione riservata: ed è vietato."),
      ('Seguire la media dei prezzi degli ultimi 200 giorni', 0, 'È un calcolo sui prezzi passati.'),
      ('Leggere il giornale economico della mattina', 1, "Quello che c'è sul giornale è pubblico da ore.")]),
    N(r'''
Velonda vale 12 €. Alle 9 esce la notizia di un grande ordine che, secondo gli analisti, vale 0,60 € per azione.

Se il mercato è efficiente, a quanto arriva il prezzo in pochi minuti, in euro?''', 12.6, '€',
      r'''
Il prezzo sale subito di quanto vale la notizia:

$$12 + 0{,}60 = 12{,}60 \text{ €}$$

**12,60 €**. Chi compra alle 9:30, dopo aver letto la notizia, paga già 12,60: per lui la notizia non vale più niente.''', tol=0.005, dec=2),
    Q("Se un mercato è efficiente in senso semi-forte, quale di queste cose non dà un vantaggio su chi investe?",
      ['Conoscere informazioni riservate', 'Studiare con cura i bilanci pubblicati', 'Nessuna delle due: entrambe danno un vantaggio'], 1,
      "Nel grado semi-forte tutto quello che è pubblico, bilanci compresi, è già nel prezzo. Leggerli serve a capire che cosa si compra, non a battere il mercato. Le informazioni riservate invece non sono nel prezzo: per questo usarle è vietato.",
      no=["Le informazioni riservate non sono nel prezzo: chi le usa può guadagnare, ma commette un reato.", None, "Se i bilanci sono già nel prezzo, studiarli non dà un vantaggio su chi non li legge."]),
    Q("Nora legge alle 10 che Velonda ha vinto un grande ordine in Germania. Dalle 9 il prezzo è già salito dell'8%. Che cosa fa?",
      ['Compra subito: è una bella notizia', 'Si chiede se Velonda vale ancora quel prezzo', 'Vende: dopo un salto così, scenderà'], 1,
      "La notizia è buona, ma è già nel prezzo: chi l'ha letta alle 9 ha già comprato. Per Nora la domanda è quella di sempre: a 12,96 €, Velonda vale quello che costa? Comprare perché la notizia è bella vuol dire pagare per qualcosa che sanno già tutti.",
      no=["L'hanno letta tutti: il suo valore è già nel prezzo che Nora pagherebbe.", None, "Un salto dopo una notizia non dice che il prezzo scenderà: dice che la notizia è stata contata."], mossa='decisione'),
  ], "Un mercato è efficiente quando i prezzi contengono già quello che si sa. Nel grado debole contengono i prezzi passati, nel semi-forte tutto ciò che è pubblico, nel forte anche ciò che è riservato, che però non vale: per questo usare informazioni riservate è un reato. Il giorno del Challenger, nel 1986, la Borsa ha indicato in poche ore l'azienda che l'inchiesta avrebbe accusato a giugno. Efficiente non vuol dire infallibile: il Nasdaq ci ha messo quindici anni a tornare al record del 2000.",
     idea="Se leggo per primo una buona notizia su un'azienda, faccio in tempo a guadagnarci."),

  # ---------------------------------------------------------------------------------------------------
  LF('az-10-02', '97%', 'Chi batte il mercato', 10, [
    G("Nel 2008 Warren Buffett scommette 1 milione di dollari: in dieci anni un fondo che replica l'S&P 500 farà meglio di cinque fondi di fondi speculativi scelti da professionisti. Com'è finita?",
      "**Ha vinto l'indice**, e di molto: dal 2008 al 2017 il fondo sull'S&P 500 rende il 7,1% l'anno, i cinque fondi scelti dai professionisti il 2,2% in media, al netto dei costi. La vincita va in beneficenza.\n\nQuei gestori sono bravi, informati, ben pagati. Ma battere il mercato è una gara in cui, prima dei costi, la media fa la media; e dopo i costi, la media perde. In questa lezione vedi perché, e quanti ci riescono davvero.",
      options=["Ha vinto l'indice: 7,1% l'anno contro 2,2%", 'Hanno vinto i professionisti, di poco', "Pari: tutti intorno al 5% l'anno"], ans=0, mossa='trappola'),
    P('Una gara con i costi', r'''
Il mercato è la somma di tutti quelli che investono. Prima dei costi, quindi, chi fa meglio della media è compensato da chi fa peggio: è aritmetica, non opinione.

Un fondo **attivo**, che sceglie le azioni, costa più di un fondo che segue un indice: paga gestori, analisti, compravendite.

Ipotesi: un fondo attivo costa il 2% l'anno, un fondo indice lo 0,2%. Se prima dei costi il fondo attivo fa come il mercato, dopo i costi resta indietro di 1,8 punti, ogni anno. Per pareggiare deve battere il mercato di 1,8 punti l'anno, prima dei costi, e farlo per anni.

Alcuni ci riescono, in alcuni anni. Più passano gli anni, più sono quelli che restano indietro.''', mossa='perche'),
    P('È successo davvero: dieci anni di fondi', r'''
Ogni sei mesi S&P Dow Jones Indices confronta i fondi attivi con il loro indice di riferimento. Il rapporto sulla fine del 2025, per i fondi europei in euro, dice quanti hanno fatto peggio del proprio indice:

| Fondi di azioni | 1 anno | 10 anni |
|---|---|---|
| Europee | 82% | 97% |
| Del mondo | 71% | 98% |
| Italiane | 90% | 93% |

In un anno qualcuno batte l'indice. In dieci, quasi nessuno.

Nel conto entrano anche i fondi chiusi lungo la strada, di solito quelli andati peggio: chi guarda solo i fondi che esistono ancora vede un quadro più bello del vero.''', mossa='mondo', fonte='spiva-europa-2025'),
    P('Il rovescio: qualcuno ci riesce', r'''
Allora nessuno batte il mercato? Qualcuno sì. Berkshire Hathaway, la società di Buffett, dal 1965 al 2024 è cresciuta del 19,9% l'anno, contro il 10,4% dell'S&P 500 con i dividendi.

Il problema è riconoscerlo prima. Chi è andato meglio negli ultimi anni di solito non resta in testa: i rapporti di S&P sulla persistenza trovano che i fondi migliori raramente ci restano a lungo. Scegliere un fondo perché ha battuto l'indice di recente è come scegliere la squadra che ha vinto l'ultima partita.

La domanda giusta non è se esistono persone capaci di battere il mercato. È: so riconoscerle in anticipo, e il loro vantaggio resterà più grande dei costi che mi fanno pagare?''', mossa='rovescio'),
    BK('Vero o falso?', ['Vero', 'Falso'], [
      ('Prima dei costi, la media di chi investe fa come il mercato', 0, 'Il mercato è la somma di tutti: chi fa meglio è compensato da chi fa peggio.'),
      ("Un fondo che ha battuto l'indice per tre anni lo batterà anche nei prossimi tre", 1, 'Chi è in testa raramente ci resta.'),
      ('In dieci anni, il 97% dei fondi di azioni europee ha fatto peggio del suo indice', 0, 'È il dato di S&P sulla fine del 2025, per i fondi in euro.'),
      ('Un fondo più caro deve fare meglio prima dei costi, solo per pareggiare', 0, 'I costi si tolgono dal risultato, ogni anno.'),
      ('Chi ha più informazioni batte sempre il mercato', 1, 'Anche gli altri sono informati: il prezzo contiene già quello che sanno.')]),
    N(r'''
Due fondi rendono entrambi il 7% l'anno prima dei costi. Il primo costa il 2% l'anno, il secondo lo 0,2%. Investi 10.000 € in ciascuno.

Dopo 10 anni, quanti euro in più ti dà il secondo?''', 3018, '€',
      r'''
Dopo i costi il primo rende il 5%, il secondo il 6,8%:

$$10.000 \times 1{,}068^{10} = 19.307 \text{ €}$$

$$10.000 \times 1{,}05^{10} = 16.289 \text{ €}$$

**3.018 €** in più, solo di costi. E più passano gli anni, più la differenza cresce.''', tol=5),
    Q("Un fondo ha battuto il suo indice negli ultimi tre anni. Che cosa dice questo, da solo, sui prossimi tre?",
      ['Che lo batterà ancora: il gestore è bravo', 'Poco: chi è in testa raramente ci resta', 'Che farà peggio: ora tocca agli altri'], 1,
      "Tre anni buoni possono essere bravura, fortuna, o un periodo favorevole al suo stile. I rapporti sulla persistenza mostrano che i fondi migliori di un periodo raramente restano tra i migliori nel successivo. Da solo, il passato recente dice poco.",
      no=["Se bastassero tre anni, i fondi migliori resterebbero in testa: i dati dicono che succede di rado.", None, "Non c'è un turno: il passato non dice nemmeno che andrà peggio. Dice poco, in un senso e nell'altro."]),
    Q("La banca propone a Nora un fondo attivo di azioni europee: costa il 2% l'anno e negli ultimi due anni ha battuto l'indice. In alternativa c'è un fondo indice allo 0,2%. Che cosa deve chiedersi?",
      ["Niente: due anni sopra l'indice bastano", "Che cosa gli fa recuperare l'1,8% in più ogni anno", 'Quale dei due ha il nome più famoso'], 1,
      "Il fondo attivo parte ogni anno con 1,8 punti di svantaggio. Per sceglierlo, Nora deve credere che il gestore batterà l'indice di più di così, per tutti gli anni in cui lo terrà. Due anni buoni non bastano a dirlo: in dieci anni, quasi tutti i fondi europei di azioni restano indietro.",
      no=["Due anni sono pochi: in dieci, il 97% dei fondi di azioni europee ha fatto peggio del suo indice.", None, "Il nome non entra nel rendimento: i costi sì, ogni anno."], mossa='decisione'),
  ], "Prima dei costi, la media di chi investe fa come il mercato; dopo i costi, fa peggio. Per questo un fondo attivo deve battere l'indice di quanto costa in più, ogni anno. Secondo S&P, a fine 2025 il 97% dei fondi europei di azioni europee in euro aveva fatto peggio del suo indice in dieci anni. Buffett vinse la sua scommessa: 7,1% l'anno per l'indice, 2,2% per i fondi scelti dai professionisti. Qualcuno batte il mercato, come Berkshire, ma riconoscerlo prima è difficile.",
     idea="I professionisti, con tutte le loro informazioni, battono il mercato."),
]
