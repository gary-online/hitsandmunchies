# Hits & Munchies — Design System

> **The St Pete Original.** Smoke shop • Convenience store • Munchie Mart.

An 80s/90s neon-arcade brand system for **Hits & Munchies**, a smoke shop and
convenience store at 2428 in Saint Petersburg, Florida. This system captures the
store's actual physical identity — glow-in-the-dark ceilings, blacklight neon
signage, Memphis-pattern arcade carpet, Beetlejuice stripes — and turns it into
reusable digital foundations, components, and screens.

---

## Company / product context

Hits & Munchies is a hybrid **smoke shop + convenience store**. Two things set
them apart from the pack of St. Pete smoke shops:

1. **Lowest prices in the area** — price is a headline, not fine print.
2. **It's also a real convenience store** — snacks, candy, cold beer, water,
   energy drinks, sodas, THC beverages. The "Munchie Mart" is the walk-through
   cooler-and-candy half of the store.

The interior is a maximalist sensory overload, and it's fully intentional:
- **Ceilings** packed with glow-in-the-dark and blacklight neon posters
  (Keith-Haring-style line murals, psychedelic art, portrait posters).
- **Floors** in black carpet printed with multicolored Memphis geometric shapes
  (squiggles, triangles, dots, half-circles, zigzags) — the exact look of an old
  movie-theater lobby or 90s mall arcade.
- **Walls** in black-and-white stripes (Beetlejuice), plastered with neon tube
  signs: `MUNCHIE MART`, `OPEN`, `THIS WAY DUMBASS`, `DIABETES →`, `CBD HERE`,
  `EVERYONE IS WELCOME`, `WHORES / BEER → / FOOD`.
- Blacklight-purple LED wash over everything.

The exterior sign is black with **`HITS & MUNCHIES` in seafoam/mint green**
outlined neon, `CONVENIENCE STORE` and `THE ST PETE ORIGINAL` in **pink**, and
`SMOKE SHOP` / `MUNCHIE MART` in multicolor neon. The building itself is
**lavender/purple with mint-teal trim**.

### Products / surfaces in this system
There is no codebase, app, or Figma file — the brand currently exists only as a
physical retail space. This system therefore covers the digital surfaces the
brand *needs*:
- **Marketing website** (`ui_kits/website/`) — home, deals, munchie menu.
- **In-store signage / deal board** (`ui_kits/signage/`) — the loud price
  screens, digital marquees.
- **Sample slide deck** (`slides/`) — for decks, promos, investor/landlord one-pagers.

### Sources given
- Four client reference photos only (stored in `assets/`):
  - `storefront.jpeg` — exterior neon sign + logo lockup.
  - `interior-munchie-mart.jpeg` — Munchie Mart entrance, carpet, coolers.
  - `interior-looperverse.jpeg` — striped-wall aisle, neon signs, glass cases.
  - `interior-candy-aisle.jpeg` — Haring-mural ceiling, candy wall, neon hoops.
- No logo vector, no font files, no brand guide, no code. See caveats below.

---

## CONTENT FUNDAMENTALS

**Voice: loud, funny, unfiltered, St-Pete-local.** The store talks to you like a
sarcastic friend behind the counter who's genuinely stoked you walked in. Real
in-store copy: `THIS WAY DUMBASS`, `DIABETES →`, `PUBLIC USE STOOL`,
`Fucking Delicious`, `SMILE! You're on camera`, `WELCOME TO LOOPERVERSE`,
`EVERYONE IS WELCOME HERE`, `KEEP IT TASTY`.

- **Casing:** Headlines and signage are **ALL CAPS** — it's neon-sign energy.
  Body copy is sentence case. Prices are enormous.
- **Person:** Second person, imperative. "Come in." "Keep it tasty." "Grab a
  cold one." The store addresses *you*.
- **Tone knobs:** Playful → cheeky → a little crude, but always *welcoming*.
  The edginess ("dumbass", mild profanity) is affectionate, never mean, and it
  sits right next to "EVERYONE IS WELCOME." Punch up the fun, never punch down.
- **Price-forward:** Lead with the deal. `COLD BEER`, `$2.99 / 12oz`,
  `$4.99 / 25oz`, `LOWEST PRICES IN ST PETE`. Numbers are hero elements.
- **Punctuation:** Exclamation points are fine and encouraged. Arrows (`→`)
  used as directional/attention devices, straight from the neon signs.
