# Integración Frontend-CMS: Patrones Comunes

**Fecha:** 2025-11-15
**Contexto:** FASE 2.1 - Problema de productos no apareciendo en frontend

---

## Error: Productos no se muestran en el frontend

### Problema

Después de crear la collection `product-menu` en el CMS y agregar productos, estos no aparecen en el frontend cuando se visita la página.

**Síntomas:**
- El CMS funciona correctamente
- Los productos existen en la base de datos
- El componente `MenuSection.astro` se renderiza pero sin productos
- No hay errores en consola

### Causa Raíz

El archivo `cmsCollections.ts` actúa como intermediario entre el frontend (Astro) y el backend (Payload CMS). Este archivo tiene un switch que maneja diferentes collections.

**Problema 1:** No existe un caso para `'product-menu'` en el switch
**Problema 2:** La validación inicial rechaza requests con `cat` vacío

```typescript
// ❌ CÓDIGO PROBLEMÁTICO
export const cmsCollections = {
  get: async function (collection = "", cat = '', reg = "es-MX") {
    if(collection === undefined || cat === ""){return;}  // ⚠️ Rechaza cat vacío
    if(cat === undefined || cat === ""){return;}          // ⚠️ Duplicado

    switch (collection) {
      case 'sliders':
        // ...código
        break;

      case 'menu':
        // ...código
        break;

      default:
        break;  // ⚠️ product-menu cae aquí y no hace nada
    }
  }
}
```

### Solución ✅

**Paso 1:** Corregir validación inicial para permitir `cat` vacío en collections que lo necesiten:

```typescript
export const cmsCollections = {
  get: async function (collection = "", cat = '', reg = "es-MX") {
    if(collection === undefined || collection === ""){return;}
    // Permitir cat vacío para algunas collections como product-menu
    if(cat === undefined) cat = '';
```

**Paso 2:** Agregar caso para `'product-menu'` en el switch:

```typescript
case 'product-menu':
  // Filtrar solo productos activos
  const productQuery: Where = {
    isActive: {
      equals: true
    }
  };

  // Si cat tiene valores, filtrar por categorías (implementación futura)
  if(cat && cat !== 'all'){
    const searchValues = cat.split(',').map(v => v.trim());
    // Aquí se agregaría filtro por categorías si se implementa
  }

  incomingArgs.where = productQuery;
  break;
```

### Código Completo Corregido

```typescript
import { getPayload } from 'payload';
import { config } from 'cms';
import type { PayloadRequest, Where } from 'payload';

export const cmsCollections = {
  get: async function (collection = "", cat = '', reg = "es-MX") {
    // Validar solo collection
    if(collection === undefined || collection === ""){return;}

    // Permitir cat vacío
    if(cat === undefined) cat = '';

    const clean = cat.replace(/\s+/g, '').toLowerCase();

    const incomingArgs = {
      collection: collection,
      depth: 2,
      limit: 0,
      pagination: false,
      sort: 'createdAt',
      locale: reg,
    }

    switch (collection) {
      case 'sliders':
        if(cat !== 'all'){
          const query: Where = {
            'settings.areas': {
              in: clean
            }
          };
          incomingArgs.where = query;
        }
        break;

      case 'menu':
        if(cat !== 'all'){
          const searchValues = cat.split(',').map(v => v.trim());
          const query: Where = {
            'settings.categories.category': {
              in: searchValues
            }
          };
          incomingArgs.where = query;
        }
        break;

      case 'product-menu':
        // Mostrar solo productos activos
        const productQuery: Where = {
          isActive: {
            equals: true
          }
        };

        // Filtro por categorías (futuro)
        if(cat && cat !== 'all'){
          const searchValues = cat.split(',').map(v => v.trim());
          // TODO: Implementar filtro por categorías
        }

        incomingArgs.where = productQuery;
        break;

      default:
        break;
    }

    const payload = await getPayload({ config });
    const result = await payload.find(incomingArgs);

    return result;
  }
}
```

