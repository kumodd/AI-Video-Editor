import json
import os

SONG_TITLE = "अभी हारना नहीं है"
SUBTITLE = "HINDI MOTIVATIONAL ANTHEM"
DURATION = 232.2
SPLIT_TIME = 110.0

SEGMENTS = [
    # (start, end, section, text)
    (0.0, 8.0, "INTRO", "✦ GENTLE ACOUSTIC INTRO ✦"),
    (8.0, 15.0, "INTRO", "अभी हारना नहीं है"),
    (15.0, 18.8, "INTRO", "रातें थोड़ी लंबी हैं,"),
    (18.8, 22.5, "INTRO", "सपने मगर बड़े हैं,"),
    (22.5, 26.5, "INTRO", "रास्ते मुश्किल सही,"),
    (26.5, 30.5, "INTRO", "हम भी कहाँ रुके हैं।"),
    (30.5, 36.0, "INTERLUDE", "✦ ACOUSTIC GUITAR GROOVE ✦"),
    (36.0, 40.0, "VERSE 1", "किताबों में खोया रहता हूँ,"),
    (40.0, 44.0, "VERSE 1", "खुद से ही कुछ कहता हूँ,"),
    (44.0, 47.5, "VERSE 1", "कभी लगता है मुश्किल है,"),
    (47.5, 51.0, "VERSE 1", "फिर भी आगे बढ़ता हूँ।"),
    (51.0, 54.8, "VERSE 1", "कभी नंबर कम आते हैं,"),
    (54.8, 58.5, "VERSE 1", "कभी अपने समझाते हैं,"),
    (58.5, 62.5, "VERSE 1", "लेकिन दिल के कोने में,"),
    (62.5, 66.5, "VERSE 1", "कुछ सपने मुस्कुराते हैं।"),
    (66.5, 69.0, "PRE-CHORUS", "थक गया हूँ, रुका नहीं,"),
    (69.0, 71.5, "PRE-CHORUS", "टूटा हूँ, झुका नहीं,"),
    (71.5, 74.2, "PRE-CHORUS", "मंजिल अभी दूर सही,"),
    (74.2, 77.2, "PRE-CHORUS", "मैंने उम्मीद छोड़ी नहीं।"),
    (77.2, 80.8, "CHORUS", "अभी हारना नहीं है,"),
    (80.8, 84.4, "CHORUS", "अभी रुकना नहीं है,"),
    (84.4, 88.2, "CHORUS", "जो सपना देखा है दिल ने,"),
    (88.2, 92.0, "CHORUS", "उसे खोना नहीं है।"),
    (92.0, 95.6, "CHORUS", "अभी हारना नहीं है,"),
    (95.6, 99.2, "CHORUS", "अभी थकना नहीं है,"),
    (99.2, 102.8, "CHORUS", "चाहे वक्त लगे कितना,"),
    (102.8, 107.0, "CHORUS", "पीछे मुड़ना नहीं है।"),
    (107.0, 110.0, "INTERLUDE", "✦ MELODIC INTERLUDE ✦"),
    (110.0, 113.8, "VERSE 2", "माँ की आँखों में सपने हैं,"),
    (113.8, 117.5, "VERSE 2", "पापा के कुछ अरमान हैं,"),
    (117.5, 121.2, "VERSE 2", "मेरी छोटी सी कोशिश में,"),
    (121.2, 125.0, "VERSE 2", "उनके भी कुछ एहसान हैं।"),
    (125.0, 128.5, "VERSE 2", "कभी सुबह जल्दी उठना है,"),
    (128.5, 131.5, "VERSE 2", "कभी रातों को पढ़ना है,"),
    (131.5, 134.5, "VERSE 2", "कल की अपनी खुशियों के लिए,"),
    (134.5, 137.8, "VERSE 2", "आज थोड़ा और लड़ना है।"),
    (137.8, 140.4, "PRE-CHORUS", "थक गया हूँ, रुका नहीं,"),
    (140.4, 142.9, "PRE-CHORUS", "टूटा हूँ, झुका नहीं,"),
    (142.9, 145.5, "PRE-CHORUS", "मंजिल अभी दूर सही,"),
    (145.5, 148.5, "PRE-CHORUS", "मैंने उम्मीद छोड़ी नहीं।"),
    (148.5, 152.0, "CHORUS", "अभी हारना नहीं है,"),
    (152.0, 155.6, "CHORUS", "अभी रुकना नहीं है,"),
    (155.6, 159.4, "CHORUS", "जो सपना देखा है दिल ने,"),
    (159.4, 163.2, "CHORUS", "उसे खोना नहीं है।"),
    (163.2, 166.8, "CHORUS", "अभी हारना नहीं है,"),
    (166.8, 170.4, "CHORUS", "अभी थकना नहीं है,"),
    (170.4, 174.0, "CHORUS", "चाहे वक्त लगे कितना,"),
    (174.0, 178.0, "CHORUS", "पीछे मुड़ना नहीं है।"),
    (178.0, 181.8, "BRIDGE", "एक दिन वो सुबह भी आएगी,"),
    (181.8, 185.6, "BRIDGE", "मेहनत रंग ले आएगी,"),
    (185.6, 189.5, "BRIDGE", "जिन आँखों में चिंता है,"),
    (189.5, 194.0, "BRIDGE", "उनमें खुशी मुस्कुराएगी।"),
    (194.0, 197.6, "FINAL CHORUS", "अभी हारना नहीं है,"),
    (197.6, 201.2, "FINAL CHORUS", "अभी रुकना नहीं है,"),
    (201.2, 204.8, "FINAL CHORUS", "मुझे अपनी मंजिल तक,"),
    (204.8, 208.5, "FINAL CHORUS", "हर हाल में पहुँचना है।"),
    (208.5, 214.0, "FINAL CHORUS", "अभी हारना नहीं है..."),
    (214.0, 220.0, "FINAL CHORUS", "अभी हारना नहीं है..."),
    (220.0, 224.5, "OUTRO", "रातें थोड़ी लंबी हैं,"),
    (224.5, 228.5, "OUTRO", "सपने मगर बड़े हैं..."),
    (228.5, 232.2, "OUTRO", "✦ GENTLE GUITAR FADE ✦")
]

