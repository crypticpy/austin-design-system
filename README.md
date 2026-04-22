# Austin Design System Source

Markdown, design tokens, Claude Code skills, and front-end implementation helpers extracted from the visible Austin Brand Guidelines portal and public City of Austin brand pages.

## What is included

- Official, supporting, and extended color tokens with HEX, RGB, CMYK, PMS, and contrast guidance.
- Markdown guidance for brand overview, verbal identity, writing, visual identity, color, accessibility, asset usage, and component direction.
- `CLAUDE.md`, `.claude/rules/`, and `.claude/skills/` files for Claude Code project context and reusable design-system workflows.
- CSS variables, TypeScript exports, and a Tailwind preset for quick implementation.
- A source manifest linking the official DAM collections for patterns, fonts, City logos, and department logos.

## What is not included

- No City of Austin logo files, department logo files, font files, or pattern binaries are bundled.
- Typography family names were not exposed in the extracted page text; the font stack is a temporary fallback until the official DAM font collection is reviewed.
- The linked section portals for Verbal Identity, Writing Guide, Visual Identity, and Visual Components did not expose body text through the available parser. The docs in this repo distinguish extracted facts from implementation guidance.

## Suggested import path

1. Copy this folder into a GitHub repository, or copy the contents into an existing product repo.
2. Keep `CLAUDE.md` at the repository root. It imports the design-system source files with `@path` references.
3. Keep `.claude/skills/` and `.claude/rules/` committed for team-shared Claude Code workflows.
4. Import `styles/austin.css`, `tailwind/austin.preset.cjs`, or `src/colors.ts` into your UI code.
5. Obtain official logos, department logos, fonts, and patterns from the DAM links in `assets/source-manifest.json`; do not substitute screenshots as production brand assets.

## Claude Code usage

Run Claude Code from the repository root so it reads `CLAUDE.md`. Useful project skills:

- `/apply-austin-brand` — apply Austin visual and content guidance to a UI, page, component, prototype, slide, or handoff.
- `/review-austin-brand` — review work against the extracted design system and return a compliance checklist.
- `/austin-design-handoff` — convert a Claude Design or prototype handoff into implementation-ready component and token tasks.

## Validation

```bash
npm run validate
npm run audit:contrast
npm run check
```

## Key source files

- `DESIGN_SYSTEM.md` — concise source of truth for Claude Design and Claude Code.
- `docs/color-palette.md` — full extracted palette.
- `docs/color-contrast.md` — computed contrast ratios.
- `tokens/austin.tokens.json` — W3C-style raw brand tokens.
- `tokens/austin.semantic.tokens.json` — implementation-oriented semantic aliases.
- `assets/source-manifest.json` — extraction manifest and official DAM references.
