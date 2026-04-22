# Color palette

This table is extracted from the visible Austin Brand Guidelines portal home page. Use the exact HEX values for digital implementation. Use CMYK/PMS values only in coordination with print vendors and brand administrators.

| Category | Name | HEX | RGB | CMYK | PMS | Implementation guidance |
|---|---|---:|---:|---:|---:|---|
| Official | Logo Blue | `#44499C` | `68/73/156` | `87/83/1/0` | `2117C` | Primary brand blue. Use for brand identity, headers, primary accents, and dark-on-light emphasis. |
| Official | Logo Green | `#009F4D` | `0/159/77` | `84/10/98/1` | `7482C` | Primary brand green. Use for brand identity, growth/service cues, and paired logo applications. Use cautiously for white text. |
| Official | Faded White | `#F7F6F5` | `247/246/245` | `1/1/1/1` | `—` | Warm off-white page background and neutral surface color. |
| Supporting | Compliant Green | `#008743` | `0/135/67` | `88/22/99/8` | `—` | Accessible green intended for text and UI states where Logo Green is too light. |
| Supporting | Dark Blue | `#22254E` | `34/37/78` | `96/91/39/38` | `3524C` | Primary text, deep surfaces, headers, navigation, and high-contrast brand grounding. |
| Supporting | Dark Green | `#005027` | `0/80/39` | `90/40/100/43` | `3537C` | Deep green for text, status, and strong brand accents. |
| Supporting | Light Blue | `#DCF2FD` | `220/242/253` | `12/0/0/0` | `N/A - matches appear too bright to print` | Light background tint. Use with dark text only; do not rely on as a print spot color. |
| Supporting | Light Green | `#DFF0E3` | `222/240/227` | `12/0/12/0` | `N/A - matches appear too bright to print` | Light background tint. Use with dark text only; do not rely on as a print spot color. |
| Extended | Red | `#F83125` | `248/49/37` | `0/93/94/0` | `Bright Red C` | Extended palette. Use for warnings/errors when context makes meaning explicit. |
| Extended | Orange | `#FF8F00` | `255/143/0` | `0/52/100/0` | `2013` | Extended palette. Use for highlights and status accents with dark text. |
| Extended | Yellow | `#FFC600` | `255/198/0` | `0/22/100/0` | `7548` | Extended palette. Use for attention surfaces with dark text. |
| Extended | Cyan | `#009CDE` | `0/156/222` | `75/24/0/0` | `2925` | Extended palette. Use for secondary informational accents; pair with dark text or use as non-text accent. |
| Extended | Purple | `#9F3CC9` | `159/60/201` | `21/70/0/21` | `7442` | Extended palette. Use for specialty accents where brand blue/green are insufficient. |
| Extended | Light Gray | `#C6C5C4` | `198/197/196` | `22/18/19/0` | `420` | Neutral supporting color for borders and subtle dividers. Avoid as body text. |
| Extended | Brown | `#8F5201` | `143/82/1` | `32/68/100/25` | `1535` | Extended palette. Use sparingly as a tertiary accent. |
| Extended | Dark Gray | `#636262` | `99/98/98` | `60/53/52/22` | `4195` | Neutral body/supporting text color when not using Dark Blue. Check contrast for smaller text. |
| Extended | Black | `#000000` | `0/0/0` | `100/100/100/100` | `—` | Reserved neutral. Prefer Dark Blue for brand voice unless pure black is required. |

## Semantic defaults

| Role | Token | Value |
|---|---|---:|
| Brand primary | `--coa-brand-primary` | `#44499C` |
| Brand secondary | `--coa-brand-secondary` | `#009F4D` |
| Accessible green | `--coa-brand-secondary-accessible` | `#008743` |
| Page background | `--coa-bg-page` | `#F7F6F5` |
| Primary text | `--coa-text-primary` | `#22254E` |
| Secondary text | `--coa-text-secondary` | `#636262` |
| Focus ring | `--coa-focus-ring` | `#009CDE` |

## Implementation files

- CSS variables: `styles/austin.css`
- TypeScript constants: `src/colors.ts`
- Tailwind preset: `tailwind/austin.preset.cjs`
- Raw tokens: `tokens/austin.tokens.json`
- Semantic tokens: `tokens/austin.semantic.tokens.json`
