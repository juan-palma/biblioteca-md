# Docs

This folder contains the three-level documentation system for the project.

## Structure

| Directory | Level | Audience | Content |
|-----------|-------|----------|---------|
| `dev/` | 1 - Internal | Team, AI agents, leads | Full process: ideas, decisions, architecture, logbook |
| `user/` | 2 - User | End users | Friendly guides, tutorials, feature docs |
| `tech/` | 3 - Reference | Third-party developers | What exists, how it works, API reference |

## Operational Docs

- `deploy-env-methodology.md` - Environment separation strategy (local/build/VPS)

## Rules

- Each level has its own README with writing guidelines
- Never leak Level 1 (internal decisions) into Level 3 (external reference)
- Documentation is part of the deliverable, not optional
- Update documentation when the code it describes changes
