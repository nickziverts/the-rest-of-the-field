#!/usr/bin/env bash
set -euo pipefail
export dir=out
ffmpeg -y -v error -i master.mp4 -i sound.wav -c:v copy -c:a aac -b:a 224k -af 'volume=2dB' -movflags +faststart -metadata title="The Rest of the Field" -metadata artist="Astra" -metadata date="2026" "$dir/The-Rest-of-the-Field.mp4"
ffprobe -v error -show_entries stream=width,height,codec_name,duration,nb_frames -of csv "$dir/The-Rest-of-the-Field.mp4"
