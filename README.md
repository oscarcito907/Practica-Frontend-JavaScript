# Práctica Frontend JavaScript - Wallapop

Entrega de la práctica de Frontend utilizando **JavaScript Vanilla** (sin frameworks) y estructurada bajo el patrón **MVC (Modelo-Vista-Controlador)**. La aplicación se comunica de forma asíncrona con el servidor local *sparrest*.

## Funcionalidades principales

- **Listado de anuncios:** Carga y renderizado automático de los productos en la Home.
- **Detalle del anuncio:** Vista ampliada de cada producto leyendo su ID desde la URL.
- **Registro y Login:** Creación de usuarios y login funcional guardando el token JWT en el `localStorage`.
- **Navegación dinámica:** La barra superior cambia sola; si estás logueado muestra tu email y el botón de crear anuncio, si no, muestra los botones de entrar y registrarse.
- **Creación de anuncios:** Formulario para subir productos (protegido para que solo entren usuarios logueados).
- **Borrado de anuncios:** El botón de eliminar un anuncio solo aparece si eres el usuario que lo ha creado.
- **Carga y errores:** Mensajes visuales de "Cargando..." y control de errores en los formularios si algo falla.

## Estructura del proyecto

- `index.html`, `detail.html`, `login.html`, `signup.html`, `create-ad.html` -> Vistas HTML.
- `/css/styles.css` -> Estilos globales de la aplicación (Grid, Flexbox y colores).
- `/js/` -> Controladores principales de cada página (`index.js`, `detail.js`, etc.).
- `/js/apiClient/` -> Cliente para centralizar las peticiones fetch.
- Subcarpetas dentro de `/js/` (como `/index/`, `/detail/`, etc.) -> Modelos y creadores de HTML (Vistas) separados por módulos.