// Sticky pine bar. The gold bar slides under the section on screen. Every link is always visible: one row, or two rows of four on phones.
const NAV_LINKS = [['about', 'About'], ['vontry', 'Vontry'], ['projects', 'Projects'], ['skills', 'Skills'], ['experience', 'Experience'], ['resume', 'Resume'], ['contact', 'Contact']];

function Nav() {
  const [active, setActive] = React.useState(null);
  const links = React.useRef(null);
  const bar = React.useRef(null);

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

  return (
    <header className="nav on-pine">
      <div className="container nav-inner">
        <a className="nav-name" href="#top">{CONTENT.profile.name}</a>
        <nav ref={links} id="nav-links" className="nav-links" aria-label="Sections">
          {NAV_LINKS.map(([id, label]) => (
            <a key={id} href={'#' + id} aria-current={active === id ? 'true' : undefined}>{label}</a>
          ))}
          <span ref={bar} className="nav-bar"></span>
        </nav>
      </div>
    </header>
  );
}

window.Nav = Nav;
