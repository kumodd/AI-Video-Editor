# SPEC — Wireless Mic Recorder: "Why Two Phones?" (Reel 2)

GOAL:    Show creators via a crisp flat 2D technical schematic why moving a second Android phone closer solves distance audio problems, highlighting mic gain, remote trigger, and WAV backup.
OUTPUT:  HyperFrames, 1080 x 1920 (9:16 vertical), 30 fps
TIME:    25.20 s x 30 fps = 756 frames (voiceover: script2.mp3 normalized to assets/audio/voiceover.mp3, 22.60 s, starts at 0.25 s, speech ends ~22.73 s, CTA hold 2.47 s)
LOOK:    ground #F1F5F9 (matte slate blueprint, subtle flat drafting cross-ticks #CBD5E1, 0% gradient);
         ink #0F172A;
         camera accent #2563EB (light tint #DBEAFE);
         mic accent #F97316 (signal orange);
         link accent #14B8A6 (teal, bright #2DD4BF on dark console);
         record dot accent #EF4444;
         end-card emerald CTA #10B981 & official icon forest green #243E26 / ivory #F4F3EA;
         display face Archivo Black 400 at 56–66 px, tracking -0.02em;
         body/label face Outfit 700/800 at 30–44 px;
         technical readout face JetBrains Mono 700 at 28–32 px;
         medium: strict flat 2D vector schematic — solid fills, 5–6 px #0F172A rounded strokes, hard-edged flat offset shadows (+10..14 px, 0 px blur), 0% glow, 0% vignette, 0% grain.
SAFE:    top 0..168 px empty;
         hero visuals & display headlines strictly inside y = 195..1125 px (x = 70..1010 px);
         captions strictly inside y = 1175..1315 px (bottom: 610px);
         bottom 1330..1920 px clean ground only.
SHOTS:   (exact seconds aligned to script2 voiceover silence boundaries with VOICE_OFFSET = 0.25 s)
         - Scene 1 (scene-distance):  0.00–4.25 s  (f0–f128)   · Side-view 3.0 m schematic: speaker left, tripod camera right, fading waves + LOW meter
         - Scene 2 (scene-split):     4.25–7.82 s  (f128–f235) · Combined device splits into PHONE 1 CAMERA (cobalt) ≠ PHONE 2 MIC (orange/forest)
         - Scene 3 (scene-placement): 7.82–14.68 s (f235–f440) · Same room blueprint: Phone 2 drops at 0.3 m beside speaker, meter fills, teal wireless arc links to tripod Phone 1
         - Scene 4 (scene-controls):  14.68–19.92 s (f440–f598)· Ink #0F172A instrument console rebuilds across GAIN (+4 dB SAFE) → REMOTE (REC press) → MP4 + WAV
         - Scene 5 (scene-endcard):   19.92–25.20 s (f598–f756)· Official app icon + Google Play search typing + balanced emerald CTA + 2.47 s clean hold
         - Captions (captions):       0.00–25.20 s (f0–f756)   · Word-synced 2–5 word ink badges with orange hard shadow & teal active word highlight
SOUND:   voiceover.mp3 at 0.25 s (volume 1.0, -16.9 LUFS);
         bgm.mp3 (wallpaper.mp3 from 10.0 s) ducked via data-automation (0.26 → 0.12 under voice → 0.24 outro → 0.0 fade) + highpass 120 Hz, peaking 2500 Hz -3 dB, limiter -1 dB;
         10 normalized tactile SFX aligned +0.033 s after visual hits.
BANNED:  dark void floating small elements; neon glow/bloom/particles; gradients/glass/blurred shadows;
         blank seam frames at cuts; three cards in a row; docked corner logo;
         unverified hype claims ("zero latency", "studio quality", "works on every phone").