part1_segs = [s for s in SEGMENTS if s[1] <= SPLIT_TIME]
part2_segs = [s for s in SEGMENTS if s[0] >= SPLIT_TIME]

print(f"Part 1 segments: {len(part1_segs)} (0.0s -> {part1_segs[-1][1]}s)")
print(f"Part 2 segments: {len(part2_segs)} ({part2_segs[0][0]}s -> {part2_segs[-1][1]}s)")

# ==========================================
# 1. CINEMATIC GOLDEN EMBER PROJECT
# ==========================================
cinematic_index = f"""<!DOCTYPE html>
<html lang="hi">
<head>
  <meta charset="UTF-8">
  <title>{SONG_TITLE} - Official Lyric Video</title>
  <script src="assets/vendor/gsap.min.js"></script>
  <script src="assets/audio/audio-data.js"></script>
  <style>
    * {{ box-sizing: border-box; margin: 0; padding: 0; }}
    body {{
      background: #000;
      width: 1920px;
      height: 1080px;
      overflow: hidden;
      display: flex;
      align-items: center;
      justify-content: center;
    }}
  </style>
</head>
<body>
  <div data-composition-id="main" data-width="1920" data-height="1080" data-fps="30" data-duration="{DURATION}">
    <audio src="assets/audio/song.mp3" preload="auto"></audio>

    <div data-composition-id="background"
         data-composition-src="compositions/background.html"
         data-start-time="0"
         data-duration="{DURATION}"></div>

    <div data-composition-id="branding"
         data-composition-src="compositions/branding.html"
         data-start-time="0"
         data-duration="{DURATION}"></div>

    <div data-composition-id="lyrics_part1"
         data-composition-src="compositions/lyrics_part1.html"
         data-start-time="0"
         data-duration="{SPLIT_TIME}"></div>

    <div data-composition-id="lyrics_part2"
         data-composition-src="compositions/lyrics_part2.html"
         data-start-time="{SPLIT_TIME}"
         data-duration="{round(DURATION - SPLIT_TIME, 2)}"></div>
  </div>
</body>
</html>
"""

