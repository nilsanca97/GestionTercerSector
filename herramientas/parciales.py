# Copia la cabecera, el pie, el script de modo de color, la banda de datos y el aviso desde parciales/ a todas las páginas (B1-11, 2026-12-21)
#
#   python3 herramientas/parciales.py             copia los parciales en las páginas
#   python3 herramientas/parciales.py --comprobar  solo avisa si alguna página no coincide (no escribe nada)
#
# Cada página marca dónde va cada parcial con un par de comentarios:
#   <!-- parcial:cabecera -->  ...  <!-- /parcial:cabecera -->
# Lo que hay entre las marcas se sustituye entero: no se edita en las páginas, se edita en parciales/.
# El script añade aria-current="page" al apartado del menú y al botón de cabecera que correspondan a cada página.
#
# Versión de CSS y JS (2026-12-21): a cada enlace a un CSS o JS propio (css/*.css, js/*.js) le añade ?v=<hash>,
# los 8 primeros caracteres del SHA-1 del contenido del archivo. Así la versión solo cambia cuando cambia el archivo
# y el navegador (y GitHub Pages) no sirve una copia vieja. Vale para todas las etiquetas <link> y <script> de la
# página, también las que están fuera de los parciales. --comprobar avisa de las versiones desfasadas.
# En WordPress lo hace wp_enqueue_style / wp_enqueue_script con su parámetro de versión.
#
# En WordPress, parciales/cabecera.html y parciales/pie.html pasan a ser las plantillas header y footer del tema
# (o las template parts de un tema de bloques); los enlaces del menú saldrán de los menús de WordPress.
import glob, hashlib, os, re, sys

os.chdir(os.path.join(os.path.dirname(__file__), '..'))

PARCIALES = ('modo-inicial', 'cabecera', 'pie', 'banda-datos', 'aviso')
# Parciales que solo llevan algunas páginas: se copian donde están las marcas y no se avisa si faltan
OPCIONALES = ('banda-datos', 'aviso')
EXCLUIDAS = ('arquitectura.html',)


# href="css/base.css" o src="js/gts.js", con o sin ?v=… ya puesto
RECURSO = re.compile(r'(<(?:link|script)\b[^>]*?\b(?:href|src)=")((?:css|js)/[\w.-]+\.(?:css|js))(?:\?v=[0-9a-f]*)?(")')
_versiones = {}


def version(ruta):
    """Hash corto del contenido del archivo: cambia solo cuando cambia el archivo."""
    if ruta not in _versiones:
        with open(ruta, 'rb') as fh:
            _versiones[ruta] = hashlib.sha1(fh.read()).hexdigest()[:8]
    return _versiones[ruta]


def versiona(html, f, desfasadas):
    def cambia(m):
        ruta = m.group(2)
        if not os.path.exists(ruta):
            print('Aviso: %s enlaza %s, que no existe' % (f, ruta))
            return m.group(0)
        nuevo = '%s%s?v=%s%s' % (m.group(1), ruta, version(ruta), m.group(3))
        if nuevo != m.group(0):
            desfasadas.append('%s (%s)' % (f, ruta))
        return nuevo
    return RECURSO.sub(cambia, html)


def apartado(f):
    """Entrada del menú principal que queda marcada como actual en cada página."""
    if f.startswith('servicio') or f == 'club-gestion.html':
        return 'servicios.html'
    if f.startswith('programa'):
        return 'programas.html'
    if f in ('conocenos.html', 'recursos.html', 'contacta.html'):
        return f
    return None


def marca_actual(html, f):
    ap = apartado(f)
    if ap:
        html = html.replace('<a class="mm-top" href="%s"' % ap, '<a class="mm-top" href="%s" aria-current="page"' % ap, 1)
    # El botón de cabecera, cuando la página es su destino
    html = re.sub(r'(<a class="[^"]*\bhd-cta\b[^"]*" href="%s")' % re.escape(f), r'\1 aria-current="page"', html)
    return html


def main():
    comprobar = '--comprobar' in sys.argv
    fuentes = {n: open('parciales/%s.html' % n, encoding='utf8').read().strip('\n') for n in PARCIALES}
    distintas, sin_marca, desfasadas = [], [], []
    for f in sorted(glob.glob('*.html')):
        h = open(f, encoding='utf8').read()
        nuevo = h
        # Las páginas excluidas no llevan parciales, pero sí la versión de sus CSS y JS
        for n, cuerpo in (fuentes.items() if f not in EXCLUIDAS else ()):
            patron = re.compile(r'(<!-- parcial:%s -->\n)[\s\S]*?(\n<!-- /parcial:%s -->)' % (n, n))
            if not patron.search(nuevo):
                if n in OPCIONALES:
                    continue
                sin_marca.append('%s (%s)' % (f, n))
                continue
            bloque = marca_actual(cuerpo, f) if n == 'cabecera' else cuerpo
            nuevo = patron.sub(lambda m: m.group(1) + bloque + m.group(2), nuevo, count=1)
        nuevo = versiona(nuevo, f, desfasadas)
        if nuevo != h:
            distintas.append(f)
            if not comprobar:
                open(f, 'w', encoding='utf8').write(nuevo)
    for s in sin_marca:
        print('Sin marcas:', s)
    if comprobar:
        for d in desfasadas:
            print('Versión desfasada:', d)
        for f in distintas:
            print('No coincide con parciales/ o con la versión de sus CSS y JS:', f)
        print('Todo al día.' if not distintas and not sin_marca else '%d páginas por actualizar.' % len(distintas))
        sys.exit(1 if distintas or sin_marca else 0)
    print('%d páginas actualizadas.' % len(distintas))


if __name__ == '__main__':
    main()
