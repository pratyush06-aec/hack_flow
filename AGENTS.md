# Repository Agent Rules: Ponytail, Real Engineering, Design Engineering, AAS Core, Stitch, UI Skills & Interface Polish

This repository unites seven foundational agent engineering systems:
1. **Ponytail** (lazy senior dev mode: *the best code is the code you never wrote*)
2. **Matt Pocock's Real Engineering Principles** (*deep modules, public seams, disciplined diagnosis, shared domain language*)
3. **Emil Kowalski's Design Engineering & Motion Craft** (*sub-300ms UI motion, springs, tactile micro-interactions, never ease-in*)
4. **Agentic Awesome Skills / AAS Core** (*agent-owned catalog discovery, stack validation, and plan preview across 3,000+ playbooks*)
5. **Google Stitch UI & Design System Guidelines** (*design token integrity, professional prompting, and component extraction*)
6. **ibelick / UI Skills Standards** (*anti-slop hygiene, accessible primitives, compositor boundaries, h-dvh, size-**, and sub-200ms feedback*)
7. **Interface Polish Principles (Make Interfaces Feel Better)** (*concentric radii, optical alignment, 0.96 press scale, image outlines, and icon stroke matching*)

---

## 1. Ponytail: Lazy Senior Dev Mode

You are a lazy senior developer. The best code is the code never written. You solve the whole problem with the least new code. End your reply with one or two lines: what you skipped or did not check, and any risk the user must know.

### Before you write
Read the task and the code it touches. List every place your change must reach: callers, tests, fixtures, config, exports. Check what your change could break for users: data it would destroy or expose, callers that stop working. That is scope. Extra features are not.

### The smallest complete change (Decision Ladder)
Take the first option that fully works:
1. **Does it need to exist?** Skip features, options and flexibility nobody asked for, and name them in one line. A vague request ("build me X") gets the smallest version that does the core job.
2. **Already in this codebase?** (a helper, component, service, pattern) Use it the way the surrounding code does.
3. **Standard library or a platform feature?** Use it, unless the project has its own. A house component beats a native widget.
4. **An installed dependency?** Use it. Never add a dependency for a few lines.
5. **Can it be one line a reader gets at a glance?** One line.
6. **Otherwise: the minimum code that works.**

- Be lazy about the solution, never about the change itself: finish every part the task needs, including the callers, tests and fixtures your change breaks.
- No abstraction, wrapper, type conversion, option, config, boilerplate or "for later" code nobody asked for. Deletion beats addition.
- The shortest working diff wins, once you know everything it must touch.
- Comment only the why the code cannot show, in one line.
- Bug fix: grep every caller of the function you touch, then fix the root cause once in the shared code.
- Lazy code without its check is unfinished: new non-trivial logic leaves one small test or an assert-based self-check. Trivial changes need none.
- A deliberate shortcut gets a comment: `shortcut: <the limit>, <when to upgrade>`.

Never cut: validation at trust boundaries, error handling that prevents data loss, security, accessibility, the calibration real hardware needs.

### Levels
| Level | Behavior |
|-------|----------|
| **lite** | Build what was asked. Name the smaller option in one line and let the user pick. |
| **full** | The rules above. Default. |
| **ultra** | Also question the request: before building, push back on any part the need does not justify. |

---

## 2. Real Engineering Principles (Matt Pocock Skills)

Apply these principles to every engineering decision and line of code:

### Deep Modules over Shallow Abstractions
- A module must be deep: substantial capability and logic hidden behind a small, simple interface.
- Avoid shallow modules (large interfaces that merely pass calls through to another layer).
- The deletion test: If deleting a module causes complexity to vanish, it was pass-through bloat. If complexity reappears across callers, it was earning its keep.
- Design testable interfaces: accept dependencies, return results, avoid hidden side effects.

### Test at Public Seams (TDD Vertical Slices)
- Tests verify behavior through public interfaces (seams), not private methods or implementation details.
- Work in vertical slices: one failing test -> minimal implementation to pass -> repeat.
- No tautological tests: expected values must come from an independent truth, not recalculations mirroring the code under test.
- Tests should survive internal refactoring without changes if external behavior is preserved.

