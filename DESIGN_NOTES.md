# Design notes

Visual system: Hallmark, theme **Console** (graphite colourway), full redesign of the earlier control-room look.
Content, wiring and the project data are unchanged from before the redesign.

## Idea

A record kept by a careful person. The page reads as an instrument: panels cut from one surface, a trail of
projects with their role and period, and one large reading ("9 years") instead of a decorative diagram.

## Colour (tokens in `src/app/tokens.css`)

- Ground in three lightness steps: `--color-paper-3` (deepest), `--color-paper`, `--color-paper-2` (panel).
- Ink: `--color-ink`, `--color-ink-2`, `--color-muted`. Rules: `--color-rule`, `--color-rule-2`.
- Amber (`--color-accent`) means a person or the one primary action. Cool blue (`--color-cool`) means an
  instrument: dates and technology chips. Never swapped.
- No shadow, glow, gradient or texture.

## Type

Host Grotesk 400/500 for everything a person reads; Atkinson Hyperlegible Mono for measured things (the
reading, dates). Loaded from Google Fonts in `src/app/layout.tsx`. Labels are sentence case, never tracked
capitals, never mono.

## Structure

Masthead nav, a Banner hero (headline, one sentence, two actions, three panels), then Projects as a trail
(first, because it is the evidence; one featured entry per stack, then newest first, with a stack filter from `tracks` in
`src/data/projects.ts`), About, Skills as one divided surface, Contact, and a statement footer.
One container width (`--container`). Layout rules live in `src/app/globals.css`; `tokens.css` and `base.css`
come from the Hallmark scaffold.

## Rules for editing

- Add colours only as tokens in `tokens.css`; no literal colours in components or CSS.
- A project entry is a real `<button>` that opens a dialog; keep Enter, Space and Esc working.
- Keep `overflow-x: clip` on `html` and `body`; check 375px for horizontal scroll after layout changes.
- Favicons and the social image (`icon.tsx`, `apple-icon.tsx`, `opengraph-image.tsx`) are generated and cannot
  read CSS variables, so their hex values mirror the tokens and need updating by hand.
