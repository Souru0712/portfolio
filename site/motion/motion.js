/* Small shared helpers. No library. Load before the section scripts. */
window.Motion = (function () {
  const reducedQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
  const reduced = () => reducedQuery.matches;

  /* Fade and lift elements the first time they enter the screen.
     Call once after render: const stop = Motion.reveal(document.body) */
  function reveal(root) {
    const items = [...root.querySelectorAll('[data-reveal]')];
    if (reduced() || !('IntersectionObserver' in window)) return () => {};
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (!e.isIntersecting) return;
        e.target.classList.add('is-in');
        io.unobserve(e.target);
      });
    }, { threshold: 0.15 });
    items.forEach((el) => {
      if (el.getBoundingClientRect().top < window.innerHeight) return; // already visible: leave alone
      el.classList.add('will-reveal');
      io.observe(el);
    });
    return () => {
      io.disconnect();
      items.forEach((el) => el.classList.remove('will-reveal', 'is-in'));
    };
  }

  /* Make cards glide to their new place after a filter.
     const play = Motion.snapshot(grid);  change the cards;  play();
     Each card needs a stable data-key. */
  function snapshot(container) {
    const before = new Map([...container.children].map((el) => [el.dataset.key, el.getBoundingClientRect()]));
    return function play() {
      if (reduced()) return;
      [...container.children].forEach((el) => {
        const was = before.get(el.dataset.key);
        const now = el.getBoundingClientRect();
        if (!now.width) return;
        const frames = was && was.width
          ? [{ transform: `translate(${was.left - now.left}px, ${was.top - now.top}px)` }, { transform: 'none' }]
          : [{ opacity: 0, transform: 'scale(0.96)' }, { opacity: 1, transform: 'none' }];
        el.animate(frames, { duration: 420, easing: 'cubic-bezier(0.22, 0.8, 0.3, 1)' });
      });
    };
  }

  /* Slide the nav's gold bar under the active link. */
  function follow(bar, link) {
    if (!bar) return;
    if (!link) { bar.style.width = '0px'; return; }
    bar.style.width = link.offsetWidth + 'px';
    bar.style.transform = `translate(${link.offsetLeft}px, ${link.offsetTop + link.offsetHeight - bar.offsetHeight}px)`;
  }

  return { reduced, reveal, snapshot, follow };
})();
