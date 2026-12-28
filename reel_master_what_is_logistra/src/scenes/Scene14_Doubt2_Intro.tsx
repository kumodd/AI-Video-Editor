import React from "react";
import { spring, useCurrentFrame, useVideoConfig } from "remotion";
import { ReelsSafeZone } from "../shared/ReelsSafeZone";
import { PaperCutout } from "../shared/PaperCutout";

export const Scene14_Doubt2_Intro: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const entrance = spring({ frame, fps, config: { damping: 11, mass: 0.6 } });
  const qSpring = spring({ frame: frame - 40, fps, config: { damping: 10, mass: 0.5 } });

  return (
    <ReelsSafeZone style={{ justifyContent: "center", fontFamily: "system-ui, sans-serif" }}>
      <div style={{ transform: `scale(${Math.max(0, entrance)})`, width: "100%", maxWidth: 880 }}>
        <PaperCutout
          paperType="notebook"
          rotation={-0.8}
          tapeColor="rgba(147, 51, 234, 0.85)"
          tapePosition="top"
          pin={true}
          pinPosition="top-left"
          pinColor="#7E22CE"
        >
          {/* Header */}
          <div style={{ textAlign: "center", marginBottom: 16 }}>
            <span
              style={{
                background: "#F3E8FF",
                color: "#7E22CE",
                border: "1.5px dashed #7E22CE",
                padding: "6px 18px",
                borderRadius: 8,
                fontSize: 14,
                fontWeight: 900,
                letterSpacing: 2,
                textTransform: "uppercase",
              }}
            >
              🔒 INVENTORY SAFETY DOUBT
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
              Doubt Number Do:
            </h1>
          </div>

          {/* Doubt Card */}
          {frame >= 35 && (
            <div
              style={{
                transform: `scale(${Math.max(0, qSpring)}) rotate(-1.5deg)`,
                background: "#FAF5FF",
                border: "3.5px dashed #9333EA",
                borderRadius: 18,
                padding: "24px 24px",
                textAlign: "center",
                boxShadow: "0 10px 30px rgba(147, 51, 234, 0.15)",
              }}
            >
              <div style={{ fontSize: 40, marginBottom: 6 }}>📦 ❓</div>
              <div
                style={{
                  fontFamily: "Impact, Charcoal, sans-serif",
                  fontSize: 32,
                  color: "#6B21A8",
                  letterSpacing: 1.5,
                  lineHeight: 1.25,
                }}
              >
                "SHARED STOCK? <br />
                KYA MERA STOCK KISI AUR KE SAATH MIX HO JAYEGA?"
              </div>
              <div style={{ fontSize: 16, color: "#7E22CE", fontWeight: 800, marginTop: 8 }}>
                Will multiple brands get their inventory scrambled?
              </div>
            </div>
          )}
        </PaperCutout>
      </div>
    </ReelsSafeZone>
  );
};

