# ADR-0001 - Navegación derivada del contenido y metadatos

## Title

- La navegación de la biblioteca debe derivarse de la estructura de contenido y metadatos, no de colecciones hardcodeadas por tema

## Status

- accepted

## Context

- El prototipo heredado en `apps/bitacora` usa una colección principal para índices y colecciones separadas para cada tema.
- Ese enfoque obliga a crear o modificar código cada vez que aparece un tema nuevo.
- El objetivo del producto es una biblioteca de conocimiento escalable y mantenible, donde el contenido pueda crecer sin duplicar rutas, páginas o colecciones específicas por carpeta.

## Decision

- Definir una arquitectura donde la navegación se construya desde una convención única de contenido.
- Permitir que filesystem y metadatos aprobados sean la fuente de verdad para:
  - temas
  - documentos
  - orden
  - visibilidad
  - relaciones de navegación
- Evitar contratos implícitos basados en nombres de colección manuales por tema.

## Consequences

- Se requiere diseñar un contrato de contenido más claro antes de implementar.
- El código inicial será más deliberado, pero evitará deuda estructural posterior.
- Agregar nuevos temas y documentos será más simple y predecible.
- El refactor del prototipo heredado será necesario antes de considerar la base como estable.
- La implementación actual en `apps/bitacora` ya usa una sola colección `library` con normalización de secciones y documentos.
