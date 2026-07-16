# Hits & Munchies — Marketing Website UI kit

Interactive click-through of the brand's marketing site. Recreates the store's
neon-arcade vibe as a responsive web experience.

## Screens (`route` state in `App.jsx`)
- **Home** (`HomeScreen.jsx`) — neon hero over the interior photo, deal marquee,
  category cards (Smoke Shop / Candy / Cold Beer / Energy), today's-steal strip,
  location footer.
- **Deals** (`DealsScreen.jsx`) — filterable deal grid, "lowest prices" headline.
- **Munchie Menu** (`MenuScreen.jsx`) — priced menu of candy / beer / energy / water.

Shared: `TopBar.jsx` (nav + `Icon` helper), `LocationFooter` (in HomeScreen).

## Composition
Built entirely from the design-system components
(`window.HitsMunchiesDesignSystem_ec6f4b`): `Wordmark`, `Button`, `NeonSign`,
`Badge`, `Card`, `PriceTag`, `Divider`, `Marquee`. Icons via **Lucide CDN**
(rendered as lit neon glyphs through the `Icon` helper).

Open `index.html`. Nav switches screens; deal filters and hover states are live.

**Note:** all product names/prices are representative placeholders based on the
reference photos (Trolli, AriZona, Monster, etc.) — confirm real inventory with
the client.
