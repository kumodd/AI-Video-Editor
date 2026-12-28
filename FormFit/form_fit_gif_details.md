# FormFit — Exercise Library GIF Production Brief (15 Exercises)

**Document Version:** 1.0  
**Date:** 2026-12-24  
**Target Audience:** Motion Designers, 2D Vector Animators, Creative Production Team  
**Total Deliverables:** **15 looping exercise animations** (5 FREE + 10 PRO)  
**App Integration Targets:** Home Dashboard Exercise Library Cards (`ExerciseLibraryCard`) & Pre-Workout Detail Screen (`ExerciseDetailScreen`) — **100% offline bundled assets** (zero network/CDN loading).

---

## 1. Master Exercise Summary Table (All 15 Exercises)

| # | Output Filename | App Exercise ID | Display Name | Tier | Muscle Group | Tracking Mode | Required Camera Angle | Target Loop Duration |
| :-: | :--- | :--- | :--- | :-: | :--- | :--- | :--- | :-: |
| 1 | `squats.gif` | `squats` | Squats | FREE | Lower Body | `REP_BASED` | Side 90° | `2.60 s` |
| 2 | `pushups.gif` | `pushups` | Push-ups | FREE | Upper Body | `REP_BASED` | Side 90° | `2.70 s` |
| 3 | `lunges.gif` | `lunges` | Lunges | FREE | Lower Body | `REP_BASED` | Oblique 45° | `4.40 s` *(L + R)* |
| 4 | `planks.gif` | `planks` | Planks | FREE | Core | `DURATION_HOLD` | Side 90° | `2.40 s` *(hold)* |
| 5 | `jumping_jacks.gif` | `jumping_jacks` | Jumping Jacks | FREE | Cardio | `JUMPING_JACK` | Front 0° | `1.50 s` |
| 6 | `glute_bridges.gif` | `glute_bridges` | Glute Bridges | PRO | Lower Body | `REP_BASED` | Side 90° | `2.80 s` |
| 7 | `wall_sits.gif` | `wall_sits` | Wall Sits | PRO | Lower Body | `DURATION_HOLD` | Side 90° | `2.40 s` *(hold)* |
| 8 | `high_knees.gif` | `high_knees` | High Knees | PRO | Cardio | `REP_BASED` | Oblique 45° | `1.80 s` *(L + R)* |
| 9 | `burpees.gif` | `burpees` | Burpees | PRO | Full Body | `REP_BASED` | Side 90° | `3.20 s` |
| 10 | `mountain_climbers.gif` | `mountain_climbers` | Mountain Climbers | PRO | Core & Cardio | `REP_BASED` | Side 90° | `1.80 s` *(L + R)* |
| 11 | `side_planks.gif` | `side_planks` | Side Planks | PRO | Core | `DURATION_HOLD` | Front 0° | `2.40 s` *(hold)* |
| 12 | `pike_pushups.gif` | `pike_pushups` | Pike Push-ups | PRO | Upper Body | `REP_BASED` | Side 90° | `2.80 s` |
| 13 | `situps.gif` | `situps` | Sit-ups | PRO | Core | `REP_BASED` | Side 90° | `2.80 s` |
| 14 | `leg_raises.gif` | `leg_raises` | Lying Leg Raises | PRO | Core | `REP_BASED` | Side 90° | `2.90 s` |
| 15 | `jump_squats.gif` | `jump_squats` | Jump Squats | PRO | Lower Body & Cardio | `REP_BASED` | Side 90° | `2.30 s` |

> **Catalog Note:** Exercises #1–#5 are permanent **FREE** core movements. Exercises #6–#8 were the original **PRO** set, and Exercises #9–#15 are the newly added **PRO** movements completing BRD Section 17.1 & Section 18 (`burpees`, `mountain_climbers`, `side_planks`, `pike_pushups`, `situps`, `leg_raises`, `jump_squats`).

---

## 2. Global Art Direction & Brand Style Guide

### Visual Style Direction — Variant 2 (Clean 2D Flat Vector)
- Minimalist, modern **2D flat vector fitness illustration** with crisp geometric shapes and solid fills.
- **No gradients, no painterly brush textures, no photorealism, no heavy shadows, no rounded inner card frames.**
- Designed specifically for **complete beginners** — joint angles (knees, hips, elbows, spine) must read instantly at thumbnail size (`44–88 dp` on Dashboard cards) AND at hero size (`220–280 dp` on Detail screens).

### FormFit Brand Color Palette (from `FormFitTheme.kt`)

| Role | Color Name | Hex Code | Usage Inside Animation |
| :--- | :--- | :--- | :--- |
| **Dark Backdrop (Default GIF)** | Dark Surface | `#141A22` | Solid flat edge-to-edge background matching FormFit Dark Mode cards *(or `#152B3C` slate matte if preferred across the whole set)* |
| **Light Surface (Reference Only)** | Light Surface | `#FFFFFF` | FormFit Light Mode card background *(bonus: deliver transparent source / Animated WebP / Lottie JSON so both Dark & Light modes render cleanly!)* |
| **Primary Accent** | Emerald Pulse | `#22C55E` | Athletic top / shirt and subtle target-muscle pulse on isometric holds |
| **Secondary Accent** | Cyan Guide | `#38BDF8` | Crisp thin horizontal floor line (`3–4 px`), wall line (Wall Sits), and straight body-alignment indicator on hold exercises |
| **Shorts / Leggings** | Dark Slate | `#1E293B` | Fitted athletic shorts (must stay distinct in luminance from `#141A22` backdrop — add a subtle `#293444` rim/edge or use `#283548` so hips never blend into the background!) |
| **Shoes** | Crisp White | `#FFFFFF` | Minimalist flat sneakers (soles anchored strictly on the Cyan floor line) |
| **Hair / Head Accent** | Near Black / Warm Ink | `#0F172A` | Clean dark ponytail or short athletic silhouette (consistent across all 15) |
| **Skin Tone** | Warm Flat Peach / Neutral | *Designer choice — locked* | Single consistent warm flat skin tone across all 15 exercises |
| **UI-Only Pro Badge** | Amber | `#FBBF24` | **Do NOT draw inside the GIF.** The app overlays `FREE` / `PRO` badges in UI. |

### Character Consistency Lock
- **Exact same character** across all 15 animations: identical head-to-body ratio, limb lengths, ponytail/hair silhouette, outfit colors (`#22C55E` top, `#283548` shorts/leggings, `#FFFFFF` sneakers), and stroke/edge crispness.
- **No character drift** between exercises — if placed side by side in a 5×3 grid, all 15 must unmistakably look like the same person filmed with the same camera rig.
- **Near/far limb contrast:** In side-profile (`SIDE_90`) and oblique (`OBLIQUE_45`) views, darken the **background/far-side arm and leg** slightly (e.g., ~15–20% darker solid fill) so overlapping legs/arms never merge into an unreadable silhouette (critical for `Lunges`, `High Knees`, `Mountain Climbers`, `Burpees`).

