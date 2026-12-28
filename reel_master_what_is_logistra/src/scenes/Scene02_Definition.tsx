import React from "react";
import { spring, useCurrentFrame, useVideoConfig } from "remotion";
import { ReelsSafeZone } from "../shared/ReelsSafeZone";
import { PaperCutout } from "../shared/PaperCutout";

export const Scene02_Definition: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const entrance = spring({ frame, fps, config: { damping: 11, mass: 0.6 } });
  const stamp = spring({ frame: frame - 25, fps, config: { damping: 9, mass: 0.4 } });

  return (
    <ReelsSafeZone style={{ justifyContent: "center", fontFamily: "system-ui, sans-serif" }}>
      <div style={{ transform: `scale(${Math.max(0, entrance)})`, width: "100%", maxWidth: 880 }}>
        <PaperCutout
          paperType="kraft"
          rotation={-1}
          tapeColor="rgba(16, 185, 129, 0.88)"
          tapePosition="top-left"
          pin={true}
          pinPosition="top-right"
          pinColor="#2563EB"
        >
          <div style={{ textAlign: "center", marginBottom: 12 }}>
            <span
              style={{
                background: "#ECFDF5",
                color: "#059669",
                border: "1.5px dashed #059669",
                padding: "6px 18px",
                borderRadius: 8,
                fontSize: 14,
                fontWeight: 900,
                letterSpacing: 2,
                textTransform: "uppercase",
              }}
            >
              🌱 AASAN BHASHA MEIN:
            </span>
          </div>

          <h1
            style={{
              fontSize: 44,
              fontWeight: 900,
              color: "#0F172A",
              textAlign: "center",
              lineHeight: 1.15,
              margin: "0 0 20px",
            }}
          >
            Logistra Ek <br />
            <span style={{ color: "#059669", background: "#FEF08A", padding: "2px 10px", borderRadius: 6 }}>
              Shared Fulfillment Partner
            </span> Hai!
          </h1>

          {/* Stamped Definition Seal */}
          {frame >= 20 && (
            <div
              style={{
                transform: `scale(${Math.max(0, stamp)}) rotate(-2deg)`,
                background: "#FFFFFF",
                border: "3.5px dashed #059669",
                borderRadius: 16,
                padding: "20px 24px",
                textAlign: "center",
                boxShadow: "0 10px 30px rgba(5, 150, 105, 0.18)",
              }}
            >
              <div style={{ fontSize: 36, marginBottom: 6 }}>🤝 🏬</div>
              <div
                style={{
                  fontFamily: "Impact, Charcoal, sans-serif",
                  fontSize: 28,
                  color: "#065F46",
                  letterSpacing: 1.5,
                }}
              >
                SHARED INFRASTRUCTURE FOR D2C BRANDS
              </div>
              <div style={{ fontSize: 16, color: "#047857", fontWeight: 800, marginTop: 4 }}>
                Aapka stock, hamara ground network & fast delivery!
              </div>
            </div>
          )}
        </PaperCutout>
      </div>
    </ReelsSafeZone>
  );
};

