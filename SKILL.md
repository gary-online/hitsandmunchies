---
name: hits-and-munchies-design
description: Use this skill to generate well-branded interfaces and assets for Hits & Munchies (an 80s/90s neon-arcade St. Pete smoke shop + convenience store), either for production or throwaway prototypes/mocks/etc. Contains essential design guidelines, colors, type, fonts, assets, and UI kit components for prototyping.
user-invocable: true
---

Read the `readme.md` file within this skill, and explore the other available files.

If creating visual artifacts (slides, mocks, throwaway prototypes, etc), copy assets out and create static HTML files for the user to view. If working on production code, you can copy assets and read the rules here to become an expert in designing with this brand.

If the user invokes this skill without any other guidance, ask them what they want to build or design, ask some questions, and act as an expert designer who outputs HTML artifacts _or_ production code, depending on the need.

## Quick orientation
- **Entry CSS:** `styles.css` (`@import`s everything in `tokens/`). Link it and use the CSS custom properties — never hardcode hex.
- **The vibe:** blacklight arcade at 1am. Near-black base (`--ink-900`), 1–2 neon accents as stars per surface, glowing tube borders instead of drop shadows, Memphis arcade-carpet + Beetlejuice-stripe patterns, ALL-CAPS signage type, loud fat price tags. Voice is loud, funny, unfiltered, welcoming. No emoji.
- **Tokens:** `tokens/colors.css`, `typography.css`, `spacing.css`, `effects.css` (glows + patterns + motion), `fonts.css`.
- **Components** (`components/`, `window.HitsMunchiesDesignSystem_ec6f4b`): Button, NeonSign, Wordmark, PriceTag, Badge, Card, Marquee, Divider, Input, Select, Toggle. Each has a `.prompt.md` with usage.
- **UI kits:** `ui_kits/website/` (marketing site) and `ui_kits/signage/` (in-store deal board).
- **Assets:** `assets/` holds the four client reference photos (no logo vector — render the wordmark in type).
- **Fonts are Google Fonts substitutions** (Monoton, Bungee, Space Grotesk, Archivo) — see readme caveats.