### Camera & Framing Lock
- **100% static orthographic camera** matching each exercise's exact `Required Camera Angle` column above (`Side 90°`, `Oblique 45°`, or `Front 0°`).
- Beginners subconsciously mirror the demo angle when propping their phone — **never rotate, orbit, zoom, or pan mid-animation**.
- Minimum **10% safe padding** around the character's extreme pose on all 4 edges (especially **top margin** for `Jumping Jacks`, `Jump Squats`, `Burpees`, `Lying Leg Raises`, and **left/right margin** for `Planks`, `Push-ups`, `Side Planks`, `Mountain Climbers`, `Lying Leg Raises`).

---

## 3. Technical Deliverable & Smooth Loop Specifications

| Specification | Required Standard | Why It Matters |
| :--- | :--- | :--- |
| **Canvas Size** | **`512 × 512 px`** (`1:1` square) | Scales crisply on both Dashboard thumbnails and Detail hero preview. |
| **Frame Rate** | **`20–24 FPS`** (`40–50 ms` per frame) | Eliminates choppy 4–8 FPS sprite-sheet jumps. |
| **Easing Curve** | Smooth **ease-in-out** (cubic/sine) on transitions | Feels athletic, natural, and calm for beginners. |
| **Looping Flag** | Infinite loop (`loop=0`), **exact frame match** between last frame and Frame 0 | Zero visible pop/snap when repeating. |
| **File Format (Primary)** | `.gif` (256-color adaptive palette, minimal dithering for clean flat fills) | Universal drop-in compatibility across Android, Web PWA, and previews. |
| **File Format (Preferred Bonus)** | **Animated `.webp`** (lossy/near-lossless, alpha supported) OR **Lottie `.json` / Rive `.riv`** | ~60–80% smaller than GIF, supports transparency for Dark **and** Light themes, crisp vector scaling. |
| **APK Size Budget** | **`≤ 450 KB` per GIF** (`≤ 7 MB` total for all 15 GIFs) | Keeps FormFit offline install size comfortably within `NFR-014` (`≤ 60 MB` including pose models). |

### Two Loop Choreography Templates

1. **Rep-Based Exercises (12 exercises — Smooth Start → Move → Peak → Return → Start):**
   - `Start Hold`: **400–500 ms** completely still in neutral starting posture (lets beginners immediately see where a rep starts).
   - `Phase 1 (Descent / Lift / Drive)`: **600–1,000 ms** smooth ease-in-out into peak position.
   - `Peak / Bottom Hold`: **200–350 ms** clear pause at the target joint angle (highlights the exact depth FormFit counts!).
   - `Phase 2 (Return)`: **600–1,000 ms** smooth ease-in-out back to the exact starting frame.
   - **Alternating Bilateral Rule (`Lunges`, `High Knees`, `Mountain Climbers`):** Animate **1 full Left rep + 1 full Right rep** inside one continuous loop so feet/legs always alternate cleanly back to Start without teleporting.

2. **Isometric Duration Holds (3 exercises: `Planks`, `Wall Sits`, `Side Planks`):**
   - No reps! Keep the figure **locked in the correct static alignment** for a seamless **`2.40 s`** loop.
   - Add a **subtle breathing chest rise/fall** (1–2 px, spine stays rigid!) AND a soft pulsing **Cyan (`#38BDF8`) alignment line** along shoulder–hip–ankle (or a **90° angle arc** at the knee for `Wall Sits`) plus a subtle glowing **Emerald (`#22C55E`)** highlight on the engaged core/quad muscles.
   - This immediately communicates *"hold this posture steady"* instead of moving up and down.

### Strict Anti-AI-Slop & QA Rejection Rules

Any animation failing even one of the following will be rejected during QA:
- ❌ **Zero text, numbers, angle labels, timers, or watermarks** baked into the animation (the app renders localized HUD/labels separately).
- ❌ **Zero inner borders, rounded cards, comic panels, or drop-shadow boxes** — edge-to-edge solid `#141A22` background (or transparent alpha on WebP/Lottie).
- ❌ **Zero camera rotation, front-facing turns, or T-poses** mid-loop.
- ❌ **Zero scale/zoom jumps** between Start, Mid, and End frames (character height in neutral posture must stay identical pixel-for-pixel).
- ❌ **Zero sliding or floating feet/hands** on grounded exercises (planted heels/toes/palms must stay glued to the Cyan `#38BDF8` floor line).
- ❌ **Zero extra, missing, swapped, or rubbery fused limbs** — joints bend only at anatomically correct hinges (shoulder, elbow, hip, knee, ankle).
- ❌ **Zero low-FPS slideshow outputs** (minimum **20 FPS** continuous intermediate frames, never 2-pose or 9-frame sprite sheets).

---

## 4. Individual Exercise Production Specifications

### Part A — FREE Tier (5 Core Exercises)

---

#### 1. Squats (`squats.gif`)
- **App ID:** `squats` | **Tier:** `FREE` | **Muscle Group:** Lower Body | **Mode:** `REP_BASED`
- **Camera Angle:** **Side 90°** (right-facing profile, phone at waist-to-knee height)
- **Beginner Overview:** Lower hips back and down while keeping chest upright, then press through heels to stand back up.
- **Step-by-Step Cues (App Copy):**
  1. Stand tall sideways with feet shoulder-width apart and head-to-ankles framed.
  2. Hinge hips back and bend knees down until thighs reach near parallel.
  3. Keep spine neutral and heels planted flat on the floor.
  4. Press smoothly back up to the exact upright starting posture.
- **Key Pose Checkpoints & FormFit Thresholds:**
  - **Start:** Standing tall, knee angle `~175°` (app counts start `≥ 160°`), arms relaxed or extended forward smoothly as descent begins.
  - **Descent:** Hips hinge back first, knees track straight over toes, torso leans slightly forward while keeping straight back.
  - **Bottom Target:** Thighs near parallel, **hip–knee–ankle angle `≤ 105°`** (aim visual target **`~90°–95°`** for clarity).
  - **Return:** Knees & hips extend together back to exact Start (`~175°`).
- **Loop Timing (`2.60 s` @ 20 FPS = 52 frames):**
  - `0–450 ms`: Standing hold
  - `450–1,350 ms`: Smooth descent (`900 ms`)
  - `1,350–1,650 ms`: Bottom parallel hold (`300 ms`)
  - `1,650–2,500 ms`: Smooth ascent (`850 ms`)
  - `2,500–2,600 ms`: Settled exact Frame 0 match
