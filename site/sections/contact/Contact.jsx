// No form on purpose: contact.md says why. The visitor writes from their own email app.
function Contact() {
  const { invite, links } = CONTENT.profile;
  const { email, ...others } = links;
  const [copy, setCopy] = React.useState('idle'); // idle, copied, selected
  const address = React.useRef(null);

  React.useEffect(() => {
    if (copy === 'idle') return;
    const timer = setTimeout(() => setCopy('idle'), 3000);
    return () => clearTimeout(timer);
  }, [copy]);

  const copyAddress = async () => {
    try {
      await navigator.clipboard.writeText(email.label);
      setCopy('copied');
    } catch {
      window.getSelection().selectAllChildren(address.current);
      setCopy('selected');
    }
  };

  const label = { idle: 'Copy address', copied: 'Copied', selected: 'Address selected' }[copy];

  return (
    <section className="section" id="contact">
      <div className="container">
        <h2 className="h2" data-reveal>Contact</h2>
        <div className="grid grid-2" data-reveal>
          <div className="stack">
            <p className="lead">{invite}</p>
            {Object.entries(others).map(([key, { label, href }]) => (
              <a key={key} className="link" href={href} target="_blank" rel="noopener">{label}</a>
            ))}
          </div>
          <div className="card stack">
            <h3 className="h3">What are you working on?</h3>
            <p className="text">Write to me from your own email. I’ll reply within about 24 hours.</p>
            <p className="lead" ref={address}>{email.label}</p>
            <div className="contact-actions">
              <a className="btn btn-primary" href={email.href + '?subject=Hello%20from%20your%20portfolio'}>Write an email</a>
              <button type="button" className="btn" onClick={copyAddress}>{label}</button>
            </div>
            <span className="visually-hidden" role="status">{copy === 'idle' ? '' : label}</span>
          </div>
        </div>
      </div>
    </section>
  );
}

window.Contact = Contact;
