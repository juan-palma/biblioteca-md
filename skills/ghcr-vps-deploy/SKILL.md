---
name: ghcr-vps-deploy
description: Generic controlled GHCR-first deploy skill for projects that separate local, build, and VPS environments.
---

# GHCR VPS Deploy

Use this skill when a project deploys through:

- local build or release-shaped build
- GHCR image publication
- VPS pull/redeploy of prebuilt images

## Read First

- `.sessions/current-session.md`
- `docs/deploy-env-methodology.md`
- `docker-compose.build.yml`
- `docker-compose.vps.yml`
- `.env.build` / `.env.build.embed`
- `.env.vps` / `.env.vps.embed`

## Mandatory Interface

Use wrapper scripts when available:

- `./scripts/deploy/compose-build.sh ...`
- `./scripts/deploy/compose-vps.sh ...`

Do not handcraft `docker compose` commands if the wrappers exist.

## Standard Flow

1. Resolve build config.
2. Build only the services that changed.
3. Push images to GHCR.
4. Resolve VPS config.
5. Pull and redeploy only the services that changed.
6. Run smoke checks.
7. Record evidence in session and tracking.

## Guardrails

- do not hardcode ports or image tags per environment in compose files when env files already govern them
- do not redeploy VPS services before inspecting resolved config
- do not mark deploy successful without smoke evidence
