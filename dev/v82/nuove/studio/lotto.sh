#!/bin/bash
# Foto definitive, tante insieme.   lotto.sh PROCESSI foto|foto_luoghi file:nome file:nome …
cd "$(dirname "$0")"; P=$1; F=$2; shift 2; PY=${STUDIO_PY:-/tmp/claude-0/s/197548540600/scratchpad/tre/venv/bin/python}
printf '%s\n' "$@" | xargs -P "$P" -I{} sh -c "nice -n 12 $PY $F.py {} 2>&1 | grep 'pavimento\|fondale\|GUAIO\|Error' | grep -v CUEW"
echo FINITO
