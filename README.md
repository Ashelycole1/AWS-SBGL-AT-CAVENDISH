<div align="center">

<img src="docs/banner.svg" alt="AWS SBG Cavendish: Student Builder Group at Cavendish University Uganda, Kampala" width="100%"/>

# ☁️ AWS SBG Cavendish: website

**The home on the web for the AWS Student Builder Group at Cavendish University Uganda.**<br/>
Learn cloud on AWS by building, together. 🛠️

<br/>

![Next.js](https://img.shields.io/badge/Next.js-16.5-000000?style=for-the-badge&logo=nextdotjs&logoColor=white)
![React](https://img.shields.io/badge/React-19.3-61DAFB?style=for-the-badge&logo=react&logoColor=black)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4.3-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)

![Vercel](https://img.shields.io/badge/Deploy-Vercel-000000?style=flat-square&logo=vercel&logoColor=white)
![Routes](https://img.shields.io/badge/routes-9-FF9900?style=flat-square)
![Themes](https://img.shields.io/badge/themes-dark_%2B_light-000000?style=flat-square)
![A11y](https://img.shields.io/badge/a11y-keyboard_%2B_reduced_motion-8C7CF0?style=flat-square)
![Build](https://img.shields.io/badge/next_build-passing-2ea44f?style=flat-square)
![Made in](https://img.shields.io/badge/made_in-Kampala_🇺🇬-FF9900?style=flat-square)

<br/>

[🚀 Quick start](#-quick-start) ·
[🗺️ Site map](#️-site-map) ·
[✏️ Update content](#️-update-the-content-no-layout-changes) ·
[🎨 Design](#-design-system) ·
[🧪 Checks](#-quality-checks) ·
[🔬 How it was made](#-how-it-was-made)

</div>

---

## ✨ Highlights

| | Feature | What it means |
|:--:|---|---|
| 🧪 | **Reference look** | Header with full-height green Join block, ASCII terminal hero, tile strips, ecosystem cards, lab-style session cards and a filterable team directory. |
| 🎟️ | **Next event as a ticket** | The signature element, on the events page. A perforated "admission ticket" with a tear-off date stub and a live countdown ("In 7 days"). It moves to the next event by itself once a date passes. |
| 🌗 | **Dark first, light on request** | Dark like the reference, with a light theme behind the header toggle. No flash of the wrong theme on load. |
| ⌨️ | **Keyboard friendly** | Skip link, visible focus rings, and Escape closes menus. The About dropdown, mobile menu and team collapse use `aria-expanded`; filter tabs use `aria-pressed`. |
| 🐢 | **Reduced motion** | The entrance animation and the blinking terminal cursor stop when `prefers-reduced-motion` is set. |
| 🔗 | **One links file** | Every outbound link lives in [`src/data/links.ts`](src/data/links.ts). A missing link shows as a disabled button tagged **Soon**; nothing is guessed. |
| 🗂️ | **Data-driven** | Events, team and links are plain TypeScript data. Updating them needs no layout changes. |
| ⚡ | **Static and fast** | All nine pages prerender. `/` and `/events` revalidate hourly so "upcoming" and "past" stay correct. |

---

## 🚀 Quick start

> [!NOTE]
> You need **Node.js 20.9+** and npm.

```bash
npm install        # 📦 install dependencies
npm run dev        # 🔥 http://localhost:3000
npm run build      # 🏗️ production build (must pass before deploying)
npm start          # ▶️ serve the production build
npm run lint       # 🧹 ESLint
```

<details>
<summary><b>🛟 Installing from a registry mirror?</b> (click to expand)</summary>

<br/>

`package.json` pins `typescript-eslint` to **8.75.0** through `overrides`. Some npm mirrors had not yet synced 8.76.0, which `eslint-config-next` would otherwise pull in. You can remove the override once your registry has the newer version.

</details>

<details>
<summary><b>🔤 Why are the fonts in the repo?</b></summary>

<br/>

Google Sans Flex and Google Sans Code (variable) are **self-hosted** from [`src/fonts`](src/fonts) under the SIL Open Font License ([`OFL-GoogleSansFlex.txt`](src/fonts/OFL-GoogleSansFlex.txt), [`OFL-GoogleSansCode.txt`](src/fonts/OFL-GoogleSansCode.txt)). Builds then never depend on reaching Google Fonts.

</details>

---

## 🗺️ Site map

```mermaid
flowchart LR
    H(["🏠 /<br/>Home"]):::home
    H --> A1["☁️ /about-aws"]
    H --> A2["🧩 /about-sbg"]
    H --> C["🤝 /community"]
    H --> U["🏛️ /cavendish"]
    H --> AC["🛠️ /activities"]
    H --> E["🎟️ /events"]
    H --> T["👥 /team"]
    H --> R["📚 /resources"]

    subgraph data ["🗂️ src/data"]
      EV[(events.ts)]
      TM[(team.ts)]
      LK[(links.ts)]
    end

    EV -.-> H & E & AC & U & C
    TM -.-> T & C & H
    LK -.-> H & E & R & T

    classDef home fill:#6BE63E,stroke:#000000,color:#000000,font-weight:bold;
```

| Route | Page | What's on it |
|---|---|---|
| `/` | 🏠 Home | Hero with stats, **next-event ticket**, section overview, recent events, join banner |
| `/about-aws` | ☁️ About AWS | Plain introduction to cloud computing, how AWS is organised, main service areas |
| `/about-sbg` | 🧩 About SBG | The Student Builder Groups programme and how a group works |
| `/community` | 🤝 Our Chapter | Mission and roles |
| `/cavendish` | 🏛️ Cavendish | Cavendish University Uganda, Plot 1469 Ggaba Road, Kampala, and where we've met |
| `/activities` | 🛠️ Activities | Workshops, study sessions and watch parties, each linked to its real events |
| `/events` | 🎟️ Events | Upcoming (as a ticket) and past events |
| `/team` | 👥 Team | Core team cards |
| `/resources` | 📚 Resources | Learning links and articles |

---

## ✏️ Update the content (no layout changes)

<details open>
<summary><b>🎟️ Add an event</b></summary>

<br/>

Open [`src/data/events.ts`](src/data/events.ts) and add an object:

```ts
{
  slug: "my-next-workshop",        // unique, used for anchors
  date: "2027-01-18",              // Kampala calendar day, YYYY-MM-DD
  time: "2:00 PM – 5:00 PM",       // leave out if not announced. Never guess
  title: "Serverless 101",
  kind: "Workshop",                // "Workshop" | "Watch party" | "Launch"
  venue: "Cavendish University Uganda",
  summary: "One or two sentences.",
  highlights: ["AWS Lambda", "API Gateway"],
  links: ["meetup"],               // keys from links.ts
},
```

✅ The home ticket, `/events`, the stats and the recent-events list all update by themselves.

</details>

<details>
<summary><b>🔗 Switch on a "coming soon" link</b></summary>

<br/>

In [`src/data/links.ts`](src/data/links.ts), replace `null` with the real address:

```diff
- meetup: { label: "Meetup group", href: null },
+ meetup: { label: "Meetup group", href: "https://www.meetup.com/<your-group>/" },
```

Every button that uses `meetup` turns from a disabled **Soon** button into a working link.

| Link | Status |
|---|:--:|
| Meetup group | 🕒 to be supplied |
| WhatsApp invite | 🕒 to be supplied |
| Launch article (Builder Center) | 🕒 to be supplied |
| Watch Party article (Builder Center) | 🕒 to be supplied |
| Group LinkedIn / X / Instagram | 🕒 to be supplied, if they exist |
| Group Lead portfolio, LinkedIn, GitHub | ✅ live |
| AWS Builder Center, AWS Skill Builder | ✅ live |

</details>

<details>
<summary><b>👥 Update the team</b></summary>

<br/>

Edit [`src/data/team.ts`](src/data/team.ts). Add `links: ["…"]` only for public profiles that have been supplied.

> [!IMPORTANT]
> Never add email addresses or phone numbers. The site doesn't publish contact details.

</details>

---

## 🎨 Design system

<table>
<tr>
<td align="center"><img src="https://img.shields.io/badge/%20-%20-000000?style=for-the-badge" alt=""/><br/><code>#000000</code><br/><sub>Background</sub></td>
<td align="center"><img src="https://img.shields.io/badge/%20-%20-6BE63E?style=for-the-badge" alt=""/><br/><code>#6BE63E</code><br/><sub>Green (primary)</sub></td>
<td align="center"><img src="https://img.shields.io/badge/%20-%20-007BFF?style=for-the-badge" alt=""/><br/><code>#007BFF</code><br/><sub>Blue</sub></td>
<td align="center"><img src="https://img.shields.io/badge/%20-%20-FF5A00?style=for-the-badge" alt=""/><br/><code>#FF5A00</code><br/><sub>Orange</sub></td>
<td align="center"><img src="https://img.shields.io/badge/%20-%20-A855F7?style=for-the-badge" alt=""/><br/><code>#A855F7</code><br/><sub>Purple</sub></td>
<td align="center"><img src="https://img.shields.io/badge/%20-%20-FF3B8B?style=for-the-badge" alt=""/><br/><code>#FF3B8B</code><br/><sub>Pink</sub></td>
<td align="center"><img src="https://img.shields.io/badge/%20-%20-A1A1A1?style=for-the-badge" alt=""/><br/><code>#A1A1A1</code><br/><sub>Muted text</sub></td>
</tr>
</table>

- 🪞 **Look:** follows the [reference chapter site](https://aws-sbhl-iitj.vercel.app/) closely: black canvas, green primary, five-colour glyph tiles, tile-strip dividers and mono labels. All text, people, events and links are Cavendish's own.
- 🔤 **Type:** Google Sans Flex for text and Google Sans Code for labels, stats and the terminal, both self-hosted from [`src/fonts`](src/fonts) under the SIL Open Font License.
- 🌗 **Themes:** dark by default (like the reference). The header toggle switches to a light theme, where green text darkens to `#22740A` (5.6:1 on white) to stay readable.
- 🧱 **Building blocks:** glyph tiles · pixel mark · tile-strip dividers · topic cards · hairline tile grids · terminal panel · event lab cards · team directory (filters, search, collapse) · next-event ticket · join banner.
- 📐 **Breakpoints:** a single column on phones, 2-up from `sm`/`md`, and full desktop navigation from `lg` (1024 px).

Tokens live in [`src/app/globals.css`](src/app/globals.css) as CSS variables, mapped to Tailwind with `@theme`.

<details>
<summary><b>📁 Project structure</b></summary>

```text
src/
├── app/                    # 9 routes + layout + 404
│   ├── page.tsx            # 🏠 home
│   ├── about-aws/ about-sbg/ community/ cavendish/
│   ├── activities/ events/ team/ resources/
│   ├── layout.tsx          # header, footer, theme boot script, fonts
│   └── globals.css         # 🎨 tokens, themes, motion
├── components/             # 🧱 UI building blocks (EventTicket, TileStrip, …)
├── data/                   # 🗂️ events.ts · team.ts · links.ts · site.ts
├── app/icon.svg            # 🟧 favicon (pixel mark) + favicon.ico / apple-icon.png
├── lib/dates.ts            # 🕒 Kampala "today" (cached hourly) + formatters
└── fonts/                  # 🔤 self-hosted Google Sans Flex + Code (OFL)
```

</details>

---

## 🧪 Quality checks

- [x] 🗺️ All nine routes work on phone and desktop (checked at 390 / 768 / 1440 px)
- [x] 🌗 Light and dark themes are readable (contrast checked for each text/background pair)
- [x] ⌨️ Keyboard navigation (skip link, focus rings, Escape) and 🐢 reduced motion
- [x] 🚫 No content from the reference site
- [x] 🔗 No invented or broken links: unsupplied links show "Coming soon"
- [x] 🏗️ `npm run build` passes

---

## 🔬 How it was made

<details>
<summary><b>Study → plan → build → check</b></summary>

<br/>

1. **🔍 Study:** The reference chapter site's structure was studied with [Craft Anything](https://github.com/storytold/craft-anything) in **Clean room** mode. Only what a visitor sees was used: screenshots, measured layout and design tokens at three widths. Findings are in [`RESEARCH.md`](RESEARCH.md).
2. **📝 Brief:** Content, colours and routes come from the [design brief](Design%20document%20AWS%20SBG%20Cavendish%20website.md).
3. **🏗️ Build:** Next.js App Router with Cache Components, TypeScript and Tailwind CSS 4.
4. **✅ Check:** Craft Anything captured the finished site at 390 / 768 / 1440 px.

Only the structure and interaction patterns were reused. Text, people, numbers, images and links are this group's own.

</details>

---

<div align="center">

**🟧 Built by students, for students: AWS Student Builder Group · Cavendish University Uganda 🟪**

<sub>Student-led community site. AWS and related marks belong to Amazon.com, Inc. or its affiliates.</sub>

</div>
