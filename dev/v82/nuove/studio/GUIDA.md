# Lo studio 3D di Centcraft

Qui nascono i disegni delle lezioni: oggetti, luoghi, edifici. Ognuno è una funzione Python che mette giù dei pezzi; Blender (senza finestra) li fotografa; l'app mostra la foto.

L'utente ha detto: «le grafiche delle cose devono essere **wow**». Questo è il metro. Un disegno corretto ma banale non passa.

## Lo stile: il giocattolo lucido

Pensa al giocattolo più bello della vetrina: forme piene e un po' gonfie, spigoli tondi, colori accesi, riflessi bianchi netti, contorno scuro e deciso, ombra morbida a terra.

- **Si riconosce in mezzo secondo a 80 pixel.** Nella lezione l'oggetto è alto fra 70 e 120 pixel, su un fondo colorato. Prima la sagoma, poi tutto il resto: se la sagoma non parla, cambia posa.
- **Tre quarti.** Quasi tutto sta girato di 15-25 gradi (`gruppo(rot=(0,0,-18))`): si vede la faccia davanti e un fianco. Le cose piatte (fogli, carte, schermi) stanno in piedi, appena reclinate all'indietro (`rot=(-7,0,0)`).
- **Esagera.** Teste grosse, manici spessi, ruote paffute, bottoni grandi. Le parti sottili (fili, gambe, aste) almeno `r=.05`: sotto spariscono. Meglio 3 righe grosse che 9 sottili.
- **Una cosa che brilla.** Ogni oggetto ha un punto in cui l'occhio si ferma: l'oro di una moneta, un vetro, una luce accesa, un riflesso, un dettaglio inatteso e simpatico.
- **Da due a quattro colori** presi da `PAL`, più il bianco. Niente grigio spento, niente marrone smorto. I colori principali sono quelli del disegno vecchio, così la lezione resta la stessa.
- **Volume vero.** Ogni pezzo ha spessore. Vietato incollare disegni piatti: anche una finestrella è un pezzo che sporge o rientra. I pezzi si toccano, si incastrano, fanno ombra l'uno sull'altro.
- **Dettagli che raccontano**: la carta che si arriccia, il tappo con la filettatura, la cucitura della valigia, due monete cadute accanto. Pochi, grossi, giusti.
- **Vero com'è fatto.** Le lancette partono dal centro, le ruote toccano terra, il manubrio è attaccato alla forcella, le scritte si leggono da sinistra a destra. Prima di modellare pensa a come è fatta la cosa vera.
- **Stesso significato del disegno vecchio.** Le lezioni sono scritte su quello: se il cartellino dice «0%», dice «0%» anche qui. Le scritte si copiano uguali, con `testo()`. Non aggiungerne altre.
- Niente marchi, niente soldi veri: le monete hanno la C (`moneta`), le banconote pure (`banconota`).

## Come si lavora

```bash
cd /home/user/app/dev/v82/nuove/studio
PY=/tmp/claude-0/s/197548540600/scratchpad/tre/venv/bin/python
BOZZA=1 $PY foto.py b_soldi:pila,cento          # prova veloce, in .../tre/bozze
$PY vetrina.py /tmp/claude-0/s/197548540600/scratchpad/tre/fogli/b_soldi.png pila cento   # un foglio solo: grande e a misura vera, su fondi colorati
```

1. Guarda il disegno vecchio nei fogli `/tmp/claude-0/s/197548540600/scratchpad/tre/vecchi-1.png` … `vecchi-4.png` (213 disegni, 54 per foglio, con il nome sotto).
2. Leggi `oggetti/a_modello.py`: dodici oggetti finiti, sono la misura della qualità. Guardali anche in foto: `/tmp/claude-0/s/197548540600/scratchpad/tre/p5.png`.
3. Scrivi il tuo file `oggetti/b_<nome>.py`, una funzione per oggetto con **lo stesso nome** che ha in `oggetti.js`. Le funzioni d'aiuto cominciano con `_`.
4. Prova 4-6 oggetti per volta, fai la vetrina e **guardala** con Read. Ogni foto costa tempo: scrivi con cura, guarda, correggi quello che non va, passa ai prossimi. Di solito bastano due o tre giri.
5. Prima di finire guarda tutta la vetrina e passa la lista qui sotto oggetto per oggetto.

Le foto definitive le fa la regia: tu fermati alle bozze (sono sgranate, è normale). Non toccare `studio.py`, i file degli altri, il sito, git. Se ti serve una forma che manca, scrivila nel tuo file con `bmesh`, che è già importato.

### La lista
- [ ] A 80 pixel si capisce subito che cos'è? E sul fondo scuro?
- [ ] La sagoma è bella, piena, senza parti che spariscono?
- [ ] Ha volume, spigoli tondi, almeno un riflesso, un punto che brilla?
- [ ] I pezzi si toccano tutti? Niente che galleggia, niente che buca il pezzo vicino, niente facce che sfarfallano (due superfici nello stesso posto: staccale di .005)?
- [ ] Appoggia a terra? Sta in equilibrio?
- [ ] Le scritte si leggono e sono quelle del disegno vecchio?
- [ ] È fatto come la cosa vera?
- [ ] È bello? Lo metteresti in vetrina accanto alla tazza e al cassetto?

