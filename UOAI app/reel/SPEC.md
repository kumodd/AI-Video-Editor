# SPEC.md — UOAI Provider Vertical Launch Reel (9:16)

GOAL:    Hook Android developers and privacy-minded users in the first 2 seconds with the duplicated-model problem, reveal UOAI Provider's shared local AI engine with real Galaxy M35 footage, and invite developers to comment what they would build.
OUTPUT:  HyperFrames, 1080 x 1920 (9:16 Vertical), 30 fps
TIME:    84.5 s x 30 fps = 2535 frames; narrated clock driven by ElevenLabs voiceover (0.20–80.33 s, 193 words) over bgm_district_four.mp3 (vol 0.13 under voice, fades out 82.5–84.5 s).

SAFE ZONE (vertical.md):
  - Top clear band: 0–168 px (status / platform search bar)
  - Active hero + text + captions band: 168–1330 px (hero visual 188–1120 px; burned-in captions 1148–1312 px, full width centered, max text width 860 px)
  - Lower decoration only: 1330–1920 px (platform caption, handle, buttons)

LOOK:
  - Light daylight surfaces matching UOAI Provider UI (#F3F7FB, #FFFFFF, #EDF4FA, #F0FAF7), slate alert shift (#0F172A) on the problem turn ("But there's a problem"), and brand midnight navy (#091428) + cyan (#20BBE8) for CTA & End Screen.
  - Display: Outfit 800, 56–76 px, tracking -0.03em; Body/Badges: Inter 600/700, 28–36 px; Telemetry/API: JetBrains Mono 600, 28–32 px; Captions: Outfit 800, 44 px on opaque midnight-navy scrim pill (rgba(9,20,40,0.92), white ink + #20BBE8 active word highlight).
  - Precision 8 px graphite phone bezel (#16202E, 36 px radius) centered horizontally for real Galaxy M35 screen recordings; zero 3D tilt, zero fake UI buttons.

SHOTS (locked to transcribed anchor timestamps):
  - Shot 1 (`r_hook`, 0.00–6.80 s): Macro Airplane Mode + live Gemma 4 stream on Frame 0 (thumbnail!), pulls back at 2.90 s ("on-device AI") with crisp top headline "One model. Every app?" + "Zero extra downloads" pill at 4.48 s.
  - Shot 2 (`r_problem`, 6.80–25.20 s): Real private chat (6.80–11.75 s) -> dark-slate transition on 11.80 s ("But there's a problem") -> 3 Android app containers (Notes, Keyboard, Chat) each downloading 2.4 GB duplicate weights (= 7.2 GB wasted, 13.3–20.3 s) -> three impact bars synced to "More storage" (20.49 s), "More RAM usage" (21.52 s), "Unnecessary duplication" (22.96 s).
  - Shot 3 (`r_idea`, 25.20–37.30 s): Daylight blueprint ground. Three duplicate blocks collapse into ONE local model node (2.41 GB) at 28.34 s -> connector lines fan out to Notes, Chat, Keyboard, Tools at 31.20 s -> crisp 3-beat hits at 33.21 s / 34.20 s / 35.40 s ("One model. / Multiple apps. / Truly local AI.").
  - Shot 4 (`r_reveal`, 37.30–57.20 s): Centered real phone proof cycling through Overview (37.3–42.3 s), Open-weight Gemma 4/Qwen catalog + live reload (42.3–48.1 s, mint `127.0.0.1:8765/v1` pill at 46.14 s), Shared Layer Plugins & Clients (48.1–53.0 s), and speed-ramped Airplane Mode chat (53.0–57.2 s).
  - Shot 5 (`r_vision`, 57.20–70.70 s): Mint studio ground. Real Hardware & Inference Settings (AUTO/CPU/GPU/NPU, 32K ctx, Vulkan Mali, 57.2–63.5 s) -> Voice Lab live 5.59 s transcript + OpenAI-compatible `POST /v1/chat/completions` badge (63.5–70.7 s).
  - Shot 6 (`r_cta`, 70.70–80.70 s): Brand midnight navy (#091428). Official icon + "UOAI Provider" lockup lands at 71.30 s (+ sfx_sub), "One Private AI. Powering All Your Apps." in #20BBE8 at 72.81 s -> developer CTA prompt card "What would you build?" at 76.40 s.
  - Shot 7 (`r_end`, 80.70–84.50 s): End Screen held dead still — official icon, "UOAI PROVIDER", "Private. Local. On-Device AI.", and "Available on Google Play." badge.

BANNED:
  - Text or product UI inside top 168 px or bottom 590 px (below y=1330)
  - Dark void with small floating boxes, neon/particles/glassmorphism, 3-card feature grids, docked corner logo, titles moving after landing, text under 28 px
  - Visual screens duplicating spoken sentences verbatim (captions track owns the transcript)

QA:
  - t=0.3 s (thumbnail), t=16.5 s (3-app 7.2 GB duplication), t=23.8 s (3 problem bars), t=34.5 s (1 model -> 4 apps diagram), t=46.8 s (real phone + 127.0.0.1 API pill), t=60.5 s (hardware tuning), t=74.0 s (CTA tagline), t=82.5 s (Google Play end screen)
