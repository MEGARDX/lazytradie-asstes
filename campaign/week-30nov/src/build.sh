#!/usr/bin/env bash
# ./build.sh [days…] : render frames, cut that day's music from its start (ss) for END seconds, encode → ../<day>/lazytradie-<day>-9x16.mp4
set -euo pipefail; cd "$(dirname "$0")"
for d in ${@:-mon tue wed thu fri sat sun}; do
  read SONG SS END < <(node -e "global.window={};require('./days.js');const D=window.DAYS['$d'];let n=D.beats.reduce((a,b)=>a+b.n,0);console.log(D.song.replace(/ /g,'%20'),D.ss,(n*D.B+.25).toFixed(3))")
  SONG="../../../${SONG//%20/ }"; rm -rf tmp/f-$d; V=$d node render.js tmp/f-$d 0 "" 4 >/dev/null
  ffmpeg -y -loglevel error -ss "$SS" -i "$SONG" -af "afade=t=in:st=0:d=0.02,afade=t=out:st=$(echo "$END - 0.35" | bc):d=0.35" -ar 48000 -ac 2 -t "$END" tmp/a-$d.wav
  mkdir -p ../$d && ffmpeg -y -loglevel error -framerate 30 -i tmp/f-$d/%05d.jpg -i tmp/a-$d.wav -map 0:v -map 1:a -c:v libx264 -preset slow -crf 18 -pix_fmt yuv420p \
    -af "loudnorm=I=-14:TP=-1.5:LRA=11" -c:a aac -b:a 256k -ar 48000 -shortest -movflags +faststart ../$d/lazytradie-$d-9x16.mp4
  echo "$d $(ffprobe -v error -show_entries format=duration -of csv=p=0 ../$d/lazytradie-$d-9x16.mp4)s"
done
