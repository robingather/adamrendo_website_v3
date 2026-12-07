"""Build the Museum timer project sheet art as line data (dev only).

Two of the game's sprites, every pixel turned into pen strokes by its tone,
like a drafting hatch: empty (darkest tone), dot, single hatch "/", cross
hatch "/" + "\\", solid (a filled stroke). Hatch strokes in neighbouring
pixels join into long lines, so the pen draws them in one go. The candelabra
also gets its pixel outline, the painting a double frame. The painting's dot
tone is left empty, so its dark curtains stay blank.

Sources (outside the repo): ../Candle timer Assets/sprites/candelabra-lit.png
and ../Candle timer Assets/glass/right.png (the man in red).
Output: lib/components/mtSketchData.ts, paths in the 480 x 480 sheet space
that ProjectSketch draws in.

Run from the repo root: python scripts/mt-blueprint.py
"""

from pathlib import Path

import numpy as np
from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
ASSETS = ROOT.parent / "Candle timer Assets"
OUT = ROOT / "lib" / "components" / "mtSketchData.ts"

CELL = 5  # one sprite pixel = 5 sheet units
LEVELS = 4
CANDELABRA = (55, 75)  # top left, sheet units
PAINTING = (255, 115)


def load(rel):
    a = np.asarray(Image.open(ASSETS / rel).convert("RGBA")).astype(float)
    lum = (0.3 * a[..., 0] + 0.59 * a[..., 1] + 0.11 * a[..., 2]) / 255
    return lum, a[..., 3] > 128


def tone(lum, mask):
    """Stretch the sprite's own range (3rd to 97th percentile), then
    posterise to LEVELS steps; -1 outside the sprite."""
    v = lum[mask]
    assert v.size, "sprite has no opaque pixels"
    lo, hi = np.percentile(v, 3), np.percentile(v, 97)
    t = np.clip((lum - lo) / (hi - lo + 1e-6), 0, 1)
    return np.where(mask, np.minimum(LEVELS, np.floor(t * LEVELS + 0.5)).astype(int), -1)


def n(v):
    return f"{v:.1f}".rstrip("0").rstrip(".")


def diagonals(t, ox, oy, rising):
    """Join the hatch strokes of neighbouring pixels into long lines.
    rising: "/" from bottom left to top right; else "\\"."""
    h, w = t.shape
    on = (t >= 2) if rising else (t >= 3)
    on &= t < 4  # solid pixels are filled instead
    seen = np.zeros_like(on)
    lines = []
    for y in range(h):
        for x in range(w):
            if not on[y, x] or seen[y, x]:
                continue
            # walk back to the start of this diagonal run
            sx, sy = x, y
            while True:
                px, py = (sx - 1, sy + 1) if rising else (sx - 1, sy - 1)
                if 0 <= px < w and 0 <= py < h and on[py, px]:
                    sx, sy = px, py
                else:
                    break
            ex, ey, k = sx, sy, 0
            while 0 <= ex < w and 0 <= ey < h and on[ey, ex]:
                seen[ey, ex] = True
                k += 1
                ex, ey = (ex + 1, ey - 1) if rising else (ex + 1, ey + 1)
            if rising:
                a = (ox + sx * CELL, oy + (sy + 1) * CELL)
                b = (ox + (sx + k) * CELL, oy + (sy + 1 - k) * CELL)
            else:
                a = (ox + sx * CELL, oy + sy * CELL)
                b = (ox + (sx + k) * CELL, oy + (sy + k) * CELL)
            lines.append((min(a[1], b[1]), f"M{n(a[0])} {n(a[1])}L{n(b[0])} {n(b[1])}"))
    return lines


def solids(t, ox, oy):
    """Solid pixels as horizontal strokes one pixel thick, row by row."""
    h, w = t.shape
    runs = []
    for y in range(h):
        x = 0
        while x < w:
            if t[y, x] >= 4:
                s = x
                while x < w and t[y, x] >= 4:
                    x += 1
                cy = oy + (y + 0.5) * CELL
                runs.append((cy, f"M{n(ox + s * CELL)} {n(cy)}H{n(ox + x * CELL)}"))
            else:
                x += 1
    return runs


