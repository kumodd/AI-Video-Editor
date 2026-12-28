# UOAI Provider — Video Editor Brief & Raw Footage Guide

This folder contains **7 raw, unedited screen recordings** captured directly from the live **UOAI Provider** Android application (`v1.0.2`) running on real mid-range hardware (**Samsung Galaxy M35 5G, 6 GB RAM, Android 17**).

Everything shown on screen—model loading, token streaming, microphone speech recognition, hardware telemetry, and local API status—is **100% real and running locally on the phone**.

---

## 1. Product Context (What You Are Editing For)

**Product Name:** UOAI Provider (Universal Offline AI Provider)  
**Tagline Ideas:**
- *"Your Device. Your AI. Zero Cloud."*
- *"One Local AI Engine for Your Entire Phone."*
- *"Private. Offline. Shared Across Apps."*

### What Makes UOAI Provider Unique
Most mobile AI apps either send data to the cloud or trap a model inside a single chat app. **UOAI Provider** runs open-weight AI models **locally on Android** and exposes them as a **shared local AI layer** (`http://127.0.0.1:8765/v1`) that other approved apps on the device can call—with zero cloud dependency and zero data leaving the phone.

### Core Capabilities Shown in the Footage
1. **On-Device LLM Chat** — Multimodal local chat (`gemma-4-E2B-it`) with real-time streaming, rich Markdown tables, and native offline LaTeX math rendering.
2. **Open-Weight Model Management** — Built-in catalog for Gemma 4 & Qwen LiteRT-LM models plus local `.litertlm` file import and live model loading.
3. **Offline Speech Recognition (ASR)** — Live on-device microphone transcription via Gemma 4 direct audio (plus Whisper & Hinglish engines like AksharSTT/Shruti).
4. **Offline Neural Text-to-Speech (TTS)** — Multi-voice neural TTS catalog (Piper Hindi/English/Malayalam, Kokoro Multilingual, PocketTTS), hardware RAM compatibility checks, and speed/format controls.
5. **Deep Hardware & Inference Tuning** — Accelerator selection (`AUTO / CPU / GPU / NPU`), context windows (`1K–32K`), temperature/Top-P/Top-K, and live RAM/GPU/CPU telemetry.
6. **Shared Local AI Server, Plugins & Client Governance** — Local OpenAI-compatible loopback API (`127.0.0.1:8765/v1`), built-in offline Kotlin tools (`calculator`, `device_info`), audit trail, and SDK client approval controls.

---

## 2. Technical Specifications & NLE Notes

| Property | Value |
|---|---|
| **Format / Codec** | MP4 · H.264 (AVC) |
| **Resolution / Aspect** | `1080 × 2340` (Portrait, ~9:19.5) |
| **Audio** | Silent (raw video only — ideal for clean music, SFX, and voiceover) |
| **Frame Rate** | **Variable Frame Rate (VFR)** from native Android `screenrecord` (up to ~50+ FPS during motion/streaming; static holds drop FPS) |
| **Device Captured On** | Samsung Galaxy M35 5G (`SM-M356B`), 5.30 GB usable RAM |
| **Color / Theme** | Clean Material 3 light theme — crisp white/ice-gray surfaces, cobalt blue (`#0077CC` / `#1A73E8`) primary accents, mint-teal (`#D4F4EA` / `#0F766E`) active/ready pills |

> **Editor Pro Tip (VFR -> CFR):**  
> Because Android `screenrecord` produces Variable Frame Rate (VFR) MP4s, transcode or conform clips to **Constant Frame Rate (CFR 30 fps or 60 fps)** before heavy speed-ramping in Premiere Pro, After Effects, or DaVinci Resolve. Example:
> ```bash
> ffmpeg -i 03_llm_chat.mp4 -r 60 -c:v libx264 -crf 16 -pix_fmt yuv420p 03_llm_chat_cfr60.mp4
> ```
>
> **Framing Tip:**  
> The top ~110 px is the Android status bar (shows Airplane Mode + local icons, reinforcing offline operation) and the bottom ~130 px is Android's 3-button nav bar. You can either frame inside a sleek smartphone bezel mockup or subtly crop top/bottom for a borderless UI aesthetic.

