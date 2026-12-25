# Mappa di Ob1, «Obbligazioni · Prestare soldi»

Aggiornata al 25 dicembre 2026. Si legge dopo `PROMPT-MERCATI.md` e `AUTORI.md`.

- **Numeri delle lezioni**: quelli nuovi, con le tre lezioni aggiunte e approvate dal direttore dell'area (tabella qui sotto). Il corso passa da 33 a 36 lezioni.
- **Come sono stati controllati i fatti**: da questa sessione le pagine non si aprivano (rete limitata). Ogni fatto della parte 4 è stato letto nei risultati di ricerca di almeno due documenti diversi; dove si poteva, il numero è stato anche rifatto in Python (segno **✓**). Prima di mettere un link in `fonti`, chi può apra la pagina.
- **Che cosa si può dare per saputo**: solo Ba1, Ba2 e Nu1 capitoli 1 e 2. **Non** Az1: Borsa, libro degli ordini, forbice, EBITDA qui si spiegano da capo.

| Nuovo | Prima | Lezione |
|---|---|---|
| **1-2** | nuova | Un titolo senza interessi: chi lo compra? |
| 1-3 | 1-2 | Le promesse scritte in piccolo |
| **3-3** | nuova | 4% dallo Stato o 4,5% da un'azienda? |
| **5-2** | nuova | La banca va male: chi paga per primo? |
| 5-3, 5-4 | 5-2, 5-3 | spread e bilancio; uno Stato può pagare |
| tutte le altre | uguali | |

## 1. Alla fine sai fare

| Davanti a… | so… | Lezione |
|---|---|---|
| un prestito a un'azienda o allo Stato | scrivere quali euro mi tornano, e in che giorno | 1-1, 1-2 |
| un BOT, un BTP, un BTP Valore | dire in che cosa sono diversi e da dove viene il guadagno | 1-2 |
| un prezzo di 96 sullo schermo | calcolare quanti euro escono dal conto | 2-1 |
| una pubblicità «cedola 5%» | trovare il rendimento vero, dal prezzo e dalla scadenza | 3-1, 7-1 |
| due rendimenti lordi | dire quale lascia più soldi in tasca, dopo tasse e bollo | 3-3 |
| la notizia «i tassi salgono» | stimare quanto perde il mio titolo, in euro, se lo vendo | 4-1, 4-2 |
| un rating e uno spread | dire quante aziende così sono fallite in passato e quanto si perde | 5-1, 5-3 |
| un'obbligazione della mia banca | trovare a che punto della fila sono, se la banca va male | 5-2 |
| un titolo complicato (richiamabile, variabile, con dentro mille mutui) | trovare chi può cambiare le regole e chi perde per primo | 7-1, 7-3, 9-2 |
| dei soldi che servono in una data precisa | scegliere la scadenza prima del rendimento | 10-1, 10-3 |

## 2. Capitolo per capitolo

**Capitolo 1. Presto mille euro: cosa mi torna?**
- *Si entra da*: un amico ti chiede 1.000 € e promette 40 € l'anno e tutto indietro tra cinque anni. Che cosa gli fai firmare?
- *Domande*: 1 (che cosa ho in mano) e 2 (da dove vengono i soldi).
- *Dove ci si perde*: tra il 4% e i 40 €, e nell'ultimo anno, quando arrivano insieme cedola e capitale. Mostrare tutte le date, in euro. L'ultimo passo della 1-1 dica: **questo titolo si può rivendere**. Il capitolo 2 lo dà per saputo. Nella 1-3 «risultato lordo» si spiega così: quello che l'azienda guadagna in un anno prima di interessi, tasse e ammortamenti.

**Capitolo 2. Perché oggi costa 96?**
- *Si entra da*: Marco ti deve 100 € tra un anno, ma i soldi ti servono oggi. A quanto vendi il suo biglietto?
- *Domande*: 5 (quando e come riprendo i soldi) e 1.
- *Dove ci si perde*: 96 non sono euro. È il prezzo di **100 € di valore nominale**: per un titolo da 1.000 € si pagano 960 €. Va nel primo passo della 2-1, insieme a che cos'è il MOT, il mercato della Borsa di Milano dove si scambiano i titoli. Nella 2-2 dire sempre il tasso usato: 5%.

**Capitolo 3. Quanto mi rende davvero?**
- *Si entra da*: due conti deposito con lo stesso 4% scritto grande e condizioni diverse scritte piccole.
- *Domande*: 2 e 4 (quanto mi costa, tasse comprese).
- *Dove ci si perde*: tre numeri si chiamano «rendimento». Usare sempre lo stesso titolo per tutti e tre: cedola 4, cedola su prezzo 4,21, rendimento 9,47. Il rendimento a scadenza si trova provando un tasso e correggendo: è il TIR di Nu1 2-7, basta richiamarlo.

**Capitolo 4. E se i tassi salgono mentre ce l'ho?**
- *Si entra da*: hai fissato per dieci anni un affitto da incassare di 500 €. Un anno dopo le case uguali si affittano a 600. Quanto ti danno per il tuo contratto?
- *Domanda*: 3 (quanto posso perdere).
- *Dove ci si perde*: la 4-1 usa «sensibilità 6» e solo la 4-2 dice da dove viene. Nella 4-1 farla vedere con un titolo senza cedole a 6 anni: dal 3 al 3,5% il prezzo scende del 2,86%, quasi 6 × 0,5. Dire sempre: se aspetti la scadenza e il debitore paga, ricevi quello che era scritto; la perdita è di chi vende prima, e per gli altri è un guadagno a cui si rinuncia.

**Capitolo 5. E se non mi ripaga?**
- *Si entra da*: hai prestato 10 € a cento persone e due spariscono. Quanto hai perso in media? E quanto ha perso chi aveva prestato solo a una di quelle due?
- *Domande*: 3 e 6 (chi c'è dall'altra parte).
- *Dove ci si perde*: tra la perdita media (12 €) e quella di chi ci capita dentro (600 €). Tenerle nella stessa figura. **La parola «rating» manca**: oggi compare solo nell'8-4. Va spiegata nella 5-3, con la tabella dei fallimenti della parte 4.

**Capitolo 6. Perché due anni rendono meno di dieci?**
- *Si entra da*: il conto deposito. Vincoli 1.000 € per due anni al 3%, o per un anno al 2% e poi vedi?
- *Domanda*: 2.
- *Dove ci si perde*: nel dividere 1,03² per 1,02. Farlo prima in euro: 100 € diventano 106,09 in due anni; dopo il primo anno sono 102; quanto devono crescere per arrivare a 106,09? Dire che il 4% **non è una previsione**.
- *Parole da rimandare ad «A fondo»*: tasso a pronti, fattore di sconto. Nei passi dire «tasso per un anno» e «quanto vale oggi 1 €».

