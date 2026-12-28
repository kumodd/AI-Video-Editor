from PIL import Image, ImageDraw
import os, math

GIF_DIR = "/Users/kumodyadav/Desktop/AI Video Editor/FormFit/exercise_gifs"
OUT_DIR = "/Users/kumodyadav/Desktop/AI Video Editor/FormFit/production/qa"
os.makedirs(OUT_DIR, exist_ok=True)

# Master order & peak timestamps (seconds) for visual QA
EXERCISES = [
    ("squats",            "Squats",            "FREE", "Side 90°",    2.6, 20, 1.50),
    ("pushups",           "Push-ups",          "FREE", "Side 90°",    2.7, 20, 1.55),
    ("lunges",            "Lunges",            "FREE", "Oblique 45°", 4.4, 20, 1.30),
    ("planks",            "Planks",            "FREE", "Side 90°",    2.4, 20, 1.20),
    ("jumping_jacks",     "Jumping Jacks",     "FREE", "Front 0°",    1.5, 24, 0.80),
    ("glute_bridges",     "Glute Bridges",     "PRO",  "Side 90°",    2.8, 20, 1.55),
    ("wall_sits",         "Wall Sits",         "PRO",  "Side 90°",    2.4, 20, 1.20),
    ("high_knees",        "High Knees",        "PRO",  "Oblique 45°", 1.8, 24, 0.62),
    ("burpees",           "Burpees",           "PRO",  "Side 90°",    3.2, 24, 1.50),
    ("mountain_climbers", "Mountain Climbers", "PRO",  "Side 90°",    1.8, 24, 0.62),
    ("side_planks",       "Side Planks",       "PRO",  "Front 0°",    2.4, 20, 1.20),
    ("pike_pushups",      "Pike Push-ups",     "PRO",  "Side 90°",    2.8, 20, 1.55),
    ("situps",            "Sit-ups",           "PRO",  "Side 90°",    2.8, 20, 1.55),
    ("leg_raises",        "Lying Leg Raises",  "PRO",  "Side 90°",    2.9, 20, 1.62),
    ("jump_squats",       "Jump Squats",       "PRO",  "Side 90°",    2.3, 24, 1.48),
]

BG = (20, 26, 34)  # #141A22
def non_bg_bbox(img_rgb, tol=8):
    px = img_rgb.load()
    w, h = img_rgb.size
    minx, miny, maxx, maxy = w, h, -1, -1
    for y in range(h):
        for x in range(w):
            r, g, b = px[x, y]
            if abs(r - BG[0]) > tol or abs(g - BG[1]) > tol or abs(b - BG[2]) > tol:
                if x < minx: minx = x
                if y < miny: miny = y
                if x > maxx: maxx = x
                if y > maxy: maxy = y
    if maxx < 0:
        return None
    return (minx, miny, maxx, maxy)

total_kb = 0
print(f"{'#':>2} {'File':<22} {'Size':>7} {'Dim':>7} {'Frames':>6} {'Loop':>4} {'MAE':>6} {'TopM':>5} {'BotM':>5} {'LM':>4} {'RM':>4} {'Status'}")
print("-" * 98)

rows, cols = 3, 5
tile = 256
pad = 12
hdr = 34
grid_w = pad + cols * (tile + pad)
grid_h = pad + rows * (tile + hdr + pad)
grid_start = Image.new("RGB", (grid_w, grid_h), (11, 15, 20))
grid_peak = Image.new("RGB", (grid_w, grid_h), (11, 15, 20))
ds = ImageDraw.Draw(grid_start)
dp = ImageDraw.Draw(grid_peak)

