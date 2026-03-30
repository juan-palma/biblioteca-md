# Local Governance Overrides

## Purpose

This directory is the **project-local governance layer**.

Use it only for:

- project-specific governance overrides
- stricter project rules
- project-specific exceptions
- local decisions that must take precedence over the shared governance baseline

## Precedence

For governance and process documents, use this order:

1. local project files in `governance/`
2. shared global governance in `/Users/juan/Sites/_Plantillas/desarrollo-agents/shared-governance/`
3. enforcement rules in `AGENTS.md`

## Rule

Do not duplicate the full shared governance baseline here unless the project truly needs a local override.

If a local document is created here for the same purpose as a shared document, the local document takes precedence.

## Typical Local Files

- local architecture exceptions
- project-specific release constraints
- project-specific security constraints
- local governance notes
