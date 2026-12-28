import React from "react";
import { spring, useCurrentFrame, useVideoConfig } from "remotion";
import { ReelsSafeZone } from "../shared/ReelsSafeZone";

export const Scene2_StoryAbandon: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const phoneSpring = spring({
    frame,
    fps,
    config: { damping: 12, mass: 0.7 },
  });

  const cartSpring = spring({
    frame: frame - 40,
    fps,
    config: { damping: 11, mass: 0.6 },
  });

  // Stamped red abandoned seal at frame 200 (around "cart abandon kar diya")
  const stampSpring = spring({
    frame: frame - 200,
    fps,
    config: { damping: 8, mass: 0.4 },
  });

  return (
    <ReelsSafeZone style={{ justifyContent: "center", fontFamily: "system-ui, sans-serif" }}>
      {/* Mobile Shopping Mockup Card */}
      <div
        style={{
          transform: `scale(${Math.max(0, phoneSpring)}) rotate(1deg)`,
          background: "#FFFFFF",
          border: "3px solid #CBD5E1",
          borderRadius: 24,
          padding: "36px 32px",
          width: "100%",
          maxWidth: 860,
          boxShadow: "0 25px 60px rgba(0,0,0,0.15)",
          position: "relative",
        }}
      >
        {/* Washi Tape Strip */}
        <div
          style={{
            position: "absolute",
            top: -20,
            left: "50%",
            transform: "translateX(-50%) rotate(-1deg)",
            width: 190,
            height: 38,
            background: "rgba(250, 204, 21, 0.85)",
            border: "1px dashed rgba(202, 138, 4, 0.5)",
          }}
        />

        {/* Location & Time Header */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            background: "#F8FAFC",
            border: "1px solid #E2E8F0",
            borderRadius: 14,
            padding: "12px 20px",
            marginBottom: 24,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <span style={{ fontSize: 26 }}>📍</span>
            <span style={{ fontSize: 22, fontWeight: 800, color: "#1E293B" }}>
              Patna, Bihar
            </span>
          </div>
          <div
            style={{
              background: "#0F172A",
              color: "#FACC15",
              padding: "6px 14px",
              borderRadius: 20,
              fontSize: 16,
              fontWeight: 800,
              letterSpacing: 1,
            }}
          >
            🌙 10:00 PM
          </div>
        </div>

        {/* Product In Cart Box */}
        <div
          style={{
            transform: `scale(${Math.max(0, cartSpring)})`,
            background: "#F1F5F9",
            borderRadius: 16,
            padding: "20px 24px",
            border: "2px solid #E2E8F0",
            marginBottom: 20,
          }}
        >
          <div style={{ display: "flex", gap: 20, alignItems: "center" }}>
            <div
              style={{
                width: 90,
                height: 90,
                background: "#E2E8F0",
                borderRadius: 12,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 48,
              }}
            >
              🛍️
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 24, fontWeight: 800, color: "#0F172A" }}>
                Top D2C Lifestyle Brand
              </div>
              <div style={{ fontSize: 18, color: "#64748B", marginTop: 4 }}>
                Quantity: 1 • Cart Total: ₹1,499
              </div>
              <div
                style={{
                  display: "inline-block",
                  marginTop: 6,
                  color: "#059669",
                  fontSize: 16,
                  fontWeight: 700,
                }}
              >
                ✓ Added to Cart
              </div>
            </div>
          </div>
        </div>

        {/* The Friction: Delivery Timeline */}
        <div
          style={{
            background: "#FEF2F2",
            border: "2px dashed #EF4444",
            borderRadius: 14,
            padding: "16px 20px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div>
            <div style={{ color: "#991B1B", fontSize: 15, fontWeight: 700 }}>
              ESTIMATED STANDARD DELIVERY
            </div>
            <div style={{ color: "#DC2626", fontSize: 26, fontWeight: 900, marginTop: 2 }}>
              7 to 9 Business Days ⏱️
            </div>
          </div>
          <span
            style={{
              background: "#DC2626",
              color: "#FFFFFF",
              padding: "6px 14px",
              borderRadius: 6,
              fontSize: 15,
              fontWeight: 800,
            }}
          >
            TOO SLOW
          </span>
        </div>

        {/* Big Stamped "CART ABANDONED" Seal */}
        {frame >= 190 && (
          <div
            style={{
              position: "absolute",
              top: "42%",
              left: "50%",
              transform: `translate(-50%, -50%) scale(${Math.max(0, stampSpring)}) rotate(-8deg)`,
              background: "rgba(220, 38, 38, 0.95)",
              border: "6px solid #FFFFFF",
              borderRadius: 18,
              padding: "20px 36px",
              boxShadow: "0 20px 50px rgba(220, 38, 38, 0.4)",
              textAlign: "center",
              zIndex: 10,
            }}
          >
            <div
              style={{
                fontFamily: "Impact, sans-serif",
                fontSize: 60,
                letterSpacing: 3,
                color: "#FFFFFF",
                lineHeight: 1,
              }}
            >
              CART ABANDONED!
            </div>
            <div
              style={{
                color: "#FEE2E2",
                fontSize: 20,
                fontWeight: 800,
                marginTop: 6,
                letterSpacing: 1.5,
                textTransform: "uppercase",
              }}
            >
              ❌ Sale Lost Forever
            </div>
          </div>
        )}
      </div>
    </ReelsSafeZone>
  );
};

