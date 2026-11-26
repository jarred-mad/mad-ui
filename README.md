# @mad/ui

The MAD design system. One visual language across madsportshub, socalmaddawgs,
the Virtual Academy, MAD Merch, MAD Collectives and the PM tool.

Extracted from `madsportshub/app/globals.css` on 23 Nov 2026. The CSS was moved
**verbatim** — the emitted stylesheet was byte-identical before and after
(174,311 bytes both sides), so nothing in this package is a reinterpretation of
the system. `madsportshub/docs/reference-landing-page.html` remains the single
source of truth for what the system is; this package is how it travels.

## Consuming it

```css
/* app/globals.css */
@import "tailwindcss";
@import "@mad/ui/css";
@source "../node_modules/@mad/ui/src";
```

The `@source` line is not optional. Tailwind 4 only emits utilities it can see,
and without it any utility class used inside this package is stripped from the
consuming app's build.

```tsx
import { Button, SectionHeading, SurfaceCard } from '@mad/ui'
```

While the package still lives inside madsportshub, the import resolves through a
tsconfig path alias and the CSS through a relative path. When it moves to its own
repo those become a real dependency and **no call site changes**.

## What's in it

| | |
|---|---|
| `system.css` | tokens, the `@theme inline` bridge to Tailwind utilities, base layer, component classes |
| `Button` | red fill or ghost with a gold hairline. Renders `next/link`, `<a>` or `<button>` by props |
| `Eyebrow` | 12px uppercase gold label over a 28×1px rule |
| `SectionHeading` | eyebrow + statement + lead, optionally centred |
| `SurfaceCard` | onyx fill, graphite hairline. `featured` adds a gold border and nothing else |
| `ImageField` | atmospheric placeholder standing in for photography |
| `Logo` | the wordmark plus a property name. `word` is a prop; the asset is served from each property's own `public/` |
| `EcosystemNav` | the thin cross-property bar above the masthead |
| `PROPERTIES` | the five properties and their canonical URLs |
| `dashboard.css` | operating-surface classes for the dashboards below; every class has an `.on-light` variant |
| `StatTile` | small-caps gold label, serif numeral, optional up/down/flat delta and a hint |
| `Badge` | status pill: neutral, positive, warning, danger, gold (hairline) or red (the one fill, for counts) |
| `Toggle` | `role="switch"` button; on = red track. Client component |
| `DataTable` | typed columns and rows; rows stack into label/value cards under 640px |
| `QueueRow` | one item in an approval queue (`<ul className="queue">`): media, title, meta, actions, red "new" dot |
| `AssistPanel` | AI draft card with a fixed "nothing is sent until you approve it" note |

Primitives **apply** the component classes; they never re-derive the styling in
Tailwind. That is what keeps the reference file authoritative.

## The rules

Carried over from `madsportshub/docs/05-design-system.md` and the design bar in
`madsportshub/mockups/PLAYBOOK.md`. These are not preferences:

- **Gold is punctuation, never a fill.** Hairlines, small-caps labels and large
  numerals. A gold button is wrong.
- **Gold on a light ground fails contrast** (~2.3:1). `.on-light` switches it to
  `--gold-dim`. Any new light-ground component needs the same treatment.
- **`--fg-faint`, not `--fg-dim`, for muted text that might land on a raised
  surface.** `--fg-dim` passes on `--obsidian` and fails the moment the same text
  sits inside an `--onyx` card.
- **Bodoni (`.num`) is for large figures and pull quotes only** — roughly four
  uses on a page. More than that and it reads as costume.
- **Type is Chivo for display (`.d1`/`.d2`/`.d3`), Archivo for body and UI.**
  Never Inter, never a default geometric sans. Chivo has no width axis, so
  `font-variation-settings: 'wdth'` on a `.d` class is inert — Archivo's axis
  (62–125) is still live everywhere else.
- **The `.d1` 40px floor is a measured ceiling, not a preference**, and it
  depends on the headline staying short. See the comment above `.d1` before
  changing it; 44px tips a 320px phone to five lines.
- **One motion moment per page**, transform/opacity only. `prefers-reduced-motion`
  kills all transitions and animations globally — that rule is in `system.css`.

Banned on anything a lead or customer sees: gradient text, glass/blur, cards
inside cards, count-up numbers, an eyebrow label on every section, `01/02/03`
markers, identical card grids where everything is `rounded-2xl` with one shadow.

## Fonts

Not bundled. The consuming app loads them, because the preconnect and the exact
axis ranges belong in its `<head>`:

```html
<link href="https://fonts.googleapis.com/css2?family=Chivo:ital,wght@0,400..900;1,400..900&family=Archivo:ital,wdth,wght@0,62..125,400..700;1,62..125,400..700&family=Bodoni+Moda:ital,opsz,wght@0,6..96,400..700;1,6..96,400..700&display=swap" rel="stylesheet" />
```

## EcosystemNav

```tsx
<EcosystemNav current="hub" aside={<a href="/login">Login</a>} />
```

Wayfinding, not navigation. It sits above the property's own masthead at 13px in
`--fg-faint`, and if it reads as loudly as the nav beneath it, it is wrong.

The property you are on renders as a `<span>`, not an `<a>` — a link to the page
you are already on is a dead control. Gold and 600 weight mark it instead.

`PROPERTIES` holds the canonical URL for each property, and the redirect
directions are **not** consistent: three apexes 308 to `www`, madsportshub runs
the opposite way (`www` 308s to the apex), and the academy has no `www` at all.
They are written out rather than generated so no cross-property click pays for a
redirect hop. See the comment in `properties.ts` before changing one.

## Status

`Logo` and `EcosystemNav` are **type-checked but not yet rendered anywhere**.
madsportshub still uses its own masthead; the bar gets its first real render on
socalmaddawgs in Phase 1, which is the intended proving ground. Treat the
spacing and the mobile overflow behaviour as unverified until then.
