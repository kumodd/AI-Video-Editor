import React from "react";
import { spring, useCurrentFrame, useVideoConfig } from "remotion";
import { ReelsSafeZone } from "../shared/ReelsSafeZone";

export const Scene2_TheQuestion: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cardSpring = spring({
    frame,
    fps,
    config: { damping: 12, mass: 0.7 },
  });

  const timelineSpring = spring({
    frame: frame - 40,
    fps,
    config: { damping: 11, mass: 0.6 },
  });

  // Stamped RTO seal around frame 280 (when voiceover says "parcel pure aath din baad deliver hua?")
  const rtoStampSpring = spring({
    frame: frame - 280,
    fps,
    config: { damping: 8, mass: 0.4 },
  });

  return (
    <ReelsSafeZone style={{ justifyContent: "center", fontFamily: "system-ui, sans-serif" }}>
      {/* Rhetorical Question Card */}
      <div
        style={{
          transform: `scale(${Math.max(0, cardSpring)}) rotate(1deg)`,
          background: "#FFFFFF",
          border: "3px solid #CBD5E1",
          borderRadius: 22,
          padding: "34px 30px",
          width: "100%",
          maxWidth: 860,
          boxShadow: "0 25px 60px rgba(0,0,0,0.14)",
          position: "relative",
        }}
      >
        {/* Washi Tape */}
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

        {/* Question Header */}
        <div style={{ textAlign: "center", marginBottom: 20 }}>
          <span
            style={{
              background: "#FEF3C7",
              color: "#92400E",
              padding: "6px 18px",
              borderRadius: 20,
              fontSize: 16,
              fontWeight: 800,
              letterSpacing: 1.5,
              textTransform: "uppercase",
              display: "inline-block",
            }}
          >
            🤔 REALITY CHECK
          </span>
          <h2
            style={{
              fontSize: 38,
              fontWeight: 900,
              color: "#0F172A",
              margin: "10px 0 0",
              lineHeight: 1.2,
            }}
          >
            Jisne Khud Order Kiya... <br />
            <span style={{ color: "#DC2626" }}>Usne Reject Kyun Kiya?</span>
          </h2>
        </div>

        {/* 8-Day Delivery Timeline Scrapbook */}
        <div
          style={{
            transform: `scale(${Math.max(0, timelineSpring)})`,
            background: "#F8FAFC",
            border: "2px solid #E2E8F0",
            borderRadius: 16,
            padding: "20px 24px",
            marginBottom: 16,
          }}
        >
          <div style={{ fontSize: 16, fontWeight: 800, color: "#64748B", marginBottom: 14 }}>
            📦 SHIPMENT TRACKING AUDIT
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
              <span style={{ fontSize: 22 }}>🛒</span>
              <div style={{ flex: 1, fontSize: 18, fontWeight: 700, color: "#1E293B" }}>
                Day 1: Customer Places Order (Patna)
              </div>
              <span style={{ color: "#059669", fontWeight: 800 }}>✓ Placed</span>
            </div>

            <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
              <span style={{ fontSize: 22 }}>🚚</span>
              <div style={{ flex: 1, fontSize: 18, fontWeight: 600, color: "#64748B" }}>
                Day 3-5: In Transit (North Hub to East)
              </div>
              <span style={{ color: "#D97706", fontWeight: 800 }}>1,800 KM</span>
            </div>

            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 14,
                background: "#FEF2F2",
                padding: "10px 14px",
                borderRadius: 10,
                border: "1px dashed #EF4444",
              }}
            >
              <span style={{ fontSize: 22 }}>⏱️</span>
              <div style={{ flex: 1, fontSize: 18, fontWeight: 800, color: "#DC2626" }}>
                Day 8: Out For Delivery (Too Late!)
              </div>
              <span style={{ color: "#DC2626", fontWeight: 900 }}>8 DAYS</span>
            </div>
          </div>
        </div>

        {/* Rhetorical Takeaway */}
        <div
          style={{
            fontFamily: "'Courier New', monospace",
            fontSize: 20,
            color: "#475569",
            fontWeight: 700,
            textAlign: "center",
          }}
        >
          Checkout pe 7-9 din dikha tha... parcel 8 din baad pahuncha.
        </div>

        {/* Giant Stamped RTO Seal at Frame 280 */}
        {frame >= 260 && (
          <div
            style={{
              position: "absolute",
              top: "60%",
              left: "50%",
              transform: `translate(-50%, -50%) scale(${Math.max(0, rtoStampSpring)}) rotate(-8deg)`,
              background: "rgba(220, 38, 38, 0.95)",
              border: "6px solid #FFFFFF",
              borderRadius: 18,
              padding: "18px 34px",
              boxShadow: "0 20px 50px rgba(220, 38, 38, 0.4)",
              textAlign: "center",
              zIndex: 10,
            }}
          >
            <div
              style={{
                fontFamily: "Impact, sans-serif",
                fontSize: 52,
                letterSpacing: 3,
                color: "#FFFFFF",
                lineHeight: 1,
              }}
            >
              RTO: ORDER REJECTED!
            </div>
            <div
              style={{
                color: "#FEE2E2",
                fontSize: 18,
                fontWeight: 800,
                marginTop: 6,
                letterSpacing: 1.5,
                textTransform: "uppercase",
              }}
            >
              ❌ Too Late To Deliver
            </div>
          </div>
        )}
      </div>
    </ReelsSafeZone>
  );
};
