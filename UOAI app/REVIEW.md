# REVIEW.md — UOAI Provider Launch Film ("Zero Bars, Full Brain")

## 1. Creative Calls & Alternatives Not Built
- **Built:** Option A (**"Zero Bars, Full Brain"**) — 54.4 s (`1632` frames, `1920×1080`, `30 fps`, 20 exact bars at `88.2 BPM`), opening macro-tight on the real Android Airplane Mode status bar above live `gemma-4-E2B-it` token streaming and chaining through 8 distinct visual worlds (Studio Daylight, Architectural White, Cool Blueprint, Cobalt Split Band, Acoustic Mint, Dual Hardware Proof, Shared Local Layer, and Brand Midnight Navy End Card).
- **Editorial Honesty:** All 8 clips are CFR 30 fps conforms of the 7 real Galaxy M35 5G recordings; zero UI elements were invented, and the TTS showcase (`hardware.html`) honestly displays voice selection and live RAM compatibility checks without fabricating playback animations.
- **Not built (saved in `STORYLINES.md`):**
  - *Option B ("One Model, Not Five")* — split-screen "before/after" collapsing offline cloud failures and duplicate multi-GB downloads into one loopback server.
  - *Option C ("Loopback Manifesto `127.0.0.1`")* — kinetic Swiss-poster beat-cut film with full-bleed unframed 1.8× UI slices.

## 2. What Was Measured, Inspected, and Not Heard
- **Measured (`hyperframes check --json`):**
  - Lint: `0` errors (`2` intentional warnings — see §4).
  - Runtime: `0` errors, `0` warnings.
  - Layout: `0` errors, `0` warnings, `0` info across all sampled frames.
  - Contrast: `21 / 21` text checks passed.
  - Craft (`436` samples at `0.125 s` step): `0` `line_unread`, `0` `dead_stretch`, `0` `text_below_floor`, `0` `first_frame_empty`, `0` `film_silent`.
  - Audio timing: Beat grid (`district_four.mp3` @ `88.2 BPM`, entry at `12.315 s` strong bar) and SFX peak offsets (`sfx_click.mp3` peak `0.110 s`, `sfx_sub.mp3` peak `0.014 s`) measured via `hyperframes beats` and `hyperframes audio`.
- **Visually inspected:**
  - Full `hyperframes snapshot --review` pass (`51` frames across `review-beats.jpg`, `review-phone.jpg` at 360 px width, and all 7 seam strips `review-seam-01..07.jpg`), plus targeted payoff snapshots (`0.3 s`, `16.5 s`, `17.68 s`, `25.5 s`, `27.2 s`, `32.5 s`, `40.8 s`, `47.5 s`, `52.8 s`, `54.15 s`).
  - Fixes verified in pass 2: moved `#hook-airplane-tag` off the app header bar into the left margin; eliminated 1-frame blank seam flashes on `models`, `chat`, `voice`, `hardware`, and `layer`; resolved 12 px overlap on `#voi-sub` and 2-line wrap on `.voi-spot-meta`; tightened `layer.html` proof descriptions to clear all 3 `line_unread` warnings; aligned `.mod-loupe` mint lock and `sfx-model-ready` to the exact `● Ready` frame (`t=16.86 s`); moved initial hidden states to `gsap.set(...)` outside paused timelines.
- **Not heard:** Audio tracks (`bgm_district_four.mp3`, `sfx_click.mp3`, `sfx_sub.mp3`) were measured for beat/peak alignment and loudness, not auditioned by ear.

## 3. Weakest Shot & Future Improvement
- **Weakest shot:** `t=0.3 s` (`hook.html`) — `#hook-airplane-tag` in the left margin slightly touches the left graphite bezel edge (`~20 px` overlap on the dark frame, zero overlap on screen content). With another pass, nudging `left: 48px` with a thin 40 px horizontal leader line to the Airplane Mode icon would give it extra breathing room.
- **Audio upgrade option:** Signing in to HeyGen (`! npx hyperframes auth login`, free) would let us swap the local workspace BGM (`district_four.mp3`) for a custom-curated modern minimal electronic track or add a Voice Turbo narration pass if desired.

## 4. Warnings Kept on Purpose
- `nested_media_start_basis_ambiguous` (`models.html` `#mod-loupe-video` at `data-start="2.70"`, `voice.html` `#voi-spot-video` at `data-start="3.95"`): Kept intentionally because both timestamps are composition-local offsets matching when each magnified live-UI loupe enters, avoiding redundant video decoding and preventing `duplicate_media_discovery_risk`.
