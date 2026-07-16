Loud price tag — the "lowest prices in St Pete" hero. Fat Archivo numerals with dollars/cents split, optional label + unit.

```jsx
<PriceTag label="Cold beer" price={2.99} unit="12oz" size="lg" />
<PriceTag price="$4.99" unit="25oz" accent="lime" />
```

- **price**: number or "$x.xx" string; auto-splits cents smaller.
- **label** above, **unit** below. **accent**: yellow (deals, default), lime, pink, cyan. **size**: sm | md | lg.
