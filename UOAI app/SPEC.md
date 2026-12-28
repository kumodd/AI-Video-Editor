# SPEC.md — UOAI Provider Launch Film ("Zero Bars, Full Brain")

GOAL:    Prove to Android users and developers that UOAI Provider runs real open-weight LLMs, voice transcription, offline tools, and a shared localhost API completely offline on a real 6 GB RAM phone — leaving them confident and eager to install it.
OUTPUT:  HyperFrames, 1920 x 1080, 30 fps
TIME:    54.4 s x 30 fps = 1632 frames; 88.2 BPM (district_four.mp3 starting at 12.315 s), 20.4 frames/beat, 81.6 frames/bar (2.72 s/bar), 20 bars total.

LOOK:
  - Worlds & grounds:
      * Studio Daylight (Scenes 1, 7): #F3F7FB flat ice-surface with a single soft radial highlight (#FFFFFF at 45% opacity behind device)
      * Architectural White (Scenes 2, 6): #FFFFFF flat ground with 1px #D8E3EE structural rules
      * Cool Blueprint (Scene 3): #EDF4FA flat ground
      * Deep Cobalt Split (Scene 4): #FFFFFF canvas with #0B1B34 crisp vertical editorial band (left 34%)
      * Acoustic Mint (Scene 5): #EFFAF6 pale mint ground echoing the app's AUDIO READY pill
      * Brand Midnight Navy (Scene 8 End Card): #091428 solid fill + localized radial glow behind icon only (#20BBE8 at 18% opacity, 420px radius, zero full-screen linear banding)
  - Ink & Accents:
      * Primary ink (light worlds): #0D1B2A; Secondary ink: #48607A (contrast >= 6.4:1 on #F3F7FB)
      * Primary accent: Cobalt #0077CC (used on one highlight word or primary rule per scene)
      * Status accent: Mint-Teal #0C6B58 ink on #C2F5E8 pill fill (echoing real app status pills)
      * Brand End-Card Cyan: #20BBE8 + pure #FFFFFF ink on #091428
  - Typography (all bundled HyperFrames fonts):
      * Display: Outfit 700/800, 64–92 px, tracking -0.03em, line-height 1.05
      * Body / Subhead: Inter 500/600, 30–36 px (strictly >= 28 px floor), tracking -0.01em, line-height 1.35
      * Technical / API / Hardware: JetBrains Mono 600, 28–32 px, tracking 0
  - Medium & Depth:
      * Real Android 1080x2340 screen recordings housed in a precision 10px satin-graphite bezel (#16202E, outer radius 44px, inner screen radius 34px) with a directional contact shadow (0 28px 64px rgba(13, 27, 42, 0.16), 0 4px 12px rgba(13, 27, 42, 0.08)); no fake notch covering real UI, no 3D tilt.
      * Magnified live-UI crops (1.5x–2.6x) framed as flat precision cards (2px #0077CC or #0C6B58 border, 20px radius, crisp shadow) that isolate real controls without fabricating UI.

OBJECTS:
  - Real Galaxy M35 5G screen recordings (CFR 30fps, 1080x2340, 8 edited clips in assets/clips/)
  - Official UOAI Provider app icon (assets/brand/icon-512x512.png — midnight navy square, cyan U-arc, 4-point white star)
  - Real loopback indicator pill (`● 127.0.0.1:8765/v1`) matching the app's exact mint-teal badge grammar

MOTION:
  - Enter (arrivals): expo.out / power4.out, 14–22 frames (0.46–0.73 s)
  - Camera / Reframe / Colour Flood: power2.inOut, 15–20 frames (0.50–0.67 s)
  - Exit / Whip: power3.in, 7–10 frames (0.23–0.33 s)
  - Staggers: words 2–3 frames (0.07–0.10 s), UI callouts 3–4 frames (0.10–0.13 s)
  - Landed titles stay dead still until exit; zero breathing/floating idle loops; zero fade+slide-up template repetition.
  - Title entrance variety across scenes:
      * Scene 1: blur-sharpens per word (blur 8px->0, no translate)
      * Scene 2: horizontal clip-path reveal from structural rule
      * Scene 3: per-word ink darkening (#9FB4C8 -> #0D1B2A, zero movement)
      * Scene 4: crisp mask slide-up from baseline rule (left cobalt band)
      * Scene 5: blur-sharpens whole line (8px -> 0 in 0.18s)
      * Scene 6: horizontal clip-path wipe from top hairline
      * Scene 7: blur swap on one stage for synced single-line proofs
      * Scene 8: icon precision scale (0.82->1.0, expo.out) + horizontal wordmark wipe

SHOTS:
  - Shot 1 (`hook`, 0.00–5.44 s, frames 0–163):
      Frame 0 opens 2.4x macro on real Airplane Mode status bar + live Gemma 4 streaming tokens (clip01_hook_stream.mp4). At 1.2s camera pulls back smoothly (power2.inOut, 0.75s) to right-anchored device on #F3F7FB studio ground. Left copy "No signal." (1.7s) / "Still thinking." (2.2s, cobalt accent on "thinking.") + spec line "Captured live · Galaxy M35 · 6 GB RAM" (2.9s).
      Sound: bgm_district_four enters at 0.0s on bar 1 downbeat (vol 0.24, 0.3s fade-in).
      Handoff: whip-shift left into Scene 2 at 5.20s.
  - Shot 2 (`reveal`, 5.44–10.88 s, frames 163–326):
      Device anchored left (clip02_intro_overview.mp4: New Chat -> Drawer -> Overview). Right stage reveals "UOAI Provider" (0.25s) + "One local AI engine for Android." (0.75s). At 2.65s when Overview opens on screen, mint loopback pill `● 127.0.0.1:8765/v1` snaps in + sfx_click (vol 0.28).
      Handoff: device glides right and scale-morphs into Scene 3.
  - Shot 3 (`models`, 10.88–17.68 s, frames 326–530):
      #EDF4FA ground. Left copy "Open weights. No token needed." (ink darken, 0.2s) + "Gemma 4 · Qwen · .litertlm" (0.9s). Center-right shows clip03_models_reload.mp4 (catalog scroll -> live Loading bar -> snaps ● Ready at ~5.5s). At 3.0s a 1.65x magnified live crop of the reload card expands beside the device showing the real progress bar snap to ● Ready + sfx_click at 5.5s.
      Handoff: crisp dip-cut into Scene 4.
  - Shot 4 (`chat`, 17.68–27.20 s, frames 530–816):
      Split editorial stage (#0B1B34 left 36%, #FFFFFF right 64%). Hero device fills 84% height playing clip04_chat_ramp.mp4 (Thinking -> 33x full-response stream -> 1x finished Summary Table at t=7.0s). Left band reads "Real-time reasoning." (0.25s), swaps cleanly via blur-swap at 3.8s to "Zero cloud latency." At 6.6s camera punches in (1.52x) onto the real rendered Markdown Summary Table while playback runs 1x calm!
      Handoff: mint colour flood into Scene 5.
  - Shot 5 (`voice`, 27.20–34.00 s, frames 816–1020):
      #EFFAF6 pale mint ground. Left headline "Speak naturally." / "Transcribed on-device." (0.25s). Right device plays clip05_asr_voice.mp4 (● LLM LIVE red meter 0..3.3s -> scrolls to LLM Direct Transcript 3.3..6.8s). At 4.1s a 1.6x zoomed spotlight card isolates the real transcript ("Local artificial intelligence makes speech recognition available directly on your device.") + measured badge "6.2s audio · 5.59s local" + sfx_click.
      Handoff: crisp horizontal wipe into Scene 6.
  - Shot 6 (`hardware`, 34.00–40.80 s, frames 1020–1224):
      #FFFFFF architectural ground. Top-left headline "Built for real phone silicon." (0.2s). Left half presents clip06_tts_voices.mp4 (All Voices 7 + INT8/FP32 RAM compatibility table — honest UI only, no fake playback) labeled "Offline neural voices · RAM verified". Right half enters at 2.1s with clip07_hw_settings.mp4 (AUTO/CPU/GPU/NPU + 32K ctx -> Hardware diagnostics 5.30 GB RAM / Vulkan: mali) labeled "AUTO / CPU / GPU / NPU · Vulkan".
      Handoff: cobalt rail slide into Scene 7.
  - Shot 7 (`layer`, 40.80–48.96 s, frames 1224–1469):
      #F3F7FB ground with vertical cobalt rail. Left hero device plays clip08_shared_layer.mp4 (0..1.8s Overview 127.0.0.1 -> 1.8..3.8s Plugins calculator/device_info -> 3.8..5.8s Clients governance -> 5.8..8.16s Native LaTeX Ax=λx & x³+y³=z³+w³). Right stage holds persistent header "One shared AI layer." and swaps a single crisp proof phrase in exact sync with each screen ("Loopback API · 127.0.0.1:8765/v1" -> "Offline Kotlin tools & audit trail" -> "Per-app client approval" -> "Native offline LaTeX math"). At 6.3s camera punches cleanly onto the x³+y³=z³+w³ LaTeX card!
      Handoff: #091428 Midnight Navy flood at 48.6s into Scene 8.
  - Shot 8 (`endcard`, 48.96–54.40 s, frames 1469–1632):
      #091428 brand midnight navy. 0.0–2.0s: Centered claim "Your device. Your AI. Zero cloud." ("Zero cloud." in #20BBE8). At 2.0s claim blurs out (0.2s); official icon-512x512.png scales cleanly in (2.2s, expo.out) + sfx_sub (peak aligned 1 frame after icon settle), "UOAI Provider" wordmark wipes in beside it (2.55s), tagline "One Private AI. Powering All Your Apps." + loopback pill `127.0.0.1:8765/v1` settle by 2.95s and hold dead still through 54.40s while bgm_district_four fades cleanly over final 1.6s.

BANNED:
  - Dark void with small floating UI boxes (reserved brand midnight navy solely for End Card)
  - Glow, bloom, neon, lens flares, floating particles, mesh gradients, glassmorphism cards
  - Cream-paper + serif + italic accent + numbered "01 / 02" labels + tiny mono caps pills
  - Three cards in a row, KPI grids, title over dimmed screenshot, docked corner logo
  - Breathing/floating idle loops, titles drifting after landing, every scene fading+sliding up
  - 3D tilted device mockups, invented UI controls, fake TTS playback animations

QA:
  - t=0.2s (Frame 6): Thumbnail check — crisp macro Airplane Mode + live Gemma 4 tokens, zero black, zero clipping
  - t=3.2s: Hook pulled back — phone right, "No signal. Still thinking." left, readable at 360px
  - t=8.5s: Reveal — Overview screen showing 127.0.0.1:8765 alongside "UOAI Provider" and loopback pill
  - t=16.5s: Models — magnified reload card snapped to ● Ready beside open-weight catalog
  - t=25.2s: Chat payoff — 1.5x zoomed Markdown Summary Table sharp and legible
  - t=32.5s: Voice payoff — exact transcript card readable + "6.2s audio · 5.59s local"
  - t=38.5s: Hardware split — TTS RAM table left + Vulkan/NPU diagnostics right, zero overlap
  - t=47.2s: Shared layer payoff — native LaTeX x³+y³=z³+w³ sharp and legible
  - t=52.5s: End card — official icon + UOAI Provider + tagline centered in 80% title-safe zone