cinematic_bg = f"""<template>
  <style>
    #root {{
      position: absolute;
      inset: 0;
      width: 1920px;
      height: 1080px;
      background: radial-gradient(ellipse at 50% 35%, #18130e 0%, #0d0f14 55%, #050608 100%);
      overflow: hidden;
    }}
    .ambient-halo {{
      position: absolute;
      left: 50%;
      top: 38%;
      width: 1300px;
      height: 750px;
      transform: translate(-50%, -50%);
      background: radial-gradient(ellipse at center, rgba(243, 156, 18, 0.14) 0%, rgba(211, 84, 0, 0.06) 45%, rgba(0, 0, 0, 0) 75%);
      filter: blur(50px);
      pointer-events: none;
    }}
    .edge-vignette {{
      position: absolute;
      inset: 0;
      background: radial-gradient(ellipse at center, transparent 40%, rgba(3, 4, 6, 0.85) 100%);
      pointer-events: none;
    }}
    #ember-canvas {{
      position: absolute;
      inset: 0;
      width: 1920px;
      height: 1080px;
      pointer-events: none;
    }}
  </style>
  <div id="root" data-composition-id="background" data-width="1920" data-height="1080">
    <div class="ambient-halo"></div>
    <canvas id="ember-canvas" width="1920" height="1080" data-layout-allow-overflow></canvas>
    <div class="edge-vignette"></div>
  </div>
  <script>
    const canvas = document.getElementById("ember-canvas");
    const ctx = canvas ? canvas.getContext("2d") : null;

    const EMBER_COUNT = 64;
    const embers = [];
    for (let i = 0; i < EMBER_COUNT; i++) {{
      const seedX = ((i * 179.3) % 1920);
      const seedY = ((i * 263.7) % 1080);
      const speed = 20 + ((i * 29) % 45);
      const radius = 1.2 + ((i * 13) % 3.5);
      const swayAmp = 15 + ((i * 37) % 35);
      const swayFreq = 0.4 + ((i * 19) % 10) / 10;
      const baseAlpha = 0.25 + ((i * 23) % 55) / 100;
      embers.push({{ x0: seedX, y0: seedY, speed, radius, swayAmp, swayFreq, baseAlpha }});
    }}

    function renderEmbers(time) {{
      if (!ctx) return;
      ctx.clearRect(0, 0, 1920, 1080);

      const totalH = 1140;
      for (let i = 0; i < EMBER_COUNT; i++) {{
        const e = embers[i];
        const rawY = (e.y0 - time * e.speed) % totalH;
        const y = rawY < -30 ? rawY + totalH : rawY;
        const x = e.x0 + Math.sin(time * e.swayFreq + i * 1.5) * e.swayAmp;

        const flicker = 0.75 + 0.25 * Math.sin(time * 3.2 + i * 1.7);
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
      }}
    }}, 0);

    renderEmbers(0);

    window.__timelines = window.__timelines || {{}};
    window.__timelines["background"] = tl;
  </script>
</template>
"""

