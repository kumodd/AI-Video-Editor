import React from "react";
import { spring, useCurrentFrame, useVideoConfig } from "remotion";
import { ReelsSafeZone } from "../shared/ReelsSafeZone";
import { PaperCutout } from "../shared/PaperCutout";

export const Scene08_Step2_OrderForward: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const entrance = spring({ frame, fps, config: { damping: 11, mass: 0.6 } });
  const syncSpring = spring({ frame: frame - 15, fps, config: { damping: 10, mass: 0.5 } });

  return (
    <ReelsSafeZone style={{ justifyContent: "center", fontFamily: "system-ui, sans-serif" }}>
      <div style={{ transform: `scale(${Math.max(0, entrance)})`, width: "100%", maxWidth: 880 }}>
        <PaperCutout
          paperType="clean"
          rotation={-1}
          tapeColor="rgba(59, 130, 246, 0.85)"
          tapePosition="top"
          pin={true}
          pinPosition="top-left"
          pinColor="#2563EB"
        >
          {/* Step Badge */}
          <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 16 }}>
            <div
              style={{
                background: "#2563EB",
                color: "#FFFFFF",
                width: 44,
                height: 44,
                borderRadius: "50%",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 22,
                fontWeight: 900,
                boxShadow: "0 4px 10px rgba(37, 99, 235, 0.3)",
              }}
            >
              2
            </div>
            <div>
              <div style={{ fontSize: 13, fontWeight: 900, color: "#2563EB", letterSpacing: 1.5, textTransform: "uppercase" }}>
                STEP DO
              </div>
              <h2 style={{ fontSize: 32, fontWeight: 900, color: "#0F172A", margin: 0 }}>
                Aap Order Logistra Ko Forward Karte Ho 📲
              </h2>
            </div>
          </div>

          {/* Paper Cutout Sync Box */}
          {frame >= 12 && (
            <div
              style={{
                transform: `scale(${Math.max(0, syncSpring)}) rotate(1deg)`,
                background: "#EFF6FF",
                border: "2.5px dashed #3B82F6",
                borderRadius: 16,
                padding: "20px 24px",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                boxShadow: "0 8px 24px rgba(37, 99, 235, 0.12)",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
                <span style={{ fontSize: 44 }}>🔄</span>
                <div>
                  <div style={{ fontSize: 18, fontWeight: 900, color: "#1E40AF" }}>
                    Automated API / WMS Dashboard Sync
                  </div>
                  <div style={{ fontSize: 14, color: "#3B82F6", fontWeight: 700, marginTop: 2 }}>
                    Zero manual effort. Live inventory check at East Hub!
                  </div>
                </div>
              </div>

              <div
                style={{
                  background: "#2563EB",
                  color: "#FFFFFF",
                  borderRadius: 8,
                  padding: "6px 14px",
                  fontSize: 13,
                  fontWeight: 900,
                }}
              >
                SYNCED ⚡
              </div>
            </div>
          )}
        </PaperCutout>
      </div>
    </ReelsSafeZone>
  );
};

