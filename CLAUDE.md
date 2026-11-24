# Claude Code Instructions: Ponytail, Real Engineering, Design Engineering, AAS Core, Stitch, UI Skills & Interface Polish

This repository integrates:
1. **Ponytail** (lazy senior dev mode)
2. **Matt Pocock's Real Engineering Skills** (deep modules, TDD, bug diagnosis)
3. **Emil Kowalski's Design Engineering & Motion Craft** (sub-300ms motion, spring physics, polish)
4. **Agentic Awesome Skills / AAS Core** (catalog discovery across 3,000+ skills, stack validation, and plan previews)
5. **Google Stitch Skills** (Stitch MCP integration, design system generation, and UI extraction)
6. **ibelick / UI Skills** (baseline deslop, accessibility audits, metadata hygiene, device frames, and canvas explorers)
7. **Make Interfaces Feel Better** (concentric radii, optical alignment, 0.96 press scale, image outlines, and icon stroke matching)

All agents must read and adhere to `AGENTS.md`.

## Core Standards
- **Minimal Code**: Solve problems with the least code. Follow the decision ladder (YAGNI -> Codebase reuse -> Stdlib / native -> Installed deps -> One-liner -> Minimum code).
- **Deep Modules**: Substantial capability hidden behind simple, testable interfaces. Delete shallow wrappers.
- **TDD & Public Seams**: Test behavior through public interfaces, not private internals. One failing test -> minimal code -> repeat.
- **Disciplined Diagnosis**: Reproduce bugs red -> minimize -> hypothesize -> instrument -> fix root cause once in shared code -> regression-test.
- **Design Engineering Craft**: Sub-300ms UI motion, never `ease-in` for entrances, physical springs for gestures, scale(0.97) on `:active`, tabular numbers, no animation on keyboard repeated actions.
- **Interface Polish**: Outer radius = inner radius + padding. Align optically when geometric centering looks unbalanced. Layered box-shadow for depth. 1px image outline (pure black/white). Scale on press: 0.96 (never <0.95). 44x44px minimum hit areas. Match icon stroke to text weight (1.5px/2px).
- **UI Baseline & Deslop**: No AI slop gradients/glows. Always `h-dvh` instead of `h-screen`. Respect `safe-area-inset`. Use `cn` (`clsx` + `tailwind-merge`). Use `size-*` for square elements.
- **Accessibility & Dignity**: Headless primitives first (`Base UI`, `Radix`). Never block paste. Mandatory `aria-label` on icon buttons. `AlertDialog` for destructive actions. Affirmative empty states.
- **Compositor Boundaries**: Animate only `transform` and `opacity`. Sub-200ms feedback budget. No heavy animated `blur()`.
- **AAS Core Stack Safety**: On-demand search and plan preview; never pollute the workspace with raw bulk catalog dumps. Keep `aas-stack.json` up to date.
- **Always State**: What was skipped/not checked, and any risks.

## Interface Polish (`make-interfaces-feel-better`)
- `/make-interfaces-feel-better` - Comprehensive audit and polish pass for UI components, animations, typography, and surfaces (supports `quick` and `full` review modes).

## ibelick / UI Skills Commands
- `/baseline-ui` - Quickly deslop UI code (spacing, typography, layout, sizing).
- `/improve-ui` - Audit an existing surface against design evidence and write an execution plan.
- `/fixing-accessibility` - Audit and fix ARIA labels, keyboard focus, color contrast, and dialogs.
- `/fixing-metadata` - Audit and fix SEO meta tags, Open Graph, Twitter cards, and JSON-LD.
- `/fixing-motion-performance` - Audit and fix layout thrashing, blur lag, and compositor properties.
- `/create-canvas` & `/component-canvas` - Freeform interactive canvas to explore components and variants.
- `/create-design-md` - Reconstruct and document design tokens into `DESIGN.md`.
- `/device-frames` - Frame UI screenshots/mockups in device shells (phone, tablet, laptop, monitor).
- `/ui-skills-root` - Fast context selector for UI Skills.

## Google Stitch Skills & Commands
- `/generate-design`, `/code-to-design`, `/react-components`, `/react-native`, `/react-vite-dashboard`
- `/manage-design-system`, `/extract-design-md`, `/design-md`, `/extract-static-html`, `/upload-to-stitch`
- `/enhance-prompt`, `/stitch-loop`, `/taste-design`, `/site-md`, `/shadcn-ui`, `/remotion`

## AAS Core (Catalog Discovery & Planning)
- `/aas-core` - Run on-demand skill search, stack validation, and plan preview.
- `npx agentic-awesome-skills search "<term>"` - Search 3,000+ skills catalog.
- `npx agentic-awesome-skills aas stack validate` - Validate `aas-stack.json`.
- `npx agentic-awesome-skills aas stack plan` - Dry-run preview execution plan.

## Emil Kowalski Skills & Commands
- `/ask-emil` - Router for design, UI, and animation questions.
- `/animate`, `/animate-expo`, `/choreograph`, `/gestures`, `/emil-design-eng`
- `/review-animations`, `/improve-animations`, `/find-animation-opportunities`, `/remove-animations`
- `/animation-performance`, `/break-ui`, `/apple-design`, `/ask-sonner`, `/pick-ui-library`, `/learn-taste`, `/mobile-native`

## Matt Pocock Engineering Skills
- `/ask-matt`, `/grill-me`, `/grill-with-docs`, `/tdd`, `/diagnosing-bugs`, `/improve-codebase-architecture`
- `/to-spec`, `/to-tickets`, `/implement`, `/implement-spec`, `/code-review`, `/pr`, `/prototype`
- `/domain-modeling`, `/research`, `/wizard`, `/triage`, `/wayfinder`, `/retro`, `/teach`

## Ponytail Commands
- `/ponytail [lite|full|ultra|off]` - Toggle intensity level.
- `/ponytail-review`, `/ponytail-audit`, `/ponytail-debt`, `/ponytail-gain`, `/ponytail-help`
