# 02 - Scope

## In Scope
- Sitio Astro orientado a lectura de conocimiento técnico basado en archivos `.md` y `.mdx`.
- Navegación principal generada a partir de la estructura oficial de contenido.
- Vista de documento con lectura cómoda para contenidos largos.
- Sidebar izquierda con temas y documentos relacionados al contexto actual.
- Sidebar derecha con tabla de contenidos interactiva derivada de headings.
- Resaltado de sección activa mientras el usuario hace scroll.
- Base arquitectónica para soportar MDX con componentes interactivos controlados.
- Definición documental previa a implementación: alcance, casos de uso, arquitectura y decisiones base.
- Actualización técnica del proyecto heredado `apps/bitacora` a Astro `6.1.1` como prerequisito antes de modificar funcionalidad.

## Out of Scope
- CMS visual o panel de administración.
- Edición en línea de documentos.
- Sistema multiusuario o autenticación en esta primera etapa.
- Búsqueda avanzada, indexación semántica o IA de consulta en la primera implementación.
- Internacionalización.
- Versionado editorial avanzado de documentos.
- Integraciones externas de analytics, comentarios o colaboración como requisito inicial.
- Soporte arbitrario para cualquier framework dentro de MDX sin una convención aprobada.

## Functional Requirements
- El sistema debe descubrir temas principales desde la estructura de contenido aprobada.
- El sistema debe descubrir documentos hijos sin necesidad de registrar una colección por cada carpeta temática.
- El sistema debe renderizar `.md` y `.mdx` en una vista de documento común.
- El sistema debe mostrar una página índice de biblioteca o landing de documentación.
- El sistema debe mostrar una página por tema con introducción y listado de documentos relacionados.
- El sistema debe mostrar una página por documento con navegación contextual izquierda y tabla de contenidos derecha.
- El sistema debe permitir navegar a un heading específico del documento al hacer clic en la tabla de contenidos.
- El sistema debe marcar visualmente la sección activa al desplazarse por el documento.
- El sistema debe soportar documentos índice por tema.
- El sistema debe manejar estados vacíos o inválidos de manera explícita.

## Non-Functional Requirements
- La arquitectura de contenido debe escalar a nuevos temas sin cambios estructurales en código.
- La renderización debe ser estática por defecto salvo que exista una razón explícita para no hacerlo.
- La UI debe ser usable en desktop, tablet y móvil.
- La navegación lateral y la tabla de contenidos deben degradar correctamente en pantallas pequeñas.
- El sistema debe mantener tiempos de build razonables aun con crecimiento moderado de contenido.
- Los componentes MDX permitidos deben operar bajo reglas claras y previsibles.
- El sitio debe preservar legibilidad, contraste y jerarquía tipográfica.
- El sistema debe poder validarse con `pnpm build` como mínimo en cada cambio relevante.

## Business Rules
- La estructura de contenido es la fuente de verdad para la organización temática, salvo metadatos explícitos aprobados para orden o visibilidad.
- Cada tema principal debe tener un documento índice que actúe como entrada del tema.
- Cada documento debe tener frontmatter mínimo definido por contrato.
- Los documentos en estado borrador no deben publicarse en builds productivos.
- El orden de temas y documentos no debe depender del nombre del archivo si existe un `order` explícito.
- La UI no debe depender de nombres hardcodeados de carpetas como contrato de negocio.
- Los componentes MDX no se podrán usar libremente hasta que exista catálogo y convención aprobados.

## Acceptance Criteria
- Se puede agregar un nuevo tema con su índice y documentos sin modificar `src/content.config.ts`.
- Se puede agregar un nuevo documento dentro de un tema y aparece en la navegación correspondiente.
- La vista de documento muestra headings navegables y la sección activa cambia durante el scroll.
- La navegación contextual permite llegar desde biblioteca a tema y de tema a documento.
- El build de Astro pasa en la versión objetivo sin errores.
- Existe documentación suficiente para rediseñar o implementar sin depender de interpretación del prototipo heredado.

## Dependencies
- Astro `6.1.1`
- Integraciones Astro compatibles con v6 (`@astrojs/mdx`, `@astrojs/sitemap`, `@astrojs/svelte`, y cualquier otra que se mantenga)
- Node `22.12.0` o superior
- Fuente de contenido local basada en filesystem
- Documentación oficial de Astro para decisiones de implementación
- Confirmación operativa del MCP de Astro si se quiere usar durante desarrollo asistido

## Milestones
- M1: Descubrimiento y alineación documental base
- M2: Definición de alcance, casos de uso y arquitectura
- M3: Actualización técnica a Astro v6.1.1 y validación de build
- M4: Rediseño de arquitectura de contenido y navegación
- M5: Implementación de UI base de biblioteca
- M6: Soporte inicial de MDX con convención controlada
- M7: Validación funcional y técnica

## Change Control
- Cualquier cambio que altere el modelo de contenido, soporte MDX, profundidad de navegación o estrategia de renderizado debe registrarse como decisión explícita.
- Cualquier ampliación de alcance hacia búsqueda, CMS, autenticación o multi-tenant requiere nueva evaluación de arquitectura y backlog.
- Cambios mayores deben reflejarse en `docs/dev/`, y cuando aplique, en `tracking/adrs/`.
