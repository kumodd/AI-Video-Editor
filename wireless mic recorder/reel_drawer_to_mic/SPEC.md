# SPEC — Wireless Mic Recorder: "Drawer to Mic"

GOAL:    Show Android creators that a spare compatible Android phone can become a wireless microphone, ending with a clear Google Play search CTA.
OUTPUT:  HyperFrames, 1080 x 1920 (9:16 vertical), 30 fps
TIME:    23.30 s x 30 fps = 699 frames (voiceover: assets/audio/voiceover.mp3, 20.77 s, starts at 0.25 s, speech ends ~20.81 s, CTA hold 2.49 s)
LOOK:    ground #F4F5F7 (flat solid, 0% texture, 0% gradient);
         ink #12151C;
         primary accent #10B981 (mint flood tint #E6F9F1 for Scene 2, bright emerald highlight #34D399 on dark ground);
         camera accent #2563EB (soft tint #DBEAFE where needed);
         record dot accent #EF4444;
         wood drawer #F5B041 (inner wall #D98829, lip #C4761A);
         desk surface #E2E8F0;
         official icon forest green #243E26 / ivory #F4F3EA / crimson #C8322E (echoed in Phone 2 mic graphic & real app-icon.png on end card);
         display face Archivo Black 400 at 64–86 px, tracking -0.02em;
         body/label face Outfit 700/800 at 32–46 px, tracking 0.01em;
         medium: strict flat 2D vector SVG — solid fills, consistent 5 px #12151C rounded strokes, hard-edged flat offset shadows (+12 px X, +12 px Y, solid #CBD5E1 / #10B981 / rgba(18,21,28,0.16)), 0 px blur, 0% vignette, 0% grain, 0% glow.
SAFE:    top 0..168 px clear (platform status/search UI);
         hero graphics & display headlines strictly inside y = 190..1130 px (x = 70..1010 px);
         captions track strictly inside y = 1175..1320 px (bottom: 610px);
         bottom 1330..1920 px clear solid ground / non-essential framing only.
OBJECTS: - Wooden desk drawer (outer desk frame, inner wall depth, flat handle bar, cracked open 30% on Frame 0)
         - Dusty spare Android phone (bezel, speaker slit, punch-hole camera, side buttons, dim screen, flat Zz glyphs)
         - Phone 1 camera rig (flat Android phone in tripod clamp, folding tripod legs, cobalt #2563EB viewfinder lens, red REC dot)
         - Phone 2 wireless mic (flat Android phone displaying iconic capsule mic silhouette with top-right crimson REC dot + side arcs echoing app-icon.png + 5 deterministic vertical EQ bars)
         - Single architectural stage card (880 x 760 px) rebuilding in place across OPEN → PAIR → RECORD
         - Unified flat MP4 video file card (synchronized cobalt video frame + emerald waveform strip)
         - Official Google Play app icon (assets/images/app-icon.png) + flat Google Play search bar with magnifying glass and Play triangle SVG
MOTION:  enter: expo.out (0.35–0.45 s) / power4.out (0.32–0.42 s);
         pop/morph: back.out(1.4–1.6) (0.38–0.45 s) on position/scale only, never opacity/color;
         move/flood: power2.inOut (0.38–0.45 s);
         exit: power3.in (0.16–0.22 s);
         titles: blur-swap (blur(8px) → 0 in 0.15 s), DEAD STILL once landed.
         Zero repeat:-1 loops; all waveforms & animations are deterministic GSAP timeline keyframes.
SHOTS:   (exact seconds matched to user voiceover silence boundaries with VOICE_OFFSET = 0.25 s)
         - Scene 1 (scene-drawer):  0.00–4.40 s  (f0–f132)   · Frame 0 cracked drawer + SPARE PHONE? → opens 0.15 s → wakes & springs to emerald mic at 3.06 s ("Give it another job") + headline swap
         - Scene 2 (scene-morph):   4.40–12.23 s (f132–f367) · Mint colour flood → Phone 1 tripod camera (6.20 s) + Phone 2 wireless mic (8.20 s) + wireless link arcs upward (10.50 s)
         - Scene 3 (scene-steps):   12.23–15.10 s (f367–f453)· Single white stage card rebuilds: OPEN (12.60 s) → PAIR (13.20 s) → RECORD press & live bars (14.25 s)
         - Scene 4 (scene-payoff):  15.10–17.93 s (f453–f538)· Ink #12151C contrast card wipes in → Video + Voice arrows merge into unified MP4 + waveform card (16.25 s)
         - Scene 5 (scene-endcard): 17.93–23.30 s (f538–f699)· Clean #F4F5F7 wipe → official app icon drops (18.10 s) + title + Google Play search bar types "Wireless Mic Recorder" (18.35–19.55 s) + emerald CTA button + 2.49 s rock-solid hold (20.81–23.30 s)
         - Captions (captions):     0.00–23.30 s (f0–f699)   · Word-synced 3–5 word ink sticker badges at bottom: 610 px (y ≈ 1190..1310 px), clearing right after 20.81 s
SOUND:   voiceover.mp3 at 0.25 s (volume 1.0, normalized -16 LUFS);
         bgm.mp3 (district_four.mp3 from 12.0 s) full-length ducked via data-automation lane (0.28 intro → 0.13 under voice → 0.26 outro → 0.0 fade) + highpass/peaking carve/limiter FX chain;
         tactile SFX peak-aligned +0.033 s after visual cause (drawer whoosh, pop, shutter, ping, click variants, payoff whoosh, icon impact bass, search-bar typing).
BANNED:  dark void with floating small elements; neon glow, bloom, lens flares, floating particles;
         purple/blue gradients, mesh gradients, glass cards, blurred box-shadows;
         cream-paper serif editorial cliché; numbered 01/02 chips;
         three cards in a row; docked corner logo;
         text drifting after landing; fade-and-slide-up default on every element;
         unverified hype claims ("zero latency", "studio quality", "works on every phone").
QA:      - Frame 0 thumbnail reads immediately (cracked drawer, dusty phone, SPARE PHONE?)
         - Every object unmistakable without labels
         - Zero overlap between hero visuals (<= 1130 px) and captions (1175..1320 px)
         - All readable text >= 28 px (target >= 32 px) and legible at 360 px phone width
         - Audio measured via ffmpeg/hyperframes audio (voice ~ -16/-17 LUFS, true peak <= -1 dBTP)
