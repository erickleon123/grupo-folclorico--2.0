# Publicar en Netlify y activar el panel de administración

El sitio sigue siendo **100 % estático** y se mantiene en Netlify, en la **misma URL**.
Para que el panel de administración pueda guardar cambios, el sitio tiene que estar
conectado a un repositorio de GitHub (hoy se publicó arrastrando la carpeta).

Son 5 pasos, una sola vez. Después, editar el sitio es solo entrar a `/admin`.

---

## Paso 1 · Subir el proyecto a GitHub

1. Crea un repositorio nuevo en <https://github.com/new>.
   - Nombre sugerido: `pausernas-tdr`
   - Puede ser **privado**.
   - No marques «Add a README».
2. Sube **el contenido de esta carpeta** (no la carpeta que la contiene), conservando
   `index.html`, `css/`, `js/`, `content/`, `admin/`, `imagenes/` y `netlify.toml`
   en la raíz del repositorio.
   - Opción rápida: en el repositorio vacío, «uploading an existing file» y arrastra todo.
   - La rama debe llamarse **`main`** (si usas `master`, cámbialo en `admin/config.yml`).

> El repositorio queda con el código y el contenido. Cada cambio del panel se guarda ahí.

---

## Paso 2 · Conectar el sitio de Netlify al repositorio

Esto **no cambia la URL** del sitio: sigue siendo la misma.

1. Entra a Netlify y abre tu sitio.
2. Ve a **Project configuration** (en la interfaz antigua: *Site configuration*).
3. **Developer settings → Continuous deployment → Repository**.
4. Pulsa **Link repository** y elige GitHub.
5. Autoriza la **Netlify GitHub App** y selecciona el repositorio `pausernas-tdr` y la rama `main`.
6. En la configuración de build:
   - **Build command**: déjalo **vacío** (el sitio no necesita compilarse).
   - **Publish directory**: `.` (un punto). Ya está definido en `netlify.toml`.
7. Guarda y espera el primer deploy. La web debe verse igual que ahora.

---

## Paso 3 · Crear la aplicación OAuth de GitHub

Es lo que permite que el panel valide tu identidad con GitHub.

1. En GitHub: **Settings → Developer settings → OAuth Apps → New OAuth App**.
2. Completa:
   - **Application name**: `Pausernas CMS`
   - **Homepage URL**: `https://TU-SITIO.netlify.app`
   - **Authorization callback URL**: `https://api.netlify.com/auth/done`
3. Pulsa **Register application**.
4. Copia el **Client ID** y genera un **Client secret** (guárdalo, se muestra una sola vez).

---

## Paso 4 · Instalar el proveedor OAuth en Netlify

1. En Netlify, abre el sitio → **Project configuration** (o *Site configuration*).
2. **Security → OAuth** (en la interfaz antigua: *Access & security → OAuth*).
3. En **Authentication providers**, pulsa **Install provider**.
4. Elige **GitHub**, pega el **Client ID** y el **Client Secret** del paso 3.
5. Guarda.

> No se usa Netlify Identity: ese servicio está en desuso. El panel funciona con el
> *backend* de GitHub de Decap CMS y el proveedor OAuth de Netlify.

---

## Paso 5 · Ajustar `admin/config.yml`

Abre `admin/config.yml` (en GitHub puedes editarlo con el lápiz) y cambia:

```yaml
backend:
  name: github
  repo: TU-USUARIO/pausernas-tdr
  branch: main

site_url: https://TU-SITIO.netlify.app
display_url: https://TU-SITIO.netlify.app
```

Guarda el cambio. Netlify volverá a publicar automáticamente.

---

## Usar el panel

1. Entra a `https://TU-SITIO.netlify.app/admin`.
2. Pulsa **Login with GitHub** y autoriza.
3. Elige la sección en el menú de la izquierda, edita y pulsa **Publish**.
4. En ~30 segundos el sitio público muestra los cambios (Netlify redeploya solo).

### Qué se puede editar

| Sección | Contenido |
| --- | --- |
| Portada | Título, texto, botones, foto, datos destacados, cinta de palabras, imagen de fondo |
| Nosotros | Párrafos, foto, cita y valores |
| Presentaciones | Tipos de show, espacios y próximas fechas con lugar y hora |
| Elenco | Áreas del bloque o personas con nombre, rol y foto |
| Galería | Fotos, descripción y categoría (se pueden subir desde el celular) |
| Contacto | Dirección, teléfonos, WhatsApp, correo, horarios y redes |
| Ajustes | Nombre, logo, SEO y textos del pie de página |

Las imágenes que subas desde el panel se guardan en `imagenes/uploads/`.

---

## Formulario de contacto

Los envíos llegan a **Netlify → Forms → `contacto`**. Para recibir un correo:

1. Netlify → **Forms** → selecciona el formulario `contacto`.
2. **Settings and usage → Form notifications → Add notification → Email notification**.
3. Escribe el correo del bloque.

El formulario ya incluye un campo oculto anti-spam (*honeypot*).

---

## Alternativa sin conectar GitHub

Si todavía no quieres conectar el repositorio:

1. Abre `https://TU-SITIO.netlify.app/admin/local.html`.
2. Edita la sección, pulsa **Validar y guardar** y descarga el `.json`.
3. Reemplaza el archivo correspondiente en `content/` de tu carpeta local.
4. En Netlify, abre **Deploys** y arrastra la carpeta actualizada a la zona de *drag and drop*.

> En este modo los cambios no se publican solos: el editor los guarda en tu navegador
> y te da los archivos para subirlos.

---

## Problemas frecuentes

**`/admin` muestra 404 o queda en blanco**
El sitio debe estar conectado al repositorio y el archivo `admin/config.yml` debe existir
en la raíz pública. Revisa que `publish` sea `.` en `netlify.toml`.

**El login se queda cargando o vuelve a la pantalla de acceso**
La *Authorization callback URL* de la OAuth App debe ser exactamente
`https://api.netlify.com/auth/done`, y el proveedor debe estar instalado en Netlify
(paso 4). Prueba en una ventana de incógnito.

**«Repository not found» al iniciar sesión**
El valor de `repo:` no coincide con `usuario/repositorio`, o tu cuenta no tiene permiso
de escritura en ese repositorio.

**Los cambios no aparecen en el sitio**
Revisa **Deploys** en Netlify: el commit del panel tiene que haber generado un deploy.
Si el deploy falla, mira el log; si sale bien, recarga con `Ctrl + F5` (el contenido no
se cachea, pero el navegador puede conservar la página).

**Subí una foto y no se ve**
Confirma que la imagen quedó en `imagenes/uploads/` y que la ruta guardada empieza con
`imagenes/uploads/`. Evita nombres con espacios o tildes.

**Quiero cambiar colores o tipografías**
Están todos juntos al inicio de `css/styles.css`, en el bloque `:root`.
