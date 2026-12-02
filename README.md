# News Explorer — Frontend

Proyecto final de mi formación en desarrollo web con TripleTen. Permite buscar noticias de los últimos siete días, crear una cuenta y guardar artículos para consultarlos después.

## Enlaces

- [Aplicación publicada](https://news-explorer-sebas.duckdns.org)
- [API](https://news-explorer-api-sebas.duckdns.org)
- [Repositorio del frontend](https://github.com/sebassjaeguer/news-explorer-frontend)
- [Repositorio del backend](https://github.com/sebassjaeguer/news-explorer-backend)

## Sobre mí

Soy Sebastián Medina. Durante mi formación en TripleTen desarrollé aplicaciones web utilizando JavaScript, React, HTML y CSS.

En News Explorer construí tanto el frontend como el backend con Node.js, Express y MongoDB. Este proyecto me permitió integrar una API de noticias, implementar autenticación con JWT, gestionar artículos asociados a cada usuario y desplegar la aplicación en Google Cloud con HTTPS.

## Funciones

- Búsqueda por palabra clave mediante News API.
- Indicador de carga y mensajes de error o de búsqueda sin resultados.
- Resultados de tres en tres con el botón Mostrar más.
- Recuperación de la última búsqueda mediante localStorage.
- Registro con inicio de sesión automático al crear la cuenta.
- Inicio y cierre de sesión.
- Persistencia del token en localStorage y comprobación de la sesión con el backend.
- Datos del usuario compartidos mediante CurrentUserContext.
- Ruta de artículos guardados protegida mediante ProtectedRoute.
- Apertura del formulario de registro al pulsar el marcador sin iniciar sesión.
- Guardado y eliminación de artículos asociados a cada cuenta.
- Contador de artículos y palabras clave ordenadas por frecuencia.
- Diseño adaptable a escritorio, tableta y celular.
- Imágenes del fondo y de la sección del autor optimizadas en WebP.

## Tecnologías

React, React Router, JavaScript, HTML, CSS, Vite y ESLint.

Las solicitudes a las API se realizan mediante fetch.

## Requisitos

- Node.js y npm compatibles con las dependencias del proyecto.
- Una clave de News API.
- El backend de News Explorer ejecutándose en el puerto 3000 para el desarrollo local.

## Instalación

```sh
git clone --branch stage-react-auth https://github.com/sebassjaeguer/news-explorer-frontend.git
cd news-explorer-frontend
npm ci
```

Crea un archivo `.env.local` en la raíz del frontend:

```dotenv
VITE_NEWS_API_KEY=TU_CLAVE_DE_NEWS_API
```

Sustituye el valor por tu clave de News API.

Inicia el backend siguiendo las instrucciones de su repositorio. Después, en otra terminal, inicia el frontend:

```sh
npm run dev
```

Abre la dirección que Vite muestra en la terminal.

Reinicia Vite después de cambiar las variables de entorno.

## Conexión con el backend

Las solicitudes al backend están centralizadas en `src/utils/MainApi.js` y utilizan el prefijo `/api`.

En desarrollo, Vite reenvía las solicitudes a `http://127.0.0.1:3000` y elimina el prefijo `/api`.

Por ejemplo:

- El frontend solicita `/api/signin`.
- El backend recibe `/signin`.

En producción, Nginx realiza ese reenvío desde el dominio de la aplicación.

## Registro y sesión

Al completar correctamente el formulario de registro:

1. Se envían los datos a `/signup` para crear la cuenta.
2. Se envían el correo y la contraseña a `/signin`.
3. Se guarda el token recibido en localStorage.
4. Se actualizan los datos de CurrentUserContext.
5. Se cierra el formulario y el usuario queda conectado.

La contraseña no se guarda en localStorage.

Si la cuenta se crea pero falla el inicio de sesión automático, se informa al usuario de que puede iniciar sesión con sus nuevas credenciales.

Al volver a abrir la aplicación, el token se comprueba mediante una solicitud a `/users/me`.

Al cerrar sesión, se elimina el token y se limpia el estado del usuario.

## Búsqueda de noticias

Las solicitudes de noticias están en `src/utils/newsApi.js`.

- En desarrollo se utiliza `https://newsapi.org/v2/everything`.
- En producción se utiliza el proxy indicado por TripleTen: `https://nomoreparties.co/news/v2/everything`.

La búsqueda solicita noticias de los últimos siete días, en español y con un máximo de 100 resultados.

## Comandos

| Comando | Función |
| --- | --- |
| `npm run dev` | Inicia el servidor de desarrollo. |
| `npm run lint` | Analiza el código con ESLint. |
| `npm run build` | Genera la compilación en `dist`. |
| `npm run preview` | Permite revisar la compilación localmente. |

## Publicación

La aplicación está publicada en Google Cloud y se sirve mediante Nginx con HTTPS.

Para generar una nueva compilación:

```sh
npm run build
```

La variable `VITE_NEWS_API_KEY` debe estar configurada antes de compilar.

En el servidor, los archivos generados dentro de `dist` se copian a:

```text
/var/www/news-explorer
```

La configuración de Nginx permite abrir las rutas de React directamente y reenvía las solicitudes `/api/` al backend.