- **Form Must-Haves & Pitfalls:** Both heels stay glued to the Cyan floor line (never lift onto toes); knees must not cave inward or shoot excessively far past toes; back stays flat (no rounded C-curve spine).
- **Anti-AI-Slop Reference Prompt:**
  > `Clean 2D flat vector fitness animation of a single minimalist athletic figure performing one smooth bodyweight squat in a strictly locked 90-degree right-facing orthographic side profile. Same character proportions across all frames: emerald top (#22C55E), slate shorts (#283548), white sneakers, dark ponytail, solid flat dark background (#141A22), single thin cyan floor line (#38BDF8). Start hold standing upright (knees 175°), smoothly hinge hips back and bend knees to 90° parallel squat with arms reaching forward at chest height and straight neutral spine, brief bottom hold, smoothly return to exact upright start frame. Heels glued flat to floor line in every frame. Zero zoom, zero rotation, zero T-pose, zero borders, zero gradients, zero extra limbs, zero text or watermarks.`

---

#### 2. Push-ups (`pushups.gif`)
- **App ID:** `pushups` | **Tier:** `FREE` | **Muscle Group:** Upper Body | **Mode:** `REP_BASED`
- **Camera Angle:** **Side 90°** (low floor-level view, right-facing profile)
- **Beginner Overview:** Lower chest toward the floor from a high plank by bending elbows, then press firmly back up.
- **Step-by-Step Cues (App Copy):**
  1. Start in a straight high plank with wrists under shoulders and toes planted.
  2. Keep shoulders, hips, and ankles locked in one straight diagonal line.
  3. Bend elbows backward (~45° visually) to lower chest near the floor.
  4. Press smoothly back up to straight-arm high plank.
- **Key Pose Checkpoints & FormFit Thresholds:**
  - **Start (Top Plank):** Straight arm **shoulder–elbow–wrist `≥ 155°`** (`~170°`), straight body line `170°–180°`.
  - **Descent:** Whole body hinges cleanly as a rigid plank from the toes (hips do **not** sag or pike up).
  - **Bottom Target:** Chest hovers just above floor line, **elbow angle `≤ 100°`** (aim visual target **`~85°–90°`**).
  - **Return:** Press steadily to full arm lockout (`~170°`).
- **Loop Timing (`2.70 s` @ 20 FPS = 54 frames):**
  - `0–450 ms`: Top high-plank hold
  - `450–1,400 ms`: Smooth lowering (`950 ms`)
  - `1,400–1,700 ms`: Bottom hover hold (`300 ms`)
  - `1,700–2,600 ms`: Smooth press up (`900 ms`)
  - `2,600–2,700 ms`: Exact Frame 0 match
- **Form Must-Haves & Pitfalls:** Palms and toes stay fixed on the Cyan floor line with zero drifting; neutral neck (gaze slightly ahead of fingers, not craning straight up); zero hip sag or worming wave.
- **Anti-AI-Slop Reference Prompt:**
  > `Clean 2D flat vector fitness animation of a minimalist athletic figure performing one smooth push-up in a strictly locked 90-degree right-facing floor-level side profile. Solid dark background (#141A22), thin cyan floor line (#38BDF8), emerald top (#22C55E), slate shorts (#283548), white sneakers, dark ponytail. Start in straight high plank (elbows 170°), rigid straight shoulder-hip-ankle line, smoothly bend elbows to lower chest near floor (elbow angle 90°), brief bottom hold, press smoothly back up to exact starting plank. Hands and toes stay glued in exact same spots on floor line. Zero hip sag, zero worming, zero camera movement, zero gradients, zero borders, zero text.`

---

#### 3. Lunges (`lunges.gif`)
- **App ID:** `lunges` | **Tier:** `FREE` | **Muscle Group:** Lower Body | **Mode:** `REP_BASED`
- **Camera Angle:** **Oblique 45°** (3/4 front-side angle facing front-right so both legs separate cleanly without hiding behind each other!)
- **Beginner Overview:** Step one foot forward, lower the back knee toward the floor until front knee bends ~90°, then push back to standing and alternate legs.
- **Step-by-Step Cues (App Copy):**
  1. Stand tall facing 45° oblique with space to step forward.
  2. Step **near/right leg** forward and lower hips straight down until front knee reaches ~90° and back knee hovers near floor.
  3. Push through front heel back to tall standing.
  4. Repeat smoothly stepping **far/left leg** forward, then return to start.
- **Key Pose Checkpoints & FormFit Thresholds:**
  - **Start:** Standing upright, both knees **`≥ 160°`** (`~175°`).
  - **Bottom Target (per leg):** Front **hip–knee–ankle `≤ 105°`** (visual target **`~90°`**), rear knee `~90°` hovering ~3–5 cm above floor line, torso upright.
  - **Return:** Both legs return cleanly together at center before alternating.
- **Loop Timing (`4.40 s` @ 20 FPS = 88 frames — 1 Right + 1 Left):**
  - `0–400 ms`: Standing hold
  - `400–1,150 ms`: Step forward & lower Right leg (`750 ms`)
  - `1,150–1,450 ms`: Bottom hold Right (`300 ms`)
  - `1,450–2,150 ms`: Push back to standing (`700 ms`)
  - `2,150–2,450 ms`: Center standing pause (`300 ms`)
  - `2,450–3,200 ms`: Step forward & lower Left leg (`750 ms`)
  - `3,200–3,500 ms`: Bottom hold Left (`300 ms`)
  - `3,500–4,200 ms`: Push back to standing (`700 ms`)
  - `4,200–4,400 ms`: Exact Frame 0 match
- **Form Must-Haves & Pitfalls:** Use 15–20% darker solid tint on the rear/far-side leg so alternating legs stay crystal clear; rear knee must not slam through the floor line; torso stays tall (no forward collapse).
- **Anti-AI-Slop Reference Prompt:**
  > `Clean 2D flat vector fitness animation of a minimalist athletic figure performing alternating forward lunges (one right leg, then one left leg) in a locked 45-degree oblique 3/4 side view facing front-right. Solid dark background (#141A22), thin cyan floor line (#38BDF8), emerald top (#22C55E), slate shorts (#283548), white sneakers, dark ponytail, darker-shaded far leg for crisp depth separation. Start standing tall, step forward and drop back knee near floor until both knees bend 90° with upright torso, brief pause, push back to center standing, then repeat cleanly on opposite leg returning to exact start pose. Zero camera drift, zero leg morphing, zero gradients, zero borders, zero text.`

---

#### 4. Planks (`planks.gif`)
- **App ID:** `planks` | **Tier:** `FREE` | **Muscle Group:** Core | **Mode:** `DURATION_HOLD` *(Isometric)*
- **Camera Angle:** **Side 90°** (low floor-level profile, right-facing)
- **Beginner Overview:** Hold a rigid horizontal body position supported on forearms and toes.
- **Step-by-Step Cues (App Copy):**
  1. Forearms flat on mat with elbows directly underneath shoulders.
  2. Legs straight, balanced firmly on balls of feet/toes.
  3. Straight rigid line from shoulders through hips to ankles (`155°–180°`).
  4. Hold completely steady (do not sag hips or hike glutes).
