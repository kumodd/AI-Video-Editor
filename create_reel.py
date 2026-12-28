import json

DURATION = 25.5

REEL_SEGMENTS = [
    (0.0, 2.7, "PRE-CHORUS", "थक गया हूँ, रुका नहीं,"),
    (2.7, 5.3, "PRE-CHORUS", "टूटा हूँ, झुका नहीं,"),
    (5.3, 7.9, "PRE-CHORUS", "मंजिल अभी दूर सही,"),
    (7.9, 10.9, "PRE-CHORUS", "मैंने उम्मीद छोड़ी नहीं।"),
    (10.9, 13.06, "CHORUS DROP", "अभी हारना नहीं है,"),
    (13.06, 14.86, "CHORUS", "अभी रुकना नहीं है,"),
    (14.86, 19.30, "CHORUS", "जो सपना देखा है दिल ने,"),
    (19.30, 22.54, "CHORUS", "उसे खोना नहीं है।"),
    (22.54, 25.50, "OUTRO", "✦ अभी हारना नहीं है ✦")
]

# 1. index.html
index_html = f"""<!DOCTYPE html>
<html lang="hi">
<head>
  <meta charset="UTF-8">
  <title>अभी हारना नहीं है — Viral Motivational Reel (9:16)</title>
  <style>
    * {{
      margin: 0;
      padding: 0;
      box-sizing: border-box;
    }}
    body {{
      background: #050608;
      overflow: hidden;
      width: 1080px;
      height: 1920px;
    }}
    #root {{
      position: absolute;
      inset: 0;
      width: 1080px;
      height: 1920px;
      background: #050608;
    }}
  </style>
  <script src="assets/vendor/gsap.min.js"></script>
  <script src="assets/audio/audio-data.js"></script>
</head>
<body>
  <div
    id="root"
    data-composition-id="main"
    data-start="0"
    data-duration="{DURATION}"
    data-width="1080"
    data-height="1920"
  >
    <!-- Master Audio Track -->
    <audio
      id="song"
      class="clip"
      data-start="0"
      data-duration="{DURATION}"
      src="assets/audio/reel_audio.mp3"
      data-volume="1"
    ></audio>

    <!-- Scene 1: Dark Luxury Ambient & Floating Embers -->
    <div
      id="bg_vertical"
      class="clip"
      data-composition-id="bg_vertical"
      data-composition-src="compositions/bg_vertical.html"
      data-start="0"
      data-duration="{DURATION}"
      data-track-index="1"
      data-track-kind="graphics"
      data-width="1080"
      data-height="1920"
    ></div>

    <!-- Scene 2: Top Branding & Reactive Spectrum -->
    <div
      id="header_vertical"
      class="clip"
      data-composition-id="header_vertical"
      data-composition-src="compositions/header_vertical.html"
      data-start="0"
      data-duration="{DURATION}"
      data-track-index="2"
      data-track-kind="graphics"
      data-width="1080"
      data-height="1920"
    ></div>

    <!-- Scene 3: High-Energy Kinetic Typography Lyrics -->
    <div
      id="lyrics_vertical"
      class="clip"
      data-composition-id="lyrics_vertical"
      data-composition-src="compositions/lyrics_vertical.html"
      data-start="0"
      data-duration="{DURATION}"
      data-track-index="3"
      data-track-kind="captions"
      data-width="1080"
      data-height="1920"
    ></div>
  </div>

  <script>
    window.__timelines = window.__timelines || {{}};
    window.__timelines["main"] = gsap.timeline({{ paused: true }});
  </script>
</body>
</html>
"""

