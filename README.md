# Raíces

Prensa digital especializada en la cultura de la provincia de Antabamba (Apurímac, Perú).

## Cómo funciona

El sitio es dinámico: las noticias y la galería **no están escritas en el HTML**, se cargan con **AJAX (jQuery)** desde archivos **JSON**.

| Archivo | Para qué sirve |
|---|---|
| `index.html` | Portada: solo lo esencial (foto principal, 3 noticias más recientes y destacadas) |
| `noticias.html` | Todas las noticias, con buscador y filtro por categoría |
| `noticia.html` | Plantilla única para cada noticia (`noticia.html?id=...`) |
| `galeria.html` | Galería de fotos con visor |
| `nosotros.html` | Quiénes somos y el equipo |
| `contacto.html` | Formulario de contacto |
| `data/noticias.json` | Todas las noticias |
| `data/galeria.json` | Fotos de la galería |
| `js/main.js` | Menú responsivo, página activa del menú, animaciones, botón subir y funciones AJAX comunes |
| `js/portada.js` | Últimas noticias de la portada |
| `js/noticias.js` | Lista de noticias, buscador y filtro |
| `js/noticia.js` | Muestra una noticia según su `id` |
| `js/galeria.js` | Carga la galería y el visor de fotos |
| `js/formulario.js` | Validación del formulario con expresiones regulares |
| `style.css` | Estilos, animaciones CSS3 y diseño responsivo |

## Publicar una noticia nueva

1. Sube las fotos a `imagenes/`.
2. En `data/noticias.json`, copia una noticia existente y cambia sus datos:
   - `id`: sin espacios ni tildes, por ejemplo `fiesta-de-santiago`
   - `fecha`: formato `AAAA-MM-DD`
   - `destacada`: `true` para que salga en "Noticias destacadas"
   - `contenido`: lista de bloques `parrafo`, `subtitulo` o `imagen`
3. Guarda y sube los cambios. La portada se actualiza sola.

## Probar en tu computadora

AJAX no funciona si abres `index.html` con doble clic (`file://`). Usa la extensión **Live Server** de VS Code o ejecuta `python -m http.server` dentro de la carpeta y abre `http://localhost:8000`. En GitHub Pages funciona directamente.