- **Key Pose Checkpoints & FormFit Thresholds:**
  - **Hold Posture:** **Shoulder–hip–ankle alignment `≥ 155°`** (visual target **`178°–180°`** straight line), body inclination `≤ 25°` from horizontal (`~8°–12°` natural forearm angle).
  - **Motion Cue:** Static isometric hold with a soft pulsing **Cyan `#38BDF8` straight dashed alignment line** drawn from shoulder → hip → ankle + gentle **Emerald `#22C55E` core glow pulse** and subtle 1–2 px ribcage breathing.
- **Loop Timing (`2.40 s` @ 20 FPS = 48 frames — seamless sine pulse):**
  - `0–1,200 ms`: Inhale micro-pulse (soft highlight swells 0 → 100%)
  - `1,200–2,400 ms`: Exhale micro-pulse (soft highlight fades 100% → 0%), exact Frame 0 match
- **Form Must-Haves & Pitfalls:** Forearms and toes glued cleanly to Cyan floor line; zero hip bounce; elbows strictly vertical under shoulders; neutral neck gaze down between forearms.
- **Anti-AI-Slop Reference Prompt:**
  > `Clean 2D flat vector instructional fitness loop of a minimalist athletic figure holding a static forearm plank in a strictly locked 90-degree right-facing floor-level side profile. Solid dark background (#141A22), thin cyan floor line (#38BDF8), emerald top (#22C55E), slate shorts (#283548), white sneakers, dark ponytail. Elbows directly under shoulders, completely straight rigid shoulder-hip-ankle line (180°). Include a subtle glowing cyan dashed alignment line along shoulder-hip-ankle and a gentle pulsing emerald core highlight to signal a timed static hold. Very subtle breathing loop only; hips and limbs never sag or move. Zero text, zero timer numbers, zero borders, zero gradients.`

---

#### 5. Jumping Jacks (`jumping_jacks.gif`)
- **App ID:** `jumping_jacks` | **Tier:** `FREE` | **Muscle Group:** Cardio | **Mode:** `JUMPING_JACK`
- **Camera Angle:** **Front 0°** (directly facing camera — mandatory for lateral spread detection)
- **Beginner Overview:** Jump feet wide while swinging arms overhead, then jump feet together while lowering arms to sides.
- **Step-by-Step Cues (App Copy):**
  1. Start directly facing forward with feet together and arms resting straight at sides.
  2. Jump feet out wider than shoulders while sweeping straight arms overhead until hands nearly meet.
  3. Jump feet smoothly back together while lowering arms back to sides.
- **Key Pose Checkpoints & FormFit Thresholds:**
  - **Closed (Start):** Feet narrow (ankle spread `≤ 1.15×` shoulder width), wrists relaxed below hips.
  - **Open (Peak):** Feet wide (**ankle spread `≥ 1.45×` shoulder width**, aim **`~1.8×`** visually), straight arms high **above head/shoulders** (keep generous 10–12% top headroom!).
  - **Return:** Exact Closed start pose.
- **Loop Timing (`1.50 s` @ 24 FPS = 36 frames):**
  - `0–250 ms`: Closed start hold
  - `250–700 ms`: Smooth arc outward & slight hop (`450 ms`)
  - `700–900 ms`: Open peak hold (`200 ms`)
  - `900–1,350 ms`: Smooth arc inward back to floor (`450 ms`)
  - `1,350–1,500 ms`: Exact Frame 0 match
- **Form Must-Haves & Pitfalls:** Keep wrists and fingertips **fully inside frame** at top (zero clipping!); slight natural vertical body lift (~12–16 px) at mid-air transition, landing softly on the exact same Cyan floor line; strict symmetrical left/right motion.
- **Anti-AI-Slop Reference Prompt:**
  > `Clean 2D flat vector fitness animation of a minimalist athletic figure performing one smooth symmetrical jumping jack in a strictly locked 0-degree front-facing view. Generous 12% top margin so overhead hands never clip. Solid dark background (#141A22), thin cyan floor line (#38BDF8), emerald top (#22C55E), slate shorts (#283548), white sneakers, centered dark hair silhouette. Start standing feet together arms down at sides, smoothly jump feet wide (1.8x shoulder width) while sweeping straight arms overhead, brief open star peak hold, smoothly jump feet back together and arms down to exact starting frame. Zero camera zoom, zero perspective warp, zero extra fingers/limbs, zero borders, zero text.`

---

### Part B — PRO Tier (10 Expanded Exercises)

---

#### 6. Glute Bridges (`glute_bridges.gif`)
- **App ID:** `glute_bridges` | **Tier:** `PRO` *(existing)* | **Muscle Group:** Lower Body | **Mode:** `REP_BASED` *(inverted angle)*
- **Camera Angle:** **Side 90°** (low floor-level profile, head left / feet right or vice versa — lock consistently)
- **Beginner Overview:** Lie on your back with knees bent, drive hips upward into full extension, then lower back down with control.
- **Step-by-Step Cues (App Copy):**
  1. Lie flat on back with knees bent ~90°, feet planted flat on floor, arms resting flat along sides.
  2. Squeeze glutes and lift hips straight up until shoulder, hip, and knee form one straight line.
  3. Hold briefly at the top without hyperextending lower back.
  4. Lower hips smoothly down until lightly resting on the floor line.
- **Key Pose Checkpoints & FormFit Thresholds:**
  - **Start (Floor):** Back and hips resting on Cyan floor line, **shoulder–hip–knee angle `≤ 125°`** (`~115°–120°`).
  - **Top Peak Target:** **Shoulder–hip–knee `≥ 165°`** (aim visual target **`~175°–180°`** straight line).
  - **Return:** Smooth lower back to exact floor start (`≤ 125°`).
- **Loop Timing (`2.80 s` @ 20 FPS = 56 frames):**
  - `0–450 ms`: Supine resting start hold
  - `450–1,350 ms`: Smooth hip drive up (`900 ms`)
  - `1,350–1,750 ms`: Top straight-line hold (`400 ms`)
  - `1,750–2,700 ms`: Smooth controlled lowering (`950 ms`)
  - `2,700–2,800 ms`: Exact Frame 0 match
- **Form Must-Haves & Pitfalls:** Head, upper shoulders, hands, and full shoe soles stay firmly glued to floor line; shins stay near-vertical at top; zero sliding heels.
- **Anti-AI-Slop Reference Prompt:**
  > `Clean 2D flat vector fitness animation of a minimalist athletic figure performing one smooth glute bridge in a strictly locked 90-degree floor-level side profile. Solid dark background (#141A22), thin cyan floor line (#38BDF8), emerald top (#22C55E), slate shorts (#283548), white sneakers, dark ponytail. Start lying flat on back with knees bent and feet flat on floor line (hip angle 115°), smoothly lift hips up until shoulders-hips-knees form a straight diagonal line (178°), brief top squeeze hold, smoothly lower hips flat back down to exact starting frame. Upper shoulders and flat sneakers never slide on floor line. Zero gradients, zero borders, zero text.`

---

