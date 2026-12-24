// The form sends through EmailJS. If that fails, the message stays in the form and the email address is right there.
const EMAILJS = { service: 'service_7hf43jq', template: 'template_5skb6tg', key: 'fhvx67dJ1NEbvF2ht' };

function Contact() {
  const { invite, links } = CONTENT.profile;
  const [status, setStatus] = React.useState('idle'); // idle, sending, sent, failed
  const [errors, setErrors] = React.useState({});
  const form = React.useRef(null);

  const send = async (e) => {
    e.preventDefault();
    const { from_email, message } = form.current.elements;
    const found = {};
    if (!from_email.value.trim()) found.from_email = 'Add your email so I can reply.';
    else if (!from_email.checkValidity()) found.from_email = 'Check your email address. It should look like name@example.com.';
    if (!message.value.trim()) found.message = 'Write a line or two first.';
    setErrors(found);
    const first = Object.keys(found)[0];
    if (first) { setStatus('idle'); form.current.elements[first].focus(); return; }

    setStatus('sending');
    try {
      await window.emailjs.send(EMAILJS.service, EMAILJS.template, { from_email: from_email.value.trim(), message: message.value.trim() }, { publicKey: EMAILJS.key });
      form.current.reset();
      setStatus('sent');
    } catch {
      setStatus('failed');
    }
  };

  const invalid = (name) => (errors[name] ? { 'aria-invalid': true, 'aria-describedby': name + '-error' } : {});
  const error = (name) => errors[name] && <p className="error" role="alert" id={name + '-error'}>{errors[name]}</p>;

  return (
    <section className="section" id="contact">
      <div className="container">
        <h2 className="h2" data-reveal>Contact</h2>
        <div className="grid grid-2 contact" data-reveal>
          <div className="stack">
            <p className="lead">{invite}</p>
            {Object.entries(links).map(([key, { label, href }]) => (
              <a key={key} className="link" href={href} {...(key === 'email' ? {} : { target: '_blank', rel: 'noopener' })}>{label}</a>
            ))}
          </div>
          <form ref={form} className="stack" onSubmit={send} noValidate>
            <label className="field">Your email
              <input id="from_email" className="input" type="email" name="from_email" required autoComplete="email" {...invalid('from_email')} />
            </label>
            {error('from_email')}
            <label className="field">What are you working on?
              <textarea id="message" className="input" name="message" required {...invalid('message')}></textarea>
            </label>
            {error('message')}
            <button type="submit" className="btn btn-primary" disabled={status === 'sending'}>{status === 'sending' ? 'Sending' : 'Send'}</button>
            {status === 'sent' && <p className="success" role="status">Message sent. I’ll reply within about 24 hours.</p>}
            {status === 'failed' && <p className="error" role="alert">The message did not send. Please email me at {links.email.label} instead.</p>}
          </form>
        </div>
      </div>
    </section>
  );
}

window.Contact = Contact;
