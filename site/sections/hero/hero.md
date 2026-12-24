# Hero

**Uses:** button, arrow-circle, photo. **Replaces:** the SQL editor in `Hero.jsx`.

This is the Instagram split cover: cream on the left third, pine on the right two thirds, bold title over an italic line. [Brand] On phones the cream becomes a band on top.

- Title: `Oscar Lam Ho`. Italic line: `Data Engineer in Progress`. Both are his existing words.
- Buttons: `Download resume` (gold), `See projects` (outline).
- The cream third stays empty until `assets/images/hero.jpg` exists. Then swap `.hero-strip` for `<img class="hero-photo">`.

## Pull-back cover [Web]

The gold circle sits on the seam. Drag it right or press it, and the cover slides back to show his interests from the old SQL script: the person behind the job title. Escape or a second press closes it. The cover nudges once on load as a hint.

The same interests are listed in About, so nobody misses them.

```html
<section class="hero" id="top">
  <div class="hero-strip"></div>
  <div class="hero-stage">
    <div class="hero-behind" id="hero-behind">
      <p class="label">Behind the cover</p>
      <ul><li>Love Coffee</li><li>Sushi Crafter</li><li>Latte Art Designer</li><li>Ramen Enthusiast</li></ul>
    </div>
    <div class="hero-cover on-pine">
      <h1 class="display">Oscar Lam Ho</h1>
      <p class="display-italic">Data Engineer in Progress</p>
      <div class="hero-actions">(2 buttons)</div>
      <button class="arrow-circle hero-handle" aria-expanded="false" aria-controls="hero-behind" aria-label="Pull back the cover">(arrow-right SVG)</button>
    </div>
  </div>
</section>
```

In React: `useEffect(() => pullBackCover(ref.current), [])`.
