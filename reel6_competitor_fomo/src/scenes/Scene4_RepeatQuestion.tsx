import React from "react";
import { spring, useCurrentFrame, useVideoConfig } from "remotion";
import { ReelsSafeZone } from "../shared/ReelsSafeZone";

export const Scene4_RepeatQuestion: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cardSpring = spring({
    frame,
    fps,
    config: { damping: 11, mass: 0.6 },
  });

  const brandASpring = spring({
    frame: frame - 40,
    fps,
    config: { damping: 12, mass: 0.5 },
  });

  const brandBSpring = spring({
    frame: frame - 110,
    fps,
    config: { damping: 9, mass: 0.4 },
  });

  return (
    <ReelsSafeZone style={{ justifyContent: "center", fontFamily: "system-ui, sans-serif" }}>
      {/* Scrapbook Question Card */}
      <div
        style={{
          transform: `scale(${Math.max(0, cardSpring)}) rotate(-1deg)`,
          background: "#FFFFFF",
          padding: "34px 30px 38px",
          borderRadius: 22,
          boxShadow: "0 25px 60px rgba(50, 40, 30, 0.16)",
          width: "100%",
          maxWidth: 880,
          position: "relative",
          border: "3px solid #CBD5E1",
        }}
      >
        {/* Yellow Washi Tape */}
        <div
          style={{
            position: "absolute",
            top: -18,
            left: "50%",
            transform: "translateX(-50%) rotate(1.5deg)",
            width: 220,
            height: 38,
            background: "rgba(250, 204, 21, 0.88)",
            border: "1px dashed rgba(202, 138, 4, 0.6)",
          }}
        />

        {/* Badge */}
        <div style={{ textAlign: "center", marginBottom: 16 }}>
          <span
            style={{
              background: "#FEE2E2",
              color: "#DC2626",
              border: "1px dashed #DC2626",
              padding: "6px 20px",
              borderRadius: 6,
              fontSize: 15,
              fontWeight: 800,
              letterSpacing: 2,
              textTransform: "uppercase",
              display: "inline-block",
            }}
          >
            🎯 THE REPEAT PURCHASE BATTLE
          </span>
        </div>

        {/* Main Question */}
        <h1
          style={{
            fontSize: 42,
            fontWeight: 900,
            color: "#0F172A",
            textAlign: "center",
            lineHeight: 1.18,
            margin: "0 0 24px",
          }}
        >
          Agle Mahine Wo Customer <br />
          <span style={{ color: "#DC2626" }}>Kiske App Pe Jayega?</span>
        </h1>

        {/* Side by Side Outcome */}
        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          {/* Brand A */}
          {frame >= 35 && (
            <div
              style={{
                transform: `scale(${Math.max(0, brandASpring)})`,
                background: "#F8FAFC",
                border: "2px solid #E2E8F0",
                borderRadius: 14,
                padding: "16px 20px",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                opacity: frame >= 110 ? 0.55 : 1,
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <span style={{ fontSize: 26 }}>⏳</span>
                <div>
                  <div style={{ fontSize: 18, fontWeight: 800, color: "#1E293B" }}>
                    Brand A (8-Day Wait)
                  </div>
                  <div style={{ fontSize: 13, color: "#64748B" }}>"Bohot time lagta hai inka parcel aane mein"</div>
                </div>
              </div>
              <div
                style={{
                  background: "#F1F5F9",
                  border: "1.5px solid #CBD5E1",
                  borderRadius: 8,
                  padding: "4px 12px",
                  fontSize: 13,
                  fontWeight: 800,
                  color: "#64748B",
                }}
              >
                ❌ Lost Customer
              </div>
            </div>
          )}

          {/* Brand B (Massive Winner Card) */}
          {frame >= 105 && (
            <div
              style={{
                transform: `scale(${Math.max(0, brandBSpring)}) rotate(-1.5deg)`,
                background: "#ECFDF5",
                border: "3.5px dashed #059669",
                borderRadius: 18,
                padding: "20px 22px",
                boxShadow: "0 10px 30px rgba(5, 150, 105, 0.2)",
              }}
            >
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                  <span style={{ fontSize: 36 }}>🏆</span>
                  <div>
                    <div style={{ fontSize: 26, fontWeight: 900, color: "#065F46" }}>
                      OBVIOUSLY... BRAND "B"!
                    </div>
                    <div style={{ fontSize: 15, color: "#047857", fontWeight: 700, marginTop: 2 }}>
                      Jo bina intezaar karaye deliver kare!
                    </div>
                  </div>
                </div>

                <div
                  style={{
                    background: "#059669",
                    color: "#FFFFFF",
                    borderRadius: 10,
                    padding: "8px 14px",
                    fontFamily: "Impact, sans-serif",
                    fontSize: 20,
                    letterSpacing: 1,
                  }}
                >
                  100% REPEAT!
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Footer Note */}
        {frame >= 140 && (
          <div
            style={{
              marginTop: 20,
              textAlign: "center",
              fontSize: 16,
              fontWeight: 800,
              color: "#334155",
            }}
          >
            Speed is the biggest conversion & retention advantage in D2C! 🚀
          </div>
        )}
      </div>
    </ReelsSafeZone>
  );
};

