---
title: "Usuario para SSH en VPS"
date: 2025-07-07
image:
    url: 'https://docs.astro.build/assets/full-logo-light.png'
    alt: 'El logotipo completo de Astro.'
summary: "Alta de un nuevo usuario en el VPS y acceso SSH sin contraseña"
author: 'Juan Palma'
tags: ['create user', 'vps', 'ssh', 'terminal']
status: 'publicado'
---

# Guía práctica y de estudio: Alta de un nuevo usuario en el VPS y acceso SSH sin contraseña

> **Propósito**\
> Consolidar en un único documento todo el proceso (paso a paso, explicación, errores y soluciones) para crear un usuario en el VPS y permitirle conectarse vía SSH sin contraseña.\
> Úsala como *cheat‑sheet* para hacerlo rápido y como guía de estudio para repasar conceptos.

---

## Resumen express, pasos detallados más adelante

1. **En el VPS (login como root o sudo)**

	```bash
	adduser USUARIO
	groupadd GRUPO
	usermod -aG GRUPO USUARIO
	usermod -aG docker USUARIO
	chown -R :GRUPO RUTA_SERVIDOR
	chmod 775 RUTA_SERVIDOR
	usermod -g GRUPO USUARIO
	chmod g+s RUTA_SERVIDOR

	#Generar llaves (pública/privada)

	su - USUARIO

	# para Mac y Linux:
	ssh-keygen -t ed25519 -f ~/.ssh/id_ed25519_USUARIO -C "dominio.com-USUARIO"

	# para Windows:
	ssh-keygen -t rsa -b 4096 -m PEM -f ~/.ssh/id_rsa_USUARIO -C "dominio.com-USUARIO"

	cat ~/.ssh/id_ed25519_USUARIO.pub >> ~/.ssh/authorized_keys
	chmod 700 ~/.ssh
	chmod 600 ~/.ssh/authorized_keys

	cat ~/.ssh/id_ed25519_deploy
	#Copiar y guardar la llave privada.
	```

<div class="space3"></div>

2. **En TU máquina local**

	*En Mac:*
	
	```bash
	nano ~/.ssh/USUARIO_SERVER
	chmod 600 ~/.ssh/USUARIO_SERVER
	```
	Es todo, puede probar en su mac ejecutando:<br/>
	`ssh -i ~/.ssh/USUARIO_SERVER USUARIO_SERVER@NOMBRE_O_IP_SERVIDOR`

	Crear Alias:

	```bash
	nano ~/.ssh/config

	#pegar dentro del documento:
	Host TU_ALIAS
		HostName NOMBRE_O_IP_SERVIDOR
		User USUARIO_SERVER
		IdentityFile ~/.ssh/USUARIO_SERVER
		Port 22
		ServerAliveInterval 60
		RemoteCommand cd RUTA_SERVIDOR && exec $SHELL
		RequestTTY yes
	```
	Probar con:
	```bash
	ssh TU_ALIAS
	````

	<div class="space3"></div>

	*En Windows:*
	
	- Crear carpeta `.ssh` dentro de tu carpeta de usuariuo en `C:\<USUARIO>`
	- Crear archivo sin extension llamado `USUARIO_SERVER`, Pegar la Llave Privada.
	- Dar permisos de Solo Lectura y Escritura, eliminar todos los demas usuario o grupos.

	Es todo, puede probar en su mac ejecutando:<br/>
	`ssh -i ~/.ssh/USUARIO_SERVER USUARIO_SERVER@NOMBRE_O_IP_SERVIDOR`
	
	Crear Alias:
	- Crear archivo sin extension llamado `config` y pegar dentro lo siguiente:

	```bash
	Host TU_ALIAS
	HostName NOMBRE_O_IP_SERVIDOR
	User USUARIO_SERVER
	IdentityFile ~/.ssh/USUARIO_SERVER
	Port 22
	ServerAliveInterval 60
	RemoteCommand cd RUTA_SERVIDOR && /bin/bash -i
	RequestTTY yes
	```

	Probar con:
	```bash
	ssh TU_ALIAS
	````

