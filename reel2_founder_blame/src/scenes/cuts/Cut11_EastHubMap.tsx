import React from "react";
import { spring, useCurrentFrame, useVideoConfig } from "remotion";
import { RealisticIndiaMap } from "../../shared/RealisticIndiaMap";
import { ReelsSafeZone } from "../../shared/ReelsSafeZone";
import { PaperCutout } from "../../shared/PaperCutout";
import { IconWarehouse, IconPackage } from "../../shared/SvgIcons";

export const Cut11_EastHubMap: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const entrance = spring({
    frame,
    fps,
    config: { damping: 11, mass: 0.5, stiffness: 210 },
  });

  const bannerSpring = spring({
    frame: frame - 18,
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
          paperType="clean"
          rotation={1}
          tapeColor="rgba(56, 189, 248, 0.9)"
          tapePosition="top"
          pin={true}
          pinPosition="top-right"
          pinColor="#2563EB"
          clip={true}
          clipPosition="top-left"
          style={{ padding: "30px 24px" }}
        >
          {/* Header */}
          <div style={{ textAlign: "center", marginBottom: 14 }}>
            <span
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 8,
                background: "#EFF6FF",
                color: "#1D4ED8",
                border: "2px dashed #3B82F6",
                padding: "6px 20px",
                borderRadius: 8,
                fontSize: 14,
                fontWeight: 900,
                letterSpacing: 2,
                fontFamily: "'Space Mono', monospace",
              }}
            >
              <IconWarehouse size={16} color="#1D4ED8" />
              LOCALIZED FULFILLMENT NETWORK
            </span>
            <h2
              style={{
                fontSize: 38,
                fontWeight: 900,
                color: "#0F172A",
                margin: "8px 0 0",
                lineHeight: 1.2,
              }}
            >
              East Mein Store... <br />
              <span style={{ color: "#2563EB" }}>Local Pick, Pack & Dispatch!</span>
            </h2>
          </div>

          {/* Realistic India Map Container */}
          <div
            style={{
              width: "100%",
              height: 480,
              background: "#F8FAFC",
              border: "3px solid #CBD5E1",
              borderRadius: 16,
              overflow: "hidden",
              position: "relative",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              marginBottom: 14,
            }}
          >
            <RealisticIndiaMap
              theme="collage"
              showHubs={true}
              highlightEast={true}
              zoomToEast={true}
              zoomStartFrame={10}
              showFastEastRoute={true}
              width={560}
              height={560}
            />

            {/* Float Badge */}
            <div
              style={{
                position: "absolute",
                bottom: 14,
                right: 14,
                background: "#0F172A",
                color: "#38BDF8",
                padding: "8px 16px",
                borderRadius: 10,
                fontSize: 13,
                fontWeight: 900,
                fontFamily: "'Space Mono', monospace",
                border: "1.5px solid #38BDF8",
                display: "flex",
                alignItems: "center",
                gap: 8,
              }}
            >
              <IconPackage size={16} color="#38BDF8" />
              <span>EAST STOCK: PATNA HUB</span>
            </div>
          </div>

          {/* Bottom Execution Bar */}
          <div
            style={{
              transform: `scale(${Math.max(0, bannerSpring)})`,
              background: "#F0FDF4",
              border: "2px solid #16A34A",
              borderRadius: 12,
              padding: "12px 20px",
              textAlign: "center",
              fontSize: 17,
              fontWeight: 800,
              color: "#166534",
            }}
          >
            Best-selling SKUs stored locally • Bihar, Bengal, Odisha & Jharkhand covered in 24-48h
          </div>
        </PaperCutout>
      </div>
    </ReelsSafeZone>
  );
};

