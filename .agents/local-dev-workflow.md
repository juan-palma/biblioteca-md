# Local Development Workflow — Container-Aware Rules for Agents

## Purpose

This guide defines how agents (Claude Code, Codex, or any automated agent) must behave when working on a containerized project (Deploy Mode C). Violations of these rules have caused session quota exhaustion in the past. These rules are non-negotiable.

---

## The Core Principle

> In a Mode C (Container) project, **the container is the runtime**. The host machine is only the code editor and the Docker client. Dependencies, processes, and commands run INSIDE the container — not on the host.

---

## What to Check First (Before Any Environment Action)

1. Does this project have a `docker-compose.yml`? If yes, it is a container project.
2. Is the deploy mode declared in `docs/dev/09_devops.md`? If Mode C, container rules apply.
3. Is the container currently running? Check with: `docker compose ps`

---

## Prohibited Actions on the Host Machine

The following commands must **never** be run on the host (macOS, Linux, Windows) in a Mode C project:

| Prohibited | Reason |
|------------|--------|
| `npm install` | Deps are resolved inside the container image |
| `pnpm install` | Same — never on host |
| `yarn install` | Same |
| `pip install ...` | Python deps belong inside the container |
| `composer install` | PHP deps belong inside the container |
| `go mod download` | Go modules resolved in the container |
| Any package manager install | Always the container's job |

Running these on the host is not only wrong — it consumes tokens for a task that Docker already handles automatically and for free.

---

## Correct Workflow for Local Development

### Check container status

```bash
docker compose ps
```

### Start containers (if not running)

```bash
docker compose up -d
# or with build if image needs rebuild
docker compose up -d --build
```

### Run commands INSIDE the container

```bash
# Execute a command inside a running service
docker compose exec backend pnpm run test
docker compose exec backend pnpm run build
docker compose exec backend npx prisma migrate dev

# Open a shell inside the container
docker compose exec backend sh
# or
docker compose exec backend bash
```

### View logs

```bash
docker compose logs -f backend
docker compose logs -f frontend
docker compose logs --tail=50 backend
```

### Stop containers

```bash
docker compose down
# Destroy volumes too (only when needed for clean state):
docker compose down -v
```

### Rebuild image (when Dockerfile or deps change)

```bash
docker compose build backend
docker compose up -d backend
```

---

## When Dependencies Appear to Be Missing

**WRONG approach:** Run `pnpm install` on the host.

**CORRECT approach:**
1. Check if the container is running: `docker compose ps`
2. If not running, start it: `docker compose up -d`
3. If container won't start due to missing deps, rebuild the image: `docker compose build --no-cache backend && docker compose up -d`
4. If you need to inspect the dep state inside the container: `docker compose exec backend sh -c "ls node_modules | head"`

---

## Token Cost Awareness Rules

Any action that "the system does automatically" must be delegated to the system. The agent must not reproduce it token by token.

| Task | Right approach | Wrong approach |
|------|----------------|----------------|
| Install all deps | `docker compose build` | Loop installing packages one by one |
| Run migrations | `docker compose exec backend npx prisma migrate dev` | Manual SQL |
| Run tests | `docker compose exec backend pnpm test` | Manual per-file test execution |
| Check service health | `docker compose ps` + `docker compose logs` | Reading log files manually |

**Rule:** If a single command can do the job, use that command. Do not decompose automated tasks into manual steps.

---

## When the Container is Off (Intentional Offline Work)

If the user explicitly says "work without Docker today" or "container is off intentionally":

- Limit work to **file edits only** (code, docs, config)
- Do not run test suites, migrations, or build steps
- Do not install dependencies
- State clearly what cannot be verified without the container running
- Resume verification when container is back up

---

## Build vs VPS Commands

This project uses wrapper scripts. Always prefer them:

| Task | Command |
|------|---------|
| Local dev | `docker compose up -d` |
| Release build | `./scripts/deploy/compose-build.sh build` |
| Check build config | `./scripts/deploy/compose-build.sh config` |
| VPS deploy | `./scripts/deploy/compose-vps.sh pull && ./scripts/deploy/compose-vps.sh up -d` |
| Check VPS config | `./scripts/deploy/compose-vps.sh config` |

For full deploy flow, use the `ghcr-vps-deploy` SKILL.

---

## Summary Checklist (Before Any Environment Action)

- [ ] Is this a Mode C project? (docker-compose.yml exists)
- [ ] Is the container running? (`docker compose ps`)
- [ ] Am I about to run a package manager on the host? → STOP. Use the container.
- [ ] Is this task something the system handles automatically? → Delegate to the system.
- [ ] Will this action consume significant tokens unnecessarily? → Find the single-command alternative.
