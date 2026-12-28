import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import indiaMapData from "@svg-maps/india";

export interface RealisticIndiaMapProps {
  theme?: "dark" | "collage" | "cleantech";
  showHubs?: boolean;
  highlightEast?: boolean;
  zoomToEast?: boolean;
  zoomStartFrame?: number;
  showLongRoute?: boolean;
  showFastEastRoute?: boolean;
  showGujaratRoundTrip?: boolean;
  roundTripStage?: "forward" | "rejected" | "return";
  width?: number | string;
  height?: number | string;
}

// Authentic Eastern India State IDs from @svg-maps/india
export const EASTERN_STATE_IDS = new Set([
  "br", // Bihar (Patna)
  "wb", // West Bengal (Kolkata)
  "jh", // Jharkhand
  "or", // Odisha
  "as", // Assam
  "sk", // Sikkim
  "ml", // Meghalaya
  "tr", // Tripura
  "mn", // Manipur
  "mz", // Mizoram
  "nl", // Nagaland
  "ar", // Arunachal Pradesh
]);

// Pinpoint Coordinates on the 612x696 India Map
export const MAP_COORDS = {
  gujarat: { x: 105, y: 345 },
  delhi: { x: 187, y: 211 },
  mumbai: { x: 140, y: 430 },
  bengaluru: { x: 195, y: 555 },
  patna: { x: 366, y: 279 },
  kolkata: { x: 415, y: 350 },
};

