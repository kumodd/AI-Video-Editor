import React from "react";
import { spring, useCurrentFrame, useVideoConfig } from "remotion";
import { ReelsSafeZone } from "../shared/ReelsSafeZone";
import { PaperCutout } from "../shared/PaperCutout";

export const Scene04_LocalDispatch: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const entrance = spring({ frame, fps, config: { damping: 11, mass: 0.6 } });
  const orderSpring = spring({ frame: frame - 15, fps, config: { damping: 10, mass: 0.5 } });
  const dispatchSpring = spring({ frame: frame - 60, fps, config: { damping: 9, mass: 0.4 } });

  return (
    <ReelsSafeZone style={{ justifyContent: "center", fontFamily: "system-ui, sans-serif" }}>
      <div style={{ transform: `scale(${Math.max(0, entrance)})`, width: "100%", maxWidth: 880 }}>
        <PaperCutout
          paperType="notebook"
          rotation={-0.8}
          tapeColor="rgba(59, 130, 246, 0.85)"
          tapePosition="top-right"
          pin={true}
          pinPosition="top-left"
          pinColor="#10B981"
        >
          {/* Header */}
          <div style={{ textAlign: "center", marginBottom: 14 }}>
            <span
              style={{
                background: "#EFF6FF",
                color: "#2563EB",
                border: "1.5px dashed #2563EB",
                padding: "5px 16px",
                borderRadius: 8,
                fontSize: 13,
                fontWeight: 900,
                letterSpacing: 2,
                textTransform: "uppercase",
              }}
            >
              ⚡ REAL-TIME DISPATCH ACTION
            </span>
            <h2
              style={{
                fontSize: 36,
                fontWeight: 900,
                color: "#0F172A",
                lineHeight: 1.15,
                margin: "6px 0 0",
              }}
            >
              Order Aate Hi... <br />
              <span style={{ color: "#2563EB" }}>Local Warehouse Se Same-Day Dispatch!</span>
            </h2>
          </div>

          {/* Paper Cutout Flow */}
          <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            {/* Step 1: Order Alert */}
            {frame >= 10 && (
              <div
                style={{
                  transform: `scale(${Math.max(0, orderSpring)})`,
                  background: "#F8FAFC",
                  border: "2px solid #CBD5E1",
                  borderRadius: 14,
                  padding: "14px 18px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                  <span style={{ fontSize: 28 }}>🔔</span>
                  <div>
                    <div style={{ fontSize: 16, fontWeight: 900, color: "#1E293B" }}>
                      New Order: Patna, Bihar
                    </div>
                    <div style={{ fontSize: 12, color: "#64748B" }}>Order instantly pushed to Logistra WMS</div>
                  </div>
                </div>
                <span
                  style={{
                    background: "#FEF08A",
                    color: "#854D0E",
                    fontWeight: 900,
                    padding: "4px 10px",
                    borderRadius: 6,
                    fontSize: 12,
                  }}
                >
                  LIVE SYNC
                </span>
              </div>
            )}

            {/* Step 2: Pick, Pack & Dispatch Stamp */}
            {frame >= 50 && (
              <div
                style={{
                  transform: `scale(${Math.max(0, dispatchSpring)}) rotate(-1.5deg)`,
                  background: "#ECFDF5",
                  border: "3.5px dashed #059669",
                  borderRadius: 16,
                  padding: "18px 22px",
                  textAlign: "center",
                  boxShadow: "0 8px 24px rgba(5, 150, 105, 0.15)",
                }}
              >
                <div style={{ fontSize: 32, marginBottom: 4 }}>📦 🚚 💨</div>
                <div
                  style={{
                    fontFamily: "Impact, Charcoal, sans-serif",
                    fontSize: 26,
                    color: "#065F46",
                    letterSpacing: 1.5,
                  }}
                >
                  PICKED • PACKED • DISPATCHED IN HOURS
                </div>
                <div style={{ fontSize: 14, color: "#047857", fontWeight: 800, marginTop: 4 }}>
                  No cross-country delay. Direct local carrier pickup!
                </div>
              </div>
            )}
          </div>
        </PaperCutout>
      </div>
    </ReelsSafeZone>
  );
};