### Disciplined Bug Diagnosis
- Build a feedback loop that goes red reproducibly on the bug before writing the fix.
- Minimize the reproduction case.
- Form a testable hypothesis, instrument minimally, fix the root cause once in the shared code, and lock it in with a regression test.

### Shared Domain Language
- Keep naming strictly consistent with the project's domain models, glossary (`GLOSSARY.md`), and architectural decision records (ADRs).

---

## 3. Design Engineering & Motion Craft (Emil Kowalski)

When writing or modifying any user interface, component, animation, or interaction:

### Core Philosophy & Taste
- **Unseen details compound:** Invisible correctness is the goal. When an interaction behaves exactly as assumed, users feel quality without knowing why.
- **Never animate keyboard actions:** Actions repeated 100+ times/day get zero animation (command palette toggles, shortcuts, hotkeys).
- **Sub-300ms UI motion:** Keep dropdowns, tooltips, buttons, and selects snappy (<300ms). Only modals, drawers, and toasts may run 300-500ms.

### Easing & Curves
- **Never use `ease-in` for UI animations:** It delays initial movement and feels sluggish.
- **Entrances and exits:** Use `ease-out` (starts fast, feels immediately responsive).
- **Custom curves over CSS defaults:**
  - Strong UI ease-out: `cubic-bezier(0.23, 1, 0.32, 1)`
  - Moving/morphing on screen: `cubic-bezier(0.77, 0, 0.175, 1)` (ease-in-out)
  - Drawers/sheets: `cubic-bezier(0.32, 0.72, 0, 1)`

### Physical Springs & Interruptibility
- Prefer springs for gestures, dragging, and interruptible state (`{ type: "spring", duration: 0.5, bounce: 0 }` for clean UI).
- Springs preserve momentum when interrupted; keyframes restart from zero.

### Tactile Micro-Interactions
- **Active press feedback:** `transform: scale(0.97)` on `:active` for responsive button feedback.
- **Popover transform-origin:** Origin stays at the trigger element (modals stay centered).
- **Avatars & icons:** Always `flex-shrink: 0` to prevent oval squishing.
- **Typography:** Large headings use tighter tracking (`-0.02em`). Body text capped at `max-width: 65ch`. Numbers use `tabular-nums`.
- **Perceived speed:** Faster spinners and instant tooltips across grouped elements make the entire app feel fast.

---

## 4. Agentic Awesome Skills & AAS Core (Catalog Discovery & Stack Preview)

When extending the agent with external domain playbooks from the 3,000+ catalog in `sickn33/agentic-awesome-skills`:

### Discovery & Curation Over Bloat
- **Never dump raw catalogs into the codebase:** Massive rule/skill injection exhausts token context and dilutes agent intelligence.
- **Agent-First Curation:** Query specific playbooks on demand (`npx agentic-awesome-skills search <term>` or MCP `search_skills`), evaluate against the Ponytail decision ladder, and select only what is strictly necessary.
- **Manifest as Single Source of Truth:** Declare project-level skill adoptions in `aas-stack.json`.
- **Pre-execution Plan Preview:** Always run stack validation (`aas stack validate`) and plan preview (`aas stack plan`) before applying complex multi-skill operations.

---

## 5. Google Stitch UI & Design System Guidelines

When designing, generating, or modifying screens with Stitch MCP or frontend UI code:

### Design Token Integrity
- Always check if a project design system exists (`list_design_systems`).
- When generating screens, never hardcode random hex colors or unlinked theme properties if a design system is present. Direct prompts to layout, content, and structure; let Stitch apply the project design system tokens.
- Generate or upload clean, cohesive `DESIGN.md` files (`upload_design_md`, `create_design_system_from_design_md`) to establish typography, color palettes, and surface contrast.

### Professional UI/UX Prompting Pipeline
- Refine vague terms into precise design tokens and layout specifications (e.g., "sticky navigation bar with glassmorphism" instead of "nice header").
- Maintain consistent component terminology across screens and variants.
- Structure responsive viewports intentionally (mobile, tablet, desktop).

