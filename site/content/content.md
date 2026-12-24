# Content

The words and facts, kept apart from the design so a style change can never edit a claim.

| File | Where the facts come from |
|---|---|
| `profile.js` | The SQL script in `Hero.jsx`, the links in `Contact.jsx` |
| `vontry.js` | New. The code and docs in the Vontry repo |
| `projects.js` | `FALLBACK_PROJECTS` in `Projects.jsx`. Tools and data walks come from each repo |
| `skills.js` | `SKILL_GROUPS` in `Skills.jsx`, without the levels |
| `experience.js` | `EXPERIENCE` in `Experience.jsx`. Education comes from the résumé PDF |
| `resume.js` | The stats in `Resume.jsx`. "Looking for" is Oscar’s own text from December 2026 |

There is no build step, so each file sets a global: `window.CONTENT = Object.assign(window.CONTENT || {}, { skills: [...] });`

## Copy rules

- Do not add, change or upgrade any fact, number, project or job. A new fact needs a source Oscar controls: his résumé or the code in his repos. Say which one in the file.
- If a repo and the résumé disagree, use what the repo shows, and tell Oscar.
- Oscar must be able to explain every step and number in an interview. If he cannot, take it off.
- First person, short plain sentences, normal capitals. Specific over impressive.
- No "passionate", "game-changing" or "unlock".
- No emoji, em dashes or en dashes. Curly quotes in visible text.
- He is in progress, not an expert.
- Keep the Instagram series title off this site. It has censored profanity, and hiring managers read this page.
