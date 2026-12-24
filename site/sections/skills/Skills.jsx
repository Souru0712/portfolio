// The lineage map draws the same list as the Projects section, so every line leads to a real repo.
function Skills({ projects }) {
  const map = React.useRef(null);
  React.useEffect(() => {
    if (!projects.length) return;
    return lineageMap(map.current, projects.map((p) => ({ name: p.title, tools: p.tools })));
  }, [projects]);

  return (
    <section className="section" id="skills">
      <div className="container">
        <h2 className="h2" data-reveal>Skills</h2>
        <div ref={map}></div>
        <div className="grid grid-3 skill-groups" data-reveal>
          {CONTENT.skills.map(({ group, items }) => (
            <div key={group} className="stack">
              <h3 className="h3">{group}</h3>
              <ul className="chips">{items.map((item) => <li key={item} className="chip">{item}</li>)}</ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

window.Skills = Skills;
