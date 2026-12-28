import React from "react";
import { spring, useCurrentFrame, useVideoConfig } from "remotion";
import { ReelsSafeZone } from "../shared/ReelsSafeZone";
import { RealisticIndiaMap } from "../shared/RealisticIndiaMap";

export const Scene1_WhatIsLogistra: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cardSpring = spring({
    frame,
    fps,
    config: { damping: 11, mass: 0.6 },
  });

  const solutionSpring = spring({
    frame: frame - 230,
    fps,
    config: { damping: 12, mass: 0.5 },
  });

  const stampSpring = spring({
    frame: frame - 680,
    fps,
    config: { damping: 9, mass: 0.4 },
  });

  return (
    <ReelsSafeZone style={{ justifyContent: "center", fontFamily: "system-ui, sans-serif" }}>
      {/* Scrapbook Container */}
      <div
        style={{
          transform: `scale(${Math.max(0, cardSpring)}) rotate(-0.5deg)`,
          background: "#FFFFFF",
          padding: "28px 24px 32px",
          borderRadius: 22,
          boxShadow: "0 25px 60px rgba(50, 40, 30, 0.16)",
          width: "100%",
          maxWidth: 900,
          position: "relative",
          border: "3px solid #CBD5E1",
        }}
      >
        {/* Yellow Washi Tape */}
        <div
          style={{
            position: "absolute",
            top: -18,
            left: "50%",
            transform: "translateX(-50%) rotate(1deg)",
            width: 220,
            height: 38,
            background: "rgba(250, 204, 21, 0.88)",
            border: "1px dashed rgba(202, 138, 4, 0.6)",
          }}
        />

        {/* Section Header */}
        <div style={{ textAlign: "center", marginBottom: 12 }}>
          <span
            style={{
              background: "#F1F5F9",
              color: "#334155",
              border: "1.5px dashed #64748B",
              padding: "5px 18px",
              borderRadius: 6,
              fontSize: 14,
              fontWeight: 800,
              letterSpacing: 2,
              textTransform: "uppercase",
              display: "inline-block",
            }}
          >
            📦 PART 1: THE CORE CONCEPT
          </span>
          <h1
            style={{
              fontSize: 40,
              fontWeight: 900,
              color: "#0F172A",
              lineHeight: 1.15,
              margin: "8px 0 0",
            }}
          >
            Logistra Aakhir Hai Kya?
          </h1>
        </div>

        {/* Realistic Eastern India Map */}
        <div
          style={{
            height: 360,
            width: "100%",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            background: "#F8FAFC",
            borderRadius: 16,
            border: "2px solid #E2E8F0",
            position: "relative",
            overflow: "hidden",
            marginBottom: 14,
          }}
        >
          <RealisticIndiaMap
            theme="collage"
            highlightEast={true}
            zoomToEast={true}
            zoomStartFrame={15}
            showFastEastRoute={true}
            showHubs={false}
            width={720}
            height={360}
          />

          {/* Patna East Hub Badge */}
          <div
            style={{
              position: "absolute",
              top: 14,
              right: 14,
              background: "#FFFFFF",
              border: "2px solid #10B981",
              borderRadius: 10,
              padding: "6px 12px",
              boxShadow: "0 4px 12px rgba(16, 185, 129, 0.2)",
            }}
          >
            <div style={{ fontSize: 11, fontWeight: 800, color: "#059669" }}>
              📍 Strategic Regional Hub
            </div>
            <div style={{ fontSize: 14, fontWeight: 900, color: "#065F46" }}>
              Patna (Bihar) • Kolkata (WB)
            </div>
          </div>
        </div>

        {/* Solution Definition Cards */}
        {frame >= 200 && (
          <div
            style={{
              transform: `scale(${Math.max(0, solutionSpring)})`,
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: 12,
              marginBottom: 12,
            }}
          >
            <div
              style={{
                background: "#ECFDF5",
                border: "1.5px solid #A7F3D0",
                borderRadius: 12,
                padding: "12px 14px",
              }}
            >
              <div style={{ fontSize: 12, fontWeight: 800, color: "#059669", textTransform: "uppercase" }}>
                🤝 Shared Fulfillment
              </div>
              <div style={{ fontSize: 15, fontWeight: 800, color: "#065F46", marginTop: 2 }}>
                D2C brands ke best-sellers East mein store karte hain
              </div>
            </div>

            <div
              style={{
                background: "#F0FDF4",
                border: "1.5px solid #BBF7D0",
                borderRadius: 12,
                padding: "12px 14px",
              }}
            >
              <div style={{ fontSize: 12, fontWeight: 800, color: "#166534", textTransform: "uppercase" }}>
                ⚡ Local East Dispatch
              </div>
              <div style={{ fontSize: 15, fontWeight: 800, color: "#14532D", marginTop: 2 }}>
                Order aate hi local warehouse se same-day dispatch
              </div>
            </div>
          </div>
        )}

        {/* Stamped Seal: East Ke Orders East Se */}
        {frame >= 650 && (
          <div
            style={{
              transform: `scale(${Math.max(0, stampSpring)}) rotate(-1deg)`,
              background: "#ECFDF5",
              border: "3px dashed #059669",
              borderRadius: 14,
              padding: "12px 16px",
              textAlign: "center",
              boxShadow: "0 8px 20px rgba(5, 150, 105, 0.15)",
            }}
          >
            <div
              style={{
                fontFamily: "Impact, Charcoal, sans-serif",
                fontSize: 26,
                color: "#059669",
                letterSpacing: 1.5,
              }}
            >
              🏷️ "EAST KE ORDERS... EAST SE. PATNA SE POORE EAST KE LIYE!"
            </div>
          </div>
        )}
      </div>
    </ReelsSafeZone>
  );
};

