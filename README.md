# hack_flow

A lean, high-velocity workflow engine built with modern AI engineering, design craft, agentic skill discovery, Google Stitch design pipelines, and pixel-level interface polish.

## AI Agent Integration

This repository unifies seven specialized AI agent systems:
1. **[jakubkrehel/make-interfaces-feel-better](https://github.com/jakubkrehel/make-interfaces-feel-better)**: Interface polish details — concentric border radius, optical alignment, 0.96 press scale, layered shadows for depth, image outlines, icon stroke matching, and touch hit areas.
2. **[ibelick/ui-skills](https://github.com/ibelick/ui-skills)**: UI deslop, baseline hygiene, accessibility compliance, metadata/SEO fixes, compositor performance, and interactive canvas tools.
3. **[Google Stitch Skills](https://github.com/google-labs-code/stitch-skills)**: Stitch MCP integration, design-to-code extraction, design system management (`DESIGN.md`), prompt enhancement, and autonomous website build loops.
4. **[Agentic Awesome Skills / AAS Core](https://github.com/sickn33/agentic-awesome-skills)**: On-demand local catalog discovery across 3,000+ domain playbooks, stack manifest governance (`aas-stack.json`), and dry-run execution plan previews.
5. **[Emil Kowalski's Skills for Designers & Engineers](https://github.com/emilkowalski/skills)**: UI polish, spring physics, sub-300ms motion craft, gesture handling, and micro-interactions.
6. **[Matt Pocock's Skills for Real Engineers](https://github.com/mattpocock/skills)**: Engineering rigor, deep modules, disciplined bug diagnosis, domain modeling, and test-driven development (TDD).
7. **[DietrichGebert/ponytail](https://github.com/DietrichGebert/ponytail)**: The "lazy senior developer" philosophy — solving the entire problem with the least code, prioritizing the standard library, and avoiding unneeded abstractions.

---

### Core Principles

- **The Best Code is the Code Never Written**: Follow the 6-rung decision ladder (YAGNI → codebase reuse → standard library → existing dependencies → clean one-liner → minimal working code).
- **Deep Modules over Shallow Abstractions**: Keep substantial logic hidden behind small, well-designed public interfaces. Delete pass-through bloat.
- **Test at Public Seams**: Verify behavior through public APIs with TDD vertical slices (`/tdd`), never tautological tests or private method spying.
- **Disciplined Diagnosis**: Never guess fixes. Build a reproducible red test loop first (`/diagnosing-bugs`), instrument minimally, fix the root cause once, and regression-test.
- **Interface Polish & Geometric Precision**:
  - Concentric border radius: `outerRadius = innerRadius + padding`.
  - Optical alignment over geometric centering.
  - Layered transparent `box-shadow` for elevation; borders for structure and state.
  - 1px image outlines (`oklch(0 0 0 / 0.1)` light / `oklch(1 0 0 / 0.1)` dark).
  - Minimum hit areas: 44×44px (touch/mobile), 40×40px (dense desktop).
  - Scale on press: `0.96` (never below `0.95`).
  - Match icon stroke weight to adjacent text (1.5px for 400, 2px for 600).
- **Design Engineering Craft**: Sub-300ms UI motion, never `ease-in` on entrances, physical springs for gestures, scale(0.97) on `:active`, tabular numbers, no animation on keyboard repeated actions.
- **UI Baseline & Anti-Slop Hygiene**:
  - No purple/rainbow gradients or floating glow bloat.
  - Viewport height: `h-dvh` instead of `h-screen`.
  - Always support safe-area insets (`safe-area-inset`).
  - Use `cn` (`clsx` + `tailwind-merge`) and `size-*` for square elements.
  - Headless primitives first (`Base UI`, `Radix`). Never block paste. Mandatory `aria-label` on icon buttons.
  - Compositor boundaries: animate only `transform` and `opacity`; sub-200ms interaction feedback.
- **Design Token Integrity & Extraction**: Check `list_design_systems` before generating screens. Extract semantic tokens into `DESIGN.md` and convert Stitch designs directly into clean, modular React/native components.
- **Curated Stacks over Catalog Dumping**: Use AAS Core to query, evaluate, and plan additions on demand. Persist active selections in `aas-stack.json`.

---

### Cheatsheets & References
- [UI Cheatsheet](file:///d:/hack_flow/.agents/references/ui-cheatsheet.md): Quick solutions for timestamps, number jitter, button press feel, avatar squishing, and dropdown responsiveness.
- [Performance Cheatsheet](file:///d:/hack_flow/.agents/references/performance-cheatsheet.md): Composite-only animation rules, blur limits, and render loop fixes.
- [UI Skills Design System](file:///d:/hack_flow/.agents/references/ui-skills-design.md): Editorial, code-first design tokens and component specs from ibelick/ui-skills.

---

### AAS Core Stack Architecture (`aas-stack.json`)
The active skill stack for `hack_flow` is declared in [aas-stack.json](file:///d:/hack_flow/aas-stack.json):
```bash
# Validate stack manifest structure and catalog IDs
npx agentic-awesome-skills aas stack validate --manifest aas-stack.json

# Preview immutable execution plan without mutating code
npx agentic-awesome-skills aas stack plan --manifest aas-stack.json --target claude:project
```

---

### Available Skills (`.agents/skills/` — 81 Total Skills)

#### 💎 Interface Polish (`jakubkrehel/make-interfaces-feel-better`)
- **[`make-interfaces-feel-better`](file:///d:/hack_flow/.agents/skills/make-interfaces-feel-better/SKILL.md)**: Full and quick review modes for micro-interactions, concentric radii, optical alignment, 0.96 scale on press, image outlines, icon weights, and hit areas.

#### 🧼 UI Baseline & Design Engineering (`ibelick/ui-skills`)
- **`baseline-ui`**, **`improve-ui`**, **`fixing-accessibility`**, **`fixing-metadata`**, **`fixing-motion-performance`**
- **`create-canvas`**, **`component-canvas`**, **`create-design-md`**, **`device-frames`**, **`ui-skills-root`**

#### 🎨 Google Stitch Skills (`google-labs-code/stitch-skills`)
- **`generate-design`**, **`code-to-design`**, **`react-components`**, **`react-native`**, **`react-vite-dashboard`**
- **`manage-design-system`**, **`extract-design-md`**, **`design-md`**, **`extract-static-html`**, **`upload-to-stitch`**
- **`enhance-prompt`**, **`stitch-loop`**, **`taste-design`**, **`site-md`**, **`shadcn-ui`**, **`remotion`**

#### 🔍 AAS Core (Catalog Discovery & Stack Preview)
- **`aas-core`**: Search 3,000+ skills catalog, evaluate fit, compose `aas-stack.json`, and run dry-run validation plans.

#### 🖌️ Design Engineering & Motion Craft (Emil Kowalski)
- **`ask-emil`**, **`animate`**, **`animate-expo`**, **`choreograph`**, **`gestures`**, **`emil-design-eng`**
- **`review-animations`**, **`improve-animations`**, **`find-animation-opportunities`**, **`remove-animations`**
- **`animation-performance`**, **`break-ui`**, **`apple-design`**, **`ask-sonner`**, **`pick-ui-library`**, **`learn-taste`**, **`mobile-native`**, **`write-swift`**

#### 🛠️ Engineering Workflows (Matt Pocock Skills)
- **`ask-matt`**, **`grill-me`**, **`grill-with-docs`**, **`tdd`**, **`diagnosing-bugs`**, **`improve-codebase-architecture`**
- **`to-spec`**, **`to-tickets`**, **`implement`**, **`implement-spec`**, **`code-review`**, **`domain-modeling`**, **`prototype`**, **`research`**, **`pr`**, **`wizard`**, **`triage`**, **`wayfinder`**

#### 🪓 Lean Code & Bloat Control (Ponytail)
- **`ponytail`**, **`ponytail-review`**, **`ponytail-audit`**, **`ponytail-debt`**, **`ponytail-gain`**, **`ponytail-help`**

---

### Repository Configuration Files
- `aas-stack.json` - Durable AAS Schema 2 manifest of active skills.
- `AGENTS.md` - Canonical universal rules for all agents (Antigravity, Cursor, Claude Code, Copilot, Codex, Windsurf, Aider).
- `CLAUDE.md` - Commands and guidelines for Anthropic Claude Code.
- `GEMINI.md` - Guidelines for Gemini CLI / Antigravity.
- `.cursor/rules/` - Rules for Cursor IDE (`ponytail.mdc`, `real-engineering.mdc`, `design-engineering.mdc`, `agentic-awesome-skills.mdc`, `stitch.mdc`, `ui-skills.mdc`, `interface-polish.mdc`).
- `.agents/skills/` - The Open Agent Skills directory containing 81 modular skills.
- `.agents/rules/` - Modular agent rules (`AGENTS.md`, `real-engineering.md`, `design-engineering.md`, `agentic-awesome-skills.md`, `stitch.md`, `ui-skills.md`, `interface-polish.md`).
