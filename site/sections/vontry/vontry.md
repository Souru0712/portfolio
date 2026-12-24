# Vontry

**Uses:** section-heading, button, data-walk, card, chip, text-link. New section, right after About.

The one project with its own section. Four parts, top to bottom:

1. **Cover:** pine band with the tagline, the status and a real screenshot. The status line says it has no customers yet. Change it only when that changes.
2. **Follow one latte:** a data walk with a screenshot at each step.
3. **Try the ledger** (`Ledger.jsx`): Vontry’s own posting rules in the browser. Rows are only added, never edited. A repeated sale adds nothing. Undo adds an opposite row. A sale posts even when stock is below zero. What is on hand is always the sum of the rows. If the rules in Vontry’s `app/ledger/posting.py` change, change them here.
4. **What I used to build it:** written like a resume. A skill, its tools, two lines on what was done, and links to the code that proves it. Two columns from 768 px up. On phones only the first skill starts open, and a `Show` button opens each of the others.

## Screenshots

They are in `assets/images/vontry/`, taken from Vontry’s own demo: `uv run python scripts/demo.py`, signed in as the owner of Rosewood Coffee, a made-up café. Never use a real business’s data. Crop to the part the step talks about. Save as WebP.

## Facts

All words are in `content/vontry.js`. Every number there is in the Vontry repo. Do not say that it sends stock counts back to Square: that is switched off.