### Cómo se usa desde el componente

```astro
---
// MenuSection.astro
import { cmsCollections } from "../../../actions/cmsCollections";

const { data } = Astro.props
const region = (Astro.currentLocale || "es-MX") as "es-MX";

// Obtener productos de la collection 'product-menu'
// - Si data?.areas está vacío: trae todos los productos activos
// - Si data?.areas tiene valores: filtra por esas categorías (futuro)
const products = await cmsCollections.get('product-menu', data?.areas, region);
---

<div>
  {products?.docs && products.docs.length > 0 && products.docs.map(product => (
    <div class="menuItem">
      <p>{product.name}</p>
      <p>${product.price}</p>
    </div>
  ))}
</div>
```

---

## Patrón General: Agregar nuevas collections al frontend

Cuando agregues una nueva collection en el CMS que necesite ser consultada desde el frontend:

### Checklist

1. **Crear/actualizar la collection en Payload CMS**
   - Definir fields
   - Configurar access control
   - Agregar a `collections` array en `payload.config.ts`

2. **Agregar caso en cmsCollections.ts**
   ```typescript
   case 'tu-nueva-collection':
     const query: Where = {
       isActive: { equals: true }  // o tu filtro necesario
     };

     if(cat && cat !== 'all'){
       // Lógica de filtrado si aplica
     }

     incomingArgs.where = query;
     break;
   ```

3. **Usar en componente Astro**
   ```astro
   const data = await cmsCollections.get('tu-nueva-collection', filterValue, region);
   ```

4. **Verificar tipos TypeScript**
   - Ejecutar `pnpm run payload generate:types` si es necesario
   - Verificar que los fields están disponibles en el type generado

5. **Probar**
   - Crear registros en el CMS
   - Verificar que aparecen en el frontend
   - Revisar terminal por errores

---

## Lecciones Aprendidas

### 1. El archivo cmsCollections.ts es un cuello de botella

**Bueno:**
- Centraliza la lógica de consultas
- Permite agregar filtros consistentes
- Facilita el manejo de locales

**Malo:**
- Requiere actualización manual para cada nueva collection
- Puede olvidarse fácilmente
- No da errores claros si falta un caso

**Mejora futura:** Considerar un sistema más automático que no requiera agregar casos manualmente.

### 2. Validaciones muy restrictivas causan problemas

La validación `if(cat === ""){return;}` era muy restrictiva. Algunas collections necesitan funcionar sin filtros.

**Mejor práctica:** Validar solo lo esencial y permitir valores vacíos cuando sea lógico.

### 3. Documentar el flujo de datos

```
PageHome Global (CMS)
    ↓
Hero.astro
    ↓
MenuSection.astro
    ↓
cmsCollections.get('product-menu')
    ↓
Payload CMS find()
    ↓
MongoDB
```

Entender este flujo ayuda a debuggear más rápido.

### 4. Filtro por isActive es crítico

Siempre filtrar por `isActive: true` para no mostrar productos/contenido inactivo.

### 5. El parámetro cat puede ser:
- `undefined` → valor por defecto `''`
- `''` (string vacío) → mostrar todo (sin filtro)
- `'all'` → mostrar todo explícitamente
- `'valor1,valor2'` → filtrar por esos valores

---

## Testing

Para verificar que la integración funciona:

```javascript
// En la consola del navegador
fetch('http://localhost:3001/api/product-menu?locale=es-MX')
  .then(r => r.json())
  .then(data => console.log(data));

// Debería devolver { docs: [...products], totalDocs: N }
```

O desde terminal:
```bash
curl http://localhost:3001/api/product-menu?locale=es-MX | jq .
```

---

## Recursos

- Archivo: `site/src/actions/cmsCollections.ts`
- Archivo: `site/src/_library/product-menu/components/MenuSection.astro`
- Docs Payload: https://payloadcms.com/docs/queries/overview

---

**Última actualización:** 2025-11-15
**Próxima revisión:** Cuando se agregue una nueva collection
