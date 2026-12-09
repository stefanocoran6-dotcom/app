# Capitolo 9 di «Azioni», parte 1: al ribasso. Standard di dev/SCRITTURA.md. I numeri stanno in azioni_dati.py.
from lezioni_lib import Q, P, G, BK, N, LF

LEZIONI = [
  # ---------------------------------------------------------------------------------------------------
  LF('az-9-01', '↑↓', 'Lungo e corto', 10, [
    G("Ivo, un amico di Nora, è convinto che Nordciclo scenderà. Prende in prestito 1.000 sue azioni e le vende subito a 4,20 €: incassa 4.200 €. Quanto può perdere, al massimo?",
      "**Non c'è un massimo.** Le azioni prese in prestito vanno restituite, e per farlo Ivo deve ricomprarle, al prezzo che avranno. Se Nordciclo sale a 12 €, gli servono 12.000 € per ricomprare quello che ha venduto a 4.200: perde 7.800 €. E un prezzo non ha un tetto.\n\nSi può guadagnare anche quando i prezzi scendono. Ma i rischi di chi scommette sul ribasso non sono lo specchio di quelli di chi compra. In questa lezione vedi perché.",
      options=['Al massimo 4.200 €, quello che ha incassato', 'Al massimo il doppio, 8.400 €', "Non c'è un massimo"], ans=2, mossa='trappola'),
    P('Due modi di stare in Borsa', r'''
Nora ha azioni di Velonda, un'azienda italiana di bici. Velonda e le altre aziende della storia sono inventate per questo corso; i casi «È successo davvero» sono reali.

Nora ha comprato le sue azioni e le tiene: ha una **posizione lunga**. Guadagna se il prezzo sale.

Ivo ha fatto il contrario: ha una **posizione corta**. Ha preso in prestito le azioni e le ha vendute subito; più avanti le ricomprerà per restituirle. Se nel frattempo il prezzo è sceso, ricompra a meno di quanto ha incassato, e la differenza è sua. Questa operazione si chiama **vendita allo scoperto**.

Così si guadagna anche dai ribassi. Ma lungo e corto non sono due strade uguali, una in salita e una in discesa.'''),
    P('Perché il corto rischia di più', r'''
Guarda dove stanno il guadagno e la perdita più grandi.

• **Lungo.** Se l'azione va a zero perdi quello che hai pagato, e non di più. Se sale, il guadagno non ha un limite.
• **Corto.** Se l'azione va a zero guadagni quello che hai incassato, e non di più. Se sale, la perdita non ha un limite, perché un prezzo può salire quanto vuole.

Per Ivo, che ha venduto a 4,20 €:

| Nordciclo | Ivo |
|---|---|
| 0 € | +4.200 € |
| 3 € | +1.200 € |
| 8,40 € | −4.200 € |
| 12 € | −7.800 € |

E c'è il tempo. Chi è lungo può aspettare anni che il mercato gli dia ragione. Chi è corto paga il prestito ogni giorno, e deve restituire le azioni quando gli vengono chieste.''', mossa='perche'),
    P('È successo davvero: Volkswagen, 2008', r'''
Ottobre 2008. Molti fondi sono corti su Volkswagen: le azioni ordinarie vendute allo scoperto sono circa il 12% del totale. Venerdì 24 ottobre l'azione chiude a circa 211 euro.

Domenica 26 Porsche annuncia di controllare il 74,1% delle azioni ordinarie: il 42,6% lo possiede, il resto con dei contratti. Un altro 20% è della Bassa Sassonia, la regione dove Volkswagen ha sede. Sul mercato ne resta meno del 6%, e chi è corto deve ricomprarne il doppio.

Tutti cercano le stesse poche azioni. Martedì 28 il prezzo supera i 1.000 euro: per poche ore Volkswagen è l'azienda che vale di più al mondo. Chi era corto perde, secondo le stime, più di 20 miliardi di euro.

Il giorno dopo Porsche mette a disposizione circa il 5% delle azioni, per dare respiro a chi era corto. Ma chi aveva già ricomprato a 1.000 euro aveva pagato quasi cinque volte il prezzo di pochi giorni prima.''', mossa='mondo', fonte='volkswagen-2008'),
    P('Il rovescio: stare corti per proteggersi', r'''
Allora stare corti è solo una scommessa pericolosa? Non sempre: una posizione corta può anche ridurre il rischio.

Ipotesi: un fondo pensa che Velonda farà meglio di Nordciclo, ma teme che tutto il settore delle bici possa scendere. Compra 12.000 € di Velonda e vende allo scoperto 12.000 € di Nordciclo.

Se il settore scende del 20% e le due azioni scendono insieme, quello che il fondo perde su Velonda lo guadagna su Nordciclo. Gli resta solo la differenza tra le due: se Velonda fa davvero meglio, guadagna anche in un anno nero.

Molti fondi lavorano così, lunghi su alcune azioni e corti su altre. Una posizione corta non è per forza il contrario di investire: può essere un modo di scegliere quale rischio tenere.''', mossa='rovescio'),
    BK('Lungo o corto?', ['Lungo', 'Corto'], [
      ('Guadagna se il prezzo sale', 0, 'Chi possiede le azioni le rivende a più di quanto le ha pagate.'),
      ('Guadagna se il prezzo scende', 1, 'Ricompra a meno di quanto ha incassato vendendo.'),
      ('Al massimo perde quello che ha pagato', 0, 'Un prezzo non scende sotto zero.'),
      ('Può perdere molto più di quello che ha incassato', 1, 'Un prezzo può salire senza limite.'),
      ('Deve restituire azioni prese in prestito', 1, 'Per chiudere deve ricomprarle, al prezzo di quel giorno.')]),
    N(r'''
Ivo vende allo scoperto 1.000 azioni Nordciclo a 4,20 €. Tre mesi dopo le ricompra a 3,50 € e le restituisce.

Quanti euro guadagna, senza contare i costi?''', 700, '€',
      r'''
Ha incassato 4.200 € e ne spende 3.500 per ricomprare:

$$1.000 \times (4{,}20 - 3{,}50) = 700 \text{ €}$$

**700 €**: il 17% di quello che ha incassato. Ma se Nordciclo fosse salita di 70 centesimi, avrebbe perso la stessa cifra, e senza un limite per salite più grandi.''', tol=0),
    Q("Un'azione costa 10 €. Lia la compra, Ugo la vende allo scoperto. Chi può perdere più del 100% di quello che ha messo in gioco?",
      ["Lia, se l'azione va a zero", "Ugo, se l'azione sale oltre i 20 €", 'Nessuno dei due: il massimo è il 100%'], 1,
      "Se l'azione arriva a 25 €, Ugo deve spendere 25 € per ricomprare ogni azione venduta a 10: perde 15 € per azione, il 150% di quello che ha incassato. Lia, nel caso peggiore, perde i 10 € che ha pagato, il 100%. Il corto ha il guadagno limitato e la perdita senza limite; il lungo il contrario.",
      no=["Se l'azione va a zero Lia perde il 100%, non di più: un prezzo non scende sotto zero.", None, "Vale per chi compra. Per chi vende allo scoperto la perdita non ha un tetto, perché il prezzo non ne ha."]),
    Q("Nora pensa che Pedalta sia troppo cara: a 45 €, costa 20 volte gli utili. Vorrebbe venderla allo scoperto. Che cosa deve chiedersi prima di farlo?",
      ['Niente: se è cara, prima o poi scende', 'Quanto può perdere se Pedalta sale per mesi', 'Quanto guadagnerebbe se Pedalta dimezzasse'], 1,
      "Cara non vuol dire che scenderà presto: un prezzo alto può restare alto, o salire, per molto tempo. Chi è corto paga il prestito ogni giorno e non ha un tetto alle perdite. La domanda giusta è quanto costa avere torto, o avere ragione troppo presto.",
      no=["Prima o poi può voler dire tra anni, e intanto la perdita di chi è corto non ha limite.", None, "Il guadagno massimo di chi è corto è noto in partenza. È la perdita che non ha un limite."], mossa='decisione'),
  ], "Chi compra e tiene ha una posizione lunga: guadagna se il prezzo sale. Chi prende in prestito le azioni e le vende, per ricomprarle più avanti, ha una posizione corta: guadagna se il prezzo scende. Le due non sono simmetriche: il lungo perde al massimo quello che ha pagato, il corto può perdere senza limite. Nell'ottobre 2008 Volkswagen è passata in due giorni da 211 a più di 1.000 euro, e chi era corto ha perso più di 20 miliardi. Una posizione corta può anche servire a proteggersi.",
     idea="Per guadagnare in Borsa, i prezzi devono salire."),

  # ---------------------------------------------------------------------------------------------------
  LF('az-9-02', '⇄', 'Il prestito dei titoli', 10, [
    G("Ivo è corto su 1.000 azioni Nordciclo, prese in prestito. Nordciclo paga un dividendo di 0,30 € per azione. Chi paga i 300 € a chi gli ha prestato le azioni?",
      "**Ivo, di tasca sua.** Le azioni che ha venduto sono vere: ora le ha chi le ha comprate, e il dividendo lo incassa da Nordciclo. Ma chi le ha prestate non deve perderci, e Ivo gli versa la stessa cifra: 300 €.\n\nVendere allo scoperto non è un trucco: è un prestito, con un contratto e dei costi. In questa lezione vedi come funziona, quanto costa, e quali regole ci sono.",
      options=['Ivo, di tasca sua', 'Nordciclo, come a ogni socio', 'Nessuno: quelle azioni sono state vendute'], ans=0, mossa='trappola'),
    P('Il prestito, passo per passo', r'''
Dietro ogni vendita allo scoperto c'è un **prestito titoli**.

• Chi ha tante azioni e non pensa di venderle presto, come un fondo o una banca, le presta, di solito tramite un intermediario.
• Chi è corto le vende subito. Chi le compra riceve azioni vere, con tutti i diritti.
• Finché il prestito è aperto, chi è corto paga una commissione, versa a chi ha prestato i dividendi, e lascia in garanzia almeno i soldi della vendita.
• Per chiudere, ricompra le azioni e le restituisce. Chi le ha prestate può anche chiederle indietro prima.

In Europa la legge vieta di vendere allo scoperto azioni che non si sono prese in prestito, o che non si ha la conferma di poter trovare. Le azioni vendute allo scoperto non sono inventate: sono di qualcun altro, per un po'.''', mossa='perche'),
    P('Quanto costa stare corti', r'''
Ipotesi: Ivo resta corto su 1.000 azioni Nordciclo per un anno, e alla fine il prezzo è lo stesso, 4,20 €.

| Costo | Euro |
|---|---|
| Commissione, 1% l'anno | 42 € |
| Dividendo da versare | 300 € |
| In tutto | 342 € |

Il prezzo non si è mosso, e Ivo ha perso 342 €. Chi possiede azioni Nordciclo, nello stesso anno, il dividendo lo ha incassato.

Per le azioni che molti vogliono vendere allo scoperto la commissione sale, a volte di molto: le azioni da prestare scarseggiano.

E il tempo lavora contro chi è corto: ogni mese che passa costa, anche quando il prezzo sta fermo.'''),
    P('È successo davvero: Wirecard', r'''
Wirecard è un'azienda tedesca di pagamenti elettronici, nel DAX, l'indice delle grandi aziende tedesche. Nel 2016 un venditore allo scoperto pubblica un rapporto che la accusa di frode. Nel 2019 il Financial Times racconta le accuse di chi ci lavora.

Nel febbraio 2019 l'autorità tedesca, la BaFin, vieta per due mesi nuove vendite allo scoperto su Wirecard: è la prima volta che lo fa per una sola azienda. E due giornalisti del Financial Times vengono denunciati.

Nel giugno 2020 Wirecard ammette che 1,9 miliardi di euro che risultavano in cassa probabilmente non esistono. In una settimana le azioni perdono il 97%. Il 25 giugno chiede l'insolvenza: è la prima azienda del DAX a fallire.

Chi era corto su Wirecard aveva ragione. Il divieto aveva protetto, per un po', dei conti falsi.''', mossa='mondo', fonte='wirecard-2020'),
    P('Il rovescio: le regole per chi è corto', r'''
Allora le vendite allo scoperto vanno lasciate libere, e basta? Anche chi le difende accetta delle regole: in un momento di panico, tante posizioni corte insieme possono spingere i prezzi più giù del giusto.

In Europa:

• chi è corto per almeno lo 0,1% del capitale di un'azienda lo deve comunicare all'autorità;
• dallo 0,5% la sua posizione diventa pubblica;
• in situazioni eccezionali, un'autorità può vietare per un periodo le nuove posizioni corte.

Le regole servono a vedere chi scommette contro un'azienda, e a frenare il panico. Ma, come ha mostrato Wirecard, non dicono chi ha ragione: a volte chi è corto ha visto prima degli altri quello che non va.''', mossa='rovescio'),
    BK('Vero o falso, per chi vende allo scoperto?', ['Vero', 'Falso'], [
      ('Le azioni che vende sono vere, con tutti i diritti', 0, "Sono di chi le ha prestate, e chi le compra le riceve davvero."),
      ('Incassa i dividendi delle azioni vendute', 1, "Li paga: a chi gli ha prestato le azioni versa la stessa cifra."),
      ('Chi ha prestato può chiedere indietro le azioni', 0, 'Il prestito si può chiudere anche prima che chi è corto lo voglia.'),
      ('Se il prezzo resta fermo, non perde niente', 1, 'Paga comunque commissione e dividendi.'),
      ("In Europa può vendere senza aver trovato le azioni", 1, 'La legge vieta le vendite allo scoperto senza azioni prese in prestito o trovate.')]),
    N(r'''
Ugo è corto su 2.000 azioni a 5 €. In un anno paga una commissione del 2% sul loro valore e un dividendo di 0,20 € per azione. Alla fine il prezzo è ancora 5 €.

Quanti euro ha perso?''', 600, '€',
      r'''
Le azioni valgono 2.000 × 5 = 10.000 €. La commissione:

$$10.000 \times 2\% = 200 \text{ €}$$

I dividendi:

$$2.000 \times 0{,}20 = 400 \text{ €}$$

In tutto **600 €**, con il prezzo fermo. Per chi è corto, stare fermi costa.''', tol=0),
    Q("A gennaio 2021, nella storia di GameStop, le azioni vendute allo scoperto erano il 123% di quelle libere sul mercato. Come è possibile?",
      ['Qualcuno vendeva azioni che non esistevano', "Un'azione prestata può essere prestata di nuovo", "GameStop aveva creato azioni nuove apposta"], 1,
      "Chi compra un'azione venduta allo scoperto la possiede davvero, e può prestarla a sua volta a un altro che vuole stare corto. Così la stessa azione può comparire in più prestiti, e il totale delle posizioni corte può superare le azioni in circolazione. Ognuna, però, va restituita.",
      no=["Le azioni vendute allo scoperto sono vere: per venderle bisogna prenderle in prestito.", None, "Le azioni in più non sono nuove: sono le stesse, passate di mano e prestate più volte."]),
    Q("Nora ha 500 azioni Velonda e non pensa di venderle per anni. La sua banca le propone di prestarle, in cambio di una piccola commissione. Che cosa deve chiedere prima di accettare?",
      ['Niente: è un guadagno senza rischi', "Che garanzie riceve, e quando riavrà le azioni", 'Quanto scende Velonda se qualcuno la vende'], 1,
      "Prestare le azioni rende qualcosa, ma non è senza rischi. Se chi le prende non le restituisce, contano le garanzie che Nora riceve. Deve sapere se può riaverle quando vuole, per esempio per venderle. E finché il prestito è aperto, il voto in assemblea non è suo, e al posto del dividendo riceve un pagamento uguale.",
      no=["Il rischio c'è: dipende da chi prende le azioni e dalle garanzie che lascia.", None, "Il prestito di 500 azioni non sposta il prezzo: la domanda è che cosa rischia lei."], mossa='decisione'),
  ], "Chi vende allo scoperto prende in prestito azioni vere, le vende, e più avanti le ricompra per restituirle. Intanto paga una commissione e i dividendi a chi le ha prestate, che può chiederle indietro. Stare corti costa anche quando il prezzo sta fermo. In Europa non si possono vendere azioni non prese in prestito, le posizioni corte vanno comunicate dallo 0,1% e diventano pubbliche dallo 0,5%. Con Wirecard, nel 2019, chi era corto aveva ragione e l'autorità ne vietò le vendite allo scoperto.",
     idea="Chi vende allo scoperto vende azioni che non esistono."),
]
