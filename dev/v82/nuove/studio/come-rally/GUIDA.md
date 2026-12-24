# Come Rally: la guida per chi disegna

Centcraft insegna la finanza a chi parte da zero. Il suo personaggio è Rally, un torello arancione. Chi ha voluto l'app ha visto sette stili e ha scelto questo: **«fighissimo, voglio questo per l'app»**. Prima avevamo dei render 3D lucidi e li ha scartati perché «sembrano fatti dall'AI». Quindi ogni disegno deve sembrare **fatto a mano dalla stessa persona che ha disegnato Rally**: semplice, cicciotto, allegro, curato.

## Prima guarda (con lo strumento Read)
Cartella `/tmp/claude-0/s/197548540600/scratchpad/rally/`:
- `modello-scelto.jpg`: il foglio che ha scelto. È il metro di tutto.
- `esempio-palazzi.png`, `esempio-sfondi.png`, `esempio-oggetti.png`, `esempio-costumi.png`: gli esempi già approvati, fatti con questi ferri. Guarda quello della tua categoria.
- `com-era-….png`: che cosa rappresentava ogni nome (disegno vecchio a sinistra, 3D scartato a destra). Serve solo per capire **che cosa** è, non **come** disegnarlo. Non ricalcarlo: ripensalo.

Poi leggi `/home/user/app/dev/v82/nuove/sito/mano.js` (la libreria, tutta) e il codice degli esempi della tua categoria.

## Le regole della mano
1. **Ogni volume ha tre tinte piatte.** `vol(d, tinta, {luce, lampo, poi})` disegna la forma in ombra, la stessa forma in luce spostata verso il sole (in alto a sinistra) e un lampo piccolo. Niente sfumature, niente filtri, niente trasparenze per finta lucidità.
2. **Niente contorno nero, mai.** I dettagli sottili si fanno con `tr(d, colore, spessore)` nel tono scuro della tinta che hanno sotto (`T.corallo[3]`, o `[1]` se devono essere discreti). Il nero non esiste: lo scuro è `notte` o `bruno`.
3. **Forme cicciotte e tonde.** Angoli sempre morbidi (`rr`, `tondo`, `curva`). Pezzi grossi, pochi. Se una parte è larga meno di 5 unità (su un disegno di circa 240) o la ingrassi o la togli.
4. **Il sole è uno solo, in alto a sinistra.** Se specchi un gruppo con scale(-1 1), cambia segno al dx di `luce`. Se lo ruoti di più di 40 gradi, correggi `luce`.
5. **I pezzi si toccano davvero.** Dove uno poggia sull'altro metti la sua ombra con `su(pezzo, chiLaRiceve, tinta, dx, dy, opacità)`: è quello che dà profondità. Sotto tutto una sola ombra per terra (`terra`).
6. **Pochi colori, ben scelti.** Da due a quattro tinte principali per disegno, prese da `T`. Una domina, una accompagna, una accende (di solito oro o corallo). I bianchi hanno l'ombra lilla.
7. **Un dettaglio che fa sorridere.** Uno solo, che racconta: i fiorellini alla finestra, la moneta che esce dal sacco, il gatto sul tetto. Non tre.
8. **Si capisce in piccolo.** La sagoma deve essere riconoscibile a 44 pixel. Se in piccolo diventa una macchia, semplifica o ingrandisci il pezzo che conta.
9. **La moneta è sempre la stessa** (`moneta`, `taglio`): oro con la C. Niente euro o dollari veri, niente marchi, niente cose che esistono davvero e si riconoscono. Niente facce sugli oggetti: gli occhi (`occhio`) solo agli animali.
10. **Le scritte** si evitano. Se il nome la chiede (100, TFR, −20%, 4%), negli oggetti si usa `scritta(x,y,testo,corpo,colore)` da `./lettere.mjs`. Mai `<text>`. In palazzi, sfondi e costumi nessuna scritta.

Che cosa rende brutto un disegno di questo stile, da evitare: troppi dettagli piccoli; tinte tutte uguali di chiarezza; ombre incoerenti; pezzi che galleggiano; simmetria da icona; colori che si confondono con il fondo; proporzioni realistiche e magre invece che cicciotte.

