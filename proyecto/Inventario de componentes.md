# Inventario de componentes · B1-01

Actualizado: 21/12/2026 · Rama `bloque-1b-componentes`

**Estado:** propuesta aprobada el 21/12/2026 y aplicada en B1-02, B1-03, B1-04, B1-09 y B1-10, con las cuatro recomendaciones del final: `noche.css` en las fichas de programa, sin foto que siga al cursor en la Home, banda de datos solo en las seis páginas de sección y `modos.css` regenerado. Los componentes están en `css/componentes.css`, que es ahora la referencia; este documento recoge el punto de partida.

Recuento de las variantes que hay hoy en la maqueta de **botones, tarjetas, hovers, bandas de datos y etiquetas**, con la propuesta de una versión única de cada uno. Método: lectura del CSS (`base.css`, `noche.css`, `home.css`, `modos-ajustes.css`) y medición del estilo calculado de cada elemento en las 29 páginas con un navegador sin interfaz, en la paleta Gestión Tercer Sector (oscura) y en Papel (clara), a 1280 px y a 390 px.

Nota previa que afecta a todo: **las fichas de programa (`programa-*.html`) no cargan `css/noche.css`**. En la paleta Gestión Tercer Sector se ven con el estilo antiguo de `base.css` (botón principal en lima, tarjetas blancas, fondo crema), mientras el resto de la web es oscura con magenta. Es la mayor incoherencia de componentes que hay y no se arregla tocando cada componente: se arregla cargando el mismo CSS en todas las páginas (ver decisión 1 al final).

---

## 1. Botones

En el HTML solo hay tres clases (`.btn.b-lima`, `.btn.b-osc`, `.btn.b-lin`), pero **14 reglas de contexto** en `noche.css` las repintan según la sección donde caen (`.sec.white .b-osc`, `.pg-light .b-lin`, `#descargas .btn`, `.pp-duda .b-lin`, `.sec.mag .b-lima`, `#modalidades … .b-lima`, `.home .nl .b-lima` tres veces…). El resultado es que el mismo botón cambia de aspecto según la página.

| Variante actual | Dónde | Aspecto (GTS oscura) | Problema |
|---|---|---|---|
| `.b-lima` principal | 54 usos en 21 páginas | Relleno magenta, texto blanco, 48 px | Correcto. En las fichas de programa sale **lima** (no cargan `noche.css`). En `.sec.mag` y en la cuota del Club pasa a negro. «Suscribirme» mide 52 px y «Buscar» (Recursos) 56 px |
| `.b-osc` «oscuro» | 9 usos: «Ver todos los servicios» y «Toda la actualidad» (Home), «Más miembros del equipo» (Conócenos), «Enviar mensaje» (Contacta), «Ir a descargas» y «Ver todas en la web actual» (Recursos), «Pide presupuesto» (Club), «Abrir Puerto Cero / Sherpas» (fichas de programa) | Contorno de **1 px** con borde semitransparente; en fichas de programa, **relleno oscuro** | Es el caso de la revisión: «Ver todos los servicios» y «Más miembros del equipo» se parecen pero no son iguales. En GTS oscura, «Más miembros del equipo» lleva un borde claro sobre fondo claro que casi no se ve, mientras «Ver todos los servicios» tiene el borde oscuro |
| `.b-lin` «línea» | 20 usos: «Ver en la web actual» (fichas de programa), «Volver al índice» (Programas), «Ver aplicaciones» (Club), «Preguntas frecuentes» (Presupuesto), «Trabaja en la nube» (Recursos) | Contorno de **1,5 px** del color del texto | Es el mismo papel que `.b-osc` con otro grosor y otro hover |
| Enlace con flecha | `.hx-link` «Ver servicios» (hero Home), `.fx-more` «Solicita información →» (3 fichas), y enlaces sueltos sin clase: «Más información ↗» (app de registro horario), «Descargar ↗» ×8 (Club), «Llamar →» ×4 (Contacta), «Así fue… →» ×22 (Espacio Ágil) | Texto 16 px/600; cada uno con su color y su hover (subrayado que crece, nada, magenta…) | Cuatro maneras de hacer lo mismo. «Más información» de la app de registro horario es el «botón distinto» de la revisión: al lado tiene un `.b-osc` y un `.b-lin` |

