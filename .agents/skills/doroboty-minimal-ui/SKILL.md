---
name: doroboty-minimal-ui
description: Minimalist UI rules for DoRoboty.ai (cool-grey desk, white cards, one orange action). Use when creating or changing any screen, component or CSS in this app.
---

# DoRoboty.ai minimal UI (v3)

Theme lives in `src/app/minimal-theme.css` (imported last in `globals.css`, overrides `tokens.css`). Change values there, never hardcode colors, sizes or radii in components. Principles follow the Dune design system rules; values are our own.

## How to run

Before editing a screen: read this file, use the existing CSS variables (`--gui-*`, `--background`, `--card`, `--primary`), run `npm run dev` (127.0.0.1:3001) and check the screen at 1280 px and 390 px. After a design round, update this file.

## Rules

1. **Surfaces:** page = `--gui-canvas` (cool grey), containers = `--gui-surface` (white). No shadows on resting cards; a 1 px `--gui-edge` border marks interactive surfaces, static ones have none.
2. **Accent:** exactly one orange primary button per view (`--gui-accent`, white text). Links use `--gui-link` (purple). Secondary buttons are white with border.
3. **Status:** success/error colors always come with an icon or text, never color alone.
4. **Type:** one family (Inter, system fallback). Sizes only via `--gui-text-*` (xl = page title, one per view; l = section; m = body; s/xs = captions). No negative letter-spacing.
5. **Spacing:** 8 px grid, 4 px steps below 16 px (`--gui-space-*`). Content max width 1248 px, 24 px gutters.
6. **Radius:** 8 px controls, 12-16 px containers, pill only for avatars and badges.
7. **States:** focus = 2 px outline with 2 px offset; disabled = `--gui-control-disabled`, no pointer events; hover lowers opacity or shifts to `--gui-control-hover`; motion 150 ms, no bounce, no scale.
8. **Copy (Polish):** "Ty" form, 1-3 word imperative buttons ("Wyślij zgłoszenie"), sentence case, counts inline ("Filtry (3)"), never Tak/Nie in dialogs.
9. **Icons:** Lucide only, no emoji or unicode glyphs; icon-only buttons need `aria-label`. Every input has a real label.
10. **Images:** illustrations only in hero or tiles, never behind text.

## Round 2 (done)

- Illustration: `src/assets/minimal-art.svg` (grey outlines, one orange, one green check) replaces the Poster People people.png. New illustrations follow the same palette.
- Poster People namespace (`--pp-*`, `--pp-font*`) is remapped in `minimal-theme.css`; never reintroduce hex values or serif headings in feature CSS.
- Primary button: accent background (#c2410c, white text, 4.5:1+), hover `--gui-accent-hover`. No highlighter swoosh under headings; emphasis = accent colour.
- Borders are 1 px `--gui-edge`, never black; negative letter-spacing removed everywhere.

## Round 3 (done)

- Workspace screens (`/app/*`) reviewed: container and form borders use `--gui-edge` (no `var(--foreground)` borders); match-score bands are muted tints with dark text and the score in text, never colour alone.
- Navigation active state stays dark neutral; the orange accent is reserved for the one primary action per view.

## Known gaps

- Demo company logos in `public/company-logos/` keep their own colours.
- Search inputs in `/app/*` have no placeholder (inherited, not yet changed).