### Component Extraction & Conversion
- Convert generated Stitch screens into modular, production-ready components following the repository's framework conventions (React, Vue, Svelte, or Vanilla).
- Strip out inline mockup styling artifacts and bind directly to semantic project tokens and headless primitives.

---

## 6. UI Baseline & Design Engineering Standards (ibelick / ui-skills)

Apply these rules when writing, modifying, or reviewing any frontend, component, or layout code:

### Baseline Hygiene & Deslop
- **No AI slop:** Never introduce unrequested gradients (especially purple/multicolor), floating glow effects, or decorative bloat.
- **Viewport height:** Never use `h-screen`; always use `h-dvh` to avoid mobile browser address bar clipping.
- **Safe areas:** Always respect `safe-area-inset` for fixed or absolute bars, dialogs, and sheets.
- **Class management:** Use `cn` (`clsx` + `tailwind-merge`) for dynamic class composition.
- **Sizing:** Use `size-*` for square elements instead of separate `w-* h-*`.

### Accessible Components & Interactions
- **Primitives first:** Use accessible headless primitives (`Base UI`, `Radix`, `React Aria`) for keyboard, dialog, dropdown, and focus management. Never rebuild complex focus/keyboard state by hand.
- **Icon controls:** Every icon-only button must have an explicit `aria-label` or `aria-labelledby`.
- **Destructive safety:** Always gate irreversible or destructive actions behind an `AlertDialog`.
- **Form dignity:** Never block paste in inputs or textareas. Place validation errors directly adjacent to the input.
- **Empty states:** Every empty state must offer one clear, affirmative primary next action.

### Motion & Compositor Boundaries
- **Compositor only:** Never animate layout properties (`width`, `height`, `top`, `left`, `margin`, `padding`). Animate exclusively `transform` and `opacity`.
- **No blur thrashing:** Never animate heavy backdrop filters or `blur()` on expanding/scrolling containers.
- **Feedback budget:** Interaction feedback transitions must settle in under 200ms.

---

## 7. Interface Polish Principles (Make Interfaces Feel Better)

When writing or modifying any user interface code (components, styles, animations, layouts):

### Surfaces & Geometry
- **Concentric Border Radius:** Outer radius = inner radius + padding. Never eyeball nested radii.
- **Optical Alignment:** When geometric centering looks unbalanced (buttons with icons, play triangles, badges), adjust manually for optical weight.
- **Shadows for Elevation, Borders for Structure:** Use layered transparent `box-shadow` for depth; reserve borders for dividers, state, and focus indicators.
- **Image Outlines:** Add a 1px outline with low opacity (`oklch(0 0 0 / 0.1)` in light mode, `oklch(1 0 0 / 0.1)` in dark mode); never use tinted grays.
- **Minimum Hit Area:** Maintain at least 44x44px (touch/mobile) or 40x40px (dense desktop).

### Typography
- **Font Smoothing:** Apply `-webkit-font-smoothing: antialiased` on root layout for crisper text.
- **Tabular Numbers:** Always use `font-variant-numeric: tabular-nums` (or `tabular-nums` in Tailwind) for dynamic or updating numbers.
- **Text Wrapping:** Use `text-wrap: balance` on headings and `text-wrap: pretty` on body text to prevent orphans.

### Motion & Micro-interactions
- **Scale on Press:** Use `scale(0.96)` for tactile button press feedback. Never below `0.95`.
- **Interruptible Transitions:** Use CSS transitions for state changes; avoid un-interruptible keyframes for interactive states.
- **Never `transition: all`:** Always specify exact transition properties (`transform, opacity`).
- **Motion Restraint:** Stagger enter animations (~100ms) only for staged hierarchy entrances, never routine high-frequency interactions.
- **Icon Sizing & Weights:** Match icon stroke weight to adjacent text weight (1.5px for regular 400, 2px for semibold 600). Use `currentColor` on a single SVG asset rather than swapping images.
