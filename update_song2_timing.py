import json
import os

SONG_TITLE = "अभी हारना नहीं है"
SUBTITLE = "HINDI MOTIVATIONAL ANTHEM"
DURATION = 232.2
SPLIT_TIME = 108.0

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
    (66.5, 69.2, "PRE-CHORUS", "थक गया हूँ, रुका नहीं,"),
    (69.2, 71.8, "PRE-CHORUS", "टूटा हूँ, झुका नहीं,"),
    (71.8, 74.4, "PRE-CHORUS", "मंजिल अभी दूर सही,"),
    (74.4, 77.4, "PRE-CHORUS", "मैंने उम्मीद छोड़ी नहीं।"),
    # CHORUS 1 - Tight, punchy vocal delivery matching exact audio
    (77.4, 79.56, "CHORUS", "अभी हारना नहीं है,"),
    (79.56, 81.36, "CHORUS", "अभी रुकना नहीं है,"),
    (81.36, 85.80, "CHORUS", "जो सपना देखा है दिल ने,"),
    (85.80, 89.04, "CHORUS", "उसे खोना नहीं है।"),
    (89.04, 92.20, "INTERLUDE", "✦ GUITAR RIFF ✦"),
    (92.20, 94.14, "CHORUS", "अभी हारना नहीं है,"),
    (94.14, 95.74, "CHORUS", "अभी थकना नहीं है,"),
    (95.74, 98.60, "CHORUS", "चाहे वक्त लगे कितना,"),
    (98.60, 103.50, "CHORUS", "पीछे मुड़ना नहीं है।"),
    (103.50, 108.00, "INTERLUDE", "✦ MELODIC INTERLUDE ✦"),
    # PART 2 (108.0s -> 232.2s)
    (108.0, 111.8, "VERSE 2", "माँ की आँखों में सपने हैं,"),
    (111.8, 115.5, "VERSE 2", "पापा के कुछ अरमान हैं,"),
    (115.5, 119.2, "VERSE 2", "मेरी छोटी सी कोशिश में,"),
    (119.2, 123.0, "VERSE 2", "उनके भी कुछ एहसान हैं।"),
    (123.0, 126.5, "VERSE 2", "कभी सुबह जल्दी उठना है,"),
    (126.5, 129.5, "VERSE 2", "कभी रातों को पढ़ना है,"),
    (129.5, 133.5, "VERSE 2", "कल की अपनी खुशियों के लिए,"),
    (133.5, 137.0, "VERSE 2", "आज थोड़ा और लड़ना है।"),
    (137.0, 139.5, "PRE-CHORUS", "थक गया हूँ, रुका नहीं,"),
    (139.5, 142.0, "PRE-CHORUS", "टूटा हूँ, झुका नहीं,"),
    (142.0, 144.5, "PRE-CHORUS", "मंजिल अभी दूर सही,"),
    (144.5, 147.12, "PRE-CHORUS", "मैंने उम्मीद छोड़ी नहीं।"),
    # CHORUS 2 - Accurate vocal sync
    (147.12, 148.90, "CHORUS", "अभी हारना नहीं है,"),
    (148.90, 150.94, "CHORUS", "अभी रुकना नहीं है,"),
    (150.94, 155.32, "CHORUS", "जो सपना देखा है दिल ने,"),
    (155.32, 157.40, "CHORUS", "उसे खोना नहीं है।"),
    (157.40, 161.72, "INTERLUDE", "✦ GUITAR RIFF ✦"),
    (161.72, 163.80, "CHORUS", "अभी हारना नहीं है,"),
    (163.80, 165.60, "CHORUS", "अभी थकना नहीं है,"),
    (165.60, 168.52, "CHORUS", "चाहे वक्त लगे कितना,"),
    (168.52, 173.50, "CHORUS", "पीछे मुड़ना नहीं है।"),
    (173.50, 177.50, "BRIDGE", "✦ BUILD-UP ✦"),
    (177.50, 181.50, "BRIDGE", "एक दिन वो सुबह भी आएगी,"),
    (181.50, 185.50, "BRIDGE", "मेहनत रंग ले आएगी,"),
    (185.50, 189.50, "BRIDGE", "जिन आँखों में चिंता है,"),
    (189.50, 192.90, "BRIDGE", "उनमें खुशी मुस्कुराएगी।"),
    # FINAL CHORUS - High energy
    (192.90, 194.96, "FINAL CHORUS", "अभी हारना नहीं है,"),
    (194.96, 196.50, "FINAL CHORUS", "अभी रुकना नहीं है,"),
    (196.50, 200.02, "FINAL CHORUS", "मुझे अपनी मंजिल तक,"),
    (200.02, 207.68, "FINAL CHORUS", "हर हाल में पहुँचना है।"),
    (207.68, 211.26, "FINAL CHORUS", "अभी हारना नहीं है..."),
    (211.26, 216.00, "FINAL CHORUS", "अभी हारना नहीं है..."),
    # OUTRO
    (216.00, 220.00, "OUTRO", "रातें थोड़ी लंबी हैं,"),
    (220.00, 225.00, "OUTRO", "सपने मगर बड़े हैं..."),
    (225.00, 232.20, "OUTRO", "✦ GENTLE GUITAR FADE ✦")
]

