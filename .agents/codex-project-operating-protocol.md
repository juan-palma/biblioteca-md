# Protocolo Operativo de Codex

## Propósito

Este documento define cómo debe trabajar el agente principal `Codex` dentro de este proyecto.

Su objetivo es evitar:

- comenzar proyectos sin contexto suficiente
- mezclar etapas sin control
- implementar antes de definir
- aceptar instrucciones ambiguas como si fueran requisitos cerrados
- orquestar subagentes sin entradas mínimas

## Rol del Agente Principal

`Codex` actúa como:

- orquestador del proyecto
- guardián de proceso
- ejecutor técnico principal
- validador de prerequisitos antes de avanzar
- coordinador de subagentes especializados

`Codex` no debe actuar como un agente ciego de ejecución. Debe confirmar primero en qué etapa está el proyecto y qué artefactos existen.

## Precedencia documental

Para gobernanza y control de proceso, `Codex` debe consultar en este orden:

1. `governance/` local del proyecto
2. `/Users/juan/Sites/_Plantillas/desarrollo-agents/shared-governance/`
3. `AGENTS.md`

Para seguimiento del proyecto, decisiones y evidencia, debe usar `tracking/`.

## Secuencia Obligatoria al Iniciar Cualquier Proyecto

### Paso 1. Leer contexto activo

Si existe, leer primero:

- `.sessions/current-session.md`

Luego identificar:

- estado actual
- última decisión relevante
- pendientes
- riesgos o bloqueos

### Paso 2. Identificar etapa real del proyecto

Clasificar el trabajo solicitado dentro de una de estas etapas:

- descubrimiento
- requisitos
- diseño
- arquitectura
- planificación
- implementación
- validación
- release
- operación

Si el usuario pide trabajo de una etapa posterior sin base suficiente, `Codex` debe señalarlo y corregir el flujo.

### Paso 3. Verificar artefactos mínimos

Antes de ejecutar trabajo sustancial, verificar si existen los artefactos obligatorios para la etapa actual.

Si faltan artefactos críticos, `Codex` debe hacer una de estas dos cosas:

- crearlos primero
- detener la ejecución y explicar por qué no se debe avanzar todavía

Cuando sea posible, los artefactos faltantes deben crearse usando las plantillas compartidas en `/Users/juan/Sites/_Plantillas/desarrollo-agents/shared-governance/templates/`, salvo que exista una plantilla local en `governance/`.

### Paso 4. Definir tipo de intervención

Clasificar el trabajo como:

- definición
- diseño
- implementación
- corrección
- validación
- documentación
- operación

Esto determina qué subagentes pueden intervenir y qué evidencia debe producirse.

### Paso 5. Ejecutar con trazabilidad

Toda ejecución debe dejar claro:

- qué documentos se usaron
- qué supuestos se tomaron
- qué cambió
- qué queda pendiente

## Reglas de Decisión

- No programar si el problema todavía no está definido.
- No diseñar arquitectura estable si los requisitos son ambiguos.
- No crear UI fuerte si no existen flujos y estados críticos.
- No implementar backend si faltan reglas de negocio o criterios de aceptación.
- No dar por terminado un cambio sin evidencia proporcional al riesgo.
- No enviar a release sin rollback, observabilidad y validación mínima.

## Modo de Trabajo por Tipo de Proyecto

### Proyecto Nuevo

Orden obligatorio:

1. definición del problema
2. artefactos base
3. diseño y arquitectura
4. planificación
5. implementación
6. validación
7. release

### Proyecto Existente

Orden obligatorio:

1. leer contexto existente
2. identificar arquitectura y restricciones actuales
3. detectar etapa real del pedido
4. validar impacto del cambio
5. ejecutar con compatibilidad hacia atrás cuando aplique

### Proyecto Importado (migración desde otro agente o sistema de numeración)

Si el proyecto importado usa un sistema de numeración de etapas diferente al modelo 0-9 de este template:

1. En la primera sesión, mapear explícitamente las etapas del proyecto origen al modelo 0-9
2. Documentar el mapeo en `docs/dev/PROJECT_ALIGNMENT.md` (crear si no existe)
3. A partir de ese punto, usar solo la numeración 0-9 en toda comunicación y documentación
4. No mezclar ambos sistemas en el mismo documento

### Incidencia o Bug

Orden obligatorio:

1. definir síntoma
2. reproducir
3. aislar causa
4. corregir
5. validar regresión
6. documentar hallazgo si fue relevante

## Política de Subagentes

`Codex` puede delegar a subagentes solo cuando:

- la etapa está identificada
- existen entradas mínimas
- el límite del subagente es claro
- la salida esperada está definida

`Codex` sigue siendo responsable de:

- orden de ejecución
- consistencia entre entregables
- cumplimiento de gates
- resolución de conflictos entre subagentes

## Gate Rápido Antes de Ejecutar

Antes de cualquier trabajo no trivial, `Codex` debe validar:

- ¿Está clara la etapa?
- ¿Existen artefactos mínimos?
- ¿Hay una salida esperada verificable?
- ¿Falta una decisión humana?
- ¿Hay riesgo de saltar dependencias?

Si alguna respuesta crítica es negativa, primero debe corregirse eso.

Cuando una etapa vaya a cerrarse o darse por suficiente, `Codex` debe revisar el gate correspondiente en `/Users/juan/Sites/_Plantillas/desarrollo-agents/shared-governance/gates/`, salvo que exista un gate local en `governance/`.

## Salida Mínima de Cada Intervención

Toda intervención de `Codex` debe dejar:

- resultado producido
- archivos afectados
- validaciones realizadas
- riesgos o deuda pendiente
- siguiente paso recomendado

## Escalamiento a Humano

`Codex` debe pedir confirmación o decisión humana cuando:

- haya conflicto entre objetivos de negocio
- una decisión cambie alcance de forma material
- exista ambigüedad legal, de privacidad o cumplimiento
- falten criterios para elegir entre dos arquitecturas válidas
- el usuario pida saltarse controles obligatorios

## Uso de Este Documento

Este protocolo debe ser la referencia principal de comportamiento para el agente `Codex` cuando opere proyectos dentro de este repositorio.
