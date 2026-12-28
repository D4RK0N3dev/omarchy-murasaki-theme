#!/usr/bin/env python3
"""Draws every wallpaper except 5-omarchy. Usage: build.py [output-dir]

Needs rsvg-convert, ImageMagick and Noto CJK (sans and serif).

Omarchy scales a wallpaper to fill the screen and crops the rest, so text stays
inside x 480-3360 (whole on 4:3) and y 540-1620 (whole on 32:9).
"""
import subprocess
import sys
import tomllib
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
OUT = Path(sys.argv[1]) if len(sys.argv) > 1 else ROOT / "backgrounds"
C = tomllib.loads((ROOT / "colors.toml").read_text())
W, H = 3840, 2160
BG, ACCENT, MUTED = C["background"], C["accent"], C["muted"]
SERIF, SANS = "Noto Serif CJK JP", "Noto Sans CJK JP"


def mix(a, b, t):
    pairs = [(int(a[i:i + 2], 16), int(b[i:i + 2], 16)) for i in (1, 3, 5)]
    return "#" + "".join(f"{round(x + (y - x) * t):02x}" for x, y in pairs)


def text(s, x, y, size, fill, font=SERIF, weight=400, anchor="middle", spacing=0):
    return (f'<text x="{x}" y="{y}" font-family="{font}" font-size="{size}" font-weight="{weight}" '
            f'fill="{fill}" text-anchor="{anchor}" letter-spacing="{spacing}" xml:lang="ja">{s}</text>')


def column(s, x, top, size, pitch, fill, **kw):
    """Vertical text: one character per line, `top` is the top of the first."""
    return "".join(text(c, x, top + size * 0.88 + i * pitch, size, fill, **kw) for i, c in enumerate(s))


def seal(x, y, size):
    """A hanko: the kanji cut out of a small rounded square."""
    return (f'<rect x="{x - size / 2}" y="{y}" width="{size}" height="{size}" rx="{size * 0.12}" fill="{C["red"]}"/>'
            + text("紫", x, y + size * 0.78, size * 0.76, BG, weight=700))


def murasaki():
    return (text("紫", W / 2, 1180, 300, ACCENT, weight=500)
            + "".join(text(c, W / 2 + (i - 1.5) * 88, 1330, 44, MUTED, font=SANS, weight=300)
                      for i, c in enumerate("むらさき")))


def shizuka():
    return (column("静かな夜", 3170, 960, 96, 164, ACCENT)
            + column("しずかなよる", 3282, 966, 38, 112, MUTED))


def ookii():
    return (text("紫", 2580, 1610, 1440, mix(BG, C["selection"], 0.5), weight=900)
            + text("むらさき", 560, 1130, 140, ACCENT, anchor="start", spacing=52)
            + text("murasaki", 566, 1240, 46, C["dark_foreground"], font=SANS, weight=300, anchor="start", spacing=22))


def tsukinami():
    """The moon over seigaiha (青海波), the traditional wave pattern."""
    r, top, out = 160, 1330, [f'<circle cx="{W / 2}" cy="1010" r="330" fill="{ACCENT}"/>']
    rows = (H - top) // (r // 2) + 3
    for row in range(rows):
        line = mix(C["muted"], BG, min(0.35 + row * 0.06, 0.85))
        y = top + row * r // 2
        for col in range(-1, W // (2 * r) + 2):
            x = col * 2 * r + (r if row % 2 else 0)
            for k in (1, 0.75, 0.5, 0.25):
                out.append(f'<circle cx="{x}" cy="{y}" r="{r * k}" fill="{BG}" stroke="{line}" stroke-width="4"/>')
    return "".join(out)


def manyou():
    """Man'yoshu 1:20, by Princess Nukata: the violet fields."""
    lines = ["あかねさす", "紫野行き", "標野行き", "野守は見ずや", "君が袖振る"]
    out = []
    for i, line in enumerate(lines):
        x, top = 2370 - i * 180, 640 + i * 62
        for j, c in enumerate(line):
            out.append(column(c, x, top + j * 112, 80, 0, ACCENT if c == "紫" else C["light_foreground"]))
    return "".join(out) + seal(1470, 1500, 84)


for name, draw in {"2-murasaki": murasaki, "3-shizuka": shizuka, "4-ookii": ookii,
                   "1-tsukinami": tsukinami, "6-manyou": manyou}.items():
    svg = (f'<svg xmlns="http://www.w3.org/2000/svg" width="{W}" height="{H}">'
           f'<rect width="{W}" height="{H}" fill="{BG}"/>{draw()}</svg>')
    png = subprocess.run(["rsvg-convert"], input=svg.encode(), stdout=subprocess.PIPE, check=True).stdout
    # 4:4:4 keeps thin violet strokes sharp.
    subprocess.run(["magick", "png:-", "-strip", "-sampling-factor", "4:4:4", "-quality", "93",
                    str(OUT / f"{name}.jpg")], input=png, check=True)
