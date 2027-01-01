# Scutoid AI Labs website: design elements

The look of this site, written down so every page stays the same. Values come from `styles.css`. Decisions marked **(Karthik)** were made by the site owner; keep them unless he changes them.

## Brand and colour
- Brand teal `--brand #2DA2B5` (dark `#24818F`, light `#81C7D3`). Navy `--navy #16182C`. Books pink `#E84271`. Purple `#9C2DB7` marks AI.
- Neutral first: background `--bg #F6F6F6`, cards `--card #FFFFFF`, text `--fg`, secondary text `--muted-fg`, lines `--border`.
- Use the CSS variables, never raw hex in new rules, so colours stay consistent. Tints are `color-mix(in srgb, var(--brand) N%, …)`.
- Light mode only **(Karthik, 30 Dec 2026)**: no dark theme, no switch, and `color-scheme: only light` so devices and browsers do not darken the pages.
- Name: Scutoid AI Labs, Scutoid Works, Scutoid Books, Scutoid Agents. Not OANI **(Karthik, 17 Dec 2026)**. Scutoid Space is not being built, so it does not appear on the site **(Karthik, 30 Dec 2026)**. The four AI Principles are 1 Real work, 2 Open about AI, 3 Built in, 4 People decide **(Karthik)**.

## Products and claims
- Scutoid Works is the only product line. Books is its first release and leads every list: Books, Inventory, Procurement, PLM, MES, Quality, Project Management **(Karthik, 30 Dec 2026)**. Where Books and Works sit side by side, Books is on the left and Works on the right **(Karthik, 30 Dec 2026)**. The accounting product is Books, not Finance.
- Books content comes from the Books PRDs. India comes first.
- AI drafts. A person posts, files and pays. Never say that Books makes a customer "compliant", and make no comparisons with competitors: name them only as systems people move from.

## Type
- Font: Manrope. Body 16 px, line height 1.5. `Manrope Fallback` is Arial sized to match, so text does not move while the web font loads.
- Form fields are 16 px on touch screens, so iOS does not zoom in.
- `h1` clamp(34–56 px), weight 700, tight tracking. `h2` clamp(26–36 px). `h3` 18 px.
- Section head: `h2` → `p.sub` (18 px, muted). Add a `p.label` above only when it says something the heading does not, and on no more than one section in three. Hero intro `.lead` 19 px.
- Highlight a short phrase in an `h2` with `<mark class="hl">`. No gradient text **(Karthik, 30 Dec 2026)**: `.grad` is a solid light teal.

## Shape and space
- Card radius 12 px, button radius 8 px, pills and chips 999 px, large panels 16 px.
- Use the radius tokens, never a raw value: `--r-xs` 4, `--r-sm` 6, `--r-md` 8, `--r-lg` 12, `--r-xl` 16, `--r-pill` 999 px.
- Section padding 88 px top and bottom; content width 1200 px (`.wrap`, 24 px side padding).
- Cards: 1 px `--border`, `--shadow-xs`, 24 px padding and 24 px gaps. Shadows come only from `--shadow-xs`, `-2` (selected controls), `-3` (menus, floating cards), `-4` (large frames, dialogs) and `-side` (drawers). Glass surfaces use `.glass`.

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
| `--d-ui` | 240 ms | card lift |

