import React from "react";
import { spring, useCurrentFrame, useVideoConfig } from "remotion";
import { ReelsSafeZone } from "../shared/ReelsSafeZone";
import { PaperCutout } from "../shared/PaperCutout";

export const Scene10_Step4_FastDelivery: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const entrance = spring({ frame, fps, config: { damping: 11, mass: 0.6 } });
  const speedSpring = spring({ frame: frame - 20, fps, config: { damping: 9, mass: 0.4 } });

  return (
    <ReelsSafeZone style={{ justifyContent: "center", fontFamily: "system-ui, sans-serif" }}>
      <div style={{ transform: `scale(${Math.max(0, entrance)})`, width: "100%", maxWidth: 880 }}>
        <PaperCutout
          paperType="clean"
          rotation={-0.8}
          tapeColor="rgba(245, 158, 11, 0.88)"
          tapePosition="top"
          pin={true}
          pinPosition="top-left"
          pinColor="#D97706"
        >
          {/* Step Badge */}
          <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 16 }}>
            <div
              style={{
                background: "#D97706",
                color: "#FFFFFF",
                width: 44,
                height: 44,
                borderRadius: "50%",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 22,
                fontWeight: 900,
                boxShadow: "0 4px 10px rgba(217, 119, 6, 0.3)",
              }}
            >
              4
            </div>
            <div>
              <div style={{ fontSize: 13, fontWeight: 900, color: "#D97706", letterSpacing: 1.5, textTransform: "uppercase" }}>
                STEP CHAAR
              </div>
              <h2 style={{ fontSize: 32, fontWeight: 900, color: "#0F172A", margin: 0 }}>
                Customer Ko Parcel 24–48 Hours Mein! ⚡
              </h2>
            </div>
          </div>

          {/* Speed Card */}
          {frame >= 15 && (
            <div
              style={{
                transform: `scale(${Math.max(0, speedSpring)}) rotate(-1.5deg)`,
                background: "#FFFBEB",
                border: "3.5px dashed #D97706",
                borderRadius: 18,
                padding: "24px 24px",
                textAlign: "center",
                boxShadow: "0 10px 30px rgba(217, 119, 6, 0.2)",
              }}
            >
              <div style={{ fontSize: 42, marginBottom: 6 }}>🚀 🏠</div>
              <div
                style={{
                  fontFamily: "Impact, Charcoal, sans-serif",
                  fontSize: 40,
                  color: "#B45309",
                  letterSpacing: 2,
                }}
              >
                24 TO 48 HOURS SPEED!
              </div>
              <div style={{ fontSize: 16, color: "#78350F", fontWeight: 800, marginTop: 4 }}>
                Agle hi din doorstep knock — customer 100% delighted!
              </div>
            </div>
          )}
        </PaperCutout>
      </div>
    </ReelsSafeZone>
  );
};

