import React from "react";
import { spring, useCurrentFrame, useVideoConfig } from "remotion";
import { ReelsSafeZone } from "../shared/ReelsSafeZone";

export const Scene5_Outro: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cardSpring = spring({
    frame,
    fps,
    config: { damping: 12, mass: 0.7 },
  });

  const ctaSpring = spring({
    frame: frame - 40,
    fps,
    config: { damping: 10, mass: 0.5 },
  });

  return (
    <ReelsSafeZone style={{ justifyContent: "center", fontFamily: "system-ui, sans-serif" }}>
      {/* Scrapbook End Card */}
      <div
        style={{
          transform: `scale(${Math.max(0, cardSpring)}) rotate(-1deg)`,
          background: "#FFFFFF",
          border: "4px solid #CBD5E1",
          borderRadius: 24,
          padding: "44px 34px",
          width: "100%",
          maxWidth: 900,
          textAlign: "center",
          boxShadow: "0 25px 60px rgba(0,0,0,0.14)",
          position: "relative",
        }}
      >
        {/* Top Washi Tape */}
        <div
          style={{
            position: "absolute",
            top: -20,
            left: "50%",
            transform: "translateX(-50%) rotate(1deg)",
            width: 200,
            height: 38,
            background: "rgba(250, 204, 21, 0.88)",
            border: "1px dashed rgba(202, 138, 4, 0.5)",
          }}
        />

        <div style={{ fontSize: 46, marginBottom: 6 }}>🚀</div>

        {/* Closing Punchline Headlines */}
        <h2
          style={{
            fontFamily: "Impact, sans-serif",
            fontSize: 44,
            letterSpacing: 1.5,
            color: "#DC2626",
            lineHeight: 1.15,
            margin: "0 0 6px",
          }}
        >
          WHAT IS LOGISTRA?
        </h2>
        <h2
          style={{
            fontFamily: "Impact, sans-serif",
            fontSize: 44,
            letterSpacing: 1.5,
            color: "#0F172A",
            lineHeight: 1.15,
            margin: "0 0 20px",
          }}
        >
          FAST EAST DELIVERY. ZERO NEW WAREHOUSE.
        </h2>

        {/* Brand Reveal Box */}
        <div
          style={{
            background: "#F8FAFC",
            border: "2px solid #E2E8F0",
            borderRadius: 16,
            padding: "18px 28px",
            marginBottom: 20,
          }}
        >
          <div
            style={{
              fontFamily: "Impact, sans-serif",
              fontSize: 66,
              letterSpacing: 3,
              color: "#1E293B",
              lineHeight: 1,
            }}
          >
            LOGISTRA
          </div>
          <div
            style={{
              fontSize: 22,
              fontWeight: 800,
              color: "#D97706",
              letterSpacing: 1.5,
              marginTop: 6,
            }}
          >
            logistra.in
          </div>
        </div>

        {/* Brand Tagline Note */}
        <div
          style={{
            background: "#ECFDF5",
            border: "2px dashed #10B981",
            borderRadius: 12,
            padding: "12px 24px",
            display: "inline-block",
            fontFamily: "'Marker Felt', cursive, sans-serif",
            fontSize: 26,
            color: "#065F46",
          }}
        >
          🏷️ "East ke orders, East se. Patna se, poore East ke liye!"
        </div>
      </div>

      {/* Social Follow / DM CTA Button */}
      <div
        style={{
          transform: `scale(${Math.max(0, ctaSpring)}) rotate(0.5deg)`,
          marginTop: 24,
          background: "#0F172A",
          border: "3px solid #10B981",
          color: "#FFFFFF",
          padding: "16px 36px",
          borderRadius: 40,
          boxShadow: "0 15px 30px rgba(0,0,0,0.2)",
          fontSize: 20,
          fontWeight: 900,
          letterSpacing: 1.5,
          textTransform: "uppercase",
          textAlign: "center",
        }}
      >
        💬 East Mein Expand Karna Hai? DM "LOGISTRA" Karo
      </div>

      {/* Required Footnote */}
      <div
        style={{
          marginTop: 14,
          fontSize: 12,
          color: "#64748B",
          fontFamily: "'Courier New', monospace",
          textAlign: "center",
        }}
      >
        Illustrative. Dedicated storage and SLAs governed by partner agreement.
      </div>
    </ReelsSafeZone>
  );
};

