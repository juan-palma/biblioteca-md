# 04 - Use Cases

## Use Cases

### UC-01: Explorar temas principales

**Actor:** lector
**Preconditions:** existe contenido válido publicado en la biblioteca
**Trigger:** el usuario entra a la biblioteca

**Main Flow:**
1. El sistema carga la vista principal de biblioteca.
2. El sistema lista los temas principales detectados desde la estructura de contenido.
3. El usuario identifica un tema de interés.
4. El usuario selecciona un tema.

**Alternative Flows:**
- Si existe descripción o resumen del tema: el sistema lo muestra en la lista o landing del tema.

**Error Flows:**
- Si no existen temas publicados: el sistema muestra un estado vacío claro.

**Postconditions:** el usuario llega a una vista temática con contexto del tema seleccionado
**Acceptance Criteria:** un tema nuevo aparece automáticamente en la navegación principal si cumple el contrato de contenido

### UC-02: Navegar documentos dentro de un tema

**Actor:** lector
**Preconditions:** el tema seleccionado tiene índice y documentos asociados
**Trigger:** el usuario abre una vista de tema

**Main Flow:**
1. El sistema muestra la introducción del tema.
2. El sistema construye el menú lateral izquierdo con documentos relacionados.
3. El usuario selecciona un documento específico.
4. El sistema navega a la vista de documento manteniendo el contexto del tema.

**Alternative Flows:**
- Si el tema tiene subsecciones futuras: el sistema podrá agrupar documentos por jerarquía sin romper la navegación base.

**Error Flows:**
- Si el tema no tiene documentos hijos válidos: el sistema muestra un estado explícito de tema sin documentos.

**Postconditions:** el usuario abre el documento dentro del contexto temático correcto
**Acceptance Criteria:** la navegación izquierda refleja el tema actual y su lista de documentos sin configuración hardcodeada

### UC-03: Leer un documento largo con comodidad

**Actor:** lector
**Preconditions:** existe un documento válido renderizable
**Trigger:** el usuario abre un documento

**Main Flow:**
1. El sistema renderiza el contenido principal del documento.
2. El sistema presenta una maquetación orientada a lectura.
3. El sistema conserva visible la navegación contextual relevante.
4. El usuario puede leer el contenido completo sin perder orientación.

**Alternative Flows:**
- Si el documento incluye bloques enriquecidos permitidos: el sistema los renderiza dentro del flujo de lectura.

**Error Flows:**
- Si el documento tiene metadatos inválidos o no puede renderizarse: el sistema muestra un estado de error claro.

**Postconditions:** el usuario consume el contenido con contexto y legibilidad
**Acceptance Criteria:** la vista de documento integra contenido, navegación lateral y jerarquía visual coherente

### UC-04: Navegar por títulos y subtítulos del documento

**Actor:** lector
**Preconditions:** el documento tiene headings detectables
**Trigger:** el usuario observa o interactúa con la tabla de contenidos

**Main Flow:**
1. El sistema extrae headings del documento actual.
2. El sistema construye una tabla de contenidos en la columna derecha.
3. El usuario hace clic en un título o subtítulo.
4. El sistema desplaza el viewport al heading correspondiente.
5. Mientras el usuario hace scroll, el sistema resalta la sección activa.

**Alternative Flows:**
- Si el documento tiene pocos headings: la tabla de contenidos se muestra simplificada.

**Error Flows:**
- Si el documento no tiene headings suficientes: el sistema oculta o sustituye la tabla de contenidos con un estado neutro.

**Postconditions:** el usuario puede moverse rápidamente por secciones del documento
**Acceptance Criteria:** la tabla de contenidos enlaza con anchors válidos y refleja la posición de lectura

### UC-05: Publicar un nuevo documento sin tocar código estructural

**Actor:** mantenedor de contenido
**Preconditions:** existe una convención de carpetas y frontmatter válida
**Trigger:** el mantenedor agrega un nuevo archivo `.md` o `.mdx`

**Main Flow:**
1. El mantenedor coloca el archivo en la carpeta correspondiente.
2. El sistema lo detecta en build.
3. El documento se incorpora a la navegación del tema.
4. El documento puede abrirse y renderizarse.

**Alternative Flows:**
- Si el documento usa MDX con componentes aprobados: el sistema los resuelve con el registro permitido.

**Error Flows:**
- Si falta frontmatter obligatorio: el build o validación debe señalar el problema.

**Postconditions:** el nuevo contenido queda disponible sin necesidad de crear nuevas rutas temáticas manuales
**Acceptance Criteria:** agregar un documento o tema nuevo no requiere duplicar páginas ni colecciones por carpeta

### UC-06: Incluir una demo o componente vivo dentro de un documento MDX

**Actor:** mantenedor técnico
**Preconditions:** existe una estrategia aprobada para componentes MDX
**Trigger:** el mantenedor crea o actualiza un documento `.mdx`

**Main Flow:**
1. El mantenedor referencia un componente permitido.
2. El sistema lo resuelve en render.
3. El componente aparece embebido en el documento.
4. El lector puede observar o interactuar con la demo según lo permitido.

**Alternative Flows:**
- Si la demo requiere datos mock o configuración aislada: el sistema usa una convención definida para demos.

**Error Flows:**
- Si se intenta usar un componente no registrado o no permitido: el sistema falla de forma controlada en validación o build.

**Postconditions:** el documento puede combinar explicación y demostración
**Acceptance Criteria:** la arquitectura define un camino explícito y controlado para demos MDX sin improvisación por documento
