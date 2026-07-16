# Hits & Munchies — In-Store Signage UI kit

A 1280×720 digital **deal board** for the TVs inside the store. Auto-rotates
through featured deals with giant neon price tags, a live clock, an OPEN sign,
and a scrolling deal-crawl ticker at the bottom. Carpet + scanline backdrop.

- `SignageBoard.jsx` — the whole board (rotates every ~4s).
- `index.html` — mounts it centered on black.

Composed from `NeonSign`, `PriceTag`, `Badge`, `Marquee`, `Wordmark`, `Divider`.
Edit the `BOARDS` array to change featured deals. Prices are placeholders —
confirm with client.
