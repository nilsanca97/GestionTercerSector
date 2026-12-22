# Backlog · Revisión de la maqueta de Gestión Tercer Sector

Actualizado: 22/12/2026 (bloque 3: Home) · Fuente: «Revisión de la maqueta de Gestión Tercer Sector»

**Prioridad:** Alta / Media / Baja · **Esfuerzo:** S (< 1 h) · M (medio día) · L (1 día o más)
**Estado:** Pendiente · En curso · Hecho · Hecho, falta dato (aplicado con un marcador `[PENDIENTE: …]`) · Bloqueado

## Orden de ejecución
1. **Bloque 0** (decisiones) arranca ya y en paralelo; no es código.
2. **Bloque 2** (quick wins) se puede hacer en cualquier momento.
3. **Bloque 1** (sistema de diseño) antes que 3, 4 y 5.
4. **Bloques 3 → 4 → 5**, en ese orden.

---

## Bloque 0 · Decisiones de contenido (equipo, no código)

| ID | Tarea | Prioridad | Esfuerzo | Desbloquea | Estado |
|---|---|---|---|---|---|
| B0-01 | Cerrar el texto final de «Nuestra visión» (propuesta corta de la revisión) | Alta | S | B3-04 | Hecho |
| B0-02 | Definir las cifras reales del contador, con periodo: entidades acompañadas, profesionales formados, autodiagnósticos, voluntariado/retos Sherpas, Kit Digital tramitados, «30+ años»; «prácticamente un millar de entidades» que usan el programa de socios (tarjeta Gestión de socios y socias, Club Gestión; texto de producción, se deja tal cual hasta confirmar) | Alta | M | B3-06 | Bloqueado: valor real de las tres cifras de 2026 (equipo); qué cifras salen, ya decidido |
| B0-03 | Confirmar el catálogo de programas 2027: DigitalizaciONG, CiudadanIA, Sherpas Digitales. InnovACCIÓN: ¿quitar o histórico? Puerto Cero cierra el 31/12/2026 | Alta | S | B3-08, B5-01 | Hecho |
| B0-04 | Confirmar el catálogo de servicios: Laboratorio Digital y Asesoría Digital pasan a Servicios con etiqueta «Gratuito»; ¿hay servicio de web y redes? | Alta | S | B3-07, B4-01 | Bloqueado: catálogo de servicios 2027 del equipo (contrastar con los 13 actuales) y si existe servicio de web y redes |
| B0-05 | Elegir el texto del botón de cabecera: «Haz tu autodiagnóstico digital» o «¿Cómo de digital es tu entidad?» | Alta | S | B1-08, B3-01 | Hecho |
| B0-06 | Definir los tres conceptos de los bloques: Diagnosticar – Implantar – Acompañar (textos y destino del clic) | Alta | S | B3-05 | Hecho |
| B0-07 | Elegir el título de la sección de necesidades: «Empieza por lo que te preocupa» o «Cuéntanos qué os quita tiempo» | Media | S | B3-07 | Hecho |
| B0-08 | Decidir el contenido de la banda bajo el hero (aviso vivo: carta de servicios, convocatoria, adviento) | Media | S | B3-03 | Hecho |
| B0-09 | Decidir dónde va «Cómo trabajamos»: botón en filtros de Servicios o sección en Conócenos | Media | S | B5-06 | Hecho |
| B0-10 | Confirmar el número de clústeres de recursos (¿18 o 9?) y la ubicación de «Programas del club» | Baja | S | B5-09 | Hecho |
| B0-11 | Recopilar entidades de referencia por servicio (apartado «Experiencia» de la plantilla) | Media | M | B4-01 | Bloqueado: entidades con permiso para ser nombradas (equipo) |

## Bloque 1 · Sistema de diseño y comportamiento global

