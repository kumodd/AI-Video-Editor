import React from "react";
import { spring, useCurrentFrame, useVideoConfig } from "remotion";
import { RealisticIndiaMap } from "../shared/RealisticIndiaMap";
import { ReelsSafeZone } from "../shared/ReelsSafeZone";

export const Scene4_LogistraSolution: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const solutionSpring = spring({
    frame,
    fps,
    config: { damping: 12, mass: 0.7 },
  });

  const sealSpring = spring({
    frame: frame - 180,
    fps,
    config: { damping: 9, mass: 0.4 },
  });

  const bannerSpring = spring({
    frame: frame - 280,
    fps,
    config: { damping: 10, mass: 0.5 },
  });

  return (
    <ReelsSafeZone style={{ justifyContent: "space-between", fontFamily: "system-ui, sans-serif" }}>
      {/* Solution Header Card */}
      <div
        style={{
          transform: `scale(${Math.max(0, solutionSpring)}) rotate(1deg)`,
          background: "#ECFDF5",
          border: "3px solid #10B981",
          borderRadius: 14,
          padding: "16px 28px",
          textAlign: "center",
          maxWidth: 900,
          boxShadow: "0 15px 30px rgba(16, 185, 129, 0.15)",
        }}
      >
        <div
          style={{
            background: "#059669",
            color: "#FFFFFF",
            padding: "4px 16px",
            borderRadius: 6,
            fontSize: 16,
            fontWeight: 900,
            display: "inline-block",
            marginBottom: 4,
          }}
        >
          💡 THE STRATEGIC TURN
        </div>
        <h2
          style={{
            fontSize: 36,
            fontWeight: 900,
            color: "#065F46",
            margin: "4px 0 0",
            lineHeight: 1.2,
          }}
        >
          Logistra Isi Gap Ko{" "}
          <span
            style={{
              background: "#A7F3D0",
              padding: "2px 8px",
              borderRadius: 4,
            }}
          >
            Fill Karta Hai
          </span>
        </h2>
      </div>

      {/* Realistic Map Canvas with Smooth Zoom to East */}
      <div
        style={{
          flex: 1,
          width: "100%",
          maxWidth: 920,
          background: "#FFFFFF",
          border: "4px solid #CBD5E1",
          borderRadius: 16,
          boxShadow: "0 20px 40px rgba(0,0,0,0.08)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          position: "relative",
          overflow: "hidden",
          margin: "12px 0",
        }}
      >
        <RealisticIndiaMap
          theme="collage"
          showHubs={true}
          highlightEast={true}
          zoomToEast={true}
          showFastEastRoute={true}
          width={660}
          height={660}
        />

        {/* Big Stamped Wax Seal */}
        <div
          style={{
            position: "absolute",
            bottom: 20,
            right: 20,
            transform: `scale(${Math.max(0, sealSpring)}) rotate(-8deg)`,
            background: "#D97706",
            color: "#FFFFFF",
            padding: "12px 24px",
            borderRadius: 8,
            border: "4px solid #FFFFFF",
            boxShadow: "0 10px 25px rgba(0,0,0,0.2)",
            fontWeight: 900,
            fontSize: 18,
            display: "flex",
            alignItems: "center",
            gap: 10,
          }}
        >
          <span>⚡</span>
          <span>24 – 48 HR LOCAL DISPATCH</span>
        </div>
      </div>

      {/* Value Prop Banner */}
      <div
        style={{
          transform: `scale(${Math.max(0, bannerSpring)})`,
          width: "100%",
          maxWidth: 920,
          background: "#10B981",
          borderRadius: 12,
          padding: "14px 24px",
          color: "#FFFFFF",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          boxShadow: "0 10px 25px rgba(16, 185, 129, 0.2)",
        }}
      >
        <div>
          <div style={{ fontSize: 14, fontWeight: 700, opacity: 0.9 }}>
            ZERO CAPEX FOR D2C BRANDS
          </div>
          <div style={{ fontSize: 26, fontWeight: 900 }}>
            Naya Warehouse Banane Ki Zarurat Nahi 📦
          </div>
        </div>
        <div style={{ fontSize: 36 }}>🚀</div>
      </div>
    </ReelsSafeZone>
  );
};