## I ferri (`from studio import *`)

Unità: un oggetto è largo e alto circa 2. X a destra, Y lontano da te, Z in alto. **`pos` è il centro della base del pezzo** (per la sfera è il centro). `rot` in gradi, attorno a X, Y, Z. Un materiale è un nome (`'giallo'`), un colore (`'#ff7f9f'`) o una coppia `(colore, tipo)`.

| Tipo di materiale | Per che cosa |
|---|---|
| `plastica` (di serie), `lucido`, `opaco`, `gomma` | quasi tutto; `lucido` per ceramica, vernice, caramella |
| `carta`, `stoffa`, `legno` | fogli, tessuti, assi (con la venatura) |
| `oro`, `argento`, `rame`, `metallo` | riflettono; l'oro con `('#ffd02e','oro')` |
| `vetro` | trasparente: usalo poco, dentro ci vuole qualcosa di colorato |
| `mat('#ffe88a','luce',forza=2)` | una cosa accesa: lampadina, finestra, fiamma |

| Forma | |
|---|---|
| `scatola((largo,profondo,alto),pos,m,r=.05,rot,linea=1)` | parallelepipedo con spigoli tondi (`r`) |
| `cilindro(r,h,pos,m,r2=None,smusso=.03,rot,linea,lati=72)` | anche tronco di cono (`r2` in alto); in piedi: per metterlo di faccia `rot=(90,0,0)` e allora si estende verso di te (−Y) |
| `sfera(r,pos,m,scala=(1,1,1),rot,linea)` | uova, pomelli, chiome |
| `tornio([(raggio,altezza),…],pos,m,dolce=0,angolo=40)` | gira un profilo: vasi, campane, bicchieri (fuori e poi dentro, se è cavo). `dolce=6` lo ammorbidisce |
| `tubo([(x,y,z),…],r,m,dolce=8,chiuso=False,raggi=None)` | manici, fili, cornici. `raggi=[1,.6,.1]` per una punta |
| `lastra('M0 0L…Z',spessore=.12,scala=.02,pos,m,smusso=.02,rot,linea,centro=None)` | un tracciato SVG (y in giù) che diventa un pezzo spesso, in piedi davanti a te. `centro` = il punto dell'SVG che va in `pos` (di serie il centro in basso). Un tracciato dentro l'altro fa un buco. Accetta anche liste di punti |
| `testo('0%',alto,pos,m,spessore=.03,rot)` | con il carattere dell'app, in piedi davanti a te |
| `foglio(w,h,pos,m,spessore=.03,r=.05,rot,curva=0)` | un foglio in piedi che può ondeggiare; `foglio_scritto` in `a_modello.py` ci mette le righe |
| `scava(pezzo,taglio)` | toglie da un pezzo la forma di un altro (il taglio sparisce) |
| `piega(pezzo,angolo,verso='Z')` | curva un pezzo |
| `moneta(r,pos,rot)` in piedi · `monete(n,r,pos)` pila coricata · `banconota(w,h,pos,rot,valore,m)` | i soldi di Centcraft |
| `chiaro(k,.3)`, `scuro(k,.2)`, `mescola(a,b,t)` | colori vicini |

`with gruppo(pos,rot,scala): …` sposta e gira insieme tutto quello che nasce dentro; i gruppi si annidano. `linea=0` toglie il contorno a un pezzo (scritte, riflessi, decori piccoli), `linea=.5` lo fa sottile: contorno pieno solo alle parti grandi, se no la figura diventa nera.

Una funzione può restituire un dizionario per la foto: `return dict(alza=18)` guarda un po' più dall'alto (di serie 13 gradi).

Trucchi che servono sempre:
- una faccia curva davanti (etichetta su un barattolo): un `tornio` di pochi gradi non c'è, usa un `tubo` schiacciato o una `lastra` sottile leggermente avanti;
- un riflesso disegnato: una `sfera` bianca schiacciata, `linea=0`, appena sopra la superficie;
- la terra: non serve, l'ombra la fa la foto;
- cose alte e sottili (scala, bandiera, spiga): ingrossale e dai loro una base, oppure mettine due.

## I luoghi (`luoghi/`, `from pezzi import *`)

Un luogo è il fondo di un capitolo: si vede nella strada, all'inizio della lezione e dietro ogni domanda. **Guarda `/tmp/claude-0/s/197548540600/scratchpad/tre/fogli/luoghi-modello.jpg`** (montagne e campi, definitivi: è la misura) **e `/tmp/claude-0/s/197548540600/scratchpad/tre/vecchi-fondali.png`** (i 29 fondi piatti da sostituire) e leggi `luoghi/l_quattro.py` e `luoghi/l_modello.py`.

