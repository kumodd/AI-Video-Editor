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

  const priceTagSpring = spring({
    frame: frame - 60,
    fps,
    config: { damping: 10, mass: 0.5 },
  });

  const questionSpring = spring({
    frame: frame - 180,
    fps,
    config: { damping: 9, mass: 0.4 },
  });

  return (
    <ReelsSafeZone style={{ justifyContent: "center", fontFamily: "system-ui, sans-serif" }}>
      {/* Scrapbook Container */}
      <div
        style={{
          transform: `scale(${Math.max(0, cardSpring)}) rotate(-0.5deg)`,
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
            transform: "translateX(-50%) rotate(1deg)",
            width: 220,
            height: 38,
            background: "rgba(250, 204, 21, 0.88)",
            border: "1px dashed rgba(202, 138, 4, 0.6)",
          }}
        />

        {/* Section Badge */}
        <div style={{ textAlign: "center", marginBottom: 16 }}>
          <span
            style={{
              background: "#F1F5F9",
              color: "#334155",
              border: "1.5px dashed #64748B",
              padding: "6px 20px",
              borderRadius: 6,
              fontSize: 15,
              fontWeight: 800,
              letterSpacing: 2,
              textTransform: "uppercase",
              display: "inline-block",
            }}
          >
            ⚔️ THE ECOMMERCE SHOWDOWN
          </span>
        </div>

        {/* Main Hook Headline */}
        <h1
          style={{
            fontSize: 46,
            fontWeight: 900,
            color: "#0F172A",
            textAlign: "center",
            lineHeight: 1.18,
            margin: "0 0 24px",
          }}
        >
          Do Alag Brands. <br />
          <span style={{ color: "#2563EB" }}>Bilkul Same Product.</span>
        </h1>

        {/* Split Side-by-Side Product Cards */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginBottom: 20 }}>
          {/* Brand A */}
          <div
            style={{
              background: "#F8FAFC",
              border: "2px solid #CBD5E1",
              borderRadius: 16,
              padding: "18px 16px",
              textAlign: "center",
              boxShadow: "0 4px 12px rgba(0,0,0,0.04)",
            }}
          >
            <div style={{ fontSize: 36, marginBottom: 6 }}>🧴</div>
            <div style={{ fontSize: 20, fontWeight: 900, color: "#1E293B" }}>
              BRAND "A"
            </div>
            <div style={{ fontSize: 13, color: "#64748B", fontWeight: 700, marginTop: 2 }}>
              D2C Skincare / Fashion
            </div>

            {/* Price Tag */}
            <div
              style={{
                transform: `scale(${Math.max(0, priceTagSpring)})`,
                background: "#FEF2F2",
                border: "1.5px solid #FECDD3",
                borderRadius: 8,
                padding: "6px 12px",
                marginTop: 10,
                display: "inline-block",
              }}
            >
              <span style={{ fontSize: 18, fontWeight: 900, color: "#DC2626" }}>
                Price: ₹999
              </span>
            </div>
          </div>

          {/* Brand B */}
          <div
            style={{
              background: "#F0FDF4",
              border: "2px solid #86EFAC",
              borderRadius: 16,
              padding: "18px 16px",
              textAlign: "center",
              boxShadow: "0 4px 12px rgba(0,0,0,0.04)",
            }}
          >
            <div style={{ fontSize: 36, marginBottom: 6 }}>🧴</div>
            <div style={{ fontSize: 20, fontWeight: 900, color: "#065F46" }}>
              BRAND "B"
            </div>
            <div style={{ fontSize: 13, color: "#059669", fontWeight: 700, marginTop: 2 }}>
              Direct Competitor
            </div>

            {/* Price Tag */}
            <div
              style={{
                transform: `scale(${Math.max(0, priceTagSpring)})`,
                background: "#ECFDF5",
                border: "1.5px solid #A7F3D0",
                borderRadius: 8,
                padding: "6px 12px",
                marginTop: 10,
                display: "inline-block",
              }}
            >
              <span style={{ fontSize: 18, fontWeight: 900, color: "#059669" }}>
                Price: ₹999
              </span>
            </div>
          </div>
        </div>

        {/* Question Reveal: Why does one win? */}
        {frame >= 170 && (
          <div
            style={{
              transform: `scale(${Math.max(0, questionSpring)}) rotate(-1deg)`,
              background: "#FEF2F2",
              border: "3.5px dashed #DC2626",
              borderRadius: 16,
              padding: "16px 20px",
              textAlign: "center",
              boxShadow: "0 8px 24px rgba(220, 38, 38, 0.12)",
            }}
          >
            <div
              style={{
                fontFamily: "Impact, Charcoal, sans-serif",
                fontSize: 28,
                color: "#DC2626",
                letterSpacing: 1.5,
                lineHeight: 1.15,
              }}
            >
              PAR EK BRAND JEET JATA HAI... <br />
              AUR DOOSRA CUSTOMER KHO DETA HAI!
            </div>
            <div style={{ fontSize: 16, color: "#991B1B", fontWeight: 800, marginTop: 4 }}>
              Dono ka product same... toh farq kahan hai? 🤔
            </div>
          </div>
        )}
      </div>
    </ReelsSafeZone>
  );
};

