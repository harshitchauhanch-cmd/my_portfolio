---
name: Design subagent Tailwind v3/v4 mismatch
description: react-vite scaffolds use Tailwind v4 (@import "tailwindcss"; @theme inline mapping of --color-* to hsl(var(--x)) tokens). A design subagent may instead rewrite index.css using Tailwind v3 syntax (@tailwind base/components/utilities, bare :root HSL vars, no @theme block), which breaks the build with "Cannot apply unknown utility class `border-border`".
---

Rule: after a design subagent finishes a react-vite build, if the workflow log shows a Tailwind "unknown utility class" error, check `src/index.css` for `@tailwind base;` directives (v3) instead of `@import 'tailwindcss';` + `@theme inline { --color-border: hsl(var(--border)); ... }` (v4 scaffold pattern).

**Why:** The scaffold's v4 `@theme inline` block is what maps semantic tokens (`--color-border`, `--color-primary`, etc.) into real Tailwind utilities. If the subagent replaces the whole file with v3-style CSS, those mappings disappear and every `@apply border-border`-style utility usage fails at dev-server transform time (500 error, blank preview).

**How to apply:** Fix by rewriting `index.css` back to the v4 structure (`@import 'tailwindcss'; @import 'tw-animate-css'; @plugin "@tailwindcss/typography"; @custom-variant dark (...); @theme inline { ... }`), keeping the subagent's chosen color palette (translate its raw HSL values into the `:root` block's HSL-triple format) and any custom utility classes/animations it added (move them into `@layer utilities` at the bottom). Then restart the artifact's web workflow and re-screenshot to confirm the page renders.
