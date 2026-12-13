#!/usr/bin/env bash
# ./encode.sh [v|sq] : tmp/full_<f> frames + the owner's call audio (padded with silence for the end card) → ../gemma-call-demo-<9x16|1x1>.mp4 (-14 LUFS)
set -euo pipefail; cd "$(dirname "$0")"; F=${1:-v}; NAME=$([ "$F" = sq ] && echo 1x1 || echo 9x16)
ffmpeg -y -loglevel error -framerate 30 -i tmp/full_$F/%05d.jpg -i ../../../../Uploads/uk/call-demo-gemma-clive.mp3 -map 0:v -map 1:a -c:v libx264 -preset slow -crf 18 -pix_fmt yuv420p \
  -af "apad,loudnorm=I=-14:TP=-1.5:LRA=11" -c:a aac -b:a 256k -ar 48000 -shortest -movflags +faststart ../gemma-call-demo-$NAME.mp4
ls -l ../gemma-call-demo-$NAME.mp4
