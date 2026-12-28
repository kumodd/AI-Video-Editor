# REVIEW — Wireless Mic Recorder: "Why Two Phones?" (Reel 2)

## Creative Calls
- **Built:** Option 2 ("Why Two Phones?") — 100% highly flat 2D vector technical schematic (1080×1920, 30 fps, 25.20 s / 756 frames) driven directly by the user's `script2.mp3` voiceover (normalized to `assets/audio/voiceover.mp3`).
- **Distinct visual identity from Reel 1:** Matte slate blueprint ground (`#F1F5F9`) with drafting cross-ticks, architectural charcoal ink (`#0F172A`), cobalt camera (`#2563EB`), signal orange mic (`#F97316`), active teal wireless link (`#14B8A6`), and `JetBrains Mono` readouts, while keeping Phone 2's forest-green screen (`#243E26`) echoing the real Play Store app icon.
- **Fresh music bed:** `wallpaper.mp3` (sliced from `10.0 s`) distinct from Reel 1's `district_four.mp3`.
- **Zero blank seam frames & zero GSAP lint warnings** carried over cleanly from Reel 1's lessons learned.

## Fixes Applied After First Visual Pass
1. **`INPUT` meter vs `CAMERA`/`PHONE 1` label overlap (P0):** Moved the `INPUT` level meter card in both `scene-distance.html` and `scene-placement.html` from top-right (`x=696`) to wide-open top-left (`x=114, y=444`), and lowered the `WIRELESS` arc crest in `scene-placement.html` so `PHONE 2`, `WIRELESS`, `INPUT`, and `PHONE 1` all have crisp breathing room (visually verified at `0.3s`, `8.12s`, and `14.3s`).
2. **Gain badge reveal timing (P1):** Changed `#s4-safe-badge` to pop cleanly (`scale: 0.78→1`, `opacity: 0→1`) once the orange fader enters the green `SAFE` zone at `0.86 s` local.
3. **Caption micro-overlap (P1):** Tightened `end = Math.min(nextRawStart - 0.05, rawEnd + 0.14)` in `captions.html` — eliminating all 7 `content_overlap` info notices (`0` layout infos).

## Measured vs. Visually Inspected (and What Was Not Checked)
- **Measured (`hyperframes check --json`):**
  - `ok: true` · Lint: **0 errors, 0 warnings**
  - Runtime: **0 errors, 0 warnings**
  - Contrast: **27/27 passed**
  - Craft: **0 errors, 0 warnings**
  - Audio: **0 errors, 0 warnings**
  - Layout: **0 errors, 5 cross-platform `outside_safe_zone` warnings, 0 info** (kept on purpose — see below).
- **Audio measurement only (NOT listened to):**
  - `voiceover.mp3`: 48 kHz stereo, `22.60 s`, `-16.9 LUFS` integrated, `-4.7 dBTP` true peak, 0 clipping.
  - `bgm.mp3`: sliced from `wallpaper.mp3` at `10.0 s`, normalized, highpassed `120 Hz`, carved `-3 dB` @ `2.5 kHz`, limiter `-1 dB`, ducked via automation (`0.26 → 0.12 → 0.24 → 0.0` fade).
  - 10 normalized tactile SFX aligned `+0.033 s` (1 frame) after each visual cause.
  - **Important:** Audio was **measured programmatically, not heard by ear** — play through the Studio preview once to verify balance before rendering MP4.
- **Visually inspected (`read_file`):**
  - Full `review-beats.jpg`, `review-phone.jpg` (360 px width), and all 4 `review-seam-*.jpg` strips.
  - Post-fix `contact-sheet.jpg` across `0.3s, 8.12s, 14.3s, 15.9s, 17.6s, 19.3s, 22.8s, 24.95s`.

## Warnings Kept on Purpose
- **5 `outside_safe_zone` warnings** (`#s1-title`, `#s2-title`, `#s3-title`, `#s5-cta-text`, `#captions`): All top titles sit at `y >= 198 px` and captions sit at `bottom: 610px` (`y ≈ 1235–1290 px`) inside the standard `168–1330 px` Reels/Shorts band (`vertical.md`). Centering keeps the blueprint layout visually balanced; warnings trigger only on the strictest combined TikTok/Shorts overlays.

## Weakest Shot & Next-Pass Idea
- **Weakest shot:** `scene-placement.html` (`8.12–11.6 s`) holds the empty room before Phone 2 drops in while the speaker says *"With Wireless Mic Recorder, keep one phone on your tripod"*. Bringing a subtle floating blueprint ghost outline of Phone 2 at `x=368` slightly earlier would telegraph the drop before it hits.
