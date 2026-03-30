---
title: "Herramienta CURL"
date: 2025-07-07
image:
    url: 'https://docs.astro.build/assets/full-logo-light.png'
    alt: 'El logotipo completo de Astro.'
summary: "Capacitacion rapida sobre la herramienta de linea de comando 'CURL'"
author: 'Juan Palma'
tags: ['curl', 'herramienta', 'linea de comando', 'terminal', 'protocolos']
status: 'publicado'
---
# Guía Completa de `curl` para Desarrollo Web y APIs

## ¿Qué es `curl`?

`curl` es una herramienta de línea de comandos y también una biblioteca (`libcurl`) para transferir datos usando múltiples protocolos: HTTP, HTTPS, FTP, SFTP, SCP, FILE, etc.

## ¿Para qué sirve?

- Consumir APIs REST/SOAP.
- Enviar formularios o datos.
- Subir o descargar archivos.
- Automatizar peticiones HTTP.
- Autenticación y pruebas.

## ¿Dónde usarlo?

- Consola (Linux, macOS, Windows).
- Desde código (PHP, Python, C, etc.).
- Scripts automatizados (bash, zsh, cron).

---

## Sintaxis básica

```bash
curl [opciones] [URL]
```

---

## Comandos básicos

```bash
curl https://example.com                   # GET simple
curl -O https://example.com/file.zip      # Descargar archivo
curl -d "a=1&b=2" -X POST https://api.com # POST con datos
curl -H "Authorization: Bearer TOKEN" https://api.com # Header personalizado
curl -F "file=@img.jpg" https://api.com/upload # Subir archivo
```

---

## Opciones comunes

### Generales

| Opción        | Significado                                      |
|---------------|--------------------------------------------------|
| `-s`          | Silent: sin barra de progreso                    |
| `-S`          | Mostrar errores con `-s`                         |
| `-v`          | Verbose: muestra detalles                        |
| `--trace`     | Registro completo                                |
| `--http1.1` / `--http2` / `--http3` | Forzar protocolo HTTP     |

### HTTP y datos

| Opción         | Significado                                     |
|----------------|-------------------------------------------------|
| `-X`           | Método HTTP (GET, POST, PUT...)                 |
| `-d`           | Datos URL encoded                               |
| `--json`       | Enviar JSON directo                             |
| `--data-urlencode` | Codifica datos como en una URL             |
| `-G`           | Enviar datos como query string                  |

### Headers y contenido

| Opción         | Significado                                     |
|----------------|-------------------------------------------------|
| `-H`           | Agregar header personalizado                    |
| `--compressed` | Aceptar contenido comprimido                    |
| `-e`           | Referer                                         |
| `-A`           | User-Agent                                      |

### Autenticación

| Opción         | Significado                                     |
|----------------|-------------------------------------------------|
| `-u usuario:pass` | Auth básica                                  |
| `--oauth2-bearer` | Token OAuth2                                |
| `-k`           | Ignorar SSL (no recomendado en producción)     |
| `--cert`       | Certificado cliente                            |
| `--key`        | Clave privada                                  |
| `--cacert`     | Certificado de autoridad                       |

### Archivos y formularios

| Opción         | Significado                                     |
|----------------|-------------------------------------------------|
| `-F`           | Subir archivo tipo form                         |
| `-T`           | Transferencia de archivo directa                |
| `-o archivo`   | Guardar salida                                  |
| `-O`           | Guardar con nombre original                     |
| `--create-dirs`| Crear carpetas si no existen                    |

### Cookies

| Opción         | Significado                                     |
|----------------|-------------------------------------------------|
| `-b`           | Enviar cookies                                  |
| `-c` / `--cookie-jar` | Guardar cookies                          |

### Redirecciones y conexión

| Opción         | Significado                                     |
|----------------|-------------------------------------------------|
| `-L`           | Seguir redirecciones                            |
| `--max-redirs` | Máximo de redirecciones                         |
| `--retry N`    | Reintentos                                      |
| `--connect-timeout` | Timeout de conexión                        |
| `--max-time`   | Timeout total                                   |

### Salida

| Opción         | Significado                                     |
|----------------|-------------------------------------------------|
| `-i`           | Incluir headers en respuesta                    |
| `-I`           | Solo headers (HEAD request)                     |
| `--stderr`     | Redirigir errores                               |
| `--write-out`  | Imprimir info personalizada                     |

---

## Ejemplo avanzado

```bash
curl -s -X POST https://api.ejemplo.com/producto \
  -H "Authorization: Bearer TOKEN123" \
  -H "Content-Type: application/json" \
  --data '{"nombre": "camisa", "precio": 199}' \
  -o respuesta.json \
  -w "Código HTTP: %{http_code}\n"
```

---

## Tips

- Usa `-v` para debug.
- Combina con `jq` para procesar JSON.
- Usa `--libcurl` para generar código C reproducible.

---

## Recursos

- Sitio oficial: [https://curl.se](https://curl.se)
- Manual completo: `man curl` o `curl --help`

---
***
___

# Ejemplos prácticos de uso de `curl`

---

## 🖥️ 1. Línea de Comandos (Bash)

### GET simple
```bash
curl https://api.ejemplo.com/productos
```

### POST con JSON
```bash
curl -X POST https://api.ejemplo.com/login \
  -H "Content-Type: application/json" \
  -d '{"usuario":"juan", "clave":"1234"}'
```

### Enviar archivo y autenticación
```bash
curl -X POST https://api.ejemplo.com/subir \
  -H "Authorization: Bearer TOKEN123" \
  -F "archivo=@foto.jpg"
```

---

## 🐘 2. PHP (usando cURL)

```php
<?php
$curl = curl_init();

curl_setopt_array($curl, [
    CURLOPT_URL => "https://api.ejemplo.com/login",
    CURLOPT_RETURNTRANSFER => true,
    CURLOPT_POST => true,
    CURLOPT_HTTPHEADER => [
        "Content-Type: application/json",
        "Authorization: Bearer TU_TOKEN"
    ],
    CURLOPT_POSTFIELDS => json_encode([
        "usuario" => "juan",
        "clave" => "1234"
    ]),
]);

$respuesta = curl_exec($curl);
$codigo = curl_getinfo($curl, CURLINFO_HTTP_CODE);
curl_close($curl);

echo "Código HTTP: $codigo\n";
echo "Respuesta: $respuesta";
?>
```

---

## 🌐 3. Node.js (usando `node-fetch`)

```javascript
// Instalar: npm install node-fetch
import fetch from 'node-fetch';

const login = async () => {
  const respuesta = await fetch('https://api.ejemplo.com/login', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': 'Bearer TU_TOKEN'
    },
    body: JSON.stringify({ usuario: 'juan', clave: '1234' })
  });

  const data = await respuesta.json();
  console.log('Código HTTP:', respuesta.status);
  console.log('Respuesta:', data);
};

login();
```

---

## 📌 Notas finales

- En bash puedes automatizar con scripts `.sh`
- En PHP puedes integrarlo directamente en tu backend
- En Node.js puedes usar `axios` o `fetch` para mayor flexibilidad