def dots(t, ox, oy):
    ys, xs = np.where(t == 1)
    return [(n(ox + (x + 0.5) * CELL), n(oy + (y + 0.5) * CELL)) for y, x in zip(ys, xs)]


def outline(mask, ox, oy):
    """The silhouette as closed loops on the pixel grid, corners only."""
    h, w = mask.shape
    p = np.pad(mask, 1)
    nxt = {}  # vertex -> its outgoing edges (two where pixels touch at a corner)
    # directed boundary edges, sprite on the right of travel (screen axes)
    def edge(a, b):
        nxt.setdefault(a, []).append(b)

    for y in range(h + 1):
        for x in range(w + 1):
            if x < w and p[y, x + 1] != p[y + 1, x + 1]:
                if p[y + 1, x + 1]:
                    edge((x, y), (x + 1, y))
                else:
                    edge((x + 1, y), (x, y))
            if y < h and p[y + 1, x] != p[y + 1, x + 1]:
                if p[y + 1, x + 1]:
                    edge((x, y + 1), (x, y))
                else:
                    edge((x, y), (x, y + 1))
    loops = []
    while nxt:
        start = min(nxt, key=lambda q: (q[1], q[0]))
        pts, cur = [start], start
        while True:
            outs = nxt[cur]
            nx = outs.pop()
            if not outs:
                del nxt[cur]
            cur = nx
            if cur == start:
                break
            pts.append(cur)
        corners = [
            pts[i] for i in range(len(pts))
            if (pts[i - 1][0] == pts[i][0]) != (pts[i][0] == pts[(i + 1) % len(pts)][0])
        ]
        d = "M" + "L".join(f"{n(ox + x * CELL)} {n(oy + y * CELL)}" for x, y in corners) + "Z"
        loops.append((oy + start[1] * CELL, d))
    return loops


def frame(ox, oy, w, h):
    def rect(m):
        x0, y0, x1, y1 = ox - m, oy - m, ox + w * CELL + m, oy + h * CELL + m
        return f"M{n(x0)} {n(y0)}H{n(x1)}V{n(y1)}H{n(x0)}Z"

    return [rect(7), rect(2)]


def ts_list(name, items):
    body = ",\n".join(f"  '{d}'" for d in items)
    return f"export const {name} = [\n{body},\n];\n"


def main():
    cl, cm = load("sprites/candelabra-lit.png")
    ct = tone(cl, cm)
    pl, pm = load("glass/right.png")
    pt = tone(pl, pm)
    pt = np.where(pt == 1, 0, pt)  # drop the dots in the dark curtains

    for (ox, oy), m in ((CANDELABRA, cm), (PAINTING, pm)):
        assert ox + m.shape[1] * CELL + 7 <= 480 and oy + m.shape[0] * CELL + 7 <= 480, \
            "art runs off the sheet: move the offsets"

    hatch = []
    for t, (ox, oy) in ((ct, CANDELABRA), (pt, PAINTING)):
        hatch += diagonals(t, ox, oy, True) + diagonals(t, ox, oy, False)
    hatch.sort()
    fill = sorted(solids(ct, *CANDELABRA) + solids(pt, *PAINTING))
    contour = sorted(outline(cm, *CANDELABRA))
    ph, pw = pm.shape
    dot = dots(ct, *CANDELABRA)

    out = [
        "/* Museum timer's sheet art as pen strokes, generated by",
        "   scripts/mt-blueprint.py from the game's sprites: do not edit. */",
        "",
        ts_list("MT_OUTLINE", [d for _, d in contour] + frame(*PAINTING, pw, ph)),
        ts_list("MT_HATCH", [d for _, d in hatch]),
        ts_list("MT_SOLID", [d for _, d in fill]),
        "export const MT_DOTS: [number, number][] = [\n"
        + ",\n".join(f"  [{x}, {y}]" for x, y in dot)
        + ",\n];\n",
    ]
    OUT.write_text("\n".join(out), encoding="utf-8")
    print(f"wrote {OUT}: {len(contour)} outline loops, {len(hatch)} hatch lines, "
          f"{len(fill)} solid strokes, {len(dot)} dots")


if __name__ == "__main__":
    main()