cinematic_branding = f"""<template>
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
      width: 1920px;
      height: 1080px;
      pointer-events: none;
      font-family: 'Poppins', sans-serif;
    }}
    .header-lockup {{
      position: absolute;
      left: 0;
      top: 55px;
      width: 1920px;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      text-align: center;
    }}
    .kicker-badge {{
      font-size: 14px;
      letter-spacing: 6px;
      font-weight: 700;
      text-transform: uppercase;
      color: #ffd166;
      background: rgba(255, 177, 66, 0.12);
      border: 1px solid rgba(255, 209, 102, 0.35);
      border-radius: 30px;
      padding: 6px 24px;
      margin-bottom: 14px;
      text-shadow: 0 0 10px rgba(255, 209, 102, 0.5);
    }}
    .song-title {{
      font-size: 54px;
      font-weight: 900;
      letter-spacing: 1px;
      color: #ffeaa7;
      text-shadow: 0 4px 22px rgba(243, 156, 18, 0.65), 0 0 40px rgba(255, 177, 66, 0.35);
      margin-bottom: 8px;
    }}
    .subtitle-row {{
      display: flex;
      align-items: center;
      gap: 16px;
      font-size: 14px;
      letter-spacing: 4px;
      font-weight: 700;
      color: rgba(255, 220, 160, 0.7);
      text-transform: uppercase;
    }}
    .subtitle-row .hairline {{
      width: 50px;
      height: 1px;
      background: rgba(255, 209, 102, 0.4);
    }}
    .visualizer-container {{
      position: absolute;
      left: 540px;
      top: 260px;
      width: 840px;
      height: 140px;
      display: flex;
      align-items: flex-end;
      justify-content: center;
    }}
    #spectrum-canvas {{
      width: 840px;
      height: 140px;
    }}
  </style>
  <div id="root" data-composition-id="branding" data-width="1920" data-height="1080">
    <div id="header-box" class="header-lockup">
      <div class="kicker-badge" data-layout-ignore>★ Official Lyric Video ★</div>
      <h1 class="song-title">{SONG_TITLE}</h1>
      <div class="subtitle-row" data-layout-ignore>
        <span class="hairline"></span>
        <span>{SUBTITLE}</span>
        <span class="hairline"></span>
      </div>
    </div>

    <!-- Center Spectrum Waveform -->
    <div class="visualizer-container">
      <canvas id="spectrum-canvas" width="840" height="140" data-layout-allow-overflow></canvas>
    </div>
  </div>
  <script>
    const specCanvas = document.getElementById("spectrum-canvas");
    const specCtx = specCanvas ? specCanvas.getContext("2d") : null;

    const BARS = 32;
    const BAR_WIDTH = 14;
    const GAP = 12;
    const TOTAL_WIDTH = BARS * (BAR_WIDTH + GAP) - GAP;
    const START_X = (840 - TOTAL_WIDTH) / 2;
    const MAX_HEIGHT = 120;

    function renderSpectrum(time) {{
      if (!specCtx) return;
      specCtx.clearRect(0, 0, 840, 140);

      const frames = window.__AUDIO_FRAMES || (window.parent && window.parent.__AUDIO_FRAMES) || null;
      const frameIdx = frames ? Math.min(Math.floor(time * 30), frames.length - 1) : 0;
      const frameObj = frames ? frames[frameIdx] : null;
      const bands = frameObj ? frameObj.bands : null;

      for (let i = 0; i < BARS; i++) {{
        const distFromCenter = Math.abs(i - (BARS - 1) / 2);
        const bandIndex = Math.min(Math.floor(distFromCenter * 2), 31);
        let rawVal = bands ? bands[bandIndex] : 0.05;

        let height = Math.max(Math.pow(rawVal, 0.75) * MAX_HEIGHT * 2.2, 8);
        if (height > MAX_HEIGHT) height = MAX_HEIGHT;

        const x = START_X + i * (BAR_WIDTH + GAP);
        const y = 135 - height;

        const grad = specCtx.createLinearGradient(x, 135, x, y);
        grad.addColorStop(0, "rgba(243, 156, 18, 0.45)");
        grad.addColorStop(0.5, "rgba(255, 177, 66, 0.9)");
        grad.addColorStop(1, "rgba(255, 240, 180, 1)");

        specCtx.fillStyle = grad;
        specCtx.shadowColor = "rgba(255, 177, 66, 0.75)";
        specCtx.shadowBlur = 12;

        specCtx.beginPath();
        specCtx.roundRect(x, y, BAR_WIDTH, height, [5, 5, 2, 2]);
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
    window.__timelines["branding"] = tl;
  </script>
</template>
"""

