// FormFit Exercises Part B — Holds, Front/Oblique Views, Cardio & Full-Body
// planks, wall_sits, side_planks, jumping_jacks, lunges, high_knees, mountain_climbers, burpees, jump_squats

window.FFExercises = window.FFExercises || {};

(function () {
  const {
    FLOOR_Y, L, P, deg, lerp, clamp, easeInOutCubic, easeOutCubic, easeInCubic,
    lerpPt, solveIK, el, drawBackdrop, drawShadow, drawCapsule, drawTorsoSide,
    drawPelvisSide, drawSideHead, drawFrontHead, drawSideLeg, drawSideArm,
    drawFrontSneaker, drawAngleArc, drawJointDots, drawDashedLine, drawMuscleGlow,
    armFromShoulder,
  } = window.FF;

  // Front-facing symmetrical torso polygon (shared by jumping_jacks & side_planks)
  function drawFrontTorso(parent, hip, shoulder, tiltDeg = 0, wTop = 27, wBot = 20) {
    const g = el("g", { transform: `translate(${hip.x.toFixed(1)} ${hip.y.toFixed(1)}) rotate(${tiltDeg.toFixed(1)})` }, parent);
    const h = Math.hypot(shoulder.x - hip.x, shoulder.y - hip.y);
    const pelvisD = `M ${-wBot - 2} 8 L ${wBot + 2} 8 L ${wBot + 4} -14 L ${-wBot - 4} -14 Z`;
    el("path", { d: pelvisD, fill: P.shorts }, g);

    const torsoD =
      `M ${-wBot} -10 ` +
      `Q ${-wBot - 2} ${-h * 0.52} ${-wTop} ${-h + 2} ` +
      `Q 0 ${-h - 10} ${wTop} ${-h + 2} ` +
      `Q ${wBot + 2} ${-h * 0.52} ${wBot} -10 ` +
      `Q 0 -5 ${-wBot} -10 Z`;
    el("path", { d: torsoD, fill: P.shirt }, g);
    el("line", { x1: -wBot, y1: -10, x2: wBot, y2: -10, stroke: P.shirtHem, "stroke-width": 1.8, "stroke-linecap": "round", opacity: 0.62 }, g);
  }

  // Smooth front-view arm helper
  function drawFrontArm(parent, sh, elPt, wr, isFar = false) {
    drawCapsule(parent, sh, elPt, 10.0, 7.4, isFar ? P.skinFar : P.skin, null);
    drawCapsule(parent, elPt, wr, 7.4, 5.5, isFar ? P.skinFar : P.skin, null);
    drawCapsule(parent, sh, lerpPt(sh, elPt, 0.54), 11.8, 10.2, isFar ? P.shirtFar : P.shirt, null);
    el("circle", { cx: wr.x, cy: wr.y, r: 6.0, fill: isFar ? P.skinFar : P.skin }, parent);
  }

  // Smooth front-view leg helper (clean skin into minimalist sneaker, zero lumpy sock bulb!)
  function drawFrontLeg(parent, hip, knee, ankle, isFar = false) {
    drawCapsule(parent, knee, ankle, 11.4, 7.3, isFar ? P.skinFar : P.skin, null);
    drawCapsule(parent, hip, knee, 16, 11.8, isFar ? P.skinFar : P.skin, null);
    drawCapsule(parent, hip, lerpPt(hip, knee, 0.62), 17, 13.8, isFar ? P.shortsFar : P.shorts, null);
    drawFrontSneaker(parent, ankle, isFar);
  }

  // ------------------------------------------------------------------
  // 4. PLANKS (2.40s @ 20 FPS = 48 frames, Side 90°, ISOMETRIC HOLD)
  // ------------------------------------------------------------------
  window.FFExercises.planks = {
    id: "planks", duration: 2.4, fps: 20, label: "Planks", tier: "FREE", angle: "Side 90°", mode: "DURATION_HOLD",
    render(svg, t) {
      const phase = (t / 2.4) * Math.PI * 2;
      const pulse = (1 - Math.cos(phase)) / 2;
      const breath = pulse * 1.8;
      const stage = drawBackdrop(svg);

      const ankle = { x: 104, y: FLOOR_Y - 22 };
      const shoulder = { x: 384, y: 356 };
      const total = L.shin + L.thigh + L.torso; // 290
      const knee = lerpPt(ankle, shoulder, L.shin / total);
      const hip = lerpPt(ankle, shoulder, (L.shin + L.thigh) / total);

      const elbow = { x: shoulder.x, y: FLOOR_Y - 8 };
      const wrist = { x: elbow.x + 56, y: FLOOR_Y - 6 };
      const dx = shoulder.x - ankle.x, dy = shoulder.y - ankle.y, len = Math.hypot(dx, dy);
      const ux = dx / len, uy = dy / len;
      const head = { x: shoulder.x + ux * 35, y: shoulder.y + uy * 35 - 3 };
      const neckBase = { x: shoulder.x + ux * 8, y: shoulder.y + uy * 8 };

      drawShadow(stage, 256, 176, 0.30);

      // Far arm & leg
      drawSideArm(stage, { x: shoulder.x - 5, y: shoulder.y + 3 }, { x: elbow.x - 6, y: elbow.y }, { x: wrist.x - 5, y: wrist.y }, true);
      drawSideLeg(stage, { x: hip.x, y: hip.y - 3 }, { x: knee.x, y: knee.y - 3 }, { x: ankle.x - 3, y: ankle.y - 2 }, true, 102);

      // Core isometric glow pulse
      const gx = lerp(hip.x, shoulder.x, 0.35), gy = lerp(hip.y, shoulder.y, 0.35) + 12;
      el("ellipse", {
        cx: gx, cy: gy, rx: 46, ry: 18, fill: P.target, opacity: (0.14 + 0.24 * pulse).toFixed(2),
        transform: `rotate(-12 ${gx.toFixed(1)} ${gy.toFixed(1)})`,
      }, stage);

      drawPelvisSide(stage, hip, shoulder);
      drawTorsoSide(stage, hip, shoulder, breath);
      drawSideLeg(stage, hip, knee, ankle, false, 102);
      drawSideHead(stage, neckBase, head, 78, -148);
      drawSideArm(stage, shoulder, elbow, wrist, false);

      // Alignment guide cleanly ABOVE back/head (zero ponytail overlap!)
      const gA = { x: ankle.x - 2, y: ankle.y - 50 };
      const gH = { x: hip.x - 2, y: hip.y - 50 };
      const gS = { x: shoulder.x - 8, y: shoulder.y - 52 };
      drawDashedLine(stage, gA, gS, P.guide, 0.45 + 0.50 * pulse, 2.8, "7 7");
      drawJointDots(stage, [gA, gH, gS], P.guide, 0.55 + 0.45 * pulse);
    },
  };

  // ------------------------------------------------------------------
  // 7. WALL SITS (2.40s @ 20 FPS = 48 frames, Side 90°, ISOMETRIC HOLD)
  // ------------------------------------------------------------------
  window.FFExercises.wall_sits = {
    id: "wall_sits", duration: 2.4, fps: 20, label: "Wall Sits", tier: "PRO", angle: "Side 90°", mode: "DURATION_HOLD",
    render(svg, t) {
      const phase = (t / 2.4) * Math.PI * 2;
      const pulse = (1 - Math.cos(phase)) / 2;
      const breath = pulse * 1.4;
      const stage = drawBackdrop(svg);

      // Minimalist crisp vertical wall bar on left side
      const wallX = 166;
      el("rect", { x: wallX - 18, y: 84, width: 18, height: FLOOR_Y - 84, fill: P.wall, rx: 3 }, stage);
      el("line", { x1: wallX, y1: 84, x2: wallX, y2: FLOOR_Y, stroke: P.wallEdge, "stroke-width": 3.5, "stroke-linecap": "round" }, stage);

      // Flat back flush against vertical wall, exact 90° hip-knee-ankle bend!
      const hip = { x: wallX + 19, y: FLOOR_Y - L.ankleH - L.shin }; // 330
      const knee = { x: hip.x + L.thigh, y: hip.y };                  // exact horizontal thigh!
      const ankle = { x: knee.x, y: FLOOR_Y - L.ankleH };             // exact vertical shin!
      const shoulder = { x: hip.x, y: hip.y - L.torso };              // flat vertical back!
      const head = { x: shoulder.x + 2, y: shoulder.y - L.neck };
      const neckBase = { x: shoulder.x, y: shoulder.y - 8 };

      // Arms relaxed neatly resting slightly forward at waist/thigh
      const elbow = { x: shoulder.x + 8, y: shoulder.y + 56 };
      const wrist = { x: elbow.x + 32, y: elbow.y + 38 };

      drawShadow(stage, 260, 56, 0.28);

      drawSideLeg(stage, { x: hip.x - 4, y: hip.y - 2 }, { x: knee.x - 6, y: knee.y - 2 }, { x: ankle.x - 9, y: ankle.y }, true);
      drawPelvisSide(stage, hip, shoulder);
      drawTorsoSide(stage, hip, shoulder, breath);
      drawSideHead(stage, neckBase, head, 0, -6);

      // Engaged quad glow along top of horizontal thigh
      drawMuscleGlow(stage, { x: hip.x + 12, y: hip.y - 14 }, { x: knee.x - 6, y: knee.y - 14 }, 10, 0.16 + 0.24 * pulse);

      drawSideLeg(stage, hip, knee, ankle, false);
      drawSideArm(stage, { x: shoulder.x + 2, y: shoulder.y + 6 }, elbow, wrist, false);

      // Crisp pulsing Cyan 90° right-angle square at knee!
      const sq = 22;
      el("path", {
        d: `M ${(knee.x - sq).toFixed(1)} ${knee.y.toFixed(1)} L ${(knee.x - sq).toFixed(1)} ${(knee.y + sq).toFixed(1)} L ${knee.x.toFixed(1)} ${(knee.y + sq).toFixed(1)}`,
        fill: "none", stroke: P.guide, "stroke-width": 3, "stroke-linejoin": "round", opacity: (0.48 + 0.48 * pulse).toFixed(2),
      }, stage);
      drawJointDots(stage, [hip, knee, ankle], P.guide, 0.55 + 0.45 * pulse);
    },
  };

  // ------------------------------------------------------------------
  // 11. SIDE PLANKS (2.40s @ 20 FPS = 48 frames, Front 0°, ISOMETRIC HOLD)
  //     TRUE Front-Facing Torso View: wide chest + U-neck collar, foreshortened
  //     camera-facing forearm, stacked front-facing legs/toes, hand cleanly on hip.
  // ------------------------------------------------------------------
  window.FFExercises.side_planks = {
    id: "side_planks", duration: 2.4, fps: 20, label: "Side Planks", tier: "PRO", angle: "Front 0°", mode: "DURATION_HOLD",
    render(svg, t) {
      const phase = (t / 2.4) * Math.PI * 2;
      const pulse = (1 - Math.cos(phase)) / 2;
      const breath = pulse * 1.4;
      const stage = drawBackdrop(svg);

      // Exact rigid Front-0° side plank geometry (matched to jumping_jacks & planks proportions)
      // bodyTiltDeg = -16.0° gives crisp 50px open air gap under hips AND exact 73px upper-arm height matching planks.gif!
      const bodyTiltDeg = -16.0;
      const ux = Math.cos(deg(bodyTiltDeg)), uy = Math.sin(deg(bodyTiltDeg));
      const nx = uy, ny = -ux; // perpendicular UP normal (points up-left from spine)

      // Compute exact foot center so bottom shoe's lowest outer corner rests FLUSH on floor line (y = FLOOR_Y - 1.5)!
      const legHalf = 11.2;
      const bFootY = FLOOR_Y - 1.5 - (-12 * uy + 9.5 * ux); // exact flush contact!
      const bFoot = { x: 98, y: bFootY };
      const foot = { x: bFoot.x + nx * (legHalf - 1.0), y: bFoot.y + ny * (legHalf - 1.0) };
      const knee = { x: foot.x + ux * L.shin, y: foot.y + uy * L.shin };
      const hip = { x: foot.x + ux * (L.shin + L.thigh), y: foot.y + uy * (L.shin + L.thigh) };
      const sh = { x: foot.x + ux * (L.shin + L.thigh + L.torso), y: foot.y + uy * (L.shin + L.thigh + L.torso) };
      const frontRot = 90 + bodyTiltDeg; // +74.0° rotates upright front torso cleanly onto oblique line

      // Supporting bottom shoulder strictly above elbow on the cyan floor line
      const bSh = { x: sh.x - nx * 23.5, y: sh.y - ny * 23.5 };
      const elbow = { x: bSh.x, y: FLOOR_Y - 7.5 };

      // 1. Contact shadows ONLY under the two real floor contacts (stacked feet + supporting elbow)
      //    Leaves the crisp open triangle of dark air under the lifted hips completely clean!
      el("ellipse", { cx: (bFoot.x + 1).toFixed(1), cy: FLOOR_Y + 4, rx: 22, ry: 4.5, fill: "#000000", opacity: 0.34 }, stage);
      el("ellipse", { cx: elbow.x.toFixed(1), cy: FLOOR_Y + 4, rx: 22, ry: 4.5, fill: "#000000", opacity: 0.34 }, stage);

      // 2. Supporting bottom arm straight vertical; forearm FORESHORTENED straight toward camera!
      //    (Zero horizontal plank stick pointing right — unmistakably distinct from planks.gif!)
      drawCapsule(stage, bSh, elbow, 10.6, 8.0, P.skin, null);
      drawCapsule(stage, bSh, lerpPt(bSh, elbow, 0.46), 12.6, 11.2, P.shirt, null);
      // Foreshortened palm/forearm pad resting flush on the cyan floor line facing the viewer
      el("ellipse", { cx: elbow.x.toFixed(1), cy: (FLOOR_Y - 6.0).toFixed(1), rx: 11.4, ry: 7.0, fill: P.skinFar }, stage);
      el("ellipse", { cx: (elbow.x - 0.8).toFixed(1), cy: (FLOOR_Y - 5.2).toFixed(1), rx: 9.6, ry: 5.4, fill: P.skin }, stage);
      el("ellipse", { cx: elbow.x.toFixed(1), cy: (FLOOR_Y - 1.6).toFixed(1), rx: 8.6, ry: 2.5, fill: P.skinFar, opacity: 0.85 }, stage);

      // 3. Pulsing underside oblique highlight hugging cleanly BELOW the lifted waist edge
      const oblA = { x: hip.x + ux * 10 - nx * 24.5, y: hip.y + uy * 10 - ny * 24.5 };
      const oblB = { x: sh.x - ux * 16 - nx * 28.5, y: sh.y - uy * 16 - ny * 28.5 };
      el("line", {
        x1: oblA.x.toFixed(1), y1: oblA.y.toFixed(1),
        x2: oblB.x.toFixed(1), y2: oblB.y.toFixed(1),
        stroke: P.shirtHem, "stroke-width": 5.2, "stroke-linecap": "round",
        opacity: (0.14 + 0.46 * pulse).toFixed(2),
      }, stage);

      // 4. Stacked front-facing legs (two distinct parallel thighs & calves facing straight at camera!)
      const bHip = { x: hip.x - nx * legHalf, y: hip.y - ny * legHalf };
      const bKnee = { x: knee.x - nx * (legHalf - 0.5), y: knee.y - ny * (legHalf - 0.5) };

      const tHip = { x: hip.x + nx * legHalf, y: hip.y + ny * legHalf };
      const tKnee = { x: knee.x + nx * (legHalf - 0.5), y: knee.y + ny * (legHalf - 0.5) };
      const tFoot = { x: foot.x + nx * (legHalf - 1.0), y: foot.y + ny * (legHalf - 1.0) };

      // Bottom leg (slightly darker floor-side tint)
      drawCapsule(stage, bKnee, bFoot, 11.0, 7.6, P.skinFar, null);
      drawCapsule(stage, bHip, bKnee, 14.8, 11.2, P.skinFar, null);
      drawCapsule(stage, bHip, lerpPt(bHip, bKnee, 0.62), 15.6, 13.0, P.shortsFar, null);

      // Top leg (bright foreground tint)
      drawCapsule(stage, tKnee, tFoot, 11.2, 7.8, P.skin, null);
      drawCapsule(stage, tHip, tKnee, 15.2, 11.4, P.skin, null);
      drawCapsule(stage, tHip, lerpPt(tHip, tKnee, 0.62), 16.0, 13.4, P.shorts, null);

      // Subtle vertical divider seam between stacked thighs/shorts
      const seamEnd = lerpPt(hip, knee, 0.62);
      el("line", {
        x1: hip.x.toFixed(1), y1: hip.y.toFixed(1),
        x2: seamEnd.x.toFixed(1), y2: seamEnd.y.toFixed(1),
        stroke: P.bg, "stroke-width": 1.8, "stroke-linecap": "round", opacity: 0.68,
      }, stage);

      // Front-facing stacked sneakers (rounded toe-boxes pointing STRAIGHT AT CAMERA, soles facing LEFT!)
      const drawCameraFacingShoe = (pt, isFar) => {
        const g = el("g", { transform: `translate(${pt.x.toFixed(1)} ${pt.y.toFixed(1)}) rotate(${bodyTiltDeg})` }, stage);
        el("rect", { x: -12, y: -9.5, width: 17, height: 19, rx: 7.5, fill: isFar ? P.shoeFar : P.shoe }, g);
        el("rect", { x: -12, y: -9.5, width: 5.2, height: 19, rx: 2.5, fill: isFar ? P.shoeSoleFar : P.shoeSole }, g);
        el("ellipse", { cx: -1.5, cy: 0, rx: 3.3, ry: 5.0, fill: isFar ? "#94A3B8" : "#CBD5E1", opacity: 0.32 }, g);
      };
      drawCameraFacingShoe(bFoot, true);
      drawCameraFacingShoe(tFoot, false);

      // 5. WIDE FRONT-FACING PELVIS & TORSO (exact jumping_jacks proportions: wTop=27, wBot=20.5!)
      const wTop = 27.0, wBot = 20.5 + breath * 0.4;
      const g = el("g", { transform: `translate(${hip.x.toFixed(1)} ${hip.y.toFixed(1)}) rotate(${frontRot.toFixed(1)})` }, stage);
      const h = L.torso;

      // Smooth rounded front shorts pelvis block (matches stacked leg outer width cleanly — no step notch!)
      const pelvisD =
        `M ${-wBot - 4.2} -14 ` +
        `Q ${-wBot - 5.8} 0 ${-wBot - 5.5} 10 ` +
        `L ${wBot + 5.5} 10 ` +
        `Q ${wBot + 5.8} 0 ${wBot + 4.2} -14 Z`;
      el("path", { d: pelvisD, fill: P.shorts }, g);
      el("line", { x1: 0, y1: -3, x2: 0, y2: 10, stroke: P.bg, "stroke-width": 1.8, opacity: 0.62 }, g);
      el("line", { x1: -wBot - 3.0, y1: -11, x2: wBot + 3.0, y2: -11, stroke: P.shortsRim, "stroke-width": 2.0, opacity: 0.60 }, g);

      // Wide front emerald athletic shirt with smooth rounded shoulder curves
      const torsoD =
        `M ${-wBot} -10 ` +
        `Q ${-wBot - 1.5} ${-h * 0.50} ${-wTop} ${-h + 4} ` +
        `C ${-wTop} ${-h - 10} ${wTop} ${-h - 10} ${wTop} ${-h + 4} ` +
        `Q ${wBot + 1.5} ${-h * 0.50} ${wBot} -10 ` +
        `Q 0 -6 ${-wBot} -10 Z`;
      el("path", { d: torsoD, fill: P.shirt }, g);
      el("line", { x1: -wBot, y1: -10, x2: wBot, y2: -10, stroke: P.shirtHem, "stroke-width": 2.0, "stroke-linecap": "round", opacity: 0.68 }, g);

      // Crisp FRONT U-neck collar scoop (unmistakably reads as front chest facing camera!)
      el("path", { d: `M -10.5 ${-h - 4} Q 0 ${-h + 13} 10.5 ${-h - 4} Z`, fill: P.skin }, g);
      el("path", { d: `M -10.5 ${-h - 4} Q 0 ${-h + 13} 10.5 ${-h - 4}`, fill: "none", stroke: P.shirtFar, "stroke-width": 1.6, "stroke-linecap": "round", opacity: 0.45 }, g);

      // 6. Symmetrical Front-Facing Head (aligned along spine axis facing camera)
      const head = { x: sh.x + ux * 35, y: sh.y + uy * 35 };
      const neckBase = { x: sh.x + ux * 9, y: sh.y + uy * 9 };
      drawFrontHead(stage, neckBase, head, frontRot);

      // 7. Top arm resting cleanly on top hip (elbow lifted sharply UP with clear triangle opening!)
      const tSh = { x: sh.x + nx * 22.5, y: sh.y + ny * 22.5 };
      const tWr = { x: hip.x + nx * 20.5, y: hip.y + ny * 20.5 };
      const tEl = solveIK(tSh, tWr, L.upperArm, L.forearm, 1);
      drawCapsule(stage, tSh, tEl, 10.2, 7.6, P.skin, null);
      drawCapsule(stage, tEl, tWr, 7.6, 5.6, P.skin, null);
      drawCapsule(stage, tSh, lerpPt(tSh, tEl, 0.48), 12.2, 10.6, P.shirt, null);
      el("circle", { cx: tWr.x.toFixed(1), cy: tWr.y.toFixed(1), r: 6.2, fill: P.skin }, stage);

      // 8. Pulsing Cyan straight alignment dashed line cleanly parallel above entire body + elbow
      const guideOff = 70;
      const gF = { x: foot.x + nx * guideOff, y: foot.y + ny * guideOff };
      const gH = { x: hip.x + nx * guideOff, y: hip.y + ny * guideOff };
      const gS = { x: sh.x + nx * guideOff, y: sh.y + ny * guideOff };
      drawDashedLine(stage, gF, gS, P.guide, 0.48 + 0.48 * pulse, 2.8, "7 7");
      drawJointDots(stage, [gF, gH, gS], P.guide, 0.56 + 0.42 * pulse);
    },
  };

  // ------------------------------------------------------------------
  // 5. JUMPING JACKS (1.50s @ 24 FPS = 36 frames, Front 0°, >=12% top headroom!)
  // ------------------------------------------------------------------
  window.FFExercises.jumping_jacks = {
    id: "jumping_jacks", duration: 1.5, fps: 24, label: "Jumping Jacks", tier: "FREE", angle: "Front 0°", mode: "JUMPING_JACK",
    render(svg, t) {
      let o = 0; // openness 0 (closed) -> 1 (open star)
      if (t <= 0.25) o = 0;
      else if (t < 0.70) o = easeInOutCubic((t - 0.25) / 0.45);
      else if (t <= 0.90) o = 1;
      else if (t < 1.35) o = 1 - easeInOutCubic((t - 0.90) / 0.45);
      else o = 0;

      // Slight athletic hop lift mid-transition
      const hop = Math.sin(o * Math.PI) * 14;
      const scale = 0.84; // ensures hands overhead stay well inside 12%+ top headroom!
      const stage = drawBackdrop(svg);
      const cx = 256;
      const ankleY = FLOOR_Y - 18 - hop;

      const g = el("g", { transform: `translate(${cx} ${FLOOR_Y}) scale(${scale}) translate(${-cx} ${-FLOOR_Y})` }, stage);

      const hipY = ankleY - (L.shin + L.thigh) + o * 8;
      const shY = hipY - L.torso;
      const head = { x: cx, y: shY - L.neck - 2 };
      const neckBase = { x: cx, y: shY - 8 };

      // Symmetrical legs spreading wide (1.8x shoulder width!)
      const footSpread = lerp(18, 66, o);
      const hipSpread = 15;
      const lHip = { x: cx - hipSpread, y: hipY };
      const rHip = { x: cx + hipSpread, y: hipY };
      const lAnk = { x: cx - footSpread, y: ankleY };
      const rAnk = { x: cx + footSpread, y: ankleY };
      const lKnee = lerpPt(lHip, lAnk, 0.50);
      const rKnee = lerpPt(rHip, rAnk, 0.50);

      // Symmetrical arms sweeping from sides (15° down) up overhead (160°)
      const armDeg = lerp(14, 152, o); // 0=straight down, 90=horizontal, 180=straight up
      const armLen1 = L.upperArm, armLen2 = L.forearm;
      const makeArm = (sign) => {
        const sh = { x: cx + sign * 24, y: shY + 6 };
        const ex = sh.x + sign * Math.sin(deg(armDeg)) * armLen1;
        const ey = sh.y + Math.cos(deg(armDeg)) * armLen1;
        const foreDeg = armDeg + lerp(6, 12, o);
        const wx = ex + sign * Math.sin(deg(foreDeg)) * armLen2;
        const wy = ey + Math.cos(deg(foreDeg)) * armLen2;
        return { sh, el: { x: ex, y: ey }, wr: { x: wx, y: wy } };
      };
      const lArm = makeArm(-1), rArm = makeArm(1);

      drawShadow(stage, cx, lerp(44, 78, o) * scale, lerp(0.32, 0.16, Math.sin(o * Math.PI)));

      // Coach lateral spread guide line below ankles
      if (o > 0.1) {
        drawDashedLine(g, { x: lAnk.x, y: FLOOR_Y + 20 }, { x: rAnk.x, y: FLOOR_Y + 20 }, o >= 0.85 ? P.target : P.guide, 0.72 * o, 2.5, "6 5");
      }

      drawFrontLeg(g, lHip, lKnee, lAnk, false);
      drawFrontLeg(g, rHip, rKnee, rAnk, false);
      drawFrontTorso(g, { x: cx, y: hipY }, { x: cx, y: shY }, 0);
      drawFrontHead(g, neckBase, head, 0);
      drawFrontArm(g, lArm.sh, lArm.el, lArm.wr, false);
      drawFrontArm(g, rArm.sh, rArm.el, rArm.wr, false);

      // Subtle overhead target dots at peak open star
      if (o > 0.75) {
        drawJointDots(g, [lArm.wr, rArm.wr], P.target, clamp((o - 0.75) / 0.25, 0, 1));
      }
    },
  };

  // ------------------------------------------------------------------
  // 3. LUNGES (4.40s @ 20 FPS = 88 frames, Oblique 45°, 1 Right + 1 Left!)
  //    100% continuous analytical 2-bone IK across EVERY frame — ZERO pops, ZERO stretching!
  // ------------------------------------------------------------------
  window.FFExercises.lunges = {
    id: "lunges", duration: 4.4, fps: 20, label: "Lunges", tier: "FREE", angle: "Oblique 45°", mode: "REP_BASED",
    render(svg, t) {
      // Phase: R leg forward [0.40..2.15], center pause [2.15..2.45], L leg forward [2.45..4.20]
      let active = 0; // +1 right(near) forward, -1 left(far) forward
      let d = 0;
      if (t >= 0.40 && t < 2.15) {
        active = 1;
        if (t < 1.15) d = easeInOutCubic((t - 0.40) / 0.75);
        else if (t <= 1.45) d = 1;
        else d = 1 - easeInOutCubic((t - 1.45) / 0.70);
      } else if (t >= 2.45 && t < 4.20) {
        active = -1;
        if (t < 3.20) d = easeInOutCubic((t - 2.45) / 0.75);
        else if (t <= 3.50) d = 1;
        else d = 1 - easeInOutCubic((t - 3.50) / 0.70);
      }
      const stage = drawBackdrop(svg);

      const cx = 248;
      // Stand: hip.y = 242 (straight 178px legs!); Peak lunge: hip drops smoothly to y = 328 (90°/90° split!)
      const hip = { x: cx, y: lerp(FLOOR_Y - 196, 328, d) };
      const shoulder = { x: hip.x + d * 6, y: hip.y - L.torso };
      const head = { x: shoulder.x + d * 2, y: shoulder.y - L.neck };
      const neckBase = { x: shoulder.x, y: shoulder.y - 7 };

      // Split stance endpoints (both strictly valid inside L.thigh+L.shin=182px!):
      //   Front ankle: x=336, y=420 -> knee=(336, 330), exact 90° bend!
      //   Rear ankle:  x=156, y=416 -> knee=(244, 418), exact 90° bend hovering ~20px above floor!
      const rHip = { x: hip.x + 5, y: hip.y };
      const lHip = { x: hip.x - 5, y: hip.y - 2 };

      const rAnkle = active === 1
        ? { x: lerp(cx + 8, 336, d), y: FLOOR_Y - L.ankleH }
        : active === -1
          ? { x: lerp(cx + 8, 156, d), y: lerp(FLOOR_Y - L.ankleH, FLOOR_Y - 22, d) }
          : { x: cx + 8, y: FLOOR_Y - L.ankleH };

      const lAnkle = active === -1
        ? { x: lerp(cx - 8, 336, d), y: FLOOR_Y - L.ankleH }
        : active === 1
          ? { x: lerp(cx - 8, 156, d), y: lerp(FLOOR_Y - L.ankleH, FLOOR_Y - 22, d) }
          : { x: cx - 8, y: FLOOR_Y - L.ankleH };

      // CONTINUOUS 2-bone IK on EVERY frame (ZERO if/else discontinuity, ZERO bone stretch!)
      // Front leg bendDir=-1 puts knee UP-FORWARD; rear leg bendDir=-1 puts knee DOWN-CENTER!
      const rKnee = solveIK(rHip, rAnkle, L.thigh, L.shin, -1);
      const lKnee = solveIK(lHip, lAnkle, L.thigh, L.shin, -1);

      const rFootRot = active === -1 ? d * 94 : 0;
      const lFootRot = active === 1 ? d * 94 : 0;

      // Balanced natural athletic arms swinging slightly opposite to front leg
      const nearArm = armFromShoulder({ x: shoulder.x + 3, y: shoulder.y + 6 }, active === 1 ? lerp(8, -14, d) : lerp(8, 22, d), lerp(14, 52, d));
      const farArm = armFromShoulder({ x: shoulder.x - 7, y: shoulder.y + 4 }, active === -1 ? lerp(4, -14, d) : lerp(4, 22, d), lerp(14, 52, d));

      drawShadow(stage, cx + d * 2, lerp(44, 102, d), 0.30);

      drawSideArm(stage, { x: shoulder.x - 7, y: shoulder.y + 4 }, farArm.elbow, farArm.wrist, true);
      drawSideLeg(stage, lHip, lKnee, lAnkle, true, lFootRot);
      drawPelvisSide(stage, hip, shoulder);
      drawTorsoSide(stage, hip, shoulder);
      drawSideHead(stage, neckBase, head, lerp(0, 4, d), -10);
      drawSideLeg(stage, rHip, rKnee, rAnkle, false, rFootRot);

      // Front knee angle coach arc turning emerald at exact 90°!
      if (d > 0.1) {
        const fHip = active === 1 ? rHip : lHip;
        const fKnee = active === 1 ? rKnee : lKnee;
        const fAnk = active === 1 ? rAnkle : lAnkle;
        drawAngleArc(stage, fHip, fKnee, fAnk, 28, d >= 0.88 ? P.target : P.guide, 0.90 * d);
      }
      drawSideArm(stage, { x: shoulder.x + 3, y: shoulder.y + 6 }, nearArm.elbow, nearArm.wrist, false);
    },
  };

  // ------------------------------------------------------------------
  // 8. HIGH KNEES (1.80s @ 24 FPS = 43 frames, Oblique 45°, R + L!)
  // ------------------------------------------------------------------
  window.FFExercises.high_knees = {
    id: "high_knees", duration: 1.8, fps: 24, label: "High Knees", tier: "PRO", angle: "Oblique 45°", mode: "REP_BASED",
    render(svg, t) {
      let rLift = 0, lLift = 0;
      if (t >= 0.20 && t < 1.00) {
        if (t < 0.55) rLift = easeInOutCubic((t - 0.20) / 0.35);
        else if (t <= 0.70) rLift = 1;
        else rLift = 1 - easeInOutCubic((t - 0.70) / 0.30);
      } else if (t >= 1.00) {
        if (t < 1.35) lLift = easeInOutCubic((t - 1.00) / 0.35);
        else if (t <= 1.50) lLift = 1;
        else lLift = 1 - easeInOutCubic((t - 1.50) / 0.30);
      }
      const bob = Math.max(rLift, lLift) * 8;
      const stage = drawBackdrop(svg);
      const cx = 252;
      const hip = { x: cx, y: FLOOR_Y - 196 - bob };
      const shoulder = { x: cx + 4, y: hip.y - L.torso };
      const head = { x: shoulder.x + 2, y: shoulder.y - L.neck };
      const neckBase = { x: shoulder.x, y: shoulder.y - 7 };

      // Standing & driven legs
      const rKnee = lerpPt({ x: cx + 10, y: hip.y + L.thigh }, { x: cx + 10 + L.thigh * 0.96, y: hip.y - 4 }, rLift);
      const rAnk = lerpPt({ x: cx + 8, y: FLOOR_Y - L.ankleH }, { x: rKnee.x - 10, y: rKnee.y + L.shin * 0.88 }, rLift);
      const lKnee = lerpPt({ x: cx - 10, y: hip.y + L.thigh }, { x: cx - 10 + L.thigh * 0.96, y: hip.y - 4 }, lLift);
      const lAnk = lerpPt({ x: cx - 12, y: FLOOR_Y - L.ankleH }, { x: lKnee.x - 10, y: lKnee.y + L.shin * 0.88 }, lLift);

      // Opposite arm pump (right knee up => left/far arm forward!)
      const pump = rLift - lLift; // +1 right knee, -1 left knee
      const nearArm = armFromShoulder({ x: shoulder.x + 2, y: shoulder.y + 6 }, lerp(4, -22, (pump + 1) / 2) + 12, 82);
      const farArm = armFromShoulder({ x: shoulder.x - 6, y: shoulder.y + 4 }, lerp(-22, 4, (pump + 1) / 2) + 12, 82);

      drawShadow(stage, cx, 42, 0.28);

      // Hip-height target cue line (only visible while actively driving a knee!)
      if (Math.max(rLift, lLift) > 0.1) {
        drawDashedLine(stage, { x: cx + 22, y: hip.y }, { x: cx + 120, y: hip.y }, Math.max(rLift, lLift) >= 0.85 ? P.target : P.guide, 0.55 * Math.max(rLift, lLift), 2.2, "5 5");
      }

      drawSideArm(stage, { x: shoulder.x - 6, y: shoulder.y + 4 }, farArm.elbow, farArm.wrist, true);
      drawSideLeg(stage, { x: hip.x - 6, y: hip.y - 2 }, lKnee, lAnk, true, lLift * -20);
      drawPelvisSide(stage, hip, shoulder);
      drawTorsoSide(stage, hip, shoulder);
      drawSideHead(stage, neckBase, head, 3, -16 - Math.max(rLift, lLift) * 14);
      drawSideLeg(stage, { x: hip.x + 4, y: hip.y }, rKnee, rAnk, false, rLift * -20);

      if (Math.max(rLift, lLift) > 0.15) {
        const active = rLift >= lLift ? rLift : lLift;
        const aKnee = rLift >= lLift ? rKnee : lKnee;
        drawAngleArc(stage, shoulder, hip, aKnee, 26, active >= 0.85 ? P.target : P.guide, 0.85 * active, false);
      }
      drawSideArm(stage, { x: shoulder.x + 2, y: shoulder.y + 6 }, nearArm.elbow, nearArm.wrist, false);
    },
  };

  // ------------------------------------------------------------------
  // 10. MOUNTAIN CLIMBERS (1.80s @ 24 FPS = 43 frames, Side 90°, R + L!)
  // ------------------------------------------------------------------
  window.FFExercises.mountain_climbers = {
    id: "mountain_climbers", duration: 1.8, fps: 24, label: "Mountain Climbers", tier: "PRO", angle: "Side 90°", mode: "REP_BASED",
    render(svg, t) {
      let rDrive = 0, lDrive = 0;
      if (t >= 0.20 && t < 1.00) {
        if (t < 0.55) rDrive = easeInOutCubic((t - 0.20) / 0.35);
        else if (t <= 0.70) rDrive = 1;
        else rDrive = 1 - easeInOutCubic((t - 0.70) / 0.30);
      } else if (t >= 1.00) {
        if (t < 1.35) lDrive = easeInOutCubic((t - 1.00) / 0.35);
        else if (t <= 1.50) lDrive = 1;
        else lDrive = 1 - easeInOutCubic((t - 1.50) / 0.30);
      }
      const stage = drawBackdrop(svg);

      // High plank locked straight arms with wrists strictly under shoulders!
      const wrist = { x: 374, y: FLOOR_Y - 7 };
      const shoulder = { x: 372, y: wrist.y - (L.upperArm + L.forearm - 6) }; // 317
      const elbow = lerpPt(shoulder, wrist, 0.52);
      const backDeg = 22.5;
      const ux = Math.cos(deg(backDeg)), uy = -Math.sin(deg(backDeg));
      const hip = { x: shoulder.x - ux * L.torso, y: shoulder.y - uy * L.torso };
      const head = { x: shoulder.x + ux * 34, y: shoulder.y + uy * 34 - 2 };
      const neckBase = { x: shoulder.x + ux * 8, y: shoulder.y + uy * 8 };

      const baseAnkle = { x: shoulder.x - ux * (L.torso + L.thigh + L.shin), y: FLOOR_Y - 22 };
      const baseKnee = lerpPt(baseAnkle, hip, L.shin / (L.shin + L.thigh));

      const driveLeg = (u, offY) => {
        const knee = lerpPt(
          { x: baseKnee.x, y: baseKnee.y + offY },
          { x: hip.x + 64, y: hip.y + 42 + offY },
          u
        );
        const ankle = lerpPt(
          { x: baseAnkle.x, y: baseAnkle.y + offY },
          { x: knee.x - 44, y: FLOOR_Y - 26 + offY },
          u
        );
        return { knee, ankle };
      };
      const rLeg = driveLeg(rDrive, 0);
      const lLeg = driveLeg(lDrive, -3);

      drawShadow(stage, 246, 170, 0.30);
      drawDashedLine(stage, { x: baseAnkle.x - 4, y: baseAnkle.y - 46 }, { x: shoulder.x - 8, y: shoulder.y - 46 }, P.guide, 0.55, 2.2, "6 6");

      drawSideArm(stage, { x: shoulder.x - 5, y: shoulder.y + 2 }, { x: elbow.x - 5, y: elbow.y }, { x: wrist.x - 5, y: wrist.y }, true);
      drawSideLeg(stage, { x: hip.x - 3, y: hip.y - 3 }, lLeg.knee, lLeg.ankle, true, 102);
      drawPelvisSide(stage, hip, shoulder);
      drawTorsoSide(stage, hip, shoulder);
      drawSideHead(stage, neckBase, head, 68, -148);
      drawSideLeg(stage, hip, rLeg.knee, rLeg.ankle, false, 102);

      if (Math.max(rDrive, lDrive) > 0.15) {
        const act = Math.max(rDrive, lDrive);
        const ak = rDrive >= lDrive ? rLeg.knee : lLeg.knee;
        drawAngleArc(stage, shoulder, hip, ak, 26, act >= 0.85 ? P.target : P.guide, 0.85 * act, false);
      }
      drawSideArm(stage, shoulder, elbow, wrist, false);
    },
  };

  // ------------------------------------------------------------------
  // 9. BURPEES (3.20s @ 24 FPS = 77 frames, Side 90°, wide framing!)
  // ------------------------------------------------------------------
  window.FFExercises.burpees = {
    id: "burpees", duration: 3.2, fps: 24, label: "Burpees", tier: "PRO", angle: "Side 90°", mode: "REP_BASED",
    render(svg, t) {
      // Smooth keyframe interpolation across full burpee cycle
      // 0.00-0.35 stand, 0.85 squat-hands, 1.35 plank, 1.65 plank hold, 2.15 squat-in, 2.65 jump apex, 3.00 land, 3.20 stand
      const scale = 0.78;
      const stage = drawBackdrop(svg);
      const g = el("g", { transform: `translate(256 ${FLOOR_Y}) scale(${scale}) translate(-256 ${-FLOOR_Y})` }, stage);

      const K = [
        { t: 0.00, ankle: [290, 420], wrist: [300, 326], hip: [290, 238], sh: [290, 130], jump: 0, armUp: 0, isPlank: 0 },
        { t: 0.35, ankle: [290, 420], wrist: [300, 326], hip: [290, 238], sh: [290, 130], jump: 0, armUp: 0, isPlank: 0 },
        { t: 0.85, ankle: [290, 420], wrist: [348, 431], hip: [218, 354], sh: [300, 290], jump: 0, armUp: 0, isPlank: 0 },
        // Straight exact-length high plank (ankle -> hip = 182, hip -> shoulder = 108, angle = 22.5°)!
        { t: 1.35, ankle: [104, 419], wrist: [372, 431], hip: [272, 349], sh: [372, 308], jump: 0, armUp: 0, isPlank: 1 },
        { t: 1.65, ankle: [104, 419], wrist: [372, 431], hip: [272, 349], sh: [372, 308], jump: 0, armUp: 0, isPlank: 1 },
        { t: 2.15, ankle: [290, 420], wrist: [348, 431], hip: [218, 354], sh: [300, 290], jump: 0, armUp: 0, isPlank: 0 },
        // Straight-arm overhead vertical jump (wrists cleanly above head!)
        { t: 2.65, ankle: [290, 358], wrist: [296, -42], hip: [290, 176], sh: [290, 68],  jump: 1, armUp: 1, isPlank: 0 },
        { t: 3.00, ankle: [290, 420], wrist: [308, 310], hip: [272, 266], sh: [292, 160], jump: 0, armUp: 0, isPlank: 0 },
        { t: 3.20, ankle: [290, 420], wrist: [300, 326], hip: [290, 238], sh: [290, 130], jump: 0, armUp: 0, isPlank: 0 },
      ];
      let a = K[0], b = K[K.length - 1], u = 0;
      for (let i = 0; i < K.length - 1; i++) {
        if (t >= K[i].t && t <= K[i + 1].t) {
          a = K[i]; b = K[i + 1];
          u = easeInOutCubic((t - a.t) / (b.t - a.t || 1));
          break;
        }
      }
      const lp = (idx) => ({ x: lerp(a[idx][0], b[idx][0], u), y: lerp(a[idx][1], b[idx][1], u) });
      const ankle = lp("ankle"), wrist = lp("wrist"), hip = lp("hip"), shoulder = lp("sh");
      const jump = lerp(a.jump, b.jump, u);
      const isPlank = lerp(a.isPlank, b.isPlank, u);
      const armUp = lerp(a.armUp, b.armUp, u);

      const knee = solveIK(hip, ankle, L.thigh, L.shin, -1);
      const elbow = armUp > 0.3 ? lerpPt(shoulder, wrist, 0.50) : solveIK(shoulder, wrist, L.upperArm, L.forearm, isPlank > 0.5 ? 1 : -1);

      const dx = shoulder.x - hip.x, dy = shoulder.y - hip.y, len = Math.hypot(dx, dy) || 1;
      const ux = dx / len, uy = dy / len;
      const head = { x: shoulder.x + ux * 34, y: shoulder.y + uy * 34 };
      const neckBase = { x: shoulder.x + ux * 7, y: shoulder.y + uy * 7 };
      const footRot = isPlank * 102 + jump * 24;

      drawShadow(stage, lerp(282, 250, isPlank), lerp(38, 128, isPlank), lerp(0.30, 0.10, jump));

      if (isPlank > 0.7) {
        drawDashedLine(g, { x: ankle.x, y: ankle.y - 44 }, { x: shoulder.x - 10, y: shoulder.y - 44 }, P.target, 0.85 * isPlank, 2.8, "7 7");
      }
      if (jump > 0.4) {
        drawDashedLine(g, { x: 240, y: FLOOR_Y - 12 }, { x: 340, y: FLOOR_Y - 12 }, P.target, 0.7 * jump, 2.5, "5 5");
      }

      drawSideArm(g, { x: shoulder.x - 5, y: shoulder.y + 2 }, { x: elbow.x - 5, y: elbow.y }, { x: wrist.x - 5, y: wrist.y }, true);
      drawSideLeg(g, { x: hip.x - 4, y: hip.y - 2 }, { x: knee.x - 6, y: knee.y - 2 }, { x: ankle.x - 8, y: ankle.y }, true, footRot);
      drawPelvisSide(g, hip, shoulder);
      drawTorsoSide(g, hip, shoulder);
      drawSideLeg(g, hip, knee, ankle, false, footRot);
      const headAngle = (Math.atan2(ux, -uy) * 180) / Math.PI;
      drawSideHead(g, neckBase, head, clamp(headAngle, 0, 72), -14 - isPlank * 120);
      drawSideArm(g, shoulder, elbow, wrist, false);
    },
  };

  // ------------------------------------------------------------------
  // 15. JUMP SQUATS (2.30s @ 24 FPS = 55 frames, Side 90°, >=15% top headroom!)
  // ------------------------------------------------------------------
  window.FFExercises.jump_squats = {
    id: "jump_squats", duration: 2.3, fps: 24, label: "Jump Squats", tier: "PRO", angle: "Side 90°", mode: "REP_BASED",
    render(svg, t) {
      // 0.00-0.30 stand, 0.90 squat, 1.05 hold, 1.40 apex, 1.55 hang, 1.85 land squat, 2.20 stand, 2.30 exact 0
      let sq = 0, air = 0;
      if (t <= 0.30) { sq = 0; air = 0; }
      else if (t < 0.90) sq = easeInOutCubic((t - 0.30) / 0.60);
      else if (t <= 1.05) sq = 1;
      else if (t < 1.40) {
        const u = (t - 1.05) / 0.35;
        sq = 1 - easeOutCubic(Math.min(1, u * 1.4));
        air = easeOutCubic(u);
      } else if (t <= 1.55) {
        air = 1;
      } else if (t < 1.85) {
        const u = (t - 1.55) / 0.30;
        air = 1 - easeInCubic(u);
        sq = easeOutCubic(u) * 0.65;
      } else if (t < 2.20) {
        sq = 0.65 * (1 - easeInOutCubic((t - 1.85) / 0.35));
      }

      const scale = 0.77; // generous >=11% top headroom even at jump apex with overhead arms!
      const stage = drawBackdrop(svg);
      const g = el("g", { transform: `translate(262 ${FLOOR_Y}) scale(${scale}) translate(-262 ${-FLOOR_Y})` }, stage);

      const lift = air * 74;
      const ankle = { x: 266, y: FLOOR_Y - L.ankleH - lift };
      const farAnkle = { x: ankle.x - 10, y: ankle.y };

      const shinLean = lerp(2, 15, sq);
      const thighPitch = lerp(3, 72, sq);
      const torsoLean = lerp(2, 30, sq);
      const headPitch = lerp(0, 14, sq);
      const armFwd = lerp(8, 82, sq) + air * 145; // arms sweep high overhead in jump!
      const elbowBend = lerp(10, 4, sq);

      const knee = { x: ankle.x + Math.sin(deg(shinLean)) * L.shin, y: ankle.y - Math.cos(deg(shinLean)) * L.shin };
      const hip = { x: knee.x - Math.sin(deg(thighPitch)) * L.thigh, y: knee.y - Math.cos(deg(thighPitch)) * L.thigh };
      const shoulder = { x: hip.x + Math.sin(deg(torsoLean)) * L.torso, y: hip.y - Math.cos(deg(torsoLean)) * L.torso };
      const neckBase = { x: shoulder.x + Math.sin(deg(torsoLean)) * 7, y: shoulder.y - Math.cos(deg(torsoLean)) * 7 };
      const head = { x: shoulder.x + Math.sin(deg(headPitch)) * L.neck, y: shoulder.y - Math.cos(deg(headPitch)) * L.neck };

      const nearA = armFromShoulder({ x: shoulder.x + 1, y: shoulder.y + 4 }, Math.min(168, armFwd), elbowBend);
      const farA = armFromShoulder({ x: shoulder.x - 5, y: shoulder.y + 2 }, Math.min(165, armFwd - 3), elbowBend + 2);
      const footRot = air * 22;

      drawShadow(stage, 266, lerp(42, 24, air), lerp(0.30, 0.12, air));

      drawSideArm(g, { x: shoulder.x - 5, y: shoulder.y + 2 }, farA.elbow, farA.wrist, true);
      drawSideLeg(g, { x: hip.x - 5, y: hip.y - 1 }, { x: knee.x - 9, y: knee.y - 2 }, farAnkle, true, footRot);
      drawPelvisSide(g, hip, shoulder);
      drawTorsoSide(g, hip, shoulder);
      drawSideHead(g, neckBase, head, headPitch, lerp(-8, -32, Math.max(sq, air)));
      drawSideLeg(g, hip, knee, ankle, false, footRot);

      if (sq > 0.15) {
        drawMuscleGlow(g, { x: hip.x + 3, y: hip.y - 12 }, { x: knee.x + 2, y: knee.y - 13 }, 7, 0.30 * sq);
        drawAngleArc(g, hip, knee, ankle, 30, sq >= 0.85 ? P.target : P.guide, 0.90 * sq);
      }
      if (air > 0.35) {
        // Subtle vertical air-clearance indicator under feet
        drawDashedLine(g, { x: ankle.x, y: FLOOR_Y - 4 }, { x: ankle.x, y: ankle.y + 24 }, P.target, 0.82 * air, 2.4, "5 5");
      }
      drawSideArm(g, { x: shoulder.x + 1, y: shoulder.y + 4 }, nearA.elbow, nearA.wrist, false);
    },
  };
})();
