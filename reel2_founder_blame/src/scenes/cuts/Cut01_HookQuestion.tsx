import React from "react";
import { spring, useCurrentFrame, useVideoConfig } from "remotion";
import { ReelsSafeZone } from "../../shared/ReelsSafeZone";
import { PaperCutout } from "../../shared/PaperCutout";
import { IconThinking, IconQuestion } from "../../shared/SvgIcons";

export const Cut01_HookQuestion: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const entrance = spring({
    frame,
    fps,
    config: { damping: 11, mass: 0.5, stiffness: 210 },
  });

  const questionSpring = spring({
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
          rotation={-1.5}
          tapeColor="rgba(250, 204, 21, 0.9)"
          tapePosition="top"
          pin={true}
          pinPosition="top-left"
          pinColor="#EF4444"
          clip={true}
          clipPosition="top-right"
          style={{ padding: "48px 36px", textAlign: "center" }}
        >
          {/* Top Tag */}
          <div style={{ marginBottom: 20 }}>
            <span
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 8,
                background: "#FEF2F2",
                color: "#DC2626",
                border: "2px dashed #DC2626",
                padding: "8px 24px",
                borderRadius: 8,
                fontSize: 16,
                fontWeight: 900,
                letterSpacing: 2,
                fontFamily: "'Space Mono', monospace",
              }}
            >
              <IconThinking size={18} color="#DC2626" />
              THE D2C BLAME GAME
            </span>
          </div>

          {/* Hook Headline */}
          <h1
            style={{
              fontSize: 66,
              fontWeight: 900,
              color: "#0F172A",
              lineHeight: 1.15,
              margin: "0 0 20px",
              letterSpacing: -1,
            }}
          >
            “Customers <br />
            <span style={{ color: "#DC2626", textDecoration: "underline wavy #FBBF24 4px" }}>
              FAKE
            </span>{" "}
            Hain?
          </h1>

          {/* Pakka? Tag with Question Vector */}
          <div
            style={{
              transform: `scale(${Math.max(0, questionSpring)}) rotate(2deg)`,
              display: "inline-flex",
              alignItems: "center",
              gap: 12,
              background: "#0F172A",
              color: "#FDE047",
              padding: "14px 34px",
              borderRadius: 14,
              fontSize: 36,
              fontWeight: 900,
              boxShadow: "0 10px 25px rgba(0,0,0,0.2)",
            }}
          >
            <span>PAKKA?</span>
            <IconQuestion size={36} color="#FDE047" />
          </div>

          <div
            style={{
              marginTop: 28,
              fontSize: 19,
              fontWeight: 700,
              color: "#64748B",
            }}
          >
            Har founder yahi sochta hai jab Bihar aur East se RTO badhta hai.
          </div>
        </PaperCutout>
      </div>
    </ReelsSafeZone>
  );
};

