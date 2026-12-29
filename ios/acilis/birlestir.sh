#!/bin/sh
# cek.mjs'in karelerini uygulamanın açılış filmine (sessiz) çevirir: sh birlestir.sh <kareler> <müzik.mp3>
# Kesmelerde kısa parlama vardır. Müzik uygulamada ayrı çalınır; 6,857 sn (vuruş) ile 68,571 sn arası menüde döner.
set -e
K=$1; M=$2; U=$(dirname "$0")/../uyg
P=""; for f in 51 103 129 154 167 180 193; do P="$P+0.22*between(n,$f,$f)+0.1*between(n,$((f+1)),$((f+1)))"; done
ffmpeg -v error -y -framerate 30 -i "$K/%04d.jpg" -vf "eq=contrast=1.1:saturation=1.16:brightness='0$P':eval=frame,vignette=PI/5.5,format=yuv420p" -c:v libx264 -preset slow -crf 24 -profile:v high -g 30 -movflags +faststart -an "$U/film.mp4"
ffmpeg -v error -y -i "$M" -t 70 -vn -c:a aac -b:a 160k -ar 44100 -movflags +faststart "$U/ses/tema.m4a"
