import React from "react";
import { spring, useCurrentFrame, useVideoConfig } from "remotion";
import { ReelsSafeZone } from "../../shared/ReelsSafeZone";
import { PaperCutout } from "../../shared/PaperCutout";
import {
  IconRefresh,
  IconWarehouse,
  IconPackage,
  IconBolt,
  IconShieldCheck,
} from "../../shared/SvgIcons";

export const Cut15_LocalReturns: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const entrance = spring({ frame, fps, config: { damping: 11, mass: 0.5, stiffness: 210 } });
  const stampSpring = spring({ frame: frame - 20, fps, config: { damping: 9, mass: 0.4 } });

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
          style={{ padding: "40px 32px" }}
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
              <IconRefresh size={18} color="#1D4ED8" />
              REVERSE LOGISTICS
            </span>
          </div>

          <h2
            style={{
              fontSize: 50,
              fontWeight: 900,
              color: "#0F172A",
              textAlign: "center",
              lineHeight: 1.15,
              margin: "0 0 24px",
            }}
          >
            Aur Agar Return Hua Bhi... <br />
            <span style={{ color: "#2563EB" }}>Toh Local Hub Pe Handle Karte Hain!</span>
          </h2>

          {/* Return card */}
          <div
            style={{
              background: "#FFFFFF",
              border: "3px solid #CBD5E1",
              borderRadius: 16,
              padding: "26px 22px",
              boxShadow: "0 8px 24px rgba(0,0,0,0.06)",
              textAlign: "center",
            }}
          >
            {/* Crisp Vectors */}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: 16,
                marginBottom: 10,
              }}
            >
              <div
                style={{
                  background: "#EFF6FF",
                  padding: 10,
                  borderRadius: 12,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <IconWarehouse size={32} color="#2563EB" />
              </div>
              <div
                style={{
                  background: "#EFF6FF",
                  padding: 10,
                  borderRadius: 12,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <IconPackage size={32} color="#2563EB" />
              </div>
              <div
                style={{
                  background: "#FEF3C7",
                  padding: 10,
                  borderRadius: 12,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <IconBolt size={32} color="#D97706" />
              </div>
            </div>

            <div style={{ fontSize: 26, fontWeight: 900, color: "#0F172A" }}>
              Patna Local Return Center
            </div>
            <div style={{ fontSize: 18, color: "#64748B", fontWeight: 700, marginTop: 4 }}>
              No 2,000 km reverse shipping • Quality verified • Quick restock for next sale
            </div>

            {/* Stamp */}
            <div
              style={{
                transform: `scale(${Math.max(0, stampSpring)}) rotate(-3deg)`,
                display: "inline-flex",
                alignItems: "center",
                gap: 10,
                marginTop: 20,
                border: "4px solid #2563EB",
                color: "#2563EB",
                background: "rgba(239, 246, 255, 0.9)",
                padding: "10px 24px",
                borderRadius: 14,
                fontSize: 20,
                fontWeight: 900,
                letterSpacing: 2,
                fontFamily: "'Space Mono', monospace",
                textTransform: "uppercase",
              }}
            >
              <IconShieldCheck size={24} color="#2563EB" />
              <span>ZERO DEAD CAPITAL TRAPPED</span>
            </div>
          </div>
        </PaperCutout>
      </div>
    </ReelsSafeZone>
  );
};