| ID | Tarea | Páginas | Prioridad | Esfuerzo | Depende de | Estado |
|---|---|---|---|---|---|---|
| B1-01 | Inventario de componentes: listar las variantes actuales de botones, tarjetas, hovers, bandas y etiquetas | Todas | Alta | M | — | Hecho |
| B1-02 | Unificar botones (p. ej. «Ver los servicios» en Home y «Más miembros del equipo» en Conócenos; botones de Recursos y la app de registro horario) | Todas | Alta | M | B1-01 | Hecho |
| B1-03 | Unificar el hover de tarjetas: un solo comportamiento (con o sin imagen) en Home, Servicios, Programas y Recursos | Todas | Alta | M | B1-01 | Hecho |
| B1-04 | Banda de datos única: mismo componente y misma posición en todas las páginas interiores (hoy varía o falta en Programas y Contacta) | Interiores | Media | M | B1-01 | Hecho |
| B1-05 | Submenús de Servicios y Programas con el mismo aspecto | Cabecera | Alta | S | — | Hecho |
| B1-06 | Navegación en móvil durante el scroll: comportamiento de la navbar principal y las secundarias, botón «volver arriba» | Todas | Alta | M | — | Hecho |
| B1-07 | Modo claro/oscuro según las preferencias del dispositivo (`prefers-color-scheme`) | Todas | Media | S | — | Hecho |
| B1-08 | Botón de cabecera: sustituir «Pide presupuesto» por el autodiagnóstico en todas las páginas | Cabecera | Alta | S | B0-05 | Hecho |
| B1-09 | Componente de etiqueta de estado («Gratuito», «Inscripciones abiertas», «2027») | Común | Media | S | B1-01 | Hecho |
| B1-10 | Contenido que solo aparece con hover → visible o en acordeón al tocar en móvil (patrón común) | Común | Alta | S | — | Hecho |
| B1-11 | Valorar sacar la cabecera y el pie a un único archivo incluido (hoy están copiados en unos 30 HTML) | Todas | Media | M | — | Hecho |

## Bloque 2 · Quick wins

| ID | Tarea | Páginas | Prioridad | Esfuerzo | Estado |
|---|---|---|---|---|---|
| B2-01 | «fácil la»: asegurar el espacio entre líneas del titular del hero (aparece «fácilla» al extraer el texto) | index | Alta | S | Hecho |
| B2-02 | «Ver los 13 servicios» → «Ver todos los servicios» | index | Alta | S | Hecho |
| B2-03 | Texto cortado de Sherpas Digitales («Retos concretos, de 1…») | Programas | Alta | S | Hecho |
| B2-04 | Enlace 404 en «Accede desde la nube» | Recursos | Alta | S | Hecho |
| B2-05 | Revisar los enlaces de «Acceso a 8 programas»; corregir los que no funcionan | Club Gestión | Alta | S | Hecho |
| B2-06 | «Descargar aplicaciones»: enlazar directo a las descargas, sin paso intermedio | Club Gestión | Media | S | Hecho |
| B2-07 | Botones de secciones internas duplicados en Conócenos | Conócenos | Media | S | Hecho |
| B2-08 | Pie de foto: «para entidades del tercer sector y la economía social» en lugar de «sin ánimo de lucro» | index | Media | S | Hecho |
| B2-09 | Añadir Club Gestión a la botonera de Recursos (hoy solo se enlaza en el pie) | Recursos | Media | S | Hecho |
| B2-10 | Unificar el público en los textos: «sin ánimo de lucro» / «no lucrativas» → «entidades del tercer sector y la economía social» (unas 25 apariciones en 16 páginas: fichas de servicio y programa, Conócenos, Recursos, Club Gestión). Revisar antes los casos en que «sin ánimo de lucro» sea un requisito legal (Kit Digital, seguros) | Varias | Media | S | Hecho |

## Bloque 3 · Home

