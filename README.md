# slideshow

An agent skill that turns source material into animated, presentable React slide decks.

## What this is

`slideshow` (formerly `slide-deck`) is an [Agent Skill](https://docs.claude.com/en/docs/claude-code/skills) for Claude Code. It's two things:

- **[`SKILL.md`](SKILL.md)** — the instructions the agent follows to go from an outline, infographic, document, or pile of rough notes to a finished deck.
- **[`template/`](template)** — a complete, ready-to-copy Vite + React + TypeScript + Framer Motion scaffold that the agent copies into a new project and fills in.

The decks it produces are dark and editorial: one full-bleed cinematic background image per slide with a gradient scrim, bold typographic overlays with a single accent color, content that reveals in a blur-up stagger, direction-aware transitions, and a slow Ken-Burns drift on the background. Everything lives inside a 16:9 stage that letterboxes to any screen, so it presents fullscreen from the browser on a laptop or a projector without per-screen tweaking.

## Install

Clone it into your personal skills directory:

```bash
git clone https://github.com/execution-associates/slideshow ~/.claude/skills/slideshow
```

Or into a single project, so the whole team gets it:

```bash
git clone https://github.com/execution-associates/slideshow .claude/skills/slideshow
```

Then just ask Claude Code to make you a deck.

## How it works

1. **Scaffold** — copy `template/` to a new project, `bun install`, `bun run dev`. Set the deck title, footer, and accent color.
2. **Write the slides** — transcribe the source material into `src/slides.ts`, one object per slide. Layout is chosen by which fields you set (`kicker`, `lead`, `bullets`, `steps`, `cols`, `grid`, `cards`, `stat`, …), and `{curly braces}` in a title mark the word that gets the accent color.
3. **Generate backgrounds** — `scripts/generate-images.sh N "<subject>"` drives the Codex CLI to produce one cinematic image per slide, cover-cropped to 1920×1080 webp.
4. **QA** — `scripts/qa-screenshots.sh` drives agent-browser over the deck's frozen, animation-free export route and writes a PNG per slide. Check legibility, overflow, and scrim strength; fix and re-run.
5. **Present** — `F` for fullscreen, arrows/space to navigate, controls auto-hide when idle.

See [`SKILL.md`](SKILL.md) for the full workflow, the complete slide field reference, the design language, and the gotchas worth knowing before you start.

Scope is authoring and local QA. The skill does not deploy anything — host the built `dist/` however you normally would.

## Prerequisites

- **[bun](https://bun.sh)** (or npm) — install deps and run Vite.
- **[Codex CLI](https://developers.openai.com/codex/cli)** — per-slide background image generation.
- **[agent-browser](https://www.npmjs.com/package/agent-browser)** — slide-by-slide screenshot QA.
- **[uv](https://docs.astral.sh/uv/)** — runs the bundled Pillow image-conversion step with no global installs.

Only the first is strictly required: `template/` is a plain Vite app, so you can copy it, drop in your own images, and use it standalone without the skill or any of the agent tooling.
