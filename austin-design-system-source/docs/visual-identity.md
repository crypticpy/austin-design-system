# Visual identity

## Core system

The extracted portal identifies four main guide sections: Verbal Identity, Writing Guide, Visual Identity, and Visual Components. This file captures implementable visual guidance from the exposed palette and public City brand pages.

## Color

Use the tokenized palette in `docs/color-palette.md`, `tokens/austin.tokens.json`, and `styles/austin.css`.

Primary digital defaults:

- Page background: `faded-white` (`#F7F6F5`)
- Primary text: `dark-blue` (`#22254E`)
- Primary action: `logo-blue` (`#44499C`) with white text
- Secondary/success action: `compliant-green` (`#008743`) with white text
- Informational surface: `light-blue` (`#DCF2FD`) with `dark-blue` text
- Success/service surface: `light-green` (`#DFF0E3`) with `dark-blue` text

## Typography

The portal links to a Brand Fonts DAM collection, but the extracted text did not expose font family names. Until official fonts are confirmed:

- Use the fallback CSS variable `--coa-font-sans`.
- Do not invent a font name.
- Do not check font files into a repo unless redistribution has been approved.
- Once approved, update `tokens/austin.semantic.tokens.json`, `styles/austin.css`, and `tailwind/austin.preset.cjs`.

## Logo and marks

Use official DAM assets only. Do not redraw, approximate, trace, recolor, distort, crop, animate, or combine the stylized “A” mark with unapproved elements.

## Layout

- Use clear hierarchy and generous spacing.
- Keep official identity visible without making the interface ornamental.
- Use consistent spacing and component behavior across departments.
- Make service entry points obvious.
- Design for mobile and translated text expansion.

## Imagery and patterns

Pattern assets were linked but not exposed as downloadable files in this extraction. Use the official Brand Patterns DAM collection and document the asset ID/version when a production pattern is adopted.
