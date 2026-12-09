# Capitolo 1 di «Azioni», parte 1: che cosa compri. Le lezioni si scrivono qui; azioni_src.py le mette insieme.
# Standard di dev/SCRITTURA.md: ogni lezione dichiara l'idea che rovescia e ha le cinque mosse. I numeri della storia stanno in azioni_dati.py.
from lezioni_lib import Q, P, F, G, BK, N, LF, PONTE
from azioni_dati import scheda

LEZIONI = [
  # ---------------------------------------------------------------------------------------------------
  LF('az-1-01', '1/N', "Che cosa compri quando compri un'azione", 9, [
    G("Nora ha comprato 250 azioni Velonda, l'azienda che ha fatto la sua bici. Passa davanti al negozio della fabbrica e pensa: «Sono una dei proprietari. Una di quelle bici, almeno in piccola parte, è già mia». Ha ragione?",
      "Le bici, le fabbriche e i soldi in cassa sono di **Velonda**. Per la legge un'azienda è una persona a sé, con i suoi beni e i suoi debiti.\n\nNora possiede un'altra cosa: **azioni**. Cioè una serie di diritti su Velonda. In questa lezione vedi quali sono, e perché questa differenza la protegge.",
      options=['Sì: una piccola parte di ogni bici è sua', 'Sì, ma solo fino al valore delle sue azioni', 'No: le bici sono di Velonda, non dei suoi soci'], ans=2, mossa='trappola'),
    P('Nora, la sua bici e una domanda', r'''
Nora ha 29 anni e va al lavoro in bici elettrica. La sua bici è una **Velonda**: un'azienda italiana che produce bici da città, quotata in Borsa.

Nora ha messo da parte 3.000 € e sta pensando di comprare azioni Velonda. Oggi un'azione costa 12 €: con 3.000 € ne compra 250.

[fig]

Prima di chiedersi se 12 € sono tanti o pochi c'è una domanda più semplice, che quasi nessuno si fa: **che cosa si compra**, di preciso, quando si compra un'azione?

Questo capitolo risponde a quella domanda. Questa è la scheda di Velonda: la ritroverai in tutta la materia.

Velonda e i suoi concorrenti sono inventati per questo corso. Le regole sono quelle vere.''',
      fig=scheda("Prezzo di un'azione", 'Numero di azioni', tutta=True)),
    P('Una torta in 20 milioni di fette', r'''
Velonda è una **società per azioni**: la sua proprietà è divisa in parti tutte uguali, le azioni. Velonda ne ha 20 milioni.

Chi possiede anche una sola azione è **socio**, o azionista. La sua fetta si calcola così:

$$\text{quota} = \frac{n}{N}$$

\(n\) = le tue azioni, \(N\) = tutte le azioni dell'azienda.

$$\text{quota di Nora} = \frac{250}{20.000.000} = 0{,}00125\%$$

Sembra niente. Ma ogni azione di Nora vale quanto ogni azione di chi ne ha dieci milioni: stessi diritti, stesso dividendo, stesso prezzo.

Con una fetta così piccola Nora non possiede le cose di Velonda. Possiede una parte di quello che Velonda **vale e guadagna, dopo aver pagato tutti gli altri**. È quel «dopo» che fa la differenza.'''),
    P('Prestare soldi, o diventare soci', r'''
A un'azienda i soldi si possono dare in due modi.

Chi **presta** ha una promessa scritta: tanto di interessi ogni anno, e il capitale indietro a una data precisa. Chi diventa **socio** non ha nessuna promessa: prende quello che resta dopo che sono stati pagati tutti gli altri.

[fig]

Guarda che cosa succede se l'anno va diversamente (milioni di euro):

| Anno | Risultato | Interessi | Soci |
|---|---|---|---|
| Magro | 6 | 4 | 1,5 |
| Normale | 24 | 4 | 15 |
| Ottimo | 48 | 4 | 33 |

Chi ha prestato incassa 4 in tutti e tre i casi. I soci passano da 1,5 a 33.

Ecco che cos'è un'azione: il diritto a quello che avanza. Poco o niente negli anni cattivi, tutto il di più in quelli buoni.''',
      fig=PONTE([('Risultato operativo', 24, 'base'), ('Interessi a chi ha prestato', 4, 'minus'), ('Imposte', 5, 'minus'), ('Resta ai soci', 15, 'tot')], 'milioni', cap='Velonda in un anno normale: i soci vengono per ultimi.'), mossa='perche'),
    P('Ultimi nella fila, ma solo fino a zero', r'''
Lo stesso ordine vale se l'azienda viene chiusa: prima si pagano i debiti, poi i soci si dividono quello che resta.

Velonda ha 130 milioni di debiti in tutto. Se fosse chiusa e venduta a pezzi in fretta, incasserebbe circa 200 milioni:

$$\frac{200 - 130}{20} = 3{,}50 \text{ € per azione}$$

E se i pezzi rendessero solo 100 milioni? Ai creditori andrebbero tutti e 100, e ne perderebbero 30. Ai soci, zero.

Ma nessuno potrebbe bussare alla porta di Nora per chiederle quei 30 milioni. È la **responsabilità limitata**: un socio può perdere al massimo quello che ha pagato per le sue azioni. Nora rischia i suoi 3.000 €, non la casa.

Senza questa regola nessuno comprerebbe azioni di un'azienda che non guida di persona.'''),
    P('È successo davvero: Glasgow, 1878', r'''
Non è sempre stato così.

Il 2 ottobre 1878 chiude la City of Glasgow Bank, una grande banca scozzese. Nei suoi conti c'è un buco enorme, e i suoi 1.819 soci hanno **responsabilità illimitata**: devono coprirlo di tasca loro, fino all'ultima sterlina.

A novembre arriva la prima richiesta: 500 sterline per ogni azione da 100. Ad aprile la seconda: altre 2.250. In tutto 2.750 sterline per un'azione da 100.

Solo un socio su tre riesce a pagare per intero la prima richiesta. I clienti della banca riavranno tutti i loro soldi. A pagare sono i soci, con tutto quello che possiedono.

L'anno dopo, una nuova legge permette alle banche di limitare la responsabilità dei soci.

Oggi chi compra un'azione conosce in partenza la cifra più alta che può perdere: quella che ha pagato.''', mossa='mondo', fonte='glasgow-bank-1878'),
    P('Il rovescio: protetta, ma senza promesse', r'''
«Sono socia: una parte di Velonda è mia.» È vero, ma attenzione a che cosa non vuol dire.

**Non puoi riprenderti la tua parte.** Un prestito ha una scadenza. Un'azione no: Velonda non restituirà mai a Nora i suoi 3.000 €. Per riaverli, Nora dovrà trovare qualcuno che compri le sue azioni, al prezzo di quel giorno. Può essere 15 €, può essere 8 €.

**Non incassi a date fisse.** Niente interessi. Se e quanto distribuire lo decidono i soci, anno per anno: lo vedi nella prossima lezione.

**Non comandi.** Con lo 0,00125% Nora ha diritto di voto, ma non decide quali bici produrre.

La protezione e l'incertezza vengono dalla stessa regola. Proprio perché i soci non possono perdere più di quello che hanno messo, e vengono per ultimi, nessuno garantisce loro niente.''', mossa='rovescio'),
    BK('Di chi si parla?', ['Chi ha azioni', 'Chi ha prestato'], [
      ('Incassa una cifra decisa in partenza', 1, "Gli interessi sono scritti nel contratto: non dipendono da come va l'anno."),
      ('Prende quello che resta dopo tutti gli altri', 0, 'Il socio viene per ultimo: dopo fornitori, banche e fisco.'),
      ("Se l'azienda raddoppia gli utili, guadagna di più", 0, 'Tutto il di più va ai soci. A chi ha prestato spettano sempre gli stessi interessi.'),
      ('Sa in quale giorno riavrà i suoi soldi', 1, "Un prestito ha una scadenza. Un'azione non scade mai."),
      ("Se l'azienda viene chiusa, è pagato per primo", 1, 'Prima i creditori, poi i soci, con quello che avanza.'),
      ('Vota in assemblea', 0, "Il voto è dei soci: sono loro i proprietari dell'azienda.")],
      after='Chi presta ha promesse e precedenza. Chi è socio ha il voto e tutto quello che avanza.'),
    N(r'''
Un'azienda viene chiusa. Vendendo tutto quello che possiede incassa 90 milioni di euro. I suoi debiti sono 60 milioni. Le azioni sono 10 milioni.

Quanti euro spettano a ogni azione?''', 3, '€',
      r'''
Prima si pagano i debiti. Quello che resta si divide tra le azioni.

$$\frac{90 - 60}{10} = 3 \text{ €}$$

Ai creditori vanno 60 milioni, ai soci i 30 che avanzano: **3 €** per azione.'''),
    Q("Stessa azienda, ma dalla vendita arrivano solo 45 milioni, con 60 milioni di debiti. Tu hai 1.000 azioni, pagate 8 € l'una. Che cosa ti succede?",
      ['Perdi i tuoi 8.000 €, e finisce lì', 'Perdi gli 8.000 € e devi versare la tua parte dei 15 milioni che mancano', 'Recuperi 4,50 € per azione'], 0,
      "I 45 milioni vanno tutti ai creditori, che ne perdono comunque 15. Ai soci non resta niente: le tue azioni valgono zero. Ma la responsabilità è limitata: i 15 milioni che mancano non li paghi tu.",
      no=[None, "È quello che successe ai soci della City of Glasgow Bank nel 1878. Con la responsabilità limitata i 15 milioni che mancano li perdono i creditori: tu perdi solo quello che avevi pagato.", '45 milioni diviso 10 milioni di azioni fa 4,50 €, ma quei soldi spettano prima ai creditori. E non bastano nemmeno per loro.']),
    Q('Velonda ha un anno magro: il risultato operativo scende da 24 a 6 milioni. Gli interessi sui debiti restano 4 milioni. Chi sente di più il colpo?',
      ['Chi le ha prestato soldi: è il primo a rischiare', 'I soci: quello che resta per loro scende da 15 a 1,5 milioni', 'Tutti allo stesso modo: i conti peggiorano per tutti'], 1,
      "Chi ha prestato incassa i suoi 4 milioni come ogni anno. Quello che avanza per i soci passa da 15 a 1,5 milioni: il 90% in meno, con un risultato sceso del 75%. È il prezzo di venire per ultimi.",
      no=['Finché il risultato copre gli interessi, chi ha prestato incassa tutto: 4 milioni su 6. Rischia davvero solo quando non avanza più niente.', None, 'I conti peggiorano per tutti, ma chi ha una promessa scritta incassa la stessa cifra di prima. Il calo finisce tutto sulla parte dei soci.']),
    Q("Un amico apre una pizzeria e ti propone due modi per metterci 5.000 €: prestarglieli al 6% l'anno per cinque anni, oppure diventare socio al 10%. Oggi la pizzeria guadagna poco, ma lui vuole aprire altre tre sedi. Quale ragionamento regge?",
      ['Meglio socio: il 10% è più del 6%', 'Prestito se vuoi una cifra certa e una data. Socio se credi nelle tre sedi e accetti di poter perdere tutto', 'È uguale: sono sempre 5.000 €'], 1,
      "Sono due contratti diversi. Con il prestito sai quanto incassi e quando riavrai i soldi, qualunque cosa succeda alle tre sedi. Da socio hai il 10% di quello che avanzerà: niente se le sedi vanno male, molto più del 6% se vanno bene. La scelta dipende da quanto credi nel progetto e da quanto puoi permetterti di perdere.",
      no=["Stai confrontando due numeri che misurano cose diverse. Il 6% è un interesse promesso ogni anno. Il 10% è la tua fetta di utili che nessuno ti promette.", None, "La cifra è la stessa, il contratto no: uno ti dà una promessa e una scadenza, l'altro una fetta di quello che resta, senza scadenza."], mossa='decisione'),
  ], "Un'azione è una fetta di una società: dà diritti sull'azienda, non sulle sue cose. Il socio non ha promesse: prende quello che resta dopo creditori e fisco, quindi poco negli anni cattivi e tutto il di più in quelli buoni. In cambio rischia solo quello che ha pagato: è la responsabilità limitata. E l'azione non scade: per riavere i soldi serve qualcuno che la compri.",
     idea="Chi ha un'azione è padrone di un pezzetto di tutto quello che l'azienda possiede: fabbriche, prodotti, soldi in cassa."),

  # ---------------------------------------------------------------------------------------------------
  LF('az-1-02', 'voto', 'Che cosa ti spetta, e che cosa no', 9, [
    G("Velonda chiude l'anno con 15 milioni di utile netto. Quanti di quei milioni è obbligata a distribuire ai suoi soci?",
      "L'utile è dei soci, ma resta **dentro Velonda** finché i soci stessi, riuniti in assemblea, non decidono di distribuirlo.\n\nQuest'anno l'assemblea ne ha distribuiti 9 milioni su 15. Poteva decidere zero. Un dividendo diventa un diritto solo dopo che è stato deciso: prima è una speranza.",
      options=['Tutti e 15: gli utili sono dei soci', 'Almeno la metà', "Nessuno: decide ogni anno l'assemblea"], ans=2, mossa='trappola'),
    P('I diritti che compri', r'''
Con le sue 250 azioni Nora compra cinque diritti.

**Votare.** Una volta l'anno i soci si riuniscono in **assemblea**: approvano i conti, scelgono chi guida l'azienda, decidono il dividendo. Un'azione, un voto.

**Ricevere i dividendi**, quando l'assemblea decide di distribuirli. Lo stesso importo per ogni azione.

**Avere la sua parte di quello che resta**, se l'azienda viene chiusa.

**Avere la precedenza** quando l'azienda vende azioni nuove, per non vedersi restringere la fetta. Si chiama diritto di opzione.

**Sapere.** Un'azienda quotata deve pubblicare i conti e ogni notizia importante, per tutti nello stesso momento.

Guardali bene: nessuno dei cinque è una promessa di incasso.'''),
    P("Dove finisce l'utile che non ti danno", r'''
Velonda ha guadagnato 15 milioni. Ne ha distribuiti 9.

[fig]

Per Nora, con 250 azioni:

| | Per azione | Per Nora |
|---|---|---|
| Utile | 0,75 € | 187,50 € |
| Dividendo | 0,45 € | 112,50 € |
| Trattenuto | 0,30 € | 75 € |

Quei 75 € non sono persi. Sono dentro Velonda, che li usa per comprare macchine, aprire negozi, progettare bici nuove. Se li investe bene, l'anno prossimo guadagnerà di più, e ogni azione varrà di più.

Un socio guadagna quindi in **due modi**: il dividendo che incassa e il valore dell'azione che cresce. Il secondo non arriva sul conto, ma è suo lo stesso: lo incassa il giorno che vende.''',
      fig=F([('Utile di Velonda', '15 milioni', [(9, 'Distribuiti ai soci', 'menta', '9'), (6, 'Restano in azienda', 'az', '6')])]), mossa='perche'),
    P("È successo davvero: un dividendo in sessant'anni", r'''
Berkshire Hathaway è la società che Warren Buffett, uno degli investitori più famosi del mondo, ha guidato per sessant'anni.

Da quando Buffett ne ha preso la guida, nel 1965, Berkshire ha pagato **un solo dividendo**: 10 centesimi di dollaro per azione, nel 1967. Poi più niente.

Non perché manchino i soldi: nel 2026 aveva in cassa più di 350 miliardi di dollari. Gli utili sono rimasti quasi tutti dentro, usati per comprare altre aziende.

Il risultato sta nel prezzo. A dicembre 2026 una sola azione Berkshire di classe A costava più di 800.000 dollari.

I soci non incassano un dividendo dal 1967. Chi ha avuto bisogno di soldi ha venduto qualche azione, a un prezzo cresciuto negli anni.

Un'azienda che non paga dividendi non è un'azienda che non rende. Bisogna guardare che cosa fa con gli utili che tiene.''', mossa='mondo', fonte='berkshire-dividendo-1967'),
    P('Il rovescio: utili tenuti, e sprecati', r'''
Gli utili trattenuti fanno crescere il valore solo se l'azienda li investe **meglio di come potresti fare tu**.

Non sempre succede. Chi guida un'azienda può usarli per comprare concorrenti a prezzi troppo alti, per progetti che piacciono a lui, o tenerli fermi in cassa per anni. In quel caso ai soci conveniva riceverli.

Chi decide? L'assemblea. Cioè chi ha più voti.

In Velonda la famiglia Rinaldi, che l'ha fondata, ha 12 milioni di azioni su 20: il **60%**. Decide da sola il dividendo e sceglie chi guida l'azienda. Nora può votare, ma con lo 0,00125% non sposta il risultato.

I soci piccoli sono protetti da due regole: lo stesso dividendo per ogni azione, e le stesse notizie a tutti nello stesso momento. Se le scelte di chi comanda non li convincono, hanno un'arma sola: vendere.''', mossa='rovescio'),
    BK('È un tuo diritto di socio?', ['Sì', 'No'], [
      ('Votare sui conti in assemblea', 0, 'Ogni azione ordinaria dà un voto.'),
      ('Ricevere un dividendo ogni anno', 1, "Solo se l'assemblea decide di distribuirlo."),
      ('Ricevere, per ogni azione, lo stesso dividendo degli altri soci', 0, 'Una volta deciso, il dividendo è uguale per tutte le azioni dello stesso tipo.'),
      ("Farti restituire dall'azienda i soldi pagati per le azioni", 1, "L'azione non scade: per riavere i soldi devi venderla a qualcun altro."),
      ("Avere la precedenza se l'azienda vende azioni nuove", 0, 'È il diritto di opzione: serve a non farti restringere la fetta.'),
      ('Decidere quali prodotti lanciare', 1, "Lo decide chi guida l'azienda, scelto da chi ha la maggioranza dei voti.")],
      after='I diritti di un socio riguardano il voto, la sua parte e le informazioni. Non la gestione di tutti i giorni, e nessun incasso garantito.'),
    N(r'''
Un'azienda ha 8 milioni di azioni. Quest'anno ha guadagnato 12 milioni di euro e l'assemblea decide di distribuirne il 40%.

Tu hai 500 azioni. Quanti euro di dividendo incassi?''', 300, '€',
      r'''
$$Div = \frac{U \times payout}{N}$$

\(U\) = utile netto (12 milioni), \(payout\) = quota distribuita (40%), \(N\) = numero di azioni (8 milioni), \(Div\) = dividendo per azione.

$$Div = \frac{12 \times 40\%}{8} = 0{,}60 \text{ €}$$

Con 500 azioni: \(500 \times 0{,}60 = 300\) €. Gli altri 0,90 € di utile per azione restano in azienda.'''),
    Q("Un'azienda guadagna bene ma non paga dividendi da anni. Un amico ti dice: «Per i soci è come se non guadagnasse niente». Che cosa non vede?",
      ['Niente: senza dividendo il socio non incassa nulla', "Gli utili trattenuti restano dei soci: se sono investiti bene, fanno salire il valore delle azioni", 'Che i dividendi saltati andranno pagati tutti insieme più avanti'], 1,
      "Il socio guadagna in due modi: il dividendo e la crescita del valore. Gli utili che restano in azienda sono ancora suoi, attraverso le azioni. Tutto dipende da come vengono investiti: bene, e l'azione vale di più; male, ed era meglio un dividendo.",
      no=["Non incassa oggi, ma possiede una fetta di un'azienda che può valere di più ogni anno. È andata così ai soci di Berkshire Hathaway.", None, 'Per le azioni ordinarie nessuna regola obbliga a recuperare i dividendi non distribuiti: quello che non è stato deciso non è dovuto.']),
    Q("L'assemblea di Velonda deve scegliere tra un dividendo più alto e una nuova fabbrica. La famiglia Rinaldi, con il 60% delle azioni, vuole la fabbrica. Un fondo che ha il 5% vuole il dividendo. Come finisce?",
      ['Decide la famiglia: ha la maggioranza dei voti', 'Si fa a metà: i soci di minoranza vanno tutelati', 'Decide il fondo: è un investitore di mestiere'], 0,
      "In assemblea contano i voti, e la famiglia ne ha più della metà. Il fondo può votare contro, discutere, provare a convincere. Se non ci riesce può solo tenersi le azioni oppure venderle. Chi compra azioni di un'azienda con un socio che comanda lo sa in partenza.",
      no=[None, 'Le minoranze sono tutelate sulle regole: stesso dividendo per azione, stesse informazioni. Non sul merito delle scelte, che spetta alla maggioranza.', 'In assemblea il mestiere non conta: conta quante azioni hai. Cinque voti su cento perdono contro sessanta.']),
    Q("In cinque anni un'azienda ha trattenuto in tutto 30 milioni di utili. Nello stesso periodo il suo utile annuo è salito da 15 a 15,6 milioni. Che cosa conclude un socio attento?",
      ["Che va bene: l'utile è cresciuto", "Che i 30 milioni trattenuti rendono il 2% l'anno: era meglio riceverli come dividendo", 'Che servono altri cinque anni per giudicare'], 1,
      r"Trenta milioni in più dentro l'azienda hanno prodotto 0,6 milioni di utile in più all'anno: \(\dfrac{0{,}6}{30} = 2\%\). Un socio poteva fare meglio da solo, anche con un investimento prudente. Quando gli utili trattenuti rendono così poco, tenerli in azienda toglie valore ai soci.",
      no=["L'utile è cresciuto, ma guarda a che prezzo: 30 milioni dei soci per 0,6 milioni l'anno in più. Conta quanto rendono i soldi trattenuti, non se l'utile sale.", None, 'Cinque anni e 30 milioni sono già una prova. Aspettare vuol dire lasciare altri utili a chi finora li ha fatti rendere il 2%.'], mossa='decisione'),
  ], "Chi compra un'azione compra diritti: votare in assemblea, ricevere i dividendi quando vengono decisi, la sua parte se l'azienda chiude, la precedenza sulle azioni nuove, le informazioni. Il dividendo non è dovuto: lo decide l'assemblea, cioè chi ha più voti. L'utile trattenuto resta dei soci e fa crescere il valore solo se l'azienda lo investe bene.",
     idea="Se l'azienda guadagna, il dividendo mi spetta: gli utili sono dei soci."),

  # ---------------------------------------------------------------------------------------------------
  LF('az-1-03', 'A≠B', 'Non tutte le azioni sono uguali', 9, [
    G("Il fondatore di una grande azienda quotata possiede meno del 14% delle azioni. Tutte le altre sono di migliaia di altri soci. Quanti voti può avere in assemblea?",
      "«Un'azione, un voto» è la regola più comune, non l'unica. Un'azienda può avere **più tipi di azioni**, con diritti diversi: alcune votano di più, altre non votano affatto.\n\nIl caso del 14% esiste davvero: lo vedi tra poco. Prima di comprare un'azione conviene sempre chiedersi di che tipo è.",
      options=["Meno del 14%: un'azione, un voto", 'Di più, ma mai oltre la metà', 'Anche più della metà'], ans=2, mossa='trappola'),
    P('Le ordinarie, e le altre', r'''
Le azioni di cui hai letto finora si chiamano **ordinarie**: un voto per azione, il dividendo quando viene deciso, ultime nella fila.

Velonda ha solo azioni ordinarie: 20 milioni, tutte uguali.

Ma un'azienda può creare altre **categorie** di azioni, e scrivere nel suo statuto che cosa cambia. Le differenze toccano sempre le stesse due cose:

• **i soldi**: chi riceve il dividendo per primo, e quanto
• **il voto**: chi decide, e con quanti voti

Ogni categoria è un titolo a sé, con il suo prezzo in Borsa. La stessa azienda può avere due azioni con due prezzi diversi.

Perché crearle? Per raccogliere soldi da chi vuole un'entrata più sicura senza dargli voce nelle decisioni. Oppure per raccoglierne tanti senza perdere il comando.'''),
    P('Più soldi, meno voce', r'''
Le **azioni privilegiate** scambiano il voto con una precedenza sui soldi.

• Voto: pieno per le ordinarie; limitato o assente per le privilegiate.
• Dividendo: alle ordinarie quello che avanza; alle privilegiate prima, e spesso in misura fissa.
• Se l'azienda chiude: le ordinarie sono ultime; le privilegiate vengono prima.

In Italia esistono anche le **azioni di risparmio**: non votano mai e in cambio hanno un dividendo più alto di quello delle ordinarie. Le possono emettere solo le società quotate.

Tre parole da riconoscere sui documenti di una privilegiata:

• **cumulativa**: un dividendo saltato non è perso; va recuperato prima di pagare le ordinarie
• **convertibile**: si può cambiare in azioni ordinarie, a un rapporto già fissato
• **riscattabile**: l'azienda può ricomprarla a un prezzo già fissato'''),
    P('Perché somiglia a un prestito', r'''
Un'azienda ha azioni privilegiate con un dividendo fisso di 2 € l'anno. Guarda che cosa incassa ogni tipo di azione in tre anni diversi:

| Anno | Privilegiata | Ordinaria |
|---|---|---|
| Magro | 2 € | 0 € |
| Normale | 2 € | 3 € |
| Ottimo | 2 € | 9 € |

La privilegiata incassa per prima, e sempre la stessa cifra. L'ordinaria prende quello che avanza: niente nell'anno magro, più del quadruplo nell'anno ottimo.

Ti ricorda qualcosa? È la differenza tra chi presta e chi è socio, che hai visto nella prima lezione. La privilegiata sta **a metà strada**: è un'azione, quindi il suo dividendo non è un debito e in un anno pessimo può saltare. Ma si comporta quasi come un prestito: entrata stabile, e nessuna parte nella crescita.

Chi la compra rinuncia agli anni ottimi per dormire meglio in quelli magri.''', mossa='perche'),
    P('Più voti a testa', r'''
L'altra strada è cambiare il voto. Alcune aziende hanno due classi di azioni ordinarie:

• **classe A**: un voto per azione, vendute al pubblico
• **classe B**: dieci voti per azione, in mano ai fondatori

Metti che su 100 azioni il fondatore ne abbia 14, tutte di classe B:

[fig]

La sua quota dei voti:

$$\frac{14 \times 10}{14 \times 10 + 86 \times 1} = \frac{140}{226} = 62\%$$

Con 14 azioni su 100 ha 62 voti su 100. Gli altri soci hanno messo l'86% dei soldi e non possono decidere niente.

Gli utili invece si dividono in base alle azioni: al fondatore va il 14% dei dividendi, come a chiunque abbia 14 azioni su 100.''',
      fig=F([('Azioni', '14 e 86', [(14, 'Fondatore', 'pesca', '14'), (86, 'Altri soci', 'az', '86')]), ('Voti', '140 e 86', [(140, 'Fondatore', 'pesca', '140'), (86, 'Altri soci', 'az', '86')])],
            cap='Stesse persone, stesse azioni: contate una volta per i soldi e una volta per i voti.')),
    P('È successo davvero: 14% delle azioni, 61% dei voti', r'''
Meta è la società di Facebook, Instagram e WhatsApp. Ha due classi di azioni: la A dà un voto, la B ne dà dieci.

Ad aprile 2025 il fondatore, Mark Zuckerberg, possedeva quasi tutte le azioni di classe B. Erano meno del 14% di tutte le azioni di Meta. Gli davano il **61% dei voti**.

Qualunque cosa votino tutti gli altri soci messi insieme, decide lui: chi siede nel consiglio, quanto si investe, se si paga un dividendo. Meta lo scrive nei suoi documenti ufficiali: è una «società controllata».

Chi compra un'azione Meta in Borsa compra la classe A. Riceve la sua parte di utili come tutti. Sulle decisioni, il suo voto conta soltanto se il fondatore è d'accordo.

Non è un segreto né un trucco: sta scritto. Ma va letto prima di comprare.''', mossa='mondo', fonte='meta-voti-2025'),
    P('Il rovescio: privilegiata non vuol dire migliore', r'''
La parola inganna. Una privilegiata è pagata per prima, ma ha un tetto: se gli utili raddoppiano, il suo dividendo resta quello. In un'azienda che cresce, in dieci anni l'ordinaria può valere molte volte di più.

Anche il voto ha un prezzo. Un'azione senza voto di solito costa **meno** dell'ordinaria della stessa azienda. E quando qualcuno vuole comprare il comando, paga di più le azioni che votano.

Le azioni con dieci voti hanno due facce:

• il fondatore può pensare a dieci anni di distanza, senza farsi condizionare dal prezzo di oggi
• se sbaglia, nessuno può sostituirlo

Non c'è un tipo di azione migliore in assoluto. C'è una domanda da fare prima di comprare: questa azione, di preciso, che cosa mi dà e che cosa mi toglie?''', mossa='rovescio'),
    BK('Quale azione cerca?', ['Ordinaria', 'Privilegiata'], [
      ("Vuole un'entrata stabile e gli importa poco di votare", 1, 'Dividendo per primo e spesso fisso, in cambio del voto.'),
      ('Pensa che gli utili raddoppieranno e vuole tutta la crescita', 0, 'Solo le ordinarie prendono tutto quello che avanza.'),
      ('Vuole contare in assemblea', 0, 'Il voto pieno è delle ordinarie.'),
      ("Vuole essere pagato prima degli altri soci se l'azienda viene chiusa", 1, 'Le privilegiate passano davanti alle ordinarie, ma sempre dopo i creditori.'),
      ('Vuole recuperare i dividendi saltati negli anni cattivi', 1, 'È quello che fa una privilegiata cumulativa.')]),
    N(r'''
Un'azienda ha azioni privilegiate **cumulative** con un dividendo fisso di 3 € l'anno per azione. Per due anni non lo paga. Al terzo anno torna a guadagnare e vuole distribuire un dividendo alle ordinarie.

Quanti euro deve pagare prima a ogni azione privilegiata?''', 9, '€',
      r'''
Cumulativa vuol dire che i dividendi saltati non sono persi: vanno recuperati tutti prima di pagare le ordinarie.

$$3 + 3 + 3 = 9 \text{ €}$$

Due anni di arretrati più il dividendo dell'anno: **9 €** per azione. Solo dopo si può pagare qualcosa alle ordinarie.'''),
    Q("Una società ha 100 milioni di azioni. Il fondatore ne ha 10 milioni, tutte di classe B, con dieci voti l'una. Le altre 90 milioni sono di classe A, con un voto. Quanti voti ha il fondatore?",
      ['Il 10%', 'Circa il 53%', 'Il 100%'], 1,
      r"I voti del fondatore sono \(10 \times 10 = 100\) milioni. Quelli degli altri soci \(90 \times 1 = 90\) milioni. \(\dfrac{100}{100 + 90} = 53\%\): con un decimo delle azioni ha la maggioranza.",
      no=['Il 10% è la sua parte di azioni, e quindi di dividendi. I voti si contano a parte: ogni sua azione ne vale dieci.', None, 'Le azioni di classe A votano anche loro, una per una: 90 milioni di voti. Il fondatore vince, ma non ha tutti i voti.']),
    Q("Un'azienda ha azioni ordinarie e azioni senza voto, con un dividendo più alto. Un gruppo concorrente vuole comprarne il controllo. Per quali azioni gli conviene offrire un prezzo più alto di quello di Borsa?",
      ['Per le ordinarie: è con i voti che si comanda', 'Per quelle senza voto: rendono di più', 'Per tutte allo stesso modo'], 0,
      "Chi vuole il controllo ha bisogno della maggioranza dei voti, quindi delle azioni che votano. Le azioni senza voto, per quanto generose nel dividendo, non gli servono a comandare. È uno dei motivi per cui il voto ha un prezzo.",
      no=[None, "Il dividendo più alto interessa a chi cerca un'entrata. A chi vuole decidere servono i voti, e quelle azioni non ne hanno.", 'Per comandare bastano le azioni che votano: perché pagare di più anche quelle che non spostano nessuna decisione?']),
    Q('Stai per comprare azioni di una società in cui il fondatore ha il 55% dei voti con il 12% delle azioni. Rispetto a una società con un solo tipo di azioni, che cosa cambia per te?',
      ['Niente: gli utili si dividono comunque in base alle azioni', 'Gli utili no, le decisioni sì: se il fondatore sbaglia, gli altri soci non possono sostituirlo', 'Riceverai un dividendo più basso del suo, per ogni azione'], 1,
      "Sui soldi non cambia niente: ogni azione riceve lo stesso dividendo. Cambia chi decide. Con il 55% dei voti il fondatore sceglie da solo strategia e amministratori, anche se l'88% dei soldi è degli altri. Stai scommettendo sull'azienda e su una persona: conviene sapere se di quella persona ti fidi.",
      no=['Sugli utili è vero. Ma un socio ha anche il voto, e qui il tuo non può cambiare nessuna decisione.', None, 'Le classi di azioni cambiano i voti, non il dividendo: ogni azione, di classe A o B, riceve lo stesso importo.'], mossa='decisione'),
  ], "Le azioni ordinarie danno un voto e quello che avanza. Le privilegiate, e in Italia le azioni di risparmio, scambiano il voto con una precedenza sui soldi: dividendo per primo, spesso fisso, ma nessuna parte nella crescita. Le classi con più voti lasciano il comando ai fondatori anche con poche azioni. Prima di comprare: di che tipo è, che cosa dà e che cosa toglie.",
     idea="Un'azione, un voto: chi ha messo più soldi comanda di più."),
]
