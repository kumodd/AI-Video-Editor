import React from "react";
import { spring, useCurrentFrame, useVideoConfig } from "remotion";
import { ReelsSafeZone } from "../../shared/ReelsSafeZone";
import { PaperCutout } from "../../shared/PaperCutout";
import { RealisticIndiaMap } from "../../shared/RealisticIndiaMap";
import { IconWarehouse } from "../../shared/SvgIcons";

export const Cut05_EastStorage: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const entrance = spring({ frame, fps, config: { damping: 12, mass: 0.6, stiffness: 180 } });
  const badgeSpring = spring({ frame: frame - 20, fps, config: { damping: 10, mass: 0.4 } });

  return (
    <ReelsSafeZone style={{ justifyContent: "center" }}>
      <div
        style={{
          transform: `scale(${Math.max(0, entrance * 1.14)})`,
          width: "100%",
          maxWidth: 920,
        }}
      >
        <PaperCutout
          paperType="clean"
          rotation={-0.5}
          tapeColor="rgba(250, 204, 21, 0.9)"
          tapePosition="top-left"
          pin={true}
          pinPosition="top-right"
          pinColor="#EF4444"
          style={{ padding: "28px 24px" }}
        >
          {/* Header */}
          <div style={{ textAlign: "center", marginBottom: 12 }}>
            <span
              style={{
                background: "#FEF2F2",
                color: "#DC2626",
                border: "2px solid #EF4444",
                padding: "6px 20px",
                borderRadius: 8,
                fontSize: 15,
                fontWeight: 900,
                letterSpacing: 2,
                display: "inline-flex",
                alignItems: "center",
                gap: 8,
                fontFamily: "'Space Mono', monospace",
              }}
            >
              <IconWarehouse size={18} color="#DC2626" /> REGIONAL INVENTORY
            </span>
            <h3
              style={{
                fontSize: 38,
                fontWeight: 900,
                color: "#0F172A",
                margin: "10px 0 4px",
                lineHeight: 1.2,
                letterSpacing: -0.5,
              }}
            >
              Hum D2C Brands Ke <span style={{ color: "#2563EB" }}>Best-Sellers</span> Ko
              <br />
              <span style={{ color: "#D97706", textDecoration: "underline" }}>
                Eastern India Mein Store Karte Hain
              </span>
            </h3>
          </div>

          {/* Realistic Map Component */}
          <div
            style={{
              position: "relative",
              width: "100%",
              height: 520,
              borderRadius: 14,
              overflow: "hidden",
              border: "2.5px solid #CBD5E1",
              boxShadow: "inset 0 2px 10px rgba(0,0,0,0.05)",
            }}
          >
            <RealisticIndiaMap highlightEast={true} showGujaratRoundTrip={false} />
          </div>

          {/* Stamped Tag */}
          <div
            style={{
              transform: `scale(${Math.max(0, badgeSpring)}) rotate(1.5deg)`,
              display: "flex",
              justifyContent: "center",
              marginTop: 14,
            }}
          >
            <div
              style={{
                background: "#0F172A",
                color: "#FDE047",
                padding: "10px 26px",
                borderRadius: 10,
                fontSize: 18,
                fontWeight: 900,
                letterSpacing: 1.5,
                boxShadow: "0 6px 18px rgba(0,0,0,0.18)",
                fontFamily: "'Space Mono', monospace",
              }}
            >
              LOCAL PATNA HUB • NO CROSS-COUNTRY DELAYS
            </div>
          </div>
        </PaperCutout>
      </div>
    </ReelsSafeZone>
  );
};
