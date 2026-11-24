---
name: aas-core
description: >
  Local catalog discovery, agent-owned selection, stack validation, and plan
  preview across 3,000+ AI agent skills via AAS Core. Use when searching for
  specialized domain playbooks, validating stack configuration (aas-stack.json),
  or generating dry-run plan previews before code modification.
---

# Agentic Awesome Skills (AAS Core)

AAS Core provides local catalog discovery, agent-owned skill selection, stack validation, and plan preview across the 3,000+ agent skill playbooks in [sickn33/agentic-awesome-skills](https://github.com/sickn33/agentic-awesome-skills).

## Core Philosophy

Instead of dumping thousands of raw skill files into your workspace—which exhausts token budgets and pollutes context—AAS Core operates on an **agent-first, on-demand selection model**:
1. **Search & Evaluate**: Query the catalog for precise capabilities matching the immediate task.
2. **Compose Stack**: Assemble selected skills into a project-level `aas-stack.json` manifest.
3. **Plan Preview**: Validate structure and preview execution blueprints before mutating codebase state.
4. **Zero Uncontrolled Bloat**: Every integrated skill must justify its presence.

---

## The 4-Phase Workflow

### Phase 1 — Discovery & Query
When faced with an unfamiliar domain, architecture pattern, or specific framework integration:
- Run catalog search:
  ```bash
  npx agentic-awesome-skills search "<topic or framework>"
  ```
- Or invoke MCP tools (`search_skills`, `get_skill`) if running with the AAS MCP server.
- Review candidate skill playbooks for fit and overlap with existing repo rules.

### Phase 2 — Agent-Owned Selection
Filter candidates using the project's **Ponytail Ladder**:
- Does this need a new skill, or is it already covered by repo guidelines (`AGENTS.md`)?
- Does the skill provide substantial procedural leverage rather than generic advice?
- Keep the active skill stack tight and composable.

### Phase 3 — Manifest Composition (`aas-stack.json`)
Record the active skill selection in `aas-stack.json` at the repository root. Each entry specifies:
- `id`: The canonical skill identifier.
- `purpose`: Why this skill is included in this repository.
- `status`: `active` or `evaluating`.

### Phase 4 — Validate & Plan Preview
Run non-destructive validation and plan preview before execution:
```bash
# Validate manifest structure and catalog IDs
npx agentic-awesome-skills aas stack validate --manifest aas-stack.json

# Preview plan without mutating project files
npx agentic-awesome-skills aas stack plan --manifest aas-stack.json --target claude:project
```

---

## Commands Reference

| Command | Action |
| :--- | :--- |
| `npx agentic-awesome-skills search <term>` | Search catalog of 3,000+ skills |
| `npx agentic-awesome-skills info <skill-id>` | View details and usage pattern of a skill |
| `aas stack validate` | Read-only structural verification of `aas-stack.json` |
| `aas stack plan` | Generate immutable plan preview binding manifest to target |
| `aas stack install-preview` | Dry-run preview of skill materialization |

---

## Safety Boundaries
- **Read-Only Discovery**: Catalog browsing and planning never modify production code.
- **Manifest as Single Source of Truth**: All AAS-managed skills must be declared in `aas-stack.json`.
- **Human Approval**: Large plan previews must be presented to the user before application.
