# ADR 0001: Hyper Elements Multimodal Architecture for HackFlow

- **Status:** Accepted
- **Date:** 2026-11-24
- **Deciders:** Lead Architect & Project Mentor
- **Technical Context:** Hyper Elements Template Challenge

---

## Context and Problem Statement
Organizing a hackathon requires producing dozens of disparate communication and branding assets across multiple formats: transactional participant emails, stakeholder outreach emails, printable PDF sponsorship decks, operational runbooks, social media graphics across multiple aspect ratios, and a landing page.

Historically, organizers create these assets in silos across Figma, Canva, Google Docs, and custom web repos, leading to branding drift, formatting defects, and immense manual toil.

## Decision Drivers
1. **Meaningful utilization of Hyper Elements:** Must use official Hyper Elements packages (`@hyper-elements/react`, `@hyper-elements/react/pdf`, `@hyper-elements/react/image`, `@hyper-elements/email-clients`) across email, PDF, canvas graphics, and web.
2. **Configure Once, Generate Everywhere:** A single, strongly-typed `EventConfig` must feed all asset pipelines.
3. **Simplicity and Reliability (Ponytail & Real Engineering):** Minimal code, deep modules, pure data-driven components, zero premature backend abstractions.

## Considered Options
1. *Bespoke Template Libraries per Format:* Use separate, unlinked libraries (React Email for emails, Puppeteer for PDF/images, Tailwind for web).
   - *Verdict:* Rejected. Violates core challenge requirement and produces duplicated styling logic.
2. *Unified Hyper Elements Pipeline:* Drive all modalities through official Hyper Elements primitives using a single design system (`defineTheme()`).
   - *Verdict:* Accepted.

## Decision
HackFlow will adopt a unidirectional, decoupled compilation pipeline:
```
EventConfig (Zod validated)
   │
   ▼
Hyper Elements defineTheme() [Tokens & Primitives]
   │
   ▼
Shared Pure Atomic Components [Header, Schedule, SponsorGrid, Badges]
   │
   ├─► Email Modality    ──► Hyper Elements Email Root    ──► HTML & Plain Text
   ├─► Document Modality ──► Hyper Elements Document Root ──► Vector PDF
   ├─► Canvas Modality   ──► Hyper Elements Canvas Root   ──► Multi-ratio PNG/SVG
   └─► Page Modality     ──► Hyper Elements Page Root     ──► Semantic Responsive Web
```

## Consequences
- **Positive:**
  - 100% brand consistency across emails, PDFs, graphics, and web.
  - Complete type safety with zero guesswork when modifying hackathon dates, logos, or sponsors.
  - Immediate compliance with Hyper Elements Challenge criteria.
  - Testable at public seams using Vitest snapshots and `validate()` checks.
- **Negative / Trade-offs:**
  - Server-side canvas rasterization requires native graphics dependencies (`@resvg/resvg-js`).
  - Strict pagination in `@react-pdf/renderer` requires deliberate flexbox constraints.
