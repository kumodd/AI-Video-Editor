import React from "react";
import { spring, useCurrentFrame, useVideoConfig } from "remotion";
import { ReelsSafeZone } from "../shared/ReelsSafeZone";
import { PopUpEffect } from "../shared/PopUpEffect";

export const Scene1_Hook: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const paperSpring = spring({
    frame,
    fps,
    config: { damping: 11, mass: 0.6 },
  });

  const stampSpring = spring({
    frame: frame - 25,
    fps,
    config: { damping: 9, mass: 0.4 },
  });

  return (
    <ReelsSafeZone style={{ justifyContent: "center", fontFamily: "system-ui, sans-serif" }}>
      {/* Ripped Delivery Receipt Card */}
      <div
        style={{
          transform: `scale(${Math.max(0, paperSpring)}) rotate(-1.5deg)`,
          background: "#FFFFFF",
          padding: "36px 32px 48px",
          borderRadius: 12,
          boxShadow: "0 25px 50px rgba(50, 40, 30, 0.2)",
          width: "100%",
          maxWidth: 860,
          position: "relative",
          border: "3px solid #E2E8F0",
        }}
      >
        {/* Yellow Washi Tape on Top */}
        <div
          style={{
            position: "absolute",
            top: -22,
            left: "50%",
            transform: "translateX(-50%) rotate(1deg)",
            width: 200,
            height: 42,
            background: "rgba(251, 191, 36, 0.85)",
            border: "1px dashed rgba(217, 119, 6, 0.6)",
            boxShadow: "0 4px 8px rgba(0,0,0,0.1)",
          }}
        />

        {/* Top Tag */}
        <div style={{ textAlign: "center", marginBottom: 20 }}>
          <span
            style={{
              background: "#FEE2E2",
              color: "#DC2626",
              border: "1px dashed #DC2626",
              padding: "6px 20px",
              borderRadius: 6,
              fontSize: 18,
              fontWeight: 800,
              letterSpacing: 2,
              textTransform: "uppercase",
              display: "inline-block",
            }}
          >
            ⚠️ THE CHECKOUT FRICTION
          </span>
        </div>

        {/* Main Hook Headline */}
        <h1
          style={{
            fontSize: 64,
            fontWeight: 900,
            color: "#0F172A",
            textAlign: "center",
            lineHeight: 1.15,
            margin: "0 0 28px",
          }}
        >
          Checkout Pe Likha Tha:
        </h1>

        {/* Big Stamped Warning Box */}
        <div
          style={{
            transform: `scale(${Math.max(0, stampSpring)}) rotate(1.5deg)`,
            background: "#FEF2F2",
            border: "4px dashed #EF4444",
            borderRadius: 16,
            padding: "24px 28px",
            textAlign: "center",
            boxShadow: "0 10px 25px rgba(239, 68, 68, 0.2)",
          }}
        >
          <div style={{ fontSize: 44, marginBottom: 4 }}>⏳</div>
          <div
            style={{
              fontFamily: "Impact, sans-serif",
              fontSize: 72,
              color: "#DC2626",
              letterSpacing: 3,
            }}
          >
            7 – 9 DAYS
          </div>
          <div
            style={{
              fontSize: 22,
              fontWeight: 800,
              color: "#991B1B",
              marginTop: 4,
              textTransform: "uppercase",
              letterSpacing: 1.5,
            }}
          >
            Estimated Delivery Time
          </div>
        </div>

        {/* Subtitle Sticky */}
        <div
          style={{
            marginTop: 28,
            textAlign: "center",
            fontFamily: "'Courier New', monospace",
            fontSize: 24,
            color: "#64748B",
            fontWeight: 700,
          }}
        >
          ...aur wahin par deal khatam ho gayi.
        </div>
      </div>
    </ReelsSafeZone>
  );
};

