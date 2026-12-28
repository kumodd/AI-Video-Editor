import React from "react";
import { spring, useCurrentFrame, useVideoConfig } from "remotion";
import { ReelsSafeZone } from "../../shared/ReelsSafeZone";
import { PaperCutout } from "../../shared/PaperCutout";
import { IconShoppingCart, IconCheckCircle, IconQuestion } from "../../shared/SvgIcons";

export const Cut05_CustomerIntent: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const entrance = spring({
    frame,
    fps,
    config: { damping: 11, mass: 0.5, stiffness: 210 },
  });

  const intentCardSpring = spring({
    frame: frame - 14,
    fps,
    config: { damping: 10, mass: 0.4 },
  });

  return (
    <ReelsSafeZone style={{ justifyContent: "center", fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif" }}>
      <div
        style={{
          transform: `scale(${Math.max(0, entrance * 1.15)})`,
          width: "100%",
          maxWidth: 920,
        }}
      >
        <PaperCutout
          paperType="clean"
          rotation={-1}
          tapeColor="rgba(56, 189, 248, 0.9)"
          tapePosition="top"
          pin={true}
          pinPosition="top-left"
          pinColor="#2563EB"
          clip={true}
          clipPosition="top-right"
          style={{ padding: "44px 34px" }}
        >
          {/* Tag */}
          <div style={{ textAlign: "center", marginBottom: 18 }}>
            <span
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 8,
                background: "#EFF6FF",
                color: "#1D4ED8",
                border: "2px dashed #3B82F6",
                padding: "8px 24px",
                borderRadius: 8,
                fontSize: 15,
                fontWeight: 900,
                letterSpacing: 2,
                fontFamily: "'Space Mono', monospace",
              }}
            >
              <IconQuestion size={18} color="#1D4ED8" />
              THE UNASKED QUESTION
            </span>
          </div>

          <h2
            style={{
              fontSize: 50,
              fontWeight: 900,
              color: "#0F172A",
              textAlign: "center",
              lineHeight: 1.2,
              margin: "0 0 24px",
            }}
          >
            Kya Kisi Ne Poocha: <br />
            <span style={{ color: "#2563EB" }}>Jis Customer Ne Khud Order Kiya...</span> <br />
            Usne Mana Kyun Kiya?
          </h2>

          {/* Genuine Intent Receipt Card */}
          <div
            style={{
              transform: `scale(${Math.max(0, intentCardSpring)}) rotate(1deg)`,
              background: "#F8FAFC",
              border: "3px solid #CBD5E1",
              borderRadius: 16,
              padding: "22px 24px",
              boxShadow: "0 10px 25px rgba(0,0,0,0.06)",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 14 }}>
              <div
                style={{
                  background: "#DCFCE7",
                  padding: 10,
                  borderRadius: 12,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <IconCheckCircle size={28} color="#16A34A" />
              </div>
              <div>
                <div
                  style={{
                    fontSize: 14,
                    fontWeight: 900,
                    color: "#166534",
                    fontFamily: "'Space Mono', monospace",
                  }}
                >
                  HIGH BUYING INTENT AT TIME OF ORDER
                </div>
                <div style={{ fontSize: 20, fontWeight: 900, color: "#0F172A" }}>
                  Real Phone Number • Full Address • Real Need
                </div>
              </div>
            </div>

            <div
              style={{
                background: "#FFFFFF",
                border: "2px dashed #94A3B8",
                borderRadius: 12,
                padding: "14px 18px",
                fontSize: 18,
                fontWeight: 800,
                color: "#475569",
                display: "flex",
                alignItems: "center",
                gap: 10,
              }}
            >
              <IconShoppingCart size={22} color="#2563EB" />
              <span>Us waqt customer ko product sach mein chahiye tha!</span>
            </div>
          </div>
        </PaperCutout>
      </div>
    </ReelsSafeZone>
  );
};

