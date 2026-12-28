import fs from "fs";
import path from "path";
import { execFileSync } from "child_process";

const HF = "/Users/kumodyadav/.npm/_npx/702923228c2ce1e6/node_modules/.bin/hyperframes";
const ROOT = "/Users/kumodyadav/Desktop/AI Video Editor/FormFit/production";
const OUT_DIR = "/Users/kumodyadav/Desktop/AI Video Editor/FormFit/exercise_gifs";
const TMPL = fs.readFileSync(path.join(ROOT, "index.template.html"), "utf8");

// Exact master table from form_fit_gif_details.md
const EXERCISES = [
  { id: "squats",            duration: 2.6, fps: 20 },
  { id: "pushups",           duration: 2.7, fps: 20 },
  { id: "lunges",            duration: 4.4, fps: 20 },
  { id: "planks",            duration: 2.4, fps: 20 },
  { id: "jumping_jacks",     duration: 1.5, fps: 24 },
  { id: "glute_bridges",     duration: 2.8, fps: 20 },
  { id: "wall_sits",         duration: 2.4, fps: 20 },
  { id: "high_knees",        duration: 1.8, fps: 24 },
  { id: "burpees",           duration: 3.2, fps: 24 },
  { id: "mountain_climbers", duration: 1.8, fps: 24 },
  { id: "side_planks",       duration: 2.4, fps: 20 },
  { id: "pike_pushups",      duration: 2.8, fps: 20 },
  { id: "situps",            duration: 2.8, fps: 20 },
  { id: "leg_raises",        duration: 2.9, fps: 20 },
  { id: "jump_squats",       duration: 2.3, fps: 24 },
];

fs.mkdirSync(OUT_DIR, { recursive: true });

// Optional filter arg: e.g. node render_all.mjs squats pushups
const filter = process.argv.slice(2);
const targets = filter.length ? EXERCISES.filter((e) => filter.includes(e.id)) : EXERCISES;

for (const ex of targets) {
  const html = TMPL
    .replaceAll("__EXERCISE_ID__", ex.id)
    .replaceAll("__DURATION__", String(ex.duration))
    .replaceAll("__FPS__", String(ex.fps));
  fs.writeFileSync(path.join(ROOT, "index.html"), html, "utf8");

  const outFile = path.join(OUT_DIR, `${ex.id}.gif`);
  console.log(`\n=== Rendering ${ex.id}.gif (${ex.duration}s @ ${ex.fps}fps) ===`);
  const t0 = Date.now();
  execFileSync(HF, [
    "render",
    "--format", "gif",
    "--gif-loop", "0",
    "--fps", String(ex.fps),
    "--workers", "1",
    "--quiet",
    "-o", outFile,
  ], { cwd: ROOT, stdio: "inherit" });
  const kb = (fs.statSync(outFile).size / 1024).toFixed(1);
  const dt = ((Date.now() - t0) / 1000).toFixed(1);
  console.log(`  -> DONE ${ex.id}.gif · ${kb} KB (${dt}s)`);
}

console.log(`\nAll ${targets.length} exercises rendered to ${OUT_DIR}`);
