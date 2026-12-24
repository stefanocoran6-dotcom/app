cd /home/claude/app
for t in dev/v82/nuove/test-palazzo.mjs dev/v82/nuove/test-isola.mjs dev/v82/impara/test-inventario.mjs dev/v82/impara/test-bilanci.mjs dev/v82/impara/test-percorsi.mjs dev/v82/impara/test-navigazione.mjs dev/v82/test-languages.mjs dev/v82/test-avvio.mjs dev/v82/test82.mjs; do
  s=$(date +%s); if timeout 900 node $t > /tmp/t_$(basename $t).log 2>&1; then r=OK; else r="NO($?)"; fi
  echo "$r $t $(( $(date +%s)-s ))s · $(tail -1 /tmp/t_$(basename $t).log | cut -c1-200)"
done
echo FINE
