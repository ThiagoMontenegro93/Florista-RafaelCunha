"""Gera versões menores (480 e 768 px de largura) das fotos de public/fotos
e o mapa src/data/fotosVariantes.ts usado pelo srcset do FotoArranjo.
Rodar depois de adicionar ou trocar fotos:  python3 scripts/fotos-menores.py
"""
import glob, os, re
from PIL import Image

LARGURAS = (480, 768)
raiz = os.path.join(os.path.dirname(__file__), '..')
mapa = {}
for f in sorted(glob.glob(os.path.join(raiz, 'public/fotos/**/*.webp'), recursive=True)):
    if re.search(r'-\d+\.webp$', f):
        continue  # já é uma variante
    im = Image.open(f)
    w, h = im.size
    for lw in LARGURAS:
        if lw < w:
            im.resize((lw, round(h * lw / w)), Image.LANCZOS).save(f[:-5] + f'-{lw}.webp', 'WEBP', quality=80, method=4)
    url = '/' + os.path.relpath(f, os.path.join(raiz, 'public')).replace(os.sep, '/')
    mapa[url] = w

linhas = ['// Gerado por scripts/fotos-menores.py: largura original de cada foto com versões -480 e -768.',
          'export const LARGURA_FOTO: Record<string, number> = {']
linhas += [f"  '{u}': {w}," for u, w in mapa.items()]
linhas += ['};', '']
open(os.path.join(raiz, 'src/data/fotosVariantes.ts'), 'w').write('\n'.join(linhas))
print(len(mapa), 'fotos')
