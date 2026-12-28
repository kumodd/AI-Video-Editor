import React from "react";
import { spring, useCurrentFrame, useVideoConfig } from "remotion";
import { ReelsSafeZone } from "../shared/ReelsSafeZone";

export const Scene4_Doubt2_DedicatedStock: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cardSpring = spring({
    frame,
    fps,
    config: { damping: 11, mass: 0.6 },
  });

  const stampSpring = spring({
    frame: frame - 150,
    fps,
    config: { damping: 9, mass: 0.4 },
  });

  const b1 = spring({ frame: frame - 250, fps, config: { damping: 12, mass: 0.5 } });
  const b2 = spring({ frame: frame - 350, fps, config: { damping: 12, mass: 0.5 } });
  const b3 = spring({ frame: frame - 450, fps, config: { damping: 12, mass: 0.5 } });

  return (
    <ReelsSafeZone style={{ justifyContent: "center", fontFamily: "system-ui, sans-serif" }}>
      {/* Scrapbook Container */}
      <div
        style={{
          transform: `scale(${Math.max(0, cardSpring)}) rotate(0.5deg)`,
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
        {/* Purple/Blue Washi Tape */}
        <div
          style={{
            position: "absolute",
            top: -18,
            left: 40,
            transform: "rotate(-2deg)",
            width: 190,
            height: 38,
            background: "rgba(147, 51, 234, 0.85)",
            border: "1px dashed rgba(107, 33, 168, 0.6)",
          }}
        />

        {/* Section Badge */}
        <div style={{ textAlign: "center", marginBottom: 14 }}>
          <span
            style={{
              background: "#F3E8FF",
              color: "#7E22CE",
              border: "1.5px dashed #7E22CE",
              padding: "5px 18px",
              borderRadius: 6,
              fontSize: 14,
              fontWeight: 800,
              letterSpacing: 2,
              textTransform: "uppercase",
              display: "inline-block",
            }}
          >
            🔒 FOUNDER DOUBT #2: INVENTORY SAFETY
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
            "Shared Stock? Kya Inventory Mix Hogi?"
          </h1>
        </div>

        {/* Big Stamped Answer */}
        {frame >= 120 && (
          <div
            style={{
              transform: `scale(${Math.max(0, stampSpring)}) rotate(-1.5deg)`,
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
                fontSize: 34,
                color: "#059669",
                letterSpacing: 1.5,
              }}
            >
              🛡️ BILKUL NAHI!
            </div>
            <div style={{ fontSize: 17, color: "#065F46", fontWeight: 900, marginTop: 4 }}>
              "Infrastructure shared hota hai... inventory nahi!"
            </div>
          </div>
        )}

        {/* 3 Safety Pillars */}
        <div style={{ display: "flex", flexDirection: "column", gap: 10, marginBottom: 16 }}>
          {frame >= 220 && (
            <div
              style={{
                transform: `scale(${Math.max(0, b1)})`,
                background: "#F8FAFC",
                border: "2px solid #E2E8F0",
                borderRadius: 12,
                padding: "12px 18px",
                display: "flex",
                alignItems: "center",
                gap: 14,
              }}
            >
              <span style={{ fontSize: 26 }}>🏷️</span>
              <div>
                <div style={{ fontSize: 16, fontWeight: 900, color: "#1E293B" }}>
                  Dedicated Bins & Barcoded SKUs
                </div>
                <div style={{ fontSize: 13, color: "#64748B" }}>
                  Har brand ka stock alag rack aur barcoded bin mein lock hota hai
                </div>
              </div>
            </div>
          )}

          {frame >= 320 && (
            <div
              style={{
                transform: `scale(${Math.max(0, b2)})`,
                background: "#F8FAFC",
                border: "2px solid #E2E8F0",
                borderRadius: 12,
                padding: "12px 18px",
                display: "flex",
                alignItems: "center",
                gap: 14,
              }}
            >
              <span style={{ fontSize: 26 }}>📊</span>
              <div>
                <div style={{ fontSize: 16, fontWeight: 900, color: "#1E293B" }}>
                  Real-Time WMS Tech Control
                </div>
                <div style={{ fontSize: 13, color: "#64748B" }}>
                  Live tracking — aapke dashboard pe har unit ka live status
                </div>
              </div>
            </div>
          )}

          {frame >= 420 && (
            <div
              style={{
                transform: `scale(${Math.max(0, b3)})`,
                background: "#ECFDF5",
                border: "2px solid #A7F3D0",
                borderRadius: 12,
                padding: "12px 18px",
                display: "flex",
                alignItems: "center",
                gap: 14,
              }}
            >
              <span style={{ fontSize: 26 }}>🔒</span>
              <div>
                <div style={{ fontSize: 16, fontWeight: 900, color: "#065F46" }}>
                  100% Safe, Segregated & Independent
                </div>
                <div style={{ fontSize: 13, color: "#047857" }}>
                  Koi mixing nahi. Aapka inventory sirf aapka hai.
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </ReelsSafeZone>
  );
};

