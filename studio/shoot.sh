#!/usr/bin/env bash
set -eu
set -o pipefail
node --expose-gc movie.cjs 1.5 0 420 | ./paper 2160 1680 1.17 | ffmpeg -hide_banner -v warning -f rawvideo -s 2160x1680 -pix_fmt rgb24 -r 30 -i - -vf 'scale=out_color_matrix=bt709:out_range=tv,format=yuv420p' -color_primaries bt709 -colorspace bt709 -color_trc bt709 -c:v libx264 -crf 15 -threads 3 -preset fast -movflags +faststart -y master.mp4
