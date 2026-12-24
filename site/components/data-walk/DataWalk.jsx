// Data walk: one question, and the steps that answer it. A tab list, so the arrow keys work too.
// <DataWalk id="mta" question="..." steps={[{ name, tool, what, why, shot? }]} />
// shot = { wide, phone, alt } adds a real screenshot next to the text.
function DataWalk({ id, question, steps }) {
  const [at, setAt] = React.useState(0);
  const stops = React.useRef([]);
  const last = steps.length - 1;

  const onKeyDown = (e) => {
    const to = { ArrowRight: Math.min(at + 1, last), ArrowLeft: Math.max(at - 1, 0), Home: 0, End: last }[e.key];
    if (to === undefined) return;
    e.preventDefault();
    setAt(to);
    stops.current[to].focus();
  };

  return (
    <div className="walk" style={{ '--n': steps.length, '--i': at }}>
      <p className="lead" id={id + '-question'}>{question}</p>
      <div className="walk-line" role="tablist" aria-labelledby={id + '-question'} onKeyDown={onKeyDown}>
        <span className="walk-done" aria-hidden="true"></span>
        {steps.map((step, i) => (
          <button key={step.name} ref={(el) => { stops.current[i] = el; }} type="button" role="tab" className={i < at ? 'walk-stop is-past' : 'walk-stop'}
            id={`${id}-tab-${i}`} aria-controls={`${id}-panel-${i}`} aria-selected={i === at} tabIndex={i === at ? 0 : -1} onClick={() => setAt(i)}>
            <span className="walk-name">{step.name}</span>
          </button>
        ))}
        <span className="walk-dot" aria-hidden="true"></span>
      </div>
      <div className="walk-panels">
        {steps.map((step, i) => (
          <div key={step.name} role="tabpanel" className={['walk-panel', step.shot && 'has-shot', i === at && 'is-on'].filter(Boolean).join(' ')}
            id={`${id}-panel-${i}`} aria-labelledby={`${id}-tab-${i}`}>
            <div className="stack">
              <p className="label">{step.tool}</p>
              <h4 className="h3">{step.name}</h4>
              <p className="text">{step.what}</p>
            </div>
            <div className="stack walk-why">
              <p className="label">Why</p>
              <p className="text">{step.why}</p>
            </div>
            {step.shot && (
              <picture className="walk-shot">
                <source media="(max-width: 767px)" srcSet={step.shot.phone} width="900" height="1080" />
                <img className="shot" src={step.shot.wide} width="1600" height="1120" loading="lazy" alt={step.shot.alt} />
              </picture>
            )}
          </div>
        ))}
      </div>
      <div className="walk-buttons">
        <button type="button" className="btn" disabled={at === 0} onClick={() => setAt(at - 1)}>Back</button>
        <button type="button" className="btn" onClick={() => setAt(at === last ? 0 : at + 1)}>{at === last ? 'Start over' : 'Next: ' + steps[at + 1].name}</button>
        <p className="small">Step {at + 1} of {steps.length}</p>
      </div>
    </div>
  );
}

window.DataWalk = DataWalk;
