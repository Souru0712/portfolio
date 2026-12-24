// Copyright line and the music. Music starts only when the button is pressed, and the file loads only then.
function Footer() {
  const [playing, setPlaying] = React.useState(false);
  const audio = React.useRef(null);
  const { copyright, song } = CONTENT.profile;

  const toggle = () => {
    const el = audio.current;
    if (!el.paused) { el.pause(); return; }
    el.volume = 0.35;
    el.play().catch(() => setPlaying(false));
  };

  return (
    <footer className="footer on-pine">
      <div className="container footer-inner">
        <p className="small">{copyright}</p>
        <div className="footer-music">
          <p className="small">{song}</p>
          <button type="button" className="btn" onClick={toggle}>
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              {playing ? <path d="M8 5v14M16 5v14" /> : <path d="M8 5v14l11-7z" />}
            </svg>
            {playing ? 'Pause music' : 'Play music'}
          </button>
          <audio ref={audio} src="assets/audio/boot.mp3" preload="none" loop onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)}></audio>
        </div>
      </div>
    </footer>
  );
}

window.Footer = Footer;
