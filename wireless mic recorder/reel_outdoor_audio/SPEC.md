# SPEC — Wireless Mic Recorder: "Outdoor Noise vs Close Mic" (Reel 4)

GOAL:    Show creators why outdoor single-phone recording captures more wind and background noise than voice, and how placing a second compatible Android phone nearby with Wireless Mic Recorder gives a practical local-first workflow.
OUTPUT:  HyperFrames, 1080 x 1920 (9:16 vertical), 30 fps
TIME:    25.80 s x 30 fps = 774 frames (voiceover: script4.mp3 normalized to assets/audio/voiceover.mp3, 23.33 s, starts at 0.25 s, speech ends ~23.38 s, CTA hold 2.42 s)
LOOK:    ground #F0F9FF (crisp daylight sky-mist, 0% gradient);
         ink #0F172A;
         sky card #BAE6FD, park green #4ADE80, asphalt #475569, sun #FACC15;
         noise coral #EF4444;
         camera cobalt #2563EB;
         mic orange #F97316;
         voice emerald #10B981;
         sky accent #0EA5E9;
         display face Archivo Black 400 at 52–66 px;
         body face Outfit 700/800 at 30–44 px;
         readout face JetBrains Mono 700 at 24–30 px;
         medium: strict flat 2D outdoor vector — solid fills, 5–6 px #0F172A rounded strokes, hard offset shadows (+10..14 px, 0 px blur), zero gradients/glows/blurs.
SAFE:    top 0..168 px empty;
         hero visuals & headlines strictly inside y = 195..1125 px (x = 70..1010 px);
         captions strictly inside y = 1175..1315 px (bottom: 610px);
         bottom 1330..1920 px clean ground only.
SHOTS:   (exact seconds matched to script4 voiceover silence gaps, VOICE_OFFSET = 0.25 s)
         - Scene 1 (scene-outdoor):  0.00–3.16 s  (f0–f95)    · Outdoor park & road with single tripod phone, passing car, wind curls
         - Scene 2 (scene-noise):    3.16–9.31 s  (f95–f279)  · Outdoor wind/noise hits far camera; bar meter shows WIND & NOISE 78% vs VOICE 22%
         - Scene 3 (scene-closemic): 9.31–16.03 s (f279–f481) · Phone 2 drops near speaker, wireless arc links Phone 1; bars flip VOICE 82% vs NOISE 18%
         - Scene 4 (scene-local):    16.03–20.45 s(f481–f614) · 3 stacked local-first workflow rows: Direct Local Link / Test Levels First / Saved On Device
         - Scene 5 (scene-endcard):  20.45–25.80 s(f614–f774) · Official app icon + Google Play search bar typing + balanced emerald CTA + 2.42 s clean hold
         - Captions (captions):      0.00–25.80 s (f0–f774)   · Word-synced 2–4 word ink badges with sky-blue hard shadow & emerald active word
SOUND:   voiceover.mp3 at 0.25 s (volume 1.0, -16.9 LUFS);
         bgm.mp3 (carefree.mp3 from 8.0 s) ducked via data-automation (0.26 → 0.12 under voice → 0.24 outro → 0.0 fade) + highpass 120 Hz, peaking 2500 Hz -3 dB, limiter -1 dB;
         11 normalized tactile SFX aligned +0.033 s after visual hits.
BANNED:  blank seam frames; gradients/glows/blurred shadows; overlapping SVG labels;
         unverified hype claims ("zero latency", "studio quality", "works on every phone").
