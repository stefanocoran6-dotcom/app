# Capitolo 4 di «Azioni», parte 2: il vantaggio nei conti, e nel tempo. Standard di dev/SCRITTURA.md. I numeri stanno in azioni_dati.py.
from lezioni_lib import Q, P, G, BK, N, LF

LEZIONI = [
  # ---------------------------------------------------------------------------------------------------
  LF('az-4-03', 'ROE', 'Il vantaggio nei conti', 10, [
    G("Nell'anno chiuso a settembre 2025 Apple guadagna 112 miliardi di dollari. A fine anno il suo patrimonio netto, i soldi dei soci nei conti, è di circa 74 miliardi. Quanto vale il suo ROE, l'utile diviso il patrimonio netto?",
      "**Più del 100%**: circa il 150%. Ma non vuol dire che Apple sia dieci volte più brava di un'azienda con il 15%.\n\nDa anni Apple usa una parte enorme dei suoi utili per ricomprare azioni proprie: dal 2018 al 2025 ha autorizzato riacquisti per più di 700 miliardi di dollari. Ogni riacquisto toglie soldi dal patrimonio netto. Il denominatore si è ristretto, e il ROE è esploso.\n\nIl ROE è il numero più usato per misurare quanto un'azienda è brava. In questa lezione vedi da che cosa è fatto, e quando inganna.",
      options=['Circa il 15%, come le grandi aziende', 'Circa il 50%', 'Più del 100%'], ans=2, mossa='trappola'),
    P('Il ROE, in tre pezzi', r'''
Il **ROE** è l'utile diviso il patrimonio netto: quanti euro di utile fa ogni 100 € dei soci. Ma lo stesso ROE si può ottenere in tre modi diversi:

$$\text{ROE} = m \times r \times l$$

\(m\) = margine netto (utile diviso ricavi), \(r\) = rotazione (ricavi diviso attività), \(l\) = leva (attività diviso patrimonio netto).

| | m | r | l | ROE |
|---|---|---|---|---|
| Velonda | 5% | 1,2 | 2,08 | 12,5% |
| Pedalta | 7,5% | 1,5 | 1,78 | 20% |
| Nordciclo | 4% | 0,875 | 2 | 7% |

Le attività di Velonda sono 250 milioni: 120 vengono dai soci, 80 dalle banche, il resto da fornitori e altri. Pedalta ha 80 milioni di attività, Nordciclo 600.

Pedalta ha il ROE più alto perché guadagna di più su ogni euro venduto e vende di più con ogni euro investito. Non perché ha più debiti: ne ha meno.''', mossa='perche'),
    P('Che cosa dicono i tre pezzi', r'''
Ogni pezzo racconta una cosa diversa.

• Il **margine** dice quanto vale ogni vendita: è qui che si vede un marchio forte o costi bassi.
• La **rotazione** dice quanto lavora il capitale: un supermercato vende ogni anno molto più di quanto valgono i suoi negozi, un'acciaieria con impianti enormi no.
• La **leva** dice quanti debiti ci sono sopra i soldi dei soci.

I primi due sono bravura. Il terzo è una scelta: più debiti alzano il ROE negli anni buoni, e lo fanno crollare in quelli cattivi.

Per confrontare un'azienda con i concorrenti, quindi, non basta il ROE. Bisogna guardare da dove viene: due aziende con il 15% possono essere una brava e una solo indebitata.

Un vantaggio vero si vede nel margine o nella rotazione, più alti dei concorrenti, e per molti anni di fila.''', mossa=None),
    P('È successo davvero: il ROE di Apple', r'''
Nell'anno fiscale chiuso il 27 settembre 2025 Apple guadagna 112,0 miliardi di dollari. Il suo patrimonio netto è di 73,7 miliardi a fine anno, 57,0 all'inizio.

$$\text{ROE} = \frac{112{,}0}{73{,}7} = 152\%$$

Apple ha margini molto alti. Ma il 152% non misura solo quello. Da anni usa una parte enorme della sua cassa per ricomprare azioni: dal 2018 al 2025 ha autorizzato riacquisti per più di 700 miliardi di dollari. I 110 miliardi del 2024 sono il riacquisto più grande mai annunciato negli Stati Uniti.

Ogni dollaro usato per ricomprare azioni esce dal patrimonio netto. Il patrimonio resta piccolo rispetto agli utili, e il ROE diventa enorme.

Il numero è vero. Ma confrontarlo con il 15% di un'azienda che non ricompra azioni non ha senso: misurano cose diverse.''', mossa='mondo', fonte='apple-roe-2025'),
    P('Il rovescio: alzare il ROE con i debiti', r'''
Se il ROE si può alzare, perché non farlo? Perché il modo più facile è anche il più pericoloso.

Ipotesi: Velonda prende in prestito 60 milioni e li usa per ricomprare azioni. Le attività restano 250, il patrimonio netto scende da 120 a 60. Gli interessi crescono di 3 milioni l'anno, e l'utile, dopo le imposte, scende da 15 a 12,75.

$$\text{ROE} = \frac{12{,}75}{60} = 21{,}25\%$$

Il ROE sale dal 12,5% a più del 21%. Velonda non è diventata più brava: vende le stesse bici, con gli stessi margini. Ha solo messo più debiti sotto i soci.

E nell'anno magro che hai già visto, con il risultato operativo a 6 milioni, gli interessi, ora 7 milioni, lo superano: Velonda andrebbe in perdita.

Per questo un ROE alto si guarda sempre insieme alla leva.''', mossa='rovescio'),
    BK('Il ROE sale: è bravura, o va guardato meglio?', ['Bravura', 'Da guardare'], [
      ('Il margine sale perché i clienti pagano di più', 0, 'Più valore per ogni vendita: è bravura.'),
      ('Più debiti, con lo stesso risultato operativo', 1, 'Il ROE sale, ma sale anche il rischio.'),
      ('Le stesse vendite con meno magazzino e meno macchine', 0, 'Il capitale lavora di più: è bravura.'),
      ('Perdite passate hanno ridotto il patrimonio netto', 1, 'Il denominatore è piccolo per brutti motivi.'),
      ('Riacquisti di azioni pagati con prestiti', 1, 'Meno patrimonio e più debiti insieme.')]),
    N(r'''
Un'azienda ha un margine netto del 6%, una rotazione di 1,5 (vende ogni anno una volta e mezzo le sue attività) e una leva di 2 (le attività sono il doppio del patrimonio netto).

Qual è il suo ROE, in percentuale?''', 18, '%',
      r'''
$$\text{ROE} = 6\% \times 1{,}5 \times 2 = 18\%$$

Un ROE del **18%**. Senza debiti, con leva 1, sarebbe il 9%: metà del ROE viene dalla leva.''', tol=0),
    Q("Due aziende hanno lo stesso ROE, il 20%. La prima ha margine 20%, rotazione 1, leva 1. La seconda margine 4%, rotazione 1, leva 5. Quale soffrirà di più in un anno di vendite in calo?",
      ['Uguale: con lo stesso ROE, il calo pesa allo stesso modo', 'La seconda: margine sottile e molti debiti', 'La prima: con il 20% di margine ha più da perdere'], 1,
      "Lo stesso 20% nasce in due modi opposti. La prima guadagna tanto su ogni vendita e non ha debiti: un calo le toglie una parte dell'utile. La seconda guadagna poco su ogni vendita e ha attività cinque volte il patrimonio: basta poco perché gli interessi si mangino tutto. Il ROE è uguale, il rischio no.",
      no=["Il ROE è un risultato: per sapere quanto è solido bisogna guardare da dove viene.", None, "Un margine alto è un cuscino, non un rischio: è la seconda che non ha spazio per sbagliare."]),
    Q("Nora confronta Velonda (ROE 12,5%) con un concorrente che ha un ROE del 25%. Prima di dire che il concorrente è più bravo, che cosa guarda?",
      ['Niente: un ROE doppio vuol dire più bravura', 'Da dove viene: margini, rotazione o debiti', 'Quale delle due azioni costa meno in Borsa'], 1,
      "Il ROE si scompone in margine, rotazione e leva. Se il concorrente guadagna di più su ogni vendita, o fa lavorare meglio il capitale, ha davvero un vantaggio. Se ha solo più debiti, ha un ROE più alto e un'azienda più fragile. Il confronto va fatto pezzo per pezzo.",
      no=["Il ROE può raddoppiare anche solo con più debiti, senza nessuna bravura in più.", None, "Il prezzo è un'altra domanda: prima bisogna capire quale delle due aziende è davvero più forte."], mossa='decisione'),
  ], "Il ROE, utile diviso patrimonio netto, si scompone in tre pezzi: margine netto, rotazione delle attività e leva. I primi due sono bravura, il terzo è una scelta: con più debiti il ROE sale, e sale anche il rischio. Pedalta ha il ROE più alto per margini e rotazione, non per debiti. Apple, nel 2025, ha un ROE del 152% anche perché ha ricomprato tante azioni da restringere il patrimonio netto. Un vantaggio vero si vede in margini e rotazione più alti dei concorrenti, per anni.",
     idea="Se un'azienda ha un ROE più alto, è più brava."),

  # ---------------------------------------------------------------------------------------------------
  LF('az-4-04', 'anni', 'Quanto dura un vantaggio', 10, [
    G("Nel 2007 Nokia vende il 40% di tutti i telefoni cellulari del mondo: è il primo produttore da quasi dieci anni. Sei anni dopo, nel 2013, che cosa succede?",
      "**Vende il ramo dei telefoni a Microsoft**, per 5,44 miliardi di euro. La sua quota è scesa al 15%, e negli smartphone al 3%.\n\nNel 2007 era arrivato l'iPhone, poi gli smartphone con Android. Il vantaggio di Nokia valeva per i telefoni di prima. Per quelli nuovi, no.\n\nUn vantaggio non è una cosa che si ha: è una cosa che si difende ogni anno. In questa lezione vedi che cosa lo consuma, e come capire se durerà.",
      options=['Vende il suo ramo dei telefoni a Microsoft', 'Vende ancora più del 30% dei telefoni del mondo', 'È ancora il primo produttore, ma guadagna meno'], ans=0, mossa='trappola'),
    P('Che cosa consuma un vantaggio', r'''
Ogni margine alto attira qualcuno che vuole prenderselo. Per questo i vantaggi si consumano. Le cause più comuni:

• **Una tecnologia nuova** che rende inutile quella vecchia: lo smartphone per i vecchi cellulari, la foto digitale per la pellicola.
• **I concorrenti che imparano**: copiano il prodotto, il modo di produrre, il servizio.
• **I clienti che cambiano**: gusti, abitudini, età.
• **Le barriere che cadono**: un brevetto che scade, una regola che cambia.
• **Gli errori di chi guida**: spendere male, smettere di migliorare.

Il segno che un vantaggio si sta consumando spesso si vede nei conti prima che sui giornali: i margini scendono verso quelli dei concorrenti, anno dopo anno.

Il segno che regge è il contrario: margini e quote di mercato che restano più alti per molti anni, anche quando il settore va male.''', mossa='perche'),
    P('È successo davvero: Nokia', r'''
Nel 1998 Nokia, un'azienda finlandese, diventa il primo produttore di telefoni cellulari del mondo. Nel 2000 la sua azione arriva a 65 euro. Nel 2007 vende il 40% di tutti i telefoni.

Lo stesso anno Apple presenta l'iPhone. Poi arrivano gli smartphone con Android, il sistema di Google.

Nel 2011 Apple e Samsung superano Nokia negli smartphone, e Nokia sceglie per i suoi il sistema di Microsoft, invece del proprio. Non basta. Nel 2012 l'azione tocca 1,33 euro, il 98% sotto il massimo del 2000.

Il 3 settembre 2013 Nokia annuncia la vendita del ramo dei telefoni a Microsoft: 5,44 miliardi di euro, compresa una licenza sui suoi brevetti. Ha il 15% del mercato, e il 3% degli smartphone.

Nokia non ha perso perché non sapeva più fare telefoni. Il suo vantaggio era sui telefoni di prima, e il mercato era passato a quelli nuovi.''', mossa='mondo', fonte='nokia-2013'),
    P('Il rovescio: i vantaggi che si rinnovano', r'''
Allora nessun vantaggio dura? Alcuni durano decenni: quelli che l'azienda continua a rinforzare.

Hermès, che hai incontrato nella lezione «Costare meno, o valere di più», non si gode soltanto il suo marchio. Nel 2025 apre il suo ventiquattresimo laboratorio di pelletteria in Francia, vicino ad Angoulême, e ne ha già in programma altri tre. Spende per mantenere quello che la rende diversa: borse fatte a mano, difficili da produrre in grandi quantità.

Un vantaggio che dura ha quasi sempre questa forma: l'azienda reinveste per allargare la distanza dagli altri, invece di godersela.

Per chi investe, le domande sono due. Il vantaggio è ancora quello giusto, per i clienti di domani? E l'azienda lo sta difendendo, o lo sta consumando?''', mossa='rovescio'),
    BK('Rinforza il vantaggio, o lo consuma?', ['Rinforza', 'Consuma'], [
      ('Investire ogni anno per abbassare i costi più dei concorrenti', 0, 'La distanza dagli altri si allarga.'),
      ('Alzare i prezzi ogni anno, senza migliorare niente', 1, 'Si guadagna di più oggi, ma si spingono i clienti a cercare altro.'),
      ('Ignorare una tecnologia nuova perché quella vecchia rende ancora', 1, 'È la storia di Nokia.'),
      ('Aprire nuovi laboratori per mantenere la qualità', 0, 'Si protegge quello che rende diversi.'),
      ('Tagliare la ricerca per alzare gli utili di quest\'anno', 1, 'Il futuro paga i conti del presente.')]),
    N(r'''
Un'azienda ha un margine operativo del 30%; i concorrenti il 10%. Ogni anno, man mano che la copiano, la differenza dai concorrenti si dimezza.

Dopo 3 anni, che margine operativo ha, in percentuale?''', 12.5, '%',
      r'''
La differenza parte da 20 punti, e si dimezza tre volte:

$$20 \times \tfrac{1}{2} \times \tfrac{1}{2} \times \tfrac{1}{2} = 2{,}5$$

$$10\% + 2{,}5\% = 12{,}5\%$$

Dopo tre anni l'azienda ha il **12,5%**: quasi come i concorrenti. Chi l'avesse pagata pensando che il 30% durasse, avrebbe pagato un vantaggio che non c'è più.''', tol=0.1, dec=1),
    Q("Un'azienda ha da sette anni un margine operativo del 35%, contro il 12% dei concorrenti, e la distanza non si riduce. Che cosa ti fa pensare?",
      ['Che è fortuna, e prima o poi finirà', 'Che probabilmente ha un vantaggio vero', 'Che i conti sono probabilmente sbagliati'], 1,
      "Un margine molto più alto della media attira concorrenti. Se dopo sette anni la distanza è ancora lì, qualcosa li tiene fuori: un marchio, costi più bassi, clienti legati, brevetti. Non è una garanzia per il futuro, ma è il segno più affidabile che un vantaggio esiste.",
      no=["Un anno può essere fortuna. Sette anni di fila, con i concorrenti che ci provano, difficilmente.", None, "Possibile, ma non è il primo pensiero: un margine alto e stabile è proprio quello che produce un vantaggio vero."]),
    Q("Nora trova un'azienda con un margine del 35%, il triplo dei concorrenti, che in Borsa costa 40 volte gli utili. Che cosa deve capire prima di comprare?",
      ['Niente: un margine del 35% giustifica il prezzo', 'Che cosa protegge quel margine, e per quanto', "Se pagherà un dividendo già quest'anno"], 1,
      "Pagare 40 volte gli utili vuol dire pagare oggi molti anni di utili futuri: ha senso solo se il vantaggio regge. Se il margine scendesse verso quello dei concorrenti, gli utili si ridurrebbero e il prezzo con loro. Prima di tutto: che cosa tiene lontani gli altri, e che cosa potrebbe cambiarlo, una tecnologia, un brevetto, i clienti?",
      no=["Nessun margine giustifica qualunque prezzo: se il vantaggio si consuma, il margine scende e il prezzo pagato non torna.", None, "Il dividendo di quest'anno dice poco: conta quanto durerà il margine che produce gli utili."], mossa='decisione'),
  ], "Un vantaggio si consuma: tecnologie nuove, concorrenti che imparano, clienti che cambiano, barriere che cadono, errori. Nokia vendeva il 40% dei telefoni del mondo nel 2007 e nel 2013 ha venduto il ramo dei telefoni a Microsoft: il suo vantaggio era sui telefoni di prima. I vantaggi che durano sono quelli che l'azienda rinforza, come Hermès con i suoi laboratori. Nei conti si vede dai margini: se restano più alti dei concorrenti per anni, qualcosa li protegge.",
     idea="Un vantaggio, una volta conquistato, dura per sempre."),
]
