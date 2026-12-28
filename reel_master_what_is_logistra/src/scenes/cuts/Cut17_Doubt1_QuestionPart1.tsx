import React from "react";
import { spring, useCurrentFrame, useVideoConfig } from "remotion";
import { ReelsSafeZone } from "../../shared/ReelsSafeZone";
import { PaperCutout } from "../../shared/PaperCutout";
import { IconAlertTriangle, IconThinking } from "../../shared/SvgIcons";

export const Cut17_Doubt1_QuestionPart1: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const entrance = spring({ frame, fps, config: { damping: 11, mass: 0.5, stiffness: 210 } });
  const highlightSpring = spring({ frame: frame - 15, fps, config: { damping: 14 } });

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
          paperType="notebook"
          rotation={-1.5}
          tapeColor="rgba(250, 204, 21, 0.9)"
          tapePosition="top"
          pin={true}
          pinPosition="top-left"
          pinColor="#EF4444"
          clip={true}
          clipPosition="top-right"
          style={{ padding: "48px 36px" }}
        >
          {/* Badge */}
          <div style={{ textAlign: "center", marginBottom: 22 }}>
            <span
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 8,
                background: "#FEF2F2",
                color: "#DC2626",
                border: "2px solid #EF4444",
                padding: "8px 24px",
                borderRadius: 8,
                fontSize: 16,
                fontWeight: 900,
                letterSpacing: 2,
                fontFamily: "'Space Mono', monospace",
              }}
            >
              <IconAlertTriangle size={18} color="#DC2626" />
              DOUBT NUMBER 01 (PART 1)
            </span>
          </div>

          <h2
            style={{
              fontSize: 56,
              fontWeight: 900,
              color: "#0F172A",
              textAlign: "center",
              lineHeight: 1.2,
              margin: 0,
            }}
          >
            “East Mein{" "}
            <span style={{ position: "relative", display: "inline-block", color: "#1D4ED8" }}>
              <span
                style={{
                  position: "absolute",
                  bottom: 4,
                  left: 0,
                  height: "42%",
                  width: `${Math.min(100, Math.max(0, highlightSpring * 100))}%`,
                  background: "#FDE047",
                  zIndex: -1,
                  borderRadius: 4,
                }}
              />
              Fast Delivery
            </span>{" "}
            <br />
            Dene Ke Liye...”
          </h2>

          <div
            style={{
              marginTop: 38,
              background: "#F8FAFC",
              border: "2.5px dashed #94A3B8",
              borderRadius: 16,
              padding: "20px 22px",
              textAlign: "center",
              fontSize: 22,
              fontWeight: 800,
              color: "#475569",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: 12,
            }}
          >
            <IconThinking size={26} color="#64748B" />
            <span>Customer wants 24-48h speed in Bihar, Bengal, Odisha & Jharkhand...</span>
          </div>
        </PaperCutout>
      </div>
    </ReelsSafeZone>
  );
};
