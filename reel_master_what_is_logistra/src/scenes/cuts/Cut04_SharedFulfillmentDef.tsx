import React from "react";
import { spring, useCurrentFrame, useVideoConfig } from "remotion";
import { ReelsSafeZone } from "../../shared/ReelsSafeZone";
import { PaperCutout } from "../../shared/PaperCutout";
import { IconStore, IconPackage, IconWarehouse, IconCheckCircle } from "../../shared/SvgIcons";

export const Cut04_SharedFulfillmentDef: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const entrance = spring({ frame, fps, config: { damping: 11, mass: 0.6, stiffness: 190 } });
  const stampSpring = spring({ frame: frame - 18, fps, config: { damping: 9, mass: 0.4 } });
  const iconStagger = spring({ frame: frame - 28, fps, config: { damping: 12 } });

  return (
    <ReelsSafeZone style={{ justifyContent: "center" }}>
      <div
        style={{
          transform: `scale(${Math.max(0, entrance * 1.15)})`,
          width: "100%",
          maxWidth: 920,
        }}
      >
        {/* Kraft Backing */}
        <div
          style={{
            position: "absolute",
            inset: -10,
            background: "#D4A373",
            borderRadius: 24,
            transform: "rotate(1.8deg)",
            boxShadow: "0 20px 45px rgba(0,0,0,0.15)",
          }}
        />

        <PaperCutout
          paperType="clean"
          rotation={-0.8}
          tapeColor="rgba(34, 197, 94, 0.85)"
          tapePosition="top"
          pin={true}
          pinPosition="top-left"
          pinColor="#2563EB"
          style={{ padding: "44px 34px", border: "3.5px solid #0F172A" }}
        >
          {/* Top Label */}
          <div style={{ textAlign: "center", marginBottom: 16 }}>
            <span
              style={{
                background: "#FEF3C7",
                color: "#B45309",
                border: "2px dashed #B45309",
                padding: "8px 24px",
                borderRadius: 8,
                fontSize: 15,
                fontWeight: 900,
                letterSpacing: 2,
                fontFamily: "'Space Mono', monospace",
              }}
            >
              CORE DEFINITION
            </span>
          </div>

          {/* Slogan Title */}
          <div style={{ textAlign: "center", marginBottom: 20 }}>
            <div style={{ fontSize: 32, fontWeight: 800, color: "#64748B", marginBottom: 4 }}>
              Logistra Ek
            </div>
            <div
              style={{
                fontSize: 52,
                fontWeight: 900,
                color: "#0F172A",
                lineHeight: 1.15,
                background: "#FEF08A",
                padding: "10px 22px",
                borderRadius: 14,
                display: "inline-block",
                border: "2.5px solid #CA8A04",
                letterSpacing: -0.5,
              }}
            >
              SHARED FULFILLMENT
            </div>
            <div style={{ fontSize: 44, fontWeight: 900, color: "#2563EB", marginTop: 4 }}>
              PARTNER HAI
            </div>
          </div>

          {/* Stamped Badge */}
          <div
            style={{
              transform: `scale(${Math.max(0, stampSpring)}) rotate(-4deg)`,
              display: "flex",
              justifyContent: "center",
              marginBottom: 18,
            }}
          >
            <div
              style={{
                border: "3.5px solid #16A34A",
                color: "#16A34A",
                padding: "8px 28px",
                borderRadius: 12,
                fontSize: 20,
                fontWeight: 900,
                letterSpacing: 2.5,
                textTransform: "uppercase",
                background: "rgba(220, 252, 231, 0.7)",
                display: "inline-flex",
                alignItems: "center",
                gap: 8,
                fontFamily: "'Space Mono', monospace",
              }}
            >
              <IconCheckCircle size={22} color="#16A34A" /> OFFICIAL PARTNER MODEL
            </div>
          </div>

          {/* Visual Concept: Vector Icons */}
          <div
            style={{
              transform: `scale(${Math.max(0, iconStagger)})`,
              display: "flex",
              justifyContent: "space-around",
              background: "#F8FAFC",
              border: "2px dashed #94A3B8",
              borderRadius: 14,
              padding: "18px 14px",
            }}
          >
            <div style={{ textAlign: "center" }}>
              <IconStore size={36} color="#334155" />
              <div style={{ fontSize: 15, fontWeight: 800, color: "#334155", marginTop: 4 }}>Brand A</div>
            </div>
            <div style={{ fontSize: 28, color: "#94A3B8", alignSelf: "center" }}>+</div>
            <div style={{ textAlign: "center" }}>
              <IconPackage size={36} color="#2563EB" />
              <div style={{ fontSize: 15, fontWeight: 900, color: "#2563EB", marginTop: 4 }}>Your Brand</div>
            </div>
            <div style={{ fontSize: 28, color: "#94A3B8", alignSelf: "center" }}>+</div>
            <div style={{ textAlign: "center" }}>
              <IconStore size={36} color="#334155" />
              <div style={{ fontSize: 15, fontWeight: 800, color: "#334155", marginTop: 4 }}>Brand C</div>
            </div>
            <div style={{ fontSize: 28, color: "#2563EB", alignSelf: "center" }}>➔</div>
            <div style={{ textAlign: "center", background: "#EFF6FF", padding: "6px 14px", borderRadius: 10 }}>
              <IconWarehouse size={36} color="#1D4ED8" />
              <div style={{ fontSize: 15, fontWeight: 900, color: "#1D4ED8", marginTop: 4 }}>Logistra Hub</div>
            </div>
          </div>
        </PaperCutout>
      </div>
    </ReelsSafeZone>
  );
};
