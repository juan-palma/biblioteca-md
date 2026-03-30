#!/usr/bin/env bash
set -euo pipefail

# Bootstrap Script - Create a new project from the master template
# Usage: ./scripts/bootstrap.sh <project-name> [target-directory]

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
TEMPLATE_DIR="$(dirname "$SCRIPT_DIR")"

PROJECT_NAME="${1:-}"
TARGET_DIR="${2:-$(dirname "$TEMPLATE_DIR")/$PROJECT_NAME}"

if [ -z "$PROJECT_NAME" ]; then
  echo "Usage: ./scripts/bootstrap.sh <project-name> [target-directory]"
  echo ""
  echo "Examples:"
  echo "  ./scripts/bootstrap.sh my-saas-app"
  echo "  ./scripts/bootstrap.sh my-saas-app /path/to/projects/my-saas-app"
  exit 1
fi

if [ -d "$TARGET_DIR" ]; then
  echo "Error: Directory already exists: $TARGET_DIR"
  exit 1
fi

echo "Creating new project: $PROJECT_NAME"
echo "From template: $TEMPLATE_DIR"
echo "Target: $TARGET_DIR"
echo ""

# Copy template
cp -R "$TEMPLATE_DIR" "$TARGET_DIR"

# Remove template's git history
rm -rf "$TARGET_DIR/.git"

# Reset session state
cat > "$TARGET_DIR/.sessions/current-session.md" << 'EOF'
# Current Session

## Current State
- New project initialized from master template

## Last Important Decision
- Project bootstrapped

## Current Stage
- Stage 0: Governance Setup

## Pending Tasks
- Configure CLAUDE.md for project-specific mission
- Configure AGENTS.md for project-specific rules
- Set up governance overrides if needed
- Begin Stage 1: Problem Discovery

## Risks / Blockers
- None

## Files Touched
- All (initial bootstrap)
EOF

# Clear tracking records (keep templates)
find "$TARGET_DIR/tracking/adrs" -name "*.md" ! -name "adr-template.md" ! -name "README.md" -delete 2>/dev/null || true
find "$TARGET_DIR/tracking/gate-decisions" -name "*.md" ! -name "gate-decision-template.md" ! -name "README.md" -delete 2>/dev/null || true
find "$TARGET_DIR/tracking/risks" -name "*.md" ! -name "risk-log-template.md" ! -name "README.md" -delete 2>/dev/null || true
find "$TARGET_DIR/tracking/lessons-learned" -name "*.md" ! -name "lesson-template.md" ! -name "README.md" -delete 2>/dev/null || true
find "$TARGET_DIR/tracking/notes" -name "*.md" ! -name "README.md" -delete 2>/dev/null || true

# Clear sessions archive
find "$TARGET_DIR/.sessions/archive" -name "*.md" ! -name "README.md" -delete 2>/dev/null || true
find "$TARGET_DIR/.sessions/pending" -name "*.md" ! -name "README.md" -delete 2>/dev/null || true

# Reset phase documents to templates (clear content but keep structure)
# Phase docs are already templates in the master, so no action needed

# Clear code directories
rm -f "$TARGET_DIR/apps/.gitkeep" 2>/dev/null || true
rm -f "$TARGET_DIR/packages/.gitkeep" 2>/dev/null || true
rm -f "$TARGET_DIR/tests/.gitkeep" 2>/dev/null || true
rm -f "$TARGET_DIR/infra/.gitkeep" 2>/dev/null || true
touch "$TARGET_DIR/apps/.gitkeep"
touch "$TARGET_DIR/packages/.gitkeep"
touch "$TARGET_DIR/tests/.gitkeep"
touch "$TARGET_DIR/infra/.gitkeep"

# Initialize new git repo
cd "$TARGET_DIR"
git init
git checkout -b main
git add -A
git commit -m "chore: initialize project $PROJECT_NAME from master template v2.0.0"
git checkout -b develop

# Remove .DS_Store files
find "$TARGET_DIR" -name ".DS_Store" -delete 2>/dev/null || true

echo ""
echo "Project '$PROJECT_NAME' created successfully at: $TARGET_DIR"
echo ""
echo "Next steps:"
echo "  1. cd $TARGET_DIR"
echo "  2. Edit CLAUDE.md - update mission and project-specific rules"
echo "  3. Edit AGENTS.md - adjust to project needs"
echo "  4. Open Claude Code and start with Stage 0: Governance Setup"
echo ""
echo "Template version: 2.0.0"