**Capitolo 7. Non tutte pagano allo stesso modo**
- *Si entra da*: 7-1 un contratto che solo l'altro può disdire · 7-2 ridare un prestito a rate o tutto alla fine · 7-3 il mutuo variabile, visto da chi presta · 7-4 lo sconto in negozio, che si calcola sul prezzo pieno · 7-5 lo stesso telefono comprato in un altro paese.
- *Domande*: 1, 2 e 5.
- *Dove ci si perde*: nella 7-3 si danno per saputi l'indice e il margine. Partire dal mutuo: Euribor più la parte della banca. Il titolo scende perché il suo margine è fisso (1 punto) mentre gli altri oggi ne danno 1,8.

**Capitolo 8. Dove nasce e dove si scambia?** (il più difficile)
- *Si entra da*: 8-1 chiedi 97 € fino a domani e lasci in garanzia una cosa che ne vale 100 · 8-2 lo sportello del cambio, che ha due prezzi · 8-3 dieci persone offrono in busta chiusa a quanto prestano · 8-4 una regola di condominio: chi non rispetta il requisito esce, qualunque sia il prezzo · 8-5 lo stipendio arriva il 27 e l'affitto si paga il 5 · 8-6 un ponte a pedaggio.
- *Domande*: 6, 4 e 5.
- *Dove ci si perde*: sembra un capitolo per chi lavora in banca. Aprire ogni lezione con «a te che cosa cambia»: 8-2 è il costo che paghi tu; 8-3 è da dove esce il tasso del tuo BTP; 8-4 è perché un titolo crolla senza che nessuno sia fallito.
- *Parole da rimandare*: riuso della garanzia e leva 1/h (8-1), carta commerciale (8-5), clausole di richiamo del margine: solo «A fondo».

**Capitolo 9. Cosa c'è dentro un titolo «impacchettato»?**
- *Si entra da*: dieci amici ti devono 100 € l'uno in dieci mesi, ma i soldi ti servono oggi. Vendi a qualcuno il diritto di incassare. Se due amici non pagano, chi ci rimette? Per la 9-4: l'auto a rate con la **maxirata** finale.
- *Domande*: 1, 3 e 6.
- *Dove ci si perde*: ci sono quattro soggetti (chi ha il mutuo, la banca, la società veicolo, chi compra il titolo). Dare un nome e un posto fisso nella figura a ciascuno, uguali in tutte le lezioni del capitolo.
- *Parole da rimandare*: CDO, CLO, CMO, CMBS, periodo rotativo: non servono nei passi. Obbligazione bancaria garantita: solo nella 9-1, in confronto.

**Capitolo 10. Il caso: tre obbligazioni per Nora**
- *Si entra da*: Nora ha 42 anni, 45.000 € per il rogito tra un anno e 15.000 € per i prossimi quindici (`PERSONAGGI.md`).
- *Domande*: tutte e sei, su una proposta mai vista.
- *Dove ci si perde*: nella 10-2, tra «rende di più» e «è più rischiosa». Tenere due colonne: quello che si è mosso per tutti, quello che si è mosso solo per Velonda.

### Confini con gli altri corsi

Lo stesso tema torna in più corsi. Qui il taglio di ognuno, così chi studia non rilegge la stessa lezione.

- **Forbice**: 8-2 è il mercato dove il prezzo lo chiedi a tre operatori, e i titoli vecchi o piccoli costano di più. Az1 6-2 e Fo1 3-1 parlano di Borsa.
- **Chi perde per primo**: 5-2 è una banca che va male, 9-2 sono le fasce di un titolo fatto di mutui. Al1 4-2 è un'azienda che non riesce a pagare due prestiti.
- **Copertura**: qui è quante volte bastano i soldi (5-3 interessi, 8-6 e 9-4 rate). Sta dalla parte di **chi presta**. Al1 3-2 la guarda trimestre per trimestre, da chi gestisce l'opera. In De1 «copertura» è un'altra cosa.
- **Tasse**: 3-3 è il confronto tra 12,5% e 26% su titoli alla pari. IT1 1-1 riprende il tema con altri numeri (3,50 e 2,96).
- **Il ponte**: 8-6 chiede chi risponde del debito. Il ponte di Al1 3-1 chiede che cosa succede al guadagno se passano meno auto.
- **Giochi cambiati**: 9-4 diventa «trattativa», perché la 10-1 è già una scelta.

## 3. Le parole

**Le definizioni sono quelle di `parole-mercati.md`**, uguali per tutti i corsi: se cambi una parola, si cambia prima lì. Restano quelle di Ba1, Ba2 e Nu1, con la stessa definizione: **obbligazioni e azioni** (Ba2-1-2), **valore attuale** (Nu1-1-1), **rendita** (Nu1-2-1), **TIR** (Nu1-2-7), **ammortamento** (Nu1-2-4), **tasso di riferimento** (Ba2-7-1), **tasso di cambio** (Ba2-7-2), **spread** e **punto base** (Ba2-8-3), **perdita attesa** (Ba1-7-1), **orizzonte** (Ba2-1-4), **liquidità** (Ba1-2-2), **patrimonio netto** (Ba2-6-1).

