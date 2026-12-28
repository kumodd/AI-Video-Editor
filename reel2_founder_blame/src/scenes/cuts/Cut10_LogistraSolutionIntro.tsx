import React from "react";
import { spring, useCurrentFrame, useVideoConfig } from "remotion";
import { ReelsSafeZone } from "../../shared/ReelsSafeZone";
import { PaperCutout } from "../../shared/PaperCutout";
import { IconBolt, IconSparkles } from "../../shared/SvgIcons";

export const Cut10_LogistraSolutionIntro: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const entrance = spring({
    frame,
    fps,
    config: { damping: 11, mass: 0.5, stiffness: 220 },
  });

  const sealSpring = spring({
    frame: frame - 12,
    fps,
    config: { damping: 8, mass: 0.4 },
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
          tapeColor="rgba(34, 197, 94, 0.9)"
          tapePosition="top"
          pin={true}
          pinPosition="top-center"
          pinColor="#10B981"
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
                background: "#DCFCE7",
                color: "#166534",
                border: "2px dashed #16A34A",
                padding: "8px 26px",
                borderRadius: 8,
                fontSize: 16,
                fontWeight: 900,
                letterSpacing: 2,
                fontFamily: "'Space Mono', monospace",
              }}
            >
              <IconSparkles size={18} color="#166534" />
              THE STRATEGIC SHIFT
            </span>
          </div>

          <h1
            style={{
              fontSize: 62,
              fontWeight: 900,
              color: "#0F172A",
              lineHeight: 1.15,
              margin: "0 0 24px",
            }}
          >
            Logistra Isi Gap Ko <br />
            <span style={{ color: "#16A34A", textDecoration: "underline" }}>
              Fill Karta Hai!
            </span>
          </h1>

          {/* Stamped Green Badge */}
          <div
            style={{
              transform: `scale(${Math.max(0, sealSpring)}) rotate(2deg)`,
              display: "inline-flex",
              alignItems: "center",
              gap: 12,
              background: "#16A34A",
              color: "#FFFFFF",
              padding: "16px 40px",
              borderRadius: 18,
              fontSize: 32,
              fontWeight: 900,
              letterSpacing: 2,
              fontFamily: "'Space Mono', monospace",
              boxShadow: "0 12px 30px rgba(22, 163, 74, 0.3)",
            }}
          >
            <IconBolt size={32} color="#FFFFFF" />
            <span>SOLVE THE DISTANCE • SOLVE RTO</span>
          </div>
        </PaperCutout>
      </div>
    </ReelsSafeZone>
  );
};

