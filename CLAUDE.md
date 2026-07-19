# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What this is

A public portfolio landing page listing kazuto's self-made apps (currently: 音源編集アプリ, ダンスチーム管理アプリ, ランニング記録アプリ). Static, no backend, no auth — matches the stack of the other frontends in this workspace (React + TypeScript + Vite) per `my_company`'s cross-app consistency rule. Not yet deployed anywhere; hosting was intentionally deferred (see `my_company/CLAUDE.md`).

## Commands

```
npm run dev      # vite dev server
npm run build     # tsc -b && vite build
npm run lint      # oxlint
npm run preview
```

No test suite (purely presentational, no logic to test).

## Architecture

- **`src/types.ts`** — `Project` type (name, tagline, description, stack, status, optional url).
- **`src/data/projects.ts`** — the actual project list. **This is the file to edit when adding, removing, or updating a project entry** — there is no CMS or external data source, it's a plain array.
- **`src/components/ProjectCard.tsx`** — renders one `Project` as a card; renders as an `<a>` (opens `url` in a new tab) when the project has a live `url`, otherwise a plain `<div>` (used for `status: "開発中"` entries with no public deployment yet).
- **`src/App.tsx`** — maps `projects` to `ProjectCard`s in a responsive grid. No routing, no state.
- **`src/index.css`** — design tokens (`--bg`, `--surface`, `--text`, `--accent`, etc.), fonts, and global resets. **`src/App.css`** — this project's own layout/card styles built on top of those tokens.

## Design system

Went through two redesign iterations on 2026-07-19, both worth knowing about before touching styles again:

1. First pass reused `number_management_app`'s dark/gold/monospace look. kazuto rejected it as generic "AI-generated" — see [[design-taste-avoid-ai-look]]. Don't reintroduce dark bg + single saturated accent + monospace-everywhere.
2. Second pass went light/warm/pastel (cream `#faf6f0` bg, muted taupe `#8c8175` secondary text) but kazuto found it "too gentle to read" and asked for a "stylish café" feel with better readability. Lesson: a muted/soft color used for actual body copy (not just metadata) needs to still clear ~4.5:1 contrast — soft ≠ low-contrast.

**Current direction** ("stylish café menu"): warm toasted-cream bg (`#f5ede1`), warm-white cards (`#fffaf3`) with a 3px accent-colored top border (like a menu card tab) and soft warm-toned shadows instead of hard borders. Deep espresso-brown text (`#2c2118`) for headings, a darker coffee-brown (`#5c4e40`) for body/secondary text — both verified ≥6.9:1 contrast against the backgrounds they sit on. Accent is a deeper rust/terracotta (`#b5502f`, ~4.9:1 on white) rather than the lighter peachy tone from the first light pass, so it also works as text color, not just decoration. Typography still pairs `Shippori Mincho` (serif, headings) with `Zen Kaku Gothic New` (sans, body/UI) — no monospace anywhere. Light mode only, `--r: 18px` rounding.

When picking new colors here, check contrast against the actual background/surface a color will sit on (not just eyeball it) — the readability regression in iteration 2 came from not doing that for body-copy text color.

## Keeping this in sync

When a project in `my_company` changes status (e.g. `number_management_app` gets deployed publicly, or a new project is added to the workspace), update `src/data/projects.ts` here to match — this page doesn't read from the other projects automatically, it's a manually maintained summary.
