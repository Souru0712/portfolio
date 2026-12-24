// Sticky pine bar. The gold bar slides under the section on screen. Under 900 px the links open from a Menu button.
const NAV_LINKS = [['about', 'About'], ['vontry', 'Vontry'], ['projects', 'Projects'], ['skills', 'Skills'], ['experience', 'Experience'], ['resume', 'Resume'], ['contact', 'Contact']];

function Nav() {
  const [active, setActive] = React.useState(null);
  const [open, setOpen] = React.useState(false);
  const links = React.useRef(null);
  const bar = React.useRef(null);
  const toggle = React.useRef(null);

  React.useEffect(() => {
    const spy = () => {
      const atEnd = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
      const passed = NAV_LINKS.map(([id]) => id).filter((id) => {
        const el = document.getElementById(id);
        return el && el.getBoundingClientRect().top < 200;
      });
      setActive(atEnd && passed.length ? 'contact' : passed.pop() || null);
    };
    spy();
    window.addEventListener('scroll', spy, { passive: true });
    window.addEventListener('resize', spy);
    return () => { window.removeEventListener('scroll', spy); window.removeEventListener('resize', spy); };
  }, []);

  React.useEffect(() => {
    const place = () => Motion.follow(bar.current, links.current.querySelector('[aria-current]'));
    place();
    document.fonts.ready.then(place);
    window.addEventListener('resize', place);
    return () => window.removeEventListener('resize', place);
  }, [active]);

  React.useEffect(() => {
    if (!open) return;
    const key = (e) => { if (e.key === 'Escape') { setOpen(false); toggle.current.focus(); } };
    document.addEventListener('keydown', key);
    return () => document.removeEventListener('keydown', key);
  }, [open]);

  return (
    <header className="nav on-pine">
      <div className="container nav-inner">
        <a className="nav-name" href="#top" onClick={() => setOpen(false)}>{CONTENT.profile.name}</a>
        <button ref={toggle} type="button" className="btn nav-toggle" aria-expanded={open} aria-controls="nav-links" onClick={() => setOpen(!open)}>
          {open ? 'Close' : 'Menu'}
        </button>
        <nav ref={links} id="nav-links" className={open ? 'nav-links is-open' : 'nav-links'} aria-label="Sections">
          {NAV_LINKS.map(([id, label]) => (
            <a key={id} href={'#' + id} aria-current={active === id ? 'true' : undefined} onClick={() => setOpen(false)}>{label}</a>
          ))}
          <span ref={bar} className="nav-bar"></span>
        </nav>
      </div>
    </header>
  );
}

window.Nav = Nav;