<div class="space5"></div>

## Explicación paso a paso
---
> ⚠️ Durante esta guía habran comentario en los códigos a ejecutar para hacer más fácil la comprensión.<br>
> **¡NO copie los comenarios**, *solo copie el código a su terminal*!
---

### 1. Creación del usuario que se llamará "deploy_user"

> Durante toda esta guia recuerde que estaremos usando el nomnre de usuario `deploy_user` nuestro usuario lo ocuparemos para hacer despliegues de proyectos en nuestro servidor por eso el nombre de `deploy`, pero no olvide debe remplazar el nombre por el que usted eliga para su suario durante todos los codigos de esta guía.

> ⚠️ **Antes de comenzar, inicia sesión como root (administrador)**
> vía SSH (terminal) en tu servidor o sistema.

- `adduser` crea el home, asigna shell y contraseña.

> **¡ATENCIÓN!**\
> El comando te solicitará varias cosas, ten a la mano o toma en cuenta lo siguiente:
> - Contraseña para el usuario (escríbela en un lugar seguro y cópiala y pégala en la terminal. No se verá en pantalla pero el comando la recibirá).
> - Nombre completo que desees registrar para el usuario.
> - Puedes dejar vacíos y solo presionar Enter en los siguientes pasos:\
	- Room Number []: \
	- Work Phone []: \
	- Home Phone []: \
	- Other []: \
> Por último, confirma que la información es correcta escribiendo "Y" + presiona la tecla Enter

- Con lo anterior en cuenta, ejecuta el comando:

```bash
adduser deploy_user # <- el comando + nombre de usuario a crear
```

Puedes verificar que tu usuario fue creado con éxito ejecutando lo siguiente:

```bash
id deploy_user # <- el comando + nombre de usuario

# deberás ver algo como esto:
uid=1002(deploy_user) gid=1011(deploy_user) groups=1011(deploy_user)
# ¡Bien, paso 1 completado con éxito!
```

> 🚀 **Nota:**
> "adduser" es la forma más fácil y segura de crear usuarios en Linux, ya que:
>
> - Crea el usuario y asigna contraseña (/etc/passwd y /etc/shadow).
> - Crea el directorio home (/home/nuevo_usuario).
> - Configura valores por defecto correctamente (.bashrc, .profile).

<div class="space5"></div>

### 2. Preparando el grupo para el usuario

> ⚠️ **En esta sección usaremos el comando `usermod` con las banderas -a y -G.**
> Lee lo siguiente antes de continuar:

> - "usermod -aG 'GRUPO' 'USUARIO'"\
> **Propósito:** Agrega al usuario el/los grupo(s) (sin afectar otros grupos a los que pertenezca).\
> **Desglose:**
> - `usermod`: Comando para modificar un usuario existente.
> - `-aG`:
>   - `-a` (append): Mantiene los grupos actuales del usuario (evita que se eliminen otros grupos).
>   - `-G` (groups): Especifica el grupo a añadir (docker en este caso).
> - `GRUPO`: Nombre del grupo al que se agrega el usuario.
> - `USUARIO`: Usuario afectado.
> 
> **¿Qué pasa si no se usa -a?**\
> El usuario perdería todos sus grupos secundarios y solo quedaría en docker.

<div class="space1"></div>

#### Opción A: ¡Usar el grupo de la carpeta actual!
<pre># Otros usuarios podrían tener acceso con este metodo.</pre>

- Asegúrate de que la carpeta de proyectos que usará el usuario exista.
- Si no existe, puedes crearla con `mkdir -p /var/www/vhosts/nombre_dominio_o_proyecto`
- Lo ideal es primero revisar qué grupo ya está asignado a la carpeta, para asignar el mismo grupo al usuario. Para hacer eso, ejecuta el siguiente comando:

```bash
ls -ld /var/www/proyecto
# si te encuentras sobre la carpeta puedes ejecutarlo así
ls -ld

# Deberás ver algo como esto:
drwxrwsr-x 38 root psaserv 4096 Jul  1 05:43 ./
# en este ejemplo "psaserv" es el grupo, lo anterior a él es el usuario propietario
# lo primero son los permisos de esa carpeta (para esta carpeta es 775)

# Con el nombre del grupo al que deseamos unir el usuario, ejecuta lo siguiente:
usermod -aG psaserv deploy_user # agregamos el usuario al grupo
```

