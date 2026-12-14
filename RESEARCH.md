# Research: reference site study

Reference: <https://aws-sbhl-iitj.vercel.app/> · studied 14 December 2026

## Method

- **Tool:** [Craft Anything](https://github.com/storytold/craft-anything) v0.7.0, Windows x64 portable build. The SHA-256 was checked against the release's `SHA256SUMS.txt`. `craft-anything-cli doctor` reported it healthy, with the Chromium engine found.
- **Mode:** Clean room. Only what a visitor sees was recorded: screenshots, computed design tokens and measured layout. The site's HTML source, CSS rules and scripts were not read.
- **Tools used:** `web_site_open`, `web_site_capture` at **390 / 768 / 1440 px** with a noise pass, and `web_page_states_capture` at 390 and 1440 px. All ran in one MCP session against a `.cany` evidence project in `research/study.cany`.
- **Raw output:** `research/capture/<route>/`, with `capture.json`, a `README.md` and a full-page PNG at each width. Crops of the key regions are in `research/crops/`.
- **Limitation:** Clean room refuses `web_walkthrough_record` (scripted clicks). The phone menu, the team filters and the "About" dropdown were therefore not opened. Their behaviour below is marked *inferred*.

Legend: **[O]** observed (measured or visible in a capture) · **[I]** inferred (likely, not verified).

## Routes

All nine routes returned a page. **[O]**

| Route | `<title>` pattern | Sections (top to bottom) | Page height 390 / 768 / 1440 |
| --- | --- | --- | --- |
| `/` | Group name and institute | Hero, ecosystem (4 topic cards), technology areas (8 tiles), "what we do" plus recent events, navigate-every-section grid, join banner | 9344 / 7530 / 5032 |
| `/about-aws` | "About AWS \| …" | Page hero, cloud computing explainer, regions/AZs/edge, 6 service-domain cards | — |
| `/about-sbg` | "About Student Builder Groups \| …" | Page hero, programme history, 5 feature cards (who, structure, leaders, building, support) | — |
| `/community` | "… \| Our Chapter Identity" | Page hero, 3 mission pillars, how to participate, squads (4 cards) | — |
| `/iit-jodhpur` | "About <institute> \| …" | Page hero, campus, departments, why it suits builders, relationship | — |
| `/activities` | "Activities & Hands-On Labs \| …" | Page hero, 6 activity formats, reading-list cards (papers with external links) | — |
| `/events` | "Events Archive \| …" | Page hero with 2 CTAs, "upcoming" callout (Meetup + WhatsApp), past-event cards in 2 columns | 1440: 2004 |
| `/team` | "Our Team (N Builders) \| …" | Page hero, squads (4 cards), directory with filter tabs, search, collapse and person cards | 1440: 4694 |
| `/resources` | "Learning Resources \| …" | Page hero, stat strip, phased curriculum, video courses, free badge cards | — |

External link hosts seen **[O]**: Meetup, WhatsApp (`chat.whatsapp.com`), LinkedIn, the institute's website, AWS docs and Skill Builder, and paper hosts (arXiv, USENIX and others). Our site keeps only links supplied in DESIGN.md.

## Layout

- **Shell [O]:** Sticky header, 64–65 px tall, background `#000000f2` (95% black). Then `main`, then the footer. Sections run full-bleed with a 1440 px max content width. Inner columns are 672 / 448 / 384 px max for text blocks.
- **Desktop header [O]:** Logo lockup on the left (AWS mark, a 4×4 colour-pixel square, two-line name in mono, separated by a vertical rule). Centre nav: Home, About ▾, chapter, Activities, Events, Team, Resources. The active link is green. A full-height green "Join" block sits flush right.
- **Phone header [O]:** Logo marks only, the green "Join" block and a 53 px icon button with three lines. That button opens a menu **[I]**: it has no `aria-expanded`, so Craft Anything did not open it.
- **Desktop hero [O]:** Two columns. Left: an eyebrow "chip" row (logo, pixel square, white label, green label), a 60 px H1, an 18 px lead, two buttons (filled green, outlined with a `>_` icon) and a 4-cell stat row in mono with coloured numbers. Right: a terminal panel of ASCII art with a `$ command` footer and a region label, then a 5×4 grid of coloured glyph tiles. A thin left rail holds vertical mono text and five stacked colour squares.
- **Phone hero [O]:** Single column. The stat row becomes 2×2. The terminal art moves below the stats. The tile grid and the left rail are hidden.
- **Section divider [O]:** A full-width 56 px strip of square glyph tiles: AWS mark, pixel square, a white mono label "A • B • C", then more tiles running off the edge.
- **Grids [O]:** Topic cards are 2-up on desktop and 1-up on phone, each with a 2 px coloured top border. Tech tiles are 4-up at 1440 and 2-up at 768. The navigate grid is 4-up at 1440. Event cards are 2-up on `/events`.
- **Footer [O]:** Brand block with blurb and 3 square icon links (LinkedIn, chat, email). Two link columns, "Ecosystem" and "Programs & Hub". Then a copyright line and an outlined "Back to top" button. 3 per row at 768 and up, stacked on phone.

## Components

| Component | Notes |
| --- | --- |
| Eyebrow chip row | Square segments: mark, pixel square, label on white, label on green. Mono 14 px. |
| Section icon | 30–34 px coloured square with a black glyph, above each H2. |
| Stat cell | Bordered cell, mono number 24 px in an accent colour, mono label 12 px grey. |
| Terminal art | Bordered dark panel, ASCII art in mono, footer row `$ command` / region in green. |
| Topic card | Dark panel, coloured top border, icon and mono kicker, H3, paragraph, 3 coloured bullet points, outlined button with an arrow. |
| Tech tile | Bordered cell, small icon, bold title, mono sub-line, arrow in the corner. |
| Event row (home) | Date and time in green, title, location icon, attendee count on the right. |
| Event card (`/events`) | Tag pill, "Online" marker, title, description, date/time/attendee meta row with icons, full-width outlined "View on Meetup ↗" button. |
| Squad card | Coloured top border, "Squad 0N" in an accent colour, lead and members in mono with a coloured left rule, tag pills, outlined CTA. |
| Person card | Initials monogram square, role badge, name, mono role in green, sub-team, bio, skill pills, location and an email icon. |
| Directory toolbar | Filter tabs with counts (the active one is green), a search input and a collapse toggle. Clicking was not tested in Clean room **[I]**. |
| Join banner | Bordered panel, mono green kicker, 36 px H2, lead, 3 buttons (green filled, outlined external, outlined). |
| Buttons | Square corners (no radius found), 42 px tall, 14 px semibold. Filled green with black text, or outlined white. |

## Type

- **Families [O]:** a geometric grotesque sans for headings and body (`"Google Sans Flex"` with a system fallback), and a mono (`"Google Sans Code"`, JetBrains Mono, Menlo) for labels, stats and eyebrows. About 34 mono uses on home.
- **Scale [O]:** H1 36 / 48 / 60 px, H2 30 / 48 / 48 px and H3 24 / 30 / 30 px at 390 / 768 / 1440 px. Body is 16 px on phone and 18 px from 768 up. Small text is 14, 12 and 11 px.
- **Weights [O]:** 400 (body), 500, 600 (headings and buttons) and 700. Headings have tight leading and slight negative tracking **[I, visual]**.

## Colour

- **Surfaces [O]:** `#000000` page, `#0a0a0a` / `#050505` panels, white chips.
- **Text [O]:** `#ffffff` primary, `#a1a1a1` muted (the most common), `#d4d4d4` and `#737373`.
- **Accents [O]:** green `#6be63e` (primary CTA and active state), blue `#007bff`, orange `#ff5a00`, purple `#a855f7` and pink `#ff3b8b`. They are used as flat tile fills and as top borders.
- **Theme [O]:** dark only. No light theme or theme toggle was found.
- **Borders/radius/shadow [O]:** hairline grey borders; no corner radii and no box shadows were recorded.

## Motion

- The noise pass found **no pixels that changed by themselves** between two frames at any width **[O]**. Nothing visibly animates at rest: no running carousel, video or auto-scrolling marquee at capture time.
- Hover states, transitions and scroll-reveal effects can't be recorded in Clean room **[I]**. The arrow icons in buttons suggest a hover nudge.

## Responsive behaviour

- No horizontal scroll at 390, 768 or 1440 **[O]**.
- **Breakpoints [I]:** desktop nav appears between 768 and 1440 (only the 1440 capture has a `nav` landmark), which suggests a breakpoint near 1024 px (Tailwind `lg`). 2-up grids hold at 768. The tile grid and left rail only appear at desktop width.
- The phone page is about 1.9× taller than desktop, because grids collapse to one column.

## Accessibility (observed)

One `banner`, `main` and `contentinfo` landmark each. No images without alt text. No unnamed controls were reported on home. `lang="en"`.

## What we reuse and what we change

**Reuse (structure and patterns):** the sticky header with a flush "Join" block, eyebrow chips, two-column hero with stats and terminal art, glyph-tile section dividers, topic cards with coloured top borders, the event list, the person-card grid, the join banner, and a footer with socials and "Back to top".

**Change (per DESIGN.md):**

- Palette becomes deep indigo `#21164A` header, AWS orange `#FF9900` accent, light `#F6F5FB` / dark `#100C22` backgrounds and `#17122E` / `#F1EFFB` text, with **both light and dark themes**.
- Font becomes Bricolage Grotesque.
- **Signature element:** the next event shown as a ticket.
- All text, people, numbers and links are our own: Cavendish University Uganda, from DESIGN.md only. No IITJ names, stats, papers, images or links.
- The `/iit-jodhpur` route becomes `/cavendish`.
- Links missing from DESIGN.md show as "coming soon" rather than being invented.

## Update: matching the reference's look (14 December 2026)

After the first build, the group asked for the site to mirror the reference much more closely. The build now follows the reference's visual system as measured above: a black canvas, green `#6be63e` primary, blue/orange/purple/pink glyph tiles, Google Sans Flex and Google Sans Code (self-hosted, OFL), square buttons, tile-strip dividers after every hero, the ASCII terminal hero, ecosystem cards, lab-style session cards and a filterable team directory. Dark is the default, as on the reference. The light theme stays available behind the header toggle.

The content rules from DESIGN.md still apply. All text, people, events, numbers and links are Cavendish's own, and links that haven't been supplied show as disabled "Soon" buttons.
