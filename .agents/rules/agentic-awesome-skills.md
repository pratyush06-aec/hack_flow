# Agentic Awesome Skills (AAS Core) Rules

When discovering, selecting, or executing external skills from `sickn33/agentic-awesome-skills`:

## 1. On-Demand Discovery
- Query the catalog using targeted searches (`npx agentic-awesome-skills search <query>`) rather than importing bulk collections.
- Assess each candidate against the project's existing rules (`AGENTS.md`) and stack profile before adopting.

## 2. Manifest Governance (`aas-stack.json`)
- All persistent skills adopted from the AAS catalog must be recorded in `aas-stack.json`.
- Keep the active stack lean and non-redundant.

## 3. Plan Preview Safety Boundary
- Never perform destructive changes or large-scale skill installations without dry-run validation (`aas stack validate`) and an immutable plan preview (`aas stack plan`).
