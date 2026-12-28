// FormFit V3 · Coach Guide — Shared 2D Flat Vector Rig Core
// Single consistent athlete character across ALL 15 exercises.
// Locked palette: #141A22 bg, #22C55E shirt, #324259 shorts, #38BDF8 cyan guides, #FFFFFF shoes.

window.FF = (function () {
  const FLOOR_Y = 438;

  // Master athlete proportions (scaled uniformly only where full-body jump/plank requires extra headroom)
  const L = {
    ankleH: 18,
    shin: 90,
    thigh: 92,
    torso: 108,
    neck: 36,
    headR: 23.5,
    upperArm: 62,
    forearm: 58,
  };

  // Locked V3 · Coach Guide palette (refined for clean smooth head & shoes)
  const P = {
    bg: "#141A22",
    floor: "#38BDF8",
    floorWidth: 3.5,
    shirt: "#22C55E",
    shirtFar: "#158E43",
    shirtHem: "#4ADE80",
    shorts: "#324259",
    shortsFar: "#1F2B3C",
    shortsRim: "#475569",
    skin: "#EEC0A4",
    skinFar: "#C29478",
    hair: "#1E2736",       // clean dark ink clearly separated from #141A22 bg (no stripe needed!)
    hairHighlight: null,
    shoe: "#FFFFFF",
    shoeFar: "#B6C3D4",
    shoeSole: "#D5DFEC",   // soft subtle white-grey sole (won't bleed into #38BDF8 floor line!)
    shoeSoleFar: "#94A3B8",
    shoeStripe: null,
    outline: "#0E141C",
    guide: "#38BDF8",
    target: "#22C55E",
    wall: "#263344",
    wallEdge: "#38BDF8",
  };

  const deg = (d) => (d * Math.PI) / 180;
  const lerp = (a, b, u) => a + (b - a) * u;
  const clamp = (x, lo, hi) => Math.max(lo, Math.min(hi, x));
  const easeInOutCubic = (u) => {
    const x = clamp(u, 0, 1);
    return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
  };
  const easeOutCubic = (u) => 1 - Math.pow(1 - clamp(u, 0, 1), 3);
  const easeInCubic = (u) => Math.pow(clamp(u, 0, 1), 3);
  const easeInOutSine = (u) => -(Math.cos(Math.PI * clamp(u, 0, 1)) - 1) / 2;
  const lerpPt = (a, b, u) => ({ x: lerp(a.x, b.x, u), y: lerp(a.y, b.y, u) });
  const dist = (a, b) => Math.hypot(b.x - a.x, b.y - a.y);

  // Analytical 2-bone IK solver: returns elbow/knee joint given root A, target B, lengths l1, l2, bendDir (+1 or -1)
  function solveIK(A, B, l1, l2, bendDir = 1) {
    const dx = B.x - A.x;
    const dy = B.y - A.y;
    const rawD = Math.hypot(dx, dy) || 0.001;
    const maxD = l1 + l2 - 0.5;
    const minD = Math.abs(l1 - l2) + 0.5;
    const d = clamp(rawD, minD, maxD);
    const ux = dx / rawD, uy = dy / rawD;
    const a = (l1 * l1 - l2 * l2 + d * d) / (2 * d);
    const h = Math.sqrt(Math.max(0, l1 * l1 - a * a));
    const midX = A.x + ux * a;
    const midY = A.y + uy * a;
    return { x: midX - uy * h * bendDir, y: midY + ux * h * bendDir };
  }

  function el(tag, attrs, parent) {
    const n = document.createElementNS("http://www.w3.org/2000/svg", tag);
    for (const [k, v] of Object.entries(attrs || {})) {
      if (v !== null && v !== undefined) n.setAttribute(k, String(v));
    }
    if (parent) parent.appendChild(n);
    return n;
  }

  // Smooth tapered capsule (outward rounded endcaps guaranteed, sweep-flag=0)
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

  function drawCapsule(parent, a, b, r1, r2, fill, strokeColor = P.outline, strokeWidth = 1.8) {
    const d = limbPath(a.x, a.y, b.x, b.y, r1, r2);
    if (strokeColor) {
      el("path", { d, fill: strokeColor, stroke: strokeColor, "stroke-width": strokeWidth, "stroke-linejoin": "round" }, parent);
    }
    el("path", { d, fill }, parent);
  }

  function drawBackdrop(svg, floorY = FLOOR_Y, x1 = 44, x2 = 468) {
    svg.innerHTML = "";
    svg.setAttribute("viewBox", "0 0 512 512");
    el("rect", { x: 0, y: 0, width: 512, height: 512, fill: P.bg }, svg);
    const stage = el("g", { id: "scene-root" }, svg);
    el("line", {
      x1, y1: floorY, x2, y2: floorY,
      stroke: P.floor, "stroke-width": P.floorWidth, "stroke-linecap": "round",
    }, stage);
    return stage;
  }

  function drawShadow(parent, cx, rx, opacity = 0.30, floorY = FLOOR_Y) {
    el("ellipse", {
      cx: cx.toFixed(1), cy: (floorY + 4.5).toFixed(1),
      rx: Math.max(8, rx).toFixed(1), ry: 5.2,
      fill: "#000000", opacity: clamp(opacity, 0, 0.45).toFixed(2),
    }, parent);
  }

  // Smooth, clean minimalist athletic sneaker — balanced proportions, zero clutter, exact floor grounding!
  // Collar sits at local (0, 2); flat sole sits at local y = +L.ankleH (18); heel x = -11, toe x = +26.
  function drawSneaker(parent, ankle, rotDeg = 0, isFar = false, flipX = false) {
    const sc = flipX ? " scale(-1 1)" : "";
    const g = el("g", {
      transform: `translate(${ankle.x.toFixed(1)} ${ankle.y.toFixed(1)}) rotate(${rotDeg.toFixed(1)})${sc}`,
    }, parent);
    const d =
      "M -9.5 1.5 " +
      "C -3.5 5 3.5 5 9.5 1.5 " +
      "C 14.5 6.5 19.5 9.5 23.5 11 " +
      "C 26.2 12 27.0 14.8 26.6 18 " +
      "L -11.0 18 " +
      "C -12.2 13.5 -11.8 6.5 -9.5 1.5 Z";
    el("path", { d, fill: isFar ? P.shoeFar : P.shoe }, g);
    el("path", {
      d: "M -11.1 14.8 L 26.7 14.8 L 26.6 18 L -11.0 18 Z",
      fill: isFar ? P.shoeSoleFar : P.shoeSole,
    }, g);
  }

  // Smooth front-view symmetrical minimalist sneaker
  function drawFrontSneaker(parent, ankle, isFar = false) {
    const g = el("g", { transform: `translate(${ankle.x.toFixed(1)} ${ankle.y.toFixed(1)})` }, parent);
    const d =
      "M -10.5 1.5 " +
      "L 10.5 1.5 " +
      "C 14.0 6.5 14.8 12.8 14.2 18 " +
      "L -14.2 18 " +
      "C -14.8 12.8 -14.0 6.5 -10.5 1.5 Z";
    el("path", { d, fill: isFar ? P.shoeFar : P.shoe }, g);
    el("path", {
      d: "M -14.3 14.8 L 14.3 14.8 L 14.2 18 L -14.2 18 Z",
      fill: isFar ? P.shoeSoleFar : P.shoeSole,
    }, g);
  }

  // Clean athletic torso from hip -> shoulder (side profile)
  function drawTorsoSide(parent, hip, shoulder, breathPx = 0, frontSign = 1) {
    const dx = shoulder.x - hip.x;
    const dy = shoulder.y - hip.y;
    const len = Math.hypot(dx, dy) || 1;
    const ux = dx / len, uy = dy / len;
    const fx = -uy * frontSign, fy = ux * frontSign;

    const waistH = 10;
    const wWaistB = 14.5, wWaistF = 14.5;
    const wMidB = 13.8, wMidF = 16.0 + breathPx;
    const wShB = 16.0, wShF = 17.5 + breathPx * 1.1;

    const wb = { x: hip.x - fx * wWaistB + ux * waistH, y: hip.y - fy * wWaistB + uy * waistH };
    const wf = { x: hip.x + fx * wWaistF + ux * waistH, y: hip.y + fy * wWaistF + uy * waistH };
    const wMidCtrl = { x: hip.x + ux * (waistH - 5), y: hip.y + uy * (waistH - 5) };
    const mid = lerpPt(hip, shoulder, 0.54);
    const mb = { x: mid.x - fx * wMidB, y: mid.y - fy * wMidB };
    const mf = { x: mid.x + fx * wMidF, y: mid.y + fy * wMidF };
    const sb = { x: shoulder.x - fx * wShB + ux * 1, y: shoulder.y - fy * wShB + uy * 1 };
    const sf = { x: shoulder.x + fx * wShF + ux * 1, y: shoulder.y + fy * wShF + uy * 1 };
    const sbTop = { x: shoulder.x - fx * 9 + ux * 11, y: shoulder.y - fy * 9 + uy * 11 };
    const sfTop = { x: shoulder.x + fx * 10 + ux * 11, y: shoulder.y + fy * 10 + uy * 11 };
    const top = { x: shoulder.x + ux * 14, y: shoulder.y + uy * 14 };

    const d =
      `M ${wb.x.toFixed(1)} ${wb.y.toFixed(1)} ` +
      `Q ${mb.x.toFixed(1)} ${mb.y.toFixed(1)} ${sb.x.toFixed(1)} ${sb.y.toFixed(1)} ` +
      `Q ${sbTop.x.toFixed(1)} ${sbTop.y.toFixed(1)} ${top.x.toFixed(1)} ${top.y.toFixed(1)} ` +
      `Q ${sfTop.x.toFixed(1)} ${sfTop.y.toFixed(1)} ${sf.x.toFixed(1)} ${sf.y.toFixed(1)} ` +
      `Q ${mf.x.toFixed(1)} ${mf.y.toFixed(1)} ${wf.x.toFixed(1)} ${wf.y.toFixed(1)} ` +
      `Q ${wMidCtrl.x.toFixed(1)} ${wMidCtrl.y.toFixed(1)} ${wb.x.toFixed(1)} ${wb.y.toFixed(1)} Z`;

    el("path", { d, fill: P.shirt }, parent);
    el("line", {
      x1: wb.x.toFixed(1), y1: wb.y.toFixed(1),
      x2: wf.x.toFixed(1), y2: wf.y.toFixed(1),
      stroke: P.shirtHem, "stroke-width": 1.8, "stroke-linecap": "round", opacity: 0.62,
    }, parent);
  }

  function drawPelvisSide(parent, hip, shoulder, frontSign = 1) {
    const dx = shoulder.x - hip.x;
    const dy = shoulder.y - hip.y;
    const len = Math.hypot(dx, dy) || 1;
    const ux = dx / len, uy = dy / len;
    const fx = -uy * frontSign, fy = ux * frontSign;

    const p1 = { x: hip.x - fx * 15.5 + ux * 14, y: hip.y - fy * 15.5 + uy * 14 };
    const p2 = { x: hip.x + fx * 15.5 + ux * 14, y: hip.y + fy * 15.5 + uy * 14 };
    const p3 = { x: hip.x + fx * 16.0 - ux * 14, y: hip.y + fy * 16.0 - uy * 14 };
    const bot = { x: hip.x - ux * 18.0, y: hip.y - uy * 18.0 };
    const glute = { x: hip.x - fx * 19.5 - ux * 3, y: hip.y - fy * 19.5 - uy * 3 };

    const d =
      `M ${p1.x.toFixed(1)} ${p1.y.toFixed(1)} ` +
      `L ${p2.x.toFixed(1)} ${p2.y.toFixed(1)} ` +
      `L ${p3.x.toFixed(1)} ${p3.y.toFixed(1)} ` +
      `Q ${bot.x.toFixed(1)} ${bot.y.toFixed(1)} ${glute.x.toFixed(1)} ${glute.y.toFixed(1)} ` +
      `Q ${glute.x.toFixed(1)} ${glute.y.toFixed(1)} ${p1.x.toFixed(1)} ${p1.y.toFixed(1)} Z`;

    el("path", { d, fill: P.shorts }, parent);
  }

  // Clean, smooth, uncluttered side-profile head + soft rounded athletic bun/ponytail
  // Uses SVG clipPath on the hair cap so mathematically ZERO skin slits ever appear!
  let _headClipSeq = 0;
  function drawSideHead(parent, neckBase, head, headPitchDeg = 0, _ptLagDeg = -10, flipX = false, supine = false) {
    const f = flipX ? -1 : 1;
    drawCapsule(parent, neckBase, { x: head.x - f * 1, y: head.y + 6 }, 7.6, 6.8, P.skin, null);

    const sc = flipX ? " scale(-1 1)" : "";
    const rot = flipX ? -(headPitchDeg + 14) : (headPitchDeg + 14);
    const g = el("g", { transform: `translate(${head.x.toFixed(1)} ${head.y.toFixed(1)}) rotate(${rot.toFixed(1)})${sc}` }, parent);

    // Smooth compact rounded athletic bun (drawn on upper-left crown when supine so NEVER below floor!)
    if (supine) {
      el("circle", { cx: -21.5, cy: -10.0, r: 9.0, fill: P.hair },
        el("g", { transform: `translate(${head.x.toFixed(1)} ${head.y.toFixed(1)})` }, parent)
      );
      el("circle", { cx: 0, cy: 0, r: 22.6, fill: P.skin }, g);
      const cid = `hf-sh-${++_headClipSeq}`;
      const defs = el("defs", {}, g);
      const cp = el("clipPath", { id: cid }, defs);
      el("circle", { cx: 0, cy: 0, r: 23.3 }, cp);
      el("path", {
        d: "M -30 8 L -30 -30 L 30 -30 L 20 -11 C 10 -12 0 -9 -7 -3 C -14 3 -20 8 -30 8 Z",
        fill: P.hair,
        "clip-path": `url(#${cid})`,
      }, g);
      return;
    }

    el("circle", { cx: -23.0, cy: -7.5, r: 9.2, fill: P.hair }, g);

    // Clip hair cap slightly wider (23.3) than skin base (22.6) -> zero sub-pixel skin fringe!
    const cid = `hf-sh-${++_headClipSeq}`;
    const defs = el("defs", {}, g);
    const cp = el("clipPath", { id: cid }, defs);
    el("circle", { cx: 0, cy: 0, r: 23.3 }, cp);

    el("circle", { cx: 0, cy: 0, r: 22.6, fill: P.skin }, g);
    el("path", {
      d: "M -30 8 L -30 -30 L 30 -30 L 20 -11 C 10 -12 0 -9 -7 -3 C -14 3 -20 8 -30 8 Z",
      fill: P.hair,
      "clip-path": `url(#${cid})`,
    }, g);
  }

  // Clean, smooth, uncluttered front-facing athletic head + integrated rounded crown bun
  function drawFrontHead(parent, neckBase, head, tiltDeg = 0) {
    drawCapsule(parent, neckBase, { x: head.x, y: head.y + 7 }, 8.0, 7.2, P.skin, null);
    const g = el("g", { transform: `translate(${head.x.toFixed(1)} ${head.y.toFixed(1)}) rotate(${tiltDeg.toFixed(1)})` }, parent);

    el("circle", { cx: 0, cy: -24.0, r: 8.8, fill: P.hair }, g);

    const cid = `hf-fh-${++_headClipSeq}`;
    const defs = el("defs", {}, g);
    const cp = el("clipPath", { id: cid }, defs);
    el("circle", { cx: 0, cy: 0, r: 23.3 }, cp);

    // Slightly smaller skin circle (22.5) under slightly larger clipped hair (23.3) -> razor clean outer curve!
    el("circle", { cx: 0, cy: 0, r: 22.5, fill: P.skin }, g);
    el("path", {
      d: "M -30 -30 L 30 -30 L 30 -2 C 18 -10 8 -13 0 -10.5 C -8 -13 -18 -10 -30 -2 Z",
      fill: P.hair,
      "clip-path": `url(#${cid})`,
    }, g);
  }

  function drawSideLeg(parent, hip, knee, ankle, isFar = false, footRot = 0, flipX = false) {
    const skinC = isFar ? P.skinFar : P.skin;
    const shortC = isFar ? P.shortsFar : P.shorts;
    // Smooth clean skin leg running cleanly straight into minimalist sneaker (no lumpy sock bulb, no harsh outlines!)
    drawCapsule(parent, knee, ankle, isFar ? 11.2 : 11.8, isFar ? 7.2 : 7.5, skinC, null);
    drawCapsule(parent, hip, knee, isFar ? 15.8 : 16.5, isFar ? 11.6 : 12.2, skinC, null);
    drawCapsule(parent, hip, lerpPt(hip, knee, 0.64), isFar ? 16.5 : 17.5, isFar ? 13.5 : 14.0, shortC, null);
    drawSneaker(parent, ankle, footRot, isFar, flipX);
  }

  function drawSideArm(parent, shoulder, elbow, wrist, isFar = false) {
    const skinC = isFar ? P.skinFar : P.skin;
    const shirtC = isFar ? P.shirtFar : P.shirt;
    drawCapsule(parent, shoulder, elbow, isFar ? 10.2 : 10.6, isFar ? 7.6 : 7.8, skinC, null);
    drawCapsule(parent, elbow, wrist, isFar ? 7.6 : 7.8, isFar ? 5.6 : 5.8, skinC, null);
    drawCapsule(parent, shoulder, lerpPt(shoulder, elbow, 0.54), isFar ? 12.0 : 12.4, isFar ? 10.5 : 10.8, shirtC, null);
    el("circle", { cx: wrist.x, cy: wrist.y, r: 6.2, fill: skinC }, parent);
  }

  // Coach Guide primitives (strictly zero text/numbers!)
  function drawAngleArc(parent, A, B, C, radius = 30, color = P.guide, opacity = 0.9, dashedRays = true) {
    const a1 = Math.atan2(A.y - B.y, A.x - B.x);
    const a2 = Math.atan2(C.y - B.y, C.x - B.x);
    let diff = a2 - a1;
    while (diff > Math.PI) diff -= Math.PI * 2;
    while (diff < -Math.PI) diff += Math.PI * 2;
    const sweep = diff >= 0 ? 1 : 0;
    const p1 = { x: B.x + Math.cos(a1) * radius, y: B.y + Math.sin(a1) * radius };
    const p2 = { x: B.x + Math.cos(a2) * radius, y: B.y + Math.sin(a2) * radius };

    if (dashedRays) {
      el("line", { x1: A.x, y1: A.y, x2: B.x, y2: B.y, stroke: color, "stroke-width": 1.6, "stroke-dasharray": "4 4", opacity: opacity * 0.78 }, parent);
      el("line", { x1: B.x, y1: B.y, x2: C.x, y2: C.y, stroke: color, "stroke-width": 1.6, "stroke-dasharray": "4 4", opacity: opacity * 0.78 }, parent);
    }
    el("path", {
      d: `M ${p1.x.toFixed(1)} ${p1.y.toFixed(1)} A ${radius} ${radius} 0 0 ${sweep} ${p2.x.toFixed(1)} ${p2.y.toFixed(1)}`,
      fill: "none", stroke: color, "stroke-width": 3.2, "stroke-linecap": "round", opacity,
    }, parent);
    drawJointDots(parent, [A, B, C], color, opacity);
  }

  function drawJointDots(parent, pts, color = P.guide, opacity = 0.95) {
    for (const pt of pts) {
      el("circle", { cx: pt.x.toFixed(1), cy: pt.y.toFixed(1), r: 3.6, fill: color, opacity }, parent);
      el("circle", { cx: pt.x.toFixed(1), cy: pt.y.toFixed(1), r: 1.5, fill: P.bg, opacity: opacity * 0.92 }, parent);
    }
  }

  function drawDashedLine(parent, a, b, color = P.guide, opacity = 0.75, width = 2.6, dash = "6 6") {
    el("line", {
      x1: a.x.toFixed(1), y1: a.y.toFixed(1),
      x2: b.x.toFixed(1), y2: b.y.toFixed(1),
      stroke: color, "stroke-width": width, "stroke-dasharray": dash, "stroke-linecap": "round", opacity,
    }, parent);
  }

  function drawMuscleGlow(parent, a, b, width = 8, opacity = 0.28) {
    el("line", {
      x1: a.x.toFixed(1), y1: a.y.toFixed(1),
      x2: b.x.toFixed(1), y2: b.y.toFixed(1),
      stroke: P.target, "stroke-width": width, "stroke-linecap": "round", opacity,
    }, parent);
  }

  function armFromShoulder(shoulder, fwdDeg, elbowBendDeg) {
    const elbow = {
      x: shoulder.x + Math.sin(deg(fwdDeg)) * L.upperArm,
      y: shoulder.y + Math.cos(deg(fwdDeg)) * L.upperArm,
    };
    const wrist = {
      x: elbow.x + Math.sin(deg(fwdDeg + elbowBendDeg)) * L.forearm,
      y: elbow.y + Math.cos(deg(fwdDeg + elbowBendDeg)) * L.forearm,
    };
    return { elbow, wrist };
  }

  return {
    FLOOR_Y, L, P, deg, lerp, clamp, easeInOutCubic, easeOutCubic, easeInCubic, easeInOutSine,
    lerpPt, dist, solveIK, el, limbPath, drawCapsule, drawBackdrop, drawShadow,
    drawSneaker, drawFrontSneaker, drawTorsoSide, drawPelvisSide, drawSideHead, drawFrontHead,
    drawSideLeg, drawSideArm, drawAngleArc, drawJointDots, drawDashedLine, drawMuscleGlow,
    armFromShoulder,
  };
})();
