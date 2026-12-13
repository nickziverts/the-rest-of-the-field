#!/usr/bin/env bash
set -euo pipefail
export dir=out
node --expose-gc movie.cjs 0.6 0 420 | ffmpeg -y -v warning -f rawvideo -s 864x672 -pix_fmt rgba -framerate 30 -i - -filter_complex "[0:v]fps=15,split[a][b];[a]palettegen=stats_mode=full:max_colors=192[pal];[b][pal]paletteuse=dither=none:diff_mode=rectangle" -gifflags +transdiff -loop 0 "$dir/Race.gif"
