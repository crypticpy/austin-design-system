# Claude Code instructions — Austin Design System Source

This repository is the source package for applying the City of Austin brand system to product UI, prototypes, documents, decks, and implementation handoffs.

## Always apply

- Use `DESIGN_SYSTEM.md` as the compact source of truth.
- Use `docs/color-palette.md` and `docs/color-contrast.md` before choosing color pairings.
- Use `tokens/austin.tokens.json` for exact extracted color values.
- Use `tokens/austin.semantic.tokens.json` for product-oriented semantic aliases.
- Do not invent brand assets, font names, logos, or mark variants.
- Do not use screenshots as production logo, font, or pattern assets.
- Route official asset needs to the DAM links in `assets/source-manifest.json`.
- Maintain accessibility as a requirement, not a post-hoc enhancement.

## Reference imports

@DESIGN_SYSTEM.md
@docs/brand-overview.md
@docs/color-palette.md
@docs/color-contrast.md
@docs/asset-usage.md
@docs/claude-design-import.md

## Code conventions

- Prefer semantic aliases over raw color literals in product code.
- If a raw Austin color is required, import it from `src/colors.ts` or CSS variables from `styles/austin.css`.
- Use `compliant-green`, not `logo-green`, for normal-size white-on-green text.
- Use `dark-blue` as the default text color on light surfaces.
- Keep generated components plain, service-oriented, accessible, and easy to maintain.
