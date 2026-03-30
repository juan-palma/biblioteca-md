# Development Documentation (Level 1)

## Audience
Internal team, AI agents, project leads.

## Purpose
Full process trail: ideas, decisions, scope, architecture, contracts, tasks, and logbook.
This is the complete know-how of the project.

## Contents

| File | Phase | Description |
|------|-------|-------------|
| `00_logbook.md` | All | Decisions, changes, open questions - updated continuously |
| `01_idea.md` | Discovery | Problem statement, vision, initial analysis |
| `02_scope.md` | Requirements | Boundaries, inclusions, exclusions, success criteria |
| `03_personas.md` | Discovery/Requirements | Target users, segments, behaviors |
| `04_use_cases.md` | Requirements | Core use cases with actors, flows, acceptance |
| `05_architecture.md` | Architecture | System structure, domains, data model, contracts |
| `06_contracts.md` | Architecture | API contracts, integration specs, schemas |
| `07_tasks.md` | Planning | Backlog, priorities, dependencies, milestones |
| `08_prompts.md` | All | Key prompts used for AI agent execution |
| `09_devops.md` | Release/Operations | CI/CD config, deploy strategy, monitoring |
| `versioning-strategy.md` | All | Semantic versioning, changelog, image tags, release workflow |
| `deploy-modes.md` | Architecture/Release | Predefined deploy modes (A: Static, B: Server, C: Container, D: K8s) |
| `git-strategy.md` | All | Branching model, commit conventions, PR process |

## Rules
- Update logbook after every significant decision or change
- Phase documents are created as the project enters each stage
- Never delete content - mark outdated sections as `[SUPERSEDED]` with date and reference
- This documentation is internal - do not expose to end users or third-party contractors
