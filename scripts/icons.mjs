/**
 * Make the site's icons from Yuvraj's photograph.
 *
 * The owner asked for the photograph in January 2027, in place of a "YR"
 * monogram. Three portraits were compared at 16, 32 and 48 pixels on a light
 * and a dark tab. The black polo on a cream wall was the clearest: the whole
 * face fits, and the pale ground separates it from either tab colour. At 16
 * pixels no photograph shows much detail, so the crop is close to the face.
 *
 *   app/favicon.ico              16, 32 and 48, round
 *   app/icon.png                 192, round
 *   app/apple-icon.png           180, square, because iOS rounds it
 *   public/assets/icon-512.png   512, square with room round the head, because
 *                                Android cuts it to its own shape
 *
 * There is no icon.svg on purpose: browsers prefer it to the files above.
 *
 * Usage: node scripts/icons.mjs   (needs Python with Pillow)
 */
import { execFileSync } from 'node:child_process';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(fileURLToPath(new URL('.', import.meta.url)), '..');

const SCRIPT = `
from PIL import Image, ImageDraw

photo = Image.open('public/assets/home/me/polo-1200.webp').convert('RGB')

def crop(x, y, size, px):
    return photo.crop((x, y, x + size, y + size)).resize((px, px), Image.LANCZOS)

def round_icon(px):
    big = crop(374, 62, 452, px * 4).convert('RGBA')
    mask = Image.new('L', big.size, 0)
    ImageDraw.Draw(mask).ellipse((0, 0, px * 4 - 1, px * 4 - 1), fill=255)
    big.putalpha(mask)
    return big.resize((px, px), Image.LANCZOS)

def small(image, path):
    image.quantize(256, method=Image.Quantize.FASTOCTREE if image.mode == 'RGBA' else Image.Quantize.MEDIANCUT).save(path, optimize=True)

round_icon(48).save('app/favicon.ico', sizes=[(16, 16), (32, 32), (48, 48)], append_images=[round_icon(16), round_icon(32)])
small(round_icon(192), 'app/icon.png')
small(crop(340, 40, 520, 180), 'app/apple-icon.png')
small(crop(250, 10, 700, 512), 'public/assets/icon-512.png')
`;

execFileSync('python3', ['-c', SCRIPT], { cwd: ROOT, stdio: 'inherit' });
console.log('icons: app/favicon.ico, app/icon.png, app/apple-icon.png, public/assets/icon-512.png');