- Every control scales to `.97` while pressed.
- Cards lift 3 px on hover, only on mouse devices (`(hover:hover) and (pointer:fine)`); never on touch.
- Menus: open about 300 ms, items follow 30 ms apart; close in 180 ms. Closing is always faster than opening. No `ease-in`.
- Drawer: opens in 420 ms, closes in 280 ms.
- Scroll-in reveal (`.sr` → `.sr.in`): 16 px rise and fade, 600 ms.
- Hover never changes a shadow. Animate only transform, opacity and colour, never width or height. Backgrounds do not drift.
- Name the properties in `transition`; never `transition: all` or a bare duration.
- Phones **(Karthik, 31 Dec 2026)**: motion must stay smooth. Nothing inside a Native AI card plays while the cards are moving. No script writes styles on every frame. Under 1180px the stack takes its new height at once, soft colours are plain gradients without a blur filter, and only the hovering bars keep live frosted glass (12px). Ignore resize events that change only the height: that is the address bar hiding.
- Reduced motion: no transitions, no press scale, no lift (the global rule near the top of `styles.css` plus the block at the end).
- Native AI on the home page **(Karthik, 30 Dec 2026)**: its six sections are a stack of cards under the floating bar, to keep the page short and show what comes next. The cards still to come wait behind the front one with their names showing: at the right from 1180px, below on narrower screens. Tabs, arrows, the names, a swipe or the arrow keys move one card at a time, in 1.5 seconds; the mouse wheel still scrolls the page. The agents open as a fan when their card arrives, and choosing an agent or its dot turns the fan (`AGENT_STEPS` in `home.js` makes Next and Previous turn it too). With reduced motion the cards fade and the agents are a flat grid. Keep every card short enough to read in about one screen on a laptop.
- Hovering bars **(Karthik, 30 Dec 2026)**: always frosted glass, never a solid fill. The page glows through, the top edge is lit, and a fine rim keeps the glass visible on white. Labels use the full text colour so they stay readable over navy.
- Excel plugin video **(Karthik, 30 Dec 2026)**: the last Native AI card on the home page, where How it works used to be. Laid out like See it work: a large film, a short title about what Scutoid AI does in Excel, and hardly any text. It plays silently while its card is in front, and Unmute and Mute turn the voice on and off without moving the film. Leaving the card mutes it again. Under the film there is only a thin progress line, no numbered pills **(Karthik, 31 Dec 2026)**. No slide should be heavy with text. How it works now lives in the AI Principles drawer, and index.html#how opens it there.
- Application preview **(Karthik, 30 Dec 2026)**: follows the Scutoid Books prototype of 30 Dec 2026 and brand tokens v3.7: white menu, navy main button, 8px corners, hairline borders, ruled tables, figures to the right. Colour only in statuses, the blue-green AI mark and the product icons. The prototype covers Books only; the other products use the same style with sample screens.
- Product overviews **(Karthik, 30 Dec 2026)**: each product has its own page, product.html?p=books and so on. The seven cards on the Products page, the menu and the footer link to them. Words and pictures live in product-data.js. Old products.html?p= links are sent on.
- Assisted and Delegated **(Karthik, 30 Dec 2026)**: told as one example, the same supplier bills handled both ways, step by step. The person's steps are white with navy, Scutoid's are purple, and the approval step looks the same in both. Sample data, marked as an example.
- Product cards **(Karthik, 30 Dec 2026)**: a grid with a wide Books card first. Each card has the name, one line and a small picture of the product at work, drawn in HTML and CSS with sample data. The whole card opens the product.
- Home page hero **(Karthik, 31 Dec 2026)**: the big title says what manufacturers get. AI gets one short sentence at the end of the subtitle. Website copy goes through the anti-ai-writing skill, and no word or fact is said twice in a line or block.
- Products page order **(Karthik, 31 Dec 2026)**: the product cards come first, then the application preview, which the hovering bar calls Glimpse.
- Integrations and migration **(Karthik, 1 Jan 2027)**: the Integrations section on the home page covers manufacturing, payroll and expense apps, all marked Planned, with no app named until it is chosen. Moving to Books from other accounting software is its own section on the Books page (product.html?p=books#migration).
- Names **(Karthik, 1 Jan 2027)**: Scutoid Works is a product, explained by the software it runs on: Inventory, Procurement, PLM, MES, Quality and Project Management. It connects to Scutoid Books, which is a separate product and comes first, so Books is never listed as part of Works. The hovering bar on the Products page says Products and Glimpse.
- Pages **(Karthik, 1 Jan 2027)**: Books and each software have their board on its own page too. Choosing another one swaps the content in place: the dark pill slides, the old content fades out one way and the new comes in from the other.
- Books functions board **(Karthik, 31 Dec 2026)**: on the Books page, and on the Products page **(Karthik, 1 Jan 2027)**, where every product's card grows into a dialog with its own board instead of opening the page, and the product's FAQs sit under it. boards.js holds the six boards after Books, with eight cards each. Option A, "Pull back". It opens close on Banking, then pulls back to 15 cards. Picking a card moves in and lists its functions. The Books cards follow the menu of the Books prototype (07-wireframes/prototypes/foundation.html) and list only what is in it **(Karthik, 1 Jan 2027)**: areas hidden from that menu, such as Payroll and Close, are left out. Phones get two columns and a bottom sheet.
- Loading **(Karthik, 1 Jan 2027)**: nothing on a product page or the Products page moves while it loads. The parts that scripts fill stay hidden (`.filling`) until they are drawn, and show by themselves after 3 seconds if a script fails. A hovering bar never covers a heading: under 1000px the section after it has 136px above.
- Plug and play scutoids **(Karthik, 31 Dec 2026)**: small, in the hero of the Products page. Books is a hexagon in the middle; the other six products are real scutoids seen from above (a pentagon on top, a hexagon underneath, and the navy triangle where the corner splits), in the logo's blues and greens. They slide into dashed places one by one and lock around Books with no gaps, in about three seconds, each time the drawing comes into view. Every piece is named and opens its product. No plain hexagon tiles. With reduced motion the finished shape is shown.
- Practice Management **(Karthik, 30 Dec 2026)**: its own wide panel after the seven cards on the Products page. It is for accountants and is not counted as an eighth product.
- Practice Management page **(Karthik, 30 Dec 2026)**: practice.html, opened from the panel. Its content comes from the accountants page of the linked Scutoid site, each point said once. In India the client files returns, never the practice. Each drawing plays once when it is first seen and is shown finished with reduced motion.
- Removed at Karthik's request, do not bring back: ripple rings behind the hero story cards.

## Works pricing
- Not set yet **(Karthik, 30 Dec 2026)**. The pricing page says prices are to be announced. Do not show amounts or an offer until he gives them.

## Books pricing
- Final **(Karthik, 30 Dec 2026)**. From the Books PRD price book, SB-PRD-001 Appendix P13: Free ₹0, Starter ₹719, Standard ₹1,439, Professional ₹2,879, Premium ₹5,399 a month, before GST. A year costs 10 months. No first-year discount. When the price book changes, change pricing.html.
