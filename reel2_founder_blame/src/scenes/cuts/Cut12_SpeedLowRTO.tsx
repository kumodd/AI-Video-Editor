import React from "react";
import { spring, useCurrentFrame, useVideoConfig } from "remotion";
import { ReelsSafeZone } from "../../shared/ReelsSafeZone";
import { PaperCutout } from "../../shared/PaperCutout";
import { IconRocket, IconBolt, IconTrendingDown } from "../../shared/SvgIcons";

export const Cut12_SpeedLowRTO: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const entrance = spring({
    frame,
    fps,
    config: { damping: 11, mass: 0.5, stiffness: 210 },
  });

  const speedCardSpring = spring({
    frame: frame - 14,
    fps,
    config: { damping: 9, mass: 0.4 },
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
          paperType="kraft"
          rotation={-1}
          tapeColor="rgba(16, 185, 129, 0.9)"
          tapePosition="top"
          pin={true}
          pinPosition="top-center"
          pinColor="#10B981"
          clip={true}
          clipPosition="top-right"
          style={{ padding: "44px 34px", textAlign: "center" }}
        >
          {/* Header Formula */}
          <div style={{ marginBottom: 20 }}>
            <span
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 8,
                background: "#DCFCE7",
                color: "#166534",
                border: "2px solid #16A34A",
                padding: "8px 24px",
                borderRadius: 8,
                fontSize: 15,
                fontWeight: 900,
                letterSpacing: 2,
                fontFamily: "'Space Mono', monospace",
              }}
            >
              <IconBolt size={18} color="#166534" />
              THE MATHEMATICAL RTO FORMULA
            </span>
          </div>

          <h2
            style={{
              fontSize: 50,
              fontWeight: 900,
              color: "#0F172A",
              lineHeight: 1.2,
              margin: "0 0 24px",
            }}
          >
            Distance Kam ➔ Delivery Tez... <br />
            <span style={{ color: "#16A34A" }}>Aur Cancellation Apne Aap Kam!</span>
          </h2>

          {/* Speed Card */}
          <div
            style={{
              transform: `scale(${Math.max(0, speedCardSpring)}) rotate(1deg)`,
              background: "#0F172A",
              border: "3.5px solid #10B981",
              borderRadius: 20,
              padding: "32px 26px",
              boxShadow: "0 16px 40px rgba(0,0,0,0.25)",
              color: "#FFFFFF",
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: 16,
                marginBottom: 12,
              }}
            >
              <IconRocket size={38} color="#34D399" />
              <IconBolt size={34} color="#FBBF24" />
              <IconTrendingDown size={36} color="#34D399" />
            </div>

            <div
              style={{
                fontSize: 16,
                fontWeight: 900,
                color: "#34D399",
                letterSpacing: 2,
                fontFamily: "'Space Mono', monospace",
              }}
            >
              SAME BUYER EXCITEMENT
            </div>

            <div
              style={{
                fontSize: 58,
                fontWeight: 900,
                color: "#FFFFFF",
                margin: "8px 0",
                lineHeight: 1.1,
              }}
            >
              24 SE 48 HOURS!
            </div>

            <div style={{ fontSize: 20, color: "#94A3B8", fontWeight: 700 }}>
              Zero buyer regret • Zero forgotten orders • Direct RTO drop
            </div>
          </div>
        </PaperCutout>
      </div>
    </ReelsSafeZone>
  );
};

