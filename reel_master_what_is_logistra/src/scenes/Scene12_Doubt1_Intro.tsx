import React from "react";
import { spring, useCurrentFrame, useVideoConfig } from "remotion";
import { ReelsSafeZone } from "../shared/ReelsSafeZone";
import { PaperCutout } from "../shared/PaperCutout";

export const Scene12_Doubt1_Intro: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const entrance = spring({ frame, fps, config: { damping: 11, mass: 0.6 } });
  const qSpring = spring({ frame: frame - 60, fps, config: { damping: 10, mass: 0.5 } });

  return (
    <ReelsSafeZone style={{ justifyContent: "center", fontFamily: "system-ui, sans-serif" }}>
      <div style={{ transform: `scale(${Math.max(0, entrance)})`, width: "100%", maxWidth: 880 }}>
        <PaperCutout
          paperType="notebook"
          rotation={-1}
          tapeColor="rgba(239, 68, 68, 0.85)"
          tapePosition="top"
          pin={true}
          pinPosition="top-left"
          pinColor="#DC2626"
        >
          {/* Header */}
          <div style={{ textAlign: "center", marginBottom: 16 }}>
            <span
              style={{
                background: "#FEF2F2",
                color: "#DC2626",
                border: "1.5px dashed #DC2626",
                padding: "6px 18px",
                borderRadius: 8,
                fontSize: 14,
                fontWeight: 900,
                letterSpacing: 2,
                textTransform: "uppercase",
              }}
            >
              ⚠️ BIGGEST FOUNDER DOUBTS
            </span>
            <h1
              style={{
                fontSize: 42,
                fontWeight: 900,
                color: "#0F172A",
                lineHeight: 1.15,
                margin: "10px 0 0",
              }}
            >
              Doubt Number Ek:
            </h1>
          </div>

          {/* Doubt Card */}
          {frame >= 50 && (
            <div
              style={{
                transform: `scale(${Math.max(0, qSpring)}) rotate(-1.5deg)`,
                background: "#FFFBEB",
                border: "3.5px dashed #D97706",
                borderRadius: 18,
                padding: "24px 24px",
                textAlign: "center",
                boxShadow: "0 10px 30px rgba(217, 119, 6, 0.15)",
              }}
            >
              <div style={{ fontSize: 40, marginBottom: 6 }}>🤔 💰</div>
              <div
                style={{
                  fontFamily: "Impact, Charcoal, sans-serif",
                  fontSize: 34,
                  color: "#92400E",
                  letterSpacing: 1.5,
                  lineHeight: 1.2,
                }}
              >
                "KYA NAYA WAREHOUSE BANANA PADEGA? <br />
                BADA INVESTMENT KARNA PADEGA?"
              </div>
              <div style={{ fontSize: 16, color: "#B45309", fontWeight: 800, marginTop: 8 }}>
                Lease, security deposits, staff hiring... kitna capex lagega?
              </div>
            </div>
          )}
        </PaperCutout>
      </div>
    </ReelsSafeZone>
  );
};

