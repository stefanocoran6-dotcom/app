# Le monete da collezione: la guida per chi incide

Centcraft insegna la finanza a chi parte da zero. Quando finisci una strada, conii una moneta da collezione ispirata a una **moneta vera della storia**. Chi ha voluto l'app le vuole «super fighe, tipo da collezionare»: ognuna deve far venire voglia di averla e di girarla tra le dita, e insieme devono sembrare una serie.

## Prima guarda (strumento Read)
- `zecca/foto/civetta.png`: **il modello** (la civetta di Atene). È il metro di tutto.
- `zecca/foto/leone.png`: la seconda moneta della serie, il leone di Lidia. Guarda quanto riempie il campo e quanto carattere ha.
- `zecca/foto/anello.png`: quando te la ricordi a lungo, la moneta entra in un anello d'argento o d'oro e ci gira dentro.
- `zecca/foto/forme.png`: come la zecca regge forme diverse, e il rovescio uguale per tutte (quello è già fatto, tu disegni solo il dritto).
- `rally/modello-scelto.jpg`: lo stile dell'app.
Poi leggi per intero `zecca/zecca.mjs` (i ferri della zecca), `zecca/mod-civetta.mjs` (il codice del modello) e `dev/v82/nuove/sito/mano.js` (tinte e forme).

## Come funziona
Una moneta è un oggetto: `{id, nome, forma, materia, smalto, orlo, perline, foro, taglio, spesso, stelle, lucido, ombraTerra, figura: m => '…svg…'}`. Centro in 0,0, raggio 100.
- `m` porta le tinte giuste per lo stato: `m.ril` = [luce, ombra, lampo, segno] del rilievo, `m.campo`, `m.ombraCampo`. **Usa solo quelle** (più pochissimi accenti a colore pieno se la moneta lo merita): così la stessa figura funziona in tutti gli stati. **Quello che conta è il fior di conio con lo smalto (FDC)**: è la moneta che la gente riceve. Gli altri due (lucida e consumata) li fa la zecca da sola: basta che si leggano.
- `scalaAnello` (facoltativo): di quanto rimpicciolire la moneta per stare nell'anello, che dentro ha raggio 112. Se la tua moneta ha spigoli che arrivano oltre 105 dal centro, scrivi il numero giusto (per esempio .78).
- `ril(m, tracciato, {dx,dy,luce,lampo,poi})` = un pezzo in rilievo con la sua ombra sul campo. `solco(m, tracciato, spessore)` = una linea incisa. `incisa(m, k => …)` = lettere in rilievo: `giro(testo, raggio, corpo, gradi, k, {sotto})` lungo l'orlo, `riga(x, y, testo, corpo, k)` dritte.
- Lettere disponibili: maiuscole, minuscole, cifre e pochi segni. Le altre (greco, giapponese, cinese) si disegnano a tratti grossi, giuste: controllale su un'immagine del carattere fatta con i font del sistema (WenQuanYi Zen Hei c'è), senza inventare segni a caso.
- Forma non tonda: scrivi la tua `fk(k)` (k=1 il bordo, k=1-orlo/100 il campo), oppure usa `FORME`. Per le forme strane (coltello, conchiglia) puoi disegnare tutto tu, purché restino spessore in basso a destra, orlo, campo, rilievo, gli stessi tre stati e la stessa luce. `lucido` = il tracciato del riflesso sull'orlo (false per toglierlo), `stelle` = [[x,y,r],…] i brillii, `ombraTerra` = [cx,cy,rx,ry].

## Le regole
1. **Una figura sola, grande, leggibile a 40 pixel.** Riempi il campo: la civetta ne occupa quasi tutta l'altezza. Se la moneta vera è affollata, scegli il pezzo che conta.
2. **Vera.** Figura, verso, lettere e posizione come nella scheda dei fatti. Le scritte lunghe si possono accorciare solo togliendo parole intere, mai inventandone. Se sulla moneta vera non c'è scritta, non metterla.
3. **Cicciotta e viva.** Tre tinte per volume, ombra in basso a destra, luce in alto a sinistra. Pezzi grossi e tondi, un'espressione se è un animale. Niente sfumature, filtri, contorni neri, `<text>`.
4. **Diversa dalle altre** per sagoma, materia o colore dello smalto. La serie è bella perché nessuna si somiglia.
5. Forma vera, un po' giocattolo: battuta a mano = irregolare, a macchina = perfetta e zigrinata.
6. Massimo 180 pezzi, 60 KB. Meglio 90 pezzi grossi che 180 piccoli.

## Il banco
    cd zecca && DPR=2 node banco.mjs tuo-file.mjs foto/tuo-nome.png

Il tuo file esporta `export const M={id1:{id:'id1',nome:'…',…}, id2:{…}}`. La foto mostra ogni moneta grande in fior di conio, poi lucida, consumata, e a 64 e 40 pixel.

## Metodo
Una moneta alla volta: disegna → fotografa → **guardala davvero con Read** → correggi. Almeno tre giri per ognuna. Alla fine guardale tutte insieme e accanto alla civetta: rifai la più debole. Chiediti: la vorrei nella mia collezione?

## Regole di lavoro
Scrivi **solo** nel tuo file e nelle tue foto dentro `foto/`. Non toccare `zecca.mjs`, il modello o altro, niente git, niente rete, niente file dentro `il repository`. Se ti serve un ferro nuovo definiscilo in cima al tuo file.
