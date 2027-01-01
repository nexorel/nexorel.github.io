# AI Solutions — Official Website

> **Engineering Intelligence. Building What’s Next.**

The official website of **AI Solutions** — an AI and Engineering company helping businesses build intelligent systems, automate operations, and develop scalable software infrastructure across Tunisia, Europe, the United States, Canada, and international markets.

**Live Site**: [https://nexorel.github.io/](https://nexorel.github.io/)  
**Repository**: [https://github.com/nexorel/nexorel.github.io](https://github.com/nexorel/nexorel.github.io)

---

## Key Features

- **Interactive System Topology Hero** — Lightweight high-DPI HTML5 Canvas visualization showing directional data flow across Client Apps, AI Agent Core, LLM & RAG Engine, n8n & API Bus, and Cloud / K8s Runtime.
- **Technologies & Ecosystem Showcase** — Continuous opposite-direction vertical scrolling rails (desktop) and dual opposite-direction horizontal marquees (mobile) with interactive category filtering and tool inspection.
- **8-Capability Engineering Workbench** — Bespoke technical SVG schematic, business problem, and concrete deliverables for AI Engineering, AI Agents, Business Automation, LLM Integration, Software Engineering, Cloud & DevOps, AI Infrastructure, and API Integration.
- **7-Stage AI Agent Workflow Simulator** — Interactive scenarios (`Document Intelligence & Intake`, `Operations Triage & CRM Sync`, `Automated Reporting & Alerts`) with Play/Pause/Step controls and structured JSON payload inspection.
- **4-Tier AI Infrastructure Stack & Request Tracer** — Interactive cloud/serving/orchestration/compute explorer and hop-by-hop `Frontend → API Gateway → Backend → AI Services → Database → External Systems` tracer.
- **Verified Engineering Work** — Filterable showcase linking strictly to real, inspectable GitHub repositories (zero fabricated clients, testimonials, or metrics).
- **Honest Contact Form** — Supports live JSON `POST` submission when `VITE_CONTACT_ENDPOINT` is configured; otherwise transparently validates and prepares a one-click `mailto:` draft and formatted clipboard brief.

---

## Tech Stack

- **React 19** + **TypeScript 5** (strict mode)
- **Vite 6** (with manual chunk splitting)
- **Tailwind CSS v4** + CSS custom property design tokens
- **Motion (Framer Motion v12)** + **GSAP 3 (`@gsap/react` + ScrollTrigger)**
- **React Router 7**
- **Lucide React** + custom inline SVG marks & schematics
- **ESLint 9** flat config & **Playwright** browser QA

---

## Local Development

Prerequisites: Node.js `>= 20` (developed and verified on Node `v24.21.0`).

```bash
# Install dependencies
npm install

# Start development server (http://localhost:5173)
npm run dev

# Run ESLint
npm run lint

# Run TypeScript type check
npm run typecheck

# Compile production bundle + 404 SPA fallback
npm run build

# Preview production build locally
npm run preview
```

---

## Environment Variables

Copy `.env.example` to `.env.local` if you want direct server-side form submissions:

| Variable | Required | Description |
| :--- | :--- | :--- |
| `VITE_CONTACT_ENDPOINT` | No | HTTPS endpoint accepting `POST` JSON (`{ name, email, company, service, description }`), such as Formspree or a custom API route. When omitted, the form uses the honest `mailto:` + clipboard draft workflow. |

Never commit `.env` or secret values to Git.

---

## Documentation

- [`docs/WEBSITE_RESEARCH.md`](./docs/WEBSITE_RESEARCH.md) — Live research across 15 benchmark technology websites
- [`docs/SKILLS_AUDIT.md`](./docs/SKILLS_AUDIT.md) — Security audit & pinned commits for installed project-local skills
- [`docs/ARCHITECTURE.md`](./docs/ARCHITECTURE.md) — Stack, component layout, animation, accessibility & deployment architecture

---

## Deployment

Pushes to `main` automatically run CI (`.github/workflows/ci.yml`) and deploy `./dist` to **GitHub Pages** (`.github/workflows/deploy.yml`).  
Compatible `vercel.json`, `public/_headers`, and `public/_redirects` files are also included for Vercel, Cloudflare Pages, or Netlify deployments.
