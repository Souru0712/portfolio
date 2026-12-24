function Resume() {
  const { file, saveAs, stats, lookingFor } = CONTENT.resume;
  return (
    <section className="section" id="resume">
      <div className="container">
        <h2 className="h2" data-reveal>Resume</h2>
        <div className="resume-stats" data-reveal>
          {stats.map(({ value, label }) => (
            <p key={label} className="figure">
              <span className="figure-value">
                {/* Fraunces has no infinity sign, so it is drawn. */}
                {value === 'infinity'
                  ? <svg className="resume-infinity" viewBox="0 0 64 32" fill="none" stroke="currentColor" strokeWidth="6" strokeLinecap="round" role="img" aria-label="Infinite"><path d="M32 16C26 7 20 4 15 4a12 12 0 0 0 0 24c5 0 11-3 17-12s12-12 17-12a12 12 0 0 1 0 24c-5 0-11-3-17-12z" /></svg>
                  : value}
              </span>
              <span className="small">{label}</span>
            </p>
          ))}
        </div>
        <div className="stack" data-reveal>
          <h3 className="h3">Looking for</h3>
          {lookingFor.map((line) => <p key={line} className="lead">{line}</p>)}
          <a className="btn btn-primary" href={file} download={saveAs}>Download resume</a>
        </div>
      </div>
    </section>
  );
}

window.Resume = Resume;
