#!/bin/sh
set -eu

SCRIPT_DIR=$(CDPATH= cd -- "$(dirname -- "$0")" && pwd)
REPO_ROOT=$(CDPATH= cd -- "$SCRIPT_DIR/../.." && pwd)

exec docker compose \
  --env-file "$REPO_ROOT/.env.build" \
  --env-file "$REPO_ROOT/.env.build.embed" \
  -f "$REPO_ROOT/docker-compose.build.yml" \
  "$@"
