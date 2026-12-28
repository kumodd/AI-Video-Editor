import React from "react";
import { spring, useCurrentFrame, useVideoConfig } from "remotion";
import { ReelsSafeZone } from "../shared/ReelsSafeZone";
import { PaperCutout } from "../shared/PaperCutout";

export const Scene06_FourStepsIntro: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const entrance = spring({ frame, fps, config: { damping: 11, mass: 0.6 } });

  return (
    <ReelsSafeZone style={{ justifyContent: "center", fontFamily: "system-ui, sans-serif" }}>
      <div style={{ transform: `scale(${Math.max(0, entrance)})`, width: "100%", maxWidth: 880 }}>
        <PaperCutout
          paperType="notebook"
          rotation={-1}
          tapeColor="rgba(250, 204, 21, 0.9)"
          tapePosition="top"
          pin={true}
          pinPosition="top-left"
          pinColor="#2563EB"
        >
          <div style={{ textAlign: "center", marginBottom: 16 }}>
            <span
              style={{
                background: "#EFF6FF",
                color: "#2563EB",
                border: "1.5px dashed #2563EB",
                padding: "6px 20px",
                borderRadius: 8,
                fontSize: 14,
                fontWeight: 900,
                letterSpacing: 2,
                textTransform: "uppercase",
              }}
            >
              📋 WORKFLOW BLUEPRINT
            </span>
          </div>

          <h1
            style={{
              fontSize: 50,
              fontWeight: 900,
              color: "#0F172A",
              textAlign: "center",
              lineHeight: 1.15,
              margin: "0 0 24px",
            }}
          >
            Poora System Bas <br />
            <span style={{ color: "#2563EB", background: "#FEF08A", padding: "2px 14px", borderRadius: 8 }}>
              4 Simple Steps
            </span> Mein!
          </h1>

          {/* 4 Animated Number Badges */}
          <div style={{ display: "flex", justifyContent: "center", gap: 18 }}>
            {[1, 2, 3, 4].map((num, i) => {
              const numSpring = spring({ frame: frame - i * 6, fps, config: { damping: 9, mass: 0.4 } });
              return (
                <div
                  key={num}
                  style={{
                    transform: `scale(${Math.max(0, numSpring)}) rotate(${i % 2 === 0 ? -3 : 3}deg)`,
                    background: i === 3 ? "#10B981" : "#2563EB",
                    color: "#FFFFFF",
                    width: 64,
                    height: 64,
                    borderRadius: 16,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontFamily: "Impact, sans-serif",
                    fontSize: 34,
                    boxShadow: "0 6px 16px rgba(0,0,0,0.2)",
                  }}
                >
                  {num}
                </div>
              );
            })}
          </div>
        </PaperCutout>
      </div>
    </ReelsSafeZone>
  );
};

