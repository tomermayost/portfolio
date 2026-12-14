"""Generate the page background: faint printed-circuit traces (45/90 degree routing, vias, pads, IC footprints).

Deterministic (fixed seed), so the committed SVG can be rebuilt: python scripts/gen-pcb.py
The tile is 1200px wide and centred on the page; its middle band (behind the text column) is kept sparse.
"""
import math
import random

random.seed(7)
W = H = 1200
STEP = 12
DIRS = [(1, 0), (1, 1), (0, 1), (-1, 1), (-1, 0), (-1, -1), (0, -1), (1, -1)]
paths, vias, pads, chips = [], [], [], []


def density(x, y):
    # 1 at the edges, low in the centre column where the copy sits.
    d = abs(x - W / 2) / (W / 2)
    return 0.12 + 0.88 * min(1, max(0, (d - 0.25) / 0.45)) ** 1.4


def bus(x, y, d, n, length):
    """n parallel traces that turn together by 45 degrees."""
    dx, dy = DIRS[d]
    nx, ny = -dy, dx  # normal
    norm = math.hypot(nx, ny)
    nx, ny = nx / norm, ny / norm
    gap = 8
    pts = [[(x + nx * gap * k, y + ny * gap * k)] for k in range(n)]
    cx, cy, cd = x, y, d
    for _ in range(random.randint(2, 4)):
        seg = random.randint(4, length) * STEP
        dx, dy = DIRS[cd]
        f = seg / math.hypot(dx, dy) if dx and dy else seg
        cx, cy = cx + dx * f, cy + dy * f
        nx2, ny2 = -dy, dx
        nn = math.hypot(nx2, ny2)
        for k in range(n):
            pts[k].append((cx + nx2 / nn * gap * k, cy + ny2 / nn * gap * k))
        cd = (cd + random.choice([-1, 1])) % 8
    for p in pts:
        if all(20 < a < W - 20 and 20 < b < H - 20 for a, b in p):
            paths.append(p)
            if random.random() < 0.7:
                vias.append(p[-1])
            if random.random() < 0.3:
                vias.append(p[0])


tries = 0
while len(paths) < 150 and tries < 4000:
    tries += 1
    x, y = random.uniform(40, W - 40), random.uniform(40, H - 40)
    if random.random() > density(x, y):
        continue
    bus(x, y, random.randrange(0, 8, 2), random.choice([1, 2, 3, 3, 4, 5]), random.choice([6, 9, 12]))

# IC footprints and pads near the edges.
for _ in range(9):
    while True:
        x, y = random.uniform(60, W - 200), random.uniform(60, H - 160)
        if random.random() < density(x + 70, y) - 0.2:
            break
    w, h = random.choice([(96, 64), (120, 72), (72, 72)])
    chips.append((round(x), round(y), w, h))
for _ in range(26):
    while True:
        x, y = random.uniform(40, W - 40), random.uniform(40, H - 40)
        if random.random() < density(x, y) - 0.1:
            break
    pads.append((round(x), round(y)))


def fmt(p):
    return "M" + " L".join(f"{round(a)} {round(b)}" for a, b in p)


out = [f'<svg xmlns="http://www.w3.org/2000/svg" width="{W}" height="{H}" viewBox="0 0 {W} {H}">']
out.append('<g fill="none" stroke="#151b21" stroke-width="1.4" stroke-linejoin="round" stroke-linecap="round">')
out.append(f'<path d="{" ".join(fmt(p) for p in paths)}"/>')
out.append("</g>")
out.append('<g fill="#0a0c0f" stroke="#1b232b" stroke-width="1.4">')
out.extend(f'<circle cx="{round(a)}" cy="{round(b)}" r="3.2"/>' for a, b in vias)
out.append("</g>")
out.append('<g fill="none" stroke="#171e25" stroke-width="1.2">')
for x, y, w, h in chips:
    out.append(f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="3"/>')
    for i in range(8, w - 4, 12):
        out.append(f'<path d="M{x + i} {y - 7}v5M{x + i} {y + h + 2}v5"/>')
out.append("</g>")
out.append('<g fill="#131920">')
for x, y in pads:
    out.append(f'<rect x="{x}" y="{y}" width="7" height="10" rx="1.5"/><rect x="{x + 11}" y="{y}" width="7" height="10" rx="1.5"/>')
out.append("</g></svg>")
open("public/images/bg/pcb.svg", "w", encoding="utf-8").write("".join(out))
print(len(paths), "traces", len(vias), "vias")
