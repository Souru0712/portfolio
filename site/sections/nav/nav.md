# Nav

**Uses:** button. **Replaces:** `Nav.jsx`. [Web]

Solid pine and sticky, no blur. `Oscar Lam Ho` on the left as text, instead of the `>_` pixel logo.

- Links: About, Vontry, Projects, Skills, Experience, Resume, Contact. Use real `<a href="#projects">` links.
- The section on screen gets `aria-current="true"`, and `Motion.follow(bar, activeLink)` slides the gold bar under it. Call it again on resize.
- Under 1000 px, where 7 links no longer fit beside the name, a `Menu` button (`aria-expanded`) opens the links. The old site hid them on phones with no replacement. Close the menu on a tap or Escape.

```html
<header class="nav on-pine"><div class="container nav-inner">
  <a class="nav-name" href="#top">Oscar Lam Ho</a>
  <button class="btn nav-toggle" aria-expanded="false" aria-controls="nav-links">Menu</button>
  <nav class="nav-links" id="nav-links"><a href="#about">About</a> ... <span class="nav-bar"></span></nav>
</div></header>
```
