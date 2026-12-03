# Bloque Pausernas TDR — Sitio web

Landing page del **Bloque Pausernas TDR** (grupo folclórico fundado el 6 de octubre de 2023),
rediseñada en clave moderna: negro profundo con rojo, naranja y amarillo, fondo gráfico
personalizado con patrón andino y un panel de administración para editar el contenido sin
tocar código.

## Qué incluye

- **Diseño responsive** (móvil, tablet y escritorio) con animaciones suaves y navegación fija.
- **Fondo del hero personalizado**: patrón andino generado a medida (`imagenes/fondo-hero.svg`),
  reemplazable por una foto desde el panel.
- **Secciones editables**: portada, nosotros, presentaciones (con espacios y fechas),
  elenco, galería y contacto.
- **Galería con filtros y visor** de imágenes (teclado y gestos táctiles).
- **Formulario funcional** con Netlify Forms (sin servidores propios).
- **Panel de administración** en `/admin` (Decap CMS + GitHub + Netlify).
- **Editor rápido** en `/admin/local.html` para trabajar sin conectar GitHub.
- **Página 404** con la identidad del bloque.

## Estructura

```
index.html              Página principal
404.html                Página de error personalizada
css/styles.css          Estilos (paleta y componentes)
js/main.js              Render del contenido e interacciones
content/                Contenido editable (fuente de verdad)
  sitio.json            Identidad, SEO y pie de página
  inicio.json           Portada
  nosotros.json         Sobre nosotros
  presentaciones.json   Presentaciones, espacios y fechas
  integrantes.json      Elenco
  galeria.json          Galería
  contacto.json         Contacto y redes
  datos.js              Respaldo del contenido (generado)
admin/
  index.html            Panel Decap CMS
  config.yml            Configuración del panel
  local.html            Editor rápido sin GitHub
imagenes/               Fotos, logo, favicon y fondos
  uploads/              Imágenes que sube el panel
originales/             Archivos fuente (logo e imagen original del grupo)
tools/                  Scripts de soporte (recortes de fotos y respaldo)
netlify.toml            Configuración de Netlify (sin build)
DEPLOY.md               Guía paso a paso para publicar y activar el panel
```

## Ver el sitio en tu computadora

El sitio lee `content/*.json` por HTTP, así que conviene abrirlo con un servidor local:

```bash
# Opción 1: Python
python -m http.server 8765

# Opción 2: Node
npx serve .
```

Luego abre <http://127.0.0.1:8765>.

> Si abres `index.html` con doble clic (`file://`) el diseño también funciona: en ese caso se
> usa el respaldo `content/datos.js`. Si editas los JSON a mano, regenera ese respaldo con
> `python tools/exportar_datos.py`.

## Editar contenido

1. **Con GitHub conectado (recomendado):** entra a `https://TU-SITIO.netlify.app/admin`,
   inicia sesión con GitHub y edita. Al publicar, Netlify actualiza el sitio en segundos.
2. **Sin GitHub:** abre `https://TU-SITIO.netlify.app/admin/local.html`, edita, valida y
   descarga el archivo `.json` de cada sección. Luego reemplaza los archivos en
   `content/` y vuelve a publicar la carpeta.

Los pasos detallados están en [DEPLOY.md](DEPLOY.md).

## Datos pendientes de completar

El diseño y los textos están listos, pero hay datos que solo el bloque puede confirmar
(todos se editan desde el panel, sin código):

- **Contacto**: dirección, teléfono, WhatsApp, correo y horarios de ensayo. Mientras estén
  vacíos, esas tarjetas no se muestran.
- **Fechas**: la sección «Próximas fechas» está oculta hasta que se agregue un evento.
- **Elenco**: los nombres y fotos de las personas (hoy se muestran las áreas del bloque).
- **Galería**: las fotos actuales son recortes de una única fotografía real del grupo
  (`imagenes/gallery-1.jpg`). Reemplázalas por fotos propias desde el panel.
- **Redes**: solo Facebook y TikTok están confirmadas; agrega Instagram o YouTube si existen.

## Créditos

- Tipografías: [Anton](https://fonts.google.com/specimen/Anton) y
  [Outfit](https://fonts.google.com/specimen/Outfit) (Google Fonts, licencia Open Font).
- Panel de contenido: [Decap CMS](https://decapcms.org/) (MIT).
- Íconos: SVG propios, sin dependencias externas.
