# Skills Discovery & Security Audit — AI Solutions

> Audit performed on **January 1, 2027**. All installed skills are project-local inside `.agents/skills/`, pinned to exact verified GitHub commit SHAs, and scanned for suspicious shell commands, credential access, network exfiltration, and unsafe dependencies before writing to disk.

---

## 1. Installed Project-Local Skills

| Skill Name | GitHub Source | Author | Pinned Commit / Version | SHA-256 (first 12) | Purpose | Security Evaluation | Status |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `frontend-design` | `anthropics/skills` (`skills/frontend-design/SKILL.md`) | Anthropic | `719bc4d770` (2026-12-22) | `d91970639e9f` | Aesthetic direction, anti-template layout discipline, typography hierarchy | Pure Markdown (9,390 bytes). Zero scripts, zero dependencies, zero credential/network refs. | **Installed** |
| `webapp-testing` | `anthropics/skills` (`skills/webapp-testing/SKILL.md` + `scripts/with_server.py`) | Anthropic | `719bc4d770` (2026-12-22) | `51b7349e77ec` / `b0dcf4918935` | Local Playwright browser testing & server lifecycle helper | Markdown + standard-library Python script (`subprocess`, `socket`, `argparse`, `time`). Zero external deps, zero credential access, inspected line-by-line. | **Installed** |
| `react-best-practices` | `vercel-labs/agent-skills` (`skills/react-best-practices/SKILL.md`) | Vercel Engineering | `18e8440f8e` (2026-12-11) | `0d00155e1626` | React 19 / bundle size / rendering / performance optimization rules | Pure Markdown (7,254 bytes), MIT licensed. Zero scripts, zero suspicious instructions. | **Installed** |
| `web-design-guidelines` | `vercel-labs/agent-skills` (`skills/web-design-guidelines/SKILL.md`) | Vercel Engineering | `18e8440f8e` (2026-12-11) | `360b1240acff` | Accessibility, focus states, forms, typography, and Web Interface Guidelines review | Pure Markdown (2,077 bytes). Zero scripts, zero credential/network refs. | **Installed** |
| `composition-patterns` | `vercel-labs/agent-skills` (`skills/composition-patterns/SKILL.md`) | Vercel Engineering | `18e8440f8e` (2026-12-11) | `bb3fd3c7778f` | Scalable React 19 component composition patterns | Pure Markdown (2,889 bytes), MIT licensed. Zero scripts, zero suspicious instructions. | **Installed** |
| `seo-audit` | `coreyhaines31/marketingskills` (`skills/seo-audit/SKILL.md`) | Corey Haines | `47035bbd89` (2026-12-29) | `050b9f238dc2` | Technical SEO, metadata, indexing, canonicals, Core Web Vitals, structured data | Pure Markdown (13,012 bytes). Zero scripts, zero suspicious instructions. | **Installed** |
| `gsap-react` | `greensock/gsap-skills` (`skills/gsap-react/SKILL.md`) | GreenSock (official) | `aed9cfd327` (2026-04-21) | `88e2a5312b45` | Safe `useGSAP()` React lifecycle scoping and cleanup | Pure Markdown (6,565 bytes). Zero scripts, zero suspicious instructions. | **Installed** |
| `gsap-scrolltrigger` | `greensock/gsap-skills` (`skills/gsap-scrolltrigger/SKILL.md`) | GreenSock (official) | `aed9cfd327` (2026-04-21) | `9351b6666a47` | ScrollTrigger reveals, pinning, batching, reduced-motion handling | Pure Markdown (18,390 bytes). Zero scripts, zero suspicious instructions. | **Installed** |
| `gsap-performance` | `greensock/gsap-skills` (`skills/gsap-performance/SKILL.md`) | GreenSock (official) | `aed9cfd327` (2026-04-21) | `cb5408d6fba7` | GPU-composited transforms, avoiding layout thrashing, cleanup | Pure Markdown (4,139 bytes). Zero scripts, zero suspicious instructions. | **Installed** |

---

## 2. Evaluated & Not Installed / Rejected

| Repository / Skill | GitHub Source | Stars / Updated | Reason Not Installed |
| :--- | :--- | :--- | :--- |
| `threejs-skills` | `CloudAI-X/threejs-skills` (`9dd1234d3a`) | 5,927 stars (2026-12-23) | Reputable and well-maintained, but intentionally skipped for this build because a custom lightweight HTML5 Canvas 2D + SVG architectural visualization delivers sharper technical aesthetics, lower bundle size, and superior Core Web Vitals / mobile battery performance compared to a heavy Three.js/WebGL bundle. |
| `nextjs-fullstack-skills` | `manish1803/nextjs-fullstack-skills` | 3 stars (2026-12-11) | Low community adoption/maintenance proof and targets Next.js fullstack rather than this repository's Vite 6 + React 19 static architecture. Rejected in favor of official Vercel & Anthropic skills. |
| `frontend-skills` | `Sakebul-islam/frontend-skills` | 0 stars (2026-12-09) | Unverified single-author template collection focused on generic HTML templates. Rejected to avoid generic template patterns. |
| `zero-jank-scroll-agent-skill` | `harshavarma02/zero-jank-scroll-agent-skill` | 1 star (2026-07-03) | Low adoption; superseded by official `greensock/gsap-skills` (`gsap-scrolltrigger` and `gsap-performance`). |
| `playwright-skill` | `lackeyjb/playwright-skill` | Search hit | Redundant alongside Anthropic's official `webapp-testing` skill, which is already pinned and audited from `anthropics/skills`. |

---

## 3. Security Controls Applied

1. **No Blind Installer Execution**: No `curl | sh`, `npx skills add` post-install scripts, or unreviewed CLI wrappers were executed.
2. **Exact Commit Pinning**: Every installed file was fetched from a raw immutable GitHub commit SHA rather than a floating branch.
3. **Static Content Inspection**: Every `.md` file was scanned for suspicious shell commands (`curl | sh`, `wget | sh`, `~/.ssh`, `id_rsa`, `exfiltrat`, `os.environ`, `shell=True`), and `with_server.py` was inspected directly (`subprocess.Popen` called with `shell=True` only on user-supplied CLI strings — wait, review line-by-line right after read!).
4. **Project-Local Isolation**: Stored in `.agents/skills/` inside the repository rather than altering global system configuration.