> ⚠️ **Ten en cuenta que la Opción A** te permite unir al usuario con el grupo actual de una carpeta, pero si el mismo grupo se encuentra en otras carpetas o proyectos donde el usuario no debería tener acceso el usuario podar manipular otros proyectos y a su vez, otros usuarios que tambien esten en ese grupo podran ver y modificar tus proyectos. **¡NO elijas este método!**

<div class="space1"></div>

#### Opción B *(ideal)*: ¡Crear un grupo para el usuario y con permisos solo para sus proyectos!

##### B.1: Crear grupo y asignarlo al usuario:

- Vamos a crear un nuevo grupo y asignarlo al usuario:

```bash
# ejecuta el comando y enseguida el nombre del grupo a crear:
groupadd nombre_grupo

# asignarlo al usuario:
usermod -aG nombre_grupo deploy_user # deploy_user es nuestro usuario
```

- Puedes verificar que el usuario ya tiene el grupo en su lista ejecutando:

```bash
groups deploy_user # <- el comando + nombre de usuario

# deberás ver algo como esto:
deploy_user : deploy_user nombre_grupo # <- nuevo grupo agregado

# bien hecho, tenemos un grupo y a nuestro usuario dentro de él.
```

- Como extra, agreguemos a nuestro usuario al grupo `docker`, ejecuta lo siguiente:

```bash
usermod -aG docker deploy_user
# Esto le dará acceso a poder trabajar con contenedores docker.
# Nos servirá cuando hagamos deploy con docker-compose
```

<div class="space1"></div>

##### B.2: Asignar el nuevo grupo a sus carpetas y dar permisos:

Hemos creado el grupo y el usuario ya pertenece, pero ahora falta que la carpeta donde estarán sus proyectos también pertenezca al mismo grupo. Para ello tenemos dos formas:

- **B.2.1 - Nuevo dueño *(No recomendado)*:**
	- Podemos hacer que el nuevo usuario sea el dueño del directorio y agregarle el grupo al directorio ejecutando:

	```bash
	chown deploy_user:nombre_grupo /var/www/vhosts/nombre_dominio_o_proyecto
	```

- **B.2.2 - No modificar al dueño actual (recomendado):**
	- Podemos conservar el mismo dueño solo cambiando el grupo al que puede pertenecer el directorio (un directorio solo puede pertenecer a un grupo), ejecutando:

	```bash
	# solo deja vacío el lugar del usuario antes de los dos puntos ':'
	chown -R :nombre_grupo /var/www/vhosts/nombre_dominio_o_proyecto
	# la bandera -R lo hace recursivo, lo que hará que en esta carpeta y todo su contenido se cambie el grupo.
	```

Lo único que falta ahora es darle permisos al propietario o al grupo según el caso elegido anteriormente. Para dar permisos al grupo para la opción (recomendada), ejecuta lo siguiente:

```bash
chmod 775 /var/www/vhosts/nombre_dominio_o_proyecto
```

Podremos verificar que el nuevo grupo (y usuario si fue el caso) ya está asignado a nuestra carpeta ejecutando lo siguiente:

```bash
ls -ld /var/www/vhosts/nombre_dominio_o_proyecto
# o si ya estamos en el directorio con solo
ls -ld

# veremos algo como esto
drwxrwxr-x 14 root nombre_grupo 4096 Jul  8 22:57 . # deberá decir nuestro nuevo nombre de grupo y tener los nuevos permisos
```

<div class="space1"></div>

#### B.3: Asegurando el mismo grupo:

> Ahora antes de continuar haremos que todo funcione siempre con nuestro nuevo grupo.

Para que cuando el usuario cree nuevos directorios o archivos, lo haga con el nuevo grupo, haremos que sea su grupo principal ejecutando:

```bash
usermod -g nombre_grupo deploy_user
```

