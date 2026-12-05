"""Plot the signature's pen strokes along its centerline (dev only).

Each stroke is a few waypoints in writing order (1800 x 410 image space).
Between waypoints the pen follows the skeleton from sig-skeleton.py (shortest
path over centerline pixels), so the line sits on the real ink. Prints one
SVG path per stroke and saves a check image.

usage: python scripts/sig-strokes.py <dir with sig_skel.npy>
"""
import sys
from collections import deque
import numpy as np
from PIL import Image, ImageDraw

S = 2

STROKES = [
    # A: up the left leg, over the apex, down the right
    [(85, 352), (120, 240), (190, 45), (200, 40), (225, 230), (245, 380)],
    # A: crossbar, left to right
    [(10, 262), (120, 243), (225, 230), (268, 226)],
    # d: bowl, up the stem, back down, out
    [(352, 255), (320, 232), (290, 260), (282, 300), (305, 318), (340, 295),
     (357, 265), (362, 200), (366, 95), (362, 200), (358, 265), (380, 292),
     (402, 302)],
    # a, m
    [(488, 250), (470, 225), (440, 232), (425, 290), (455, 300), (488, 268),
     (498, 292), (525, 298), (575, 275), (605, 250), (632, 236), (648, 250),
     (658, 272), (673, 275), (700, 255), (723, 253), (760, 285), (790, 293),
     (845, 275)],
    # R: stem
    [(922, 70), (915, 150), (910, 280), (910, 320)],
    # R: bowl and leg
    [(805, 80), (850, 50), (1000, 20), (1120, 45), (1170, 100), (1150, 160),
     (1100, 200), (1000, 245), (870, 285)],
    # e, n
    [(1120, 255), (1170, 240), (1215, 215), (1220, 200), (1195, 200),
     (1160, 220), (1150, 250), (1175, 273), (1230, 265), (1260, 250),
     (1295, 220), (1330, 205), (1360, 205), (1370, 230), (1372, 265)],
    # d, o
    [(1440, 215), (1410, 210), (1400, 240), (1415, 270), (1445, 265),
     (1468, 245), (1472, 200), (1478, 150), (1485, 85), (1475, 200),
     (1470, 245), (1495, 270), (1530, 270), (1550, 255), (1565, 235),
     (1580, 210), (1610, 210), (1615, 245), (1600, 270), (1560, 265),
     (1545, 255)],
    # underline
    [(860, 290), (1000, 300), (1400, 302), (1600, 305), (1780, 310),
     (1830, 310)],
]

NB = [(-1, -1), (-1, 0), (-1, 1), (0, -1), (0, 1), (1, -1), (1, 0), (1, 1)]


def snap(sk, p, r=10):
    x, y = p[0] // S, p[1] // S
    best = None
    for dy in range(-r, r + 1):
        for dx in range(-r, r + 1):
            yy, xx = y + dy, x + dx
            if 0 <= yy < sk.shape[0] and 0 <= xx < sk.shape[1] and sk[yy, xx]:
                d = dx * dx + dy * dy
                if best is None or d < best[0]:
                    best = (d, (xx, yy))
    return best[1] if best else (x, y)


def route(sk, a, b, limit=4.0):
    """shortest skeleton path a->b; straight line if none or far too long"""
    if a == b:
        return [a]
    prev = {a: None}
    q = deque([a])
    while q:
        c = q.popleft()
        if c == b:
            break
        for dx, dy in NB:
            n = (c[0] + dx, c[1] + dy)
            if n not in prev and 0 <= n[1] < sk.shape[0] and 0 <= n[0] < sk.shape[1] and sk[n[1], n[0]]:
                prev[n] = c
                q.append(n)
    straight = max(abs(a[0] - b[0]), abs(a[1] - b[1]))
    if b in prev:
        path = []
        c = b
        while c is not None:
            path.append(c)
            c = prev[c]
        path.reverse()
        if len(path) <= limit * straight + 6:
            return path
    n = max(1, straight)
    return [(round(a[0] + (b[0] - a[0]) * t / n), round(a[1] + (b[1] - a[1]) * t / n)) for t in range(n + 1)]


def smooth(pts, k=2):
    out = []
    for i in range(len(pts)):
        lo, hi = max(0, i - k), min(len(pts), i + k + 1)
        xs = [p[0] for p in pts[lo:hi]]
        ys = [p[1] for p in pts[lo:hi]]
        out.append((sum(xs) / len(xs), sum(ys) / len(ys)))
    return out


def main(d):
    sk = np.load(f'{d}/sig_skel.npy')
    # bridge one-pixel gaps
    pad = np.pad(sk, 1)
    grown = sk.copy()
    for dx, dy in NB:
        grown |= pad[1 + dy:1 + dy + sk.shape[0], 1 + dx:1 + dx + sk.shape[1]]
    paths = []
    for stroke in STROKES:
        pts = [snap(grown, p) for p in stroke]
        line = [pts[0]]
        for a, b in zip(pts, pts[1:]):
            line += route(grown, a, b)[1:]
        line = smooth(line)[::3] + [line[-1]]
        paths.append([(x * S, y * S) for x, y in line])
    for p in paths:
        print('M' + ' L'.join(f'{x:.0f} {y:.0f}' for x, y in p))
    im = Image.open('public/identity/signature_black_thick.webp').convert('RGBA')
    bg = Image.new('RGB', im.size, 'white')
    bg.paste(im, (0, 0), im)
    bg = Image.blend(bg, Image.new('RGB', im.size, 'white'), 0.6)
    dr = ImageDraw.Draw(bg)
    cols = [(220, 30, 30), (30, 120, 220), (30, 160, 60), (200, 120, 0), (150, 30, 200)]
    for i, p in enumerate(paths):
        dr.line(p, fill=cols[i % 5], width=5)
        dr.ellipse([p[0][0] - 8, p[0][1] - 8, p[0][0] + 8, p[0][1] + 8], fill=cols[i % 5])
    bg.save(f'{d}/sig_strokes.png')


if __name__ == '__main__':
    main(sys.argv[1])
