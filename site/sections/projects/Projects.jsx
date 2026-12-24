// Project cards. The list comes from GitHub (pinned repos), and content/projects.js adds what GitHub does not know.
const plain = (text) => (text || '').replace(/\s*[\u2013\u2014]\s*/g, ', ').trim();

function readableName(slug) {
  const keep = { mta: 'MTA', nyc: 'NYC', etl: 'ETL', api: 'API', aws: 'AWS', sql: 'SQL', dbt: 'dbt' };
  return slug.split('-').map((word) => keep[word] || word.charAt(0).toUpperCase() + word.slice(1)).join(' ');
}

// One project from the API, with the facts from content/ where there are any.
function fromApi(repo) {
  const known = CONTENT.projects.find((p) => p.slug === repo.name);
  if (known) return { ...known, blurb: plain(repo.blurb) || known.blurb, demo: repo.demo || known.demo, repo: repo.repo };
  const tools = [...new Set(repo.stack.map((topic) => CONTENT.toolNames[topic]).filter(Boolean))].slice(0, 6);
  return { slug: repo.name, title: readableName(repo.name), status: repo.status, blurb: plain(repo.blurb), tools, demo: repo.demo, repo: repo.repo };
}

// Used by App. Always gives a list: the pinned repos, or the one in content/projects.js if GitHub does not answer.
async function loadProjects() {
  const { projects } = CONTENT;
  try {
    const stop = new AbortController();
    const timer = setTimeout(() => stop.abort(), 5000);
    const res = await fetch('/api/pinned-repos', { signal: stop.signal });
    clearTimeout(timer);
    const repos = res.ok ? await res.json() : [];
    if (!Array.isArray(repos) || !repos.length) return projects;
    const pinned = repos.map(fromApi);
    // A project with its own section always has a card, pinned or not.
    const featured = projects.filter((p) => p.page);
    return [...featured.map((f) => pinned.find((p) => p.slug === f.slug) || f), ...pinned.filter((p) => !p.page)];
  } catch {
    return projects;
  }
}

function ProjectCard({ project, open, onToggle }) {
  const { slug, title, status, blurb, tools, page, demo, video, repo, walk } = project;
  return (
    <article className={open ? 'card stack project is-open' : 'card stack project'} data-key={slug}>
      <p className="label">{status === 'live' ? 'Live' : 'In progress'}</p>
      <h3 className="h3">{title}</h3>
      <p className="text">{blurb}</p>
      <ul className="chips" aria-label={'Tools in ' + title}>{tools.map((tool) => <li key={tool} className="chip">{tool}</li>)}</ul>
      <div className="project-links">
        {walk && (
          <button type="button" className="btn" aria-expanded={open} aria-controls={slug + '-walk'} onClick={onToggle}>
            {open ? 'Close' : 'Follow the data'}<span className="visually-hidden"> of {title}</span>
          </button>
        )}
        {page && <a className="btn" href={page}>See the whole story</a>}
        {demo && <a className="link" href={demo} target="_blank" rel="noopener">Live demo<span className="visually-hidden"> of {title}</span></a>}
        {video && <a className="link" href={video} target="_blank" rel="noopener">Video demo<span className="visually-hidden"> of {title}</span></a>}
        <a className="link" href={repo} target="_blank" rel="noopener">GitHub<span className="visually-hidden"> code of {title}</span></a>
      </div>
      {walk && <div id={slug + '-walk'} className="project-walk" hidden={!open}>{open && <DataWalk id={slug} question={walk.question} steps={walk.steps} />}</div>}
    </article>
  );
}

function Projects({ projects }) {
  const [tool, setTool] = React.useState('All');
  const [picked, setPicked] = React.useState(undefined); // undefined: nobody chose yet, so the first data walk is open
  const grid = React.useRef(null);
  const play = React.useRef(null);

  const uses = new Map();
  projects.forEach((p) => p.tools.forEach((t) => uses.set(t, (uses.get(t) || 0) + 1)));
  const filters = ['All', ...[...uses.keys()].filter((t) => uses.get(t) > 1).sort((a, b) => uses.get(b) - uses.get(a))];
  const shown = projects.filter((p) => tool === 'All' || p.tools.includes(tool));
  const openSlug = picked === undefined ? projects.find((p) => p.walk)?.slug : picked;

  const change = (update) => { play.current = Motion.snapshot(grid.current); update(); };
  React.useLayoutEffect(() => {
    if (!play.current) return;
    play.current();
    play.current = null;
  }, [tool, picked]);

  const toggle = (slug) => {
    change(() => setPicked(openSlug === slug ? null : slug));
    requestAnimationFrame(() => {
      const card = grid.current.querySelector(`[data-key="${slug}"]`);
      if (card && card.getBoundingClientRect().top < 72) card.scrollIntoView({ block: 'start' });
    });
  };

  return (
    <section className="section" id="projects">
      <div className="container">
        <h2 className="h2" data-reveal>Projects</h2>
        <div className="chips project-filters" role="group" aria-label="Filter projects by tool" data-reveal>
          {filters.map((name) => (
            <button key={name} type="button" className="chip" aria-pressed={tool === name} onClick={() => change(() => setTool(name))}>{name}</button>
          ))}
        </div>
        <p className="visually-hidden" role="status">{shown.length} {shown.length === 1 ? 'project' : 'projects'} shown</p>
        <div ref={grid} className="grid grid-2 project-grid">
          {shown.map((p) => <ProjectCard key={p.slug} project={p} open={openSlug === p.slug} onToggle={() => toggle(p.slug)} />)}
        </div>
      </div>
    </section>
  );
}

window.loadProjects = loadProjects;
window.Projects = Projects;
