# Capitolo 7 di «Azioni», parte 3: quando ti chiedono di scegliere (aumento di capitale, voto). Standard di dev/SCRITTURA.md.
from lezioni_lib import Q, P, G, BK, N, LF

LEZIONI = [
  # ---------------------------------------------------------------------------------------------------
  LF('az-7-05', '5+1', "L'aumento di capitale: tre strade", 10, [
    G("Velonda chiede ai soci 36 milioni per un nuovo stabilimento: un'azione nuova ogni cinque possedute, a 9 €. In Borsa l'azione ne vale 12. Nora ha 250 azioni e non vuole pensarci: non fa niente. Che cosa le succede?",
      "Dopo l'aumento ogni azione vale circa 11,50 €, non più 12: sono entrate azioni pagate 9 €. Le 250 azioni di Nora valgono 2.875 €.\n\nA chi partecipa, o vende il suo diritto, la differenza torna indietro. A chi non fa niente, no: 0,50 € per azione, **125 €** in tutto. Non fare niente è una scelta anche questa, e costa.",
      options=['Niente: le sue 250 azioni restano com\'erano', 'Perde circa 125 €', 'Guadagna: entrano soldi nuovi e Velonda vale di più'], ans=1, mossa='trappola'),
    P('Perché il prezzo scende', r'''
Per ogni cinque azioni vecchie ne nasce una nuova. Prima dell'aumento cinque azioni valgono \(5 \times 12 = 60\) €. Dopo sono sei, e in azienda sono entrati 9 € in più: 69 € in tutto.

$$P_t = \frac{n \times P + P_n}{n + 1}$$

\(P\) = prezzo prima, \(P_n\) = prezzo delle azioni nuove, \(n\) = azioni vecchie per ogni nuova, \(P_t\) = prezzo dopo.

$$P_t = \frac{5 \times 12 + 9}{6} = 11{,}50 \text{ €}$$

Si chiama **prezzo teorico** dopo lo stacco del diritto. Per tutta Velonda il conto è lo stesso: 240 milioni più 36 di soldi nuovi, diviso 24 milioni di azioni, fa 11,50 €.

Lo sconto non lo regala nessuno. Lo pagano le azioni che ci sono già, che scendono da 12 a 11,50 €.''', mossa='perche'),
    P('Il diritto vale soldi', r'''
Per proteggere i vecchi soci, la legge dà a ognuno il **diritto di opzione**: un diritto per ogni azione, che si stacca dall'azione e si può usare o vendere.

Quanto vale? Con cinque diritti e 9 € compri un'azione che vale 11,50 €. Cinque diritti valgono quindi 2,50 €, e uno:

$$d = P - P_t = 12 - 11{,}50 = 0{,}50 \text{ €}$$

\(d\) = valore di un diritto.

Per qualche settimana i diritti si scambiano in Borsa, come le azioni. In Italia, per legge, il periodo per usarli dura almeno quattordici giorni.

Poi i diritti che nessuno ha usato né venduto vengono offerti in Borsa dall'azienda, per conto suo. I soldi di quella vendita vanno all'azienda, non a chi aveva i diritti.'''),
    P('Tre strade per Nora', r'''
Nora ha 250 azioni, quindi 250 diritti.

| Strada | Spende | Ha dopo |
|---|---|---|
| Partecipa | 450 € | 3.450 € |
| Vende i diritti | 0 € | 3.000 € |
| Non fa niente | 0 € | 2.875 € |

**Partecipa.** Con 250 diritti compra 50 azioni nuove a 9 €: 450 €. Ha 300 azioni da 11,50 €, cioè i suoi 3.000 € più i 450 che ha messo. La sua fetta resta uguale.

**Vende i diritti.** Incassa \(250 \times 0{,}50 = 125\) €, e le sue azioni valgono 2.875 €: 3.000 € in tutto. Non spende niente, ma la sua fetta si restringe di un sesto.

**Non fa niente.** Le sue azioni valgono 2.875 €, e i diritti scadono. Ha perso 125 €.'''),
    P('È successo davvero: 13 azioni nuove ogni 5', r'''
Febbraio 2017. UniCredit, una delle maggiori banche italiane, chiede ai soci quasi 13 miliardi di euro.

I numeri sono enormi: 13 azioni nuove ogni 5 possedute, a 8,09 € l'una, con uno sconto di circa il 38% sul prezzo teorico. Nascono più di 1,6 miliardi di azioni nuove.

Fai il conto per chi non fa niente: prima aveva 5 azioni su 5, dopo 5 su 18.

$$\frac{5}{5 + 13} = 27{,}8\%$$

La sua fetta si riduce a poco più di un quarto. E con uno sconto così, il diritto valeva circa metà del prezzo dell'azione: lasciarlo scadere voleva dire perdere circa metà del valore investito.

Il 23 febbraio UniCredit comunica che è stato sottoscritto il 99,8% delle azioni offerte. I pochi diritti rimasti vengono offerti in Borsa dalla banca, come vuole la legge.''', mossa='mondo', fonte='unicredit-aumento-2017'),
    P('Il rovescio: partecipare non è un obbligo', r'''
Dopo questi conti viene da pensare: a un aumento di capitale bisogna sempre partecipare. Non è così.

Partecipare vuol dire mettere soldi nuovi in quell'azienda. Ha senso se pensi che li userà bene: per un progetto che rende più di quanto chiedi, non per coprire perdite che continueranno.

Vendere i diritti è una scelta piena: conservi il valore, e la tua fetta si restringe. Puoi anche fare a metà: vendi una parte dei diritti e con quei soldi usi gli altri.

L'unica strada sbagliata è non scegliere. Di solito la banca manda un avviso, con una scadenza. Se lo ignori, decide il calendario al posto tuo.''', mossa='rovescio'),
    N(r'''
Un'azione costa 20 €. L'azienda offre un'azione nuova ogni 4 possedute, a 10 €.

Qual è il prezzo teorico dopo lo stacco del diritto?''', 18, '€',
      r'''
$$P_t = \frac{4 \times 20 + 10}{5} = \frac{90}{5} = 18 \text{ €}$$

Un diritto vale \(20 - 18 = 2\) €. Chi non fa niente perde 2 € su ogni azione da 20: il **10%**.''', tol=0),
    BK('Conservi il valore?', ['Lo conservi', 'Ne perdi una parte'], [
      ('Usi tutti i diritti e compri le azioni nuove', 0, 'Paghi le azioni nuove, e il valore torna: vecchie più nuove.'),
      ('Vendi i diritti in Borsa', 0, 'Incassi in contanti quello che le tue azioni perdono.'),
      ('Lasci scadere i diritti', 1, 'Le tue azioni valgono meno, e i diritti non ti danno più niente.'),
      ('Vendi una parte dei diritti e con quei soldi usi gli altri', 0, 'Ogni diritto o lo usi o lo incassi: il valore resta tuo.'),
      ("Ignori l'avviso della banca fino alla scadenza", 1, 'Non scegliere vuol dire lasciar scadere: perdi il valore dei diritti.')]),
    Q("Le azioni nuove di Velonda costano 9 €, il 25% sotto i 12 € di Borsa. È un affare per chi partecipa?",
      ['Sì: compra a 9 € azioni che ne valgono 12', 'No: lo sconto lo pagano le azioni che ha già, che scendono a 11,50 €. Tra vecchie e nuove il valore torna, senza guadagni', 'No: partecipare fa sempre perdere soldi'], 1,
      r"Dopo l'aumento ogni azione vale 11,50 €, le vecchie come le nuove. Chi partecipa paga 9 € azioni che valgono 11,50, ma le sue vecchie azioni perdono 0,50 € l'una. Con cinque vecchie e una nuova: \(+2{,}50 - 2{,}50 = 0\). Lo sconto è un conto che si chiude in pari.",
      no=["Dopo l'aumento nessuna azione vale più 12 €: valgono tutte 11,50. E quelle che avevi già perdono proprio lo sconto che ricevi sulle nuove.", None, "Chi partecipa non perde niente: il valore torna esattamente. Se poi l'investimento renderà, dipende da che cosa farà l'azienda con i soldi."]),
    Q("Nora riceve l'avviso: per le sue 250 azioni Velonda può comprare 50 azioni nuove a 9 €, cioè 450 €. Crede nel nuovo stabilimento, ma 450 € liberi non li ha. Che cosa fa?",
      ['Non fa niente: tanto non ha i soldi', 'Si fa prestare 450 €: altrimenti perde', 'Vende i diritti: incassa 125 €, conserva il valore e accetta una fetta un sesto più piccola'], 2,
      "Senza soldi liberi, la strada giusta è vendere i diritti: il valore resta suo, in contanti. Indebitarsi per un aumento di capitale vuol dire aggiungere un rischio solo per tenere la stessa fetta. Se vuole restare un po' più dentro, può vendere una parte dei diritti e usare gli altri con quei soldi.",
      no=['Non fare niente è l\'unica strada che costa: i diritti scadono e 125 € se ne vanno.', 'Un prestito per non perdere 125 € aggiunge interessi e rischio. Vendere i diritti conserva lo stesso valore, senza debiti.', None], mossa='decisione'),
  ], "Quando un'azienda vende azioni nuove ai suoi soci con uno sconto, il prezzo scende al prezzo teorico, e ogni vecchia azione riceve un diritto di opzione che vale la differenza. Chi partecipa o vende i diritti conserva il valore; chi non fa niente lo perde, perché i diritti scadono e l'azienda li vende per conto suo. Partecipare ha senso se l'azienda userà bene i soldi nuovi.",
     idea="Davanti a un aumento di capitale, se non faccio niente non perdo niente."),

  # ---------------------------------------------------------------------------------------------------
  LF('az-7-06', 'voto', 'La tua voce in assemblea', 9, [
    G("In Velonda la famiglia Rinaldi ha il 60% dei voti. All'assemblea si eleggono i 9 consiglieri che guideranno l'azienda. Quanti ne possono scegliere tutti gli altri soci, che insieme hanno il 40%?",
      "In Italia, nelle società quotate, i consiglieri si eleggono votando liste di candidati. La lista più votata prende quasi tutti i posti. Ma almeno uno va alla lista di minoranza più votata, purché non abbia legami con chi ha vinto.\n\nNon cambia chi comanda: la famiglia resta in maggioranza. Ma i soci di minoranza hanno qualcuno dentro il consiglio, che vede le carte e può parlare.",
      options=['Nessuno: chi ha la maggioranza li sceglie tutti', 'Almeno uno: la legge riserva un posto alla lista di minoranza più votata', 'Quattro: in proporzione alle azioni'], ans=1, mossa='trappola'),
    P('Che cosa si vota', r'''
Almeno una volta l'anno i soci si riuniscono in **assemblea**. Ogni azione ordinaria è un voto: Nora ne ha 250, su 20 milioni.

Ogni anno l'assemblea vota su:

• i conti dell'anno, e il dividendo;
• chi siede nel consiglio di amministrazione, e chi lo controlla;
• come vengono pagati consiglieri e dirigenti.

Nelle assemblee straordinarie, più rare, si decidono le cose che cambiano l'azienda: un aumento di capitale, una fusione con un'altra società, le regole dello statuto.

Non si vota, invece, su come si gestisce l'azienda giorno per giorno: quali bici produrre, a chi venderle, chi assumere. Lo decidono il consiglio e i dirigenti, scelti dall'assemblea.'''),
    P('Come vota Nora', r'''
Nora non deve andare di persona. Il voto passa dalla sua banca.

**Chi può votare.** Conta chi risulta socio alla fine del settimo giorno di Borsa prima dell'assemblea: è la **record date**. Chi compra dopo, a quell'assemblea non vota. Chi vende dopo, vota lo stesso.

**Come.** La banca comunica all'azienda che Nora è socia. Poi Nora può dare una **delega**: indica come vuole votare su ogni punto, e qualcuno vota al posto suo. Di solito le società quotate nominano un rappresentante apposta, a cui la delega si dà senza spese.

**Chi consiglia.** I grandi fondi ascoltano spesso società specializzate, che studiano ogni assemblea e suggeriscono come votare.

Se i piccoli soci non votano, a decidere restano i grandi: famiglie, fondi, Stati.'''),
    P('Perché una voce piccola può contare', r'''
Il voto di Nora, da solo, non sposta niente: 250 voti su 20 milioni. Ma in assemblea non si vota da soli.

Contano tre cose.

• **Decide chi vota.** Se molti soci restano a casa, per vincere bastano meno azioni.
• **I voti si sommano.** Piccoli soci e fondi che la pensano allo stesso modo possono presentare una lista, o votare insieme contro una proposta.
• **Un no si vede.** In Italia, entro cinque giorni, l'azienda pubblica i risultati: quanti voti a favore, quanti contro, quanti astenuti. Un consiglio che vede tanti voti contrari sa che il suo sostegno è più debole di quanto pensava, anche se ha vinto.

Una quota piccola non vince da sola. Ma può convincere chi ha quote grandi.''', mossa='perche'),
    P('È successo davvero: lo 0,02% contro Exxon', r'''
ExxonMobil è una delle più grandi compagnie petrolifere del mondo. Nel 2020 nasce un piccolo fondo, Engine No. 1, che ne compra lo 0,02% delle azioni.

Il fondo sostiene che la strategia di Exxon per un mondo con meno petrolio non basti. All'assemblea del 26 maggio 2021 propone quattro consiglieri suoi, contro quelli scelti dall'azienda.

Con lo 0,02% non avrebbe potuto vincere niente. Ma convince altri: grandi fondi pensione americani, e BlackRock, uno dei più grandi gestori di fondi, che vota per tre dei suoi candidati.

Risultato: tre dei quattro consiglieri di Engine No. 1 entrano nel consiglio di Exxon. Un risultato senza precedenti contro un'azienda così grande.

Non ha vinto la quota. Ha vinto un'idea che ha convinto chi aveva le quote.''', mossa='mondo', fonte='engine-no1-exxon-2021'),
    P('Il rovescio: dove c\'è un padrone', r'''
Exxon non ha un socio che comanda: le sue azioni sono sparse tra tanti fondi e tante persone. Per questo un'idea, con gli alleati giusti, ha potuto vincere.

In Velonda non succederebbe. La famiglia Rinaldi ha il 60%: con o senza i voti degli altri, decide il dividendo, sceglie quasi tutti i consiglieri, approva i conti.

E in Italia è un caso frequente. Secondo la Consob, a fine 2025 il primo socio di una società quotata italiana aveva in media il 48,7% delle azioni.

Dove c'è un socio di controllo, il voto dei piccoli conta poco, e le loro difese sono altre: lo stesso dividendo per ogni azione, le stesse notizie per tutti, un posto in consiglio per la minoranza. E, alla fine, la possibilità di vendere.

Prima di comprare, guarda chi comanda. Diventi socio anche di lui.''', mossa='rovescio'),
    BK('Chi lo decide?', ['Il consiglio', "L'assemblea"], [
      ("Approvare i conti dell'anno", 1, "È il primo compito dell'assemblea di ogni anno."),
      ('Distribuire il dividendo', 1, "Il consiglio lo propone, l'assemblea lo approva."),
      ('Scegliere il fornitore delle batterie', 0, 'È gestione di tutti i giorni: la decidono consiglio e dirigenti.'),
      ('Eleggere i consiglieri', 1, "L'assemblea sceglie chi guida l'azienda."),
      ('Lanciare un nuovo modello di bici', 0, "Le scelte di prodotto spettano a chi gestisce l'azienda."),
      ("Fondersi con un'altra società", 1, "Cambia l'azienda: decide l'assemblea straordinaria.")]),
    Q("L'assemblea di Velonda si tiene il 30 aprile. Nora compra le sue azioni due giorni prima. Può votare?",
      ["Sì: il giorno dell'assemblea è socia", 'No: conta chi era socio alla record date, sette giorni di Borsa prima', 'Sì, ma con metà dei voti'], 1,
      "Per votare conta la fotografia alla fine del settimo giorno di Borsa prima dell'assemblea. Nora è entrata dopo: a questa assemblea vota chi le ha venduto le azioni. Dalla prossima, vota lei.",
      no=["Essere soci il giorno dell'assemblea non basta: la lista di chi vota si chiude prima.", None, 'I voti non si dividono: o sei nella fotografia con tutte le tue azioni, o non ci sei.']),
    Q("Nora sceglie tra due aziende simili. Nella prima una famiglia ha il 60% dei voti. Nella seconda nessun socio supera il 5%. Che cosa cambia per lei, come socia?",
      ["Niente: un'azione è un'azione", 'Nella prima decide la famiglia, e i suoi interessi possono non coincidere con quelli dei piccoli soci. Nella seconda decide chi convince più soci', 'La prima è sempre migliore: una famiglia ha a cuore la sua azienda'], 1,
      "Con un socio di controllo le grandi scelte sono sue: dividendo, consiglieri, operazioni con altre società. Può essere un bene, se pensa a lungo termine, o un rischio, se usa l'azienda per i suoi interessi. Senza un padrone, le decisioni si conquistano con i voti. Non è meglio una o l'altra: cambia chi devi tenere d'occhio.",
      no=["Il valore di un'azione non cambia, il peso del suo voto sì: dove c'è un padrone, decide lui.", None, "A volte è così, a volte no. Una famiglia può anche usare l'azienda per i propri interessi, a spese dei piccoli soci."], mossa='decisione'),
  ], "In assemblea ogni azione ordinaria è un voto: si approvano conti e dividendo, si eleggono i consiglieri, si decidono le operazioni straordinarie. Vota chi è socio sette giorni di Borsa prima, anche per delega. Una quota piccola non vince da sola, ma si può sommare ad altre: con lo 0,02% Engine No. 1 ha portato tre consiglieri nel consiglio di Exxon. Dove c'è un socio di controllo decide lui: prima di comprare, guarda chi comanda.",
     idea="Con poche azioni il mio voto non conta niente."),
]