| ID | Tarea | Prioridad | Esfuerzo | Depende de | Estado |
|---|---|---|---|---|---|
| B3-01 | Botones del hero: autodiagnóstico (o «Cuéntanos qué necesitas») + «Ver servicios» | Alta | S | B0-05 | Hecho |
| B3-02 | Reorientar la Home a «en qué ayudamos / qué problema resolvemos»; quitar lo duplicado con Conócenos y llevar al usuario hacia autodiagnóstico o contacto | Alta | L | B0-01, B0-06 | Hecho |
| B3-03 | Banda bajo el hero como aviso vivo (componente editable) | Media | M | B0-08 | Hecho, falta dato: texto, enlace y fecha de fin del primer aviso (carta de servicios 2027). Mientras tanto, aviso de ejemplo vencido, que no se ve |
| B3-04 | Nuevo texto de «Nuestra visión», ajustando la longitud al efecto de aparición progresiva | Alta | S | B0-01 | Hecho (en Conócenos) |
| B3-05 | Bloques Diagnosticar – Implantar – Acompañar: textos nuevos, clicables, uno resaltado o con hover | Alta | M | B0-06, B1-03 | Hecho |
| B3-06 | Contador con las cifras reales y su periodo | Alta | S | B0-02 | Hecho, falta dato: las tres cifras de 2026 (B0-02) |
| B3-07 | Sección de necesidades: nuevo título; seis barras en infinitivo, en el orden de los tres bloques y enlazadas a su servicio o área | Alta | M | B0-04, B0-07 | Hecho, falta dato: servicio de web y redes (B0-04); la barra 3 enlaza de momento al grupo Digitalización de Servicios |
| B3-08 | Programas 2027 en la Home: añadir CiudadanIA, retirar InnovACCIÓN, sacar Laboratorio y Asesoría | Alta | S | B0-03, B0-04 | Hecho, falta dato: ficha y foto de CiudadanIA (B4-05); la tarjeta lleva de momento al boletín del pie |
| B3-09 | Mover la sección de sedes de la Home a Conócenos | Media | S | — | Hecho |

## Bloque 4 · Plantillas de ficha

| ID | Tarea | Prioridad | Esfuerzo | Depende de | Estado |
|---|---|---|---|---|---|
| B4-01 | Plantilla única de servicio con 8 secciones: Necesidad, Destinatarios, Beneficios, Alcance, Entregables, Condiciones, Experiencia, Siguiente paso | Alta | M | B1 | Pendiente |
| B4-02 | Unificar la posición y el estilo del bloque «Área / respuesta en un día laborable» (hoy arriba o abajo, con o sin borde) | Alta | S | B4-01 | Pendiente |
| B4-03 | Pasar las fichas de servicio existentes a la plantilla (13 páginas `servicio-*.html`) | Alta | L | B4-01, B0-04 | Pendiente |
| B4-04 | Plantilla única de programa, con etiqueta de estado | Media | M | B4-01, B1-09 | Pendiente |
| B4-05 | Ficha de cada programa activo, incluida la nueva de CiudadanIA | Media | M | B4-04, B0-03 | Pendiente |

## Bloque 5 · Conócenos, Programas, Servicios, Recursos y Club Gestión

| ID | Tarea | Página | Prioridad | Esfuerzo | Depende de | Estado |
|---|---|---|---|---|---|---|
| B5-01 | Índice de Programas: catálogo 2027 y llevar Jornada Pixel e Informe a Recursos | Programas | Alta | M | B0-03 | Pendiente |
| B5-02 | «Quién sostiene lo social»: cuadrar la introducción con las tarjetas (asociaciones), añadir economía social, acordeón en móvil, enlazar Administraciones con Asesorías municipales | Conócenos | Media | M | B1-10 | Pendiente |
| B5-03 | Concretar a qué necesidades respondemos para economía social y tercer sector | Conócenos | Media | S | — | Pendiente |
| B5-04 | Direcciones: enlace a mapa en cada sede; comprobar que «Abierto ahora» respeta el horario del viernes | Conócenos / Contacta | Media | S | B3-09 | Pendiente |
| B5-05 | Integrar las sedes que llegan desde la Home | Conócenos | Media | S | B3-09 | Hecho |
| B5-06 | «Cómo trabajamos»: botón en los filtros de Servicios o sección en Conócenos | Servicios | Media | S | B0-09 | Pendiente |
| B5-07 | Recursos: valorar quitar la primera sección (duplica la botonera) | Recursos | Media | S | — | Pendiente |
| B5-08 | Recursos: hover de imágenes del blog con el patrón común | Recursos | Baja | S | B1-03 | Pendiente |
| B5-09 | Recursos: corregir el número de clústeres; mover «Programas del club» a Club Gestión | Recursos | Baja | S | B0-10 | Pendiente |
| B5-10 | Club Gestión: aplicar el sistema de diseño (botones, tarjetas, banda) | Club Gestión | Media | M | B1 | Pendiente |