# 2. compositions/bg_vertical.html
bg_html = f"""<template>
  <style>
    #root {{
      position: absolute;
      inset: 0;
      width: 1080px;
      height: 1920px;
      background: radial-gradient(ellipse at 50% 45%, #18120c 0%, #0c0a08 50%, #040405 100%);
      overflow: hidden;
    }}
    .ambient-halo {{
      position: absolute;
      left: 50%;
      top: 50%;
      width: 900px;
      height: 1100px;
      transform: translate(-50%, -50%);
      background: radial-gradient(circle, rgba(243, 156, 18, 0.16) 0%, rgba(211, 84, 0, 0.08) 40%, rgba(0, 0, 0, 0) 75%);
      filter: blur(60px);
      pointer-events: none;
    }}
    .pulse-ring {{
      position: absolute;
      left: 50%;
      top: 52%;
      width: 680px;
      height: 680px;
      transform: translate(-50%, -50%);
      border-radius: 50%;
      border: 1px solid rgba(255, 195, 65, 0.12);
      box-shadow: 0 0 50px rgba(243, 156, 18, 0.08), inset 0 0 50px rgba(243, 156, 18, 0.05);
      pointer-events: none;
    }}
    .edge-vignette {{
      position: absolute;
      inset: 0;
      background: radial-gradient(ellipse at center, transparent 40%, rgba(2, 3, 4, 0.85) 100%);
      pointer-events: none;
    }}
    #ember-canvas {{
      position: absolute;
      inset: 0;
      width: 1080px;
      height: 1920px;
      pointer-events: none;
    }}
  </style>
  <div id="root" data-composition-id="bg_vertical" data-width="1080" data-height="1920">
    <div class="ambient-halo"></div>
    <div class="pulse-ring" id="pulse-ring"></div>
    <canvas id="ember-canvas" width="1080" height="1920" data-layout-allow-overflow></canvas>
    <div class="edge-vignette"></div>
  </div>
  <script>
    const canvas = document.getElementById("ember-canvas");
    const ctx = canvas ? canvas.getContext("2d") : null;

    const EMBER_COUNT = 70;
    const embers = [];
    for (let i = 0; i < EMBER_COUNT; i++) {{
      const seedX = ((i * 157.3) % 1080);
      const seedY = ((i * 289.7) % 1920);
      const speed = 35 + ((i * 31) % 55);
      const radius = 1.4 + ((i * 13) % 4.0);
      const swayAmp = 18 + ((i * 37) % 35);
      const swayFreq = 0.5 + ((i * 19) % 10) / 10;
      const baseAlpha = 0.3 + ((i * 23) % 55) / 100;
      embers.push({{ x0: seedX, y0: seedY, speed, radius, swayAmp, swayFreq, baseAlpha }});
    }}

    function renderEmbers(time) {{
      if (!ctx) return;
      ctx.clearRect(0, 0, 1080, 1920);

      const totalH = 2000;
      for (let i = 0; i < EMBER_COUNT; i++) {{
        const e = embers[i];
        const rawY = (e.y0 - time * e.speed) % totalH;
        const y = rawY < -30 ? rawY + totalH : rawY;
        const x = e.x0 + Math.sin(time * e.swayFreq + i * 1.5) * e.swayAmp;

        const flicker = 0.75 + 0.25 * Math.sin(time * 4.0 + i * 1.7);
        const a = e.baseAlpha * flicker;

        ctx.fillStyle = `rgba(255, 195, 65, ${{a}})`;
        ctx.shadowColor = "rgba(255, 145, 25, 0.85)";
        ctx.shadowBlur = e.radius * 3.5;
        ctx.beginPath();
        ctx.arc(x, y, e.radius, 0, Math.PI * 2);
        ctx.fill();
      }}
    }}

    const tl = gsap.timeline({{ paused: true }});
    const tracker = {{ t: 0 }};
    tl.to(tracker, {{
      t: {DURATION},
      duration: {DURATION},
      ease: "none",
      onUpdate: () => {{
        renderEmbers(tracker.t);

        const frames = window.__AUDIO_FRAMES || (window.parent && window.parent.__AUDIO_FRAMES) || null;
        if (!frames) return;
        const idx = Math.min(Math.floor(tracker.t * 30), frames.length - 1);
        const f = frames[idx];
        const rms = f ? f.rms : 0.05;
        const ring = document.getElementById("pulse-ring");
        if (ring) {{
          const scale = 1 + rms * 0.45;
          ring.style.transform = "translate(-50%, -50%) scale(" + scale + ")";
          ring.style.borderColor = "rgba(255, 195, 65, " + (0.15 + rms * 0.5) + ")";
        }}
      }}
    }}, 0);

    renderEmbers(0);

    window.__timelines = window.__timelines || {{}};
    window.__timelines["bg_vertical"] = tl;
  </script>
</template>
"""

