# Artefactos Mínimos por Proyecto y Etapa

## Propósito

Este documento define qué artefactos deben existir para que `Codex` y los subagentes puedan trabajar de forma confiable.

No todos los proyectos requieren el mismo nivel de detalle, pero sí deben cumplir un mínimo por etapa.

## Niveles de Artefactos

### Nivel 1. Obligatorios

Sin estos artefactos no se debe avanzar a la siguiente etapa.

### Nivel 2. Recomendados

Aumentan claridad, calidad y velocidad, pero no siempre bloquean.

### Nivel 3. Contextuales

Se crean solo si el tipo de producto o riesgo lo exige.

## Etapa de Descubrimiento

### Obligatorios

- `problem-statement`
- `target-users`
- `business-goals`
- `scope-boundaries`
- `success-criteria`

### Recomendados

- `research-summary`
- `constraints-list`
- `risk-overview`

### Contextuales

- `market-analysis`
- `competitive-benchmark`
- `regulatory-notes`

## Etapa de Requisitos

### Obligatorios

- `functional-requirements`
- `non-functional-requirements`
- `business-rules`
- `acceptance-criteria`
- `explicit-exclusions`

### Recomendados

- `user-stories`
- `use-cases`
- `traceability-matrix`

### Contextuales

- `compliance-requirements`
- `service-level-objectives`

## Etapa de Diseño

### Obligatorios

- `user-flows`
- `screen-or-state-map`
- `validation-and-error-states`

### Recomendados

- `wireframes`
- `prototype`
- `content-guidelines`
- `accessibility-notes`

### Contextuales

- `design-system-extensions`
- `brand-rules`

## Etapa de Arquitectura

### Obligatorios

- `architecture-overview`
- `domain-boundaries`
- `data-model-baseline`
- `api-or-integration-contracts`
- `security-baseline`
- `testing-strategy`

### Recomendados

- `adr-log`
- `observability-strategy`
- `deployment-strategy`
- `technical-risk-register`

### Contextuales

- `threat-model`
- `cost-model`
- `scalability-plan`

## Etapa de Planificación

### Obligatorios

- `prioritized-backlog`
- `dependency-map`
- `definition-of-ready`
- `definition-of-done`
- `release-scope`

### Recomendados

- `milestone-plan`
- `qa-plan`
- `rollout-plan`

### Contextuales

- `feature-flag-plan`
- `migration-plan`

## Etapa de Implementación

### Obligatorios

- código alineado a requisitos
- pruebas mínimas
- notas de cambio técnico
- si el trabajo cierra una brecha documentada (architecture gap, riesgo, lección), el documento de tracking debe actualizarse en la misma unidad de trabajo — no como seguimiento posterior

### Recomendados

- documentación técnica actualizada
- evidencia de revisión
- cobertura relevante

### Contextuales

- scripts de migración
- fixtures o seed data
- documentación de operación técnica

## Etapa de Validación

### Obligatorios

- evidencia de pruebas
- defectos conocidos
- estado de aceptación

### Recomendados

- regresión automatizada
- verificación de seguridad
- verificación de rendimiento

### Contextuales

- UAT formal
- reporte de compatibilidad

## Etapa de Release

### Obligatorios

- `release-checklist`
- `rollback-plan`
- `production-config-review`
- `monitoring-confirmation`

### Recomendados

- `release-notes`
- `operational-handoff`

### Contextuales

- `incident-playbook`
- `stakeholder-communication-plan`

## Reglas de Aplicación para Codex

- Si falta un artefacto obligatorio, no avanzar de etapa sin resolverlo.
- Si el usuario quiere avanzar sin ese artefacto, `Codex` debe advertir el riesgo explícitamente.
- Si un artefacto puede sintetizarse rápido, `Codex` debe proponer y crear un borrador base usando `/Users/juan/Sites/_Plantillas/desarrollo-agents/shared-governance/templates/` cuando aplique, salvo que exista un override local.
- Si ya existe un artefacto equivalente con otro nombre, se puede reutilizar si cumple la misma función.

## Regla de Implementación

Para empezar implementación real, como mínimo deben existir:

- problema definido
- alcance base
- reglas de negocio principales
- criterios de aceptación
- flujos principales
- arquitectura inicial
- modelo de datos o contrato afectado

Si faltan dos o más de estos elementos, el proyecto debe volver a definición antes de escribir código sustancial.
