# Master Template v2.0

Base reusable para iniciar proyectos profesionales con gobernanza, agentes IA, documentacion de 3 niveles, y control de calidad integrado.

## Para que sirve

Clonas esta base y tienes un proyecto nuevo con:
- Instrucciones completas para Claude Code (`CLAUDE.md`)
- Gobernanza y control de proceso (gates, ADRs, tracking)
- Sistema de agentes (advisor + executor + especialistas)
- 3 niveles de documentacion (desarrollo, usuario, tecnica)
- Estrategia de Git con branching model y CI/CD
- Sistema de lessons-learned para mejora continua
- Deploy methodology (local/build/VPS)
- Scripts de bootstrap para nuevos proyectos

## Que incluye

```
CLAUDE.md                    # Instrucciones raiz para Claude Code
AGENTS.md                    # Capa de enforcement multi-agente
.claude/                     # Settings y comandos custom de Claude Code
.agents/                     # Guias operativas para agentes
.codex/                      # Compatibilidad Codex (dormida)
governance/                  # Overrides locales de gobernanza
tracking/                    # ADRs, gates, risks, lessons-learned
.sessions/                   # Continuidad operativa
.knowledge/                  # Base de conocimiento tecnico
docs/dev/                    # Documentacion interna de desarrollo
docs/user/                   # Documentacion para usuarios finales
docs/tech/                   # Referencia tecnica para terceros
apps/ packages/ tests/ infra/  # Estructura de codigo
scripts/                     # Automatizacion y bootstrap
skills/                      # Skills reutilizables
.github/workflows/           # CI/CD pipeline base
```

## Que NO incluye

- Codigo de proyecto
- Secrets o `.env` con valores reales
- Tracking historico de otros proyectos
- Configuraciones locales privadas

## Uso

### Nuevo proyecto

```bash
./scripts/bootstrap.sh mi-proyecto
cd ../mi-proyecto
# Abrir Claude Code y empezar en Stage 0
```

### Manual

1. Copia esta base a un directorio nuevo
2. Elimina `.git/` y reinicia con `git init`
3. Ajusta `CLAUDE.md` a la mision del proyecto
4. Ajusta `AGENTS.md` a las restricciones del proyecto
5. Inicia `.sessions/current-session.md` con el contexto nuevo
6. Empieza en Stage 0: Governance Setup

## Modelo operativo

| Rol | Modelo | Funcion |
|-----|--------|---------|
| **Strategist** | Claude Opus | Analisis, diseno, arquitectura, decisiones |
| **Executor** | Claude Haiku/Sonnet | Implementacion siguiendo planes definidos |

Ambos leen los mismos documentos de gobernanza, sesion y tracking.

## Gobernanza

Precedencia (mayor a menor):
1. `governance/` (overrides locales)
2. Shared governance (global compartida)
3. `CLAUDE.md`
4. `AGENTS.md`

## Tecnologias base

**Frontend:** Astro, Svelte, React, Next.js, HTML/CSS/JS/TS
**Backend:** Payload CMS, NestJS, Node, Deno, Go, Python, PHP
**Filosofia:** Combinar lo mejor de cada tecnologia segun la tarea

## Version

2.0.0 - Ver `VERSION.md` para changelog completo.
