import React from "react";
import { spring, useCurrentFrame, useVideoConfig } from "remotion";
import { ReelsSafeZone } from "../../shared/ReelsSafeZone";
import { PaperCutout } from "../../shared/PaperCutout";
import {
  IconAlertTriangle,
  IconPackage,
  IconQuestion,
} from "../../shared/SvgIcons";

export const Cut22_Doubt2_QuestionPart1: React.FC = () => {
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
          paperType="kraft"
          rotation={-1.5}
          tapeColor="rgba(239, 68, 68, 0.9)"
          tapePosition="top"
          pin={true}
          pinPosition="top-left"
          pinColor="#EF4444"
          clip={true}
          clipPosition="top-right"
          style={{ padding: "48px 36px", textAlign: "center" }}
        >
          {/* Tag */}
          <div style={{ marginBottom: 20 }}>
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
              DOUBT NUMBER 02
            </span>
          </div>

          <h2
            style={{
              fontSize: 52,
              fontWeight: 900,
              color: "#0F172A",
              lineHeight: 1.2,
              margin: "0 0 26px",
            }}
          >
            “Shared Fulfillment Ka Matlab <br />
            Kya{" "}
            <span style={{ position: "relative", display: "inline-block", color: "#DC2626" }}>
              <span
                style={{
                  position: "absolute",
                  bottom: 4,
                  left: 0,
                  height: "40%",
                  width: `${Math.min(100, Math.max(0, highlightSpring * 100))}%`,
                  background: "#FEE2E2",
                  zIndex: -1,
                  borderRadius: 4,
                }}
              />
              Shared Stock
            </span>{" "}
            Hota Hai?”
          </h2>

          <div
            style={{
              background: "#FFFFFF",
              border: "2.5px dashed #94A3B8",
              borderRadius: 14,
              padding: "20px 24px",
              display: "inline-block",
              boxShadow: "0 6px 18px rgba(0,0,0,0.06)",
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: 12,
                marginBottom: 8,
              }}
            >
              <IconPackage size={30} color="#64748B" />
              <IconQuestion size={26} color="#DC2626" />
              <IconPackage size={30} color="#64748B" />
              <IconQuestion size={26} color="#DC2626" />
              <IconPackage size={30} color="#64748B" />
            </div>
            <div style={{ fontSize: 20, fontWeight: 800, color: "#64748B" }}>
              Will different brands' products sit together?
            </div>
          </div>
        </PaperCutout>
      </div>
    </ReelsSafeZone>
  );
};