def generate_cinematic_lyrics_file(comp_id, segs, time_offset, duration):
    dom_slots = []
    anim_calls = []

    for idx, seg in enumerate(segs):
        s_abs, e_abs, sec, text = seg
        s = round(s_abs - time_offset, 3)
        e = round(e_abs - time_offset, 3)
        dur = round(e - s, 3)

        upcoming_text = ""
        if idx + 1 < len(segs):
            upcoming_text = segs[idx + 1][3]
        elif comp_id == "lyrics_part1" and len(part2_segs) > 0:
            upcoming_text = part2_segs[0][3]

        words = text.split()
        spans = []
        for widx, w in enumerate(words):
            spans.append(f'<span class="word" id="{comp_id}-w-{idx}-{widx}">{w}</span>')
        words_html = " ".join(spans)

        slot_html = f"""    <div class="lyric-slot" id="{comp_id}-slot-{idx}">
      <div class="lyric-inner" id="{comp_id}-inner-{idx}">
        <div class="section-tag" data-layout-ignore>{sec}</div>
        <div class="primary-text" id="{comp_id}-text-{idx}">{words_html}</div>
        <div class="upcoming-preview" data-layout-ignore>{upcoming_text}</div>
      </div>
    </div>"""
        dom_slots.append(slot_html)

        in_dur = min(0.25, dur * 0.2)
        out_dur = min(0.20, dur * 0.15)
        out_start = max(s + dur - out_dur, s + in_dur)

        anim_calls.append(f'    // {sec}: {text}')
        anim_calls.append(f'    tl.fromTo("#{comp_id}-inner-{idx}", {{ opacity: 0, y: 35 }}, {{ opacity: 1, y: 0, duration: {in_dur}, ease: "power2.out" }}, {s});')

        num_words = max(len(words), 1)
        active_span = max(dur - (in_dur + out_dur), 0.1)
        w_step = active_span / num_words

        for widx in range(num_words):
            w_time = round(s + in_dur * 0.5 + widx * w_step, 3)
            anim_calls.append(f'    tl.fromTo("#{comp_id}-w-{idx}-{widx}", {{ color: "rgba(255, 240, 200, 0.6)", scale: 1 }}, {{ color: "#ffffff", textShadow: "0 0 35px #ffb142, 0 0 70px #ff9f1c, 0 0 100px #ff5252", scale: 1.14, duration: 0.15, ease: "power2.out" }}, {w_time});')

        anim_calls.append(f'    tl.to("#{comp_id}-inner-{idx}", {{ opacity: 0, y: -25, duration: {out_dur}, ease: "power2.in" }}, {out_start});')
        anim_calls.append(f'    tl.set("#{comp_id}-inner-{idx}", {{ opacity: 0 }}, {e});\n')

    slots_str = "\n".join(dom_slots)
    anims_str = "\n".join(anim_calls)

    html = f"""<template>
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
      width: 1920px;
      height: 1080px;
      pointer-events: none;
      font-family: 'Poppins', sans-serif;
    }}
    .lyric-slot {{
      position: absolute;
      left: 0;
      top: 480px;
      width: 1920px;
      height: 480px;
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
    .section-tag {{
      font-size: 14px;
      letter-spacing: 5px;
      font-weight: 700;
      color: #ffd166;
      background: rgba(255, 177, 66, 0.12);
      border: 1px solid rgba(255, 209, 102, 0.35);
      border-radius: 20px;
      padding: 4px 18px;
      margin-bottom: 24px;
      text-transform: uppercase;
    }}
    .primary-text {{
      font-size: 64px;
      font-weight: 900;
      line-height: 1.35;
      color: #ffffff;
      text-align: center;
      max-width: 1600px;
      margin: 0 auto;
      letter-spacing: 0.5px;
    }}
    .word {{
      display: inline-block;
      margin: 0 10px;
      transition: none;
      color: rgba(255, 240, 200, 0.6);
      transform-origin: center bottom;
    }}
    .upcoming-preview {{
      margin-top: 32px;
      font-size: 26px;
      font-weight: 600;
      color: rgba(255, 220, 160, 0.45);
      font-style: italic;
      letter-spacing: 0.5px;
    }}
  </style>
  <div id="root" data-composition-id="{comp_id}" data-width="1920" data-height="1080">
{slots_str}
  </div>
  <script>
    const tl = gsap.timeline({{ paused: true }});

{anims_str}
    window.__timelines = window.__timelines || {{}};
    window.__timelines["{comp_id}"] = tl;
  </script>
</template>
"""
    return html

# Write Cinematic Files
with open("song2-cinematic/index.html", "w") as f:
    f.write(cinematic_index)

with open("song2-cinematic/compositions/background.html", "w") as f:
    f.write(cinematic_bg)

with open("song2-cinematic/compositions/branding.html", "w") as f:
    f.write(cinematic_branding)

with open("song2-cinematic/compositions/lyrics_part1.html", "w") as f:
    f.write(generate_cinematic_lyrics_file("lyrics_part1", part1_segs, 0.0, SPLIT_TIME))

with open("song2-cinematic/compositions/lyrics_part2.html", "w") as f:
    f.write(generate_cinematic_lyrics_file("lyrics_part2", part2_segs, SPLIT_TIME, DURATION - SPLIT_TIME))

print("Created all song2-cinematic project files successfully!")


# ==========================================
# 2. ACOUSTIC VINYL / MINIMALIST PROJECT
# ==========================================
vinyl_index = f"""<!DOCTYPE html>
<html lang="hi">
<head>
  <meta charset="UTF-8">
  <title>{SONG_TITLE} - Acoustic Vinyl Edition</title>
  <script src="assets/vendor/gsap.min.js"></script>
  <script src="assets/audio/audio-data.js"></script>
  <style>
    * {{ box-sizing: border-box; margin: 0; padding: 0; }}
    body {{
      background: #0d0b09;
      width: 1920px;
      height: 1080px;
      overflow: hidden;
      display: flex;
      align-items: center;
      justify-content: center;
    }}
  </style>
</head>
<body>
  <div data-composition-id="main" data-width="1920" data-height="1080" data-fps="30" data-duration="{DURATION}">
    <audio src="assets/audio/song.mp3" preload="auto"></audio>

    <div data-composition-id="turntable"
         data-composition-src="compositions/turntable.html"
         data-start-time="0"
         data-duration="{DURATION}"></div>

    <div data-composition-id="lyrics_part1"
         data-composition-src="compositions/lyrics_part1.html"
         data-start-time="0"
         data-duration="{SPLIT_TIME}"></div>

    <div data-composition-id="lyrics_part2"
         data-composition-src="compositions/lyrics_part2.html"
         data-start-time="{SPLIT_TIME}"
         data-duration="{round(DURATION - SPLIT_TIME, 2)}"></div>
  </div>
</body>
</html>
"""

