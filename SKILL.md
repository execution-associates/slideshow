---
name: slideshow
description: >
  Build a presentable, animated slide deck as a React web app (Vite + React +
  TypeScript + Framer Motion) from source material — an outline, an infographic,
  a document, or rough notes. Use when the user wants to turn content into
  slides, make a presentation/deck/talk, generate a cinematic background image
  per slide with the Codex CLI, or QA a deck slide-by-slide with agent-browser.
  Covers authoring + local QA only — NOT hosting or deployment (deploy however
  you normally would). Ships a ready-to-copy template under ./template.
  Formerly named slide-deck — trigger on "slide-deck" or "slide deck" requests
  just the same.
---

# Slideshow — animated React slide decks

Turn source material into a full-screen-presentable slide deck: one full-bleed
cinematic background image per slide, bold typographic overlays, and slick
direction-aware Framer Motion transitions. Built to present in the browser at
16:9, letterboxed on any screen.

**Scope:** authoring + local QA. This skill builds and verifies the deck; it does
**not** deploy it. Host the built `dist/` wherever you like afterward.

## Prerequisites

- **bun** (or npm) — install deps + run Vite.
- **Codex CLI** (`codex`) — per-slide background image generation. See the
  `codex-cli` skill for flags; image output lands in `~/.codex/generated_images/`.
- **agent-browser** — slide-by-slide visual QA via screenshots.
- **uv** — runs the bundled Pillow conversion script (no global installs).

## The template

`./template` is a complete, proven Vite + React + TS + `motion` scaffold. Copy it
to a new project directory and edit `src/slides.ts` — that's the main file you
touch. Layout:

```
template/
  src/
    slides.ts        # YOUR CONTENT: array of slide objects + the Slide type
    deck.config.ts   # deck title + persistent footer band (or null to hide)
    Deck.tsx         # nav (arrows/space/Home/End), fullscreen (F), progress, idle-hide
    Slide.tsx        # full-bleed bg + scrim + staggered content reveal + Ken-Burns
    Export.tsx       # frozen, animation-free render at ?export=1&slide=N (used for QA)
    Mark.tsx         # placeholder logo mark — swap for your own
    index.css        # design tokens (--accent etc.), 16:9 stage, all layout variants
  scripts/
    generate-images.sh   # Codex CLI -> public/images/slide-NN.webp (one slide)
    qa-screenshots.sh     # agent-browser -> ./qa/slide-NN.png (every slide)
  index.html         # fonts (Inter Tight + Inter), <title>
```

Everything inside the 16:9 stage is sized in container-query units (`cqi`/`cqh`),
so it scales cleanly from a laptop to a projector with no per-screen tweaking.

## Workflow

### 1. Scaffold

```bash
cp -r <skill>/template ~/path/to/my-deck && cd ~/path/to/my-deck
bun install
bun run dev          # http://localhost:5173
```

Set the deck title + footer in `src/deck.config.ts`, and the accent color via the
`--accent` token at the top of `src/index.css`. Optionally swap the Google Fonts
link in `index.html` and the `--display`/`--sans` tokens.

### 2. Plan the slides

Transcribe the source into `src/slides.ts` — one object per slide. Keep copy
tight: titles are a few words, bullets are phrases not sentences. Wrap the one
word/phrase you want in the accent color in `{curly braces}` inside the title.

Pick a layout per slide by which fields you set (they compose — a slide can have
a `lead` and `bullets`):

| Field | Renders |
|-------|---------|
| `title` (required) | big headline; `{braces}` → accent. `titleSize: 'sm' \| 'md' \| 'xl'` |
| `kicker` | thin uppercase eyebrow above the title |
| `lead` | one supporting sentence |
| `cols` | 1–2 column comparison (`tone: 'pos' \| 'neg' \| 'plain'`) — do/don't, before/after |
| `bullets` | `→` arrow list |
| `steps` | horizontal numbered timeline |
| `grid` | grid of tool/feature chips (`gridCols: 3 \| 4`) |
| `cards` | labelled prompt/result-style cards |
| `stat` | one oversized statistic (`{ v, l }`) |
| `footnote` | accent-colored closing line |
| `align: 'center'` | center the whole frame (good for title/section slides) |
| `scrim: 'left' \| 'center' \| 'soft'` | which gradient darkens the image for legibility |

The starter `slides.ts` exercises each variant — read it as the reference.

### 3. Generate one background image per slide

Use the bundled script (it bakes in the Codex gotchas — see below). Give each
slide a concrete, cinematic subject; keep the shared style constant so the set
looks like one deck:

```bash
scripts/generate-images.sh 1 "lone founder silhouette before a vast dawn city skyline"
scripts/generate-images.sh 2 "cluttered overwhelmed desk vs a calm minimal desk, split"
# ... one per slide -> public/images/slide-01.webp, slide-02.webp, ...
```

Slides reference `/images/slide-NN.webp`. Images are cover-cropped to 16:9 and
resized to 1920×1080 webp to keep the bundle light. Leave generous empty space in
the subject so the text overlay stays readable. Iterate on any image that fights
the copy (regenerate, or change that slide's `scrim`).

### 4. QA every slide with agent-browser

With `bun run dev` running:

```bash
scripts/qa-screenshots.sh 5173        # writes ./qa/slide-NN.png for every slide
```

The script drives the `?export=1&slide=N` route (a frozen, animation-free render)
and **verifies it's hitting your dev server** (`location.host`) first — Vite bumps
the port to 5174+ when 5173 is busy, and it's easy to screenshot the wrong app.

Open the `qa/` PNGs and check each slide for: headline legibility over the image,
text overflow / clipping, scrim strength, and whether the accent word reads. Fix
copy in `slides.ts`, swap a `scrim`, or regenerate the image; re-run. Then watch
the live deck once end-to-end (arrows) to sanity-check the motion and transitions.

### 5. Present

`F` (or the **Present** button) toggles fullscreen; `←`/`→`/Space/`Home`/`End`
navigate; controls auto-hide when idle. The stage letterboxes to 16:9.

## Design language

Dark, editorial, cinematic: near-black background, one bold grotesk for display
(Inter Tight by default), a single accent color (gold `#f5c518` out of the box —
change `--accent`), `→` bullets, thin uppercase eyebrows. Full-bleed image with a
gradient scrim; foreground content reveals in a blur-up stagger (kicker → title →
body → footnote) and the background does a slow Ken-Burns zoom. All of this is in
`index.css` and `Slide.tsx` — tune there.

## Gotchas (learned the hard way)

- **Codex ignores your output path.** Its image tool writes to
  `~/.codex/generated_images/<session>/ig_*.png` no matter what you ask. The
  script grabs the **newest** such file after the run and converts it — don't
  trust a path Codex claims it saved to.
- **Codex approval flags vary by version.** `-c approval_policy="never"` runs
  unattended portably; the `-a never` flag isn't on every build.
- **Confirm which dev server you're screenshotting.** Always check
  `location.host` — a bumped Vite port (5173→5174) means you can QA a different
  project's app and chase phantom bugs.
- **Use a task-specific agent-browser session** (`--session slideshow-qa`) and
  close it when done, so you don't collide with other browser sessions.
- **Keep copy short.** The layouts are tuned for headlines and phrases; long
  paragraphs overflow the 16:9 stage. Cut, don't shrink.
