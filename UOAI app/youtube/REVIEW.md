# REVIEW.md — UOAI Provider YouTube 16:9 Launch Video (Narrated + Captions)

## 1. Creative & Sync Decisions
- **Native 16:9 Recomposition:** Built from scratch at `1920 × 1080 @ 30 fps`, **`84.50 s`** (`2535 frames`) — never squeezed from the 9:16 reel. Every scene uses widescreen-native architecture: macro pullback hook, 3-column duplication schematic, left-to-right Shared AI Engine SVG bus, two-column live phone walkthrough, dual side-by-side developer proof phones, horizontal brand lockup, and clean YouTube End Screen.
- **Voice-First Clock & Captions:** Locked to your ElevenLabs narration (`uoai-launch_script.mp3`, `80.43 s`, 191 words) with 37 conversational landscape caption groups (`40 px` Outfit 800, active `#20BBE8` word highlight) anchored cleanly in the bottom safe band (`y = 912 px`, zero overlap with scene UI above `y = 880 px`).
- **Audio Mix:** Narration at `1.0`, BGM (`district_four.mp3` entering on `12.315 s` strong bar) ducked to `0.13` under speech with `2.2 s` end fade, and subtle click/sub-impact SFX aligned to visual locks (`28.26 s`, `46.06 s`, `71.28 s`).

## 2. Measured vs. Visually Inspected
- **Measured (`hyperframes check --json`):**
  - Lint: `0` errors (`5` intentional warnings — unified `captions.html` track + composition-local clip offsets).
  - Runtime: `0` errors, `0` warnings.
  - Layout: `0` errors, `0` warnings, `0` info (**0 total issues**).
  - Contrast: **`49 / 49`** text checks passed.
  - Craft (`599` samples): `0` warnings (`0` `line_unread`, `0` `dead_stretch`, `0` `text_below_floor`).
  - Audio: `0` errors, `0` warnings; sync and peaks measured programmatically (not auditioned by ear).
- **Visually Inspected:** All 14 key beat snapshots (`0.5 s` through `84.25 s`). Caught and fixed a P0 blank-phone frame on `#yv-p1` at `67.5 s` (`yt_vision.html`) by conforming `#yv-v1` playback rate (`0.54×`, `13.50 s`) so both dual-proof phones stay live throughout the scene, then re-verified at `67.5 s`.

## 3. Warnings Kept on Purpose
- `composition_file_too_large` (`captions.html`, 544 lines): Kept as a single sub-composition so all 37 landscape caption groups stay on one Studio `captions` track.
- `nested_media_start_basis_ambiguous` (`yt_reveal.html` `#yr-v2..v4`, `yt_vision.html` `#yv-v2`): Composition-local offsets inside their owning scenes.
