# Capitolo 7 di «Azioni», parte 2: le altre strade (riacquisti, frazionamenti e raggruppamenti). Standard di dev/SCRITTURA.md.
from lezioni_lib import Q, P, G, BK, N, LF

LEZIONI = [
  # ---------------------------------------------------------------------------------------------------
  LF('az-7-03', 'N↓', 'Il dividendo che non si vede', 9, [
    G("Velonda ha 9 milioni da dare ai soci. Strada A: un dividendo di 0,45 € per azione. Strada B: ricomprare in Borsa 750.000 delle sue azioni, a 12 € l'una. Nora non vende niente. Prima delle imposte, con quale strada si ritrova più ricca?",
      "Con il dividendo l'azione scende a 11,55 € e Nora incassa 112,50 €: 3.000 € in tutto. Con il riacquisto l'azione resta a 12 € e Nora non incassa niente: 3.000 €.\n\nStessi soldi ai soci, in due forme. Con il riacquisto i soldi vanno a chi vende. Chi resta, come Nora, si ritrova con una fetta più grande della stessa azienda.",
      options=['Con la A: incassa 112,50 €, con la B niente', 'Con la B: le sue azioni varranno di più', 'Uguale: 3.000 € in tutti e due i casi'], ans=2, mossa='trappola'),
    P('I conti delle due strade', r'''
In tutti e due i casi escono 9 milioni dalla cassa: Velonda vale 231 milioni invece di 240.

**Strada A, il dividendo.** Le azioni restano 20 milioni, e ognuna vale \(231 / 20 = 11{,}55\) €. Nora ha 2.887,50 € di azioni e 112,50 € di contanti.

**Strada B, il riacquisto.** Velonda ricompra 750.000 azioni, che escono dal conto: ne restano 19,25 milioni.

$$P = \frac{231}{19{,}25} = 12{,}00 \text{ €}$$

Nora ha 3.000 € di azioni e niente contanti. Ma ogni sua azione è una fetta più grande: le azioni sono il 3,75% in meno, la sua fetta il 3,9% in più. Anche l'utile per azione sale, da 0,75 a \(15 / 19{,}25 = 0{,}78\) €.

Il valore è lo stesso. Cambia la forma: contanti con la strada A, una fetta più grande con la B.''', mossa='perche'),
    P('Perché le aziende lo preferiscono', r'''
Molte aziende, soprattutto americane, danno ai soci più soldi con i riacquisti che con i dividendi. Per tre motivi.

• **È flessibile.** Un dividendo tagliato fa rumore e fa scendere il prezzo. Un riacquisto si può fermare in silenzio.
• **Lascia scegliere.** Chi vuole soldi vende, e chi non li vuole resta.
• **Le imposte arrivano dopo.** In Italia, sul dividendo il 26% si paga subito. Sul guadagno di prezzo, solo il giorno che vendi.

E c'è un motivo meno nobile. Con meno azioni l'utile per azione cresce anche se l'utile è fermo. Se una parte della paga dei dirigenti dipende da quel numero, il riacquisto li aiuta.'''),
    P('È successo davvero: più riacquisti che dividendi', r'''
L'S&P 500 è l'indice delle 500 maggiori aziende americane. S&P Dow Jones Indices, che lo calcola, conta ogni trimestre quanti soldi quelle aziende danno ai loro soci.

Nei dodici mesi fino a settembre 2025:

| Come | Miliardi di dollari |
|---|---|
| Riacquisti | 1.020 |
| Dividendi | 665 |
| In tutto | 1.685 |

Per i riacquisti è il record di sempre: valgono una volta e mezzo i dividendi. E sono concentrati: nel terzo trimestre del 2025 quasi metà li hanno fatti venti aziende.

Per le grandi aziende americane il modo principale di dare soldi ai soci non è più il dividendo. È quello che non arriva sul conto: la fetta che cresce.''', mossa='mondo', fonte='riacquisti-sp500-2025'),
    P('Il rovescio: comprare caro, anche se compra l\'azienda', r'''
Il riacquisto è neutro solo se l'azienda ricompra al prezzo giusto. Se paga troppo, qualcuno ci perde.

Ipotesi: Velonda vale davvero 10 € ad azione, 200 milioni, ma in Borsa costa 12 €. Spende 9 milioni e ricompra 750.000 azioni a 12 €. Per chi resta:

$$\frac{200 - 9}{19{,}25} = 9{,}92 \text{ €}$$

Con il dividendo, chi resta avrebbe avuto \((200 - 9) / 20 = 9{,}55\) € di azione più 0,45 € in contanti: 10 €. Con il riacquisto, 9,92 €.

Gli 8 centesimi non sono spariti. Li ha presi chi ha venduto: ha incassato 12 € per un'azione che ne valeva 10.

Un riacquisto a un prezzo troppo alto è un regalo a chi vende, pagato da chi resta. A un prezzo basso succede il contrario.''', mossa='rovescio'),
    N(r'''
Un'azienda ha 50 milioni di azioni e un utile di 100 milioni. Ricompra 5 milioni di azioni, e l'utile resta lo stesso.

Di quanto sale l'utile per azione, in percentuale?''', 11.1, '%',
      r'''
$$\text{EPS}_{prima} = \frac{100}{50} = 2{,}00$$

$$\text{EPS}_{dopo} = \frac{100}{45} = 2{,}22$$

Più **11,1%**, senza un euro di utile in più: lo stesso utile si divide in meno fette.''', tol=0.1, dec=1),
    BK('Chi ci guadagna?', ['Chi vende', 'Chi resta', 'Nessuno dei due'], [
      ('Ricompra a 12 € azioni che valgono 10 €', 0, 'Chi vende incassa più del valore: la differenza la paga chi resta.'),
      ('Ricompra a 12 € azioni che valgono 14 €', 1, 'Chi vende cede a meno del valore: la differenza va a chi resta.'),
      ('Ricompra al prezzo giusto', 2, 'Escono soldi, e il valore di ogni azione rimasta non cambia.'),
      ('Si indebita per ricomprare a un prezzo troppo alto', 0, 'Chi vende incassa più del valore, e chi resta si tiene anche i debiti.')]),
    Q("Da cinque anni l'utile di un'azienda è fermo, ma l'utile per azione cresce del 5% l'anno. Che cosa sta succedendo?",
      ['Gli affari vanno sempre meglio', "L'azienda ricompra azioni: ogni socio ha una fetta più grande, ma l'azienda non sta crescendo", "L'utile per azione è calcolato male"], 1,
      "Lo stesso utile, diviso tra sempre meno azioni, dà un utile per azione che sale. Per chi resta è una fetta vera, non un trucco. Ma non è crescita degli affari: se i riacquisti si fermano, si ferma anche quel 5%.",
      no=["Gli affari sono fermi: l'utile è lo stesso da cinque anni. A crescere è la fetta di ogni azione.", None, 'Il calcolo è giusto. È la domanda da farsi che cambia: cresce l\'utile, o calano le azioni?']),
    Q("Per Nora Velonda vale circa 12 €, il prezzo di oggi, e i soldi non le servono. Velonda deve scegliere come dare 9 milioni ai soci. Che cosa conviene di più a Nora?",
      ['Il riacquisto: al prezzo giusto il valore è lo stesso, e non paga subito le imposte sul dividendo', 'Il dividendo: almeno incassa qualcosa', 'È uguale in tutto: anche le imposte sono le stesse'], 0,
      "Al prezzo giusto le due strade danno lo stesso valore. La differenza la fanno le imposte: con il dividendo Nora ne paga 29,25 € subito, anche se i soldi non le servono. Con il riacquisto le paga solo quando venderà. Se Velonda ricomprasse a un prezzo troppo alto, la risposta cambierebbe.",
      no=[None, 'Incassa 112,50 €, ma le sue azioni valgono altrettanto in meno. E su quei soldi paga subito le imposte.', 'Il valore sì, le imposte no: sul dividendo si pagano subito, sul guadagno di prezzo quando si vende.'], mossa='decisione'),
  ], "Ricomprare azioni è un altro modo di dare soldi ai soci: a chi vende arrivano contanti, a chi resta una fetta più grande della stessa azienda. Al prezzo giusto il valore è lo stesso del dividendo, ma le imposte arrivano solo quando si vende. Se l'azienda ricompra a un prezzo troppo alto regala valore a chi vende, a spese di chi resta. E l'utile per azione può salire anche con l'utile fermo.",
     idea="Se l'azienda ricompra le sue azioni, a me non viene in tasca niente."),

  # ---------------------------------------------------------------------------------------------------
  LF('az-7-04', '1:10', 'Più azioni, meno azioni', 8, [
    G("Un'azienda annuncia un raggruppamento: ogni dieci azioni ne diventano una sola. Che cosa ti dice, di solito, questa notizia?",
      "Per il valore è vero che non cambia niente: dieci azioni da 1 € diventano una da 10 €. Ma come notizia, un raggruppamento dice di più.\n\nNessuno raggruppa azioni che costano 500 €. Si raggruppano quelle che costano poco, e di solito costano poco perché sono scese molto. Un raggruppamento arriva spesso dopo anni difficili.",
      options=["Che l'azienda va benissimo: ogni azione varrà dieci volte tanto", 'Niente: è solo un cambio di unità, come passare dai centesimi agli euro', "Che il prezzo dell'azione era sceso molto in basso"], ans=2, mossa='trappola'),
    P('Stessa torta, fette diverse', r'''
Un'azienda può cambiare il numero delle sue azioni senza che entri o esca un euro.

| Velonda | Azioni | Prezzo |
|---|---|---|
| Oggi | 20 mln | 12 € |
| 2 per 1 | 40 mln | 6 € |
| 1 ogni 10 | 2 mln | 120 € |
| 1 gratis ogni 5 | 24 mln | 10 € |

Il **frazionamento** (2 per 1) divide ogni azione in due. Il **raggruppamento** (1 ogni 10) fa di dieci azioni una sola. Le **azioni gratuite** (1 ogni 5) danno un'azione in più ogni cinque.

In tutti i casi Velonda vale 240 milioni: cambiano le fette, non la torta. Nora passa da 250 azioni a 500, a 25 o a 300: sempre 3.000 €.

$$P_{dopo} = \frac{\text{Cap}}{N_{dopo}}$$

\(\text{Cap}\) = valore di tutte le azioni, \(N_{dopo}\) = numero di azioni dopo.''', mossa='perche'),
    P('I resti, e i prezzi di ieri', r'''
Con un raggruppamento può avanzare qualcosa. Nora ha 250 azioni: con una ogni dieci ne riceve 25, conto pari. Se ne avesse 255, le cinque in più non basterebbero a farne una nuova.

Quei pezzi si chiamano **resti**. Non si perdono: di solito vengono venduti, e chi li aveva riceve i soldi.

C'è poi un effetto sui grafici. Dopo un frazionamento o un raggruppamento i prezzi passati vengono ricalcolati: nel grafico di Velonda dopo un raggruppamento, i prezzi di prima apparirebbero moltiplicati per dieci, come se fosse sempre costata 120 €.

Se confronti un prezzo letto in un vecchio articolo con quello di oggi, controlla prima se in mezzo c'è stato uno di questi cambi. Altrimenti vedi crolli e balzi che non sono mai successi.'''),
    P('È successo davvero: Citigroup, 2011', r'''
Citigroup è una delle più grandi banche americane. Nella crisi del 2008 lo Stato aveva dovuto salvarla, con 45 miliardi di dollari.

Marzo 2011: un'azione Citigroup costa 4,50 dollari, e molti grandi investitori non comprano azioni sotto i 5 dollari. La banca annuncia un raggruppamento: una nuova ogni dieci vecchie.

Venerdì 6 maggio 2011 l'operazione scatta. Lunedì 9 le azioni sono passate da circa 29 miliardi a circa 2,9 miliardi, e ognuna vale come dieci di prima. Chi aveva un numero di azioni non divisibile per dieci riceve contanti per i resti.

Nessuno è diventato più ricco o più povero quel lunedì. Ma un'azione da 4,50 dollari di una delle prime banche del mondo raccontava quanto era costata la crisi. Il raggruppamento ha cambiato il prezzo. La storia, no.''', mossa='mondo', fonte='citigroup-raggruppamento-2011'),
    P('Il rovescio: e il frazionamento è una promessa?', r'''
Il raggruppamento arriva dopo i ribassi. Il frazionamento, di solito, dopo i rialzi: Nvidia ha diviso le sue azioni per dieci nel 2024, quando una costava più di 1.200 dollari.

Viene da leggerlo come una promessa. Non lo è. Un frazionamento racconta che il prezzo è salito molto. Non dice niente su quello che farà dopo.

E le azioni gratuite? Sembrano un premio, e spesso sono presentate così. Ma sono un frazionamento con un altro nome: un'azione in più ogni cinque, e ogni azione che vale un sesto in meno.

Tutte e tre le operazioni cambiano il numero delle fette. Per sapere se la torta cresce bisogna guardare altro: gli utili, la cassa, i debiti.''', mossa='rovescio'),
    N(r'''
Hai 360 azioni da 3 €. L'azienda fa un raggruppamento: una nuova ogni 20 vecchie.

Quante azioni hai dopo?''', 18, '',
      r'''
$$\frac{360}{20} = 18$$

Ogni azione nuova vale come venti vecchie: intorno a \(3 \times 20 = 60\) €. Le tue 18 azioni valgono \(18 \times 60 = 1.080\) €, come le 360 di prima.''', tol=0),
    BK('Dopo un frazionamento 2 per 1: che cosa cambia?', ['Cambia', 'Non cambia'], [
      ('Quante azioni hai', 0, 'Raddoppiano.'),
      ("Il prezzo di un'azione", 0, 'Si dimezza: la stessa torta è divisa in fette più piccole.'),
      ("L'utile per azione", 0, 'Lo stesso utile si divide tra il doppio delle azioni: si dimezza anche lui.'),
      ('Il P/E', 1, 'Prezzo e utile per azione si dimezzano insieme: il rapporto resta uguale.'),
      ('La tua fetta di azienda', 1, 'Hai il doppio delle azioni su un totale doppio.'),
      ('Quanto vale in tutto quello che hai', 1, 'Il doppio delle azioni, a metà prezzo.')]),
    Q("Un'azienda dà un'azione gratuita ogni cinque possedute. Prima valeva 12 €. Intorno a che prezzo ti aspetti l'azione dopo?",
      ['12 €: le azioni gratuite non cambiano il prezzo', '10 €', '14,40 €: è un premio, e il mercato lo festeggia'], 1,
      r"Chi aveva cinque azioni ora ne ha sei, e l'azienda vale quanto prima. Le sei valgono quanto le cinque: \(5 \times 12 = 60\) €, quindi una vale \(60 / 6 = 10\) €.",
      no=["Se il prezzo restasse 12 €, l'azienda varrebbe di colpo il 20% in più senza che sia cambiato niente.", None, 'Hai moltiplicato 12 per 1,2. Ma le azioni in più dividono la stessa torta: il prezzo scende, non sale.']),
    Q("Un amico ti scrive: «Guarda questa azione: ieri valeva 200 dollari, oggi 40. Crollo dell'80%, è il momento di comprare». Che cosa controlli per prima cosa?",
      ["Niente: un calo dell'80% in un giorno è sempre un'occasione", "Se ieri c'è stato un frazionamento: se ogni azione è diventata cinque, non è crollato niente", 'Che cosa dicono gli altri investitori in rete'], 1,
      "Da 200 a 40 è esattamente un quinto: il segno tipico di un frazionamento 5 per 1. In quel caso chi aveva un'azione da 200 ne ha cinque da 40, e non ha perso niente. Prima di leggere un crollo, controlla se è cambiato il numero delle azioni.",
      no=["Un calo dell'80% può essere una crisi vera, o non essere un calo affatto. In tutti e due i casi, da solo, non è un motivo per comprare.", None, "Le opinioni in rete non ti dicono che cosa è successo al numero delle azioni. Quello lo dice l'azienda, nei suoi comunicati."], mossa='decisione'),
  ], "Frazionamenti, raggruppamenti e azioni gratuite cambiano il numero delle azioni, non il valore dell'azienda: il prezzo si adegua e il socio ha lo stesso valore di prima. Come notizia, però, dicono qualcosa: si raggruppano azioni scese molto in basso, si frazionano azioni salite molto. I resti si pagano in contanti, e i prezzi passati vengono ricalcolati: prima di confrontarli, controlla.",
     idea="Un raggruppamento è una buona notizia: ogni azione vale dieci volte tanto."),
]