- **Emoji:** Not used. The "emoji" of this brand is a **neon glyph** — a glowing
  arrow, star, or lightning bolt rendered as a neon tube, not a Unicode face.
- **Length:** Short. Signage-length. If it wouldn't fit on a neon sign, cut it.

**Example microcopy**
- Hero: `HITS & MUNCHIES` / `THE ST PETE ORIGINAL`
- Sub: "Smoke shop up front, Munchie Mart in the back. Lowest prices in town."
- CTA buttons: `COME IN`, `SEE THE DEALS`, `KEEP IT TASTY`, `GET DIRECTIONS`
- Deal tag: `SNACKS • SODA • CANDY`, `COLD BEER $2.99`
- Empty state: "Nothing here yet. That's rare — we stock everything."

---

## VISUAL FOUNDATIONS

**Overall vibe:** blacklight arcade at 1am. Everything glows. High contrast,
high saturation, black base, neon everything. Maximalist but organized on a grid
so it stays usable.

### Color
- **Base is near-black** (`--ink-900` #0a0710, a black with a faint violet cast —
  the blacklight room). Pure black (`--black-000`) for the deepest sinks.
- **Neon palette** does all the talking: pink/magenta, red, orange, yellow, lime,
  mint/seafoam, cyan, blue, purple/violet. These are the store's actual tube
  colors. Use **1–2 neon accents per surface as the stars**, others as supporting
  confetti — never all nine shouting at equal volume.
- **Mint/seafoam** (`--neon-mint`) is the primary brand-name color (the sign).
  **Pink** (`--brand-primary`) is the primary action/attention color.
  **Cyan** is the secondary. **Yellow** = deals/signal.
- Paper-white exists only for striped-wall motifs and printed price tags.
- Imagery is **warm-meets-blacklight**: saturated, slightly overexposed neon,
  purple/magenta shadows. Never muted, never b&w, never cool-corporate.

### Type
- **Neon (Monoton*)** — glowing tube headlines, used sparingly for the loudest
  hero moment (like the "OPEN" tube). Always paired with a glow text-shadow.
- **Display (Bungee*)** — chunky arcade signage; the workhorse for H1/H2, buttons,
  price tags. This is the "sign painter" voice.
- **Body (Space Grotesk*)** — geometric, clean, readable UI + paragraph text.
- **Price (Archivo Black/900)** — fat numerals for prices and stats.
- Signage caps track **wide** (`--tracking-mega` for lines like THE ST PETE
  ORIGINAL). Body tracks normal.
- `*` = **Google Fonts substitutions** (see Caveats). No original font files exist.

### Backgrounds & texture
- **Black base** almost everywhere.
- **Signature patterns** (in `--pattern-*` tokens): the **Memphis arcade carpet**
  (scattered neon geometric confetti on black — the floor), **Beetlejuice
  stripes** (b&w vertical), **retro laser grid** (cyan perspective grid), and
  **scanlines** overlay. Use patterns as section backgrounds / accents, not under
  body text.
- Full-bleed neon-interior photos work as hero backgrounds with a dark scrim.
- Gradients: used as **neon glows/washes** (radial magenta-to-transparent), not
  as flat corporate linear-gradient buttons. Avoid bluish-purple SaaS gradients.

### Depth, borders, radii
- **Neon tube = border.** The signature "card" is a dark panel with a **glowing
  colored 2–3px border** (`--border-tube` + `--box-glow-*`). That glow *is* the
  elevation. Regular drop shadows (`--shadow-*`) are soft violet-black and used
  underneath, subtly.
- **Radii:** mostly tight/blocky (`--radius-sm/md`) like arcade signage; **pill**
  (`--radius-pill`) for tags, chips, and price bubbles. Big hero cards use
  `--radius-lg/xl`.
- **Cards:** dark surface (`--surface-card`), tube-glow border in one accent
  color, tight radius, optional scanline/carpet texture. Not soft & rounded &
  drop-shadowed like a SaaS card — they should look lit.

### Motion
- **Neon flicker** (`hm-flicker`) on hero signs — occasional, tasteful, not
  seizure-inducing. **Buzz** (`hm-buzz`) brightness pulse on hover for glow
  elements. **Marquee** (`hm-marquee`) horizontal scroll for ticker banners.
- Easing: `--ease-arcade` has a slight **overshoot bounce** (things pop, like a
  button press in a game). `--ease-out` for calmer transitions.
