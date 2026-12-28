import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

// Load ELEVENLABS_API_KEY from workspace root .env.local
function loadApiKey() {
  if (process.env.ELEVENLABS_API_KEY) return process.env.ELEVENLABS_API_KEY;
  const envPath = path.resolve(__dirname, "../../.env.local");
  if (!fs.existsSync(envPath)) {
    throw new Error(`Missing .env.local at ${envPath}`);
  }
  const raw = fs.readFileSync(envPath, "utf8");
  const match = raw.match(/^\s*ELEVENLABS_API_KEY\s*=\s*(.+)\s*$/m);
  if (!match) throw new Error("ELEVENLABS_API_KEY not found in .env.local");
  return match[1].trim().replace(/^["']|["']$/g, "");
}

// Voice options from your ElevenLabs account:
//   Adam Stone (Smooth, Deep, Relaxed - English): "auq43ws1oslv0tO4BDa7"
//   Liam (Energetic, Social Media Creator):       "TX3LPaxmHKxFdv7VOQHJ"
//   Kumod (Your cloned voice):                    "0x0BIuF7KRAc29tZH3lS"
export const VOICE_ID = process.env.ELEVENLABS_VOICE_ID || "auq43ws1oslv0tO4BDa7";
export const MODEL_ID = "eleven_v4";

export const SCRIPT_TEXT = `[curious, engaging] What if every app on your Android phone could use On-Device AI... without downloading its own AI model?

[conversational] On-Device AI is growing, and that's great for privacy and offline access. [short pause] [serious] But there's a problem. If every app bundles its own AI model, we're downloading the same gigabytes of model weights again and again. [firm] More storage. More RAM usage. More unnecessary duplication.

[thoughtful, leaning in] So I started thinking... [short pause] What if we could run ONE AI model directly on the device, and let multiple apps share it? [confident] One model. Multiple apps. Truly local AI.

[confident, clear] That's why I built U-O-A-I Provider. It's an Android application that runs open-weight AI models locally and exposes them through an OpenAI-compatible API. This allows compatible Android apps to access the same On-Device AI engine. [firm, clean] No cloud dependency. No separate model download for every app.

[sincere, thoughtful] My goal is to make On-Device AI more accessible to Android developers. I want developers to focus on building great AI-powered applications... instead of solving the same model deployment problem over and over again.

[confident, warmly] This is U-O-A-I Provider. One Private AI. Powering All Your Apps. [curious, inviting] Android developers... what would you build with shared On-Device AI?`;

// Convert ElevenLabs character-level alignment into clean word-level timestamps (stripping [expressive tags])
function alignmentToWords(alignment) {
  const chars = alignment?.characters || [];
  const starts = alignment?.character_start_times_seconds || [];
  const ends = alignment?.character_end_times_seconds || [];

  const words = [];
  let inBracket = false;
  let cur = "";
  let wStart = null;
  let wEnd = null;

  const flush = () => {
    const clean = cur.trim();
    if (clean && wStart !== null && wEnd !== null) {
      // Display U-O-A-I cleanly as UOAI in captions
      const display = clean.replace(/U-O-A-I/gi, "UOAI");
      words.push({
        id: `w${words.length}`,
        text: display,
        start: Number(wStart.toFixed(3)),
        end: Number(wEnd.toFixed(3)),
      });
    }
    cur = "";
    wStart = null;
    wEnd = null;
  };

  for (let i = 0; i < chars.length; i++) {
    const ch = chars[i];
    if (ch === "[") {
      flush();
      inBracket = true;
      continue;
    }
    if (ch === "]") {
      inBracket = false;
      continue;
    }
    if (inBracket) continue;

    if (/\s/.test(ch)) {
      flush();
    } else {
      if (wStart === null) wStart = starts[i];
      wEnd = ends[i];
      cur += ch;
    }
  }
  flush();
  return words;
}

async function main() {
  const apiKey = loadApiKey();
  const outDir = path.join(__dirname, "assets/audio");
  fs.mkdirSync(outDir, { recursive: true });

  console.log(`Synthesizing via ElevenLabs (${MODEL_ID}, voice=${VOICE_ID})...`);
  const res = await fetch(
    `https://api.elevenlabs.io/v1/text-to-speech/${VOICE_ID}/with-timestamps?output_format=mp3_44100_128`,
    {
      method: "POST",
      headers: {
        "xi-api-key": apiKey,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        text: SCRIPT_TEXT,
        model_id: MODEL_ID,
      }),
    }
  );

  if (!res.ok) {
    const errText = await res.text();
    console.error(`ElevenLabs API error (${res.status}):`, errText);
    process.exit(1);
  }

  const data = await res.json();
  const audioBuf = Buffer.from(data.audio_base64, "base64");
  const mp3Path = path.join(outDir, "voiceover.mp3");
  fs.writeFileSync(mp3Path, audioBuf);

  const alignment = data.normalized_alignment || data.alignment;
  const words = alignmentToWords(alignment);
  const tsPath = path.join(outDir, "voiceover_timestamps.json");
  fs.writeFileSync(tsPath, JSON.stringify({ voiceId: VOICE_ID, modelId: MODEL_ID, words }, null, 2));

  const lastEnd = words.length ? words[words.length - 1].end : 0;
  console.log(`Saved ${mp3Path} (${(audioBuf.length / 1024).toFixed(1)} KB)`);
  console.log(`Saved ${tsPath} (${words.length} words, speech ends at ${lastEnd}s)`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
