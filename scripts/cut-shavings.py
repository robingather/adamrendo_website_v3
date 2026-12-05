"""Cut pencil shavings out of a photo on white paper (dev only).

usage: python scripts/cut-shavings.py <photo> <out dir> [scratch dir]

Alpha comes from how far each pixel is from the white paper (darkness and
wood colour); pure black (#000, a redaction in the source) and the stock id
box in the bottom-left corner are dropped. Pieces are found as connected
regions at quarter resolution, desaturated by half, and saved one webp each.
"""
import sys
from collections import deque
import numpy as np
from PIL import Image

src, out = sys.argv[1], sys.argv[2]
scratch = sys.argv[3] if len(sys.argv) > 3 else out

im = Image.open(src).convert('RGB')
a = np.asarray(im).astype(float)
H, W, _ = a.shape
L = a.mean(axis=2)
sat = (a.max(axis=2) - a.min(axis=2)) / 255
alpha = np.maximum(np.clip((238 - L) / 38, 0, 1), np.clip(sat * 4.5 - 0.15, 0, 1))
alpha[a.max(axis=2) < 10] = 0            # the black redaction
alpha[int(H * 0.72):, : int(W * 0.1)] = 0  # stock id box

# connected pieces at quarter resolution
S = 4
small = alpha[::S, ::S] > 0.85
h, w = small.shape
lab = np.zeros((h, w), int)
n = 0
sizes = {}
for y in range(h):
    for x in range(w):
        if small[y, x] and not lab[y, x]:
            n += 1
            q = deque([(y, x)])
            lab[y, x] = n
            c = 0
            while q:
                cy, cx = q.popleft()
                c += 1
                for dy in (-1, 0, 1):
                    for dx in (-1, 0, 1):
                        yy, xx = cy + dy, cx + dx
                        if 0 <= yy < h and 0 <= xx < w and small[yy, xx] and not lab[yy, xx]:
                            lab[yy, xx] = n
                            q.append((yy, xx))
            sizes[n] = c

keep = [k for k, c in sorted(sizes.items(), key=lambda kv: -kv[1]) if c > 500]
print('pieces', len(keep), [sizes[k] for k in keep])

# grow each piece's quarter-res region by 3 cells, so its soft edge survives
def grow(m, r=3):
    g = m.copy()
    for _ in range(r):
        p = np.pad(g, 1)
        g = p[1:-1, 1:-1] | p[:-2, 1:-1] | p[2:, 1:-1] | p[1:-1, :-2] | p[1:-1, 2:]
    return g

grey = a.mean(axis=2, keepdims=True)
rgb = a * 0.5 + grey * 0.5  # half desaturated
thumbs = []
for i, k in enumerate(keep):
    region = grow(lab == k)
    full = np.kron(region, np.ones((S, S), bool))[:H, :W]
    al = np.where(full, alpha, 0)
    ys, xs = np.nonzero(al > 0.02)
    y0, y1, x0, x1 = max(0, ys.min() - 4), min(H, ys.max() + 5), max(0, xs.min() - 4), min(W, xs.max() + 5)
    piece = np.dstack([rgb[y0:y1, x0:x1], al[y0:y1, x0:x1, None] * 255]).clip(0, 255).astype(np.uint8)
    img = Image.fromarray(piece, 'RGBA')
    if max(img.size) > 600:
        img.thumbnail((600, 600), Image.LANCZOS)
    path = f'{out}/shaving-{i + 1}.webp'
    img.save(path, 'WEBP', quality=86)
    print(path, img.size)
    thumbs.append(img)

sheet = Image.new('RGBA', (1600, 900), (236, 234, 226, 255))
x = y = 10
row = 0
for t in thumbs:
    t2 = t.copy(); t2.thumbnail((300, 300))
    if x + t2.width > 1590:
        x = 10; y += row + 10; row = 0
    sheet.alpha_composite(t2, (x, y)); x += t2.width + 10; row = max(row, t2.height)
sheet.save(f'{scratch}/shavings_sheet.png')
