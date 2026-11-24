# HackFlow Domain Glossary

This document establishes the official ubiquitous domain language for **HackFlow** as defined by the project domain model and engineering standards.

---

## 1. Core Event Entities

### EventConfig
The root configuration object containing all declarative data describing a hackathon. Represents the single source of truth for the entire compilation pipeline. Enforces strict type safety and runtime validation via Zod.

### BrandingTokens
The visual identity parameters extracted from `EventConfig.branding`, including primary and secondary color palettes, background and surface shades, typography scales, logo URLs, and optical radius metrics. Fed directly into `defineTheme()`.

### Stakeholder
Any human or organizational entity interacting with or participating in the hackathon. Partitioned into five distinct personas:
1. **Participant / Team:** Applying, selected, waitlisted, or competing hackers.
2. **Judge:** Evaluators assessing submissions against designated judging criteria.
3. **Mentor:** Subject matter experts conducting office hours and technical workshops.
4. **Sponsor:** Corporate or institutional financial supporters categorized by tier.
5. **Community Partner:** Grassroots developer communities and student clubs amplifying event reach.

### RunOfShow
The operational master timeline containing chronological event milestones, stage activities, lead organizers, technician requirements, and contingency buffers. Rendered into an official printable document.

---

## 2. Template & Rendering Pipeline

### TemplateModality
The target communication medium for a template. HackFlow supports four first-class modalities:
- **Email:** Transactional and outreach messages rendered via the Hyper Elements `Email` root to responsive HTML and accessible plain text.
- **Document (PDF):** High-density, multi-page vector documents rendered via `@hyper-elements/react/pdf` with running headers, footers, and pagination.
- **Canvas (Image):** Fixed-dimension social announcement graphics rendered via `@hyper-elements/react/image` (Satori + Resvg) to PNG and SVG formats.
- **Page (Website):** Complete responsive landing pages rendered via the Hyper Elements `Page` root.

### AssetGenerator
The unified execution service that accepts an `EventConfig`, compiles templates across requested modalities, validates structural integrity with `validate()`, and exports artifacts to the target filesystem.

### RenderTarget
The specific file format destination of a rendered template (e.g. `html`, `txt`, `pdf`, `png`, `svg`).