---

## 3. Clip-by-Clip Shot Sheet

### `01_app_introduction.mp4` — Application Introduction
- **Duration / Size:** `14.25 s` · `1.90 MB` · `1080×2340`
- **What Happens:**
  - `0:00 – 0:03`: Clean **New Chat** home screen (`Chatting privately with gemma-4-E2B-it`, capability pills `Text ✓ Docs ✓ Images ✓ Audio ✓`, starter prompt cards).
  - `0:03 – 0:06`: Navigation drawer slides open cleanly (`UOAI`, `New Chat`, recent chats, `Models · gemma-4-E2B-it`, `Overview · Live`, `Clients`, `Plugins`).
  - `0:06 – 0:14`: **Overview** dashboard opens (`Local AI Server · http://127.0.0.1:8765/v1`, live `System RAM`, `Clients & Queue`, `AI Engines`, `Recent Activity`) with a smooth scroll down and back up.
- **Best Uses:** Opening hero reveal, establishing the clean modern UI and local server identity.

### `02_model_discovery.mp4` — Model Discovery & Live Loading
- **Duration / Size:** `26.25 s` · `15.51 MB` · `1080×2340` (~51.7 avg FPS)
- **What Happens:**
  - `0:00 – 0:02`: `Models -> LLM` showing installed `gemma-4-E2B-it` (`2.41 GB · 4K ctx · GPU · Ready`) and free device storage.
  - `0:02 – 0:11`: **Download or Import** expands to reveal the curated open-weight catalog (`Recommended`, `Gemma 4`, `Qwen (Small)`, `Custom`), listing `Gemma 4 E2B · Standard`, `Gemma 4 E2B · GPU Tuned`, `Qwen 3 0.6B`, `Qwen 3.5 0.8B`, `"Open weights — no token needed"`, and `Download` / `Import` buttons; scrolls smoothly through models and back up.
  - `0:12 – 0:26`: Live **model reload** sequence — card transitions cleanly through `Unloading` -> animated `● Loading` progress bar (`Loading…`) -> **`● Ready`**.
- **Best Uses:** Highlighting open-weight freedom (no lock-in, no tokens needed) and real local loading animation (can speed up the middle of the loading bar 2x for snappy pacing).

### `03_llm_chat.mp4` — Complete Live On-Device LLM Chat
- **Duration / Size:** `143.19 s` · `17.98 MB` · `1080×2340` (~50.6 avg FPS)
- **What Happens:**
  - `0:00 – 0:06`: Starts on clean `New Chat`, types the prompt: *"Explain how artificial intelligence can run locally on a mobile device without relying on cloud inference."*
  - `0:06 – 0:09`: Message sends, keyboard dismisses cleanly, animated **`Thinking • • •`** indicator pulses.
  - `0:09 – 2:14`: Real-time token-by-token streaming response (`Streaming` + pulsing blue cursor) covering *Model Optimization & Compression (Quantization, Pruning, Knowledge Distillation)*, *Specialized Mobile Inference Engines*, *Hardware Acceleration (GPU, NPU, DSP)*, and a live-rendered Markdown **`Summary Table`**.
  - `2:14 – 2:23`: Generation completes (`Listen`, `Copy`, `Regenerate` action bar appears), followed by a smooth scroll through the finished response.
- **Best Uses:** Centerpiece product proof! Recommended edit treatment:
  - Play **1x** during prompt send + `Thinking • • •` + first 2 seconds of streaming.
  - Smooth **4x–6x speed ramp** through the middle generation so the viewer watches rich structured headings, bullets, and the table materialize rapidly.
  - Drop back to **1x** for the final rendered **Summary Table** and clean scroll.