vinyl_turntable = f"""<template>
  <style>
    @font-face {{
      font-family: 'Poppins';
      font-weight: 400;
      src: url('assets/fonts/Poppins-Regular.ttf') format('truetype');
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
      width: 1920px;
      height: 1080px;
      background: radial-gradient(ellipse at 40% 50%, #1c1613 0%, #120e0c 45%, #080605 100%);
      font-family: 'Poppins', sans-serif;
      overflow: hidden;
    }}
    .edge-vignette {{
      position: absolute;
      inset: 0;
      background: radial-gradient(ellipse at center, transparent 45%, rgba(0,0,0,0.7) 100%);
      pointer-events: none;
      z-index: 1;
    }}
    .jacket-cover {{
      position: absolute;
      left: 60px;
      top: 190px;
      width: 680px;
      height: 680px;
      background: #110e0c;
      border: 1px solid rgba(255, 220, 160, 0.12);
      border-radius: 12px;
      box-shadow: 0 30px 80px rgba(0, 0, 0, 0.8), inset 0 0 50px rgba(0, 0, 0, 0.5);
      z-index: 2;
    }}
    .record-stage {{
      position: absolute;
      left: 170px;
      top: 155px;
      width: 750px;
      height: 750px;
      z-index: 3;
    }}
    .vinyl-disc {{
      position: absolute;
      inset: 0;
      width: 750px;
      height: 750px;
      border-radius: 50%;
      background:
        radial-gradient(circle at center,
          #111 0%, #111 18%,
          #e5a952 18.2%, #c98a32 30%,
          #111 30.2%, #111 31%,
          #1e1e1e 32%, #0e0e0e 34%,
          #1a1a1a 36%, #0b0b0b 38%,
          #1f1f1f 40%, #0d0d0d 44%,
          #1c1c1c 48%, #0f0f0f 54%,
          #181818 60%, #0c0c0c 68%,
          #141414 78%, #0a0a0a 92%,
          #111 96%, #000 100%);
      box-shadow: 0 25px 60px rgba(0, 0, 0, 0.85);
      display: flex;
      align-items: center;
      justify-content: center;
      transform-origin: center center;
    }}
    .vinyl-label {{
      position: absolute;
      width: 250px;
      height: 250px;
      border-radius: 50%;
      background: radial-gradient(circle at center, #ffd166 0%, #e09f3e 70%, #9e6417 100%);
      box-shadow: inset 0 0 15px rgba(0, 0, 0, 0.4), 0 0 10px rgba(0,0,0,0.5);
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      text-align: center;
      color: #1a0f05;
      padding: 20px;
    }}
    .vinyl-label .label-hole {{
      width: 24px;
      height: 24px;
      border-radius: 50%;
      background: #000;
      margin: 8px 0;
      box-shadow: inset 0 2px 4px rgba(0,0,0,0.8);
    }}
    .vinyl-label .label-title {{
      font-size: 16px;
      font-weight: 900;
      letter-spacing: 0.5px;
    }}
    .vinyl-label .label-meta {{
      font-size: 8px;
      font-weight: 700;
      letter-spacing: 2px;
      text-transform: uppercase;
      opacity: 0.8;
    }}
    .tonearm {{
      position: absolute;
      left: 885px;
      top: 150px;
      width: 80px;
      height: 400px;
      transform-origin: 40px 40px;
      pointer-events: none;
      z-index: 5;
    }}
    .tonearm-base {{
      position: absolute;
      left: 15px;
      top: 15px;
      width: 50px;
      height: 50px;
      border-radius: 50%;
      background: radial-gradient(circle at center, #777, #333, #111);
      box-shadow: 0 4px 12px rgba(0,0,0,0.6);
      border: 2px solid #555;
    }}
    .tonearm-wand {{
      position: absolute;
      left: 36px;
      top: 40px;
      width: 8px;
      height: 320px;
      background: linear-gradient(to right, #ccc, #eee, #999);
      border-radius: 4px;
      transform: rotate(-25deg);
      transform-origin: top center;
      box-shadow: 2px 6px 12px rgba(0,0,0,0.5);
    }}
    .tonearm-headshell {{
      position: absolute;
      left: -8px;
      bottom: -30px;
      width: 24px;
      height: 40px;
      background: #c59b27;
      border-radius: 3px;
      box-shadow: 0 2px 6px rgba(0,0,0,0.7);
    }}
    .editorial-header {{
      position: absolute;
      left: 1020px;
      top: 125px;
      width: 800px;
      display: flex;
      flex-direction: column;
      gap: 12px;
      z-index: 4;
    }}
    .editorial-kicker {{
      font-size: 13px;
      letter-spacing: 4px;
      font-weight: 700;
      color: #e5a952;
      text-transform: uppercase;
      display: flex;
      align-items: center;
      gap: 10px;
    }}
    .editorial-title {{
      font-size: 54px;
      font-weight: 900;
      color: #f7f1e3;
      letter-spacing: 0.5px;
      text-shadow: 0 4px 20px rgba(0,0,0,0.5);
    }}
    .editorial-divider {{
      width: 100%;
      height: 1px;
      background: rgba(229, 169, 82, 0.25);
      margin-top: 4px;
    }}
  </style>
  <div id="root" data-composition-id="turntable" data-width="1920" data-height="1080">
    <div class="edge-vignette" data-layout-allow-occlusion></div>

    <div class="jacket-cover">
      <div style="padding: 40px; color: rgba(255,255,255,0.4); font-size: 11px; letter-spacing: 3px; text-transform: uppercase;">
        ✦ Limited Edition Vinyl
      </div>
      <div style="position: absolute; left: 40px; bottom: 40px; color: rgba(255,255,255,0.3); font-size: 11px; letter-spacing: 3px; text-transform: uppercase;">
        Stereo • 48 kHz • Unprocessed Master
      </div>
      <div style="position: absolute; left: 40px; top: 300px; font-size: 38px; font-weight: 900; color: rgba(255,255,255,0.55); line-height: 1.2;">
        {SONG_TITLE[:10]}<br>{SONG_TITLE[10:]}
      </div>
    </div>

    <div class="record-stage">
      <div id="vinyl-disc" class="vinyl-disc">
        <div class="vinyl-label">
          <div class="label-meta">Side A • 33⅓ RPM</div>
          <div class="label-title">{SONG_TITLE}</div>
          <div class="label-hole"></div>
          <div class="label-meta">Acoustic Guitar & Vocals</div>
        </div>
      </div>
    </div>

    <div class="tonearm" id="tonearm">
      <div class="tonearm-base"></div>
      <div class="tonearm-wand" id="tonearm-wand">
        <div class="tonearm-headshell"></div>
      </div>
    </div>

    <div class="editorial-header">
      <div class="editorial-kicker" data-layout-ignore>
        <span>✦</span> Acoustic Vinyl Edition • 33⅓ RPM <span>✦</span>
      </div>
      <h1 class="editorial-title">{SONG_TITLE}</h1>
      <div class="editorial-divider"></div>
    </div>
  </div>
  <script>
    const disc = document.getElementById("vinyl-disc");
    const wand = document.getElementById("tonearm-wand");

    function renderTurntable(time) {{
      if (disc) {{
        const rpm = 33.333;
        const deg = (time * (rpm * 360 / 60)) % 360;
        disc.style.transform = "rotate(" + deg + "deg)";
      }}
      if (wand) {{
        const progress = Math.min(Math.max(time / {DURATION}, 0), 1);
        const rot = -25 + progress * 16;
        wand.style.transform = "rotate(" + rot + "deg)";
      }}
    }}

    const tl = gsap.timeline({{ paused: true }});
    const tracker = {{ t: 0 }};
    tl.to(tracker, {{
      t: {DURATION},
      duration: {DURATION},
      ease: "none",
      onUpdate: () => {{
        renderTurntable(tracker.t);
      }}
    }}, 0);

    renderTurntable(0);

    window.__timelines = window.__timelines || {{}};
    window.__timelines["turntable"] = tl;
  </script>
</template>
"""