Un paso más de seguridad: para asegurarnos que incluso otros usuarios en el futuro al crear sea con nuestro nuevo grupo, ejecutaremos lo siguiente:

- Aplica el bit SGID a la carpeta padre:

```bash
sudo chmod g+s /var/www/vhosts/nombre_dominio_o_proyecto  # Habilita herencia de grupo
# Ahora, cualquier archivo/directorio creado dentro tendrá el grupo de la carpeta padre.
```

Si todo ha salido bien, nuestro usuario debería estar listo. Comprobemos si podemos entrar ejecutando aún con root el siguiente comando:

```bash
su - deploy_user # cambiarás al nuevo usuario

# por defecto abrirá en la carpeta del usuario "/home/user_name"
# puedes navegar con ls y cd sobre tus carpetas o
# comprobar que no tenga demasiados permisos o acceso a otras carpetas
```

<div class="space1"></div>

> **¡Felicidades!**
> Tienes usuario: Con esto has logrado crear un usuario, asignarle un grupo,
> agregar ese grupo a su directorio, dar permisos sobre el directorio
> y con esto limitar su acceso.

<div class="space1"></div>

> 🚀 **Nota: ¿Quieres saber un poco más sobre los permisos?**
>
> Te explico de forma rápida:
> - Los permisos se dividen en 3 bloques (Owner, Group, Others):\
	- Cada bloque se representa con un número como `7 5 4`, el orden es: `Owner = 7`, `Group = 5`, `Others = 4`\
	- Los números son la suma de los posibles permisos:\
		- `(r) Lectura = 4`, `(w) Escritura = 2` + `(x) Ejecución = 1`\
	- Un permiso con "Lectura + Escritura + Ejecución" es = `4+2+1 = 7`\
	- Un permiso con "Lectura + sin escritura + Ejecución" es = `4+0+1 = 5`
> - Estos permisos también pueden representarse al mostrarse en el sistema como bloques de sus letras:\
	- Algo como esto: `- --- --- ---`:\
		- El primer bloque de solo un espacio puede tener el valor `d` o `-`, si es un directorio será `d`\
		- Los siguientes bloques tienen el mismo orden anterior (Owner, Group, Others)\
			- Sus valores son: `rwx` significa que puede leer, escribir y ejecutar, eso forma un bloque:\
	- Un bloque completo de permisos para (Owner, Group, Others) con un valor `754` se vería así:\
		- Para un directorio:	`d rwx r-x r--` por lo general todo junto: `drwxr-xr--`\
		- Para un archivo:		`- rwx r-x r--` por lo general todo junto: `-rwxr-xr--`

<div class="space5"></div>

### 3. 🔐 Generación de la clave (pública/privada) SSH en el servidor

#### 3.1. ¿Qué es una clave SSH (ssh-key)?

- Es una clave encriptada en pares que permite validar una con la otra, se puede compartir una parte con otros dispositivos para tener acceso por medio de SSH y que la autentificación sea más segura y transparente.
- Se pueden hacer varias claves para un mismo usuario y se pueden entregar o usar en diferentes dispositivos para tener mejor control.
- Las claves generadas siempre serán 2: una `llave pública` (public-key) y `una privada` (private-key).

> ⚠️ **En esta sección usaremos el comando `ssh-keygen`.**
> Lee lo siguiente antes de continuar:

> El comando usa la bandera `-C` que asigna un nombre o apodo a la clave para poder identificarla mejor, ten listo este dato según dónde la desees usar. Para este ejemplo la usaremos para hacer deploy.
>
> En nuestro ejemplo el apodo para la clave será `dominio.com-deploy` pero si pretendes usarla en GitHub para algún action puedes llamarla `dominio.com_github-action` o lo que se apegue mejor a su uso.
>
> Se recomienda que uses algún identificador único para anexar al apodo y poder identificar del resto de claves, algo como correo, dominio o usuario puede ser útil.
>
> - `ssh-keygen`: comando para generar una clave SSH.
> - `-t ed25519`: Tipo de clave (ed25519 = algoritmo).
> - `-C`: Comentario (útil para identificar la clave, generalmente un email o descripción).
> - `-f`: Directorio y nombre donde y con el que se va a guardar la clave (ruta por defecto recomendada "~/.ssh/nombre_del_archivo").
> ---
> - `-t rsa` + `-b 4096`: compatible con Windows - Especifica RSA con longitud de 4096 bits.
> - `-m PEM`: Fuerza el formato PEM clásico, Windows lo puede entender.

