import React from "react";
import { spring, useCurrentFrame, useVideoConfig } from "remotion";
import { ReelsSafeZone } from "../../shared/ReelsSafeZone";
import { PaperCutout } from "../../shared/PaperCutout";
import { IconWarehouse } from "../../shared/SvgIcons";

export const Cut07_EastOrdersEastSe: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const entrance = spring({ frame, fps, config: { damping: 11, mass: 0.5, stiffness: 220 } });
  const stampSpring = spring({ frame: frame - 18, fps, config: { damping: 8, mass: 0.4 } });

  return (
    <ReelsSafeZone style={{ justifyContent: "center" }}>
      <div
        style={{
          transform: `scale(${Math.max(0, entrance * 1.16)})`,
          width: "100%",
          maxWidth: 920,
        }}
      >
        <PaperCutout
          paperType="kraft"
          rotation={-1.5}
          tapeColor="rgba(250, 204, 21, 0.95)"
          tapePosition="corners"
          pin={true}
          pinPosition="top-center"
          pinColor="#DC2626"
          style={{ padding: "52px 40px", textAlign: "center" }}
        >
          <div
            style={{
              fontSize: 32,
              fontWeight: 900,
              color: "#92400E",
              letterSpacing: 3,
              textTransform: "uppercase",
              marginBottom: 14,
              fontFamily: "'Space Mono', monospace",
            }}
          >
            [ CORE PHILOSOPHY ]
          </div>

          <div
            style={{
              fontSize: 64,
              fontWeight: 900,
              color: "#0F172A",
              lineHeight: 1.1,
              marginBottom: 28,
              letterSpacing: -1.5,
            }}
          >
            East Ke Orders...
          </div>

          {/* Huge Distressed Rubber Stamp */}
          <div
            style={{
              transform: `scale(${Math.max(0, stampSpring)}) rotate(-5deg)`,
              display: "inline-flex",
              alignItems: "center",
              gap: 14,
              border: "6px solid #DC2626",
              color: "#DC2626",
              background: "rgba(254, 226, 226, 0.92)",
              padding: "18px 46px",
              borderRadius: 22,
              fontSize: 54,
              fontWeight: 900,
              letterSpacing: 4,
              textTransform: "uppercase",
              boxShadow: "0 16px 40px rgba(220, 38, 38, 0.35)",
              fontFamily: "'Plus Jakarta Sans', sans-serif",
            }}
          >
            <IconWarehouse size={48} color="#DC2626" /> EAST SE!
          </div>

          <div
            style={{
              marginTop: 32,
              fontSize: 20,
              fontWeight: 800,
              color: "#475569",
              letterSpacing: 1.5,
              fontFamily: "'Space Mono', monospace",
            }}
          >
            THE GOLDEN D2C FULFILLMENT PRINCIPLE
          </div>
        </PaperCutout>
      </div>
    </ReelsSafeZone>
  );
};
