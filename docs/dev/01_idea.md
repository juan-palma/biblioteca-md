# 01 - Idea

## Problem Statement
Actualmente el conocimiento técnico y documental existe en archivos Markdown dispersos, con una experiencia de lectura y navegación limitada. El proyecto busca convertir ese conocimiento en una biblioteca navegable, clara y mantenible, donde los contenidos `.md` y `.mdx` puedan explorarse por temas, subtemas y estructura interna del documento sin depender de una organización manual en la UI.

Existe un prototipo previo en `apps/bitacora` hecho con Astro. Ese sitio ya demuestra parte de la idea, pero quedó incompleto en arquitectura de contenido, experiencia de navegación y alineación con la gobernanza actual del repositorio. El problema no es solo "mostrar markdown", sino construir una base estable para una biblioteca de conocimiento que pueda crecer, rediseñarse y eventualmente incorporar ejemplos interactivos embebidos.

## Vision
Construir un sitio de documentación y consulta tipo biblioteca donde:

- Los directorios dentro de `content/documentacion` se conviertan en secciones o menús principales.
- Los archivos `.md` y `.mdx` dentro de cada tema se conviertan en documentos navegables.
- La lectura sea cómoda, con una UI moderna, clara y orientada a contenido largo.
- Exista una navegación lateral izquierda para recorrer temas y documentos relacionados.
- Exista una navegación lateral derecha con tabla de contenidos interactiva basada en títulos y subtítulos del documento actual.
- La navegación del contenido refleje el progreso de lectura, resaltando la sección visible en el viewport.
- El sistema pueda evolucionar para soportar MDX con componentes vivos, demos o bloques interactivos cuando el contenido lo requiera.

## Initial Hypothesis
La hipótesis inicial es que Astro es una base adecuada para este producto por su soporte nativo para contenido, collections, markdown y MDX. También se asume que la estructura de carpetas puede ser usada como fuente de verdad para construir navegación sin depender de menús hardcodeados.

Otra hipótesis es que conviene separar desde el inicio:

- el modelo de contenido
- la representación de navegación
- la renderización del documento
- los componentes interactivos para MDX

Si esas capas se aíslan bien, el rediseño visual y la expansión futura del sistema serán más sencillos y menos frágiles.

## Target Users (Initial)
- Autor o mantenedor técnico que necesita publicar y organizar conocimiento propio en una estructura consistente.
- Lectores técnicos que consultan procedimientos, guías, notas y referencias largas.
- Futuro equipo o colaboradores que necesiten rediseñar, extender o reestructurar la biblioteca sin rehacer la base.

## Business Goals
- Centralizar conocimiento técnico en un sitio mantenible y legible.
- Reducir fricción para consultar documentación interna o semipública.
- Crear una base reutilizable para futuras bibliotecas, bitácoras o centros de conocimiento.
- Preparar un camino para documentación enriquecida con demos o componentes interactivos.

## Success Criteria
- El sitio puede leer y renderizar contenido desde una estructura de directorios definida sin rutas o colecciones manuales por tema.
- Un usuario puede navegar desde tema global a documento específico y dentro del documento sin perder contexto.
- La UI resuelve tres zonas claras: navegación global, lectura principal y tabla de contenidos contextual.
- El build del proyecto funciona en la versión objetivo de Astro.
- La arquitectura deja definido cómo se soportará `.mdx` con componentes sin romper el modelo editorial.
- El rediseño futuro puede partir de documentos de contexto, alcance y arquitectura en vez de inferencias del código heredado.

## Constraints
- Debe partirse de un sitio Astro heredado en `apps/bitacora` que ya tiene una implementación parcial.
- Antes de programar cambios funcionales, el proyecto Astro debe actualizarse a su última versión estable y validarse con build correcto.
- El proyecto actual todavía no tiene definidos formalmente los requisitos, flujos ni arquitectura objetivo.
- El soporte MDX es deseado, pero su modelo operativo y de seguridad aún no está diseñado.
- La gobernanza del repositorio exige no saltar de descubrimiento a implementación sin artefactos mínimos.

## Initial Risks
- El prototipo heredado puede dar una falsa sensación de avance aunque su arquitectura no sea escalable.
- El modelo actual de contenido depende de colecciones hardcodeadas por carpeta, lo que no escala a nuevos temas.
- MDX puede introducir complejidad de seguridad, mantenimiento y empaquetado si no se define una convención clara para componentes.
- El rediseño de UI puede avanzar sin definición previa de flujos, estados vacíos, errores y comportamiento responsivo.
- Actualizar Astro puede exponer incompatibilidades en integraciones o patrones heredados.

## Assumptions
- Se asume que la fuente principal del contenido seguirá siendo el filesystem bajo `src/content/documentacion` o una variante equivalente.
- Se asume que el contenido estará organizado jerárquicamente por tema principal y documentos hijos.
- Se asume que la tabla de contenidos del lado derecho puede derivarse de los headings del markdown/MDX.
- Se asume que los documentos índice de cada tema pueden actuar como landing o introducción del tema.
- Se asume que no se requiere, por ahora, edición en línea, autenticación ni CMS administrativo.
- Se asume que los componentes MDX podrán registrarse por convención y no por lógica ad hoc en cada documento.

## Open Questions
- ¿Cuál es la estructura oficial de contenido que se quiere soportar: solo un nivel tema/documento o varios niveles anidados?
- ¿Qué frontmatter mínimo debe tener cada tema y cada documento?
- ¿Cómo se distinguirá un documento índice, una página normal y una demo interactiva?
- ¿Qué lenguajes o frameworks deben poder usarse dentro de MDX y bajo qué reglas?
- ¿Los componentes embebidos serán solo de visualización o también de interacción compleja?
- ¿Qué comportamiento responsivo debe tener la UI en móvil y tablet para las dos barras laterales?
- ¿La biblioteca será interna, pública o mixta?
- ¿Cuál es el criterio de orden para temas y documentos: alfabético, manual, por fecha o por peso definido en frontmatter?
- ¿Qué estados deben existir además del caso ideal: documento faltante, tema vacío, frontmatter inválido, MDX roto, contenido en borrador?
