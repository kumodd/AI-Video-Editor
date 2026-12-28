import React from "react";
import { spring, useCurrentFrame, useVideoConfig } from "remotion";
import { ReelsSafeZone } from "../shared/ReelsSafeZone";
import { PaperCutout } from "../shared/PaperCutout";

export const Scene05_CoreSlogan: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const entrance = spring({ frame, fps, config: { damping: 11, mass: 0.6 } });
  const stampSpring = spring({ frame: frame - 20, fps, config: { damping: 8, mass: 0.35 } });
  const subSpring = spring({ frame: frame - 50, fps, config: { damping: 10, mass: 0.5 } });

  return (
    <ReelsSafeZone style={{ justifyContent: "center", fontFamily: "system-ui, sans-serif" }}>
      <div style={{ transform: `scale(${Math.max(0, entrance)})`, width: "100%", maxWidth: 880 }}>
        <PaperCutout
          paperType="kraft"
          rotation={1}
          tapeColor="rgba(239, 68, 68, 0.85)"
          tapePosition="top"
          pin={true}
          pinPosition="top-left"
          pinColor="#D97706"
        >
          {/* Postcard Badge */}
          <div style={{ textAlign: "center", marginBottom: 16 }}>
            <span
              style={{
                background: "#FEF2F2",
                color: "#DC2626",
                border: "1.5px dashed #DC2626",
                padding: "6px 20px",
                borderRadius: 8,
                fontSize: 14,
                fontWeight: 900,
                letterSpacing: 2,
                textTransform: "uppercase",
              }}
            >
              🏷️ THE CORE PHILOSOPHY
            </span>
          </div>

          {/* Stamped Master Slogan */}
          {frame >= 15 && (
            <div
              style={{
                transform: `scale(${Math.max(0, stampSpring)}) rotate(-3deg)`,
                background: "#FFFFFF",
                border: "4.5px dashed #DC2626",
                borderRadius: 20,
                padding: "26px 24px",
                textAlign: "center",
                boxShadow: "0 14px 35px rgba(220, 38, 38, 0.2)",
                marginBottom: 18,
              }}
            >
              <div
                style={{
                  fontFamily: "Impact, Charcoal, sans-serif",
                  fontSize: 44,
                  color: "#DC2626",
                  letterSpacing: 2,
                  lineHeight: 1.15,
                }}
              >
                "EAST KE ORDERS... EAST SE!"
              </div>
            </div>
          )}

          {/* Secondary Location Tag */}
          {frame >= 45 && (
            <div
              style={{
                transform: `scale(${Math.max(0, subSpring)}) rotate(1deg)`,
                background: "#FEF3C7",
                border: "2.5px solid #F59E0B",
                borderRadius: 14,
                padding: "16px 20px",
                textAlign: "center",
              }}
            >
              <div style={{ fontSize: 20, fontWeight: 900, color: "#92400E" }}>
                📍 Patna Se, Poore Eastern India Ke Liye!
              </div>
              <div style={{ fontSize: 14, color: "#78350F", fontWeight: 700, marginTop: 4 }}>
                Bihar • West Bengal • Jharkhand • Odisha • Assam • North East
              </div>
            </div>
          )}
        </PaperCutout>
      </div>
    </ReelsSafeZone>
  );
};

