import React from "react";
import { spring, useCurrentFrame, useVideoConfig } from "remotion";
import { ReelsSafeZone } from "../shared/ReelsSafeZone";
import { PaperCutout } from "../shared/PaperCutout";

export const Scene15_Doubt2_DedicatedStock: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const entrance = spring({ frame, fps, config: { damping: 11, mass: 0.6 } });
  const stampSpring = spring({ frame: frame - 15, fps, config: { damping: 8, mass: 0.35 } });
  const b1 = spring({ frame: frame - 80, fps, config: { damping: 12, mass: 0.5 } });
  const b2 = spring({ frame: frame - 180, fps, config: { damping: 12, mass: 0.5 } });

  return (
    <ReelsSafeZone style={{ justifyContent: "center", fontFamily: "system-ui, sans-serif" }}>
      <div style={{ transform: `scale(${Math.max(0, entrance)})`, width: "100%", maxWidth: 880 }}>
        <PaperCutout
          paperType="kraft"
          rotation={-0.5}
          tapeColor="rgba(16, 185, 129, 0.9)"
          tapePosition="top"
          pin={true}
          pinPosition="top-left"
          pinColor="#059669"
        >
          {/* Big Stamped Answer */}
          {frame >= 10 && (
            <div
              style={{
                transform: `scale(${Math.max(0, stampSpring)}) rotate(-2deg)`,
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
                  fontSize: 36,
                  color: "#059669",
                  letterSpacing: 1.5,
                }}
              >
                🛡️ BILKUL NAHI!
              </div>
              <div style={{ fontSize: 17, color: "#065F46", fontWeight: 900, marginTop: 4 }}>
                "Infrastructure shared hota hai... aapka stock nahi!"
              </div>
            </div>
          )}

          {/* Dedicated Inventory Details */}
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            {frame >= 70 && (
              <div
                style={{
                  transform: `scale(${Math.max(0, b1)})`,
                  background: "#ECFDF5",
                  border: "2px solid #86EFAC",
                  borderRadius: 14,
                  padding: "14px 18px",
                  display: "flex",
                  alignItems: "center",
                  gap: 14,
                }}
              >
                <span style={{ fontSize: 32 }}>🏷️</span>
                <div>
                  <div style={{ fontSize: 16, fontWeight: 900, color: "#065F46" }}>
                    Dedicated Bins & Barcoded SKUs
                  </div>
                  <div style={{ fontSize: 13, color: "#166534", fontWeight: 700 }}>
                    Har brand ka stock alag shelf bin mein barcoded & locked
                  </div>
                </div>
              </div>
            )}

            {frame >= 170 && (
              <div
                style={{
                  transform: `scale(${Math.max(0, b2)})`,
                  background: "#F0FDF4",
                  border: "2px solid #BBF7D0",
                  borderRadius: 14,
                  padding: "14px 18px",
                  display: "flex",
                  alignItems: "center",
                  gap: 14,
                }}
              >
                <span style={{ fontSize: 32 }}>🔒</span>
                <div>
                  <div style={{ fontSize: 16, fontWeight: 900, color: "#14532D" }}>
                    100% Safe, Segregated & Independent
                  </div>
                  <div style={{ fontSize: 13, color: "#166534", fontWeight: 700 }}>
                    Strict WMS system control — aapka stock sirf aapka hai
                  </div>
                </div>
              </div>
            )}
          </div>
        </PaperCutout>
      </div>
    </ReelsSafeZone>
  );
};

