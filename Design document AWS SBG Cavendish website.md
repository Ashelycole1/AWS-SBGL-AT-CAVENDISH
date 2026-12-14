# Design document: AWS SBG Cavendish website

Build brief for Claude Code · 14 December 2026

Claude Code: use [Craft Anything](https://github.com/storytold/craft-anything) first to study the [IIT Jodhpur chapter site](https://aws-sbhl-iitj.vercel.app/), then build an equivalent site for the AWS Student Builder Group (SBG) at Cavendish University Uganda. Follow this document where it differs from the reference.

## Starter prompt

Paste this into Claude Code with this document saved in the project as `DESIGN.md`.

```text
Read DESIGN.md. Use Craft Anything (https://github.com/storytold/craft-anything) as your first choice, in Clean room mode. Fall back to REA only if Craft Anything cannot be installed or cannot do a step, and tell me before switching. Investigate https://aws-sbhl-iitj.vercel.app/ and write your findings to RESEARCH.md: routes, layout, components, type, colour, motion and responsive behaviour. Show me a build plan, wait for my approval, then build the site. Never invent links, people or events.
```

## 1. Choose the skill

Craft Anything has first priority. REA is the backup.

| Priority | Tool | What it offers | Setup |
| --- | --- | --- | --- |
| 1 | [Craft Anything](https://github.com/storytold/craft-anything) (early alpha) | Studies a website, has Claude Code build a new project, then checks it at three screen widths | Installer from its [latest release](https://github.com/storytold/craft-anything/releases/latest), or build from source with Rust 1.97 or newer. Run `craft-anything-cli doctor` |
| 2 | [REA](https://github.com/morluto/rea) | Tools for inspecting websites and apps and gathering evidence | `npx rea-agents setup`, then restart Claude Code |

1. Read the Craft Anything README, then install it.
2. Run `craft-anything-cli doctor` and fix what it reports.
3. Stay in the default Clean room mode, which works from what a visitor sees. A high likeness score is not the goal: our content and colours differ on purpose.
4. If it cannot be installed or cannot do a step, say why and ask before switching to REA.

## 2. Study the reference

- Visit every route at phone and desktop widths, and take screenshots.
- Record the navigation, hero, stat row, terminal-style art, topic cards, event cards, team cards, join banner and footer.
- Note what is observed and what is inferred.

Reuse the structure and interaction patterns. Do not copy IITJ's text, people, numbers, images or links.

## 3. Pages

| Reference route | Our route | Content |
| --- | --- | --- |
| `/` | `/` | Hero, next event, section overview, recent events, join banner |
| `/about-aws` | `/about-aws` | Plain introduction to AWS and its service areas |
| `/about-sbg` | `/about-sbg` | The Student Builder Groups programme |
| `/community` | `/community` | Our chapter, mission and roles |
| `/iit-jodhpur` | `/cavendish` | Cavendish University Uganda, Plot 1469 Ggaba Road, Kampala |
| `/activities` | `/activities` | Workshops, study sessions and watch parties |
| `/events` | `/events` | Upcoming and past events |
| `/team` | `/team` | Core team |
| `/resources` | `/resources` | Learning links and articles |

## 4. Content

### Events

| Date | Event | Details |
| --- | --- | --- |
| 21 December 2026 | Your First Step to AWS Certification | 9 AM to 1 PM, Cavendish. Builder Center and Skill Builder walkthrough |
| 2 December 2026 | AWS re:Invent Build & Watch Party Kampala | Cavendish, with AWS User Group Mukono and SBG UICT |
| 25 November 2026 | Introduction to AWS (official launch) | Room 112, Block B. 80+ attendees, Kahoot |

Launch speakers: Egabo Aaron, Jey Daniel, Katuluba Paul and Niwasiima Ashelycole.

### Core team

| Name | Role |
| --- | --- |
| Niwasiima Ashelycole | Group Lead |
| Natozo Patience Martha | Operations Lead |
| Egabo Aaron | Program & Project Manager |
| Onyango John Steven | Marketing Lead |
| Maha Ahmed Farah | Community Lead |
| Rwothomio Evans | Partnerships, Resources & Advisor |

Do not publish email addresses or phone numbers.

## 5. Links

Keep all links in one config file. Show a missing link as coming soon.

| Link | Address |
| --- | --- |
| Meetup group | To be supplied |
| WhatsApp invite | To be supplied |
| Launch article (Builder Center) | To be supplied |
| Watch Party article (Builder Center) | To be supplied |
| Group LinkedIn, X, Instagram | To be supplied, if they exist |
| Group Lead portfolio | [ashelycole.dev](https://ashelycole.dev) |
| Group Lead LinkedIn | [Niwasiima Ashelycole](https://linkedin.com/in/niwasiima-ashelycole-091698390) |
| Group Lead GitHub | [Ashelycole1](https://github.com/Ashelycole1) |
| AWS Builder Center | [builder.aws.com](https://builder.aws.com) |
| AWS Skill Builder | [skillbuilder.aws](https://skillbuilder.aws) |

As on the reference, put the Meetup and WhatsApp buttons in the hero and join banner, and socials in the footer.

## 6. Design and build

- Colours: header `#21164A`, accent `#FF9900`, light background `#F6F5FB`, dark background `#100C22`, text `#17122E` (dark theme `#F1EFFB`).
- Type: Bricolage Grotesque, with a system fallback.
- Signature element: the next event shown as a ticket.
- Proposed stack: Next.js, TypeScript and Tailwind CSS, deployed on Vercel.
- Events, team and links come from data files, so updates need no layout changes.

## 7. Done when

- [ ] All nine routes work on phone and desktop
- [ ] Light and dark themes are readable
- [ ] Keyboard navigation and reduced motion work
- [ ] No IITJ content remains
- [ ] No invented or broken links
- [ ] The production build passes
