# SPEC — Wireless Mic Recorder: "Up to 4 Wireless Mics" (Reel 3)

GOAL:    Show podcasters, interviewers, and educators that Wireless Mic Recorder Pro lets them connect up to 4 compatible Android phones as wireless mics to 1 camera phone in one mixer setup.
OUTPUT:  HyperFrames, 1080 x 1920 (9:16 vertical), 30 fps
TIME:    25.40 s x 30 fps = 762 frames (voiceover: script3.mp3 normalized to assets/audio/voiceover.mp3, 22.67 s, starts at 0.25 s, speech ends ~22.81 s, CTA hold 2.59 s)
LOOK:    ground #F8F7F4 (warm broadcast studio off-white, 0% gradient);
         ink #111318;
         camera cobalt #2563EB;
         channel 1 emerald #10B981;
         channel 2 sunburst amber #F59E0B;
         channel 3 electric violet #8B5CF6;
         channel 4 coral rose #F43F5E;
         display face Archivo Black 400 at 56–66 px;
         body face Outfit 700/800 at 30–44 px;
         readout face JetBrains Mono 700 at 24–30 px;
         medium: strict flat 2D broadcast vector — solid fills, 5–6 px #111318 rounded strokes, hard offset shadows (+10..14 px, 0 px blur), zero gradients/glows/blurs.
SAFE:    top 0..168 px empty;
         hero visuals & headlines strictly inside y = 195..1125 px (x = 70..1010 px);
         captions strictly inside y = 1175..1315 px (bottom: 610px);
         bottom 1330..1920 px clean ground only.
SHOTS:   (exact seconds matched to script3 voiceover silence gaps, VOICE_OFFSET = 0.25 s)
         - Scene 1 (scene-group):    0.00–4.38 s  (f0–f131)   · Studio podcast table with 4 color-coded speakers & 1 tripod camera phone ("4 VOICES · 1 PHONE?")
         - Scene 2 (scene-multiply): 4.38–7.79 s  (f131–f234) · 1 cobalt camera phone branches into 2×2 grid of 4 color-coded Android mic phones
         - Scene 3 (scene-mixer):    7.79–16.44 s (f234–f493) · Dark 4-channel studio mixer console (CH 1–4 faders, live VU segments, PRO · MULTI-MIC MIXER footer)
         - Scene 4 (scene-usecases): 16.44–20.03 s(f493–f601) · 3 stacked flat use-case rows: Interviews & Podcasts / Lessons & Workshops / Group Creator Shoots
         - Scene 5 (scene-endcard):  20.03–25.40 s(f601–f762) · Official app icon + Google Play search bar typing + balanced emerald CTA + 2.59 s clean hold
         - Captions (captions):      0.00–25.40 s (f0–f762)   · Word-synced 2–4 word ink badges with amber hard shadow & emerald active word
SOUND:   voiceover.mp3 at 0.25 s (volume 1.0, -16.8 LUFS);
         bgm.mp3 (modern_jazz_samba.mp3 from 10.0 s) ducked via data-automation (0.26 → 0.13 under voice → 0.25 outro → 0.0 fade) + highpass 120 Hz, peaking 2500 Hz -3 dB, limiter -1 dB;
         11 normalized tactile SFX aligned +0.033 s after visual causes.
BANNED:  blank seam frames; gradients/glows/blurred shadows; overlapping SVG labels;
         unverified hype claims ("zero latency", "studio quality", "works on every phone").
