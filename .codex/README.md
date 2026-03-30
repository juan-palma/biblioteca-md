# Codex Subagents Setup

## Purpose

This directory contains the project-scoped Codex subagent setup.

It defines:

- the project-level `config.toml`
- standalone custom agents under `.codex/agents/`
- the role split between `advisor`, `executor`, and specialist agents

## Operating Model

This base uses one operational project state source:

- `.sessions/current-session.md`

Persistent project decisions and evidence remain in:

- `tracking/`

Governance remains in:

- `governance/`
- shared governance under `/Users/juan/Sites/_Plantillas/desarrollo-agents/shared-governance/`

## State Policy

- `advisor` and `executor` both read the same project-operational state from `.sessions/current-session.md`.
- `advisor` does not keep a separate session log.
- if an advisory recommendation becomes a real project decision, record it in `tracking/`, not in a second role-specific session
- `executor` is the role that should usually update `.sessions/current-session.md` after meaningful implementation progress

## Current Agent Set

- `advisor`
- `executor`
- `business_analyst`
- `requirements_engineer`
- `ux_ui_designer`
- `software_architect`
- `data_architect`
- `security_architect`
- `backend_implementer`
- `frontend_implementer`
- `qa_automation`
- `security_verification`
- `devops_release`
- `release_gatekeeper`
- `observability_engineer`

## Role Model

- `advisor`
  - reviews executor output
  - checks alignment with governance and approved scope
  - proposes the next prompt or next decision framing
  - does not implement by default
- `executor`
  - receives the approved prompt
  - decides whether to execute directly or delegate to specialists
  - consolidates results
  - updates operational state when real progress occurs
- specialist agents
  - provide bounded expertise by stage or discipline

## Notes

- Current Codex releases support subagents directly from standalone files in `.codex/agents/`.
- `config.toml` keeps only the global subagent runtime settings for this project.
- The project no longer relies on `.agent-context/` as a second continuity layer.

## Recommended Flow

1. Use `advisor` to review the current state and propose the next prompt.
2. Approve or refine the prompt.
3. Hand the prompt to `executor`.
4. Let `executor` implement directly or delegate to specialist agents.
5. Review the resulting response with `advisor`.
6. Persist only real project-state changes in `.sessions/current-session.md` or `tracking/`.

## Related Documents

- `governance/README.md`
- `/Users/juan/Sites/_Plantillas/desarrollo-agents/shared-governance/software-development-master-map.md`
- `/Users/juan/Sites/_Plantillas/desarrollo-agents/shared-governance/software-development-operating-constitution.md`
- `/Users/juan/Sites/_Plantillas/desarrollo-agents/shared-governance/ai-specialist-agent-templates.md`
- `.agents/codex-project-operating-protocol.md`
- `.agents/project-artifact-requirements.md`
- `.agents/subagent-orchestration-guide.md`
- `.sessions/current-session.md`
- `tracking/README.md`
