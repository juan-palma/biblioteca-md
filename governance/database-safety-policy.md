# Database Safety Policy
# Version: 1.0.0 — 2026-03-28

> **LOS DATOS SON SAGRADOS.**
> Ningún agente de IA, proceso automatizado, o acción de desarrollo puede modificar, borrar, o migrar datos sin haber cumplido todos los controles de esta política.

---

## Principio fundamental

La base de datos contiene información real de usuarios, tenants, leads, conversaciones, y configuraciones de negocio. Esta información puede ser irreemplazable. El costo de perderla supera con creces el costo de cualquier precaución.

**Regla de oro:** Antes de tocar cualquier dato → respaldo. Siempre.

---

## Clasificación de operaciones

### Nivel 0 — Lectura (libre)
- `SELECT`, `GET`, lecturas de estado, health checks
- Sin restricción adicional

### Nivel 1 — Escritura controlada (requiere contexto claro)
- `INSERT` de nuevos registros (registros de usuario, leads, instalaciones)
- `UPDATE` de campos no críticos (businessContext, guideConfig, labels)
- **Requiere:** entender qué se escribe y por qué

### Nivel 2 — Escritura crítica (requiere confirmación explícita del usuario)
- `UPDATE` de credenciales, tokens, o configuración de seguridad
- `DELETE` de cualquier registro individual
- Cambios en relaciones de tenant/membership
- **Requiere:** confirmar con el usuario antes de ejecutar

### Nivel 3 — Operación destructiva (BLOQUEADA por defecto)
- `DROP TABLE`, `TRUNCATE`, borrado masivo
- `prisma migrate reset` o cualquier reset de DB
- Borrar volúmenes Docker con datos persistentes
- **Requiere:** aprobación explícita del usuario + respaldo verificado + advertencia documentada

---

## Reglas obligatorias para agentes de IA

### Nunca sin permiso:
1. **No ejecutar `prisma migrate reset`** — destruye todos los datos
2. **No ejecutar `docker compose down -v`** — destruye volúmenes con datos
3. **No borrar registros** de tenant, user, lead, o instalación sin confirmación
4. **No limpiar tablas** para "empezar desde cero" sin respaldo verificado

### Siempre advertir:
- Si una migración puede ser destructiva (alterar o eliminar columnas con datos)
- Si se detecta un volumen existente que podría contener datos reales
- Si se va a ejecutar cualquier operación de Nivel 2 o 3

### Proponer alternativas primero:
- En lugar de borrar: archivar, desactivar, o marcar como inactivo
- En lugar de reset: migration incremental con preservación de datos
- En lugar de drop: renombrar columna o agregar columna nueva con migración segura

---

## Política de respaldos

### Local
| Base | Frecuencia | Método |
|------|-----------|--------|
| DB local (desarrollo) | Antes de cualquier Nivel 2/3 | `pg_dump` o snapshot de volumen |
| DB remota (producción) | Antes de cualquier deploy con migraciones | `pg_dump` vía SSH + copia local |

### Remoto
- El VPS debe tener un respaldo de la DB de producción accesible fuera del servidor (en local del desarrollador)
- Ese respaldo debe mantenerse sincronizado antes de cada ciclo de deploy

### Comandos de respaldo

**DB local:**
```bash
docker compose exec postgres pg_dump -U <user> <db_name> > backups/local-$(date +%Y%m%d-%H%M%S).sql
```

**DB remota (vía SSH):**
```bash
ssh -o RemoteCommand=none deploy "docker exec ale-claude-postgres pg_dump -U <user> <db_name>" > backups/remote-$(date +%Y%m%d-%H%M%S).sql
```

Los respaldos deben vivir en `backups/` (directorio en `.gitignore`) y en almacenamiento externo (local del desarrollador).

---

## Protocolo de migración segura

Antes de cualquier `prisma migrate deploy` en producción:

1. **Leer la migración** — entender qué SQL ejecutará
2. **Clasificar la operación** — ¿es Nivel 1, 2, o 3?
3. **Si Nivel 2/3:** respaldar la DB antes de ejecutar
4. **Comunicar al usuario** — qué cambiará y qué datos podrían verse afectados
5. **Esperar confirmación** — no ejecutar automáticamente
6. **Ejecutar** — con monitoreo de logs
7. **Verificar** — health check y lectura de datos afectados post-migración

---

## Importación de datos entre entornos

Cuando se crea un entorno nuevo (ejemplo: nuevo agente, nueva instancia de deploy):

- **Proponer siempre** la opción de importar datos existentes del entorno anterior
- **Nunca asumir** que "empezar en blanco" está bien sin confirmación
- Comandos de migración entre entornos:

```bash
# Exportar desde entorno origen
docker exec <origen-postgres> pg_dump -U <user> <db> > migration-export.sql

# Importar en entorno destino
docker exec -i <destino-postgres> psql -U <user> <db> < migration-export.sql
```

---

## Responsabilidad del agente

Si un agente de IA elimina o corrompe datos sin haber seguido este protocolo, la sesión debe:

1. Detener toda operación inmediatamente
2. Reportar al usuario qué ocurrió exactamente
3. Intentar restaurar desde el último respaldo disponible
4. Documentar el incidente en `tracking/lessons-learned/`
5. Proponer qué regla/control adicional habría prevenido el incidente

---

## Notas de contexto

**2026-03-28:** Política creada después de detectar que un tenant registrado en entorno local fue borrado sin registro explícito de la operación. Aunque no había datos reales de producción, el incidente evidenció ausencia de salvaguardas formales para operaciones con datos.
