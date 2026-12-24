# Typography

**Fraunces is the only typeface.** Remove Inter, JetBrains Mono, Michroma and Fredoka completely. [Brand]

The fonts are in `fonts/`, so the site no longer calls Google Fonts. Both files are cut from the open-source Fraunces with softness 0 and wonky 0 locked in, the same as the Instagram "Fraunces Brand" files. License: `fonts/OFL.txt`, which has to stay with the fonts.

| File | Holds |
|---|---|
| `fraunces.woff2` (49 KB) | Weights 400 to 700, upright |
| `fraunces-italic.woff2` (60 KB) | Weights 400 to 700, true italic |

Optical size 36 is the Instagram cut and is used for headings, 22 px and up. All other text uses 14, because thin strokes get weak at small sizes. [Web]

| Cut | Weight | Role |
|---|---|---|
| Bold | 700 | Titles, section headings, names |
| SemiBold | 600 | Key figures, units, chips, buttons, nav |
| Regular | 400 | Body, descriptions, captions |
| Italic | 400 italic | Subtitles, short side notes, step labels |

## Instagram sizes, for reference [Brand]

At 1080 x 1350 px: title 104 bold / 1.02, italic subtitle 66 / 1.15, item name 104 bold / 1.0, key figure 150 semibold / 1.0, unit 56 semibold, label 42 italic, description 38 / 1.34, sub-line 28 / 1.35, chips 30 semibold / 1.2.

## Website scale [Web]

| Token | Size | Weight | Line height | Color | Use |
|---|---|---|---|---|---|
| Display | `clamp(2.75rem, 7vw, 5.5rem)` | 700 | 1.02 | Cream | Hero name |
| Display italic | `clamp(1.5rem, 3.6vw, 2.75rem)` | 400 italic | 1.15 | Cream | Line under the hero name |
| H2 | `clamp(1.875rem, 3.6vw, 2.75rem)` | 700 | 1.05 | Pine | Section headings |
| H3 | `1.375rem` | 700 | 1.2 | Pine | Card titles |
| Figure | `clamp(3rem, 7vw, 5rem)` | 600 | 1.0 | Pine | Key numbers |
| Lead | `1.25rem` | 400 | 1.45 | Ink | Section intro |
| Body | `1.0625rem` | 400 | 1.6 | Ink | Paragraphs |
| Label italic | `1.0625rem` | 400 italic | 1.3 | Muted | Small line above a heading |
| Small | `0.9375rem` | 400 | 1.45 | Muted | Dates, captions |
| Nav under 1000 px | `clamp(0.8125rem, 3.85vw, 0.9375rem)` | 600 | 1.6 | Cream | Keeps all 7 links in view |
| Chip, button, nav | `0.9375rem` to `1rem` | 600 | 1.2 | By component | UI |

## Rules

- Body text stays at 17 px or more. Below that, the thin strokes of Fraunces get hard to read. [Web]
- Sentence case or Title Case. No all-caps labels, no `// comment`, no `$ prompt`. [Web]
- Numerals are full height by default in these font files. No extra setting is needed. [Brand]
- Curly quotes and apostrophes in visible text. [Brand]
- No em dashes, en dashes or emoji in visible copy. Ranges use a hyphen: `Dec 2025 - Apr 2026`. [Brand]
- Paragraphs max out at 62 characters wide. [Web]
- Letter spacing stays 0. The current page uses wide tracking; remove it. [Web]
- Fraunces has no arrows. Use the SVGs in `assets/icons/`, never a typed arrow.