## Il banco
Dalla cartella `/home/user/app/dev/v82/nuove/studio/come-rally`:

    node banco.mjs oggetti  nome1,nome2,…
    node banco.mjs palazzi  nome1,nome2 [tinta1,tinta2]
    node banco.mjs sfondi   nome:tinta,nome:tinta
    node banco.mjs costumi  nome1,nome2,…

Fotografa i disegni come si vedranno nell'app e scrive che cosa non va (esce dal riquadro, vuoti, mancano le ombre, troppo mosso dietro il titolo…). La foto va in `prove/`; con `OUT=/percorso/file.png` la metti dove vuoi. **Usa sempre un OUT tuo**, perché altri disegnano nello stesso momento. Ci mette circa un secondo.

**Metodo:** disegna 4–6 cose, fotografale, guardale davvero con Read, correggi, riguardale. Un disegno è finito quando l'hai guardato almeno due volte e non ti viene più niente da togliere. Confrontalo con `modello-scelto.jpg`: starebbe bene lì in mezzo? Se è il più debole del gruppo, rifallo.

## Oggetti
File: `studio/come-rally/oggettiN.mjs` (il tuo numero), stessa forma di `oggetti.mjs`:

    import {T,R,rr,el,arco,tondo,curva,ell,p,tr,g,dentro,vol,su,terra,moneta,taglio,banconota,occhio,svg,…} from '../../sito/mano.js';
    import {scritta} from './lettere.mjs';
    const A={};
    A.nome=()=>svg('x y larghezza altezza', terra(cx,cy,rx,ry)+…);
    export {A};

- Lato lungo del riquadro intorno a 240 unità, proporzione tra 0,5 e 1,75. Riquadro aderente al disegno (il banco avvisa).
- `terra(…)` è la prima cosa: `cy` è la riga su cui l'oggetto poggia. Un oggetto appoggiato tocca terra davvero.
- Sta su sei tinte pastello diverse: deve staccare da tutte. Un oggetto quasi tutto bianco o crema ha bisogno di pezzi colorati e di un'ombra ben visibile.
- Al massimo 160 pezzi e 12 KB; di solito ne bastano 40–90.
- Vista di fronte o appena girata, come gli esempi. Niente prospettive spinte.

## Palazzi
File: `sito/palazziN.js` (il tuo numero), stessa forma di `palazzi1.js`: `P.nome=c=>({box:[x,y,w,h], terra:[cx,cy,rx,ry], insegna:[x,y,r], d:'…'})`.

- Terra a **y=300**, centro a **x=150**. Alto tra 200 e 312, largo tra 190 e 330. L'ombra per terra si dà in `terra`, non dentro `d`.
- `c` = i colori del capitolo, già in tre tinte: `c.muro`, `c.tetto`, `c.altro`, `c.oro`. Cambiano da capitolo a capitolo: usali per muri e tetti, il resto (legno, vetro, piante, porte) prendilo da `T` e dai pezzi pronti. Provalo sempre con almeno due tinte diverse.
- `insegna:[x,y,r]` = il tondo bianco dove l'app mette l'oggetto del capitolo. Lo disegni tu con `disco(x,y,r,c.oro)`, raggio tra 32 e 44, ben in vista, niente ci passa davanti. Dentro lascialo vuoto.
- Il palazzo si vede anche «da colorare» (carta bianca, il banco lo mostra) e in piccolo nella mappa. I dettagli fini vanno dentro `fino(…)`: in piccolo spariscono. In piccolo devono restare meno di 60 pezzi. Usa i pezzi pronti: `finestra`, `porta`, `colonna`, `gradini`, `tendina`, `vaso`, `cespuglio`, `albero`, `bandierina`, `comignolo`, `fumo`, `lampione`.
- Ognuno ha la **sua** sagoma, riconoscibile da lontano, e un dettaglio suo. Non fare venti scatole con un tetto diverso.

## Sfondi
File: `sito/luoghiN.js` (il tuo numero), stessa forma di `luoghi1.js`: `L.nome=a=>[strato, strato, …]`.