Aún logueado en la terminal con nuestro nuevo usuario `deploy_user`, ejecuta lo siguiente según el sistema que uses:

```bash
# para Mac y Linux:
ssh-keygen -t ed25519 -f ~/.ssh/id_ed25519_deploy -C "dominio.com-deploy"

# para Windows:
ssh-keygen -t rsa -b 4096 -m PEM -f ~/.ssh/id_rsa_deploy -C "dominio.com-deploy"
```

> El comando te podría preguntar lo siguiente:
> 
> - **Created directory '/home/deploy_user/.ssh'** → Solo dar Enter, no modificar nada (por defecto se almacenará en la carpeta del usuario).
> - **Enter passphrase (empty for no passphrase):** → Dejar en blanco y dar Enter, dos veces ya que pedirá que la confirmes.

Al terminar deberás ver algo como esto:

```bash
Your identification has been saved in /home/deploy_user/.ssh/id_ed25519_deploy
Your public key has been saved in /home/deploy_user/.ssh/id_ed25519_deploy.pub
The key fingerprint is:
SHA256:xxxxxxxxxxxxxxxxxxxxxxxxxxxxx dominio.com-deploy
The key's randomart image is:
```

Ahora, debemos autorizar esta llave para acceso con SSH.

- Aún con nuestro usuario logueado, ejecuta lo siguiente:

```bash
# si fue para Windows recuerda usar el nombre de tu archivo con id_rsa_ que usaste
cat ~/.ssh/id_ed25519_deploy.pub >> ~/.ssh/authorized_keys
chmod 700 ~/.ssh
chmod 600 ~/.ssh/authorized_keys
```

- `cat`: Copia la clave pública a la carpeta de claves autorizadas.
- `chmod 700`: Da permisos totales sobre la carpeta de las llaves solo al propietario, el grupo y otros no tienen ningún permiso ni de leer el directorio.
- `chmod 600`: Da permisos de solo lectura y escritura "sin ejecución" solo al propietario, el grupo y otros no tienen ningún permiso ni de leer el directorio.

> **¡Eso es todo!** La parte "pública" ya quedó autorizada y el servidor permitirá conexiones con la clave privada que hemos creado.

<div class="space1"></div>

#### 3.2 Configuremos la llave en nuestro equipo LOCAL

