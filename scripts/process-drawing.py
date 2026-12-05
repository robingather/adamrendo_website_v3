"""Turn a phone photo of a drawing into the site's two files (dev only).

    python scripts/process-drawing.py PHOTO NAME [--paper 0.9] [--full 0.35]
        [--median 3] [--out public/drawings] [--preview DIR]

Writes NAME.webp (square 2000px, the photo flat-fielded to an even grey
paper) and NAME-bare.webp (paper cut away: darkness mapped to alpha, one
graphite colour), matching the existing drawings: the drawing centred, its
taller side filling 80% of the square. --paper is the flat-field level
(1 = paper) above which a pixel is paper; --full the level at which ink is
fully opaque. Raise --paper's strictness (lower it) for grainy paper.
"""
import argparse
import os

import numpy as np
from PIL import Image, ImageFilter

SIZE = 2000
FILL = 0.8
GRAPHITE = (38, 41, 47)
PAPER_GREY = 232


def flat_field(gray: Image.Image) -> np.ndarray:
    """gray / blurred paper level: paper ~1, ink below."""
    small = gray.resize((max(1, gray.width // 8), max(1, gray.height // 8)), Image.BILINEAR)
    bg = small.filter(ImageFilter.MaxFilter(9)).filter(ImageFilter.GaussianBlur(6))
    bg = bg.resize(gray.size, Image.BILINEAR)
    g = np.asarray(gray, dtype=np.float32)
    b = np.maximum(np.asarray(bg, dtype=np.float32), 1)
    return np.clip(g / b, 0, 1.2)


def render(gray, cx, cy, side, a):
    """The square of `side` photo pixels centred on (cx, cy), at SIZE:
    (photo version as uint8 grey, cut-out alpha 0..1)."""
    scale = SIZE / side
    # work at output resolution
    g = gray.resize((round(gray.width * scale), round(gray.height * scale)), Image.LANCZOS)
    flat = flat_field(g)
    if a.median > 1:
        flat_m = np.asarray(
            Image.fromarray(np.clip(flat * 255 / 1.2, 0, 255).astype(np.uint8)).filter(
                ImageFilter.MedianFilter(a.median)), dtype=np.float32) * 1.2 / 255
    else:
        flat_m = flat

    # place on the square; outside the photo, fresh paper with the photo's
    # own grain (its strength measured on the paper), so there is no seam
    ox = round(cx * scale - SIZE / 2)
    oy = round(cy * scale - SIZE / 2)
    yy = np.clip(np.arange(oy, oy + SIZE), 0, None)
    xx = np.clip(np.arange(ox, ox + SIZE), 0, None)
    def reflect(idx, n):
        idx = np.abs(idx)
        idx = np.where(idx >= n, 2 * (n - 1) - idx, idx)
        return np.clip(idx, 0, n - 1)
    ry = reflect(np.arange(oy, oy + SIZE), flat.shape[0])
    rx = reflect(np.arange(ox, ox + SIZE), flat.shape[1])
    inside = ((np.arange(oy, oy + SIZE) >= 0) & (np.arange(oy, oy + SIZE) < flat.shape[0]))[:, None] & \
             ((np.arange(ox, ox + SIZE) >= 0) & (np.arange(ox, ox + SIZE) < flat.shape[1]))[None, :]
    sq = flat[np.ix_(ry, rx)]
    sqm = flat_m[np.ix_(ry, rx)]
    paper = flat[(flat > 0.9) & (flat < 1.1)]
    rng = np.random.default_rng(1)
    grain = Image.fromarray(np.clip(128 + rng.normal(0, 40, (SIZE, SIZE)), 0, 255).astype(np.uint8))
    grain = (np.asarray(grain.filter(ImageFilter.GaussianBlur(0.8)), np.float32) - 128) / 40
    grain = grain / max(grain.std(), 1e-6) * paper.std()
    sq = np.where(inside, sq, np.median(paper) + grain)
    sqm = np.where(inside, sqm, 1.0)

    photo = np.clip(PAPER_GREY * np.clip(sq, 0, 1.05) ** 1.25, 0, 255).astype(np.uint8)
    alpha = np.clip((a.paper - sqm) / (a.paper - a.full), 0, 1)
    return photo, alpha


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('photo')
    ap.add_argument('name')
    ap.add_argument('--paper', type=float, default=0.9)
    ap.add_argument('--full', type=float, default=0.35)
    ap.add_argument('--median', type=int, default=3)
    ap.add_argument('--out', default='public/drawings')
    ap.add_argument('--preview')
    a = ap.parse_args()

    gray = Image.open(a.photo).convert('L')

    # pass 1: the whole photo on the square, cut out; pass 2: crop to the
    # cut-out's ink. Measured on the cut-out, not the photo, so paper grain
    # does not count; and by how much ink each column and row holds (above a
    # few percent of the busiest), so a light passage (the moon's sunlit
    # side) counts while a small signature off to the side does not
    side = max(gray.size)
    cx, cy = gray.width / 2, gray.height / 2
    _, alpha = render(gray, cx, cy, side, a)
    def extent(profile):
        idx = np.nonzero(profile > profile.max() * 0.06)[0]
        return idx[0], idx[-1] + 1
    k = side / SIZE
    x0, x1 = extent(alpha.sum(0))
    y0, y1 = extent(alpha.sum(1))
    cx += ((x0 + x1) / 2 - SIZE / 2) * k
    cy += ((y0 + y1) / 2 - SIZE / 2) * k
    side = max(x1 - x0, y1 - y0) * k / FILL
    photo, alpha = render(gray, cx, cy, side, a)

    os.makedirs(a.out, exist_ok=True)
    Image.fromarray(photo).convert('RGB').save(os.path.join(a.out, f'{a.name}.webp'), quality=88)
    rgba = np.zeros((SIZE, SIZE, 4), np.uint8)
    rgba[..., :3] = GRAPHITE
    rgba[..., 3] = (alpha * 255).astype(np.uint8)
    Image.fromarray(rgba, 'RGBA').save(os.path.join(a.out, f'{a.name}-bare.webp'), quality=90)

    if a.preview:
        paper = Image.new('RGBA', (SIZE, SIZE), (243, 242, 236, 255))
        cut = Image.alpha_composite(paper, Image.fromarray(rgba, 'RGBA')).convert('RGB')
        sheet = Image.new('RGB', (1600, 800), 'white')
        sheet.paste(Image.fromarray(photo).convert('RGB').resize((800, 800)), (0, 0))
        sheet.paste(cut.resize((800, 800)), (800, 0))
        sheet.save(os.path.join(a.preview, f'{a.name}.png'))
    print(a.name, 'crop side', round(side))


if __name__ == '__main__':
    main()
