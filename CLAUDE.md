# Working rules

Read `DESIGN.md` for the map. Then read only the folder you are changing, plus `site/colors/colors.md`.

- Colors, sizes and spacing come from tokens. No hex or rgba outside `site/colors/colors.css` and `site/assets/logo/`.
- Fraunces is the only font. Gold is never text on cream or white.
- One folder per piece: spec, CSS and script together. A new CSS file also needs a line in `site/styles.css`.
- When a rule changes, change the `.md` and the code in the same commit.
- Before adding any animation, read `site/motion/motion.md`.
- Never change a fact in `site/content/`.
- No build step and no new libraries. React 18 and Babel load in the browser.
- After any visual change, check 1440 px and 390 px.
