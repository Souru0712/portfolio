function Experience() {
  const { intro, jobs, education } = CONTENT.experience;
  return (
    <section className="section" id="experience">
      <div className="container">
        <h2 className="h2" data-reveal>Experience</h2>
        <div className="grid experience" data-reveal>
          <p className="lead">{intro}</p>
          {jobs.map((job) => (
            <article key={job.company} className="card stack">
              <h3 className="h3">{job.company}</h3>
              <p className="label">{job.title}</p>
              <p className="small">{job.place}, {job.dates}</p>
              <ul className="bullets">{job.bullets.map((line) => <li key={line}>{line}</li>)}</ul>
            </article>
          ))}
          <article className="card stack">
            <h3 className="h3">{education.school}</h3>
            <p className="label">{education.title}</p>
            <p className="small">{education.dates}, {education.note}</p>
          </article>
        </div>
      </div>
    </section>
  );
}

window.Experience = Experience;
