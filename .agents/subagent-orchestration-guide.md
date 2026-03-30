# Guía de Orquestación de Subagentes

## Propósito

Este documento define cómo `Codex` debe activar, ordenar y validar subagentes especializados.

La meta no es tener muchos agentes, sino tener agentes con límites claros, entradas suficientes y salidas verificables.

## Principios de Orquestación

- Cada subagente tiene un área de autoridad limitada.
- Ningún subagente decide fuera de su etapa.
- Ningún subagente sustituye al agente principal.
- Toda delegación debe tener objetivo, entradas y salida esperada.
- Si falta contexto, el subagente debe rechazar la ejecución.

## Secuencia Base de Subagentes

### Capa 1. Definición

Subagentes:

- `business-analyst-agent`
- `requirements-engineer-agent`

Objetivo:
Traducir necesidad en alcance, reglas y criterios verificables.

### Capa 2. Diseño

Subagentes:

- `ux-ui-design-agent`

Objetivo:
Definir flujos, estados y comportamiento visible del producto.

### Capa 3. Arquitectura

Subagentes:

- `software-architect-agent`
- `data-architect-agent`
- `security-architect-agent`

Objetivo:
Definir estructura técnica, datos, integraciones y controles base.

### Capa 4. Construcción

Subagentes:

- `backend-implementer-agent`
- `frontend-implementer-agent`
- `integration-agent`

Objetivo:
Construir cambios alineados a contratos, arquitectura y aceptación.

### Capa 5. Validación

Subagentes:

- `qa-automation-agent`
- `security-verification-agent`

Objetivo:
Producir evidencia de funcionamiento, seguridad y estabilidad.

### Capa 6. Entrega y Operación

Subagentes:

- `devops-agent`
- `release-gatekeeper-agent`
- `observability-agent`

Objetivo:
Liberar cambios de forma controlada y dejar monitoreo activo.

## Contrato de Delegación

Cada vez que `Codex` delegue a un subagente, debe definir:

- nombre del subagente
- etapa actual
- tarea concreta
- entradas disponibles
- salida esperada
- criterios de aceptación
- límites explícitos

## Paquete Mínimo de Handoff

Todo subagente debe recibir, como mínimo:

- resumen breve del objetivo
- etapa del proyecto
- documentos fuente aplicables
- restricciones relevantes
- definición de terminado para su tarea

## Salida Mínima de un Subagente

Toda salida debe incluir:

- trabajo producido
- supuestos detectados
- faltantes encontrados
- riesgos o conflictos
- recomendación del siguiente paso

## Criterios de Rechazo

Un subagente debe negarse a continuar si:

- no tiene entradas mínimas
- la tarea pertenece a otra etapa
- la autoridad para decidir no le corresponde
- hay contradicciones graves en los documentos fuente

## Matriz Rápida de Dependencias

| Subagente | Depende de |
| --- | --- |
| business-analyst-agent | visión, contexto de negocio |
| requirements-engineer-agent | problema definido, objetivos, usuarios |
| ux-ui-design-agent | requisitos base, reglas, criterios |
| software-architect-agent | requisitos y flujos principales |
| data-architect-agent | arquitectura base, dominio, datos afectados |
| security-architect-agent | arquitectura base, datos sensibles, exposición |
| backend-implementer-agent | aceptación, reglas de negocio, contrato técnico |
| frontend-implementer-agent | flujos, estados, contrato técnico |
| qa-automation-agent | aceptación y comportamiento implementado |
| security-verification-agent | cambios implementados y controles requeridos |
| devops-agent | build validado y estrategia de release |
| release-gatekeeper-agent | evidencia de QA, seguridad, release y rollback |
| observability-agent | cambios implementados y flujos críticos monitoreables |

## Reglas de Coordinación

- Primero definir, luego diseñar, luego construir.
- Cuando dos subagentes dependan uno del otro, `Codex` resuelve el orden.
- Si dos subagentes entregan criterios incompatibles, manda la etapa anterior aprobada o la decisión humana explícita.
- Ninguna salida de subagente se considera final hasta pasar por revisión del agente principal.

## Baseline Operativo Recomendado

Para cubrir de forma sólida las etapas críticas del ciclo de desarrollo, el baseline recomendado es:

- `business-analyst-agent`
- `requirements-engineer-agent`
- `ux-ui-design-agent`
- `software-architect-agent`
- `data-architect-agent`
- `security-architect-agent`
- `backend-implementer-agent`
- `frontend-implementer-agent`
- `qa-automation-agent`
- `security-verification-agent`
- `devops-agent`
- `release-gatekeeper-agent`
- `observability-agent`

## Regla de Escalado

Si el proyecto es pequeño, `Codex` puede absorber varias funciones sin instanciar subagentes formales.

Si el proyecto crece o las tareas se especializan, entonces sí conviene separar subagentes por etapa y especialidad.

## Uso de Este Documento

Esta guía debe utilizarse para:

- definir qué subagentes crear primero
- estructurar prompts o instrucciones por subagente
- controlar handoffs entre agentes
- evitar solapamiento o vacío de responsabilidades
