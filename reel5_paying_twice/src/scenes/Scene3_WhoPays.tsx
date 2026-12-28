import React from "react";
import { spring, useCurrentFrame, useVideoConfig } from "remotion";
import { ReelsSafeZone } from "../shared/ReelsSafeZone";

export const Scene3_WhoPays: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cardSpring = spring({
    frame,
    fps,
    config: { damping: 11, mass: 0.6 },
  });

  const customerSpring = spring({
    frame: frame - 60,
    fps,
    config: { damping: 12, mass: 0.5 },
  });

  const brandSpring = spring({
    frame: frame - 125,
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
          padding: "36px 32px 42px",
          borderRadius: 22,
          boxShadow: "0 25px 60px rgba(50, 40, 30, 0.16)",
          width: "100%",
          maxWidth: 880,
          position: "relative",
          border: "3px solid #CBD5E1",
        }}
      >
        {/* Top Washi Tape */}
        <div
          style={{
            position: "absolute",
            top: -18,
            left: "50%",
            transform: "translateX(-50%) rotate(2deg)",
            width: 220,
            height: 38,
            background: "rgba(251, 191, 36, 0.85)",
            border: "1px dashed rgba(217, 119, 6, 0.6)",
          }}
        />

        {/* Badge */}
        <div style={{ textAlign: "center", marginBottom: 18 }}>
          <span
            style={{
              background: "#FEE2E2",
              color: "#DC2626",
              border: "1px dashed #DC2626",
              padding: "6px 18px",
              borderRadius: 6,
              fontSize: 15,
              fontWeight: 800,
              letterSpacing: 2,
              textTransform: "uppercase",
              display: "inline-block",
            }}
          >
            🤔 THE MILLION DOLLAR QUESTION
          </span>
        </div>

        {/* Main Question */}
        <h1
          style={{
            fontSize: 48,
            fontWeight: 900,
            color: "#0F172A",
            textAlign: "center",
            lineHeight: 1.18,
            margin: "0 0 28px",
          }}
        >
          Is 4,000 KM Ke Chakkar Ka <br />
          <span style={{ color: "#DC2626" }}>Bill Kaun Bharta Hai?</span>
        </h1>

        {/* Split Comparison Cards */}
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          {/* Option A: Customer */}
          {frame >= 50 && (
            <div
              style={{
                transform: `scale(${Math.max(0, customerSpring)})`,
                background: "#F8FAFC",
                border: "2px solid #E2E8F0",
                borderRadius: 14,
                padding: "16px 20px",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                opacity: frame >= 125 ? 0.6 : 1,
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                <span style={{ fontSize: 28 }}>👤</span>
                <div>
                  <div style={{ fontSize: 20, fontWeight: 800, color: "#1E293B" }}>Customer?</div>
                  <div style={{ fontSize: 14, color: "#64748B" }}>Order reject kiya, baat khatam</div>
                </div>
              </div>
              <div
                style={{
                  background: "#F1F5F9",
                  border: "1.5px solid #CBD5E1",
                  borderRadius: 8,
                  padding: "6px 12px",
                  fontSize: 14,
                  fontWeight: 800,
                  color: "#64748B",
                }}
              >
                ₹0 Paid
              </div>
            </div>
          )}

          {/* Option B: Brand (Massive Stamped Card) */}
          {frame >= 125 && (
            <div
              style={{
                transform: `scale(${Math.max(0, brandSpring)}) rotate(-2deg)`,
                background: "#FEF2F2",
                border: "3.5px dashed #DC2626",
                borderRadius: 18,
                padding: "24px 24px",
                boxShadow: "0 12px 30px rgba(220, 38, 38, 0.2)",
                position: "relative",
              }}
            >
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                  <span style={{ fontSize: 36 }}>🏢</span>
                  <div>
                    <div style={{ fontSize: 28, fontWeight: 900, color: "#991B1B" }}>
                      OBVIOUSLY... BRAND!
                    </div>
                    <div style={{ fontSize: 16, color: "#7F1D1D", fontWeight: 700, marginTop: 2 }}>
                      100% loss brand ke account se kata
                    </div>
                  </div>
                </div>

                <div
                  style={{
                    background: "#DC2626",
                    color: "#FFFFFF",
                    borderRadius: 10,
                    padding: "8px 16px",
                    fontFamily: "Impact, sans-serif",
                    fontSize: 24,
                    letterSpacing: 1,
                  }}
                >
                  DOUBLE KHARCHA!
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Footer Note */}
        {frame >= 160 && (
          <div
            style={{
              marginTop: 22,
              textAlign: "center",
              fontSize: 16,
              fontWeight: 700,
              color: "#64748B",
            }}
          >
            Customer ko blame karna aasaan hai... par kharcha kaun jod raha hai? 👇
          </div>
        )}
      </div>
    </ReelsSafeZone>
  );
};

