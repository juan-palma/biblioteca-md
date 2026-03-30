# Checklist de Seguridad y Mejores Prácticas

> Extraído de CLAUDE.md - Guía de seguridad y mejores prácticas para proyectos

---

## Mandatorios en TODO Proyecto

### 1. TypeScript
- **Uso obligatorio** en proyectos nuevos
- Strict mode activado: `"strict": true`
- No usar `any`, preferir `unknown` o tipos específicos

```typescript
// ❌ MAL
function processData(data: any) { }

// ✅ BIEN
function processData(data: unknown): ProcessedData {
  const validated = dataSchema.parse(data);
  return validated;
}
```

### 2. Validación con Zod
```typescript
import { z } from 'zod';

// Schema de validación para datos de usuario
const userSchema = z.object({
  email: z.string().email(),
  password: z.string().min(8).regex(/^(?=.*[A-Z])(?=.*[0-9])/),
  age: z.number().min(18).optional()
});

// Validar datos de entrada
function createUser(data: unknown) {
  const validated = userSchema.parse(data); // Lanza error si inválido
  // ... proceder con datos validados
}
```

### 3. Sanitización de Inputs
```javascript
import DOMPurify from 'dompurify';

// Sanitizar antes de renderizar HTML
function renderUserContent(htmlString) {
  const clean = DOMPurify.sanitize(htmlString, {
    ALLOWED_TAGS: ['b', 'i', 'em', 'strong', 'a'],
    ALLOWED_ATTR: ['href']
  });
  return clean;
}

// Escapar datos para SQL (usar ORM con prepared statements)
// Ejemplo con mejor práctica:
const result = await db.query(
  'SELECT * FROM users WHERE email = $1',
  [email] // Parámetro sanitizado automáticamente
);
```

### 4. Autenticación y Autorización
- **JWT** con expiración y refresh tokens
- **Bcrypt** o **Argon2** para hashear contraseñas (nunca almacenar en texto plano)
- **Rate limiting** en endpoints sensibles
- **HTTPS** obligatorio en producción
- **CORS** configurado restrictivamente

```typescript
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';

// Hashear contraseña antes de guardar
async function hashPassword(password: string): Promise<string> {
  const saltRounds = 12;
  return bcrypt.hash(password, saltRounds);
}

// Generar JWT con expiración
function generateToken(userId: string): string {
  return jwt.sign(
    { userId },
    process.env.JWT_SECRET!,
    { expiresIn: '1h' }
  );
}
```

### 5. Manejo de Errores
```typescript
// Clase de error personalizada
class ValidationError extends Error {
  constructor(message: string, public field: string) {
    super(message);
    this.name = 'ValidationError';
  }
}

class AuthenticationError extends Error {
  constructor(message: string = 'Authentication failed') {
    super(message);
    this.name = 'AuthenticationError';
  }
}

// Manejo centralizado
function handleError(error: unknown, res: Response) {
  if (error instanceof ValidationError) {
    return res.status(400).json({
      error: 'Validation Error',
      field: error.field,
      message: error.message
    });
  }

  if (error instanceof AuthenticationError) {
    return res.status(401).json({
      error: 'Authentication Failed',
      message: error.message
    });
  }

  // Error genérico - no exponer detalles internos
  console.error('Internal error:', error);
  return res.status(500).json({
    error: 'Internal Server Error',
    message: 'An unexpected error occurred'
  });
}
```

### 6. Variables de Entorno
```env
# .env.example - Plantilla versionada
DATABASE_URL=postgresql://user:password@localhost:5432/dbname
API_KEY=your_api_key_here
JWT_SECRET=your_secret_key_here
JWT_EXPIRES_IN=1h
NODE_ENV=development
PORT=3000
CORS_ORIGIN=http://localhost:3000
RATE_LIMIT_MAX=100
RATE_LIMIT_WINDOW=900000
```

```typescript
// config/env-validation.ts
import { z } from 'zod';

const envSchema = z.object({
  DATABASE_URL: z.string().url(),
  API_KEY: z.string().min(20),
  JWT_SECRET: z.string().min(32),
  NODE_ENV: z.enum(['development', 'production', 'test']),
  PORT: z.string().transform(Number).pipe(z.number().min(1000))
});

// Validar al inicio de la aplicación
export const env = envSchema.parse(process.env);
```

## Checklist de Seguridad Pre-Deploy

- [ ] Todas las entradas de usuario están validadas con Zod
- [ ] Contenido HTML está sanitizado con DOMPurify
- [ ] Contraseñas hasheadas con bcrypt/argon2
- [ ] JWT con expiración configurada
- [ ] Rate limiting activo en APIs
- [ ] CORS configurado restrictivamente
- [ ] HTTPS configurado
- [ ] Variables sensibles en `.env` (no en código)
- [ ] Logs no exponen información sensible
- [ ] Dependencias actualizadas y sin vulnerabilidades (`npm audit`)
- [ ] Headers de seguridad configurados (Helmet.js)
- [ ] CSP (Content Security Policy) configurado

---

**Referencia:** Este documento fue extraído de `/Users/juan/Sites/_Plantillas/monorepo/sitio-cms-auto/CLAUDE.md.backup`
