# Portfolio Design System: Oscar Lam Ho

The portfolio should look like the same person who runs the Instagram page `souru.0712`.

**The look:** editorial, calm and flat, like a well-set book cover. Cream page, pine blocks, one serif, a little gold. Photos carry the mood. Four interactive pieces carry the surprise: the cover, the data walk, the ledger and the lineage map.

**Never:** a terminal, neon, a SaaS template, or a motivational page.

Tags in every file: **[Brand]** is approved on Instagram, do not change it. **[Web]** is a new rule for the site, and Oscar can change it.

## The tree

```
portfolio/
├── CLAUDE.md                 working rules, read automatically
├── DESIGN.md                 this map
├── MIGRATION.md              old site to new site, step by step
├── README.md, SKILL.md       replace the terminal versions
├── vercel.json, api/         stay where they are
└── site/                     everything the browser loads
    ├── index.html            head, scripts, and a first hero that shows before React
    ├── App.jsx               section order, loads the projects once
    ├── styles.css            the one stylesheet, imports the rest
    ├── preview.html          every component on one page
    │
    ├── colors/               FOUNDATIONS
    ├── typography/           + fonts/
    ├── layout/               spacing, grid, corners
    ├── motion/               timing, rules, shared helpers
    │
    ├── components/           REUSABLE PIECES
    │   ├── arrow-circle/     ├── key-figure/
    │   ├── button/           ├── lineage-map/   (interactive)
    │   ├── card/             ├── photo/
    │   ├── chip/             ├── section-heading/
    │   ├── form-field/       ├── text-link/
    │   └── data-walk/        (interactive)
    │
    ├── sections/             PARTS OF THE PAGE, top to bottom
    │   └── nav, hero (interactive), about,
    │       vontry (interactive), projects, skills,
    │       experience, resume, contact, footer
    │
    ├── content/              the words and facts
    └── assets/               icons, logo, images, audio, documents
```

Each folder holds its own spec (`.md`) and code (`.css`, plus `.js` or `.jsx` when needed). To change the button, open `components/button/` and nothing else.

## Who can use what

```
content ─┐
         ├─> sections ─> components ─> foundations
assets ──┘
```

Things point one way only. A component never knows which section it is in. Foundations never mention a component. If two sections need the same thing, it moves to `components/`.

| Section | Components |
|---|---|
| nav | button |
| hero | button, arrow-circle, photo |
| about | section-heading, chip, text-link, photo |
| vontry | section-heading, button, data-walk, card, chip, text-link |
| projects | section-heading, chip, card, button, data-walk, text-link |
| skills | section-heading, lineage-map, chip |
| experience | section-heading, card |
| resume | section-heading, key-figure, button |
| contact | section-heading, form-field, button, text-link |
| footer | button |
