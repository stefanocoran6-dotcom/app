# Materia «Azioni»: la storia, i numeri, le regole

Tutto quello che serve per scrivere un capitolo nuovo senza perdere il filo.

- Le lezioni: un file per parte di capitolo. Capitolo 1: `azioni_c1a.py`, `azioni_c1b.py`, `azioni_c1c.py`. Capitolo 2: `azioni_c2a.py`, `azioni_c2b.py`. Capitolo 3: `azioni_c3a.py`, `azioni_c3b.py`. Capitolo 4: `azioni_c4a.py`, `azioni_c4b.py`. Capitolo 5: `azioni_c5a.py` … `azioni_c5f.py`. Capitolo 6: `azioni_c6a.py`, `azioni_c6b.py`, `azioni_c6c.py`. Capitolo 7: `azioni_c7a.py`, `azioni_c7b.py`, `azioni_c7c.py`. Capitolo 8: `azioni_c8a.py`, `azioni_c8b.py`. Capitolo 9: `azioni_c9a.py`, `azioni_c9b.py`. Capitolo 10: `azioni_c10a.py`, `azioni_c10b.py`.
- I numeri della storia, con i controlli: `azioni_dati.py`.
- Il montaggio: `azioni_src.py`. Gli attrezzi comuni (pagine, disegni, passi da fare, controlli): `lezioni_lib.py`.

## La forma

- **Materia → Capitolo → Parte → Lezione.** Un capitolo è una domanda che si fa Nora. Dentro l'app è un'unità del corso `azioni`, con il suo numero (`num`). Un capitolo lungo è diviso in parti: ogni parte ha il suo nome, la sua verifica e, se serve, il suo laboratorio.
- **Semplice nelle parole, completo nella sostanza.** Ogni cosa è costruita da zero, ma niente resta fuori: per ogni misura la formula completa, come si legge, pregi e difetti, quando inganna. La profondità sta nel testo principale.
- **Lezione da 6-12 minuti**, a passi: una domanda per cominciare, il concetto, la formula a lettere con la legenda, l'esempio svolto con i numeri della storia, «calcola tu», pregi e difetti, tre o quattro domande.
- **«Per andare a fondo»**: un riquadro chiuso sotto una pagina (`deep=` in `P(...)`). Solo per quello che è davvero in più: una dimostrazione, il formulario. Chi lo salta non perde niente di quello che serve.
- **Fine capitolo**: una lezione-caso (domande con gli stessi dati, sotto la linguetta «Il caso») che si chiude con il campo delle stime e il verdetto.
- **Laboratorio di calcolo**: numeri sempre diversi (stampi con `lab` in `p44_motore.js`). Sta in fondo a una parte (`lab=` della parte).
- **Capitoli indipendenti**: ognuno dice quali unità delle Basi dà per scontate (`pre=` del capitolo) e ripresenta in due righe Nora e Velonda.
- I capitoli escono uno alla volta. Quelli non scritti si vedono «in arrivo»: i nomi stanno nella mappa (`dev/ordine/mappa.json`, corso `Az1`).

## Che cosa è nostro

