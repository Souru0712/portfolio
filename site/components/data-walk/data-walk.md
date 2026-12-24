# Data walk

One question, and the steps that answer it. The visitor follows the data from one end of a real pipeline to the other. [Web]

```jsx
<DataWalk id="mta" question="How late is each subway line, really?" steps={walk.steps} />
```

- 4 to 7 steps. Each one has a `name` (one word), the `tool`, `what` it does and `why` it was done that way.
- The **why** is the point. It shows how Oscar thinks, not only which tools he used. Prefer a problem he found or a trade-off he made.
- Optional `shot`: a real screenshot, as `{ wide, phone, alt }`. Wide is 1600 by 1120. Phone is 5 by 6, at least 780 px wide.
- It is a tab list. Arrow keys, Home and End move between steps. `Back` and `Next` do the same for everyone else.
- The gold dot is the only gold. All steps share one grid cell, so the page never jumps.
- Under 768 px the step names are hidden from view, and the buttons move up next to the line.

Needs React, so it is not on `preview.html`.
