import React from "react";
import { spring, useCurrentFrame, useVideoConfig } from "remotion";
import { ReelsSafeZone } from "../shared/ReelsSafeZone";

export const Scene1_Hook: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const hookSpring = spring({
    frame,
    fps,
    config: { damping: 11, mass: 0.6 },
  });

  const quoteSpring = spring({
    frame: frame - 45,
    fps,
    config: { damping: 12, mass: 0.7 },
  });

  const codStampSpring = spring({
    frame: frame - 200,
    fps,
    config: { damping: 9, mass: 0.4 },
  });

  return (
    <ReelsSafeZone style={{ justifyContent: "center", fontFamily: "system-ui, sans-serif" }}>
      {/* Scrapbook Meeting Card */}
      <div
        style={{
          transform: `scale(${Math.max(0, hookSpring)}) rotate(-1deg)`,
          background: "#FFFFFF",
          padding: "36px 32px 42px",
          borderRadius: 20,
          boxShadow: "0 25px 60px rgba(50, 40, 30, 0.18)",
          width: "100%",
          maxWidth: 860,
          position: "relative",
          border: "3px solid #CBD5E1",
        }}
      >
        {/* Yellow Washi Tape on Top */}
        <div
          style={{
            position: "absolute",
            top: -20,
            left: "50%",
            transform: "translateX(-50%) rotate(1.5deg)",
            width: 210,
            height: 40,
            background: "rgba(250, 204, 21, 0.85)",
            border: "1px dashed rgba(202, 138, 4, 0.6)",
          }}
        />

        {/* Meeting Header Badge */}
        <div style={{ textAlign: "center", marginBottom: 20 }}>
          <span
            style={{
              background: "#FEE2E2",
              color: "#DC2626",
              border: "1px dashed #DC2626",
              padding: "6px 20px",
              borderRadius: 6,
              fontSize: 16,
              fontWeight: 800,
              letterSpacing: 2,
              textTransform: "uppercase",
              display: "inline-block",
            }}
          >
            🚨 MONDAY FOUNDER MEETING
          </span>
        </div>

        {/* Hook Question */}
        <h1
          style={{
            fontSize: 58,
            fontWeight: 900,
            color: "#0F172A",
            textAlign: "center",
            lineHeight: 1.15,
            margin: "0 0 24px",
          }}
        >
          "Customers FAKE Hain? <br />
          <span style={{ color: "#DC2626" }}>Pakka?" 🤔</span>
        </h1>

        {/* The Founder Quote Card */}
        <div
          style={{
            transform: `scale(${Math.max(0, quoteSpring)}) rotate(1deg)`,
            background: "#F8FAFC",
            border: "2px solid #E2E8F0",
            borderRadius: 16,
            padding: "24px 26px",
            marginBottom: 20,
            position: "relative",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 12 }}>
            <span style={{ fontSize: 32 }}>👔</span>
            <div>
              <div style={{ fontSize: 20, fontWeight: 800, color: "#1E293B" }}>
                Founder to Growth Team:
              </div>
              <div style={{ fontSize: 15, color: "#64748B" }}>Post-RTO Spike Review</div>
            </div>
          </div>
          <p
            style={{
              fontFamily: "'Courier New', monospace",
              fontSize: 22,
              color: "#334155",
              fontWeight: 700,
              lineHeight: 1.4,
              margin: 0,
            }}
          >
            "Order karke reject kar dete hain... ek kaam karo, COD hi band kar do!"
          </p>
        </div>

        {/* Red Stamp Action at frame 200 */}
        {frame >= 180 && (
          <div
            style={{
              transform: `scale(${Math.max(0, codStampSpring)}) rotate(-6deg)`,
              background: "#FEF2F2",
              border: "3px dashed #DC2626",
              borderRadius: 12,
              padding: "16px 24px",
              textAlign: "center",
            }}
          >
            <span
              style={{
                fontFamily: "Impact, sans-serif",
                fontSize: 32,
                color: "#DC2626",
                letterSpacing: 2,
              }}
            >
              ❌ "COD BAND KAR DO"
            </span>
            <div style={{ color: "#991B1B", fontSize: 16, fontWeight: 700, marginTop: 4 }}>
              Par kya yehi asli problem hai?
            </div>
          </div>
        )}
      </div>
    </ReelsSafeZone>
  );
};

