// The split cover. cover.js makes the pine half slide away from the gold handle.
function Hero() {
  const hero = React.useRef(null);
  React.useEffect(() => pullBackCover(hero.current), []);
  const { profile, resume } = CONTENT;

  return (
    <section ref={hero} className="hero" id="top">
      <div className="hero-strip"></div>
      <div className="hero-stage">
        <div className="hero-behind" id="hero-behind">
          <p className="label">Behind the cover</p>
          <ul>{profile.interests.map((x) => <li key={x}>{x}</li>)}</ul>
        </div>
        <div className="hero-cover on-pine">
          <h1 className="display">{profile.name}</h1>
          <p className="display-italic">{profile.role}</p>
          <div className="hero-actions">
            <a className="btn btn-primary" href={resume.file} download={resume.saveAs}>Download resume</a>
            <a className="btn" href="#projects">See projects</a>
          </div>
          <button type="button" className="arrow-circle hero-handle" aria-expanded="false" aria-controls="hero-behind" aria-label="Pull back the cover">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M4 12h16M14 6l6 6-6 6" /></svg>
          </button>
        </div>
      </div>
    </section>
  );
}

window.Hero = Hero;
