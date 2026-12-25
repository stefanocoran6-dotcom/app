# La scalata: i pezzi della montagna

Centcraft insegna la finanza a chi parte da zero. «La scalata» è un suo gioco: si risponde a domande, il capitale (finto) cresce e lo scalatore sale. Rifacciamo la montagna nello stile dell'app, che si chiama «Come Rally» e che chi ha voluto l'app definisce «fighissimo». I render 3D lucidi li ha scartati perché «sembrano fatti dall'AI».

Il terreno, il cielo, il sentiero, i personaggi e il gioco li fa un altro. **Tu disegni solo i pezzi del tuo lotto**, uno per uno, come figurine da appoggiare sulla scena.

## Prima guarda (strumento Read)
- `/tmp/claude-0/s/197548540600/scratchpad/rally/modello-scelto.jpg`: il metro di tutto.
- `/tmp/claude-0/s/197548540600/scratchpad/mostra2/simboli1.png`: pezzi grandi già approvati, con quanta ricchezza e quale spirito li vogliamo.
- `/tmp/claude-0/s/197548540600/scratchpad/scalata/foto/m1.png`: i due scalatori.
- La guida dello stile: `/home/user/app/dev/v82/nuove/studio/come-rally/GUIDA.md` (le regole della mano valgono tutte, 1-10; salta palazzi, sfondi e costumi).
- La libreria: `/home/user/app/dev/v82/nuove/sito/mano.js` (tutta).

## Il file
`/tmp/claude-0/s/197548540600/scratchpad/scalata/pezzi/<lotto>.mjs`, stessa forma di `pezzi/_esempio.mjs`:

    export const Z={};
    Z.nome=(parametri)=>({box:[x,y,larghezza,altezza], d:'…svg…'});
    Z.nome.fondo='prato';            // su che cosa starà: prato | roccia | neve | notte | cielo
    Z.nome.prova=[[false],[true]];   // solo se ha parametri: i casi da fotografare

- **La scala è quella di Rally: lui è alto 165 unità** (190 con il berretto). Le misure indicate sono in queste unità: rispettale, più o meno il 15%.
- **Il piede sta in (0,0)**: y=0 è la riga di terra, x=0 il centro. Si disegna verso l'alto, con y negative. Dove è scritto un altro punto di aggancio, vale quello.
- `terra(…)` è la prima cosa (se il pezzo poggia). Riquadro aderente al disegno.
- Ricco ma leggibile: da 60 a 220 pezzi per quelli grandi, 20-70 per i piccoli. Al massimo 22 KB l'uno.
- Dettagli abbastanza grossi da reggere quando il pezzo si vede al 60%.
- Niente scritte, tranne dove è chiesto. Niente marchi, bandiere di paesi, simboli religiosi. Il nero non esiste.

## Il banco
    cd /tmp/claude-0/s/197548540600/scratchpad/scalata && node banco.mjs pezzi/<lotto>.mjs foto/<lotto>-1.png tutti 3

Mette ogni pezzo accanto a Rally, nella stessa scala, e in piccolo nell'angolo; scrive se qualcosa esce dal riquadro o non va. Ci mette un paio di secondi.

## Il metodo
1. Disegna due o tre pezzi, fotografali, **guardali davvero** con Read, correggi, riguardali. Poi gli altri.
2. Un pezzo è finito quando starebbe bene dentro `simboli1.png` senza sembrare il più debole. Se è una scatola con due righe sopra, rifallo.
3. Ogni pezzo ha **un** dettaglio che fa sorridere. Uno solo.
4. Alla fine una foto di tutto il lotto, senza avvisi.

Hai al massimo **26 chiamate a strumenti** in tutto: scrivi più pezzi alla volta e guarda foto con più pezzi insieme. Scrivi solo nel tuo file e nelle tue foto (`foto/<lotto>-*.png`). Niente git, niente rete, niente altri programmi.
