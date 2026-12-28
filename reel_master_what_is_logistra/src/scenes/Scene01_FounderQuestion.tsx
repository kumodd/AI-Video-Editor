import React from "react";
import { spring, useCurrentFrame, useVideoConfig } from "remotion";
import { ReelsSafeZone } from "../shared/ReelsSafeZone";
import { PaperCutout } from "../shared/PaperCutout";

export const Scene01_FounderQuestion: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const entrance = spring({ frame, fps, config: { damping: 11, mass: 0.6 } });
  const bubbleSpring = spring({ frame: frame - 45, fps, config: { damping: 10, mass: 0.5 } });

  return (
    <ReelsSafeZone style={{ justifyContent: "center", fontFamily: "system-ui, sans-serif" }}>
      <div style={{ transform: `scale(${Math.max(0, entrance)})`, width: "100%", maxWidth: 880 }}>
        {/* Layer 1: Kraft Paper Backing */}
        <div
          style={{
            position: "absolute",
            inset: -8,
            background: "#EADBB6",
            borderRadius: 24,
            transform: "rotate(-1.5deg)",
            boxShadow: "0 15px 35px rgba(0,0,0,0.1)",
          }}
        />

        {/* Layer 2: Notebook Paper Cutout */}
        <PaperCutout
          paperType="notebook"
          rotation={0.8}
          tapeColor="rgba(250, 204, 21, 0.9)"
          tapePosition="top"
          pin={true}
          pinPosition="top-left"
          pinColor="#EF4444"
        >
          {/* Badge */}
          <div style={{ textAlign: "center", marginBottom: 14 }}>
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
              🎙️ THE BIG ECOMMERCE QUESTION
            </span>
          </div>

          {/* Heading */}
          <h1
            style={{
              fontSize: 48,
              fontWeight: 900,
              color: "#0F172A",
              textAlign: "center",
              lineHeight: 1.15,
              margin: "0 0 20px",
            }}
          >
            Har D2C Founder Ek Sawaal <br />
            <span style={{ color: "#2563EB", textDecoration: "underline wavy #FBBF24 3px" }}>
              Zaroor Poochta Hai...
            </span>
          </h1>

          {/* Thought Bubble Paper Cutout */}
          {frame >= 40 && (
            <div
              style={{
                transform: `scale(${Math.max(0, bubbleSpring)}) rotate(-1.5deg)`,
                background: "#FFFBEB",
                border: "3px dashed #F59E0B",
                borderRadius: 18,
                padding: "20px 24px",
                textAlign: "center",
                boxShadow: "0 8px 24px rgba(245, 158, 11, 0.15)",
              }}
            >
              <div style={{ fontSize: 32, marginBottom: 4 }}>🤔💭</div>
              <div
                style={{
                  fontFamily: "'Courier New', monospace",
                  fontSize: 26,
                  fontWeight: 900,
                  color: "#78350F",
                  lineHeight: 1.3,
                }}
              >
                "Logistra Aakhir Hai Kya... <br />
                Aur Hamare Business Ke Liye Kaam Kaise Karta Hai?"
              </div>
            </div>
          )}
        </PaperCutout>
      </div>
    </ReelsSafeZone>
  );
};

