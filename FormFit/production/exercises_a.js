// FormFit Exercises Part A — Side 90° Rep-Based Movements
// squats, pushups, glute_bridges, pike_pushups, situps, leg_raises

window.FFExercises = window.FFExercises || {};

(function () {
  const {
    FLOOR_Y, L, P, deg, lerp, clamp, easeInOutCubic, lerpPt, solveIK, el,
    drawBackdrop, drawShadow, drawCapsule, drawTorsoSide, drawPelvisSide,
    drawSideHead, drawSideLeg, drawSideArm, drawAngleArc, drawJointDots,
    drawDashedLine, drawMuscleGlow, armFromShoulder,
  } = window.FF;

  // Generic hold-move-hold-return depth curve
  function repCurve(t, t0, t1, t2, t3) {
    if (t <= t0) return 0;
    if (t < t1) return easeInOutCubic((t - t0) / (t1 - t0));
    if (t <= t2) return 1;
    if (t < t3) return 1 - easeInOutCubic((t - t2) / (t3 - t2));
    return 0;
  }

  // ------------------------------------------------------------------
  // 1. SQUATS (2.60s @ 20 FPS = 52 frames, Side 90°)
  // ------------------------------------------------------------------
  window.FFExercises.squats = {
    id: "squats", duration: 2.6, fps: 20, label: "Squats", tier: "FREE", angle: "Side 90°", mode: "REP_BASED",
    render(svg, t) {
      const d = repCurve(t, 0.45, 1.35, 1.65, 2.50);
      const dLag = repCurve(Math.max(0, t - 0.065), 0.45, 1.35, 1.65, 2.50);
      const stage = drawBackdrop(svg);

      const ankle = { x: 266, y: FLOOR_Y - L.ankleH };
      const farAnkle = { x: ankle.x - 10, y: ankle.y };

      const shinLean = lerp(2, 15, d);
      const thighPitch = lerp(3, 72, d);
      const torsoLean = lerp(2, 32, d);
      const headPitch = lerp(0, 16, d);
      const armFwd = lerp(6, 86, d);
      const elbowBend = lerp(10, 2, d);

      const knee = { x: ankle.x + Math.sin(deg(shinLean)) * L.shin, y: ankle.y - Math.cos(deg(shinLean)) * L.shin };
      const hip = { x: knee.x - Math.sin(deg(thighPitch)) * L.thigh, y: knee.y - Math.cos(deg(thighPitch)) * L.thigh };
      const shoulder = { x: hip.x + Math.sin(deg(torsoLean)) * L.torso, y: hip.y - Math.cos(deg(torsoLean)) * L.torso };
      const neckBase = { x: shoulder.x + Math.sin(deg(torsoLean)) * 7, y: shoulder.y - Math.cos(deg(torsoLean)) * 7 };
      const head = { x: shoulder.x + Math.sin(deg(headPitch)) * L.neck, y: shoulder.y - Math.cos(deg(headPitch)) * L.neck };

      const nearA = armFromShoulder({ x: shoulder.x + 1, y: shoulder.y + 4 }, armFwd, elbowBend);
      const farA = armFromShoulder({ x: shoulder.x - 5, y: shoulder.y + 2 }, armFwd - 3, elbowBend + 2);

      drawShadow(stage, lerp(272, 246, d), lerp(44, 70, d));
      if (d > 0.06) {
        drawDashedLine(stage, { x: hip.x - 28, y: hip.y - 10 }, { x: shoulder.x - 24, y: shoulder.y - 12 }, P.guide, 0.45 * d, 2.2, "5 6");
      }

      drawSideArm(stage, { x: shoulder.x - 5, y: shoulder.y + 2 }, farA.elbow, farA.wrist, true);
      drawSideLeg(stage, { x: hip.x - 5, y: hip.y - 1 }, { x: knee.x - 9, y: knee.y - 2 }, farAnkle, true);
      drawPelvisSide(stage, hip, shoulder);
      drawTorsoSide(stage, hip, shoulder);
      drawSideHead(stage, neckBase, head, headPitch, lerp(-8, -28, dLag));
      drawSideLeg(stage, hip, knee, ankle, false);

      if (d > 0.08) {
        drawMuscleGlow(stage, { x: hip.x + 3, y: hip.y - 12 }, { x: knee.x + 2, y: knee.y - 13 }, 7, 0.30 * d);
        drawAngleArc(stage, hip, knee, ankle, 30, d >= 0.88 ? P.target : P.guide, 0.92 * d);
      }
      drawSideArm(stage, { x: shoulder.x + 1, y: shoulder.y + 4 }, nearA.elbow, nearA.wrist, false);
    },
  };

  // ------------------------------------------------------------------
  // 2. PUSH-UPS (2.70s @ 20 FPS = 54 frames, Side 90°)
  // ------------------------------------------------------------------
  window.FFExercises.pushups = {
    id: "pushups", duration: 2.7, fps: 20, label: "Push-ups", tier: "FREE", angle: "Side 90°", mode: "REP_BASED",
    render(svg, t) {
      const d = repCurve(t, 0.45, 1.40, 1.70, 2.60);
      const stage = drawBackdrop(svg);

      // Fixed hands & toes glued on floor line (right-facing profile)
      const ankle = { x: 106, y: FLOOR_Y - 22 };
      const wrist = { x: 374, y: FLOOR_Y - 7 };

      // Rigid plank body pivots smoothly from ankle (top ~25° -> bottom ~9.5° so chest hovers right above floor!)
      const bodyDeg = lerp(24.5, 9.5, d);
      const totalBody = L.shin + L.thigh + L.torso; // 290
      const ux = Math.cos(deg(bodyDeg)), uy = -Math.sin(deg(bodyDeg));
      const knee = { x: ankle.x + ux * L.shin, y: ankle.y + uy * L.shin };
      const hip = { x: ankle.x + ux * (L.shin + L.thigh), y: ankle.y + uy * (L.shin + L.thigh) };
      const shoulder = { x: ankle.x + ux * totalBody, y: ankle.y + uy * totalBody };

      // Analytical 2-bone IK keeps palms glued at wrist while elbows bend backward (-x)!
      const elbow = solveIK(shoulder, wrist, L.upperArm, L.forearm, 1);
      const farShoulder = { x: shoulder.x - 5, y: shoulder.y + 3 };
      const farWrist = { x: wrist.x - 5, y: wrist.y };
      const farElbow = solveIK(farShoulder, farWrist, L.upperArm, L.forearm, 1);

      const head = { x: shoulder.x + ux * 35, y: shoulder.y + uy * 35 - 2 };
      const neckBase = { x: shoulder.x + ux * 8, y: shoulder.y + uy * 8 };

      drawShadow(stage, lerp(242, 248, d), lerp(165, 178, d), 0.30);

      // Straight plank alignment guide above back
      drawDashedLine(stage, { x: ankle.x - 6, y: ankle.y - 34 }, { x: shoulder.x - 8, y: shoulder.y - 36 }, d >= 0.88 ? P.target : P.guide, 0.55 + 0.35 * d, 2.5, "7 7");

      drawSideArm(stage, farShoulder, farElbow, farWrist, true);
      drawSideLeg(stage, { x: hip.x, y: hip.y - 3 }, { x: knee.x, y: knee.y - 3 }, { x: ankle.x - 4, y: ankle.y - 2 }, true, 102);
      drawPelvisSide(stage, hip, shoulder);
      drawTorsoSide(stage, hip, shoulder, d * 1.2);
      drawSideLeg(stage, hip, knee, ankle, false, 102);
      drawSideHead(stage, neckBase, head, 90 - bodyDeg - 10, -148);

      // Subtle elbow-bend coach arc
      drawAngleArc(stage, shoulder, elbow, wrist, 24, d >= 0.88 ? P.target : P.guide, 0.35 + 0.60 * d, false);
      drawSideArm(stage, shoulder, elbow, wrist, false);
    },
  };

  // ------------------------------------------------------------------
  // 6. GLUTE BRIDGES (2.80s @ 20 FPS = 56 frames, Side 90°, head left)
  // ------------------------------------------------------------------
  window.FFExercises.glute_bridges = {
    id: "glute_bridges", duration: 2.8, fps: 20, label: "Glute Bridges", tier: "PRO", angle: "Side 90°", mode: "REP_BASED",
    render(svg, t) {
      const d = repCurve(t, 0.45, 1.35, 1.75, 2.70);
      const stage = drawBackdrop(svg);

      // Head & shoulders resting on mat (left), knees bent UP toward ceiling, feet planted flat (right)
      const shoulder = { x: 148, y: FLOOR_Y - 19 };
      const ankle = { x: 374, y: FLOOR_Y - L.ankleH };
      const hipFloor = { x: 254, y: FLOOR_Y - 19 };
      const hipTop = { x: 250, y: 312 };
      const hipTarget = lerpPt(hipFloor, hipTop, d);
      // bendDir = -1 keeps knees pointing cleanly UP toward ceiling!
      const exactKnee = solveIK(hipTarget, ankle, L.thigh, L.shin, -1);

      const head = { x: shoulder.x - 36, y: FLOOR_Y - 24 };
      const neckBase = { x: shoulder.x - 10, y: shoulder.y - 2 };

      // Arms flat along floor beside torso
      const farWrist = { x: shoulder.x + 104, y: FLOOR_Y - 7 };
      const farElbow = lerpPt({ x: shoulder.x - 2, y: FLOOR_Y - 10 }, farWrist, 0.52);
      const nearWrist = { x: shoulder.x + 108, y: FLOOR_Y - 6 };
      const nearElbow = lerpPt({ x: shoulder.x + 4, y: FLOOR_Y - 10 }, nearWrist, 0.52);

      drawShadow(stage, 252, 165, 0.28);

      // Far arm & far leg
      drawSideArm(stage, { x: shoulder.x, y: shoulder.y - 4 }, farElbow, farWrist, true);
      drawSideLeg(stage, { x: hipTarget.x - 4, y: hipTarget.y - 3 }, { x: exactKnee.x - 6, y: exactKnee.y - 3 }, { x: ankle.x - 10, y: ankle.y }, true);

      // Back/torso facing upward (frontSign = -1 because chest points UP toward ceiling!)
      drawPelvisSide(stage, hipTarget, shoulder, -1);
      drawTorsoSide(stage, hipTarget, shoulder, 0, -1);
      drawSideHead(stage, neckBase, head, -104, 0, false, true);

      // Near leg
      drawSideLeg(stage, hipTarget, exactKnee, ankle, false);

      // Coach guide: straight shoulder-hip-knee alignment turning emerald at top!
      if (d > 0.05) {
        drawMuscleGlow(stage, { x: hipTarget.x - 14, y: hipTarget.y + 12 }, { x: hipTarget.x + 16, y: hipTarget.y + 10 }, 11, 0.34 * d);
        drawAngleArc(stage, shoulder, hipTarget, exactKnee, 30, d >= 0.88 ? P.target : P.guide, 0.88 * d);
      }
      drawSideArm(stage, { x: shoulder.x + 2, y: shoulder.y + 3 }, nearElbow, nearWrist, false);
    },
  };

  // ------------------------------------------------------------------
  // 12. PIKE PUSH-UPS (2.80s @ 20 FPS = 56 frames, Side 90°)
  // ------------------------------------------------------------------
  window.FFExercises.pike_pushups = {
    id: "pike_pushups", duration: 2.8, fps: 20, label: "Pike Push-ups", tier: "PRO", angle: "Side 90°", mode: "REP_BASED",
    render(svg, t) {
      const d = repCurve(t, 0.45, 1.40, 1.75, 2.70);
      const stage = drawBackdrop(svg);

      // Fixed feet (left) and palms (right) glued on floor line — sharper V-shape so hips stay HIGH!
      // STRICT rigid bone lengths across EVERY frame (torso=108, leg=182, arm=120 — zero stretching!)
      const ankle = { x: 132, y: FLOOR_Y - 29 };
      const wrist = { x: 364, y: FLOOR_Y - 7 };

      // Start: crisp high inverted-V (~150° arms); Bottom: ~86° bent elbows lifted clearly off floor, hips STILL high!
      const shoulder = lerpPt({ x: 318, y: 326 }, { x: 354, y: 352 }, d);
      const elbow = solveIK(shoulder, wrist, L.upperArm, L.forearm, 1);

      // Exact rigid-length inverted V: torso ALWAYS 108px, legs ALWAYS 182px!
      const hip = solveIK(ankle, shoulder, 178, L.torso, -1);
      const knee = solveIK(hip, ankle, L.thigh, L.shin, -1);

      const farSh = { x: shoulder.x - 5, y: shoulder.y + 2 };
      const farWr = { x: wrist.x - 5, y: wrist.y };
      const farEl = solveIK(farSh, farWr, L.upperArm, L.forearm, 1);

      const dx = shoulder.x - hip.x, dy = shoulder.y - hip.y, len = Math.hypot(dx, dy);
      const ux = dx / len, uy = dy / len;
      const head = { x: shoulder.x + ux * 33, y: shoulder.y + uy * 33 };
      const neckBase = { x: shoulder.x + ux * 7, y: shoulder.y + uy * 7 };

      // Dynamic exact shoe collar angle aligned cleanly to shin (ankle -> knee)
      const shinDeg = (Math.atan2(knee.x - ankle.x, -(knee.y - ankle.y)) * 180) / Math.PI;
      const footRot = clamp(shinDeg + 14, 38, 66);

      drawShadow(stage, 250, 165, 0.28);

      // Inverted V dashed guide showing hips stay HIGH
      drawDashedLine(stage, ankle, { x: hip.x, y: hip.y - 16 }, P.guide, 0.45 + 0.35 * d, 2.2, "6 6");
      drawDashedLine(stage, { x: hip.x, y: hip.y - 16 }, shoulder, P.guide, 0.45 + 0.35 * d, 2.2, "6 6");

      drawSideArm(stage, farSh, farEl, farWr, true);
      drawSideLeg(stage, { x: hip.x - 4, y: hip.y - 2 }, { x: knee.x - 6, y: knee.y - 2 }, { x: ankle.x - 6, y: ankle.y }, true, footRot);
      drawPelvisSide(stage, hip, shoulder);
      drawTorsoSide(stage, hip, shoulder);
      drawSideLeg(stage, hip, knee, ankle, false, footRot);
      drawSideHead(stage, neckBase, head, 124, -145);

      drawAngleArc(stage, shoulder, elbow, wrist, 25, d >= 0.88 ? P.target : P.guide, 0.40 + 0.55 * d, false);
      drawSideArm(stage, shoulder, elbow, wrist, false);
    },
  };

  // ------------------------------------------------------------------
  // 13. SIT-UPS (2.80s @ 20 FPS = 56 frames, Side 90°, arms crossed over chest!)
  // ------------------------------------------------------------------
  window.FFExercises.situps = {
    id: "situps", duration: 2.8, fps: 20, label: "Sit-ups", tier: "PRO", angle: "Side 90°", mode: "REP_BASED",
    render(svg, t) {
      const d = repCurve(t, 0.45, 1.40, 1.75, 2.70);
      const stage = drawBackdrop(svg);

      // Fixed hips on mat, knees bent, sneakers 100% glued flat!
      const hip = { x: 244, y: FLOOR_Y - 19 };
      const ankle = { x: 386, y: FLOOR_Y - L.ankleH };
      const knee = solveIK(hip, ankle, L.thigh, L.shin, -1);

      // Torso curls smoothly from supine flat (176° left-horizontal -> 76° upright!)
      const torsoDeg = lerp(176, 78, d); // measured from +x axis CCW: 180=flat left, 90=vertical up
      const shoulder = {
        x: hip.x + Math.cos(deg(torsoDeg)) * L.torso,
        y: hip.y - Math.sin(deg(torsoDeg)) * L.torso,
      };
      const neckBase = {
        x: shoulder.x + Math.cos(deg(torsoDeg)) * 7,
        y: shoulder.y - Math.sin(deg(torsoDeg)) * 7,
      };
      const headDeg = lerp(164, 84, d);
      const head = {
        x: shoulder.x + Math.cos(deg(headDeg)) * L.neck,
        y: shoulder.y - Math.sin(deg(headDeg)) * L.neck,
      };

      // Arms neatly crossed over chest (never behind head!)
      const tx = Math.cos(deg(torsoDeg)), ty = -Math.sin(deg(torsoDeg));
      const fx = -ty, fy = tx; // pointing up/forward from chest
      const nearElbow = { x: shoulder.x - tx * 34 + fx * 18, y: shoulder.y - ty * 34 + fy * 18 };
      const nearWrist = { x: shoulder.x - tx * 16 + fx * 22, y: shoulder.y - ty * 16 + fy * 22 };

      drawShadow(stage, 260, 165, 0.28);

      drawSideLeg(stage, { x: hip.x - 3, y: hip.y - 2 }, { x: knee.x - 6, y: knee.y - 2 }, { x: ankle.x - 10, y: ankle.y }, true);
      drawPelvisSide(stage, hip, shoulder, -1);
      drawTorsoSide(stage, hip, shoulder, 0, -1);
      drawSideLeg(stage, hip, knee, ankle, false);
      drawSideHead(stage, neckBase, head, -(torsoDeg - 90) - 18, 0, false, d < 0.35);

      // Clean crossed-chest arm silhouette (smooth, zero heavy black outlines)
      drawCapsule(stage, { x: shoulder.x, y: shoulder.y + 2 }, nearElbow, 10.2, 7.6, P.skin, null);
      drawCapsule(stage, { x: shoulder.x, y: shoulder.y + 2 }, lerpPt({ x: shoulder.x, y: shoulder.y + 2 }, nearElbow, 0.56), 12, 10.4, P.shirt, null);
      drawCapsule(stage, nearElbow, nearWrist, 7.6, 5.8, P.skin, null);
      el("circle", { cx: nearWrist.x, cy: nearWrist.y, r: 5.8, fill: P.skin }, stage);

      // Core glow & hip curl angle arc
      if (d > 0.06) {
        const core = lerpPt(hip, shoulder, 0.36);
        drawMuscleGlow(stage, { x: core.x - 10, y: core.y - 12 }, { x: core.x + 12, y: core.y - 12 }, 9, 0.34 * d);
        drawAngleArc(stage, shoulder, hip, knee, 30, d >= 0.88 ? P.target : P.guide, 0.88 * d);
      }
    },
  };

  // ------------------------------------------------------------------
  // 14. LYING LEG RAISES (2.90s @ 20 FPS = 58 frames, Side 90°, generous top margin!)
  // ------------------------------------------------------------------
  window.FFExercises.leg_raises = {
    id: "leg_raises", duration: 2.9, fps: 20, label: "Lying Leg Raises", tier: "PRO", angle: "Side 90°", mode: "REP_BASED",
    render(svg, t) {
      const d = repCurve(t, 0.45, 1.45, 1.80, 2.80);
      const stage = drawBackdrop(svg);

      // Head left, flat back glued flush to floor line, palms flat beside hips
      const hip = { x: 248, y: FLOOR_Y - 19 };
      const shoulder = { x: hip.x - L.torso, y: FLOOR_Y - 19 };
      const neckBase = { x: shoulder.x - 8, y: shoulder.y };
      const head = { x: shoulder.x - 36, y: FLOOR_Y - 23 };

      // Straight legs together: clean hover (~8.5° so heels clear FLOOR_Y!) -> vertical 90°!
      const legDeg = lerp(8.5, 89.0, d);
      const lx = Math.cos(deg(legDeg)), ly = -Math.sin(deg(legDeg));
      const knee = { x: hip.x + lx * L.thigh, y: hip.y + ly * L.thigh };
      const ankle = { x: hip.x + lx * (L.thigh + L.shin), y: hip.y + ly * (L.thigh + L.shin) };

      // Exact anatomically perpendicular 90° ankle alignment across the ENTIRE raise:
      //   legDeg=8.5° (flat): toes point UP toward ceiling (-98.5°)!
      //   legDeg=89° (vertical): soles face flat UP toward ceiling, toes point gently toward face (-179°)!
      const footRot = -(90 + legDeg);

      // Palms flat beside hips
      const wrist = { x: hip.x + 4, y: FLOOR_Y - 6 };
      const elbow = lerpPt(shoulder, wrist, 0.52);

      drawShadow(stage, 210, 150, 0.28);

      // Far straight leg
      drawSideLeg(stage, { x: hip.x - 3, y: hip.y - 3 }, { x: knee.x - 5, y: knee.y - 3 }, { x: ankle.x - 6, y: ankle.y - 2 }, true, footRot);
      drawPelvisSide(stage, hip, shoulder, -1);
      drawTorsoSide(stage, hip, shoulder, 0, -1);
      drawSideHead(stage, neckBase, head, -104, 0, false, true);

      // Near straight leg
      drawSideLeg(stage, hip, knee, ankle, false, footRot);

      // Flat stabilizing arm
      drawSideArm(stage, { x: shoulder.x + 2, y: shoulder.y + 3 }, elbow, wrist, false);

      // Coach guide: vertical 90° hip angle arc turning emerald at top!
      if (d > 0.05) {
        const core = lerpPt(hip, shoulder, 0.35);
        drawMuscleGlow(stage, { x: core.x - 16, y: core.y - 12 }, { x: core.x + 14, y: core.y - 12 }, 9, 0.30 * d);
        drawAngleArc(stage, shoulder, hip, knee, 34, d >= 0.88 ? P.target : P.guide, 0.88 * d);
      }
    },
  };
})();