Gli argomenti sono quelli di ogni manuale di valutazione (multipli, valore d'impresa, dividendi e flussi scontati, metodo patrimoniale). Sono nostri: la scaletta a domande, l'ordine, la storia, i numeri, gli esempi, gli esercizi, le parole.
Non si copiano né si traducono testi, esempi o domande di altri (manuali, dispense, programmi d'esame). Nessun nome di certificazione nei testi. Formule e definizioni si ricontrollano sulle fonti in fondo.

## La storia

- **Nora**, 29 anni, va al lavoro in bici elettrica. Ha 3.000 € da parte e vuole capire se comprare azioni dell'azienda che ha fatto la sua bici. Ogni capitolo è una sua domanda.
- **Velonda**: azienda italiana **inventata**, produce bici da città ed elettriche, quotata in Borsa. È la protagonista di tutti i capitoli. Sta nel mezzo su tutto: cresce e rende più di Nordciclo, meno di Pedalta.
- **Pedalta** e **Nordciclo**: i due concorrenti quotati, **inventati**. Pedalta è piccola, cresce in fretta, rende molto, trattiene tre quarti degli utili e costa cara. Nordciclo è grande e matura, rende poco, è piena di debiti, distribuisce quasi tutto e costa poco.
- Nelle lezioni va detto che sono aziende inventate (lo dice la prima pagina di ogni capitolo: ogni capitolo si può cominciare da solo).
- **La famiglia Rinaldi** ha fondato Velonda e ne ha ancora il 60% (12 milioni di azioni su 20): decide da sola in assemblea. Il flottante è il 40%, 8 milioni di azioni.
- **La quotazione**, dodici anni fa (sempre «dodici anni fa», mai una data): prima 15 milioni di azioni, tutte della famiglia; a 8 € sono state vendute 5 milioni di azioni nuove (40 milioni entrati in Velonda, per lo stabilimento delle bici elettriche) e 3 milioni di azioni della famiglia (24 milioni alla famiglia).
- **Nora** con 3.000 € compra 250 azioni: lo 0,00125% di Velonda. La sua parte di utile è 187,50 €, il suo dividendo 112,50 €.
- Velonda vende soprattutto in Europa e compra motori e batterie in Asia. Ha solo azioni ordinarie.
- **Come guadagna Velonda** (dal capitolo 2): vende ai negozi di bici e, sempre di più, online. 80.000 bici l'anno a 3.000 € in media (240 milioni), con 2.100 € di pezzi e montaggio a bici: restano 900 €, il 30%. Batterie, ricambi e riparazioni fanno 60 milioni e costano il 20%: restano 48. Margine di contribuzione 120 milioni, il 40%. Costi fissi 96 milioni: 54 di persone, 20 di fabbrica e uffici, 16 di pubblicità e negozi, 6 di ammortamenti. Leva operativa 5; punto di pareggio a 240 milioni di ricavi. Gli anni «magro» e «ottimo» del capitolo 1 (risultato operativo 6 e 48) sono vendite −15% e +20%.
- **Il settore di Velonda** (dal capitolo 3): beni di consumo non essenziali; è ciclica, ma ricambi e riparazioni si comportano quasi da difensivi. Compra motori e batterie in Asia da pochi fornitori: è la forza che la minaccia di più. Le barriere sono medie sulle bici, alte sui ricambi.
- **Il vantaggio di Velonda e le attività** (dal capitolo 4): sulle bici nuove Velonda è «nel mezzo», né la più economica né la più desiderata; il suo vantaggio vero sono i ricambi. Attività: Velonda 250 milioni (120 dei soci, 80 di debiti finanziari, 50 di fornitori e altri), Pedalta 80, Nordciclo 600. Rotazione 1,2 · 1,5 · 0,875; leva 2,08 · 1,78 · 2; ROE 12,5% · 20% · 7%.
- Il capitolo 5 finisce così: per Nora 12 € è un prezzo onesto ma pieno, senza margine di sicurezza; le va bene. Il capitolo 6 riparte da «come la compro?».
- **Il capitolo 6 finisce così**: Nora compra le sue 250 azioni con un ordine con limite a 12,10 €, valido un giorno, a mattina avviata. Spende 3.012 € più 5 € di commissione: in tutto 17 € di costi, lo 0,57%. Due giorni lavorativi dopo è socia di Velonda. Il capitolo 7 riparte da «cosa mi spetta da socio?».
- **Il capitolo 7** non ha una scena finale: Nora è socia, e il capitolo spiega che cosa le spetta (dividendo, riacquisti, frazionamenti, aumenti di capitale, voto). Il capitolo 8 riparte da «come misuro com'è andata?».
- **Il capitolo 8 finisce così**: un anno dopo l'acquisto Velonda vale 12,10 €; con il dividendo di 0,45 € ha reso il 4,6%, a Nora è rimasto il 3,0% (costi e imposte), il suo paragone (le piccole aziende italiane, con i dividendi) ha fatto il 14%. L'utile è cresciuto del 5% come previsto e il P/E è sceso da 16 a 15,4: Nora tiene Velonda. Il prossimo capitolo scritto, il 2, riparte da qui.
- **Il consiglio di amministrazione di Velonda** ha 9 membri. La famiglia Rinaldi, con il 60%, sceglie la lista che vince; almeno un consigliere viene dalla lista di minoranza (la regola italiana delle quotate).
- **La banca di Nora** chiede 5 € per ogni ordine. Nora non usa ordini stop: decide guardando il valore, non il prezzo.
- **Il libro degli ordini di Velonda** (una fotografia, sempre la stessa in tutto il capitolo 6): chi compra, 150 azioni a 11,98 €, 200 a 11,95 €, 400 a 11,90 €; chi vende, 100 a 12,02 €, 100 a 12,05 €, 300 a 12,10 €. Prezzo di mezzo 12,00 €, differenza denaro-lettera 4 centesimi (0,33%). Velonda è un'azienda media con un libro sottile: 250 azioni a mercato salgono di tre livelli (1.202 + 1.205 + 605 = 3.012 €, in media 12,048 €).
- Velonda vale 240 milioni: sta sotto la soglia di 500 milioni dell'imposta italiana sugli acquisti di azioni, quindi Nora non la paga.

## I numeri (milioni di euro, tranne prezzo, azioni e cifre per azione)

Stanno in `azioni_dati.py`, con i controlli: se una cifra cambia, il programma dice dove i conti non tornano.

| | Velonda | Pedalta | Nordciclo |
|---|---|---|---|
| Prezzo di un'azione (€) | 12 | 45 | 4,20 |
| Azioni (milioni) | 20 | 4 | 50 |
| Capitalizzazione | 240 | 180 | 210 |
| Ricavi | 300 | 120 | 525 |
| Risultato operativo (EBIT) | 24 | 12,5 | 38 |
| Ammortamenti | 6 | 2,5 | 9,5 |
| EBITDA | 30 | 15 | 47,5 |
| Interessi (5% dei debiti) | 4 | 0,5 | 10 |
| Imposte (25%) | 5 | 3 | 7 |
| Utile netto | 15 | 9 | 21 |
| Patrimonio netto | 120 | 45 | 300 |
| Debiti finanziari | 80 | 10 | 200 |
| Cassa | 20 | 20 | 30 |
| Flusso di cassa operativo | 20 | 10 | 30 |
| Dividendi pagati | 9 | 2,25 | 15 |
| Utile per azione (€) | 0,75 | 2,25 | 0,42 |
| Dividendo per azione (€) | 0,45 | 0,5625 | 0,30 |
| P/E | 16 | 20 | 10 |
| P/E atteso | 14,8 | 17,4 | 9,8 |
| P/B | 2 | 4 | 0,7 |
| P/S | 0,8 | 1,5 | 0,4 |
| P/CF (flusso operativo) | 12 | 18 | 7 |
| Valore d'impresa (EV) | 300 | 170 | 380 |
| EV / risultato operativo | 12,5 | 13,6 | 10 |
| EV / EBITDA | 10 | 11,3 | 8 |
| EV / ricavi | 1 | 1,4 | 0,7 |
| ROE | 12,5% | 20% | 7% |
| Margine netto | 5% | 7,5% | 4% |
| Payout | 60% | 25% | 71% |
| Rendimento del dividendo | 3,75% | 1,25% | 7,1% |
| Crescita sostenibile (quota trattenuta × ROE) | 5% | 15% | 2% |
| Crescita degli utili attesa dagli analisti nei prossimi anni | 8% | 15% | 2% |

Solo Velonda:
- la cassa: utile 15 + ammortamenti 6 − 1 di magazzino e crediti in più = 20 di flusso operativo; meno 14 di investimenti, più 3 di debiti nuovi = 9 per i soci, cioè i dividendi. Così tutto cresce del 5%: patrimonio da 120 a 126, debito netto da 60 a 63;
- i pezzi (nei conti → oggi): fabbriche e terreni 110 → 140, marchio 0 → 20, magazzino 70 → 62, crediti 50 → 48, cassa 20 → 20; in tutto 250 → 290. Debiti in tutto 130 (80 finanziari più 50 verso fornitori e altri). Vendendo in fretta: 200.

Cifre del capitolo 5, da non contraddire nei prossimi:
- valore di liquidazione 3,50 € per azione; metodo patrimoniale 8 € per azione; valore contabile 6 € per azione;
- un analista stima 15 € (margine di sicurezza 20%); un grande gruppo offre 15 € per azione (premio di controllo 25%) e risparmierebbe 6 milioni di costi l'anno;
- **Nora chiede il 9%** per Velonda: 3% di un titolo senza rischio più 6 punti per il rischio. Per Nordciclo, più indebitata, chiede il 10%; per Pedalta l'11%;
- Velonda ha annunciato i dividendi dei prossimi tre anni: 0,48 €, 0,51 €, 0,54 €; poi crescita del 5% per sempre;
- un anno: dividendo 0,48 e rivendita a 12,60 → 12 €. Tre anni con rivendita a 14 € → 12,10 €;
- Gordon: 0,48 / (9% − 5%) = 12 €. Con crescita al 4% o rendimento al 10%: 9,60 €; con crescita al 6% o rendimento all'8%: 16 €;
- il rendimento nascosto nel prezzo: 4% di dividendo + 5% di crescita = 9%;
- due fasi: valore finale tra tre anni 14,18 €; valore di oggi 12,23 € (1,287 dai dividendi, 10,946 dal valore finale);
- P/E giusto di Velonda: 60% / (9% − 5%) = 15, contro un P/E atteso di 14,8. Di Nordciclo: 8,9 contro 9,8. Nordciclo con Gordon: 3,83 €;
- metodo dei simili: P/E medio 15 → 11,25 €; P/CF medio 12,5 → 12,50 €; EV/EBITDA medio 9,67 → 11,50 €; P/B medio 2,35 → 14,10 € e P/S medio 0,95 → 14,25 € (gonfiati da Pedalta);
- contro la sua storia: P/E medio degli ultimi dieci anni 14 → 10,50 €;
- **ipotesi di scuola, che non sono fatti della storia**: l'aumento di capitale (a metà anno nel capitolo 5; 4 milioni di azioni nuove, una ogni cinque, nel capitolo 1), la fabbrica di batterie da 36 milioni, gli anni «magro» e «ottimo» (risultato operativo 6 e 48), il prestito convertibile da 20 milioni e i 3 milioni di opzioni dell'utile diluito, il magazzino venduto con 5 milioni di guadagno; nel capitolo 6 il richiamo di bici difettose con apertura a 8,50 € (lezione sugli stop), la commessa di un Comune con l'asta di apertura a 12,20 € (700 azioni scambiate), e le persone di contorno Luca, Marta, Giulia e Marco, che servono solo a fare i conti dei costi; nel capitolo 7 il dividendo straordinario da 0,50 € (10 milioni, metà della cassa), il riacquisto da 9 milioni a 12 € (750.000 azioni), il raggruppamento uno ogni dieci, il frazionamento due per uno, le azioni gratuite una ogni cinque, e l'aumento di capitale da 36 milioni a 9 €, una azione nuova ogni cinque (prezzo teorico 11,50 €, diritto 0,50 €; sono le stesse 4 milioni di azioni nuove del capitolo 1). Velonda non ha azioni proprie, privilegiate, opzioni né convertibili: utile base e diluito coincidono.

## Le lettere delle formule

Sempre le stesse in tutta la materia, con la legenda sotto ogni formula:
`P` prezzo di un'azione · `N` numero di azioni · `Cap` capitalizzazione · `U` utile netto · `EPS` utile per azione · `PN` patrimonio netto · `BVPS` valore contabile per azione · `R` ricavi · `CF` flusso di cassa operativo · `I` investimenti · `ΔD` debiti nuovi · `FCFE` flusso di cassa per i soci · `D` debiti finanziari · `C` cassa · `EV` valore d'impresa · `EBIT` risultato operativo · `EBITDA` · `V` valore stimato · `M` margine di sicurezza · `Div_0`, `Div_1` ultimo dividendo e dividendo del prossimo anno · `P_1`, `P_n` prezzo tra un anno, tra n anni · `r` rendimento richiesto · `g` crescita · `payout` · `A` attività al valore di oggi · `D_tot` tutti i debiti.

`D` è sempre il debito: i dividendi si scrivono `Div`.

## Come si scrive

- Le regole delle Basi: frasi corte, ogni parola nuova spiegata quando compare, niente virgolette doppie né lineette lunghe (per citare: « »), una pagina sotto i 1.000 caratteri.
- Ogni formula prima a lettere, poi con i numeri; sotto, la legenda delle lettere. Negli esercizi i dati che servono stanno tutti nel testo della domanda.
- Le ipotesi si dichiarano («Ipotesi: un titolo sicuro rende il 3%»).
- Ogni misura ha la sua pagina «Pregi e difetti».
- Quando due cifre arrotondate non sommano al centesimo, si scrivono con una cifra in più (1,287 + 10,946 = 12,23).
- **Tabelle che stanno nel telefono.** Su uno schermo stretto (320 px) la tabella ha 276 px. Una cella fino a 18 caratteri non va mai a capo; oltre i 18 va a capo, ma chiede almeno 132 px. Quindi: tre o quattro colonne solo con celle corte (numeri, una o due parole); se serve una frase, due colonne, con la frase nella seconda; se servono due frasi per riga, niente tabella: un elenco. Con quattro colonne la prima deve stare in 14 caratteri. Una tabella troppo larga non si rompe, scorre dentro la sua cornice: ma sul telefono si vede tagliata. Nei capitoli 1 e 6 non ce ne sono a nessuna larghezza; nel capitolo 5 nessuna dai 390 px in su, e sotto i 360 px ne restano una quindicina da stringere (le tabelle con le tre aziende in colonna).
- **Formule corte.** Una formula in riga a sé sta in 272 px: se è una catena di tre passaggi, si spezza in due righe o un passaggio va nel testo.
- **«Metti al posto giusto» con tre contenitori:** i nomi stanno in colonne di 60-90 px. Una o due parole corte per nome; nelle voci niente parole lunghissime (dalla versione 67 nomi e voci vanno a capo con il trattino invece di uscire dal bordo, ma è meglio non contarci).
- Le parole in grassetto che stanno nel glossario (`GLOSS_DEF` in `p10_data.js`) si aprono con un tocco: quando nasce un termine nuovo, va aggiunto lì.
- La scheda di Velonda (`scheda(...)`) accompagna le pagine con i conti: si mettono in evidenza le voci che servono in quella pagina.
- La risposta giusta si scrive dove viene: `bilancia` la distribuisce poi tra A, B e C. Le spiegazioni quindi non dicono mai «la prima risposta».

## Il capitolo 5, parte per parte

| Parte | Lezioni (chiavi) | Laboratorio |
|---|---|---|
| 1 · Prezzo e valore | `az-5-01` prezzo e valore · `az-5-02` di quale valore parliamo · `az-5-03` tre strade | |
| 2 · I multipli | `az-5-04` capitalizzazione · `az-5-05` utile per azione, base e diluito · `az-5-06` P/E · `az-5-07` P/B · `az-5-08` P/S · `az-5-09` prezzo contro la cassa · `az-5-10` metodo dei simili | |
| 3 · Il valore d'impresa | `az-5-11` valore d'impresa · `az-5-12` i multipli dell'EV | `multipli` (18 stampi) |
| 4 · I soldi che arriveranno | `az-5-13` scontare i dividendi · `az-5-14` Gordon · `az-5-15` crescita sostenibile e P/E giusto · `az-5-16` due fasi, privilegiate, senza dividendi | `flussi` (9 stampi) |
| 5 · I pezzi, e il verdetto | `az-5-17` metodo patrimoniale · `az-5-18` il caso | |

La prima stesura (v59) aveva 8 lezioni con le chiavi `az-5-1` … `az-5-8`: sono state ritirate, e non vanno riusate.

## Il capitolo 1, lezione per lezione

«Cos'è un pezzo di azienda?»: 8 lezioni in 3 parti, 71 minuti, nessun laboratorio. Tutte allo standard di `dev/SCRITTURA.md`. Dà per scontata l'unità «Gli strumenti» delle Basi.

| Lezione | L'idea che rovescia | Il fatto vero |
|---|---|---|
| `az-1-01` Che cosa compri quando compri un'azione | Chi ha un'azione è padrone di un pezzetto delle cose dell'azienda | City of Glasgow Bank, 1878: i soci pagano 2.750 sterline per ogni azione da 100 |
| `az-1-02` Che cosa ti spetta, e che cosa no | Se l'azienda guadagna, il dividendo mi spetta | Berkshire Hathaway: un solo dividendo, nel 1967 |
| `az-1-03` Non tutte le azioni sono uguali | Un'azione, un voto | Meta, 2025: meno del 14% delle azioni, 61% dei voti |
| `az-1-04` Come un'azienda arriva in Borsa | Alla quotazione i soldi entrano tutti in azienda | Facebook, 2012: 180 milioni di azioni nuove su 421; sotto i 18 dollari dopo quattro mesi |
| `az-1-05` A chi vanno i tuoi soldi | Chi compra in Borsa finanzia l'azienda | GameStop, 2021: da 17 a 347 dollari, poi 1,7 miliardi raccolti con 8,5 milioni di azioni |
| `az-1-06` Le aziende che in Borsa non ci sono | Le aziende che contano sono tutte quotate | Ferrero: 18,4 miliardi di ricavi, non quotata |
| `az-1-07` Comprare un'azienda straniera | Se pago in euro, il cambio non mi riguarda | Tokyo 2022: −9,4% in yen, −16% in euro |
| `az-1-08` Quanto rendono, e quanto fanno male | Nel lungo periodo le azioni salgono sempre | 125 anni di rendimenti; il Nikkei, 34 anni per rivedere il 1989; più di metà delle azioni rende meno dei titoli di Stato |

Parti: 1 «Che cosa compri» (01-03), 2 «Come nascono e dove si scambiano» (04-06), 3 «Lontano da casa, e nel tempo» (07-08).
Dal capitolo 1 ogni capitolo ha il suo seme per distribuire le risposte giuste (`CAPITOLI` in `azioni_src.py`): un capitolo nuovo non sposta le risposte degli altri. Nel file i capitoli stanno in ordine di numero.

## Il capitolo 2, lezione per lezione

«Cosa fa e come guadagna?»: 5 lezioni in 2 parti, 48 minuti, nessun laboratorio. Tutte allo standard di `dev/SCRITTURA.md`. Dà per scontata l'unità «Leggere un'azienda» delle Basi.

| Lezione | L'idea che rovescia | Il fatto vero |
|---|---|---|
| `az-2-01` Chi paga, e per che cosa | Un'azienda guadagna vendendo i suoi prodotti | Costco, anno fiscale 2025: tessere per 5,3 miliardi di dollari, circa metà del risultato operativo |
| `az-2-02` Vendere tanto, guadagnare poco | Chi vende di più guadagna di più | Ferrari e Stellantis nel 2025: 13.640 auto contro 5,5 milioni, margine operativo 29,5% contro −0,5% |
| `az-2-03` Costi fissi, costi variabili | Se le vendite calano del 10%, l'utile cala del 10% | Lufthansa 2020: ricavi −63%, risultato operativo da +2,0 a −5,5 miliardi |
| `az-2-04` Il punto di pareggio | Se su ogni bici guadagno, l'azienda guadagna | Uber, primo utile operativo nel 2023 (1,1 miliardi); MoviePass 2018, più abbonati e più perdite |
| `az-2-05` Una prima previsione | Prevedere i conti di un'azienda vuol dire indovinare un numero | Stellantis 2024: previsione «a doppia cifra», tagliata il 30 settembre, margine finale 5,5% |

Parti: 1 «Chi paga, e quanto resta» (01-02), 2 «Vendere di più, o di meno» (03-05).

Ipotesi del capitolo, che non sono fatti della storia: la bici da corsa di Pedalta (4.000 €, 2.400 € di pezzi, un reparto da 8 milioni, 3.000 bici il primo anno), il montaggio fatto fuori (costi fissi 66, margine 30%), i tre scenari (−10%, +5%, +15%), le batterie compatibili di un produttore cinese, le aziende A e B della guerra dei prezzi.

Che cosa è italiano, da segnalare quando si tradurrà: niente di normativo; Stellantis e Ferrari sono esempi vicini a chi legge in italiano.

## Il capitolo 3, lezione per lezione

«In che campo gioca?»: 4 lezioni in 2 parti, 39 minuti, nessun laboratorio. Tutte allo standard di `dev/SCRITTURA.md`. Dà per scontata l'unità «Leggere un'azienda» delle Basi.

| Lezione | L'idea che rovescia | Il fatto vero |
|---|---|---|
| `az-3-01` Cicliche e difensive | In una crisi, tutte le azioni scendono allo stesso modo | 2008: S&P 500 −38%, finanza più di −55%, beni di prima necessità tra −15% e −18% |
| `az-3-02` Il settore che cresce | Un settore che cresce fa ricchi i suoi soci | VanMoof: vendite triplicate nel 2020, 128 milioni raccolti, fallita il 17 luglio 2023; in Italia le bici vendute da 2 milioni (2020) a 1,3 (2023) |
| `az-3-03` Le cinque forze | Se il prodotto piace a tutti, l'azienda guadagna | Buffett e le compagnie aeree: la lettera del 2007, le azioni comprate nel 2016 e vendute tutte il 2 maggio 2020; Ryanair, 1,61 miliardi con biglietti più bassi |
| `az-3-04` Chi può entrare | Se un'azienda guadagna tanto, continuerà a guadagnare tanto | Lipitor, brevetto scaduto il 30 novembre 2011: −87% negli Stati Uniti; il duopolio Airbus-Boeing; Boeing, circa 36 miliardi persi dal 2019 al 2024 |

Parti: 1 «Il campo da gioco» (01-02), 2 «Chi vince, e chi può entrare» (03-04).

Gli argomenti della mappa «cosa muove un settore» (economia, tecnologia, persone, regole) stanno in `az-3-02`, con il buono mobilità del 2020 come esempio di regola.

Ipotesi del capitolo, che non sono fatti della storia: l'azienda ciclica con leva 4, il paese con 2,4 milioni di bici preparate e 1,8 vendute, i monopattini al 30% l'anno, le due aziende con il 12% di margine, il prodotto da 50 € dopo il brevetto, il settore a tre aziende, il farmaco con il brevetto che scade tra tre anni.

Che cosa è italiano, da segnalare quando si tradurrà: il buono mobilità del 2020 e i dati ANCMA sulle bici vendute in Italia (az-3-02).

## Il capitolo 4, lezione per lezione

«È più forte delle altre?»: 4 lezioni in 2 parti, 39 minuti, nessun laboratorio. Tutte allo standard di `dev/SCRITTURA.md`. Dà per scontata l'unità «Leggere un'azienda» delle Basi.

| Lezione | L'idea che rovescia | Il fatto vero |
|---|---|---|
| `az-4-01` Che cos'è un vantaggio | Un'azienda forte è quella che ha il prodotto migliore | Google ha pagato ad Apple 20 miliardi di dollari nel 2022 per essere il motore già impostato in Safari, il 36% dei ricavi di quelle ricerche |
| `az-4-02` Costare meno, o valere di più | Per vincere bisogna costare meno degli altri | 2025: Hermès con il 41% di margine operativo, Kering con l'11,1% (14,5% nel 2024), Gucci −22% |
| `az-4-03` Il vantaggio nei conti | Se un'azienda ha un ROE più alto, è più brava | Apple 2025: ROE del 152% (112,0 su 73,7 miliardi), con più di 700 miliardi di riacquisti autorizzati dal 2018 |
| `az-4-04` Quanto dura un vantaggio | Un vantaggio, una volta conquistato, dura per sempre | Nokia: 40% dei telefoni nel 2007, ramo dei telefoni venduto a Microsoft nel 2013 per 5,44 miliardi di euro; Hermès e il suo 24° laboratorio |

Parti: 1 «Da dove viene la forza» (01-02), 2 «Nei conti, e nel tempo» (03-04).

Gli argomenti della mappa: vantaggio competitivo (az-4-01), costi bassi o differenziazione (az-4-02), confronto di margini e ROE con i concorrenti (az-4-03), quanto dura un vantaggio (az-4-04).

Ipotesi del capitolo, che non sono fatti della storia: le attività di Velonda, Pedalta e Nordciclo; il telaio di Pedalta più leggero del 20%; le bici «Costi bassi» e «Diversa»; Velonda che prende 60 milioni in prestito per ricomprare azioni; le due aziende con lo stesso ROE del 20%; l'azienda al 30% che i concorrenti copiano. Nell'esercizio di az-4-01 i 20 miliardi sono trattati, per ipotesi dichiarata, come tutta la quota del 36%.

Che cosa è italiano, da segnalare quando si tradurrà: niente; le cifre sono in euro (Hermès, Kering, Nokia) e in dollari (Google, Apple), come nelle fonti.

## Il capitolo 6, lezione per lezione

«Come la compro?»: 8 lezioni in 3 parti, 73 minuti, nessun laboratorio. Tutte allo standard di `dev/SCRITTURA.md`. Dà per scontata l'unità «Gli strumenti» delle Basi.

| Lezione | L'idea che rovescia | Il fatto vero |
|---|---|---|
| `az-6-01` Chi c'è tra te e la Borsa | Quando compro un'azione, me la vende la mia banca, o la Borsa | GameStop, 27-28 gennaio 2021: 6,9 miliardi di garanzie chiesti a 36 intermediari; il giorno dopo, su quel titolo, si può solo vendere |
| `az-6-02` Due prezzi, non uno | Un'azione ha un prezzo solo: quello sullo schermo | Stati Uniti, 2001: dai sedicesimi di dollaro ai centesimi, e gli spread scendono |
| `az-6-03` A mercato o con limite | Premo «Compra» e pago il prezzo che vedo | 6 maggio 2010: più di 20.000 scambi a prezzi lontani oltre il 60%, alcuni a un centesimo |
| `az-6-04` Lo stop non è un paracadute | Con uno stop a 10 € non posso perdere più di 2 € per azione | 24 agosto 2015: più di 650 titoli a −20%; dal 2016 la Borsa di New York non accetta più ordini stop |
| `az-6-05` Come nasce il prezzo | Il prezzo lo fissa la Borsa, e ogni mattina riparte da dove si era fermato | Parigi: l'asta di chiusura passa dal 36% (2018) al 53% (2025) degli scambi sulle 40 maggiori aziende |
| `az-6-06` Quanto costa comprare | Se le commissioni sono zero, comprare non mi costa niente | Robinhood, 2020: 34,1 milioni di dollari tolti ai clienti da prezzi peggiori; 65 milioni per chiudere il caso |
| `az-6-07` Un mercato fatto bene, e chi vigila | La Borsa è un casinò: vince chi sa le cose prima | Galleon, 2011: 11 anni di carcere e più di 156 milioni di dollari; marzo 2020: quattro pause in dieci giorni |
| `az-6-08` Dopo il clic | Appena premo «Compra», le azioni sono mie | Regolamento a un giorno negli Stati Uniti dal 28 maggio 2024; nell'Unione Europea dall'11 ottobre 2027 |

Parti: 1 «La strada di un ordine» (01-03), 2 «Ordini, orari e costi» (04-06), 3 «Le regole, e dopo il clic» (07-08).

Le parole. Il termine di base è «differenza denaro-lettera» (nel glossario); «spread» si usa come sinonimo corto solo nella lezione 02, perché nel glossario delle Basi «spread» è già la differenza tra due tassi. Ordine «a mercato» e «con limite»; «libro degli ordini»; «controparte centrale» (o cassa di compensazione); «regolamento»; «market maker» (si dice anche dealer).

Che cosa è italiano o europeo, da segnalare quando si tradurrà: gli orari di Borsa Italiana (az-6-05), l'imposta sugli acquisti di azioni (az-6-06), Consob e Banca d'Italia (az-6-07), le date del dividendo (az-6-08), il divieto europeo di farsi pagare per gli ordini (az-6-06), il regolamento a due giorni (az-6-01 e az-6-08).

**Da aggiornare a data fissa:**

- **gennaio 2027**: l'aliquota dell'imposta sugli acquisti di azioni (az-6-06 dice «0,1% fino al 2025, 0,2% nel 2026»; il disegno di legge di bilancio 2027 propone un altro raddoppio);
- **11 ottobre 2027**: l'Unione Europea passa al regolamento a un giorno. Vanno riscritte le tabelle dei giorni, le date del dividendo e le domande di az-6-08, e i «due giorni» di az-6-01.

## Il capitolo 7, lezione per lezione

«Cosa mi spetta da socio?»: 6 lezioni in 3 parti, 54 minuti, nessun laboratorio. Tutte allo standard di `dev/SCRITTURA.md`. Dà per scontata l'unità «Gli strumenti» delle Basi.

| Lezione | L'idea che rovescia | Il fatto vero |
|---|---|---|
| `az-7-01` Il dividendo non è un regalo | Il dividendo è un guadagno in più, che si aggiunge al valore delle azioni | Microsoft, 15 novembre 2004: stacca 3,08 dollari, a metà mattina l'azione ne perde 2,52 |
| `az-7-02` Il dividendo alto, e quello sicuro | Un dividendo che rende il 10% è un affare | Shell, 30 aprile 2020: rendimento sopra il 10%, poi il primo taglio dal 1945, da 47 a 16 centesimi |
| `az-7-03` Il dividendo che non si vede | Se l'azienda ricompra le sue azioni, a me non viene in tasca niente | S&P 500, dodici mesi a settembre 2025: 1.020 miliardi di riacquisti contro 665 di dividendi |
| `az-7-04` Più azioni, meno azioni | Un raggruppamento è una buona notizia: ogni azione vale dieci volte tanto | Citigroup, maggio 2011: una nuova ogni dieci, da 29 a 2,9 miliardi di azioni |
| `az-7-05` L'aumento di capitale: tre strade | Davanti a un aumento di capitale, se non faccio niente non perdo niente | UniCredit, febbraio 2017: 13 azioni nuove ogni 5, a 8,09 €, sottoscritto al 99,8% |
| `az-7-06` La tua voce in assemblea | Con poche azioni il mio voto non conta niente | Engine No. 1, maggio 2021: con lo 0,02% porta tre consiglieri nel consiglio di Exxon |

Parti: 1 «Il dividendo» (01-02), 2 «Le altre strade» (03-04), 3 «Quando ti chiedono di scegliere» (05-06).

Già detto in altri capitoli, e qui solo richiamato: il dividendo non è dovuto (az-1-02), il diritto di opzione in breve (az-1-05), il frazionamento (az-5-04, Nvidia), i riacquisti e l'utile per azione (az-5-05, Apple), le tre date del dividendo (az-6-08).

Che cosa è italiano, da segnalare quando si tradurrà: l'imposta del 26% sui dividendi (az-7-01, az-7-03), i diritti non usati venduti dall'azienda e il periodo di almeno quattordici giorni (az-7-05), la lista di minoranza, la record date a sette giorni di Borsa, il rappresentante designato, i risultati entro cinque giorni e il dato Consob sul primo socio (az-7-06).

## Il capitolo 8, lezione per lezione

«Come misuro com'è andata?»: 5 lezioni in 2 parti, 49 minuti, nessun laboratorio. Tutte allo standard di `dev/SCRITTURA.md`. Dà per scontata l'unità «Gli strumenti» delle Basi.

| Lezione | L'idea che rovescia | Il fatto vero |
|---|---|---|
| `az-8-01` Il prezzo non è tutto | Se un indice è fermo da anni, chi ha quelle azioni non ha guadagnato niente | FTSE MIB: 26 anni per tornare al record del 6 marzo 2000; con i dividendi, nell'agosto 2025, più del doppio |
| `az-8-02` Come si pesa un indice | Un indice è la media delle sue azioni: ogni azienda conta allo stesso modo | S&P 500 nel 2023: 26,3% per capitalizzazione, circa 13,9% a pesi uguali; il Dow e il frazionamento di Apple nel 2020 |
| `az-8-03` Chi entra, chi esce | Un indice è sempre lo stesso gruppo di aziende | Tesla nell'S&P 500, 21 dicembre 2020: la più grande mai entrata; General Electric fuori dal Dow nel 2018 |
| `az-8-04` Il confronto giusto | Per sapere se è andata bene, basta guardare quanto ho guadagnato | FTSE MIB +28% nel 2023; MSCI World a fine novembre 2026, più del 70% americano |
| `az-8-05` Un anno da socia | Se un'azione ha fatto peggio del suo indice, è stata un errore: va venduta | Berkshire Hathaway, 1999: −19,9% contro +21% dell'S&P 500; nei tre anni dopo meglio ogni anno |

Parti: 1 «Che cosa misura un indice» (01-03), 2 «Il confronto giusto» (04-05).

Già detto in altri capitoli, e qui solo richiamato: la formula del rendimento totale e l'esempio da 12 a 12,60 € (az-1-08), il cambio che si moltiplica (az-1-07), il frazionamento (az-5-04 e az-7-04), il flottante e le dimensioni (az-5-04), l'asta di chiusura (az-6-05), il P/E (az-5-06), l'imposta del 26% sui dividendi (az-7-01).

Le parole. «Indice di prezzo» vuol dire che non conta i dividendi; il modo di pesare si dice «per capitalizzazione», «a pesi uguali», «pesato sul prezzo» (mai «a prezzo», che si confonde con il primo). Il termine di base è «paragone»; «benchmark» si dice una volta, come sinonimo.

Ipotesi del capitolo, che non sono fatti della storia: il prezzo che sale del 5% l'anno con un dividendo del 4% per trent'anni, l'indice di due aziende (A e B), Velonda a 12,10 € dopo un anno, l'indice delle piccole aziende italiane a +14%, l'anno di Nordciclo (−15%, utile da 21 a 12 milioni), Marco (22% nel 2023; 30% contro 42% in tre anni) e Ivo (+30% e −25%).

Che cosa è italiano, da segnalare quando si tradurrà: il FTSE MIB come esempio di indice (az-8-01, az-8-03, az-8-04), l'imposta del 26% sui dividendi nei conti di Nora (az-8-05).

Da aggiornare a data fissa: i pesi dell'MSCI World sono quelli di fine novembre 2026 (az-8-04): si ricontrollano una volta l'anno.

## Il capitolo 9, lezione per lezione

«A leva e al ribasso: perché fa male»: 4 lezioni in 2 parti, 40 minuti, nessun laboratorio. Tutte allo standard di `dev/SCRITTURA.md`. Dà per scontate le unità «Debiti e prestiti» e «Rischio, tempo e costi» delle Basi.

| Lezione | L'idea che rovescia | Il fatto vero |
|---|---|---|
| `az-9-01` Lungo e corto | Per guadagnare in Borsa, i prezzi devono salire | Volkswagen, ottobre 2008: Porsche al 74,1%, corti al 12% con meno del 6% sul mercato; da 211 a più di 1.000 euro in due giorni, più di 20 miliardi persi |
| `az-9-02` Il prestito dei titoli | Chi vende allo scoperto vende azioni che non esistono | Wirecard: il divieto della BaFin nel 2019, il buco di 1,9 miliardi e l'insolvenza del 25 giugno 2020; le regole europee (0,1% e 0,5%); GameStop corta al 123% |
| `az-9-03` Comprare a margine | Se compro con soldi prestati e l'azione scende, posso aspettare che risalga | Archegos: da 1,5 a 36 miliardi propri, posizioni da 10 a 160; i richiami di fine marzo 2021, circa 10 miliardi persi dalle banche |
| `az-9-04` La leva nei due sensi | Con la leva 2 guadagno il doppio di chi non ha debiti | ESMA, 2018: tra il 74% e l'89% dei piccoli investitori perde con i CFD; leva massima 30, 5 sulle azioni, 2 sulle criptovalute |

Parti: 1 «Al ribasso» (01-02), 2 «A leva» (03-04).

Le parole. «Posizione lunga» e «posizione corta»; «vendita allo scoperto»; «prestito titoli»; «comprare a margine», «margine iniziale», «margine di mantenimento», «richiamo di margine». Mai «scoperto» da solo: nel glossario è la parola delle assicurazioni.

Ipotesi del capitolo, che non sono fatti della storia: Ivo corto su 1.000 Nordciclo a 4,20 €; la commissione del prestito all'1%; Nora che compra 1.000 Velonda a 12 €, metà a debito, con il 50% iniziale, il 25% di mantenimento e il prestito al 5%; il fondo lungo Velonda e corto Nordciclo; Ugo, Lia, l'intermediario con il 20% e il 15%; la casa da 200.000 € con 160.000 di mutuo.

Che cosa è nazionale, da segnalare quando si tradurrà: le soglie americane del margine (50% e 25%, az-9-03); le regole europee sulle vendite allo scoperto (az-9-02) e sui CFD (az-9-04); il mutuo che la banca non richiama finché si pagano le rate (az-9-04).

## Il capitolo 10, lezione per lezione

«Posso battere il mercato?»: 5 lezioni in 2 parti, 50 minuti, nessun laboratorio. Tutte allo standard di `dev/SCRITTURA.md`. Dà per scontate le unità «La testa dell'investitore» e «Investire passo passo» delle Basi. Con questo capitolo il corso Azioni 1 ha tutti e dieci i capitoli.

| Lezione | L'idea che rovescia | Il fatto vero |
|---|---|---|
| `az-10-01` Quanto sa il mercato | Se leggo per primo una buona notizia su un'azienda, faccio in tempo a guadagnarci | Challenger, 28 gennaio 1986: Thiokol −12% in giornata, la commissione arriva a giugno; il Nasdaq −78% dal 2000 al 2002, di nuovo al record nel 2015 |
| `az-10-02` Chi batte il mercato | I professionisti, con tutte le loro informazioni, battono il mercato | S&P, fine 2025: il 97% dei fondi di azioni europee in euro peggio dell'indice in dieci anni; la scommessa di Buffett, 7,1% contro 2,2% l'anno; Berkshire 19,9% contro 10,4% dal 1965 |
| `az-10-03` Le anomalie | Se una regola ha battuto il mercato per decenni, continuerà a batterlo | McLean e Pontiff, 97 regole: −26% fuori dagli anni studiati, −58% dopo la pubblicazione |
| `az-10-04` Gli errori che costano | Chi perde in Borsa sbaglia perché sa poco | Barber e Odean, 66.465 famiglie dal 1991 al 1996: 11,4% contro 17,9% del mercato; l'effetto disposizione su 10.000 conti |
| `az-10-05` E i grafici? | Le figure dei grafici dicono dove andrà il prezzo | Sullivan, Timmermann e White: 7.846 regole sul Dow Jones, la migliore funziona fino al 1986 e non dal 1987 al 1996 |

Parti: 1 «Il mercato sa già?» (01-02), 2 «Regole, errori e grafici» (03-05).

Già detto nelle Basi, e qui solo richiamato: avversione alle perdite, effetto gregge, eccesso di fiducia (unità «La testa dell'investitore»); la differenza tra fondi attivi ed ETF (unità «Gli strumenti»).

Ipotesi del capitolo, che non sono fatti della storia: la notizia da 0,60 € per azione e il +8% di Velonda; i due fondi al 7% con costi del 2% e dello 0,2%; la regola al 6% l'anno; la strategia da 300 € l'anno; il mese a −30%; gli ultimi cinque prezzi di Velonda; il programma di Ivo.

Che cosa è nazionale, da segnalare quando si tradurrà: il reato di abuso di informazioni privilegiate (az-10-01); i dati di S&P sui fondi in euro, europei e italiani (az-10-02).

## Aggiungere un capitolo

1. Un file per parte (`azioni_c10a.py` …), ognuno con `LEZIONI = [LF(...), ...]`. In `azioni_src.py`: `C10 = dict(id='az-c10', name=<la domanda, uguale a quella della mappa>, num=10, pre=[...], parts=[dict(sid='az-10-p1', name=..., lab=<nome o niente>, lessons=...)])` e una riga in `CAPITOLI`, con il suo seme. Le chiavi delle lezioni (`az-10-01` …) non cambiano mai più: i progressi sono legati a quelle.
2. I numeri nuovi della storia in `azioni_dati.py`, con il loro controllo.
3. Se servono leve nuove: il conto in `LEVERS` (`p35_steps.js`) e i nomi dei cursori e dei risultati in `LEVE` (in fondo ad `azioni_src.py`).
4. Se c'è un laboratorio: gli stampi in `p44_motore.js` con `lab: '<nome>'`, in italiano e in inglese, e il secondo conto in `dev/giochi/ricalcola.py`.
5. I termini nuovi nel glossario. Le frasi nuove dell'interfaccia in `dev/en/ui_en.txt`.
6. `bash dev/ordine/build.sh`, poi `node dev/giochi/collauda.mjs && python3 dev/giochi/ricalcola.py`.

In inglese la materia non c'è ancora: `compila.mjs` mette `AZIONI_UNITS = []` finché non esiste `dev/en/azioni_en.json` (stessa forma di `azioni.json`).

## Fonti delle definizioni (controllate il 23 novembre 2026)

- Borsa Italiana, Glossario finanziario:
  - «Enterprise Value» (capitalizzazione più indebitamento netto), «Price/Earnings» (utili passati o attesi), «Price/Book Value» https://www.borsaitaliana.it/borsa/glossario/enterprise-value.html · https://www.borsaitaliana.it/borsa/glossario/price-earnings.html · https://www.borsaitaliana.it/borsa/glossario/price-book-value.html
  - «Earnings per Share» (utile al netto dei dividendi delle privilegiate, media ponderata delle azioni; base e diluito, con convertibili e stock option) https://www.borsaitaliana.it/borsa/glossario/earnings-per-share.html
  - «EV/EBITDA» https://www.borsaitaliana.it/borsa/glossario/enterprise-value-earnings-before-interest-taxes-depreciation-and-amortisation.html
  - «Dividend Discount Model» (valore = dividendi attesi attualizzati; limiti: serve un prezzo finale, i dividendi non misurano tutto) e «Gordon Growth Model» (dividendo del primo anno diviso costo del capitale meno crescita; solo per imprese in crescita costante) https://www.borsaitaliana.it/borsa/glossario/dividend-discount-model.html · https://www.borsaitaliana.it/borsa/glossario/gordon-growth-model.html
- Utile per azione diluito: principio contabile internazionale IAS 33. Opzioni: l'incasso si considera usato per ricomprare azioni al prezzo medio di mercato dell'anno, e contano solo le azioni in più. Convertibili: all'utile si riaggiungono gli interessi al netto delle imposte, alle azioni quelle della conversione. Gli strumenti che farebbero salire l'utile per azione non si contano.
- Debiti per leasing nei conti dal 2019: principio contabile internazionale IFRS 16, in vigore dagli esercizi iniziati dal 1° gennaio 2019.
- Le uguaglianze P/B = P/E × ROE e P/S = P/E × margine netto si ricavano dalle definizioni (stanno anche nei controlli di `azioni_dati.py`). Lo stesso per il P/E giusto: il modello di Gordon diviso per l'utile atteso.
- La regola «sopra e sotto devono riguardare le stesse persone», la crescita sostenibile (quota trattenuta × ROE), il valore d'impresa con privilegiate e quote di terzi, e la prudenza sulla crescita «per sempre» (non può superare quella dell'economia): sono in ogni manuale di valutazione; per esempio A. Damodaran, «Investment Valuation», e le sue dispense pubbliche (pages.stern.nyu.edu/~adamodar).
- Margine di sicurezza e l'immagine della macchina che conta i voti e della bilancia: B. Graham, «The Intelligent Investor» (l'immagine è riportata a parole nostre, come la racconta W. Buffett nelle lettere agli azionisti di Berkshire Hathaway, per esempio in quella del 1993).
- Valore equo, valore d'investimento, valore di liquidazione: sono le definizioni correnti nella pratica della valutazione (in Italia, i Principi Italiani di Valutazione).
- Niente soglie di capitalizzazione per large, mid e small cap: cambiano da mercato a mercato, e nelle lezioni lo diciamo. Niente tassi del momento: il 3% del titolo senza rischio è dichiarato come ipotesi.

## Dalla versione 61: lo standard «semplice, non banale»

Le lezioni nuove, e quelle vecchie man mano che si riscrivono, seguono `dev/SCRITTURA.md`. Le prime sono le sei che aprono il capitolo, da `az-5-01` a `az-5-06`: ognuna si apre con una trappola, ha un fatto vero con le fonti in `FONTI_AZIONI.md` e un «perché no» per ogni risposta sbagliata.

| Lezione | L'idea che rovescia | Il fatto vero |
|---|---|---|
| `az-5-01` Prezzo e valore | Il prezzo dice quanto vale; se è sceso tanto è un affare | 19 ottobre 1987: il Dow Jones perde il 22,6% in un giorno |
| `az-5-02` Di quale valore parliamo? | Un'azienda ha un solo valore | HP compra Autonomy nel 2011 e ne svaluta 8,8 miliardi nel 2012 |
| `az-5-03` Tre strade | Esiste un metodo che dà il valore giusto | WeWork nel 2019: da 47 a 10-12 miliardi in otto mesi |
| `az-5-04` La capitalizzazione | Un'azione da 4 € costa meno di una da 45 € | Il frazionamento dieci a uno di Nvidia, giugno 2024 |
| `az-5-05` L'utile per azione | Se l'utile sale, sale anche la mia parte | Apple 2015-2023: utile +82%, utile per azione +165% |
| `az-5-06` Il P/E | Un P/E basso è un affare | Cisco nel marzo 2000: P/E intorno a 200 |

Il capitolo ora dura 170 minuti (prima 165). I «calcola tu» sono 25 e i «metti a posto» 13 (prima 27 e 12): due conti facili sono diventati righe di testo, e un elenco di difetti un esercizio di giudizio. Il numero di domande non è cambiato, lezione per lezione.
