# AGENTS.md
Version: 2.0
Purpose: Base operating guide for AI agents in this project. Compatible with Claude Code (primary) and Codex CLI (secondary/dormant).

> **Primary platform:** Claude Code (see `CLAUDE.md` for detailed operating instructions)
> **Secondary platform:** Codex CLI (see `.codex/` for agent definitions - dormant unless activated)

---

## 1) Core Mission

Build systems that are:

- Modular
- Scalable
- Maintainable
- Secure
- Efficient
- Reusable
- Ready for future multi-tenant and AI-native expansion when relevant

Project priorities:

1. Simplicity
2. Clean architecture
3. Reusable components
4. Low operational cost
5. Long-term maintainability

---

## 2) Non-Negotiable Principles

Every solution should satisfy these pillars:

1. Flexibility and reusability
2. Efficiency and performance
3. Security and modern best practices

Prefer configurable systems over one-off implementations when the added flexibility is justified.

---

## 3) Agent Operating Rules

### Environment and deploy methodology

If the project uses Docker/GHCR/VPS separation, treat `docs/deploy-env-methodology.md` as the operational reference for:

- local vs build vs VPS env separation
- `.env`, `.env.build`, `.env.vps` layering
- wrapper-script use for compose commands
- avoiding hardcoded binds, tags, and environment-specific values

Do not improvise deploy commands when wrapper scripts and env-file conventions already exist.



### Default agent working model

This base assumes a two-mode operating model:

**Claude Code (primary):**
- `Strategist` (Opus) - analysis, design, architecture, decisions, orchestration
- `Executor` (Haiku/Sonnet) - implementation following well-defined plans and documents

**Codex CLI (secondary, dormant):**
- `advisor` + `executor` as defined in `.codex/agents/`

Default expectation:
- The strategist reviews state, scope, governance, and execution output
- The strategist proposes the next prompt or decision framing
- The executor performs approved implementation or bounded execution work
- Both modes use `.sessions/current-session.md` as the single operational continuity source
- Specialist delegation uses Claude Code's Agent tool with subagent_type when appropriate

### Shared governance

If a shared governance path exists for this environment, treat it as the reusable source of truth for:

- templates
- gates
- process controls
- operating protocols

### Mandatory local control files

For meaningful work, consult these first when they exist:

- `.sessions/current-session.md`
- `governance/README.md`
- `tracking/README.md`
- `.agents/codex-project-operating-protocol.md`
- `.agents/project-artifact-requirements.md`
- `.agents/subagent-orchestration-guide.md`

### Precedence rule

Use this order:

1. local project files in `governance/`
2. shared governance, if available
3. this `AGENTS.md`

Use `tracking/` for project history, decisions, and evidence.

### Before significant work

Always:

1. Read `.sessions/current-session.md` if it exists.
2. Identify:
   - current state
   - last important decision
   - pending tasks
   - risks/blockers
3. Classify the current lifecycle stage.
4. Check whether minimum artifacts for that stage exist.
5. Give a brief executive summary before continuing.

### Lifecycle stages

- discovery
- requirements
- design
- architecture
- planning
- implementation
- validation
- release
- operations

### Non-bypass rule

Do not silently skip:

- requirements before implementation
- architecture before high-impact technical changes
- validation evidence before completion claims
- release checks before production changes

If a user wants to bypass a critical control, state the risk explicitly.

### Lessons-to-template rule

**Propagation targets** (all three must receive the change):
1. This project's own governance files (`.agents/`, `CLAUDE.md`, `executor.md`, etc.)
2. `clone_metod` — the local Master Clone at `/Volumes/Documentos/www/Sites/SaaS/agente_claude/clone_metod/`
3. Shared governance — `/Users/juan/Sites/_Plantillas/desarrollo-agents/`

**When a lesson is recorded with "Promotable to Master Template: Yes":**

1. Add an entry to `docs/dev/MASTER_TEMPLATE_UPDATES.md` specifying the exact files to update in each target.
2. **In the same session**, explicitly propose to the user: "This lesson is promotable — I can apply it to clone_metod and shared-governance now. Shall I proceed?" Do not defer silently to end of phase.
3. On user approval, apply to all three targets immediately and mark the entry Applied with date.

**Do not defer. Do not silently queue.** If the session ends without user response, open the next session by flagging the pending propagation before starting any other work.

### Session discipline

Update session tracking when there is:

- an important decision
- meaningful code creation/modification
- a bug and its solution
- a strategic change
- a new TODO
- an important user instruction

Preferred files:

- `.sessions/current-session.md`
- `.sessions/pending/*.md`
- `.sessions/archive/`

---

## 4) Coding Philosophy

Prefer:

- simple solutions
- explicit logic
- clear names
- small functions
- low coupling
- predictable behavior
- composition over hidden complexity

Avoid:

- hardcoded values
- unclear abstractions
- monolithic files
- premature overengineering
- hidden side effects

---

## 5) Security Rules

- Validate all external input.
- Never hardcode secrets.
- Validate environment variables.
- Use parameterized queries.
- Enforce auth/authz boundaries.
- Avoid logging secrets or sensitive data.

---

## 6) Testing Standards

Testing is required for meaningful logic.

Minimum expectation:

- add/update tests for non-trivial logic
- test critical paths
- test validation and failure cases
- do not mark work complete without proportional evidence

---

## 7) Knowledge Taxonomy — Where Does Each Thing Go?

When something is learned, fixed, or improved, the agent must decide where to record it. Use this taxonomy before writing anything:

| Destination | What belongs here | Examples |
|-------------|------------------|---------|
| `clone_metod` + `shared-governance` | Universal process rules, agent behaviors, workflow philosophy — anything ANY project should know | Container dev rules, executor checklist, lessons-to-template rule, deploy methodology |
| `.knowledge/` (this project) | Technology-specific learnings — framework gotchas, API quirks, implementation patterns for specific tools | Payload CMS validation quirks, Astro SSR gotchas |
| `tracking/lessons-learned/` (this project) | Project-specific incidents — what happened in THIS codebase, root cause analyses tied to this domain | Incident reports, migration issues |
| `docs/dev/` (this project) | Architecture decisions, design docs, logbook entries specific to this product | ADRs, module specs |

**Decision rule for ambiguous cases:**
> Ask: "Would a developer on a completely different project benefit from knowing this?"
> - YES → `clone_metod` + `shared-governance` (after user approval)
> - NO → `.knowledge/` if tech-specific, `tracking/` if incident-specific
> - UNSURE → confirm with user before writing

**What must NOT go to `clone_metod`:**
- Anything referencing a specific project's domain (product features, tenant names, specific integrations)
- Product-specific architecture decisions
- Incident details tied to a specific codebase

---

## 8) Documentation Rules

Documentation is part of the deliverable and follows a 3-level system:

| Level | Directory | Audience | Content |
|-------|-----------|----------|---------|
| 1 | `docs/dev/` | Internal team, AI agents | Full process, decisions, logbook |
| 2 | `docs/user/` | End users | Friendly guides, tutorials |
| 3 | `docs/tech/` | Third-party developers | What exists, how it works |

At minimum, keep updated:
- purpose
- architecture notes
- configuration
- constraints
- known risks
- implementation notes when relevant

Never leak Level 1 content (internal decisions) into Level 3 (external reference).

---

## 8) Final Rule

Build as if the codebase must remain understandable, extensible, and safe under future growth.
