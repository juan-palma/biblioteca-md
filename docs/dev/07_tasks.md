# 07 - Tasks

## Backlog

| ID | Task | Priority | Stage | Status | Depends on | Assigned |
|----|------|----------|-------|--------|------------|----------|
| BIB-001 | Verificar baseline técnico actual: `node -v`, `pnpm build`, dependencias instaladas y breakages previos al upgrade | P0 | validation | done | none | Codex |
| BIB-002 | Actualizar `astro`, `@astrojs/mdx`, `@astrojs/sitemap`, `@astrojs/svelte` y revisar continuidad de `@astrojs/partytown` | P0 | implementation | done | BIB-001 | Codex |
| BIB-003 | Validar compatibilidad del build en Astro 6 y corregir breakages estrictamente de versión | P0 | validation | done | BIB-002 | Codex |
| BIB-004 | Reemplazar colecciones temáticas hardcodeadas por una sola colección `library` con `glob()` y Zod schema | P1 | architecture | done | BIB-003 | Codex |
| BIB-005 | Diseñar y codificar la capa de normalización `section/document/navigation` a partir de `CollectionEntry<'library'>[]` | P1 | implementation | done | BIB-004 | Codex |
| BIB-006 | Refactorizar rutas `/documentacion` para dejar de depender de `coleccion` y usar slugs/URLs normalizados | P1 | implementation | done | BIB-005 | Codex |
| BIB-007 | Migrar renderizado de documentos a `render(entry)` y usar `headings` para la TOC | P1 | implementation | done | BIB-006 | Codex |
| BIB-008 | Definir registro inicial de componentes MDX permitidos y regla de validación para `demo` | P2 | architecture | pending | BIB-004 | Codex |
| BIB-009 | Añadir pruebas o validaciones de contrato para orden, visibilidad, índice obligatorio y slug único | P1 | validation | done | BIB-005 | Codex |
| BIB-010 | Validar UX base: índice de biblioteca, landing de sección, documento largo, estado sin headings y exclusión de drafts | P2 | validation | done | BIB-006,BIB-007 | Codex |
| BIB-011 | Revisar ADR-0001 y promoverlo de `proposed` a `accepted` cuando el refactor quede implementado | P2 | architecture | done | BIB-004 | Codex |

## Priority Levels
- **P0:** Blocker - must be done before anything else
- **P1:** Critical - core functionality
- **P2:** Important - significant value
- **P3:** Nice to have - can be deferred

## Status Values
- `pending` - not started
- `ready` - has all inputs, can be started
- `in-progress` - actively being worked
- `review` - done, awaiting review
- `done` - completed and verified
- `blocked` - waiting on dependency
- `deferred` - postponed with reason

## Definition of Ready
- [ ] Requirement or user story is clear
- [ ] Acceptance criteria exist
- [ ] Dependencies are identified
- [ ] No unresolved blockers

## Upgrade Sequence

1. `BIB-001` baseline técnico
2. `BIB-002` upgrade de dependencias Astro
3. `BIB-003` estabilización post-upgrade
4. `BIB-004` contrato real de colección única
5. `BIB-005` modelo de navegación
6. `BIB-006` refactor de rutas
7. `BIB-007` render + TOC
8. `BIB-009` validaciones de contrato
9. `BIB-010` validación funcional final
10. `BIB-011` cierre ADR

## Current Recommendation

- El baseline técnico ya quedó actualizado a Astro `6.1.1` y compila correctamente.
- La siguiente unidad de trabajo útil es definir la allowlist MDX (`BIB-008`) y luego endurecer frontmatter legado si conviene.
- `@astrojs/partytown` salió de la baseline por no tener uso real en el código.

## Definition of Done
- [ ] Code is implemented and reviewed
- [ ] Tests pass (proportional to risk)
- [ ] Documentation updated (all 3 levels as applicable)
- [ ] No known regressions
- [ ] Merged to develop via PR
