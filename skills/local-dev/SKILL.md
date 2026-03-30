---
name: local-dev
description: Use when working with the local Docker development environment — checking container status, starting/stopping services, running commands inside containers, inspecting logs, or rebuilding images. Reduces token cost by consolidating repetitive container operations into a single guided flow.
---

# Local Dev — Container Operations

This skill handles all local development operations for Mode C (Container) projects. Use it instead of reasoning through Docker commands from scratch each time.

## When to Use This Skill

- Checking if containers are up before starting work
- Starting or stopping the development environment
- Running tests, migrations, or build steps inside a container
- Inspecting logs or container state
- Rebuilding images after Dockerfile or dependency changes
- Diagnosing why a service won't start

## When NOT to Use This Skill

- VPS deploy or GHCR push → use `ghcr-vps-deploy` SKILL instead
- Product feature implementation (unrelated to container ops)

---

## Standard Commands

### Status check (always run first)

```bash
docker compose ps
```

Expected: all required services show `Up` or `running`.

### Start development environment

```bash
docker compose up -d
```

### Start with log tail (to watch startup)

```bash
docker compose up -d && docker compose logs -f
```

### Stop all services

```bash
docker compose down
```

### Stop and destroy volumes (clean reset)

```bash
docker compose down -v
```

---

## Running Commands Inside Containers

### Execute a one-off command

```bash
docker compose exec <service> <command>

# Examples:
docker compose exec backend pnpm test
docker compose exec backend pnpm run build
docker compose exec backend npx prisma migrate dev
docker compose exec backend npx prisma studio
docker compose exec backend sh -c "pnpm test -- --coverage"
```

### Open interactive shell

```bash
docker compose exec backend sh
# or if bash is available:
docker compose exec backend bash
```

---

## Logs

```bash
# Follow all services
docker compose logs -f

# Follow specific service
docker compose logs -f backend

# Last N lines from a service
docker compose logs --tail=100 backend

# Logs since a timestamp
docker compose logs --since=10m backend
```

---

## Rebuild (when Dockerfile or deps change)

```bash
# Rebuild a specific service
docker compose build backend

# Rebuild with no cache
docker compose build --no-cache backend

# Rebuild and restart
docker compose build backend && docker compose up -d backend
```

---

## Dependency Issues

If deps appear missing or outdated inside the container:

```bash
# Option 1: Rebuild the image (correct approach for Dockerfile dep changes)
docker compose build --no-cache backend && docker compose up -d

# Option 2: Exec into container and inspect
docker compose exec backend sh -c "ls node_modules | head -20"
docker compose exec backend sh -c "pnpm list 2>&1 | head -30"
```

**Never run `pnpm install` or any package manager on the host.** Deps belong to the container image.

---

## Health Check Flow

After starting containers, verify each service:

```bash
# Check all are up
docker compose ps

# Check backend health (adjust URL to project)
curl -s http://localhost:3001/health | head -5

# Check logs for errors
docker compose logs --tail=30 backend | grep -i error
```

---

## Deploy Wrappers (not for local dev)

For build and VPS operations, always use project wrapper scripts:

```bash
# Build release image
./scripts/deploy/compose-build.sh build

# Verify VPS compose config before deploy
./scripts/deploy/compose-vps.sh config
```

Use the `ghcr-vps-deploy` SKILL for full deploy flows.

---

## Exit Condition

This skill is complete when:
- Container status has been verified (or services started successfully)
- The intended command has been executed inside the container
- Output or result has been captured and reported

Do not mark work as complete without verifying the container was actually running when the command executed.
