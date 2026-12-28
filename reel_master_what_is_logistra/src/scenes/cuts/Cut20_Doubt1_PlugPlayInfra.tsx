import React from "react";
import { spring, useCurrentFrame, useVideoConfig } from "remotion";
import { ReelsSafeZone } from "../../shared/ReelsSafeZone";
import { PaperCutout } from "../../shared/PaperCutout";
import {
  IconWarehouse,
  IconUsers,
  IconLaptop,
} from "../../shared/SvgIcons";

export const Cut20_Doubt1_PlugPlayInfra: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const entrance = spring({ frame, fps, config: { damping: 11, mass: 0.5, stiffness: 200 } });
  const featureSpring = spring({ frame: frame - 18, fps, config: { damping: 10, mass: 0.4 } });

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
          tapeColor="rgba(56, 189, 248, 0.9)"
          tapePosition="top"
          pin={true}
          pinPosition="top-right"
          pinColor="#2563EB"
          clip={true}
          clipPosition="top-left"
          style={{ padding: "42px 32px" }}
        >
          {/* Tag */}
          <div style={{ textAlign: "center", marginBottom: 18 }}>
            <span
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 8,
                background: "#EFF6FF",
                color: "#1D4ED8",
                border: "2px dashed #3B82F6",
                padding: "8px 22px",
                borderRadius: 8,
                fontSize: 15,
                fontWeight: 900,
                letterSpacing: 2,
                fontFamily: "'Space Mono', monospace",
              }}
            >
              <IconWarehouse size={18} color="#1D4ED8" />
              PLUG & PLAY INFRASTRUCTURE
            </span>
          </div>

          <h2
            style={{
              fontSize: 48,
              fontWeight: 900,
              color: "#0F172A",
              textAlign: "center",
              lineHeight: 1.2,
              margin: "0 0 26px",
            }}
          >
            Shared Fulfillment Mein Aap Logistra Ka <br />
            <span style={{ color: "#2563EB", textDecoration: "underline" }}>
              Bana-Banaya Warehouse & Tech
            </span>{" "}
            Use Karte Ho!
          </h2>

          {/* 3 Infrastructure Pillars */}
          <div
            style={{
              transform: `scale(${Math.max(0, featureSpring)})`,
              display: "grid",
              gridTemplateColumns: "1fr 1fr 1fr",
              gap: 14,
            }}
          >
            <div
              style={{
                background: "#FFFFFF",
                border: "2.5px solid #CBD5E1",
                borderRadius: 14,
                padding: "18px 12px",
                textAlign: "center",
              }}
            >
              <div
                style={{
                  background: "#EFF6FF",
                  width: 54,
                  height: 54,
                  borderRadius: 12,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  margin: "0 auto 8px",
                }}
              >
                <IconWarehouse size={32} color="#2563EB" />
              </div>
              <div style={{ fontSize: 18, fontWeight: 900, color: "#0F172A" }}>
                Ready Warehouse
              </div>
              <div style={{ fontSize: 13, color: "#64748B", fontWeight: 700, marginTop: 4 }}>
                Racks, docks & bins ready
              </div>
            </div>

            <div
              style={{
                background: "#FFFFFF",
                border: "2.5px solid #CBD5E1",
                borderRadius: 14,
                padding: "18px 12px",
                textAlign: "center",
              }}
            >
              <div
                style={{
                  background: "#F0FDF4",
                  width: 54,
                  height: 54,
                  borderRadius: 12,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  margin: "0 auto 8px",
                }}
              >
                <IconUsers size={32} color="#16A34A" />
              </div>
              <div style={{ fontSize: 18, fontWeight: 900, color: "#0F172A" }}>
                Trained Team
              </div>
              <div style={{ fontSize: 13, color: "#64748B", fontWeight: 700, marginTop: 4 }}>
                Pick & pack experts
              </div>
            </div>

            <div
              style={{
                background: "#FFFFFF",
                border: "2.5px solid #CBD5E1",
                borderRadius: 14,
                padding: "18px 12px",
                textAlign: "center",
              }}
            >
              <div
                style={{
                  background: "#FEF3C7",
                  width: 54,
                  height: 54,
                  borderRadius: 12,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  margin: "0 auto 8px",
                }}
              >
                <IconLaptop size={32} color="#D97706" />
              </div>
              <div style={{ fontSize: 18, fontWeight: 900, color: "#0F172A" }}>
                Smart WMS
              </div>
              <div style={{ fontSize: 13, color: "#64748B", fontWeight: 700, marginTop: 4 }}>
                Live inventory tracking
              </div>
            </div>
          </div>
        </PaperCutout>
      </div>
    </ReelsSafeZone>
  );
};
