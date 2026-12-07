"""Trace the small marks beside each project's name from the apps' own icons
(dev only). Each mark is a white-on-transparent mask, SIZE px square (4x
the 144px cover mark), that ProjectSketch's SketchIcon fills with the
sheet ink.

- nib: Authorlytica's 2027 logo (Branding/2027 Logo/icon.svg), rendered by
  headless Edge, then its outline and the edges of its two highlight tones.
- candelabra: Museum timer's app icon (public/projects/mt/mt_icon.webp,
  32 x 32 pixel art) without its frame, hatched by tone like the sheet art
  (scripts/mt-blueprint.py): dot, hatch, cross hatch, solid, plus the
  pixel outline.
- orbits: Celestial Sounds' app icon (public/projects/cs/fullicon-centered.webp),
  its white line art lifted off the blue.

Soft masks are scaled up first and then cut with a narrow smoothstep, so
edges stay sharp at 4x. Output: public/projects/marks/<kind>.png

Run from the repo root: python scripts/project-marks.py
"""

import subprocess
import tempfile
from pathlib import Path

import numpy as np
from PIL import Image, ImageDraw, ImageFilter

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "public" / "projects" / "marks"
EDGE = Path(r"C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe")
AL_SVG = ROOT.parent.parent / "Authorlytica" / "Branding" / "2027 Logo" / "icon.svg"
SIZE = 576
PAD = 24  # empty margin inside the square, px


def sharpen(x, lo=0.42, hi=0.58):
    t = np.clip((x - lo) / (hi - lo), 0, 1)
    return t * t * (3 - 2 * t)


def fit(mask):
    """Crop a soft mask (0..1) to its ink, scale it into the square and cut
    its edge sharp."""
    ys, xs = np.nonzero(mask > 0.05)
    m = mask[ys.min():ys.max() + 1, xs.min():xs.max() + 1]
    h, w = m.shape
    k = (SIZE - 2 * PAD) / max(h, w)
    big = Image.fromarray(m.astype(np.float32), mode="F").resize(
        (round(w * k), round(h * k)), Image.BICUBIC)
    out = np.zeros((SIZE, SIZE))
    bw, bh = big.size
    x0, y0 = (SIZE - bw) // 2, (SIZE - bh) // 2
    out[y0:y0 + bh, x0:x0 + bw] = sharpen(np.asarray(big))
    return out


def save(name, alpha):
    a = (np.clip(alpha, 0, 1) * 255).astype(np.uint8)
    img = np.dstack([np.full_like(a, 255)] * 3 + [a])
    OUT.mkdir(parents=True, exist_ok=True)
    Image.fromarray(img, "RGBA").save(OUT / f"{name}.png", optimize=True)
    print("wrote", OUT / f"{name}.png")


def ring(mask, width):
    """The band of a hard mask within `width` px of its edge."""
    m = Image.fromarray((mask * 255).astype(np.uint8))
    inner = np.asarray(m.filter(ImageFilter.MinFilter(width * 2 + 1))) > 127
    return mask & ~inner


