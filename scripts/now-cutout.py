"""Turn the Now film stills into gray cut-outs for the graph paper (dev only).

    python scripts/now-cutout.py MODEL.onnx [--preview DIR]

MODEL is a rembg matting model run with onnxruntime, not kept in the repo:
BiRefNet-portrait-epoch_150.onnx (used; best on hair) or the older
u2net_human_seg.onnx. The input size is read from the model. For each still in public/now/ that
has a figure, writes NAME-cut.webp: the person cut out, in gray, lifted to
a pencil tone, with the rest of the frame kept as a faint ghost (BG_ALPHA)
over the ruled lines the page draws behind it. The stills with no clear figure (FRAMES) become NAME-gray.webp:
the whole frame, gray and lightened.
"""
import argparse
import glob
import os

import numpy as np
import onnxruntime as ort
from PIL import Image, ImageFilter

NOW = 'public/now'
FRAMES = {'empty'}
# a frame that is light marks on black: inverted first, so it reads as
# pencil on paper rather than a gray slab
INVERT = {'empty'}
# how much of the set behind the figure stays: a faint ghost of the frame
BG_ALPHA = 0.14
MEAN = np.array([0.485, 0.456, 0.406], np.float32)
STD = np.array([0.229, 0.224, 0.225], np.float32)


def matte(sess, im: Image.Image) -> np.ndarray:
    """0..1 person matte at the image's size."""
    size = sess.get_inputs()[0].shape[2]
    x = np.asarray(im.convert('RGB').resize((size, size), Image.LANCZOS), np.float32)
    x = (x / max(x.max(), 1) - MEAN) / STD
    x = x.transpose(2, 0, 1)[None]
    out = sess.run(None, {sess.get_inputs()[0].name: x})[0][0, 0]
    if out.min() < 0 or out.max() > 1:
        out = 1 / (1 + np.exp(-out))  # BiRefNet gives logits
    out = (out - out.min()) / max(out.max() - out.min(), 1e-6)
    m = Image.fromarray((out * 255).astype(np.uint8)).resize(im.size, Image.LANCZOS)
    m = np.asarray(m, np.float32) / 255
    # firm the edge, pull it in a pixel (the model's edge carries a rim of
    # the set behind, which reads as a light halo), then soften by a pixel
    m = np.clip((m - 0.3) / 0.4, 0, 1)
    m = Image.fromarray((m * 255).astype(np.uint8)).filter(ImageFilter.MinFilter(3))
    m = np.asarray(m.filter(ImageFilter.GaussianBlur(0.9)), np.float32) / 255
    return m


def tone(gray: np.ndarray, weights: np.ndarray, lo: float, hi: float, gamma: float) -> np.ndarray:
    """Stretch the levels measured where weights > .5 onto lo..hi, lifted."""
    sel = gray[weights > 0.5] if (weights > 0.5).any() else gray.ravel()
    p2, p98 = np.percentile(sel, [2, 98])
    t = np.clip((gray - p2) / max(p98 - p2, 1), 0, 1) ** gamma
    return lo + t * (hi - lo)


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('model')
    ap.add_argument('--preview')
    a = ap.parse_args()
    sess = ort.InferenceSession(a.model, providers=['CPUExecutionProvider'])
    files = sorted(f for f in glob.glob(os.path.join(NOW, '*.webp'))
                   if not f.endswith(('-cut.webp', '-gray.webp')))
    thumbs = []
    for f in files:
        name = os.path.splitext(os.path.basename(f))[0]
        im = Image.open(f).convert('RGB')
        gray = np.asarray(im.convert('L'), np.float32)
        if name in FRAMES:
            if name in INVERT:
                gray = 255 - gray
            g = tone(gray, np.ones_like(gray), 120, 246, 0.8)
            out = Image.fromarray(g.astype(np.uint8)).convert('RGB')
            out.save(os.path.join(NOW, f'{name}-gray.webp'), quality=84)
        else:
            m = matte(sess, im)
            g = tone(gray, m, 46, 238, 0.75)
            rgba = np.zeros((*gray.shape, 4), np.uint8)
            rgba[..., 0] = rgba[..., 1] = rgba[..., 2] = g.astype(np.uint8)
            rgba[..., 3] = ((m + (1 - m) * BG_ALPHA) * 255).astype(np.uint8)
            out = Image.fromarray(rgba, 'RGBA')
            out.save(os.path.join(NOW, f'{name}-cut.webp'), quality=84)
        thumbs.append(out)
        print(name, 'frame' if name in FRAMES else 'cut')
    if a.preview:
        W = 300
        H = round(W * 675 / 1200)
        sheet = Image.new('RGB', (4 * (W + 10) + 10, 4 * (H + 10) + 10), (243, 242, 236))
        for k, t in enumerate(thumbs):
            t = t.resize((W, H))
            bg = Image.new('RGBA', (W, H), (243, 242, 236, 255))
            # the ruled lines the page will draw
            px = bg.load()
            for y in range(H):
                for x in range(W):
                    if (x + y) % 6 == 0:
                        px[x, y] = (170, 172, 176, 255)
            bg.alpha_composite(t.convert('RGBA'))
            sheet.paste(bg.convert('RGB'), (10 + (k % 4) * (W + 10), 10 + (k // 4) * (H + 10)))
        sheet.save(os.path.join(a.preview, 'now_cut_sheet.jpg'))


if __name__ == '__main__':
    main()
