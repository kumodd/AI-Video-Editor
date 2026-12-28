import React from "react";
import { spring, useCurrentFrame, useVideoConfig } from "remotion";
import { ReelsSafeZone } from "../shared/ReelsSafeZone";

export const Scene1_Hook: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cardSpring = spring({
    frame,
    fps,
    config: { damping: 11, mass: 0.6 },
  });

  const stampSpring = spring({
    frame: frame - 105,
    fps,
    config: { damping: 9, mass: 0.4 },
  });

  const detailSpring = spring({
    frame: frame - 130,
    fps,
    config: { damping: 12, mass: 0.6 },
  });

  return (
    <ReelsSafeZone style={{ justifyContent: "center", fontFamily: "system-ui, sans-serif" }}>
      {/* Scrapbook Question Card */}
      <div
        style={{
          transform: `scale(${Math.max(0, cardSpring)}) rotate(-1deg)`,
          background: "#FFFFFF",
          padding: "36px 32px 40px",
          borderRadius: 20,
          boxShadow: "0 25px 60px rgba(50, 40, 30, 0.16)",
          width: "100%",
          maxWidth: 880,
          position: "relative",
          border: "3px solid #CBD5E1",
        }}
      >
        {/* Yellow Washi Tape on Top */}
        <div
          style={{
            position: "absolute",
            top: -20,
            left: "50%",
            transform: "translateX(-50%) rotate(1deg)",
            width: 220,
            height: 42,
            background: "rgba(250, 204, 21, 0.88)",
            border: "1px dashed rgba(202, 138, 4, 0.6)",
            boxShadow: "0 2px 8px rgba(0,0,0,0.06)",
          }}
        />

        {/* Top Tag Badge */}
        <div style={{ textAlign: "center", marginBottom: 20 }}>
          <span
            style={{
              background: "#F1F5F9",
              color: "#475569",
              border: "1px dashed #94A3B8",
              padding: "6px 20px",
              borderRadius: 6,
              fontSize: 16,
              fontWeight: 800,
              letterSpacing: 2,
              textTransform: "uppercase",
              display: "inline-block",
            }}
          >
            📦 ECOMMERCE REALITY CHECK
          </span>
        </div>

        {/* Hook Headline */}
        <h1
          style={{
            fontSize: 52,
            fontWeight: 900,
            color: "#0F172A",
            textAlign: "center",
            lineHeight: 1.18,
            margin: "0 0 24px",
          }}
        >
          Kabhi Socha Hai... <br />
          <span style={{ color: "#334155" }}>RTO Ka Asli Matlab Kya Hai?</span>
        </h1>

        {/* Big Red Stamp Slam on "RTO = DOUBLE KHARCHA" (Frame 105+) */}
        {frame >= 100 && (
          <div
            style={{
              transform: `scale(${Math.max(0, stampSpring)}) rotate(-5deg)`,
              background: "#FEF2F2",
              border: "4px dashed #DC2626",
              borderRadius: 16,
              padding: "20px 24px",
              textAlign: "center",
              marginBottom: 20,
              boxShadow: "0 8px 24px rgba(220, 38, 38, 0.15)",
            }}
          >
            <div
              style={{
                fontFamily: "Impact, Charcoal, sans-serif",
                fontSize: 46,
                color: "#DC2626",
                letterSpacing: 2,
                textTransform: "uppercase",
                lineHeight: 1.1,
              }}
            >
              🔥 RTO = DOUBLE KHARCHA!
            </div>
            <div
              style={{
                fontSize: 18,
                color: "#991B1B",
                fontWeight: 700,
                marginTop: 6,
              }}
            >
              Ek hi order pe do baar shipping lagti hai!
            </div>
          </div>
        )}

        {/* Split Forward + Return Shipping Preview Card */}
        {frame >= 130 && (
          <div
            style={{
              transform: `scale(${Math.max(0, detailSpring)})`,
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: 14,
              marginTop: 10,
            }}
          >
            <div
              style={{
                background: "#F8FAFC",
                border: "2px solid #E2E8F0",
                borderRadius: 12,
                padding: "14px 18px",
                textAlign: "center",
              }}
            >
              <div style={{ fontSize: 14, color: "#64748B", fontWeight: 700 }}>1. FORWARD TRIP</div>
              <div style={{ fontSize: 22, fontWeight: 900, color: "#0F172A", marginTop: 4 }}>
                Warehouse ➡️ Customer
              </div>
              <div style={{ fontSize: 13, color: "#DC2626", fontWeight: 700, marginTop: 4 }}>
                ₹120 Shipping Paid
              </div>
            </div>

            <div
              style={{
                background: "#FFF1F2",
                border: "2px solid #FECDD3",
                borderRadius: 12,
                padding: "14px 18px",
                textAlign: "center",
              }}
            >
              <div style={{ fontSize: 14, color: "#E11D48", fontWeight: 700 }}>2. RETURN TRIP</div>
              <div style={{ fontSize: 22, fontWeight: 900, color: "#9F1239", marginTop: 4 }}>
                Customer ⬅️ Warehouse
              </div>
              <div style={{ fontSize: 13, color: "#BE123C", fontWeight: 700, marginTop: 4 }}>
                ₹140 Reverse Shipping Paid
              </div>
            </div>
          </div>
        )}
      </div>
    </ReelsSafeZone>
  );
};