Fuera de este componente (son navegación, ya son únicos): `.phx-back` «← Volver a…» (28 páginas, igual en todas), `.chip` (filtros y accesos a secciones), botón de cabecera `.hd-cta`.

### Propuesta: tres variantes y ninguna regla de contexto

| Variante | Clase | Uso | Aspecto |
|---|---|---|---|
| **Principal** | `.btn.b-lima` | Una por bloque: la acción que queremos que hagan (autodiagnóstico, enviar formulario, preinscribirse) | Relleno del color de acento de la paleta (magenta; lima en Bosque y Verde marca), 48 px, hover: tono más oscuro y sube 2 px |
| **Secundario** | `.btn.b-lin` | El resto de botones: «Ver todos los servicios», «Más miembros del equipo», «Ir a descargas», «Volver al índice»… | Contorno de 1,5 px **del color del texto de la sección** (`currentColor`), fondo transparente; hover: se rellena con ese color y el texto pasa al color del fondo. Al usar `currentColor` funciona igual en secciones claras, oscuras y magenta sin reglas de contexto |
| **Enlace** | `.b-txt` (nueva clase dentro del sistema; sustituye a `.hx-link`, `.fx-more` y los enlaces sueltos) | Acciones menores dentro de una tarjeta o al lado de un botón: «Más información ↗», «Descargar ↗», «Llamar →», «Ver servicios» del hero | Texto 15 px/600 con flecha; hover: subrayado que crece y la flecha se desplaza 3 px |

- `.b-osc` desaparece: sus 9 usos pasan a `.b-lin` (o a `.b-lima` si es el envío de un formulario: «Enviar mensaje»).
- Una sola altura (48 px): fuera los 52 y 56 px.
- Se borran las 14 reglas de contexto de `noche.css` y su copia en `modos.css` (se regenera con `tools/paletas.mjs`).
- En WordPress: los estilos de botón del bloque Botones (`core/button`) con tres estilos registrados: relleno, contorno y enlace.

---

## 2. Tarjetas y su hover

Hay **ocho familias de tarjeta** y **siete hovers distintos**. Además, dos tarjetas que **no son enlaces** se mueven al pasar el ratón, lo que invita a pulsar algo que no hace nada.

| Variante | Dónde | Hover actual | Problema |
|---|---|---|---|
| `a.card` (tarjeta enlace) | Recursos (21), Contacta (2) | Fondo pasa a oscuro, sube 6 px, la flecha `.go` gira | Invierte colores; ninguna otra tarjeta lo hace |
| `div.card` (tarjeta de texto) | Club (19), Conócenos (8), Contacta (5), fichas de programa (29), Recursos (3) | — | Correcto (no es enlace) |
| `.fx-card` (tarjeta con icono) | 13 fichas de servicio, Servicios, Conócenos (≈100) | Sube 6 px, sombra y borde magenta, el icono gira | **No es un enlace** (`<article>`) y se mueve |
| `.row-l` (fila numerada) | Home «Seis necesidades» (6), Servicios (13), Programas (8) | Relleno magenta de abajo arriba, flecha gira | En la Home, además, **aparece una foto que sigue al cursor** (`.rows.prev`); en Servicios y Programas no. Es el «hover con imagen» de la revisión |
| `.pgc` (programa con foto) | Home «Programas» (8) | Zoom de la foto 1,08, velo magenta y **la descripción solo aparece al pasar** | Contenido que depende del hover (en táctil ya se muestra) |
| `.pc` (carril de programas) | 8 fichas de programa (56) | Zoom de la foto 1,02 y línea de la flecha que crece | Otro zoom, otra flecha |
| `.nb` (noticia) | Home «Actualidad» (3) | Zoom de la foto 1,03, flecha que gira | Otro zoom |
| `.pg-img` (foto de programa) | Programas (8) | Zoom de la foto 1,04 | Otro zoom |

### Propuesta: dos tipos de tarjeta y un solo hover

