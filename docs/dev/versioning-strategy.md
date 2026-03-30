# Versioning Strategy

## Purpose

Define how a project cloned from the master template manages its own versions, releases, and evolution over time.

This document is NOT about the master template version (see `VERSION.md`). This is about how each project tracks its own lifecycle once cloned.

---

## Semantic Versioning (SemVer)

Every project uses `MAJOR.MINOR.PATCH` following [semver.org](https://semver.org/).

| Segment | When to increment | Example |
|---------|-------------------|---------|
| **MAJOR** | Breaking changes - incompatible API, DB migrations that can't rollback, UI overhauls that change user workflows | `1.0.0` -> `2.0.0` |
| **MINOR** | New features, new endpoints, new pages - backward compatible | `1.0.0` -> `1.1.0` |
| **PATCH** | Bug fixes, security patches, copy changes, styling fixes | `1.1.0` -> `1.1.1` |

### Pre-release tags

For work-in-progress or testing:

- `1.0.0-alpha.1` - early internal testing, unstable
- `1.0.0-beta.1` - feature-complete, external testing
- `1.0.0-rc.1` - release candidate, final validation

### First version

Every new project starts at `0.1.0` (development phase, not production-ready).

The jump to `1.0.0` happens when:
- Core features are implemented and tested
- First production deployment is approved
- Gate 6 (Release Approval) passes for the first time

---

## Where Version Lives

### Source of truth

```json
// package.json (for JS/TS projects)
{
  "version": "0.1.0"
}
```

```toml
# pyproject.toml (for Python projects)
[project]
version = "0.1.0"
```

```go
// For Go projects - version.go or build flags
const Version = "0.1.0"
```

### Git tags

Every release gets a git tag:

```bash
git tag -a v1.2.0 -m "Release 1.2.0: brief description"
git push origin v1.2.0
```

Tags are **immutable** - never delete or move a tag. If a tagged release has a bug, fix forward with a new patch version.

### Changelog

Every project maintains a `CHANGELOG.md` at the root:

```markdown
# Changelog

## [1.2.0] - 2026-04-15
### Added
- User profile editing (UC-05)
- Email notification system

### Changed
- Improved dashboard loading performance

### Fixed
- Login redirect loop on expired sessions

## [1.1.0] - 2026-04-01
### Added
- Initial dashboard with analytics widgets
```

Format follows [Keep a Changelog](https://keepachangelog.com/).

---

## Version Lifecycle per Branch

| Branch | Version state | Example |
|--------|---------------|---------|
| `feature/*` | No version change | Work in progress |
| `develop` | Next version with `-dev` suffix in package.json | `1.3.0-dev` |
| `release/*` | Bump to release version, remove suffix | `1.3.0-rc.1` -> `1.3.0` |
| `main` | Tagged release version | `v1.3.0` |
| `hotfix/*` | Bump patch from main | `1.3.1` |

### Version bump workflow

```
develop (1.3.0-dev)
  └── release/1.3.0 created
        ├── version bumped to 1.3.0-rc.1
        ├── testing and fixes
        ├── version bumped to 1.3.0
        └── merged to main + tagged v1.3.0
              └── develop bumped to 1.4.0-dev
```

---

## Docker Image Versioning

For containerized projects (Deploy Mode C), images follow the same versioning:

```bash
# Build with version tag
docker build -t ghcr.io/org/project:1.2.0 .

# Also tag as latest for convenience
docker build -t ghcr.io/org/project:latest .
```

### Image tag rules

| Tag | Purpose | Mutable? |
|-----|---------|----------|
| `v1.2.0` | Specific release | NO - immutable |
| `v1.2.0-rc.1` | Release candidate | NO |
| `latest` | Most recent stable release | YES - updated on release |
| `develop` | Latest develop build | YES - updated on CI |

Never deploy `latest` or `develop` tags to production. Always use explicit version tags.

---

## When to Version

| Event | Action |
|-------|--------|
| Feature branch merged to develop | No version change (develop stays at `x.y.z-dev`) |
| Release branch created | Bump to `x.y.z-rc.1` |
| Release approved and merged to main | Final version `x.y.z`, create git tag |
| Hotfix merged to main | Bump patch `x.y.(z+1)`, create git tag |
| Breaking change introduced | Major bump planned for next release |

---

## Automation

### Recommended tools

- **standard-version** or **release-it** (Node.js) - automate version bumps and changelogs
- **commitizen** - enforce conventional commits that feed changelogs
- **GitHub Releases** - auto-create from tags via CI

### CI integration

```yaml
# On merge to main with release/* branch
- Verify version in package.json matches the tag
- Build and push Docker image with version tag
- Create GitHub Release with changelog excerpt
- Notify team
```

---

## Relation to Master Template

| Concern | Tracked by |
|---------|-----------|
| Master template version | `VERSION.md` in clone_metod |
| Project version | `package.json` / `CHANGELOG.md` in the cloned project |
| Which template version was used | Recorded in first commit message by `bootstrap.sh` |

If the master template gets improvements that a running project wants:
1. Check `VERSION.md` changelog in the master
2. Cherry-pick relevant changes manually
3. Do NOT re-clone or merge the full template into a running project
4. Record the update in the project's `docs/dev/00_logbook.md`
