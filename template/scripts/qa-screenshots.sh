#!/usr/bin/env bash
# Screenshot EVERY slide for visual QA using agent-browser + the ?export=1 route
# (a frozen, animation-free render — see Export.tsx). Run with `bun run dev`
# already running in another terminal.
#
# Usage:   scripts/qa-screenshots.sh [port]
# Then:    eyeball the PNGs in ./qa/ for legibility, text overflow, and whether
#          each scrim keeps the headline readable over its image.
set -euo pipefail
PORT="${1:-5173}"
PROJ="$(cd "$(dirname "$0")/.." && pwd)"
OUTDIR="$PROJ/qa"
SESSION="slide-deck-qa"
N=$(grep -c "id:" "$PROJ/src/slides.ts")

mkdir -p "$OUTDIR"
agent-browser close --session "$SESSION" >/dev/null 2>&1 || true
agent-browser open "http://localhost:$PORT/?export=1&slide=1" --session "$SESSION" --args "--no-sandbox" >/dev/null 2>&1
agent-browser set viewport 1280 720 2 --session "$SESSION" >/dev/null 2>&1
sleep 2

# Sanity: confirm we're driving THIS dev server. Vite bumps the port to 5174+
# when 5173 is busy, so it's easy to screenshot a different project's app.
host="$(agent-browser eval "location.host" --session "$SESSION" 2>/dev/null | tail -1)"
echo "Driving: $host (expected localhost:$PORT) — $N slides"

for i in $(seq 1 "$N"); do
  nn=$(printf "%02d" "$i")
  agent-browser open "http://localhost:$PORT/?export=1&slide=$i" --session "$SESSION" >/dev/null 2>&1
  sleep 1.1
  agent-browser screenshot "$OUTDIR/slide-$nn.png" --session "$SESSION" >/dev/null 2>&1
  echo "  shot slide $nn"
done
agent-browser close --session "$SESSION" >/dev/null 2>&1 || true
echo "QA screenshots written to $OUTDIR/"
