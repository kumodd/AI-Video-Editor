import { writeFileSync, existsSync, mkdirSync, copyFileSync } from "fs";
import path from "path";

const BGM_TRACKS = [
  {
    id: "sneaky_snitch",
    name: "Sneaky Snitch (Playful Storytelling)",
    style: "Curious, investigative, storytelling, dramatic pause",
    url: "https://incompetech.com/music/royalty-free/mp3-royaltyfree/Sneaky%20Snitch.mp3",
    filename: "sneaky_snitch.mp3",
  },
  {
    id: "carefree",
    name: "Carefree (Upbeat & Energetic)",
    style: "Bright, cheerful, modern drums, viral creator energy",
    url: "https://incompetech.com/music/royalty-free/mp3-royaltyfree/Carefree.mp3",
    filename: "carefree.mp3",
  },
  {
    id: "district_four",
    name: "District Four (Chill Tech Electronic)",
    style: "Sophisticated, modern electronic pulse, sleek SaaS vibe",
    url: "https://incompetech.com/music/royalty-free/mp3-royaltyfree/District%20Four.mp3",
    filename: "district_four.mp3",
  },
  {
    id: "clean_soul",
    name: "Clean Soul (Inspiring Acoustic & Piano)",
    style: "Warm, emotional startup journey, acoustic build-up",
    url: "https://incompetech.com/music/royalty-free/mp3-royaltyfree/Clean%20Soul.mp3",
    filename: "clean_soul.mp3",
  },
  {
    id: "wallpaper",
    name: "Wallpaper (Driving Synth Rhythm)",
    style: "Fast-paced, modern driving electronic beat, high focus",
    url: "https://incompetech.com/music/royalty-free/mp3-royaltyfree/Wallpaper.mp3",
    filename: "wallpaper.mp3",
  },
  {
    id: "deliberate_thought",
    name: "Deliberate Thought (Curious & Analytical)",
    style: "Thoughtful, investigative, building momentum",
    url: "https://incompetech.com/music/royalty-free/mp3-royaltyfree/Deliberate%20Thought.mp3",
    filename: "deliberate_thought.mp3",
  },
  {
    id: "modern_jazz_samba",
    name: "Modern Jazz Samba (Groovy & Funky)",
    style: "Head-nodding bassline, stylish and engaging",
    url: "https://incompetech.com/music/royalty-free/mp3-royaltyfree/Modern%20Jazz%20Samba.mp3",
    filename: "modern_jazz_samba.mp3",
  },
];

const SFX_TRACKS = [
  {
    id: "paper_rip",
    name: "Paper Rip / Tear",
    url: "https://cdn.freesound.org/previews/272/272028_5165013-hq.mp3",
    filename: "paper-rip.mp3",
  },
  {
    id: "paper_crumple",
    name: "Paper Crumple & Rustle",
    url: "https://cdn.freesound.org/previews/197/197179_127497-hq.mp3",
    filename: "paper-crumple.mp3",
  },
  {
    id: "rubber_stamp",
    name: "Heavy Rubber Stamp",
    url: "https://cdn.freesound.org/previews/362/362624_3165091-hq.mp3",
    filename: "stamp-slam.mp3",
  },
  {
    id: "thud_slam",
    name: "Bassy Thud Impact",
    url: "https://cdn.freesound.org/previews/51/51817_612689-hq.mp3",
    filename: "thud-impact.mp3",
  },
  {
    id: "camera_shutter",
    name: "Camera Shutter Click",
    url: "https://cdn.freesound.org/previews/170/170229_3133582-hq.mp3",
    filename: "camera-shutter.mp3",
  },
  {
    id: "record_scratch",
    name: "Vinyl Record Scratch",
    url: "https://cdn.freesound.org/previews/431/431777_817038-hq.mp3",
    filename: "record-scratch.mp3",
  },
  {
    id: "cash_register",
    name: "Cash Register & Ka-Ching",
    url: "https://cdn.freesound.org/previews/202/202531_3770352-hq.mp3",
    filename: "cash-register.mp3",
  },
  {
    id: "sub_boom",
    name: "Deep 808 Cinematic Boom",
    url: "https://cdn.freesound.org/previews/86/86330_377011-hq.mp3",
    filename: "sub-boom.mp3",
  },
];

async function downloadFile(url, dest) {
  console.log(`Downloading: ${url} -> ${dest}`);
  const res = await fetch(url);
  if (!res.ok) throw new Error(`HTTP ${res.status} for ${url}`);
  const buf = Buffer.from(await res.arrayBuffer());
  writeFileSync(dest, buf);
}

async function main() {
  const dirs = [
    "assets/bgm",
    "assets/sfx",
    "founder_intro/public/bgm",
    "founder_intro/public/sfx",
    "reel1_checkout/public/bgm",
    "reel1_checkout/public/sfx",
    "reel2_founder_blame/public/bgm",
    "reel2_founder_blame/public/sfx",
  ];

  for (const d of dirs) {
    if (!existsSync(d)) mkdirSync(d, { recursive: true });
  }

  console.log("=== DOWNLOADING BACKGROUND MUSIC ===");
  for (const t of BGM_TRACKS) {
    const mainPath = path.join("assets/bgm", t.filename);
    try {
      await downloadFile(t.url, mainPath);
      // Copy to public folders
      copyFileSync(mainPath, path.join("founder_intro/public/bgm", t.filename));
      copyFileSync(mainPath, path.join("reel1_checkout/public/bgm", t.filename));
      copyFileSync(mainPath, path.join("reel2_founder_blame/public/bgm", t.filename));
      console.log(`✓ ${t.name} saved!`);
    } catch (e) {
      console.error(`✗ Failed ${t.name}:`, e.message);
    }
  }

  console.log("\n=== DOWNLOADING SOUND EFFECTS ===");
  for (const s of SFX_TRACKS) {
    const mainPath = path.join("assets/sfx", s.filename);
    try {
      await downloadFile(s.url, mainPath);
      // Copy to public folders
      copyFileSync(mainPath, path.join("founder_intro/public/sfx", s.filename));
      copyFileSync(mainPath, path.join("reel1_checkout/public/sfx", s.filename));
      copyFileSync(mainPath, path.join("reel2_founder_blame/public/sfx", s.filename));
      console.log(`✓ ${s.name} saved!`);
    } catch (e) {
      console.error(`✗ Failed ${s.name}:`, e.message);
    }
  }

  console.log("\nAll assets downloaded successfully!");
}

main().catch(console.error);

