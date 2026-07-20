#!/usr/bin/env bash

set -euo pipefail

PROJECT_ROOT="$(cd "$(dirname "$0")/.." && pwd)"
FRAMES="$PROJECT_ROOT/demo/frames"
OUTPUT="$PROJECT_ROOT/demo/Mainstage-Build-Week-Demo.mp4"

ffmpeg -y \
  -loop 1 -t 4 -i "$FRAMES/01-opening.jpg" \
  -loop 1 -t 4 -i "$FRAMES/02-welcome.jpg" \
  -loop 1 -t 4 -i "$FRAMES/03-library.jpg" \
  -loop 1 -t 4 -i "$FRAMES/04-brief.jpg" \
  -loop 1 -t 4 -i "$FRAMES/05-structured-brief.jpg" \
  -loop 1 -t 4 -i "$FRAMES/06-strategy.jpg" \
  -loop 1 -t 4 -i "$FRAMES/07-discovery.jpg" \
  -loop 1 -t 4 -i "$FRAMES/08-developer-panel.jpg" \
  -loop 1 -t 4 -i "$FRAMES/09-comparison.jpg" \
  -filter_complex "\
    [0:v]fps=30,format=yuv420p[v0]; [1:v]fps=30,format=yuv420p[v1]; \
    [2:v]fps=30,format=yuv420p[v2]; [3:v]fps=30,format=yuv420p[v3]; \
    [4:v]fps=30,format=yuv420p[v4]; [5:v]fps=30,format=yuv420p[v5]; \
    [6:v]fps=30,format=yuv420p[v6]; [7:v]fps=30,format=yuv420p[v7]; \
    [8:v]fps=30,format=yuv420p[v8]; \
    [v0][v1]xfade=transition=fade:duration=0.75:offset=3.25[x1]; \
    [x1][v2]xfade=transition=fade:duration=0.75:offset=6.5[x2]; \
    [x2][v3]xfade=transition=fade:duration=0.75:offset=9.75[x3]; \
    [x3][v4]xfade=transition=fade:duration=0.75:offset=13[x4]; \
    [x4][v5]xfade=transition=fade:duration=0.75:offset=16.25[x5]; \
    [x5][v6]xfade=transition=fade:duration=0.75:offset=19.5[x6]; \
    [x6][v7]xfade=transition=fade:duration=0.75:offset=22.75[x7]; \
    [x7][v8]xfade=transition=fade:duration=0.75:offset=26[out]" \
  -map "[out]" -c:v libx264 -preset medium -crf 18 -pix_fmt yuv420p -movflags +faststart "$OUTPUT"

echo "Demo video ready: $OUTPUT"
