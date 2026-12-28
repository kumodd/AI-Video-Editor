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

export const SCRIPT_TEXT = `[curious, whispering lean-in] Do alag brands. Bilkul same product... aur dono ki price bhi same: nine ninety-nine. [short pause] Par ek brand jeet jata hai, aur doosra customer kho deta hai. Kaise?

[thoughtful] Patna ka ek customer raat ko order karta hai. Brand A ka stock Gujarat ke warehouse mein hai — parcel highway pe saat se aath din travel karta hai. Customer ka excitement khatam ho jata hai... aur parcel deliver hote hi rejection ka risk badh jata hai.

[confident] Wahin Brand B apna inventory Logistra ke Eastern hub mein rakhta hai. Patna ka order... agle hi din doorstep pe knock karta hai! [short pause] Customer khush, unboxing instant.

[serious] Ab aap khud sochiye... agle mahine jab wahi customer dobara shopping karega, wo kiske app pe jayega? [short pause] Obviously... jo bina intezaar karaye deliver kare!

[confident] Logistra isi gap ko fill karta hai. Hum D-to-C brands ke products Eastern India mein store karte hain, taaki aapka brand speed mein kabhi na haare.

[warmly, smiling] Customer jeetna hai ya competitor ko dena hai? Aap kis side mein ho? Logistra.`;

export async function generateSpeech({
  voiceId = VOICE_ID,
  text = SCRIPT_TEXT,
  outputPath = "reel6_competitor_fomo_voice.mp3",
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
  const publicDir = path.resolve("public");
  const publicAudioPath = path.join(publicDir, "reel6_competitor_fomo_voice.mp3");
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

