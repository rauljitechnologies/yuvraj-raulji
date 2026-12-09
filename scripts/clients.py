"""
Normalise the client logos for the wall on the homepage.

── What changed, and why the monochrome version is gone ──────────────────

This used to reduce every mark to white ink on its own alpha, which is the
standard agency answer for a dark ground and is what the row shipped with
for one release. The owner rejected it on the only test that matters: the
logos were not readable. He is right. Monochrome works when the marks are
simple wordmarks; across forty-eight brands from four years of real work it
flattened illustrated marks, filled badges and two-tone lockups into grey
silhouettes, and a client wall nobody can read is decoration.

So the marks keep their own colours, and the GROUND changes instead: each
one sits on a light tile. That is the other standard answer and it is the
right one here, because it is the only treatment that is correct for every
logo in the set regardless of how its designer drew it.

── What this script still has to do ──────────────────────────────────────

The source is what a WordPress media library looks like after four years:
PNG with alpha, PNG with a baked white box, JPEG, WebP, a screenshot, marks
170px wide and marks 300px wide. Three jobs remain.

1. BACKGROUND, conditionally. A baked white box has to go or the mark sits
   in a visible rectangle on the tile. A corner flood-fill, not a threshold:
   a threshold on "near white" also eats the white INSIDE a mark, and
   several of these are white-on-colour.

   It only runs when the plate is LIGHT. Four of these are white ink on a
   black plate, and keying that out would leave white type on a white tile —
   invisible. Those keep their plate, which reads as a deliberate dark card
   inside the light one.

2. TRIM to the ink, so the padding in the cell is the cell's and not a
   different amount of baked-in whitespace per file.

3. SIZE by constant AREA, not constant height. Height-normalising is the
   obvious move and it is wrong: a wide short wordmark then renders three
   times the area of a tall narrow one, and the wall reads as a few big
   logos with small ones hiding between them.

Usage:
    CLIENTS_RAW=raw python3 scripts/clients.py
then encode to WebP and drop the PNGs — the command is printed at the end.
See scripts/clients-sources.txt for fetching the originals.
"""

import glob
import math
import os
from collections import deque

import numpy as np
from PIL import Image

# The originals, fetched from the source list next to this file. Kept out of
# the repository: they are forty-nine third-party brand files in five
# formats, and what the site ships is the processed output.
SRC = os.environ.get('CLIENTS_RAW', 'raw')
# Versioned, and it has to stay in step with CLIENTS_VERSION in
# lib/clients.ts. Vercel serves public/ as `immutable` for a year, so a
# changed file under an unchanged URL is a deploy that does nothing — see
# the note on CLIENTS_VERSION for the hour this cost.
OUT = 'public/assets/clients/v2'
os.makedirs(OUT, exist_ok=True)

# The cell renders at up to 150x52 CSS pixels, so the target is 2x that with
# room to spare. AREA rather than height: see job 3 above.
TARGET_AREA, MAX_H, MAX_W, NEAR = 104 * 170, 104, 330, 30

# Above this mean luminance a plate counts as "light" and gets keyed out.
# Below it the plate is part of the mark and stays.
LIGHT_PLATE = 0.62


def luminance(rgb):
    return (0.2126 * rgb[..., 0] + 0.7152 * rgb[..., 1] + 0.0722 * rgb[..., 2]) / 255.0


def key_light_plate(rgb):
    """
    Alpha from a flood-fill of the corner colour, but only when that colour
    is light. Returns None when there is no uniform plate to remove, or when
    the plate is dark enough to be part of the mark.
    """
    h, w, _ = rgb.shape
    corners = [rgb[0, 0], rgb[0, w - 1], rgb[h - 1, 0], rgb[h - 1, w - 1]]
    base = np.mean(corners, axis=0)
    if max(np.max(np.abs(np.array(c) - base)) for c in corners) > 34:
        return None
    if float(luminance(base.reshape(1, 1, 3))[0, 0]) < LIGHT_PLATE:
        return None

    dist = np.sqrt(((rgb - base) ** 2).sum(axis=2))
    near = dist < NEAR
    seen = np.zeros((h, w), bool)
    q = deque()
    for x in range(w):
        for y in (0, h - 1):
            if near[y, x] and not seen[y, x]:
                seen[y, x] = True
                q.append((y, x))
    for y in range(h):
        for x in (0, w - 1):
            if near[y, x] and not seen[y, x]:
                seen[y, x] = True
                q.append((y, x))
    while q:
        y, x = q.popleft()
        for dy, dx in ((1, 0), (-1, 0), (0, 1), (0, -1)):
            ny, nx = y + dy, x + dx
            if 0 <= ny < h and 0 <= nx < w and near[ny, nx] and not seen[ny, nx]:
                seen[ny, nx] = True
                q.append((ny, nx))

    hard = (~seen).astype(np.float32)
    # Soften the anti-aliased edge: a pixel close to the plate colour but not
    # flooded is partly background, so it gets partial alpha rather than a
    # hard cut.
    soft = np.clip(dist / NEAR, 0.0, 1.0)
    return np.minimum(hard, np.maximum(soft, hard))


rows = []
for f in sorted(glob.glob(f'{SRC}/*')):
    name = os.path.basename(f)
    if name.startswith('.'):
        continue
    slug = os.path.splitext(name)[0]

    im = Image.open(f).convert('RGBA')
    rgb = np.array(im.convert('RGB')).astype(np.float32)
    alpha = np.array(im.getchannel('A')).astype(np.float32) / 255.0

    if alpha.min() > 0.98:
        keyed = key_light_plate(rgb)
        if keyed is not None:
            alpha = keyed

    # Colours are the source's own. This is the whole point of the rewrite.
    out = Image.fromarray(
        np.dstack([rgb.astype(np.uint8), (np.clip(alpha, 0, 1) * 255).astype(np.uint8)]), 'RGBA'
    )

    bbox = out.getbbox()
    if bbox:
        out = out.crop(bbox)
    if out.width < 2 or out.height < 2:
        print('SKIP (nothing left after keying):', slug)
        continue

    scale = math.sqrt(TARGET_AREA / max(out.width * out.height, 1))
    w, h = out.width * scale, out.height * scale
    if h > MAX_H:
        w, h = w * (MAX_H / h), MAX_H
    if w > MAX_W:
        w, h = MAX_W, h * (MAX_W / w)
    out = out.resize((max(2, int(w)), max(2, int(h))), Image.LANCZOS)

    dest = f'{OUT}/{slug}.png'
    out.save(dest, optimize=True)
    rows.append((slug, out.width, out.height, os.path.getsize(dest)))

print(f'{len(rows)} logos -> {OUT}, {sum(r[3] for r in rows) // 1024} KB as PNG')
print()
print('Now encode to WebP and drop the PNGs — the site only ships .webp:')
print(
    "  node -e \"const s=require('sharp'),fs=require('fs'),p=require('path');\""
    "\\\n    \"(async()=>{const d='%s';for(const f of fs.readdirSync(d).filter(f=>f.endsWith('.png'))){\""
    "\\\n    \"const q=p.join(d,f);await s(q).webp({quality:86,alphaQuality:90,effort:6})\""
    "\\\n    \".toFile(q.replace(/\\\\.png$/,'.webp'));fs.unlinkSync(q);}})()\"" % OUT
)
