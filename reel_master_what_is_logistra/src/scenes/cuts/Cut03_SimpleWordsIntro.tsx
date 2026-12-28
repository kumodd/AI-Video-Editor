import React from "react";
import { spring, useCurrentFrame, useVideoConfig } from "remotion";
import { ReelsSafeZone } from "../../shared/ReelsSafeZone";
import { PaperCutout } from "../../shared/PaperCutout";
import { IconCheckCircle } from "../../shared/SvgIcons";

export const Cut03_SimpleWordsIntro: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const entrance = spring({ frame, fps, config: { damping: 11, mass: 0.5, stiffness: 200 } });
  const markerSwipe = spring({ frame: frame - 12, fps, config: { damping: 14 } });
  const subSpring = spring({ frame: frame - 20, fps, config: { damping: 10, mass: 0.4 } });

  return (
    <ReelsSafeZone style={{ justifyContent: "center" }}>
      <div
        style={{
          transform: `scale(${Math.max(0, entrance * 1.15)})`,
          width: "100%",
          maxWidth: 920,
          display: "flex",
          flexDirection: "column",
          gap: 20,
        }}
      >
        <PaperCutout
          paperType="notebook"
          rotation={-1}
          tapeColor="rgba(250, 204, 21, 0.95)"
          tapePosition="top"
          pin={true}
          pinPosition="top-right"
          pinColor="#2563EB"
          style={{ padding: "52px 40px" }}
        >
          {/* Tag */}
          <div style={{ textAlign: "center", marginBottom: 24 }}>
            <span
              style={{
                background: "#EFF6FF",
                color: "#1D4ED8",
                border: "2px solid #3B82F6",
                padding: "10px 26px",
                borderRadius: 10,
                fontSize: 16,
                fontWeight: 900,
                letterSpacing: 2,
                fontFamily: "'Space Mono', monospace",
              }}
            >
              SIMPLIFIED DEFINITION
            </span>
          </div>

          <h2
            style={{
              fontSize: 60,
              fontWeight: 900,
              color: "#0F172A",
              textAlign: "center",
              lineHeight: 1.2,
              margin: 0,
              letterSpacing: -1,
            }}
          >
            Toh Aasan Bhasha Mein <br />
            <span style={{ position: "relative", display: "inline-block", color: "#1E3A8A" }}>
              <span
                style={{
                  position: "absolute",
                  bottom: 4,
                  left: 0,
                  height: "45%",
                  width: `${Math.min(100, Math.max(0, markerSwipe * 100))}%`,
                  background: "#FDE047",
                  zIndex: -1,
                  borderRadius: 4,
                }}
              />
              Samajhte Hain:
            </span>
          </h2>
        </PaperCutout>

        <div
          style={{
            transform: `scale(${Math.max(0, subSpring)}) rotate(1deg)`,
            alignSelf: "center",
            width: "88%",
          }}
        >
          <PaperCutout
            paperType="kraft"
            clip={true}
            clipPosition="top-left"
            tapePosition="none"
            style={{ padding: "18px 24px", textAlign: "center" }}
          >
            <div
              style={{
                fontSize: 18,
                fontWeight: 900,
                color: "#166534",
                display: "inline-flex",
                alignItems: "center",
                gap: 10,
                fontFamily: "'Space Mono', monospace",
              }}
            >
              <IconCheckCircle size={20} color="#16A34A" /> ZERO JARGON • 100% REAL TALK FOR FOUNDERS
            </div>
          </PaperCutout>
        </div>
      </div>
    </ReelsSafeZone>
  );
};
