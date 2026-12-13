#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")"
mkdir -p out
cat art.js backdrop.js frames.js compose.js plate.js > plate.cjs
cat art.js backdrop.js frames.js compose.js movie.js > movie.cjs
node plate.cjs
python3 folio.py
if [[ "${1-}" == "print" ]]; then exit 0; fi
g++ -std=c++17 -O3 -march=native paper.cpp -o paper
python3 foley.py
bash shoot.sh
bash publish.sh
bash small.sh