#### 7. Wall Sits (`wall_sits.gif`)
- **App ID:** `wall_sits` | **Tier:** `PRO` *(existing)* | **Muscle Group:** Lower Body | **Mode:** `DURATION_HOLD` *(Isometric)*
- **Camera Angle:** **Side 90°** (right-facing profile with vertical wall on left edge)
- **Beginner Overview:** Hold a seated position with back flat against a wall and thighs parallel to the floor (~90° knee bend).
- **Step-by-Step Cues (App Copy):**
  1. Press entire back and shoulders flat against a crisp vertical wall (`#38BDF8` subtle line or `#293444` minimalist wall pillar).
  2. Thighs completely horizontal/parallel to floor, shins vertical over ankles.
  3. Hold knees steady at **~90°** (`75°–115°` counted zone).
- **Key Pose Checkpoints & FormFit Thresholds:**
  - **Hold Posture:** Hip–knee–ankle angle **`90°`** (app active band `75°–115°`), flat back glued flush to vertical wall line, ankles directly below knees, arms relaxed at sides or crossed over chest.
  - **Motion Cue:** Static isometric hold with a crisp thin **Cyan `#38BDF8` 90° right-angle arc** at the knee + soft pulsing **Emerald `#22C55E`** highlight along the front thigh (quads) and gentle 1 px breathing.
- **Loop Timing (`2.40 s` @ 20 FPS = 48 frames — seamless sine pulse):**
  - `0–1,200 ms`: Subtle quad/angle-arc glow swell
  - `1,200–2,400 ms`: Subtle glow fade back to exact Frame 0
- **Form Must-Haves & Pitfalls:** Minimal clean vertical wall edge on left (`6–8 px` matte slate bar or crisp cyan line — never a cluttered room wall!); knees do not pass forward past toes; heels completely flat on floor line.
- **Anti-AI-Slop Reference Prompt:**
  > `Clean 2D flat vector instructional fitness loop of a minimalist athletic figure holding a static 90-degree wall sit in a strictly locked 90-degree right-facing side profile. Solid dark background (#141A22), thin cyan floor line (#38BDF8), minimalist vertical wall bar on left side, emerald top (#22C55E), slate shorts (#283548), white sneakers, dark ponytail. Back completely flat against wall, thighs parallel to floor, shins vertical, exact 90-degree hip-knee-ankle bend, heels flat. Subtle pulsing cyan 90-degree arc at the knee and gentle quad highlight to signal a timed static hold. Zero sliding, zero text, zero numbers, zero borders, zero gradients.`

---

#### 8. High Knees (`high_knees.gif`)
- **App ID:** `high_knees` | **Tier:** `PRO` *(existing)* | **Muscle Group:** Cardio | **Mode:** `REP_BASED`
- **Camera Angle:** **Oblique 45°** (3/4 front-right view so both alternating legs read clearly)
- **Beginner Overview:** Drive alternating knees rapidly up toward hip height while staying tall on the balls of your feet with athletic arm pump.
- **Step-by-Step Cues (App Copy):**
  1. Stand tall facing 45° oblique with shoulders back and elbows bent ~90°.
  2. Drive **right knee** upward until thigh reaches hip level (`hip angle ≤ 105°`) while opposite arm swings forward.
  3. Return right foot cleanly down and immediately drive **left knee** upward with opposite arm swing.
- **Key Pose Checkpoints & FormFit Thresholds:**
  - **Neutral / Transition:** Tall posture, standing hip angle **`≥ 155°`** (`~175°`).
  - **Peak Lift (per leg):** Driven thigh horizontal or slightly higher, **shoulder–hip–knee angle `≤ 105°`** (visual target **`~85°–90°`**), toes slightly pointed/dorsiflexed naturally, opposite leg straight supporting.
- **Loop Timing (`1.80 s` @ 24 FPS = 43 frames — 1 Right + 1 Left crisp athletic cycle):**
  - `0–200 ms`: Tall athletic start stance
  - `200–550 ms`: Drive Right knee up (`350 ms`)
  - `550–700 ms`: Peak Right hold (`150 ms`)
  - `700–1,000 ms`: Return Right foot down (`300 ms`)
  - `1,000–1,350 ms`: Drive Left knee up (`350 ms`)
  - `1,350–1,500 ms`: Peak Left hold (`150 ms`)
  - `1,500–1,800 ms`: Return Left foot down to exact Frame 0 (`300 ms`)
- **Form Must-Haves & Pitfalls:** Torso stays vertical (never lean far back to cheat knee height!); darker tint on far-side leg and arm; rhythmic opposite arm-leg coordination (right knee up = left arm forward).
- **Anti-AI-Slop Reference Prompt:**
  > `Clean 2D flat vector fitness animation of a minimalist athletic figure performing crisp alternating high knees (one right knee lift, one left knee lift) in a locked 45-degree oblique 3/4 view facing front-right. Solid dark background (#141A22), thin cyan floor line (#38BDF8), emerald top (#22C55E), slate shorts (#283548), white sneakers, dark ponytail, darker-shaded far arm/leg for clarity. Tall upright torso, bent elbows pumping opposite to knees, driving each knee straight up to 90° hip height while opposite leg stays straight on the floor line. Smooth continuous loop ending on exact starting frame. Zero camera motion, zero leaning back, zero limb swapping, zero borders, zero text.`

---

#### 9. Burpees (`burpees.gif`)
- **App ID:** `burpees` | **Tier:** `PRO` *(new — BRD 17.1)* | **Muscle Group:** Full Body | **Mode:** `REP_BASED`
- **Camera Angle:** **Side 90°** (right-facing profile, wider zoom with generous horizontal **and** overhead margin!)
- **Beginner Overview:** Drop from standing into a full horizontal plank, jump your feet back in toward your hands, and explode upward into a vertical jump.
- **Step-by-Step Cues (App Copy):**
  1. Stand tall sideways with room to drop back into plank and jump overhead.
  2. Squat down and place both palms firmly on the floor line.
  3. Kick both legs smoothly back into a rigid horizontal high plank (`body angle ≤ 30°`).
  4. Jump both feet back inside toward hands, then stand and spring upward softly into a light overhead jump, landing back at Start.
- **Key Pose Checkpoints & FormFit Thresholds:**
  - **Start:** Standing upright (**body inclination `≥ 70°`**, visual target `~88°–90°`).
  - **Squat-to-Hands:** Hips drop, palms plant firmly on Cyan floor line directly under shoulders.
  - **Bottom Plank Target:** Full rigid horizontal plank, **shoulder–ankle horizontal angle `≤ 30°`** (visual target `~12°–15°`).
  - **Peak Jump:** Full upright extension jumping ~10–12% canvas height off floor line with arms reaching overhead (keep **10%+ top padding**!).
  - **Land & Close:** Soft landing right back to exact Frame 0 standing posture.