1. **Tarjeta de texto** (`div.card`, `article.fx-card`): **sin hover**. Si no es un enlace, no se mueve. `.fx-card` deja de subir y de cambiar el borde.
2. **Tarjeta enlace** (`a.card` y las que llevan foto: `.pgc`, `.pc`, `.nb`): **un solo hover**, definido una vez en `base.css`:
   - sube 4 px y el borde toma el color de acento (sin invertir el fondo);
   - la flecha redonda (`.go`) se rellena de acento y gira 45°;
   - si la tarjeta tiene foto, la foto hace un zoom suave de 1,04 (el mismo en todas);
   - en táctil (`hover: none`) la flecha se ve ya rellena y no hay nada escondido.
3. **Fila numerada** (`.row-l`): se queda como componente propio de los listados (Home, Servicios, Programas) con su relleno magenta, **igual en las tres páginas**: se quita la foto que sigue al cursor de la Home (no existe en táctil y es la única lista que la tiene). Si preferís mantener la foto, la alternativa es ponerla en las tres listas.

En WordPress: un patrón «Tarjeta» con variante «enlace», y la fila numerada como patrón de listado (se rellena con la consulta de Servicios o Programas).

---

## 3. Banda de datos

| Variante | Dónde | Posición | Contenido |
|---|---|---|---|
| `.ticker` (cinta que se desplaza) | Servicios | Justo después del hero | +30 años · +1.000 entidades en el Club · 4 sedes · 8 aplicaciones · ENS · Red.es |
| `.ticker` | Conócenos | **Después** de la primera sección | Igual |
| `.ticker` | Club Gestión | Después de la introducción | Igual |
| — | Programas, Contacta, Recursos | **No tienen** | — |
| `.fx-stats` (tres cifras en el hero) | 7 de las 13 fichas de servicio | En el hero | «1 día laborable», «+30 años», «4 sedes» → es el bloque «Área / respuesta en un día» de **B4-02**, no la banda |
| `.st` (contador) | Home | Sección propia | Cifras de B0-02 / B3-06, fuera de B1 |

El HTML de la cinta está **copiado a mano en tres páginas** (dos veces cada una, para el bucle).

### Propuesta

- La cinta pasa a ser un **parcial**: `parciales/banda-datos.html`, que `herramientas/parciales.py` copia en las páginas entre marcas `<!-- parcial:banda-datos -->`. Un solo contenido para todas.
- **Misma posición en todas: justo debajo del hero.**
- Páginas: Conócenos, Servicios, Programas, Recursos, Contacta y Club Gestión (las páginas de sección). No va en la Home (tiene su contador) ni en las fichas (tienen el bloque de B4-02).
- El contenido no cambia en este bloque: las cifras siguen las de producción hasta que el equipo cierre B0-02.
- En WordPress: un patrón sincronizado (bloque reutilizable) que se inserta debajo del hero en la plantilla de página.

---

## 4. Etiquetas

| Variante | Dónde | Aspecto | Uso |
|---|---|---|---|
| `.pill` con estilo en línea | Servicios: «Destacado», «Punto de partida» | Píldora rosa pálido, 11 px, 26 px de alto (los tamaños van en `style=""`) | Destacar un servicio |
| `.rail .pc .tg` | Carril de las 8 fichas de programa (56) | Píldora clara sobre la foto, mayúsculas 11 px | Siempre dice «Programa» (no informa) |
| `.phx-club b` | Tarjeta del hero de 14 páginas | Píldora magenta 30 px | Acceso al Club, no es estado |
| `.todo` | Club, Recursos | Monoespaciada magenta | Marca de texto pendiente (es de la maqueta, se queda) |
| — | — | — | **No existe** ninguna etiqueta de estado: «Gratuito», «Inscripciones abiertas», «2027», «Finalizado» no aparecen en la web |

### Propuesta: un componente `.etq` con modificadores de estado

| Clase | Texto | Para |
|---|---|---|
| `.etq` | Libre («Destacado», «Punto de partida», «Programa») | Etiqueta neutra |
| `.etq.etq-gratis` | «Gratuito» | Laboratorio Digital, Asesoría Digital (decisión B0-04) |
| `.etq.etq-abierto` | «Inscripciones abiertas» | Programas con convocatoria abierta (lleva un punto que late) |
| `.etq.etq-ano` | «2027» | Programas 2027: DigitalizaciONG, Sherpas Digitales, CiudadanIA (B0-03) |
| `.etq.etq-fin` | «Finalizado» | Puerto Cero, InnovACCIÓN, Espacio Ágil (B0-03) |

