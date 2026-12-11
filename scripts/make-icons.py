"""Rasterize a geometric 한 icon to PNG using only the standard library.

Shapes live in a 512x512 design space: a purple (rounded) square and the
white strokes of ㅎ + ㅏ + ㄴ. Coverage is supersampled 3x3 for smooth edges.
"""
import struct
import sys
import zlib

BG = (0x7C, 0x5C, 0xFF)
FG = (0xFF, 0xFF, 0xFF)
DX = -11  # centre the glyph horizontally

# rectangles (x0, y0, x1, y1) and the ring of ㅎ (cx, cy, r_outer, r_inner)
RECTS = [
    (175, 104, 235, 136),   # ㅎ short top stroke
    (125, 158, 285, 190),   # ㅎ long stroke
    (330, 100, 364, 330),   # ㅏ vertical
    (364, 198, 412, 230),   # ㅏ tick
    (150, 330, 184, 420),   # ㄴ vertical
    (150, 386, 392, 420),   # ㄴ horizontal
]
RING = (205, 258, 52, 22)


def glyph_hit(x, y, scale):
    # map back from scaled space around the centre (256,256)
    gx = (x - 256) / scale + 256 - DX
    gy = (y - 256) / scale + 256
    for x0, y0, x1, y1 in RECTS:
        if x0 <= gx < x1 and y0 <= gy < y1:
            return True
    cx, cy, ro, ri = RING
    d2 = (gx - cx) ** 2 + (gy - cy) ** 2
    return ri * ri <= d2 <= ro * ro


def bg_hit(x, y, rounded):
    if not rounded:
        return True
    r = 112
    cx = min(max(x, r), 512 - r)
    cy = min(max(y, r), 512 - r)
    return (x - cx) ** 2 + (y - cy) ** 2 <= r * r


def render(size, rounded, scale):
    ss = 3
    step = 512 / (size * ss)
    rows = []
    for py in range(size):
        row = bytearray([0])  # filter byte
        for px in range(size):
            bg = fg = 0
            for sy in range(ss):
                y = (py * ss + sy + 0.5) * step
                for sx in range(ss):
                    x = (px * ss + sx + 0.5) * step
                    if bg_hit(x, y, rounded):
                        bg += 1
                        if glyph_hit(x, y, scale):
                            fg += 1
            n = ss * ss
            a = bg / n
            t = fg / bg if bg else 0
            col = [round(BG[i] * (1 - t) + FG[i] * t) for i in range(3)]
            row += bytes(col + [round(a * 255)])
        rows.append(bytes(row))
    raw = b"".join(rows)

    def chunk(tag, data):
        return struct.pack(">I", len(data)) + tag + data + struct.pack(">I", zlib.crc32(tag + data) & 0xFFFFFFFF)

    ihdr = struct.pack(">IIBBBBB", size, size, 8, 6, 0, 0, 0)  # RGBA
    return b"\x89PNG\r\n\x1a\n" + chunk(b"IHDR", ihdr) + chunk(b"IDAT", zlib.compress(raw, 9)) + chunk(b"IEND", b"")


def svg():
    parts = [f'<rect x="{x0 + DX}" y="{y0}" width="{x1 - x0}" height="{y1 - y0}"/>' for x0, y0, x1, y1 in RECTS]
    cx, cy, ro, ri = RING
    w = ro - ri
    parts.append(f'<circle cx="{cx + DX}" cy="{cy}" r="{(ro + ri) / 2}" fill="none" stroke="#fff" stroke-width="{w}"/>')
    return ('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">\n'
            '  <rect width="512" height="512" rx="112" fill="#7c5cff"/>\n'
            '  <g fill="#fff">' + "".join(parts) + '</g>\n</svg>\n')


if __name__ == "__main__":
    out = sys.argv[1]
    jobs = [
        ("pwa-192.png", 192, True, 1.0),
        ("pwa-512.png", 512, True, 1.0),
        ("pwa-maskable-512.png", 512, False, 0.78),
        ("apple-touch-icon.png", 180, False, 0.92),
    ]
    for name, size, rounded, scale in jobs:
        with open(f"{out}/{name}", "wb") as f:
            f.write(render(size, rounded, scale))
        print(name, size)
    with open(f"{out}/icon.svg", "w", encoding="utf-8", newline="\n") as f:
        f.write(svg())
    print("icon.svg")
