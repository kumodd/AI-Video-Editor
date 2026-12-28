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

export const SCRIPT_TEXT = `[curious, teasing] "Customers FAKE hain? Pakka?"

[conversational, knowing] R-T-O aaya... toh team meeting mein founder bolta hai: "Customers fake hain! Order karke reject kar dete hain... ek kaam karo, C-O-D hi band kar do."

[thoughtful, leaning in] Ab aap hi batao... kya SACH MEIN customer ki galti hai? Kya kisi ne poocha: jis customer ne khud order place kiya, usne mana kyun kiya? [short pause] Kya checkout pe saat se nau din dikha tha? Kya parcel pure aath din baad deliver hua?

[serious, slower] Customer ko blame karna bohot aasaan hai... distance ko dekhna mushkil. [sighs] Aur jab founder sirf customer ko dosh deta hai, toh ASLI problem kabhi theek nahi hoti.

[confident, lighter tone] Logistra isi gap ko fill karta hai! Hum D-to-C brands ke best-selling products Eastern India mein store karte hain, aur wahin se local pick, pack aur dispatch karte hain. Distance kam, toh delivery tez... aur cancellation ka chance apne aap kam!

[warmly, with a gentle smile] Customer fake nahi tha. Bas bahut der se intezaar kar raha tha. Logistra.`;

export async function generateSpeech({
  voiceId = VOICE_ID,
  text = SCRIPT_TEXT,
  outputPath = "reel2_founder_blame_voice.mp3",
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
  const publicPath = path.resolve("public/reel2_founder_blame_voice.mp3");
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

