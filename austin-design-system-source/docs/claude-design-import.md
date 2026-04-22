# Claude Design and Claude Code import guide

## Claude Design

Use this repository as the brand/design-system source when creating prototypes, decks, one-pagers, landing pages, or product mockups.

Suggested prompt:

```text
Use the attached Austin Design System Source as the design system for this work. Start with DESIGN_SYSTEM.md, then use docs/color-palette.md, docs/color-contrast.md, docs/asset-usage.md, and tokens/austin.tokens.json. Do not invent logos, font names, or mark variants. Use authorized DAM assets only when I provide them.
```

Recommended files to attach or point Claude Design at:

1. `DESIGN_SYSTEM.md`
2. `docs/color-palette.md`
3. `docs/color-contrast.md`
4. `docs/visual-identity.md`
5. `docs/visual-components.md`
6. `docs/asset-usage.md`
7. `tokens/austin.tokens.json`
8. `tokens/austin.semantic.tokens.json`

## Claude Code

Copy the repo contents into a project and run Claude Code from the repository root. Claude Code should read `CLAUDE.md`, `.claude/rules/`, and `.claude/skills/`.

Useful skills:

```text
/apply-austin-brand <file, feature, page, prototype, or design brief>
/review-austin-brand <file, screenshot notes, page, component, or branch>
/austin-design-handoff <Claude Design handoff folder or brief>
```

## Handoff workflow

1. Generate or import a design in Claude Design.
2. Export or save the handoff bundle.
3. Add the handoff bundle to the product repo.
4. Invoke `/austin-design-handoff` in Claude Code.
5. Implement tokenized colors through `styles/austin.css`, `src/colors.ts`, or `tailwind/austin.preset.cjs`.
6. Run `/review-austin-brand` before creating a PR.

## Governance gate

Before production release, confirm:

- Official logo/font/pattern assets came from DAM.
- Typography has been updated from placeholder fallback to approved fonts, if required.
- Contrast checks pass for actual text sizes and backgrounds.
- Content has been reviewed for service clarity and resident-facing language.
- Brand/legal restrictions for logo and mark usage have been followed.
