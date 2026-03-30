# Logbook

## Purpose
Living record of decisions, changes, open questions, and lessons learned throughout the project lifecycle.

---

## Format

Each entry follows:

```
### YYYY-MM-DD - Brief title

**Stage:** [current lifecycle stage]
**Type:** decision | change | question | lesson | risk

Description of what happened, what was decided, and why.

**Impact:** [what this affects]
**Status:** open | resolved | deferred
```

---

## Entries

<!-- New entries go at the top -->

### 2026-03-30 - Paleta global extraída a archivo de tema

**Stage:** implementation / validation
**Type:** change

Se movieron los tokens globales de color y superficie desde `Layout.astro` hacia `apps/bitacora/src/styles/theme.css`. La nueva estructura separa la base inspirada en Starlight (`--sl-color-*`), las aliases semánticas del proyecto y el set de `highlight` reservado para estados activos.

**Impact:** la paleta queda centralizada, más fácil de mantener y lista para afinación manual o para futuras variantes de tema.
**Status:** resolved

### 2026-03-30 - Navegación de docs persistente y tema con modo Auto

**Stage:** implementation / validation
**Type:** change

Se adaptó la experiencia de documentación para acercarla al patrón de Astro Docs. La columna izquierda en `/documentacion/*` ahora persiste entre navegaciones con `transition:persist`, el estado expandido/contraído de cada sección se guarda en `localStorage`, y el header pasó a manejar un selector de tema con `Auto`, `Día` y `Noche`.

También se actualizaron los tokens visuales globales hacia una paleta más cercana al lenguaje de Astro Docs, manteniendo separado el color de `highlight` del acento general para futuras paletas.

**Impact:** la navegación entre documentos debería percibirse más estable, conservar contexto del usuario y permitir tema automático según preferencia del sistema.
**Status:** resolved

### 2026-03-30 - Acordeones de navegación forzados a inicio contraído

**Stage:** implementation / validation
**Type:** fix

Se eliminó la restauración por `sessionStorage` y la apertura automática de la sección actual en la navegación lateral de `/documentacion/*`. A partir de este ajuste, todos los acordeones de "Todas las secciones" comienzan contraídos en cada carga, para evitar aperturas inesperadas y mantener el árbol compacto desde el inicio.

**Impact:** el comportamiento inicial de la columna izquierda queda determinista y alineado con la expectativa de exploración compacta.
**Status:** resolved

### 2026-03-30 - Kit de autoría de contenido agregado fuera del build

**Stage:** documentation
**Type:** change

Se agregó `content-authoring-kit/` en la raíz del proyecto como espacio de referencia para autores de contenido. Este directorio queda fuera de `apps/bitacora/src` y por lo tanto no participa en el build ni en la lectura de Astro.

El kit incluye una guía breve y una carpeta demo clonable con una nueva sección, su `index.md` y un documento hijo comentado. La intención es que cualquier usuario pueda copiar la carpeta, renombrarla y empezar a llenar contenido sin tocar código.

**Impact:** reduce fricción para crear nuevas secciones/documentos y deja una base reutilizable para futuros usuarios del sistema.
**Status:** resolved
### 2026-03-30 - Revisión local disponible y ADR-0001 aceptado

**Stage:** validation
**Type:** decision

Se verificó que el servidor de desarrollo de `apps/bitacora` arranca correctamente y queda disponible en `http://127.0.0.1:4321/`. Con el refactor ya estable, el ADR-0001 pasó de `proposed` a `accepted`.

También queda explícito que un home público con mensaje comercial no rompe la arquitectura actual, porque `/` y `/documentacion` ya están separados y pueden evolucionar de forma independiente.

**Impact:** el proyecto ya puede revisarse en local y la base arquitectónica del contenido queda formalmente aprobada antes de pasar a diseño de home y despliegue.
**Status:** resolved

### 2026-03-30 - Upgrade a Astro 6 y refactor a colección única completados

**Stage:** implementation
**Type:** change

Se actualizó `apps/bitacora` a Astro `6.1.1` con sus integraciones oficiales compatibles (`@astrojs/mdx` `5.0.3`, `@astrojs/sitemap` `3.7.2`, `@astrojs/svelte` `8.0.4`) y se eliminó `@astrojs/partytown` de la baseline por falta de uso real. Después del upgrade se validó el build con `CI=true pnpm build`.