- Quadro quadrato, largo 10 unità a `y=0`; il pavimento (`z=0`) parte da `y=-6` e finisce verso `y=2…5`; oltre c'è il paese, il mare, la parete. Gli oggetti della lezione poggiano verso `y=0`.
- **Dentro la lezione si vede solo la fascia fra il 35% e il 93% dell'altezza** (le due righe rosse nella vetrina). È lì che il posto deve essere bellissimo e riconoscibile: soprattutto a destra e ai lati, fra il 45% e il 75%.
- In mezzo, in basso (dal 60% in giù, fra il 12% e il 88% della larghezza), il pavimento è libero: ci stanno gli oggetti. A sinistra fra il 45% e il 60% sta il titolo: lì niente contrasti forti.
- Sopra il 35% si vede solo nella strada e nella copertina del capitolo: cielo, tetti, soffitto, con qualcosa di bello ma niente di indispensabile.
- La funzione riceve la tinta: `def deserto(p=TINTE['pesca'])`. `p.t` è il colore della lezione: il cielo e la foschia lo seguono, così il foglio bianco e i bottoni sotto stanno bene. Il terreno e le cose hanno i loro colori veri, appena spinti verso `p.t` (`mx(colore,p.t,.15)`). `p.notte` vuol dire tinta scura.
- Comincia sempre con `fondale(sopra,sotto,aria=(colore,da,a,quanto),sole=(-6,-7,9),forza=2900,ambiente=.7)`; di notte `notte=True`, `forza=1100` e lampade accese (`lampada`, `lampione`).
- **Qualcosa si muove**, sempre: da due a sei strati con `with mobile(nome,moto,durata,pos=…,quanto=…)`: `gira` (pale, ruote, ingranaggi), `dondola` (insegne, pendoli, lampade), `scorre` (nuvole, onde, treni), `galleggia` (barche, mongolfiere, bolle), `pulsa` (luci). `fermo` è un primo piano che copre gli strati nati prima. Lo strato è una foto a parte con il fondo trasparente: non si vede quello che gli sta davanti, quindi fallo muovere dove niente lo copre, oppure metti un `fermo` davanti.
- Profondità: primo piano ai due lati, piano di mezzo, lontano nella foschia. Le cose si coprono.
- Tanti pezzi piccoli costano tempo: resta sotto i 250 pezzi.

```bash
BOZZA=1 $PY foto_luoghi.py l_terra:deserto,deserto.sole
$PY vetrina.py /tmp/claude-0/s/197548540600/scratchpad/tre/fogli/l_terra.png luogo-deserto luogo-deserto.sole
```

## I palazzi (`edifici/`, `from mattoni import *`)

Ogni capitolo è un palazzo della città. Sono 47, uno per funzione, con il nome che hanno in `sito/mondi.js` (i primi otto) e in `sito/citta.js` (gli altri).

- **Un giocattolo da collezione**: poggia sulla sua base tonda (`marciapiede`, `prato`, `base_acqua`), sta girato di 20 gradi (`GIRO`), è alto fra 2 e 3,4 unità.
- **Due foto da uno scatto solo**: a colori e di gesso (`NOME-gesso`). L'app mette il gesso sotto e scopre il colore dal basso, una lezione finita alla volta. Quindi i colori stanno bene distribuiti dal basso all'alto, e la sagoma deve parlare anche tutta bianca.
- **Una sola insegna** (`insegna(x,z,r,y)`): il tondo bianco dove l'app mette l'oggetto del capitolo. Verso di te, niente che la copre, `r` fra .25 e .40. Gli otto palazzi del primo corso non ce l'hanno.
- Una storia piccola in ogni palazzo: il pane sul banco della bottega, l'auto che esce dall'officina, il carrello d'oro della miniera.
- I mattoni: `finestra`, `porta`, `falde` (tetto a due falde), `piramide` (tetto a punta), `volta` (tetto a botte), `spicchi` (cupole, tendoni, mongolfiere), `tenda`, `merli`, `bandiera`, `comignolo`, `cespuglio`, `lampioncino`, `palma`, `stella`, `ruotina`, `corda_luci`.

```bash
BOZZA=1 $PY foto_edifici.py e_viaggio:treno,nave
$PY vetrina_edifici.py /tmp/claude-0/s/197548540600/scratchpad/tre/fogli/e_viaggio.png treno nave     # a colori, di gesso e a misura vera
./lotto.sh 2 foto_edifici e_viaggio:treno e_viaggio:nave                                               # definitive, in …/tre/edifici-foto
```

## La regia

`lotto.sh 3 foto b_soldi:pila …` fa le foto definitive (circa un minuto l'una), `elenco.py` (con il Python dello studio, gli serve Pillow) le porta nel sito e scrive `resi.js`, `luoghi.js` e `palazzi.js`, più `edifici/tutti.webp`: un foglio solo con i palazzi in piccolo, per la mappa della città. L'ambiente: Python 3.13, `pip install bpy==5.3.1 pillow numpy`. Le cartelle di lavoro stanno in `dove.py`.
