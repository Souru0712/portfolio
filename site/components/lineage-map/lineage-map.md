# Lineage map [Web]

Tools on the left, projects on the right, a line for every real link. Pick one and its lines draw in forest, with a gold dot running along each. Data engineers use lineage graphs to see where data comes from, so the animation shows his field, not only his taste.

- Names are 44 px tall for fingers and 36 px for a mouse.
- Hover previews, click or tap keeps it, a second click clears it. Tab and Enter work too.
- The sentence under the map says the same thing in words, for screen readers.
- **Every line must come from a project's own stack.** Never add a line to make the map look fuller. Skills with no public project stay in the Skills list and out of the map.
- Skip tags that are not tools: `data-engineering`, `etl`, `streaming`.

```jsx
const box = useRef(null);
useEffect(() => {
  if (projects.length) return lineageMap(box.current, projects.map((p) => ({ name: p.title, tools: p.tools })));
}, [projects]);
return <div ref={box} />;
```

Tool names have to be cleaned first (`python` to `Python`), the same way as on the cards.
