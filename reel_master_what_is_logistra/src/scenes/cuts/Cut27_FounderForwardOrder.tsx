import React from "react";
import { spring, useCurrentFrame, useVideoConfig } from "remotion";
import { ReelsSafeZone } from "../../shared/ReelsSafeZone";
import { PaperCutout } from "../../shared/PaperCutout";
import {
  IconLaptop,
  IconWarehouse,
  IconTruck,
} from "../../shared/SvgIcons";

export const Cut27_FounderForwardOrder: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const entrance = spring({ frame, fps, config: { damping: 11, mass: 0.5, stiffness: 210 } });
  const splitSpring = spring({ frame: frame - 16, fps, config: { damping: 9, mass: 0.4 } });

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
          tapeColor="rgba(250, 204, 21, 0.95)"
          tapePosition="top"
          pin={true}
          pinPosition="top-center"
          pinColor="#2563EB"
          clip={true}
          clipPosition="top-left"
          style={{ padding: "44px 34px", textAlign: "center" }}
        >
          {/* Header */}
          <div
            style={{
              fontSize: 50,
              fontWeight: 900,
              color: "#0F172A",
              lineHeight: 1.2,
              marginBottom: 26,
            }}
          >
            Bas Order Forward Karo... <br />
            <span style={{ color: "#2563EB" }}>Baaki Ground Logistics Hum Sambhalte Hain!</span>
          </div>

          {/* 2-Part Workflow Card */}
          <div
            style={{
              transform: `scale(${Math.max(0, splitSpring)})`,
              display: "grid",
              gridTemplateColumns: "1fr auto 1fr",
              gap: 14,
              alignItems: "center",
              marginBottom: 24,
            }}
          >
            <div
              style={{
                background: "#FFFFFF",
                border: "2.5px solid #CBD5E1",
                borderRadius: 16,
                padding: "22px 16px",
                textAlign: "center",
              }}
            >
              <div
                style={{
                  background: "#F1F5F9",
                  width: 54,
                  height: 54,
                  borderRadius: 12,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  margin: "0 auto 8px",
                }}
              >
                <IconLaptop size={32} color="#0F172A" />
              </div>
              <div
                style={{
                  fontSize: 16,
                  fontWeight: 900,
                  color: "#64748B",
                  fontFamily: "'Space Mono', monospace",
                  marginTop: 4,
                }}
              >
                YOUR JOB:
              </div>
              <div style={{ fontSize: 20, fontWeight: 900, color: "#16A34A", marginTop: 2 }}>
                Grow & Get Orders
              </div>
            </div>

            <div style={{ fontSize: 32, fontWeight: 900, color: "#2563EB" }}>➔</div>

            <div
              style={{
                background: "#EFF6FF",
                border: "3.5px solid #2563EB",
                borderRadius: 16,
                padding: "22px 16px",
                textAlign: "center",
              }}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: 10,
                  marginBottom: 8,
                }}
              >
                <div
                  style={{
                    background: "#DBEAFE",
                    padding: 8,
                    borderRadius: 10,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <IconWarehouse size={28} color="#2563EB" />
                </div>
                <div
                  style={{
                    background: "#DBEAFE",
                    padding: 8,
                    borderRadius: 10,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <IconTruck size={28} color="#2563EB" />
                </div>
              </div>
              <div
                style={{
                  fontSize: 16,
                  fontWeight: 900,
                  color: "#1D4ED8",
                  fontFamily: "'Space Mono', monospace",
                  marginTop: 4,
                }}
              >
                LOGISTRA:
              </div>
              <div style={{ fontSize: 20, fontWeight: 900, color: "#0F172A", marginTop: 2 }}>
                Pick, Pack & Deliver
              </div>
            </div>
          </div>

          <div
            style={{
              background: "#0F172A",
              color: "#FDE047",
              padding: "12px 24px",
              borderRadius: 12,
              fontSize: 18,
              fontWeight: 900,
              letterSpacing: 1.5,
              fontFamily: "'Space Mono', monospace",
            }}
          >
            NO GROUND HEADACHES • PURE SCALING
          </div>
        </PaperCutout>
      </div>
    </ReelsSafeZone>
  );
};