- **3.2 A:**

	Aún logueado en la terminal con nuestro nuevo usuario `deploy_user`, ejecuta:

	```bash
	cat ~/.ssh/id_ed25519_deploy
	```
	
	El comando imprimirá en pantalla tu clave privada y en pantalla deberías ver algo como esto:

	```bash
	-----BEGIN OPENSSH PRIVATE KEY-----
	xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
	xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
	xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
	xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
	-----END OPENSSH PRIVATE KEY-----
	```

	Copia todo lo que apareció en pantalla junto con los títulos de Principio y Fin (BEGIN - END), la usaremos en el siguiente paso.
	
	> ⚠️ **Mantenla en un lugar seguro:** ¡No deberías compartirla con nadie y solo usarla en plataformas seguras!

	Ve a tu equipo (este ejemplo se realizó en un equipo `Mac con macOS` por lo que los códigos son para equipos Mac, trataremos de dejar ejemplos para Windows pero no estarán verificados).

	En tu Mac crearemos un nuevo documento y lo abriremos al mismo tiempo para guardar esta llave que hemos copiado, ejecuta lo siguiente y pega tu clave:

	```bash
	nano ~/.ssh/deploy_user
	# después de pegar la clave, para guardar y salir presiona:
	# Control + X, después presiona "y" y después da Enter y saldrás del editor "nano"
	```

	Dale los permisos correctos:

	```bash
	chmod 600 ~/.ssh/deploy_user
	```

	Ahora hay que probar la conexión desde tu Mac (dispositivo local):

	> Antes de continuar te explico un poco la sentencia y qué debes tener listo:
	>
	> - `ssh`: comando para iniciar una conexión por medio de SSH.
	> - `-i`: Bandera "identity file" (indica que se usará un archivo de identificación).
	> - `~/.ssh/deploy_user`: ruta y nombre del archivo de identificación con la clave privada.
	> - `deploy_user@servidor`: es una composición del nombre del usuario y el servidor separado por un "@":
	>   - `deploy_user`: nombre del usuario que existe en el servidor con permisos para login SSH.
	>   - `servidor`: puede ser el nombre del servidor o la IP.
	>   - Ejemplo: usuario@vps-server.com o usuario@192.168.0.1 
	>
	> También puedes acceder con un alias (más cómodo), lo veremos más adelante.

	Con la explicación anterior, ten listo el nombre de tu usuario y el nombre o IP de tu servidor y ejecuta lo siguiente:

	```bash
	ssh -i ~/.ssh/deploy_user deploy_user@servidor
	```

	- Si todo está bien, entrarás sin haber usado la contraseña del usuario.
	- Si aún pide contraseña, revisa:
		- Ruta correcta del archivo con la clave privada
		- Permiso 600 en el archivo
		- Que la clave privada esté completa (revisar con el servidor)
		- Nombre de usuario y servidor estén correctos.

	> Ahora tienes dos formas de entrar por SSH a tu servidor:
	>
	> - Puedes entrar al servidor usando lo siguiente: `ssh usuario@servidor`, pero este método te solicitará la contraseña del usuario y esto hará que viaje la contraseña lo cual puede ser menos seguro.
	> - Puedes entrar usando un archivo con clave privada usando `ssh -i ruta_archivo usuario@servidor`, esto hará que lo que se envíe sea la clave privada encriptada y que se requiera verificar en el servidor haciendo más seguro el acceso.

	> ⚠️ **Recuerda que al entrar con tu usuario te encontrarás en la carpeta Home del usuario** `/home/nombre_usuario`, recuerda salir de ahí y navegar a las carpetas de tus proyectos.

- **3.2 B *En mac*:**

	Has terminado con:

	- La creación de un usuario con permisos solo a sus recursos.
	- Has creado una ssh_key (clave privada y clave pública) para el usuario.
	- La instalaste y probaste en tu equipo local y ahora tienes acceso.
	
	Ahora solo queda hacernos un poco más fácil la vida *"¡Si!"*. Vamos a crear un alias en nuestro equipo local (*Mac en este caso*) para poder acceder al servidor de una forma más fácil de recordar y más rápida en nuestro día a día:
	
	- Ten listo lo siguiente:
		- El nombre para tu alias.
		- El usuario de tu servidor.
		- El nombre o IP de tu servidor.
		- La ruta real de las carpetas raíz de tus dominios, subdominios o proyectos en el servidor con el que el usuario siempre debe iniciar.
		- La ruta de tu archivo con la clave privada.
		
	- Todo lo hemos manejado anteriormente. Ejecuta el siguiente código:

	```bash
	nano ~/.ssh/config
	```

	Esto creará el documento `config` si no existe y lo abrirá, dentro coloca lo siguiente:

	```bash
	Host deploy # nombre de tu alias
		# nombre o IP del servidor
		HostName 192.168.0.1
		# tu usuario creado en el servidor con acceso SSH
		User deploy_user
		# la ruta y nombre del archivo con la clave privada
		IdentityFile ~/.ssh/deploy_user
		# puerto para la conexión de tu SSH, por defecto el 22
		Port 22
		# Envía un "keepalive" cada 60 segundos evita que caduque la conexión.
		ServerAliveInterval 60
		# Dirige automáticamente a la carpeta de los proyectos del usuario y no al HOME del usuario
		RemoteCommand cd /var/www/vhosts/nombre_dominio_o_proyecto && exec $SHELL
		# permite seguir interactuando con la terminal en el servidor.
		RequestTTY yes
	```

	Ahora que tienes un alias creado, prueba nuevamente tu conexión con solo ejecutar esto:

	```bash
	ssh deploy

	# lo que equivaldría a: "ssh -i ~/.ssh/deploy_user deploy_user@192.168.0.1 -p 22"
	```
	
	- Si todo sale bien, ahora estás logueado con tu usuario de una forma más rápida y cómoda, te deberás encontrar en la ruta de tus archivos listo para trabajar.
	- ¡Felicidades, es hora de seguir trabajando con nuestro servidor y local!

