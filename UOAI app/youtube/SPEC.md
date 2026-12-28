# SPEC.md — UOAI Provider YouTube 16:9 Launch Video (Narrated + Word-Synced Captions)

GOAL:    Explain why duplicated on-device AI models break down on Android, reveal UOAI Provider's shared local AI engine with real Galaxy M35 footage, and engage Android developers in a crisp widescreen YouTube format.
OUTPUT:  HyperFrames, 1920 x 1080 (16:9 YouTube), 30 fps
TIME:    84.5 s x 30 fps = 2535 frames; voice-first clock driven by ElevenLabs narration (0.20–80.33 s, 191 words) over bgm_district_four.mp3 (vol 0.13 under voice, fades out 82.3–84.5 s).

LAYOUT & SAFE ZONES:
  - Content safe box: x = 192..1728 px, y = 76..880 px (80% title-safe horizontally, clear above bottom captions band)
  - Burned-in landscape captions band: y = 912..1000 px (90–120 px from bottom), Outfit 800 40 px on dark-navy scrim pill with #20BBE8 active word highlight, 37 conversational groups (4–6 words each).

SHOTS (locked to transcribed anchor timestamps):
  - Shot 1 (`yt_hook`, 0.00–6.80 s): Macro Airplane Mode + live Gemma 4 stream on Frame 0 (YouTube thumbnail!), smooth pullback at 2.80 s to right-anchored phone as left editorial copy "One AI. Every app?" + "Zero extra downloads" pill lands on 4.45 s.
  - Shot 2 (`yt_problem`, 6.80–25.20 s): Daylight split (real phone left + "Private & offline first." right, 0–4.95 s) -> slate #0F172A wipe on 11.80 s ("But there's a problem") -> widescreen 3-column duplication schematic (Notes, AI Keyboard, Chat App each filling +2.4 GB = 7.2 GB wasted, 13.3–20.3 s) -> 3 widescreen pain rows synced to 20.49 s / 21.52 s / 22.96 s.
  - Shot 3 (`yt_idea`, 25.20–37.30 s): Cool blueprint #EDF4FA widescreen left-to-right data-flow diagram: 1 Local Model hub on left (2.41 GB · Loaded Once) locks on 28.34 s -> horizontal SVG bus fans out right to 4 client app cards (Notes, Chat, Keyboard, Tools) at 30.8 s -> 3 synced pills at 33.21 s / 34.20 s / 35.40 s.
  - Shot 4 (`yt_reveal`, 37.30–57.20 s): Architectural white #FFFFFF two-column hero stage. Left phone cycles Overview (0–5.0 s), Open Weights & live reload (5.0–10.8 s), Plugins & Clients governance (10.8–15.7 s), and speed-ramped Airplane Mode chat (15.7–19.9 s). Right editorial stage swaps synced proof headers + mint `127.0.0.1:8765/v1` pill on 46.14 s.
  - Shot 5 (`yt_vision`, 57.20–70.70 s): Mint studio #EFFAF6 widescreen dual-proof stage: Hardware & Inference Tuning phone left + Voice Lab live transcription phone right, unified top header shifting at 63.50 s from "Built for Android Devs." to "Build Great Apps. Skip Plumbing." (`POST /v1/chat/completions`), ending with Midnight Navy iris flood.
  - Shot 6 (`yt_cta`, 70.70–80.70 s): Brand Midnight Navy #091428. Official icon + horizontal "UOAI Provider" wordmark lands at 71.30 s (+ sfx_sub), "One Private AI. Powering All Your Apps." in #20BBE8 at 72.81 s -> developer prompt card "What would you build with shared On-Device AI?" at 76.40 s.
  - Shot 7 (`yt_end`, 80.70–84.50 s): Clean YouTube End Screen — official icon + "UOAI PROVIDER", "Private. Local. On-Device AI.", and "Available on Google Play." cyan CTA badge held dead still.