### `04_asr_recognition.mp4` — Live On-Device Speech Recognition (ASR)
- **Duration / Size:** `24.79 s` · `4.82 MB` · `1080×2340`
- **What Happens:**
  - `0:00 – 0:02`: `Models -> ASR -> Voice Lab` showing `gemma-4-E2B-it · Native audio ready · AUDIO READY`, engine pills (`Whisper`, `Akshar v4`, `Akshar Lite`, `Shruti`, `Compare`), script options (`Devanagari / Roman / Both`), and language chips (`English` selected).
  - `0:02 – 0:12`: Taps **`LLM Transcribe`** -> switches to live recording banner (**`● LLM LIVE`**, ticking `00:00 -> 00:10` timer, animated audio meter, `Audio RAM`, `Finish & Drain Queue`). Real voice audio is spoken into the device microphone.
  - `0:12 – 0:20`: Taps stop -> processes audio completely on-device.
  - `0:20 – 0:25`: Scrolls down to reveal the **`LLM Direct Transcript`** card (`1 chunk · 6.2s audio (0.91x) · en · freed 688 KB`, `#1 · LLM`, `6.2s audio · 5.59s`) with exact recognized output:  
    **"Local artificial intelligence makes speech recognition available directly on your device."**
- **Best Uses:** Voice/multimodal proof—great spot for subtle mic-click + waveform SFX and a zoom-in on the exact recognized transcript card!

### `05_tts_generation.mp4` — Offline Neural Text-to-Speech (TTS) Interface
- **Duration / Size:** `25.43 s` · `6.06 MB` · `1080×2340` (~45.5 avg FPS)
- **What Happens:**
  - `0:00 – 0:04`: `Models -> TTS` with **`All Voices (7)`** expanded (`Piper Hindi Pratham / Priyamvada / Rohan`, `Kokoro Multilingual v1.0 (EN + HI)`, `Piper English US · Lessac`).
  - `0:04 – 0:11`: Selects `Piper English US · Lessac`, showing precision options (`INT8 ✓`, `FP32 ★`), hardware RAM compatibility matrix (`187–337 MB` Est. RAM vs `2076 MB` Avail RAM -> **`Compatible`**), and live download progress bar.
  - `0:11 – 0:22`: Scrolls to the **`Speak`** composer, types *"Welcome to the future of local artificial intelligence."*, dismisses keyboard cleanly.
  - `0:22 – 0:25`: Expands **`Options`** showing the speech speed slider, sample rate selector (`Native (Model) / 16 kHz / 22.05 kHz`), and audio format pills (`WAV (PCM 16-bit) / Raw PCM s16le`).
- **Important Editorial Note:** Live TTS playback generation was **not** triggered in this clip due to an R8 JNI callback bug in build `1.0.2` (documented honestly; do **not** overlay fake playing-audio animations over the `Speak` button). Use this clip to showcase multilingual offline voice selection, RAM-aware compatibility checking, text entry, and speech controls.

### `06_settings_configuration.mp4` — Technical Settings & Hardware Diagnostics
- **Duration / Size:** `24.30 s` · `8.83 MB` · `1080×2340`
- **What Happens:**
  - `0:00 – 0:06`: `Models -> LLM` expands **`Inference Settings`**: `Accelerator Backend (AUTO / CPU / GPU / NPU)`, `Context Window (1K–32K)`, `Max Output Tokens (512–32K)`, and `Temperature / Top-P / Top-K` sliders.
  - `0:06 – 0:18`: Switches to **`ASR -> Engines`** and scrolls through `AksharSTT`, `Shruti Hindi/Hinglish`, `Whisper Profiles (Fast / Balanced / High Accuracy)`, `Language` presets, `Translate speech to English`, `Advanced & Storage`, and `External Inference Providers`.
  - `0:18 – 0:24`: Switches to **`TTS`** and expands **`Hardware`** diagnostics (`System RAM 5.30 GB total`, `Unified SoC GPU (s5e8835, Vulkan: mali)`, `CPU arm64-v8a FP16 / INT8 SDOT`, `App Memory RSS / native`).
