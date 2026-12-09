# Capitolo 1 di «Azioni», parte 2: come nascono le azioni e dove si scambiano. Standard di dev/SCRITTURA.md.
from lezioni_lib import Q, P, F, G, BK, OR, N, LF

LEZIONI = [
  # ---------------------------------------------------------------------------------------------------
  LF('az-1-04', 'IPO', "Come un'azienda arriva in Borsa", 9, [
    G("Dodici anni fa Velonda si è quotata in Borsa. Al pubblico sono state vendute 8 milioni di azioni a 8 € l'una: 64 milioni di euro in tutto. Quanti di quei milioni sono entrati nelle casse di Velonda?",
      "Dipende da **chi vende**.\n\n5 milioni di azioni erano **nuove**, create da Velonda per l'occasione: quei 40 milioni sono entrati in azienda. Le altre 3 milioni erano azioni **della famiglia Rinaldi**, che esistevano già: quei 24 milioni sono andati alla famiglia.\n\nIn una quotazione le due cose succedono quasi sempre insieme. Sapere in che proporzione è la prima cosa da guardare.",
      options=['Tutti e 64', '40', 'Nessuno'], ans=1, mossa='trappola'),
    P('Perché quotarsi', r'''
Dodici anni fa Velonda era tutta della famiglia Rinaldi. La fabbrica lavorava a pieno ritmo, le bici elettriche stavano per esplodere, e per produrle serviva uno stabilimento nuovo: 40 milioni.

Le strade erano tre: un prestito, con interessi e scadenza; un nuovo socio privato; oppure la Borsa.

**Quotarsi** vuol dire vendere le proprie azioni al pubblico per la prima volta. Da quel giorno chiunque può comprarle e venderle.

Che cosa si guadagna:

• soldi che non hanno scadenza e non pagano interessi
• un prezzo ogni giorno: i soci possono vendere quando vogliono
• azioni da usare per comprare altre aziende, e più notorietà

Che cosa costa:

• una fetta della proprietà, e degli utili futuri, per sempre
• l'obbligo di pubblicare i conti e ogni notizia importante
• le banche e i consulenti da pagare
• il giudizio del mercato, tutti i giorni'''),
    P('Azioni nuove e azioni vecchie', r'''
In una quotazione si possono vendere due tipi di azioni, e i soldi prendono due strade diverse.

• **Azioni nuove**: le crea l'azienda. I soldi entrano **in azienda**.
• **Azioni che esistono già**: le vendono i vecchi soci. I soldi vanno **a loro**.

Velonda aveva 15 milioni di azioni, tutte della famiglia.

[fig]

| Azioni | Quante | A 8 € | A chi |
|---|---|---|---|
| Nuove | 5 milioni | 40 milioni | Velonda |
| Vecchie | 3 milioni | 24 milioni | Famiglia |

Dopo: 20 milioni di azioni. La famiglia ne ha 12, il **60%**: ha incassato 24 milioni e comanda ancora. Velonda ha i 40 milioni per lo stabilimento. Il pubblico ha il 40% dell'azienda.

Tutti hanno avuto qualcosa. Ma solo una parte dei soldi è andata a far crescere Velonda.''',
      fig=F([('Prima', '15 milioni', [(15, 'Famiglia', 'pesca', '15')]), ('Dopo', '20 milioni', [(12, 'Famiglia', 'pesca', '12'), (8, 'Pubblico', 'az', '8')])],
            cap='Le azioni di Velonda prima e dopo la quotazione (milioni).'), mossa='perche'),
    P('Chi decide il prezzo', r'''
Prima della quotazione un prezzo di Borsa non esiste. Va costruito.

L'azienda sceglie alcune **banche** che la accompagnano. Insieme scrivono il **prospetto**: un documento con i conti, i rischi e l'uso che si farà dei soldi. Deve approvarlo l'autorità che vigila sui mercati: in Italia, la Consob.

Poi le banche presentano l'azienda ai grandi investitori e raccolgono i loro ordini: quante azioni comprerebbero, e a che prezzo. Da quegli ordini esce il **prezzo di collocamento**. Per Velonda furono 8 €.

Dal primo giorno di scambi il prezzo lo fa il mercato, e può staccarsi subito da quello di collocamento, in su o in giù.

Nota chi fissa il prezzo di partenza: l'azienda che vende e le banche che lei paga. Chi compra può solo decidere se accettarlo.'''),
    OR('Metti in ordine i passi di una quotazione', ["L'azienda sceglie le banche che la accompagnano", "Scrive il prospetto, e l'autorità lo approva", 'Le banche raccolgono gli ordini dei grandi investitori', 'Si fissa il prezzo di collocamento', 'Primo giorno di scambi in Borsa'],
       after='Fino al quarto passo il prezzo lo decide chi vende. Dal quinto, il mercato.'),
    P('È successo davvero: Facebook, maggio 2012', r'''
Il 17 maggio 2012 Facebook fissa il prezzo della sua quotazione: 38 dollari per azione. Vende 421 milioni di azioni e raccoglie 16 miliardi di dollari. Fino a quel momento nessuna azienda tecnologica ne aveva raccolti tanti.

Ma solo 180 milioni di azioni erano nuove. A Facebook sono andati meno di 7 miliardi. Le altre 241 milioni le vendevano i soci di prima: a loro sono andati più di 9 miliardi.

Poi c'è il prezzo. Il primo giorno l'azione chiude a 38,23 dollari. A settembre 2012 ne vale meno di 18: chi aveva comprato alla quotazione ha perso più di metà in quattro mesi. È tornata a 38 dollari solo nell'agosto 2013.

Facebook era, ed è rimasta, una grande azienda. Ma chi vendeva conosceva i conti meglio di chi comprava, e aveva scelto lui il giorno e il prezzo.''', mossa='mondo', fonte='facebook-quotazione-2012'),
    P('Il rovescio: chi vende ne sa più di te', r'''
«Un'azienda si quota per raccogliere soldi e crescere.» Spesso è vero. Ma una quotazione può servire soprattutto a un'altra cosa: far **uscire i vecchi soci**.

Loro conoscono l'azienda da dentro, e scelgono quando vendere: di solito dopo un anno ottimo, quando il mercato è generoso. Non è una colpa. È un motivo per leggere il prospetto con tre domande.

**1. Quante azioni sono nuove?** Se quasi tutte le azioni in vendita sono dei vecchi soci, l'azienda non riceve quasi niente.

**2. A che cosa servono i soldi?** Una fabbrica nuova è una cosa, ripagare i debiti verso chi vende è un'altra.

**3. Chi vende resta dentro?** Se i fondatori tengono la maggior parte delle azioni e si impegnano a non venderle per un periodo, rischiano insieme a te.

Il prezzo di collocamento non è un prezzo di favore. È il prezzo a cui chi conosce meglio l'azienda ha accettato di vendere.''', mossa='rovescio'),
    BK('Leggendo un prospetto: rassicura, o fa pensare?', ['Rassicura', 'Fa pensare'], [
      ('Le azioni in vendita sono quasi tutte nuove, e i soldi servono per una fabbrica', 0, "I soldi entrano in azienda e hanno una destinazione che la fa crescere."),
      ('Nove azioni in vendita su dieci sono dei vecchi soci', 1, "Quasi tutto l'incasso va a chi esce, non all'azienda."),
      ('I fondatori si impegnano a non vendere altre azioni per un anno', 0, 'Restano dentro: se il prezzo scende, perdono anche loro.'),
      ('I soldi raccolti servono a ripagare un prestito fatto dai soci che vendono', 1, 'È un altro modo di far uscire soldi verso i vecchi soci.'),
      ("L'azienda si quota subito dopo l'anno migliore della sua storia", 1, 'Chi vende sceglie il momento. Un anno record può non ripetersi.')],
      after='Nessuna di queste frasi basta da sola. Ma tutte rispondono alla stessa domanda: a chi serve questa quotazione?'),
    N(r'''
Un'azienda ha 30 milioni di azioni, tutte dei fondatori. Si quota a 10 € per azione: emette 10 milioni di azioni nuove, e i fondatori vendono 6 milioni delle loro.

Quanti milioni di euro entrano nelle casse dell'azienda?''', 100, 'mln €',
      r'''
In azienda entrano solo i soldi delle azioni **nuove**.

$$10 \text{ milioni} \times 10 \text{ €} = 100 \text{ milioni di euro}$$

Le altre 6 milioni di azioni le vendono i fondatori: quei 60 milioni vanno a loro. In tutto il pubblico paga 160 milioni, ma l'azienda ne riceve **100**.'''),
    Q('Stessa quotazione: 30 milioni di azioni dei fondatori, 10 milioni di azioni nuove, e i fondatori ne vendono 6 milioni delle loro. Quale quota dell\'azienda resta ai fondatori?',
      ["L'80%", 'Il 60%', 'Il 75%'], 1,
      r"Ai fondatori restano \(30 - 6 = 24\) milioni di azioni. Le azioni in tutto sono diventate \(30 + 10 = 40\) milioni. \(\dfrac{24}{40} = 60\%\). La loro quota scende per due motivi insieme: hanno venduto, e la torta ha più fette.",
      no=['Hai tolto le 6 milioni vendute ma hai diviso per le 30 milioni di prima. Dopo la quotazione le azioni sono 40 milioni.', None, 'Hai contato le azioni nuove, ma non le 6 milioni che i fondatori hanno venduto: gliene restano 24, non 30.']),
    Q("Un'azienda sana potrebbe farsi prestare 40 milioni da una banca. Sceglie invece di quotarsi. Qual è il motivo che regge?",
      ['Le azioni costano meno di un prestito: non si pagano interessi', 'I soldi dei soci non vanno mai restituiti, anche se in cambio si divide la proprietà per sempre', 'In Borsa il prezzo delle azioni sale'], 1,
      "Un prestito va restituito a una data, qualunque cosa succeda. I soldi raccolti vendendo azioni restano in azienda per sempre: se un anno va male, nessuno può chiederli indietro. Il prezzo è un altro: i nuovi soci avranno per sempre la loro parte di utili e di voti.",
      no=["Niente interessi, ma i nuovi soci avranno per sempre una fetta degli utili. Se l'azienda cresce, nel tempo costa molto più di un prestito.", None, "Il prezzo può anche scendere. E comunque, dopo la quotazione, chi compra e chi vende sono investitori tra loro: all'azienda non arriva niente."]),
    Q("Leggi il prospetto di una quotazione. Si vendono 50 milioni di azioni: 45 milioni dai soci attuali, 5 milioni nuove. Che cosa stai comprando, soprattutto?",
      ["Una fetta di un'azienda che raccoglie soldi per crescere", "Azioni che i soci attuali hanno scelto di vendere adesso: nove euro su dieci vanno a loro", 'Azioni garantite dalle banche che seguono la quotazione'], 1,
      "Su 50 milioni di azioni, 45 sono dei vecchi soci: il 90% dell'incasso va a loro, e all'azienda solo il 10%. Non vuol dire che sia un cattivo affare. Vuol dire che la domanda giusta è: perché chi la conosce meglio vende proprio ora, e a questo prezzo?",
      no=["All'azienda va solo un decimo dell'incasso: i soldi delle 5 milioni di azioni nuove. Il resto finisce ai soci che vendono.", None, 'Le banche organizzano la vendita e ne fissano il prezzo, ma non garantiscono niente a chi compra: se il prezzo scende, la perdita è tua.'], mossa='decisione'),
  ], "Quotarsi vuol dire vendere azioni al pubblico per la prima volta. I soldi delle azioni nuove entrano in azienda; quelli delle azioni già esistenti vanno ai vecchi soci che le vendono. Il prezzo di collocamento lo fissa chi vende, con le sue banche. Nel prospetto guarda tre cose: quante azioni sono nuove, a che cosa servono i soldi, se chi vende resta dentro.",
     idea="Quando un'azienda si quota, i soldi di chi compra le azioni entrano tutti nelle sue casse."),

  # ---------------------------------------------------------------------------------------------------
  LF('az-1-05', '1°·2°', 'A chi vanno i tuoi soldi', 8, [
    G("Oggi Nora compra in Borsa 250 azioni Velonda a 12 € l'una. A chi vanno i suoi 3.000 €?",
      "Vanno a chi quelle 250 azioni le aveva già, e oggi ha deciso di venderle. Forse un altro risparmiatore, forse un fondo. A Velonda non arriva niente.\n\nVelonda ha incassato una volta sola, quando quelle azioni sono nate. Da allora passano di mano in mano tra investitori. In questa lezione vedi perché all'azienda il prezzo importa lo stesso, e molto.",
      options=['A Velonda, che li userà per crescere', 'A chi le ha venduto le azioni', 'Alla Borsa, che a fine anno li gira a Velonda'], ans=1, mossa='trappola'),
    P('Due mercati, non uno', r'''
Le azioni si comprano in due posti diversi.

Nel **mercato primario** l'azienda vende azioni **nuove** e incassa. Succede poche volte nella vita di un'azienda: alla quotazione, e quando decide di raccogliere altri soldi.

Nel **mercato secondario** gli investitori si scambiano azioni che **esistono già**. L'azienda guarda, e non incassa niente.

| | Primario | Secondario |
|---|---|---|
| Azioni | Nuove | Esistenti |
| Vende | L'azienda | Un socio |
| Incassa | L'azienda | Un socio |
| Quando | Poche volte | Ogni giorno |

La Borsa che vedi nei telegiornali è quasi tutta mercato secondario. Quando senti che un'azione è salita del 5%, nessun euro in più è entrato nell'azienda.'''),
    P('Allora perché a Velonda importa del prezzo?', r'''
Per tre motivi.

**1. Il prezzo di oggi decide quanto costeranno i soldi di domani.** Metti che Velonda voglia raccogliere 36 milioni vendendo azioni nuove:

| Prezzo | Azioni | Ai nuovi soci |
|---|---|---|
| 12 € | 3 milioni | 13% |
| 6 € | 6 milioni | 23% |

Stessi soldi. Ma con il prezzo a metà, i vecchi soci devono cedere quasi il doppio dell'azienda.

**2. Senza un posto dove rivendere, nessuno comprerebbe.** Chi ha comprato alla quotazione l'ha fatto sapendo di poter vendere il giorno dopo. Il mercato secondario è ciò che rende possibile il primario.

**3. Il prezzo è una pagella.** Dice ogni giorno che cosa pensano gli investitori di chi guida l'azienda. E spesso una parte della paga dei dirigenti dipende da quel numero.''', mossa='perche'),
    P('Quando la torta ha più fette', r'''
Un'azienda già quotata può vendere altre azioni nuove: è un **aumento di capitale**.

Ipotesi: Velonda emette 4 milioni di azioni nuove. Le azioni passano da 20 a 24 milioni. Nora ha sempre le sue 250:

$$\frac{250}{20.000.000} = 0{,}00125\%$$

$$\frac{250}{24.000.000} = 0{,}00104\%$$

La sua fetta si è ristretta di un sesto senza che lei abbia fatto niente. Si chiama **diluizione**.

Per questo i vecchi soci hanno la precedenza: è il **diritto di opzione**. Qui una azione nuova ogni cinque possedute. Nora può comprarne 50: con 300 azioni su 24 milioni torna esattamente allo 0,00125%.

Esiste anche una via più rapida, il **collocamento privato**: le azioni nuove si vendono a pochi grandi investitori. Si fa in pochi giorni, ma tutti gli altri soci si diluiscono.'''),
    P('È successo davvero: GameStop, 2021', r'''
GameStop è una catena americana di negozi di videogiochi. Il 4 gennaio 2021 una sua azione chiude a 17,25 dollari.

Nelle settimane dopo, migliaia di piccoli investitori che si parlano in rete cominciano a comprarla. Il 27 gennaio l'azione chiude a 347,51 dollari: venti volte tanto.

Di tutti i soldi spesi in quei giorni, a GameStop non arriva un centesimo. Sono scambi tra investitori: mercato secondario.

Poi l'azienda usa il prezzo. Ad aprile vende 3,5 milioni di azioni nuove e incassa 551 milioni di dollari. A giugno altre 5 milioni, per 1.126 milioni.

Fai il conto: 8,5 milioni di azioni per quasi 1,7 miliardi. Al prezzo di inizio gennaio, per la stessa cifra ne sarebbero servite più di 90 milioni.

Il prezzo del mercato secondario non dà soldi all'azienda. Decide quanto le costa andarli a prendere.''', mossa='mondo', fonte='gamestop-2021'),
    P('Il rovescio: più fette, fetta più piccola. E allora?', r'''
Diluizione suona come una perdita. Non sempre lo è.

Dopo un aumento di capitale la tua fetta è più stretta, ma la torta è più grande: in azienda sono entrati soldi nuovi. Conta **il valore della fetta**, non la sua larghezza.

Tutto dipende da che cosa comprano quei soldi.

• Se finanziano un progetto che rende più di quanto i soci chiedono, ogni azione vale di più di prima, anche se è una parte più piccola del totale.
• Se servono a coprire le perdite, ogni azione vale meno: più fette, e torta che non cresce.

C'è poi un segnale da leggere. Chi guida un'azienda vende azioni nuove più volentieri quando pensa che il prezzo sia alto. GameStop l'ha fatto a più di 150 e a più di 200 dollari per azione, non a 17.

Davanti a un aumento di capitale la domanda è sempre la stessa: che cosa faranno con i miei soldi?''', mossa='rovescio'),
    BK('Chi incassa?', ["L'azienda", 'Un altro investitore'], [
      ('Nora compra 250 azioni Velonda dalla app della sua banca', 1, 'Mercato secondario: le compra da chi le aveva già.'),
      ('Velonda si quota e vende 5 milioni di azioni nuove', 0, "Mercato primario: azioni nuove, soldi all'azienda."),
      ('Un fondo vende un milione di azioni Velonda a un altro fondo', 1, 'Uno scambio tra investitori: Velonda non c\'entra.'),
      ('Aumento di capitale: Nora compra le 50 azioni nuove che le spettano', 0, 'Sono azioni nuove: i suoi soldi entrano in Velonda.'),
      ('La famiglia Rinaldi vende in Borsa mezzo milione delle sue azioni', 1, 'Azioni che esistono già: incassa la famiglia, come un qualunque socio che vende.'),
      ('Velonda vende azioni nuove a tre grandi fondi, in pochi giorni', 0, 'È un collocamento privato: azioni nuove, soldi all\'azienda.')],
      after="La domanda da farsi è una sola: quelle azioni esistevano già? Se sì, l'azienda non incassa."),
    N(r'''
Un'azienda ha 10 milioni di azioni. Decide un aumento di capitale: 2,5 milioni di azioni nuove, offerte prima ai vecchi soci in proporzione a quelle che hanno.

Tu hai 1.000 azioni. Quante azioni nuove devi comprare per tenere la stessa quota di prima?''', 250, '',
      r'''
Le azioni nuove sono un quarto di quelle esistenti:

$$\frac{2{,}5}{10} = \frac{1}{4}$$

Una azione nuova ogni quattro possedute. Con 1.000 azioni ne puoi comprare **250**.

Controllo: prima avevi \(\dfrac{1.000}{10.000.000} = 0{,}01\%\). Dopo, \(\dfrac{1.250}{12.500.000} = 0{,}01\%\). La fetta è la stessa.''', tol=0),
    Q("In un mese il prezzo delle azioni di un'azienda raddoppia. L'azienda non ha venduto azioni nuove. Quanti soldi in più ha in cassa grazie a quel rialzo?",
      ['Il doppio di prima', 'Nessuno: i soldi sono passati da un investitore all\'altro', 'Dipende da quante azioni sono state scambiate'], 1,
      "Il rialzo è avvenuto nel mercato secondario: chi comprava ha pagato chi vendeva. In cassa all'azienda non è entrato niente. Il prezzo più alto le servirà solo se e quando deciderà di vendere azioni nuove.",
      no=['A raddoppiare è il valore delle azioni in mano ai soci, non la cassa. L\'azienda incassa solo quando vende azioni nuove.', None, "Che si scambino mille azioni o un milione, i soldi vanno sempre da chi compra a chi vende. Nessuno dei due è l'azienda."]),
    Q("Un'azienda deve raccogliere 60 milioni vendendo azioni nuove. Per i soci di oggi è meglio che lo faccia con l'azione a 20 € o a 10 €?",
      ['A 10 €: le azioni nuove costano meno', 'A 20 €: bastano 3 milioni di azioni nuove invece di 6, e la loro fetta si restringe meno', 'È uguale: sono sempre 60 milioni'], 1,
      r"A 20 € servono \(\dfrac{60}{20} = 3\) milioni di azioni nuove. A 10 € ne servono 6 milioni. I soldi raccolti sono gli stessi, ma nel secondo caso i vecchi soci cedono il doppio delle fette. Per questo a un'azienda che vuole raccogliere soldi conviene un prezzo alto.",
      no=['Costano meno a chi le compra. Ma tu sei già socio: per raccogliere la stessa cifra l\'azienda deve creare il doppio delle azioni, e la tua fetta si restringe di più.', None, "I milioni sono gli stessi, le azioni create no: 3 milioni oppure 6. È lì che cambia la fetta dei soci di oggi."]),
    Q("Velonda annuncia un aumento di capitale da 36 milioni per costruire una fabbrica di batterie. Secondo l'azienda renderà il 12% l'anno. Nora, da socia, per Velonda chiede il 9%. Come le conviene ragionare?",
      ['Vendere: un aumento di capitale restringe sempre la sua fetta', 'Guardare che cosa comprano quei soldi: se rendono davvero più del 9%, ogni sua azione vale di più', 'Comprare altre azioni in Borsa, per compensare la diluizione'], 1,
      "La fetta di Nora si restringe solo se non usa il suo diritto di opzione. La domanda vera è un'altra: i 36 milioni renderanno più di quanto i soci chiedono? Se la fabbrica rende il 12% e Nora si accontenta del 9%, l'aumento crea valore. Il suo lavoro è capire se quel 12% è credibile.",
      no=['La fetta si restringe solo per chi non compra le azioni nuove che gli spettano. E una fetta più stretta di una torta più grande può valere di più.', None, "Comprando in Borsa darebbe i soldi a un altro investitore, non a Velonda. Per non diluirsi ha già il diritto di opzione."], mossa='decisione'),
  ], "Nel mercato primario l'azienda vende azioni nuove e incassa: alla quotazione, con un aumento di capitale, con un collocamento privato. Nel secondario gli investitori si scambiano azioni che esistono già, e l'azienda non incassa niente. Ma il prezzo del secondario decide quante azioni serviranno per raccogliere soldi domani. Un aumento di capitale restringe la fetta di chi non partecipa: conta che cosa comprano quei soldi.",
     idea="Chi compra azioni in Borsa dà i suoi soldi all'azienda e la aiuta a crescere."),

  # ---------------------------------------------------------------------------------------------------
  LF('az-1-06', 'fuori', 'Le aziende che in Borsa non ci sono', 8, [
    G("Ferrero, l'azienda della Nutella, incassa più di 18 miliardi di euro l'anno. Dove si comprano le sue azioni?",
      "Ferrero non è quotata: appartiene alla famiglia che l'ha fondata, e non ha mai venduto azioni al pubblico.\n\nEssere in Borsa è una **scelta**, non una misura di grandezza. La grande maggioranza delle aziende del mondo non è quotata, e tra loro ci sono dei giganti.",
      options=['Alla Borsa di Milano', 'In una Borsa estera', 'Da nessuna parte: non è quotata'], ans=2, mossa='trappola'),
    P('Azioni senza Borsa', r'''
Anche un'azienda non quotata ha soci, con gli stessi diritti di base: voto, dividendi quando vengono decisi, la propria parte se si chiude.

Quello che manca è il **mercato**. E cambiano tre cose.

**Non c'è un prezzo ogni giorno.** Quanto vale l'azienda si scopre solo quando qualcuno ne compra o ne vende una parte. Possono passare anni.

**Vendere è difficile.** Il compratore devi trovarlo tu. E spesso gli altri soci hanno la precedenza, oppure devono dare il loro consenso.

**Si sa di meno.** I conti si depositano una volta l'anno. Niente obbligo di raccontare subito al pubblico ogni notizia importante.

Velonda, prima della quotazione, era così: 15 milioni di azioni, tutte della famiglia Rinaldi. Per diventarne socio dovevi convincere un Rinaldi a venderti le sue.'''),
    P('Perché restare fuori', r'''
Quotarsi è uno scambio: si ricevono soldi e un mercato per le proprie azioni, si cedono riservatezza e una parte del comando.

• **Soldi nuovi.** Quotata: dal pubblico. Non quotata: da banche e soci.
• **Comando.** Quotata: da dividere. Non quotata: resta in casa.
• **Conti.** Quotata: pubblici, e spesso. Non quotata: una volta l'anno.
• **Vendere le azioni.** Quotata: in un minuto. Non quotata: bisogna trovare qualcuno.

Chi sta dall'altra parte dello scambio non sempre ci guadagna. Un'azienda che fa utili e si finanzia da sola **non ha bisogno** dei soldi del pubblico. E i suoi soci possono non avere nessuna voglia di spiegare ogni tre mesi le loro scelte, o di rischiare che un concorrente compri le azioni in Borsa.

Per questo tante aziende di famiglia, anche enormi, restano fuori. Non è un segno di debolezza. È il segno che quello scambio a loro non conviene.''', mossa='perche'),
    P('È successo davvero: 18 miliardi senza Borsa', r'''
Ferrero nasce ad Alba, in Piemonte, ed è ancora controllata dalla famiglia Ferrero attraverso una società di famiglia.

Nell'anno chiuso il 31 agosto 2024 ha incassato **18,4 miliardi di euro**, l'8,9% in più dell'anno prima. Aveva 47.517 dipendenti e 37 stabilimenti nel mondo.

Per avere un termine di paragone: Velonda, che è quotata, incassa 300 milioni. Ferrero circa sessanta volte tanto.

Eppure nessuno può comprare un'azione Ferrero in Borsa, e sui giornali non trovi il suo prezzo. Non perché valga poco: perché nessuno, fuori dalla famiglia, la può comprare o vendere.

Chi vuole investire nel cioccolato deve cercare tra le aziende quotate. Sono solo una parte di quelle che esistono, e non sempre la più grande.''', mossa='mondo', fonte='ferrero-non-quotata'),
    P('Chi compra le aziende non quotate', r'''
Se non c'è una Borsa, chi diventa socio?

• **I fondatori e le loro famiglie**, che tengono le azioni per generazioni.
• **I dipendenti**, a volte, come parte della paga.
• **Fondi specializzati.** Raccolgono soldi da grandi investitori e comprano quote di aziende non quotate: giovani e ancora in perdita (**venture capital**), oppure mature (**private equity**). Tengono le quote per anni, poi cercano di rivenderle o di portare l'azienda in Borsa.

Il prezzo nasce da una trattativa. Quando leggi che una società non quotata «vale un miliardo», spesso vuol dire soltanto che un fondo ne ha comprato una piccola parte a quel prezzo.

Un risparmiatore con 3.000 € di solito non ha accesso a queste operazioni. Questi fondi li ritrovi nella materia «Altri investimenti».'''),
    P('Il rovescio: un prezzo che nessuno mette alla prova', r'''
Non quotata non vuol dire piccola, e non vuol dire peggiore. Ma attenzione a non rovesciare troppo: non vuol dire nemmeno più solida.

In Borsa, se un prezzo è troppo alto, ogni giorno qualcuno può vendere e farlo scendere. Fuori dalla Borsa questo controllo non c'è. Il valore di una società può restare scritto su un foglio per anni, deciso da un solo compratore per una piccola quota, senza che nessuno lo metta alla prova.

Poi c'è l'uscita. Un'azione quotata la vendi in un minuto, al prezzo che vedi. Una quota non quotata la vendi **quando trovi qualcuno**: possono servire mesi, e chi compra chiede uno sconto proprio perché sa che poi faticherà a rivenderla.

Chi investe in un'azienda non quotata deve farsi due domande in più: chi ha deciso questo prezzo? E da dove esco, se mi servono i soldi?''', mossa='rovescio'),
    BK('Di quale azienda si parla?', ['Quotata', 'Non quotata'], [
      ('Vedi il suo prezzo cambiare ogni giorno', 0, 'È il mercato secondario a dare un prezzo ogni giorno.'),
      ('Per vendere la tua parte devi trovarti da solo un compratore', 1, 'Senza una Borsa non c\'è nessuno pronto a comprare.'),
      ('Deve pubblicare subito ogni notizia importante', 0, 'È un obbligo di chi ha venduto azioni al pubblico.'),
      ('Il suo valore si scopre solo quando qualcuno ne compra una quota', 1, 'Tra una vendita e l\'altra possono passare anni.'),
      ('Chiunque può diventarne socio con pochi euro', 0, 'Basta comprare una sola azione in Borsa.'),
      ('I soci possono scegliere chi far entrare', 1, 'Spesso gli altri soci hanno la precedenza, o devono dare il consenso.')]),
    N(r'''
Tuo zio possiede il 5% di una società non quotata. L'anno scorso la società ha guadagnato 2 milioni di euro e i soci hanno deciso di distribuirne 500.000.

Quanti euro ha incassato tuo zio?''', 25000, '€',
      r'''
Il dividendo si calcola sugli utili **distribuiti**, non su quelli guadagnati.

$$500.000 \times 5\% = 25.000 \text{ €}$$

Il resto, 1,5 milioni, è rimasto in azienda: anche di quello il 5% è suo, ma per trasformarlo in soldi dovrebbe vendere la quota. E per una società non quotata non è semplice.''', tol=0),
    Q("Un fondo compra il 2% di una società non quotata per 20 milioni di euro. I giornali titolano: «Vale un miliardo». Che cosa sai davvero?",
      ["Che vale un miliardo: l'ha stabilito il mercato", 'Che un solo investitore ha pagato 20 milioni per il 2%: sul restante 98% nessuno ha messo alla prova quel prezzo', 'Che gli altri soci possono vendere a quel prezzo quando vogliono'], 1,
      r"Il conto del titolo è \(\dfrac{20}{2\%} = 1.000\) milioni. Ma è un prezzo fissato in una trattativa, da un compratore solo, per una fetta piccola. Nessun mercato lo ha confermato, e nessuno ha promesso di comprare il resto a quella cifra.",
      no=['Un mercato sono molti compratori e venditori che si confrontano ogni giorno. Qui c\'è stata una sola trattativa, per un cinquantesimo della società.', None, 'Per vendere, gli altri soci devono trovare un compratore disposto a pagare quella cifra. Non c\'è una Borsa che lo faccia per loro.']),
    Q("Perché un'azienda in salute, che guadagna bene, può scegliere di non quotarsi?",
      ['Perché in Borsa ci vanno solo le aziende in difficoltà, a cercare soldi', 'Perché non le servono soldi nuovi, e i soci non vogliono dividere il comando né rendere pubbliche le loro scelte', 'Perché le aziende non quotate valgono di più'], 1,
      "Quotarsi dà soldi e un mercato per le azioni, e in cambio chiede trasparenza e una parte del comando. Se i soldi non servono e i soci non vogliono vendere, lo scambio non conviene. È la scelta di molte grandi aziende di famiglia.",
      no=["In Borsa ci sono molte delle aziende più solide del mondo. Quotarsi serve a crescere, o a far vendere i soci: non è un segnale di difficoltà.", None, "Non c'è una regola: una quota non quotata, anzi, di solito si vende con uno sconto, perché è difficile da rivendere."]),
    Q("Un amico ti offre il 3% della sua azienda di biciclette, non quotata, per 3.000 €. Prima ancora di guardare i conti, quale domanda decide se te lo puoi permettere?",
      ["Di quanto sono cresciuti i ricavi quest'anno?", 'Se tra due anni mi servono quei soldi, a chi posso vendere la mia quota, e come?', 'Quanti dipendenti ha?'], 1,
      "Con un'azione quotata l'uscita c'è sempre: vendi in Borsa, al prezzo del giorno. Qui no: potresti dover aspettare anni, o vendere al tuo amico al prezzo che decide lui. Prima di tutto devi sapere se quei 3.000 € possono restare fermi a lungo. Poi vengono i conti.",
      no=['I ricavi contano per capire quanto vale la quota. Ma anche una quota che vale molto non ti serve, se quando hai bisogno dei soldi non trovi nessuno che la compri.', None, "È un dato che descrive l'azienda, non la tua posizione. Il problema di una quota non quotata è come uscirne."], mossa='decisione'),
  ], "Essere quotati è una scelta: la grande maggioranza delle aziende non lo è, e tra loro ci sono dei giganti. Una non quotata ha soci e azioni, ma non un mercato: niente prezzo ogni giorno, meno informazioni, e per vendere serve trovare un compratore. Il suo valore nasce da trattative rare, che nessuno mette alla prova. Prima di entrarci: chi ha deciso il prezzo, e da dove esco?",
     idea="Le aziende che contano sono tutte in Borsa: se un'azienda non è quotata, è piccola."),
]
