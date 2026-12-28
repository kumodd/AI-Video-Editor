import React from "react";
import { spring, useCurrentFrame, useVideoConfig } from "remotion";
import { ReelsSafeZone } from "../../shared/ReelsSafeZone";
import { PaperCutout } from "../../shared/PaperCutout";
import { IconStore, IconCloudSync, IconWarehouse, IconBolt } from "../../shared/SvgIcons";

export const Cut11_Step2_OrderForward: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const entrance = spring({ frame, fps, config: { damping: 11, mass: 0.5, stiffness: 200 } });
  const syncSpring = spring({ frame: frame - 18, fps, config: { damping: 9, mass: 0.4 } });

  return (
    <ReelsSafeZone style={{ justifyContent: "center" }}>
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
          tapeColor="rgba(59, 130, 246, 0.85)"
          tapePosition="top"
          pin={true}
          pinPosition="top-right"
          pinColor="#3B82F6"
          style={{ padding: "40px 32px" }}
        >
          {/* Step Badge */}
          <div style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 20 }}>
            <div
              style={{
                width: 64,
                height: 64,
                borderRadius: "50%",
                background: "#3B82F6",
                color: "#FFFFFF",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 28,
                fontWeight: 900,
                boxShadow: "0 4px 14px rgba(59, 130, 246, 0.3)",
                fontFamily: "'Space Mono', monospace",
              }}
            >
              02
            </div>
            <div>
              <div style={{ fontSize: 15, fontWeight: 900, color: "#1D4ED8", letterSpacing: 2, fontFamily: "'Space Mono', monospace" }}>
                STEP NUMBER 2
              </div>
              <div style={{ fontSize: 36, fontWeight: 900, color: "#0F172A", letterSpacing: -0.5 }}>
                Forward Order To Logistra
              </div>
            </div>
          </div>

          {/* Sync visual card */}
          <div
            style={{
              transform: `scale(${Math.max(0, syncSpring)}) rotate(-1deg)`,
              background: "#FFFFFF",
              border: "3px solid #0F172A",
              borderRadius: 16,
              padding: "26px 22px",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              boxShadow: "0 10px 25px rgba(0,0,0,0.08)",
            }}
          >
            <div style={{ textAlign: "center" }}>
              <div style={{ display: "flex", justifyContent: "center", marginBottom: 6 }}>
                <IconStore size={40} color="#0F172A" />
              </div>
              <div style={{ fontSize: 18, fontWeight: 900, color: "#0F172A" }}>Your Store</div>
              <div style={{ fontSize: 13, color: "#64748B", fontFamily: "'Space Mono', monospace" }}>Shopify API</div>
            </div>

            <div style={{ textAlign: "center" }}>
              <div style={{ display: "flex", justifyContent: "center", marginBottom: 6 }}>
                <IconCloudSync size={34} color="#3B82F6" />
              </div>
              <div
                style={{
                  background: "#EFF6FF",
                  color: "#1D4ED8",
                  padding: "6px 14px",
                  borderRadius: 8,
                  fontSize: 12,
                  fontWeight: 900,
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 6,
                  fontFamily: "'Space Mono', monospace",
                }}
              >
                <IconBolt size={14} color="#1D4ED8" /> AUTO-FORWARD
              </div>
            </div>

            <div style={{ textAlign: "center" }}>
              <div style={{ display: "flex", justifyContent: "center", marginBottom: 6 }}>
                <IconWarehouse size={40} color="#1D4ED8" />
              </div>
              <div style={{ fontSize: 18, fontWeight: 900, color: "#1D4ED8" }}>Logistra WMS</div>
              <div style={{ fontSize: 13, color: "#64748B", fontFamily: "'Space Mono', monospace" }}>East Hub</div>
            </div>
          </div>

          <div
            style={{
              marginTop: 22,
              textAlign: "center",
              fontSize: 20,
              fontWeight: 800,
              color: "#334155",
            }}
          >
            Aapko manually kuch pack nahi karna • Automated System Sync
          </div>
        </PaperCutout>
      </div>
    </ReelsSafeZone>
  );
};
