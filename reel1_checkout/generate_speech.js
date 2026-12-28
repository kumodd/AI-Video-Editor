import dotenv from "dotenv";
dotenv.config({ path: ".env.local" });

import { ElevenLabsClient } from "@elevenlabs/elevenlabs-js";
import { createWriteStream } from "fs";
import { copyFileSync } from "fs";
import { Readable } from "stream";
import path from "path";
import { fileURLToPath } from "url";

const client = new ElevenLabsClient();

// Requested voice: Anika (RABOvaPec1ymXz02oDQi)
export const VOICE_ID = "RABOvaPec1ymXz02oDQi";

export const SCRIPT_TEXT = `[curious] Checkout pe likha tha... saat se nau din!

Patna ki ek customer, raat ke das baje... phone haath mein. Product pasand aaya, Add to Cart kiya... [short pause] par itna lamba wait dekh kar, cart abandon kar diya!

[serious] Brand ne ad pe paisa lagaya, customer checkout tak aaya... [sighs] par bas ek delivery date ne poori SALE cancel karwa di. Product achha tha... bas warehouse door tha.

[confident] Logistra isi gap ko fill karta hai. Hum D-to-C brands ke top products Eastern India mein store karte hain, aur wahin se fast local dispatch karte hain. Distance kam, toh delivery tez... aur naya warehouse banane ki zarurat nahi!

[warmly] Logistra. East ke orders... East se.`;

export async function generateSpeech({
  voiceId = VOICE_ID,
  text = SCRIPT_TEXT,
  outputPath = "reel1_checkout_voice.mp3",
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

  // Also copy to public directory for Remotion bundling
  const publicPath = path.resolve("public/reel1_checkout_voice.mp3");
  copyFileSync(fullOutputPath, publicPath);
  console.log(`Copied to Remotion public dir: ${publicPath}`);

  return fullOutputPath;
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  generateSpeech().catch((err) => {
    console.error("Error generating speech:", err);
    process.exit(1);
  });
}

