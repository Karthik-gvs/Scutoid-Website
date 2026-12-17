# Scutoid AI Labs website: design elements

The look of this site, written down so every page stays the same. Values come from `styles.css`. Decisions marked **(Karthik)** were made by the site owner; keep them unless he changes them.

## Brand and colour
- Brand teal `--brand #2DA2B5` (dark `#24818F`, light `#81C7D3`). Navy `--navy #16182C`. Finance pink `#E84271`. Space purple `#9C2DB7`.
- Neutral first: background `--bg #F6F6F6`, cards `--card #FFFFFF`, text `--fg`, secondary text `--muted-fg`, lines `--border`.
- Use the CSS variables, never raw hex in new rules, so light and dark (`:root[data-theme=dark]`) both work. Tints are `color-mix(in srgb, var(--brand) N%, …)`.
- Scutoid Space pages are always dark.
- Name: Scutoid AI Labs, Scutoid Works, Scutoid Space, Scutoid Agents. Not OANI **(Karthik, 17 Dec 2026)**. The four AI Principles are 1 Real work, 2 Open about AI, 3 Built in, 4 People decide **(Karthik)**.

## Type
- Font: Manrope. Body 16 px, line height 1.5.
- `h1` clamp(34–56 px), weight 700, tight tracking. `h2` clamp(28–40 px). `h3` 18 px.
- Section head: `p.label` (14 px, 600) → `h2` → `p.sub` (18 px, muted). Hero intro `.lead` 19 px.
- Highlight a short phrase in an `h2` with `<mark class="hl">`; gradient text with `.grad`.

## Shape and space
- Card radius 12 px, button radius 8 px, pills and chips 999 px, large panels 16 px.
- Section padding 88 px top and bottom; content width 1200 px (`.wrap`, 24 px side padding).
- Cards: 1 px `--border`, `--shadow-xs`. Glass surfaces use `.glass`.

## Components
- Buttons: always `class="btn btn-t1"` … `btn-t4` (t1 primary, t2 outline primary, t3 soft, t4 outline neutral), with `lg` or `sm` for size. Do not use the short `t1` form; hero overrides only match `btn-t1`.
- One highlighted (t1) action per screen area.
- Chips `.badge.<tone>`, icon tiles `.tile.<tone>`.
- Every page repeats the same header, mega menus, icon sprite and footer: change all four HTML files together.
- Unreleased things carry "In development", "In design" or "Planned".

## Motion
One set of curves and durations (end of `styles.css`, "Motion and consistency"):

| Token | Value | Use |
| --- | --- | --- |
| `--ease-out` | `cubic-bezier(.23,1,.32,1)` | anything entering, pressing, lifting |
| `--ease-drawer` | `cubic-bezier(.32,.72,0,1)` | the AI Principles drawer opening |
| `--d-press` | 140 ms | press feedback |
| `--d-fast` | 180 ms | colour and border changes, menu closing |
| `--d-ui` | 240 ms | card lift, shadows |

- Every control scales to `.97` while pressed.
- Cards lift 3 px on hover, only on mouse devices (`(hover:hover) and (pointer:fine)`); never on touch.
- Menus: open about 300 ms, items follow 30 ms apart; close in 180 ms. Closing is always faster than opening. No `ease-in`.
- Drawer: opens in 420 ms, closes in 280 ms.
- Scroll-in reveal (`.sr` → `.sr.in`): 16 px rise and fade, 600 ms.
- Name the properties in `transition`; never `transition: all` or a bare duration.
- Reduced motion: no transitions, no press scale, no lift (the global rule near the top of `styles.css` plus the block at the end).
- Removed at Karthik's request, do not bring back: ripple rings behind the hero story cards.

## Placeholders to replace before launch

- **Pricing (pricing.html), set 17/12/2026, illustrative only:** per month, excluding GST. Scutoid Works: 1 user ₹2,500, 5 users ₹10,000, 5 users with AI ₹15,000. Works with Finance: ₹3,000, ₹12,000, ₹18,000. Finance only: ₹1,200, ₹5,000, ₹7,500. All 50% off for the first 12 months. Values live in pricing.html (comment above #plans-section) and in the generator note in this file.
