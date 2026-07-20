# HANDOFF — Portfolio Website (Federal Proposal Editor)

**Last updated:** 2026-07-20 (session 2 → next session)
**Project root:** `/Users/rprmercado/Desktop/Everything Coding Main Folder/04-Learning - Courses - Exams/ICM - Editor build/ICM - Editor build/portfolio`
**Owner:** RMercado

---

## The project in one paragraph

Single-page portfolio site for the `federal-proposal-editor` repo (Weekly Comp #9:
The Editor, submission deadline **Wed July 22, 2026, 11:59 PM EST**). The site
sells one idea — *"Proposals are scored, not read"* — and is itself styled like
a Red-Teamed document: paper-white background, red margin line, red-ink
annotations, monospace citations, and the editor's own severity taxonomy
(Fatal / Deficiency / Significant Weakness / Weakness) as UI badges. Intended
audience: comp judges (non-federal experts) + LinkedIn. Planned host: GitHub Pages.

## Current state

- ✅ Scaffolded with the local `webapp-building` skill: **React 18 + TypeScript + Vite + Tailwind 3 + shadcn/ui** (40+ components available in `src/components/ui/`, mostly unused)
- ✅ All six sections written, production build passes (`tsc -b && vite build`, ~80 KB gz JS)
- ✅ Dev server verified serving HTTP 200, then stopped (see Gotchas — never leave it running)
- ⚠️ **Not under git.** `portfolio/` sits in the workspace, outside the `federal-proposal-editor` repo. Nothing is committed. Decide: separate repo (recommended for GitHub Pages) or subdirectory of the main repo.
- ✅ **GitHub URL is live.** The main repo is public at `https://github.com/raphaelmercado-coder/federal-proposal-editor` (pushed 2026-07-20; account `raphaelmercado-coder`). Portfolio links updated to match.

## How to run

```bash
cd portfolio
npm install        # if node_modules missing
npm run dev        # dev server, default port 3000 (vite.config.ts)
npm run build      # tsc typecheck + production build → dist/
npm run preview    # serve dist/ locally
```

`dist/` is a plain static site — deployable to GitHub Pages / Vercel / Netlify as-is.

## File map (everything custom lives in these)

| File | Section | Content source |
|---|---|---|
| `src/pages/Home.tsx` | Page composition (section order) | — |
| `src/sections/Hero.tsx` | Headline, pitch, YOU PASTE/YOU GET BACK card, nav | repo `README.md` |
| `src/sections/Problem.tsx` | Section L/M/C cards with red margin notes | repo `README.md` 60-second primer |
| `src/sections/HowItWorks.tsx` | 4-step numbered pipeline | repo `rules.md` (Rules 1, 2, 3, 6) |
| `src/sections/Architecture.tsx` | Dark terminal panel with folder tree | actual repo tree (post-ICM, incl. `CLAUDE.md` + `demo/solicitation-excerpt.md`) |
| `src/sections/Demo.tsx` | 14/14 counter, severity tally, sample finding F-1, 2 unplanted catches | repo `demo/` — **numbers verified against `test-review-output.md`**: 1 Fatal, 2 Deficiency, 3 Sig. Weakness, 3 Weakness = 9 findings covering 14 planted flaws |
| `src/sections/Philosophy.tsx` | "Critique, don't rewrite" + 3 reasons + Rule 0 pull-quote | repo `README.md` "Why it doesn't rewrite" + `rules.md` Rule 0 |
| `src/sections/Footer.tsx` | Comp credit, GitHub CTA, built-on credits, © RMercado | repo `README.md` "Built on" |
| `src/components/SeverityBadge.tsx` | Shared badge component (FATAL/DEFICIENCY/SIGNIFICANT WEAKNESS/WEAKNESS) | severity taxonomy in `rules.md` Rule 4 |

## Design system (keep consistent when editing)

- **Concept:** the page is a marked-up proposal. Every visual choice follows from that.
- **Colors:** paper `bg-white` / `bg-stone-50`; ink `text-stone-900`; red ink `red-700` (badges, accents, CTA), `red-400` (on dark); dark sections `bg-stone-900/950`
- **Type:** headlines `font-serif` (system serif, italic for emphasis words); citations/labels `font-mono` with `tracking-widest` uppercase micro-labels
- **Signature elements:** red margin line (`absolute left-6 sm:left-12 w-px bg-red-300/70`), severity badges, red border-l-4 callouts, `rounded-sm` (sharp, document-like — never `rounded-lg`)
- **Section rhythm:** `max-w-5xl mx-auto px-6 sm:px-16 py-20`, sections separated by `border-b border-stone-200`; alternate white / `bg-stone-50` / dark

## Content rules (don't drift)

1. **Facts come from the repo, not vibes.** Demo numbers, quotes, and citations were verified against `federal-proposal-editor/demo/` and `README.md`. If the repo changes, re-verify before editing copy.
2. **The 20-second rule.** Judges spend seconds; the hero must stay readable in one screen. Don't bury the headline.
3. **Never-rewrite is the differentiator.** Any new section must reinforce "critique, don't rewrite" — it's the comp's core judging criterion.
4. Owner's LinkedIn framing: *"I built an editor that catches the mistakes junior proposal writers make."* (currently in the hero — keep it or its equivalent)

## NEXT STEPS (in order)

1. ~~Swap the GitHub URL~~ — done; repo is live and public.
2. **Screenshot the rendered page** → add to the main repo's `README.md` (HANDOFF phase-2 item 3), then push the README update.
3. **Put the site under git** (own repo recommended) and **deploy to GitHub Pages** (`npm run build` → publish `dist/`; set Vite `base` to the repo name if using a project page, e.g. `base: '/federal-proposal-editor/'` in `vite.config.ts`, then rebuild).
4. Optional polish: real favicon, Open Graph meta tags for LinkedIn link-preview (`index.html`), responsive check on mobile widths.

## Gotchas

- **GitHub Pages subpath (bit us once, 2026-07-21):** the site deploys to `/federal-proposal-editor-portfolio/`. `vite.config.ts` must keep `base: '/federal-proposal-editor-portfolio/'` and `main.tsx` must keep `BrowserRouter basename={import.meta.env.BASE_URL}` — without the basename, no route matches the subpath and the page renders blank (fixed in commit `ad8c518`). If the repo is ever renamed, change both.
- **Kimi Work preview rule (client instruction):** after editing, finish with exactly one Markdown link `[Federal Proposal Editor](http://localhost:7100/)` preceded by the absolute project root as an inline code span. Kimi Work owns the dev-server lifecycle and remaps the port. **Never leave `npm run dev` running** — no `nohup`, no trailing `&`, stop any validation server before the final reply.
- **Build runs `tsc -b` first** — unused imports/vars fail the build. Keep TS clean.
- **Don't edit `src/components/ui/`** unless intentionally adopting a shadcn component; the custom sections are plain Tailwind by design.
- **Workspace constraint:** keep all files inside the workspace dir; don't touch `federal-proposal-editor/` content from this project except to read facts.
- The main repo's own handoff (phase status, submission plan) lives at the workspace root: `../HANDOFF.md`.
