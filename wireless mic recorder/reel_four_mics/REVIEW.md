# REVIEW — Wireless Mic Recorder: "Up to 4 Wireless Mics" (Reel 3)

## Creative Calls
- **Built:** Reel 3 ("Up to 4 Wireless Mics") — 100% highly flat 2D vector broadcast multi-mic reel (1080×1920, 30 fps, 25.40 s / 762 frames) driven directly by the user's `script3.mp3` voiceover (normalized to `assets/audio/voiceover.mp3`).
- **Distinct visual identity from Reels 1 & 2:** Warm studio off-white ground (`#F8F7F4`), ink `#111318`, cobalt camera (`#2563EB`), and 4 distinct channel colors (`#10B981` emerald, `#F59E0B` amber, `#8B5CF6` violet, `#F43F5E` coral), echoing the official Play Store app icon inside the mic phones and end card.
- **Faithful Pro labeling:** Whisper transcription confirmed `"in Pro"` is spoken in `script3.mp3`, so the dark 4-channel console footer accurately reads **`PRO · MULTI-MIC MIXER`**.
- **Fresh music bed:** `modern_jazz_samba.mp3` (sliced from `10.0 s`) distinct from Reels 1 & 2.

## Fixes Applied After First Visual Pass
1. **Use-case read-time (`line_unread` craft warnings):** In `scene-usecases.html`, brought Row 2 in at `0.62 s` and Row 3 at `1.12 s` local, then added crisp `scale: 1→1.03→1` emphasis punches right on `"interviews,"`, `"lessons,"`, and `"creator shoots."`. Every row now stays readable for `>= 2.3 s` — clearing both `line_unread` warnings (`0` craft warnings!).

## Measured vs. Visually Inspected (and What Was Not Checked)
- **Measured (`hyperframes check --json`):**
  - `ok: true` · Lint: **0 errors, 0 warnings**
  - Runtime: **0 errors, 0 warnings**
  - Contrast: **29/29 passed**
  - Craft: **0 errors, 0 warnings**
  - Audio: **0 errors, 0 warnings**
  - Layout: **0 errors, 6 cross-platform `outside_safe_zone` warnings, 0 info** (kept on purpose — see below).
- **Audio measurement only (NOT listened to):**
  - `voiceover.mp3`: 48 kHz stereo, `22.67 s`, `-16.8 LUFS` integrated, `-4.7 dBTP` true peak, `0` clipping.
  - `bgm.mp3`: sliced from `modern_jazz_samba.mp3` at `10.0 s`, normalized, highpassed `120 Hz`, carved `-3 dB` @ `2.5 kHz`, limiter `-1 dB`, ducked via automation (`0.26 → 0.13 → 0.25 → 0.0` fade).
  - 12 normalized tactile SFX aligned `+0.033 s` (1 frame) after each visual hit.
  - **Important:** Audio was **measured programmatically, not heard by ear** — play through the Studio preview once to verify balance before rendering MP4.
- **Visually inspected (`read_file`):**
  - Full `review-beats.jpg`, `review-phone.jpg` (360 px width), and all 4 `review-seam-*.jpg` strips.
  - Post-fix `contact-sheet.jpg` across `17.8s, 19.3s, 23.6s, 25.15s`.

## Warnings Kept on Purpose
- **6 `outside_safe_zone` warnings** (`#s1-title`, `#s2-title`, `#s4-title`, `#s5-cta-text`, `#captions`, and row title edge): All top titles stay `y >= 198 px` and captions sit at `bottom: 610px` (`y ≈ 1235–1290 px`) inside the standard `168–1330 px` Reels/Shorts band (`vertical.md`). Centering keeps the broadcast editorial layout balanced.

## Weakest Shot & Next-Pass Idea
- **Weakest shot:** `scene-multiply.html` mid-frame (`6.08s`) briefly shows the lower branch stub before `MIC 2` / `MIC 3` / `MIC 4` pop in; drawing each color branch segment synchronously with its own phone would feel even tighter.
