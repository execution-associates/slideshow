#!/usr/bin/env bash
# Generate a cinematic 16:9 background image for ONE slide with the Codex CLI,
# then convert it to public/images/slide-NN.webp.
#
# Usage:   scripts/generate-images.sh <slide-number> "<subject prompt>"
# Example: scripts/generate-images.sh 2 \
#            "overwhelmed founder at a cluttered desk vs a calm founder with a glowing AI assistant"
#
# Gotchas baked in (learned the hard way):
#   - Codex's image tool IGNORES any output path you ask for and writes to
#     ~/.codex/generated_images/<session>/ig_*.png — so we grab the NEWEST such
#     file after the run and convert it ourselves.
#   - Approval flags vary by Codex version; `-c approval_policy="never"` is the
#     portable way to run unattended (the `-a never` flag isn't on every build).
set -euo pipefail

N="${1:?slide number required}"; shift
SUBJECT="${*:?subject prompt required}"
NN=$(printf "%02d" "$N")
PROJ="$(cd "$(dirname "$0")/.." && pwd)"
OUT="$PROJ/public/images/slide-$NN.webp"
GENDIR="$HOME/.codex/generated_images"

# Shared style so every slide looks like one cohesive deck. Tune to taste —
# keeping this constant across slides is what makes the set feel designed.
STYLE="Cinematic, near-black background, warm desaturated palette, subtle gold \
accents, premium editorial lighting, generous empty negative space for a text \
overlay, 16:9, photographic, high detail. NO text, NO words, NO logos."

mkdir -p "$PROJ/public/images"
before="$(ls -1t "$GENDIR"/*/ig_*.png 2>/dev/null | head -1 || true)"

codex exec --skip-git-repo-check -c approval_policy="never" \
  "Generate a single 16:9 background image. Subject: $SUBJECT. Style: $STYLE"

newest="$(ls -1t "$GENDIR"/*/ig_*.png 2>/dev/null | head -1 || true)"
if [ -z "$newest" ] || [ "$newest" = "$before" ]; then
  echo "!! No new image found under $GENDIR — check the Codex output above." >&2
  exit 1
fi
echo "Generated: $newest"

# cover-crop to 16:9 and resize to 1920x1080 webp (keeps the bundle lean)
SRC="$newest" OUT="$OUT" uv run - <<'PY'
# /// script
# requires-python = ">=3.10"
# dependencies = ["pillow"]
# ///
import os
from PIL import Image
src, out = os.environ["SRC"], os.environ["OUT"]
im = Image.open(src).convert("RGB")
tw, th = 1920, 1080
w, h = im.size
s = max(tw / w, th / h)
im = im.resize((round(w * s), round(h * s)))
w, h = im.size
im = im.crop(((w - tw) // 2, (h - th) // 2, (w - tw) // 2 + tw, (h - th) // 2 + th))
im.save(out, "WEBP", quality=82, method=6)
print(f"-> {out} ({os.path.getsize(out) / 1024:.0f} KB)")
PY
echo "Done: $OUT"
