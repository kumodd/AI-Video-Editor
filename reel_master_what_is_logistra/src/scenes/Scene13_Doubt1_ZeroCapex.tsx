import React from "react";
import { spring, useCurrentFrame, useVideoConfig } from "remotion";
import { ReelsSafeZone } from "../shared/ReelsSafeZone";
import { PaperCutout } from "../shared/PaperCutout";

export const Scene13_Doubt1_ZeroCapex: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const entrance = spring({ frame, fps, config: { damping: 11, mass: 0.6 } });
  const stampSpring = spring({ frame: frame - 15, fps, config: { damping: 8, mass: 0.35 } });
  const pointsSpring = spring({ frame: frame - 70, fps, config: { damping: 11, mass: 0.5 } });

  return (
    <ReelsSafeZone style={{ justifyContent: "center", fontFamily: "system-ui, sans-serif" }}>
      <div style={{ transform: `scale(${Math.max(0, entrance)})`, width: "100%", maxWidth: 880 }}>
        <PaperCutout
          paperType="kraft"
          rotation={1}
          tapeColor="rgba(16, 185, 129, 0.9)"
          tapePosition="top"
          pin={true}
          pinPosition="top-right"
          pinColor="#059669"
        >
          {/* Big Stamped Answer */}
          {frame >= 10 && (
            <div
              style={{
                transform: `scale(${Math.max(0, stampSpring)}) rotate(-3deg)`,
                background: "#FFFFFF",
                border: "4px dashed #059669",
                borderRadius: 18,
                padding: "20px 24px",
                textAlign: "center",
                boxShadow: "0 10px 30px rgba(5, 150, 105, 0.18)",
                marginBottom: 16,
              }}
            >
              <div
                style={{
                  fontFamily: "Impact, Charcoal, sans-serif",
                  fontSize: 42,
                  color: "#059669",
                  letterSpacing: 2,
                }}
              >
                🎉 BILKUL NAHI! ZERO CAPEX!
              </div>
              <div style={{ fontSize: 16, color: "#065F46", fontWeight: 800, marginTop: 4 }}>
                Pehle test karna samajhdari hai... seedha investment nahi!
              </div>
            </div>
          )}

          {/* 3 Solution Callouts */}
          {frame >= 60 && (
            <div
              style={{
                transform: `scale(${Math.max(0, pointsSpring)})`,
                background: "#ECFDF5",
                border: "2px solid #86EFAC",
                borderRadius: 16,
                padding: "16px 20px",
                display: "flex",
                flexDirection: "column",
                gap: 10,
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <span style={{ fontSize: 24 }}>🏬</span>
                <span style={{ fontSize: 16, fontWeight: 900, color: "#065F46" }}>
                  Bana-Banaya Warehouse & Tech Infrastructure
                </span>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <span style={{ fontSize: 24 }}>🚫</span>
                <span style={{ fontSize: 16, fontWeight: 900, color: "#065F46" }}>
                  Na Naya Warehouse Banane Ka Jhanjhat
                </span>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <span style={{ fontSize: 24 }}>🤝</span>
                <span style={{ fontSize: 16, fontWeight: 900, color: "#065F46" }}>
                  Na Koi Bada Long-Term Commitment!
                </span>
              </div>
            </div>
          )}
        </PaperCutout>
      </div>
    </ReelsSafeZone>
  );
};

