import React from "react";
import { spring, useCurrentFrame, useVideoConfig } from "remotion";
import { ReelsSafeZone } from "../shared/ReelsSafeZone";
import { PaperCutout } from "../shared/PaperCutout";

export const Scene09_Step3_PickPack: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const entrance = spring({ frame, fps, config: { damping: 11, mass: 0.6 } });
  const packSpring = spring({ frame: frame - 20, fps, config: { damping: 10, mass: 0.5 } });
  const stampSpring = spring({ frame: frame - 55, fps, config: { damping: 9, mass: 0.4 } });

  return (
    <ReelsSafeZone style={{ justifyContent: "center", fontFamily: "system-ui, sans-serif" }}>
      <div style={{ transform: `scale(${Math.max(0, entrance)})`, width: "100%", maxWidth: 880 }}>
        <PaperCutout
          paperType="kraft"
          rotation={0.8}
          tapeColor="rgba(16, 185, 129, 0.9)"
          tapePosition="top"
          pin={true}
          pinPosition="top-right"
          pinColor="#059669"
        >
          {/* Step Badge */}
          <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 16 }}>
            <div
              style={{
                background: "#059669",
                color: "#FFFFFF",
                width: 44,
                height: 44,
                borderRadius: "50%",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 22,
                fontWeight: 900,
                boxShadow: "0 4px 10px rgba(5, 150, 105, 0.3)",
              }}
            >
              3
            </div>
            <div>
              <div style={{ fontSize: 13, fontWeight: 900, color: "#059669", letterSpacing: 1.5, textTransform: "uppercase" }}>
                STEP TEEN
              </div>
              <h2 style={{ fontSize: 32, fontWeight: 900, color: "#0F172A", margin: 0 }}>
                Same-Day Pick, Pack & Dispatch 📦
              </h2>
            </div>
          </div>

          {/* Packing Card */}
          {frame >= 15 && (
            <div
              style={{
                transform: `scale(${Math.max(0, packSpring)})`,
                background: "#FFFFFF",
                border: "2px solid #BBF7D0",
                borderRadius: 16,
                padding: "20px 24px",
                marginBottom: 16,
                boxShadow: "0 8px 24px rgba(0,0,0,0.06)",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
                <span style={{ fontSize: 44 }}>🏭</span>
                <div>
                  <div style={{ fontSize: 18, fontWeight: 900, color: "#065F46" }}>
                    Logistra East Fulfillment Warehouse
                  </div>
                  <div style={{ fontSize: 14, color: "#166534", fontWeight: 700, marginTop: 2 }}>
                    Professional box packing with your brand inserts & QC checks
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Stamped Seal */}
          {frame >= 50 && (
            <div
              style={{
                transform: `scale(${Math.max(0, stampSpring)}) rotate(-2deg)`,
                background: "#ECFDF5",
                border: "3.5px dashed #059669",
                borderRadius: 14,
                padding: "14px 20px",
                textAlign: "center",
              }}
            >
              <div
                style={{
                  fontFamily: "Impact, Charcoal, sans-serif",
                  fontSize: 26,
                  color: "#059669",
                  letterSpacing: 1.5,
                }}
              >
                ✅ SAME-DAY DISPATCH FROM EAST HUB!
              </div>
            </div>
          )}
        </PaperCutout>
      </div>
    </ReelsSafeZone>
  );
};