- **Loop Timing (`3.20 s` @ 24 FPS = 77 frames):**
  - `0–350 ms`: Standing start hold
  - `350–850 ms`: Drop to squat & plant hands (`500 ms`)
  - `850–1,350 ms`: Kick back to full plank (`500 ms`)
  - `1,350–1,650 ms`: Crisp plank hold (`300 ms`)
  - `1,650–2,150 ms`: Jump feet back under hips (`500 ms`)
  - `2,150–2,650 ms`: Drive up into light overhead jump (`500 ms`)
  - `2,650–3,000 ms`: Soft landing back to floor line (`350 ms`)
  - `3,000–3,200 ms`: Exact Frame 0 match
- **Form Must-Haves & Pitfalls:** Frame width must hold the **entire horizontal plank** with 10% side margins AND height must hold the **full overhead jump** with 10% top margin (plan character scale carefully around ~65–70% of canvas height when standing!); zero push-up chest collapse needed (standard crisp plank burpee); rigid plank back without sagging hips.
- **Anti-AI-Slop Reference Prompt:**
  > `Clean 2D flat vector fitness animation of a minimalist athletic figure performing one smooth complete burpee in a strictly locked 90-degree right-facing side profile with wide framing and generous margins on all sides. Solid dark background (#141A22), thin cyan floor line (#38BDF8), emerald top (#22C55E), slate shorts (#283548), white sneakers, dark ponytail. Start standing tall (centered left-middle so plank fits cleanly), smoothly squat down and plant hands flat on floor, kick feet back into a straight horizontal high plank (body angle 15°), brief crisp plank hold, jump feet forward under hips, explode up into a soft vertical jump with arms overhead, land softly back to exact upright starting pose. Zero frame clipping, zero hip sag, zero morphing limbs, zero gradients, zero borders, zero text.`

---

#### 10. Mountain Climbers (`mountain_climbers.gif`)
- **App ID:** `mountain_climbers` | **Tier:** `PRO` *(new — BRD 17.1)* | **Muscle Group:** Core & Cardio | **Mode:** `REP_BASED`
- **Camera Angle:** **Side 90°** (low floor-level profile, right-facing)
- **Beginner Overview:** From a high plank, briskly drive alternating knees forward toward your chest while keeping shoulders locked over wrists and hips flat.
- **Step-by-Step Cues (App Copy):**
  1. High plank position with straight arms, palms glued under shoulders, body line straight.
  2. Drive **near/right knee** smoothly toward chest (`hip angle ≤ 105°`).
  3. Extend right leg back to plank straight while smoothly driving **far/left knee** forward toward chest.
  4. Return cleanly to straight high plank.
- **Key Pose Checkpoints & FormFit Thresholds:**
  - **Start / Neutral Plank:** Both legs straight behind, **shoulder–hip–knee `≥ 150°`** (`~175°`).
  - **Knee Drive Peak (per leg):** **Shoulder–hip–knee `≤ 105°`** (visual target **`~85°–95°`**), back remains flat (never hiking glutes upward into a pike!).
- **Loop Timing (`1.80 s` @ 24 FPS = 43 frames — 1 Right + 1 Left):**
  - `0–200 ms`: Crisp high-plank hold
  - `200–550 ms`: Drive Right knee forward (`350 ms`)
  - `550–700 ms`: Peak Right knee tuck (`150 ms`)
  - `700–1,000 ms`: Return Right back & begin Left (`300 ms`)
  - `1,000–1,350 ms`: Drive Left knee forward (`350 ms`)
  - `1,350–1,500 ms`: Peak Left knee tuck (`150 ms`)
  - `1,500–1,800 ms`: Return to exact Frame 0 high plank (`300 ms`)
- **Form Must-Haves & Pitfalls:** Palms, wrists, elbows, and shoulders stay **100% locked vertically** with zero bouncing or rocking backward; clear 15–20% darker shade on far-side leg so alternating drives are unmistakably distinct; hips stay low and level.
- **Anti-AI-Slop Reference Prompt:**
  > `Clean 2D flat vector fitness animation of a minimalist athletic figure performing crisp alternating mountain climbers (one right knee drive, one left knee drive) in a strictly locked 90-degree right-facing floor-level side profile. Solid dark background (#141A22), thin cyan floor line (#38BDF8), emerald top (#22C55E), slate shorts (#283548), white sneakers, dark ponytail, darker-shaded far leg for crisp depth separation. Arms locked straight with wrists glued under shoulders on the floor line, hips stay level in straight plank while knees alternate driving forward toward chest (hip angle 90°) and extending back straight. Seamless loop returning to exact starting plank. Zero bouncing hips, zero sliding hands, zero borders, zero text.`

---

