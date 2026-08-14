# Presidio Pain Relief

Marketing site for Presidio Pain Relief — Dr. Robert Savala MD, San Francisco.

Hand-written HTML, CSS, and JavaScript. No build step, no framework, no
dependencies: open `index.html` in a browser or drop the three files on any
static host.

## Files

| File | Purpose |
| --- | --- |
| `index.html` | All page content and structure. |
| `styles.css` | Design tokens and every style rule, in numbered sections. |
| `script.js` | Progressive enhancement only — the page works fully without it. |

## Local preview

```bash
python3 -m http.server 8000
# then open http://localhost:8000
```

A plain file open works too; a server is only needed so relative paths and
fonts behave exactly as they will in production.

## Accessibility

The page targets WCAG 2.1 AA and passes axe-core with zero violations at
1440px, 834px, and 390px viewports.

- Landmarks: one `<header>`, `<main>`, `<footer>`, labelled `<nav>` and
  `<section>` elements; a skip link is the first focusable element.
- One `<h1>`; heading levels descend without skipping.
- Every colour pair meets 4.5:1 (3:1 for large text). Values and their ratios
  are noted beside the tokens at the top of `styles.css`.
- The hero overlay is weighted so white copy clears 4.5:1 over any part of the
  photograph behind it.
- Keyboard: visible `:focus-visible` ring throughout, the mobile menu closes on
  Escape and returns focus to its toggle, and the reviews rail is a focusable
  scroll region with buttons that disable at each end.
- Interactive targets are at least 44×44px.
- Nothing auto-plays, moves, or scrolls on its own — the marquees from the
  previous build were replaced with static and user-driven equivalents.
- `prefers-reduced-motion` and `forced-colors` are both honoured.

## Responsiveness

One fluid layout, two breakpoints (1100px for navigation, 900px for the split
sections), fluid type via `clamp()`, and intrinsic `auto-fit` grids for the
card and feature rows. No fixed pixel widths and no horizontal overflow at any
width from 320px up.

## Assets

Images and the logo are still served from the Framer CDN
(`framerusercontent.com`) that hosted the previous build. **Before going live,
download them into a local `assets/` directory and update the `src`
attributes** so the site does not depend on a service it no longer uses.
Fonts (Manrope, Fahkwang) load from Google Fonts.

## Content still to wire up

The previous site linked to separate About, Services, Blog, Resources, Contact,
Privacy, and Terms pages. Only the home page content was available, so the
navigation now points at in-page sections. The privacy, terms, and
accessibility links in the footer are placeholders awaiting those pages.
