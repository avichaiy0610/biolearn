<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

## For agents other than Claude Code (e.g. Codex)
This project's full rules are in `CLAUDE.md` (it imports this file). Read it and follow its "Animation standards" and "Animation drafts workflow" sections — they apply to every agent. For animation work also read `.claude/skills/animation-standard/SKILL.md` (the full visual guide and checklist).

## Scientific illustrations — owner-approved workflow
Avichai requires every new scientific illustration and animation to follow [the textbook-informed illustration standard](docs/scientific-illustration-standard.md). Visually inspect the relevant local textbook figure, record the structural conventions, draw an original local prototype outside the website, and show it for review before integration. Preserve scientific content and numeric data when comparing drawing styles; identify proposed content corrections separately. The approved electron-transport-chain illustration is the visual reference for the required quality. Standing rule (Avichai, 2026-11-02, all figures site-wide): invest as much as possible in every drawing — study how the professional figures in the textbooks look (structure shapes, proportions, line weights, palette, shading, panel layout, labels) and make ours look as close to that professional level as possible; compare the prototype with the textbook figure by eye before showing it. No line, arrow or dashed curve may pass through a label; fix every `stroke`/`text-text` hit of `scripts/figure-audit.mjs`.

## Hebrew terminology
Write Hebrew the way Technion lecturers and students write it, not as a translation (Avichai, 2026-12-02). Before using a Hebrew term for a scientific concept, check [docs/hebrew-terms.md](docs/hebrew-terms.md): it lists calques to avoid (e.g. טיפוס בר → זן בר, גשש → גלאי, פיתול-על → supercoiling) and how to check a new term against the course material in `Project One/biology drive/_text/`.
