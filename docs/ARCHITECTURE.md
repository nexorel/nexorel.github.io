# Architecture Documentation — AI Solutions

## 1. Technology Stack Decisions

The repository already used **Vite 6 + React 19 + TypeScript 5 + React Router 7** deployed automatically to GitHub Pages. That stack was preserved and upgraded rather than rewritten arbitrarily:

- **Framework & Build**: React `19.1`, TypeScript `5.7` (strict mode), Vite `6.2`
- **Styling**: Tailwind CSS `v4.1` (`@tailwindcss/vite`) layered over CSS custom property tokens (`src/styles/tokens.css`)
- **Motion**: `motion` (Framer Motion v12) for Hero arrival and interactive Capability transitions, wrapped globally in `<MotionConfig reducedMotion="user">`
- **Scroll Choreography**: `gsap` + `@gsap/react` (`useGSAP` with `gsap.matchMedia()`) for the 5-step Methodology reveal (`ApproachSection`), ensuring clean ScrollTrigger cleanup and full reduced-motion compliance
- **Interactive Graphics**: Custom high-DPI **HTML5 Canvas 2D** topology visualizer (`SystemArchitectureCanvas.tsx`) and bespoke inline technical SVGs (`CapabilitySchematic.tsx`, `TechIcons.tsx`)
- **Why Three.js Was Not Used**: Three.js / WebGL adds significant JavaScript bundle weight (~500 KB+ minified) and mobile GPU/battery cost without improving clarity for schematic engineering systems. A custom Canvas 2D packet-flow visualizer paired with crisp DOM/SVG interactive nodes achieves 60 FPS, instant accessibility, zero shader bugs, and minimal bundle overhead.
- **Linting & Verification**: ESLint 9 flat config (`typescript-eslint` + `eslint-plugin-react-hooks`) and `playwright-core` using host Chromium for automated visual & functional QA.

---

## 2. Directory Structure

```text
├── .agents/skills/             # Audited project-local agent skills (pinned SHAs)
├── .github/workflows/
│   ├── ci.yml                  # Lint, typecheck, production build & artifact check
│   └── deploy.yml              # GitHub Pages automated deployment from main
├── docs/
│   ├── ARCHITECTURE.md         # This file
│   ├── SKILLS_AUDIT.md         # Security evaluation of installed & rejected skills
│   └── WEBSITE_RESEARCH.md     # Analysis of 15 live technology company websites
├── public/
│   ├── brand/                  # AI Solutions SVG mark, logo lockup & 1200×630 OG card
│   ├── favicon.svg / .ico / .png & apple-touch-icon.png
│   ├── _headers                # Security headers for Cloudflare/Netlify
│   ├── _redirects              # SPA fallback for Netlify
│   ├── robots.txt
│   └── sitemap.xml
├── src/
│   ├── components/
│   │   ├── brand/              # BrandLogo & custom inline TechIcons
│   │   ├── layout/             # Sticky Navbar (with accessible mobile drawer) & Footer
│   │   ├── sections/           # 10 distinct homepage engineering sections
│   │   └── visuals/            # Canvas topology map & 8 bespoke SVG schematics
│   ├── data/                   # Typed content modules (company, tech, capabilities, workflows, infra, projects)
│   ├── pages/                  # HomePage, WorkDetailPage, PrivacyPage, NotFoundPage
│   ├── styles/tokens.css       # Official brand palette & typographic tokens
│   ├── App.tsx                 # Router & global MotionConfig
│   ├── index.css               # Tailwind v4 entry, grids, marquee keyframes, reduced-motion
│   └── main.tsx                # React 19 mount
├── .env.example                # Optional VITE_CONTACT_ENDPOINT documentation
├── eslint.config.js
├── index.html                  # Fonts, SEO meta, Open Graph, JSON-LD structured data
├── vercel.json                 # SPA rewrite & headers for Vercel compatibility
└── vite.config.ts              # Manual chunk splitting (vendor, motion, gsap, icons)
```

---

## 3. Design System & Accessibility

- **Official Palette**:
  - Primary Dark Navy: `#0A1128`
  - Recessed Blueprint Well: `#060B1A`
  - Structural Surface: `#0F1836` / `#152147`
  - Electric Blue Accent: `#2F80ED`
  - Accessible Primary Button Fill: `#1D68CC` (WCAG AA contrast ≥ 5.1:1 with `#FFFFFF` text)
  - Primary Ink: `#FFFFFF` / Body Ink: `#CBD5E1` (~12.5:1) / Secondary Ink: `#8B9BB4` (~6.4:1)
- **Typography**: `Space Grotesk` (display headings), `Inter` (body prose), `JetBrains Mono` (indices, protocols, JSON payloads).
- **Keyboard & Motion**: Skip-to-content link, visible focus rings (`:focus-visible`), semantic landmarks, ARIA roles on interactive tabs/dialogs/alerts, and complete `@media (prefers-reduced-motion: reduce)` handling across CSS keyframes, Canvas RAF loop, Motion, and GSAP.

---

## 4. Animation Architecture

| Section | Technique | Reduced-Motion Behavior |
| :--- | :--- | :--- |
| Hero Topology | HTML5 Canvas 2D packet flow + interactive DOM nodes | Renders static crisp network snapshot (no RAF loop) |
| Hero Intro | `motion/react` arrival easing | Disabled automatically via `<MotionConfig reducedMotion="user">` |
| Technology Ecosystem | GPU `translate3d` infinite vertical rails (desktop) & horizontal marquees (mobile), paused on hover/focus | Keyframes disabled, static legible layout |
| Capabilities Workbench | `AnimatePresence` panel crossfade + SVG `stroke-dashoffset` flow | Immediate swap, static vector traces |
| AI Agent Workflow | Controlled React interval state machine with Play/Pause/Step + payload inspector | Auto-advance stops cleanly; manual stepping works |
| Our Approach | GSAP `useGSAP()` + `ScrollTrigger` once-reveal | Guarded inside `gsap.matchMedia('(prefers-reduced-motion: no-preference)')` |

---

## 5. Contact Form Architecture

The contact form strictly avoids fake success confirmations:
- If `VITE_CONTACT_ENDPOINT` is defined at build time, the form sends a validated JSON `POST` request and reports actual HTTP success or failure.
- When `VITE_CONTACT_ENDPOINT` is unset (default GitHub Pages static deployment), the form validates inputs client-side, explains that direct server submission is not configured, and provides a one-click `mailto:` handoff and formatted clipboard copy.

---

## 6. Bundle & Deployment Strategy

- `vite.config.ts` splits third-party dependencies into `vendor`, `motion`, `gsap`, and `icons` chunks for optimal HTTP caching.
- `npm run build` runs `tsc && vite build && cp dist/index.html dist/404.html` so deep client routes (`/work/:slug`, `/privacy`) resolve correctly on GitHub Pages apex domain (`https://nexorel.github.io/`).
- `.github/workflows/ci.yml` gates merges with `npm run lint`, `npm run typecheck`, `npm run build`, and artifact checks.
- `.github/workflows/deploy.yml` deploys `./dist` to GitHub Pages on every push to `main`.
