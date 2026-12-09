# Capitolo 7 di «Azioni», parte 1: il dividendo. Standard di dev/SCRITTURA.md. I numeri stanno in azioni_dati.py.
from lezioni_lib import Q, P, G, BK, N, LF

LEZIONI = [
  # ---------------------------------------------------------------------------------------------------
  LF('az-7-01', '−0,45', 'Il dividendo non è un regalo', 9, [
    G("Venerdì sera le 250 azioni Velonda di Nora valgono 12 € l'una: 3.000 €. Lunedì l'azione stacca il dividendo di 0,45 €. Nel fine settimana non è successo niente. Lunedì mattina, quanto vale in tutto quello che ha Nora, contando azioni e dividendo, prima delle imposte?",
      "Lunedì l'azione parte da 11,55 €, più o meno: 0,45 € sotto la chiusura di venerdì. Le azioni di Nora valgono 2.887,50 €, e 112,50 € stanno arrivando sul suo conto. In tutto, **3.000 €**.\n\nIl dividendo non si aggiunge a quello che hai. È una parte del valore dell'azienda che passa dalla cassa di Velonda al tuo conto. In questa lezione vedi perché, e che cosa ci lasci per strada.",
      options=['3.112,50 €: le azioni, più il dividendo', '3.000 €: le azioni valgono 112,50 € in meno', '2.887,50 €: il dividendo sparisce nel prezzo'], ans=1, mossa='trappola'),
    P('Da dove escono quei soldi', r'''
Nora ha 250 azioni di Velonda, un'azienda italiana di bici da città. Velonda e le altre aziende della storia sono inventate per questo corso; le regole sono quelle vere.

Quest'anno Velonda distribuisce 9 milioni di dividendi: 0,45 € per ognuna delle sue 20 milioni di azioni. Quei soldi escono dalla sua cassa.

| | Prima | Dopo |
|---|---|---|
| Cassa | 20 mln | 11 mln |
| In Borsa vale | 240 mln | 231 mln |
| Un'azione | 12,00 € | 11,55 € |

Un'azienda con 9 milioni in meno in cassa vale, più o meno, 9 milioni in meno. Per ogni azione:

$$P_{dopo} = P_{prima} - D$$

\(P\) = prezzo dell'azione, \(D\) = dividendo per azione.

$$P_{dopo} = 12{,}00 - 0{,}45 = 11{,}55 \text{ €}$$

È come prelevare dal tuo conto in banca: hai i contanti in mano, ma il saldo è sceso della stessa cifra. Non sei più ricco. Hai spostato i soldi.''', mossa='perche'),
    P('È successo davvero: 32 miliardi ai soci', r'''
Nel 2004 Microsoft ha tra cassa e investimenti a breve circa 60 miliardi di dollari. Decide di darne una parte ai soci: un dividendo straordinario di 3 dollari per azione, oltre a quello normale. In tutto 32 miliardi: il più grande dividendo mai pagato da un'azienda, fino ad allora.

Lunedì 15 novembre l'azione stacca 3,08 dollari, straordinario e normale insieme. Venerdì aveva chiuso a 29,97. A metà mattina vale 27,45: 2,52 dollari in meno, l'8,4%.

Chi quel giorno guardava solo il prezzo vedeva un crollo. Chi guardava anche il conto vedeva 3,08 dollari in arrivo per ogni azione.

Il 2 dicembre i soldi arrivano. A fine anno a Microsoft restano circa 35 miliardi.

Il prezzo era sceso un po' meno del dividendo: in un giorno pesano anche altre notizie. Ma il conto torna. I soldi usciti dall'azienda sono entrati nelle tasche dei soci, e nessuno è diventato più ricco.''', mossa='mondo', fonte='microsoft-2004'),
    BK('Il giorno dello stacco: che cosa cambia?', ['Cambia', 'Non cambia'], [
      ("Il prezzo di un'azione", 0, "Scende, più o meno, dell'importo del dividendo."),
      ("La cassa dell'azienda", 0, 'I soldi del dividendo escono da lì.'),
      ('La tua fetta di azienda', 1, 'Hai le stesse azioni, su un totale che non è cambiato.'),
      ('Quanto vale in tutto quello che hai, prima delle imposte', 1, 'Il valore passa dalle azioni al conto: la somma resta uguale.'),
      ("Le imposte che paghi quest'anno", 0, 'Sul dividendo le paghi subito, anche se non vendi niente.')]),
    P('Il rovescio: e allora perché piace tanto?', r'''
Se il dividendo non ti fa più ricco, perché tanti investitori lo cercano? Ci sono buone ragioni.

• **Soldi senza vendere.** Chi vive dei suoi risparmi incassa senza vendere azioni e senza pagare commissioni.
• **Un segnale.** Tagliare un dividendo fa scendere il prezzo, quindi un'azienda lo alza solo se pensa di poterlo pagare anche dopo. Un dividendo che cresce racconta la fiducia di chi guida l'azienda.
• **Meno soldi da sprecare.** Quello che esce come dividendo non può finire in acquisti sbagliati.

E c'è un motivo per cui può costarti. In Italia, oggi, su un dividendo si paga il 26%, trattenuto prima che arrivi sul conto. Sul guadagno di prezzo si paga solo quando vendi.

Per Nora: 112,50 € lordi, 83,25 € netti. Lunedì ha 2.887,50 € di azioni e 83,25 € in contanti: 2.970,75 €. Stesso valore, meno 29,25 € di imposte pagate subito.''', mossa='rovescio'),
    N(r'''
Hai 400 azioni da 25 €. Domani l'azienda stacca un dividendo di 1 € per azione, e sul dividendo paghi il 26% di imposte.

Il giorno dello stacco, se non arrivano altre notizie, quanto vale in tutto quello che hai, azioni più dividendo netto?''', 9896, '€',
      r'''
Le azioni scendono dell'importo del dividendo:

$$400 \times (25 - 1) = 9.600 \text{ €}$$

Il dividendo, tolto il 26%:

$$400 \times 1 \times (1 - 0{,}26) = 296 \text{ €}$$

In tutto **9.896 €**. Prima ne avevi 10.000: i 104 € che mancano sono le imposte.''', tol=1),
    Q("Nora vuole scegliere le azioni guardando solo quanto dividendo pagano: «così ogni anno guadagno di più». Che cosa le sfugge?",
      ['Niente: più dividendo vuol dire più guadagno', 'Che il dividendo esce dal valore dell\'azione: conta il rendimento totale, dividendo più variazione del prezzo', 'Che conviene un\'azienda che non paga dividendi: tiene tutto e cresce di più'], 1,
      "Un'azienda che paga tanto tiene meno soldi per crescere, e il suo prezzo sale meno. Una che paga poco ne tiene di più. Per te conta la somma delle due cose: quanto incassi e quanto vale l'azione. Si chiama **rendimento totale**.",
      no=['Il dividendo che incassi lo paghi con il prezzo che scende. A parità del resto, più dividendo vuol dire più prezzo che scende.', None, 'Dipende da che cosa fa con gli utili che tiene. Se li investe male, ai soci conveniva riceverli.']),
    Q("Velonda annuncia un dividendo straordinario di 0,50 € per azione: 10 milioni, metà della sua cassa. Nora non ha bisogno di soldi. Che cosa guarda per capire se è una buona notizia per lei?",
      ['Il prezzo il giorno dello stacco: se scende, è una cattiva notizia', 'Che cosa avrebbe fatto Velonda con quei 10 milioni, e quanto le costa riceverli: il valore, da solo, non cambia', 'Niente: un dividendo in più è sempre una buona notizia'], 1,
      "Il valore di Nora resta lo stesso: il prezzo scende, i soldi arrivano. Le domande vere sono due. Velonda saprebbe usare quei soldi meglio di lei, con progetti che rendono più di quanto chiedono i soci? E quanto le costa riceverli adesso? Su 125 € lordi, in Italia, 32,50 € di imposte.",
      no=["Il giorno dello stacco il prezzo scende sempre, più o meno del dividendo. È il conto che torna, non una cattiva notizia.", None, 'In più ci sono solo i contanti. Il valore è lo stesso, e su quei contanti si pagano subito le imposte.'], mossa='decisione'),
  ], "Il giorno dello stacco il prezzo scende, più o meno, dell'importo del dividendo: il valore passa dalla cassa dell'azienda al conto del socio, e la somma non cambia. Il dividendo serve a chi vuole soldi senza vendere, e un dividendo che cresce dice qualcosa sulla fiducia di chi guida l'azienda. Ma in Italia sul dividendo si paga subito il 26%. Quello che conta è il rendimento totale: dividendo più variazione del prezzo.",
     idea="Il dividendo è un guadagno in più, che si aggiunge al valore delle azioni."),

  # ---------------------------------------------------------------------------------------------------
  LF('az-7-02', '10%', 'Il dividendo alto, e quello sicuro', 9, [
    G("Nordciclo, il concorrente più grande di Velonda, paga 0,30 € di dividendo per ogni azione da 4,20 €: rende il 7,1% l'anno. In un mese l'azione scende a 3 €, e il dividendo annunciato resta 0,30 €. Adesso rende il 10%. Che cosa è più probabile?",
      "Il rendimento del dividendo è una divisione: dividendo diviso prezzo. Sale quando sale il dividendo. Ma sale anche quando il prezzo crolla.\n\nE un prezzo crolla quando in tanti pensano che qualcosa andrà male. Spesso, proprio il dividendo. Un rendimento molto alto può essere un avvertimento, non un regalo.",
      options=["È diventata un affare: a parità di dividendo costa meno", 'Chi compra e vende teme un taglio: quel 10% è calcolato su soldi che forse non arriveranno', 'Niente di speciale: il rendimento del dividendo non dipende dal prezzo'], ans=1, mossa='trappola'),
    P('Quanto rende un dividendo', r'''
Per confrontare i dividendi di azioni diverse si guarda quanto rendono rispetto al prezzo: è il **rendimento del dividendo**.

$$RD = \frac{D}{P}$$

\(D\) = dividendo per azione dell'anno, \(P\) = prezzo dell'azione.

| | D | P | RD |
|---|---|---|---|
| Velonda | 0,45 € | 12 € | 3,75% |
| Nordciclo | 0,30 € | 4,20 € | 7,1% |

Dice quanto incasseresti in un anno comprando oggi, se il dividendo restasse uguale.

Quel «se» è il punto debole. Il numero si calcola con il dividendo passato. Quello dell'anno prossimo non lo garantisce nessuno.'''),
    P('Due modi di salire', r'''
Il rendimento del dividendo può salire per due motivi opposti.

• **Sale il dividendo**, perché l'azienda guadagna di più. Buona notizia.
• **Scende il prezzo**, perché chi compra e vende teme qualcosa. Nordciclo da 4,20 € a 3 €: lo stesso 0,30 € ora rende il 10%.

Per capire quale dei due, guarda quanto dell'utile se ne va in dividendi. Si chiama **payout**:

$$\text{payout} = \frac{\text{Div}}{U}$$

\(\text{Div}\) = dividendi pagati in tutto, \(U\) = utile netto.

Nordciclo guadagna 21 milioni e ne distribuisce 15: il 71%. E ha 200 milioni di debiti. Se l'anno prossimo l'utile scendesse a 12 milioni, per pagare gli stessi 15 dovrebbe dare più di quanto guadagna: il 125%. Lo farebbe con la cassa, o con debiti nuovi. Non può durare.''', mossa='perche'),
    P('Non tutti i dividendi sono uguali', r'''
Un dividendo non è sempre lo stesso tipo di soldi.

• **Ordinario.** Quello che l'azienda paga ogni anno. Alcune lo dividono in due rate: un **acconto** durante l'anno e il saldo dopo l'approvazione dei conti.
• **Straordinario.** Una volta sola, quando c'è cassa in più, come Microsoft nel 2004. Non si ripete.
• **In azioni.** Invece dei soldi, azioni nuove. Come per il dividendo in contanti, il prezzo di ogni azione scende: ricevi più azioni, ma ognuna vale un po' meno.

Il rendimento calcolato su un anno con uno straordinario inganna. Un'azione da 20 € ha pagato 0,60 € di ordinario e 2 € di straordinario: sembra rendere il 13%. Quello che puoi aspettarti l'anno prossimo è il 3%.'''),
    P('È successo davvero: il primo taglio dal 1945', r'''
Shell è una delle più grandi compagnie petrolifere del mondo. Dalla fine della Seconda guerra mondiale non aveva mai tagliato il dividendo.

Inizio 2020: arriva la pandemia, il petrolio crolla, e con lui le azioni. A Londra a gennaio valevano 2.258 pence; a marzo, 916. Il dividendo annunciato era sempre lo stesso, e il suo rendimento era salito oltre il 10%.

Il 30 aprile 2020 Shell presenta i conti del trimestre e taglia il dividendo da 47 a 16 centesimi di dollaro per azione: due terzi in meno. Il primo taglio dal 1945. Quel giorno le azioni scendono di nuovo, di oltre il 6%.

Chi aveva comprato per quel 10% si è ritrovato con un terzo del dividendo. Il rendimento alto non era un regalo: diceva che in tanti non credevano più a quel dividendo.''', mossa='mondo', fonte='shell-2020'),
    P('Il rovescio: il dividendo basso è più sicuro?', r'''
Dopo Shell viene da pensare: meglio un dividendo basso, è più sicuro. Non per forza.

Un rendimento basso può voler dire tre cose diverse:

• il prezzo è alto, perché il mercato si aspetta molta crescita;
• l'azienda distribuisce poco e reinveste quasi tutto, come Pedalta, il concorrente più piccolo, che tiene tre quarti dell'utile;
• l'azienda va male, e il dividendo l'ha già tagliato.

Il numero da solo non le distingue. Un dividendo è solido quando l'azienda lo paga con la cassa che produce, e le resta qualcosa anche in un anno cattivo.

Per questo, oltre al rendimento, si guardano tre cose: quanta parte dell'utile si distribuisce, quanti debiti ci sono, e come è andato il dividendo negli anni difficili.''', mossa='rovescio'),
    N(r'''
Un'azione costa 25 €. Quest'anno ha pagato 0,50 € di dividendo ordinario e 2 € di dividendo straordinario.

Quanto rende, in percentuale, il solo dividendo ordinario?''', 2, '%',
      r'''
$$RD = \frac{0{,}50}{25} = 2\%$$

Contando anche lo straordinario si arriva al 10%: \(2{,}50 / 25\). Ma lo straordinario non si ripete: per l'anno prossimo il numero da usare è il **2%**.''', tol=0),
    BK('Ti rassicura o ti preoccupa?', ['Rassicura', 'Preoccupa'], [
      ('Il rendimento è salito perché il prezzo è crollato', 1, 'Un prezzo crolla quando in tanti temono qualcosa: spesso proprio un taglio.'),
      ("Da due anni l'azienda paga più dividendi di quanto guadagna", 1, 'Paga con la cassa o con debiti nuovi: non può durare.'),
      ("Il dividendo è un terzo dell'utile, e l'utile è stabile da anni", 0, 'Resta spazio anche per un anno cattivo.'),
      ('Il dividendo cresce un po\' ogni anno, insieme agli utili', 0, 'Cresce perché crescono i soldi da cui esce.'),
      ("Per pagare il dividendo l'azienda chiede un prestito", 1, 'Si indebita per dare soldi ai soci: il dividendo non viene dagli affari.')]),
    Q("Un'azienda guadagna 10 milioni e paga 12 milioni di dividendi. Che cosa vuol dire?",
      ["Che va benissimo: è generosa con i soci", 'Che 2 milioni escono dalla cassa o da debiti nuovi: a lungo non si può fare', 'Niente di strano: un payout sopra il 100% è normale'], 1,
      "Il payout è il 120%: l'azienda distribuisce più di quanto guadagna. Per un anno può farlo con la cassa accumulata. Se continua, la cassa finisce o i debiti crescono, e il dividendo prima o poi va tagliato.",
      no=["È generosa con i soldi di domani: la parte in più non viene dagli affari di quest'anno.", None, "Può capitare in un anno, a un'azienda con molta cassa. Diventa un problema se si ripete."]),
    Q("Nora vuole un'azione da tenere dieci anni, anche per il dividendo. Velonda rende il 3,75% e distribuisce il 60% dell'utile. Nordciclo rende il 7,1%, distribuisce il 71% e ha 200 milioni di debiti. Che cosa guarda prima?",
      ['Il rendimento: Nordciclo paga quasi il doppio', 'Se il dividendo di Nordciclo è solido: con tanti debiti e il 71% dell\'utile già distribuito, basta un anno cattivo per tagliarlo', "Il prezzo: un'azione Nordciclo costa meno di 5 €"], 1,
      "Su dieci anni conta il dividendo che arriverà davvero, non quello di oggi. Nordciclo paga 10 milioni di interessi l'anno e distribuisce quasi tutto il resto: ha poco margine. Velonda rende meno, ma le resta spazio. Il rendimento più alto è anche quello più a rischio.",
      no=['Oggi paga di più. Ma con il 71% dell\'utile già distribuito e molti debiti, quel dividendo è il primo a saltare in un anno cattivo.', None, "Il prezzo di una singola azione non dice niente: dipende da in quante parti è divisa l'azienda."], mossa='decisione'),
  ], "Il rendimento del dividendo è dividendo diviso prezzo: sale se cresce il dividendo, ma anche se crolla il prezzo, spesso perché si teme un taglio. Per capire se un dividendo è solido si guardano il payout, cioè quanta parte dell'utile si distribuisce, i debiti e la storia negli anni difficili. I dividendi straordinari non si ripetono: il rendimento si calcola su quello ordinario.",
     idea="Un dividendo che rende il 10% è un affare."),
]