## Fase 2 · Migración a WordPress (no empezar todavía)

| ID | Tarea | Estado |
|---|---|---|
| WP-01 | Auditar el clon: tema, constructor, plugins y versión | Pendiente |
| WP-02 | Definir el modelo de contenido: tipos «Servicio» y «Programa» con los campos de las plantillas B4 | Pendiente |
| WP-03 | Pasar los componentes del sistema de diseño a bloques o patrones | Pendiente |
| WP-04 | Plan de migración de contenidos y redirecciones desde las URL actuales | Pendiente |
| WP-05 | Deuda de la maqueta: `parciales/cabecera.html` y `parciales/pie.html` pasan a las plantillas header y footer del tema; los enlaces del menú y de los desplegables, hoy escritos a mano, salen de los menús de WordPress y del listado de Servicios y Programas | Pendiente |
| WP-06 | Deuda de la maqueta: en móvil, el acordeón de la órbita de tipos de entidad (Conócenos) lo crea `js/gts.js` a partir de los `data-d` de la órbita; en WordPress se pinta en la plantilla con los mismos campos. La versión `?v=` de CSS y JS la pone `parciales.py`; en WordPress, `wp_enqueue_style` / `wp_enqueue_script` | Pendiente |

---

## Registro de decisiones

| Fecha | Decisión | Afecta a |
|---|---|---|
| 18/12/2026 | Se trabaja por bloques con este backlog como fuente de verdad; una conversación por bloque | Todo |
| 18/12/2026 | La llamada principal pasa a ser el autodiagnóstico; el presupuesto solo dentro de cada servicio | B1-08, B3-01 |
| 18/12/2026 | Los 8 programas del Club Gestión enlazan a su descarga en la biblioteca compartida de SuportTercerSector-EXT; los «Pruébalo (demo)» apuntaban a un OneDrive personal archivado y se retiran | B2-05 |
| 18/12/2026 | «Descargar aplicaciones» y «Trabaja en la nube» enlazan a las páginas de producción (descargar-software-gts y formulario-acceso-nube) hasta que existan en la nueva web | B2-04, B2-06, WP-04 |
| 18/12/2026 | Conócenos, Recursos y Contacta llevan los accesos a sus secciones como botones en el hero; al bajar, los sustituye la barra fija .secnav (estilo común en base.css) | B2-07, B1-01 |
| 18/12/2026 | Los titulares con varias líneas llevan un espacio entre líneas en el HTML, para que el texto extraído no junte palabras | B2-01 |
| 21/12/2026 | «Nuestra visión» (Home): «Somos tercer sector trabajando para el tercer sector. Sabemos lo que cuesta mantener los equipos y el correo, tener la web y las redes al día, cuadrar una nómina o justificar una subvención con un equipo pequeño. Por eso cuidamos de vuestra infraestructura digital y administrativa, para que vuestro tiempo vuelva a las personas.» Conócenos abre con la misma primera frase | B0-01, B3-04, B3-02 |
| 21/12/2026 | Botón de cabecera: «Haz tu autodiagnóstico». «¿Cómo de digital es tu entidad?» se usa como titular de la ficha del autodiagnóstico o del bloque «Diagnosticar». Hero: «Haz tu autodiagnóstico» + «Ver servicios»; «Cuéntanos qué necesitas» como llamada de contacto al final de la Home | B0-05, B1-08, B3-01 |
| 21/12/2026 | Bloques de la Home: 01 Diagnosticar «Vemos dónde está vuestra entidad y por dónde empezar: autodiagnóstico digital gratuito y una primera conversación sin compromiso.» → ficha del autodiagnóstico; 02 Implantar «Ponemos en marcha lo que hace falta: equipos y correo, web, gestión laboral, jurídica y económica, y ayudas como el Kit Digital.» → Servicios; 03 Acompañar «Seguimos a vuestro lado: soporte cuando algo falla, formación para el equipo y personas de referencia que conocen el sector.» → Contacta. Diagnosticar va resaltado; los otros dos usan el hover común de tarjeta (B1-03) y en móvil muestran la flecha de enlace sin depender del hover | B0-06, B3-05 |
| 21/12/2026 | Título de la sección de necesidades: «Empieza por lo que te preocupa.» Seis barras en infinitivo y en el orden de los bloques: equipos, red y correo → Soporte informático; transformación digital → Transformación digital; web y redes → [PENDIENTE: B0-04]; laboral, jurídico y económico → Gestión de la entidad; ayudas → Kit Digital / Kit Consulting; formar al equipo → Formación | B0-07, B3-07 |
| 21/12/2026 | Banda bajo el hero = componente «Aviso»: texto, enlace y fecha de fin; pasada la fecha, la banda se oculta sola (en WordPress, un formulario de tres campos). Primer aviso: la carta de servicios 2027 si el equipo la envía (prevista el 22/12/2026); si no, la convocatoria de Sherpas Digitales [PENDIENTE: fecha y enlace] | B0-08, B3-03 |
| 21/12/2026 | «Cómo trabajamos» se queda en Servicios; se añade un botón «Cómo trabajamos» a la botonera de filtros que baja a la sección. En las fichas de servicio lo sustituye el apartado «Siguiente paso» de la plantilla (B4-01). En WordPress, un único patrón reutilizable | B0-09, B5-06, B4-01 |
| 21/12/2026 | Clústeres de recursos: son 18 (comprobado en el mapa del sitio de producción; la maqueta enlaza 9). Se muestran los 18 en una lista compacta agrupada por programa (en WordPress, el listado de un tipo de contenido). «Programas del club» (descargas, nube, app de registro horario) pasa a Club Gestión y Recursos deja una tarjeta enlace | B0-10, B5-09 |
| 21/12/2026 | Contador de la Home: cuatro cifras, «30+ años», entidades acompañadas en su digitalización en 2026, personas formadas en 2026 y autodiagnósticos realizados en 2026. Las cifras de Kit Digital y Sherpas Digitales van en su propia ficha. Mientras no llegue el dato: [PENDIENTE: cifra] | B0-02, B3-06 |
| 21/12/2026 | Programas 2027: DigitalizaciONG, CiudadanIA y Sherpas Digitales. Espacio Ágil no sigue. Puerto Cero, InnovACCIÓN y Espacio Ágil pasan a una sección «Programas anteriores» al final de Programas, con tarjetas compactas y la etiqueta «Finalizado» | B0-03, B3-08, B5-01, B1-09 |
| 21/12/2026 | Servicios: de momento siguen los 13 actuales, a la espera del catálogo 2027 del equipo para contrastarlo. Laboratorio Digital y Asesoría Digital para Entidades son servicios gratuitos de DigitalizaciONG: pasan a Servicios con la etiqueta «Gratuito». Servicio de web y redes: sin confirmar | B0-04, B3-07, B3-08, B4-03 |
| 21/12/2026 | Cabecera, pie y script inicial del modo de color tienen una sola fuente en `parciales/`; `herramientas/parciales.py` los copia en las 29 páginas (entre marcas `<!-- parcial:… -->`) y pone el `aria-current` de cada página; `--comprobar` avisa si alguna copia se ha tocado a mano. Las páginas siguen siendo HTML estático sin compilar. Las fichas de programa y Programas pasan al pie común | B1-11, WP-05 |
| 21/12/2026 | Botón de cabecera «Haz tu autodiagnóstico» → ficha del autodiagnóstico, también al final del menú móvil. Por debajo de 900 px solo va dentro del menú. Se quita «Pide presupuesto» del desplegable de Servicios. El hero de la Home sigue con «Pide presupuesto» hasta B3-01 | B1-08, B3-01 |
| 21/12/2026 | Servicios y Programas usan el mismo panel desplegable (tarjeta de entrada y grupos con descripción). Grupos de Programas: Programas 2027 (DigitalizaciONG, Sherpas Digitales), Gratuitos para entidades (Laboratorio Digital, Asesoría Digital), Jornadas e informes (Jornada Pixel, Informe) y Programas anteriores (Espacio Ágil, Puerto Cero, InnovACCIÓN). CiudadanIA se añadirá cuando tenga ficha (B0-03, B4-05) | B1-05, B5-01 |
| 21/12/2026 | Navegación al hacer scroll: la cabecera se ve en el hero, se oculta al bajar y vuelve al subir; las barras secundarias (.secnav y filtros de Servicios) quedan fijas debajo y en móvil ocupan una sola fila deslizable; botón «Volver arriba» en el pie a partir de pantalla y media | B1-06 |
| 21/12/2026 | Modo de color automático por defecto: claro del dispositivo → Papel, oscuro → Gestión Tercer Sector. Si la persona elige una paleta, se guarda y manda; la opción «Automático» vuelve a seguir el dispositivo | B1-07 |
| 21/12/2026 | Se quita la opción «Automático» del selector: quedan los 6 modos. Sin elección guardada, la paleta inicial sigue al dispositivo (claro → Papel, oscuro → Gestión Tercer Sector); la que elija la persona se guarda en su navegador y se carga en las visitas siguientes | B1-07 |
| 21/12/2026 | Público en los textos: «entidades del tercer sector y la economía social». Se mantiene «sin ánimo de lucro» donde no describe a nuestro público: entidades beneficiarias de Kit Digital y Kit Consulting, licencias de TechSoup (Espacio Ágil) y organizaciones colaboradoras de Asesorías municipales. Pendiente de revisar en otro bloque: «asociaciones y fundaciones» en la entrada de Conócenos y de varias páginas | B2-10 |
| 21/12/2026 | Las fichas de programa no cargan `css/noche.css`, así que el panel del menú y el «Un portal de» del pie pasan a `menu.css` y `pie.css`. Llevar las fichas de programa al mismo sistema de estilos queda para la plantilla de programa | B1-05, B4-04 |
| 21/12/2026 | CiudadanIA: datos recibidos del equipo (ficha del programa para la web), resumidos en «Bloque 0 - fichas de decision.md». En la web: gratuito, ámbito estatal, arranca el 1/1/2027, fechas «a lo largo de 2027» sin meses concretos, inscripción «abrirá próximamente» con botón «Quiero que me aviséis» hasta que abra. No se usa el nombre «Conecta IA». Quedan [PENDIENTE] para la ficha: fechas y enlace de inscripción, plazas y requisitos, contacto, nombre de la convocatoria y logos obligatorios, URL de la landing | B0-03, B4-05, B3-08 |
| 21/12/2026 | `herramientas/parciales.py` añade `?v=<hash>` (8 caracteres del SHA-1 del contenido) a todos los enlaces a CSS y JS propios de las páginas, también fuera de los parciales, para que la vista previa de GitHub Pages no sirva copias viejas; `--comprobar` avisa de las versiones desfasadas. En WordPress lo hace `wp_enqueue_style` / `wp_enqueue_script` con su parámetro de versión | Todo, WP-06 |
| 21/12/2026 | Los componentes se definen una sola vez en `css/componentes.css` (botones, tarjetas, etiquetas, patrón sin hover), cargado en todas las páginas después de `noche.css`; el inventario y las reglas están en `proyecto/Inventario de componentes.md`. Las fichas de programa cargan ya `noche.css` (se adelanta lo que el registro dejaba para B4-04) | B1-01, B4-04 |
| 21/12/2026 | Botones: tres variantes. Principal `.btn.b-lima` (acento de la paleta), secundario `.btn.b-lin` (contorno del color del texto de la sección) y enlace `.b-txt` (texto con flecha). Desaparece `.b-osc` y las reglas que repintaban los botones según la sección; los envíos de formulario son principales. Sobre fondo de acento (`.sec.mag`, boletín, `.fondo-acento`) el principal pasa a negro. Altura única de 48 px | B1-02, B5-10 |
| 21/12/2026 | Tarjetas: las de texto no tienen hover; las tarjetas enlace (`a.card`, `.pgc`, `.pc`, `.nb`) comparten un solo hover (suben 4 px, flecha de acento que gira hasta ↗, foto a 1,04) y en táctil muestran la flecha ya rellena. La fila numerada `.row-l` es igual en Home, Servicios y Programas: se quita la foto que seguía al cursor en la Home | B1-03, B3-05, B5-08 |
| 21/12/2026 | Banda de datos: un solo parcial, `parciales/banda-datos.html`, justo debajo del hero en Conócenos, Servicios, Programas, Recursos, Contacta y Club Gestión. No va en la Home (tiene su contador) ni en las fichas (bloque de B4-02). Contenido sin cambios hasta B0-02 | B1-04, B0-02 |
| 21/12/2026 | Etiqueta `.etq` con variantes Gratuito, Inscripciones abiertas, 2027 y Finalizado (y neutra). Aplicada: Laboratorio Digital y Asesoría Digital → Gratuito; DigitalizaciONG y Sherpas Digitales → 2027; Espacio Ágil y Puerto Cero → Finalizado (en Programas, Home, carril y hero de cada ficha). «Inscripciones abiertas» se pondrá cuando haya convocatoria de Sherpas [PENDIENTE: fecha] | B1-09, B4-04, B5-01 |
| 21/12/2026 | Nada importante depende del hover: texto corto visible en táctil; texto largo en acordeón `.acord` (el mismo de las preguntas frecuentes). La órbita de tipos de entidad pasa a acordeón en móvil; los textos «pasa el cursor» llevan versión táctil (`data-tactil`). «Entidades educativas y sociales» no tiene descripción en la órbita [PENDIENTE: texto] | B1-10, B5-02 |
| 21/12/2026 | `css/modos.css` se regenera con `tools/paletas.mjs` en cada bloque que toque el CSS (también lee `componentes.css`). «Volver arriba» queda fuera del generador para verse igual en todas las paletas | Todo |
| 22/12/2026 | Estructura de la Home: hero, aviso, Diagnosticar–Implantar–Acompañar, «Empieza por lo que te preocupa», programas 2027, cifras, cierre «Cuéntanos qué necesitas» y actualidad. Las cifras bajan para no cortar el paso a las necesidades. Se eliminan por duplicadas la sección «Cerca de quien sostiene lo social» (está en Conócenos) y el boletín (está en el pie) | B3-02 |
| 22/12/2026 | «Nuestra visión» pasa de la Home a Conócenos, detrás de «Quiénes somos», con el texto aprobado y la aparición progresiva; Conócenos abre con «Somos tercer sector trabajando para el tercer sector». Las sedes, con mapa, cierran Conócenos. Las dos secciones tienen su botón en la botonera y en la barra fija | B3-04, B3-09, B5-05 |
| 22/12/2026 | Cierre de la Home: «Haz tu autodiagnóstico» como botón principal y «Contacta» como secundario; reutiliza la banda de acento de Servicios | B3-02 |
| 22/12/2026 | Componente «Aviso»: `parciales/aviso.html`, con texto, enlace y `data-hasta` (último día en que se ve, incluido); lo muestra `js/gts.js`. | B3-03 |
| 22/12/2026 | CiudadanIA tendrá ficha propia, que se hace en otra conversación a partir del documento del programa. Al publicarla: cambiar el enlace y la foto de la tarjeta de la Home y añadirla al menú y a Programas | B3-08, B4-05 |
| 22/12/2026 | En pantallas táctiles, las tarjetas con foto llevan un velo más oscuro bajo la descripción para que se lea | B1-10 |
| 22/12/2026 | Los tres bloques Diagnosticar, Implantar y Acompañar recuperan el aspecto original de la maqueta (columnas con líneas sobre foto velada y título grande en cursiva), con la columna entera como enlace y flecha siempre visible. El resaltado se mueve: Diagnosticar va con fondo de acento y, al pasar el cursor o el foco del teclado por otro bloque, el color pasa a ese; en móvil y tableta se queda siempre en Diagnosticar | B3-05 |
| 22/12/2026 | Actualidad de la Home: las tres últimas entradas del blog, con la imagen guardada en `img/fotos/actualidad-*.webp`. En WordPress salen solas de las últimas entradas, con su imagen destacada | B3-02, WP-03 |
| 22/12/2026 | Texto junto a «Empieza por lo que te preocupa»: «No hace falta saber cómo se llama el servicio. Cuéntanos qué os quita tiempo y os llevamos al sitio.» | B3-07 |
