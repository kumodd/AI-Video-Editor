import React from "react";
import { spring, useCurrentFrame, useVideoConfig } from "remotion";
import { ReelsSafeZone } from "../../shared/ReelsSafeZone";
import { PaperCutout } from "../../shared/PaperCutout";
import { IconThinking, IconQuestion } from "../../shared/SvgIcons";

export const Cut04_RealityCheck: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const entrance = spring({
    frame,
    fps,
    config: { damping: 11, mass: 0.5, stiffness: 210 },
  });

  const highlightSpring = spring({
    frame: frame - 15,
    fps,
    config: { damping: 14 },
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
          paperType="notebook"
          rotation={1}
          tapeColor="rgba(250, 204, 21, 0.9)"
          tapePosition="top"
          pin={true}
          pinPosition="top-center"
          pinColor="#EF4444"
          clip={true}
          clipPosition="top-left"
          style={{ padding: "48px 36px", textAlign: "center" }}
        >
          {/* Tag */}
          <div style={{ marginBottom: 20 }}>
            <span
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 8,
                background: "#FEF3C7",
                color: "#92400E",
                border: "2px solid #F59E0B",
                padding: "8px 24px",
                borderRadius: 8,
                fontSize: 16,
                fontWeight: 900,
                letterSpacing: 2,
                fontFamily: "'Space Mono', monospace",
              }}
            >
              <IconThinking size={18} color="#92400E" />
              THE REALITY CHECK
            </span>
          </div>

          {/* Question Headline */}
          <h2
            style={{
              fontSize: 54,
              fontWeight: 900,
              color: "#0F172A",
              lineHeight: 1.25,
              margin: "0 0 24px",
            }}
          >
            Ab Aap Hi Batao... <br />
            Kya{" "}
            <span style={{ position: "relative", display: "inline-block", color: "#DC2626" }}>
              <span
                style={{
                  position: "absolute",
                  bottom: 4,
                  left: 0,
                  height: "40%",
                  width: `${Math.min(100, Math.max(0, highlightSpring * 100))}%`,
                  background: "#FDE047",
                  zIndex: -1,
                  borderRadius: 4,
                }}
              />
              SACH MEIN
            </span>{" "}
            Customer Ki Galti Hai?
          </h2>

          <div
            style={{
              background: "#F8FAFC",
              border: "2.5px dashed #94A3B8",
              borderRadius: 14,
              padding: "20px 24px",
              display: "inline-flex",
              alignItems: "center",
              gap: 12,
              boxShadow: "0 6px 18px rgba(0,0,0,0.04)",
            }}
          >
            <IconQuestion size={28} color="#DC2626" />
            <span style={{ fontSize: 22, fontWeight: 800, color: "#475569" }}>
              Let's audit the actual customer journey before blaming intent!
            </span>
          </div>
        </PaperCutout>
      </div>
    </ReelsSafeZone>
  );
};

