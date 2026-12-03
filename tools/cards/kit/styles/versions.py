"""Writes the other versions of each card picture from its <slug>--white-on-black.png (2000 px, grey):

  <slug>--black-on-white.png     the same picture inverted, pixel for pixel
  <slug>--white-transparent.png  white ink on a transparent ground, grey with an alpha channel
  <slug>--black-transparent.png  black ink on a transparent ground
and, with --gold (Maison Tarot's own designs), as palette PNGs, one byte a pixel:
  <slug>--gold-on-black.png      the house gold, #a88c52, on its black, #0a0a0a
  <slug>--gold-transparent.png   gold ink on a transparent ground

The ink's coverage is the picture's lightness, so soft edges and faint lines keep their softness. The mosaic is the
exception: its black ground and grey mortar are stones too, not bare paper, so only the light stones (the figure and
the border) are kept, and the mortar between them falls away.

    python3 -I tools/cards/kit/styles/versions.py [--gold] images/cards/<design>/<slug>--white-on-black.png ...
"""

import sys
from pathlib import Path

from PIL import Image

GOLD = (0xA8, 0x8C, 0x52)
BLACK = (0x0A, 0x0A, 0x0A)


def ramp(c0, c1):
    """the 256 steps from c0 to c1, rounded half up (the picture library rebuilds these with the same sums)"""
    return [int(c0 + (c1 - c0) * v / 255 + 0.5) for v in range(256)]


args = sys.argv[1:]
gold = '--gold' in args
for arg in (a for a in args if a != '--gold'):
    src = Path(arg)
    light = Image.open(src).convert('L')
    base = src.name.removesuffix('--white-on-black.png')

    def out(version):
        return src.with_name(f'{base}--{version}.png')

    light.point(lambda v: 255 - v).save(out('black-on-white'), optimize=True)
    if src.parent.name == 'mosaic':
        # the black ground stones stay under 50 and the mortar at 74; the white stones, shaded at their edges, from 190
        alpha = light.point(lambda v: max(0, min(255, round((v - 90) * 255 / 110))))
    else:
        alpha = light
    for ink, value in (('white', 255), ('black', 0)):
        Image.merge('LA', (Image.new('L', light.size, value), alpha)).save(out(f'{ink}-transparent'), optimize=True)
    if gold:
        # palette pictures: one byte a pixel, as small as the grey ones, the same colours as full RGB(A) would give
        on_black = Image.frombytes('P', light.size, light.tobytes())
        on_black.putpalette(bytes(c for v in range(256) for c in (ramp(BLACK[0], GOLD[0])[v], ramp(BLACK[1], GOLD[1])[v], ramp(BLACK[2], GOLD[2])[v])))
        on_black.save(out('gold-on-black'))
        clear = Image.frombytes('P', light.size, alpha.tobytes())
        clear.putpalette(bytes(GOLD) * 256)
        clear.save(out('gold-transparent'), transparency=bytes(range(256)))
