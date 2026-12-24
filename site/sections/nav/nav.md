# Nav

**Replaces:** `Nav.jsx`. [Web]

Solid pine and sticky, no blur. `Oscar Lam Ho` on the left as text, instead of the `>_` pixel logo.

- Links: About, Vontry, Projects, Skills, Experience, Resume, Contact. Use real `<a href="#projects">` links.
- The section on screen gets `aria-current="true"`, and `Motion.follow(bar, activeLink)` slides the gold bar under it. Call it again on resize.
- Every link is always visible, at every width. There is no menu to open, so each section is one tap away.
- 1000 px and up: one row, full size. 700 to 999 px: one row, smaller text. Under 700 px: the name and the 7 links sit in 2 rows of 4, each 44 px tall.
- An 8th link breaks the 2 rows of 4. Take one out before adding one.

```html
<header class="nav on-pine"><div class="container nav-inner">
  <a class="nav-name" href="#top">Oscar Lam Ho</a>
  <nav class="nav-links" id="nav-links"><a href="#about">About</a> ... <span class="nav-bar"></span></nav>
</div></header>
```