<div class="space1"></div>

- **3.2 C: En Windows:**

	Para poder hacer login a nuestro SSH con nuestro usuario en un entorno Windows podrías seguir el siguiente método:

	> La información que sigue no está del todo verificada y solo es una guía de inicio para conectarse con Windows.

	- **3.2.1:**

		- Descarga e instala un editor como VSCode o Sublime (editores de texto y código avanzados), para nuestro ejemplo usaremos VSCode.
		- Abre el explorador de Windows, en la columna navega hasta la unidad `C:\` o tu unidad raíz de tu sistema.
		- Busca la carpeta de Usuarios dentro de `C:\` y dentro de esta la carpeta de tu usuario y ábrela.
		- Asegúrate de poder ver los archivos ocultos del sistema, si no la tienes activa:

			> - En el menú superior del explorador haz clic en la opción "`Vista`".
			> - Busca y activa con una palomita la casilla donde dice "`Elementos ocultos`".

		- Ya dentro de tu carpeta, crea una nueva carpeta con el nombre `.ssh`.
	
	- **3.2.2:**

		- Ahora abre tu editor (VSCode en nuestro caso) y en el menú superior elige la opción `Archivo` y después la opción `Abrir carpeta` y abre la carpeta que creaste llamada `.ssh` que está dentro de tu usuario.
		- Una vez que tu editor esté abierto con la carpeta, asegúrate de estar en el ícono de la barra lateral izquierda en el primer ícono con forma de hojas para estar viendo el árbol del contenido de tu carpeta `.ssh`, estará vacío de momento.
		- Ahora crea un nuevo archivo de texto con el nombre que elijas para guardar tu llave privada, en nuestro caso se llamará como el usuario `deploy_user` *sin extensión (sin .txt o similar)* y dentro `pega tu llave privada`, la que generaste en el servidor con RSA y guarda el archivo, revisa que se guarde dentro de la carpeta `.ssh`.

	- **3.2.3:**

		Repite los pasos anteriores pero ahora para generar el alias:
		
		- Crea un nuevo archivo dentro de la carpeta `.ssh` con el nombre `config` sin extensión, dentro del archivo coloca lo siguiente:

		```bash
		Host deploy
			HostName 192.168.0.1
			User deploy_user
			IdentityFile ~/.ssh/deploy_user
			Port 22
			ServerAliveInterval 60
			RemoteCommand cd /var/www/vhosts/nombre_dominio_o_proyecto && /bin/bash -i # no olvides reemplazar por la ruta real
			RequestTTY yes
		```

	- **3.2.4:**

		- Ahora debes aplicar los permisos al archivo `deploy_user` o el nombre que le dieras a tu archivo donde guardaste la llave privada. Para esto sigue los siguientes pasos:

			- En el explorador de archivos de Windows, abre tu carpeta `.ssh` que creaste dentro de tu usuario, ya con tu carpeta abierta deberías ver los dos archivos que creamos.
			- Da clic derecho a tu archivo llamado donde guardaste la llave privada, en nuestro ejemplo es: `deploy_user`.
			- En el menú desplegable elige `Propiedades`:
				- En la nueva ventana elige la pestaña `Seguridad` después da clic en el botón de abajo que dice `Opciones avanzadas`.
				- En la nueva ventana que aparece harás lo siguiente, pon atención en cada paso. Deberías estar en la pestaña `Permisos`:
					1. Da clic en el botón que debe estar hasta abajo que dice `Deshabilitar Herencia`.
					2. Después en el cuadro del centro con el título `Entradas de permisos` verás varios nombres, uno de ellos debe tener el nombre de tu usuario, debes elegir todos los demás nombres que aparezcan como por ejemplo `SYSTEM` o cualquier otro y quitarlos, da clic en cada nombre y después en el botón que dice `Quitar`, solo deja el que tiene tu nombre de usuario.
					3. Después da doble clic sobre el registro con el nombre de tu usuario para que se abra la ventana de permisos, solo debes dejar los que dicen `Lectura` y `Escritura`, desactiva todos los demás y da aceptar.
					4. En la ventana que estaba anterior también da aceptar y por último en la última ventana también da aceptar para cerrar todas las ventanas de los permisos.
	
	- **3.2.5:**

		- Ahora abre tu línea de comandos cmd o la que prefieras (git bash, PowerShell, etc.).
		- Ejecuta el siguiente comando usando tu nuevo alias `deploy`:

		```bash
		ssh deploy
		```

		Si todo sale bien podrás loguearte, ¡pero, es Windows...! Podrías ver un mensaje como este:

		> The authenticity of host 'su nombre o IP de host' can't be established.
		> This key is not known...
		>
		> Are you sure you want to continue connecting (yes/no/[fingerprint])?

		Si te pregunta esto, escribe `yes` y da Enter, posiblemente te saldrá una leyenda con algo como esto:

		> Warning: Permanently added 'su servidor' to the list of known hosts.

		Podría solicitarte que escribas la contraseña del usuario del servidor VPS, de ser así escríbela o pégala y da Enter nuevamente. "Toma en cuenta que en la terminal al escribir la contraseña no vas a ver que se escriba nada pero sí la está recibiendo".

		Después de dar Enter podría quedar en el cursor normal de la terminal sin hacer nada más. Vuelve a ejecutar el comando del login `ssh deploy`.

		Si todo salió bien, habrás iniciado sesión en el servidor y aparecerá el nombre del usuario del servidor en la terminal. En este ejemplo sería `deploy_user` más la ruta de sus archivos, y estarías listo para trabajar en el servidor.

	> - Se tiene que usar RSA porque Windows no acepta los nuevos formatos como el ed25519 *(qué raro)*.
	> - El error de autenticidad lo puede generar la primera vez que uses ese host, por eso al elegir `yes` se agrega a la lista de known hosts y la segunda vez que intentes el login ya funcionará.

	> Si no te permite conectarte, es necesario revisar que al copiar la clave pública no haya quedado ningún carácter extraño o no interpretó mal las terminaciones de línea. Por eso es ideal usar un programa avanzado de texto como VSCode.
	>
	> Revisar que los permisos se aplicaron bien. Podría pedir permisos también para la carpeta `.ssh`: aplica los mismos pasos que al aplicar los permisos del archivo, pero deja control total a tu usuario y elimina a todos los demás.
	>
	> Si en el paso donde solicita la contraseña del usuario no avanza y rechaza la conexión, deberías revisar los logs en tu servidor para ver si la petición llega e indica alguna causa del rechazo.
	>
	> - Siendo usuario root, puedes usar el comando `tail -f /var/log/auth.log` para ver qué sucede al tratar de hacer login.

<div class="space5"></div>

<pre>
¡Gracias! por leer este intento de Guía, fue hecho con amor y varias noches :)

</pre>

> ✅ Si te sirvio en algo esta guía y te gustaria invitarme un café ☕️ o un trago 🍺 para más noches de conocimiento, la propina se <a href="https://tiptopjar.com/juan-palma" target="_blank" rel="noopener noreferrer">acepta con gusto aqui</a> ♥️ 



<div class="space5"></div>

### 4. Recursos complementarios
- *OpenSSH Key Management*: [https://man.openbsd.org/ssh-keygen](https://man.openbsd.org/ssh-keygen)
- *Hardening Guides*: Mozilla Infosec, CIS Benchmarks.

---
> **Última revisión:** 10‑Jul‑2025 (CDMX) por Juan Palma

<div class="space5"></div>