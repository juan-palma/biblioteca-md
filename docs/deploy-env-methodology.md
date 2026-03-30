# Deploy Env Methodology

This base assumes a three-layer operational model for containerized projects:

1. `local`
2. `build`
3. `vps`

The goal is to avoid hardcoding binds, image tags, and environment-specific values directly into compose files or Dockerfiles.

## Layers

### Local

Use for day-to-day development runtime.

Typical files:

- `.env`
- `docker-compose.yml`

### Build

Use for release-shaped local builds and GHCR publication.

Typical files:

- `.env.build`
- `.env.build.embed`
- `docker-compose.build.yml`

### VPS

Use for remote pull/deploy of prebuilt images.

Typical files:

- `.env.vps`
- `.env.vps.embed`
- `docker-compose.vps.yml`

## Separation Rule

- `.env*` files set environment-specific binds, image tags, namespaces, and runtime values.
- `*.embed` files hold runtime/public values that containers consume.
- compose files should reference variables instead of hardcoding environment-specific ports and image tags.
- Dockerfiles should accept build args for public values when the frontend/framework requires them at build time.

## GHCR Philosophy

- build images in a controlled environment
- push immutable or explicit tags to GHCR
- pull prebuilt images on VPS
- do not rebuild application images on the VPS unless there is a deliberate emergency reason

## Guardrails

- do not hardcode VPS bind ports in compose if they differ by environment
- do not assume local and VPS ports are the same
- do not run VPS compose without loading `.env.vps` and `.env.vps.embed`
- resolve compose config before redeploying port-sensitive services
- prefer wrapper scripts for compose commands when available

## Standard Wrappers

Use:

- `./scripts/deploy/compose-build.sh ...`
- `./scripts/deploy/compose-vps.sh ...`

These wrappers force the correct env-file pair for the target environment.

## Minimum Deploy Flow

### Build / publish

```bash
./scripts/deploy/compose-build.sh build
./scripts/deploy/compose-build.sh config
# docker login ghcr.io
# docker push <images>
```

### VPS deploy

```bash
./scripts/deploy/compose-vps.sh config
./scripts/deploy/compose-vps.sh pull
./scripts/deploy/compose-vps.sh up -d
```

## Why This Exists

This methodology exists to prevent a common failure mode:

- files are separated correctly
- but operators still call `docker compose` without the matching env files
- compose then falls back to wrong defaults
- remote binds, public URLs, or runtime contracts break silently