| Parola | Inglese | Definizione | Esempio o nota | Lezione |
|---|---|---|---|---|
| cedola | coupon | Gli interessi che un'obbligazione paga a date fisse. | il 4% di 1.000 € sono 40 € l'anno | 1-1 |
| mercato secondario | secondary market | Dove gli investitori si scambiano titoli che esistono già. | una frase: «si può rivendere»; poi 8-2 | 1-1 |
| scadenza | maturity, expiry | Il giorno in cui un titolo o un contratto finisce. |  | 1-1 |
| valore nominale | face value | La cifra scritta sul titolo: ci si calcolano gli interessi, e torna alla scadenza. | 1.000 € | 1-1 |
| BOT | Treasury bill | Titolo dello Stato italiano che dura al massimo un anno e non paga cedole. | all'asta del 10/12/2026: 96,865 per 100 | 1-2 |
| BTP | Italian government bond | Titolo dello Stato italiano che dura più di un anno e paga cedole a date fisse. | di solito una cedola ogni sei mesi | 1-2 |
| BTP Valore | — | BTP venduto solo ai piccoli risparmiatori, con cedole che salgono nel tempo. | ottobre 2026: 3,75 · 4,20 · 4,75%, una cedola ogni tre mesi | 1-2 |
| emittente | issuer | Chi ha creato il titolo e deve mantenere quello che c'è scritto: Stato, banca o azienda. |  | 1-2 |
| premio fedeltà | loyalty bonus | Una somma in più, presente solo in alcuni titoli, per chi li tiene dall'inizio alla fine. | 0,8% a marzo 2026, niente a ottobre | 1-2 |
| titolo legato all'inflazione | inflation-linked bond | Un titolo che paga di più quando i prezzi salgono, secondo la regola scritta nel contratto. | solo in «A fondo» | 1-2 |
| titolo senza cedole | zero-coupon bond | Un titolo che nel mezzo non paga niente: compri a meno e alla fine ricevi il nominale. | il BOT | 1-2 |
| clausola | covenant | Una promessa o un divieto scritto nel contratto, per proteggere chi ha prestato. | debito al massimo 3 volte il guadagno di un anno | 1-3 |
| EBITDA | EBITDA | Quello che resta delle vendite prima di ammortamenti, interessi e tasse. | solo a parole: Ob1 non chiede Az1 | 1-3 |
| prospetto | prospectus | Il documento ufficiale che dice chi emette il titolo, come paga e che cosa può andare male. |  | 1-3 |
| corso secco | clean price | Il prezzo sullo schermo, senza gli interessi già maturati. | 96 | 2-1 |
| corso tel quel | dirty price | Il prezzo che paghi davvero: corso secco più rateo. | 96 + 1,50 = 97,50 | 2-1 |
| rateo | accrued interest | Gli interessi maturati dall'ultima cedola: li paghi a chi ti vende il titolo. | 1,50 | 2-1 |
| alla pari | at par | Un titolo è alla pari quando il suo prezzo è uguale al valore nominale, cioè 100. |  | 2-2 |
| valore attuale | present value | Quanto vale oggi una somma che arriva dopo. Portarla indietro nel tempo si dice scontare. | richiamo di Nu1-1-1 | 2-2 |
| titolo poco scambiato | illiquid security | Un titolo che pochi comprano e vendono: per uscire in fretta accetti un prezzo più basso. |  | 2-3 |
| rendimento a scadenza | yield to maturity | Il guadagno annuo se tieni l'obbligazione fino alla fine e reinvesti le cedole a quel tasso. | 9,47%; la seconda metà si spiega in 3-2 | 3-1 |
| rendimento immediato | current yield | La cedola di un anno divisa per il prezzo. | 4 ÷ 95 = 4,21% | 3-1 |
| tasso interno (TIR) | internal rate of return, IRR | Il tasso che fa valere uguale quello che ricevi e la fila dei pagamenti. | richiamo di Nu1-2-7 | 3-1 |
| reinvestimento | reinvestment | Rimettere al lavoro i soldi appena arrivati, al tasso che trovi quel giorno. |  | 3-2 |
| imposta di bollo | stamp duty | Lo 0,20% l'anno sul valore dei tuoi investimenti: la paghi anche se hai perso. | su 10.000 € sono 20 € | 3-3 |
| ritenuta | withholding tax | La tassa che la banca toglie prima di darti i soldi. | di 400 € ne arrivano 350 | 3-3 |
| duration modificata (sensibilità) | modified duration | Di quanto si muove il prezzo, in percentuale, se il rendimento cambia di un punto. | nei passi si dice «sensibilità»: 6 | 4-1 |
| duration | duration | Quanti anni aspetti in media i tuoi soldi, dando più peso ai pagamenti che valgono di più. |  | 4-2 |
| convessità | convexity | A pari movimento dei tassi, il prezzo di un'obbligazione sale più di quanto scende. | −9,4% e +10,6% | 4-3 |
| insolvenza | default | Il debitore non paga quello che deve, o non lo paga in tempo. |  | 5-1 |
| quota recuperata | recovery rate | La parte di un prestito che torna indietro dopo l'insolvenza. | il 40%: 400 € su 1.000 | 5-1 |
| bail-in | bail-in | Le perdite di una banca le pagano prima i soci e poi chi le ha prestato soldi, per legge. |  | 5-2 |
| debito subordinato | subordinated debt | Un prestito rimborsato solo dopo gli altri debiti: rischia di più e rende di più. | nei titoli: «obbligazione subordinata» | 5-2 |
| copertura degli interessi | interest coverage | Quante volte il risultato di un anno basta a pagare gli interessi. | 30 ÷ 10 = 3 | 5-3 |
| rating | credit rating | Il voto di un'agenzia su quanto è probabile che un debitore paghi. | da AAA a D | 5-3 |
| ristrutturazione del debito | debt restructuring | Chi non ce la fa cambia le regole del debito: meno soldi, più tardi, o tutti e due. |  | 5-4 |
| curva dei tassi | yield curve | I rendimenti dello stesso debitore messi in fila, dalla scadenza più vicina alla più lontana. |  | 6-1 |
| tasso a pronti | spot rate | Il tasso di oggi per un solo pagamento, a una certa scadenza. | nei passi: «tasso per un anno, per due anni» | 6-1 |
| tasso a termine | forward rate | Il tasso di un periodo futuro, ricavato dai tassi di oggi: non è una previsione. | il 4% del secondo anno | 6-1 |
| fattore di sconto | discount factor | Quanto vale oggi 1 € che arriva in una certa data. | nei passi: «quanto vale oggi 1 €» | 6-2 |
| tasso alla pari | par rate | La cedola che fa valere 100 un titolo nuovo il giorno in cui nasce. | 2,99% | 6-2 |
| rendimento al peggio | yield to worst | Il più basso tra i rendimenti a tutte le date in cui il titolo può finire. | 1,9% | 7-1 |
| richiamo del titolo | call provision | Il diritto di chi ha emesso il titolo di ridarti i soldi prima della scadenza. |  | 7-1 |
| rimborso unico | bullet repayment | Il capitale torna tutto insieme l'ultimo giorno, e nel mezzo arrivano solo interessi. | 25.000 € di interessi | 7-2 |
| margine di un titolo variabile | quoted margin | I punti fissi che un titolo paga in più del tasso che segue. | 1 punto sopra l'indice | 7-3 |
| tasso di sconto (dei titoli brevi) | discount rate | Il guadagno diviso il rimborso, non il prezzo pagato, e riportato a un anno. | 2 su 100 in 180 giorni: 4,00% | 7-4 |
| legge applicabile | governing law | La legge, scritta nel contratto, che il giudice usa se qualcosa va storto. |  | 7-5 |
| pronti contro termine | repo | Vendi titoli oggi e ti impegni a ricomprarli dopo: è un prestito con garanzia. |  | 8-1 |
| scarto di garanzia | haircut | Quanto il prestito è più piccolo della garanzia, in percentuale. | 97 su 100: 3% | 8-1 |
| denaro e lettera | bid, ask | Denaro è il prezzo a cui puoi vendere subito, lettera quello a cui puoi comprare subito. | 99,00 e 99,40 | 8-2 |
| forbice | bid-ask spread | La differenza tra il prezzo a cui compri e quello a cui vendi nello stesso momento. | 99,40 − 99,00 = 0,40 | 8-2 |
| asta a prezzi multipli | multiple-price auction | Asta in cui ognuno di quelli accettati paga il prezzo che ha offerto. | così si vendono i BOT | 8-3 |
| asta a prezzo unico (marginale) | uniform-price auction | Asta in cui tutti quelli che ottengono il titolo pagano lo stesso prezzo: l'ultimo accettato. | così si vendono i BTP | 8-3 |
| mercato primario | primary market | Dove un titolo nasce: i soldi vanno a chi lo emette. |  | 8-3 |
| investment grade | investment grade | I voti più alti delle agenzie, da BBB− in su. Sotto si parla di alto rendimento. | Baa3 per Moody's; sotto, *high yield* | 8-4 |
| linea di credito | credit line | Soldi che la banca tiene pronti per te, fino a una cifra e a certe condizioni. |  | 8-5 |
| rischio di rinnovo | rollover risk | Il debito scade e nessuno te ne fa uno nuovo, o solo a un tasso molto più alto. | poi 9-4 | 8-5 |
| copertura del debito | DSCR | I soldi disponibili per la rata, divisi per la rata: sotto 1 non bastano. | 12 ÷ 10 = 1,2 | 8-6 |
| debito garantito dalle entrate | revenue bond | Un debito ripagato solo dagli incassi di un'opera, per esempio i pedaggi. |  | 8-6 |
| cartolarizzazione | securitisation | Tanti prestiti messi insieme e trasformati in titoli: li ripagano le rate di chi ha i prestiti. |  | 9-1 |
| società veicolo | special purpose vehicle, SPV | Una società separata, nata solo per comprare quei prestiti ed emettere i titoli. |  | 9-1 |
| tranche | tranche | Una fascia di titoli con il suo turno: le perdite colpiscono prima quella più in basso. | cuscinetto da 8, fascia protetta da 92 | 9-2 |
| rimborso anticipato | prepayment | Chi ha un prestito lo restituisce prima della data prevista. |  | 9-3 |
| vita media | average life | Dopo quanti anni, in media, torna ogni euro di capitale. | 2,9 | 9-3 |
| maxirata finale | balloon payment | L'ultima rata, molto più grande delle altre, che contiene quasi tutto il capitale. |  | 9-4 |
| rapporto prestito/valore | loan-to-value, LTV | Il debito diviso quanto vale la cosa data in garanzia. | 60 su 100 = 60% | 9-4 |

