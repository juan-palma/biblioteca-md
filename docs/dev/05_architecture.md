# 05 - Architecture

## Architecture Overview
La arquitectura objetivo debe separar cuatro capas:

1. Descubrimiento de contenido
2. Modelo de navegación
3. Renderización de documento
4. Componentes enriquecidos para MDX

El sitio parte de contenido local en filesystem. A partir de esa fuente, el sistema debe construir una representación intermedia del árbol documental: temas, índices, documentos, rutas, orden y metadatos. La UI no debe leer carpetas ad hoc desde múltiples páginas; debe consumir un modelo consistente generado desde una capa de acceso al contenido.

La vista de documento debe combinar:

- navegación izquierda basada en el contexto del tema
- contenido principal renderizado
- tabla de contenidos derecha basada en headings del documento actual

El prototipo actual en `apps/bitacora` demuestra renderizado básico, pero no cumple esta separación.

## Domain Boundaries
- `content-source`: lectura, validación y normalización de archivos `.md` y `.mdx`
- `content-navigation`: derivación de árbol, breadcrumbs, orden y relaciones tema/documento
- `document-rendering`: renderización de contenido y metadatos del documento
- `toc-navigation`: extracción de headings y sincronización de sección activa
- `mdx-components`: catálogo controlado de componentes embebibles
- `ui-shell`: layout, sidebars, responsive states y experiencia visual

Cada uno debe poder evolucionar sin obligar cambios estructurales en los demás.

## Data Model
Entidades base propuestas:

- `LibrarySection`
  - representa un tema principal
  - deriva normalmente de un directorio
  - contiene metadatos de tema, ruta base e índice

- `LibraryDocument`
  - representa un archivo `.md` o `.mdx`
  - contiene slug, ruta, frontmatter, tipo, estado y headings

- `DocumentHeading`
  - representa un heading renderizable del documento
  - contiene `depth`, `text` y `slug`

- `DocumentComponentReference`
  - representa uso de componente MDX permitido
  - vincula documento con componente o demo registrada

Frontmatter mínimo tentativo para `LibrarySection`:

- `title`
- `description`
- `order`
- `status`

Frontmatter mínimo tentativo para `LibraryDocument`:

- `title`
- `description`
- `order`
- `status`
- `tags`

Campos pendientes de validación:

- `type` para distinguir índice, documento o demo
- `summary`
- `updatedAt`
- `componentSet` o equivalente para MDX enriquecido

## Technology Decisions
- Framework principal: Astro
- Versión objetivo inicial de actualización: `6.1.1`
- Renderizado base: estático
- Formato de contenido: Markdown y MDX
- Componentes enriquecidos: a definir bajo una convención controlada
- TOC: derivada desde headings del contenido renderizado

Justificación:

- Astro ofrece primitives adecuadas para contenido, collections y MDX.
- La documentación oficial de Astro 6 ya contempla guía de upgrade y manejo de markdown/headings.
- El producto está orientado a contenido y lectura, no a una app transaccional compleja.

## API / Integration Contracts
Contratos internos necesarios:

- Contrato de frontmatter para temas
- Contrato de frontmatter para documentos
- Contrato de resolución de rutas
- Contrato de orden y visibilidad
- Contrato de componentes MDX permitidos

Integraciones relevantes:

- `@astrojs/mdx`
- `@astrojs/sitemap`
- `@astrojs/svelte` solo si se mantiene una necesidad real para componentes interactivos
- Eliminación o reevaluación de integraciones no justificadas en la actualización

Nota de implementación:

El prototipo actual usa una colección por tema en [src/content.config.ts](/Volumes/Documentos/www/Sites/SaaS/agente_claude/biblioteca/apps/bitacora/src/content.config.ts#L1). Esa aproximación debe reemplazarse por un modelo más general.

## Security Baseline
- No hardcodear secretos ni depender de variables sensibles para la capa documental.
- Validar frontmatter y estructura de contenido en build.
- Limitar el catálogo de componentes MDX para evitar ejecución no controlada.
- Tratar MDX como contenido con capacidad ampliada, no como superficie abierta sin gobernanza.
- Si en el futuro se incorporan demos más complejas, definir límites de datos, aislamiento y dependencias.

## Infrastructure Strategy
- Sitio estático por defecto.
- Deploy independiente del resto del repositorio salvo que luego se formalice monorepo operativo.
- El entorno de desarrollo y build debe usar Node `22.12.0` o superior.
- La actualización a Astro 6 debe validarse localmente antes de definir implementación de producto.

## Testing Strategy
- Validación mínima obligatoria: `pnpm build`
- Pruebas de contrato para descubrimiento de contenido y orden de navegación
- Pruebas de render de TOC y headings en documentos representativos
- Pruebas de comportamiento responsivo en layout de lectura
- Pruebas de error para documentos inválidos, temas vacíos y MDX con componente no permitido

Prioridad de pruebas:

1. Contratos de contenido
2. Navegación
3. Renderización
4. Estados de error
5. UX crítica del TOC

## Observability
- En esta etapa basta con trazabilidad de build y validación de errores editoriales.
- Si más adelante se vuelve un producto público o multiusuario, definir monitoreo de build, errores de contenido y calidad de navegación.

## Architecture Decision Records
- Crear ADR para definir que la navegación se derive del filesystem y metadatos, no de colecciones hardcodeadas por tema.
- Registrar futuras decisiones sobre:
  - soporte MDX
  - framework de componentes interactivos
  - profundidad de jerarquía
  - comportamiento móvil de sidebars
