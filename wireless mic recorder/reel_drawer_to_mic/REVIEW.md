# REVIEW — Wireless Mic Recorder: "Drawer to Mic"

## Creative Calls & Storylines Not Built
- **Built:** Option 1 ("Drawer to Mic") — 100% highly flat 2D vector motion graphics (1080×1920, 30 fps, 23.30 s / 699 frames) driven directly by the user's own voiceover (`assets/audio/wireless_voice_over.mp3`, normalized to `assets/audio/voiceover.mp3`).
- **Visual continuity:** Borrowed the official app icon's forest green (`#243E26`), warm ivory mic silhouette (`#F4F3EA`), and crimson REC dot (`#C8322E`/`#EF4444`) inside the flat Phone 2 wireless mic screens so the real `assets/images/app-icon.png` lands as a natural payoff on the Google Play end card.
- **Strict flat medium:** Zero gradients, zero CSS glows/blooms, zero blurred box-shadows; uniform 5–6 px `#12151C` rounded strokes and hard-edged flat offset shadows across all 5 scenes and captions.
- **Not built (saved in `STORYLINES.md`):** Option 2 ("Why Two Phones?" technical schematic), Option 3 ("Phone 1 / Phone 2" split-screen with Play Store screenshots), and Option 4 ("Real Setup, Real Test" hybrid live footage).

## Fixes Applied After First Review Pass
1. **Cut-seam blank frames (P0):** Added immediate frame-0 visual presence across `scene-morph`, `scene-steps`, `scene-payoff`, and `scene-endcard` so every transition seam (`4.4s`, `12.23s`, `15.1s`, `17.93s`) renders solid content with zero white flashes.
2. **Mint colour flood center alignment (P0):** Switched `#s2-flood` from `transformOrigin: "540px 680px"` to `svgOrigin: "540 680"` so the radial mint flood expands cleanly from behind the center phone instead of the top-left corner.
3. **Scene 2 pacing & tripod leg clarity (P1):** Brought Phone 1 tripod camera on at `0.0s` (eliminating the empty mid-beat at `4.7s`), widened the tripod legs + cross-brace so the legs clearly flank `PHONE 1 · VIDEO`, and widened the `PHONE 2 · WIRELESS MIC` pill (`400 → 448 px`).
4. **GSAP timeline safety (P1):** Added `immediateRender: false` to all subsequent `tl.fromTo()` calls targeting the same selector — reducing lint warnings from 14 → **0**.
5. **End card CTA wrapping (P1):** Adjusted `#s5-cta-text` (`34px`, `max-width: 660px`, balanced padding) so `"Wireless Mic Recorder"` stays unbroken on line 1 and `Google Play` sits cleanly on line 2 (visually confirmed at `t=22.0s`).

## Measured vs. Visually Inspected (and What Was Not Checked)
- **Measured (`hyperframes check --json`):**
  - `ok: true` · Lint: **0 errors, 0 warnings**
  - Runtime: **0 errors, 0 warnings**
  - Contrast: **30/30 passed**
  - Craft (`187` samples): **0 errors, 0 warnings**
  - Audio: **0 errors, 0 warnings**
  - Layout: **0 errors, 5 cross-platform `outside_safe_zone` warnings** (kept on purpose — see below).
- **Audio measurement only (NOT listened to):**
  - `voiceover.mp3`: 48 kHz stereo, `20.767 s`, `-17.0 LUFS` integrated, `-4.7 dBTP` true peak, 0 clipping.
  - `bgm.mp3`: sliced from `district_four.mp3` at `12.0 s` (active `-14.3 dB` bar), normalized, carved around `2.5 kHz` (`-3 dB`), highpassed at `120 Hz`, ducked via automation (`0.28` intro → `0.13` under speech → `0.26` outro → `0.0` fade).
  - 11 tactile SFX normalized (`-16 LUFS`, `-2 dBTP` ceiling) and placed with peak offsets `+0.033 s` (1 frame) after their visual causes.
  - **Important:** Audio was **measured programmatically, not heard by ear** — please play through the Studio preview once to confirm voice-to-music balance and SFX taste before rendering the final MP4.
- **Visually inspected (`read_file` on PNG/JPG snapshots):**
  - Full `review-beats.jpg`, `review-phone.jpg` (360 px width), and all 4 `review-seam-*.jpg` strips.
  - Post-fix `contact-sheet-1.jpg` / `contact-sheet-2.jpg` covering `0s, 3.05s, 4.4s, 4.55s, 10.9s, 12.23s, 13.4s, 14.5s, 15.1s, 16.8s, 17.93s, 22s, 23.05s`.
  - Final `frame-00-at-22s.png` confirming balanced end-card CTA wrapping.

## Warnings Kept on Purpose
- **5 `outside_safe_zone` warnings** (`#s1-title-1`, `#s1-title-2`, `#s2-title`, `#s4-title`, `#captions`): All display headlines stay below `y = 196 px` and captions sit at `bottom: 610px` (`y ≈ 1235..1290 px`), strictly inside the standard `168..1330 px` Reels/Shorts band (`vertical.md`). Centering the layout across the canvas keeps the editorial poster composition balanced; the warnings trigger only against the strictest combined TikTok/Shorts overlays.

## Weakest Shot & Next-Pass Idea
- **Weakest shot:** `scene-steps` entry frame (`12.23s`) shows Phone 1 & Phone 2 partially peeking inside the edges of the white card during their 0.30 s slide-in. Slightly shortening that entry slide (`0.20s` or pre-scaling inside the card) would make the cut from Scene 2 feel even snappier.
- **Optional upgrade:** If you later record a 5-second real sample clip on two Android phones, swapping it into Scene 4 (`scene-payoff`) would add live-evidence proof alongside the flat vector explainer.
