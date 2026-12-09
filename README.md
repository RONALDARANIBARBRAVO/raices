# Raíces

Prensa digital especializada en la cultura de la provincia de Antabamba (Apurímac, Perú).

## Cómo funciona

El sitio es dinámico: las noticias y la galería **no están escritas en el HTML**, se cargan con **AJAX (jQuery)** desde archivos **JSON**.

| Archivo | Para qué sirve |
|---|---|
| `index.html` | Portada: noticias, buscador, galería, nosotros, equipo y formulario de contacto |
| `noticia.html` | Plantilla única para todas las noticias (`noticia.html?id=...`) |
| `data/noticias.json` | Todas las noticias |
| `data/galeria.json` | Fotos de la galería |
| `js/main.js` | Menú responsivo, animaciones, botón subir y funciones AJAX comunes |
| `js/inicio.js` | Carga noticias y galería, buscador y filtro por categoría |
| `js/noticia.js` | Muestra una noticia según su `id` |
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
