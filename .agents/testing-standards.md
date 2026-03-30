# Estándares de Testing y TDD

> **Fecha de creación:** 2025-11-15
> **Fuente:** Extraído de CLAUDE.md.backup

## Filosofía de Testing

Adoptamos **TDD (Test-Driven Development)** como práctica estándar:

1. **Red**: Escribir el test primero (falla)
2. **Green**: Escribir el código mínimo para pasar el test
3. **Refactor**: Mejorar el código manteniendo los tests pasando

## Estrategia de Testing

- **Unitarios**: Funciones puras y utilidades (**obligatorio >80% coverage**)
- **Integración**: Flujos completos con múltiples módulos (**>70% coverage**)
- **E2E**: Casos de usuario críticos (login, checkout, etc.)

## Pirámide de Testing

```
        /\
       /  \      E2E (pocos, lentos, frágiles)
      /----\
     /      \    Integration (medianos)
    /--------\
   /          \  Unit (muchos, rápidos, confiables)
  /____________\
```

## Herramientas Recomendadas

- **Vitest** o **Jest**: Tests unitarios y de integración
- **Playwright** o **Cypress**: Tests E2E
- **Testing Library**: Tests de componentes UI

## Estructura de Tests

```
tests/
├── unit/
│   ├── utils/
│   │   └── validator.test.ts
│   └── services/
│       └── auth-service.test.ts
├── integration/
│   ├── api/
│   │   └── user-endpoints.test.ts
│   └── workflows/
│       └── registration-flow.test.ts
└── e2e/
    ├── login.spec.ts
    └── checkout.spec.ts
```

## Ejemplo de Tests con Vitest

```typescript
// tests/unit/utils/validator.test.ts
import { describe, it, expect, beforeEach } from 'vitest';
import { validateEmail, validatePassword } from '@/utils/validator';

describe('validateEmail', () => {
  it('acepta emails válidos', () => {
    expect(validateEmail('user@example.com')).toBe(true);
    expect(validateEmail('test.user+tag@domain.co.uk')).toBe(true);
  });

  it('rechaza emails inválidos', () => {
    expect(validateEmail('invalid.email')).toBe(false);
    expect(validateEmail('@example.com')).toBe(false);
    expect(validateEmail('user@')).toBe(false);
  });

  it('maneja casos edge', () => {
    expect(validateEmail('')).toBe(false);
    expect(validateEmail('   ')).toBe(false);
    expect(validateEmail(null)).toBe(false);
  });
});

describe('validatePassword', () => {
  it('acepta contraseñas seguras', () => {
    expect(validatePassword('SecurePass123!')).toBe(true);
  });

  it('rechaza contraseñas débiles', () => {
    expect(validatePassword('123456')).toBe(false); // muy corta
    expect(validatePassword('password')).toBe(false); // sin números
    expect(validatePassword('12345678')).toBe(false); // sin letras
  });

  it('requiere mínimo 8 caracteres', () => {
    expect(validatePassword('Pass1!')).toBe(false);
    expect(validatePassword('Pass123!')).toBe(true);
  });
});
```

## Test de Integración

```typescript
// tests/integration/api/auth.test.ts
import { describe, it, expect, beforeAll, afterAll } from 'vitest';
import request from 'supertest';
import { app } from '@/app';
import { setupTestDatabase, cleanupTestDatabase } from '@/tests/helpers';

describe('Auth API', () => {
  beforeAll(async () => {
    await setupTestDatabase();
  });

  afterAll(async () => {
    await cleanupTestDatabase();
  });

  describe('POST /api/auth/register', () => {
    it('registra un nuevo usuario exitosamente', async () => {
      const response = await request(app)
        .post('/api/auth/register')
        .send({
          email: 'test@example.com',
          password: 'SecurePass123!',
          name: 'Test User'
        });

      expect(response.status).toBe(201);
      expect(response.body).toHaveProperty('user');
      expect(response.body).toHaveProperty('token');
      expect(response.body.user.email).toBe('test@example.com');
    });

    it('rechaza email duplicado', async () => {
      // Primer registro
      await request(app)
        .post('/api/auth/register')
        .send({
          email: 'duplicate@example.com',
          password: 'SecurePass123!',
          name: 'User One'
        });

      // Segundo registro con mismo email
      const response = await request(app)
        .post('/api/auth/register')
        .send({
          email: 'duplicate@example.com',
          password: 'DifferentPass123!',
          name: 'User Two'
        });

      expect(response.status).toBe(409);
      expect(response.body.error).toContain('email already exists');
    });

    it('valida formato de email', async () => {
      const response = await request(app)
        .post('/api/auth/register')
        .send({
          email: 'invalid-email',
          password: 'SecurePass123!',
          name: 'Test User'
        });

      expect(response.status).toBe(400);
      expect(response.body.error).toContain('Invalid email');
    });
  });
});
```

## Coverage Mínimo Requerido

```json
// package.json
{
  "scripts": {
    "test": "vitest",
    "test:ui": "vitest --ui",
    "test:coverage": "vitest --coverage"
  },
  "vitest": {
    "coverage": {
      "provider": "v8",
      "reporter": ["text", "json", "html"],
      "thresholds": {
        "lines": 80,
        "functions": 80,
        "branches": 75,
        "statements": 80
      }
    }
  }
}
```

## Buenas Prácticas de Testing

1. **Tests descriptivos**: Nombres que expliquen qué y por qué
2. **Arrange-Act-Assert**: Estructura clara en cada test
3. **Tests independientes**: No depender de orden de ejecución
4. **Mock apropiado**: Solo mockear dependencias externas
5. **Tests rápidos**: Unitarios <100ms, integración <1s

```typescript
// ✅ BIEN - Test descriptivo y estructurado
it('rechaza login con contraseña incorrecta después de 5 intentos', async () => {
  // Arrange
  const email = 'user@example.com';
  const wrongPassword = 'WrongPass123!';

  // Act - 5 intentos fallidos
  for (let i = 0; i < 5; i++) {
    await attemptLogin(email, wrongPassword);
  }

  // Assert - 6to intento bloqueado
  const result = await attemptLogin(email, wrongPassword);
  expect(result.blocked).toBe(true);
  expect(result.message).toContain('Account temporarily locked');
});

// ❌ MAL - Test poco claro
it('works', async () => {
  const r = await login('a@b.com', '123');
  expect(r).toBeTruthy();
});
```

---

**Referencia:** Este documento fue extraído de la guía de desarrollo principal para mantener los estándares de testing centralizados y fácilmente actualizables.
