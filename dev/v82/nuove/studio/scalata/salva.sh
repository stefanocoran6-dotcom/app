#!/bin/bash
# Copia i sorgenti della prova nel repository, in una cartella di studio che l'app non usa.  bash salva.sh
S=/tmp/claude-0/s/197548540600/scratchpad/scalata; R=/home/user/app/dev/v82/nuove/studio/scalata
mkdir -p $R/pezzi $R/conti $R/dita
cp $S/*.js $S/*.mjs $S/*.css $S/*.html $S/*.py $S/*.sh $S/finale.txt $S/BRIEF.md $S/LEGGIMI.md $S/domande.json $R/
cp $S/buoni/*.mjs $S/pezzi/_esempio.mjs $S/pezzi/_finti.mjs $R/pezzi/
cp $S/conti/*.py $S/conti/*.mjs $S/conti/rapporto.json $R/conti/
cp $S/dita/*.mjs $R/dita/
# i ritocchi si lanciavano una volta sola: nei file sono già dentro
rm -f /home/user/app/dev/v82/nuove/studio/scalata/ritocchi-1.py /home/user/app/dev/v82/nuove/studio/scalata/ritocchi-2.py /home/user/app/dev/v82/nuove/studio/scalata/ritocchi-3.py
du -sh $R; ls $R | wc -l
