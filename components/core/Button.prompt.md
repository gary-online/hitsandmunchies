Neon arcade action button for Hits & Munchies — use for any CTA (`COME IN`, `SEE THE DEALS`). ALL-CAPS signage type with a glowing tube border; glow intensifies on hover, shrinks on press.

```jsx
<Button variant="primary" accent="pink" size="lg" onClick={go}>See the deals</Button>
<Button variant="tube" accent="cyan">Get directions →</Button>
<Button variant="ghost" accent="mint" size="sm">Menu</Button>
```

- **variant**: `primary` (solid neon fill on dark), `secondary` (tinted glass), `ghost` (text + glow), `tube` (lit outline on black — the neon-sign look).
- **accent**: `pink` (default action), `cyan`, `mint`, `yellow` (deals).
- **size**: `sm` | `md` | `lg`. Content is auto-uppercased.