- **Hover:** glow *intensifies* (brighter, larger box-glow) rather than changing
  color. **Press:** slight shrink (`scale(.97)`) + glow dims briefly, like the
  tube dimming under a finger.

### Layout
- 12-col grid feel, generous dark negative space so neon can breathe.
- Fixed sticky top bar (the "storefront sign") + optional bottom marquee ticker.
- Content max-width ~1200px centered on black.

---

## ICONOGRAPHY

- **Primary system: [Lucide](https://lucide.dev) via CDN** — chosen as the
  closest match to the store's clean neon-tube line-work (consistent 2px stroke,
  rounded caps, monoline — exactly how a neon tube bends). Loaded from CDN in
  components/kits; recolor with `currentColor` and add `--box-glow-*` to make an
  icon read as a lit tube. **This is a substitution** — the store has no icon
  font of its own; flagged for the client.
- **Neon glyphs are the brand's real "icons":** glowing **arrow** (`→` /
  Lucide `arrow-right`), **star** (the window-logo star), **lightning bolt**,
  and directional arrows lifted straight from the in-store signs
  (`THIS WAY →`, `← OPEN`). Prefer a glowing arrow over any decorative icon.
- **No emoji.** No Unicode emoji faces anywhere. Unicode arrows (`→ ← ↑ ↓`) are
  acceptable as inline signage glyphs when a real icon is overkill.
- **No hand-drawn/custom SVG logos.** The brand mark is **type** (see below).
- Product/category imagery uses **real product photography** (candy, cans, cups),
  never illustrated icons.

---

## Brand mark / logo

**A digitized logo now exists** — recreated from the client's own straight-on
storefront-sign photo (`uploads/pasted-1784216135987-0.png`):
- `assets/logo.html` — the full sign lockup, rendered live from brand tokens
  (also a Brand specimen card).
- `assets/logo.png` — a 2000×440 raster export for quick use.

The lockup reproduces the sign faithfully: mint **`HITS & MUNCHIES`** (Anton, the
closest condensed match to the sign lettering) with a purple script ampersand,
pink `CONVENIENCE STORE` / `THE ST PETE ORIGINAL` straplines flanked by
mint/purple neon rule dashes, and multicolor `SMOKE SHOP` / `MUNCHIE MART` tube
lettering in the two side boxes, all inside a mint-top / purple-bottom neon
frame on black.

For app/nav contexts where the full lockup is too wide, use the `Wordmark`
component (mint `HITS & MUNCHIES` + pink strapline in type). **Still worth
requesting from the client:** the original vector artwork and the exact sign
typeface, so the recreation can be swapped for the true source.

---

## Index / manifest

Root files:
- `styles.css` — **the entry point consumers link.** `@import`s all tokens + fonts.
- `tokens/` — `colors.css`, `typography.css`, `spacing.css`, `effects.css`,
  `fonts.css`.
- `thumbnail.html` — homepage tile for this design system.
- `readme.md` — this file.
- `SKILL.md` — Agent-Skills-compatible entry for use in Claude Code.
- `assets/` — the four client reference photos.

Foundations (Design System tab cards): `guidelines/*.card.html` — Colors, Type,
Spacing, Effects, Brand.

Components (`components/`, namespace `window.HitsMunchiesDesignSystem_ec6f4b`):
- `core/` — `Button`, `NeonSign`, `PriceTag`, `Badge`, `Card`, `Marquee`,
  `Divider`, `Wordmark`, `Logo`
- `forms/` — `Input`, `Select`, `Toggle`

UI kits:
- `ui_kits/website/` — marketing site screens.
- `ui_kits/signage/` — in-store deal board / digital signage.

Slides: `slides/` — title, deal, big-quote, menu sample slides.

---

## CAVEATS (please help me iterate)

- **Fonts are Google Fonts substitutions**, not the real storefront sign fonts.
  Please send the actual sign/lettering fonts (or say which typefaces are correct)
  so I can swap them in.
- **No logo vector.** A faithful **digitized logo** now exists (`assets/logo.html`
  + `assets/logo.png`), recreated from your storefront photo — but I still don't
  have the original vector artwork or the exact sign typeface (I used Anton as the
  closest match). Please send the source files if you have them.
- **Icons are Lucide (CDN) as a stand-in** for a neon-tube line style. Confirm or
  send a preferred set.
- Colors are sampled from photographs (variable lighting) — the neon hex values
  are my best read; please confirm brand-exact values if you have them.
