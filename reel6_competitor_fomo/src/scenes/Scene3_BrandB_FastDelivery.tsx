import React from "react";
import { spring, useCurrentFrame, useVideoConfig } from "remotion";
import { ReelsSafeZone } from "../shared/ReelsSafeZone";

export const Scene3_BrandB_FastDelivery: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const entrance = spring({
    frame,
    fps,
    config: { damping: 12, mass: 0.7 },
  });

  const knockSpring = spring({
    frame: frame - 60,
    fps,
    config: { damping: 10, mass: 0.5 },
  });

  const delightSpring = spring({
    frame: frame - 140,
    fps,
    config: { damping: 11, mass: 0.5 },
  });

  const stampSpring = spring({
    frame: frame - 150,
    fps,
    config: { damping: 9, mass: 0.4 },
  });

  return (
    <ReelsSafeZone style={{ justifyContent: "center", fontFamily: "system-ui, sans-serif" }}>
      {/* Scrapbook Container */}
      <div
        style={{
          transform: `scale(${Math.max(0, entrance)}) rotate(0.5deg)`,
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
        {/* Green Washi Tape */}
        <div
          style={{
            position: "absolute",
            top: -16,
            left: 40,
            transform: "rotate(-2deg)",
            width: 180,
            height: 36,
            background: "rgba(16, 185, 129, 0.85)",
            border: "1px dashed rgba(5, 150, 105, 0.6)",
          }}
        />

        {/* Header */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 18 }}>
          <div>
            <div style={{ fontSize: 13, fontWeight: 800, color: "#059669", letterSpacing: 1.5, textTransform: "uppercase" }}>
              ⚡ SCENARIO 2: BRAND "B"
            </div>
            <div style={{ fontSize: 24, fontWeight: 900, color: "#0F172A", marginTop: 2 }}>
              Logistra East Hub ➡️ Next-Day Delivery
            </div>
          </div>

          <div
            style={{
              background: "#ECFDF5",
              border: "2px solid #10B981",
              borderRadius: 12,
              padding: "6px 14px",
              textAlign: "right",
            }}
          >
            <div style={{ fontSize: 11, color: "#065F46", fontWeight: 700 }}>SPEED AUDIT</div>
            <div style={{ fontSize: 20, fontWeight: 900, color: "#059669" }}>
              24-48 Hours!
            </div>
          </div>
        </div>

        {/* Visual Timeline Tracking Card */}
        <div
          style={{
            transform: `scale(${Math.max(0, knockSpring)})`,
            background: "#F0FDF4",
            border: "2px solid #BBF7D0",
            borderRadius: 16,
            padding: "20px 22px",
            marginBottom: 18,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 10 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <span style={{ fontSize: 28 }}>🏬</span>
              <div>
                <div style={{ fontSize: 15, fontWeight: 800, color: "#065F46" }}>Logistra Eastern Hub</div>
                <div style={{ fontSize: 12, color: "#166534" }}>Patna/Kolkata Warehouse</div>
              </div>
            </div>

            <div style={{ fontSize: 20, color: "#059669", fontWeight: 900 }}>
              ⚡ Short Local Hop 🚀
            </div>

            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <span style={{ fontSize: 28 }}>🔔</span>
              <div>
                <div style={{ fontSize: 15, fontWeight: 800, color: "#065F46" }}>Next-Day Doorstep</div>
                <div style={{ fontSize: 12, color: "#059669", fontWeight: 800 }}>"Sir, aapka parcel!"</div>
              </div>
            </div>
          </div>

          <div style={{ width: "100%", height: 10, background: "#DCFCE7", borderRadius: 5, overflow: "hidden" }}>
            <div style={{ width: "100%", height: "100%", background: "#10B981", borderRadius: 5 }} />
          </div>
        </div>

        {/* Customer Delight Box */}
        {frame >= 120 && (
          <div
            style={{
              transform: `scale(${Math.max(0, delightSpring)})`,
              background: "#FFFFFF",
              border: "2px solid #86EFAC",
              borderRadius: 14,
              padding: "16px 20px",
              marginBottom: 16,
              boxShadow: "0 4px 14px rgba(16, 185, 129, 0.12)",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
              <span style={{ fontSize: 36 }}>😍</span>
              <div>
                <div style={{ fontSize: 18, fontWeight: 900, color: "#065F46" }}>
                  Customer Khush • Instant Unboxing!
                </div>
                <div style={{ fontSize: 14, color: "#15803D", fontWeight: 700, marginTop: 2 }}>
                  Impulse high, positive review, zero chance of cancellation!
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Stamped Seal */}
        {frame >= 140 && (
          <div
            style={{
              transform: `scale(${Math.max(0, stampSpring)}) rotate(-1.5deg)`,
              background: "#ECFDF5",
              border: "3px dashed #059669",
              borderRadius: 14,
              padding: "14px 20px",
              textAlign: "center",
              boxShadow: "0 8px 20px rgba(5, 150, 105, 0.15)",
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
              ✅ 24-HOUR SPEED = INSTANT CUSTOMER DELIGHT!
            </div>
          </div>
        )}
      </div>
    </ReelsSafeZone>
  );
};