**Parole che sembrano normali e qui vogliono dire altro**: *recupero* (in Ba2-2-1 è il guadagno che serve per tornare in pari: qui dire sempre **quota recuperata**) · *spread* (quello del mutuo non cambia, quello tra due titoli sì; tra prezzo di acquisto e vendita dire **forbice**) · *corso* (prezzo) · *denaro* (il prezzo a cui vendi tu) · *premio* · *sconto* · *margine* (qui: i punti fissi sopra il tasso; in Az1 e De1 è un deposito) · *richiamo* (qui: chi ha emesso ti rimborsa prima; in Az1 e De1 è «versa altri soldi», in Al1 è «il fondo ti chiede la parte promessa») · *pari* · *copertura* (qui: quante volte paghi gli interessi; in De1 è una protezione).

## 4. Fatti controllati

| Che cosa | Valore | Data | Fonte | Lezioni | Rivedere |
|---|---|---|---|---|---|
| Tassi BCE | depositi **2,75%**, rifinanziamento principale 2,90%, marginale 3,15% (+0,25) | deciso il 17/12/2026, dal 23/12 | [BCE, sul sito Banca d'Italia](https://www.bancaditalia.it/media/bce-comunicati/documenti/2026/ecb-mp261217-it.pdf) · [Open](https://www.open.online/2026/12/17/bce-rialzo-tassi-25-punti-base-inflazione-pil-eurozona/) | 4-1, 7-3 | a ogni riunione |
| BTP e Bund a 10 anni | 4,16% e 3,14%: spread **102 punti ✓** (il 18/12: 4,19 e 3,18; il 22/12: BTP **4,28%** e spread **105**, [ANSA](https://www.ansa.it/sito/notizie/topnews/2026/12/22/lo-spread-btp-bund-chiude-in-rialzo-a-105-punti-base_60bb59c4-4158-432b-a817-d085eb979052.html)) | 17/12/2026 | [Teleborsa](https://www.teleborsa.it/News/2026/12/17/titoli-di-stato-rendimenti-in-leggero-aumento-in-europa-59.html) · [Milano Finanza, 18/12](https://www.milanofinanza.it/investimenti-trading/rendimenti-dei-titoli-di-stato-stabili-202612181447107848) | 5-3, 6-1 | alla pubblicazione |
| BTP a 2 anni, in asta | cedola 3%, prezzo 99,31, rendimento **3,40%** | 25/11/2026 | [Banca d'Italia](https://www.bancaditalia.it/media/comunicati/documenti/2026-02/cs_aste_BTP_BTPei_25112026.pdf) · [Teleborsa](https://www.teleborsa.it/News/2026/11/25/tesoro-colloca-btp-biennali-per-2-miliardi-con-rendimento-in-calo-e-btpei-per-1-5-miliardi-123.html) | 6-1 | gennaio 2027 |
| Titolo tedesco a 2 anni, in asta | rendimento medio **3,03%** | 8/12/2026 | [Bundesbank](https://www.bundesbank.de/resource/blob/945118/587da49262a8e9a71a999937032ba42a/472B63F073F071307366337C94F8C870/2026-12-08-tenderergebnis-download.pdf) · [Finanzagentur](https://www.deutsche-finanzagentur.de/fileadmin/user_upload/Pressenotiz/Imported/20261208_PN_Zut_1_A_BKO_DE000BU22155_en.pdf) | 6-1 | gennaio 2027 |
| BOT a 12 mesi, in asta | prezzo **96,865**, 365 giorni, rendimento **3,192% ✓** (anno di 360 giorni); 9,5 miliardi | 10/12/2026 | [Tesoro](https://www.dt.mef.gov.it/export/sites/sitodt/modules/documenti_it/debito_pubblico/risultati_aste/risultati_aste_bot_12_mesi/BOT-12-Mesi-Risultati-Asta-10.12.2026.pdf) · [Banca d'Italia](https://www.bancaditalia.it/media/comunicati/documenti/2026-02/cs-asta-BOT-10122026.pdf) | 1-2, 6-1, 7-4 | prossima asta |
| BTP a 10 anni, in asta | ottobre 2036, cedola 4%, prezzo **97,74**, rendimento **4,33% ✓**; chiesti 5,32 miliardi, dati 3,5 | 27/11/2026 | [Banca d'Italia](https://www.bancaditalia.it/media/comunicati/documenti/2026-02/cs-aste-27.11.26.pdf) · [Tesoro](https://www.dt.mef.gov.it/it/news/2026/risultati_aste_mlt_27_11_2026.html) | 1-2, 3-1, 6-1, 8-3 | prossima asta |
| BTP a 3, 5 e 7 anni, in asta | **3,37%**, **3,84% ✓** (cedola 3,95, prezzo 100,65), **3,86%** | 11/12, 27/11, 11/12/2026 | [Tesoro, dati](https://www.dt.mef.gov.it/it/debito_pubblico/dati_statistici/) · [Teleborsa](https://www.teleborsa.it/News/2026/12/11/aste-btp-collocati-5-miliardi-di-euro-con-rendimenti-in-calo-91.html) | 6-1 | prossima asta |
| BTP Valore, 8ª emissione | 5 anni (27/10/2031), cedola ogni 3 mesi: **3,75%** anni 1-2, **4,20%** anni 3-4, **4,75%** anno 5. Senza premio finale. Rende circa 4,17% ✓ | 23/10/2026 | [MEF](https://www.mef.gov.it/ufficio-stampa/comunicati/2026/BTP-Valore-conclusa-la-doppia-emissione-con-una-raccolta-di-oltre-165-miliardi-di-euro.-Rivisti-al-rialzo-i-tassi-cedolari/) · [Borsa Italiana](https://www.borsaitaliana.it/borsa/notizie/teleborsa/finanza/mef-riviste-al-rialzo-le-cedole-fino-al-475-per-btp-valore-al-2270-per-btp-valore-insieme-147_2026-10-23_TLB.html) | 1-2 | nuova emissione |
| BTP Valore Insieme | stesse date, una cedola sola alla fine: **22,70%**. Sono il **4,18%** l'anno ✓, non 4,54. Raccolta dei due: 16,6 miliardi, 560.029 contratti | 23/10/2026 | le stesse due righe sopra | 3-2, 1-2 | nuova emissione |
| Premio fedeltà | marzo 2026: BTP Valore a 6 anni, 2,60 · 3,20 · 3,80%, **premio 0,8%** a chi lo tiene dall'inizio alla fine. Dipende dall'emissione: a ottobre non c'era | 6/3/2026 | [MEF](https://www.mef.gov.it/ufficio-stampa/comunicati/2026/BTP-Valore-conclusa-la-settima-emissione-con-una-raccolta-di-oltre-16-miliardi-di-euro/) · [Tesoro](https://www.dt.mef.gov.it/it/tema_del_mese/tema_mese0044.html) | 1-2 | nuova emissione |
| BTP Italia Sì | 5 anni, tasso fisso **1,60%** più l'inflazione italiana, premio 0,6%, da 1.000 € | 19/6/2026 | [FinanzaOnline](https://www.finanzaonline.com/notizie/btp-italia-si-raccolti-884-miliardi-tasso-minimo-garantito-confermato-all160) · [Morningstar](https://global.morningstar.com/it/obbligazioni/btp-italia-s-cosa-sapere-sul-nuovo-titolo-indicizzato-allinflazione) | 1-2 (A fondo) | nuova emissione |
| Quanto serve per cominciare | BOT e BTP: **1.000 €**. Ma lo stesso Stato ha un titolo del 2035 per professionisti da **100.000 €** | 2026 | [MEF, comunicato BOT](https://www.mef.gov.it/export/sites/MEF/ufficio-stampa/comunicati/2026/documenti/comunicato_0129.pdf) · [Borsa Italiana, BOT](https://www.borsaitaliana.it/borsa/obbligazioni/mot/bot/scheda/IT0005793499-MOTX.html?lang=it) · [scheda del titolo 2035](https://www.borsaitaliana.it/borsa/obbligazioni/mot/euro-obbligazioni/scheda/XS3041419642-MOTX.html?lang=it) | 1-2, 7-5 | dicembre 2027 |
| Obbligazione di un'azienda per tutti | Eni, gennaio 2023: 5 anni, 4,30%, pezzi da 1.000 €, minimo 2.000 €; 2 miliardi, oltre 300.000 richieste | 2023 | [Eni](https://www.eni.com/it-IT/media/comunicati-stampa/2023/01/grande-successo-prime-obbligazioni-eni-sostenibilita-pubblico-italia-valore-2-miliardi-euro.html) · [PMI.it](https://www.pmi.it/finanza/risparmio/400323/bond-eni-per-piccoli-risparmiatori-al-via-tasso-minimo-430.html) | 7-5 | è storia |
| Aste del Tesoro | BTP: **asta marginale**, un prezzo per tutti, il più basso accettato. BOT: ognuno riceve il rendimento **che ha chiesto**. Partecipano solo gli operatori autorizzati | 2026 | [Tesoro, modalità d'asta](https://www.dt.mef.gov.it/export/sites/sitodt/modules/documenti_it/debito_pubblico/normativa_spalla_destra/Modalitx_di_svolgimento_delle_aste_.pdf) · [Tesoro, domande frequenti](https://www.dt.mef.gov.it/it/debito_pubblico/titoli_di_stato/investire_titoli/) | 8-3 | gennaio 2028 |
| Quanto costa sottoscrivere | BTP all'emissione: zero. BOT: al massimo lo 0,15% se dura almeno 271 giorni (0,10 · 0,05 · 0,03% se dura meno). Dopo, sul mercato: quello che chiede la tua banca | decreto 15/1/2015 | [Tesoro, BOT](https://www.dt.mef.gov.it/modules/documenti_it/debito_pubblico/titoli_di_stato/BOT_-_Buoni_Ordinari_del_Tesoro_.pdf) · [Tesoro, domande BTP Valore](https://www.dt.mef.gov.it/it/debito_pubblico/emissioni_retail/btp_valore/btp_valore_faq/) | 1-2, 3-3 | dicembre 2027 |
| Tasse sugli interessi e sui guadagni | **12,5%** titoli di Stato italiani, buoni postali, Stati esteri nella lista approvata, organismi internazionali. **26%** aziende e banche | in vigore dal 1/7/2014 | [Agenzia delle Entrate, circ. 19/E 2014](https://www.agenziaentrate.gov.it/portale/documents/20143/298850/Circolare+n19E+del+27+giugno+2014_Cir19e+del+27+06+14.pdf/429c76f6-6236-4071-79ae-65af4aadd134) · [Tesoro, 6/10/2026](https://www.dt.mef.gov.it/it/debito_pubblico/emissioni_retail/btp_valore/btp_valore_faq/) | 3-3, 7-5 | **gennaio 2027** |
| Imposta di bollo sui titoli | **0,20%** l'anno sul valore di mercato, senza soglia sotto la quale non si paga | dal 2014 | [Ipsoa](https://www.ipsoa.it/documents/quotidiano/2019/09/11/imposta-bollo-comunicazioni-prodotti-finanziari-comunicazioni-presumono-inviate) · [Fiscoetasse](https://www.fiscoetasse.com/approfondimenti/10563-imposta-di-bollo-deposito-titoli.html) | 3-3 | **gennaio 2027** |
| Titoli di Stato e ISEE | fuori dal calcolo fino a **50.000 €** per famiglia. Niente imposta di successione | dal 3/4/2025 | [INPS](https://www.inps.it/it/it/inps-comunica/notizie/dettaglio-news-page.news.2025.03.isee-da-aprile-i-titoli-di-stato-sono-esclusi-dal-calcolo.html) · [Ministero del Lavoro](https://lavoro.gov.it/stampa-e-media/comunicati/pagine/da-aprile-esclusione-titoli-di-stato-isee) · [Tesoro, successione](https://www.dt.mef.gov.it/it/debito_pubblico/emissioni_retail/btp_valore/btp_valore_faq/) | 3-3 (A fondo) | gennaio 2028 |
| La scheda sul MOT, riga per riga | Prezzo di riferimento (con la data) · Prezzo ufficiale · Rateo lordo e netto · Rendimento effettivo a scadenza lordo e netto · Duration modificata · Lotto minimo · Data godimento · Corso secco o tel quel · Base di calcolo ACT/ACT | 2026 | [scheda BTP](https://www.borsaitaliana.it/borsa/obbligazioni/mot/btp/scheda/IT0005425233-MOTX.html) · [scheda rendimenti](https://www.borsaitaliana.it/borsa/obbligazioni/mot/obbligazioni-in-euro/rendimenti-effettivi.html?isin=IT0003256820&mic=MOTX&lang=it) | 2-1, 3-1, 4-1 | dicembre 2027 |
| Corso secco e tel quel | tasso fisso: prezzo **senza** interessi, il rateo si aggiunge quando si paga. Titoli senza cedole: prezzo **tutto compreso** (tel quel). BTP: si contano i giorni veri del periodo | 2026 | [Borsa Italiana, il MOT](https://www.borsaitaliana.it/obbligazioni/formazione/ilmercatomot-lastrutturaelecaratteristichedelmercato/ilmot-strutturaesegmentazione.htm) · [scheda BTP](https://www.borsaitaliana.it/borsa/obbligazioni/mot/btp/scheda/IT0005565400-MOTX.html?lang=it) | 2-1 | dicembre 2027 |
| Quando si paga | due giorni lavorativi dopo l'ordine (T+2); dall'**11/10/2027** sarà uno solo | 2026 | [ESMA](https://www.esma.europa.eu/node/235946) · [Consob](https://www.consob.it/web/consob-and-its-activities/t-1-settlement-cycle) | 2-1 | ottobre 2027 |
| Rating dell'Italia | S&P **BBB+** (prospettive positive, 13/11/2026) · Fitch **BBB+** (stabili, 11/9) · Moody's **Baa2** (stabili, 25/9) · Morningstar DBRS **A (low)** (stabili, ottobre) | dicembre 2026 | [AGI, S&P](https://www.agi.it/economia/news/2026-11-13/standard-poor-rating-italia-40020624/) · [AGI, Fitch](https://www.agi.it/economia/news/2026-09-11/fitch-rating-italia-39013657/) · [FIRSTonline, Moody's](https://www.firstonline.info/en/moodys-promuove-litalia-rating-confermato-a-baa2-e-pil-2026-rivisto-al-08/) · [Teleborsa, DBRS](https://www.teleborsa.it/News/2026/10/19/italia-morningstar-dbrs-conferma-il-rating-a-low-con-trend-stabile-11.html) · [riepilogo](https://www.orafinanza.it/it/rating-italia-s%26p-fitch-moody-dbrs/) | 5-3, 5-4, 8-4 | a ogni revisione |
| Confine tra i due gruppi di voti | da **BBB−** in su (S&P, Fitch) o **Baa3** (Moody's) è *investment grade* | 2025 | [Osservatorio CPI](https://osservatoriocpi.unicatt.it/pubblicazioni/2025/le-agenzie-di-rating-come-valutano-l-italia-nel-contesto-globale.html) · [Il Sole 24 Ore](https://en.ilsole24ore.com/art/moody-s-promotes-italy-baa2-rating-AHyY5gtD) | 5-3, 8-4 | stabile |
| Aziende fallite, per voto (S&P, tutto il mondo) | in 1, 5 e 10 anni: **A** 0,05 · 0,39 · 1,03% — **BBB** 0,14 · 1,36 · 2,86% — **BB** 0,56 · 5,75 · 10,44% — **B** 2,93 · 15,60 · 22,02% — **CCC/C** 26,12 · 46,53 · 50,43% | media 1981-2024 | [InvestmentGrade.com](https://investmentgrade.com/bond-ratings/) · [CoinLaw](https://coinlaw.io/corporate-bond-default-statistics/), che riportano la tabella 24 di [S&P](https://www.spglobal.com/ratings/en/research/articles/250327-default-transition-and-recovery-2024-annual-global-corporate-default-and-rating-transition-study-13452126) | 5-1, 5-3, 8-4 | primavera 2027 |
| Quanto si recupera | circa **40%** in media sulle obbligazioni (Stati Uniti). Ma cambia molto: 38% nel 2009 | 2023; 2010 | [S&P](https://spglobal.com/ratings/en/research/articles/231215-default-transition-and-recovery-u-s-recovery-study-loan-recoveries-persist-below-their-trend-12947167) · [Banca centrale australiana](https://www.rba.gov.au/publications/fsr/2010/mar/box-a.html) | 5-1 | primavera 2027 |
| Se una banca va male, chi perde e in che ordine | 1 azioni · 2 altri titoli di capitale · 3 subordinate · 4 obbligazioni ordinarie (prima le «senior non preferred») · 5 depositi **oltre** 100.000 € di persone e piccole imprese. Sotto 100.000 €: protetti | d.lgs. 180 e 181/2015 | [Banca d'Italia](https://www.bancaditalia.it/media/approfondimenti/2015/gestione-crisi-bancarie/) · [guida ABI-consumatori](https://www.dirittobancario.it/wp-content/uploads/sites/default/files/allegati/guida_abi-consumatori_sul_bail-in.pdf) | 5-2 | con la riga sotto |
| Riforma europea in arrivo | regolamento 2026/808, direttive 2026/806 e 2026/804, uscite il 20/4/2026: si applicano in generale dall'**11/5/2028** | 2026 | [Ashurst](https://www.ashurst.com/en/insights/eu-resolution-framework-reform-key-changes-for-banks-under-the-cmdi-package/) · [EBA](https://www.eba.europa.eu/sites/default/files/2026-12/d7eb175b-f911-4171-90a7-7b14676ca6db/Crisis%20Management%20and%20Deposit%20Insurance%20Roadmap%20under%20BRRD3%20mandates.pdf) | 5-2 | maggio 2028 |
| Taglio minimo dei titoli delle banche | subordinate nuove: almeno **200.000 €** l'una; senior non preferred: **150.000 €** | art. 12-ter TUB | [Brocardi](https://www.brocardi.it/testo-unico-bancario/titolo-ii/capo-i/art12ter.html) · [Altalex](https://www.altalex.com/documents/news/2018/02/08/testo-unico-delle-leggi-in-materia-bancaria-e-creditizia-titolo-ii) | 5-2 | dicembre 2027 |
| Quattro banche, novembre 2015 | Banca Marche, Banca Etruria, CariFerrara, CariChieti: subordinate azzerate, circa 10.500 clienti. Poi un fondo per i rimborsi, con requisiti | 2015-2016 | [Banca d'Italia](https://www.bancaditalia.it/media/approfondimenti/2016/d-e-r-quattro-banche/index.html) · [Teleborsa](https://www.teleborsa.it/News/2015/12/15/crac-banche-il-tesoro-quantifica-il-danno-delle-obbligazioni-subordinate-127.html) | 5-2 | è storia |
| Grecia, marzo 2012 | **−53,5%** sul nominale; aderisce circa il 97% dei privati; la perdita vera, contando il tempo, è intorno al 75% | 2012 | [Fondo salva-Stati (ESM)](https://www.esm.europa.eu/publications/2012-private-sector-involvement-greece) · [Banca centrale australiana](https://www.rba.gov.au/publications/smp/2012/may/box-b.html) | 5-4 | è storia |
| Cartolarizzazioni in Italia | legge 130/1999: i prestiti ceduti stanno in un patrimonio separato. Chi li cede deve tenere almeno il **5%** del rischio (reg. UE 2017/2402) | in vigore | [Normattiva](https://www.normattiva.it/eli/id/1999/05/14/099G0212/CONSOLIDATED) · [Camera](https://documenti.camera.it/Leg19/Dossier/Pdf/FI0037.Pdf) | 9-1, 9-2 | dicembre 2027 |

## 5. Storie vere (una per capitolo)

| Cap. | Storia | Che cosa insegna |
|---|---|---|
| 1 | **Parmalat, 2003.** Nei conti c'erano 3,95 miliardi in una banca di New York: il documento era falso. Il debito vero era circa 14 miliardi, 10 raccolti con obbligazioni. [SEC](https://www.sec.gov/enforcement-litigation/litigation-releases/lr-18527) · [AGI](https://www.agi.it/economia/news/2022-01-01/ascesa-caduta-calisto-tanzi-invento-parmalat-15088084/) | le cedole puntuali non dicono se il debitore è sano (1-3) |
| 2 | nessuna: i casi piccoli bastano | |
| 3 | **BTP Valore Insieme, ottobre 2026.** Una cedola sola, 22,70% dopo cinque anni. Diviso cinque fa 4,54, ma l'anno rende il 4,18%. Fonti nella parte 4 | un totale di cinque anni non si divide per cinque |
| 4 | **BTP settembre 2051, cedola 1,70%.** In asta a ottobre 2021 costava 100,43. Il 14/10/2026 il prezzo era 53,78, con rendimento 5,01%: **−46%**, e lo Stato ha pagato tutte le cedole. [Borsa Italiana](https://www.borsaitaliana.it/borsa/obbligazioni/mot/btp/scheda/IT0005425233-MOTX.html) · [Investire Oggi](https://www.investireoggi.it/btp-2051-emissione-2020-condizioni-oggi/) ✓ | un debitore che paga e un prezzo che crolla. Era la curva dei tassi, non il fallimento |
| 5 | **Argentina, 2001.** Circa 450.000 risparmiatori italiani coinvolti. Lo scambio del 2005 valeva il 26-30% del debito. Nel 2016 i circa 50.000 rimasti fuori hanno avuto il 150% del capitale, dopo quindici anni. [ANSA](https://www.ansa.it/amp/english/news/2016/04/22/final-deal-for-italian-holders-of-argentine-bonds_e02486a9-1006-43df-9f1a-893e41e81ab1.html) · [Congresso USA](https://stuff.mit.edu/afs/sipb.mit.edu/contrib/wikileaks-crs/wikileaks-crs-reports/RL32637.pdf) | uno Stato può non pagare, e non c'è un tribunale fallimentare (5-4) |
| 6 | **Italia, 29 novembre 2011.** In asta i 3 anni rendono il 7,89% e i 10 anni il 7,56%. [FinanzaOnline](https://www.finanzaonline.com/?p=285239) · [Fiscal Focus](https://www.fiscal-focus.it/news-24/titoli-stato-volano-rendimenti-per-btp-in-asta-top-dal-1997,3,44218) | la curva può essere rovesciata: chi ha paura del presto chiede di più sul presto |
| 7 | **Santander, 12 febbraio 2019.** Tutti si aspettavano il rimborso di 1,5 miliardi alla prima data. La banca non lo fa: le conviene tenerli. [Bloomberg](https://www.bloomberg.com/news/articles/2019-02-12/santander-skips-coco-call-in-nasty-surprise-for-bond-investors) · [S&P](https://www.spglobal.com/marketintelligence/en/mi/research-analysis/capital-markets-weekly-contingent-capital-faces-reassessment.html) | il richiamo lo decide chi ha emesso, e fa i suoi interessi (7-1) |
| 8 | **Lehman, settembre 2008.** Fallisce, e un fondo monetario che aveva i suoi titoli a breve scende sotto 1 dollaro per quota. Molti riprendono i soldi dai fondi simili, e quel mercato si blocca. A ottobre i titoli Lehman valgono 8,625 su 100. [BRI](https://bis.org/publ/qtrpdf/r_qt0812x.htm) · [Risk.net](https://risk.net/node/1519500) | anche chi è sano può non riuscire a rinnovare un debito breve (8-5) |
| 9 | **Mutui americani, 2006.** Moody's dà il voto più alto a 869 miliardi di dollari di titoli fatti con i mutui. L'83% viene poi declassato. [HuffPost, atti dell'inchiesta](https://www.huffpost.com/entry/fcic-testimony-warren-buf_n_597355) · [Wikipedia, con le fonti](https://www.wikipedia.org/wiki/Credit_rating_agencies_and_the_subprime_crisis) | la fascia protetta regge se i prestiti non vanno male tutti insieme (9-2) |
| 10 | **Silicon Valley Bank, marzo 2023.** Titoli sicuri ma lunghi, tassi saliti, clienti che rivogliono i soldi. Vende 21 miliardi di titoli e ne perde 1,8; il giorno dopo chiedono 42 miliardi. [Federal Reserve](https://www.federalreserve.gov/publications/2023-april-svb-executive-summary.htm) · [Fortune](https://fortune.com/2023/03/11/silicon-valley-bank-run-42-billion-attempted-withdrawals-in-one-day/) | il titolo giusto con la data sbagliata: lo stesso errore che Nora evita (10-1) |

## 6. Errori da non scrivere

| Falso o detto a metà | Giusto |
|---|---|
| «Se tieni il BTP fino alla fine non perdi mai.» | Ricevi il nominale **se lo Stato paga**. Se l'hai comprato a 106 perdi 6 sul capitale, e i prezzi intanto sono saliti. |
| «Il BTP rende il 4%.» | 4% è la cedola. Quanto rende dipende dal prezzo: a 97,74 rende il 4,33%. |
| «Il rendimento a scadenza è quello che prendi.» | Solo se tieni fino alla fine, se il debitore paga e se reinvesti le cedole allo stesso tasso. |
| «Il prezzo è 96, quindi pago 96 €.» | 96 ogni 100 di nominale, più il rateo. Il minimo di un BTP è 1.000 € di nominale. |
| «Il rateo è un costo.» | Lo anticipi al venditore e ti torna con la prima cedola, che incassi intera. |
| «Il BTP Valore ha il premio fedeltà.» | Alcune emissioni sì (0,8% a marzo 2026), altre no (ottobre 2026). |
| «Quando la BCE alza i tassi, i BTP rendono di più.» | Rendono di più quelli **comprati dopo**. Chi li ha già vede scendere il prezzo. E i tassi lunghi non seguono sempre la BCE. |
| «Duration 6 vuol dire che scade tra 6 anni.» | È la sensibilità del prezzo. Un titolo con cedole scade più tardi. |
| «2% di probabilità, quindi perdo il 2%.» | In media perdi il 2% × la parte non recuperata. Se capita a te, perdi molto di più. |
| «Nel fallimento si recupera il 40%.» | È una media lunga, soprattutto americana. Per ogni caso cambia moltissimo: subito dopo il fallimento Lehman valeva 8,6. |
| «Lo spread misura la probabilità di fallimento.» | Misura quanto rende in più. Dentro ci sono anche paura, facilità di rivendere e tasse. |
| «Uno Stato con la sua moneta non può fallire.» | È più difficile, non impossibile. L'Italia deve euro, che non può stampare da sola. |
| «Un tasso a termine del 4% dice che i tassi saliranno al 4%.» | Dice quale tasso rende pari le due strade. Dentro c'è anche un compenso per chi aspetta. |
| «Le scadenze lunghe rendono sempre di più.» | Di solito. A novembre 2011 in Italia i 3 anni rendevano più dei 10. |
| «All'asta il Tesoro decide il tasso.» | Decide quanto offrire, tra un minimo e un massimo. Il prezzo esce dalle offerte. |
| «Tutte le aste funzionano allo stesso modo.» | BTP: un prezzo per tutti. BOT: ognuno il suo. BTP Valore: niente asta, tasso annunciato e poi confermato o alzato. |
| «A tasso variabile il capitale è al sicuro.» | È protetto quasi del tutto dai tassi, non dal debitore: se il margine chiesto sale, il prezzo scende. |
| «Un'obbligazione della banca è come il conto.» | Il conto è protetto fino a 100.000 €. L'obbligazione no, e la subordinata perde subito dopo i soci. |
| «AAA vuol dire sicuro.» | È un parere sul debitore. Non parla del prezzo, e nel 2006 fu dato a molti titoli finiti male. |
| «5% vale 5%.» | 5% dallo Stato lascia 4,375; da un'azienda 3,70. E bisogna guardare la moneta. |

## 7. Non verificato

- **BTP e Bund a 2 anni sul mercato, oggi**: trovate solo le aste (parte 4). Non chiamarli «rendimento di oggi».
- **Decennali al 23 dicembre 2026** (BTP 4,32%, Bund 3,26%, spread 106,2): una sola testata ([Soldionline](https://www.soldionline.it/notizie/obbligazioni-italia/spread-btp-bund-risale-a-1062-punti-cosa-sta-muovendo-i-rendimenti)). Un altro articolo dello stesso giorno dava numeri diversi.
- **Euribor di dicembre 2026**: trovato, vale quello di `De1.md` parte 4 (23/12: 3 mesi 2,948%, 6 mesi 3,156%). Torna con i valori letti su un altro sito il 16 e 17 dicembre (3 mesi 2,951 e 2,932%). Riaprire la pagina prima di pubblicare.
- **Legge di bilancio 2027**: votata dalla Camera il 22 dicembre, manca il Senato. Non ho trovato cambi su 12,5%, 26% e bollo, ma non ho letto il testo. **Da ricontrollare a gennaio 2027.**
- **Tabella dei fallimenti per voto (BBB 2,86%, BB 10,44%)**: ricercata di nuovo il 25/12, sulle pagine di S&P non l'ho ritrovata. Restano due siti che la riportano: nella 8-4 scrivi «circa 3 su cento» e «circa 10 su cento», e apri lo studio prima di mettere i decimali.
- **Fallimenti 1981-2025** (S&P, uscito nel 2026): la tabella completa non l'ho trovata. In un altro rapporto S&P i dieci anni sono quasi uguali: BBB 2,78%, BB 10,10%, B 21,67%.
- **Ordine dei depositi dopo la riforma europea del 2026**: può cambiare dal 2028. Nella 5-2 scrivere «con le regole di oggi».
- **Quanto hanno riavuto** alla fine gli obbligazionisti di Parmalat e quelli delle quattro banche: non scrivere percentuali.
- **100.000 € come taglio tipico delle obbligazioni di aziende**: è la soglia che semplifica le regole per chi emette. Quante emissioni la usino non l'ho misurato: scrivere «molte», senza numeri.
- **Orari del MOT** e scarti di garanzia veri sui BTP: non trovati. Nella 8-1 il 3% è un esempio.
- **Opere italiane finanziate con titoli ripagati dai soli pedaggi** (8-6): nessun caso controllato. Tenere il ponte inventato.
- **Prezzo del BTP 2051 a dicembre 2026**: l'ultimo trovato è del 14 ottobre. I 100,43 del 2021 vengono da una fonte sola, ma il conto torna: a quel prezzo rende l'1,69%.
