# City of Austin Design System Source

Use this file as the compact source of truth when Claude Design, Claude Code, or another implementation agent needs the Austin brand system.

## Brand intent

The City of Austin brand should make official City services easier to recognize, navigate, and trust. The identity should communicate a local government that is clear, unified, accountable, service-oriented, and welcoming. Do not optimize for novelty at the expense of clarity.

## Operating principles

1. **Clarity before expression.** Residents should immediately understand who is speaking, what service is involved, and what action is needed.
2. **One Austin.** Prefer unified City identity over department-by-department fragmentation unless a legally or operationally distinct identity is required.
3. **Service tone.** Use plain language, direct calls to action, and practical guidance.
4. **Accessible by default.** Color pairings, type scale, spacing, and component states must meet accessibility expectations before decorative goals.
5. **Controlled assets.** Do not recreate, trace, modify, or approximate the stylized “A” or department marks. Use authorized DAM assets only.

## Core color tokens

| Role | Token | HEX | Guidance |
|---|---:|---:|---|
| Brand primary | `logo-blue` | `#44499C` | Primary brand color; white text passes AAA. |
| Brand secondary | `logo-green` | `#009F4D` | Use as brand accent; avoid white body text at normal size. |
| Accessible green | `compliant-green` | `#008743` | Use for green text, controls, and status treatments on white. |
| Primary text | `dark-blue` | `#22254E` | Preferred text color and deep brand surface. |
| Deep green | `dark-green` | `#005027` | Strong green text and accent. |
| Page background | `faded-white` | `#F7F6F5` | Warm off-white background. |
| Info tint | `light-blue` | `#DCF2FD` | Background tint with dark text. |
| Success tint | `light-green` | `#DFF0E3` | Background tint with dark text. |

For the full palette and print specs, read `docs/color-palette.md` and `tokens/austin.tokens.json`.

## Typography

Typography names and font binaries were not exposed in the extracted page context. Until the authorized DAM font package is added, use a neutral system sans fallback in code and mark typography as pending official font confirmation.

Do not invent a brand typeface name. Do not commit font files unless the brand/DAM owner confirms repository distribution is authorized.

## Layout and component direction

- Prefer strong hierarchy, generous whitespace, and obvious service paths.
- Use cards and panels for service groups; avoid dense visual decoration in task flows.
- Buttons should use `logo-blue` for primary actions and `compliant-green` for secondary/success actions.
- Informational callouts should use `light-blue` with `dark-blue` text.
- Success/service callouts should use `light-green` with `dark-blue` text.
- Warnings should use yellow or orange surfaces with dark text; errors should use red as an accent plus explicit text.
- Every interactive control needs a visible focus state.

## Writing direction

- Lead with what the resident can do or needs to know.
- Use short sentences, concrete nouns, and direct verbs.
- Prefer “City of Austin” on first reference and “City” only when context remains clear.
- Avoid insider jargon, department acronyms without expansion, and slogans that obscure action.
- Do not force “weird,” playful, or overly clever language into service communications.

## Asset governance

Use official DAM links in `assets/source-manifest.json` for patterns, fonts, City logos, and department logos. Treat screenshots and extracted text as reference material, not production assets.
