# Content Authoring Kit

Este directorio existe para documentar y facilitar la creación de nuevas secciones
y documentos para la biblioteca sin tocar código.

Importante:
- Este directorio NO forma parte del build.
- Astro no lo lee.
- Puedes usarlo como referencia, plantilla o master clone editorial.

## Qué contiene

- `README.md`
  - guía rápida de uso
- `demo/section-demo/`
  - ejemplo mínimo de una nueva sección
  - incluye `index.md`
  - incluye un documento hijo de ejemplo

## Flujo recomendado

1. Copia `demo/section-demo/`
2. Pégalo dentro de:
   - `apps/bitacora/src/content/documentacion/`
3. Renombra la carpeta con el slug de tu nueva sección
4. Edita `index.md`
5. Agrega más `.md` o `.mdx` dentro de esa carpeta
6. En local, revisa con `pnpm dev`
7. Para publicar, ejecuta `pnpm build`

## Cómo interpreta el sistema el contenido

- Cada carpeta de primer nivel dentro de `src/content/documentacion/` es una sección
- Cada sección debe tener un `index.md` o `index.mdx`
- Los demás archivos `.md` o `.mdx` dentro de esa carpeta son documentos
- También puedes crear subcarpetas para rutas anidadas

Ejemplo:

```text
src/content/documentacion/
├── mi-seccion/
│   ├── index.md
│   ├── primer-documento.md
│   └── subtema/
│       └── index.md
```

Esto generaría rutas como:

- `/documentacion/mi-seccion`
- `/documentacion/mi-seccion/primer-documento`
- `/documentacion/mi-seccion/subtema`

## Frontmatter mínimo recomendado

Para `index.md` de una sección:

```md
---
title: "Nombre de la sección"
summary: "Resumen corto de lo que contiene la sección"
status: "published"
order: 10
---
```

Para un documento:

```md
---
title: "Nombre del documento"
summary: "Qué resuelve o qué explica"
status: "published"
order: 20
tags: ["tag-1", "tag-2"]
---
```

## Campos útiles

- `title`
  - título visible
- `summary`
  - resumen corto para navegación e índices
- `status`
  - usa `published` para mostrarlo
  - usa `draft` si todavía no quieres publicarlo
- `order`
  - número para ordenar manualmente
- `tags`
  - lista opcional de etiquetas
- `date`
  - opcional, útil como referencia editorial

## Reglas importantes

- No dejes una sección sin `index.md`
- No repitas slugs que generen la misma ruta final
- Si quieres orden controlado, usa `order`
- Si no usas `order`, el sistema caerá al orden por slug/nombre

## Uso como Master Clone

Puedes tratar `demo/section-demo/` como tu base inicial:

- clonar carpeta
- renombrar slug
- reemplazar títulos, resumen y contenido
- agregar más archivos

Si alguien nuevo va a usar la herramienta, este directorio debería ser su primer punto
de referencia antes de crear contenido real.
