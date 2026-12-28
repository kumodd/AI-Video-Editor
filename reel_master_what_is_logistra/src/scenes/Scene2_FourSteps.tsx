import React from "react";
import { spring, useCurrentFrame, useVideoConfig } from "remotion";
import { ReelsSafeZone } from "../shared/ReelsSafeZone";

export const Scene2_FourSteps: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cardSpring = spring({
    frame,
    fps,
    config: { damping: 11, mass: 0.6 },
  });

  const step1 = spring({ frame: frame - 60, fps, config: { damping: 12, mass: 0.5 } });
  const step2 = spring({ frame: frame - 230, fps, config: { damping: 12, mass: 0.5 } });
  const step3 = spring({ frame: frame - 400, fps, config: { damping: 12, mass: 0.5 } });
  const step4 = spring({ frame: frame - 600, fps, config: { damping: 12, mass: 0.5 } });

  const stampSpring = spring({
    frame: frame - 780,
    fps,
    config: { damping: 9, mass: 0.4 },
  });

  return (
    <ReelsSafeZone style={{ justifyContent: "center", fontFamily: "system-ui, sans-serif" }}>
      {/* Scrapbook Container */}
      <div
        style={{
          transform: `scale(${Math.max(0, cardSpring)}) rotate(0.5deg)`,
          background: "#FFFFFF",
          padding: "30px 26px 34px",
          borderRadius: 22,
          boxShadow: "0 25px 60px rgba(50, 40, 30, 0.16)",
          width: "100%",
          maxWidth: 900,
          position: "relative",
          border: "3px solid #CBD5E1",
        }}
      >
        {/* Blue Washi Tape */}
        <div
          style={{
            position: "absolute",
            top: -18,
            left: "50%",
            transform: "translateX(-50%) rotate(-1deg)",
            width: 220,
            height: 38,
            background: "rgba(59, 130, 246, 0.85)",
            border: "1px dashed rgba(29, 78, 216, 0.6)",
          }}
        />

        {/* Header */}
        <div style={{ textAlign: "center", marginBottom: 16 }}>
          <span
            style={{
              background: "#EFF6FF",
              color: "#2563EB",
              border: "1.5px dashed #2563EB",
              padding: "5px 18px",
              borderRadius: 6,
              fontSize: 14,
              fontWeight: 800,
              letterSpacing: 2,
              textTransform: "uppercase",
              display: "inline-block",
            }}
          >
            📋 PART 2: THE 4-STEP BLUEPRINT
          </span>
          <h1
            style={{
              fontSize: 38,
              fontWeight: 900,
              color: "#0F172A",
              lineHeight: 1.15,
              margin: "8px 0 0",
            }}
          >
            Poora System Bas 4 Steps Mein!
          </h1>
        </div>

        {/* 4 Steps Vertical Stack */}
        <div style={{ display: "flex", flexDirection: "column", gap: 10, marginBottom: 14 }}>
          {/* Step 1 */}
          {frame >= 50 && (
            <div
              style={{
                transform: `scale(${Math.max(0, step1)})`,
                background: "#F8FAFC",
                border: "2px solid #E2E8F0",
                borderRadius: 12,
                padding: "10px 16px",
                display: "flex",
                alignItems: "center",
                gap: 14,
              }}
            >
              <div
                style={{
                  background: "#2563EB",
                  color: "#FFFFFF",
                  borderRadius: "50%",
                  width: 32,
                  height: 32,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontWeight: 900,
                  fontSize: 16,
                  flexShrink: 0,
                }}
              >
                1
              </div>
              <div>
                <div style={{ fontSize: 16, fontWeight: 900, color: "#1E293B" }}>
                  Customer Order Place Karta Hai 🛒
                </div>
                <div style={{ fontSize: 12, color: "#64748B" }}>Aapke Shopify / WooCommerce store pe order aaya</div>
              </div>
            </div>
          )}

          {/* Step 2 */}
          {frame >= 220 && (
            <div
              style={{
                transform: `scale(${Math.max(0, step2)})`,
                background: "#F8FAFC",
                border: "2px solid #E2E8F0",
                borderRadius: 12,
                padding: "10px 16px",
                display: "flex",
                alignItems: "center",
                gap: 14,
              }}
            >
              <div
                style={{
                  background: "#2563EB",
                  color: "#FFFFFF",
                  borderRadius: "50%",
                  width: 32,
                  height: 32,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontWeight: 900,
                  fontSize: 16,
                  flexShrink: 0,
                }}
              >
                2
              </div>
              <div>
                <div style={{ fontSize: 16, fontWeight: 900, color: "#1E293B" }}>
                  Order Logistra Ko Forward Hota Hai 📲
                </div>
                <div style={{ fontSize: 12, color: "#64748B" }}>Direct API / dashboard sync — zero manual effort</div>
              </div>
            </div>
          )}

          {/* Step 3 */}
          {frame >= 390 && (
            <div
              style={{
                transform: `scale(${Math.max(0, step3)})`,
                background: "#ECFDF5",
                border: "2px solid #A7F3D0",
                borderRadius: 12,
                padding: "10px 16px",
                display: "flex",
                alignItems: "center",
                gap: 14,
              }}
            >
              <div
                style={{
                  background: "#059669",
                  color: "#FFFFFF",
                  borderRadius: "50%",
                  width: 32,
                  height: 32,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontWeight: 900,
                  fontSize: 16,
                  flexShrink: 0,
                }}
              >
                3
              </div>
              <div>
                <div style={{ fontSize: 16, fontWeight: 900, color: "#065F46" }}>
                  East Warehouse Se Pick & Pack 📦
                </div>
                <div style={{ fontSize: 12, color: "#047857" }}>Same-day professional packaging & carrier dispatch</div>
              </div>
            </div>
          )}

          {/* Step 4 */}
          {frame >= 580 && (
            <div
              style={{
                transform: `scale(${Math.max(0, step4)})`,
                background: "#FEF3C7",
                border: "2px solid #FDE68A",
                borderRadius: 12,
                padding: "10px 16px",
                display: "flex",
                alignItems: "center",
                gap: 14,
              }}
            >
              <div
                style={{
                  background: "#D97706",
                  color: "#FFFFFF",
                  borderRadius: "50%",
                  width: 32,
                  height: 32,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontWeight: 900,
                  fontSize: 16,
                  flexShrink: 0,
                }}
              >
                4
              </div>
              <div>
                <div style={{ fontSize: 16, fontWeight: 900, color: "#92400E" }}>
                  24–48h Delivery & Returns Management ⚡
                </div>
                <div style={{ fontSize: 12, color: "#B45309" }}>Distance chhota = Low RTO. Returns bhi local handle!</div>
              </div>
            </div>
          )}
        </div>

        {/* Stamped Banner */}
        {frame >= 760 && (
          <div
            style={{
              transform: `scale(${Math.max(0, stampSpring)}) rotate(-1deg)`,
              background: "#ECFDF5",
              border: "3px dashed #059669",
              borderRadius: 12,
              padding: "10px 16px",
              textAlign: "center",
              boxShadow: "0 8px 20px rgba(5, 150, 105, 0.15)",
            }}
          >
            <div
              style={{
                fontFamily: "Impact, Charcoal, sans-serif",
                fontSize: 22,
                color: "#059669",
                letterSpacing: 1.5,
              }}
            >
              ✨ "ORDER FORWARD KARO... BAAKI HUM SAMBHALTE HAIN!"
            </div>
          </div>
        )}
      </div>
    </ReelsSafeZone>
  );
};

