import React from "react";
import { spring, useCurrentFrame, useVideoConfig } from "remotion";
import { ReelsSafeZone } from "../shared/ReelsSafeZone";
import { PaperCutout } from "../shared/PaperCutout";

export const Scene11_LowRTOAndReturns: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const entrance = spring({ frame, fps, config: { damping: 11, mass: 0.6 } });
  const c1 = spring({ frame: frame - 15, fps, config: { damping: 12, mass: 0.5 } });
  const c2 = spring({ frame: frame - 80, fps, config: { damping: 12, mass: 0.5 } });

  return (
    <ReelsSafeZone style={{ justifyContent: "center", fontFamily: "system-ui, sans-serif" }}>
      <div style={{ transform: `scale(${Math.max(0, entrance)})`, width: "100%", maxWidth: 880 }}>
        <PaperCutout
          paperType="kraft"
          rotation={0.5}
          tapeColor="rgba(16, 185, 129, 0.88)"
          tapePosition="top"
          pin={true}
          pinPosition="top-right"
          pinColor="#059669"
        >
          {/* Header */}
          <div style={{ textAlign: "center", marginBottom: 14 }}>
            <span
              style={{
                background: "#ECFDF5",
                color: "#059669",
                border: "1.5px dashed #059669",
                padding: "5px 16px",
                borderRadius: 8,
                fontSize: 13,
                fontWeight: 900,
                letterSpacing: 2,
                textTransform: "uppercase",
              }}
            >
              📉 PROFIT & RETURNS ADVANTAGE
            </span>
            <h2
              style={{
                fontSize: 34,
                fontWeight: 900,
                color: "#0F172A",
                lineHeight: 1.15,
                margin: "6px 0 0",
              }}
            >
              Distance Chhota, Toh Delivery Tez... <br />
              <span style={{ color: "#059669" }}>Aur RTO Bohot Kam!</span>
            </h2>
          </div>

          {/* 2 Split Feature Cards */}
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
            {frame >= 10 && (
              <div
                style={{
                  transform: `scale(${Math.max(0, c1)}) rotate(-1.5deg)`,
                  background: "#FFFFFF",
                  border: "2px solid #BBF7D0",
                  borderRadius: 14,
                  padding: "16px 16px",
                  boxShadow: "0 6px 18px rgba(0,0,0,0.06)",
                }}
              >
                <div style={{ fontSize: 32, marginBottom: 4 }}>📉 ✅</div>
                <div style={{ fontSize: 18, fontWeight: 900, color: "#166534" }}>
                  Lower Cancellation
                </div>
                <div style={{ fontSize: 13, color: "#15803D", fontWeight: 700, marginTop: 4 }}>
                  Fast delivery means customer doesn't change mind!
                </div>
              </div>
            )}

            {frame >= 70 && (
              <div
                style={{
                  transform: `scale(${Math.max(0, c2)}) rotate(1.5deg)`,
                  background: "#FFFFFF",
                  border: "2px solid #86EFAC",
                  borderRadius: 14,
                  padding: "16px 16px",
                  boxShadow: "0 6px 18px rgba(0,0,0,0.06)",
                }}
              >
                <div style={{ fontSize: 32, marginBottom: 4 }}>🔄 📦</div>
                <div style={{ fontSize: 18, fontWeight: 900, color: "#065F46" }}>
                  Local Returns Handling
                </div>
                <div style={{ fontSize: 13, color: "#047857", fontWeight: 700, marginTop: 4 }}>
                  Return aaya toh bhi local hub pe QC & restocking!
                </div>
              </div>
            )}
          </div>
        </PaperCutout>
      </div>
    </ReelsSafeZone>
  );
};

