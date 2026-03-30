# Template Version

## Current Version
**2.0.0**

## Changelog

### 2.0.0 (2026-03-24)
- Added `CLAUDE.md` as primary AI agent instruction file
- Added `.claude/` with settings.json and custom commands (status, gate-check, lesson, new-phase)
- Restructured `docs/` into 3 levels: dev (internal), user (end-user), tech (third-party reference)
- Added `tracking/lessons-learned/` with formal ingestion process and template
- Added `apps/`, `packages/`, `tests/`, `infra/` code structure
- Added `.gitignore`, `.github/workflows/ci.yml`
- Added `docs/dev/git-strategy.md` with branching model and commit conventions
- Added `scripts/bootstrap.sh` for cloning new projects
- Added `VERSION.md` (this file)
- Initialized Git repository with `main` branch
- Maintained backward compatibility with `.codex/` agents (dormant)

### 1.0.0 (2025-03-20)
- Initial master template
- AGENTS.md, .agents/, .codex/, governance/, tracking/, .sessions/, .knowledge/
- Deploy env methodology, docker-compose configurations
- Skills system with GHCR VPS deploy
