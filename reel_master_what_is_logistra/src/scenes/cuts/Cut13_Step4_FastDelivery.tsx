import React from "react";
import { spring, useCurrentFrame, useVideoConfig } from "remotion";
import { ReelsSafeZone } from "../../shared/ReelsSafeZone";
import { PaperCutout } from "../../shared/PaperCutout";
import { IconRocket, IconBolt, IconPackage } from "../../shared/SvgIcons";

export const Cut13_Step4_FastDelivery: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const entrance = spring({ frame, fps, config: { damping: 11, mass: 0.5, stiffness: 200 } });
  const rocketSpring = spring({ frame: frame - 18, fps, config: { damping: 9, mass: 0.4 } });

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
          rotation={1}
          tapeColor="rgba(16, 185, 129, 0.9)"
          tapePosition="top"
          pin={true}
          pinPosition="top-center"
          pinColor="#10B981"
          clip={true}
          clipPosition="top-left"
          style={{ padding: "40px 32px" }}
        >
          {/* Step Badge */}
          <div style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 20 }}>
            <div
              style={{
                width: 64,
                height: 64,
                borderRadius: "50%",
                background: "#10B981",
                color: "#FFFFFF",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 28,
                fontWeight: 900,
                fontFamily: "'Space Mono', monospace",
                boxShadow: "0 4px 14px rgba(16, 185, 129, 0.3)",
              }}
            >
              04
            </div>
            <div>
              <div
                style={{
                  fontSize: 15,
                  fontWeight: 900,
                  color: "#047857",
                  letterSpacing: 2,
                  fontFamily: "'Space Mono', monospace",
                }}
              >
                STEP NUMBER 4
              </div>
              <div style={{ fontSize: 38, fontWeight: 900, color: "#0F172A" }}>
                Fast Doorstep Delivery
              </div>
            </div>
          </div>

          {/* Speed Card */}
          <div
            style={{
              transform: `scale(${Math.max(0, rocketSpring)}) rotate(-1deg)`,
              background: "#0F172A",
              border: "3.5px solid #10B981",
              borderRadius: 18,
              padding: "32px 26px",
              textAlign: "center",
              boxShadow: "0 14px 35px rgba(0,0,0,0.22)",
            }}
          >
            {/* Crisp Vectors */}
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
              <IconPackage size={34} color="#60A5FA" />
            </div>

            <div
              style={{
                fontSize: 18,
                fontWeight: 900,
                color: "#34D399",
                letterSpacing: 2,
                fontFamily: "'Space Mono', monospace",
              }}
            >
              LIGHTNING SPEED
            </div>
            <div
              style={{
                fontSize: 58,
                fontWeight: 900,
                color: "#FFFFFF",
                lineHeight: 1.1,
                margin: "10px 0",
                fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif",
              }}
            >
              24 SE 48 HOURS!
            </div>
            <div style={{ fontSize: 20, color: "#94A3B8", fontWeight: 700 }}>
              Instead of 7–9 days waiting from West India
            </div>
          </div>

          <div
            style={{
              marginTop: 20,
              textAlign: "center",
              fontSize: 22,
              fontWeight: 800,
              color: "#0F172A",
            }}
          >
            Customer khush • Same excitement delivery • Zero buyer regret!
          </div>
        </PaperCutout>
      </div>
    </ReelsSafeZone>
  );
};