def generate_vinyl_lyrics_file(comp_id, segs, time_offset, duration):
    dom_slots = []
    anim_calls = []

    for idx, seg in enumerate(segs):
        s_abs, e_abs, sec, text = seg
        s = round(s_abs - time_offset, 3)
        e = round(e_abs - time_offset, 3)
        dur = round(e - s, 3)

        upcoming_text = ""
        if idx + 1 < len(segs):
            upcoming_text = segs[idx + 1][3]
        elif comp_id == "lyrics_part1" and len(part2_segs) > 0:
            upcoming_text = part2_segs[0][3]

        words = text.split()
        spans = []
        for widx, w in enumerate(words):
            spans.append(f'<span class="word" id="{comp_id}-vw-{idx}-{widx}">{w}</span>')
        words_html = " ".join(spans)

        slot_html = f"""    <div class="lyric-slot" id="{comp_id}-slot-{idx}">
      <div class="lyric-inner" id="{comp_id}-inner-{idx}">
        <div class="section-badge" data-layout-ignore>[ {sec} ]</div>
        <div class="primary-text" id="{comp_id}-text-{idx}">{words_html}</div>
        <div class="upcoming-line" data-layout-ignore>{upcoming_text}</div>
      </div>
    </div>"""
        dom_slots.append(slot_html)

        in_dur = min(0.25, dur * 0.2)
        out_dur = min(0.20, dur * 0.15)
        out_start = max(s + dur - out_dur, s + in_dur)

        anim_calls.append(f'    // {sec}: {text}')
        anim_calls.append(f'    tl.fromTo("#{comp_id}-inner-{idx}", {{ opacity: 0, x: 25 }}, {{ opacity: 1, x: 0, duration: {in_dur}, ease: "power2.out" }}, {s});')

        num_words = max(len(words), 1)
        active_span = max(dur - (in_dur + out_dur), 0.1)
        w_step = active_span / num_words

        for widx in range(num_words):
            w_time = round(s + in_dur * 0.5 + widx * w_step, 3)
            anim_calls.append(f'    tl.fromTo("#{comp_id}-vw-{idx}-{widx}", {{ color: "rgba(235, 230, 220, 0.55)", scale: 1 }}, {{ color: "#ffffff", textShadow: "0 0 25px rgba(255, 215, 120, 0.9)", scale: 1.08, duration: 0.15, ease: "power2.out" }}, {w_time});')

        anim_calls.append(f'    tl.to("#{comp_id}-inner-{idx}", {{ opacity: 0, x: -15, duration: {out_dur}, ease: "power2.in" }}, {out_start});')
        anim_calls.append(f'    tl.set("#{comp_id}-inner-{idx}", {{ opacity: 0 }}, {e});\n')

    slots_str = "\n".join(dom_slots)
    anims_str = "\n".join(anim_calls)

    html = f"""<template>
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
      width: 1920px;
      height: 1080px;
      pointer-events: none;
      font-family: 'Poppins', sans-serif;
    }}
    .lyric-slot {{
      position: absolute;
      left: 1020px;
      top: 400px;
      width: 820px;
      height: 520px;
      display: flex;
      flex-direction: column;
      justify-content: flex-start;
    }}
    .lyric-inner {{
      width: 100%;
      opacity: 0;
      display: flex;
      flex-direction: column;
      align-items: flex-start;
      text-align: left;
    }}
    .section-badge {{
      font-size: 13px;
      font-weight: 700;
      letter-spacing: 4px;
      color: #e5a952;
      margin-bottom: 20px;
      text-transform: uppercase;
    }}
    .primary-text {{
      font-size: 58px;
      font-weight: 900;
      line-height: 1.35;
      color: #f7f1e3;
      letter-spacing: 0.5px;
      max-width: 800px;
    }}
    .word {{
      display: inline-block;
      margin-right: 12px;
      transition: none;
      color: rgba(235, 230, 220, 0.55);
      transform-origin: left bottom;
    }}
    .upcoming-line {{
      margin-top: 28px;
      font-size: 24px;
      font-weight: 400;
      color: rgba(200, 190, 175, 0.35);
      font-style: italic;
      letter-spacing: 0.5px;
      max-width: 780px;
    }}
  </style>
  <div id="root" data-composition-id="{comp_id}" data-width="1920" data-height="1080">
{slots_str}
  </div>
  <script>
    const tl = gsap.timeline({{ paused: true }});

{anims_str}
    window.__timelines = window.__timelines || {{}};
    window.__timelines["{comp_id}"] = tl;
  </script>
</template>
"""
    return html

# Write Vinyl Files
with open("song2-vinyl/index.html", "w") as f:
    f.write(vinyl_index)

with open("song2-vinyl/compositions/turntable.html", "w") as f:
    f.write(vinyl_turntable)

with open("song2-vinyl/compositions/lyrics_part1.html", "w") as f:
    f.write(generate_vinyl_lyrics_file("lyrics_part1", part1_segs, 0.0, SPLIT_TIME))

with open("song2-vinyl/compositions/lyrics_part2.html", "w") as f:
    f.write(generate_vinyl_lyrics_file("lyrics_part2", part2_segs, SPLIT_TIME, DURATION - SPLIT_TIME))

print("Created all song2-vinyl project files successfully!")

