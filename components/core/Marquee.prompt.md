Scrolling neon ticker — the deal-crawl that runs across the top/bottom of a page or signage screen.

```jsx
<Marquee accent="yellow" speed={28}>
  <span>Lowest prices in St Pete</span>
  <span>Cold beer $2.99</span>
  <span>Open till 2am</span>
</Marquee>
```

Each child becomes a ticker item, separated by the `separator` glyph (★ default). `speed` = seconds per loop.
