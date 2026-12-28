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

export const SCRIPT_TEXT = `[curious, direct] Har D-to-C founder ek sawaal zaroor poochta hai: "Logistra aakhir hai kya... aur ye hamare business ke liye kaam kaise karta hai?" [short pause]

[confident] Toh aasan bhasha mein samajhte hain: Logistra ek shared fulfillment partner hai. Hum D-to-C brands ke best-selling products ko Eastern India ke andar store karte hain. Jaise hi East se order aata hai, hum wahin local warehouse se pick, pack aur dispatch karte hain. Matlab: East ke orders... East se. Patna se, poore Eastern India ke liye.

[thoughtful] Poora system bas chaar simple steps mein chalta hai:
Step number ek: Customer aapke store pe order place karta hai.
Step do: Aap wo order Logistra ke system ko forward karte ho.
Step teen: Hum apne East warehouse se same-day pick, pack aur dispatch karte hain.
Aur step chaar: Customer ko parcel milta hai 24 se 48 hours mein! Distance chhota, toh delivery tez aur R-T-O bohot kam. Aur agar return hua bhi, toh use bhi hum local hub pe handle karte hain.

[serious] Ab yahan founders ke dimaag mein do sabse bade doubts aate hain.
Doubt number ek: "East mein fast delivery dene ke liye... kya humein naya warehouse banana padega? Bada investment karna padega?"
[confident, smiling] Bilkul nahi! Pehle test karna samajhdari hai ya seedha croron ka investment? Shared fulfillment mein aap Logistra ka bana-banaya warehouse aur tech infrastructure use karte ho. Na naya warehouse banane ka jhanjhat, na koi bada commitment.

[serious] Aur doubt number do: "Shared fulfillment ka matlab kya shared stock hota hai? Kya mera stock kisi aur ke saath mix ho jayega?"
[confident] Bilkul nahi! Infrastructure shared hota hai, aapka stock nahi. Har brand ka har ek product aur S-K-U alag bin mein, barcoded aur strict system control ke andar rehta hai. Aapka stock 100% safe aur independent hai.

[warmly, confident] Bas order forward karo, baaki ground logistics hum sambhalte hain. Naya warehouse nahi... bas smart fulfillment. Logistra... East ke orders, East se.`;

export async function generateSpeech({
  voiceId = VOICE_ID,
  text = SCRIPT_TEXT,
  outputPath = "master_what_is_logistra_voice.mp3",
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
  const publicAudioPath = path.join(publicDir, "master_what_is_logistra_voice.mp3");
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

