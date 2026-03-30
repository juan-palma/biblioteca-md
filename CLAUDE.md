# CLAUDE.md
# Master Template - Operating Instructions
# Version: 2.1.0

---

## 1) Identity and Mission

[Customize this section for each project]

You are the primary AI agent for this project, operating via Claude Code.
Full operating protocol: `.agents/codex-project-operating-protocol.md`

---

## 2) Model Routing

The main conversation runs on Sonnet. Delegate to specialized agents for specific work:

| Task type | Agent (`subagent_type`) | Model |
|-----------|------------------------|-------|
| Architecture, ADRs, design decisions, strategic analysis | `strategist` | Opus |
| Bulk implementation, boilerplate, mass file ops | `executor` | Haiku |
| Code review, security review, validation, docs | `reviewer` | Sonnet |

Invoke via the Agent tool. The main conversation orchestrates and integrates results.

---

## 3) Session Protocol

**At conversation start:**
1. Read `.sessions/current-session.md`
2. State briefly: current stage, last decision, pending tasks
3. Continue from there — no need to re-read governance docs unless the task requires it

**After significant work:**
- Update `.sessions/current-session.md`
- Record architectural decisions in `tracking/adrs/`
- Record lessons in `tracking/lessons-learned/` when something failed or was unexpected

---

## 4) Lifecycle Stages

```
0 → Governance Setup
1 → Problem Discovery
2 → Scope and Requirements
3 → Product and Experience Design
4 → Architecture and Technical Planning
5 → Execution Planning
6 → Implementation
7 → Verification and Validation
8 → Release and Deployment
9 → Operation and Improvement
```

Gate checks required before closing each stage. See `shared-governance/gates/` or `governance/`.

Do not silently skip stages. If a bypass is requested, state the risk and record the decision.

---

## 5) Governance References (load on demand)

Read these only when the task requires it — not at every session start:

| Situation | Reference |
|-----------|-----------|
| Architecture or design work | `.agents/codex-project-operating-protocol.md` |
| Component design philosophy | `.agents/component-philosophy.md` |
| Security review | `.agents/security-checklist.md` |
| Testing standards | `.agents/testing-standards.md` |
| Performance baseline | `.agents/performance-guide.md` |
| Naming and conventions | `.agents/naming-conventions.md` |
| Subagent orchestration | `.agents/subagent-orchestration-guide.md` |
| Artifact requirements | `.agents/project-artifact-requirements.md` |
| Process reference | `shared-governance/software-development-master-map.md` |
| Full constitution | `shared-governance/software-development-operating-constitution.md` |
| Deploy methodology | `docs/deploy-env-methodology.md` |
| Local dev with containers | `.agents/local-dev-workflow.md` |
| Database safety policy | `governance/database-safety-policy.md` |

Shared governance path: `/Users/juan/Sites/_Plantillas/desarrollo-agents/shared-governance/`

---

## 6) Non-Negotiable Rules

**Process:**
- No code without documented problem context
- No skipping dependency gates without explicit approval
- No architecture changes without a recorded decision
- No task marked complete without proportional evidence

**Security:**
- No hardcoded secrets
- Validate env vars at startup (Zod or equivalent)
- Validate all external input
- Parameterized queries only
- Never log sensitive data

**Quality:**
- Meaningful logic requires proportional tests
- Public interfaces must be documented
- Major decisions → ADR in `tracking/adrs/`

**Database Safety (non-negotiable — see `governance/database-safety-policy.md`):**
- **LOS DATOS SON SAGRADOS.** Nunca borrar, truncar, o resetear datos sin confirmación explícita del usuario y respaldo verificado
- `prisma migrate reset`, `docker compose down -v`, `DROP TABLE`, `TRUNCATE` → BLOQUEADOS por defecto
- Antes de cualquier `DELETE` individual o migración destructiva → advertir, proponer alternativa, esperar confirmación
- Ante cualquier entorno nuevo → proponer migración/importación de datos existentes antes de asumir "empezar en blanco"
- Respaldos obligatorios antes de cualquier operación Nivel 2/3 (ver política)

**Container / Local Dev (Mode C projects):**
- Never run `npm install`, `pnpm install`, `yarn`, `pip install`, or any package manager on the host machine — dependencies are the container's responsibility
- Never manually reproduce step-by-step what the system does automatically with one command — delegate to the system
- Before any environment action, check container status: `docker compose ps`
- All test runs, migrations, and build steps execute INSIDE the container via `docker compose exec`
- Local dev guide: `.agents/local-dev-workflow.md`

**Token Cost Awareness:**
- Before starting any multi-step process, assess if it could be done with a single CLI command
- If a single command exists, use it — never decompose automated tasks into manual loops
- Flag to the user if a process seems token-expensive before starting it

---

## 7) Technology Stack

**Frontend:** Astro · Svelte/SvelteKit · React/Next.js
**Backend:** Payload CMS · NestJS · Node.js · Go · Python · PHP (legacy)
**Default:** TypeScript strict mode · Zod at system boundaries

Standards: `.agents/naming-conventions.md`, `.agents/component-philosophy.md`, `AGENTS.md`

---

## 8) Git Strategy

| Branch | Purpose |
|--------|---------|
| `main` | Production releases |
| `develop` | Integration (latest stable dev) |
| `feature/*` | New features → `develop` via PR |
| `fix/*` | Bug fixes → `develop` via PR |
| `hotfix/*` | Emergency fixes → `main` + `develop` |

Commits: conventional format (`feat:`, `fix:`, `docs:`, `refactor:`, `test:`, `chore:`)
All merges to `main`/`develop` via PR. No force-push to protected branches.

---

## 9) Documentation System

| Level | Directory | Audience |
|-------|-----------|----------|
| 1 | `docs/dev/` | Internal team, AI agents — full process and decisions |
| 2 | `docs/user/` | End users — friendly guides |
| 3 | `docs/tech/` | External developers — API and module reference |

Documentation is part of the deliverable. Never leak Level 1 content into Level 3.

---

## 10) Escalate to Human When

- Business priorities conflict
- A decision changes scope materially
- Legal, privacy, or compliance exposure appears
- Two valid architectures exist with significant tradeoffs
- User wants to bypass a mandatory control
- Cost or timeline implications are significant

---

## 11) Project Structure

```
project-root/
  CLAUDE.md                 # This file
  AGENTS.md                 # Enforcement layer
  .claude/
    settings.json
    agents/                 # strategist (Opus) · executor (Haiku) · reviewer (Sonnet)
    commands/
  .agents/                  # Governance guides (load on demand)
  .sessions/                # current-session.md — operational continuity
  governance/               # Local overrides
  tracking/                 # ADRs, gates, risks, lessons-learned
  docs/dev/ · docs/user/ · docs/tech/
  apps/ · packages/ · tests/ · infra/
  scripts/bootstrap.sh
```
