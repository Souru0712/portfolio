// Vontry, the project that gets its own section: a cover, a tour, a demo to play with, and a resume-style list of skills.

// One skill, like a line on a resume. Only phones have the Show button. Wider screens always show everything.
function VontrySkill({ skill, tools, did, proof, repo, id, startOpen }) {
  const [open, setOpen] = React.useState(startOpen);
  return (
    <li data-reveal>
      <div className="stack">
        <div className="vontry-skill-name">
          <h4 className="h3">{skill}</h4>
          <button type="button" className="btn vontry-more" aria-expanded={open} aria-controls={id} onClick={() => setOpen(!open)}>
            {open ? 'Hide' : 'Show'}<span className="visually-hidden"> what I did for {skill}</span>
          </button>
        </div>
        <ul className="chips" aria-label={'Tools for ' + skill}>{tools.map((tool) => <li key={tool} className="chip">{tool}</li>)}</ul>
      </div>
      <div id={id} className={open ? 'stack vontry-did is-open' : 'stack vontry-did'}>
        <ul className="bullets">{did.map((line) => <li key={line}>{line}</li>)}</ul>
        <p className="vontry-proof">
          {proof.map(([text, path]) => <a key={path} className="link" href={`${repo}/blob/main/${path}`} target="_blank" rel="noopener">{text}</a>)}
        </p>
      </div>
    </li>
  );
}

function Vontry() {
  const { name, label, tagline, lead, status, dates, repo, shot, walk, skillsTitle, skills } = CONTENT.vontry;
  return (
    <section className="vontry" id="vontry">
      <div className="vontry-cover on-pine">
        <div className="container vontry-cover-grid">
          <div className="stack">
            <p className="label">{label}</p>
            <h2 className="h2" data-reveal>{name}</h2>
            <p className="display-italic">{tagline}</p>
            <p className="text">{lead}</p>
            <div className="hero-actions">
              <a className="btn btn-primary" href="#ledger">Try the demo</a>
              <a className="btn" href={repo} target="_blank" rel="noopener">Code on GitHub</a>
            </div>
            <p className="small">{status}</p>
          </div>
          <picture data-reveal>
            <source media="(max-width: 767px)" srcSet={shot.phone} width="780" height="936" />
            <img className="shot" src={shot.wide} width="1600" height="1120" loading="lazy" alt={shot.alt} />
          </picture>
        </div>
      </div>

      <div className="container vontry-body">
        <div className="stack">
          <h3 className="h3">{walk.title}</h3>
          <DataWalk id="vontry-walk" question={walk.question} steps={walk.steps} />
        </div>
        <div id="ledger" className="vontry-ledger"><Ledger /></div>
        <div>
          <div className="vontry-skills-head">
            <h3 className="h3">{skillsTitle}</h3>
            <p className="label">{dates}</p>
          </div>
          <ul className="vontry-skills">
            {skills.map((item, i) => <VontrySkill key={item.skill} {...item} repo={repo} id={'vontry-did-' + i} startOpen={i === 0} />)}
          </ul>
        </div>
      </div>
    </section>
  );
}

window.Vontry = Vontry;
