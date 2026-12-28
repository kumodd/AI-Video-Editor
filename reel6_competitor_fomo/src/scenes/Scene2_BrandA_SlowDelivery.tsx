import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { ReelsSafeZone } from "../shared/ReelsSafeZone";

export const Scene2_BrandA_SlowDelivery: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const entrance = spring({
    frame,
    fps,
    config: { damping: 12, mass: 0.7 },
  });

  const daysCounter = Math.min(8, Math.floor(interpolate(frame, [30, 260], [1, 8], { extrapolateRight: "clamp" })));

  const stampSpring = spring({
    frame: frame - 160,
    fps,
    config: { damping: 9, mass: 0.4 },
  });

  return (
    <ReelsSafeZone style={{ justifyContent: "center", fontFamily: "system-ui, sans-serif" }}>
      {/* Scrapbook Container */}
      <div
        style={{
          transform: `scale(${Math.max(0, entrance)}) rotate(-1deg)`,
          background: "#FFFFFF",
          padding: "32px 28px 36px",
          borderRadius: 22,
          boxShadow: "0 25px 60px rgba(50, 40, 30, 0.16)",
          width: "100%",
          maxWidth: 880,
          position: "relative",
          border: "3px solid #CBD5E1",
        }}
      >
        {/* Red Washi Tape */}
        <div
          style={{
            position: "absolute",
            top: -16,
            right: 40,
            transform: "rotate(2deg)",
            width: 180,
            height: 36,
            background: "rgba(239, 68, 68, 0.8)",
            border: "1px dashed rgba(185, 28, 28, 0.6)",
          }}
        />

        {/* Header */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 18 }}>
          <div>
            <div style={{ fontSize: 13, fontWeight: 800, color: "#DC2626", letterSpacing: 1.5, textTransform: "uppercase" }}>
              📦 SCENARIO 1: BRAND "A"
            </div>
            <div style={{ fontSize: 24, fontWeight: 900, color: "#0F172A", marginTop: 2 }}>
              Gujarat Stock ➡️ Patna Order
            </div>
          </div>

          <div
            style={{
              background: "#FEF2F2",
              border: "2px solid #DC2626",
              borderRadius: 12,
              padding: "6px 14px",
              textAlign: "right",
            }}
          >
            <div style={{ fontSize: 11, color: "#991B1B", fontWeight: 700 }}>HIGHWAY TRANSIT</div>
            <div style={{ fontSize: 20, fontWeight: 900, color: "#DC2626" }}>
              Day {daysCounter} of 8
            </div>
          </div>
        </div>

        {/* Visual Timeline Tracking Card */}
        <div
          style={{
            background: "#F8FAFC",
            border: "2px solid #E2E8F0",
            borderRadius: 16,
            padding: "20px 22px",
            marginBottom: 20,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 12 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <span style={{ fontSize: 26 }}>🏭</span>
              <div>
                <div style={{ fontSize: 15, fontWeight: 800, color: "#1E293B" }}>Gujarat Warehouse</div>
                <div style={{ fontSize: 12, color: "#64748B" }}>Day 1: Dispatched</div>
              </div>
            </div>

            <div style={{ fontSize: 22, color: "#DC2626", fontWeight: 900 }}>
              🚛 2,000 KM Highway ⏳
            </div>

            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <span style={{ fontSize: 26 }}>📍</span>
              <div>
                <div style={{ fontSize: 15, fontWeight: 800, color: "#1E293B" }}>Patna Doorstep</div>
                <div style={{ fontSize: 12, color: "#DC2626", fontWeight: 800 }}>Day 8: Arrived</div>
              </div>
            </div>
          </div>

          {/* Progress bar */}
          <div style={{ width: "100%", height: 10, background: "#E2E8F0", borderRadius: 5, overflow: "hidden" }}>
            <div
              style={{
                width: `${(daysCounter / 8) * 100}%`,
                height: "100%",
                background: "#DC2626",
                borderRadius: 5,
                transition: "width 0.2s ease",
              }}
            />
          </div>
        </div>

        {/* Customer Psychology Breakdown */}
        <div
          style={{
            background: "#FFFBEB",
            border: "2px solid #FDE68A",
            borderRadius: 14,
            padding: "16px 20px",
            marginBottom: 18,
          }}
        >
          <div style={{ fontSize: 13, fontWeight: 800, color: "#B45309", textTransform: "uppercase" }}>
            🧠 Customer Psychology After 8 Days:
          </div>
          <div style={{ fontSize: 18, fontWeight: 800, color: "#78350F", marginTop: 4 }}>
            "Itna lamba wait? Tab tak mood hi badal gaya!"
          </div>
          <div style={{ fontSize: 13, color: "#92400E", marginTop: 4 }}>
            Impulse excitement dead. Doorstep rejection & RTO risk multiplies!
          </div>
        </div>

        {/* Stamped Warning Seal */}
        {frame >= 150 && (
          <div
            style={{
              transform: `scale(${Math.max(0, stampSpring)}) rotate(-3deg)`,
              background: "#FEF2F2",
              border: "3px dashed #DC2626",
              borderRadius: 14,
              padding: "14px 20px",
              textAlign: "center",
              boxShadow: "0 8px 20px rgba(220, 38, 38, 0.15)",
            }}
          >
            <div
              style={{
                fontFamily: "Impact, Charcoal, sans-serif",
                fontSize: 26,
                color: "#DC2626",
                letterSpacing: 1.5,
              }}
            >
              ⚠️ HIGH CHANCE OF ORDER REJECTION & RTO LOSS!
            </div>
          </div>
        )}
      </div>
    </ReelsSafeZone>
  );
};