# 3. compositions/header_vertical.html
header_html = f"""<template>
  <style>
    @font-face {{
      font-family: 'Poppins';
      font-weight: 700;
      src: url('assets/fonts/Poppins-Bold.ttf') format('truetype');
    }}
    @font-face {{
      font-family: 'Poppins';
      font-weight: 900;
      src: url('assets/fonts/Poppins-Black.ttf') format('truetype');
    }}
    @font-face {{
      font-family: 'Devanagari MT';
      src: local('Devanagari MT');
    }}
    #root {{
      position: absolute;
      inset: 0;
      width: 1080px;
      height: 1920px;
      pointer-events: none;
      font-family: 'Poppins', sans-serif;
    }}
    .header-lockup {{
      position: absolute;
      left: 0;
      top: 190px;
      width: 1080px;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      text-align: center;
    }}
    .kicker-badge {{
      font-size: 15px;
      letter-spacing: 6px;
      font-weight: 700;
      text-transform: uppercase;
      color: #ffd166;
      background: rgba(255, 177, 66, 0.15);
      border: 1px solid rgba(255, 209, 102, 0.4);
      border-radius: 30px;
      padding: 8px 28px;
      margin-bottom: 18px;
      text-shadow: 0 0 12px rgba(255, 209, 102, 0.6);
    }}
    .song-title {{
      font-size: 52px;
      font-weight: 900;
      letter-spacing: 1px;
      color: #ffeaa7;
      text-shadow: 0 4px 25px rgba(243, 156, 18, 0.7), 0 0 50px rgba(255, 177, 66, 0.4);
      margin-bottom: 12px;
    }}
    .subtitle-row {{
      display: flex;
      align-items: center;
      gap: 16px;
      font-size: 14px;
      letter-spacing: 5px;
      font-weight: 700;
      color: rgba(255, 220, 160, 0.8);
      text-transform: uppercase;
    }}
    .subtitle-row .hairline {{
      width: 40px;
      height: 1px;
      background: rgba(255, 209, 102, 0.45);
    }}
    .visualizer-container {{
      position: absolute;
      left: 140px;
      top: 400px;
      width: 800px;
      height: 120px;
      display: flex;
      align-items: flex-end;
      justify-content: center;
    }}
    #spectrum-canvas {{
      width: 800px;
      height: 120px;
    }}
    .bottom-watermark {{
      position: absolute;
      left: 0;
      bottom: 180px;
      width: 1080px;
      text-align: center;
      font-size: 13px;
      letter-spacing: 6px;
      font-weight: 700;
      color: rgba(255, 220, 160, 0.4);
      text-transform: uppercase;
    }}
  </style>
  <div id="root" data-composition-id="header_vertical" data-width="1080" data-height="1920">
    <div id="header-box" class="header-lockup">
      <div class="kicker-badge" data-layout-ignore>✦ NEVER GIVE UP • कभी रुकना नहीं ✦</div>
      <h1 class="song-title">अभी हारना नहीं है</h1>
      <div class="subtitle-row" data-layout-ignore>
        <span class="hairline"></span>
        <span>MOTIVATIONAL ANTHEM</span>
        <span class="hairline"></span>
      </div>
    </div>

    <!-- Center Spectrum Waveform -->
    <div class="visualizer-container">
      <canvas id="spectrum-canvas" width="800" height="120" data-layout-allow-overflow></canvas>
    </div>

    <div class="bottom-watermark" data-layout-ignore>
      ✦ SHARE WITH SOMEONE WHO NEEDS THIS ✦
    </div>
  </div>
  <script>
    const specCanvas = document.getElementById("spectrum-canvas");
    const specCtx = specCanvas ? specCanvas.getContext("2d") : null;

    const BARS = 28;
    const BAR_WIDTH = 14;
    const GAP = 14;
    const TOTAL_WIDTH = BARS * (BAR_WIDTH + GAP) - GAP;
    const START_X = (800 - TOTAL_WIDTH) / 2;
    const MAX_HEIGHT = 100;

    function renderSpectrum(time) {{
      if (!specCtx) return;
      specCtx.clearRect(0, 0, 800, 120);

      const frames = window.__AUDIO_FRAMES || (window.parent && window.parent.__AUDIO_FRAMES) || null;
      const frameIdx = frames ? Math.min(Math.floor(time * 30), frames.length - 1) : 0;
      const frameObj = frames ? frames[frameIdx] : null;
      const bands = frameObj ? frameObj.bands : null;

      for (let i = 0; i < BARS; i++) {{
        const distFromCenter = Math.abs(i - (BARS - 1) / 2);
        const bandIndex = Math.min(Math.floor(distFromCenter * 2.2), 31);
        let rawVal = bands ? bands[bandIndex] : 0.05;

        let height = Math.max(Math.pow(rawVal, 0.75) * MAX_HEIGHT * 2.4, 8);
        if (height > MAX_HEIGHT) height = MAX_HEIGHT;

        const x = START_X + i * (BAR_WIDTH + GAP);
        const y = 115 - height;

        const grad = specCtx.createLinearGradient(x, 115, x, y);
        grad.addColorStop(0, "rgba(243, 156, 18, 0.4)");
        grad.addColorStop(0.5, "rgba(255, 177, 66, 0.9)");
        grad.addColorStop(1, "rgba(255, 245, 200, 1)");

        specCtx.fillStyle = grad;
        specCtx.shadowColor = "rgba(255, 177, 66, 0.8)";
        specCtx.shadowBlur = 14;

        specCtx.beginPath();
        specCtx.roundRect(x, y, BAR_WIDTH, height, [6, 6, 2, 2]);
        specCtx.fill();
      }}
    }}

    const tl = gsap.timeline({{ paused: true }});
    const tracker = {{ t: 0 }};
    tl.to(tracker, {{
      t: {DURATION},
      duration: {DURATION},
      ease: "none",
      onUpdate: () => {{
        renderSpectrum(tracker.t);
      }}
    }}, 0);

    renderSpectrum(0);

    window.__timelines = window.__timelines || {{}};
    window.__timelines["header_vertical"] = tl;
  </script>
</template>
"""

