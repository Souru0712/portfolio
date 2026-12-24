// The facts from the old SQL result table, as normal text.
function About() {
  const { philosophy, role, facts, stack, links } = CONTENT.profile;
  return (
    <section className="section" id="about">
      <div className="container">
        <h2 className="h2" data-reveal>About</h2>
        <div className="grid grid-2 about-grid">
          <div className="stack" data-reveal>
            <p className="lead">{philosophy}</p>
            <dl className="facts">
              {[['Role', role], ...facts].map(([term, value]) => (
                <div key={term}>
                  <dt className="label">{term}</dt>
                  <dd>{value}</dd>
                </div>
              ))}
            </dl>
            <ul className="chips" aria-label="Main tools">
              {stack.map((tool) => <li key={tool} className="chip">{tool}</li>)}
            </ul>
          </div>
          <div className="stack about-side" data-reveal>
            <img className="photo about-photo" src="assets/images/profile.jpg" width="2272" height="2368" loading="lazy" alt="Oscar Lam Ho" />
            <a className="link" href={links.github.href} target="_blank" rel="noopener">GitHub</a>
            <a className="link" href={links.linkedin.href} target="_blank" rel="noopener">LinkedIn</a>
          </div>
        </div>
      </div>
    </section>
  );
}

window.About = About;
