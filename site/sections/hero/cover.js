/* Pull-back cover. const destroy = pullBackCover(heroElement) */
window.pullBackCover = function (hero) {
  const cover = hero.querySelector('.hero-cover');
  const behind = hero.querySelector('.hero-behind');
  const handle = hero.querySelector('.hero-handle');
  const EASE = 'cubic-bezier(0.22, 0.8, 0.3, 1)';
  let open = false, x = 0, drag = null, moved = false, anim = null;

  const max = () => cover.offsetWidth * parseFloat(getComputedStyle(hero).getPropertyValue('--open'));
  const paint = (v) => { x = v; cover.style.transform = v ? `translateX(${v}px)` : ''; };

  function settle(next) {
    open = next;
    const from = x, to = open ? max() : 0;
    hero.classList.toggle('is-open', open);
    hero.classList.add('is-showing');
    handle.setAttribute('aria-expanded', String(open));
    behind.setAttribute('aria-hidden', String(!open));
    if (anim) anim.cancel();
    paint(to);
    const done = () => { if (!open && !drag) hero.classList.remove('is-showing'); };
    if (Motion.reduced() || from === to) return done();
    anim = cover.animate([{ transform: `translateX(${from}px)` }, { transform: `translateX(${to}px)` }], { duration: 480, easing: EASE });
    anim.onfinish = () => { anim = null; done(); };
  }

  function down(e) {
    if (e.button) return;
    if (anim) { x = new DOMMatrix(getComputedStyle(cover).transform).m41; anim.cancel(); anim = null; paint(x); }
    drag = { startX: e.clientX, from: x };
    moved = false;
    handle.setPointerCapture(e.pointerId);
  }
  function move(e) {
    if (!drag) return;
    const dx = e.clientX - drag.startX;
    if (Math.abs(dx) > 4) { moved = true; hero.classList.add('is-showing'); }
    if (moved) paint(Math.min(Math.max(drag.from + dx, 0), max()));
  }
  function up() {
    if (!drag) return;
    const from = drag.from;
    drag = null;
    if (moved) settle(x > from ? x > max() * 0.25 : x > max() * 0.75); // a short pull is enough
  }
  function click(e) {
    if (moved && e.detail) { moved = false; return; }               // this click ended a drag
    settle(!open);
  }
  function key(e) { if (e.key === 'Escape' && open) settle(false); }
  function focus(e) { if (open && !handle.contains(e.target)) { settle(false); hero.scrollLeft = 0; } } // tabbing to a covered button closes it
  function resize() { if (anim) { anim.cancel(); anim = null; } paint(open ? max() : 0); }

  handle.addEventListener('pointerdown', down);
  handle.addEventListener('pointermove', move);
  handle.addEventListener('pointerup', up);
  handle.addEventListener('pointercancel', up);
  handle.addEventListener('click', click);
  hero.addEventListener('keydown', key);
  cover.addEventListener('focusin', focus);
  window.addEventListener('resize', resize);
  behind.setAttribute('aria-hidden', 'true');

  // One small nudge on load, so people see that it moves
  if (!Motion.reduced()) {
    cover.animate([{ transform: 'none' }, { transform: 'translateX(28px)' }, { transform: 'none' }], { duration: 900, delay: 700, easing: 'ease-in-out' });
  }
  return () => {
    if (anim) anim.cancel();
    window.removeEventListener('resize', resize);
    hero.removeEventListener('keydown', key);
    cover.removeEventListener('focusin', focus);
    [['pointerdown', down], ['pointermove', move], ['pointerup', up], ['pointercancel', up], ['click', click]]
      .forEach(([n, f]) => handle.removeEventListener(n, f));
  };
};
