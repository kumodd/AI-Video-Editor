# REVIEW.md — UOAI Provider Vertical Launch Reel (9:16)

## 1. Creative & Sync Decisions
- **Format:** `1080 × 1920` (9:16 vertical), `30 fps`, **`84.50 s`** (`2535 frames`), narrated by your ElevenLabs voiceover (`uoai-launch_script.mp3`, `80.43 s`, 191 cleaned words) plus a `3.80 s` Google Play End Screen.
- **Voice-First Clock:** Transcribed with `hyperframes transcribe --model small.en` (`assets/audio/transcript.json`). Every scene cut, diagram hit (`More storage` `20.49 s`, `More RAM usage` `21.52 s`, `Duplication` `22.96 s`, `One model` `33.21 s`, `Multiple apps` `34.20 s`, `Truly local AI` `35.40 s`, `UOAI Provider` `71.30 s`, `One Private AI. Powering All Your Apps.` `72.81 s`), and 55-group word-highlighted caption locks directly to spoken timestamps.
- **Platform Safe Zones:** All headers, phone frames, diagrams, and captions sit inside the cross-platform TikTok + Instagram Reels + YouTube Shorts safe window (`y = 294..1320 px`), leaving the top status/search bar and lower caption/action chrome unobstructed.
- **Audio Mix:** Voiceover at `1.0`, BGM (`district_four.mp3` entering on the `12.315 s` strong bar) ducked cleanly to `0.13` under voice with `2.2 s` tail fade, and subtle click/sub-impact SFX aligned to visual locks.

## 2. Measured vs. Visually Inspected
- **Measured (`hyperframes check --json`):**
  - Lint: `0` errors (`5` intentional warnings — see §4).
  - Runtime: `0` errors (`vo-main` duration tightened to exact `80.43 s`).
  - Layout: `0` errors, `1` minor TikTok right-rail warning (`Tools` node at `x=843 px`, strictly inside IG Reels & YT Shorts).
  - Contrast: `33 / 33` text checks passed.
  - Craft (`599` samples): `0` warnings (`0` `line_unread`, `0` `dead_stretch`, `0` `text_below_floor`).
  - Audio: `0` errors, `0` warnings; voiceover timestamps and SFX peaks were measured programmatically (mix not auditioned by ear).
- **Visually Inspected:** 14 initial full-reel beat snapshots + 8 post-polish verification snapshots (`0.5 s`, `18.0 s`, `34.8 s`, `46.8 s`, `73.5 s`, `78.5 s`, `82.5 s`, `84.25 s`). Verified: balanced two-line `"One Private AI. / Powering All Your Apps."` lockup, clean dark-navy caption pill contrast on both light and dark scenes, legible real Galaxy M35 footage inside the centered phone bezel, and crisp Google Play End Screen.

## 3. Weakest Shot & Future Polish
- **Weakest shot:** `r_idea.html` (`34.8 s`) — the 4-app row (`Notes | Chat | Keyboard | Tools`) sits slightly right of TikTok's strict right-rail edge (`843 px`); stacking as a clean `2×2` grid would clear even TikTok's strictest right margin if posting heavily to TikTok.

## 4. Warnings Kept on Purpose
- `composition_file_too_large` (`captions.html`, 620 lines): Kept as a single captions sub-composition so Studio displays all 55 word-synced caption groups on one unified `data-track-kind="captions"` track (per `captions.md`).
- `nested_media_start_basis_ambiguous` (`r_reveal.html` `#rr-v2..v4`, `r_vision.html` `#rv-v2`): Composition-local clip sequence offsets inside their owning scenes.
