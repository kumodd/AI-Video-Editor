import React from "react";
import { spring, useCurrentFrame, useVideoConfig } from "remotion";
import { ReelsSafeZone } from "../shared/ReelsSafeZone";
import { PaperCutout } from "../shared/PaperCutout";

export const Scene16_MasterOutro: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cardSpring = spring({
    frame,
    fps,
    config: { damping: 12, mass: 0.7 },
  });

  const ctaSpring = spring({
    frame: frame - 25,
    fps,
    config: { damping: 10, mass: 0.5 },
  });

  return (
    <ReelsSafeZone style={{ justifyContent: "center", fontFamily: "system-ui, sans-serif" }}>
      <div style={{ transform: `scale(${Math.max(0, cardSpring)}) rotate(-1deg)`, width: "100%", maxWidth: 880 }}>
        <PaperCutout
          paperType="clean"
          rotation={0}
          tapeColor="rgba(250, 204, 21, 0.9)"
          tapePosition="top"
          pin={true}
          pinPosition="top-left"
          pinColor="#059669"
        >
          <div style={{ textAlign: "center" }}>
            <div style={{ fontSize: 44, marginBottom: 4 }}>🚀</div>

            {/* Headlines */}
            <h2
              style={{
                fontFamily: "Impact, sans-serif",
                fontSize: 44,
                letterSpacing: 1.5,
                color: "#DC2626",
                lineHeight: 1.15,
                margin: "0 0 4px",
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
                margin: "0 0 18px",
              }}
            >
              FAST EAST DELIVERY. ZERO NEW WAREHOUSE.
            </h2>

            {/* Brand Box */}
            <div
              style={{
                background: "#F8FAFC",
                border: "2px solid #E2E8F0",
                borderRadius: 16,
                padding: "16px 24px",
                marginBottom: 16,
              }}
            >
              <div
                style={{
                  fontFamily: "Impact, sans-serif",
                  fontSize: 64,
                  letterSpacing: 3,
                  color: "#1E293B",
                  lineHeight: 1,
                }}
              >
                LOGISTRA
              </div>
              <div
                style={{
                  fontSize: 20,
                  fontWeight: 800,
                  color: "#D97706",
                  letterSpacing: 1.5,
                  marginTop: 4,
                }}
              >
                logistra.in
              </div>
            </div>

            {/* Tagline note */}
            <div
              style={{
                background: "#ECFDF5",
                border: "2px dashed #10B981",
                borderRadius: 12,
                padding: "10px 20px",
                display: "inline-block",
                fontFamily: "'Marker Felt', cursive, sans-serif",
                fontSize: 24,
                color: "#065F46",
              }}
            >
              🏷️ "East ke orders, East se. Patna se poore East ke liye!"
            </div>
          </div>
        </PaperCutout>
      </div>

      {/* Social Follow / DM CTA Button */}
      <div
        style={{
          transform: `scale(${Math.max(0, ctaSpring)}) rotate(0.5deg)`,
          marginTop: 22,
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
          marginTop: 12,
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

