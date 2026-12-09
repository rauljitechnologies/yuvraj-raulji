"""
Normalise 49 client logos for a charcoal ground.

── The problem ───────────────────────────────────────────────────────────

The source set is what a WordPress media library looks like after four
years: PNG with alpha, PNG with a baked white box, JPEG, WebP, a
screenshot, marks 170px wide and marks 300px wide, dark wordmarks, white
-on-black wordmarks, and a handful of filled colour badges.

Dropped straight onto #101113 that is white rectangles next to invisible
dark marks next to full colour. So every mark is reduced to ONE
treatment: white ink, its own alpha, trimmed, at a common optical height.

── Two passes, because one is not enough ─────────────────────────────────

FIRST, the background. A corner flood-fill, not a threshold: a threshold
on "near white" also eats the white INSIDE a mark, and several of these
are white-on-colour. Only background connected to the edge goes, and the
corner colour is read rather than assumed — four of these are white ink
on a black plate, where the thing to remove is the black.

SECOND, the ink. Forcing every surviving pixel to opaque white works for
a wordmark and destroys a filled badge: a green roundel becomes a white
disc with nothing in it, and a magenta block becomes a white block. So
alpha is taken from LUMINANCE instead — scaled so the darkest ink is
fully opaque and the lightest is transparent, or the reverse where the
mark is light on a dark plate.

That keeps the inside of a filled mark: a magenta block with knocked-out
white type arrives as a white block with the type punched through it,
which is what the logo actually looks like.
"""
import os, glob
from collections import deque
from PIL import Image
import numpy as np

# The originals, fetched from the source list next to this file. Kept out
# of the repository: they are forty-nine third-party brand files in five
# formats, and what the site ships is the processed output below.
#
#   while IFS='|' read -r slug url; do
#     curl -sfL -o "raw/$slug.${url##*.}" "$url"
#   done < scripts/clients-sources.txt
#
SRC = os.environ.get('CLIENTS_RAW', 'raw')
OUT = 'public/assets/clients'
os.makedirs(OUT, exist_ok=True)

TARGET_AREA, MAX_H, MAX_W, NEAR = 88 * 150, 88, 300, 30

def lum(rgb):
    return (0.2126*rgb[...,0] + 0.7152*rgb[...,1] + 0.0722*rgb[...,2]) / 255.0

def key_background(rgb):
    """Alpha from a flood-fill of whatever colour the four corners agree on."""
    h, w, _ = rgb.shape
    corners = [rgb[0,0], rgb[0,w-1], rgb[h-1,0], rgb[h-1,w-1]]
    base = np.mean(corners, axis=0)
    if max(np.max(np.abs(np.array(c) - base)) for c in corners) > 34:
        return None, None
    dist = np.sqrt(((rgb - base) ** 2).sum(axis=2))
    near = dist < NEAR
    seen = np.zeros((h, w), bool); q = deque()
    for x in range(w):
        for y in (0, h-1):
            if near[y,x] and not seen[y,x]: seen[y,x]=True; q.append((y,x))
    for y in range(h):
        for x in (0, w-1):
            if near[y,x] and not seen[y,x]: seen[y,x]=True; q.append((y,x))
    while q:
        y, x = q.popleft()
        for dy, dx in ((1,0),(-1,0),(0,1),(0,-1)):
            ny, nx = y+dy, x+dx
            if 0 <= ny < h and 0 <= nx < w and near[ny,nx] and not seen[ny,nx]:
                seen[ny,nx] = True; q.append((ny,nx))
    return (~seen).astype(np.float32), float(lum(base.reshape(1,1,3))[0,0])

rows = []
for f in sorted(glob.glob(f'{SRC}/*')):
    if os.path.basename(f).startswith('.'):
        continue
    slug = os.path.splitext(os.path.basename(f))[0]
    im = Image.open(f).convert('RGBA')
    rgb = np.array(im.convert('RGB')).astype(np.float32)
    a0 = np.array(im.getchannel('A')).astype(np.float32) / 255.0

    bg_lum = None
    if a0.min() > 0.98:                       # opaque file: key its plate
        keyed, bg_lum = key_background(rgb)
        if keyed is not None:
            a0 = keyed

    L = lum(rgb)
    ink = a0 > 0.5
    if ink.sum() < 24:
        print('SKIP (nothing left):', slug); continue
    ink_lum = float(L[ink].mean())

    # Is the mark darker or lighter than its plate? Where no plate was
    # keyed, fall back to the ink's own luminance.
    light_on_dark = (bg_lum is not None and ink_lum > bg_lum) or (bg_lum is None and ink_lum > 0.5)

    t = L if light_on_dark else (1.0 - L)
    # Stretch so the mark's own extremes become 0 and 1 — otherwise a
    # mid-grey wordmark arrives at a flat 50% and reads as a smudge.
    vals = t[ink]
    lo, hi = np.percentile(vals, 4), np.percentile(vals, 96)
    t = np.clip((t - lo) / max(hi - lo, 1e-3), 0, 1)
    # Gamma, then a floor. The gamma lifts the mid-tones — without it a
    # mark whose ink sits mid-scale (a mid-grey wordmark, a pastel
    # roundel) arrives correct and unreadable, because the row renders
    # at well under full opacity. The floor keeps a filled badge a
    # legible shape rather than letting it fade out entirely.
    t = np.power(t, 0.78)
    t = 0.40 + 0.60 * t

    alpha = np.clip(a0 * t, 0, 1)
    out = Image.fromarray(
        np.dstack([np.full(alpha.shape, 255, np.uint8)]*3 + [(alpha*255).astype(np.uint8)]), 'RGBA')

    bbox = out.getbbox()
    if bbox: out = out.crop(bbox)
    if out.width < 2 or out.height < 2:
        print('SKIP (empty):', slug); continue

    # ── Optical size, not literal height ──────────────────────────────
    # Normalising every mark to the same HEIGHT is the obvious move and it
    # is wrong: a wide short wordmark ("ARKARISE") then renders three times
    # the area of a tall narrow one ("Aura Realtors"), and the row reads as
    # a few big logos with small ones hiding between them.
    #
    # Constant AREA is what the eye actually weighs, so the scale is
    # sqrt(target / w*h), clamped so nothing exceeds the row height or runs
    # away horizontally. A very wide lockup still ends up the widest thing
    # in the row, just not also the tallest.
    import math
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

print(f'{len(rows)} logos -> {OUT}, total {sum(r[3] for r in rows)//1024} KB as PNG')
print('Now encode to WebP and drop the PNGs — the site only ships .webp:')
print("  node -e \"const s=require('sharp'),fs=require('fs'),p=require('path');\"\\")
print("    \"(async()=>{for(const f of fs.readdirSync('%s').filter(f=>f.endsWith('.png'))){\"\\" % OUT)
print("    \"const q=p.join('%s',f);await s(q).webp({quality:80,alphaQuality:88,effort:6})\"\\" % OUT)
print("    \".toFile(q.replace(/\\.png$/,'.webp'));fs.unlinkSync(q);}})()\"")
