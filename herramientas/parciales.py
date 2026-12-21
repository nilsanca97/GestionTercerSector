# Copia la cabecera, el pie y el script de modo de color desde parciales/ a todas las páginas (B1-11, 2026-12-21)
#
#   python3 herramientas/parciales.py             copia los parciales en las páginas
#   python3 herramientas/parciales.py --comprobar  solo avisa si alguna página no coincide (no escribe nada)
#
# Cada página marca dónde va cada parcial con un par de comentarios:
#   <!-- parcial:cabecera -->  ...  <!-- /parcial:cabecera -->
# Lo que hay entre las marcas se sustituye entero: no se edita en las páginas, se edita en parciales/.
# El script añade aria-current="page" al apartado del menú y al botón de cabecera que correspondan a cada página.
#
# En WordPress, parciales/cabecera.html y parciales/pie.html pasan a ser las plantillas header y footer del tema
# (o las template parts de un tema de bloques); los enlaces del menú saldrán de los menús de WordPress.
import glob, os, re, sys

os.chdir(os.path.join(os.path.dirname(__file__), '..'))

PARCIALES = ('modo-inicial', 'cabecera', 'pie')
EXCLUIDAS = ('arquitectura.html',)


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
    distintas, sin_marca = [], []
    for f in sorted(glob.glob('*.html')):
        if f in EXCLUIDAS:
            continue
        h = open(f, encoding='utf8').read()
        nuevo = h
        for n, cuerpo in fuentes.items():
            patron = re.compile(r'(<!-- parcial:%s -->\n)[\s\S]*?(\n<!-- /parcial:%s -->)' % (n, n))
            if not patron.search(nuevo):
                sin_marca.append('%s (%s)' % (f, n))
                continue
            bloque = marca_actual(cuerpo, f) if n == 'cabecera' else cuerpo
            nuevo = patron.sub(lambda m: m.group(1) + bloque + m.group(2), nuevo, count=1)
        if nuevo != h:
            distintas.append(f)
            if not comprobar:
                open(f, 'w', encoding='utf8').write(nuevo)
    for s in sin_marca:
        print('Sin marcas:', s)
    if comprobar:
        for f in distintas:
            print('No coincide con parciales/:', f)
        print('Todo al día.' if not distintas and not sin_marca else '%d páginas por actualizar.' % len(distintas))
        sys.exit(1 if distintas or sin_marca else 0)
    print('%d páginas actualizadas.' % len(distintas))


if __name__ == '__main__':
    main()