def soft(hard, blur):
    im = Image.fromarray((hard * 255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(blur))
    return np.asarray(im).astype(float) / 255


# ---------- Authorlytica: the nib ----------

def render_svg(svg_text, w, h):
    with tempfile.TemporaryDirectory() as tmp:
        tmp = Path(tmp)
        (tmp / "icon.svg").write_text(svg_text, encoding="utf-8")
        (tmp / "page.html").write_text(
            '<body style="margin:0;background:#000">'
            f'<img src="icon.svg" style="display:block;width:{w}px;height:{h}px">')
        shot = tmp / "shot.png"
        subprocess.run([str(EDGE), "--headless=new", "--disable-gpu", "--hide-scrollbars",
                        f"--screenshot={shot}", f"--window-size={w},{h}",
                        (tmp / "page.html").as_uri()], check=True, capture_output=True)
        return np.asarray(Image.open(shot).convert("RGB")).astype(float)


def nib():
    svg = AL_SVG.read_text(encoding="utf-8")
    # 8x the logo's 187 x 260 size, so the lines are cut at full detail
    w, h = 187 * 8, 260 * 8
    shape = render_svg(svg, w, h).mean(-1) > 20
    # the two highlights, from the logo's own paths: the body black, the
    # highlight fills white
    flat = svg.replace('fill="url(#paint0_linear_209_34)"', 'fill="#000"')
    for k in (1, 2):
        flat = flat.replace(f'fill="url(#paint{k}_linear_209_34)"', 'fill="#fff"')
    light = shape & (render_svg(flat, w, h).mean(-1) > 127)
    # their edges, where they do not run along the outline
    inner = light & ~ring(shape, 60)
    lines = ring(shape, 44) | (ring(light, 16) & inner)
    save("nib", fit(soft(lines, 2.5)))


# ---------- Museum timer: the candles ----------

def candles():
    a = np.asarray(Image.open(ROOT / "public/projects/mt/mt_icon.webp").convert("RGB")).astype(float)
    px = a[5::10, 5::10]  # one sample per 10 px icon pixel: 32 x 32
    bg = px[4, 4]
    mask = (np.abs(px - bg).sum(-1) > 40)
    mask[:3, :] = mask[-3:, :] = mask[:, :3] = mask[:, -3:] = False  # the frame
    lum = (0.3 * px[..., 0] + 0.59 * px[..., 1] + 0.11 * px[..., 2]) / 255
    v = lum[mask]
    lo, hi = np.percentile(v, 3), np.percentile(v, 97)
    tone = np.where(mask, np.minimum(4, np.floor(np.clip((lum - lo) / (hi - lo), 0, 1) * 4 + 0.5)), -1)

    ys, xs = np.nonzero(mask)
    y0, x0 = ys.min(), xs.min()
    h, w = ys.max() - y0 + 1, xs.max() - x0 + 1
    S = 4  # supersample, then scale down for smooth lines
    cell = (SIZE - 2 * PAD) * S / max(h, w)
    W = SIZE * S
    ox = (W - w * cell) / 2 - x0 * cell
    oy = (W - h * cell) / 2 - y0 * cell
    img = Image.new("L", (W, W), 0)
    d = ImageDraw.Draw(img)
    lw = round(cell * 0.09)
    for y in range(32):
        for x in range(32):
            t = tone[y, x]
            if t < 1:
                continue
            L, T = ox + x * cell, oy + y * cell
            R, B = L + cell, T + cell
            if t >= 4:
                d.rectangle([L, T, R, B], fill=255)
                continue
            if t == 1:
                r = cell * 0.1
                d.ellipse([L + cell / 2 - r, T + cell / 2 - r, L + cell / 2 + r, T + cell / 2 + r], fill=255)
                continue
            d.line([L, B, R, T], fill=255, width=lw)
            if t == 3:
                d.line([L, T, R, B], fill=255, width=lw)
    # the pixel outline
    ow = round(cell * 0.12)
    for y in range(32):
        for x in range(32):
            if not mask[y, x]:
                continue
            L, T = ox + x * cell, oy + y * cell
            if y == 0 or not mask[y - 1, x]:
                d.line([L, T, L + cell, T], fill=255, width=ow)
            if y == 31 or not mask[y + 1, x]:
                d.line([L, T + cell, L + cell, T + cell], fill=255, width=ow)
            if x == 0 or not mask[y, x - 1]:
                d.line([L, T, L, T + cell], fill=255, width=ow)
            if x == 31 or not mask[y, x + 1]:
                d.line([L + cell, T, L + cell, T + cell], fill=255, width=ow)
    img = img.resize((SIZE, SIZE), Image.LANCZOS)
    save("candelabra", np.asarray(img).astype(float) / 255)


# ---------- Celestial Sounds: the ringed planet ----------

def planet():
    a = np.asarray(Image.open(ROOT / "public/projects/cs/fullicon-centered.webp").convert("RGB")).astype(float)
    # white lines on blue: how far each pixel is from the blue towards white
    blue = np.median(a.reshape(-1, 3), 0)
    white = np.clip((a.min(-1) - blue.min()) / (255 - blue.min()), 0, 1)
    save("orbits", fit(white))


if __name__ == "__main__":
    nib()
    candles()
    planet()
