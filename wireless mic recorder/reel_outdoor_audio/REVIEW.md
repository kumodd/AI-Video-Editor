# REVIEW — Wireless Mic Recorder: "Outdoor Noise vs Close Mic" (Reel 4)

## Creative Calls
- **Built:** Reel 4 ("Outdoor Noise vs Close Mic") — 100% highly flat 2D outdoor vector reel (1080×1920, 30 fps, 25.80 s / 774 frames) driven directly by the user's `script4.mp3` voiceover (normalized to `assets/audio/voiceover.mp3`).
- **Distinct visual identity across the 4-reel series:** Bright daylight sky-mist (`#F0F9FF`), crisp flat outdoor park/road card (`#BAE6FD` sky, `#FACC15` sun, `#4ADE80` hills, `#475569` road with passing red compact car), coral noise warning (`#EF4444`), emerald voice win (`#10B981`), and sky-blue local-first accent (`#0EA5E9`).
- **Brand honesty compliance:** Capture breakdown bars in Scenes 2 & 3 are explicitly labelled **`ILLUSTRATIVE`** with qualitative `HIGH`/`LOW` markers (never inventing unmeasured dB claims).
- **Fresh 4th music bed:** `carefree.mp3` (sliced from `8.0 s`, normalized `-16 LUFS`).

## Fixes Applied After First Visual Pass
1. **Sun-behind-head overlap (P0):** In `scene-outdoor.html`, moved the flat yellow sun from `cx=192, cy=522` (directly touching the creator's head) to wide-open sky at `cx=678, cy=500`, shifting the cloud left to `x=336` (verified visually at `0.3s` and `1.58s`).
2. **Meter label readability (P1):** Raised initial opacity of `#s3-lbl-voice` and `#s3-lbl-noise` in `scene-closemic.html` from `0.3` → `0.6` so `HIGH`/`LOW` stay legible before Phone 2 drops and flips the meters.

## Measured vs. Visually Inspected (and What Was Not Checked)
- **Measured (`hyperframes check --json`):**
  - `ok: true` · Lint: **0 errors, 0 warnings**
  - Runtime: **0 errors, 0 warnings**
  - Contrast: **31/31 passed**
  - Craft: **0 errors, 0 warnings**
  - Audio: **0 errors, 0 warnings**
  - Layout: **0 errors, 7 cross-platform `outside_safe_zone` warnings, 0 info** (kept on purpose — see below).
- **Audio measurement only (NOT listened to):**
  - `voiceover.mp3`: 48 kHz stereo, `23.33 s`, `-16.9 LUFS` integrated, `-4.7 dBTP` true peak, `0` clipping.
  - `bgm.mp3`: sliced from `carefree.mp3` at `8.0 s`, normalized, highpassed `120 Hz`, carved `-3 dB` @ `2.5 kHz`, limiter `-1 dB`, ducked via automation (`0.26 → 0.12 → 0.24 → 0.0` fade).
  - 11 normalized tactile SFX aligned `+0.033 s` (1 frame) after each visual hit.
  - **Important:** Audio was **measured programmatically, not heard by ear** — play through the Studio preview once to verify balance before rendering MP4.
- **Visually inspected (`read_file`):**
  - Full `review-beats.jpg`, `review-phone.jpg` (360 px width), and all 4 `review-seam-*.jpg` strips.
  - Post-fix `contact-sheet.jpg` across `0.3s, 1.58s, 12.67s, 25.55s`.

## Warnings Kept on Purpose
- **7 `outside_safe_zone` warnings** (`#s1-title`, `#s2-title`, `#s3-title`, `#s4-title`, `#s4-r3` title, `#s5-cta-text`, `#captions`): All top titles stay `y >= 198 px` and captions sit at `bottom: 610px` (`y ≈ 1235–1290 px`) inside the standard `168–1330 px` Reels/Shorts band (`vertical.md`). Centering keeps the outdoor cards balanced.

## Weakest Shot & Next-Pass Idea
- **Weakest shot:** `scene-closemic.html` (`9.61–12.5 s`) holds the park clear of Phone 2 for ~3 s before `"place a second compatible Android phone"`; showing a dashed blueprint target slot at `x=348` earlier would foreshadow the drop.
