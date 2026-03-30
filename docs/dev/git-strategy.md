# Git Strategy

## Branch Model

```
main ──────────────────────────────────────────── production releases
  \                                          /
   develop ──────────────────────────────────── integration branch
     \          \            /        /
      feature/x  feature/y  fix/z  release/1.0
```

### Branch purposes

| Branch | Purpose | Created from | Merges to | Protection |
|--------|---------|-------------|-----------|------------|
| `main` | Production-ready code | - | - | Protected, PR only |
| `develop` | Latest integrated development | `main` | `main` via release | Protected, PR only |
| `feature/*` | New features | `develop` | `develop` via PR | None |
| `fix/*` | Bug fixes | `develop` | `develop` via PR | None |
| `hotfix/*` | Emergency production fixes | `main` | `main` + `develop` | None |
| `release/*` | Release preparation and stabilization | `develop` | `main` + `develop` | None |

### Naming conventions

- `feature/short-description` - e.g., `feature/user-auth`
- `fix/issue-or-description` - e.g., `fix/login-validation`
- `hotfix/critical-description` - e.g., `hotfix/payment-crash`
- `release/version` - e.g., `release/1.0.0`

## Commit Conventions

Format: `type(scope): description`

### Types

| Type | Use |
|------|-----|
| `feat` | New feature |
| `fix` | Bug fix |
| `docs` | Documentation only |
| `refactor` | Code change that neither fixes nor adds |
| `test` | Adding or updating tests |
| `chore` | Maintenance, dependencies, tooling |
| `ci` | CI/CD pipeline changes |
| `style` | Formatting, whitespace (no logic change) |
| `perf` | Performance improvement |

### Rules
- Write in imperative mood: "add feature" not "added feature"
- Keep first line under 72 characters
- Reference issue/ticket when applicable
- Every commit should leave the project in a working state
- Strategic commits - not too many, not too few. One per logical unit of work.

## Pull Request Process

1. Create PR from feature/fix branch to `develop`
2. PR must include:
   - Clear title (under 70 chars)
   - Description of changes and why
   - Test evidence or plan
   - Breaking changes noted if any
3. Review and approval required
4. Squash-merge or merge commit (project decides which)
5. Delete source branch after merge

## Release Process

1. Create `release/x.y.z` from `develop`
2. Only bug fixes and docs in release branch
3. When stable: merge to `main` with version tag
4. Merge back to `develop`
5. Tag: `vX.Y.Z`

## Hotfix Process

1. Create `hotfix/description` from `main`
2. Fix, test, document
3. Merge to `main` with version tag
4. Merge to `develop`
5. Tag: `vX.Y.Z`

## Semantic Versioning

`MAJOR.MINOR.PATCH`

- **MAJOR:** Breaking changes, incompatible API changes
- **MINOR:** New features, backward compatible
- **PATCH:** Bug fixes, backward compatible

## Protection Rules

### main
- No direct pushes
- Require PR with approval
- Require CI to pass
- No force-push

### develop
- No direct pushes (recommended)
- Require PR
- Require CI to pass
