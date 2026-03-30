# Base de Conocimiento - Monorepo Template System

## Propósito

Este directorio contiene documentación de aprendizajes, errores comunes, y patrones probados que han surgido durante el desarrollo del sistema de templates modular.

**Objetivo:** Evitar repetir errores, reducir el uso de créditos en correcciones, y acelerar el desarrollo futuro complementando la documentación oficial.

## Estructura

```
.knowledge/
├── README.md                    # Este archivo
├── payload-cms/                 # Aprendizajes específicos de Payload CMS
│   ├── i18n-errors.md          # Errores comunes con sistema i18n
│   ├── validation-patterns.md   # Patrones de validación que funcionan
│   └── factory-patterns.md      # Cómo crear factories de collections
├── astro/                       # Aprendizajes de Astro
│   ├── component-patterns.md   # Patrones de componentes
│   └── ssr-gotchas.md          # Problemas comunes con SSR
├── common-patterns/             # Patrones generales
│   ├── typescript-strict.md    # Trabajar con strict mode
│   └── monorepo-structure.md   # Organización de monorepo
└── i18n/                        # Sistema de internacionalización
    ├── payload-i18n.md         # Sistema i18n de Payload
    └── best-practices.md        # Mejores prácticas de traducción
```

## Cómo usar esta documentación

1. **Antes de implementar un feature nuevo:** Revisa los archivos relevantes en `.knowledge/`
2. **Después de resolver un error difícil:** Documéntalo aquí para futura referencia
3. **Al encontrar un patrón que funciona bien:** Agrégalo a la base de conocimiento
4. **Cuando uses agentes/MCP:** Complementa su conocimiento con lo documentado aquí

## Tipos de Documentación

### 1. Documentación Técnica (Esta carpeta)
- **Ubicación:** `.knowledge/`
- **Audiencia:** Desarrolladores, Agentes IA
- **Contenido:** Errores, soluciones, patrones técnicos, código de ejemplo

### 2. Documentación de Feature (MANIFEST.md)
- **Ubicación:** Dentro de cada feature en `_library/`
- **Audiencia:** Desarrolladores implementando el feature
- **Contenido:** Configuración, uso, API, integración

### 3. Documentación de Usuario
- **Ubicación:** `docs/user-guides/` (pendiente crear)
- **Audiencia:** Clientes finales usando el CMS
- **Contenido:** Guías paso a paso, capturas de pantalla, casos de uso

## Versionado

Cada documento debe incluir:
- Fecha de última actualización
- Versión de Payload CMS / Astro / dependencias relevantes
- Autor/fuente del conocimiento

## Contribuir

Cuando agregues contenido nuevo:
1. Usa formato Markdown claro
2. Incluye ejemplos de código cuando sea posible
3. Documenta tanto el problema como la solución
4. Agrega referencias a issues, PRs, o conversaciones relevantes
