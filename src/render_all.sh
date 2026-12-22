#!/bin/sh
# Render every frame of every character. About 25 minutes on two cores, about 6 GB of temporary files.
set -e
cd "$(dirname "$0")"
gcc -O3 -march=native -ffast-math -o sculpt sculpt.c -lm
printf '%s\n' "h 0" "h 1" "h 2" "h 3" "h 4" "h 5" "h 6" "h 7" "h 8" "h 9" "h 10" "h 11" "b 0" "b 1" "b 2" "b 3" "b 4" "b 5" "b 6" "a 0" "a 1" "a 2" "a 3" "a 4" "a 6" "g 0" "g 1" "g 2" "g 3" "g 4" "g 6" "m 0" "m 1" "m 2" "m 3" "m 6" "r 0" "r 1" "r 2" "r 3" "r 4" "r 5" "r 6" | xargs -P"$(nproc)" -L1 sh -c './sculpt $0 $0$1.raw $1'
python3 atlas.py
python3 build.py
