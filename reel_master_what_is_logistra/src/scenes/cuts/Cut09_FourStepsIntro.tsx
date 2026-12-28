import React from "react";
import { spring, useCurrentFrame, useVideoConfig } from "remotion";
import { ReelsSafeZone } from "../../shared/ReelsSafeZone";
import { PaperCutout } from "../../shared/PaperCutout";
import { IconBolt } from "../../shared/SvgIcons";

export const Cut09_FourStepsIntro: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const entrance = spring({ frame, fps, config: { damping: 11, mass: 0.5, stiffness: 220 } });

  return (
    <ReelsSafeZone style={{ justifyContent: "center" }}>
      <div
        style={{
          transform: `scale(${Math.max(0, entrance * 1.15)})`,
          width: "100%",
          maxWidth: 920,
        }}
      >
        <PaperCutout
          paperType="kraft"
          rotation={-1}
          tapeColor="rgba(250, 204, 21, 0.95)"
          tapePosition="top"
          pin={true}
          pinPosition="top-center"
          pinColor="#2563EB"
          style={{ padding: "48px 36px", textAlign: "center" }}
        >
          {/* Top Tag */}
          <div style={{ marginBottom: 18 }}>
            <span
              style={{
                background: "#0F172A",
                color: "#FDE047",
                padding: "8px 24px",
                borderRadius: 10,
                fontSize: 16,
                fontWeight: 900,
                letterSpacing: 2,
                display: "inline-flex",
                alignItems: "center",
                gap: 8,
                fontFamily: "'Space Mono', monospace",
              }}
            >
              <IconBolt size={18} color="#FDE047" /> THE OPERATIONAL BLUEPRINT
            </span>
          </div>

          <h2
            style={{
              fontSize: 54,
              fontWeight: 900,
              color: "#0F172A",
              lineHeight: 1.15,
              margin: "0 0 32px",
              letterSpacing: -1,
            }}
          >
            Poora System Bas <br />
            <span style={{ color: "#DC2626", textDecoration: "underline wavy #FBBF24 4px" }}>
              4 Simple Steps
            </span>{" "}
            Mein Chalta Hai:
          </h2>

          {/* 4 jumping numbered badges */}
          <div style={{ display: "flex", justifyContent: "center", gap: 20 }}>
            {[1, 2, 3, 4].map((step, idx) => {
              const badgeSpring = spring({
                frame: frame - idx * 8,
                fps,
                config: { damping: 9, mass: 0.4 },
              });

              return (
                <div
                  key={step}
                  style={{
                    transform: `scale(${Math.max(0, badgeSpring)}) rotate(${step % 2 === 0 ? 3 : -3}deg)`,
                    width: 96,
                    height: 96,
                    borderRadius: "50%",
                    background: step === 1 ? "#EF4444" : step === 2 ? "#3B82F6" : step === 3 ? "#F59E0B" : "#10B981",
                    color: "#FFFFFF",
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    justifyContent: "center",
                    boxShadow: "0 8px 22px rgba(0,0,0,0.18)",
                    border: "3.5px solid #FFFFFF",
                  }}
                >
                  <span style={{ fontSize: 12, fontWeight: 900, letterSpacing: 1, fontFamily: "'Space Mono', monospace" }}>
                    STEP
                  </span>
                  <span style={{ fontSize: 34, fontWeight: 900, lineHeight: 1, fontFamily: "'Space Mono', monospace" }}>
                    0{step}
                  </span>
                </div>
              );
            })}
          </div>
        </PaperCutout>
      </div>
    </ReelsSafeZone>
  );
};