- Quadro **1200×1200**, appoggiato in basso, largo quanto lo schermo. Nel telefono si vede la fascia tra y≈330 e y≈1130; nelle schede solo da y≈620 in giù; sul computer una striscia bassa intorno a y 730–980. Il quadro va comunque riempito tutto, fino a y=0 e a y=1200.
- **Chi c'è davanti:** il titolo sta tra y 450 e 640, da x 40 a x 1120; gli oggetti e il palazzo poggiano a y≈1000–1100, tra x 60 e x 800; Rally sta a x≈900–1130, y 780–1100. Quindi: dietro il titolo solo cielo o parete, con stacchi leggeri (il banco li misura); dietro oggetti e Rally tinte tenui e forme grandi; le cose da guardare stanno a destra tra y 560 e y 780 e ai bordi. In basso il pavimento è libero.
- `a` = i colori del posto, tutti parenti della sua tinta: `a.lume a.muro a.tinta a.lontano a.medio a.vicino a.suolo a.riga a.fondo` (dal chiaro allo scuro). `a.v('legno',.4)` = una tinta vera avvicinata al posto, già in tre tinte per `vol`; più è lontana la cosa, più alto il numero (.6 lontano, .15 davanti). `a.tre(a.medio)` = tre tinte da un colore del posto. Mai colori pieni di `T` in uno sfondo: gli oggetti devono essere sempre la cosa più viva. `a.notte` è vero di notte: titolo bianco, cielo scuro, luci calde e poche.
- **Interni:** tre o quattro toni vicini della stessa famiglia, come la banca, più uno o due accenti tenui. **Natura:** piani uno dietro l'altro con `colle`, cresta illuminata, verdi avvicinati alla tinta, come le colline.
- Le cose che si muovono sono strati a parte: `{d, box:[x,y,w,h], x, y, k, moto, dura, quanto, perno}`. `box` è il loro riquadro, `x,y,k` dove e quanto grandi vanno nel quadro, `moto` uno tra `gira` (intorno a `perno`), `dondola` (gradi), `scorre` (avanti e indietro, in centesimi della loro larghezza), `galleggia` (su e giù, centesimi dell'altezza), `pulsa`. `dura` in secondi, lento (da 6 in su; nuvole 40–60). Da uno a quattro per posto, piccole, mai dietro il titolo se non una nuvola tenue. Quello che sta davanti a una cosa che si muove va nello strato dopo.
- Al massimo 350 pezzi per sfondo. Provalo in tutte le tinte che ti sono state date.

## Costumi
File: `sito/costumi1.js`: `C.nome='…svg…'`, stesse coordinate del disegno di Rally (viewBox `-34 -44 228 236`).

- Rally si vede quasi sempre alto 60–120 pixel: un cappello o un segno in testa, al massimo una cosa sul petto. Grandi e semplici.
- **Gli occhi non si coprono mai** (stanno intorno a x 59 e 103, y 50, alti 27). Le corna spuntano ai lati: i cappelli stanno tra le corna. Sotto ogni cappello la sua ombra sulla testa: `su(tesa, TESTA, PELLE, 1, 5, .4)`.
- Occhiali: montatura spessa e colorata, lenti quasi trasparenti (`p(el(…),'#fff',.25)`) così gli occhi restano vivi.
- Guarda sempre anche la versione piccola.

## Regole di lavoro
- Scrivi **solo** nei file che ti sono stati dati. Non toccare `mano.js`, il banco, gli esempi o altro. Se ti serve un pezzo nuovo, definiscilo in cima al tuo file.
- Niente commit, niente git, niente rete. Le foto di prova in una cartella tua dentro `/tmp/claude-0/s/197548540600/scratchpad/rally/`.
- Il file deve restare sempre valido: scrivi un gruppo di disegni alla volta e prova.
- Codice compatto come gli esempi, una riga di commento in italiano dove serve capire.
- Alla fine controlla con il banco **tutti** i tuoi disegni insieme: nessun ATTENZIONE rimasto (o spiega perché va bene).
