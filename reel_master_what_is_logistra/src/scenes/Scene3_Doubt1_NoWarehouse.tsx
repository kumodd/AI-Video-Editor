import React from "react";
import { spring, useCurrentFrame, useVideoConfig } from "remotion";
import { ReelsSafeZone } from "../shared/ReelsSafeZone";

export const Scene3_Doubt1_NoWarehouse: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cardSpring = spring({
    frame,
    fps,
    config: { damping: 11, mass: 0.6 },
  });

  const compareSpring = spring({
    frame: frame - 180,
    fps,
    config: { damping: 12, mass: 0.5 },
  });

  const stampSpring = spring({
    frame: frame - 380,
    fps,
    config: { damping: 9, mass: 0.4 },
  });

  return (
    <ReelsSafeZone style={{ justifyContent: "center", fontFamily: "system-ui, sans-serif" }}>
      {/* Scrapbook Container */}
      <div
        style={{
          transform: `scale(${Math.max(0, cardSpring)}) rotate(-1deg)`,
          background: "#FFFFFF",
          padding: "32px 28px 36px",
          borderRadius: 22,
          boxShadow: "0 25px 60px rgba(50, 40, 30, 0.16)",
          width: "100%",
          maxWidth: 900,
          position: "relative",
          border: "3px solid #CBD5E1",
        }}
      >
        {/* Amber Washi Tape */}
        <div
          style={{
            position: "absolute",
            top: -18,
            right: 40,
            transform: "rotate(2deg)",
            width: 190,
            height: 38,
            background: "rgba(245, 158, 11, 0.85)",
            border: "1px dashed rgba(180, 83, 9, 0.6)",
          }}
        />

        {/* Section Badge */}
        <div style={{ textAlign: "center", marginBottom: 14 }}>
          <span
            style={{
              background: "#FEF2F2",
              color: "#DC2626",
              border: "1.5px dashed #DC2626",
              padding: "5px 18px",
              borderRadius: 6,
              fontSize: 14,
              fontWeight: 800,
              letterSpacing: 2,
              textTransform: "uppercase",
              display: "inline-block",
            }}
          >
            🤔 BIGGEST FOUNDER DOUBT #1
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
            "Kya Naya Warehouse Banana Padega?"
          </h1>
          <div style={{ fontSize: 16, color: "#64748B", fontWeight: 700, marginTop: 4 }}>
            "East mein fast delivery ke liye kya croron ka investment lagega?"
          </div>
        </div>

        {/* Big Stamped Answer */}
        {frame >= 140 && (
          <div
            style={{
              transform: `scale(${Math.max(0, stampSpring)}) rotate(-2deg)`,
              background: "#ECFDF5",
              border: "4px dashed #059669",
              borderRadius: 16,
              padding: "16px 20px",
              textAlign: "center",
              marginBottom: 18,
              boxShadow: "0 8px 24px rgba(5, 150, 105, 0.15)",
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
              🎉 BILKUL NAHI! ZERO CAPEX!
            </div>
            <div style={{ fontSize: 16, color: "#065F46", fontWeight: 800, marginTop: 4 }}>
              Pehle test karo... seedha croron ka investment nahi!
            </div>
          </div>
        )}

        {/* Side-by-Side Comparison */}
        {frame >= 170 && (
          <div
            style={{
              transform: `scale(${Math.max(0, compareSpring)})`,
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: 14,
              marginBottom: 16,
            }}
          >
            {/* The Hard Way */}
            <div
              style={{
                background: "#FEF2F2",
                border: "2px solid #FECDD3",
                borderRadius: 14,
                padding: "16px 16px",
              }}
            >
              <div style={{ fontSize: 14, fontWeight: 900, color: "#DC2626", textTransform: "uppercase" }}>
                ❌ APNA WAREHOUSE
              </div>
              <ul style={{ margin: "10px 0 0", paddingLeft: 18, fontSize: 13, color: "#991B1B", fontWeight: 700, lineHeight: 1.6 }}>
                <li>Heavy security deposits & 3-yr lease</li>
                <li>Staff hiring, operations & security cost</li>
                <li>Huge commitment before testing demand</li>
              </ul>
            </div>

            {/* The Smart Way: Logistra */}
            <div
              style={{
                background: "#F0FDF4",
                border: "2px solid #86EFAC",
                borderRadius: 14,
                padding: "16px 16px",
              }}
            >
              <div style={{ fontSize: 14, fontWeight: 900, color: "#059669", textTransform: "uppercase" }}>
                ✅ LOGISTRA SHARED MODEL
              </div>
              <ul style={{ margin: "10px 0 0", paddingLeft: 18, fontSize: 13, color: "#166534", fontWeight: 700, lineHeight: 1.6 }}>
                <li>Zero capex & zero fixed rent</li>
                <li>Pre-built warehouse + tech ready to use</li>
                <li>Start with best-sellers, scale as you grow</li>
              </ul>
            </div>
          </div>
        )}

        {/* Bottom Takeaway */}
        {frame >= 280 && (
          <div
            style={{
              background: "#FFFBEB",
              border: "1.5px solid #FDE68A",
              borderRadius: 10,
              padding: "10px 14px",
              textAlign: "center",
              fontSize: 14,
              fontWeight: 800,
              color: "#92400E",
            }}
          >
            💡 "Na naya warehouse banane ka jhanjhat... na koi bada commitment!"
          </div>
        )}
      </div>
    </ReelsSafeZone>
  );
};

