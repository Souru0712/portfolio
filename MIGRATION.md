# Migration

From the terminal site in `ui_kits/portfolio/` to `site/`. Work on a branch. Delete this file when it is done.

**Status:** steps 1 to 3 and 5 are done. Step 4 waits for Oscar’s yes.

## 1. Move with `git mv`

| From | To |
|---|---|
| `ui_kits/portfolio/index.html` | `site/index.html` |
| `ui_kits/portfolio/{Nav,Hero,Projects,Skills,Experience,Resume,Contact}.jsx` | `site/sections/<name>/<Name>.jsx` |
| `ui_kits/portfolio/assets/profile.jpg` | `site/assets/images/` |
| `ui_kits/portfolio/assets/boot.mp3` | Deleted. Oscar took the music off the site |
| `ui_kits/portfolio/assets/oscar_lam_ho_resume.pdf` | `site/assets/documents/` |

In `vercel.json`, change both destinations from `/ui_kits/portfolio/` to `/site/`.

## 2. Clean `index.html`

- Delete the whole `<style>` block. It forces Michroma on every element with `!important`, so no new font can show until it is gone.
- Delete the starfield, comets, both Google Fonts links, `colors_and_type.css` and the first-click music script.
- Keep EmailJS, React, ReactDOM and Babel.
- Head: `<link rel="stylesheet" href="styles.css">`, the new favicon, and a preload for `typography/fonts/fraunces.woff2` (`as="font" type="font/woff2" crossorigin`).
- Script order: `motion/motion.js`, `components/lineage-map/lineage-map.js`, `sections/hero/cover.js`, the `content/` files, then the sections.

## 3. Build in this order

1. `content/`: move the facts out of the `.jsx` files
2. nav and hero, with the pull-back cover
3. about (new `About.jsx`, split out of `Hero.jsx`)
4. projects, with the gliding filter
5. skills, with the lineage map
6. experience, resume, contact, footer (new `Footer.jsx`)

Each section's `.md` says what it uses and what it replaces. The old files style with inline objects and fixed colors. Replace those with classes.

## 4. Remove, after Oscar says yes

Not used by the new site: `ui_kits/`, root `colors_and_type.css`, root `assets/`, `preview/`, `scraps/`, and `uploads/` (its photo is a copy of `profile.jpg`; its lofi `.mp3` is a different song from `boot.mp3`, so ask first).

## 5. Done when

- [x] No `#00ff88`, Michroma, Fredoka, JetBrains or Inter in `site/`
- [x] No hex or rgba outside `colors.css` and `assets/logo/`
- [x] Hero matches `preview.html` at 1440 px and 390 px, and nothing scrolls sideways at 360 px
- [x] Cover opens by drag, click, Enter and touch, and closes with Escape
- [x] Lineage map lines match the stacks on the project cards
- [x] With reduced motion on, everything still works and nothing slides
- [x] Every nav link shows on phones, with no menu to open
- [x] Resume downloads, projects load from the API and from the fallback list (API checked with test data)
- [ ] Form sends one real message from the live site (so far checked with a stand-in for EmailJS)
- [x] Every link, button and field shows a focus ring
- [x] No fact, number or link changed. Added, each with its source noted in `content/`: Vontry, education, the data walks, and the real tools of each project
