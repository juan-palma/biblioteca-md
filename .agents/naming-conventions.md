# Convenciones de Nomenclatura (Naming Conventions)

> Extracted from CLAUDE.md.backup
> Last updated: 2025-11-15

---

## Filosofía Universal de Nombres

Aplicable a JavaScript, TypeScript, Node.js, Deno, Next.js, Payload CMS, Astro, Svelte, React y tecnologías modernas.

| Elemento | Convención | Ejemplo |
|----------|------------|---------|
| Variables y funciones | `camelCase` | `let userName = "Juan"` |
| Clases, componentes, tipos e interfaces | `PascalCase` | `class UserManager {}` |
| Archivos y carpetas | `kebab-case` | `user-profile.js`, `api-routes/` |
| Constantes globales/ambientales | `SCREAMING_SNAKE_CASE` | `const MAX_RETRIES = 3` |
| Archivos especiales estandarizados | `UPPERCASE` | `README.md`, `LICENSE`, `.ENV` |

## Ejemplos Aplicados por Tecnología

**JavaScript/TypeScript:**
```javascript
// Variable
let projectName = "MiApp";

// Función
function calculateTotal(items) { }

// Clase
class AppManager { }

// Constante
const API_TIMEOUT = 5000;

// Interfaz (TypeScript)
interface UserData { }
```

**Archivos y Estructura:**
```
src/
├── components/
│   ├── UserProfile.svelte
│   └── navigation-bar.js
├── utils/
│   └── data-validator.ts
├── config/
│   └── app-config.js
└── .env
```

---

**Reference:** This document was extracted from `/Users/juan/Sites/_Plantillas/monorepo/sitio-cms-auto/CLAUDE.md.backup`
