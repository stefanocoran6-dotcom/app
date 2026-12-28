# Tutti i controlli dell'app, insieme. Dalla radice del progetto, dopo node sfide/prepara-sito.mjs:  bash dev/v82/nuove/officina/controlli/tuttitest.sh [cartella dei registri]
cd "$(dirname "$0")/../../../../.." || exit 1; R=${1:-$(mktemp -d)}; mkdir -p "$R"
for t in dev/v82/nuove/test-strada dev/v82/nuove/test-lettura dev/v82/impara/test-inventario dev/v82/impara/test-bilanci dev/v82/impara/test-percorsi dev/v82/impara/test-navigazione dev/v82/test-languages dev/v82/test-avvio dev/v82/test-calcolatrice dev/v82/test82; do
  ( n=$(basename $t); if timeout 900 node $t.mjs > "$R/$n.log" 2>&1; then r=OK; else r="NO($?)"; fi
    echo "$r $n · $(grep -v 'Warning\|Reparsing\|To elim\|trace-warn' "$R/$n.log" | tail -1 | cut -c1-200)" ) &
done; wait; echo "registri in $R"
