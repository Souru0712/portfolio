# Projects

**Uses:** section-heading, chip (filter and tag), card, button, data-walk, text-link. **Replaces:** `Projects.jsx`.

- Cards in `grid project-grid`, with `data-key`: 3 in a row from 1000 px up, 2 from 768 px, 1 on phones. Filtering uses `Motion.snapshot` so cards glide.
- `loadProjects()` asks `/api/pinned-repos` first. After 5 seconds, or on an error, it uses `content/projects.js`.
- For a repo in `content/projects.js`, that file gives the title, tools, status, video and data walk. GitHub gives the order, the description and the links. Any other pinned repo gets a readable name, and its topics become tools through `toolNames`.
- A project with a `walk` gets a `Follow the data` button. The open card takes a full row. One is open at a time, and all start closed, so every project can be scanned first.
- A project with a `page` has its own section. Its card comes first, even when the repo is not pinned.
- The filter shows tools that at least 2 projects use.
- Show readable names: `mta-subway-reliability-tracker` becomes `MTA Subway Reliability Tracker`. Keep MTA, NYC, 311 and ETL as they are.
- `live` shows as `Live`, `wip` as `In progress`, both as an italic label.
- Load the projects once in `App` and pass them down, because Skills needs the same list.