# Verify zero gaps and zero overlaps
for i in range(len(SEGMENTS) - 1):
    curr_e = SEGMENTS[i][1]
    next_s = SEGMENTS[i+1][0]
    assert abs(curr_e - next_s) < 0.001, f"Gap or overlap at index {i}: {curr_e} != {next_s}"

assert SEGMENTS[0][0] == 0.0
assert abs(SEGMENTS[-1][1] - DURATION) < 0.001

part1_segs = [s for s in SEGMENTS if s[1] <= SPLIT_TIME]
part2_segs = [s for s in SEGMENTS if s[0] >= SPLIT_TIME]

print(f"Total verified segments: {len(SEGMENTS)}")
print(f"Part 1: {len(part1_segs)} segments (0.0s -> {SPLIT_TIME}s)")
print(f"Part 2: {len(part2_segs)} segments ({SPLIT_TIME}s -> {DURATION}s)")

# ==========================================
# 1. CINEMATIC GOLDEN EMBER
# ==========================================
cinematic_index = f"""<!DOCTYPE html>
<html lang="hi">
<head>
  <meta charset="UTF-8">
  <title>अभी हारना नहीं है — Official Lyric Video</title>
  <style>
    * {{
      margin: 0;
      padding: 0;
      box-sizing: border-box;
    }}
    body {{
      background: #050608;
      overflow: hidden;
      width: 1920px;
      height: 1080px;
    }}
    #root {{
      position: absolute;
      inset: 0;
      width: 1920px;
      height: 1080px;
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
    data-width="1920"
    data-height="1080"
  >
    <!-- Master Audio Track -->
    <audio
      id="song"
      class="clip"
      data-start="0"
      data-duration="{DURATION}"
      src="assets/audio/song.mp3"
      data-volume="1"
    ></audio>

    <!-- Scene 1: Background Atmosphere & Golden Embers -->
    <div
      id="background"
      class="clip"
      data-composition-id="background"
      data-composition-src="compositions/background.html"
      data-start="0"
      data-duration="{DURATION}"
      data-track-index="1"
      data-track-kind="graphics"
      data-width="1920"
      data-height="1080"
    ></div>

    <!-- Scene 2: Song Branding & Audio Spectrum Visualizer -->
    <div
      id="branding"
      class="clip"
      data-composition-id="branding"
      data-composition-src="compositions/branding.html"
      data-start="0"
      data-duration="{DURATION}"
      data-track-index="2"
      data-track-kind="graphics"
      data-width="1920"
      data-height="1080"
    ></div>

    <!-- Scene 3: Lyrics Part 1 (0.0s - {SPLIT_TIME}s) -->
    <div
      id="lyrics_part1"
      class="clip"
      data-composition-id="lyrics_part1"
      data-composition-src="compositions/lyrics_part1.html"
      data-start="0"
      data-duration="{SPLIT_TIME}"
      data-track-index="3"
      data-track-kind="captions"
      data-width="1920"
      data-height="1080"
    ></div>

    <!-- Scene 4: Lyrics Part 2 ({SPLIT_TIME}s - {DURATION}s) -->
    <div
      id="lyrics_part2"
      class="clip"
      data-composition-id="lyrics_part2"
      data-composition-src="compositions/lyrics_part2.html"
      data-start="{SPLIT_TIME}"
      data-duration="{round(DURATION - SPLIT_TIME, 2)}"
      data-track-index="3"
      data-track-kind="captions"
      data-width="1920"
      data-height="1080"
    ></div>
  </div>

  <script>
    window.__timelines = window.__timelines || {{}};
    window.__timelines["main"] = gsap.timeline({{ paused: true }});
  </script>
</body>
</html>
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

        in_dur = min(0.20, dur * 0.15)
        out_dur = min(0.18, dur * 0.12)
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

with open("song2-cinematic/compositions/lyrics_part1.html", "w") as f:
    f.write(generate_cinematic_lyrics_file("lyrics_part1", part1_segs, 0.0, SPLIT_TIME))

with open("song2-cinematic/compositions/lyrics_part2.html", "w") as f:
    f.write(generate_cinematic_lyrics_file("lyrics_part2", part2_segs, SPLIT_TIME, DURATION - SPLIT_TIME))

print("Updated song2-cinematic lyrics!")


# ==========================================
# 2. ACOUSTIC VINYL / MINIMALIST
# ==========================================
vinyl_index = f"""<!DOCTYPE html>
<html lang="hi">
<head>
  <meta charset="UTF-8">
  <title>अभी हारना नहीं है — Acoustic Vinyl Edition</title>
  <style>
    * {{
      margin: 0;
      padding: 0;
      box-sizing: border-box;
    }}
    body {{
      background: #0d0b0a;
      overflow: hidden;
      width: 1920px;
      height: 1080px;
    }}
    #root {{
      position: absolute;
      inset: 0;
      width: 1920px;
      height: 1080px;
      background: #0d0b0a;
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
    data-width="1920"
    data-height="1080"
  >
    <!-- Master Audio Track -->
    <audio
      id="song"
      class="clip"
      data-start="0"
      data-duration="{DURATION}"
      src="assets/audio/song.mp3"
      data-volume="1"
    ></audio>

    <!-- Scene 1: Turntable, Vinyl Disc & Acoustic Backdrop -->
    <div
      id="turntable"
      class="clip"
      data-composition-id="turntable"
      data-composition-src="compositions/turntable.html"
      data-start="0"
      data-duration="{DURATION}"
      data-track-index="1"
      data-track-kind="graphics"
      data-width="1920"
      data-height="1080"
    ></div>

    <!-- Scene 2: Minimalist Editorial Lyrics Part 1 (0.0s - {SPLIT_TIME}s) -->
    <div
      id="lyrics_part1"
      class="clip"
      data-composition-id="lyrics_part1"
      data-composition-src="compositions/lyrics_part1.html"
      data-start="0"
      data-duration="{SPLIT_TIME}"
      data-track-index="2"
      data-track-kind="captions"
      data-width="1920"
      data-height="1080"
    ></div>

    <!-- Scene 3: Minimalist Editorial Lyrics Part 2 ({SPLIT_TIME}s - {DURATION}s) -->
    <div
      id="lyrics_part2"
      class="clip"
      data-composition-id="lyrics_part2"
      data-composition-src="compositions/lyrics_part2.html"
      data-start="{SPLIT_TIME}"
      data-duration="{round(DURATION - SPLIT_TIME, 2)}"
      data-track-index="2"
      data-track-kind="captions"
      data-width="1920"
      data-height="1080"
    ></div>
  </div>

  <script>
    window.__timelines = window.__timelines || {{}};
    window.__timelines["main"] = gsap.timeline({{ paused: true }});
  </script>
</body>
</html>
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

        in_dur = min(0.20, dur * 0.15)
        out_dur = min(0.18, dur * 0.12)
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

with open("song2-vinyl/index.html", "w") as f:
    f.write(vinyl_index)

with open("song2-vinyl/compositions/lyrics_part1.html", "w") as f:
    f.write(generate_vinyl_lyrics_file("lyrics_part1", part1_segs, 0.0, SPLIT_TIME))

with open("song2-vinyl/compositions/lyrics_part2.html", "w") as f:
    f.write(generate_vinyl_lyrics_file("lyrics_part2", part2_segs, SPLIT_TIME, DURATION - SPLIT_TIME))

print("Updated song2-vinyl lyrics!")