# 4. compositions/lyrics_vertical.html
dom_slots = []
anim_calls = []

for idx, seg in enumerate(REEL_SEGMENTS):
    s, e, sec, text = seg
    dur = round(e - s, 3)

    upcoming_text = ""
    if idx + 1 < len(REEL_SEGMENTS):
        upcoming_text = REEL_SEGMENTS[idx + 1][3]

    words = text.split()
    spans = []
    for widx, w in enumerate(words):
        spans.append(f'<span class="word" id="rw-{idx}-{widx}">{w}</span>')
    words_html = " ".join(spans)

    is_chorus_drop = "CHORUS" in sec

    slot_html = f"""    <div class="lyric-slot" id="slot-{idx}">
      <div class="lyric-inner {'drop-active' if is_chorus_drop else ''}" id="inner-{idx}">
        <div class="section-tag" data-layout-ignore>{sec}</div>
        <div class="primary-text" id="text-{idx}">{words_html}</div>
        <div class="upcoming-preview" data-layout-ignore>{upcoming_text}</div>
      </div>
    </div>"""
    dom_slots.append(slot_html)

    # For segment 0, it should be visible on FRAME 0 (instant hook)
    if idx == 0:
        anim_calls.append(f'    // Frame 0 instant hook: {text}')
        anim_calls.append(f'    tl.set("#inner-0", {{ opacity: 1, y: 0, scale: 1 }}, 0);')
    else:
        in_dur = min(0.20, dur * 0.15)
        anim_calls.append(f'    // {sec}: {text}')
        scale_start = 1.15 if is_chorus_drop else 0.95
        anim_calls.append(f'    tl.fromTo("#inner-{idx}", {{ opacity: 0, y: 40, scale: {scale_start} }}, {{ opacity: 1, y: 0, scale: 1, duration: {in_dur}, ease: "power2.out" }}, {s});')

    out_dur = min(0.18, dur * 0.12)
    out_start = max(s + dur - out_dur, s + 0.2)

    num_words = max(len(words), 1)
    in_padding = 0.0 if idx == 0 else min(0.20, dur * 0.15)
    active_span = max(dur - (in_padding + out_dur), 0.1)
    w_step = active_span / num_words

    for widx in range(num_words):
        w_time = round(s + in_padding * 0.5 + widx * w_step, 3)
        glow_color = "#ffffff"
        shadow_style = "0 0 45px #ffb142, 0 0 90px #ff9f1c, 0 0 130px #ff5252"
        scale_val = 1.18 if is_chorus_drop else 1.12
        anim_calls.append(f'    tl.fromTo("#rw-{idx}-{widx}", {{ color: "rgba(255, 240, 200, 0.6)", scale: 1 }}, {{ color: "{glow_color}", textShadow: "{shadow_style}", scale: {scale_val}, duration: 0.16, ease: "back.out(2)" }}, {w_time});')

    anim_calls.append(f'    tl.to("#inner-{idx}", {{ opacity: 0, y: -30, duration: {out_dur}, ease: "power2.in" }}, {out_start});')
    anim_calls.append(f'    tl.set("#inner-{idx}", {{ opacity: 0 }}, {e});\n')

