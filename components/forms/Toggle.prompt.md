Neon toggle switch — track and knob light up when on.

```jsx
const [on, setOn] = React.useState(true);
<Toggle checked={on} onChange={setOn} label="21 or older" accent="lime" />
```

Controlled via `checked` / `onChange(next)`.
