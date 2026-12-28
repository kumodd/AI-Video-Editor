import dotenv from "dotenv";
dotenv.config({ path: ".env.local" });

import { ElevenLabsClient } from "@elevenlabs/elevenlabs-js";
import { createWriteStream, copyFileSync } from "fs";
import { Readable } from "stream";
import path from "path";
import { fileURLToPath } from "url";

const client = new ElevenLabsClient();

// Voice: Anika (RABOvaPec1ymXz02oDQi)
export const VOICE_ID = "RABOvaPec1ymXz02oDQi";

export const SCRIPT_TEXT = `[curious, direct] Kabhi socha hai... R-T-O ka asli matlab kya hota hai? [short pause] R-T-O matlab... double kharcha.

[thoughtful] Ek parcel Gujarat ke warehouse se nikalta hai. Do hazaar kilometre ka lamba safar tay karke aath din baad Patna pahunchta hai. Delivery partner door bell bajata hai: "Sir, aapka order." [short pause] Customer bina box khole bolta hai: "Mujhe nahi chahiye." [short pause] Aur wo parcel phir se do hazaar kilometre wapas Gujarat ke liye nikal jata hai.

[serious] Ab aap hi batao... is poore chaar hazaar kilometre ke chakkar ka bill kaun bharta hai? [short pause] Obviously... brand.

[serious, counting] Jaane ki shipping lag gayi. Wapas aane ki reverse shipping lag gayi. Packaging waste ho gayi, inventory block ho gayi... aur revenue? [sighs] Zero. Brand ne ek hi order par do baar kharcha kiya! Distance jitna lamba hoga, R-T-O ka loss utna hi bada hoga.

[confident] Logistra isi gap ko fill karta hai. Hum D-to-C brands ke best-selling products seedha Eastern India mein store karte hain, aur wahin se pick, pack aur dispatch karte hain. Distance kam, toh delivery do din mein... aur agar parcel return hua bhi, toh safar chhota aur sasta. Plus, returns bhi hum sambhalte hain.

[warmly] Brand ka paisa bachao. Logistra... East ke orders, East se.`;

export async function generateSpeech({
  voiceId = VOICE_ID,
  text = SCRIPT_TEXT,
  outputPath = "reel5_paying_twice_voice.mp3",
  modelId = "eleven_v4",
} = {}) {
  console.log(`Generating speech with Voice ID: ${voiceId}`);
  console.log(`Using model: ${modelId}`);
  console.log(`Script Text:\n${text}\n---`);

  const audioStream = await client.textToSpeech.convert(voiceId, {
    text,
    modelId,
  });

  const fullOutputPath = path.resolve(outputPath);
  const writeStream = createWriteStream(fullOutputPath);

  await new Promise((resolve, reject) => {
    Readable.fromWeb(audioStream).pipe(writeStream);
    writeStream.on("finish", resolve);
    writeStream.on("error", reject);
  });

  console.log(`Audio successfully saved to: ${fullOutputPath}`);

  // Copy to public directory for Remotion access
  const publicDir = path.resolve("public/audio");
  const publicAudioPath = path.join(publicDir, "reel5_paying_twice_voice.mp3");
  copyFileSync(fullOutputPath, publicAudioPath);
  console.log(`Copied audio to Remotion public: ${publicAudioPath}`);
}

const __filename = fileURLToPath(import.meta.url);
if (process.argv[1] === __filename) {
  generateSpeech().catch((err) => {
    console.error("Error generating speech:", err);
    process.exit(1);
  });
}

