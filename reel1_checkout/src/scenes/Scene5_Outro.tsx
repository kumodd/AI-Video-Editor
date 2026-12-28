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
    frame: frame - 30,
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
          padding: "48px 38px",
          width: "100%",
          maxWidth: 860,
          textAlign: "center",
          boxShadow: "0 25px 60px rgba(0,0,0,0.14)",
          position: "relative",
        }}
      >
        {/* Washi Tape */}
        <div
          style={{
            position: "absolute",
            top: -20,
            left: "50%",
            transform: "translateX(-50%) rotate(1deg)",
            width: 180,
            height: 38,
            background: "rgba(250, 204, 21, 0.85)",
            border: "1px dashed rgba(202, 138, 4, 0.5)",
          }}
        />

        <div style={{ fontSize: 50, marginBottom: 8 }}>⚡</div>

        {/* Punchline Headline */}
        <h2
          style={{
            fontFamily: "Impact, sans-serif",
            fontSize: 48,
            letterSpacing: 1.5,
            color: "#DC2626",
            lineHeight: 1.15,
            margin: "0 0 8px",
          }}
        >
          THE AD WON THE CLICK.
        </h2>
        <h2
          style={{
            fontFamily: "Impact, sans-serif",
            fontSize: 48,
            letterSpacing: 1.5,
            color: "#0F172A",
            lineHeight: 1.15,
            margin: "0 0 24px",
          }}
        >
          THE DELIVERY DATE LOST THE SALE.
        </h2>

        {/* Brand Reveal */}
        <div
          style={{
            background: "#F8FAFC",
            border: "2px solid #E2E8F0",
            borderRadius: 16,
            padding: "20px 28px",
            marginBottom: 20,
          }}
        >
          <div
            style={{
              fontFamily: "Impact, sans-serif",
              fontSize: 68,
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

        {/* Slogan */}
        <div
          style={{
            background: "#FEF9C3",
            border: "2px dashed #FACC15",
            borderRadius: 12,
            padding: "12px 24px",
            display: "inline-block",
            fontFamily: "'Marker Felt', cursive, sans-serif",
            fontSize: 28,
            color: "#854D0E",
          }}
        >
          📦 "East ke orders... East se!"
        </div>
      </div>

      {/* Social Follow / DM CTA */}
      <div
        style={{
          transform: `scale(${Math.max(0, ctaSpring)}) rotate(1deg)`,
          marginTop: 28,
          background: "#0F172A",
          border: "3px solid #F59E0B",
          color: "#FFFFFF",
          padding: "16px 38px",
          borderRadius: 40,
          boxShadow: "0 15px 30px rgba(0,0,0,0.2)",
          fontSize: 22,
          fontWeight: 900,
          letterSpacing: 2,
          textTransform: "uppercase",
          textAlign: "center",
        }}
      >
        💬 D2C Brand Hain? DM "EAST" to Logistra
      </div>

      {/* Illustrative Legal Safe Zone Note */}
      <div
        style={{
          marginTop: 14,
          fontSize: 14,
          color: "#64748B",
          fontFamily: "'Courier New', monospace",
          textAlign: "center",
        }}
      >
        Illustrative. Actual timelines vary.
      </div>
    </ReelsSafeZone>
  );
};

