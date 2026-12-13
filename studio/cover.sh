#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")"
mkdir -p out
cat art.js backdrop.js frames.js cover.js > cover.cjs
g++ -std=c++17 -O3 paper.cpp -o paper
node cover.cjs | ./paper 2160 1680 1.6 | ffmpeg -v error -f rawvideo -s 2160x1680 -pix_fmt rgb24 -i - -frames:v 1 -c:v mjpeg -q:v 3 -pix_fmt yuvj444p -y out/cover.jpg