slots_str = "\n".join(dom_slots)
anims_str = "\n".join(anim_calls)

lyrics_html = f"""<template>
  <style>
    @font-face {{
      font-family: 'Poppins';
      font-weight: 400;
      src: url('assets/fonts/Poppins-Regular.ttf') format('truetype');
    }}
    @font-face {{
      font-family: 'Poppins';
      font-weight: 600;
      src: url('assets/fonts/Poppins-SemiBold.ttf') format('truetype');
    }}
    @font-face {{
      font-family: 'Poppins';
      font-weight: 700;
      src: url('assets/fonts/Poppins-Bold.ttf') format('truetype');
    }}
    @font-face {{
      font-family: 'Poppins';
      font-weight: 900;
      src: url('assets/fonts/Poppins-Black.ttf') format('truetype');
    }}
    @font-face {{
      font-family: 'Devanagari MT';
      src: local('Devanagari MT');
    }}
    #root {{
      position: absolute;
      inset: 0;
      width: 1080px;
      height: 1920px;
      pointer-events: none;
      font-family: 'Poppins', sans-serif;
    }}
    .lyric-slot {{
      position: absolute;
      left: 60px;
      top: 680px;
      width: 960px;
      height: 700px;
      display: flex;
      align-items: center;
      justify-content: center;
    }}
    .lyric-inner {{
      width: 100%;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      text-align: center;
      opacity: 0;
    }}
    #inner-0 {{
      opacity: 1; /* Frame 0 instant hook guarantee */
    }}
    .section-tag {{
      font-size: 15px;
      letter-spacing: 6px;
      font-weight: 700;
      color: #ffd166;
      background: rgba(255, 177, 66, 0.15);
      border: 1px solid rgba(255, 209, 102, 0.4);
      border-radius: 20px;
      padding: 6px 22px;
      margin-bottom: 28px;
      text-transform: uppercase;
    }}
    .primary-text {{
      font-size: 68px;
      font-weight: 900;
      line-height: 1.32;
      color: #ffffff;
      text-align: center;
      max-width: 920px;
      margin: 0 auto;
      letter-spacing: 0.5px;
    }}
    .drop-active .primary-text {{
      font-size: 76px;
      line-height: 1.28;
    }}
    .word {{
      display: inline-block;
      margin: 0 10px;
      transition: none;
      color: rgba(255, 240, 200, 0.6);
      transform-origin: center bottom;
    }}
    .upcoming-preview {{
      margin-top: 36px;
      font-size: 28px;
      font-weight: 600;
      color: rgba(255, 220, 160, 0.45);
      font-style: italic;
      letter-spacing: 0.5px;
      max-width: 860px;
    }}
  </style>
  <div id="root" data-composition-id="lyrics_vertical" data-width="1080" data-height="1920">
{slots_str}
  </div>
  <script>
    const tl = gsap.timeline({{ paused: true }});

{anims_str}
    window.__timelines = window.__timelines || {{}};
    window.__timelines["lyrics_vertical"] = tl;
  </script>
</template>
"""

with open("song2-reel/index.html", "w") as f:
    f.write(index_html)

with open("song2-reel/compositions/bg_vertical.html", "w") as f:
    f.write(bg_html)

with open("song2-reel/compositions/header_vertical.html", "w") as f:
    f.write(header_html)

with open("song2-reel/compositions/lyrics_vertical.html", "w") as f:
    f.write(lyrics_html)

print("Generated all song2-reel files successfully!")