En la misma unidad de trabajo se reemplazó la arquitectura de colecciones temáticas por una sola colección `library` basada en `glob()`, se añadió una capa de normalización en `src/lib/library.ts`, se eliminaron las rutas hardcodeadas por tema y se consolidó la navegación en `src/pages/documentacion/index.astro` + `src/pages/documentacion/[...slug].astro`. La renderización ahora usa `render(entry)` y la TOC deriva de `headings`.

**Impact:** el prototipo deja de depender de `coleccion`, de rutas duplicadas por tema y de acceso directo a `rendered.html`; el build ya genera rutas estáticas para secciones, documentos y subrutas anidadas desde una sola fuente de contenido.
**Status:** resolved

### 2026-03-30 - Contratos de contenido y upgrade plan definidos con Astro MCP validado

**Stage:** architecture
**Type:** decision

Se confirmó que el servidor MCP `astro-docs` ya está operativo en esta sesión y se usó para contrastar el refactor planeado con la documentación oficial de Astro. La evidencia relevante confirma que las colecciones modernas deben definirse con `loader`, que para contenido local conviene `glob()` con `schema` Zod, que el orden de `getCollection()` no debe asumirse como estable y que el render correcto del cuerpo/document headings debe pasar por `render(entry)`.

Con esa base se reemplazó la plantilla vacía de `docs/dev/06_contracts.md` por un contrato operativo de contenido para una sola colección `library`, además de dejar formalizado el plan de upgrade a Astro 6 y su validación. También se transformó `docs/dev/07_tasks.md` en backlog ejecutable con dependencias explícitas desde baseline técnico hasta refactor de rutas, render y TOC.

**Impact:** el proyecto deja de estar bloqueado por definición incompleta; el siguiente paso técnico ya puede comenzar sobre contratos y secuencia verificables.
**Status:** resolved

### 2026-03-30 - Diagnóstico del MCP de Astro

**Stage:** discovery
**Type:** decision

Se revisó la configuración MCP del proyecto en `.codex/config.toml`. El servidor quedó definido como `astro-docs` usando `npx -y mcp-remote https://mcp.docs.astro.build/mcp`. La configuración es válida y el comando conecta correctamente al endpoint remoto cuando se prueba de forma manual.

El bloqueo actual no es de sintaxis ni de conectividad del MCP remoto, sino de carga de sesión: esta sesión de Codex no reconoce todavía el servidor MCP (`unknown MCP server`) y por lo tanto requiere reinicio para que el runtime recargue `.codex/config.toml`.

**Impact:** el siguiente arranque de sesión debe verificar primero que `astro-docs` ya exista como servidor MCP disponible antes de continuar con contratos de contenido o implementación.
**Status:** resolved

### 2026-03-30 - Alcance, casos de uso y arquitectura base definidos

**Stage:** discovery
**Type:** decision

Se completaron los artefactos mínimos iniciales para orientar el rediseño de la biblioteca de conocimiento: alcance, casos de uso y arquitectura base. También se agregó un ADR propuesto para fijar que la navegación futura debe derivarse del contenido y metadatos, no de colecciones hardcodeadas por tema.

Durante la misma revisión se validó que la versión actual publicada de Astro en npm es `6.1.1`, por lo que la actualización técnica objetivo debe apuntar a esa versión y no a `5.x` ni a `6.0.8`.

**Impact:** habilita pasar de descubrimiento a requisitos/arquitectura con una base explícita y fija el objetivo de actualización técnica.
**Status:** resolved

### 2026-03-30 - Contexto original y evaluación del prototipo bitacora

**Stage:** discovery
**Type:** decision

Se evaluó `apps/bitacora` como prototipo heredado del proyecto. El sitio compila actualmente con `pnpm build`, pero su arquitectura de contenido está basada en colecciones y rutas temáticas hardcodeadas por carpeta, lo que no es suficiente como base estable para la biblioteca de conocimiento objetivo.

Se decidió usar esta sesión para fijar primero el contexto original del producto en `docs/dev/01_idea.md` y tratar la actualización a la última versión estable de Astro como un prerequisito técnico previo a cualquier implementación nueva.

**Impact:** define el punto de partida oficial del proyecto y evita comenzar rediseño o código sin marco documental mínimo.
**Status:** resolved
