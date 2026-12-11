# portfolio

My portfolio as a full-stack developer: what I build, the products I've worked on, and how a project runs. I'm open to freelance projects and full-time remote roles.

![The portfolio's home page](docs/screenshot.jpg)

**Live:** [portfolio.thedevdesk.si](https://portfolio.thedevdesk.si)

## What's in it

- **A home page:** services, recent work, experience, stack, process and an FAQ.
- **A page per client project**, generated statically from one data file, each with the brief, what I built and the stack.
- **The live sites, in browser frames** that scroll through the whole page on hover. Products without a public site show how their system fits together instead (screens, server, data and services), drawn in HTML and CSS from the project's real code.
- **Motion in plain CSS:** a request running through every layer of a product in the hero, scrolling marquees, and sections that rise in as you scroll. All of it stops for visitors who prefer reduced motion.

## Stack

- Next.js 16 (App Router), React 19 and TypeScript, exported as a static site
- Plain CSS with design tokens: no CSS framework, no client-side JavaScript beyond what Next.js needs
- Self-hosted fonts (Bricolage Grotesque, Instrument Serif, Geist and Geist Mono), so no requests go to Google
- Accessible by default: keyboard focus, reduced-motion support, real headings and landmarks, and an FAQ that works without JavaScript

## Run it

Node 24.

```
npm install
npm run dev      # http://localhost:3100
npm run build    # static site in out/
```

Projects live in `src/lib/projects.ts`, their diagrams in `src/lib/systems.ts`, and the rest of the copy in `src/lib/content.ts`.

---

© 2026 Muhammad Younis Nazeer. All rights reserved. The code is public to read; please don't reuse it without asking.
