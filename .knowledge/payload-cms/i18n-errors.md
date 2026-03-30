# Errores Comunes con i18n en Payload CMS

**Fecha:** 2025-11-15
**Versión Payload:** 3.57.0
**Contexto:** FASE 2.1 - Implementación de product-menu feature

---

## Error 1: Extender traducciones base rompe propiedades internas

### Problema

Al intentar extender las traducciones base de Payload con spread operator y agregar propiedades custom:

```typescript
import { es as esTranslations } from '@payloadcms/translations/languages/es'

export const customTranslationsES = {
  ...esTranslations,
  custom: { ... },
  features: { ... }
}
```

**Error en runtime:**
```
TypeError: Cannot read properties of undefined (reading 'lexical')
TypeError: Cannot convert undefined or null to object
```

### Causa Raíz

Payload internamente necesita propiedades específicas que no se exponen en el objeto exportado:
- `dateFNSKey`
- `translations`
- Objetos anidados como `lexical.*`

Al usar spread operator, estas propiedades internas se pierden o sobrescriben incorrectamente.

### Solución ✅

**Opción 1 (Recomendada para proyectos simples):**
Usar las traducciones base directamente sin customizar:

```typescript
import { en } from '@payloadcms/translations/languages/en'
import { es } from '@payloadcms/translations/languages/es'

i18n: {
  fallbackLanguage: 'en',
  supportedLanguages: { en, es },
}
```

**Opción 2 (Para proyectos que requieren traducciones custom):**
Usar strings literales directamente en las definiciones de fields:

```typescript
// ❌ NO HACER
{
  name: 'groupName',
  label: ({ t }) => t('features:productMenu.fields.groupName') || 'Group Name'
}

// ✅ HACER
{
  name: 'groupName',
  label: 'Nombre del Grupo'  // String literal directo
}
```

### Lecciones Aprendidas

1. **No extender traducciones base de Payload** - El sistema es complejo e interno
2. **Strings literales son más simples** - Para labels estáticos, usar strings directos
3. **TypeScript puede engañar** - El build puede pasar pero runtime falla
4. **Probar dev server siempre** - No solo `pnpm run build`, también `pnpm run dev`

---

## Error 2: "key not found" warnings masivos

### Problema

Después de configurar i18n custom, la consola se llena de warnings:

```
key not found: features:productMenu.attributeGroups.plural
key not found: features:productMenu.collection.description
key not found: custom:system.products
...
```

### Causa Raíz

Las funciones de traducción `({ t }) => t('custom:key')` buscan keys que:
1. No existen en las traducciones base de Payload
2. No se agregaron correctamente al objeto de traducciones custom

### Solución ✅

Reemplazar TODAS las funciones `t()` con strings literales:

```typescript
// ❌ ANTES
{
  name: 'price',
  label: ({ t }) => t('features:productMenu.fields.price') || 'Price',
  admin: {
    description: ({ t }) => t('features:productMenu.help.priceHelp') || 'Base price'
  },
  validate: (value, { req, t }) => {
    if (!value) return t('features:productMenu.validation.priceRequired') || 'Required'
    return true
  }
}

// ✅ DESPUÉS
{
  name: 'price',
  label: 'Precio',
  admin: {
    description: 'Precio base del producto'
  },
  validate: (value) => {
    if (!value) return 'El precio es obligatorio'
    return true
  }
}
```

### Lecciones Aprendidas

1. **Simplicidad > Flexibilidad** - Para templates, español fijo es suficiente
2. **Remover parámetros no usados** - `{ req, t }` deben eliminarse si no se usan
3. **Búsqueda exhaustiva** - Asegurarse de actualizar TODAS las ocurrencias

---

## Error 3: TypeScript types para validate functions

### Problema

```
Type error: Parameter 'value' implicitly has an 'any' type.
```

### Causa Raíz

TypeScript strict mode requiere tipos explícitos, y Payload espera tipos específicos según el field:

```typescript
type TextFieldValidation = (value: string | null | undefined) => true | string
type NumberFieldValidation = (value: number | null | undefined) => true | string
```

### Solución ✅

Agregar tipos explícitos según el tipo de campo:

```typescript
// Text field
{
  name: 'name',
  type: 'text',
  validate: (value: string | null | undefined) => {
    if (!value) return 'El nombre es obligatorio'
    return true
  }
}

// Number field
{
  name: 'price',
  type: 'number',
  validate: (value: number | null | undefined) => {
    if (value !== null && value !== undefined && value < 0) {
      return 'El precio no puede ser negativo'
    }
    return true
  }
}

// Relationship/Upload field
{
  name: 'mainImage',
  type: 'upload',
  validate: (value: any) => {
    if (!value) return 'La imagen es obligatoria'
    return true
  }
}
```

### Lecciones Aprendidas

1. **Siempre verificar null y undefined** - `value !== null && value !== undefined` antes de comparaciones
2. **Tipos correctos por field type** - Text → string, Number → number, Relationship → any
3. **Union types** - Payload puede enviar null o undefined incluso en campos required

---

## Error 4: Function serialization error

### Problema

```
Error: Functions cannot be passed directly to Client Components unless you explicitly expose it by marking it with "use server"
{group: function group, ...}
```

### Causa Raíz

Al usar funciones para labels `({ t }) => t('key')`, estas funciones no pueden serializarse para enviarse al cliente en componentes React.

### Solución ✅

Usar solo strings literales para todos los labels, descriptions y mensajes de validación.

### Lecciones Aprendidas

1. **Server vs Client components** - Payload admin usa React Server Components
2. **Solo primitivos serializables** - Strings, numbers, booleans, objects planos
3. **No funciones inline** - Evitar funciones en labels, admin descriptions, etc.

---

## Checklist para evitar estos errores

Antes de crear una nueva collection con i18n:

- [ ] Usar traducciones base de Payload sin extender
- [ ] Escribir labels como strings literales
- [ ] Escribir descriptions como strings literales
- [ ] Escribir mensajes de validación como strings literales
- [ ] Agregar tipos explícitos a validate functions
- [ ] Verificar null/undefined en validaciones de números
- [ ] Remover parámetros no usados (req, t)
- [ ] Probar `pnpm run build` Y `pnpm run dev`
- [ ] Acceder al admin panel y verificar no hay warnings
- [ ] Verificar terminal después de login

---

## Recursos Adicionales

- [Payload i18n Official Docs](https://payloadcms.com/docs/configuration/i18n)
- Archivo: `payload-llms-full.txt` - Documentación oficial
- Conversación FASE 2.1 - Este proyecto

---

**Última actualización:** 2025-11-15
**Próxima revisión:** Cuando se implemente un nuevo feature con i18n
