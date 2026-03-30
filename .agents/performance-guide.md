# Guía de Optimización y Rendimiento

> Documentación extraída de CLAUDE.md.backup
> Última actualización: 2025-11-15

## Principios de Performance

1. **Lazy loading**: Cargar código solo cuando se necesita
2. **Code splitting**: Dividir bundles por rutas o features
3. **Memoización**: Cache de cálculos costosos
4. **Debounce/Throttle**: Limitar eventos frecuentes
5. **Optimización de imágenes**: WebP, lazy loading, responsive images
6. **Minimizar re-renders**: React.memo, useMemo, useCallback

## Ejemplo de Optimización en React

```typescript
import { useMemo, useCallback, memo } from 'react';
import { debounce } from 'lodash';

// Componente memoizado para evitar re-renders innecesarios
const ExpensiveComponent = memo(({ data }: { data: DataType }) => {
  // Memoizar cálculos costosos
  const processedData = useMemo(() => {
    return heavyComputation(data);
  }, [data]);

  return <div>{processedData}</div>;
});

// Componente con búsqueda optimizada
function SearchComponent() {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);

  // Debounce para evitar búsquedas excesivas
  const debouncedSearch = useCallback(
    debounce(async (searchQuery: string) => {
      const data = await fetchResults(searchQuery);
      setResults(data);
    }, 300),
    []
  );

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setQuery(value);
    debouncedSearch(value);
  };

  return (
    <div>
      <input value={query} onChange={handleChange} />
      <ResultsList results={results} />
    </div>
  );
}
```

## Optimización de Bundles

```javascript
// vite.config.ts
import { defineConfig } from 'vite';

export default defineConfig({
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          'react-vendor': ['react', 'react-dom'],
          'ui-vendor': ['@radix-ui/react-dialog', '@radix-ui/react-dropdown-menu'],
          'utils-vendor': ['lodash', 'date-fns']
        }
      }
    },
    chunkSizeWarningLimit: 1000
  }
});
```

## Métricas de Performance

Monitorear y optimizar basándose en:

- **LCP (Largest Contentful Paint)**: < 2.5s
- **FID (First Input Delay)**: < 100ms
- **CLS (Cumulative Layout Shift)**: < 0.1
- **TTFB (Time to First Byte)**: < 800ms

---

**Referencia**: Este documento fue extraído de `/Users/juan/Sites/_Plantillas/monorepo/sitio-cms-auto/CLAUDE.md.backup`
