# Layout

- Content is 1120 px wide at most. Side padding: 24 px on phones, 48 px from 768 px up.
- Section padding: 56 px on phones, 80 px from 768 px up. It was 72 and 120, which made the page too long to scan.
- The nav is 72 px tall, and 88 px under 700 px, where it has two rows. `--nav-h` holds it, so links stop below the bar.
- Use only the spacing steps in `layout.css`. The 44 px step is the main gap between blocks on the Instagram slides. [Brand]
- Text is left-aligned. Centering works on a slide, not on a long page. [Web]
- Every grid is 1 column under 768 px. Nothing scrolls sideways at 360 px.

| Shape | Radius |
|---|---|
| Cards | 16 px [Brand] |
| Photos | 24 px [Brand] |
| Chips, buttons | Full pill |
| Inputs | 12 px [Web] |
| Nav, hero, footer | 0 [Brand] |

No shadows anywhere. Cards stand out because they are white on cream with a thin line. [Brand]
