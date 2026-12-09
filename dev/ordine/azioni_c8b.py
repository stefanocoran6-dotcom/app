# Capitolo 8 di «Azioni», parte 2: il confronto giusto. Standard di dev/SCRITTURA.md. I numeri stanno in azioni_dati.py.
from lezioni_lib import Q, P, G, BK, N, LF

LEZIONI = [
  # ---------------------------------------------------------------------------------------------------
  LF('az-8-04', 'vs', 'Il confronto giusto', 9, [
    G("Nel 2023 il fondo di azioni italiane di Marco rende il 22%. È andata bene?",
      "Nel 2023 il FTSE MIB, l'indice delle grandi aziende italiane, sale del **28%**, ed è solo il prezzo: con i dividendi fa ancora di più. Chi comprava tutto il mercato italiano, senza scegliere niente, ha avuto più di Marco.\n\nUn 22% può essere un risultato ottimo o deludente. Dipende da quanto avresti avuto senza scegliere. In questa lezione vedi come si sceglie il termine di paragone, e come lo si sceglie comodo.",
      options=['Benissimo: in un anno normale le azioni rendono molto meno', "Bene: ha battuto l'inflazione di quell'anno di molti punti", "No: quell'anno le grandi aziende italiane fanno +28%, solo di prezzo"], ans=2, mossa='trappola'),
    P('Il paragone giusto', r'''
Un rendimento, da solo, non dice se è andata bene. Serve un **paragone**: il rendimento di tutto il mercato in cui hai scelto, cioè quello che avresti avuto senza scegliere. Si chiama anche benchmark.

Un paragone è onesto se è fatto della stessa stoffa:

• **stesso mercato**: azioni italiane con un indice italiano;
• **stesse dimensioni**: piccole aziende con un indice di piccole aziende;
• **stessa misura**: dividendi compresi, da tutte e due le parti;
• **stessa moneta**: quella in cui conti tu.

Poi si fa la differenza:

$$\text{scarto} = r - r_B$$

\(r\) = il tuo rendimento, \(r_B\) = il rendimento del paragone.

Marco: 22% contro più del 28%. Lo scarto è di oltre 6 punti sotto: è quanto gli sono costati, nel 2023, le scelte e i costi del suo fondo.''', mossa='perche'),
    P('È successo davvero: il mondo che è quasi tutto America', r'''
L'MSCI World è uno degli indici più usati come paragone, e tanti fondi lo copiano. Dentro ci sono più di 1.200 aziende dei paesi sviluppati. Ecco i pesi a fine novembre 2026:

| Paese | Peso |
|---|---|
| Stati Uniti | più del 70% |
| Giappone | meno del 6% |
| Regno Unito | meno del 4% |
| Tutti gli altri | meno del 20% |

Le prime dieci aziende, da sole, pesano più di un quarto dell'indice.

Non è un errore: l'indice è pesato per capitalizzazione, e le aziende americane sono le più grandi. Ma il nome inganna.

Chi lo compra pensando di avere «il mondo» ha soprattutto l'America. E chi lo usa come paragone per un fondo di azioni europee confronta due mercati diversi: in un anno buono per l'America sembrerà un disastro, in uno cattivo un campione.''', mossa='mondo', fonte='msci-world-2026'),
    P('Il rovescio: battere il paragone non basta', r'''
Hai battuto il paragone: allora hai scelto bene? Non per forza. Si può battere un indice prendendo più rischi, e in un anno buono sembra bravura.

Ivo, un amico di Nora, compra tre piccole aziende tecnologiche, molto più ballerine del mercato. Come paragone usa l'indice delle grandi aziende italiane.

| | Ivo | Indice |
|---|---|---|
| Primo anno | +30% | +20% |
| Secondo anno | −25% | −10% |
| In due anni | −2,5% | +8% |

Il primo anno sembrava un fuoriclasse. In due anni ha fatto peggio, e con notti più agitate.

Due errori in uno: un paragone di un'altra stoffa, grandi aziende contro piccole, e un giudizio dato dopo un anno solo. Per giudicare una scelta serve tempo, e un paragone che corra gli stessi rischi.''', mossa='rovescio'),
    BK('Paragone giusto, o sbagliato?', ['Giusto', 'Sbagliato'], [
      ('Un fondo di azioni italiane e il FTSE MIB con i dividendi', 0, 'Stesso mercato, stessa misura.'),
      ('Piccole aziende italiane e il FTSE MIB', 1, 'Il FTSE MIB è fatto di grandi aziende: le piccole vanno spesso per conto loro.'),
      ('Un fondo che incassa i dividendi e il FTSE MIB di prezzo', 1, "Il fondo ha i dividendi, l'indice no: parte avvantaggiato."),
      ("Un fondo di azioni europee e l'MSCI World", 1, "Più del 70% dell'MSCI World è americano."),
      ("Azioni americane contate in euro e l'S&P 500 in euro, con i dividendi", 0, 'Stesso mercato, stessa misura, stessa moneta.')]),
    N(r'''
Hai metà dei tuoi soldi in azioni italiane e metà in azioni americane. Quest'anno l'indice italiano, con i dividendi, ha fatto +10%; quello americano, in euro e con i dividendi, +4%.

Quanto ha fatto il paragone giusto per tutti i tuoi soldi, in percentuale?''', 7, '%',
      r'''
Il paragone ha gli stessi pesi del portafoglio: metà e metà.

$$0{,}5 \times 10\% + 0{,}5 \times 4\% = 7\%$$

Il paragone giusto ha fatto **7%**. Se tu hai fatto 8%, l'hai battuto di un punto, anche se hai fatto meno dell'indice italiano.''', tol=0),
    Q("Il documento di un fondo di piccole aziende italiane lo confronta con l'MSCI World. Che cosa ne pensi?",
      ["Va bene: l'MSCI World è il paragone più usato da tutti i fondi", 'È sbagliato: altro mercato e altre dimensioni; serve un indice di piccole aziende italiane', "Va bene, purché il fondo sia riuscito a fare meglio dell'indice"], 1,
      "Il paragone deve essere fatto della stessa stoffa del fondo: stesso mercato, stesse dimensioni. L'MSCI World è per più del 70% americano e fatto di grandi aziende. Battere un indice diverso non dice niente su quanto il gestore abbia scelto bene.",
      no=["È il più usato per le azioni del mondo. Per piccole aziende italiane è un altro mercato: più del 70% americano, e di grandi aziende.", None, "Batterlo non vuol dire niente se è il metro sbagliato: in un anno buono per le piccole italiane, chiunque le abbia batte l'MSCI World."]),
    Q("Marco, scegliendo da solo azioni italiane, in tre anni ha guadagnato il 30%. Nello stesso periodo il paragone giusto, con i dividendi, ha fatto il 42%. Un amico gli dice: «30% in tre anni è ottimo, continua così». Che cosa ne ricava Marco?",
      ['Che ha ragione: il 30% è molto più di quanto rende un conto deposito', 'Che le sue scelte gli sono costate 12 punti: deve chiedersi se gli conviene scegliere da solo', 'Che deve vendere subito le azioni che sono andate peggio delle altre'], 1,
      "Il 30% è un buon risultato in assoluto. Ma il paragone giusto dice che, comprando tutto il mercato con un fondo che costa poco, avrebbe avuto 12 punti in più, e meno lavoro. Tre anni possono essere sfortuna; se il divario resta, la risposta è chiara.",
      no=["Il conto deposito non rischia niente: il confronto giusto è con il mercato in cui Marco ha scelto, che ha corso gli stessi rischi.", None, "Il paragone dice come sono andate le scelte, non che cosa fare di ogni azione. Per decidere su un'azione si guardano il suo valore e il suo prezzo."], mossa='decisione'),
  ], "Un rendimento da solo non dice se è andata bene: serve un paragone, il benchmark, fatto della stessa stoffa: stesso mercato, stesse dimensioni, dividendi da tutte e due le parti, stessa moneta. Il tuo rendimento meno il suo dice quanto hanno valso le scelte. Attenzione ai paragoni comodi e ai nomi: l'MSCI World è per più del 70% americano. E battere il paragone prendendo più rischi non è bravura: un anno solo non basta per giudicare.",
     idea="Per sapere se è andata bene, basta guardare quanto ho guadagnato."),

  # ---------------------------------------------------------------------------------------------------
  LF('az-8-05', '365', 'Un anno da socia', 10, [
    G("È passato un anno da quando Nora ha comprato Velonda. Dividendo compreso, Velonda ha reso il 4,6%. Il suo paragone giusto, l'indice delle piccole aziende italiane con i dividendi, il 14%. I conti di Velonda sono andati come Nora si aspettava. Che cosa le dice quel divario?",
      "Un anno è poco: nel breve i prezzi si muovono per mille motivi, e molti non hanno niente a che fare con l'azienda. Se i conti di Velonda vanno come previsto e il prezzo è rimasto quasi fermo, oggi Velonda costa meno, rispetto ai suoi utili, di quando Nora l'ha scelta.\n\nIl confronto con l'indice è utile: dice quanto hanno valso le scelte. Ma da solo non dice che cosa fare. In questa lezione Nora misura il suo anno, e decide.",
      options=["Poco, da solo: un anno di prezzi non dice se la scelta era giusta; conta il perché", "Che ha sbagliato: un'azione che fa peggio del suo mercato va venduta", 'Che la colpa è delle commissioni e delle imposte che ha pagato'], ans=0, mossa='trappola'),
    P('Tre numeri per lo stesso anno', r'''
Un anno fa Nora ha comprato 250 azioni di Velonda, un'azienda italiana di bici inventata per questo corso. Ha speso 3.017 €, commissione compresa. Un'azione Velonda valeva 12 €; oggi ne vale 12,10. Nell'anno ha pagato un dividendo di 0,45 € per azione.

Per lo stesso anno ci sono tre numeri:

| Che cosa misura | Quanto |
|---|---|
| Il prezzo | +0,8% |
| Velonda, dividendo compreso | +4,6% |
| Quello che è rimasto a Nora | +3,0% |

Il secondo si confronta con l'indice: tutti e due contano i dividendi, nessuno dei due paga costi o imposte. Il terzo è il conto di Nora:

$$\frac{3.025 + 83{,}25 - 3.017}{3.017} = 3{,}0\%$$

3.025 € sono le azioni oggi, 83,25 € il dividendo tolto il 26%. Il punto e mezzo che manca sono i 17 € dell'acquisto e i 29,25 € di imposte.''', mossa='perche'),
    P('È successo davvero: il peggior anno di Buffett', r'''
Warren Buffett guida Berkshire Hathaway dal 1965, ed è uno degli investitori più famosi del mondo.

Nel 1999 l'azione Berkshire perde il 19,9%. L'S&P 500, con i dividendi, guadagna il 21%: **40 punti** di differenza. È l'anno delle aziende di internet, che Buffett non compra: dice di non saper capire quali dureranno. A dicembre il settimanale Barron's si chiede che cosa gli sia successo, e se abbia perso il tocco.

Poi la bolla scoppia. Nel 2000 l'S&P 500 perde il 9,1%, Berkshire guadagna il 26,6%. Nel 2001 e nel 2002 l'indice scende ancora, e ogni anno Berkshire fa meglio.

Chi alla fine del 1999 aveva venduto Berkshire per comprare quello che era salito di più, aveva comprato pochi mesi prima del crollo.

Un anno sotto l'indice non dice se una scelta era sbagliata. A volte dice solo che il mercato, per un po', guarda altrove.''', mossa='mondo', fonte='berkshire-1999'),
    P('Il rovescio: a volte il prezzo ha ragione', r'''
Non sempre il prezzo sbaglia e tu hai ragione. A volte il prezzo vede prima di te.

Ipotesi: nello stesso anno Nordciclo, il concorrente più grande di Velonda, perde il 15%, mentre il suo indice fa +14%. Ma qui i conti dicono altro. L'utile è sceso da 21 a 12 milioni, i debiti sono saliti, e per pagare gli stessi 15 milioni di dividendi Nordciclo dovrebbe dare più di quanto guadagna.

La differenza con Velonda non sta nel numero. Sta nel perché.

• Il prezzo è rimasto indietro, ma l'azienda va come previsto: costa meno di prima. Non è un motivo per vendere.
• Il prezzo è sceso perché l'azienda va peggio: le ragioni per cui l'avevi comprata non ci sono più. Qui i conti vanno rifatti.

Il confronto con l'indice fa la domanda. La risposta sta nei conti dell'azienda.''', mossa='rovescio'),
    BK('Motivo per ripensarci?', ['Ripensaci', 'Non basta'], [
      ('Un anno 9 punti sotto il suo indice', 1, 'Da solo dice poco: guarda il perché.'),
      ("L'utile scende da due anni e i debiti salgono", 0, "È cambiata l'azienda: le ragioni dell'acquisto vanno rifatte."),
      ('Il prezzo è fermo e gli utili crescono come previsto', 1, 'Costa meno rispetto agli utili: semmai è più interessante di prima.'),
      ('Il prezzo è salito sopra il valore che avevi stimato', 0, 'Non c\'è più margine: ha senso chiedersi se tenerla.'),
      ("Un'altra azione quest'anno è salita del 40%", 1, "Il passato di un'altra azione non dice niente sul futuro di questa.")]),
    N(r'''
Hai comprato 100 azioni a 20 €, pagando 10 € di commissione. Dopo un anno valgono 20,60 € l'una. Nell'anno l'azione ha pagato un dividendo di 1 €, su cui hai pagato il 26% di imposte.

Quanto hai guadagnato in tutto, in euro, se non vendi?''', 124, '€',
      r'''
Hai speso:

$$100 \times 20 + 10 = 2.010 \text{ €}$$

Oggi hai azioni per 2.060 € e un dividendo netto di 74 €:

$$100 \times 1 \times (1 - 0{,}26) = 74 \text{ €}$$

$$2.060 + 74 - 2.010 = 124 \text{ €}$$

**124 €**, cioè il 6,2% di quello che hai speso. L'azione, misurata come un indice, ha reso l'8%: 3% di prezzo e 5% di dividendo. Il resto sono la commissione e le imposte.''', tol=0),
    Q("Per sapere se Velonda ha fatto meglio o peggio del suo mercato, quale dei tre numeri del suo anno Nora deve confrontare con l'indice?",
      ['Il +0,8% del prezzo', 'Il +4,6% con il dividendo', 'Il +3,0% che le è rimasto'], 1,
      "L'indice conta i dividendi e non paga costi né imposte: si confronta con il rendimento di Velonda misurato allo stesso modo, il 4,6%. Il 3% risponde a un'altra domanda: quanto è rimasto a lei.",
      no=["Il prezzo da solo lascia fuori il dividendo, che l'indice invece conta: confronteresti due misure diverse.", None, "È il numero vero per lei, ma dentro ci sono le sue commissioni e le sue imposte, che l'indice non paga."]),
    Q("Nora rifà i conti. L'utile di Velonda è cresciuto del 5%, come previsto, e il dividendo è confermato. Il P/E, il prezzo diviso l'utile per azione, è sceso da 16 a 15,4. L'indice ha fatto 14%, Velonda 4,6%, e un fondo su quell'indice adesso le sembra più sicuro. Che cosa fa?",
      ["Vende Velonda e compra il fondo: quest'anno ha fatto 9 punti di più", "Tiene Velonda: l'azienda va come previsto, e rispetto agli utili oggi costa meno", 'Vende metà delle azioni, e aspetta di vedere come va il prossimo anno'], 1,
      "Le ragioni per cui Nora ha scelto Velonda ci sono ancora, e rispetto agli utili il prezzo è più basso di un anno fa. Vendere adesso vorrebbe dire comprare quello che è già salito, pagando commissioni e, sui guadagni, imposte. Il fondo può sceglierlo se non vuole più scegliere aziende: ma per quel motivo, non per il 14% di quest'anno.",
      no=["Il 14% è passato: non dice quale dei due renderà di più da qui in avanti. E Velonda, rispetto agli utili, oggi costa meno.", None, "Dividere a metà non risponde alla domanda: le ragioni per tenerla ci sono o no? Se ci sono, la tiene; se no, la vende tutta."], mossa='decisione'),
  ], "Per misurare un anno servono tre numeri: il prezzo, il rendimento con il dividendo e quello che ti resta dopo costi e imposte. Con l'indice si confronta il secondo, misurato allo stesso modo. Ma un anno sotto l'indice non dice che la scelta era sbagliata: nel 1999 Berkshire Hathaway fece 40 punti meno dell'S&P 500, e nei tre anni dopo meglio ogni anno. Conta il perché: se l'azienda va come previsto e costa meno, non è un motivo per vendere; se i conti peggiorano, le ragioni vanno rifatte.",
     idea="Se un'azione ha fatto peggio del suo indice, è stata un errore: va venduta."),
]
