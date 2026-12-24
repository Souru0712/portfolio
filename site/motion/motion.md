# Motion

**The rule:** an animation has to show something about Oscar or make the page easier to use. If it only decorates, leave it out.

## The set

| # | Animation | What the visitor does | Where it lives |
|---|---|---|---|
| 1 | **Pull-back cover** (signature) | Drags or presses the gold circle. The pine cover slides away and shows the person behind it | `sections/hero/cover.js` |
| 2 | **Lineage map** (signature) | Picks a tool or a project. Lines draw between them, like a data lineage graph | `components/lineage-map/lineage-map.js` |
| 3 | **Data walk** (signature) | Steps through a real pipeline. The gold dot moves along the line, like a row of data | `components/data-walk/` |
| 4 | **Ledger** (signature) | Sells a latte, counts milk, undoes it. Each change slides in as a new row | `sections/vontry/Ledger.jsx` |
| 5 | Gliding filter | Picks a filter. Cards slide to their new places | `Motion.snapshot` |
| 6 | Sliding nav bar | Scrolls or clicks. The gold bar moves under the active link | `Motion.follow` |
| 7 | Gold bar draw | Scrolls. The bar under each heading draws from left to right | `components/section-heading` |
| 8 | Reveal | Scrolls. Blocks fade in and lift 16 px, once | `Motion.reveal` |

Numbers 1 to 4 get the attention, and they never share a screen. Numbers 5 to 8 stay quiet.

## Rules

- Move things with `transform` and `opacity` only. Never animate width, height, top or left. The one exception is the nav bar's width.
- Color changes take 160 ms. Movement takes 420 to 480 ms. One easing: `--ease-out`.
- Nothing loops forever and nothing moves without a cause.
- No bouncing, glow, particles, custom cursor, typewriter or scroll hijacking.
- Everything works with a keyboard and with touch, not only with a mouse.
- With `prefers-reduced-motion`, every interaction still works and the change is instant.
- Nothing important exists only inside an animation. The text behind the cover is also in About, and the links in the lineage map are also on the project cards.
- No animation library.

**Left out on purpose:** counting up the stats. His numbers are 4, 4+ and 5, and counting to 4 makes them look smaller.

## Using it from React

```jsx
// once, in App
useEffect(() => Motion.reveal(document.body), []);

// Projects.jsx: cards need data-key={p.slug}
const grid = useRef(null);
const play = useRef(null);
const pick = (tag) => { play.current = Motion.snapshot(grid.current); setFilter(tag); };
useLayoutEffect(() => { if (play.current) { play.current(); play.current = null; } }, [filter]);
```

Do not put `data-reveal` on project cards. They load after `Motion.reveal` runs. Put it on the block around them.
