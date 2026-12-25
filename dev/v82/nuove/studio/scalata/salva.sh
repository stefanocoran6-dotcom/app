#!/bin/bash
# Copia i sorgenti della prova nel repository, in una cartella di studio che l'app non usa.  bash salva.sh
S=/tmp/claude-0/s/197548540600/scratchpad/scalata; R=/home/user/app/dev/v82/nuove/studio/scalata
mkdir -p $R/pezzi $R/conti
cp $S/*.js $S/*.mjs $S/*.css $S/*.html $S/*.py $S/*.sh $S/finale.txt $S/BRIEF.md $S/LEGGIMI.md $S/domande.json $R/
cp $S/buoni/*.mjs $S/pezzi/_esempio.mjs $S/pezzi/_finti.mjs $R/pezzi/
cp $S/conti/*.py $S/conti/rapporto.json $R/conti/
du -sh $R; ls $R | wc -l
