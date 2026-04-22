# Color contrast guidance

Ratios were computed using WCAG relative luminance math. Thresholds used here:

- `AA`: 4.5:1 or higher for normal text.
- `AAA`: 7:1 or higher for normal text.
- `large only`: 3:1 or higher, suitable only for large text or non-text UI indicators where applicable.
- `fail`: below 3:1.

| Color | HEX | Color text on white | Color text on faded white | Color text on black |
|---|---:|---:|---:|---:|
| Logo Blue | `#44499C` | 7.84 (AAA) | 7.26 (AAA) | 2.68 (fail) |
| Logo Green | `#009F4D` | 3.46 (large only) | 3.21 (large only) | 6.07 (AA) |
| Faded White | `#F7F6F5` | 1.08 (fail) | 1.00 (fail) | 19.46 (AAA) |
| Compliant Green | `#008743` | 4.62 (AA) | 4.28 (large only) | 4.55 (AA) |
| Dark Blue | `#22254E` | 14.56 (AAA) | 13.49 (AAA) | 1.44 (fail) |
| Dark Green | `#005027` | 9.65 (AAA) | 8.94 (AAA) | 2.18 (fail) |
| Light Blue | `#DCF2FD` | 1.16 (fail) | 1.07 (fail) | 18.16 (AAA) |
| Light Green | `#DFF0E3` | 1.19 (fail) | 1.10 (fail) | 17.71 (AAA) |
| Red | `#F83125` | 3.85 (large only) | 3.57 (large only) | 5.46 (AA) |
| Orange | `#FF8F00` | 2.29 (fail) | 2.12 (fail) | 9.18 (AAA) |
| Yellow | `#FFC600` | 1.58 (fail) | 1.46 (fail) | 13.33 (AAA) |
| Cyan | `#009CDE` | 3.08 (large only) | 2.86 (fail) | 6.81 (AA) |
| Purple | `#9F3CC9` | 5.30 (AA) | 4.91 (AA) | 3.96 (large only) |
| Light Gray | `#C6C5C4` | 1.72 (fail) | 1.60 (fail) | 12.18 (AAA) |
| Brown | `#8F5201` | 6.22 (AA) | 5.76 (AA) | 3.38 (large only) |
| Dark Gray | `#636262` | 6.08 (AA) | 5.63 (AA) | 3.45 (large only) |
| Black | `#000000` | 21.00 (AAA) | 19.46 (AAA) | 1.00 (fail) |

## Practical pairings

- White text on `logo-blue` passes strongly.
- White text on `compliant-green` passes AA for normal text.
- White text on `logo-green` does **not** meet AA for normal text; prefer `compliant-green` for text-bearing green controls.
- `dark-blue` text works well on white, `faded-white`, `light-blue`, and `light-green` surfaces.
- Black or `dark-blue` text should be used on yellow, orange, light blue, light green, and light gray surfaces.
- Red, cyan, and logo green can work well as accents, borders, or large non-text elements, but text pairings must be checked in context.
