import React from "react";
import { spring, useCurrentFrame, useVideoConfig } from "remotion";
import { ReelsSafeZone } from "../shared/ReelsSafeZone";
import { PaperCutout } from "../shared/PaperCutout";
import { RealisticIndiaMap } from "../shared/RealisticIndiaMap";

export const Scene03_EastStorage: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const entrance = spring({ frame, fps, config: { damping: 11, mass: 0.6 } });
  const tagSpring = spring({ frame: frame - 20, fps, config: { damping: 10, mass: 0.5 } });

  return (
    <ReelsSafeZone style={{ justifyContent: "center", fontFamily: "system-ui, sans-serif" }}>
      <div style={{ transform: `scale(${Math.max(0, entrance)})`, width: "100%", maxWidth: 880 }}>
        <PaperCutout
          paperType="clean"
          rotation={0.5}
          tapeColor="rgba(250, 204, 21, 0.9)"
          tapePosition="top"
          pin={true}
          pinPosition="top-right"
          pinColor="#DC2626"
        >
          {/* Header */}
          <div style={{ textAlign: "center", marginBottom: 12 }}>
            <span
              style={{
                background: "#FEF3C7",
                color: "#B45309",
                border: "1.5px dashed #B45309",
                padding: "5px 16px",
                borderRadius: 8,
                fontSize: 13,
                fontWeight: 900,
                letterSpacing: 2,
                textTransform: "uppercase",
              }}
            >
              📍 REGIONAL INVENTORY PLACEMENT
            </span>
            <h2
              style={{
                fontSize: 34,
                fontWeight: 900,
                color: "#0F172A",
                lineHeight: 1.15,
                margin: "6px 0 0",
              }}
            >
              Best-Selling Products Stored in <span style={{ color: "#059669" }}>Eastern India!</span>
            </h2>
          </div>

          {/* Map Cutout */}
          <div
            style={{
              height: 380,
              width: "100%",
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              background: "#F8FAFC",
              borderRadius: 14,
              border: "2px solid #E2E8F0",
              position: "relative",
              overflow: "hidden",
            }}
          >
            <RealisticIndiaMap
              theme="collage"
              highlightEast={true}
              zoomToEast={true}
              zoomStartFrame={5}
              showFastEastRoute={true}
              showHubs={false}
              width={720}
              height={380}
            />

            {/* Floating Paper Tag on East Hub */}
            {frame >= 15 && (
              <div
                style={{
                  position: "absolute",
                  bottom: 20,
                  right: 20,
                  transform: `scale(${Math.max(0, tagSpring)}) rotate(-2deg)`,
                  background: "#FFFFFF",
                  border: "2.5px solid #10B981",
                  borderRadius: 12,
                  padding: "10px 16px",
                  boxShadow: "0 6px 20px rgba(16, 185, 129, 0.25)",
                }}
              >
                <div style={{ fontSize: 11, fontWeight: 900, color: "#059669" }}>📦 STRATEGIC STOCK</div>
                <div style={{ fontSize: 16, fontWeight: 900, color: "#065F46" }}>Patna & Kolkata Hubs</div>
                <div style={{ fontSize: 12, color: "#047857", fontWeight: 700 }}>Next to 30 Crore Consumers!</div>
              </div>
            )}
          </div>
        </PaperCutout>
      </div>
    </ReelsSafeZone>
  );
};

