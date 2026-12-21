# Gestión Tercer Sector · maqueta navegable

Maqueta de trabajo del rediseño de gestiontercersector.org. No es la web en producción.

| Página | Archivo |
|---|---|
| Home con el hero «El árbol de circuitos» | `index.html` |
| Índice de Servicios | `servicios.html` |
| Ficha de servicio (ejemplo: Laboral) | `servicio-laboral.html` |
| Club Gestión | `club-gestion.html` |
| Ficha de programa (ejemplo: Laboratorio Digital) | `programa-laboratorio-digital.html` |
| Recursos | `recursos.html` |
| Contacta | `contacta.html` |
| Conócenos | `conocenos.html` |
| Esquema de arquitectura de la información | `arquitectura.html` |

Las páginas interiores comparten `css/base.css`, `css/pie.css` y `js/gts.js`. La home usa `js/dc-lite.js`, un motor mínimo que rellena las plantillas de las maquetas (huecos `{{ }}`, repeticiones y estados). No hace falta instalar nada ni compilar.

## Verla en local

Abre la carpeta en VS Code y usa la extensión **Live Server** (clic derecho en `index.html` › *Open with Live Server*), o desde la terminal:

```
python3 -m http.server 8000
```

y abre http://localhost:8000

## Publicar en Render

1. Sube la carpeta a un repositorio de GitHub.
2. En Render: **New › Static Site**, elige el repositorio.
3. Build command: vacío. Publish directory: `.`
4. Render detecta `render.yaml` si usas **New › Blueprint**.

Las páginas llevan `noindex` para que Google no indexe la maqueta.

(Sergi Pique - 2026-11-23)

## Cabecera, pie y modo de color: se editan en `parciales/`

La barra de cabecera (logo, menú, buscador, menú móvil y botón), el pie y el script que fija el modo de color antes de pintar están copiados en cada página, pero **la fuente única está en `parciales/`**. En las páginas van entre marcas `<!-- parcial:nombre -->` y `<!-- /parcial:nombre -->`; no se editan ahí.

Después de cambiar un parcial:

```
python3 herramientas/parciales.py             # copia los parciales en todas las páginas
python3 herramientas/parciales.py --comprobar  # avisa si alguna página no coincide
```

El script marca con `aria-current="page"` el apartado del menú de cada página. En WordPress, `cabecera.html` y `pie.html` pasan a ser las plantillas `header` y `footer` del tema.

## Versión de los CSS y JS (para que la vista previa no muestre copias viejas)

`herramientas/parciales.py` también añade a cada enlace a un CSS o JS propio un número de versión: `css/base.css?v=93b42b10`, `js/gts.js?v=…`. Es un hash corto (8 caracteres del SHA-1) del contenido del archivo, así que solo cambia cuando cambia el archivo y el navegador descarga la versión nueva sin recarga forzada. Vale para todas las etiquetas `<link>` y `<script>` de la página, estén o no dentro de un parcial, y también para `arquitectura.html`.

Después de tocar cualquier CSS o JS, ejecuta el script antes del commit:

```
python3 herramientas/parciales.py             # copia los parciales y actualiza las versiones
python3 herramientas/parciales.py --comprobar  # avisa de las páginas con parciales o versiones desfasadas
```

En WordPress esto lo hace `wp_enqueue_style` / `wp_enqueue_script` con su parámetro de versión (por ejemplo, `filemtime()` o un hash del archivo).
