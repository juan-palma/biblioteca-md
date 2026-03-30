# Technical Reference (Level 3)

## Audience
Third-party developers, contractors, external maintainers who need to understand and modify the code.

## Purpose
Document WHAT exists and HOW it works. Not WHY decisions were made or what alternatives were considered.

A developer should be able to:
1. Understand the system structure
2. Find the right file/module for a change
3. Understand function signatures and data flows
4. Make a fix or small feature without needing the full project history

## Excludes
- Decision rationale (that lives in `docs/dev/` and `tracking/adrs/`)
- Internal process documentation
- Business know-how
- Prompt history
- Strategic discussions

## Suggested Structure

```
docs/tech/
  README.md              # This file
  overview.md            # System architecture at a glance
  setup.md               # How to set up the dev environment
  modules/               # Module-by-module reference
    [module-name].md
  api/                   # API endpoint reference
    [service-name].md
  data-model.md          # Database schema and relationships
  environment.md         # Environment variables and configuration
  deployment.md          # How to deploy (steps, not strategy)
  conventions.md         # Code conventions and patterns used
```

## Writing Rules
- Factual and current - update when code changes
- Include code examples from the actual codebase
- Use consistent format: purpose, inputs, outputs, examples
- Do not include opinions, alternatives, or historical context
- Keep each document focused on one module or concern