#### 11. Side Planks (`side_planks.gif`)
- **App ID:** `side_planks` | **Tier:** `PRO` *(new — BRD 17.1)* | **Muscle Group:** Core | **Mode:** `DURATION_HOLD` *(Isometric)*
- **Camera Angle:** **Front 0°** (low camera facing directly toward the athlete's chest/torso!)
- **Beginner Overview:** Support your body sideways on one forearm and stacked feet while holding a straight oblique line from head through hips to ankles.
- **Step-by-Step Cues (App Copy):**
  1. Lie sideways facing the camera; plant bottom elbow directly beneath shoulder with forearm flat on floor.
  2. Stack feet one cleanly over the other and lift hips off the floor.
  3. Extend top arm straight up toward ceiling (or rest neatly on top hip — straight hand-on-hip is cleaner & easier to track!).
  4. Hold completely straight shoulder–hip–ankle oblique line (`155°–180°`).
- **Key Pose Checkpoints & FormFit Thresholds:**
  - **Hold Posture:** Straight **shoulder–hip–ankle `≥ 155°`** (visual target **`178°–180°`**), body horizontal angle **`≤ 35°`** (`~18°–22°` natural incline from elbow to stacked feet).
  - **Motion Cue:** Static isometric hold with subtle pulsing **Cyan `#38BDF8` dashed straight alignment line** running shoulder → hip → ankle + soft glowing **Emerald `#22C55E` oblique highlight** along the underside waist and gentle 1–2 px breathing.
- **Loop Timing (`2.40 s` @ 20 FPS = 48 frames — seamless sine pulse):**
  - `0–1,200 ms`: Subtle oblique highlight & dashed-line glow swell
  - `1,200–2,400 ms`: Subtle fade back to exact Frame 0
- **Form Must-Haves & Pitfalls:** Athlete faces **directly toward the camera** (torso open flat, never rolled toward the floor); bottom shoulder stays actively pushed tall (not shrugged into ear); zero hip dip toward floor line.
- **Anti-AI-Slop Reference Prompt:**
  > `Clean 2D flat vector instructional fitness loop of a minimalist athletic figure holding a static side plank facing directly toward the camera (0-degree front torso view, low floor-level camera). Solid dark background (#141A22), thin cyan floor line (#38BDF8), emerald top (#22C55E), slate shorts (#283548), white sneakers, dark ponytail. Resting sideways on right forearm with elbow straight under shoulder, feet stacked straight, top hand resting neatly on hip, body forming a perfectly straight diagonal line from head through shoulders, hips, and ankles (180°). Subtle glowing cyan dashed alignment line along shoulder-hip-ankle and gentle pulsing emerald oblique highlight to show a timed static hold. Zero hip sag, zero rotation, zero text, zero borders.`

---

#### 12. Pike Push-ups (`pike_pushups.gif`)
- **App ID:** `pike_pushups` | **Tier:** `PRO` *(new)* | **Muscle Group:** Upper Body | **Mode:** `REP_BASED`
- **Camera Angle:** **Side 90°** (low floor-level profile, right-facing)
- **Beginner Overview:** Press from an inverted V-shape pike position by bending elbows to lower the crown of your head forward and down toward the floor, then press back up.
- **Step-by-Step Cues (App Copy):**
  1. Start in a crisp inverted **V-shape** (hips high, legs straight/nearly straight, hands planted firmly on floor line ahead of shoulders).
  2. Bend elbows smoothly while shifting crown of head slightly forward ahead of fingertips down toward floor line.
  3. Reach elbow angle `≤ 100°` (visual target `~85°–90°`), keeping hips high.
  4. Press firmly back up to straight-arm inverted V.
- **Key Pose Checkpoints & FormFit Thresholds:**
  - **Start:** Inverted V pike, **shoulder–elbow–wrist `≥ 155°`** (`~170°`), hips elevated at ~90°–100° pike peak.
  - **Bottom Target:** Head hovers ~4–6 cm above floor line slightly forward of wrists, **elbow angle `≤ 100°`** (visual target **`~85°–90°`**).
  - **Return:** Exact inverted V Start pose (`~170°`).
- **Loop Timing (`2.80 s` @ 20 FPS = 56 frames):**
  - `0–450 ms`: Inverted V start hold
  - `450–1,400 ms`: Smooth lowering toward tripod (`950 ms`)
  - `1,400–1,750 ms`: Bottom hover hold (`350 ms`)
  - `1,750–2,700 ms`: Smooth vertical press back up (`950 ms`)
  - `2,700–2,800 ms`: Exact Frame 0 match
- **Form Must-Haves & Pitfalls:** Palms and feet stay glued in exact fixed spots on the Cyan floor line; distinguish clearly from a flat Push-up (hips must stay visibly **high** in a sharp inverted V throughout the entire animation!).
- **Anti-AI-Slop Reference Prompt:**
  > `Clean 2D flat vector fitness animation of a minimalist athletic figure performing one smooth pike push-up in a strictly locked 90-degree right-facing floor-level side profile. Solid dark background (#141A22), thin cyan floor line (#38BDF8), emerald top (#22C55E), slate shorts (#283548), white sneakers, dark ponytail. Start in a sharp inverted V-shape with hips raised high, legs straight, arms locked (elbows 170°). Smoothly bend elbows to lower the crown of the head slightly forward just above the floor line (elbow angle 90°) while keeping hips high, brief bottom hold, press smoothly back up to exact inverted V start frame. Palms and feet stay glued on floor line. Zero camera movement, zero flattening into regular push-up, zero borders, zero text.`

---

#### 13. Sit-ups (`situps.gif`)
- **App ID:** `situps` | **Tier:** `PRO` *(new)* | **Muscle Group:** Core | **Mode:** `REP_BASED`
- **Camera Angle:** **Side 90°** (low floor-level profile)
- **Beginner Overview:** Lie on your back with knees bent and feet planted flat, curl your torso smoothly upward toward your knees, then lower back down with control.
- **Step-by-Step Cues (App Copy):**
  1. Start lying flat on back with knees bent, heels/soles glued to floor line, hands crossed gently over chest (keeps shoulders unobscured!).
  2. Curl torso smoothly upward using core until chest nears knees (`hip angle ≤ 70°`).
  3. Hold briefly upright near top without hunching head forward violently.
  4. Uncurl back down slowly shoulder-by-shoulder to flat start.
- **Key Pose Checkpoints & FormFit Thresholds:**
  - **Start (Supine):** Back flat on floor line, knees bent ~90°, **shoulder–hip–knee angle `≥ 115°`** (visual target **`~125°–135°`**).
  - **Peak Target (Top Curl):** Torso upright close to thighs, **shoulder–hip–knee angle `≤ 70°`** (visual target **`~55°–65°`**).
  - **Return:** Smooth controlled lower back to exact Start (`~130°`).
- **Loop Timing (`2.80 s` @ 20 FPS = 56 frames):**
  - `0–450 ms`: Lying flat start hold
  - `450–1,400 ms`: Smooth torso curl up (`950 ms`)
  - `1,400–1,750 ms`: Top seated hold (`350 ms`)
  - `1,750–2,700 ms`: Smooth controlled uncurl down (`950 ms`)
  - `2,700–2,800 ms`: Exact Frame 0 match
- **Form Must-Haves & Pitfalls:** **Do NOT put arms flung behind head** (looks like neck-pulling and visually obscures shoulder landmark) — keep arms cleanly **crossed over chest**; sneakers stay **100% glued flat** to the Cyan floor line (feet never lift off floor!).
- **Anti-AI-Slop Reference Prompt:**
  > `Clean 2D flat vector fitness animation of a minimalist athletic figure performing one smooth sit-up in a strictly locked 90-degree floor-level side profile. Solid dark background (#141A22), thin cyan floor line (#38BDF8), emerald top (#22C55E), slate shorts (#283548), white sneakers, dark ponytail. Start lying flat on back with knees bent, feet planted flat on floor line, arms neatly crossed over chest (hip angle 130°). Smoothly curl torso upward toward knees until chest nears thighs (hip angle 60°), brief top hold, smoothly lower back down flat to exact starting pose. Sneakers stay completely glued to floor line with zero lifting or sliding. Zero neck pulling, zero gradients, zero borders, zero text.`

---

#### 14. Lying Leg Raises (`leg_raises.gif`)
- **App ID:** `leg_raises` | **Tier:** `PRO` *(new)* | **Muscle Group:** Core | **Mode:** `REP_BASED`
- **Camera Angle:** **Side 90°** (low floor-level profile, generous top padding for vertical ankles!)
- **Beginner Overview:** Lie flat on your back with straight legs and raise both legs smoothly toward vertical, then lower slowly just above the floor without arching.
- **Step-by-Step Cues (App Copy):**
  1. Lie flat on back, head & shoulders resting on mat, palms flat on floor beside hips.
  2. Start with straight legs together hovering ~3–5 cm above floor line (`~170°–175°`).
  3. Raise both straight legs smoothly together upward toward vertical (`90°`).
  4. Lower both legs slowly under control back to hover above start.
- **Key Pose Checkpoints & FormFit Thresholds:**
  - **Start (Low Hover):** Straight body, **shoulder–hip–ankle angle `≥ 155°`** (visual target **`~172°–176°`**, heels hovering ~3 cm above floor line).
  - **Top Peak Target:** Both legs nearly perpendicular straight upward, **shoulder–hip–ankle angle `≤ 105°`** (visual target **`~90°–95°`**).
  - **Return:** Smooth slow eccentric lower back to exact Start hover.
- **Loop Timing (`2.90 s` @ 20 FPS = 58 frames):**
  - `0–450 ms`: Supine straight-leg hover hold
  - `450–1,450 ms`: Smooth leg raise to vertical (`1,000 ms`)
  - `1,450–1,800 ms`: Vertical peak hold (`350 ms`)
  - `1,800–2,800 ms`: Slow controlled lower (`1,000 ms`)
  - `2,800–2,900 ms`: Exact Frame 0 match
- **Form Must-Haves & Pitfalls:** Knees stay completely **straight** (soft micro-bend ok, never tucked knees!); lower back stays glued flush to floor line (zero lumbar arch gap); **12%+ top headroom** so raised sneakers never clip top edge.
- **Anti-AI-Slop Reference Prompt:**
  > `Clean 2D flat vector fitness animation of a minimalist athletic figure performing one smooth lying straight-leg raise in a strictly locked 90-degree floor-level side profile with generous top and side margins. Solid dark background (#141A22), thin cyan floor line (#38BDF8), emerald top (#22C55E), slate shorts (#283548), white sneakers, dark ponytail. Start lying completely flat on back with palms beside hips and straight legs hovering just above floor line (hip angle 174°). Smoothly lift both straight legs together to vertical 90 degrees, brief top hold, slowly lower straight legs back down to exact hover start frame. Upper back and hands remain flat on floor line; sneakers never clip top edge. Zero bending knees, zero gradients, zero borders, zero text.`

---

#### 15. Jump Squats (`jump_squats.gif`)
- **App ID:** `jump_squats` | **Tier:** `PRO` *(new)* | **Muscle Group:** Lower Body & Cardio | **Mode:** `REP_BASED`
- **Camera Angle:** **Side 90°** (right-facing profile, generous overhead clearance!)
- **Beginner Overview:** Lower into a parallel squat, explode straight upward into a vertical jump, and absorb the landing softly back to standing.
- **Step-by-Step Cues (App Copy):**
  1. Stand sideways with generous overhead clearance so head never clips at peak jump.
  2. Sink hips back into a deep parallel squat (`knee angle ≤ 105°`) with arms sweeping forward/ready.
  3. Swing arms downward/back-to-up explosively while jumping straight upward (feet clearly clear of floor line!).
  4. Land softly toe-to-heel right back on the floor line with bent knees absorbing impact, settling to standing Start.
- **Key Pose Checkpoints & FormFit Thresholds:**
  - **Start:** Standing tall, knee angle **`≥ 160°`** (`~175°`).
  - **Bottom Squat Target:** Thighs parallel, **hip–knee–ankle `≤ 105°`** (visual target **`~90°–95°`**), spine straight.
  - **Airborne Peak Jump:** Body fully extended straight, sneakers clearly **`10–14%` of canvas height** above Cyan floor line, toes slightly pointed, arms sweeping smoothly back/overhead for athletic balance.
  - **Landing:** Soft cushioned knee bend absorbing landing smoothly back to exact Start (`~175°`).
- **Loop Timing (`2.30 s` @ 24 FPS = 55 frames):**
  - `0–300 ms`: Standing start hold
  - `300–900 ms`: Smooth squat descent (`600 ms`)
  - `900–1,050 ms`: Loaded squat dip (`150 ms`)
  - `1,050–1,400 ms`: Explosive upward jump to apex (`350 ms`)
  - `1,400–1,550 ms`: Airborne apex hang (`150 ms`)
  - `1,550–1,850 ms`: Drop & soft cushioned landing (`300 ms`)
  - `1,850–2,200 ms`: Rise smoothly to standing (`350 ms`)
  - `2,200–2,300 ms`: Exact Frame 0 match
- **Form Must-Haves & Pitfalls:** Keep **generous 15% top headroom** in the standing frame so the jump apex stays well inside canvas; knees stay aligned straight ahead on landing (no buckling); heels glued flat during squat loading phase before takeoff!
- **Anti-AI-Slop Reference Prompt:**
  > `Clean 2D flat vector fitness animation of a minimalist athletic figure performing one smooth explosive jump squat in a strictly locked 90-degree right-facing side profile with generous 15% overhead headroom. Solid dark background (#141A22), thin cyan floor line (#38BDF8), emerald top (#22C55E), slate shorts (#283548), white sneakers, dark ponytail. Start standing tall, smoothly lower into a 90-degree parallel squat with straight spine and heels flat, explode upward into a vertical jump with fully extended straight body clearly airborne above the cyan floor line and toes slightly pointed, land softly absorbing into knees, smoothly return to exact upright starting pose. Zero head clipping at jump apex, zero camera pan/zoom, zero extra limbs, zero borders, zero text.`

---

## 5. Delivery Packaging & Pre-Handoff QA Checklist

### Expected Folder / ZIP Structure
```text
exercise_gifs/
├── squats.gif
├── pushups.gif
├── lunges.gif
├── planks.gif
├── jumping_jacks.gif
├── glute_bridges.gif
├── wall_sits.gif
├── high_knees.gif
├── burpees.gif
├── mountain_climbers.gif
├── side_planks.gif
├── pike_pushups.gif
├── situps.gif
├── leg_raises.gif
└── jump_squats.gif
```

*(Bonus optional folder `exercise_webp/` or `exercise_lottie/` with matching IDs if providing transparent Dark/Light-adaptive exports alongside the dark-matte `.gif` pack.)*

### Pre-Handoff QA Checklist (Verify Every File Before Sending)
- [ ] All **15 filenames** match the exact lowercase App Exercise IDs in Section 1 (`<id>.gif`).
- [ ] Every file is **`512 × 512 px`**, **`20–24 FPS`**, infinite loop (`loop=0`).
- [ ] Every file size is **`≤ 450 KB`** (total pack `≤ 7 MB`).
- [ ] First frame and last frame match seamlessly — **zero pop or jump** on loop restart.
- [ ] Same identical character design, outfit colors (`#22C55E`, `#283548`, `#FFFFFF`), and `#141A22` solid background across **all 15** assets.
- [ ] Each exercise matches its **exact required camera angle** (`Side 90°`, `Oblique 45°`, or `Front 0°`) so users learn the right setup angle for FormFit AI tracking.
- [ ] All 3 **isometric holds** (`planks`, `wall_sits`, `side_planks`) display calm static hold cues + Cyan alignment guide — **not** bouncing reps.
- [ ] All 3 **alternating bilateral** movements (`lunges`, `high_knees`, `mountain_climbers`) include **both Left and Right reps** with darker far-side limb shading.
- [ ] **Zero clipping** of hands, feet, or head in `jumping_jacks`, `jump_squats`, `burpees`, and `leg_raises`.
- [ ] **Zero text, numbers, logos, watermarks, or card borders** anywhere inside the frames.
- [ ] Previewed visually side-by-side in a 5×3 grid against FormFit's `#141A22` dark card surface at both `44 dp` thumbnail scale and `240 dp` detail scale.