- **Best Uses:** Fast-cut technical credibility montage ("Built for power users & developers").

### `07_additional_features.mp4` — Shared Local AI Layer, Plugins, Governance & Math Rendering
- **Duration / Size:** `23.59 s` · `13.05 MB` · `1080×2340`
- **What Happens:**
  - `0:00 – 0:03`: **`Overview`** showing live `Local AI Server (http://127.0.0.1:8765/v1)`, `System RAM`, `AI Engines` (`LLM Ready`, `TTS Installed`).
  - `0:03 – 0:07`: **`Plugins`** showing `Built-in Offline Utilities (v1.0.0 · 2 local tools)` — `calculator`, `device_info`, `Local Kotlin`, and `Audit Trail`.
  - `0:07 – 0:11`: **`Clients`** showing SDK client governance (`All / Approved / Pending / Revoked`).
  - `0:11 – 0:24`: Switches to a chat showcasing **native offline LaTeX mathematical rendering** (eigenvalue equation `Ax = λx`, Diophantine equation `x³ + y³ = z³ + w³` in clean math cards).
- **Best Uses:** Explaining *why* UOAI Provider is more than a chat app—it's an offline AI operating layer with local tools, client permissions, and rich native math rendering.

---

## 4. Suggested 60-Second Cinematic Launch Film Structure

| Time | Beat | Source Clip(s) | Suggested Kinetic Copy |
|---|---|---|---|
| `0:00 – 0:06` | **Hook / Identity** | `01_app_introduction.mp4` (`0:00–0:06`) | *"AI shouldn't require the cloud."* -> **UOAI Provider** |
| `0:06 – 0:14` | **Open Local Models** | `02_model_discovery.mp4` (catalog scroll + `Loading -> Ready` speed-ramped) | *"Open weights. Gemma 4. Qwen. Loaded directly on your phone."* |
| `0:14 – 0:28` | **Live Private Chat** | `03_llm_chat.mp4` (1x prompt -> `Thinking` -> 5x streaming ramp -> 1x `Summary Table`) | *"Real-time reasoning. Zero servers. Zero latency to the cloud."* |
| `0:28 – 0:37` | **Live Voice Recognition** | `04_asr_recognition.mp4` (`● LLM LIVE` meter -> `LLM Direct Transcript` reveal) | *"Speak naturally. Transcribed 100% on-device."* |
| `0:37 – 0:44` | **Offline Voices & Precision Tuning** | `05_tts_generation.mp4` (`All Voices` + `Options`) + `06_settings_configuration.mp4` (`AUTO/CPU/GPU/NPU` + `Hardware`) | *"Hardware-aware RAM checks. Full inference control."* |
| `0:44 – 0:54` | **Shared Local AI Layer** | `07_additional_features.mp4` (`127.0.0.1:8765/v1` -> `Plugins` -> `Clients` -> LaTeX math) | *"One local API (`127.0.0.1:8765`). Offline tools. Native math."* |
| `0:54 – 1:00` | **Finale / CTA** | Clean motion graphic end-card using app palette (white + cobalt blue + mint teal) | **UOAI Provider** · *"Private. Offline. Built for Android."* |

---

## 5. Authenticity & Visual Hygiene Checklist
- **No private data exposed:** All 7 clips have been visually inspected—no personal messages, no API keys, no registered user tokens, and no personal home-screen clutter appear in any clip.
- **Real mid-range hardware proof:** Feel free to call out `"Captured live on a 6 GB RAM Android phone — no cloud"` as a high-trust credibility badge.
- **No fabricated features:** Keep edits faithful to what the app genuinely performs on screen.