for idx, (ex_id, label, tier, angle, dur, fps, peak_t) in enumerate(EXERCISES):
    fn = f"{ex_id}.gif"
    path = os.path.join(GIF_DIR, fn)
    kb = os.path.getsize(path) / 1024.0
    total_kb += kb

    im = Image.open(path)
    n_frames = im.n_frames
    loop = im.info.get("loop")
    im.seek(0)
    f0 = im.convert("RGB")
    im.seek(n_frames - 1)
    fl = im.convert("RGB")
    mae = sum(abs(a - b) for p0, pl in zip(f0.getdata(), fl.getdata()) for a, b in zip(p0, pl)) / (512 * 512 * 3)

    peak_fi = min(n_frames - 1, int(round(peak_t * fps)))
    im.seek(peak_fi)
    fp = im.convert("RGB")

    # Check bounding box margins across 0, mid, peak, and burpee jump (2.65s)
    check_fis = [0, n_frames // 4, peak_fi, (3 * n_frames) // 4]
    if ex_id == "burpees":
        check_fis.append(min(n_frames - 1, int(round(2.65 * fps))))
    if ex_id == "lunges":
        check_fis.append(min(n_frames - 1, int(round(3.35 * fps))))
    min_top, min_bot, min_l, min_r = 512, 512, 512, 512
    for cfi in check_fis:
        im.seek(cfi)
        bb = non_bg_bbox(im.convert("RGB"))
        if bb:
            min_top = min(min_top, bb[1])
            min_bot = min(min_bot, 511 - bb[3])
            min_l = min(min_l, bb[0])
            min_r = min(min_r, 511 - bb[2])

    ok = (kb <= 450 and im.size == (512, 512) and loop == 0 and min_top >= 16 and min_l >= 16 and min_r >= 16 and mae < 0.5)
    status = "OK" if ok else "CHECK"
    print(f"{idx+1:>2} {fn:<22} {kb:>5.1f}KB {im.size[0]}x{im.size[1]} {n_frames:>6} {str(loop):>4} {mae:>6.3f} {min_top:>4}px {min_bot:>4}px {min_l:>3}px {min_r:>3}px  {status}")

    r, c = divmod(idx, cols)
    x = pad + c * (tile + pad)
    y = pad + r * (tile + hdr + pad)
    txt = f"{idx+1}. {label} ({tier} · {angle}) · {kb:.0f}KB"
    ds.text((x + 4, y + 8), txt, fill=(226, 232, 240))
    dp.text((x + 4, y + 8), txt, fill=(226, 232, 240))

    grid_start.paste(f0.resize((tile, tile), Image.Resampling.LANCZOS), (x, y + hdr))
    grid_peak.paste(fp.resize((tile, tile), Image.Resampling.LANCZOS), (x, y + hdr))
    ds.rectangle([x, y + hdr, x + tile - 1, y + hdr + tile - 1], outline=(41, 52, 68), width=1)
    dp.rectangle([x, y + hdr, x + tile - 1, y + hdr + tile - 1], outline=(41, 52, 68), width=1)

# Also create burpees keyframe strip (stand, squat-in, plank, jump)
im_b = Image.open(os.path.join(GIF_DIR, "burpees.gif"))
strip = Image.new("RGB", (4 * 260 + 50, 290), (11, 15, 20))
db = ImageDraw.Draw(strip)
for i, (sec, nm) in enumerate([(0.0, "Stand"), (0.85, "Squat Hands"), (1.50, "Plank Hold"), (2.65, "Jump Apex")]):
    im_b.seek(min(im_b.n_frames - 1, int(round(sec * 24))))
    strip.paste(im_b.convert("RGB").resize((260, 260), Image.Resampling.LANCZOS), (10 + i * 270, 24))
    db.text((16 + i * 270, 6), f"Burpee · {nm} ({sec:.2f}s)", fill=(226, 232, 240))
strip.save(os.path.join(OUT_DIR, "burpees_keyframes.png"))

grid_start.save(os.path.join(OUT_DIR, "qa_grid_5x3_start.png"))
grid_peak.save(os.path.join(OUT_DIR, "qa_grid_5x3_peak.png"))
print("-" * 98)
print(f"TOTAL PACK SIZE: {total_kb/1024:.2f} MB (budget <= 7.00 MB)")
print(f"Saved grids to {OUT_DIR}")