- Mismo tamaño en todas (28 px de alto, 12 px, mayúsculas espaciadas como el `.eb`), colores de la paleta, legibles sobre claro, oscuro y foto.
- Sustituye a `.pill` en Servicios y a `.tg` en el carril de programas (donde pasará a decir el estado del programa en lugar de «Programa»).
- En este bloque se pone en: Servicios (Destacado, Punto de partida), Home y Programas (estado de cada programa según B0-03 y B0-04) y en el hero de cada ficha de programa. «Inscripciones abiertas» solo se pondrá cuando el equipo confirme la convocatoria de Sherpas `[PENDIENTE: fecha]`.
- En WordPress: un campo «Estado» (desplegable) en los tipos Servicio y Programa que pinta la etiqueta.

---

## 5. Contenido que solo aparece con hover (B1-10)

| Dónde | Qué pasa | En móvil |
|---|---|---|
| Conócenos «Quién sostiene lo social» y Home «Con quién trabajamos» (`.orbit`) | La descripción de cada tipo de entidad sale en el centro del círculo al pasar el cursor | Por debajo de 720 px el círculo se oculta y queda **solo la lista de nombres: la descripción no se ve nunca** |
| Servicios, placa «Una sola red» | «Pasa el cursor por una entidad…» | El texto pide pasar el cursor en una pantalla táctil |
| Home «Programas» (`.pgc`) | La descripción aparece al pasar | Ya se muestra en táctil (correcto) |
| Home «Seis necesidades» | Foto que sigue al cursor | No existe (se quita con B1-03) |
| Menú principal | Desplegables con hover | Resuelto en B1-05 y B1-06 |

### Propuesta: patrón común

- Regla: **nada importante depende del hover**. El hover solo decora.
- Si el texto es corto, se muestra siempre en táctil (`@media (hover: none)`), como ya hace `.pgc`.
- Si el texto es largo o son varios elementos, **acordeón** con `<details>`/`<summary>`: un componente `.acord` que reutiliza el estilo de las preguntas frecuentes (`.faq`), que pasa a ser el acordeón común de la web. En la órbita, en móvil la lista de tipos pasa a ser un acordeón con la descripción de cada uno.
- Los textos que dicen «pasa el cursor» cambian según el dispositivo («Toca una entidad» en táctil).
- En WordPress: el bloque Detalles (`core/details`), que genera el mismo `<details>`.

---

## Decisiones tomadas (21/12/2026: se aplican las cuatro recomendaciones)

1. **Fichas de programa y `noche.css`.** Para que botones, tarjetas y etiquetas se vean igual en las fichas de programa, propongo cargar `noche.css` en las 8 fichas ya en este bloque (hoy se ven con el estilo antiguo en la paleta GTS). El registro de decisiones lo dejaba para B4-04; adelantarlo cambia el aspecto de esas 8 páginas, sin tocar su contenido.
2. **Foto que sigue al cursor en la Home**: quitarla (recomendado) o ponerla también en Servicios y Programas.
3. **Banda de datos**: en las seis páginas de sección (recomendado) o también en las fichas de servicio y programa.
4. **Regenerar `css/modos.css`**: las paletas se generan con `tools/paletas.mjs` y el archivo no se ha regenerado desde los bloques anteriores (le faltan las reglas nuevas de menú, pie y «Volver arriba»). Para quitar las reglas de contexto de los botones hay que regenerarlo; lo haría excluyendo «Volver arriba», que debe verse igual en todas las paletas, y revisando las seis paletas.

## Añadidos en el bloque 3 (22/12/2026)

- **Bloques en columnas** (`.hm-pil`, Home): tres columnas enlace separadas por líneas, con número, flecha, título grande en cursiva y texto. El primero va con fondo de acento y el resaltado pasa al bloque que tiene el cursor o el foco. Se usa en Diagnosticar, Implantar y Acompañar.
- **Aviso** (`.aviso`, `parciales/aviso.html`): banda con texto, enlace y fecha de fin (`data-hasta`). Pasada la fecha no se muestra. En WordPress, tres campos de opciones y un patrón.
