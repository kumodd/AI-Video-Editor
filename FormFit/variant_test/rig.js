// Shared FormFit 2D Flat Vector Athlete Rig (100% deterministic, t-driven)
// Matches FormFit/form_fit_gif_details.md proportions, colors & camera locks.

window.FormFitRig = (function () {
  const FLOOR_Y = 438;

  // Consistent locked athlete segment lengths (shared across ALL exercises)
  // Sized nicely for 512x512 canvas with >=12% top/side/bottom safe margins.
  const L = {
    ankleH: 18,      // floor to ankle joint center
    shin: 90,        // ankle -> knee
    thigh: 92,       // knee -> hip
    torso: 108,      // hip -> shoulder
    neck: 36,        // shoulder -> head center
    headR: 23.5,     // head radius
    upperArm: 62,    // shoulder -> elbow
    forearm: 58,     // elbow -> wrist
  };

  // Locked FormFit Theme & Variant Palettes
  const VARIANTS = {
    v1_flat_minimal: {
      id: "v1_flat_minimal",
      label: "V1 · Flat Minimal",
      bg: "#141A22",
      floor: "#38BDF8",
      floorWidth: 3.5,
      floorOpacity: 0.95,
      shirt: "#22C55E",
      shirtFar: "#169B47",
      shorts: "#283548",
      shortsFar: "#1B2534",
      skin: "#EAB89B",
      skinFar: "#C29176",
      hair: "#0F172A",
      hairHighlight: null,
      shoe: "#FFFFFF",
      shoeFar: "#CBD5E1",
      shoeSole: null,
      shoeStripe: null,
      outline: null,
      shortsRim: null,
      accentStripe: false,
      shadowPill: false,
      coachGuides: false,
      shirtHem: null,
      sockColor: null,
      jointDot: false,
    },
    v2_crisp_outline: {
      id: "v2_crisp_outline",
      label: "V2 · Crisp Athletic",
      bg: "#141A22",
      floor: "#38BDF8",
      floorWidth: 3.5,
      floorOpacity: 1,
      shirt: "#22C55E",
      shirtFar: "#158E43",
      shorts: "#324259",
      shortsFar: "#1F2B3C",
      skin: "#EEC0A4",
      skinFar: "#C29478",
      hair: "#0C121C",
      hairHighlight: "#233246",
      shoe: "#FFFFFF",
      shoeFar: "#CBD5E1",
      shoeSole: "#38BDF8",
      shoeStripe: "#0F172A",
      outline: "#0A0F15",
      shortsRim: "#475569",
      accentStripe: false,
      shadowPill: true,
      coachGuides: false,
      shirtHem: "#4ADE80",
      sockColor: "#E2E8F0",
      jointDot: false,
    },
    v3_coach_guide: {
      id: "v3_coach_guide",
      label: "V3 · Coach Guide",
      bg: "#141A22",
      floor: "#38BDF8",
      floorWidth: 3.5,
      floorOpacity: 1,
      shirt: "#22C55E",
      shirtFar: "#158E43",
      shorts: "#324259",
      shortsFar: "#1F2B3C",
      skin: "#EEC0A4",
      skinFar: "#C29478",
      hair: "#0C121C",
      hairHighlight: "#233246",
      shoe: "#FFFFFF",
      shoeFar: "#CBD5E1",
      shoeSole: "#38BDF8",
      shoeStripe: "#0F172A",
      outline: "#0A0F15",
      shortsRim: "#475569",
      accentStripe: false,
      shadowPill: true,
      coachGuides: true,
      shirtHem: "#4ADE80",
      sockColor: "#E2E8F0",
      jointDot: true,
    },
    v4_slate_matte: {
      id: "v4_slate_matte",
      label: "V4 · Slate Matte",
      bg: "#152B3C",
      floor: "#38BDF8",
      floorWidth: 4,
      floorOpacity: 1,
      shirt: "#22C55E",
      shirtFar: "#16A34A",
      shorts: "#3B4F66",
      shortsFar: "#243447",
      skin: "#F2C6AA",
      skinFar: "#C99A7D",
      hair: "#0E1726",
      hairHighlight: "#283B52",
      shoe: "#FFFFFF",
      shoeFar: "#D1DBE6",
      shoeSole: "#0F172A",
      shoeStripe: "#22C55E",
      outline: "#0B1924",
      shortsRim: "#5A718A",
      accentStripe: true,
      shadowPill: true,
      coachGuides: false,
      shirtHem: "#86EFAC",
      sockColor: "#FFFFFF",
      jointDot: false,
    },
    v2_transparent: {
      id: "v2_transparent",
      label: "V2 · Transparent Alpha",
      bg: "transparent",
      floor: "#38BDF8",
      floorWidth: 3.5,
      floorOpacity: 1,
      shirt: "#22C55E",
      shirtFar: "#158E43",
      shorts: "#324259",
      shortsFar: "#1F2B3C",
      skin: "#EEC0A4",
      skinFar: "#C29478",
      hair: "#0C121C",
      hairHighlight: "#233246",
      shoe: "#FFFFFF",
      shoeFar: "#CBD5E1",
      shoeSole: "#38BDF8",
      shoeStripe: "#0F172A",
      outline: "#0A0F15",
      shortsRim: "#475569",
      accentStripe: false,
      shadowPill: true,
      coachGuides: false,
      shirtHem: "#4ADE80",
      sockColor: "#E2E8F0",
      jointDot: false,
    },
  };

  const deg = (d) => (d * Math.PI) / 180;
  const lerp = (a, b, u) => a + (b - a) * u;
  const clamp = (x, lo, hi) => Math.max(lo, Math.min(hi, x));
  const easeInOutCubic = (u) => {
    const x = clamp(u, 0, 1);
    return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
  };

  function el(tag, attrs, parent) {
    const n = document.createElementNS("http://www.w3.org/2000/svg", tag);
    for (const [k, v] of Object.entries(attrs || {})) {
      if (v !== null && v !== undefined) n.setAttribute(k, String(v));
    }
    if (parent) parent.appendChild(n);
    return n;
  }

  // Bulletproof smooth tapered capsule path (outward rounded endcaps guaranteed!)
  // Uses sweep-flag=0 so both arcs curve cleanly OUTWARD away from segment midpoint.
  function limbPath(x1, y1, x2, y2, r1, r2) {
    const dx = x2 - x1;
    const dy = y2 - y1;
    const len = Math.hypot(dx, dy) || 1;
    const nx = -dy / len;
    const ny = dx / len;
    const p1x = x1 + nx * r1, p1y = y1 + ny * r1;
    const p2x = x2 + nx * r2, p2y = y2 + ny * r2;
    const p3x = x2 - nx * r2, p3y = y2 - ny * r2;
    const p4x = x1 - nx * r1, p4y = y1 - ny * r1;
    return (
      `M ${p1x.toFixed(2)} ${p1y.toFixed(2)} ` +
      `L ${p2x.toFixed(2)} ${p2y.toFixed(2)} ` +
      `A ${r2.toFixed(2)} ${r2.toFixed(2)} 0 0 0 ${p3x.toFixed(2)} ${p3y.toFixed(2)} ` +
      `L ${p4x.toFixed(2)} ${p4y.toFixed(2)} ` +
      `A ${r1.toFixed(2)} ${r1.toFixed(2)} 0 0 0 ${p1x.toFixed(2)} ${p1y.toFixed(2)} Z`
    );
  }

  // Draw a crisp capsule with optional clean outer silhouette stroke ONLY (no internal joint rings)
  function drawCapsule(parent, x1, y1, x2, y2, r1, r2, fill, strokeColor, strokeWidth = 2.0) {
    const d = limbPath(x1, y1, x2, y2, r1, r2);
    if (strokeColor) {
      el("path", { d, fill: strokeColor, stroke: strokeColor, "stroke-width": strokeWidth, "stroke-linejoin": "round" }, parent);
    }
    el("path", { d, fill }, parent);
  }

  // Sleek athletic sneaker anchored strictly at ankle (0,0) -> flat sole at y = +L.ankleH
  function drawSneaker(parent, ankleX, ankleY, rotDeg, bodyFill, soleFill, stripeFill, outline) {
    const g = el("g", { transform: `translate(${ankleX.toFixed(1)} ${ankleY.toFixed(1)}) rotate(${rotDeg.toFixed(1)})` }, parent);
    const d = "M -13 -1 Q -4 3 8 -1 Q 17 5 31 9 Q 38 11 37 18 L -16 18 Q -18 9 -13 -1 Z";
    if (outline) {
      el("path", { d, fill: outline, stroke: outline, "stroke-width": 2.2, "stroke-linejoin": "round" }, g);
    }
    el("path", { d, fill: bodyFill }, g);
    if (soleFill) {
      el("path", { d: "M -16 13.5 L 37 13.5 L 37 18 L -16 18 Z", fill: soleFill }, g);
    }
    if (stripeFill) {
      el("path", { d: "M -2 6 L 14 11 L 12 13 L -4 8.5 Z", fill: stripeFill, opacity: 0.78 }, g);
    }
  }

  function armLimb(shoulder, fwdDeg, elbowBendDeg) {
    const ex = shoulder.x + Math.sin(deg(fwdDeg)) * L.upperArm;
    const ey = shoulder.y + Math.cos(deg(fwdDeg)) * L.upperArm;
    const foreDeg = fwdDeg + elbowBendDeg;
    const wx = ex + Math.sin(deg(foreDeg)) * L.forearm;
    const wy = ey + Math.cos(deg(foreDeg)) * L.forearm;
    return { shoulder, elbow: { x: ex, y: ey }, wrist: { x: wx, y: wy } };
  }

  // Clean athletic torso from hip -> shoulder with soft rounded waist hem & shoulder line
  function torsoPath(hip, shoulder, breathPx = 0) {
    const dx = shoulder.x - hip.x;
    const dy = shoulder.y - hip.y;
    const len = Math.hypot(dx, dy) || 1;
    const ux = dx / len, uy = dy / len;     // hip -> shoulder
    const fx = -uy, fy = ux;                // forward (right when upright)
    const waistH = 10;                      // sits cleanly over shorts waistband
    const wWaistB = 14.5, wWaistF = 14.5;
    const wMidB = 13.8, wMidF = 16.0 + breathPx;
    const wShB = 16.0, wShF = 17.5 + breathPx * 1.1;

    const wb = { x: hip.x - fx * wWaistB + ux * waistH, y: hip.y - fy * wWaistB + uy * waistH };
    const wf = { x: hip.x + fx * wWaistF + ux * waistH, y: hip.y + fy * wWaistF + uy * waistH };
    const wMidCtrl = { x: hip.x + ux * (waistH - 5), y: hip.y + uy * (waistH - 5) };
    const mid = { x: lerp(hip.x, shoulder.x, 0.54), y: lerp(hip.y, shoulder.y, 0.54) };
    const mb = { x: mid.x - fx * wMidB, y: mid.y - fy * wMidB };
    const mf = { x: mid.x + fx * wMidF, y: mid.y + fy * wMidF };
    const sb = { x: shoulder.x - fx * wShB + ux * 1, y: shoulder.y - fy * wShB + uy * 1 };
    const sf = { x: shoulder.x + fx * wShF + ux * 1, y: shoulder.y + fy * wShF + uy * 1 };
    const sbTop = { x: shoulder.x - fx * 9 + ux * 11, y: shoulder.y - fy * 9 + uy * 11 };
    const sfTop = { x: shoulder.x + fx * 10 + ux * 11, y: shoulder.y + fy * 10 + uy * 11 };
    const top = { x: shoulder.x + ux * 14, y: shoulder.y + uy * 14 };

    return {
      d: (
        `M ${wb.x.toFixed(1)} ${wb.y.toFixed(1)} ` +
        `Q ${mb.x.toFixed(1)} ${mb.y.toFixed(1)} ${sb.x.toFixed(1)} ${sb.y.toFixed(1)} ` +
        `Q ${sbTop.x.toFixed(1)} ${sbTop.y.toFixed(1)} ${top.x.toFixed(1)} ${top.y.toFixed(1)} ` +
        `Q ${sfTop.x.toFixed(1)} ${sfTop.y.toFixed(1)} ${sf.x.toFixed(1)} ${sf.y.toFixed(1)} ` +
        `Q ${mf.x.toFixed(1)} ${mf.y.toFixed(1)} ${wf.x.toFixed(1)} ${wf.y.toFixed(1)} ` +
        `Q ${wMidCtrl.x.toFixed(1)} ${wMidCtrl.y.toFixed(1)} ${wb.x.toFixed(1)} ${wb.y.toFixed(1)} Z`
      ),
      wb, wf,
    };
  }

  // Pelvis / athletic shorts block (connects seamlessly to upper thigh)
  function shortsPelvisPath(hip, shoulder) {
    const dx = shoulder.x - hip.x;
    const dy = shoulder.y - hip.y;
    const len = Math.hypot(dx, dy) || 1;
    const ux = dx / len, uy = dy / len;
    const fx = -uy, fy = ux;
    const p1 = { x: hip.x - fx * 15.5 + ux * 14, y: hip.y - fy * 15.5 + uy * 14 };
    const p2 = { x: hip.x + fx * 15.5 + ux * 14, y: hip.y + fy * 15.5 + uy * 14 };
    const p3 = { x: hip.x + fx * 16.0 - ux * 14, y: hip.y + fy * 16.0 - uy * 14 };
    const bot = { x: hip.x - ux * 18.0, y: hip.y - uy * 18.0 };
    const glute = { x: hip.x - fx * 19.5 - ux * 3, y: hip.y - fy * 19.5 - uy * 3 };
    return (
      `M ${p1.x.toFixed(1)} ${p1.y.toFixed(1)} ` +
      `L ${p2.x.toFixed(1)} ${p2.y.toFixed(1)} ` +
      `L ${p3.x.toFixed(1)} ${p3.y.toFixed(1)} ` +
      `Q ${bot.x.toFixed(1)} ${bot.y.toFixed(1)} ${glute.x.toFixed(1)} ${glute.y.toFixed(1)} ` +
      `Q ${glute.x.toFixed(1)} ${glute.y.toFixed(1)} ${p1.x.toFixed(1)} ${p1.y.toFixed(1)} Z`
    );
  }

  // Clean geometric head + athletic ponytail (identical character across all exercises)
  function drawHead(parent, neckBase, head, headPitchDeg, ptLagAngleDeg, P) {
    // Neck
    drawCapsule(parent, neckBase.x, neckBase.y, head.x - 1, head.y + 8, 7.6, 6.8, P.skin, P.outline, 1.8);

    // Ponytail trailing smoothly behind head
    const tie = {
      x: head.x - Math.cos(deg(headPitchDeg)) * 21.5,
      y: head.y - Math.sin(deg(headPitchDeg)) * 21.5 - 5,
    };
    const ptCtrl = {
      x: tie.x - 28 * Math.cos(deg(ptLagAngleDeg - 18)),
      y: tie.y + 28 * Math.sin(deg(ptLagAngleDeg - 18)) + 6,
    };
    const ptTip = {
      x: tie.x - 32 * Math.cos(deg(ptLagAngleDeg)),
      y: tie.y + 32 * Math.sin(deg(ptLagAngleDeg)) + 24,
    };
    const ptD =
      `M ${tie.x.toFixed(1)} ${tie.y.toFixed(1)} ` +
      `Q ${ptCtrl.x.toFixed(1)} ${ptCtrl.y.toFixed(1)} ${ptTip.x.toFixed(1)} ${ptTip.y.toFixed(1)} ` +
      `Q ${(tie.x - 13).toFixed(1)} ${(tie.y + 24).toFixed(1)} ${(tie.x + 2).toFixed(1)} ${(tie.y + 10).toFixed(1)} Z`;
    if (P.outline) {
      el("path", { d: ptD, fill: P.outline, stroke: P.outline, "stroke-width": 2.0, "stroke-linejoin": "round" }, parent);
    }
    el("path", { d: ptD, fill: P.hair }, parent);

    // Hair tie accent
    el("circle", { cx: tie.x, cy: tie.y + 4, r: 4.5, fill: P.shirt }, parent);

    // Head circle
    if (P.outline) {
      el("circle", { cx: head.x, cy: head.y, r: L.headR + 1.1, fill: P.outline }, parent);
    }
    el("circle", { cx: head.x, cy: head.y, r: L.headR, fill: P.skin }, parent);

    // Sleek hair cap framing forehead cleanly (natural forward horizontal gaze)
    const cap = el("g", { transform: `translate(${head.x.toFixed(1)} ${head.y.toFixed(1)}) rotate(${(headPitchDeg + 20).toFixed(1)})` }, parent);
    const capD = "M -23 0 A 23.8 23.8 0 1 1 17 -16 Q 6 -11 -4 -6 Q -12 0 -19 8 Z";
    el("path", { d: capD, fill: P.hair }, cap);
    if (P.hairHighlight) {
      el("path", {
        d: "M -14 -13 Q -1 -20 11 -14",
        fill: "none",
        stroke: P.hairHighlight,
        "stroke-width": 2.5,
        "stroke-linecap": "round",
      }, cap);
    }
    // Subtle minimalist ear dot for clear profile orientation
    el("circle", { cx: -5, cy: 3, r: 3.4, fill: P.skinFar, opacity: 0.35 }, cap);
  }

  // Squat depth curve matching FormFit brief:
  //   0.00 - 0.45s: Stand hold (0)
  //   0.45 - 1.35s: Smooth descent (900ms)
  //   1.35 - 1.65s: Bottom parallel hold (300ms)
  //   1.65 - 2.50s: Smooth ascent (850ms)
  //   2.50 - 2.60s: Exact Frame 0 match
  function squatDepth(t) {
    if (t <= 0.45) return 0;
    if (t < 1.35) return easeInOutCubic((t - 0.45) / 0.90);
    if (t <= 1.65) return 1;
    if (t < 2.50) return 1 - easeInOutCubic((t - 1.65) / 0.85);
    return 0;
  }

  function renderSquat(svg, variantKey, t) {
    const P = VARIANTS[variantKey] || VARIANTS.v1_flat_minimal;
    const d = squatDepth(t);
    const dLag = squatDepth(Math.max(0, t - 0.065));

    // Fixed planted ankle (heels glued flat to FLOOR_Y in EVERY frame!)
    const ankle = { x: 266, y: FLOOR_Y - L.ankleH };
    const farAnkle = { x: ankle.x - 10, y: ankle.y };

    // Forward-IK angles guaranteeing exact 175° stand -> 93° parallel squat knee angle
    const shinLean = lerp(2.0, 15.0, d);
    const thighPitch = lerp(3.0, 72.0, d);
    const torsoLean = lerp(2.0, 32.0, d);
    const headPitch = lerp(0.0, 16.0, d);
    const armFwd = lerp(6.0, 86.0, d);
    const elbowBend = lerp(10.0, 2.0, d);

    const knee = {
      x: ankle.x + Math.sin(deg(shinLean)) * L.shin,
      y: ankle.y - Math.cos(deg(shinLean)) * L.shin,
    };
    const hip = {
      x: knee.x - Math.sin(deg(thighPitch)) * L.thigh,
      y: knee.y - Math.cos(deg(thighPitch)) * L.thigh,
    };
    const shoulder = {
      x: hip.x + Math.sin(deg(torsoLean)) * L.torso,
      y: hip.y - Math.cos(deg(torsoLean)) * L.torso,
    };
    const neckBase = {
      x: shoulder.x + Math.sin(deg(torsoLean)) * 7,
      y: shoulder.y - Math.cos(deg(torsoLean)) * 7,
    };
    const head = {
      x: shoulder.x + Math.sin(deg(headPitch)) * L.neck,
      y: shoulder.y - Math.cos(deg(headPitch)) * L.neck,
    };

    const farKnee = { x: knee.x - 9, y: knee.y - 2 };
    const farHip = { x: hip.x - 5, y: hip.y - 1 };

    const nearArm = armLimb({ x: shoulder.x + 1, y: shoulder.y + 4 }, armFwd, elbowBend);
    const farArm = armLimb({ x: shoulder.x - 5, y: shoulder.y + 2 }, armFwd - 3, elbowBend + 2);

    svg.innerHTML = "";
    svg.setAttribute("viewBox", "0 0 512 512");

    // 1. Background
    if (P.bg !== "transparent") {
      el("rect", { x: 0, y: 0, width: 512, height: 512, fill: P.bg }, svg);
    }

    // 2. Contact shadow & crisp Cyan floor line
    if (P.shadowPill) {
      el("ellipse", {
        cx: lerp(272, 246, d),
        cy: FLOOR_Y + 4.5,
        rx: lerp(44, 70, d),
        ry: 5.5,
        fill: "#000000",
        opacity: 0.30,
      }, svg);
    }
    el("line", {
      x1: 52, y1: FLOOR_Y, x2: 460, y2: FLOOR_Y,
      stroke: P.floor, "stroke-width": P.floorWidth, "stroke-linecap": "round", opacity: P.floorOpacity,
    }, svg);

    // Subtle neutral-spine coach dashed line behind back (V3)
    if (P.coachGuides && d > 0.06) {
      el("line", {
        x1: hip.x - 28,
        y1: hip.y - 10,
        x2: shoulder.x - 24,
        y2: shoulder.y - 12,
        stroke: P.floor,
        "stroke-width": 2.2,
        "stroke-dasharray": "5 6",
        "stroke-linecap": "round",
        opacity: 0.45 * clamp(d, 0, 1),
      }, svg);
    }

    // 3. Far-side arm (behind body, darker solid tint)
    drawCapsule(svg, farArm.shoulder.x, farArm.shoulder.y, farArm.elbow.x, farArm.elbow.y, 10.5, 7.8, P.skinFar, P.outline, 1.8);
    drawCapsule(svg, farArm.shoulder.x, farArm.shoulder.y, lerp(farArm.shoulder.x, farArm.elbow.x, 0.56), lerp(farArm.shoulder.y, farArm.elbow.y, 0.56), 12.2, 10.8, P.shirtFar, null);
    drawCapsule(svg, farArm.elbow.x, farArm.elbow.y, farArm.wrist.x, farArm.wrist.y, 7.8, 5.8, P.skinFar, P.outline, 1.8);
    el("circle", { cx: farArm.wrist.x + 2, cy: farArm.wrist.y, r: 6.2, fill: P.skinFar }, svg);

    // 4. Far-side leg (darker tint for clear depth separation)
    drawCapsule(svg, farKnee.x, farKnee.y, farAnkle.x, farAnkle.y, 11.2, 7.4, P.skinFar, P.outline, 1.8);
    if (P.sockColor) {
      drawCapsule(svg, lerp(farKnee.x, farAnkle.x, 0.80), lerp(farKnee.y, farAnkle.y, 0.80), farAnkle.x, farAnkle.y, 8.2, 7.6, "#94A3B8", null);
    }
    drawCapsule(svg, farHip.x, farHip.y, farKnee.x, farKnee.y, 16, 11.8, P.skinFar, P.outline, 1.8);
    drawCapsule(svg, farHip.x, farHip.y, lerp(farHip.x, farKnee.x, 0.62), lerp(farHip.y, farKnee.y, 0.62), 16.5, 13.5, P.shortsFar, P.outline, 1.8);
    drawSneaker(svg, farAnkle.x, farAnkle.y, 0, P.shoeFar, P.shoeSole ? "#64748B" : null, null, P.outline);

    // 5. Pelvis shorts & Torso shirt
    const pelvisD = shortsPelvisPath(hip, shoulder);
    if (P.shortsRim) {
      el("path", { d: pelvisD, fill: P.shortsRim, stroke: P.shortsRim, "stroke-width": 2.0, "stroke-linejoin": "round" }, svg);
    } else if (P.outline) {
      el("path", { d: pelvisD, fill: P.outline, stroke: P.outline, "stroke-width": 2.0, "stroke-linejoin": "round" }, svg);
    }
    el("path", { d: pelvisD, fill: P.shorts }, svg);

    const torso = torsoPath(hip, shoulder, 0);
    if (P.outline) {
      el("path", { d: torso.d, fill: P.outline, stroke: P.outline, "stroke-width": 2.0, "stroke-linejoin": "round" }, svg);
    }
    el("path", { d: torso.d, fill: P.shirt }, svg);
    if (P.shirtHem) {
      el("line", {
        x1: torso.wb.x + 1, y1: torso.wb.y,
        x2: torso.wf.x - 1, y2: torso.wf.y,
        stroke: P.shirtHem, "stroke-width": 2.4, "stroke-linecap": "round", opacity: 0.78,
      }, svg);
    }

    // 6. Neck, Head & Ponytail
    const ptAngle = lerp(-8, -28, dLag);
    drawHead(svg, neckBase, head, headPitch, ptAngle, P);

    // 7. Near-side leg
    drawCapsule(svg, knee.x, knee.y, ankle.x, ankle.y, 11.8, 7.6, P.skin, P.outline, 1.8);
    if (P.sockColor) {
      drawCapsule(svg, lerp(knee.x, ankle.x, 0.80), lerp(knee.y, ankle.y, 0.80), ankle.x, ankle.y, 8.6, 8.0, P.sockColor, null);
    }
    drawCapsule(svg, hip.x, hip.y, knee.x, knee.y, 16.5, 12.2, P.skin, P.outline, 1.8);
    const shortEnd = { x: lerp(hip.x, knee.x, 0.64), y: lerp(hip.y, knee.y, 0.64) };
    drawCapsule(svg, hip.x, hip.y, shortEnd.x, shortEnd.y, 17.5, 14.0, P.shorts, P.shortsRim || P.outline, 1.8);
    if (P.accentStripe) {
      el("line", {
        x1: hip.x + 1, y1: hip.y - 3,
        x2: shortEnd.x + 1, y2: shortEnd.y - 3,
        stroke: "#38BDF8", "stroke-width": 2.8, "stroke-linecap": "round",
      }, svg);
    }
    drawSneaker(svg, ankle.x, ankle.y, 0, P.shoe, P.shoeSole, P.shoeStripe, P.outline);

    // Optional Coach Guide: target-muscle glow + exact hip-knee-ankle arc (zero text!)
    if (P.coachGuides && d > 0.08) {
      const pulse = clamp(d, 0, 1);
      const isPeak = d >= 0.88;
      // Engaged quad soft flat band
      el("line", {
        x1: hip.x + 3, y1: hip.y - 12,
        x2: knee.x + 2, y2: knee.y - 13,
        stroke: "#22C55E", "stroke-width": 7, "stroke-linecap": "round",
        opacity: 0.30 * pulse,
      }, svg);

      // Hip -> Knee -> Ankle clean angle arc
      const rArc = 30;
      const aThigh = Math.atan2(hip.y - knee.y, hip.x - knee.x);
      const aShin = Math.atan2(ankle.y - knee.y, ankle.x - knee.x);
      const pStart = { x: knee.x + Math.cos(aThigh) * rArc, y: knee.y + Math.sin(aThigh) * rArc };
      const pEnd = { x: knee.x + Math.cos(aShin) * rArc, y: knee.y + Math.sin(aShin) * rArc };
      el("path", {
        d: `M ${pStart.x.toFixed(1)} ${pStart.y.toFixed(1)} A ${rArc} ${rArc} 0 0 0 ${pEnd.x.toFixed(1)} ${pEnd.y.toFixed(1)}`,
        fill: "none",
        stroke: isPeak ? "#22C55E" : "#38BDF8",
        "stroke-width": 3.2,
        "stroke-linecap": "round",
        opacity: 0.92 * pulse,
      }, svg);
      // Clean thin tracking rays along thigh & shin
      el("line", { x1: hip.x, y1: hip.y, x2: knee.x, y2: knee.y, stroke: isPeak ? "#22C55E" : "#38BDF8", "stroke-width": 1.6, "stroke-dasharray": "4 4", opacity: 0.72 * pulse }, svg);
      el("line", { x1: knee.x, y1: knee.y, x2: ankle.x, y2: ankle.y, stroke: isPeak ? "#22C55E" : "#38BDF8", "stroke-width": 1.6, "stroke-dasharray": "4 4", opacity: 0.72 * pulse }, svg);
      if (P.jointDot) {
        for (const pt of [hip, knee, ankle]) {
          el("circle", { cx: pt.x, cy: pt.y, r: 4.4, fill: isPeak ? "#22C55E" : "#38BDF8", opacity: 0.95 * pulse }, svg);
          el("circle", { cx: pt.x, cy: pt.y, r: 2.0, fill: "#141A22", opacity: 0.9 * pulse }, svg);
        }
      }
    }

    // 8. Near-side arm (in front of torso)
    drawCapsule(svg, nearArm.shoulder.x, nearArm.shoulder.y, nearArm.elbow.x, nearArm.elbow.y, 10.8, 8.0, P.skin, P.outline, 1.8);
    drawCapsule(svg, nearArm.elbow.x, nearArm.elbow.y, nearArm.wrist.x, nearArm.wrist.y, 8.0, 6.0, P.skin, P.outline, 1.8);
    const sleeveEnd = { x: lerp(nearArm.shoulder.x, nearArm.elbow.x, 0.56), y: lerp(nearArm.shoulder.y, nearArm.elbow.y, 0.56) };
    drawCapsule(svg, nearArm.shoulder.x, nearArm.shoulder.y, sleeveEnd.x, sleeveEnd.y, 12.6, 11.0, P.shirt, P.outline, 1.6);
    if (P.outline) {
      el("circle", { cx: nearArm.wrist.x + 2, cy: nearArm.wrist.y, r: 7.4, fill: P.outline }, svg);
    }
    el("circle", { cx: nearArm.wrist.x + 2, cy: nearArm.wrist.y, r: 6.4, fill: P.skin }, svg);
  }

  // Isometric Plank Hold (2.40s seamless sine breathing + alignment pulse)
  function renderPlank(svg, variantKey, t) {
    const P = VARIANTS[variantKey] || VARIANTS.v3_coach_guide;
    const phase = (t / 2.40) * Math.PI * 2;
    const pulse = (1 - Math.cos(phase)) / 2;
    const breath = pulse * 1.8;

    // Exact segment sum: torso(108) + thigh(92) + shin(90) = 290
    const ankle = { x: 100, y: FLOOR_Y - 19 };
    const shoulder = { x: 382, y: 356 };
    const lerpLine = (u) => ({ x: lerp(ankle.x, shoulder.x, u), y: lerp(ankle.y, shoulder.y, u) });
    const knee = lerpLine(90 / 290);
    const hip = lerpLine(182 / 290);

    const elbow = { x: shoulder.x, y: FLOOR_Y - 8 };
    const wrist = { x: elbow.x + 56, y: FLOOR_Y - 6 };

    const dx = shoulder.x - ankle.x, dy = shoulder.y - ankle.y, len = Math.hypot(dx, dy);
    const ux = dx / len, uy = dy / len;
    const head = { x: shoulder.x + ux * 35, y: shoulder.y + uy * 35 - 3 };

    svg.innerHTML = "";
    svg.setAttribute("viewBox", "0 0 512 512");

    if (P.bg !== "transparent") {
      el("rect", { x: 0, y: 0, width: 512, height: 512, fill: P.bg }, svg);
    }

    el("ellipse", { cx: 256, cy: FLOOR_Y + 4.5, rx: 176, ry: 5.5, fill: "#000000", opacity: 0.30 }, svg);
    el("line", {
      x1: 42, y1: FLOOR_Y, x2: 470, y2: FLOOR_Y,
      stroke: P.floor, "stroke-width": P.floorWidth, "stroke-linecap": "round", opacity: P.floorOpacity,
    }, svg);

    // Far-side arm & leg
    drawCapsule(svg, shoulder.x - 5, shoulder.y + 3, elbow.x - 6, elbow.y, 10.5, 7.6, P.skinFar, P.outline, 1.8);
    drawCapsule(svg, shoulder.x - 5, shoulder.y + 3, lerp(shoulder.x - 5, elbow.x - 6, 0.52), lerp(shoulder.y + 3, elbow.y, 0.52), 12, 10.6, P.shirtFar, null);
    drawCapsule(svg, elbow.x - 6, elbow.y, wrist.x - 5, wrist.y, 7.6, 5.6, P.skinFar, P.outline, 1.8);
    drawCapsule(svg, knee.x, knee.y - 3, ankle.x, ankle.y - 3, 11, 7.4, P.skinFar, P.outline, 1.8);
    drawCapsule(svg, hip.x, hip.y - 3, knee.x, knee.y - 3, 15.5, 11.5, P.shortsFar, P.outline, 1.8);

    // Core isometric glow pulse
    if (P.coachGuides) {
      const gx = lerp(hip.x, shoulder.x, 0.35);
      const gy = lerp(hip.y, shoulder.y, 0.35) + 12;
      el("ellipse", {
        cx: gx, cy: gy, rx: 46, ry: 18,
        fill: "#22C55E", opacity: 0.14 + 0.24 * pulse,
        transform: `rotate(-12 ${gx.toFixed(1)} ${gy.toFixed(1)})`,
      }, svg);
    }

    // Shorts & Torso
    const pelvisD = shortsPelvisPath(hip, shoulder);
    if (P.shortsRim) {
      el("path", { d: pelvisD, fill: P.shortsRim, stroke: P.shortsRim, "stroke-width": 2.0, "stroke-linejoin": "round" }, svg);
    }
    el("path", { d: pelvisD, fill: P.shorts }, svg);

    const torso = torsoPath(hip, shoulder, breath);
    if (P.outline) {
      el("path", { d: torso.d, fill: P.outline, stroke: P.outline, "stroke-width": 2.0, "stroke-linejoin": "round" }, svg);
    }
    el("path", { d: torso.d, fill: P.shirt }, svg);

    // Near leg
    drawCapsule(svg, knee.x, knee.y, ankle.x, ankle.y, 11.6, 7.5, P.skin, P.outline, 1.8);
    if (P.sockColor) {
      drawCapsule(svg, lerp(knee.x, ankle.x, 0.80), lerp(knee.y, ankle.y, 0.80), ankle.x, ankle.y, 8.4, 7.8, P.sockColor, null);
    }
    drawCapsule(svg, hip.x, hip.y, knee.x, knee.y, 16.5, 12.0, P.skin, P.outline, 1.8);
    drawCapsule(svg, hip.x, hip.y, lerp(hip.x, knee.x, 0.64), lerp(hip.y, knee.y, 0.64), 17.5, 14.0, P.shorts, P.shortsRim || P.outline, 1.8);

    // Sneaker planted on toes
    drawSneaker(svg, ankle.x - 1, ankle.y - 2, -74, P.shoe, P.shoeSole, P.shoeStripe, P.outline);

    // Head & ponytail (neutral gaze down between forearms)
    const neckBase = { x: shoulder.x + ux * 8, y: shoulder.y + uy * 8 };
    drawHead(svg, neckBase, head, 78, -148, P);

    // Near arm & forearm glued to floor line
    drawCapsule(svg, shoulder.x, shoulder.y, elbow.x, elbow.y, 10.8, 8.0, P.skin, P.outline, 1.8);
    drawCapsule(svg, elbow.x, elbow.y, wrist.x, wrist.y, 8.0, 6.0, P.skin, P.outline, 1.8);
    drawCapsule(svg, shoulder.x, shoulder.y, lerp(shoulder.x, elbow.x, 0.56), lerp(shoulder.y, elbow.y, 0.56), 12.6, 11.0, P.shirt, P.outline, 1.6);
    if (P.outline) {
      el("circle", { cx: wrist.x + 2, cy: wrist.y, r: 7.4, fill: P.outline }, svg);
    }
    el("circle", { cx: wrist.x + 2, cy: wrist.y, r: 6.4, fill: P.skin }, svg);

    // Pulsing Cyan straight alignment dashed line (shoulder -> hip -> ankle)
    if (P.coachGuides) {
      el("line", {
        x1: ankle.x, y1: ankle.y - 30,
        x2: shoulder.x, y2: shoulder.y - 32,
        stroke: "#38BDF8", "stroke-width": 2.8, "stroke-dasharray": "7 7", "stroke-linecap": "round",
        opacity: 0.45 + 0.52 * pulse,
      }, svg);
      for (const pt of [
        { x: ankle.x, y: ankle.y - 30 },
        { x: hip.x, y: hip.y - 31 },
        { x: shoulder.x, y: shoulder.y - 32 },
      ]) {
        el("circle", { cx: pt.x, cy: pt.y, r: 4.5, fill: "#38BDF8", opacity: 0.55 + 0.45 * pulse }, svg);
        el("circle", { cx: pt.x, cy: pt.y, r: 2.0, fill: "#141A22", opacity: 0.8 }, svg);
      }
    }
  }

  return { VARIANTS, renderSquat, renderPlank, FLOOR_Y };
})();
