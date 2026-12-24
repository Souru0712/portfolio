# Colors

Tokens live in `colors.css`. No other file may contain a hex or rgba value, except the SVG in `assets/logo/`.

Add `class="on-pine"` to every pine surface (nav, hero cover, footer). It sets the background, the text color, gold labels, cream headings and small text, and the gold focus ring.

## Main palette [Brand]

| Name | Hex | RGB | Use it for | Never use it for |
|---|---|---|---|---|
| Cream | `#F4F1E8` | 244, 241, 232 | Page background, text on pine and forest | Text on white or gold |
| Pine | `#14352A` | 20, 53, 42 | Nav, hero, footer, headings on cream, key figures | Long body paragraphs |
| Forest | `#245C47` | 36, 92, 71 | Links, chips, tags, icons, secondary buttons, hover state of pine elements | Large background areas |
| Gold | `#C9A227` | 201, 162, 39 | Primary button fill, short underline bar, active nav underline, small labels on pine | Any text on cream or white |
| Ink | `#101A15` | 16, 26, 21 | Body text, text and arrows on gold | Backgrounds |
| Muted | `#5B6B63` | 91, 107, 99 | Dates, captions, secondary text on cream or white | Any text on pine |
| White | `#FFFFFF` | 255, 255, 255 | Cards on cream | Page background |

## Supporting values

| Name | Value | Use | Tag |
|---|---|---|---|
| Line | `rgba(16, 26, 21, 0.12)` | Card borders, dividers | [Brand] |
| Line, solid | `#E2E4E3` | The same line pre-blended on white, where opacity is not possible | [Brand] |
| Gold hover | `#B08D1F` | Hover on gold buttons | [Brand] |
| Error | `#893555` (Berry) | Form errors only. Borrowed from the Book Summary palette so no new color is added | [Web] |
| Success | `#245C47` (Forest) | Form sent message | [Web] |

## Proportions [Web, except the gold limit]

About 65% cream and white, 25% pine, 5 to 7% forest, and gold **under 5% of any screen** [Brand]. If gold shows up in more than about 3 places in one view, remove some.

## Contrast, computed from the hex values

| Text on background | Ratio | Result (AA needs 4.5 for text, 3.0 for large text and UI parts) |
|---|---|---|
| Ink on White | 17.79 | Pass |
| Ink on Cream | 15.75 | Pass |
| Pine on White | 13.36 | Pass |
| Cream on Pine, Pine on Cream | 11.83 | Pass |
| Forest on White | 7.79 | Pass |
| Berry on White | 7.77 | Pass |
| Ink on Gold | 7.35 | Pass |
| Forest on Cream, Cream on Forest | 6.89 | Pass |
| Berry on Cream | 6.88 | Pass |
| Ink on Gold hover | 5.65 | Pass |
| Muted on White | 5.63 | Pass |
| Gold on Pine | 5.52 | Pass |
| Muted on Cream | 4.99 | Pass |
| Gold on Forest | 3.22 | **Fail** for normal text |
| Gold on White | 2.42 | **Fail** |
| Muted on Pine | 2.37 | **Fail** |
| Gold on Cream | 2.14 | **Fail** |

## Color rules

1. Gold is never text on cream or white. It is a fill, a bar, or a label on pine. [Brand]
2. Secondary text on pine is cream, never muted. [Web]
3. Hover changes the color, never the opacity. Opacity looks washed out on cream. [Brand]
4. Hover pairs: gold to `#B08D1F`, pine to forest, forest link to pine. [Brand]
5. Focus ring: 3 px forest on cream or white, 3 px gold on pine, 2 px offset. Gold on cream is too faint to be a focus ring. [Web]
6. Input borders are Muted, not Line. A 12% line is too faint for a form field. [Web]
7. No gradients, no glows, no neon, no pure black. [Web]

## The second palette: do not use it here

The Book Summary series on Instagram has its own complementary palette with the same roles. It is listed so nobody mistakes it for the main brand. Only Berry crosses over, for form errors.

Mist `#EEF1F7`, Wine `#501E2F`, Berry `#893555`, Periwinkle `#8FA5E9`, Plum Ink `#21151B`, Mauve `#74626B`, White `#FFFFFF`.