export const RealisticIndiaMap: React.FC<RealisticIndiaMapProps> = ({
  theme = "dark",
  showHubs = true,
  highlightEast = false,
  zoomToEast = false,
  zoomStartFrame = 0,
  showLongRoute = false,
  showFastEastRoute = false,
  showGujaratRoundTrip = false,
  roundTripStage = "forward",
  width = 740,
  height = 840,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Entrance spring
  const entranceScale = spring({
    frame,
    fps,
    config: { damping: 14, mass: 0.8 },
  });

  // Smooth Zoom Animation into Eastern India
  const zoomFrame = frame - zoomStartFrame;
  const zoomSpring = zoomToEast
    ? spring({
        frame: zoomFrame,
        fps,
        config: { damping: 18, mass: 1.1 },
      })
    : 0;

  // Zoom scale: from 1.0x to 1.6x, panning towards Eastern India center
  const zoomScale = interpolate(zoomSpring, [0, 1], [1, 1.55]);
  const panX = interpolate(zoomSpring, [0, 1], [0, -70]);
  const panY = interpolate(zoomSpring, [0, 1], [0, 25]);

  const pulse = Math.sin(frame / 6) * 0.18 + 1;
  const pulseSlow = Math.sin(frame / 10) * 0.25 + 1;

  // Transit route animation
  const routeProgress = interpolate(frame % 75, [0, 65], [0, 1], {
    extrapolateRight: "clamp",
  });

  // Quadratic Bezier interpolation for long transit route
  const t = routeProgress;
  const p0 = MAP_COORDS.mumbai;
  const p1 = { x: 250, y: 310 };
  const p2 = MAP_COORDS.patna;
  const truckX = (1 - t) * (1 - t) * p0.x + 2 * (1 - t) * t * p1.x + t * t * p2.x;
  const truckY = (1 - t) * (1 - t) * p0.y + 2 * (1 - t) * t * p1.y + t * t * p2.y;

  // Theme-based Color Palettes
  const isCollage = theme === "collage";
  const isCleanTech = theme === "cleantech";

  const defaultFill = isCollage ? "#F8FAFC" : isCleanTech ? "#0C121E" : "#111A2E";
  const defaultStroke = isCollage ? "#94A3B8" : isCleanTech ? "rgba(255,255,255,0.08)" : "#1E2E4A";

  const eastFill = isCollage
    ? "#FEF08A"
    : isCleanTech
    ? "rgba(99, 102, 241, 0.28)"
    : "rgba(0, 229, 255, 0.28)";

  const eastStroke = isCollage
    ? "#CA8A04"
    : isCleanTech
    ? "#818CF8"
    : "#00E5FF";

  const eastTextColor = isCollage
    ? "#854D0E"
    : isCleanTech
    ? "#A5B4FC"
    : "#00E5FF";

  return (
    <div
      style={{
        position: "relative",
        width,
        height,
        margin: "0 auto",
        transform: `scale(${entranceScale})`,
        overflow: "hidden",
      }}
    >
      <div
        style={{
          width: "100%",
          height: "100%",
          transform: `scale(${zoomScale}) translate(${panX}px, ${panY}px)`,
          transformOrigin: "58% 40%", // Center on Eastern India
          transition: "transform 0.1s linear",
        }}
      >
        <svg
          viewBox="0 0 612 696"
          width="100%"
          height="100%"
          style={{
            filter: isCollage
              ? "drop-shadow(0 15px 30px rgba(0, 0, 0, 0.15))"
              : "drop-shadow(0 25px 50px rgba(0, 0, 0, 0.7))",
          }}
        >
          <defs>
            <filter id={`eastGlow-${theme}`} x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="5" result="blur" />
              <feComposite in="SourceGraphic" in2="blur" operator="over" />
            </filter>
          </defs>

          {/* 1. Realistic India States & Boundaries */}
          <g id="states">
            {indiaMapData.locations.map((loc) => {
              const isEast = EASTERN_STATE_IDS.has(loc.id);
              const isHighlighted = highlightEast && isEast;

              let fillColor = defaultFill;
              let strokeColor = defaultStroke;
              let strokeWidth = isCollage ? 1.2 : 1;

              if (isHighlighted) {
                fillColor = eastFill;
                strokeColor = eastStroke;
                strokeWidth = isCollage ? 2.5 : 2;
              } else if (isEast) {
                fillColor = isCollage ? "#F1F5F9" : isCleanTech ? "#101827" : "#15233D";
                strokeColor = isCollage ? "#64748B" : isCleanTech ? "rgba(255,255,255,0.12)" : "#243B61";
              }

              return (
                <path
                  key={loc.id}
                  d={loc.path}
                  fill={fillColor}
                  stroke={strokeColor}
                  strokeWidth={strokeWidth}
                  style={{
                    filter: isHighlighted && !isCollage ? `url(#eastGlow-${theme})` : undefined,
                  }}
                />
              );
            })}
          </g>

          {/* 2. Long Transit Bottleneck Route */}
          {showLongRoute && (
            <g id="longRoute">
              <path
                d={`M ${MAP_COORDS.mumbai.x},${MAP_COORDS.mumbai.y} Q ${p1.x},${p1.y} ${MAP_COORDS.patna.x},${MAP_COORDS.patna.y}`}
                fill="none"
                stroke="#EF4444"
                strokeWidth={isCollage ? 4 : 4}
                strokeDasharray="8 6"
                strokeDashoffset={-frame * 3}
              />
              <path
                d={`M ${MAP_COORDS.delhi.x},${MAP_COORDS.delhi.y} L ${MAP_COORDS.patna.x},${MAP_COORDS.patna.y}`}
                fill="none"
                stroke="#EF4444"
                strokeWidth="3"
                strokeDasharray="6 6"
                strokeDashoffset={-frame * 3}
                opacity={0.6}
              />
              <circle
                cx={truckX}
                cy={truckY}
                r="7"
                fill="#EF4444"
                style={{ filter: "drop-shadow(0 0 8px #EF4444)" }}
              />
              <text
                x={truckX + 10}
                y={truckY + 4}
                fill="#FCA5A5"
                fontSize="12"
                fontWeight="800"
              >
                1,800+ km
              </text>
            </g>
          )}

          {/* 3. Gujarat to Patna Round Trip (Reel 5) */}
          {showGujaratRoundTrip && (
            <g id="gujaratRoundTrip">
              {/* Forward Route: Gujarat -> Patna */}
              <path
                d={`M ${MAP_COORDS.gujarat.x},${MAP_COORDS.gujarat.y} Q 230,230 ${MAP_COORDS.patna.x},${MAP_COORDS.patna.y}`}
                fill="none"
                stroke="#DC2626"
                strokeWidth={isCollage ? 4.5 : 4}
                strokeDasharray="8 6"
                strokeDashoffset={-frame * 3}
              />

              {/* Reverse Return Route: Patna -> Gujarat (visible when rejected/return) */}
              {(roundTripStage === "rejected" || roundTripStage === "return") && (
                <path
                  d={`M ${MAP_COORDS.patna.x},${MAP_COORDS.patna.y} Q 240,390 ${MAP_COORDS.gujarat.x},${MAP_COORDS.gujarat.y}`}
                  fill="none"
                  stroke="#BE123C"
                  strokeWidth={isCollage ? 4.5 : 4}
                  strokeDasharray="8 6"
                  strokeDashoffset={frame * 3}
                  opacity={0.85}
                />
              )}

              {/* Gujarat Pin */}
              <g transform={`translate(${MAP_COORDS.gujarat.x}, ${MAP_COORDS.gujarat.y})`}>
                <circle r="7" fill="#DC2626" stroke="#FFFFFF" strokeWidth="2" />
                <text x="-90" y="5" fill="#1E293B" fontSize="13" fontWeight="900">
                  🏭 Gujarat
                </text>
                <text x="-90" y="18" fill="#64748B" fontSize="10" fontWeight="700">
                  Origin (0 km)
                </text>
              </g>

              {/* Patna Pin */}
              <g transform={`translate(${MAP_COORDS.patna.x}, ${MAP_COORDS.patna.y})`}>
                <circle r="8" fill="#E11D48" stroke="#FFFFFF" strokeWidth="2.5" />
                <text x="14" y="4" fill="#1E293B" fontSize="14" fontWeight="900">
                  📍 Patna
                </text>
                <text x="14" y="18" fill="#DC2626" fontSize="11" fontWeight="800">
                  2,000 km Away
                </text>
              </g>

              {/* Forward label */}
              <rect x="200" y="210" width="130" height="24" rx="4" fill="#FFFFFF" stroke="#DC2626" strokeWidth="1.5" />
              <text x="210" y="226" fill="#DC2626" fontSize="11" fontWeight="800">
                ➡️ 2,000 KM (Forward)
              </text>

              {/* Return label */}
              {(roundTripStage === "rejected" || roundTripStage === "return") && (
                <g>
                  <rect x="200" y="360" width="130" height="24" rx="4" fill="#FFF1F2" stroke="#BE123C" strokeWidth="1.5" />
                  <text x="210" y="376" fill="#BE123C" fontSize="11" fontWeight="800">
                    ⬅️ 2,000 KM (Return)
                  </text>
                </g>
              )}
            </g>
          )}

          {/* 4. Fast Local East Route */}
          {showFastEastRoute && (
            <g id="fastRoute">
              <path
                d={`M ${MAP_COORDS.patna.x},${MAP_COORDS.patna.y} L ${MAP_COORDS.kolkata.x},${MAP_COORDS.kolkata.y}`}
                fill="none"
                stroke="#10B981"
                strokeWidth="5"
                strokeDasharray="6 4"
                strokeDashoffset={-frame * 5}
              />
              <circle
                cx={(MAP_COORDS.patna.x + MAP_COORDS.kolkata.x) / 2}
                cy={(MAP_COORDS.patna.y + MAP_COORDS.kolkata.y) / 2}
                r="7"
                fill="#10B981"
                style={{ filter: "drop-shadow(0 0 10px #10B981)" }}
              />
              <text
                x={MAP_COORDS.kolkata.x + 12}
                y={MAP_COORDS.kolkata.y + 4}
                fill="#34D399"
                fontSize="12"
                fontWeight="800"
              >
                ⚡ 24-48h Local East Delivery
              </text>
            </g>
          )}

          {/* 4. Metro D2C Hub Pins */}
          {showHubs && (
            <g id="metroHubs">
              {isCollage ? (
                <>
                  <g transform={`translate(${MAP_COORDS.delhi.x}, ${MAP_COORDS.delhi.y})`}>
                    <text fontSize="26" x="-13" y="4">📌</text>
                    <text x="16" y="2" fill="#1E293B" fontSize="14" fontWeight="800">Delhi Hub</text>
                  </g>
                  <g transform={`translate(${MAP_COORDS.mumbai.x}, ${MAP_COORDS.mumbai.y})`}>
                    <text fontSize="26" x="-13" y="4">📌</text>
                    <text x="-85" y="2" fill="#1E293B" fontSize="14" fontWeight="800">Mumbai Hub</text>
                  </g>
                  <g transform={`translate(${MAP_COORDS.bengaluru.x}, ${MAP_COORDS.bengaluru.y})`}>
                    <text fontSize="26" x="-13" y="4">📌</text>
                    <text x="16" y="2" fill="#1E293B" fontSize="14" fontWeight="800">Bengaluru Hub</text>
                  </g>
                </>
              ) : (
                <>
                  {/* Delhi */}
                  <g transform={`translate(${MAP_COORDS.delhi.x}, ${MAP_COORDS.delhi.y})`}>
                    <circle r={11 * pulse} fill="rgba(249, 115, 22, 0.25)" />
                    <circle r="5" fill="#F97316" stroke="#FFFFFF" strokeWidth="2" />
                    <text x="10" y="4" fill="#E2E8F0" fontSize="13" fontWeight="800">
                      Delhi Hub
                    </text>
                  </g>
                  {/* Mumbai */}
                  <g transform={`translate(${MAP_COORDS.mumbai.x}, ${MAP_COORDS.mumbai.y})`}>
                    <circle r={11 * pulse} fill="rgba(249, 115, 22, 0.25)" />
                    <circle r="5" fill="#F97316" stroke="#FFFFFF" strokeWidth="2" />
                    <text x="-85" y="4" fill="#E2E8F0" fontSize="13" fontWeight="800">
                      Mumbai Hub
                    </text>
                  </g>
                  {/* Bengaluru */}
                  <g transform={`translate(${MAP_COORDS.bengaluru.x}, ${MAP_COORDS.bengaluru.y})`}>
                    <circle r={11 * pulse} fill="rgba(249, 115, 22, 0.25)" />
                    <circle r="5" fill="#F97316" stroke="#FFFFFF" strokeWidth="2" />
                    <text x="10" y="4" fill="#E2E8F0" fontSize="13" fontWeight="800">
                      Bengaluru Hub
                    </text>
                  </g>
                </>
              )}
            </g>
          )}

          {/* 5. Eastern India Strategic Hub (Patna / Bihar) */}
          {(!showGujaratRoundTrip || highlightEast) && (
            <g id="eastHub" transform={`translate(${MAP_COORDS.patna.x}, ${MAP_COORDS.patna.y})`}>
              {isCollage ? (
                <>
                  <text fontSize="30" x="-15" y="5">🎯</text>
                  <text
                    x="18"
                    y="4"
                    fill={highlightEast ? eastTextColor : "#64748B"}
                    fontSize="16"
                    fontWeight="900"
                  >
                    Patna (East Hub)
                  </text>
                </>
              ) : (
                <>
                  <circle
                    r={15 * (highlightEast || showFastEastRoute ? pulseSlow : 1)}
                    fill={
                      highlightEast || showFastEastRoute
                        ? isCleanTech
                          ? "rgba(99, 102, 241, 0.35)"
                          : "rgba(0, 229, 255, 0.35)"
                        : "rgba(100, 116, 139, 0.2)"
                    }
                  />
                  <circle
                    r="7"
                    fill={
                      highlightEast || showFastEastRoute
                        ? isCleanTech
                          ? "#818CF8"
                          : "#00E5FF"
                        : "#64748B"
                    }
                    stroke="#FFFFFF"
                    strokeWidth="2"
                  />
                  <text
                    x="12"
                    y="4"
                    fill={highlightEast || showFastEastRoute ? eastTextColor : "#94A3B8"}
                    fontSize="14"
                    fontWeight="900"
                  >
                    Patna (IIT Patna & East Hub)
                  </text>
                </>
              )}
            </g>
          )}
        </svg>
      </div>
    </div>
  );
};

