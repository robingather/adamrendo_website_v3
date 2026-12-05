"""Signature centerline tools (dev only, not part of the site build).

skeleton: thin the signature ink to a 1px centerline (Zhang-Suen) at half
resolution and save it as .npy plus a gridded preview, so pen strokes can be
plotted along it (see sig-strokes.py).
"""
import sys
import numpy as np
from PIL import Image, ImageDraw

SRC = 'public/identity/signature_black_thick.webp'
S = 2  # work at 1/S resolution


def ink_mask():
    im = Image.open(SRC).convert('RGBA')
    im = im.resize((im.width // S, im.height // S), Image.LANCZOS)
    a = np.array(im)
    return (a[:, :, 3] > 100) & (a[:, :, :3].mean(axis=2) < 128)


def thin(img):
    img = img.copy().astype(np.uint8)
    img = np.pad(img, 1)
    changed = True
    while changed:
        changed = False
        for step in (0, 1):
            P = img
            p2 = P[:-2, 1:-1]; p3 = P[:-2, 2:]; p4 = P[1:-1, 2:]; p5 = P[2:, 2:]
            p6 = P[2:, 1:-1]; p7 = P[2:, :-2]; p8 = P[1:-1, :-2]; p9 = P[:-2, :-2]
            c = P[1:-1, 1:-1]
            nb = [p2, p3, p4, p5, p6, p7, p8, p9]
            B = sum(n.astype(int) for n in nb)
            seq = nb + [p2]
            A = sum(((seq[k] == 0) & (seq[k + 1] == 1)).astype(int) for k in range(8))
            if step == 0:
                m = (p2 * p4 * p6 == 0) & (p4 * p6 * p8 == 0)
            else:
                m = (p2 * p4 * p8 == 0) & (p2 * p6 * p8 == 0)
            rm = (c == 1) & (B >= 2) & (B <= 6) & (A == 1) & m
            if rm.any():
                changed = True
                img[1:-1, 1:-1][rm] = 0
    return img[1:-1, 1:-1].astype(bool)


if __name__ == '__main__':
    out = sys.argv[1]
    ink = ink_mask()
    sk = thin(ink)
    np.save(f'{out}/sig_skel.npy', sk)
    H, W = sk.shape
    prev = Image.new('RGB', (W * 2, H * 2), 'white')
    d = ImageDraw.Draw(prev)
    ys, xs = np.nonzero(ink)
    for y, x in zip(ys, xs):
        d.point([(x * 2, y * 2)], fill=(225, 225, 225))
    ys, xs = np.nonzero(sk)
    for y, x in zip(ys, xs):
        d.rectangle([x * 2, y * 2, x * 2 + 1, y * 2 + 1], fill=(0, 0, 0))
    print(W, H, int(sk.sum()))
    prev.save(f'{out}/sig_skel.png')
