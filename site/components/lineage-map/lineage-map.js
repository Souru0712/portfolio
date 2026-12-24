/* Lineage map: tools on the left, projects on the right, a line for every real link.
   const destroy = lineageMap(element, [{ name, tools: ['Python', 'SQL'] }, ...]) */
window.lineageMap = function (root, projects) {
  const SVG = 'http://www.w3.org/2000/svg';
  const make = (tag, cls, text) => {
    const el = document.createElement(tag);
    if (cls) el.className = cls;
    if (text) el.textContent = text;
    return el;
  };
  const uses = new Map();
  projects.forEach((p) => p.tools.forEach((t) => uses.set(t, (uses.get(t) || 0) + 1)));
  const tools = [...uses.keys()].sort((a, b) => uses.get(b) - uses.get(a) || a.localeCompare(b));

  root.replaceChildren();
  root.classList.add('lineage');
  const svg = document.createElementNS(SVG, 'svg');
  svg.setAttribute('class', 'lineage-lines');
  svg.setAttribute('aria-hidden', 'true');
  const cols = make('div', 'lineage-cols');
  const status = make('p', 'lead lineage-status');
  status.setAttribute('role', 'status');
  const nodes = [];
  const column = (kind, names, label) => {
    const ul = make('ul', 'lineage-col');
    ul.setAttribute('aria-label', label);
    names.forEach((name) => {
      const li = make('li');
      const btn = make('button', 'lineage-node', name);
      btn.type = 'button';
      btn.setAttribute('aria-pressed', 'false');
      const node = { kind, name, btn };
      btn.addEventListener('click', () => { pinned = pinned === node ? null : node; show(pinned); });
      btn.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse' && !pinned) show(node); });
      btn.addEventListener('pointerleave', (e) => { if (e.pointerType === 'mouse' && !pinned) show(null); });
      nodes.push(node);
      li.append(btn);
      ul.append(li);
    });
    cols.append(ul);
  };
  let pinned = null;
  column('tool', tools, 'Tools');
  column('project', projects.map((p) => p.name), 'Projects');
  root.append(svg, cols, status);

  const find = (kind, name) => nodes.find((n) => n.kind === kind && n.name === name);
  const links = projects.flatMap((p) => p.tools.map((t) => {
    const path = document.createElementNS(SVG, 'path');
    path.setAttribute('pathLength', '1');
    svg.append(path);
    return { from: find('tool', t), to: find('project', p.name), path };
  }));

  function place() {
    const box = root.getBoundingClientRect();
    links.forEach(({ from, to, path }) => {
      const a = from.btn.getBoundingClientRect();
      const b = to.btn.getBoundingClientRect();
      const x1 = a.right - box.left, y1 = a.top + a.height / 2 - box.top;
      const x2 = b.left - box.left, y2 = b.top + b.height / 2 - box.top;
      const mid = (x1 + x2) / 2;
      path.setAttribute('d', `M${x1},${y1} C${mid},${y1} ${mid},${y2} ${x2},${y2}`);
    });
  }

  let run = 0;
  function sendDots(active, forward) {
    const id = ++run;
    svg.querySelectorAll('.lineage-dot').forEach((d) => d.remove());
    if (Motion.reduced() || !active.length) return;
    const dots = active.map((link) => {
      const c = document.createElementNS(SVG, 'circle');
      c.setAttribute('class', 'lineage-dot');
      c.setAttribute('r', '6');
      svg.append(c);
      return { c, path: link.path, len: link.path.getTotalLength() };
    });
    const start = performance.now();
    (function step(now) {
      if (id !== run) return;
      const t = Math.min(Math.max((now - start) / 700, 0), 1);
      const k = 1 - Math.pow(1 - t, 3);
      dots.forEach(({ c, path, len }) => {
        const pt = path.getPointAtLength(len * (forward ? k : 1 - k));
        c.setAttribute('cx', pt.x);
        c.setAttribute('cy', pt.y);
      });
      if (t < 1) requestAnimationFrame(step);
      else dots.forEach(({ c }) => c.remove());
    })(start);
  }

  function show(pick) {
    const active = pick ? links.filter((l) => l.from === pick || l.to === pick) : [];
    const lit = new Set(active.flatMap((l) => [l.from, l.to]));
    root.classList.toggle('has-pick', !!pick);
    nodes.forEach((n) => {
      n.btn.classList.toggle('is-on', lit.has(n));
      n.btn.setAttribute('aria-pressed', String(n === pinned));
    });
    links.forEach((l) => l.path.classList.toggle('is-on', active.includes(l)));
    active.forEach((l) => svg.append(l.path)); // lit lines on top
    sendDots(active, !pick || pick.kind === 'tool');
    if (!pick) status.textContent = 'Pick a tool or a project to see how they connect.';
    else if (pick.kind === 'tool') status.textContent = `${pick.name} is in ${active.length} ${active.length === 1 ? 'project' : 'projects'}.`;
    else status.textContent = `${pick.name} uses ${active.map((l) => l.from.name).join(', ')}.`;
  }

  const ro = new ResizeObserver(place);
  ro.observe(root);
  document.fonts.ready.then(place);
  place();
  show(null);
  return () => { run++; ro.disconnect(); root.replaceChildren(); };
};
