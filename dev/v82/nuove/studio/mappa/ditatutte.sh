#!/bin/bash
# tutte le parti su più misure, quattro alla volta
cd "$(dirname "$0")"; for m in "$@"; do for p in 1 2 3 4; do echo "${m/x/ } $p"; done; done | xargs -P 4 -L 1 timeout 60 node dita.mjs
