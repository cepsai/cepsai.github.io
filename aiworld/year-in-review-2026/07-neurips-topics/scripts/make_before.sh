#!/bin/sh
# Builds the "before" pages used for the side-by-side check and the timing, in a scratch folder.
# The original is used as is, except d3, d3-sankey and the logo load from this folder, so the
# comparison never depends on a CDN. before-p/ is the same page with PARTICLES = true.
# Usage: sh scripts/make_before.sh <scratch-dir>      then serve <scratch-dir> with python3 -m http.server
set -e
HERE=$(cd "$(dirname "$0")/.." && pwd)
OUT=${1:?scratch dir}
mkdir -p "$OUT/before" "$OUT/before-p"
ln -sfn "$HERE" "$OUT/after"
for d in before before-p; do
  cp "$HERE/d3.v5.min.js" "$HERE/d3-sankey.min.js" "$HERE/logo-transparent.svg" "$OUT/$d/"
  sed -e 's#https://d3js.org/d3.v5.min.js#./d3.v5.min.js#' \
      -e 's#https://cdn.jsdelivr.net/npm/d3-sankey@0.12.3/dist/d3-sankey.min.js#./d3-sankey.min.js#' \
      -e 's#https://aiworld.eu/logo-transparent.svg#./logo-transparent.svg#' \
      "$HERE/source/viz_topic_sankey.html" > "$OUT/$d/viz.html"
done
sed -i '' -e 's#const PARTICLES = false;#const PARTICLES = true;#' "$OUT/before-p/viz.html"
grep -c "https://" "$OUT/before/viz.html" || true
grep -n "const PARTICLES" "$OUT/before/viz.html" "$OUT/before-p/viz.html"
